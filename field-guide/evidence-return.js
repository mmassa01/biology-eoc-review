(() => {
  'use strict';

  const escape = value => String(value).replace(/[&<>"']/g, character =>
    ({'&':'&amp;', '<':'&lt;', '>':'&gt;', "'":'&#39;'})[character]);
  const base = 'assets/investigations';

  function finch(run, trial) {
    const {deep, shallow, offspringSample} = trial.counts;
    return `<section class="evidence-return evidence-return--finch" aria-labelledby="evidence-return-title">
      <h3 id="evidence-return-title" tabindex="-1">Back to the hard seeds</h3>
      <p>What happened between the first feeding and the next generation? Follow your matched results from left to right.</p>
      <div class="evidence-return-grid">
        <figure class="evidence-return-clue">
          <video controls playsinline preload="none" aria-label="Replay the seed clue with Voicebox"
            poster="${base}/evolution/finch-return.webp" src="${base}/evolution/finch-return.mp4">
            <track default kind="captions" srclang="en" label="English" src="${base}/evolution/finch-return.vtt">
          </video>
          <figcaption>American goldfinch feeding · The counts come from your ground finch simulation.</figcaption>
        </figure>
        <ul class="evidence-finch-runs" aria-label="Your matched runs">
        ${run.rows.map(([label, survivedDeep, survivedShallow, deepOffspring])=>`<li>
          <h4>${escape(label)}</h4>
          <dl>
            <div><dt>Starting adults</dt><dd>${deep} deep<br>${shallow} shallow</dd></div>
            <div><dt>Survivors</dt><dd>${escape(survivedDeep)} deep<br>${escape(survivedShallow)} shallow</dd></div>
            <div><dt>Offspring</dt><dd>${escape(deepOffspring)} of ${offspringSample} deep</dd></div>
          </dl>
        </li>`).join('')}
        </ul>
      </div>
      <p class="evidence-return-question">Compare the soft and hard seed groups. Which change in who survived helps explain the difference among their young?</p>
    </section>`;
  }

  function wingprint(run) {
    return `<section class="evidence-return evidence-return--wings" aria-labelledby="evidence-return-title">
      <h3 id="evidence-return-title" tabindex="-1">Back to the flowers</h3>
      <p>The monarch and the bumblebee both visited flowers. Now compare what you recorded on the same part of each wing.</p>
      <div class="evidence-return-grid">
        <div class="evidence-return-clue">
          <div class="evidence-wing-photos">
            <figure><img src="${base}/classification/wingprint-monarch.webp" width="640" height="360" alt="Monarch on a flower."><figcaption>Monarch</figcaption></figure>
            <figure><img src="${base}/classification/wingprint-bee.webp" width="640" height="360" alt="Bumblebee among flowers."><figcaption>Bumblebee</figcaption></figure>
          </div>
          <audio controls preload="none" aria-label="Hear how to compare the opening clue and wing scans" src="${base}/classification/wingprint-return.mp3"></audio>
        </div>
        <div>
          <h4>Your matched scans</h4>
          <p class="evidence-return-note">Surface drawings summarize your simulated observations.</p>
          <ul class="evidence-wing-scans">
            ${run.rows.map(([name, magnification, , surface])=>`<li>
              <div class="evidence-wing-surface${surface === 'Overlapping scales present' ? ' evidence-wing-surface--scales' : ''}" aria-hidden="true"></div>
              <strong>${escape(name)} · ${escape(magnification)}</strong>
              <span>${escape(surface)}</span>
            </li>`).join('')}
          </ul>
        </div>
      </div>
      <p class="evidence-return-question">Which two insects would you put closest together in the museum tree? What did you see on their wings that changed or confirmed your first guess?</p>
    </section>`;
  }

  function render(id, run, trial) {
    if (!run || !trial.answerIds.includes(run.id)) return '';
    if (id === 'evolution') return finch(run, trial);
    if (id === 'classification') return wingprint(run);
    return '';
  }

  window.LabEvidenceReturn = {render};
})();
