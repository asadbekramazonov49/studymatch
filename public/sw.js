// Studymatch service worker: shows notifications and opens the app when one is tapped.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const tag = (e.notification.data && e.notification.data.tag) || '';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const c = list.find(w => w.url.startsWith(self.registration.scope)) || list[0];
    if (c) { c.postMessage({ sm: 'open', tag }); return c.focus(); }
    return self.clients.openWindow(self.registration.scope + (tag ? '#n=' + encodeURIComponent(tag) : ''));
  }));
});
