import {fieldGuideOrigin,readLegacyProgress} from './legacy-progress.js?v=4';

const loopback = ['localhost','127.0.0.1'].includes(location.hostname) && location.port === '8765';
const guide = loopback ? `${location.protocol}//${location.hostname}:8869` : fieldGuideOrigin;

if (window.parent === window && new URLSearchParams(location.search).get('restore') === '1') {
  const records = encodeURIComponent(JSON.stringify(readLegacyProgress()));
  location.replace(guide+'/#results?restored='+records);
}

function send() {
  if (window.parent !== window) {
    window.parent.postMessage({type:'eoc-legacy-progress',records:readLegacyProgress()},guide);
  }
}

window.addEventListener('message', event => {
  if (event.source === window.parent && event.origin === guide && event.data?.type === 'eoc-legacy-progress-request') send();
});
window.addEventListener('storage', event => {
  if (event.key?.startsWith('cyto-lab/eoc-receipt/')) send();
});
