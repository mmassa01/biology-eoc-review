(() => {
  'use strict';
  const params = new URLSearchParams(location.search);
  const [topic, id] = (params.get('case') ?? '').split('/');
  const course = Object.hasOwn(window.EOC_CHAPTERS,topic) ? window.EOC_CHAPTERS[topic] : [];
  const spec = course.find(item => item.id === id);
  const main = document.getElementById('chapter');
  const status = document.getElementById('chapter-saved');
  const audio = document.getElementById('chapter-coach');
  const support = window.StudentSupport;
  const boards = window.BiologyBlackboard;
  const boardKey = topic+'/'+id;
  const stageNames = ['Watch the case','Run the lab','Answer with evidence','Try a new case'];
  const library = './#investigations';
  if (!spec) {
    main.innerHTML = `<h1>Choose an EOC lab chapter</h1><p><a href="${library}">See all lab paths</a></p>`;
    return;
  }

  const key = `biology-eoc-chapter/${topic}/${id}/1`;
  const dir = `assets/eoc-chapters/${topic}-${id}`;
  const filmVersion = '?v=story1';
  const observation = window.EOC_CHAPTER_OBSERVATIONS?.[`${topic}/${id}`];
  const steps = {film:0,bench:1,checkpoint:2,transfer:3,report:3,revisit:2,followup:3};
  const initial = {stage:'film',pending:null,runs:[],part:'claim',answer:null,firstAnswer:null,practiceAttempts:[]};
  let state = {...initial};
  try {
    const restored = JSON.parse(localStorage.getItem(key));
    if (restored && Object.hasOwn(steps,restored.stage)) state = {...state,...restored};
    status.textContent = 'Progress saved on this device';
  } catch {
    status.textContent = 'Progress is available for this session';
  }
  const next = course[course.indexOf(spec)+1];
  const practice = window.EOC_CHAPTER_PRACTICE[`${topic}/${id}`];
  const freshItem = () => practice.find(item=>!state.practiceAttempts.some(attempt=>attempt.id === item.id));
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const copy = text => `<p>${esc(text)}</p>`;
  const heading = heading => `<h2 id="chapter-stage" tabindex="-1">${esc(heading)}</h2>`;
  const action = (label,command,secondary = false) => `<button class="${secondary ? 'secondary' : 'btn'}" type="button" data-command="${command}">${esc(label)}</button>`;
  const renderLink = (label,url,secondary = false) => `<a class="${secondary ? 'secondary' : 'btn'}" href="${url}">${esc(label)}</a>`;
  const runById = run => spec.lab.runs.find(item => item.id === run);
  const finishedRuns = () => spec.lab.runs.every(run => state.runs.includes(run.id));
  if (params.has('review') && finishedRuns() && state.firstAnswer !== null) {
    state.stage='revisit';
    params.delete('review');
    history.replaceState(null,'',location.pathname+'?'+params);
  }

  function save() {
    try {
      state.updatedAt = Date.now();
      localStorage.setItem(key,JSON.stringify(state));
      status.textContent = 'Progress saved on this device';
    } catch {
      status.textContent = 'Progress is available for this session';
    }
  }

  function stop() {
    support.pauseAll(main);
    support.stop(audio);
  }

  function speak(track) {
    stop();
    audio.src = `assets/eoc-chapters/${track}.mp3`;
    audio.play().catch(()=>{status.textContent = 'Audio could not play. Read the directions or feedback on this page.';});
  }

  function guide(track,text) {
    return `<aside class="coach" aria-label="Voicebox directions">${copy(text)}
      <button class="secondary" type="button" data-voice="${track}">Play directions</button></aside>`;
  }

  function mediaCredits() {
    if (topic === 'classification' && id === 'wingprint') return '<p class="minor">Monarch footage from the U.S. Fish and Wildlife Service and bumblebee footage from The Wingprint Mystery introduce the original wing comparison animation.</p>';
    if (topic === 'cells' && id === 'light') return '<p class="minor">Cordgrass footage from Marsh Rescue opens the original light and dark chamber animation.</p>';
    if (topic === 'cells' && id === 'bubble') return '<p class="minor">The opening uses illustrative Google Flow lab footage. The three-condition foam comparison is an original teaching model.</p>';
    if (topic === 'cells' && id === 'division') return '<p class="minor">Fixed onion-root micrograph by the Berkshire Community College Bioscience Image Library, <a href="https://commons.wikimedia.org/wiki/File:Mitotic_Stages_in_Apical_Meristem_of_Allium_Root_Tip_(23581048618).jpg">CC0 1.0</a>. Edited <a href="https://commons.wikimedia.org/wiki/File:Chromosome-Dynamics-Visualized-with-an-Anti-Centromeric-Histone-H3-Antibody-in-Allium-pone.0051315.s007.ogv">3D microscope reconstruction</a> by Nagaki, Yamamoto, Yamaji, Mukai and Murata (2012), PLOS ONE, <a href="https://creativecommons.org/licenses/by/2.5/">CC BY 2.5</a>. The comparison animations are teaching models.</p>';
    if (spec.film.visual === 'redfish') return '<p class="minor">Redfish footage from the Marsh Rescue investigation introduces the simulated food web.</p>';
    return spec.film.visual === 'fossil' ? '<p class="minor">Edited photograph of a <a href="https://collections.museumsvictoria.com.au/specimens/1558834">Tiktaalik reconstruction</a> by Tom Davies, photographed by Jon Augier, Museums Victoria, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. The fossil and genomic evidence is described in the research linked below.</p>' :
      spec.film.visual === 'finch' ? '<p class="minor"><a href="https://commons.wikimedia.org/wiki/File:American_goldfinch.webm">Footage</a> by Dennis.insect.filmer, edited to narration. This adapted film is licensed <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p>' :
      ['plant','pea'].includes(spec.film.visual) ? '<p class="minor">Greenhouse footage contributed by Alicia Rosenbaum. The evidence diagrams are original teaching models.</p>' : '';
  }

  function movie() {
    const details = spec.film.description ?? '';
    const narration = window.EOC_FILM_NARRATION?.[dir.slice(7) + '/film'] ?? [spec.film.text];
    return heading('Watch the case film') + copy(spec.opening) +
      `<div class="film"><button class="film-launch" type="button" data-command="play" aria-label="Start case film">
      <img src="${dir}/film.webp${filmVersion}" width="1280" height="720" alt=""><span>Start case film</span></button>
      <video hidden controls playsinline preload="none" aria-label="Case film" poster="${dir}/film.webp${filmVersion}">
      <source src="${dir}/film.mp4${filmVersion}" type="video/mp4">
      <track default kind="captions" label="English" srclang="en" src="${dir}/film.vtt${filmVersion}"></video></div>
      <section class="panel" data-ready hidden>
        <h3 tabindex="-1">Take one clue to the bench</h3>
        ${observation ? `<form data-form="notice">
          <fieldset><legend>${esc(observation.question)}</legend><div class="options">
            ${observation.options.map((choice,index)=>`<label><input type="radio" name="clue" value="${index}" required> ${esc(choice)}</label>`).join('')}
          </div></fieldset>
          <button type="submit" class="secondary">Check what I noticed</button>
        </form><p class="feedback" data-observation role="status" hidden></p>` : ''}
        ${boards?.markup(boardKey,{lesson:true}) ?? ''}<p>${action('Open the lab bench','bench')}</p>
      </section>
      <p data-error class="error" hidden>Video playback is unavailable. Open the reading version to continue.</p>
      <details data-film-reading><summary>Read the film instead</summary>${copy(details)}${narration.map(copy).join('')}${action('I’ve read it. Try the observation','notice')}</details>${references()}`;
  }

  function table(run) {
    return `<div class="table-scroll" role="region" tabindex="0" aria-label="${esc(run.label)}">
      <table><caption>${esc(run.label)}</caption><thead><tr>${spec.lab.headers.map(value=>`<th scope="col">${esc(value)}</th>`).join('')}</tr></thead>
      <tbody>${run.rows.map(row=>`<tr>${row.map((value,index)=>index===0 ? `<th scope="row">${esc(value)}</th>` : `<td>${esc(value)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }

  function boardRows() {
    const headers = spec.lab.headers.slice(1);
    return state.runs.map(runById).filter(Boolean).slice(0,3).map(run=>{
      const [label,...values] = run.rows[0];
      return [label, values.map((value,index)=>headers[index]+': '+value).join(' · ')];
    });
  }

  function notebook(open = false) {
    const runs = state.runs.map(runById).filter(Boolean);
    return runs.length ? `<details class="panel" ${open ? 'open' : ''}><summary>Lab notebook · ${runs.length} of ${spec.lab.runs.length} recorded</summary>${runs.map(table).join('')}</details>` : '';
  }

  function instrument(run) {
    if (!['light','bubble','food-web'].includes(id)) return '';
    const all = spec.lab.runs.flatMap(entry=>entry.rows.map(row=>Number(row.at(-1))));
    const ceiling = Math.max(...all);
    if (!Number.isFinite(ceiling) || ceiling <= 0) return '';
    const label = spec.lab.headers.at(-1);
    return `<figure class="run-chart"><figcaption>${esc(label)}</figcaption>
      ${run.rows.map(row=>`<div class="chart-line"><span>${esc(row[0])}</span>
      <meter value="${Number(row.at(-1))}" min="0" max="${ceiling}" aria-label="${esc(row[0]+', '+label)}"></meter>
      <strong>${esc(row.at(-1))}</strong></div>`).join('')}</figure>`;
  }

  function bench() {
    const pending = runById(state.pending);
    return heading('Run the investigation') + copy(spec.lab.directions) +
      guide('bench','Run every setup and save the results to your notebook. Compare the evidence before you open the EOC checkpoint.') +
      `<form data-form="run"><fieldset><legend>Choose a setup</legend><div class="options">
      ${spec.lab.runs.map(run=>`<label><input type="radio" name="run" value="${esc(run.id)}" required${state.pending === run.id ? ' checked' : ''}> ${esc(run.label)}${state.runs.includes(run.id) ? ' · recorded' : ''}</label>`).join('')}
      </div></fieldset><button type="submit" class="btn">Run setup</button></form>
      ${pending ? `<section class="lab-trial"><h3>Read the results</h3>
      ${pending.note ? copy(pending.note) : ''}${instrument(pending)}${state.runs.includes(pending.id) ? '' : table(pending)}
      ${state.runs.includes(pending.id) ? '<p>Run saved in your notebook.</p>' : action('Record this run','record')}</section>` : ''}
      ${notebook(true)}${finishedRuns() ? action('Open the EOC checkpoint','checkpoint') : state.runs.length ? '<p role="status">Run another setup. Compare your recorded results when the notebook is complete.</p>' : ''}`;
  }

  function checkpoint(revisiting = false) {
    return heading(revisiting ? 'Revisit the evidence' : 'Answer with your lab evidence') +
      guide('checkpoint','Use your lab notebook. First choose the claim that fits your results. Then choose the evidence that supports it.') +
      notebook(true) + '<section class="panel" data-checkpoint></section>';
  }

  function transfer() {
    const problem = spec.transfer;
    return heading('Apply it on your own') + copy('Work on this new case without the notebook. Feedback appears after you submit.') +
      `<form data-form="transfer"><fieldset><legend>${esc(problem.question)}</legend><div class="options">
      ${problem.options.map((option,index)=>`<label><input type="radio" name="answer" value="${index}" required> ${esc(option.label)}</label>`).join('')}
      </div></fieldset><button type="submit" class="btn">Submit independent answer</button></form>`;
  }

  function followup() {
    const item = freshItem();
    if (!item) return report();
    return heading('Try a fresh EOC example') +
      `<form data-form="followup"><fieldset><legend>${esc(item.prompt)}</legend><div class="options">
      ${item.options.map((label,index)=>`<label><input type="radio" name="answer" value="${index}" required> ${esc(label)}</label>`).join('')}
      </div></fieldset><button type="submit" class="btn">Submit fresh answer</button></form>`;
  }

  function report() {
    const correct = state.firstAnswer === spec.transfer.answer;
    const first = correct ? 'Correct on the first independent attempt.' : 'Incorrect on the first independent attempt. '+(spec.transfer.options[state.firstAnswer]?.hint ?? 'Review the evidence and try a fresh example.');
    const practiced = state.practiceAttempts.some(attempt=>attempt.correct);
    const fresh = freshItem();
    const review = !correct && !practiced && !!fresh;
    const revisit = action(fresh ? 'Revisit the supporting evidence' : 'Review the supporting evidence','revisit',!review);
    const advance = next ? renderLink('Next: '+next.title,`chapter.html?case=${topic}/${next.id}`,review)
      : renderLink('Return to my progress','./#results',review);
    return heading('Your EOC lab result') + `<p><strong>Lab checkpoint complete.</strong> You chose a claim and the evidence to support it.</p>` +
      `<p><strong>First independent result.</strong> ${esc(first)}
        ${!correct && spec.transfer.options[state.firstAnswer]?.hint ? `<button type="button" class="secondary" data-voice="${topic}-${id}/transfer-${state.firstAnswer}">Play hint</button>` : ''}</p>` +
      (!correct ? boards?.markup(boardKey,{clue:spec.transfer.options[state.firstAnswer]?.hint}) ?? '' : '') +
      state.practiceAttempts.map((attempt,index)=>{
        const item = practice.find(question=>question.id === attempt.id);
        return `<p><strong>Fresh practice ${index+1}.</strong> ${attempt.correct ? 'Correct.' : 'Needs review.'} ${esc(item?.why)}
          <button type="button" class="secondary" data-voice="${topic}-${id}/practice-${attempt.id}">Play explanation</button></p>`;
      }).join('') +
      (!fresh && !practiced && !correct ? copy('Review the notebook and work through the explanations above before moving on.') : '') +
      copy(spec.transfer.takeaway) +
      `<h3>What to do next</h3><div class="actions">${review ? revisit+advance : advance+revisit}</div>` +
      notebook() + references();
  }

  function references() {
    return `<details><summary>Science sources and film credits</summary>${mediaCredits()}<ul>${spec.sources.map(source=>`<li><a href="${esc(source.url)}">${esc(source.title)}</a></li>`).join('')}</ul></details>`;
  }

  const pages = {film:movie,bench,checkpoint,transfer,report,revisit:()=>checkpoint(true),followup};
  function render(focus = false) {
    document.title = spec.title+' | Biology EOC Field Guide';
    const current = steps[state.stage];
    document.getElementById('chapter-header').innerHTML = `<div class="case-head" data-theme="${topic}"><div class="wrap small-wrap">
      <p class="eyebrow">${esc(spec.standards.join(' · '))}</p><h1>${esc(spec.title)}</h1>
      <p class="case-question">${esc(spec.question)}</p>
      <ol class="lab-progress" aria-label="Chapter progress">${stageNames.map((name,index) =>
        `<li${index === current ? ' aria-current="step"' : index < current ? ' class="done"' : ''}>${index < current ? `<button type="button" class="student-review-link" data-chapter-review="${index}">${name}</button>` : name}</li>`).join('')}</ol></div></div>`;
    support.pauseAll(main);
    main.innerHTML = pages[state.stage]();
    const player = main.querySelector('video');
    if (player) {
      const next = main.querySelector('[data-ready]');
      const error = main.querySelector('[data-error]');
      player.addEventListener('ended',()=>{
        next.hidden = false;
        if (next.isConnected && !document.fullscreenElement) next.querySelector('h3').focus();
      });
      player.addEventListener('timeupdate',()=>{if (support.narrationFinished(player)) next.hidden = false;});
      player.addEventListener('error',()=>{error.hidden = false;});
      player.querySelector('source').addEventListener('error',()=>{error.hidden = false;});
    }
    const check = main.querySelector('[data-checkpoint]');
    if (check) window.EOCCheckpoint.mount(check,{
      questions:spec.checkpoint,
      board:boardKey,
      boardOptions:()=>({rows:boardRows()}),
      startAt:state.stage === 'revisit' ? 'evidence' : state.part,
      pause:stop,
      voice:(part,choice)=>`${dir}/${part}-${choice}.mp3`,
      confirmedPart:state.stage === 'revisit' ? state.revisitConfirmed : state.checkpointConfirmed,
      onCorrect:part=>{
        if (state.stage === 'revisit') state.revisitConfirmed = part;
        else state.checkpointConfirmed = part;
        save();
      },
      onPart:part=>{state.part=part;delete state.checkpointConfirmed;save();},
      buttonLabel:state.stage === 'revisit' ? (freshItem() ? 'Try a fresh example' : 'Return to my result') : 'Open the independent case',
      onDone:()=>{
        if (state.stage === 'revisit') {delete state.revisitConfirmed;go(freshItem() ? 'followup' : 'report');}
        else go('transfer');
      },
    });
    if (focus) {
      main.querySelector('#chapter-stage').focus({preventScroll:true});
      scrollTo(0,0);
    }
  }

  function go(stage) {
    stop();
    state.stage = stage;
    save();
    render(true);

  }
  main.addEventListener('submit',event=>{
    const form = event.target;
    if (!form.dataset.form) return;
    event.preventDefault();
    const values = new FormData(form);
    if (form.dataset.form === 'notice') {
      const feedback = main.querySelector('[data-observation]');
      feedback.hidden = false;
      feedback.textContent = Number(values.get('clue')) === observation.answer
        ? `Correct. ${observation.feedback}`
        : `Take another look. ${observation.hint}`;
      if (Number(values.get('clue')) !== observation.answer) boards?.show(feedback,boardKey,{scope:'film',clue:observation.hint});
      else boards?.clear(feedback);
    } else if (form.dataset.form === 'run' && runById(values.get('run'))) {
      state.pending = values.get('run');
      save();
      render();
      main.querySelector('[data-command="record"]')?.focus();
    } else if (form.dataset.form === 'transfer') {
      state.answer = Number(values.get('answer'));
      state.firstAnswer ??= state.answer;
      go('report');
      if (state.firstAnswer !== spec.transfer.answer && spec.transfer.options[state.firstAnswer]?.hint) {
        speak(`${topic}-${id}/transfer-${state.firstAnswer}`);
      }
    } else if (form.dataset.form === 'followup') {
      const item = freshItem();
      const answer = Number(values.get('answer'));
      if (!item || !Object.hasOwn(item.options,answer)) return;
      state.practiceAttempts.push({id:item.id,answer,correct:answer === item.key});
      go('report');
      speak(`${topic}-${id}/practice-${item.id}`);
    }
  });
  main.addEventListener('click',event=>{
    const button = event.target.closest('button');
    if (!button) return;
    switch (button.dataset.command) {
      case 'play': {
        const player = main.querySelector('video');
        button.hidden = true;
        player.hidden = false;
        support.play(player);
        return;
      }
      case 'bench': return go('bench');
      case 'notice': {
        stop();
        const ready = main.querySelector('[data-ready]');
        ready.hidden = false;
        ready.querySelector('h3').focus();
        return;
      }
      case 'record':
        if (!runById(state.pending) || state.runs.includes(state.pending)) return;
        state.runs.push(state.pending);
        save();
        render();
        if (finishedRuns()) return main.querySelector('[data-command="checkpoint"]')?.focus();
        return [...main.querySelectorAll('input[name="run"]')].find(input=>!state.runs.includes(input.value))?.focus();
      case 'checkpoint':
        if (finishedRuns()) go('checkpoint');
        return;
      case 'revisit': return go('revisit');
    }
    if (button.dataset.voice) speak(button.dataset.voice);
  });
  document.addEventListener('click',event=>{
    const review = event.target.closest('[data-chapter-review]')?.dataset.chapterReview;
    if (review === undefined) return;
    if (review === 'sources') return support.review('Sources and media',mediaCredits()+
      `<ul>${spec.sources.map(source=>`<li><a href="${esc(source.url)}" target="_blank" rel="noopener">${esc(source.title)}</a></li>`).join('')}</ul>`);
    const index = Number(review);
    const contents = [
      () => `<div class="film"><video controls playsinline preload="none" aria-label="Replay case film" poster="${dir}/film.webp${filmVersion}">
      <source src="${dir}/film.mp4${filmVersion}" type="video/mp4">
      <track default kind="captions" label="English" srclang="en" src="${dir}/film.vtt${filmVersion}"></video></div>`+
      copy(spec.opening)+copy(spec.film.description)+copy(spec.film.text),
      () => notebook(true),
      () => notebook(true)+Object.values(spec.checkpoint).map(question=>
        `<h3>${esc(question.question)}</h3>${copy(question.options[question.answer].label)}`).join(''),
    ];
    // Show worked answers only after the student has submitted the independent case.
    const material = index === 2 && state.firstAnswer === null ? notebook(true) : contents[index]?.() ?? '';
    support.review(stageNames[index],material);
  });
  render();
})();
