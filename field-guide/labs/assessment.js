import {hintMarkup, playHint, recordPractice} from './practice.js?v=blackboards1';

const fieldLabels = {
  claim: 'Claim',
  measurement: 'Measured evidence',
  citation: 'Text citation',
  reasoning: 'Reasoning',
};

const guidedComponents = {
  claim: {
    options: ['Water loss can lower turgor pressure.', 'Lower turgor can contribute to wilting.', 'Salt dissolves the cell wall.'],
    ids: ['water_loss_reduces_turgor', 'reduced_turgor_can_contribute_to_wilting', 'salt_dissolves_wall'],
  },
  measurement: {options: ['5.00 g to 5.40 g', '5.00 g to 4.55 g', '4.55 g to 5.00 g'], key: 1},
  reasoning: {
    options: [
      'Mass loss is consistent with water leaving cells. Less water in the vacuole can lower turgor.',
      'Mass loss is consistent with water leaving cells. If turgor falls, the plant may lose support and wilt.',
      'The sample lost mass because its cells stopped moving water.',
    ],
  },
};

function session(ctx) {
  const assessment = ctx.state.assessment ??= {};
  assessment.attempts ??= [];
  return assessment;
}

function attemptId() {
  return globalThis.crypto?.randomUUID?.() ?? `assessment-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function citationFor(source, sentenceId, version) {
  const index = source.sentences.findIndex(sentence => sentence.id === sentenceId);
  if (index < 0) return null;
  return {
    sourceId: source.sourceId,
    version,
    sentenceId,
    number: index + 1,
    text: source.sentences[index].text,
    title: source.title,
    author: source.author,
  };
}

export function scoreExplanation(source, answer, guided = false) {
  const components = guided ? guidedComponents : source.components;
  const guidedClaim = guided ? components.claim.ids[answer.claim] : null;
  const acceptedSentences = guided
    ? source.acceptedEvidenceByClaim[guidedClaim] ?? []
    : components.citation.acceptedSentenceIds;
  const canonical = citationFor(source, answer.citation?.sentenceId, source.version ?? 1);
  const citationCorrect = Boolean(
    canonical &&
    answer.citation?.sourceId === canonical.sourceId &&
    answer.citation?.version === canonical.version &&
    answer.citation?.number === canonical.number &&
    answer.citation?.text === canonical.text &&
    acceptedSentences.includes(canonical.sentenceId)
  );
  const result = {
    claim: guided ? answer.claim === 0 || answer.claim === 1 : answer.claim === components.claim.key,
    measurement: answer.measurement === components.measurement.key,
    citation: citationCorrect,
    reasoning: guided ? answer.claim === answer.reasoning && answer.reasoning < 2 : answer.reasoning === components.reasoning.key,
  };
  return {score: Object.values(result).filter(Boolean).length, total: 4, components: result};
}

function choices(ctx, options, name, legend, value, required = true) {
  return `<fieldset class="assessment-field"><legend>${ctx.escape(legend)}</legend>
    ${options.map((option, i) => `<label class="assessment-choice"><input type="radio" name="${name}" value="${i}" ${value === i ? 'checked' : ''} ${required ? 'required' : ''}><span>${ctx.escape(option)}</span></label>`).join('')}
  </fieldset>`;
}

function quote(ctx, citation) {
  if (!citation) return '<p>Your quotation will appear here.</p>';
  return `<blockquote>“${ctx.escape(citation.text)}”</blockquote><p>${ctx.escape(citation.author)} · ${ctx.escape(citation.title)}, sentence ${citation.number}</p>`;
}

export function passage(ctx, source, draft, interactive = true, headingLevel = 3) {
  const q = draft.citation;
  const sections = source.sections ?? [{start: source.sentences[0].id}];
  const boundaries = sections.map(({start}) => source.sentences.findIndex(sentence => sentence.id === start));
  const article = sections.map(({title}, index) => {
    const from = boundaries[index];
    const sentences = source.sentences.slice(from, boundaries[index + 1] ?? source.sentences.length);
    const sectionHeading = `h${headingLevel + 1}`;
    return `${title ? `<${sectionHeading}>${ctx.escape(title)}</${sectionHeading}>` : ''}<p class="assessment-paragraph">${sentences.map(({id, text}, offset) => {
      const number = from + offset + 1;
      const cited = q?.sentenceId === id;
      const content = `<span class="assessment-sentence-text"><strong>${number}.</strong> ${ctx.escape(text)} <small data-cited-badge${cited ? '' : ' hidden'}>Cited</small></span>`;
      return interactive
        ? `<label class="assessment-sentence" data-sentence="${ctx.escape(id)}" data-cited="${cited}"><input type="radio" name="sentence" value="${ctx.escape(id)}" ${cited ? 'checked' : ''}>${content}</label>`
        : `<span class="assessment-sentence" data-cited="${cited}">${content}</span>`;
    }).join(' ')}</p>`;
  }).join('');
  return `<aside class="assessment-passage" aria-label="Source passage">
    <h${headingLevel}>${ctx.escape(source.title)}</h${headingLevel}>
    <p class="assessment-source">${ctx.escape(source.author)} instructional text</p>
    <div class="assessment-audio"><label>Read passage aloud <audio aria-label="Read passage aloud" controls preload="none" src="assets/production/read-${ctx.escape(source.sourceId)}-voicebox.mp3"></audio></label></div>
    ${interactive ? `<fieldset class="assessment-field assessment-reading"><legend>Select a sentence to cite it</legend>${article}</fieldset>
      <div class="assessment-quote" id="citation-preview" role="status">${quote(ctx, q)}</div>
      <span class="assessment-citation-feedback" data-citation-feedback></span>
      <span class="assessment-citation-announcement" data-citation-announcement role="status"></span>
      <button type="button" class="assessment-remove-citation" id="remove-evidence" data-assessment-remove${q ? '' : ' hidden'}>Remove citation</button>`
      : `<div class="assessment-reading">${article}</div>`}
  </aside>`;
}

export function enablePassage(ctx, source, draft, onChange) {
  const root = ctx.root;
  const remove = root.querySelector('[data-assessment-remove]');
  const preview = root.querySelector('#citation-preview');
  const inputs = [...root.querySelectorAll('input[name="sentence"]')];
  function updateCitation() {
    root.querySelectorAll('[data-sentence]').forEach(sentence => {
      const cited = draft.citation?.sentenceId === sentence.dataset.sentence;
      sentence.dataset.cited = String(cited);
      sentence.querySelector('[data-cited-badge]').hidden = !cited;
    });
    if (remove) remove.hidden = !draft.citation;
    preview.innerHTML = quote(ctx, draft.citation);
    const validation = root.querySelector('.assessment-validation');
    if (draft.citation && validation) validation.textContent = '';
    ctx.save();
    onChange?.();
  }
  for (const input of inputs) {
    input.addEventListener('change', () => {
      if (!input.checked) return;
      draft.selectedSentence = input.value;
      draft.citation = citationFor(source, input.value, source.version ?? 1);
      updateCitation();
    });
  }
  if (remove) {
    remove.onclick = () => {
      const focusedInput = inputs.find(input => input.checked) ?? inputs[0];
      for (const input of inputs) input.checked = false;
      delete draft.selectedSentence;
      delete draft.citation;
      updateCitation();
      focusedInput?.focus();
    };
  }
}

function explanationForm(ctx, source, draft, label, components = source.components, questions = '') {
  return `<form class="assessment-form">
    <div class="assessment-evidence-layout">
      ${passage(ctx, source, draft)}
      <div class="assessment-response">
        ${questions}
        <h3>Build your explanation</h3>
        ${choices(ctx, components.claim.options, 'claim', fieldLabels.claim, draft.claim)}
        ${choices(ctx, components.measurement.options, 'measurement', fieldLabels.measurement, draft.measurement)}
        ${choices(ctx, components.reasoning.options, 'reasoning', fieldLabels.reasoning, draft.reasoning)}
      </div>
    </div>
    <details class="assessment-notes"><summary>Write a notebook note (optional)</summary>
      <label>My explanation <textarea name="notes" maxlength="2000">${ctx.escape(draft.notes ?? '')}</textarea></label>
      <p>This note is saved on this browser for your own review.</p>
    </details>
    <p role="status" class="assessment-validation"></p>
    <button class="primary" type="submit">${label}</button>
  </form>`;
}

function bindDraft(ctx, draft) {
  const form = ctx.root.querySelector('form');
  form.addEventListener('change', ({target}) => {
    if (target.type !== 'radio') return;
    if (target.name.startsWith('reading-') || target.name === 'sentence') return;
    draft[target.name] = Number(target.value);
    ctx.save();
  });
  form.addEventListener('input', ({target}) => {
    if (target.name !== 'notes') return;
    draft.notes = target.value;
    ctx.save();
  });
  return form;
}

function ready(form, draft) {
  if (draft.citation) return true;
  form.querySelector('.assessment-validation').textContent = 'Select a sentence in the passage to cite it.';
  form.querySelector('input[name="sentence"]').focus();
  return false;
}

function focus(root, id) {
  if (id) root.querySelector(`#${id}`)?.focus();
}

function snapshot(source, components, draft) {
  return {
    ...draft,
    passageId: source.sourceId,
    sourceVersion: source.version ?? 1,
    claimId: components.claim.ids?.[draft.claim] ?? null,
    claimText: components.claim.options[draft.claim],
    measurementText: components.measurement.options[draft.measurement],
    reasoningText: components.reasoning.options[draft.reasoning],
  };
}

function readingQuestions(ctx, questions, guided) {
  return `<section class="assessment-reading-check" aria-labelledby="reading-check-heading">
    <h3 id="reading-check-heading">Check your reading</h3>
    <p>Use the passage to answer these two practice questions.</p>
    ${questions.map((question, index) => `
      ${choices(ctx, question.options, `reading-${index}`, question.prompt, guided.readingAnswers?.[index], false)}
      <p class="assessment-reading-feedback" data-reading-feedback role="status"></p>`).join('')}
    <button type="button" data-check-reading>Check reading answers</button>
    <p data-reading-status role="status"></p>
    <div data-reading-hint>${hintMarkup(ctx, guided.readingCue)}</div>
    <button type="button" data-reading-fresh${guided.readingCue ? '' : ' hidden'}>Try a fresh reading example</button>
  </section>`;
}

function enableReadingCheck(ctx, source, guided) {
  const section = ctx.root.querySelector('.assessment-reading-check');
  if (!section) return;
  const questions = source.readingQuestions;
  const answers = guided.readingAnswers ??= [];
  const feedback = section.querySelectorAll('[data-reading-feedback]');
  const status = section.querySelector('[data-reading-status]');
  const hint = section.querySelector('[data-reading-hint]');
  const fresh = section.querySelector('[data-reading-fresh]');
  const cues = ['cite-blot', 'cite-limits'];
  fresh.onclick = () => ctx.openPractice('citation', guided.readingCue);
  function showFeedback() {
    questions.forEach((question, index) => {
      feedback[index].textContent = !guided.readingChecked ? '' : answers[index] === question.key
        ? `Correct. ${question.explanation}`
        : index === 0 ? 'Look again at how the team prepared the samples for the final weighing.'
        : 'Reread What the test can tell us. Look for the difference between a possible explanation and proof.';
    });
  }
  showFeedback();
  section.addEventListener('change', ({target}) => {
    const index = Number(target.name.slice('reading-'.length));
    answers[index] = Number(target.value);
    guided.readingChecked = false;
    guided.readingCue = null;
    hint.querySelector('audio')?.pause();
    hint.replaceChildren();
    fresh.hidden = true;
    status.textContent = '';
    showFeedback();
    ctx.save();
  });
  section.querySelector('[data-check-reading]').onclick = () => {
    const missing = questions.findIndex((_, index) => !Number.isInteger(answers[index]));
    if (missing !== -1) {
      status.textContent = 'Answer both reading questions before checking.';
      section.querySelector(`[name="reading-${missing}"]`).focus();
      return;
    }
    guided.readingChecked = true;
    const firstWrong = questions.findIndex((question, index) => answers[index] !== question.key);
    guided.readingCue = cues[firstWrong] ?? null;
    questions.forEach((question, index) => {
      const correct = answers[index] === question.key;
      ctx.record({phase: 'citation', itemId: `citation-reading-${index}`, response: answers[index], correct,
        hintCue: correct ? null : cues[index]});
    });
    const correct = questions.filter((question, index) => answers[index] === question.key).length;
    status.textContent = `${correct} of ${questions.length} reading answers correct.`;
    showFeedback();
    hint.innerHTML = hintMarkup(ctx, guided.readingCue);
    fresh.hidden = !guided.readingCue;
    ctx.save();
    playHint(ctx.root, guided.readingCue);
  };
}

function answerCard(ctx, title, answer) {
  return `<div class="assessment-worked">
    <h3>${ctx.escape(title)}</h3>
    <p><strong>Claim.</strong> ${ctx.escape(answer.claimText)}</p>
    <p><strong>Measurement.</strong> ${ctx.escape(answer.measurementText)}</p>
    <div class="assessment-quote">${quote(ctx, answer.citation)}</div>
    <p><strong>Reasoning.</strong> ${ctx.escape(answer.reasoningText)}</p>
  </div>`;
}

const sentenceTopics = {
  'water-support-v2': [
    'describes the wilted plant the team found',
    'introduces the team’s question about salt concentration',
    'describes how the team kept the soaking and blotting comparable',
    'identifies the membrane and cell wall',
    'defines turgor and describes what the vacuole holds',
    'describes water crossing in both directions',
    'explains what can happen when water enters the cell',
    'explains how water leaving can lower turgor',
    'explains how lower turgor can make leaves droop',
    'distinguishes a mass reading from a pressure measurement',
    'describes what the test can suggest about the marsh',
  ],
  'water-support-practice-v2': [
    'introduces the new test',
    'describes the weighing and blotting procedures',
    'describes what the team observed in the strip',
    'identifies two cell structures',
    'explains what happens to the vacuole and pressure as water leaves',
    'explains how a drop in pressure can make tissue less firm',
    'distinguishes the strip’s mass from changes inside individual cells',
  ],
  'marsh-revisit-loss-v1': [
    'describes the starting strips',
    'explains why both strips were blotted the same way',
    'describes the observed changes in the strip',
    'describes the role of the membrane and wall',
    'explains what happens to pressure when water leaves the cell',
    'connects leaf support to pressure and leaves room for other field causes',
  ],
  'marsh-revisit-gain-v1': [
    'describes the fresh-water setup',
    'explains why the team used the same blotting procedure',
    'describes the mass gain and what the balance can measure',
    'identifies where the cell holds much of its water',
    'explains what happens to the vacuole and pressure when water enters',
    'connects leaf support to pressure and identifies a limit of the test',
  ],
};

export function citationFeedback(source, answer, {guided = false, reading = null} = {}) {
  const citation = citationFor(source, answer.citation?.sentenceId, source.version ?? 1);
  if (!citation) return '';
  const picked = reading ? answer.readingResponse : answer.claim;
  const topic = sentenceTopics[source.sourceId]?.[citation.number - 1] ?? 'gives a detail from the passage';
  if (picked === undefined) {
    return `Sentence ${citation.number} ${topic}. Choose ${reading ? 'an answer' : 'a claim'} to check how it fits.`;
  }
  let accepted;
  let target;
  if (guided) {
    accepted = source.acceptedEvidenceByClaim[guidedComponents.claim.ids[picked]];
    target = picked === 0 ? 'how water leaving can change pressure inside a cell' : 'how a drop in pressure can affect leaves';
  } else if (reading) {
    accepted = picked === reading.key ? [reading.sentence] : null;
    target = reading.sentence === 's2' ? 'why blotting affects the mass comparison' : 'what limits the conclusion about the marsh';
  } else {
    accepted = picked === source.components.claim.key ? source.components.citation.acceptedSentenceIds : null;
    target = source.citationCue === 'cite-citation-uptake'
      ? 'what happens to the vacuole and pressure when water enters a cell'
      : 'how water leaving can change pressure inside a cell';
  }
  if (accepted?.includes(citation.sentenceId)) return '';
  const selected = (reading?.options ?? (guided ? guidedComponents : source.components).claim.options)[picked];
  const followUp = accepted
    ? `Your claim needs a sentence that explains ${target}.`
    : 'Compare your claim with the passage and the measurements. Choose a claim that the evidence can support.';
  return `Sentence ${citation.number} ${topic}. It does not directly support “${selected}” ${followUp}`;
}

function connectCitationFeedback(ctx, form, source, draft, options, onSupport) {
  const feedback = form.querySelector('[data-citation-feedback]');
  const announcement = form.querySelector('[data-citation-announcement]');
  const validation = form.querySelector('.assessment-validation');
  function update() {
    const message = citationFeedback(source, draft, options);
    const sentence = [...form.querySelectorAll('[data-sentence]')]
      .find(row => row.dataset.sentence === draft.citation?.sentenceId);
    if (sentence && sentence.nextElementSibling !== feedback) {
      window.BiologyBlackboard?.clear(feedback);
      sentence.after(feedback);
    }
    if (feedback.textContent !== message) {
      feedback.textContent = message;
      announcement.textContent = message;
    }
    if (draft.citation) validation.textContent = '';
    const choice = options.reading ? draft.readingResponse : draft.claim;
    if (message && choice !== undefined && draft.citation) {
      const id = draft.citation.sentenceId+':'+choice;
      if (feedback.dataset.boardCitation !== id) window.BiologyBlackboard?.show(feedback,'cite',{selected:draft.citation.text,clue:message,scope:'citation'});
      feedback.dataset.boardCitation = id;
      onSupport?.(id);
    } else {
      window.BiologyBlackboard?.clear(feedback);
      delete feedback.dataset.boardCitation;
    }
  }
  enablePassage(ctx, source, draft, update);
  form.addEventListener('change', ({target}) => {
    if (target.name === 'claim' || target.name === 'readingResponse') update();
  });
  update();
}

function guidedFeedback(source, answer, result) {
  if (!result.components.claim) return 'Pick a claim about pressure or wilting that the measurement and the passage can support.';
  if (!result.components.citation) {
    return citationFeedback(source, answer, {guided: true}) || 'Compare the passage with your claim.';
  }
  if (!result.components.measurement) return 'Compare the saltier sample’s recorded mass before soaking and after blotting. Find the pair that shows a decrease.';
  return 'Match your reasoning to your claim. Use the mass decrease as evidence of possible water loss and connect that change to what the passage says.';
}

export function citationHint(source, answer, result, guided = false) {
  const component = Object.keys(result.components).find(key => !result.components[key]);
  if (component !== 'citation') return component ? `cite-${component}` : null;
  if (guided && answer.claim === 1) return 'cite-citation-wilting';
  return source.citationCue ?? 'cite-citation-pressure';
}

export function renderCitation(ctx, focusId) {
  ctx.root.querySelectorAll('audio').forEach(audio => audio.pause());
  const data = session(ctx);
  const main = ctx.content.evidence.guided;
  const transfer = ctx.content.evidence.fresh;
  const guided = data.guided ??= {attemptId: attemptId(), stage: 'model', draft: {}, submissions: 0, help: []};
  if (guided.passageVersion !== main.version) {
    for (const draft of [guided.draft, guided.freshDraft]) {
      if (!draft) continue;
      delete draft.selectedSentence;
      delete draft.citation;
    }
    if (guided.stage !== 'complete') guided.feedback = null;
    guided.passageVersion = main.version;
    ctx.save();
  }
  const example = {
    claimText: 'Water uptake may have increased support in the fresh-water tissue.',
    measurementText: 'The fresh-water tissue rose from 5.00 g to 5.40 g.',
    citation: citationFor(main, 's7', main.version),
    reasoningText: 'The gain is consistent with water entering the tissue. The cited sentence explains how the vacuole can fill and turgor can increase.',
  };
  if (guided.stage === 'model') {
    ctx.root.innerHTML = `<section class="assessment">
      <p class="assessment-kicker">Field notebook</p>
      <h2 id="assessment-heading" tabindex="-1">Cite evidence from the field notebook</h2>
      <p>Read the field notebook and see how Cyto uses one sentence to explain a measurement. The cited sentence is highlighted in the passage.</p>
      <div class="assessment-evidence-layout assessment-model-layout">
        ${passage(ctx, main, example, false)}
        <div>
          ${answerCard(ctx, 'Cyto’s example', example)}
          <button class="primary" type="button" data-assessment-practice>Practice with the saltier sample</button>
        </div>
      </div>
      <details class="assessment-review">
        <summary>Watch the students compare their notebook readings</summary>
        ${ctx.media?.('flow-notebook') ?? ''}
      </details>
    </section>`;
    ctx.root.querySelector('[data-assessment-practice]').onclick = () => {
      guided.stage = 'guided';
      ctx.save();
      renderCitation(ctx, 'assessment-heading');
    };
    focus(ctx.root, focusId);
    return;
  }
  const fresh = guided.stage === 'fresh';
  const source = fresh ? transfer : main;
  const draft = fresh ? (guided.freshDraft ??= {}) : guided.draft;
  const components = fresh ? source.components : guidedComponents;
  const workedAnswer = {
    claimText: guidedComponents.claim.options[1],
    measurementText: guidedComponents.measurement.options[1],
    reasoningText: guidedComponents.reasoning.options[1],
    citation: citationFor(main, 's9', main.version),
  };
  const worked = `<p>The saltier sample went from 5.00 g to 4.55 g, which is consistent with water leaving. If my claim focuses on wilting, I cite sentence ${workedAnswer.citation.number}.</p>
    <p><mark>${ctx.escape(workedAnswer.citation.text)}</mark></p>`;
  const solved = guided.stage === 'complete';
  const feedback = guided.feedback ? `<div class="assessment-feedback" id="evidence-feedback" tabindex="-1"><h3>${solved ? 'Evidence check' : 'Cyto’s feedback'}</h3><p role="status">${ctx.escape(guided.feedback)}</p>${solved ? `<p>${guided.diagnostics.score} of ${guided.diagnostics.total} evidence components met.</p>` : ''}
    ${hintMarkup(ctx, guided.hintCue)}</div>` : '';
  const optionalWorked = !fresh && guided.stage !== 'worked' && !solved
    ? `<details class="assessment-worked" data-model><summary>See Cyto model a citation</summary>${worked}</details>`
    : '';
  let interaction;
  if (solved) {
    const answer = guided.finalAnswer;
    const reviewedSource = answer?.passageId === transfer.sourceId ? transfer : main;
    const review = answer ? `<details class="assessment-review"><summary>Review your explanation and highlighted citation</summary>
      <div class="assessment-evidence-layout assessment-model-layout">${passage(ctx, reviewedSource, answer, false)}${answerCard(ctx, 'Your explanation', answer)}</div>
    </details>` : '';
    const design = ctx.state.lab?.design;
    const designDone = (design?.limitDone && design.result?.valid) || ctx.preview;
    interaction = `${review}<button type="button" class="primary" data-assessment-next="${designDone ? 'writing' : 'design'}">${designDone
      ? 'Write your evidence-based explanation' : 'Design your investigation'}</button>`;
  } else if (guided.stage === 'worked') {
    interaction = `<div class="assessment-evidence-layout assessment-model-layout">${passage(ctx, main, workedAnswer, false)}
      <div>${answerCard(ctx, 'Worked example', workedAnswer)}
      <p>For the claim about water loss and pressure, sentence 8 directly links water leaving to lower turgor.</p>
      <button type="button" class="primary" data-assessment-fresh>Try a fresh example</button></div></div>`;
  } else {
    const measurement = fresh
      ? 'New leaf sample · 3.00 g before soaking · 2.76 g after blotting'
      : 'Saltier sample · 5.00 g before soaking · 4.55 g after blotting';
    const questions = fresh ? '' : readingQuestions(ctx, source.readingQuestions, guided);
    interaction = `<div class="assessment-stimulus"><p>${measurement}</p></div>${explanationForm(ctx, source, draft, 'Check my explanation', components, questions)}<button type="button" data-assessment-hint>Give me a hint</button>`;
  }
  ctx.root.innerHTML = `<section class="assessment">
    <p class="assessment-kicker">Field notebook</p>
    <h2 id="assessment-heading" tabindex="-1">${fresh ? 'Apply the evidence routine again' : 'Connect a measurement to a passage'}</h2>
    <p>${fresh ? 'Use the new passage and the mass reading to explain how water loss might affect the leaf.' : 'Use the saltier sample’s measurement and a sentence from the notebook to support a claim. Select a sentence to highlight and cite it.'}</p>
    ${optionalWorked}${feedback}${interaction}
    ${guided.hintCue || solved ? '<button type="button" data-citation-recheck>Try a fresh citation example</button>' : ''}
  </section>`;
  focus(ctx.root, focusId);
  const stopReading = () => ctx.root.querySelectorAll('audio').forEach(audio => audio.pause());
  const recheck = ctx.root.querySelector('[data-citation-recheck]');
  if (recheck) recheck.onclick = () => ctx.openPractice('citation', guided.hintCue);
  const advance = ctx.root.querySelector('[data-assessment-next]');
  if (advance) advance.onclick = () => { stopReading(); ctx.go(advance.dataset.assessmentNext); };
  const tryFresh = ctx.root.querySelector('[data-assessment-fresh]');
  if (tryFresh) {
    tryFresh.onclick = () => {
      guided.stage = 'fresh';
      guided.feedback = null;
      guided.hintCue = null;
      ctx.save();
      renderCitation(ctx, 'assessment-heading');
    };
  }
  if (solved || guided.stage === 'worked') return;
  const form = bindDraft(ctx, draft);
  const itemId = fresh ? 'guided-text-evidence-transfer' : 'guided-text-evidence';
  function logHelp(type, component, selection) {
    const entry = {type, component, itemId, beforeSubmission: guided.submissions + 1, ...(selection ? {selection} : {})};
    guided.help.push(entry);
    ctx.record({phase: 'citation', itemId, form: 'guided', attemptId: guided.attemptId, attempt: guided.submissions + 1, support: entry, answer: {...draft}, hintLevel: hintCount(), workedExample: workedSeen()});
  }
  const hintCount = () => guided.help.filter(event => event.itemId === itemId && event.type === 'hint').length;
  const workedSeen = () => guided.help.some(event => event.itemId === itemId && event.type === 'worked');
  const model = ctx.root.querySelector('[data-model]');
  if (model) {
    model.addEventListener('toggle', () => {
      if (model.open && !workedSeen()) logHelp('worked', 'citation');
    });
  }
  connectCitationFeedback(ctx, form, source, draft, {guided: !fresh}, selection => {
    if (!guided.help.some(entry => entry.itemId === itemId && entry.selection === selection)) {
      logHelp('hint', 'citation', selection);
    }
  });
  enableReadingCheck(ctx, source, guided);
  ctx.root.querySelector('[data-assessment-hint]').onclick = () => {
    const result = scoreExplanation(source, draft, !fresh);
    const component = Object.keys(result.components).find(key => !result.components[key]) ?? 'reasoning';
    guided.hintCue = citationHint(source, draft, result, !fresh) ?? 'cite-reasoning';
    guided.feedback = fresh
      ? 'Begin with the measured mass change. Find the passage sentence about what changes inside the cell as water leaves.'
      : guidedFeedback(source, draft, result);
    logHelp('hint', component);
    renderCitation(ctx, 'evidence-feedback');
    playHint(ctx.root, guided.hintCue);
  };
  form.onsubmit = event => {
    event.preventDefault();
    if (!ready(form, draft)) return;
    stopReading();
    const result = scoreExplanation(source, draft, !fresh);
    const correct = result.score === result.total;
    guided.hintCue = citationHint(source, draft, result, !fresh);
    guided.submissions += 1;
    if (!fresh) guided.mainSubmissions = (guided.mainSubmissions ?? 0) + 1;
    const answer = snapshot(source, components, draft);
    guided.firstOutcome ??= {answer, diagnostics: result, correct};
    if (correct || fresh) {
      guided.stage = 'complete';
      guided.finalAnswer = answer;
      guided.outcome = correct ? (guided.submissions === 1 && guided.help.length === 0 ? 'independent' : 'coached') : 'revisit';
      guided.feedback = correct
        ? 'Correct. Your claim, measurement, exact citation and reasoning work together. You can now use this routine in your own investigation.'
        : 'Needs review. Revisit the water-loss connection. In this example, mass fell from 3.00 g to 2.76 g. Sentence 5 explains how water loss can lower pressure.';
      guided.diagnostics = result;
    } else {
      guided.stage = guided.mainSubmissions >= 2 ? 'worked' : 'guided';
      guided.feedback = 'Not quite. Try again. '+guidedFeedback(source, draft, result);
      if (guided.stage === 'worked') logHelp('worked', 'reasoning');
    }
    ctx.record({phase: 'citation', itemId, form: 'guided', attemptId: guided.attemptId, attempt: guided.submissions, answer, correct, diagnostics: result, hintCue: guided.hintCue, hintLevel: hintCount(), workedExample: workedSeen(), outcome: guided.outcome});
    renderCitation(ctx, 'evidence-feedback');
    playHint(ctx.root, guided.hintCue);
  };
}

const readingPractice = {
  'cite-blot': {
    prompt: 'Why did the team use the same blotting procedure? Cite the sentence that explains why.',
    options: ['To reduce the effect of surface drops on the mass comparison.', 'To make both final masses equal.', 'To prevent water from crossing cell membranes.'],
    sentence: 's2', key: 0,
  },
  'cite-limits': {
    prompt: 'What can the team conclude about the marsh from this test? Cite the sentence that explains a limit.',
    options: ['The trial proves what caused every change in the marsh.', 'The trial supports one possible explanation, with other field causes still possible.', 'The trial measures the pressure directly in each field plant.'],
    sentence: 's6', key: 1,
  },
};

export function renderCitationPractice(ctx, session, next, finish) {
  const source = ctx.content.evidence.revisitForms[session.index];
  const draft = session.draft ??= {};
  const reading = readingPractice[session.topic];
  const accepted = reading?.sentence ?? source.components.citation.acceptedSentenceIds[0];
  const exampleCitation = citationFor(source, accepted, source.version);
  const correctAnswer = reading ? `<div class="assessment-worked"><h3>Worked answer</h3>
    <p>${ctx.escape(reading.options[reading.key])}</p>${quote(ctx, exampleCitation)}</div>`
    : answerCard(ctx, 'Worked answer', {
      claimText: source.components.claim.options[source.components.claim.key],
      measurementText: source.components.measurement.options[source.components.measurement.key],
      citation: exampleCitation,
      reasoningText: source.components.reasoning.options[source.components.reasoning.key],
    });
  const status = session.correct ? `<p role="status"><strong>${session.attempts === 1 && !session.citationSupport
    ? 'Correct on a fresh example.' : 'Correct after feedback.'}</strong></p>` : '';
  const reviewed = session.correct ? `<div class="assessment-evidence-layout assessment-model-layout">
    ${passage(ctx, source, draft, false)}<div class="assessment-quote">${quote(ctx, draft.citation)}</div>
  </div>` : '';
  const readingForm = reading ? `<form class="assessment-form">
    <div class="assessment-evidence-layout">${passage(ctx, source, draft)}
      ${choices(ctx, reading.options, 'readingResponse', 'Choose the supported explanation', draft.readingResponse)}
    </div>
    <p class="assessment-validation" role="status"></p><button type="submit" class="primary">Check my answer</button>
  </form>` : '';
  ctx.root.innerHTML = `<section class="assessment">
    <h1>Practice citing evidence</h1>
    <p>${ctx.escape(reading?.prompt ?? source.prompt)}</p>
    ${!reading ? `<div class="assessment-stimulus"><p>Before soaking · ${source.measuredEvidence.before.toFixed(2)} g.
      After blotting · ${source.measuredEvidence.after.toFixed(2)} g.</p></div>` : ''}
    ${status}${hintMarkup(ctx, session.hint)}
    ${session.attempts >= 2 && !session.correct ? correctAnswer : ''}
    ${session.correct ? reviewed : readingForm || explanationForm(ctx, source, draft, 'Check my explanation')}
    <div class="report-actions">
      ${session.attempts ? '<button type="button" data-citation-next-example>Try another fresh example</button>' : ''}
      <button type="button" data-finish-citation>Return to ${session.from === 'report' ? 'lab report' : 'the lesson'}</button>
    </div>
  </section>`;
  if (!session.correct) {
    const form = bindDraft(ctx, draft);
    connectCitationFeedback(ctx, form, source, draft, {reading: reading ?? null}, () => {
      if (!session.citationSupport) {
        session.citationSupport = true;
        ctx.save();
      }
    });
    form.onsubmit = event => {
      event.preventDefault();
      if (!ready(form, draft)) return;
      const result = reading ? {
        components: {
          readingResponse: draft.readingResponse === reading.key,
          citation: draft.citation.sourceId === exampleCitation.sourceId &&
            draft.citation.version === exampleCitation.version && draft.citation.sentenceId === exampleCitation.sentenceId &&
            draft.citation.number === exampleCitation.number && draft.citation.text === exampleCitation.text,
        },
      } : scoreExplanation(source, draft);
      const correct = Object.values(result.components).every(Boolean);
      const hint = correct ? null : reading ? session.topic : citationHint(source, draft, result);
      ctx.root.querySelectorAll('audio').forEach(audio => audio.pause());
      recordPractice(ctx, session, reading ? {...draft} : snapshot(source, source.components, draft), correct, hint, result);
      renderCitationPractice(ctx, session, next, finish);
      ctx.root.focus();
      playHint(ctx.root, hint);
    };
  }
  ctx.root.querySelector('[data-citation-next-example]')?.addEventListener('click', next);
  ctx.root.querySelector('[data-finish-citation]').onclick = finish;
}

function modelChoices(ctx, item, draft) {
  const map = {
    A: [[0, 0], [1, 1], [1, 0], [2, 2]],
    B: [[0, 0], [1, 1], [0, 1], [2, 2]],
  };
  const [direction, concentration] = map[item.form][item.key];
  const isCorrect = draft.direction === direction && draft.concentration === concentration;
  return {
    correct: isCorrect,
    markup: `${choices(ctx, ['Left', 'Right', 'Balanced'], 'direction', 'Initial net water movement', draft.direction)}
      ${choices(ctx, ['Left', 'Right', 'Equal'], 'concentration', 'More concentrated side', draft.concentration)}`,
  };
}

function stimulus(ctx, item) {
  const s = item.stimulus;
  if (item.skill === 'mechanism') {
    const side = (label, units) => `<div class="assessment-compartment"><strong>${label}</strong><div aria-hidden="true" class="assessment-solute">${'<i></i>'.repeat(units)}</div><span>${units} solute units</span></div>`;
    return `<figure class="assessment-stimulus">
      <div class="assessment-compartments">${side('Left', s.leftSoluteUnits)}${side('Right', s.rightSoluteUnits)}</div>
      <figcaption>Both compartments start with the same volume. The membrane allows water through and blocks this solute. Start before pressure differences matter.</figcaption>
    </figure>`;
  }
  if (item.skill === 'evidence') {
    return `<div class="assessment-stimulus"><dl class="assessment-masses">
      <div><dt>Initial mass</dt><dd>${s.initialMass.toFixed(2)} g</dd></div><div><dt>Final mass</dt><dd>${s.finalMass.toFixed(2)} g</dd></div>
    </dl><p>${s.blotting ? 'Both masses reflect the same blotting procedure.' : 'The conditions were stable and the balance was precise enough for this question.'}</p></div>`;
  }
  return `<div class="assessment-stimulus"><p>${ctx.escape(s.plan ?? s.question)}</p><p>${s.modelValidatedDuration ? `The preset simulation supports ${s.modelValidatedDuration}-minute experiments.` : ctx.escape(s.available)}</p></div>`;
}

export function renderExit(ctx, focusId) {
  ctx.root.querySelector('audio')?.pause();
  const data = session(ctx);
  const bank = ctx.content.exit;
  const formId = data.activeExit?.form ?? data.requestedForm ?? 'A';
  if (data.attempts.some(attempt => attempt.form === formId)) {
    ctx.root.innerHTML = '<section class="assessment"><h2>Exit form complete</h2><p>Your original result is saved.</p><button type="button" class="primary">Open lab report</button></section>';
    ctx.root.querySelector('button').onclick = () => ctx.go('report');
    return;
  }
  const active = data.activeExit ??= {attemptId: attemptId(), form: formId, index: 0, draft: {}, items: []};
  delete data.requestedForm;
  const items = bank.items.filter(item => item.form === active.form);
  const item = items[active.index];
  const draft = active.draft;
  const version = ctx.content.evidence.version;
  const itemSource = ctx.content.evidence.independentForms.find(source => source.form === active.form);
  const passageSource = {...itemSource, version};
  const usePassage = item.skill === 'homeostasis';
  const submitLabel = active.index === items.length - 1 ? 'Submit exit check' : 'Save answer and continue';
  const regularChoices = () => item.skill === 'mechanism'
    ? modelChoices(ctx, item, draft).markup
    : choices(ctx, item.options, 'selected', 'Choose one answer', draft.selected);
  const taskMarkup = usePassage
    ? `<div class="assessment-stimulus"><p>A different simulated sample went from ${itemSource.measuredEvidence.before.toFixed(2)} g to ${itemSource.measuredEvidence.after.toFixed(2)} g after treatment.</p></div>${explanationForm(ctx, passageSource, draft, submitLabel)}`
    : `${stimulus(ctx, item)}<form class="assessment-form">${regularChoices()}<button type="submit" class="primary">${submitLabel}</button></form>`;
  ctx.root.innerHTML = `<section class="assessment">
    <p class="assessment-kicker">${active.form === 'B' ? 'Delayed check' : 'Independent exit check'} · Task ${active.index + 1} of ${items.length}</p>
    <h2 id="assessment-heading" tabindex="-1">${ctx.escape(item.prompt)}</h2>
    <p>Use the information on this task. You can review your results after all four responses are submitted.</p>
    ${taskMarkup}
  </section>`;
  ctx.save();
  focus(ctx.root, focusId);
  const form = bindDraft(ctx, draft);
  if (usePassage) enablePassage(ctx, passageSource, draft);
  form.onsubmit = event => {
    event.preventDefault();
    if (usePassage && !ready(form, draft)) return;
    ctx.root.querySelector('audio')?.pause();
    const diagnostics = usePassage ? scoreExplanation(passageSource, draft) : null;
    const correct = usePassage
      ? diagnostics.score === diagnostics.total
      : item.skill === 'mechanism'
        ? modelChoices(ctx, item, draft).correct
        : draft.selected === item.key;
    const answer = usePassage ? snapshot(passageSource, passageSource.components, draft) : {...draft};
    const explanation = usePassage
      ? `The sample fell from ${itemSource.measuredEvidence.before.toFixed(2)} g to ${itemSource.measuredEvidence.after.toFixed(2)} g. The mass loss is consistent with water leaving. Sentence 2 connects water loss to lower pressure, which can reduce support.`
      : item.rationale;
    active.items.push({id: item.id, skill: item.skill, correct, explanation, answer, diagnostics});
    active.index += 1;
    active.draft = {};
    const finished = active.index === items.length;
    if (finished) {
      data.attempts.push({
        attemptId: active.attemptId,
        form: active.form,
        score: active.items.filter(result => result.correct).length,
        total: items.length,
        diagnostics,
        completedAt: new Date().toISOString(),
        items: active.items,
      });
      delete data.activeExit;
    }
    ctx.record({phase: 'exit', itemId: item.id, form: item.form, attemptId: active.attemptId, attempt: 1, answer, correct, diagnostics, hintLevel: 0, workedExample: false});
    if (finished) ctx.go('report');
    else renderExit(ctx, 'assessment-heading');
  };
}

export function assessmentSummary(state) {
  const data = state.assessment;
  return {attempts: data?.attempts ?? [], guided: data?.guided ?? null};
}
