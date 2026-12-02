import {cross, tray, paragraphEvidence, paragraphReasoning} from './pea-model.js?v=4';
import {sourcePassage, questions, legacyQuestions, drills} from './pea-content.js?v=3';
import {directions} from './pea-directions.js?v=5';
import {eocChapter, progressReturn, peaEocCase, renderLegacyEoc} from './legacy-eoc.js?v=blackboards1';
import {legacyProgress, linkToLabPaths, peaFirstMiss, saveLegacyProgress} from './legacy-progress.js?v=4';

const page = document.querySelector('#pea-lesson');
const task = document.querySelector('#mission-task');
const progress = document.querySelector('#mission-progress');
const storage = document.querySelector('#storage-status');
const directionText = document.querySelector('#pea-direction-text');
const directionAudio = document.querySelector('#pea-direction-audio');
const autoDirections = document.querySelector('#pea-auto-directions');
const support = window.StudentSupport;
const directionPanel = directionText.closest('section');
const storageKey = 'cyto-lab/pea-pod-mystery/v1';
const phases = [
  ['Investigate', 'Make a prediction'], ['Investigate', 'Model the cross'],
  ['Run the lab', 'Design a test'], ['Make your case', 'Write from evidence'],
  ['Check your understanding', 'Independent check'], ['Check your understanding', 'Lab report'],
  ['Check your understanding', 'Recall and review'], ['Check your understanding', 'EOC checkpoint'],
];
const groups = [...new Set(phases.map(([group]) => group))];
const initial = () => ({stage: 0, form: 'A', reports: {}, answers: {}, modelAttempts: 0, designAttempts: 0, draft: '', citation: null, practiceHistory: {}});
const validStages = new Set([0, 1, 2, 3, 4, 5, 6, 7]);
let state = initial();
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved && validStages.has(saved.stage)) state = {...state, ...saved};
} catch {}

const viewParams = new URLSearchParams(location.search);
if (viewParams.get('review') === 'eoc' && state.reports.A) {
  state.stage = 7;
  state.eocFromReport = true;
  viewParams.delete('review');
  history.replaceState(null,'',location.pathname+(viewParams.size ? '?'+viewParams : ''));
}

const escape = value => String(value ?? '').replace(/[&<>"']/g, character =>
  ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[character]);
const media = name => './assets/production/pea-' + name;
const assessment = (form, updated) => (updated ? questions : legacyQuestions)[form];
const voice = (clip, name) => `<details class="pea-voice"><summary>${name}</summary>
  <audio controls preload="none" aria-label="${name}" src="${media(clip)}-voicebox.mp3"></audio></details>`;
const button = (label, action, primary = true) =>
  `<button type="button" data-action="${action}"${primary ? ' class="primary"' : ''}>${label}</button>`;
const choices = (name, legend, options, selected, selectedFeedback = '') => `<fieldset class="pea-choices"><legend>${legend}</legend>
  ${options.map(([value, label]) => {
    const checked = String(selected) === String(value);
    return `<label><input type="radio" name="${name}" value="${value}"${checked ? ' checked' : ''} required><span>${label}</span></label>${checked ? selectedFeedback : ''}`;
  }).join('')}
  </fieldset>`;
const options = item => item.options.map((label, index) => [index, label]);

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    saveLegacyProgress('pea',state);
    storage.textContent = 'Progress saved on this device';
  } catch {
    storage.textContent = 'Progress is temporary on this device';
  }
}

function go(stage) {
  directionAudio.pause();
  state.stage = stage;
  state.furthest = Math.max(state.furthest ?? 0, stage === 7 ? 4 : stage);
  save();
  render();
  focusActivity();
}

function focusActivity() {
  const heading = page.querySelector('h1');
  heading?.setAttribute('tabindex', '-1');
  heading?.focus({preventScroll:true});
  window.scrollTo(0, 0);
}

function callout(text, audio) {
  const board=window.BiologyBlackboard;
  const coached=/^(Not quite|Needs review|Sentence \d+ does not support|This setup cannot reveal)/.test(text);
  const citing=state.practice?.skill==='citation'||(!state.practice&&state.stage===3);
  const pattern=audio==='pattern'||state.practice?.skill==='pattern';
  const citation=citing&&!state.practice?sourcePassage.sentences[state.citation-1]:null;
  const attempts=state.practice?.attempts||(state.stage===3?state.citationMisses:state.stage===2?state.designAttempts:state.teachingStep===2?state.traceMisses:state.teachingStep===1?state.yellowMisses:state.modelAttempts);
  const help=coached ? board?.markup(citing?'cite':pattern?'pea-pattern':'pea',{
    clue:text,selected:citation,rows:state.practice?[]:board.peaRows(state),open:attempts>=2
  }) ?? '' : '';
  return `<div class="pea-feedback" role="status"><p>${escape(text)}</p>${audio ? voice(audio, 'Hear the Voicebox hint') : ''}</div>${help}`;
}

const right = text => 'Correct. '+text;
const wrong = text => 'Not quite. Try again. '+text;
const reasoningChoices = [
  'The green tester passed both y alleles, so the yellow plant could be YY.',
  'The tester supplied one y. A green offspring needed another y from the mystery parent, so the yellow parent was Yy.',
  'The yellow appearance proves the mystery plant could pass only Y.',
];
const filmCredits = '<p>Pea Pod Mystery footage contributed by Alicia Rosenbaum. The crosses and seed counts are simulated.</p><p><a href="https://openstax.org/books/biology-2e/pages/12-3-laws-of-inheritance" target="_blank" rel="noopener">OpenStax Biology: Laws of Inheritance</a></p>';

function seedAppearance(counts, highlighted = -1) {
  const clue = highlighted >= 0 ? '. One green seed is outlined for the allele trace.' : '';
  return `<div class="pea-tray" role="img" aria-label="${counts.yellow} yellow and ${counts.green} green seeds${clue}">
    ${counts.offspring.map((type, index) =>
      `<span aria-hidden="true" class="pea-seed ${type === 'yy' ? 'green' : 'yellow'}${index === highlighted ? ' pea-seed--highlighted' : ''}" style="--turn:${(index * 37) % 50 - 25}deg"></span>`).join('')}
  </div>`;
}

function seedInheritance(rows) {
  const trayIndex = rows.findIndex(row => row.offspring?.includes('yy'));
  if (trayIndex < 0) return '';
  const row = rows[trayIndex];
  return `<section class="pea-seed-evidence" aria-labelledby="pea-seed-evidence-title">
    <h3 id="pea-seed-evidence-title" tabindex="-1">Trace one green seed back to both parents</h3>
    <div class="pea-seed-evidence-visuals">
      <figure>
        <img src="${media('garden')}.webp?v=story1" width="1280" height="720" loading="lazy"
          alt="The mystery pea plant in the greenhouse from the opening film">
        <figcaption>The mystery parent grew from a yellow pea.</figcaption>
      </figure>
      <figure>
        ${seedAppearance(row, row.offspring.indexOf('yy'))}
        <figcaption>Your tray ${trayIndex + 1} contains ${row.yellow} yellow seeds and ${row.green} green seeds. Follow the outlined green seed.</figcaption>
      </figure>
    </div>
    <ul class="pea-seed-evidence-parents" aria-label="One allele from each parent">
      <li><span>Known green tester</span><b>y</b></li>
      <li><span>Mystery yellow parent</span><b>y</b></li>
    </ul>
    <p class="pea-seed-evidence-result"><b>yy</b> The green seed needed both copies. The mystery plant passed on a <i>y</i> and looked yellow, so it was <b>Yy</b>.</p>
    ${voice('results-return','Hear how to trace the green seed')}
  </section>`;
}

function table(rows) {
  return `<div class="pea-table-scroll"><table><caption>Recorded simulated results</caption>
    <thead><tr><th scope="col">Tray</th><th scope="col">Yellow</th><th scope="col">Green</th><th scope="col">Green %</th></tr></thead>
    <tbody>${rows.map((row, index) => `<tr><th scope="row">${index + 1}</th><td>${row.yellow}</td><td>${row.green}</td><td>${(100 * row.green / row.count).toFixed(1)}%</td></tr>`).join('')}</tbody></table></div>`;
}

const filmLessons = {
  garden: {title:'Pea Pod Mystery', label:'The mystery seed', text:"This plant grew from a yellow pea. But could it pass on green? Let's find out. Which cross would reveal what it carries?"},
  'film-square': {title:'Build a cross', label:'Hand pollination and the four allele pairs', step:1,
    text:"Watch the brush. It moves pollen from one flower to another. That's a cross. A seed gets one allele, or version of the gene, from each parent. One capital Y gives yellow. Green takes two little Ys. Count the green boxes. Select Check the prediction.",
    visual:'A brush touches the center of a white pea flower. The model then shows four boxes: YY (yellow), Yy (yellow), Yy (yellow), and yy (green).'},
  'film-yellow': {title:'Look at a yellow tester', label:'What the yellow tester can tell us', step:2,
    text:"Look across both trays. Every seed came out yellow. Here's the puzzle. Two capital Ys look just like one capital Y and one small y. Follow the rows. The yellow tester always gives a capital Y. What did that actually tell us? Choose an answer and select Check the yellow tester.",
    visual:'Two trays illustrate the predicted colors. Top row: YY × YY produces only YY (yellow). Bottom row: Yy × YY produces YY and Yy, both yellow.'},
  'film-green': {title:'Compare a green tester', label:'Look for a green seed', step:3, mediaVersion:3,
    text:"Watch the right tray. There it is. A green seed! Green takes two little Ys. Which parent could only give a little y? Choose it, then select Check the first allele.",
    visual:'A student uncovers the right tray, revealing yellow and green seeds. The left tray shows yellow seeds. The final shot holds on the green seeds.'},
};

function filmForStage() {
  if (state.practice) return null;
  if (state.stage === 0) return 'garden';
  if (state.stage === 1) return ['film-square','film-yellow','film-green'][state.teachingStep ?? 0];
  return null;
}

function hasFinishedFilm(name) {
  if (state.finishedFilms?.[name]) return true;
  if (name === 'film-square') return Boolean(state.modelDone || state.modelAttempts);
  if (name === 'film-yellow') return Boolean(state.yellowLessonAnswer);
  if (name === 'film-green') return Boolean(state.testerLessonAnswer);
  return false;
}

function filmLesson(name, question) {
  const film = filmLessons[name];
  const finished = hasFinishedFilm(name);
  const version = 'story1';
  const poster = finished && name === 'film-green' ? 'film-green-clue' : name;
  return `<section class="pea-film-lesson"${name === 'garden' ? ' id="mission-film-start" tabindex="-1"' : ''}><h1>${film.title}</h1>
    ${film.step ? `<p class="pea-teaching-step">Guided teaching · ${film.step} of 3</p>` : ''}
    <div class="pea-film-area"><div class="pea-feature"><div class="pea-film-player">
      <video controls playsinline preload="metadata" data-lesson-film="${name}" poster="${media(poster)}.webp?v=${version}" aria-label="${film.label}"
        src="${media(name)}.mp4?v=${version}"><track kind="captions" srclang="en" label="English" src="${media(name)}.vtt?v=${version}" default></video>
    </div>
      <div class="pea-film-label"><span>${film.label}</span><button type="button" class="student-review-link" data-pea-sources>Footage and sources</button></div>
    </div><div class="pea-film-actions">
      ${button(finished ? 'Replay clip' : name === 'garden' ? 'Start lesson' : 'Play teaching clip','start-film')}
      <details class="pea-reading-path"><summary>Read the explanation</summary><p>${escape(film.text)}</p>
      ${film.visual ? `<p>${escape(film.visual)}</p>` : ''}
      ${name === 'film-square' ? '<p>In this worked example both parent plants are known to be Yy. The mystery plant and the green tester are the separate cross you will investigate next.</p>' : ''}
      ${finished ? '' : button('Continue to the question','read-film',false)}</details>
      <p class="pea-film-error" role="status" hidden>The video could not load. You can read the explanation to continue.</p>
    </div></div>
    <div id="pea-film-question"${finished ? '' : ' hidden'}>${question}</div></section>`;
}

function intro() {
  const brief = window.LabMission.render('peas', {
    audio: 'assets/production/brief-peas.mp3', image: 'assets/production/brief-peas.webp'
  });
  return brief + filmLesson('garden',`<div class="pea-card"><h2>Make a prediction</h2>
    <p>A grower wants to know whether a plant from a yellow seed carries the allele for green. The seed color alone leaves two possibilities.</p>
    <form data-form="prediction">${choices('pick', 'Pick the cross that can reveal what it passed on.', [
      ['cross','Cross it with a known green plant'], ['look','Look more closely at its yellow seed'], ['unsure','I’m not sure yet'],
], state.prediction)}<button class="primary">Start guided teaching</button></form>
    <p id="pea-prediction-note" role="status" tabindex="-1" hidden></p>
    <p class="pea-next">First model a cross, then grow and compare two virtual trays.</p></div>`);
}

function square() {
  const outcomes = cross('Yy', 'Yy');
  return `<table class="pea-square"><caption>Yy × Yy Punnett square</caption>
    <thead><tr><td></td><th scope="col">Y</th><th scope="col">y</th></tr></thead>
    <tbody>${['Y','y'].map((allele, row) => `<tr><th scope="row">${allele}</th>
      ${outcomes.slice(row * 2, row * 2 + 2).map(type => `<td class="${type === 'yy' ? 'green' : 'yellow'}">${type}<small>${type === 'yy' ? 'Green' : 'Yellow'}</small></td>`).join('')}</tr>`).join('')}
    </tbody></table>`;
}

function model() {
  if (state.teachingStep) return testCrossLesson(state.teachingStep);
  return filmLesson('film-square',`<div class="pea-grid">
    <section class="pea-card"><h2>One allele from each parent</h2>
    <p>A plant can pass one of its two copies of this gene to an offspring. A yellow seed can be <b>YY</b> or <b>Yy</b>. Green requires <b>yy</b>.</p>
    <p>This is a worked example with two known Yy parents. Next you’ll compare testers for the mystery yellow plant from your prediction.</p>
    ${square()}
    </section>
    <section class="pea-card"><h2>Make a prediction from the model</h2>
    ${state.modelDone
      ? `${callout(right('One of the four combinations is yy. That predicts a 25% chance of green for each seed.'))} ${button('Look at a yellow tester','teach-yellow')}`
      : `<form data-form="model">${choices('pick', 'If both parents are Yy, how many of the four outcomes are green?', [['0','0'],['1','1'],['2','2'],['3','3']], state.modelAnswer)}<button class="primary">Check the prediction</button></form>
        ${state.modelAttempts ? callout(wrong(state.modelAnswer === '0'
          ? 'Check the bottom row. Is there a pair where both parents passed a lowercase y?'
          : 'A pair with one uppercase Y still produces yellow. Count only the boxes with two lowercase y alleles.'),'alleles') : ''}
        ${state.modelAttempts >= 2 ? `<p>Only the bottom-right yy box is green. Use that box to check your answer.</p>${button('Try a fresh cross', 'practice-alleles', false)}` : ''}`}
    </section></div>`);
}

function testerComparison(tester) {
  return `<div class="pea-table-scroll"><table><caption>Predictions with a ${tester} tester</caption>
    <thead><tr><th scope="col">Mystery parent</th><th scope="col">Four possible pairs</th><th scope="col">Chance of green</th></tr></thead>
    <tbody>${['YY','Yy'].map(parent => {
      const pairs = cross(parent,tester);
      return `<tr><th scope="row">${parent}</th><td>${pairs.join(', ')}</td><td>${pairs.filter(pair => pair === 'yy').length * 25}%</td></tr>`;
    }).join('')}</tbody></table></div>`;
}

function testCrossLesson(step) {
  if (step === 2) return filmLesson('film-green', greenClue());
  return filmLesson('film-yellow', `<div class="pea-grid"><section class="pea-card"><h2>Compare both possible mystery parents</h2>
    <p>This yellow tester has two capital Y alleles. It can pass only Y.</p>${testerComparison('YY')}</section>
    <section class="pea-card"><h2>Why this cross hides the answer</h2>
      <p>Both possible yellow parents produce only yellow offspring with this tester. Think about what you can learn when the predicted offspring look the same.</p>
      ${state.yellowLessonDone ? `${callout(right('The two predictions are the same. This tester cannot distinguish the mystery parents.'))}${button('Compare a green tester','teach-green')}`
      : `<form data-form="yellow-lesson">${choices('pick','Can this yellow tester tell you which mystery parent you have?',[
        ['yes','Yes, the two crosses make seeds of different colors.'],['no','No, both crosses predict all yellow seeds.'],
      ],state.yellowLessonAnswer)}<button class="primary">Check the yellow tester</button></form>
      ${state.yellowLessonAnswer ? callout(wrong('Check the Chance of green column in both rows. A seed with a capital Y will be yellow.'),'alleles') : ''}`}
    </section></div>`);
}

const greenPrompts = [
  {question:'Which parent could pass only a lowercase y?', check:'Check the first allele', key:'tester',
    hint:'Look at the known green tester’s two copies. Could it pass anything besides a lowercase y?'},
  {question:'Which parent supplied the other lowercase y?', check:'Check the second allele', key:'mystery',
    hint:'The seed gets one allele from each parent. The green tester has already supplied one.'},
  {question:'Which allele pair fits both clues about the mystery parent?', check:'Check the genotype', key:'Yy',
    hint:'YY would look yellow, but it has no lowercase y. A yy seed would be green. Look for the pair that fits both clues.'},
];

function greenClue() {
  const traced = state.testerLessonDone ? 2 : state.greenTrace ?? 0;
  const prompt = greenPrompts[traced];
  const parents = [['tester','The green tester'],['mystery','The mystery yellow parent']];
  return `<div class="pea-grid"><section class="pea-card"><h2>Trace the green seed’s alleles</h2>
    <p>This green seed has two lowercase y alleles. It inherited one allele from each parent.</p>
    <div class="pea-allele-trace"><div><b>y</b><span>${traced >= 1 ? 'From the green tester' : 'First parent?'}</span></div>
    <div><b>y</b><span>${traced >= 2 ? 'From the mystery parent' : 'Other parent?'}</span></div></div>
    <p><b>Known green tester</b> · yy</p><p><b>Mystery parent</b> · Came from a yellow seed</p>
    ${state.testerLessonDone ? testerComparison('yy') : ''}</section>
    <section class="pea-card"><h2>What does the green seed tell us?</h2>
    ${traced > 0 && !state.testerLessonDone && !state.greenTraceAnswer ? callout(right(traced === 1 ? 'The green tester can pass only y.' : 'The mystery parent supplied the other y.')) : ''}
    ${state.testerLessonDone ? `${callout(right('A green offspring reveals that the yellow parent is Yy. All-yellow results in a small tray can still happen by chance.'))}${button('Open the breeding bench','design')}`
    : `<p class="pea-teaching-step">Clue ${traced + 1} of 3</p>
      <form data-form="tester-lesson">${choices('pick',prompt.question,traced < 2 ? parents : [['YY','YY'],['Yy','Yy'],['yy','yy']],state.greenTraceAnswer)}
      <button class="primary">${prompt.check}</button></form>
      ${state.greenTraceAnswer ? callout(wrong(traced === 2 && state.greenTraceAnswer === 'yy' ? 'Two lowercase y copies would make the mystery seed green. It was yellow.' : prompt.hint)) : ''}`}
    </section></div>`;
}

function design() {
  const test = state.test;
  const active = test?.rows.at(-1);
  const complete = test?.tester === 'yy' && test.rows.length >= 2 && state.interpretation === 'both';
  const totalSeeds = test?.rows.reduce((sum,row)=>sum+row.count,0);
  const green = test?.rows.reduce((sum,row)=>sum+row.green,0);
  const seedClue = complete ? seedInheritance(test.rows) : '';
  return `<h1>Design a test cross</h1><div class="pea-grid">
    <section class="pea-card"><h2>Choose a known tester</h2>
    <p>The mystery plant came from a yellow seed. Keep the mystery line fixed and change the known parent. Collect at least two trays from the cross that can reveal a hidden allele.</p>
    <p><strong>What counts</strong> Collect at least two green-tester trays with the same number of seeds. Yellow-tester results are kept separately for comparison.</p>
    <ol class="pea-procedure"><li>Choose a tester.</li><li>Grow a virtual tray instantly.</li><li>Use the same tester and tray size to repeat, then compare the proportions.</li></ol>
    <form data-form="run"><p id="pea-bench-note" role="status" tabindex="-1" hidden></p>
      ${choices('tester','Tester plant', [['yy','Green tester (yy)'],['YY','Yellow tester (YY)']], test?.tester)}
      <label class="pea-select">Seeds in each tray <select name="count">${[8,16,32].map(n => `<option${n === (test?.count ?? 16) ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
      <button class="primary">Grow a virtual tray</button>
    </form>
    </section>
    <section class="pea-card"><h2 id="pea-results" tabindex="-1">Seed trays</h2>
    ${active ? `${seedClue ? '' : seedAppearance(active)}
      <div role="status"><p>${state.planNote ? escape(state.planNote) : ''}</p><p><b>${test.tester} tester</b> · ${test.count} seeds per tray · ${test.rows.length} ${test.rows.length === 1 ? 'tray' : 'trays'} recorded</p>
      <p>Latest tray: <b>${active.yellow} yellow seeds</b> and <b>${active.green} green seeds</b>.</p>
      </div>${table(test.rows)}
      ${test.tester === 'YY' ? `<p>A YY tester supplies a Y to every seed. All-yellow results fit either possible mystery genotype. Choose the green tester for a more informative test.</p>${voice('tester','Hear why the tester matters')}`
      : `<p>A green seed needs two y alleles. A yy tester supplies one of them.</p>
        ${state.prediction === 'cross' ? '<p>You predicted that a cross with a green plant could help. Compare your trays to see what it revealed.</p>' : '<p>Revisit your first prediction. The yellow parent’s appearance leaves two possibilities. What can its offspring reveal?</p>'}
        ${complete ? `${callout(right(`Your matched green-tester trays produced ${green} green seeds out of ${totalSeeds}. Green offspring show the mystery yellow parent passed a y allele. Use those recorded trays in your explanation.`))}${seedClue}${button('Make your case','write')}`
          : test.rows.length >= 2 ? `<form data-form="interpret">${choices('pick', 'What do the green seeds in these trays tell you about the yellow parent?', [
          ['both','Green offspring show that the yellow parent carries y.'], ['pure','The parent must be YY because it looks yellow.'], ['split','The trays must split exactly in half.'],
        ], state.interpretation)}<button class="primary">Check the interpretation</button></form>` : `<p>Grow a second tray with the same settings to compare results.</p>${button('Grow a matching second tray','repeat-tray')}`}`}
      ${state.designFeedback ? callout(state.designAudio ? wrong(state.designFeedback) : state.designFeedback, state.designAudio) : ''}
      ${state.designAttempts >= 2 && state.designAudio ? button('Try a fresh interpretation',`practice-${state.designAudio}`,false) : ''}`
      : '<p>Your trays and measurements will appear here after you run a cross.</p>'}
    </section></div>`;
}

function writing() {
  const rows = state.test?.rows ?? [];
  const rowIndex = Number.isInteger(state.row) && rows[state.row] ? state.row : 0;
  const row = rows[rowIndex];
  if (!row) return `<h1>Write from evidence</h1><p>Run the test cross to collect evidence first.</p>${button('Return to the breeding bench','design')}`;
  const submitted = state.submission;
  const reasoningInDraft = paragraphReasoning(state.draft);
  const feedback = submitted?.text === state.draft.trim() && submitted.row === rowIndex && submitted.sentence === state.citation
    ? paragraphEvidence(submitted.text, row, state.citation) : null;
  const supported = feedback?.data && feedback.source && feedback.relevant && state.reasoning === 1 && reasoningInDraft;
  const writingBoard = feedback && !supported ? window.BiologyBlackboard?.markup('cite',{
    clue:!feedback.relevant ? sourcePassage.feedback[state.citation-1] :
      !feedback.data ? 'Check the counts against your selected tray.' : 'Connect a green seed to the allele contributed by each parent.',
    rows:[['Selected tray '+(rowIndex+1),row.green+' green and '+row.yellow+' yellow']],
    selected:sourcePassage.sentences[state.citation-1]
  }) || '' : '';

  return `<h1>Send your recommendation to the grower</h1><div class="pea-grid pea-writing">
    <section class="pea-card"><h2>Make a claim</h2>
    <p>Explain whether the mystery yellow parent carries a green allele. Include both counts from your chosen tray and cite a numbered sentence. Explain how the green seeds reveal what the mystery parent passed on.</p>
    <details><summary>See how to connect a result and a source</summary>
    <p>Start with your selected tray: Tray ${rowIndex+1} had ${row.yellow} yellow seeds and ${row.green} green seeds. Use the notebook sentence about both parents to explain what a green seed tells you about the mystery parent.</p></details>
    <form data-form="writing">
      <label for="pea-draft">Your evidence-based paragraph</label>
      <textarea id="pea-draft" name="draft" rows="6" maxlength="2000" required>${escape(state.draft)}</textarea>
      <p class="pea-quote" role="status">${state.citation
        ? `<b>Sentence ${state.citation}</b> · ${escape(sourcePassage.sentences[state.citation - 1])}`
        : 'Select a sentence from the field notebook to cite it.'}</p>
      <a href="#pea-passage-toggle" data-jump="passage">Go to the passage</a>
      ${choices('reasoning','Which reasoning should your paragraph explain?',reasoningChoices.map((label,index)=>[index,label]),state.reasoning)}
      <button class="primary">Check my explanation</button>
    </form>
    ${feedback ? `<div class="pea-feedback" id="pea-writing-feedback" role="status"><p><b>${feedback.data && feedback.source && feedback.relevant && state.reasoning === 1 && reasoningInDraft ? 'Evidence and reasoning choice check out.' : 'Not quite. Revise and check again.'}</b></p><ul>
      <li>${feedback.data ? 'The two color counts match the tray you selected.' : `Include both counts from tray ${rowIndex+1}. Connect each color to its count in your own words.`}</li>
      <li>${feedback.relevant ? 'Your selected sentence supports the claim.' : `Sentence ${state.citation} does not support this claim. ${escape(sourcePassage.feedback[state.citation-1])}`}</li>
      <li>${feedback.source ? 'Your selected citation is attached to your explanation.' : `The sentence number in your paragraph should match the selected citation (${state.citation}).`}</li>
      <li>${state.reasoning === 1 ? 'Correct reasoning choice. A green seed received y from both parents.' : 'Not quite. Trace one y from the green tester and the other from the mystery plant.'}</li>
      <li>${reasoningInDraft ? 'Your paragraph includes the inheritance clue. Check that it connects the evidence to your claim.' : 'In your paragraph, explain that the green seed inherited a y from each parent. Use your own words.'}</li>
    </ul><p><b>Review your paragraph.</b> This check looks for the main ideas. Reread your explanation to make sure a reader can follow the reasoning.</p></div>` : ''}
    ${writingBoard}    <div id="pea-writing-next">${!state.reports.A && feedback?.data && feedback.source && feedback.relevant && state.reasoning === 1 && reasoningInDraft ? button('Open EOC checkpoint','eoc') : ''}</div>
    ${state.reports.A ? button('Back to lab report','report',false) : ''}
    </section>
    <aside class="pea-card"><h2>Your test cross</h2>${table(rows)}
    <label class="pea-select">Tray to cite <select id="evidence-tray">${rows.map((_, index) => `<option value="${index}"${rowIndex === index ? ' selected' : ''}>Tray ${index+1}</option>`).join('')}</select></label>
    <details class="pea-source" ${state.passageOpen ? 'open' : ''}><summary id="pea-passage-toggle">Open passage and choose a citation</summary>
      <h3>${sourcePassage.title}</h3><p>Biology EOC Field Guide field notebook · Source version ${sourcePassage.version}</p>
      ${voice('passage','Listen to the numbered passage')}
      ${choices('citation','Tap a sentence to cite it', sourcePassage.sentences.map((sentence,index)=>[index+1,`${index+1}. ${sentence}`]),state.citation,
        state.citation ? callout((state.citation === 4 ? 'Correct citation. ' : `Sentence ${state.citation} does not support the claim. Try again. `)+sourcePassage.feedback[state.citation - 1], state.citation === 4 ? null : 'citation') : '')}
      ${state.citation && state.citation !== 4 ? button('Try a fresh citation','practice-citation',false) : ''}
      ${state.citation ? button('Remove citation','remove-citation',false) : ''}
      <a href="#pea-draft">Back to my paragraph</a>
    </details></aside></div>`;
}

function independent() {
  const form = state.form;
  if (state.reports[form]) return `<h1>Independent check complete</h1>${button('Open lab report','report')}`;
  return `<div class="pea-card pea-reading"><h1>${form === 'B' ? 'Follow-up check' : 'Independent check'}</h1>
    <p>Use these new cases on your own. Feedback appears after all four answers.</p>
    <form data-form="exit">${assessment(form, state.updatedAssessment).map((item,index) =>
      `${item.passage ? `<aside class="pea-passage-note"><h2>Greenhouse notebook</h2><ol>${item.passage.map(sentence => `<li>${sentence}</li>`).join('')}</ol></aside>` : ''}
      ${choices('task'+index,`${index+1}. ${item.prompt}`,options(item),state.answers['task'+index])}`).join('')}
    <button class="primary">Submit all four answers</button></form></div>`;
}

function renderEocCheckpoint() {
  const fromReport = Boolean(state.eocFromReport);
  renderLegacyEoc({
    root:page, id:'pea', activity:peaEocCase(state.test), state, save, escape,
    buttonLabel:fromReport ? 'Return to lab report' : 'Begin independent check',
    beforeHint:() => directionAudio.pause(),
    onDone:() => {
      delete state.eocFromReport;
      if (!fromReport && !state.reports[state.form] && !Object.keys(state.answers).length) state.updatedAssessment = true;
      go(fromReport ? 5 : 4);
    },
  });
}

function report() {
  return `<h1>Lab report</h1>
    ${Object.entries(state.reports).map(([form, answers]) => {
      const items = assessment(form, state.updatedReports?.[form]);
      return `<section class="report-card">
      <h2>${form === 'A' ? 'Original independent check' : 'Parallel follow-up'} · ${answers.filter((choice,index)=>choice===items[index].key).length}/4</h2>
      <ol>${answers.map((choice,index)=>{const item=items[index];return `<li><b>${choice===item.key?'Correct':'Revisit'}.</b> ${item.why}
        ${choice!==item.key ? window.BiologyBlackboard?.markup(item.skill==='citation'?'cite':item.skill==='pattern'?'pea-pattern':'pea',{clue:item.why}) ?? '' : ''}
        ${choice!==item.key?button('Practice '+({alleles:'allele pairs',tester:'test crosses',pattern:'sampling',citation:'citing evidence'})[item.skill],'practice-'+item.skill,false):''}</li>`;}).join('')}</ol></section>`;
    }).join('')}
    ${state.submission ? `<section class="report-card"><h2>Last checked explanation</h2><p>${escape(state.submission.text)}</p>
      <p>Tray ${state.submission.row + 1} · ${state.submission.yellow} yellow and ${state.submission.green} green</p>
      <p>Field notebook · Sentence ${state.submission.sentence} · ${escape(state.submission.quote)}</p>
      ${button('Return to my explanation','write',false)}</section>` : ''}
    <div class="pea-actions">${button('Recall and review','recap')}
      ${state.reports.A && !state.reports.B ? button('Open the parallel check','follow',false) : ''}</div>
    ${state.reports.A && !state.reports.B ? '<p>Come back in about a week to try the parallel check without hints.</p>' : ''}
    <section class="report-card">
      <h2>Continue your Biology EOC lab review</h2>
      <p>Return to your seed counts for the two-part checkpoint, or track how an allele gets into a seed.</p>
      <p>Return to my progress carries your lab result to the Field Guide on this browser.</p>
      <div class="eoc-report-links">
        ${button('Open EOC checkpoint','eoc-report',false)}
        <a href="${progressReturn(legacyProgress('pea',state),eocChapter.pea)}">Start Follow an Allele into a Seed</a>
        <a href="${progressReturn(legacyProgress('pea',state))}">Return to my progress</a>
      </div>
    </section>`;
}

function recap() {
  return `<div class="pea-card pea-reading"><h1>Recall the mystery</h1>
    <p>Before you review, explain why a green offspring can reveal a hidden allele in a yellow parent.</p>
    <label for="pea-recall">Think it through</label>
    <textarea id="pea-recall" rows="4" maxlength="800">${escape(state.recall)}</textarea>
    <details class="pea-recap"><summary>Compare with the explanation</summary>
      <div class="pea-chain"><span>Yellow parent<br>YY or Yy</span><span>Green tester<br>yy</span><span>Green seed<br>yy</span></div>
      <p>A yy offspring received one y from each parent. That evidence tells you a yellow parent could carry the hidden y allele. Repeating the cross helps you compare observed proportions with predicted probabilities.</p>
      ${voice('recap','Listen to the overview')}
    </details>${button('Back to lab report','report',false)}</div>`;
}

function practice() {
  const current = state.practice;
  const item = drills[current.skill][current.index];
  return `<section class="pea-card pea-reading"><h1>Try a fresh example</h1>
    <form data-form="practice">${choices('pick',item.prompt,options(item),current.answer)}
      <button class="primary">Check my answer</button></form>
    ${current.result !== undefined ? callout(current.result ? right(item.why) : current.attempts > 1 ? 'Needs review. '+item.why : wrong(item.hint),
      current.result ? null : current.skill) : ''}
    <div class="pea-actions">${current.result || current.attempts > 1 ? button('Try another example','fresh',false) : ''}
    ${button('Return to the lesson','return',false)}</div></section>`;
}

const displays = [intro, model, design, writing, independent, report, recap];
let currentDirection;
function directionForStage() {
  if (state.practice) return 'practice';
  if (state.stage === 1) {
    if (state.teachingStep === 2) return state.testerLessonDone ? 'greenReady'
      : ['greenFirst','greenSecond','greenGenotype'][state.greenTrace ?? 0];
    if (state.teachingStep === 1) return state.yellowLessonDone ? 'yellowReady' : 'yellowTester';
    return state.modelDone ? 'squareReady' : 'square';
  }
  if (state.stage === 2 && state.interpretation === 'both') return 'benchReady';
  if (state.stage === 2 && state.test?.rows.length) {
    if (state.test.tester === 'YY') return 'retryTester';
    return state.test.rows.length === 1 ? 'repeat' : 'interpret';
  }
  if (state.stage === 3 && page.querySelector('[data-action="eoc"]')) return 'writeReady';
  return ['prediction', 'square', 'setup', 'write', 'check', 'report', 'recap'][state.stage];
}

function syncDirections(play) {
  const film = filmForStage();
  directionPanel.hidden = state.stage === 7 || Boolean(film && !hasFinishedFilm(film));
  if (directionPanel.hidden) {
    support.stop(directionAudio);
    currentDirection = null;
    return;
  }
  const cue = directionForStage();
  directionPanel.hidden = !cue;
  if (!cue) { support.stop(directionAudio); currentDirection = null; return; }
  if (cue === currentDirection) return;
  currentDirection = cue;
  support.stop(directionAudio);
  directionText.textContent = directions[cue];
  directionAudio.src = `${media('direction-' + cue)}-voicebox.mp3${['writeReady','write','square'].includes(cue) ? '?v=2' : ''}`;
  if (play && autoDirections.checked) {
    support.notice(directionAudio,'Loading Voicebox audio…');
    directionAudio.play().catch(()=>support.notice(directionAudio,'Play Voicebox audio, or use the written directions above.'));
  }
}

function startFilm() {
  const video = page.querySelector('[data-lesson-film]');
  if (!video) return;
  if (video.ended) video.currentTime = 0;
  support.play(video);
  video.scrollIntoView({block:'nearest'});
}

function finishFilm(name) {
  if (name !== filmForStage() || hasFinishedFilm(name)) return;
  state.finishedFilms ??= {};
  state.finishedFilms[name] = true;
  save();
  const question = page.querySelector('#pea-film-question');
  question.hidden = false;
  const readNext = page.querySelector('[data-action="read-film"]');
  if (readNext) readNext.hidden = true;
  syncDirections(false);
  const video = page.querySelector('[data-lesson-film]');
  if (!document.fullscreenElement && !video.webkitDisplayingFullscreen) {
    const heading = question.querySelector('h2');
    heading?.setAttribute('tabindex','-1');
    heading?.focus();
  }
}

function render(playDirections = true) {
  document.getElementById('lab-progress-link').href = progressReturn(legacyProgress('pea',state));
  support.pauseAll();
  const [group,title] = phases[state.stage];
  const furthest = groups.indexOf(phases[state.furthest ?? state.stage][0]);
  progress.innerHTML = groups.map((name,index) => `<li${name===group?' aria-current="step"':''}${index<furthest?' class="done"':''}>${index === 3 && groups.indexOf(group) < 3 ? '<button type="button" class="student-review-link" data-pea-checkpoint>Check your understanding</button>' : index < groups.indexOf(group) ? `<button type="button" class="student-review-link" data-pea-review="${index}">${name}</button>` : name}</li>`).join('');
  task.textContent = group + ' · ' + (state.practice ? 'Fresh practice' : state.stage === 1 ? `Guided teaching ${1 + (state.teachingStep ?? 0)} of 3` : title);
  if (state.stage === 7) renderEocCheckpoint();
  else page.innerHTML = state.practice ? practice() : displays[state.stage]();
  support.prepare();
  syncDirections(playDirections);
}

function preparePractice(skill) {
  const index = ((state.practiceHistory[skill] ?? -1) + 1) % drills[skill].length;
  state.practiceHistory[skill] = index;
  state.practice = {skill,index,attempts:0};
}

function startPractice(skill) {
  if (!Object.hasOwn(drills,skill)) return;
  preparePractice(skill);
  save(); render(); focusActivity();
}

function runTray(tester, count) {
  if (!['yy','YY'].includes(tester) || ![8,16,32].includes(count)) {
    const note = page.querySelector('#pea-bench-note');
    note.textContent = 'Choose a tester and a tray size before growing a tray.';
    note.hidden = false;
    note.focus();
    return;
  }
  state.testsByPlan ??= {};
  const plan = tester + ':' + count;
  state.testsByPlan[plan] ??= {tester,count,rows:state.test?.tester === tester && state.test.count === count ? state.test.rows : []};
  const switched = state.test && (state.test.tester !== tester || state.test.count !== count);
  state.test = state.testsByPlan[plan];
  state.planNote = switched ? 'You switched setups. Your earlier trays are saved with their own tester and seed count. Only matching green-tester trays count toward the two-tray requirement.' : '';
  state.row = 0;
  state.interpretation = null;
  state.designFeedback = '';
  state.designAudio = null;
  if (tester === 'YY') state.designFeedback = 'This setup cannot reveal a hidden y. Every seed can receive a Y from the tester. Choose the green yy tester and run two matching trays.';
  if (state.test.rows.length < 6) state.test.rows.push(tray('Yy',tester,count,2409 + state.test.rows.length * 7237));
  else state.designFeedback = 'Six trays are already recorded for these settings. Compare their results or choose a different setup.';
  save(); render();
  page.querySelector('#pea-results').focus();
}

function openPassage() {
  page.querySelector('.pea-source').open = true;
  page.querySelector('#pea-passage-toggle').focus();
}

page.addEventListener('click', event => {
  if (event.target.closest('[data-jump="passage"]')) {
    event.preventDefault();
    return openPassage();
  }
  const action = event.target.closest('button[data-action]')?.dataset.action;
  if (!action) return;
  if (action === 'start-film') return startFilm();
  if (action === 'read-film') {
    state.readTeaching = true;
    page.querySelector('[data-lesson-film]').pause();
    return finishFilm(filmForStage());
  }
  if (action.startsWith('practice-')) return startPractice(action.slice(9));
  if (action === 'fresh') return startPractice(state.practice.skill);
  if (action === 'return') { delete state.practice; return go(state.stage); }
  if (action === 'teach-yellow' && state.stage === 1 && state.modelDone && !state.teachingStep) {
    state.teachingStep = 1; return go(1);
  }
  if (action === 'teach-green' && state.stage === 1 && state.teachingStep === 1 && state.yellowLessonDone) {
    state.teachingStep = 2; return go(1);
  }
  if (action === 'design' && (state.stage !== 1 || state.testerLessonDone)) return go(2);
  if (action === 'write' && (state.interpretation === 'both' || (state.stage === 5 && state.submission))) return go(3);
  if (action === 'eoc') return go(7);
  if (action === 'eoc-report') { state.eocFromReport = true; return go(7); }
  if (action === 'report') return go(5);
  if (action === 'recap') return go(6);
  if (action === 'follow') { state.form='B'; state.answers={}; state.updatedAssessment = true; return go(4); }
  if (action === 'repeat-tray') return runTray(state.test.tester, state.test.count);
  if (action === 'remove-citation') { state.citation = null; state.passageOpen = true; }
  save(); render();
  if (action === 'remove-citation') page.querySelector('#pea-passage-toggle').focus();
  else page.querySelector('input[name="pick"]')?.focus();
});

page.addEventListener('input', event => {
  if (event.target.id === 'pea-draft') {
    state.draft = event.target.value;
    const feedback = page.querySelector('#pea-writing-feedback');
    window.BiologyBlackboard?.clear(feedback);
    feedback?.remove();
    page.querySelector('#pea-writing-next').replaceChildren();
    syncDirections(false);
    save();
  }
  if (event.target.id === 'pea-recall') { state.recall = event.target.value; save(); }
});

page.addEventListener('change', event => {
  const {name,id,value} = event.target;
  if (name.startsWith('task')) state.answers[name] = value;
  if (name === 'citation' || id === 'evidence-tray') {
    if (name === 'citation') {
      state.citation = Number(value);
      if(state.citation!==4)state.citationMisses=(state.citationMisses||0)+1;
    }
    else state.row = Number(value);
    state.passageOpen = Boolean(page.querySelector('.pea-source').open);
    render();
    (name === 'citation' ? page.querySelector(`input[name=citation][value="${value}"]`) : page.querySelector('#evidence-tray'))?.focus();
  }
  save();
});

page.addEventListener('toggle', event => {
  if (!event.target.matches('.pea-source')) return;
  state.passageOpen = event.target.open;
  save();
}, true);

document.addEventListener('play', event => {
  if (event.target.dataset.lessonFilm && event.target.isConnected && !event.target.paused) {
    event.target.closest('.pea-film-area').dataset.started = 'true';
    if (state.readTeaching) {
      state.readTeaching = false;
      save();
    }
  }
}, true);

page.addEventListener('ended', event => {
  if (event.target.dataset.lessonFilm) finishFilm(event.target.dataset.lessonFilm);
}, true);

page.addEventListener('waiting', event => {
  const film = event.target;
  // Some players stall on the final silent frames when the audio stream finishes first.
  if (film.dataset.lessonFilm && support.narrationFinished(film)) {
    finishFilm(film.dataset.lessonFilm);
  }
}, true);

page.addEventListener('error', event => {
  if (!event.target.dataset.lessonFilm) return;
  page.querySelector('.pea-film-error').hidden = false;
}, true);

linkToLabPaths();
autoDirections.checked = state.autoDirections === true;
autoDirections.addEventListener('change', () => {
  state.autoDirections = autoDirections.checked;
  if (!autoDirections.checked) directionAudio.pause();
  save();
});

page.addEventListener('submit', event => {
  const form = event.target.dataset.form;
  if (!form) return;
  event.preventDefault();
  const values = new FormData(event.target);
  const answer = values.get('pick');
  const film = filmForStage();
  if (film && !hasFinishedFilm(film)) return;
  if (form === 'prediction') {
    state.prediction = answer;
    save();
    const note = page.querySelector('#pea-prediction-note');
    if (answer !== 'look' || !note.hidden) return go(1);
    note.textContent = 'Looking at the yellow seed gives you its phenotype. Both YY and Yy can look yellow. Change your prediction or continue to test which cross can reveal the hidden allele.';
    note.hidden = false;
    note.focus();
    return;
  }
  if (form === 'model') {
    state.modelAttempts++;
    state.modelAnswer = answer;
    state.modelDone = answer === '1';
  }
  if (form === 'tester-lesson') {
    const traced = state.greenTrace ?? 0;
    if (answer !== greenPrompts[traced].key) {
      state.greenTraceAnswer = answer;
      state.traceMisses=(state.traceMisses||0)+1;
    } else {
      state.greenTraceAnswer = null;
      state.traceMisses=0;
      if (traced === 2) state.testerLessonDone = true;
      else state.greenTrace = traced + 1;
      save(); render();
      const next = page.querySelector('#pea-film-question .pea-feedback') ?? page.querySelector('#pea-film-question form legend');
      next?.setAttribute('tabindex','-1');
      next?.focus();
      return;
    }
  }
  if (form === 'yellow-lesson') {
    state.yellowLessonAnswer = answer;
    state.yellowLessonDone = answer === 'no';
    if(!state.yellowLessonDone)state.yellowMisses=(state.yellowMisses||0)+1;
  }
  if (form === 'run') return runTray(values.get('tester'), Number(values.get('count')));
  if (form === 'interpret') {
    state.designAttempts++;
    state.interpretation = answer;
    if (answer === 'both') {
      state.designFeedback = '';
      state.designAudio = null;
      save(); render();
      const evidence = page.querySelector('#pea-seed-evidence-title') ?? page.querySelector('[data-action="write"]');
      evidence?.focus();
      return;
    }
    state.designAudio = answer === 'split' ? 'pattern' : 'tester';
    state.designFeedback = answer === 'split'
      ? 'The predicted split describes a chance for each seed. Look at how the trays vary.'
      : 'YY cannot pass a y allele. Check whether your trays contain any green offspring.';
  }
  if (form === 'writing') {
    const text = String(values.get('draft')).trim();
    if (!state.citation || !text) {
      const note = page.querySelector('.pea-quote');
      note.textContent = !state.citation ? 'Choose and cite a notebook sentence before checking.' : 'Write your explanation before checking.';
      if (!state.citation) openPassage();
      else page.querySelector('#pea-draft').focus();
      return;
    }
    state.reasoning = Number(values.get('reasoning'));
    const row = state.row ?? 0;
    const {yellow,green} = state.test.rows[row];
    state.submission = {text,row,yellow,green,sourceId:sourcePassage.id,sourceVersion:sourcePassage.version,
      sentence:state.citation,quote:sourcePassage.sentences[state.citation-1]};
    state.passageOpen = Boolean(page.querySelector('.pea-source').open);
  }
  if (form === 'exit') {
    state.reports[state.form] = assessment(state.form, state.updatedAssessment).map((_,i)=>Number(values.get('task'+i)));
    state.updatedReports ??= {};
    state.updatedReports[state.form] = Boolean(state.updatedAssessment);
    state.answers = {};
    return go(5);
  }
  if (form === 'practice') {
    state.practice.attempts++;
    state.practice.answer = Number(answer);
    state.practice.result = Number(answer) === drills[state.practice.skill][state.practice.index].key;
  }
  save(); render();
  const response = page.querySelector('#pea-writing-feedback, .pea-feedback[role=status]') ?? page.querySelector('h1');
  response?.setAttribute('tabindex','-1');
  response?.focus();
});

document.addEventListener('click',event=>{
  if (event.target.closest('[data-pea-checkpoint]')) {
    if (page.querySelector('[data-action="eoc"]')) return go(7);
    return support.review('Check your understanding','<p>Run a test cross and check your written explanation to open the two-part EOC checkpoint.</p>');
  }
  const source = event.target.closest('[data-pea-sources]');
  if (source) return support.review('Sources and media',filmCredits);
  const item = event.target.closest('[data-pea-review]');
  if (!item) return;
  const index = Number(item.dataset.peaReview);
  const contents = [
    () => Object.entries(filmLessons).map(([name,film])=>{const revision = 'story1'; return `<details><summary>${escape(film.title)}</summary><video controls playsinline preload="none" poster="${media(name)}.webp?v=${revision}" src="${media(name)}.mp4?v=${revision}"><track kind="captions" srclang="en" label="English" src="${media(name)}.vtt?v=${revision}" default></video><p>${escape(film.text)}</p><p>${escape(film.visual)}</p></details>`;}).join('')+
      '<p>The worked cross uses two known Yy parents. The lab then tests the mystery plant with a green yy tester.</p>'+square(),
    () => Object.values(state.testsByPlan ?? {current:state.test}).filter(plan=>plan?.rows.length).map(plan=>`<h3>${plan.tester} tester · ${plan.count} seeds per tray</h3>${table(plan.rows)}`).join(''),
    () => `<h3>Field notebook</h3><ol>${sourcePassage.sentences.map(line=>`<li>${escape(line)}</li>`).join('')}</ol><h3>Your paragraph</h3><p>${escape(state.draft)}</p>`,
  ];
  support.review(groups[index],contents[index]?.() ?? '');
});

const resetDialog = document.querySelector('#pea-reset-dialog');
document.querySelector('#reset-pea').addEventListener('click', () => {
  resetDialog.returnValue = '';
  resetDialog.showModal();
});
resetDialog.addEventListener('close', event => {
  if (event.target.returnValue === 'reset') {
    const preference = state.autoDirections;
    state = {...initial(), autoDirections:preference, resetAt:Date.now()};
    go(0);
  }
});

if (viewParams.get('review') === 'practice') {
  viewParams.delete('review');
  history.replaceState(null,'',location.pathname+(viewParams.size ? '?'+viewParams : ''));
  const missed = peaFirstMiss(state);
  if (missed) {
    state.stage = 5;
    if (state.practice?.skill !== missed.skill) preparePractice(missed.skill);
  }
}
save(); render(false);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js', {updateViaCache:'none'}).catch(() => {});
