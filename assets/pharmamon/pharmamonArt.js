/* Pharmamon / Drug-Mon — Bauhaus Overlap Lineless SVG Engine (v137: On-Body White Line-Art SE, Glowing Bosses, Ida Wink & Glitter) */
(function () {
  // Minimal White Line-Art SVG Icons for SE Organs (matching Monument Valley theme, zero raw emojis)
  const LINE_ICON_PATHS = {
    eye:        '<path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.6"/>',
    tooth:      '<path d="M7 5c0-1.5 2-2 5-1 3-1 5-.5 5 1 .5 4-1 10-2.5 14-.8 1-1.5-2-2.5-4-1 2-1.7 5-2.5 4C8 15 6.5 9 7 5Z"/><path d="M7.5 10h9"/>',
    kidney:     '<path d="M10 4c5 0 8 3.5 7 8.5-.8 4.5-3.5 7.5-7 7.5-3 0-4.5-3-2-5.5 1.5-1.5 1.5-3 0-4.5C5.5 7.5 7 4 10 4Z"/>',
    ear:        '<path d="M8 9a5 5 0 0 1 9 2c0 4-3 6-4 8a2.5 2.5 0 0 1-4-1"/><path d="M11 10a2.5 2.5 0 0 1 2 3"/>',
    headphones: '<path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="3.5" height="6" rx="1.5"/><rect x="17.5" y="13" width="3.5" height="6" rx="1.5"/>',
    heart:      '<path d="M12 20s-7-4.5-8.5-9A5 5 0 0 1 12 6a5 5 0 0 1 8.5 5c-1.5 4.5-8.5 9-8.5 9Z"/><path d="M7 12h2l1.5-3 2 5 1.5-2h3"/>',
    liver:      '<path d="M4 10c0-4 7-5 15-2 1 5-3 10-9 10-4 0-6-3.5-6-8Z"/><path d="M11 6.5 12.5 17"/>',
    gut:        '<path d="M6 7h9a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h8"/>',
    marrow:     '<path d="M7 17 17 7"/><circle cx="6" cy="15.5" r="2"/><circle cx="8.5" cy="18" r="2"/><circle cx="15.5" cy="6" r="2"/><circle cx="18" cy="8.5" r="2"/>',
    lightning:  '<polygon points="13,2 5,13 11,13 10,22 19,11 13,11"/>',
    tendon:     '<path d="M9 4v12l8 2"/><circle cx="9" cy="16" r="2.5"/>',
    nerve:      '<circle cx="12" cy="12" r="2.5"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8"/>',
    redskin:    '<path d="M9 18c-2-3 1-5 0-9M15 18c-2-3 1-5 0-9M12 19c-2-3 1-6 0-11"/>',
    redflush:   '<path d="M9 18c-2-3 1-5 0-9M15 18c-2-3 1-5 0-9M12 19c-2-3 1-6 0-11"/>',
    orangedrop: '<path d="M12 3c4.5 6 6 10 6 12a6 6 0 0 1-12 0c0-2 1.5-6 6-12Z"/>',
    muscle:     '<ellipse cx="12" cy="12" rx="8" ry="4.5" transform="rotate(-22 12 12)"/><path d="M8 13.5 16 10.5"/>',
    blood:      '<path d="M12 3c4.5 6 6 10 6 12a6 6 0 0 1-12 0c0-2 1.5-6 6-12Z"/><path d="M12 11v5M9.5 13.5h5"/>',
    hourglass:  '<path d="M7 4h10M7 20h10M8 4v3l4 5-4 5v3M16 4v3l-4 5 4 5v3"/>',
    shield:     '<path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z"/>',
    sun:        '<path d="M4 12a8 8 0 0 1 16 0Z"/><path d="M12 12v8a2 2 0 0 1-3 0"/>',
    parasol:    '<path d="M4 12a8 8 0 0 1 16 0Z"/><path d="M12 12v8a2 2 0 0 1-3 0"/>',
    vitb6:      '<rect x="8" y="4" width="8" height="16" rx="4" transform="rotate(20 12 12)"/><path d="M8.5 11.5 15.5 12.5"/>',
    nomilk:     '<rect x="7" y="5" width="10" height="14" rx="2"/><path d="M4 4 20 20"/>',
    noalc:      '<path d="M7 4h10l-5 7v8M9 19h6"/><path d="M4 4 20 20"/>',
    allergy:    '<path d="M12 3 14.5 9.5 21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z"/>',
    chill:      '<path d="M12 3v18M4.5 7.5l15 9M19.5 7.5l-15 9"/>',
    nouti:      '<path d="M12 4c4 5 5.5 8.5 5.5 11a5.5 5.5 0 0 1-11 0c0-2.5 1.5-6 5.5-11Z"/><path d="M4 4 20 20"/>',
    skin:       '<circle cx="12" cy="12" r="7"/><path d="M12 5v14M12 12h7"/>',
    cyp:        '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.2 2.2M16.9 16.9l2.2 2.2"/>',
    preg:       '<circle cx="12" cy="7" r="3"/><path d="M8 20v-6a4 4 0 0 1 8 0v6"/><path d="M4 4 20 20"/>'
  };

  function lineIconSVG(type, cls) {
    const p = LINE_ICON_PATHS[type] || LINE_ICON_PATHS.allergy;
    return `<svg class="${cls || 'pm-line-ic'}" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  }

  // On-body anatomical coordinates per drug (220x220 canvas)
  const ON_BODY_COORDS = {
    'pen-gv':    [{ x: 110, y: 118 }],
    'cloxa':     [{ x: 110, y: 122 }, { x: 96, y: 144 }],
    'amoxi':     [{ x: 60, y: 146 }, { x: 108, y: 120 }],
    'ceph1':     [{ x: 104, y: 132 }, { x: 126, y: 146 }],
    'ceph2':     [{ x: 106, y: 138 }],
    'ceph3':     [{ x: 96, y: 46 }, { x: 156, y: 106 }, { x: 98, y: 138 }],
    'ceph45':    [{ x: 96, y: 46 }, { x: 110, y: 134 }],
    'mero-imi':  [{ x: 168, y: 92 }, { x: 110, y: 42 }, { x: 126, y: 140 }],
    'erta':      [{ x: 110, y: 126 }, { x: 142, y: 138 }],
    'vanco':     [{ x: 74, y: 74 }, { x: 110, y: 68, mode: 'headphones' }, { x: 128, y: 142 }],
    'ag':        [{ x: 136, y: 70 }, { x: 128, y: 136 }, { x: 78, y: 120 }],
    'tetra':     [{ x: 86, y: 92 }, { x: 132, y: 46, mode: 'parasol' }, { x: 100, y: 142 }],
    'macro':     [{ x: 110, y: 126 }, { x: 110, y: 150 }, { x: 86, y: 140 }],
    'clinda':    [{ x: 110, y: 140 }],
    'linezolid': [{ x: 158, y: 72 }, { x: 110, y: 132 }, { x: 110, y: 36 }],
    'fq':        [{ x: 126, y: 170 }, { x: 110, y: 124 }, { x: 110, y: 148 }],
    'metro':     [{ x: 130, y: 132 }, { x: 76, y: 164 }],
    'tmpsmx':    [{ x: 136, y: 108 }, { x: 92, y: 132 }],
    'colistin':  [{ x: 122, y: 136 }, { x: 86, y: 108 }],
    'tb-inh':    [{ x: 56, y: 128 }, { x: 96, y: 136 }],
    'tb-rif':    [{ x: 92, y: 90 }, { x: 96, y: 136 }],
    'tb-pza':    [{ x: 122, y: 170 }, { x: 96, y: 136 }],
    'tb-emb':    [{ x: 156, y: 74 }, { x: 126, y: 140 }],
    'teico':     [{ x: 126, y: 140 }],
    'fosfo':     [{ x: 110, y: 122 }],
    'chloram':   [{ x: 110, y: 120 }, { x: 158, y: 80 }],
    'tige':      [{ x: 110, y: 132 }, { x: 130, y: 146 }],
    'ctol-tazo': [{ x: 110, y: 124 }],
    'caz-avi':   [{ x: 110, y: 124 }],
    'sul-durlo': [{ x: 110, y: 116 }],
    'beda':      [{ x: 110, y: 126 }],
    'clofa':     [{ x: 110, y: 122 }],
    'dapsone':   [{ x: 110, y: 118 }],
    'ampho-b':   [{ x: 78, y: 74 }, { x: 126, y: 138 }],
    'azole':     [{ x: 152, y: 74 }, { x: 100, y: 140 }],
    'echino':    [{ x: 110, y: 126 }, { x: 156, y: 92 }],
    'flucyto':   [{ x: 110, y: 126 }],
    'acyl':      [{ x: 126, y: 138 }],
    'ganci':     [{ x: 110, y: 126 }],
    'foscarnet': [{ x: 128, y: 136 }],
    'hiv-art':   [{ x: 128, y: 140 }, { x: 110, y: 42 }],
    'flu':       [{ x: 110, y: 124 }],
    'covid':     [{ x: 110, y: 120 }],
    'artemisinin':[{ x: 96, y: 120 }, { x: 146, y: 84 }],
    'helminth':  [{ x: 110, y: 126 }, { x: 152, y: 82 }],
    'pcp-toxo':  [{ x: 110, y: 126 }, { x: 152, y: 118 }]
  };

  // Soft complementary translucent halos ONLY for same-color cards
  const CONTRAST_HALO = {
    'pen-gv': '#7dd3fc', 'cloxa': '#7dd3fc', 'ceph1': '#7dd3fc', 'ceph2': '#7dd3fc', 'ceph3': '#7dd3fc',
    'clinda': '#5eead4', 'fq': '#fef08a',
    'tb-inh': '#fef08a', 'tb-rif': '#fef08a', 'tb-pza': '#fef08a', 'tb-emb': '#fef08a',
    'teico': '#7dd3fc', 'fosfo': '#7dd3fc', 'ampho-b': '#fef08a', 'azole': '#5eead4',
    'acyl': '#fef08a', 'foscarnet': '#fef08a', 'artemisinin': '#7dd3fc', 'helminth': '#7dd3fc', 'pcp-toxo': '#7dd3fc'
  };

  function pedestal(accent, isDark) {
    const t1 = isDark ? '#232946' : '#ebe0da';
    const t2 = isDark ? '#171b31' : '#dccbc2';
    const sh = isDark ? '#090b16' : '#8d7a88';
    return `
      <polygon points="110,164 176,186 110,208 44,186" fill="${t1}"/>
      <polygon points="110,170 158,186 110,202 62,186" fill="${t2}"/>
      <polyline points="44,186 110,208 176,186" fill="none" stroke="${accent}" stroke-width="1.9" stroke-opacity="0.86"/>
      <ellipse cx="110" cy="186" rx="34" ry="8.5" fill="${sh}" opacity="${isDark ? 0.46 : 0.2}"/>
    `;
  }

  function idaGlitter(accent) {
    return `
      <g pointer-events="none">
        <path class="pm-glit-1" d="M44,44 L45.8,48.2 L50,50 L45.8,51.8 L44,56 L42.2,51.8 L38,50 L42.2,48.2 Z" fill="#fef08a"/>
        <path class="pm-glit-2" d="M174,52 L175.4,55.4 L178.8,56.8 L175.4,58.2 L174,61.6 L172.6,58.2 L169.2,56.8 L172.6,55.4 Z" fill="#ffffff"/>
        <path class="pm-glit-3" d="M164,148 L165.2,150.8 L168,152 L165.2,153.2 L164,156 L162.8,153.2 L160,152 L162.8,150.8 Z" fill="${accent}"/>
        <circle class="pm-glit-2" cx="52" cy="146" r="1.8" fill="#ffffff"/>
        <circle class="pm-glit-1" cx="156" cy="34" r="1.5" fill="#fef08a"/>
      </g>
    `;
  }

  function renderEmblem(emb, idx, interactive, coordOverride) {
    const meta = (window.PHARMAMON_DATA && window.PHARMAMON_DATA.SE_EMBLEMS[emb.type]) || { color: '#5eead4' };
    const c = meta.color;
    const x = coordOverride ? coordOverride.x : Math.round((emb.x || 140) * 1.2);
    const y = coordOverride ? coordOverride.y : Math.round((emb.y || 50) * 1.2);
    const mode = coordOverride && coordOverride.mode;
    const cls = interactive ? 'pm-emblem pm-emblem-btn' : 'pm-emblem';

    if (mode === 'headphones') {
      return `
        <g class="${cls}" data-emblem-idx="${idx}" transform="translate(${x},${y})">
          <circle r="27" fill="${c}" opacity="0.24" class="pm-emblem-halo pm-pulse"/>
          <path d="M-23,-2 A23,23 0 0 1 23,-2" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-opacity="0.9"/>
          <rect x="-26.5" y="-6.5" width="7" height="14" rx="3.5" fill="none" stroke="#ffffff" stroke-width="2"/>
          <rect x="19.5" y="-6.5" width="7" height="14" rx="3.5" fill="none" stroke="#ffffff" stroke-width="2"/>
          <polyline points="21,-2.5 24,0 21,2.5 24,4.5" fill="none" stroke="#fde047" stroke-width="1.3"/>
        </g>`;
    }
    if (mode === 'parasol') {
      return `
        <g class="${cls}" data-emblem-idx="${idx}" transform="translate(${x},${y})">
          <circle r="22" fill="${c}" opacity="0.22" class="pm-emblem-halo pm-pulse"/>
          <g transform="rotate(14)">
            <line x1="0" y1="0" x2="0" y2="28" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>
            <path d="M-21,5 A21,15 0 0 1 21,5 Z" fill="#5eead4" fill-opacity="0.45" stroke="#ffffff" stroke-width="1.6"/>
          </g>
        </g>`;
    }

    const path = LINE_ICON_PATHS[emb.type] || LINE_ICON_PATHS.allergy;
    return `
      <g class="${cls}" data-emblem-idx="${idx}" transform="translate(${x},${y})">
        <circle r="15" fill="${c}" opacity="0.34" class="pm-emblem-halo pm-pulse"/>
        <circle r="10.5" fill="#0f172a" opacity="0.24"/>
        <g transform="translate(-9.5,-9.5) scale(0.79)" stroke="#ffffff" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          ${path}
        </g>
      </g>`;
  }

  function squirtleBody(bandColor, redRightEye) {
    return `
      <circle cx="150" cy="140" r="17" fill="#7dd3fc" opacity="0.86"/>
      <ellipse cx="118" cy="128" rx="32" ry="36" fill="#b45309" opacity="0.88"/>
      <ellipse cx="105" cy="130" rx="29" ry="34" fill="#38bdf8" opacity="0.96"/>
      <ellipse cx="98" cy="132" rx="18" ry="24" fill="#fef3c7" opacity="0.92"/>
      <circle cx="103" cy="72" r="25" fill="#7dd3fc"/>
      <path d="M81,61 Q103,55 125,61 L126,67 Q103,61 80,67 Z" fill="${bandColor}" opacity="0.94"/>
      <polygon points="124,62 142,57 136,68 125,67" fill="${bandColor}" opacity="0.85"/>
      <circle class="pm-wink" cx="93" cy="74" r="3.4" fill="#1e293b"/>
      ${redRightEye
        ? `<circle cx="113" cy="74" r="7.5" fill="#ef4444" opacity="0.34" class="pm-pulse"/><circle cx="113" cy="74" r="3.6" fill="#ef4444"/>`
        : `<circle cx="113" cy="74" r="3.4" fill="#1e293b"/>`
      }
      <rect x="86" y="160" width="12" height="20" rx="6" fill="#0284c7"/>
      <rect x="114" y="160" width="12" height="20" rx="6" fill="#38bdf8"/>
    `;
  }

  // 23 Antibiotics Bauhaus Overlap Bodies (220x220 canvas, ida-wink on eyes)
  function drugBody(id) {
    switch (id) {
      case 'pen-gv':
        return `<ellipse cx="144" cy="144" rx="22" ry="12" fill="#d99b66" opacity="0.88" transform="rotate(-28 144 144)"/><circle cx="158" cy="132" r="10" fill="#fef3c7"/><polygon points="110,94 78,162 142,162" fill="#d99b66"/><circle cx="110" cy="116" r="24" fill="#fef3c7" opacity="0.9"/><polygon points="94,74 68,34 100,62" fill="#d99b66"/><polygon points="126,74 152,34 120,62" fill="#b87846"/><circle cx="110" cy="80" r="24" fill="#e6ae7a"/><rect x="93" y="160" width="10" height="20" rx="5" fill="#b87846"/><rect x="117" y="160" width="10" height="20" rx="5" fill="#d99b66"/><circle class="pm-wink" cx="101" cy="80" r="3" fill="#2b1e16"/>`;
      case 'cloxa':
        return `<path d="M128,144 C160,146 176,118 160,94 C146,104 144,126 128,132 Z" fill="#fde047" opacity="0.82"/><polygon points="110,94 76,162 144,162" fill="#f97316"/><circle cx="110" cy="114" r="25" fill="#fef08a" opacity="0.85"/><polygon points="94,72 68,34 100,62" fill="#fb923c"/><polygon points="126,72 152,34 120,62" fill="#ea580c"/><circle cx="110" cy="80" r="23" fill="#fb923c"/><polygon points="110,44 102,60 118,60" fill="#fef08a"/><rect x="93" y="160" width="10" height="20" rx="5" fill="#c2410c"/><rect x="117" y="160" width="10" height="20" rx="5" fill="#f97316"/><circle class="pm-wink" cx="101" cy="80" r="3" fill="#231815"/>`;
      case 'amoxi':
        return `<path d="M126,152 Q164,154 166,116" fill="none" stroke="#0284c7" stroke-width="13" stroke-linecap="round"/><polygon points="166,116 156,96 178,102" fill="#7dd3fc"/><polygon points="108,92 76,162 140,162" fill="#38bdf8"/><circle cx="108" cy="114" r="23" fill="#e0f2fe" opacity="0.86"/><polygon points="90,76 62,60 92,68" fill="#fde047"/><polygon points="126,76 154,60 124,68" fill="#fde047"/><circle cx="108" cy="80" r="23" fill="#7dd3fc"/><rect x="91" y="160" width="10" height="20" rx="5" fill="#0284c7"/><rect x="115" y="160" width="10" height="20" rx="5" fill="#38bdf8"/><circle class="pm-wink" cx="99" cy="80" r="3" fill="#0c2a3a"/>`;
      case 'ceph1':
        return `<path d="M120,148 A38,38 0 0 0 162,110" fill="none" stroke="#ea580c" stroke-width="12" stroke-linecap="round"/><path d="M164,66 C178,86 176,106 164,110 C152,106 150,86 164,66 Z" fill="#f97316" opacity="0.75"/><circle cx="164" cy="96" r="8.5" fill="#fef08a"/><polygon points="104,78 72,162 136,162" fill="#f97316"/><circle cx="104" cy="136" r="22" fill="#fef08a" opacity="0.85"/><circle cx="104" cy="68" r="25" fill="#fb923c"/><rect x="87" y="160" width="11" height="20" rx="5.5" fill="#c2410c"/><rect x="110" y="160" width="11" height="20" rx="5.5" fill="#fb923c"/><circle class="pm-wink" cx="94" cy="66" r="3.4" fill="#0f2933"/>`;
      case 'ceph2':
        return `<path d="M122,148 A38,38 0 0 0 164,108" fill="none" stroke="#dc2626" stroke-width="12" stroke-linecap="round"/><path d="M166,64 C180,84 178,104 166,108 C154,104 152,84 166,64 Z" fill="#f97316" opacity="0.8"/><circle cx="166" cy="94" r="8.5" fill="#fef08a"/><polygon points="106,74 72,162 140,162" fill="#ef4444"/><circle cx="106" cy="136" r="22" fill="#fde68a" opacity="0.85"/><polygon points="108,52 134,32 118,64" fill="#dc2626"/><circle cx="104" cy="64" r="24" fill="#f87171"/><rect x="89" y="160" width="11" height="20" rx="5.5" fill="#b91c1c"/><rect x="112" y="160" width="11" height="20" rx="5.5" fill="#ef4444"/><circle class="pm-wink" cx="94" cy="62" r="3.2" fill="#1e1b2e"/>`;
      case 'ceph3':
        return `<polygon points="110,108 22,56 34,132" fill="#2dd4bf" opacity="0.65"/><polygon points="110,108 198,56 186,132" fill="#0d9488" opacity="0.72"/><path d="M124,152 Q164,160 178,132" fill="none" stroke="#ea580c" stroke-width="11" stroke-linecap="round"/><path d="M180,104 C190,118 190,132 180,136 C170,132 170,118 180,104 Z" fill="#f97316" opacity="0.8"/><circle cx="180" cy="126" r="6" fill="#fef08a"/><polygon points="110,66 74,164 146,164" fill="#f97316"/><circle cx="110" cy="138" r="24" fill="#fef08a" opacity="0.85"/><polygon points="108,52 128,30 118,56" fill="#fb923c"/><polygon points="115,56 138,40 122,64" fill="#ea580c"/><rect x="78" y="49" width="40" height="20" rx="10" fill="#fb923c"/><rect x="91" y="162" width="12" height="19" rx="6" fill="#c2410c"/><rect x="117" y="162" width="12" height="19" rx="6" fill="#fb923c"/><circle class="pm-wink" cx="94" cy="58" r="3" fill="#0f2933"/>`;
      case 'ceph45':
        return `<polygon points="110,108 20,52 32,132" fill="#38bdf8" opacity="0.66"/><polygon points="110,108 200,52 188,132" fill="#0284c7" opacity="0.72"/><path d="M124,152 Q164,160 178,132" fill="none" stroke="#312e81" stroke-width="11" stroke-linecap="round"/><path d="M180,102 C190,118 190,132 180,136 C170,132 170,118 180,102 Z" fill="#38bdf8" opacity="0.85"/><polygon points="110,66 74,164 146,164" fill="#312e81"/><circle cx="110" cy="138" r="24" fill="#7dd3fc" opacity="0.76"/><polygon points="108,52 130,28 118,56" fill="#6366f1"/><polygon points="115,56 140,38 122,64" fill="#38bdf8"/><rect x="78" y="49" width="40" height="20" rx="10" fill="#4338ca"/><rect x="91" y="162" width="12" height="19" rx="6" fill="#1e1b4b"/><rect x="117" y="162" width="12" height="19" rx="6" fill="#4338ca"/><circle class="pm-wink" cx="94" cy="58" r="3" fill="#38bdf8"/>`;
      case 'mero-imi':
        return `<polygon points="110,92 148,122 134,136 106,108" fill="#38bdf8" opacity="0.32"/><polygon points="96,64 84,30 105,58" fill="#3b82f6"/><polygon points="124,64 136,30 115,58" fill="#1d4ed8"/><polygon points="110,74 78,162 142,162" fill="#2563eb"/><polygon points="110,92 92,140 128,140" fill="#fef08a" opacity="0.9"/><circle cx="110" cy="68" r="21" fill="#3b82f6"/><rect x="92" y="62" width="36" height="10" rx="5" fill="#172038"/><circle class="pm-wink" cx="101" cy="67" r="2.6" fill="#f43f5e"/><circle cx="119" cy="67" r="2.6" fill="#f43f5e"/><rect x="93" y="160" width="11" height="22" rx="5.5" fill="#1e293b"/><rect x="116" y="160" width="11" height="22" rx="5.5" fill="#2563eb"/>`;
      case 'erta':
        return `<polygon points="76,76 66,54 90,68" fill="#334155"/><polygon points="144,76 154,54 130,68" fill="#334155"/><circle cx="110" cy="122" r="52" fill="#3b6e78"/><circle cx="110" cy="132" r="36" fill="#fef3c7" opacity="0.92"/><circle cx="110" cy="78" r="26" fill="#3b6e78"/><circle cx="110" cy="82" r="18" fill="#fef3c7" opacity="0.92"/><ellipse cx="78" cy="168" rx="15" ry="10" fill="#fef3c7"/><ellipse cx="142" cy="168" rx="15" ry="10" fill="#fef3c7"/><line x1="98" y1="79" x2="105" y2="79" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/><line x1="115" y1="79" x2="122" y2="79" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/>`;
      case 'vanco':
        return `<rect x="44" y="88" width="46" height="13" rx="6.5" fill="#94a3b8" transform="rotate(-24 67 94)"/><rect x="130" y="88" width="46" height="13" rx="6.5" fill="#64748b" transform="rotate(24 153 94)"/><rect x="48" y="116" width="42" height="13" rx="6.5" fill="#cbd5e1" transform="rotate(14 69 122)"/><rect x="130" y="116" width="42" height="13" rx="6.5" fill="#94a3b8" transform="rotate(-14 151 122)"/><polygon points="110,72 74,162 146,162" fill="#94a3b8"/><polygon points="110,72 84,126 136,126" fill="#fb7185" opacity="0.36"/><rect x="82" y="130" width="56" height="11" rx="5" fill="#fbbf24"/><polygon points="100,52 105,34 110,52" fill="#fde047"/><polygon points="110,52 115,34 120,52" fill="#fbbf24"/><circle cx="110" cy="68" r="21" fill="#cbd5e1"/><circle cx="110" cy="70" r="18" fill="#fb7185" opacity="0.28"/><circle class="pm-wink" cx="102" cy="67" r="2.8" fill="#e11d48"/><circle cx="118" cy="67" r="2.8" fill="#e11d48"/><rect x="91" y="160" width="13" height="22" rx="6" fill="#64748b"/><rect x="116" y="160" width="13" height="22" rx="6" fill="#94a3b8"/>`;
      case 'ag':
        return `<line x1="100" y1="52" x2="90" y2="32" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/><circle cx="90" cy="32" r="5" fill="#facc15"/><line x1="120" y1="52" x2="130" y2="32" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/><circle cx="130" cy="32" r="5" fill="#facc15"/><circle cx="110" cy="122" r="38" fill="#facc15"/><polygon points="80,112 140,112 132,122 88,122" fill="#1e293b" opacity="0.82"/><polygon points="88,134 132,134 124,142 96,142" fill="#1e293b" opacity="0.82"/><circle cx="110" cy="72" r="24" fill="#fde047"/><rect x="88" y="156" width="12" height="22" rx="6" fill="#eab308"/><rect x="120" y="156" width="12" height="22" rx="6" fill="#facc15"/><circle class="pm-wink" cx="101" cy="70" r="3" fill="#1e293b"/><circle cx="119" cy="70" r="3" fill="#1e293b"/>`;
      case 'tetra':
        return `<circle cx="148" cy="110" r="18" fill="#fdba74" opacity="0.68"/><circle cx="160" cy="130" r="16" fill="#fb923c" opacity="0.76"/><circle cx="140" cy="142" r="18" fill="#f97316" opacity="0.84"/><polygon points="100,96 70,162 130,162" fill="#ea580c"/><polygon points="84,74 68,46 94,66" fill="#ea580c"/><polygon points="116,74 132,46 106,66" fill="#c2410c"/><circle cx="100" cy="82" r="24" fill="#f97316"/><circle cx="100" cy="58" r="10" fill="#fdba74"/><rect x="83" y="160" width="10" height="20" rx="5" fill="#9a3412"/><rect x="108" y="160" width="10" height="20" rx="5" fill="#ea580c"/><circle class="pm-wink" cx="91" cy="78" r="3" fill="#1e1b2e"/>`;
      case 'macro':
        return `<polygon points="78,80 68,50 96,68" fill="#f472b6"/><polygon points="142,80 152,50 124,68" fill="#ec4899"/><circle cx="110" cy="118" r="46" fill="#f9a8d4"/><circle cx="110" cy="78" r="14" fill="#fbcfe8"/><ellipse cx="90" cy="166" rx="13" ry="7" fill="#f472b6"/><ellipse cx="130" cy="166" rx="13" ry="7" fill="#ec4899"/><circle class="pm-wink" cx="96" cy="108" r="5.5" fill="#14b8a6"/><circle cx="124" cy="108" r="5.5" fill="#14b8a6"/>`;
      case 'clinda':
        return `<polygon points="74,84 58,44 92,68" fill="#7c3aed"/><polygon points="146,84 162,44 128,68" fill="#6d28d9"/><polygon points="96,68 110,46 124,68" fill="#8b5cf6"/><circle cx="110" cy="116" r="46" fill="#7c3aed"/><polygon class="pm-wink" points="86,102 102,110 88,112" fill="#f43f5e"/><polygon points="134,102 118,110 132,112" fill="#f43f5e"/><path d="M84,124 Q110,138 136,124 Q110,131 84,124 Z" fill="#f8fafc"/><rect x="84" y="156" width="14" height="20" rx="7" fill="#5b21b6"/><rect x="122" y="156" width="14" height="20" rx="7" fill="#6d28d9"/>`;
      case 'linezolid':
        return `<line x1="110" y1="52" x2="103" y2="38" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/><line x1="110" y1="52" x2="110" y2="35" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/><line x1="110" y1="52" x2="117" y2="38" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="110" cy="132" rx="36" ry="34" fill="#facc15"/><circle cx="110" cy="76" r="26" fill="#fde047"/><ellipse cx="102" cy="87" rx="17" ry="9" fill="#fef3c7"/><circle class="pm-wink" cx="98" cy="72" r="3.4" fill="#1e293b"/><circle cx="120" cy="72" r="8.5" fill="#ef4444" opacity="0.34" class="pm-pulse"/><circle cx="120" cy="72" r="3.8" fill="#ef4444"/><ellipse cx="90" cy="168" rx="13" ry="6.5" fill="#f59e0b"/><ellipse cx="130" cy="168" rx="13" ry="6.5" fill="#f59e0b"/>`;
      case 'fq':
        return `<polygon points="90,68 54,54 90,54" fill="#3b82f6"/><polygon points="130,68 166,54 130,54" fill="#1d4ed8"/><polygon points="110,76 74,162 146,162" fill="#1d4ed8"/><polygon points="76,90 154,84 148,104 78,106" fill="#f472b6"/><polygon points="142,90 178,100 146,106" fill="#ec4899"/><circle cx="110" cy="66" r="21" fill="#2563eb"/><rect x="91" y="160" width="11" height="22" rx="5.5" fill="#1e3a8a"/><rect x="118" y="160" width="11" height="22" rx="5.5" fill="#2563eb"/><polygon class="pm-wink" points="96,64 105,66 96,68" fill="#fef08a"/><polygon points="124,64 115,66 124,68" fill="#fef08a"/>`;
      case 'metro':
        return `<path d="M132,46 C104,70 104,112 132,124 C160,112 160,70 132,46 Z" fill="#2f9e5b"/><path d="M132,46 C146,68 146,108 132,124 C156,112 158,72 132,46 Z" fill="#1b6e41" opacity="0.55"/><path d="M74,154 A48,44 0 0 1 170,154 Z" fill="#4aa892"/><rect x="66" y="148" width="16" height="26" rx="8" fill="#6ed3ba"/><rect x="108" y="148" width="16" height="26" rx="8" fill="#4aa892"/><rect x="142" y="148" width="15" height="24" rx="7.5" fill="#2d7a6e"/><circle cx="84" cy="118" r="30" fill="#1f6359" opacity="0.35"/><polygon points="62,92 56,72 76,86" fill="#8ae3cb"/><polygon points="90,90 102,72 104,96" fill="#5ec2aa"/><circle cx="80" cy="116" r="28" fill="#92e8d0"/><circle cx="86" cy="98" r="5" fill="#1e6b62" opacity="0.72"/><circle class="pm-wink" cx="70" cy="115" r="4.6" fill="#d93850"/>`;
      case 'tmpsmx':
        return `<polygon points="130,76 158,54 142,88" fill="#f97316" opacity="0.88"/><polygon points="134,90 108,162 162,162" fill="#fb923c" opacity="0.88"/><circle cx="134" cy="84" r="21" fill="#fb923c"/><polygon points="76,76 62,34 88,68" fill="#facc15"/><polygon points="66,48 62,34 74,46" fill="#1e293b"/><polygon points="104,76 118,34 94,68" fill="#eab308"/><polygon points="114,48 118,34 106,46" fill="#1e293b"/><polygon points="90,90 64,162 118,162" fill="#fde047"/><circle cx="90" cy="84" r="23" fill="#fde047"/><circle cx="77" cy="89" r="5" fill="#f43f5e" opacity="0.85"/><circle cx="103" cy="89" r="5" fill="#f43f5e" opacity="0.85"/><circle class="pm-wink" cx="83" cy="80" r="2.8" fill="#1e293b"/><circle cx="97" cy="80" r="2.8" fill="#1e293b"/>`;
      case 'colistin':
        return `<path d="M120,150 Q168,158 164,100" fill="none" stroke="#a855f7" stroke-width="13" stroke-linecap="round"/><polygon points="100,52 93,32 108,50" fill="#d8b4fe"/><polygon points="120,52 127,32 112,50" fill="#c084fc"/><polygon points="110,68 78,162 142,162" fill="#e9d5ff"/><ellipse cx="110" cy="138" rx="22" ry="26" fill="#a855f7" opacity="0.8"/><circle cx="110" cy="64" r="21" fill="#e9d5ff"/><rect x="91" y="160" width="11" height="21" rx="5.5" fill="#c084fc"/><rect x="118" y="160" width="11" height="21" rx="5.5" fill="#d8b4fe"/><polygon class="pm-wink" points="98,62 106,64 98,66" fill="#7e22ce"/><polygon points="122,62 114,64 122,66" fill="#7e22ce"/>`;
      case 'tb-inh': return squirtleBody('#fde047', false);
      case 'tb-rif': return squirtleBody('#f97316', false);
      case 'tb-pza': return squirtleBody('#fb7185', false);
      case 'tb-emb': return squirtleBody('#2dd4bf', true);
      case 'teico':
        return `<circle cx="62" cy="112" r="15" fill="#dc2626"/><circle cx="158" cy="112" r="15" fill="#b91c1c"/><polygon points="110,74 78,162 142,162" fill="#e9d5c0"/><polygon points="94,54 102,36 110,54" fill="#d6b494"/><polygon points="110,54 118,36 126,54" fill="#c49a74"/><circle cx="110" cy="68" r="20" fill="#d6b494"/><rect x="92" y="160" width="11" height="20" rx="5" fill="#b45309"/><rect x="117" y="160" width="11" height="20" rx="5" fill="#d97706"/><circle class="pm-wink" cx="102" cy="68" r="2.6" fill="#1e1b2e"/><circle cx="118" cy="68" r="2.6" fill="#1e1b2e"/>`;
      case 'fosfo':
        return `<polygon points="110,60 64,124 156,124" fill="#b45309"/><polygon points="94,74 72,48 104,76" fill="#92400e"/><polygon points="126,74 148,48 116,76" fill="#92400e"/><circle cx="110" cy="120" r="34" fill="#fde047"/><circle cx="110" cy="128" r="22" fill="#fef9c3"/><circle cx="110" cy="76" r="21" fill="#facc15"/><rect x="90" y="156" width="11" height="22" rx="5" fill="#ca8a04"/><rect x="119" y="156" width="11" height="22" rx="5" fill="#eab308"/><circle class="pm-wink" cx="102" cy="75" r="2.8" fill="#1e293b"/><circle cx="118" cy="75" r="2.8" fill="#1e293b"/>`;
      case 'chloram':
        return `<polygon points="74,80 50,48 88,68" fill="#7c3aed"/><polygon points="146,80 170,48 132,68" fill="#6d28d9"/><path d="M72,96 A38,38 0 1 1 148,96 L136,144 L120,126 L110,148 L100,126 L84,144 Z" fill="#8b5cf6" opacity="0.88"/><circle cx="62" cy="134" r="10" fill="#7c3aed" opacity="0.72"/><circle cx="158" cy="134" r="10" fill="#6d28d9" opacity="0.72"/><polygon class="pm-wink" points="88,92 104,100 90,104" fill="#fef08a"/><polygon points="132,92 116,100 130,104" fill="#fef08a"/>`;
      case 'tige':
        return `<polygon points="94,70 72,32 102,60" fill="#38bdf8"/><polygon points="126,70 148,32 118,60" fill="#0284c7"/><polygon points="110,92 78,162 142,162" fill="#7dd3fc"/><polygon points="110,74 96,102 124,102" fill="#0284c7" opacity="0.8"/><circle cx="110" cy="78" r="22" fill="#bae6fd"/><rect x="92" y="160" width="10" height="20" rx="5" fill="#0284c7"/><rect x="118" y="160" width="10" height="20" rx="5" fill="#38bdf8"/><circle class="pm-wink" cx="101" cy="78" r="2.8" fill="#0c2a3a"/>`;
      case 'ctol-tazo':
        return `<polygon points="124,132 178,94 166,144" fill="#16a34a" opacity="0.88"/><polygon points="110,74 78,162 142,162" fill="#4ade80"/><polygon points="110,96 92,144 128,144" fill="#f43f5e" opacity="0.82"/><circle cx="110" cy="68" r="21" fill="#4ade80"/><polygon points="110,50 138,34 122,64" fill="#16a34a"/><rect x="92" y="160" width="10" height="20" rx="5" fill="#15803d"/><rect x="118" y="160" width="10" height="20" rx="5" fill="#22c55e"/><circle class="pm-wink" cx="102" cy="68" r="2.8" fill="#1e293b"/>`;
      case 'caz-avi':
        return `<polygon points="94,58 76,26 104,54" fill="#eab308"/><polygon points="126,58 144,26 116,54" fill="#ca8a04"/><polygon points="110,74 78,162 142,162" fill="#facc15"/><polygon points="110,96 86,126 134,126" fill="#92400e" opacity="0.82"/><polygon points="110,48 88,80 132,80" fill="#fde047"/><polygon points="88,78 66,86 88,86" fill="#fef08a"/><polygon points="132,78 154,86 132,86" fill="#fef08a"/><rect x="92" y="160" width="10" height="20" rx="5" fill="#ca8a04"/><rect x="118" y="160" width="10" height="20" rx="5" fill="#eab308"/><circle class="pm-wink" cx="103" cy="68" r="2.5" fill="#1e293b"/><circle cx="117" cy="68" r="2.5" fill="#1e293b"/>`;
      case 'sul-durlo':
        return `<rect x="46" y="102" width="38" height="16" rx="8" fill="#3b82f6" transform="rotate(-18 65 110)"/><rect x="136" y="102" width="38" height="16" rx="8" fill="#2563eb" transform="rotate(18 155 110)"/><circle cx="110" cy="112" r="36" fill="#60a5fa"/><polygon points="104,80 116,80 110,144" fill="#cbd5e1" opacity="0.88"/><circle class="pm-wink" cx="96" cy="106" r="4" fill="#ef4444"/><circle cx="124" cy="106" r="4" fill="#ef4444"/>`;
      case 'beda':
        return `<circle cx="152" cy="134" r="9" fill="#ef4444"/><polygon points="110,72 80,162 140,162" fill="#facc15"/><ellipse cx="110" cy="126" rx="18" ry="26" fill="#fef9c3"/><circle cx="110" cy="64" r="20" fill="#fde047"/><circle cx="110" cy="48" r="5" fill="#ef4444"/><rect x="92" y="160" width="10" height="20" rx="5" fill="#ca8a04"/><rect x="118" y="160" width="10" height="20" rx="5" fill="#eab308"/><circle class="pm-wink" cx="102" cy="64" r="2.6" fill="#1e293b"/><circle cx="118" cy="64" r="2.6" fill="#1e293b"/>`;
      case 'clofa':
        return `<polygon points="94,68 74,28 102,58" fill="#1e293b"/><polygon points="126,68 146,28 118,58" fill="#0f172a"/><polygon points="110,90 78,162 142,162" fill="#1e293b"/><circle cx="110" cy="76" r="22" fill="#334155"/><circle cx="110" cy="65" r="5" fill="none" stroke="#fde047" stroke-width="2.5"/><rect x="92" y="160" width="10" height="20" rx="5" fill="#0f172a"/><rect x="118" y="160" width="10" height="20" rx="5" fill="#1e293b"/><circle class="pm-wink" cx="101" cy="76" r="2.8" fill="#ef4444"/>`;
      case 'dapsone':
        return `<path d="M56,94 A18,18 0 0 0 56,126" fill="none" stroke="#ef4444" stroke-width="8" stroke-linecap="round"/><path d="M164,94 A18,18 0 0 1 164,126" fill="none" stroke="#3b82f6" stroke-width="8" stroke-linecap="round"/><circle cx="110" cy="110" r="32" fill="#cbd5e1"/><circle cx="110" cy="110" r="14" fill="#ffffff"/><circle class="pm-wink" cx="110" cy="110" r="5" fill="#1e293b"/>`;
      case 'ampho-b':
        return `<ellipse cx="122" cy="132" rx="44" ry="26" fill="#94a3b8"/><ellipse cx="110" cy="144" rx="48" ry="22" fill="#38bdf8"/><rect x="74" y="64" width="18" height="72" rx="9" fill="#38bdf8"/><circle cx="82" cy="64" r="18" fill="#7dd3fc"/><circle class="pm-wink" cx="76" cy="63" r="2.8" fill="#1e293b"/>`;
      case 'azole':
        return `<polygon points="94,70 68,36 102,62" fill="#c084fc"/><polygon points="126,70 152,36 118,62" fill="#a855f7"/><polygon points="110,92 80,162 140,162" fill="#d8b4fe"/><circle cx="110" cy="78" r="22" fill="#e9d5ff"/><circle cx="110" cy="68" r="4.5" fill="#f43f5e"/><rect x="92" y="160" width="10" height="20" rx="5" fill="#a855f7"/><rect x="118" y="160" width="10" height="20" rx="5" fill="#c084fc"/><circle class="pm-wink" cx="101" cy="78" r="2.8" fill="#3b0764"/>`;
      case 'echino':
        return `<circle cx="110" cy="118" r="46" fill="#f9a8d4"/><ellipse cx="110" cy="132" rx="22" ry="18" fill="#ffffff" opacity="0.92"/><circle cx="72" cy="84" r="14" fill="#fbcfe8"/><circle cx="148" cy="84" r="14" fill="#fbcfe8"/><circle class="pm-wink" cx="96" cy="96" r="3.4" fill="#1e293b"/><circle cx="124" cy="96" r="3.4" fill="#1e293b"/>`;
      case 'flucyto':
        return `<path d="M62,144 C56,110 74,78 96,86 C110,72 132,76 140,94 C162,96 164,132 152,154 C132,166 84,166 62,144 Z" fill="#c084fc" opacity="0.9"/><circle class="pm-wink" cx="96" cy="108" r="2.8" fill="#1e1b4b"/><circle cx="124" cy="108" r="2.8" fill="#1e1b4b"/><path d="M98,120 Q110,126 122,120" fill="none" stroke="#1e1b4b" stroke-width="2" stroke-linecap="round"/>`;
      case 'acyl':
        return `<circle cx="152" cy="134" r="20" fill="#e0f2fe" opacity="0.88"/><ellipse cx="116" cy="128" rx="30" ry="34" fill="#92400e"/><ellipse cx="104" cy="130" rx="28" ry="32" fill="#3b82f6"/><ellipse cx="98" cy="132" rx="18" ry="22" fill="#fef3c7"/><polygon points="82,64 60,44 86,54" fill="#e0f2fe"/><polygon points="124,64 146,44 120,54" fill="#e0f2fe"/><circle cx="103" cy="72" r="24" fill="#60a5fa"/><circle class="pm-wink" cx="93" cy="72" r="3.2" fill="#1e293b"/><circle cx="113" cy="72" r="3.2" fill="#1e293b"/>`;
      case 'ganci':
        return `<polygon points="110,66 70,162 150,162" fill="#312e81"/><circle cx="110" cy="72" r="26" fill="#1e1b4b"/><circle cx="110" cy="74" r="17" fill="#e2e8f0" opacity="0.9"/><circle cx="110" cy="74" r="7" fill="#ef4444" opacity="0.35" class="pm-pulse"/><circle class="pm-wink" cx="110" cy="74" r="3.5" fill="#ef4444"/>`;
      case 'foscarnet':
        return `<polygon points="110,74 68,128 110,154 152,128" fill="#38bdf8"/><polygon points="110,74 68,128 110,128" fill="#f472b6" opacity="0.9"/><polygon points="78,76 110,50 132,76 110,94" fill="#f472b6"/><polygon points="62,76 80,70 80,84" fill="#38bdf8"/><circle class="pm-wink" cx="98" cy="72" r="3" fill="#0f172a"/>`;
      case 'hiv-art':
        return `<polygon points="92,70 68,30 102,60" fill="#f9a8d4"/><polygon points="128,70 152,30 118,60" fill="#f472b6"/><polygon points="110,92 78,162 142,162" fill="#ffffff"/><polygon points="110,94 94,132 126,132" fill="#f472b6" opacity="0.72"/><circle cx="110" cy="78" r="22" fill="#ffffff"/><circle cx="94" cy="94" r="7" fill="#38bdf8" opacity="0.85"/><circle cx="126" cy="94" r="7" fill="#38bdf8" opacity="0.85"/><circle class="pm-wink" cx="101" cy="78" r="2.8" fill="#2563eb"/>`;
      case 'flu':
        return `<polygon points="110,94 40,68 62,126" fill="#d97706" opacity="0.85"/><polygon points="110,94 180,68 158,126" fill="#b45309" opacity="0.85"/><polygon points="110,74 82,158 138,158" fill="#fef3c7"/><circle cx="110" cy="68" r="20" fill="#d97706"/><polygon points="110,50 128,32 118,60" fill="#f43f5e"/><circle class="pm-wink" cx="102" cy="68" r="2.8" fill="#1e293b"/>`;
      case 'covid':
        return `<polygon points="74,98 44,80 62,126" fill="#38bdf8" opacity="0.72"/><polygon points="146,98 176,80 158,126" fill="#38bdf8" opacity="0.72"/><circle cx="110" cy="108" r="32" fill="#f97316"/><polygon points="110,48 102,78 118,78" fill="#fb923c"/><circle class="pm-wink" cx="99" cy="104" r="4.5" fill="#fef08a"/><circle cx="121" cy="104" r="4.5" fill="#fef08a"/>`;
      case 'artemisinin':
        return `<circle cx="138" cy="96" r="24" fill="#fde68a" opacity="0.88"/><circle cx="146" cy="92" r="18" fill="#1e293b" opacity="0.4"/><polygon points="94,54 102,82 86,82" fill="#fbbf24"/><polygon points="94,158 102,130 86,130" fill="#fbbf24"/><polygon points="46,106 74,98 74,114" fill="#fbbf24"/><circle cx="94" cy="106" r="28" fill="#f97316"/><circle class="pm-wink" cx="86" cy="104" r="3" fill="#1e293b"/><circle cx="102" cy="104" r="3" fill="#1e293b"/>`;
      case 'helminth':
        return `<circle cx="134" cy="138" r="18" fill="#4ade80"/><circle cx="112" cy="128" r="22" fill="#22c55e"/><circle cx="88" cy="108" r="24" fill="#4ade80"/><polygon points="88,84 72,62 88,74 104,62" fill="#ef4444"/><circle class="pm-wink" cx="78" cy="104" r="4" fill="#1e293b"/><circle cx="96" cy="104" r="4" fill="#1e293b"/>`;
      case 'pcp-toxo':
        return `<polygon points="94,64 76,34 104,58" fill="#eab308"/><polygon points="126,64 144,34 116,58" fill="#ca8a04"/><polygon points="110,78 80,162 140,162" fill="#facc15"/><polygon points="110,96 90,126 130,126" fill="#92400e" opacity="0.82"/><polygon points="110,54 88,84 132,84" fill="#fde047"/><circle cx="110" cy="64" r="3" fill="#ef4444"/><circle class="pm-wink" cx="102" cy="72" r="2.6" fill="#1e293b"/><circle cx="118" cy="72" r="2.6" fill="#1e293b"/>`;
      default: return `<circle cx="110" cy="110" r="36" fill="#5eead4"/>`;
    }
  }

  // 5 Glowing Disney-Villain Bosses (220x220 canvas)
  function bossBody(id) {
    switch (id) {
      case 'maleficent':
        return `<circle cx="110" cy="96" r="64" fill="#4ade80" opacity="0.28" class="pm-boss-aura"/><polygon points="110,68 56,164 164,164" fill="#1e1b4b"/><polygon points="110,80 78,164 142,164" fill="#6d28d9" opacity="0.7"/><path d="M102,64 C78,56 68,26 88,22 C82,38 92,50 108,56 Z" fill="#0f172a"/><path d="M118,64 C142,56 152,26 132,22 C138,38 128,50 112,56 Z" fill="#0f172a"/><circle cx="110" cy="64" r="17" fill="#a7f3d0"/><circle cx="104" cy="64" r="5" fill="#4ade80" opacity="0.55" class="pm-pulse"/><circle class="pm-wink" cx="104" cy="64" r="2.6" fill="#0f172a"/><circle cx="116" cy="64" r="5" fill="#4ade80" opacity="0.55" class="pm-pulse"/><circle cx="116" cy="64" r="2.6" fill="#0f172a"/>`;
      case 'ursula':
        return `<circle cx="110" cy="108" r="64" fill="#c084fc" opacity="0.3" class="pm-boss-aura"/><path d="M76,144 Q50,162 40,142" fill="none" stroke="#312e81" stroke-width="12" stroke-linecap="round"/><path d="M144,144 Q170,162 180,142" fill="none" stroke="#312e81" stroke-width="12" stroke-linecap="round"/><polygon points="110,76 68,162 152,162" fill="#1e1b4b"/><polygon points="110,24 84,64 136,64" fill="#f8fafc"/><circle cx="110" cy="70" r="20" fill="#d8b4fe"/><circle cx="103" cy="69" r="5.5" fill="#5eead4" opacity="0.55" class="pm-pulse"/><circle class="pm-wink" cx="103" cy="69" r="2.6" fill="#1e1b4b"/><circle cx="117" cy="69" r="5.5" fill="#5eead4" opacity="0.55" class="pm-pulse"/><circle cx="117" cy="69" r="2.6" fill="#1e1b4b"/>`;
      case 'evilqueen':
        return `<circle cx="110" cy="100" r="64" fill="#f43f5e" opacity="0.28" class="pm-boss-aura"/><polygon points="110,74 66,164 154,164" fill="#1e1b4b"/><polygon points="110,88 86,164 134,164" fill="#be123c" opacity="0.84"/><polygon points="110,74 74,50 90,86" fill="#f8fafc" opacity="0.9"/><polygon points="110,74 146,50 130,86" fill="#f8fafc" opacity="0.9"/><polygon points="90,48 98,28 110,40 122,28 130,48" fill="#fbbf24"/><circle cx="110" cy="64" r="17" fill="#fef3c7"/><circle cx="104" cy="64" r="5" fill="#fb7185" opacity="0.5" class="pm-pulse"/><circle class="pm-wink" cx="104" cy="64" r="2.4" fill="#1e1b4b"/><circle cx="116" cy="64" r="5" fill="#fb7185" opacity="0.5" class="pm-pulse"/><circle cx="116" cy="64" r="2.4" fill="#1e1b4b"/>`;
      case 'hades':
        return `<circle cx="110" cy="92" r="68" fill="#38bdf8" opacity="0.32" class="pm-boss-aura"/><path d="M110,14 C138,38 136,68 110,78 C84,68 82,38 110,14 Z" fill="#38bdf8" opacity="0.9"/><path d="M110,26 C128,44 126,64 110,70 C94,64 92,44 110,26 Z" fill="#e0f2fe" opacity="0.7"/><polygon points="110,74 68,164 152,164" fill="#334155"/><circle cx="110" cy="70" r="19" fill="#94a3b8"/><circle cx="103" cy="70" r="6" fill="#fde047" opacity="0.65" class="pm-pulse"/><circle class="pm-wink" cx="103" cy="70" r="2.8" fill="#fde047"/><circle cx="117" cy="70" r="6" fill="#fde047" opacity="0.65" class="pm-pulse"/><circle cx="117" cy="70" r="2.8" fill="#fde047"/>`;
      case 'facilier':
        return `<circle cx="110" cy="100" r="64" fill="#f43f5e" opacity="0.28" class="pm-boss-aura"/><polygon points="110,76 72,164 148,164" fill="#1e1b4b"/><polygon points="110,90 94,164 126,164" fill="#9f1239" opacity="0.88"/><rect x="90" y="20" width="40" height="34" rx="4" fill="#0f172a"/><rect x="90" y="45" width="40" height="7" fill="#e11d48"/><rect x="78" y="51" width="64" height="6" rx="3" fill="#0f172a"/><circle cx="110" cy="70" r="17" fill="#4c1d95"/><circle cx="104" cy="69" r="6" fill="#fde047" opacity="0.6" class="pm-pulse"/><circle class="pm-wink" cx="104" cy="69" r="2.8" fill="#fde047"/><circle cx="116" cy="69" r="6" fill="#fde047" opacity="0.6" class="pm-pulse"/><circle cx="116" cy="69" r="2.8" fill="#fde047"/>`;
      case 'cruella':
        return `<circle cx="110" cy="96" r="64" fill="#5eead4" opacity="0.28" class="pm-boss-aura"/><polygon points="110,76 62,164 158,164" fill="#f8fafc"/><polygon points="110,92 84,164 136,164" fill="#1e293b"/><ellipse cx="110" cy="86" rx="30" ry="12" fill="#e11d48"/><path d="M110,44 A24,24 0 0 0 86,68 L110,68 Z" fill="#ffffff"/><path d="M110,44 A24,24 0 0 1 134,68 L110,68 Z" fill="#0f172a"/><circle cx="110" cy="68" r="16" fill="#fef3c7"/><circle class="pm-wink" cx="104" cy="68" r="2.6" fill="#0f172a"/><circle cx="116" cy="68" r="2.6" fill="#0f172a"/>`;
      case 'scar':
        return `<circle cx="110" cy="96" r="64" fill="#f59e0b" opacity="0.28" class="pm-boss-aura"/><polygon points="110,42 66,102 154,102" fill="#1c1917"/><polygon points="110,82 74,164 146,164" fill="#b45309"/><circle cx="110" cy="72" r="20" fill="#d97706"/><line x1="99" y1="62" x2="105" y2="78" stroke="#f43f5e" stroke-width="2.4" stroke-linecap="round"/><circle cx="102" cy="70" r="5" fill="#4ade80" opacity="0.55" class="pm-pulse"/><circle class="pm-wink" cx="102" cy="70" r="2.8" fill="#4ade80"/><circle cx="118" cy="70" r="5" fill="#4ade80" opacity="0.55" class="pm-pulse"/><circle cx="118" cy="70" r="2.8" fill="#4ade80"/>`;
      case 'jafar':
        return `<circle cx="110" cy="94" r="64" fill="#ef4444" opacity="0.28" class="pm-boss-aura"/><polygon points="110,72 64,164 156,164" fill="#0f172a"/><polygon points="110,72 88,164 132,164" fill="#991b1b"/><ellipse cx="110" cy="48" rx="22" ry="18" fill="#0f172a"/><polygon points="110,36 116,46 110,56 104,46" fill="#ef4444"/><circle cx="110" cy="72" r="16" fill="#e2b49a"/><circle cx="104" cy="71" r="5" fill="#fde047" opacity="0.55" class="pm-pulse"/><circle class="pm-wink" cx="104" cy="71" r="2.5" fill="#fde047"/><circle cx="116" cy="71" r="5" fill="#fde047" opacity="0.55" class="pm-pulse"/><circle cx="116" cy="71" r="2.5" fill="#fde047"/>`;
      case 'hook':
        return `<circle cx="110" cy="96" r="64" fill="#f97316" opacity="0.28" class="pm-boss-aura"/><polygon points="110,74 68,164 152,164" fill="#991b1b"/><path d="M62,56 Q110,24 158,56 Z" fill="#7f1d1d"/><path d="M138,44 Q168,26 164,54" fill="none" stroke="#f8fafc" stroke-width="6" stroke-linecap="round"/><circle cx="110" cy="70" r="16" fill="#fde68a"/><path d="M150,126 A12,12 0 1 1 162,138" fill="none" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/><circle class="pm-wink" cx="104" cy="69" r="2.5" fill="#1e293b"/><circle cx="116" cy="69" r="2.5" fill="#1e293b"/>`;
      default:
        return `<circle cx="110" cy="110" r="36" fill="#a855f7"/>`;
    }
  }

  function renderPharmamonSVG(drug, opts) {
    const o = opts || {};
    const isDark = o.isDark != null ? o.isDark : (document.documentElement.dataset.theme === 'dark');
    const showEmblems = o.showEmblems !== false;
    const interactive = !!o.interactive;
    const showHalo = o.showHalo !== false;
    const coords = ON_BODY_COORDS[drug.id] || [];
    const haloColor = CONTRAST_HALO[drug.id] || drug.accent;
    const fillOp = CONTRAST_HALO[drug.id] ? (interactive ? 0.14 : 0.18) : (isDark ? 0.16 : 0.12);
    const ringOp = CONTRAST_HALO[drug.id] ? 0.28 : 0.24;

    const emblemsHtml = showEmblems && drug.emblems
      ? drug.emblems.map((e, i) => renderEmblem(e, i, interactive, coords[i])).join('')
      : '';

    return `
      <svg class="pm-svg" viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${drug.name}">
        ${showHalo ? `<circle cx="110" cy="108" r="72" fill="${haloColor}" opacity="${fillOp}"/>
        <circle cx="110" cy="108" r="65" fill="none" stroke="${haloColor}" stroke-opacity="${ringOp}" stroke-width="1.1"/>
        ${idaGlitter(drug.accent)}` : ''}
        ${pedestal(drug.accent, isDark)}
        <g class="pm-char pm-float">${drugBody(drug.id)}${emblemsHtml}</g>
      </svg>
    `;
  }

  function renderBossSVG(boss, opts) {
    const o = opts || {};
    const isDark = o.isDark != null ? o.isDark : (document.documentElement.dataset.theme === 'dark');
    return `
      <svg class="pm-svg" viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${boss.name}">
        <circle cx="110" cy="108" r="72" fill="${boss.accent}" opacity="0.24" class="pm-boss-aura"/>
        <circle cx="110" cy="108" r="65" fill="none" stroke="${boss.accent}" stroke-opacity="0.5" stroke-width="1.5" stroke-dasharray="4 5"/>
        ${idaGlitter(boss.accent)}
        ${pedestal(boss.accent, isDark)}
        <g class="pm-char pm-float">${bossBody(boss.id)}</g>
      </svg>
    `;
  }

  // Detailed Pokémon Camp & Meadow Scenic Backdrop (for Evolution boxes & page — independent Light/Dark!)
  function renderMeadowBackdropSVG(isDark) {
    const dark = isDark != null ? isDark : (document.documentElement.dataset.theme === 'dark');
    if (dark) {
      return `
        <svg class="pm-meadow-svg" viewBox="0 0 1000 320" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="pmSkyD" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#131b3d"/>
              <stop offset="48%" stop-color="#20315c"/>
              <stop offset="76%" stop-color="#1e4d50"/>
              <stop offset="100%" stop-color="#133836"/>
            </linearGradient>
            <radialGradient id="pmFireD" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#fb923c" stop-opacity="0.58"/>
              <stop offset="55%" stop-color="#fde047" stop-opacity="0.22"/>
              <stop offset="100%" stop-color="#fde047" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="1000" height="320" fill="url(#pmSkyD)"/>
          <g fill="#e0f2fe" opacity="0.55">
            <circle cx="95" cy="36" r="1.4"/><circle cx="285" cy="28" r="1.1"/><circle cx="465" cy="42" r="1.5"/>
            <circle cx="640" cy="26" r="1.2"/><circle cx="810" cy="38" r="1.4"/><circle cx="955" cy="64" r="1.1"/>
          </g>
          <circle cx="912" cy="48" r="24" fill="#fef08a" opacity="0.14"/>
          <path d="M908,34 A15,15 0 1 0 922,52 A12,12 0 1 1 908,34 Z" fill="#fef08a" opacity="0.72"/>
          <g fill="#2e3f73" opacity="0.52">
            <circle cx="110" cy="112" r="38"/><circle cx="158" cy="94" r="52"/><circle cx="212" cy="108" r="42"/><circle cx="255" cy="122" r="30"/>
            <circle cx="675" cy="106" r="42"/><circle cx="732" cy="84" r="60"/><circle cx="792" cy="96" r="48"/><circle cx="842" cy="114" r="34"/>
          </g>
          <g fill="#425894" opacity="0.32"><circle cx="158" cy="88" r="36"/><circle cx="732" cy="78" r="44"/></g>
          <path d="M775,54 Q790,42 802,52 Q816,40 832,50 Q816,52 802,60 Q788,53 775,54 Z" fill="#0f172a" opacity="0.45"/>
          <path d="M0,198 Q140,126 300,178 T640,162 T900,175 L1000,158 L1000,320 L0,320 Z" fill="#18324d" opacity="0.75"/>
          <path d="M0,214 Q210,160 440,202 T860,188 T1000,206 L1000,320 L0,320 Z" fill="#1d4057" opacity="0.72"/>
          <ellipse cx="620" cy="226" rx="235" ry="24" fill="#2a6b86" opacity="0.55"/>
          <g stroke="#7dd3fc" stroke-opacity="0.28" stroke-width="1.4" stroke-linecap="round">
            <line x1="540" y1="224" x2="592" y2="224"/><line x1="635" y1="230" x2="700" y2="230"/><line x1="590" y1="235" x2="628" y2="235"/>
          </g>
          <path d="M0,224 Q240,188 510,236 T1000,210 L1000,320 L0,320 Z" fill="#1e594f" opacity="0.9"/>
          <path d="M0,264 Q310,230 650,274 T1000,248 L1000,320 L0,320 Z" fill="#164740" opacity="0.95"/>
          <g fill="#236459" opacity="0.82">
            <polygon points="935,154 912,212 958,212"/><polygon points="935,134 918,174 952,174"/>
            <polygon points="972,170 952,220 992,220"/><polygon points="972,152 958,186 986,186"/>
            <polygon points="894,178 878,216 910,216"/>
            <polygon points="36,184 18,224 54,224"/><polygon points="66,192 52,226 80,226"/>
          </g>
          <g transform="translate(810,204)">
            <circle cx="52" cy="36" r="46" fill="url(#pmFireD)"/>
            <path d="M-36,28 Q0,-22 36,28 Z" fill="#3a4f7a"/>
            <path d="M-34,28 Q0,-20 0,28 Z" fill="#4b6396" opacity="0.6"/>
            <path d="M-12,28 Q0,4 12,28 Z" fill="#fde047" opacity="0.72"/>
            <line x1="-26" y1="14" x2="26" y2="14" stroke="#93c5fd" stroke-opacity="0.55" stroke-width="2"/>
            <circle cx="0" cy="14" r="4" fill="#e0f2fe" opacity="0.75"/>
            <g transform="translate(52,32)">
              <rect x="-11" y="-6" width="22" height="12" rx="4" fill="#1e293b"/>
              <rect x="-13" y="-8" width="26" height="3" rx="1.5" fill="#475569"/>
              <path d="M-6,12 Q0,1 6,12 Z" fill="#f97316"/><path d="M-3,12 Q0,5 3,12 Z" fill="#fef08a"/>
              <path class="pm-spore" d="M-4,-11 Q-7,-19 -2,-25 M3,-12 Q6,-20 2,-26" fill="none" stroke="#e2e8f0" stroke-opacity="0.5" stroke-width="1.8" stroke-linecap="round"/>
            </g>
          </g>
          <g transform="translate(756,258)" opacity="0.88">
            <circle cx="0" cy="0" r="11" fill="#e2e8f0"/><circle cx="-8" cy="-3" r="6" fill="#cbd5e1"/><circle cx="7" cy="-3" r="6" fill="#f8fafc"/>
            <circle cx="-10" cy="2" r="5" fill="#334155"/><circle cx="-12" cy="1.5" r="1" fill="#fef08a"/>
            <circle cx="28" cy="7" r="8.5" fill="#cbd5e1"/><circle cx="22" cy="8" r="4" fill="#334155"/>
          </g>
          <g transform="translate(888,266)" opacity="0.82">
            <circle cx="0" cy="0" r="6" fill="#f8fafc"/>
            <path d="M-6,0 A6,6 0 0 1 6,0 Z" fill="#ef4444"/>
            <line x1="-6" y1="0" x2="6" y2="0" stroke="#1e293b" stroke-width="1.4"/>
            <circle cx="0" cy="0" r="1.8" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
          </g>
          <g>
            <g class="pm-spore" transform="translate(748,136)" opacity="0.72"><circle cx="0" cy="0" r="6.5" fill="#f8fafc" opacity="0.85"/><circle cx="0" cy="2" r="2.5" fill="#4ade80"/></g>
            <g class="pm-spore-2" transform="translate(876,112)" opacity="0.65"><circle cx="0" cy="0" r="5" fill="#fef9c3" opacity="0.85"/><circle cx="0" cy="1.5" r="2" fill="#22c55e"/></g>
            <circle class="pm-spore" cx="932" cy="144" r="2.8" fill="#fef08a"/><circle class="pm-spore-2" cx="695" cy="168" r="2.4" fill="#fef08a"/>
          </g>
          <g stroke="#297567" stroke-width="2" stroke-linecap="round" opacity="0.75">
            <path d="M24,320 Q20,298 14,288 M32,320 Q36,296 42,286 M740,320 Q736,298 730,290 M748,320 Q754,300 760,292 M840,320 Q836,295 828,286 M940,320 Q945,296 954,286"/>
          </g>
          <g opacity="0.75">
            <circle cx="778" cy="296" r="2.6" fill="#fef08a"/><circle cx="816" cy="290" r="2.4" fill="#f9a8d4"/>
            <circle cx="912" cy="298" r="2.6" fill="#5eead4"/><circle cx="62" cy="298" r="2.4" fill="#fef08a"/>
          </g>
        </svg>`;
    }
    return `
      <svg class="pm-meadow-svg" viewBox="0 0 1000 320" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="pmSkyL" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#87cff2"/>
            <stop offset="46%" stop-color="#d4effa"/>
            <stop offset="74%" stop-color="#c3ecc0"/>
            <stop offset="100%" stop-color="#7ec982"/>
          </linearGradient>
        </defs>
        <rect width="1000" height="320" fill="url(#pmSkyL)"/>
        <g fill="#ffffff" opacity="0.18">
          <polygon points="180,0 260,0 140,320 60,320"/><polygon points="710,0 810,0 670,320 570,320"/>
        </g>
        <g fill="#ffffff" opacity="0.88">
          <circle cx="115" cy="116" r="42"/><circle cx="168" cy="92" r="60"/><circle cx="226" cy="108" r="48"/><circle cx="272" cy="126" r="34"/>
          <circle cx="680" cy="108" r="46"/><circle cx="742" cy="80" r="68"/><circle cx="808" cy="96" r="54"/><circle cx="860" cy="118" r="38"/>
        </g>
        <g fill="#dbeeff" opacity="0.45"><ellipse cx="188" cy="134" rx="88" ry="16"/><ellipse cx="766" cy="128" rx="98" ry="18"/></g>
        <path d="M775,54 Q790,42 802,52 Q816,40 832,50 Q816,52 802,60 Q788,53 775,54 Z" fill="#334155" opacity="0.42"/>
        <path d="M0,196 Q140,124 300,176 T640,160 T900,172 L1000,155 L1000,320 L0,320 Z" fill="#8bc7df" opacity="0.52"/>
        <path d="M0,212 Q210,158 440,200 T860,186 T1000,204 L1000,320 L0,320 Z" fill="#77bdd4" opacity="0.45"/>
        <ellipse cx="620" cy="224" rx="235" ry="24" fill="#6cc2e6" opacity="0.58"/>
        <g stroke="#ffffff" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round">
          <line x1="540" y1="222" x2="592" y2="222"/><line x1="635" y1="228" x2="700" y2="228"/><line x1="590" y1="233" x2="628" y2="233"/>
        </g>
        <path d="M0,222 Q240,186 510,234 T1000,208 L1000,320 L0,320 Z" fill="#7fd080" opacity="0.82"/>
        <path d="M0,262 Q310,228 650,272 T1000,246 L1000,320 L0,320 Z" fill="#5eb967" opacity="0.88"/>
        <g fill="#459d5b" opacity="0.76">
          <polygon points="935,152 912,210 958,210"/><polygon points="935,132 918,172 952,172"/>
          <polygon points="972,168 952,218 992,218"/><polygon points="972,150 958,184 986,184"/>
          <polygon points="894,176 878,214 910,214"/>
          <polygon points="36,182 18,222 54,222"/><polygon points="66,190 52,224 80,224"/>
        </g>
        <g transform="translate(810,202)">
          <path d="M-36,28 Q0,-22 36,28 Z" fill="#ffffff"/>
          <path d="M-34,28 Q0,-20 0,28 Z" fill="#e2e8f0" opacity="0.6"/>
          <path d="M-12,28 Q0,4 12,28 Z" fill="#3b82b6" opacity="0.85"/>
          <line x1="-26" y1="14" x2="26" y2="14" stroke="#3b82b6" stroke-opacity="0.7" stroke-width="2"/>
          <circle cx="0" cy="14" r="4" fill="#3b82b6" opacity="0.8"/>
          <g transform="translate(52,32)">
            <rect x="-11" y="-6" width="22" height="12" rx="4" fill="#334155"/>
            <rect x="-13" y="-8" width="26" height="3" rx="1.5" fill="#64748b"/>
            <path d="M-6,12 Q0,1 6,12 Z" fill="#f97316"/><path d="M-3,12 Q0,5 3,12 Z" fill="#fde047"/>
            <path class="pm-spore" d="M-4,-11 Q-7,-19 -2,-25 M3,-12 Q6,-20 2,-26" fill="none" stroke="#ffffff" stroke-opacity="0.8" stroke-width="2" stroke-linecap="round"/>
          </g>
        </g>
        <g transform="translate(756,256)" opacity="0.94">
          <circle cx="0" cy="0" r="11" fill="#ffffff"/><circle cx="-8" cy="-3" r="6" fill="#f1f5f9"/><circle cx="7" cy="-3" r="6" fill="#ffffff"/>
          <circle cx="-10" cy="2" r="5" fill="#334155"/><circle cx="-12" cy="1.5" r="1" fill="#fef08a"/>
          <circle cx="28" cy="7" r="8.5" fill="#ffffff"/><circle cx="22" cy="8" r="4" fill="#334155"/>
        </g>
        <g transform="translate(888,264)" opacity="0.9">
          <circle cx="0" cy="0" r="6" fill="#ffffff"/>
          <path d="M-6,0 A6,6 0 0 1 6,0 Z" fill="#ef4444"/>
          <line x1="-6" y1="0" x2="6" y2="0" stroke="#1e293b" stroke-width="1.4"/>
          <circle cx="0" cy="0" r="1.8" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
        </g>
        <g>
          <g class="pm-spore" transform="translate(748,136)" opacity="0.9"><circle cx="0" cy="0" r="7" fill="#ffffff"/><circle cx="0" cy="2" r="2.6" fill="#22c55e"/></g>
          <g class="pm-spore-2" transform="translate(876,112)" opacity="0.85"><circle cx="0" cy="0" r="5.5" fill="#ffffff"/><circle cx="0" cy="1.5" r="2.2" fill="#4ade80"/></g>
          <circle class="pm-spore" cx="932" cy="144" r="3.4" fill="#ffffff"/><circle class="pm-spore-2" cx="695" cy="168" r="2.8" fill="#ffffff"/>
        </g>
        <g stroke="#3d9950" stroke-width="2" stroke-linecap="round" opacity="0.72">
          <path d="M24,320 Q20,298 14,288 M32,320 Q36,296 42,286 M740,320 Q736,298 730,290 M748,320 Q754,300 760,292 M840,320 Q836,295 828,286 M940,320 Q945,296 954,286"/>
        </g>
        <g opacity="0.9">
          <circle cx="778" cy="296" r="2.8" fill="#fef08a"/><circle cx="816" cy="290" r="2.6" fill="#f9a8d4"/>
          <circle cx="912" cy="298" r="2.8" fill="#ffffff"/><circle cx="62" cy="298" r="2.6" fill="#fef08a"/>
        </g>
      </svg>`;
  }

  // Circular Microbiology Lab Graphics for Villains (Microscope Gram Stain + Agar Culture Plates!)
  function renderLabCircleSVG(item) {
    if (item.kind === 'scope') {
      let microbes = '';
      switch (item.pattern) {
        case 'gn-coccobacilli': // Short plump pink-red coccobacilli (Acinetobacter)
          microbes = `
            <g fill="#f43f5e" opacity="0.9">
              <rect x="24" y="28" width="9" height="5.5" rx="2.7" transform="rotate(24 28 30)"/>
              <rect x="36" y="34" width="9" height="5.5" rx="2.7" transform="rotate(-18 40 36)"/>
              <rect x="48" y="25" width="9" height="5.5" rx="2.7" transform="rotate(42 52 27)"/>
              <rect x="26" y="46" width="9" height="5.5" rx="2.7" transform="rotate(-30 30 48)"/>
              <rect x="44" y="48" width="9" height="5.5" rx="2.7" transform="rotate(15 48 50)"/>
              <rect x="55" y="40" width="8.5" height="5.5" rx="2.7" transform="rotate(-48 59 42)"/>
              <rect x="35" y="55" width="8.5" height="5.5" rx="2.7" transform="rotate(10 39 57)"/>
            </g>`;
          break;
        case 'gn-rods': // Slender pink-red bacilli (Pseudomonas / Enterobacterales)
          microbes = `
            <g fill="#f43f5e" opacity="0.9">
              <rect x="20" y="28" width="15" height="4" rx="2" transform="rotate(28 27 30)"/>
              <rect x="42" y="24" width="16" height="4" rx="2" transform="rotate(-22 50 26)"/>
              <rect x="32" y="40" width="16" height="4" rx="2" transform="rotate(12 40 42)"/>
              <rect x="22" y="50" width="14" height="4" rx="2" transform="rotate(-35 29 52)"/>
              <rect x="46" y="50" width="15" height="4" rx="2" transform="rotate(34 53 52)"/>
              <rect x="52" y="36" width="13" height="4" rx="2" transform="rotate(-62 58 38)"/>
            </g>`;
          break;
        case 'gp-clusters': // Deep violet-purple cocci in grape-like clusters (MRSA)
          microbes = `
            <g fill="#6d28d9">
              <circle cx="32" cy="30" r="3.4"/><circle cx="38" cy="28" r="3.4"/><circle cx="35" cy="35" r="3.4"/>
              <circle cx="29" cy="36" r="3.4"/><circle cx="41" cy="34" r="3.4"/><circle cx="36" cy="40" r="3.4"/>
              <circle cx="52" cy="42" r="3.4"/><circle cx="57" cy="45" r="3.4"/><circle cx="50" cy="48" r="3.4"/>
              <circle cx="55" cy="51" r="3.4"/><circle cx="46" cy="44" r="3.4"/><circle cx="52" cy="55" r="3.4"/>
              <circle cx="27" cy="51" r="3.2"/><circle cx="32" cy="54" r="3.2"/><circle cx="29" cy="57" r="3.2"/>
            </g>`;
          break;
        case 'gp-branching': // Deep purple thin branching filamentous rods (Actinomyces)
          microbes = `
            <g stroke="#6d28d9" stroke-width="2.4" stroke-linecap="round" fill="none">
              <path d="M22,52 L36,38 L52,26"/><path d="M36,38 L46,48"/><path d="M30,44 L24,30"/>
              <path d="M44,32 L58,36"/><path d="M38,56 L48,44 L58,52"/>
            </g>`;
          break;
        case 'india-ink': // Cryptococcus encapsulated yeast on black India Ink background
          return `
            <svg class="pm-lab-svg" viewBox="0 0 84 84" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${item.label}">
              <circle cx="42" cy="42" r="39" fill="#0f172a" stroke="#94a3b8" stroke-width="2.2"/>
              <circle cx="42" cy="42" r="33" fill="#111827"/>
              <circle cx="34" cy="36" r="11" fill="#ffffff" opacity="0.9"/><circle cx="34" cy="36" r="5" fill="#94a3b8"/>
              <circle cx="54" cy="48" r="9" fill="#ffffff" opacity="0.88"/><circle cx="54" cy="48" r="4" fill="#94a3b8"/>
              <circle cx="44" cy="24" r="6" fill="#ffffff" opacity="0.85"/><circle cx="44" cy="24" r="2.8" fill="#94a3b8"/>
              <path d="M20,24 A28,28 0 0 1 56,16" fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="3" stroke-linecap="round"/>
            </svg>`;
        case 'hyphae-45': // Aspergillus 45-degree acute-angle septate hyphae
          microbes = `
            <g stroke="#0d9488" stroke-width="2.6" stroke-linecap="round" fill="none">
              <path d="M20,58 L42,36 L58,20"/><path d="M42,36 L60,36"/>
              <path d="M32,46 L32,26"/><path d="M48,30 L56,50"/>
            </g>`;
          break;
        case 'mngc-owl': // Tzanck multinucleated giant cell (HSV) & Owl's eye inclusion (CMV)
          microbes = `
            <g>
              <circle cx="42" cy="42" r="18" fill="#e9d5ff" stroke="#7c3aed" stroke-width="1.6"/>
              <circle cx="36" cy="38" r="5" fill="#7c3aed"/><circle cx="48" cy="38" r="5" fill="#7c3aed"/>
              <circle cx="42" cy="48" r="5" fill="#7c3aed"/>
              <circle cx="36" cy="38" r="2" fill="#f43f5e"/><circle cx="48" cy="38" r="2" fill="#f43f5e"/>
            </g>`;
          break;
        case 'malaria-ring': // P. falciparum ring form in RBC + banana gametocyte
          microbes = `
            <g>
              <circle cx="33" cy="36" r="11" fill="#fecdd3" stroke="#fb7185" stroke-width="1.2"/>
              <circle cx="33" cy="36" r="4.5" fill="none" stroke="#4f46e5" stroke-width="1.5"/>
              <circle cx="36" cy="32.5" r="1.6" fill="#e11d48"/>
              <circle cx="54" cy="48" r="10" fill="#fecdd3" stroke="#fb7185" stroke-width="1.2"/>
              <path d="M48,50 Q54,42 60,50 Q54,48 48,50 Z" fill="#4f46e5"/>
            </g>`;
          break;
      }
      return `
        <svg class="pm-lab-svg" viewBox="0 0 84 84" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${item.label}">
          <!-- Microscope eyepiece ring -->
          <circle cx="42" cy="42" r="39" fill="#0f172a" stroke="#94a3b8" stroke-width="2.2"/>
          <circle cx="42" cy="42" r="33" fill="#f8fafc"/>
          <!-- Subtle microscope crosshair & scale ticks -->
          <line x1="12" y1="42" x2="72" y2="42" stroke="#cbd5e1" stroke-width="0.7" stroke-dasharray="2 3"/>
          <line x1="42" y1="12" x2="42" y2="72" stroke="#cbd5e1" stroke-width="0.7" stroke-dasharray="2 3"/>
          ${microbes}
          <!-- Glass lens sheen -->
          <path d="M20,24 A28,28 0 0 1 56,16" fill="none" stroke="#ffffff" stroke-opacity="0.7" stroke-width="3" stroke-linecap="round"/>
        </svg>`;
    }

    // Agar Culture Plates (Petri Dish circles)
    let agarFill = '#e2a3b8', colonies = '';
    switch (item.agar) {
      case 'mac-nlf': // MacConkey pink-mauve agar with colorless/pale NLF colonies
        agarFill = '#d88ca4';
        colonies = `
          <g fill="#fdf2f8" fill-opacity="0.78" stroke="#ffffff" stroke-opacity="0.55" stroke-width="0.8">
            <circle cx="30" cy="30" r="3.4"/><circle cx="40" cy="27" r="3.8"/><circle cx="51" cy="32" r="3.2"/>
            <circle cx="34" cy="41" r="4"/><circle cx="46" cy="44" r="3.6"/><circle cx="56" cy="46" r="3"/>
            <circle cx="28" cy="52" r="3.5"/><circle cx="42" cy="56" r="3.4"/>
          </g>`;
        break;
      case 'mac-lf': // MacConkey agar with hot-pink mucoid LF colonies (E. coli / Klebsiella)
        agarFill = '#d88ca4';
        colonies = `
          <g fill="#db2777" stroke="#fbcfe8" stroke-opacity="0.6" stroke-width="0.8">
            <circle cx="30" cy="30" r="4.2"/><circle cx="41" cy="28" r="4.6"/><circle cx="53" cy="33" r="4"/>
            <circle cx="34" cy="43" r="4.8"/><circle cx="47" cy="44" r="4.4"/><circle cx="56" cy="49" r="3.6"/>
            <circle cx="29" cy="54" r="4"/><circle cx="43" cy="57" r="4.2"/>
          </g>`;
        break;
      case 'pseudo-green': // Pyocyanin blue-green metallic sheen agar (Pseudomonas)
        agarFill = '#34d399';
        colonies = `
          <circle cx="42" cy="42" r="28" fill="#0d9488" opacity="0.45"/>
          <g fill="#99f6e4" stroke="#065f46" stroke-opacity="0.45" stroke-width="0.8">
            <circle cx="29" cy="32" r="4"/><circle cx="42" cy="29" r="4.4"/><circle cx="54" cy="35" r="3.8"/>
            <circle cx="35" cy="44" r="4.6"/><circle cx="49" cy="46" r="4.2"/><circle cx="33" cy="56" r="3.8"/>
          </g>`;
        break;
      case 'blood-beta-gold': // Red Blood Agar with clear β-hemolytic halos around golden colonies (MRSA)
        agarFill = '#b91c1c';
        colonies = `
          <g fill="#fde68a" opacity="0.45">
            <circle cx="30" cy="31" r="7.5"/><circle cx="46" cy="29" r="7.5"/><circle cx="55" cy="44" r="7"/>
            <circle cx="34" cy="47" r="8"/><circle cx="46" cy="56" r="7"/>
          </g>
          <g fill="#facc15">
            <circle cx="30" cy="31" r="3.6"/><circle cx="46" cy="29" r="3.8"/><circle cx="55" cy="44" r="3.4"/>
            <circle cx="34" cy="47" r="4"/><circle cx="46" cy="56" r="3.5"/>
          </g>`;
        break;
      case 'msa-yellow': // Mannitol Salt Agar turning bright yellow (S. aureus)
        agarFill = '#f43f5e';
        colonies = `
          <circle cx="42" cy="42" r="24" fill="#fde047" opacity="0.85"/>
          <g fill="#eab308">
            <circle cx="34" cy="34" r="3.6"/><circle cx="47" cy="33" r="3.8"/>
            <circle cx="38" cy="46" r="4"/><circle cx="50" cy="48" r="3.5"/>
          </g>`;
        break;
      case 'emb-sheen': // Dark purple EMB Agar with iridescent green metallic sheen (E. coli)
        agarFill = '#4c1d95';
        colonies = `
          <g fill="#10b981" stroke="#a7f3d0" stroke-width="0.9">
            <circle cx="30" cy="31" r="4"/><circle cx="42" cy="28" r="4.4"/><circle cx="54" cy="34" r="3.8"/>
            <circle cx="35" cy="43" r="4.6"/><circle cx="48" cy="46" r="4.2"/><circle cx="34" cy="55" r="4"/>
          </g>`;
        break;
      case 'blood-sulfur': // Red Blood Agar with yellow sulfur granules / molar-tooth colonies (Actinomyces)
        agarFill = '#991b1b';
        colonies = `
          <g fill="#fef08a" stroke="#ca8a04" stroke-width="0.9">
            <polygon points="31,28 35,30 34,35 29,34"/><polygon points="48,29 53,31 51,36 46,34"/>
            <polygon points="36,44 41,45 40,51 34,49"/><polygon points="52,48 56,50 55,55 50,54"/>
          </g>`;
        break;
      case 'sda-cream': // Sabouraud Dextrose Agar with creamy mucoid Cryptococcus colonies
        agarFill = '#fde68a';
        colonies = `
          <g fill="#fffbeb" stroke="#d97706" stroke-width="0.8">
            <circle cx="32" cy="34" r="6"/><circle cx="48" cy="32" r="5.5"/>
            <circle cx="40" cy="48" r="6.5"/><circle cx="54" cy="48" r="5"/>
          </g>`;
        break;
      case 'sda-mold': // Sabouraud Dextrose Agar with blue-green velvety Aspergillus mold
        agarFill = '#fde68a';
        colonies = `
          <g>
            <circle cx="42" cy="42" r="20" fill="#ffffff"/>
            <circle cx="42" cy="42" r="15" fill="#0d9488"/>
            <circle cx="42" cy="42" r="8" fill="#115e59"/>
          </g>`;
        break;
      case 'stool-larva': // Stool wet mount showing Strongyloides rhabditiform larva
        agarFill = '#78350f';
        colonies = `<path d="M24,48 Q36,30 48,44 T64,34" fill="none" stroke="#fde68a" stroke-width="3.2" stroke-linecap="round"/>`;
        break;
    }

    return `
      <svg class="pm-lab-svg" viewBox="0 0 84 84" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${item.label}">
        <!-- Translucent Petri dish rim -->
        <circle cx="42" cy="42" r="39" fill="none" stroke="#cbd5e1" stroke-opacity="0.65" stroke-width="2.4"/>
        <circle cx="42" cy="42" r="35" fill="${agarFill}"/>
        <!-- Subtle streak lines on agar -->
        <path d="M22,28 Q42,20 62,30 M20,42 Q42,36 64,44 M24,56 Q42,50 60,56" fill="none" stroke="#ffffff" stroke-opacity="0.16" stroke-width="1.2"/>
        ${colonies}
        <!-- Plastic dish reflection -->
        <path d="M18,26 A30,30 0 0 1 58,16" fill="none" stroke="#ffffff" stroke-opacity="0.45" stroke-width="2.6" stroke-linecap="round"/>
      </svg>`;
  }

  window.PHARMAMON_ART = {
    renderPharmamonSVG,
    renderBossSVG,
    renderEmblem,
    lineIconSVG,
    renderMeadowBackdropSVG,
    renderLabCircleSVG
  };
})();
