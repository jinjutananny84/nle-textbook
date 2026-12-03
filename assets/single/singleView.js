/* Single — Interactive Minimalist Ida Cardiovascular Map & Visual Mnemonic Pop-up View */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function renderSinglePage(container, ctx) {
    const D = window.SINGLE_DATA;
    if (!D) {
      container.innerHTML = '<p class="empty">กำลังโหลดข้อมูล Single…</p>';
      return;
    }

    const state = {
      view: 'exterior',
      layers: { chamber: true, valve: true, conduction: true, vessel: true },
      filter: 'all',
      quizMode: false,
      hoveredId: null,
      miSelected: 'all',
      miStageSelected: 'all',
      murmurSelected: 'all',
      maneuverMode: 'valsalva',
      chdSelected: 'all'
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

    const iconSvg = (key, size) => `<svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">${D.ICON_INNER[key] || D.ICON_INNER.tof}</svg>`;

    container.innerHTML = `
      <div class="sg-wrap">
        <div class="sg-shell">
          <div class="sg-topbar">
            <div class="sg-brand">
              <div class="sg-emblem">
                <svg viewBox="0 0 36 36" width="28" height="28" aria-hidden="true">
                  <polygon points="18,2 24,11 12,11" fill="#5eead4"/>
                  <polygon points="18,2 24,11 18,11" fill="#2dd4bf"/>
                  <path d="M18,32 C8,25 6,18 10,13 C13,10 17,12 18,15 C19,12 23,10 26,13 C30,18 28,25 18,32 Z" fill="#fda4af" stroke="#ffffff" stroke-width="1.4"/>
                  <circle cx="15" cy="19.5" r="1.2" fill="#0f172a"/>
                  <circle cx="21" cy="19.5" r="1.2" fill="#0f172a"/>
                </svg>
              </div>
              <div>
                <div class="sg-title-row">
                  <h1 class="sg-title">SINGLE</h1>
                  <span class="sg-badge">B7 Cardiovascular · 32 โรคภาพจำ + 4 เลเยอร์ + 3 แผนภาพรวม</span>
                </div>
                <p class="sg-sub">คลิกไอคอนภาพจำบนตัวหัวใจ Ida หรือแถบซ้าย-ขวา เพื่อเปิด Pop-up การ์ดคนไข้และจุดออกข้อสอบ MDCU (B7)</p>
              </div>
            </div>

            <div class="sg-controls">
              <div class="sg-seg">
                <button type="button" class="sg-btn is-on-teal" data-view="exterior">มุมภายนอก</button>
                <button type="button" class="sg-btn" data-view="interior">ผ่ากลาง 4 ห้อง</button>
              </div>
              <button type="button" class="sg-btn is-on-teal" data-layer="chamber">1.ห้อง/ผนัง</button>
              <button type="button" class="sg-btn is-on-rose" data-layer="valve">2.ลิ้น/Murmur</button>
              <button type="button" class="sg-btn is-on-amber" data-layer="conduction">3.ไฟฟ้า/ECG</button>
              <button type="button" class="sg-btn is-on-red" data-layer="vessel">4.หลอดเลือด</button>
              <button type="button" class="sg-btn" id="sgQuizBtn">ซ่อนเฉลย: ปิด</button>
            </div>
          </div>

          <div class="sg-filters">
            <div class="sg-filter-pills" id="sgFilterBar"></div>
            <div style="font-size:11px;color:#94a3b8;">กรอบสีทอง = ออกข้อสอบ MDCU แล้ว (B7)</div>
          </div>

          <div class="sg-grid">
            <!-- Left Wing -->
            <div>
              <div class="sg-wing-head left"><span>CHD · ลิ้นหัวใจ &amp; Murmur · กล้ามเนื้อ</span><span id="sgLeftCount"></span></div>
              <div class="sg-wing-grid" id="sgLeftWing"></div>
            </div>

            <!-- Center Ida Heart Stage -->
            <div class="sg-stage">
              <div class="sg-stage-top">
                <span class="sg-view-tag" id="sgViewTag">EXTERIOR · มุมภายนอก</span>
                <span class="sg-hover-lbl" id="sgHoverLbl">คลิกไอคอนโรคบนหัวใจ Ida เพื่อเปิด Pop-up</span>
              </div>

              <svg class="sg-svg" viewBox="0 0 460 630" id="sgHeartSvg">
                <defs>
                  <filter id="sgGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="3.4" result="blur"/>
                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                  </filter>
                  <filter id="sgSoftAura" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="16" result="blur"/>
                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                  </filter>
                  <filter id="sgGoldGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="2.4" result="blur"/>
                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                  </filter>
                  <linearGradient id="sgHatL" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#99f6e4"/><stop offset="100%" stop-color="#2dd4bf"/>
                  </linearGradient>
                  <linearGradient id="sgHatR" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#2dd4bf"/><stop offset="100%" stop-color="#0d9488"/>
                  </linearGradient>
                  <linearGradient id="sgHeartExtL" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#fda4af" stop-opacity="0.92"/>
                    <stop offset="55%" stop-color="#fb7185" stop-opacity="0.86"/>
                    <stop offset="100%" stop-color="#be123c" stop-opacity="0.88"/>
                  </linearGradient>
                  <linearGradient id="sgHeartExtR" x1="1" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#fecdd3" stop-opacity="0.94"/>
                    <stop offset="60%" stop-color="#f43f5e" stop-opacity="0.85"/>
                    <stop offset="100%" stop-color="#9f1239" stop-opacity="0.88"/>
                  </linearGradient>
                  <linearGradient id="sgHeartIntBg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#192848" stop-opacity="0.95"/>
                    <stop offset="100%" stop-color="#0c152b" stop-opacity="0.97"/>
                  </linearGradient>
                  <linearGradient id="sgAortaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#fda4af"/><stop offset="100%" stop-color="#e11d48"/>
                  </linearGradient>
                  <linearGradient id="sgPulmGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#7dd3fc"/><stop offset="100%" stop-color="#0284c7"/>
                  </linearGradient>
                  <linearGradient id="sgVenaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#93c5fd"/><stop offset="100%" stop-color="#2563eb"/>
                  </linearGradient>
                </defs>

                <!-- Twinkling Monument Valley Stars -->
                <g aria-hidden="true">
                  <path class="sg-star" d="M58,64 l2.2,5.5 5.5,2.2 -5.5,2.2 -2.2,5.5 -2.2,-5.5 -5.5,-2.2 5.5,-2.2 Z" fill="#fde047"/>
                  <path class="sg-star" d="M402,82 l2,5 5,2 -5,2 -2,5 -2,-5 -5,-2 5,-2 Z" fill="#5eead4" style="animation-delay:1.1s"/>
                  <path class="sg-star" d="M44,290 l1.8,4.2 4.2,1.8 -4.2,1.8 -1.8,4.2 -1.8,-4.2 -4.2,-1.8 4.2,-1.8 Z" fill="#f472b6" style="animation-delay:2.0s"/>
                  <path class="sg-star" d="M416,336 l1.8,4.2 4.2,1.8 -4.2,1.8 -1.8,4.2 -1.8,-4.2 -4.2,-1.8 4.2,-1.8 Z" fill="#a78bfa" style="animation-delay:0.8s"/>
                  <path class="sg-star" d="M72,508 l1.6,3.8 3.8,1.6 -3.8,1.6 -1.6,3.8 -1.6,-3.8 -3.8,-1.6 3.8,-1.6 Z" fill="#38bdf8" style="animation-delay:1.6s"/>
                </g>

                <!-- Isometric Diamond Pedestal -->
                <g transform="translate(0, -2)">
                  <ellipse cx="230" cy="598" rx="96" ry="11" fill="#020617" opacity="0.55"/>
                  <polygon points="230,556 306,582 230,608 154,582" fill="#5eead4" opacity="0.9"/>
                  <polygon points="230,563 290,582 230,601 170,582" fill="#17254a"/>
                  <polygon points="154,582 230,608 230,614 154,588" fill="#2dd4bf" opacity="0.85"/>
                  <polygon points="306,582 230,608 230,614 306,588" fill="#0f766e" opacity="0.85"/>
                </g>

                <!-- Soft Luminous Aura Behind Heart -->
                <ellipse cx="234" cy="318" rx="112" ry="145" fill="#fb7185" opacity="0.14" filter="url(#sgSoftAura)"/>
                <ellipse cx="234" cy="270" rx="96" ry="120" fill="#5eead4" opacity="0.1" filter="url(#sgSoftAura)"/>

                <!-- IDA MINT CONE HAT -->
                <g filter="url(#sgGlow)" transform="translate(0, 4)">
                  <polygon points="232,18 198,86 232,86" fill="url(#sgHatL)"/>
                  <polygon points="232,18 266,86 232,86" fill="url(#sgHatR)"/>
                  <ellipse cx="232" cy="86" rx="34" ry="5.5" fill="#99f6e4" opacity="0.55"/>
                </g>

                <!-- HEART GROUP -->
                <g class="sg-heart-breathe">
                  <!-- LAYER 4 (BACK): GREAT VESSELS -->
                  <g id="sgLayerVesselBack" class="sg-layer">
                    <path d="M174,148 L174,254" stroke="url(#sgVenaGrad)" stroke-width="26" stroke-linecap="round"/>
                    <path d="M174,148 L174,254" stroke="#bfdbfe" stroke-width="2" stroke-opacity="0.4" stroke-dasharray="4 4"/>
                    <path d="M178,408 L178,484" stroke="url(#sgVenaGrad)" stroke-width="24" stroke-linecap="round"/>
                    <text x="174" y="132" text-anchor="middle" font-size="9.5" fill="#93c5fd" font-weight="700">SVC</text>
                    <text x="178" y="502" text-anchor="middle" font-size="9.5" fill="#93c5fd" font-weight="700">IVC</text>

                    <path d="M214,242 L214,174 C214,124 274,124 274,174 L274,218" fill="none" stroke="url(#sgAortaGrad)" stroke-width="28" stroke-linecap="round"/>
                    <path d="M274,408 L274,476" stroke="#e11d48" stroke-width="22" stroke-linecap="round" opacity="0.72"/>
                    <line x1="224" y1="138" x2="216" y2="104" stroke="#fda4af" stroke-width="8" stroke-linecap="round"/>
                    <line x1="243" y1="132" x2="243" y2="102" stroke="#fda4af" stroke-width="7" stroke-linecap="round"/>
                    <line x1="262" y1="139" x2="270" y2="106" stroke="#fda4af" stroke-width="7.5" stroke-linecap="round"/>
                    <line x1="252" y1="176" x2="252" y2="206" stroke="#fcd34d" stroke-width="5.5" stroke-linecap="round" stroke-dasharray="3 2"/>

                    <path d="M244,274 L244,212 C244,196 276,192 308,196" fill="none" stroke="url(#sgPulmGrad)" stroke-width="24" stroke-linecap="round"/>
                    <path d="M244,212 C226,204 202,202 192,202" fill="none" stroke="#38bdf8" stroke-width="15" stroke-linecap="round" opacity="0.75"/>
                    <text x="316" y="199" font-size="9" fill="#7dd3fc" font-weight="700">PA</text>
                    <text x="296" y="146" font-size="9" fill="#fda4af" font-weight="700">Aorta</text>
                  </g>

                  <!-- LAYER 1: CHAMBERS, SEPTA & PERICARDIUM -->
                  <g id="sgLayerChamber" class="sg-layer">
                    <path d="M232,482 C142,422 126,336 146,274 C162,226 208,218 234,242 C262,216 314,226 328,278 C344,338 320,424 232,482 Z"
                          fill="#5eead4" fill-opacity="0.06" stroke="#5eead4" stroke-width="2" stroke-dasharray="6 4" stroke-opacity="0.65"/>

                    <g class="sg-ext" filter="url(#sgGlow)">
                      <path d="M234,468 C154,414 140,336 158,280 C172,238 210,232 234,254 L234,468 Z" fill="url(#sgHeartExtL)"/>
                      <path d="M234,468 C312,414 330,338 314,282 C302,238 260,232 234,254 L234,468 Z" fill="url(#sgHeartExtR)"/>
                      <path d="M234,468 C154,414 140,336 158,280 C172,238 210,232 234,254 C260,232 302,238 314,282 C330,338 312,414 234,468 Z"
                            fill="none" stroke="#ffe4e6" stroke-width="2.4" stroke-opacity="0.9"/>
                      <circle cx="212" cy="316" r="5.2" fill="#0f172a"/>
                      <circle cx="256" cy="316" r="5.2" fill="#0f172a"/>
                      <text x="190" y="286" font-size="9" fill="#fff" opacity="0.72" font-weight="700">RA</text>
                      <text x="206" y="388" font-size="10" fill="#fff" opacity="0.82" font-weight="700">RV (หน้าสุด)</text>
                      <text x="268" y="382" font-size="9.5" fill="#fff" opacity="0.78" font-weight="700">LV</text>
                    </g>

                    <g class="sg-int" style="display:none">
                      <path d="M234,468 C154,414 140,336 158,280 C172,238 210,232 234,254 C260,232 302,238 314,282 C330,338 312,414 234,468 Z"
                            fill="url(#sgHeartIntBg)" stroke="#5eead4" stroke-width="3.2" filter="url(#sgGlow)"/>
                      <path d="M168,282 C174,252 204,248 224,264 L224,322 L162,322 C158,308 162,294 168,282 Z"
                            fill="#38bdf8" fill-opacity="0.22" stroke="#7dd3fc" stroke-width="1.6"/>
                      <path d="M244,264 C264,248 296,252 304,282 C308,296 310,308 306,322 L244,322 Z"
                            fill="#fb7185" fill-opacity="0.22" stroke="#fda4af" stroke-width="1.6"/>
                      <path d="M166,334 L224,334 L224,442 C188,416 164,376 166,334 Z"
                            fill="#38bdf8" fill-opacity="0.16" stroke="#38bdf8" stroke-width="1.6"/>
                      <path d="M246,334 L302,334 C300,380 278,422 246,448 Z"
                            fill="#f43f5e" fill-opacity="0.2" stroke="#fb7185" stroke-width="2.4"/>
                      <line x1="234" y1="262" x2="234" y2="324" stroke="#ccfbf1" stroke-width="4" stroke-linecap="round"/>
                      <ellipse cx="234" cy="292" rx="4.5" ry="8" fill="#0b1122" stroke="#5eead4" stroke-width="1.5" stroke-dasharray="2 2"/>
                      <path d="M234,332 L234,454" stroke="#ccfbf1" stroke-width="8" stroke-linecap="round"/>
                      <circle cx="222" cy="245" r="3.2" fill="#ffffff"/>
                      <circle cx="246" cy="245" r="3.2" fill="#ffffff"/>
                      <circle cx="222" cy="245" r="1.7" fill="#0f172a"/>
                      <circle cx="246" cy="245" r="1.7" fill="#0f172a"/>
                      <text x="192" y="294" text-anchor="middle" font-size="11" fill="#bae6fd" font-weight="800">RA</text>
                      <text x="276" y="294" text-anchor="middle" font-size="11" fill="#fecdd3" font-weight="800">LA</text>
                      <text x="196" y="392" text-anchor="middle" font-size="11.5" fill="#7dd3fc" font-weight="800">RV</text>
                      <text x="274" y="392" text-anchor="middle" font-size="11.5" fill="#fda4af" font-weight="800">LV</text>
                    </g>
                  </g>

                  <!-- LAYER 2: 4 VALVES & AUSCULTATION POINTS -->
                  <g id="sgLayerValve" class="sg-layer">
                    <g class="sg-int" style="display:none">
                      <ellipse cx="196" cy="330" rx="22" ry="6" fill="#0b1122" stroke="#38bdf8" stroke-width="2.4"/>
                      <text x="196" y="333" text-anchor="middle" font-size="8" fill="#bae6fd" font-weight="800">T</text>
                      <ellipse cx="274" cy="330" rx="22" ry="6" fill="#0b1122" stroke="#f472b6" stroke-width="2.4"/>
                      <text x="274" y="333" text-anchor="middle" font-size="8" fill="#fbcfe8" font-weight="800">M</text>
                      <circle cx="238" cy="284" r="10" fill="#0b1122" stroke="#fb7185" stroke-width="2.4"/>
                      <text x="238" y="287" text-anchor="middle" font-size="8.5" fill="#fecdd3" font-weight="800">A</text>
                      <circle cx="218" cy="272" r="9.5" fill="#0b1122" stroke="#5eead4" stroke-width="2.4"/>
                      <text x="218" y="275" text-anchor="middle" font-size="8.5" fill="#ccfbf1" font-weight="800">P</text>
                    </g>
                    <g class="sg-ext">
                      <circle cx="206" cy="252" r="9" fill="#0b1122" fill-opacity="0.78" stroke="#fb7185" stroke-width="1.8"/>
                      <text x="206" y="255.5" text-anchor="middle" font-size="8.5" fill="#fecdd3" font-weight="800">A</text>
                      <circle cx="256" cy="252" r="9" fill="#0b1122" fill-opacity="0.78" stroke="#5eead4" stroke-width="1.8"/>
                      <text x="256" y="255.5" text-anchor="middle" font-size="8.5" fill="#ccfbf1" font-weight="800">P</text>
                      <circle cx="208" cy="354" r="9" fill="#0b1122" fill-opacity="0.78" stroke="#38bdf8" stroke-width="1.8"/>
                      <text x="208" y="357.5" text-anchor="middle" font-size="8.5" fill="#bae6fd" font-weight="800">T</text>
                      <circle cx="274" cy="404" r="9" fill="#0b1122" fill-opacity="0.78" stroke="#f472b6" stroke-width="1.8"/>
                      <text x="274" y="407.5" text-anchor="middle" font-size="8.5" fill="#fbcfe8" font-weight="800">M</text>
                    </g>
                  </g>

                  <!-- LAYER 3: CONDUCTION SYSTEM -->
                  <g id="sgLayerConduction" class="sg-layer" filter="url(#sgGoldGlow)">
                    <circle cx="182" cy="274" r="6.5" fill="#fde047" stroke="#ffffff" stroke-width="1.6"/>
                    <text x="166" y="264" font-size="8.5" fill="#fef08a" font-weight="800">SA</text>
                    <path d="M186,278 Q202,288 214,308 M185,274 Q212,272 224,306" fill="none" stroke="#fcd34d" stroke-width="2" stroke-dasharray="3 2"/>
                    <circle cx="222" cy="312" r="6" fill="#f59e0b" stroke="#fef08a" stroke-width="1.6"/>
                    <text x="206" y="314" text-anchor="end" font-size="8.5" fill="#fde68a" font-weight="800">AV</text>
                    <path d="M226,318 L234,336 L234,432" fill="none" stroke="#fde047" stroke-width="3.2" stroke-linecap="round"/>
                    <path d="M234,344 C224,380 210,418 184,412 C172,408 168,390 170,368" fill="none" stroke="#fcd34d" stroke-width="2.2" stroke-linecap="round"/>
                    <path d="M234,344 C248,384 264,424 288,414 C300,408 304,386 300,362" fill="none" stroke="#fcd34d" stroke-width="2.4" stroke-linecap="round"/>
                    <path d="M150,520 L186,520 L193,510 L200,520 L210,520 L216,528 L224,492 L232,534 L240,520 L256,520 Q268,504 280,520 L312,520"
                          fill="none" stroke="#fde047" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>
                  </g>

                  <!-- LAYER 4 (FRONT): CORONARY ARTERIES -->
                  <g id="sgLayerVesselFront" class="sg-layer">
                    <g class="sg-ext" fill="none" stroke-linecap="round">
                      <path d="M238,266 C244,296 246,342 238,442" stroke="#fef08a" stroke-width="4.2" opacity="0.35"/>
                      <path d="M238,266 C244,296 246,342 238,442" stroke="#ef4444" stroke-width="3.2"/>
                      <path d="M244,316 L268,342 M245,356 L266,384" stroke="#f87171" stroke-width="2"/>
                      <text x="255" y="346" font-size="8.5" fill="#fee2e2" font-weight="800">LAD</text>
                      <path d="M240,268 C268,274 294,292 308,324" stroke="#a78bfa" stroke-width="3"/>
                      <text x="298" y="302" font-size="8.5" fill="#ddd6fe" font-weight="800">LCx</text>
                      <path d="M222,268 C196,282 178,314 178,368 C180,398 196,422 214,436" stroke="#fb923c" stroke-width="3.2"/>
                      <text x="160" y="352" font-size="8.5" fill="#fed7aa" font-weight="800">RCA</text>
                    </g>
                  </g>
                </g>

                <!-- ON-HEART DISEASE ICON BADGES -->
                <g id="sgBodyPins"></g>
              </svg>

              <!-- 4-Layer Dynamic Atlas Strip -->
              <div class="sg-atlas-strip" id="sgAtlasStrip"></div>

              <!-- 3 Grouped Diagram Maps -->
              <div class="sg-map-stack">
                <button type="button" class="sg-map-banner mi" id="sgMiMapBtn">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <div class="sg-chip-ic" style="border-color:rgba(248,113,113,0.55);">${iconSvg('mapMi', 32)}</div>
                    <div>
                      <div style="font-size:12px;font-weight:700;color:#fecaca;">แผนภาพ ECG Localization &amp; MI Timeline</div>
                      <div style="font-size:11px;color:#cbd5e1;">V1–V4 (LAD) · I,aVL,V5–6 (LCx) · II,III,aVF (RCA) + Pathology วันที่ 0–60</div>
                    </div>
                  </div>
                  <span style="font-size:12px;font-weight:700;color:#fca5a5;white-space:nowrap;">เปิดแผนภาพ →</span>
                </button>

                <button type="button" class="sg-map-banner murmur" id="sgMurmurMapBtn">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <div class="sg-chip-ic" style="border-color:rgba(244,114,182,0.55);">${iconSvg('mapMurmur', 32)}</div>
                    <div>
                      <div style="font-size:12px;font-weight:700;color:#fbcfe8;">แผนภาพ Valvular Murmur &amp; Maneuvers (7 โรค)</div>
                      <div style="font-size:11px;color:#cbd5e1;">เทียบ Systolic vs Diastolic (AS/AR/MS/MR/MVP/HOCM/TR) + Squat vs Valsalva</div>
                    </div>
                  </div>
                  <span style="font-size:12px;font-weight:700;color:#f9a8d4;white-space:nowrap;">เปิดแผนภาพ →</span>
                </button>

                <button type="button" class="sg-map-banner chd" id="sgChdMapBtn">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <div class="sg-chip-ic" style="border-color:rgba(94,234,212,0.55);">${iconSvg('mapChd', 32)}</div>
                    <div>
                      <div style="font-size:12px;font-weight:700;color:#ccfbf1;">แผนภาพ Congenital Heart Disease (Acyanotic vs Cyanotic)</div>
                      <div style="font-size:11px;color:#cbd5e1;">เทียบ ASD · VSD · PDA · CoA vs ToF · TGA (Shunt · ห้องโต · CXR · ยา)</div>
                    </div>
                  </div>
                  <span style="font-size:12px;font-weight:700;color:#5eead4;white-space:nowrap;">เปิดแผนภาพ →</span>
                </button>
              </div>
            </div>

            <!-- Right Wing -->
            <div>
              <div class="sg-wing-head right"><span>MI · Arrhythmia &amp; ECG · Pericardium &amp; หลอดเลือด</span><span id="sgRightCount"></span></div>
              <div class="sg-wing-grid" id="sgRightWing"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="sg-modal-bg" id="sgModalBg">
        <div class="sg-modal" id="sgModalBox"></div>
      </div>
      <div class="sg-hover-card" id="sgHoverCard" aria-hidden="true"></div>
    `;

    const el = (sel) => container.querySelector(sel);
    const modalBg = el('#sgModalBg');
    const modalBox = el('#sgModalBox');
    let hoverCard = document.getElementById('sgHoverCardGlobal');
    if (!hoverCard) {
      hoverCard = document.createElement('div');
      hoverCard.id = 'sgHoverCardGlobal';
      hoverCard.className = 'sg-hover-card';
      hoverCard.setAttribute('aria-hidden', 'true');
      document.body.appendChild(hoverCard);
    }
    const localHc = el('#sgHoverCard');
    if (localHc) localHc.remove();

    function getFiltered() {
      return D.CARDS.filter(c => {
        if (state.filter === 'exam') return !!c.exam && c.exam !== 'B7';
        if (state.filter === 'chd') return c.group === 'chd';
        if (state.filter === 'valve') return c.group === 'valve';
        if (state.filter === 'mi') return c.group === 'mi';
        if (state.filter === 'ecg') return c.group === 'ecg';
        if (state.filter === 'peri') return c.group === 'peri';
        return true;
      });
    }

    function renderFilters() {
      const filters = [
        { k: 'all', l: `ทั้งหมด (${D.CARDS.length})` },
        { k: 'exam', l: `ออกข้อสอบ MDCU แล้ว (${D.CARDS.filter(c => c.exam && c.exam !== 'B7').length})` },
        { k: 'chd', l: '♥ CHD & Embryo (7)' },
        { k: 'valve', l: '◆ Valve & Murmur (9)' },
        { k: 'mi', l: '★ MI & Coronary (4)' },
        { k: 'ecg', l: '△ Arrhythmia & ECG (7)' },
        { k: 'peri', l: '□ Pericardium & Vessel (5)' }
      ];
      el('#sgFilterBar').innerHTML = filters.map(f =>
        `<button type="button" class="sg-pill${state.filter === f.k ? ' active' : ''}" data-filter="${f.k}">${esc(f.l)}</button>`
      ).join('');
    }

    function renderAtlas() {
      const a = D.ATLAS[state.view];
      const boxes = [];
      if (state.layers.chamber) boxes.push(`<div class="sg-atlas-box chamber"><strong>1. ห้องหัวใจ ผนังกั้น &amp; เยื่อหุ้ม (${state.view === 'exterior' ? 'ภายนอก' : '4 ห้อง'})</strong>${esc(a.chamber)}</div>`);
      if (state.layers.valve) boxes.push(`<div class="sg-atlas-box valve"><strong>2. ลิ้นหัวใจ 4 ลิ้น &amp; จุดฟังเสียง Murmur</strong>${esc(a.valve)}</div>`);
      if (state.layers.conduction) boxes.push(`<div class="sg-atlas-box conduction"><strong>3. ระบบนำไฟฟ้า &amp; คลื่น ECG</strong>${esc(a.conduction)}</div>`);
      if (state.layers.vessel) boxes.push(`<div class="sg-atlas-box vessel"><strong>4. หลอดเลือดเลี้ยงหัวใจ &amp; หลอดเลือดใหญ่</strong>${esc(a.vessel)}</div>`);
      el('#sgAtlasStrip').innerHTML = boxes.join('');
    }

    function makeChip(c) {
      const isExam = !!c.exam && c.exam !== 'B7';
      return `
        <button type="button" class="sg-chip${isExam ? ' has-exam' : ''}${state.hoveredId === c.id ? ' is-hovered' : ''}" data-card="${esc(c.id)}">
          <div class="sg-chip-ic">${iconSvg(c.icon, 32)}</div>
          <div class="sg-chip-txt">
            <div class="sg-chip-name"><span>${esc(c.short)}</span>${isExam ? '<span class="sg-exam-dot"></span>' : ''}</div>
            <div class="sg-chip-sub">${esc(c.sub)}</div>
          </div>
        </button>
      `;
    }

    function renderWings() {
      const list = getFiltered();
      const L = list.filter(c => c.wing === 'left');
      const R = list.filter(c => c.wing === 'right');
      el('#sgLeftWing').innerHTML = L.map(makeChip).join('') || '<div style="font-size:12px;color:#64748b;padding:12px;">ไม่มีรายการในตัวกรองนี้</div>';
      el('#sgRightWing').innerHTML = R.map(makeChip).join('') || '<div style="font-size:12px;color:#64748b;padding:12px;">ไม่มีรายการในตัวกรองนี้</div>';
      el('#sgLeftCount').textContent = L.length + ' โรค';
      el('#sgRightCount').textContent = R.length + ' โรค';
    }

    function layoutPins(items) {
      const pts = items.map(c => ({ c, x: c.bx, y: c.by }));
      const minD = 30;
      for (let iter = 0; iter < 8; iter++) {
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
      if (group === 'chd') {
        const s = r / 12.5;
        return `<path d="M0,12.5 C-11,5 -15,-3 -11,-9.5 C-7.5,-14.5 -1.5,-12.5 0,-7.5 C1.5,-12.5 7.5,-14.5 11,-9.5 C15,-3 11,5 0,12.5 Z" transform="translate(${bx.toFixed(1)},${by.toFixed(1)}) scale(${s.toFixed(2)})" fill="#0b1328" stroke="${strokeCol}" stroke-width="${(sw / s).toFixed(2)}" stroke-linejoin="round"/>`;
      }
      if (group === 'valve') {
        const d = r * 1.24;
        return `<polygon points="${bx.toFixed(1)},${(by - d).toFixed(1)} ${(bx + d).toFixed(1)},${by.toFixed(1)} ${bx.toFixed(1)},${(by + d).toFixed(1)} ${(bx - d).toFixed(1)},${by.toFixed(1)}" fill="#0b1328" stroke="${strokeCol}" stroke-width="${sw}" stroke-linejoin="round"/>`;
      }
      if (group === 'mi') {
        const pts = [];
        for (let i = 0; i < 10; i++) {
          const ang = -Math.PI / 2 + (i * Math.PI) / 5;
          const rad = i % 2 === 0 ? r * 1.26 : r * 0.78;
          pts.push(`${(bx + Math.cos(ang) * rad).toFixed(1)},${(by + Math.sin(ang) * rad).toFixed(1)}`);
        }
        return `<polygon points="${pts.join(' ')}" fill="#0b1328" stroke="${strokeCol}" stroke-width="${sw}" stroke-linejoin="round"/>`;
      }
      if (group === 'ecg') {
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
        if (c.cat === 'chamber' && !state.layers.chamber) return false;
        if (c.cat === 'valve' && !state.layers.valve) return false;
        if (c.cat === 'conduction' && !state.layers.conduction) return false;
        if (c.cat === 'vessel' && !state.layers.vessel) return false;
        return true;
      });
      const laid = layoutPins(shown);
      laid.sort((a, b) => (a.c.id === state.hoveredId ? 1 : b.c.id === state.hoveredId ? -1 : 0));
      el('#sgBodyPins').innerHTML = laid.map(({ c, x: bx, y: by }) => {
        const isHov = state.hoveredId === c.id;
        const onSide = c.view === 'both' || c.view === state.view;
        const isExam = !!c.exam && c.exam !== 'B7';
        const r = isHov ? 20.5 : 13.8;
        const strokeCol = isHov ? '#ffffff' : (isExam ? '#fbbf24' : c.color);
        const icR = c.group === 'ecg' ? r * 0.62 : (c.group === 'mi' || c.group === 'chd') ? r * 0.68 : c.group === 'valve' ? r * 0.74 : r - 2.4;
        const icY = c.group === 'ecg' ? by + r * 0.14 : c.group === 'chd' ? by - r * 0.06 : by;
        return `
          <g class="sg-body-badge" data-card="${esc(c.id)}" opacity="${isHov ? 1 : (onSide ? 0.98 : 0.85)}">
            <line x1="${c.x}" y1="${c.y}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${strokeCol}" stroke-width="${isHov ? 2.2 : 1.1}" stroke-dasharray="${onSide ? '2.5 2.5' : '1.5 3'}" opacity="${isHov ? 0.96 : 0.6}"/>
            <circle cx="${c.x}" cy="${c.y}" r="${isHov ? 4.4 : 2.7}" fill="${strokeCol}"/>
            ${pinFrameSvg(c.group, bx, by, r, strokeCol, isHov ? 2.4 : 1.65)}
            <svg x="${(bx - icR).toFixed(1)}" y="${(icY - icR).toFixed(1)}" width="${(icR * 2).toFixed(1)}" height="${(icR * 2).toFixed(1)}" viewBox="0 0 64 64">
              ${D.ICON_INNER[c.icon] || D.ICON_INNER.tof}
            </svg>
            ${isHov ? `<rect x="${(bx - 58).toFixed(1)}" y="${(by + r + 4).toFixed(1)}" width="116" height="18" rx="5" fill="#091024" stroke="${strokeCol}" stroke-width="1"/><text x="${bx.toFixed(1)}" y="${(by + r + 16).toFixed(1)}" text-anchor="middle" font-size="8.8" font-weight="700" fill="#ffffff">${esc(c.short)}</text>` : ''}
          </g>
        `;
      }).join('');
    }

    function positionHoverCard() {
      // Centered via CSS (left:50%, top:50%) so it never clips off-frame
    }

    function showHoverCard(c, ev) {
      if (!c || modalBg.classList.contains('open')) { hideHoverCard(); return; }
      const blur = state.quizMode ? ' sg-blur' : '';
      const isExam = !!c.exam && c.exam !== 'B7';
      hoverCard.style.borderColor = isExam ? 'rgba(251,191,36,0.75)' : c.color;
      hoverCard.innerHTML = `
        <div class="sg-hc-head">
          <div class="sg-hc-ic" style="border-color:${c.color};">${iconSvg(c.icon, 38)}</div>
          <div style="min-width:0;flex:1;">
            <div style="display:flex;flex-wrap:wrap;gap:4px;">
              <span class="sg-badge" style="font-size:9.5px;padding:1px 7px;">ภาพจำ: ${esc(c.sub)}</span>
              ${isExam ? `<span class="sg-badge amber" style="font-size:9.5px;padding:1px 7px;">ออกสอบ MDCU: ${esc(c.exam)}</span>` : ''}
            </div>
            <div class="sg-hc-title">${esc(c.title)}</div>
          </div>
        </div>
        <div class="sg-hc-sec cause"><div class="sg-hc-lbl" style="color:#7dd3fc;">สาเหตุ / โจทย์</div><div>${esc(c.cause)}</div></div>
        <div class="sg-hc-sec sign"><div class="sg-hc-lbl" style="color:#5eead4;">อาการเด่น &amp; Sign</div><div class="${blur}">${esc(c.sign)}</div></div>
        <div class="sg-hc-sec trap"><div class="sg-hc-lbl" style="color:#fcd34d;">จุดออกข้อสอบ &amp; กับดัก</div><div class="${blur}">${esc(c.trap)}</div></div>
        <div class="sg-hc-foot"><span>${esc(c.refLabel || 'B7')}</span><span>คลิกเพื่อเปิด Pop-up / อ่านบทเต็ม</span></div>
      `;
      hoverCard.classList.add('show');
      positionHoverCard(ev);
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
      const blur = state.quizMode ? ' sg-blur' : '';
      const isExam = !!c.exam && c.exam !== 'B7';

      modalBox.innerHTML = `
        <button type="button" class="sg-close" id="sgCloseBtn">✕</button>
        <div class="sg-modal-head">
          <div class="sg-modal-ic" style="border-color:${c.color};">${iconSvg(c.icon, 74)}</div>
          <div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
              <span class="sg-badge">ภาพจำ: ${esc(c.sub)}</span>
              ${isExam ? `<span class="sg-badge amber">ออกข้อสอบ MDCU: ${esc(c.exam)}</span>` : '<span class="sg-badge">เนื้อหา B7</span>'}
            </div>
            <h2 style="margin:0;font-size:1.15rem;color:#ffffff;">${esc(c.title)}</h2>
          </div>
        </div>
        <div class="sg-card-sec cause">
          <div class="sg-sec-lbl" style="color:#7dd3fc;">สาเหตุ / สถานการณ์ในโจทย์</div>
          <div>${esc(c.cause)}</div>
        </div>
        <div class="sg-card-sec sign">
          <div class="sg-sec-lbl" style="color:#5eead4;">อาการเด่นชัด &amp; Sign ที่ต้องจำ</div>
          <div class="sg-rev${blur}">${esc(c.sign)}</div>
        </div>
        <div class="sg-card-sec trap">
          <div class="sg-sec-lbl" style="color:#fcd34d;">จุดออกข้อสอบ &amp; กับดัก</div>
          <div class="sg-rev${blur}">${esc(c.trap)}</div>
        </div>
        <div class="sg-modal-foot">
          <div style="display:flex;gap:6px;">
            <button type="button" class="sg-btn" data-jump="${esc(prev.id)}">← ${esc(prev.short)}</button>
            <button type="button" class="sg-btn" data-jump="${esc(next.id)}">${esc(next.short)} →</button>
          </div>
          <a class="sg-link-btn" href="${esc(c.ref || '#/b7/1')}">เปิดอ่าน ${esc(c.refLabel || 'B7')} →</a>
        </div>
      `;
      modalBg.classList.add('open');
    }

    function openMiModal() {
      const sel = state.miSelected;
      const stg = state.miStageSelected;
      const op = (k) => (sel === 'all' || sel === k) ? 1 : 0.25;
      const blur = state.quizMode ? ' sg-blur' : '';
      const filteredTerr = sel === 'all' ? D.MI_TERRITORIES : D.MI_TERRITORIES.filter(t => t.id === sel);
      const filteredStages = stg === 'all' ? D.MI_TIMELINE : D.MI_TIMELINE.filter(s => s.id === stg);

      modalBox.innerHTML = `
        <button type="button" class="sg-close" id="sgCloseBtn">✕</button>
        <div style="padding-right:36px;padding-bottom:10px;border-bottom:1px solid rgba(248,113,113,0.28);">
          <span class="sg-badge rose">GROUPED MAP 1 · ECG LOCALIZATION &amp; MI TIMELINE</span>
          <h2 style="margin:6px 0 0;font-size:1.1rem;color:#fff;">แผนภาพผนังหัวใจ (Lead → Wall → Artery) + MI Pathology Timeline</h2>
        </div>

        <div style="margin-top:12px;border-radius:16px;background:#070d1e;border:1px solid rgba(248,113,113,0.3);padding:10px;">
          <svg viewBox="0 0 640 265" style="width:100%;height:auto;display:block;user-select:none;">
            <g transform="translate(172, 134)">
              <path style="cursor:pointer" data-mi="lad" opacity="${op('lad')}"
                    d="M-86,-48 A98,98 0 0,1 86,-48 L46,-26 A52,52 0 0,0 -46,-26 Z"
                    fill="#ef4444" fill-opacity="0.45" stroke="#fca5a5" stroke-width="2"/>
              <path style="cursor:pointer" data-mi="lcx" opacity="${op('lcx')}"
                    d="M86,-48 A98,98 0 0,1 86,48 L46,26 A52,52 0 0,0 46,-26 Z"
                    fill="#a78bfa" fill-opacity="0.45" stroke="#ddd6fe" stroke-width="2"/>
              <path style="cursor:pointer" data-mi="rca" opacity="${op('rca')}"
                    d="M86,48 A98,98 0 0,1 -54,82 L-28,44 A52,52 0 0,0 46,26 Z"
                    fill="#fb923c" fill-opacity="0.45" stroke="#fed7aa" stroke-width="2"/>
              <path style="cursor:pointer" data-mi="post" opacity="${op('post')}"
                    d="M-54,82 A98,98 0 0,1 -86,48 L-46,26 A52,52 0 0,0 -28,44 Z"
                    fill="#38bdf8" fill-opacity="0.48" stroke="#bae6fd" stroke-width="2"/>
              <path style="cursor:pointer" data-mi="rv" opacity="${op('rv')}"
                    d="M-86,-48 C-146,-22 -146,38 -86,48 L-86,28 C-118,22 -118,-14 -86,-28 Z"
                    fill="#fcd34d" fill-opacity="0.38" stroke="#fde047" stroke-width="2"/>
              <circle r="50" fill="#0b1122" stroke="#5eead4" stroke-opacity="0.4" stroke-width="1.5"/>
              <text x="0" y="-3" text-anchor="middle" font-size="11" fill="#e2e8f0" font-weight="800">LV Cavity</text>
              <text x="0" y="13" text-anchor="middle" font-size="9" fill="#94a3b8">แตะผนังเพื่อกรอง</text>
              <text x="0" y="-68" text-anchor="middle" font-size="10.5" fill="#fff" font-weight="800">LAD · V1–V4</text>
              <text x="72" y="4" text-anchor="middle" font-size="10" fill="#fff" font-weight="800">LCx</text>
              <text x="18" y="74" text-anchor="middle" font-size="10" fill="#fff" font-weight="800">RCA</text>
              <text x="-112" y="4" text-anchor="middle" font-size="9.5" fill="#fef08a" font-weight="800">RV</text>
            </g>

            <g transform="translate(324, 16)">
              ${D.MI_TERRITORIES.map((t, i) => `
                <g style="cursor:pointer" data-mi="${t.id}" opacity="${op(t.id)}" transform="translate(0, ${i * 47})">
                  <rect x="0" y="0" width="302" height="40" rx="9" fill="#0f172a" stroke="${t.color}" stroke-width="${sel === t.id ? 2.4 : 1.3}"/>
                  <circle cx="16" cy="20" r="6" fill="${t.color}"/>
                  <text x="30" y="17" font-size="11" fill="#ffffff" font-weight="800">${esc(t.name)}</text>
                  <text x="30" y="32" font-size="9.8" fill="#cbd5e1">${esc(t.leads)}</text>
                </g>
              `).join('')}
            </g>
          </svg>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:10px;font-size:12px;">
          <span style="color:#fecaca;font-weight:700;">1. ECG Localization (แตะบนรูป LV เพื่อกรอง)</span>
          <div style="display:flex;gap:6px;">
            ${sel !== 'all' ? '<button type="button" class="sg-pill active" data-mi="all">แสดงทุกผนัง</button>' : ''}
            <a class="sg-link-btn" href="#/b7/15">อ่าน B7 กล่อง 15 →</a>
          </div>
        </div>
        <div>
          ${filteredTerr.map(t => `
            <div class="sg-map-card hot" style="border-color:${t.color}66;">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;">
                <strong style="color:#fff;">${esc(t.name)}</strong>
                <span class="sg-badge" style="border-color:${t.color};color:#fff;">${esc(t.leads)}</span>
              </div>
              <div style="color:#cbd5e1;margin-top:3px;">หลอดเลือด: ${esc(t.artery)}</div>
              <div class="sg-rev${blur}" style="color:#fef08a;margin-top:3px;">${esc(t.note)}</div>
            </div>
          `).join('')}
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:16px;padding-top:12px;border-top:1px solid rgba(148,163,184,0.2);font-size:12px;">
          <span style="color:#fde68a;font-weight:700;">2. MI Pathology &amp; Complications Timeline (แตะช่วงเวลา)</span>
          <a class="sg-link-btn" href="#/b7/19">อ่าน B7 กล่อง 19 →</a>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">
          <button type="button" class="sg-pill${stg === 'all' ? ' active' : ''}" data-mistage="all">ทุกช่วงเวลา</button>
          ${D.MI_TIMELINE.map(s => `<button type="button" class="sg-pill${stg === s.id ? ' active' : ''}" data-mistage="${s.id}">${esc(s.time)}</button>`).join('')}
        </div>
        <div>
          ${filteredStages.map(s => `
            <div class="sg-map-card${s.id === 't3' ? ' hot' : ''}" style="border-left:4px solid ${s.color};">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;">
                <strong style="color:#fff;">${esc(s.time)}</strong>
                <span style="font-size:11px;color:#94a3b8;">Gross: ${esc(s.gross)}</span>
              </div>
              <div style="color:#ccfbf1;margin-top:2px;"><strong>Micro:</strong> ${esc(s.micro)}</div>
              <div class="sg-rev${blur}" style="color:#fef08a;margin-top:2px;"><strong>Complication:</strong> ${esc(s.comp)}</div>
            </div>
          `).join('')}
        </div>
      `;
      modalBg.classList.add('open');
    }

    function openMurmurModal() {
      const sel = state.murmurSelected;
      const mv = state.maneuverMode;
      const op = (k) => (sel === 'all' || sel === k) ? 1 : 0.25;
      const blur = state.quizMode ? ' sg-blur' : '';
      const filtered = sel === 'all' ? D.MURMURS : D.MURMURS.filter(m => m.id === sel);

      const maneuvers = [
        { k:'valsalva', t:'Valsalva / ยืน (↓Preload)', desc:'ส่วนใหญ่เบาลง · ยกเว้น HOCM & MVP ดังขึ้น!' },
        { k:'squat', t:'Squat / ยกขา (↑Preload)', desc:'ส่วนใหญ่ดังขึ้น · ยกเว้น HOCM & MVP เบาลง!' },
        { k:'handgrip', t:'Handgrip (↑Afterload)', desc:'MR, AR, VSD ดังขึ้น · AS & HOCM เบาลง!' },
        { k:'insp', t:'หายใจเข้า (Inspiration)', desc:'Right-sided (TR/TS/PS/PR) ดังขึ้น (Carvallo)!' }
      ];

      modalBox.innerHTML = `
        <button type="button" class="sg-close" id="sgCloseBtn">✕</button>
        <div style="padding-right:36px;padding-bottom:10px;border-bottom:1px solid rgba(244,114,182,0.28);">
          <span class="sg-badge rose">GROUPED MAP 2 · VALVULAR MURMUR &amp; MANEUVERS</span>
          <h2 style="margin:6px 0 0;font-size:1.1rem;color:#fff;">แผนภาพเสียงฟู่หัวใจ (Systolic vs Diastolic) + ผลของ Maneuvers</h2>
        </div>

        <div style="margin-top:12px;border-radius:16px;background:#070d1e;border:1px solid rgba(244,114,182,0.3);padding:10px;">
          <svg viewBox="0 0 640 250" style="width:100%;height:auto;display:block;user-select:none;">
            <rect x="82" y="12" width="234" height="224" rx="8" fill="#fb7185" fill-opacity="0.06" stroke="#fb7185" stroke-opacity="0.22" stroke-dasharray="4 4"/>
            <text x="199" y="28" text-anchor="middle" font-size="11" fill="#fda4af" font-weight="800">SYSTOLE (S1 → S2)</text>
            <rect x="330" y="12" width="292" height="224" rx="8" fill="#38bdf8" fill-opacity="0.06" stroke="#38bdf8" stroke-opacity="0.22" stroke-dasharray="4 4"/>
            <text x="476" y="28" text-anchor="middle" font-size="11" fill="#7dd3fc" font-weight="800">DIASTOLE (S2 → S1 · ผิดปกติเสมอ!)</text>

            <line x1="88" y1="36" x2="88" y2="230" stroke="#5eead4" stroke-width="2.4"/>
            <text x="88" y="244" text-anchor="middle" font-size="10.5" fill="#5eead4" font-weight="800">S1</text>
            <line x1="322" y1="36" x2="322" y2="230" stroke="#5eead4" stroke-width="2.4"/>
            <text x="322" y="244" text-anchor="middle" font-size="10.5" fill="#5eead4" font-weight="800">S2</text>
            <line x1="612" y1="36" x2="612" y2="230" stroke="#5eead4" stroke-width="2.4"/>
            <text x="612" y="244" text-anchor="middle" font-size="10.5" fill="#5eead4" font-weight="800">S1</text>

            <g style="cursor:pointer" data-murmur="as" opacity="${op('as')}">
              <text x="10" y="64" font-size="10.5" fill="#fda4af" font-weight="800">AS / HOCM</text>
              <polygon points="104,60 205,42 306,60 205,78" fill="#fb7185" fill-opacity="0.35" stroke="#fb7185" stroke-width="2"/>
              <text x="205" y="63" text-anchor="middle" font-size="9.5" fill="#fff" font-weight="700">Crescendo-Decrescendo</text>
            </g>

            <g style="cursor:pointer" data-murmur="mr" opacity="${op('mr')}">
              <text x="10" y="112" font-size="10.5" fill="#f43f5e" font-weight="800">MR / TR</text>
              <rect x="92" y="94" width="226" height="28" rx="4" fill="#f43f5e" fill-opacity="0.32" stroke="#f43f5e" stroke-width="2"/>
              <text x="205" y="112" text-anchor="middle" font-size="9.5" fill="#fff" font-weight="700">Holosystolic (Pansystolic)</text>
            </g>

            <g style="cursor:pointer" data-murmur="mvp" opacity="${op('mvp')}">
              <text x="10" y="158" font-size="10.5" fill="#c084fc" font-weight="800">MVP</text>
              <line x1="196" y1="138" x2="196" y2="170" stroke="#fde047" stroke-width="3.2"/>
              <text x="196" y="135" text-anchor="middle" font-size="8.5" fill="#fde047" font-weight="800">CLICK</text>
              <polygon points="200,154 318,142 318,166" fill="#c084fc" fill-opacity="0.38" stroke="#c084fc" stroke-width="1.8"/>
            </g>

            <g style="cursor:pointer" data-murmur="ar" opacity="${op('ar')}">
              <text x="10" y="198" font-size="10.5" fill="#38bdf8" font-weight="800">AR</text>
              <polygon points="326,180 518,196 326,212" fill="#38bdf8" fill-opacity="0.35" stroke="#38bdf8" stroke-width="2"/>
              <text x="404" y="200" text-anchor="middle" font-size="9.5" fill="#fff" font-weight="700">Early Diastolic Blowing</text>
            </g>

            <g style="cursor:pointer" data-murmur="ms" opacity="${op('ms')}">
              <text x="336" y="72" font-size="10.5" fill="#f472b6" font-weight="800">MS</text>
              <line x1="364" y1="54" x2="364" y2="86" stroke="#fde047" stroke-width="2.8"/>
              <text x="364" y="50" text-anchor="middle" font-size="8.5" fill="#fde047" font-weight="800">OS</text>
              <path d="M372,70 Q440,56 540,70 L608,60 L608,80 L540,70 Q440,84 372,70 Z" fill="#f472b6" fill-opacity="0.35" stroke="#f472b6" stroke-width="1.8"/>
              <text x="488" y="102" text-anchor="middle" font-size="9.5" fill="#fbcfe8" font-weight="700">Mid-diastolic Rumble + Presystolic</text>
            </g>
          </svg>
        </div>

        <div style="margin-top:12px;">
          <div style="font-size:11.5px;color:#fbcfe8;font-weight:700;">เลือก Maneuver เพื่อดูว่าโรคไหนเสียงดังขึ้น (↑) หรือเบาลง (↓):</div>
          <div class="sg-maneuver-grid">
            ${maneuvers.map(m => `
              <button type="button" class="sg-maneuver-btn${mv === m.k ? ' active' : ''}" data-maneuver="${m.k}">
                <div style="color:#fff;">${esc(m.t)}</div>
                <div style="font-size:10px;color:#f9a8d4;margin-top:2px;">${esc(m.desc)}</div>
              </button>
            `).join('')}
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:12px;font-size:12px;">
          <div style="display:flex;flex-wrap:wrap;gap:5px;">
            <button type="button" class="sg-pill${sel === 'all' ? ' active' : ''}" data-murmur="all">ทั้งหมด (7)</button>
            ${D.MURMURS.map(m => `<button type="button" class="sg-pill${sel === m.id ? ' active' : ''}" data-murmur="${m.id}">${esc(m.id.toUpperCase())}</button>`).join('')}
          </div>
          <a class="sg-link-btn" href="#/b7/24">อ่าน B7 กล่อง 24 →</a>
        </div>

        <div>
          ${filtered.map(m => {
            const eff = m.maneuver[mv];
            const isUp = eff.startsWith('↑');
            const isDown = eff.startsWith('↓');
            return `
              <div class="sg-map-card" style="border-left:4px solid ${m.color};">
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;align-items:center;">
                  <div><strong style="color:#fff;">${esc(m.name)}</strong> <span class="sg-badge" style="margin-left:4px;">${esc(m.phase)}</span></div>
                  <span class="sg-badge" style="background:${isUp ? 'rgba(34,197,94,0.2)' : isDown ? 'rgba(239,68,68,0.2)' : 'rgba(148,163,184,0.2)'};border-color:${isUp ? '#4ade80' : isDown ? '#f87171' : '#94a3b8'};color:#fff;">${esc(eff)}</span>
                </div>
                <div style="color:#cbd5e1;margin-top:3px;"><strong>ตำแหน่ง:</strong> ${esc(m.loc)} · <strong>รูปร่าง:</strong> ${esc(m.shape)}</div>
                <div class="sg-rev${blur}" style="color:#fef08a;margin-top:3px;">${esc(m.key)}</div>
              </div>
            `;
          }).join('')}
        </div>
      `;
      modalBg.classList.add('open');
    }

    function openChdModal() {
      const sel = state.chdSelected;
      const op = (k) => (sel === 'all' || sel === k) ? 1 : 0.25;
      const blur = state.quizMode ? ' sg-blur' : '';
      const filtered = sel === 'all' ? D.CHDS : D.CHDS.filter(x => x.id === sel || x.group === sel);

      modalBox.innerHTML = `
        <button type="button" class="sg-close" id="sgCloseBtn">✕</button>
        <div style="padding-right:36px;padding-bottom:10px;border-bottom:1px solid rgba(94,234,212,0.28);">
          <span class="sg-badge">GROUPED MAP 3 · CONGENITAL HEART DISEASE</span>
          <h2 style="margin:6px 0 0;font-size:1.1rem;color:#fff;">แผนภาพ CHD: Acyanotic (L→R Shunt) vs Cyanotic (R→L / Parallel)</h2>
        </div>

        <div style="margin-top:12px;border-radius:16px;background:#070d1e;border:1px solid rgba(94,234,212,0.28);padding:10px;">
          <svg viewBox="0 0 640 230" style="width:100%;height:auto;display:block;user-select:none;">
            <rect x="10" y="10" width="380" height="210" rx="12" fill="#2dd4bf" fill-opacity="0.06" stroke="#2dd4bf" stroke-opacity="0.35" stroke-dasharray="4 4"/>
            <text x="24" y="30" font-size="11.5" fill="#5eead4" font-weight="800">ACYANOTIC (ไม่เขียว · L → R Shunt / ตีบ)</text>
            ${D.CHDS.filter(x => x.group === 'acyanotic').map((x, i) => `
              <g style="cursor:pointer" data-chd="${x.id}" opacity="${op(x.id)}" transform="translate(${22 + (i % 2) * 182}, ${44 + Math.floor(i / 2) * 84})">
                <rect x="0" y="0" width="172" height="72" rx="10" fill="#0f172a" stroke="${x.color}" stroke-width="${sel === x.id ? 2.4 : 1.5}"/>
                <text x="12" y="21" font-size="11" fill="#fff" font-weight="800">${esc(x.id.toUpperCase())}</text>
                <text x="12" y="37" font-size="9.5" fill="${x.color}" font-weight="700">${esc(x.chambers)}</text>
                <text x="12" y="54" font-size="8.8" fill="#cbd5e1">${esc(x.murmur.slice(0, 28))}…</text>
              </g>
            `).join('')}

            <rect x="404" y="10" width="226" height="210" rx="12" fill="#38bdf8" fill-opacity="0.08" stroke="#38bdf8" stroke-opacity="0.4" stroke-dasharray="4 4"/>
            <text x="418" y="30" font-size="11.5" fill="#7dd3fc" font-weight="800">CYANOTIC (เขียว · R → L)</text>
            ${D.CHDS.filter(x => x.group === 'cyanotic').map((x, i) => `
              <g style="cursor:pointer" data-chd="${x.id}" opacity="${op(x.id)}" transform="translate(416, ${44 + i * 84})">
                <rect x="0" y="0" width="202" height="72" rx="10" fill="#0f172a" stroke="${x.color}" stroke-width="${sel === x.id ? 2.4 : 1.5}"/>
                <text x="12" y="21" font-size="11" fill="#fff" font-weight="800">${esc(x.name)}</text>
                <text x="12" y="37" font-size="9.5" fill="#fde047" font-weight="700">${esc(x.cxr.split('·')[0])}</text>
                <text x="12" y="54" font-size="8.8" fill="#cbd5e1">${esc(x.shunt)}</text>
              </g>
            `).join('')}
          </svg>
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-top:10px;font-size:12px;">
          <div style="display:flex;flex-wrap:wrap;gap:5px;">
            <button type="button" class="sg-pill${sel === 'all' ? ' active' : ''}" data-chd="all">ทั้งหมด (6)</button>
            <button type="button" class="sg-pill${sel === 'acyanotic' ? ' active' : ''}" data-chd="acyanotic">Acyanotic (4)</button>
            <button type="button" class="sg-pill${sel === 'cyanotic' ? ' active' : ''}" data-chd="cyanotic">Cyanotic (2)</button>
          </div>
          <div style="display:flex;gap:6px;">
            <a class="sg-link-btn" href="#/b7/4">B7 กล่อง 4 →</a>
            <a class="sg-link-btn" href="#/b7/5">B7 กล่อง 5 →</a>
          </div>
        </div>

        <div>
          ${filtered.map(x => `
            <div class="sg-map-card${x.group === 'cyanotic' ? ' cyan' : ''}" style="border-left:4px solid ${x.color};">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;">
                <strong style="color:#fff;">${esc(x.name)}</strong>
                <span class="sg-badge" style="color:${x.color};border-color:${x.color};">${esc(x.shunt)}</span>
              </div>
              <div style="color:#ccfbf1;margin-top:3px;"><strong>ห้องที่โต:</strong> ${esc(x.chambers)} · <strong>CXR:</strong> ${esc(x.cxr)}</div>
              <div style="color:#cbd5e1;margin-top:2px;"><strong>Murmur / Sign:</strong> ${esc(x.murmur)}</div>
              <div class="sg-rev${blur}" style="color:#fef08a;margin-top:3px;"><strong>จุดออกข้อสอบ:</strong> ${esc(x.key)}</div>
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

    // Event Delegation
    container.addEventListener('click', (e) => {
      const vBtn = e.target.closest('[data-view]');
      if (vBtn) {
        state.view = vBtn.dataset.view;
        container.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('is-on-teal', b.dataset.view === state.view));
        container.querySelectorAll('.sg-ext').forEach(g => g.style.display = state.view === 'exterior' ? '' : 'none');
        container.querySelectorAll('.sg-int').forEach(g => g.style.display = state.view === 'interior' ? '' : 'none');
        el('#sgViewTag').textContent = state.view === 'exterior' ? 'EXTERIOR · มุมภายนอก' : 'INTERIOR · ผ่ากลาง 4 ห้อง';
        renderAll();
        return;
      }

      const lBtn = e.target.closest('[data-layer]');
      if (lBtn) {
        const k = lBtn.dataset.layer;
        state.layers[k] = !state.layers[k];
        const onCls = { chamber: 'is-on-teal', valve: 'is-on-rose', conduction: 'is-on-amber', vessel: 'is-on-red' };
        lBtn.classList.toggle(onCls[k], state.layers[k]);
        if (k === 'chamber') el('#sgLayerChamber').classList.toggle('hidden-layer', !state.layers[k]);
        if (k === 'valve') el('#sgLayerValve').classList.toggle('hidden-layer', !state.layers[k]);
        if (k === 'conduction') el('#sgLayerConduction').classList.toggle('hidden-layer', !state.layers[k]);
        if (k === 'vessel') {
          el('#sgLayerVesselBack').classList.toggle('hidden-layer', !state.layers[k]);
          el('#sgLayerVesselFront').classList.toggle('hidden-layer', !state.layers[k]);
        }
        renderBodyPins();
        renderAtlas();
        return;
      }

      if (e.target.closest('#sgQuizBtn')) {
        state.quizMode = !state.quizMode;
        const b = el('#sgQuizBtn');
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

      if (e.target.closest('#sgMiMapBtn')) {
        state.miSelected = 'all';
        state.miStageSelected = 'all';
        openMiModal();
        return;
      }
      if (e.target.closest('#sgMurmurMapBtn')) {
        state.murmurSelected = 'all';
        openMurmurModal();
        return;
      }
      if (e.target.closest('#sgChdMapBtn')) {
        state.chdSelected = 'all';
        openChdModal();
        return;
      }

      const cardEl = e.target.closest('[data-card]');
      if (cardEl) {
        hideHoverCard();
        openCardModal(cardEl.dataset.card);
        return;
      }

      if (e.target === modalBg || e.target.closest('#sgCloseBtn') || e.target.closest('a.sg-link-btn')) {
        modalBg.classList.remove('open');
        return;
      }

      const jumpBtn = e.target.closest('[data-jump]');
      if (jumpBtn) {
        openCardModal(jumpBtn.dataset.jump);
        return;
      }

      const miEl = e.target.closest('[data-mi]');
      if (miEl) {
        const v = miEl.dataset.mi;
        state.miSelected = (v === 'all' || state.miSelected === v) ? 'all' : v;
        openMiModal();
        return;
      }

      const msEl = e.target.closest('[data-mistage]');
      if (msEl) {
        state.miStageSelected = msEl.dataset.mistage;
        openMiModal();
        return;
      }

      const murEl = e.target.closest('[data-murmur]');
      if (murEl) {
        const v = murEl.dataset.murmur;
        state.murmurSelected = (v === 'all' || state.murmurSelected === v) ? 'all' : v;
        openMurmurModal();
        return;
      }

      const manEl = e.target.closest('[data-maneuver]');
      if (manEl) {
        state.maneuverMode = manEl.dataset.maneuver;
        openMurmurModal();
        return;
      }

      const chdEl = e.target.closest('[data-chd]');
      if (chdEl) {
        const v = chdEl.dataset.chd;
        state.chdSelected = (v === 'all' || state.chdSelected === v) ? 'all' : v;
        openChdModal();
        return;
      }

      const rev = e.target.closest('.sg-rev');
      if (rev) rev.classList.toggle('revealed');
    });

    container.addEventListener('mouseover', (e) => {
      const cardEl = e.target.closest('[data-card]');
      const id = cardEl ? cardEl.dataset.card : null;
      if (id !== state.hoveredId) {
        state.hoveredId = id;
        const c = D.CARDS.find(x => x.id === id);
        el('#sgHoverLbl').textContent = c ? `${c.short} · ${c.sub}` : 'เลื่อนเมาส์แตะไอคอนเพื่ออ่านทันที · คลิกเพื่อเปิด Pop-up';
        renderBodyPins();
        container.querySelectorAll('.sg-chip').forEach(ch => ch.classList.toggle('is-hovered', ch.dataset.card === id));
        if (c) showHoverCard(c, e);
        else hideHoverCard();
      }
    });

    container.addEventListener('mousemove', (e) => {
      if (state.hoveredId) positionHoverCard(e);
    });

    container.addEventListener('mouseleave', () => {
      state.hoveredId = null;
      hideHoverCard();
      el('#sgHoverLbl').textContent = 'เลื่อนเมาส์แตะไอคอนเพื่ออ่านทันที · คลิกเพื่อเปิด Pop-up';
      container.querySelectorAll('.sg-chip.is-hovered').forEach(ch => ch.classList.remove('is-hovered'));
      renderBodyPins();
    });

    renderAll();
  }

  window.SINGLE_VIEW = { renderSinglePage };
})();
