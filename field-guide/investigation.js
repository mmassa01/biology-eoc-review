(() => {
  'use strict';

  const params = new URLSearchParams(location.search);
  const id = params.get('lab');
  const spec = Object.hasOwn(window.EOC_LABS ?? {}, id) ? window.EOC_LABS[id] : null;
  const main = document.getElementById('lab');
  const header = document.getElementById('case-header');
  const audio = document.getElementById('coach-audio');
  const storage = document.getElementById('saved');
  const support = window.StudentSupport;
  const boards = window.BiologyBlackboard;
  const library = './#investigations';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char =>
    ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const button = (label, command, secondary = false) =>
    `<button class="${secondary ? 'secondary' : 'btn'}" type="button" data-command="${command}">${escape(label)}</button>`;
  const submit = label => `<button class="btn" type="submit">${escape(label)}</button>`;
  if (!spec) {
    main.innerHTML = `<h1>Choose a virtual lab</h1><p><a href="${library}">See all virtual labs</a></p>`;
    return;
  }

  const coach = {
    prediction: 'Pick a prediction. If you are unsure, choose I’m not sure yet. Then select Save prediction.',
    trial: 'Choose a setup and select Run setup. Read the results, then select Record this run. Compare your results before choosing which setup supports a conclusion.',
    cite: 'Read the passage. Select a numbered sentence to highlight it and cite it. Look for the sentence that helps explain your recorded results.',
    write: 'Use your results and highlighted sentence to draft a claim, evidence, and reasoning paragraph. Check the three links below your draft, then select Check my explanation.',
    transfer: 'Try this new case on your own. Select the best answer, then choose Submit independent check.',
    recap: 'Pause and recall your result before opening the recap. Select Revisit practice if you want to try a fresh example with coaching.',
  };
  const milestones = ['Investigate', 'Run the lab', 'Make your case', 'Check your understanding'];
  const phases = {opening:0, prediction:0, guided:0, trial:1, cite:2, write:2, exam:3, transfer:3, report:3, revisit:3};
  const chapterTarget = {classification:'microscope',ecology:'runoff',evolution:'chance'}[id];
  const readings = {
    classification: [{columns:2, next:'Inspect wing surfaces'}, {columns:4}],
    ecology: [{columns:3, next:'Advance to Day 2'}, {columns:4, next:'Advance to Day 5'}, {columns:5}],
    evolution: [{columns:3, next:'Count the next generation'}, {columns:4}],
  }[id];
  const key = `biology-eoc-investigation/${id}/1`;
  const initial = {page:'opening', prediction:null, step:0, teaching:{}, fresh:false, runs:[], record:null,
    citation:null, draft:'', selections:{}, submitted:null, independent:null, revisitAttempts:[], examPart:'claim',examDone:false};
  let state = structuredClone(initial);
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved && Object.hasOwn(phases, saved.page)) state = {...state, ...saved};
    storage.textContent = 'Progress saved on this device';
  } catch {
    storage.textContent = 'Progress is available for this session';
  }
  let activeRun = null;
  let reading = 0;
  const requestedReview = params.get('review');
  if (['eoc','practice'].includes(requestedReview) && state.record && state.independent !== null) {
    if (requestedReview === 'eoc') state.examPart = 'claim';
    state.page = requestedReview === 'eoc' ? 'exam' : 'revisit';
    params.delete('review');
    history.replaceState(null,'',location.pathname+'?'+params);
  }
  const dir = `assets/investigations/${id}`;
  const filmVersion = name => {
    if (id === 'ecology' && name === 'opening') return '?v=creek-return1';
    return id === 'classification' && name !== 'recap' ? '?v=wingprint3' : '?v=story1';
  };
  const filmNarration = name => window.EOC_FILM_NARRATION?.[dir.slice(7) + '/' + name];
  const voice = clip => clip === 'eoc' ? 'assets/eoc-chapters/checkpoint.mp3' :
    `assets/investigations/${clip.startsWith('common-') ? clip : id+'/'+clip}.mp3`;
  const currentStep = () => spec.steps[state.step];
  const revisitIndex = () => spec.transfer.revisitSteps?.[state.independent] ?? spec.transfer.revisitStep ?? spec.steps.length-1;
  const revisitItem = () => window.EOC_ANCHOR_PRACTICE[id][revisitIndex()]
    .find(item=>!state.revisitAttempts.some(attempt=>attempt.id === item.id));
  const optionById = id => spec.trial.options.find(option => option.id === id);
  const savedRun = () => optionById(state.record);
  const syncedSubmission = () => state.submitted?.text === state.draft &&
    ['claim','evidence','reasoning'].every(name => state.submitted.selections[name] === state.selections[name]);

  function save() {
    try {
      state.updatedAt = Date.now();
      localStorage.setItem(key, JSON.stringify(state));
      storage.textContent = 'Progress saved on this device';
    } catch {
      storage.textContent = 'Progress is available for this session';
    }
  }

  function playVoice(clip, manual = false) {
    if (!clip) return;
    support.pauseAll(main);
    support.stop(audio);
    audio.src = voice(clip);
    audio.play().catch(() => {
      if (manual) storage.textContent = 'Audio could not play. The directions and feedback are available in text.';
    });
  }

  function directions(text, clip) {
    return `<aside class="coach" aria-label="Voicebox directions"><p>${escape(text)}</p>
      <button type="button" class="secondary" data-voice="${clip}">Play directions</button></aside>`;
  }

  function boardRows() {
    const run = savedRun();
    if (!run) return [];
    if (id === 'classification') return run.rows.map(row=>[row[0],row[1]+' · '+row[3]]);
    if (id === 'ecology') return run.rows.filter(row=>row[1]==='1').map(row=>[row[0]+' · Replicate 1',row[4]+' mg/L oxygen on Day 5']);
    return run.rows.map(([label,deep,shallow,young])=>[label,deep+' deep-beaked survivors · '+young+' deep-beaked offspring']);
  }
  function setFeedback(text, clip, extra = '', options = null) {
    const box = main.querySelector('#lab-feedback');
    box.innerHTML = `<p>${escape(text)}</p>${extra}${clip ? `<div class="actions"><button type="button" class="secondary" data-voice="${clip}">Replay feedback</button></div>` : ''}`;
    if (options) boards?.show(box,options.key || id,{rows:boardRows(),...options});
    else boards?.clear(box);
    box.focus();

  }

  const feedbackArea = '<div class="feedback" id="lab-feedback" role="status" tabindex="-1"></div>';
  const heading = text => `<h2 id="current-stage" tabindex="-1">${escape(text)}</h2>`;
  const copy = text => `<p>${escape(text)}</p>`;
  const checked = truth => truth ? ' checked' : '';
  const answerForm = (mode, question, options, label) => `<form data-form="${mode}"><fieldset><legend>${escape(question)}</legend><div class="options">${options.map((option,index) =>
    `<label><input required type="radio" name="choice" value="${index}"> ${escape(option.label ?? option)}</label>`).join('')}</div></fieldset>${submit(label)}</form>`;

  function film(name, label, script, action) {
    return `<div class="film"><button type="button" class="film-launch" data-play-film aria-label="${escape(label)}">
        <img src="${dir}/${name}.webp${filmVersion(name)}" alt="" width="1280" height="720"><span>${escape(label)}</span></button>
      <video controls playsinline preload="none" hidden aria-label="${escape(label)}" poster="${dir}/${name}.webp${filmVersion(name)}">
        <source src="${dir}/${name}.mp4${filmVersion(name)}" type="video/mp4"><track kind="captions" label="English" srclang="en" src="${dir}/${name}.vtt${filmVersion(name)}" default>
      </video></div><p data-film-ready hidden>${button(action, 'after-film')}</p>
      <p data-film-error hidden class="error">The film didn’t load. Open the reading version to continue.</p>
      <details><summary>Read the film instead</summary>${script.map(copy).join('')}${button('I’ve read it. '+action, 'after-film', true)}</details>`;
  }

  function missionBrief() {
    return `<section class="museum-brief" aria-labelledby="museum-brief-title">
      <div class="museum-brief-hero">
        <div class="museum-brief-intro">
        <h2 id="museum-brief-title">Help the museum build its insect family tree</h2>
        <p>The museum has four insects to put on display. Which pair belongs on the closest branches?</p>
        <figure class="museum-brief-tree" aria-label="On this practice tree, A and B share a branch point. C joins farther back.">
          ${branchMap(['A', 'B', 'C'])}
          <figcaption>Practice tree. Follow A and B back to the highlighted branch point.</figcaption>
        </figure>
        <button type="button" class="secondary" data-voice="mission-brief">Play mission briefing</button>
        <a class="lab-mission-next" href="#mission-film-start">Go to the field clip</a>
        </div>
        <figure class="museum-brief-photo">
          <img src="assets/investigations/classification/mission-monarch.webp" width="1280" height="720" alt="A monarch resting on a yellow flower, with its patterned wing in profile.">
          <figcaption>Monarch · Field observation</figcaption>
        </figure>
      </div>
      <ol class="museum-brief-route">
        <li><strong>Read the tree</strong><span>Trace two branches back to a shared ancestor.</span></li>
        <li><strong>Compare the wing scans</strong><span>Check the same wing region at the same magnification.</span></li>
        <li><strong>Make your recommendation</strong><span>Choose a pair and cite what you saw.</span></li>
      </ol>
    </section>`;
  }

  function opening() {
    const name = id === 'ecology' ? 'creek' : 'finch';
    const briefing = id === 'classification' ? missionBrief() : window.LabMission.render(name, {
      audio: `${dir}/brief-${name}.mp3${id === 'ecology' ? '?v=creek-return1' : ''}`, image: `${dir}/brief-${name}.webp`
    });
    const intro = briefing + '<div id="mission-film-start" tabindex="-1">'+heading('Watch the field clue')+'</div>';
    return intro +
      film('opening','Start lesson',[...spec.film.map(shot => shot.description).filter(Boolean), ...(filmNarration('opening') ?? spec.film.map(shot => shot.text))],'Make a prediction') +
      ({
        classification:'<p class="minor">Film footage from the <a href="https://commons.wikimedia.org/wiki/File:Monarch_(Danaus_plexippus).webm">U.S. Fish and Wildlife Service</a> and <a href="https://commons.wikimedia.org/wiki/File:Bumblebee_on_flowers.webm">Роман Рябенко</a> (CC0 bumblebee clip, cropped).</p>',
        ecology:'<p class="minor">Field footage from the Marsh Rescue investigation illustrates a fictional monitoring case. You’ll collect simulated tank readings.</p>',
        evolution:'<p class="minor"><a href="https://commons.wikimedia.org/wiki/File:American_goldfinch.webm">American goldfinch footage</a> by Dennis.insect.filmer, trimmed and timed to narration. The adapted films are licensed <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p>',
      })[id];
  }

  function prediction() {
    const choices = [...(spec.predictions ?? ['I expect the two groups to show a difference.', 'I expect little or no difference.']), 'I’m not sure yet.'];
    return heading('Make a prediction') + (spec.predictionNote ? copy(spec.predictionNote) : '') + directions(coach.prediction,'common-prediction') +
      answerForm('prediction',spec.predictionQuestion ?? spec.question,choices,'Save prediction');
  }

  function guided() {
    const step = currentStep();
    const clip = `teach-${state.step}`;
    if (!state.teaching[state.step]) {
      return heading(step.title) + film(clip,'Play teaching film',
        [step.visualDescription, ...(filmNarration(clip) ?? [step.teach])].filter(Boolean),'Apply the clue');
    }
    const practice = state.fresh ? step.fresh : step;
    return heading(state.fresh ? 'Try a fresh example' : step.title) +
      directions(step.directions,`step-${state.step}`) +
      (practice.context ? copy(practice.context) : '') +
      clueVisual(state.step, state.fresh) +
      answerForm('guided',practice.question,practice.options,'Check my answer') + feedbackArea +
      `<details><summary>Replay the teaching film</summary>${narratedPlayer(clip, 'Teaching film')}${copy(step.teach)}</details>`;
  }

  function narratedPlayer(name, label) {
    return `<div class="film"><video controls playsinline preload="none" aria-label="${escape(label)}" poster="${dir}/${name}.webp${filmVersion(name)}">
      <source src="${dir}/${name}.mp4${filmVersion(name)}" type="video/mp4"><track kind="captions" label="English" srclang="en" src="${dir}/${name}.vtt${filmVersion(name)}" default>
      </video></div>`;
  }

  function branchMap(labels, variant = '') {
    return `<div class="museum-branch-map ${variant}" aria-hidden="true">
            <i class="museum-line-a"></i><i class="museum-line-b"></i><i class="museum-line-c"></i>
            <i class="museum-line-newer"></i><i class="museum-line-older"></i>
            <i class="museum-node-newer"></i><i class="museum-node-older"></i>
            <span class="museum-tip-a">${escape(labels[0])}</span><span class="museum-tip-b">${escape(labels[1])}</span><span class="museum-tip-c">${escape(labels[2])}</span>
          </div>`;
  }

  function clueVisual(index, fresh) {
    if (id !== 'classification' || index !== 1) return '';
    const pair = fresh ? ['Moth','Butterfly'] : ['Dragonfly','Damselfly'];
    return `<figure class="tree-clue" aria-label="${pair[0]} and ${pair[1]} meet at the first branch point. Beetle joins farther back.">
      ${branchMap([...pair, 'Beetle'], 'guided-branch-map')}
      <figcaption>Trace from the tips toward the root.</figcaption></figure>`;
  }

  function results(option, columns = spec.trial.headers.length) {
    if (!option) return '';
    return `<div class="table-scroll" tabindex="0" role="region" aria-label="Recorded model results"><table><caption>${escape(option.label)} · simulated results</caption>
      <thead><tr>${spec.trial.headers.slice(0,columns).map(label => `<th scope="col">${escape(label)}</th>`).join('')}</tr></thead>
      <tbody>${option.rows.map(row => `<tr>${row.slice(0,columns).map((cell,index) => `<${index ? 'td' : 'th scope="row"'}>${escape(cell)}</${index ? 'td' : 'th'}>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }

  function resultChart(option) {
    if (id === 'classification') return '';
    const oxygen = id === 'ecology';
    const label = oxygen ? 'Day 5 oxygen (mg/L)' : 'Deep-beaked offspring (out of 40)';
    const scale = oxygen ? 8 : 40;
    const controlFloor = oxygen ? Math.min(...option.rows.filter(row=>row[0].startsWith('No added nutrients')).map(row=>Number(row.at(-1)))) : -Infinity;
    return `<figure class="run-chart"><figcaption>${label}</figcaption>${option.rows.map(row => {
      const name = oxygen ? `${row[0]}, tank ${row[1]}` : row[0];
      const value = Number(row.at(-1));
      const lower = oxygen && Number.isFinite(controlFloor) && row[0].startsWith('Extra nutrients') && value < controlFloor;
      return `<div class="chart-line"${lower ? ' data-lower-oxygen' : ''}><span>${escape(name)}${lower ? ' <small>Lower in this comparison</small>' : ''}</span>
        <meter min="0" max="${scale}" value="${value}" aria-label="${escape(name)}: ${label}"></meter><strong>${value}</strong></div>`;
    }).join('')}</figure>`;
  }

  function evidenceReturn() {
    const run = savedRun();
    return run && state.runs.includes(run.id) ? window.LabEvidenceReturn.render(id,run,spec.trial) : '';
  }

  function evidenceForWriting() {
    const evidence = evidenceReturn();
    return evidence ? `<details><summary>Return to the opening clue and your results</summary>${evidence}</details>` : '';
  }

  function trial() {
    const set = optionById(activeRun);
    const recorded = state.runs.map(optionById).filter(Boolean);
    const readingPhase = readings[reading];
    return heading('Run the virtual lab') + copy(spec.trial.directions) + directions(coach.trial,'common-trial') +
      (!activeRun && !recorded.length ? window.LabMission.bench(id) : '') +
      `<p><strong>Your prediction</strong> ${escape(state.prediction)}</p>
      <form data-form="run"><fieldset><legend>${escape(spec.trial.variable)}</legend><div class="options">
      ${spec.trial.options.map(option => `<label><input required type="radio" name="setup" value="${escape(option.id)}"${checked(activeRun === option.id)}> ${escape(option.label)}</label>`).join('')}</div></fieldset>${submit('Run setup')}</form>` +
      (set && !state.runs.includes(set.id) ? `<section class="lab-trial"><h3>Read the run</h3>${copy(set.control)}${state.runs.includes(set.id) && !readingPhase.next ? '' : results(set,readingPhase.columns)}
        ${readingPhase.next ? '' : resultChart(set)}
        ${readingPhase.next ? button(readingPhase.next,'next-reading') : state.runs.includes(set.id) ? '<p>Run recorded in your notebook.</p>' : button('Record this run','record')}</section>` : '') +
      (recorded.length ? `<details open><summary>Lab notebook (${recorded.length} recorded)</summary>${recorded.map(option=>results(option)).join('')}</details>` : '') +
      (recorded.length === 1 ? '<p>Run and record a different setup so you have two plans to compare.</p>' : '') +
      (state.record ? `<div class="feedback" role="status"><p><strong>Correct.</strong> ${escape(savedRun().control)} Your comparison is saved in the notebook.</p></div>
      ${evidenceReturn()}${button('Continue to Cite evidence','go-cite')}` : recorded.length >= 2 ? `<form data-form="interpret"><fieldset><legend>${escape(spec.trial.question)}</legend><div class="options">
      ${recorded.map(option => `<label><input type="radio" required name="comparison" value="${escape(option.id)}"> ${escape(option.label)}</label>`).join('')}
      </div></fieldset>${submit('Use this result')}</form>` : '') + feedbackArea;
  }

  function sources() {
    return `<p class="minor">Passage adapted for this investigation. ${spec.sources.map(source =>
      `<a href="${escape(source.url)}">${escape(source.title)}</a>`).join(' · ')}</p>`;
  }

  function passage(selectable) {
    return `<ol class="source-list">${spec.passage.map((line,index) =>
      `<li>${selectable ? `<button type="button" data-cite="${index}" aria-pressed="${index === state.citation}">${index+1}. ${escape(line)}</button>` :
      `<span${index === state.citation ? ' class="lab-quote"' : ''}>${index+1}. ${escape(line)}</span>`}</li>`).join('')}</ol>${sources()}`;
  }

  function cite() {
    return heading('Cite evidence') + directions(coach.cite,'common-cite') +
      `<h3>${escape(spec.passageTitle ?? 'Read the science behind your results')}</h3>${passage(true)}${feedbackArea}
      <div class="actions" data-cite-next${state.citation === spec.citation ? '' : ' hidden'}>${button('Write an explanation','go-write')}</div>
      <details><summary>See your recorded results</summary>${results(savedRun())}</details>`;
  }

  function selectCheck(name, entry) {
    const selected = entry.options[state.selections[name]];
    return `<label for="write-${name}">${escape(entry.label)}</label><select name="${name}" id="write-${name}" required>
      <option value="">Choose one</option>${entry.options.map((label,index) => `<option value="${index}"${state.selections[name] === index ? ' selected' : ''}>${escape(label)}</option>`).join('')}</select>
      <p class="minor selected-writing-option" data-full-option="${name}"${selected ? '' : ' hidden'}>${escape(selected)}</p>`;
  }

  function writing() {
    const part = spec.writing;
    return heading('Write an explanation') + copy(part.prompt) +
      copy('Check your explanation to unlock the EOC checkpoint.') + directions(coach.write,'common-write') +
      `<blockquote class="lab-quote"><strong>Sentence ${state.citation+1}</strong> ${escape(spec.passage[state.citation])}</blockquote>
      ${evidenceForWriting()}<details><summary>Open the lab notebook</summary>${results(savedRun())}</details><details><summary>Read the full passage</summary>${passage(false)}</details>
      <details><summary>How to build your paragraph</summary><p>State what the comparison supports. Name two readings from your notebook. Cite the numbered sentence, then explain how it connects those readings to your claim.</p></details>
      <form class="composer" data-form="writing"><label for="draft">Your evidence-based paragraph</label>
      <textarea id="draft" name="draft" required aria-describedby="draft-instructions">${escape(state.draft)}</textarea>
      <p id="draft-instructions" class="minor">Use the words “sentence ${state.citation+1}” when you cite the passage. The check looks for your citation and data references, then checks your choices below. Use the checklist in the feedback to review the quality of your reasoning.</p>
      ${['claim','evidence','reasoning'].map(name => selectCheck(name,part[name])).join('')}${submit('Check my explanation')}</form>${feedbackArea}
      <div class="actions" data-writing-next${syncedSubmission() ? '' : ' hidden'}>${button('Open the EOC checkpoint','go-exam')}</div>`;
  }

  function exam() {
    return heading('Answer with your lab evidence') +
      directions('Use your lab notebook. First choose the claim that fits your results. Then choose the evidence that supports it.','eoc') +
      results(savedRun()) + '<section class="panel" data-mission-exam></section>';
  }

  function transfer() {
    return heading('Check your understanding') + directions(coach.transfer,'common-transfer') +
      (spec.transfer.context ? copy(spec.transfer.context) : '') +
      copy('This independent check uses a new case and its own evidence.') + answerForm('transfer',spec.transfer.question,spec.transfer.options,'Submit independent check');
  }

  function report() {
    const correct = state.independent === spec.transfer.answer;
    const practiced = state.revisitAttempts.some(attempt=>attempt.correct);
    const review = !correct && !practiced && !!revisitItem();
    const hasCheckpoint = state.record && !state.examDone;
    const checkpoint = hasCheckpoint ? button('Answer the new EOC checkpoint','go-exam') : '';
    const revisit = button(revisitItem() ? 'Revisit practice' : 'Review the clue again','go-revisit',!review || hasCheckpoint);
    const advance = `<a class="${review || hasCheckpoint ? 'secondary' : 'btn'}" href="chapter.html?case=${id}/${chapterTarget}">Continue to the next EOC lab chapter</a>`;
    return heading('Your lab report') + `<p><strong>Independent check</strong> ${correct ? 'Correct on the first try.' : escape(spec.transfer.options[state.independent]?.hint ?? 'Review the evidence in a fresh example.')}
      ${!correct && spec.transfer.options[state.independent]?.hint ? `<button type="button" class="secondary" data-voice="transfer-${state.independent}">Play hint</button>` : ''}</p>` +
      (!correct ? boards?.markup(id,{rows:boardRows(),clue:spec.transfer.options[state.independent]?.hint}) ?? '' : '') +
      `<h3>What to do next</h3><div class="actions">${checkpoint}${review ? revisit+advance : advance+revisit}</div>` +
      state.revisitAttempts.map((attempt,index)=>{
        const item = window.EOC_ANCHOR_PRACTICE[id][revisitIndex()].find(question=>question.id === attempt.id);
        return `<p><strong>Fresh practice ${index+1}.</strong> ${attempt.correct ? 'Correct.' : 'Needs review.'} ${escape(item?.why)}
          <button class="secondary" type="button" data-voice="practice-${attempt.id}">Play explanation</button></p>`;
      }).join('') +
      `<details><summary>See your submitted explanation</summary><p class="written-response">${escape(state.submitted?.text)}</p>${results(savedRun())}</details>
      <section class="panel"><h3>Recall before you reveal</h3><p>What did you compare, what changed, and what evidence supports that conclusion?</p>
      <details><summary>Reveal the recap</summary>
      ${narratedPlayer('recap','Narrated recap')}
      ${directions(coach.recap,'common-recap')}
      ${copy(spec.steps[0].takeaway)}${copy(spec.transfer.takeaway)}</details></section>
      <p><a href="${library}">Choose another lab</a></p>`;
  }

  function revisit() {
    const step = spec.steps[revisitIndex()];
    const item = revisitItem();
    return heading('Revisit: '+step.title) + directions(step.directions,`step-${revisitIndex()}`) +
      (item ? answerForm('revisit',item.question,item.options,'Check my answer') + feedbackArea :
        copy(step.takeaway) + button('Return to my report','return-report'));
  }

  const pages = {opening,prediction,guided,trial,cite,write:writing,exam,transfer,report,revisit};
  function render(focus = false) {
    const phase = phases[state.page];
    document.title = `${spec.title} | Biology EOC Field Guide`;
    header.innerHTML = `<div class="case-head" data-theme="${id}"><div class="wrap small-wrap">
      <p class="eyebrow">${escape(spec.standard)}</p><h1>${escape(spec.title)}</h1><p class="case-question">${escape(spec.question)}</p>
      <ol class="lab-progress" aria-label="Lab progress">${milestones.map((label,index) =>
      `<li${index === phase ? ' aria-current="step"' : index < phase || state.page === 'report' ? ' class="done"' : ''}>${index === 3 && phase < 3 ? `<button type="button" class="student-review-link" data-checkpoint-entry>${label}</button>` : index < phase ? `<button type="button" class="student-review-link" data-lab-review="${index}">${label}</button>` : label}</li>`).join('')}</ol></div></div>`;
    main.classList.add('investigation-main');
    support.pauseAll(main);
    main.innerHTML = pages[state.page]();
    const video = main.querySelector('video');
    const panel = main.querySelector('[data-film-ready]');
    if (video && panel) {
      video.addEventListener('ended', () => {
        panel.hidden = false;
        if (panel.isConnected) panel.querySelector('button').focus();
      });
      video.addEventListener('timeupdate', () => {
        if (support.narrationFinished(video)) panel.hidden = false;
      });
      const showError = () => error.hidden = false;
      const error = main.querySelector('[data-film-error]');
      video.addEventListener('error', showError);
      video.querySelector('source').addEventListener('error', showError);
    }
    video?.addEventListener('play', () => audio.pause());
    const examHost = main.querySelector('[data-mission-exam]');
    if (examHost) window.EOCCheckpoint.mount(examHost,{
      questions:window.EOC_MISSION_CHECKPOINTS[id],
      board:id,
      boardOptions:()=>({rows:boardRows()}),
      startAt:state.examPart,
      pause:()=>audio.pause(),
      voice:(part,choice)=>`assets/eoc-chapters/mission-${id}/${part}-${choice}.mp3`,
      confirmedPart:state.examConfirmed,
      onCorrect:part=>{state.examConfirmed=part;save();},
      onPart:part=>{state.examPart=part;delete state.examConfirmed;save();},
      buttonLabel:state.independent === null ? 'Start independent check' : 'Return to my lab report',
      onDone:()=>{
        state.examDone=true;
        delete state.examConfirmed;
        if (state.independent !== null) return go('report');
        go('transfer');
      },
    });
    if (focus) {
      main.querySelector('#current-stage').focus({preventScroll:true});
      window.scrollTo(0,0);
    }
  }

  function go(page) {
    support.stop(audio);
    support.pauseAll();
    state.page = page;
    save();
    render(true);

  }

  const commands = {
    'after-film': () => {
      if (state.page === 'opening') return go('prediction');
      state.teaching[state.step] = true;
      go('guided');
    },
    'go-fresh': () => { state.fresh = true; go('guided'); },
    'next-clue': () => {
      state.fresh = false;
      if (state.step+1 === spec.steps.length) return go('trial');
      state.step += 1;
      go('guided');
    },
    'next-reading': () => {
      if (!readings[reading].next) return;
      reading += 1;
      render();
      main.querySelector('.lab-trial button')?.focus();
    },
    record: () => {
      if (!activeRun || state.runs.includes(activeRun)) return;
      state.runs.push(activeRun);
      save();
      render();
      setFeedback('Results recorded. Compare the notebook entries before you select a result.');
    },
    'go-cite': () => { if (state.record) go('cite'); },
    'go-write': () => go('write'),
    'go-exam': () => go('exam'),
    'go-revisit': () => go('revisit'),
    'return-report': () => go('report'),
  };

  header.addEventListener('click', event => {
    if (!event.target.closest('[data-checkpoint-entry]')) return;
    if (syncedSubmission()) return go('exam');
    support.review('Check your understanding','<p>Finish the lab and check your written explanation to open the checkpoint. You will make a claim and choose evidence to support it.</p>');
  });

  main.addEventListener('click', event => {
    const target = event.target.closest('button');
    if (!target) return;
    if (target.hasAttribute('data-play-film')) {
      const video = main.querySelector('video');
      audio.pause();
      target.hidden = true;
      video.hidden = false;
      support.play(video);
      video.focus();
    } else if (target.dataset.voice) {
      playVoice(target.dataset.voice, true);
    } else if (target.hasAttribute('data-cite')) {
      const index = Number(target.dataset.cite);
      state.citation = index;
      save();
      main.querySelectorAll('[data-cite]').forEach(item => item.setAttribute('aria-pressed',String(item === target)));
      main.querySelector('[data-cite-next]').hidden = index !== spec.citation;
      setFeedback((index === spec.citation ? 'Correct citation. ' : `Sentence ${index+1} does not support this claim. Try again. `)+spec.citationFeedback[index],`cite-${index}`,'',index !== spec.citation ? {key:'cite',scope:'citation',selected:spec.passage[index],clue:spec.citationFeedback[index]} : null);
    } else if (Object.hasOwn(commands, target.dataset.command)) {
      commands[target.dataset.command]();
    }
  });

  function checkRevisit(chosen) {
    const item = revisitItem();
    if (!item || !Object.hasOwn(item.options,chosen)) return;
    state.revisitAttempts.push({id:item.id,answer:chosen,correct:chosen === item.answer});
    save();
    main.querySelector('form[data-form="revisit"]').hidden = true;
    const another = chosen !== item.answer && revisitItem();
    const text = (chosen === item.answer ? 'Correct. ' : 'Review this reasoning. ')+item.why;
    setFeedback(text,`practice-${item.id}`,`<div class="actions">${another ? button('Try another fresh example','go-revisit') : ''}
      ${button('Return to my report','return-report',!!another)}</div>`,chosen !== item.answer ? {scope:'fresh',clue:item.why} : null);
  }

  function coachChoice(index, fresh, chosen) {
    const step = spec.steps[index];
    const item = fresh ? step.fresh : step;
    if (chosen === item.answer) {
      setFeedback('Correct. '+step.takeaway,`step-${index}-takeaway`,`<div class="actions">${button(
        index+1 === spec.steps.length ? 'Run the virtual lab' : 'See the next clue','next-clue')}</div>`);
      return;
    }
    const next = fresh ? '' : `<div class="actions">${button('Try a fresh example','go-fresh')}</div>`;
    setFeedback('Not quite. Try again. '+item.options[chosen].hint,`step-${index}-${fresh ? 'fresh' : 'hint'}-${chosen}`,next,{scope:'step-'+index,clue:item.options[chosen].hint});
  }

  function syncDraft(form) {
    state.draft = form.elements.draft.value;
    for (const name of ['claim','evidence','reasoning']) {
      const value = form.elements[name].value;
      state.selections[name] = value === '' ? null : Number(value);
      const chosen = main.querySelector(`[data-full-option="${name}"]`);
      chosen.textContent = spec.writing[name].options[state.selections[name]] ?? '';
      chosen.hidden = !chosen.textContent;
    }
    main.querySelector('[data-writing-next]').hidden = !syncedSubmission();
    save();
  }

  function checkWriting(form) {
    syncDraft(form);
    const draft = state.draft.trim();
    const mistakes = [];
    if (draft.split(/\s+/).length < 24) mistakes.push('Write at least 24 words so there is room for your claim, your data, and your reasoning.');
    if (!new RegExp(`\\bsentence\\s+${state.citation+1}\\b`,'i').test(draft)) mistakes.push(`Name sentence ${state.citation+1} in your paragraph.`);
    for (const [name, fallback] of Object.entries({
      claim:'Choose the claim supported by the comparison you recorded.',
      evidence:'Choose the specific readings from the recorded result that test the claim.',
      reasoning:'Choose the explanation that connects the source sentence to the recorded pattern.',
    })) {
      if (state.selections[name] !== spec.writing[name].answer) mistakes.push(spec.writing[name].feedback ?? fallback);
    }
    const data = checkDataReferences(draft,savedRun());
    if (!data.matches) mistakes.push(data.feedback);
    const mechanism = {
      classification:{terms:[/\b(?:share\w*|both|same)\b/i,/\b(?:inherit\w*|ancestor\w*|related)\b/i],tip:'Explain how a shared inherited trait supports placing the two butterflies together.'},
      ecology:{terms:[/\b(?:decompos\w*|break\w* down|microbes?|bacteria)\b/i,/\boxygen\b/i],tip:'Explain how decomposition can lower the oxygen fish can use.'},
      evolution:{terms:[/\b(?:offspring|young|reproduc\w*)\b/i,/\b(?:inherit\w*|pass\w* on)\b/i],tip:'Explain how survival and reproduction can change the inherited traits in the next generation.'},
    }[id];
    if (!mechanism.terms.every(term=>term.test(draft))) mistakes.push(mechanism.tip);
    if (mistakes.length) return setFeedback('Not quite. '+mistakes[0], 'common-writing-revise',
      mistakes.length > 1 ? `<ul>${mistakes.slice(1).map(t=>`<li>${escape(t)}</li>`).join('')}</ul>` : '',{key:'cite',scope:'writing',selected:spec.passage[state.citation],clue:mistakes[0]});
    state.submitted = {text:state.draft, citation:state.citation, quote:spec.passage[state.citation], recorded:savedRun(), selections:{...state.selections}};
    save();
    main.querySelector('[data-writing-next]').hidden = false;
    setFeedback('Your citation and evidence choices check out. The draft contains the expected evidence and reasoning ideas. Read it back to make sure the connection is clear.', 'common-writing-review',
      `<p><strong>Data in your draft</strong> ${escape(data.feedback)}</p>`);
  }

  function checkDataReferences(draft, run) {
    if (id === 'classification') {
      const matches = [/\bmonarch\b/i, /\bpainted lady\b/i, /\bscales?\b/i, /bumble\s*bee|house\s*fly|\bbee\b/i].every(pattern => pattern.test(draft));
      return {matches,feedback:matches ? 'Found both butterflies, another specimen, and wing scales. Verify that you described the contrast.'
        : 'Name both butterflies, describe their wing scales and compare a bee or housefly from your scans.'};
    }
    if (id === 'ecology') {
      const values = new Set(draft.match(/\b\d+(?:\.\d+)?\b/g)?.map(Number) ?? []);
      const halves = [run.rows.slice(0,3),run.rows.slice(3)];
      const matches = halves.every(group => group.some(row => values.has(Number(row.at(-1))))) && /mg\s*\/\s*l|milligrams? per lit(er|re)/i.test(draft);
      return {matches,feedback:matches ? 'Found recorded Day 5 values from both groups and an oxygen unit. Check that each number is paired with its tank condition.'
        : `Cite a Day 5 oxygen value from each group with units. Your first matched pair is ${halves[0][0].at(-1)} mg/L without added nutrients and ${halves[1][0].at(-1)} mg/L with extra nutrients.`};
    }
    const counts = [...draft.matchAll(/(?:\b(\d+)\s*(?:,|and|versus|vs\.?)\s*)?\b(\d+)(?:\s+(?:deep[-\s]beaked|birds?|offspring|adults?|juveniles?)){0,4}\s*\(?\s*(?:\/|out of|of)\s*40\b/gi)]
      .flatMap(match=>[match[1],match[2]].filter(Boolean).map(count=>({count:Number(count)})));
    const shares = [...draft.matchAll(/\b(\d+(?:\.\d+)?)\s*(?:%|percent\b)/gi)].map(match=>({percent:Number(match[1])}));
    const tokens = [...counts,...shares];
    const matchesValue = (token,value)=>token.count === value || Math.abs(token.percent-value*2.5) <= .5;
    const hard = run.rows.slice(2).map(row=>Number(row.at(-1)));
    const soft = run.rows.slice(0,2).map(row=>Number(row.at(-1)));
    const matches = /hard(er)?[-\s]|tough/i.test(draft) && /soft(er)?\b/i.test(draft) &&
      tokens.some((start,i)=>matchesValue(start,20) && tokens.some((hardValue,j)=>j!==i && hard.some(value=>matchesValue(hardValue,value)) &&
        tokens.some((softValue,k)=>k!==i && k!==j && soft.some(value=>matchesValue(softValue,value)))));
    return {matches,feedback:matches ? 'Found separate values for the starting adults and for both seed conditions. Check that you connected survival, reproduction, and inheritance.'
      : `Name separate values for the starting adults, hard-seed offspring, and soft-seed offspring. For example, name 20 out of 40 to start, ${hard[0]} deep-beaked offspring out of 40 on hard seeds, and ${soft[0]} out of 40 on soft seeds.`};
  }

  main.addEventListener('input', event => {
    if (event.target.form?.dataset.form === 'writing') syncDraft(event.target.form);
  });

  main.addEventListener('submit', event => {
    event.preventDefault();
    const form = event.target;
    const data = new FormData(form);
    const index = Number(data.get('choice'));
    switch (form.dataset.form) {
      case 'prediction':
        state.prediction = [...(spec.predictions ?? ['I expect the two groups to show a difference.', 'I expect little or no difference.']), 'I’m not sure yet.'][index];
        return go('guided');
      case 'guided':
        return coachChoice(state.step, state.fresh, index);
      case 'run':
        activeRun = data.get('setup');
        reading = 0;
        render(true);
        main.querySelector('.lab-trial button')?.focus();
        return;
      case 'interpret': {
        const choice = data.get('comparison');
        if (!state.runs.includes(choice) || !spec.trial.answerIds.includes(choice)) {
          return setFeedback('Not quite. Try again. '+spec.trial.hint,'trial-hint','',{scope:'compare',clue:spec.trial.hint});
        }
        state.record = choice;
        save();
        render();
        const highlight = main.querySelector('.evidence-return h3');
        if (highlight) {
          highlight.focus();
        } else {
          main.querySelector('[data-command="go-cite"]').focus();
          playVoice('common-trial-ready');
        }
        return;
      }
      case 'writing':
        return checkWriting(form);
      case 'transfer':
        state.independent ??= index;
        return go('report');
      case 'revisit':
        return checkRevisit(index);
    }
  });

  document.addEventListener('click',event=>{
    const review = event.target.closest('[data-lab-review]')?.dataset.labReview;
    if (review === undefined) return;
    if (review === 'sources') return support.review('Sources and media',sources() +
      ({classification:'<p>Monarch footage from the U.S. Fish and Wildlife Service.</p>',ecology:'<p>Marsh Rescue footage illustrates this simulated case.</p>',
        evolution:'<p>American goldfinch footage by Dennis.insect.filmer, adapted under CC BY-SA 4.0.</p>'})[id]);
    const index = Number(review);
    const material = [
      () => spec.film.map(shot=>copy([shot.description,shot.text].filter(Boolean).join(' '))).join('')+
        spec.steps.map(step=>`<h3>${escape(step.title)}</h3>${copy(step.teach)}`).join(''),
      () => state.runs.map(optionById).map(option=>results(option)).join(''),
      () => passage(false)+(state.draft ? '<h3>Your paragraph</h3>'+copy(state.draft) : ''),
    ];
    support.review(milestones[index],material[index]?.() ?? '');
  });
  render();
})();
