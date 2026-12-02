import { renderOpening, renderTeaching } from './teaching.js?v=blackboards1';
import { renderGuided, renderDesign } from './lab.js?v=blackboards1';
import { renderCitation, renderCitationPractice, renderExit, assessmentSummary, citationHint } from './assessment.js?v=blackboards1';
import { nextExample, practiceLabels, practiceSkill, renderSkillPractice } from './practice.js?v=blackboards1';
import { renderWriting, writingDataset, writingSummary } from './writing.js?v=blackboards1';
import { renderRecap } from './recap.js?v=story1';
import { eocChapter, progressReturn, marshEocCase, renderLegacyEoc } from './legacy-eoc.js?v=blackboards1';
import {legacyProgress, linkToLabPaths, marshFirstAttempt, saveLegacyProgress} from './legacy-progress.js?v=4';

const phases = [
  ['opening', 'Field briefing', renderOpening],
  ['teaching', 'Osmosis lesson', renderTeaching],
  ['guided', 'Guided lab', renderGuided],
  ['design', 'Design a test', renderDesign],
  ['citation', 'Cite evidence', renderCitation],
  ['writing', 'Write an explanation', renderWriting],
  ['eoc', 'EOC checkpoint', renderEocCheckpoint],
  ['exit', 'Independent check', renderExit],
  ['report', 'Lab report', renderReport],
  ['recap', 'Mission overview', renderRecap],
];
const milestones = [
  { title: 'Investigate', phases: ['opening', 'teaching'] },
  { title: 'Run the lab', phases: ['guided', 'design'] },
  { title: 'Make your case', phases: ['citation', 'writing'] },
  { title: 'Check your understanding', phases: ['eoc', 'exit', 'report', 'recap'] },
];
const milestoneFor = phase => milestones.findIndex(milestone => milestone.phases.includes(phase));
const key = 'cyto-lab/marsh-rescue/v1';
const moduleId = 'marsh-rescue';
const moduleVersion = 1;
const root = document.querySelector('#lesson');
linkToLabPaths();
const storageStatus = document.querySelector('#storage-status');
const journey = document.querySelector('#journey');
const missionProgress = document.querySelector('#mission-progress');
const missionTask = document.querySelector('#mission-task');
const reset = document.querySelector('#reset-dialog');
const viewParams = new URLSearchParams(location.search);
const preview = viewParams.get('preview') === '1';
const newState = () => ({ moduleId, moduleVersion, phase: 'opening', events: [] });
const escape = value => String(value ?? '').replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

function restore() {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved?.moduleVersion === moduleVersion && Array.isArray(saved.events)
      && phases.some(([id]) => id === saved.phase)) return saved;
  } catch {
    storageStatus.textContent = 'Saved work could not be read';
  }
  return newState();
}

let state = preview ? newState() : restore();
let content;

if (!preview && viewParams.get('review') === 'eoc' && assessmentSummary(state).attempts.length) {
  state.phase = 'eoc';
  state.eocFromReport = true;
  viewParams.delete('review');
  history.replaceState(null,'',location.pathname+(viewParams.size ? '?'+viewParams : ''));
}

if (preview) {
  const previewLink = document.querySelector('#preview-link');
  previewLink.href = location.pathname;
  previewLink.textContent = 'Return to student view';
  storageStatus.textContent = 'Preview mode · Practice here is temporary';
  journey.parentElement.hidden = false;
  document.querySelector('#reset').hidden = true;
  document.querySelector('#preview-media').hidden = false;
}

function save() {
  if (preview) return;
  try {
    localStorage.setItem(key, JSON.stringify(state));
    saveLegacyProgress('marsh',state);
    storageStatus.textContent = 'Progress saved on this device';
  } catch {
    storageStatus.textContent = 'Saving unavailable on this device';
  }
}

function record(event) {
  const previous = state.events.at(-1);
  if (previous && Object.keys(event).every(field =>
    JSON.stringify(event[field]) === JSON.stringify(previous[field]))) {
    save();
    return previous;
  }
  const entry = { ...event, phase: event.phase ?? state.phase,
    moduleId, moduleVersion, sequence: (previous?.sequence ?? 0) + 1 };
  state.events.push(entry);
  save();
  return entry;
}

function media(id) {
  const clip = content.video.find(entry => entry.id === id);
  if (!clip) return '';
  const captions = clip.captions ?? clip.file.replace(/\.mp4$/, '.vtt');
  const revision = clip.revision ? `?v=${encodeURIComponent(clip.revision)}` : '';
  return `<figure class="media-player">
    <video controls playsinline preload="metadata"${clip.poster ? ` poster="${escape(clip.poster+revision)}"` : ''} aria-label="${escape(clip.title ?? id)}">
      <source src="${escape(clip.file+revision)}" type="video/mp4">
      <track kind="captions" srclang="en" label="English" src="${escape(captions+revision)}" default>
    </video>
    <figcaption>${escape(clip.title ?? id)}${clip.credit ? ` · ${escape(clip.credit)}` : ''}</figcaption>
  </figure>`;
}

function go(phase) {
  if (!phases.some(([id]) => id === phase)) return;
  if (state.skillPractice) delete state.skillPractice.active;
  state.furthestMilestone = Math.max(state.furthestMilestone ?? milestoneFor(state.phase), milestoneFor(phase));
  state.phase = phase;
  save();
  render();
  root.focus();
  window.scrollTo(0, 0);
}

function openPractice(skill, cue) {
  if (!Object.hasOwn(practiceLabels, skill)) return;
  const practice = state.skillPractice ??= {last: {}, evidence: {}};
  const index = nextExample(skill, practice.last[skill], cue);
  practice.last[skill] = index;
  practice.active = {skill, index, from: state.phase, topic: cue};
  save();
  render();
  root.focus();
  window.scrollTo(0, 0);
}

function updateMissionTask() {
  const active = milestones[milestoneFor(state.phase)];
  const heading = root.querySelector('[data-progress-task], .teach-page-title h1, #design-stage-heading')
    ?? root.querySelector('h1, h2');
  const fallback = phases.find(([id]) => id === state.phase)[1];
  const task = state.phase === 'opening' ? 'Make a prediction' : heading?.textContent.trim() || fallback;
  const locked = state.phase === 'writing' && !state.writingFromReport ? ' · Submit your explanation to unlock the EOC checkpoint.' : '';
  missionTask.textContent = `${active.title} · ${task}${locked}`;
}

function render() {
  document.getElementById('lab-progress-link').href = preview
    ? 'https://biology-eoc-field-guide.merwanmassa.chatgpt.site/#results'
    : progressReturn(legacyProgress('marsh',state));
  const index = phases.findIndex(([id]) => id === state.phase);
  const activeMilestone = milestoneFor(state.phase);
  const furthest = state.furthestMilestone ?? activeMilestone;
  missionProgress.innerHTML = milestones.map(({title}, position) => `<li
    ${position === activeMilestone ? 'aria-current="step"' : ''}
    ${!preview && position < furthest ? 'class="done"' : ''}>${!preview && position === 3 && activeMilestone < 3 ? '<button type="button" class="student-review-link" data-marsh-checkpoint>Check your understanding</button>' : !preview && position < activeMilestone ? `<button type="button" class="student-review-link" data-marsh-review="${position}">${title}</button>` : title}</li>`).join('');
  if (preview) {
    journey.innerHTML = phases.map(([id, title], position) => `<li${index === position ? ' aria-current="step"' : ''}>
      <button type="button" data-preview-phase="${id}">${title}</button></li>`).join('');
  }
  root.querySelectorAll('video, audio').forEach(media => media.pause());
  root.replaceChildren();
  const ctx = { root, state, content, escape, save, go, record, media, preview, openPractice };
  const active = state.skillPractice?.active;
  if (active) {
    const renderPractice = active.skill === 'citation' ? renderCitationPractice : renderSkillPractice;
    const reading = ['cite-blot', 'cite-limits'].includes(active.topic);
    renderPractice(ctx, active, () => openPractice(active.skill, reading ? active.topic : active.hint), () => go(active.from));
  } else phases[index][2](ctx);
  updateMissionTask();
  root.setAttribute('aria-busy', 'false');
}

document.addEventListener('click',async event=>{
  if (event.target.closest('[data-marsh-checkpoint]')) {
    if (root.querySelector('[data-writing-continue]')) return go('eoc');
    return window.StudentSupport.review('Check your understanding','<p>Complete the investigation and check your explanation to open the two-part EOC checkpoint.</p>');
  }
  const review = event.target.closest('[data-marsh-review]')?.dataset.marshReview;
  if (review === undefined || !content) return;
  const support = window.StudentSupport;
  if (review === 'sources') {
    const fallback = '<p><a href="media-credits.html" target="_blank" rel="noopener">Open the complete credits in a new tab</a></p>';
    support.review('Sources and media','<div data-marsh-credits>Loading media credits…</div>'+fallback);
    const panel = document.querySelector('[data-marsh-credits]');
    try {
      const response = await fetch('media-credits.html');
      if (!response.ok) throw new Error('Credits did not load');
      const credits = new DOMParser().parseFromString(await response.text(),'text/html').querySelector('main');
      if (!credits) throw new Error('Missing credits');
      panel.replaceChildren(...credits.querySelectorAll('h2,p:not(:last-child)'));
      panel.querySelectorAll('a').forEach(link=>{link.target='_blank';link.rel='noopener';});
    } catch {
      panel.textContent = 'The embedded credits could not load.';
    }
    return;
  }
  const index = Number(review);
  const evidence = content.evidence.guided;
  const materials = [
    () => '<p>Saltier water can cause net water movement out of a plant cell. As the vacuole shrinks, pressure against the cell wall can fall and the leaf can lose support.</p>'+
      content.video.slice(0,2).map(clip=>media(clip.id)).join(''),
    () => '<p>Weigh matched pieces, soak them for equal times, blot them the same way, and reweigh before comparing changes.</p>'+
      (()=>{const data=writingDataset(state,content.simulation);return `<h3>${data.kind === 'trial' ? 'Recorded test results' : 'Example measurements'}</h3><table><thead><tr><th>Sample</th><th>Salt</th><th>Before (g)</th><th>After (g)</th></tr></thead><tbody>${data.groups.flatMap(group=>group.samples).map(row=>`<tr><th scope="row">${row.id}</th><td>${row.salt}%</td><td>${row.before.toFixed(2)}</td><td>${row.after.toFixed(2)}</td></tr>`).join('')}</tbody></table>`;})(),
    () => `<h3>Field notebook</h3><ol>${evidence.sentences.map(line=>`<li>${escape(line.text)}</li>`).join('')}</ol><h3>Your paragraph</h3><p>${escape(writingSummary(state)?.paragraph ?? state.writing?.draft?.paragraph)}</p>`,
  ];
  support.review(milestones[index].title,materials[index]?.() ?? '');
});

function exitPracticeCue(item,attempt) {
  const skill = practiceSkill(item.skill);
  const defaultCue = {
    osmosis:'osmosis-direction',lab:'lab-gain',citation:'cite-citation-pressure',
    design:item.id === 'b-design' ? 'design-duration' : 'design-variable',
  }[skill];
  return skill === 'citation' && item.diagnostics
    ? citationHint(content.evidence.independentForms.find(form => form.form === attempt.form) ?? {},item.answer,item.diagnostics) ?? defaultCue
    : defaultCue;
}

new MutationObserver(updateMissionTask).observe(root, {childList: true});
journey.addEventListener('click', (event) => {
  const phase = event.target.closest('[data-preview-phase]')?.dataset.previewPhase;
  if (preview && phase && (phase !== state.phase || state.skillPractice?.active)) go(phase);
});

function renderEocCheckpoint(ctx) {
  const fromReport = Boolean(ctx.state.eocFromReport);
  const dataset = writingDataset(ctx.state, ctx.content.simulation);
  renderLegacyEoc({
    ...ctx, id:'marsh', activity:marshEocCase(dataset),
    buttonLabel:fromReport ? 'Return to lab report' : 'Begin independent check',
    onDone:() => {
      delete ctx.state.eocFromReport;
      ctx.go(fromReport ? 'report' : 'exit');
    },
  });
}

function renderReport(ctx) {
  const { attempts, guided } = assessmentSummary(ctx.state);
  const writing = writingSummary(ctx.state);
  const outcomes = { independent: 0, coached: 0, revisit: 0 };
  const latest = new Map();
  const skillEvents = new Map();
  for (const event of state.events) {
    if (event.outcome in outcomes && event.itemId) latest.set(event.itemId, event.outcome);
    if (practiceSkill(event.itemId) && typeof event.correct === 'boolean') skillEvents.set(event.itemId, event);
  }
  for (const outcome of latest.values()) outcomes[outcome]++;
  const practiceNeeds = new Map();
  function noteMiss(skill, cue, sequence = 0) {
    if (sequence >= (practiceNeeds.get(skill)?.sequence ?? 0)) practiceNeeds.set(skill, {cue, sequence});
  }
  for (const event of skillEvents.values()) {
    if (!event.correct) noteMiss(practiceSkill(event.itemId), event.hintCue, event.sequence);
  }
  for (const attempt of attempts) {
    for (const item of attempt.items ?? []) {
      const skill = practiceSkill(item.skill);
      if (skill && !item.correct) {
        const recorded = state.events.findLast(event => event.attemptId === attempt.attemptId && event.itemId === item.id);
        noteMiss(skill, exitPracticeCue(item,attempt), recorded?.sequence);
      }
    }
  }
  const followUpPractice = state.skillPractice?.evidence ?? {};
  const practiceRows = Object.entries(practiceLabels).filter(([skill]) =>
    preview || practiceNeeds.has(skill) || Object.hasOwn(followUpPractice, skill));
  const statusText = {
    independent: 'Correct on a fresh example',
    coached: 'Correct after a hint',
    revisit: 'Still needs practice',
  };
  function practiceResult(skill) {
    const result = followUpPractice[skill];
    if (!result) return '';
    const label = (result.sequence ?? 0) < (practiceNeeds.get(skill)?.sequence ?? 0) ? 'Practice before the latest miss' : 'Latest practice';
    return `<span>${label} · ${statusText[result.outcome]}</span>`;
  }
  const firstMissed = attempts[0]?.items?.find(item => !item.correct);
  root.innerHTML = `<h1>Marsh Rescue lab report</h1>
    ${preview && !attempts.length ? '<p>Complete an independent check in this preview to see item results in the report.</p>' : ''}
    <section class="report-card">
      <h2>Review the investigation</h2>
      <p>Replay how the field observation, the cell model, and the lab evidence fit together.</p>
      <button type="button" id="mission-overview" class="primary">Watch the mission overview</button>
      ${firstMissed ? window.BiologyBlackboard?.markup(({osmosis:'osmosis',lab:'mass',citation:'cite',design:'design'})[practiceSkill(firstMissed.skill)] || 'mass') ?? '' : ''}
    </section>
    <section class="report-card">
      <h2>Practice outcomes</h2>
      <p>Independent practice means a correct first response without a content hint. Worked explanations and retries count as coaching.</p>
      <dl class="report-stats">${Object.entries(outcomes).map(([name, count]) =>
        `<div><dt>${name[0].toUpperCase() + name.slice(1)}</dt><dd>${count}</dd></div>`).join('')}</dl>
      ${guided?.outcome ? `<p>Guided text evidence: ${escape(guided.outcome)}.</p>` : ''}
    </section>
    ${practiceRows.length ? `<section class="report-card"><h2>Revisit a skill</h2>
      <ul class="report-practice-list">${practiceRows.map(([skill, label]) => `<li>
        <button type="button" data-report-practice="${skill}">Revisit ${label.toLowerCase()}</button>
        ${practiceResult(skill)}
      </li>`).join('')}</ul></section>` : ''}
    ${attempts.map((attempt, index) => `<section class="report-card">
      <h2>${index === 0 ? 'Original independent check' : 'Parallel follow-up'} · ${attempt.score}/${attempt.total}</h2>
      ${attempt.diagnostics ? `<p>Homeostasis explanation: ${attempt.diagnostics.score}/${attempt.diagnostics.total} diagnostic components.</p>` : ''}
      <ul>${(attempt.items ?? []).map(item => {
        const skill = practiceSkill(item.skill);
        return `<li><b>${escape(item.skill ?? item.id)}</b> · ${item.correct ? 'Correct' : 'Revisit'}${item.explanation ? `. ${escape(item.explanation)}` : ''}
          ${!item.correct && skill ? ` <button type="button" data-report-practice="${skill}">Practice ${practiceLabels[skill].toLowerCase()}</button>` : ''}</li>`;
      }).join('')}</ul>
    </section>`).join('')}
    <section class="report-card">
      <h2>Writing practice</h2>
      <p>${writing ? 'Your last submitted paragraph and its feedback are available to review.' : 'Use a passage and measurements to support a claim about the marsh.'}</p>
      ${writing ? `<div class="report-writing">
        <h3>My submitted paragraph</h3>
        <p>${escape(writing.paragraph)}</p>
        <p>Evidence check: ${writing.checks}/${writing.total} verified. ${writing.total === 4
          ? 'This includes the readings and source sentence cited in the paragraph.'
          : 'This checks the recorded readings and selected citation.'}</p>
        ${writing.reasoningSentence ? `<p><strong>Sentence marked for reasoning review</strong> ${escape(writing.reasoningSentence)}</p>` : ''}
      </div>` : ''}
      <div class="report-actions"><button type="button" id="review-writing">${writing ? 'Review or revise my explanation' : 'Open writing practice'}</button></div>
    </section>
    <section class="report-card">
      <h2>Next step</h2>
      <p>${firstMissed ? `Revisit ${escape(firstMissed.skill ?? 'the item explanation')} before the parallel check.` : 'Explain how a mass measurement supports a claim about movement of water.'}</p>
      <p>Use the parallel check about a week later to see what you remember.</p>
      <div class="report-actions">
        ${!attempts.some(attempt => attempt.form === 'B') ? '<button id="follow-up" class="primary">Open parallel check</button>' : ''}
        <button id="print-report">Print lab report</button>
      </div>
    </section>
    <section class="report-card">
      <h2>Continue your Biology EOC lab review</h2>
      <p>Return to your mass readings for the two-part checkpoint, or move on to a new cell investigation.</p>
      ${preview ? '' : '<p>Return to my progress carries your lab result to the Field Guide on this browser.</p>'}
      <div class="eoc-report-links">
        <button type="button" id="review-eoc-checkpoint">Open EOC checkpoint</button>
        <a href="${preview ? eocChapter.marsh : progressReturn(legacyProgress('marsh',state),eocChapter.marsh)}">Start What the Leaves Do in the Dark</a>
        <a href="${preview ? 'https://biology-eoc-field-guide.merwanmassa.chatgpt.site/#results' : progressReturn(legacyProgress('marsh',state))}">Return to my progress</a>
      </div>
    </section>
    <p>${preview ? 'These are temporary preview results.' : 'These are formative practice results. This report is saved on this browser.'}</p>`;
  root.querySelector('#review-eoc-checkpoint').addEventListener('click', () => {
    ctx.state.eocFromReport = true;
    ctx.go('eoc');
  });
  root.querySelector('#follow-up')?.addEventListener('click', () => {
    ctx.state.assessment ??= {};
    ctx.state.assessment.requestedForm = 'B';
    ctx.go('exit');
  });
  root.querySelector('#print-report').addEventListener('click', () => window.print());
  root.querySelector('#mission-overview').addEventListener('click', () => ctx.go('recap'));
  root.querySelector('#review-writing').addEventListener('click', () => {
    ctx.state.writingFromReport = true;
    ctx.go('writing');
  });
  root.querySelectorAll('[data-report-practice]').forEach(button => {
    button.onclick = () => {
      const skill = button.dataset.reportPractice;
      ctx.openPractice(skill, practiceNeeds.get(skill)?.cue);
    };
  });
}

document.querySelector('#reset').addEventListener('click', () => {
  reset.returnValue = '';
  reset.showModal();
});
reset.addEventListener('close', () => {
  if (reset.returnValue === 'reset') {
    state = {...newState(), resetAt:Date.now()};
    go('opening');
  }
});

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
    .then(registration => {
      if (navigator.onLine && registration.active) return registration.update();
    })
    .catch(() => {});
}

try {
  const paths = { video: 'video-manifest.json?v=evidence1', simulation: 'simulation.json', tutor: 'tutor-branches.json',
    exit: 'exit-bank.json', evidence: 'text-evidence.json?v=4', designVoice: 'design-voice.json',
    practiceVoice: 'practice-voice.json' };
  content = Object.fromEntries(await Promise.all(Object.entries(paths).map(async ([name, file]) => {
    const response = await fetch(`content/${file}`);
    if (!response.ok) throw new Error(file);
    return [name, await response.json()];
  })));
  if (!preview && viewParams.get('review') === 'practice') {
    viewParams.delete('review');
    history.replaceState(null,'',location.pathname+(viewParams.size ? '?'+viewParams : ''));
    const first = marshFirstAttempt(state);
    const missed = first?.items?.find(item => item.correct === false && practiceSkill(item.skill));
    if (missed) {
      state.phase = 'report';
      const skill = practiceSkill(missed.skill);
      if (state.skillPractice?.active?.skill === skill) render();
      else openPractice(skill,exitPracticeCue(missed,first));
    } else render();
  } else render();
} catch (error) {
  root.setAttribute('aria-busy', 'false');
  root.innerHTML = '<h1>Marsh Rescue could not load</h1><p>Check your connection, then reload the lesson.</p>';
  console.error(error);
}
