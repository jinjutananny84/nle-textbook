/* Pokedrug World Map — Monument Valley 2-Island Floating Sky Archipelago (v143) */
(function () {
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  // 8 Countries across the 2 Monument Valley Floating Islands (+ Satellite Islet)
  const COUNTRIES = [
    {
      id: 'abx_extra', name: 'หอคอยเชื้อดื้อยา ICU', island: 'เกาะซ้าย · แดนเงามนตรา',
      color: '#a855f7', badge: { x: 17.5, y: 27.5 },
      spots: [
        { x: 11.8, y: 40.5 }, { x: 16.0, y: 37.5 }, { x: 20.5, y: 39.2 },
        { x: 24.4, y: 42.2 }, { x: 13.5, y: 46.8 }, { x: 18.6, y: 46.5 }, { x: 23.0, y: 48.2 }
      ]
    },
    {
      id: 'fungal', name: 'อาณาจักรต้านรา', island: 'เกาะซ้าย · แดนเงามนตรา',
      color: '#2dd4bf', badge: { x: 10.5, y: 55.0 },
      spots: [
        { x: 9.2, y: 50.8 }, { x: 12.6, y: 53.6 }, { x: 16.2, y: 56.2 }, { x: 11.4, y: 59.5 }
      ]
    },
    {
      id: 'parasite', name: 'แดนปรสิตเขตร้อน', island: 'เกาะซ้าย · แดนเงามนตรา',
      color: '#f59e0b', badge: { x: 25.2, y: 57.5 },
      spots: [
        { x: 22.8, y: 53.5 }, { x: 26.8, y: 53.0 }, { x: 24.6, y: 60.8 }
      ]
    },
    {
      id: 'dna_folate', name: 'เกาะลอย DNA & Folate', island: 'เกาะลอยฟ้าบริวาร',
      color: '#38bdf8', badge: { x: 43.2, y: 12.2 },
      spots: [
        { x: 38.2, y: 20.2 }, { x: 41.8, y: 18.2 }, { x: 45.2, y: 20.4 }, { x: 42.2, y: 23.8 }
      ]
    },
    {
      id: 'cellwall', name: 'นครกำแพงเซลล์', island: 'ทวีปขวา · มหาทวีปแอนติไมโครเบียล',
      color: '#fb923c', badge: { x: 61.5, y: 21.5 },
      spots: [
        { x: 52.8, y: 31.8 }, { x: 56.6, y: 29.2 }, { x: 60.5, y: 27.6 }, { x: 64.5, y: 29.4 }, { x: 68.4, y: 31.6 },
        { x: 51.0, y: 38.2 }, { x: 55.4, y: 36.8 }, { x: 60.2, y: 35.8 }, { x: 65.2, y: 37.0 }, { x: 69.2, y: 38.8 }
      ]
    },
    {
      id: 'viral', name: 'ยอดเขาคริสตัลไวรัส', island: 'ทวีปขวา · ยอดเขาหิมะ',
      color: '#60a5fa', badge: { x: 84.5, y: 16.5 },
      spots: [
        { x: 78.2, y: 27.5 }, { x: 82.6, y: 24.8 }, { x: 87.2, y: 26.8 },
        { x: 76.8, y: 34.8 }, { x: 82.4, y: 33.4 }, { x: 88.4, y: 34.6 }
      ]
    },
    {
      id: 'protein', name: 'หุบเขาไรโบโซม 30S/50S', island: 'ทวีปขวา · หุบเขาน้ำตก',
      color: '#c084fc', badge: { x: 51.5, y: 63.5 },
      spots: [
        { x: 44.2, y: 47.2 }, { x: 49.0, y: 45.8 }, { x: 54.4, y: 48.2 },
        { x: 47.4, y: 54.8 }, { x: 53.5, y: 56.2 }
      ]
    },
    {
      id: 'tb', name: 'ป่ามรกตวัณโรค & โรคเรื้อน', island: 'ทวีปขวา · ระเบียงหยกตะวันออก',
      color: '#34d399', badge: { x: 81.5, y: 62.0 },
      spots: [
        { x: 72.5, y: 45.8 }, { x: 77.2, y: 44.6 }, { x: 82.5, y: 45.2 }, { x: 87.6, y: 46.8 },
        { x: 74.8, y: 53.2 }, { x: 80.5, y: 52.8 }, { x: 86.2, y: 54.4 }
      ]
    },
    {
      id: 'respiratory', name: 'เกาะสายลมทางเดินหายใจ & ภูมิแพ้', island: 'เกาะลอยฟ้าใต้ · แดนสายลม',
      color: '#2dd4bf', badge: { x: 35.5, y: 86.5 },
      spots: [
        { x: 29.8, y: 74.8 }, { x: 33.4, y: 72.6 }, { x: 37.2, y: 72.4 }, { x: 41.0, y: 74.6 },
        { x: 31.8, y: 79.8 }, { x: 35.8, y: 79.2 }, { x: 39.6, y: 80.2 }
      ]
    },
    {
      id: 'cns', name: 'วิหารดาราประสาท & จิตเวช', island: 'เกาะลอยฟ้าใต้ขวา · แดนจิตและสมอง',
      color: '#c084fc', badge: { x: 67.5, y: 87.5 },
      spots: [
        { x: 58.0, y: 73.2 }, { x: 61.6, y: 71.4 }, { x: 65.4, y: 70.6 }, { x: 69.2, y: 71.2 }, { x: 73.0, y: 72.8 }, { x: 76.6, y: 74.6 },
        { x: 59.4, y: 78.6 }, { x: 63.0, y: 77.6 }, { x: 66.8, y: 77.0 }, { x: 70.6, y: 77.4 }, { x: 74.2, y: 78.8 },
        { x: 63.8, y: 82.6 }, { x: 70.2, y: 82.6 }
      ]
    },
    {
      id: 'repro_endo', name: 'สวนฮอร์โมน & สูติกรรม', island: 'เกาะลอยฟ้าใต้ซ้าย · แดนกุหลาบ',
      color: '#f472b6', badge: { x: 13.5, y: 88.0 },
      spots: [
        { x: 6.4, y: 74.2 }, { x: 10.2, y: 72.4 }, { x: 14.0, y: 72.0 }, { x: 17.8, y: 73.2 }, { x: 21.2, y: 75.2 },
        { x: 8.2, y: 79.4 }, { x: 12.2, y: 78.6 }, { x: 16.2, y: 79.0 }, { x: 19.6, y: 80.6 }
      ]
    }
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

  function getStats(state) {
    const D = window.PHARMAMON_DATA;
    const pm = (state && state.pharmamon) || {};
    if (!D) return { done: 0, total: 0, pct: 0, knownSet: new Set() };
    const knownSet = new Set();
    D.PHARMAMONS.forEach(p => { if (pm[p.id] && pm[p.id].done) knownSet.add(p.id); });
    const total = D.PHARMAMONS.length;
    const done = knownSet.size;
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0, knownSet };
  }

  function getRecentMastered(state, limit) {
    const D = window.PHARMAMON_DATA;
    const pm = (state && state.pharmamon) || {};
    if (!D) return [];
    const max = limit || 4;
    return D.PHARMAMONS
      .filter(p => pm[p.id] && pm[p.id].done)
      .sort((a, b) => (pm[b.id].updated || 0) - (pm[a.id].updated || 0))
      .slice(0, max);
  }

  function renderArchipelagoSVG(dark, uid) {
    const u = uid || ('pmm' + (++_uid));
    const p = dark ? {
      sky1: '#121836', sky2: '#1d2d57', sky3: '#1e4a59', sky4: '#153944',
      cloud1: '#283d6b', cloud2: '#355285', cloudHi: '#5b82b5',
      lCliffL: '#1e1b4b', lCliffR: '#2e2663', lCliffDeep: '#0f102b',
      lTop: '#164e54', lTop2: '#1d6563', lMoss: '#2a8577',
      lSpire1: '#312e81', lSpire2: '#4c1d95', lSpireHi: '#7c3aed',
      rCliffL: '#264653', rCliffR: '#1d3544', rCliffDeep: '#12222d',
      rGrass1: '#2a7b6f', rGrass2: '#389984', rGrass3: '#52b79a',
      citMain: '#f48c7c', citSide: '#d6685c', citDark: '#9e4743', citTop: '#ffd6cc', dome: '#e9c46a', domeSh: '#c9a043',
      snowL: '#e0f2fe', snowR: '#93c5fd', snowDeep: '#3b82f6', crystal: '#38bdf8',
      water: '#48cae4', waterHi: '#caf0f8',
      jade1: '#155e63', jade2: '#1f7a7a', jadeTop: '#6ee7b7',
      satTop: '#38bdf8', satCliff: '#1e293b',
      starOp: 0.72
    } : {
      sky1: '#9ed9e8', sky2: '#bfe9e4', sky3: '#d8f3dc', sky4: '#eef9f4',
      cloud1: '#ffffff', cloud2: '#e6f7f5', cloudHi: '#ffffff',
      lCliffL: '#5c5485', lCliffR: '#463f6b', lCliffDeep: '#332d52',
      lTop: '#4ea898', lTop2: '#64bfa9', lMoss: '#84d4bc',
      lSpire1: '#6d5ca6', lSpire2: '#8974c7', lSpireHi: '#c4b5fd',
      rCliffL: '#6b9080', rCliffR: '#527366', rCliffDeep: '#3a544a',
      rGrass1: '#74c69d', rGrass2: '#95d5b2', rGrass3: '#b7e4c7',
      citMain: '#ff9b85', citSide: '#e07a66', citDark: '#b85d4d', citTop: '#ffe5dc', dome: '#e9c46a', domeSh: '#d4a948',
      snowL: '#ffffff', snowR: '#bae6fd', snowDeep: '#7dd3fc', crystal: '#0ea5e9',
      water: '#4cc9f0', waterHi: '#ffffff',
      jade1: '#2a9d8f', jade2: '#1f7a73', jadeTop: '#a7f3d0',
      satTop: '#7dd3fc', satCliff: '#64748b',
      starOp: 0.14
    };

    return `
      <svg class="pm-map-svg" viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="${u}Sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${p.sky1}"/><stop offset="42%" stop-color="${p.sky2}"/>
            <stop offset="78%" stop-color="${p.sky3}"/><stop offset="100%" stop-color="${p.sky4}"/>
          </linearGradient>
          <radialGradient id="${u}Portal" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.95"/>
            <stop offset="45%" stop-color="#38bdf8" stop-opacity="0.72"/>
            <stop offset="100%" stop-color="#6366f1" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="${u}Crys" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.9"/>
            <stop offset="50%" stop-color="#38bdf8" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="${u}Mist" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${p.cloud2}" stop-opacity="0"/>
            <stop offset="55%" stop-color="${p.cloud1}" stop-opacity="0.48"/>
            <stop offset="100%" stop-color="${p.cloud1}" stop-opacity="0.88"/>
          </linearGradient>
          <linearGradient id="${u}Wf" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${p.waterHi}" stop-opacity="0.92"/>
            <stop offset="55%" stop-color="${p.water}" stop-opacity="0.76"/>
            <stop offset="100%" stop-color="${p.waterHi}" stop-opacity="0.05"/>
          </linearGradient>
        </defs>

        <rect width="1440" height="760" fill="url(#${u}Sky)"/>
        <g fill="#fef9c3" opacity="${p.starOp}">
          <circle class="pm-mv-star" cx="145" cy="64" r="2.2"/><circle cx="310" cy="48" r="1.5"/>
          <circle class="pm-mv-star" cx="560" cy="42" r="2.4"/><circle cx="780" cy="54" r="1.4"/>
          <circle class="pm-mv-star" cx="1040" cy="44" r="2.2"/><circle cx="1310" cy="72" r="1.6"/>
          <path class="pm-mv-star" d="M495,74 L498,82 L506,85 L498,88 L495,96 L492,88 L484,85 L492,82 Z"/>
          <path class="pm-mv-star" d="M978,66 L980,72 L986,74 L980,76 L978,82 L976,76 L970,74 L976,72 Z"/>
        </g>

        <g class="pm-mv-cloud" fill="${p.cloud1}" opacity="0.42">
          <circle cx="120" cy="180" r="64"/><circle cx="195" cy="164" r="82"/><circle cx="278" cy="186" r="58"/>
          <circle cx="715" cy="135" r="72"/><circle cx="800" cy="118" r="92"/><circle cx="890" cy="140" r="64"/>
          <circle cx="1260" cy="195" r="78"/><circle cx="1355" cy="175" r="94"/>
        </g>

        <!-- Upper-Left Satellite Sky-Islet (DNA & Folate) -->
        <g class="pm-mv-isle">
          <polygon points="525,186 616,246 710,186 672,162 564,162" fill="${p.satCliff}"/>
          <polygon points="525,186 616,246 616,192" fill="${p.lCliffL}" opacity="0.85"/>
          <polygon points="616,246 710,186 616,192" fill="${p.rCliffDeep}" opacity="0.75"/>
          <polygon points="518,176 616,136 716,176 616,214" fill="${p.rGrass2}"/>
          <polygon points="546,174 616,146 686,174 616,200" fill="${p.rGrass3}"/>
          <polygon points="598,162 616,154 634,162 616,170" fill="${p.citTop}"/>
          <rect x="602" y="118" width="28" height="42" fill="${p.citMain}"/>
          <polygon points="602,118 616,96 630,118" fill="${p.dome}"/>
          <path d="M609,160 L609,142 A7,7 0 0 1 623,142 L623,160 Z" fill="${p.satTop}"/>
          <path d="M640,204 L656,200 L664,296 L634,296 Z" fill="url(#${u}Wf)"/>
          <line class="pm-mv-wf" x1="646" y1="205" x2="646" y2="285" stroke="#ffffff" stroke-width="2" stroke-opacity="0.7"/>
          <g transform="translate(155,-45) scale(0.55)" opacity="0.88">
            <polygon points="525,186 616,246 710,186" fill="${p.rCliffR}"/>
            <polygon points="518,176 616,142 716,176 616,204" fill="${p.rGrass2}"/>
            <rect x="602" y="114" width="24" height="44" fill="${p.citTop}"/>
            <polygon points="602,114 614,94 626,114" fill="${p.citMain}"/>
          </g>
        </g>

        <!-- Left Floating Island (ABX Extra + Antifungals + Antiparasitics) -->
        <g class="pm-mv-isle-2">
          <polygon points="56,418 228,676 318,596 426,418 242,486" fill="${p.lCliffL}"/>
          <polygon points="228,676 318,596 426,418 242,486" fill="${p.lCliffR}"/>
          <polygon points="56,418 148,572 228,676 196,492" fill="${p.lCliffDeep}" opacity="0.7"/>
          <polygon points="318,596 378,512 426,418 336,466" fill="${p.lCliffDeep}" opacity="0.5"/>
          <polygon points="104,615 126,604 134,634 112,642" fill="${p.lCliffR}"/>
          <polygon points="354,606 374,598 370,628 348,622" fill="${p.lCliffL}"/>

          <polygon points="44,412 162,332 332,334 438,412 346,488 228,504 114,476" fill="${p.lTop}"/>
          <polygon points="74,418 176,356 322,358 408,416 324,474 228,486 132,464" fill="${p.lTop2}"/>

          <g>
            <polygon points="102,366 154,236 210,366" fill="${p.lSpire1}"/>
            <polygon points="154,236 210,366 172,374" fill="${p.lSpire2}"/>
            <polygon points="168,362 214,254 256,362" fill="${p.lSpire2}"/>
            <polygon points="214,254 256,362 222,368" fill="${p.lSpire1}"/>
            <rect x="148" y="314" width="44" height="58" fill="${p.lSpire1}"/>
            <polygon points="148,314 170,290 192,314" fill="${p.lSpireHi}"/>
            <rect x="163" y="336" width="14" height="36" rx="7" fill="#fb923c" opacity="0.88"/>
            <circle class="pm-mv-portal" cx="272" cy="336" r="52" fill="url(#${u}Portal)"/>
            <circle cx="272" cy="336" r="24" fill="#38bdf8" opacity="0.85"/>
            <circle cx="272" cy="336" r="14" fill="#ffffff" opacity="0.92"/>
            <path d="M244,364 L244,332 A28,28 0 0 1 300,332 L300,364" fill="none" stroke="${p.lSpire1}" stroke-width="7"/>
          </g>

          <g>
            <polygon points="78,434 156,406 214,438 136,466" fill="${p.lMoss}"/>
            <rect x="92" y="396" width="20" height="44" fill="${p.jade1}"/>
            <polygon points="92,396 102,384 112,396" fill="${p.jadeTop}"/>
            <ellipse cx="164" cy="444" rx="28" ry="11" fill="${p.water}" opacity="0.85"/>
            <ellipse cx="164" cy="444" rx="16" ry="5" fill="${p.waterHi}" opacity="0.7"/>
          </g>

          <g>
            <polygon points="274,432 346,404 402,434 330,464" fill="${p.citSide}" opacity="0.85"/>
            <rect x="358" y="382" width="18" height="46" fill="${p.citMain}"/>
            <polygon points="358,382 367,370 376,382" fill="${p.dome}"/>
            <path d="M312,442 L312,418 A12,12 0 0 1 336,418 L336,442" fill="none" stroke="${p.citTop}" stroke-width="5"/>
          </g>

          <path d="M196,478 Q226,488 250,478 L266,695 L182,695 Z" fill="url(#${u}Wf)"/>
          <line class="pm-mv-wf" x1="210" y1="484" x2="206" y2="682" stroke="#ffffff" stroke-width="3" stroke-opacity="0.8"/>
          <line class="pm-mv-wf" x1="228" y1="486" x2="228" y2="690" stroke="#ffffff" stroke-width="2.2" stroke-opacity="0.65"/>
          <line class="pm-mv-wf" x1="242" y1="484" x2="246" y2="676" stroke="#caf0f8" stroke-width="2" stroke-opacity="0.6"/>
          <ellipse cx="224" cy="692" rx="68" ry="18" fill="${p.cloudHi}" opacity="0.45"/>
        </g>

        <!-- Right Grand Continent (Cell Wall + Protein + Viral + TB) -->
        <g>
          <polygon points="486,402 586,584 748,688 948,712 1168,668 1336,544 1396,412 1170,492 860,522 612,482" fill="${p.rCliffL}"/>
          <polygon points="748,688 948,712 1168,668 1336,544 1396,412 1170,492 860,522" fill="${p.rCliffR}"/>
          <polygon points="586,584 748,688 860,522 690,510" fill="${p.rCliffDeep}" opacity="0.58"/>
          <polygon points="1032,686 1168,668 1246,574 1110,548" fill="${p.rCliffDeep}" opacity="0.46"/>
          <polygon points="546,628 576,612 582,664 552,672" fill="${p.rCliffR}"/>
          <polygon points="1296,612 1326,598 1318,648 1288,638" fill="${p.rCliffL}"/>

          <polygon points="468,396 638,292 940,264 1278,308 1412,402 1326,506 1126,568 836,584 576,522" fill="${p.rGrass1}"/>
          <polygon points="502,398 662,312 938,288 1242,326 1368,402 1286,488 1106,544 838,558 602,504" fill="${p.rGrass2}"/>
          <polygon points="548,434 714,386 856,438 712,504 584,484" fill="${p.rGrass3}" opacity="0.72"/>
          <polygon points="996,422 1178,384 1316,438 1192,508 1034,492" fill="${p.rGrass3}" opacity="0.56"/>

          <!-- Snowy Crystal Glacier Peak (Viral) -->
          <g>
            <polygon points="1032,334 1188,92 1352,334" fill="${p.snowR}"/>
            <polygon points="1032,334 1188,92 1188,334" fill="${p.snowL}"/>
            <polygon points="1188,92 1268,214 1188,266" fill="${p.snowDeep}" opacity="0.45"/>
            <polygon points="1220,338 1316,188 1396,356" fill="${p.snowR}"/>
            <polygon points="1220,338 1316,188 1310,348" fill="${p.snowL}"/>
            <circle class="pm-mv-portal" cx="1188" cy="186" r="56" fill="url(#${u}Crys)"/>
            <polygon points="1188,128 1212,174 1188,212 1164,174" fill="${p.crystal}"/>
            <polygon points="1188,128 1212,174 1188,174" fill="#ffffff" opacity="0.7"/>
            <polygon points="1152,196 1168,162 1180,196" fill="${p.snowDeep}" opacity="0.8"/>
            <polygon points="1196,196 1210,164 1226,196" fill="${p.crystal}" opacity="0.8"/>
          </g>

          <!-- Grand Monument Valley Coral-Sandstone Citadel (Cell Wall) -->
          <g>
            <polygon points="734,308 886,256 1044,308 886,358" fill="${p.citTop}"/>
            <polygon points="734,308 886,358 886,374 734,324" fill="${p.citSide}"/>
            <polygon points="1044,308 886,358 886,374 1044,324" fill="${p.citDark}"/>
            <rect x="786" y="216" width="44" height="92" fill="${p.citMain}"/>
            <rect x="830" y="216" width="16" height="92" fill="${p.citSide}"/>
            <path d="M798,308 L798,274 A10,10 0 0 1 818,274 L818,308 Z" fill="${p.citDark}"/>
            <path d="M786,216 Q808,182 830,216 Z" fill="${p.dome}"/>
            <line x1="808" y1="186" x2="808" y2="162" stroke="${p.dome}" stroke-width="2.4"/>
            <path class="pm-mv-flag" d="M808,163 Q824,158 836,166 Q824,172 808,170 Z" fill="#f97316"/>

            <rect x="854" y="168" width="64" height="146" fill="${p.citMain}"/>
            <rect x="918" y="168" width="24" height="146" fill="${p.citSide}"/>
            <path d="M872,314 L872,262 A14,14 0 0 1 900,262 L900,314 Z" fill="${p.citDark}"/>
            <circle cx="886" cy="212" r="9" fill="#5eead4" opacity="0.9"/>
            <path d="M854,168 Q886,122 918,168 Z" fill="${p.dome}"/>
            <path d="M886,122 Q918,168 918,168 L886,168 Z" fill="${p.domeSh}" opacity="0.65"/>
            <line x1="886" y1="126" x2="886" y2="96" stroke="${p.dome}" stroke-width="2.8"/>
            <path class="pm-mv-flag" d="M886,98 Q908,91 924,101 Q908,108 886,106 Z" fill="#f97316"/>

            <rect x="950" y="224" width="40" height="84" fill="${p.citMain}"/>
            <rect x="990" y="224" width="14" height="84" fill="${p.citSide}"/>
            <path d="M950,224 Q970,192 990,224 Z" fill="${p.dome}"/>
            <line x1="970" y1="196" x2="970" y2="174" stroke="${p.dome}" stroke-width="2.2"/>
            <path class="pm-mv-flag" d="M970,175 Q984,170 994,177 Q984,182 970,181 Z" fill="#f97316"/>

            <polygon points="846,356 896,356 864,412 814,412" fill="${p.citTop}"/>
            <g stroke="${p.citSide}" stroke-width="2">
              <line x1="842" y1="364" x2="890" y2="364"/><line x1="836" y1="374" x2="884" y2="374"/>
              <line x1="830" y1="384" x2="878" y2="384"/><line x1="824" y1="394" x2="872" y2="394"/>
              <line x1="818" y1="404" x2="866" y2="404"/>
            </g>
          </g>

          <!-- Winding Turquoise Aqueduct River -->
          <path d="M892,356 C940,384 858,412 894,446 C930,480 988,494 962,554 L912,556 C934,504 872,492 842,452 C812,412 886,388 852,360 Z" fill="${p.water}"/>
          <path d="M876,364 C912,386 842,414 872,448 C902,482 954,502 936,552" fill="none" stroke="${p.waterHi}" stroke-width="3" stroke-opacity="0.72" stroke-dasharray="10 8"/>
          <path d="M926,472 C978,486 1054,506 1072,548 L1034,554 C1018,518 962,504 918,492 Z" fill="${p.water}" opacity="0.9"/>

          <!-- Ribosome Bridge & Watchtower -->
          <g>
            <rect x="664" y="422" width="112" height="16" rx="3" fill="${p.citTop}"/>
            <rect x="674" y="438" width="12" height="32" fill="${p.citMain}"/>
            <rect x="714" y="438" width="12" height="32" fill="${p.citMain}"/>
            <rect x="754" y="438" width="12" height="32" fill="${p.citMain}"/>
            <rect x="814" y="492" width="22" height="54" fill="${p.citTop}"/>
            <polygon points="814,492 825,476 836,492" fill="#f97316"/>
            <circle cx="825" cy="506" r="4" fill="#fde047"/>
          </g>

          <!-- Jade Temple Towers (TB & Leprosy) -->
          <g>
            <polygon points="1076,412 1194,376 1312,414 1194,454" fill="${p.jade1}"/>
            <rect x="1126" y="346" width="28" height="72" fill="${p.jade2}"/>
            <polygon points="1126,346 1140,326 1154,346" fill="${p.jadeTop}"/>
            <circle cx="1140" cy="362" r="5" fill="#f472b6"/>
            <rect x="1248" y="356" width="28" height="68" fill="${p.jade2}"/>
            <polygon points="1248,356 1262,336 1276,356" fill="${p.jadeTop}"/>
            <circle cx="1262" cy="372" r="5" fill="#4ade80"/>
            <g fill="${p.jade1}" opacity="0.9">
              <polygon points="1096,456 1084,486 1108,486"/><polygon points="1286,442 1274,474 1298,474"/>
              <polygon points="620,404 608,434 632,434"/><polygon points="642,412 632,438 652,438"/>
            </g>
          </g>

          <!-- Twin Grand Waterfalls -->
          <path d="M904,552 L968,550 L988,735 L888,735 Z" fill="url(#${u}Wf)"/>
          <line class="pm-mv-wf" x1="922" y1="556" x2="916" y2="725" stroke="#ffffff" stroke-width="3.2" stroke-opacity="0.82"/>
          <line class="pm-mv-wf" x1="946" y1="556" x2="950" y2="730" stroke="#ffffff" stroke-width="2.4" stroke-opacity="0.7"/>
          <path d="M1030,548 L1082,544 L1106,728 L1016,728 Z" fill="url(#${u}Wf)"/>
          <line class="pm-mv-wf" x1="1048" y1="550" x2="1044" y2="718" stroke="#ffffff" stroke-width="2.8" stroke-opacity="0.8"/>
          <line class="pm-mv-wf" x1="1068" y1="550" x2="1074" y2="722" stroke="#caf0f8" stroke-width="2.2" stroke-opacity="0.65"/>
        </g>

        <!-- Lower-Center Floating Sky-Wind Sanctuary Islet (Respiratory & Allergy) -->
        <g class="pm-mv-isle">
          <polygon points="392,596 516,668 640,596 592,566 440,566" fill="${p.satCliff}"/>
          <polygon points="392,596 516,668 516,604" fill="${p.lCliffL}" opacity="0.85"/>
          <polygon points="516,668 640,596 516,604" fill="${p.rCliffDeep}" opacity="0.78"/>
          <polygon points="382,586 516,534 650,586 516,632" fill="${p.jade1}"/>
          <polygon points="416,584 516,546 616,584 516,618" fill="${p.jadeTop}" opacity="0.86"/>
          <polygon points="494,562 516,552 538,562 516,572" fill="${p.citTop}"/>
          <rect x="502" y="516" width="28" height="44" fill="${p.citMain}"/>
          <polygon points="502,516 516,492 530,516" fill="${p.dome}"/>
          <path d="M509,560 L509,540 A7,7 0 0 1 523,540 L523,560 Z" fill="${p.waterHi}"/>
        </g>

        <!-- Lower-Right Floating Violet Sanctuary Islet (CNS & Psychiatric) -->
        <g class="pm-mv-isle">
          <polygon points="824,598 978,676 1132,598 1076,564 880,564" fill="${p.lCliffDeep}"/>
          <polygon points="824,598 978,676 978,606" fill="${p.lSpire1}" opacity="0.9"/>
          <polygon points="978,676 1132,598 978,606" fill="${p.lCliffR}" opacity="0.82"/>
          <polygon points="810,586 978,526 1146,586 978,638" fill="${p.lSpire2}"/>
          <polygon points="848,584 978,540 1108,584 978,622" fill="${p.lSpireHi}" opacity="0.72"/>
          <polygon points="954,558 978,546 1002,558 978,570" fill="${p.citTop}"/>
          <rect x="962" y="510" width="32" height="46" fill="${p.lSpire1}"/>
          <polygon points="962,510 978,482 994,510" fill="${p.dome}"/>
          <circle cx="978" cy="534" r="7" fill="${p.crystal}" opacity="0.9"/>
        </g>

        <!-- Lower-Left Floating Rose Pavilion Islet (Reproductive & Endocrine) -->
        <g class="pm-mv-isle">
          <polygon points="74,600 198,672 322,600 274,568 122,568" fill="${p.citDark}"/>
          <polygon points="74,600 198,672 198,606" fill="${p.citSide}" opacity="0.88"/>
          <polygon points="198,672 322,600 198,606" fill="${p.lCliffDeep}" opacity="0.72"/>
          <polygon points="62,588 198,534 334,588 198,634" fill="${p.citMain}"/>
          <polygon points="98,586 198,546 298,586 198,620" fill="${p.citTop}" opacity="0.86"/>
          <rect x="184" y="514" width="28" height="44" fill="${p.citSide}"/>
          <polygon points="184,514 198,488 212,514" fill="${p.dome}"/>
          <path d="M191,558 L191,538 A7,7 0 0 1 205,538 L205,558 Z" fill="${p.citTop}"/>
        </g>

        <rect x="0" y="620" width="1440" height="140" fill="url(#${u}Mist)"/>
        <g class="pm-mv-cloud-2" fill="${p.cloudHi}" opacity="0.46">
          <circle cx="940" cy="734" r="62"/><circle cx="1045" cy="738" r="74"/><circle cx="1142" cy="744" r="56"/>
          <circle cx="220" cy="718" r="58"/><circle cx="305" cy="736" r="64"/><circle cx="640" cy="748" r="72"/>
        </g>
      </svg>`;
  }

  function renderStageInner(state, opts) {
    const D = window.PHARMAMON_DATA;
    const ART = window.PHARMAMON_ART;
    if (!D || !ART) return '';
    const o = opts || {};
    const dark = isMapDark(state);
    const compact = !!o.compact;
    const st = getStats(state);
    const uid = 'pmm' + (++_uid);

    let monsHtml = '';
    let badgesHtml = '';

    COUNTRIES.forEach(c => {
      const drugs = D.PHARMAMONS.filter(p => p.group === c.id);
      const cDone = drugs.filter(p => st.knownSet.has(p.id)).length;
      if (!compact) {
        badgesHtml += `
          <button type="button" class="pm-map-badge" data-pm-country="${c.id}" style="left:${c.badge.x}%;top:${c.badge.y}%">
            <span class="pm-map-dot" style="background:${c.color}"></span>
            <span>${esc(c.name)}</span>
            <span class="pm-map-cnt">${cDone}/${drugs.length}</span>
          </button>`;
      }
      drugs.forEach((p, idx) => {
        if (!st.knownSet.has(p.id)) return;
        const sp = c.spots[idx] || c.badge;
        const delay = ((idx * 0.45) % 3.2).toFixed(2);
        monsHtml += `
          <button type="button" class="pm-map-mon${compact ? ' is-mini' : ''}" data-pm-mon="${p.id}" data-pm-country="${c.id}"
            style="left:${sp.x}%;top:${sp.y}%;animation-delay:-${delay}s" title="#${esc(p.num)} ${esc(p.name)} (${esc(p.pkmRef)})">
            ${ART.renderPharmamonSVG(p, { isDark: dark, showEmblems: false, showHalo: false })}
            ${compact ? '' : `<span class="pm-map-tip">#${esc(p.num)} ${esc(p.name)} (${esc(p.pkmRef)})</span>`}
          </button>`;
      });
    });

    const emptyHint = st.done === 0
      ? `<div class="pm-map-empty">ยังไม่ได้ติ๊กจำยาใน Pokedrug · ติ๊ก "★ จำได้แล้ว" เพื่อให้โปเกม่อนปรากฏบนเกาะ!</div>`
      : '';

    return `
      <div class="pm-map-stage ${dark ? 'is-dark' : 'is-light'}${compact ? ' is-compact' : ''}">
        ${renderArchipelagoSVG(dark, uid)}
        ${monsHtml}
        ${badgesHtml}
        ${emptyHint}
      </div>`;
  }

  function renderMapCardHTML(state, opts) {
    const o = opts || {};
    const mode = o.mode || 'dex'; // 'dex' | 'home'
    const st = getStats(state);
    const dark = isMapDark(state);
    const openLink = mode === 'home'
      ? `<a class="pm-map-act" href="#/pokedrug">เปิด Pokedrug ↗</a>`
      : '';
    return `
      <section class="pm-map-card pm-map-${mode} ${dark ? 'is-dark' : 'is-light'}" data-pm-map-card>
        <div class="pm-map-hd">
          <div class="pm-map-hd-l">
            <span class="pm-map-pill">Pokedrug Archipelago · ${COUNTRIES.length} ประเทศ</span>
            <h3>จำได้แล้ว <b>${st.done}</b> / ${st.total} ตัว (${st.pct}%) <small>· โปเกม่อนขึ้นบนเกาะตามตัวที่ติ๊กจำได้</small></h3>
          </div>
          <div class="pm-map-hd-r">
            <button type="button" class="pm-map-act" data-pm-map-theme title="สลับธีมกลางคืน/กลางวัน">${dark ? 'Night' : 'Day'}</button>
            <button type="button" class="pm-map-act" data-pm-map-fs title="ขยายแผนที่เต็มจอ">⤢ เต็มจอ</button>
            ${openLink}
          </div>
        </div>
        ${renderStageInner(state, { compact: false })}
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
            <strong>Pokedrug Sky Archipelago</strong>
            <span style="margin-left:8px;opacity:.8;font-size:.82rem">ขึ้นเกาะแล้ว ${st.done} / ${st.total} ตัว (${st.pct}%)</span>
          </div>
          <div style="display:flex;gap:6px;align-items:center">
            <button type="button" class="pm-map-act" data-pm-fs-theme>${dark ? 'Night' : 'Day'}</button>
            <a class="pm-map-act" href="#/pokedrug" data-pm-fs-go>Pokedrug Dex ↗</a>
            <button type="button" class="pm-map-act" data-pm-fs-close>✕ ปิด</button>
          </div>
        </div>
        <div class="pm-map-fs-stage">${renderStageInner(state, { compact: false })}</div>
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
    el.querySelectorAll('[data-pm-mon]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.pmMon;
        close();
        if (o.onPickDrug) o.onPickDrug(id);
        else location.hash = '#/pokedrug';
      };
    });
    el.querySelectorAll('[data-pm-country]').forEach(btn => {
      if (btn.hasAttribute('data-pm-mon')) return;
      btn.onclick = () => {
        const cid = btn.dataset.pmCountry;
        close();
        if (o.onPickCountry) o.onPickCountry(cid);
        else location.hash = '#/pokedrug';
      };
    });
  }

  function bindMapCard(rootEl, state, opts) {
    if (!rootEl) return;
    const o = opts || {};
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
    rootEl.querySelectorAll('[data-pm-mon]').forEach(b => {
      b.onclick = e => {
        e.stopPropagation();
        if (o.onPickDrug) o.onPickDrug(b.dataset.pmMon);
        else location.hash = '#/pokedrug';
      };
    });
    rootEl.querySelectorAll('.pm-map-badge[data-pm-country]').forEach(b => {
      b.onclick = e => {
        e.stopPropagation();
        if (o.onPickCountry) o.onPickCountry(b.dataset.pmCountry);
        else location.hash = '#/pokedrug';
      };
    });
  }

  window.PHARMAMON_MAP = {
    COUNTRIES,
    getStats,
    getRecentMastered,
    isMapDark,
    renderArchipelagoSVG,
    renderStageInner,
    renderMapCardHTML,
    bindMapCard,
    openFullscreenModal
  };
})();
