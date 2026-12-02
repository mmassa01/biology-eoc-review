const gallery = document.querySelector('#flow-lab-videos');

try {
  const response = await fetch('content/video-manifest.json?v=evidence1');
  if (!response.ok) throw new Error('Video list unavailable');
  const clips = (await response.json()).filter(clip => clip.id.startsWith('flow-'));
  for (const clip of clips) {
    const section = document.createElement('section');
    const heading = document.createElement('h3');
    const details = document.createElement('p');
    const video = document.createElement('video');
    const track = document.createElement('track');
    heading.id = clip.id;
    heading.textContent = clip.title;
    details.textContent = clip.voice === 'silent' ? clip.credit : `${clip.credit} · Narrated by Voicebox Michael`;
    const revision = clip.revision ? `?v=${encodeURIComponent(clip.revision)}` : '';
    video.src = clip.file+revision;
    video.controls = true;
    video.playsInline = true;
    video.preload = 'none';
    video.poster = clip.poster+revision;
    video.setAttribute('aria-labelledby', heading.id);
    track.kind = 'captions';
    track.srclang = 'en';
    track.label = 'English';
    track.src = clip.captions+revision;
    track.default = true;
    video.append(track);
    section.append(heading, details, video);
    gallery.append(section);
  }
} catch {
  gallery.textContent = 'The field station video list is unavailable. Reload this page to try again.';
} finally {
  gallery.setAttribute('aria-busy', 'false');
}
