/* Nukie (นูคกี้) — Interactive Nuclear Medicine Atlas View & Controller
 * Twin of Raydie · Soft Kawaii-Ida + 3 Scan Color Modes (TEN / Gamma Film / Heatmap) + Anatomy vs Physiology + Half-Life Lab + Theranostics
 */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  /* 24x24 Single-Line UI Icons */
  const IC_PATHS = {
    home: '<path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z"/><path d="M9.5 20.5v-6h5v6"/>',
    scan: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    basics: '<path d="M13 3 5.5 13h5.5l-1 8L18.5 11H13z"/>',
    therapy: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v3M21 12h-3M12 21v-3M3 12h3"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 10.5v5.5M12 7.5h.01"/>',
    swap: '<path d="M7 7h11l-3-3M17 17H6l3 3"/>',
    compare: '<rect x="3" y="4" width="7.5" height="16" rx="1.8"/><rect x="13.5" y="4" width="7.5" height="16" rx="1.8"/>',
    quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.7 2.2c-.8.4-1.2.9-1.2 1.8v.5M12 17h.01"/>',
    dot: '<circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>',
    pin: '<path d="M12 20.5s6-5.2 6-10.5a6 6 0 1 0-12 0c0 5.3 6 10.5 6 10.5Z"/><circle cx="12" cy="10" r="2.2"/>',
    bone: '<path d="M7 5a2 2 0 1 1 3 1.7l4 9.6a2 2 0 1 1-2.5 2.5l-4.8-9.2A2 2 0 0 1 7 5Z"/>',
    endo: '<path d="M12 4v16M7 9c-2 0-3 2-3 4.5S5.5 18 7.5 17c1.5-.8 2.5-2 4.5-2s3 1.2 4.5 2c2 1 3.5-1 3.5-3.5S19 9 17 9c-2 0-3 1.5-5 1.5S9 9 7 9Z"/>',
    cardiac: '<path d="M12 20s-7-4.5-7-9.5a4.2 4.2 0 0 1 7-3 4.2 4.2 0 0 1 7 3c0 5-7 9.5-7 9.5Z"/>',
    lung: '<path d="M12 4v7M12 11c-3.5 0-6.5 2.5-6.5 6.5 0 2 1.5 2.5 3 2.5 1.8 0 3.5-1.5 3.5-3.5M12 11c3.5 0 6.5 2.5 6.5 6.5 0 2-1.5 2.5-3 2.5-1.8 0-3.5-1.5-3.5-3.5"/>',
    renal: '<path d="M8.5 6c-2.5 0-4 2.5-3.5 5.5.4 2.5 1.8 4 3.5 4 1.3 0 2-1.2 1-2.5-.6-.8-.6-1.5 0-2.3 1-1.2.3-4.7-1-4.7ZM15.5 6c2.5 0 4 2.5 3.5 5.5-.4 2.5-1.8 4-3.5 4-1.3 0-2-1.2-1-2.5.6-.8.6-1.5 0-2.3-1-1.2-.3-4.7 1-4.7Z"/>',
    brain: '<circle cx="12" cy="12" r="8"/><path d="M12 4v16M8 8.5c1.5 1 1.5 3 0 4M16 8.5c-1.5 1-1.5 3 0 4"/>',
    gi: '<path d="M7 6c0-1.5 2-2.5 5-2.5s5 1 5 2.5-2 2.5-5 2.5-5 1.2-5 3 2 3 5 3 5 1.2 5 3-2 2.5-5 2.5-5-1-5-2.5"/>',
    hn: '<path d="M8 4.5c-2.5 1-3.5 4-3 7 .4 2.6 2 4 3.5 4.5V20h7v-4c1.5-.5 3.1-1.9 3.5-4.5.5-3-.5-6-3-7"/><path d="M9.5 10h.01M14.5 10h.01M10 13.5h4"/>',
    cases: '<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M9 3.5V6h6V3.5M8.5 11h7M8.5 14.5h4.5"/><path d="m14.5 17 1.3 1.3 2.7-2.8"/>',
    guide: '<path d="M4 6.5h9M4 12h6M4 17.5h9"/><circle cx="16.5" cy="12" r="3.5"/><path d="m19 14.5 2 2"/>',
    ext: '<path d="M14 4h6v6M20 4l-8.5 8.5M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    onco: '<circle cx="12" cy="12" r="3"/><circle cx="6" cy="7" r="2"/><circle cx="18" cy="7" r="2"/><circle cx="12" cy="19" r="2"/><path d="M7.5 8.5 10 10.5M16.5 8.5 14 10.5M12 15v2"/>'
  };
  function ic(name, size) {
    const s = size || 15;
    return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC_PATHS[name] || IC_PATHS.scan}</svg>`;
  }

  const SHAPE_SYM = {
    circle: '○', square: '□', triangle: '△', diamond: '◆',
    heart: '♥', star: '★', hex: '⬡', capsule: '▭'
  };

  function framePath(shape) {
    if (shape === 'circle') return '<circle cx="32" cy="32" r="28" fill="#0d1229" stroke="STROKE" stroke-width="2.4"/>';
    if (shape === 'square') return '<rect x="6" y="6" width="52" height="52" rx="10" fill="#0d1229" stroke="STROKE" stroke-width="2.4"/>';
    if (shape === 'triangle') return '<polygon points="32,4 59,54 5,54" fill="#0d1229" stroke="STROKE" stroke-width="2.4" stroke-linejoin="round"/>';
    if (shape === 'diamond') return '<polygon points="32,4 60,32 32,60 4,32" fill="#0d1229" stroke="STROKE" stroke-width="2.4" stroke-linejoin="round"/>';
    if (shape === 'heart') return '<path d="M32 57 C11 43 6 30 11 19 C15 11 25 11 32 19 C39 11 49 11 53 19 C58 30 53 43 32 57 Z" fill="#0d1229" stroke="STROKE" stroke-width="2.4" stroke-linejoin="round"/>';
    if (shape === 'star') return '<polygon points="32,4 40,21 59,23 45,36 49,55 32,46 15,55 19,36 5,23 24,21" fill="#0d1229" stroke="STROKE" stroke-width="2.2" stroke-linejoin="round"/>';
    if (shape === 'hex') return '<polygon points="32,4 56,18 56,46 32,60 8,46 8,18" fill="#0d1229" stroke="STROKE" stroke-width="2.4" stroke-linejoin="round"/>';
    return '<rect x="5" y="13" width="54" height="38" rx="19" fill="#0d1229" stroke="STROKE" stroke-width="2.4"/>';
  }

  function renderLesionIcon(l, sysMeta, size) {
    const s = size || 44;
    const col = (sysMeta && sysMeta.color) || '#a78bfa';
    const shape = (sysMeta && sysMeta.shape) || 'diamond';
    const word = (l.iconWord || l.id.slice(0, 6)).toUpperCase().slice(0, 8);
    const frame = framePath(shape).replace('STROKE', col);
    const ty = shape === 'capsule' ? 45 : 49;
    const isCold = /cold|no |scar|infarct|dot|ad|epilep|pe|copd/.test((l.iconWord + ' ' + l.id).toLowerCase());
    const motif = isCold
      ? `<circle cx="32" cy="26" r="8" fill="#050814" stroke="${col}" stroke-width="2.4" stroke-dasharray="3.5 2"/>`
      : `<circle cx="32" cy="26" r="8.5" fill="#fde047" opacity="0.28"/><circle cx="32" cy="26" r="4.5" fill="#fde047"/>`;
    return `<svg viewBox="0 0 64 64" width="${s}" height="${s}" aria-hidden="true" style="flex-shrink:0">
      ${frame}${motif}
      <text x="32" y="${ty}" text-anchor="middle" fill="#f8fafc" font-size="${word.length > 6 ? 7.0 : 8.2}" font-weight="800" font-family="system-ui,sans-serif" letter-spacing="0.03em">${esc(word)}</text>
    </svg>`;
  }

  /* Nukie Home Ida Glowing Tracer Body Map (8 Organ Systems + Front/Back + Layers) */
  function renderHomeBodySvg(state, D) {
    const isBack = state.bodyView === 'back';
    const L = state.bodyLayers;
    const sysCounts = {};
    D.SYSTEMS.forEach(s => {
      const vCnt = s.regions.reduce((a, r) => a + r.views.length, 0);
      const lCnt = Object.values(D.LESIONS).filter(x => x.sys === s.id).length;
      sysCounts[s.id] = { v: vCnt, l: lCnt, color: s.color, label: s.label, shape: s.shape };
    });

    const pins = isBack
      ? [
          { sys: 'brain', x: 230, y: 120, lx: 356, ly: 108 },
          { sys: 'hn', x: 230, y: 158, lx: 96, ly: 160 },
          { sys: 'lung', x: 204, y: 242, lx: 96, ly: 236 },
          { sys: 'bone', x: 230, y: 274, lx: 360, ly: 256 },
          { sys: 'renal', x: 252, y: 330, lx: 360, ly: 338 },
          { sys: 'onco', x: 184, y: 458, lx: 96, ly: 458 }
        ]
      : [
          { sys: 'brain', x: 230, y: 118, lx: 356, ly: 108 },
          { sys: 'endo', x: 230, y: 170, lx: 98, ly: 164 },
          { sys: 'hn', x: 222, y: 148, lx: 98, ly: 124 },
          { sys: 'lung', x: 196, y: 240, lx: 94, ly: 232 },
          { sys: 'cardiac', x: 246, y: 254, lx: 362, ly: 242 },
          { sys: 'gi', x: 214, y: 312, lx: 94, ly: 312 },
          { sys: 'renal', x: 254, y: 344, lx: 362, ly: 344 },
          { sys: 'onco', x: 182, y: 214, lx: 362, ly: 184 },
          { sys: 'bone', x: 188, y: 468, lx: 94, ly: 468 }
        ];

    return `<svg class="nk-body-svg" viewBox="0 0 460 630" id="nkBodySvg">
      <defs>
        <filter id="nkGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="nkAura" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="16" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <linearGradient id="nkHatL" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ddd6fe"/><stop offset="100%" stop-color="#a78bfa"/></linearGradient>
        <linearGradient id="nkHatR" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#a78bfa"/><stop offset="100%" stop-color="#6d28d9"/></linearGradient>
        <linearGradient id="nkBodyL" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f5f3ff" stop-opacity="0.9"/><stop offset="100%" stop-color="#c4b5fd" stop-opacity="0.68"/></linearGradient>
        <linearGradient id="nkBodyR" x1="1" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ddd6fe" stop-opacity="0.86"/><stop offset="100%" stop-color="#8b5cf6" stop-opacity="0.58"/></linearGradient>
      </defs>

      <!-- Twinkling Monument Valley stars -->
      <g fill="#fde047" opacity="0.8">
        <path class="nk-star" d="M74 70 L76 77 L83 79 L76 81 L74 88 L72 81 L65 79 L72 77 Z"/>
        <path class="nk-star" style="animation-delay:1.1s" fill="#6ee7b7" d="M388 84 L390 90 L396 92 L390 94 L388 100 L386 94 L380 92 L386 90 Z"/>
        <path class="nk-star" style="animation-delay:0.6s" fill="#f472b6" d="M58 380 L59.5 385 L64.5 386.5 L59.5 388 L58 393 L56.5 388 L51.5 386.5 L56.5 385 Z"/>
        <path class="nk-star" style="animation-delay:1.8s" fill="#c4b5fd" d="M402 430 L404 436 L410 438 L404 440 L402 446 L400 440 L394 438 L400 436 Z"/>
      </g>

      <ellipse cx="230" cy="310" rx="112" ry="202" fill="#8b5cf6" opacity="0.13" filter="url(#nkAura)"/>

      <!-- Isometric Diamond Pedestal -->
      <g transform="translate(230,575)">
        <polygon points="0,-24 98,0 0,24 -98,0" fill="#1e2246" stroke="#c4b5fd" stroke-opacity="0.5" stroke-width="1.2"/>
        <polygon points="-98,0 0,24 0,40 -98,16" fill="#0f1430"/>
        <polygon points="98,0 0,24 0,40 98,16" fill="#1b184a"/>
      </g>

      <g class="nk-float">
        <!-- Violet Split Cone Hat (Nukie Twin Signature) -->
        <polygon points="230,22 200,96 230,96" fill="url(#nkHatL)"/>
        <polygon points="230,22 260,96 230,96" fill="url(#nkHatR)"/>

        <!-- Head (Brain DaTscan/FDG) -->
        <g class="nk-zone" data-go-sys="brain">
          <circle cx="230" cy="122" r="30" fill="#f8fafc" stroke="#c4b5fd" stroke-width="1.4"/>
          ${!isBack ? '<circle cx="219" cy="123" r="3.4" fill="#0f172a"/><circle cx="241" cy="123" r="3.4" fill="#0f172a"/>' : '<path d="M210 112 Q230 100 250 112" fill="none" stroke="#94a3b8" stroke-width="1.5" opacity="0.6"/>'}
        </g>

        <!-- Neck & Glowing Butterfly Thyroid (Endocrine) -->
        <g class="nk-zone" data-go-sys="endo">
          <rect x="216" y="150" width="28" height="32" rx="10" fill="#cbd5e1" opacity="0.88"/>
          ${!isBack ? '<path d="M225,166 L235,166 C240,160 245,164 244,171 C243,177 238,178 235,174 L225,174 C222,178 217,177 216,171 C215,164 220,160 225,166 Z" fill="#f472b6" filter="url(#nkGlow)"/>' : ''}
        </g>

        <!-- Torso & Limbs -->
        <g opacity="${L.zones ? '1' : '0.26'}">
          <path d="M230 182 L176 196 L168 310 L182 390 L230 396 Z" fill="url(#nkBodyL)"/>
          <path d="M230 182 L284 196 L292 310 L278 390 L230 396 Z" fill="url(#nkBodyR)"/>
          <g class="nk-zone" data-go-sys="bone">
            <path d="M174 202 L144 345 Q142 358 154 358 L166 346 L180 245 Z" fill="#93c5fd" opacity="0.82"/>
            <path d="M286 202 L316 345 Q318 358 306 358 L294 346 L280 245 Z" fill="#60a5fa" opacity="0.78"/>
            <path d="M186 390 L176 556 Q188 566 202 556 L220 404 Z" fill="#93c5fd" opacity="0.82"/>
            <path d="M274 390 L284 556 Q272 566 258 556 L240 404 Z" fill="#60a5fa" opacity="0.78"/>
          </g>
        </g>

        <!-- Layer: Bone Scan Skeleton -->
        <g opacity="${L.skel ? '0.92' : '0'}" style="transition:opacity .2s">
          <g class="nk-zone" data-go-sys="bone">
            <rect x="223" y="180" width="14" height="202" rx="7" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.4"/>
            <path d="M184 372 Q230 398 276 372 Q268 408 230 406 Q192 408 184 372 Z" fill="none" stroke="#bae6fd" stroke-width="2.5" opacity="0.8"/>
            <line x1="200" y1="406" x2="190" y2="540" stroke="#bae6fd" stroke-width="4" stroke-linecap="round" opacity="0.68"/>
            <line x1="260" y1="406" x2="270" y2="540" stroke="#bae6fd" stroke-width="4" stroke-linecap="round" opacity="0.68"/>
          </g>
        </g>

        <!-- Layer: Tracer Hot-Spots & Organs -->
        <g opacity="${L.organs ? '0.96' : '0'}" style="transition:opacity .2s">
          <g class="nk-zone" data-go-sys="lung">
            <path d="M222 206 C194 206 182 238 184 274 C186 286 208 288 222 276 Z" fill="#5eead4" opacity="0.68" stroke="#ccfbf1" stroke-width="1.2"/>
            <path d="M238 206 C266 206 278 238 276 274 C274 286 252 288 238 276 Z" fill="#5eead4" opacity="0.68" stroke="#ccfbf1" stroke-width="1.2"/>
          </g>
          ${!isBack ? `<g class="nk-zone" data-go-sys="cardiac"><path d="M232 238 C222 228 214 242 222 256 C230 268 244 274 252 268 C260 258 256 238 242 236 Z" fill="#fb7185" stroke="#ffe4e6" stroke-width="1.4" filter="url(#nkGlow)"/></g>` : ''}
          ${!isBack ? `<g class="nk-zone" data-go-sys="gi"><path d="M188 294 L234 294 L220 326 L186 320 Z" fill="#fb923c" opacity="0.8"/></g>` : ''}
          <g class="nk-zone" data-go-sys="renal">
            <ellipse cx="206" cy="336" rx="10" ry="15" fill="#34d399" opacity="0.88" stroke="#a7f3d0" stroke-width="1.2"/>
            <ellipse cx="254" cy="336" rx="10" ry="15" fill="#34d399" opacity="0.88" stroke="#a7f3d0" stroke-width="1.2"/>
            <circle cx="230" cy="382" r="12" fill="#fde047" opacity="0.72" filter="url(#nkGlow)"/>
          </g>
        </g>

        <!-- Layer: Lymphatics & PET Hot-Spots -->
        <g opacity="${L.hotspots ? '0.95' : '0'}" style="transition:opacity .2s">
          <g class="nk-zone" data-go-sys="onco">
            <circle cx="182" cy="214" r="6.5" fill="#fde047" filter="url(#nkGlow)" class="nk-hot-pulse"/>
            <circle cx="278" cy="214" r="5" fill="#fbbf24" opacity="0.8"/>
            <circle cx="204" cy="398" r="5.5" fill="#fde047" opacity="0.82"/>
            <circle cx="256" cy="398" r="5.5" fill="#fde047" opacity="0.82"/>
          </g>
        </g>

        <!-- Callout Pins -->
        ${pins.map(p => {
          const c = sysCounts[p.sys];
          if (!c) return '';
          return `<g class="nk-zone-pin" data-go-sys="${p.sys}">
            <line x1="${p.x}" y1="${p.y}" x2="${p.lx}" y2="${p.ly}" stroke="${c.color}" stroke-width="1.2" stroke-dasharray="3 2" opacity="0.75"/>
            <circle cx="${p.x}" cy="${p.y}" r="5.5" fill="${c.color}" stroke="#0b1122" stroke-width="1.8"/>
            <rect x="${p.lx - 56}" y="${p.ly - 14}" width="112" height="28" rx="14" fill="#0d1229" stroke="${c.color}" stroke-width="1.4"/>
            <text x="${p.lx}" y="${p.ly - 1}" text-anchor="middle" fill="#f8fafc" font-size="9.5" font-weight="800">${SHAPE_SYM[c.shape]} ${esc(c.label)}</text>
            <text x="${p.lx}" y="${p.ly + 10}" text-anchor="middle" fill="${c.color}" font-size="8" font-weight="700">${c.v} studies · ${c.l} patterns</text>
          </g>`;
        }).join('')}
      </g>
    </svg>`;
  }

  /* Pin Collision Avoidance */
  function layoutPins(items, minDist) {
    const pts = items.map(it => ({ it, x: it.x, y: it.y }));
    const d = minDist || 6.2;
    for (let iter = 0; iter < 16; iter++) {
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[j].x - pts[i].x;
          const dy = pts[j].y - pts[i].y;
          const dist = Math.hypot(dx, dy) || 0.1;
          if (dist < d) {
            const push = (d - dist) * 0.5;
            const ux = dx / dist, uy = dy / dist;
            pts[i].x = Math.max(7, Math.min(93, pts[i].x - ux * push));
            pts[i].y = Math.max(8, Math.min(92, pts[i].y - uy * push));
            pts[j].x = Math.max(7, Math.min(93, pts[j].x + ux * push));
            pts[j].y = Math.max(8, Math.min(92, pts[j].y + uy * push));
          }
        }
      }
    }
    return pts;
  }

  /* Main Nukie Page Renderer */
  function renderNukiePage(container, ctx) {
    const D = window.NUKIE_DATA;
    const A = window.NUKIE_ART;
    if (!D || !A) {
      container.innerHTML = '<p style="padding:20px;color:#94a3b8">กำลังโหลดข้อมูล Nukie…</p>';
      return;
    }

    const sysById = {};
    D.SYSTEMS.forEach(s => { sysById[s.id] = s; });

    const persistKey = (ctx && ctx.persistKey) || 'nukie-preview-v1';
    const C = window.NUKIE_CASES || { CASES: [], ORDER_GUIDE: [], PATIENT_TALK: [], REAL: {} };
    const caseById = {};
    C.CASES.forEach(c => { caseById[c.id] = c; });
    const casesByLesion = {};
    C.CASES.forEach(c => { (casesByLesion[c.lesion] = casesByLesion[c.lesion] || []).push(c); });
    /* caseAns[caseId] = [chosenOptIdx per step] — first pick is locked & scored */
    const caseKey = persistKey + '-cases';
    let caseAns = {};
    try { caseAns = JSON.parse(localStorage.getItem(caseKey) || '{}') || {}; } catch (_) { caseAns = {}; }
    function saveCases() { try { localStorage.setItem(caseKey, JSON.stringify(caseAns)); } catch (_) {} }
    function caseScore(c) {
      const a = caseAns[c.id] || [];
      let ok = 0, done = 0;
      c.steps.forEach((st, i) => { if (a[i] != null) { done++; if (st.opts[a[i]] && st.opts[a[i]].ok) ok++; } });
      return { ok, done, total: c.steps.length, complete: done === c.steps.length };
    }
    const state = {
      tab: 'home',            // home | viewer | cases | guide | basics | therapy
      caseId: null,
      caseSys: 'all',
      guideSys: 'all',
      guideQ: '',
      homeMode: 'gallery',    // gallery | bodymap
      scanMode: 'ten',        // ten | gamma | heat
      compareMode: false,     // Anatomy vs Physiology side-by-side
      bodyView: 'front',      // front | back
      bodyLayers: { zones: true, skel: true, organs: true, hotspots: true },
      sys: 'bone',
      region: 'wb',
      viewId: 'bone.wb.antpost',
      showS: true,
      showNames: true,
      showL: true,
      showLesionOverlay: true,
      blankQuiz: false,
      revealed: {},
      quizScore: { ok: 0, total: 0 },
      selS: null,
      selL: null,
      // Half-Life Calculator state (hours)
      hlPhys: 6,
      hlBiol: 24
    };

    try {
      const sv = JSON.parse(localStorage.getItem(persistKey) || 'null');
      if (sv && typeof sv === 'object') {
        ['tab', 'scanMode', 'sys', 'region', 'viewId', 'caseId'].forEach(k => {
          if (typeof sv[k] === 'string') state[k] = sv[k];
        });
      }
    } catch (_) {}

    function saveState() {
      try {
        localStorage.setItem(persistKey, JSON.stringify({
          tab: state.tab, scanMode: state.scanMode, sys: state.sys,
          region: state.region, viewId: state.viewId, caseId: state.caseId
        }));
      } catch (_) {}
    }

    function selectSystem(sysId) {
      const s = sysById[sysId];
      if (!s) return;
      state.tab = 'viewer';
      state.sys = sysId;
      const reg = s.regions[0];
      state.region = reg ? reg.id : '';
      state.viewId = (reg && reg.views[0]) || '';
      const v = D.VIEWS[state.viewId];
      state.selS = null;
      state.selL = (v && v.L[0]) || null;
      state.showLesionOverlay = false;
      state.revealed = {};
      saveState();
    }

    function applyFocus(focus) {
      if (!focus) return;
      if (focus === 'cases' || focus === 'guide') { state.tab = focus; return; }
      if (caseById[focus]) { state.tab = 'cases'; state.caseId = focus; return; }
      if (D.LESIONS[focus]) {
        const l = D.LESIONS[focus];
        const vid = l.views[0];
        if (vid && D.VIEWS[vid]) {
          state.tab = 'viewer';
          state.sys = D.VIEWS[vid].sys;
          state.region = D.VIEWS[vid].region;
          state.viewId = vid;
          state.selL = l.id;
          state.showLesionOverlay = true;
        }
      } else if (D.VIEWS[focus]) {
        const v = D.VIEWS[focus];
        state.tab = 'viewer';
        state.sys = v.sys;
        state.region = v.region;
        state.viewId = v.id;
        state.selL = v.L[0] || null;
      } else if (sysById[focus]) {
        selectSystem(focus);
      }
    }

    const hashQ = (location.hash.split('?')[1] || '');
    const params = new URLSearchParams(hashQ);
    if (ctx && ctx.focus) applyFocus(ctx.focus);
    else if (params.get('l')) applyFocus(params.get('l'));
    else if (params.get('v')) applyFocus(params.get('v'));
    else if (params.get('sys')) applyFocus(params.get('sys'));
    else if (params.get('tab')) applyFocus(params.get('tab'));

    if (!D.VIEWS[state.viewId]) selectSystem('bone');

    // Hover Tooltip Card
    let hoverEl = document.getElementById('nkHoverCard');
    if (!hoverEl) {
      hoverEl = document.createElement('div');
      hoverEl.id = 'nkHoverCard';
      hoverEl.className = 'nk-hover-card';
      document.body.appendChild(hoverEl);
    }
    function showHover(html, isLes) {
      hoverEl.innerHTML = html;
      hoverEl.classList.toggle('is-les', !!isLes);
      hoverEl.classList.add('show');
    }
    function hideHover() {
      hoverEl.classList.remove('show');
    }

    function openModal(title, bodyHtml) {
      hideHover();
      const old = document.getElementById('nkModalBg');
      if (old) old.remove();
      const bg = document.createElement('div');
      bg.id = 'nkModalBg';
      bg.className = 'nk-modal-bg';
      bg.innerHTML = `<div class="nk-modal" role="dialog" aria-modal="true">
        <div class="nk-modal-hd">
          <div style="font-weight:800;font-size:14.5px;color:#ede9fe">${title}</div>
          <button type="button" class="nk-modal-close" aria-label="ปิด">✕</button>
        </div>
        <div>${bodyHtml}</div>
      </div>`;
      bg.addEventListener('click', e => {
        if (e.target === bg || e.target.closest('.nk-modal-close')) bg.remove();
      });
      document.body.appendChild(bg);
    }

    function renderHomeHtml() {
      const L = state.bodyLayers;
      const totalViews = Object.keys(D.VIEWS).length;
      const totalLesions = Object.keys(D.LESIONS).length;
      const modeBar = `
        <div class="nk-stage-bar" style="padding-top:12px;margin-bottom:4px">
          <div class="nk-seg">
            <button type="button" class="nk-btn ${state.homeMode === 'gallery' ? 'is-violet' : ''}" data-home-mode="gallery">${D.SYSTEMS.length} ระบบสไตล์ TEN (Illustrated Atlas)</button>
            <button type="button" class="nk-btn ${state.homeMode === 'bodymap' ? 'is-violet' : ''}" data-home-mode="bodymap">Nukie Tracer Body Map (แผนที่ทั้งตัว)</button>
          </div>
          <span style="font-size:11.5px;color:#94a3b8">คลิกภาพระบบใดก็ได้เพื่อเปิด Scan Viewer · สลับ 3 โหมดสี &amp; เทียบ Anatomy vs Physiology</span>
        </div>`;

      if (state.homeMode === 'gallery') {
        return `${modeBar}
          <div class="nk-ten-gallery">
            ${D.SYSTEMS.map(s => {
              const vCnt = s.regions.reduce((a, r) => a + r.views.length, 0);
              const lCnt = Object.values(D.LESIONS).filter(x => x.sys === s.id).length;
              return `<button type="button" class="nk-ten-card" style="--sys-c:${s.color}" data-go-sys="${s.id}">
                ${A.renderSystemHero(s.id)}
                <div class="nk-ten-card-title" style="color:${s.color}">${SHAPE_SYM[s.shape]} ${esc(s.label.toUpperCase())}</div>
                <div class="nk-ten-card-th">${esc(s.th)}</div>
                <div class="nk-ten-card-tracer">${esc(s.tracerShort)}</div>
                <div class="nk-ten-card-meta"><span>${vCnt} studies</span>·<span style="color:#fda4af">${lCnt} patterns</span></div>
              </button>`;
            }).join('')}
          </div>`;
      }

      return `${modeBar}
        <div class="nk-home-grid">
          <div class="nk-stage-card">
            <div class="nk-stage-bar">
              <div class="nk-seg">
                <button type="button" class="nk-btn ${state.bodyView === 'front' ? 'is-violet' : ''}" data-body-view="front">Front · ด้านหน้า</button>
                <button type="button" class="nk-btn ${state.bodyView === 'back' ? 'is-violet' : ''}" data-body-view="back">Back · ด้านหลัง</button>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:4px">
                <button type="button" class="nk-btn ${L.zones ? 'is-sky' : ''}" data-blayer="zones">1.โซน</button>
                <button type="button" class="nk-btn ${L.skel ? 'is-violet' : ''}" data-blayer="skel">2.กระดูก</button>
                <button type="button" class="nk-btn ${L.organs ? 'is-emerald' : ''}" data-blayer="organs">3.อวัยวะ</button>
                <button type="button" class="nk-btn ${L.hotspots ? 'is-amber' : ''}" data-blayer="hotspots">4.Hot-Spots</button>
              </div>
            </div>
            ${renderHomeBodySvg(state, D)}
          </div>
          <div>
            <div style="font-size:12.5px;font-weight:700;color:#ede9fe;margin-bottom:10px">เลือกระบบเพื่อเปิด Nuclear Med Viewer (${D.SYSTEMS.length} ระบบ · ${totalViews} Studies · ${totalLesions} Patterns)</div>
            <div class="nk-sys-cards">
              ${D.SYSTEMS.map(s => {
                const vCnt = s.regions.reduce((a, r) => a + r.views.length, 0);
                const lCnt = Object.values(D.LESIONS).filter(x => x.sys === s.id).length;
                return `<button type="button" class="nk-sys-card" style="--sys-c:${s.color}" data-go-sys="${s.id}">
                  <div class="nk-sys-card-hd">
                    <span class="nk-sys-card-name" style="color:${s.color}">${ic(s.id, 15)} ${esc(s.label)}</span>
                    <span style="font-size:12px;color:${s.color}">${SHAPE_SYM[s.shape]}</span>
                  </div>
                  <div class="nk-sys-card-th">${esc(s.th)}</div>
                  <div style="font-size:10px;color:#6ee7b7">${esc(s.tracerShort)}</div>
                  <div class="nk-sys-card-meta"><span>${vCnt} studies</span><span>·</span><span style="color:#fda4af">${lCnt} patterns</span></div>
                </button>`;
              }).join('')}
            </div>
          </div>
        </div>`;
    }

    function renderViewerHtml(curSys) {
      const reg = curSys.regions.find(r => r.id === state.region) || curSys.regions[0];
      const regViews = (reg ? reg.views : []).map(id => D.VIEWS[id]).filter(Boolean);
      let curView = D.VIEWS[state.viewId];
      if (!curView || !regViews.some(v => v.id === curView.id)) {
        curView = regViews[0];
        if (curView) state.viewId = curView.id;
      }
      if (!curView) return '<p style="padding:16px">ไม่พบ Study ในระบบนี้</p>';

      const viewLesions = curView.L.map(lid => D.LESIONS[lid]).filter(Boolean);
      const activeLesion = (state.selL && D.LESIONS[state.selL]) || viewLesions[0] || null;
      if (activeLesion && !state.selL) state.selL = activeLesion.id;

      const W = 100, H = 100;
      const padX = state.compareMode ? 6 : 38;
      const sPts = layoutPins(curView.S.map(s => ({ ...s, x: s.x, y: s.y })), 6);
      const lPts = layoutPins(viewLesions.map(l => {
        const pt = l.pin[curView.id] || [50, 50];
        return { l, x: pt[0], y: pt[1] };
      }), 7.5);

      const showInlineNames = !state.compareMode && state.showS && state.showNames && !state.blankQuiz;
      const wrapTwoLines = (num, name) => {
        const full = `${num}. ${name}`;
        if (full.length <= 16) return [full];
        const mid = Math.min(16, Math.ceil(full.length / 2) + 2);
        let cut = full.lastIndexOf(' ', mid);
        if (cut < 5) cut = full.indexOf(' ', 6);
        if (cut < 0 || cut >= full.length - 2) return [full.slice(0, 17), full.slice(17, 34)];
        const l1 = full.slice(0, cut);
        const l2 = full.slice(cut + 1);
        return [l1.slice(0, 18), l2.length > 18 ? l2.slice(0, 17) + '…' : l2];
      };

      const leftItems = [], rightItems = [];
      if (showInlineNames) {
        sPts.forEach(p => {
          if (p.x < 48) leftItems.push({ ...p, ly: p.y, lines: wrapTwoLines(p.it.n, p.it.name) });
          else rightItems.push({ ...p, ly: p.y, lines: wrapTwoLines(p.it.n, p.it.name) });
        });
        while (leftItems.length - rightItems.length > 2) {
          leftItems.sort((a, b) => b.x - a.x);
          rightItems.push(leftItems.shift());
        }
        while (rightItems.length - leftItems.length > 2) {
          rightItems.sort((a, b) => a.x - b.x);
          leftItems.push(rightItems.shift());
        }
        const spaceLabels = (arr, minTop) => {
          arr.sort((a, b) => a.ly - b.ly);
          if (arr.length && arr[0].ly < minTop) arr[0].ly = minTop;
          for (let i = 1; i < arr.length; i++) {
            const need = (arr[i - 1].lines.length > 1 ? 5.6 : 4.2) + (arr[i].lines.length > 1 ? 4.4 : 3.2);
            if (arr[i].ly - arr[i - 1].ly < need) arr[i].ly = arr[i - 1].ly + need;
          }
          if (arr.length && arr[arr.length - 1].ly > H - 6) {
            arr[arr.length - 1].ly = H - 6;
            for (let i = arr.length - 2; i >= 0; i--) {
              const need = (arr[i].lines.length > 1 ? 5.6 : 4.2) + (arr[i + 1].lines.length > 1 ? 4.4 : 3.2);
              if (arr[i + 1].ly - arr[i].ly < need) arr[i].ly = arr[i + 1].ly - need;
            }
          }
          if (arr.length && arr[0].ly < minTop) {
            const span = Math.max(10, (H - 6) - minTop);
            arr.forEach((a, idx) => { a.ly = arr.length === 1 ? minTop : minTop + (span * idx) / (arr.length - 1); });
          }
        };
        spaceLabels(leftItems, 26);
        spaceLabels(rightItems, 14);
      }

      const drawLabelPill = (p, side) => {
        const isSel = state.selS === p.it.n;
        const lines = p.lines;
        const maxLen = Math.max(...lines.map(s => s.length));
        const boxW = Math.min(34.5, Math.max(16, maxLen * 1.85 + 3.2));
        const boxH = lines.length > 1 ? 8.8 : 5.4;
        const rx = side === 'L' ? -padX + 1.0 : W + padX - 1.0 - boxW;
        const anchorX = side === 'L' ? rx + boxW : rx;
        const textX = rx + 1.8;
        const topY = p.ly - boxH / 2;
        return `<g class="nk-s-lbl" data-s-num="${esc(p.it.n)}">
          <polyline points="${p.x},${p.y} ${anchorX},${p.ly}" fill="none" stroke="${isSel ? '#5eead4' : '#a78bfa'}" stroke-width="${isSel ? 0.65 : 0.45}" opacity="${isSel ? 0.95 : 0.78}"/>
          <rect x="${rx.toFixed(1)}" y="${topY.toFixed(1)}" width="${boxW.toFixed(1)}" height="${boxH.toFixed(1)}" rx="2.1" fill="#091024" fill-opacity="0.92" stroke="${isSel ? '#5eead4' : 'rgba(196,181,253,0.48)'}" stroke-width="${isSel ? 0.65 : 0.4}"/>
          ${lines.length === 1
            ? `<text x="${textX.toFixed(1)}" y="${(p.ly + 1.15).toFixed(1)}" text-anchor="start" fill="${isSel ? '#5eead4' : '#f1f5f9'}" font-size="3.1" font-weight="700">${esc(lines[0])}</text>`
            : `<text x="${textX.toFixed(1)}" y="${(topY + 3.5).toFixed(1)}" text-anchor="start" fill="${isSel ? '#5eead4' : '#f1f5f9'}" font-size="2.95" font-weight="700">${esc(lines[0])}</text>
               <text x="${textX.toFixed(1)}" y="${(topY + 7.1).toFixed(1)}" text-anchor="start" fill="${isSel ? '#ccfbf1' : '#cbd5e1'}" font-size="2.95" font-weight="700">${esc(lines[1])}</text>`}
        </g>`;
      };

      const ori = curView.orient || { L: 'R', R: 'L', T: 'ANT', B: 'POST' };
      const isDarkReal = state.scanMode === 'gamma' && A.isDarkRealFilm && A.isDarkRealFilm(curView);
      const isLightGamma = state.scanMode === 'gamma' && !isDarkReal;
      const oriCol = isLightGamma ? '#334155' : '#94a3b8';

      const scanSvg = `
        <svg class="nk-film-svg" viewBox="${-padX} 0 ${W + padX * 2} ${H}" id="nkFilmSvg">
          ${A.renderViewScan(curView, state.scanMode)}
          ${state.showLesionOverlay && activeLesion ? A.renderLesionOverlay(activeLesion, curView, state.scanMode) : ''}

          <!-- Orientation Markers -->
          <g fill="${oriCol}" font-size="3.1" font-weight="800" opacity="0.78" pointer-events="none">
            <text x="2.2" y="${H / 2}">${esc(ori.L)}</text>
            <text x="${W - 2.2}" y="${H / 2}" text-anchor="end">${esc(ori.R)}</text>
            <text x="${W / 2}" y="5" text-anchor="middle">${esc(ori.T)}</text>
            <text x="${W / 2}" y="${H - 1.2}" text-anchor="middle">${esc(ori.B)}</text>
          </g>

          ${showInlineNames ? leftItems.map(p => drawLabelPill(p, 'L')).join('') + rightItems.map(p => drawLabelPill(p, 'R')).join('') : ''}

          ${state.showS ? sPts.map(({ it, x, y }) => {
            const isSel = state.selS === it.n;
            const rev = !state.blankQuiz || state.revealed['s_' + it.n];
            return `<g class="nk-s-dot ${isSel ? 'is-sel' : ''}" data-s-num="${esc(it.n)}">
              <circle cx="${x}" cy="${y}" r="${isSel ? 2.3 : 1.75}" fill="${isSel ? '#5eead4' : '#0b132b'}" stroke="#5eead4" stroke-width="0.55"/>
              <text x="${x}" y="${y + 0.72}" text-anchor="middle" fill="${isSel ? '#042f2e' : '#ccfbf1'}" font-size="1.95" font-weight="700">${rev ? esc(it.n) : '?'}</text>
            </g>`;
          }).join('') : ''}

          ${state.showL ? lPts.map(({ it, x, y }) => {
            const l = it.l;
            const isSel = state.selL === l.id;
            return `<g class="nk-l-pin ${isSel ? 'is-sel' : ''}" data-l-id="${esc(l.id)}">
              <circle cx="${x}" cy="${y}" r="${isSel ? 3.2 : 2.3}" fill="${isSel ? '#ef4444' : 'rgba(244,63,94,0.92)'}" stroke="#fff1f2" stroke-width="0.65"/>
              <circle cx="${x}" cy="${y}" r="0.9" fill="#fff"/>
            </g>`;
          }).join('') : ''}
        </svg>`;

      const rp = curView.rp || {};
      const rpCardHtml = `
        <div class="nk-rp-card">
          <div class="nk-rp-cell" style="--rp-c:#a78bfa"><div class="nk-rp-k">ISOTOPE + CARRIER</div><div class="nk-rp-v"><strong>${esc(rp.agent)}</strong></div></div>
          <div class="nk-rp-cell" style="--rp-c:#34d399"><div class="nk-rp-k">MECHANISM OF UPTAKE</div><div class="nk-rp-v">${esc(rp.mech)}</div></div>
          <div class="nk-rp-cell" style="--rp-c:#38bdf8"><div class="nk-rp-k">TIMING / PROTOCOL</div><div class="nk-rp-v">${esc(rp.timing)}</div></div>
          <div class="nk-rp-cell" style="--rp-c:#fbbf24"><div class="nk-rp-k">DOSE (MBq)</div><div class="nk-rp-v">${esc(rp.dose)}</div></div>
          <div class="nk-rp-cell" style="--rp-c:#fb7185"><div class="nk-rp-k">PATIENT PREP &amp; CONTRAINDICATIONS</div><div class="nk-rp-v">${esc(rp.prep)}</div></div>
        </div>`;

      const modeCls = isLightGamma ? 'mode-gamma' : (state.scanMode === 'heat' || isDarkReal ? 'mode-heat' : '');
      const raydieMap = {
        'bone.wb.antpost': { v: 'spine.xr.l_lat', lbl: 'X-Ray Spine (Raydie)' },
        'bone.peds': { v: 'limb.wr.scaph', lbl: 'Wrist XR (Raydie)' },
        'bone.3phase': { v: 'limb.ft.ap', lbl: 'Foot XR (Raydie)' },
        'bone.spine.spect': { v: 'spine.mri.l_sag', lbl: 'MRI L-Spine (Raydie)' },
        'bone.wbc.marrow': { v: 'limb.kn.ap', lbl: 'Knee/Hip XR (Raydie)' },
        'endo.thyroid.tc': { v: 'hn.ct.larynx', lbl: 'Neck Anatomy (Raydie)' },
        'endo.parathyroid.mibi': { v: 'hn.ct.larynx', lbl: 'Neck CT (Raydie)' },
        'endo.adrenal.mibg': { v: 'uro.ct.kidney', lbl: 'CT Adrenal (Raydie)' },
        'cardiac.mpi.slices': { v: 'cvs.mri.sax', lbl: 'Cardiac MRI (Raydie)' },
        'cardiac.pet.viability': { v: 'cvs.mri.sax', lbl: 'Cardiac MRI (Raydie)' },
        'cardiac.muga': { v: 'cvs.cxr.pa', lbl: 'Cardiac CXR (Raydie)' },
        'lung.vq': { v: 'chest.ct.pa', lbl: 'CTPA (Raydie)' },
        'lung.pet.ct': { v: 'chest.cxr.pa', lbl: 'CXR / CT (Raydie)' },
        'renal.dmsa': { v: 'uro.us.kidney', lbl: 'Renal US (Raydie)' },
        'renal.mag3': { v: 'uro.us.kidney', lbl: 'Renal US (Raydie)' },
        'renal.irc': { v: 'uro.ct.nckub', lbl: 'KUB / Bladder (Raydie)' },
        'brain.datscan': { v: 'neuro.ct.bg', lbl: 'Basal Ganglia (Raydie)' },
        'brain.fdg.spect': { v: 'neuro.mri.t2ax', lbl: 'Brain MRI (Raydie)' },
        'brain.cbf': { v: 'neuro.ct.bg', lbl: 'Brain CT (Raydie)' },
        'gi.hida': { v: 'gi.us.ruq', lbl: 'RUQ / GB US (Raydie)' },
        'gi.meckel': { v: 'gi.ba.sbft', lbl: 'GI Barium (Raydie)' },
        'gi.bleed.empty': { v: 'gi.us.spleen', lbl: 'Abd/Spleen US (Raydie)' },
        'onco.slnb': { v: 'chest.ct.apw', lbl: 'CT Thorax (Raydie)' },
        'onco.lymphoma': { v: 'chest.ct.apw', lbl: 'CT Nodes (Raydie)' },
        'onco.pitfalls': { v: 'chest.ct.lung', lbl: 'CT Chest (Raydie)' },
        'hn.pet': { v: 'hn.ct.larynx', lbl: 'Neck CT (Raydie)' },
        'hn.lacrimal': { v: 'hn.ct.orbit_ax', lbl: 'Orbit CT (Raydie)' },
        'hn.graft': { v: 'gi.ct.dome', lbl: 'Abd CT (Raydie)' }
      };
      const rLink = raydieMap[curView.id] || null;
      const raydieLinkBtn = rLink
        ? `<a class="nk-btn is-sky" href="#/raydie?v=${encodeURIComponent(rLink.v)}" style="text-decoration:none" title="เปิดเทียบภาพกายวิภาคใน Raydie">🩻 ${esc(rLink.lbl)} →</a>`
        : '';
      const stageBodyHtml = state.compareMode && curView.compare
        ? `<div class="nk-compare-grid">
            <div class="nk-compare-pane">
              <div class="nk-compare-hd anat"><span>ANATOMY · ${esc(curView.compare.anatMod)}</span><span>โครงสร้าง</span></div>
              ${A.renderAnatomyCompare(curView)}
              <div style="font-size:11px;color:#cbd5e1;text-align:center;margin-top:4px">${esc(curView.compare.anatTitle)}</div>
              ${rLink ? `<div style="margin-top:8px;text-align:center">${raydieLinkBtn}</div>` : ''}
            </div>
            <div class="nk-compare-pane is-physio ${modeCls}">
              <div class="nk-compare-hd physio"><span>PHYSIOLOGY · ${esc(curView.modRaw)}</span><span>ระดับโมเลกุล</span></div>
              ${scanSvg}
              <div style="font-size:11px;color:${isLightGamma ? '#0f172a' : '#a7f3d0'};text-align:center;margin-top:4px">${esc(curView.compare.physioTitle)}</div>
            </div>
          </div>
          <div class="nk-why-nuk-box">
            <strong>ทำไมต้องใช้ Nuclear Med?</strong> ${esc(curView.compare.whyNuk)}
          </div>`
        : `<div class="nk-film-canvas-wrap ${modeCls}">
            ${A.renderScoutInset(curView)}
            <div class="nk-corner-badge">${esc(curView.modRaw)} · ${esc(curView.plane)}</div>
            <button type="button" class="nk-info-btn" id="nkApproachBtn">${ic('info', 13)} Checklist &amp; Approach</button>
            ${scanSvg}
          </div>`;

      let lesDetailHtml = '';
      if (activeLesion) {
        const lSys = sysById[activeLesion.sys] || curSys;
        lesDetailHtml = `
          <div class="nk-les-detail">
            <div class="nk-les-detail-hd">
              ${renderLesionIcon(activeLesion, lSys, 52)}
              <div style="flex:1;min-width:0">
                <div style="font-size:14px;font-weight:800;color:#fff">${esc(activeLesion.name)}</div>
                <div style="font-size:11px;color:#fda4af">${esc(curView.modRaw)} · ${esc(curView.plane)}</div>
              </div>
              <button type="button" class="nk-btn ${state.showLesionOverlay ? 'is-rose' : 'is-emerald'}" id="nkSwapBtn2">
                ${ic('swap', 13)} ${state.showLesionOverlay ? 'กำลังแสดง Pattern' : 'ปกติ → ดูรอยโรค'}
              </button>
            </div>
            <div class="nk-les-kv">
              <div class="nk-les-kv-row" style="--kv-c:#fb7185"><div class="nk-les-kv-k">SCAN PATTERN / FINDING</div><div>${esc(activeLesion.look)}</div></div>
              <div class="nk-les-kv-row" style="--kv-c:#38bdf8"><div class="nk-les-kv-k">PHYSIOLOGY / MECHANISM</div><div>${esc(activeLesion.why)}</div></div>
              <div class="nk-les-kv-row" style="--kv-c:#fbbf24"><div class="nk-les-kv-k">EXAM PEARL / DDX</div><div>${esc(activeLesion.pearl)}</div></div>
              <div class="nk-les-kv-row" style="--kv-c:#34d399"><div class="nk-les-kv-k">NEXT MANAGEMENT / IMAGING</div><div>${esc(activeLesion.next)}</div></div>
            </div>
            ${casesByLesion[activeLesion.id] ? `<div class="nk-case-actions" style="margin-top:8px">${casesByLesion[activeLesion.id].map(c => `<button type="button" class="nk-btn is-emerald" data-case-id="${esc(c.id)}">${ic('cases', 13)} ฝึกเคส: ${esc(c.title)}</button>`).join('')}</div>` : ''}
            ${realFilmHtml(activeLesion, true)}
          </div>`;
      }

      const sysLesions = Object.values(D.LESIONS).filter(l => l.sys === curSys.id);

      return `
        <div class="nk-pickers">
          <div class="nk-picker-row">
            <span class="nk-picker-lbl">Category</span>
            ${curSys.regions.map(r => `<button type="button" class="nk-chip ${r.id === reg.id ? 'active' : ''}" data-reg="${esc(r.id)}">${esc(r.label)} (${r.views.length})</button>`).join('')}
          </div>
          <div class="nk-picker-row">
            <span class="nk-picker-lbl">Study</span>
            ${regViews.map(v => `<button type="button" class="nk-chip ${v.id === curView.id ? 'mod-active' : ''}" data-vid="${esc(v.id)}">${esc(v.modRaw)} · ${esc(v.plane)}</button>`).join('')}
          </div>
        </div>

        ${rpCardHtml}

        ${state.blankQuiz ? `
          <div class="nk-quiz-bar">
            <span><strong>Blank Quiz Mode:</strong> แตะจุด ? บนภาพสแกนเพื่อเฉลยโครงสร้าง หรือแตะหมุดแดงเพื่อทายรอยโรค</span>
            <span>เฉลยแล้ว: <strong>${Object.keys(state.revealed).length}/${curView.S.length}</strong> <button type="button" class="nk-btn" id="nkQuizReset" style="margin-left:6px">รีเซ็ต</button></span>
          </div>` : ''}

        <div class="nk-viewer-grid ${state.compareMode ? 'is-compare' : ''}">
          <div class="nk-film-box">
            <div class="nk-film-bar">
              <!-- 3 Color Modes Toggle -->
              <div class="nk-seg" role="group" aria-label="Scan Color Mode">
                <button type="button" class="nk-btn ${state.scanMode === 'ten' ? 'is-violet' : ''}" data-scan-mode="ten">สไตล์ TEN</button>
                <button type="button" class="nk-btn ${state.scanMode === 'gamma' ? 'is-sky' : ''}" data-scan-mode="gamma">Real Film (สีจริง)</button>
                <button type="button" class="nk-btn ${state.scanMode === 'heat' ? 'is-fire' : ''}" data-scan-mode="heat">SPECT/PET Heatmap</button>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:5px">
                <button type="button" class="nk-btn ${state.compareMode ? 'is-emerald' : ''}" id="nkCompareBtn">${ic('compare', 13)} Anatomy vs Physiology</button>
                <button type="button" class="nk-btn ${state.showLesionOverlay ? 'is-rose' : 'is-amber'}" id="nkSwapBtn">${ic('swap', 13)} ${state.showLesionOverlay ? 'Pattern (ON)' : 'ปกติ ⇄ รอยโรค'}</button>
                ${raydieLinkBtn}
              </div>
            </div>
            <div class="nk-film-bar" style="padding:6px 12px;background:rgba(11,15,32,0.9)">
              <div style="display:flex;flex-wrap:wrap;gap:5px">
                <button type="button" class="nk-btn ${state.showS ? 'is-teal' : ''}" data-toggle="showS">${ic('dot', 13)} Structure (${curView.S.length})</button>
                <button type="button" class="nk-btn ${state.showNames ? 'is-sky' : ''}" data-toggle="showNames">ป้ายชื่อ: ${state.showNames ? 'เปิด' : 'ปิด'}</button>
                <button type="button" class="nk-btn ${state.showL ? 'is-rose' : ''}" data-toggle="showL">${ic('pin', 13)} Patterns (${viewLesions.length})</button>
                <button type="button" class="nk-btn ${state.blankQuiz ? 'is-amber' : ''}" data-toggle="blankQuiz">${ic('quiz', 13)} Blank Quiz</button>
              </div>
            </div>
            ${stageBodyHtml}
            <div class="nk-film-caption">
              <span>${esc(curView.note)}</span>
              <span style="color:#64748b">Study: ${esc(curView.id)}</span>
            </div>
          </div>

          <div class="nk-side-box">
            ${lesDetailHtml}
            <div class="nk-panel-card">
              <div class="nk-panel-hd">
                <span style="color:#fda4af">Pathology Patterns ใน Study นี้ (${viewLesions.length}) · ทั้งระบบ ${esc(curSys.label)} (${sysLesions.length})</span>
              </div>
              <div class="nk-les-grid">
                ${sysLesions.map(l => {
                  const onThis = curView.L.includes(l.id);
                  return `<button type="button" class="nk-les-tile ${state.selL === l.id ? 'is-sel' : ''}" data-l-id="${esc(l.id)}">
                    ${renderLesionIcon(l, curSys, 40)}
                    <div style="min-width:0">
                      <div class="nk-les-tile-name">${esc(l.name)}</div>
                      <div class="nk-les-tile-sub">${onThis ? 'แสดงบนสแกนนี้' : 'กดข้ามไป Study ของโรคนี้'}</div>
                    </div>
                  </button>`;
                }).join('')}
              </div>
            </div>
          </div>
        </div>`;
    }

    /* BASICS LAB & PHYSICS TAB */

    /* ---------- REAL FILM: links to real cases + owner-uploaded images ---------- */
    function realQuery(l) {
      return l.rq || String(l.name || '').replace(/\(.*?\)/g, '').replace(/[—·].*$/, '').trim();
    }
    function realFilmHtml(l, compact) {
      if (!l) return '';
      const q = encodeURIComponent(realQuery(l));
      const imgs = (C.REAL && C.REAL[l.id]) || [];
      const figs = imgs.map(im => `<figure class="nk-real-fig">
          <img src="${esc(im.src)}" alt="${esc(l.name)}" loading="lazy"/>
          <figcaption>${esc(im.note || '')}${im.note ? ' · ' : ''}${esc(im.credit || '')}</figcaption>
        </figure>`).join('');
      return `<div class="nk-real ${compact ? 'is-compact' : ''}">
        <div class="nk-real-hd">${ic('scan', 13)} ภาพสแกนจริง <span>${imgs.length ? imgs.length + ' ภาพในเครื่อง' : 'ยังไม่มีภาพอัป · ดูจากแหล่งเปิด'}</span></div>
        ${figs ? `<div class="nk-real-grid">${figs}</div>` : ''}
        <div class="nk-real-links">
          <a class="nk-btn is-sky" href="https://radiopaedia.org/search?lang=us&scope=cases&q=${q}" target="_blank" rel="noopener">${ic('ext', 12)} Radiopaedia cases</a>
          <a class="nk-btn" href="https://commons.wikimedia.org/w/index.php?title=Special:MediaSearch&type=image&search=${q}" target="_blank" rel="noopener">${ic('ext', 12)} Wikimedia Commons</a>
        </div>
      </div>`;
    }

    /* ---------- CASE LAB ---------- */
    /* Stable per-case shuffle so the correct answer is not always option A */
    function optOrder(caseId, stepIdx, n) {
      const seed = (str) => { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
      return Array.from({ length: n }, (_, i) => i).sort((a, b) => seed(caseId + ':' + stepIdx + ':' + a) - seed(caseId + ':' + stepIdx + ':' + b));
    }
    const STEP_LBL = { order: 'เลือกส่งตรวจ', read: 'อ่านภาพ', manage: 'Management' };
    function caseScanSvg(c, withLesion) {
      const v = D.VIEWS[c.view];
      const l = D.LESIONS[c.lesion];
      if (!v) return '';
      const modeCls = state.scanMode === 'gamma' ? 'mode-gamma' : (state.scanMode === 'heat' ? 'mode-heat' : '');
      return `<div class="nk-film-canvas-wrap nk-case-film ${modeCls}">
        <div class="nk-corner-badge">${esc(v.modRaw)} · ${esc(v.plane)}</div>
        <svg class="nk-film-svg" viewBox="0 0 100 100">
          ${A.renderViewScan(v, state.scanMode)}
          ${withLesion && l ? A.renderLesionOverlay(l, v, state.scanMode) : ''}
        </svg>
      </div>`;
    }
    function renderCasesHtml() {
      const list = C.CASES.filter(c => state.caseSys === 'all' || c.sys === state.caseSys);
      let cur = caseById[state.caseId];
      if (!cur) { cur = list[0] || C.CASES[0]; state.caseId = cur ? cur.id : null; }
      const totals = C.CASES.reduce((a, c) => { const sc = caseScore(c); a.done += sc.complete ? 1 : 0; a.ok += sc.ok; a.all += sc.total; return a; }, { done: 0, ok: 0, all: 0 });
      const sysIds = [...new Set(C.CASES.map(c => c.sys))];

      const listHtml = list.map(c => {
        const sc = caseScore(c);
        const sm = sysById[c.sys] || {};
        return `<button type="button" class="nk-case-tile ${cur && cur.id === c.id ? 'is-sel' : ''}" style="--sys-c:${sm.color || '#a78bfa'}" data-case-id="${esc(c.id)}">
          <span class="nk-case-tile-ic">${ic(c.sys, 15)}</span>
          <span class="nk-case-tile-txt">
            <span class="nk-case-tile-name">${esc(c.title)}</span>
            <span class="nk-case-tile-sub">${esc(sm.label || c.sys)} · ${'●'.repeat(c.level)}${'○'.repeat(3 - c.level)}</span>
          </span>
          <span class="nk-case-tile-sc ${sc.complete ? (sc.ok === sc.total ? 'is-perfect' : 'is-done') : ''}">${sc.complete ? sc.ok + '/' + sc.total : (sc.done ? '…' : '')}</span>
        </button>`;
      }).join('');

      let playerHtml = '<p style="padding:16px;color:#94a3b8">ยังไม่มีเคส</p>';
      if (cur) {
        const sm = sysById[cur.sys] || {};
        const ans = caseAns[cur.id] || [];
        let stepIdx = cur.steps.findIndex((_, i) => ans[i] == null);
        const finished = stepIdx === -1;
        const sc = caseScore(cur);
        const showScan = finished || cur.steps.slice(0, stepIdx + 1).some(st => st.kind !== 'order');
        const lesionShown = finished || cur.steps.slice(0, stepIdx).some(st => st.kind === 'read');

        const progress = cur.steps.map((st, i) => {
          const a = ans[i];
          const cls = a == null ? (i === stepIdx ? 'is-now' : '') : (st.opts[a].ok ? 'is-ok' : 'is-bad');
          return `<span class="nk-case-step ${cls}">${i + 1}. ${STEP_LBL[st.kind] || st.kind}</span>`;
        }).join('') + `<span class="nk-case-step ${finished ? 'is-now' : ''}">${cur.steps.length + 1}. สรุป &amp; บอกคนไข้</span>`;

        const answered = cur.steps.map((st, i) => {
          if (ans[i] == null) return '';
          const pick = st.opts[ans[i]];
          const right = st.opts.find(o => o.ok);
          return `<div class="nk-case-done ${pick.ok ? 'is-ok' : 'is-bad'}">
            <div class="nk-case-done-q">${i + 1}. ${esc(st.q)}</div>
            <div class="nk-case-done-a">${pick.ok ? ic('check', 13) : '✕'} ${esc(pick.t)}</div>
            <div class="nk-case-done-fb">${esc(pick.fb)}</div>
            ${pick.ok ? '' : `<div class="nk-case-done-right">เฉลย: <strong>${esc(right.t)}</strong> — ${esc(right.fb)}</div>`}
          </div>`;
        }).join('');

        let nowHtml = '';
        if (!finished) {
          const st = cur.steps[stepIdx];
          nowHtml = `<div class="nk-case-q">
            <div class="nk-case-q-k">ขั้นที่ ${stepIdx + 1} · ${STEP_LBL[st.kind] || ''}</div>
            <div class="nk-case-q-t">${esc(st.q)}</div>
            <div class="nk-case-opts">
              ${optOrder(cur.id, stepIdx, st.opts.length).map((oi, pos) => `<button type="button" class="nk-case-opt" data-case-pick="${stepIdx},${oi}"><span class="nk-case-opt-k">${'ABCDEF'[pos]}</span><span>${esc(st.opts[oi].t)}</span></button>`).join('')}
            </div>
          </div>`;
        } else {
          const l = D.LESIONS[cur.lesion];
          const nextCase = list[(list.findIndex(c => c.id === cur.id) + 1) % list.length];
          nowHtml = `<div class="nk-case-sum">
            <div class="nk-case-sum-score">${sc.ok}/${sc.total} <span>${sc.ok === sc.total ? 'ตัดสินใจถูกทุกขั้น' : 'ทบทวนข้อที่พลาดด้านบน'}</span></div>
            <div class="nk-les-kv">
              <div class="nk-les-kv-row" style="--kv-c:#fbbf24"><div class="nk-les-kv-k">TAKE-HOME</div><div>${esc(cur.takeaway)}</div></div>
              <div class="nk-les-kv-row" style="--kv-c:#34d399"><div class="nk-les-kv-k">อธิบายคนไข้ / การเตรียมตัว</div><div>${esc(cur.tell)}</div></div>
              ${l ? `<div class="nk-les-kv-row" style="--kv-c:#fb7185"><div class="nk-les-kv-k">SCAN PATTERN · ${esc(l.name)}</div><div>${esc(l.look)}</div></div>` : ''}
            </div>
            ${realFilmHtml(l, true)}
            <div class="nk-case-actions">
              <button type="button" class="nk-btn is-violet" data-case-viewer="${esc(cur.lesion)}">${ic('scan', 13)} เปิดใน Scan Viewer</button>
              <button type="button" class="nk-btn" data-case-reset="${esc(cur.id)}">ทำเคสนี้ใหม่</button>
              ${nextCase && nextCase.id !== cur.id ? `<button type="button" class="nk-btn is-emerald" data-case-id="${esc(nextCase.id)}">เคสถัดไป →</button>` : ''}
            </div>
          </div>`;
        }

        playerHtml = `
          <div class="nk-case-hd" style="--sys-c:${sm.color || '#a78bfa'}">
            <div class="nk-case-hd-ic">${ic(cur.sys, 18)}</div>
            <div style="flex:1;min-width:0">
              <div class="nk-case-title">${esc(cur.title)}</div>
              <div class="nk-case-meta">${esc(sm.label || '')} · อ้างอิง Frank ${esc(cur.ref)}${cur.supplement ? ' · <span class="nk-supp">เนื้อหาเสริม</span>' : ''}</div>
            </div>
          </div>
          <div class="nk-case-steps">${progress}</div>
          <div class="nk-case-vig">${esc(cur.vignette)}</div>
          <div class="nk-case-facts">${(cur.facts || []).map(f => `<span>${esc(f)}</span>`).join('')}</div>
          <div class="nk-case-body ${showScan ? 'has-scan' : ''}">
            <div class="nk-case-flow">${answered}${nowHtml}</div>
            ${showScan ? `<div class="nk-case-scan">
                ${caseScanSvg(cur, lesionShown)}
                <div class="nk-seg" role="group" aria-label="Scan Color Mode" style="margin-top:6px">
                  <button type="button" class="nk-btn ${state.scanMode === 'ten' ? 'is-violet' : ''}" data-scan-mode="ten">TEN</button>
                  <button type="button" class="nk-btn ${state.scanMode === 'gamma' ? 'is-sky' : ''}" data-scan-mode="gamma">Gamma Film</button>
                  <button type="button" class="nk-btn ${state.scanMode === 'heat' ? 'is-fire' : ''}" data-scan-mode="heat">Heatmap</button>
                </div>
                ${!lesionShown ? '<div class="nk-case-hint">อ่านภาพเองก่อน แล้วค่อยเลือกคำตอบ</div>' : ''}
              </div>` : ''}
          </div>`;
      }

      return `
        <div class="nk-case-top">
          <div class="nk-case-top-txt"><strong>Case Lab</strong> · เคสคนไข้จริงตามหนังสือ: อาการ → ส่งตรวจ → อ่านภาพ → ตัดสินใจรักษา → อธิบายคนไข้</div>
          <div class="nk-case-top-sc">ทำครบ <strong>${totals.done}/${C.CASES.length}</strong> เคส · ถูก <strong>${totals.ok}/${totals.all}</strong> ขั้น
            ${totals.done ? '<button type="button" class="nk-btn" id="nkCaseResetAll" style="margin-left:6px">ล้างคะแนน</button>' : ''}</div>
        </div>
        <div class="nk-picker-row" style="margin-bottom:10px">
          <button type="button" class="nk-chip ${state.caseSys === 'all' ? 'active' : ''}" data-case-sys="all">ทุกระบบ (${C.CASES.length})</button>
          ${sysIds.map(id => `<button type="button" class="nk-chip ${state.caseSys === id ? 'active' : ''}" data-case-sys="${esc(id)}">${esc((sysById[id] || {}).label || id)} (${C.CASES.filter(c => c.sys === id).length})</button>`).join('')}
        </div>
        <div class="nk-case-grid">
          <div class="nk-case-list">${listHtml}</div>
          <div class="nk-panel-card nk-case-player">${playerHtml}</div>
        </div>`;
    }

    /* ---------- ORDER GUIDE: ส่งตรวจอะไรดี? ---------- */
    function guideRowsHtml() {
      const q = state.guideQ.trim().toLowerCase();
      const short = q && q.length <= 3 && /^[a-z0-9]+$/.test(q) ? new RegExp('(^|[^a-z0-9])' + q + '($|[^a-z0-9])') : null;
      const rows = C.ORDER_GUIDE.filter(g => {
        if (state.guideSys !== 'all' && g.sys !== state.guideSys) return false;
        if (!q) return true;
        const hay = (g.q + ' ' + g.test + ' ' + g.tracer + ' ' + g.first).toLowerCase();
        return short ? short.test(hay) : hay.includes(q);
      });
      if (!rows.length) return '<div style="padding:12px;color:#94a3b8;font-size:12px">ไม่พบคำถามที่ตรงกัน ลองพิมพ์อาการหรือชื่อโรค</div>';
      return rows.map(g => {
        const sm = sysById[g.sys] || {};
        const noNm = g.tracer === '—';
        const cs = g.go && casesByLesion[g.go] ? casesByLesion[g.go][0] : null;
        return `<div class="nk-guide-row ${noNm ? 'is-nonm' : ''}" style="--sys-c:${sm.color || '#a78bfa'}">
          <div class="nk-guide-q">${ic(g.sys, 13)} ${esc(g.q)}</div>
          <div class="nk-guide-test">${noNm ? '✕ ' : '→ '}${esc(g.test)}</div>
          <div class="nk-guide-kv"><span>Tracer</span>${esc(g.tracer)}</div>
          <div class="nk-guide-kv"><span>ทำอะไรก่อน/ร่วม</span>${esc(g.first)}</div>
          <div class="nk-guide-kv"><span>เตรียมผู้ป่วย</span>${esc(g.prep)}</div>
          ${g.go || cs ? `<div class="nk-guide-actions">
            ${g.go ? `<button type="button" class="nk-btn is-violet" data-guide-go="${esc(g.go)}">${ic('scan', 12)} ดูภาพ pattern</button>` : ''}
            ${cs ? `<button type="button" class="nk-btn is-emerald" data-case-id="${esc(cs.id)}">${ic('cases', 12)} ฝึกเคส</button>` : ''}
          </div>` : ''}
        </div>`;
      }).join('');
    }
    function renderGuideHtml() {
      const sysIds = [...new Set(C.ORDER_GUIDE.map(g => g.sys))];
      return `
        <div class="nk-case-top">
          <div class="nk-case-top-txt"><strong>ส่งตรวจอะไรดี?</strong> · เริ่มจากคำถามทางคลินิก ได้ชื่อการตรวจ tracer สิ่งที่ควรทำก่อน และการเตรียมผู้ป่วย (✕ = หนังสือบอกว่า NM ไม่มีบทบาท)</div>
        </div>
        <div class="nk-guide-tools">
          <div class="nk-search-box" style="flex:1;min-width:220px;max-width:none">
            <span class="nk-search-ic">${ic('search', 13)}</span>
            <input type="text" class="nk-search-input" id="nkGuideInput" placeholder="พิมพ์อาการ/โรค เช่น PE, ไทรอยด์, ถ่ายเป็นเลือด…" value="${esc(state.guideQ)}" autocomplete="off"/>
          </div>
        </div>
        <div class="nk-picker-row" style="margin:8px 0 10px">
          <button type="button" class="nk-chip ${state.guideSys === 'all' ? 'active' : ''}" data-guide-sys="all">ทั้งหมด (${C.ORDER_GUIDE.length})</button>
          ${sysIds.map(id => `<button type="button" class="nk-chip ${state.guideSys === id ? 'active' : ''}" data-guide-sys="${esc(id)}">${esc((sysById[id] || {}).label || id)}</button>`).join('')}
        </div>
        <div class="nk-guide-grid">
          <div class="nk-guide-list" id="nkGuideList">${guideRowsHtml()}</div>
          <div class="nk-panel-card nk-guide-side">
            <div class="nk-panel-hd"><span style="color:#6ee7b7">อธิบายคนไข้ก่อนตรวจ (Frank p154–155)</span></div>
            <ul class="nk-guide-talk">${C.PATIENT_TALK.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
            <div class="nk-panel-hd" style="margin-top:10px"><span style="color:#fda4af">ก่อนฉีดทุกครั้ง</span></div>
            <ul class="nk-guide-talk">
              <li>ตรวจชื่อผู้ป่วย ชนิดสาร และวัด activity ใน dose calibrator แล้วบันทึก</li>
              <li>หญิงวัยเจริญพันธุ์: ถามโอกาสตั้งครรภ์ทุกราย (ยกเว้น V/Q ใน PE ที่ทำได้)</li>
              <li>ให้นมบุตร: บางสาร (เช่น 99mTcO4⁻, 131I) ต้องงดให้นมชั่วคราวหรือถาวร</li>
              <li>CT iodine contrast ล่าสุด? บล็อกการจับ iodine ของไทรอยด์ได้นาน</li>
            </ul>
          </div>
        </div>`;
    }

    function renderBasicsHtml() {
      const B = D.BASICS;
      const tp = Math.max(0.5, Number(state.hlPhys) || 6);
      const tb = Math.max(0.5, Number(state.hlBiol) || 24);
      const te = (tp * tb) / (tp + tb);

      // Build live Exponential Decay SVG curves (0 to maxT hours)
      const maxT = Math.max(24, Math.min(240, Math.round(Math.max(tp, tb) * 1.6)));
      const buildCurve = (halfLife) => {
        const pts = [];
        for (let i = 0; i <= 40; i++) {
          const t = (maxT * i) / 40;
          const pct = Math.pow(0.5, t / halfLife);
          const x = 36 + (264 * i) / 40;
          const y = 136 - pct * 110;
          pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
        }
        return pts.join(' ');
      };
      const effX = 36 + (264 * Math.min(te, maxT)) / maxT;

      return `
        <div class="nk-basics-grid">
          <!-- 1. 4 Modalities Comparison -->
          <div class="nk-panel-card">
            <div class="nk-panel-hd"><span>1. เปรียบเทียบ 4 Imaging Modalities (Anatomy vs Physiology · Ionising vs Non-Ionising)</span></div>
            <div class="nk-mod4-grid">
              ${B.modalities.map(m => `
                <div class="nk-mod4-card ${m.id === 'nucmed' ? 'is-nuc' : ''}">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                    <strong style="font-size:13.5px;color:${m.color}">${esc(m.name)}</strong>
                    <span class="nk-ion-pill ${m.ionizing ? 'nk-ion-yes' : 'nk-ion-no'}">${esc(m.badge)}</span>
                  </div>
                  <div style="font-size:11.5px;color:#cbd5e1"><strong>แหล่งกำเนิด:</strong> ${esc(m.source)}</div>
                  <div style="font-size:11.5px;color:#e2e8f0"><strong>ข้อมูลที่ได้:</strong> ${esc(m.info)}</div>
                  <div style="font-size:11px;color:#94a3b8"><strong>จุดเด่น:</strong> ${esc(m.best)}</div>
                </div>`).join('')}
            </div>
          </div>

          <!-- 2. Interactive Effective Half-Life Calculator -->
          <div class="nk-panel-card">
            <div class="nk-panel-hd">
              <span>2. Interactive Effective Half-Life Calculator</span>
              <span style="font-size:11.5px;color:#6ee7b7">1 / t½,eff = 1 / t½,phys + 1 / t½,biol</span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">
              ${B.hlPresets.map(p => `<button type="button" class="nk-chip" data-hl-preset="${p.tp},${p.tb}" title="${esc(p.note)}">${esc(p.label)}</button>`).join('')}
            </div>
            <div class="nk-hl-grid">
              <div>
                <div class="nk-hl-stat-row">
                  <div class="nk-hl-stat"><div class="nk-hl-num" style="color:#7dd3fc">${tp.toFixed(1)}h</div><div class="nk-hl-lbl">Physical t½</div></div>
                  <div class="nk-hl-stat"><div class="nk-hl-num" style="color:#c4b5fd">${tb.toFixed(1)}h</div><div class="nk-hl-lbl">Biological t½</div></div>
                  <div class="nk-hl-stat is-eff"><div class="nk-hl-num" style="color:#6ee7b7">${te.toFixed(2)}h</div><div class="nk-hl-lbl">Effective t½ (สั้นกว่าเสมอ!)</div></div>
                </div>
                <div style="display:grid;gap:10px;background:rgba(15,23,42,0.75);padding:12px;border-radius:12px;border:1px solid rgba(148,163,184,0.2)">
                  <label style="display:flex;align-items:center;gap:10px;font-size:12px">
                    <span style="min-width:118px;color:#7dd3fc">Physical t½ (ชม.):</span>
                    <input type="range" min="1" max="200" step="0.5" value="${tp}" id="nkHlPhys" style="flex:1;accent-color:#38bdf8"/>
                    <strong style="min-width:44px;text-align:right">${tp}h</strong>
                  </label>
                  <label style="display:flex;align-items:center;gap:10px;font-size:12px">
                    <span style="min-width:118px;color:#c4b5fd">Biological t½ (ชม.):</span>
                    <input type="range" min="1" max="250" step="1" value="${tb}" id="nkHlBiol" style="flex:1;accent-color:#a78bfa"/>
                    <strong style="min-width:44px;text-align:right">${tb}h</strong>
                  </label>
                  <div style="font-size:11.5px;color:#a7f3d0">
                    <strong>จำสอบ:</strong> ค่า Effective Half-Life (${te.toFixed(2)} ชม.) จะ <strong>สั้นกว่าทั้ง Physical และ Biological Half-Life เสมอ!</strong> (ที่เวลา ${te.toFixed(2)} ชม. กัมมันตภาพรังสีในตัวผู้ป่วยจะลดเหลือ 50%)
                  </div>
                </div>
              </div>
              <!-- Live Decay Curve SVG -->
              <svg viewBox="0 0 320 165" style="width:100%;max-height:220px;background:#070c1c;border-radius:14px;border:1px solid rgba(167,139,250,0.3)">
                <!-- Grid & Axes -->
                <line x1="36" y1="26" x2="36" y2="136" stroke="#64748b" stroke-width="1"/>
                <line x1="36" y1="136" x2="300" y2="136" stroke="#64748b" stroke-width="1"/>
                <!-- 50% horizontal line -->
                <line x1="36" y1="81" x2="300" y2="81" stroke="#fde047" stroke-width="0.8" stroke-dasharray="4 3" opacity="0.65"/>
                <text x="31" y="84" text-anchor="end" fill="#fde047" font-size="8.5" font-weight="700">50%</text>
                <text x="31" y="30" text-anchor="end" fill="#94a3b8" font-size="8">100%</text>
                <text x="31" y="139" text-anchor="end" fill="#94a3b8" font-size="8">0%</text>
                <!-- Physical, Biological, Effective Curves -->
                <polyline points="${buildCurve(tp)}" fill="none" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="4 2" opacity="0.85"/>
                <polyline points="${buildCurve(tb)}" fill="none" stroke="#a78bfa" stroke-width="1.8" stroke-dasharray="2 2" opacity="0.85"/>
                <polyline points="${buildCurve(te)}" fill="none" stroke="#34d399" stroke-width="2.6"/>
                <!-- Effective t1/2 marker dot -->
                <circle cx="${effX.toFixed(1)}" cy="81" r="4" fill="#34d399" stroke="#fff" stroke-width="1.2"/>
                <text x="168" y="155" text-anchor="middle" fill="#94a3b8" font-size="9">Time (0 → ${maxT} hours)</text>
                <!-- Legend -->
                <text x="200" y="20" fill="#38bdf8" font-size="8.5" font-weight="700">-- Physical (${tp}h)</text>
                <text x="200" y="31" fill="#c4b5fd" font-size="8.5" font-weight="700">·· Biological (${tb}h)</text>
                <text x="200" y="42" fill="#6ee7b7" font-size="8.5" font-weight="800">— Effective (${te.toFixed(2)}h)</text>
              </svg>
            </div>
          </div>

          <!-- 3. Key Isotopes Table -->
          <div class="nk-panel-card">
            <div class="nk-panel-hd"><span>3. ตาราง Key Radioisotopes ที่ต้องรู้ไว้สอบ (NLE / คลินิก)</span></div>
            <div class="nk-table-wrap">
              <table class="nk-table">
                <thead><tr><th>Isotope</th><th>ชื่อธาตุ</th><th>Physical t½</th><th>รังสี / พลังงาน</th><th>การใช้งานหลักทางคลินิก</th></tr></thead>
                <tbody>
                  ${B.isotopes.map(r => `<tr>
                    <td><strong style="color:#fde047">${esc(r.iso)}</strong></td>
                    <td>${esc(r.name)}</td>
                    <td style="white-space:nowrap;color:#6ee7b7;font-weight:700">${esc(r.t12)}</td>
                    <td style="white-space:nowrap;color:#c4b5fd">${esc(r.rad)}</td>
                    <td>${esc(r.use)}</td>
                  </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <!-- 4. Units (Bq vs Ci) & ALARA / Pregnancy / Breastfeeding -->
          <div class="nk-panel-card">
            <div class="nk-panel-hd"><span>4. หน่วยวัดรังสี (Bq vs Ci) &amp; หลักความปลอดภัย (ALARA / Pregnancy / Breastfeeding)</span></div>
            <div class="nk-les-kv">
              ${B.unitsAndSafety.map(u => `<div class="nk-les-kv-row" style="--kv-c:${u.c}"><div class="nk-les-kv-k">${esc(u.k)}</div><div>${esc(u.v)}</div></div>`).join('')}
            </div>
          </div>
        </div>`;
    }

    /* RADIONUCLIDE THERAPY & THERANOSTICS TAB */
    function renderTherapyHtml() {
      const T = D.THERAPY;
      return `
        <div class="nk-basics-grid">
          <!-- Concept Banner -->
          <div class="nk-panel-card" style="border-color:rgba(52,211,153,0.45);background:linear-gradient(145deg,rgba(22,27,58,0.92),rgba(10,18,38,0.95))">
            <div class="nk-panel-hd">
              <span style="color:#6ee7b7">Targeted Radionuclide Therapy &amp; Theranostics</span>
              <span class="nk-badge">β⁻ Emitter Range: 2–11 mm</span>
            </div>
            <div class="nk-les-kv" style="margin-bottom:12px">
              <div class="nk-les-kv-row" style="--kv-c:#fb7185"><div class="nk-les-kv-k">ทำไมต้องใช้ β⁻ (Beta-minus) Emitter?</div><div>${esc(T.concept.betaRange)}</div></div>
              <div class="nk-les-kv-row" style="--kv-c:#34d399"><div class="nk-les-kv-k">THERANOSTICS CONCEPT</div><div>${esc(T.concept.theranostics)}</div></div>
            </div>
            <div class="nk-table-wrap">
              <table class="nk-table">
                <thead><tr><th>Diagnostic Scan ("See")</th><th>Therapeutic Twin ("Treat")</th><th>เป้าหมายและโรคที่ใช้</th></tr></thead>
                <tbody>
                  ${T.pairs.map(p => `<tr>
                    <td style="color:#7dd3fc;font-weight:700">${esc(p.diag)}</td>
                    <td style="color:#fda4af;font-weight:800">${esc(p.tx)}</td>
                    <td>${esc(p.target)}</td>
                  </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <!-- Benign Therapy -->
          <div class="nk-panel-card">
            <div class="nk-panel-hd"><span>1. Benign Disease Therapy (131I Radioiodine ในไทรอยด์เป็นพิษ)</span></div>
            <div class="nk-tx-grid">
              ${T.benign.map(b => `
                <div class="nk-tx-card">
                  <span class="nk-tx-badge">${esc(b.isotope)}</span>
                  <strong style="font-size:13.5px;color:#fff">${esc(b.title)}</strong>
                  <div style="font-size:12px;color:#cbd5e1;line-height:1.5">${esc(b.detail)}</div>
                </div>`).join('')}
            </div>
            <div style="margin-top:12px;padding:10px 12px;border-radius:12px;background:rgba(245,158,11,0.12);border:1px solid rgba(252,211,77,0.4)">
              <div style="font-size:11.5px;font-weight:800;color:#fde68a;margin-bottom:5px">ข้อควรปฏิบัติและคำแนะนำหลังกลืนแร่ 131I (Radiation Precautions)</div>
              ${T.precautions.map(p => `<div style="font-size:11.5px;color:#fef3c7;line-height:1.5">• ${esc(p)}</div>`).join('')}
            </div>
          </div>

          <!-- Malignant Therapy -->
          <div class="nk-panel-card">
            <div class="nk-panel-hd"><span style="color:#fda4af">2. Malignant Disease Targeted Radionuclide Therapy</span></div>
            <div class="nk-tx-grid">
              ${T.malignant.map(m => `
                <div class="nk-tx-card is-malig">
                  <span class="nk-tx-badge">${esc(m.isotope)}</span>
                  <strong style="font-size:13.5px;color:#fff">${esc(m.title)}</strong>
                  <div style="font-size:12px;color:#cbd5e1;line-height:1.5">${esc(m.detail)}</div>
                </div>`).join('')}
            </div>
          </div>
        </div>`;
    }

    function render() {
      hideHover();
      const totalViews = Object.keys(D.VIEWS).length;
      const totalLesions = Object.keys(D.LESIONS).length;
      const curSys = sysById[state.sys] || D.SYSTEMS[0];

      let mainHtml = '';
      if (state.tab === 'home') mainHtml = renderHomeHtml();
      else if (state.tab === 'basics') mainHtml = renderBasicsHtml();
      else if (state.tab === 'therapy') mainHtml = renderTherapyHtml();
      else if (state.tab === 'cases') mainHtml = renderCasesHtml();
      else if (state.tab === 'guide') mainHtml = renderGuideHtml();
      else mainHtml = renderViewerHtml(curSys);

      container.innerHTML = `
        <div class="nk-wrap">
          <div class="nk-shell">
            <div class="nk-topbar">
              <div class="nk-brand">
                <div class="nk-emblem">${A.renderNukieEmblem(40)}</div>
                <div>
                  <div class="nk-title-row">
                    <h1 class="nk-title">NUKIE <span style="font-weight:600;color:#c4b5fd;font-size:0.9rem">(นูคกี้)</span></h1>
                    <span class="nk-badge">Nuclear Medicine Atlas · ${D.SYSTEMS.length} ระบบ · ${totalViews} studies · ${totalLesions} patterns</span>
                  </div>
                  <p class="nk-sub">คู่แฝดของ Raydie ด้านเวชศาสตร์นิวเคลียร์ · เห็นภาพ → เข้าใจ → ตัดสินใจรักษาได้จริง · ${C.CASES.length} เคสคนไข้ · ${C.ORDER_GUIDE.length} คำถามส่งตรวจ</p>
                </div>
              </div>
              <div class="nk-nav-tabs">
                <button type="button" class="nk-tab-btn ${state.tab === 'home' ? 'active' : ''}" data-tab="home">${ic('home')} Body Map</button>
                <button type="button" class="nk-tab-btn ${state.tab === 'viewer' ? 'active' : ''}" data-tab="viewer">${ic('scan')} Scan Viewer</button>
                <button type="button" class="nk-tab-btn ${state.tab === 'cases' ? 'active' : ''}" data-tab="cases">${ic('cases')} Case Lab</button>
                <button type="button" class="nk-tab-btn ${state.tab === 'guide' ? 'active' : ''}" data-tab="guide">${ic('guide')} ส่งตรวจอะไรดี?</button>
                <button type="button" class="nk-tab-btn ${state.tab === 'basics' ? 'active' : ''}" data-tab="basics">${ic('basics')} Basics Lab</button>
                <button type="button" class="nk-tab-btn ${state.tab === 'therapy' ? 'active' : ''}" data-tab="therapy">${ic('therapy')} Therapy</button>
              </div>
            </div>

            <!-- Always-on 8 System Chips + Search -->
            <div class="nk-sys-row">
              ${D.SYSTEMS.map(s => {
                const lCnt = Object.values(D.LESIONS).filter(x => x.sys === s.id).length;
                return `<button type="button" class="nk-sys-chip ${state.tab === 'viewer' && state.sys === s.id ? 'active' : ''}" style="--sys-c:${s.color}" data-go-sys="${s.id}">
                  ${ic(s.id, 13)} ${esc(s.label)} <span class="nk-cnt">${lCnt}</span>
                </button>`;
              }).join('')}
              <div class="nk-search-box">
                <span class="nk-search-ic">${ic('search', 13)}</span>
                <input type="text" class="nk-search-input" id="nkSearchInput" placeholder="ค้นหาโรค / ไอโซโทป / Study…" autocomplete="off"/>
                <div class="nk-search-drop" id="nkSearchDrop" hidden></div>
              </div>
            </div>

            ${mainHtml}
          </div>
        </div>`;

      bindEvents();
    }

    function bindGuideRows(root) {
      root.querySelectorAll('[data-case-id]').forEach(b => {
        b.addEventListener('click', () => { state.tab = 'cases'; state.caseId = b.dataset.caseId; saveState(); render(); });
      });
      root.querySelectorAll('[data-guide-go]').forEach(b => {
        b.addEventListener('click', () => { applyFocus(b.dataset.guideGo); saveState(); render(); });
      });
    }

    function bindEvents() {
      container.querySelectorAll('[data-tab]').forEach(btn => {
        btn.addEventListener('click', () => { state.tab = btn.dataset.tab; saveState(); render(); });
      });
      container.querySelectorAll('[data-go-sys]').forEach(el => {
        el.addEventListener('click', () => { selectSystem(el.dataset.goSys); render(); });
      });
      container.querySelectorAll('[data-home-mode]').forEach(btn => {
        btn.addEventListener('click', () => { state.homeMode = btn.dataset.homeMode; render(); });
      });
      container.querySelectorAll('[data-body-view]').forEach(btn => {
        btn.addEventListener('click', () => { state.bodyView = btn.dataset.bodyView; render(); });
      });
      container.querySelectorAll('[data-blayer]').forEach(btn => {
        btn.addEventListener('click', () => {
          const k = btn.dataset.blayer;
          state.bodyLayers[k] = !state.bodyLayers[k];
          render();
        });
      });

      // 3 Color Modes Toggle
      container.querySelectorAll('[data-scan-mode]').forEach(btn => {
        btn.addEventListener('click', () => { state.scanMode = btn.dataset.scanMode; saveState(); render(); });
      });

      // Anatomy vs Physiology Toggle
      const cmpBtn = container.querySelector('#nkCompareBtn');
      if (cmpBtn) cmpBtn.addEventListener('click', () => { state.compareMode = !state.compareMode; render(); });

      // Search
      const sInp = container.querySelector('#nkSearchInput');
      const sDrop = container.querySelector('#nkSearchDrop');
      if (sInp && sDrop) {
        sInp.addEventListener('input', () => {
          const q = sInp.value.trim().toLowerCase();
          if (!q) { sDrop.hidden = true; return; }
          const hits = [];
          Object.values(D.LESIONS).forEach(l => {
            if ((l.name + ' ' + l.look + ' ' + l.pearl + ' ' + l.iconWord).toLowerCase().includes(q)) {
              hits.push({ type: 'les', id: l.id, label: l.name, sub: l.sys.toUpperCase() });
            }
          });
          Object.values(D.VIEWS).forEach(v => {
            if ((v.modRaw + ' ' + v.plane + ' ' + (v.rp && v.rp.agent || '')).toLowerCase().includes(q)) {
              hits.push({ type: 'view', id: v.id, label: v.modRaw + ' · ' + v.plane, sub: v.mod });
            }
          });
          sDrop.innerHTML = hits.length
            ? hits.slice(0, 12).map(h => `<button type="button" class="nk-search-item" data-hit-id="${esc(h.id)}">
                <span class="nk-search-tag ${h.type === 'les' ? 'les' : ''}">${h.type === 'les' ? 'PATTERN' : esc(h.sub)}</span>
                <span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(h.label)}</span>
              </button>`).join('')
            : '<div style="padding:8px;font-size:11.5px;color:#94a3b8">ไม่พบรายการที่ตรงกัน</div>';
          sDrop.querySelectorAll('[data-hit-id]').forEach(b => {
            b.addEventListener('click', () => { applyFocus(b.dataset.hitId); saveState(); render(); });
          });
          sDrop.hidden = false;
        });
        sInp.addEventListener('blur', () => setTimeout(() => { sDrop.hidden = true; }, 180));
      }

      // Region / View Pickers
      container.querySelectorAll('[data-reg]').forEach(b => {
        b.addEventListener('click', () => {
          state.region = b.dataset.reg;
          const reg = sysById[state.sys].regions.find(r => r.id === state.region);
          state.viewId = (reg && reg.views[0]) || state.viewId;
          const v = D.VIEWS[state.viewId];
          state.selS = null;
          state.selL = (v && v.L[0]) || null;
          state.showLesionOverlay = false;
          state.revealed = {};
          saveState();
          render();
        });
      });
      container.querySelectorAll('[data-vid]').forEach(b => {
        b.addEventListener('click', () => {
          state.viewId = b.dataset.vid;
          const v = D.VIEWS[state.viewId];
          state.selS = null;
          state.selL = (v && v.L[0]) || null;
          state.showLesionOverlay = false;
          state.revealed = {};
          saveState();
          render();
        });
      });

      // Layer Toggles & Normal <-> Pattern Swap
      container.querySelectorAll('[data-toggle]').forEach(b => {
        b.addEventListener('click', () => {
          const k = b.dataset.toggle;
          state[k] = !state[k];
          if (k === 'blankQuiz') state.revealed = {};
          render();
        });
      });
      const doSwap = () => {
        const curView = D.VIEWS[state.viewId];
        if (!state.selL && curView && curView.L.length) state.selL = curView.L[0];
        state.showLesionOverlay = !state.showLesionOverlay;
        render();
      };
      const sw1 = container.querySelector('#nkSwapBtn');
      const sw2 = container.querySelector('#nkSwapBtn2');
      if (sw1) sw1.addEventListener('click', doSwap);
      if (sw2) sw2.addEventListener('click', doSwap);

      const qReset = container.querySelector('#nkQuizReset');
      if (qReset) qReset.addEventListener('click', () => { state.revealed = {}; render(); });

      // Approach Checklist Modal
      const appBtn = container.querySelector('#nkApproachBtn');
      if (appBtn) {
        appBtn.addEventListener('click', () => {
          const curSys = sysById[state.sys];
          const html = (curSys.approach || []).map(a => `<div style="font-size:12.5px;line-height:1.55;margin-bottom:7px;color:#e2e8f0">• ${esc(a)}</div>`).join('');
          openModal(`Nuclear Med Approach · ${esc(curSys.label)}`, html);
        });
      }

      // Structure Dots Hover & Click
      const curView = D.VIEWS[state.viewId];
      container.querySelectorAll('[data-s-num]').forEach(el => {
        const nStr = el.dataset.sNum;
        const item = curView && curView.S.find(x => String(x.n) === nStr);
        if (!item) return;
        el.addEventListener('mouseenter', () => {
          if (state.blankQuiz && !state.revealed['s_' + item.n]) return;
          showHover(`<div style="font-size:10.5px;color:#c4b5fd;font-weight:700">LANDMARK #${esc(item.n)} · ${esc(curView.modRaw)}</div>
            <div style="font-size:13.5px;font-weight:800;color:#fff;margin:2px 0 4px">${esc(item.name)}</div>
            <div style="font-size:11.5px;color:#cbd5e1;line-height:1.5">${esc(A.getStructTip(item))}</div>`, false);
        });
        el.addEventListener('mouseleave', hideHover);
        el.addEventListener('click', () => {
          state.selS = item.n;
          if (state.blankQuiz) state.revealed['s_' + item.n] = true;
          render();
        });
      });

      // Lesion Pins & Tiles
      container.querySelectorAll('[data-l-id]').forEach(el => {
        const l = D.LESIONS[el.dataset.lId];
        if (!l) return;
        const lSys = sysById[l.sys];
        el.addEventListener('mouseenter', () => {
          showHover(`<div style="display:flex;align-items:center;gap:9px;margin-bottom:6px">
            ${renderLesionIcon(l, lSys, 42)}
            <div><div style="font-size:13px;font-weight:800;color:#fff">${esc(l.name)}</div>
            <div style="font-size:10.5px;color:#fda4af">${esc(l.iconWord)}</div></div>
          </div>
          <div style="font-size:11.5px;color:#e2e8f0;line-height:1.45"><strong>Pattern:</strong> ${esc(l.look)}</div>
          <div style="font-size:11px;color:#fde68a;margin-top:4px"><strong>Pearl:</strong> ${esc(l.pearl)}</div>`, true);
        });
        el.addEventListener('mouseleave', hideHover);
        el.addEventListener('click', () => {
          if (!curView || !curView.L.includes(l.id)) {
            applyFocus(l.id);
          } else {
            state.selL = l.id;
            state.showLesionOverlay = true;
          }
          saveState();
          render();
        });
      });

      // Case Lab
      container.querySelectorAll('[data-case-id]').forEach(b => {
        b.addEventListener('click', () => { state.tab = 'cases'; state.caseId = b.dataset.caseId; saveState(); render(); container.scrollIntoView({ block: 'start', behavior: 'smooth' }); });
      });
      container.querySelectorAll('[data-case-sys]').forEach(b => {
        b.addEventListener('click', () => {
          state.caseSys = b.dataset.caseSys;
          const first = C.CASES.find(c => state.caseSys === 'all' || c.sys === state.caseSys);
          if (first && !(caseById[state.caseId] && (state.caseSys === 'all' || caseById[state.caseId].sys === state.caseSys))) state.caseId = first.id;
          render();
        });
      });
      container.querySelectorAll('[data-case-pick]').forEach(b => {
        b.addEventListener('click', () => {
          const [si, oi] = b.dataset.casePick.split(',').map(Number);
          const a = caseAns[state.caseId] || (caseAns[state.caseId] = []);
          if (a[si] != null) return;
          a[si] = oi;
          saveCases();
          render();
        });
      });
      container.querySelectorAll('[data-case-reset]').forEach(b => {
        b.addEventListener('click', () => { delete caseAns[b.dataset.caseReset]; saveCases(); render(); });
      });
      const resetAll = container.querySelector('#nkCaseResetAll');
      if (resetAll) resetAll.addEventListener('click', () => { caseAns = {}; saveCases(); render(); });
      container.querySelectorAll('[data-case-viewer],[data-guide-go]').forEach(b => {
        b.addEventListener('click', () => { applyFocus(b.dataset.caseViewer || b.dataset.guideGo); saveState(); render(); container.scrollIntoView({ block: 'start', behavior: 'smooth' }); });
      });

      // Order Guide
      container.querySelectorAll('[data-guide-sys]').forEach(b => {
        b.addEventListener('click', () => { state.guideSys = b.dataset.guideSys; render(); });
      });
      const gInp = container.querySelector('#nkGuideInput');
      if (gInp) {
        gInp.addEventListener('input', () => {
          state.guideQ = gInp.value;
          const listEl = container.querySelector('#nkGuideList');
          if (listEl) { listEl.innerHTML = guideRowsHtml(); bindGuideRows(listEl); }
        });
      }

      // Basics Lab Half-Life Calculator Events
      container.querySelectorAll('[data-hl-preset]').forEach(b => {
        b.addEventListener('click', () => {
          const [p, bi] = b.dataset.hlPreset.split(',').map(Number);
          state.hlPhys = p;
          state.hlBiol = bi;
          render();
        });
      });
      const hlP = container.querySelector('#nkHlPhys');
      const hlB = container.querySelector('#nkHlBiol');
      if (hlP) hlP.addEventListener('input', () => { state.hlPhys = Number(hlP.value); render(); });
      if (hlB) hlB.addEventListener('input', () => { state.hlBiol = Number(hlB.value); render(); });
    }

    render();
  }

  window.NUKIE_VIEW = { renderNukiePage };
})();
