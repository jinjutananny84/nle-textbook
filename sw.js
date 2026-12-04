/* Service Worker สำหรับ PWA: เปิดใช้งาน Offline ได้ และอัปเดตอัตโนมัติเมื่อออนไลน์ */
const CACHE = 'nle-tb-v227';
const SHELL = [
  './',
  './index.html',
  './manifest.json',
  './assets/style.css?v=227',
  './assets/monument.css?v=227',
  './assets/pixel.css?v=227',
  './assets/farm/sky-farm.css?v=227',
  './assets/farm/farmZonesConfig.js?v=227',
  './assets/farm/farmAmbientLayer.js?v=227',
  './assets/farm/farmZoneBadge.js?v=227',
  './assets/farm/skyFarmStage.js?v=227',
  './assets/pharmamon/pharmamon.css?v=227',
  './assets/pharmamon/antibioticsData.js?v=227',
  './assets/pharmamon/respiratoryData.js?v=227',
  './assets/pharmamon/cnsData.js?v=227',
  './assets/pharmamon/reproEndocrineData.js?v=227',
  './assets/pharmamon/mskImmunoHemeData.js?v=227',
  './assets/pharmamon/giHepatobiliaryData.js?v=227',
  './assets/pharmamon/topicalAntidotesPeriOpData.js?v=227',
  './assets/pharmamon/pharmamonEnrichData.js?v=227',
  './assets/pharmamon/pharmamonArt.js?v=227',
  './assets/pharmamon/pharmamonMap.js?v=227',
  './assets/pharmamon/pharmamonView.js?v=227',
  './assets/doctor-mode/doctorMode.css?v=227',
  './assets/doctor-mode/doctorModeArt.js?v=227',
  './assets/doctor-mode/doctorModeArtP25.js?v=227',
  './assets/doctor-mode/neuroCardsData.js?v=227',
  './assets/doctor-mode/mskCardsData.js?v=227',
  './assets/doctor-mode/hemeIdCardsData.js?v=227',
  './assets/doctor-mode/cardioRespCardsData.js?v=227',
  './assets/doctor-mode/giRenalCardsData.js?v=227',
  './assets/doctor-mode/pedsCardsData.js?v=227',
  './assets/doctor-mode/doctorModeData.js?v=227',
  './assets/doctor-mode/doctorModeMap.js?v=227',
  './assets/doctor-mode/doctorDiffRoom.js?v=227',
  './assets/doctor-mode/doctorModeView.js?v=227',
  './assets/kissnie/kissnie.css?v=227',
  './assets/kissnie/kissnieView.js?v=227',
  './assets/the-bone/theBone.css?v=227',
  './assets/the-bone/theBoneData.js?v=227',
  './assets/the-bone/theBoneView.js?v=227',
  './assets/single/single.css?v=227',
  './assets/single/singleData.js?v=227',
  './assets/single/singleView.js?v=227',
  './assets/alveole/alveole.css?v=227',
  './assets/alveole/alveoleData.js?v=227',
  './assets/alveole/alveoleView.js?v=227',
  './assets/ten/ten.css?v=227',
  './assets/ten/tenData.js?v=227',
  './assets/ten/tenView.js?v=227',
  './assets/babie/babie.css?v=227',
  './assets/babie/babieData.js?v=227',
  './assets/babie/babieView.js?v=227',
  './assets/ariel/ariel.css?v=227',
  './assets/ariel/arielData.js?v=227',
  './assets/ariel/arielView.js?v=227',
  './assets/defizuzy/defizuzy.css?v=227',
  './assets/defizuzy/defizuzyView.js?v=227',
  './assets/survival/survival.css?v=227',
  './assets/survival/survivalArt.js?v=227',
  './assets/meq/meq.css?v=227',
  './assets/meq/meqArt.js?v=227',
  './assets/meq/meqGemini.js?v=227',
  './assets/meq/meqSearchView.js?v=227',
  './assets/meq/meqTrailView.js?v=227',
  './assets/meq/meqQuestView.js?v=227',
  './assets/app.js?v=227',
  './assets/sync.js?v=227',
  './assets/firebase-config.js?v=227',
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
