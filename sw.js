// Shows phone notifications for "התיק שלי". Nothing is cached and no page request passes through here.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let n = {};
  try { n = (e.data && e.data.json().notification) || {}; } catch (x) {}
  e.waitUntil(self.registration.showNotification(String(n.title || 'מה נשמע אלוף'), {
    body: String(n.body || 'יש משהו חדש בתיק'), lang: 'he', dir: 'rtl', tag: String(n.tag || 'tik'), icon: '/icon/icon-192.png', data: {url: String(n.navigate || '/')}}));
});
// A tap opens the site (Face ID as always) on the right screen. Only addresses of this site are opened.
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  let u; try { u = new URL((e.notification.data || {}).url || '/', self.location.origin); } catch (x) { u = new URL('/', self.location.origin); }
  if (u.origin !== self.location.origin) u = new URL('/', self.location.origin);
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then((l) => {
    const c = l[0]; if (!c) return self.clients.openWindow(u.pathname + u.hash);
    c.postMessage({tikGo: u.hash.slice(1)}); return c.focus();
  }));
});
