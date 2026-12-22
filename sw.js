/* Appka se přestěhovala: starý offline režim po sobě uklidí mezipaměť a odregistruje se. Data v prohlížeči nechává. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('darky-shell-')).map(k => caches.delete(k))))
    .then(() => self.registration.unregister()));
});
