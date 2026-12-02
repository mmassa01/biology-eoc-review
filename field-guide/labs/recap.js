const narration = 'assets/production/marsh-recap-voicebox.mp3?v=story1';
const backdrop = (name, poster = name) => `<video src="assets/production/${name}.mp4" poster="assets/production/${poster}.webp"
  preload="none" muted playsinline data-media-companion aria-hidden="true"></video>`;

const chapters = {
  field: {
    title: 'A clue at the creek',
    takeaway: 'Start with what you can observe.',
    visual: `<div class="recap-field">
      ${backdrop('flow-lab-field')}
      <div><span>Field observation</span><strong>Wet roots. Drooping blades.</strong></div>
    </div>`,
    source: 'Field briefing',
    note: 'Students observed drooping blades in wet mud after the tide. Their observation suggests a question about salinity that can be tested.',
  },
  cell: {
    title: 'Follow the water',
    takeaway: 'Less water in the vacuole can mean less support.',
    visual: `<div class="recap-field">
      ${backdrop('microscope-model-right', 'microscope-model')}
    </div>`,
    source: 'Osmosis lesson and the field notebook',
    note: 'Water still crosses the cell membrane in both directions. When more water leaves than enters, the vacuole can shrink and turgor can fall while the wall keeps its shape.',
  },
  bench: {
    title: 'What the scale showed',
    takeaway: 'Compare the before and after measurements.',
    visual: `<div class="recap-overlay">${backdrop('flow-lab-reweigh')}<div class="recap-results" aria-hidden="true">
      <div class="recap-result fresh"><span>Fresh water · 0% salt</span><strong>5.00 → 5.40 g</strong><b>+8%</b><div class="recap-bar"><i></i></div></div>
      <div class="recap-result salty"><span>Saltier water · 3% salt</span><strong>5.00 → 4.55 g</strong><b>−9%</b><div class="recap-bar"><i></i></div></div>
      <p>Change in mass · Simulated data</p>
    </div></div>`,
    source: 'Guided lab · Simulated measurements',
    note: 'Sample A gained 0.40 grams. Sample B lost 0.45 grams. Mass change is indirect evidence about net water movement.',
  },
  design: {
    title: 'Make the comparison fair',
    takeaway: 'Change the salt concentration and hold the other conditions steady.',
    visual: `<div class="recap-overlay">${backdrop('flow-lab-samples')}<div class="recap-design" aria-hidden="true">
      <div class="recap-variable"><span>Change</span><strong>Salt concentration</strong><p>0% · 1% · 3%</p></div>
      <div class="recap-controls"><span>Keep the same</span><strong>Matched tissue</strong><ul><li>Soak time &amp; temperature</li><li>Solution volume</li><li>Blotting procedure</li></ul></div>
    </div></div>`,
    source: 'Design a test',
    note: 'Vary concentration, control the other conditions, and repeat with matched samples to check how consistent the pattern is.',
  },
  writing: {
    title: 'Put the evidence together',
    takeaway: 'Use the numbers and a relevant sentence to support a claim.',
    visual: `<div class="recap-overlay">${backdrop('flow-lab-notebook')}<div class="recap-writing" aria-hidden="true">
      <div><b>Claim</b><span>Saltier water could contribute to wilting.</span></div>
      <div><b>Data + source</b><span>5.00 → 4.55 g + field notebook sentence 8</span></div>
      <div><b>Reasoning</b><span>Less water → lower turgor → less support</span></div>
    </div></div>`,
    source: 'Why did the marsh grass wilt? · Sentence 8',
    quote: 'When more water leaves than enters, the vacuole can shrink and turgor can fall, even as the cell wall keeps its shape.',
    note: 'Explain what connects your cited sentence to the change in mass. A field investigation would need to consider other possible causes of wilting as well.',
  },
};

function setupPlayer(section, data, escape) {
  const audio = section.querySelector('audio');
  const stage = section.querySelector('.recap-stage');
  const notes = section.querySelector('.recap-notes');
  const buttons = [...section.querySelectorAll('[data-recap-chapter]')];
  const captions = section.querySelector('.recap-caption');
  const motionAllowed = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = -1;
  let pendingStart;
  let browsingChapters = false;

  function syncField() {
    const clip = stage.querySelector('video');
    if (!clip) return;
    clip.playbackRate = .7;
    if (audio.paused || audio.ended || audio.seeking || !motionAllowed) clip.pause();
    else if (!clip.ended) clip.play().catch(() => {});
  }

  function show(index) {
    if (index === current) return;
    current = index;
    const { id, text } = data.segments[index];
    const chapter = chapters[id];
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    stage.querySelector('video')?.pause();
    stage.dataset.scene = id;
    stage.innerHTML = chapter.visual;
    notes.innerHTML = `<h3>${chapter.title}</h3><p class="recap-takeaway">${chapter.takeaway}</p>
      <p>${chapter.note}</p>${chapter.quote ? `<blockquote>${chapter.quote}</blockquote>` : ''}
      <p class="recap-source">${chapter.source}</p>`;
    captions.innerHTML = escape(text);
    syncField();
  }

  function update() {
    if (pendingStart != null || audio.seeking) return;
    const index = data.segments.findLastIndex(cue => cue.start <= audio.currentTime + 0.01);
    show(Math.max(0, index));
    const cue = data.segments[current];
    const progress = browsingChapters && audio.paused ? 1
      : Math.max(0, Math.min(1, (audio.currentTime - cue.start) / (cue.end - cue.start)));
    stage.style.setProperty('--recap-progress', motionAllowed ? progress : 1);
  }

  audio.addEventListener('timeupdate', update);
  audio.addEventListener('play', () => {
    browsingChapters = false;
    update();
    syncField();
  });
  audio.addEventListener('seeking', syncField);
  audio.addEventListener('seeked', () => {
    update();
    syncField();
  });
  audio.addEventListener('pause', syncField);
  audio.addEventListener('ended', syncField);
  audio.addEventListener('loadedmetadata', () => {
    if (pendingStart == null) return;
    audio.currentTime = pendingStart;
    pendingStart = undefined;
    update();
  });
  audio.addEventListener('error', () => {
    section.querySelector('.recap-status').textContent = 'Narration is unavailable. You can still move through the chapters and read the transcript.';
  });
  buttons.forEach((button, index) => button.addEventListener('click', () => {
    const { start } = data.segments[index];
    browsingChapters = true;
    show(index);
    if (audio.readyState > 0) audio.currentTime = start;
    else pendingStart = start;
    if (audio.paused) {
      stage.style.setProperty('--recap-progress', 1);
    }
  }));
  update();
}

export function renderRecap(ctx) {
  const section = document.createElement('section');
  section.className = 'marsh-recap';
  const followUpDone = ctx.state.assessment?.attempts?.some(attempt => attempt.form === 'B');
  section.innerHTML = `<h1>Marsh Rescue in review</h1>
    <section class="recap-retrieval" aria-labelledby="recap-question">
      <h2 id="recap-question">Why might marsh grass wilt even in wet mud?</h2>
      <p>Before looking back at the lesson, recall what happened to the sample in saltier water and explain what might happen inside its cells.</p>
      <label for="recap-response">Explain it in one or two sentences, or say it to yourself.</label>
      <textarea id="recap-response" rows="2" maxlength="1000" placeholder="Your explanation (optional)"></textarea>
      <button type="button" data-recap-compare aria-controls="recap-explanation" aria-expanded="false">Compare with the explanation</button>
      <div class="recap-explanation" id="recap-explanation" hidden>
        <h3 tabindex="-1">Check the links in your explanation</h3>
        <ul>
          <li>The saltier sample fell from 5.00 to 4.55 grams. That is indirect evidence of net water loss.</li>
          <li>When more water leaves a plant cell than enters, its vacuole can shrink and turgor can fall.</li>
          <li>With less turgor, the leaf tissue has less support and can droop.</li>
        </ul>
        <p>Which link could you add or make clearer? This simulation supports one possible cause. A field investigation could test other explanations.</p>
      </div>
    </section>
    <button class="primary recap-open" type="button" data-recap-open>Open the animated overview</button>
    <section class="recap-overview" aria-labelledby="recap-overview-heading" hidden>
      <h2 id="recap-overview-heading" tabindex="-1">Follow the clues from creek to cell</h2>
      <p>Play the narrated overview or use the chapter buttons to review at your own pace.</p>
      <div class="recap-player"><p class="recap-status" role="status">Loading the overview…</p></div>
    </section>
    <section class="recap-return" aria-labelledby="recap-return-heading">
      <h2 id="recap-return-heading">${followUpDone ? 'See your two independent checks' : 'Come back in about a week'}</h2>
      <p>${followUpDone ? 'Your lab report shows the original and follow-up results separately.'
        : 'Choose Open parallel check in your lab report for a fresh case. Try it from memory, then check the feedback. Your original result stays in the report.'}</p>
      <button type="button" data-recap-report>Back to lab report</button>
    </section>`;
  ctx.root.append(section);
  const response = section.querySelector('#recap-response');
  response.value = ctx.state.recapResponse ?? '';
  response.addEventListener('input', () => {
    ctx.state.recapResponse = response.value;
    ctx.save();
  });
  const compare = section.querySelector('[data-recap-compare]');
  const explanation = section.querySelector('#recap-explanation');
  compare.addEventListener('click', () => {
    explanation.hidden = !explanation.hidden;
    compare.setAttribute('aria-expanded', String(!explanation.hidden));
    compare.textContent = explanation.hidden ? 'Compare with the explanation' : 'Hide the explanation';
    if (!explanation.hidden) explanation.querySelector('h3').focus();
  });
  const open = section.querySelector('[data-recap-open]');
  const overview = section.querySelector('.recap-overview');
  open.addEventListener('click', () => {
    overview.hidden = false;
    open.hidden = true;
    overview.querySelector('h2').focus();
    loadOverview(ctx, section);
  });
  section.querySelector('[data-recap-report]').addEventListener('click', () => ctx.go('report'));
}

let seekableNarration;

function loadNarration() {
  // Some static hosts omit byte ranges on a first visit, before the service worker is ready.
  seekableNarration ??= fetch(narration)
    .then(response => {
      if (!response.ok) throw new Error('Narration unavailable');
      return response.blob();
    })
    .then(blob => URL.createObjectURL(blob))
    .catch(() => {
      seekableNarration = undefined;
      return narration;
    });
  return seekableNarration;
}

async function loadOverview(ctx, section) {
  const player = section.querySelector('.recap-player');
  try {
    const [response, audioSource] = await Promise.all([fetch('content/marsh-recap.json?v=story1'), loadNarration()]);
    if (!response.ok) throw new Error('Recap unavailable');
    const data = await response.json();
    if (!section.isConnected) return;
    const seconds = Math.round(data.duration);
    player.innerHTML = `<div class="recap-stage" aria-hidden="true"></div>
      <div class="recap-audio"><label for="marsh-overview-voice">Play the narrated overview · ${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}</label>
        <audio id="marsh-overview-voice" controls preload="metadata" src="${audioSource}" aria-label="Play the narrated overview"></audio>
        <p class="recap-status" role="status"></p></div>
      <nav class="recap-chapters" aria-label="Overview chapters">
        ${data.segments.map(({id}) => `<button type="button" data-recap-chapter="${id}" aria-pressed="false">${chapters[id].title}</button>`).join('')}
      </nav>
      <div class="recap-notes"></div>
      <details class="recap-transcript"><summary>Read the narration</summary>
        <p class="recap-caption"></p>
        <details><summary>Read all chapters</summary>
          ${data.segments.map(({id, text}) => `<h4>${chapters[id].title}</h4><p>${ctx.escape(text)}</p>`).join('')}
        </details>
      </details>`;
    setupPlayer(section, data, ctx.escape);
  } catch {
    player.innerHTML = `<p role="status">The audio overview is unavailable. Read the investigation recap here.</p>
      ${Object.values(chapters).map(chapter => `<h3>${chapter.title}</h3><p>${chapter.note}</p>`).join('')}`;
  }
}
