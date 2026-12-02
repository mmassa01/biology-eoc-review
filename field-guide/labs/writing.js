import { citationFor, enablePassage, passage } from './assessment.js?v=blackboards1';
import { runComparison } from './lab.js?v=blackboards1';

const cupLabels = ['A', 'B', 'C'];
const formatMass = value => value.toFixed(2);

export function writingDataset(state, model) {
  const recorded = state.lab?.design?.result;
  const hasTrial = recorded?.valid && recorded.rows?.length === 3 && recorded.rows.every(row =>
    Number.isFinite(row.salt) && row.samples?.length === 3 && row.samples.every(sample =>
      Number.isInteger(sample.rep) && Number.isFinite(sample.before) && Number.isFinite(sample.after)));
  const result = hasTrial ? recorded : runComparison(model, {
    question: 'concentration', variable: 'salt', measure: 'mass', tissue: 'matched',
    salts: [0, 1, 3], times: Array(3).fill(model.durationMinutes),
  });
  const kind = hasTrial ? 'trial' : 'example';
  const groups = result.rows.map(({ salt, samples }, index) => ({
    cup: cupLabels[index], salt,
    samples: samples.map(({ rep, before, after }) => ({ id: `${cupLabels[index]}${rep}`, salt, rep, before, after })),
  }));
  const key = JSON.stringify([kind, ...groups]);
  return { kind, groups, key };
}

export function writingSample(dataset, sampleId) {
  const selected = dataset.groups.flatMap(group => group.samples).find(sample => sample.id === sampleId);
  const highest = dataset.groups.reduce((best, group) => best.salt > group.salt ? best : group);
  return selected ?? highest.samples[1];
}

const evidenceFeedback = {
  s1: 'This describes the field observation. Look for the explanation of what changes inside a cell or how a change in pressure affects the leaf.',
  s2: 'This introduces the research question. Find a sentence that helps answer it.',
  s3: 'This describes how the comparison was made fair. Find evidence that explains the loss of support.',
  s4: 'This identifies parts of the cell. Which sentence says how water loss changes the pressure against the wall?',
  s5: 'This defines turgor. Find a sentence that explains when turgor drops or what happens to the leaf when it drops.',
  s6: 'This describes water movement in both directions. Find the sentence that tells you what can happen when more water leaves than enters.',
  s7: 'This explains what happens when water enters. Look for the sentence that matches what happens when water leaves.',
  s8: 'This supports the link from water loss to lower turgor. In your own words, connect the drop in pressure to a blade losing support.',
  s9: 'This supports the link from lower turgor to a drooping blade. In your own words, connect the mass loss to the drop in pressure.',
  s10: 'This helps explain what a balance measures. For the required citation, use a sentence that explains how pressure changes or how pressure supports a leaf.',
  s11: 'This helps you qualify the claim about the marsh. Add a citation that explains how water loss could make a leaf droop.',
};

const massNumber = '(\\d+(?:[.,]\\d+)?)';
const grams = 'g(?:rams?)?\\b';
const mechanismOptions = [
  ['pressure','Net water loss can lower turgor, so the leaf has less support.'],
  ['wall','Water leaving the cell dissolves the cell wall.'],
  ['gain','Wilting means the vacuole gained water and pressure rose.'],
];
const massValue = text => Number(text.replace(',', '.'));

function checkParagraph(paragraph, sample, sentenceNumber) {
  const paired = [...paragraph.matchAll(new RegExp(`\\b${massNumber}\\s*(?:${grams})?\\s*(?:to|→)\\s*${massNumber}\\s*${grams}`, 'gi'))];
  const massMentions = [...paragraph.matchAll(new RegExp(`\\b${massNumber}\\s*${grams}`, 'gi'))].map(match => massValue(match[1]));
  const pairMatches = (match, first, second) => massValue(match[1]) === first && massValue(match[2]) === second;
  const correctPair = paired.some(match => pairMatches(match, sample.before, sample.after));
  const reversedPair = sample.before !== sample.after && !correctPair && paired.some(match => pairMatches(match, sample.after, sample.before));
  const mentionsBoth = massMentions.includes(sample.before) && massMentions.includes(sample.after);
  const paragraphMass = !reversedPair && (correctPair || mentionsBoth);
  const sentenceNumbers = [...paragraph.matchAll(/\bsentences?\s+(?:(?:no\.?|number)\s*|#\s*)?(\d+)\b/gi)].map(match => Number(match[1]));
  return {
    paragraphMass,
    paragraphCitation: Boolean(sentenceNumber && sentenceNumbers.includes(sentenceNumber)),
    paragraphMassFeedback: reversedPair
      ? `Your paragraph gives the readings in reverse order for ${sample.id}. Start with the before mass and then give its after mass.`
      : paragraphMass
        ? `Your paragraph includes both readings for ${sample.id}. Read your sentence back to make sure it describes the change accurately.`
        : `State ${sample.id}’s before and after readings in your paragraph, including the unit g.`,
  };
}

export function checkWriting(source, draft, sample) {
  const numberMatches = (value, expected) => String(value ?? '').trim() !== '' && Number(value) === expected;
  const before = numberMatches(draft.before, sample.before);
  const after = numberMatches(draft.after, sample.after);
  const canonical = citationFor(source, draft.citation?.sentenceId, source.version ?? 1);
  const exactCitation = canonical && Object.keys(canonical).every(key => canonical[key] === draft.citation[key]);
  const relevant = Boolean(exactCitation && Object.values(source.acceptedEvidenceByClaim)
    .some(sentences => sentences.includes(canonical.sentenceId)));
  const measurement = before && after;
  const paragraph = checkParagraph(draft.paragraph ?? '', sample, exactCitation ? canonical.number : null);
  const observed = sample.after < sample.before ? 'The lower reading is consistent with net water loss.'
    : sample.after > sample.before ? 'The higher reading is consistent with net water gain. This sample alone offers no evidence of net loss.'
      : 'Starting and final readings are equal. This sample alone offers no evidence of net loss.';
  return {
    ...paragraph,
    mechanismChoice: draft.mechanism === 'pressure',
    paragraphMechanism: /\bwater\b/i.test(draft.paragraph ?? '') &&
      /\b(?:turgor|pressure)\b/i.test(draft.paragraph ?? '') &&
      /\b(?:wilt\w*|droop\w*|support|flaccid|limp)\b/i.test(draft.paragraph ?? ''),
    paragraphCitationFeedback: paragraph.paragraphCitation
      ? `Your paragraph names sentence ${canonical.number}. Explain what the sentence adds to your interpretation.`
      : exactCitation ? `Name your selected source explicitly in the paragraph. Write “sentence ${canonical.number}” when you refer to it.` : 'Select a sentence in the passage to check the reference in your paragraph.',
    checks: [measurement, relevant, paragraph.paragraphMass, paragraph.paragraphCitation].filter(Boolean).length,
    total: 4,
    measurement,
    relevant,
    measurementFeedback: measurement
      ? `${sample.id}’s readings match. ${observed}`
      : before
        ? `Your starting mass matches. Check the mass after soaking for ${sample.id}.`
        : after
          ? `Your final mass matches. Check the mass before soaking for ${sample.id}.`
          : `Check both masses for ${sample.id}. Put the mass before soaking first and the mass after soaking second.`,
    citationFeedback: exactCitation
      ? evidenceFeedback[canonical.sentenceId] ?? 'Choose a sentence that explains pressure or support.'
      : 'Select a sentence from the source to cite it.',
  };
}

export function writingSummary(state) {
  const writing = state.writing;
  return writing?.submission ? { ...writing.submission, attempts: writing.attempts } : null;
}

export function writingSentences(paragraph) {
  const ends = Array.from(paragraph.matchAll(/[.!?]+[”"']?(?=\s|$)/g), match => match.index + match[0].length);
  if (ends.at(-1) !== paragraph.length) ends.push(paragraph.length);
  return ends.flatMap((end, index) => {
    const part = paragraph.slice(ends[index - 1] ?? 0, end);
    const text = part.trim();
    return text ? [{ text, start: end - part.trimStart().length, end: end - (part.length - part.trimEnd().length) }] : [];
  });
}

function submittedDraft(draft, submission, dataset, sample) {
  return submission && ['paragraph', 'before', 'after', 'mechanism'].every(key => draft[key] === submission[key])
    && draft.citation?.sentenceId === submission.citation.sentenceId
    && submission.dataset?.key === dataset.key && submission.sample?.id === sample.id;
}

function revisionMarkup(ctx, submission) {
  return `<section class="writing-revision" aria-labelledby="writing-review-heading">
    <h3 id="writing-review-heading">Review your reasoning</h3>
    <p>Choose a sentence that connects your evidence to the claim. Mark it for review or revise it.</p>
    <ul>
      <li><strong>Claim:</strong> Say what could have contributed to wilting.</li>
      <li><strong>Evidence:</strong> Use both mass readings and point to the passage sentence.</li>
      <li><strong>Reasoning:</strong> Connect water loss to lower pressure and reduced leaf support. Keep the conclusion within what the simulation can show.</li>
    </ul>
    <p data-writing-reasoning role="status">${submission.reasoningSentence ? `Marked for review: ${ctx.escape(submission.reasoningSentence)}` : 'No reasoning sentence marked yet.'}</p>
    <label for="writing-revision-sentence">Sentence to review or revise</label>
    <select id="writing-revision-sentence">
      <option value="">Choose a sentence</option>
      ${writingSentences(submission.paragraph).map(({text}, index) => `<option value="${index}">${index + 1}. ${ctx.escape(text.length > 68 ? `${text.slice(0, 65)}…` : text)}</option>`).join('')}
    </select>
    <div data-writing-replacement hidden>
      <button type="button" data-mark-reasoning>Mark as my reasoning sentence</button>
      <label for="writing-replacement">Revised sentence</label>
      <textarea id="writing-replacement" rows="3" maxlength="2500"></textarea>
      <p data-writing-revision-status role="status" class="assessment-validation"></p>
      <button type="button" data-apply-sentence>Replace sentence in my paragraph</button>
    </div>
  </section>`;
}

function workedParagraph(sample) {
  const change = sample.before > sample.after ? 'The decrease is consistent with net water loss.'
    : sample.before < sample.after ? 'This sample gained mass. Its readings provide no evidence of net water loss for this treatment.'
      : 'The mass stayed the same to the balance’s precision. This sample provides no evidence of net water loss for this treatment.';
  return `Saltier water could contribute to wilting. At ${sample.salt}% salt, sample ${sample.id} went from ${formatMass(sample.before)} g to ${formatMass(sample.after)} g. ${change} Sentence 8 explains that a vacuole can shrink and pressure can fall when water leaves. Lower pressure can leave a blade with less support. A real marsh can have several causes of wilting.`;
}

function writingFeedback(ctx, submission, isCurrent, fromReport) {
  const next = `<button type="button" class="primary" data-writing-continue>${fromReport ? 'Return to lab report' : 'Open EOC checkpoint'}</button>`;
  if (!isCurrent) return submission ? `<p>Your changes are saved. Submit your latest draft to check it.</p>${fromReport ? next : ''}` : '';
  const ready = submission.checks === submission.total && submission.mechanismChoice && submission.paragraphMechanism;
  return `<h2 id="writing-feedback-heading" tabindex="-1">Feedback on your explanation</h2>
    <p><strong>${ready ? 'Your evidence and reasoning checks passed.' : 'Not quite. Revise and check again.'}</strong></p>
    <p>The browser checked your recorded readings and selected source. It also looked for those numbers and the source sentence number in your paragraph. Review your reasoning below.</p>
    <ul class="writing-checks">
      <li><strong>${submission.measurement ? 'Lab numbers match' : 'Recheck the lab numbers'}</strong><p>${ctx.escape(submission.measurementFeedback)}</p></li>
      <li><strong>${submission.relevant ? 'Source sentence is relevant' : 'Choose a more relevant source sentence'}</strong><p>${ctx.escape(submission.citationFeedback)}</p></li>
      <li><strong>${submission.paragraphMass ? 'Both readings found in paragraph' : 'Recheck the readings in your paragraph'}</strong><p>${ctx.escape(submission.paragraphMassFeedback)}</p></li>
      <li><strong>${submission.paragraphCitation ? 'Source number found in paragraph' : 'Add the source number to your paragraph'}</strong><p>${ctx.escape(submission.paragraphCitationFeedback)}</p></li>
      <li><strong>${submission.mechanismChoice ? 'Correct reasoning choice' : 'Recheck the reasoning choice'}</strong><p>Connect net water loss to lower pressure and reduced leaf support.</p></li>
      <li><strong>${submission.paragraphMechanism ? 'Mechanism ideas found in your paragraph' : 'Explain the mechanism in your paragraph'}</strong><p>Describe how water movement changes pressure and affects leaf support. The check looks for ideas and you explain how they connect.</p></li>
    </ul>
    ${!ready ? window.BiologyBlackboard?.markup(!submission.relevant ? 'cite' : !submission.measurement || !submission.paragraphMass ? 'mass' : 'osmosis',{
      open:(ctx.state.writing?.attempts ?? 0)>=2,
      selected:submission.citation?.text,
      rows:submission.sample ? [[submission.dataset.kind === 'trial' ? 'Recorded sample '+submission.sample.id : 'Example sample '+submission.sample.id,formatMass(submission.sample.before)+' g to '+formatMass(submission.sample.after)+' g']] : []
    }) ?? '' : ''}
    ${revisionMarkup(ctx, submission)}
    <details class="assessment-review"><summary>Compare with a worked explanation</summary>
      <p>${ctx.escape(workedParagraph(submission.sample))}</p>
    </details>
    <div class="writing-actions"><button type="button" data-revise-writing>Revise my paragraph</button>${ready || fromReport ? next : ''}</div>`;
}

function selectedSource(ctx, citation) {
  return citation ? `<p><strong>Sentence ${citation.number}</strong> <q>${ctx.escape(citation.text)}</q></p>`
    : '<p>Choose a sentence from the passage to cite in your paragraph.</p>';
}

export function renderWriting(ctx) {
  const source = ctx.content.evidence.guided;
  const writing = ctx.state.writing ??= { draft: { paragraph: '', before: '', after: '' }, attempts: 0 };
  const draft = writing.draft;
  const fromReport = ctx.state.writingFromReport;
  const dataset = (fromReport && writing.submission?.dataset) || writingDataset(ctx.state, ctx.content.simulation);
  let sample = writingSample(dataset, draft.sampleId ?? (fromReport && writing.submission?.sample?.id));
  ctx.root.innerHTML = `<section class="assessment writing-activity">
    <h1>Write to the marsh field team</h1>
    <p><strong>Claim to support</strong> · Saltier water could contribute to wilting in marsh grass.</p>
    <form class="writing-form">
      <div class="writing-composer">
        <label class="writing-paragraph" for="writing-paragraph">Your evidence-based paragraph</label>
        <p id="writing-directions">Use one sample’s before and after masses and name the source by its sentence number. Explain how well your evidence supports the claim.</p>
        <textarea id="writing-paragraph" name="paragraph" aria-describedby="writing-directions writing-privacy" rows="6" maxlength="2500" required>${ctx.escape(draft.paragraph)}</textarea>
        <p data-writing-change role="status" class="writing-change"></p>
        <div class="writing-source-card">
          <div data-writing-source>${selectedSource(ctx, draft.citation)}</div>
          <button type="button" data-open-writing-source aria-controls="writing-notebook" aria-expanded="false">${draft.citation ? 'Review source passage' : 'Open passage and choose citation'}</button>
        </div>
        <fieldset class="assessment-field writing-sample"><legend>Sample to cite from the data</legend>
          <div class="sample-choices">${dataset.groups.flatMap(group => group.samples).map(piece => `<label><input type="radio" name="sampleId" value="${piece.id}"${piece.id === sample.id ? ' checked' : ''}> <span>Sample ${piece.id} · ${piece.salt}% salt</span></label>`).join('')}</div>
        </fieldset>
        <fieldset class="assessment-field writing-numbers"><legend>Record the readings for sample&nbsp;<span data-writing-mass-sample>${sample.id}</span></legend>
          <label>Before soaking (g)<input name="before" type="number" inputmode="decimal" min="0" step="any" value="${ctx.escape(draft.before)}" required></label>
          <label>After soaking (g)<input name="after" type="number" inputmode="decimal" min="0" step="any" value="${ctx.escape(draft.after)}" required></label>
        </fieldset>
        <fieldset class="assessment-field"><legend>If a saltier sample loses mass, which explanation connects that result to wilting?</legend>
          ${mechanismOptions.map(([key,label])=>`<label><input type="radio" name="mechanism" value="${key}"${draft.mechanism === key ? ' checked' : ''} required> ${label}</label>`).join('')}
        </fieldset>
        <button type="button" data-open-writing-data>See lab data</button>
        <p id="writing-privacy">Your submission stays in this browser. After submitting, you can check your evidence and revise your reasoning.</p>
        <p class="assessment-validation" id="writing-validation" role="status"></p>
        <button type="submit" class="primary">Submit explanation</button>
      </div>
      <div class="writing-references">
        <section class="writing-data" aria-labelledby="writing-data-title">
          <h2 id="writing-data-title" tabindex="-1">${dataset.kind === 'trial' ? 'Your recorded test results' : 'Example test results'}</h2>
          ${dataset.kind === 'example' ? '<p>This example uses the default treatments. Finish a valid Design a Test trial to use your own results here.</p>' : ''}
          <table><caption>Simulated masses before and after soaking</caption>
            <thead><tr><th scope="col">Sample</th><th scope="col">Salt</th><th scope="col">Before (g)</th><th scope="col">After (g)</th></tr></thead>
            ${dataset.groups.map(group => `<tbody>${group.samples.map(piece => `<tr data-writing-sample-row="${piece.id}" class="${piece.id === sample.id ? 'is-selected' : ''}">
              <th scope="row">${piece.id}<span data-writing-selected-note${piece.id === sample.id ? '' : ' hidden'}> (chosen)</span></th>
              <td>${piece.salt}%</td><td>${formatMass(piece.before)}</td><td>${formatMass(piece.after)}</td></tr>`).join('')}</tbody>`).join('')}
          </table>
          <p>Each cup had three tissue pieces. They soaked for the same time and were blotted before the final weighing.</p>
          <button type="button" data-back-to-readings>Return to my readings</button>
        </section>
        <details class="writing-notebook" id="writing-notebook">
          <summary>Field notebook passage</summary>
          ${passage(ctx, source, draft, true, 2)}
          <button type="button" data-back-to-paragraph>Return to my paragraph</button>
        </details>
      </div>
    </form>
    <section class="assessment-feedback writing-feedback" aria-label="Writing feedback" hidden></section>
  </section>`;

  const form = ctx.root.querySelector('.writing-form');
  const textarea = form.elements.paragraph;
  const validation = form.querySelector('#writing-validation');
  const feedback = ctx.root.querySelector('.writing-feedback');
  const notebook = form.querySelector('#writing-notebook');
  const sourceButton = form.querySelector('[data-open-writing-source]');
  const change = form.querySelector('[data-writing-change]');
  function openNotebook() {
    notebook.open = true;
    notebook.querySelector('summary').focus();
  }
  sourceButton.onclick = openNotebook;
  notebook.ontoggle = () => sourceButton.setAttribute('aria-expanded', String(notebook.open));
  form.querySelector('[data-open-writing-data]').onclick = () => form.querySelector('#writing-data-title').focus();
  form.querySelector('[data-back-to-readings]').onclick = () => form.elements.before.focus();
  form.querySelector('[data-back-to-paragraph]').onclick = () => textarea.focus();

  function showFeedback(focusHeading = false) {
    const current = submittedDraft(draft, writing.submission, dataset, sample);
    feedback.hidden = !writing.submission;
    feedback.innerHTML = writingFeedback(ctx, writing.submission, current, fromReport);
    const revise = feedback.querySelector('[data-revise-writing]');
    if (revise) revise.onclick = () => textarea.focus();
    const next = feedback.querySelector('[data-writing-continue]');
    if (next) next.onclick = () => {
      delete ctx.state.writingFromReport;
      ctx.go(fromReport ? 'report' : 'eoc');
    };
    const sentencePicker = feedback.querySelector('#writing-revision-sentence');
    if (sentencePicker) bindRevision(sentencePicker);
    if (focusHeading) feedback.querySelector('#writing-feedback-heading')?.focus();
  }

  function bindRevision(sentencePicker) {
    const sentences = writingSentences(draft.paragraph);
    const replacementPanel = feedback.querySelector('[data-writing-replacement]');
    const replacement = feedback.querySelector('#writing-replacement');
    const revisionStatus = feedback.querySelector('[data-writing-revision-status]');
    const chosen = () => sentences[sentencePicker.value];
    sentencePicker.onchange = () => {
      replacementPanel.hidden = !chosen();
      replacement.value = chosen()?.text ?? '';
      revisionStatus.textContent = '';
    };
    feedback.querySelector('[data-mark-reasoning]').onclick = () => {
      const sentence = chosen();
      if (!sentence) return;
      draft.reasoningSentence = writing.submission.reasoningSentence = sentence.text;
      feedback.querySelector('[data-writing-reasoning]').textContent = `Marked for review: ${sentence.text}`;
      ctx.save();
    };
    feedback.querySelector('[data-apply-sentence]').onclick = () => {
      const sentence = chosen();
      if (!sentence) return;
      const revised = replacement.value.trim();
      if (!revised || revised === sentence.text) {
        revisionStatus.textContent = 'Make a change to the selected sentence before replacing it.';
        replacement.focus();
        return;
      }
      const paragraph = draft.paragraph.slice(0, sentence.start) + revised + draft.paragraph.slice(sentence.end);
      if (paragraph.length > textarea.maxLength) {
        revisionStatus.textContent = 'Shorten the revision to keep the paragraph within 2,500 characters.';
        replacement.focus();
        return;
      }
      if (draft.reasoningSentence === sentence.text) draft.reasoningSentence = revised;
      draft.paragraph = paragraph;
      textarea.value = paragraph;
      ctx.save();
      showFeedback();
      change.textContent = 'Sentence replaced. Submit your revised paragraph when you are ready.';
      textarea.focus();
      textarea.setSelectionRange(sentence.start, sentence.start + revised.length);
    };
  }

  enablePassage(ctx, source, draft, () => {
    form.querySelector('[data-writing-source]').innerHTML = selectedSource(ctx, draft.citation);
    sourceButton.textContent = draft.citation ? 'Review source passage' : 'Open passage and choose citation';
    validation.textContent = '';
    showFeedback();
  });
  form.addEventListener('change', ({target}) => {
    if (target.name !== 'sampleId') return;
    sample = writingSample(dataset, target.value);
    draft.sampleId = sample.id;
    form.querySelector('[data-writing-mass-sample]').textContent = sample.id;
    form.querySelectorAll('[data-writing-sample-row]').forEach(row => {
      const chosen = row.dataset.writingSampleRow === sample.id;
      row.classList.toggle('is-selected', chosen);
      row.querySelector('[data-writing-selected-note]').hidden = !chosen;
    });
    ctx.save();
    showFeedback();
  });
  const writingFields = new Set(['before', 'after', 'paragraph', 'mechanism']);
  form.addEventListener('input', ({target}) => {
    if (!writingFields.has(target.name)) return;
    draft[target.name] = target.value;
    if (target.name === 'paragraph' && draft.reasoningSentence && !writingSentences(draft.paragraph).some(sentence => sentence.text === draft.reasoningSentence)) {
      delete draft.reasoningSentence;
    }
    validation.textContent = '';
    ctx.save();
    showFeedback();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!draft.citation) {
      validation.textContent = 'Select a sentence in the passage to cite it before submitting.';
      openNotebook();
      return;
    }
    if (!draft.paragraph.trim()) {
      validation.textContent = 'Write your own explanation before submitting.';
      textarea.focus();
      return;
    }
    if (!submittedDraft(draft, writing.submission, dataset, sample)) {
      const { paragraph, before, after, citation, reasoningSentence, mechanism } = draft;
      writing.attempts += 1;
      writing.submission = { paragraph, before, after, mechanism, citation: { ...citation }, sample, dataset,
        ...(reasoningSentence ? { reasoningSentence } : {}), ...checkWriting(source, draft, sample) };
      ctx.save();
    }
    validation.textContent = '';
    change.textContent = '';
    showFeedback(true);
  });
  showFeedback();
}
