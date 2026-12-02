(() => {
  'use strict';
  const mediaSelector = 'video,audio';
  function pauseAll(root = document, except = null) {
    root.querySelectorAll(mediaSelector).forEach(player=>{if (player !== except) player.pause();});
  }

  function stop(player) {
    player.pause();
    if (player.hasAttribute('src')) {
      player.removeAttribute('src');
      player.load();
    }
  }

  function release(player) {
    if (player.isConnected) return;
    stop(player);
    player.querySelectorAll('source').forEach(source=>source.removeAttribute('src'));
    player.load();
  }

  function review(title, content) {
    const dialog = document.createElement('dialog');
    dialog.className = 'student-review';
    dialog.setAttribute('aria-label',title);
    dialog.innerHTML = '<form method="dialog"><button autofocus>Return to my current step</button></form><h2></h2><div></div>';
    dialog.querySelector('h2').textContent = title;
    dialog.lastElementChild.innerHTML = content;
    pauseAll();
    document.body.append(dialog);
    dialog.addEventListener('close',()=>{pauseAll(dialog);dialog.remove();},{once:true});
    dialog.showModal();
    prepare(dialog);
  }

  function statusFor(player) {
    if (player.nextElementSibling?.classList.contains('media-status')) return player.nextElementSibling;
    const note = document.createElement('span');
    note.className = 'media-status';
    note.setAttribute('role','status');
    note.hidden = true;
    player.after(note);
    return note;
  }

  function notice(player,message) {
    const note = statusFor(player);
    note.textContent = message;
    note.hidden = !message;
  }

  function prepare(root = document) {
    for (const video of root.querySelectorAll('video')) {
      if (video.hasAttribute('data-media-companion')) continue;
      if (video.dataset.durationReady) continue;
      video.dataset.durationReady = 'true';
      const duration = document.createElement('span');
      duration.className = 'media-duration';
      duration.hidden = true;
      video.after(duration);
      const showDuration = () => {
        if (!Number.isFinite(video.duration)) return;
        const seconds = Math.round(video.duration);
        duration.textContent = `Film length ${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`;
        duration.hidden = video.hidden;
      };
      video.addEventListener('loadedmetadata',showDuration);
      video.addEventListener('durationchange',showDuration);
      video.addEventListener('play', showDuration);
      showDuration();
    }
    for (const audio of root.querySelectorAll('audio[controls]')) {
      if (audio.dataset.studentAudio) continue;
      audio.dataset.studentAudio = 'ready';
      audio.controls = audio.readyState >= 1;
      audio.classList.toggle('pending-audio',!audio.controls);
      const play = document.createElement('button');
      play.type = 'button';
      play.className = 'secondary media-play';
      play.textContent = 'Play Voicebox audio';
      play.hidden = audio.controls;
      audio.before(play);
      play.addEventListener('click',()=>{
        notice(audio,'Loading Voicebox audio…');
        audio.play().catch(()=>notice(audio,'This audio could not play. Use the written directions or feedback.'));
      });
      audio.addEventListener('loadstart',()=>{
        audio.controls = false;
        audio.classList.add('pending-audio');
        play.hidden = false;
      });
      audio.addEventListener('loadedmetadata',()=>{
        const focused = document.activeElement === play;
        audio.controls = true;
        audio.classList.remove('pending-audio');
        play.hidden = true;
        if (focused) audio.focus();
      });
    }
  }

  function play(player, fallback) {
    pauseAll(document, player);
    notice(player,'Loading video…');
    return player.play().catch(error=>{
      if (player.isConnected && error.name !== 'AbortError') {
        notice(player,fallback ?? 'The video could not play. Use the reading version to continue.');
      }
    });
  }

  function narrationFinished(player) {
    if (player.ended) return true;
    if (player.seeking || !Number.isFinite(player.duration) || player.currentTime < player.duration - .08) return false;
    for (const track of player.textTracks) {
      const cues = track.cues;
      if (cues?.length && player.currentTime < cues[cues.length - 1].endTime) return false;
    }
    return true;
  }

  document.addEventListener('play',event=>{
    const player = event.target;
    if (player instanceof HTMLMediaElement && player.isConnected && !player.paused) {
      if (player instanceof HTMLVideoElement && player.muted && player.hasAttribute('data-media-companion')) return;
      pauseAll(document, player);
    }
  },true);
  document.addEventListener('playing',event=>{
    if (event.target instanceof HTMLMediaElement) notice(event.target,'');
  },true);
  document.addEventListener('pause',event=>{
    if (event.target instanceof HTMLMediaElement &&
      event.target.nextElementSibling?.classList.contains('media-status') &&
      event.target.nextElementSibling.textContent.startsWith('Loading')) notice(event.target,'');
  },true);
  document.addEventListener('waiting',event=>{
    if (event.target instanceof HTMLMediaElement && !event.target.paused) {
      notice(event.target,event.target instanceof HTMLVideoElement ? 'Loading video…' : 'Loading Voicebox audio…');
    }
  },true);
  document.addEventListener('error',event=>{
    if (event.target instanceof HTMLMediaElement && event.target.isConnected) notice(event.target,event.target instanceof HTMLVideoElement
      ? 'Video could not load. Use the reading version where available.'
      : 'Audio could not load. Use the written directions or feedback.');
  },true);
  document.addEventListener('toggle',event=>{
    if (!(event.target instanceof HTMLDetailsElement)) return;
    if (event.target.open) prepare(event.target);
    else pauseAll(event.target);
  },true);
  new MutationObserver(records=>{
    for (const record of records) {
      for (const node of record.removedNodes) {
        if (!(node instanceof HTMLElement) || node.isConnected) continue;
        if (node.matches(mediaSelector)) release(node);
        else node.querySelectorAll(mediaSelector).forEach(release);
      }
      for (const node of record.addedNodes) {
        if (!(node instanceof HTMLElement) || !node.isConnected) continue;
        if (node.matches('audio[controls],video')) prepare(record.target);
        else if (node.querySelector('audio[controls],video')) prepare(node);
      }
    }
  }).observe(document.body,{childList:true,subtree:true});
  prepare();
  window.addEventListener('pagehide',()=>pauseAll());
  window.addEventListener('hashchange',()=>pauseAll());
  document.addEventListener('visibilitychange',()=>{if (document.hidden) pauseAll();});
  window.StudentSupport = {review,prepare,play,notice,pauseAll,stop,narrationFinished};
})();
