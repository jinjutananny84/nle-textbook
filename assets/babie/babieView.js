/* =========================================================================
   BABIE_VIEW — Interactive Minimalist TAN Babie & Uterus Map + 3 Grouped Maps
   ========================================================================= */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function renderBabiePage(container, ctx) {
    const D = window.BABIE_DATA;
    if (!D) {
      container.innerHTML = '<p style="padding:24px;text-align:center;">กำลังโหลดข้อมูล Babie…</p>';
      return;
    }

    const state = {
      page: 'atlas', // 'atlas' | 'pregnant'
      view: 'repro',
      layers: { germ: true, anat: true, hormone: true, vessel: true },
      filter: 'all',
      pregFilter: 'all',
      pregSymptom: 'preterm',
      pregDiseaseFilter: 'all',
      quizIdx: 0,
      quizScore: 0,
      quizPicked: null,
      quizMode: false,
      hoveredId: null,
      germSelected: 'all',
      weekSelected: 'all',
      dsdSelected: 'all',
      quickTab: 'discharge'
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

    const isExamCard = (c) => !!c.exam && c.exam !== 'kt-repro' && c.exam !== 'kt-embryo';
    const iconSvg = (key, size) => `<svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">${D.ICON_INNER[key] || (D.PREG_ICONS && D.PREG_ICONS[key]) || D.ICON_INNER.germ3}</svg>`;
    const allCards = () => (D.CARDS || []).concat(D.PREG_CARDS || []);

    container.innerHTML = `
      <div class="bb-wrap">
        <div class="bb-shell">
          <!-- Page Switcher: Main Atlas vs Pregnant BABII (Pregnancy Drugs & Diseases) -->
          <div class="bb-page-switch" role="tablist">
            <button type="button" class="bb-page-tab active" data-bb-page="atlas">
              <span>แผนที่โรค &amp; ตัวอ่อน (34 โรค · Repro &amp; Embryo)</span>
            </button>
            <button type="button" class="bb-page-tab" data-bb-page="pregnant">
              <span>น้อง BABII ท้อง · ยาคนท้อง &amp; โรคตอนคลอด (24 การ์ด + ตัวช่วยจ่ายยา + Quiz)</span>
            </button>
          </div>

          <div class="bb-topbar">
            <div class="bb-brand">
              <div class="bb-emblem" style="background:linear-gradient(135deg, rgba(163,217,156,0.32), rgba(244,114,182,0.24));border-color:rgba(163,217,156,0.65);">
                <svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true">
                  <!-- Mini BABII Emblem -->
                  <circle cx="20" cy="21" r="15.5" fill="#9cd698" stroke="#dcfce7" stroke-width="1.3"/>
                  <path d="M9,14 l1.2,2.5 2.5,1.2 -2.5,1.2 -1.2,2.5 -1.2,-2.5 -2.5,-1.2 2.5,-1.2 Z" fill="#fb923c" opacity="0.9"/>
                  <circle cx="31.5" cy="13.5" r="2" fill="#f472b6"/>
                  <ellipse cx="20" cy="21.5" rx="11.2" ry="10.8" fill="#fde7e9"/>
                  <!-- Curly hair + yellow lightning clip -->
                  <path d="M19.5,11 C18,14 21,17.5 23,16.5 C24.5,15.8 23.8,13.8 22.3,14.5 C21,15.2 21.8,18.2 24.5,17.6" fill="none" stroke="#1e293b" stroke-width="1.5" stroke-linecap="round"/>
                  <polygon points="18.2,11.2 20.5,11.2 19.3,13.1 21,13.1 17.5,15.8 18.6,13.6 17.2,13.6" fill="#fde047" stroke="#eab308" stroke-width="0.4"/>
                  <!-- Eyes + lashes -->
                  <line x1="14.2" y1="19.5" x2="13.2" y2="18.2" stroke="#1e293b" stroke-width="0.9" stroke-linecap="round"/>
                  <line x1="15.6" y1="19.1" x2="15.6" y2="17.6" stroke="#1e293b" stroke-width="0.9" stroke-linecap="round"/>
                  <line x1="25.8" y1="19.5" x2="26.8" y2="18.2" stroke="#1e293b" stroke-width="0.9" stroke-linecap="round"/>
                  <line x1="24.4" y1="19.1" x2="24.4" y2="17.6" stroke="#1e293b" stroke-width="0.9" stroke-linecap="round"/>
                  <circle cx="15.2" cy="21.6" r="2.1" fill="#1e293b"/><circle cx="14.6" cy="20.9" r="0.7" fill="#fff"/>
                  <circle cx="24.8" cy="21.6" r="2.1" fill="#1e293b"/><circle cx="24.2" cy="20.9" r="0.7" fill="#fff"/>
                  <!-- Rosy cheeks + heart nose + smile -->
                  <circle cx="12.2" cy="24.5" r="2.5" fill="#f9a8d4" opacity="0.85"/>
                  <circle cx="27.8" cy="24.5" r="2.5" fill="#f9a8d4" opacity="0.85"/>
                  <path d="M20,23.9 C19.3,23.2 18.5,23.6 18.8,24.3 C19.1,24.8 20,25.3 20,25.3 C20,25.3 20.9,24.8 21.2,24.3 C21.5,23.6 20.7,23.2 20,23.9 Z" fill="#f472b6"/>
                  <path d="M18.2,26.2 Q20,28.2 21.8,26.2" fill="none" stroke="#1e293b" stroke-width="1.3" stroke-linecap="round"/>
                </svg>
              </div>
              <div>
                <div class="bb-title-row">
                  <h1 class="bb-title">BABIE</h1>
                  <span class="bb-badge">Reproductive &amp; Embryology · 34 โรคภาพจำ + 4 เลเยอร์ + 3 แผนภาพรวม</span>
                </div>
                <p class="bb-sub">อ้างอิงเนื้อหาจริง kt-embryo (15 กล่อง) + kt-repro (23 กล่อง) · เลื่อนเมาส์แตะไอคอนเพื่ออ่านทันที หรือคลิกเปิด Pop-up เต็ม</p>
              </div>
            </div>

            <div class="bb-controls">
              <div class="bb-seg bb-atlas-only">
                <button type="button" class="bb-btn is-on-teal" data-view="repro">สืบพันธุ์ &amp; OB-GYN</button>
                <button type="button" class="bb-btn" data-view="embryo">คัพภวิทยา &amp; ตัวอ่อน</button>
              </div>
              <button type="button" class="bb-btn is-on-teal bb-atlas-only" data-layer="germ">1.Germ/ตัวอ่อน</button>
              <button type="button" class="bb-btn is-on-rose bb-atlas-only" data-layer="anat">2.กายวิภาค/เต้านม</button>
              <button type="button" class="bb-btn is-on-amber bb-atlas-only" data-layer="hormone">3.ฮอร์โมน/รก</button>
              <button type="button" class="bb-btn is-on-red bb-atlas-only" data-layer="vessel">4.หลอดเลือด/LN</button>
              <button type="button" class="bb-btn" id="bbQuizBtn">ซ่อนเฉลย: ปิด</button>
            </div>
          </div>

          <div id="bbAtlasPage">
          <div class="bb-filters">
            <div class="bb-filter-pills" id="bbFilterBar"></div>
            <div style="font-size:11px;color:#94a3b8;">กรอบสีทอง = ออกข้อสอบ MDCU / NLE แล้ว</div>
          </div>

          <div class="bb-grid">
            <!-- Left Wing -->
            <div>
              <div class="bb-wing-head left"><span>♥ Embryo &amp; Neural Crest · ◆ DSD &amp; Anatomy</span><span id="bbLeftCount"></span></div>
              <div class="bb-wing-grid" id="bbLeftWing"></div>
            </div>

            <!-- Center TAN Babie & Uterus Stage -->
            <div class="bb-stage">
              <div class="bb-stage-top">
                <span class="bb-view-tag" id="bbViewTag">REPRO &amp; OB-GYN · มุมระบบสืบพันธุ์ &amp; การตั้งครรภ์</span>
                <span class="bb-hover-lbl" id="bbHoverLbl">เลื่อนเมาส์แตะไอคอนเพื่ออ่านทันที · คลิกเพื่อเปิด Pop-up</span>
              </div>

              <svg class="bb-svg" viewBox="0 0 460 630" id="bbMainSvg">
                <defs>
                  <filter id="bbGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="3.4" result="blur"/>
                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                  </filter>
                  <filter id="bbSoftAura" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="18" result="blur"/>
                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                  </filter>
                  <filter id="bbGoldGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="2.5" result="blur"/>
                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                  </filter>
                  <linearGradient id="bbSuitGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#b7e4a8"/>
                    <stop offset="55%" stop-color="#9ad498"/>
                    <stop offset="100%" stop-color="#76b97c"/>
                  </linearGradient>
                  <linearGradient id="bbSuitShade" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#a8de9e" stop-opacity="0.96"/>
                    <stop offset="100%" stop-color="#6eae77" stop-opacity="0.96"/>
                  </linearGradient>
                  <linearGradient id="bbFaceGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#fff0f3"/>
                    <stop offset="100%" stop-color="#fce0e6"/>
                  </linearGradient>
                  <radialGradient id="bbSacGrad" cx="50%" cy="45%" r="55%">
                    <stop offset="0%" stop-color="#a7f3d0" stop-opacity="0.2"/>
                    <stop offset="68%" stop-color="#38bdf8" stop-opacity="0.09"/>
                    <stop offset="100%" stop-color="#1e1b4b" stop-opacity="0.28"/>
                  </radialGradient>
                </defs>

                <!-- Twinkling Monument Valley Stars -->
                <g aria-hidden="true">
                  <path class="bb-star" d="M56,64 l2.2,5.5 5.5,2.2 -5.5,2.2 -2.2,5.5 -2.2,-5.5 -5.5,-2.2 5.5,-2.2 Z" fill="#fde047"/>
                  <path class="bb-star" d="M404,78 l2,5 5,2 -5,2 -2,5 -2,-5 -5,-2 5,-2 Z" fill="#86efac" style="animation-delay:1.1s"/>
                  <path class="bb-star" d="M42,286 l1.8,4.2 4.2,1.8 -4.2,1.8 -1.8,4.2 -1.8,-4.2 -4.2,-1.8 4.2,-1.8 Z" fill="#f472b6" style="animation-delay:2.0s"/>
                  <path class="bb-star" d="M418,332 l1.8,4.2 4.2,1.8 -4.2,1.8 -1.8,4.2 -1.8,-4.2 -4.2,-1.8 4.2,-1.8 Z" fill="#a78bfa" style="animation-delay:0.8s"/>
                  <path class="bb-star" d="M68,512 l1.6,3.8 3.8,1.6 -3.8,1.6 -1.6,3.8 -1.6,-3.8 -3.8,-1.6 3.8,-1.6 Z" fill="#38bdf8" style="animation-delay:1.6s"/>
                </g>

                <!-- Isometric Diamond Pedestal (Monument Valley / TAN Stage) -->
                <g transform="translate(0, -2)">
                  <ellipse cx="230" cy="598" rx="98" ry="11" fill="#020617" opacity="0.58"/>
                  <polygon points="230,556 308,582 230,608 152,582" fill="#86efac" opacity="0.9"/>
                  <polygon points="230,563 290,582 230,601 170,582" fill="#17254a"/>
                  <polygon points="152,582 230,608 230,614 152,588" fill="#4ade80" opacity="0.82"/>
                  <polygon points="308,582 230,608 230,614 308,588" fill="#15803d" opacity="0.82"/>
                </g>

                <!-- Soft Luminous Aura Behind BABII -->
                <ellipse cx="230" cy="306" rx="128" ry="165" fill="#86efac" opacity="0.14" filter="url(#bbSoftAura)"/>
                <ellipse cx="230" cy="240" rx="104" ry="126" fill="#f472b6" opacity="0.12" filter="url(#bbSoftAura)"/>

                <!-- FLOATING BABII CENTERPIECE -->
                <g class="bb-float">
                  <!-- LAYER 1 (BASE CHARACTER): BABII EMBRYO (View 1) / FULL-BODY BABII + UTERUS X-RAY (View 2) -->
                  <g id="bbLayerGerm" class="bb-layer">
                    <!-- ================= VIEW 1: BABII EMBRYO (ตัวอ่อนเบบี๋ในถุงน้ำคร่ำ) ================= -->
                    <g class="bb-emb">
                      <!-- Glowing Translucent Amniotic Sac -->
                      <circle cx="230" cy="286" r="142" fill="url(#bbSacGrad)" stroke="#86efac" stroke-width="2.2" stroke-dasharray="6 4" stroke-opacity="0.72"/>
                      <!-- Week 1-2 Blastocyst mini-emblem -->
                      <g transform="translate(132, 166)">
                        <circle cx="0" cy="0" r="17" fill="#0f172a" stroke="#f9a8d4" stroke-width="1.8"/>
                        <circle cx="-4" cy="-4" r="4.8" fill="#38bdf8" opacity="0.85"/>
                        <circle cx="5" cy="-3" r="4.4" fill="#fb7185" opacity="0.85"/>
                        <circle cx="0" cy="4.5" r="4.8" fill="#fcd34d" opacity="0.85"/>
                        <text x="0" y="28" text-anchor="middle" font-size="8" fill="#fbcfe8" font-weight="700">Wk 1–2</text>
                      </g>

                      <!-- Curled BABII Embryo Body (Green Hooded Swaddle Onesie) -->
                      <g filter="url(#bbGlow)">
                        <!-- Curled fetal green onesie pod -->
                        <path d="M192,226 C158,256 154,324 184,372 C206,406 254,412 280,382 C304,354 302,286 274,238 C262,218 214,210 192,226 Z"
                              fill="url(#bbSuitGrad)" stroke="#dcfce7" stroke-width="2"/>
                        <!-- Cute curled cream mittens & tiny tucked feet -->
                        <ellipse cx="186" cy="276" rx="18" ry="13" fill="url(#bbFaceGrad)" stroke="#dcfce7" stroke-width="1.4"/>
                        <ellipse cx="222" cy="382" rx="19" ry="13" fill="url(#bbFaceGrad)" stroke="#dcfce7" stroke-width="1.4"/>
                        <!-- Stickers on embryo swaddle -->
                        <path d="M180,324 c-3,-4 -9,-2 -8,3 c1,4 8,8 8,8 c0,0 7,-4 8,-8 c1,-5 -5,-7 -8,-3 Z" fill="#f472b6" opacity="0.9"/>
                        <path d="M276,342 l2,4.5 4.5,2 -4.5,2 -2,4.5 -2,-4.5 -4.5,-2 4.5,-2 Z" fill="#fb923c"/>
                        <polygon points="196,348 202,348 199,354 204,354 195,363 198,356 194,356" fill="#fde047"/>

                        <!-- BABII Round Pastel-Green Hooded Head -->
                        <circle cx="230" cy="158" r="76" fill="url(#bbSuitGrad)" stroke="#dcfce7" stroke-width="2.2"/>
                        <!-- Hood Stickers (white star, orange star, pink & blue hearts, yellow bolt) -->
                        <path d="M214,91 l2.2,4.8 4.8,2.2 -4.8,2.2 -2.2,4.8 -2.2,-4.8 -4.8,-2.2 4.8,-2.2 Z" fill="#ffffff" opacity="0.92"/>
                        <path d="M280,104 l2.4,5 5,2.4 -5,2.4 -2.4,5 -2.4,-5 -5,-2.4 5,-2.4 Z" fill="#fb923c"/>
                        <path d="M170,118 c-3,-3.5 -8.5,-1.5 -7.5,3 c0.8,3.8 7.5,7.5 7.5,7.5 c0,0 6.7,-3.7 7.5,-7.5 c1,-4.5 -4.5,-6.5 -7.5,-3 Z" fill="#f472b6"/>
                        <path d="M294,166 c-2.8,-3.2 -8,-1.2 -7,2.8 c0.8,3.4 7,6.8 7,6.8 c0,0 6.2,-3.4 7,-6.8 c1,-4 -4.2,-6 -7,-2.8 Z" fill="#60a5fa"/>
                        <path d="M168,184 c-2.6,-3 -7.2,-1.2 -6.4,2.6 c0.8,3.2 6.4,6.4 6.4,6.4 c0,0 5.6,-3.2 6.4,-6.4 c0.8,-3.8 -3.8,-5.6 -6.4,-2.6 Z" fill="#60a5fa"/>
                        <path d="M254,220 l2,4.2 4.2,2 -4.2,2 -2,4.2 -2,-4.2 -4.2,-2 4.2,-2 Z" fill="#ffffff" opacity="0.9"/>

                        <!-- Peach-Cream Round Face -->
                        <ellipse cx="230" cy="162" rx="55" ry="52" fill="url(#bbFaceGrad)" stroke="#ffffff" stroke-width="1.6"/>
                        <!-- Iconic Curly Spiral Hair Strand + Yellow Lightning Hairclip -->
                        <path d="M228,110 C221,126 234,142 246,136 C255,131 250,120 241,124 C233,128 238,144 256,140"
                              fill="none" stroke="#1e293b" stroke-width="5.2" stroke-linecap="round"/>
                        <polygon points="222,112 236,112 228,123 238,123 217,138 224,125 215,125"
                                 fill="#fde047" stroke="#eab308" stroke-width="1.2" stroke-linejoin="round"/>
                        <!-- Big Glossy Eyes + 3 Eyelashes each -->
                        <g stroke="#1e293b" stroke-width="2" stroke-linecap="round">
                          <line x1="196" y1="154" x2="190" y2="144"/>
                          <line x1="202" y1="151" x2="201" y2="140"/>
                          <line x1="208" y1="153" x2="211" y2="143"/>
                          <line x1="252" y1="153" x2="249" y2="143"/>
                          <line x1="258" y1="151" x2="259" y2="140"/>
                          <line x1="264" y1="154" x2="270" y2="144"/>
                        </g>
                        <circle cx="202" cy="163" r="9.5" fill="#1e293b"/>
                        <circle cx="199" cy="159.5" r="3" fill="#ffffff"/>
                        <circle cx="205" cy="166" r="1.4" fill="#ffffff"/>
                        <circle cx="258" cy="163" r="9.5" fill="#1e293b"/>
                        <circle cx="255" cy="159.5" r="3" fill="#ffffff"/>
                        <circle cx="261" cy="166" r="1.4" fill="#ffffff"/>
                        <!-- Rosy Pink Cheeks + Pink Heart Nose + U Smile -->
                        <circle cx="187" cy="179" r="12.5" fill="#f9a8d4" opacity="0.82"/>
                        <circle cx="273" cy="179" r="12.5" fill="#f9a8d4" opacity="0.82"/>
                        <path d="M230,173 C227,169.5 222.5,171.5 223.8,175 C225,177.8 230,180.5 230,180.5 C230,180.5 235,177.8 236.2,175 C237.5,171.5 233,169.5 230,173 Z" fill="#f472b6"/>
                        <path d="M222,185 Q230,195 238,185" fill="none" stroke="#1e293b" stroke-width="3.6" stroke-linecap="round"/>
                      </g>

                      <!-- X-Ray 3 Color-Coded Germ Layer Ribbons inside BABII Embryo Tummy -->
                      <g opacity="0.92">
                        <path d="M254,250 C278,280 280,336 256,368" fill="none" stroke="#38bdf8" stroke-width="8.5" stroke-linecap="round"/>
                        <path d="M234,256 C252,286 254,334 234,364" fill="none" stroke="#fb7185" stroke-width="8.5" stroke-linecap="round"/>
                        <path d="M214,264 C228,290 230,332 214,358" fill="none" stroke="#fcd34d" stroke-width="8.5" stroke-linecap="round"/>
                        <!-- Neural Crest Gold Traveler Dots -->
                        <g fill="#fde047" filter="url(#bbGoldGlow)">
                          <circle cx="268" cy="264" r="3.4"/><circle cx="276" cy="288" r="3.4"/>
                          <circle cx="278" cy="314" r="3.4"/><circle cx="272" cy="340" r="3.4"/>
                          <circle cx="262" cy="362" r="3.4"/>
                        </g>
                        <!-- Diaphragm line -->
                        <path d="M196,314 Q236,304 276,314" fill="none" stroke="#ccfbf1" stroke-width="2.2" stroke-dasharray="4 2"/>
                        <rect x="200" y="294" width="76" height="15" rx="7" fill="#0b1122" fill-opacity="0.72"/>
                        <text x="238" y="304.5" text-anchor="middle" font-size="7.8" fill="#ccfbf1" font-weight="800">3 GERM LAYERS</text>
                      </g>

                      <!-- Cute Floating BABII Milk Bottle (Yolk Sac / Nutrition) -->
                      <g transform="translate(136, 260) rotate(-14)">
                        <rect x="-9" y="-4" width="18" height="24" rx="5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.4"/>
                        <rect x="-10" y="-9" width="20" height="6" rx="2" fill="#86efac" stroke="#22c55e" stroke-width="1"/>
                        <path d="M-4,-9 L-2,-17 C-1,-19 1,-19 2,-17 L4,-9 Z" fill="#fef08a"/>
                        <circle cx="0" cy="8" r="4.5" fill="none" stroke="#4ade80" stroke-width="1.6"/>
                      </g>
                    </g>

                    <!-- ================= VIEW 2: FULL-BODY BABII (ตัวโตเต็มตัว + X-Ray ระบบสืบพันธุ์) ================= -->
                    <g class="bb-rep" style="display:none">
                      <g filter="url(#bbGlow)">
                        <!-- Chubby Cream-Pink Arms & Hands -->
                        <path d="M168,264 C138,278 134,316 154,328 C168,336 184,322 188,302 Z" fill="url(#bbSuitGrad)" stroke="#dcfce7" stroke-width="1.8"/>
                        <ellipse cx="148" cy="314" rx="17" ry="14" fill="url(#bbFaceGrad)" stroke="#dcfce7" stroke-width="1.5"/>
                        <path d="M292,264 C322,278 326,316 306,328 C292,336 276,322 272,302 Z" fill="url(#bbSuitGrad)" stroke="#dcfce7" stroke-width="1.8"/>
                        <ellipse cx="312" cy="314" rx="17" ry="14" fill="url(#bbFaceGrad)" stroke="#dcfce7" stroke-width="1.5"/>

                        <!-- Full-Body Pastel-Green Onesie Torso & Short Legs -->
                        <path d="M166,246 L294,246 C312,292 316,386 302,468 C298,492 276,500 250,498 L242,466 L218,466 L210,498 C184,500 162,492 158,468 C144,386 148,292 166,246 Z"
                              fill="url(#bbSuitShade)" stroke="#dcfce7" stroke-width="2.2" stroke-linejoin="round"/>
                        <!-- Front Onesie Seam + 3 Cute Buttons -->
                        <line x1="230" y1="250" x2="230" y2="462" stroke="#529e60" stroke-width="2" stroke-opacity="0.45"/>
                        <circle cx="230" cy="274" r="3.4" fill="#dcfce7" opacity="0.7"/>
                        <circle cx="230" cy="306" r="3.4" fill="#dcfce7" opacity="0.7"/>
                        <circle cx="230" cy="338" r="3.4" fill="#dcfce7" opacity="0.7"/>

                        <!-- Round Cream-Pink Feet standing on Pedestal -->
                        <ellipse cx="188" cy="512" rx="28" ry="16" fill="url(#bbFaceGrad)" stroke="#dcfce7" stroke-width="1.8"/>
                        <ellipse cx="272" cy="512" rx="28" ry="16" fill="url(#bbFaceGrad)" stroke="#dcfce7" stroke-width="1.8"/>

                        <!-- Colorful Stickers on Onesie -->
                        <path d="M276,396 c-3.5,-4.5 -10,-2 -9,3.5 c1,4.5 9,9 9,9 c0,0 8,-4.5 9,-9 c1,-5.5 -5.5,-8 -9,-3.5 Z" fill="#f472b6"/>
                        <path d="M174,356 l2.4,5 5,2.4 -5,2.4 -2.4,5 -2.4,-5 -5,-2.4 5,-2.4 Z" fill="#fb923c"/>
                        <path d="M176,438 c-3,-3.8 -8.5,-1.5 -7.5,3 c0.8,3.8 7.5,7.5 7.5,7.5 c0,0 6.7,-3.7 7.5,-7.5 c1,-4.5 -4.5,-6.8 -7.5,-3 Z" fill="#60a5fa"/>
                        <polygon points="282,282 290,282 285,290 292,290 279,302 284,292 278,292" fill="#fde047"/>

                        <!-- Signature Crossbody Strap + Tiny Green-Capped Milk Bottle -->
                        <line x1="274" y1="252" x2="152" y2="394" stroke="#86efac" stroke-width="5.5" stroke-linecap="round" opacity="0.88"/>
                        <g transform="translate(148, 404) rotate(12)">
                          <rect x="-8" y="-4" width="16" height="22" rx="4.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.4"/>
                          <rect x="-9" y="-9" width="18" height="5.5" rx="2" fill="#4ade80" stroke="#16a34a" stroke-width="1"/>
                          <path d="M-3.5,-9 L-1.5,-16 C-0.5,-17.5 0.5,-17.5 1.5,-16 L3.5,-9 Z" fill="#fef08a"/>
                          <circle cx="0" cy="7" r="4" fill="none" stroke="#22c55e" stroke-width="1.5"/>
                        </g>

                        <!-- BABII Full-Body Round Hooded Head -->
                        <circle cx="230" cy="148" r="76" fill="url(#bbSuitGrad)" stroke="#dcfce7" stroke-width="2.2"/>
                        <!-- Hood Stickers -->
                        <path d="M214,81 l2.2,4.8 4.8,2.2 -4.8,2.2 -2.2,4.8 -2.2,-4.8 -4.8,-2.2 4.8,-2.2 Z" fill="#ffffff" opacity="0.92"/>
                        <path d="M280,94 l2.4,5 5,2.4 -5,2.4 -2.4,5 -2.4,-5 -5,-2.4 5,-2.4 Z" fill="#fb923c"/>
                        <path d="M170,108 c-3,-3.5 -8.5,-1.5 -7.5,3 c0.8,3.8 7.5,7.5 7.5,7.5 c0,0 6.7,-3.7 7.5,-7.5 c1,-4.5 -4.5,-6.5 -7.5,-3 Z" fill="#f472b6"/>
                        <path d="M294,156 c-2.8,-3.2 -8,-1.2 -7,2.8 c0.8,3.4 7,6.8 7,6.8 c0,0 6.2,-3.4 7,-6.8 c1,-4 -4.2,-6 -7,-2.8 Z" fill="#60a5fa"/>
                        <path d="M168,174 c-2.6,-3 -7.2,-1.2 -6.4,2.6 c0.8,3.2 6.4,6.4 6.4,6.4 c0,0 5.6,-3.2 6.4,-6.4 c0.8,-3.8 -3.8,-5.6 -6.4,-2.6 Z" fill="#60a5fa"/>
                        <!-- Peach-Cream Round Face -->
                        <ellipse cx="230" cy="152" rx="55" ry="52" fill="url(#bbFaceGrad)" stroke="#ffffff" stroke-width="1.6"/>
                        <!-- Curly Hair + Yellow Lightning Clip -->
                        <path d="M228,100 C221,116 234,132 246,126 C255,121 250,110 241,114 C233,118 238,134 256,130"
                              fill="none" stroke="#1e293b" stroke-width="5.2" stroke-linecap="round"/>
                        <polygon points="222,102 236,102 228,113 238,113 217,128 224,115 215,115"
                                 fill="#fde047" stroke="#eab308" stroke-width="1.2" stroke-linejoin="round"/>
                        <!-- Big Glossy Eyes + 3 Eyelashes -->
                        <g stroke="#1e293b" stroke-width="2" stroke-linecap="round">
                          <line x1="196" y1="144" x2="190" y2="134"/>
                          <line x1="202" y1="141" x2="201" y2="130"/>
                          <line x1="208" y1="143" x2="211" y2="133"/>
                          <line x1="252" y1="143" x2="249" y2="133"/>
                          <line x1="258" y1="141" x2="259" y2="130"/>
                          <line x1="264" y1="144" x2="270" y2="134"/>
                        </g>
                        <circle cx="202" cy="153" r="9.5" fill="#1e293b"/>
                        <circle cx="199" cy="149.5" r="3" fill="#ffffff"/>
                        <circle cx="205" cy="156" r="1.4" fill="#ffffff"/>
                        <circle cx="258" cy="153" r="9.5" fill="#1e293b"/>
                        <circle cx="255" cy="149.5" r="3" fill="#ffffff"/>
                        <circle cx="261" cy="156" r="1.4" fill="#ffffff"/>
                        <!-- Cheeks + Heart Nose + Smile -->
                        <circle cx="187" cy="169" r="12.5" fill="#f9a8d4" opacity="0.82"/>
                        <circle cx="273" cy="169" r="12.5" fill="#f9a8d4" opacity="0.82"/>
                        <path d="M230,163 C227,159.5 222.5,161.5 223.8,165 C225,167.8 230,170.5 230,170.5 C230,170.5 235,167.8 236.2,165 C237.5,161.5 233,159.5 230,163 Z" fill="#f472b6"/>
                        <path d="M222,175 Q230,185 238,175" fill="none" stroke="#1e293b" stroke-width="3.6" stroke-linecap="round"/>
                      </g>

                      <!-- Glowing Translucent X-Ray Uterus + Tubes + Ovaries inside BABII's Pelvis (Large & Crystal Clear) -->
                      <g opacity="0.98">
                        <rect x="150" y="282" width="160" height="176" rx="40" fill="#070d1f" fill-opacity="0.76" stroke="#5eead4" stroke-width="1.6" stroke-dasharray="4 3"/>
                        <!-- Fallopian Tubes (Isthmus -> Ampulla -> Fimbriae) -->
                        <path d="M202,334 C180,316 164,322 162,344 C161,352 166,358 172,356" fill="none" stroke="#f9a8d4" stroke-width="8.5" stroke-linecap="round"/>
                        <path d="M258,334 C280,316 296,322 298,344 C299,352 294,358 288,356" fill="none" stroke="#f9a8d4" stroke-width="8.5" stroke-linecap="round"/>
                        <!-- Glowing Pearl Ovaries -->
                        <ellipse cx="174" cy="364" rx="13" ry="9" fill="#fce7f3" stroke="#5eead4" stroke-width="2"/>
                        <ellipse cx="286" cy="364" rx="13" ry="9" fill="#fce7f3" stroke="#5eead4" stroke-width="2"/>
                        <text x="174" y="384" text-anchor="middle" font-size="8" fill="#fbcfe8" font-weight="800">Ovary</text>
                        <text x="286" y="384" text-anchor="middle" font-size="8" fill="#fbcfe8" font-weight="800">Ovary</text>
                        <!-- Uterus & Cervix & Vagina -->
                        <path d="M218,414 L215,384 C204,370 194,350 198,328 C201,310 259,310 262,328 C266,350 256,370 245,384 L242,414 Z"
                              fill="#fb7185" fill-opacity="0.72" stroke="#ffe4e6" stroke-width="2.2"/>
                        <rect x="217" y="414" width="26" height="34" rx="6" fill="#1e293b" stroke="#f9a8d4" stroke-width="1.8"/>
                        <line x1="217" y1="426" x2="243" y2="426" stroke="#5eead4" stroke-width="1.4" stroke-dasharray="3 2"/>
                        <!-- Tiny BABII Fetus glowing inside Uterus -->
                        <circle cx="230" cy="342" r="9" fill="#fde7e9" stroke="#ffffff" stroke-width="1"/>
                        <circle cx="227" cy="341" r="1.4" fill="#1e293b"/><circle cx="233" cy="341" r="1.4" fill="#1e293b"/>
                        <circle cx="230" cy="360" r="10.5" fill="#86efac" stroke="#dcfce7" stroke-width="1"/>
                        <text x="230" y="405" text-anchor="middle" font-size="8.2" fill="#fff" font-weight="800">Cervix</text>
                        <text x="230" y="442" text-anchor="middle" font-size="7.8" fill="#fbcfe8" font-weight="800">Vagina</text>
                      </g>
                    </g>
                  </g>

                  <!-- LAYER 2: ANATOMY · DUCTS · BREAST · PERINEUM & TESTIS -->
                  <g id="bbLayerAnat" class="bb-layer">
                    <!-- EMBRYO VIEW: Müllerian (Pink) vs Wolffian (Blue) Ducts -->
                    <g class="bb-emb">
                      <path d="M188,434 C194,458 214,474 226,486" fill="none" stroke="#f472b6" stroke-width="4" stroke-linecap="round"/>
                      <path d="M272,434 C266,458 246,474 234,486" fill="none" stroke="#f472b6" stroke-width="4" stroke-linecap="round"/>
                      <path d="M174,438 C182,464 202,482 216,496" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-dasharray="4 2" stroke-linecap="round"/>
                      <path d="M286,438 C278,464 258,482 244,496" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-dasharray="4 2" stroke-linecap="round"/>
                      <text x="148" y="468" font-size="8.5" fill="#f9a8d4" font-weight="700">Müllerian</text>
                      <text x="278" y="468" font-size="8.5" fill="#7dd3fc" font-weight="700">Wolffian</text>
                    </g>

                    <!-- REPRO VIEW: Support Ligaments + Breast Badge + Male Testis Badge -->
                    <g class="bb-rep" style="display:none">
                      <line x1="184" y1="392" x2="218" y2="392" stroke="#5eead4" stroke-width="2.8" stroke-linecap="round"/>
                      <line x1="242" y1="392" x2="276" y2="392" stroke="#5eead4" stroke-width="2.8" stroke-linecap="round"/>
                      <path d="M188,424 Q230,444 272,424" fill="none" stroke="#2dd4bf" stroke-width="2.6" stroke-dasharray="4 3" stroke-linecap="round"/>

                      <!-- Minimalist Breast Badge (Upper Left of BABII) -->
                      <g transform="translate(122, 234)">
                        <circle cx="0" cy="0" r="20" fill="#0f172a" fill-opacity="0.88" stroke="#f472b6" stroke-width="1.8"/>
                        <path d="M-9,-7 C-11,5 -4,11 4,11 C11,11 13,4 9,-3 C5,-9 -2,-9 -9,-7 Z" fill="#f472b6" fill-opacity="0.38" stroke="#fbcfe8" stroke-width="1.5"/>
                        <circle cx="9" cy="3" r="2" fill="#fb7185"/>
                        <text x="0" y="30" text-anchor="middle" font-size="7.8" fill="#fbcfe8" font-weight="700">Breast</text>
                      </g>

                      <!-- Minimalist Male Testis / Cord Badge (Lower Right of BABII) -->
                      <g transform="translate(332, 444)">
                        <circle cx="0" cy="0" r="21" fill="#0f172a" fill-opacity="0.88" stroke="#38bdf8" stroke-width="1.8"/>
                        <line x1="0" y1="-14" x2="0" y2="-2" stroke="#fde047" stroke-width="2.4"/>
                        <ellipse cx="0" cy="6" rx="8" ry="10" fill="#38bdf8" fill-opacity="0.38" stroke="#bae6fd" stroke-width="1.6"/>
                        <text x="0" y="31" text-anchor="middle" font-size="7.8" fill="#bae6fd" font-weight="700">Testis</text>
                      </g>
                    </g>
                  </g>

                  <!-- LAYER 3: HORMONES · HPG AXIS · PREGNANCY & PLACENTA -->
                  <g id="bbLayerHormone" class="bb-layer" filter="url(#bbGoldGlow)">
                    <!-- EMBRYO VIEW: Syncytiotrophoblast Halo + hCG -->
                    <g class="bb-emb">
                      <path d="M300,158 C342,182 362,230 358,284" fill="none" stroke="#fde047" stroke-width="4" stroke-dasharray="4 3" stroke-linecap="round"/>
                      <circle cx="332" cy="184" r="14" fill="#f59e0b" fill-opacity="0.3" stroke="#fde047" stroke-width="1.8"/>
                      <text x="332" y="187" text-anchor="middle" font-size="8.5" fill="#fef08a" font-weight="900">hCG</text>
                      <text x="336" y="210" text-anchor="middle" font-size="7.5" fill="#fde68a" font-weight="700">Syncytio → P₄</text>
                    </g>

                    <!-- REPRO VIEW: HPG Axis Wave above BABII Head + Placenta Glow -->
                    <g class="bb-rep" style="display:none">
                      <path d="M180,54 L212,54 L224,38 L236,54 L280,54" fill="none" stroke="#fde047" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
                      <text x="230" y="66" text-anchor="middle" font-size="8.2" fill="#fef08a" font-weight="800">HPG · LH Surge</text>
                      <path d="M218,332 Q230,342 242,332" fill="none" stroke="#fde047" stroke-width="4.5" stroke-linecap="round"/>
                      <circle cx="274" cy="354" r="4.5" fill="#fde047" opacity="0.88"/>
                    </g>
                  </g>

                  <!-- LAYER 4: VESSELS & PELVIC LYMPH NODES -->
                  <g id="bbLayerVessel" class="bb-layer">
                    <!-- EMBRYO VIEW: Umbilical Cord + Aortic Arches -->
                    <g class="bb-emb">
                      <path d="M168,368 C142,344 144,304 176,294" fill="none" stroke="#ef4444" stroke-width="5" stroke-linecap="round" opacity="0.82"/>
                      <path d="M168,376 C134,352 136,296 176,284" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" stroke-dasharray="5 3" opacity="0.85"/>
                      <text x="128" y="330" font-size="8.2" fill="#93c5fd" font-weight="700">Umbilical</text>
                      <path d="M214,234 Q230,220 246,234 M216,243 Q230,231 244,243" fill="none" stroke="#fda4af" stroke-width="2.4" stroke-linecap="round" opacity="0.88"/>
                      <text x="282" y="238" font-size="8.2" fill="#fda4af" font-weight="700">Arch 3·4·6</text>
                    </g>

                    <!-- REPRO VIEW: Uterine a. / Ureter + Para-aortic & Inguinal LN -->
                    <g class="bb-rep" style="display:none">
                      <path d="M202,296 L202,394" fill="none" stroke="#fcd34d" stroke-width="2.2" stroke-dasharray="3 2.5" opacity="0.85"/>
                      <path d="M258,296 L258,394" fill="none" stroke="#fcd34d" stroke-width="2.2" stroke-dasharray="3 2.5" opacity="0.85"/>
                      <path d="M180,382 C196,376 208,372 216,368" fill="none" stroke="#ef4444" stroke-width="3.2" stroke-linecap="round"/>
                      <path d="M280,382 C264,376 252,372 244,368" fill="none" stroke="#ef4444" stroke-width="3.2" stroke-linecap="round"/>
                      <g fill="#4ade80" stroke="#bbf7d0" stroke-width="1.1">
                        <circle cx="222" cy="284" r="3.6"/><circle cx="238" cy="284" r="3.6"/><circle cx="230" cy="277" r="3.6"/>
                        <circle cx="192" cy="456" r="3.6"/><circle cx="268" cy="456" r="3.6"/>
                      </g>
                      <text x="230" y="270" text-anchor="middle" font-size="7.8" fill="#86efac" font-weight="800">Para-aortic LN</text>
                      <text x="230" y="476" text-anchor="middle" font-size="7.6" fill="#86efac" font-weight="700">Sup. Inguinal LN</text>
                    </g>
                  </g>
                </g>

                <!-- ON-BODY DISEASE ICON BADGES (All visible at once, auto-spaced!) -->
                <g id="bbBodyPins"></g>
              </svg>

              <!-- 4-Layer Dynamic Atlas Strip -->
              <div class="bb-atlas-strip" id="bbAtlasStrip"></div>

              <!-- 3 Grouped Diagram Maps -->
              <div class="bb-map-stack">
                <button type="button" class="bb-map-banner germ" id="bbGermMapBtn">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <div class="bb-chip-ic" style="border-color:rgba(94,234,212,0.55);">${iconSvg('mapGerm', 32)}</div>
                    <div>
                      <div style="font-size:12px;font-weight:700;color:#ccfbf1;">แผนภาพ 1: 3 Germ Layers &amp; Neural Crest + Week 1–4 Timeline</div>
                      <div style="font-size:11px;color:#cbd5e1;">รหัสสี Ectoderm · Neuroectoderm · Neural Crest · Mesoderm · Endoderm + 2 จุดหยุด Oocyte</div>
                    </div>
                  </div>
                  <span style="font-size:12px;font-weight:700;color:#5eead4;white-space:nowrap;">เปิดแผนภาพ →</span>
                </button>

                <button type="button" class="bb-map-banner dsd" id="bbDsdMapBtn">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <div class="bb-chip-ic" style="border-color:rgba(196,181,253,0.55);">${iconSvg('mapDsd', 32)}</div>
                    <div>
                      <div style="font-size:12px;font-weight:700;color:#ede9fe;">แผนภาพ 2: Sexual Differentiation &amp; DSD Tree</div>
                      <div style="font-size:11px;color:#cbd5e1;">46,XX vs 46,XY · SRY/AMH/T/DHT · CAH (21-OH/11β/17α) · AIS · 5ARD · Turner · Müllerian</div>
                    </div>
                  </div>
                  <span style="font-size:12px;font-weight:700;color:#c4b5fd;white-space:nowrap;">เปิดแผนภาพ →</span>
                </button>

                <button type="button" class="bb-map-banner obgyn" id="bbQuickMapBtn">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <div class="bb-chip-ic" style="border-color:rgba(251,113,133,0.55);">${iconSvg('mapObgyn', 32)}</div>
                    <div>
                      <div style="font-size:12px;font-weight:700;color:#fecdd3;">แผนภาพ 3: OB-GYN &amp; STI Quick-Compare Map</div>
                      <div style="font-size:11px;color:#cbd5e1;">เทียบตกขาว · แผลอวัยวะเพศ · เลือดออก &lt;20 vs &gt;20 wk · เนื้องอกรังไข่/อัณฑะ/เต้านม + Markers</div>
                    </div>
                  </div>
                  <span style="font-size:12px;font-weight:700;color:#fda4af;white-space:nowrap;">เปิดแผนภาพ →</span>
                </button>
              </div>
            </div>

            <!-- Right Wing -->
            <div>
              <div class="bb-wing-head right"><span>★ OB · △ GYN &amp; Tumors · □ STI &amp; Discharge</span><span id="bbRightCount"></span></div>
              <div class="bb-wing-grid" id="bbRightWing"></div>
            </div>
          </div>
          </div><!-- /#bbAtlasPage -->

          <!-- ================= PAGE 2: PREGNANT BABII (ยาคนท้อง & โรคตอนคลอด) ================= -->
          <div id="bbPregPage" style="display:none">
            <div class="bb-filters">
              <div class="bb-filter-pills" id="bbPregFilterBar"></div>
              <div style="font-size:11px;color:#94a3b8;">♥ ก่อนท้อง · ★ คลอดก่อนกำหนด · ◆ PIH/คลอด/PPH · △ ยาตามอาการ · □ ห้ามจ่าย</div>
            </div>

            <div class="bb-grid">
              <!-- Pregnant Left Wing (12) -->
              <div>
                <div class="bb-wing-head left"><span>♥ ก่อนท้อง · ★ คลอดก่อนกำหนด · ◆ PIH/Eclampsia/คลอด</span><span id="bbPregLeftCount"></span></div>
                <div class="bb-wing-grid" id="bbPregLeftWing"></div>
              </div>

              <!-- Center Pregnant BABII Stage -->
              <div class="bb-stage">
                <div class="bb-stage-top">
                  <span class="bb-view-tag" style="background:rgba(134,239,172,0.18);border-color:rgba(134,239,172,0.5);color:#bbf7d0;">PREGNANT BABII · ยาคนท้อง &amp; โรคตอนคลอด</span>
                  <span class="bb-hover-lbl" id="bbPregHoverLbl">เลื่อนเมาส์แตะไอคอนเพื่ออ่านทันที · คลิกเพื่อเปิด Pop-up</span>
                </div>

                <svg class="bb-svg" viewBox="0 0 460 630" id="bbPregSvg">
                  <defs>
                    <filter id="bbPGlow" x="-40%" y="-40%" width="180%" height="180%">
                      <feGaussianBlur stdDeviation="3.4" result="blur"/>
                      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                    </filter>
                    <filter id="bbPAura" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur stdDeviation="18" result="blur"/>
                      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                    </filter>
                    <linearGradient id="bbPSuit" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stop-color="#bbf7d0"/><stop offset="55%" stop-color="#9ad498"/><stop offset="100%" stop-color="#6eae77"/>
                    </linearGradient>
                    <linearGradient id="bbPFace" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="#fff0f3"/><stop offset="100%" stop-color="#fce0e6"/>
                    </linearGradient>
                    <radialGradient id="bbPBellyGlow" cx="50%" cy="48%" r="54%">
                      <stop offset="0%" stop-color="#fef08a" stop-opacity="0.32"/>
                      <stop offset="60%" stop-color="#f472b6" stop-opacity="0.22"/>
                      <stop offset="100%" stop-color="#0b1122" stop-opacity="0.72"/>
                    </radialGradient>
                  </defs>

                  <!-- Monument Valley Twinkling Stars -->
                  <g aria-hidden="true">
                    <path class="bb-star" d="M56,64 l2.2,5.5 5.5,2.2 -5.5,2.2 -2.2,5.5 -2.2,-5.5 -5.5,-2.2 5.5,-2.2 Z" fill="#fde047"/>
                    <path class="bb-star" d="M404,78 l2,5 5,2 -5,2 -2,5 -2,-5 -5,-2 5,-2 Z" fill="#86efac" style="animation-delay:1.1s"/>
                    <path class="bb-star" d="M44,300 l1.8,4.2 4.2,1.8 -4.2,1.8 -1.8,4.2 -1.8,-4.2 -4.2,-1.8 4.2,-1.8 Z" fill="#f472b6" style="animation-delay:1.9s"/>
                    <path class="bb-star" d="M416,336 l1.8,4.2 4.2,1.8 -4.2,1.8 -1.8,4.2 -1.8,-4.2 -4.2,-1.8 4.2,-1.8 Z" fill="#38bdf8" style="animation-delay:0.7s"/>
                  </g>

                  <!-- Isometric Diamond Pedestal -->
                  <g transform="translate(0, -2)">
                    <ellipse cx="230" cy="598" rx="98" ry="11" fill="#020617" opacity="0.58"/>
                    <polygon points="230,556 308,582 230,608 152,582" fill="#f9a8d4" opacity="0.9"/>
                    <polygon points="230,563 290,582 230,601 170,582" fill="#17254a"/>
                    <polygon points="152,582 230,608 230,614 152,588" fill="#f472b6" opacity="0.82"/>
                    <polygon points="308,582 230,608 230,614 308,588" fill="#be185d" opacity="0.82"/>
                  </g>

                  <!-- Soft Warm Maternal Aura -->
                  <ellipse cx="234" cy="322" rx="134" ry="164" fill="#f472b6" opacity="0.16" filter="url(#bbPAura)"/>
                  <ellipse cx="226" cy="230" rx="108" ry="120" fill="#86efac" opacity="0.14" filter="url(#bbPAura)"/>

                  <!-- PREGNANT BABII CHARACTER (Adorable 3/4 Maternal Pose!) -->
                  <g class="bb-float">
                    <g filter="url(#bbPGlow)">
                      <!-- Back arm & Crossbody Milk Bottle -->
                      <path d="M172,262 C142,276 138,314 156,326 C168,334 184,322 188,302 Z" fill="url(#bbPSuit)" stroke="#dcfce7" stroke-width="1.8"/>
                      <ellipse cx="152" cy="312" rx="16" ry="13" fill="url(#bbPFace)" stroke="#dcfce7" stroke-width="1.4"/>

                      <!-- Pregnant BABII Torso with BIG ROUND PREGNANT BELLY -->
                      <path d="M172,242 L274,242 C314,264 342,318 334,380 C328,430 296,472 266,494 L254,498 L244,468 L216,468 L206,498 C180,498 162,486 158,464 C148,386 152,292 172,242 Z"
                            fill="url(#bbPSuit)" stroke="#dcfce7" stroke-width="2.2" stroke-linejoin="round"/>
                      <!-- Round Cream-Pink Feet -->
                      <ellipse cx="186" cy="512" rx="28" ry="16" fill="url(#bbPFace)" stroke="#dcfce7" stroke-width="1.8"/>
                      <ellipse cx="268" cy="512" rx="28" ry="16" fill="url(#bbPFace)" stroke="#dcfce7" stroke-width="1.8"/>

                      <!-- Cute Stickers on Onesie -->
                      <path d="M174,362 l2.2,4.6 4.6,2.2 -4.6,2.2 -2.2,4.6 -2.2,-4.6 -4.6,-2.2 4.6,-2.2 Z" fill="#fb923c"/>
                      <path d="M180,432 c-3,-3.6 -8,-1.4 -7,2.8 c0.8,3.6 7,7 7,7 c0,0 6.2,-3.4 7,-7 c1,-4.2 -4,-6.4 -7,-2.8 Z" fill="#60a5fa"/>
                      <polygon points="184,282 192,282 187,290 194,290 181,302 186,292 180,292" fill="#fde047"/>

                      <!-- Crossbody Strap + Green-Capped Milk Bottle -->
                      <line x1="258" y1="246" x2="152" y2="394" stroke="#86efac" stroke-width="5" stroke-linecap="round" opacity="0.88"/>
                      <g transform="translate(148, 404) rotate(12)">
                        <rect x="-8" y="-4" width="16" height="22" rx="4.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.4"/>
                        <rect x="-9" y="-9" width="18" height="5.5" rx="2" fill="#4ade80" stroke="#16a34a" stroke-width="1"/>
                        <path d="M-3.5,-9 L-1.5,-16 C-0.5,-17.5 0.5,-17.5 1.5,-16 L3.5,-9 Z" fill="#fef08a"/>
                        <circle cx="0" cy="7" r="4" fill="none" stroke="#22c55e" stroke-width="1.5"/>
                      </g>

                      <!-- GLOWING PREGNANT BELLY X-RAY WINDOW with MINI-BABII BABY INSIDE! -->
                      <circle cx="256" cy="354" r="64" fill="url(#bbPBellyGlow)" stroke="#fde047" stroke-width="2.4" stroke-dasharray="5 3"/>
                      <!-- Placenta Disc + Umbilical Cord -->
                      <path d="M236,298 Q266,292 292,312" fill="none" stroke="#fb7185" stroke-width="7.5" stroke-linecap="round"/>
                      <path d="M266,304 C272,320 264,334 256,348" fill="none" stroke="#fde047" stroke-width="3" stroke-dasharray="3 2"/>
                      <!-- Mini-BABII Curled Baby Inside the Belly -->
                      <g transform="translate(254, 360)">
                        <circle cx="0" cy="-14" r="21" fill="#9cd698" stroke="#dcfce7" stroke-width="1.4"/>
                        <ellipse cx="0" cy="-13" rx="15" ry="14" fill="#fde7e9"/>
                        <path d="M-1,-27 C-3,-22 1,-19 5,-21" fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
                        <polygon points="-4,-26 1,-26 -1,-22 2,-22 -4,-17 -2,-21 -5,-21" fill="#fde047"/>
                        <circle cx="-6" cy="-13" r="2.6" fill="#1e293b"/><circle cx="-7" cy="-14" r="0.8" fill="#fff"/>
                        <circle cx="6" cy="-13" r="2.6" fill="#1e293b"/><circle cx="5" cy="-14" r="0.8" fill="#fff"/>
                        <circle cx="-10.5" cy="-9" r="3" fill="#f9a8d4" opacity="0.85"/>
                        <circle cx="10.5" cy="-9" r="3" fill="#f9a8d4" opacity="0.85"/>
                        <path d="M-3,-8 Q0,-5 3,-8" fill="none" stroke="#1e293b" stroke-width="1.5" stroke-linecap="round"/>
                        <!-- Tiny curled green swaddle body -->
                        <ellipse cx="-2" cy="18" rx="18" ry="14" fill="#9cd698" stroke="#dcfce7" stroke-width="1.4"/>
                        <circle cx="10" cy="20" r="5" fill="#fde7e9"/>
                      </g>
                      <text x="256" y="408" text-anchor="middle" font-size="7.8" fill="#fef08a" font-weight="800">24–34 wk · Preterm / Safe Drugs</text>

                      <!-- Front Chubby Hand Gently Cradling the Pregnant Belly -->
                      <path d="M276,264 C300,276 312,306 296,324 C284,334 268,324 266,304 Z" fill="url(#bbPSuit)" stroke="#dcfce7" stroke-width="1.6"/>
                      <ellipse cx="294" cy="316" rx="15" ry="12" fill="url(#bbPFace)" stroke="#dcfce7" stroke-width="1.4"/>

                      <!-- BABII Round Hooded Head -->
                      <circle cx="224" cy="148" r="74" fill="url(#bbPSuit)" stroke="#dcfce7" stroke-width="2.2"/>
                      <!-- Hood Stickers -->
                      <path d="M208,82 l2.2,4.8 4.8,2.2 -4.8,2.2 -2.2,4.8 -2.2,-4.8 -4.8,-2.2 4.8,-2.2 Z" fill="#ffffff" opacity="0.92"/>
                      <path d="M274,95 l2.4,5 5,2.4 -5,2.4 -2.4,5 -2.4,-5 -5,-2.4 5,-2.4 Z" fill="#fb923c"/>
                      <path d="M166,110 c-3,-3.5 -8.5,-1.5 -7.5,3 c0.8,3.8 7.5,7.5 7.5,7.5 c0,0 6.7,-3.7 7.5,-7.5 c1,-4.5 -4.5,-6.5 -7.5,-3 Z" fill="#f472b6"/>
                      <path d="M286,158 c-2.8,-3.2 -8,-1.2 -7,2.8 c0.8,3.4 7,6.8 7,6.8 c0,0 6.2,-3.4 7,-6.8 c1,-4 -4.2,-6 -7,-2.8 Z" fill="#60a5fa"/>
                      <!-- Face -->
                      <ellipse cx="226" cy="152" rx="54" ry="51" fill="url(#bbPFace)" stroke="#ffffff" stroke-width="1.6"/>
                      <!-- Curly Hair + Yellow Lightning Clip -->
                      <path d="M224,101 C217,117 230,133 242,127 C251,122 246,111 237,115 C229,119 234,135 252,131"
                            fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
                      <polygon points="218,103 232,103 224,114 234,114 213,129 220,116 211,116"
                               fill="#fde047" stroke="#eab308" stroke-width="1.2" stroke-linejoin="round"/>
                      <!-- Big Glossy Eyes + 3 Eyelashes -->
                      <g stroke="#1e293b" stroke-width="2" stroke-linecap="round">
                        <line x1="193" y1="144" x2="187" y2="134"/><line x1="199" y1="141" x2="198" y2="130"/><line x1="205" y1="143" x2="208" y2="133"/>
                        <line x1="248" y1="143" x2="245" y2="133"/><line x1="254" y1="141" x2="255" y2="130"/><line x1="260" y1="144" x2="266" y2="134"/>
                      </g>
                      <circle cx="199" cy="153" r="9.2" fill="#1e293b"/><circle cx="196" cy="149.5" r="2.9" fill="#ffffff"/><circle cx="202" cy="156" r="1.4" fill="#ffffff"/>
                      <circle cx="254" cy="153" r="9.2" fill="#1e293b"/><circle cx="251" cy="149.5" r="2.9" fill="#ffffff"/><circle cx="257" cy="156" r="1.4" fill="#ffffff"/>
                      <!-- Rosy Cheeks + Pink Heart Nose + Smile -->
                      <circle cx="184" cy="169" r="12" fill="#f9a8d4" opacity="0.82"/>
                      <circle cx="268" cy="169" r="12" fill="#f9a8d4" opacity="0.82"/>
                      <path d="M226,163 C223,159.5 218.5,161.5 219.8,165 C221,167.8 226,170.5 226,170.5 C226,170.5 231,167.8 232.2,165 C233.5,161.5 229,159.5 226,163 Z" fill="#f472b6"/>
                      <path d="M218,175 Q226,185 234,175" fill="none" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>
                    </g>
                  </g>

                  <!-- ON-BODY PREGNANCY DRUG BADGES -->
                  <g id="bbPregPins"></g>
                </svg>

                <!-- Quick Symptom Drug Picker (Instant Safe / Watch / Avoid) -->
                <div class="bb-sym-box">
                  <div style="font-size:12px;font-weight:700;color:#bbf7d0;">ตัวช่วยจ่ายยาด่วน: คนท้องมีอาการนี้ → จ่ายยาอะไรดี? (กดเลือกอาการ)</div>
                  <div class="bb-sym-pills" id="bbSymPills"></div>
                  <div class="bb-sym-res" id="bbSymRes"></div>
                </div>

                <!-- 2 Interactive Modals for Pregnant BABII -->
                <div class="bb-map-stack">
                  <button type="button" class="bb-map-banner obgyn" id="bbPregDiseaseBtn">
                    <div style="display:flex;align-items:center;gap:10px;">
                      <div class="bb-chip-ic" style="border-color:rgba(251,191,36,0.6);">${iconSvg('preeclamp', 32)}</div>
                      <div>
                        <div style="font-size:12px;font-weight:700;color:#fef08a;">แผนภาพแยกโรคในครรภ์ &amp; ตอนคลอด (PE · Eclampsia · HELLP · Preterm · Labor · Postpartum)</div>
                        <div style="font-size:11px;color:#cbd5e1;">แยกเกณฑ์ Chronic/GHTN/PE/Severe/Eclampsia/HELLP + คลอดก่อนกำหนด 4 ขั้น + ฉุกเฉินตอนคลอด + ICP/AFLP</div>
                      </div>
                    </div>
                    <span style="font-size:12px;font-weight:700;color:#fde047;white-space:nowrap;">เปิดแผนภาพ →</span>
                  </button>

                  <button type="button" class="bb-map-banner germ" id="bbPregQuizBtn">
                    <div style="display:flex;align-items:center;gap:10px;">
                      <div class="bb-chip-ic" style="border-color:rgba(134,239,172,0.6);">${iconSvg('safeabx', 32)}</div>
                      <div>
                        <div style="font-size:12px;font-weight:700;color:#bbf7d0;">Mini-Quiz ทดสอบด่วน "จ่ายได้ หรือ ห้ามจ่าย?" (12 ข้อแนว NLE/Compre)</div>
                        <div style="font-size:11px;color:#cbd5e1;">ซ้อมเลือกยาคนท้อง: Preterm Steroid · Indomethacin · PTU/MMI · MgSO₄ · Methergin · LMWH</div>
                      </div>
                    </div>
                    <span style="font-size:12px;font-weight:700;color:#86efac;white-space:nowrap;">เริ่มซ้อม →</span>
                  </button>
                </div>
              </div>

              <!-- Pregnant Right Wing (12) -->
              <div>
                <div class="bb-wing-head right"><span>◆ PPH/หลังคลอด · △ ยาตามอาการ · □ ห้ามจ่าย Teratogen</span><span id="bbPregRightCount"></span></div>
                <div class="bb-wing-grid" id="bbPregRightWing"></div>
              </div>
            </div>
          </div><!-- /#bbPregPage -->
        </div>
      </div>

      <div class="bb-modal-bg" id="bbModalBg">
        <div class="bb-modal" id="bbModalBox"></div>
      </div>
    `;

    const el = (sel) => container.querySelector(sel);
    const modalBg = el('#bbModalBg');
    const modalBox = el('#bbModalBox');

    // Attach Hover Card directly to document.body (centered, compact, never clipped)
    let hoverCard = document.getElementById('bbHoverCardGlobal');
    if (!hoverCard) {
      hoverCard = document.createElement('div');
      hoverCard.id = 'bbHoverCardGlobal';
      hoverCard.className = 'bb-hover-card';
      hoverCard.setAttribute('aria-hidden', 'true');
      document.body.appendChild(hoverCard);
    }

    function getFiltered() {
      return D.CARDS.filter(c => {
        if (state.filter === 'exam') return isExamCard(c);
        if (state.filter === 'embryo') return c.group === 'embryo';
        if (state.filter === 'dsd') return c.group === 'dsd';
        if (state.filter === 'ob') return c.group === 'ob';
        if (state.filter === 'gyn') return c.group === 'gyn';
        if (state.filter === 'sti') return c.group === 'sti';
        return true;
      });
    }

    function renderFilters() {
      const count = (g) => D.CARDS.filter(c => c.group === g).length;
      const filters = [
        { k: 'all', l: `ทั้งหมด (${D.CARDS.length})` },
        { k: 'exam', l: `ออกข้อสอบ MDCU แล้ว (${D.CARDS.filter(isExamCard).length})` },
        { k: 'embryo', l: `♥ Embryo & Neural Crest (${count('embryo')})` },
        { k: 'dsd', l: `◆ DSD & Anatomy (${count('dsd')})` },
        { k: 'ob', l: `★ OB & Pregnancy (${count('ob')})` },
        { k: 'gyn', l: `△ GYN & Tumor (${count('gyn')})` },
        { k: 'sti', l: `□ STI & Discharge (${count('sti')})` }
      ];
      el('#bbFilterBar').innerHTML = filters.map(f =>
        `<button type="button" class="bb-pill${state.filter === f.k ? ' active' : ''}" data-filter="${f.k}">${esc(f.l)}</button>`
      ).join('');
    }

    function renderAtlas() {
      const a = D.ATLAS[state.view];
      const boxes = [];
      if (state.layers.germ) boxes.push(`<div class="bb-atlas-box germ"><strong>1. 3 Germ Layers · ตัวอ่อน · ท่อเพศ (${state.view === 'embryo' ? 'Embryo' : 'Repro'})</strong>${esc(a.germ)}</div>`);
      if (state.layers.anat) boxes.push(`<div class="bb-atlas-box anat"><strong>2. กายวิภาคชาย–หญิง · เต้านม · Perineum</strong>${esc(a.anat)}</div>`);
      if (state.layers.hormone) boxes.push(`<div class="bb-atlas-box hormone"><strong>3. ฮอร์โมน HPG · รอบเดือน · รก &amp; ครรภ์</strong>${esc(a.hormone)}</div>`);
      if (state.layers.vessel) boxes.push(`<div class="bb-atlas-box vessel"><strong>4. หลอดเลือด · น้ำเหลืองอุ้งเชิงกราน &amp; ระบบท่อ</strong>${esc(a.vessel)}</div>`);
      el('#bbAtlasStrip').innerHTML = boxes.join('');
    }

    function makeChip(c) {
      const isEx = isExamCard(c);
      return `
        <button type="button" class="bb-chip${isEx ? ' has-exam' : ''}${state.hoveredId === c.id ? ' is-hovered' : ''}" data-card="${esc(c.id)}">
          <div class="bb-chip-ic">${iconSvg(c.icon, 32)}</div>
          <div class="bb-chip-txt">
            <div class="bb-chip-name"><span>${esc(c.short)}</span>${isEx ? '<span class="bb-exam-dot"></span>' : ''}</div>
            <div class="bb-chip-sub">${esc(c.sub)}</div>
          </div>
        </button>
      `;
    }

    function renderWings() {
      const list = getFiltered();
      const L = list.filter(c => c.wing === 'left');
      const R = list.filter(c => c.wing === 'right');
      el('#bbLeftWing').innerHTML = L.map(makeChip).join('') || '<div style="font-size:12px;color:#64748b;padding:12px;">ไม่มีรายการในตัวกรองนี้</div>';
      el('#bbRightWing').innerHTML = R.map(makeChip).join('') || '<div style="font-size:12px;color:#64748b;padding:12px;">ไม่มีรายการในตัวกรองนี้</div>';
      el('#bbLeftCount').textContent = L.length + ' โรค';
      el('#bbRightCount').textContent = R.length + ' โรค';
    }

    function layoutPins(items) {
      const pts = items.map(c => ({ c, x: c.bx, y: c.by }));
      const minD = 32;
      for (let iter = 0; iter < 10; iter++) {
        for (let i = 0; i < pts.length; i++) {
          for (let j = i + 1; j < pts.length; j++) {
            let dx = pts[j].x - pts[i].x;
            let dy = pts[j].y - pts[i].y;
            let d = Math.hypot(dx, dy);
            if (d < minD) {
              if (d < 0.01) { dx = 0; dy = 1; d = 1; }
              const push = (minD - d) * 0.54;
              const ux = (dx / d) * push * 0.65;
              const uy = (dy / d) * push;
              pts[i].x = Math.max(24, Math.min(436, pts[i].x - ux));
              pts[i].y = Math.max(28, Math.min(590, pts[i].y - uy));
              pts[j].x = Math.max(24, Math.min(436, pts[j].x + ux));
              pts[j].y = Math.max(28, Math.min(590, pts[j].y + uy));
            }
          }
        }
      }
      return pts;
    }

    // 5 Distinct SVG Frame Shapes: ♥ embryo/pre | ◆ dsd/labor | ★ ob/preterm | △ gyn/symptom | □ sti/tera
    function pinFrameSvg(group, bx, by, r, strokeCol, sw) {
      if (group === 'embryo' || group === 'pre') {
        const s = r / 12.5;
        return `<path d="M0,12.5 C-11,5 -15,-3 -11,-9.5 C-7.5,-14.5 -1.5,-12.5 0,-7.5 C1.5,-12.5 7.5,-14.5 11,-9.5 C15,-3 11,5 0,12.5 Z" transform="translate(${bx.toFixed(1)},${by.toFixed(1)}) scale(${s.toFixed(2)})" fill="#0b1328" stroke="${strokeCol}" stroke-width="${(sw / s).toFixed(2)}" stroke-linejoin="round"/>`;
      }
      if (group === 'dsd' || group === 'labor') {
        const d = r * 1.24;
        return `<polygon points="${bx.toFixed(1)},${(by - d).toFixed(1)} ${(bx + d).toFixed(1)},${by.toFixed(1)} ${bx.toFixed(1)},${(by + d).toFixed(1)} ${(bx - d).toFixed(1)},${by.toFixed(1)}" fill="#0b1328" stroke="${strokeCol}" stroke-width="${sw}" stroke-linejoin="round"/>`;
      }
      if (group === 'ob' || group === 'preterm') {
        const pts = [];
        for (let i = 0; i < 10; i++) {
          const ang = -Math.PI / 2 + (i * Math.PI) / 5;
          const rad = i % 2 === 0 ? r * 1.26 : r * 0.78;
          pts.push(`${(bx + Math.cos(ang) * rad).toFixed(1)},${(by + Math.sin(ang) * rad).toFixed(1)}`);
        }
        return `<polygon points="${pts.join(' ')}" fill="#0b1328" stroke="${strokeCol}" stroke-width="${sw}" stroke-linejoin="round"/>`;
      }
      if (group === 'gyn' || group === 'symptom') {
        const d = r * 1.32;
        const p1 = `${bx.toFixed(1)},${(by - d * 1.02).toFixed(1)}`;
        const p2 = `${(bx + d * 1.02).toFixed(1)},${(by + d * 0.78).toFixed(1)}`;
        const p3 = `${(bx - d * 1.02).toFixed(1)},${(by + d * 0.78).toFixed(1)}`;
        return `<polygon points="${p1} ${p2} ${p3}" fill="#0b1328" stroke="${strokeCol}" stroke-width="${sw}" stroke-linejoin="round"/>`;
      }
      // □ sti / tera
      const s = r * 1.92;
      return `<rect x="${(bx - s / 2).toFixed(1)}" y="${(by - s / 2).toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" rx="${(r * 0.34).toFixed(1)}" fill="#0b1328" stroke="${strokeCol}" stroke-width="${sw}"/>`;
    }

    function renderBodyPins() {
      const list = getFiltered();
      const shown = list.filter(c => {
        if (state.hoveredId === c.id) return true;
        if (state.filter !== 'all') return true;
        if (c.cat === 'germ' && !state.layers.germ) return false;
        if (c.cat === 'anat' && !state.layers.anat) return false;
        if (c.cat === 'hormone' && !state.layers.hormone) return false;
        if (c.cat === 'vessel' && !state.layers.vessel) return false;
        return true;
      });
      const laid = layoutPins(shown);
      laid.sort((a, b) => (a.c.id === state.hoveredId ? 1 : b.c.id === state.hoveredId ? -1 : 0));
      el('#bbBodyPins').innerHTML = laid.map(({ c, x: bx, y: by }) => {
        const isHov = state.hoveredId === c.id;
        const onSide = c.view === 'both' || c.view === state.view;
        const isEx = isExamCard(c);
        const r = isHov ? 20.5 : 13.6;
        const strokeCol = isHov ? '#ffffff' : (isEx ? '#fbbf24' : c.color);
        const icR = c.group === 'gyn' ? r * 0.62 : (c.group === 'ob' || c.group === 'embryo') ? r * 0.68 : c.group === 'dsd' ? r * 0.74 : r - 2.4;
        const icY = c.group === 'gyn' ? by + r * 0.14 : c.group === 'embryo' ? by - r * 0.06 : by;
        return `
          <g class="bb-body-badge" data-card="${esc(c.id)}" opacity="${isHov ? 1 : (onSide ? 0.98 : 0.84)}">
            <line x1="${c.x}" y1="${c.y}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${strokeCol}" stroke-width="${isHov ? 2.2 : 1.05}" stroke-dasharray="${onSide ? '2.5 2.5' : '1.5 3'}" opacity="${isHov ? 0.96 : 0.56}"/>
            <circle cx="${c.x}" cy="${c.y}" r="${isHov ? 4.4 : 2.6}" fill="${strokeCol}"/>
            ${pinFrameSvg(c.group, bx, by, r, strokeCol, isHov ? 2.4 : 1.65)}
            <svg x="${(bx - icR).toFixed(1)}" y="${(icY - icR).toFixed(1)}" width="${(icR * 2).toFixed(1)}" height="${(icR * 2).toFixed(1)}" viewBox="0 0 64 64">
              ${D.ICON_INNER[c.icon] || D.ICON_INNER.germ3}
            </svg>
            ${isHov ? `<rect x="${(bx - 60).toFixed(1)}" y="${(by + r + 4).toFixed(1)}" width="120" height="18" rx="5" fill="#091024" stroke="${strokeCol}" stroke-width="1"/><text x="${bx.toFixed(1)}" y="${(by + r + 16).toFixed(1)}" text-anchor="middle" font-size="8.6" font-weight="700" fill="#ffffff">${esc(c.short)}</text>` : ''}
          </g>
        `;
      }).join('');
    }

    function showHoverCard(c) {
      if (!c || modalBg.classList.contains('open')) { hideHoverCard(); return; }
      const blur = state.quizMode ? ' bb-blur' : '';
      const isEx = isExamCard(c);
      hoverCard.style.borderColor = isEx ? 'rgba(251,191,36,0.78)' : c.color;
      hoverCard.innerHTML = `
        <div class="bb-hc-head">
          <div class="bb-hc-ic" style="border-color:${c.color};">${iconSvg(c.icon, 36)}</div>
          <div style="min-width:0;flex:1;">
            <div style="display:flex;flex-wrap:wrap;gap:4px;">
              <span class="bb-badge" style="font-size:9.5px;padding:1px 7px;">ภาพจำ: ${esc(c.sub)}</span>
              ${isEx ? `<span class="bb-badge amber" style="font-size:9.5px;padding:1px 7px;">ออกสอบ: ${esc(c.exam)}</span>` : ''}
            </div>
            <div class="bb-hc-title">${esc(c.title)}</div>
          </div>
        </div>
        <div class="bb-hc-sec cause"><div class="bb-hc-lbl" style="color:#7dd3fc;">สาเหตุ / โจทย์</div><div>${esc(c.cause)}</div></div>
        <div class="bb-hc-sec sign"><div class="bb-hc-lbl" style="color:#5eead4;">อาการเด่น &amp; Sign</div><div class="${blur}">${esc(c.sign)}</div></div>
        <div class="bb-hc-sec trap"><div class="bb-hc-lbl" style="color:#fcd34d;">จุดออกข้อสอบ &amp; กับดัก</div><div class="${blur}">${esc(c.trap)}</div></div>
        <div class="bb-hc-foot"><span>${esc(c.refLabel)}</span><span>คลิกเพื่อเปิด Pop-up / อ่านบทเต็ม</span></div>
      `;
      hoverCard.classList.add('show');
    }

    function hideHoverCard() {
      hoverCard.classList.remove('show');
    }

    function openCardModal(id) {
      const pool = (D.PREG_CARDS || []).some(x => x.id === id) ? D.PREG_CARDS : D.CARDS;
      const idx = pool.findIndex(c => c.id === id);
      const c = pool[idx];
      if (!c) return;
      const prev = pool[(idx - 1 + pool.length) % pool.length];
      const next = pool[(idx + 1) % pool.length];
      const blur = state.quizMode ? ' bb-blur' : '';
      const isEx = isExamCard(c);

      modalBox.innerHTML = `
        <button type="button" class="bb-close" id="bbCloseBtn">✕</button>
        <div class="bb-modal-head">
          <div class="bb-modal-ic" style="border-color:${c.color};">${iconSvg(c.icon, 74)}</div>
          <div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
              <span class="bb-badge">ภาพจำ: ${esc(c.sub)}</span>
              ${isEx ? `<span class="bb-badge amber">ออกข้อสอบ MDCU/NLE: ${esc(c.exam)}</span>` : `<span class="bb-badge">${esc(c.refLabel)}</span>`}
            </div>
            <h2 style="margin:0;font-size:1.15rem;color:#ffffff;">${esc(c.title)}</h2>
          </div>
        </div>
        <div class="bb-card-sec cause">
          <div class="bb-sec-lbl" style="color:#7dd3fc;">สาเหตุ / สถานการณ์ในโจทย์</div>
          <div>${esc(c.cause)}</div>
        </div>
        <div class="bb-card-sec sign">
          <div class="bb-sec-lbl" style="color:#5eead4;">อาการเด่นชัด &amp; Sign ที่ต้องจำ</div>
          <div class="bb-rev${blur}">${esc(c.sign)}</div>
        </div>
        <div class="bb-card-sec trap">
          <div class="bb-sec-lbl" style="color:#fcd34d;">จุดออกข้อสอบ &amp; กับดัก</div>
          <div class="bb-rev${blur}">${esc(c.trap)}</div>
        </div>
        <div class="bb-modal-foot">
          <div style="display:flex;gap:6px;">
            <button type="button" class="bb-btn" data-jump="${esc(prev.id)}">← ${esc(prev.short)}</button>
            <button type="button" class="bb-btn" data-jump="${esc(next.id)}">${esc(next.short)} →</button>
          </div>
          <a class="bb-link-btn" href="${esc(c.ref)}">เปิดอ่าน ${esc(c.refLabel)} →</a>
        </div>
      `;
      modalBg.classList.add('open');
    }

    // === MAP 1: 3 GERM LAYERS & NEURAL CREST + WEEK 1-4 TIMELINE ===
    function openGermMapModal() {
      const sel = state.germSelected;
      const wk = state.weekSelected;
      const op = (k) => (sel === 'all' || sel === k) ? 1 : 0.28;
      const blur = state.quizMode ? ' bb-blur' : '';
      const filteredGerm = sel === 'all' ? D.GERM_LAYERS : D.GERM_LAYERS.filter(g => g.id === sel);
      const filteredWeek = wk === 'all' ? D.WEEK_TIMELINE : D.WEEK_TIMELINE.filter(w => w.id === wk);

      modalBox.innerHTML = `
        <button type="button" class="bb-close" id="bbCloseBtn">✕</button>
        <div style="padding-right:36px;padding-bottom:10px;border-bottom:1px solid rgba(94,234,212,0.28);">
          <span class="bb-badge">GROUPED MAP 1 · 3 GERM LAYERS &amp; WEEK 1–4 TIMELINE</span>
          <h2 style="margin:6px 0 0;font-size:1.1rem;color:#fff;">แผนภาพรหัสสี 3 Germ Layers · Neural Crest + Gametogenesis &amp; Week 1–4</h2>
        </div>

        <div style="margin-top:12px;border-radius:16px;background:#070d1e;border:1px solid rgba(94,234,212,0.3);padding:10px;">
          <svg viewBox="0 0 640 205" style="width:100%;height:auto;display:block;user-select:none;">
            <rect x="220" y="6" width="200" height="30" rx="15" fill="#1e293b" stroke="#5eead4" stroke-width="1.8"/>
            <text x="320" y="25" text-anchor="middle" font-size="11" fill="#ccfbf1" font-weight="800">EPIBLAST (ต้นกำเนิดทุก Germ Layer!)</text>
            <line x1="320" y1="36" x2="320" y2="54" stroke="#5eead4" stroke-width="1.6"/>
            <line x1="68" y1="54" x2="572" y2="54" stroke="#5eead4" stroke-width="1.6"/>
            ${D.GERM_LAYERS.map((g, i) => {
              const x = 10 + i * 126;
              return `
                <g style="cursor:pointer" data-germ="${g.id}" opacity="${op(g.id)}">
                  <line x1="${x + 58}" y1="54" x2="${x + 58}" y2="70" stroke="${g.color}" stroke-width="2"/>
                  <rect x="${x}" y="70" width="116" height="68" rx="11" fill="#0f172a" stroke="${g.color}" stroke-width="${sel === g.id ? 2.6 : 1.5}"/>
                  <circle cx="${x + 58}" cy="87" r="6" fill="${g.color}"/>
                  <text x="${x + 58}" y="106" text-anchor="middle" font-size="9.6" fill="#fff" font-weight="800">${esc(g.name.split(' ')[0])}</text>
                  <text x="${x + 58}" y="121" text-anchor="middle" font-size="8.6" fill="${g.color}" font-weight="700">${esc(g.name.split(' ').slice(1).join(' ').slice(0, 15))}</text>
                </g>
              `;
            }).join('')}
            <!-- Gametogenesis 2 Arrests Strip -->
            <rect x="10" y="150" width="620" height="46" rx="10" fill="#17203a" stroke="#f472b6" stroke-opacity="0.5"/>
            <text x="24" y="169" font-size="10.2" fill="#fbcfe8" font-weight="800">Oogenesis 2 จุดหยุด:</text>
            <text x="148" y="169" font-size="10" fill="#fde047" font-weight="700">① Prophase I (Dictyotene) จน Puberty → LH Surge ปลดล็อก  ·  ② Metaphase II จนกว่าจะปฏิสนธิ</text>
            <text x="24" y="186" font-size="9.5" fill="#94a3b8">Crossing over = Prophase I เท่านั้น · Sperm ชายก่อน Puberty = Interphase (Comp 75) · แม่อายุมาก = Nondisjunction (T21) · พ่ออายุมาก = New AD mutation</text>
          </svg>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:10px;font-size:12px;">
          <span style="color:#5eead4;font-weight:700;">1. คลิกชั้นบนแผนภาพเพื่อกรอง (แตะซ้ำเพื่อแสดงทั้งหมด)</span>
          <div style="display:flex;gap:6px;">
            ${sel !== 'all' ? '<button type="button" class="bb-pill active" data-germ="all">แสดงทุกชั้น</button>' : ''}
            <a class="bb-link-btn" href="#/kt-embryo/1">kt-embryo กล่อง 1 →</a>
          </div>
        </div>
        <div>
          ${filteredGerm.map(g => `
            <div class="bb-map-card" style="border-left:4px solid ${g.color};">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;">
                <strong style="color:#fff;">${esc(g.name)}</strong>
                <span class="bb-badge" style="border-color:${g.color};color:${g.color};">${esc(g.origin)}</span>
              </div>
              <div style="color:#cbd5e1;margin-top:3px;"><strong>ให้กำเนิด:</strong> ${esc(g.gives)}</div>
              <div class="bb-rev${blur}" style="color:#fef08a;margin-top:3px;">${esc(g.trap)}</div>
            </div>
          `).join('')}
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;margin-top:14px;padding-top:12px;border-top:1px solid rgba(148,163,184,0.2);">
          <span style="color:#fde047;font-size:12px;font-weight:700;">2. Week 1–4 Embryology Timeline</span>
          <div style="display:flex;flex-wrap:wrap;gap:5px;">
            <button type="button" class="bb-pill${wk === 'all' ? ' active' : ''}" data-week="all">ทุกสัปดาห์</button>
            ${D.WEEK_TIMELINE.map(w => `<button type="button" class="bb-pill${wk === w.id ? ' active' : ''}" data-week="${w.id}">${esc(w.label)}</button>`).join('')}
          </div>
        </div>
        <div>
          ${filteredWeek.map(w => `
            <div class="bb-map-card gold" style="border-left:4px solid ${w.color};">
              <strong style="color:${w.color};">${esc(w.label)} — ${esc(w.title)}</strong>
              <div class="bb-rev${blur}" style="color:#e2e8f0;margin-top:3px;">${esc(w.detail)}</div>
            </div>
          `).join('')}
        </div>
      `;
      modalBg.classList.add('open');
    }

    // === MAP 2: SEXUAL DIFFERENTIATION & DSD TREE ===
    function openDsdMapModal() {
      const sel = state.dsdSelected;
      const op = (k) => (sel === 'all' || sel === k || (sel === 'xx' && k.startsWith('cah') || k === 'mull')) ? 1 : 0.28;
      const blur = state.quizMode ? ' bb-blur' : '';
      const filtered = sel === 'all' ? D.DSD_NODES
        : (sel === 'xx' || sel === 'xy' || sel === 'sex') ? D.DSD_NODES.filter(n => n.group === sel)
        : D.DSD_NODES.filter(n => n.id === sel);

      modalBox.innerHTML = `
        <button type="button" class="bb-close" id="bbCloseBtn">✕</button>
        <div style="padding-right:36px;padding-bottom:10px;border-bottom:1px solid rgba(196,181,253,0.3);">
          <span class="bb-badge violet">GROUPED MAP 2 · SEXUAL DIFFERENTIATION &amp; DSD TREE</span>
          <h2 style="margin:6px 0 0;font-size:1.1rem;color:#fff;">แผนภาพต้นไม้ DSD (46,XX vs 46,XY · SRY / AMH / T / DHT) &amp; Müllerian</h2>
        </div>

        <div style="margin-top:12px;border-radius:16px;background:#070d1e;border:1px solid rgba(196,181,253,0.3);padding:10px;">
          <svg viewBox="0 0 640 225" style="width:100%;height:auto;display:block;user-select:none;">
            <!-- Left Branch: 46,XX -->
            <rect x="10" y="10" width="290" height="205" rx="12" fill="#f472b6" fill-opacity="0.06" stroke="#f472b6" stroke-opacity="0.4" stroke-dasharray="4 4"/>
            <text x="24" y="29" font-size="11" fill="#f9a8d4" font-weight="800">46,XX (ไร้ SRY · ไร้ AMH → Müllerian โต)</text>
            <g style="cursor:pointer" data-dsd="cah21" opacity="${(sel === 'all' || sel === 'xx' || sel === 'cah21') ? 1 : 0.25}">
              <rect x="22" y="42" width="128" height="72" rx="10" fill="#0f172a" stroke="#f59e0b" stroke-width="${sel === 'cah21' ? 2.5 : 1.5}"/>
              <text x="32" y="62" font-size="10.5" fill="#fff" font-weight="800">CAH 21-OH</text>
              <text x="32" y="78" font-size="9.2" fill="#fde047" font-weight="700">Salt wasting · 95%</text>
              <text x="32" y="96" font-size="8.6" fill="#cbd5e1">17-OHP↑ · กำกวม</text>
            </g>
            <g style="cursor:pointer" data-dsd="cah11" opacity="${(sel === 'all' || sel === 'xx' || sel === 'cah11') ? 1 : 0.25}">
              <rect x="160" y="42" width="128" height="72" rx="10" fill="#0f172a" stroke="#fb923c" stroke-width="${sel === 'cah11' ? 2.5 : 1.5}"/>
              <text x="170" y="62" font-size="10.5" fill="#fff" font-weight="800">CAH 11β-OH</text>
              <text x="170" y="78" font-size="9.2" fill="#fed7aa" font-weight="700">BP สูง · K ต่ำ</text>
              <text x="170" y="96" font-size="8.6" fill="#cbd5e1">11-DOC↑ · กำกวม</text>
            </g>
            <g style="cursor:pointer" data-dsd="mull" opacity="${(sel === 'all' || sel === 'xx' || sel === 'mull') ? 1 : 0.25}">
              <rect x="22" y="126" width="266" height="74" rx="10" fill="#0f172a" stroke="#f472b6" stroke-width="${sel === 'mull' ? 2.5 : 1.5}"/>
              <text x="34" y="146" font-size="10.5" fill="#fff" font-weight="800">Müllerian Anomalies (ฮอร์โมนปกติ)</text>
              <text x="34" y="164" font-size="9.2" fill="#fbcfe8" font-weight="700">MRKH (ไร้) · Didelphys (2 อัน) · Bicornuate (หัวใจ)</text>
              <text x="34" y="182" font-size="8.8" fill="#fde047">Septate = พบบ่อยสุด &amp; เสี่ยงแท้งสูงสุด!</text>
            </g>

            <!-- Right Branch: 46,XY + Sex Chrom -->
            <rect x="314" y="10" width="316" height="205" rx="12" fill="#38bdf8" fill-opacity="0.06" stroke="#38bdf8" stroke-opacity="0.4" stroke-dasharray="4 4"/>
            <text x="328" y="29" font-size="11" fill="#7dd3fc" font-weight="800">46,XY (SRY → AMH ทำลาย Müllerian · T ภายใน · DHT ภายนอก)</text>
            <g style="cursor:pointer" data-dsd="ais" opacity="${(sel === 'all' || sel === 'xy' || sel === 'ais') ? 1 : 0.25}">
              <rect x="326" y="42" width="142" height="72" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="${sel === 'ais' ? 2.5 : 1.5}"/>
              <text x="336" y="62" font-size="10.5" fill="#fff" font-weight="800">AIS (AR เสีย · XLR)</text>
              <text x="336" y="78" font-size="9.2" fill="#7dd3fc" font-weight="700">ไร้ทั้ง Müllerian/Wolffian</text>
              <text x="336" y="96" font-size="8.6" fill="#fde047">ก้อนขาหนีบ · T สูง</text>
            </g>
            <g style="cursor:pointer" data-dsd="ard5" opacity="${(sel === 'all' || sel === 'xy' || sel === 'ard5') ? 1 : 0.25}">
              <rect x="478" y="42" width="140" height="72" rx="10" fill="#0f172a" stroke="#60a5fa" stroke-width="${sel === 'ard5' ? 2.5 : 1.5}"/>
              <text x="488" y="62" font-size="10.5" fill="#fff" font-weight="800">5α-Reductase (AR)</text>
              <text x="488" y="78" font-size="9.2" fill="#bae6fd" font-weight="700">มี Wolffian · ขาด DHT</text>
              <text x="488" y="96" font-size="8.6" fill="#fde047">T:DHT ratio สูง</text>
            </g>
            <g style="cursor:pointer" data-dsd="swyer" opacity="${(sel === 'all' || sel === 'xy' || sel === 'swyer') ? 1 : 0.25}">
              <rect x="326" y="126" width="142" height="74" rx="10" fill="#0f172a" stroke="#818cf8" stroke-width="${sel === 'swyer' ? 2.5 : 1.5}"/>
              <text x="336" y="146" font-size="10.5" fill="#fff" font-weight="800">Swyer (SRY เสีย)</text>
              <text x="336" y="164" font-size="9.2" fill="#c7d2fe" font-weight="700">Streak · มีมดลูก</text>
              <text x="336" y="182" font-size="8.6" fill="#cbd5e1">ไร้ Puberty</text>
            </g>
            <g style="cursor:pointer" data-dsd="turnerkline" opacity="${(sel === 'all' || sel === 'sex' || sel === 'turnerkline') ? 1 : 0.25}">
              <rect x="478" y="126" width="140" height="74" rx="10" fill="#0f172a" stroke="#c084fc" stroke-width="${sel === 'turnerkline' ? 2.5 : 1.5}"/>
              <text x="488" y="146" font-size="10.5" fill="#fff" font-weight="800">Turner / Klinefelter</text>
              <text x="488" y="164" font-size="9.2" fill="#e9d5ff" font-weight="700">45,X (CoA/Horseshoe)</text>
              <text x="488" y="182" font-size="8.6" fill="#cbd5e1">47,XXY (อัณฑะเล็ก)</text>
            </g>
          </svg>
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-top:10px;font-size:12px;">
          <div style="display:flex;flex-wrap:wrap;gap:5px;">
            <button type="button" class="bb-pill${sel === 'all' ? ' active' : ''}" data-dsd="all">ทั้งหมด (7)</button>
            <button type="button" class="bb-pill${sel === 'xx' ? ' active' : ''}" data-dsd="xx">46,XX DSD &amp; Müllerian</button>
            <button type="button" class="bb-pill${sel === 'xy' ? ' active' : ''}" data-dsd="xy">46,XY DSD</button>
            <button type="button" class="bb-pill${sel === 'sex' ? ' active' : ''}" data-dsd="sex">Sex Chrom (45,X / 47,XXY)</button>
          </div>
          <a class="bb-link-btn" href="#/kt-repro/4">kt-repro กล่อง 4 →</a>
        </div>

        <div>
          ${filtered.map(n => `
            <div class="bb-map-card violet" style="border-left:4px solid ${n.color};">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;">
                <strong style="color:#fff;">${esc(n.name)}</strong>
                <span class="bb-badge" style="border-color:${n.color};color:${n.color};">${esc(n.chrom)}</span>
              </div>
              <div style="color:#ccfbf1;margin-top:3px;"><strong>ฮอร์โมน:</strong> ${esc(n.hormone)}</div>
              <div style="color:#cbd5e1;margin-top:2px;"><strong>ภายใน:</strong> ${esc(n.internal)} · <strong>ภายนอก:</strong> ${esc(n.external)}</div>
              <div class="bb-rev${blur}" style="color:#fef08a;margin-top:3px;"><strong>จุดออกข้อสอบ:</strong> ${esc(n.key)}</div>
            </div>
          `).join('')}
        </div>
      `;
      modalBg.classList.add('open');
    }

    // === MAP 3: OB-GYN & STI QUICK-COMPARE MAP ===
    function openQuickMapModal() {
      const cur = D.QUICK_TABS[state.quickTab] || D.QUICK_TABS.discharge;
      const blur = state.quizMode ? ' bb-blur' : '';

      modalBox.innerHTML = `
        <button type="button" class="bb-close" id="bbCloseBtn">✕</button>
        <div style="padding-right:36px;padding-bottom:10px;border-bottom:1px solid rgba(251,113,133,0.3);">
          <span class="bb-badge rose">GROUPED MAP 3 · OB-GYN &amp; STI QUICK-COMPARE MAP</span>
          <h2 style="margin:6px 0 0;font-size:1.1rem;color:#fff;">ตารางเทียบด่วน: ตกขาว · แผลอวัยวะเพศ · เลือดออกในครรภ์ · เนื้องอก &amp; Markers</h2>
        </div>

        <div class="bb-tab-grid">
          <button type="button" class="bb-tab-btn${state.quickTab === 'discharge' ? ' active' : ''}" data-qtab="discharge">1. ตกขาว (BV · Candida · Trich · GC)</button>
          <button type="button" class="bb-tab-btn${state.quickTab === 'ulcer' ? ' active' : ''}" data-qtab="ulcer">2. แผลอวัยวะเพศ (Syphilis · HSV · Chancroid)</button>
          <button type="button" class="bb-tab-btn${state.quickTab === 'bleeding' ? ' active' : ''}" data-qtab="bleeding">3. เลือดออก &lt;20 vs &gt;20 wk</button>
          <button type="button" class="bb-tab-btn${state.quickTab === 'tumors' ? ' active' : ''}" data-qtab="tumors">4. เนื้องอก (Ovary · Testis · Breast)</button>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:12px;font-size:12px;">
          <strong style="color:#fecdd3;">${esc(cur.title)}</strong>
          <a class="bb-link-btn" href="${esc(cur.ref)}">อ่าน ${esc(cur.refLabel)} →</a>
        </div>

        <div>
          ${cur.items.map(it => `
            <div class="bb-map-card hot" style="border-left:4px solid ${it.color};">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;">
                <strong style="color:#fff;">${esc(it.name)}</strong>
                <span class="bb-badge" style="border-color:${it.color};color:${it.color};">${esc(it.tag)}</span>
              </div>
              <div style="color:#ccfbf1;margin-top:3px;">${esc(it.c1)}</div>
              <div style="color:#cbd5e1;margin-top:2px;">${esc(it.c2)}</div>
              <div class="bb-rev${blur}" style="color:#fef08a;margin-top:3px;"><strong>จุดออกข้อสอบ:</strong> ${esc(it.key)}</div>
            </div>
          `).join('')}
        </div>
      `;
      modalBg.classList.add('open');
    }

    // === PREGNANT BABII RENDERERS ===
    function getPregFiltered() {
      const list = D.PREG_CARDS || [];
      if (state.pregFilter === 'all') return list;
      return list.filter(c => c.group === state.pregFilter);
    }

    function renderPregFilters() {
      const list = D.PREG_CARDS || [];
      const cnt = (g) => list.filter(c => c.group === g).length;
      const filters = [
        { k: 'all', l: `ทั้งหมด (${list.length})` },
        { k: 'pre', l: `♥ ก่อนท้อง & ฝากครรภ์ (${cnt('pre')})` },
        { k: 'preterm', l: `★ คลอดก่อนกำหนด (${cnt('preterm')})` },
        { k: 'labor', l: `◆ PIH · Eclampsia · คลอด · PPH (${cnt('labor')})` },
        { k: 'symptom', l: `△ ยาตามอาการ (${cnt('symptom')})` },
        { k: 'tera', l: `□ ห้ามจ่าย Teratogen (${cnt('tera')})` }
      ];
      const bar = el('#bbPregFilterBar');
      if (bar) bar.innerHTML = filters.map(f =>
        `<button type="button" class="bb-pill${state.pregFilter === f.k ? ' active' : ''}" data-pfilter="${f.k}">${esc(f.l)}</button>`
      ).join('');
    }

    function renderPregWings() {
      const list = getPregFiltered();
      const L = list.filter(c => c.wing === 'left');
      const R = list.filter(c => c.wing === 'right');
      const lw = el('#bbPregLeftWing');
      const rw = el('#bbPregRightWing');
      if (lw) lw.innerHTML = L.map(makeChip).join('') || '<div style="font-size:12px;color:#64748b;padding:12px;">ไม่มีรายการในตัวกรองนี้</div>';
      if (rw) rw.innerHTML = R.map(makeChip).join('') || '<div style="font-size:12px;color:#64748b;padding:12px;">ไม่มีรายการในตัวกรองนี้</div>';
      if (el('#bbPregLeftCount')) el('#bbPregLeftCount').textContent = L.length + ' รายการ';
      if (el('#bbPregRightCount')) el('#bbPregRightCount').textContent = R.length + ' รายการ';
    }

    function renderPregPins() {
      const pinsEl = el('#bbPregPins');
      if (!pinsEl) return;
      const shown = getPregFiltered();
      const laid = layoutPins(shown);
      laid.sort((a, b) => (a.c.id === state.hoveredId ? 1 : b.c.id === state.hoveredId ? -1 : 0));
      pinsEl.innerHTML = laid.map(({ c, x: bx, y: by }) => {
        const isHov = state.hoveredId === c.id;
        const r = isHov ? 20.5 : 13.8;
        const strokeCol = isHov ? '#ffffff' : (c.group === 'tera' ? '#f87171' : c.color);
        const icR = c.group === 'symptom' ? r * 0.62 : (c.group === 'preterm' || c.group === 'pre') ? r * 0.68 : c.group === 'labor' ? r * 0.74 : r - 2.4;
        const icY = c.group === 'symptom' ? by + r * 0.14 : c.group === 'pre' ? by - r * 0.06 : by;
        const inner = (D.PREG_ICONS && D.PREG_ICONS[c.icon]) || D.ICON_INNER.germ3;
        return `
          <g class="bb-body-badge" data-card="${esc(c.id)}" opacity="${isHov ? 1 : 0.96}">
            <line x1="${c.x}" y1="${c.y}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${strokeCol}" stroke-width="${isHov ? 2.2 : 1.05}" stroke-dasharray="2.5 2.5" opacity="${isHov ? 0.96 : 0.56}"/>
            <circle cx="${c.x}" cy="${c.y}" r="${isHov ? 4.4 : 2.6}" fill="${strokeCol}"/>
            ${pinFrameSvg(c.group, bx, by, r, strokeCol, isHov ? 2.4 : 1.65)}
            <svg x="${(bx - icR).toFixed(1)}" y="${(icY - icR).toFixed(1)}" width="${(icR * 2).toFixed(1)}" height="${(icR * 2).toFixed(1)}" viewBox="0 0 64 64">
              ${inner}
            </svg>
            ${isHov ? `<rect x="${(bx - 64).toFixed(1)}" y="${(by + r + 4).toFixed(1)}" width="128" height="18" rx="5" fill="#091024" stroke="${strokeCol}" stroke-width="1"/><text x="${bx.toFixed(1)}" y="${(by + r + 16).toFixed(1)}" text-anchor="middle" font-size="8.4" font-weight="700" fill="#ffffff">${esc(c.short)}</text>` : ''}
          </g>
        `;
      }).join('');
    }

    function renderSymptomPicker() {
      const syms = D.PREG_SYMPTOMS || [];
      const pillsEl = el('#bbSymPills');
      const resEl = el('#bbSymRes');
      if (!pillsEl || !resEl || !syms.length) return;
      pillsEl.innerHTML = syms.map(s =>
        `<button type="button" class="bb-pill${state.pregSymptom === s.id ? ' active' : ''}" data-psym="${esc(s.id)}">${esc(s.label)}</button>`
      ).join('');
      const cur = syms.find(s => s.id === state.pregSymptom) || syms[0];
      const blur = state.quizMode ? ' bb-blur' : '';
      resEl.innerHTML = `
        <div class="bb-sym-row safe"><strong>✅ ยาที่จ่ายได้ (1st-line):</strong> <span class="bb-rev${blur}">${esc(cur.safe)}</span></div>
        <div class="bb-sym-row watch"><strong>⚠️ ข้อควรระวัง / จุดสอบ:</strong> <span class="bb-rev${blur}">${esc(cur.watch)}</span></div>
        <div class="bb-sym-row avoid"><strong>🚫 ห้ามจ่ายเด็ดขาด:</strong> <span class="bb-rev${blur}">${esc(cur.avoid)}</span></div>
      `;
    }

    function openPregDiseaseModal() {
      const list = D.PREG_DISEASES || [];
      const f = state.pregDiseaseFilter;
      const shown = f === 'all' ? list : list.filter(x => x.group === f);
      const blur = state.quizMode ? ' bb-blur' : '';
      modalBox.innerHTML = `
        <button type="button" class="bb-close" id="bbCloseBtn">✕</button>
        <div style="padding-right:36px;padding-bottom:10px;border-bottom:1px solid rgba(251,191,36,0.3);">
          <span class="bb-badge amber">DISEASES OF PREGNANCY &amp; LABOR MAP</span>
          <h2 style="margin:6px 0 0;font-size:1.1rem;color:#fff;">แยกโรคในครรภ์ &amp; ตอนคลอด (PE · Eclampsia · HELLP · Preterm · ฉุกเฉินตอนคลอด · Postpartum)</h2>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;">
          <button type="button" class="bb-pill${f === 'all' ? ' active' : ''}" data-pdisease="all">ทั้งหมด (5 กลุ่ม)</button>
          <button type="button" class="bb-pill${f === 'htn' ? ' active' : ''}" data-pdisease="htn">PIH · PE · Eclampsia · HELLP</button>
          <button type="button" class="bb-pill${f === 'labor' ? ' active' : ''}" data-pdisease="labor">Preterm &amp; ฉุกเฉินตอนคลอด</button>
          <button type="button" class="bb-pill${f === 'post' ? ' active' : ''}" data-pdisease="post">หลังคลอด (PPH · ติดเชื้อ)</button>
          <button type="button" class="bb-pill${f === 'med' ? ' active' : ''}" data-pdisease="med">โรคเฉพาะครรภ์ (GDM · ICP · AFLP)</button>
        </div>
        <div>
          ${shown.map(d => `
            <div class="bb-map-card gold" style="border-left:4px solid ${d.color};">
              <strong style="color:#fff;font-size:13px;">${esc(d.name)}</strong>
              <div style="color:#ccfbf1;margin-top:4px;"><strong>เกณฑ์แยกโรค:</strong> ${esc(d.criteria)}</div>
              <div class="bb-rev${blur}" style="color:#e2e8f0;margin-top:4px;"><strong>การรักษา &amp; ยาหลัก:</strong> ${esc(d.rx)}</div>
              <div class="bb-rev${blur}" style="color:#fef08a;margin-top:4px;"><strong>กับดักข้อสอบ:</strong> ${esc(d.trap)}</div>
            </div>
          `).join('')}
        </div>
      `;
      modalBg.classList.add('open');
    }

    function openPregQuizModal() {
      const qs = D.PREG_QUIZ || [];
      if (!qs.length) return;
      const done = state.quizIdx >= qs.length;
      if (done) {
        modalBox.innerHTML = `
          <button type="button" class="bb-close" id="bbCloseBtn">✕</button>
          <div style="text-align:center;padding:18px 8px;">
            <span class="bb-badge">PREGNANT BABII MINI-QUIZ</span>
            <h2 style="margin:12px 0 6px;color:#fff;">ทำครบ ${qs.length} ข้อแล้ว!</h2>
            <div style="font-size:2rem;font-weight:800;color:#86efac;">${state.quizScore} / ${qs.length} คะแนน</div>
            <p style="color:#cbd5e1;font-size:13px;">ทวนซ้ำได้ตลอดจนจำแม่นทุกตัวก่อนเข้าห้องสอบ!</p>
            <button type="button" class="bb-btn is-on-teal" data-qreset="1" style="margin-top:8px;padding:8px 18px;">เริ่มทำใหม่ →</button>
          </div>
        `;
        modalBg.classList.add('open');
        return;
      }
      const cur = qs[state.quizIdx];
      const picked = state.quizPicked;
      modalBox.innerHTML = `
        <button type="button" class="bb-close" id="bbCloseBtn">✕</button>
        <div style="padding-right:36px;padding-bottom:10px;border-bottom:1px solid rgba(134,239,172,0.3);">
          <span class="bb-badge">MINI-QUIZ · ข้อ ${state.quizIdx + 1} / ${qs.length} · คะแนน ${state.quizScore}</span>
          <h2 style="margin:8px 0 0;font-size:1.05rem;color:#fff;line-height:1.45;">${esc(cur.q)}</h2>
        </div>
        <div style="margin-top:10px;">
          ${cur.opts.map((opt, idx) => {
            let cls = '';
            if (picked !== null) {
              if (idx === cur.ans) cls = ' is-right';
              else if (idx === picked) cls = ' is-wrong';
            }
            return `<button type="button" class="bb-quiz-opt${cls}" data-qopt="${idx}" ${picked !== null ? 'disabled' : ''}>${String.fromCharCode(65 + idx)}. ${esc(opt)}</button>`;
          }).join('')}
        </div>
        ${picked !== null ? `
          <div class="bb-card-sec ${picked === cur.ans ? 'sign' : 'trap'}" style="margin-top:12px;">
            <div class="bb-sec-lbl" style="color:${picked === cur.ans ? '#86efac' : '#fde047'};">${picked === cur.ans ? '✅ ถูกต้อง!' : '❌ ยังไม่ใช่ — จำจุดนี้ไว้!'}</div>
            <div>${esc(cur.exp)}</div>
          </div>
          <div style="display:flex;justify-content:flex-end;margin-top:12px;">
            <button type="button" class="bb-btn is-on-teal" data-qnext="1">${state.quizIdx + 1 < qs.length ? 'ข้อถัดไป →' : 'ดูสรุปคะแนน →'}</button>
          </div>
        ` : ''}
      `;
      modalBg.classList.add('open');
    }

    function syncPageDom() {
      const isPreg = state.page === 'pregnant';
      el('#bbAtlasPage').style.display = isPreg ? 'none' : '';
      el('#bbPregPage').style.display = isPreg ? '' : 'none';
      container.querySelectorAll('.bb-atlas-only').forEach(x => x.style.display = isPreg ? 'none' : '');
      container.querySelectorAll('[data-bb-page]').forEach(b => b.classList.toggle('active', b.dataset.bbPage === state.page));
    }

    function renderAll() {
      syncPageDom();
      renderFilters();
      renderWings();
      renderBodyPins();
      renderAtlas();
      renderPregFilters();
      renderPregWings();
      renderPregPins();
      renderSymptomPicker();
    }

    // Event Delegation
    container.addEventListener('click', (e) => {
      const pTab = e.target.closest('[data-bb-page]');
      if (pTab) {
        state.page = pTab.dataset.bbPage;
        state.hoveredId = null;
        hideHoverCard();
        renderAll();
        return;
      }

      const pfBtn = e.target.closest('[data-pfilter]');
      if (pfBtn) {
        state.pregFilter = pfBtn.dataset.pfilter;
        renderPregFilters();
        renderPregWings();
        renderPregPins();
        return;
      }

      const psBtn = e.target.closest('[data-psym]');
      if (psBtn) {
        state.pregSymptom = psBtn.dataset.psym;
        renderSymptomPicker();
        return;
      }

      if (e.target.closest('#bbPregDiseaseBtn')) {
        state.pregDiseaseFilter = 'all';
        openPregDiseaseModal();
        return;
      }

      const pdBtn = e.target.closest('[data-pdisease]');
      if (pdBtn) {
        state.pregDiseaseFilter = pdBtn.dataset.pdisease;
        openPregDiseaseModal();
        return;
      }

      if (e.target.closest('#bbPregQuizBtn')) {
        openPregQuizModal();
        return;
      }

      const qOpt = e.target.closest('[data-qopt]');
      if (qOpt && state.quizPicked === null) {
        const pick = parseInt(qOpt.dataset.qopt, 10);
        state.quizPicked = pick;
        if (pick === D.PREG_QUIZ[state.quizIdx].ans) state.quizScore++;
        openPregQuizModal();
        return;
      }

      if (e.target.closest('[data-qnext]')) {
        state.quizIdx++;
        state.quizPicked = null;
        openPregQuizModal();
        return;
      }

      if (e.target.closest('[data-qreset]')) {
        state.quizIdx = 0;
        state.quizScore = 0;
        state.quizPicked = null;
        openPregQuizModal();
        return;
      }

      const vBtn = e.target.closest('[data-view]');
      if (vBtn) {
        state.view = vBtn.dataset.view;
        syncViewDom();
        renderAll();
        return;
      }

      const lBtn = e.target.closest('[data-layer]');
      if (lBtn) {
        const k = lBtn.dataset.layer;
        state.layers[k] = !state.layers[k];
        const onCls = { germ: 'is-on-teal', anat: 'is-on-rose', hormone: 'is-on-amber', vessel: 'is-on-red' };
        lBtn.classList.toggle(onCls[k], state.layers[k]);
        if (k === 'germ') el('#bbLayerGerm').classList.toggle('hidden-layer', !state.layers[k]);
        if (k === 'anat') el('#bbLayerAnat').classList.toggle('hidden-layer', !state.layers[k]);
        if (k === 'hormone') el('#bbLayerHormone').classList.toggle('hidden-layer', !state.layers[k]);
        if (k === 'vessel') el('#bbLayerVessel').classList.toggle('hidden-layer', !state.layers[k]);
        renderBodyPins();
        renderAtlas();
        return;
      }

      if (e.target.closest('#bbQuizBtn')) {
        state.quizMode = !state.quizMode;
        const b = el('#bbQuizBtn');
        b.textContent = state.quizMode ? 'ซ่อนเฉลย: เปิด' : 'ซ่อนเฉลย: ปิด';
        b.classList.toggle('is-on-amber', state.quizMode);
        renderSymptomPicker();
        return;
      }

      const fBtn = e.target.closest('[data-filter]');
      if (fBtn) {
        state.filter = fBtn.dataset.filter;
        renderAll();
        return;
      }

      if (e.target.closest('#bbGermMapBtn')) {
        state.germSelected = 'all';
        state.weekSelected = 'all';
        openGermMapModal();
        return;
      }
      if (e.target.closest('#bbDsdMapBtn')) {
        state.dsdSelected = 'all';
        openDsdMapModal();
        return;
      }
      if (e.target.closest('#bbQuickMapBtn')) {
        openQuickMapModal();
        return;
      }

      const cardEl = e.target.closest('[data-card]');
      if (cardEl) {
        hideHoverCard();
        openCardModal(cardEl.dataset.card);
        return;
      }

      if (e.target === modalBg || e.target.closest('#bbCloseBtn') || e.target.closest('a.bb-link-btn')) {
        modalBg.classList.remove('open');
        return;
      }

      const jumpBtn = e.target.closest('[data-jump]');
      if (jumpBtn) {
        openCardModal(jumpBtn.dataset.jump);
        return;
      }

      const gEl = e.target.closest('[data-germ]');
      if (gEl) {
        const v = gEl.dataset.germ;
        state.germSelected = (v === 'all' || state.germSelected === v) ? 'all' : v;
        openGermMapModal();
        return;
      }

      const wEl = e.target.closest('[data-week]');
      if (wEl) {
        state.weekSelected = wEl.dataset.week;
        openGermMapModal();
        return;
      }

      const dEl = e.target.closest('[data-dsd]');
      if (dEl) {
        const v = dEl.dataset.dsd;
        state.dsdSelected = (v === 'all' || state.dsdSelected === v) ? 'all' : v;
        openDsdMapModal();
        return;
      }

      const qEl = e.target.closest('[data-qtab]');
      if (qEl) {
        state.quickTab = qEl.dataset.qtab;
        openQuickMapModal();
        return;
      }

      const rev = e.target.closest('.bb-rev');
      if (rev) rev.classList.toggle('revealed');
    });

    container.addEventListener('mouseover', (e) => {
      const cardEl = e.target.closest('[data-card]');
      const id = cardEl ? cardEl.dataset.card : null;
      if (id !== state.hoveredId) {
        state.hoveredId = id;
        const c = allCards().find(x => x.id === id);
        const lbl = c ? `${c.short} · ${c.sub}` : 'เลื่อนเมาส์แตะไอคอนเพื่ออ่านทันที · คลิกเพื่อเปิด Pop-up';
        if (el('#bbHoverLbl')) el('#bbHoverLbl').textContent = lbl;
        if (el('#bbPregHoverLbl')) el('#bbPregHoverLbl').textContent = lbl;
        if (state.page === 'pregnant') renderPregPins();
        else renderBodyPins();
        container.querySelectorAll('.bb-chip').forEach(ch => ch.classList.toggle('is-hovered', ch.dataset.card === id));
        if (c) showHoverCard(c);
        else hideHoverCard();
      }
    });

    container.addEventListener('mouseleave', () => {
      state.hoveredId = null;
      hideHoverCard();
      if (el('#bbHoverLbl')) el('#bbHoverLbl').textContent = 'เลื่อนเมาส์แตะไอคอนเพื่ออ่านทันที · คลิกเพื่อเปิด Pop-up';
      if (el('#bbPregHoverLbl')) el('#bbPregHoverLbl').textContent = 'เลื่อนเมาส์แตะไอคอนเพื่ออ่านทันที · คลิกเพื่อเปิด Pop-up';
      container.querySelectorAll('.bb-chip.is-hovered').forEach(ch => ch.classList.remove('is-hovered'));
      if (state.page === 'pregnant') renderPregPins();
      else renderBodyPins();
    });

    // ESC key closes modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalBg.classList.contains('open')) {
        modalBg.classList.remove('open');
      }
    });

    function syncViewDom() {
      container.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('is-on-teal', b.dataset.view === state.view));
      container.querySelectorAll('.bb-emb').forEach(g => g.style.display = state.view === 'embryo' ? '' : 'none');
      container.querySelectorAll('.bb-rep').forEach(g => g.style.display = state.view === 'repro' ? '' : 'none');
      el('#bbViewTag').textContent = state.view === 'embryo'
        ? 'EMBRYO · มุมคัพภวิทยา & ตัวอ่อน'
        : 'REPRO & OB-GYN · มุมระบบสืบพันธุ์ & การตั้งครรภ์';
    }

    syncViewDom();
    renderAll();
  }

  window.BABIE_VIEW = { renderBabiePage };
})();
