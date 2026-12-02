'use strict';

const cacheName = 'biology-eoc-media-10';
const pending = new Map();
const assets = new URL('./assets/', self.location.href).pathname;

self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(
  caches.keys().then(names => Promise.all(names
    .filter(name => name.startsWith('biology-eoc-media-') && name !== cacheName)
    .map(name => caches.delete(name)))).then(() => self.clients.claim())
));

self.addEventListener('fetch', event => {
  const {request} = event;
  const url = new URL(request.url);
  const range = request.headers.get('Range');
  if (!range || request.method !== 'GET' || url.origin !== self.location.origin ||
      !url.pathname.startsWith(assets) || !/\.(mp4|mp3)$/.test(url.pathname)) return;
  event.respondWith(serve(request,range));
});

async function serve(request, range) {
  try {
    const cache = await caches.open(cacheName);
    const key = request.url;
    let response = await cache.match(key);
    if (!response) {
      if (!pending.has(key)) {
        pending.set(key, fetch(key).then(async full => {
          if (full.status === 200) await cache.put(key, full.clone()).catch(() => {});
          return full;
        }).finally(() => pending.delete(key)));
      }
      const upstream = await pending.get(key);
      if (upstream.status !== 200) return upstream.clone();
      response = await cache.match(key) ?? upstream.clone();
    }
    return await partialResponse(response,range);
  } catch {
    return fetch(request);
  }
}

async function partialResponse(source, range) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  const blob = await source.blob();
  const size = blob.size;
  const start = match?.[1] ? Number(match[1]) : Math.max(0,size-Number(match?.[2]));
  const end = match?.[1] && match[2] ? Math.min(Number(match[2]),size-1) : size-1;
  if (!match || (!match[1] && !match[2]) || start > end || start >= size) {
    return new Response(null,{status:416,headers:{'Content-Range':`bytes */${size}`}});
  }
  const type = source.headers.get('Content-Type') ?? 'application/octet-stream';
  return new Response(blob.slice(start,end+1,type),{status:206,headers:{
    'Content-Type':type,
    'Content-Range':`bytes ${start}-${end}/${size}`,
    'Content-Length':end-start+1,
    'Accept-Ranges':'bytes',
  }});
}
