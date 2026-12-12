/* Ghisa: tiene sul telefono i file dell'app, così si apre anche senza rete. Non conserva mai i dati di Google.
   Dalla build 11 il carattere è dentro index.html: niente più Google Fonts. Dalla build 20 il manifest ha le scorciatoie dall'icona. Dalla build 23 l'icona è il kettlebell con la G. Build 25: cache nuova per il riassunto delle sedute. Build 26: foto dei pasti ridotte e bozza del pasto. Build 27: cibo dei giorni passati. */
const CACHE = 'ghisa-shell-build-40';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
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
  /* Illustrazioni statiche locali: si scaricano soltanto quando servono e restano disponibili offline. */
  if (u.pathname.startsWith(new URL('exercise-media/', self.registration.scope).pathname) && u.pathname.endsWith('.webp')) {
    e.respondWith(caches.open(CACHE).then(async (c) => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      const r = await fetch(e.request);
      if (r.ok) await c.put(e.request, r.clone()).catch(() => {});
      return r;
    }));
    return;
  }
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)));
});
