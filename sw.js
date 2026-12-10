/* Service Worker สำหรับ PWA: เปิดใช้งาน Offline ได้ และอัปเดตอัตโนมัติเมื่อออนไลน์ */
const CACHE = 'nle-tb-v247';
const SHELL = [
  './',
  './index.html',
  './manifest.json',
  './assets/style.css?v=247',
  './assets/lazyLoader.js?v=247',
  './assets/knowledgeGraph.js?v=247',
  './assets/monument.css?v=247',
  './assets/pixel.css?v=247',
  './assets/farm/sky-farm.css?v=247',
  './assets/farm/farmZonesConfig.js?v=247',
  './assets/farm/farmAmbientLayer.js?v=247',
  './assets/farm/farmZoneBadge.js?v=247',
  './assets/farm/skyFarmStage.js?v=247',
  './assets/pharmamon/pharmamon.css?v=247',
  './assets/pharmamon/antibioticsData.js?v=247',
  './assets/pharmamon/respiratoryData.js?v=247',
  './assets/pharmamon/cnsData.js?v=247',
  './assets/pharmamon/reproEndocrineData.js?v=247',
  './assets/pharmamon/mskImmunoHemeData.js?v=247',
  './assets/pharmamon/giHepatobiliaryData.js?v=247',
  './assets/pharmamon/topicalAntidotesPeriOpData.js?v=247',
  './assets/pharmamon/pharmamonEnrichData.js?v=247',
  './assets/pharmamon/pokedrugSplitData.js?v=247',
  './assets/pharmamon/pokedrugSplitArt.js?v=247',
  './assets/pharmamon/pharmamonArt.js?v=247',
  './assets/pharmamon/pharmamonMap.js?v=247',
  './assets/pharmamon/pharmamonView.js?v=247',
  './assets/doctor-mode/doctorMode.css?v=247',
  './assets/doctor-mode/doctorModeArt.js?v=247',
  './assets/doctor-mode/doctorModeArtP25.js?v=247',
  './assets/doctor-mode/neuroCardsData.js?v=247',
  './assets/doctor-mode/mskCardsData.js?v=247',
  './assets/doctor-mode/hemeIdCardsData.js?v=247',
  './assets/doctor-mode/cardioRespCardsData.js?v=247',
  './assets/doctor-mode/giRenalCardsData.js?v=247',
  './assets/doctor-mode/pedsCardsData.js?v=247',
  './assets/doctor-mode/doctorModeData.js?v=247',
  './assets/doctor-mode/doctorModeMap.js?v=247',
  './assets/doctor-mode/doctorDiffRoom.js?v=247',
  './assets/doctor-mode/doctorEnrichData.js?v=247',
  './assets/doctor-mode/doctorModeView.js?v=247',
  './assets/kissnie/kissnie.css?v=247',
  './assets/kissnie/kissnieView.js?v=247',
  './assets/the-bone/theBone.css?v=247',
  './assets/the-bone/theBoneData.js?v=247',
  './assets/the-bone/theBoneView.js?v=247',
  './assets/single/single.css?v=247',
  './assets/single/singleData.js?v=247',
  './assets/single/singleView.js?v=247',
  './assets/alveole/alveole.css?v=247',
  './assets/alveole/alveoleData.js?v=247',
  './assets/alveole/alveoleView.js?v=247',
  './assets/binge/binge.css?v=247',
  './assets/binge/bingeData.js?v=247',
  './assets/binge/bingeView.js?v=247',
  './assets/ten/ten.css?v=247',
  './assets/ten/tenData.js?v=247',
  './assets/ten/tenView.js?v=247',
  './assets/babie/babie.css?v=247',
  './assets/babie/babieData.js?v=247',
  './assets/babie/babieView.js?v=247',
  './assets/ariel/ariel.css?v=247',
  './assets/ariel/arielData.js?v=247',
  './assets/ariel/arielView.js?v=247',
  './assets/raydie/raydie.css?v=247',
  './assets/raydie/raydieData.js?v=247',
  './assets/raydie/raydieArt.js?v=247',
  './assets/raydie/raydieView.js?v=247',
  './assets/defizuzy/defizuzy.css?v=247',
  './assets/defizuzy/defizuzyView.js?v=247',
  './assets/survival/survival.css?v=247',
  './assets/survival/survivalArt.js?v=247',
  './assets/meq/meq.css?v=247',
  './assets/meq/meqArt.js?v=247',
  './assets/meq/meqGemini.js?v=247',
  './assets/meq/meqSearchView.js?v=247',
  './assets/meq/meqTrailView.js?v=247',
  './assets/meq/meqQuestView.js?v=247',
  './assets/y32/y32.css?v=247',
  './assets/y32/y32HubView.js?v=247',
  './assets/app.js?v=247',
  './assets/sync.js?v=247',
  './assets/firebase-config.js?v=247',
  './assets/icon-mv.svg',
  './assets/icon.svg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/apple-touch-icon.png',
  './data/chapters.json',
  './data/abbr.json',
  './data/bacteria.json',
  './data/taxonomy.json',
  './data/meq/index.json',
  './data/meq/search/guide.json',
  './data/meq/search/drills.json'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k.startsWith('nle-tb-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // ไม่ยุ่งกับ Firebase / Google Auth / Firestore API
  if (
    url.hostname === 'generativelanguage.googleapis.com' ||
    url.hostname.endsWith('firebaseapp.com') ||
    url.hostname.endsWith('firebaseio.com') ||
    url.hostname.endsWith('identitytoolkit.googleapis.com') ||
    url.hostname.endsWith('securetoken.googleapis.com') ||
    url.hostname.endsWith('firestore.googleapis.com') ||
    url.hostname === 'accounts.google.com' ||
    url.hostname.endsWith('googleusercontent.com') ||
    (url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/'))
  ) {
    return;
  }

  // Google Fonts: cache-first
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        if (res.ok) { const cl = res.clone(); caches.open(CACHE).then(c => c.put(req, cl)); }
        return res;
      }).catch(() => hit))
    );
    return;
  }

  // ไฟล์ในโดเมนเดียวกัน: network-first แล้ว fallback cache (อัปเดตไว + ใช้ offline ได้)
  if (url.origin === self.location.origin) {
    e.respondWith(
      fetch(req).then(res => {
        if (res.ok) {
          const cl = res.clone();
          caches.open(CACHE).then(c => c.put(req, cl));
        }
        return res;
      }).catch(() => caches.match(req).then(hit => {
        if (hit) return hit;
        if (req.mode === 'navigate') return caches.match('./index.html');
        return new Response('Offline', { status: 503, statusText: 'Offline' });
      }))
    );
  }
});
