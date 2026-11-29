/* Pharmamon / Drug-Mon — Bauhaus Overlap Lineless SVG Engine + Ida-Style Glowing SE Emblems */
(function () {
  // 3D Isometric Pedestal Tile (Ida-style, adapts cleanly to Light & Dark themes)
  function pedestal(accent, isDark) {
    const topC = isDark ? '#232946' : '#e8ded8';
    const inC  = isDark ? '#171b31' : '#d8c8c0';
    const shC  = isDark ? '#0b0d18' : '#7a6875';
    return `
      <polygon points="90,130 144,150 90,170 36,150" fill="${topC}"/>
      <polygon points="90,136 130,150 90,164 50,150" fill="${inC}"/>
      <polyline points="36,150 90,170 144,150" fill="none" stroke="${accent}" stroke-width="1.8" stroke-opacity="0.82"/>
      <ellipse cx="90" cy="150" rx="28" ry="7" fill="${shC}" opacity="${isDark ? 0.45 : 0.22}"/>
    `;
  }

  // Ida-Style Floating Glowing Organ / SE Emblem (Pure Minimal Geometric, NO text!)
  function renderEmblem(emb, idx, interactive) {
    const meta = (window.PHARMAMON_DATA && window.PHARMAMON_DATA.SE_EMBLEMS[emb.type]) || { color: '#5eead4' };
    const c = meta.color;
    const x = emb.x, y = emb.y;
    let glyph = '';

    switch (emb.type) {
      case 'hourglass': // Ida's iconic golden hourglass
        glyph = `
          <rect x="-7" y="-10" width="14" height="2.2" rx="1" fill="#fef08a"/>
          <rect x="-7" y="7.8" width="14" height="2.2" rx="1" fill="#fef08a"/>
          <polygon points="-5.5,-7.8 5.5,-7.8 0,0" fill="#fbbf24" opacity="0.85"/>
          <polygon points="-5.5,7.8 5.5,7.8 0,0" fill="#f59e0b" opacity="0.9"/>
        `;
        break;
      case 'lightning': // Ida's iconic glowing lightning bolt
        glyph = `<polygon points="1,-11 -6,1 0,1 -2,11 6,-1 0,-1" fill="#fde047"/>`;
        break;
      case 'shield': // Ida's split-tone geometric shield
        glyph = `
          <path d="M0,-10 L8,-6 L8,2 C8,7 0,11 0,11 Z" fill="#2dd4bf" opacity="0.9"/>
          <path d="M0,-10 L-8,-6 L-8,2 C-8,7 0,11 0,11 Z" fill="#fef08a" opacity="0.92"/>
        `;
        break;
      case 'kidney': // Minimal geometric kidney bean
        glyph = `
          <path d="M-2,-9 C5,-9 8,-4 7,1 C6,6 3,9 -2,9 C-6,9 -7,5 -4,2 C-2,0 -2,-1 -4,-3 C-7,-5 -6,-9 -2,-9 Z" fill="#60a5fa"/>
          <circle cx="-4" cy="0" r="2.2" fill="#bfdbfe" opacity="0.75"/>
        `;
        break;
      case 'ear': // Minimal geometric ear + acoustic wave
        glyph = `
          <path d="M-4,-8 C3,-10 8,-5 7,2 C6,7 2,10 -2,9 C-5,8 -5,4 -2,3 C0,2 2,0 1,-3 C0,-5 -3,-5 -4,-3 Z" fill="#a78bfa"/>
          <path d="M-8,-4 Q-11,0 -8,4" fill="none" stroke="#e9d5ff" stroke-width="1.6" stroke-linecap="round"/>
        `;
        break;
      case 'eye': // Minimal geometric eye (no catchlight, flat Bauhaus)
        glyph = `
          <path d="M-10,0 Q0,-8 10,0 Q0,8 -10,0 Z" fill="#bae6fd" opacity="0.9"/>
          <circle cx="0" cy="0" r="4" fill="#0284c7"/>
          <circle cx="0" cy="0" r="1.8" fill="#0f172a"/>
        `;
        break;
      case 'heart': // Geometric heart / QT
        glyph = `
          <path d="M0,9 L-8,1 A5,5 0 0 1 0,-5 A5,5 0 0 1 8,1 Z" fill="#f43f5e"/>
          <path d="M-5,1 L-2,1 L0,-3 L2,4 L4,1 L6,1" fill="none" stroke="#ffe4e6" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
        `;
        break;
      case 'liver': // Geometric liver wedge
        glyph = `
          <path d="M-9,-3 C-9,-8 2,-9 9,-4 C9,2 4,7 -2,7 C-6,7 -9,2 -9,-3 Z" fill="#fb923c"/>
          <path d="M-1,-7 L2,6" stroke="#fed7aa" stroke-opacity="0.45" stroke-width="1.5"/>
        `;
        break;
      case 'tooth': // Geometric tooth
        glyph = `
          <path d="M-6,-7 C-6,-10 -2,-10 0,-8 C2,-10 6,-10 6,-7 C7,-2 5,4 4,9 C3,10 1,8 0,5 C-1,8 -3,10 -4,9 C-5,4 -7,-2 -6,-7 Z" fill="#fde68a"/>
          <rect x="-5" y="-2" width="10" height="3" fill="#b45309" opacity="0.45"/>
        `;
        break;
      case 'sun': // Geometric sun
        glyph = `
          <circle cx="0" cy="0" r="5.5" fill="#fb923c"/>
          <circle cx="0" cy="0" r="9.5" fill="none" stroke="#fde047" stroke-width="1.8" stroke-dasharray="2.5 3.5"/>
        `;
        break;
      case 'redskin': // Red Man / SJS glowing red-coral aura drop
        glyph = `
          <circle cx="0" cy="1" r="7.5" fill="#fb7185" opacity="0.88"/>
          <path d="M-4,-6 Q-4,-11 -1,-12 M1,-7 Q1,-12 4,-13" fill="none" stroke="#fda4af" stroke-width="1.6" stroke-linecap="round"/>
        `;
        break;
      case 'orangedrop': // Rifampicin orange drop
        glyph = `
          <path d="M0,-10 C6,-2 7,5 0,9 C-7,5 -6,-2 0,-10 Z" fill="#f97316"/>
          <path d="M0,-6 C3,-1 3,4 0,6" fill="#fed7aa" opacity="0.5"/>
        `;
        break;
      case 'vitb6': // Vit B6 capsule orb
        glyph = `
          <rect x="-5" y="-9" width="10" height="18" rx="5" fill="#fde047" transform="rotate(22)"/>
          <rect x="-5" y="0" width="10" height="9" rx="4.5" fill="#f59e0b" transform="rotate(22)"/>
        `;
        break;
      case 'tendon': // Tendon / Gout joint geometric angle
        glyph = `
          <path d="M-4,-9 L-4,4 L7,4" fill="none" stroke="#fdba74" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="-4" cy="4" r="3.5" fill="#f43f5e" opacity="0.85"/>
        `;
        break;
      case 'nomilk': // Chelation (No Milk / Ion)
        glyph = `
          <rect x="-5" y="-7" width="10" height="14" rx="2" fill="#e0f2fe" opacity="0.9"/>
          <line x1="-8" y1="-8" x2="8" y2="8" stroke="#f43f5e" stroke-width="2.2" stroke-linecap="round"/>
        `;
        break;
      case 'noalc': // Disulfiram (No Alcohol glass)
        glyph = `
          <polygon points="-6,-8 6,-8 0,1" fill="#fda4af" opacity="0.85"/>
          <line x1="0" y1="1" x2="0" y2="8" stroke="#fda4af" stroke-width="2"/>
          <line x1="-4" y1="8" x2="4" y2="8" stroke="#fda4af" stroke-width="2" stroke-linecap="round"/>
          <line x1="-8" y1="-8" x2="8" y2="8" stroke="#f43f5e" stroke-width="2.2" stroke-linecap="round"/>
        `;
        break;
      case 'gut': // GI / C.diff wave
        glyph = `<path d="M-7,-6 C2,-6 2,0 -5,0 C-10,0 -10,6 0,6 C7,6 7,2 4,2" fill="none" stroke="#4ade80" stroke-width="3.6" stroke-linecap="round"/>`;
        break;
      case 'nerve': // Peripheral neuropathy star/spark
        glyph = `
          <circle cx="0" cy="0" r="3.5" fill="#c4b5fd"/>
          <path d="M0,-9 L0,-4 M0,4 L0,9 M-9,0 L-4,0 M4,0 L9,0" stroke="#ddd6fe" stroke-width="1.8" stroke-linecap="round"/>
        `;
        break;
      case 'marrow': // Bone / Myelosuppression
        glyph = `
          <rect x="-7" y="-2.5" width="14" height="5" rx="2" fill="#fbcfe8" transform="rotate(-30)"/>
          <circle cx="-6" cy="3.5" r="3" fill="#f9a8d4"/><circle cx="6" cy="-3.5" r="3" fill="#f9a8d4"/>
        `;
        break;
      case 'muscle': // Muscle / NMJ
        glyph = `
          <ellipse cx="0" cy="0" rx="8.5" ry="4.5" fill="#c084fc" transform="rotate(-20)"/>
          <line x1="-5" y1="2" x2="5" y2="-2" stroke="#f3e8ff" stroke-width="1.5" stroke-dasharray="2 2"/>
        `;
        break;
      case 'blood': // G6PD / K+ drop
        glyph = `<path d="M0,-10 C6,-2 7,5 0,9 C-7,5 -6,-2 0,-10 Z" fill="#f87171"/>`;
        break;
      default: // allergy / sparkle star
        glyph = `<path d="M0,-10 L2.6,-2.6 L10,0 L2.6,2.6 L0,10 L-2.6,2.6 L-10,0 L-2.6,-2.6 Z" fill="${c}"/>`;
    }

    const cls = interactive ? 'pm-emblem pm-emblem-btn' : 'pm-emblem';
    return `
      <g class="${cls}" data-emblem-idx="${idx}" transform="translate(${x},${y})">
        <circle cx="0" cy="0" r="18" fill="${c}" opacity="0.22" class="pm-emblem-halo"/>
        <circle cx="0" cy="0" r="12.5" fill="${c}" opacity="0.12"/>
        ${glyph}
      </g>
    `;
  }

  // ==================== 23 ANTIBIOTICS BAUHAUS OVERLAP BODIES ====================
  // Pure circles, semicircles, triangles, pills + translucent overlap, ZERO outlines, ZERO eye catchlights!
  function drugBody(id) {
    switch (id) {
      case 'pen-gv': // Eevee — warm fawn, fluffy cream collar, big flat triangle ears
        return `
          <ellipse cx="116" cy="116" rx="18" ry="10" fill="#d99b66" opacity="0.88" transform="rotate(-28 116 116)"/>
          <circle cx="128" cy="106" r="8" fill="#fef3c7" opacity="0.88"/>
          <polygon points="88,78 62,132 114,132" fill="#d99b66" opacity="0.92"/>
          <circle cx="88" cy="96" r="19" fill="#fef3c7" opacity="0.85"/>
          <polygon points="74,60 54,28 80,50" fill="#d99b66" opacity="0.92"/>
          <polygon points="102,60 122,28 96,50" fill="#b87846" opacity="0.9"/>
          <circle cx="88" cy="64" r="20" fill="#e6ae7a" opacity="0.94"/>
          <rect x="74" y="130" width="8" height="16" rx="4" fill="#b87846"/>
          <rect x="94" y="130" width="8" height="16" rx="4" fill="#d99b66"/>
          <circle cx="81" cy="64" r="2.8" fill="#2b1e16"/>
        `;

      case 'cloxa': // Flareon — flame-coral mane, big triangular fire tail
        return `
          <path d="M104,116 C128,118 142,96 130,78 C118,86 116,102 104,106 Z" fill="#fde047" opacity="0.82"/>
          <polygon points="88,78 60,132 116,132" fill="#f97316" opacity="0.92"/>
          <circle cx="88" cy="94" r="21" fill="#fef08a" opacity="0.82"/>
          <polygon points="74,58 54,28 80,50" fill="#fb923c"/>
          <polygon points="102,58 122,28 96,50" fill="#ea580c"/>
          <circle cx="88" cy="64" r="19" fill="#fb923c" opacity="0.94"/>
          <polygon points="88,36 82,48 94,48" fill="#fef08a" opacity="0.9"/>
          <rect x="74" y="130" width="8" height="16" rx="4" fill="#c2410c"/>
          <rect x="94" y="130" width="8" height="16" rx="4" fill="#f97316"/>
          <circle cx="81" cy="64" r="2.8" fill="#231815"/>
        `;

      case 'amoxi': // Vaporeon + tiny BLI partner orb!
        return `
          <path d="M102,122 Q132,124 134,94" fill="none" stroke="#0284c7" stroke-width="11" stroke-linecap="round" opacity="0.85"/>
          <polygon points="134,94 126,78 144,82" fill="#7dd3fc" opacity="0.85"/>
          <polygon points="86,76 60,132 112,132" fill="#38bdf8" opacity="0.9"/>
          <circle cx="86" cy="94" r="19" fill="#e0f2fe" opacity="0.82"/>
          <polygon points="72,62 50,48 74,54" fill="#fde047" opacity="0.85"/>
          <polygon points="100,62 122,48 98,54" fill="#fde047" opacity="0.85"/>
          <circle cx="86" cy="64" r="19" fill="#7dd3fc" opacity="0.92"/>
          <rect x="72" y="130" width="8" height="16" rx="4" fill="#0284c7"/>
          <rect x="92" y="130" width="8" height="16" rx="4" fill="#38bdf8"/>
          <circle cx="79" cy="64" r="2.8" fill="#0c2a3a"/>
          <!-- Tiny Partner BLI Orb -->
          <circle cx="48" cy="122" r="11" fill="#5eead4" opacity="0.82"/>
          <circle cx="48" cy="122" r="5" fill="#fef9c3" opacity="0.9"/>
        `;

      case 'ceph1': // Charmander (Bauhaus Overlap — user's #3 favorite!)
        return `
          <path d="M96,120 A32,32 0 0 0 132,90" fill="none" stroke="#ea580c" stroke-width="10" stroke-linecap="round"/>
          <path d="M134,54 C146,70 144,86 134,90 C124,86 122,70 134,54 Z" fill="#f97316" opacity="0.72"/>
          <circle cx="134" cy="79" r="7" fill="#fef08a" opacity="0.92"/>
          <polygon points="84,64 58,132 110,132" fill="#f97316" opacity="0.9"/>
          <circle cx="84" cy="112" r="18" fill="#fef08a" opacity="0.78"/>
          <circle cx="84" cy="56" r="21" fill="#fb923c" opacity="0.92"/>
          <rect x="70" y="130" width="9" height="16" rx="4.5" fill="#c2410c"/>
          <rect x="89" y="130" width="9" height="16" rx="4.5" fill="#fb923c"/>
          <circle cx="76" cy="54" r="3" fill="#0f2933"/>
        `;

      case 'ceph2': // Charmeleon — deeper coral-red, single swept head horn
        return `
          <path d="M98,120 A32,32 0 0 0 134,88" fill="none" stroke="#dc2626" stroke-width="10" stroke-linecap="round"/>
          <path d="M136,52 C148,68 146,84 136,88 C126,84 124,68 136,52 Z" fill="#f97316" opacity="0.78"/>
          <circle cx="136" cy="77" r="7" fill="#fef08a"/>
          <polygon points="86,60 58,132 114,132" fill="#ef4444" opacity="0.9"/>
          <circle cx="86" cy="112" r="18" fill="#fde68a" opacity="0.78"/>
          <polygon points="88,42 108,26 96,52" fill="#dc2626" opacity="0.9"/>
          <circle cx="84" cy="52" r="20" fill="#f87171" opacity="0.92"/>
          <rect x="72" y="130" width="9" height="16" rx="4.5" fill="#b91c1c"/>
          <rect x="91" y="130" width="9" height="16" rx="4.5" fill="#ef4444"/>
          <circle cx="76" cy="50" r="2.8" fill="#1e1b2e"/>
        `;

      case 'ceph3': // Charizard (Bauhaus Overlap — user's #3 favorite!)
        return `
          <polygon points="90,88 18,46 28,108" fill="#2dd4bf" opacity="0.64"/>
          <polygon points="90,88 162,46 152,108" fill="#0d9488" opacity="0.7"/>
          <path d="M102,124 Q134,130 146,108" fill="none" stroke="#ea580c" stroke-width="9" stroke-linecap="round"/>
          <path d="M148,84 C156,96 156,108 148,112 C140,108 140,96 148,84 Z" fill="#f97316" opacity="0.75"/>
          <circle cx="148" cy="103" r="5" fill="#fef08a"/>
          <polygon points="90,54 60,134 120,134" fill="#f97316" opacity="0.92"/>
          <circle cx="90" cy="114" r="20" fill="#fef08a" opacity="0.78"/>
          <polygon points="88,42 104,24 96,46" fill="#fb923c" opacity="0.88"/>
          <polygon points="94,46 112,32 100,52" fill="#ea580c" opacity="0.88"/>
          <rect x="64" y="40" width="32" height="16" rx="8" fill="#fb923c"/>
          <rect x="74" y="132" width="10" height="15" rx="5" fill="#c2410c"/>
          <rect x="96" y="132" width="10" height="15" rx="5" fill="#fb923c"/>
          <circle cx="77" cy="47" r="2.5" fill="#0f2933"/>
        `;

      case 'ceph45': // Mega Charizard X — indigo-charcoal + luminous cyan flame wings
        return `
          <polygon points="90,88 16,42 26,108" fill="#38bdf8" opacity="0.65"/>
          <polygon points="90,88 164,42 154,108" fill="#0284c7" opacity="0.72"/>
          <path d="M102,124 Q134,130 146,108" fill="none" stroke="#312e81" stroke-width="9" stroke-linecap="round"/>
          <path d="M148,82 C156,96 156,108 148,112 C140,108 140,96 148,82 Z" fill="#38bdf8" opacity="0.82"/>
          <circle cx="148" cy="103" r="5" fill="#e0f2fe"/>
          <polygon points="90,54 60,134 120,134" fill="#312e81" opacity="0.92"/>
          <circle cx="90" cy="114" r="20" fill="#7dd3fc" opacity="0.72"/>
          <polygon points="88,42 106,22 96,46" fill="#6366f1"/>
          <polygon points="94,46 114,30 100,52" fill="#38bdf8"/>
          <rect x="64" y="40" width="32" height="16" rx="8" fill="#4338ca"/>
          <rect x="74" y="132" width="10" height="15" rx="5" fill="#1e1b4b"/>
          <rect x="96" y="132" width="10" height="15" rx="5" fill="#4338ca"/>
          <circle cx="77" cy="47" r="2.5" fill="#38bdf8"/>
        `;

      case 'mero-imi': // Lucario — sleek indigo/cyan aura warrior with jackal ears + golden chest
        return `
          <circle cx="90" cy="90" r="46" fill="#38bdf8" opacity="0.14"/>
          <polygon points="78,48 70,20 86,44" fill="#2563eb"/>
          <polygon points="102,48 110,20 94,44" fill="#1d4ed8"/>
          <polygon points="90,58 64,132 116,132" fill="#2563eb" opacity="0.92"/>
          <polygon points="90,74 74,116 106,116" fill="#fef08a" opacity="0.85"/>
          <circle cx="90" cy="52" r="17" fill="#3b82f6"/>
          <rect x="75" y="47" width="30" height="8" rx="4" fill="#1e293b" opacity="0.85"/>
          <rect x="76" y="130" width="9" height="17" rx="4.5" fill="#1e293b"/>
          <rect x="95" y="130" width="9" height="17" rx="4.5" fill="#2563eb"/>
          <circle cx="83" cy="51" r="2.2" fill="#f43f5e"/>
          <circle cx="97" cy="51" r="2.2" fill="#f43f5e"/>
        `;

      case 'erta': // Snorlax — huge cozy round teal circle + cream belly circle + tiny ears
        return `
          <polygon points="62,62 54,44 74,56" fill="#334155"/>
          <polygon points="118,62 126,44 106,56" fill="#334155"/>
          <circle cx="90" cy="100" r="44" fill="#3b6e78" opacity="0.92"/>
          <circle cx="90" cy="108" r="31" fill="#fef3c7" opacity="0.88"/>
          <circle cx="90" cy="64" r="22" fill="#3b6e78"/>
          <circle cx="90" cy="67" r="15" fill="#fef3c7" opacity="0.9"/>
          <ellipse cx="64" cy="138" rx="13" ry="9" fill="#fef3c7" opacity="0.9"/>
          <ellipse cx="116" cy="138" rx="13" ry="9" fill="#fef3c7" opacity="0.9"/>
          <line x1="80" y1="65" x2="86" y2="65" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="94" y1="65" x2="100" y2="65" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>
        `;

      case 'vanco': // Machamp — 4 geometric arms + champion belt + head crests
        return `
          <rect x="34" y="72" width="38" height="11" rx="5.5" fill="#94a3b8" transform="rotate(-24 53 77)"/>
          <rect x="108" y="72" width="38" height="11" rx="5.5" fill="#64748b" transform="rotate(24 127 77)"/>
          <rect x="38" y="96" width="34" height="11" rx="5.5" fill="#94a3b8" transform="rotate(14 55 101)"/>
          <rect x="108" y="96" width="34" height="11" rx="5.5" fill="#64748b" transform="rotate(-14 125 101)"/>
          <polygon points="90,56 60,132 120,132" fill="#94a3b8" opacity="0.92"/>
          <rect x="66" y="106" width="48" height="9" rx="4" fill="#fbbf24" opacity="0.9"/>
          <polygon points="82,42 86,26 90,42" fill="#fde047"/>
          <polygon points="90,42 94,26 98,42" fill="#fbbf24"/>
          <circle cx="90" cy="54" r="17" fill="#cbd5e1"/>
          <rect x="74" y="130" width="11" height="17" rx="5" fill="#64748b"/>
          <rect x="95" y="130" width="11" height="17" rx="5" fill="#94a3b8"/>
          <circle cx="84" cy="53" r="2.4" fill="#e11d48"/>
          <circle cx="96" cy="53" r="2.4" fill="#e11d48"/>
        `;

      case 'ag': // Electabuzz — electric yellow + bold black stripes + twin antennae
        return `
          <line x1="82" y1="42" x2="74" y2="26" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
          <circle cx="74" cy="26" r="4" fill="#facc15"/>
          <line x1="98" y1="42" x2="106" y2="26" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
          <circle cx="106" cy="26" r="4" fill="#facc15"/>
          <circle cx="90" cy="100" r="32" fill="#facc15" opacity="0.92"/>
          <polygon points="66,92 114,92 108,100 72,100" fill="#1e293b" opacity="0.82"/>
          <polygon points="72,110 108,110 102,117 78,117" fill="#1e293b" opacity="0.82"/>
          <circle cx="90" cy="58" r="20" fill="#fde047"/>
          <rect x="72" y="128" width="10" height="18" rx="5" fill="#eab308"/>
          <rect x="98" y="128" width="10" height="18" rx="5" fill="#facc15"/>
          <circle cx="83" cy="56" r="2.5" fill="#1e293b"/>
          <circle cx="97" cy="56" r="2.5" fill="#1e293b"/>
        `;

      case 'tetra': // Vulpix — warm rust fox + 3 curled pastel-orange tail fans
        return `
          <circle cx="122" cy="86" r="14" fill="#fb923c" opacity="0.72"/>
          <circle cx="132" cy="102" r="13" fill="#f97316" opacity="0.78"/>
          <circle cx="116" cy="112" r="14" fill="#fdba74" opacity="0.75"/>
          <polygon points="82,76 58,132 106,132" fill="#ea580c" opacity="0.9"/>
          <polygon points="68,58 54,34 76,50" fill="#ea580c"/>
          <polygon points="94,58 108,34 86,50" fill="#c2410c"/>
          <circle cx="81" cy="64" r="20" fill="#f97316" opacity="0.94"/>
          <circle cx="81" cy="44" r="9" fill="#fdba74" opacity="0.9"/>
          <rect x="68" y="130" width="8" height="16" rx="4" fill="#9a3412"/>
          <rect x="88" y="130" width="8" height="16" rx="4" fill="#ea580c"/>
          <circle cx="74" cy="64" r="2.8" fill="#1e1b2e"/>
        `;

      case 'macro': // Jigglypuff — pure pink circle + curl + cat ears
        return `
          <polygon points="64,66 56,42 78,56" fill="#f472b6"/>
          <polygon points="116,66 124,42 102,56" fill="#ec4899"/>
          <circle cx="90" cy="96" r="38" fill="#f9a8d4" opacity="0.92"/>
          <circle cx="90" cy="64" r="12" fill="#fbcfe8" opacity="0.9"/>
          <ellipse cx="74" cy="136" rx="11" ry="6" fill="#f472b6"/>
          <ellipse cx="106" cy="136" rx="11" ry="6" fill="#ec4899"/>
          <circle cx="78" cy="92" r="5" fill="#14b8a6"/>
          <circle cx="102" cy="92" r="5" fill="#14b8a6"/>
        `;

      case 'clinda': // Gengar — purple shadow sphere + spiky crown + wide mischievous crescent grin
        return `
          <polygon points="60,68 48,36 76,56" fill="#7c3aed"/>
          <polygon points="120,68 132,36 104,56" fill="#6d28d9"/>
          <polygon points="78,56 90,38 102,56" fill="#8b5cf6"/>
          <circle cx="90" cy="94" r="38" fill="#7c3aed" opacity="0.9"/>
          <circle cx="90" cy="98" r="28" fill="#5b21b6" opacity="0.35"/>
          <polygon points="70,84 84,90 72,92" fill="#f43f5e"/>
          <polygon points="110,84 96,90 108,92" fill="#f43f5e"/>
          <path d="M68,104 Q90,118 112,104 Q90,111 68,104 Z" fill="#f8fafc" opacity="0.9"/>
          <rect x="68" y="128" width="12" height="16" rx="6" fill="#5b21b6"/>
          <rect x="100" y="128" width="12" height="16" rx="6" fill="#6d28d9"/>
        `;

      case 'linezolid': // Psyduck — yellow duck silhouette + cream bill + 3 head hairs
        return `
          <line x1="90" y1="42" x2="84" y2="30" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="90" y1="42" x2="90" y2="28" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="90" y1="42" x2="96" y2="30" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>
          <ellipse cx="90" cy="108" rx="30" ry="28" fill="#facc15" opacity="0.92"/>
          <circle cx="90" cy="62" r="22" fill="#fde047" opacity="0.94"/>
          <ellipse cx="82" cy="70" rx="14" ry="8" fill="#fef3c7" opacity="0.94"/>
          <ellipse cx="74" cy="138" rx="11" ry="5.5" fill="#f59e0b"/>
          <ellipse cx="106" cy="138" rx="11" ry="5.5" fill="#f59e0b"/>
          <circle cx="78" cy="58" r="2.6" fill="#1e293b"/>
          <circle cx="96" cy="58" r="2.6" fill="#1e293b"/>
        `;

      case 'fq': // Greninja — sleek deep-blue ninja triangle + pink scarf wrap + head fins
        return `
          <polygon points="74,56 44,44 74,44" fill="#3b82f6" opacity="0.88"/>
          <polygon points="106,56 136,44 106,44" fill="#1d4ed8" opacity="0.88"/>
          <polygon points="90,62 60,132 120,132" fill="#1d4ed8" opacity="0.92"/>
          <polygon points="62,74 126,68 122,84 64,86" fill="#f472b6" opacity="0.88"/>
          <polygon points="116,74 146,82 120,86" fill="#ec4899" opacity="0.82"/>
          <circle cx="90" cy="54" r="17" fill="#2563eb"/>
          <rect x="74" y="130" width="9" height="17" rx="4.5" fill="#1e3a8a"/>
          <rect x="97" y="130" width="9" height="17" rx="4.5" fill="#2563eb"/>
          <polygon points="78,52 86,54 78,56" fill="#fef08a"/>
          <polygon points="102,52 94,54 102,56" fill="#fef08a"/>
        `;

      case 'metro': // Bulbasaur (Bauhaus Overlap — user's #3 favorite!)
        return `
          <path d="M106,38 C82,58 82,96 106,104 C130,96 130,58 106,38 Z" fill="#34a853" opacity="0.85"/>
          <path d="M114,46 C96,64 96,94 114,102 C132,94 132,64 114,46 Z" fill="#6ee7b7" opacity="0.45"/>
          <path d="M48,126 A44,42 0 0 1 136,126 Z" fill="#7fd8be" opacity="0.92"/>
          <circle cx="68" cy="102" r="24" fill="#a7f3d0" opacity="0.72"/>
          <polygon points="52,82 48,66 64,78" fill="#7fd8be"/>
          <polygon points="74,80 84,66 86,84" fill="#49a892" opacity="0.85"/>
          <rect x="56" y="126" width="12" height="18" rx="6" fill="#49a892"/>
          <rect x="112" y="126" width="12" height="18" rx="6" fill="#2c7a72"/>
          <circle cx="104" cy="102" r="6" fill="#1e6058" opacity="0.65"/>
          <circle cx="60" cy="100" r="3.8" fill="#d93850"/>
        `;

      case 'tmpsmx': // Pikachu & Raichu Duo — two overlapping geometric electric silhouettes
        return `
          <!-- Raichu partner behind-right -->
          <polygon points="106,62 128,44 116,72" fill="#f97316" opacity="0.82"/>
          <polygon points="110,74 88,132 132,132" fill="#fb923c" opacity="0.82"/>
          <circle cx="110" cy="68" r="17" fill="#fb923c" opacity="0.85"/>
          <!-- Pikachu front-left -->
          <polygon points="62,62 50,28 72,56" fill="#facc15"/>
          <polygon points="54,40 50,28 60,38" fill="#1e293b"/>
          <polygon points="84,62 96,28 76,56" fill="#eab308"/>
          <polygon points="92,40 96,28 86,38" fill="#1e293b"/>
          <polygon points="74,74 52,132 96,132" fill="#fde047" opacity="0.94"/>
          <circle cx="74" cy="68" r="19" fill="#fde047"/>
          <circle cx="63" cy="72" r="4.2" fill="#f43f5e" opacity="0.85"/>
          <circle cx="85" cy="72" r="4.2" fill="#f43f5e" opacity="0.85"/>
          <circle cx="68" cy="65" r="2.4" fill="#1e293b"/>
          <circle cx="80" cy="65" r="2.4" fill="#1e293b"/>
        `;

      case 'colistin': // Mewtwo — tall psychic lilac-lavender silhouette + sweeping purple tail
        return `
          <path d="M98,122 Q138,128 134,82" fill="none" stroke="#a855f7" stroke-width="11" stroke-linecap="round" opacity="0.78"/>
          <polygon points="82,42 76,26 88,40" fill="#d8b4fe"/>
          <polygon points="98,42 104,26 92,40" fill="#c084fc"/>
          <polygon points="90,56 64,132 116,132" fill="#e9d5ff" opacity="0.9"/>
          <ellipse cx="90" cy="112" rx="18" ry="22" fill="#a855f7" opacity="0.75"/>
          <circle cx="90" cy="52" r="17" fill="#e9d5ff"/>
          <rect x="74" y="130" width="9" height="17" rx="4.5" fill="#c084fc"/>
          <rect x="97" y="130" width="9" height="17" rx="4.5" fill="#d8b4fe"/>
          <polygon points="80,50 87,52 80,54" fill="#7e22ce"/>
          <polygon points="100,50 93,52 100,54" fill="#7e22ce"/>
        `;

      case 'tb-inh':
      case 'tb-rif':
      case 'tb-pza':
      case 'tb-emb': { // Squirtle Squad 4 — distinct visor/shell accent per I/R/Z/E!
        const visorMap = {
          'tb-inh': '#fde047', // I = Vit B6 gold visor
          'tb-rif': '#f97316', // R = Orange secretions visor
          'tb-pza': '#fb7185', // Z = Gout/Liver coral visor
          'tb-emb': '#2dd4bf'  // E = Eye cyan-green visor
        };
        const vc = visorMap[id] || '#1e293b';
        return `
          <!-- Curled water tail -->
          <circle cx="122" cy="114" r="14" fill="#7dd3fc" opacity="0.82"/>
          <!-- Shell back -->
          <ellipse cx="96" cy="104" rx="26" ry="30" fill="#b45309" opacity="0.85"/>
          <!-- Body & Cream Belly -->
          <ellipse cx="86" cy="106" rx="24" ry="28" fill="#38bdf8" opacity="0.92"/>
          <ellipse cx="80" cy="108" rx="15" ry="20" fill="#fef3c7" opacity="0.88"/>
          <!-- Head -->
          <circle cx="84" cy="58" r="21" fill="#7dd3fc"/>
          <!-- Iconic Squirtle Squad Geometric Sunglasses! -->
          <polygon points="62,54 84,54 78,63 65,61" fill="#0f172a"/>
          <polygon points="86,54 105,54 102,61 88,63" fill="#0f172a"/>
          <polygon points="64,55 82,55 77,61 66,60" fill="${vc}" opacity="0.85"/>
          <polygon points="88,55 103,55 100,60 89,61" fill="${vc}" opacity="0.85"/>
          <!-- Legs -->
          <rect x="70" y="130" width="10" height="16" rx="5" fill="#0284c7"/>
          <rect x="92" y="130" width="10" height="16" rx="5" fill="#38bdf8"/>
        `;
      }

      default:
        return `<circle cx="90" cy="90" r="34" fill="#5eead4" opacity="0.85"/>`;
    }
  }

  // ==================== 5 DISNEY VILLAIN BOSSES (Bauhaus Overlap) ====================
  function bossBody(id) {
    switch (id) {
      case 'maleficent': // Twin curved horns + dark purple/emerald cloak + green flame aura
        return `
          <circle cx="90" cy="84" r="54" fill="#4ade80" opacity="0.16"/>
          <polygon points="90,56 46,136 134,136" fill="#1e1b4b" opacity="0.94"/>
          <polygon points="90,66 64,136 116,136" fill="#6d28d9" opacity="0.65"/>
          <!-- Iconic Maleficent Horns -->
          <path d="M84,54 C64,46 56,22 72,18 C68,32 76,42 88,46 Z" fill="#0f172a"/>
          <path d="M96,54 C116,46 124,22 108,18 C112,32 104,42 92,46 Z" fill="#0f172a"/>
          <circle cx="90" cy="54" r="14" fill="#a7f3d0" opacity="0.9"/>
          <circle cx="85" cy="54" r="2.2" fill="#0f172a"/>
          <circle cx="95" cy="54" r="2.2" fill="#0f172a"/>
        `;
      case 'ursula': // Octopus geometric tentacles + white hair crest + golden shell necklace
        return `
          <circle cx="90" cy="92" r="50" fill="#c084fc" opacity="0.16"/>
          <!-- Tentacles -->
          <path d="M62,118 Q42,132 34,116" fill="none" stroke="#1e1b4b" stroke-width="10" stroke-linecap="round"/>
          <path d="M118,118 Q138,132 146,116" fill="none" stroke="#1e1b4b" stroke-width="10" stroke-linecap="round"/>
          <path d="M72,126 Q56,144 46,136" fill="none" stroke="#581c87" stroke-width="9" stroke-linecap="round"/>
          <path d="M108,126 Q124,144 134,136" fill="none" stroke="#581c87" stroke-width="9" stroke-linecap="round"/>
          <polygon points="90,64 56,134 124,134" fill="#1e1b4b" opacity="0.92"/>
          <!-- White hair flame + lavender face -->
          <polygon points="90,22 70,52 110,52" fill="#f8fafc" opacity="0.92"/>
          <circle cx="90" cy="58" r="16" fill="#d8b4fe"/>
          <!-- Golden nautilus shell -->
          <circle cx="90" cy="84" r="6" fill="#fde047"/>
          <circle cx="85" cy="57" r="2.2" fill="#1e1b4b"/>
          <circle cx="95" cy="57" r="2.2" fill="#1e1b4b"/>
        `;
      case 'evilqueen': // Regal crimson-black cloak + high white collar + golden crown
        return `
          <circle cx="90" cy="86" r="50" fill="#f43f5e" opacity="0.14"/>
          <polygon points="90,60 54,136 126,136" fill="#1e1b4b" opacity="0.92"/>
          <polygon points="90,72 72,136 108,136" fill="#be123c" opacity="0.78"/>
          <polygon points="90,62 60,42 74,72" fill="#f8fafc" opacity="0.88"/>
          <polygon points="90,62 120,42 106,72" fill="#f8fafc" opacity="0.88"/>
          <polygon points="74,40 80,24 90,34 100,24 106,40" fill="#fbbf24"/>
          <circle cx="90" cy="52" r="14" fill="#fef3c7"/>
          <circle cx="85" cy="52" r="2" fill="#1e1b4b"/>
          <circle cx="95" cy="52" r="2" fill="#1e1b4b"/>
        `;
      case 'hades': // Tall blue-flame hair + slate-indigo toga
        return `
          <circle cx="90" cy="80" r="54" fill="#38bdf8" opacity="0.18"/>
          <path d="M90,14 C112,34 110,56 90,64 C70,56 68,34 90,14 Z" fill="#38bdf8" opacity="0.85"/>
          <path d="M90,24 C104,38 102,52 90,58 C78,52 76,38 90,24 Z" fill="#e0f2fe" opacity="0.65"/>
          <polygon points="90,62 56,136 124,136" fill="#334155" opacity="0.94"/>
          <polygon points="90,68 74,136 106,136" fill="#0f172a" opacity="0.65"/>
          <circle cx="90" cy="58" r="15" fill="#94a3b8"/>
          <circle cx="85" cy="58" r="2.3" fill="#fde047"/>
          <circle cx="95" cy="58" r="2.3" fill="#fde047"/>
        `;
      case 'facilier': // Tall top hat with crimson ribbon + voodoo shadow silhouette
        return `
          <circle cx="90" cy="86" r="50" fill="#f43f5e" opacity="0.15"/>
          <polygon points="90,64 60,136 120,136" fill="#1e1b4b" opacity="0.94"/>
          <polygon points="90,74 78,136 102,136" fill="#9f1239" opacity="0.85"/>
          <!-- Iconic Top Hat -->
          <rect x="74" y="18" width="32" height="28" rx="3" fill="#0f172a"/>
          <rect x="74" y="38" width="32" height="6" fill="#e11d48"/>
          <rect x="64" y="43" width="52" height="5" rx="2.5" fill="#0f172a"/>
          <circle cx="90" cy="58" r="14" fill="#4c1d95" opacity="0.85"/>
          <circle cx="85" cy="57" r="2.3" fill="#fde047"/>
          <circle cx="95" cy="57" r="2.3" fill="#fde047"/>
        `;
      default:
        return `<circle cx="90" cy="90" r="34" fill="#a855f7"/>`;
    }
  }

  function renderPharmamonSVG(drug, opts) {
    const o = opts || {};
    const isDark = o.isDark != null ? o.isDark : (document.documentElement.dataset.theme === 'dark');
    const showEmblems = o.showEmblems !== false;
    const interactive = !!o.interactive;
    const showHalo = o.showHalo !== false;

    const emblemsHtml = showEmblems && drug.emblems
      ? drug.emblems.map((e, i) => renderEmblem(e, i, interactive)).join('')
      : '';

    return `
      <svg class="pm-svg" viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${drug.name}">
        ${showHalo ? `<circle cx="90" cy="88" r="56" fill="none" stroke="${drug.accent}" stroke-opacity="${isDark ? 0.16 : 0.22}" stroke-width="0.9"/>
        <circle cx="90" cy="88" r="64" fill="none" stroke="${drug.accent}" stroke-opacity="${isDark ? 0.12 : 0.16}" stroke-width="0.8" stroke-dasharray="2.5 5"/>` : ''}
        ${pedestal(drug.accent, isDark)}
        <g class="pm-char">${drugBody(drug.id)}</g>
        ${emblemsHtml}
      </svg>
    `;
  }

  function renderBossSVG(boss, opts) {
    const o = opts || {};
    const isDark = o.isDark != null ? o.isDark : (document.documentElement.dataset.theme === 'dark');
    return `
      <svg class="pm-svg" viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${boss.name}">
        <circle cx="90" cy="86" r="58" fill="none" stroke="${boss.accent}" stroke-opacity="0.24" stroke-width="1" stroke-dasharray="4 4"/>
        ${pedestal(boss.accent, isDark)}
        <g class="pm-char">${bossBody(boss.id)}</g>
      </svg>
    `;
  }

  window.PHARMAMON_ART = {
    renderPharmamonSVG,
    renderBossSVG,
    renderEmblem
  };
})();
