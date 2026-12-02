import { hintMarkup, modelGraphic, playHint, waterHint } from './practice.js?v=blackboards1';

const headings = ['Follow the water', 'Look inside the cell', 'Learn the balance'];
const microscopeTranscript = [
  'A living onion cell appears in a microscope time-lapse. Its bright outer edge is the rigid cell wall.',
  'Blue trails show water crossing the cell membrane in both directions. Because the water outside the cell is saltier, more leaves than comes in. This net movement is osmosis.',
  'As the water-filled vacuole shrinks, the living contents pull inward. A gap opens inside the wall, which keeps its outline.',
  'When grass cells lose their internal pressure, called turgor, the blade can droop. Select Watch water cross and try a different solution.',
];
const trials = {
  right: { levels: [3, 8], crossings: [6, 2], net: 'right' },
  left: { levels: [8, 3], crossings: [2, 6], net: 'left' },
  balanced: { levels: [5, 5], crossings: [4, 4], net: 'balanced' },
};

function lessonState(ctx) {
  ctx.state.teaching ??= {
    page: 0,
    preference: '',
    model: 'right',
    observations: [],
    readiness: [],
    actions: [],
    cell: 'supported',
    demo: 0,
    sawWaterLoss: false,
    completedDemo: false,
  };
  return ctx.state.teaching;
}

function log(state, type, response) {
  state.actions.push({ sequence: state.actions.length + 1, type, response });
}

function readinessItem(state) {
  const first = state.readiness.filter((entry) => entry.item === 'left');
  return first.some((entry) => entry.correct) || first.length >= 2 ? 'balanced' : 'left';
}

export function renderOpening(ctx) {
  const state = lessonState(ctx);
  const prediction = ctx.state.fieldPrediction;
  ctx.root.innerHTML = `
    <div class="teach-opening">
      <header class="teach-brief-heading">
        <div>
          <p class="teach-kicker">Coastal Georgia · Field briefing</p>
          <h1>Marsh Rescue</h1>
        </div>
      </header>
      ${window.LabMission.render('marsh', {
        audio: 'assets/production/brief-marsh.mp3', image: 'assets/production/brief-marsh.webp'
      })}
      <div class="teach-opening-activity">
      <section id="mission-film-start" tabindex="-1" aria-label="Mission film">
        <div class="teach-screen">
          ${ctx.media('01-opening')}
          <button type="button" class="teach-watch" id="teach-watch">Watch the opening</button>
        </div>
      </section>
      <section class="teach-panel teach-prediction" aria-labelledby="field-prediction-title">
        <h2 id="field-prediction-title" tabindex="-1">The mud is wet. The grass is wilting.</h2>
        <form id="field-prediction">
          <fieldset>
            <legend>What do you think will happen to a grass sample soaked in saltier water?</legend>
            <div class="teach-prediction-choices">
              ${[['loss','It will lose mass'],['gain','It will gain mass'],['unchanged','Its mass will stay the same'],['unsure','I’m not sure yet']].map(([value, label]) => `
                <label><input type="radio" name="prediction" value="${value}" required${prediction === value ? ' checked' : ''}> ${label}</label>`).join('')}
            </div>
          </fieldset>
          <div class="teach-prediction-actions">
            <button class="teach-primary" type="submit" id="teach-start">Begin the investigation</button>
            <audio controls preload="none" aria-label="Hear the prediction question from Voicebox" src="./assets/production/field-prediction-voicebox.mp3"></audio>
          </div>
        </form><p id="field-prediction-note" role="status" tabindex="-1" hidden></p>
      </section>
      </div>
      <section class="teach-panel teach-field-brief">
        <h2>Why are the plants wilting?</h2>
        <p>In this mission, a higher tide brings saltier water to a young plant. After the tide goes out, the plant starts to wilt. Use a cell model and weigh tissue in two solutions to test whether water loss could explain what you saw.</p>
        <details><summary>Read the film transcript</summary>
          <ol>
            <li>Keep your eye on this patch of grass.</li>
            <li>Here comes the tide. Watch it climb up the bank.</li>
            <li>Now the creek spills into the marsh.</li>
            <li>At high tide, redfish slip in to feed. See that tail?</li>
            <li>The tide starts to go out.</li>
            <li>As it backs away, the mud comes into view.</li>
            <li>Back at the bank. Remember that grass?</li>
            <li>Look. Its leaves are drooping.</li>
            <li>In our case, the incoming water was saltier than this plant was used to.</li>
            <li>The mud is still wet. How can the grass be losing water?</li>
            <li>Let's look inside a cell, then weigh two pieces of plant tissue.</li>
            <li>Follow the evidence.</li>
          </ol>
          <p class="teach-note">This opening animates a fictional case in a coastal Georgia marsh. Marsh species differ in how much salt they can tolerate.</p>
        </details>
        <details>
          <summary>Watch two field observations</summary>
          ${ctx.media('flow-field')}
          ${ctx.media('flow-redfish')}
        </details>
        <details><summary>Connect it to a place you know <span class="teach-optional">Optional</span></summary>
          <label for="teach-relevance">Where have you noticed plants responding to changes in water?</label>
          <textarea id="teach-relevance" rows="2" maxlength="350" placeholder="A place or plant you know">${ctx.escape(state.relevance ?? '')}</textarea>
        </details>
      </section>
    </div>`;
  const video = ctx.root.querySelector('video');
  const predictionVoice = ctx.root.querySelector('.teach-prediction audio');
  const fieldVideos = [...ctx.root.querySelectorAll('.teach-field-brief video')];
  fieldVideos.forEach(clip => clip.addEventListener('play', () => {
    video?.pause();
    predictionVoice.pause();
    fieldVideos.filter(other => other !== clip).forEach(other => other.pause());
  }));
  const watch = ctx.root.querySelector('#teach-watch');
  watch.addEventListener('click', async () => {
    try {
      await video.play();
      video.focus();
    } catch {
      watch.hidden = true;
      video.focus();
    }
  });
  video?.addEventListener('play', () => { watch.hidden = true; predictionVoice.pause(); });
  predictionVoice.addEventListener('play', () => {
    video?.pause();
    fieldVideos.forEach(clip => clip.pause());
  });
  video?.addEventListener('ended', () => {
    if (video.isConnected && document.activeElement === video) ctx.root.querySelector('#field-prediction-title').focus();
  });
  ctx.root.querySelector('#teach-relevance').addEventListener('input', (event) => {
    state.relevance = event.target.value;
    ctx.save();
  });
  const predictionForm = ctx.root.querySelector('#field-prediction');
  predictionForm.addEventListener('change', event => {
    ctx.root.querySelector('#field-prediction-note').hidden = true;
    ctx.state.fieldPrediction = event.target.value;
    ctx.save();
  });
  predictionForm.addEventListener('submit', event => {
    event.preventDefault();
    const answer = new FormData(predictionForm).get('prediction');
    const note = ctx.root.querySelector('#field-prediction-note');
    if (answer === 'loss' || answer === 'unsure' || !note.hidden) return ctx.go('teaching');
    note.textContent = 'Reconsider: if the solution outside the tissue is saltier, water may move out and the sample may lose mass. Change your prediction or select Begin the investigation again to test it.';
    note.hidden = false;
    note.focus();
  });
}

function crossingResults(trial, emphasize) {
  const net = {balanced:'No net movement', right:'Net movement out of the cell', left:'Net movement into the cell'}[trial.net];
  return `<div class="teach-observation${emphasize ? ' teach-hint-counts' : ''}" role="status">
    <p><strong>${net}.</strong> Water crossed both ways in this illustrative interval.</p>
    <div><span>Inside to outside <strong>${trial.crossings[0]}</strong></span><span>Outside to inside <strong>${trial.crossings[1]}</strong></span></div>
  </div>`;
}

function microscopeModel(condition, observed, prompt = 'Choose a solution, then run the model.') {
  const dir = 'assets/production';
  const poster = `${dir}/microscope-model.webp?v=livecell1`;
  const descriptions = {
    right:'More water leaves the cell than enters it.',
    left:'More water enters the cell than leaves it.',
    balanced:'Water crosses the membrane in both directions at equal rates in this simplified model.',
  };
  return `<figure class="teach-microscope-model">
    ${observed ? `<video data-microscope-model controls muted playsinline preload="none" poster="${poster}"
      aria-label="${descriptions[condition]}" src="${dir}/microscope-model-${condition}.mp4?v=livecell1"></video>`
      : `<img src="${poster}" width="1280" height="720" alt="Close-up of living onion cells in a microscope field.">`}
    <figcaption>${observed ? descriptions[condition] : prompt} The blue trails illustrate direction. The footage shows an onion cell.</figcaption>
  </figure>`;
}

function osmosisPage(ctx, state) {
  const observed = state.observations.includes(state.model);
  const trial = trials[state.model];
  const checked = state.readiness.length;
  const item = readinessItem(state);
  const lastCheck = state.readiness.at(-1);
  const verifiedBalance = state.readiness.some((check) => check.item === 'balanced' && check.correct);
  return `<section data-microscope-film aria-label="Microscope investigation">
    <div class="teach-screen">
      ${ctx.media('02-microscope-lesson')}
      <button type="button" class="teach-watch" data-watch-microscope>Watch the microscope film</button>
      <div class="teach-film-end" data-microscope-end hidden></div>
    </div>
    <div class="teach-panel teach-film-action">
      <div data-microscope-action>
        <h2>Try it in the water model</h2>
        <button type="button" class="teach-primary" data-observe data-film-observe>Watch water cross</button>
        <p>Which way did more water go in the film? Run the model, then change the amount of dissolved solute and see whether the direction changes.</p>
      </div>
      <details><summary>Read the microscope film transcript</summary><ol>
        ${microscopeTranscript.map(line => `<li>${ctx.escape(line)}</li>`).join('')}
      </ol></details>
    </div>
  </section>
  <div class="teach-grid" id="water-model">
    <section class="teach-panel">
      <p>A <strong>solute</strong> is something dissolved in water, such as salt. <strong>Concentration</strong> tells us the amount of dissolved solute in a given volume.</p>
      <p>Here, the membrane lets water cross and keeps the modeled solute on its own side. We compare equal starting volumes and hold pressure differences out of this simplified model.</p>
      <fieldset class="teach-scenarios">
        <legend>Explore a starting condition</legend>
        <div>${[['right', 'Saltier outside'], ['left', 'Fresher outside'], ['balanced', 'Balanced solutions']].map(([value, label]) =>
          `<button type="button" data-model="${value}" aria-pressed="${state.model === value}">${label}</button>`).join('')}</div>
      </fieldset>
      <button type="button" data-observe data-run-condition>Run this condition</button>
      ${microscopeModel(state.model, observed)}
      <details><summary>Compare the crossings in the simplified diagram</summary>
        <p>Left represents the inside of the cell. Right represents the surrounding solution.</p>
        ${modelGraphic(trial, observed)}</details>
      ${observed ? `${crossingResults(trial, lastCheck && !lastCheck.correct && lastCheck.item === state.model)}<p><strong>Osmosis</strong> is the net movement of water across a membrane like this one. Under these conditions, net movement favors the side with higher solute concentration. At equilibrium the two crossing rates balance, and water keeps crossing.</p><p class="teach-note">The counts illustrate one interval. The model does not predict a real crossing rate or the final volumes.</p>` : ''}
      ${state.observations.length || ctx.preview ? '<button type="button" class="teach-primary" data-next>Continue to the cell lesson</button>' : ''}
    </section>
    <div class="teach-aside">
      ${state.observations.length ? `<section class="teach-panel teach-check">
        <h2>Check your prediction</h2>
        <p class="teach-note">Ungraded. Pick the next step that will help you.</p>
        <div class="teach-choice-row">
          <button type="button" data-preference="check" aria-pressed="${state.preference === 'check'}">Quick check</button>
          <button type="button" data-preference="worked" aria-pressed="${state.preference === 'worked'}">Worked example</button>
        </div>
        ${state.preference === 'worked' || checked >= 2 && !state.readiness.slice(0, 2).some((check) => check.correct) ? `<p class="teach-observation"><strong>Worked example.</strong> With 2 solute symbols on the left and 7 on the right, compare the two crossing rates. If 6 water molecules cross right and 2 cross left, 4 more cross right than left. The net movement is right.</p>` : ''}
        ${state.preference && !verifiedBalance ? `<fieldset class="teach-readiness">
          <legend>${item === 'left' ? 'The left side has 8 solute symbols and the right side has 3. Which way is net movement?' : 'Fresh check: both sides start at the same concentration. What is the net movement?'}</legend>
          <div class="teach-readiness-diagram" aria-label="Diagram for this question">${modelGraphic(trials[item], false)}</div>
          <div class="teach-choice-row">${[['left','Net left'], ['right','Net right'], ['balanced','No net movement'], ['stops','Water stops crossing']].map(([answer, label]) =>
            `<button type="button" data-check="${answer}">${label}</button>`).join('')}</div>
        </fieldset>` : ''}
        ${lastCheck ? `<div id="water-feedback" tabindex="-1">
          ${lastCheck.correct ? `<p class="teach-observation" role="status">${lastCheck.item === 'left'
            ? 'Correct. Water crosses both ways, with more crossing toward the left.'
            : 'Correct. Water keeps crossing in both directions at balanced rates.'}</p>`
            : `<p role="status">Not quite. Try again with the concentrations shown.</p>${hintMarkup(ctx, lastCheck.hintCue ?? waterHint(trials[lastCheck.item].net, lastCheck.answer))}`}
          <button type="button" data-water-fresh>Try a fresh osmosis example</button>
        </div>` : ''}
      </section>` : ''}
    </div>
  </div>`;
}

export function plantCellDiagram(state = 'supported') {
  const losing = state === 'losing';
  return `<figure class="teach-plant-figure">
    <div class="teach-cell${losing ? ' teach-cell-losing' : ''}" role="img" aria-label="${losing ? 'Water crosses the membrane in both directions, with more leaving than entering. The vacuole shrinks and the membrane pulls inward. The cell wall keeps its shape.' : 'A large water-filled vacuole presses the cell contents and membrane toward the rigid cell wall.'}">
      <div class="teach-cell-membrane"><div class="teach-cell-vacuole"></div></div>
      <div class="teach-cell-water-paths" aria-hidden="true">
        <span>⟵</span><span>⟵</span><span>⟵</span><span>⟵</span>
      </div>
    </div>
    <figcaption><span class="teach-key teach-key-wall">Cell wall</span><span class="teach-key teach-key-membrane">Cell membrane</span><span class="teach-key teach-key-water">Central vacuole</span></figcaption>
  </figure>`;
}

function cellPage(ctx, state) {
  const losing = state.cell === 'losing';
  return `<div class="teach-grid teach-cell-lab">
    <section class="teach-panel teach-cell-station">
      <h2>Make the cell lose water</h2>
      <p>Change the water level and watch the vacuole and membrane. Does the cell wall move?</p>
      <div class="teach-choice-row">
        <button type="button" data-cell="supported" aria-pressed="${!losing}">Fill with water</button>
        <button type="button" class="${losing ? '' : 'teach-primary'}" data-cell="losing" aria-pressed="${losing}">Let water leave</button>
      </div>
      ${microscopeModel('right', losing, 'Look at how the living contents fill the cell before net water loss.')}
      <details><summary>See a labeled cell diagram</summary>${plantCellDiagram(state.cell)}</details>
      <p class="teach-observation" role="status">${losing
        ? 'More water left than entered. The vacuole shrank and the membrane pulled inward. The wall kept its outline. Less pressure means less support for the leaf.'
        : 'The full vacuole presses the cell contents against the wall. This pressure, called turgor, helps the leaf stay firm.'}</p>
      ${state.sawWaterLoss || ctx.preview ? '<button type="button" class="teach-primary" data-next>Train on the balance</button>' : ''}
    </section>
    <aside class="teach-panel" data-cell-film>
      <h2>From a shrinking cell to a drooping leaf</h2>
      ${ctx.media('cell-water-loss')}
      <p>Maintaining internal conditions is called <strong>homeostasis</strong>. Water balance helps plant cells hold their shape and support leaves.</p>
      <details><summary>What each cell part does</summary>
        <p>The <strong>cell wall</strong> is the rigid outer structure. The <strong>cell membrane</strong> controls what crosses. The <strong>central vacuole</strong> holds water and dissolved substances.</p>
      </details>
      <p class="teach-note">Water loss can contribute to wilting. Other conditions at the creek could matter too.</p>
    </aside>
  </div>`;
}

const demo = [
  { action: 'Zero empty scale', display: '0.06', prompt: 'With the weighing pan empty, zero the scale.' },
  { action: 'Place Sample A on scale', display: '0.00', prompt: 'Place the matched tissue on the pan.' },
  { action: 'Record starting mass', display: '5.00', prompt: 'Read and record the starting mass in grams.' },
  { action: 'Simulate a 30-minute soak', display: '0.00', prompt: 'Starting mass recorded. Sample A was removed, so the empty pan reads 0.00 g. Tap to simulate the soak.' },
  { action: 'Blot gently', display: '0.00', prompt: 'The simulation has advanced 30 minutes. Tap Blot gently to remove liquid clinging to the outside of Sample A.' },
  { action: 'Reweigh Sample A', display: '0.00', prompt: 'Place the blotted tissue back on the scale.' },
  { action: 'Record final mass', display: '5.40', prompt: 'Record the second reading in grams.' },
  { action: 'Replay the demonstration', display: '0.00', prompt: 'Final mass recorded. Sample A was removed. Its mass rose by 0.40 g, an 8% increase from the starting mass.' },
];

function equipmentPage(ctx, state) {
  const step = demo[state.demo];
  const loaded = state.demo === 2 || state.demo === 6;
  const checkpoints = [['Zero', 1], ['Weigh', 3], ['Soak and blot', 5], ['Reweigh', 7]];
  return `<div class="teach-grid">
    <section class="teach-panel teach-balance-station">
      <h2>Work the practice bench</h2>
      <p class="teach-note">Practice only. Tap the highlighted button to advance. One tap simulates the full 30-minute soak, so there is no timer to wait for.</p>
      <ol class="teach-bench-steps" aria-label="Balance walkthrough progress">
        ${checkpoints.map(([label, end], index) => `<li class="${state.demo >= end ? 'teach-step-done' : ''}"${state.demo < end && (index === 0 || state.demo >= checkpoints[index - 1][1]) ? ' aria-current="step"' : ''}>${state.demo >= end ? '<span aria-hidden="true">✓</span> ' : ''}${label}</li>`).join('')}
      </ol>
      <div class="teach-scale">
        <img src="./assets/reference/balance-reference.webp" alt="">
        <div class="teach-scale-value"><span>${loaded ? 'Sample A on the pan' : 'Empty pan'}</span><strong>${step.display} <small>g</small></strong></div>
      </div>
      <p id="teach-demo-status" class="teach-observation" role="status">${step.prompt}</p>
      <div class="teach-choice-row">
        <button type="button" class="${state.demo === demo.length - 1 ? '' : 'teach-primary'}" data-demo>${step.action}</button>
        ${state.completedDemo || ctx.preview ? `<button type="button"${state.demo === demo.length - 1 ? ' class="teach-primary"' : ''} data-next>Start the guided investigation</button>` : ''}
      </div>
      <dl class="teach-note-values" aria-label="Sample A notebook"><div><dt>Starting mass</dt><dd>${state.demo >= 3 ? '5.00 g' : 'Pending'}</dd></div><div><dt>Final mass</dt><dd>${state.demo >= 7 ? '5.40 g' : 'Pending'}</dd></div></dl>
    </section>
    <aside class="teach-panel">
      <h2>See a real lab balance</h2>
      ${ctx.media('03-weighing-demo')}
      <p class="teach-note">Mass before and after soaking gives indirect evidence of net water movement. Keep tissue, sample size, time, temperature, solution volume, and blotting comparable.</p>
    </aside>
  </div>`;
}

export function renderTeaching(ctx) {
  const state = lessonState(ctx);
  const previousFilm = ctx.root.querySelector('[data-microscope-film] video');
  const previousCellFilm = ctx.root.querySelector('[data-cell-film] video');
  const pages = [() => osmosisPage(ctx, state), () => cellPage(ctx, state), () => equipmentPage(ctx, state)];
  ctx.root.innerHTML = `<div class="teach-lesson">
    <header class="teach-page-title"><p class="teach-kicker">Field station training · ${state.page + 1} of 3</p><h1 tabindex="-1">${headings[state.page]}</h1></header>
    ${ctx.preview ? `<nav class="teach-choice-row" aria-label="Osmosis lesson pages">
      ${headings.map((title, page) => `<button type="button" data-lesson-page="${page}"${page === state.page ? ' aria-current="page"' : ''}>${title}</button>`).join('')}
    </nav>` : ''}
    ${pages[state.page]()}
    ${state.page === 1 ? window.BiologyBlackboard?.markup('osmosis',{lesson:true}) ?? '' : ''}
    <div class="teach-nav">
      <button type="button" data-back>${state.page ? 'Previous lesson' : 'Back to mission briefing'}</button>
    </div>
  </div>`;
  let microscope = ctx.root.querySelector('[data-microscope-film] video');
  if (previousFilm && microscope) {
    microscope.replaceWith(previousFilm);
    microscope = previousFilm;
  }
  const cellFilm = ctx.root.querySelector('[data-cell-film] video');
  if (previousCellFilm && cellFilm) cellFilm.replaceWith(previousCellFilm);
  const watchMicroscope = ctx.root.querySelector('[data-watch-microscope]');
  const waterAudio = ctx.root.querySelector('[data-practice-hint]');
  if (microscope && watchMicroscope) {
    const action = ctx.root.querySelector('[data-film-observe]');
    const actionPanel = ctx.root.querySelector('[data-microscope-action]');
    const endPanel = ctx.root.querySelector('[data-microscope-end]');
    function showFilmEnd(ended) {
      if (ended) endPanel.append(action);
      else actionPanel.querySelector('h2').after(action);
      endPanel.hidden = !ended;
    }
    watchMicroscope.hidden = microscope.currentTime > 0 || !microscope.paused;
    showFilmEnd(microscope.ended);
    microscope.onplay = () => { watchMicroscope.hidden = true; showFilmEnd(false); waterAudio?.pause(); };
    microscope.onended = () => {
      const focusWasOnFilm = document.activeElement === microscope;
      showFilmEnd(true);
      if (focusWasOnFilm) action.focus({preventScroll: true});
    };
    if (waterAudio) waterAudio.onplay = () => microscope.pause();
    watchMicroscope.onclick = () => {
      microscope.play().then(() => microscope.focus()).catch(() => microscope.focus());
    };
  }
  function refresh(selector, nextHeading = false) {
    ctx.root.querySelectorAll('video, audio').forEach(media => media.pause());
    ctx.save();
    renderTeaching(ctx);
    ctx.root.querySelector(nextHeading ? '.teach-page-title h1' : selector)?.focus();
  }
  ctx.root.querySelectorAll('[data-lesson-page]').forEach(button => {
    button.onclick = () => {
      const page = Number(button.dataset.lessonPage);
      if (page === state.page) return;
      state.page = page;
      refresh('', true);
    };
  });
  ctx.root.querySelectorAll('[data-model]').forEach((button) => {
    button.onclick = () => {
      state.model = button.dataset.model;
      log(state, 'model-condition', state.model);
      refresh(`[data-model="${state.model}"]`);
    };
  });
  ctx.root.querySelectorAll('[data-observe]').forEach(button => {
    button.onclick = () => {
      if (!state.observations.includes(state.model)) state.observations.push(state.model);
      log(state, 'observe-crossings', state.model);
      refresh('[data-run-condition]');
      ctx.root.querySelector('[data-microscope-model]')?.play().catch(() => {});
    };
  });
  ctx.root.querySelectorAll('[data-preference]').forEach((button) => {
    button.onclick = () => {
      state.preference = button.dataset.preference;
      log(state, 'readiness-support', state.preference);
      refresh(`[data-preference="${state.preference}"]`);
    };
  });
  ctx.root.querySelectorAll('[data-check]').forEach((button) => {
    button.onclick = () => {
      const item = readinessItem(state);
      const answer = button.dataset.check;
      const correct = answer === trials[item].net;
      const hintCue = correct ? null : waterHint(trials[item].net, answer);
      const attempt = state.readiness.filter(entry => entry.item === item).length + 1;
      const workedExample = state.preference === 'worked' || item === 'balanced'
        && state.readiness.filter(entry => entry.item === 'left' && !entry.correct).length >= 2;
      const readiness = { item, answer, correct, support: state.preference, hintCue };
      state.readiness.push(readiness);
      log(state, 'readiness-submit', readiness);
      ctx.record?.({
        itemId: `readiness-${item}`, attempt, response: answer, correct, practice: 'unscored', workedExample, hintCue,
        outcome: correct ? (attempt === 1 && !workedExample ? 'independent' : 'coached') : 'revisit',
      });
      if (answer !== trials[item].net) state.model = item;
      if (!state.observations.includes(state.model)) state.observations.push(state.model);
      refresh('#water-feedback');
      playHint(ctx.root, hintCue);
    };
  });
  const fresh = ctx.root.querySelector('[data-water-fresh]');
  if (fresh) fresh.onclick = () => ctx.openPractice('osmosis', state.readiness.at(-1)?.hintCue);
  ctx.root.querySelectorAll('[data-cell]').forEach((button) => {
    button.onclick = () => {
      if (state.cell === button.dataset.cell) return;
      state.cell = button.dataset.cell;
      if (state.cell === 'losing') state.sawWaterLoss = true;
      log(state, 'plant-cell-condition', state.cell);
      refresh(`[data-cell="${state.cell}"]`);
      ctx.root.querySelector('[data-microscope-model]')?.play().catch(() => {});
    };
  });
  const demoButton = ctx.root.querySelector('[data-demo]');
  if (demoButton) demoButton.onclick = () => {
    log(state, 'equipment-demo', demo[state.demo].action);
    state.demo = (state.demo + 1) % demo.length;
    if (state.demo === demo.length - 1) state.completedDemo = true;
    refresh('[data-demo]');
  };
  ctx.root.querySelector('[data-back]').onclick = () => {
    if (state.page === 0) ctx.go('opening');
    else {
      state.page -= 1;
      refresh('', true);
    }
  };
  ctx.root.querySelectorAll('[data-next]').forEach(button => {
    button.onclick = () => {
      if (state.page === 2) ctx.go('guided');
      else {
        state.page += 1;
        refresh('', true);
      }
    };
  });
}
