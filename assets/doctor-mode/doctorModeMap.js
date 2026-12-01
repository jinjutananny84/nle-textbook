/* Doctor Mode — Doctor Sanctuary Tower (Monument Valley 3-Tier Heavenly Collection Map, v176) */
(function () {
  'use strict';

  let _uid = 0;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function isTowerDark(state) {
    if (state && (state.doctorModeTheme === 'dark' || state.doctorModeTheme === 'light')) {
      return state.doctorModeTheme === 'dark';
    }
    const dt = document.documentElement.dataset.theme;
    if (dt === 'dark') return true;
    if (dt === 'light') return false;
    return true;
  }

  function getReviewLevel(state, id) {
    const rec = state && state.doctorMode && state.doctorMode[id];
    if (!rec) return 0;
    if (typeof rec.level === 'number') return Math.max(0, Math.min(3, rec.level));
    return rec.done ? 1 : 0;
  }

  function setReviewLevel(state, id, targetLv, saveFn) {
    if (!state) return;
    if (!state.doctorMode || typeof state.doctorMode !== 'object') state.doctorMode = {};
    const cur = getReviewLevel(state, id);
    const next = cur === targetLv ? targetLv - 1 : targetLv;
    state.doctorMode[id] = { level: next, done: next > 0, updated: Date.now() };
    if (typeof saveFn === 'function') saveFn();
  }

  function getStats(state) {
    const D = window.DOCTOR_MODE_DATA;
    const cards = (D && D.CARDS) || [];
    const byTier = { 1: [], 2: [], 3: [] };
    cards.forEach(c => {
      const lv = getReviewLevel(state, c.id);
      if (lv >= 1 && lv <= 3) byTier[lv].push(c);
    });
    // Sort each tier by most recently updated first so latest reviewed sit in prime positions
    const dm = (state && state.doctorMode) || {};
    [1, 2, 3].forEach(lv => {
      byTier[lv].sort((a, b) => ((dm[b.id] && dm[b.id].updated) || 0) - ((dm[a.id] && dm[a.id].updated) || 0));
    });
    const total = cards.length;
    const done = byTier[1].length + byTier[2].length + byTier[3].length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    return { total, done, pct, byTier, wait: Math.max(0, total - done) };
  }

  function isChildCard(card) {
    return card.systemId === 'peds' || card.artKey === 'hydro';
  }

  function shortTitle(card) {
    const t = String(card.title || '').replace(/\s*\([^)]*\)/g, '').trim();
    return t.length > 18 ? t.slice(0, 17).trim() + '…' : t;
  }

  function headlineCutpoint(card) {
    const first = (card.cutpoints || [])[0];
    return first ? (first.displayValue || '') : '';
  }

  // Smart non-overlapping cloud distribution on Left (10%..38.5%) and Right (63%..92%) wings
  function computeTierPositions(count, tier) {
    const yRanges = {
      3: { min: 11, max: 31 },
      2: { min: 44, max: 62 },
      1: { min: 75, max: 91 }
    };
    const yr = yRanges[tier];
    const leftN = Math.floor(count / 2);
    const rightN = count - leftN;

    function fillWing(n, isLeft) {
      if (n <= 0) return [];
      const rows = n <= 3 ? 1 : (n <= 8 ? 2 : 3);
      const perRow = Math.ceil(n / rows);
      const out = [];
      for (let i = 0; i < n; i++) {
        const r = Math.floor(i / perRow);
        const c = i % perRow;
        const rowCount = Math.min(perRow, n - r * perRow);
        const xMin = isLeft ? (r === 0 ? 22 : 10) : 63;
        const xMax = isLeft ? 38.5 : 92;
        const fracX = rowCount === 1 ? 0.5 : c / (rowCount - 1);
        const stagger = (r % 2 === 1 && rowCount > 1) ? 1.8 : 0;
        const x = xMin + fracX * (xMax - xMin) + (isLeft ? -stagger : stagger);
        const fracY = rows === 1 ? 0.5 : r / (rows - 1);
        const waveY = (c % 2 === 0) ? -1.4 : 1.4;
        const y = yr.min + fracY * (yr.max - yr.min) + waveY;
        out.push({ x, y });
      }
      return out;
    }

    const L = fillWing(leftN, true);
    const R = fillWing(rightN, false);
    const coords = [];
    const maxLen = Math.max(L.length, R.length);
    for (let i = 0; i < maxLen; i++) {
      if (L[i]) coords.push(L[i]);
      if (R[i]) coords.push(R[i]);
    }
    return coords;
  }

  function isoStairs(x0, y0, dx, dy, steps, w, colTop, colSide) {
    let s = '';
    for (let i = 0; i < steps; i++) {
      const x = x0 + dx * i, y = y0 + dy * i;
      s += `<polygon points="${x},${y} ${x + w},${y - w * 0.5} ${x + w + dx},${y - w * 0.5 + dy * 0.35} ${x + dx},${y + dy * 0.35}" fill="${colTop}"/>`;
      s += `<polygon points="${x},${y + dy * 0.35} ${x + w},${y - w * 0.5 + dy * 0.35} ${x + w},${y - w * 0.5 + dy} ${x},${y + dy}" fill="${colSide}"/>`;
    }
    return s;
  }

  // Ultra-Detailed Monument Valley Gothic-Pagoda Bell Tower SVG (Faithful to Ref 1 & Ref 2)
  function renderTowerBackdropSVG(dark, uid) {
    const u = uid || ('dmt' + (++_uid));
    const p = dark ? {
      skyTop: '#02040a', skyMid1: '#070c1e', skyMid2: '#131732', skyBot: '#090d20',
      moonCore: '#ff2436', moonEdge: '#ff6452', moonGlow: '#ff1c34',
      mist3: 'rgba(244, 114, 182, 0.08)',
      mist2: 'rgba(94, 234, 212, 0.08)',
      mist1: 'rgba(99, 102, 241, 0.10)',
      roofL: '#2c6474', roofR: '#183c49', roofHi: '#4a8e9f',
      coralL: '#e65058', coralR: '#b12f3d', coralTop: '#f88682', coralDark: '#5c1824', coralDeep: '#3b0e18',
      slateL: '#566280', slateR: '#353e5c', slateTop: '#8b7b8e', slateDark: '#20263c',
      domeL: '#4e5976', domeR: '#2e3650',
      chapelDome: '#4b826d', chapelWallL: '#8c95ad', chapelWallR: '#56607a',
      winGlow: '#fef08a', winCore: '#ffffff', starOp: 0.92, rainCol: '#cbd5e1'
    } : {
      skyTop: '#1b2c4e', skyMid1: '#3b527c', skyMid2: '#8998b8', skyBot: '#ded7e2',
      moonCore: '#ff5252', moonEdge: '#ff8a65', moonGlow: '#ff6b6b',
      mist3: 'rgba(244, 114, 182, 0.16)',
      mist2: 'rgba(94, 234, 212, 0.15)',
      mist1: 'rgba(129, 140, 248, 0.14)',
      roofL: '#2d6f7e', roofR: '#1b4d5a', roofHi: '#569faf',
      coralL: '#f2706d', coralR: '#c8484f', coralTop: '#ffb3a8', coralDark: '#7d2831', coralDeep: '#541820',
      slateL: '#7a87a6', slateR: '#566282', slateTop: '#bcaab8', slateDark: '#3d4763',
      domeL: '#7482a0', domeR: '#515e7c',
      chapelDome: '#599c82', chapelWallL: '#cfd4e0', chapelWallR: '#929bb0',
      winGlow: '#fef08a', winCore: '#ffffff', starOp: 0.42, rainCol: '#ffffff'
    };

    return `
      <svg class="dmt-svg-bg" viewBox="0 0 1000 680" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="${u}Sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${p.skyTop}"/>
            <stop offset="32%" stop-color="${p.skyMid1}"/>
            <stop offset="68%" stop-color="${p.skyMid2}"/>
            <stop offset="100%" stop-color="${p.skyBot}"/>
          </linearGradient>
          <radialGradient id="${u}MoonHalo" cx="50%" cy="11%" r="28%">
            <stop offset="0%" stop-color="${p.moonGlow}" stop-opacity="0.52"/>
            <stop offset="42%" stop-color="${p.moonGlow}" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="${p.moonGlow}" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="${u}MoonBody" cx="36%" cy="32%" r="70%">
            <stop offset="0%" stop-color="${p.moonEdge}"/>
            <stop offset="58%" stop-color="${p.moonCore}"/>
            <stop offset="100%" stop-color="#bd0f2b"/>
          </radialGradient>
          <radialGradient id="${u}BellGlow" cx="50%" cy="55%" r="55%">
            <stop offset="0%" stop-color="#fffbeb" stop-opacity="0.98"/>
            <stop offset="45%" stop-color="#fde047" stop-opacity="0.65"/>
            <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="${u}BellMetal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fef9c3"/>
            <stop offset="45%" stop-color="#fbbf24"/>
            <stop offset="100%" stop-color="#b45309"/>
          </linearGradient>
          <linearGradient id="${u}RainbowLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#f472b6" stop-opacity="0"/>
            <stop offset="22%" stop-color="#f472b6" stop-opacity="0.35"/>
            <stop offset="50%" stop-color="#fde047" stop-opacity="0.4"/>
            <stop offset="78%" stop-color="#38bdf8" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#a78bfa" stop-opacity="0"/>
          </linearGradient>
          <linearGradient id="${u}CrimsonCloud" x1="0" y1="0" x2="1" y2="0.35">
            <stop offset="0%" stop-color="#7f1d1d" stop-opacity="0"/>
            <stop offset="45%" stop-color="#9f1239" stop-opacity="${dark ? 0.24 : 0.13}"/>
            <stop offset="100%" stop-color="#312e81" stop-opacity="0"/>
          </linearGradient>
          <filter id="${u}Glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.5" result="b"/>
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        <rect width="1000" height="680" fill="url(#${u}Sky)"/>
        <rect width="1000" height="680" fill="url(#${u}MoonHalo)"/>

        <!-- Atmospheric Crimson-Indigo Clouds -->
        <path d="M-30,360 Q260,310 520,395 T1030,330 L1030,450 Q700,490 460,430 T-30,470 Z" fill="url(#${u}CrimsonCloud)" class="dmt-cloud-drift"/>
        <path d="M-30,530 Q300,485 550,560 T1030,510 L1030,680 L-30,680 Z" fill="url(#${u}CrimsonCloud)" class="dmt-cloud-drift-rev"/>

        <!-- Distant Misty Onion-Dome Silhouettes -->
        <g fill="${dark ? '#111730' : '#4a5a82'}" opacity="0.52">
          <rect x="335" y="395" width="32" height="190"/>
          <path d="M331,396 Q351,358 371,396 Z"/>
          <circle cx="351" cy="364" r="3"/>
          <rect x="372" y="438" width="24" height="160"/>
          <path d="M370,439 Q384,412 398,439 Z"/>
          <rect x="615" y="425" width="30" height="175"/>
          <path d="M611,426 Q630,388 649,426 Z"/>
          <rect x="652" y="468" width="22" height="145"/>
          <path d="M650,469 Q663,445 676,469 Z"/>
        </g>

        <!-- 3 Heavenly Tier Subtle Dividers -->
        <g>
          <ellipse cx="500" cy="236" rx="470" ry="20" fill="${p.mist3}"/>
          <line x1="20" y1="236" x2="430" y2="236" stroke="url(#${u}RainbowLine)" stroke-width="1.2" stroke-dasharray="5 6"/>
          <line x1="570" y1="236" x2="980" y2="236" stroke="url(#${u}RainbowLine)" stroke-width="1.2" stroke-dasharray="5 6"/>
        </g>
        <g>
          <ellipse cx="500" cy="456" rx="480" ry="22" fill="${p.mist2}"/>
          <line x1="20" y1="456" x2="412" y2="456" stroke="#5eead4" stroke-opacity="0.22" stroke-dasharray="4 6"/>
          <line x1="588" y1="456" x2="980" y2="456" stroke="#5eead4" stroke-opacity="0.22" stroke-dasharray="4 6"/>
        </g>
        <ellipse cx="500" cy="665" rx="520" ry="40" fill="${p.mist1}"/>

        <!-- Starfield -->
        <g fill="#fef9c3" opacity="${p.starOp}">
          <circle cx="88" cy="42" r="1.4"/><circle cx="174" cy="78" r="1.7"/><circle cx="256" cy="34" r="1.2"/>
          <circle cx="342" cy="66" r="1.5"/><circle cx="408" cy="42" r="1.2"/><circle cx="596" cy="44" r="1.3"/>
          <circle cx="654" cy="62" r="1.6"/><circle cx="742" cy="36" r="1.3"/><circle cx="828" cy="74" r="1.9"/>
          <circle cx="914" cy="44" r="1.4"/><circle cx="876" cy="146" r="1.2"/><circle cx="132" cy="168" r="1.3"/>
          <circle cx="212" cy="264" r="1.2"/><circle cx="798" cy="252" r="1.5"/><circle cx="928" cy="306" r="1.3"/>
        </g>

        <!-- Diagonal Rain / Starlight Streaks -->
        <g stroke="${p.rainCol}" stroke-width="0.95" stroke-linecap="round" opacity="0.34">
          <line class="dmt-rain-line" x1="392" y1="128" x2="404" y2="196" style="animation-delay:0s"/>
          <line class="dmt-rain-line" x1="604" y1="162" x2="616" y2="232" style="animation-delay:1.1s"/>
          <line class="dmt-rain-line" x1="422" y1="340" x2="434" y2="412" style="animation-delay:2.1s"/>
          <line class="dmt-rain-line" x1="578" y1="395" x2="590" y2="465" style="animation-delay:0.6s"/>
          <line class="dmt-rain-line" x1="448" y1="498" x2="460" y2="568" style="animation-delay:1.6s"/>
        </g>

        <!-- Blood Moon -->
        <g class="dmt-moon-glow">
          <circle cx="500" cy="62" r="38" fill="url(#${u}MoonBody)"/>
        </g>

        <!-- Ultra-Detailed Monument Valley Central Bell Tower -->
        <g>
          <!-- Deep Back Spine & Colonnade Pillars -->
          <polygon points="484,365 516,380 516,675 484,660" fill="${p.slateDark}"/>
          <polygon points="424,412 438,419 438,658 424,651" fill="${p.slateL}"/>
          <polygon points="438,419 450,413 450,652 438,658" fill="${p.slateR}"/>
          <polygon points="452,424 466,431 466,662 452,655" fill="${p.slateL}"/>
          <polygon points="466,431 478,425 478,656 466,662" fill="${p.slateR}"/>
          <polygon points="528,430 544,438 544,664 528,656" fill="${p.slateL}"/>
          <polygon points="544,438 558,431 558,657 544,664" fill="${p.slateR}"/>
          <polygon points="558,448 572,455 572,654 558,647" fill="${p.slateL}"/>
          <polygon points="572,455 584,448 584,648 572,654" fill="${p.slateR}"/>

          <!-- Lower Diagonal Escher Ramp & Twin Cutout Arches -->
          <polygon points="436,560 558,494 574,502 452,568" fill="${p.slateTop}"/>
          <polygon points="436,560 452,568 452,588 436,580" fill="${p.slateL}"/>
          <polygon points="452,568 574,502 574,522 452,588" fill="${p.slateR}"/>
          <path d="M484,562 A7,10 0 0 1 498,562 L498,595 L484,595 Z" fill="${p.skyBot}" opacity="0.76"/>
          <path d="M510,548 A7,10 0 0 1 524,548 L524,581 L510,581 Z" fill="${p.skyBot}" opacity="0.76"/>

          <!-- Lower-Right Glowing Sanctuary Doorway -->
          <polygon points="526,536 556,520 556,576 526,592" fill="${p.slateR}"/>
          <path d="M534,552 A6.5,8.5 0 0 1 547,552 L547,572 L534,572 Z" fill="${p.winGlow}" filter="url(#${u}Glow)"/>
          <path d="M537,554 A3.5,5 0 0 1 544,554 L544,570 L537,570 Z" fill="${p.winCore}" opacity="0.7"/>

          <!-- Stepped Isometric Lower Staircase -->
          <polygon points="454,590 520,624 544,612 478,578" fill="${p.slateTop}"/>
          <polygon points="454,590 520,624 520,642 454,608" fill="${p.slateL}"/>
          <polygon points="520,624 544,612 544,630 520,642" fill="${p.slateR}"/>
          ${isoStairs(456, 588, 6, 3.5, 8, 14, p.slateTop, p.slateDark)}

          <!-- Bottom-Left Green-Domed Sanctuary Chapel -->
          <g transform="translate(394, 586)">
            <polygon points="0,24 22,35 22,68 0,57" fill="${p.chapelWallL}"/>
            <polygon points="22,35 44,24 44,57 22,68" fill="${p.chapelWallR}"/>
            <path d="M1,24 Q22,-5 43,24 Z" fill="${p.chapelDome}"/>
            <path d="M22,2 Q33,10 43,24 L22,24 Z" fill="#275042" opacity="0.5"/>
            <circle cx="22" cy="4" r="2.2" fill="#86efac"/>
            <path d="M7,43 A3.5,5 0 0 1 14,43 L14,55 L7,55 Z" fill="${p.winGlow}" opacity="0.95"/>
            <path d="M30,43 A3.5,5 0 0 1 37,43 L37,55 L30,55 Z" fill="${p.winGlow}" opacity="0.82"/>
          </g>

          <!-- Bottom Entrance Portal + Tiny Ida -->
          <polygon points="478,632 518,652 542,640 502,620" fill="${p.coralTop}"/>
          <polygon points="478,632 518,652 518,668 478,648" fill="${p.coralL}"/>
          <polygon points="518,652 542,640 542,656 518,668" fill="${p.coralR}"/>
          <path d="M510,628 A5.5,7.5 0 0 1 521,628 L521,642 L510,642 Z" fill="${p.coralDeep}"/>
          <g transform="translate(499, 628)">
            <polygon points="5,5 8.5,14 1.5,14" fill="#a855f7"/>
            <circle cx="5" cy="3.5" r="2.2" fill="#ffffff"/>
            <polygon points="5,-1 7.2,2.8 2.8,2.8" fill="#f8fafc"/>
          </g>

          <!-- Mid-Left Bridge & Monument Valley Rotary Crank Wheel -->
          <polygon points="418,412 466,386 484,395 436,421" fill="${p.coralTop}"/>
          <polygon points="418,412 436,421 436,440 418,431" fill="${p.coralL}"/>
          <polygon points="436,421 484,395 484,414 436,440" fill="${p.coralR}"/>
          <g transform="translate(425, 424)">
            <circle cx="0" cy="0" r="6.5" fill="#cbd5e1" stroke="#475569" stroke-width="1.2"/>
            <line x1="-10" y1="0" x2="10" y2="0" stroke="#e2e8f0" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="0" y1="-10" x2="0" y2="10" stroke="#e2e8f0" stroke-width="2.2" stroke-linecap="round"/>
            <circle cx="0" cy="0" r="2.4" fill="#fbbf24"/>
          </g>

          <!-- Sweeping Mid Coral Archway Bridge + 3 Arches + Mid Ida -->
          <polygon points="444,458 564,394 580,402 460,466" fill="${p.coralTop}"/>
          <polygon points="444,458 460,466 460,486 444,478" fill="${p.coralL}"/>
          <polygon points="460,466 580,402 580,422 460,486" fill="${p.coralR}"/>
          <path d="M474,468 A7.5,11 0 0 1 489,468 L489,506 L474,506 Z" fill="${p.skyBot}" opacity="0.78"/>
          <path d="M500,454 A7.5,11 0 0 1 515,454 L515,492 L500,492 Z" fill="${p.skyBot}" opacity="0.78"/>
          <path d="M526,440 A7.5,11 0 0 1 541,440 L541,478 L526,478 Z" fill="${p.skyBot}" opacity="0.78"/>
          <g transform="translate(494, 422)">
            <polygon points="5,5 8.8,15 1.2,15" fill="#9333ea"/>
            <circle cx="5" cy="3.5" r="2.4" fill="#ffffff"/>
            <polygon points="5,-1.5 7.5,2.5 2.5,2.5" fill="#f8fafc"/>
            <circle cx="11" cy="0" r="1.8" fill="#fef08a" filter="url(#${u}Glow)"/>
          </g>

          <!-- Twin Rounded Slate Side Domes -->
          <g transform="translate(432, 336)">
            <polygon points="0,24 24,36 24,58 0,46" fill="${p.domeL}"/>
            <polygon points="24,36 44,26 44,48 24,58" fill="${p.domeR}"/>
            <path d="M0,24 Q22,-4 44,26 Z" fill="${p.domeL}"/>
            <path d="M22,6 Q33,12 44,26 L22,26 Z" fill="${p.domeR}" opacity="0.65"/>
          </g>
          <g transform="translate(524, 336)">
            <polygon points="0,26 20,36 20,58 0,48" fill="${p.domeL}"/>
            <polygon points="20,36 44,24 44,46 20,58" fill="${p.domeR}"/>
            <path d="M0,26 Q22,-4 44,24 Z" fill="${p.domeL}"/>
            <path d="M22,6 Q33,12 44,24 L22,24 Z" fill="${p.domeR}" opacity="0.65"/>
          </g>

          <!-- Belfry Approach Platform, Star Altar & Golden Ladder -->
          <polygon points="462,332 500,352 538,332 500,312" fill="${p.coralTop}"/>
          <polygon points="462,332 500,352 500,392 462,372" fill="${p.coralL}"/>
          <polygon points="500,352 538,332 538,372 500,392" fill="${p.coralR}"/>
          <polygon points="500,324 506,329 500,334 494,329" fill="#fde047" filter="url(#${u}Glow)"/>
          <g stroke="#fde68a" stroke-width="1.4" opacity="0.88">
            <line x1="484" y1="342" x2="484" y2="384"/><line x1="494" y1="347" x2="494" y2="389"/>
            <line x1="484" y1="348" x2="494" y2="353"/><line x1="484" y1="355" x2="494" y2="360"/>
            <line x1="484" y1="362" x2="494" y2="367"/><line x1="484" y1="369" x2="494" y2="374"/>
            <line x1="484" y1="376" x2="494" y2="381"/>
          </g>

          <!-- Upper Gothic Belfry Shaft, Portal Rope & Lancet Windows -->
          <polygon points="468,248 500,264 500,334 468,318" fill="${p.coralL}"/>
          <polygon points="500,264 532,248 532,318 500,334" fill="${p.coralR}"/>
          <path d="M487,298 Q500,278 513,298 L513,328 L487,328 Z" fill="${p.coralDeep}"/>
          <line x1="500" y1="286" x2="500" y2="314" stroke="#fde047" stroke-width="1.6"/>
          <circle cx="500" cy="315" r="2.2" fill="#fbbf24"/>
          <path d="M476,274 Q481,264 486,274 L486,287 L476,287 Z" fill="${p.winGlow}" filter="url(#${u}Glow)"/>
          <path d="M478.5,275 Q481,268 483.5,275 L483.5,285 L478.5,285 Z" fill="${p.winCore}" opacity="0.7"/>
          <path d="M514,274 Q519,264 524,274 L524,287 L514,287 Z" fill="${p.winGlow}" filter="url(#${u}Glow)"/>
          <!-- Flanking Teal Gable Turret Peaks -->
          <polygon points="465,248 476,228 487,248" fill="${p.roofL}"/>
          <polygon points="476,228 487,248 476,253" fill="${p.roofR}"/>
          <polygon points="513,248 524,228 535,248" fill="${p.roofL}"/>
          <polygon points="524,228 535,248 524,253" fill="${p.roofR}"/>

          <!-- Open Golden Bell Chamber -->
          <polygon points="468,242 500,258 532,242 500,226" fill="${p.coralTop}"/>
          <ellipse cx="500" cy="242" rx="15" ry="6" fill="url(#${u}BellGlow)"/>
          <rect x="473" y="176" width="8" height="66" fill="${p.coralL}"/>
          <rect x="481" y="176" width="3" height="66" fill="${p.coralDark}"/>
          <rect x="519" y="176" width="8" height="66" fill="${p.coralR}"/>
          <rect x="516" y="176" width="3" height="66" fill="${p.coralDeep}"/>
          <path d="M481,192 Q500,174 519,192 L519,176 L481,176 Z" fill="${p.coralDark}"/>
          <g class="dmt-bell-sway" filter="url(#${u}Glow)">
            <line x1="500" y1="178" x2="500" y2="194" stroke="#fde047" stroke-width="2.2"/>
            <path d="M489,202 C489,191 511,191 511,202 L516,224 C517,229 483,229 484,224 Z" fill="url(#${u}BellMetal)"/>
            <path d="M486,216 Q500,220 514,216" fill="none" stroke="#fef9c3" stroke-width="1.3" opacity="0.85"/>
            <ellipse cx="500" cy="226" rx="14" ry="3.8" fill="#fef08a"/>
            <circle cx="500" cy="230" r="3.4" fill="#f59e0b"/>
          </g>

          <!-- Ornate Teal Gothic-Pagoda Spire Roof -->
          <polygon points="454,176 500,194 546,176 500,158" fill="${p.roofL}"/>
          <polygon points="500,194 546,176 500,158" fill="${p.roofR}"/>
          <polygon points="480,150 500,160 500,178 480,168" fill="${p.coralL}"/>
          <polygon points="500,160 520,150 520,168 500,178" fill="${p.coralR}"/>
          <path d="M486,161 Q490,155 494,161 L494,170 L486,170 Z" fill="${p.winGlow}" filter="url(#${u}Glow)"/>
          <path d="M506,161 Q510,155 514,161 L514,170 L506,170 Z" fill="${p.winGlow}" filter="url(#${u}Glow)"/>
          <polygon points="474,152 482,134 490,152" fill="${p.roofHi}"/>
          <polygon points="510,152 518,134 526,152" fill="${p.roofR}"/>
          <polygon points="478,150 500,104 500,160" fill="${p.roofL}"/>
          <polygon points="522,150 500,104 500,160" fill="${p.roofR}"/>
          <line x1="500" y1="104" x2="500" y2="160" stroke="${p.roofHi}" stroke-width="1" opacity="0.7"/>
          <polygon points="500,90 504.5,98 500,106 495.5,98" fill="#fde047" filter="url(#${u}Glow)"/>
        </g>
      </svg>`;
  }

  // Tier 2 sparkles + Tier 3 iridescent rainbow wings & rainbow-gold halo overlay
  function renderTierOverlaySVG(lv, uid, child) {
    if (lv < 2) return '';
    const haloY = child ? 84 : 42;
    const wingY = child ? 156 : 122;
    let inner = '';
    if (lv >= 3) {
      inner += `
        <g filter="url(#dmt-gl-${uid})">
          <g class="dmt-wing-l" style="transform-origin:86px ${wingY + 10}px">
            <path d="M84,${wingY} C48,${wingY - 28} 22,${wingY - 32} 16,${wingY - 12} C12,${wingY + 4} 30,${wingY + 16} 50,${wingY + 20} C34,${wingY + 24} 26,${wingY + 36} 36,${wingY + 43} C46,${wingY + 50} 65,${wingY + 40} 80,${wingY + 28} Z" fill="url(#dmt-wg-${uid})" opacity="0.92"/>
          </g>
          <g class="dmt-wing-r" style="transform-origin:114px ${wingY + 10}px">
            <path d="M116,${wingY} C152,${wingY - 28} 178,${wingY - 32} 184,${wingY - 12} C188,${wingY + 4} 170,${wingY + 16} 150,${wingY + 20} C166,${wingY + 24} 174,${wingY + 36} 164,${wingY + 43} C154,${wingY + 50} 135,${wingY + 40} 120,${wingY + 28} Z" fill="url(#dmt-wg-${uid})" opacity="0.92"/>
          </g>
          <ellipse cx="100" cy="${haloY}" rx="25" ry="6.2" fill="none" stroke="url(#dmt-hl-${uid})" stroke-width="5" opacity="0.98"/>
          <ellipse cx="100" cy="${haloY}" rx="25" ry="6.2" fill="none" stroke="#ffffff" stroke-width="1.6" opacity="0.95"/>
        </g>`;
    }
    inner += `
      <g>
        <path class="dmt-wink" d="M36,64 l3,7.5 l7.5,3 l-7.5,3 l-3,7.5 l-3,-7.5 l-7.5,-3 l7.5,-3 Z" fill="#fde047" style="animation-delay:0s"/>
        <path class="dmt-wink" d="M164,72 l2.8,7 l7,2.8 l-7,2.8 l-2.8,7 l-2.8,-7 l-7,-2.8 l7,-2.8 Z" fill="#5eead4" style="animation-delay:.55s"/>
        <path class="dmt-wink" d="M40,186 l2.5,6.2 l6.2,2.5 l-6.2,2.5 l-2.5,6.2 l-2.5,-6.2 l-6.2,-2.5 l6.2,-2.5 Z" fill="#f472b6" style="animation-delay:1.1s"/>
        <path class="dmt-wink" d="M160,192 l2.6,6.6 l6.6,2.6 l-6.6,2.6 l-2.6,6.6 l-2.6,-6.6 l-6.6,-2.6 l6.6,-2.6 Z" fill="#a78bfa" style="animation-delay:1.6s"/>
      </g>`;

    return `<svg class="dmt-tier-over" viewBox="12 24 176 250" aria-hidden="true">
      <defs>
        <linearGradient id="dmt-wg-${uid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="34%" stop-color="#fbcfe8"/>
          <stop offset="68%" stop-color="#bae6fd"/>
          <stop offset="100%" stop-color="#fef08a"/>
        </linearGradient>
        <linearGradient id="dmt-hl-${uid}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#f472b6"/>
          <stop offset="33%" stop-color="#fde047"/>
          <stop offset="66%" stop-color="#5eead4"/>
          <stop offset="100%" stop-color="#c084fc"/>
        </linearGradient>
        <filter id="dmt-gl-${uid}" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>${inner}</svg>`;
  }

  function renderStageInner(state, opts) {
    const D = window.DOCTOR_MODE_DATA;
    const ART = window.DOCTOR_MODE_ART;
    if (!D || !ART) return '';
    const o = opts || {};
    const dark = isTowerDark(state);
    const mode = o.mode || 'overview';
    const showLabels = state && state.doctorTowerLabels === false ? false : true;
    const activeTier = o.activeTier || null;
    const selectedId = o.selectedId || null;
    const st = getStats(state);
    const uid = 'dmt' + (++_uid);

    let nodesHtml = '';
    [3, 2, 1].forEach(lv => {
      const list = st.byTier[lv];
      // Show up to 24 per tier smoothly (auto-scaled)
      const shown = list.slice(0, 24);
      const coords = computeTierPositions(shown.length, lv);
      const dense = shown.length >= 10;
      const med = shown.length >= 6;
      const homeScale = mode === 'home' ? 0.88 : 1;
      const baseW = dense ? 34 : (med ? 40 : 45);
      const baseH = dense ? 46 : (med ? 54 : 60);
      const w = Math.round(baseW * homeScale);
      const h = Math.round(baseH * homeScale);
      const fs = dense ? '7.8px' : (med ? '8.4px' : '8.9px');

      shown.forEach((card, idx) => {
        const pos = coords[idx];
        const dimmed = activeTier && activeTier !== lv;
        const sel = selectedId === card.id;
        const delay = -((idx * 0.55 + lv * 0.4) % 4).toFixed(2);
        const child = isChildCard(card);
        const tierDot = lv === 3
          ? '<span class="dmt-dot-r">✦</span>'
          : lv === 2 ? '<span style="color:#5eead4">✧</span>' : '<span style="color:#c084fc">●</span>';

        nodesHtml += `
          <button type="button"
            class="dmt-pt lv-${lv}${dimmed ? ' is-dim' : ''}${sel ? ' is-selected' : ''}"
            data-dmt-pt="${esc(card.id)}"
            style="left:${pos.x.toFixed(1)}%;top:${pos.y.toFixed(1)}%;animation-delay:${delay}s;--dmt-w:${w}px;--dmt-h:${h}px;--dmt-fs:${fs}"
            title="${esc(card.title)} (${esc(card.thTitle)}) · ทวนรอบ ${lv}">
            <div class="dmt-pt-body">
              <div class="dmt-aura dmt-aura-${lv}"></div>
              ${lv === 3 ? '<div class="dmt-aura-3-core"></div>' : ''}
              ${renderTierOverlaySVG(lv, uid + '-' + idx + '-' + lv, child)}
              <div class="dmt-pt-art">${ART.fullBodySVG(card, dark, uid + '-' + card.id, true)}</div>
            </div>
            ${showLabels ? `<span class="dmt-pt-tag">${tierDot}<span>${esc(shortTitle(card))}</span></span>` : ''}
          </button>`;
      });
    });

    const emptyHint = st.done === 0 ? `
      <div class="dmt-empty-hint">
        <strong>ยังไม่มีคนไข้ลอยขึ้นหอคอย</strong>
        <span>ติ๊กตุ้ม <b>1 · 2 · 3</b> บนการ์ดโรคใน Doctor Mode เพื่อให้คนไข้ลอยขึ้นสวรรค์ 3 ชั้น</span>
      </div>` : '';

    return `
      <div class="dmt-stage ${dark ? 'is-dark' : 'is-light'}${mode === 'home' ? ' is-home' : ''}${o.fullscreen ? ' is-fs' : ''}" data-dmt-stage>
        ${renderTowerBackdropSVG(dark, uid)}
        <button type="button" class="dmt-tier-badge${activeTier === 3 ? ' is-active' : ''}" data-dmt-tier="3" style="top:6%">
          <span class="dmt-dot-r" style="font-size:12px">✦</span>
          <span class="dmt-tb-txt"><b>ชั้น 3 · นางฟ้าสายรุ้ง</b><small>ทวน 3 รอบ · ปีก + แสงรุ้ง</small></span>
          <span class="dmt-tb-cnt is-t3">${st.byTier[3].length}</span>
        </button>
        <button type="button" class="dmt-tier-badge${activeTier === 2 ? ' is-active' : ''}" data-dmt-tier="2" style="top:39%">
          <span style="color:#5eead4">✧</span>
          <span class="dmt-tb-txt"><b>ชั้น 2 · วิบวับ</b><small>ทวน 2 รอบ · ดาววิ้ง</small></span>
          <span class="dmt-tb-cnt is-t2">${st.byTier[2].length}</span>
        </button>
        <button type="button" class="dmt-tier-badge${activeTier === 1 ? ' is-active' : ''}" data-dmt-tier="1" style="top:71%">
          <span style="color:#c084fc">●</span>
          <span class="dmt-tb-txt"><b>ชั้น 1 · สายรุ้งอ่อน</b><small>ทวน 1 รอบ · ออร่าอ่อน</small></span>
          <span class="dmt-tb-cnt is-t1">${st.byTier[1].length}</span>
        </button>
        <div class="dmt-pt-layer">${nodesHtml}</div>
        ${emptyHint}
        <div class="dmt-wait-pill">
          <span class="dmt-wait-dot"></span>
          <span>รอขึ้นหอคอย <b>${st.wait}</b> โรค · แตะคนไข้เพื่อดูการ์ด & เปลี่ยนชั้น</span>
        </div>
        <div class="dmt-popover" data-dmt-pop hidden></div>
      </div>`;
  }

  function renderTowerCardHTML(state, opts) {
    const o = opts || {};
    const mode = o.mode || 'overview';
    const st = getStats(state);
    const dark = isTowerDark(state);
    const showLabels = state && state.doctorTowerLabels === false ? false : true;
    const folded = mode === 'overview' && !!(state && state.doctorTowerFold);
    const openLink = mode === 'home' ? `<a class="dmt-act" href="#/doctor">เปิด Doctor Mode ↗</a>` : '';
    const foldBtn = mode === 'overview'
      ? `<button type="button" class="dmt-act" data-dmt-fold title="พับ/ขยายหอคอย">${folded ? 'ขยาย ▾' : 'ย่อ ▴'}</button>`
      : '';

    return `
      <section class="dmt-card dmt-mode-${mode} ${dark ? 'is-dark' : 'is-light'}" data-dmt-card>
        <div class="dmt-hd">
          <div class="dmt-hd-l">
            <span class="dmt-pill"><i class="dmt-pill-dot"></i>Doctor Sanctuary Tower · สวรรค์ 3 ชั้น (${st.total} โรค)</span>
            <h3>ขึ้นสวรรค์แล้ว <b>${st.done}</b> / ${st.total} โรค (${st.pct}%)
              <small>· ชั้น 1: <b>${st.byTier[1].length}</b> · ชั้น 2: <b>${st.byTier[2].length}</b> · ✦ ชั้น 3 นางฟ้า: <b class="dmt-c3">${st.byTier[3].length}</b></small>
            </h3>
          </div>
          <div class="dmt-hd-r">
            ${!folded ? `<button type="button" class="dmt-act" data-dmt-labels title="เปิด/ซ่อนป้ายชื่อโรค">ป้ายชื่อ: ${showLabels ? 'เปิด' : 'ซ่อน'}</button>` : ''}
            <button type="button" class="dmt-act" data-dmt-theme title="สลับธีมกลางคืน/กลางวัน">${dark ? 'Night' : 'Day'}</button>
            <button type="button" class="dmt-act" data-dmt-fs title="ขยายหอคอยเต็มจอ">⤢ เต็มจอ</button>
            ${foldBtn}
            ${openLink}
          </div>
        </div>
        ${folded ? '' : renderStageInner(state, { mode, activeTier: o.activeTier || null, selectedId: o.selectedId || null })}
      </section>`;
  }

  function renderPopoverHTML(card, lv) {
    const tierLabel = lv === 3 ? '✦ ชั้น 3 · นางฟ้าสายรุ้ง' : lv === 2 ? '✧ ชั้น 2 · สวรรค์วิบวับ' : '● ชั้น 1 · สายรุ้งอ่อน';
    const cut = headlineCutpoint(card);
    return `
      <div class="dmt-pop-hd">
        <div>
          <div class="dmt-pop-sys">${esc(card.systemLabel || '')} · #${esc(card.code || '')}</div>
          <div class="dmt-pop-title">${esc(card.title)}</div>
          <div class="dmt-pop-th">${esc(card.thTitle || '')}</div>
        </div>
        <button type="button" class="dmt-pop-x" data-dmt-pop-close aria-label="ปิด">✕</button>
      </div>
      <div class="dmt-pop-body">
        <div class="dmt-pop-row"><span>ตำแหน่ง:</span><b class="dmt-pop-lv is-lv${lv}">${tierLabel}</b></div>
        ${cut ? `<div class="dmt-pop-row"><span>Cutpoint:</span><code>${esc(cut)}</code></div>` : ''}
        <div class="dmt-pop-foot">
          <div class="dmt-pop-dots" title="เปลี่ยนรอบทวน (กดซ้ำเพื่อลดรอบ)">
            ${[1, 2, 3].map(n => `
              <button type="button" class="dmt-pdot dmt-pdot-${n}${lv >= n ? ' on' : ''}" data-dmt-setlv="${esc(card.id)}|${n}">${n === 3 && lv >= 3 ? '✦' : n}</button>
            `).join('')}
          </div>
          <button type="button" class="dmt-pop-go" data-dmt-open="${esc(card.id)}" style="background:${esc(card.accent || '#fb7185')}">เปิดการ์ดเต็ม ↗</button>
        </div>
      </div>`;
  }

  function openFullscreenModal(state, opts) {
    const o = opts || {};
    const existing = document.getElementById('dmtFsModal');
    if (existing) existing.remove();
    const st = getStats(state);
    const dark = isTowerDark(state);
    const el = document.createElement('div');
    el.id = 'dmtFsModal';
    el.className = 'dmt-fs-backdrop';
    el.innerHTML = `
      <div class="dmt-fs-box ${dark ? 'is-dark' : 'is-light'}" role="dialog" aria-modal="true">
        <div class="dmt-fs-bar">
          <div>
            <strong>Doctor Sanctuary Tower · สวรรค์ 3 ชั้น</strong>
            <span class="dmt-fs-stat">ขึ้นสวรรค์แล้ว ${st.done} / ${st.total} โรค (${st.pct}%) · ชั้น 1: ${st.byTier[1].length} · ชั้น 2: ${st.byTier[2].length} · ✦ ชั้น 3: ${st.byTier[3].length}</span>
          </div>
          <div class="dmt-hd-r">
            <button type="button" class="dmt-act" data-dmt-fs-labels>ป้ายชื่อ: ${state && state.doctorTowerLabels === false ? 'ซ่อน' : 'เปิด'}</button>
            <button type="button" class="dmt-act" data-dmt-fs-theme>${dark ? 'Night' : 'Day'}</button>
            <a class="dmt-act" href="#/doctor" data-dmt-fs-go>Doctor Mode ↗</a>
            <button type="button" class="dmt-act" data-dmt-fs-close>✕ ปิด</button>
          </div>
        </div>
        <div class="dmt-fs-stage">${renderStageInner(state, { mode: 'overview', fullscreen: true })}</div>
      </div>`;
    document.body.appendChild(el);
    const close = () => el.remove();
    el.onclick = e => { if (e.target === el) close(); };
    el.querySelector('[data-dmt-fs-close]').onclick = close;
    el.querySelector('[data-dmt-fs-go]').onclick = close;
    el.querySelector('[data-dmt-fs-theme]').onclick = () => {
      if (state) {
        state.doctorModeTheme = isTowerDark(state) ? 'light' : 'dark';
        if (o.save) o.save();
        if (o.onChange) o.onChange();
      }
      openFullscreenModal(state, o);
    };
    el.querySelector('[data-dmt-fs-labels]').onclick = () => {
      if (state) {
        state.doctorTowerLabels = state.doctorTowerLabels === false ? true : false;
        if (o.save) o.save();
        if (o.onChange) o.onChange();
      }
      openFullscreenModal(state, o);
    };
    bindTowerCard(el, state, {
      ...o,
      onChange: () => {
        if (o.onChange) o.onChange();
        openFullscreenModal(state, o);
      },
      onPickCard: id => {
        close();
        if (o.onPickCard) o.onPickCard(id);
        else location.hash = id ? '#/doctor?card=' + encodeURIComponent(id) : '#/doctor';
      }
    });
  }

  function bindTowerCard(rootEl, state, opts) {
    if (!rootEl) return;
    const o = opts || {};
    const D = window.DOCTOR_MODE_DATA;
    const cards = (D && D.CARDS) || [];

    rootEl.querySelectorAll('[data-dmt-fs]').forEach(b => {
      b.onclick = () => openFullscreenModal(state, o);
    });
    rootEl.querySelectorAll('[data-dmt-theme]').forEach(b => {
      b.onclick = () => {
        if (state) {
          state.doctorModeTheme = isTowerDark(state) ? 'light' : 'dark';
          if (o.save) o.save();
          if (o.onChange) o.onChange();
        }
      };
    });
    rootEl.querySelectorAll('[data-dmt-labels]').forEach(b => {
      b.onclick = () => {
        if (state) {
          state.doctorTowerLabels = state.doctorTowerLabels === false ? true : false;
          if (o.save) o.save();
          if (o.onChange) o.onChange();
        }
      };
    });
    rootEl.querySelectorAll('[data-dmt-fold]').forEach(b => {
      b.onclick = () => {
        if (state) {
          state.doctorTowerFold = !state.doctorTowerFold;
          if (o.save) o.save();
          if (o.onChange) o.onChange();
        }
      };
    });

    rootEl.querySelectorAll('[data-dmt-stage]').forEach(stage => {
      let activeTier = null;
      const pop = stage.querySelector('[data-dmt-pop]');

      const closePop = () => {
        if (pop) pop.hidden = true;
        stage.querySelectorAll('.dmt-pt.is-selected').forEach(n => n.classList.remove('is-selected'));
      };

      stage.onclick = () => closePop();

      stage.querySelectorAll('[data-dmt-tier]').forEach(btn => {
        btn.onclick = e => {
          e.stopPropagation();
          const t = +btn.dataset.dmtTier;
          activeTier = activeTier === t ? null : t;
          stage.querySelectorAll('[data-dmt-tier]').forEach(x => x.classList.toggle('is-active', +x.dataset.dmtTier === activeTier));
          stage.querySelectorAll('.dmt-pt').forEach(pt => {
            const isMatch = !activeTier || pt.classList.contains('lv-' + activeTier);
            pt.classList.toggle('is-dim', !isMatch);
          });
        };
      });

      stage.querySelectorAll('[data-dmt-pt]').forEach(ptBtn => {
        ptBtn.onclick = e => {
          e.stopPropagation();
          const id = ptBtn.dataset.dmtPt;
          const card = cards.find(c => c.id === id);
          if (!card || !pop) return;
          stage.querySelectorAll('.dmt-pt').forEach(n => n.classList.toggle('is-selected', n === ptBtn));
          const lv = getReviewLevel(state, id);
          pop.innerHTML = renderPopoverHTML(card, lv);
          pop.hidden = false;

          const xBtn = pop.querySelector('[data-dmt-pop-close]');
          if (xBtn) xBtn.onclick = ev => { ev.stopPropagation(); closePop(); };

          pop.querySelectorAll('[data-dmt-setlv]').forEach(db => {
            db.onclick = ev => {
              ev.stopPropagation();
              const parts = db.dataset.dmtSetlv.split('|');
              setReviewLevel(state, parts[0], +parts[1], o.save);
              if (o.onChange) o.onChange();
            };
          });

          const goBtn = pop.querySelector('[data-dmt-open]');
          if (goBtn) {
            goBtn.onclick = ev => {
              ev.stopPropagation();
              if (o.onPickCard) o.onPickCard(id);
              else location.hash = '#/doctor?card=' + encodeURIComponent(id);
            };
          }
        };
      });
    });
  }

  window.DOCTOR_MODE_MAP = {
    getStats,
    isTowerDark,
    renderTowerCardHTML,
    bindTowerCard,
    openFullscreenModal
  };
})();
