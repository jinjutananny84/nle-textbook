/* Binge — Interactive Minimalist Ida GI & Hepatobiliary Map & Visual Mnemonic Pop-up View */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function renderBingePage(container, ctx) {
    const D = window.BINGE_DATA;
    if (!D) {
      container.innerHTML = '<p class="empty">กำลังโหลดข้อมูล Binge…</p>';
      return;
    }

    const state = {
      view: 'exterior',
      layers: { tube: true, hepato: true, hormone: true, vessel: true },
      filter: 'all',
      quizMode: false,
      hoveredId: null,
      hbvSelected: 'all',
      lftSelected: 'all',
      foodSelected: 'all',
      mechSelected: 'all',
      orgSelected: 'all',
      gutSelected: 'all',
      anatTab: 'gut'
    };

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

    const iconSvg = (key, size) => `<svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">${D.ICON_INNER[key] || D.ICON_INNER.pud}</svg>`;

    container.innerHTML = `
      <div class="bg-wrap">
        <div class="bg-shell">
          <div class="bg-topbar">
            <div class="bg-brand">
              <div class="bg-emblem">
                <svg viewBox="0 0 36 36" width="28" height="28" aria-hidden="true">
                  <path d="M5,26 C3.5,19 5.5,10 13,8 C19,6.5 27,8.5 32,12 C34,13.5 34.5,16.5 31.5,18.2 C28.5,19.8 25.5,21 23,21.8 C20.5,22.8 18,25.5 14,27.5 C9.5,29.5 5.8,28.5 5,26 Z" fill="#d97706" stroke="#fde68a" stroke-width="1.8"/>
                  <path d="M23.5,8.2 C24.3,12.5 24.2,17.2 22.8,21.6" fill="none" stroke="#fde68a" stroke-width="1.6" stroke-linecap="round"/>
                  <circle cx="13.2" cy="17.2" r="1.7" fill="#fde68a"/>
                  <circle cx="19.2" cy="17.2" r="1.7" fill="#fde68a"/>
                </svg>
              </div>
              <div>
                <div class="bg-title-row">
                  <h1 class="bg-title">BINGE</h1>
                  <span class="bg-badge">B8 GI &amp; Hepatobiliary · 32 โรคภาพจำ + 4 เลเยอร์ + 3 แผนภาพรวม</span>
                </div>
                <p class="bg-sub">ชี้เมาส์เพื่ออ่านรายละเอียดทันที หรือคลิกไอคอนภาพจำบนชุดอวัยวะ GI Ida / แถบซ้าย-ขวา เพื่อเปิด Pop-up (B8 · 36 กล่อง)</p>
              </div>
            </div>

            <div class="bg-controls">
              <div class="bg-seg">
                <button type="button" class="bg-btn is-on-teal" data-view="exterior">มุมภายนอก &amp; หลอดเลือด/น้ำดี</button>
                <button type="button" class="bg-btn" data-view="interior">ผ่ากลาง GI &amp; เยื่อบุ</button>
              </div>
              <button type="button" class="bg-btn is-on-teal" data-layer="tube">1.ท่อ GI/Embryo</button>
              <button type="button" class="bg-btn is-on-rose" data-layer="hepato">2.ตับ/น้ำดี/ตับอ่อน</button>
              <button type="button" class="bg-btn is-on-amber" data-layer="hormone">3.ฮอร์โมน/ดูดซึม</button>
              <button type="button" class="bg-btn is-on-red" data-layer="vessel">4.หลอดเลือด/Portal</button>
              <button type="button" class="bg-btn" id="bgQuizBtn">ซ่อนเฉลย: ปิด</button>
            </div>
          </div>

          <div class="bg-filters">
            <div class="bg-filter-pills" id="bgFilterBar"></div>
            <div style="font-size:11px;color:#94a3b8;">กรอบสีทอง = ออกข้อสอบ MDCU แล้ว (B8)</div>
          </div>

          <div class="bg-grid">
            <!-- Left Wing -->
            <div>
              <div class="bg-wing-head left"><span>♥ Anatomy · Embryo · ◆ Upper GI &amp; Pancreas</span><span id="bgLeftCount"></span></div>
              <div class="bg-wing-grid" id="bgLeftWing"></div>
            </div>

            <!-- Center GI Ida Stage -->
            <div class="bg-stage">
              <div class="bg-stage-top">
                <span class="bg-view-tag" id="bgViewTag">EXTERIOR · มุมภายนอก &amp; หลอดเลือด/ทางเดินน้ำดี</span>
                <span class="bg-hover-lbl" id="bgHoverLbl">เลื่อนเมาส์แตะไอคอนเพื่ออ่านทันที · คลิกเพื่อเปิด Pop-up</span>
              </div>

              <svg class="bg-svg" viewBox="0 0 460 630" id="bgGiSvg">
                <defs>
                  <filter id="bgGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="3.2" result="blur"/>
                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                  </filter>
                  <filter id="bgSoftAura" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="16" result="blur"/>
                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                  </filter>
                  <filter id="bgGoldGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="2.4" result="blur"/>
                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                  </filter>
                  <linearGradient id="bgHatL" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#99f6e4"/><stop offset="100%" stop-color="#2dd4bf"/>
                  </linearGradient>
                  <linearGradient id="bgHatR" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#2dd4bf"/><stop offset="100%" stop-color="#0d9488"/>
                  </linearGradient>
                  <linearGradient id="bgLiverGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#fb923c" stop-opacity="0.92"/>
                    <stop offset="60%" stop-color="#d97706" stop-opacity="0.88"/>
                    <stop offset="100%" stop-color="#92400e" stop-opacity="0.9"/>
                  </linearGradient>
                  <linearGradient id="bgStomachGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#fecdd3" stop-opacity="0.95"/>
                    <stop offset="55%" stop-color="#fb7185" stop-opacity="0.88"/>
                    <stop offset="100%" stop-color="#e11d48" stop-opacity="0.88"/>
                  </linearGradient>
                  <linearGradient id="bgColonGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#5eead4" stop-opacity="0.34"/>
                    <stop offset="100%" stop-color="#0d9488" stop-opacity="0.45"/>
                  </linearGradient>
                  <linearGradient id="bgSmallGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#fde68a" stop-opacity="0.32"/>
                    <stop offset="100%" stop-color="#f59e0b" stop-opacity="0.28"/>
                  </linearGradient>
                  <linearGradient id="bgIntBg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#192848" stop-opacity="0.96"/>
                    <stop offset="100%" stop-color="#0c152b" stop-opacity="0.98"/>
                  </linearGradient>
                </defs>

                <!-- Twinkling Monument Valley Stars -->
                <g aria-hidden="true">
                  <path class="bg-star" d="M56,64 l2.2,5.5 5.5,2.2 -5.5,2.2 -2.2,5.5 -2.2,-5.5 -5.5,-2.2 5.5,-2.2 Z" fill="#fde047"/>
                  <path class="bg-star" d="M404,78 l2,5 5,2 -5,2 -2,5 -2,-5 -5,-2 5,-2 Z" fill="#5eead4" style="animation-delay:1.1s"/>
                  <path class="bg-star" d="M36,274 l1.8,4.2 4.2,1.8 -4.2,1.8 -1.8,4.2 -1.8,-4.2 -4.2,-1.8 4.2,-1.8 Z" fill="#f472b6" style="animation-delay:2.0s"/>
                  <path class="bg-star" d="M422,324 l1.8,4.2 4.2,1.8 -4.2,1.8 -1.8,4.2 -1.8,-4.2 -4.2,-1.8 4.2,-1.8 Z" fill="#a78bfa" style="animation-delay:0.8s"/>
                  <path class="bg-star" d="M68,524 l1.6,3.8 3.8,1.6 -3.8,1.6 -1.6,3.8 -1.6,-3.8 -3.8,-1.6 3.8,-1.6 Z" fill="#38bdf8" style="animation-delay:1.6s"/>
                </g>

                <!-- Isometric Diamond Pedestal -->
                <g transform="translate(0, -2)">
                  <ellipse cx="230" cy="598" rx="102" ry="11" fill="#020617" opacity="0.55"/>
                  <polygon points="230,556 312,582 230,608 148,582" fill="#5eead4" opacity="0.9"/>
                  <polygon points="230,563 296,582 230,601 164,582" fill="#17254a"/>
                  <polygon points="148,582 230,608 230,614 148,588" fill="#2dd4bf" opacity="0.85"/>
                  <polygon points="312,582 230,608 230,614 312,588" fill="#0f766e" opacity="0.85"/>
                </g>

                <!-- Soft Luminous Aura Behind GI Cluster -->
                <ellipse cx="230" cy="336" rx="120" ry="165" fill="#fb923c" opacity="0.11" filter="url(#bgSoftAura)"/>
                <ellipse cx="230" cy="390" rx="110" ry="135" fill="#5eead4" opacity="0.1" filter="url(#bgSoftAura)"/>

                <!-- IDA MINT CONE HAT ON TOP OF ESOPHAGUS -->
                <g filter="url(#bgGlow)" transform="translate(0, 4)">
                  <polygon points="236,14 206,76 236,76" fill="url(#bgHatL)"/>
                  <polygon points="236,14 266,76 236,76" fill="url(#bgHatR)"/>
                  <ellipse cx="236" cy="76" rx="30" ry="5" fill="#99f6e4" opacity="0.55"/>
                </g>

                <!-- GI & HEPATOBILIARY ORGAN CLUSTER (ANATOMICALLY PROPORTIONED + CUTE IDA STYLE) -->
                <g class="bg-organ-breathe">

                  <!-- LAYER 4 (BACK): AORTA (CELIAC / SMA / IMA) & PORTAL VEIN -->
                  <g id="bgLayerVesselBack" class="bg-layer">
                    <!-- Abdominal Aorta Spine -->
                    <path d="M236,148 L236,488" stroke="#ef4444" stroke-width="10" stroke-linecap="round" opacity="0.5"/>
                    <!-- Celiac (T12) -->
                    <circle cx="236" cy="244" r="4.5" fill="#fde047"/>
                    <path d="M236,244 C216,238 196,238 180,242 M236,244 C264,238 298,236 324,244" fill="none" stroke="#f87171" stroke-width="3" stroke-linecap="round"/>
                    <!-- SMA (L1) -->
                    <circle cx="236" cy="316" r="4.5" fill="#5eead4"/>
                    <path d="M236,316 C214,344 182,380 156,422 M236,316 C250,352 262,390 264,432" fill="none" stroke="#fb7185" stroke-width="2.8" stroke-dasharray="4 2"/>
                    <!-- IMA (L3) -->
                    <circle cx="236" cy="416" r="4.5" fill="#a78bfa"/>
                    <path d="M236,416 C264,404 290,392 310,378 M236,416 C254,446 258,482 232,516" fill="none" stroke="#c084fc" stroke-width="2.8" stroke-dasharray="4 2"/>
                    <!-- Portal Vein (SMV + Splenic -> Liver) -->
                    <path d="M214,424 L214,306 L194,250" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round" opacity="0.72"/>
                    <path d="M322,250 C286,282 248,296 214,306" fill="none" stroke="#38bdf8" stroke-width="3.8" stroke-linecap="round" opacity="0.65"/>
                    <g class="bg-ext">
                      <text x="246" y="242" font-size="7.8" fill="#fde047" font-weight="800">Celiac T12</text>
                      <text x="246" y="320" font-size="7.8" fill="#5eead4" font-weight="800">SMA L1</text>
                      <text x="246" y="420" font-size="7.8" fill="#ddd6fe" font-weight="800">IMA L3</text>
                    </g>
                  </g>

                  <!-- LAYER 1: GI TUBE (ESOPHAGUS, J-STOMACH, C-DUODENUM, SINUOUS SMALL BOWEL & HAUSTRA COLON) -->
                  <g id="bgLayerTube" class="bg-layer">
                    <!-- Retroperitoneal Dashed Boundary -->
                    <rect x="124" y="176" width="214" height="346" rx="38" fill="#5eead4" fill-opacity="0.035" stroke="#5eead4" stroke-width="1.5" stroke-dasharray="6 4" stroke-opacity="0.45"/>

                    <!-- Esophagus (slender anatomical tube curving into cardia) -->
                    <path d="M229,82 L229,182 C229,198 238,208 248,214 L257,204 C248,199 243,190 243,178 L243,82 Z"
                          fill="#1e293b" stroke="#99f6e4" stroke-width="2"/>
                    <line x1="227" y1="196" x2="253" y2="206" stroke="#fde047" stroke-width="2.2" stroke-dasharray="3 2"/>

                    <!-- LARGE INTESTINE (SCALLOPED HAUSTRA COLON: Cecum -> Asc -> Sagging Transverse -> Desc -> S-Sigmoid -> Rectum) -->
                    <g>
                      <!-- Colon soft outer silhouette with real haustra pouches -->
                      <path d="M148,472
                               C134,468 134,450 144,444 C135,436 135,418 145,412 C136,404 136,386 146,380 C137,370 138,350 154,344
                               C164,336 184,338 190,348 C200,340 220,342 228,352 C238,344 258,342 268,350 C278,338 298,334 312,344
                               C328,350 330,368 320,378 C329,386 329,404 320,412 C328,420 328,438 318,446 C326,456 324,474 308,480
                               C298,494 276,496 266,488 C254,496 244,504 244,518 L244,544
                               C244,552 218,552 218,544 L218,514 C218,492 234,476 258,472 C276,470 292,468 296,456
                               C294,446 296,432 298,424 C294,414 295,398 298,390 C294,380 294,368 290,364
                               C278,370 260,372 248,366 C236,374 216,374 204,366 C192,372 174,368 168,362
                               C166,374 166,390 164,400 C168,410 168,426 164,436 C168,446 168,464 160,474
                               C156,480 150,476 148,472 Z"
                            fill="url(#bgColonGrad)" stroke="#5eead4" stroke-width="2" stroke-linejoin="round"/>
                      <!-- Subtle haustra crease lines & taenia coli -->
                      <path d="M148,444 Q156,444 162,440 M148,412 Q156,412 162,408 M148,380 Q156,380 162,376
                               M190,350 Q190,358 194,364 M228,354 Q228,362 232,368 M268,350 Q266,358 262,364
                               M318,378 Q310,378 302,380 M318,412 Q310,412 302,414 M316,446 Q308,446 300,446"
                            fill="none" stroke="#99f6e4" stroke-width="1.3" stroke-linecap="round" opacity="0.6"/>
                      <!-- Cute Appendix at Cecum -->
                      <path d="M149,475 C140,485 142,499 152,501 C158,502 161,496 156,492 C151,490 151,484 156,478"
                            fill="#2dd4bf" fill-opacity="0.45" stroke="#5eead4" stroke-width="1.8" stroke-linecap="round"/>
                    </g>

                    <!-- C-SHAPED DUODENUM (wrapping snugly around Pancreas head) -->
                    <path d="M234,284 C208,284 196,296 196,316 C196,336 210,348 232,348 L244,348"
                          fill="none" stroke="#ea580c" stroke-width="16" stroke-linecap="round" opacity="0.72"/>
                    <path d="M234,284 C208,284 196,296 196,316 C196,336 210,348 232,348 L244,348"
                          fill="none" stroke="#fdba74" stroke-width="12" stroke-linecap="round" opacity="0.75"/>

                    <!-- SMALL INTESTINE (Organic packed sinuous loops inside Colon frame) -->
                    <g>
                      <path d="M244,358 C264,358 286,368 282,382 C278,396 254,386 232,388 C210,390 182,374 178,390 C174,406 202,408 228,408 C254,408 286,404 286,420 C286,436 258,430 232,430 C206,430 176,422 174,438 C172,454 204,454 232,454 C258,454 282,452 276,466 C270,478 242,472 216,472 C192,472 174,462 162,458"
                            fill="none" stroke="#f59e0b" stroke-width="17" stroke-linecap="round" stroke-linejoin="round" opacity="0.34"/>
                      <path d="M244,358 C264,358 286,368 282,382 C278,396 254,386 232,388 C210,390 182,374 178,390 C174,406 202,408 228,408 C254,408 286,404 286,420 C286,436 258,430 232,430 C206,430 176,422 174,438 C172,454 204,454 232,454 C258,454 282,452 276,466 C270,478 242,472 216,472 C192,472 174,462 162,458"
                            fill="none" stroke="#fde68a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.72"/>
                    </g>

                    <!-- J-SHAPED STOMACH (Fundus + Greater/Lesser Curvature + Antrum/Pylorus) -->
                    <g class="bg-ext" filter="url(#bgGlow)">
                      <path d="M248,214 C258,196 284,196 298,210 C316,228 318,262 300,284 C284,302 254,304 232,292 C226,288 226,278 234,276 C250,274 260,266 260,254 C260,240 250,226 248,214 Z"
                            fill="url(#bgStomachGrad)" stroke="#ffe4e6" stroke-width="2.1"/>
                      <!-- Cute Minimalist Ida Eyes (no white glint, preserved!) -->
                      <circle cx="272" cy="248" r="4.6" fill="#0f172a"/>
                      <circle cx="293" cy="248" r="4.6" fill="#0f172a"/>
                      <text x="278" y="282" text-anchor="middle" font-size="8.2" fill="#fff" opacity="0.88" font-weight="800">Stomach</text>
                    </g>

                    <!-- INTERIOR CUTAWAY VIEW (GI LUMEN & MUCOSA) -->
                    <g class="bg-int" style="display:none">
                      <path d="M248,214 C258,196 284,196 298,210 C316,228 318,262 300,284 C284,302 254,304 232,292 C226,288 226,278 234,276 C250,274 260,266 260,254 C260,240 250,226 248,214 Z"
                            fill="url(#bgIntBg)" stroke="#fb7185" stroke-width="2.6" filter="url(#bgGlow)"/>
                      <!-- Gastric Rugae folds along greater curvature -->
                      <path d="M268,218 Q284,234 274,262 M284,218 Q300,240 286,272 M296,232 Q306,254 290,280"
                            fill="none" stroke="#fda4af" stroke-width="1.8" stroke-linecap="round" opacity="0.72"/>
                      <!-- Cute small eyes on top of cutaway stomach -->
                      <circle cx="272" cy="209" r="2.5" fill="#ffffff"/>
                      <circle cx="286" cy="209" r="2.5" fill="#ffffff"/>
                      <circle cx="272" cy="209" r="1.3" fill="#0f172a"/>
                      <circle cx="286" cy="209" r="1.3" fill="#0f172a"/>
                      <!-- Mucosa / Absorption Labels -->
                      <text x="236" y="148" text-anchor="middle" font-size="8.2" fill="#bae6fd" font-weight="800">Esophagus</text>
                      <text x="238" y="191" text-anchor="middle" font-size="7.4" fill="#fde047" font-weight="800">LES / Z-line</text>
                      <text x="204" y="320" text-anchor="middle" font-size="7.8" fill="#fed7aa" font-weight="800">D2 (Fe)</text>
                      <text x="232" y="398" text-anchor="middle" font-size="8.2" fill="#fef08a" font-weight="800">Jejunum (Folate)</text>
                      <text x="224" y="444" text-anchor="middle" font-size="8.2" fill="#5eead4" font-weight="800">Ileum (B12·Bile)</text>
                      <!-- Pectinate Line Marker -->
                      <line x1="216" y1="530" x2="246" y2="530" stroke="#f472b6" stroke-width="2.6" stroke-dasharray="3 2"/>
                      <text x="231" y="544" text-anchor="middle" font-size="8" fill="#fbcfe8" font-weight="800">Pectinate Line</text>
                    </g>
                  </g>

                  <!-- LAYER 2: LIVER (PROPER R+L LOBES + FALCIFORM), GALLBLADDER/CBD, LOBULATED PANCREAS & BEAN SPLEEN -->
                  <g id="bgLayerHepato" class="bg-layer">
                    <!-- Gallbladder + Cystic Duct + CBD (tucked under Right lobe of Liver) -->
                    <path d="M180,264 C168,274 166,292 178,295 C189,297 194,282 188,268 Z" fill="#22c55e" stroke="#86efac" stroke-width="1.8"/>
                    <path d="M188,268 L206,282 L206,314" fill="none" stroke="#4ade80" stroke-width="2.8" stroke-linecap="round"/>
                    <text x="158" y="294" font-size="8" fill="#86efac" font-weight="800">GB</text>

                    <!-- Liver: Large Anatomical Wedge (Right Lobe dome + Left Lobe tapering across upper stomach + Falciform Ligament) -->
                    <path d="M134,274 C128,244 134,202 166,188 C192,178 228,186 254,198 C264,202 268,214 256,222 C242,230 232,236 220,238 C210,242 198,256 178,266 C158,276 138,284 134,274 Z"
                          fill="url(#bgLiverGrad)" stroke="#fde68a" stroke-width="2.1" filter="url(#bgGlow)"/>
                    <!-- Falciform ligament separating Right & Left lobe -->
                    <path d="M218,186 C222,202 222,222 216,238" fill="none" stroke="#fef08a" stroke-width="3.6" stroke-linecap="round" opacity="0.82"/>
                    <path d="M148,208 C142,216 140,226 140,236" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity="0.45"/>
                    <!-- Cute Yellow Ida Eyes on Liver (matching liver outline #fde68a) -->
                    <circle cx="167" cy="224" r="4.5" fill="#fde68a"/>
                    <circle cx="190" cy="224" r="4.5" fill="#fde68a"/>
                    <text x="178" y="247" text-anchor="middle" font-size="9.5" fill="#fff" font-weight="800">Liver</text>

                    <!-- Lobulated Cloud-Shaped Pancreas (Head in Duodenum C-loop -> Body -> Tail reaching Spleen) -->
                    <path d="M210,324 C202,316 206,300 220,298 C228,292 242,292 250,298 C260,291 274,292 282,298 C292,292 308,292 314,300 C318,308 308,318 296,318 C286,324 272,324 264,322 C254,330 238,332 228,328 C220,334 212,330 210,324 Z"
                          fill="#fde047" fill-opacity="0.82" stroke="#fef9c3" stroke-width="1.8" stroke-linejoin="round"/>
                    <!-- Main pancreatic duct (Wirsung) -->
                    <path d="M214,314 Q260,311 304,304" fill="none" stroke="#b45309" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.7"/>
                    <text x="260" y="315" text-anchor="middle" font-size="8" fill="#0f172a" font-weight="900">Pancreas</text>

                    <!-- Anatomical Bean-Shaped Spleen (nestled beside Stomach Fundus & Pancreas Tail) -->
                    <path d="M322,218 C338,216 348,236 344,258 C340,276 324,278 318,264 C315,256 321,248 318,240 C315,232 316,220 322,218 Z"
                          fill="#a855f7" fill-opacity="0.82" stroke="#e9d5ff" stroke-width="1.8"/>
                    <text x="331" y="248" text-anchor="middle" font-size="7.6" fill="#fff" font-weight="800">Spleen</text>
                  </g>

                  <!-- LAYER 3: HORMONES, ACID & ABSORPTION SIGNALS -->
                  <g id="bgLayerHormone" class="bg-layer" filter="url(#bgGoldGlow)">
                    <!-- Parietal Acid Spark -->
                    <circle cx="282" cy="224" r="9.5" fill="#fde047" fill-opacity="0.2" stroke="#fde047" stroke-width="1.5" stroke-dasharray="3 2"/>
                    <text x="282" y="227" text-anchor="middle" font-size="7.8" fill="#fef08a" font-weight="900">H+</text>
                    <!-- CCK / Secretin Signal at Duodenum -->
                    <circle cx="204" cy="316" r="6.5" fill="#5eead4" fill-opacity="0.3" stroke="#5eead4" stroke-width="1.6"/>
                    <path d="M198,308 Q188,298 184,288" fill="none" stroke="#fde047" stroke-width="1.8" stroke-dasharray="2 2"/>
                    <!-- Terminal Ileum B12/Bile Salt Star -->
                    <circle cx="168" cy="458" r="7" fill="#fbbf24" fill-opacity="0.32" stroke="#fde047" stroke-width="1.6"/>
                    <text x="168" y="461" text-anchor="middle" font-size="6.8" fill="#fff" font-weight="900">B12</text>
                  </g>

                  <!-- LAYER 4 (FRONT): WATERSHED AREAS & PORTOSYSTEMIC SHUNTS -->
                  <g id="bgLayerVesselFront" class="bg-layer">
                    <!-- Griffith's Point (Splenic Flexure) -->
                    <circle cx="314" cy="346" r="10.5" fill="#ef4444" fill-opacity="0.32" stroke="#fde047" stroke-width="1.8" stroke-dasharray="3 2"/>
                    <!-- Sudeck's Point (Rectosigmoid) -->
                    <circle cx="242" cy="492" r="9.5" fill="#ef4444" fill-opacity="0.32" stroke="#fde047" stroke-width="1.8" stroke-dasharray="3 2"/>
                    <!-- Esophageal Varices Shunt -->
                    <path d="M229,188 Q236,182 243,188" fill="none" stroke="#38bdf8" stroke-width="2.6"/>
                    <g class="bg-ext">
                      <text x="314" y="330" text-anchor="middle" font-size="7.5" fill="#fde047" font-weight="800">Griffith</text>
                      <text x="272" y="510" text-anchor="middle" font-size="7.5" fill="#fde047" font-weight="800">Sudeck</text>
                    </g>
                  </g>
                </g>

                <!-- ON-BODY DISEASE ICON BADGES (ALL 32 SIMULTANEOUSLY) -->
                <g id="bgBodyPins"></g>
              </svg>

              <!-- 4-Layer Dynamic Atlas Strip -->
              <div class="bg-atlas-strip" id="bgAtlasStrip"></div>

              <!-- 3 Grouped Diagram Maps -->
              <div class="bg-map-stack">
                <button type="button" class="bg-map-banner liver" id="bgLiverMapBtn">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <div class="bg-chip-ic" style="border-color:rgba(251,191,36,0.55);">${iconSvg('mapLiver', 32)}</div>
                    <div>
                      <div style="font-size:12px;font-weight:700;color:#fde68a;">แผนภาพ 1: Liver, Jaundice &amp; HBV Serology Map</div>
                      <div style="font-size:11px;color:#cbd5e1;">แปลผล HBsAg · Anti-HBs · IgM/IgG Anti-HBc · HBeAg 6 Phase + LFT Pattern + SAAG ≥1.1</div>
                    </div>
                  </div>
                  <span style="font-size:12px;font-weight:700;color:#fcd34d;white-space:nowrap;">เปิดแผนภาพ →</span>
                </button>

                <button type="button" class="bg-map-banner infect" id="bgInfectMapBtn">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <div class="bg-chip-ic" style="border-color:rgba(244,114,182,0.55);">${iconSvg('mapInfect', 32)}</div>
                    <div>
                      <div style="font-size:12px;font-weight:700;color:#fbcfe8;">แผนภาพ 2: GI Infection &amp; Diarrhea Timeline Map</div>
                      <div style="font-size:11px;color:#cbd5e1;">Food poisoning 1–6h vs 8–16h vs &gt;24h + Secretory/Osmotic/Inflammatory + เชื้อ &amp; ยา</div>
                    </div>
                  </div>
                  <span style="font-size:12px;font-weight:700;color:#f9a8d4;white-space:nowrap;">เปิดแผนภาพ →</span>
                </button>

                <button type="button" class="bg-map-banner anat" id="bgAnatMapBtn">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <div class="bg-chip-ic" style="border-color:rgba(94,234,212,0.55);">${iconSvg('mapAnat', 32)}</div>
                    <div>
                      <div style="font-size:12px;font-weight:700;color:#ccfbf1;">แผนภาพ 3: GI Anatomy, Absorption &amp; IBD Compare Map</div>
                      <div style="font-size:11px;color:#cbd5e1;">Foregut/Midgut/Hindgut + จุดดูดซึม Fe/Folate/B12 + เทียบ Crohn vs UC + GI Hormones &amp; ยา</div>
                    </div>
                  </div>
                  <span style="font-size:12px;font-weight:700;color:#5eead4;white-space:nowrap;">เปิดแผนภาพ →</span>
                </button>
              </div>
            </div>

            <!-- Right Wing -->
            <div>
              <div class="bg-wing-head right"><span>★ Liver &amp; Biliary · △ Lower GI · □ Infection &amp; Pharm</span><span id="bgRightCount"></span></div>
              <div class="bg-wing-grid" id="bgRightWing"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-modal-bg" id="bgModalBg">
        <div class="bg-modal" id="bgModalBox"></div>
      </div>
    `;

    const el = (sel) => container.querySelector(sel);
    const modalBg = el('#bgModalBg');
    const modalBox = el('#bgModalBox');

    let hoverCard = document.getElementById('bgHoverCardGlobal');
    if (!hoverCard) {
      hoverCard = document.createElement('div');
      hoverCard.id = 'bgHoverCardGlobal';
      hoverCard.className = 'bg-hover-card';
      hoverCard.setAttribute('aria-hidden', 'true');
      document.body.appendChild(hoverCard);
    }

    function getFiltered() {
      return D.CARDS.filter(c => {
        if (state.filter === 'exam') return !!c.exam && c.exam !== 'B8';
        if (state.filter === 'anat') return c.group === 'anat';
        if (state.filter === 'upper') return c.group === 'upper';
        if (state.filter === 'liver') return c.group === 'liver';
        if (state.filter === 'lower') return c.group === 'lower';
        if (state.filter === 'infect') return c.group === 'infect';
        return true;
      });
    }

    function renderFilters() {
      const filters = [
        { k: 'all', l: `ทั้งหมด (${D.CARDS.length})` },
        { k: 'exam', l: `ออกข้อสอบ MDCU แล้ว (${D.CARDS.filter(c => c.exam && c.exam !== 'B8').length})` },
        { k: 'anat', l: '♥ Anatomy & Embryo (7)' },
        { k: 'upper', l: '◆ Upper GI & Pancreas (7)' },
        { k: 'liver', l: '★ Liver & Biliary (6)' },
        { k: 'lower', l: '△ Lower GI & IBD (6)' },
        { k: 'infect', l: '□ Infection & Pharm (6)' }
      ];
      el('#bgFilterBar').innerHTML = filters.map(f =>
        `<button type="button" class="bg-pill${state.filter === f.k ? ' active' : ''}" data-filter="${f.k}">${esc(f.l)}</button>`
      ).join('');
    }

    function renderAtlas() {
      const a = D.ATLAS[state.view];
      const boxes = [];
      if (state.layers.tube) boxes.push(`<div class="bg-atlas-box tube"><strong>1. ท่อทางเดินอาหาร &amp; Embryology (${state.view === 'exterior' ? 'ภายนอก' : 'ผ่ากลาง'})</strong>${esc(a.tube)}</div>`);
      if (state.layers.hepato) boxes.push(`<div class="bg-atlas-box hepato"><strong>2. ตับ ทางเดินน้ำดี ตับอ่อน &amp; ม้าม</strong>${esc(a.hepato)}</div>`);
      if (state.layers.hormone) boxes.push(`<div class="bg-atlas-box hormone"><strong>3. ฮอร์โมน การหลั่งกรด &amp; การดูดซึม</strong>${esc(a.hormone)}</div>`);
      if (state.layers.vessel) boxes.push(`<div class="bg-atlas-box vessel"><strong>4. หลอดเลือด Celiac/SMA/IMA &amp; ระบบ Portal</strong>${esc(a.vessel)}</div>`);
      el('#bgAtlasStrip').innerHTML = boxes.join('');
    }

    function makeChip(c) {
      const isExam = !!c.exam && c.exam !== 'B8';
      return `
        <button type="button" class="bg-chip${isExam ? ' has-exam' : ''}${state.hoveredId === c.id ? ' is-hovered' : ''}" data-card="${esc(c.id)}">
          <div class="bg-chip-ic">${iconSvg(c.icon, 32)}</div>
          <div class="bg-chip-txt">
            <div class="bg-chip-name"><span>${esc(c.short)}</span>${isExam ? '<span class="bg-exam-dot"></span>' : ''}</div>
            <div class="bg-chip-sub">${esc(c.sub)}</div>
          </div>
        </button>
      `;
    }

    function renderWings() {
      const list = getFiltered();
      const L = list.filter(c => c.wing === 'left');
      const R = list.filter(c => c.wing === 'right');
      el('#bgLeftWing').innerHTML = L.map(makeChip).join('') || '<div style="font-size:12px;color:#64748b;padding:12px;">ไม่มีรายการในตัวกรองนี้</div>';
      el('#bgRightWing').innerHTML = R.map(makeChip).join('') || '<div style="font-size:12px;color:#64748b;padding:12px;">ไม่มีรายการในตัวกรองนี้</div>';
      el('#bgLeftCount').textContent = L.length + ' โรค';
      el('#bgRightCount').textContent = R.length + ' โรค';
    }

    function layoutPins(items) {
      const pts = items.map(c => ({ c, x: c.bx, y: c.by }));
      const minD = 30;
      for (let iter = 0; iter < 10; iter++) {
        for (let i = 0; i < pts.length; i++) {
          for (let j = i + 1; j < pts.length; j++) {
            let dx = pts[j].x - pts[i].x;
            let dy = pts[j].y - pts[i].y;
            let d = Math.hypot(dx, dy);
            if (d < minD) {
              if (d < 0.01) { dx = 0; dy = 1; d = 1; }
              const push = (minD - d) * 0.52;
              const ux = (dx / d) * push * 0.65;
              const uy = (dy / d) * push;
              pts[i].x = Math.max(24, Math.min(436, pts[i].x - ux));
              pts[i].y = Math.max(28, Math.min(585, pts[i].y - uy));
              pts[j].x = Math.max(24, Math.min(436, pts[j].x + ux));
              pts[j].y = Math.max(28, Math.min(585, pts[j].y + uy));
            }
          }
        }
      }
      return pts;
    }

    function pinFrameSvg(group, bx, by, r, strokeCol, sw) {
      if (group === 'anat') {
        const s = r / 12.5;
        return `<path d="M0,12.5 C-11,5 -15,-3 -11,-9.5 C-7.5,-14.5 -1.5,-12.5 0,-7.5 C1.5,-12.5 7.5,-14.5 11,-9.5 C15,-3 11,5 0,12.5 Z" transform="translate(${bx.toFixed(1)},${by.toFixed(1)}) scale(${s.toFixed(2)})" fill="#0b1328" stroke="${strokeCol}" stroke-width="${(sw / s).toFixed(2)}" stroke-linejoin="round"/>`;
      }
      if (group === 'upper') {
        const d = r * 1.24;
        return `<polygon points="${bx.toFixed(1)},${(by - d).toFixed(1)} ${(bx + d).toFixed(1)},${by.toFixed(1)} ${bx.toFixed(1)},${(by + d).toFixed(1)} ${(bx - d).toFixed(1)},${by.toFixed(1)}" fill="#0b1328" stroke="${strokeCol}" stroke-width="${sw}" stroke-linejoin="round"/>`;
      }
      if (group === 'liver') {
        const pts = [];
        for (let i = 0; i < 10; i++) {
          const ang = -Math.PI / 2 + (i * Math.PI) / 5;
          const rad = i % 2 === 0 ? r * 1.26 : r * 0.78;
          pts.push(`${(bx + Math.cos(ang) * rad).toFixed(1)},${(by + Math.sin(ang) * rad).toFixed(1)}`);
        }
        return `<polygon points="${pts.join(' ')}" fill="#0b1328" stroke="${strokeCol}" stroke-width="${sw}" stroke-linejoin="round"/>`;
      }
      if (group === 'lower') {
        const d = r * 1.32;
        const p1 = `${bx.toFixed(1)},${(by - d * 1.02).toFixed(1)}`;
        const p2 = `${(bx + d * 1.02).toFixed(1)},${(by + d * 0.78).toFixed(1)}`;
        const p3 = `${(bx - d * 1.02).toFixed(1)},${(by + d * 0.78).toFixed(1)}`;
        return `<polygon points="${p1} ${p2} ${p3}" fill="#0b1328" stroke="${strokeCol}" stroke-width="${sw}" stroke-linejoin="round"/>`;
      }
      const s = r * 1.92;
      return `<rect x="${(bx - s / 2).toFixed(1)}" y="${(by - s / 2).toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" rx="${(r * 0.34).toFixed(1)}" fill="#0b1328" stroke="${strokeCol}" stroke-width="${sw}"/>`;
    }

    function renderBodyPins() {
      const list = getFiltered();
      const shown = list.filter(c => {
        if (state.hoveredId === c.id) return true;
        if (state.filter !== 'all') return true;
        if (c.cat === 'tube' && !state.layers.tube) return false;
        if (c.cat === 'hepato' && !state.layers.hepato) return false;
        if (c.cat === 'hormone' && !state.layers.hormone) return false;
        if (c.cat === 'vessel' && !state.layers.vessel) return false;
        return true;
      });
      const laid = layoutPins(shown);
      laid.sort((a, b) => (a.c.id === state.hoveredId ? 1 : b.c.id === state.hoveredId ? -1 : 0));
      el('#bgBodyPins').innerHTML = laid.map(({ c, x: bx, y: by }) => {
        const isHov = state.hoveredId === c.id;
        const onSide = c.view === 'both' || c.view === state.view;
        const isExam = !!c.exam && c.exam !== 'B8';
        const r = isHov ? 20.5 : 13.6;
        const strokeCol = isHov ? '#ffffff' : (isExam ? '#fbbf24' : c.color);
        const icR = c.group === 'lower' ? r * 0.62 : (c.group === 'liver' || c.group === 'anat') ? r * 0.68 : c.group === 'upper' ? r * 0.74 : r - 2.4;
        const icY = c.group === 'lower' ? by + r * 0.14 : c.group === 'anat' ? by - r * 0.06 : by;
        return `
          <g class="bg-body-badge" data-card="${esc(c.id)}" opacity="${isHov ? 1 : (onSide ? 0.98 : 0.85)}">
            <line x1="${c.x}" y1="${c.y}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${strokeCol}" stroke-width="${isHov ? 2.2 : 1.05}" stroke-dasharray="${onSide ? '2.5 2.5' : '1.5 3'}" opacity="${isHov ? 0.96 : 0.58}"/>
            <circle cx="${c.x}" cy="${c.y}" r="${isHov ? 4.4 : 2.6}" fill="${strokeCol}"/>
            ${pinFrameSvg(c.group, bx, by, r, strokeCol, isHov ? 2.4 : 1.65)}
            <svg x="${(bx - icR).toFixed(1)}" y="${(icY - icR).toFixed(1)}" width="${(icR * 2).toFixed(1)}" height="${(icR * 2).toFixed(1)}" viewBox="0 0 64 64">
              ${D.ICON_INNER[c.icon] || D.ICON_INNER.pud}
            </svg>
            ${isHov ? `<rect x="${(bx - 60).toFixed(1)}" y="${(by + r + 4).toFixed(1)}" width="120" height="18" rx="5" fill="#091024" stroke="${strokeCol}" stroke-width="1"/><text x="${bx.toFixed(1)}" y="${(by + r + 16).toFixed(1)}" text-anchor="middle" font-size="8.8" font-weight="700" fill="#ffffff">${esc(c.short)}</text>` : ''}
          </g>
        `;
      }).join('');
    }

    function showHoverCard(c) {
      if (!c || modalBg.classList.contains('open')) { hideHoverCard(); return; }
      const blur = state.quizMode ? ' bg-blur' : '';
      const isExam = !!c.exam && c.exam !== 'B8';
      hoverCard.style.borderColor = isExam ? 'rgba(251,191,36,0.75)' : c.color;
      hoverCard.innerHTML = `
        <div class="bg-hc-head">
          <div class="bg-hc-ic" style="border-color:${c.color};">${iconSvg(c.icon, 36)}</div>
          <div style="min-width:0;flex:1;">
            <div style="display:flex;flex-wrap:wrap;gap:4px;">
              <span class="bg-badge" style="font-size:9.5px;padding:1px 7px;">ภาพจำ: ${esc(c.sub)}</span>
              ${isExam ? `<span class="bg-badge amber" style="font-size:9.5px;padding:1px 7px;">MDCU: ${esc(c.exam)}</span>` : ''}
            </div>
            <div class="bg-hc-title">${esc(c.title)}</div>
          </div>
        </div>
        <div class="bg-hc-sec cause"><div class="bg-hc-lbl" style="color:#7dd3fc;">สาเหตุ / โจทย์</div><div>${esc(c.cause)}</div></div>
        <div class="bg-hc-sec sign"><div class="bg-hc-lbl" style="color:#5eead4;">อาการเด่น &amp; Sign</div><div class="${blur}">${esc(c.sign)}</div></div>
        <div class="bg-hc-sec trap"><div class="bg-hc-lbl" style="color:#fcd34d;">จุดออกข้อสอบ &amp; กับดัก</div><div class="${blur}">${esc(c.trap)}</div></div>
        <div class="bg-hc-foot"><span>${esc(c.refLabel || 'B8')}</span><span>คลิกเพื่อเปิด Pop-up / อ่านบทเต็ม</span></div>
      `;
      hoverCard.classList.add('show');
    }

    function hideHoverCard() {
      hoverCard.classList.remove('show');
    }

    function openCardModal(id) {
      const idx = D.CARDS.findIndex(c => c.id === id);
      const c = D.CARDS[idx];
      if (!c) return;
      const prev = D.CARDS[(idx - 1 + D.CARDS.length) % D.CARDS.length];
      const next = D.CARDS[(idx + 1) % D.CARDS.length];
      const blur = state.quizMode ? ' bg-blur' : '';
      const isExam = !!c.exam && c.exam !== 'B8';

      modalBox.innerHTML = `
        <button type="button" class="bg-close" id="bgCloseBtn">✕</button>
        <div class="bg-modal-head">
          <div class="bg-modal-ic" style="border-color:${c.color};">${iconSvg(c.icon, 74)}</div>
          <div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
              <span class="bg-badge">ภาพจำ: ${esc(c.sub)}</span>
              ${isExam ? `<span class="bg-badge amber">ออกข้อสอบ MDCU: ${esc(c.exam)}</span>` : '<span class="bg-badge">เนื้อหา B8</span>'}
            </div>
            <h2 style="margin:0;font-size:1.15rem;color:#ffffff;">${esc(c.title)}</h2>
          </div>
        </div>
        <div class="bg-card-sec cause">
          <div class="bg-sec-lbl" style="color:#7dd3fc;">สาเหตุ / สถานการณ์ในโจทย์</div>
          <div>${esc(c.cause)}</div>
        </div>
        <div class="bg-card-sec sign">
          <div class="bg-sec-lbl" style="color:#5eead4;">อาการเด่นชัด &amp; Sign ที่ต้องจำ</div>
          <div class="bg-rev${blur}">${esc(c.sign)}</div>
        </div>
        <div class="bg-card-sec trap">
          <div class="bg-sec-lbl" style="color:#fcd34d;">จุดออกข้อสอบ &amp; กับดัก</div>
          <div class="bg-rev${blur}">${esc(c.trap)}</div>
        </div>
        <div class="bg-modal-foot">
          <div style="display:flex;gap:6px;">
            <button type="button" class="bg-btn" data-jump="${esc(prev.id)}">← ${esc(prev.short)}</button>
            <button type="button" class="bg-btn" data-jump="${esc(next.id)}">${esc(next.short)} →</button>
          </div>
          <a class="bg-link-btn" href="${esc(c.ref || '#/b8/1')}">เปิดอ่าน ${esc(c.refLabel || 'B8')} →</a>
        </div>
      `;
      modalBg.classList.add('open');
    }

    // === MAP 1: LIVER, JAUNDICE & HBV SEROLOGY ===
    function openLiverModal() {
      const sel = state.hbvSelected;
      const lft = state.lftSelected;
      const op = (k) => (sel === 'all' || sel === k) ? 1 : 0.28;
      const blur = state.quizMode ? ' bg-blur' : '';
      const phases = sel === 'all' ? D.HBV_PHASES : D.HBV_PHASES.filter(p => p.id === sel);
      const lfts = lft === 'all' ? D.LFT_PATTERNS : D.LFT_PATTERNS.filter(p => p.id === lft);
      const cellCls = (v) => v === '+' ? 'bg-pos' : v === '−' ? 'bg-neg' : 'bg-warn';

      modalBox.innerHTML = `
        <button type="button" class="bg-close" id="bgCloseBtn">✕</button>
        <div style="padding-right:36px;padding-bottom:10px;border-bottom:1px solid rgba(251,191,36,0.28);">
          <span class="bg-badge amber">GROUPED MAP 1 · LIVER, JAUNDICE &amp; HBV SEROLOGY</span>
          <h2 style="margin:6px 0 0;font-size:1.1rem;color:#fff;">แปลผล HBV Serology 6 Phase + LFT Pattern + Jaundice &amp; SAAG</h2>
        </div>

        <div style="margin-top:12px;border-radius:16px;background:#070d1e;border:1px solid rgba(251,191,36,0.3);padding:10px;">
          <svg viewBox="0 0 640 215" style="width:100%;height:auto;display:block;user-select:none;">
            <text x="16" y="20" font-size="11" fill="#fde68a" font-weight="800">แตะ Phase เพื่อกรองตารางแปลผล HBV Serology</text>
            <!-- Serology Timeline Curve -->
            <path d="M24,116 Q105,36 196,116" fill="none" stroke="#ef4444" stroke-width="2.6"/>
            <text x="108" y="48" text-anchor="middle" font-size="9.5" fill="#fca5a5" font-weight="800">HBsAg</text>
            <path d="M88,116 Q178,42 292,116" fill="none" stroke="#f59e0b" stroke-width="2.4" stroke-dasharray="4 2"/>
            <text x="206" y="54" text-anchor="middle" font-size="9.5" fill="#fde047" font-weight="800">IgM anti-HBc (Window!)</text>
            <path d="M238,116 Q360,36 610,58" fill="none" stroke="#22c55e" stroke-width="2.6"/>
            <text x="448" y="46" text-anchor="middle" font-size="9.5" fill="#86efac" font-weight="800">Anti-HBs (ภูมิคุ้มกัน)</text>
            <line x1="20" y1="118" x2="620" y2="118" stroke="#475569" stroke-width="1.4"/>

            ${D.HBV_PHASES.map((p, i) => `
              <g style="cursor:pointer" data-hbv="${p.id}" opacity="${op(p.id)}" transform="translate(${14 + i * 102}, 132)">
                <rect x="0" y="0" width="96" height="72" rx="10" fill="#0f172a" stroke="${p.color}" stroke-width="${sel === p.id ? 2.5 : 1.4}"/>
                <text x="48" y="18" text-anchor="middle" font-size="9.2" fill="#fff" font-weight="800">${esc(p.name.split(':')[0])}</text>
                <text x="48" y="34" text-anchor="middle" font-size="8.2" fill="${p.color}" font-weight="700">HBsAg ${p.hbsag} · HBe ${p.hbeag}</text>
                <text x="48" y="49" text-anchor="middle" font-size="8" fill="#cbd5e1">Anti-HBs ${p.antihbs}</text>
                <text x="48" y="63" text-anchor="middle" font-size="8" fill="#fde047">IgM ${p.igm} / IgG ${p.igg}</text>
              </g>
            `).join('')}
          </svg>
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;margin-top:10px;">
          <div style="display:flex;flex-wrap:wrap;gap:5px;">
            <button type="button" class="bg-pill${sel === 'all' ? ' active' : ''}" data-hbv="all">ทุก Phase (6)</button>
            ${D.HBV_PHASES.map(p => `<button type="button" class="bg-pill${sel === p.id ? ' active' : ''}" data-hbv="${p.id}">${esc(p.name.replace('Chronic: ', ''))}</button>`).join('')}
          </div>
          <a class="bg-link-btn" href="#/b8/28">อ่าน B8 กล่อง 28 →</a>
        </div>

        <div style="overflow-x:auto;">
          <table class="bg-tbl">
            <thead>
              <tr><th>Phase</th><th>HBsAg</th><th>Anti-HBs</th><th>IgM HBc</th><th>IgG HBc</th><th>HBeAg</th><th>ALT</th></tr>
            </thead>
            <tbody>
              ${phases.map(p => `
                <tr class="${sel === p.id ? 'is-hi' : ''}">
                  <td><strong style="color:${p.color};">${esc(p.name)}</strong></td>
                  <td class="${cellCls(p.hbsag)}">${p.hbsag}</td>
                  <td class="${cellCls(p.antihbs)}">${p.antihbs}</td>
                  <td class="${cellCls(p.igm)}">${p.igm}</td>
                  <td class="${cellCls(p.igg)}">${p.igg}</td>
                  <td class="${cellCls(p.hbeag)}">${p.hbeag}</td>
                  <td>${esc(p.alt)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        ${phases.map(p => `
          <div class="bg-map-card" style="border-left:4px solid ${p.color};">
            <strong style="color:#fff;">${esc(p.name)}:</strong> <span class="bg-rev${blur}" style="color:#fef08a;">${esc(p.key)}</span>
          </div>
        `).join('')}

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;margin-top:16px;padding-top:12px;border-top:1px solid rgba(148,163,184,0.2);">
          <span style="color:#5eead4;font-weight:700;font-size:12px;">2. แยก Pattern LFT · Jaundice · SAAG</span>
          <div style="display:flex;flex-wrap:wrap;gap:5px;">
            <button type="button" class="bg-pill${lft === 'all' ? ' active' : ''}" data-lft="all">ทั้งหมด</button>
            ${D.LFT_PATTERNS.map(p => `<button type="button" class="bg-pill${lft === p.id ? ' active' : ''}" data-lft="${p.id}">${esc(p.name.split(' ')[0])}</button>`).join('')}
          </div>
        </div>
        ${lfts.map(p => `
          <div class="bg-map-card gold" style="border-left:4px solid ${p.color};">
            <strong style="color:#fff;">${esc(p.name)}</strong>
            <div class="bg-rev${blur}" style="color:#e2e8f0;margin-top:3px;">${esc(p.detail)}</div>
          </div>
        `).join('')}
      `;
      modalBg.classList.add('open');
    }

    // === MAP 2: GI INFECTION & DIARRHEA TIMELINE ===
    function openInfectModal() {
      const fSel = state.foodSelected;
      const mSel = state.mechSelected;
      const oSel = state.orgSelected;
      const opF = (k) => (fSel === 'all' || fSel === k) ? 1 : 0.28;
      const blur = state.quizMode ? ' bg-blur' : '';
      const foods = fSel === 'all' ? D.FOOD_TIMELINE : D.FOOD_TIMELINE.filter(x => x.id === fSel);
      const mechs = mSel === 'all' ? D.DIARRHEA_MECH : D.DIARRHEA_MECH.filter(x => x.id === mSel);
      const orgs = oSel === 'all' ? D.GI_ORGANISMS : D.GI_ORGANISMS.filter(x => x.id === oSel);

      modalBox.innerHTML = `
        <button type="button" class="bg-close" id="bgCloseBtn">✕</button>
        <div style="padding-right:36px;padding-bottom:10px;border-bottom:1px solid rgba(244,114,182,0.28);">
          <span class="bg-badge rose">GROUPED MAP 2 · GI INFECTION &amp; DIARRHEA TIMELINE</span>
          <h2 style="margin:6px 0 0;font-size:1.1rem;color:#fff;">Food Poisoning Timeline (1–6h / 8–16h / &gt;16h) + กลไกท้องเสีย + เชื้อ &amp; ยา</h2>
        </div>

        <div style="margin-top:12px;border-radius:16px;background:#070d1e;border:1px solid rgba(244,114,182,0.3);padding:10px;">
          <svg viewBox="0 0 640 155" style="width:100%;height:auto;display:block;user-select:none;">
            <text x="16" y="20" font-size="11" fill="#fbcfe8" font-weight="800">แตะช่วงเวลาฟักตัวหลังกินอาหารเพื่อกรอง</text>
            <line x1="28" y1="54" x2="612" y2="54" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
            ${D.FOOD_TIMELINE.map((f, i) => `
              <g style="cursor:pointer" data-food="${f.id}" opacity="${opF(f.id)}" transform="translate(${18 + i * 204}, 36)">
                <circle cx="96" cy="18" r="9" fill="${f.color}" stroke="#fff" stroke-width="2"/>
                <rect x="0" y="34" width="194" height="76" rx="11" fill="#0f172a" stroke="${f.color}" stroke-width="${fSel === f.id ? 2.5 : 1.4}"/>
                <text x="97" y="54" text-anchor="middle" font-size="12" fill="#fff" font-weight="800">${esc(f.time)}</text>
                <text x="97" y="71" text-anchor="middle" font-size="9.5" fill="${f.color}" font-weight="700">${esc(f.badge)}</text>
                <text x="97" y="92" text-anchor="middle" font-size="8.6" fill="#cbd5e1">${esc(f.bugs.slice(0, 32))}…</text>
              </g>
            `).join('')}
          </svg>
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;margin-top:10px;">
          <div style="display:flex;flex-wrap:wrap;gap:5px;">
            <button type="button" class="bg-pill${fSel === 'all' ? ' active' : ''}" data-food="all">ทุกช่วงเวลา</button>
            ${D.FOOD_TIMELINE.map(f => `<button type="button" class="bg-pill${fSel === f.id ? ' active' : ''}" data-food="${f.id}">${esc(f.time)}</button>`).join('')}
          </div>
          <a class="bg-link-btn" href="#/b8/18">อ่าน B8 กล่อง 18 →</a>
        </div>
        ${foods.map(f => `
          <div class="bg-map-card" style="border-left:4px solid ${f.color};">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;">
              <strong style="color:#fff;">${esc(f.time)} · ${esc(f.badge)}</strong>
            </div>
            <div style="color:#ccfbf1;margin-top:2px;"><strong>เชื้อเด่น:</strong> ${esc(f.bugs)}</div>
            <div class="bg-rev${blur}" style="color:#fef08a;margin-top:2px;">${esc(f.key)}</div>
          </div>
        `).join('')}

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;margin-top:14px;padding-top:12px;border-top:1px solid rgba(148,163,184,0.2);">
          <span style="color:#5eead4;font-weight:700;font-size:12px;">2. แยกกลไกท้องเสีย: Secretory vs Osmotic vs Inflammatory</span>
          <div style="display:flex;flex-wrap:wrap;gap:5px;">
            <button type="button" class="bg-pill${mSel === 'all' ? ' active' : ''}" data-mech="all">ทั้ง 3 กลไก</button>
            ${D.DIARRHEA_MECH.map(m => `<button type="button" class="bg-pill${mSel === m.id ? ' active' : ''}" data-mech="${m.id}">${esc(m.id.toUpperCase())}</button>`).join('')}
          </div>
        </div>
        ${mechs.map(m => `
          <div class="bg-map-card" style="border-left:4px solid ${m.color};">
            <strong style="color:#fff;">${esc(m.name)}</strong>
            <div style="color:#cbd5e1;margin-top:2px;">${esc(m.mech)}</div>
            <div class="bg-rev${blur}" style="color:#5eead4;margin-top:2px;"><strong>ยา/รักษา:</strong> ${esc(m.rx)}</div>
          </div>
        `).join('')}

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;margin-top:14px;padding-top:12px;border-top:1px solid rgba(148,163,184,0.2);">
          <span style="color:#fde68a;font-weight:700;font-size:12px;">3. จับคู่ Clue / ส่องอุจจาระ → เชื้อ &amp; ยา</span>
          <div style="display:flex;flex-wrap:wrap;gap:5px;">
            <button type="button" class="bg-pill${oSel === 'all' ? ' active' : ''}" data-org="all">ทุกกลุ่มเชื้อ</button>
            <button type="button" class="bg-pill${oSel === 'bac' ? ' active' : ''}" data-org="bac">Bacteria</button>
            <button type="button" class="bg-pill${oSel === 'vir' ? ' active' : ''}" data-org="vir">Virus</button>
            <button type="button" class="bg-pill${oSel === 'pro' ? ' active' : ''}" data-org="pro">Protozoa</button>
            <button type="button" class="bg-pill${oSel === 'hel' ? ' active' : ''}" data-org="hel">Helminth</button>
          </div>
        </div>
        ${orgs.map(o => `
          <div class="bg-map-card" style="border-left:4px solid ${o.color};">
            <strong style="color:#fff;">${esc(o.name)}</strong>
            <div class="bg-rev${blur}" style="color:#fef08a;margin-top:2px;">${esc(o.clue)}</div>
          </div>
        `).join('')}
      `;
      modalBg.classList.add('open');
    }

    // === MAP 3: GI ANATOMY, ABSORPTION & IBD COMPARE ===
    function openAnatModal() {
      const gSel = state.gutSelected;
      const opG = (k) => (gSel === 'all' || gSel === k) ? 1 : 0.28;
      const blur = state.quizMode ? ' bg-blur' : '';
      const zones = gSel === 'all' ? D.GUT_ZONES : D.GUT_ZONES.filter(z => z.id === gSel);

      modalBox.innerHTML = `
        <button type="button" class="bg-close" id="bgCloseBtn">✕</button>
        <div style="padding-right:36px;padding-bottom:10px;border-bottom:1px solid rgba(94,234,212,0.28);">
          <span class="bg-badge">GROUPED MAP 3 · GI ANATOMY, ABSORPTION &amp; IBD COMPARE</span>
          <h2 style="margin:6px 0 0;font-size:1.1rem;color:#fff;">Foregut / Midgut / Hindgut + จุดดูดซึม Fe·Folate·B12 + Crohn vs UC + Hormones &amp; ยา</h2>
        </div>

        <div style="margin-top:12px;border-radius:16px;background:#070d1e;border:1px solid rgba(94,234,212,0.28);padding:10px;">
          <svg viewBox="0 0 640 160" style="width:100%;height:auto;display:block;user-select:none;">
            <text x="16" y="20" font-size="11" fill="#99f6e4" font-weight="800">แตะช่วงท่อทางเดินอาหารเพื่อกรองเส้นเลือด · ตำแหน่งปวด · จุดดูดซึม</text>
            ${D.GUT_ZONES.map((z, i) => `
              <g style="cursor:pointer" data-gut="${z.id}" opacity="${opG(z.id)}" transform="translate(${16 + i * 206}, 34)">
                <rect x="0" y="0" width="196" height="114" rx="12" fill="#0f172a" stroke="${z.color}" stroke-width="${gSel === z.id ? 2.5 : 1.5}"/>
                <text x="98" y="22" text-anchor="middle" font-size="11.5" fill="#fff" font-weight="800">${esc(z.id.toUpperCase())}</text>
                <text x="98" y="40" text-anchor="middle" font-size="10" fill="${z.color}" font-weight="700">${esc(z.artery)}</text>
                <text x="98" y="58" text-anchor="middle" font-size="9.5" fill="#fde047" font-weight="700">ปวด: ${esc(z.pain)}</text>
                <text x="98" y="79" text-anchor="middle" font-size="8.6" fill="#ccfbf1">${esc(z.absorb.slice(0, 32))}</text>
                <text x="98" y="96" text-anchor="middle" font-size="8.2" fill="#94a3b8">${esc(z.name.split('(')[1]?.replace(')', '') || '')}</text>
              </g>
            `).join('')}
          </svg>
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;margin-top:10px;">
          <div style="display:flex;flex-wrap:wrap;gap:5px;">
            <button type="button" class="bg-pill${gSel === 'all' ? ' active' : ''}" data-gut="all">ทั้ง 3 ช่วง</button>
            <button type="button" class="bg-pill${gSel === 'foregut' ? ' active' : ''}" data-gut="foregut">Foregut (Celiac)</button>
            <button type="button" class="bg-pill${gSel === 'midgut' ? ' active' : ''}" data-gut="midgut">Midgut (SMA)</button>
            <button type="button" class="bg-pill${gSel === 'hindgut' ? ' active' : ''}" data-gut="hindgut">Hindgut (IMA)</button>
          </div>
          <div style="display:flex;gap:6px;">
            <a class="bg-link-btn" href="#/b8/2">B8 กล่อง 2 →</a>
            <a class="bg-link-btn" href="#/b8/22">B8 กล่อง 22 →</a>
          </div>
        </div>
        ${zones.map(z => `
          <div class="bg-map-card" style="border-left:4px solid ${z.color};">
            <strong style="color:#fff;">${esc(z.name)}</strong> · <span style="color:${z.color};font-weight:700;">${esc(z.artery)}</span>
            <div style="color:#ccfbf1;margin-top:2px;"><strong>ดูดซึม:</strong> ${esc(z.absorb)}</div>
            <div class="bg-rev${blur}" style="color:#fef08a;margin-top:2px;">${esc(z.key)}</div>
          </div>
        `).join('')}

        <div style="margin-top:14px;padding-top:12px;border-top:1px solid rgba(148,163,184,0.2);">
          <div style="font-size:12px;font-weight:700;color:#fda4af;">2. เทียบ Crohn Disease vs Ulcerative Colitis (UC)</div>
          <div style="overflow-x:auto;">
            <table class="bg-tbl">
              <thead><tr><th>หัวข้อ</th><th style="color:#fdba74;">Crohn Disease</th><th style="color:#fda4af;">Ulcerative Colitis (UC)</th></tr></thead>
              <tbody>
                ${D.IBD_COMPARE.map(r => `
                  <tr>
                    <td><strong>${esc(r.feature)}</strong></td>
                    <td class="bg-rev${blur}">${esc(r.crohn)}</td>
                    <td class="bg-rev${blur}">${esc(r.uc)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div style="margin-top:14px;padding-top:12px;border-top:1px solid rgba(148,163,184,0.2);">
          <div style="font-size:12px;font-weight:700;color:#fde68a;">3. GI Hormones &amp; ยาลดกรด / แก้อาเจียน High-Yield</div>
          ${D.GI_HORMONES_DRUGS.map(h => `
            <div class="bg-map-card" style="border-left:4px solid ${h.color};">
              <strong style="color:#fff;">${esc(h.name)}:</strong> <span class="bg-rev${blur}" style="color:#e2e8f0;">${esc(h.action)}</span>
            </div>
          `).join('')}
        </div>
      `;
      modalBg.classList.add('open');
    }

    function renderAll() {
      renderFilters();
      renderWings();
      renderBodyPins();
      renderAtlas();
    }

    container.addEventListener('click', (e) => {
      const vBtn = e.target.closest('[data-view]');
      if (vBtn) {
        state.view = vBtn.dataset.view;
        container.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('is-on-teal', b.dataset.view === state.view));
        container.querySelectorAll('.bg-ext').forEach(g => g.style.display = state.view === 'exterior' ? '' : 'none');
        container.querySelectorAll('.bg-int').forEach(g => g.style.display = state.view === 'interior' ? '' : 'none');
        el('#bgViewTag').textContent = state.view === 'exterior'
          ? 'EXTERIOR · มุมภายนอก & หลอดเลือด/ทางเดินน้ำดี'
          : 'INTERIOR · มุมผ่ากลางทางเดินอาหาร & เยื่อบุ';
        renderAll();
        return;
      }

      const lBtn = e.target.closest('[data-layer]');
      if (lBtn) {
        const k = lBtn.dataset.layer;
        state.layers[k] = !state.layers[k];
        const onCls = { tube: 'is-on-teal', hepato: 'is-on-rose', hormone: 'is-on-amber', vessel: 'is-on-red' };
        lBtn.classList.toggle(onCls[k], state.layers[k]);
        if (k === 'tube') el('#bgLayerTube').classList.toggle('hidden-layer', !state.layers[k]);
        if (k === 'hepato') el('#bgLayerHepato').classList.toggle('hidden-layer', !state.layers[k]);
        if (k === 'hormone') el('#bgLayerHormone').classList.toggle('hidden-layer', !state.layers[k]);
        if (k === 'vessel') {
          el('#bgLayerVesselBack').classList.toggle('hidden-layer', !state.layers[k]);
          el('#bgLayerVesselFront').classList.toggle('hidden-layer', !state.layers[k]);
        }
        renderBodyPins();
        renderAtlas();
        return;
      }

      if (e.target.closest('#bgQuizBtn')) {
        state.quizMode = !state.quizMode;
        const b = el('#bgQuizBtn');
        b.textContent = state.quizMode ? 'ซ่อนเฉลย: เปิด' : 'ซ่อนเฉลย: ปิด';
        b.classList.toggle('is-on-amber', state.quizMode);
        return;
      }

      const fBtn = e.target.closest('[data-filter]');
      if (fBtn) {
        state.filter = fBtn.dataset.filter;
        renderAll();
        return;
      }

      if (e.target.closest('#bgLiverMapBtn')) {
        state.hbvSelected = 'all';
        state.lftSelected = 'all';
        openLiverModal();
        return;
      }
      if (e.target.closest('#bgInfectMapBtn')) {
        state.foodSelected = 'all';
        state.mechSelected = 'all';
        state.orgSelected = 'all';
        openInfectModal();
        return;
      }
      if (e.target.closest('#bgAnatMapBtn')) {
        state.gutSelected = 'all';
        openAnatModal();
        return;
      }

      const cardEl = e.target.closest('[data-card]');
      if (cardEl) {
        hideHoverCard();
        openCardModal(cardEl.dataset.card);
        return;
      }

      if (e.target === modalBg || e.target.closest('#bgCloseBtn') || e.target.closest('a.bg-link-btn')) {
        modalBg.classList.remove('open');
        return;
      }

      const jumpBtn = e.target.closest('[data-jump]');
      if (jumpBtn) {
        openCardModal(jumpBtn.dataset.jump);
        return;
      }

      const hbvEl = e.target.closest('[data-hbv]');
      if (hbvEl) {
        const v = hbvEl.dataset.hbv;
        state.hbvSelected = (v === 'all' || state.hbvSelected === v) ? 'all' : v;
        openLiverModal();
        return;
      }

      const lftEl = e.target.closest('[data-lft]');
      if (lftEl) {
        state.lftSelected = lftEl.dataset.lft;
        openLiverModal();
        return;
      }

      const foodEl = e.target.closest('[data-food]');
      if (foodEl) {
        const v = foodEl.dataset.food;
        state.foodSelected = (v === 'all' || state.foodSelected === v) ? 'all' : v;
        openInfectModal();
        return;
      }

      const mechEl = e.target.closest('[data-mech]');
      if (mechEl) {
        state.mechSelected = mechEl.dataset.mech;
        openInfectModal();
        return;
      }

      const orgEl = e.target.closest('[data-org]');
      if (orgEl) {
        state.orgSelected = orgEl.dataset.org;
        openInfectModal();
        return;
      }

      const gutEl = e.target.closest('[data-gut]');
      if (gutEl) {
        const v = gutEl.dataset.gut;
        state.gutSelected = (v === 'all' || state.gutSelected === v) ? 'all' : v;
        openAnatModal();
        return;
      }

      const rev = e.target.closest('.bg-rev');
      if (rev) rev.classList.toggle('revealed');
    });

    container.addEventListener('mouseover', (e) => {
      const cardEl = e.target.closest('[data-card]');
      const id = cardEl ? cardEl.dataset.card : null;
      if (id !== state.hoveredId) {
        state.hoveredId = id;
        const c = D.CARDS.find(x => x.id === id);
        el('#bgHoverLbl').textContent = c ? `${c.short} · ${c.sub}` : 'เลื่อนเมาส์แตะไอคอนเพื่ออ่านทันที · คลิกเพื่อเปิด Pop-up';
        renderBodyPins();
        container.querySelectorAll('.bg-chip').forEach(ch => ch.classList.toggle('is-hovered', ch.dataset.card === id));
        if (c) showHoverCard(c);
        else hideHoverCard();
      }
    });

    container.addEventListener('mouseleave', () => {
      state.hoveredId = null;
      hideHoverCard();
      el('#bgHoverLbl').textContent = 'เลื่อนเมาส์แตะไอคอนเพื่ออ่านทันที · คลิกเพื่อเปิด Pop-up';
      container.querySelectorAll('.bg-chip.is-hovered').forEach(ch => ch.classList.remove('is-hovered'));
      renderBodyPins();
    });

    renderAll();
  }

  window.BINGE_VIEW = { renderBingePage };
})();
