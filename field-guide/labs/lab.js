import { hintMarkup, playHint } from './practice.js?v=blackboards1';

const specimens = [
  { key: 'fresh', label: 'A · Fresh', salt: 0, after: 5.4 },
  { key: 'salt', label: 'B · Saltier', salt: 3, after: 4.55 },
];

const formatMass = value => value.toFixed(2) + ' g';
const percentChange = (before, after) => (after - before) / before * 100;
const formatPercent = value => (value > 0.05 ? '+' : '') + (Math.abs(value) < 0.05 ? 0 : value).toFixed(1) + '%';
const button = (label, action, extra = '') => `<button type="button" data-lab="${action}" ${extra}>${label}</button>`;
const question = (legend, name, options, selected) => `
  <fieldset class="lab-field"><legend>${legend}</legend>
    ${options.map(([value, label]) => `<label><input type="radio" name="${name}" value="${value}" ${selected === value ? 'checked' : ''}> ${label}</label>`).join('')}
  </fieldset>`;

function update(ctx, render, action, focusTarget) {
  ctx.save();
  render(ctx);
  const same = [...ctx.root.querySelectorAll('[data-lab]')].find(el => el.dataset.lab === action);
  const next = ctx.root.querySelector('[data-lab-next]');
  const target = focusTarget ? ctx.root.querySelector(focusTarget) : null;
  const fallback = action?.startsWith('sample-') ? next || same : same || next;
  (target || fallback || ctx.root.querySelector('h2'))?.focus();
}

function labState(ctx) {
  ctx.state.lab ??= {};
  return ctx.state.lab;
}

function labFootage(ctx, id) {
  if (!id) return '';
  const player = ctx.media(id);
  if (!player) return '';
  return `<section class="lab-stage-footage" data-lab-footage="${id}" aria-label="Video for this lab step">
    ${player}
  </section>`;
}

function restoreLabFootage(root, previous) {
  if (!previous) return;
  const current = root.querySelector('[data-lab-footage]');
  const player = previous.querySelector('video');
  if (current?.dataset.labFootage !== previous.dataset.labFootage) {
    player?.pause();
    return;
  }
  const restorePlayback = player && !player.paused;
  current.replaceWith(previous);
  if (restorePlayback) player.play().catch(() => {});
}

const guidedSteps = [
  ['Zero the empty pan', 'A zeroed balance measures the sample alone. Press Zero with the pan empty.', 'Zero balance', 'zero'],
  ['Select sample A', 'Start with the matched tissue for fresh water. Select A, or drag it straight to the pan.', '', ''],
  ['Place A on the pan', 'The scale displays grams. Place the selected sample on the pan.', 'Place on scale', 'place'],
  ['Record A before soaking', 'Copy the stable reading into the notebook by pressing Record mass.', 'Record mass', 'record'],
  ['Select sample B', 'A second matched sample gives us a comparison. Select B, or drag it straight to the pan.', '', ''],
  ['Place B on the pan', 'Place the saltier-treatment sample on the pan.', 'Place on scale', 'place'],
  ['Record B before soaking', 'Record the baseline for B.', 'Record mass', 'record'],
  ['Predict what B will do', 'A saltier solution surrounds B. What will happen to its mass in this model?', '', ''],
  ['Soak both samples', 'Put A into fresh water and B into the saltier solution. Keep duration, temperature, solution volume and tissue conditions the same.', 'Place samples in cups', 'soak'],
  ['Advance the soak timer', 'Use time-lapse. Both treatments advance together.', 'Advance 10 virtual minutes', 'advance'],
  ['Blot both samples gently', 'Remove surface solution. Use the same blotting procedure for A and B, so drops on the outside do not inflate a reading.', 'Blot both samples', 'blot'],
  ['Select sample A again', 'Select A to measure its final mass, or drag it to the pan.', '', ''],
  ['Place A on the pan', 'Measure A after fresh-water soaking and blotting.', 'Place on scale', 'place'],
  ['Record A after soaking', 'Save the after-soak mass for A.', 'Record mass', 'record'],
  ['Select sample B again', 'Select B to measure its final mass, or drag it to the pan.', '', ''],
  ['Place B on the pan', 'Measure B after saltier-water soaking and blotting.', 'Place on scale', 'place'],
  ['Record B after soaking', 'Save the after-soak mass for B.', 'Record mass', 'record'],
];

function nextSample(step) {
  if ([1, 2, 11, 12].includes(step)) return 'fresh';
  if ([4, 5, 14, 15].includes(step)) return 'salt';
  return null;
}

function renderGuidedPreview(ctx, g) {
  ctx.root.innerHTML = `<section class="lab-section">
    <header><p class="lab-kicker">Guided investigation</p><h2 tabindex="-1">Preview the two-cup lab</h2>
      <p>You’ll compare matched tissue in two solutions. Cup A holds fresh water (0% salt). Cup B holds saltier water (3% salt).</p>
    </header>
    <div class="lab-preview-layout">
      <section class="lab-panel" aria-labelledby="lab-preview-route">
        <h3 id="lab-preview-route">What you’ll do</h3>
        <ol class="lab-preview-steps">
          <li><strong>Weigh before soaking.</strong> Zero the balance and record the starting mass of each labeled piece. Predict what will happen to B.</li>
          <li><strong>Soak for the same time.</strong> Put A in fresh water and B in saltier water. Give both 30 virtual minutes.</li>
          <li><strong>Blot gently.</strong> Remove surface drops the same way for both pieces.</li>
          <li><strong>Reweigh and compare.</strong> Record each piece’s final mass. Compare it with that same piece’s starting mass.</li>
        </ol>
      </section>
      <div class="lab-preview-film">
        ${labFootage(ctx, 'flow-two-cup')}
        <p class="lab-note">Watch the students handle both samples the same way. In the virtual lab, give both pieces 30 simulated minutes in their assigned solution.</p>
      </div>
    </div>
    <div class="lab-actions">${button('Start guided lab', 'guided-start', 'data-lab-next')}</div>
  </section>`;
  ctx.root.querySelector('[data-lab="guided-start"]').addEventListener('click', () => {
    g.previewSeen = true;
    update(ctx, renderGuided, null, 'h2');
  });
}

function scaleReading(g) {
  if (g.evidenceDone) return formatMass(specimens[g.selectedView].after);
  if (!g.zeroed) return '0.08 g';
  if (!g.pan) return '0.00 g';
  const specimen = specimens.find(s => s.key === g.pan);
  return formatMass(g.step > 10 ? specimen.after : 5);
}

function canRepeatWeighing(g) {
  return g.step >= 11 && g.step <= 16 && g.zeroed && g.clock === 30
    && specimens.every(s => Number.isFinite(g.rows[s.key]?.before));
}

function recordGuidedMass(g, specimen, final) {
  g.rows[specimen.key] ??= {};
  g.rows[specimen.key][final ? 'after' : 'before'] = final ? specimen.after : 5;
}

const fieldPredictionLabels = { loss: 'lose mass', gain: 'gain mass', unchanged: 'stay at the same mass' };
const fieldPredictionLabel = prediction => Object.hasOwn(fieldPredictionLabels, prediction) ? fieldPredictionLabels[prediction] : null;

function predictionReview(fieldPrediction, samplePrediction, g) {
  const firstPrediction = fieldPredictionLabel(fieldPrediction);
  const readings = g.rows.salt;
  if (!firstPrediction || !Number.isFinite(readings?.before) || !Number.isFinite(readings?.after)) return '';
  const agrees = fieldPrediction === 'loss';
  const updated = { down: 'lose mass', up: 'gain mass', same: 'stay at the same mass' }[samplePrediction];
  return `<aside class="lab-panel lab-prediction-review">
    <h3>Revisit your marsh prediction</h3>
    <p>In the field briefing, you predicted the tissue would ${firstPrediction}.
      ${updated && updated !== firstPrediction ? `At the bench, you predicted B would ${updated}.` : ''}
      B went from ${formatMass(readings.before)} to ${formatMass(readings.after)} in the saltier solution. That ${agrees ? 'supports your first prediction' : 'gives you a reason to revise your first prediction'} for this experiment.</p>
    <p>Look back at your prediction. Which reading from the scale best supports your conclusion?</p>
    <details><summary>Listen to the reflection question</summary>
      <audio controls preload="none" aria-label="Field prediction reflection question" src="assets/production/field-prediction-review-voicebox.mp3"></audio>
    </details>
  </aside>`;
}

function bench(g) {
  const next = nextSample(g.step);
  const choosing = [1, 4, 11, 14].includes(g.step);
  const onPan = g.pan || (g.evidenceDone ? specimens[g.selectedView].key : null);
  return `<div class="lab-bench ${[9, 10].includes(g.step) ? 'lab-bench-soaking' : ''}">
    <div class="lab-samples" aria-label="Tissue tray">
      ${specimens.map(s => `<button type="button" data-lab="sample-${s.key}" draggable="${s.key === next}" aria-pressed="${g.selected === s.key}" ${choosing && s.key === next ? 'data-lab-next' : ''}>
        <img src="assets/reference/plant-tissue-reference.webp" alt="" draggable="false"><span>${s.label}</span>
      </button>`).join('')}
    </div>
    <div class="lab-balance" data-pan>
      <img src="assets/reference/balance-reference.webp" alt="" draggable="false">
      ${onPan ? '<img class="lab-pan-specimen" src="assets/reference/plant-tissue-reference.webp" alt="" draggable="false">' : ''}
      <span class="lab-pan-label">${onPan ? specimens.find(s => s.key === onPan).label + ' on pan' : 'Empty pan'}</span>
      <output id="guided-reading" aria-live="polite" aria-label="Balance reading">${scaleReading(g)}</output>
    </div>
    <div class="lab-cups" aria-label="Solutions">
      <span class="lab-cup"><i aria-hidden="true"></i>A · 0% salt${[9, 10].includes(g.step) ? '<small>Sample soaking</small>' : ''}</span>
      <span class="lab-cup lab-cup-salt"><i aria-hidden="true"></i>B · 3% salt${[9, 10].includes(g.step) ? '<small>Sample soaking</small>' : ''}</span>
    </div>
  </div>`;
}

function notebook(g) {
  return `<div class="lab-panel"><h3>Measurement notebook</h3>
    <div class="lab-table-wrap"><table><thead><tr><th scope="col">Sample</th><th scope="col">Before</th><th scope="col">After</th><th scope="col">Change</th></tr></thead>
    <tbody>${specimens.map(s => {
      const data = g.rows[s.key] || {};
      return `<tr><th scope="row">${s.label}</th><td>${data.before ? formatMass(data.before) : 'Pending'}</td><td>${data.after ? formatMass(data.after) : 'Pending'}</td><td>${data.after ? formatPercent(percentChange(data.before, data.after)) : 'Pending'}</td></tr>`;
    }).join('')}</tbody></table></div>
    ${g.step >= 17 ? '<p class="lab-note">Percent change = (after − before) ÷ before × 100. Mass change is indirect evidence of water movement.</p>' : ''}
  </div>`;
}

function tutorBranch(ctx, id) {
  return ctx.content.tutor?.branches?.find(b => b.id === id) || {};
}

function guidedEvidence(ctx, g) {
  const tutor = tutorBranch(ctx, 'mass_evidence');
  const choices = [['loss', 'B went from 5.00 g to 4.55 g. Water moved out overall.'], ['gain', 'A went from 5.00 g to 5.40 g. Water moved out overall.'], ['same', 'Both started at 5.00 g. This alone shows water moved out of B.']];
  const freshChoices = [['loss', 'Sample X lost 0.30 g.'], ['gain', 'Sample Y lost 0.15 g.']];
  return `<div class="lab-panel" id="guided-evidence-feedback" tabindex="-1">
    <h3>Which measurement supports water loss?</h3>
    ${g.predictionCue ? '<p>Your result for B was a decrease from 5.00 g to 4.55 g. Compare that with your prediction.</p>' : ''}
    ${g.evidenceDone ? (g.finishedOnFresh
      ? '<p role="status">In the practice data, X fell from 6.00 g to 5.70 g. Y gained mass.</p>'
      : '<p role="status">B finished 0.45 g lighter, a 9.0% decrease. That supports net water loss in this model.</p>') : `
      ${question(g.evidenceWorked ? 'Fresh practice: X changed from 6.00 g to 5.70 g; Y changed from 6.00 g to 6.15 g.' : 'Choose evidence and a direction of net movement.', 'lab-evidence', g.evidenceWorked ? freshChoices : choices, g.evidenceAnswer)}
      <div class="lab-actions">${button('Check evidence', 'evidence', 'data-lab-next')}${button('Give me a hint', 'evidence-hint')}${button('Show me a worked example', 'evidence-worked')}</div>
      <p role="status">${ctx.escape(g.evidenceFeedback || (g.evidenceWorked ? tutor.worked : ''))}</p>
    `}
    ${g.evidenceResult ? `<p role="status">${g.evidenceResult}</p>` : ''}
    ${hintMarkup(ctx, g.evidenceCue ?? (!g.evidenceDone ? g.predictionCue : null))}
    ${g.evidenceCue || g.predictionCue || g.evidenceDone ? button('Try a fresh lab example', 'guided-fresh') : ''}
  </div>`;
}

function cellView(change) {
  if (change === null) return '<p>A cell-state illustration is available when the preset has an outcome.</p>';
  const condition = change < -0.05 ? 'loss' : change > 0.05 ? 'gain' : 'balance';
  const summary = {
    loss: 'Net water loss can shrink the central vacuole and lower turgor. The wall keeps its outline as the membrane and contents may pull inward.',
    gain: 'Net water entry can enlarge the central vacuole and increase turgor, helping the tissue maintain support.',
    balance: 'At similar measured mass, the simplified model shows little net change. Water can still move in both directions.',
  }[condition];
  return `<div class="lab-cell-wrap"><div class="lab-cell lab-cell-${condition}" aria-hidden="true"><div><span>Vacuole</span></div></div><p class="lab-note">Outer outline · Cell wall<br>Inner outline · Cell membrane</p></div>
    <p>${summary}</p><p class="lab-note">This cell view explains a possible mechanism. The scale measures whole tissue mass.</p>`;
}

function linkedViews(rows, selected) {
  const row = rows[selected];
  return `<div class="lab-linked lab-panel">
    <div><h3>Compare percent mass change</h3><p class="lab-note">Select a treatment to link the bench reading and cell model.</p>
    <div class="lab-chart" aria-label="Graph of percent mass change">
      ${rows.map((r, i) => {
        const width = r.mean === null ? 0 : Math.min(47, Math.abs(r.mean) * 5);
        const position = r.mean < 0 ? 50 - width : 50;
        return `<button type="button" data-lab="view-${i}" aria-pressed="${selected === i}"><span>${r.salt}% salt</span><span class="lab-plot" aria-hidden="true"><i class="${r.mean < 0 ? 'loss' : 'gain'}" style="left:${position}%;width:${width}%"></i></span><strong>${r.mean === null ? 'Unavailable' : formatPercent(r.mean)}</strong></button>`;
      }).join('')}
    </div><div class="lab-chart-axis" aria-hidden="true"><span>Mass loss</span><span>0</span><span>Mass gain</span></div></div>
    <div aria-live="polite"><h3>${row.salt}% salt · Bench reading</h3>
    <div class="lab-result-balance"><img src="assets/reference/balance-reference.webp" alt=""><div><small>${row.samples.length > 1 ? 'Sample 1 · After' : 'After soaking'}</small><output>${row.samples.length ? formatMass(row.samples[0].after) : 'Unavailable'}</output></div></div>
    <p class="lab-note">${row.samples.length ? row.samples.map(s => `${formatMass(s.before)} to ${formatMass(s.after)}`).join(' · ') : 'No reading for this duration.'}</p>
    ${cellView(row.mean)}</div>
  </div>`;
}

export function renderGuided(ctx) {
  const data = labState(ctx);
  data.guided ??= { step: 0, rows: {}, clock: 0, selectedView: 1 };
  const g = data.guided;
  if (g.step === 0 && !g.previewSeen) return renderGuidedPreview(ctx, g);
  const previousFootage = ctx.root.querySelector('[data-lab-footage]');
  const stage = guidedSteps[g.step];
  const heading = stage?.[0] || 'Explain the measurement';
  const tutor = tutorBranch(ctx, 'mass_evidence');
  const guidedRows = specimens.map(s => ({ salt: s.salt, samples: [{ before: 5, after: s.after }], mean: percentChange(5, s.after) }));
  const briefingChoice = fieldPredictionLabel(ctx.state.fieldPrediction);
  const stepMedia = g.step <= 6 ? 'flow-zero'
    : g.step === 7 ? null : g.step < 10 ? 'flow-two-cup' : g.step === 10 ? 'flow-blot' : g.step <= 16 ? 'flow-reweigh' : 'flow-notebook';
  ctx.root.innerHTML = `<section class="lab-section">
    <header><p class="lab-kicker">Guided investigation</p><h2 tabindex="-1">${heading}</h2>
      <p>${stage?.[1] || 'Use the measurements to explain what happened to the tissue.'}</p>
    </header>
    <details class="lab-panel"><summary>Review the procedure</summary>
      <p>Zero the balance with the pan empty. Weigh A and B, then record each starting mass in the notebook. Soak both pieces for the same time. Gently blot each piece the same way, then reweigh and compare its mass before and after soaking.</p>
    </details>
    <div class="lab-grid" id="guided-bench" tabindex="-1">${bench(g)}${notebook(g)}</div>
    ${!g.evidenceDone && [4, 7, 14, 17].includes(g.step) ? '<p class="lab-note" role="status">Reading saved in your notebook. The pan is empty because the tissue was taken off the balance.</p>' : ''}
    ${[9, 10].includes(g.step) ? `<p class="lab-timer" aria-live="polite">Time-lapse · ${g.clock} of 30 virtual minutes elapsed</p><progress aria-label="Virtual soak time" value="${g.clock}" max="30"></progress>` : ''}
    ${g.step === 7 ? `<div class="lab-panel">
      ${briefingChoice ? `<p>In the field briefing, you predicted the tissue would ${briefingChoice}. Choose a prediction for B before you see the results.</p>` : ''}
      ${question('Predict sample B’s change in mass.', 'lab-prediction', [['down', 'Lose mass'], ['up', 'Gain mass'], ['same', 'Stay the same']], g.prediction)} ${button('Save prediction', 'predict', 'data-lab-next')}</div>` : ''}
    ${stage?.[2] ? `<div class="lab-actions">${button(stage[2], stage[3], stage[3] === 'record' ? 'data-lab-next aria-describedby="guided-reading"' : 'data-lab-next')}</div>` : ''}
    ${canRepeatWeighing(g) ? `<div class="lab-procedure-option">
      <p id="guided-repeat-description">You zeroed the balance, recorded starting masses, and blotted both samples. Keep using the bench controls or apply the same weighing and recording steps to the remaining samples in one move.</p>
      ${button('Reweigh and record remaining samples', 'repeat-weighing', 'aria-describedby="guided-repeat-description"')}
    </div>` : ''}
    ${g.step >= 17 ? `${guidedEvidence(ctx, g)}${g.evidenceDone ? `
      ${predictionReview(ctx.state.fieldPrediction, g.prediction, g)}
      ${!g.evidenceCue ? `<section class="lab-panel" aria-labelledby="marsh-evidence-return-heading">
        <h3 id="marsh-evidence-return-heading">From the scale back to the marsh</h3>
        <p>Follow the result for sample B from the balance to the microscope and back to the blade you saw at the creek.</p>
        ${ctx.media('05-evidence-recap')}
        <details><summary>Read the evidence connection</summary>
          <ol>
            <li>Sample B started at 5.00 g and ended at 4.55 g in the simulated 3% salt solution. The decrease supports net water loss.</li>
            <li>The onion cell time-lapse shows a possible mechanism. When more water leaves than enters, the cell contents can shrink and turgor, the pressure inside a cell, can fall.</li>
            <li>Lower turgor means less support for the marsh grass blade. This could explain why the blade drooped with water around its roots.</li>
          </ol>
        </details>
      </section>` : ''}
      ${linkedViews(guidedRows, g.selectedView)}
      <div class="lab-actions">${button('Design a test', 'design', 'data-lab-next')}</div>
    ` : ''}` : ''}
    ${labFootage(ctx, stepMedia)}
    <p class="lab-note">Illustrative simulated measurements · Matched tissue and 30 minutes of virtual soak time</p>
    <div id="guided-bench-feedback" tabindex="-1">
      <p role="status" class="lab-status">${ctx.escape(g.notice || '')}</p>
      ${g.procedureCue ? `${hintMarkup(ctx, g.procedureCue)}${button('Try a fresh bench example', 'guided-fresh-procedure')}` : ''}
    </div>
  </section>`;
  restoreLabFootage(ctx.root, previousFootage);

  function act(action) {
    if (action === 'guided-fresh-procedure') return ctx.openPractice('lab', g.procedureCue);
    if (action === 'guided-fresh') return ctx.openPractice('lab', g.evidenceCue ?? g.predictionCue);
    const previousStep = g.step;
    const previousProcedure = g.procedureCue;
    let spoken;
    g.notice = '';
    g.procedureCue = null;
    if (action.startsWith('sample-')) {
      const sample = action.slice(7);
      if (sample !== nextSample(g.step)) {
        const expected = nextSample(g.step);
        g.notice = expected ? `This step uses sample ${expected === 'fresh' ? 'A' : 'B'}.` : 'Follow the current weighing or soaking step first.';
        spoken = g.procedureCue = expected ? 'lab-sample' : 'lab-order';
        ctx.record({phase: 'guided', itemId: 'guided-procedure', response: action, step: g.step, correct: false, hintCue: spoken});
      } else {
        g.selected = sample;
        if ([1, 4, 11, 14].includes(g.step)) g.step++;
      }
    } else if (action === 'zero' && g.step === 0) {
      g.zeroed = true;
      g.step++;
    } else if (action === 'place' && g.selected === nextSample(g.step)) {
      g.pan = g.selected;
      g.step++;
    } else if (action === 'record' && g.pan) {
      const specimen = specimens.find(s => s.key === g.pan);
      recordGuidedMass(g, specimen, g.step > 10);
      g.pan = g.selected = null;
      g.step++;
    } else if (action === 'repeat-weighing' && canRepeatWeighing(g)) {
      const remaining = specimens.filter(s => !Number.isFinite(g.rows[s.key].after));
      for (const specimen of remaining) recordGuidedMass(g, specimen, true);
      g.pan = g.selected = null;
      g.step = 17;
      ctx.record({ phase: 'guided', itemId: 'guided-procedure-repeat', answer: remaining.map(s => s.key) });
    } else if (action === 'predict') {
      const answer = ctx.root.querySelector('[name="lab-prediction"]:checked')?.value;
      if (!answer) {
        g.notice = 'Choose a prediction before continuing.';
      } else if (answer !== 'down' && g.predictionFeedback !== answer) {
        g.predictionFeedback = answer;
        g.notice = 'Think about where water may move when the solution outside is saltier. This could lower the sample’s mass. Change your prediction, or select Save prediction again to test it.';
      } else {
        g.prediction = answer;
        g.step++;
        ctx.record({ phase: 'guided', itemId: 'mass-prediction', answer, attempt: 1 });
      }
    } else if (action === 'soak' || action === 'blot') {
      g.step++;
    } else if (action === 'advance') {
      g.clock += 10;
      if (g.clock === 30) g.step++;
    } else if (action === 'evidence-hint' || action === 'evidence-worked') {
      g.evidenceHints = Math.max(g.evidenceHints || 0, action === 'evidence-worked' ? 2 : 1);
      g.evidenceWorked = action === 'evidence-worked' || g.evidenceWorked;
      g.evidenceFeedback = g.evidenceWorked ? tutor.worked : tutor.hint;
      g.evidenceCue = spoken = 'lab-baseline';
      g.evidenceAnswer = null;
      ctx.record({ phase: 'guided', itemId: 'mass-evidence', hintLevel: g.evidenceHints, workedExample: !!g.evidenceWorked });
    } else if (action === 'evidence' && !g.evidenceDone) {
      const answer = ctx.root.querySelector('[name="lab-evidence"]:checked')?.value;
      if (!answer) {
        g.notice = 'Choose evidence before checking your response.';
      } else {
        g.evidenceAttempt = (g.evidenceAttempt || 0) + 1;
        const correct = answer === 'loss';
        const wasWorked = !!g.evidenceWorked;
        g.evidenceAnswer = answer;
        g.evidenceDone = correct || (wasWorked && g.evidenceAttempt >= 3);
        g.evidenceResult = correct ? (wasWorked ? 'Correct. Sample X lost mass.' : 'Correct. Sample B lost mass.') : g.evidenceDone ? 'Needs review. Try a fresh lab example.' : 'Not quite. Try again with the starting and ending readings.';
        if (g.evidenceDone) g.finishedOnFresh = wasWorked;
        g.evidenceCue = correct ? null : answer === 'gain' ? 'lab-gain' : 'lab-baseline';
        spoken = g.evidenceCue;
        if (!correct) {
          g.evidenceFeedback = answer === 'gain' ? 'That sample gained mass. Look for an after reading below the before reading.' : 'Starting values give a baseline. Compare the after reading to that baseline.';
          if (g.evidenceAttempt >= 2 && !wasWorked) {
            g.evidenceWorked = true;
            g.evidenceHints = 2;
            g.evidenceAnswer = null;
            g.evidenceFeedback = tutor.worked + ' Now compare the new samples.';
          }
        }
        const outcome = correct ? (g.evidenceAttempt === 1 && !g.evidenceHints ? 'independent' : 'coached') : 'revisit';
        ctx.record({ phase: 'guided', itemId: 'mass-evidence', answer, correct, attempt: g.evidenceAttempt, outcome, hintCue: spoken, workedExample: wasWorked, hintLevel: g.evidenceHints || 0 });
      }
    } else if (action.startsWith('view-')) {
      g.selectedView = Number(action.slice(5));
    } else if (action === 'design') {
      return ctx.go('design');
    }
    if (previousProcedure && !g.procedureCue && g.step !== previousStep) {
      ctx.record({phase: 'guided', itemId: 'guided-procedure', response: action, step: previousStep, correct: true});
    }
    if (previousStep < 17 && g.step === 17 && g.prediction && g.prediction !== 'down') {
      spoken = g.predictionCue = g.prediction === 'up' ? 'lab-gain' : 'lab-baseline';
      ctx.record({phase: 'guided', itemId: 'guided-prediction-review', response: g.prediction, correct: false, hintCue: spoken});
    }
    update(ctx, renderGuided, action, spoken ? (g.procedureCue ? '#guided-bench-feedback' : '#guided-evidence-feedback')
      : action === 'repeat-weighing' ? '#guided-evidence-feedback' : null);
    playHint(ctx.root, spoken);
  }

  ctx.root.querySelectorAll('[data-lab]').forEach(el => el.addEventListener('click', () => act(el.dataset.lab)));
  ctx.root.querySelectorAll('input[type="radio"]').forEach(el => el.addEventListener('change', () => {
    if (el.name === 'lab-prediction') {
      g.prediction = el.value;
      delete g.predictionFeedback;
    }
    if (el.name === 'lab-evidence') g.evidenceAnswer = el.value;
    ctx.save();
  }));
  ctx.root.querySelectorAll('.lab-samples button[draggable="true"]').forEach(el => el.addEventListener('dragstart', event => {
    event.dataTransfer.setData('text/plain', el.dataset.lab);
  }));
  const pan = ctx.root.querySelector('[data-pan]');
  pan.addEventListener('dragover', event => event.preventDefault());
  pan.addEventListener('drop', event => {
    event.preventDefault();
    const sample = event.dataTransfer.getData('text/plain');
    if (sample !== 'sample-' + nextSample(g.step)) return;
    act(sample);
    act('place');
  });
}

export function interpolateTreatment(model, salt) {
  const { treatments } = model;
  if (salt < treatments[0].saltPercent || salt > treatments.at(-1).saltPercent) return null;
  const upper = treatments.findIndex(t => t.saltPercent >= salt);
  if (treatments[upper].saltPercent === salt) return treatments[upper].massChangePercent;
  const a = treatments[upper - 1];
  const b = treatments[upper];
  return a.massChangePercent + (b.massChangePercent - a.massChangePercent) * (salt - a.saltPercent) / (b.saltPercent - a.saltPercent);
}

export function runComparison(model, design) {
  const unequal = new Set(design.times).size > 1;
  const domainIssue = design.times.some(t => t !== model.durationMinutes);
  const mismatched = design.tissue !== 'matched';
  const confounds = [
    ...(unequal ? ['unequal_duration_across_treatments'] : []),
    ...(mismatched ? ['different_tissue_across_treatments'] : []),
  ];
  const rows = design.salts.map((salt, index) => {
    const preset = interpolateTreatment(model, salt);
    const samples = design.times[index] === model.durationMinutes && preset !== null ? [-0.4, 0, 0.4].map((variation, rep) => {
      const before = initialPieceMass(model, design, index);
      const after = Number((before * (1 + (preset + variation) / 100)).toFixed(2));
      return { rep: rep + 1, before, after, change: percentChange(before, after) };
    }) : [];
    const mean = samples.length ? samples.reduce((sum, sample) => sum + sample.change, 0) / samples.length : null;
    return { salt, duration: design.times[index], samples, mean };
  });
  const reference = design.salts.includes(0);
  const distinct = new Set(design.salts).size === 3;
  const issues = [
    ...(unequal ? ['design-time'] : domainIssue ? ['design-duration'] : []),
    ...(mismatched ? ['design-tissue'] : []),
    ...(!reference ? ['design-reference'] : []),
    ...(!distinct ? ['design-concentration'] : []),
    ...(design.question !== 'concentration' ? ['design-question'] : []),
    ...(design.variable !== 'salt' ? ['design-variable'] : []),
    ...(design.measure !== 'mass' ? ['design-measure'] : []),
  ];
  return {
    confounds, domainIssue, reference, distinct, rows, issues,
    valid: issues.length === 0,
  };
}

function initialPieceMass(model, design, index) {
  return design.tissue === 'matched' ? model.initialMassGrams : [4.5, 5, 5.5][index];
}

const designQuestions = [
  ['question', 'Which question can your test answer?', [['concentration', 'How does changing salt concentration affect percent mass change?'], ['marsh', 'What caused every plant in the marsh to wilt?']]],
  ['variable', 'Which variable should differ between groups?', [['salt', 'Salt concentration'], ['time', 'Salt concentration and soak time']]],
  ['measure', 'Which evidence belongs in your notebook?', [['mass', 'Before and after mass in grams for every sample'], ['appearance', 'Final appearance alone']]],
];

const limitsChoices = [
  ['limited', 'The replicated pattern supports a salt-related explanation under the test conditions. Other factors could contribute to marsh wilting.'],
  ['causes', 'These measurements prove that salt alone caused all wilting in the marsh.'],
  ['identical', 'The pattern is useful only if every replicate has exactly the same change.'],
];

const comparisonData = [
  { salt: 0, values: ['+7.4%', '+8.1%', '+8.3%'] },
  { salt: 1.5, values: ['−1.8%', '−2.4%', '−2.8%'] },
  { salt: 3, values: ['−8.4%', '−8.9%', '−9.4%'] },
];

const cupLabels = ['A', 'B', 'C'];
const repairControls = {
  'design-time': 'select[name^="time"]',
  'design-duration': 'select[name^="time"]',
  'design-tissue': '[name="tissue"]',
  'design-reference': 'select[name^="salt"]',
  'design-concentration': 'select[name^="salt"]',
  'design-question': '[name="question"]',
  'design-variable': '[name="variable"]',
  'design-measure': '[name="measure"]',
};
const runSteps = {
  zero: ['Zero the empty balance', 'Zero balance', 'baseline', 'weigh'],
  baseline: ['Record starting masses', 'Weigh and record all nine pieces', 'load', 'weigh'],
  load: ['Place the labeled pieces in their cups', 'Load cups and start soaking', 'soak', 'soak'],
  soak: ['Track the soak time', 'Advance 10 virtual minutes', 'blot', 'soak'],
  blot: ['Remove surface liquid', 'Blot all nine pieces', 'weigh', 'reweigh'],
  weigh: ['Record final masses', 'Reweigh all nine pieces', 'results', 'reweigh'],
};

function sampleLabels(cup) {
  return `<ul class="design-samples" aria-label="Tissue pieces">${[1, 2, 3].map((number) => `<li>${cup}${number}</li>`).join('')}</ul>`;
}

function settings(d) {
  const percentOptions = [0, 0.5, 1, 1.5, 2, 2.5, 3];
  const select = (label, name, values, chosen, suffix) => `<label>${label}<select name="${name}">
    ${values.map(value => `<option value="${value}" ${chosen === value ? 'selected' : ''}>${value}${suffix}</option>`).join('')}
  </select></label>`;
  return `<form id="lab-design-form" class="lab-panel">
    <h3 id="design-stage-heading" tabindex="-1">Set up your treatments</h3>
    <div class="lab-choices">${designQuestions.map(([name, label, options]) => question(label, name, options, d.draft[name])).join('')}</div>
    <p>Use three groups with three tissue pieces each. Include a 0% fresh-water reference. Temperature, solution volume and blotting stay the same across groups.</p>
    <div class="lab-conditions design-cups">${d.draft.salts.map((s, i) => `<fieldset class="lab-field"><legend>Cup ${cupLabels[i]}</legend>
      <div class="design-cup-icon" aria-hidden="true"></div>
      ${select('Salt concentration', 'salt' + i, percentOptions, s, '%')}
      ${sampleLabels(cupLabels[i])}
    </fieldset>`).join('')}</div>
    <fieldset class="lab-field design-time-plan">
      <legend>Choose how long each cup will soak</legend>
      <p>Each cup’s tissue comes out when its own timer ends. Decide which durations fit the comparison you want to make.</p>
      <div class="lab-conditions">${d.draft.times.map((time, i) =>
        select(`Cup ${cupLabels[i]} soak time`, 'time' + i, [20, 30, 40], time, ' min')
      ).join('')}</div>
    </fieldset>
    ${question('How will you select tissue?', 'tissue', [['matched', 'Match the tissue type and starting size'], ['mixed', 'Use a different tissue type or starting size for each group']], d.draft.tissue)}
    <div class="lab-actions"><button type="submit" data-lab-next>Set up the bench</button>${button('Give me a hint', 'design-hint')}${button('Show me an example', 'design-worked')}
      ${d.result ? button('Return to last results', 'design-last-results') : ''}</div>
    <p role="status">${d.help || ''}</p>
  </form>`;
}

function experimentBench(d, model) {
  const {plan, elapsed} = d.run;
  const [title, action] = runSteps[d.stage];
  const hasBaseline = !['zero', 'baseline'].includes(d.stage);
  const soakStarted = !['zero', 'baseline', 'load'].includes(d.stage);
  const longest = Math.max(...plan.times);
  return `<section class="lab-panel design-experiment">
    <h3 id="design-stage-heading" tabindex="-1">${title}</h3>
    <div class="design-bench">
      <div class="design-balance">
        <img src="assets/reference/balance-reference.webp" alt="">
        <p><strong>Digital balance</strong><output aria-label="Balance reading">${d.stage === 'zero' ? '0.08 g' : '0.00 g'}</output></p>
      </div>
      <div class="design-run-cups" aria-label="Treatment cups">${plan.salts.map((salt, index) => {
        const cup = cupLabels[index];
        const duration = plan.times[index];
        const soaking = soakStarted && elapsed < duration;
        return `<div class="design-run-cup${soaking ? ' design-cup-soaking' : ''}">
          <div class="design-cup-icon" aria-hidden="true"></div>
          <strong>Cup ${cup} · ${salt}% salt</strong>
          <span>${duration} min${salt === 0 ? ' · Fresh-water reference' : ''}</span>
          ${sampleLabels(cup)}
          <span>${d.stage === 'weigh' ? 'Blotted' : soaking ? 'Soaking' : soakStarted ? `Removed at ${duration} min` : 'Ready to load'}</span>
        </div>`;
      }).join('')}</div>
    </div>
    ${soakStarted ? `<p id="design-soak-time" tabindex="-1"><strong>Virtual soak time</strong> · ${elapsed} of ${longest} minutes</p>
      <progress value="${elapsed}" max="${longest}" aria-label="Virtual soak time"></progress>` : ''}
    ${hasBaseline ? `<details class="design-baselines"${d.stage === 'load' ? ' open' : ''}><summary>Starting mass notebook</summary>
      <dl>${cupLabels.map((cup, index) => `<div><dt>Cup ${cup}</dt><dd>${cup}1, ${cup}2, ${cup}3 · ${formatMass(initialPieceMass(model, plan, index))} each</dd></div>`).join('')}</dl>
    </details>` : ''}
    <div class="lab-actions">${button(action, `design-run-${d.stage}`, 'data-lab-next')}${button('Revise setup', 'design-revise')}</div>
  </section>`;
}

function designGuide(ctx, d, cue) {
  const text = ctx.content.designVoice?.[cue];
  if (!text) return '';
  return `<section class="design-guide" aria-label="Voicebox experiment guide">
    <div class="lab-actions"><h3>Voicebox guide</h3>
      <button type="button" data-design-follow>${d.voiceGuide ? 'Turn off voice guide' : 'Play and follow with Voicebox'}</button>
    </div>
    <audio data-design-cue="${cue}" aria-label="Voicebox guide for this step" controls preload="none" src="assets/production/design-${cue}-voicebox.mp3"></audio>
    <details><summary>Read this step</summary><p>${ctx.escape(text)}</p></details>
  </section>`;
}

function designResults(ctx, d, repairCue) {
  const result = d.result;
  const notices = [];
  if (result.confounds.includes('unequal_duration_across_treatments')) {
    const times = result.rows.map((row, index) => `Cup ${cupLabels[index]}: ${row.duration} min`).join(', ');
    notices.push(`You used different soak times (${times}). A difference in mass could be due to salt, time or both, so this comparison is confounded.`);
  }
  if (result.confounds.includes('different_tissue_across_treatments')) notices.push('Tissue conditions differ across groups. Those differences could affect mass change.');
  if (result.domainIssue) notices.push(result.confounds.includes('unequal_duration_across_treatments')
    ? 'This model gives a result at 30 minutes. Other durations have no reading.'
    : 'All groups share the same duration, which controls time. The shared duration is outside the 30-minute preset, so a model reading is unavailable.');
  if (!result.reference || !result.distinct) notices.push('Use three distinct concentrations, including a 0% reference.');
  if (!result.valid && !notices.length) notices.push('Match the question, variable and measurement plan to the comparison before drawing a conclusion.');
  return `<div class="lab-panel"><h3 id="lab-trial-results" tabindex="-1">Trial ${d.attempt} · Simulated results</h3>
    ${notices.map(notice => `<p class="lab-warning">${notice}</p>`).join('')}
    ${result.valid ? '<p>You changed salt concentration and kept the other conditions comparable. Compare each group’s mean percent change with the fresh-water reference, then open the individual readings to check whether the pattern holds across the three pieces.</p>' : '<p>Use the notes above to revise the setup before interpreting a pattern.</p>'}
    <dl class="design-means" aria-label="Mean percent mass change by cup">${result.rows.map((row, index) => `<div><dt>Cup ${cupLabels[index]} · ${row.salt}% salt${row.salt === 0 ? ' · Reference' : ''}</dt>
      <dd>${row.mean === null ? 'Unavailable' : formatPercent(row.mean)}</dd></div>`).join('')}</dl>
    ${repairCue ? hintMarkup(ctx, repairCue,{attempts:d.attempt}) : window.BiologyBlackboard?.markup('design',{lesson:true,rows:window.BiologyBlackboard.marshRows(ctx.state,'design')}) ?? ''}
    <div class="lab-actions">${button('Revise setup', 'design-revise')}
      ${button('Try a fresh fair-test example', 'design-fresh')}</div>
  </div>${linkedViews(result.rows, d.selectedView)}
  <details class="lab-panel"><summary>Inspect individual balance readings</summary>
    <div class="lab-table-wrap" tabindex="0" aria-label="Trial measurements, scroll horizontally if needed"><table><thead><tr><th scope="col">Treatment</th><th scope="col">Piece</th><th scope="col">Before</th><th scope="col">After</th><th scope="col">Change</th><th scope="col">Group mean</th></tr></thead><tbody>
      ${result.rows.map((row, index) => row.samples.length ? row.samples.map((s, rep) => `<tr><th scope="row">Cup ${cupLabels[index]} · ${row.salt}%</th><td>${cupLabels[index]}${s.rep}</td><td>${formatMass(s.before)}</td><td>${formatMass(s.after)}</td><td>${formatPercent(s.change)}</td>${rep === 0 ? `<td rowspan="3">${formatPercent(row.mean)}</td>` : ''}</tr>`).join('') : `<tr><th scope="row">Cup ${cupLabels[index]} · ${row.salt}%</th><td colspan="5">No preset reading at ${row.duration} minutes</td></tr>`).join('')}
    </tbody></table></div><p class="lab-note">The simulated pieces use preset variation and illustrate how to compare evidence. They cannot validate the relationship in real plants.</p>
  </details>`;
}

function evidenceQuality(ctx, d) {
  const ownMeasurements = d.result.valid;
  const rows = ownMeasurements ? [...d.result.rows].sort((left, right) => left.salt - right.salt) : null;
  const measurements = rows?.map(row => ({
    salt: row.salt, values: row.samples.map(sample => formatPercent(sample.change)),
  })) ?? comparisonData;
  const checkedPattern = ownMeasurements
    ? `The fresh-water group averaged ${formatPercent(rows[0].mean)}. The ${rows.at(-1).salt}% group averaged ${formatPercent(rows.at(-1).mean)}. The individual pieces vary a little, so use the group means and the spread of readings together.`
    : 'Each group varies a little. All three pieces at 0% gained mass and all three at 3% lost mass. That pattern is compatible with net water movement in this example.';
  return `<div class="lab-panel">
    <h3>${ownMeasurements ? 'What do your results support?' : 'Compare with a usable example'}</h3>
    <p>${ownMeasurements ? 'Look for a pattern across your groups, and check how much the three pieces varied within each group.' : 'These example measurements show what you could compare in a trial with usable readings.'}</p>
    <div class="lab-table-wrap"><table><thead><tr><th scope="col">Salt</th><th scope="col">Sample 1</th><th scope="col">Sample 2</th><th scope="col">Sample 3</th></tr></thead>
    <tbody>${measurements.map(r => `<tr><th scope="row">${r.salt}%</th>${r.values.map(value => `<td>${value}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    ${d.limitDone ? `<p>${checkedPattern}</p>` : `
      ${question('Which claim fits the evidence?', 'lab-limits', limitsChoices, d.limitAnswer)}
      ${button('Check the claim', 'limit', 'data-lab-next')}
    `}
    <p id="lab-claim-feedback" tabindex="-1" role="status">${d.limitFeedback || ''}</p>
    ${d.limitCue ? `${hintMarkup(ctx, d.limitCue)}${button('Try a fresh results example', 'design-fresh-claim')}` : ''}
  </div>`;
}

export function renderDesign(ctx) {
  const data = labState(ctx);
  data.design ??= { draft: { salts: [0, 1, 3], times: [30, 30, 30], tissue: 'matched' }, selectedView: 0, attempt: 0 };
  const d = data.design;
  const previousFootage = ctx.root.querySelector('[data-lab-footage]');
  d.stage ??= d.result ? 'results' : 'setup';
  const repairCue = d.result && !d.result.valid
    ? (d.result.issues ?? runComparison(ctx.content.simulation, d.draft).issues)[0]
    : null;
  const tutor = tutorBranch(ctx, 'confounded_design');
  const stageIndex = d.stage === 'setup' ? 0 : d.stage === 'results' ? 2 : 1;
  const cue = d.stage === 'results' ? (d.result.valid ? 'results' : 'revise') : runSteps[d.stage]?.[3] ?? 'setup';
  const previousGuide = ctx.root.querySelector('audio[data-design-cue]');
  const sameGuide = previousGuide?.dataset.designCue === cue;
  const playing = previousGuide && !previousGuide.paused;
  if (!sameGuide) previousGuide?.pause();
  const steps = ['Set up', 'Run the procedure', 'Read results'];
  const footage = {
    setup: 'flow-samples', zero: 'flow-zero', baseline: 'flow-zero', load: 'flow-soak',
    soak: 'flow-soak', blot: 'flow-blot', weigh: 'flow-reweigh', results: 'flow-notebook',
  }[d.stage];
  ctx.root.innerHTML = `<section class="lab-section"><header><p class="lab-kicker">Independent investigation</p>
    <h2 tabindex="-1">Design a test</h2><p>Set up three treatments, run the bench procedure, and use your measurements to explain a pattern.</p></header>
    <ol class="design-steps" aria-label="Experiment progress">${steps.map((step, index) => `<li${stageIndex === index ? ' aria-current="step"' : ''}>${step}</li>`).join('')}</ol>
    ${designGuide(ctx, d, cue)}
    <details class="lab-panel"><summary>Review the fair-test demonstration</summary>${ctx.media('04-fair-test-coach')}<p>Change the salt concentration between treatments. Use matched tissue and keep time, temperature, solution volume and blotting comparable. Include a comparison treatment and repeat measurements to see if the pattern holds. Choose your treatments, run the investigation and use the evidence to support a claim.</p></details>
    ${d.stage === 'setup' ? settings(d) : d.stage === 'results'
      ? designResults(ctx, d, repairCue) + labFootage(ctx, footage) + evidenceQuality(ctx, d)
      : experimentBench(d, ctx.content.simulation)}
    ${d.stage !== 'results' ? labFootage(ctx, footage) : ''}
    ${d.stage === 'results' && d.limitDone ? (d.result.valid
      ? `<div class="lab-actions">${button('Cite text evidence', 'citation', 'data-lab-next')}</div>`
      : `<p>Revise and run your own fair comparison to continue.</p>`) : ''}
    <p class="lab-note">Preset model · 0% to 3% salt · 30 virtual minutes · 22°C</p><p id="lab-design-notice" tabindex="-1" role="status">${d.notice || ''}</p>
  </section>`;
  restoreLabFootage(ctx.root, previousFootage);
  let guide = ctx.root.querySelector('audio[data-design-cue]');
  const follow = ctx.root.querySelector('[data-design-follow]');
  if (guide && follow) {
    if (sameGuide) {
      guide.replaceWith(previousGuide);
      guide = previousGuide;
    }
    const videos = ctx.root.querySelectorAll('video');
    guide.onplay = () => videos.forEach(video => video.pause());
    videos.forEach(video => { video.onplay = () => guide.pause(); });
    if ((sameGuide && playing) || (!sameGuide && d.voiceGuide)) guide.play().catch(() => {});
    follow.onclick = () => {
      d.voiceGuide = !d.voiceGuide;
      if (d.voiceGuide) {
        if (guide.ended) guide.currentTime = 0;
        guide.play().catch(() => {});
      } else guide.pause();
      follow.textContent = d.voiceGuide ? 'Turn off voice guide' : 'Play and follow with Voicebox';
      ctx.save();
    };
  }
  ctx.root.querySelectorAll('[data-practice-hint]').forEach(hint => {
    hint.onplay = () => ctx.root.querySelectorAll('audio, video').forEach(media => {
      if (media !== hint) media.pause();
    });
  });
  const form = ctx.root.querySelector('#lab-design-form');
  const correction = repairControls[d.repairCue];
  if (form && correction) form.querySelectorAll(correction).forEach(control => {
    control.closest('.lab-field')?.classList.add('design-repair-field');
  });
  function readDraft() {
    const values = new FormData(form);
    d.draft = Object.fromEntries(['question', 'variable', 'measure', 'tissue'].map(key => [key, values.get(key)]));
    d.draft.salts = [0, 1, 2].map(i => Number(values.get('salt' + i)));
    d.draft.times = [0, 1, 2].map(i => Number(values.get('time' + i)));
  }
  form?.addEventListener('change', () => { readDraft(); ctx.save(); });
  ctx.root.querySelectorAll('[name="lab-limits"]').forEach(el => el.addEventListener('change', () => {
    d.limitAnswer = el.value;
    ctx.save();
  }));
  form?.addEventListener('submit', event => {
    event.preventDefault();
    readDraft();
    if (designQuestions.some(([name]) => !d.draft[name])) {
      d.notice = 'Choose your question, variable and measurement before running the test.';
      return update(ctx, renderDesign, null, '#lab-design-notice');
    }
    d.notice = '';
    delete d.repairCue;
    d.run = {plan: structuredClone(d.draft), elapsed: 0};
    d.stage = 'zero';
    update(ctx, renderDesign, null, '#design-stage-heading');
  });
  function finishTrial() {
    const {plan} = d.run;
    d.attempt++;
    d.result = runComparison(ctx.content.simulation, plan);
    d.selectedView = 0;
    d.stage = 'results';
    delete d.run;
    const outcome = d.result.valid ? (d.attempt === 1 && !d.hintLevel ? 'independent' : 'coached') : 'revisit';
    const hintCue = d.result.issues[0];
    ctx.record({ phase: 'design', itemId: 'fair-test', answer: plan, correct: d.result.valid, attempt: d.attempt, outcome, hintCue, hintLevel: d.hintLevel || 0, workedExample: d.hintLevel === 2 });
    update(ctx, renderDesign, null, '#lab-trial-results');
    playHint(ctx.root, hintCue);
  }
  ctx.root.querySelectorAll('[data-lab]').forEach(el => el.addEventListener('click', () => {
    const action = el.dataset.lab;
    if (d.run && action === `design-run-${d.stage}`) {
      if (d.stage === 'weigh') return finishTrial();
      const next = runSteps[d.stage][2];
      if (d.stage === 'soak') {
        const longest = Math.max(...d.run.plan.times);
        d.run.elapsed = Math.min(longest, d.run.elapsed + 10);
        if (d.run.elapsed < longest) return update(ctx, renderDesign, action, '#design-soak-time');
      }
      d.stage = next;
      return update(ctx, renderDesign, null, '#design-stage-heading');
    }
    if (action === 'design-revise') {
      d.repairCue = d.stage === 'results' ? repairCue : null;
      d.stage = 'setup';
      delete d.run;
      const timeIndex = d.draft.times.findIndex(time => time !== ctx.content.simulation.durationMinutes);
      const target = ['design-time', 'design-duration'].includes(d.repairCue) && timeIndex >= 0
        ? `[name="time${timeIndex}"]` : repairControls[d.repairCue] ?? '#design-stage-heading';
      return update(ctx, renderDesign, null, target);
    }
    if (action === 'design-last-results') {
      d.stage = 'results';
      return update(ctx, renderDesign, null, '#lab-trial-results');
    }
    if (action === 'design-fresh') return ctx.openPractice('design', repairCue);
    if (action === 'design-fresh-claim') return ctx.openPractice('design', d.limitCue);
    if (action.startsWith('view-')) d.selectedView = Number(action.slice(5));
    if (action === 'design-hint' || action === 'design-worked') {
      readDraft();
      d.hintLevel = Math.max(d.hintLevel || 0, action === 'design-worked' ? 2 : 1);
      d.help = ctx.escape(action === 'design-worked' ? tutor.worked : tutor.hint);
      ctx.record({ phase: 'design', itemId: 'fair-test', hintLevel: d.hintLevel, workedExample: d.hintLevel === 2 });
    }
    if (action === 'limit' && !d.limitDone) {
      const answer = ctx.root.querySelector('[name="lab-limits"]:checked')?.value;
      if (answer) {
        d.limitAnswer = answer;
        d.limitAttempt = (d.limitAttempt || 0) + 1;
        const correct = answer === 'limited';
        d.limitCue = correct ? null : answer === 'identical' ? 'design-replicates' : 'design-claim';
        d.limitDone = correct || d.limitAttempt >= 2;
        d.limitFeedback = correct ? 'Correct. Your claim stays within the conditions of the test.' : d.limitDone ? 'Needs review. Revisit the example. Compare groups for a pattern, and consider what the measurements cannot establish about a real marsh.' : answer === 'identical' ? 'Not quite. Try again. Compare the direction of change in each group. A pattern can hold with some variation.' : 'Not quite. Try again. The example varies salt in a tissue model. A real marsh can have additional causes of wilting.';
        ctx.record({ phase: 'design', itemId: 'evidence-limits', answer, correct, attempt: d.limitAttempt, hintCue: d.limitCue, outcome: correct ? d.limitAttempt === 1 ? 'independent' : 'coached' : 'revisit' });
      } else d.limitFeedback = 'Choose a claim before checking.';
    }
    if (action === 'citation') return ctx.go('citation');
    update(ctx, renderDesign, action, action === 'limit' ? '#lab-claim-feedback' : null);
    if (action === 'limit') playHint(ctx.root, d.limitCue);
  }));
}
