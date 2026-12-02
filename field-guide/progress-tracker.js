(() => {
  'use strict';
  const key = 'biology-eoc-legacy-progress/1';
  const names = ['marsh','pea'];
  const stages = ['start','teach','bench','write','checkpoint','check','complete'];
  const results = ['first-correct','revisit'];
  const guideHome = 'https://biology-eoc-field-guide.merwanmassa.chatgpt.site';
  const isLocalGuide = ['127.0.0.1','localhost'].includes(location.hostname) && location.port === '8869';
  const legacyHome = 'https://marsh-rescue-study-guide.merwanmassa.chatgpt.site';

  function read(key) {
    try { return JSON.parse(localStorage.getItem(key)); }
    catch { return null; }
  }

  function imported() {
    const result = read(key);
    return result && typeof result === 'object' && !Array.isArray(result) ? result : {};
  }

  function legacy() {
    const state = imported();
    for (const id of names) {
      const receipt = read(`cyto-lab/eoc-receipt/${id}`);
      if (receipt?.id === id && stages.includes(receipt.stage)) state[id] = {...receipt, firstParty:true};
    }
    return state;
  }

  function timestamp(value) {
    const number = Number(value);
    return Number.isSafeInteger(number) && number > 0 ? number : 0;
  }

  function merge(receipts) {
    const state = imported();
    let changed = false;
    for (const receipt of receipts) {
      if (!receipt || !names.includes(receipt.id) || !stages.includes(receipt.stage)) continue;
      const {id,stage} = receipt;
      const previous = state[id];
      const updatedAt = timestamp(receipt.updatedAt);
      const resetAt = timestamp(receipt.resetAt);
      if (previous && resetAt < (previous.resetAt ?? 0)) continue;
      const reset = resetAt > (previous?.resetAt ?? 0) && resetAt >= (previous?.sourceTime ?? 0);
      if (stage === 'start' && !reset) continue;
      if (previous && !reset && stages.indexOf(stage) < stages.indexOf(previous.stage)) continue;
      const suppliedResult = stage === 'complete' && results.includes(receipt.result) ? receipt.result : undefined;
      const result = reset ? suppliedResult : previous?.result ?? suppliedResult;
      const sourceTime = reset ? updatedAt : Math.max(previous?.sourceTime ?? 0,updatedAt);
      if (previous?.stage === stage && previous?.result === result && previous?.resetAt === resetAt && previous?.sourceTime === sourceTime) continue;
      const milestoneChanged = stage !== previous?.stage || result !== previous?.result || reset;
      state[id] = {stage,result,resetAt,sourceTime,updatedAt:milestoneChanged ? updatedAt || previous?.updatedAt || Date.now() : previous.updatedAt};
      changed = true;
    }
    if (changed) {
      try { localStorage.setItem(key,JSON.stringify(state)); }
      catch { return; }
      window.dispatchEvent(new Event('legacy-progress'));
    }
  }

  const [route,query] = location.hash.slice(1).split('?');
  if (['results','lab-return'].includes(route) && query) {
    const receipt = new URLSearchParams(query);
    let records = [];
    if (names.includes(receipt.get('legacy'))) records = [{...Object.fromEntries(receipt),id:receipt.get('legacy')}];
    else if (route === 'results' && receipt.has('restored')) {
      try {
        const parsed = JSON.parse(receipt.get('restored'));
        if (Array.isArray(parsed)) records = parsed.slice(0,names.length);
      } catch {}
    }
    if (records.length || receipt.has('restored')) {
      merge(records);
      history.replaceState(null,'',location.pathname+location.search+(route === 'results' ? '#results' : ''));
    }
  }

  function connect() {
    if (!/^https?:$/.test(location.protocol)) return;
    if (!isLocalGuide && location.origin !== guideHome) return;
    const origin = archive;
    window.addEventListener('storage',event=>{
      if (event.key?.startsWith('cyto-lab/eoc-receipt/')) window.dispatchEvent(new Event('legacy-progress'));
    });
    const frame = document.createElement('iframe');
    frame.hidden = true;
    frame.referrerPolicy = 'no-referrer';
    frame.title = 'Original lab progress sync';
    const request = () => frame.contentWindow?.postMessage({type:'eoc-legacy-progress-request'},origin);
    window.addEventListener('message',event=>{
      if (event.origin === origin && event.source === frame.contentWindow &&
        event.data?.type === 'eoc-legacy-progress' && Array.isArray(event.data.records)) merge(event.data.records);
    });
    frame.addEventListener('load',request);
    window.addEventListener('pageshow',request);
    document.addEventListener('visibilitychange',()=>{if (!document.hidden) request();});
    frame.src = origin+'/progress-bridge.html';
    document.body.append(frame);
  }

  const archive = isLocalGuide ? `${location.protocol}//${location.hostname}:8765` : legacyHome;
  window.EOCProgress = {read,legacy,connect,archive};
})();
