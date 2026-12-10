/* Service Worker สำหรับ PWA: เปิดใช้งาน Offline ได้ และอัปเดตอัตโนมัติเมื่อออนไลน์ */
const CACHE = 'nle-tb-v249';
const SHELL = [
  './',
  './index.html',
  './manifest.json',
  './assets/style.css?v=249',
  './assets/lazyLoader.js?v=249',
  './assets/knowledgeGraph.js?v=249',
  './assets/monument.css?v=249',
  './assets/pixel.css?v=249',
  './assets/farm/sky-farm.css?v=249',
  './assets/farm/farmZonesConfig.js?v=249',
  './assets/farm/farmAmbientLayer.js?v=249',
  './assets/farm/farmZoneBadge.js?v=249',
  './assets/farm/skyFarmStage.js?v=249',
  './assets/pharmamon/pharmamon.css?v=249',
  './assets/pharmamon/antibioticsData.js?v=249',
  './assets/pharmamon/respiratoryData.js?v=249',
  './assets/pharmamon/cnsData.js?v=249',
  './assets/pharmamon/reproEndocrineData.js?v=249',
  './assets/pharmamon/mskImmunoHemeData.js?v=249',
  './assets/pharmamon/giHepatobiliaryData.js?v=249',
  './assets/pharmamon/topicalAntidotesPeriOpData.js?v=249',
  './assets/pharmamon/pharmamonEnrichData.js?v=249',
  './assets/pharmamon/pokedrugSplitData.js?v=249',
  './assets/pharmamon/pokedrugSplitArt.js?v=249',
  './assets/pharmamon/pharmamonArt.js?v=249',
  './assets/pharmamon/pharmamonMap.js?v=249',
  './assets/pharmamon/pharmamonView.js?v=249',
  './assets/doctor-mode/doctorMode.css?v=249',
  './assets/doctor-mode/doctorModeArt.js?v=249',
  './assets/doctor-mode/doctorModeArtP25.js?v=249',
  './assets/doctor-mode/neuroCardsData.js?v=249',
  './assets/doctor-mode/mskCardsData.js?v=249',
  './assets/doctor-mode/hemeIdCardsData.js?v=249',
  './assets/doctor-mode/cardioRespCardsData.js?v=249',
  './assets/doctor-mode/giRenalCardsData.js?v=249',
  './assets/doctor-mode/pedsCardsData.js?v=249',
  './assets/doctor-mode/doctorModeData.js?v=249',
  './assets/doctor-mode/doctorModeMap.js?v=249',
  './assets/doctor-mode/doctorDiffRoom.js?v=249',
  './assets/doctor-mode/doctorEnrichData.js?v=249',
  './assets/doctor-mode/doctorModeView.js?v=249',
  './assets/kissnie/kissnie.css?v=249',
  './assets/kissnie/kissnieView.js?v=249',
  './assets/the-bone/theBone.css?v=249',
  './assets/the-bone/theBoneData.js?v=249',
  './assets/the-bone/theBoneView.js?v=249',
  './assets/single/single.css?v=249',
  './assets/single/singleData.js?v=249',
  './assets/single/singleView.js?v=249',
  './assets/alveole/alveole.css?v=249',
  './assets/alveole/alveoleData.js?v=249',
  './assets/alveole/alveoleView.js?v=249',
  './assets/binge/binge.css?v=249',
  './assets/binge/bingeData.js?v=249',
  './assets/binge/bingeView.js?v=249',
  './assets/ten/ten.css?v=249',
  './assets/ten/tenData.js?v=249',
  './assets/ten/tenView.js?v=249',
  './assets/babie/babie.css?v=249',
  './assets/babie/babieData.js?v=249',
  './assets/babie/babieView.js?v=249',
  './assets/ariel/ariel.css?v=249',
  './assets/ariel/arielData.js?v=249',
  './assets/ariel/arielView.js?v=249',
  './assets/raydie/raydie.css?v=249',
  './assets/raydie/raydieData.js?v=249',
  './assets/raydie/raydieArt.js?v=249',
  './assets/raydie/raydieView.js?v=249',
  './assets/nukie/nukie.css?v=249',
  './assets/nukie/nukieData.js?v=249',
  './assets/nukie/nukieArt.js?v=249',
  './assets/nukie/nukieView.js?v=249',
  './assets/defizuzy/defizuzy.css?v=249',
  './assets/defizuzy/defizuzyView.js?v=249',
  './assets/survival/survival.css?v=249',
  './assets/survival/survivalArt.js?v=249',
  './assets/meq/meq.css?v=249',
  './assets/meq/meqArt.js?v=249',
  './assets/meq/meqGemini.js?v=249',
  './assets/meq/meqSearchView.js?v=249',
  './assets/meq/meqTrailView.js?v=249',
  './assets/meq/meqQuestView.js?v=249',
  './assets/y32/y32.css?v=249',
  './assets/y32/y32HubView.js?v=249',
  './assets/app.js?v=249',
  './assets/sync.js?v=249',
  './assets/firebase-config.js?v=249',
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
