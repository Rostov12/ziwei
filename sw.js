const C = 'zw-1796859094299', F = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' }))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// 先抓網路（有新版就用新版），沒網路才用快取。cache: 'no-cache'＝不吃瀏覽器 10 分鐘的 HTTP 快取（12/4 昆鴻部署後看不到新版）
self.addEventListener('fetch', e => new URL(e.request.url).origin === location.origin && e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request))));
