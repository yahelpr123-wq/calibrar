// Service worker de Calibrar emociones: guarda la página, la IA (MediaPipe) y las fuentes en el teléfono para que
// funcione sin internet después de la primera visita. No guarda ni envía datos de personas (esos están en IndexedDB).
const CACHE = 'calibrar-v1';
const ARCHIVOS = [
  './', 'index.html', 'manifest.json', 'icono.svg',
  'vendor/fonts/fonts.css',
  'vendor/tasks-vision/vision_bundle.mjs', 'vendor/tasks-vision/face_landmarker.task',
  'vendor/tasks-vision/wasm/vision_wasm_internal.js', 'vendor/tasks-vision/wasm/vision_wasm_internal.wasm',
  'vendor/tasks-vision/wasm/vision_wasm_nosimd_internal.js', 'vendor/tasks-vision/wasm/vision_wasm_nosimd_internal.wasm',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Primero lo guardado; si no está (p. ej. las fuentes), se pide a la red y se guarda para la próxima vez
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const guardado = await c.match(req, { ignoreSearch: true });
    if (guardado) return guardado;
    const resp = await fetch(req);
    if (resp.ok && resp.type === 'basic') c.put(req, resp.clone());
    return resp;
  }));
});
