/* Grand Knowledge Tree Home Hub + Final Year 3/2 Sanctum (Monument Valley Style) */
(function () {
  const Y32_SLOTS = [
    { id: 'y32-1', roman: 'I',   title: 'บทที่ 1', sub: 'รอเพิ่มเนื้อหา Final Year 3/2', color: '#f472b6', glow: '#ec4899', art: 'pinkCylinder' },
    { id: 'y32-2', roman: 'II',  title: 'บทที่ 2', sub: 'รอเพิ่มเนื้อหา Final Year 3/2', color: '#fde047', glow: '#eab308', art: 'goldStairs' },
    { id: 'y32-3', roman: 'III', title: 'บทที่ 3', sub: 'รอเพิ่มเนื้อหา Final Year 3/2', color: '#38bdf8', glow: '#0ea5e9', art: 'cyanArch' },
    { id: 'y32-4', roman: 'IV',  title: 'บทที่ 4', sub: 'รอเพิ่มเนื้อหา Final Year 3/2', color: '#fb923c', glow: '#f97316', art: 'coralTemple' },
    { id: 'y32-5', roman: 'V',   title: 'บทที่ 5', sub: 'รอเพิ่มเนื้อหา Final Year 3/2', color: '#34d399', glow: '#10b981', art: 'emeraldSpire' },
    { id: 'y32-6', roman: 'VI',  title: 'บทที่ 6', sub: 'รอเพิ่มเนื้อหา Final Year 3/2', color: '#c084fc', glow: '#a855f7', art: 'violetMonolith' },
    { id: 'y32-7', roman: 'VII', title: 'บทที่ 7', sub: 'รอเพิ่มเนื้อหา Final Year 3/2', color: '#5eead4', glow: '#14b8a6', art: 'tealObservatory' }
  ];

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function isDarkTheme() {
    return document.documentElement.dataset.theme === 'dark';
  }

  function winkSVG(x, y, size, color, cls) {
    const s = size;
    const m = s * 0.24;
    return `<g transform="translate(${x},${y})">
      <g class="${cls || 'y32-anim-wink'}">
        <path d="M0,${-s} L${m},${-m} L${s},0 L${m},${m} L0,${s} L${-m},${m} L${-s},0 L${-m},${-m} Z" fill="${color}"/>
        <circle cx="0" cy="0" r="${(s * 0.22).toFixed(1)}" fill="#ffffff"/>
      </g>
    </g>`;
  }

  function butterflySVG(x, y, scale, c1, c2, animCls) {
    return `<g transform="translate(${x},${y}) scale(${scale})">
      <g class="${animCls || 'y32-anim-flutter-a'}">
        <g class="y32-anim-wing">
          <polygon points="0,0 -13,-10 -15,1 -3,3" fill="${c1}" opacity="0.95"/>
          <polygon points="0,2 -10,4 -8,11 -1,6" fill="${c2}" opacity="0.9"/>
          <circle cx="-8" cy="-4" r="1.6" fill="#ffffff" opacity="0.8"/>
          <polygon points="0,0 13,-10 15,1 3,3" fill="${c1}" opacity="0.95"/>
          <polygon points="0,2 10,4 8,11 1,6" fill="${c2}" opacity="0.9"/>
          <circle cx="8" cy="-4" r="1.6" fill="#ffffff" opacity="0.8"/>
        </g>
        <ellipse cx="0" cy="2" rx="1.4" ry="5.2" fill="#ffffff"/>
      </g>
    </g>`;
  }

  function mvBirdSVG(x, y, scale, color, flip, animCls) {
    return `<g transform="translate(${x},${y}) scale(${scale * (flip || 1)},${scale})">
      <g class="${animCls || 'y32-anim-flutter-b'}">
        <path d="M-12,3 L-2,-5 L7,-4 L13,2 L5,1 L2,8 L-4,3 L-9,8 Z" fill="${color}"/>
        <circle cx="2.5" cy="-2" r="2.2" fill="#ffffff"/>
        <circle cx="3" cy="-2" r="1" fill="#0f172a"/>
      </g>
    </g>`;
  }

  function redCubeSVG(x, y, r, rot) {
    const h = r * 0.56;
    const v = r * 0.96;
    return `<g transform="translate(${x},${y}) rotate(${rot || 0})">
      <polygon points="0,${-v} ${v},${-h} 0,0 ${-v},${-h}" fill="#ff7a8a"/>
      <polygon points="${-v},${-h} 0,0 0,${v} ${-v},${h}" fill="#f43f5e"/>
      <polygon points="${v},${-h} 0,0 0,${v} ${v},${h}" fill="#be123c"/>
      <polyline points="${-v},${-h} 0,0 ${v},${-h}" fill="none" stroke="#fecdd3" stroke-width="0.9" opacity="0.65"/>
    </g>`;
  }

  function renderHomeTreeSVG(opts) {
    const d = isDarkTheme();
    const comprePct = Math.max(0, Math.min(100, Number(opts && opts.comprePct) || 0));
    const y32Pct = Math.max(0, Math.min(100, Number(opts && opts.y32Pct) || 0));
    const y41Pct = Math.max(0, Math.min(100, Number(opts && opts.y41Pct) || 0));

    const sky1 = d ? '#061a19' : '#fbfbe2';
    const sky2 = d ? '#103b33' : '#dff5c8';
    const sky3 = d ? '#195d4a' : '#a7e2b9';
    const water1 = d ? '#186a52' : '#7ad6b4';
    const water2 = d ? '#2fc08e' : '#4ec3a1';
    const forestBack = d ? '#0d312a' : '#c6ebae';
    const forestMid  = d ? '#14453a' : '#b2e39a';
    const towerL = d ? '#57534e' : '#d8c7a3';
    const towerR = d ? '#3f3c39' : '#bfa980';
    const towerTop = d ? '#78716c' : '#efe3c6';
    const vine1 = d ? '#3f6d3c' : '#5e9644';
    const vine2 = d ? '#639b4e' : '#85bd59';
    const mossBright = d ? '#90ba56' : '#a5cf63';
    const mossTop = d ? '#769f45' : '#8db84e';
    const mossSide = d ? '#527331' : '#6c923e';
    const stoneDeep = d ? '#2d3136' : '#454b50';
    const stoneDark = d ? '#3b4046' : '#565d63';
    const stoneMid  = d ? '#4e545c' : '#6f777e';
    const stoneLit  = d ? '#676f78' : '#8b949c';
    const textMain = d ? '#f0fdf4' : '#132a23';
    const textSub  = d ? '#a7f3d0' : '#2d5c4c';
    const pillBg   = d ? 'rgba(9, 28, 25, 0.88)' : 'rgba(255, 255, 255, 0.92)';
    const pillStr  = d ? 'rgba(94, 234, 212, 0.42)' : 'rgba(20, 83, 45, 0.25)';

    const leftEyelets = [414, 434, 454].map((x, idx) => {
      const y = 424 + idx * 10;
      return `<circle cx="${x}" cy="${y}" r="5.2" fill="#1e293b"/>
              <circle cx="${x}" cy="${y}" r="4.2" fill="none" stroke="#bef264" stroke-width="2.4"/>
              <circle cx="${x}" cy="${y}" r="1.5" fill="#fef08a"/>`;
    }).join('');
    const rightEyelets = [486, 506, 526].map((x, idx) => {
      const y = 444 - idx * 10;
      return `<circle cx="${x}" cy="${y}" r="5.2" fill="#0f172a"/>
              <circle cx="${x}" cy="${y}" r="4.2" fill="none" stroke="#a3e635" stroke-width="2.4"/>
              <circle cx="${x}" cy="${y}" r="1.5" fill="#d9f99d"/>`;
    }).join('');

    return `<svg class="y32-tree-svg" viewBox="0 0 940 530" preserveAspectRatio="xMidYMid meet" aria-label="ต้นไม้ใหญ่หน้าหลัก — เลือกหมวดการสอบ">
      <defs>
        <linearGradient id="htSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${sky1}"/>
          <stop offset="56%" stop-color="${sky2}"/>
          <stop offset="100%" stop-color="${sky3}"/>
        </linearGradient>
        <linearGradient id="htWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${water1}" stop-opacity="0.45"/>
          <stop offset="45%" stop-color="${water2}" stop-opacity="0.88"/>
          <stop offset="100%" stop-color="${d ? '#0b382c' : '#3ea88e'}"/>
        </linearGradient>
        <radialGradient id="htAura" cx="50%" cy="44%" r="42%">
          <stop offset="0%" stop-color="${d ? '#5eead4' : '#fef08a'}" stop-opacity="${d ? '0.24' : '0.45'}"/>
          <stop offset="100%" stop-color="${d ? '#5eead4' : '#fef08a'}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="redTreeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fb7185" stop-opacity="${d ? '0.35' : '0.28'}"/>
          <stop offset="100%" stop-color="#fb7185" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="trunkGradA" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${stoneDeep}"/>
          <stop offset="45%" stop-color="${stoneLit}"/>
          <stop offset="100%" stop-color="${stoneDark}"/>
        </linearGradient>
        <linearGradient id="trunkGradB" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${stoneMid}"/>
          <stop offset="55%" stop-color="${stoneDeep}"/>
          <stop offset="100%" stop-color="${stoneLit}"/>
        </linearGradient>
        <filter id="htBlur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="10"/>
        </filter>
        <filter id="htGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.5" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <rect x="-1400" width="3740" height="530" fill="url(#htSky)"/>
      <circle cx="470" cy="215" r="245" fill="url(#htAura)"/>

      <!-- Stylized Leafy Forest Silhouettes -->
      <g opacity="${d ? '0.5' : '0.78'}">
        <path d="M-10,415 L-10,235 Q35,155 80,235 Q125,175 175,245 Q220,190 265,260 L265,415 Z" fill="${forestBack}"/>
        <path d="M675,415 L675,255 Q720,170 770,235 Q815,150 865,225 Q905,175 950,230 L950,415 Z" fill="${forestBack}"/>
        <g stroke="${d ? '#1f5c4e' : '#e4f8d2'}" stroke-width="1.3" fill="none" opacity="0.55">
          <path d="M35,345 L35,215 M35,260 L15,242 M35,282 L56,262"/>
          <path d="M130,355 L130,225 M130,275 L108,255 M130,295 L152,276"/>
          <path d="M815,345 L815,200 M815,250 L792,232 M815,274 L838,254"/>
          <path d="M895,355 L895,220 M895,268 L875,250 M895,290 L916,272"/>
        </g>
        <!-- ฉากขยายซ้าย-ขวา: ให้ภาพยืดเต็มความกว้างจอกว้าง (Mac) โดยไม่ตัดฉากกลาง -->
        <path d="M-1400,415 L-1400,250 Q-1340,175 -1280,240 Q-1220,165 -1160,235 Q-1100,185 -1040,250 Q-980,170 -920,238 Q-860,180 -800,245 Q-740,165 -680,232 Q-620,185 -560,248 Q-500,170 -440,236 Q-380,182 -320,246 Q-260,168 -200,234 Q-140,186 -80,244 Q-40,200 -10,235 L-10,415 Z" fill="${forestBack}"/>
        <path d="M950,415 L950,230 Q1010,172 1070,240 Q1130,165 1190,236 Q1250,185 1310,248 Q1370,170 1430,238 Q1490,182 1550,246 Q1610,166 1670,234 Q1730,186 1790,244 Q1850,172 1910,240 Q1970,180 2030,246 Q2090,168 2150,236 Q2210,186 2270,244 L2340,250 L2340,415 Z" fill="${forestBack}"/>
        <path d="M-1400,430 Q-1330,310 -1260,350 Q-1190,285 -1120,352 Q-1050,300 -980,345 Q-910,282 -840,350 Q-770,305 -700,348 Q-630,285 -560,352 Q-490,300 -420,346 Q-350,284 -280,350 Q-210,302 -140,346 Q-80,290 -20,340 L-20,430 Z" fill="${forestMid}"/>
        <path d="M960,430 Q1030,292 1100,346 Q1170,300 1240,350 Q1310,284 1380,346 Q1450,302 1520,350 Q1590,285 1660,348 Q1730,305 1800,350 Q1870,282 1940,345 Q2010,300 2080,352 Q2150,286 2220,346 L2340,340 L2340,430 Z" fill="${forestMid}"/>
        <path d="M-20,430 Q45,300 115,345 Q170,280 235,355 L235,430 Z" fill="${forestMid}"/>
        <path d="M705,430 Q770,285 835,340 Q895,275 960,335 L960,430 Z" fill="${forestMid}"/>
      </g>

      <!-- Luminous Emerald Water Plane -->
      <rect x="-1400" y="400" width="3740" height="130" fill="url(#htWater)"/>
      <g filter="url(#htBlur)" opacity="${d ? '0.45' : '0.58'}">
        <ellipse cx="470" cy="444" rx="235" ry="32" fill="${d ? '#5eead4' : '#ffffff'}"/>
      </g>

      <!-- Left Castle Tower + Twisted Vine Bridge -->
      <g opacity="0.96">
        <polygon points="96,274 136,256 176,274 176,436 96,436" fill="${towerR}"/>
        <polygon points="96,274 136,292 136,436 96,436" fill="${towerL}"/>
        <polygon points="96,274 136,256 176,274 136,292" fill="${towerTop}"/>
        <rect x="99" y="264" width="12" height="10" fill="${towerL}"/>
        <rect x="130" y="252" width="12" height="10" fill="${towerTop}"/>
        <rect x="161" y="264" width="12" height="10" fill="${towerR}"/>
        <path d="M111,338 v-15 a6,6 0 0 1 12,0 v15 z" fill="${d ? '#1c2624' : '#574e3d'}"/>
        <polygon points="107,273 136,261 165,273 136,285" fill="${mossTop}"/>
        <path d="M128,272 C124,242 145,227 139,197 C136,182 128,177 128,170 L144,170 C147,194 129,217 144,244 C149,256 146,266 144,272 Z" fill="${vine1}"/>
        <path d="M132,270 C140,248 126,224 140,200 L144,207 C135,226 148,248 140,270 Z" fill="${vine2}"/>
        <path d="M129,226 Q111,220 115,206 Q129,210 129,226 Z" fill="${mossBright}"/>
        <path d="M144,202 Q161,194 158,182 Q145,186 144,202 Z" fill="${mossBright}"/>
        <polygon points="121,170 149,156 243,200 215,214" fill="${mossTop}"/>
        <polygon points="121,170 215,214 215,224 121,180" fill="${mossSide}"/>
        <polygon points="215,214 243,200 243,210 215,224" fill="${vine1}"/>
      </g>

      <!-- Right Castle Tower + Twisted Vine Bridge -->
      <g opacity="0.96">
        <polygon points="754,284 794,266 834,284 834,440 754,440" fill="${towerR}"/>
        <polygon points="754,284 794,302 794,440 754,440" fill="${towerL}"/>
        <polygon points="754,284 794,266 834,284 794,302" fill="${towerTop}"/>
        <rect x="757" y="274" width="12" height="10" fill="${towerL}"/>
        <rect x="788" y="262" width="12" height="10" fill="${towerTop}"/>
        <rect x="819" y="274" width="12" height="10" fill="${towerR}"/>
        <path d="M807,348 v-15 a6,6 0 0 1 12,0 v15 z" fill="${d ? '#1c2624' : '#574e3d'}"/>
        <polygon points="765,283 794,271 823,283 794,295" fill="${mossTop}"/>
        <path d="M786,282 C781,247 805,224 797,187 C793,172 787,164 787,156 L803,156 C806,184 786,214 803,248 C808,260 805,274 802,282 Z" fill="${vine1}"/>
        <path d="M791,278 C800,252 784,222 799,194 L803,201 C792,224 806,252 797,278 Z" fill="${vine2}"/>
        <path d="M803,220 Q821,212 817,198 Q804,204 803,220 Z" fill="${mossBright}"/>
        <path d="M787,188 Q769,180 773,168 Q786,174 787,188 Z" fill="${mossBright}"/>
        <polygon points="809,156 781,142 687,186 715,200" fill="${mossTop}"/>
        <polygon points="715,200 687,186 687,196 715,210" fill="${vine1}"/>
        <polygon points="715,200 809,156 809,166 715,210" fill="${mossSide}"/>
      </g>

      <!-- Decorative Red Cubic Blossom Tree beside Right Pillar -->
      <g transform="translate(868,365)">
        <circle cx="0" cy="-76" r="64" fill="url(#redTreeGlow)"/>
        <polygon points="0,12 18,21 0,30 -18,21" fill="${d ? '#5a4378' : '#9c86b5'}"/>
        <polygon points="-18,21 0,30 0,98 -18,89" fill="${d ? '#43315c' : '#806a99'}"/>
        <polygon points="18,21 0,30 0,98 18,89" fill="${d ? '#2f2145' : '#65507d'}"/>
        <path d="M-12,92 V56 A4,4 0 0 1 -4,56 V92 Z" fill="${d ? '#1a1229' : '#4a3860'}"/>
        <path d="M4,92 V56 A4,4 0 0 1 12,56 V92 Z" fill="${d ? '#140e21' : '#3d2d52'}"/>
        <path d="M-13,2 L13,2 L10,18 C4,22 -4,22 -10,18 Z" fill="${d ? '#786c7a' : '#a8969e'}"/>
        <ellipse cx="0" cy="2" rx="13" ry="5" fill="#fef3c7"/>
        <ellipse cx="0" cy="2" rx="10" ry="3.4" fill="#3f3340"/>
        <path d="M-2,3 C-4,-14 2,-26 -1,-42 M-1,-24 C-10,-32 -20,-38 -25,-48 M-1,-30 C8,-38 16,-45 22,-54 M-1,-40 C-8,-52 -12,-64 -10,-76 M-1,-40 C6,-54 14,-64 18,-74"
              fill="none" stroke="#3b82f6" stroke-width="4" stroke-linecap="round"/>
        <path d="M-1,2 C-2,-14 3,-26 0,-42" fill="none" stroke="#93c5fd" stroke-width="1.3" stroke-linecap="round" opacity="0.7"/>
        ${redCubeSVG(-22, -40, 8.5, -6)}
        ${redCubeSVG(24, -44, 10, 8)}
        ${redCubeSVG(-26, -64, 16, -4)}
        ${redCubeSVG(24, -62, 15, 6)}
        ${redCubeSVG(4, -68, 16.5, 2)}
        ${redCubeSVG(-8, -94, 21, -8)}
        ${redCubeSVG(22, -92, 14.5, 4)}
        <rect x="-18" y="-56" width="3.5" height="3.5" fill="#fda4af" class="y32-anim-petal"/>
        <rect x="14" y="-82" width="3" height="3" fill="#fb7185" class="y32-anim-petal" style="animation-delay:1.7s"/>
        <rect x="28" y="-52" width="2.8" height="2.8" fill="#fecdd3" class="y32-anim-petal" style="animation-delay:2.9s"/>
      </g>

      <!-- Plinth Water Reflection -->
      <g opacity="0.3">
        <polygon points="470,522 590,462 470,402 350,462" fill="${d ? '#6ee7b7' : '#ffffff'}"/>
      </g>

      <!-- Multi-tiered Carved Isometric Plinth & Mossy Moat -->
      <g>
        <polygon points="470,362 592,423 470,484 348,423" fill="${mossBright}"/>
        <polygon points="348,423 470,484 470,504 348,443" fill="${stoneMid}"/>
        <polygon points="592,423 470,484 470,504 592,443" fill="${stoneDeep}"/>
        <g fill="${mossTop}">
          <polygon points="354,426 368,433 364,441 352,434"/>
          <polygon points="384,441 404,451 398,460 380,449"/>
          <polygon points="424,461 446,472 440,480 420,469"/>
          <polygon points="534,452 554,442 558,450 538,460"/>
          <polygon points="566,436 584,427 586,436 570,444"/>
        </g>
        <g fill="#a3e635" opacity="0.72">
          <circle cx="372" cy="442" r="1.8"/><circle cx="395" cy="458" r="2.2"/><circle cx="432" cy="476" r="1.7"/>
          <circle cx="456" cy="488" r="2"/><circle cx="522" cy="466" r="1.9"/><circle cx="550" cy="452" r="2.2"/>
        </g>
        <polygon points="470,372 574,423 470,474 366,423" fill="${d ? '#144032' : '#2f6d4f'}"/>
        <polygon points="366,423 470,372 470,382 378,428" fill="${d ? '#1d5642' : '#3d825f'}"/>
        <polygon points="574,423 470,372 470,382 562,428" fill="${d ? '#0f3328' : '#255c42'}"/>
        <g stroke="#65a30d" stroke-width="1.4" fill="none" opacity="0.75">
          <path d="M388,424 Q385,414 381,411 M392,426 Q394,415 397,412"/>
          <path d="M550,425 Q553,414 558,410 M545,427 Q543,416 540,413"/>
        </g>
        <polygon points="470,362 544,399 470,436 396,399" fill="${mossTop}"/>
        <polygon points="396,399 470,436 470,464 396,427" fill="${stoneMid}"/>
        <polygon points="544,399 470,436 470,464 544,427" fill="${stoneDark}"/>
        <polyline points="396,399 470,436 544,399" fill="none" stroke="#bef264" stroke-width="1.2" opacity="0.6"/>
        <g>${leftEyelets}${rightEyelets}</g>
        <polygon points="470,348 524,375 470,402 416,375" fill="${mossBright}"/>
        <polygon points="416,375 470,402 470,413 416,386" fill="${stoneLit}"/>
        <polygon points="524,375 470,402 470,413 524,386" fill="${stoneDark}"/>
        <polygon points="470,338 508,357 470,376 432,357" fill="${mossTop}"/>
        <polygon points="432,357 470,376 470,385 432,366" fill="${stoneMid}"/>
        <polygon points="508,357 470,376 470,385 508,366" fill="${stoneDeep}"/>
        <polygon points="470,330 494,342 470,354 446,342" fill="${mossBright}"/>
        <polygon points="446,342 470,354 470,362 446,350" fill="${stoneLit}"/>
        <polygon points="494,342 470,354 470,362 494,350" fill="${stoneDark}"/>
        <g fill="#bef264" opacity="0.85">
          <circle cx="436" cy="396" r="1.6"/><circle cx="445" cy="402" r="1.2"/>
          <circle cx="504" cy="395" r="1.6"/><circle cx="496" cy="403" r="1.3"/>
        </g>
      </g>

      <!-- High-detail 3D Helical Twisted Stone Trunk -->
      <g>
        <path d="M452,344 C446,318 462,298 453,268 L487,268 C492,298 478,318 488,344 Z" fill="${stoneDeep}"/>
        <path d="M453,344 C450,326 462,312 474,296 C482,286 485,277 485,268 L473,268 C472,277 466,286 458,298 C448,312 446,326 453,344 Z" fill="url(#trunkGradA)"/>
        <path d="M466,347 C475,332 486,318 486,300 C486,287 478,278 468,268 L456,268 C467,280 474,290 472,304 C470,318 460,332 458,346 Z" fill="url(#trunkGradB)"/>
        <path d="M487,343 C489,326 482,314 486,294 C488,284 488,275 486,268 L479,268 C482,278 480,288 477,300 C474,315 478,330 476,345 Z" fill="${stoneLit}" opacity="0.72"/>
        <path d="M455,341 C456,322 472,308 481,284" fill="none" stroke="#181c20" stroke-width="2" opacity="0.65"/>
        <path d="M467,345 C479,326 484,306 466,272" fill="none" stroke="#181c20" stroke-width="1.8" opacity="0.55"/>
        <path d="M458,339 C460,322 473,309 481,288" fill="none" stroke="#a1aab3" stroke-width="1.1" opacity="0.5"/>
        <path d="M459,343 C462,331 471,322 474,310" fill="none" stroke="${mossBright}" stroke-width="2.6" stroke-linecap="round" opacity="0.85"/>
        <polygon points="444,268 470,256 496,268 470,280" fill="${stoneLit}"/>
        <polygon points="444,268 470,280 470,289 444,277" fill="${stoneMid}"/>
        <polygon points="496,268 470,280 470,289 496,277" fill="${stoneDeep}"/>
      </g>

      <!-- Interlocking Impossible Geometric Canopy -->
      <g>
        <path d="M352,186 C352,124 404,94 470,94 C536,94 588,124 588,186 C588,246 536,278 470,278 C404,278 352,246 352,186 Z"
              fill="none" stroke="${stoneDeep}" stroke-width="25"/>
        <path d="M352,186 C352,124 404,94 470,94 C536,94 588,124 588,186 C588,246 536,278 470,278 C404,278 352,246 352,186 Z"
              fill="none" stroke="${mossSide}" stroke-width="12" transform="translate(0,-4)"/>
        <path d="M314,182 C296,148 320,104 362,112 C384,76 430,66 470,66 C510,66 556,76 578,112 C620,104 644,148 626,182 C644,216 620,260 578,252 C556,284 510,292 470,292 C430,292 384,284 362,252 C320,260 296,216 314,182 Z"
              fill="none" stroke="${stoneMid}" stroke-width="23" stroke-linejoin="round"/>
        <path d="M314,182 C296,148 320,104 362,112 C384,76 430,66 470,66 C510,66 556,76 578,112 C620,104 644,148 626,182 C644,216 620,260 578,252 C556,284 510,292 470,292 C430,292 384,284 362,252 C320,260 296,216 314,182 Z"
              fill="none" stroke="${mossBright}" stroke-width="11.5" transform="translate(0,-5)" stroke-linejoin="round"/>
        <path d="M330,210 C346,142 404,86 470,72 C536,86 594,142 610,210"
              fill="none" stroke="${stoneDark}" stroke-width="25" stroke-linecap="round"/>
        <path d="M330,210 C346,142 404,86 470,72 C536,86 594,142 610,210"
              fill="none" stroke="${mossBright}" stroke-width="13" stroke-linecap="round" transform="translate(0,-5)"/>
        <g stroke="${stoneDeep}" stroke-width="1.4" opacity="0.82">
          <line x1="438" y1="86" x2="452" y2="93"/><line x1="443" y1="82" x2="457" y2="89"/>
          <line x1="448" y1="78" x2="462" y2="85"/><line x1="453" y1="74" x2="467" y2="81"/>
          <line x1="502" y1="86" x2="488" y2="93"/><line x1="497" y1="82" x2="483" y2="89"/>
          <line x1="492" y1="78" x2="478" y2="85"/><line x1="487" y1="74" x2="473" y2="81"/>
          <line x1="336" y1="196" x2="352" y2="204"/><line x1="340" y1="190" x2="356" y2="198"/>
          <line x1="344" y1="184" x2="360" y2="192"/>
          <line x1="604" y1="196" x2="588" y2="204"/><line x1="600" y1="190" x2="584" y2="198"/>
          <line x1="596" y1="184" x2="580" y2="192"/>
        </g>
        <g transform="translate(566,136) rotate(26)">
          <rect x="-8" y="-6" width="16" height="12" rx="2" fill="#bef264" stroke="#65a30d" stroke-width="1.2"/>
          <rect x="-4" y="-3" width="8" height="6" rx="1" fill="#ea580c"/>
        </g>
        <polygon points="314,214 470,248 626,214 606,204 470,233 334,204" fill="${mossBright}"/>
        <polygon points="314,214 470,248 470,266 314,232" fill="${stoneMid}"/>
        <polygon points="626,214 470,248 470,266 626,232" fill="${stoneDeep}"/>
        <g transform="translate(316,223)">
          <polygon points="-14,-8 6,-16 14,-8 14,10 -14,10" fill="${stoneDark}"/>
          <circle cx="-2" cy="1" r="5" fill="${stoneDeep}" stroke="${stoneLit}" stroke-width="1.2"/>
          <line x1="18" y1="-4" x2="18" y2="12" stroke="${stoneDeep}" stroke-width="2"/>
          <line x1="23" y1="-3" x2="23" y2="13" stroke="${stoneDeep}" stroke-width="2"/>
          <line x1="28" y1="-2" x2="28" y2="14" stroke="${stoneDeep}" stroke-width="2"/>
        </g>
        <g transform="translate(624,223)">
          <polygon points="14,-8 -6,-16 -14,-8 -14,10 14,10" fill="${stoneDeep}"/>
          <circle cx="2" cy="1" r="5" fill="#1f2428" stroke="${stoneMid}" stroke-width="1.2"/>
          <line x1="-18" y1="-4" x2="-18" y2="12" stroke="#1f2428" stroke-width="2"/>
          <line x1="-23" y1="-3" x2="-23" y2="13" stroke="#1f2428" stroke-width="2"/>
          <line x1="-28" y1="-2" x2="-28" y2="14" stroke="#1f2428" stroke-width="2"/>
        </g>
        <g fill="${d ? '#a7f3d0' : '#d9f99d'}" opacity="0.72">
          <g transform="translate(384,130) scale(0.78)">
            <ellipse cx="-6" cy="0" rx="5" ry="2.2"/><ellipse cx="6" cy="0" rx="5" ry="2.2"/>
            <ellipse cx="0" cy="-6" rx="2.2" ry="5"/><ellipse cx="0" cy="6" rx="2.2" ry="5"/>
          </g>
          <g transform="translate(556,130) scale(0.78)">
            <ellipse cx="-6" cy="0" rx="5" ry="2.2"/><ellipse cx="6" cy="0" rx="5" ry="2.2"/>
            <ellipse cx="0" cy="-6" rx="2.2" ry="5"/><ellipse cx="0" cy="6" rx="2.2" ry="5"/>
          </g>
          <g transform="translate(470,250) scale(0.75)">
            <ellipse cx="-6" cy="0" rx="5" ry="2.2"/><ellipse cx="6" cy="0" rx="5" ry="2.2"/>
            <ellipse cx="0" cy="-6" rx="2.2" ry="5"/><ellipse cx="0" cy="6" rx="2.2" ry="5"/>
          </g>
        </g>
        <g transform="translate(470,56)">
          <polygon points="-24,18 0,6 24,18 0,30" fill="${mossBright}"/>
          <polygon points="-14,12 0,4 14,12 14,24 -14,24" fill="${towerR}"/>
          <polygon points="-14,12 0,19 0,24 -14,24" fill="${towerL}"/>
          <polygon points="-12,11 0,-5 12,11 0,16" fill="#f43f5e"/>
          <polygon points="0,-5 12,11 0,16" fill="#be123c"/>
          <line x1="0" y1="-5" x2="0" y2="-32" stroke="#fda4af" stroke-width="1.8"/>
          <path class="y32-anim-flag" d="M0,-31 C16,-25 32,-26 48,-17 C32,-19 16,-15 0,-18 Z" fill="#ef4444"/>
        </g>
        <g class="y32-anim-float" transform="translate(430,86)" filter="url(#htGlow)">
          <polygon points="0,-13 4.5,-1 -4.5,-1" fill="#ffffff"/>
          <polygon points="0,-13 4.5,-1 0,-1" fill="#5eead4" opacity="0.45"/>
          <circle cx="0" cy="-14.5" r="2.2" fill="#ffffff"/>
          <circle cx="-0.7" cy="-14.5" r="0.45" fill="#0f172a"/>
          <circle cx="0.7" cy="-14.5" r="0.45" fill="#0f172a"/>
          <polygon points="0,-22.5 3.6,-15 -3.6,-15" fill="#ffffff"/>
        </g>
      </g>

      <!-- Animated Butterflies & Pastel Geometric Birds -->
      <g>
        ${butterflySVG(262, 118, 0.92, '#f472b6', '#fbcfe8', 'y32-anim-flutter-a')}
        ${butterflySVG(666, 98,  0.86, '#38bdf8', '#bae6fd', 'y32-anim-flutter-b')}
        ${butterflySVG(392, 312, 0.72, '#fde047', '#fef08a', 'y32-anim-flutter-b')}
        ${butterflySVG(818, 236, 0.78, '#fda4af', '#ffe4e6', 'y32-anim-flutter-a')}
        ${mvBirdSVG(348, 66,  0.82, '#fb923c', 1, 'y32-anim-flutter-a')}
        ${mvBirdSVG(582, 62,  0.8,  '#a3e635', -1, 'y32-anim-flutter-b')}
        ${mvBirdSVG(694, 126, 0.72, '#c084fc', -1, 'y32-anim-flutter-a')}
        ${mvBirdSVG(238, 86,  0.74, '#7dd3fc', 1, 'y32-anim-flutter-b')}
      </g>

      <!-- Twinkling Wink Sparkles -->
      <g filter="url(#htGlow)">
        ${winkSVG(302, 102, 7.5, '#fef08a', 'y32-anim-wink')}
        ${winkSVG(526, 54,  8.5, '#ffffff', 'y32-anim-wink-2')}
        ${winkSVG(642, 122, 7,   '#5eead4', 'y32-anim-wink-3')}
        ${winkSVG(846, 256, 7.5, '#fda4af', 'y32-anim-wink')}
        ${winkSVG(898, 294, 6,   '#fef08a', 'y32-anim-wink-2')}
        ${winkSVG(422, 368, 6.5, '#bef264', 'y32-anim-wink-3')}
        ${winkSVG(528, 360, 7,   '#ffffff', 'y32-anim-wink')}
        ${winkSVG(276, 336, 6,   '#a7f3d0', 'y32-anim-wink-2')}
        ${winkSVG(470, 146, 5.5, '#fef08a', 'y32-anim-wink-3')}
      </g>

      <!-- Clickable Exam Category Nodes -->
      <a href="#/course/nle1" aria-label="เปิดแผนที่ Compre · NLE 1">
        <g class="y32-tree-node" transform="translate(334,156)">
          <circle cx="0" cy="0" r="34" fill="${d ? '#0f2d3a' : '#ffffff'}" stroke="#5eead4" stroke-width="2.5"/>
          <circle cx="0" cy="0" r="28" fill="none" stroke="${d ? '#1e4252' : '#e2e8f0'}" stroke-width="4.5"/>
          <circle cx="0" cy="0" r="28" fill="none" stroke="#5eead4" stroke-width="4.5"
                  stroke-dasharray="${(176 * comprePct / 100).toFixed(1)} 176" transform="rotate(-90)"/>
          <polygon points="0,-13 10,-5 10,3 -10,3 -10,-5" fill="#5eead4" opacity="0.9"/>
          <rect x="-3" y="-3" width="6" height="6" rx="1" fill="${d ? '#0f2d3a' : '#ffffff'}"/>
          <text x="0" y="16" text-anchor="middle" font-size="10.5" font-weight="700" fill="${textMain}">${comprePct}%</text>
          <rect x="-66" y="40" width="132" height="36" rx="10" fill="${pillBg}" stroke="${pillStr}" stroke-width="1.2"/>
          <text x="0" y="55" text-anchor="middle" font-size="11.5" font-weight="700" fill="${textMain}">Compre · NLE 1</text>
          <text x="0" y="69" text-anchor="middle" font-size="9.5" fill="${textSub}">แผนที่ปราสาท 14 บท</text>
        </g>
      </a>

      <a href="#/course/y32" aria-label="เปิดหน้า Final Year 3/2">
        <g class="y32-tree-node" transform="translate(606,156)">
          <circle cx="0" cy="0" r="42" fill="#fb923c" opacity="0.22" class="y32-anim-pulse"/>
          <circle cx="0" cy="0" r="35" fill="${d ? '#231636' : '#ffffff'}" stroke="#fb923c" stroke-width="2.8"/>
          <circle cx="0" cy="0" r="29" fill="none" stroke="${d ? '#3b2654' : '#fde68a'}" stroke-width="4.5"/>
          <circle cx="0" cy="0" r="29" fill="none" stroke="#fb923c" stroke-width="4.5"
                  stroke-dasharray="${(182 * y32Pct / 100).toFixed(1)} 182" transform="rotate(-90)"/>
          <polygon points="0,-14 3.5,-6 11,-4 3.5,-2 0,6 -3.5,-2 -11,-4 -3.5,-6" fill="#fb923c"/>
          <text x="0" y="16" text-anchor="middle" font-size="10.5" font-weight="700" fill="${textMain}">${y32Pct}%</text>
          <rect x="16" y="-38" width="38" height="16" rx="8" fill="#f97316"/>
          <text x="35" y="-26.5" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">NEW</text>
          <rect x="-72" y="41" width="144" height="36" rx="10" fill="${pillBg}" stroke="#fb923c" stroke-width="1.4"/>
          <text x="0" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="${textMain}">Final Year 3/2</text>
          <text x="0" y="70" text-anchor="middle" font-size="9.5" fill="#fb923c">หอประตู 6–7 บท ›</text>
        </g>
      </a>

      <a href="#/kissnie" aria-label="เปิด Atlas & Tools">
        <g class="y32-tree-node" transform="translate(186,174)">
          <circle cx="0" cy="0" r="25" fill="${d ? '#132a36' : '#ffffff'}" stroke="#38bdf8" stroke-width="2"/>
          <polygon points="0,-11 10,0 0,11 -10,0" fill="none" stroke="#38bdf8" stroke-width="2"/>
          <circle cx="0" cy="0" r="3" fill="#38bdf8"/>
          <rect x="-54" y="30" width="108" height="32" rx="9" fill="${pillBg}" stroke="${pillStr}" stroke-width="1"/>
          <text x="0" y="44" text-anchor="middle" font-size="10.5" font-weight="700" fill="${textMain}">Atlas &amp; Tools</text>
          <text x="0" y="56" text-anchor="middle" font-size="8.8" fill="${textSub}">แผนที่ระบบ &amp; Pokedrug</text>
        </g>
      </a>

      <a href="#/quiz" aria-label="เปิด Quiz & Mock">
        <g class="y32-tree-node" transform="translate(744,164)">
          <circle cx="0" cy="0" r="25" fill="${d ? '#271e38' : '#ffffff'}" stroke="#c084fc" stroke-width="2"/>
          <rect x="-7" y="-9" width="14" height="18" rx="2.5" fill="none" stroke="#c084fc" stroke-width="2"/>
          <line x1="-4" y1="-3" x2="4" y2="-3" stroke="#c084fc" stroke-width="1.6"/>
          <line x1="-4" y1="2" x2="4" y2="2" stroke="#c084fc" stroke-width="1.6"/>
          <rect x="-54" y="30" width="108" height="32" rx="9" fill="${pillBg}" stroke="${pillStr}" stroke-width="1"/>
          <text x="0" y="44" text-anchor="middle" font-size="10.5" font-weight="700" fill="${textMain}">Quiz &amp; Mock</text>
          <text x="0" y="56" text-anchor="middle" font-size="8.8" fill="${textSub}">คลังข้อสอบ &amp; ทวนจุดอ่อน</text>
        </g>
      </a>

      ${opts && opts.y41Show ? `<a href="#/course/y41" aria-label="เปิดหน้า ปี 4/01">
        <g class="y32-tree-node" transform="translate(470,300)">
          <circle cx="0" cy="0" r="30" fill="#f43f5e" opacity="0.2" class="y32-anim-pulse"/>
          <circle cx="0" cy="0" r="25" fill="${d ? '#2a1420' : '#ffffff'}" stroke="#f43f5e" stroke-width="2.4"/>
          <circle cx="0" cy="0" r="20" fill="none" stroke="${d ? '#4c1d2b' : '#fecdd3'}" stroke-width="3.6"/>
          <circle cx="0" cy="0" r="20" fill="none" stroke="#f43f5e" stroke-width="3.6"
                  stroke-dasharray="${(126 * y41Pct / 100).toFixed(1)} 126" transform="rotate(-90)"/>
          <path d="M-7,-6 V-1 A7,7 0 0 0 7,-1 V-6 M0,6 V9 A4,4 0 0 0 8,9" fill="none" stroke="#f43f5e" stroke-width="1.8" stroke-linecap="round"/>
          <circle cx="8" cy="7" r="2" fill="#f43f5e"/>
          <text x="0" y="-9" text-anchor="middle" font-size="7.5" font-weight="700" fill="${textMain}">${y41Pct}%</text>
          <rect x="-62" y="30" width="124" height="32" rx="9" fill="${pillBg}" stroke="#f43f5e" stroke-width="1.3"/>
          <text x="0" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="${textMain}">ปี 4/01</text>
          <text x="0" y="56" text-anchor="middle" font-size="8.8" fill="#f43f5e">Med · Surg · Ped ›</text>
        </g>
      </a>` : `<g class="y32-tree-node" transform="translate(470,178)" opacity="0.88">
        <circle cx="0" cy="0" r="23" fill="${d ? 'rgba(15, 42, 36, 0.72)' : 'rgba(255, 255, 255, 0.72)'}"
                stroke="${d ? '#6ee7b7' : '#34d399'}" stroke-width="1.6" stroke-dasharray="4 3"/>
        <path d="M-6,0 L6,0 M0,-6 L0,6" stroke="${textSub}" stroke-width="2" stroke-linecap="round"/>
        <rect x="-56" y="28" width="112" height="24" rx="8" fill="${pillBg}" stroke="${pillStr}" stroke-width="1"/>
        <text x="0" y="43.5" text-anchor="middle" font-size="9.5" font-weight="600" fill="${textSub}">หมวดสอบในอนาคต</text>
      </g>`}
    </svg>`;
  }

  function renderHomeTreeHeroHTML(opts) {
    const o = opts || {};
    const totD = Number(o.totD) || 0;
    const totN = Number(o.totN) || 0;
    const tot4 = Number(o.tot4) || 0;
    const allPct = Number(o.comprePct) || 0;
    return `<div class="hero home-hero mv-citadel-hero y32-tree-hero">
      <div class="mv-citadel-top">
        <h1>nannie study world</h1>
        <div class="mv-citadel-stat">
          <span>Compre <b>${totD}/${totN}</b> กล่อง (<b>${allPct}%</b>)</span>
          <span>· มั่นใจ <b>${tot4}</b></span>
          ${o.bkWarn || ''}
        </div>
      </div>
      ${renderHomeTreeSVG(o)}
      <div class="mv-citadel-leg">
        <span>แตะกิ่งบนต้นไม้ใหญ่เพื่อเข้าสู่หมวด <b>Compre · NLE 1</b> หรือ <b>Final Year 3/2</b>${o.y41Show ? ' หรือ <b>ปี 4/01</b>' : ''}</span>
      </div>
    </div>`;
  }

  function portalInnerArt(artType, cx, cy) {
    if (artType === 'pinkCylinder') {
      return `
        <rect x="${cx-26}" y="${cy-46}" width="52" height="92" fill="#2c3347"/>
        <circle cx="${cx}" cy="${cy-10}" r="18" fill="#fb7185"/>
        <rect x="${cx-18}" y="${cy-10}" width="36" height="44" fill="#f9a8d4" opacity="0.88"/>
        <polygon points="${cx-8},${cy+8} ${cx+8},${cy+8} ${cx+8},${cy+44} ${cx-8},${cy+44}" fill="#7e22ce"/>
        <polygon points="${cx-10},${cy-14} ${cx+6},${cy-2} ${cx},${cy+4} ${cx-16},${cy-8}" fill="#9333ea" stroke="#fff" stroke-width="0.9"/>
        <polygon points="${cx-14},${cy-28} ${cx-10},${cy-24} ${cx-14},${cy-20} ${cx-18},${cy-24}" fill="#ffffff"/>
        <polygon points="${cx+14},${cy-26} ${cx+17},${cy-23} ${cx+14},${cy-20} ${cx+11},${cy-23}" fill="#ffffff"/>
      `;
    }
    if (artType === 'goldStairs') {
      return `
        <rect x="${cx-26}" y="${cy-46}" width="52" height="92" fill="#e2e8f0"/>
        <polygon points="${cx-22},${cy+16} ${cx+4},${cy-10} ${cx+18},${cy+4} ${cx-8},${cy+30}" fill="#fde047" stroke="#1e293b" stroke-width="0.9"/>
        <polygon points="${cx-2},${cy-18} ${cx+20},${cy-4} ${cx+20},${cy+34} ${cx-2},${cy+20}" fill="#f472b6" opacity="0.85"/>
        <polyline points="${cx-16},${cy+26} ${cx-10},${cy+20} ${cx-10},${cy+14} ${cx-4},${cy+8} ${cx-4},${cy+2} ${cx+4},${cy-6}" fill="none" stroke="#38bdf8" stroke-width="3.2"/>
        <rect x="${cx-14}" y="${cy-26}" width="18" height="14" fill="none" stroke="#a855f7" stroke-width="1.6"/>
      `;
    }
    if (artType === 'cyanArch') {
      return `
        <rect x="${cx-26}" y="${cy-46}" width="52" height="92" fill="#cbd5e1"/>
        <path d="M${cx-18},${cy+38} V${cy-6} A18,18 0 0 1 ${cx+18},${cy-6} V${cy+38} Z" fill="#1e3a8a" stroke="#fff" stroke-width="1.2"/>
        <path d="M${cx-10},${cy+38} V${cy+2} A10,10 0 0 1 ${cx+10},${cy+2} V${cy+38} Z" fill="#0f172a"/>
        <polygon points="${cx},${cy-4} ${cx+7},${cy+6} ${cx},${cy+16} ${cx-7},${cy+6}" fill="#fef08a"/>
        <path d="M${cx-20},${cy-14} Q${cx},${cy-30} ${cx+20},${cy-14}" fill="none" stroke="#38bdf8" stroke-width="2.4"/>
      `;
    }
    if (artType === 'coralTemple') {
      return `
        <rect x="${cx-26}" y="${cy-46}" width="52" height="92" fill="#311c36"/>
        <circle cx="${cx}" cy="${cy-14}" r="14" fill="#fb923c"/>
        <polygon points="${cx-20},${cy+8} ${cx},${cy-4} ${cx+20},${cy+8} ${cx+20},${cy+42} ${cx-20},${cy+42}" fill="#f472b6"/>
        <polygon points="${cx-20},${cy+8} ${cx},${cy+18} ${cx},${cy+42} ${cx-20},${cy+42}" fill="#be185d"/>
        <path d="M${cx-6},${cy+42} V${cy+22} A6,6 0 0 1 ${cx+6},${cy+22} V${cy+42} Z" fill="#fde047"/>
      `;
    }
    if (artType === 'emeraldSpire') {
      return `
        <rect x="${cx-26}" y="${cy-46}" width="52" height="92" fill="#0f2e2b"/>
        <polygon points="${cx},${cy-30} ${cx+14},${cy-4} ${cx-14},${cy-4}" fill="#34d399"/>
        <polygon points="${cx-14},${cy-4} ${cx+14},${cy-4} ${cx+14},${cy+40} ${cx-14},${cy+40}" fill="#0d9488"/>
        <polygon points="${cx-14},${cy-4} ${cx},${cy+4} ${cx},${cy+40} ${cx-14},${cy+40}" fill="#5eead4" opacity="0.75"/>
        <circle cx="${cx}" cy="${cy-33}" r="3.5" fill="#fef08a"/>
      `;
    }
    if (artType === 'violetMonolith') {
      return `
        <rect x="${cx-26}" y="${cy-46}" width="52" height="92" fill="#1e1b4b"/>
        <polygon points="${cx-16},${cy-12} ${cx},${cy-22} ${cx+16},${cy-12} ${cx+16},${cy+38} ${cx-16},${cy+38}" fill="#7c3aed"/>
        <polygon points="${cx-16},${cy-12} ${cx},${cy-2} ${cx},${cy+38} ${cx-16},${cy+38}" fill="#c084fc"/>
        <polyline points="${cx-18},${cy+18} ${cx},${cy+8} ${cx+18},${cy+18}" fill="none" stroke="#f0abfc" stroke-width="2.4"/>
        <circle cx="${cx}" cy="${cy-28}" r="4" fill="#e879f9"/>
      `;
    }
    return `
      <rect x="${cx-26}" y="${cy-46}" width="52" height="92" fill="#0f2338"/>
      <circle cx="${cx}" cy="${cy-8}" r="16" fill="none" stroke="#5eead4" stroke-width="1.8"/>
      <circle cx="${cx}" cy="${cy-8}" r="8" fill="#2dd4bf" opacity="0.8"/>
      <polygon points="${cx-18},${cy+18} ${cx},${cy+8} ${cx+18},${cy+18} ${cx+18},${cy+42} ${cx-18},${cy+42}" fill="#0284c7"/>
      <polygon points="${cx-18},${cy+18} ${cx},${cy+26} ${cx},${cy+42} ${cx-18},${cy+42}" fill="#38bdf8"/>
    `;
  }

  function renderSanctumSVG(items, selectedId) {
    const d = isDarkTheme();
    const n = items.length;
    const bgTop = d ? '#060812' : '#d6e3f5';
    const bgMid = d ? '#11162b' : '#e6eef9';
    const bgBot = d ? '#23202e' : '#f3f1e8';
    const pillarL = d ? '#222b3e' : '#9fb2cc';
    const pillarR = d ? '#151b2a' : '#859bb8';
    const mistCol = d ? '#d6c28f' : '#fde68a';
    const textMain = d ? '#f8fafc' : '#0f172a';
    const textSub  = d ? '#94a3b8' : '#475569';
    const frameOut = d ? '#1e2438' : '#334155';
    const frameIn  = d ? '#0c101d' : '#1e293b';

    const avgPct = n ? Math.round(items.reduce((s, c) => s + (c.pct || 0), 0) / n) : 0;

    const portalsSVG = items.map((ch, i) => {
      const t = n === 1 ? 0.5 : i / (n - 1);
      const angle = (t - 0.5) * Math.PI * 0.86;
      const cx = 470 + Math.sin(angle) * 392;
      const cy = 280 - Math.cos(angle) * 144;
      const scale = n === 7 ? (0.86 + Math.cos(angle) * 0.14) : (0.9 + Math.cos(angle) * 0.14);
      const pct = ch.pct || 0;
      const isSel = selectedId === ch.id;
      const clipId = `y32pclip_${ch.id}`;
      const inner = `
        <g class="y32-portal-card${isSel ? ' is-active' : ''}" data-portal="${esc(ch.id)}" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${scale.toFixed(3)})">
          <defs>
            <clipPath id="${clipId}">
              <polygon points="0,-46 25,-26 25,26 0,46 -25,26 -25,-26"/>
            </clipPath>
          </defs>
          <ellipse cx="0" cy="24" rx="34" ry="44" fill="${ch.glow}" opacity="${isSel ? '0.42' : (d ? '0.18' : '0.14')}" filter="url(#y32Glow)"/>
          <g stroke="${isSel ? ch.color : (d ? '#e2e8f0' : '#475569')}" stroke-width="${isSel ? '1.4' : '0.9'}" fill="none" opacity="${isSel ? '0.95' : '0.6'}">
            <polygon points="0,-60 36,-33 36,33 0,60 -36,33 -36,-33"/>
            <path d="M-36,-42 Q-28,-48 -20,-42 M20,-42 Q28,-48 36,-42"/>
            <path d="M-36,42 Q-28,48 -20,42 M20,42 Q28,48 36,42"/>
            <line x1="-42" y1="-22" x2="-42" y2="22" opacity="0.5"/>
            <line x1="42" y1="-22" x2="42" y2="22" opacity="0.5"/>
            <circle cx="-30" cy="-54" r="1.8"/><circle cx="30" cy="-54" r="1.8"/>
            <circle cx="0" cy="-68" r="2.2" fill="${ch.color}" stroke="none"/>
          </g>
          <polygon points="0,-54 32,-30 32,30 0,54 -32,30 -32,-30" fill="${frameOut}" stroke="${isSel ? ch.color : '#475569'}" stroke-width="1.3"/>
          <polygon points="0,-49 28,-28 28,28 0,49 -28,28 -28,-28" fill="${frameIn}"/>
          <g clip-path="url(#${clipId})">${portalInnerArt(ch.art, 0, 0)}</g>
          <polygon points="0,-46 11,-36 0,-26 -11,-36" fill="#ffffff" stroke="${frameIn}" stroke-width="1.2"/>
          <text x="0" y="-32.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">${esc(ch.roman)}</text>
          <rect x="-26" y="64" width="52" height="4.5" rx="2.2" fill="${d ? '#1e293b' : '#cbd5e1'}"/>
          <rect x="-26" y="64" width="${(52 * pct / 100).toFixed(1)}" height="4.5" rx="2.2" fill="${ch.color}"/>
          <text x="0" y="81" text-anchor="middle" font-size="11" font-weight="700" fill="${textMain}">${esc(ch.title)}</text>
          <text x="0" y="93" text-anchor="middle" font-size="9" fill="${ch.color}">${pct}%</text>
        </g>`;
      return ch.href ? `<a href="${esc(ch.href)}">${inner}</a>` : inner;
    }).join('');

    return `<svg class="y32-sanctum-svg" viewBox="0 0 940 500" aria-label="Final Year 3/2 Sanctum — หอประตูบทเรียนและน้อง TAN">
      <defs>
        <linearGradient id="y32Bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${bgTop}"/>
          <stop offset="68%" stop-color="${bgMid}"/>
          <stop offset="100%" stop-color="${bgBot}"/>
        </linearGradient>
        <radialGradient id="y32Mist" cx="50%" cy="88%" r="52%">
          <stop offset="0%" stop-color="${mistCol}" stop-opacity="${d ? '0.28' : '0.42'}"/>
          <stop offset="100%" stop-color="${mistCol}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="y32CyanAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#5eead4" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#5eead4" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="tanHatL" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#e0f2fe"/>
        </linearGradient>
        <linearGradient id="tanHatR" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#bae6fd"/><stop offset="100%" stop-color="#5eead4"/>
        </linearGradient>
        <filter id="y32Glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="8"/>
        </filter>
        <filter id="y32Soft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <rect width="940" height="500" fill="url(#y32Bg)"/>
      <rect width="940" height="500" fill="url(#y32Mist)"/>

      <g opacity="${d ? '0.68' : '0.45'}">
        <rect x="64" y="0" width="22" height="440" fill="${pillarL}"/>
        <rect x="86" y="0" width="12" height="440" fill="${pillarR}"/>
        <rect x="842" y="0" width="12" height="440" fill="${pillarL}"/>
        <rect x="854" y="0" width="22" height="440" fill="${pillarR}"/>
        <rect x="336" y="0" width="16" height="390" fill="${pillarL}" opacity="0.55"/>
        <rect x="588" y="0" width="16" height="390" fill="${pillarR}" opacity="0.55"/>
        <polygon points="150,415 166,407 182,415 182,500 150,500" fill="${pillarR}" opacity="0.65"/>
        <polygon points="150,415 166,423 166,500 150,500" fill="${pillarL}" opacity="0.65"/>
        <polygon points="758,415 774,407 790,415 790,500 758,500" fill="${pillarR}" opacity="0.65"/>
        <polygon points="758,415 774,423 774,500 758,500" fill="${pillarL}" opacity="0.65"/>
      </g>

      <!-- Sacred Geometry Astrolabe -->
      <g transform="translate(470,256)" opacity="${d ? '0.88' : '0.72'}">
        <circle cx="0" cy="0" r="108" fill="none" stroke="#fb7185" stroke-width="1.4" opacity="0.22" filter="url(#y32Glow)"/>
        <g class="y32-anim-spin">
          <circle cx="0" cy="0" r="98" fill="none" stroke="#f97316" stroke-width="1.5" stroke-dasharray="36 12 6 12"/>
          <circle cx="0" cy="0" r="88" fill="none" stroke="#fb923c" stroke-width="0.9" opacity="0.65"/>
          <g stroke="#fb923c" stroke-width="1.4">
            <line x1="0" y1="-98" x2="0" y2="-84"/><line x1="0" y1="84" x2="0" y2="98"/>
            <line x1="-98" y1="0" x2="-84" y2="0"/><line x1="84" y1="0" x2="98" y2="0"/>
            <line x1="-69" y1="-69" x2="-59" y2="-59"/><line x1="59" y1="59" x2="69" y2="69"/>
            <line x1="69" y1="-69" x2="59" y2="-59"/><line x1="-59" y1="59" x2="-69" y2="69"/>
          </g>
          <polygon points="0,-105 5,-98 0,-91 -5,-98" fill="#fed7aa"/>
        </g>
        <g class="y32-anim-spin-rev">
          <circle cx="0" cy="0" r="56" fill="none" stroke="#f97316" stroke-width="1.8" opacity="0.85"/>
          <polygon points="0,-56 48,28 -48,28" fill="none" stroke="#fb923c" stroke-width="1" opacity="0.5"/>
          <polygon points="0,56 48,-28 -48,-28" fill="none" stroke="#fb923c" stroke-width="1" opacity="0.5"/>
        </g>
        <text x="0" y="-4" text-anchor="middle" font-size="11" font-weight="700" fill="#fed7aa" letter-spacing="1.4" opacity="0.85">FINAL Y3/2</text>
        <text x="0" y="15" text-anchor="middle" font-size="17" font-weight="800" fill="${d ? '#ffffff' : '#9a3412'}">${avgPct}%</text>
      </g>

      <!-- Wink Sparkles & Butterflies -->
      <g filter="url(#y32Soft)">
        ${winkSVG(224, 96,  6.5, '#fef08a', 'y32-anim-wink')}
        ${winkSVG(716, 94,  6.5, '#5eead4', 'y32-anim-wink-2')}
        ${winkSVG(372, 344, 5.5, '#ffffff', 'y32-anim-wink-3')}
        ${winkSVG(568, 348, 5.5, '#f9a8d4', 'y32-anim-wink')}
        ${butterflySVG(320, 326, 0.7, '#5eead4', '#bae6fd', 'y32-anim-flutter-a')}
        ${butterflySVG(622, 322, 0.68, '#f472b6', '#fbcfe8', 'y32-anim-flutter-b')}
      </g>

      ${portalsSVG}

      <!-- Centerpiece: Cyan Staircase + น้อง TAN -->
      <g transform="translate(470,404)">
        <polygon points="-145,56 -72,22 0,56 -72,90" fill="${d ? '#2b3e4f' : '#94b8c7'}" opacity="0.85"/>
        <polygon points="145,56 72,22 0,56 72,90" fill="${d ? '#1f2e3d' : '#7ba2b3'}" opacity="0.85"/>
        <polygon points="-145,56 -72,90 -72,115 -145,82" fill="${d ? '#1a2533' : '#648a9c'}" opacity="0.85"/>
        <polygon points="145,56 72,90 72,115 145,82" fill="${d ? '#131b26' : '#53778a'}" opacity="0.85"/>

        <polygon points="0,-24 38,-6 0,12 -38,-6" fill="#67e8f9"/>
        <polygon points="-38,-6 0,12 0,98 -38,80" fill="#22d3ee"/>
        <polygon points="38,-6 0,12 0,98 38,80" fill="#0891b2"/>
        <g fill="#a5f3fc">
          <polygon points="-58,36 -38,26 -24,33 -44,43"/>
          <polygon points="-50,28 -30,18 -16,25 -36,35"/>
          <polygon points="-42,20 -22,10 -8,17 -28,27"/>
          <polygon points="-34,12 -14,2 0,9 -20,19"/>
        </g>
        <g fill="#0e7490">
          <polygon points="-58,36 -44,43 -44,50 -58,43"/>
          <polygon points="-50,28 -36,35 -36,42 -50,35"/>
          <polygon points="-42,20 -28,27 -28,34 -42,27"/>
          <polygon points="-34,12 -20,19 -20,26 -34,19"/>
        </g>

        <circle cx="0" cy="-34" r="34" fill="url(#y32CyanAura)" class="y32-anim-pulse"/>

        <g class="y32-anim-float" transform="translate(0,-12)" filter="url(#y32Soft)">
          <ellipse cx="0" cy="1" rx="9" ry="3.6" fill="#083344" opacity="0.45"/>
          <polygon points="0,-26 -11,0 0,0" fill="#ffffff"/>
          <polygon points="0,-26 11,0 0,0" fill="#cffafe"/>
          <polyline points="-10.5,-1 0,0.5 10.5,-1" fill="none" stroke="#5eead4" stroke-width="1.2"/>
          <circle cx="0" cy="-31" r="6.8" fill="#ffffff"/>
          <circle cx="-2.4" cy="-32.2" r="1.05" fill="#0f172a"/>
          <circle cx="2.4" cy="-32.2" r="1.05" fill="#0f172a"/>
          <polygon points="0,-54 -9.5,-36 0,-36" fill="url(#tanHatL)"/>
          <polygon points="0,-54 9.5,-36 0,-36" fill="url(#tanHatR)"/>
        </g>
      </g>

      <g transform="translate(24,26)">
        <text x="0" y="16" font-size="18" font-weight="800" fill="${textMain}" letter-spacing="0.3">Final Year 3/2 · Sanctum</text>
        <text x="0" y="33" font-size="11" fill="${textSub}">น้อง TAN มองซุ้มประตู ${n} บท — แตะที่ซุ้มประตูเพื่อเข้าสู่อ่านเนื้อหา</text>
      </g>
    </svg>`;
  }

  function renderY32Page(viewEl, opts) {
    const o = opts || {};
    const state = o.state || {};
    let count = state.y32SlotCount === 6 ? 6 : 7;
    let selectedId = null;

    function buildItems() {
      const realChapters = Array.isArray(o.chapters) ? o.chapters : [];
      const base = Y32_SLOTS.slice(0, count);
      return base.map((slot, idx) => {
        const real = realChapters[idx];
        if (real) {
          return {
            ...slot,
            id: real.id,
            title: real.short || real.title,
            sub: real.desc || slot.sub,
            pct: real.pct || 0,
            href: real.ready ? `#/${real.id}` : ''
          };
        }
        return { ...slot, pct: 0, href: '' };
      });
    }

    function paint() {
      const items = buildItems();
      const cardsHTML = items.map(it => {
        const active = selectedId === it.id ? ' is-active' : '';
        return `<div class="y32-slot-card${active}" data-slot="${esc(it.id)}" style="--slot-c:${it.color}">
          <div class="y32-slot-head">
            <span class="y32-slot-roman">${esc(it.roman)}</span>
            <span class="y32-slot-pct">${it.pct}%</span>
          </div>
          <div class="y32-slot-title">${esc(it.title)}</div>
          <div class="y32-slot-sub">${esc(it.sub)}</div>
          <div class="y32-slot-bar"><i style="width:${it.pct}%"></i></div>
        </div>`;
      }).join('');

      viewEl.innerHTML = `${o.hideCrumb ? '' : '<div class="crumb"><a href="#/">หน้าหลักต้นไม้ใหญ่</a> / <span>Final Year 3/2</span></div>'}
        <div class="y32-toolbar">
          <div class="y32-toolbar-title">Final Year 3/2 · Sanctum of Portals</div>
          <div class="y32-seg" role="group" aria-label="จำนวนช่องบทเรียน">
            <button type="button" data-cnt="6" class="${count === 6 ? 'on' : ''}">6 บท</button>
            <button type="button" data-cnt="7" class="${count === 7 ? 'on' : ''}">7 บท</button>
          </div>
        </div>
        <div class="y32-sanctum-wrap">${renderSanctumSVG(items, selectedId)}</div>
        <div class="y32-slot-grid">${cardsHTML}</div>
      `;

      viewEl.querySelectorAll('[data-cnt]').forEach(btn => {
        btn.onclick = () => {
          count = Number(btn.dataset.cnt) === 6 ? 6 : 7;
          if (state) {
            state.y32SlotCount = count;
            if (typeof o.save === 'function') o.save();
          }
          paint();
        };
      });

      viewEl.querySelectorAll('[data-portal], [data-slot]').forEach(el => {
        el.onclick = () => {
          const pid = el.dataset.portal || el.dataset.slot;
          const found = items.find(x => x.id === pid);
          if (found && found.href) {
            location.hash = found.href;
            return;
          }
          selectedId = pid;
          paint();
        };
      });
    }

    paint();
  }

  window.Y32_HUB_VIEW = {
    renderHomeTreeHeroHTML,
    renderY32Page
  };
})();
