/* The Bone — Interactive Minimalist Ida Skeletal Map & Visual Mnemonic Pop-up View */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function renderTheBonePage(container, ctx) {
    const D = window.THE_BONE_DATA;
    if (!D) {
      container.innerHTML = '<p class="empty">กำลังโหลดข้อมูล The Bone…</p>';
      return;
    }

    const state = {
      view: 'anterior',
      layers: { bone: true, muscle: true, nerve: true, vessel: true },
      filter: 'all', // all | exam | upper | lower | mvb
      quizMode: false,
      hoveredId: null,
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

    const iconSvg = (key, size) => `<svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">${D.ICON_INNER[key] || D.ICON_INNER.wristdrop}</svg>`;

    container.innerHTML = `
      <div class="tb-wrap">
        <div class="tb-shell">
          <div class="tb-topbar">
            <div class="tb-brand">
              <div class="tb-emblem">
                <svg viewBox="0 0 36 36" width="28" height="28" aria-hidden="true">
                  <polygon points="18,2 25,13 11,13" fill="#5eead4"/>
                  <polygon points="18,2 25,13 18,13" fill="#2dd4bf"/>
                  <circle cx="18" cy="18.5" r="5.2" fill="#ffffff"/>
                  <circle cx="16.2" cy="18.5" r="0.95" fill="#0f172a"/>
                  <circle cx="19.8" cy="18.5" r="0.95" fill="#0f172a"/>
                  <polygon points="18,24 10,34 26,34" fill="#5eead4" opacity="0.85"/>
                </svg>
              </div>
              <div>
                <div class="tb-title-row">
                  <h1 class="tb-title">THE BONE</h1>
                  <span class="tb-badge">ครบตาราง 10.3 (31 เส้น) + กล้าม/หลอดเลือด/กระดูก + Long Bone Tumor Map</span>
                </div>
                <p class="tb-sub">คลิกไอคอนภาพจำบนตัว Ida หรือแถบด้านข้าง เพื่อเปิด Pop-up การ์ดคนไข้และจุดออกข้อสอบ B5 / KT-MSK</p>
              </div>
            </div>

            <div class="tb-controls">
              <div class="tb-seg">
                <button type="button" class="tb-btn is-on-teal" data-view="anterior">หันหน้า</button>
                <button type="button" class="tb-btn" data-view="posterior">หันหลัง</button>
              </div>
              <button type="button" class="tb-btn is-on-teal" data-layer="bone">1.กระดูก</button>
              <button type="button" class="tb-btn is-on-rose" data-layer="muscle">2.กล้ามเนื้อ</button>
              <button type="button" class="tb-btn is-on-amber" data-layer="nerve">3.ประสาท</button>
              <button type="button" class="tb-btn is-on-red" data-layer="vessel">4.เส้นเลือด</button>
              <button type="button" class="tb-btn" id="tbQuizBtn">ซ่อนเฉลย: ปิด</button>
            </div>
          </div>

          <div class="tb-filters">
            <div class="tb-filter-pills" id="tbFilterBar"></div>
            <div style="font-size:11px;color:#94a3b8;">กรอบสีทอง = ออกข้อสอบ MDCU / อาจารย์เน้น</div>
          </div>

          <div class="tb-grid">
            <!-- Left Wing -->
            <div>
              <div class="tb-wing-head left"><span>คอ · ไหล่ · แขน · มือ</span><span id="tbLeftCount"></span></div>
              <div class="tb-wing-grid" id="tbLeftWing"></div>
            </div>

            <!-- Center Ida Skeleton -->
            <div class="tb-stage">
              <div class="tb-stage-top">
                <span class="tb-view-tag" id="tbViewTag">ANTERIOR · หันหน้า</span>
                <span class="tb-hover-lbl" id="tbHoverLbl">คลิกไอคอนโรคบนตัว Ida เพื่อเปิด Pop-up</span>
              </div>

              <svg class="tb-svg" viewBox="0 0 460 650" id="tbIdaSvg">
                <defs>
                  <filter id="tbIdaGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="3.2" result="blur"/>
                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                  </filter>
                  <filter id="tbSoftAura" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="12" result="blur"/>
                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                  </filter>
                  <filter id="tbNerveGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="2" result="blur"/>
                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                  </filter>
                  <linearGradient id="tbHatL" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#99f6e4"/><stop offset="100%" stop-color="#2dd4bf"/>
                  </linearGradient>
                  <linearGradient id="tbHatR" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#2dd4bf"/><stop offset="100%" stop-color="#0d9488"/>
                  </linearGradient>
                  <linearGradient id="tbDressL" x1="0" y1="0" x2="0.8" y2="1">
                    <stop offset="0%" stop-color="#99f6e4" stop-opacity="0.72"/>
                    <stop offset="100%" stop-color="#5eead4" stop-opacity="0.46"/>
                  </linearGradient>
                  <linearGradient id="tbDressR" x1="1" y1="0" x2="0.2" y2="1">
                    <stop offset="0%" stop-color="#5eead4" stop-opacity="0.62"/>
                    <stop offset="100%" stop-color="#2dd4bf" stop-opacity="0.36"/>
                  </linearGradient>
                  <linearGradient id="tbDiamondWin" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#0f293a" stop-opacity="0.78"/>
                    <stop offset="100%" stop-color="#0a1628" stop-opacity="0.86"/>
                  </linearGradient>
                </defs>

                <!-- Stars -->
                <g aria-hidden="true">
                  <path class="tb-star" d="M62,72 l2.2,5.5 5.5,2.2 -5.5,2.2 -2.2,5.5 -2.2,-5.5 -5.5,-2.2 5.5,-2.2 Z" fill="#fde047"/>
                  <path class="tb-star" d="M396,94 l2,5 5,2 -5,2 -2,5 -2,-5 -5,-2 5,-2 Z" fill="#5eead4" style="animation-delay:1.1s"/>
                  <path class="tb-star" d="M48,315 l1.8,4.2 4.2,1.8 -4.2,1.8 -1.8,4.2 -1.8,-4.2 -4.2,-1.8 4.2,-1.8 Z" fill="#f472b6" style="animation-delay:2.0s"/>
                  <path class="tb-star" d="M412,350 l1.8,4.2 4.2,1.8 -4.2,1.8 -1.8,4.2 -1.8,-4.2 -4.2,-1.8 4.2,-1.8 Z" fill="#a78bfa" style="animation-delay:0.8s"/>
                </g>

                <!-- Isometric Diamond Pedestal -->
                <g transform="translate(0, 6)">
                  <ellipse cx="230" cy="614" rx="92" ry="10" fill="#020617" opacity="0.5"/>
                  <polygon points="230,574 302,598 230,622 158,598" fill="#5eead4" opacity="0.9"/>
                  <polygon points="230,581 286,598 230,615 174,598" fill="#17254a"/>
                  <polygon points="158,598 230,622 230,627 158,603" fill="#2dd4bf" opacity="0.85"/>
                  <polygon points="302,598 230,622 230,627 302,603" fill="#0f766e" opacity="0.85"/>
                </g>

                <!-- Ida Aura + Geometric Dress + Diamond X-Ray Window -->
                <ellipse cx="230" cy="270" rx="86" ry="200" fill="#5eead4" opacity="0.11" filter="url(#tbSoftAura)"/>
                <polygon points="230,118 148,448 230,448" fill="url(#tbDressL)"/>
                <polygon points="230,118 312,448 230,448" fill="url(#tbDressR)"/>
                <polygon points="230,142 158,284 230,418 302,284" fill="url(#tbDiamondWin)" stroke="#5eead4" stroke-width="1.6" stroke-opacity="0.72"/>

                <!-- Pure Ida Head (2 solid round dark eyes, NO highlights, NO nose/mouth) + Cone Hat -->
                <g filter="url(#tbIdaGlow)">
                  <circle cx="230" cy="91" r="27" fill="#ffffff"/>
                  <g class="tb-ant">
                    <circle cx="220" cy="91" r="3.4" fill="#0f172a"/>
                    <circle cx="240" cy="91" r="3.4" fill="#0f172a"/>
                  </g>
                  <polygon points="230,10 197,66 230,66" fill="url(#tbHatL)"/>
                  <polygon points="230,10 263,66 230,66" fill="url(#tbHatR)"/>
                </g>

                <!-- LAYER 1: MINIMALIST GEOMETRIC IDA SKELETON -->
                <g id="tbLayerBone" class="tb-layer" filter="url(#tbIdaGlow)">
                  <line x1="230" y1="120" x2="230" y2="294" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round"/>
                  <g fill="#ffffff">
                    <circle cx="230" cy="128" r="2.6"/><circle cx="230" cy="138" r="2.6"/>
                    <circle cx="230" cy="240" r="3.2"/><circle cx="230" cy="254" r="3.2"/>
                    <circle cx="230" cy="268" r="3.4"/><circle cx="230" cy="282" r="3.4"/>
                  </g>
                  <g class="tb-ant" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round">
                    <path d="M170,154 Q230,136 290,154"/>
                  </g>
                  <g class="tb-post" style="display:none" fill="#ffffff" fill-opacity="0.32" stroke="#ffffff" stroke-width="2" stroke-linejoin="round">
                    <polygon points="178,156 214,160 202,202"/>
                    <polygon points="282,156 246,160 258,202"/>
                  </g>
                  <g fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity="0.92">
                    <path d="M196,164 Q230,158 264,164"/><path d="M189,176 Q230,170 271,176"/>
                    <path d="M187,188 Q230,183 273,188"/><path d="M190,200 Q230,196 270,200"/>
                    <path d="M197,212 Q230,209 263,212"/><path d="M206,224 Q230,221 254,224" opacity="0.8"/>
                  </g>
                  <g fill="#f9a8d4" fill-opacity="0.16" stroke="#fbcfe8" stroke-width="3.2" stroke-linejoin="round">
                    <path d="M230,294 C210,284 188,296 194,318 C199,334 218,338 230,326 C242,338 261,334 266,318 C272,296 250,284 230,294 Z"/>
                  </g>
                  <g stroke="#ffffff" stroke-linecap="round">
                    <circle cx="166" cy="158" r="5" fill="#ffffff"/>
                    <line x1="164" y1="164" x2="146" y2="246" stroke-width="4.4"/>
                    <circle cx="145" cy="250" r="4" fill="#ffffff"/>
                    <line x1="142" y1="255" x2="128" y2="328" stroke-width="2.6"/>
                    <line x1="148" y1="255" x2="135" y2="329" stroke-width="2.4" opacity="0.8"/>
                    <circle cx="131" cy="334" r="4" fill="#ffffff"/>
                    <circle cx="294" cy="158" r="5" fill="#ffffff"/>
                    <line x1="296" y1="164" x2="314" y2="246" stroke-width="4.4"/>
                    <circle cx="315" cy="250" r="4" fill="#ffffff"/>
                    <line x1="318" y1="255" x2="332" y2="328" stroke-width="2.6"/>
                    <line x1="312" y1="255" x2="325" y2="329" stroke-width="2.4" opacity="0.8"/>
                    <circle cx="329" cy="334" r="4" fill="#ffffff"/>
                  </g>
                  <g stroke="#ffffff" stroke-linecap="round">
                    <circle cx="202" cy="332" r="5" fill="#ffffff"/>
                    <line x1="201" y1="338" x2="202" y2="452" stroke-width="5"/>
                    <circle cx="202" cy="456" r="4.6" fill="#ffffff"/>
                    <line x1="204" y1="462" x2="204" y2="572" stroke-width="4.2"/>
                    <line x1="196" y1="465" x2="198" y2="570" stroke-width="2.2" opacity="0.78"/>
                    <circle cx="202" cy="577" r="4.5" fill="#ffffff"/>
                    <circle cx="258" cy="332" r="5" fill="#ffffff"/>
                    <line x1="259" y1="338" x2="258" y2="452" stroke-width="5"/>
                    <circle cx="258" cy="456" r="4.6" fill="#ffffff"/>
                    <line x1="256" y1="462" x2="256" y2="572" stroke-width="4.2"/>
                    <line x1="264" y1="465" x2="262" y2="570" stroke-width="2.2" opacity="0.78"/>
                    <circle cx="258" cy="577" r="4.5" fill="#ffffff"/>
                  </g>
                </g>

                <!-- LAYER 2: COMPLETE IMPORTANT MUSCLES (Anterior + Posterior) -->
                <g id="tbLayerMuscle" class="tb-layer" opacity="0.6">
                  <g class="tb-ant">
                    <!-- SCM -->
                    <path d="M214,114 L225,146 M246,114 L235,146" stroke="#fb7185" stroke-width="4.5" stroke-linecap="round"/>
                    <!-- Pectoralis Major -->
                    <path d="M226,158 C206,156 186,164 176,178 C192,190 212,192 226,184 Z" fill="#f43f5e" opacity="0.32"/>
                    <path d="M234,158 C254,156 274,164 284,178 C268,190 248,192 234,184 Z" fill="#f43f5e" opacity="0.32"/>
                    <!-- Deltoid -->
                    <path d="M174,148 Q152,160 157,186 Q168,178 174,162 Z" fill="#f43f5e" opacity="0.58"/>
                    <path d="M286,148 Q308,160 303,186 Q292,178 286,162 Z" fill="#f43f5e" opacity="0.58"/>
                    <!-- Biceps & Forearm Flexors -->
                    <ellipse cx="154" cy="206" rx="7.5" ry="26" transform="rotate(11 154 206)" fill="#fb7185" opacity="0.45"/>
                    <ellipse cx="306" cy="206" rx="7.5" ry="26" transform="rotate(-11 306 206)" fill="#fb7185" opacity="0.45"/>
                    <ellipse cx="138" cy="288" rx="6.5" ry="26" transform="rotate(11 138 288)" fill="#fb7185" opacity="0.38"/>
                    <ellipse cx="322" cy="288" rx="6.5" ry="26" transform="rotate(-11 322 288)" fill="#fb7185" opacity="0.38"/>
                    <!-- Iliopsoas / Sartorius / Adductors / Quadriceps -->
                    <path d="M214,296 L202,340 M246,296 L258,340" stroke="#fda4af" stroke-width="4" opacity="0.5"/>
                    <ellipse cx="196" cy="400" rx="13" ry="42" transform="rotate(-5 196 400)" fill="#f43f5e" opacity="0.42"/>
                    <ellipse cx="264" cy="400" rx="13" ry="42" transform="rotate(5 264 400)" fill="#f43f5e" opacity="0.42"/>
                    <path d="M222,342 L208,412 M238,342 L252,412" stroke="#fb7185" stroke-width="6" stroke-linecap="round" opacity="0.38"/>
                    <!-- Anterior & Lateral Leg Compartments -->
                    <ellipse cx="199" cy="516" rx="7.5" ry="34" fill="#fb7185" opacity="0.46"/>
                    <ellipse cx="261" cy="516" rx="7.5" ry="34" fill="#fb7185" opacity="0.46"/>
                  </g>
                  <g class="tb-post" style="display:none">
                    <!-- Trapezius (CN XI) -->
                    <polygon points="230,118 176,154 230,218 284,154" fill="#f43f5e" opacity="0.28"/>
                    <!-- Rotator cuff (Supraspinatus & Infraspinatus) + Serratus ant. -->
                    <ellipse cx="194" cy="164" rx="15" ry="6" fill="#fb7185" opacity="0.68"/>
                    <ellipse cx="194" cy="184" rx="14" ry="11" fill="#f43f5e" opacity="0.55"/>
                    <ellipse cx="266" cy="164" rx="15" ry="6" fill="#fb7185" opacity="0.68"/>
                    <ellipse cx="266" cy="184" rx="14" ry="11" fill="#f43f5e" opacity="0.55"/>
                    <!-- Triceps & Forearm Extensors -->
                    <ellipse cx="154" cy="206" rx="7.5" ry="25" transform="rotate(11 154 206)" fill="#fb7185" opacity="0.44"/>
                    <ellipse cx="306" cy="206" rx="7.5" ry="25" transform="rotate(-11 306 206)" fill="#fb7185" opacity="0.44"/>
                    <ellipse cx="138" cy="288" rx="6.5" ry="25" transform="rotate(11 138 288)" fill="#fb7185" opacity="0.38"/>
                    <ellipse cx="322" cy="288" rx="6.5" ry="25" transform="rotate(-11 322 288)" fill="#fb7185" opacity="0.38"/>
                    <!-- Gluteus medius/maximus & Piriformis -->
                    <ellipse cx="200" cy="316" rx="20" ry="18" fill="#f43f5e" opacity="0.52"/>
                    <ellipse cx="260" cy="316" rx="20" ry="18" fill="#f43f5e" opacity="0.52"/>
                    <!-- Hamstrings & Gastrocnemius/Soleus -->
                    <ellipse cx="196" cy="400" rx="12" ry="40" transform="rotate(-5 196 400)" fill="#fb7185" opacity="0.44"/>
                    <ellipse cx="264" cy="400" rx="12" ry="40" transform="rotate(5 264 400)" fill="#fb7185" opacity="0.44"/>
                    <ellipse cx="201" cy="512" rx="10" ry="34" fill="#f43f5e" opacity="0.5"/>
                    <ellipse cx="259" cy="512" rx="10" ry="34" fill="#f43f5e" opacity="0.5"/>
                  </g>
                </g>

                <!-- LAYER 3: COMPLETE IMPORTANT NERVES -->
                <g id="tbLayerNerve" class="tb-layer" filter="url(#tbNerveGlow)" fill="none" stroke="#fcd34d" stroke-linecap="round">
                  <!-- Brachial plexus + Upper limb (Radial, Median, Ulnar, Musculocut, Axillary) -->
                  <path d="M224,132 C206,138 188,148 172,160 M236,132 C254,138 272,148 288,160" stroke-width="2.4"/>
                  <path d="M170,164 C160,202 150,232 145,252 L131,334 M290,164 C300,202 310,232 315,252 L329,334" stroke-width="2"/>
                  <path d="M167,168 C154,200 154,230 150,252 L139,334 M293,168 C306,200 306,230 310,252 L321,334" stroke-width="1.6" stroke-dasharray="3 2"/>
                  <!-- Lumbar/Sacral Roots -->
                  <path d="M222,270 L204,296 M238,270 L256,296 M222,286 L208,312 M238,286 L252,312" stroke-width="2.2"/>
                  <g class="tb-ant">
                    <!-- Iliohypo / Ilioinguinal / Genitofemoral / LFCN / Femoral / Obturator -->
                    <path d="M214,296 L190,336 M246,296 L270,336" stroke-width="1.7" stroke-dasharray="2 2"/>
                    <path d="M208,312 L198,412 M252,312 L262,412" stroke-width="2.2"/>
                    <path d="M220,322 L212,380 M240,322 L248,380" stroke-width="1.8"/>
                    <!-- Common / Deep / Superficial Peroneal -->
                    <path d="M192,464 C190,472 195,482 201,568 M268,464 C270,472 265,482 259,568" stroke-width="2.2" stroke="#fde047"/>
                  </g>
                  <g class="tb-post" style="display:none">
                    <!-- CN XI + Long thoracic + Suprascapular -->
                    <path d="M224,124 L204,148 L192,208 M236,124 L256,148 L268,208" stroke-width="1.8" stroke="#fef08a"/>
                    <!-- Superior/Inferior gluteal + Sciatic -> Tibial + Common Peroneal -->
                    <path d="M214,312 C204,332 198,376 200,450 L203,565 M246,312 C256,332 262,376 260,450 L257,565" stroke-width="2.8" stroke="#fde047"/>
                    <path d="M200,450 L192,472 M260,450 L268,472" stroke-width="2"/>
                  </g>
                </g>

                <!-- LAYER 4: COMPLETE IMPORTANT BLOOD VESSELS (Arteries + Key Veins) -->
                <g id="tbLayerVessel" class="tb-layer" fill="none" stroke-linecap="round">
                  <!-- Aorta & Subclavian -> Axillary -> Brachial -> Radial/Ulnar -->
                  <path d="M230,156 L230,275" stroke="#ef4444" stroke-width="3.6" opacity="0.85"/>
                  <path d="M230,156 C204,148 182,152 168,164 L148,250 L132,330 M230,156 C256,148 278,152 292,164 L312,250 L328,330" stroke="#f87171" stroke-width="2.3"/>
                  <!-- PCHA & Profunda brachii -->
                  <path d="M168,164 C161,164 159,170 165,174 M292,164 C299,164 301,170 295,174" stroke="#fca5a5" stroke-width="2"/>
                  <!-- Iliac -> Femoral -> MFCA -> Popliteal -> Ant/Post Tibial -->
                  <path d="M230,275 L204,322 L199,456 L202,566 M230,275 L256,322 L261,456 L258,566" stroke="#ef4444" stroke-width="2.5"/>
                  <!-- MFCA around Femoral Neck (AVN!) -->
                  <path d="M205,332 Q196,328 193,340 M255,332 Q264,328 267,340" stroke="#fca5a5" stroke-width="2.3"/>
                  <!-- Key Veins: Median cubital v. & Great saphenous v. -->
                  <path d="M235,162 L235,275 L260,322 L265,456 L263,566" stroke="#38bdf8" stroke-width="1.5" opacity="0.55"/>
                </g>

                <!-- ON-BODY DISEASE ICON BADGES -->
                <g id="tbBodyPins"></g>
              </svg>

              <!-- Complete 4-Layer Atlas Reference Strip -->
              <div class="tb-atlas-strip" id="tbAtlasStrip"></div>

              <!-- Grouped Bone Tumors Banner -->
              <button type="button" class="tb-tumor-banner" id="tbTumorBtn">
                <div style="display:flex;align-items:center;gap:10px;">
                  <div class="tb-chip-ic" style="border-color:rgba(244,114,182,0.5);">${iconSvg('tumor', 32)}</div>
                  <div>
                    <div style="font-size:12px;font-weight:700;color:#fbcfe8;">กลุ่มเนื้องอกกระดูก (Long Bone Tumor Map · 8 โรค)</div>
                    <div style="font-size:11px;color:#cbd5e1;">เปิดแผนภาพ Long Bone ชี้จุด Epiphysis / Metaphysis / Diaphysis</div>
                  </div>
                </div>
                <span style="font-size:12px;font-weight:700;color:#f9a8d4;white-space:nowrap;">เปิดแผนภาพ →</span>
              </button>
            </div>

            <!-- Right Wing -->
            <div>
              <div class="tb-wing-head right"><span>ท้อง · เชิงกราน · ขา · รากประสาท</span><span id="tbRightCount"></span></div>
              <div class="tb-wing-grid" id="tbRightWing"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="tb-modal-bg" id="tbModalBg">
        <div class="tb-modal" id="tbModalBox"></div>
      </div>
      <div class="tb-hover-card" id="tbHoverCard" aria-hidden="true"></div>
    `;

    const el = (sel) => container.querySelector(sel);
    const modalBg = el('#tbModalBg');
    const modalBox = el('#tbModalBox');
    let hoverCard = document.getElementById('tbHoverCardGlobal');
    if (!hoverCard) {
      hoverCard = document.createElement('div');
      hoverCard.id = 'tbHoverCardGlobal';
      hoverCard.className = 'tb-hover-card';
      hoverCard.setAttribute('aria-hidden', 'true');
      document.body.appendChild(hoverCard);
    }
    const localHc = el('#tbHoverCard');
    if (localHc) localHc.remove();

    function getFiltered() {
      return D.CARDS.filter(c => {
        if (state.filter === 'exam') return !!c.exam;
        if (state.filter === 'upper') return c.group === 'upper';
        if (state.filter === 'lower') return c.group === 'lower';
        if (state.filter === 'mvb') return c.group === 'mvb';
        return true;
      });
    }

    function renderFilters() {
      const filters = [
        { k: 'all', l: `ทั้งหมด (${D.CARDS.length})` },
        { k: 'exam', l: `ออกข้อสอบ / เน้น (${D.CARDS.filter(c => c.exam).length})` },
        { k: 'upper', l: '○ ประสาทแขน-คอ (16)' },
        { k: 'lower', l: '□ ประสาทขา-ท้อง (15)' },
        { k: 'mvb', l: '★ กระดูก/กล้าม/หลอดเลือด (8)' }
      ];
      el('#tbFilterBar').innerHTML = filters.map(f =>
        `<button type="button" class="tb-pill${state.filter === f.k ? ' active' : ''}" data-filter="${f.k}">${esc(f.l)}</button>`
      ).join('');
    }

    function renderAtlas() {
      const a = D.ATLAS[state.view];
      const boxes = [];
      if (state.layers.bone) boxes.push(`<div class="tb-atlas-box bone"><strong>1. กระดูกสำคัญ (${state.view === 'anterior' ? 'หน้า' : 'หลัง'})</strong>${esc(a.bone)}</div>`);
      if (state.layers.muscle) boxes.push(`<div class="tb-atlas-box muscle"><strong>2. กล้ามเนื้อสำคัญ</strong>${esc(a.muscle)}</div>`);
      if (state.layers.nerve) boxes.push(`<div class="tb-atlas-box nerve"><strong>3. เส้นประสาทสำคัญ</strong>${esc(a.nerve)}</div>`);
      if (state.layers.vessel) boxes.push(`<div class="tb-atlas-box vessel"><strong>4. เส้นเลือดสำคัญ</strong>${esc(a.vessel)}</div>`);
      el('#tbAtlasStrip').innerHTML = boxes.join('');
    }

    function makeChip(c) {
      return `
        <button type="button" class="tb-chip${c.exam ? ' has-exam' : ''}${state.hoveredId === c.id ? ' is-hovered' : ''}" data-card="${esc(c.id)}">
          <div class="tb-chip-ic">${iconSvg(c.icon, 32)}</div>
          <div class="tb-chip-txt">
            <div class="tb-chip-name"><span>${esc(c.short)}</span>${c.exam ? '<span class="tb-exam-dot"></span>' : ''}</div>
            <div class="tb-chip-sub">${esc(c.sub)}</div>
          </div>
        </button>
      `;
    }

    function renderWings() {
      const list = getFiltered();
      const L = list.filter(c => c.wing === 'left');
      const R = list.filter(c => c.wing === 'right');
      el('#tbLeftWing').innerHTML = L.map(makeChip).join('') || '<div style="font-size:12px;color:#64748b;padding:12px;">ไม่มีรายการ</div>';
      el('#tbRightWing').innerHTML = R.map(makeChip).join('') || '<div style="font-size:12px;color:#64748b;padding:12px;">ไม่มีรายการ</div>';
      el('#tbLeftCount').textContent = L.length + ' โรค';
      el('#tbRightCount').textContent = R.length + ' โรค';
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
      if (group === 'lower') {
        const s = r * 1.92;
        return `<rect x="${(bx - s / 2).toFixed(1)}" y="${(by - s / 2).toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" rx="${(r * 0.34).toFixed(1)}" fill="#0b1328" stroke="${strokeCol}" stroke-width="${sw}"/>`;
      }
      if (group === 'mvb') {
        const pts = [];
        for (let i = 0; i < 10; i++) {
          const ang = -Math.PI / 2 + (i * Math.PI) / 5;
          const rad = i % 2 === 0 ? r * 1.24 : r * 0.78;
          pts.push(`${(bx + Math.cos(ang) * rad).toFixed(1)},${(by + Math.sin(ang) * rad).toFixed(1)}`);
        }
        return `<polygon points="${pts.join(' ')}" fill="#0b1328" stroke="${strokeCol}" stroke-width="${sw}" stroke-linejoin="round"/>`;
      }
      return `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${r}" fill="#0b1328" stroke="${strokeCol}" stroke-width="${sw}"/>`;
    }

    function renderBodyPins() {
      const list = getFiltered();
      const shown = list.filter(c => {
        if (state.hoveredId === c.id) return true;
        if (state.filter !== 'all') return true;
        if (c.cat === 'muscle' && !state.layers.muscle) return false;
        if (c.cat === 'vessel' && !state.layers.vessel) return false;
        if (c.cat === 'nerve' && !state.layers.nerve) return false;
        return true;
      });
      const laid = layoutPins(shown);
      laid.sort((a, b) => (a.c.id === state.hoveredId ? 1 : b.c.id === state.hoveredId ? -1 : 0));
      el('#tbBodyPins').innerHTML = laid.map(({ c, x: bx, y: by }) => {
        const isHov = state.hoveredId === c.id;
        const onSide = c.view === 'both' || c.view === state.view;
        const r = isHov ? 20 : 13.5;
        const strokeCol = isHov ? '#ffffff' : (c.exam ? '#fbbf24' : c.color);
        const icR = c.group === 'mvb' ? r * 0.68 : r - 2.4;
        return `
          <g class="tb-body-badge" data-card="${esc(c.id)}" opacity="${isHov ? 1 : (onSide ? 0.98 : 0.84)}">
            <line x1="${c.x}" y1="${c.y}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${strokeCol}" stroke-width="${isHov ? 2 : 1.05}" stroke-dasharray="${onSide ? '2.5 2.5' : '1.5 3'}" opacity="${isHov ? 0.95 : 0.6}"/>
            <circle cx="${c.x}" cy="${c.y}" r="${isHov ? 4.2 : 2.6}" fill="${strokeCol}"/>
            ${pinFrameSvg(c.group, bx, by, r, strokeCol, isHov ? 2.4 : 1.6)}
            <svg x="${(bx - icR).toFixed(1)}" y="${(by - icR).toFixed(1)}" width="${(icR * 2).toFixed(1)}" height="${(icR * 2).toFixed(1)}" viewBox="0 0 64 64">
              ${D.ICON_INNER[c.icon] || D.ICON_INNER.wristdrop}
            </svg>
            ${isHov ? `<rect x="${(bx - 54).toFixed(1)}" y="${(by + r + 3).toFixed(1)}" width="108" height="17" rx="5" fill="#091024" stroke="${strokeCol}" stroke-width="1"/><text x="${bx.toFixed(1)}" y="${(by + r + 14.5).toFixed(1)}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">${esc(c.short)}</text>` : ''}
          </g>
        `;
      }).join('');
    }

    function positionHoverCard() {
      // Centered via CSS (left:50%, top:50%) so it never clips off-frame
    }

    function showHoverCard(c, ev) {
      if (!c || modalBg.classList.contains('open')) { hideHoverCard(); return; }
      const blur = state.quizMode ? ' tb-blur' : '';
      hoverCard.style.borderColor = c.exam ? 'rgba(251,191,36,0.75)' : c.color;
      hoverCard.innerHTML = `
        <div class="tb-hc-head">
          <div class="tb-hc-ic" style="border-color:${c.color};">${iconSvg(c.icon, 38)}</div>
          <div style="min-width:0;flex:1;">
            <div style="display:flex;flex-wrap:wrap;gap:4px;">
              <span class="tb-badge" style="font-size:9.5px;padding:1px 7px;">ภาพจำ: ${esc(c.sub)}</span>
              ${c.exam ? `<span class="tb-badge" style="font-size:9.5px;padding:1px 7px;background:rgba(245,158,11,0.2);border-color:rgba(251,191,36,0.5);color:#fde68a;">ออกสอบ: ${esc(c.exam)}</span>` : ''}
            </div>
            <div class="tb-hc-title">${esc(c.title)}</div>
          </div>
        </div>
        <div class="tb-hc-sec cause"><div class="tb-hc-lbl" style="color:#7dd3fc;">สาเหตุ / โจทย์</div><div>${esc(c.cause)}</div></div>
        <div class="tb-hc-sec sign"><div class="tb-hc-lbl" style="color:#5eead4;">อาการเด่น &amp; Sign</div><div class="${blur}">${esc(c.sign)}</div></div>
        <div class="tb-hc-sec trap"><div class="tb-hc-lbl" style="color:#fcd34d;">จุดออกข้อสอบ &amp; กับดัก</div><div class="${blur}">${esc(c.trap)}</div></div>
        <div class="tb-hc-foot"><span>${esc(c.refLabel || 'B5')}</span><span>คลิกเพื่อเปิด Pop-up / อ่านบทเต็ม</span></div>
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
      const blur = state.quizMode ? ' tb-blur' : '';

      modalBox.innerHTML = `
        <button type="button" class="tb-close" id="tbCloseBtn">✕</button>
        <div class="tb-modal-head">
          <div class="tb-modal-ic" style="border-color:${c.color};">${iconSvg(c.icon, 74)}</div>
          <div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
              <span class="tb-badge">ภาพจำ: ${esc(c.sub)}</span>
              ${c.exam ? `<span class="tb-badge" style="background:rgba(245,158,11,0.2);border-color:rgba(251,191,36,0.45);color:#fde68a;">ออกสอบ / เน้น: ${esc(c.exam)}</span>` : ''}
            </div>
            <h2 style="margin:0;font-size:1.15rem;color:#ffffff;">${esc(c.title)}</h2>
          </div>
        </div>
        <div class="tb-card-sec cause">
          <div class="tb-sec-lbl" style="color:#7dd3fc;">สาเหตุ / สถานการณ์ในโจทย์</div>
          <div>${esc(c.cause)}</div>
        </div>
        <div class="tb-card-sec sign">
          <div class="tb-sec-lbl" style="color:#5eead4;">อาการเด่นชัด &amp; Sign ที่ต้องจำ</div>
          <div class="tb-rev${blur}">${esc(c.sign)}</div>
        </div>
        <div class="tb-card-sec trap">
          <div class="tb-sec-lbl" style="color:#fcd34d;">จุดออกข้อสอบ &amp; กับดัก</div>
          <div class="tb-rev${blur}">${esc(c.trap)}</div>
        </div>
        <div class="tb-modal-foot">
          <div style="display:flex;gap:6px;">
            <button type="button" class="tb-btn" data-jump="${esc(prev.id)}">← ${esc(prev.short)}</button>
            <button type="button" class="tb-btn" data-jump="${esc(next.id)}">${esc(next.short)} →</button>
          </div>
          <a class="tb-link-btn" href="${esc(c.ref || '#/b5/21')}">เปิดอ่าน ${esc(c.refLabel || 'B5')} →</a>
        </div>
      `;
      modalBg.classList.add('open');
    }

    function openTumorModal() {
      const sel = state.tumorSelected;
      const filtered = sel === 'all' ? D.TUMORS : D.TUMORS.filter(t => t.id === sel || t.zone === sel);
      const op = (k) => (sel === 'all' || sel === k) ? 1 : 0.25;
      const blur = state.quizMode ? ' tb-blur' : '';

      modalBox.innerHTML = `
        <button type="button" class="tb-close" id="tbCloseBtn">✕</button>
        <div style="padding-right:36px;padding-bottom:10px;border-bottom:1px solid rgba(244,114,182,0.25);">
          <span class="tb-badge" style="background:rgba(236,72,153,0.2);border-color:rgba(244,114,182,0.45);color:#fbcfe8;">GROUPED PATIENT CARD · LONG BONE MAP</span>
          <h2 style="margin:6px 0 0;font-size:1.1rem;color:#fff;">แผนภาพ Long Bone: เนื้องอกและมะเร็งกระดูก (แตะโรคบนกระดูกเพื่อกรอง)</h2>
        </div>

        <div style="margin-top:12px;border-radius:16px;background:#070d1e;border:1px solid rgba(244,114,182,0.28);padding:10px;">
          <svg viewBox="0 0 640 315" style="width:100%;height:auto;display:block;user-select:none;">
            <rect x="10" y="14" width="620" height="74" rx="10" fill="#f472b6" fill-opacity="0.06" stroke="#f472b6" stroke-opacity="0.2" stroke-dasharray="4 4"/>
            <text x="22" y="34" font-size="11" fill="#f9a8d4" font-weight="800">1. EPIPHYSIS (ปลายกระดูกติดข้อ)</text>
            <rect x="10" y="96" width="620" height="92" rx="10" fill="#2dd4bf" fill-opacity="0.06" stroke="#2dd4bf" stroke-opacity="0.2" stroke-dasharray="4 4"/>
            <text x="22" y="116" font-size="11" fill="#5eead4" font-weight="800">2. METAPHYSIS (คอปลายกระดูก · รอบเข่า)</text>
            <rect x="10" y="196" width="620" height="106" rx="10" fill="#fcd34d" fill-opacity="0.06" stroke="#fcd34d" stroke-opacity="0.2" stroke-dasharray="4 4"/>
            <text x="22" y="216" font-size="11" fill="#fde047" font-weight="800">3. DIAPHYSIS (กลางลำกระดูกยาว)</text>

            <g transform="translate(270, 0)">
              <path d="M22,26 C8,26 4,48 14,68 C22,82 26,88 26,98 L74,98 C74,88 78,82 86,68 C96,48 92,26 78,26 C66,26 58,34 50,34 C42,34 34,26 22,26 Z" fill="#1e293b" stroke="#ffffff" stroke-width="2.4"/>
              <path d="M25,86 Q50,92 75,86" fill="none" stroke="#5eead4" stroke-width="2" stroke-dasharray="3 3"/>
              <polygon points="26,98 74,98 66,192 34,192" fill="#1e293b" stroke="#ffffff" stroke-width="2.2"/>
              <rect x="34" y="192" width="32" height="108" fill="#1e293b" stroke="#ffffff" stroke-width="2.2"/>
              <rect x="42" y="192" width="16" height="108" fill="#0f172a" stroke="#5eead4" stroke-opacity="0.4" stroke-width="1"/>
              <g style="cursor:pointer" opacity="${op('gct')}" data-tumor="gct">
                <circle cx="30" cy="56" r="14" fill="#f472b6" fill-opacity="0.35" stroke="#f472b6" stroke-width="2"/>
                <circle cx="26" cy="52" r="5" fill="none" stroke="#fbcfe8" stroke-width="1.2"/><circle cx="34" cy="59" r="5.5" fill="none" stroke="#fbcfe8" stroke-width="1.2"/>
              </g>
              <g style="cursor:pointer" opacity="${op('chondroblastoma')}" data-tumor="chondroblastoma">
                <circle cx="72" cy="56" r="9" fill="#e879f9" fill-opacity="0.35" stroke="#e879f9" stroke-width="1.8" stroke-dasharray="2 2"/>
              </g>
              <g style="cursor:pointer" opacity="${op('osteochondroma')}" data-tumor="osteochondroma">
                <path d="M29,138 L-4,122 L-2,140 L31,152 Z" fill="#1e293b" stroke="#2dd4bf" stroke-width="2"/>
                <path d="M-4,122 C-12,126 -11,138 -2,140" fill="#5eead4" stroke="#99f6e4" stroke-width="1.6"/>
              </g>
              <g style="cursor:pointer" opacity="${op('osteosarcoma')}" data-tumor="osteosarcoma">
                <ellipse cx="70" cy="144" rx="16" ry="18" fill="#fb7185" fill-opacity="0.4" stroke="#fb7185" stroke-width="2"/>
                <g stroke="#fda4af" stroke-width="1.6" stroke-linecap="round"><line x1="84" y1="134" x2="96" y2="128"/><line x1="86" y1="144" x2="100" y2="144"/><line x1="84" y1="154" x2="96" y2="160"/></g>
                <polygon points="69,162 84,162 68,176" fill="#fde047" opacity="0.85"/>
              </g>
              <g style="cursor:pointer" opacity="${op('ewing')}" data-tumor="ewing">
                <ellipse cx="50" cy="246" rx="22" ry="26" fill="none" stroke="#fcd34d" stroke-width="1.8" stroke-dasharray="4 2"/>
                <ellipse cx="50" cy="246" rx="17" ry="20" fill="none" stroke="#fde047" stroke-width="1.6"/>
                <ellipse cx="50" cy="246" rx="11" ry="13" fill="#fcd34d" fill-opacity="0.35" stroke="#fef08a" stroke-width="1.5"/>
              </g>
            </g>

            <g style="cursor:pointer" opacity="${op('gct')}" data-tumor="gct">
              <line x1="286" y1="56" x2="218" y2="56" stroke="#f472b6" stroke-width="1.6"/>
              <rect x="24" y="42" width="194" height="36" rx="8" fill="#18122b" stroke="#f472b6" stroke-width="1.5"/>
              <text x="34" y="57" font-size="11" fill="#ffffff" font-weight="800">Giant Cell Tumor (20–40 หญิง)</text>
              <text x="34" y="71" font-size="9.5" fill="#fbcfe8">Soap bubble · Locally aggressive</text>
            </g>
            <g style="cursor:pointer" opacity="${op('chondroblastoma')}" data-tumor="chondroblastoma">
              <line x1="351" y1="56" x2="416" y2="56" stroke="#e879f9" stroke-width="1.4"/>
              <rect x="416" y="42" width="200" height="36" rx="8" fill="#18122b" stroke="#e879f9" stroke-width="1.3"/>
              <text x="426" y="57" font-size="11" fill="#ffffff" font-weight="800">Chondroblastoma (10–25 ปี)</text>
              <text x="426" y="71" font-size="9.5" fill="#f5d0fe">Chicken-wire calcification</text>
            </g>
            <g style="cursor:pointer" opacity="${op('osteochondroma')}" data-tumor="osteochondroma">
              <line x1="260" y1="138" x2="218" y2="146" stroke="#2dd4bf" stroke-width="1.6"/>
              <rect x="24" y="128" width="194" height="44" rx="8" fill="#0d232b" stroke="#2dd4bf" stroke-width="1.6"/>
              <text x="34" y="144" font-size="11" fill="#ffffff" font-weight="800">Osteochondroma (Benign บ่อยสุด)</text>
              <text x="34" y="158" font-size="9.5" fill="#99f6e4">10–30 ปี · งอกยื่นมี Cartilage cap</text>
            </g>
            <g style="cursor:pointer" opacity="${op('osteosarcoma')}" data-tumor="osteosarcoma">
              <line x1="370" y1="146" x2="416" y2="146" stroke="#fb7185" stroke-width="1.8"/>
              <rect x="416" y="128" width="200" height="44" rx="8" fill="#2b121c" stroke="#fb7185" stroke-width="1.8"/>
              <text x="426" y="144" font-size="11" fill="#ffffff" font-weight="800">Osteosarcoma (Malignant · 10–20)</text>
              <text x="426" y="158" font-size="9.5" fill="#fecdd3">Codman triangle + Sunray / Sunburst</text>
            </g>
            <g style="cursor:pointer" opacity="${op('ewing')}" data-tumor="ewing">
              <line x1="298" y1="246" x2="218" y2="252" stroke="#fcd34d" stroke-width="1.8"/>
              <rect x="24" y="232" width="194" height="46" rx="8" fill="#29210e" stroke="#fcd34d" stroke-width="1.8"/>
              <text x="34" y="248" font-size="11" fill="#ffffff" font-weight="800">Ewing Sarcoma (Malignant · 5–25)</text>
              <text x="34" y="262" font-size="9.5" fill="#fef08a">Onion-skin · Small blue round cell</text>
            </g>
            <g transform="translate(416, 206)">
              <rect x="0" y="0" width="200" height="88" rx="10" fill="#0f172a" stroke="#94a3b8" stroke-opacity="0.35"/>
              <text x="10" y="16" font-size="9.5" fill="#94a3b8" font-weight="700">ตำแหน่งเฉพาะอื่น ๆ:</text>
              <g style="cursor:pointer" opacity="${op('chondrosarcoma')}" data-tumor="chondrosarcoma">
                <rect x="8" y="23" width="184" height="18" rx="4" fill="#fb923c" fill-opacity="0.18"/>
                <text x="14" y="35" font-size="9.5" fill="#fed7aa" font-weight="700">• Pelvis/แก่ 60-70: Chondrosarcoma</text>
              </g>
              <g style="cursor:pointer" opacity="${op('enchondroma')}" data-tumor="enchondroma">
                <rect x="8" y="44" width="184" height="18" rx="4" fill="#38bdf8" fill-opacity="0.18"/>
                <text x="14" y="56" font-size="9.5" fill="#bae6fd" font-weight="700">• Phalanx มือ: Enchondroma</text>
              </g>
              <g style="cursor:pointer" opacity="${op('osteoblastoma')}" data-tumor="osteoblastoma">
                <rect x="8" y="65" width="184" height="18" rx="4" fill="#a78bfa" fill-opacity="0.18"/>
                <text x="14" y="77" font-size="9.5" fill="#ddd6fe" font-weight="700">• หลัง Spine: Osteoblastoma</text>
              </g>
            </g>
          </svg>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:10px;font-size:12px;">
          <span style="color:#cbd5e1;font-weight:600;">${sel === 'all' ? 'แสดงทั้งหมด (8 โรค)' : 'กำลังโฟกัสโรคที่เลือก'}</span>
          <div style="display:flex;gap:8px;align-items:center;">
            ${sel !== 'all' ? '<button type="button" class="tb-pill active" data-tumor="all">แสดงทั้งหมด</button>' : ''}
            <a class="tb-link-btn" href="#/kt-msk/5">เปิด KT-MSK กล่อง 5 →</a>
          </div>
        </div>

        <div>
          ${filtered.map(t => `
            <div class="tb-tumor-card${t.type.includes('Malignant') ? ' mal' : ''}">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;margin-bottom:4px;">
                <div><strong style="color:#fff;">${esc(t.name)}</strong> <span class="tb-badge" style="margin-left:4px;">${esc(t.type)}</span></div>
                <div style="font-size:11px;color:#fde68a;">${esc(t.age)} · ${esc(t.zoneLabel)}</div>
              </div>
              <div style="color:#cbd5e1;">${esc(t.feature)}</div>
              <div class="tb-rev${blur}" style="color:#fef08a;margin-top:4px;"><strong>จุดออกข้อสอบ:</strong> ${esc(t.exam)}</div>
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
        container.querySelectorAll('.tb-ant').forEach(g => g.style.display = state.view === 'anterior' ? '' : 'none');
        container.querySelectorAll('.tb-post').forEach(g => g.style.display = state.view === 'posterior' ? '' : 'none');
        el('#tbViewTag').textContent = state.view === 'anterior' ? 'ANTERIOR · หันหน้า' : 'POSTERIOR · หันหลัง';
        renderAll();
        return;
      }
      const lBtn = e.target.closest('[data-layer]');
      if (lBtn) {
        const k = lBtn.dataset.layer;
        state.layers[k] = !state.layers[k];
        const mapId = { bone: '#tbLayerBone', muscle: '#tbLayerMuscle', nerve: '#tbLayerNerve', vessel: '#tbLayerVessel' };
        const onCls = { bone: 'is-on-teal', muscle: 'is-on-rose', nerve: 'is-on-amber', vessel: 'is-on-red' };
        el(mapId[k]).classList.toggle('hidden-layer', !state.layers[k]);
        lBtn.classList.toggle(onCls[k], state.layers[k]);
        renderBodyPins();
        renderAtlas();
        return;
      }
      if (e.target.closest('#tbQuizBtn')) {
        state.quizMode = !state.quizMode;
        const b = el('#tbQuizBtn');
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
      if (e.target.closest('#tbTumorBtn')) {
        state.tumorSelected = 'all';
        openTumorModal();
        return;
      }
      const cardEl = e.target.closest('[data-card]');
      if (cardEl) {
        hideHoverCard();
        openCardModal(cardEl.dataset.card);
        return;
      }
      if (e.target === modalBg || e.target.closest('#tbCloseBtn')) {
        modalBg.classList.remove('open');
        return;
      }
      const jumpBtn = e.target.closest('[data-jump]');
      if (jumpBtn) {
        openCardModal(jumpBtn.dataset.jump);
        return;
      }
      const tumEl = e.target.closest('[data-tumor]');
      if (tumEl) {
        const v = tumEl.dataset.tumor;
        state.tumorSelected = (v === 'all' || state.tumorSelected === v) ? 'all' : v;
        openTumorModal();
        return;
      }
      const rev = e.target.closest('.tb-rev');
      if (rev) rev.classList.toggle('revealed');
    });

    container.addEventListener('mouseover', (e) => {
      const cardEl = e.target.closest('[data-card]');
      const id = cardEl ? cardEl.dataset.card : null;
      if (id !== state.hoveredId) {
        state.hoveredId = id;
        const c = D.CARDS.find(x => x.id === id);
        el('#tbHoverLbl').textContent = c ? `${c.short} · ${c.sub}` : 'เลื่อนเมาส์แตะไอคอนเพื่ออ่านทันที · คลิกเพื่อเปิด Pop-up';
        renderBodyPins();
        container.querySelectorAll('.tb-chip').forEach(ch => ch.classList.toggle('is-hovered', ch.dataset.card === id));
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
      el('#tbHoverLbl').textContent = 'เลื่อนเมาส์แตะไอคอนเพื่ออ่านทันที · คลิกเพื่อเปิด Pop-up';
      container.querySelectorAll('.tb-chip.is-hovered').forEach(ch => ch.classList.remove('is-hovered'));
      renderBodyPins();
    });

    renderAll();
  }

  window.THE_BONE_VIEW = { renderTheBonePage };
})();
