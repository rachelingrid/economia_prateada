/* Guarda os arquivos do app para uso offline. Não guarda dados de participantes. */
var CACHE = 'economia-prateada-v1';
var ARQS = ['./', 'index.html', 'estilo.css', 'formulario.js', 'app.js', 'termo/segmentacao.js', 'termo/maos.js', 'termo/corpo.js', 'termo/face.js', 'termo/reatividade.js', 'termo/desenho.js', 'termo/analise.js', 'lib/conversor-core.js', 'estilo_base.css',
  'lib/avanutri.js', 'lib/vendor/pdf.min.js', 'lib/vendor/pdf.worker.min.js'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ARQS); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (n) { return n.indexOf('economia-prateada-') === 0 && n !== CACHE; }).map(function (n) { return caches.delete(n); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(function (r) { return r || fetch(e.request).then(function (resp) { var cp = resp.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); return resp; }); }));
});
