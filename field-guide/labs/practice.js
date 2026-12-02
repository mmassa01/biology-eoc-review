export const practiceLabels = {
  osmosis: 'Water movement', lab: 'Guided lab evidence', citation: 'Cite evidence', design: 'Fair-test design',
};

export function practiceSkill(itemId) {
  if (itemId === 'mechanism' || itemId?.startsWith('readiness-')) return 'osmosis';
  if (['evidence', 'mass-evidence', 'guided-procedure', 'guided-prediction-review'].includes(itemId)) return 'lab';
  if (itemId === 'homeostasis' || itemId?.startsWith('guided-text-evidence') || itemId?.startsWith('citation-reading-')) return 'citation';
  if (['investigation', 'fair-test', 'evidence-limits'].includes(itemId)) return 'design';
  return null;
}

export function hintMarkup(ctx, cue, options = {}) {
  const text = ctx.content.practiceVoice?.[cue];
  if (!text) return '';
  const board = window.BiologyBlackboard;
  const key = board?.cueKey(cue);
  const events = ctx.state?.events?.filter(event => event.hintCue === cue && event.correct === false) ?? [];
  const attempts = options.attempts ?? events.filter(event => event.itemId === events.at(-1)?.itemId).length;
  const help = board?.markup(key,{clue:text,open:attempts>=2,rows:options.rows ?? board.marshRows(ctx.state,key),selected:options.selected}) ?? '';
  return `<div class="practice-hint">
    <p role="status"><strong>Cyto’s hint.</strong> ${ctx.escape(text)}</p>
    <audio data-practice-hint="${cue}" aria-label="Play the Voicebox hint" controls preload="none" src="assets/production/hint-${cue}-voicebox.mp3"></audio>
  </div>${help}`;
}

export function playHint(root, cue) {
  const hint = cue && root.querySelector(`[data-practice-hint="${cue}"]`);
  if (!hint) return;
  root.querySelectorAll('audio, video').forEach(media => { if (media !== hint) media.pause(); });
  hint.play().catch(() => {});
}

export function waterHint(net, answer) {
  if (answer === 'stops') return 'osmosis-stops';
  if (net === 'balanced') return 'osmosis-balance';
  return answer === 'balanced' ? 'osmosis-unequal' : 'osmosis-direction';
}

export function modelGraphic(trial, observed) {
  const [left, right] = trial.levels;
  const coordinates = [[16, 28], [28, 68], [51, 38], [24, 48], [66, 62], [38, 20], [73, 36], [53, 77]];
  const particles = count => coordinates.slice(0, count).map(([x, y]) =>
    `<i class="teach-solute-dot" style="--x:${x}%;--y:${y}%"></i>`).join('');
  const waterDots = [[12,53],[36,84],[64,27],[79,72]].map(([x,y])=>
    `<i class="teach-water-dot" style="--x:${x}%;--y:${y}%"></i>`).join('');
  const water = trial.crossings.map((count, direction) => {
    const origin = direction === 0 ? 42 : 56;
    const destination = direction === 0 ? 56 : 42;
    return Array.from({length: count}, (_, index) => {
      const lane = 28 + index * 10 + direction * 5;
      return `<span class="teach-crossing" style="--origin:${origin}%;--destination:${destination}%;--lane:${lane}%;--delay:${index * 85}ms" aria-hidden="true"></span>`;
    }).join('');
  }).join('');
  const description = `Left has ${left} solute symbols. Right has ${right} solute symbols. Water is present on both sides of the membrane.`;
  return `<figure class="teach-figure">
    <div class="teach-compartments" role="img" aria-label="${description}">
      <div class="teach-compartment"><strong>Left · ${left} solute</strong>${particles(left)}${waterDots}</div>
      <div class="teach-membrane" aria-hidden="true"></div>
      <div class="teach-compartment"><strong>Right · ${right} solute</strong>${particles(right)}${waterDots}</div>
      ${observed ? water : ''}
    </div>
    <figcaption><span class="teach-key teach-key-water">Water</span><span class="teach-key teach-key-solute">Dissolved solute</span><span class="teach-key teach-key-wall">Membrane</span></figcaption>
  </figure>`;
}

const waterExamples = [[6, 6], [4, 7], [7, 2], [3, 3], [2, 5], [6, 4]];

const labExamples = [
  {
    cue: 'lab-gain', rows: [['P', '6.20', '5.88'], ['Q', '6.20', '6.43']],
    prompt: 'Which observation supports net water loss?',
    choices: [['p', 'P finished lighter than it started.'], ['q', 'Q finished heavier than it started.'], ['start', 'Both pieces started at the same mass.']],
    key: 'p', hint: answer => answer === 'start' ? 'lab-baseline' : 'lab-gain',
    worked: 'P dropped from 6.20 g to 5.88 g. The decrease is consistent with net water loss.',
  },
  {
    cue: 'lab-baseline', rows: [['R', '4.80', '5.12'], ['S', '4.80', '4.56']],
    prompt: 'Which pair of readings is evidence that a piece lost mass?',
    choices: [['start', 'R and S each started at 4.80 g.'], ['r', 'R changed from 4.80 g to 5.12 g.'], ['s', 'S changed from 4.80 g to 4.56 g.']],
    key: 's', hint: answer => answer === 'start' ? 'lab-baseline' : 'lab-gain',
    worked: 'Only S has a final reading below its starting reading.',
  },
  {
    cue: 'lab-sample', prompt: 'The notebook asks for the starting mass of the piece labeled M. The tray holds pieces M and N, and the empty scale has been zeroed.',
    choices: [['n', 'Put N on the pan and log its reading under M.'], ['m', 'Put M on the pan and record the reading under M.'], ['record', 'Record the empty-pan reading under M.']],
    key: 'm', hint: answer => answer === 'n' ? 'lab-sample' : 'lab-order',
    worked: 'Match the piece on the pan to the letter in the notebook before you record its mass.',
  },
  {
    cue: 'lab-order', prompt: 'You are about to record a starting mass. The empty pan displays 0.07 g. The tissue is still on the tray.',
    choices: [['weigh', 'Put the tissue on the pan and record the reading now.'], ['record', 'Record 0.07 g as the tissue’s mass.'], ['zero', 'Zero the empty pan, then put the tissue on it.']],
    key: 'zero', hint: () => 'lab-order',
    worked: 'Zero the empty pan before weighing so the reading reflects the tissue alone.',
  },
  {
    cue: 'lab-gain', rows: [['T', '5.30', '5.52'], ['U', '5.30', '5.04']],
    prompt: 'Which piece provides evidence of net water loss?',
    choices: [['t', 'T, because its mass rose.'], ['u', 'U, because its mass fell.'], ['start', 'Both, because their starting masses match.']],
    key: 'u', hint: answer => answer === 'start' ? 'lab-baseline' : 'lab-gain',
    worked: 'U finished at 5.04 g, below its 5.30 g starting mass.',
  },
  {
    cue: 'lab-baseline', rows: [['V', '4.40', '4.18'], ['W', '4.40', '4.65']],
    prompt: 'Which comparison shows that a piece finished lighter?',
    choices: [['v', 'V changed from 4.40 g to 4.18 g.'], ['start', 'V and W both started at 4.40 g.'], ['w', 'W changed from 4.40 g to 4.65 g.']],
    key: 'v', hint: answer => answer === 'start' ? 'lab-baseline' : 'lab-gain',
    worked: 'V lost 0.22 g. Comparing both readings shows the direction of change.',
  },
];

const designExamples = [
  ['design-time', 'Three cups contain 0%, 1.5%, and 2.5% salt. Cup A soaks for 20 minutes. Cups B and C soak for 30. The pieces are matched.',
    'Use the same 30-minute soak for all three cups.', 'Make all of the salt concentrations the same.', 'Keep the different soak times and average the readings.'],
  ['design-duration', 'All three cups soak for 40 minutes. Their salt concentrations differ and their pieces are matched. This simulation reports mass change at 30 minutes.',
    'Use a 30-minute soak for all three cups.', 'Leave them at 40 minutes and estimate final masses.', 'Keep two cups at 40 minutes and set one to 30.'],
  ['design-tissue', 'The middle cup holds thicker pieces from a different leaf. Every cup has a different salt concentration and the same soak time.',
    'Use comparable pieces of the same tissue type in all cups.', 'Change the soak time for the thicker pieces.', 'Weigh more of the thicker pieces.'],
  ['design-reference', 'The cups contain 0.5%, 1.5%, and 2.5% salt. You want a fresh-water comparison.',
    'Change one cup to 0% salt and keep the other two distinct.', 'Make two cups 1.5% salt.', 'Keep all the concentrations and use the saltiest as fresh water.'],
  ['design-concentration', 'The cups contain 0%, 1%, and 1% salt. You want three distinct concentrations and a fresh-water reference.',
    'Change one of the 1% cups to 2%.', 'Change the 0% cup to 1%.', 'Keep the two 1% cups and change their soak times.'],
  ['design-question', 'You can vary salt concentration, control the soak, and measure the mass of matched tissue pieces.',
    'Ask how salt concentration affects percent mass change.', 'Ask what caused every plant in the marsh to wilt.', 'Ask which leaf species is most common in the marsh.'],
  ['design-variable', 'You want to test the effect of salt concentration. You can adjust both salt and soak time.',
    'Vary salt concentration and hold the soak time constant.', 'Vary salt concentration and soak time together.', 'Vary soak time and use the same salt concentration.'],
  ['design-measure', 'The team wants to compare how tissue mass changes at several salt concentrations.',
    'Record each piece’s mass before and after the soak.', 'Record only each piece’s final mass.', 'Record only whether each piece looks wilted.'],
  ['design-claim', 'In a simulated test, all three fresh-water pieces gained mass and all three pieces in the saltier cup lost mass.',
    'The pattern supports a salt-related explanation under these test conditions.', 'Salt must have caused every wilted blade in the marsh.', 'These readings directly show the pressure inside each cell.'],
  ['design-replicates', 'Three pieces in the 3% cup changed by −6%, −7%, and −8%. The matched 0% pieces all gained mass.',
    'The different readings still show a consistent direction of change within the 3% group.', 'The three readings must match exactly before they show a pattern.', 'Use only the piece that lost the most mass.'],
  ['design-time', 'Cups A, B, and C contain 0%, 0.5%, and 1% salt. Cup C is set to 40 minutes and the others to 30.',
    'Set Cup C to 30 minutes and keep the salt concentrations different.', 'Use zero salt in Cup C and keep its 40-minute soak.', 'Compare the cups as they are and attribute any change to salt.'],
  ['design-tissue', 'Three cups have different salt concentrations and equal soak times. The pieces in one cup all started larger.',
    'Select pieces of comparable starting size for all three cups.', 'Soak the larger pieces for longer.', 'Use more pieces in the cup with larger tissue.'],
];

export function nextExample(skill, previous, cue) {
  if (skill === 'citation') return previous === undefined ? Number(cue === 'cite-citation-uptake' || cue === 'cite-limits') : (previous + 1) % 2;
  const examples = {osmosis: waterExamples, lab: labExamples, design: designExamples}[skill];
  const ordered = Array.from({length: examples.length}, (_, index) => ((previous ?? -1) + index + 1) % examples.length)
    .filter(index => index !== previous);
  const targeted = ordered.find(index => {
    if (skill === 'design') return designExamples[index][0] === cue;
    if (skill === 'lab') return labExamples[index].cue === cue;
    if (!cue) return false;
    const [left, right] = waterExamples[index];
    const wantBalance = cue === 'osmosis-balance' || cue === 'osmosis-stops';
    return (left === right) === wantBalance;
  });
  return targeted ?? ordered[0];
}

function exampleFor({skill, index}) {
  if (skill === 'lab') return labExamples[index];
  if (skill === 'osmosis') {
    const [left, right] = waterExamples[index];
    const key = left === right ? 'balanced' : left > right ? 'left' : 'right';
    return {
      prompt: 'Both sides start with the same volume. Water can cross the membrane. The dissolved solute stays on its side. What happens at first?',
      values: [left, right],
      crossings: key === 'balanced' ? [3, 3] : key === 'right' ? [5, 2] : [2, 5],
      key,
      choices: [['left', 'Net movement left'], ['right', 'Net movement right'], ['balanced', 'Water crosses both ways at equal rates'], ['stops', 'Water stops crossing']],
      hint: answer => waterHint(key, answer),
      worked: key === 'balanced'
        ? 'With equal concentrations, water still crosses. The two rates match, so there is no net movement.'
        : `Water crosses both ways. More crosses toward the ${key} side because it has the higher solute concentration under these starting conditions.`,
    };
  }
  const [cue, prompt, correct, ...wrong] = designExamples[index];
  const key = index % 3;
  wrong.splice(key, 0, correct);
  return {prompt, key: String(key), choices: wrong.map((choice, index) => [String(index), choice]),
    hint: () => cue, worked: correct};
}

export function recordPractice(ctx, session, answer, correct, hint, diagnostics) {
  session.answer = answer;
  session.attempts = (session.attempts ?? 0) + 1;
  session.correct = correct;
  session.hint = hint;
  const outcome = correct ? (session.attempts === 1 && !session.citationSupport ? 'independent' : 'coached') : 'revisit';
  const record = ctx.record({phase: session.from, itemId: `recheck-${session.skill}`, example: session.index,
    attempt: session.attempts, response: answer, correct, hintCue: hint, diagnostics,
    ...(session.citationSupport ? {citationSupport: true} : {})});
  ctx.state.skillPractice.evidence[session.skill] = {
    outcome, example: session.index, attempts: session.attempts, sequence: record.sequence,
  };
  ctx.save();
}

export function renderSkillPractice(ctx, session, next, finish) {
  const example = exampleFor(session);
  const {skill, attempts = 0, correct, hint} = session;
  const waterModel = example.values ? modelGraphic({levels: example.values, crossings: example.crossings}, attempts > 0) : '';
  const counts = example.crossings && attempts > 0 ? `<dl class="practice-compartments" aria-label="Crossings during one model interval">
    <div><dt>Left to right</dt><dd>${example.crossings[0]}</dd></div>
    <div><dt>Right to left</dt><dd>${example.crossings[1]}</dd></div></dl>` : '';
  const table = example.rows ? `<table class="practice-mass-table"><caption>Mass before and after soaking</caption>
    <thead><tr><th scope="col">Piece</th><th scope="col">Before (g)</th><th scope="col">After (g)</th></tr></thead>
    <tbody>${example.rows.map(([label, before, after]) =>
      `<tr><th scope="row">${label}</th><td>${before}</td><td>${after}</td></tr>`).join('')}</tbody></table>` : '';
  ctx.root.innerHTML = `<section class="report-card skill-practice">
    <h1>Practice ${practiceLabels[skill].toLowerCase()}</h1>
    <p>${example.prompt}</p>
    ${waterModel}${counts}${table}
    ${hint ? hintMarkup(ctx, hint,{attempts,rows:example.rows?.map(([label,before,after])=>[label,before+' g to '+after+' g']) ?? []}) : ''}
    ${attempts >= 2 && !correct ? `<p><strong>Worked example.</strong> ${example.worked}</p>` : ''}
    ${correct ? `<p role="status"><strong>${attempts === 1 ? 'Correct on a fresh example.' : 'Correct after a hint.'}</strong> ${example.worked}</p>` :
      `<form><fieldset><legend>${skill === 'osmosis' ? 'Choose a prediction' : 'Choose the best response'}</legend>
        ${example.choices.map(([value, label]) => `<label><input type="radio" name="answer" value="${value}"${session.answer === value ? ' checked' : ''} required> ${label}</label>`).join('')}
      </fieldset><button class="primary" type="submit">Check my answer</button></form>`}
    <div class="report-actions">
      ${attempts ? '<button type="button" data-next-example>Try another fresh example</button>' : ''}
      <button type="button" data-finish-practice>Return to ${session.from === 'report' ? 'lab report' : 'the lesson'}</button>
    </div>
  </section>`;
  const form = ctx.root.querySelector('form');
  if (form) form.onsubmit = event => {
    event.preventDefault();
    const answer = new FormData(form).get('answer');
    if (answer === null) return;
    const correct = answer === example.key;
    recordPractice(ctx, session, answer, correct, correct ? null : example.hint(answer));
    ctx.root.querySelector('audio')?.pause();
    renderSkillPractice(ctx, session, next, finish);
    ctx.root.focus();
    playHint(ctx.root, session.hint);
  };
  ctx.root.querySelector('[data-next-example]')?.addEventListener('click', next);
  ctx.root.querySelector('[data-finish-practice]').onclick = finish;
}
