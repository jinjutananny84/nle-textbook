/* Doctor Mode — Translucent Ida / Monument Valley 2D Vector SVG Art Engine (Endo/Repro + Nervous System) */
(function () {
  'use strict';

  const NEURO_KEYS = new Set([
    'ais', 'ich', 'sah', 'edhsdh', 'bacmen', 'viralmen', 'tbmen', 'crypto',
    'status', 'febrile', 'mg', 'gbs', 'cord', 'parkinson', 'dementia', 'bells'
  ]);

  const MSK_KEYS = new Set([
    'septic', 'gout', 'cppd', 'ra', 'oa', 'as', 'psa',
    'sle', 'ssc', 'dmpm', 'gca', 'anca', 'osteo', 'rickets',
    'compartment', 'hnp', 'necfasc'
  ]);

  function heightChartSVG(isDark, isToddler, isShort) {
    const line = isDark ? 'rgba(148,163,184,0.22)' : 'rgba(30,41,59,0.18)';
    const major = isDark ? 'rgba(226,232,240,0.42)' : 'rgba(15,23,42,0.48)';
    const txt = isDark ? 'rgba(203,213,225,0.68)' : 'rgba(30,41,59,0.62)';
    let rows = '';
    const startCm = isToddler ? 120 : 190;
    const endCm = isToddler ? 60 : 130;
    for (let cm = startCm, y = 18; cm >= endCm; cm -= 5, y += 17) {
      const isMaj = cm % 10 === 0;
      rows += `<line x1="25" y1="${y}" x2="175" y2="${y}" stroke="${isMaj ? major : line}" stroke-width="${isMaj ? 1.2 : 0.65}"/>`;
      if (isMaj) {
        rows += `<text x="21" y="${y + 3}" text-anchor="end" font-size="7.5" font-weight="700" fill="${txt}" font-family="ui-monospace,monospace">${cm}</text>`;
        rows += `<text x="179" y="${y + 3}" text-anchor="start" font-size="7.5" font-weight="700" fill="${txt}" font-family="ui-monospace,monospace">${cm}</text>`;
      }
    }
    if (isShort) {
      rows += `<line x1="25" y1="62" x2="175" y2="62" stroke="#eab308" stroke-width="1.2" stroke-dasharray="3 2" opacity="0.8"/>`;
    }
    return rows;
  }

  /* 3-face shaded isometric Ida pedestal (lit top, left face, shaded right face) + accent rim */
  function idaPedestalSVG(accent, isDark) {
    const top = isDark ? '#2a3156' : '#ece4dc';
    const top2 = isDark ? '#222846' : '#e2d7cc';
    const left = isDark ? '#1b2040' : '#d8cabd';
    const right = isDark ? '#12162c' : '#c4b3a4';
    return `
      <g>
        <ellipse cx="100" cy="262" rx="62" ry="7" fill="#0f172a" opacity="${isDark ? 0.35 : 0.08}"/>
        <polygon points="40,246 100,264 100,272 40,254" fill="${left}"/>
        <polygon points="160,246 100,264 100,272 160,254" fill="${right}"/>
        <polygon points="100,228 160,246 100,264 40,246" fill="${top}"/>
        <polygon points="100,233 143,246 100,259 57,246" fill="${top2}"/>
        <polygon points="40,246 100,264 100,266.5 40,248.5" fill="${accent}" opacity="0.55"/>
        <polygon points="160,246 100,264 100,266.5 160,248.5" fill="${accent}" opacity="0.32"/>
        <ellipse cx="100" cy="246" rx="27" ry="6" fill="${isDark ? '#020617' : '#64748b'}" opacity="${isDark ? 0.45 : 0.16}"/>
      </g>`;
  }

  function rainbowWinksSVG() {
    return `
      <g class="dm-winks" aria-hidden="true">
        <path class="dm-wink" d="M44,58 l1.6,4.2 l4.2,1.6 l-4.2,1.6 l-1.6,4.2 l-1.6,-4.2 l-4.2,-1.6 l4.2,-1.6 Z" fill="#fde047" style="animation-delay:0s"/>
        <path class="dm-wink" d="M156,64 l1.5,3.9 l3.9,1.5 l-3.9,1.5 l-1.5,3.9 l-1.5,-3.9 l-3.9,-1.5 l3.9,-1.5 Z" fill="#5eead4" style="animation-delay:1.1s"/>
        <path class="dm-wink" d="M38,142 l1.4,3.6 l3.6,1.4 l-3.6,1.4 l-1.4,3.6 l-1.4,-3.6 l-3.6,-1.4 l3.6,-1.4 Z" fill="#f472b6" style="animation-delay:2.2s"/>
        <path class="dm-wink" d="M162,150 l1.5,3.8 l3.8,1.5 l-3.8,1.5 l-1.5,3.8 l-1.5,-3.8 l-3.8,-1.5 l3.8,-1.5 Z" fill="#a78bfa" style="animation-delay:3.1s"/>
        <path class="dm-wink" d="M52,204 l1.2,3.1 l3.1,1.2 l-3.1,1.2 l-1.2,3.1 l-1.2,-3.1 l-3.1,-1.2 l3.1,-1.2 Z" fill="#38bdf8" style="animation-delay:1.8s"/>
        <circle class="dm-wink" cx="150" cy="208" r="1.9" fill="#fde047" style="animation-delay:2.7s"/>
      </g>
    `;
  }

  /* Neuro ID Portrait (16 cards) */
  function neuroPortraitSVG(card, isDark, uid) {
    const id = card.artKey;
    const bg = isDark ? '#11182c' : '#f3efe9';
    const bodyL = isDark ? 'rgba(186,230,253,0.2)' : 'rgba(255,255,255,0.92)';
    const bodyR = isDark ? 'rgba(125,211,252,0.1)' : 'rgba(203,213,225,0.65)';
    const glassStroke = isDark ? '#67e8f9' : '#94a3b8';
    const isElder = id === 'parkinson' || id === 'dementia';
    const isThin = id === 'tbmen' || id === 'crypto';
    const isToddler = id === 'febrile';
    const headRx = isThin ? 26 : (isToddler ? 33 : 30);
    const headRy = isToddler ? 31 : 33;
    const hairCol = isElder ? '#cbd5e1' : (isDark ? '#38bdf8' : '#334155');
    const hairOp = isElder ? 0.85 : (isDark ? 0.36 : 0.84);

    return `
      <svg viewBox="0 0 160 200" class="dm-svg" aria-hidden="true">
        <defs>
          <linearGradient id="ps-${uid}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${isDark ? '#f8e3d6' : '#fce5d4'}"/>
            <stop offset="100%" stop-color="${isDark ? '#dfb49b' : '#e6bda3'}"/>
          </linearGradient>
        </defs>
        <rect width="160" height="200" fill="${bg}"/>
        <polygon points="80,0 148,200 12,200" fill="${card.accent}" opacity="${isDark ? 0.08 : 0.05}"/>

        <path d="M26,200 L48,136 Q80,126 112,136 L134,200 Z" fill="${bodyL}" stroke="${glassStroke}" stroke-opacity="0.35" stroke-width="1"/>
        <path d="M80,131 Q98,132 112,136 L134,200 L80,200 Z" fill="${bodyR}"/>
        <rect x="66" y="106" width="28" height="32" rx="12" fill="url(#ps-${uid})"/>

        ${(id === 'sah' || id === 'bacmen' || id === 'tbmen') ? `
          <line x1="62" y1="114" x2="62" y2="132" stroke="${card.accent}" stroke-width="2" stroke-linecap="round" opacity="0.8"/>
          <line x1="98" y1="114" x2="98" y2="132" stroke="${card.accent}" stroke-width="2" stroke-linecap="round" opacity="0.8"/>
        ` : ''}

        <ellipse cx="80" cy="${isToddler ? 82 : 76}" rx="${headRx}" ry="${headRy}" fill="url(#ps-${uid})" stroke="${glassStroke}" stroke-opacity="${isDark ? 0.48 : 0.18}" stroke-width="1"/>
        <path d="M80,${(isToddler ? 82 : 76) - headRy} A${headRx},${headRy} 0 0 1 80,${(isToddler ? 82 : 76) + headRy} Z" fill="#0f172a" opacity="${isDark ? 0.14 : 0.06}"/>

        <path d="M${80 - headRx + 2},${isToddler ? 72 : 67} C${80 - headRx + 4},${isToddler ? 45 : 38} 64,${isToddler ? 44 : 34} 80,${isToddler ? 44 : 34} C96,${isToddler ? 44 : 34} ${80 + headRx - 4},${isToddler ? 45 : 38} ${80 + headRx - 2},${isToddler ? 72 : 67} C98,54 90,50 80,51 C70,50 62,54 ${80 - headRx + 2},${isToddler ? 72 : 67} Z" fill="${hairCol}" fill-opacity="${hairOp}"/>

        ${(id === 'ich' || id === 'bacmen' || id === 'febrile') ? `
          <ellipse cx="59" cy="${isToddler ? 90 : 85}" rx="8.5" ry="5" fill="#ef4444" opacity="0.45"/>
          <ellipse cx="101" cy="${isToddler ? 90 : 85}" rx="8.5" ry="5" fill="#ef4444" opacity="0.45"/>
        ` : ''}

        ${id === 'edhsdh' ? `<ellipse cx="53" cy="64" rx="8" ry="10" fill="#7e22ce" opacity="0.62"/><ellipse cx="53" cy="64" rx="4.5" ry="6" fill="#be123c" opacity="0.65"/>` : ''}
        ${id === 'bacmen' ? `<g fill="#9f1239" opacity="0.88"><circle cx="58" cy="94" r="1.6"/><circle cx="64" cy="100" r="1.4"/><circle cx="96" cy="96" r="1.5"/><circle cx="74" cy="118" r="1.5"/><circle cx="88" cy="122" r="1.6"/></g>` : ''}
        ${id === 'crypto' ? `<g><circle cx="58" cy="88" r="3" fill="#e11d48" opacity="0.7"/><circle cx="58" cy="88" r="1" fill="#fce7f3"/><circle cx="100" cy="84" r="2.8" fill="#e11d48" opacity="0.7"/><circle cx="100" cy="84" r="0.9" fill="#fce7f3"/></g>` : ''}

        ${id === 'ais' ? `
          <path d="M60,66 Q67,62 73,66 M87,66 Q93,62 100,66" fill="none" stroke="#475569" stroke-width="1.3" stroke-linecap="round"/>
          <circle cx="64" cy="76" r="3.1" fill="#0f172a"/><circle cx="90" cy="76" r="3.1" fill="#0f172a"/>
        ` : id === 'ich' || id === 'edhsdh' ? `
          <circle cx="67" cy="76" r="5.6" fill="#0f172a" stroke="${card.accent}" stroke-width="1.2"/>
          <circle cx="93" cy="76" r="2.5" fill="#0f172a"/>
        ` : id === 'sah' ? `
          <path d="M61,76 L73,76 M87,76 L99,76" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M40,50 L44,58 L38,60 L45,67" fill="none" stroke="#f97316" stroke-width="2" stroke-linecap="round" class="dm-pulse"/>
        ` : id === 'status' ? `
          <circle cx="67" cy="76" r="4.8" fill="#ffffff" fill-opacity="0.9"/><circle cx="67" cy="72.5" r="2.3" fill="#0f172a"/>
          <circle cx="93" cy="76" r="4.8" fill="#ffffff" fill-opacity="0.9"/><circle cx="93" cy="72.5" r="2.3" fill="#0f172a"/>
        ` : id === 'mg' || id === 'tbmen' ? `
          <path d="M61,75 Q67,79 73,75" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="${id === 'tbmen' ? 91 : 93}" cy="76" r="3.1" fill="#0f172a"/>
        ` : id === 'bells' ? `
          <line x1="60" y1="67" x2="73" y2="67" stroke="#94a3b8" stroke-width="1.2"/>
          <path d="M87,66 Q93,61 100,66" fill="none" stroke="#475569" stroke-width="1.5" stroke-linecap="round"/>
          <circle cx="67" cy="76" r="5" fill="#fff" fill-opacity="0.88" stroke="#f43f5e" stroke-width="1"/><circle cx="67" cy="76" r="2.6" fill="#0f172a"/>
          <circle cx="93" cy="76" r="3" fill="#0f172a"/>
        ` : `
          <circle cx="67" cy="${isToddler ? 81 : 76}" r="3.1" fill="#0f172a"/>
          <circle cx="93" cy="${isToddler ? 81 : 76}" r="3.1" fill="#0f172a"/>
        `}

        ${id === 'ais' || id === 'bells' ? `
          <path d="M73,94 Q80,95 86,99" fill="none" stroke="#9f5f53" stroke-width="2" stroke-linecap="round"/>
        ` : id === 'viralmen' ? `
          <path d="M74,95 Q80,97 86,95" fill="none" stroke="#9f5f53" stroke-width="1.8" stroke-linecap="round"/>
          <circle cx="88" cy="94" r="2.2" fill="#ef4444"/><circle cx="91" cy="96" r="1.8" fill="#fca5a5" stroke="#ef4444" stroke-width="0.8"/>
        ` : id === 'status' ? `
          <ellipse cx="80" cy="96" rx="7" ry="2.8" fill="#6366f1" opacity="0.72"/>
          <circle cx="87" cy="97" r="2.1" fill="#dc2626"/>
        ` : id === 'parkinson' || id === 'gbs' || id === 'mg' ? `
          <line x1="74" y1="96" x2="86" y2="96" stroke="#9f5f53" stroke-width="1.8" stroke-linecap="round"/>
        ` : `
          <path d="M74,${isToddler ? 98 : 95} Q80,${isToddler ? 101 : 98} 86,${isToddler ? 98 : 95}" fill="none" stroke="#9f5f53" stroke-width="1.8" stroke-linecap="round"/>
        `}
      </svg>
    `;
  }

  /* Neuro Full-Body SVG (16 cards) */
  function neuroFullBodySVG(card, isDark, uid, mini) {
    const id = card.artKey;
    const bg = isDark ? '#0e1528' : '#f7f4ef';
    const glassFillL = isDark ? 'rgba(186,230,253,0.18)' : 'rgba(255,255,255,0.88)';
    const glassFillR = isDark ? 'rgba(56,189,248,0.11)' : 'rgba(203,213,225,0.52)';
    const glassStroke = isDark ? '#67e8f9' : '#94a3b8';
    const glowColor = card.glowColor || card.accent || '#38bdf8';

    const isAct = org => (card.activeOrgans || []).includes(org);
    const wFill = isDark ? 'rgba(248,250,252,0.22)' : 'rgba(100,116,139,0.18)';
    const wStroke = isDark ? 'rgba(248,250,252,0.42)' : 'rgba(100,116,139,0.38)';
    const orgS = (org, col) => isAct(org)
      ? `fill="${col}" fill-opacity="0.92" stroke="#ffffff" stroke-width="0.9" filter="url(#og-${uid})"`
      : `fill="${wFill}" stroke="${wStroke}" stroke-width="0.7"`;

    const isToddler = id === 'febrile';
    const isThin = id === 'tbmen' || id === 'crypto';
    const isHemi = id === 'ais' || id === 'ich' || id === 'edhsdh';
    const isStooped = id === 'parkinson';
    const isWideGait = id === 'dementia';
    const bodyTransform = isToddler ? 'translate(0, 56) scale(0.76)' : '';

    return `
      <svg viewBox="${mini ? '26 30 148 242' : '0 0 200 274'}" class="dm-svg" aria-hidden="true">
        <defs>
          <filter id="og-${uid}" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="3.5" result="b"/>
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        ${mini ? '' : `<rect width="200" height="274" fill="${bg}"/>${heightChartSVG(isDark, isToddler)}`}
        ${idaPedestalSVG(card.accent, isDark)}
        ${rainbowWinksSVG()}

        <g class="dm-float">
          <g transform="${bodyTransform}" style="transform-origin:100px 236px">
            <line x1="${isWideGait ? 84 : 90}" y1="184" x2="${isWideGait ? 80 : 90}" y2="236" stroke="${isDark ? '#cbd5e1' : '#64748b'}" stroke-width="${isThin ? 4.2 : 5.5}" stroke-linecap="round"/>
            <line x1="${isWideGait ? 116 : 110}" y1="184" x2="${isWideGait ? 120 : (isHemi ? 116 : 110)}" y2="236" stroke="${isHemi || id === 'gbs' || id === 'cord' ? card.accent : (isDark ? '#94a3b8' : '#475569')}" stroke-width="${isThin ? 4.2 : 5.5}" stroke-linecap="round" stroke-opacity="${isHemi ? 0.65 : 1}"/>

            ${id === 'gbs' ? `<path d="M78,228 L78,200 M74,205 L78,200 L82,205 M122,228 L122,200 M118,205 L122,200 L126,205" fill="none" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round" class="dm-pulse"/>` : ''}
            ${id === 'bacmen' ? `<g fill="#be123c"><circle cx="89" cy="206" r="1.7"/><circle cx="111" cy="214" r="1.7"/><circle cx="91" cy="222" r="1.5"/></g>` : ''}

            <line x1="74" y1="112" x2="${isStooped ? 68 : (id === 'status' ? 46 : 58)}" y2="${id === 'status' ? 132 : (isStooped ? 148 : 154)}" stroke="${isDark ? '#cbd5e1' : '#64748b'}" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="126" y1="112" x2="${isHemi ? 130 : (isStooped ? 132 : (id === 'status' ? 154 : 142))}" y2="${isHemi ? 168 : (id === 'status' ? 132 : (isStooped ? 148 : 154))}" stroke="${isHemi ? card.accent : (isDark ? '#94a3b8' : '#475569')}" stroke-width="4.5" stroke-linecap="round" stroke-opacity="${isHemi ? 0.65 : 1}"/>

            ${id === 'parkinson' ? `<path d="M58,146 Q61,150 58,154 M53,147 Q56,150 53,153" fill="none" stroke="#818cf8" stroke-width="1.6" stroke-linecap="round"/>` : ''}
            ${id === 'status' ? `<path d="M38,126 Q42,132 38,138 M162,126 Q158,132 162,138" fill="none" stroke="#a78bfa" stroke-width="1.8" stroke-linecap="round" class="dm-pulse"/>` : ''}

            <polygon points="100,90 ${isThin ? 124 : 132},188 ${isThin ? 76 : 68},188" fill="${glassFillL}" stroke="${glassStroke}" stroke-opacity="0.45" stroke-width="1.2"/>
            <polygon points="100,90 ${isThin ? 124 : 132},188 100,188" fill="${glassFillR}"/>

            <!-- Spinal Cord Column -->
            <line x1="100" y1="90" x2="100" y2="178" stroke="${isAct('spine') ? '#fb7185' : wStroke}" stroke-width="${isAct('spine') ? 3.8 : 1.8}" stroke-dasharray="${isAct('spine') ? '' : '3 3'}" filter="${isAct('spine') ? `url(#og-${uid})` : ''}"/>
            ${id === 'cord' ? `<line x1="72" y1="154" x2="128" y2="154" stroke="#fb7185" stroke-width="2.6" stroke-dasharray="4 2" class="dm-pulse"/>` : ''}

            <!-- Calm White Organs (ONLY active glows!) -->
            <path d="M97,114 C88,113 82,122 83,134 C84,139 92,138 97,134 Z" ${orgS('lungs', glowColor)} class="${isAct('lungs') ? 'dm-pulse' : ''}"/>
            <path d="M103,114 C112,113 118,122 117,134 C116,139 108,138 103,134 Z" ${orgS('lungs', glowColor)} class="${isAct('lungs') ? 'dm-pulse' : ''}"/>
            <path d="M101,123 C100,119 94,120 95,126 C96,132 102,136 104,138 C107,135 110,130 109,125 C108,120 102,120 101,123 Z" ${orgS('heart', '#fb7185')} class="${isAct('heart') ? 'dm-pulse' : ''}"/>
            <path d="M84,142 Q93,137 104,142 Q100,149 95,151 Q87,152 84,148 Z" ${orgS('liver', '#f87171')}/>
            <ellipse cx="88" cy="162" rx="4" ry="6" ${orgS('kidneys', '#f87171')}/>
            <ellipse cx="112" cy="162" rx="4" ry="6" ${orgS('kidneys', '#f87171')}/>

            <!-- Head + Glowing Brain -->
            <ellipse cx="${isStooped ? 104 : 100}" cy="${isStooped ? 72 : 68}" rx="17" ry="17.5" fill="${isDark ? '#f8fafc' : '#fce5d4'}" stroke="${glassStroke}" stroke-opacity="0.45" stroke-width="1"/>
            <path d="M${(isStooped ? 104 : 100) - 9},${isStooped ? 68 : 64} C${(isStooped ? 104 : 100) - 10},${isStooped ? 58 : 54} ${(isStooped ? 104 : 100) + 10},${isStooped ? 58 : 54} ${(isStooped ? 104 : 100) + 9},${isStooped ? 68 : 64} Z" ${orgS('brain', glowColor)} class="${isAct('brain') ? 'dm-pulse' : ''}"/>
            <circle cx="${(isStooped ? 104 : 100) - 5}" cy="${isStooped ? 73 : 69}" r="2" fill="#0f172a"/>
            <circle cx="${(isStooped ? 104 : 100) + 5}" cy="${isStooped ? 73 : 69}" r="2" fill="#0f172a"/>
          </g>
        </g>
      </svg>
    `;
  }

  /* MSK & Rheumatology ID Portrait (17 cards) */
  function mskPortraitSVG(card, isDark, uid) {
    const id = card.artKey;
    const bg = isDark ? '#11182c' : '#f3efe9';
    const bodyL = isDark ? 'rgba(186,230,253,0.2)' : 'rgba(255,255,255,0.92)';
    const bodyR = isDark ? 'rgba(125,211,252,0.1)' : 'rgba(203,213,225,0.65)';
    const glassStroke = isDark ? '#67e8f9' : '#94a3b8';
    const isElder = id === 'cppd' || id === 'oa' || id === 'gca' || id === 'osteo';
    const isFemale = id === 'sle' || id === 'ssc' || id === 'osteo' || id === 'ra';
    const headRx = id === 'rickets' ? 35 : (id === 'ssc' ? 26 : 30);
    const headRy = id === 'rickets' ? 36 : 33;
    const hairCol = isElder ? '#cbd5e1' : (isDark ? '#38bdf8' : '#334155');
    const hairOp = isElder ? 0.85 : (isDark ? 0.36 : 0.84);
    const skin0 = id === 'ra' || id === 'necfasc' ? (isDark ? '#f1e4dc' : '#f7ece4') : (isDark ? '#f8e3d6' : '#fce5d4');
    const skin1 = id === 'ra' || id === 'necfasc' ? (isDark ? '#d5c4ba' : '#e0d2c8') : (isDark ? '#dfb49b' : '#e6bda3');

    return `
      <svg viewBox="0 0 160 200" class="dm-svg" aria-hidden="true">
        <defs>
          <linearGradient id="ps-${uid}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${skin0}"/><stop offset="100%" stop-color="${skin1}"/>
          </linearGradient>
        </defs>
        <rect width="160" height="200" fill="${bg}"/>
        <polygon points="80,0 148,200 12,200" fill="${card.accent}" opacity="${isDark ? 0.08 : 0.05}"/>

        <path d="M26,200 L48,136 Q80,126 112,136 L134,200 Z" fill="${bodyL}" stroke="${glassStroke}" stroke-opacity="0.35" stroke-width="1"/>
        <path d="M80,131 Q98,132 112,136 L134,200 L80,200 Z" fill="${bodyR}"/>
        <rect x="66" y="106" width="28" height="32" rx="12" fill="url(#ps-${uid})"/>

        ${id === 'dmpm' ? `<polygon points="58,136 80,174 102,136 92,134 80,158 68,134" fill="#c026d3" opacity="0.52"/>` : ''}
        ${isFemale ? `<path d="M42,78 C40,42 60,34 80,34 C100,34 120,42 118,78 L115,114 C104,118 92,118 80,118 C68,118 56,118 45,114 Z" fill="${hairCol}" opacity="${id === 'sle' ? 0.55 : 0.8}"/>` : ''}

        <ellipse cx="48" cy="78" rx="4.5" ry="8" fill="url(#ps-${uid})"/>
        <ellipse cx="112" cy="78" rx="4.5" ry="8" fill="url(#ps-${uid})"/>
        ${id === 'gout' ? `<circle cx="46" cy="72" r="4" fill="#fefce8" stroke="#eab308" stroke-width="1"/><circle cx="114" cy="74" r="3.5" fill="#fefce8" stroke="#eab308" stroke-width="1"/>` : ''}

        <ellipse cx="80" cy="76" rx="${headRx}" ry="${headRy}" fill="url(#ps-${uid})" stroke="${glassStroke}" stroke-opacity="${isDark ? 0.48 : 0.18}" stroke-width="1"/>
        <path d="M80,${76 - headRy} A${headRx},${headRy} 0 0 1 80,${76 + headRy} Z" fill="#0f172a" opacity="${isDark ? 0.14 : 0.06}"/>

        <path d="M${80 - headRx + 2},67 C${80 - headRx + 4},38 64,34 80,34 C96,34 ${80 + headRx - 4},38 ${80 + headRx - 2},67 C98,52 90,48 80,49 C70,48 62,52 ${80 - headRx + 2},67 Z" fill="${hairCol}" fill-opacity="${hairOp}"/>
        ${id === 'psa' ? `<path d="M54,54 Q66,46 78,52 Q92,46 106,54" fill="none" stroke="#e11d48" stroke-width="4" stroke-linecap="round" opacity="0.8"/><path d="M56,53 Q68,47 78,51 Q90,47 104,53" fill="none" stroke="#f8fafc" stroke-width="1.6" stroke-dasharray="3 3"/>` : ''}
        ${id === 'sle' ? `<path d="M53,82 Q63,78 74,82 L86,82 Q97,78 107,82 Q105,92 94,91 Q84,89 80,85 Q76,89 66,91 Q55,92 53,82 Z" fill="#e11d48" opacity="0.65"/>` : ''}
        ${id === 'dmpm' ? `<ellipse cx="67" cy="73" rx="9" ry="4.5" fill="#9333ea" opacity="0.58"/><ellipse cx="93" cy="73" rx="9" ry="4.5" fill="#9333ea" opacity="0.58"/>` : ''}
        ${id === 'gca' ? `<path d="M52,66 Q56,62 53,58 Q57,54 54,50" fill="none" stroke="#ef4444" stroke-width="2.4" stroke-linecap="round" class="dm-pulse"/>` : ''}
        ${id === 'anca' ? `<path d="M77,78 Q80,85 83,78" fill="none" stroke="#be123c" stroke-width="2.2" stroke-linecap="round"/><circle cx="80" cy="87" r="2" fill="#dc2626"/>` : ''}
        ${id === 'ssc' ? `<g fill="#e11d48" opacity="0.72"><circle cx="62" cy="86" r="1.4"/><circle cx="98" cy="84" r="1.4"/><circle cx="95" cy="90" r="1.2"/></g>` : ''}
        ${id === 'septic' || id === 'necfasc' ? `<ellipse cx="59" cy="85" rx="8" ry="4.5" fill="#ef4444" opacity="0.42"/><ellipse cx="101" cy="85" rx="8" ry="4.5" fill="#ef4444" opacity="0.42"/>` : ''}

        ${id === 'as' || id === 'ra' ? `
          <circle cx="67" cy="76" r="5.5" fill="#fecdd3" stroke="#e11d48" stroke-width="1.2"/>
          <circle cx="67" cy="76" r="2.8" fill="#0f172a"/>
          <circle cx="93" cy="76" r="3" fill="#0f172a"/>
        ` : `
          <circle cx="67" cy="76" r="3.1" fill="#0f172a"/>
          <circle cx="93" cy="76" r="3.1" fill="#0f172a"/>
        `}

        ${id === 'ssc' ? `<ellipse cx="80" cy="95" rx="4.5" ry="2" fill="#9f5f53"/>`
          : (id === 'septic' || id === 'compartment' || id === 'hnp' || id === 'gout')
          ? `<path d="M73,97 Q80,93 87,97" fill="none" stroke="#9f5f53" stroke-width="1.9" stroke-linecap="round"/>`
          : `<path d="M74,95 Q80,98 86,95" fill="none" stroke="#9f5f53" stroke-width="1.8" stroke-linecap="round"/>`}
      </svg>
    `;
  }

  /* MSK & Rheumatology Full-Body SVG (17 cards) */
  function mskFullBodySVG(card, isDark, uid, mini) {
    const id = card.artKey;
    const bg = isDark ? '#0e1528' : '#f7f4ef';
    const glassFillL = isDark ? 'rgba(186,230,253,0.18)' : 'rgba(255,255,255,0.88)';
    const glassFillR = isDark ? 'rgba(56,189,248,0.11)' : 'rgba(203,213,225,0.52)';
    const glassStroke = isDark ? '#67e8f9' : '#94a3b8';
    const glowColor = card.glowColor || card.accent || '#fb7185';

    const isAct = org => (card.activeOrgans || []).includes(org);
    const wFill = isDark ? 'rgba(248,250,252,0.22)' : 'rgba(100,116,139,0.18)';
    const wStroke = isDark ? 'rgba(248,250,252,0.42)' : 'rgba(100,116,139,0.38)';
    const orgS = (org, col) => isAct(org)
      ? `fill="${col}" fill-opacity="0.92" stroke="#ffffff" stroke-width="0.9" filter="url(#og-${uid})"`
      : `fill="${wFill}" stroke="${wStroke}" stroke-width="0.7"`;

    const isBowed = id === 'oa' || id === 'rickets';
    const isKyph = id === 'as' || id === 'osteo';
    const isShort = id === 'osteo';
    const isWide = id === 'gout' || id === 'oa';
    const bodyTransform = isShort ? 'translate(0, 22) scale(0.9)' : '';

    return `
      <svg viewBox="${mini ? '26 30 148 242' : '0 0 200 274'}" class="dm-svg" aria-hidden="true">
        <defs>
          <filter id="og-${uid}" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="3.5" result="b"/>
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        ${mini ? '' : `<rect width="200" height="274" fill="${bg}"/>${heightChartSVG(isDark, false, isShort)}`}
        ${idaPedestalSVG(card.accent, isDark)}
        ${rainbowWinksSVG()}

        <g class="dm-float">
          <g transform="${bodyTransform}" style="transform-origin:100px 236px">
            ${isBowed ? `
              <path d="M90,184 Q78,210 90,236" fill="none" stroke="${isDark ? '#cbd5e1' : '#64748b'}" stroke-width="5.5" stroke-linecap="round"/>
              <path d="M110,184 Q122,210 110,236" fill="none" stroke="${isDark ? '#94a3b8' : '#475569'}" stroke-width="5.5" stroke-linecap="round"/>
            ` : `
              <line x1="90" y1="184" x2="90" y2="${id === 'septic' ? 228 : 236}" stroke="${isDark ? '#cbd5e1' : '#64748b'}" stroke-width="5.5" stroke-linecap="round"/>
              <line x1="110" y1="184" x2="110" y2="236" stroke="${isDark ? '#94a3b8' : '#475569'}" stroke-width="5.5" stroke-linecap="round"/>
            `}

            ${id === 'septic' || id === 'cppd' ? `<circle cx="90" cy="208" r="8.5" fill="${card.accent}" fill-opacity="0.72" filter="url(#og-${uid})" class="dm-pulse"/>` : ''}
            ${id === 'gout' ? `<circle cx="88" cy="236" r="7" fill="#ef4444" fill-opacity="0.85" filter="url(#og-${uid})" class="dm-pulse"/>` : ''}
            ${id === 'as' ? `<circle cx="90" cy="234" r="5.5" fill="#f43f5e" fill-opacity="0.72"/><circle cx="110" cy="234" r="5.5" fill="#f43f5e" fill-opacity="0.72"/>` : ''}
            ${id === 'anca' ? `<g fill="#9f1239"><circle cx="88" cy="206" r="2.2"/><circle cx="92" cy="216" r="2"/><circle cx="111" cy="210" r="2.2"/><circle cx="108" cy="222" r="2"/><circle cx="90" cy="226" r="1.8"/></g>` : ''}
            ${id === 'compartment' ? `<ellipse cx="90" cy="218" rx="8.5" ry="15" fill="#dc2626" fill-opacity="0.65" filter="url(#og-${uid})" class="dm-pulse"/>` : ''}
            ${id === 'necfasc' ? `<ellipse cx="90" cy="220" rx="8" ry="14" fill="#7f1d1d" fill-opacity="0.82"/><circle cx="88" cy="218" r="3" fill="#a855f7"/><circle cx="93" cy="224" r="2.5" fill="#ef4444"/>` : ''}
            ${id === 'hnp' ? `<path d="M104,174 Q116,196 112,234" fill="none" stroke="#f97316" stroke-width="2.6" stroke-dasharray="4 2" class="dm-pulse"/>` : ''}
            ${id === 'sle' ? `<ellipse cx="90" cy="232" rx="6.5" ry="4" fill="#fb7185" fill-opacity="0.48"/><ellipse cx="110" cy="232" rx="6.5" ry="4" fill="#fb7185" fill-opacity="0.48"/>` : ''}

            <line x1="74" y1="112" x2="56" y2="154" stroke="${isDark ? '#cbd5e1' : '#64748b'}" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="126" y1="112" x2="144" y2="154" stroke="${isDark ? '#94a3b8' : '#475569'}" stroke-width="4.5" stroke-linecap="round"/>
            ${id === 'ra' || id === 'psa' || id === 'dmpm' ? `
              <circle cx="55" cy="156" r="6" fill="${card.accent}" fill-opacity="0.78" filter="url(#og-${uid})" class="dm-pulse"/>
              <circle cx="145" cy="156" r="6" fill="${card.accent}" fill-opacity="0.78" filter="url(#og-${uid})" class="dm-pulse"/>
            ` : ''}
            ${id === 'ssc' ? `
              <circle cx="55" cy="156" r="5" fill="#a855f7" stroke="#f8fafc" stroke-width="1.5"/>
              <circle cx="145" cy="156" r="5" fill="#a855f7" stroke="#f8fafc" stroke-width="1.5"/>
            ` : ''}
            ${id === 'gout' ? `<circle cx="64" cy="134" r="4" fill="#fefce8" stroke="#eab308" stroke-width="1"/>` : ''}

            <polygon points="100,90 ${isWide ? 136 : 130},188 ${isWide ? 64 : 70},188" fill="${glassFillL}" stroke="${glassStroke}" stroke-opacity="0.45" stroke-width="1.2"/>
            <polygon points="100,90 ${isWide ? 136 : 130},188 100,188" fill="${glassFillR}"/>

            ${id === 'rickets' ? `<g fill="#2dd4bf" filter="url(#og-${uid})"><circle cx="88" cy="122" r="2.3"/><circle cx="87" cy="130" r="2.3"/><circle cx="88" cy="138" r="2.3"/><circle cx="112" cy="122" r="2.3"/><circle cx="113" cy="130" r="2.3"/><circle cx="112" cy="138" r="2.3"/></g>` : ''}

            <line x1="100" y1="90" x2="100" y2="178" stroke="${isAct('spine') ? glowColor : wStroke}" stroke-width="${isAct('spine') ? 3.8 : 1.6}" stroke-dasharray="${isAct('spine') ? '' : '3 3'}" filter="${isAct('spine') ? `url(#og-${uid})` : ''}"/>

            <path d="M97,114 C88,113 82,122 83,134 C84,139 92,138 97,134 Z" ${orgS('lungs', glowColor)} class="${isAct('lungs') ? 'dm-pulse' : ''}"/>
            <path d="M103,114 C112,113 118,122 117,134 C116,139 108,138 103,134 Z" ${orgS('lungs', glowColor)} class="${isAct('lungs') ? 'dm-pulse' : ''}"/>
            <path d="M101,123 C100,119 94,120 95,126 C96,132 102,136 104,138 C107,135 110,130 109,125 C108,120 102,120 101,123 Z" ${orgS('heart', '#fb7185')} class="${isAct('heart') ? 'dm-pulse' : ''}"/>
            <path d="M84,142 Q93,137 104,142 Q100,149 95,151 Q87,152 84,148 Z" ${orgS('liver', '#f87171')}/>
            <ellipse cx="88" cy="162" rx="4" ry="6" ${orgS('kidneys', glowColor)} class="${isAct('kidneys') ? 'dm-pulse' : ''}"/>
            <ellipse cx="112" cy="162" rx="4" ry="6" ${orgS('kidneys', glowColor)} class="${isAct('kidneys') ? 'dm-pulse' : ''}"/>

            <ellipse cx="${isKyph ? 105 : 100}" cy="${isKyph ? 72 : 68}" rx="${id === 'rickets' ? 19 : 16}" ry="17" fill="${isDark ? '#f8fafc' : '#fce5d4'}" stroke="${glassStroke}" stroke-opacity="0.45" stroke-width="1"/>
            <path d="M${(isKyph ? 105 : 100) - 9},${isKyph ? 68 : 64} C${(isKyph ? 105 : 100) - 10},${isKyph ? 58 : 54} ${(isKyph ? 105 : 100) + 10},${isKyph ? 58 : 54} ${(isKyph ? 105 : 100) + 9},${isKyph ? 68 : 64} Z" ${orgS('brain', glowColor)}/>
            <circle cx="${(isKyph ? 105 : 100) - 5}" cy="${isKyph ? 73 : 69}" r="2" fill="#0f172a"/>
            <circle cx="${(isKyph ? 105 : 100) + 5}" cy="${isKyph ? 73 : 69}" r="2" fill="#0f172a"/>
          </g>
        </g>
      </svg>
    `;
  }

  /* Left ID Portrait: Routes Neuro vs MSK vs Endo/Repro */
  function portraitSVG(card, isDark, uidSuffix) {
    const id = card.artKey || card.id;
    const uid = id + '-' + (uidSuffix || 'p');
    if (NEURO_KEYS.has(id)) return neuroPortraitSVG(card, isDark, uid);
    if (MSK_KEYS.has(id)) return mskPortraitSVG(card, isDark, uid);

    const bg = isDark ? '#11182c' : '#f3efe9';
    const bodyL = isDark ? 'rgba(186,230,253,0.2)' : 'rgba(255,255,255,0.92)';
    const bodyR = isDark ? 'rgba(125,211,252,0.1)' : 'rgba(203,213,225,0.65)';
    const glassStroke = isDark ? '#67e8f9' : '#94a3b8';
    const glowColor = card.glowColor || card.accent || '#fb7185';
    const isRound = id === 'cushing' || id === 'hypo' || id === 'preeclampsia';
    const headRx = id === 'cushing' ? 38 : (isRound ? 34 : 30);
    const headRy = id === 'cushing' ? 35 : 33;
    const skinTop = id === 'hypo' ? (isDark ? '#f5ecd0' : '#f3e5c3') : (isDark ? '#f8e3d6' : '#fce5d4');
    const skinBot = id === 'hypo' ? (isDark ? '#d8c99e' : '#dfce9f') : (isDark ? '#dfb49b' : '#e6bda3');

    return `
      <svg viewBox="0 0 160 200" class="dm-svg" aria-hidden="true">
        <defs>
          <radialGradient id="pg-${uid}" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="${glowColor}" stop-opacity="0.72"/>
            <stop offset="100%" stop-color="${glowColor}" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="pskin-${uid}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${skinTop}" stop-opacity="${isDark ? 0.9 : 0.98}"/>
            <stop offset="100%" stop-color="${skinBot}" stop-opacity="${isDark ? 0.78 : 0.94}"/>
          </linearGradient>
        </defs>
        <rect width="160" height="200" fill="${bg}"/>
        <polygon points="80,0 148,200 12,200" fill="${card.accent}" opacity="${isDark ? 0.08 : 0.05}"/>

        ${id === 'cushing' ? `<ellipse cx="80" cy="134" rx="54" ry="23" fill="${card.accent}" opacity="0.22"/>` : ''}
        <path d="M26,200 L48,136 Q80,126 112,136 L134,200 Z" fill="${bodyL}" stroke="${glassStroke}" stroke-opacity="0.35" stroke-width="1"/>
        <path d="M80,131 Q98,132 112,136 L134,200 L80,200 Z" fill="${bodyR}"/>

        <rect x="66" y="106" width="28" height="32" rx="12" fill="url(#pskin-${uid})"/>

        ${id === 'graves' ? `
          <circle cx="80" cy="126" r="24" fill="url(#pg-${uid})" class="dm-pulse"/>
          <path d="M62,123 C61,113 73,114 78,121 L82,121 C87,114 99,113 98,123 C99,134 87,136 82,129 L78,129 C73,136 61,134 62,123 Z" fill="#fb7185" fill-opacity="0.9" stroke="#fff" stroke-opacity="0.65" stroke-width="1"/>
        ` : ''}
        ${id === 'hypo' ? `
          <circle cx="80" cy="126" r="18" fill="url(#pg-${uid})" class="dm-pulse"/>
          <path d="M68,124 C67,118 75,119 79,123 L81,123 C85,119 93,118 92,124 C93,130 85,131 81,127 L79,127 C75,131 67,130 68,124 Z" fill="#38bdf8" fill-opacity="0.75"/>
        ` : ''}
        ${(id === 'dm' || id === 'pcos') ? `
          <path d="M64,120 Q80,130 96,120 L96,128 Q80,137 64,128 Z" fill="#3b2316" fill-opacity="0.88"/>
        ` : ''}
        ${id === 'cushing' ? `
          <path d="M48,136 Q80,113 112,136" fill="none" stroke="#c084fc" stroke-width="4" stroke-opacity="0.5" stroke-linecap="round"/>
        ` : ''}

        ${(id === 'pcos' || id === 'preeclampsia') ? `
          <path d="M42,78 C40,42 60,34 80,34 C100,34 120,42 118,78 L115,114 C104,118 92,118 80,118 C68,118 56,118 45,114 Z" fill="${isDark ? '#1e293b' : '#334155'}" opacity="0.85"/>
        ` : ''}

        <ellipse cx="80" cy="76" rx="${headRx}" ry="${headRy}" fill="url(#pskin-${uid})" stroke="${glassStroke}" stroke-opacity="${isDark ? 0.48 : 0.18}" stroke-width="1"/>
        <path d="M80,${76 - headRy} A${headRx},${headRy} 0 0 1 80,${76 + headRy} Z" fill="#0f172a" opacity="${isDark ? 0.14 : 0.06}"/>

        <path d="M${80 - headRx + 2},67 C${80 - headRx + 4},38 64,34 80,34 C96,34 ${80 + headRx - 4},38 ${80 + headRx - 2},67 C98,52 90,48 80,49 C70,48 62,52 ${80 - headRx + 2},67 Z" fill="${isDark ? '#38bdf8' : '#334155'}" fill-opacity="${isDark ? 0.36 : 0.84}"/>

        ${id === 'graves' ? `
          <circle cx="67" cy="76" r="6.2" fill="#ffffff" fill-opacity="0.92" stroke="#fb7185" stroke-width="1"/>
          <circle cx="93" cy="76" r="6.2" fill="#ffffff" fill-opacity="0.92" stroke="#fb7185" stroke-width="1"/>
          <circle cx="67" cy="76" r="3.1" fill="#0f172a"/>
          <circle cx="93" cy="76" r="3.1" fill="#0f172a"/>
          <ellipse cx="57" cy="87" rx="7" ry="4" fill="#fb7185" opacity="0.42"/>
          <ellipse cx="103" cy="87" rx="7" ry="4" fill="#fb7185" opacity="0.42"/>
        ` : id === 'hypo' ? `
          <ellipse cx="67" cy="76" rx="8.5" ry="5.5" fill="#94a3b8" fill-opacity="0.28"/>
          <ellipse cx="93" cy="76" rx="8.5" ry="5.5" fill="#94a3b8" fill-opacity="0.28"/>
          <line x1="65" y1="67" x2="73" y2="68" stroke="#475569" stroke-width="1.6" stroke-linecap="round"/>
          <line x1="87" y1="68" x2="95" y2="67" stroke="#475569" stroke-width="1.6" stroke-linecap="round"/>
          <circle cx="67" cy="76" r="3" fill="#0f172a"/>
          <circle cx="93" cy="76" r="3" fill="#0f172a"/>
        ` : id === 'preeclampsia' ? `
          <ellipse cx="67" cy="77" rx="8" ry="5" fill="#fda4af" fill-opacity="0.32"/>
          <ellipse cx="93" cy="77" rx="8" ry="5" fill="#fda4af" fill-opacity="0.32"/>
          <circle cx="67" cy="76" r="3.1" fill="#0f172a"/>
          <circle cx="93" cy="76" r="3.1" fill="#0f172a"/>
          <path d="M40,56 L42,60 L46,62 L42,64 L40,68 L38,64 L34,62 L38,60 Z" fill="#fde047" class="dm-pulse"/>
          <path d="M120,56 L122,60 L126,62 L122,64 L120,68 L118,64 L114,62 L118,60 Z" fill="#fde047" class="dm-pulse"/>
        ` : `
          <circle cx="67" cy="75" r="3.1" fill="#0f172a"/>
          <circle cx="93" cy="75" r="3.1" fill="#0f172a"/>
        `}

        ${id === 'cushing' ? `
          <ellipse cx="56" cy="84" rx="10" ry="6.5" fill="#f43f5e" opacity="0.36"/>
          <ellipse cx="104" cy="84" rx="10" ry="6.5" fill="#f43f5e" opacity="0.36"/>
          <circle cx="53" cy="91" r="2.1" fill="#dc2626" opacity="0.85"/>
          <circle cx="105" cy="90" r="2.1" fill="#dc2626" opacity="0.85"/>
        ` : ''}
        ${id === 'pcos' ? `
          <ellipse cx="80" cy="90" rx="8.5" ry="1.8" fill="#3f2e26" fill-opacity="0.5"/>
          <circle cx="58" cy="92" r="2.2" fill="#dc2626" opacity="0.85"/>
          <circle cx="64" cy="99" r="1.9" fill="#ef4444" opacity="0.85"/>
          <circle cx="102" cy="92" r="2.2" fill="#dc2626" opacity="0.85"/>
          <circle cx="96" cy="99" r="1.9" fill="#ef4444" opacity="0.85"/>
        ` : ''}
        ${id === 'dm' ? `
          <ellipse cx="80" cy="95" rx="7.5" ry="2.6" fill="#b4695d"/>
          <line x1="75" y1="95" x2="85" y2="95" stroke="#7f3b32" stroke-width="1" stroke-dasharray="1.8 1.8"/>
        ` : `
          <path d="M74,95 Q80,98 86,95" fill="none" stroke="#9f5f53" stroke-width="1.8" stroke-linecap="round"/>
        `}
      </svg>
    `;
  }

  /* Full-Body SVG: Routes Neuro vs MSK vs Endo/Repro */
  function fullBodySVG(card, isDark, uidSuffix, mini) {
    const id = card.artKey || card.id;
    const uid = id + '-' + (uidSuffix || (mini ? 'm' : 'b'));
    if (NEURO_KEYS.has(id)) return neuroFullBodySVG(card, isDark, uid, mini);
    if (MSK_KEYS.has(id)) return mskFullBodySVG(card, isDark, uid, mini);

    const bg = isDark ? '#0e1528' : '#f7f4ef';
    const glassFillL = isDark ? 'rgba(186,230,253,0.18)' : 'rgba(255,255,255,0.88)';
    const glassFillR = isDark ? 'rgba(56,189,248,0.11)' : 'rgba(203,213,225,0.52)';
    const glassStroke = isDark ? '#67e8f9' : '#94a3b8';
    const glowColor = card.glowColor || card.accent || '#fb7185';

    const isAct = org => (card.activeOrgans || []).includes(org);
    const wFill = isDark ? 'rgba(248,250,252,0.22)' : 'rgba(100,116,139,0.18)';
    const wStroke = isDark ? 'rgba(248,250,252,0.42)' : 'rgba(100,116,139,0.38)';
    const orgStyle = (org, color) => isAct(org)
      ? `fill="${color}" fill-opacity="0.9" stroke="#ffffff" stroke-width="0.9" filter="url(#orgGlow-${uid})"`
      : `fill="${wFill}" stroke="${wStroke}" stroke-width="0.7"`;

    const isObese = id === 'cushing' || id === 'dm' || id === 'pcos';
    const isPreg = id === 'preeclampsia';
    const isThin = id === 'graves';

    return `
      <svg viewBox="${mini ? '26 30 148 242' : '0 0 200 274'}" class="dm-svg" aria-hidden="true">
        <defs>
          <filter id="orgGlow-${uid}" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="3.5" result="b"/>
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        ${mini ? '' : `<rect width="200" height="274" fill="${bg}"/>${heightChartSVG(isDark, false)}`}
        ${idaPedestalSVG(card.accent, isDark)}
        ${rainbowWinksSVG()}

        <g class="dm-float">
          <line x1="90" y1="184" x2="90" y2="236" stroke="${isDark ? '#cbd5e1' : '#64748b'}" stroke-width="${isPreg ? 8.5 : (id === 'cushing' ? 4.2 : 5.5)}" stroke-linecap="round"/>
          <line x1="110" y1="184" x2="110" y2="236" stroke="${isDark ? '#94a3b8' : '#475569'}" stroke-width="${isPreg ? 8.5 : (id === 'cushing' ? 4.2 : 5.5)}" stroke-linecap="round"/>

          ${id === 'graves' ? `
            <ellipse cx="90" cy="216" rx="4.2" ry="6.5" fill="#fb7185" fill-opacity="0.78"/>
            <ellipse cx="110" cy="216" rx="4.2" ry="6.5" fill="#fb7185" fill-opacity="0.78"/>
          ` : ''}
          ${id === 'preeclampsia' ? `
            <ellipse cx="90" cy="228" rx="7.5" ry="5" fill="#f87171" fill-opacity="0.45"/>
            <ellipse cx="110" cy="228" rx="7.5" ry="5" fill="#f87171" fill-opacity="0.45"/>
          ` : ''}
          ${id === 'dm' ? `
            <circle cx="88" cy="236" r="3.4" fill="#ef4444" filter="url(#orgGlow-${uid})"/>
          ` : ''}

          <line x1="74" y1="112" x2="${isObese ? 56 : 58}" y2="154" stroke="${isDark ? '#cbd5e1' : '#64748b'}" stroke-width="${id === 'cushing' ? 3.5 : 4.6}" stroke-linecap="round"/>
          <line x1="126" y1="112" x2="${isObese ? 144 : 142}" y2="154" stroke="${isDark ? '#94a3b8' : '#475569'}" stroke-width="${id === 'cushing' ? 3.5 : 4.6}" stroke-linecap="round"/>
          ${id === 'graves' ? `
            <path d="M48,150 Q51,154 48,158 M43,151 Q46,154 43,157" fill="none" stroke="${card.accent}" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M152,150 Q149,154 152,158 M157,151 Q154,154 157,157" fill="none" stroke="${card.accent}" stroke-width="1.5" stroke-linecap="round"/>
          ` : ''}

          ${isObese ? `
            <ellipse cx="100" cy="144" rx="${id === 'cushing' ? 37 : 35}" ry="44" fill="${glassFillL}" stroke="${glassStroke}" stroke-opacity="0.45" stroke-width="1.2"/>
            <path d="M100,100 A${id === 'cushing' ? 37 : 35},44 0 0 1 100,188 Z" fill="${glassFillR}"/>
          ` : isPreg ? `
            <path d="M100,92 L126,136 C138,158 132,188 100,190 C68,188 62,158 74,136 Z" fill="${glassFillL}" stroke="${glassStroke}" stroke-opacity="0.45" stroke-width="1.2"/>
          ` : `
            <polygon points="100,90 ${isThin ? 126 : 132},188 ${isThin ? 74 : 68},188" fill="${glassFillL}" stroke="${glassStroke}" stroke-opacity="0.45" stroke-width="1.2"/>
            <polygon points="100,90 ${isThin ? 126 : 132},188 100,188" fill="${glassFillR}"/>
          `}

          <path d="M92,98 Q96,94 100,99 Q104,94 108,98 Q108,104 100,102 Q92,104 92,98 Z" ${orgStyle('thyroid', glowColor)} class="${isAct('thyroid') ? 'dm-pulse' : ''}"/>
          <path d="M97,114 C88,113 82,122 83,134 C84,139 92,138 97,134 Z" ${orgStyle('lungs', '#38bdf8')}/>
          <path d="M103,114 C112,113 118,122 117,134 C116,139 108,138 103,134 Z" ${orgStyle('lungs', '#38bdf8')}/>
          <path d="M101,123 C100,119 94,120 95,126 C96,132 102,136 104,138 C107,135 110,130 109,125 C108,120 102,120 101,123 Z" ${orgStyle('heart', '#fb7185')} class="${isAct('heart') ? 'dm-pulse' : ''}"/>
          <path d="M84,142 Q93,137 104,142 Q100,149 95,151 Q87,152 84,148 Z" ${orgStyle('liver', '#f87171')} class="${isAct('liver') ? 'dm-pulse' : ''}"/>
          <path d="M91,153 Q101,150 112,152 Q112,157 101,158 Q92,158 91,153 Z" ${orgStyle('pancreas', '#fbbf24')} class="${isAct('pancreas') ? 'dm-pulse' : ''}"/>
          <ellipse cx="88" cy="162" rx="4" ry="6" ${orgStyle('kidneys', '#f87171')} class="${isAct('kidneys') ? 'dm-pulse' : ''}"/>
          <ellipse cx="112" cy="162" rx="4" ry="6" ${orgStyle('kidneys', '#f87171')} class="${isAct('kidneys') ? 'dm-pulse' : ''}"/>
          <path d="M84,155 Q88,151 92,155 Z M108,155 Q112,151 116,155 Z" ${orgStyle('adrenal', '#c084fc')} class="${isAct('adrenal') ? 'dm-pulse' : ''}"/>

          ${isPreg ? `
            <ellipse cx="100" cy="173" rx="16" ry="13" ${orgStyle('gravid', '#f87171')} class="dm-pulse"/>
          ` : `
            <path d="M94,173 Q100,169 106,173 L103,181 Q100,183 97,181 Z" ${orgStyle('repro', '#f472b6')} class="${isAct('repro') ? 'dm-pulse' : ''}"/>
            <circle cx="90" cy="173" r="3" ${orgStyle('repro', '#f472b6')} class="${isAct('repro') ? 'dm-pulse' : ''}"/>
            <circle cx="110" cy="173" r="3" ${orgStyle('repro', '#f472b6')} class="${isAct('repro') ? 'dm-pulse' : ''}"/>
          `}

          ${id === 'cushing' ? `
            <g stroke="#a855f7" stroke-width="2.1" stroke-linecap="round" opacity="0.88">
              <path d="M84,158 Q83,168 86,178"/>
              <path d="M93,156 Q92,168 94,180"/>
              <path d="M107,156 Q108,168 106,180"/>
              <path d="M116,158 Q117,168 114,178"/>
            </g>
          ` : ''}

          <ellipse cx="100" cy="68" rx="${id === 'cushing' ? 19 : 16}" ry="${id === 'cushing' ? 17 : 17}" fill="${isDark ? '#f8fafc' : '#fce5d4'}" fill-opacity="${isDark ? 0.9 : 0.96}" stroke="${glassStroke}" stroke-opacity="0.4" stroke-width="1"/>
          <path d="M84,64 C84,48 116,48 116,64 C110,56 90,56 84,64 Z" fill="${isDark ? '#38bdf8' : '#334155'}" fill-opacity="${isDark ? 0.45 : 0.85}"/>
          <circle cx="94" cy="68" r="${id === 'graves' ? 2.6 : 2.1}" fill="#0f172a"/>
          <circle cx="106" cy="68" r="${id === 'graves' ? 2.6 : 2.1}" fill="#0f172a"/>
        </g>
      </svg>
    `;
  }

  window.DOCTOR_MODE_ART = {
    portraitSVG,
    fullBodySVG,
    heightChartSVG,
    idaPedestalSVG,
    rainbowWinksSVG
  };
})();
