/* TEN — Interactive Minimalist TAN Nervous System Map & Visual Mnemonic Pop-up View (B3) */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function renderTenPage(container, ctx) {
    const D = window.TEN_DATA;
    if (!D) {
      container.innerHTML = '<p class="empty">กำลังโหลดข้อมูล TEN…</p>';
      return;
    }

    const state = {
      view: 'lateral',
      layers: { base: true, path: true, cn: true, vessel: true },
      filter: 'all',
      quizMode: false,
      hoveredId: null,
      cordSelected: 'all',
      bsSelected: 'all',
      tumorSelected: 'all'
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

    const iconSvg = (key, size) => `<svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">${D.ICON_INNER[key] || D.ICON_INNER.broca}</svg>`;

    container.innerHTML = `
      <div class="tn-wrap">
        <div class="tn-shell">
          <div class="tn-topbar">
            <div class="tn-brand">
              <div class="tn-emblem" style="padding:0;border:none;background:none;box-shadow:none;">
                <svg viewBox="0 0 36 36" width="38" height="38" aria-hidden="true">
                  <defs><linearGradient id="tnEmbRb" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f43f5e"/><stop offset="22%" stop-color="#fb923c"/><stop offset="44%" stop-color="#fde047"/><stop offset="66%" stop-color="#34d399"/><stop offset="84%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#a855f7"/></linearGradient></defs>
                  <rect x="2" y="2" width="32" height="32" rx="8.5" fill="#0b1630" stroke="url(#tnEmbRb)" stroke-width="2.8"/>
                  <circle cx="18" cy="19" r="10.5" fill="#ffffff"/>
                  <path d="M9.6,16.8 C9.6,11.1 13.8,8.4 18,9.8 C22.2,8.4 26.4,11.1 26.4,16.8 C26.4,18.6 24.6,19.5 22.8,19 C21,19.8 18.9,19.2 18,18.1 C17.1,19.2 15,19.8 13.2,19 C11.4,19.5 9.6,18.6 9.6,16.8 Z" fill="#f9a8d4" stroke="#ec4899" stroke-width="1.1"/>
                  <path d="M18,9.9 L18,18.1 M12.6,12.9 Q14.7,14.4 13.2,16.5 M23.4,12.9 Q21.3,14.4 22.8,16.5" fill="none" stroke="#be185d" stroke-width="1" stroke-linecap="round"/>
                  <circle cx="14.4" cy="22.6" r="1.7" fill="#0f172a"/>
                  <circle cx="21.6" cy="22.6" r="1.7" fill="#0f172a"/>
                  <path d="M14.4,29.1 Q18,27.3 21.6,29.1 L22.8,31.2 L13.2,31.2 Z" fill="#2dd4bf"/>
                </svg>
              </div>
              <div>
                <div class="tn-title-row">
                  <h1 class="tn-title">TEN · NEURO MAP</h1>
                  <span class="tn-badge">ครบ B3 Nervous System (36 ภาพจำ) + Cord Map · Rule of 4 · CNS Tumor Map</span>
                </div>
                <p class="tn-sub">คลิกไอคอนภาพจำบนสมอง-ก้านสมอง-ไขสันหลัง หรือแถบด้านข้าง เพื่อเปิด Pop-up การ์ดคนไข้และจุดออกข้อสอบ B3</p>
              </div>
            </div>

            <div class="tn-controls">
              <div class="tn-seg">
                <button type="button" class="tn-btn is-on-teal" data-view="lateral">มุมข้าง (Lateral)</button>
                <button type="button" class="tn-btn" data-view="ventral">มุมหน้า/ฐาน (Ventral)</button>
              </div>
              <button type="button" class="tn-btn is-on-teal" data-layer="base">1.สมอง/ไขสันหลัง</button>
              <button type="button" class="tn-btn is-on-rose" data-layer="path">2.Pathways</button>
              <button type="button" class="tn-btn is-on-amber" data-layer="cn">3.CN &amp; Nuclei</button>
              <button type="button" class="tn-btn is-on-red" data-layer="vessel">4.หลอดเลือด/CSF</button>
              <button type="button" class="tn-btn" id="tnQuizBtn">ซ่อนเฉลย: ปิด</button>
            </div>
          </div>

          <div class="tn-filters">
            <div class="tn-filter-pills" id="tnFilterBar"></div>
            <div style="font-size:11px;color:#94a3b8;">กรอบสีทอง = ออกข้อสอบ MDCU แล้ว</div>
          </div>

          <div class="tn-grid">
            <div>
              <div class="tn-wing-head left"><span>Cortex · Stroke · Visual · เลือดออก</span><span id="tnLeftCount"></span></div>
              <div class="tn-wing-grid" id="tnLeftWing"></div>
            </div>

            <div class="tn-stage">
              <div class="tn-stage-top">
                <span class="tn-view-tag" id="tnViewTag">LATERAL · มุมข้าง (Cortex · Aphasia · Cerebellum)</span>
                <span class="tn-hover-lbl" id="tnHoverLbl">คลิกไอคอนโรคบนรูปสมองเพื่อเปิด Pop-up</span>
              </div>

              <svg class="tn-svg" viewBox="0 0 460 650" id="tnBrainSvg">
                <defs>
                  <filter id="tnIdaGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="3.2" result="blur"/>
                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                  </filter>
                  <filter id="tnSoftAura" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="14" result="blur"/>
                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                  </filter>
                  <filter id="tnPathGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="2" result="blur"/>
                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                  </filter>
                  <linearGradient id="tnHatL" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#99f6e4"/><stop offset="100%" stop-color="#2dd4bf"/>
                  </linearGradient>
                  <linearGradient id="tnHatR" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#2dd4bf"/><stop offset="100%" stop-color="#0d9488"/>
                  </linearGradient>
                  <linearGradient id="tnBrainFill" x1="0" y1="0" x2="0.4" y2="1">
                    <stop offset="0%" stop-color="#f8fafc" stop-opacity="0.96"/>
                    <stop offset="65%" stop-color="#e0f2fe" stop-opacity="0.9"/>
                    <stop offset="100%" stop-color="#ccfbf1" stop-opacity="0.88"/>
                  </linearGradient>
                  <linearGradient id="tnStemFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#ccfbf1" stop-opacity="0.92"/>
                    <stop offset="100%" stop-color="#5eead4" stop-opacity="0.82"/>
                  </linearGradient>
                  <linearGradient id="tnDiamondWin" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#0f293a" stop-opacity="0.58"/>
                    <stop offset="100%" stop-color="#0a1628" stop-opacity="0.72"/>
                  </linearGradient>
                </defs>

                <g aria-hidden="true">
                  <path class="tn-star" d="M58,68 l2.2,5.5 5.5,2.2 -5.5,2.2 -2.2,5.5 -2.2,-5.5 -5.5,-2.2 5.5,-2.2 Z" fill="#fde047"/>
                  <path class="tn-star" d="M398,86 l2,5 5,2 -5,2 -2,5 -2,-5 -5,-2 5,-2 Z" fill="#5eead4" style="animation-delay:1.1s"/>
                  <path class="tn-star" d="M46,320 l1.8,4.2 4.2,1.8 -4.2,1.8 -1.8,4.2 -1.8,-4.2 -4.2,-1.8 4.2,-1.8 Z" fill="#f472b6" style="animation-delay:2.0s"/>
                  <path class="tn-star" d="M414,358 l1.8,4.2 4.2,1.8 -4.2,1.8 -1.8,4.2 -1.8,-4.2 -4.2,-1.8 4.2,-1.8 Z" fill="#a78bfa" style="animation-delay:0.8s"/>
                  <circle cx="88" cy="495" r="1.8" fill="#99f6e4" opacity="0.6"/>
                  <circle cx="380" cy="490" r="1.8" fill="#fde047" opacity="0.6"/>
                </g>

                <g transform="translate(0, 6)">
                  <ellipse cx="230" cy="614" rx="92" ry="10" fill="#020617" opacity="0.5"/>
                  <polygon points="230,574 302,598 230,622 158,598" fill="#5eead4" opacity="0.9"/>
                  <polygon points="230,581 286,598 230,615 174,598" fill="#17254a"/>
                  <polygon points="158,598 230,622 230,627 158,603" fill="#2dd4bf" opacity="0.85"/>
                  <polygon points="302,598 230,622 230,627 302,603" fill="#0f766e" opacity="0.85"/>
                </g>

                <ellipse cx="230" cy="245" rx="115" ry="185" fill="#5eead4" opacity="0.11" filter="url(#tnSoftAura)"/>
                <polygon points="230,104 118,274 230,564 342,274" fill="url(#tnDiamondWin)" stroke="#5eead4" stroke-width="1.3" stroke-opacity="0.38"/>

                <g filter="url(#tnIdaGlow)">
                  <polygon points="230,16 196,92 230,92" fill="url(#tnHatL)"/>
                  <polygon points="230,16 264,92 230,92" fill="url(#tnHatR)"/>
                  <ellipse cx="230" cy="92" rx="34" ry="5" fill="#99f6e4" opacity="0.45"/>
                </g>

                <g id="tnLayerBase" class="tn-layer" filter="url(#tnIdaGlow)">
                  <g class="tn-lat">
                    <path d="M242,262 C264,254 302,262 308,286 C313,308 292,324 266,320 C248,317 240,302 242,262 Z" fill="#99f6e4" fill-opacity="0.32" stroke="#5eead4" stroke-width="2.4"/>
                    <path d="M254,274 Q282,274 300,282 M252,288 Q282,288 302,296 M256,302 Q280,302 294,308" fill="none" stroke="#5eead4" stroke-width="1.4" opacity="0.7"/>
                    <path d="M134,196 C128,154 156,118 202,110 C244,102 296,118 318,152 C336,182 332,226 306,252 C286,272 256,270 236,262 C216,272 178,274 156,254 C138,238 136,216 134,196 Z" fill="url(#tnBrainFill)" stroke="#ffffff" stroke-width="2.6"/>
                    <path d="M222,112 Q212,156 206,192" fill="none" stroke="#2dd4bf" stroke-width="2" stroke-dasharray="4 3" opacity="0.65"/>
                    <path d="M158,214 Q212,210 264,192" fill="none" stroke="#2dd4bf" stroke-width="2" stroke-dasharray="4 3" opacity="0.65"/>
                    <path d="M286,154 Q276,200 286,248" fill="none" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="3 3" opacity="0.5"/>
                    <g font-size="8.5" font-weight="700" fill="#0f766e" opacity="0.72" text-anchor="middle">
                      <text x="172" y="152">FRONTAL</text>
                      <text x="256" y="152">PARIETAL</text>
                      <text x="218" y="238">TEMPORAL</text>
                      <text x="304" y="206">OCCIP.</text>
                    </g>
                    <circle cx="164" cy="186" r="4.2" fill="#0f172a"/>
                    <circle cx="186" cy="186" r="4.2" fill="#0f172a"/>
                    <path d="M212,258 L244,258 L248,284 C256,294 256,318 244,328 L240,368 L220,368 L216,328 C206,318 206,294 212,284 Z" fill="url(#tnStemFill)" stroke="#ffffff" stroke-width="2.2"/>
                    <line x1="213" y1="284" x2="247" y2="284" stroke="#0f766e" stroke-width="1.2" opacity="0.5"/>
                    <line x1="216" y1="328" x2="244" y2="328" stroke="#0f766e" stroke-width="1.2" opacity="0.5"/>
                  </g>

                  <g class="tn-ven" style="display:none">
                    <path d="M230,112 C182,108 136,138 132,188 C129,226 150,264 184,274 C202,280 218,274 230,264 C242,274 258,280 276,274 C310,264 331,226 328,188 C324,138 278,108 230,112 Z" fill="url(#tnBrainFill)" stroke="#ffffff" stroke-width="2.6"/>
                    <line x1="230" y1="112" x2="230" y2="220" stroke="#2dd4bf" stroke-width="1.8" opacity="0.6"/>
                    <ellipse cx="182" cy="296" rx="34" ry="26" fill="#99f6e4" fill-opacity="0.32" stroke="#5eead4" stroke-width="2.2"/>
                    <ellipse cx="278" cy="296" rx="34" ry="26" fill="#99f6e4" fill-opacity="0.32" stroke="#5eead4" stroke-width="2.2"/>
                    <circle cx="206" cy="148" r="4.2" fill="#0f172a"/>
                    <circle cx="254" cy="148" r="4.2" fill="#0f172a"/>
                    <path d="M210,236 L250,236 L254,264 C268,274 268,308 252,320 L244,368 L216,368 L208,320 C192,308 192,274 206,264 Z" fill="url(#tnStemFill)" stroke="#ffffff" stroke-width="2.2"/>
                    <line x1="230" y1="264" x2="230" y2="368" stroke="#0f766e" stroke-width="1.2" opacity="0.5"/>
                    <line x1="204" y1="266" x2="256" y2="266" stroke="#0f766e" stroke-width="1.2" opacity="0.45"/>
                    <line x1="208" y1="320" x2="252" y2="320" stroke="#0f766e" stroke-width="1.2" opacity="0.45"/>
                  </g>

                  <g>
                    <path d="M222,368 L238,368 L237,544 Q230,564 223,544 Z" fill="url(#tnStemFill)" stroke="#ffffff" stroke-width="2.2"/>
                    <g stroke="#0f766e" stroke-width="1.2" opacity="0.65">
                      <line x1="222" y1="406" x2="238" y2="406"/>
                      <line x1="222" y1="468" x2="238" y2="468"/>
                      <line x1="223" y1="518" x2="237" y2="518"/>
                    </g>
                    <g font-size="8" font-weight="800" fill="#5eead4" text-anchor="start">
                      <text x="244" y="392">C1–8</text>
                      <text x="244" y="440">T1–12</text>
                      <text x="244" y="496">L1–5</text>
                      <text x="244" y="542">S1–5</text>
                    </g>
                    <path d="M226,554 L222,578 M230,558 L230,582 M234,554 L238,578" stroke="#99f6e4" stroke-width="1.4" opacity="0.7" stroke-linecap="round"/>
                  </g>
                </g>

                <g id="tnLayerPath" class="tn-layer" filter="url(#tnPathGlow)" fill="none" stroke-linecap="round">
                  <path d="M214,132 C220,192 224,256 226,344 L234,364 L234,544" stroke="#fb7185" stroke-width="2.6"/>
                  <path d="M226,544 L226,362 L234,342 C236,260 238,200 246,136" stroke="#38bdf8" stroke-width="2.2" stroke-dasharray="4 3"/>
                  <path d="M222,492 L236,482 L236,228" stroke="#f472b6" stroke-width="1.8" stroke-dasharray="2 3"/>
                  <g class="tn-lat">
                    <path d="M172,196 Q218,166 262,224" stroke="#f43f5e" stroke-width="3" stroke-dasharray="4 3"/>
                    <path d="M150,218 Q210,256 306,214" stroke="#fb923c" stroke-width="2.2"/>
                  </g>
                  <g class="tn-ven" style="display:none">
                    <path d="M204,162 L230,194 L256,162 M230,194 L204,226 M230,194 L256,226" stroke="#fb7185" stroke-width="3"/>
                    <circle cx="230" cy="194" r="5" fill="#fb7185" fill-opacity="0.5"/>
                    <ellipse cx="218" cy="248" rx="6" ry="2.5" fill="#f43f5e"/>
                    <ellipse cx="242" cy="248" rx="6" ry="2.5" fill="#f43f5e"/>
                  </g>
                </g>

                <g id="tnLayerCN" class="tn-layer" filter="url(#tnPathGlow)">
                  <g class="tn-lat" fill="#fcd34d" stroke="#fde047">
                    <circle cx="226" cy="268" r="3.5"/><circle cx="236" cy="272" r="3"/>
                    <circle cx="228" cy="298" r="3.5"/><circle cx="236" cy="312" r="3.5"/>
                    <circle cx="230" cy="342" r="3.5"/><circle cx="230" cy="356" r="3"/>
                    <line x1="230" y1="268" x2="230" y2="356" stroke-width="1.6" stroke-dasharray="2 2"/>
                  </g>
                  <g class="tn-ven" fill="none" stroke="#fcd34d" stroke-linecap="round" style="display:none">
                    <path d="M218,128 L218,162 M242,128 L242,162" stroke-width="2.4"/>
                    <path d="M222,244 L206,236 M238,244 L254,236" stroke-width="2.4"/>
                    <path d="M202,282 L182,278 M258,282 L278,278" stroke-width="2.6"/>
                    <path d="M220,316 L210,332 M240,316 L250,332" stroke-width="2"/>
                    <path d="M204,316 L180,322 M256,316 L280,322" stroke-width="2.2"/>
                    <path d="M212,340 L192,346 M248,340 L268,346" stroke-width="2"/>
                    <path d="M222,348 L214,358 M238,348 L246,358" stroke-width="2"/>
                    <g fill="#fde047" stroke="none" font-size="7.5" font-weight="800" text-anchor="middle">
                      <text x="200" y="232">III</text><text x="260" y="232">III</text>
                      <text x="176" y="280">V</text><text x="284" y="280">V</text>
                      <text x="174" y="325">VII·VIII</text><text x="288" y="325">VII·VIII</text>
                      <text x="184" y="350">IX·X</text><text x="276" y="350">IX·X</text>
                    </g>
                  </g>
                </g>

                <g id="tnLayerVessel" class="tn-layer" fill="none" stroke-linecap="round">
                  <g class="tn-lat">
                    <path d="M168,184 C162,140 200,118 256,124" stroke="#f87171" stroke-width="2.4" stroke-dasharray="4 2"/>
                    <path d="M188,214 L212,176 M202,196 L246,168 M212,208 L266,222" stroke="#ef4444" stroke-width="2.8"/>
                    <path d="M236,246 Q276,240 310,210" stroke="#fb7185" stroke-width="2.4"/>
                    <path d="M162,230 Q174,186 190,146" stroke="#fca5a5" stroke-width="1.8" stroke-dasharray="2 2"/>
                    <path d="M188,186 C198,162 246,162 254,188 C242,182 204,182 188,186 Z" fill="#38bdf8" fill-opacity="0.34" stroke="#7dd3fc" stroke-width="1.6"/>
                  </g>
                  <g class="tn-ven" style="display:none">
                    <polygon points="222,174 238,174 248,196 240,224 230,236 220,224 212,196" stroke="#ef4444" stroke-width="2.6" fill="#ef4444" fill-opacity="0.1"/>
                    <path d="M212,196 L168,184 M248,196 L292,184" stroke="#ef4444" stroke-width="2.6"/>
                    <path d="M222,174 L216,136 M238,174 L244,136" stroke="#f87171" stroke-width="2.2"/>
                    <line x1="230" y1="236" x2="230" y2="322" stroke="#ef4444" stroke-width="3.4"/>
                    <path d="M230,322 L218,366 M230,322 L242,366" stroke="#ef4444" stroke-width="2.4"/>
                    <path d="M230,302 L256,308 M230,302 L204,308" stroke="#fca5a5" stroke-width="1.8"/>
                    <path d="M238,342 L256,348 M222,342 L204,348" stroke="#fde047" stroke-width="2"/>
                    <line x1="230" y1="354" x2="230" y2="546" stroke="#f87171" stroke-width="2" stroke-dasharray="4 2"/>
                  </g>
                </g>

                <g id="tnBodyPins"></g>
              </svg>

              <div class="tn-atlas-strip" id="tnAtlasStrip"></div>

              <div class="tn-map-stack">
                <button type="button" class="tn-tumor-banner teal" id="tnCordBtn">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <div class="tn-chip-ic" style="border-color:rgba(94,234,212,0.5);">${iconSvg('cordmap', 32)}</div>
                    <div>
                      <div style="font-size:12px;font-weight:700;color:#ccfbf1;">แผนภาพหน้าตัดไขสันหลัง (Spinal Cord Cross-Section Map · 7 โรค)</div>
                      <div style="font-size:11px;color:#cbd5e1;">Brown-Séquard · ASA · Tabes · B12 (SCD) · Syringomyelia · ALS · Polio</div>
                    </div>
                  </div>
                  <span style="font-size:12px;font-weight:700;color:#5eead4;white-space:nowrap;">เปิดแผนภาพ →</span>
                </button>

                <button type="button" class="tn-tumor-banner amber" id="tnBsBtn">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <div class="tn-chip-ic" style="border-color:rgba(252,211,77,0.5);">${iconSvg('bsmap', 32)}</div>
                    <div>
                      <div style="font-size:12px;font-weight:700;color:#fef3c7;">แผนภาพ Brainstem Rule of 4 &amp; CN I–XII (7 Syndromes)</div>
                      <div style="font-size:11px;color:#cbd5e1;">Medial (4M) vs Lateral (4S) · Midbrain / Pons / Medulla · Weber · Wallenberg</div>
                    </div>
                  </div>
                  <span style="font-size:12px;font-weight:700;color:#fcd34d;white-space:nowrap;">เปิดแผนภาพ →</span>
                </button>

                <button type="button" class="tn-tumor-banner" id="tnTumorBtn">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <div class="tn-chip-ic" style="border-color:rgba(244,114,182,0.5);">${iconSvg('tumormap', 32)}</div>
                    <div>
                      <div style="font-size:12px;font-weight:700;color:#fbcfe8;">แผนภาพ CNS Tumors (เด็ก Infratentorial vs ผู้ใหญ่ Supratentorial · 8 โรค)</div>
                      <div style="font-size:11px;color:#cbd5e1;">GBM · Meningioma · Schwannoma · Pilocytic · Medulloblastoma · Ependymoma</div>
                    </div>
                  </div>
                  <span style="font-size:12px;font-weight:700;color:#f9a8d4;white-space:nowrap;">เปิดแผนภาพ →</span>
                </button>
              </div>
            </div>

            <div>
              <div class="tn-wing-head right"><span>Brainstem · CN · ไขสันหลัง · NMJ/เชื้อ</span><span id="tnRightCount"></span></div>
              <div class="tn-wing-grid" id="tnRightWing"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="tn-modal-bg" id="tnModalBg">
        <div class="tn-modal" id="tnModalBox"></div>
      </div>
      <div class="tn-hover-card" id="tnHoverCard" aria-hidden="true"></div>
    `;

    const el = (sel) => container.querySelector(sel);
    const modalBg = el('#tnModalBg');
    const modalBox = el('#tnModalBox');
    let hoverCard = document.getElementById('tnHoverCardGlobal');
    if (!hoverCard) {
      hoverCard = document.createElement('div');
      hoverCard.id = 'tnHoverCardGlobal';
      hoverCard.className = 'tn-hover-card';
      hoverCard.setAttribute('aria-hidden', 'true');
      document.body.appendChild(hoverCard);
    }
    const localHc = el('#tnHoverCard');
    if (localHc) localHc.remove();

    function getFiltered() {
      return D.CARDS.filter(c => {
        if (state.filter === 'exam') return !!c.exam;
        if (state.filter === 'cortex') return c.group === 'cortex';
        if (state.filter === 'brainstem') return c.group === 'brainstem';
        if (state.filter === 'spinal') return c.group === 'spinal';
        if (state.filter === 'nmj_inf') return c.group === 'nmj_inf';
        return true;
      });
    }

    function renderFilters() {
      const filters = [
        { k: 'all', l: `ทั้งหมด (${D.CARDS.length})` },
        { k: 'exam', l: `ออกข้อสอบ MDCU แล้ว (${D.CARDS.filter(c => c.exam).length})` },
        { k: 'cortex', l: `○ Cortex & Stroke (${D.CARDS.filter(c => c.group === 'cortex').length})` },
        { k: 'brainstem', l: `◆ Brainstem & CN (${D.CARDS.filter(c => c.group === 'brainstem').length})` },
        { k: 'spinal', l: `□ Spinal Cord & Tracts (${D.CARDS.filter(c => c.group === 'spinal').length})` },
        { k: 'nmj_inf', l: `△ NMJ & Infection (${D.CARDS.filter(c => c.group === 'nmj_inf').length})` }
      ];
      el('#tnFilterBar').innerHTML = filters.map(f =>
        `<button type="button" class="tn-pill${state.filter === f.k ? ' active' : ''}" data-filter="${f.k}">${esc(f.l)}</button>`
      ).join('');
    }

    function renderAtlas() {
      const a = D.ATLAS[state.view];
      const boxes = [];
      if (state.layers.base) boxes.push(`<div class="tn-atlas-box base"><strong>1. โครงสร้างสมอง-ไขสันหลัง (${state.view === 'lateral' ? 'Lateral' : 'Ventral'})</strong>${esc(a.base)}</div>`);
      if (state.layers.path) boxes.push(`<div class="tn-atlas-box path"><strong>2. Pathways &amp; Tracts</strong>${esc(a.path)}</div>`);
      if (state.layers.cn) boxes.push(`<div class="tn-atlas-box cn"><strong>3. Cranial Nerves &amp; Nuclei</strong>${esc(a.cn)}</div>`);
      if (state.layers.vessel) boxes.push(`<div class="tn-atlas-box vessel"><strong>4. หลอดเลือดสมอง &amp; เยื่อหุ้ม/CSF</strong>${esc(a.vessel)}</div>`);
      el('#tnAtlasStrip').innerHTML = boxes.join('');
    }

    function makeChip(c) {
      return `
        <button type="button" class="tn-chip${c.exam ? ' has-exam' : ''}${state.hoveredId === c.id ? ' is-hovered' : ''}" data-card="${esc(c.id)}">
          <div class="tn-chip-ic">${iconSvg(c.icon, 32)}</div>
          <div class="tn-chip-txt">
            <div class="tn-chip-name"><span>${esc(c.short)}</span>${c.exam ? '<span class="tn-exam-dot"></span>' : ''}</div>
            <div class="tn-chip-sub">${esc(c.sub)}</div>
          </div>
        </button>
      `;
    }

    function renderWings() {
      const list = getFiltered();
      const L = list.filter(c => c.wing === 'left');
      const R = list.filter(c => c.wing === 'right');
      el('#tnLeftWing').innerHTML = L.map(makeChip).join('') || '<div style="font-size:12px;color:#64748b;padding:12px;">ไม่มีรายการ</div>';
      el('#tnRightWing').innerHTML = R.map(makeChip).join('') || '<div style="font-size:12px;color:#64748b;padding:12px;">ไม่มีรายการ</div>';
      el('#tnLeftCount').textContent = L.length + ' โรค';
      el('#tnRightCount').textContent = R.length + ' โรค';
    }

    function layoutPins(items) {
      const pts = items.map(c => ({ c, x: c.bx, y: c.by }));
      const minD = 29;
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
              pts[i].y = Math.max(26, Math.min(614, pts[i].y - uy));
              pts[j].x = Math.max(24, Math.min(436, pts[j].x + ux));
              pts[j].y = Math.max(26, Math.min(614, pts[j].y + uy));
            }
          }
        }
      }
      return pts;
    }

    function pinFrameSvg(group, bx, by, r, strokeCol, sw) {
      if (group === 'spinal') {
        const s = r * 1.92;
        return `<rect x="${(bx - s / 2).toFixed(1)}" y="${(by - s / 2).toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" rx="${(r * 0.34).toFixed(1)}" fill="#0b1328" stroke="${strokeCol}" stroke-width="${sw}"/>`;
      }
      if (group === 'brainstem') {
        const d = r * 1.24;
        return `<polygon points="${bx.toFixed(1)},${(by - d).toFixed(1)} ${(bx + d).toFixed(1)},${by.toFixed(1)} ${bx.toFixed(1)},${(by + d).toFixed(1)} ${(bx - d).toFixed(1)},${by.toFixed(1)}" fill="#0b1328" stroke="${strokeCol}" stroke-width="${sw}" stroke-linejoin="round"/>`;
      }
      if (group === 'nmj_inf') {
        const d = r * 1.32;
        const p1 = `${bx.toFixed(1)},${(by - d * 1.02).toFixed(1)}`;
        const p2 = `${(bx + d * 1.02).toFixed(1)},${(by + d * 0.78).toFixed(1)}`;
        const p3 = `${(bx - d * 1.02).toFixed(1)},${(by + d * 0.78).toFixed(1)}`;
        return `<polygon points="${p1} ${p2} ${p3}" fill="#0b1328" stroke="${strokeCol}" stroke-width="${sw}" stroke-linejoin="round"/>`;
      }
      return `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${r}" fill="#0b1328" stroke="${strokeCol}" stroke-width="${sw}"/>`;
    }

    function renderBodyPins() {
      const list = getFiltered();
      const shown = list.filter(c => {
        if (state.hoveredId === c.id) return true;
        if (state.filter !== 'all') return true;
        if (c.cat === 'path' && !state.layers.path) return false;
        if (c.cat === 'cn' && !state.layers.cn) return false;
        if (c.cat === 'vessel' && !state.layers.vessel) return false;
        return true;
      });
      const laid = layoutPins(shown);
      laid.sort((a, b) => (a.c.id === state.hoveredId ? 1 : b.c.id === state.hoveredId ? -1 : 0));
      el('#tnBodyPins').innerHTML = laid.map(({ c, x: bx, y: by }) => {
        const isHov = state.hoveredId === c.id;
        const onSide = c.view === 'both' || c.view === state.view;
        const r = isHov ? 20 : 13.5;
        const strokeCol = isHov ? '#ffffff' : (c.exam ? '#fbbf24' : c.color);
        const icR = c.group === 'nmj_inf' ? r * 0.64 : c.group === 'brainstem' ? r * 0.74 : r - 2.4;
        const icY = c.group === 'nmj_inf' ? by + r * 0.14 : by;
        return `
          <g class="tn-body-badge" data-card="${esc(c.id)}" opacity="${isHov ? 1 : (onSide ? 0.98 : 0.84)}">
            <line x1="${c.x}" y1="${c.y}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${strokeCol}" stroke-width="${isHov ? 2 : 1.05}" stroke-dasharray="${onSide ? '2.5 2.5' : '1.5 3'}" opacity="${isHov ? 0.95 : 0.6}"/>
            <circle cx="${c.x}" cy="${c.y}" r="${isHov ? 4.2 : 2.6}" fill="${strokeCol}"/>
            ${pinFrameSvg(c.group, bx, by, r, strokeCol, isHov ? 2.4 : 1.6)}
            <svg x="${(bx - icR).toFixed(1)}" y="${(icY - icR).toFixed(1)}" width="${(icR * 2).toFixed(1)}" height="${(icR * 2).toFixed(1)}" viewBox="0 0 64 64">
              ${D.ICON_INNER[c.icon] || D.ICON_INNER.broca}
            </svg>
            ${isHov ? `<rect x="${(bx - 56).toFixed(1)}" y="${(by + r + 4).toFixed(1)}" width="112" height="17" rx="5" fill="#091024" stroke="${strokeCol}" stroke-width="1"/><text x="${bx.toFixed(1)}" y="${(by + r + 15.5).toFixed(1)}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">${esc(c.short)}</text>` : ''}
          </g>
        `;
      }).join('');
    }

    function positionHoverCard() {
      // Centered via CSS (left:50%, top:50%) so it never clips off-frame
    }

    function showHoverCard(c, ev) {
      if (!c || modalBg.classList.contains('open')) { hideHoverCard(); return; }
      const blur = state.quizMode ? ' tn-blur' : '';
      hoverCard.style.borderColor = c.exam ? 'rgba(251,191,36,0.75)' : c.color;
      hoverCard.innerHTML = `
        <div class="tn-hc-head">
          <div class="tn-hc-ic" style="border-color:${c.color};">${iconSvg(c.icon, 38)}</div>
          <div style="min-width:0;flex:1;">
            <div style="display:flex;flex-wrap:wrap;gap:4px;">
              <span class="tn-badge" style="font-size:9.5px;padding:1px 7px;">ภาพจำ: ${esc(c.sub)}</span>
              ${c.exam ? `<span class="tn-badge" style="font-size:9.5px;padding:1px 7px;background:rgba(245,158,11,0.2);border-color:rgba(251,191,36,0.5);color:#fde68a;">ออกสอบ MDCU: ${esc(c.exam)}</span>` : ''}
            </div>
            <div class="tn-hc-title">${esc(c.title)}</div>
          </div>
        </div>
        <div class="tn-hc-sec cause"><div class="tn-hc-lbl" style="color:#7dd3fc;">สาเหตุ / โจทย์</div><div>${esc(c.cause)}</div></div>
        <div class="tn-hc-sec sign"><div class="tn-hc-lbl" style="color:#5eead4;">อาการเด่น &amp; Sign</div><div class="${blur}">${esc(c.sign)}</div></div>
        <div class="tn-hc-sec trap"><div class="tn-hc-lbl" style="color:#fcd34d;">จุดออกข้อสอบ &amp; กับดัก</div><div class="${blur}">${esc(c.trap)}</div></div>
        <div class="tn-hc-foot"><span>${esc(c.refLabel || 'B3')}</span><span>คลิกเพื่อเปิด Pop-up / อ่านบทเต็ม</span></div>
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
      const blur = state.quizMode ? ' tn-blur' : '';

      modalBox.innerHTML = `
        <button type="button" class="tn-close" id="tnCloseBtn">✕</button>
        <div class="tn-modal-head">
          <div class="tn-modal-ic" style="border-color:${c.color};">${iconSvg(c.icon, 74)}</div>
          <div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
              <span class="tn-badge">ภาพจำ: ${esc(c.sub)}</span>
              ${c.exam ? `<span class="tn-badge" style="background:rgba(245,158,11,0.2);border-color:rgba(251,191,36,0.45);color:#fde68a;">ออกสอบ MDCU: ${esc(c.exam)}</span>` : ''}
            </div>
            <h2 style="margin:0;font-size:1.15rem;color:#ffffff;">${esc(c.title)}</h2>
          </div>
        </div>
        <div class="tn-card-sec cause">
          <div class="tn-sec-lbl" style="color:#7dd3fc;">สาเหตุ / สถานการณ์ในโจทย์</div>
          <div>${esc(c.cause)}</div>
        </div>
        <div class="tn-card-sec sign">
          <div class="tn-sec-lbl" style="color:#5eead4;">อาการเด่นชัด &amp; Sign ที่ต้องจำ</div>
          <div class="tn-rev${blur}">${esc(c.sign)}</div>
        </div>
        <div class="tn-card-sec trap">
          <div class="tn-sec-lbl" style="color:#fcd34d;">จุดออกข้อสอบ &amp; กับดัก</div>
          <div class="tn-rev${blur}">${esc(c.trap)}</div>
        </div>
        <div class="tn-modal-foot">
          <div style="display:flex;gap:6px;">
            <button type="button" class="tn-btn" data-jump="${esc(prev.id)}">← ${esc(prev.short)}</button>
            <button type="button" class="tn-btn" data-jump="${esc(next.id)}">${esc(next.short)} →</button>
          </div>
          <a class="tn-link-btn" href="${esc(c.ref || '#/b3/1')}">เปิดอ่าน ${esc(c.refLabel || 'B3')} →</a>
        </div>
      `;
      modalBg.classList.add('open');
    }

    function openCordModal() {
      const sel = state.cordSelected;
      const filtered = sel === 'all' ? D.CORD_MAP : D.CORD_MAP.filter(t => t.id === sel);
      const hi = (ids) => (sel === 'all' || ids.includes(sel)) ? 1 : 0.16;
      const blur = state.quizMode ? ' tn-blur' : '';

      modalBox.innerHTML = `
        <button type="button" class="tn-close" id="tnCloseBtn">✕</button>
        <div style="padding-right:36px;padding-bottom:10px;border-bottom:1px solid rgba(94,234,212,0.25);">
          <span class="tn-badge">DIAGRAM MAP 1 · SPINAL CORD CROSS-SECTION</span>
          <h2 style="margin:6px 0 0;font-size:1.1rem;color:#fff;">แผนภาพหน้าตัดไขสันหลัง (แตะโรคด้านข้างเพื่อไฮไลต์ Tract ที่พัง)</h2>
        </div>

        <div style="margin-top:12px;border-radius:16px;background:#070d1e;border:1px solid rgba(94,234,212,0.28);padding:10px;">
          <svg viewBox="0 0 640 270" style="width:100%;height:auto;display:block;user-select:none;">
            <g transform="translate(320, 135)">
              <ellipse cx="0" cy="0" rx="112" ry="86" fill="#0f172a" stroke="#5eead4" stroke-width="2.6"/>
              <path d="M-46,-48 C-34,-48 -28,-22 -24,-8 L24,-8 C28,-22 34,-48 46,-48 C56,-48 52,-14 48,10 C54,32 58,52 40,56 C24,58 18,34 18,16 L-18,16 C-18,34 -24,58 -40,56 C-58,52 -54,32 -48,10 C-52,-14 -56,-48 -46,-48 Z" fill="#1e293b" stroke="#94a3b8" stroke-width="1.8"/>

              <path d="M-44,-78 C-18,-86 18,-86 44,-78 L32,-20 L-32,-20 Z" fill="#38bdf8" fill-opacity="${0.45 * hi(['tabes','scd','brownseq'])}" stroke="#38bdf8" stroke-width="1.8" opacity="${hi(['tabes','scd','brownseq'])}"/>
              <text x="0" y="-56" text-anchor="middle" font-size="9" fill="#e0f2fe" font-weight="800">DORSAL COLUMN</text>
              <text x="0" y="-44" text-anchor="middle" font-size="7.5" fill="#7dd3fc">Gracilis(ขา) · Cuneatus(แขน)</text>

              <ellipse cx="-70" cy="-4" rx="22" ry="26" fill="#fde047" fill-opacity="${0.42 * hi(['scd','als','brownseq','asa'])}" stroke="#fde047" stroke-width="1.8" opacity="${hi(['scd','als','brownseq','asa'])}"/>
              <ellipse cx="70" cy="-4" rx="22" ry="26" fill="#fde047" fill-opacity="${0.42 * hi(['scd','als','asa'])}" stroke="#fde047" stroke-width="1.8" opacity="${hi(['scd','als','asa'])}"/>
              <text x="-70" y="-2" text-anchor="middle" font-size="8.5" fill="#fef9c3" font-weight="800">Lat. CST</text>
              <text x="70" y="-2" text-anchor="middle" font-size="8.5" fill="#fef9c3" font-weight="800">Lat. CST</text>

              <ellipse cx="-72" cy="40" rx="22" ry="16" fill="#fb7185" fill-opacity="${0.45 * hi(['brownseq','asa'])}" stroke="#fb7185" stroke-width="1.8" opacity="${hi(['brownseq','asa'])}"/>
              <ellipse cx="72" cy="40" rx="22" ry="16" fill="#fb7185" fill-opacity="${0.45 * hi(['asa'])}" stroke="#fb7185" stroke-width="1.8" opacity="${hi(['asa'])}"/>
              <text x="-72" y="43" text-anchor="middle" font-size="8" fill="#ffe4e6" font-weight="800">STT</text>
              <text x="72" y="43" text-anchor="middle" font-size="8" fill="#ffe4e6" font-weight="800">STT</text>

              <circle cx="-38" cy="36" r="14" fill="#a78bfa" fill-opacity="${0.52 * hi(['polio','als','asa','brownseq'])}" stroke="#c4b5fd" stroke-width="1.8" opacity="${hi(['polio','als','asa','brownseq'])}"/>
              <circle cx="38" cy="36" r="14" fill="#a78bfa" fill-opacity="${0.52 * hi(['polio','als','asa'])}" stroke="#c4b5fd" stroke-width="1.8" opacity="${hi(['polio','als','asa'])}"/>
              <text x="-38" y="39" text-anchor="middle" font-size="7.5" fill="#f3e8ff" font-weight="800">Ant.H</text>
              <text x="38" y="39" text-anchor="middle" font-size="7.5" fill="#f3e8ff" font-weight="800">Ant.H</text>

              <ellipse cx="0" cy="6" rx="18" ry="13" fill="#f472b6" fill-opacity="${0.65 * hi(['syrinx'])}" stroke="#fbcfe8" stroke-width="2" opacity="${hi(['syrinx'])}"/>
              <text x="0" y="9" text-anchor="middle" font-size="7.5" fill="#fff" font-weight="800">Syrinx</text>

              ${sel === 'brownseq' ? '<path d="M0,-86 A112,86 0 0,0 0,86 Z" fill="#fb7185" fill-opacity="0.28" stroke="#fb7185" stroke-width="2.5" stroke-dasharray="5 3"/>' : ''}
              ${sel === 'asa' ? '<path d="M-110,-4 C-110,64 -55,86 0,86 C55,86 110,64 110,-4 Z" fill="#ef4444" fill-opacity="0.26" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="5 3"/>' : ''}
            </g>

            <g style="cursor:pointer" data-cord="brownseq" opacity="${sel==='all'||sel==='brownseq'?1:0.35}">
              <rect x="12" y="18" width="174" height="44" rx="8" fill="#2b121c" stroke="#fb7185" stroke-width="1.6"/>
              <text x="22" y="36" font-size="11" fill="#fff" font-weight="800">Brown-Séquard</text>
              <text x="22" y="50" font-size="9" fill="#fecdd3">ครึ่งซีก · Ipsi UMN+DC · Contra Pain</text>
            </g>
            <g style="cursor:pointer" data-cord="asa" opacity="${sel==='all'||sel==='asa'?1:0.35}">
              <rect x="12" y="74" width="174" height="44" rx="8" fill="#2b1014" stroke="#ef4444" stroke-width="1.6"/>
              <text x="22" y="92" font-size="11" fill="#fff" font-weight="800">Anterior Spinal A. (ASA)</text>
              <text x="22" y="106" font-size="9" fill="#fca5a5">หน้า 2/3 · Motor+Pain · DC รอด!</text>
            </g>
            <g style="cursor:pointer" data-cord="syrinx" opacity="${sel==='all'||sel==='syrinx'?1:0.35}">
              <rect x="12" y="130" width="174" height="44" rx="8" fill="#28122b" stroke="#f472b6" stroke-width="1.6"/>
              <text x="22" y="148" font-size="11" fill="#fff" font-weight="800">Syringomyelia</text>
              <text x="22" y="162" font-size="9" fill="#fbcfe8">Central canal · Cape-like pain/temp</text>
            </g>
            <g style="cursor:pointer" data-cord="polio" opacity="${sel==='all'||sel==='polio'?1:0.35}">
              <rect x="12" y="186" width="174" height="44" rx="8" fill="#1b1430" stroke="#a78bfa" stroke-width="1.6"/>
              <text x="22" y="204" font-size="11" fill="#fff" font-weight="800">Polio / SMA</text>
              <text x="22" y="218" font-size="9" fill="#ddd6fe">Anterior horn ล้วน · Pure LMN</text>
            </g>

            <g style="cursor:pointer" data-cord="tabes" opacity="${sel==='all'||sel==='tabes'?1:0.35}">
              <rect x="454" y="34" width="174" height="48" rx="8" fill="#0d2030" stroke="#38bdf8" stroke-width="1.6"/>
              <text x="464" y="53" font-size="11" fill="#fff" font-weight="800">Tabes Dorsalis</text>
              <text x="464" y="68" font-size="9" fill="#bae6fd">Dorsal column · Romberg+ · Syphilis</text>
            </g>
            <g style="cursor:pointer" data-cord="scd" opacity="${sel==='all'||sel==='scd'?1:0.35}">
              <rect x="454" y="102" width="174" height="48" rx="8" fill="#0c2429" stroke="#5eead4" stroke-width="1.6"/>
              <text x="464" y="121" font-size="11" fill="#fff" font-weight="800">B12 Deficiency (SCD)</text>
              <text x="464" y="136" font-size="9" fill="#99f6e4">DC + Lat. CST · Ataxia + Babinski</text>
            </g>
            <g style="cursor:pointer" data-cord="als" opacity="${sel==='all'||sel==='als'?1:0.35}">
              <rect x="454" y="170" width="174" height="48" rx="8" fill="#29210e" stroke="#fde047" stroke-width="1.6"/>
              <text x="464" y="189" font-size="11" fill="#fff" font-weight="800">ALS (Motor Neuron)</text>
              <text x="464" y="204" font-size="9" fill="#fef08a">Lat. CST + Ant. Horn · UMN + LMN</text>
            </g>
          </svg>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:10px;font-size:12px;">
          <span style="color:#cbd5e1;font-weight:600;">${sel === 'all' ? 'แสดงทั้งหมด (7 โรค)' : 'กำลังโฟกัสโรคที่เลือก (คลิกซ้ำเพื่อดูทั้งหมด)'}</span>
          <div style="display:flex;gap:8px;align-items:center;">
            ${sel !== 'all' ? '<button type="button" class="tn-pill active" data-cord="all">แสดงทั้งหมด</button>' : ''}
            <a class="tn-link-btn" href="#/b3/7">เปิด B3 กล่อง 6–8 →</a>
          </div>
        </div>

        <div>
          ${filtered.map(t => `
            <div class="tn-tumor-card" style="border-color:${t.color}66;">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;margin-bottom:4px;">
                <strong style="color:#fff;">${esc(t.name)}</strong>
                <span class="tn-badge" style="color:${t.color};border-color:${t.color}66;">${esc(t.zone)}</span>
              </div>
              <div style="color:#cbd5e1;">${esc(t.feature)}</div>
              <div class="tn-rev${blur}" style="color:#fef08a;margin-top:4px;"><strong>จุดออกข้อสอบ:</strong> ${esc(t.exam)}</div>
            </div>
          `).join('')}
        </div>
      `;
      modalBg.classList.add('open');
    }

    function openBsModal() {
      const sel = state.bsSelected;
      const filtered = sel === 'all' ? D.BS_MAP : D.BS_MAP.filter(t => t.id === sel);
      const op = (k) => (sel === 'all' || sel === k) ? 1 : 0.25;
      const blur = state.quizMode ? ' tn-blur' : '';

      modalBox.innerHTML = `
        <button type="button" class="tn-close" id="tnCloseBtn">✕</button>
        <div style="padding-right:36px;padding-bottom:10px;border-bottom:1px solid rgba(252,211,77,0.28);">
          <span class="tn-badge" style="background:rgba(245,158,11,0.2);border-color:rgba(252,211,77,0.5);color:#fef3c7;">DIAGRAM MAP 2 · BRAINSTEM RULE OF 4 &amp; CN I–XII</span>
          <h2 style="margin:6px 0 0;font-size:1.1rem;color:#fff;">แผนภาพ Rule of 4: Medial (4M) vs Lateral (4S) — แตะกล่องเพื่อกรอง</h2>
        </div>

        <div style="margin-top:12px;border-radius:16px;background:#070d1e;border:1px solid rgba(252,211,77,0.28);padding:10px;">
          <svg viewBox="0 0 640 300" style="width:100%;height:auto;display:block;user-select:none;">
            <rect x="14" y="10" width="298" height="44" rx="9" fill="#2dd4bf" fill-opacity="0.12" stroke="#5eead4" stroke-opacity="0.45"/>
            <text x="26" y="28" font-size="11" fill="#5eead4" font-weight="800">MEDIAL = 4M (Paramedian / ASA)</text>
            <text x="26" y="44" font-size="9.2" fill="#ccfbf1">Motor (CST) · Medial lemniscus · MLF · Motor CN (III, IV, VI, XII)</text>

            <rect x="328" y="10" width="298" height="44" rx="9" fill="#f59e0b" fill-opacity="0.12" stroke="#fcd34d" stroke-opacity="0.45"/>
            <text x="340" y="28" font-size="11" fill="#fcd34d" font-weight="800">LATERAL = 4S (Circumferential: SCA / AICA / PICA)</text>
            <text x="340" y="44" font-size="9.2" fill="#fef3c7">Spinocerebellar · Spinothalamic · Sensory V · Sympathetic (Horner)</text>

            <rect x="14" y="66" width="612" height="68" rx="10" fill="#5eead4" fill-opacity="0.05" stroke="#5eead4" stroke-opacity="0.22" stroke-dasharray="4 4"/>
            <text x="24" y="84" font-size="10.5" fill="#99f6e4" font-weight="800">MIDBRAIN · CN III, IV</text>
            <g style="cursor:pointer" data-bs="weber" opacity="${op('weber')}">
              <rect x="24" y="92" width="276" height="34" rx="7" fill="#0d242a" stroke="#5eead4" stroke-width="1.6"/>
              <text x="34" y="107" font-size="10.5" fill="#fff" font-weight="800">Weber (Medial · PCA): Ipsi CN III + Contra CST</text>
              <text x="34" y="120" font-size="8.8" fill="#99f6e4">Down &amp; out + Pupil ขยาย + อ่อนแรงฝั่งตรงข้าม</text>
            </g>
            <g style="cursor:pointer" data-bs="parinaud" opacity="${op('parinaud')}">
              <rect x="336" y="92" width="276" height="34" rx="7" fill="#1e1532" stroke="#a78bfa" stroke-width="1.6"/>
              <text x="346" y="107" font-size="10.5" fill="#fff" font-weight="800">Parinaud (Dorsal Tectum · Pineal)</text>
              <text x="346" y="120" font-size="8.8" fill="#ddd6fe">Upward gaze palsy + Light-near dissociation</text>
            </g>

            <rect x="14" y="144" width="612" height="68" rx="10" fill="#fcd34d" fill-opacity="0.05" stroke="#fcd34d" stroke-opacity="0.22" stroke-dasharray="4 4"/>
            <text x="24" y="162" font-size="10.5" fill="#fde68a" font-weight="800">PONS · CN V, VI, VII, VIII</text>
            <g style="cursor:pointer" data-bs="medpons" opacity="${op('medpons')}">
              <rect x="24" y="170" width="180" height="34" rx="7" fill="#0d2030" stroke="#38bdf8" stroke-width="1.5"/>
              <text x="32" y="185" font-size="10" fill="#fff" font-weight="800">Medial Pons (Basilar)</text>
              <text x="32" y="198" font-size="8.5" fill="#bae6fd">Ipsi VI + Contra CST/ML</text>
            </g>
            <g style="cursor:pointer" data-bs="lockedin" opacity="${op('lockedin')}">
              <rect x="212" y="170" width="116" height="34" rx="7" fill="#2b1014" stroke="#ef4444" stroke-width="1.5"/>
              <text x="220" y="185" font-size="10" fill="#fff" font-weight="800">Locked-in</text>
              <text x="220" y="198" font-size="8.5" fill="#fca5a5">Bilat. ventral pons</text>
            </g>
            <g style="cursor:pointer" data-bs="latpons" opacity="${op('latpons')}">
              <rect x="336" y="170" width="276" height="34" rx="7" fill="#2b1224" stroke="#f472b6" stroke-width="1.6"/>
              <text x="346" y="185" font-size="10.5" fill="#fff" font-weight="800">Lateral Pons (AICA): 4S + CN VII &amp; VIII</text>
              <text x="346" y="198" font-size="8.8" fill="#fbcfe8">หน้าเบี้ยว LMN + หูตึง + Crossed sensory + Horner</text>
            </g>

            <rect x="14" y="222" width="612" height="68" rx="10" fill="#fb7185" fill-opacity="0.05" stroke="#fb7185" stroke-opacity="0.22" stroke-dasharray="4 4"/>
            <text x="24" y="240" font-size="10.5" fill="#fecdd3" font-weight="800">MEDULLA · CN IX, X, XII (+ Pre-Bötzinger หายใจ)</text>
            <g style="cursor:pointer" data-bs="medmed" opacity="${op('medmed')}">
              <rect x="24" y="248" width="276" height="34" rx="7" fill="#0d2626" stroke="#2dd4bf" stroke-width="1.6"/>
              <text x="34" y="263" font-size="10.5" fill="#fff" font-weight="800">Medial Medullary (ASA): Ipsi CN XII + Contra CST/ML</text>
              <text x="34" y="276" font-size="8.8" fill="#99f6e4">ลิ้นเบี้ยวเข้าหารอยโรค + อ่อนแรง + Vibration ฝั่งตรงข้าม</text>
            </g>
            <g style="cursor:pointer" data-bs="wallenberg" opacity="${op('wallenberg')}">
              <rect x="336" y="248" width="276" height="34" rx="7" fill="#2b210c" stroke="#fbbf24" stroke-width="1.9"/>
              <text x="346" y="263" font-size="10.5" fill="#fff" font-weight="800">★ Wallenberg (Lateral · PICA): 4S + n. ambiguus</text>
              <text x="346" y="276" font-size="8.8" fill="#fde68a">ชาหน้า/ตัวไขว้ + เสียงแหบ/กลืนลำบาก + Horner (ไม่อ่อนแรง!)</text>
            </g>
          </svg>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:10px;font-size:12px;">
          <span style="color:#cbd5e1;font-weight:600;">${sel === 'all' ? 'แสดงทั้งหมด (7 Syndromes)' : 'กำลังโฟกัส Syndrome ที่เลือก'}</span>
          <div style="display:flex;gap:8px;align-items:center;">
            ${sel !== 'all' ? '<button type="button" class="tn-pill active" data-bs="all">แสดงทั้งหมด</button>' : ''}
            <a class="tn-link-btn" href="#/b3/15">เปิด B3 กล่อง 12–15 →</a>
          </div>
        </div>

        <div>
          ${filtered.map(t => `
            <div class="tn-tumor-card amb" style="border-color:${t.color}66;">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;margin-bottom:4px;">
                <div><strong style="color:#fff;">${esc(t.name)}</strong> <span class="tn-badge" style="margin-left:4px;">${esc(t.level)}</span></div>
                <div style="font-size:11px;color:#fde68a;">หลอดเลือด: ${esc(t.vessel)}</div>
              </div>
              <div style="color:#cbd5e1;">${esc(t.feature)}</div>
              <div class="tn-rev${blur}" style="color:#fef08a;margin-top:4px;"><strong>จุดออกข้อสอบ:</strong> ${esc(t.exam)}</div>
            </div>
          `).join('')}
        </div>
      `;
      modalBg.classList.add('open');
    }

    function openTumorModal() {
      const sel = state.tumorSelected;
      const filtered = sel === 'all' ? D.TUMOR_MAP : D.TUMOR_MAP.filter(t => t.id === sel);
      const op = (k) => (sel === 'all' || sel === k) ? 1 : 0.25;
      const blur = state.quizMode ? ' tn-blur' : '';

      modalBox.innerHTML = `
        <button type="button" class="tn-close" id="tnCloseBtn">✕</button>
        <div style="padding-right:36px;padding-bottom:10px;border-bottom:1px solid rgba(244,114,182,0.25);">
          <span class="tn-badge" style="background:rgba(236,72,153,0.2);border-color:rgba(244,114,182,0.45);color:#fbcfe8;">DIAGRAM MAP 3 · CNS TUMORS (SUPRA vs INFRATENTORIAL)</span>
          <h2 style="margin:6px 0 0;font-size:1.1rem;color:#fff;">แผนภาพเนื้องอกสมอง: ผู้ใหญ่ Supratentorial vs เด็ก Infratentorial</h2>
        </div>

        <div style="margin-top:12px;border-radius:16px;background:#070d1e;border:1px solid rgba(244,114,182,0.28);padding:10px;">
          <svg viewBox="0 0 640 290" style="width:100%;height:auto;display:block;user-select:none;">
            <rect x="10" y="10" width="620" height="134" rx="10" fill="#fb7185" fill-opacity="0.06" stroke="#fb7185" stroke-opacity="0.25" stroke-dasharray="4 4"/>
            <text x="22" y="28" font-size="11" fill="#fda4af" font-weight="800">ผู้ใหญ่ (ADULT) · SUPRATENTORIAL (เหนือ Tentorium Cerebelli)</text>

            <line x1="18" y1="150" x2="622" y2="150" stroke="#5eead4" stroke-width="2" stroke-dasharray="6 4"/>
            <rect x="242" y="140" width="156" height="19" rx="9" fill="#0f293a" stroke="#5eead4" stroke-width="1.2"/>
            <text x="320" y="153" text-anchor="middle" font-size="9.5" fill="#99f6e4" font-weight="800">TENTORIUM CEREBELLI</text>

            <rect x="10" y="158" width="620" height="122" rx="10" fill="#5eead4" fill-opacity="0.06" stroke="#5eead4" stroke-opacity="0.25" stroke-dasharray="4 4"/>
            <text x="22" y="176" font-size="11" fill="#5eead4" font-weight="800">เด็ก (PEDIATRIC) · INFRATENTORIAL / POSTERIOR FOSSA (Ataxia + Hydrocephalus)</text>

            <g transform="translate(245, 34)">
              <path d="M18,74 C14,32 46,8 88,10 C128,12 152,42 146,82 C142,102 120,108 100,104 C82,110 46,112 26,96 Z" fill="#1e293b" stroke="#ffffff" stroke-width="2"/>
              <path d="M98,124 C122,120 144,132 142,158 C140,180 118,192 98,184 Z" fill="#1e293b" stroke="#5eead4" stroke-width="2"/>
              <path d="M74,116 L98,116 L96,204 L74,204 Z" fill="#1e293b" stroke="#94a3b8" stroke-width="1.8"/>
              <circle cx="84" cy="48" r="11" fill="#ef4444" fill-opacity="0.5" stroke="#ef4444" stroke-width="2" style="cursor:pointer" data-tumor="gbm" opacity="${op('gbm')}"/>
              <circle cx="48" cy="24" r="8" fill="#5eead4" fill-opacity="0.55" stroke="#5eead4" stroke-width="2" style="cursor:pointer" data-tumor="meningioma" opacity="${op('meningioma')}"/>
              <circle cx="122" cy="60" r="8" fill="#fb7185" fill-opacity="0.55" stroke="#fb7185" stroke-width="2" style="cursor:pointer" data-tumor="met" opacity="${op('met')}"/>
              <circle cx="56" cy="94" r="8" fill="#fde047" fill-opacity="0.55" stroke="#fde047" stroke-width="2" style="cursor:pointer" data-tumor="cranio" opacity="${op('cranio')}"/>
              <circle cx="122" cy="154" r="9" fill="#2dd4bf" fill-opacity="0.55" stroke="#2dd4bf" stroke-width="2" style="cursor:pointer" data-tumor="pilocytic" opacity="${op('pilocytic')}"/>
              <circle cx="102" cy="146" r="8" fill="#f472b6" fill-opacity="0.6" stroke="#f472b6" stroke-width="2" style="cursor:pointer" data-tumor="medullo" opacity="${op('medullo')}"/>
              <circle cx="94" cy="172" r="7.5" fill="#a78bfa" fill-opacity="0.6" stroke="#a78bfa" stroke-width="2" style="cursor:pointer" data-tumor="ependymoma" opacity="${op('ependymoma')}"/>
              <circle cx="76" cy="152" r="7" fill="#38bdf8" fill-opacity="0.6" stroke="#38bdf8" stroke-width="2" style="cursor:pointer" data-tumor="schwannoma" opacity="${op('schwannoma')}"/>
            </g>

            <g style="cursor:pointer" data-tumor="gbm" opacity="${op('gbm')}">
              <rect x="20" y="38" width="206" height="42" rx="8" fill="#2b1014" stroke="#ef4444" stroke-width="1.6"/>
              <text x="30" y="55" font-size="10.5" fill="#fff" font-weight="800">Glioblastoma (GBM · Grade IV)</text>
              <text x="30" y="70" font-size="9" fill="#fca5a5">Butterfly · Pseudopalisading · GFAP+</text>
            </g>
            <g style="cursor:pointer" data-tumor="meningioma" opacity="${op('meningioma')}">
              <rect x="20" y="90" width="206" height="42" rx="8" fill="#0c2429" stroke="#5eead4" stroke-width="1.6"/>
              <text x="30" y="107" font-size="10.5" fill="#fff" font-weight="800">Meningioma (หญิง · Extra-axial)</text>
              <text x="30" y="122" font-size="9" fill="#99f6e4">Dural tail · Psammoma bodies</text>
            </g>
            <g style="cursor:pointer" data-tumor="met" opacity="${op('met')}">
              <rect x="414" y="38" width="206" height="42" rx="8" fill="#2b121c" stroke="#fb7185" stroke-width="1.6"/>
              <text x="424" y="55" font-size="10.5" fill="#fff" font-weight="800">Metastasis (บ่อยสุดในผู้ใหญ่)</text>
              <text x="424" y="70" font-size="9" fill="#fecdd3">หลายก้อน Grey-white · Lung > Breast</text>
            </g>
            <g style="cursor:pointer" data-tumor="cranio" opacity="${op('cranio')}">
              <rect x="414" y="90" width="206" height="42" rx="8" fill="#29210e" stroke="#fde047" stroke-width="1.6"/>
              <text x="424" y="107" font-size="10.5" fill="#fff" font-weight="800">Craniopharyngioma (เด็ก · Sellar)</text>
              <text x="424" y="122" font-size="9" fill="#fef08a">Calcify+Cyst · Bitemporal · Rathke</text>
            </g>

            <g style="cursor:pointer" data-tumor="pilocytic" opacity="${op('pilocytic')}">
              <rect x="20" y="184" width="206" height="40" rx="8" fill="#0d2626" stroke="#2dd4bf" stroke-width="1.6"/>
              <text x="30" y="200" font-size="10.5" fill="#fff" font-weight="800">Pilocytic Astrocytoma (เด็ก)</text>
              <text x="30" y="214" font-size="9" fill="#99f6e4">Cystic+Mural nodule · Rosenthal fiber</text>
            </g>
            <g style="cursor:pointer" data-tumor="schwannoma" opacity="${op('schwannoma')}">
              <rect x="20" y="232" width="206" height="40" rx="8" fill="#0d2030" stroke="#38bdf8" stroke-width="1.6"/>
              <text x="30" y="248" font-size="10.5" fill="#fff" font-weight="800">Vestibular Schwannoma (CPA)</text>
              <text x="30" y="262" font-size="9" fill="#bae6fd">Antoni A/B · S-100+ · 2 ข้าง = NF2</text>
            </g>
            <g style="cursor:pointer" data-tumor="medullo" opacity="${op('medullo')}">
              <rect x="414" y="184" width="206" height="40" rx="8" fill="#28122b" stroke="#f472b6" stroke-width="1.6"/>
              <text x="424" y="200" font-size="10.5" fill="#fff" font-weight="800">Medulloblastoma (เด็ก · Vermis)</text>
              <text x="424" y="214" font-size="9" fill="#fbcfe8">Homer-Wright rosette · Drop met</text>
            </g>
            <g style="cursor:pointer" data-tumor="ependymoma" opacity="${op('ependymoma')}">
              <rect x="414" y="232" width="206" height="40" rx="8" fill="#1b1430" stroke="#a78bfa" stroke-width="1.6"/>
              <text x="424" y="248" font-size="10.5" fill="#fff" font-weight="800">Ependymoma (เด็ก · 4th V)</text>
              <text x="424" y="262" font-size="9" fill="#ddd6fe">Perivascular pseudorosette</text>
            </g>
          </svg>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:10px;font-size:12px;">
          <span style="color:#cbd5e1;font-weight:600;">${sel === 'all' ? 'แสดงทั้งหมด (8 เนื้องอก)' : 'กำลังโฟกัสเนื้องอกที่เลือก'}</span>
          <div style="display:flex;gap:8px;align-items:center;">
            ${sel !== 'all' ? '<button type="button" class="tn-pill active" data-tumor="all">แสดงทั้งหมด</button>' : ''}
            <a class="tn-link-btn" href="#/b3/25">เปิด B3 กล่อง 25 →</a>
          </div>
        </div>

        <div>
          ${filtered.map(t => `
            <div class="tn-tumor-card${t.type.includes('Malignant') ? ' mal' : ''}">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;margin-bottom:4px;">
                <div><strong style="color:#fff;">${esc(t.name)}</strong> <span class="tn-badge" style="margin-left:4px;">${esc(t.type)}</span></div>
                <div style="font-size:11px;color:#fde68a;">${esc(t.age)} · ${esc(t.zoneLabel)}</div>
              </div>
              <div style="color:#cbd5e1;">${esc(t.feature)}</div>
              <div class="tn-rev${blur}" style="color:#fef08a;margin-top:4px;"><strong>จุดออกข้อสอบ:</strong> ${esc(t.exam)}</div>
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
        container.querySelectorAll('.tn-lat').forEach(g => g.style.display = state.view === 'lateral' ? '' : 'none');
        container.querySelectorAll('.tn-ven').forEach(g => g.style.display = state.view === 'ventral' ? '' : 'none');
        el('#tnViewTag').textContent = state.view === 'lateral'
          ? 'LATERAL · มุมข้าง (Cortex · Aphasia · Cerebellum)'
          : 'VENTRAL · มุมหน้า/ฐาน (Circle of Willis · CN I–XII · Brainstem)';
        renderAll();
        return;
      }
      const lBtn = e.target.closest('[data-layer]');
      if (lBtn) {
        const k = lBtn.dataset.layer;
        state.layers[k] = !state.layers[k];
        const mapId = { base: '#tnLayerBase', path: '#tnLayerPath', cn: '#tnLayerCN', vessel: '#tnLayerVessel' };
        const onCls = { base: 'is-on-teal', path: 'is-on-rose', cn: 'is-on-amber', vessel: 'is-on-red' };
        el(mapId[k]).classList.toggle('hidden-layer', !state.layers[k]);
        lBtn.classList.toggle(onCls[k], state.layers[k]);
        renderBodyPins();
        renderAtlas();
        return;
      }
      if (e.target.closest('#tnQuizBtn')) {
        state.quizMode = !state.quizMode;
        const b = el('#tnQuizBtn');
        b.textContent = state.quizMode ? 'ซ่อนเฉลย: เปิด' : 'ซ่อนเฉลย: ปิด';
        b.classList.toggle('is-on-amber', state.quizMode);
        return;
      }
      const fBtn = e.target.closest('[data-filter]');
      if (fBtn) { state.filter = fBtn.dataset.filter; renderAll(); return; }
      if (e.target.closest('#tnCordBtn')) { state.cordSelected = 'all'; openCordModal(); return; }
      if (e.target.closest('#tnBsBtn')) { state.bsSelected = 'all'; openBsModal(); return; }
      if (e.target.closest('#tnTumorBtn')) { state.tumorSelected = 'all'; openTumorModal(); return; }

      const cardEl = e.target.closest('[data-card]');
      if (cardEl) { hideHoverCard(); openCardModal(cardEl.dataset.card); return; }

      if (e.target === modalBg || e.target.closest('#tnCloseBtn')) {
        modalBg.classList.remove('open');
        return;
      }
      const jumpBtn = e.target.closest('[data-jump]');
      if (jumpBtn) { openCardModal(jumpBtn.dataset.jump); return; }

      const cordEl = e.target.closest('[data-cord]');
      if (cordEl) {
        const v = cordEl.dataset.cord;
        state.cordSelected = (v === 'all' || state.cordSelected === v) ? 'all' : v;
        openCordModal();
        return;
      }
      const bsEl = e.target.closest('[data-bs]');
      if (bsEl) {
        const v = bsEl.dataset.bs;
        state.bsSelected = (v === 'all' || state.bsSelected === v) ? 'all' : v;
        openBsModal();
        return;
      }
      const tumEl = e.target.closest('[data-tumor]');
      if (tumEl) {
        const v = tumEl.dataset.tumor;
        state.tumorSelected = (v === 'all' || state.tumorSelected === v) ? 'all' : v;
        openTumorModal();
        return;
      }
      const revEl = e.target.closest('.tn-blur');
      if (revEl) { revEl.classList.toggle('revealed'); return; }
    });

    container.addEventListener('mouseover', (e) => {
      const cardEl = e.target.closest('[data-card]');
      const id = cardEl ? cardEl.dataset.card : null;
      if (state.hoveredId === id) return;
      state.hoveredId = id;
      const c = D.CARDS.find(x => x.id === id);
      el('#tnHoverLbl').textContent = c ? `${c.short} — ${c.sub}` : 'เลื่อนเมาส์แตะไอคอนเพื่ออ่านทันที · คลิกเพื่อเปิด Pop-up';
      container.querySelectorAll('.tn-chip').forEach(ch => ch.classList.toggle('is-hovered', ch.dataset.card === id));
      renderBodyPins();
      if (c) showHoverCard(c, e);
      else hideHoverCard();
    });

    container.addEventListener('mousemove', (e) => {
      if (state.hoveredId) positionHoverCard(e);
    });

    container.addEventListener('mouseleave', () => {
      state.hoveredId = null;
      hideHoverCard();
      el('#tnHoverLbl').textContent = 'เลื่อนเมาส์แตะไอคอนเพื่ออ่านทันที · คลิกเพื่อเปิด Pop-up';
      container.querySelectorAll('.tn-chip.is-hovered').forEach(ch => ch.classList.remove('is-hovered'));
      renderBodyPins();
    });

    renderAll();
  }

  window.TEN_VIEW = { renderTenPage };
})();
