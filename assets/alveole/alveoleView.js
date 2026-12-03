/* Alveole — Interactive Minimalist Ida Twin-Lungs Respiratory Map & Visual Mnemonic Pop-up View */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function renderAlveolePage(container) {
    const D = window.ALVEOLE_DATA;
    if (!D) {
      container.innerHTML = '<p class="empty">กำลังโหลดข้อมูล Alveole…</p>';
      return;
    }

    const state = {
      view: 'exterior',
      layers: { lobe: true, airway: true, physio: true, vessel: true },
      filter: 'all',
      quizMode: false,
      hoveredId: null,
      pftSelected: 'all',
      westSelected: 'all',
      shiftMode: 'right',
      cancerSelected: 'all',
      infTab: 'cancer'
    };

    const iconSvg = (key, size) => `<svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">${D.ICON_INNER[key] || D.ICON_INNER.croup}</svg>`;
    const isExamCard = (c) => !!c.exam && c.exam !== 'B6' && c.exam !== 'KT-RS';

    container.innerHTML = `
      <div class="av-wrap">
        <div class="av-shell">
          <div class="av-topbar">
            <div class="av-brand">
              <div class="av-emblem">
                <svg viewBox="0 0 36 36" width="29" height="29" aria-hidden="true">
                  <polygon points="18,1.5 23.5,9.5 12.5,9.5" fill="#5eead4"/>
                  <polygon points="18,1.5 23.5,9.5 18,9.5" fill="#2dd4bf"/>
                  <rect x="16.4" y="9.5" width="3.2" height="7" rx="1" fill="#bae6fd"/>
                  <path d="M16.5,14 C10,14 6,21 7,28 C8,32 13,32 16.5,29 Z" fill="#7dd3fc" stroke="#e0f2fe" stroke-width="1.2"/>
                  <path d="M19.5,14 C26,14 30,21 29,28 C28,32 23,32 19.5,29 Z" fill="#fda4af" stroke="#ffe4e6" stroke-width="1.2"/>
                  <circle cx="10.2" cy="22.8" r="1.05" fill="#0f172a"/>
                  <circle cx="13.6" cy="22.8" r="1.05" fill="#0f172a"/>
                  <circle cx="22.4" cy="22.8" r="1.05" fill="#0f172a"/>
                  <circle cx="25.8" cy="22.8" r="1.05" fill="#0f172a"/>
                </svg>
              </div>
              <div>
                <div class="av-title-row">
                  <h1 class="av-title">ALVEOLE</h1>
                  <span class="av-badge">B6 &amp; KT-RS Respiratory · ${D.CARDS.length} โรคภาพจำ + 4 เลเยอร์ + 3 แผนภาพรวม</span>
                </div>
                <p class="av-sub">ชี้เมาส์ที่ไอคอนภาพจำบนปอด Ida เพื่ออ่านทันที หรือคลิกเปิด Pop-up การ์ดคนไข้และจุดออกข้อสอบ MDCU (B6 + KT-RS)</p>
              </div>
            </div>

            <div class="av-controls">
              <div class="av-seg">
                <button type="button" class="av-btn is-on-teal" data-view="exterior">มุมภายนอก</button>
                <button type="button" class="av-btn" data-view="interior">ผ่ากลางหลอดลม-ถุงลม</button>
              </div>
              <button type="button" class="av-btn is-on-teal" data-layer="lobe">1.กลีบปอด/Pleura</button>
              <button type="button" class="av-btn is-on-rose" data-layer="airway">2.ทางเดินหายใจ</button>
              <button type="button" class="av-btn is-on-amber" data-layer="physio">3.สรีรวิทยา/PFT</button>
              <button type="button" class="av-btn is-on-red" data-layer="vessel">4.หลอดเลือด/พยาธิ</button>
              <button type="button" class="av-btn" id="avQuizBtn">ซ่อนเฉลย: ปิด</button>
            </div>
          </div>

          <div class="av-filters">
            <div class="av-filter-pills" id="avFilterBar"></div>
            <div style="font-size:11px;color:#94a3b8;">กรอบสีทอง = ออกข้อสอบ MDCU แล้ว (B6 / KT-RS)</div>
          </div>

          <div class="av-grid">
            <!-- Left Wing -->
            <div>
              <div class="av-wing-head left"><span>♥ Airway &amp; Embryo · ◆ Obstructive &amp; Restrictive</span><span id="avLeftCount"></span></div>
              <div class="av-wing-grid" id="avLeftWing"></div>
            </div>

            <!-- Center Ida Twin-Lungs Stage -->
            <div class="av-stage">
              <div class="av-stage-top">
                <span class="av-view-tag" id="avViewTag">EXTERIOR · มุมภายนอก (Lungs &amp; Pleura)</span>
                <span class="av-hover-lbl" id="avHoverLbl">เลื่อนเมาส์แตะไอคอนบนปอด Ida เพื่ออ่านทันที</span>
              </div>

              <svg class="av-svg" viewBox="0 0 460 630" id="avLungSvg">
                <defs>
                  <filter id="avGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="3.4" result="blur"/>
                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                  </filter>
                  <filter id="avSoftAura" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="17" result="blur"/>
                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                  </filter>
                  <filter id="avGoldGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="2.2" result="blur"/>
                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                  </filter>
                  <linearGradient id="avHatL" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#99f6e4"/><stop offset="100%" stop-color="#2dd4bf"/>
                  </linearGradient>
                  <linearGradient id="avHatR" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#2dd4bf"/><stop offset="100%" stop-color="#0d9488"/>
                  </linearGradient>
                  <linearGradient id="avLungExtR" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#bae6fd" stop-opacity="0.93"/>
                    <stop offset="52%" stop-color="#7dd3fc" stop-opacity="0.86"/>
                    <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.84"/>
                  </linearGradient>
                  <linearGradient id="avLungExtL" x1="1" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#fecdd3" stop-opacity="0.94"/>
                    <stop offset="55%" stop-color="#fda4af" stop-opacity="0.86"/>
                    <stop offset="100%" stop-color="#f472b6" stop-opacity="0.82"/>
                  </linearGradient>
                  <linearGradient id="avLungIntBg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#172748" stop-opacity="0.95"/>
                    <stop offset="100%" stop-color="#0b1429" stop-opacity="0.97"/>
                  </linearGradient>
                  <linearGradient id="avTracheaGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stop-color="#99f6e4"/><stop offset="50%" stop-color="#e0f2fe"/><stop offset="100%" stop-color="#5eead4"/>
                  </linearGradient>
                  <linearGradient id="avDiaphGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stop-color="#5eead4" stop-opacity="0.75"/>
                    <stop offset="50%" stop-color="#a78bfa" stop-opacity="0.82"/>
                    <stop offset="100%" stop-color="#5eead4" stop-opacity="0.75"/>
                  </linearGradient>
                </defs>

                <!-- Twinkling Monument Valley Stars -->
                <g aria-hidden="true">
                  <path class="av-star" d="M54,62 l2.2,5.5 5.5,2.2 -5.5,2.2 -2.2,5.5 -2.2,-5.5 -5.5,-2.2 5.5,-2.2 Z" fill="#fde047"/>
                  <path class="av-star" d="M404,78 l2,5 5,2 -5,2 -2,5 -2,-5 -5,-2 5,-2 Z" fill="#5eead4" style="animation-delay:1.1s"/>
                  <path class="av-star" d="M42,292 l1.8,4.2 4.2,1.8 -4.2,1.8 -1.8,4.2 -1.8,-4.2 -4.2,-1.8 4.2,-1.8 Z" fill="#f472b6" style="animation-delay:2.0s"/>
                  <path class="av-star" d="M418,334 l1.8,4.2 4.2,1.8 -4.2,1.8 -1.8,4.2 -1.8,-4.2 -4.2,-1.8 4.2,-1.8 Z" fill="#a78bfa" style="animation-delay:0.8s"/>
                  <path class="av-star" d="M68,512 l1.6,3.8 3.8,1.6 -3.8,1.6 -1.6,3.8 -1.6,-3.8 -3.8,-1.6 3.8,-1.6 Z" fill="#38bdf8" style="animation-delay:1.6s"/>
                </g>

                <!-- Isometric Diamond Pedestal -->
                <g transform="translate(0, -2)">
                  <ellipse cx="230" cy="598" rx="104" ry="11" fill="#020617" opacity="0.58"/>
                  <polygon points="230,556 312,582 230,608 148,582" fill="#5eead4" opacity="0.9"/>
                  <polygon points="230,563 296,582 230,601 164,582" fill="#17254a"/>
                  <polygon points="148,582 230,608 230,614 148,588" fill="#2dd4bf" opacity="0.85"/>
                  <polygon points="312,582 230,608 230,614 312,588" fill="#0f766e" opacity="0.85"/>
                </g>

                <!-- Soft Luminous Aura Behind Lungs -->
                <ellipse cx="180" cy="326" rx="88" ry="132" fill="#38bdf8" opacity="0.14" filter="url(#avSoftAura)"/>
                <ellipse cx="280" cy="326" rx="88" ry="132" fill="#fda4af" opacity="0.14" filter="url(#avSoftAura)"/>
                <ellipse cx="230" cy="220" rx="70" ry="86" fill="#5eead4" opacity="0.09" filter="url(#avSoftAura)"/>

                <!-- IDA MINT CONE HAT ON LARYNX/TRACHEA -->
                <g filter="url(#avGlow)" transform="translate(0, 2)">
                  <polygon points="230,16 198,82 230,82" fill="url(#avHatL)"/>
                  <polygon points="230,16 262,82 230,82" fill="url(#avHatR)"/>
                  <ellipse cx="230" cy="82" rx="32" ry="5.2" fill="#99f6e4" opacity="0.58"/>
                </g>

                <!-- BREATHING TWIN LUNGS GROUP -->
                <g class="av-lung-breathe">

                  <!-- LAYER 4 (BACK): PULMONARY VESSELS, MEDIASTINUM & LYMPH -->
                  <g id="avLayerVesselBack" class="av-layer">
                    <rect x="208" y="218" width="44" height="54" rx="14" fill="#818cf8" fill-opacity="0.16" stroke="#a5b4fc" stroke-width="1.4" stroke-dasharray="3 2"/>
                    <path d="M214,196 L214,274" stroke="#60a5fa" stroke-width="10" stroke-linecap="round" opacity="0.58"/>
                    <text x="200" y="216" text-anchor="end" font-size="8.2" fill="#93c5fd" font-weight="700">SVC</text>
                    <path d="M230,296 L230,276 C220,268 192,268 168,284 M230,276 C244,268 270,268 292,284" fill="none" stroke="#38bdf8" stroke-width="8" stroke-linecap="round" opacity="0.72"/>
                    <path d="M216,326 L176,336 M244,326 L284,336" fill="none" stroke="#fb7185" stroke-width="5.5" stroke-linecap="round" opacity="0.72"/>
                    <circle cx="204" cy="290" r="5" fill="#4ade80" fill-opacity="0.45" stroke="#86efac" stroke-width="1.4"/>
                    <circle cx="256" cy="290" r="5" fill="#4ade80" fill-opacity="0.45" stroke="#86efac" stroke-width="1.4"/>
                    <circle cx="230" cy="260" r="4.5" fill="#4ade80" fill-opacity="0.4" stroke="#86efac" stroke-width="1.2"/>
                  </g>

                  <!-- LAYER 1: LOBES, PLEURA & DIAPHRAGM -->
                  <g id="avLayerLobe" class="av-layer">
                    <!-- Dashed Luminous Pleural Sacs -->
                    <path d="M204,174 C156,174 114,244 106,338 C100,404 110,456 144,466 C176,474 206,450 212,424 L212,216 C212,190 212,174 204,174 Z"
                          fill="#5eead4" fill-opacity="0.06" stroke="#5eead4" stroke-width="2" stroke-dasharray="6 4" stroke-opacity="0.7"/>
                    <path d="M256,174 C304,174 346,244 354,338 C360,404 350,456 316,466 C284,474 258,452 250,424 C264,394 260,350 248,324 L248,216 C248,190 248,174 256,174 Z"
                          fill="#5eead4" fill-opacity="0.06" stroke="#5eead4" stroke-width="2" stroke-dasharray="6 4" stroke-opacity="0.7"/>

                    <!-- EXTERIOR VIEW: Twin Cute Pastel Ida Lungs (Each lung is its own character with 2 round eyes!) -->
                    <g class="av-ext" filter="url(#avGlow)">
                      <!-- Right Lung Character (Viewer's Left: 3 lobes) -->
                      <path d="M202,184 C160,184 124,250 118,336 C113,396 122,444 150,452 C178,460 202,440 206,416 L206,220 C206,196 206,184 202,184 Z"
                            fill="url(#avLungExtR)" stroke="#e0f2fe" stroke-width="2.2"/>
                      <path d="M126,304 Q166,296 205,308" fill="none" stroke="#0f172a" stroke-opacity="0.38" stroke-width="2" stroke-dasharray="4 3"/>
                      <path d="M205,274 Q166,348 136,442" fill="none" stroke="#0f172a" stroke-opacity="0.38" stroke-width="2" stroke-dasharray="4 3"/>

                      <!-- Left Lung Character (Viewer's Right: 2 lobes + Lingula) -->
                      <path d="M258,184 C300,184 336,250 342,336 C347,396 338,444 310,452 C284,460 262,442 256,418 C272,394 270,348 254,322 L254,220 C254,196 254,184 258,184 Z"
                            fill="url(#avLungExtL)" stroke="#ffe4e6" stroke-width="2.2"/>
                      <path d="M256,274 Q294,348 326,442" fill="none" stroke="#0f172a" stroke-opacity="0.38" stroke-width="2" stroke-dasharray="4 3"/>

                      <!-- Twin Character Eyes: Right Lung has its own 2 round eyes (no glare!) -->
                      <circle cx="154" cy="276" r="4.6" fill="#0f172a"/>
                      <circle cx="178" cy="276" r="4.6" fill="#0f172a"/>
                      <!-- Twin Character Eyes: Left Lung has its own 2 round eyes (no glare!) -->
                      <circle cx="282" cy="276" r="4.6" fill="#0f172a"/>
                      <circle cx="306" cy="276" r="4.6" fill="#0f172a"/>

                      <!-- Lobe Labels -->
                      <text x="166" y="246" text-anchor="middle" font-size="9.5" fill="#0f172a" opacity="0.72" font-weight="800">RUL</text>
                      <text x="150" y="346" text-anchor="middle" font-size="9.2" fill="#0f172a" opacity="0.72" font-weight="800">RML</text>
                      <text x="178" y="408" text-anchor="middle" font-size="9.5" fill="#0f172a" opacity="0.72" font-weight="800">RLL</text>
                      <text x="294" y="246" text-anchor="middle" font-size="9.5" fill="#0f172a" opacity="0.72" font-weight="800">LUL</text>
                      <text x="294" y="398" text-anchor="middle" font-size="9.5" fill="#0f172a" opacity="0.72" font-weight="800">LLL</text>
                      <text x="275" y="352" text-anchor="middle" font-size="7.5" fill="#0f172a" opacity="0.65" font-weight="700">Lingula</text>
                    </g>

                    <!-- INTERIOR VIEW: Cutaway Dark Indigo Twin Lungs -->
                    <g class="av-int" style="display:none">
                      <path d="M202,184 C160,184 124,250 118,336 C113,396 122,444 150,452 C178,460 202,440 206,416 L206,220 C206,196 206,184 202,184 Z"
                            fill="url(#avLungIntBg)" stroke="#5eead4" stroke-width="2.6" filter="url(#avGlow)"/>
                      <path d="M258,184 C300,184 336,250 342,336 C347,396 338,444 310,452 C284,460 262,442 256,418 C272,394 270,348 254,322 L254,220 C254,196 254,184 258,184 Z"
                            fill="url(#avLungIntBg)" stroke="#fda4af" stroke-width="2.6" filter="url(#avGlow)"/>
                      <!-- Twin Character Eyes in Interior Cutaway -->
                      <circle cx="158" cy="222" r="3.1" fill="#ffffff"/><circle cx="176" cy="222" r="3.1" fill="#ffffff"/>
                      <circle cx="158" cy="222" r="1.8" fill="#0f172a"/><circle cx="176" cy="222" r="1.8" fill="#0f172a"/>
                      <circle cx="284" cy="222" r="3.1" fill="#ffffff"/><circle cx="302" cy="222" r="3.1" fill="#ffffff"/>
                      <circle cx="284" cy="222" r="1.8" fill="#0f172a"/><circle cx="302" cy="222" r="1.8" fill="#0f172a"/>
                    </g>

                    <!-- Diaphragm Dome -->
                    <path d="M112,468 Q170,444 230,468 Q290,444 348,468" fill="none" stroke="url(#avDiaphGrad)" stroke-width="6.5" stroke-linecap="round"/>
                    <text x="230" y="486" text-anchor="middle" font-size="8.8" fill="#99f6e4" font-weight="700">DIAPHRAGM (Phrenic C3–5)</text>
                  </g>

                  <!-- LAYER 2: UPPER & LOWER AIRWAYS -->
                  <g id="avLayerAirway" class="av-layer">
                    <rect x="219" y="100" width="22" height="124" rx="8" fill="url(#avTracheaGrad)" fill-opacity="0.88" stroke="#ccfbf1" stroke-width="1.6"/>
                    <rect x="214" y="138" width="32" height="24" rx="7" fill="#0f172a" fill-opacity="0.72" stroke="#fb7185" stroke-width="1.6"/>
                    <path d="M222,146 L230,155 L238,146" fill="none" stroke="#fde047" stroke-width="2" stroke-linecap="round"/>
                    <g stroke="#0f172a" stroke-opacity="0.45" stroke-width="2" stroke-linecap="round">
                      <line x1="222" y1="172" x2="238" y2="172"/>
                      <line x1="222" y1="184" x2="238" y2="184"/>
                      <line x1="222" y1="196" x2="238" y2="196"/>
                      <line x1="222" y1="208" x2="238" y2="208"/>
                    </g>
                    <g class="av-int" style="display:none" fill="none" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M230,220 L198,266 L174,324 M198,266 L158,284 M174,324 L148,368 M174,324 L184,386" stroke="#5eead4" stroke-width="6"/>
                      <path d="M230,220 L272,258 L302,318 M272,258 L308,274 M302,318 L286,386 M302,318 L322,368" stroke="#fda4af" stroke-width="4.6"/>
                      <g fill="#38bdf8" fill-opacity="0.28" stroke="#7dd3fc" stroke-width="1.5">
                        <circle cx="148" cy="378" r="10"/><circle cx="162" cy="390" r="9"/><circle cx="182" cy="398" r="10"/>
                        <circle cx="282" cy="396" r="10"/><circle cx="302" cy="390" r="9"/><circle cx="318" cy="376" r="10"/>
                      </g>
                      <text x="184" y="250" text-anchor="end" font-size="8.2" fill="#fde047" font-weight="800">RMB (~25°)</text>
                      <text x="278" y="246" font-size="8.2" fill="#fecdd3" font-weight="700">LMB (~45°)</text>
                      <text x="166" y="422" text-anchor="middle" font-size="8.2" fill="#7dd3fc" font-weight="700">Alveoli + Type II</text>
                      <text x="300" y="422" text-anchor="middle" font-size="8.2" fill="#fda4af" font-weight="700">Bronchiole (Wheeze)</text>
                    </g>
                  </g>

                  <!-- LAYER 3: PHYSIOLOGY (West Zones 1-2-3 & Flow-Volume Wave) -->
                  <g id="avLayerPhysio" class="av-layer" filter="url(#avGoldGlow)">
                    <line x1="124" y1="264" x2="204" y2="264" stroke="#fde047" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.65"/>
                    <line x1="118" y1="358" x2="204" y2="358" stroke="#fde047" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.65"/>
                    <text x="130" y="258" font-size="7.8" fill="#fef08a" font-weight="800">Z1 V/Q↑</text>
                    <text x="124" y="352" font-size="7.8" fill="#fef08a" font-weight="800">Z2</text>
                    <text x="128" y="432" font-size="7.8" fill="#fef08a" font-weight="800">Z3 V/Q↓</text>
                    <g transform="translate(154, 502)" opacity="0.88">
                      <line x1="0" y1="24" x2="66" y2="24" stroke="#94a3b8" stroke-width="1.2"/>
                      <path d="M4,24 L16,4 C28,12 46,18 62,24" fill="none" stroke="#5eead4" stroke-width="2.2"/>
                      <path d="M4,24 L14,12 C22,22 40,23 62,24" fill="none" stroke="#fb7185" stroke-width="1.6" stroke-dasharray="2.5 2"/>
                      <path d="M4,24 C16,38 50,38 62,24" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
                      <text x="33" y="46" text-anchor="middle" font-size="7.8" fill="#fde68a" font-weight="700">Flow–Vol Loop</text>
                    </g>
                    <g transform="translate(242, 502)" opacity="0.88">
                      <line x1="0" y1="34" x2="66" y2="34" stroke="#94a3b8" stroke-width="1.2"/>
                      <line x1="0" y1="34" x2="0" y2="4" stroke="#94a3b8" stroke-width="1.2"/>
                      <path d="M0,34 C14,32 20,16 32,10 C44,6 54,5 64,5" fill="none" stroke="#fde047" stroke-width="2.2"/>
                      <text x="33" y="46" text-anchor="middle" font-size="7.8" fill="#fde68a" font-weight="700">O₂–Hb P50=27</text>
                    </g>
                  </g>
                </g>

                <!-- ON-LUNG DISEASE ICON BADGES -->
                <g id="avBodyPins"></g>
              </svg>

              <!-- 4-Layer Dynamic Atlas Strip -->
              <div class="av-atlas-strip" id="avAtlasStrip"></div>

              <!-- 3 Grouped Diagram Maps -->
              <div class="av-map-stack">
                <button type="button" class="av-map-banner pft" id="avPftMapBtn">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <div class="av-chip-ic" style="border-color:rgba(94,234,212,0.55);">${iconSvg('mapPft', 32)}</div>
                    <div>
                      <div style="font-size:12px;font-weight:700;color:#ccfbf1;">แผนภาพ 1: PFT Spirometry &amp; Flow–Volume Loop</div>
                      <div style="font-size:11px;color:#cbd5e1;">Normal vs Obstructive (Asthma/COPD) vs Restrictive (IPF) + Upper Airway + FEV1/FVC·TLC·DLCO</div>
                    </div>
                  </div>
                  <span style="font-size:12px;font-weight:700;color:#5eead4;white-space:nowrap;">เปิดแผนภาพ →</span>
                </button>

                <button type="button" class="av-map-banner vq" id="avVqMapBtn">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <div class="av-chip-ic" style="border-color:rgba(251,191,36,0.55);">${iconSvg('mapVq', 32)}</div>
                    <div>
                      <div style="font-size:12px;font-weight:700;color:#fde68a;">แผนภาพ 2: V/Q West Zones · O₂–Hb Curve &amp; ABG</div>
                      <div style="font-size:11px;color:#cbd5e1;">Zone 1–2–3 · Shunt vs Dead Space · CADET Right/Left Shift + ตาราง ABG 4 ภาวะ &amp; Winter</div>
                    </div>
                  </div>
                  <span style="font-size:12px;font-weight:700;color:#fcd34d;white-space:nowrap;">เปิดแผนภาพ →</span>
                </button>

                <button type="button" class="av-map-banner inf" id="avInfMapBtn">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <div class="av-chip-ic" style="border-color:rgba(248,113,113,0.55);">${iconSvg('mapInf', 32)}</div>
                    <div>
                      <div style="font-size:12px;font-weight:700;color:#fecaca;">แผนภาพ 3: Lung Cancer · Pneumonia/HIV &amp; ยา TB (RIPE)</div>
                      <div style="font-size:11px;color:#cbd5e1;">Central SCLC/SCC vs Peripheral Adeno · Paraneoplastic · Clue→เชื้อ CAP/PCP + ยา 2HRZE/4HR</div>
                    </div>
                  </div>
                  <span style="font-size:12px;font-weight:700;color:#fca5a5;white-space:nowrap;">เปิดแผนภาพ →</span>
                </button>
              </div>
            </div>

            <!-- Right Wing -->
            <div>
              <div class="av-wing-head right"><span>★ Pleura/ER · △ Infection/TB · □ Cancer/Pharm</span><span id="avRightCount"></span></div>
              <div class="av-wing-grid" id="avRightWing"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="av-modal-bg" id="avModalBg">
        <div class="av-modal" id="avModalBox"></div>
      </div>
    `;

    const el = (sel) => container.querySelector(sel);
    const modalBg = el('#avModalBg');
    const modalBox = el('#avModalBox');

    let hoverCard = document.getElementById('avHoverCardGlobal');
    if (!hoverCard) {
      hoverCard = document.createElement('div');
      hoverCard.id = 'avHoverCardGlobal';
      hoverCard.className = 'av-hover-card';
      hoverCard.setAttribute('aria-hidden', 'true');
      document.body.appendChild(hoverCard);
    }

    function getFiltered() {
      return D.CARDS.filter(c => {
        if (state.filter === 'exam') return isExamCard(c);
        if (state.filter === 'airway') return c.group === 'airway';
        if (state.filter === 'obsres') return c.group === 'obsres';
        if (state.filter === 'pleura') return c.group === 'pleura';
        if (state.filter === 'infect') return c.group === 'infect';
        if (state.filter === 'cancer') return c.group === 'cancer';
        return true;
      });
    }

    function renderFilters() {
      const filters = [
        { k: 'all', l: `ทั้งหมด (${D.CARDS.length})` },
        { k: 'exam', l: `ออกข้อสอบ MDCU แล้ว (${D.CARDS.filter(isExamCard).length})` },
        { k: 'airway', l: `♥ Airway & Embryo (${D.CARDS.filter(c => c.group === 'airway').length})` },
        { k: 'obsres', l: `◆ Obstructive & Restrictive (${D.CARDS.filter(c => c.group === 'obsres').length})` },
        { k: 'pleura', l: `★ Pleura, Vascular & ER (${D.CARDS.filter(c => c.group === 'pleura').length})` },
        { k: 'infect', l: `△ Infection & TB (${D.CARDS.filter(c => c.group === 'infect').length})` },
        { k: 'cancer', l: `□ Cancer & Pharm (${D.CARDS.filter(c => c.group === 'cancer').length})` }
      ];
      el('#avFilterBar').innerHTML = filters.map(f =>
        `<button type="button" class="av-pill${state.filter === f.k ? ' active' : ''}" data-filter="${f.k}">${esc(f.l)}</button>`
      ).join('');
    }

    function renderAtlas() {
      const a = D.ATLAS[state.view];
      const boxes = [];
      if (state.layers.lobe) boxes.push(`<div class="av-atlas-box lobe"><strong>1. กลีบปอด เยื่อหุ้มปอด &amp; กะบังลม (${state.view === 'exterior' ? 'ภายนอก' : 'Embryo'})</strong>${esc(a.lobe)}</div>`);
      if (state.layers.airway) boxes.push(`<div class="av-atlas-box airway"><strong>2. ทางเดินหายใจบน–ล่าง &amp; Histology</strong>${esc(a.airway)}</div>`);
      if (state.layers.physio) boxes.push(`<div class="av-atlas-box physio"><strong>3. สรีรวิทยาการหายใจ &amp; PFT / ABG</strong>${esc(a.physio)}</div>`);
      if (state.layers.vessel) boxes.push(`<div class="av-atlas-box vessel"><strong>4. หลอดเลือดปอด น้ำเหลือง &amp; พยาธิสภาพ</strong>${esc(a.vessel)}</div>`);
      el('#avAtlasStrip').innerHTML = boxes.join('');
    }

    function makeChip(c) {
      const isExam = isExamCard(c);
      return `
        <button type="button" class="av-chip${isExam ? ' has-exam' : ''}${state.hoveredId === c.id ? ' is-hovered' : ''}" data-card="${esc(c.id)}">
          <div class="av-chip-ic">${iconSvg(c.icon, 32)}</div>
          <div class="av-chip-txt">
            <div class="av-chip-name"><span>${esc(c.short)}</span>${isExam ? '<span class="av-exam-dot"></span>' : ''}</div>
            <div class="av-chip-sub">${esc(c.sub)}</div>
          </div>
        </button>
      `;
    }

    function renderWings() {
      const list = getFiltered();
      const L = list.filter(c => c.wing === 'left');
      const R = list.filter(c => c.wing === 'right');
      el('#avLeftWing').innerHTML = L.map(makeChip).join('') || '<div style="font-size:12px;color:#64748b;padding:12px;">ไม่มีรายการในตัวกรองนี้</div>';
      el('#avRightWing').innerHTML = R.map(makeChip).join('') || '<div style="font-size:12px;color:#64748b;padding:12px;">ไม่มีรายการในตัวกรองนี้</div>';
      el('#avLeftCount').textContent = L.length + ' โรค';
      el('#avRightCount').textContent = R.length + ' โรค';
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
              const push = (minD - d) * 0.54;
              const ux = (dx / d) * push * 0.65;
              const uy = (dy / d) * push;
              pts[i].x = Math.max(24, Math.min(436, pts[i].x - ux));
              pts[i].y = Math.max(26, Math.min(585, pts[i].y - uy));
              pts[j].x = Math.max(24, Math.min(436, pts[j].x + ux));
              pts[j].y = Math.max(26, Math.min(585, pts[j].y + uy));
            }
          }
        }
      }
      return pts;
    }

    function pinFrameSvg(group, bx, by, r, strokeCol, sw) {
      if (group === 'airway') {
        const s = r / 12.5;
        return `<path d="M0,12.5 C-11,5 -15,-3 -11,-9.5 C-7.5,-14.5 -1.5,-12.5 0,-7.5 C1.5,-12.5 7.5,-14.5 11,-9.5 C15,-3 11,5 0,12.5 Z" transform="translate(${bx.toFixed(1)},${by.toFixed(1)}) scale(${s.toFixed(2)})" fill="#0b1328" stroke="${strokeCol}" stroke-width="${(sw / s).toFixed(2)}" stroke-linejoin="round"/>`;
      }
      if (group === 'obsres') {
        const d = r * 1.24;
        return `<polygon points="${bx.toFixed(1)},${(by - d).toFixed(1)} ${(bx + d).toFixed(1)},${by.toFixed(1)} ${bx.toFixed(1)},${(by + d).toFixed(1)} ${(bx - d).toFixed(1)},${by.toFixed(1)}" fill="#0b1328" stroke="${strokeCol}" stroke-width="${sw}" stroke-linejoin="round"/>`;
      }
      if (group === 'pleura') {
        const pts = [];
        for (let i = 0; i < 10; i++) {
          const ang = -Math.PI / 2 + (i * Math.PI) / 5;
          const rad = i % 2 === 0 ? r * 1.26 : r * 0.78;
          pts.push(`${(bx + Math.cos(ang) * rad).toFixed(1)},${(by + Math.sin(ang) * rad).toFixed(1)}`);
        }
        return `<polygon points="${pts.join(' ')}" fill="#0b1328" stroke="${strokeCol}" stroke-width="${sw}" stroke-linejoin="round"/>`;
      }
      if (group === 'infect') {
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
        if (c.cat === 'lobe' && !state.layers.lobe) return false;
        if (c.cat === 'airway' && !state.layers.airway) return false;
        if (c.cat === 'physio' && !state.layers.physio) return false;
        if (c.cat === 'vessel' && !state.layers.vessel) return false;
        return true;
      });
      const laid = layoutPins(shown);
      laid.sort((a, b) => (a.c.id === state.hoveredId ? 1 : b.c.id === state.hoveredId ? -1 : 0));
      el('#avBodyPins').innerHTML = laid.map(({ c, x: bx, y: by }) => {
        const isHov = state.hoveredId === c.id;
        const onSide = c.view === 'both' || c.view === state.view;
        const isExam = isExamCard(c);
        const r = isHov ? 20.5 : 13.6;
        const strokeCol = isHov ? '#ffffff' : (isExam ? '#fbbf24' : c.color);
        const icR = c.group === 'infect' ? r * 0.62 : (c.group === 'pleura' || c.group === 'airway') ? r * 0.68 : c.group === 'obsres' ? r * 0.74 : r - 2.4;
        const icY = c.group === 'infect' ? by + r * 0.14 : c.group === 'airway' ? by - r * 0.06 : by;
        return `
          <g class="av-body-badge" data-card="${esc(c.id)}" opacity="${isHov ? 1 : (onSide ? 0.98 : 0.85)}">
            <line x1="${c.x}" y1="${c.y}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${strokeCol}" stroke-width="${isHov ? 2.2 : 1.1}" stroke-dasharray="${onSide ? '2.5 2.5' : '1.5 3'}" opacity="${isHov ? 0.96 : 0.58}"/>
            <circle cx="${c.x}" cy="${c.y}" r="${isHov ? 4.4 : 2.6}" fill="${strokeCol}"/>
            ${pinFrameSvg(c.group, bx, by, r, strokeCol, isHov ? 2.4 : 1.65)}
            <svg x="${(bx - icR).toFixed(1)}" y="${(icY - icR).toFixed(1)}" width="${(icR * 2).toFixed(1)}" height="${(icR * 2).toFixed(1)}" viewBox="0 0 64 64">
              ${D.ICON_INNER[c.icon] || D.ICON_INNER.croup}
            </svg>
            ${isHov ? `<rect x="${(bx - 60).toFixed(1)}" y="${(by + r + 4).toFixed(1)}" width="120" height="18" rx="5" fill="#091024" stroke="${strokeCol}" stroke-width="1"/><text x="${bx.toFixed(1)}" y="${(by + r + 16).toFixed(1)}" text-anchor="middle" font-size="8.6" font-weight="700" fill="#ffffff">${esc(c.short)}</text>` : ''}
          </g>
        `;
      }).join('');
    }

    function showHoverCard(c) {
      if (!c || modalBg.classList.contains('open')) { hideHoverCard(); return; }
      const blur = state.quizMode ? ' av-blur' : '';
      const isExam = isExamCard(c);
      hoverCard.style.borderColor = isExam ? 'rgba(251,191,36,0.75)' : c.color;
      hoverCard.innerHTML = `
        <div class="av-hc-head">
          <div class="av-hc-ic" style="border-color:${c.color};">${iconSvg(c.icon, 36)}</div>
          <div style="min-width:0;flex:1;">
            <div style="display:flex;flex-wrap:wrap;gap:4px;">
              <span class="av-badge" style="font-size:9.5px;padding:1px 7px;">ภาพจำ: ${esc(c.sub)}</span>
              ${isExam ? `<span class="av-badge amber" style="font-size:9.5px;padding:1px 7px;">MDCU: ${esc(c.exam)}</span>` : ''}
            </div>
            <div class="av-hc-title">${esc(c.title)}</div>
          </div>
        </div>
        <div class="av-hc-sec cause"><div class="av-hc-lbl" style="color:#7dd3fc;">สาเหตุ / โจทย์</div><div>${esc(c.cause)}</div></div>
        <div class="av-hc-sec sign"><div class="av-hc-lbl" style="color:#5eead4;">อาการเด่น &amp; Sign</div><div class="${blur}">${esc(c.sign)}</div></div>
        <div class="av-hc-sec trap"><div class="av-hc-lbl" style="color:#fcd34d;">จุดออกข้อสอบ &amp; กับดัก</div><div class="${blur}">${esc(c.trap)}</div></div>
        <div class="av-hc-foot"><span>${esc(c.refLabel)}</span><span>คลิกเพื่อเปิด Pop-up / อ่านบทเต็ม</span></div>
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
      const blur = state.quizMode ? ' av-blur' : '';
      const isExam = isExamCard(c);

      modalBox.innerHTML = `
        <button type="button" class="av-close" id="avCloseBtn">✕</button>
        <div class="av-modal-head">
          <div class="av-modal-ic" style="border-color:${c.color};">${iconSvg(c.icon, 74)}</div>
          <div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
              <span class="av-badge">ภาพจำ: ${esc(c.sub)}</span>
              ${isExam ? `<span class="av-badge amber">ออกข้อสอบ MDCU: ${esc(c.exam)}</span>` : '<span class="av-badge">เนื้อหา B6 / KT-RS</span>'}
            </div>
            <h2 style="margin:0;font-size:1.15rem;color:#ffffff;">${esc(c.title)}</h2>
          </div>
        </div>
        <div class="av-card-sec cause">
          <div class="av-sec-lbl" style="color:#7dd3fc;">สาเหตุ / สถานการณ์ในโจทย์</div>
          <div>${esc(c.cause)}</div>
        </div>
        <div class="av-card-sec sign">
          <div class="av-sec-lbl" style="color:#5eead4;">อาการเด่นชัด &amp; Sign ที่ต้องจำ</div>
          <div class="av-rev${blur}">${esc(c.sign)}</div>
        </div>
        <div class="av-card-sec trap">
          <div class="av-sec-lbl" style="color:#fcd34d;">จุดออกข้อสอบ &amp; กับดัก</div>
          <div class="av-rev${blur}">${esc(c.trap)}</div>
        </div>
        <div class="av-modal-foot">
          <div style="display:flex;gap:6px;">
            <button type="button" class="av-btn" data-jump="${esc(prev.id)}">← ${esc(prev.short)}</button>
            <button type="button" class="av-btn" data-jump="${esc(next.id)}">${esc(next.short)} →</button>
          </div>
          <a class="av-link-btn" href="${esc(c.ref || '#/b6/1')}">เปิดอ่าน ${esc(c.refLabel)} →</a>
        </div>
      `;
      modalBg.classList.add('open');
    }

    function openPftModal() {
      hideHoverCard();
      const sel = state.pftSelected;
      const op = (k) => (sel === 'all' || sel === k) ? 1 : 0.22;
      const blur = state.quizMode ? ' av-blur' : '';
      const filtered = sel === 'all' ? D.PFT_PATTERNS : D.PFT_PATTERNS.filter(p => p.id === sel);

      modalBox.innerHTML = `
        <button type="button" class="av-close" id="avCloseBtn">✕</button>
        <div style="padding-right:36px;padding-bottom:10px;border-bottom:1px solid rgba(94,234,212,0.28);">
          <span class="av-badge">GROUPED MAP 1 · PFT SPIROMETRY &amp; FLOW–VOLUME LOOP</span>
          <h2 style="margin:6px 0 0;font-size:1.1rem;color:#fff;">แผนภาพ Flow–Volume Loop · Obstructive vs Restrictive vs Upper Airway</h2>
        </div>

        <div style="margin-top:12px;border-radius:16px;background:#070d1e;border:1px solid rgba(94,234,212,0.3);padding:10px;">
          <svg viewBox="0 0 640 205" style="width:100%;height:auto;display:block;user-select:none;">
            <g fill="none" stroke-width="2.6">
              <g style="cursor:pointer" data-pft="normal" opacity="${op('normal')}" transform="translate(8,8)">
                <rect x="0" y="0" width="144" height="186" rx="12" fill="#0f172a" stroke="#5eead4" stroke-width="${sel==='normal'?2.4:1}" stroke-opacity="0.5"/>
                <line x1="14" y1="92" x2="130" y2="92" stroke="#64748b" stroke-width="1.2"/>
                <path d="M18,92 L36,24 C60,40 94,68 124,92" stroke="#5eead4"/>
                <path d="M18,92 C34,142 108,142 124,92" stroke="#38bdf8"/>
                <text x="72" y="162" text-anchor="middle" font-size="11.5" fill="#ccfbf1" font-weight="800">Normal</text>
                <text x="72" y="177" text-anchor="middle" font-size="9.5" fill="#94a3b8">FEV1/FVC ≥75%</text>
              </g>
              <g style="cursor:pointer" data-pft="copd" opacity="${(sel==='all'||sel==='copd'||sel==='asthma')?1:0.22}" transform="translate(166,8)">
                <rect x="0" y="0" width="144" height="186" rx="12" fill="#0f172a" stroke="#fb923c" stroke-width="${(sel==='copd'||sel==='asthma')?2.4:1}" stroke-opacity="0.55"/>
                <line x1="14" y1="92" x2="130" y2="92" stroke="#64748b" stroke-width="1.2"/>
                <path d="M18,92 L34,40 C48,80 86,86 126,92" stroke="#fb923c"/>
                <path d="M18,92 C34,142 108,142 126,92" stroke="#38bdf8"/>
                <text x="72" y="162" text-anchor="middle" font-size="11.5" fill="#fed7aa" font-weight="800">Obstructive</text>
                <text x="72" y="177" text-anchor="middle" font-size="9.5" fill="#fde047">Scooped · RV↑ TLC↑</text>
              </g>
              <g style="cursor:pointer" data-pft="restrictive" opacity="${op('restrictive')}" transform="translate(324,8)">
                <rect x="0" y="0" width="144" height="186" rx="12" fill="#0f172a" stroke="#fcd34d" stroke-width="${sel==='restrictive'?2.4:1}" stroke-opacity="0.55"/>
                <line x1="14" y1="92" x2="130" y2="92" stroke="#64748b" stroke-width="1.2"/>
                <path d="M46,92 L60,44 C74,56 90,74 106,92" stroke="#fcd34d"/>
                <path d="M46,92 C54,124 98,124 106,92" stroke="#38bdf8"/>
                <text x="72" y="162" text-anchor="middle" font-size="11.5" fill="#fef08a" font-weight="800">Restrictive</text>
                <text x="72" y="177" text-anchor="middle" font-size="9.5" fill="#94a3b8">ย่อส่วน · Ratio ปกติ/↑</text>
              </g>
              <g style="cursor:pointer" data-pft="upper" opacity="${op('upper')}" transform="translate(482,8)">
                <rect x="0" y="0" width="150" height="186" rx="12" fill="#0f172a" stroke="#f472b6" stroke-width="${sel==='upper'?2.4:1}" stroke-opacity="0.55"/>
                <line x1="14" y1="92" x2="136" y2="92" stroke="#64748b" stroke-width="1.2"/>
                <path d="M18,92 L30,62 L120,62 L132,92" stroke="#f472b6"/>
                <path d="M18,92 L30,122 L120,122 L132,92" stroke="#c084fc"/>
                <text x="75" y="162" text-anchor="middle" font-size="11.5" fill="#fbcfe8" font-weight="800">Upper Airway</text>
                <text x="75" y="177" text-anchor="middle" font-size="9.2" fill="#94a3b8">Fixed / Intra / Extra</text>
              </g>
            </g>
          </svg>
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;margin-top:10px;">
          <div style="display:flex;flex-wrap:wrap;gap:5px;">
            <button type="button" class="av-pill${sel==='all'?' active':''}" data-pft="all">ทั้งหมด (5)</button>
            ${D.PFT_PATTERNS.map(p => `<button type="button" class="av-pill${sel===p.id?' active':''}" data-pft="${p.id}">${esc(p.id.toUpperCase())}</button>`).join('')}
          </div>
          <a class="av-link-btn" href="#/b6/13">อ่าน B6 กล่อง 13 →</a>
        </div>

        <div>
          ${filtered.map(p => `
            <div class="av-map-card" style="border-left:4px solid ${p.color};">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;align-items:center;">
                <strong style="color:#fff;">${esc(p.name)}</strong>
                <span class="av-badge" style="border-color:${p.color};color:#fff;">FEV1/FVC: ${esc(p.fev1fvc)} · TLC: ${esc(p.tlc)} · DLCO: ${esc(p.dlco)}</span>
              </div>
              <div style="color:#cbd5e1;margin-top:4px;"><strong>Loop:</strong> ${esc(p.loop)}</div>
              <div class="av-rev${blur}" style="color:#fef08a;margin-top:3px;">${esc(p.note)}</div>
            </div>
          `).join('')}
        </div>
      `;
      modalBg.classList.add('open');
    }

    function openVqModal() {
      hideHoverCard();
      const sel = state.westSelected;
      const sm = state.shiftMode;
      const op = (k) => (sel === 'all' || sel === k) ? 1 : 0.24;
      const blur = state.quizMode ? ' av-blur' : '';
      const filteredZones = sel === 'all' ? D.WEST_ZONES : D.WEST_ZONES.filter(z => z.id === sel);
      const shiftInfo = D.O2_SHIFTS[sm];

      modalBox.innerHTML = `
        <button type="button" class="av-close" id="avCloseBtn">✕</button>
        <div style="padding-right:36px;padding-bottom:10px;border-bottom:1px solid rgba(251,191,36,0.3);">
          <span class="av-badge amber">GROUPED MAP 2 · WEST ZONES · O₂–Hb CURVE &amp; ABG</span>
          <h2 style="margin:6px 0 0;font-size:1.1rem;color:#fff;">V/Q West Zones 1–2–3 · กราฟ O₂–Hb Dissociation &amp; ตาราง ABG 4 ภาวะ</h2>
        </div>

        <div style="margin-top:12px;border-radius:16px;background:#070d1e;border:1px solid rgba(251,191,36,0.3);padding:10px;">
          <svg viewBox="0 0 640 245" style="width:100%;height:auto;display:block;user-select:none;">
            <g transform="translate(20, 14)">
              <text x="115" y="14" text-anchor="middle" font-size="11.5" fill="#fde68a" font-weight="800">WEST ZONES (แตะเพื่อกรอง)</text>
              <g style="cursor:pointer" data-west="z1" opacity="${op('z1')}">
                <path d="M115,28 C72,28 46,62 36,92 L194,92 C184,62 158,28 115,28 Z" fill="#fde047" fill-opacity="0.28" stroke="#fde047" stroke-width="2"/>
                <text x="115" y="64" text-anchor="middle" font-size="11" fill="#fff" font-weight="800">Zone 1 (Apex)</text>
                <text x="115" y="80" text-anchor="middle" font-size="9.5" fill="#fef08a">PA &gt; Pa &gt; Pv · V/Q ↑ (TB)</text>
              </g>
              <g style="cursor:pointer" data-west="z2" opacity="${op('z2')}">
                <path d="M36,94 L24,154 L206,154 L194,94 Z" fill="#5eead4" fill-opacity="0.26" stroke="#5eead4" stroke-width="2"/>
                <text x="115" y="122" text-anchor="middle" font-size="11" fill="#fff" font-weight="800">Zone 2 (Middle)</text>
                <text x="115" y="138" text-anchor="middle" font-size="9.5" fill="#ccfbf1">Pa &gt; PA &gt; Pv · V/Q ≈ 0.8</text>
              </g>
              <g style="cursor:pointer" data-west="z3" opacity="${op('z3')}">
                <path d="M24,156 L18,214 C60,224 170,224 212,214 L206,156 Z" fill="#38bdf8" fill-opacity="0.28" stroke="#38bdf8" stroke-width="2"/>
                <text x="115" y="185" text-anchor="middle" font-size="11" fill="#fff" font-weight="800">Zone 3 (Base)</text>
                <text x="115" y="201" text-anchor="middle" font-size="9.5" fill="#bae6fd">Pa &gt; Pv &gt; PA · Q มากสุด</text>
              </g>
            </g>

            <g transform="translate(274, 14)">
              <text x="172" y="14" text-anchor="middle" font-size="11.5" fill="#99f6e4" font-weight="800">O₂–Hb DISSOCIATION CURVE (P50 ≈ 27)</text>
              <line x1="36" y1="204" x2="334" y2="204" stroke="#64748b" stroke-width="1.6"/>
              <line x1="36" y1="204" x2="36" y2="30" stroke="#64748b" stroke-width="1.6"/>
              <line x1="36" y1="117" x2="122" y2="117" stroke="#94a3b8" stroke-dasharray="3 3" stroke-width="1"/>
              <line x1="122" y1="117" x2="122" y2="204" stroke="#94a3b8" stroke-dasharray="3 3" stroke-width="1"/>
              <path d="M36,204 C74,190 92,132 122,110 C156,82 204,54 328,44" fill="none" stroke="#5eead4" stroke-width="2.8"/>
              <path d="M36,204 C90,194 116,146 150,122 C188,92 232,62 328,48" fill="none" stroke="#fb7185" stroke-width="${sm==='right'?3.6:2}" opacity="${sm==='right'?1:0.35}"/>
              <path d="M36,204 C60,174 74,120 96,98 C126,68 184,48 328,40" fill="none" stroke="#38bdf8" stroke-width="${sm==='left'?3.6:2}" opacity="${sm==='left'?1:0.35}"/>
              <path d="M36,204 C54,174 68,140 94,128 C128,116 196,112 328,110" fill="none" stroke="#c084fc" stroke-width="${sm==='co'?3.6:2.2}" stroke-dasharray="6 4" opacity="${sm==='co'?1:0.38}"/>
              <text x="26" y="120" text-anchor="end" font-size="9.5" fill="#94a3b8">50%</text>
              <text x="26" y="48" text-anchor="end" font-size="9.5" fill="#94a3b8">100%</text>
              <text x="122" y="218" text-anchor="middle" font-size="9.5" fill="#5eead4" font-weight="700">27</text>
              <text x="200" y="218" text-anchor="middle" font-size="9.5" fill="#94a3b8">60 (90%)</text>
              <text x="310" y="218" text-anchor="middle" font-size="9.5" fill="#94a3b8">100 mmHg</text>
              <text x="234" y="88" font-size="9.5" fill="#fda4af" font-weight="700">Right →</text>
              <text x="118" y="64" font-size="9.5" fill="#7dd3fc" font-weight="700">← Left</text>
              <text x="238" y="126" font-size="9.5" fill="#d8b4fe" font-weight="700">COHb</text>
            </g>
          </svg>
        </div>

        <div class="av-mini-grid">
          <button type="button" class="av-toggle-card${sm==='right'?' active':''}" data-shift="right">
            <div style="color:#fda4af;">→ Right Shift (CADET)</div>
            <div style="font-size:10px;color:#cbd5e1;">↑CO2 · ↑H⁺ · ↑Temp · ↑2,3-BPG</div>
          </button>
          <button type="button" class="av-toggle-card${sm==='left'?' active':''}" data-shift="left">
            <div style="color:#7dd3fc;">← Left Shift (จับแน่น)</div>
            <div style="font-size:10px;color:#cbd5e1;">Hypervent · Alkalosis · HbF</div>
          </button>
          <button type="button" class="av-toggle-card${sm==='co'?' active':''}" data-shift="co">
            <div style="color:#d8b4fe;">CO Poisoning (COHb)</div>
            <div style="font-size:10px;color:#cbd5e1;">Max ↓ + Left shift · SpO2 หลอก</div>
          </button>
        </div>

        <div class="av-map-card" style="border-left:4px solid ${shiftInfo.color};">
          <strong style="color:#fff;">${esc(shiftInfo.title)}</strong>
          <div style="color:#cbd5e1;margin-top:3px;">${esc(shiftInfo.factors)}</div>
          <div class="av-rev${blur}" style="color:#fef08a;margin-top:3px;">${esc(shiftInfo.exam)}</div>
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;margin-top:12px;">
          <div style="display:flex;flex-wrap:wrap;gap:5px;">
            <button type="button" class="av-pill${sel==='all'?' active':''}" data-west="all">West Zone ทั้งหมด</button>
            ${D.WEST_ZONES.map(z => `<button type="button" class="av-pill${sel===z.id?' active':''}" data-west="${z.id}">${esc(z.name.split(' ')[0] + ' ' + (z.name.split(' ')[1]||''))}</button>`).join('')}
          </div>
          <a class="av-link-btn" href="#/b6/10">อ่าน B6 กล่อง 10 →</a>
        </div>
        <div>
          ${filteredZones.map(z => `
            <div class="av-map-card" style="border-left:4px solid ${z.color};">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;">
                <strong style="color:#fff;">${esc(z.name)}</strong>
                <span class="av-badge" style="border-color:${z.color};color:#fff;">${esc(z.pressure)}</span>
              </div>
              <div style="color:#99f6e4;margin-top:2px;">${esc(z.vq)}</div>
              <div class="av-rev${blur}" style="color:#fef08a;margin-top:2px;">${esc(z.note)}</div>
            </div>
          `).join('')}
        </div>

        <div style="margin-top:14px;padding-top:10px;border-top:1px solid rgba(148,163,184,0.2);">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
            <strong style="font-size:12.5px;color:#fde68a;">ตารางแยก ABG 4 ภาวะ &amp; สูตร Compensation</strong>
            <a class="av-link-btn" href="#/b6/14">อ่าน B6 กล่อง 14 →</a>
          </div>
          <table class="av-tbl">
            <thead><tr><th>ภาวะ</th><th>Primary</th><th>สูตร Compensation</th><th>กับดักข้อสอบ</th></tr></thead>
            <tbody>
              ${D.ABG_ROWS.map(r => `<tr><td><strong>${esc(r.dis)}</strong></td><td>${esc(r.prim)}</td><td style="color:#5eead4;">${esc(r.comp)}</td><td class="av-rev${blur}" style="color:#fef08a;">${esc(r.trap)}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      `;
      modalBg.classList.add('open');
    }

    function openInfModal() {
      hideHoverCard();
      const tab = state.infTab;
      const sel = state.cancerSelected;
      const op = (k) => (sel === 'all' || sel === k) ? 1 : 0.24;
      const blur = state.quizMode ? ' av-blur' : '';
      const filteredCancer = sel === 'all' ? D.CANCER_ZONES : D.CANCER_ZONES.filter(z => z.id === sel);

      modalBox.innerHTML = `
        <button type="button" class="av-close" id="avCloseBtn">✕</button>
        <div style="padding-right:36px;padding-bottom:10px;border-bottom:1px solid rgba(248,113,113,0.3);">
          <span class="av-badge rose">GROUPED MAP 3 · LUNG CANCER · PNEUMONIA/HIV &amp; TB RIPE</span>
          <h2 style="margin:6px 0 0;font-size:1.1rem;color:#fff;">แผนภาพตำแหน่งมะเร็งปอด · Clue จับคู่เชื้อ CAP/HIV &amp; ยา TB (2HRZE/4HR)</h2>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:12px;">
          <button type="button" class="av-pill${tab==='cancer'?' active':''}" data-inftab="cancer">1. แผนภาพ Lung Cancer &amp; Paraneoplastic</button>
          <button type="button" class="av-pill${tab==='bugs'?' active':''}" data-inftab="bugs">2. Clue → เชื้อ Pneumonia &amp; HIV</button>
          <button type="button" class="av-pill${tab==='tb'?' active':''}" data-inftab="tb">3. ยา TB (2HRZE/4HR) &amp; ผลข้างเคียง</button>
        </div>

        ${tab === 'cancer' ? `
          <div style="margin-top:10px;border-radius:16px;background:#070d1e;border:1px solid rgba(248,113,113,0.3);padding:10px;">
            <svg viewBox="0 0 640 225" style="width:100%;height:auto;display:block;user-select:none;">
              <path d="M294,28 C236,28 176,82 162,150 C152,196 176,214 224,214 C268,214 294,198 298,176 Z" fill="#1e293b" stroke="#5eead4" stroke-width="2"/>
              <path d="M346,28 C404,28 464,82 478,150 C488,196 464,214 416,214 C372,214 346,198 342,176 Z" fill="#1e293b" stroke="#fda4af" stroke-width="2"/>
              <path d="M320,10 V90 M320,90 L282,130 M320,90 L358,130" stroke="#94a3b8" stroke-width="10" fill="none" stroke-linecap="round"/>
              <g style="cursor:pointer" data-cancer="sclc" opacity="${op('sclc')}">
                <circle cx="274" cy="134" r="18" fill="#ef4444" fill-opacity="0.72" stroke="#fca5a5" stroke-width="2"/>
                <text x="18" y="128" font-size="11.5" fill="#fca5a5" font-weight="800">Small Cell (Central)</text>
                <text x="18" y="144" font-size="10" fill="#cbd5e1">ACTH · ADH · LEMS ("ตัว A")</text>
                <line x1="154" y1="134" x2="254" y2="134" stroke="#fca5a5" stroke-width="1.6"/>
              </g>
              <g style="cursor:pointer" data-cancer="scc" opacity="${op('scc')}">
                <circle cx="364" cy="134" r="17" fill="#fb923c" fill-opacity="0.72" stroke="#fed7aa" stroke-width="2"/>
                <text x="488" y="114" font-size="11.5" fill="#fed7aa" font-weight="800">Squamous (Central)</text>
                <text x="488" y="130" font-size="10" fill="#cbd5e1">PTHrP Ca↑ · Cavity ("ตัว C")</text>
                <line x1="382" y1="130" x2="482" y2="118" stroke="#fed7aa" stroke-width="1.6"/>
              </g>
              <g style="cursor:pointer" data-cancer="adeno" opacity="${op('adeno')}">
                <circle cx="456" cy="176" r="15" fill="#38bdf8" fill-opacity="0.72" stroke="#bae6fd" stroke-width="2"/>
                <text x="488" y="176" font-size="11.5" fill="#7dd3fc" font-weight="800">Adeno (Peripheral)</text>
                <text x="488" y="192" font-size="10" fill="#cbd5e1">หญิงไม่สูบ · EGFR · Clubbing</text>
                <line x1="472" y1="176" x2="484" y2="176" stroke="#7dd3fc" stroke-width="1.6"/>
              </g>
              <g style="cursor:pointer" data-cancer="pancoast" opacity="${op('pancoast')}">
                <circle cx="272" cy="46" r="14" fill="#a78bfa" fill-opacity="0.75" stroke="#ddd6fe" stroke-width="2"/>
                <text x="18" y="42" font-size="11.5" fill="#ddd6fe" font-weight="800">Pancoast (Apex)</text>
                <text x="18" y="58" font-size="10" fill="#cbd5e1">Horner · แหบ RLN · Ulnar · SVC</text>
                <line x1="146" y1="46" x2="256" y2="46" stroke="#ddd6fe" stroke-width="1.6"/>
              </g>
            </svg>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;margin-top:8px;">
            <div style="display:flex;flex-wrap:wrap;gap:5px;">
              <button type="button" class="av-pill${sel==='all'?' active':''}" data-cancer="all">ทั้งหมด (4)</button>
              ${D.CANCER_ZONES.map(z => `<button type="button" class="av-pill${sel===z.id?' active':''}" data-cancer="${z.id}">${esc(z.name.split(' ')[0])}</button>`).join('')}
            </div>
            <a class="av-link-btn" href="#/b6/22">อ่าน B6 กล่อง 22 →</a>
          </div>
          <div>
            ${filteredCancer.map(z => `
              <div class="av-map-card" style="border-left:4px solid ${z.color};">
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;">
                  <strong style="color:#fff;">${esc(z.name)}</strong>
                  <span class="av-badge" style="border-color:${z.color};color:#fff;">${esc(z.loc)}</span>
                </div>
                <div style="color:#cbd5e1;margin-top:3px;"><strong>Patho:</strong> ${esc(z.histo)}</div>
                <div class="av-rev${blur}" style="color:#fef08a;margin-top:2px;"><strong>Paraneoplastic:</strong> ${esc(z.para)}</div>
                <div style="color:#99f6e4;margin-top:2px;"><strong>Rx/จุดสอบ:</strong> ${esc(z.rx)}</div>
              </div>
            `).join('')}
          </div>
        ` : tab === 'bugs' ? `
          <div style="margin-top:10px;">
            <div style="display:flex;justify-content:flex-end;margin-bottom:4px;">
              <a class="av-link-btn" href="#/b6/33">อ่านตาราง Clue → เชื้อ (B6 กล่อง 33) →</a>
            </div>
            ${D.BUG_CLUES.map(b => `
              <div class="av-map-card" style="border-left:4px solid ${b.color};">
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;">
                  <strong style="color:#fff;">${esc(b.clue)}</strong>
                  <span class="av-badge" style="border-color:${b.color};color:#fff;">${esc(b.bug)}</span>
                </div>
                <div class="av-rev${blur}" style="color:#fef08a;margin-top:3px;"><strong>ยา / จุดสอบ:</strong> ${esc(b.rx)}</div>
              </div>
            `).join('')}
          </div>
        ` : `
          <div style="margin-top:10px;">
            <div class="av-map-card gold" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
              <div><strong style="color:#fde68a;">สูตรมาตรฐาน 2HRZE / 4HR</strong> — <strong>H</strong>–ประสาท (B6) · <strong>R</strong>–สีส้ม (CYP) · <strong>Z</strong>–Gout · <strong>E</strong>–Eye (ไม่พิษตับ!)</div>
              <a class="av-link-btn" href="#/b6/31">อ่าน B6 กล่อง 31 →</a>
            </div>
            ${D.TB_DRUGS.map(d => `
              <div class="av-map-card" style="border-left:4px solid ${d.color};">
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;">
                  <strong style="color:#fff;">${esc(d.code)} — ${esc(d.name)}</strong>
                  <span style="font-size:11px;color:#99f6e4;">${esc(d.mech)}</span>
                </div>
                <div class="av-rev${blur}" style="color:#fef08a;margin-top:3px;"><strong>ผลข้างเคียง / จุดสอบ:</strong> ${esc(d.se)}</div>
              </div>
            `).join('')}
          </div>
        `}
      `;
      modalBg.classList.add('open');
    }

    function applyViewAndLayers() {
      const isExt = state.view === 'exterior';
      container.querySelectorAll('.av-ext').forEach(n => { n.style.display = isExt ? '' : 'none'; });
      container.querySelectorAll('.av-int').forEach(n => { n.style.display = isExt ? 'none' : ''; });
      el('#avViewTag').textContent = isExt ? 'EXTERIOR · มุมภายนอก (Lungs & Pleura)' : 'INTERIOR · ผ่ากลางหลอดลม-ถุงลม';

      el('#avLayerLobe').classList.toggle('hidden-layer', !state.layers.lobe);
      el('#avLayerAirway').classList.toggle('hidden-layer', !state.layers.airway);
      el('#avLayerPhysio').classList.toggle('hidden-layer', !state.layers.physio);
      el('#avLayerVesselBack').classList.toggle('hidden-layer', !state.layers.vessel);

      container.querySelectorAll('[data-view]').forEach(b => {
        b.classList.toggle('is-on-teal', b.dataset.view === state.view);
      });
      const layerColors = { lobe: 'is-on-teal', airway: 'is-on-rose', physio: 'is-on-amber', vessel: 'is-on-red' };
      container.querySelectorAll('[data-layer]').forEach(b => {
        const k = b.dataset.layer;
        b.classList.toggle(layerColors[k], !!state.layers[k]);
      });

      renderAtlas();
      renderBodyPins();
    }

    function setHover(id) {
      if (state.hoveredId === id) return;
      state.hoveredId = id;
      const c = D.CARDS.find(x => x.id === id);
      el('#avHoverLbl').textContent = c ? `${c.short} — ${c.sub}` : 'เลื่อนเมาส์แตะไอคอนบนปอด Ida เพื่ออ่านทันที';
      container.querySelectorAll('.av-chip').forEach(ch => {
        ch.classList.toggle('is-hovered', ch.dataset.card === id);
      });
      renderBodyPins();
      if (c) showHoverCard(c);
      else hideHoverCard();
    }

    container.addEventListener('click', (e) => {
      const viewBtn = e.target.closest('[data-view]');
      if (viewBtn) { state.view = viewBtn.dataset.view; applyViewAndLayers(); return; }

      const layerBtn = e.target.closest('[data-layer]');
      if (layerBtn) { const k = layerBtn.dataset.layer; state.layers[k] = !state.layers[k]; applyViewAndLayers(); return; }

      if (e.target.closest('#avQuizBtn')) {
        state.quizMode = !state.quizMode;
        const qb = el('#avQuizBtn');
        qb.textContent = state.quizMode ? 'ซ่อนเฉลย: เปิด' : 'ซ่อนเฉลย: ปิด';
        qb.classList.toggle('is-on-amber', state.quizMode);
        return;
      }

      const filt = e.target.closest('[data-filter]');
      if (filt) { state.filter = filt.dataset.filter; renderFilters(); renderWings(); renderBodyPins(); return; }

      if (e.target.closest('#avPftMapBtn')) { state.pftSelected = 'all'; openPftModal(); return; }
      if (e.target.closest('#avVqMapBtn')) { state.westSelected = 'all'; openVqModal(); return; }
      if (e.target.closest('#avInfMapBtn')) { state.cancerSelected = 'all'; openInfModal(); return; }

      const cardEl = e.target.closest('[data-card]');
      if (cardEl) { openCardModal(cardEl.dataset.card); return; }

      const jumpEl = e.target.closest('[data-jump]');
      if (jumpEl) { openCardModal(jumpEl.dataset.jump); return; }

      const pftEl = e.target.closest('[data-pft]');
      if (pftEl) { state.pftSelected = pftEl.dataset.pft; openPftModal(); return; }

      const westEl = e.target.closest('[data-west]');
      if (westEl) { state.westSelected = westEl.dataset.west; openVqModal(); return; }

      const shiftEl = e.target.closest('[data-shift]');
      if (shiftEl) { state.shiftMode = shiftEl.dataset.shift; openVqModal(); return; }

      const infTabEl = e.target.closest('[data-inftab]');
      if (infTabEl) { state.infTab = infTabEl.dataset.inftab; openInfModal(); return; }

      const cancerEl = e.target.closest('[data-cancer]');
      if (cancerEl) { state.cancerSelected = cancerEl.dataset.cancer; openInfModal(); return; }

      const rev = e.target.closest('.av-blur');
      if (rev) { rev.classList.toggle('revealed'); return; }

      if (e.target.closest('#avCloseBtn') || e.target === modalBg) {
        modalBg.classList.remove('open');
      }
    });

    container.addEventListener('mouseover', (e) => {
      const cardEl = e.target.closest('[data-card]');
      if (cardEl) setHover(cardEl.dataset.card);
    });
    container.addEventListener('mouseout', (e) => {
      const cardEl = e.target.closest('[data-card]');
      if (cardEl && !cardEl.contains(e.relatedTarget)) {
        const nextCard = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest('[data-card]') : null;
        if (!nextCard) setHover(null);
      }
    });

    const onKey = (e) => {
      if (e.key === 'Escape' && modalBg.classList.contains('open')) {
        modalBg.classList.remove('open');
      }
    };
    document.addEventListener('keydown', onKey);

    renderFilters();
    renderWings();
    applyViewAndLayers();
  }

  window.ALVEOLE_VIEW = { renderAlveolePage };
})();
