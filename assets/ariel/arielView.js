/* =========================================================================
   ARIEL_VIEW — Interactive Minimalist Luminous Ariel & Parasitology Map
   ========================================================================= */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function renderArielPage(container, ctx) {
    const D = window.ARIEL_DATA;
    if (!D) { container.innerHTML = '<p style="padding:24px;text-align:center;">กำลังโหลดข้อมูล Ariel…</p>'; return; }
    const state = {
      layers: { gi: true, cns: true, blood: true, skin: true },
      filter: 'all',
      quizMode: false,
      hoveredId: null,
      // Master Table Filters
      tGroup: 'all',
      tOrgan: 'all',
      tDrug: 'all',
      tSpecial: 'all',
      tQuery: ''
    };

    // owner draft spKeepState: จำสถานะล่าสุด (โหมด/ตัวกรอง/ควิซ) ข้ามการรีเฟรช เมื่อเปิดในแผงซ้าย
    const _pk = ctx && ctx.persistKey;
    if (_pk) {
      try {
        const sv = JSON.parse(localStorage.getItem(_pk) || 'null');
        if (sv && typeof sv === 'object') Object.keys(state).forEach(k => {
          if (k === 'hoveredId' || k === 'layers' || k === 'quizMode' || !(k in sv)) return;
          const a = state[k], b = sv[k];
          if (a !== null && typeof a === 'object' && !Array.isArray(a)) { if (b && typeof b === 'object') state[k] = Object.assign({}, a, b); }
          else if (a === null || b === null || typeof a === typeof b) state[k] = b;
        });
      } catch (_) {}
      // ปุ่มมุมมอง/เลเยอร์/ซ่อนเฉลย ต้องกดซ้ำหลังวาดเสร็จ เพื่อให้ปุ่มและภาพตรงกับสถานะที่จำไว้
      setTimeout(() => {
        try {
          const sv = JSON.parse(localStorage.getItem(_pk) || 'null');
          if (!sv || !container.isConnected) return;
          if (typeof sv.view === 'string') { const vb = container.querySelector('[data-view="' + sv.view + '"]'); if (vb && !vb.matches('[class*="is-on"], .active, .is-active')) vb.click(); }
          if (sv.layers && state.layers) Object.keys(sv.layers).forEach(k => { if (sv.layers[k] !== state.layers[k]) { const lb = container.querySelector('[data-layer="' + k + '"]'); if (lb) lb.click(); } });
          if (sv.quizMode === true && state.quizMode === false) { const qb = Array.from(container.querySelectorAll('button')).find(b => /ซ่อนเฉลย/.test(b.textContent)); if (qb) qb.click(); }
        } catch (_) {}
      }, 0);
      const _pkSave = () => { try { const o = Object.assign({}, state); delete o.hoveredId; localStorage.setItem(_pk, JSON.stringify(o)); } catch (_) {} };
      ['click', 'change', 'input', 'keyup'].forEach(ev => container.addEventListener(ev, () => setTimeout(_pkSave, 0), true));
    }

    const isExamCard = (c) => !!c.exam && c.exam !== 'kt-parasit';
    const iconSvg = (key, size) => `<svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">${D.ICON_INNER[key] || D.ICON_INNER.giardia}</svg>`;

    container.innerHTML = `
      <div class="ar-wrap">
        <div class="ar-shell">
          <div class="ar-topbar">
            <div class="ar-brand">
              <div class="ar-emblem">
                <!-- Mini Luminous Ariel Emblem -->
                <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true">
                  <circle cx="20" cy="20" r="17" fill="#0e2c4d" stroke="#5eead4" stroke-width="1.2"/>
                  <!-- Flowing red hair -->
                  <path d="M11,16 C9,9 17,6 22,8 C27,6 32,11 30,19 C33,22 30,27 26,25 C22,29 14,28 11,24 C8,22 9,18 11,16 Z" fill="#ef4444"/>
                  <!-- Cute face -->
                  <circle cx="20" cy="18.5" r="7" fill="#ffe4d6"/>
                  <!-- Red bang swoosh -->
                  <path d="M13,17 C15,12 22,10 27,15 C24,13 18,13 13,17 Z" fill="#dc2626"/>
                  <!-- Solid black eyes + blush + smile -->
                  <circle cx="17.5" cy="19" r="1.4" fill="#0f172a"/>
                  <circle cx="22.5" cy="19" r="1.4" fill="#0f172a"/>
                  <circle cx="15.5" cy="20.8" r="1.5" fill="#fda4af" opacity="0.7"/>
                  <circle cx="24.5" cy="20.8" r="1.5" fill="#fda4af" opacity="0.7"/>
                  <path d="M18.6,21.5 Q20,23 21.4,21.5" fill="none" stroke="#0f172a" stroke-width="1.1" stroke-linecap="round"/>
                  <!-- Purple shells + emerald tail hint -->
                  <circle cx="17.8" cy="27.2" r="2.2" fill="#a855f7"/>
                  <circle cx="22.2" cy="27.2" r="2.2" fill="#a855f7"/>
                  <path d="M15,31 Q20,36 25,31 Q20,33 15,31 Z" fill="#10b981"/>
                  <circle cx="31" cy="10" r="1.5" fill="#7dd3fc" opacity="0.85"/>
                </svg>
              </div>
              <div>
                <div class="ar-title-row">
                  <h1 class="ar-title">ARIEL</h1>
                  <span class="ar-badge">Medical Parasitology · 34 เชื้อครบ 14 กล่อง + ตารางสรุป</span>
                </div>
                <p class="ar-sub">อ้างอิงเนื้อหาจริง data/kt-parasit.md (14 กล่อง · 42 ข้อสอบ MDCU) + b4.md · เลื่อนเมาส์แตะไอคอนเพื่ออ่านทันที หรือคลิกเปิด Pop-up เต็ม</p>
              </div>
            </div>

            <div class="ar-controls">
              <button type="button" class="ar-btn is-on-teal" data-layer="gi">1.GI &amp; ตับ/ท่อน้ำดี</button>
              <button type="button" class="ar-btn is-on-violet" data-layer="cns">2.ปอด &amp; สมอง/ตา</button>
              <button type="button" class="ar-btn is-on-rose" data-layer="blood">3.เลือด/น้ำเหลือง</button>
              <button type="button" class="ar-btn is-on-amber" data-layer="skin">4.ผิวหนัง/กล้ามเนื้อ/GU</button>
              <button type="button" class="ar-btn" id="arQuizBtn">ซ่อนเฉลย: ปิด</button>
            </div>
          </div>

          <div class="ar-filters">
            <div class="ar-filter-pills" id="arFilterBar"></div>
            <div style="font-size:11px;color:#94a3b8;">กรอบสีทอง = ออกข้อสอบ MDCU แล้ว · ไอคอนทุกตัวเป็นระยะที่ออกสอบ</div>
          </div>

          <div class="ar-grid">
            <!-- Left Wing: Helminths (18) -->
            <div>
              <div class="ar-wing-head left"><span>♥ ลำไส้ · ◆ เนื้อเยื่อ · ★ ใบไม้ · △ ตัวตืด</span><span id="arLeftCount"></span></div>
              <div class="ar-wing-grid" id="arLeftWing"></div>
            </div>

            <!-- Center Stage: Luminous Mermaid Ariel + Glowing X-Ray Organs -->
            <div class="ar-stage">
              <div class="ar-stage-top">
                <span class="ar-view-tag">ARIEL X-RAY · ปรสิตก่อโรคครบทุกระบบ</span>
                <span class="ar-hover-lbl" id="arHoverLbl">เลื่อนเมาส์แตะไอคอนเพื่ออ่านทันที · คลิกเพื่อเปิด Pop-up</span>
              </div>

              <svg class="ar-svg" viewBox="0 0 460 635" id="arMainSvg">
                <defs>
                  <filter id="arGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="3.2" result="blur"/>
                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                  </filter>
                  <filter id="arSoftAura" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="20" result="blur"/>
                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                  </filter>
                  <filter id="arPinBlur" x="-60%" y="-60%" width="220%" height="220%">
                    <feGaussianBlur stdDeviation="5.5"/>
                  </filter>
                  <filter id="arSpriteShadow" x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow dx="0" dy="1.5" stdDeviation="2.2" flood-color="#020617" flood-opacity="0.72"/>
                  </filter>
                  <!-- Rainbow Gradient for Nematodes -->
                  <linearGradient id="arRainbowGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#fb7185"/>
                    <stop offset="22%" stop-color="#fbbf24"/>
                    <stop offset="46%" stop-color="#4ade80"/>
                    <stop offset="72%" stop-color="#38bdf8"/>
                    <stop offset="100%" stop-color="#c084fc"/>
                  </linearGradient>
                  <radialGradient id="arAuraRose" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#f472b6" stop-opacity="0.82"/>
                    <stop offset="65%" stop-color="#e879f9" stop-opacity="0.35"/>
                    <stop offset="100%" stop-color="#e879f9" stop-opacity="0"/>
                  </radialGradient>
                  <radialGradient id="arAuraGold" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#fde047" stop-opacity="0.82"/>
                    <stop offset="65%" stop-color="#f59e0b" stop-opacity="0.32"/>
                    <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
                  </radialGradient>
                  <radialGradient id="arAuraPeach" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#fdba74" stop-opacity="0.82"/>
                    <stop offset="65%" stop-color="#f97316" stop-opacity="0.32"/>
                    <stop offset="100%" stop-color="#f97316" stop-opacity="0"/>
                  </radialGradient>
                  <radialGradient id="arAuraViolet" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#7dd3fc" stop-opacity="0.82"/>
                    <stop offset="65%" stop-color="#a78bfa" stop-opacity="0.36"/>
                    <stop offset="100%" stop-color="#a78bfa" stop-opacity="0"/>
                  </radialGradient>
                  <radialGradient id="arAuraMint" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#5eead4" stop-opacity="0.82"/>
                    <stop offset="65%" stop-color="#10b981" stop-opacity="0.34"/>
                    <stop offset="100%" stop-color="#10b981" stop-opacity="0"/>
                  </radialGradient>
                  <linearGradient id="arHairGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#ff5a5f"/>
                    <stop offset="55%" stop-color="#dc2626"/>
                    <stop offset="100%" stop-color="#991b1b"/>
                  </linearGradient>
                  <linearGradient id="arSkinGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#ffece0" stop-opacity="0.95"/>
                    <stop offset="100%" stop-color="#f7cbb7" stop-opacity="0.9"/>
                  </linearGradient>
                  <linearGradient id="arTorsoXray" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#ffe8db" stop-opacity="0.48"/>
                    <stop offset="100%" stop-color="#99f6e4" stop-opacity="0.22"/>
                  </linearGradient>
                  <linearGradient id="arShellGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#c084fc"/>
                    <stop offset="55%" stop-color="#9333ea"/>
                    <stop offset="100%" stop-color="#6b21a8"/>
                  </linearGradient>
                  <linearGradient id="arTailGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#34d399"/>
                    <stop offset="48%" stop-color="#10b981"/>
                    <stop offset="100%" stop-color="#047857"/>
                  </linearGradient>
                  <linearGradient id="arFinGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#a7f3d0" stop-opacity="0.92"/>
                    <stop offset="100%" stop-color="#14b8a6" stop-opacity="0.72"/>
                  </linearGradient>
                </defs>

                <!-- Twinkling Monument Valley Stars -->
                <g aria-hidden="true">
                  <path class="ar-star" d="M52,68 l2.2,5.4 5.4,2.2 -5.4,2.2 -2.2,5.4 -2.2,-5.4 -5.4,-2.2 5.4,-2.2 Z" fill="#fde047"/>
                  <path class="ar-star" d="M406,82 l2,5 5,2 -5,2 -2,5 -2,-5 -5,-2 5,-2 Z" fill="#5eead4" style="animation-delay:1.1s"/>
                  <path class="ar-star" d="M38,292 l1.8,4.2 4.2,1.8 -4.2,1.8 -1.8,4.2 -1.8,-4.2 -4.2,-1.8 4.2,-1.8 Z" fill="#f472b6" style="animation-delay:2.0s"/>
                  <path class="ar-star" d="M422,340 l1.8,4.2 4.2,1.8 -4.2,1.8 -1.8,4.2 -1.8,-4.2 -4.2,-1.8 4.2,-1.8 Z" fill="#a78bfa" style="animation-delay:0.8s"/>
                  <path class="ar-star" d="M66,520 l1.6,3.8 3.8,1.6 -3.8,1.6 -1.6,3.8 -1.6,-3.8 -3.8,-1.6 3.8,-1.6 Z" fill="#38bdf8" style="animation-delay:1.6s"/>
                </g>

                <!-- Floating Underwater Bubbles -->
                <g aria-hidden="true">
                  <g class="ar-bub" style="animation-delay:0.2s">
                    <circle cx="88" cy="170" r="8" fill="#7dd3fc" fill-opacity="0.16" stroke="#bae6fd" stroke-width="1.2"/>
                    <circle cx="85.5" cy="167.5" r="2" fill="#fff" opacity="0.7"/>
                  </g>
                  <g class="ar-bub" style="animation-delay:1.4s">
                    <circle cx="382" cy="196" r="10" fill="#5eead4" fill-opacity="0.15" stroke="#99f6e4" stroke-width="1.2"/>
                    <circle cx="379" cy="193" r="2.4" fill="#fff" opacity="0.7"/>
                  </g>
                  <g class="ar-bub" style="animation-delay:0.8s">
                    <circle cx="116" cy="462" r="7" fill="#7dd3fc" fill-opacity="0.18" stroke="#bae6fd" stroke-width="1.1"/>
                  </g>
                  <g class="ar-bub" style="animation-delay:2.1s">
                    <circle cx="352" cy="476" r="9" fill="#5eead4" fill-opacity="0.16" stroke="#99f6e4" stroke-width="1.2"/>
                  </g>
                  <g class="ar-bub" style="animation-delay:1.7s">
                    <circle cx="370" cy="128" r="5" fill="#bae6fd" fill-opacity="0.22" stroke="#e0f2fe" stroke-width="1"/>
                  </g>
                </g>

                <!-- Isometric Diamond Pedestal (Monument Valley / TAN Stage) -->
                <g transform="translate(0, 2)">
                  <ellipse cx="230" cy="602" rx="102" ry="12" fill="#020617" opacity="0.62"/>
                  <polygon points="230,558 312,585 230,612 148,585" fill="#5eead4" opacity="0.9"/>
                  <polygon points="230,565 292,585 230,605 168,585" fill="#102542"/>
                  <polygon points="148,585 230,612 230,618 148,591" fill="#2dd4bf" opacity="0.82"/>
                  <polygon points="312,585 230,612 230,618 312,591" fill="#0f766e" opacity="0.85"/>
                </g>

                <!-- Soft Luminous Underwater Aura Behind Ariel -->
                <ellipse cx="230" cy="310" rx="134" ry="185" fill="#14b8a6" opacity="0.15" filter="url(#arSoftAura)"/>
                <ellipse cx="230" cy="180" rx="108" ry="100" fill="#ef4444" opacity="0.12" filter="url(#arSoftAura)"/>

                <!-- FLOATING MERMAID ARIEL CENTERPIECE -->
                <g class="ar-float">
                  <!-- Flowing Red Hair Back Layer (iconic Ariel silhouette) -->
                  <path d="M180,104 C138,94 114,132 134,174 C118,196 126,236 154,244 C174,248 188,236 196,220 L268,220 C286,240 318,242 338,220 C358,198 362,158 338,144 C354,116 332,84 294,96 C276,72 230,66 206,86 C194,88 186,96 180,104 Z"
                        fill="url(#arHairGrad)" stroke="#fca5a5" stroke-width="1.5" filter="url(#arGlow)"/>
                  <!-- Flowing hair wave highlights -->
                  <path d="M294,108 C320,104 334,126 322,150 M312,162 C336,166 340,196 318,214 M144,140 C130,158 136,184 154,194"
                        fill="none" stroke="#fca5a5" stroke-width="2.4" stroke-linecap="round" opacity="0.55"/>

                  <!-- Graceful Arms -->
                  <path d="M184,232 C160,256 146,296 140,336 C138,346 152,350 156,340 C164,310 176,276 196,254 Z"
                        fill="url(#arSkinGrad)" stroke="#fed7aa" stroke-width="1.3"/>
                  <path d="M276,232 C300,256 314,296 320,336 C322,346 308,350 304,340 C296,310 284,276 264,254 Z"
                        fill="url(#arSkinGrad)" stroke="#fed7aa" stroke-width="1.3"/>

                  <!-- Neck & Translucent X-Ray Torso -->
                  <rect x="218" y="198" width="24" height="28" rx="10" fill="url(#arSkinGrad)"/>
                  <path d="M188,224 C180,254 184,318 190,378 C194,412 204,432 230,434 C256,432 266,412 270,378 C276,318 280,254 272,224 C258,214 202,214 188,224 Z"
                        fill="url(#arTorsoXray)" stroke="#99f6e4" stroke-width="2" stroke-opacity="0.72"/>

                  <!-- Emerald Mermaid Tail & Shimmering Fins -->
                  <g filter="url(#arGlow)">
                    <!-- Main curved emerald tail -->
                    <path d="M188,414 C178,468 186,522 214,552 C232,570 256,568 268,552 C282,534 276,472 272,414 C254,428 206,428 188,414 Z"
                          fill="url(#arTailGrad)" stroke="#a7f3d0" stroke-width="1.8"/>
                    <!-- Delicate mermaid scales -->
                    <path d="M202,448 Q214,458 226,448 Q238,458 250,448 Q260,456 266,448" fill="none" stroke="#a7f3d0" stroke-width="1.2" opacity="0.48"/>
                    <path d="M198,476 Q212,486 226,476 Q240,486 254,476" fill="none" stroke="#a7f3d0" stroke-width="1.2" opacity="0.45"/>
                    <path d="M206,506 Q222,516 238,506 Q250,514 260,506" fill="none" stroke="#a7f3d0" stroke-width="1.2" opacity="0.42"/>
                    <!-- Translucent mint hip peplum fins -->
                    <path d="M184,412 C164,424 166,444 188,442 C202,440 216,428 230,432 C244,428 258,440 272,442 C294,444 296,424 276,412 C258,424 202,424 184,412 Z"
                          fill="url(#arFinGrad)" stroke="#ccfbf1" stroke-width="1.3"/>
                    <!-- Split flowing tail fins -->
                    <path d="M236,554 C202,548 164,556 154,580 C178,582 210,574 236,566 Z" fill="url(#arFinGrad)" stroke="#ccfbf1" stroke-width="1.3"/>
                    <path d="M244,554 C274,548 308,558 314,580 C290,582 262,574 244,566 Z" fill="url(#arFinGrad)" stroke="#ccfbf1" stroke-width="1.3"/>
                  </g>

                  <!-- ==================== 4 GLOWING X-RAY ORGAN LAYERS ==================== -->

                  <!-- LAYER 2: CNS / BRAIN / EYE & LUNGS (arLayerCns) -->
                  <g id="arLayerCns" class="ar-layer">
                    <!-- Glowing X-Ray Brain halo inside head -->
                    <path d="M202,132 C200,114 216,104 230,106 C244,104 260,114 258,132 C256,144 244,148 230,146 C216,148 204,144 202,132 Z"
                          fill="#a78bfa" fill-opacity="0.3" stroke="#c4b5fd" stroke-width="1.8" stroke-dasharray="3 2"/>
                    <!-- Trachea + Dual Lungs -->
                    <line x1="230" y1="208" x2="230" y2="246" stroke="#7dd3fc" stroke-width="4" stroke-linecap="round" opacity="0.72"/>
                    <path d="M226,232 C204,230 194,254 198,280 C200,294 218,292 226,282 Z"
                          fill="#38bdf8" fill-opacity="0.26" stroke="#7dd3fc" stroke-width="1.8"/>
                    <path d="M234,232 C256,230 266,254 262,280 C260,294 242,292 234,282 Z"
                          fill="#38bdf8" fill-opacity="0.26" stroke="#7dd3fc" stroke-width="1.8"/>
                  </g>

                  <!-- LAYER 3: BLOOD / HEART / SPLEEN / LYMPHATICS (arLayerBlood) -->
                  <g id="arLayerBlood" class="ar-layer">
                    <!-- Glowing Heart -->
                    <path d="M230,276 C222,268 216,258 222,252 C226,248 230,253 230,255 C230,253 234,248 238,252 C244,258 238,268 230,276 Z"
                          fill="#fb7185" fill-opacity="0.62" stroke="#fda4af" stroke-width="1.5"/>
                    <!-- Spleen (LUQ) -->
                    <ellipse cx="262" cy="306" rx="11" ry="15" fill="#f43f5e" fill-opacity="0.34" stroke="#fda4af" stroke-width="1.6"/>
                    <!-- Vascular & Lymphatic Channels -->
                    <path d="M230,276 L230,418 M230,300 L194,332 M230,300 L266,332 M224,418 L210,508 M236,418 L250,508"
                          fill="none" stroke="#fb7185" stroke-width="2" stroke-dasharray="4 3" opacity="0.72"/>
                    <circle cx="194" cy="332" r="4" fill="#22d3ee" opacity="0.85"/>
                    <circle cx="266" cy="332" r="4" fill="#22d3ee" opacity="0.85"/>
                  </g>

                  <!-- LAYER 1: GI & LIVER / BILIARY (arLayerGi) -->
                  <g id="arLayerGi" class="ar-layer">
                    <!-- Liver & Biliary Tree (RUQ = viewer left) -->
                    <path d="M194,296 C198,284 226,286 244,296 C236,312 212,320 194,316 Z"
                          fill="#f59e0b" fill-opacity="0.4" stroke="#fcd34d" stroke-width="1.8"/>
                    <path d="M214,306 L224,322 M206,304 L214,306" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round"/>
                    <!-- Large Intestine Frame -->
                    <path d="M202,394 L200,342 Q230,334 260,342 L258,394 Q244,412 230,416"
                          fill="none" stroke="#2dd4bf" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="0.45"/>
                    <!-- Small Intestine Coils -->
                    <path d="M212,354 Q230,346 248,354 Q230,364 212,370 Q230,380 248,376 Q230,388 216,392"
                          fill="none" stroke="#5eead4" stroke-width="4.2" stroke-linecap="round" opacity="0.85"/>
                  </g>

                  <!-- LAYER 4: SKIN / MUSCLE / GU AURA (arLayerSkin) -->
                  <g id="arLayerSkin" class="ar-layer">
                    <!-- Dermal & Muscle X-Ray Contours on Arms & Pelvis/GU -->
                    <path d="M150,290 C144,312 142,332 148,342 M310,290 C316,312 318,332 312,342"
                          fill="none" stroke="#fde047" stroke-width="2.4" stroke-dasharray="3 3" opacity="0.78"/>
                    <ellipse cx="230" cy="436" rx="16" ry="11" fill="#f472b6" fill-opacity="0.28" stroke="#f9a8d4" stroke-width="1.8" stroke-dasharray="3 2"/>
                    <ellipse cx="164" cy="294" rx="10" ry="14" fill="#fb7185" fill-opacity="0.22" stroke="#fda4af" stroke-width="1.5"/>
                    <ellipse cx="296" cy="294" rx="10" ry="14" fill="#fde047" fill-opacity="0.22" stroke="#fef08a" stroke-width="1.5"/>
                  </g>

                  <!-- Purple Seashell Top (translucent so lungs still glow softly behind) -->
                  <g opacity="0.92">
                    <path d="M227,254 C216,242 198,242 196,256 C195,268 212,272 227,264 Z" fill="url(#arShellGrad)" stroke="#e9d5ff" stroke-width="1.4"/>
                    <path d="M233,254 C244,242 262,242 264,256 C265,268 248,272 233,264 Z" fill="url(#arShellGrad)" stroke="#e9d5ff" stroke-width="1.4"/>
                    <path d="M204,248 L216,262 M212,246 L221,260 M256,248 L244,262 M248,246 L239,260" stroke="#f3e8ff" stroke-width="1" opacity="0.65"/>
                  </g>

                  <!-- Ariel's Cute Minimalist Head & Face -->
                  <g>
                    <ellipse cx="230" cy="158" rx="40" ry="42" fill="url(#arSkinGrad)" stroke="#fff1e6" stroke-width="1.4"/>
                    <!-- Iconic sweeping red bangs -->
                    <path d="M188,154 C190,116 226,104 258,120 C270,128 274,142 270,154 C258,136 236,128 216,134 C202,138 194,146 188,154 Z"
                          fill="url(#arHairGrad)" stroke="#fca5a5" stroke-width="1.1"/>
                    <!-- Cute Eyes (minimalist luminous style) -->
                    <circle cx="214" cy="164" r="5.6" fill="#0f172a"/>
                    <circle cx="212.5" cy="162" r="1.8" fill="#ffffff"/>
                    <circle cx="246" cy="164" r="5.6" fill="#0f172a"/>
                    <circle cx="244.5" cy="162" r="1.8" fill="#ffffff"/>
                    <!-- Rosy cheeks & sweet smile -->
                    <ellipse cx="202" cy="175" rx="7.5" ry="4.5" fill="#fda4af" opacity="0.62"/>
                    <ellipse cx="258" cy="175" rx="7.5" ry="4.5" fill="#fda4af" opacity="0.62"/>
                    <path d="M223,179 Q230,186 237,179" fill="none" stroke="#9f1239" stroke-width="2.2" stroke-linecap="round"/>
                  </g>

                  <!-- ON-BODY PARASITE PINS (Rendered dynamically with layoutPins) -->
                  <g id="arBodyPins"></g>
                </g>
              </svg>

              <!-- 4 Organ Layer Summary Strip -->
              <div class="ar-atlas-strip" id="arAtlasStrip"></div>

              <!-- 6 Soft Glowing Aura Legend -->
              <div class="ar-legend">
                <span><i class="ar-aura-dot rainbow"></i> <strong>♥</strong> Intestinal Nematode (แสงรุ้ง)</span>
                <span><i class="ar-aura-dot" style="background:#f472b6;color:#f472b6;"></i> <strong>◆</strong> Tissue/Blood Nematode</span>
                <span><i class="ar-aura-dot" style="background:#fde047;color:#fde047;"></i> <strong>★</strong> Trematode</span>
                <span><i class="ar-aura-dot" style="background:#fb923c;color:#fb923c;"></i> <strong>△</strong> Cestode</span>
                <span><i class="ar-aura-dot" style="background:#a78bfa;color:#a78bfa;"></i> <strong>□</strong> Protozoa</span>
                <span><i class="ar-aura-dot" style="background:#5eead4;color:#5eead4;"></i> <strong>⬡</strong> Ectoparasite</span>
                <span><strong style="color:#fde047;">✦</strong> ออกสอบ MDCU</span>
              </div>
            </div>

            <!-- Right Wing: Protozoa & Ectoparasites (16) -->
            <div>
              <div class="ar-wing-head right"><span>□ Protozoa · ⬡ เหา/โลน/หิด/ด้วง</span><span id="arRightCount"></span></div>
              <div class="ar-wing-grid" id="arRightWing"></div>
            </div>
          </div>

          <!-- ==================== MASTER PARASITE COMPARISON TABLE ==================== -->
          <section class="ar-table-panel" id="arTableSection">
            <div class="ar-table-head">
              <h2 class="ar-table-title">
                <span>ตารางสรุปแยก Parasite แบบอ่านจบไว</span>
                <span class="ar-badge" id="arTableCount">34 ตัว</span>
              </h2>
              <input type="search" class="ar-search" id="arTableSearch" placeholder="ค้นหาชื่อเชื้อ · อาหาร · อาการ · ยา...">
            </div>

            <div class="ar-tfilter-rows">
              <div class="ar-tfilter-row" id="arTfGroup"></div>
              <div class="ar-tfilter-row" id="arTfOrgan"></div>
              <div class="ar-tfilter-row" id="arTfDrug"></div>
              <div class="ar-tfilter-row" id="arTfSpecial"></div>
            </div>

            <div class="ar-table-scroll">
              <table class="ar-table">
                <thead>
                  <tr>
                    <th>เชื้อ &amp; วงศ์</th>
                    <th>ระยะที่ออกสอบ (Diagnostic / Infective)</th>
                    <th>Route / อาหารเด่น / พาหะ</th>
                    <th>อวัยวะ &amp; อาการเด่น</th>
                    <th>จุดเด่นเฉพาะกลุ่ม / Autoinfection</th>
                    <th>ยาหลัก (DOC)</th>
                  </tr>
                </thead>
                <tbody id="arTableBody"></tbody>
              </table>
            </div>
          </section>
        </div>
      </div>

      <div class="ar-modal-bg" id="arModalBg">
        <div class="ar-modal" id="arModalBox"></div>
      </div>
    `;

    const el = (sel) => container.querySelector(sel);
    const modalBg = el('#arModalBg');
    const modalBox = el('#arModalBox');

    // Attach Hover Card directly to document.body (centered, compact, never clipped)
    let hoverCard = document.getElementById('arHoverCardGlobal');
    if (!hoverCard) {
      hoverCard = document.createElement('div');
      hoverCard.id = 'arHoverCardGlobal';
      hoverCard.className = 'ar-hover-card';
      hoverCard.setAttribute('aria-hidden', 'true');
      document.body.appendChild(hoverCard);
    }

    function getFiltered() {
      return D.CARDS.filter(c => {
        if (state.filter === 'exam') return isExamCard(c);
        if (state.filter !== 'all') return c.group === state.filter;
        return true;
      });
    }

    function renderFilters() {
      const cnt = (g) => D.CARDS.filter(c => c.group === g).length;
      const pills = [
        { k: 'all', l: `ทั้งหมด (${D.CARDS.length})` },
        { k: 'exam', l: `ออกข้อสอบ MDCU แล้ว (${D.CARDS.filter(isExamCard).length})` },
        { k: 'nema_gi', l: `♥ Intestinal Nematodes (${cnt('nema_gi')})` },
        { k: 'nema_tis', l: `◆ Tissue & Blood Nematodes (${cnt('nema_tis')})` },
        { k: 'trematode', l: `★ Trematodes (${cnt('trematode')})` },
        { k: 'cestode', l: `△ Cestodes (${cnt('cestode')})` },
        { k: 'protozoa', l: `□ Protozoa (${cnt('protozoa')})` },
        { k: 'ecto', l: `⬡ Ectoparasites (${cnt('ecto')})` }
      ];
      el('#arFilterBar').innerHTML = pills.map(f =>
        `<button type="button" class="ar-pill${state.filter === f.k ? ' active' : ''}" data-filter="${f.k}">${esc(f.l)}</button>`
      ).join('');
    }

    function renderAtlas() {
      const boxes = [];
      if (state.layers.gi) boxes.push(`<div class="ar-atlas-box gi"><strong>1. GI &amp; ตับ/ท่อน้ำดี</strong>${esc(D.ATLAS_INFO.gi)}</div>`);
      if (state.layers.cns) boxes.push(`<div class="ar-atlas-box cns"><strong>2. ปอด &amp; สมอง/ตา</strong>${esc(D.ATLAS_INFO.cns)}</div>`);
      if (state.layers.blood) boxes.push(`<div class="ar-atlas-box blood"><strong>3. เลือด / น้ำเหลือง / ม้าม</strong>${esc(D.ATLAS_INFO.blood)}</div>`);
      if (state.layers.skin) boxes.push(`<div class="ar-atlas-box skin"><strong>4. ผิวหนัง / กล้ามเนื้อ / GU</strong>${esc(D.ATLAS_INFO.skin)}</div>`);
      el('#arAtlasStrip').innerHTML = boxes.join('');
    }

    function makeChip(c) {
      const isEx = isExamCard(c);
      const gm = D.GROUP_META[c.group];
      return `
        <button type="button" class="ar-chip${isEx ? ' has-exam' : ''}${state.hoveredId === c.id ? ' is-hovered' : ''}" data-card="${esc(c.id)}">
          <div class="ar-chip-ic aura-${esc(c.group)}">
            ${iconSvg(c.icon, 36)}
            <span class="ar-shape-tag" style="color:${gm.color};">${gm.sym}</span>
          </div>
          <div class="ar-chip-txt">
            <div class="ar-chip-name"><span>${esc(c.short)}</span>${isEx ? '<span class="ar-exam-dot"></span>' : ''}</div>
            <div class="ar-chip-sub">${esc(c.sub)}</div>
          </div>
        </button>
      `;
    }

    function renderWings() {
      const list = getFiltered();
      const L = list.filter(c => c.wing === 'left');
      const R = list.filter(c => c.wing === 'right');
      el('#arLeftWing').innerHTML = L.map(makeChip).join('') || '<div style="font-size:12px;color:#64748b;padding:12px;">ไม่มีรายการในตัวกรองนี้</div>';
      el('#arRightWing').innerHTML = R.map(makeChip).join('') || '<div style="font-size:12px;color:#64748b;padding:12px;">ไม่มีรายการในตัวกรองนี้</div>';
      el('#arLeftCount').textContent = L.length + ' ตัว';
      el('#arRightCount').textContent = R.length + ' ตัว';
    }

    function layoutPins(items) {
      const pts = items.map(c => ({ c, x: c.bx, y: c.by }));
      const minD = 39;
      for (let iter = 0; iter < 14; iter++) {
        for (let i = 0; i < pts.length; i++) {
          for (let j = i + 1; j < pts.length; j++) {
            let dx = pts[j].x - pts[i].x;
            let dy = pts[j].y - pts[i].y;
            let d = Math.hypot(dx, dy);
            if (d < minD) {
              if (d < 0.01) { dx = 0; dy = 1; d = 1; }
              const push = (minD - d) * 0.54;
              const ux = (dx / d) * push * 0.68;
              const uy = (dy / d) * push;
              pts[i].x = Math.max(26, Math.min(434, pts[i].x - ux));
              pts[i].y = Math.max(28, Math.min(588, pts[i].y - uy));
              pts[j].x = Math.max(26, Math.min(434, pts[j].x + ux));
              pts[j].y = Math.max(28, Math.min(588, pts[j].y + uy));
            }
          }
        }
      }
      return pts;
    }

    // Soft translucent winking aura by parasite group (no heavy opaque frame!)
    function pinAuraSvg(group, bx, by, r, delaySec, isHov) {
      const ar = isHov ? r * 1.42 : r * 1.24;
      const dStyle = `style="animation-delay:${delaySec.toFixed(2)}s"`;
      if (group === 'nema_gi') {
        // Rainbow soft glowing halo + gentle slow rotation & wink!
        return `
          <g class="ar-pin-aura" ${dStyle}>
            <circle class="ar-rainbow-ring" cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${ar.toFixed(1)}" fill="url(#arRainbowGrad)" opacity="${isHov ? 0.72 : 0.46}" filter="url(#arPinBlur)"/>
            <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${(ar * 0.88).toFixed(1)}" fill="none" stroke="url(#arRainbowGrad)" stroke-width="${isHov ? 2.2 : 1.3}" stroke-opacity="${isHov ? 0.95 : 0.6}"/>
          </g>
        `;
      }
      const gradMap = {
        nema_tis: 'url(#arAuraRose)',
        trematode: 'url(#arAuraGold)',
        cestode: 'url(#arAuraPeach)',
        protozoa: 'url(#arAuraViolet)',
        ecto: 'url(#arAuraMint)'
      };
      const ringCol = {
        nema_tis: '#f472b6',
        trematode: '#fde047',
        cestode: '#fb923c',
        protozoa: '#a78bfa',
        ecto: '#5eead4'
      }[group] || '#5eead4';
      return `
        <g class="ar-pin-aura" ${dStyle}>
          <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${(ar * 1.12).toFixed(1)}" fill="${gradMap[group] || 'url(#arAuraViolet)'}" opacity="${isHov ? 0.96 : 0.78}"/>
          <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${(ar * 0.84).toFixed(1)}" fill="none" stroke="${ringCol}" stroke-width="${isHov ? 2 : 1.1}" stroke-opacity="${isHov ? 0.92 : 0.48}"/>
        </g>
      `;
    }

    function renderBodyPins() {
      const list = getFiltered();
      const shown = list.filter(c => {
        if (state.hoveredId === c.id) return true;
        if (state.filter !== 'all') return true;
        return !!state.layers[c.layer];
      });
      const laid = layoutPins(shown);
      laid.sort((a, b) => (a.c.id === state.hoveredId ? 1 : b.c.id === state.hoveredId ? -1 : 0));
      el('#arBodyPins').innerHTML = laid.map(({ c, x: bx, y: by }, idx) => {
        const isHov = state.hoveredId === c.id;
        const isEx = isExamCard(c);
        const r = isHov ? 22 : 16.5; // Much larger, crystal-clear frameless parasite sprites!
        const gm = D.GROUP_META[c.group];
        const lineCol = isHov ? '#ffffff' : (c.group === 'nema_gi' ? '#7dd3fc' : gm.color);
        const delaySec = (idx * 0.37) % 3.2;
        const starX = bx + r * 0.78;
        const starY = by - r * 0.78;
        return `
          <g class="ar-body-badge" data-card="${esc(c.id)}" opacity="${isHov ? 1 : 0.98}">
            <line x1="${c.x}" y1="${c.y}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${lineCol}" stroke-width="${isHov ? 2.1 : 1.0}" stroke-dasharray="2.5 2.5" opacity="${isHov ? 0.95 : 0.45}"/>
            <circle cx="${c.x}" cy="${c.y}" r="${isHov ? 4.2 : 2.5}" fill="${lineCol}"/>
            ${pinAuraSvg(c.group, bx, by, r, delaySec, isHov)}
            <g class="ar-pin-bob" style="animation-delay:${(delaySec * 0.8).toFixed(2)}s">
              <svg x="${(bx - r).toFixed(1)}" y="${(by - r).toFixed(1)}" width="${(r * 2).toFixed(1)}" height="${(r * 2).toFixed(1)}" viewBox="0 0 64 64" filter="url(#arSpriteShadow)">
                ${D.ICON_INNER[c.icon] || D.ICON_INNER.giardia}
              </svg>
              ${isEx ? `<path d="M${starX.toFixed(1)},${(starY - 4.2).toFixed(1)} l1.2,2.8 2.8,1.2 -2.8,1.2 -1.2,2.8 -1.2,-2.8 -2.8,-1.2 2.8,-1.2 Z" fill="#fde047" stroke="#b45309" stroke-width="0.4"/>` : ''}
            </g>
            ${isHov ? `<rect x="${(bx - 68).toFixed(1)}" y="${(by + r + 5).toFixed(1)}" width="136" height="19" rx="6" fill="#091024" stroke="${lineCol}" stroke-width="1.2"/><text x="${bx.toFixed(1)}" y="${(by + r + 17.5).toFixed(1)}" text-anchor="middle" font-size="8.8" font-weight="700" fill="#ffffff">${esc(c.short)}</text>` : ''}
          </g>
        `;
      }).join('');
    }

    function showHoverCard(c) {
      if (!c || modalBg.classList.contains('open')) { hideHoverCard(); return; }
      const blur = state.quizMode ? ' ar-blur' : '';
      const isEx = isExamCard(c);
      const gm = D.GROUP_META[c.group];
      hoverCard.style.borderColor = isEx ? 'rgba(251,191,36,0.78)' : c.color;
      hoverCard.innerHTML = `
        <div class="ar-hc-head">
          <div class="ar-hc-ic" style="border-color:${c.color};">${iconSvg(c.icon, 32)}</div>
          <div style="min-width:0;flex:1;">
            <div style="display:flex;flex-wrap:wrap;gap:4px;">
              <span class="ar-badge" style="font-size:9.2px;padding:1px 6px;">${gm.sym} ${esc(gm.short)}</span>
              ${isEx ? `<span class="ar-badge amber" style="font-size:9.2px;padding:1px 6px;">ออกสอบ: ${esc(c.exam)}</span>` : ''}
            </div>
            <div class="ar-hc-title">${esc(c.title)}</div>
          </div>
        </div>
        <div class="ar-hc-sec stage"><div class="ar-hc-lbl" style="color:#7dd3fc;">1) ระยะที่ออกสอบ</div><div class="${blur}">${esc(c.stage)}</div></div>
        <div class="ar-hc-sec route"><div class="ar-hc-lbl" style="color:#cbd5e1;">2) Route / อาหาร / พาหะ</div><div>${esc(c.route)}</div></div>
        <div class="ar-hc-sec sign"><div class="ar-hc-lbl" style="color:#5eead4;">3) อวัยวะ &amp; อาการเด่น (${esc(c.organ)})</div><div class="${blur}">${esc(c.sign)}</div></div>
        <div class="ar-hc-sec trap"><div class="ar-hc-lbl" style="color:#fcd34d;">4) จุดเด่นเฉพาะกลุ่ม &amp; กับดัก</div><div class="${blur}">${esc(c.trap)}</div></div>
        <div class="ar-hc-sec drug"><div class="ar-hc-lbl" style="color:#c4b5fd;">5) ยาหลัก (DOC)</div><div class="${blur}">${esc(c.drug)}</div></div>
        <div class="ar-hc-foot"><span>${esc(c.refLabel)}</span><span>คลิกเพื่อเปิด Pop-up เต็ม</span></div>
      `;
      hoverCard.classList.add('show');
    }

    function hideHoverCard() {
      hoverCard.classList.remove('show');
    }

    function openCardModal(id) {
      hideHoverCard();
      const idx = D.CARDS.findIndex(c => c.id === id);
      const c = D.CARDS[idx];
      if (!c) return;
      const prev = D.CARDS[(idx - 1 + D.CARDS.length) % D.CARDS.length];
      const next = D.CARDS[(idx + 1) % D.CARDS.length];
      const blur = state.quizMode ? ' ar-blur' : '';
      const isEx = isExamCard(c);
      const gm = D.GROUP_META[c.group];

      modalBox.innerHTML = `
        <button type="button" class="ar-close" id="arCloseBtn">✕</button>
        <div class="ar-modal-head">
          <div class="ar-modal-ic" style="border-color:${c.color};">${iconSvg(c.icon, 74)}</div>
          <div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
              <span class="ar-badge">${gm.sym} ${esc(gm.label)}</span>
              <span class="ar-badge sky">${esc(c.organ)}</span>
              ${isEx ? `<span class="ar-badge amber">ออกข้อสอบ MDCU: ${esc(c.exam)}</span>` : `<span class="ar-badge">${esc(c.refLabel)}</span>`}
            </div>
            <h2 style="margin:0;font-size:1.15rem;color:#ffffff;">${esc(c.title)}</h2>
          </div>
        </div>
        <div class="ar-card-sec stage">
          <div class="ar-sec-lbl" style="color:#7dd3fc;">1) ระยะที่ออกสอบ (Diagnostic / Infective Stage)</div>
          <div class="ar-rev${blur}">${esc(c.stage)}</div>
        </div>
        <div class="ar-card-sec route">
          <div class="ar-sec-lbl" style="color:#cbd5e1;">2) Route การติดเชื้อ / อาหารเด่น / พาหะ (Vector)</div>
          <div>${esc(c.route)}</div>
        </div>
        <div class="ar-card-sec sign">
          <div class="ar-sec-lbl" style="color:#5eead4;">3) ลักษณะอาการสำคัญ &amp; อวัยวะเด่น (${esc(c.organ)})</div>
          <div class="ar-rev${blur}">${esc(c.sign)}</div>
        </div>
        <div class="ar-card-sec trap">
          <div class="ar-sec-lbl" style="color:#fcd34d;">4) ลักษณะเด่นเฉพาะกลุ่ม &amp; กับดักข้อสอบ</div>
          <div class="ar-rev${blur}">${esc(c.trap)}</div>
        </div>
        <div class="ar-card-sec drug">
          <div class="ar-sec-lbl" style="color:#c4b5fd;">5) ยาหลัก (Drug of Choice)</div>
          <div class="ar-rev${blur}">${esc(c.drug)}</div>
        </div>
        <div class="ar-modal-foot">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="ar-btn" data-jump="${esc(prev.id)}">← ${esc(prev.short)}</button>
            <button type="button" class="ar-btn" data-jump="${esc(next.id)}">${esc(next.short)} →</button>
          </div>
          <a class="ar-link-btn" href="${esc(c.ref)}" data-ar-nav="1">เปิดอ่าน ${esc(c.refLabel)} →</a>
        </div>
      `;
      modalBg.classList.add('open');
    }

    // ==================== MASTER PARASITE TABLE ====================
    function renderTableFilters() {
      const grpOpts = [
        { k:'all', l:'ทั้งหมด' },
        { k:'nema_gi', l:'♥ Intestinal Nematodes' },
        { k:'nema_tis', l:'◆ Tissue/Blood Nematodes' },
        { k:'trematode', l:'★ Trematodes' },
        { k:'cestode', l:'△ Cestodes' },
        { k:'protozoa', l:'□ Protozoa' },
        { k:'ecto', l:'⬡ Ectoparasites' }
      ];
      const orgOpts = [
        { k:'all', l:'ทั้งหมด' },
        { k:'gi', l:'ลำไส้ (GI)' },
        { k:'liver', l:'ตับ/ท่อน้ำดี' },
        { k:'lung', l:'ปอด' },
        { k:'cns', l:'สมอง/ตา' },
        { k:'blood', l:'เลือด/น้ำเหลือง' },
        { k:'skin', l:'ผิวหนัง/กล้ามเนื้อ' },
        { k:'gu', l:'อวัยวะเพศ (GU)' }
      ];
      const drugOpts = [
        { k:'all', l:'ทั้งหมด' },
        { k:'albendazole', l:'Albendazole' },
        { k:'praziquantel', l:'Praziquantel' },
        { k:'ivermectin', l:'Ivermectin' },
        { k:'metronidazole', l:'Metronidazole' },
        { k:'other', l:'อื่น ๆ (Antimalarial / Permethrin / TMP-SMX)' }
      ];
      const specOpts = [
        { k:'all', l:'ทั้งหมด' },
        { k:'auto', l:'มี Autoinfection' },
        { k:'brain', l:'ชอบเข้าสมอง/ตา' },
        { k:'raw', l:'ติดจากกินดิบ' },
        { k:'skin', l:'ไชผิวหนัง (Skin pen.)' },
        { k:'exam', l:'ออกข้อสอบ MDCU แล้ว' }
      ];

      el('#arTfGroup').innerHTML = `<span class="ar-tfilter-lbl">วงศ์/ประเภท:</span>` + grpOpts.map(o =>
        `<button type="button" class="ar-tpill${state.tGroup === o.k ? ' active' : ''}" data-tf="tGroup" data-val="${o.k}">${esc(o.l)}</button>`
      ).join('');
      el('#arTfOrgan').innerHTML = `<span class="ar-tfilter-lbl">อวัยวะเด่น:</span>` + orgOpts.map(o =>
        `<button type="button" class="ar-tpill${state.tOrgan === o.k ? ' active-violet' : ''}" data-tf="tOrgan" data-val="${o.k}">${esc(o.l)}</button>`
      ).join('');
      el('#arTfDrug').innerHTML = `<span class="ar-tfilter-lbl">ยาหลัก:</span>` + drugOpts.map(o =>
        `<button type="button" class="ar-tpill${state.tDrug === o.k ? ' active-amber' : ''}" data-tf="tDrug" data-val="${o.k}">${esc(o.l)}</button>`
      ).join('');
      el('#arTfSpecial').innerHTML = `<span class="ar-tfilter-lbl">กลุ่มพิเศษ:</span>` + specOpts.map(o =>
        `<button type="button" class="ar-tpill${state.tSpecial === o.k ? ' active-rose' : ''}" data-tf="tSpecial" data-val="${o.k}">${esc(o.l)}</button>`
      ).join('');
    }

    function renderTable() {
      const q = state.tQuery.trim().toLowerCase();
      const rows = D.CARDS.filter(c => {
        if (state.tGroup !== 'all' && c.group !== state.tGroup) return false;
        if (state.tOrgan !== 'all' && !c.organs.includes(state.tOrgan)) return false;
        if (state.tDrug !== 'all' && c.drugKey !== state.tDrug) return false;
        if (state.tSpecial !== 'all') {
          if (state.tSpecial === 'exam') { if (!isExamCard(c)) return false; }
          else if (!c.specials.includes(state.tSpecial)) return false;
        }
        if (q) {
          const hay = (c.short + ' ' + c.title + ' ' + c.stage + ' ' + c.route + ' ' + c.organ + ' ' + c.sign + ' ' + c.trap + ' ' + c.drug).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      el('#arTableCount').textContent = `${rows.length} / ${D.CARDS.length} ตัว`;
      const blur = state.quizMode ? ' ar-blur' : '';

      el('#arTableBody').innerHTML = rows.map(c => {
        const gm = D.GROUP_META[c.group];
        const isEx = isExamCard(c);
        const badges = [];
        if (c.specials.includes('auto')) badges.push('<span class="ar-tag-sm rose">Autoinfection</span>');
        if (c.specials.includes('brain')) badges.push('<span class="ar-tag-sm violet">เข้าสมอง/ตา</span>');
        if (c.specials.includes('raw')) badges.push('<span class="ar-tag-sm amber">กินดิบ</span>');
        if (c.specials.includes('skin')) badges.push('<span class="ar-tag-sm">ไชผิวหนัง</span>');
        return `
          <tr data-card="${esc(c.id)}">
            <td>
              <div class="ar-td-name">
                <div class="ar-td-ic">${iconSvg(c.icon, 28)}</div>
                <div>
                  <div style="font-weight:700;color:#fff;">${esc(c.short)}</div>
                  <div style="font-size:10.2px;color:${gm.color};">${gm.sym} ${esc(gm.short)}</div>
                  ${isEx ? `<span class="ar-tag-sm amber">${esc(c.exam)}</span>` : ''}
                </div>
              </div>
            </td>
            <td class="${blur}">${esc(c.stage)}</td>
            <td>${esc(c.route)}</td>
            <td class="${blur}"><strong style="color:#5eead4;">${esc(c.organ)}</strong><br>${esc(c.sign)}</td>
            <td class="${blur}">${esc(c.trap)}<div>${badges.join('')}</div></td>
            <td class="${blur}" style="color:#ede9fe;font-weight:600;">${esc(c.drug)}</td>
          </tr>
        `;
      }).join('') || `<tr><td colspan="6" style="text-align:center;padding:24px;color:#94a3b8;">ไม่พบปรสิตที่ตรงกับตัวกรองนี้</td></tr>`;
    }

    function syncLayers() {
      el('#arLayerGi').classList.toggle('hidden-layer', !state.layers.gi);
      el('#arLayerCns').classList.toggle('hidden-layer', !state.layers.cns);
      el('#arLayerBlood').classList.toggle('hidden-layer', !state.layers.blood);
      el('#arLayerSkin').classList.toggle('hidden-layer', !state.layers.skin);
      renderAtlas();
      renderBodyPins();
    }

    function renderAll() {
      renderFilters();
      renderWings();
      syncLayers();
      renderTableFilters();
      renderTable();
    }

    // Event Delegation
    container.addEventListener('click', (e) => {
      const layerBtn = e.target.closest('[data-layer]');
      if (layerBtn) {
        const k = layerBtn.dataset.layer;
        state.layers[k] = !state.layers[k];
        const clsMap = { gi: 'is-on-teal', cns: 'is-on-violet', blood: 'is-on-rose', skin: 'is-on-amber' };
        layerBtn.classList.toggle(clsMap[k], state.layers[k]);
        syncLayers();
        return;
      }
      if (e.target.closest('#arQuizBtn')) {
        state.quizMode = !state.quizMode;
        const btn = el('#arQuizBtn');
        btn.textContent = 'ซ่อนเฉลย: ' + (state.quizMode ? 'เปิด' : 'ปิด');
        btn.classList.toggle('is-on-amber', state.quizMode);
        renderTable();
        return;
      }
      const filtBtn = e.target.closest('[data-filter]');
      if (filtBtn) {
        state.filter = filtBtn.dataset.filter;
        renderFilters();
        renderWings();
        renderBodyPins();
        return;
      }
      const tfBtn = e.target.closest('[data-tf]');
      if (tfBtn) {
        state[tfBtn.dataset.tf] = tfBtn.dataset.val;
        renderTableFilters();
        renderTable();
        return;
      }
      const cardEl = e.target.closest('[data-card]');
      if (cardEl) {
        openCardModal(cardEl.dataset.card);
        return;
      }
      const jumpBtn = e.target.closest('[data-jump]');
      if (jumpBtn) {
        openCardModal(jumpBtn.dataset.jump);
        return;
      }
      if (e.target.closest('#arCloseBtn') || e.target === modalBg || e.target.closest('[data-ar-nav]')) {
        modalBg.classList.remove('open');
        return;
      }
      const rev = e.target.closest('.ar-blur');
      if (rev) {
        rev.classList.toggle('revealed');
      }
    });

    // Hover on chips or on-body pins → instant centered Hover Card
    container.addEventListener('mouseover', (e) => {
      const cardEl = e.target.closest('.ar-chip, .ar-body-badge');
      if (!cardEl) return;
      const id = cardEl.dataset.card;
      if (state.hoveredId === id) return;
      state.hoveredId = id;
      const c = D.CARDS.find(x => x.id === id);
      if (c) {
        el('#arHoverLbl').textContent = `${c.short} — ${c.sub}`;
        showHoverCard(c);
        renderBodyPins();
        container.querySelectorAll('.ar-chip').forEach(ch => ch.classList.toggle('is-hovered', ch.dataset.card === id));
      }
    });

    container.addEventListener('mouseout', (e) => {
      const cardEl = e.target.closest('.ar-chip, .ar-body-badge');
      if (!cardEl) return;
      const rel = e.relatedTarget;
      if (rel && rel.closest && rel.closest('.ar-chip, .ar-body-badge') === cardEl) return;
      state.hoveredId = null;
      el('#arHoverLbl').textContent = 'เลื่อนเมาส์แตะไอคอนเพื่ออ่านทันที · คลิกเพื่อเปิด Pop-up';
      hideHoverCard();
      renderBodyPins();
      container.querySelectorAll('.ar-chip.is-hovered').forEach(ch => ch.classList.remove('is-hovered'));
    });

    el('#arTableSearch').addEventListener('input', (e) => {
      state.tQuery = e.target.value;
      renderTable();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') modalBg.classList.remove('open');
    });

    renderAll();
  }

  window.ARIEL_VIEW = { renderArielPage };
})();
