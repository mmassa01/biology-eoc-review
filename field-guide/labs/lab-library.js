const params = new URLSearchParams(location.search);
if (params.get('preview') === '1' || location.hash === '#guided-bench') {
  location.replace('./marsh-rescue.html' + location.search + location.hash);
} else if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js', {updateViaCache:'none'}).catch(() => {});
}
