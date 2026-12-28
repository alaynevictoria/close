// Guarda o app para abrir sem internet. Os modelos de recorte entram no cache quando são usados.
const V = 'close-38681e8d2a', M = 'close-modelos-1', CASCA = ['./', 'index.html', 'local.js', 'cor.js', 'moda.js', 'saber.js', 'basicos.js', 'mp4.js', 'recorte.js', 'print.js', 'tema.js', 'compor.js', 'app.js', 'motor.js', 'manifest.webmanifest', 'icone-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(CASCA)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('close-') && x !== V && x !== M).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.hostname.endsWith('open-meteo.com')) return; const pesado = /\.(onnx|onnx\.[12]|wasm|mjs)$|ort\.wasm/.test(u.pathname), fonte = /fonts\.g/.test(u.hostname); if (u.origin !== location.origin && !fonte) return;
  if (pesado || fonte || u.pathname.includes('/basicos/')) return e.respondWith(caches.open(M).then(async c => await c.match(e.request) || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()).catch(() => {}); return r; })));
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(V).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
