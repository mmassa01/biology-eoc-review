const cacheName = 'cyto-lab-marsh-rescue-1.37.0';
const appFiles = [
  './assets/production/pea-results-return-voicebox.mp3',
  ...['mp4','vtt','webp'].map(ext => `./assets/production/05-evidence-recap-voicebox.${ext}?v=marsh-return1`),
  './mission-brief.css?v=missions1', './mission-brief.js?v=missions1',
  './assets/production/brief-marsh.webp', './assets/production/brief-marsh.mp3',
  './assets/production/brief-peas.webp', './assets/production/brief-peas.mp3',
  './assets/production/01-marsh-rescue-cinematic.mp4?v=story1',
  './assets/production/01-marsh-rescue-cinematic.vtt?v=story1',
  './assets/production/01-marsh-rescue-poster.webp?v=story1',
  './assets/production/02-follow-the-water-gemini-poster.webp?v=story1',
  './assets/production/02-follow-the-water-gemini.mp4?v=story1',
  './assets/production/02-follow-the-water-gemini.vtt?v=story1',
  './assets/production/04-fair-test-voicebox.mp4?v=story1',
  './assets/production/04-fair-test-voicebox.vtt?v=story1',
  './assets/production/04-fair-test-voicebox.webp?v=story1',
  './assets/production/05-evidence-recap-voicebox.mp4?v=story1',
  './assets/production/05-evidence-recap-voicebox.vtt?v=story1',
  './assets/production/05-evidence-recap-voicebox.webp?v=story1',
  './assets/production/cell-water-loss.mp4?v=story1',
  './assets/production/cell-water-loss.vtt?v=story1',
  './assets/production/cell-water-loss.webp?v=story1',
  './assets/production/flow-lab-overview.mp4?v=story1',
  './assets/production/flow-lab-overview.vtt?v=story1',
  './assets/production/flow-lab-overview.webp?v=story1',
  './assets/production/marsh-recap-voicebox.mp3?v=story1',
  './assets/production/pea-film-green-clue.webp?v=story1',
  './assets/production/pea-film-green.mp4?v=story1',
  './assets/production/pea-film-green.vtt?v=story1',
  './assets/production/pea-film-green.webp?v=story1',
  './assets/production/pea-film-square.mp4?v=story1',
  './assets/production/pea-film-square.vtt?v=story1',
  './assets/production/pea-film-square.webp?v=story1',
  './assets/production/pea-film-yellow.mp4?v=story1',
  './assets/production/pea-film-yellow.vtt?v=story1',
  './assets/production/pea-film-yellow.webp?v=story1',
  './assets/production/pea-garden.mp4?v=story1',
  './assets/production/pea-garden.vtt?v=story1',
  './assets/production/pea-garden.webp?v=story1',
  './content/marsh-recap.json?v=story1',

  ...['pea-film-square','pea-film-yellow','04-fair-test-voicebox','05-evidence-recap-voicebox']
    .flatMap(name => ['mp4','webp','vtt'].map(ext => `./assets/production/${name}.${ext}?v=continuity1`)),
  './assets/production/microscope-model-right.mp4', './assets/production/microscope-model.webp',
  ...['left', 'right', 'balanced'].map(condition => `./assets/production/microscope-model-${condition}.mp4?v=livecell1`),
  './assets/production/microscope-model.webp?v=livecell1',
  ...['mp4','vtt'].map(extension => `./assets/production/02-follow-the-water-gemini.${extension}?v=livecell1`),
  './assets/production/02-follow-the-water-gemini-poster.webp?v=livecell1',
  ...['mp4','vtt','webp'].map(extension => `./assets/production/cell-water-loss.${extension}?v=livecell1`),
  './index.html', './media-credits.html', './MEDIA_PREVIEW.html', './media-preview.js?v=evidence1', './app.css?v=2', './app.js?v=evidence1',
  './student-support.js?v=continuity1', './student-support.css?v=2', './lab-library.css', './lab-library.js', './marsh-rescue.html', './pea-pod-mystery.html',
  './pea-lab.css?v=evidence1', './pea-lab.js?v=evidence1', './pea-model.js?v=4', './pea-content.js?v=3', './pea-directions.js?v=5',
  './legacy-eoc.css?v=1', './legacy-eoc.js?v=7', './legacy-progress.js?v=4', './eoc-checkpoint.js?v=5',
  './progress-bridge.html', './progress-bridge.js?v=3',
  './assets/production/pea-direction-writeReady-voicebox.mp3?v=2', './assets/production/pea-direction-write-voicebox.mp3?v=2', './assets/production/pea-direction-square-voicebox.mp3?v=2',
  './assets/production/marsh-rescue-tile.webp',
  ...['garden','film-square','film-yellow'].flatMap(name =>
    ['mp4','vtt','webp'].map(extension => `./assets/production/pea-${name}.${extension}?v=narration2`)),
  ...['mp4','vtt','webp'].map(extension => `./assets/production/pea-film-green.${extension}?v=narration2`),
  './assets/production/pea-film-green-clue.webp?v=narration2',
  ...['alleles','citation','passage','pattern','recap','tester']
    .map(name => `./assets/production/pea-${name}-voicebox.mp3`),
  ...['prediction','square','squareReady','yellowTester','yellowReady','greenFirst','greenSecond','greenGenotype','greenReady','setup','retryTester',
    'repeat','interpret','benchReady','write','writeReady','check','report','recap','practice']
    .map(name => `./assets/production/pea-direction-${name}-voicebox.mp3`),
  './teaching.js?v=missions2', './teaching.css?v=livecell1', './lab.js?v=evidence1', './lab.css?v=3',
  './assessment.js?v=6', './assessment.css?v=4', './practice.js?v=4',
  './writing.js?v=9', './recap.js?v=story1', './recap.css?v=continuity1', './content/marsh-recap.json',
  './assets/production/marsh-recap-voicebox.mp3',
  './assets/production/field-prediction-voicebox.mp3',
  './assets/production/field-prediction-review-voicebox.mp3',
  ...['simulation', 'tutor-branches', 'exit-bank', 'modules', 'design-voice', 'practice-voice']
    .map(name => `./content/${name}.json`),
  './content/video-manifest.json?v=evidence1',
  ...['02-follow-the-water-gemini', '04-fair-test-voicebox', '05-evidence-recap-voicebox', 'flow-lab-two-cup']
    .flatMap(name => ['mp4', 'vtt', 'webp'].map(extension => `./assets/production/${name}${name === '02-follow-the-water-gemini' && extension === 'webp' ? '-poster' : ''}.${extension}?v=vision1`)),
  './content/text-evidence.json?v=4',
  ...['plant-tissue-reference', 'balance-reference', 'bench-reference', 'marsh-opening']
    .map(name => `./assets/reference/${name}.webp`),
  './assets/production/01-marsh-rescue-poster.webp',
  './assets/production/02-follow-the-water-gemini-poster.webp',
  ...['mp4', 'vtt', 'webp'].map(extension => `./assets/production/cell-water-loss.${extension}?v=narration2`),
  ...['01-marsh-rescue-cinematic', '02-follow-the-water-gemini', '03-balance-full-hd', '04-fair-test-voicebox', '05-evidence-recap-voicebox']
    .flatMap(name => ['mp4', 'vtt'].map(extension => `./assets/production/${name}.${extension}`)),
  ...['overview', 'bench', 'samples', 'zero', 'soak', 'blot', 'reweigh', 'notebook', 'field', 'redfish']
    .flatMap(name => ['mp4', 'vtt', 'webp'].map(extension => `./assets/production/flow-lab-${name}.${extension}`)),
  ...['read-water-support-v2', 'read-water-support-practice-v2', 'read-support-a-v1', 'read-support-b-v1',
    'read-marsh-revisit-loss-v1', 'read-marsh-revisit-gain-v1']
    .map(name => `./assets/production/${name}-voicebox.mp3`),
  ...['setup', 'weigh', 'soak', 'reweigh', 'results', 'revise']
    .map(step => `./assets/production/design-${step}-voicebox.mp3`),
  ...['osmosis-direction', 'osmosis-unequal', 'osmosis-balance', 'osmosis-stops',
    'design-time', 'design-duration', 'design-tissue', 'design-reference', 'design-concentration',
    'design-question', 'design-variable', 'design-measure', 'design-claim', 'design-replicates',
    'lab-sample', 'lab-order', 'lab-gain', 'lab-baseline', 'cite-claim', 'cite-measurement',
    'cite-citation-pressure', 'cite-citation-wilting', 'cite-citation-uptake', 'cite-reasoning', 'cite-blot', 'cite-limits']
    .map(cue => `./assets/production/hint-${cue}-voicebox.mp3`),
];
const appUrls = new Set(appFiles.map(file => new URL(file, self.location.href).href));
const scopeHome = new URL('./', self.location.href).href;
const appShell = new URL('./index.html', self.location.href).href;
const mediaPages = new Map(['media-credits', 'MEDIA_PREVIEW', 'marsh-rescue', 'pea-pod-mystery'].flatMap(page => {
  const file = new URL(`./${page}.html`, self.location.href).href;
  return [[file, file], [new URL(`./${page}`, self.location.href).href, file]];
}));
const pendingMedia = new Map();

self.addEventListener('install', event => {
  const requests = appFiles.filter(file => !/\.(mp4|wav|mp3)(?:\?|$)/.test(file))
    .map(file => new Request(new URL(file, self.location.href), { cache: 'reload' }));
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(requests)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(names => Promise.all(names
    .filter(name => name.startsWith('cyto-lab-marsh-rescue-') && name !== cacheName)
    .map(name => caches.delete(name)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const route = new URL(request.url);
  const isHome = route.origin + route.pathname === scopeHome || route.origin + route.pathname === appShell;
  if (request.mode === 'navigate' && isHome) {
    event.respondWith(loadShell(request));
    return;
  }
  const mediaPage = mediaPages.get(route.origin + route.pathname);
  if (request.mode === 'navigate' && mediaPage) {
    event.respondWith(fetch(request).catch(async () => {
      const cached = await (await caches.open(cacheName)).match(mediaPage);
      return cached ? new Response(cached.body, {headers: cached.headers}) : Response.error();
    }));
    return;
  }
  const url = request.url === scopeHome ? appShell : request.url;
  if (!appUrls.has(url)) return;
  event.respondWith(load(request, url));
});

async function loadShell(request) {
  try {
    const response = await fetch(request);
    if (response.ok) return response;
  } catch {}
  return load(request, appShell);
}

async function load(request, url) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(url);
  const range = request.headers.get('Range');
  if (!range) return cached ?? fetch(request);
  if (cached) return partialResponse(cached, range);
  if (!/\.(mp4|mp3|wav)$/.test(new URL(url).pathname)) return fetch(request);
  if (pendingMedia.has(url)) {
    await pendingMedia.get(url).catch(() => {});
    const buffered = await cache.match(url);
    if (buffered) return partialResponse(buffered, range);
  }

  const upstream = await fetch(request);
  if (upstream.status !== 200) return upstream;
  // Some static hosts answer Range with the whole file. Supply the byte range media players requested.
  if (!pendingMedia.has(url)) {
    pendingMedia.set(url, cache.put(url, upstream.clone()).finally(() => pendingMedia.delete(url)));
  }
  await pendingMedia.get(url).catch(() => {});
  return partialResponse(await cache.match(url) ?? upstream, range);
}

async function partialResponse(source, range) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  const data = await source.arrayBuffer();
  const length = data.byteLength;
  const start = match?.[1] ? Number(match[1]) : Math.max(0, length - Number(match?.[2]));
  const end = match?.[1] && match[2] ? Math.min(Number(match[2]), length - 1) : length - 1;
  if (!match || (!match[1] && !match[2]) || start > end || start >= length) {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${length}` } });
  }
  return new Response(data.slice(start, end + 1), { status: 206, headers: {
    'Content-Type': source.headers.get('Content-Type') ?? 'application/octet-stream',
    'Content-Range': `bytes ${start}-${end}/${length}`,
    'Content-Length': end - start + 1,
    'Accept-Ranges': 'bytes',
  } });
}
