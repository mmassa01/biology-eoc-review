(() => {
  'use strict';
  const main = document.getElementById('between-content');
  const status = document.getElementById('between-storage');
  const {cases,directions} = window.EOC_BETWEEN;
  const {read,missedSkills} = window.EOCPractice;
  const examA = read('A')?.result;
  const missed = missedSkills(window.EOC_PRACTICE_BANK,'A',examA);
  const key = skill=>`biology-eoc-between/${skill}/1`;
  const esc = value=>String(value ?? '').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const title = (heading,description) => `<header class="practice-heading"><h1 tabindex="-1">${esc(heading)}</h1><p>${esc(description)}</p></header>`;
  const selected = new URLSearchParams(location.search).get('skill');
  const active = Object.hasOwn(cases,selected) ? selected : null;
  const skills = new Map(window.FIELD_GUIDE.lessons.map(lesson=>[lesson.id,lesson.title]));
  const order = Object.keys(cases).sort((first,second)=>Number(missed.includes(second))-Number(missed.includes(first)));
  const url = skill=>`practice-review.html${skill ? '?skill='+skill : ''}`;
  const link = (label,target,primary = false)=>`<a class="${primary ? 'btn' : 'secondary'}" href="${target}">${esc(label)}</a>`;
  const formB = primary=>link(read('B')?.result ? 'See Form B results' : 'Open Form B','practice-test.html?form=B',primary);
  const audio = (clip,label)=>`<details class="between-audio"><summary>${esc(label)}</summary>
    <audio controls preload="none" src="assets/practice-review/${clip}.mp3" aria-label="${esc(label)}"></audio></details>`;

  function readCase(skill) {
    try {
      const saved = JSON.parse(localStorage.getItem(key(skill)));
      if (['claim','evidence','explain','complete'].includes(saved?.stage)) return saved;
    } catch {}
    return {stage:'claim',text:''};
  }

  const state = active ? readCase(active) : null;

  function save() {
    try {
      localStorage.setItem(key(active),JSON.stringify(state));
      status.textContent = 'Review saved in this browser.';
    } catch {
      status.textContent = 'Review is available while this tab stays open.';
    }
  }

  function hub() {
    const other = missed.filter(skill=>!Object.hasOwn(cases,skill));
    return title('Review before Form B',examA ? 'Start with any skills marked as missed on Form A. Use the evidence in a new case and explain your reasoning.'
      : 'Strengthen three Biology skills with new cases. Take Form A first if you want recommendations based on your results.')+
      `<div class="practice-forms between-cards">${order.map(skill=>{
        const item = cases[skill];
        const saved = readCase(skill).stage;
        const label = saved === 'complete' ? 'Review your explanation' : saved === 'claim' ? 'Try a fresh case' : 'Resume practice';
        return `<section class="panel practice-card"><h2>${esc(item.title)}</h2><p>${esc(item.caseTitle)}</p>
          <p class="practice-note">${saved === 'complete' ? 'Practice complete' : missed.includes(skill) ? 'Missed on Form A' : 'Additional practice'}</p>
          ${link(label,url(skill),missed.includes(skill)&&saved!=='complete')}</section>`;
      }).join('')}</div>
      ${other.length ? `<section class="panel"><h2>Other skills missed on Form A</h2><ul>${other.map(skill=>
        `<li><a href="./#lesson/${skill}">${esc(skills.get(skill) ?? skill)}</a></li>`).join('')}</ul></section>` : ''}
      <div class="actions practice-actions">${link(examA ? 'Return to Form A results' : 'Open Form A','practice-test.html?form=A')}${formB(!!examA)}</div>`;
  }

  function table({caption,headers,rows}) {
    return `<div class="practice-data table-scroll" tabindex="0" role="region" aria-label="${esc(caption)}"><table>
    <caption>${esc(caption)}</caption><thead><tr>${headers.map(heading=>`<th scope="col">${esc(heading)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(row=>`<tr>${row.map((cell,i)=>i===0 ? `<th scope="row">${esc(cell)}</th>` : `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }

  function explanation(item) {
    if (state.stage === 'complete') {
      const next = order.find(skill=>skill!==active && missed.includes(skill) && readCase(skill).stage!=='complete');
      return `<section class="panel"><h2 tabindex="-1" data-compare-title>Compare your explanation</h2>
        <h3>Your explanation</h3><p class="between-writing">${esc(state.text)}</p>
        <h3>Example explanation</h3><p>${esc(item.example)}</p>${audio(active,'Hear the example with Voicebox')}
        <p><strong>Check your reasoning</strong> ${esc(item.check)}</p>
        <div class="actions"><button class="secondary" type="button" data-edit>Revise my explanation</button>
        ${next ? link('Practice '+cases[next].title,url(next),true) : formB(true)}</div></section>`;
    }
    return `<section class="panel"><h2 tabindex="-1" data-compare-title>Explain the connection</h2>
      <p id="between-prompt">${esc(item.writing)}</p>
      <form data-explain><label for="between-answer">Your explanation</label>
      <textarea id="between-answer" aria-describedby="between-prompt" rows="4" maxlength="1500" required>${esc(state.text)}</textarea>
      <p class="error" data-explain-error role="status"></p>
      <button class="btn" type="submit">Compare with an example</button></form></section>`;
  }

  function show(focus = false) {
    main.querySelectorAll('audio').forEach(player=>player.pause());
    if (!active) {
      main.innerHTML = hub();
      return;
    }
    const item = cases[active];
    const answering = ['claim','evidence'].includes(state.stage);
    main.innerHTML = `<p class="breadcrumbs"><a href="${url()}">All targeted review</a> · ${esc(item.title)}</p>`+
      title(item.caseTitle,item.intro)+
      `<section class="panel">${table(item.table)}${answering ? audio('directions','Hear the directions with Voicebox') : ''}</section>`+
      (answering ? '<section class="panel between-check" data-between-checkpoint></section>' : explanation(item))+
      `<div class="actions practice-actions">${link('All targeted review',url())}${formB(false)}</div>`;
    const checkpoint = main.querySelector('[data-between-checkpoint]');
    if (checkpoint) window.EOCCheckpoint.mount(checkpoint,{
      questions:item.checkpoint,
      board:active,
      startAt:state.stage,
      buttonLabel:'Write my explanation',
      confirmedPart:state.confirmed,
      onCorrect:part=>{state.confirmed=part;save();},
      onPart:part=>{state.stage=part;delete state.confirmed;save();},
      onDone:()=>{state.stage='explain';save();show(true);},
    });
    if (focus) main.querySelector('[data-compare-title]')?.focus();
  }

  main.addEventListener('input',event=>{
    if (event.target.id !== 'between-answer') return;
    state.text = event.target.value;
    save();
  });
  main.addEventListener('submit',event=>{
    if (!event.target.matches('[data-explain]')) return;
    event.preventDefault();
    const draft = state.text.trim();
    if (!draft) {
      main.querySelector('[data-explain-error]').textContent = 'Write your explanation before comparing.';
      main.querySelector('#between-answer').focus();
      return;
    }
    state.stage='complete';
    save();
    show(true);
  });
  main.addEventListener('click',event=>{
    if (!event.target.closest('[data-edit]')) return;
    state.stage='explain';
    save();
    show(true);
  });
  show();
})();
