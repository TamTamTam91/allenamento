/* Allenamento: tiene sul telefono i file dell'app, così si apre anche senza rete. Non conserva mai i dati di Google. */
const CACHE = 'allenamento-shell-fase-1-build-8';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  /* I caratteri di Google Fonts: dalla copia sul telefono se c'è, altrimenti dalla rete. */
  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(CACHE).then((c) => c.match(e.request).then((hit) => hit || fetch(e.request).then((r) => { c.put(e.request, r.clone()); return r; }))));
    return;
  }
  if (u.origin !== location.origin) return; /* le chiamate a Google vanno dritte alla rete */
  if (e.request.mode === 'navigate' || u.pathname.endsWith('/') || u.pathname.endsWith('index.html')) {
    /* La pagina: dalla rete se risponde in fretta (così arrivano gli aggiornamenti), altrimenti dalla copia sul telefono. */
    e.respondWith(new Promise((done) => {
      let settled = false;
      const fromCache = () => caches.match('./index.html').then((hit) => { if (!settled && hit) { settled = true; done(hit); } return hit; });
      const timer = setTimeout(fromCache, 2500);
      /* Senza passare dalla copia del browser: così un aggiornamento pubblicato arriva alla prima apertura con la rete. */
      fetch(u.origin + u.pathname, { cache: 'no-store' }).then((r) => { clearTimeout(timer); if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put('./index.html', copy)); } if (!settled) { settled = true; done(r); } })
        .catch(() => { clearTimeout(timer); fromCache().then((hit) => { if (!settled) { settled = true; done(hit || Response.error()); } }); });
    }));
    return;
  }
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)));
});
