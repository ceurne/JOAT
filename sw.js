// JOAT offline cache. The game (page, atlas pages, icons) is stored on the first visit; music is stored the first time
// it plays. The game opens from the cache straight away; a newer version is fetched in the background and is there
// the next time the app starts.
const CACHE = 'joat-v173-b4b28806';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'atlas/p0.png', 'atlas/p1.png', 'atlas/p10.png', 'atlas/p11.png', 'atlas/p12.png', 'atlas/p13.png', 'atlas/p14.png', 'atlas/p15.png', 'atlas/p16.png', 'atlas/p17.png', 'atlas/p18.png', 'atlas/p19.png', 'atlas/p2.png', 'atlas/p20.png', 'atlas/p21.png', 'atlas/p22.png', 'atlas/p23.png', 'atlas/p24.png', 'atlas/p25.png', 'atlas/p26.png', 'atlas/p27.png', 'atlas/p28.png', 'atlas/p29.png', 'atlas/p3.png', 'atlas/p30.png', 'atlas/p31.png', 'atlas/p32.png', 'atlas/p33.png', 'atlas/p34.png', 'atlas/p35.png', 'atlas/p36.png', 'atlas/p37.png', 'atlas/p38.png', 'atlas/p39.png', 'atlas/p4.png', 'atlas/p40.png', 'atlas/p41.png', 'atlas/p42.png', 'atlas/p43.png', 'atlas/p44.png', 'atlas/p45.png', 'atlas/p46.png', 'atlas/p47.png', 'atlas/p48.png', 'atlas/p49.png', 'atlas/p5.png', 'atlas/p50.png', 'atlas/p51.png', 'atlas/p52.png', 'atlas/p53.png', 'atlas/p54.png', 'atlas/p55.png', 'atlas/p56.png', 'atlas/p57.png', 'atlas/p58.png', 'atlas/p59.png', 'atlas/p6.png', 'atlas/p60.png', 'atlas/p61.png', 'atlas/p62.png', 'atlas/p7.png', 'atlas/p8.png', 'atlas/p9.png', 'map/blank_base.jpg', 'map/blank_sea_d.jpg', 'map/blank_sea_d_mask.png', 'map/blank_sea_w.jpg', 'map/blank_sea_w_mask.png', 'map/blank_wet.jpg', 'map/blank_wet_mask.png', 'map/map_base.jpg', 'map/map_sea_d.jpg', 'map/map_sea_d_mask.png', 'map/map_sea_w.jpg', 'map/map_sea_w_mask.png', 'map/map_wet.jpg', 'map/map_wet_mask.png', 'map/sketch_base.jpg', 'map/sketch_sea_d.jpg', 'map/sketch_sea_d_mask.png', 'map/sketch_sea_w.jpg', 'map/sketch_sea_w_mask.png', 'map/sketch_wet.jpg', 'map/sketch_wet_mask.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if(e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin || e.request.headers.has('range')) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if(r && r.ok && r.status === 200) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
