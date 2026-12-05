/* Google Login + Firestore Cloud Sync + PWA Offline Manager
   ทำงานร่วมกับ app.js ผ่าน window.NLE_SYNC.init(bridge) */
(function () {
  'use strict';

  const FB_VER = '11.6.0';
  const CACHE_NAME = 'nle-tb-v232';
  const CLIENT_ID = Math.random().toString(36).slice(2) + Date.now().toString(36);
  const MAX_IMG_CHARS = 760000; // เผื่อให้เล็กกว่าลิมิต 1MB ของ Firestore document เสมอ

  let bridge = null;
  let fb = null; // { auth, db, modAuth, modFs }
  let unsubDoc = null;
  let unsubFlags = null;
  let pushTimer = null;
  let pushing = false;
  let deferredPrompt = null;
  let pubFlags = (() => {
    try { return JSON.parse(localStorage.getItem('nle-pub-flags') || '{}') || {}; } catch (_) { return {}; }
  })();
  const flagsStatus = { loaded: false, error: '' };

  const state = {
    configured: false,
    ready: false,
    user: null,
    status: 'idle', // idle | connecting | syncing | synced | offline | error
    lastSyncedAt: 0,
    error: '',
    offline: !navigator.onLine,
    canInstall: false,
    isStandalone: window.matchMedia('(display-mode: standalone)').matches || !!window.navigator.standalone,
    isIOS: /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  };

  function emit() {
    if (bridge && bridge.onChange) bridge.onChange(Object.assign({}, state));
  }

  function hasValidConfig(cfg) {
    return !!(cfg && typeof cfg.apiKey === 'string' && cfg.apiKey.trim() && typeof cfg.projectId === 'string' && cfg.projectId.trim());
  }

  /* ---------- PWA Install + Service Worker ---------- */
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredPrompt = e;
    state.canInstall = true;
    emit();
  });
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    state.canInstall = false;
    state.isStandalone = true;
    emit();
    if (bridge) bridge.toast('ติดตั้งเป็นแอปเรียบร้อยแล้ว');
  });
  window.addEventListener('online', () => {
    state.offline = false;
    emit();
    if (state.user) syncNow();
    else if (state.configured && !fb) connectFirebase();
  });
  window.addEventListener('offline', () => {
    state.offline = true;
    if (state.user) state.status = 'offline';
    emit();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && state.user && pushTimer) {
      clearTimeout(pushTimer);
      pushTimer = null;
      pushToCloud(true);
    }
  });

  async function installPWA() {
    if (!deferredPrompt) return false;
    deferredPrompt.prompt();
    const res = await deferredPrompt.userChoice.catch(() => ({ outcome: 'dismissed' }));
    deferredPrompt = null;
    state.canInstall = false;
    emit();
    return res.outcome === 'accepted';
  }

  function registerSW() {
    if (!('serviceWorker' in navigator)) return;
    if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;
    let reloaded = false;
    const hadCtrl = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (hadCtrl && !reloaded) { reloaded = true; location.reload(); }
    });
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
      .then(reg => { try { reg.update(); } catch (_) {} })
      .catch(() => {});
  }

  /* ดาวน์โหลดทุกบทลง Cache เพื่อให้เปิดอ่านและทำข้อสอบได้ 100% แบบออฟไลน์ */
  async function cacheAllOffline(onProgress) {
    if (!('caches' in window)) throw new Error('เบราว์เซอร์นี้ไม่รองรับ Offline Cache');
    const cache = await caches.open(CACHE_NAME);
    const chRes = await fetch('data/chapters.json', { cache: 'no-cache' });
    const chData = await chRes.json();
    await cache.put('data/chapters.json', new Response(JSON.stringify(chData), { headers: { 'Content-Type': 'application/json' } }));

    const urls = new Set([
      './', './index.html', './manifest.json',
      'data/abbr.json', 'data/bacteria.json', 'data/taxonomy.json'
    ]);
    const readyChs = (chData.chapters || []).filter(c => c.ready);
    for (const c of readyChs) {
      urls.add(`data/${c.id}.md`);
      urls.add(`data/${c.id}-exams.json`);
      urls.add(`data/${c.id}-abbr.json`);
      urls.add(`data/${c.id}-numbers.json`);
      urls.add(`data/${c.id}-flows.json`);
      urls.add(`data/${c.id}-drugs.json`);
    }

    const list = [...urls];
    let done = 0, okCount = 0;
    const imgUrls = new Set();
    const CONC = 6;
    let idx = 0;

    async function worker() {
      while (idx < list.length) {
        const u = list[idx++];
        try {
          const r = await fetch(u, { cache: 'no-cache' });
          if (r.ok) {
            okCount++;
            const cl = r.clone();
            await cache.put(u, cl);
            if (u.endsWith('.md')) {
              const txt = await r.text();
              for (const m of txt.matchAll(/(?:src=|]\()(["']?)(data\/img\/[^"')\s]+)\1/g)) imgUrls.add(m[2]);
            }
          }
        } catch (_) {}
        done++;
        if (onProgress) onProgress(done, list.length + imgUrls.size, okCount);
      }
    }
    await Promise.all(Array.from({ length: CONC }, worker));

    // แคชรูปประกอบในบท (data/img/...)
    const imgs = [...imgUrls];
    let iIdx = 0;
    async function imgWorker() {
      while (iIdx < imgs.length) {
        const u = imgs[iIdx++];
        try {
          const r = await fetch(u);
          if (r.ok) { okCount++; await cache.put(u, r.clone()); }
        } catch (_) {}
        done++;
        if (onProgress) onProgress(done, list.length + imgs.length, okCount);
      }
    }
    await Promise.all(Array.from({ length: CONC }, imgWorker));
    return { total: list.length + imgs.length, cached: okCount, chapters: readyChs.length };
  }

  /* ---------- Smart Merge (ป้องกันข้อมูลหายเวลาแก้จากหลายเครื่อง) ---------- */
  function mergeState(local, remote) {
    const lTime = local._updatedAt || 0;
    const rTime = remote._updatedAt || 0;
    const newer = lTime >= rTime ? local : remote;
    const older = lTime >= rTime ? remote : local;
    const out = Object.assign({}, older, newer);

    // lvl & lvl2: เก็บครบทุกกล่อง (ถ้าซ้ำเอาของใหม่กว่า)
    out.lvl = Object.assign({}, older.lvl || {}, newer.lvl || {});
    out.lvl2 = Object.assign({}, older.lvl2 || {}, newer.lvl2 || {});
    out.done = {};

    // hl: รวมไฮไลต์/โน้ตแทรก/รูปแทรกจากทั้งสองฝั่งแบบไม่ซ้ำ
    const hl = {};
    const hlKeys = new Set([...Object.keys(older.hl || {}), ...Object.keys(newer.hl || {})]);
    for (const k of hlKeys) {
      const a = (older.hl || {})[k] || [];
      const b = (newer.hl || {})[k] || [];
      const seen = new Set();
      const merged = [];
      for (const item of [...b, ...a]) {
        const sig = item.id || `${item.s}|${item.t}|${item.c}|${item.img || ''}|${item.n || ''}`;
        if (!seen.has(sig)) { seen.add(sig); merged.push(item); }
      }
      if (merged.length) hl[k] = merged;
    }
    out.hl = hl;

    // notes, wrong, known, srs, figw, lastByCh, drillWrong
    out.notes = Object.assign({}, older.notes || {}, newer.notes || {});
    out.wrong = Object.assign({}, older.wrong || {}, newer.wrong || {});
    out.flag = Object.assign({}, older.flag || {}, newer.flag || {});
    out.known = Object.assign({}, older.known || {}, newer.known || {});
    out.srs = Object.assign({}, older.srs || {}, newer.srs || {});
    out.figw = Object.assign({}, older.figw || {}, newer.figw || {});
    out.lastByCh = Object.assign({}, older.lastByCh || {}, newer.lastByCh || {});
    out.drillWrong = Object.assign({}, older.drillWrong || {}, newer.drillWrong || {});
    out.ans = Object.assign({}, older.ans || {}, newer.ans || {});
    out.featSeen = Object.assign({}, older.featSeen || {}, newer.featSeen || {});

    // stats: เก็บจำนวนที่ทำมากสุดของแต่ละข้อ
    const stats = Object.assign({}, older.stats || {});
    for (const [k, v] of Object.entries(newer.stats || {})) {
      const prev = stats[k];
      stats[k] = prev ? { r: Math.max(prev.r || 0, v.r || 0), w: Math.max(prev.w || 0, v.w || 0) } : v;
    }
    out.stats = stats;

    // read: เก็บเวลาอ่านสูงสุดของแต่ละวัน/กล่อง
    const read = {};
    const days = new Set([...Object.keys(older.read || {}), ...Object.keys(newer.read || {})]);
    for (const d of days) {
      read[d] = Object.assign({}, (older.read || {})[d] || {});
      for (const [bk, sec] of Object.entries((newer.read || {})[d] || {})) {
        read[d][bk] = Math.max(read[d][bk] || 0, sec || 0);
      }
    }
    out.read = read;

    // pomoLog: เก็บเวลาจับอ่านสะสมสูงสุดของแต่ละวัน (วินาที)
    const pomoLog = Object.assign({}, older.pomoLog || {});
    for (const [d, sec] of Object.entries(newer.pomoLog || {})) {
      pomoLog[d] = Math.max(pomoLog[d] || 0, sec || 0);
    }
    out.pomoLog = pomoLog;
    if (newer.pomoRun || older.pomoRun) {
      const nr = newer.pomoRun, or = older.pomoRun;
      out.pomoRun = (nr && or) ? ((nr.updatedAt || 0) >= (or.updatedAt || 0) ? nr : or) : (nr || or);
    }

    // kw: รวม keyword แบบไม่ซ้ำ
    const kwSeen = new Set();
    const kw = [];
    for (const item of [...(newer.kw || []), ...(older.kw || [])]) {
      const sig = `${item.k}|${item.t}`;
      if (!kwSeen.has(sig)) { kwSeen.add(sig); kw.push(item); }
    }
    out.kw = kw;

    // meq: รวมประวัติการทำเคส MEQ และผล Drill สืบค้นจากทั้งสองฝั่งโดยไม่ซ้ำ (ไม่ยุ่งกับ nle.geminiKey)
    const meqMap = new Map();
    for (const item of [...((older.meq && older.meq.attempts) || []), ...((newer.meq && newer.meq.attempts) || [])]) {
      if (!item || !item.id) continue;
      const prev = meqMap.get(item.id);
      if (!prev || (item.ts || 0) >= (prev.ts || 0)) meqMap.set(item.id, item);
    }
    const drillOut = Object.assign({}, (older.meq && older.meq.drills) || {});
    for (const [did, rec] of Object.entries((newer.meq && newer.meq.drills) || {})) {
      const prev = drillOut[did];
      if (!prev || ((rec && rec.ts) || 0) >= ((prev && prev.ts) || 0)) drillOut[did] = rec;
    }
    if (meqMap.size || Object.keys(drillOut).length) {
      out.meq = {
        attempts: [...meqMap.values()].sort((a, b) => (b.ts || 0) - (a.ts || 0)).slice(0, 80),
        drills: drillOut
      };
    }

    // เก็บ plan / lastRead / geminiKey ถ้าฝั่งใหม่ยังไม่ได้ตั้ง
    out.plan = newer.plan || older.plan;
    out.lastRead = newer.lastRead || older.lastRead;
    out.geminiKey = newer.geminiKey || older.geminiKey;
    out._updatedAt = Math.max(lTime, rTime, Date.now());
    return out;
  }

  function cleanForCloud(s) {
    const c = Object.assign({}, s);
    delete c._dirty;
    delete c._lastSyncedAt;
    delete c._syncedUid;
    return c;
  }

  /* ---------- Image Sync (Firestore subcollection users/{uid}/images/{id}) ---------- */
  function blobToDataURL(blob) {
    return new Promise((ok, no) => {
      const r = new FileReader();
      r.onload = () => ok(r.result);
      r.onerror = () => no(r.error);
      r.readAsDataURL(blob);
    });
  }

  async function compressForCloud(blob) {
    let url = await blobToDataURL(blob);
    if (url.length <= MAX_IMG_CHARS) return url;
    // บีบอัดเป็น JPEG เพื่อไม่ให้เกินลิมิต 1MB ของ Firestore
    const bmp = await createImageBitmap(blob);
    let maxW = 1200, q = 0.78;
    for (let i = 0; i < 4; i++) {
      const sc = Math.min(1, maxW / bmp.width);
      const cv = document.createElement('canvas');
      cv.width = Math.round(bmp.width * sc);
      cv.height = Math.round(bmp.height * sc);
      const g = cv.getContext('2d');
      g.fillStyle = '#ffffff';
      g.fillRect(0, 0, cv.width, cv.height);
      g.drawImage(bmp, 0, 0, cv.width, cv.height);
      url = cv.toDataURL('image/jpeg', q);
      if (url.length <= MAX_IMG_CHARS) break;
      maxW = Math.round(maxW * 0.78);
      q = Math.max(0.45, q - 0.12);
    }
    bmp.close();
    return url;
  }

  async function syncImagePut(id, blob) {
    if (!fb || !state.user || !id || !blob) return;
    try {
      const dataUrl = await compressForCloud(blob);
      if (dataUrl.length > 980000) return; // ใหญ่เกินไป ข้ามเพื่อไม่ให้ error
      const ref = fb.modFs.doc(fb.db, 'users', state.user.uid, 'images', id);
      await fb.modFs.setDoc(ref, { dataUrl, updatedAt: Date.now() });
    } catch (e) {
      console.warn('[sync] image upload failed:', e);
    }
  }

  async function syncAllImages() {
    if (!fb || !state.user || !bridge || !bridge.idb) return;
    try {
      const colRef = fb.modFs.collection(fb.db, 'users', state.user.uid, 'images');
      const snap = await fb.modFs.getDocs(colRef);
      const remoteIds = new Set();
      const localKeys = new Set(await bridge.idb.keys().catch(() => []));
      let pulled = 0;

      for (const d of snap.docs) {
        remoteIds.add(d.id);
        if (!localKeys.has(d.id)) {
          const data = d.data();
          if (data && data.dataUrl) {
            const b = await (await fetch(data.dataUrl)).blob();
            await bridge.idb.put(d.id, b);
            pulled++;
          }
        }
      }
      // อัปโหลดรูปที่มีในเครื่องนี้แต่ยังไม่มีบนคลาวด์
      for (const k of localKeys) {
        if (!remoteIds.has(k)) {
          const b = await bridge.idb.get(k);
          if (b) await syncImagePut(k, b);
        }
      }
      if (pulled && bridge.onImagesPulled) bridge.onImagesPulled();
    } catch (e) {
      console.warn('[sync] images sync warning:', e);
    }
  }

  /* ---------- Firebase Auth & Firestore ---------- */
  async function loadFirebase() {
    if (fb) return fb;
    const cfg = window.NLE_FIREBASE_CONFIG;
    if (!hasValidConfig(cfg)) return null;
    const [modApp, modAuth, modFs] = await Promise.all([
      import(`https://www.gstatic.com/firebasejs/${FB_VER}/firebase-app.js`),
      import(`https://www.gstatic.com/firebasejs/${FB_VER}/firebase-auth.js`),
      import(`https://www.gstatic.com/firebasejs/${FB_VER}/firebase-firestore.js`)
    ]);
    const app = modApp.getApps().length ? modApp.getApp() : modApp.initializeApp(cfg);
    const auth = modAuth.getAuth(app);
    const db = modFs.getFirestore(app);
    fb = { app, auth, db, modAuth, modFs };
    return fb;
  }

  function userDocRef(uid) {
    return fb.modFs.doc(fb.db, 'users', uid);
  }

  async function pushToCloud(silent) {
    if (!fb || !state.user || !bridge) return;
    if (!navigator.onLine) { state.status = 'offline'; emit(); return; }
    if (pushing) return;
    pushing = true;
    lastPushAt = Date.now();
    state.status = 'syncing';
    state.error = '';
    emit();
    try {
      const S = bridge.getS();
      const now = S._updatedAt || Date.now();
      S._updatedAt = now;
      const payload = JSON.stringify(cleanForCloud(S));
      if (payload.length > 950000) {
        throw new Error('ข้อมูลมีขนาดใหญ่เกิน 1MB');
      }
      await fb.modFs.setDoc(userDocRef(state.user.uid), {
        v: 1,
        payload,
        updatedAt: now,
        clientId: CLIENT_ID,
        email: state.user.email || '',
        displayName: state.user.displayName || ''
      }, { merge: true });
      S._dirty = false;
      S._lastSyncedAt = now;
      if (state.user) S._syncedUid = state.user.uid;
      bridge.saveLocalOnly();
      state.lastSyncedAt = now;
      state.status = 'synced';
      emit();
    } catch (e) {
      console.error('[sync] push error:', e);
      state.status = 'error';
      state.error = e.code === 'permission-denied'
        ? 'ยังไม่ได้ตั้งค่า Firestore Security Rules (ดูวิธีใน FIREBASE_SETUP.md)'
        : (e.message || 'ซิงค์ไม่สำเร็จ');
      emit();
      if (!silent) bridge.toast('ซิงค์ไม่สำเร็จ: ' + state.error);
    } finally {
      pushing = false;
    }
  }

  // ประหยัดโควตา Firestore (แผน Spark เขียนได้ 20,000 ครั้ง/วัน): รวมการบันทึกให้ส่งขึ้น cloud ได้ไม่เกิน 1 ครั้งต่อ 30 วินาที
  // (ก่อนหน้านี้แค่เลื่อนอ่านก็ส่งทุก ~2 วินาที) ตอนสลับแอป/ปิดแท็บยังส่งทันทีเหมือนเดิม
  const MIN_PUSH_GAP = 30 * 1000;
  let lastPushAt = 0;
  function schedulePush() {
    if (!state.user) return;
    clearTimeout(pushTimer);
    const wait = Math.max(1500, lastPushAt + MIN_PUSH_GAP - Date.now());
    pushTimer = setTimeout(() => { pushTimer = null; pushToCloud(true); }, wait);
  }

  function applyRemote(remoteS, remoteAt, msg) {
    remoteS._updatedAt = remoteAt;
    remoteS._lastSyncedAt = remoteAt;
    remoteS._dirty = false;
    if (state.user) remoteS._syncedUid = state.user.uid;
    bridge.replaceS(remoteS);
    state.lastSyncedAt = remoteAt;
    state.status = 'synced';
    emit();
    if (msg) bridge.toast(msg);
  }

  async function handleFirstSync(uid) {
    state.status = 'syncing';
    state.error = '';
    emit();
    try {
      const snap = await fb.modFs.getDoc(userDocRef(uid));
      const localS = bridge.getS();
      const localHas = bridge.hasData(localS);
      const isFirstBindOnDevice = localS._syncedUid !== uid;

      // สำรองข้อมูลเดิมในเครื่องก่อนซิงค์ครั้งแรกเสมอ (กันเหนียวไม่ให้ไฮไลต์เก่าหายเด็ดขาด)
      if (localHas && isFirstBindOnDevice) {
        try {
          if (!localStorage.getItem('nle-tb-pre-sync-backup')) {
            localStorage.setItem('nle-tb-pre-sync-backup', JSON.stringify(localS));
          }
        } catch (_) {}
      }

      if (!snap.exists() || !snap.data().payload) {
        // บัญชีใหม่บนคลาวด์ → อัปโหลดข้อมูลในเครื่องขึ้นทันที
        localS._updatedAt = localS._updatedAt || Date.now();
        localS._syncedUid = uid;
        await pushToCloud(false);
        await syncAllImages();
        if (localHas) bridge.toast('☁️ อัปโหลดข้อมูลเดิมจากเครื่องนี้ขึ้นคลาวด์แล้ว');
        return;
      }

      const d = snap.data();
      const remoteS = JSON.parse(d.payload);
      const remoteAt = d.updatedAt || remoteS._updatedAt || 0;
      const localAt = localS._updatedAt || 0;
      const lastSynced = localS._lastSyncedAt || 0;

      if (!localHas) {
        // เครื่องใหม่ยังไม่มีข้อมูล → ดึงจากคลาวด์มาเลย
        applyRemote(remoteS, remoteAt, '☁️ ดึงข้อมูลจากบัญชี Google แล้ว');
      } else if (isFirstBindOnDevice) {
        // เครื่องนี้มีข้อมูลเดิมอยู่แล้วและเพิ่งล็อกอินบัญชีนี้ครั้งแรก → รวมข้อมูลเสมอ ห้ามทับของเดิมหาย!
        const merged = mergeState(localS, remoteS);
        merged._syncedUid = uid;
        bridge.replaceS(merged);
        await pushToCloud(false);
        bridge.toast('☁️ รวมไฮไลต์เดิมในเครื่องนี้เข้ากับคลาวด์เรียบร้อย');
      } else if (!localS._dirty && remoteAt > localAt) {
        // ไม่มีงานค้างในเครื่องนี้ และคลาวด์ใหม่กว่า → ใช้คลาวด์
        applyRemote(remoteS, remoteAt, '☁️ อัปเดตข้อมูลล่าสุดจากคลาวด์แล้ว');
      } else if (localS._dirty && remoteAt <= lastSynced) {
        // เครื่องนี้แก้ต่อจากรอบซิงค์ล่าสุด → ดันขึ้นคลาวด์
        await pushToCloud(false);
      } else if (remoteAt !== localAt) {
        // ทั้งสองฝั่งมีข้อมูลต่างกัน → รวมข้อมูลไม่ให้หายแล้วซิงค์ขึ้น
        const merged = mergeState(localS, remoteS);
        merged._syncedUid = uid;
        bridge.replaceS(merged);
        await pushToCloud(false);
        bridge.toast('☁️ รวมข้อมูลจากเครื่องนี้และคลาวด์เรียบร้อย');
      } else {
        state.lastSyncedAt = remoteAt;
        state.status = 'synced';
        emit();
      }
      await syncAllImages();
    } catch (e) {
      console.error('[sync] first sync error:', e);
      state.status = 'error';
      state.error = e.code === 'permission-denied'
        ? 'ยังไม่ได้ตั้งค่า Firestore Rules (ดูคู่มือ FIREBASE_SETUP.md)'
        : (e.message || 'เชื่อมต่อคลาวด์ไม่สำเร็จ');
      emit();
    }
  }

  function startRealtime(uid) {
    stopRealtime();
    unsubDoc = fb.modFs.onSnapshot(userDocRef(uid), snap => {
      if (!snap.exists()) return;
      const d = snap.data();
      if (!d || !d.payload || d.clientId === CLIENT_ID) return;
      const localS = bridge.getS();
      const remoteAt = d.updatedAt || 0;
      const localAt = localS._updatedAt || 0;
      if (remoteAt <= localAt) return;
      try {
        const remoteS = JSON.parse(d.payload);
        if (localS._dirty) {
          const merged = mergeState(localS, remoteS);
          bridge.replaceS(merged);
          schedulePush();
        } else {
          applyRemote(remoteS, remoteAt, '☁️ ซิงค์ข้อมูลล่าสุดจากเครื่องอื่นแล้ว');
          syncAllImages();
        }
      } catch (e) {
        console.warn('[sync] bad snapshot payload:', e);
      }
    }, err => {
      console.warn('[sync] snapshot listener error:', err);
    });
  }

  function stopRealtime() {
    if (unsubDoc) { unsubDoc(); unsubDoc = null; }
  }

  /* ---------- Presence: ใครล็อกอิน/ออนไลน์อยู่ (presence/{uid}) ----------
     ทุกเครื่องที่ล็อกอินส่ง heartbeat ทุก 60 วินาทีขณะเปิดหน้าเว็บอยู่
     Firestore Rules อนุญาตให้อ่านได้เฉพาะบัญชีเจ้าของเท่านั้น (ตรวจฝั่ง server) */
  const PRESENCE_EVERY = 5 * 60 * 1000; // ส่งสถานะทุก 5 นาที (ประหยัดโควตาเขียน)
  let lastBeatAt = 0;
  let presenceTimer = null;

  function presenceRef(uid) {
    return fb.modFs.doc(fb.db, 'presence', uid);
  }

  async function presenceBeat(signedIn) {
    if (!fb || !state.user || !state.user.email || !navigator.onLine) return;
    if (signedIn !== false && document.visibilityState === 'hidden') return;
    try {
      await fb.modFs.setDoc(presenceRef(state.user.uid), {
        email: state.user.email.toLowerCase(),
        lastSeen: fb.modFs.serverTimestamp(),
        signedIn: signedIn !== false
      }, { merge: true });
    } catch (e) {
      // ยังไม่ได้อัปเดต Firestore Rules ให้มี presence → เงียบไว้ ไม่กระทบการใช้งาน
    }
  }

  // ผู้เยี่ยมชมที่ไม่ได้ล็อกอิน: นับเป็นจำนวนอย่างเดียว (visitors/{randomId} เก็บแค่ lastSeen ไม่มีอีเมล)
  function visitorId() {
    try {
      let id = localStorage.getItem('nle-visitor-id');
      if (!id || !/^[a-z0-9]{12,40}$/.test(id)) {
        id = (Math.random().toString(36).slice(2) + Date.now().toString(36)).replace(/[^a-z0-9]/g, '').slice(0, 32);
        localStorage.setItem('nle-visitor-id', id);
      }
      return id;
    } catch (_) {
      return CLIENT_ID.replace(/[^a-z0-9]/g, '').slice(0, 32);
    }
  }

  async function visitorBeat() {
    if (!fb || !state.ready || state.user || !navigator.onLine || document.visibilityState === 'hidden') return;
    try {
      await fb.modFs.setDoc(fb.modFs.doc(fb.db, 'visitors', visitorId()), { lastSeen: fb.modFs.serverTimestamp() });
    } catch (e) {
      // ยังไม่ได้อัปเดต Firestore Rules ให้มี visitors → เงียบไว้
    }
  }

  // ไม่นับเครื่องของเจ้าของ (บัญชีเจ้าของ / เครื่องที่เคยเปิดโหมดเจ้าของ / localhost) — นับเฉพาะเพื่อนที่ใช้เวอร์ชัน publish
  const OWNER_EMAIL = 'jinjuta.nanny84@docchula.com';
  function isOwnerDevice() {
    if (state.user && (state.user.email || '').toLowerCase() === OWNER_EMAIL) return true;
    if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') return true;
    try { return localStorage.getItem('nle-owner-preview') === '1'; } catch (_) { return false; }
  }

  function heartbeat(force) {
    if (isOwnerDevice()) return;
    if (!force && Date.now() - lastBeatAt < PRESENCE_EVERY - 15000) return;
    if (document.visibilityState === 'hidden' || !navigator.onLine || !state.ready) return;
    lastBeatAt = Date.now();
    if (state.user) presenceBeat(true);
    else visitorBeat();
  }

  function startPresence() {
    if (presenceTimer) return;
    presenceTimer = setInterval(() => heartbeat(false), 30 * 1000);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') heartbeat(false);
  });

  // จำนวนผู้เยี่ยมชมที่ไม่ได้ล็อกอินซึ่งใช้งานภายใน windowMs ล่าสุด (อ่านได้เฉพาะเจ้าของตาม Rules)
  async function countVisitors(windowMs) {
    const f = await loadFirebase();
    if (!f) throw Object.assign(new Error('not-configured'), { code: 'not-configured' });
    const q = f.modFs.query(
      f.modFs.collection(f.db, 'visitors'),
      f.modFs.where('lastSeen', '>=', f.modFs.Timestamp.fromMillis(Date.now() - windowMs))
    );
    const snap = await f.modFs.getCountFromServer(q);
    return snap.data().count || 0;
  }

  // สำหรับหน้า 👥 Online ของเจ้าของ: อ่านรายการ presence ครั้งเดียว (ไม่ฟัง realtime เพื่อประหยัดโควตาอ่าน)
  // sinceMs > 0 = อ่านเฉพาะคนที่ใช้งานหลังเวลานั้น (ถ้าไม่ใช่เจ้าของ server จะตอบ permission-denied)
  async function listPresence(sinceMs) {
    const f = await loadFirebase();
    if (!f) throw Object.assign(new Error('not-configured'), { code: 'not-configured' });
    const col = f.modFs.collection(f.db, 'presence');
    const q = sinceMs ? f.modFs.query(col, f.modFs.where('lastSeen', '>=', f.modFs.Timestamp.fromMillis(sinceMs))) : col;
    const snap = await f.modFs.getDocs(q);
    const list = [];
    snap.forEach(d => {
      const x = d.data({ serverTimestamps: 'estimate' }) || {};
      list.push({
        uid: d.id,
        email: String(x.email || ''),
        lastSeen: x.lastSeen && x.lastSeen.toMillis ? x.lastSeen.toMillis() : 0,
        signedIn: x.signedIn !== false
      });
    });
    return list;
  }

  // ผู้ใช้ทุกคนที่เคยล็อกอิน (ทุกเวอร์ชัน แม้เวอร์ชันเก่าที่ไม่มี presence) จากเอกสาร users/{uid} ของ Cloud Sync
  // ใช้ REST runQuery แบบเลือกเฉพาะ email/displayName/updatedAt จึงไม่ดาวน์โหลดข้อมูลโน้ตของเพื่อน (Rules อนุญาตเฉพาะเจ้าของ)
  async function listUsers(sinceMs) {
    const f = await loadFirebase();
    if (!f || !f.auth.currentUser) throw Object.assign(new Error('not-signed-in'), { code: 'unauthenticated' });
    const token = await f.auth.currentUser.getIdToken();
    const pid = window.NLE_FIREBASE_CONFIG.projectId;
    const sq = {
      from: [{ collectionId: 'users' }],
      select: { fields: [{ fieldPath: 'email' }, { fieldPath: 'displayName' }, { fieldPath: 'updatedAt' }] }
    };
    if (sinceMs) sq.where = { fieldFilter: { field: { fieldPath: 'updatedAt' }, op: 'GREATER_THAN_OR_EQUAL', value: { integerValue: String(Math.floor(sinceMs)) } } };
    const res = await fetch(`https://firestore.googleapis.com/v1/projects/${pid}/databases/(default)/documents:runQuery`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify({ structuredQuery: sq })
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      const st = data && data[0] && data[0].error ? data[0].error.status : (data && data.error ? data.error.status : '');
      const code = st === 'PERMISSION_DENIED' ? 'permission-denied' : st === 'RESOURCE_EXHAUSTED' ? 'resource-exhausted' : ('http-' + res.status);
      throw Object.assign(new Error(code), { code });
    }
    const num = v => v ? Number(v.integerValue != null ? v.integerValue : v.doubleValue != null ? v.doubleValue : 0) : 0;
    const str = v => v && v.stringValue != null ? v.stringValue : '';
    return (data || []).filter(r => r && r.document).map(r => {
      const d = r.document, fl = d.fields || {};
      return { uid: d.name.split('/').pop(), email: str(fl.email), displayName: str(fl.displayName), updatedAt: num(fl.updatedAt) };
    });
  }

  /* ---------- Remote Feature Flags (appConfig/flags) สำหรับปุ่ม Publish ของเจ้าของ ---------- */
  function flagsDocRef() {
    return fb.modFs.doc(fb.db, 'appConfig', 'flags');
  }

  function emitFlags() {
    if (bridge && bridge.onFlagsChange) bridge.onFlagsChange(Object.assign({}, pubFlags), Object.assign({}, flagsStatus));
  }

  function startFlagsRealtime() {
    if (!fb || unsubFlags) return;
    try {
      unsubFlags = fb.modFs.onSnapshot(flagsDocRef(), snap => {
        flagsStatus.loaded = true;
        flagsStatus.error = '';
        const d = snap.exists() ? snap.data() : null;
        pubFlags = (d && d.published && typeof d.published === 'object') ? Object.assign({}, d.published) : {};
        try { localStorage.setItem('nle-pub-flags', JSON.stringify(pubFlags)); } catch (_) {}
        emitFlags();
      }, err => {
        flagsStatus.loaded = true;
        flagsStatus.error = err && err.code ? err.code : 'error';
        emitFlags();
      });
    } catch (e) {
      flagsStatus.loaded = true;
      flagsStatus.error = e && e.code ? e.code : 'error';
      emitFlags();
    }
  }

  async function setPublishedFlags(patch) {
    if (!state.user) throw new Error('กรุณาล็อกอินด้วยบัญชีเจ้าของก่อนกด Publish');
    const f = await loadFirebase();
    if (!f) throw new Error('ยังไม่ได้เชื่อมต่อ Firebase');
    const next = Object.assign({}, pubFlags, patch);
    await f.modFs.setDoc(flagsDocRef(), {
      published: next,
      updatedAt: Date.now(),
      updatedBy: state.user.email || ''
    }, { merge: true });
    pubFlags = next;
    flagsStatus.loaded = true;
    flagsStatus.error = '';
    try { localStorage.setItem('nle-pub-flags', JSON.stringify(pubFlags)); } catch (_) {}
    emitFlags();
    return Object.assign({}, pubFlags);
  }

  /* ---------- Owner-editable content (appConfig/<key>, เก็บเป็น JSON string) ---------- */
  const CONTENT_KEYS = ['launchPlo12', 'meqGuide', 'siteGuide', 'ownerCats'];
  const contentCache = {};
  let unsubContent = [];
  CONTENT_KEYS.forEach(k => {
    try { const v = localStorage.getItem('nle-content-' + k); if (v) contentCache[k] = JSON.parse(v); } catch (_) {}
  });
  function startContentRealtime() {
    if (!fb || unsubContent.length) return;
    CONTENT_KEYS.forEach(k => {
      try {
        unsubContent.push(fb.modFs.onSnapshot(fb.modFs.doc(fb.db, 'appConfig', k), snap => {
          const d = snap.exists() ? snap.data() : null;
          let v = null;
          if (d && typeof d.json === 'string' && d.json) { try { v = JSON.parse(d.json); } catch (_) {} }
          if (v) contentCache[k] = { value: v, updatedAt: d.updatedAt || 0 };
          else delete contentCache[k];
          try {
            if (v) localStorage.setItem('nle-content-' + k, JSON.stringify(contentCache[k]));
            else localStorage.removeItem('nle-content-' + k);
          } catch (_) {}
          if (bridge && bridge.onContentChange) bridge.onContentChange(k);
        }, () => {}));
      } catch (_) {}
    });
  }
  function getContent(k) {
    const c = contentCache[k];
    return c ? JSON.parse(JSON.stringify(c.value)) : null;
  }
  function getContentMeta(k) {
    const c = contentCache[k];
    return c ? { updatedAt: c.updatedAt || 0 } : null;
  }
  async function setContent(k, value) {
    if (CONTENT_KEYS.indexOf(k) < 0) throw new Error('unknown content key');
    if (!state.user) throw new Error('กรุณาล็อกอินด้วยบัญชีเจ้าของก่อนกด Publish');
    const f = await loadFirebase();
    if (!f) throw new Error('ยังไม่ได้เชื่อมต่อ Firebase');
    const json = value == null ? '' : JSON.stringify(value);
    await f.modFs.setDoc(f.modFs.doc(f.db, 'appConfig', k), { json, updatedAt: Date.now(), updatedBy: state.user.email || '' });
    if (value == null) delete contentCache[k];
    else contentCache[k] = { value: JSON.parse(json), updatedAt: Date.now() };
    try {
      if (value == null) localStorage.removeItem('nle-content-' + k);
      else localStorage.setItem('nle-content-' + k, JSON.stringify(contentCache[k]));
    } catch (_) {}
    if (bridge && bridge.onContentChange) bridge.onContentChange(k);
  }

  /* ---------- Feedback (collection feedback: ใครก็ส่งได้ · เจ้าของอ่าน/ลบได้คนเดียว) ---------- */
  async function submitFeedback(fb0) {
    const f = await loadFirebase();
    if (!f) throw new Error('ยังไม่ได้เชื่อมต่อ Firebase');
    const cut = (v, n) => String(v == null ? '' : v).slice(0, n);
    const data = {
      rating: Math.max(0, Math.min(5, parseInt(fb0.rating, 10) || 0)),
      liked: cut(fb0.liked, 2000),
      improve: cut(fb0.improve, 2000),
      ideas: cut(fb0.ideas, 2000),
      src: cut(fb0.src || 'web', 40),
      ver: cut(CACHE_NAME, 40),
      at: f.modFs.serverTimestamp()
    };
    if (fb0.withName && state.user) {
      data.uid = state.user.uid;
      data.name = cut(state.user.displayName, 120);
      data.email = cut(state.user.email, 200);
    }
    await f.modFs.addDoc(f.modFs.collection(f.db, 'feedback'), data);
  }
  async function listFeedback() {
    const f = await loadFirebase();
    if (!f || !state.user) throw new Error('กรุณาล็อกอินด้วยบัญชีเจ้าของก่อน');
    const q = f.modFs.query(f.modFs.collection(f.db, 'feedback'), f.modFs.orderBy('at', 'desc'), f.modFs.limit(500));
    const snap = await f.modFs.getDocs(q);
    const out = [];
    snap.forEach(d => {
      const x = d.data() || {};
      out.push(Object.assign({}, x, { id: d.id, at: x.at && x.at.toMillis ? x.at.toMillis() : 0 }));
    });
    return out;
  }
  async function deleteFeedback(id) {
    const f = await loadFirebase();
    if (!f || !state.user) throw new Error('กรุณาล็อกอินด้วยบัญชีเจ้าของก่อน');
    await f.modFs.deleteDoc(f.modFs.doc(f.db, 'feedback', id));
  }

  async function setPublishedFlag(key, value) {
    return setPublishedFlags({ [key]: !!value });
  }

  async function signInGoogle() {
    if (!state.configured) {
      bridge.toast('ยังไม่ได้ใส่ค่า Firebase Config ใน assets/firebase-config.js');
      return;
    }
    state.status = 'connecting';
    state.error = '';
    emit();
    try {
      const f = await loadFirebase();
      const provider = new f.modAuth.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      try {
        await f.modAuth.signInWithPopup(f.auth, provider);
      } catch (e) {
        if (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment') {
          await f.modAuth.signInWithRedirect(f.auth, provider);
        } else if (e.code === 'auth/popup-closed-by-user' || e.code === 'auth/cancelled-popup-request') {
          state.status = 'idle';
          emit();
        } else {
          throw e;
        }
      }
    } catch (e) {
      console.error('[sync] signIn error:', e);
      state.status = 'error';
      state.error = e.code === 'auth/unauthorized-domain'
        ? `โดเมน ${location.hostname} ยังไม่ได้เพิ่มใน Firebase → Authentication → Authorized domains`
        : (e.message || 'เข้าสู่ระบบไม่สำเร็จ');
      emit();
      bridge.toast(state.error);
    }
  }

  async function signOut() {
    clearTimeout(pushTimer);
    pushTimer = null;
    stopRealtime();
    if (!isOwnerDevice()) await presenceBeat(false);
    if (fb && fb.auth) {
      await fb.modAuth.signOut(fb.auth).catch(() => {});
    }
    try { localStorage.removeItem('nle-owner-preview'); } catch (_) {}
    state.user = null;
    state.status = 'idle';
    state.error = '';
    emit();
    bridge.toast('ออกจากระบบแล้ว (ข้อมูลในเครื่องยังอยู่ครบ)');
  }

  async function syncNow() {
    if (!state.user) return;
    clearTimeout(pushTimer);
    pushTimer = null;
    await handleFirstSync(state.user.uid);
  }

  let authBound = false;
  async function connectFirebase() {
    if (!state.configured || authBound) return;
    try {
      state.status = 'connecting';
      state.error = '';
      emit();
      const f = await loadFirebase();
      if (!f || authBound) return;
      authBound = true;
      startFlagsRealtime();
      startContentRealtime();
      startPresence();
      f.modAuth.getRedirectResult(f.auth).catch(e => {
        if (e && e.code) { state.error = e.message; emit(); }
      });
      f.modAuth.onAuthStateChanged(f.auth, async user => {
        state.ready = true;
        if (user) {
          state.user = {
            uid: user.uid,
            email: user.email || '',
            displayName: user.displayName || user.email || 'Google User',
            photoURL: user.photoURL || ''
          };
          emit();
          heartbeat(true);
          await handleFirstSync(user.uid);
          startRealtime(user.uid);
        } else {
          stopRealtime();
          state.user = null;
          state.status = 'idle';
          emit();
          heartbeat(true);
        }
      });
    } catch (e) {
      console.warn('[sync] firebase init error:', e);
      state.ready = true;
      state.status = navigator.onLine ? 'error' : 'offline';
      state.error = navigator.onLine ? 'โหลดระบบ Google Login ไม่สำเร็จ' : 'ออฟไลน์อยู่';
      emit();
    }
  }

  async function init(b) {
    bridge = b;
    registerSW();
    state.configured = hasValidConfig(window.NLE_FIREBASE_CONFIG);
    emit();

    if (!state.configured) {
      state.ready = true;
      emit();
      return;
    }

    await connectFirebase();
  }

  window.NLE_SYNC = {
    init,
    getState: () => Object.assign({}, state),
    signInGoogle,
    signOut,
    syncNow,
    schedulePush,
    syncImagePut,
    installPWA,
    cacheAllOffline,
    getPublishedFlags: () => Object.assign({}, pubFlags),
    getFlagsStatus: () => Object.assign({}, flagsStatus),
    setPublishedFlag,
    setPublishedFlags,
    getContent,
    getContentMeta,
    setContent,
    submitFeedback,
    listFeedback,
    deleteFeedback,
    listPresence,
    listUsers,
    countVisitors
  };
})();
