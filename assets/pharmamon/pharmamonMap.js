/* Pokedrug World Map — Ultra-Detailed Fantasy Cartography × Monument Valley Archipelago + Flying Dragons (v151) */
(function () {
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  const COUNTRIES = [
    { id: 'abx_extra',   sys: 'antimicrobials', name: 'หอคอยเชื้อดื้อยา ICU', short: 'Novel BL/BLI', color: '#a855f7', x: 16.5, y: 29.0, champ: 'caz-avi' },
    { id: 'fungal',      sys: 'antimicrobials', name: 'วิหารต้านรา',          short: 'Antifungals',  color: '#2dd4bf', x: 11.0, y: 49.0, champ: 'ampho-b' },
    { id: 'parasite',    sys: 'antimicrobials', name: 'ด่านปรสิตเขตร้อน',     short: 'Antiparasitic',color: '#f59e0b', x: 25.0, y: 47.0, champ: 'helminth' },
    { id: 'dna_folate',  sys: 'antimicrobials', name: 'เกาะลอย DNA & Folate', short: 'DNA / Folate', color: '#38bdf8', x: 42.5, y: 18.0, champ: 'fq' },
    { id: 'cellwall',    sys: 'antimicrobials', name: 'นครกำแพงเซลล์',        short: 'Cell Wall',    color: '#fb923c', x: 60.2, y: 27.0, champ: 'pen-gv' },
    { id: 'viral',       sys: 'antimicrobials', name: 'ยอดเขาคริสตัลไวรัส',   short: 'Antivirals',   color: '#60a5fa', x: 82.5, y: 23.0, champ: 'acyl' },
    { id: 'protein',     sys: 'antimicrobials', name: 'หุบเขาไรโบโซม 30S/50S',short: 'Protein',      color: '#c084fc', x: 54.0, y: 47.5, champ: 'ag' },
    { id: 'tb',          sys: 'antimicrobials', name: 'ป่ามรกตวัณโรค & เรื้อน',short: 'TB & Leprosy', color: '#10b981', x: 78.8, y: 45.5, champ: 'tb-rif' },
    { id: 'repro_endo',  sys: 'repro_endo',     name: 'สวนกุหลาบฮอร์โมน',     short: 'Repro & Endo', color: '#f472b6', x: 16.8, y: 74.5, champ: 'repro-cocs' },
    { id: 'respiratory', sys: 'respiratory',    name: 'วิหารสายลมหายใจ',      short: 'Respiratory',  color: '#2dd4bf', x: 42.2, y: 72.5, champ: 'resp-beta2' },
    { id: 'cns',         sys: 'cns',            name: 'วิหารดาราประสาท',      short: 'CNS & Psych',  color: '#a78bfa', x: 68.2, y: 73.5, champ: 'cns-pcm' },
    { id: 'msk_immuno',  sys: 'msk_immuno',     name: 'ป้อมกระดูก ภูมิฯ & โลหิต', short: 'MSK · Immuno · Heme', color: '#fb923c', x: 88.5, y: 69.5, champ: 'msk-colchicine' },
    { id: 'gi_hepato',   sys: 'gi_hepato',      name: 'อ่าวทางเดินอาหาร & ตับ', short: 'GI & Hepato',  color: '#38bdf8', x: 84.5, y: 87.5, champ: 'gi-ppi' },
    { id: 'derm_eye',    sys: 'derm_eye',       name: 'สวนกระจกผิวหนัง & ดวงตา', short: 'Derm & Eye',   color: '#a3e635', x: 42.0, y: 89.5, champ: 'eye-glaucoma' },
    { id: 'er_anes',     sys: 'er_anes',        name: 'ป้อมกู้ชีพ ER & วิสัญญี', short: 'ER & Anesthesia', color: '#f97316', x: 66.5, y: 90.0, champ: 'er-op-antidote' },
    { id: 'cvs',         sys: 'cvs',            name: 'ป้อมหัวใจ & หลอดเลือด',  short: 'CVS (หัวใจ/ความดัน)', color: '#fb7185', x: 29.0, y: 89.0, champ: 'cvs-enalapril', splitOnly: true },
    { id: 'renal',       sys: 'renal',          name: 'หอคอยไต & ขับปัสสาวะ',   short: 'Renal (ไต/ขับปัสสาวะ)', color: '#38bdf8', x: 54.0, y: 89.0, champ: 'renal-furosemide', splitOnly: true }
  ];
  const COUNTRY_BY_ID = Object.fromEntries(COUNTRIES.map(c => [c.id, c]));

  const FUTURE_CHAPTERS = [
    { code: 'CVS', x: 30.2, y: 89.0 },
    { code: 'Renal', x: 53.5, y: 89.0 }
  ];

  let _uid = 0;

  function isMapDark(state) {
    if (state && (state.pokedrugTheme === 'dark' || state.pokedrugTheme === 'light')) {
      return state.pokedrugTheme === 'dark';
    }
    const dt = document.documentElement.dataset.theme;
    if (dt === 'dark') return true;
    if (dt === 'light') return false;
    return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  function getData() {
    const base = window.PHARMAMON_DATA;
    if (window._pokedrugSplitActive && window.POKEDRUG_SPLIT && base) {
      return window.POKEDRUG_SPLIT.buildSplitData(base);
    }
    return base;
  }

  function getStats(state) {
    const D = getData();
    const pm = (state && state.pharmamon) || {};
    if (!D) return { done: 0, total: 0, pct: 0, knownSet: new Set() };
    const knownSet = new Set();
    D.PHARMAMONS.forEach(p => { if (pm[p.id] && pm[p.id].done) knownSet.add(p.id); });
    const total = D.PHARMAMONS.length;
    const done = knownSet.size;
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0, knownSet };
  }

  function getRecentMastered(state, limit) {
    const D = getData();
    const pm = (state && state.pharmamon) || {};
    if (!D) return [];
    const list = D.PHARMAMONS
      .filter(p => pm[p.id] && pm[p.id].done)
      .sort((a, b) => (pm[b.id].updated || 0) - (pm[a.id].updated || 0));
    return limit ? list.slice(0, limit) : list;
  }

  function getChamp(country, knownSet) {
    const D = getData();
    if (!D) return null;
    const champId = (D.resolveId && D.resolveId(country.champ)) || country.champ;
    const list = D.PHARMAMONS.filter(p => p.group === country.id);
    const done = list.filter(p => knownSet.has(p.id));
    if (done.length) return done.find(p => p.id === champId) || done[0];
    return list.find(p => p.id === champId) || list[0];
  }

  // Generate miniature pine/cypress forest clusters for rich fantasy cartography detail
  function treeCluster(cx, cy, count, col1, col2) {
    let out = '';
    for (let i = 0; i < count; i++) {
      const dx = ((i * 29) % 74) - 37;
      const dy = ((i * 19) % 34) - 17;
      const h = 14 + ((i * 7) % 10);
      const w = 6 + ((i * 3) % 4);
      const x = cx + dx, y = cy + dy;
      out += `<polygon points="${x},${y - h} ${x - w},${y} ${x + w},${y}" fill="${i % 2 ? col1 : col2}" opacity="0.92"/>`;
      out += `<polygon points="${x},${y - h} ${x},${y} ${x + w},${y}" fill="#041218" opacity="0.28"/>`;
    }
    return out;
  }

  // Ultra-Detailed Fantasy Cartography × Monument Valley World SVG + 2 Animated Gliding Dragons!
  function renderArchipelagoSVG(dark, uid) {
    const u = uid || ('pmm' + (++_uid));
    const p = dark ? {
      sky1: '#0b1029', sky2: '#1d2152', sky3: '#184255', sky4: '#0b2533',
      sea1: '#091f2e', sea2: '#0f3644',
      cloud: '#24305e', cloudHi: '#3d5285',
      land1: '#1a5a52', land2: '#277a6b', land3: '#3ba186',
      cliff1: '#1b2b3d', cliff2: '#0e1926',
      citMain: '#f48c7c', citSide: '#d6685c', citDark: '#8c3b38', citTop: '#ffe0d6', dome: '#f2c96b',
      snowL: '#f0f9ff', snowR: '#93c5fd', crystal: '#38bdf8',
      jade1: '#0d5452', jade2: '#10b981', jadeTop: '#e0f2fe',
      water: '#38bdf8', waterHi: '#ccfbf1',
      starOp: 0.85
    } : {
      sky1: '#7ec8e3', sky2: '#a8e0e5', sky3: '#c8f0dd', sky4: '#e2f7ec',
      sea1: '#49a8b8', sea2: '#7bd3d6',
      cloud: '#ffffff', cloudHi: '#e6f7f5',
      land1: '#52b788', land2: '#74c69d', land3: '#95d5b2',
      cliff1: '#5c7c72', cliff2: '#3a544d',
      citMain: '#ff9b85', citSide: '#e07a66', citDark: '#a64d3e', citTop: '#fff0eb', dome: '#e9c46a',
      snowL: '#ffffff', snowR: '#bae6fd', crystal: '#0284c7',
      jade1: '#1f7a73', jade2: '#2a9d8f', jadeTop: '#ffffff',
      water: '#38bdf8', waterHi: '#ffffff',
      starOp: 0.16
    };

    const forests =
      treeCluster(640, 442, 11, '#14532d', '#166534') +
      treeCluster(1185, 456, 12, '#065f46', '#047857') +
      treeCluster(1325, 442, 9, '#064e3b', '#059669') +
      treeCluster(175, 445, 7, '#115e59', '#0f766e') +
      treeCluster(345, 435, 6, '#713f12', '#a16207') +
      treeCluster(665, 622, 7, '#0f766e', '#14b8a6') +
      treeCluster(1090, 620, 7, '#4c1d95', '#6d28d9');

    return `
      <svg class="pm-map-svg" viewBox="0 0 1600 820" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="${u}Sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${p.sky1}"/><stop offset="34%" stop-color="${p.sky2}"/>
            <stop offset="68%" stop-color="${p.sky3}"/><stop offset="100%" stop-color="${p.sky4}"/>
          </linearGradient>
          <radialGradient id="${u}Horizon" cx="56%" cy="46%" r="54%">
            <stop offset="0%" stop-color="#f472b6" stop-opacity="${dark ? 0.22 : 0.1}"/>
            <stop offset="48%" stop-color="#2dd4bf" stop-opacity="${dark ? 0.16 : 0.08}"/>
            <stop offset="100%" stop-color="${p.sea1}" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="${u}Portal" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.96"/>
            <stop offset="45%" stop-color="#38bdf8" stop-opacity="0.72"/>
            <stop offset="100%" stop-color="#6366f1" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="${u}Crys" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.92"/>
            <stop offset="50%" stop-color="#38bdf8" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="${u}Wf" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${p.waterHi}" stop-opacity="0.95"/>
            <stop offset="55%" stop-color="${p.water}" stop-opacity="0.74"/>
            <stop offset="100%" stop-color="${p.water}" stop-opacity="0.04"/>
          </linearGradient>
          <linearGradient id="${u}Mist" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${p.sea1}" stop-opacity="0"/>
            <stop offset="62%" stop-color="${p.sea1}" stop-opacity="0.58"/>
            <stop offset="100%" stop-color="${p.sea1}" stop-opacity="0.94"/>
          </linearGradient>
          <filter id="${u}Glow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="3.5" result="b"/>
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        <!-- Sky, Sea & Atmospheric Glow -->
        <rect width="1600" height="820" fill="url(#${u}Sky)"/>
        <rect width="1600" height="820" fill="url(#${u}Horizon)"/>

        <!-- Fantasy Cartographic Rhumb Lines & Ornate Compass Rose (Upper-Left — Ref Image 1!) -->
        <g stroke="#7dd3fc" stroke-opacity="${dark ? 0.16 : 0.22}" stroke-width="1">
          <line x1="88" y1="88" x2="1600" y2="88"/>
          <line x1="88" y1="88" x2="88" y2="820"/>
          <line x1="88" y1="88" x2="540" y2="540"/>
          <line x1="88" y1="88" x2="820" y2="290"/>
          <line x1="88" y1="88" x2="290" y2="760"/>
          <circle cx="88" cy="88" r="52" fill="none" stroke-dasharray="4 4"/>
          <circle cx="88" cy="88" r="36" fill="none"/>
        </g>
        <g transform="translate(88,88)" opacity="${dark ? 0.72 : 0.8}">
          <polygon points="0,-46 10,-10 46,0 10,10 0,46 -10,10 -46,0 -10,-10" fill="none" stroke="#99f6e4" stroke-width="1.4"/>
          <polygon points="0,-42 6,-6 0,0" fill="#e0f2fe"/><polygon points="0,42 -6,6 0,0" fill="#38bdf8"/>
          <polygon points="42,0 6,6 0,0" fill="#e0f2fe"/><polygon points="-42,0 -6,-6 0,0" fill="#38bdf8"/>
          <circle cx="0" cy="0" r="5" fill="#fbbf24"/>
        </g>

        <!-- Crescent Moon & Starfield -->
        <path d="M1054,50 A28,28 0 1,1 1032,94 A22,22 0 1,0 1054,50 Z" fill="#fef9c3" opacity="${dark ? 0.92 : 0.35}" filter="url(#${u}Glow)"/>
        <g fill="#fef9c3" opacity="${p.starOp}">
          <circle class="pm-mv-star" cx="220" cy="54" r="2.2"/><circle cx="370" cy="40" r="1.4"/>
          <circle class="pm-mv-star" cx="555" cy="36" r="2.4"/><circle cx="775" cy="48" r="1.4"/>
          <circle class="pm-mv-star" cx="1210" cy="46" r="2.2"/><circle cx="1435" cy="68" r="1.6"/>
          <path class="pm-mv-star" d="M495,72 L498,80 L506,83 L498,86 L495,94 L492,86 L484,83 L492,80 Z"/>
          <path class="pm-mv-star" d="M1142,68 L1144,74 L1150,76 L1144,78 L1142,84 L1140,78 L1134,76 L1140,74 Z"/>
        </g>

        <!-- Distant Horizon Mountain Silhouettes & Drifting Clouds -->
        <g fill="${p.cloud}" opacity="0.42" class="pm-mv-cloud">
          <circle cx="150" cy="175" r="72"/><circle cx="240" cy="158" r="92"/><circle cx="330" cy="182" r="64"/>
          <circle cx="780" cy="128" r="78"/><circle cx="880" cy="110" r="98"/><circle cx="980" cy="134" r="68"/>
          <circle cx="1360" cy="182" r="84"/><circle cx="1470" cy="162" r="98"/>
        </g>

        <!-- Subtle Sea Contour Ripples & Tiny Sailing Ships (Fantasy Cartography Detail!) -->
        <g fill="none" stroke="#5eead4" stroke-opacity="0.16" stroke-width="1.2">
          <ellipse cx="790" cy="495" rx="710" ry="278" stroke-dasharray="14 10"/>
          <ellipse cx="790" cy="495" rx="640" ry="242" stroke-dasharray="6 12"/>
        </g>
        <!-- Tiny Cartographic Sailboats on the Sea -->
        <g opacity="0.72">
          <g transform="translate(462,534) scale(0.75)"><path d="M-12,0 L12,0 L8,6 L-8,6 Z" fill="#78350f"/><polygon points="0,-16 10,-2 0,-2" fill="#fef3c7"/><polygon points="-2,-13 -9,-2 -2,-2" fill="#fde68a"/></g>
          <g transform="translate(866,658) scale(0.7)"><path d="M-12,0 L12,0 L8,6 L-8,6 Z" fill="#78350f"/><polygon points="0,-16 10,-2 0,-2" fill="#fef3c7"/></g>
          <g transform="translate(1310,552) scale(0.68)"><path d="M-12,0 L12,0 L8,6 L-8,6 Z" fill="#78350f"/><polygon points="0,-16 10,-2 0,-2" fill="#e0f2fe"/></g>
        </g>

        <!-- 5 Future Expansion Misty Reef Terraces (CVS · Renal · GI · Hemato · MSK/Derm) -->
        <g opacity="0.62">
          <polygon points="415,728 485,696 555,728 485,760" fill="#17384a" stroke="#38bdf8" stroke-opacity="0.45" stroke-dasharray="4 3"/>
          <rect x="481" y="704" width="8" height="18" fill="#38bdf8" opacity="0.55"/><circle cx="485" cy="702" r="3" fill="#fde047"/>
          <polygon points="790,728 860,696 930,728 860,760" fill="#17384a" stroke="#38bdf8" stroke-opacity="0.45" stroke-dasharray="4 3"/>
          <rect x="856" y="704" width="8" height="18" fill="#38bdf8" opacity="0.55"/><circle cx="860" cy="702" r="3" fill="#fde047"/>
          <polygon points="1295,622 1365,590 1435,622 1365,654" fill="#17384a" stroke="#34d399" stroke-opacity="0.45" stroke-dasharray="4 3"/>
          <polygon points="1400,518 1470,488 1535,518 1470,548" fill="#17384a" stroke="#f59e0b" stroke-opacity="0.45" stroke-dasharray="4 3"/>
          <polygon points="1400,388 1470,358 1535,388 1470,418" fill="#17384a" stroke="#c084fc" stroke-opacity="0.45" stroke-dasharray="4 3"/>
        </g>

        <!-- ==================== 1. UPPER-CENTER FLOATING SKY-OBSERVATORY (DNA & Folate) ==================== -->
        <g class="pm-mv-isle">
          <polygon points="576,174 680,248 784,174 738,144 622,144" fill="${p.cliff1}"/>
          <polygon points="576,174 680,248 680,182" fill="#2e2a5c" opacity="0.82"/>
          <polygon points="562,162 680,114 798,162 680,208" fill="${p.land2}"/>
          <polygon points="598,160 680,126 762,160 680,192" fill="${p.land3}"/>
          <!-- Twin Golden Observatory Spires + Helix Energy Arc -->
          <rect x="638" y="84" width="24" height="62" fill="${p.citMain}"/><rect x="662" y="84" width="8" height="62" fill="${p.citSide}"/>
          <polygon points="638,84 650,60 662,84" fill="${p.dome}"/>
          <rect x="698" y="84" width="24" height="62" fill="${p.citMain}"/><rect x="722" y="84" width="8" height="62" fill="${p.citSide}"/>
          <polygon points="698,84 710,60 722,84" fill="${p.dome}"/>
          <path d="M662,114 Q680,98 698,114" fill="none" stroke="#38bdf8" stroke-width="3" filter="url(#${u}Glow)"/>
          <path d="M662,126 Q680,142 698,126" fill="none" stroke="#a855f7" stroke-width="2.2"/>
          <path d="M708,196 L726,192 L736,312 L702,312 Z" fill="url(#${u}Wf)"/>
          <line class="pm-mv-wf" x1="716" y1="198" x2="716" y2="300" stroke="#fff" stroke-width="2.2" stroke-opacity="0.8"/>
        </g>

        <!-- ==================== 2. LEFT GRAND ISLAND (ICU Obsidian Fortress + Fungal Moss + Parasite Cliff) ==================== -->
        <g class="pm-mv-isle-2">
          <!-- Coastal Reefs & Faceted Cliff -->
          <polygon points="54,404 246,678 352,592 472,404 270,484" fill="#1e1b4b"/>
          <polygon points="246,678 352,592 472,404 270,484" fill="#2e2663"/>
          <polygon points="54,404 152,566 246,678 212,494" fill="#0f102b" opacity="0.72"/>
          <polygon points="40,398 176,306 364,310 484,398 380,486 246,506 116,474" fill="#134e54"/>
          <polygon points="74,404 190,332 352,336 448,402 354,470 246,486 138,460" fill="#1d6d6a"/>
          <!-- Jagged Violet Mountain Range Behind ICU Fortress -->
          <polygon points="76,348 134,232 194,348" fill="#271f59"/>
          <polygon points="116,352 178,198 242,352" fill="#312e81"/>
          <polygon points="178,198 242,352 196,360" fill="#4c1d95"/>
          <polygon points="204,346 254,242 308,346" fill="#3b267a"/>
          <!-- Obsidian ICU Citadel + Glowing Arcane Portal -->
          <rect x="166" y="292" width="48" height="64" fill="#241954"/>
          <polygon points="166,292 190,260 214,292" fill="#8b5cf6"/>
          <rect x="182" y="316" width="16" height="40" rx="8" fill="#fbbf24" opacity="0.92"/>
          <circle class="pm-mv-portal" cx="300" cy="316" r="58" fill="url(#${u}Portal)"/>
          <circle cx="300" cy="316" r="24" fill="#38bdf8" opacity="0.88"/>
          <circle cx="300" cy="316" r="13" fill="#ffffff" opacity="0.95"/>
          <path d="M268,350 L268,312 A32,32 0 0 1 332,312 L332,350" fill="none" stroke="#312e81" stroke-width="8"/>
          <!-- Fungal Bioluminescent Sanctuary & Pond -->
          <polygon points="74,424 162,392 226,426 142,460" fill="#2a8c7d"/>
          <rect x="92" y="382" width="22" height="48" fill="#0f5c5c"/><polygon points="92,382 103,364 114,382" fill="#6ee7b7"/>
          <ellipse cx="174" cy="434" rx="32" ry="12" fill="#38bdf8" opacity="0.85"/>
          <ellipse cx="174" cy="434" rx="18" ry="6" fill="#ccfbf1" opacity="0.72"/>
          <!-- Parasite Warm Volcanic-Amber Cliffs & Arch Pavilion -->
          <polygon points="296,422 380,390 442,424 358,458" fill="#c2410c" opacity="0.72"/>
          <rect x="388" y="364" width="20" height="52" fill="#f59e0b"/><polygon points="388,364 398,348 408,364" fill="#fde047"/>
          <path d="M336,432 L336,406 A13,13 0 0 1 362,406 L362,432" fill="none" stroke="#fef3c7" stroke-width="5"/>
          <!-- Cascading Waterfall -->
          <path d="M214,474 Q246,486 274,474 L294,708 L196,708 Z" fill="url(#${u}Wf)"/>
          <line class="pm-mv-wf" x1="230" y1="480" x2="224" y2="696" stroke="#fff" stroke-width="3.2" stroke-opacity="0.82"/>
          <line class="pm-mv-wf" x1="252" y1="482" x2="256" y2="700" stroke="#ccfbf1" stroke-width="2.2" stroke-opacity="0.7"/>
          <ellipse cx="245" cy="706" rx="74" ry="18" fill="${p.cloudHi}" opacity="0.45"/>
        </g>

        <!-- ==================== 3. GRAND RIGHT CONTINENT (Cell Wall Castle + Crystal Glacier + Ribosome + Emerald TB) ==================== -->
        <g>
          <!-- Deep Faceted Cliff Base -->
          <polygon points="518,392 628,588 808,698 1028,724 1268,674 1448,544 1514,400 1266,488 928,524 658,482" fill="${p.cliff1}"/>
          <polygon points="808,698 1028,724 1268,674 1448,544 1514,400 1266,488 928,524" fill="${p.cliff2}"/>
          <!-- Terraced Emerald Continental Plateau -->
          <polygon points="496,386 686,274 1018,242 1388,292 1532,392 1436,506 1218,574 902,590 616,522" fill="${p.land1}"/>
          <polygon points="534,388 712,294 1016,266 1348,310 1484,392 1392,486 1196,546 904,562 646,502" fill="${p.land2}"/>
          <polygon points="586,426 768,376 922,430 766,502 626,480" fill="${p.land3}" opacity="0.68"/>
          <polygon points="1085,416 1280,378 1425,432 1295,506 1126,488" fill="${p.land3}" opacity="0.52"/>

          <!-- Winding Cobblestone Roads connecting Landmarks -->
          <path d="M892,410 Q810,432 760,468 Q830,502 918,510" fill="none" stroke="#fde68a" stroke-opacity="0.38" stroke-width="3" stroke-dasharray="6 5"/>
          <path d="M1030,362 Q1140,390 1236,396" fill="none" stroke="#fde68a" stroke-opacity="0.35" stroke-width="2.6" stroke-dasharray="6 5"/>

          <!-- Jagged Snowy Crystal Glacier Range (Viral) -->
          <g>
            <polygon points="1116,322 1296,62 1478,322" fill="${p.snowR}"/>
            <polygon points="1116,322 1296,62 1296,322" fill="${p.snowL}"/>
            <polygon points="1296,62 1382,190 1296,246" fill="#3b82f6" opacity="0.42"/>
            <polygon points="1328,326 1434,162 1522,346" fill="${p.snowR}"/>
            <polygon points="1328,326 1434,162 1428,338" fill="${p.snowL}"/>
            <circle class="pm-mv-portal" cx="1296" cy="172" r="62" fill="url(#${u}Crys)"/>
            <polygon points="1296,104 1324,158 1296,204 1268,158" fill="${p.crystal}"/>
            <polygon points="1296,104 1324,158 1296,158" fill="#fff" opacity="0.82"/>
            <polygon points="1256,184 1274,148 1288,184" fill="#60a5fa" opacity="0.85"/>
            <polygon points="1304,184 1320,150 1338,184" fill="#38bdf8" opacity="0.85"/>
          </g>

          <!-- Grand Monument Valley Coral-Sandstone Castle Citadel (Cell Wall) -->
          <g>
            <polygon points="794,296 962,238 1138,296 962,352" fill="${p.citTop}"/>
            <polygon points="794,296 962,352 962,370 794,314" fill="${p.citSide}"/>
            <polygon points="1138,296 962,352 962,370 1138,314" fill="${p.citDark}"/>
            <!-- Left Bastion -->
            <rect x="850" y="194" width="48" height="102" fill="${p.citMain}"/><rect x="898" y="194" width="18" height="102" fill="${p.citSide}"/>
            <path d="M862,296 L862,262 A11,11 0 0 1 884,262 L884,296 Z" fill="${p.citDark}"/>
            <path d="M850,194 Q874,154 898,194 Z" fill="${p.dome}"/>
            <line x1="874" y1="158" x2="874" y2="132" stroke="${p.dome}" stroke-width="2.6"/>
            <path class="pm-mv-flag" d="M874,133 Q892,128 906,136 Q892,143 874,141 Z" fill="#f97316"/>
            <!-- Grand Central Keep -->
            <rect x="926" y="142" width="72" height="162" fill="${p.citMain}"/><rect x="998" y="142" width="26" height="162" fill="${p.citSide}"/>
            <path d="M946,304 L946,246 A16,16 0 0 1 978,246 L978,304 Z" fill="${p.citDark}"/>
            <circle cx="962" cy="192" r="10" fill="#5eead4"/>
            <rect x="955" y="218" width="14" height="20" rx="7" fill="#fde047" opacity="0.9"/>
            <path d="M926,142 Q962,88 998,142 Z" fill="${p.dome}"/>
            <line x1="962" y1="92" x2="962" y2="60" stroke="${p.dome}" stroke-width="3"/>
            <path class="pm-mv-flag" d="M962,62 Q986,54 1006,66 Q986,74 962,72 Z" fill="#f97316"/>
            <!-- Right Bastion -->
            <rect x="1034" y="204" width="46" height="92" fill="${p.citMain}"/><rect x="1080" y="204" width="16" height="92" fill="${p.citSide}"/>
            <path d="M1034,204 Q1057,170 1080,204 Z" fill="${p.dome}"/>
            <line x1="1057" y1="174" x2="1057" y2="150" stroke="${p.dome}" stroke-width="2.4"/>
            <path class="pm-mv-flag" d="M1057,151 Q1072,146 1084,154 Q1072,160 1057,158 Z" fill="#f97316"/>
            <!-- Grand Staircase -->
            <polygon points="918,350 974,350 938,410 882,410" fill="${p.citTop}"/>
          </g>

          <!-- Winding Luminous Turquoise Aqueduct River -->
          <path d="M970,350 C1022,380 932,410 972,448 C1012,484 1074,500 1046,564 L992,566 C1016,510 948,496 916,454 C884,412 964,384 926,354 Z" fill="${p.water}"/>
          <path d="M952,358 C992,382 916,412 948,450 C980,486 1038,508 1018,562" fill="none" stroke="${p.waterHi}" stroke-width="3.2" stroke-dasharray="10 8"/>
          <path d="M1006,474 C1062,490 1146,512 1166,558 L1124,564 C1106,524 1044,508 996,496 Z" fill="${p.water}" opacity="0.9"/>

          <!-- Ribosome Multi-Arch Aqueduct Bridge & Lantern Tower -->
          <g>
            <rect x="714" y="416" width="132" height="18" rx="3" fill="${p.citTop}"/>
            <rect x="726" y="434" width="14" height="36" fill="${p.citMain}"/>
            <rect x="772" y="434" width="14" height="36" fill="${p.citMain}"/>
            <rect x="818" y="434" width="14" height="36" fill="${p.citMain}"/>
            <rect x="880" y="488" width="24" height="58" fill="${p.citTop}"/>
            <polygon points="880,488 892,470 904,488" fill="#f97316"/>
            <circle cx="892" cy="504" r="4.5" fill="#fde047"/>
          </g>

          <!-- Neon Emerald TB & Leprosy Pagoda Spires -->
          <g>
            <polygon points="1172,404 1304,364 1434,406 1304,448" fill="${p.jade1}"/>
            <rect x="1226" y="328" width="32" height="82" fill="${p.jade2}"/>
            <path d="M1226,328 Q1242,298 1258,328 Z" fill="${p.jadeTop}"/>
            <circle cx="1242" cy="348" r="5.5" fill="#fb7185"/>
            <rect x="1362" y="340" width="30" height="74" fill="${p.jade2}"/>
            <path d="M1362,340 Q1377,314 1392,340 Z" fill="${p.jadeTop}"/>
            <circle cx="1377" cy="358" r="5" fill="#fde047"/>
          </g>

          <!-- Miniature Fantasy Pine & Cypress Forests -->
          ${forests}

          <!-- Twin Grand Cascading Waterfalls -->
          <path d="M982,562 L1052,560 L1076,782 L962,782 Z" fill="url(#${u}Wf)"/>
          <line class="pm-mv-wf" x1="1002" y1="566" x2="996" y2="768" stroke="#fff" stroke-width="3.2" stroke-opacity="0.84"/>
          <path d="M1120,556 L1178,552 L1206,774 L1104,774 Z" fill="url(#${u}Wf)"/>
          <line class="pm-mv-wf" x1="1140" y1="558" x2="1136" y2="762" stroke="#fff" stroke-width="2.6" stroke-opacity="0.78"/>
        </g>

        <!-- ==================== 4. SOUTHERN ORGAN-SYSTEM SANCTUARIES + CONNECTING SKY BRIDGES ==================== -->
        <g fill="none" stroke="#5eead4" stroke-opacity="0.48" stroke-width="3" stroke-dasharray="8 6">
          <path d="M356,618 Q460,610 536,610"/><path d="M814,610 Q896,612 956,614"/>
        </g>

        <!-- Rose Hormone Dome Sanctuary (Repro/Endo) -->
        <g class="pm-mv-isle">
          <polygon points="102,640 268,726 434,640 370,598 166,598" fill="#5e2144"/>
          <polygon points="86,626 268,558 450,626 268,680" fill="#c04b7c"/>
          <polygon points="134,624 268,574 402,624 268,664" fill="#f472b6" opacity="0.78"/>
          <rect x="248" y="532" width="40" height="60" fill="#831843"/>
          <path d="M248,532 Q268,496 288,532 Z" fill="#fde047"/>
          <rect x="260" y="556" width="16" height="24" rx="8" fill="#fef08a"/>
        </g>

        <!-- Wind-Arch Emerald Sanctuary (Respiratory) -->
        <g class="pm-mv-isle-2">
          <polygon points="516,628 676,714 836,628 774,588 578,588" fill="#134e4a"/>
          <polygon points="500,614 676,550 852,614 676,670" fill="#14b8a6"/>
          <polygon points="546,612 676,564 806,612 676,652" fill="#5eead4" opacity="0.82"/>
          <rect x="656" y="524" width="40" height="58" fill="#0f766e"/>
          <path d="M656,524 Q676,490 696,524 Z" fill="#e0f2fe"/>
          <path d="M666,582 L666,554 A10,10 0 0 1 686,554 L686,582 Z" fill="#ccfbf1"/>
        </g>

        <!-- Astral Violet Observatory (CNS & Psych) -->
        <g class="pm-mv-isle">
          <polygon points="924,632 1094,720 1264,632 1198,590 990,590" fill="#2e1065"/>
          <polygon points="906,618 1094,550 1282,618 1094,674" fill="#6d28d9"/>
          <polygon points="954,616 1094,566 1234,616 1094,656" fill="#a78bfa" opacity="0.78"/>
          <rect x="1072" y="518" width="44" height="62" fill="#4c1d95"/>
          <path d="M1072,518 Q1094,482 1116,518 Z" fill="#fbbf24"/>
          <circle cx="1094" cy="548" r="9" fill="#38bdf8"/>
        </g>

        <!-- ==================== 5. TWO MAJESTIC ANIMATED FLYING DRAGONS IN THE SKY! ==================== -->
        <!-- Dragon 1: Maleficent-Style Obsidian-Purple & Emerald-Flame Dragon (Slowly gliding left -> right) -->
        <g class="pm-dragon-1" pointer-events="none">
          <g transform="translate(0, 112) scale(0.82)">
            <!-- Sweeping Emerald Flame Breath Trail -->
            <path d="M88,18 Q112,10 132,18 Q112,26 88,22 Z" fill="#4ade80" opacity="0.78" filter="url(#${u}Glow)"/>
            <circle cx="122" cy="14" r="3" fill="#bbf7d0"/><circle cx="136" cy="20" r="2.2" fill="#4ade80"/>
            <!-- Long Serpentine Tail -->
            <path d="M-42,16 Q-78,8 -102,24 Q-82,30 -54,24 L-26,22 Z" fill="#1e1b4b"/>
            <!-- Back Wing (Flapping) -->
            <g class="pm-dragon-wing-b">
              <path d="M-12,10 L-44,-34 Q-16,-22 4,-16 L18,-32 Q20,-8 12,12 Z" fill="#312e81" stroke="#4ade80" stroke-width="1" stroke-opacity="0.45"/>
            </g>
            <!-- Muscular Obsidian Body + Violet Belly Scales -->
            <path d="M-38,18 Q-6,4 38,10 Q60,12 74,18 Q56,28 24,26 Q-12,28 -38,18 Z" fill="#0f0e26"/>
            <path d="M-14,22 Q16,28 54,23 Q34,21 -14,22 Z" fill="#7c3aed"/>
            <!-- Horned Dragon Head -->
            <path d="M62,14 L88,16 L84,22 L64,22 Z" fill="#0f0e26"/>
            <path d="M64,14 L52,0 L68,10 Z" fill="#1e1b4b"/><path d="M70,13 L64,2 L75,11 Z" fill="#4c1d95"/>
            <circle cx="77" cy="17" r="2.2" fill="#4ade80"/>
            <!-- Front Wing (Flapping) -->
            <g class="pm-dragon-wing-f">
              <path d="M-2,14 L-32,-44 Q0,-26 22,-18 L40,-38 Q36,-8 18,16 Z" fill="#1e1b4b" stroke="#a78bfa" stroke-width="1.2"/>
              <path d="M-2,14 L-18,-28 M6,14 L22,-18" stroke="#6d28d9" stroke-width="1"/>
            </g>
          </g>
        </g>

        <!-- Dragon 2: Crimson-Gold Sky Dragon (Slowly gliding right -> left across upper sky) -->
        <g class="pm-dragon-2" pointer-events="none">
          <g transform="translate(0, 74) scale(-0.68, 0.68)">
            <path d="M84,18 Q106,12 122,18 Q104,24 84,21 Z" fill="#fbbf24" opacity="0.72" filter="url(#${u}Glow)"/>
            <path d="M-40,16 Q-74,6 -96,22 Q-76,28 -48,22 Z" fill="#991b1b"/>
            <g class="pm-dragon-wing-b">
              <path d="M-10,10 L-38,-32 Q-12,-20 6,-14 L20,-30 Q18,-8 10,12 Z" fill="#b45309"/>
            </g>
            <path d="M-36,18 Q-4,6 38,10 Q58,12 72,18 Q54,26 22,25 Q-12,26 -36,18 Z" fill="#dc2626"/>
            <path d="M-10,22 Q18,27 52,22" fill="none" stroke="#fde047" stroke-width="2.5"/>
            <path d="M60,14 L84,16 L80,22 L62,22 Z" fill="#b91c1c"/>
            <path d="M62,14 L52,2 L68,10 Z" fill="#fbbf24"/>
            <circle cx="74" cy="17" r="2" fill="#fef08a"/>
            <g class="pm-dragon-wing-f">
              <path d="M0,14 L-28,-40 Q2,-24 22,-16 L38,-34 Q34,-8 16,16 Z" fill="#ea580c" stroke="#fde047" stroke-width="1.2"/>
            </g>
          </g>
        </g>

        <!-- Bottom Atmospheric Cloud Mist -->
        <rect x="0" y="690" width="1600" height="130" fill="url(#${u}Mist)"/>
        <g class="pm-mv-cloud-2" fill="${p.cloudHi}" opacity="0.42">
          <circle cx="140" cy="790" r="64"/><circle cx="380" cy="804" r="76"/>
          <circle cx="960" cy="796" r="68"/><circle cx="1320" cy="802" r="78"/>
        </g>
      </svg>`;
  }

  // In-Place Enlarged Monument Valley Sector Diorama SVG
  function renderSectorDioramaSVG(sec) {
    return `
      <svg class="pm-map-svg" viewBox="0 0 1600 820" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="pmZdS" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0b1530"/><stop offset="52%" stop-color="#122b3e"/><stop offset="100%" stop-color="#072c2a"/>
          </linearGradient>
        </defs>
        <rect width="1600" height="820" fill="url(#pmZdS)"/>
        <path d="M1280,78 A28,28 0 1,1 1258,120 A22,22 0 1,0 1280,78 Z" fill="#fef9c3" opacity="0.88"/>
        <rect x="706" y="128" width="188" height="290" fill="#10293c" stroke="${sec.color}" stroke-opacity="0.45"/>
        <path d="M706,128 Q800,52 894,128 Z" fill="${sec.color}" opacity="0.72"/>
        <circle cx="800" cy="212" r="24" fill="none" stroke="#fb7185" stroke-width="5"/>
        <rect x="782" y="278" width="36" height="60" rx="18" fill="#fde047" opacity="0.9"/>
        <polygon points="140,430 570,296 1030,296 1460,430 1290,564 800,650 310,564" fill="#0d2638" stroke="${sec.color}" stroke-opacity="0.6" stroke-width="2"/>
        <polygon points="310,564 800,650 800,722 310,636" fill="#0a1e2e"/>
        <polygon points="800,650 1290,564 1290,636 800,722" fill="#071522"/>
        <polygon points="360,382 800,290 1240,382 800,468" fill="#14374d" stroke="${sec.color}" stroke-opacity="0.45"/>
        <g fill="none" stroke="#fb7185" stroke-width="3.2">
          <circle cx="430" cy="605" r="10"/><circle cx="520" cy="620" r="10"/><circle cx="610" cy="635" r="10"/>
          <circle cx="990" cy="635" r="10"/><circle cx="1080" cy="620" r="10"/><circle cx="1170" cy="605" r="10"/>
        </g>
      </svg>`;
  }

  // 4 Selectable Bottom-Left Head Dock Backgrounds
  function renderDockBgSVG(style) {
    if (style === 'lantern') {
      return `<svg class="pm-dock-grass-svg" viewBox="0 0 300 64" preserveAspectRatio="none"><defs><linearGradient id="dkLn" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1e1b4b"/><stop offset="100%" stop-color="#4c1d95"/></linearGradient></defs><rect width="300" height="64" fill="url(#dkLn)"/><circle cx="44" cy="14" r="2" fill="#fef9c3"/><circle cx="156" cy="10" r="2.2" fill="#fde047"/><circle cx="248" cy="16" r="1.8" fill="#fef9c3"/><rect x="0" y="48" width="300" height="16" fill="#0f172a"/></svg>`;
    }
    if (style === 'crystal') {
      return `<svg class="pm-dock-grass-svg" viewBox="0 0 300 64" preserveAspectRatio="none"><defs><linearGradient id="dkCr" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#083344"/><stop offset="100%" stop-color="#0d9488"/></linearGradient></defs><rect width="300" height="64" fill="url(#dkCr)"/><ellipse cx="150" cy="56" rx="145" ry="12" fill="#5eead4" opacity="0.35"/></svg>`;
    }
    if (style === 'obsidian') {
      return `<svg class="pm-dock-grass-svg" viewBox="0 0 300 64" preserveAspectRatio="none"><rect width="300" height="64" fill="#071521"/><path d="M0,48 L300,48" stroke="#2dd4bf" stroke-opacity="0.45" stroke-width="1.5"/><circle cx="36" cy="56" r="4" fill="none" stroke="#fb7185" stroke-width="1.5"/><circle cx="150" cy="56" r="4" fill="none" stroke="#fb7185" stroke-width="1.5"/><circle cx="264" cy="56" r="4" fill="none" stroke="#fb7185" stroke-width="1.5"/></svg>`;
    }
    return `<svg class="pm-dock-grass-svg" viewBox="0 0 300 64" preserveAspectRatio="none"><defs><linearGradient id="dkMd" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#bbf7d0"/><stop offset="65%" stop-color="#86efac"/><stop offset="100%" stop-color="#4ade80"/></linearGradient></defs><rect width="300" height="64" fill="url(#dkMd)"/><path d="M0,46 Q75,34 150,44 T300,42 L300,64 L0,64 Z" fill="#22c55e" opacity="0.45"/></svg>`;
  }

  function renderStageInner(state, opts) {
    const D = getData();
    const ART = window.PHARMAMON_ART;
    if (!D || !ART) return '';
    const o = opts || {};
    const dark = isMapDark(state);
    const compact = !!o.compact;
    const zoomCountry = o.zoomCountry || null;
    const st = getStats(state);
    const uid = 'pmm' + (++_uid);

    if (zoomCountry && COUNTRY_BY_ID[zoomCountry]) {
      const sec = COUNTRY_BY_ID[zoomCountry];
      const drugs = D.PHARMAMONS.filter(p => p.group === sec.id);
      const done = drugs.filter(p => st.knownSet.has(p.id)).length;
      const topRow = drugs.slice(0, Math.ceil(drugs.length / 2));
      const botRow = drugs.slice(Math.ceil(drugs.length / 2));
      const place = (arr, y) => arr.map((p, i) => {
        const x = arr.length === 1 ? 50 : (18 + (64 * i) / (arr.length - 1));
        const m = st.knownSet.has(p.id);
        return `
          <button type="button" class="pm-zoom-mon ${m ? 'is-done' : ''}" data-pm-mon="${p.id}" style="left:${x}%;top:${y}%">
            <div class="pm-zoom-mon-art">${ART.renderPharmamonSVG(p, { isDark: true, showEmblems: false, showHalo: m })}</div>
            <span class="pm-zoom-mon-lbl">${m ? '✓ ' : ''}${esc(p.name.split('/')[0].trim())}</span>
          </button>`;
      }).join('');

      return `
        <div class="pm-map-stage pm-zoom-stage is-dark" style="--sec-color:${sec.color}">
          ${renderSectorDioramaSVG(sec)}
          <div class="pm-zoom-hud">
            <button type="button" class="pm-map-act pm-zoom-back" data-pm-zoom-exit>← กลับแผนที่ทวีปรวม</button>
            <span class="pm-map-pill" style="font-size:11px;padding:4px 10px">${esc(sec.name)} · ${done}/${drugs.length} จำได้แล้ว</span>
          </div>
          ${place(topRow, 43)}
          ${place(botRow, 66)}
        </div>`;
    }

    const activeCountries = COUNTRIES.filter(c => !c.splitOnly || !!window._pokedrugSplitActive);
    const activeFuture = window._pokedrugSplitActive ? [] : FUTURE_CHAPTERS;
    const nodes = activeCountries.map((sec, idx) => {
      const drugs = D.PHARMAMONS.filter(p => p.group === sec.id);
      const done = drugs.filter(p => st.knownSet.has(p.id)).length;
      const champ = getChamp(sec, st.knownSet);
      return `
        <button type="button" class="pm-champ-node${compact ? ' is-mini' : ''}" data-pm-country="${sec.id}" data-pm-hover="${sec.id}"
          style="left:${sec.x}%;top:${sec.y}%;--sec-color:${sec.color}" title="${esc(sec.name)} (${done}/${drugs.length})">
          <div class="pm-champ-ring ${done === 0 ? 'is-empty' : ''}" style="animation-delay:-${(idx * 0.35).toFixed(2)}s">
            ${champ ? ART.renderPharmamonSVG(champ, { isDark: dark, showEmblems: false, showHalo: false }) : ''}
          </div>
          ${compact ? '' : `
            <span class="pm-champ-badge">
              <span class="pm-champ-dot"></span>
              <span>${esc(sec.short)}</span>
              <span class="pm-champ-cnt">${done}/${drugs.length}</span>
            </span>`}
        </button>`;
    }).join('');

    const futureTags = compact ? '' : activeFuture.map(f =>
      `<span class="pm-future-tag" style="left:${f.x}%;top:${f.y}%">+ ${esc(f.code)}</span>`
    ).join('');

    return `
      <div class="pm-map-stage ${dark ? 'is-dark' : 'is-light'}${compact ? ' is-compact' : ''}" data-pm-stage>
        ${renderArchipelagoSVG(dark, uid)}
        ${nodes}
        ${futureTags}
        ${compact ? '' : '<div class="pm-lens" data-pm-lens></div>'}
      </div>`;
  }

  function renderMapCardHTML(state, opts) {
    const o = opts || {};
    const mode = o.mode || 'dex';
    const st = getStats(state);
    const dark = isMapDark(state);
    const zoomCountry = o.zoomCountry || null;
    const activeCountries = COUNTRIES.filter(c => !c.splitOnly || !!window._pokedrugSplitActive);
    const activeFuture = window._pokedrugSplitActive ? [] : FUTURE_CHAPTERS;
    const openLink = mode === 'home' ? `<a class="pm-map-act" href="#/pokedrug">เปิด Pokedrug ↗</a>` : '';
    return `
      <section class="pm-map-card pm-map-${mode} ${dark ? 'is-dark' : 'is-light'}" data-pm-map-card>
        <div class="pm-map-hd">
          <div class="pm-map-hd-l">
            <span class="pm-map-pill">Pokedrug Fantasy Archipelago · ${activeCountries.length} ประเทศ${activeFuture.length ? ' + ' + activeFuture.length + ' บทในอนาคต' : ' (ครบทุกบท 100%!)'}</span>
            <h3>จำได้แล้ว <b>${st.done}</b> / ${st.total} ตัว (${st.pct}%) <small>· โชว์ตัวแทนสายละ 1 ตัว · ลากเมาส์ชี้เพื่อส่องทุกตัว · คลิกเพื่อซูมเข้าปราสาท</small></h3>
          </div>
          <div class="pm-map-hd-r">
            ${zoomCountry ? `<button type="button" class="pm-map-act" data-pm-zoom-exit>← ภาพรวม</button>` : ''}
            <button type="button" class="pm-map-act" data-pm-map-theme title="สลับธีมกลางคืน/กลางวัน">${dark ? 'Night' : 'Day'}</button>
            <button type="button" class="pm-map-act" data-pm-map-fs title="ขยายแผนที่เต็มจอ">⤢ เต็มจอ</button>
            ${openLink}
          </div>
        </div>
        ${renderStageInner(state, { compact: false, zoomCountry })}
      </section>`;
  }

  function openFullscreenModal(state, opts) {
    const o = opts || {};
    const existing = document.getElementById('pmMapFsModal');
    if (existing) existing.remove();
    const st = getStats(state);
    const dark = isMapDark(state);
    const el = document.createElement('div');
    el.id = 'pmMapFsModal';
    el.className = 'pm-map-fs-backdrop';
    el.innerHTML = `
      <div class="pm-map-fs-box ${dark ? 'is-dark' : 'is-light'}" role="dialog" aria-modal="true">
        <div class="pm-map-fs-bar">
          <div>
            <strong>Pokedrug Fantasy Archipelago</strong>
            <span style="margin-left:8px;opacity:.8;font-size:.82rem">จำได้แล้ว ${st.done} / ${st.total} ตัว (${st.pct}%)</span>
          </div>
          <div style="display:flex;gap:6px;align-items:center">
            <button type="button" class="pm-map-act" data-pm-fs-theme>${dark ? 'Night' : 'Day'}</button>
            <a class="pm-map-act" href="#/pokedrug" data-pm-fs-go>Pokedrug Dex ↗</a>
            <button type="button" class="pm-map-act" data-pm-fs-close>✕ ปิด</button>
          </div>
        </div>
        <div class="pm-map-fs-stage">${renderStageInner(state, { compact: false, zoomCountry: o.zoomCountry || null })}</div>
      </div>`;
    document.body.appendChild(el);
    const close = () => el.remove();
    el.onclick = e => { if (e.target === el) close(); };
    el.querySelector('[data-pm-fs-close]').onclick = close;
    el.querySelector('[data-pm-fs-go]').onclick = close;
    el.querySelector('[data-pm-fs-theme]').onclick = () => {
      if (state) {
        state.pokedrugTheme = isMapDark(state) ? 'light' : 'dark';
        if (o.save) o.save();
        if (o.onThemeChange) o.onThemeChange();
      }
      openFullscreenModal(state, o);
    };
    bindMapCard(el, state, {
      ...o,
      onZoomCountry: cid => openFullscreenModal(state, { ...o, zoomCountry: cid }),
      onPickDrug: id => { close(); if (o.onPickDrug) o.onPickDrug(id); else location.hash = '#/pokedrug'; }
    });
  }

  function bindMapCard(rootEl, state, opts) {
    if (!rootEl) return;
    const o = opts || {};
    const D = getData();
    const ART = window.PHARMAMON_ART;
    const st = getStats(state);

    rootEl.querySelectorAll('[data-pm-map-fs]').forEach(b => {
      b.onclick = () => openFullscreenModal(state, o);
    });
    rootEl.querySelectorAll('[data-pm-map-theme]').forEach(b => {
      b.onclick = () => {
        if (state) {
          state.pokedrugTheme = isMapDark(state) ? 'light' : 'dark';
          if (o.save) o.save();
          if (o.onThemeChange) o.onThemeChange();
        }
      };
    });
    rootEl.querySelectorAll('[data-pm-zoom-exit]').forEach(b => {
      b.onclick = () => {
        if (o.onZoomCountry) o.onZoomCountry(null);
      };
    });
    rootEl.querySelectorAll('[data-pm-mon]').forEach(b => {
      b.onclick = e => {
        e.stopPropagation();
        if (o.onPickDrug) o.onPickDrug(b.dataset.pmMon);
        else location.hash = '#/pokedrug';
      };
    });

    rootEl.querySelectorAll('[data-pm-stage]').forEach(stage => {
      const lens = stage.querySelector('[data-pm-lens]');
      stage.querySelectorAll('[data-pm-hover]').forEach(node => {
        node.onmouseenter = () => {
          const cid = node.dataset.pmHover;
          stage.querySelectorAll('.pm-champ-node').forEach(n => {
            n.classList.toggle('is-hot', n.dataset.pmHover === cid);
            n.classList.toggle('is-dim', n.dataset.pmHover !== cid);
          });
          if (lens && D && ART && COUNTRY_BY_ID[cid]) {
            const sec = COUNTRY_BY_ID[cid];
            const drugs = D.PHARMAMONS.filter(p => p.group === cid);
            const done = drugs.filter(p => st.knownSet.has(p.id)).length;
            lens.style.setProperty('--lens-color', sec.color);
            lens.innerHTML = `
              <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(56,189,248,0.2);padding-bottom:4px">
                <strong style="font-size:11.5px;color:#fff">${esc(sec.name)}</strong>
                <span style="font-family:monospace;font-size:11px;color:${sec.color}">${done}/${drugs.length}</span>
              </div>
              <div class="pm-lens-grid">
                ${drugs.map(p => `<div class="pm-lens-mon ${st.knownSet.has(p.id) ? 'is-done' : ''}">${ART.renderPharmamonSVG(p, { isDark: true, showEmblems: false, showHalo: false })}<span>${esc(p.name.split('/')[0].trim())}</span></div>`).join('')}
              </div>
              <div style="display:flex;justify-content:space-between;font-size:9.5px;color:#38bdf8">
                <span>${drugs.length} ตัวในโซนนี้</span><span>คลิกเพื่อซูมเข้าปราสาท ↗</span>
              </div>`;
            lens.style.left = (sec.x > 56 ? Math.max(2, sec.x - 36) : Math.min(64, sec.x + 7)) + '%';
            lens.style.top = (sec.y > 54 ? Math.max(4, sec.y - 38) : Math.min(50, sec.y - 4)) + '%';
            lens.classList.add('show');
          }
        };
        node.onmouseleave = () => {
          stage.querySelectorAll('.pm-champ-node').forEach(n => { n.classList.remove('is-hot'); n.classList.remove('is-dim'); });
          if (lens) lens.classList.remove('show');
        };
        node.onclick = e => {
          e.stopPropagation();
          const cid = node.dataset.pmCountry;
          if (o.onZoomCountry) o.onZoomCountry(cid);
          else if (o.onPickCountry) o.onPickCountry(cid);
          else location.hash = '#/pokedrug';
        };
      });
    });
  }

  window.PHARMAMON_MAP = {
    COUNTRIES,
    COUNTRY_BY_ID,
    FUTURE_CHAPTERS,
    getStats,
    getRecentMastered,
    isMapDark,
    renderArchipelagoSVG,
    renderSectorDioramaSVG,
    renderDockBgSVG,
    renderStageInner,
    renderMapCardHTML,
    bindMapCard,
    openFullscreenModal
  };
})();
