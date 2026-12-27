/* Garde l'application sur le téléphone pour l'ouvrir sans Internet.
   Fichiers du site : réseau d'abord (toujours la dernière version), copie gardée si le réseau est lent ou absent.
   Photos et police : copie gardée d'abord. La création de la voix wolof n'est jamais interceptée. */
const NOM = 'naatal-2', BASE = ['./', 'app.css', 'logo.svg', 'icone.svg', 'manifest.webmanifest', 'audio/liste.js', 'guides.js', 'filiere.js', 'donnees.js', 'ecrans.js', 'paiement.js', 'marche.js', 'pwa.js', 'app.js', 'voix/', 'presentation/'];
self.addEventListener('install', e => { e.waitUntil(caches.open(NOM).then(c => c.addAll(BASE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('naatal-') && n !== NOM).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
const garder = async (r, rep) => { if (rep.ok || rep.type === 'opaque') { const c = await caches.open(NOM); await c.put(r, rep.clone()).catch(() => {}); } return rep; };
const reseau = async r => {
  const stop = new AbortController(), t = setTimeout(() => stop.abort(), 1500);
  try { return await garder(r, await fetch(r.url, { signal: stop.signal, cache: 'no-cache' })); }
  catch { return await caches.match(r, { ignoreSearch: true }) || await fetch(r); }
  finally { clearTimeout(t); }
};
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || r.headers.has('range')) return;
  if (/\/audio\/wo\//.test(u.pathname)) e.respondWith(caches.match(r).then(m => m || fetch(r).then(x => garder(r, x))));
  else if (u.origin === location.origin) e.respondWith(reseau(r));
  else if (/(^|\.)wikimedia\.org$|^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(caches.match(r).then(m => m || fetch(r).then(x => garder(r, x))));
});
