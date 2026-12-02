
(() => {
  'use strict';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const parts = ['claim','evidence'];
  const labels = ['Part A · Make a claim','Part B · Choose the evidence'];

  function mount(host, config) {
    const confirmed = new Set();
    if (config.startAt === 'evidence' || config.confirmedPart) confirmed.add('claim');
    if (config.confirmedPart === 'evidence') confirmed.add('evidence');
    let player;
    host.innerHTML = parts.map((part,index) => {
      const question = config.questions[part];
      return `<section class="eoc-part"><h3>${labels[index]}</h3>
        <form data-part="${part}"><fieldset><legend>${esc(question.question)}</legend><div class="options">
        ${question.options.map((option,i)=>`<label><input type="radio" name="answer" value="${i}" required> ${esc(option.label)}</label>`).join('')}
        </div></fieldset><button type="submit" class="btn primary">Check ${index ? 'Part B' : 'Part A'}</button></form>
        <p class="feedback" role="status" hidden></p></section>`;
    }).join('') + '<button type="button" class="btn primary eoc-next" hidden></button>';

    const next = host.querySelector('.eoc-next');
    next.textContent = config.buttonLabel ?? 'Continue';
    next.addEventListener('click', () => {
      next.disabled = true;
      stopHint();
      config.onDone();
    },{once:true});

    function stopHint() {
      if (!player) return;
      player.pause();
      player.removeAttribute('src');
      player.load();
      player.remove();
      player = undefined;
    }

    function explain(part, form) {
      const feedback = form.nextElementSibling;
      feedback.hidden = false;
      window.BiologyBlackboard?.clear(feedback);
      feedback.textContent = part === 'claim'
        ? 'Correct. That claim fits your comparison. Check the evidence in Part B.'
        : 'Correct. You connected the claim to evidence from the investigation.';
      form.querySelector(`input[value="${config.questions[part].answer}"]`).checked = true;
      form.querySelectorAll('input, button').forEach(control => control.disabled = true);
    }

    for (const form of host.querySelectorAll('form')) {
      const part = form.dataset.part;
      if (confirmed.has(part)) explain(part,form);
      form.addEventListener('submit', event => {
        event.preventDefault();
        stopHint();
        const feedback = form.nextElementSibling;
        feedback.hidden = false;
        if (part === 'evidence' && !confirmed.has('claim')) {
          feedback.textContent = 'Check your claim in Part A first. Then return here to check your evidence.';
          return;
        }
        const choice = Number(new FormData(form).get('answer'));
        const question = config.questions[part];
        if (choice !== question.answer) {
          feedback.textContent = 'Not quite. Try again. '+question.options[choice].hint;
          if (config.board) {
            const options = typeof config.boardOptions === 'function' ? config.boardOptions(part) : config.boardOptions;
            window.BiologyBlackboard?.show(feedback,config.board,{...options,clue:question.options[choice].hint,scope:part});
          }
          const voice = config.voice?.(part,choice);
          if (voice) {
            const replay = document.createElement('button');
            replay.type = 'button';
            replay.className = 'secondary';
            replay.textContent = 'Play hint';
            replay.addEventListener('click',()=>{
              config.pause?.();
              stopHint();
              player = document.createElement('audio');
              player.src = voice;
              player.hidden = true;
              host.append(player);
              const reading = player;
              reading.play().catch(()=>{
                if (player === reading) replay.textContent = 'Audio unavailable. Read the hint above.';
              });
            });
            feedback.append(' ',replay);
          }
          return;
        }
        confirmed.add(part);
        if (part === 'claim') config.onPart?.('evidence');
        config.onCorrect?.(part);
        explain(part,form);
        if (confirmed.size === parts.length) {
          next.hidden = false;
          next.focus();
        } else {
          host.querySelector('[data-part="evidence"] input')?.focus();
        }
      });
    }
    next.hidden = confirmed.size !== parts.length;
  }

  window.EOCCheckpoint = {mount};
})();
