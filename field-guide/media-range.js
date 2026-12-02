if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./media-range-worker.js').catch(() => {});
}
