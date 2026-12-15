/* Raydie Art — TEN / Monument Valley Luminous Style + Scout Cut-Plane Insets + Detailed Neuro & Bone Anatomy */
(function () {
  'use strict';

  /* Shared TEN-style SVG <defs> */
  function tenDefs(pfx) {
    return `<defs>
      <filter id="${pfx}Glow" x="-35%" y="-35%" width="170%" height="170%">
        <feGaussianBlur stdDeviation="2.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="${pfx}Aura" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="15" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <linearGradient id="${pfx}HatL" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#99f6e4"/><stop offset="100%" stop-color="#2dd4bf"/></linearGradient>
      <linearGradient id="${pfx}HatR" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2dd4bf"/><stop offset="100%" stop-color="#0d9488"/></linearGradient>
      <linearGradient id="${pfx}WhiteMint" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0%" stop-color="#f8fafc" stop-opacity="0.96"/><stop offset="62%" stop-color="#e0f2fe" stop-opacity="0.9"/><stop offset="100%" stop-color="#ccfbf1" stop-opacity="0.88"/>
      </linearGradient>
      <linearGradient id="${pfx}MintDeep" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ccfbf1" stop-opacity="0.92"/><stop offset="100%" stop-color="#5eead4" stop-opacity="0.82"/></linearGradient>
      <linearGradient id="${pfx}Rose" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0%" stop-color="#ffe4e6" stop-opacity="0.96"/><stop offset="55%" stop-color="#fda4af" stop-opacity="0.9"/><stop offset="100%" stop-color="#fb7185" stop-opacity="0.88"/></linearGradient>
      <linearGradient id="${pfx}Sky" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.95"/><stop offset="55%" stop-color="#7dd3fc" stop-opacity="0.88"/><stop offset="100%" stop-color="#38bdf8" stop-opacity="0.84"/></linearGradient>
      <linearGradient id="${pfx}Amber" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0%" stop-color="#fef3c7" stop-opacity="0.95"/><stop offset="55%" stop-color="#fcd34d" stop-opacity="0.88"/><stop offset="100%" stop-color="#f59e0b" stop-opacity="0.85"/></linearGradient>
      <linearGradient id="${pfx}Violet" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0%" stop-color="#ede9fe" stop-opacity="0.95"/><stop offset="55%" stop-color="#c4b5fd" stop-opacity="0.88"/><stop offset="100%" stop-color="#a78bfa" stop-opacity="0.85"/></linearGradient>
      <linearGradient id="${pfx}Emerald" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0%" stop-color="#d1fae5" stop-opacity="0.95"/><stop offset="55%" stop-color="#6ee7b7" stop-opacity="0.88"/><stop offset="100%" stop-color="#10b981" stop-opacity="0.85"/></linearGradient>
      <linearGradient id="${pfx}Diamond" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0f293a" stop-opacity="0.62"/><stop offset="100%" stop-color="#0a1628" stop-opacity="0.78"/></linearGradient>
    </defs>`;
  }

  function tenBackdrop(pfx, accentColor, hatY) {
    const hy = hatY == null ? 14 : hatY;
    return `
      <g aria-hidden="true">
        <path class="rd-star" d="M44,58 l2,5 5,2 -5,2 -2,5 -2,-5 -5,-2 5,-2 Z" fill="#fde047"/>
        <path class="rd-star" d="M352,72 l1.8,4.6 4.6,1.8 -4.6,1.8 -1.8,4.6 -1.8,-4.6 -4.6,-1.8 4.6,-1.8 Z" fill="#5eead4" style="animation-delay:1.1s"/>
        <path class="rd-star" d="M38,280 l1.6,3.8 3.8,1.6 -3.8,1.6 -1.6,3.8 -1.6,-3.8 -3.8,-1.6 3.8,-1.6 Z" fill="#f472b6" style="animation-delay:1.9s"/>
        <path class="rd-star" d="M360,305 l1.6,3.8 3.8,1.6 -3.8,1.6 -1.6,3.8 -1.6,-3.8 -3.8,-1.6 3.8,-1.6 Z" fill="#a78bfa" style="animation-delay:0.7s"/>
      </g>
      <ellipse cx="200" cy="220" rx="108" ry="150" fill="${accentColor || '#5eead4'}" opacity="0.12" filter="url(#${pfx}Aura)"/>
      <polygon points="200,74 88,224 200,392 312,224" fill="url(#${pfx}Diamond)" stroke="${accentColor || '#5eead4'}" stroke-width="1.3" stroke-opacity="0.4"/>
      <g transform="translate(0,4)">
        <ellipse cx="200" cy="434" rx="82" ry="9" fill="#020617" opacity="0.55"/>
        <polygon points="200,398 266,420 200,442 134,420" fill="${accentColor || '#5eead4'}" opacity="0.9"/>
        <polygon points="200,404 252,420 200,436 148,420" fill="#17254a"/>
        <polygon points="134,420 200,442 200,448 134,426" fill="#2dd4bf" opacity="0.82"/>
        <polygon points="266,420 200,442 200,448 266,426" fill="#0f766e" opacity="0.82"/>
      </g>
      <g filter="url(#${pfx}Glow)">
        <polygon points="200,${hy} 172,${hy + 50} 200,${hy + 50}" fill="url(#${pfx}HatL)"/>
        <polygon points="200,${hy} 228,${hy + 50} 200,${hy + 50}" fill="url(#${pfx}HatR)"/>
        <ellipse cx="200" cy="${hy + 50}" rx="28" ry="3.8" fill="#99f6e4" opacity="0.45"/>
      </g>`;
  }

  /* ============================================================================
   * SCOUT / CUT-PLANE MINI INSET (Top-left corner of every Film Viewer!)
   * Shows a cute glowing mini-organ + cyan 3D cutting plane indicating the exact slice!
   * ============================================================================ */
  function renderScoutInset(v) {
    const id = v.id;
    const pl = (v.plane + ' ' + v.level).toLowerCase();
    const isAx = /axial/.test(pl);
    const isSag = /sag|lateral|lat/.test(pl);
    const isCor = /coronal|cor/.test(pl);

    // Determine vertical cut height (for axial levels)
    let cutY = 44;
    if (id.includes('.pf') || id.includes('.bs')) cutY = 58;
    else if (id.includes('.supra')) cutY = 50;
    else if (id.includes('.bg') || id.includes('t1ax') || id.includes('t2ax') || id.includes('dwi')) cutY = 43;
    else if (id.includes('.lv') || id.includes('flair')) cutY = 35;
    else if (id.includes('.vertex')) cutY = 25;
    else if (id.includes('inlet') || id.includes('dome')) cutY = 28;
    else if (id.includes('arch') || id.includes('egj')) cutY = 36;
    else if (id.includes('apw') || id.includes('celiac')) cutY = 44;
    else if (id.includes('pa') || id.includes('panc')) cutY = 50;
    else if (id.includes('heart') || id.includes('low') || id.includes('d3') || id.includes('pelvis')) cutY = 60;

    // Organ mini-silhouette based on system
    let organSvg = '';
    if (v.sys === 'neuro') {
      organSvg = `
        <!-- Mini TEN cute brain profile -->
        <path d="M22,42 C20,26 30,17 44,17 C58,17 68,26 67,40 C66,50 58,56 50,55 L46,66 L38,66 L38,54 C28,55 23,50 22,42 Z" fill="#1e3a5f" stroke="#7dd3fc" stroke-width="1.4"/>
        <ellipse cx="56" cy="54" rx="7" ry="5" fill="#164e63" stroke="#5eead4" stroke-width="1"/>
        <circle cx="31" cy="36" r="1.4" fill="#e0f2fe"/><circle cx="37" cy="36" r="1.4" fill="#e0f2fe"/>`;
    } else if (v.sys === 'hn') {
      organSvg = `
        <!-- Mini Soft Kawaii-Ida Head & Neck profile (facing left) with glowing sinus + butterfly thyroid -->
        <path d="M26,38 C24,22 33,13 46,13 C59,13 66,22 65,36 C64,45 58,50 55,53 L56,67 L35,67 L35,54 C29,53 26,48 27,43 L24,41 Z" fill="#1b355c" stroke="#7dd3fc" stroke-width="1.35"/>
        <ellipse cx="33" cy="27" rx="4.5" ry="3.2" fill="#5eead4" opacity="0.65"/>
        <ellipse cx="34" cy="38" rx="4.2" ry="3.2" fill="#7dd3fc" opacity="0.65"/>
        <path d="M39,47 L39,65" stroke="#0b1933" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M34,58 C34,55 39,56 41,58 C43,56 48,55 48,58 C48,62 43,63 41,61 C39,63 34,62 34,58 Z" fill="#fda4af" opacity="0.88"/>
        <circle cx="39" cy="30" r="1.2" fill="#e0f2fe"/><circle cx="44" cy="30" r="1.2" fill="#e0f2fe"/>`;
    } else if (v.sys === 'chest' || v.sys === 'cvs') {
      organSvg = `
        <!-- Mini Soft Kawaii-Ida Lungs + Trachea + Pastel Heart -->
        <path d="M42,10 L42,27 L35,33 M42,27 L49,33" fill="none" stroke="#99f6e4" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M39,20 C25,20 17,32 17,56 Q29,51 39,55 Z" fill="#164e63" stroke="#5eead4" stroke-width="1.25"/>
        <path d="M45,20 C59,20 67,32 67,56 Q55,51 45,55 Z" fill="#164e63" stroke="#5eead4" stroke-width="1.25"/>
        <path d="M43,52 C35,46 34,37 38,33 C41,30 44,33 45,35 C46,33 49,30 52,33 C56,37 53,47 43,52 Z" fill="#fda4af" opacity="0.88"/>`;
    } else if (v.sys === 'spine') {
      // Cute pastel multi-region full-spine lateral silhouette (Cervical -> Thoracic -> Lumbar -> Sacrum + golden cord)
      organSvg = `
        <path d="M36,12 C33,18 33,24 36,29" fill="none" stroke="#fbcfe8" stroke-width="6.5" stroke-linecap="round" stroke-dasharray="3.2 2.2"/>
        <path d="M36,30 C41,37 41,45 36,51" fill="none" stroke="#99f6e4" stroke-width="7.2" stroke-linecap="round" stroke-dasharray="3.5 2.2"/>
        <path d="M36,52 C33,57 34,63 38,67" fill="none" stroke="#bae6fd" stroke-width="8" stroke-linecap="round" stroke-dasharray="4 2.4"/>
        <path d="M39,68 Q43,72 40,75" fill="none" stroke="#fde68a" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M43,12 C40,18 40,24 43,29 C48,37 48,45 43,51 C40,56 41,60 43,64" fill="none" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/>`;
    } else if (v.sys === 'gi') {
      organSvg = `
        <!-- Mini Soft Kawaii-Ida Abdomen: Coral Liver + Mint GB + Sky Stomach + Violet Spleen + Peach Colon Frame -->
        <rect x="20" y="12" width="44" height="56" rx="14" fill="#13294b" stroke="#5eead4" stroke-width="1.2"/>
        <path d="M23,24 C23,17 34,15 47,19 C43,25 36,28 24,31 Z" fill="#fda4af" opacity="0.88"/>
        <ellipse cx="32" cy="30.5" rx="2.6" ry="1.8" fill="#6ee7b7"/>
        <path d="M46,19 C54,18 59,24 57,31 C55,36 47,36 43,32 C45,28 47,24 46,19 Z" fill="#7dd3fc" opacity="0.82"/>
        <ellipse cx="60" cy="27" rx="3.2" ry="5.2" fill="#c4b5fd" opacity="0.85"/>
        <path d="M27,54 L27,37 Q42,35 57,37 L57,54 Q49,59 42,61" fill="none" stroke="#fed7aa" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.72"/>`;
    } else if (v.sys === 'uro') {
      organSvg = `
        <!-- Mini Soft Kawaii-Ida Uro & Pelvis: Bilateral Kidneys (Lt higher) + Ureters + Pelvic Ring + Ice-Blue Bladder -->
        <rect x="20" y="10" width="44" height="58" rx="14" fill="#13294b" stroke="#5eead4" stroke-width="1.2"/>
        <!-- Soft pelvic wings -->
        <path d="M26,50 C22,46 28,44 36,50 L48,50 C56,44 62,46 58,50 C57,59 50,64 42,64 C34,64 27,59 26,50 Z" fill="#1e3a5f" stroke="#7dd3fc" stroke-width="0.9" opacity="0.65"/>
        <!-- Rt & Lt Kidneys (Lt slightly higher than Rt!) -->
        <path d="M31,20 C24,20 23,34 31,34 C34,34 34,30 32.5,27 C34,24 34,20 31,20 Z" fill="#d8b4fe" stroke="#f5d0fe" stroke-width="0.8"/>
        <path d="M53,17 C60,17 61,31 53,31 C50,31 50,27 51.5,24 C50,21 50,17 53,17 Z" fill="#d8b4fe" stroke="#f5d0fe" stroke-width="0.8"/>
        <!-- Ureters curving smoothly into Bladder -->
        <path d="M33,27 C37,29 37,43 38,54 M51,24 C47,26 47,42 46,54" fill="none" stroke="#5eead4" stroke-width="1.5" stroke-linecap="round"/>
        <!-- Ice-blue Bladder -->
        <ellipse cx="42" cy="57" rx="8.5" ry="5.5" fill="#7dd3fc" opacity="0.85" stroke="#e0f2fe" stroke-width="0.8"/>`;
    } else if (v.sys === 'limb') {
      organSvg = `
        <!-- Mini Soft Kawaii-Ida Limbs & Joints Silhouette: Upper Limb (Left) + Pelvis & Lower Limb (Right) -->
        <!-- Arm: Shoulder -> Humerus -> Elbow -> Forearm -> Hand -->
        <circle cx="23" cy="17" r="4.2" fill="#1e3a5f" stroke="#7dd3fc" stroke-width="1"/>
        <path d="M23,21 L21,36 M21,36 L19,52" stroke="#bae6fd" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="21" cy="36" r="2.6" fill="#5eead4" opacity="0.85"/>
        <circle cx="19" cy="52" r="2.3" fill="#5eead4" opacity="0.85"/>
        <ellipse cx="18" cy="59" rx="3.5" ry="4.5" fill="#1e3a5f" stroke="#7dd3fc" stroke-width="0.9"/>
        <!-- Pelvis + Hip -> Femur -> Knee -> Tibia -> Ankle & Foot -->
        <path d="M44,17 C41,12 49,11 54,16 L58,16 C63,11 71,12 68,17 C67,24 62,27 56,27 C50,27 45,24 44,17 Z" fill="#1e3a5f" stroke="#7dd3fc" stroke-width="0.95"/>
        <path d="M51,26 L49,44 M49,44 L50,60 L44,64" fill="none" stroke="#bae6fd" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M61,26 L63,44 M63,44 L62,60 L68,64" fill="none" stroke="#7dd3fc" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.55"/>
        <circle cx="51" cy="26" r="2.6" fill="#fda4af" opacity="0.85"/>
        <circle cx="49" cy="44" r="2.8" fill="#5eead4" opacity="0.85"/>
        <circle cx="50" cy="60" r="2.4" fill="#fde047" opacity="0.85"/>`;
    } else {
      organSvg = `
        <rect x="24" y="16" width="36" height="50" rx="12" fill="#1e3a5f" stroke="#5eead4" stroke-width="1.2"/>
        <ellipse cx="35" cy="36" rx="5" ry="8" fill="#34d399" opacity="0.7"/>
        <ellipse cx="49" cy="34" rx="5" ry="8" fill="#34d399" opacity="0.7"/>`;
    }

    // Glowing 3D-style cutting plane overlay (just like Emily Medical World ref!)
    let planeSvg = '';
    let tag = 'VIEW';
    if (v.sys === 'spine') {
      const isC12 = id.includes('odontoid') || id.includes('c1c2');
      const isCerv = isC12 || id.includes('.c_');
      const isThor = id.includes('.t_');
      const isLumb = id.includes('.l_');
      const isObl = id.includes('obl');
      const isMyelo = id.includes('myelo');
      const isApSpine = id.endsWith('_ap') || id.includes('odontoid');
      const regY = isC12 ? 15 : (isCerv ? 21 : (isThor ? 40 : (isLumb ? 58 : 42)));
      const regTop = isC12 ? 10 : (isCerv ? 10 : (isThor ? 28 : (isLumb ? 48 : 14)));
      const regBot = isC12 ? 23 : (isCerv ? 31 : (isThor ? 52 : (isLumb ? 72 : 68)));

      if (isAx) {
        tag = isC12 ? 'C1-2 AX' : (isCerv ? 'C-AXIAL' : (isThor ? 'T-AXIAL' : 'L-AXIAL'));
        planeSvg = `
          <polygon points="10,${regY} 22,${regY - 6} 74,${regY - 6} 62,${regY + 6}" fill="#38bdf8" fill-opacity="0.32" stroke="#5eead4" stroke-width="1.4"/>
          <line x1="14" y1="${regY}" x2="70" y2="${regY}" stroke="#ffffff" stroke-width="1.1" stroke-dasharray="3 2"/>`;
      } else if (isSag && !isApSpine) {
        tag = id.includes('sag_lat') ? 'L-FORAM' : (isCerv ? (id.includes('mri') ? 'C-SAG' : 'C-LAT') : (isThor ? 'T-LAT' : (id.includes('mri') ? 'L-SAG' : 'L-LAT')));
        planeSvg = `
          <rect x="24" y="${regTop}" width="36" height="${regBot - regTop}" rx="5" fill="#38bdf8" fill-opacity="0.18" stroke="#5eead4" stroke-width="1.35"/>
          <line x1="41" y1="${regTop - 1}" x2="41" y2="${regBot + 1}" stroke="#ffffff" stroke-width="1.1" stroke-dasharray="3 2"/>`;
      } else if (isObl) {
        tag = isCerv ? 'C-OBL' : 'L-OBL';
        planeSvg = `
          <polygon points="20,${regTop + 4} 58,${regTop - 2} 64,${regBot - 4} 26,${regBot + 2}" fill="#a78bfa" fill-opacity="0.24" stroke="#c4b5fd" stroke-width="1.35"/>
          <line x1="26" y1="${regTop + 2}" x2="58" y2="${regBot - 2}" stroke="#ffffff" stroke-width="1" stroke-dasharray="2.5 2"/>`;
      } else if (isMyelo) {
        tag = 'MYELO';
        planeSvg = `
          <rect x="28" y="13" width="28" height="56" rx="7" fill="#38bdf8" fill-opacity="0.2" stroke="#7dd3fc" stroke-width="1.35" stroke-dasharray="3 2"/>`;
      } else {
        tag = isC12 ? 'C1-2 OM' : (isCerv ? 'C-AP' : 'T-AP');
        planeSvg = `
          <rect x="22" y="${regTop}" width="40" height="${regBot - regTop}" rx="5" fill="#a78bfa" fill-opacity="0.2" stroke="#c4b5fd" stroke-width="1.35" stroke-dasharray="3 2"/>`;
      }
    } else if (v.sys === 'hn') {
      if (id === 'hn.xr.skull_ap') {
        tag = 'SKULL AP';
        planeSvg = `<rect x="20" y="10" width="48" height="44" rx="7" fill="#38bdf8" fill-opacity="0.16" stroke="#5eead4" stroke-width="1.35" stroke-dasharray="3 2"/>`;
      } else if (id === 'hn.xr.waters') {
        tag = 'WATERS';
        planeSvg = `
          <polygon points="16,32 68,20 72,46 20,54" fill="#38bdf8" fill-opacity="0.24" stroke="#5eead4" stroke-width="1.35"/>
          <line x1="18" y1="43" x2="70" y2="33" stroke="#ffffff" stroke-width="1.1" stroke-dasharray="3 2"/>`;
      } else if (id === 'hn.xr.skull_lat') {
        tag = 'SKULL LAT';
        planeSvg = `
          <rect x="20" y="10" width="48" height="44" rx="7" fill="#38bdf8" fill-opacity="0.16" stroke="#5eead4" stroke-width="1.35"/>
          <line x1="44" y1="10" x2="44" y2="54" stroke="#ffffff" stroke-width="1.05" stroke-dasharray="3 2"/>`;
      } else if (id === 'hn.xr.neck_lat' || id === 'hn.ct.neck_sag') {
        tag = id === 'hn.xr.neck_lat' ? 'NECK LAT' : 'NECK SAG';
        planeSvg = `
          <rect x="24" y="42" width="38" height="27" rx="5" fill="#38bdf8" fill-opacity="0.2" stroke="#5eead4" stroke-width="1.35"/>
          <line x1="43" y1="42" x2="43" y2="69" stroke="#ffffff" stroke-width="1.05" stroke-dasharray="3 2"/>`;
      } else if (id === 'hn.ct.sinus_cor' || id === 'hn.ct.orbit_cor' || id === 'hn.ct.larynx_cor') {
        tag = id.includes('orbit') ? 'ORBIT COR' : (id.includes('larynx') ? 'LARYNX COR' : 'SINUS COR');
        const cxCut = id.includes('larynx') ? 41 : 33;
        const y1 = id.includes('larynx') ? 43 : 14;
        const y2 = id.includes('larynx') ? 68 : 52;
        planeSvg = `
          <polygon points="${cxCut - 6},${y1} ${cxCut + 6},${y1} ${cxCut + 4},${y2} ${cxCut - 8},${y2}" fill="#a78bfa" fill-opacity="0.28" stroke="#c4b5fd" stroke-width="1.4"/>
          <line x1="${cxCut - 1}" y1="${y1}" x2="${cxCut - 1}" y2="${y2}" stroke="#ffffff" stroke-width="1.05" stroke-dasharray="3 2"/>`;
      } else if (id === 'hn.ct.sinus_sag') {
        tag = 'SINUS SAG';
        planeSvg = `
          <rect x="22" y="14" width="36" height="36" rx="5" fill="#38bdf8" fill-opacity="0.2" stroke="#5eead4" stroke-width="1.35"/>
          <line x1="40" y1="14" x2="40" y2="50" stroke="#ffffff" stroke-width="1.05" stroke-dasharray="3 2"/>`;
      } else if (id === 'hn.us.thyroid') {
        tag = 'THYROID US';
        planeSvg = `
          <polygon points="12,59 24,54 68,54 56,64" fill="#fda4af" fill-opacity="0.34" stroke="#fda4af" stroke-width="1.4"/>
          <line x1="16" y1="59" x2="64" y2="59" stroke="#ffffff" stroke-width="1.05" stroke-dasharray="2.5 2"/>`;
      } else {
        // Axial HN levels: orbit_ax, temporal, naso, oro, larynx
        const axMap = {
          'hn.ct.orbit_ax': [30, 'ORBIT AX'],
          'hn.ct.temporal': [37, 'TEMPORAL'],
          'hn.ct.naso': [43, 'NASO AX'],
          'hn.ct.oro': [50, 'ORO AX'],
          'hn.ct.larynx': [57, 'LARYNX AX']
        };
        const [ay, atag] = axMap[id] || [42, 'HN AXIAL'];
        tag = atag;
        planeSvg = `
          <polygon points="10,${ay} 22,${ay - 6} 74,${ay - 6} 62,${ay + 6}" fill="#38bdf8" fill-opacity="0.3" stroke="#5eead4" stroke-width="1.4"/>
          <line x1="14" y1="${ay}" x2="70" y2="${ay}" stroke="#ffffff" stroke-width="1.05" stroke-dasharray="3 2"/>`;
      }
    } else if (v.sys === 'chest') {
      if (id === 'chest.cxr.pa' || id === 'chest.cxr.ap') {
        tag = id === 'chest.cxr.pa' ? 'CXR PA' : 'CXR AP';
        planeSvg = `<rect x="13" y="13" width="58" height="48" rx="7" fill="#38bdf8" fill-opacity="0.14" stroke="#5eead4" stroke-width="1.35" stroke-dasharray="3 2"/>`;
      } else if (id === 'chest.cxr.lat' || id === 'chest.ct.sag') {
        tag = id === 'chest.cxr.lat' ? 'CXR LAT' : 'CHEST SAG';
        planeSvg = `
          <polygon points="36,10 48,15 48,64 36,59" fill="#38bdf8" fill-opacity="0.24" stroke="#5eead4" stroke-width="1.4"/>
          <line x1="42" y1="12" x2="42" y2="62" stroke="#ffffff" stroke-width="1.05" stroke-dasharray="3 2"/>`;
      } else if (id === 'chest.ct.cor') {
        tag = 'CHEST COR';
        planeSvg = `
          <polygon points="24,12 60,12 56,62 20,62" fill="#a78bfa" fill-opacity="0.22" stroke="#c4b5fd" stroke-width="1.4"/>
          <line x1="42" y1="12" x2="42" y2="62" stroke="#ffffff" stroke-width="1.05" stroke-dasharray="3 2"/>`;
      } else {
        const chAx = {
          'chest.ct.inlet': [21, 'INLET AX'],
          'chest.ct.arch': [29, 'ARCH AX'],
          'chest.ct.apw': [36, 'APW AX'],
          'chest.ct.pa': [42, 'PA AX'],
          'chest.ct.lung': [42, 'LUNG WIN'],
          'chest.ct.heart': [51, 'HEART AX']
        };
        const [ay, atag] = chAx[id] || [40, 'CHEST AX'];
        tag = atag;
        planeSvg = `
          <polygon points="10,${ay} 22,${ay - 6} 74,${ay - 6} 62,${ay + 6}" fill="${id === 'chest.ct.lung' ? '#5eead4' : '#38bdf8'}" fill-opacity="0.32" stroke="#5eead4" stroke-width="1.4"/>
          <line x1="14" y1="${ay}" x2="70" y2="${ay}" stroke="#ffffff" stroke-width="1.05" stroke-dasharray="3 2"/>`;
      }
    } else if (v.sys === 'cvs') {
      if (id === 'cvs.cxr.pa') {
        tag = 'HEART PA';
        planeSvg = `<rect x="18" y="18" width="48" height="42" rx="7" fill="#fb7185" fill-opacity="0.16" stroke="#fda4af" stroke-width="1.35" stroke-dasharray="3 2"/>`;
      } else if (id === 'cvs.cxr.lat') {
        tag = 'HEART LAT';
        planeSvg = `
          <polygon points="36,12 48,17 48,62 36,57" fill="#fb7185" fill-opacity="0.22" stroke="#fda4af" stroke-width="1.4"/>
          <line x1="42" y1="14" x2="42" y2="60" stroke="#ffffff" stroke-width="1.05" stroke-dasharray="3 2"/>`;
      } else if (id.startsWith('cvs.mri.')) {
        const mMap = { 'cvs.mri.4ch': 'CMR 4-CH', 'cvs.mri.2ch': 'CMR 2-CH', 'cvs.mri.sax': 'CMR SAX', 'cvs.mri.3ch': 'CMR 3-CH' };
        tag = mMap[id] || 'CMR';
        planeSvg = id === 'cvs.mri.sax'
          ? `<line x1="30" y1="54" x2="56" y2="30" stroke="#fde047" stroke-width="1.6" stroke-dasharray="3 1.8"/>`
          : `<ellipse cx="44" cy="42" rx="16" ry="13" fill="#fb7185" fill-opacity="0.24" stroke="#fda4af" stroke-width="1.35" stroke-dasharray="3 1.8"/>`;
      } else if (id.startsWith('cvs.angio.')) {
        const aMap = { 'cvs.angio.lca': 'LCA ANGIO', 'cvs.angio.rca': 'RCA ANGIO', 'cvs.angio.arch': 'AORTOGRAM' };
        tag = aMap[id] || 'ANGIO';
        planeSvg = `<circle cx="43" cy="40" r="14" fill="none" stroke="#fde047" stroke-width="1.35" stroke-dasharray="3 2"/>`;
      } else if (id === 'cvs.echo.plax') {
        tag = 'ECHO PLAX';
        planeSvg = `<polygon points="32,32 58,42 46,56" fill="#5eead4" fill-opacity="0.28" stroke="#5eead4" stroke-width="1.3"/>`;
      } else {
        const cAx = {
          'cvs.ct.inlet': [19, 'INLET AX'],
          'cvs.ct.5vessel': [24, '5-VESSEL'],
          'cvs.ct.arch': [30, 'ARCH AX'],
          'cvs.ct.apw': [36, 'APW AX'],
          'cvs.ct.mpa': [42, 'MPA AX'],
          'cvs.ct.high': [48, 'AV T7 AX'],
          'cvs.ct.low': [54, '4-CH AX']
        };
        const [ay, atag] = cAx[id] || [44, 'CVS AX'];
        tag = atag;
        planeSvg = `
          <polygon points="10,${ay} 22,${ay - 6} 74,${ay - 6} 62,${ay + 6}" fill="#fb7185" fill-opacity="0.28" stroke="#fda4af" stroke-width="1.4"/>
          <line x1="14" y1="${ay}" x2="70" y2="${ay}" stroke="#ffffff" stroke-width="1.05" stroke-dasharray="3 2"/>`;
      }
    } else if (v.sys === 'gi') {
      if (id === 'gi.axr.supine' || id === 'gi.axr.erect') {
        tag = id === 'gi.axr.supine' ? 'AXR SUPINE' : 'AXR ERECT';
        planeSvg = id === 'gi.axr.erect'
          ? `<rect x="17" y="10" width="50" height="58" rx="7" fill="#38bdf8" fill-opacity="0.14" stroke="#5eead4" stroke-width="1.35" stroke-dasharray="3 2"/>
             <line x1="22" y1="18" x2="62" y2="18" stroke="#fde047" stroke-width="1.2"/>`
          : `<rect x="17" y="11" width="50" height="57" rx="7" fill="#38bdf8" fill-opacity="0.14" stroke="#5eead4" stroke-width="1.35" stroke-dasharray="3 2"/>`;
      } else if (id.startsWith('gi.ba.') || id === 'gi.ercp') {
        const bMap = {
          'gi.ba.swallow': ['BA SWALLOW', '<line x1="42" y1="9" x2="46" y2="27" stroke="#f8fafc" stroke-width="2.4" stroke-linecap="round"/><rect x="28" y="9" width="28" height="24" rx="5" fill="#7dd3fc" fill-opacity="0.18" stroke="#7dd3fc" stroke-width="1.2"/>'],
          'gi.ba.ugi': ['UGI', '<rect x="34" y="15" width="30" height="25" rx="6" fill="#7dd3fc" fill-opacity="0.22" stroke="#7dd3fc" stroke-width="1.3"/>'],
          'gi.ba.sbft': ['SBFT', '<rect x="25" y="34" width="34" height="24" rx="6" fill="#fed7aa" fill-opacity="0.22" stroke="#fed7aa" stroke-width="1.3"/>'],
          'gi.ba.enema': ['BA ENEMA', '<rect x="20" y="31" width="44" height="34" rx="7" fill="#fda4af" fill-opacity="0.2" stroke="#fda4af" stroke-width="1.3"/>'],
          'gi.ercp': ['ERCP', '<circle cx="35" cy="29" r="11" fill="#6ee7b7" fill-opacity="0.22" stroke="#5eead4" stroke-width="1.35"/>']
        };
        const [bTag, bSvg] = bMap[id] || ['FLUORO', ''];
        tag = bTag;
        planeSvg = bSvg;
      } else if (id.startsWith('gi.us.')) {
        const uMap = {
          'gi.us.liver': ['US LIVER', '<polygon points="22,19 46,15 44,32 22,29" fill="#5eead4" fill-opacity="0.3" stroke="#5eead4" stroke-width="1.3"/>'],
          'gi.us.portal': ['US PORTAL', '<polygon points="24,28 56,28 50,40 30,40" fill="#5eead4" fill-opacity="0.3" stroke="#5eead4" stroke-width="1.3"/>'],
          'gi.us.ruq': ['US RUQ', '<polygon points="22,24 42,20 40,37 22,34" fill="#6ee7b7" fill-opacity="0.32" stroke="#6ee7b7" stroke-width="1.3"/>'],
          'gi.us.flank': ['US FLANK', '<polygon points="15,24 34,20 34,42 15,38" fill="#38bdf8" fill-opacity="0.3" stroke="#7dd3fc" stroke-width="1.3"/>'],
          'gi.us.spleen': ['US SPLEEN', '<polygon points="50,20 69,24 69,38 50,42" fill="#c4b5fd" fill-opacity="0.32" stroke="#c4b5fd" stroke-width="1.3"/>']
        };
        const [uTag, uSvg] = uMap[id] || ['US ABD', ''];
        tag = uTag;
        planeSvg = uSvg;
      } else if (id === 'gi.ct.cor') {
        tag = 'CT COR';
        planeSvg = `
          <polygon points="22,12 62,12 58,66 18,66" fill="#a78bfa" fill-opacity="0.2" stroke="#c4b5fd" stroke-width="1.35"/>
          <line x1="42" y1="12" x2="42" y2="66" stroke="#ffffff" stroke-width="1.0" stroke-dasharray="3 2"/>`;
      } else if (id === 'gi.ct.liver4' || id === 'gi.mri.liver') {
        tag = id === 'gi.ct.liver4' ? 'LIVER 4-PH' : 'MRI LIVER';
        const col = id === 'gi.mri.liver' ? '#c4b5fd' : '#fda4af';
        planeSvg = `
          <polygon points="10,26 22,20 74,20 62,32" fill="${col}" fill-opacity="0.3" stroke="${col}" stroke-width="1.4"/>
          <line x1="14" y1="26" x2="70" y2="26" stroke="#ffffff" stroke-width="1.05" stroke-dasharray="3 2"/>`;
      } else if (id === 'gi.angio.celiac') {
        tag = 'CELIAC ANGIO';
        planeSvg = `<circle cx="42" cy="31" r="14" fill="#fb7185" fill-opacity="0.16" stroke="#fde047" stroke-width="1.35" stroke-dasharray="3 2"/>`;
      } else {
        const gAx = {
          'gi.ct.dome': [19, 'CT T10 DOME'],
          'gi.ct.egj': [25, 'T11 EGJ'],
          'gi.ct.celiac': [32, 'CELIAC'],
          'gi.ct.panc': [39, 'PANCREAS'],
          'gi.ct.d3': [47, 'D3/SMA'],
          'gi.ct.pelvis_inlet': [57, 'PELVIS INLET']
        };
        const [ay, atag] = gAx[id] || [36, 'ABD AX'];
        tag = atag;
        planeSvg = `
          <polygon points="10,${ay} 22,${ay - 6} 74,${ay - 6} 62,${ay + 6}" fill="#38bdf8" fill-opacity="0.3" stroke="#5eead4" stroke-width="1.4"/>
          <line x1="14" y1="${ay}" x2="70" y2="${ay}" stroke="#ffffff" stroke-width="1.05" stroke-dasharray="3 2"/>`;
      }
    } else if (v.sys === 'uro') {
      if (id === 'uro.xr.kub') {
        tag = 'PLAIN KUB';
        planeSvg = `<rect x="18" y="10" width="48" height="58" rx="7" fill="#38bdf8" fill-opacity="0.14" stroke="#5eead4" stroke-width="1.35" stroke-dasharray="3 2"/>`;
      } else if (id === 'uro.ivu') {
        tag = 'IVU';
        planeSvg = `
          <path d="M33,27 C37,29 37,43 38,54 M51,24 C47,26 47,42 46,54" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
          <rect x="20" y="12" width="44" height="54" rx="7" fill="#7dd3fc" fill-opacity="0.14" stroke="#7dd3fc" stroke-width="1.25"/>`;
      } else if (id === 'uro.rgu') {
        tag = 'RGU / VCUG';
        planeSvg = `
          <rect x="26" y="48" width="32" height="20" rx="6" fill="#fda4af" fill-opacity="0.22" stroke="#fda4af" stroke-width="1.3"/>
          <path d="M42,58 L45,65 L54,67" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>`;
      } else if (id === 'uro.us.kidney') {
        tag = 'US KIDNEY';
        planeSvg = `<polygon points="16,20 38,16 37,37 16,33" fill="#5eead4" fill-opacity="0.32" stroke="#5eead4" stroke-width="1.3"/>`;
      } else if (id === 'uro.us.bladder') {
        tag = 'US BLADDER';
        planeSvg = `<polygon points="28,48 56,48 52,65 32,65" fill="#7dd3fc" fill-opacity="0.32" stroke="#7dd3fc" stroke-width="1.3"/>`;
      } else if (id === 'uro.us.ovary') {
        tag = 'US OVARY';
        planeSvg = `<polygon points="30,49 58,49 55,66 33,66" fill="#f9a8d4" fill-opacity="0.32" stroke="#f9a8d4" stroke-width="1.3"/>`;
      } else if (id === 'uro.ct.cor') {
        tag = 'CT COR URO';
        planeSvg = `
          <polygon points="22,12 62,12 58,66 18,66" fill="#a78bfa" fill-opacity="0.2" stroke="#c4b5fd" stroke-width="1.35"/>
          <line x1="42" y1="12" x2="42" y2="66" stroke="#ffffff" stroke-width="1.0" stroke-dasharray="3 2"/>`;
      } else if (id === 'uro.mri.pelvis_f') {
        tag = 'MRI UTERUS';
        planeSvg = `
          <polygon points="37,44 47,49 47,68 37,63" fill="#f472b6" fill-opacity="0.3" stroke="#fbcfe8" stroke-width="1.35"/>
          <line x1="42" y1="45" x2="42" y2="67" stroke="#ffffff" stroke-width="1.05" stroke-dasharray="2.5 1.8"/>`;
      } else {
        const uAx = {
          'uro.ct.kidney': [27, 'CT KIDNEY', '#38bdf8', '#5eead4'],
          'uro.ct.nckub': [42, 'NCCT KUB', '#fde047', '#fde047'],
          'uro.mri.ax': [27, 'MRI KIDNEY', '#c4b5fd', '#c4b5fd'],
          'uro.mri.pelvis_m': [59, 'MRI PROSTATE', '#fdba74', '#fed7aa']
        };
        const [ay, atag, fcol, scol] = uAx[id] || [30, 'URO AX', '#38bdf8', '#5eead4'];
        tag = atag;
        planeSvg = `
          <polygon points="10,${ay} 22,${ay - 6} 74,${ay - 6} 62,${ay + 6}" fill="${fcol}" fill-opacity="0.3" stroke="${scol}" stroke-width="1.4"/>
          <line x1="14" y1="${ay}" x2="70" y2="${ay}" stroke="#ffffff" stroke-width="1.05" stroke-dasharray="3 2"/>`;
      }
    } else if (v.sys === 'limb') {
      const lMap = {
        'limb.sh.ap': ['SH AP', '<rect x="13" y="10" width="20" height="16" rx="4" fill="#38bdf8" fill-opacity="0.22" stroke="#5eead4" stroke-width="1.3" stroke-dasharray="3 2"/>'],
        'limb.sh.y': ['SH Y-VIEW', '<polygon points="15,10 31,14 29,27 13,23" fill="#a78bfa" fill-opacity="0.26" stroke="#c4b5fd" stroke-width="1.3"/><line x1="22" y1="10" x2="22" y2="27" stroke="#ffffff" stroke-width="1" stroke-dasharray="2.5 1.8"/>'],
        'limb.sh.mri': ['SH MRI', '<polygon points="14,10 32,10 30,26 12,26" fill="#c4b5fd" fill-opacity="0.28" stroke="#c4b5fd" stroke-width="1.35"/><line x1="22" y1="10" x2="22" y2="26" stroke="#ffffff" stroke-width="1" stroke-dasharray="2.5 1.8"/>'],
        'limb.el.ap': ['ELBOW AP', '<rect x="11" y="28" width="20" height="16" rx="4" fill="#38bdf8" fill-opacity="0.22" stroke="#5eead4" stroke-width="1.3" stroke-dasharray="3 2"/>'],
        'limb.el.lat': ['ELBOW LAT', '<rect x="12" y="28" width="18" height="16" rx="4" fill="#38bdf8" fill-opacity="0.24" stroke="#5eead4" stroke-width="1.3"/><line x1="21" y1="28" x2="21" y2="44" stroke="#ffffff" stroke-width="1" stroke-dasharray="2.5 1.8"/>'],
        'limb.wr.pa': ['WRIST PA', '<rect x="10" y="45" width="18" height="14" rx="4" fill="#38bdf8" fill-opacity="0.24" stroke="#5eead4" stroke-width="1.3" stroke-dasharray="3 2"/>'],
        'limb.wr.lat': ['WRIST LAT', '<rect x="10" y="45" width="18" height="14" rx="4" fill="#38bdf8" fill-opacity="0.24" stroke="#5eead4" stroke-width="1.3"/><line x1="19" y1="45" x2="19" y2="59" stroke="#ffffff" stroke-width="1" stroke-dasharray="2.5 1.8"/>'],
        'limb.wr.scaph': ['SCAPHOID', '<polygon points="10,46 28,44 27,59 9,60" fill="#fde047" fill-opacity="0.24" stroke="#fde047" stroke-width="1.3"/>'],
        'limb.hand.pa': ['HAND PA', '<rect x="9" y="50" width="19" height="17" rx="4" fill="#5eead4" fill-opacity="0.22" stroke="#5eead4" stroke-width="1.3" stroke-dasharray="3 2"/>'],
        'limb.pelvis.ap': ['PELVIS AP', '<rect x="39" y="9" width="34" height="22" rx="5" fill="#38bdf8" fill-opacity="0.2" stroke="#5eead4" stroke-width="1.3" stroke-dasharray="3 2"/>'],
        'limb.hip.ap': ['HIP AP', '<rect x="41" y="17" width="20" height="18" rx="5" fill="#fda4af" fill-opacity="0.24" stroke="#fda4af" stroke-width="1.3" stroke-dasharray="3 2"/>'],
        'limb.kn.ap': ['KNEE AP', '<rect x="39" y="36" width="20" height="16" rx="4" fill="#38bdf8" fill-opacity="0.24" stroke="#5eead4" stroke-width="1.3" stroke-dasharray="3 2"/>'],
        'limb.kn.lat': ['KNEE LAT', '<rect x="39" y="36" width="20" height="16" rx="4" fill="#38bdf8" fill-opacity="0.24" stroke="#5eead4" stroke-width="1.3"/><line x1="49" y1="36" x2="49" y2="52" stroke="#ffffff" stroke-width="1" stroke-dasharray="2.5 1.8"/>'],
        'limb.kn.sky': ['SKYLINE', '<polygon points="36,44 43,39 62,39 55,49" fill="#fde047" fill-opacity="0.28" stroke="#fde047" stroke-width="1.3"/><line x1="39" y1="44" x2="59" y2="44" stroke="#ffffff" stroke-width="1" stroke-dasharray="2.5 1.8"/>'],
        'limb.kn.mri': ['KNEE MRI', '<rect x="39" y="36" width="20" height="16" rx="4" fill="#c4b5fd" fill-opacity="0.28" stroke="#c4b5fd" stroke-width="1.35"/><line x1="49" y1="36" x2="49" y2="52" stroke="#ffffff" stroke-width="1" stroke-dasharray="2.5 1.8"/>'],
        'limb.an.ap': ['ANKLE AP', '<rect x="40" y="52" width="20" height="15" rx="4" fill="#38bdf8" fill-opacity="0.24" stroke="#5eead4" stroke-width="1.3" stroke-dasharray="3 2"/>'],
        'limb.an.lat': ['ANKLE LAT', '<rect x="40" y="52" width="20" height="15" rx="4" fill="#38bdf8" fill-opacity="0.24" stroke="#5eead4" stroke-width="1.3"/><line x1="50" y1="52" x2="50" y2="67" stroke="#ffffff" stroke-width="1" stroke-dasharray="2.5 1.8"/>'],
        'limb.ft.ap': ['FOOT AP', '<rect x="37" y="56" width="22" height="12" rx="4" fill="#fde047" fill-opacity="0.24" stroke="#fde047" stroke-width="1.3" stroke-dasharray="3 2"/>'],
        'limb.ft.lat': ['FOOT LAT', '<rect x="37" y="56" width="22" height="12" rx="4" fill="#fde047" fill-opacity="0.24" stroke="#fde047" stroke-width="1.3"/><line x1="48" y1="56" x2="48" y2="68" stroke="#ffffff" stroke-width="1" stroke-dasharray="2.5 1.8"/>'],
        'limb.dsa.ul': ['UL DSA', '<path d="M23,16 L21,36 L19,54" fill="none" stroke="#fb7185" stroke-width="2.2" stroke-linecap="round"/><rect x="11" y="11" width="20" height="54" rx="5" fill="#fb7185" fill-opacity="0.14" stroke="#fde047" stroke-width="1.2" stroke-dasharray="3 2"/>'],
        'limb.dsa.ll': ['LL DSA', '<path d="M51,24 L49,44 L50,62" fill="none" stroke="#fb7185" stroke-width="2.2" stroke-linecap="round"/><rect x="40" y="19" width="21" height="48" rx="5" fill="#fb7185" fill-opacity="0.14" stroke="#fde047" stroke-width="1.2" stroke-dasharray="3 2"/>']
      };
      const [lTag, lSvg] = lMap[id] || ['LIMB', '<rect x="14" y="12" width="56" height="54" rx="6" fill="none" stroke="#5eead4" stroke-width="1.2" stroke-dasharray="3 2"/>'];
      tag = lTag;
      planeSvg = lSvg;
    } else if (isAx) {
      tag = 'AXIAL';
      planeSvg = `
        <polygon points="8,${cutY} 22,${cutY - 7} 76,${cutY - 7} 62,${cutY + 7}" fill="#38bdf8" fill-opacity="0.28" stroke="#5eead4" stroke-width="1.5"/>
        <line x1="12" y1="${cutY}" x2="72" y2="${cutY}" stroke="#ffffff" stroke-width="1.1" stroke-dasharray="3 2"/>`;
    } else if (isSag) {
      tag = /lat/.test(pl) ? 'LATERAL' : 'SAGITTAL';
      planeSvg = `
        <polygon points="36,8 48,14 48,72 36,66" fill="#38bdf8" fill-opacity="0.24" stroke="#5eead4" stroke-width="1.5"/>
        <line x1="42" y1="10" x2="42" y2="70" stroke="#ffffff" stroke-width="1.1" stroke-dasharray="3 2"/>`;
    } else if (isCor) {
      tag = 'CORONAL';
      planeSvg = `
        <polygon points="28,10 56,10 52,70 24,70" fill="#a78bfa" fill-opacity="0.24" stroke="#c4b5fd" stroke-width="1.5"/>
        <line x1="40" y1="10" x2="40" y2="70" stroke="#ffffff" stroke-width="1.1" stroke-dasharray="3 2"/>`;
    } else {
      tag = (v.mod === 'US' ? 'US SCAN' : (v.mod === 'Angio' ? 'ANGIO' : 'FRONTAL'));
      planeSvg = `
        <rect x="14" y="12" width="56" height="56" rx="6" fill="none" stroke="#5eead4" stroke-width="1.2" stroke-dasharray="3 2" opacity="0.75"/>`;
    }

    return `<div class="rd-scout-box" title="ตำแหน่งภาพตัด: ${tag}">
      <svg viewBox="0 0 84 82" width="76" height="74" aria-hidden="true">
        <rect x="1" y="1" width="82" height="80" rx="10" fill="#071124" stroke="#5eead4" stroke-opacity="0.4" stroke-width="1.2"/>
        ${organSvg}
        ${planeSvg}
        <text x="42" y="77" text-anchor="middle" fill="#5eead4" font-size="7.5" font-weight="800" letter-spacing="0.06em">${tag}</text>
      </svg>
    </div>`;
  }

  /* ============================================================================
   * PALETTE HELPER (TEN Luminous vs Classic Radiology Grayscale)
   * ============================================================================ */
  function xrayPal(isTen) {
    return isTen ? {
      bg: '#081226', soft: '#16335c', softStroke: '#38bdf8',
      bone: '#dcf4ff', boneMid: '#93d5f8', boneDeep: '#5ca9d6', cortex: '#ffffff',
      cavity: '#071020', lung: '#0b1e36',
      organ1: '#5eead4', organ2: '#fda4af', organ3: '#fcd34d', organ4: '#a78bfa', vessel: '#fb7185'
    } : {
      bg: '#05070c', soft: 'url(#rdGraySoft)', softStroke: '#4b5563',
      bone: 'url(#rdGrayBone)', boneMid: 'url(#rdGrayBoneAlt)', boneDeep: '#64748b', cortex: '#f8fafc',
      cavity: '#070a10', lung: '#06090f',
      organ1: 'url(#rdGrayOrgan)', organ2: 'url(#rdGrayOrganDeep)', organ3: '#9ca6b5', organ4: '#525c6b', vessel: '#e2e8f0'
    };
  }

  /* ============================================================================
   * ULTRA-DETAILED NEURO ANATOMY RENDERER (Matches ALL 6 Neuro Reference Images!)
   * Glowing Blue-Cyan Neural Aesthetics (Ref 2) + True T1/T2/FLAIR/CT Contrast (Ref 1,3,5,6)
   * + Cute TEN Ida Eyes on key structures (visible in both TEN & Real Film modes)!
   * ============================================================================ */
  /* Helper: Pure Ida 2-dot dark eyes (NO mouth, NO highlight, NO blush — exact Ida signature!) */
  function idaEyes(cx, cy, spread, r) {
    const sp = spread || 2.1;
    const rad = r || 1.15;
    return `<g pointer-events="none">
      <circle cx="${(cx - sp).toFixed(2)}" cy="${cy.toFixed(2)}" r="${(rad + 0.38).toFixed(2)}" fill="rgba(248,250,252,0.5)"/>
      <circle cx="${(cx + sp).toFixed(2)}" cy="${cy.toFixed(2)}" r="${(rad + 0.38).toFixed(2)}" fill="rgba(248,250,252,0.5)"/>
      <circle cx="${(cx - sp).toFixed(2)}" cy="${cy.toFixed(2)}" r="${rad}" fill="#0f172a"/>
      <circle cx="${(cx + sp).toFixed(2)}" cy="${cy.toFixed(2)}" r="${rad}" fill="#0f172a"/>
    </g>`;
  }

  /* Style A: Soft Kawaii-Ida Puffy Cloud Rounded Hemispheres (Ultra-thin delicate strokes!) */
  function buildScallopedBrain(N, opts) {
    const o = opts || {};
    const rx = o.rx || 30.5;
    const ry = o.ry || 36.5;
    const cy = o.cy || 50;
    const lobes = o.lobes || 7;
    const sylvian = o.sylvian !== false;

    function puffyHemi(sign, radScale, puffRadius) {
      const notches = [];
      for (let i = 0; i <= lobes; i++) {
        const t = i / lobes;
        const a = -Math.PI / 2 + t * Math.PI;
        const frontPinch = a < 0 ? 1 - 0.05 * Math.pow(Math.abs(a) / (Math.PI / 2), 1.4) : 1;
        const sylIndent = (sylvian && i > 0 && i < lobes && Math.abs(t - 0.5) < 0.12) ? 2.2 : 0;
        const rX = rx * radScale - sylIndent;
        const rY = ry * radScale - sylIndent * 0.4;
        const x = 50 + sign * (1.0 + Math.cos(a) * rX * frontPinch);
        const y = cy + Math.sin(a) * rY;
        notches.push([x, y]);
      }
      const sweep = sign > 0 ? 1 : 0;
      let d = `M ${notches[0][0].toFixed(1)},${notches[0][1].toFixed(1)}`;
      for (let i = 1; i < notches.length; i++) {
        const [x0, y0] = notches[i - 1], [x1, y1] = notches[i];
        const r = Math.max(Math.hypot(x1 - x0, y1 - y0) * 0.58, puffRadius * radScale);
        d += ` A ${r.toFixed(1)},${r.toFixed(1)} 0 0 ${sweep} ${x1.toFixed(1)},${y1.toFixed(1)}`;
      }
      d += ` L ${(50 + sign * 1.0).toFixed(1)},${(cy + ry * radScale * 0.94).toFixed(1)}`;
      d += ` L ${(50 + sign * 1.0).toFixed(1)},${(cy - ry * radScale * 0.94).toFixed(1)} Z`;
      return d;
    }

    const glowAttr = N.isTen ? ' filter="url(#rdVGlow)"' : '';
    return `
      <ellipse cx="50" cy="${cy}" rx="${rx + 2.2}" ry="${ry + 2.2}" fill="${N.isTen ? '#0b1830' : N.csf}" opacity="0.65"/>
      <g${glowAttr}>
        <path d="${puffyHemi(-1, 0.96, 8.2)}" fill="${N.gmL || N.gm}" stroke="${N.cortexRim}" stroke-width="${N.isTen ? 0.72 : 1.1}" stroke-linejoin="round"/>
        <path d="${puffyHemi(1, 0.96, 8.2)}" fill="${N.gmR || N.gm}" stroke="${N.cortexRim}" stroke-width="${N.isTen ? 0.72 : 1.1}" stroke-linejoin="round"/>
      </g>
      <path d="${puffyHemi(-1, 0.81, 7.1)}" fill="${N.wm}" stroke="${N.wmRim}" stroke-width="0.35" stroke-linejoin="round" opacity="0.94"/>
      <path d="${puffyHemi(1, 0.81, 7.1)}" fill="${N.wm}" stroke="${N.wmRim}" stroke-width="0.35" stroke-linejoin="round" opacity="0.92"/>
      <line x1="50" y1="${cy - ry - 1}" x2="50" y2="${cy + ry + 1}" stroke="${N.isTen ? '#5eead4' : N.csf}" stroke-width="0.55" stroke-dasharray="${N.isTen ? '2 2' : 'none'}" opacity="0.55"/>`;
  }

  /* Style A: Ultra-Detailed Neuro Angiography (Circle of Willis, ICA Lateral DSA, VA AP, ECA, MRV) */
  function drawNeuroAngio(v, isTen) {
    const id = v.id;
    const v1 = isTen ? '#fb7185' : '#111827';
    const v2 = isTen ? '#38bdf8' : '#1f2937';
    const v3 = isTen ? '#fde047' : '#374151';
    const bg = isTen ? '' : '<rect x="0" y="0" width="100" height="100" fill="#cbd5e1"/>';
    const glow = isTen ? ' filter="url(#rdVGlow)"' : '';

    // 1. Circle of Willis (CTA/MRA Axial MIP)
    if (id.includes('cow')) {
      const N = { isTen, gmL: '#1a2f55', gmR: '#1a2f55', gm: '#1a2f55', cortexRim: '#5eead4', wm: '#132444', wmRim: '#38bdf8', csf: '#0a162e' };
      return `${bg}
        ${isTen ? `<g opacity="0.5">${buildScallopedBrain(N, { rx: 31, ry: 37, cy: 50, lobes: 7 })}</g>` : ''}
        <!-- Cute Soft Midbrain at Center -->
        <path d="M43,58 C41,53 46,52 50,55.5 C54,52 59,53 57,58 C58.5,63.5 54,66.5 50,65.5 C46,66.5 41.5,63.5 43,58 Z" fill="${isTen ? '#99f6e4' : '#94a3b8'}" opacity="0.72"/>
        ${idaEyes(50, 59.5, 1.8, 1.0)}
        <g${glow} fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M43,92 Q45,83 50,78 Q55,83 57,92" stroke="${v1}" stroke-width="2.1"/>
          <path d="M44,86 Q37,86 33,82 M56,86 Q63,86 67,82" stroke="${v1}" stroke-width="1.0" opacity="0.85"/>
          <path d="M50,78 L50,59" stroke="${v1}" stroke-width="2.7"/>
          <path d="M50,73 Q40,73 35,70 M50,73 Q60,73 65,70" stroke="${v1}" stroke-width="1.0" opacity="0.85"/>
          <path d="M50,62 Q40,64 35,61 M50,62 Q60,64 65,61" stroke="${v3}" stroke-width="1.15"/>
          <path d="M50,59 C43,59 38,61 34,67 C30,72 32,79 38,83 M34,67 L26,72" stroke="${v1}" stroke-width="1.8"/>
          <path d="M50,59 C57,59 62,61 66,67 C70,72 68,79 62,83 M66,67 L74,72" stroke="${v1}" stroke-width="1.8"/>
          <path d="M39,46 Q40,53 43,59 M61,46 Q60,53 57,59" stroke="${v3}" stroke-width="1.3"/>
          <path d="M39,46 C31,46 24,45 19,42 M25,45 C21,39 18,34 16,29 M25,45 C20,49 17,54 15,60 M21,42 L13,44" stroke="${v1}" stroke-width="1.95"/>
          <path d="M61,46 C69,46 76,45 81,42 M75,45 C79,39 82,34 84,29 M75,45 C80,49 83,54 85,60 M79,42 L87,44" stroke="${v1}" stroke-width="1.95"/>
          <!-- Lateral Lenticulostriate Perforators -->
          <path d="M33,45.5 L32,39 M30,45.5 L29,39.5 M67,45.5 L68,39 M70,45.5 L71,39.5" stroke="${v2}" stroke-width="0.75" opacity="0.9"/>
          <path d="M39,46 Q43,38 46.5,33 L46.5,14 M46.5,24 L41,17" stroke="${v1}" stroke-width="1.8"/>
          <path d="M61,46 Q57,38 53.5,33 L53.5,14 M53.5,24 L59,17" stroke="${v1}" stroke-width="1.8"/>
          <line x1="46.5" y1="33" x2="53.5" y2="33" stroke="${v3}" stroke-width="1.9"/>
          <circle cx="39" cy="46" r="2.6" fill="${v1}" stroke="#ffffff" stroke-width="0.4"/>
          <circle cx="61" cy="46" r="2.6" fill="${v1}" stroke="#ffffff" stroke-width="0.4"/>
        </g>`;
    }

    // 2. MRV Lateral Venogram (SSS -> Torcula -> Transverse -> Sigmoid -> IJV + Straight Sinus & Vein of Galen!)
    if (id.includes('mrv')) {
      return `${bg}
        <path d="M22,46 C20,18 38,8 59,8 C79,8 90,23 89,45 C88,58 81,67 74,73 L74,94 L42,94 L40,78 Q27,76 25,68 L22,56 Z" fill="${isTen ? '#162a4d' : '#94a3b8'}" opacity="0.35" stroke="${isTen ? '#5eead4' : '#475569'}" stroke-width="0.45" stroke-dasharray="2 2"/>
        <g${glow} fill="none" stroke-linecap="round" stroke-linejoin="round">
          <!-- Superior Sagittal Sinus Arc -> Confluence (Torcula) -->
          <path d="M24,38 C24,18 42,11 60,12 C77,13 86,28 84,48 C83,56 79,61 75,63" stroke="${v2}" stroke-width="3.0"/>
          <!-- Transverse -> Sigmoid -> IJV -->
          <path d="M75,63 C66,64 59,66 57,72 C55,78 58,84 56,94" stroke="${v2}" stroke-width="2.6"/>
          <!-- Inferior Sagittal Sinus -> Vein of Galen -> Straight Sinus -> Torcula -->
          <path d="M36,38 C43,32 54,32 60,40 L63,46 L75,63" stroke="${v3}" stroke-width="1.7"/>
          <!-- Cortical Bridging Veins (Trolard & Labbe) -->
          <path d="M46,14 L49,38 M65,16 L60,39 M60,44 L66,64" stroke="${v2}" stroke-width="1.0" opacity="0.8"/>
        </g>`;
    }

    // 3. Vertebral Artery AP (neuro.dsa.va)
    if (id.includes('.va')) {
      return `${bg}
        <g${glow} fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M38,94 C38,80 43,72 50,65 M62,94 C62,80 57,72 50,65 L50,36" stroke="${v1}" stroke-width="2.6"/>
          <path d="M42,76 Q32,78 26,72 M58,76 Q68,78 74,72" stroke="${v1}" stroke-width="1.2"/>
          <path d="M50,54 Q37,54 30,50 M50,54 Q63,54 70,50" stroke="${v1}" stroke-width="1.15"/>
          <path d="M50,40 Q36,41 28,37 M50,40 Q64,41 72,37" stroke="${v3}" stroke-width="1.35"/>
          <path d="M50,36 C40,34 32,27 26,18 M50,36 C60,34 68,27 74,18 M34,27 L20,28 M66,27 L80,28" stroke="${v1}" stroke-width="2.0"/>
        </g>`;
    }

    // 4. ICA / ECA Lateral DSA (Siphon + Ophthalmic + Pericallosal ACA + MCA Candelabra Fan!)
    return `${bg}
      <path d="M22,46 C20,18 38,8 59,8 C79,8 90,23 89,45 C88,58 81,67 74,73 L74,94 L42,94 L40,78 Q27,76 25,68 L22,56 Z" fill="${isTen ? '#162a4d' : '#94a3b8'}" opacity="0.38" stroke="${isTen ? '#5eead4' : '#475569'}" stroke-width="0.45" stroke-dasharray="2 2"/>
      <path d="M38,40 C41,32 59,31 66,39" fill="none" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round" opacity="0.28"/>
      <g${glow} fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M58,95 C58,85 57,79 55,75 C52,71 45,71 45,66 C45,61 52,61 51,56 C50,52 44,53 45,48" stroke="${v1}" stroke-width="2.7"/>
        <path d="M46,58 C40,57 34,57 28,55" stroke="${v3}" stroke-width="1.35"/>
        <circle cx="28" cy="54" r="3" fill="${v2}" opacity="0.3" stroke="${v3}" stroke-width="0.45"/>
        <path d="M45,48 C39,43 34,37 36,30 C39,23 51,21 63,25 C71,28 76,34 77,40" stroke="${v2}" stroke-width="1.85"/>
        <path d="M36,30 C33,24 38,16 48,14 C57,12 67,15 73,21 M47,22 L49,13 M58,23 L63,15 M69,28 L76,22" stroke="${v2}" stroke-width="1.1" opacity="0.88"/>
        <path d="M45,48 C50,47 54,44 58,41 C64,37 72,38 80,44" stroke="${v1}" stroke-width="2.0"/>
        <path d="M50,46 C46,38 43,31 44,24 M54,44 C53,35 55,27 59,21 M59,41 C62,33 67,27 74,25 M65,40 C72,37 79,38 85,42 M62,43 C69,47 76,51 82,57 M55,46 C61,52 67,56 72,62" stroke="${v1}" stroke-width="1.2" opacity="0.92"/>
      </g>`;
  }

  function drawNeuroView(v, isTen) {
    const id = v.id;
    const mod = v.mod;
    const isT2 = mod === 'MRI-T2' || id.includes('t2');
    const isFlair = mod === 'FLAIR' || id.includes('flair');
    const isDwi = mod === 'DWI' || id.includes('dwi');
    const isBone = id.includes('bone');

    // Locked-in Style A Palette (Soft Kawaii-Ida: milky white-ice-mint outer + velvety twilight core + jellybean pastel organs + thin strokes!)
    const N = isTen ? {
      isTen: true,
      skullOuter: '#5eead4',
      skullInner: '#0b1930',
      scalp: '#162b4d',
      gmL: 'url(#rdPastelL)',
      gmR: 'url(#rdPastelR)',
      gm: 'url(#rdPastelL)',
      cortexRim: '#ffffff',
      wm: isT2 ? '#1e3a66' : '#1a2f55',
      wmRim: '#7dd3fc',
      csf: isT2 ? '#f0f9ff' : '#0a162e',
      csfStroke: isT2 ? '#5eead4' : '#5eead4',
      caudate: '#7dd3fc',
      putamen: '#fda4af',
      gp: '#fed7aa',
      thalamus: '#6ee7b7',
      ic: '#fef08a',
      ec: '#bae6fd',
      insula: '#c4b5fd',
      cc: '#fef08a',
      stem: '#99f6e4',
      cereb: '#5eead4'
    } : {
      skullOuter: mod === 'CT' ? '#f8fafc' : '#cbd5e1',
      skullInner: mod === 'CT' ? '#e2e8f0' : '#0f141d',
      scalp: '#64748b',
      gm: isT2 ? '#8b95a5' : '#586270',
      cortexRim: '#cbd5e1',
      wm: isT2 ? '#4d5664' : '#7c8798',
      wmRim: '#94a3b8',
      csf: isT2 ? '#f8fafc' : '#090c12',
      csfStroke: isT2 ? '#ffffff' : '#334155',
      caudate: '#6b7280',
      putamen: '#64748b',
      gp: '#7c8594',
      thalamus: '#7b8696',
      ic: '#4b5563',
      ec: '#525c6b',
      insula: '#64748b',
      cc: '#cbd5e1',
      stem: '#64748b',
      cereb: '#6b7280'
    };

    const skullFrame = isTen ? `
      <ellipse cx="50" cy="50" rx="38.2" ry="43.8" fill="none" stroke="#5eead4" stroke-width="0.65" stroke-dasharray="2.6 2.2" opacity="0.58"/>`
      : `
      <ellipse cx="50" cy="50" rx="39" ry="45" fill="${N.scalp}" opacity="0.45"/>
      <ellipse cx="50" cy="50" rx="36.2" ry="42.2" fill="${N.skullInner}" stroke="${N.skullOuter}" stroke-width="${isBone ? 3.2 : 1.8}"/>`;

    if (isBone) {
      return `
        <ellipse cx="50" cy="50" rx="39" ry="44.5" fill="none" stroke="${N.skullOuter}" stroke-width="1.3"/>
        <ellipse cx="50" cy="50" rx="36.8" ry="42.3" fill="none" stroke="${N.wmRim}" stroke-width="2.1" stroke-dasharray="1.5 1.2" opacity="0.7"/>
        <ellipse cx="50" cy="50" rx="34.5" ry="40" fill="#060d1c" stroke="${N.skullOuter}" stroke-width="1.1"/>
        <path d="M44,8 Q50,5.5 56,8 Q54,12 50,10.5 Q46,12 44,8 Z" fill="#040812" stroke="${N.skullOuter}" stroke-width="0.6"/>
        <path d="M32,12 L34,14 L36,12 L38,14 M62,14 L64,12 L66,14 L68,12" fill="none" stroke="#040812" stroke-width="1.2"/>
        <g fill="#040812" stroke="${N.skullOuter}" stroke-width="0.45">
          <circle cx="19" cy="68" r="1.5"/><circle cx="22" cy="70" r="1.6"/><circle cx="18.5" cy="72" r="1.4"/>
          <circle cx="81" cy="68" r="1.5"/><circle cx="78" cy="70" r="1.6"/><circle cx="81.5" cy="72" r="1.4"/>
        </g>`;
    }

    if (id.includes('skull_lat')) return drawSkullLat(xrayPal(isTen));

    // SAGITTAL MIDLINE MRI (ALL 19 landmarks preserved at full detail + Style A soft rounded curves & thin borders!)
    if (id.includes('sag')) {
      return `
        <!-- Soft Rounded Head & Neck Profile -->
        <path d="M21,44 C19,17 37,7 57,7 C79,7 90,22 89,44 C88,58 81,68 75,76 L75,95 Q57,96 39,95 L37,79 Q26,77 24,70 Q24,65 25,63 Q20,61 21,57 Q15,54 18,49 Z" fill="${N.wm}" opacity="0.52" stroke="#5eead4" stroke-width="0.55"/>
        <!-- Soft Inner Cranial CSF Space -->
        <path d="M24,42 C23,19 39,11 58,11 C76,11 86,24 85,43 C84,55 76,62 67,63 Q57,61 46,48 Q34,47 24,42 Z" fill="${N.csf}" opacity="0.82"/>
        <!-- Puffy Cloud Rounded Sagittal Cortex -->
        <g${isTen ? ' filter="url(#rdVGlow)"' : ''}>
          <path d="M26,40 A7,7 0 0 1 30,27 A8,8 0 0 1 41,16 A9,9 0 0 1 56,12 A9,9 0 0 1 71,16 A8,8 0 0 1 82,28 A8,8 0 0 1 84,42 A7,7 0 0 1 72,53 C65,38 52,32 41,37 Q33,44 26,40 Z" fill="${N.gmL || N.gm}" stroke="${N.cortexRim}" stroke-width="0.65"/>
        </g>
        <!-- Inner White Matter & Cingulate Gyrus (5) -->
        <path d="M32,37 Q34,25 45,21 Q57,18 68,25 Q77,32 75,45 C68,43 64,33 52,30 C42,29 37,35 32,37 Z" fill="${N.wm}" stroke="${N.wmRim}" stroke-width="0.35" opacity="0.92"/>
        <!-- Soft Parieto-occipital Sulcus (19) & Calcarine Fissure (18) -->
        <path d="M77,25 Q73,34 69,42 M84,48 Q77,47 71,46" fill="none" stroke="${N.csf}" stroke-width="1.05" stroke-linecap="round" opacity="0.88"/>
        <!-- Corpus Callosum: Rostrum (1), Genu (2), Body (3), Splenium (4) -->
        <path d="M38,44 C34,40 35,34 43,32 C51,30 60,31 66,38 C67.5,40.5 64,42.5 61,40 C56,35 46,34.5 41.5,38.5 C39.5,40.5 40,43.5 38,44 Z" fill="${N.cc}" stroke="#ffffff" stroke-width="0.35"/>
        <!-- Lateral Ventricle & Fornix (6) -->
        <path d="M41,39 Q52,35 61,40 Q52,43 41,39 Z" fill="${N.csf}"/>
        <path d="M44,44 Q52,38 60,42" fill="none" stroke="${N.cc}" stroke-width="1.1" stroke-linecap="round" opacity="0.9"/>
        <!-- Pineal / Vein of Galen (17) -->
        <circle cx="65" cy="48" r="2.2" fill="#fde047" stroke="#ffffff" stroke-width="0.35"/>
        <!-- Optic Chiasm / Infundibulum (9) + Pituitary Adeno (7) & Neuro Bright Spot (8) -->
        <path d="M42,54 L42,60" stroke="${N.cc}" stroke-width="1.15" stroke-linecap="round"/>
        <ellipse cx="41" cy="61.8" rx="3.5" ry="2.5" fill="${N.putamen}"/>
        <circle cx="43.3" cy="61.8" r="1.15" fill="#ffffff"/>
        <!-- CSF Spinal Canal flanking Cord -->
        <path d="M48,76 L48,95 M57,76 L57,95" stroke="${N.csf}" stroke-width="1.6" stroke-linecap="round" opacity="0.85"/>
        <!-- Midbrain (10) + Pons (11 with pure Ida 2-dot eyes!) + Medulla (12) + Spinal Cord -->
        <path d="M49,53 C53,51 59,53 58.5,60 C63.5,64 63,74 56,77 L56,95 L49,95 L49,77 C45,73 45.5,62 49,53 Z" fill="${N.stem}" stroke="#ffffff" stroke-width="0.45"/>
        ${idaEyes(53.5, 68, 1.9, 1.05)}
        <!-- Soft Rounded 4th Ventricle (13) -->
        <path d="M58,65.5 Q63.5,70 58,74.5 Z" fill="${N.csf}" stroke="${N.csfStroke}" stroke-width="0.4" stroke-linejoin="round"/>
        <!-- Cerebellar Vermis (14) with Arbor Vitae + Tonsil (15) + Cisterna Magna (16) -->
        <path d="M62,62 C68,56 79,60 80,69 C81,77 73,83 65,81 C60,79 60,70 62,62 Z" fill="${N.cereb}" opacity="0.9"/>
        <path d="M64,70 L75,65 M64,70 L77,70 M64,70 L74,76 M70,68 L73,63 M71,72 L73,77" stroke="#ffffff" stroke-width="0.65" stroke-linecap="round" opacity="0.82"/>
        <!-- Rounded C1-C6 Vertebral Pillows + Soft Tongue/Oral Cavity -->
        ${[65,71,77,83,89,94].map(y => `<rect x="41" y="${y}" width="6" height="4.2" rx="1.8" fill="${N.cc}" opacity="0.82"/>`).join('')}
        <path d="M25,64 Q34,59 39,68 Q36,76 28,74 Z" fill="${N.wm}" opacity="0.68"/>`;
    }

    // CORONAL BRAIN MRI (Style A rounded)
    if (id.includes('cor')) {
      return `
        <path d="M15,56 C13,21 28,9 50,9 C72,9 87,21 85,56 L83,93 L17,93 Z" fill="${N.wm}" opacity="0.38" stroke="#5eead4" stroke-width="0.55" stroke-dasharray="2.4 2"/>
        ${buildScallopedBrain(N, { rx: 32, ry: 27, cy: 40, lobes: 6, sylvian: true })}
        <path d="M36,34 Q50,30 64,34 Q50,37 36,34 Z" fill="${N.cc}"/>
        <path d="M39,37 C43,36 49,37 49,43 L42,42 C39,41 38,38 39,37 Z M61,37 C57,36 51,37 51,43 L58,42 C61,41 62,38 61,37 Z" fill="${N.csf}" stroke="${N.csfStroke}" stroke-width="0.4"/>
        <rect x="49.1" y="45" width="1.8" height="7" rx="0.9" fill="${N.csf}"/>
        <ellipse cx="31" cy="45" rx="4.2" ry="5.8" fill="${N.putamen}" opacity="0.9"/>
        <ellipse cx="69" cy="45" rx="4.2" ry="5.8" fill="${N.putamen}" opacity="0.9"/>
        <ellipse cx="42.5" cy="48" rx="4.4" ry="5.2" fill="${N.thalamus}" opacity="0.92"/>
        <ellipse cx="57.5" cy="48" rx="4.4" ry="5.2" fill="${N.thalamus}" opacity="0.92"/>
        <ellipse cx="30.5" cy="61.5" rx="4.2" ry="2.8" fill="${N.thalamus}"/><ellipse cx="69.5" cy="61.5" rx="4.2" ry="2.8" fill="${N.thalamus}"/>
        <ellipse cx="50" cy="62" rx="4.2" ry="3.0" fill="${N.putamen}"/>
        <rect x="39" y="59" width="6" height="6" rx="2.5" fill="#38bdf8" fill-opacity="0.32" stroke="#7dd3fc" stroke-width="0.45"/>
        <rect x="55" y="59" width="6" height="6" rx="2.5" fill="#38bdf8" fill-opacity="0.32" stroke="#7dd3fc" stroke-width="0.45"/>
        <path d="M44,70 L56,70 L55,90 Q50,93 45,90 Z" fill="${N.stem}" opacity="0.92"/>
        ${idaEyes(50, 78.5, 2.2, 1.15)}`;
    }

    // AXIAL POSTERIOR FOSSA (Style A rounded + pure Ida eyes inside Pons!)
    if (id.includes('.pf') || id.includes('.bs')) {
      return `${skullFrame}${buildScallopedBrain(N, { rx: 31, ry: 36.5, cy: 48, lobes: 7, sylvian: false })}
        <circle cx="36" cy="18" r="4.8" fill="${N.csf}" stroke="${N.csfStroke}" stroke-width="0.45"/>
        <circle cx="64" cy="18" r="4.8" fill="${N.csf}" stroke="${N.csfStroke}" stroke-width="0.45"/>
        <path d="M19,56 Q29,51 39,47 Q40,50 38,52 Q29,56 21,60 Z M81,56 Q71,51 61,47 Q60,50 62,52 Q71,56 79,60 Z" fill="#bae6fd" opacity="0.65"/>
        <ellipse cx="50" cy="42" rx="7.5" ry="3" fill="${N.csf}" opacity="0.88"/>
        <circle cx="50" cy="42" r="1.7" fill="#fb7185"/>
        <ellipse cx="50" cy="51" rx="11.5" ry="8.8" fill="${N.stem}" stroke="#ffffff" stroke-width="0.5"/>
        ${idaEyes(50, 50.5, 3.2, 1.45)}
        <path d="M45.5,61 Q50,65.5 54.5,61 Q50,60 45.5,61 Z" fill="${N.csf}" stroke="${N.csfStroke}" stroke-width="0.45"/>
        <ellipse cx="34" cy="72" rx="14" ry="11" fill="${N.cereb}" opacity="0.86"/>
        <ellipse cx="66" cy="72" rx="14" ry="11" fill="${N.cereb}" opacity="0.86"/>
        <ellipse cx="50" cy="76" rx="5.2" ry="7.8" fill="${N.stem}" opacity="0.85"/>
        <g stroke="#ffffff" stroke-width="0.45" opacity="0.5" fill="none">
          <path d="M24,68 Q34,65 44,69 M23,72 Q34,70 45,73 M76,68 Q66,65 56,69 M77,72 Q66,70 55,73"/>
        </g>`;
    }

    // AXIAL SUPRASELLAR / MIDBRAIN (Style A rounded + pure Ida eyes inside Midbrain!)
    if (id.includes('.supra')) {
      return `${skullFrame}${buildScallopedBrain(N, { rx: 31, ry: 37, cy: 50, lobes: 7, sylvian: true })}
        <path d="M50,35 C53,41 59,41 63,44 C58,47 57,52 59,56 C54,53 46,53 41,56 C43,52 42,47 37,44 C41,41 47,41 50,35 Z" fill="${N.csf}" stroke="${N.csfStroke}" stroke-width="0.45"/>
        <path d="M41.5,54 C39.5,47.5 45.5,46.5 50,51 C54.5,46.5 60.5,47.5 58.5,54 C60.5,60.5 55,64.5 50,63.5 C45,64.5 39.5,60.5 41.5,54 Z" fill="${N.stem}" stroke="#ffffff" stroke-width="0.5"/>
        <circle cx="50" cy="60.2" r="1.1" fill="${N.csf}"/>
        ${idaEyes(50, 55.2, 2.8, 1.25)}`;
    }

    // AXIAL BODY OF LV / FLAIR (Style A rounded)
    if (id.includes('.lv') || isFlair) {
      return `${skullFrame}${buildScallopedBrain(N, { rx: 31, ry: 37, cy: 50, lobes: 7, sylvian: false })}
        <path d="M41,30 Q50,27 59,30 M41,70 Q50,73 59,70" fill="none" stroke="${N.cc}" stroke-width="2.0" stroke-linecap="round" opacity="0.82"/>
        <path d="M42.5,31.5 C45.8,36.5 46.8,43 46.8,50 C46.8,57 44.8,64.5 40,69.5 C44.8,65.5 49.2,60 49.4,50 C49.4,40 45.8,34.5 42.5,31.5 Z" fill="${N.csf}" stroke="${N.csfStroke}" stroke-width="0.5"/>
        <path d="M57.5,31.5 C54.2,36.5 53.2,43 53.2,50 C53.2,57 55.2,64.5 60,69.5 C55.2,65.5 50.8,60 50.6,50 C50.6,40 54.2,34.5 57.5,31.5 Z" fill="${N.csf}" stroke="${N.csfStroke}" stroke-width="0.5"/>`;
    }

    // AXIAL VERTEX (Style A rounded)
    if (id.includes('.vertex')) {
      return `${skullFrame}${buildScallopedBrain(N, { rx: 30, ry: 36, cy: 50, lobes: 7, sylvian: false })}
        <circle cx="50" cy="13" r="2.2" fill="#fb7185"/>
        <path d="M24,41 Q32,37 36,42 Q41,45 48,43 M76,41 Q68,37 64,42 Q59,45 52,43" fill="none" stroke="${N.csf}" stroke-width="1.8" stroke-linecap="round"/>`;
    }

    // DEFAULT: AXIAL BASAL GANGLIA / 3RD V (Locked-in Style A: Soft Rounded Jellybeans + Ultra-thin borders + Pure Ida eyes on Left Thalamus & Right Thalamus & Pineal!)
    return `${skullFrame}${buildScallopedBrain(N, { rx: 30.5, ry: 36.5, cy: 50, lobes: 7, sylvian: true })}
      <!-- Soft Rounded Insula Ribbons & External Capsule -->
      <path d="M23.5,41 C26.2,45 26.2,51 23.5,55 M76.5,41 C73.8,45 73.8,51 76.5,55" fill="none" stroke="${N.insula}" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M26.8,41.5 C29,46 29,51 26.8,55.5 M73.2,41.5 C71,46 71,51 73.2,55.5" fill="none" stroke="${N.ec}" stroke-width="1" stroke-linecap="round" opacity="0.82"/>
      <!-- Plump Jellybean Putamen + Rounded Globus Pallidus (ZERO sharp corners!) -->
      <path d="M30,42 C27.5,46 27.8,53.5 32.5,56.2 C35.2,57.5 37.5,54.5 38.2,49.5 C38.5,45 34.5,40.5 30,42 Z" fill="${N.putamen}" opacity="0.95"/>
      <ellipse cx="35.6" cy="49.5" rx="3.1" ry="4.5" transform="rotate(-10 35.6 49.5)" fill="${N.gp}" opacity="0.95"/>
      <path d="M70,42 C72.5,46 72.2,53.5 67.5,56.2 C64.8,57.5 62.5,54.5 61.8,49.5 C61.5,45 65.5,40.5 70,42 Z" fill="${N.putamen}" opacity="0.95"/>
      <ellipse cx="64.4" cy="49.5" rx="3.1" ry="4.5" transform="rotate(10 64.4 49.5)" fill="${N.gp}" opacity="0.95"/>
      <!-- Smooth Silk-Curved Internal Capsule -->
      <path d="M37,39 Q42.5,48.5 37,58.5 M63,39 Q57.5,48.5 63,58.5" fill="none" stroke="${N.ic}" stroke-width="2.1" stroke-linecap="round" opacity="0.94"/>
      <!-- Plump Rounded Caudate Heads -->
      <ellipse cx="41" cy="37" rx="3.3" ry="5.2" transform="rotate(-16 41 37)" fill="${N.caudate}"/>
      <ellipse cx="59" cy="37" rx="3.3" ry="5.2" transform="rotate(16 59 37)" fill="${N.caudate}"/>
      <!-- Plump Jellybean Thalami — Each bean gets its OWN complete pair of pure Ida 2-dot eyes (like Alveole twin lungs, NO mouth, NO highlight!) -->
      <ellipse cx="44.2" cy="56.5" rx="4.7" ry="6.8" fill="${N.thalamus}"/>
      <ellipse cx="55.8" cy="56.5" rx="4.7" ry="6.8" fill="${N.thalamus}"/>
      ${idaEyes(44.2, 56.2, 1.45, 0.85) + idaEyes(55.8, 56.2, 1.45, 0.85)}
      <!-- Soft Rounded Butterfly Frontal Horns + 3rd V + Rounded Droplet Occipital Horns -->
      <path d="M49.2,33.5 C45.5,29.5 40.5,28.5 39,31.2 C38,33.5 42.5,38 48.8,42 C49.4,42.3 49.5,38 49.2,33.5 Z" fill="${N.csf}" stroke="${N.csfStroke}" stroke-width="0.45"/>
      <path d="M50.8,33.5 C54.5,29.5 59.5,28.5 61,31.2 C62,33.5 57.5,38 51.2,42 C50.6,42.3 50.5,38 50.8,33.5 Z" fill="${N.csf}" stroke="${N.csfStroke}" stroke-width="0.45"/>
      <rect x="49" y="50" width="2" height="10.5" rx="1" fill="${N.csf}" stroke="${N.csfStroke}" stroke-width="0.4"/>
      <path d="M41.5,65.5 C43.5,64.2 45.8,66 44.6,68.2 L40.5,73.8 C39,75.5 36.2,74.2 37.2,72 Z" fill="${N.csf}" stroke="${N.csfStroke}" stroke-width="0.45"/>
      <path d="M58.5,65.5 C56.5,64.2 54.2,66 55.4,68.2 L59.5,73.8 C61,75.5 63.8,74.2 62.8,72 Z" fill="${N.csf}" stroke="${N.csfStroke}" stroke-width="0.45"/>
      <circle cx="40.5" cy="70.5" r="1.4" fill="#fde047"/><circle cx="59.5" cy="70.5" r="1.4" fill="#fde047"/>
      <!-- Cute Pineal Buddy with pure Ida 2-dot eyes (NO mouth, NO highlight!) -->
      <circle cx="50" cy="67" r="3.1" fill="#fde047" stroke="#ffffff" stroke-width="0.4"/>
      ${idaEyes(50, 67, 1.05, 0.58)}
      ${isDwi ? '<text x="50" y="96" text-anchor="middle" fill="#fde047" font-size="3.2" font-weight="800">DWI · Restricted Diffusion = Bright White</text>' : ''}`;
  }

  /* ============================================================================
   * DETAILED VECTOR X-RAY BONE MODULES (Normalized to 100x100)
   * ============================================================================ */
  function drawRibcagePA(P, isHeartFocus, isAp) {
    const ribs = [
      { y1: 21, y2: 24, rx: 22 }, { y1: 26, y2: 30, rx: 27 }, { y1: 31, y2: 37, rx: 31 },
      { y1: 37, y2: 44, rx: 33 }, { y1: 43, y2: 51, rx: 34 }, { y1: 49, y2: 58, rx: 34 },
      { y1: 55, y2: 65, rx: 32 }, { y1: 61, y2: 71, rx: 29 }, { y1: 67, y2: 75, rx: 24 }
    ];
    const hw = isAp ? 21 : 17;
    return `
      <path d="M39,2 L39,10 Q20,13 8,22 L2,40 L2,98 L16,98 L16,52 L20,98 L80,98 L84,52 L84,98 L98,98 L98,40 L92,22 Q80,13 61,10 L61,2 Z" fill="${P.soft}" stroke="${P.softStroke}" stroke-opacity="0.28" stroke-width="0.6"/>
      <path d="M46,18 C27,18 16,36 16,74 Q32,68 47,73 Z" fill="${P.lung}" opacity="0.88"/>
      <path d="M54,18 C73,18 84,36 84,74 Q68,69 53,74 Z" fill="${P.lung}" opacity="0.88"/>
      <path d="M14,22 L24,24 L18,46 L11,36 Z M86,22 L76,24 L82,46 L89,36 Z" fill="${P.boneDeep}" opacity="0.35"/>
      <path d="M11,22 C16,22 18,28 14,32 L7,44 L2,40 L8,26 Z M89,22 C84,22 82,28 86,32 L93,44 L98,40 L92,26 Z" fill="${P.boneMid}" stroke="${P.cortex}" stroke-width="0.45"/>
      ${[5,10,15,20,25,30,35,40,45,50,55,60,65,70,75,81,87,93].map(y => `<rect x="46.2" y="${y}" width="7.6" height="3.8" rx="1" fill="${P.boneMid}" opacity="0.65"/>`).join('')}
      ${ribs.map((r, i) => `
        <path d="M46,${r.y1} C${46 - r.rx * 0.65},${r.y1 - 2} ${50 - r.rx},${r.y1 + 4} ${50 - r.rx},${r.y2} C${50 - r.rx},${r.y2 + 4.5} ${46 - r.rx * 0.45},${r.y2 + 5} ${i < 6 ? 46 : 44 - (i - 5) * 3},${r.y2 + (i < 6 ? 2 : 5)}" fill="none" stroke="${P.bone}" stroke-width="${i < 7 ? 2.2 : 1.8}" stroke-linecap="round" opacity="0.82"/>
        <path d="M54,${r.y1} C${54 + r.rx * 0.65},${r.y1 - 2} ${50 + r.rx},${r.y1 + 4} ${50 + r.rx},${r.y2} C${50 + r.rx},${r.y2 + 4.5} ${54 + r.rx * 0.45},${r.y2 + 5} ${i < 6 ? 54 : 56 + (i - 5) * 3},${r.y2 + (i < 6 ? 2 : 5)}" fill="none" stroke="${P.bone}" stroke-width="${i < 7 ? 2.2 : 1.8}" stroke-linecap="round" opacity="0.82"/>
      `).join('')}
      <path d="M46,18 Q34,13 15,20 M54,18 Q66,13 85,20" fill="none" stroke="${P.cortex}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M45.5,18 L54.5,18 L53,26 L53.2,54 L50,60 L46.8,54 L47,26 Z" fill="${P.bone}" opacity="0.72" stroke="${P.cortex}" stroke-width="0.4"/>
      <path d="M50,6 L50,31 L43,37 M50,31 L57,37" stroke="${P.cavity}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M50,6 L50,31 L43,37 M50,31 L57,37" stroke="${P.organ1}" stroke-width="0.7" fill="none" opacity="0.75"/>
      <path d="M45,28 C40,36 36,48 37,65 C44,73 ${50 + hw},73 ${52 + hw},60 C${50 + hw},47 60,34 56,28 Z" fill="${isHeartFocus ? P.organ2 : P.boneDeep}" opacity="${isHeartFocus ? 0.68 : 0.45}" stroke="${isHeartFocus ? '#ffe4e6' : P.boneMid}" stroke-width="0.7"/>
      <path d="M14,77 Q30,68 48,74 Q70,71 86,79 L86,98 L14,98 Z" fill="${P.soft}" opacity="0.72"/>
      <path d="M14,77 Q30,68 48,74 Q70,71 86,79" fill="none" stroke="${P.organ1}" stroke-width="0.9" opacity="0.75"/>
      <ellipse cx="70" cy="82" rx="6.5" ry="3.5" fill="${P.cavity}" stroke="${P.organ3}" stroke-width="0.45"/>`;
  }

  function drawSkullAP(P) {
    return `
      <path d="M32,96 L32,74 Q24,62 22,46 Q18,46 18,40 Q18,34 23,34 Q24,10 50,8 Q76,10 77,34 Q82,34 82,40 Q82,46 78,46 Q76,62 68,74 L68,96 Z" fill="${P.soft}" stroke="${P.softStroke}" stroke-opacity="0.28" stroke-width="0.6"/>
      ${[76,82,88,94].map(y => `<rect x="42" y="${y}" width="16" height="4.4" rx="1.5" fill="${P.boneMid}" stroke="${P.cortex}" stroke-width="0.35"/>`).join('')}
      <path d="M27,42 C26,18 35,11 50,11 C65,11 74,18 73,42 C74,48 72,54 68,57 L66,68 Q58,77 50,77 Q42,77 34,68 L32,57 C28,54 26,48 27,42 Z" fill="${P.bone}" stroke="${P.cortex}" stroke-width="0.9"/>
      <ellipse cx="39" cy="43" rx="7.5" ry="6.2" fill="${P.cavity}" stroke="${P.boneDeep}" stroke-width="1"/>
      <ellipse cx="61" cy="43" rx="7.5" ry="6.2" fill="${P.cavity}" stroke="${P.boneDeep}" stroke-width="1"/>
      <path d="M50,45 L46.5,55 Q50,57 53.5,55 Z" fill="${P.cavity}"/>
      <line x1="50" y1="45" x2="50" y2="56" stroke="${P.bone}" stroke-width="0.9"/>
      <rect x="40" y="61" width="20" height="7" rx="2.5" fill="${P.cortex}" stroke="${P.boneDeep}" stroke-width="0.6"/>
      <line x1="40" y1="64.5" x2="60" y2="64.5" stroke="${P.cavity}" stroke-width="0.8"/>`;
  }

  function drawSkullLat(P) {
    return `
      <path d="M26,96 L28,74 Q14,62 14,42 C14,16 32,8 52,8 C72,8 82,22 82,38 L88,48 L82,53 L83,60 L79,64 L78,74 Q66,78 58,76 L58,96 Z" fill="${P.soft}" stroke="${P.softStroke}" stroke-opacity="0.28" stroke-width="0.6"/>
      ${[66,72,78,84,90].map((y, i) => `
        <rect x="${42 - i * 0.4}" y="${y}" width="11" height="4.6" rx="1.2" fill="${P.boneMid}" stroke="${P.cortex}" stroke-width="0.35"/>
        <path d="M${42 - i * 0.4},${y + 1.5} L${33 - i * 0.5},${y + 3.5} L${42 - i * 0.4},${y + 4.2} Z" fill="${P.boneDeep}"/>
      `).join('')}
      <path d="M20,44 C19,20 34,12 52,12 C69,12 78,22 77,38 L82,47 L75,49 L76,58 L62,58 L60,68 L74,69 Q74,74 66,74 L53,70 L53,61 L44,61 C31,61 21,54 20,44 Z" fill="${P.bone}" stroke="${P.cortex}" stroke-width="0.9"/>
      <ellipse cx="46" cy="36" rx="22" ry="18" fill="${P.boneMid}" opacity="0.5"/>
      <path d="M51,46 Q55,51 59,46" fill="none" stroke="${P.cortex}" stroke-width="1.2"/>
      <ellipse cx="70" cy="43" rx="4.5" ry="5.5" fill="${P.cavity}" stroke="${P.boneDeep}" stroke-width="0.8"/>
      <rect x="65" y="59" width="11" height="7" rx="1.5" fill="${P.cortex}" stroke="${P.boneDeep}" stroke-width="0.5"/>`;
  }

  function drawHandPA(P) {
    const fingers = [
      { bx: 34, by: 53, tx: 22, ty: 24, w: 3.1 }, { bx: 42, by: 50, tx: 36, ty: 15, w: 3.3 },
      { bx: 50, by: 49, tx: 49, ty: 10, w: 3.6 }, { bx: 58, by: 51, tx: 63, ty: 16, w: 3.4 },
      { bx: 65, by: 60, tx: 81, ty: 37, w: 3.7 }
    ];
    return `
      <path d="M35,98 L34,74 L24,52 L17,24 Q18,18 24,20 L31,42 L32,14 Q36,9 40,14 L43,39 L45,9 Q50,5 54,10 L55,39 L60,15 Q65,11 68,17 L64,45 L78,33 Q84,32 85,38 L70,63 L64,76 L65,98 Z" fill="${P.soft}" stroke="${P.softStroke}" stroke-opacity="0.3" stroke-width="0.6"/>
      <path d="M37,98 L39,77 Q42,74 45,77 L44,98 Z M48,98 L48,76 Q55,72 62,76 L61,98 Z" fill="${P.bone}" stroke="${P.cortex}" stroke-width="0.5"/>
      <g fill="${P.boneMid}" stroke="${P.cortex}" stroke-width="0.45">
        <circle cx="40" cy="70" r="3.2"/><ellipse cx="47.5" cy="70" rx="3.8" ry="3"/><ellipse cx="56" cy="70.5" rx="4.2" ry="3.2"/>
        <ellipse cx="38.5" cy="63.5" rx="3.5" ry="3"/><ellipse cx="46.5" cy="63" rx="4" ry="3.4"/><circle cx="53.5" cy="63.5" r="2.8"/><ellipse cx="60" cy="64" rx="3.5" ry="2.8"/>
      </g>
      ${fingers.map((f, idx) => {
        const mx = f.bx + (f.tx - f.bx) * 0.42, my = f.by + (f.ty - f.by) * 0.42;
        const px = f.bx + (f.tx - f.bx) * 0.72, py = f.by + (f.ty - f.by) * 0.72;
        const cx0 = 39 + idx * 5.2, cy0 = 61 + (idx === 4 ? 2 : 0);
        return `<line x1="${cx0}" y1="${cy0}" x2="${f.bx}" y2="${f.by}" stroke="${P.bone}" stroke-width="${f.w}" stroke-linecap="round"/>
          <line x1="${f.bx}" y1="${f.by - 1.5}" x2="${mx}" y2="${my}" stroke="${P.bone}" stroke-width="${f.w * 0.88}" stroke-linecap="round"/>
          <line x1="${mx}" y1="${my - 1.2}" x2="${px}" y2="${py}" stroke="${P.bone}" stroke-width="${f.w * 0.76}" stroke-linecap="round"/>
          <line x1="${px}" y1="${py - 1}" x2="${f.tx}" y2="${f.ty}" stroke="${P.cortex}" stroke-width="${f.w * 0.65}" stroke-linecap="round"/>`;
      }).join('')}`;
  }

  function drawPelvisAP(P) {
    return `
      <path d="M16,2 C10,24 8,54 11,98 L45,98 L48,68 L52,68 L55,98 L89,98 C92,54 90,24 84,2 Z" fill="${P.soft}" stroke="${P.softStroke}" stroke-opacity="0.28" stroke-width="0.6"/>
      ${[6,14,22].map(y => `<rect x="43" y="${y}" width="14" height="6" rx="1.5" fill="${P.boneMid}" stroke="${P.cortex}" stroke-width="0.4"/>`).join('')}
      <path d="M44,32 C32,16 14,18 16,38 C18,52 26,62 32,68 L48,66 L48,54 L39,50 Z" fill="${P.bone}" stroke="${P.cortex}" stroke-width="0.8"/>
      <path d="M56,32 C68,16 86,18 84,38 C82,52 74,62 68,68 L52,66 L52,54 L61,50 Z" fill="${P.bone}" stroke="${P.cortex}" stroke-width="0.8"/>
      <path d="M42,29 L58,29 L54,52 L50,56 L46,52 Z" fill="${P.boneMid}" stroke="${P.cortex}" stroke-width="0.6"/>
      <ellipse cx="50" cy="49" rx="14" ry="10" fill="${P.cavity}" opacity="0.72"/>
      <ellipse cx="38" cy="61" rx="5.5" ry="4.2" fill="${P.cavity}" stroke="${P.bone}" stroke-width="1.8"/>
      <ellipse cx="62" cy="61" rx="5.5" ry="4.2" fill="${P.cavity}" stroke="${P.bone}" stroke-width="1.8"/>
      <circle cx="29" cy="57" r="6.2" fill="${P.cortex}" stroke="${P.boneDeep}" stroke-width="0.7"/>
      <path d="M26,61 L16,67 C13,69 13,75 17,77 L21,98 L31,98 L28,74 L33,64 Z" fill="${P.bone}" stroke="${P.cortex}" stroke-width="0.7"/>
      <circle cx="71" cy="57" r="6.2" fill="${P.cortex}" stroke="${P.boneDeep}" stroke-width="0.7"/>
      <path d="M74,61 L84,67 C87,69 87,75 83,77 L79,98 L69,98 L72,74 L67,64 Z" fill="${P.bone}" stroke="${P.cortex}" stroke-width="0.7"/>`;
  }

  function drawKnee(P, isLat) {
    if (isLat) {
      return `
        <path d="M26,2 L46,44 Q58,52 54,62 L44,98 L74,98 L78,56 Q80,44 70,32 L54,2 Z" fill="${P.soft}" stroke="${P.softStroke}" stroke-opacity="0.28" stroke-width="0.6"/>
        <path d="M36,2 L52,38 C56,46 52,54 44,52 C37,51 34,44 37,37 L24,2 Z" fill="${P.bone}" stroke="${P.cortex}" stroke-width="0.8"/>
        <ellipse cx="64" cy="46" rx="4.8" ry="8.5" transform="rotate(-10 64 46)" fill="${P.cortex}" stroke="${P.boneDeep}" stroke-width="0.7"/>
        <path d="M40,56 L62,56 Q65,64 60,72 L58,98 L45,98 L45,68 Q39,62 40,56 Z" fill="${P.bone}" stroke="${P.cortex}" stroke-width="0.8"/>
        <path d="M38,63 C35,63 34,68 37,71 L37,98 L42,98 L42,67 Z" fill="${P.boneMid}" stroke="${P.cortex}" stroke-width="0.5"/>`;
    }
    return `
      <path d="M28,2 L31,46 Q29,56 32,98 L68,98 Q71,56 69,46 L72,2 Z" fill="${P.soft}" stroke="${P.softStroke}" stroke-opacity="0.28" stroke-width="0.6"/>
      <path d="M41,2 L59,2 L61,32 C66,38 66,47 58,47 L52,45 L48,45 L42,47 C34,47 34,38 39,32 Z" fill="${P.bone}" stroke="${P.cortex}" stroke-width="0.8"/>
      <ellipse cx="50" cy="36" rx="8.5" ry="9.5" fill="${P.cortex}" opacity="0.45" stroke="${P.cortex}" stroke-width="0.7"/>
      <path d="M36,52 L64,52 C65,58 61,62 58,66 L57,98 L43,98 L42,66 C39,62 35,58 36,52 Z" fill="${P.bone}" stroke="${P.cortex}" stroke-width="0.8"/>
      <path d="M64,58 C68,58 69,64 66,67 L66,98 L61,98 L61,65 Z" fill="${P.boneMid}" stroke="${P.cortex}" stroke-width="0.55"/>`;
  }

  function drawElbow(P, isLat) {
    if (isLat) {
      return `
        <path d="M18,4 L42,4 L44,50 L96,52 L96,78 L26,78 Q16,76 16,64 Z" fill="${P.soft}" stroke="${P.softStroke}" stroke-opacity="0.28" stroke-width="0.6"/>
        <path d="M24,4 L36,4 L36,52 C38,59 33,65 27,63 C22,61 22,55 24,50 Z" fill="${P.bone}" stroke="${P.cortex}" stroke-width="0.8"/>
        <path d="M22,66 C22,72 28,74 36,73 L96,71 L96,65 L39,65 Q34,64 33,59 L26,61 Z" fill="${P.bone}" stroke="${P.cortex}" stroke-width="0.8"/>
        <path d="M40,56 C40,53 45,53 46,56 L96,57 L96,62 L46,61 C44,62 40,60 40,56 Z" fill="${P.boneMid}" stroke="${P.cortex}" stroke-width="0.65"/>`;
    }
    return `
      <path d="M30,2 L32,48 L30,98 L70,98 L68,48 L70,2 Z" fill="${P.soft}" stroke="${P.softStroke}" stroke-opacity="0.28" stroke-width="0.6"/>
      <path d="M42,2 L58,2 L60,34 L65,44 L56,48 L44,48 L35,44 L40,34 Z" fill="${P.bone}" stroke="${P.cortex}" stroke-width="0.8"/>
      <path d="M39,51 L50,51 L48,98 L39,98 Z" fill="${P.bone}" stroke="${P.cortex}" stroke-width="0.7"/>
      <path d="M53,52 C53,49 62,49 62,53 L60,60 L62,98 L54,98 L55,60 Z" fill="${P.boneMid}" stroke="${P.cortex}" stroke-width="0.65"/>`;
  }

  function drawFootAnkle(P, isLat) {
    if (isLat) {
      return `
        <path d="M18,4 L42,4 L44,44 L86,68 Q94,74 90,80 L24,84 Q12,82 14,68 L18,44 Z" fill="${P.soft}" stroke="${P.softStroke}" stroke-opacity="0.28" stroke-width="0.6"/>
        <path d="M23,4 L37,4 L38,48 L24,48 Z" fill="${P.bone}" stroke="${P.cortex}" stroke-width="0.7"/>
        <path d="M20,4 L24,4 L25,52 L20,52 Z" fill="${P.boneMid}" opacity="0.85"/>
        <ellipse cx="34" cy="54" rx="9" ry="5.5" fill="${P.cortex}" stroke="${P.boneDeep}" stroke-width="0.6"/>
        <path d="M18,62 C16,70 22,78 34,76 L46,72 L44,61 Z" fill="${P.bone}" stroke="${P.cortex}" stroke-width="0.7"/>
        <rect x="44" y="55" width="11" height="14" rx="3" fill="${P.boneMid}" stroke="${P.cortex}" stroke-width="0.5"/>
        <path d="M56,59 L76,68 L74,73 L55,67 Z" fill="${P.bone}" stroke="${P.cortex}" stroke-width="0.6"/>
        <path d="M77,69 L88,74 L86,77 L76,73 Z" fill="${P.cortex}"/>`;
    }
    const toes = [34, 42, 50, 58, 66];
    return `
      <path d="M32,96 L28,60 L26,22 Q32,10 42,14 Q52,12 62,18 Q72,22 72,38 L68,66 L66,96 Z" fill="${P.soft}" stroke="${P.softStroke}" stroke-opacity="0.28" stroke-width="0.6"/>
      <path d="M36,92 L62,92 L64,66 L34,66 Z" fill="${P.boneMid}" stroke="${P.cortex}" stroke-width="0.6"/>
      ${toes.map((x, i) => `
        <line x1="${x}" y1="64" x2="${x}" y2="${34 + i * 2}" stroke="${P.bone}" stroke-width="${i === 0 ? 4.4 : 2.8}" stroke-linecap="round"/>
        <line x1="${x}" y1="${31 + i * 2}" x2="${x}" y2="${22 + i * 2.5}" stroke="${P.cortex}" stroke-width="${i === 0 ? 4 : 2.3}" stroke-linecap="round"/>
        <line x1="${x}" y1="${19 + i * 2.5}" x2="${x}" y2="${15 + i * 2.5}" stroke="${P.cortex}" stroke-width="${i === 0 ? 3.5 : 2}" stroke-linecap="round"/>
      `).join('')}`;
  }

  function drawShoulderAP(P) {
    return `
      <path d="M4,4 L64,4 Q86,10 92,34 L92,96 L64,96 L64,54 L60,96 L4,96 Z" fill="${P.soft}" stroke="${P.softStroke}" stroke-opacity="0.28" stroke-width="0.6"/>
      ${[22,34,46,58,70].map(y => `<path d="M4,${y} Q34,${y - 4} 50,${y + 8}" fill="none" stroke="${P.boneDeep}" stroke-width="2.4" opacity="0.55"/>`).join('')}
      <path d="M26,28 L64,30 L56,64 L32,74 Z" fill="${P.boneMid}" opacity="0.65" stroke="${P.cortex}" stroke-width="0.6"/>
      <path d="M6,20 Q36,12 68,20 L74,24" fill="none" stroke="${P.cortex}" stroke-width="3.6" stroke-linecap="round"/>
      <ellipse cx="56" cy="30" rx="4" ry="3" fill="${P.cortex}"/>
      <circle cx="72" cy="40" r="10.5" fill="${P.cortex}" stroke="${P.boneDeep}" stroke-width="0.8"/>
      <path d="M64,46 L82,44 L84,96 L68,96 Z" fill="${P.bone}" stroke="${P.cortex}" stroke-width="0.8"/>`;
  }

  /* ============================================================================
   * ULTRA-DETAILED SPINE ANATOMY RENDERER — STYLE A (Soft Kawaii-Ida)
   * All 17 Spine Views (Cervical / Thoracic / Lumbar · XR / CT / MRI / Myelo)
   * 1:1 mapped to S coordinates in raydieData.js + TEN / Film Grayscale support!
   * ============================================================================ */
  function spinePal(isTen, isMri) {
    return isTen ? {
      isTen: true,
      soft: '#142748', softStroke: '#5eead4',
      bone: isMri ? '#bae6fd' : 'url(#rdPastelL)',
      boneAlt: isMri ? '#c4b5fd' : 'url(#rdPastelR)',
      bonePost: '#a5d8ff',
      boneRim: '#ffffff',
      endplate: '#38bdf8',
      disc: '#f5d0fe',
      discRim: '#e879f9',
      nucleus: isMri ? '#f0f9ff' : '#fbcfe8',
      canal: isMri ? '#dff6ff' : '#0a162e',
      canalRim: '#5eead4',
      cord: '#6ee7b7',
      cordGm: '#fda4af',
      nerve: '#fde047',
      fat: '#fef3c7',
      lig: '#475569',
      va: '#fb7185',
      air: '#081226'
    } : {
      isTen: false,
      soft: 'url(#rdGraySoft)', softStroke: '#475569',
      bone: isMri ? 'url(#rdGrayOrganDeep)' : 'url(#rdGrayBone)',
      boneAlt: isMri ? '#566173' : 'url(#rdGrayBoneAlt)',
      bonePost: isMri ? '#475569' : '#b8c4d4',
      boneRim: isMri ? '#94a3b8' : '#f8fafc',
      endplate: '#334155',
      disc: isMri ? '#334155' : '#263040',
      discRim: '#475569',
      nucleus: isMri ? '#e2e8f0' : '#475569',
      canal: isMri ? '#f1f5f9' : '#090d14',
      canalRim: isMri ? '#ffffff' : '#475569',
      cord: '#4b5563',
      cordGm: '#334155',
      nerve: '#94a3b8',
      fat: '#cbd5e1',
      lig: '#1e293b',
      va: '#090d14',
      air: '#06090f'
    };
  }

  function drawSpineView(v, isTen) {
    const id = v.id;
    const isMri = v.mod.startsWith('MRI');
    const S = spinePal(isTen, isMri);
    const glow = isTen ? ' filter="url(#rdVGlow)"' : '';

    // 1. C-SPINE LATERAL XR (7 C-vertebrae lordosis + 4 alignment lines + prevertebral soft tissue)
    if (id === 'spine.xr.c_lat') {
      const cLevels = [
        { y: 20, x: 31.5, w: 14.5, h: 8.5, sp: 69, lbl: 'C2' },
        { y: 31, x: 30.5, w: 15.0, h: 8.2, sp: 68, lbl: 'C3' },
        { y: 42, x: 29.8, w: 15.4, h: 8.2, sp: 69, lbl: 'C4' },
        { y: 53, x: 29.8, w: 15.6, h: 8.2, sp: 70, lbl: 'C5' },
        { y: 64, x: 30.6, w: 16.0, h: 8.4, sp: 72, lbl: 'C6' },
        { y: 75.5, x: 32.0, w: 16.6, h: 8.8, sp: 79, lbl: 'C7' }
      ];
      return `
        <!-- Soft Neck & Prevertebral Soft Tissue Silhouette (S#11 at 22,40) -->
        <path d="M18,6 C20,18 22,28 21,42 C18,54 15,72 14,94 L86,94 C86,70 83,44 79,22 C76,12 72,6 66,6 Z" fill="${S.soft}" opacity="0.48" stroke="${S.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <!-- Tracheal Air Shadow Anterior to Prevertebral Space -->
        <path d="M16,44 C17,60 16,76 15,93 L22,93 C23,76 24,60 23,44 Z" fill="${S.air}" opacity="0.72"/>
        <!-- Subtle Skull Base / Occiput above C1 -->
        <path d="M38,4 Q54,6 70,4 L70,8 Q54,10 38,8 Z" fill="${S.bonePost}" opacity="0.65"/>

        <g${glow}>
          <!-- C1 Anterior Arch (S#1 at 28,12) & Posterior Arch -->
          <rect x="25.5" y="9.2" width="4.4" height="5.8" rx="2.2" fill="${S.bone}" stroke="${S.boneRim}" stroke-width="0.5"/>
          <path d="M46,11.5 C54,11 63,11.5 67,13.5 C68,15.5 65,17 59,16.5 L46,15.5 Z" fill="${S.bonePost}" stroke="${S.boneRim}" stroke-width="0.45"/>
          <!-- Atlanto-Dental Interval (S#3 at 31,13) -->
          <rect x="30.0" y="9.6" width="2.2" height="5.4" rx="0.9" fill="${S.canal}" stroke="${S.canalRim}" stroke-width="0.35"/>
          <!-- Dens / Odontoid Process (S#2 at 35,14) rising smoothly from C2 Body (S#4 at 38,22) -->
          <path d="M32.6,21.5 L32.6,12.5 C32.6,9.5 38.2,9.5 38.2,12.5 L39.2,20.5 Z" fill="${S.bone}" stroke="${S.boneRim}" stroke-width="0.5"/>

          <!-- C2-C7 Plump Rounded Vertebral Bodies + Discs + Articular Pillars + Spinous Processes -->
          ${cLevels.map((c, idx) => `
            <!-- Intervertebral Disc (S#12 at 38,55) -->
            ${idx > 0 ? `<rect x="${c.x + 1.0}" y="${c.y - 2.6}" width="${c.w - 2.0}" height="2.4" rx="1.2" fill="${S.disc}" stroke="${S.discRim}" stroke-width="0.3" opacity="0.88"/>` : ''}
            <!-- Articular Pillar / Facet Joint (S#9 at 52,45) -->
            <rect x="${c.x + c.w + 1.2}" y="${c.y + 0.5}" width="10.2" height="7.2" rx="3.2" fill="${S.bonePost}" stroke="${S.boneRim}" stroke-width="0.4" opacity="0.92"/>
            <line x1="${c.x + c.w + 2.5}" y1="${c.y + 7.2}" x2="${c.x + c.w + 10.5}" y2="${c.y + 3.8}" stroke="${S.canal}" stroke-width="0.65" opacity="0.7"/>
            <!-- Spinous Process (S#10 C7 Vertebra Prominens at 78,85) -->
            <path d="M${c.x + c.w + 11.0},${c.y + 2.2} L${c.sp},${c.y + (idx === 5 ? 8.2 : 5.2)} C${c.sp + 2.2},${c.y + (idx === 5 ? 10.2 : 6.8)} ${c.sp - 0.5},${c.y + (idx === 5 ? 11.4 : 8.2)} ${c.sp - 3.2},${c.y + (idx === 5 ? 10.0 : 7.4)} L${c.x + c.w + 10.6},${c.y + 6.4} Z" fill="${S.boneAlt}" stroke="${S.boneRim}" stroke-width="0.4"/>
            <!-- Plump Vertebral Body -->
            <rect x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}" rx="2.8" fill="${S.bone}" stroke="${S.boneRim}" stroke-width="0.55"/>
          `).join('')}
        </g>

        <!-- Pure Ida 2-dot eyes on C4 Vertebral Body -->
        ${idaEyes(37.5, 46.2, 2.0, 0.95)}

        <!-- The 4 Smooth C-Spine Alignment Lines (S#5, S#6, S#7, S#8) -->
        <g fill="none" stroke-linecap="round" stroke-dasharray="2.4 1.8" opacity="${isTen ? 0.85 : 0.65}">
          <!-- 1. Anterior Vertebral Line (S#5 at 30,50 & ALL S#13 at 28,60) -->
          <path d="M31,19 Q28.2,48 31.8,84" stroke="${isTen ? '#5eead4' : '#cbd5e1'}" stroke-width="0.7"/>
          <!-- 2. Posterior Vertebral Line (S#6 at 45,50) -->
          <path d="M46,19 Q44.2,48 48.6,84" stroke="${isTen ? '#7dd3fc' : '#cbd5e1'}" stroke-width="0.7"/>
          <!-- 3. Spinolaminar Line (S#7 at 58,50) -->
          <path d="M58.5,14 Q57.2,48 60.5,84" stroke="${isTen ? '#fde047' : '#cbd5e1'}" stroke-width="0.7"/>
          <!-- 4. Posterior Spinous Line (S#8 at 75,50) -->
          <path d="M70,15 Q73.5,48 81,86" stroke="${isTen ? '#fda4af' : '#cbd5e1'}" stroke-width="0.7"/>
        </g>`;
    }

    // 2. C-SPINE AP XR (Uncovertebral joints + Bodies + Midline Spinous + Trachea)
    if (id === 'spine.xr.c_ap') {
      const ys = [16, 28, 40, 52, 64, 76];
      return `
        <!-- Neck Soft Tissue Silhouette -->
        <path d="M22,4 L24,62 Q14,72 10,94 L90,94 Q86,72 76,62 L78,4 Z" fill="${S.soft}" opacity="0.46" stroke="${S.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Stacked Plump C3-T1 Vertebral Bodies + Uncinate Processes (S#1 at 38,45) -->
          ${ys.map((y, i) => `
            <!-- Lateral Articular Pillars / Transverse Processes -->
            <rect x="27" y="${y + 1.5}" width="46" height="6.8" rx="3.4" fill="${S.bonePost}" stroke="${S.boneRim}" stroke-width="0.4" opacity="0.82"/>
            <!-- Intervertebral Disc -->
            ${i > 0 ? `<rect x="37" y="${y - 2.6}" width="26" height="2.4" rx="1.2" fill="${S.disc}" opacity="0.82"/>` : ''}
            <!-- Vertebral Body with Cute Upward Uncinate Lips (S#1 Uncovertebral Joint) -->
            <path d="M36,${y + 1} C36,${y - 1.4} 38.8,${y - 1.6} 40,${y + 0.4} L60,${y + 0.4} C61.2,${y - 1.6} 64,${y - 1.4} 64,${y + 1} L64,${y + 7.4} C64,${y + 9.2} 62,${y + 9.5} 59,${y + 9.5} L41,${y + 9.5} C38,${y + 9.5} 36,${y + 9.2} 36,${y + 7.4} Z" fill="${S.bone}" stroke="${S.boneRim}" stroke-width="0.55"/>
            <!-- Midline Teardrop Spinous Process (S#3 at 50,55) -->
            <ellipse cx="50" cy="${y + 5.4}" rx="2.3" ry="3.4" fill="${S.boneAlt}" stroke="${S.boneRim}" stroke-width="0.4"/>
          `).join('')}
        </g>
        <!-- Translucent Trachea Air Column Overlying Midline (S#4 at 50,30) -->
        <rect x="45.2" y="8" width="9.6" height="40" rx="4.5" fill="${S.air}" fill-opacity="0.58" stroke="${isTen ? '#5eead4' : '#94a3b8'}" stroke-width="0.5" stroke-dasharray="2 1.6"/>
        ${idaEyes(50, 68.5, 2.3, 1.0)}`;
    }

    // 3. OPEN-MOUTH ODONTOID AP (C1-C2 Dens + Symmetric Lateral Masses + Atlantoaxial Joint)
    if (id === 'spine.xr.odontoid') {
      return `
        <!-- Soft Open-Mouth Framing (Maxillary Teeth Top + Mandibular Teeth Bottom) -->
        <path d="M14,14 Q50,24 86,14 L86,6 L14,6 Z" fill="${S.soft}" opacity="0.62" stroke="${S.softStroke}" stroke-width="0.45"/>
        <path d="M16,86 Q50,78 84,86 L84,94 L16,94 Z" fill="${S.soft}" opacity="0.62" stroke="${S.softStroke}" stroke-width="0.45"/>
        <!-- Cute Rounded Upper Teeth Silhouettes -->
        ${[32,39,46,53,60,67].map(tx => `<rect x="${tx - 2.6}" y="11" width="5.2" height="7" rx="2.2" fill="${S.bonePost}" opacity="0.45"/>`).join('')}
        <!-- Dark Open-Mouth Cavity Window -->
        <ellipse cx="50" cy="51" rx="38" ry="29" fill="${S.air}" opacity="0.65"/>

        <g${glow}>
          <!-- C1 Lateral Masses (S#2 at 30,45) — Flush with C2 Lateral Borders! -->
          <path d="M22,36 C26,33 35,34 38,37 L38,51 C35,53 24,53 20,50 C17.5,47 18.5,39 22,36 Z" fill="${S.bone}" stroke="${S.boneRim}" stroke-width="0.6"/>
          <path d="M78,36 C74,33 65,34 62,37 L62,51 C65,53 76,53 80,50 C82.5,47 81.5,39 78,36 Z" fill="${S.bone}" stroke="${S.boneRim}" stroke-width="0.6"/>
          <!-- C1 Transverse Processes -->
          <rect x="13" y="40" width="8" height="6.5" rx="3" fill="${S.bonePost}" stroke="${S.boneRim}" stroke-width="0.4"/>
          <rect x="79" y="40" width="8" height="6.5" rx="3" fill="${S.bonePost}" stroke="${S.boneRim}" stroke-width="0.4"/>
          <!-- Symmetric Lateral Atlanto-Dental Spaces (S#5 at 40,45) -->
          <rect x="38.5" y="37" width="4.8" height="14" rx="2" fill="${S.canal}" stroke="${S.canalRim}" stroke-width="0.35" opacity="0.85"/>
          <rect x="56.7" y="37" width="4.8" height="14" rx="2" fill="${S.canal}" stroke="${S.canalRim}" stroke-width="0.35" opacity="0.85"/>
          <!-- Atlantoaxial Joint Spaces (S#4 at 35,55) -->
          <path d="M22,53.5 Q30,55.5 39,54.5 M61,54.5 Q70,55.5 78,53.5" fill="none" stroke="${S.canalRim}" stroke-width="1.2" stroke-linecap="round" opacity="0.85"/>
          <!-- C2 Body (S#3 at 50,65) + Dens / Odontoid Peg (S#1 at 50,45) -->
          <path d="M43.8,54 L43.8,34.5 C43.8,27.5 56.2,27.5 56.2,34.5 L56.2,54 C64,54.5 74,55.5 76,59 L75,71 C74,75 68,77 50,77 C32,77 26,75 25,71 L24,59 C26,55.5 36,54.5 43.8,54 Z" fill="${S.bone}" stroke="${S.boneRim}" stroke-width="0.65"/>
          <!-- Subtle C2 Bifid Spinous Shadow -->
          <ellipse cx="50" cy="68" rx="4.2" ry="3.2" fill="${S.bonePost}" opacity="0.55"/>
        </g>
        <!-- Pure Ida 2-dot eyes right on the Dens! -->
        ${idaEyes(50, 38.5, 1.9, 0.95)}`;
    }

    // 4. C-SPINE OBLIQUE XR (Stacked Oval Neural Foramina + End-on Pedicles)
    if (id === 'spine.xr.c_obl') {
      const ys = [16, 30, 44, 58, 72];
      return `
        <path d="M20,6 L78,6 L76,94 L20,94 Z" fill="${S.soft}" opacity="0.42" stroke="${S.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          ${ys.map((y, i) => `
            <!-- Intervertebral Disc -->
            ${i > 0 ? `<rect x="26" y="${y - 3.2}" width="17" height="2.8" rx="1.4" fill="${S.disc}" opacity="0.85"/>` : ''}
            <!-- Anterior Vertebral Body (Oblique) -->
            <rect x="24" y="${y}" width="19" height="10.5" rx="3.2" fill="${S.bone}" stroke="${S.boneRim}" stroke-width="0.55"/>
            <!-- Posterior Lamina / Articular Pillar -->
            <path d="M55,${y - 1} L69,${y + 2} C73,${y + 4} 72,${y + 9} 68,${y + 10.5} L55,${y + 9} Z" fill="${S.bonePost}" stroke="${S.boneRim}" stroke-width="0.45"/>
            <!-- Oval Pedicle End-On (S#2 at 45,40) -->
            <ellipse cx="45" cy="${y + 9.5}" rx="3.8" ry="2.8" fill="${S.boneAlt}" stroke="${S.boneRim}" stroke-width="0.55"/>
            <!-- Open Oval Neural Foramen (S#1 at 50,50) with Golden Nerve Root Dot! -->
            <ellipse cx="50.5" cy="${y + 5.2}" rx="5.2" ry="3.9" fill="${S.canal}" stroke="${S.canalRim}" stroke-width="0.55"/>
            <circle cx="50.5" cy="${y + 5.2}" r="1.45" fill="${S.nerve}" opacity="0.9"/>
          `).join('')}
        </g>
        ${idaEyes(33.5, 49.2, 2.2, 1.0)}`;
    }

    // 5. T-SPINE AP XR (Owl-Eye Pedicles + Ribs + Paraspinal Line)
    if (id === 'spine.xr.t_ap') {
      const ys = [14, 28, 42, 56, 70];
      return `
        <!-- Paraspinal Soft Tissue Lines (S#6 at 35,55) -->
        <path d="M33.5,10 Q32.5,50 33.5,88 M66.5,10 Q67.5,50 66.5,88" fill="none" stroke="${isTen ? '#5eead4' : '#94a3b8'}" stroke-width="0.8" stroke-dasharray="2.4 1.8" opacity="0.75"/>
        <g${glow}>
          ${ys.map((y, i) => `
            <!-- Sweeping Posterior Ribs + Transverse Processes (S#4 at 30,40) -->
            <path d="M36,${y + 4.5} C26,${y + 2} 17,${y + 6} 10,${y + 14}" fill="none" stroke="${S.bonePost}" stroke-width="3.6" stroke-linecap="round" opacity="0.72"/>
            <path d="M64,${y + 4.5} C74,${y + 2} 83,${y + 6} 90,${y + 14}" fill="none" stroke="${S.bonePost}" stroke-width="3.6" stroke-linecap="round" opacity="0.72"/>
            <!-- Intervertebral Disc -->
            ${i > 0 ? `<rect x="38" y="${y - 2.6}" width="24" height="2.4" rx="1.2" fill="${S.disc}" opacity="0.82"/>` : ''}
            <!-- Thoracic Vertebral Body (S#2 at 50,45) -->
            <rect x="36.5" y="${y}" width="27" height="11.2" rx="3.2" fill="${S.bone}" stroke="${S.boneRim}" stroke-width="0.55"/>
            <!-- Lamina Butterfly Arch (S#5 at 45,50) -->
            <path d="M40,${y + 6.5} Q45,${y + 9.5} 50,${y + 8} Q55,${y + 9.5} 60,${y + 6.5}" fill="none" stroke="${S.boneRim}" stroke-width="0.45" opacity="0.6"/>
            <!-- Paired Owl-Eye Pedicles (S#1 at 40,40) -->
            <ellipse cx="40.5" cy="${y + 4.8}" rx="2.4" ry="3.2" fill="${S.canal}" stroke="${S.boneRim}" stroke-width="0.75"/>
            <ellipse cx="59.5" cy="${y + 4.8}" rx="2.4" ry="3.2" fill="${S.canal}" stroke="${S.boneRim}" stroke-width="0.75"/>
            <!-- Midline Spinous Process (S#3 at 50,48) -->
            <path d="M50,${y + 5.5} C51.8,${y + 7} 51.8,${y + 11.2} 50,${y + 12.2} C48.2,${y + 11.2} 48.2,${y + 7} 50,${y + 5.5} Z" fill="${S.boneAlt}" stroke="${S.boneRim}" stroke-width="0.4"/>
          `).join('')}
        </g>
        ${idaEyes(50, 32.5, 2.2, 0.95)}`;
    }

    // 6. L-SPINE LATERAL XR (L1-L5 + Sacrum + Discs + Foramina + Pars + Facets)
    if (id === 'spine.xr.l_lat') {
      const lvs = [
        { y: 12, x: 32.5, w: 18.0, h: 10.2, lbl: 'L1' },
        { y: 26, x: 31.0, w: 18.4, h: 10.4, lbl: 'L2' },
        { y: 40, x: 30.2, w: 18.8, h: 10.6, lbl: 'L3' },
        { y: 54, x: 31.0, w: 19.2, h: 10.6, lbl: 'L4' },
        { y: 68, x: 33.4, w: 19.2, h: 10.4, lbl: 'L5' }
      ];
      return `
        <path d="M22,4 L86,4 L86,95 L22,95 Q18,50 22,4 Z" fill="${S.soft}" opacity="0.42" stroke="${S.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Sacral Promontory & Curved Sacrum (S#8 at 45,82) -->
          <path d="M36.5,82 L55,81 C63,83 67,89 65,95 L49,95 C47,90 42,87 36.5,82 Z" fill="${S.boneAlt}" stroke="${S.boneRim}" stroke-width="0.55"/>
          <rect x="35.5" y="79" width="18" height="2.8" rx="1.4" fill="${S.disc}" opacity="0.86"/>

          ${lvs.map((l, idx) => `
            <!-- Intervertebral Disc (S#2 L4-5 at 40,62) -->
            ${idx > 0 ? `<rect x="${l.x + 1.0}" y="${l.y - 3.3}" width="${l.w - 2.0}" height="3.1" rx="1.5" fill="${S.disc}" stroke="${S.discRim}" stroke-width="0.3" opacity="0.88"/>` : ''}
            <!-- Pedicle (S#4 at 55,45) -->
            <rect x="${l.x + l.w - 0.5}" y="${l.y + 1.2}" width="9.5" height="5.2" rx="2.4" fill="${S.bonePost}" stroke="${S.boneRim}" stroke-width="0.4"/>
            <!-- Keyhole Neural Foramen (S#3 at 55,40) -->
            <ellipse cx="${l.x + l.w + 4.8}" cy="${l.y - 1.2}" rx="3.4" ry="3.2" fill="${S.canal}" stroke="${S.canalRim}" stroke-width="0.4"/>
            <!-- Superior & Inferior Articular Processes + Pars (S#5 at 62,55) + Facet Joint (S#6 at 65,50) -->
            <path d="M${l.x + l.w + 7.5},${l.y - 3} C${l.x + l.w + 11.5},${l.y - 3} ${l.x + l.w + 13.5},${l.y + 1} ${l.x + l.w + 13.5},${l.y + 6} C${l.x + l.w + 13.5},${l.y + 11} ${l.x + l.w + 11},${l.y + 13.2} ${l.x + l.w + 8},${l.y + 13} L${l.x + l.w + 7.2},${l.y + 6} Z" fill="${S.bonePost}" stroke="${S.boneRim}" stroke-width="0.45"/>
            <line x1="${l.x + l.w + 12.8}" y1="${l.y - 1}" x2="${l.x + l.w + 14.2}" y2="${l.y + 8}" stroke="${S.canal}" stroke-width="0.8"/>
            <!-- Broad Lumbar Spinous Process (S#7 at 80,45) -->
            <rect x="${l.x + l.w + 13.2}" y="${l.y + 2.5}" width="18" height="7.6" rx="3.6" fill="${S.boneAlt}" stroke="${S.boneRim}" stroke-width="0.45"/>
            <!-- Plump Lumbar Vertebral Body (S#1 L3 at 40,45) -->
            <rect x="${l.x}" y="${l.y}" width="${l.w}" height="${l.h}" rx="3.0" fill="${S.bone}" stroke="${S.boneRim}" stroke-width="0.6"/>
          `).join('')}
        </g>
        ${idaEyes(40.2, 31.2, 2.2, 1.0)}`;
    }

    // 7. L-SPINE OBLIQUE — "SCOTTIE DOG" (All 8 landmarks 1:1!)
    if (id === 'spine.xr.l_obl') {
      return `
        <!-- Subtle Background Vertebral Silhouettes (Upper & Lower) for Clinical Context -->
        <g opacity="0.28">
          <rect x="24" y="6" width="52" height="14" rx="5" fill="${S.bonePost}"/>
          <rect x="24" y="76" width="52" height="16" rx="5" fill="${S.bonePost}"/>
        </g>
        <!-- Translucent Oblique Vertebral Body Behind the Scottie Dog -->
        <rect x="22" y="29" width="44" height="32" rx="8" fill="${S.soft}" opacity="0.58" stroke="${S.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 1.8"/>

        <!-- THE SCOTTIE DOG (L3/L4 Posterior Neural Arch) -->
        <g${glow}>
          <!-- Main Unified Scottie Dog Silhouette:
               Nose (30,40), Ear (48,25), Neck (50,45), Front leg (48,62),
               Body/Lamina (62,45), Tail (78,30), Rear leg (75,62) -->
          <path d="M24,41
                   C23,36.5 29,34 36,35
                   L42,33
                   C43,24 45.5,19 48.5,19
                   C51.5,19 53.5,25 53,35
                   C54,39 56,39 62,38.5
                   L71,37.5
                   C73.5,31 76,25 79,25.5
                   C81.8,26 82,31.5 79,38
                   C81,43 80.5,51 78.5,59
                   C78,64 76.5,67.5 73.5,67.5
                   C70.5,67.5 69.5,63 69.5,56
                   L56,55
                   C54.5,62 53,68 48.5,68
                   C44.5,68 43.5,63 44.5,56
                   L45.5,48
                   L35,46.5
                   C28,46 24.5,44.5 24,41 Z"
                fill="${S.bone}" stroke="${S.boneRim}" stroke-width="0.75" stroke-linejoin="round"/>
          <!-- Eye = Pedicle (S#2 at 42,38) -->
          <ellipse cx="42" cy="38" rx="4.2" ry="3.4" fill="${S.canal}" stroke="${S.boneRim}" stroke-width="0.85"/>
          <ellipse cx="42" cy="38" rx="2.0" ry="1.6" fill="${isTen ? '#5eead4' : '#64748b'}" opacity="0.65"/>
          <!-- Subtle Neck / Pars Interarticularis Highlight Line (S#4 at 50,45) -->
          <path d="M47,42 Q50,45.5 53,48.5" fill="none" stroke="${isTen ? '#c4b5fd' : '#64748b'}" stroke-width="0.8" stroke-dasharray="1.5 1.2" opacity="0.75"/>
          <!-- Cute Ida 2-dot eyes on the plump Body (Lamina) -->
          ${idaEyes(62.5, 45.5, 2.2, 1.0)}
        </g>`;
    }

    // 8. CT AXIAL C1-C2 RING (Bone Window)
    if (id === 'spine.ct.c1c2') {
      return `
        <!-- Soft Neck Contour -->
        <ellipse cx="50" cy="50" rx="42" ry="38" fill="${S.soft}" opacity="0.38" stroke="${S.softStroke}" stroke-width="0.45" stroke-dasharray="2.4 2"/>
        <g${glow}>
          <!-- C1 Ring (Anterior Arch S#1 at 50,25 + Lateral Masses S#3 at 32,40 + Posterior Arch S#4 at 50,75) -->
          <path d="M50,21 C64,21 76,29 80,41 C83,45 81,51 75,51 L71,50 C70,64 62,79 50,79 C38,79 30,64 29,50 L25,51 C19,51 17,45 20,41 C24,29 36,21 50,21 Z
                   M50,28.5 C40,28.5 36,34 36,46 C36,61 42,72 50,72 C58,72 64,61 64,46 C64,34 60,28.5 50,28.5 Z"
                fill="${S.bone}" fill-rule="evenodd" stroke="${S.boneRim}" stroke-width="0.65"/>
          <!-- Dark Spinal Canal Inside C1 Ring -->
          <ellipse cx="50" cy="52" rx="13.5" ry="18.5" fill="${S.canal}" opacity="0.92"/>
          <!-- Transverse Foramina with Vertebral Artery (S#5 at 25,42) -->
          <circle cx="25" cy="42" r="3.2" fill="${S.canal}" stroke="${S.boneRim}" stroke-width="0.55"/>
          <circle cx="75" cy="42" r="3.2" fill="${S.canal}" stroke="${S.boneRim}" stroke-width="0.55"/>
          <circle cx="25" cy="42" r="1.4" fill="${S.va}" opacity="0.88"/>
          <circle cx="75" cy="42" r="1.4" fill="${S.va}" opacity="0.88"/>
          <!-- Atlanto-Dental Distance Gap (S#6 at 50,31) -->
          <path d="M45,30.5 Q50,29 55,30.5" fill="none" stroke="${S.canalRim}" stroke-width="1.4" stroke-linecap="round"/>
          <!-- Transverse Ligament Holding Dens -->
          <path d="M36,43 Q50,47.5 64,43" fill="none" stroke="${isTen ? '#c4b5fd' : '#64748b'}" stroke-width="1.5" stroke-linecap="round" opacity="0.85"/>
          <!-- Plump Rounded Dens C2 (S#2 at 50,38) -->
          <ellipse cx="50" cy="38" rx="6.8" ry="6.2" fill="${S.boneAlt}" stroke="${S.boneRim}" stroke-width="0.65"/>
        </g>
        <!-- Spinal Cord Cross-section in Posterior Canal -->
        <ellipse cx="50" cy="58" rx="7.2" ry="5.2" fill="${S.cord}" opacity="0.45"/>
        ${idaEyes(50, 38, 1.85, 0.9)}`;
    }

    // 9. CT AXIAL C-SPINE MID (Vertebral body + Uncovertebral + Transverse Foramina + Triangular Canal + Bifid Spinous!)
    if (id === 'spine.ct.c_ax') {
      return `
        <ellipse cx="50" cy="52" rx="43" ry="40" fill="${S.soft}" opacity="0.38" stroke="${S.softStroke}" stroke-width="0.45" stroke-dasharray="2.4 2"/>
        <g${glow}>
          <!-- Posterior Arch: Pedicles + Facets (S#7 at 28,55) + Laminae (S#5 at 38,70) + Bifid Spinous (S#6 at 50,85) -->
          <path d="M34,35 L22,33 C17,33 17,44 23,45 L27,46 C24,52 24,59 29,63 L35,71 C40,76 45,78 46.5,82 L44.5,88 C44,90 46.5,91 48,89 L50,84 L52,89 C53.5,91 56,90 55.5,88 L53.5,82 C55,78 60,76 65,71 L71,63 C76,59 76,52 73,46 L77,45 C83,44 83,33 78,33 L66,35 Z"
                fill="${S.bonePost}" stroke="${S.boneRim}" stroke-width="0.6" stroke-linejoin="round"/>
          <!-- Large Triangular Spinal Canal (S#4 at 50,55) -->
          <path d="M36,43 C35,53 41,66 50,70 C59,66 65,53 64,43 Q50,41 36,43 Z" fill="${S.canal}" stroke="${S.canalRim}" stroke-width="0.5"/>
          <!-- Transverse Foramina (S#3 at 25,35) -->
          <circle cx="25" cy="36.5" r="3.4" fill="${S.canal}" stroke="${S.boneRim}" stroke-width="0.55"/>
          <circle cx="75" cy="36.5" r="3.4" fill="${S.canal}" stroke="${S.boneRim}" stroke-width="0.55"/>
          <circle cx="25" cy="36.5" r="1.4" fill="${S.va}" opacity="0.88"/>
          <circle cx="75" cy="36.5" r="1.4" fill="${S.va}" opacity="0.88"/>
          <!-- Plump Kidney-Bean Cervical Body (S#1 at 50,30) + Uncovertebral Lips (S#2 at 35,28) -->
          <path d="M33,29 C33,21 41,19 50,19 C59,19 67,21 67,29 C67,37 61,42 50,42 C39,42 33,37 33,29 Z" fill="${S.bone}" stroke="${S.boneRim}" stroke-width="0.65"/>
          <path d="M33.5,29 C34.5,25 37,25 38,29 M66.5,29 C65.5,25 63,25 62,29" fill="none" stroke="${S.endplate}" stroke-width="0.9" stroke-linecap="round"/>
        </g>
        ${idaEyes(50, 30.2, 2.5, 1.05)}`;
    }

    // 10. CT AXIAL T-SPINE (Heart-shaped Body + Round Canal + Costovertebral & Costotransverse Ribs!)
    if (id === 'spine.ct.t_ax') {
      return `
        <ellipse cx="50" cy="52" rx="44" ry="40" fill="${S.soft}" opacity="0.36" stroke="${S.softStroke}" stroke-width="0.45" stroke-dasharray="2.4 2"/>
        <g${glow}>
          <!-- Articulating Posterior Ribs! Costovertebral (S#1 at 35,35) & Costotransverse (S#2 at 28,50) -->
          <path d="M35,35 C27,39 22,47 16,54 C11,60 8,68 7,76" fill="none" stroke="${S.boneAlt}" stroke-width="5.2" stroke-linecap="round"/>
          <path d="M65,35 C73,39 78,47 84,54 C89,60 92,68 93,76" fill="none" stroke="${S.boneAlt}" stroke-width="5.2" stroke-linecap="round"/>
          <!-- Posterior Arch + Transverse Processes + Long Spinous Process -->
          <path d="M37,40 L26,47 C22,49 23,55 28,55 L36,54 L38,65 L47,73 L47.5,87 C47.5,90 52.5,90 52.5,87 L53,73 L62,65 L64,54 L72,55 C77,55 78,49 74,47 L63,40 Z"
                fill="${S.bonePost}" stroke="${S.boneRim}" stroke-width="0.6" stroke-linejoin="round"/>
          <!-- Round Thoracic Spinal Canal (S#3 at 50,52) -->
          <circle cx="50" cy="53" r="10.5" fill="${S.canal}" stroke="${S.canalRim}" stroke-width="0.55"/>
          <!-- Heart-Shaped Thoracic Vertebral Body -->
          <path d="M50,18 C61,18 66,25 65,34 C64,41 58,43 50,43 C42,43 36,41 35,34 C34,25 39,18 50,18 Z" fill="${S.bone}" stroke="${S.boneRim}" stroke-width="0.65"/>
          <!-- Costovertebral & Costotransverse Joint Clefts -->
          <circle cx="35" cy="35" r="1.4" fill="${S.canalRim}" opacity="0.8"/>
          <circle cx="28" cy="50" r="1.4" fill="${S.canalRim}" opacity="0.8"/>
        </g>
        ${idaEyes(50, 31.5, 2.3, 1.05)}`;
    }

    // 11. CT AXIAL L-SPINE (Large Kidney Body + Pedicles + Broad Transverse + Facets + Lamina + Spinous)
    if (id === 'spine.ct.l_ax') {
      return `
        <ellipse cx="50" cy="54" rx="45" ry="42" fill="${S.soft}" opacity="0.36" stroke="${S.softStroke}" stroke-width="0.45" stroke-dasharray="2.4 2"/>
        <g${glow}>
          <!-- Transverse Processes (S#7 at 20,50) + Pedicles (S#2 at 35,50) + Facets (S#4 at 35,70) + Pars (S#8 at 38,65) + Laminae (S#5 at 42,78) + Spinous (S#6 at 50,90) -->
          <path d="M33,40 L31,47 L16,46 C12.5,46 12.5,54 16,54 L31,54 L34,64 C30,68 31,74 36,75 L45,82 L46.8,91 C47,94 53,94 53.2,91 L55,82 L64,75 C69,74 70,68 66,64 L69,54 L84,54 C87.5,54 87.5,46 84,46 L69,47 L67,40 Z"
                fill="${S.bonePost}" stroke="${S.boneRim}" stroke-width="0.6" stroke-linejoin="round"/>
          <!-- Trefoil Lumbar Spinal Canal (S#3 at 50,55) -->
          <path d="M37,44 C35,54 39,67 50,72 C61,67 65,54 63,44 Q50,42 37,44 Z" fill="${S.canal}" stroke="${S.canalRim}" stroke-width="0.5"/>
          <!-- Facet Joint Articulation Clefts (S#4 at 35,70) -->
          <path d="M33,67 Q36,70 34,74 M67,67 Q64,70 66,74" fill="none" stroke="${S.canal}" stroke-width="1.2" stroke-linecap="round"/>
          <!-- Large Kidney-Shaped Lumbar Vertebral Body / Disc (S#1 & S#9 at 50,30) -->
          <path d="M29,30 C29,20 39,17 50,17 C61,17 71,20 71,30 C71,40 62,43 50,42.5 C38,43 29,40 29,30 Z" fill="${S.bone}" stroke="${S.boneRim}" stroke-width="0.65"/>
        </g>
        ${idaEyes(50, 29.5, 2.7, 1.1)}`;
    }

    // 12. MRI T2 SAGITTAL C-SPINE (Cerebellar Tonsil + Bright CSF + Cord + Ligamentum Flavum + Bodies/Discs)
    if (id === 'spine.mri.c_sag') {
      const ys = [20, 31, 42, 53, 64, 75, 86];
      return `
        <!-- Neck Soft Tissue + Prevertebral Soft Tissue (S#7 at 18,40) -->
        <path d="M13,8 L84,8 L84,96 L12,96 Q15,52 13,8 Z" fill="${S.soft}" opacity="0.48" stroke="${S.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <!-- Tracheal Airway Anterior -->
        <path d="M12,48 L17,48 L16,94 L11,94 Z" fill="${S.air}" opacity="0.72"/>
        <!-- Cerebellar Hemisphere & Tonsil Above Foramen Magnum (S#5 at 50,5) -->
        <path d="M56,2 C68,2 78,5 76,12 C73,16 64,16 58,13 C54,11 54,6 56,2 Z" fill="${S.boneAlt}" stroke="${S.boneRim}" stroke-width="0.45" opacity="0.9"/>
        <!-- Bright T2 CSF Column Filling Spinal Canal (S#2 at 42,50) -->
        <path d="M41,10 Q39.5,50 42,95 L59,95 Q57.5,50 58,10 Z" fill="${S.canal}" stroke="${S.canalRim}" stroke-width="0.5"/>
        <g${glow}>
          <!-- Continuous Smooth Cervical Spinal Cord (S#1 at 50,50) -->
          <path d="M46,6 C46,24 46,66 47,95 L53.5,95 C52.8,66 53,24 53.5,6 Z" fill="${S.cord}" stroke="${S.boneRim}" stroke-width="0.45"/>
          <!-- C1-C7 Vertebral Bodies (S#3 at 30,50) + T2 Bright Discs (S#4 at 30,58) -->
          ${ys.map((y, i) => `
            ${i > 0 ? `<rect x="24" y="${y - 3.1}" width="13.5" height="2.8" rx="1.4" fill="${S.disc}" stroke="${S.discRim}" stroke-width="0.3"/><ellipse cx="30.8" cy="${y - 1.7}" rx="4.2" ry="0.9" fill="${S.nucleus}"/>` : ''}
            <rect x="23" y="${y}" width="15.5" height="7.8" rx="2.4" fill="${S.bone}" stroke="${S.endplate}" stroke-width="0.5"/>
            <!-- Scalloped Dark Ligamentum Flavum (S#6 at 62,55) -->
            <path d="M59,${y - 1} Q63.5,${y + 2} 59,${y + 6.5}" fill="${S.lig}" stroke="${S.boneRim}" stroke-width="0.25" opacity="0.9"/>
            <!-- Posterior Spinous Processes -->
            <rect x="65" y="${y + 1.5}" width="12" height="5" rx="2.2" fill="${S.bonePost}" opacity="0.7"/>
          `).join('')}
        </g>
        ${idaEyes(30.8, 35, 2.0, 0.95)}`;
    }

    // 13. MRI T2 AXIAL C-SPINE (H-shaped GM Cord + Bright CSF + VA Flow Void + Exiting Nerve Roots!)
    if (id === 'spine.mri.c_ax') {
      return `
        <!-- Paraspinal Neck Muscles Silhouette -->
        <ellipse cx="50" cy="52" rx="44" ry="40" fill="${S.soft}" opacity="0.52" stroke="${S.softStroke}" stroke-width="0.45" stroke-dasharray="2.4 2"/>
        <g${glow}>
          <!-- Posterior Arch + Bifid Spinous -->
          <path d="M34,36 L22,36 C18,36 18,45 23,46 L29,48 L30,62 L44,75 L46,87 C46,89 48.5,89 49.5,86 L50,83 L50.5,86 C51.5,89 54,89 54,87 L56,75 L70,62 L71,48 L77,46 C82,45 82,36 78,36 L66,36 Z"
                fill="${S.bonePost}" stroke="${S.boneRim}" stroke-width="0.5" opacity="0.88"/>
          <!-- Anterior Vertebral Body / Disc -->
          <path d="M33,28 C33,20 41,18 50,18 C59,18 67,20 67,28 C67,36 60,40 50,40 C40,40 33,36 33,28 Z" fill="${S.bone}" stroke="${S.boneRim}" stroke-width="0.6"/>
          <!-- Vertebral Arteries Flow Void in Transverse Foramina (S#2 at 25,40) -->
          <circle cx="25" cy="40" r="3.4" fill="${S.air}" stroke="${S.va}" stroke-width="0.9"/>
          <circle cx="75" cy="40" r="3.4" fill="${S.air}" stroke="${S.va}" stroke-width="0.9"/>
          <!-- Bright T2 CSF Filling Spinal Canal (S#4 at 48,50) -->
          <ellipse cx="50" cy="54" rx="14.5" ry="10.8" fill="${S.canal}" stroke="${S.canalRim}" stroke-width="0.6"/>
          <!-- Exiting Cervical Nerve Roots (S#3 at 30,55) -->
          <path d="M42,54 Q34,54 25,56 M58,54 Q66,54 75,56" fill="none" stroke="${S.nerve}" stroke-width="2.1" stroke-linecap="round"/>
          <!-- Plump Oval Cervical Spinal Cord + Butterfly H-Shaped Gray Matter (S#1 at 50,55) -->
          <ellipse cx="50" cy="55" rx="9.2" ry="6.0" fill="${S.cord}" stroke="${S.boneRim}" stroke-width="0.5"/>
          <path d="M45.5,52.2 C46.8,54.2 46.8,55.8 45.5,57.8 M54.5,52.2 C53.2,54.2 53.2,55.8 54.5,57.8 M46.5,55 L53.5,55" fill="none" stroke="${S.cordGm}" stroke-width="1.5" stroke-linecap="round"/>
        </g>
        ${idaEyes(50, 28.5, 2.4, 1.0)}`;
    }

    // 14. MRI T2 SAGITTAL L-SPINE (Conus at L1 + Cauda Equina + Bright Hydrated Discs + Epidural Fat!)
    if (id === 'spine.mri.l_sag') {
      const lvs = [
        { y: 10, x: 23, w: 17, h: 10 },
        { y: 24, x: 22, w: 17.5, h: 10.2 },
        { y: 38, x: 21.5, w: 18, h: 10.4 },
        { y: 52, x: 22.2, w: 18.2, h: 10.4 },
        { y: 66, x: 24.5, w: 18.2, h: 10.2 }
      ];
      return `
        <path d="M14,4 L86,4 L86,96 L14,96 Z" fill="${S.soft}" opacity="0.44" stroke="${S.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <!-- Bright T2 CSF Thecal Sac -->
        <path d="M43,6 L57.5,6 C57,36 57.5,64 59,88 Q52,92 46,88 C44,64 43,36 43,6 Z" fill="${S.canal}" stroke="${S.canalRim}" stroke-width="0.5"/>
        <g${glow}>
          <!-- Conus Medullaris Terminating at L1 (S#1 at 50,15) -->
          <path d="M46.8,6 L53.2,6 L52.4,17 Q50,23 47.6,17 Z" fill="${S.cord}" stroke="${S.boneRim}" stroke-width="0.45"/>
          <!-- Cauda Equina Horse-Tail Nerve Root Strands (S#2 at 50,45) -->
          <g fill="none" stroke="${S.nerve}" stroke-width="0.95" stroke-linecap="round" opacity="0.9">
            <path d="M48.5,20 C48,40 48.5,62 50,86"/>
            <path d="M50,21 C50.5,42 50.8,64 52.5,87"/>
            <path d="M51.5,20 C52.5,40 53,62 55,86"/>
          </g>
          <!-- Sacrum S1-S2 -->
          <path d="M28,80 L45,80 C50,84 53,90 52,95 L34,95 Z" fill="${S.boneAlt}" stroke="${S.endplate}" stroke-width="0.5"/>
          <!-- L1-L5 Vertebral Bodies (S#6 Marrow at 30,45 + S#5 Endplate at 30,52) + Hydrated Discs (S#3 Nucleus 30,58 + S#4 Annulus 25,58) -->
          ${lvs.map((l, i) => `
            ${i > 0 ? `
              <rect x="${l.x + 0.5}" y="${l.y - 3.6}" width="${l.w - 1}" height="3.4" rx="1.6" fill="${S.disc}" stroke="${S.discRim}" stroke-width="0.35"/>
              <ellipse cx="${l.x + l.w * 0.52}" cy="${l.y - 1.9}" rx="${l.w * 0.34}" ry="1.15" fill="${S.nucleus}"/>
            ` : ''}
            <rect x="${l.x}" y="${l.y}" width="${l.w}" height="${l.h}" rx="2.6" fill="${S.bone}" stroke="${S.endplate}" stroke-width="0.6"/>
            <!-- Posterior Epidural Fat Triangle (S#8 at 58,60) + Dark Ligamentum Flavum (S#7 at 62,60) -->
            <polygon points="57.5,${l.y + 4} 61.5,${l.y + 6.5} 57.5,${l.y + 9.5}" fill="${S.fat}" opacity="0.88"/>
            <path d="M60.5,${l.y + 2} Q65.5,${l.y + 6.5} 60.5,${l.y + 11}" fill="${S.lig}" opacity="0.92"/>
            <!-- Posterior Spinous Processes -->
            <rect x="66" y="${l.y + 2}" width="15" height="6.8" rx="3.2" fill="${S.bonePost}" opacity="0.72"/>
          `).join('')}
        </g>
        ${idaEyes(30.8, 29, 2.0, 0.95)}`;
    }

    // 15. MRI T2 PARASAGITTAL FORAMEN (Keyhole Neural Foramen + Bright Fat + Exiting Nerve Root + Pedicles + Facet!)
    if (id === 'spine.mri.l_sag_lat') {
      const ys = [16, 36, 56, 76];
      return `
        <path d="M16,6 L84,6 L84,94 L16,94 Z" fill="${S.soft}" opacity="0.46" stroke="${S.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          ${ys.map((y, i) => `
            <!-- Lateral Vertebral Body Margin -->
            <rect x="22" y="${y - 4}" width="19" height="14" rx="3.2" fill="${S.bone}" stroke="${S.endplate}" stroke-width="0.55"/>
            ${i > 0 ? `<rect x="23" y="${y - 8.5}" width="17" height="4.2" rx="1.8" fill="${S.disc}" stroke="${S.discRim}" stroke-width="0.35"/>` : ''}
            <!-- Pedicle Forming Roof/Floor of Foramen (S#2 at 50,30) -->
            <ellipse cx="50" cy="${y - 6}" rx="6.5" ry="4.5" fill="${S.boneAlt}" stroke="${S.boneRim}" stroke-width="0.55"/>
            <!-- Inverted-Teardrop Keyhole Neural Foramen Filled with Bright Epidural Fat -->
            <path d="M44,${y + 1} C44,${y - 2} 56,${y - 2} 56,${y + 3} C56,${y + 9} 52,${y + 12} 48,${y + 11} C44,${y + 9} 44,${y + 5} 44,${y + 1} Z" fill="${S.fat}" stroke="${S.canalRim}" stroke-width="0.45" opacity="0.92"/>
            <!-- Exiting Nerve Root Nestled in Upper Foramen (S#1 at 50,40) -->
            <circle cx="50" cy="${y + 3.8}" r="2.7" fill="${S.nerve}" stroke="#0f172a" stroke-width="0.5"/>
            <!-- Posterior Facet Joint Pillar (S#3 at 65,48) -->
            <path d="M59,${y - 4} L72,${y - 2} L72,${y + 11} L59,${y + 9} Z" fill="${S.bonePost}" stroke="${S.boneRim}" stroke-width="0.45"/>
            <line x1="60" y1="${y + 6}" x2="71" y2="${y + 1}" stroke="${S.canal}" stroke-width="0.9"/>
          `).join('')}
        </g>
        ${idaEyes(31.5, 43, 2.0, 0.95)}`;
    }

    // 16. MRI T2 AXIAL L4-5 DISC (Hydrated Nucleus + Annulus + Psoas + U-shaped Cauda + Traversing & Exiting Roots + Lig. Flavum!)
    if (id === 'spine.mri.l_ax') {
      return `
        <!-- Paraspinal Erector Spinae Muscles -->
        <ellipse cx="32" cy="76" rx="15" ry="11" fill="${S.soft}" opacity="0.62" stroke="${S.softStroke}" stroke-width="0.4"/>
        <ellipse cx="68" cy="76" rx="15" ry="11" fill="${S.soft}" opacity="0.62" stroke="${S.softStroke}" stroke-width="0.4"/>
        <!-- Bilateral Plump Psoas Muscles (S#8 at 20,30) -->
        <ellipse cx="20" cy="30" rx="8.5" ry="12" transform="rotate(14 20 30)" fill="${S.soft}" opacity="0.82" stroke="${S.softStroke}" stroke-width="0.5"/>
        <ellipse cx="80" cy="30" rx="8.5" ry="12" transform="rotate(-14 80 30)" fill="${S.soft}" opacity="0.82" stroke="${S.softStroke}" stroke-width="0.5"/>

        <g${glow}>
          <!-- Posterior Arch: Facet Joints (S#6 at 30,70) + Laminae + Spinous Process -->
          <path d="M35,54 L27,63 C25,68 28,74 34,75 L46,81 L47,91 C47,94 53,94 53,91 L54,81 L66,75 C72,74 75,68 73,63 L65,54 Z" fill="${S.bonePost}" stroke="${S.boneRim}" stroke-width="0.55"/>
          <path d="M29,67 Q33,70 31,74 M71,67 Q67,70 69,74" fill="none" stroke="${S.canal}" stroke-width="1.1" stroke-linecap="round"/>

          <!-- Ligamentum Flavum Dark V-Chevron (S#7 at 42,68) -->
          <path d="M36,62 L49.5,71 L64,62 L61.5,58.5 L49.5,66.5 L38.5,58.5 Z" fill="${S.lig}" stroke="${S.boneRim}" stroke-width="0.3"/>

          <!-- Intervertebral Disc: Annulus Fibrosus (S#2 at 50,22) + Bright T2 Nucleus Pulposus (S#1 at 50,30) -->
          <path d="M29,30 C29,20 39,17 50,17 C61,17 71,20 71,30 C71,40 62,43.5 50,42.5 C38,43.5 29,40 29,30 Z" fill="${S.disc}" stroke="${S.discRim}" stroke-width="0.65"/>
          <ellipse cx="50" cy="30" rx="13.5" ry="7.4" fill="${S.nucleus}" stroke="${S.boneRim}" stroke-width="0.45"/>

          <!-- Exiting Nerve Roots in Neural Foramina (S#5 at 25,40) -->
          <path d="M35,44 Q29,42 22,39 M65,44 Q71,42 78,39" fill="none" stroke="${S.nerve}" stroke-width="2.1" stroke-linecap="round"/>

          <!-- Bright T2 Thecal Sac + Posterior "U"-shaped Cauda Equina Dots (S#3 at 50,55) -->
          <ellipse cx="50" cy="55" rx="10.8" ry="8.5" fill="${S.canal}" stroke="${S.canalRim}" stroke-width="0.55"/>
          ${[[43.5,55],[45.5,58.5],[48.2,60.2],[51.8,60.2],[54.5,58.5],[56.5,55]].map(([dx, dy]) =>
            `<circle cx="${dx}" cy="${dy}" r="1.25" fill="${S.nerve}"/>`
          ).join('')}

          <!-- Traversing Nerve Roots in Lateral Recess (S#4 at 38,50) -->
          <circle cx="38.5" cy="50.5" r="2.2" fill="${S.nerve}" stroke="#0f172a" stroke-width="0.45"/>
          <circle cx="61.5" cy="50.5" r="2.2" fill="${S.nerve}" stroke="#0f172a" stroke-width="0.45"/>
        </g>
        ${idaEyes(50, 29.8, 2.5, 1.0)}`;
    }

    // 17. MYELOGRAPHY (Fluoro Contrast Column + Paired Nerve Root Sleeves + Central Cord Shadow!)
    return `
      <!-- Subtle Ghosted AP Vertebral Column Behind Contrast -->
      <g opacity="0.34">
        ${[14,26,38,50,62,74].map(y => `
          <rect x="33" y="${y}" width="34" height="9.5" rx="2.5" fill="${S.bonePost}" stroke="${S.boneRim}" stroke-width="0.4"/>
          <ellipse cx="38" cy="${y + 4.5}" rx="2.2" ry="2.8" fill="none" stroke="${S.boneRim}" stroke-width="0.5"/>
          <ellipse cx="62" cy="${y + 4.5}" rx="2.2" ry="2.8" fill="none" stroke="${S.boneRim}" stroke-width="0.5"/>
        `).join('')}
      </g>
      <g${glow}>
        <!-- Paired Lateral Nerve Root Sleeves (S#2 at 35,50) -->
        ${[22,34,46,58,70].map(y => `
          <path d="M41.5,${y} L33.5,${y + 4.5} L41.5,${y + 5.5} Z M58.5,${y} L66.5,${y + 4.5} L58.5,${y + 5.5} Z" fill="${isTen ? '#7dd3fc' : '#f1f5f9'}" stroke="${S.boneRim}" stroke-width="0.35"/>
        `).join('')}
        <!-- Luminous Contrast Column Filling Thecal Sac (S#1 at 50,50) -->
        <path d="M41,10 L59,10 L59,76 Q56,87 50,91 Q44,87 41,76 Z" fill="${isTen ? 'url(#rdPastelL)' : '#f8fafc'}" stroke="${S.boneRim}" stroke-width="0.6"/>
        <!-- Darker Central Spinal Cord Shadow Inside Contrast (S#3 at 50,40) -->
        <path d="M46.2,10 L53.8,10 L53.2,48 Q50,56 46.8,48 Z" fill="${isTen ? '#1e3a5f' : '#475569'}" opacity="0.82"/>
        <!-- Fine Cauda Equina Striations Below Cord -->
        <path d="M48,54 L47.5,83 M50,55 L50,86 M52,54 L52.5,83" stroke="${isTen ? '#38bdf8' : '#64748b'}" stroke-width="0.65" opacity="0.7"/>
      </g>
      ${idaEyes(50, 28, 1.75, 0.85)}`;
  }

  /* ============================================================================
   * ULTRA-DETAILED HEAD & NECK RENDERER — STYLE A (Soft Kawaii-Ida + Anti-Scary Cute Skull!)
   * All 15 Head & Neck Views (Skull & Sinuses / Orbit & Temporal / Neck, Larynx & Thyroid)
   * 1:1 mapped to S coordinates in raydieData.js + TEN / Film Grayscale support!
   * ============================================================================ */
  function hnPal(isTen, isMri) {
    return isTen ? {
      isTen: true,
      soft: '#142748', softStroke: '#5eead4',
      bone: isMri ? '#93c5fd' : 'url(#rdPastelL)',
      boneAlt: isMri ? '#c4b5fd' : 'url(#rdPastelR)',
      bonePost: '#a5d8ff',
      boneRim: '#ffffff',
      cavity: '#132a4f',   // Soft velvety navy-blue (NEVER scary hollow pure black!)
      cavityRim: '#5eead4',
      air: '#0b1933',      // Deep twilight air column
      sinusF: '#7dd3fc',   // Glowing ice-sky frontal sinus
      sinusE: '#5eead4',   // Glowing mint ethmoid honeycomb
      sinusM: '#93c5fd',   // Glowing soft-blue maxillary sinus
      sinusS: '#c4b5fd',   // Glowing lavender sphenoid sinus
      muscle: '#fda4af',
      gland: '#fbcfe8',
      thyroid: 'url(#rdRoseGrad)',
      cartilage: '#ccfbf1',
      nerve: '#fde047',
      fat: '#fef3c7',
      artery: '#fb7185',
      vein: '#38bdf8',
      globe: '#e0f2fe',
      lens: '#ffffff',
      cochlea: '#fde68a'
    } : {
      isTen: false,
      soft: '#1c2432', softStroke: '#475569',
      bone: isMri ? '#64748b' : '#e2e8f0',
      boneAlt: isMri ? '#566173' : 'url(#rdGrayBoneAlt)',
      bonePost: isMri ? '#475569' : '#94a3b8',
      boneRim: isMri ? '#94a3b8' : '#f8fafc',
      cavity: '#0f1623',
      cavityRim: '#64748b',
      air: '#06090f',
      sinusF: '#141c2a',
      sinusE: '#141c2a',
      sinusM: '#141c2a',
      sinusS: '#141c2a',
      muscle: '#475569',
      gland: '#64748b',
      thyroid: '#717b8a',
      cartilage: '#94a3b8',
      nerve: '#cbd5e1',
      fat: isMri ? '#e2e8f0' : '#334155',
      artery: '#cbd5e1',
      vein: '#94a3b8',
      globe: isMri ? '#f1f5f9' : '#334155',
      lens: '#f8fafc',
      cochlea: '#0b1018'
    };
  }

  function drawHNView(v, isTen) {
    const id = v.id;
    const isMri = v.mod.startsWith('MRI');
    const H = hnPal(isTen, isMri);
    const glow = isTen ? ' filter="url(#rdVGlow)"' : '';

    // 1. SKULL AP / CALDWELL — Cute Anti-Scary Chibi Kawaii Skull!
    if (id === 'hn.xr.skull_ap') {
      return `
        <!-- Soft Pastel Head & Neck Outer Halo -->
        <path d="M34,96 L35,77 C21,71 16,58 17,45 C14,42 14,34 19,32 C20,10 34,4 50,4 C66,4 80,10 81,32 C86,34 86,42 83,45 C84,58 79,71 65,77 L66,96 Z"
              fill="${H.soft}" opacity="0.45" stroke="${H.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <!-- Subtle Cervical Spine Base -->
        ${[83,89].map(y => `<rect x="43" y="${y}" width="14" height="4.4" rx="2" fill="${H.bonePost}" opacity="0.45"/>`).join('')}

        <g${glow}>
          <!-- Cute Rounded Mastoid Ear-Bumps with Tiny Glowing Air Cells (S#9 at 15,55) -->
          <path d="M21,49 C12,50 11,60 19,63 L26,61 Z" fill="${H.boneAlt}" stroke="${H.boneRim}" stroke-width="0.5"/>
          <path d="M79,49 C88,50 89,60 81,63 L74,61 Z" fill="${H.boneAlt}" stroke="${H.boneRim}" stroke-width="0.5"/>
          ${[[16,54],[18,58],[15,57],[84,54],[82,58],[85,57]].map(([mx, my]) =>
            `<circle cx="${mx}" cy="${my}" r="1.45" fill="${H.sinusE}" opacity="${isTen ? 0.62 : 0.8}"/>`
          ).join('')}

          <!-- Smooth Chibi Rounded Mandible (S#10 at 50,85) — NO Scary Gritted Teeth! -->
          <path d="M27,63 C27,76 36,89 50,89 C64,89 73,76 73,63 C68,69 60,72 50,72 C40,72 32,69 27,63 Z"
                fill="${H.boneAlt}" stroke="${H.boneRim}" stroke-width="0.6" stroke-linejoin="round"/>
          <path d="M36,75 Q50,81 64,75" fill="none" stroke="${H.boneRim}" stroke-width="0.5" opacity="0.55"/>

          <!-- Plump Chibi Rounded Cranium + Soft Cheekbones (Inspired by Cute Chibi Ref!) -->
          <path d="M21,41 C20,16 33,8 50,8 C67,8 80,16 79,41 C80,50 76,58 69,63 C66,69 59,72 50,72 C41,72 34,69 31,63 C24,58 20,50 21,41 Z"
                fill="${H.bone}" stroke="${H.boneRim}" stroke-width="0.68" stroke-linejoin="round"/>

          <!-- Glowing Scalloped Butterfly Frontal Sinus (S#1 at 50,22) -->
          <path d="M50,25 C46,26 40,25 39,21.5 C38,18.5 43,16.5 47.5,18.5 C49,19.2 50,20 50,20 C50,20 51,19.2 52.5,18.5 C57,16.5 62,18.5 61,21.5 C60,25 54,26 50,25 Z"
                fill="${H.sinusF}" fill-opacity="${isTen ? 0.52 : 0.82}" stroke="${isTen ? '#38bdf8' : '#64748b'}" stroke-width="0.55"/>

          <!-- Cute Teardrop Crista Galli (S#2 at 50,28) -->
          <path d="M50,25.5 C51.6,27.2 51.4,30.5 50,31.2 C48.6,30.5 48.4,27.2 50,25.5 Z" fill="${H.boneRim}" stroke="${H.cavityRim}" stroke-width="0.35"/>

          <!-- Soft Velvety Twilight-Blue Rounded Chibi Orbits (S#5 at 35,40) -->
          <ellipse cx="35.5" cy="40.5" rx="9.2" ry="8.2" fill="${H.cavity}" stroke="${H.cavityRim}" stroke-width="0.65"/>
          <ellipse cx="64.5" cy="40.5" rx="9.2" ry="8.2" fill="${H.cavity}" stroke="${H.cavityRim}" stroke-width="0.65"/>

          <!-- Lesser Wing Sphenoid (S#3 at 38,35) & Greater Wing / Innominate Line (S#4 at 30,38) -->
          <path d="M29,36 Q35,34 42,36.5 M71,36 Q65,34 58,36.5" fill="none" stroke="${H.boneRim}" stroke-width="0.55" opacity="0.82"/>
          <path d="M29.5,35.5 L31.5,43.5 M70.5,35.5 L68.5,43.5" fill="none" stroke="${isTen ? '#7dd3fc' : '#cbd5e1'}" stroke-width="0.5" stroke-dasharray="1.6 1.2" opacity="0.8"/>

          <!-- Glowing Mint Ethmoid Sinus Cells Between Orbits (S#6 at 50,42) -->
          <rect x="45.8" y="36.5" width="8.4" height="10.5" rx="3.8" fill="${H.sinusE}" fill-opacity="${isTen ? 0.45 : 0.8}" stroke="${H.cavityRim}" stroke-width="0.45"/>
          <line x1="50" y1="36.5" x2="50" y2="47" stroke="${H.boneRim}" stroke-width="0.45" opacity="0.8"/>

          <!-- Glowing Soft-Blue Maxillary Sinuses (S#7 at 38,58) -->
          <path d="M31,52 C35,51 42,52 43,57 C43,62 39,65 34,63 C30,61 29,56 31,52 Z"
                fill="${H.sinusM}" fill-opacity="${isTen ? 0.46 : 0.8}" stroke="${isTen ? '#38bdf8' : '#64748b'}" stroke-width="0.5"/>
          <path d="M69,52 C65,51 58,52 57,57 C57,62 61,65 66,63 C70,61 71,56 69,52 Z"
                fill="${H.sinusM}" fill-opacity="${isTen ? 0.46 : 0.8}" stroke="${isTen ? '#38bdf8' : '#64748b'}" stroke-width="0.5"/>

          <!-- Cute Soft Rounded-Heart Nasal Cavity + Nasal Septum (S#8 at 50,55) -->
          <path d="M50,47.5 C53.2,50.5 54.5,56.5 52.8,59.5 C51.4,61 50.5,60 50,59.2 C49.5,60 48.6,61 47.2,59.5 C45.5,56.5 46.8,50.5 50,47.5 Z"
                fill="${H.cavity}" stroke="${H.cavityRim}" stroke-width="0.5"/>
          <line x1="50" y1="47.5" x2="50" y2="60" stroke="${H.boneRim}" stroke-width="0.7" stroke-linecap="round"/>
        </g>
        <!-- Pure Ida 2-dot eyes on the Cute Upper Cranial Dome -->
        ${idaEyes(50, 13.8, 2.2, 0.95)}`;
    }

    // 2. WATERS VIEW (OCCIPITOMENTAL) — Tilted Cute Chibi Face with Crystal-Clear Maxillary Sinuses!
    if (id === 'hn.xr.waters') {
      return `
        <path d="M22,42 C21,15 34,7 50,7 C66,7 79,15 78,42 C82,48 80,60 72,68 C67,82 60,91 50,91 C40,91 33,82 28,68 C20,60 18,48 22,42 Z"
              fill="${H.soft}" opacity="0.42" stroke="${H.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Sweeping Zygomatic Arches (S#3 at 18,50 — Elephant Trunk / Cheekbone Curves!) -->
          <path d="M24,42 C15,43 13,52 19,58 C22,60 26,59 29,56" fill="${H.boneAlt}" stroke="${H.boneRim}" stroke-width="0.6" stroke-linejoin="round"/>
          <path d="M76,42 C85,43 87,52 81,58 C78,60 74,59 71,56" fill="${H.boneAlt}" stroke="${H.boneRim}" stroke-width="0.6" stroke-linejoin="round"/>

          <!-- Smooth Rounded Tilted Chibi Chin / Mandible (NO Scary Teeth!) -->
          <path d="M29,68 C31,80 39,88 50,88 C61,88 69,80 71,68 C65,73 58,76 50,76 C42,76 35,73 29,68 Z"
                fill="${H.boneAlt}" stroke="${H.boneRim}" stroke-width="0.58"/>

          <!-- Main Chibi Facial Cranium -->
          <path d="M23,41 C22,17 34,10 50,10 C66,10 78,17 77,41 C77,54 73,66 66,72 C61,76 56,77 50,77 C44,77 39,76 34,72 C27,66 23,54 23,41 Z"
                fill="${H.bone}" stroke="${H.boneRim}" stroke-width="0.65"/>

          <!-- Glowing Frontal Sinus (S#4 at 50,20) -->
          <path d="M50,23 C45,24 39,23 39,19.5 C39,16.5 44,15 48,17.2 C49.5,18 50.5,18 52,17.2 C56,15 61,16.5 61,19.5 C61,23 55,24 50,23 Z"
                fill="${H.sinusF}" fill-opacity="${isTen ? 0.52 : 0.82}" stroke="${isTen ? '#38bdf8' : '#64748b'}" stroke-width="0.5"/>

          <!-- Bilateral Rounded Orbits (Soft Twilight Blue) + Crisp Orbital Floor Rim (S#2 at 35,42) -->
          <ellipse cx="35.5" cy="35" rx="8.8" ry="6.8" fill="${H.cavity}" stroke="${H.cavityRim}" stroke-width="0.6"/>
          <ellipse cx="64.5" cy="35" rx="8.8" ry="6.8" fill="${H.cavity}" stroke="${H.cavityRim}" stroke-width="0.6"/>
          <path d="M27.5,40.5 Q35.5,43.8 43.5,40.5 M56.5,40.5 Q64.5,43.8 72.5,40.5" fill="none" stroke="${H.boneRim}" stroke-width="0.95" stroke-linecap="round"/>

          <!-- Large Crystal-Clear Triangular Maxillary Sinuses (S#1 at 35,55) -->
          <path d="M27.5,47.5 C32,46.5 41.5,47.5 42.5,52.5 L41.5,63 C39.5,66.5 33,66 29.5,62 C26.5,58 26,51.5 27.5,47.5 Z"
                fill="${H.sinusM}" fill-opacity="${isTen ? 0.48 : 0.82}" stroke="${isTen ? '#38bdf8' : '#64748b'}" stroke-width="0.6"/>
          <path d="M72.5,47.5 C68,46.5 58.5,47.5 57.5,52.5 L58.5,63 C60.5,66.5 67,66 70.5,62 C73.5,58 74,51.5 72.5,47.5 Z"
                fill="${H.sinusM}" fill-opacity="${isTen ? 0.48 : 0.82}" stroke="${isTen ? '#38bdf8' : '#64748b'}" stroke-width="0.6"/>

          <!-- Soft Nasal Cavity, Septum (S#5 at 50,55) & Inferior Nasal Conchae (S#6 at 45,60) -->
          <path d="M50,43.5 C54.5,47.5 56,57.5 54,63 C52,65 48,65 46,63 C44,57.5 45.5,47.5 50,43.5 Z"
                fill="${H.cavity}" stroke="${H.cavityRim}" stroke-width="0.5"/>
          <line x1="50" y1="44" x2="50" y2="64" stroke="${H.boneRim}" stroke-width="0.7" stroke-linecap="round"/>
          <ellipse cx="46.2" cy="59.5" rx="2.1" ry="3.2" fill="${H.muscle}" opacity="${isTen ? 0.72 : 0.55}"/>
          <ellipse cx="53.8" cy="59.5" rx="2.1" ry="3.2" fill="${H.muscle}" opacity="${isTen ? 0.72 : 0.55}"/>
        </g>
        ${idaEyes(50, 13.5, 2.2, 0.95)}`;
    }

    // 3. SKULL LATERAL / SELLA — Cute Chibi Side Profile Facing LEFT!
    if (id === 'hn.xr.skull_lat') {
      return `
        <!-- Soft Lateral Head & Neck Profile (Facing LEFT: Anterior=Left, Posterior=Right) -->
        <path d="M40,96 L40,80 C28,80 22,74 22,66 L21,58 L15,52 L21,44 C20,22 33,8 54,8 C76,8 88,24 87,46 C86,60 78,70 70,74 L70,96 Z"
              fill="${H.soft}" opacity="0.44" stroke="${H.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <!-- Subtle Upper Cervical Spine Shadow -->
        ${[76,83,90].map(y => `<rect x="55" y="${y}" width="11" height="4.8" rx="2" fill="${H.bonePost}" opacity="0.52"/>`).join('')}

        <g${glow}>
          <!-- Plump Chibi Rounded Lateral Skull Vault + Smooth Rounded Face/Jaw (NO Scary Teeth!) -->
          <path d="M24,44 C23,20 36,11 54,11 C73,11 84,24 83,45 C82,58 75,67 65,70 L64,76 C60,81 52,82 40,81 C31,80 25,75 26,68 L38,67 L38,59 L25,58 L21,51 Z"
                fill="${H.bone}" stroke="${H.boneRim}" stroke-width="0.65" stroke-linejoin="round"/>
          <!-- Inner Cranial Vault (Soft Twilight Blue) -->
          <path d="M29,43 C29,23 39,16 54,16 C70,16 79,26 78,44 C77,55 70,62 61,63 L56,55 L46,55 L35,51 C30,49 29,46 29,43 Z"
                fill="${H.cavity}" opacity="0.88" stroke="${H.cavityRim}" stroke-width="0.45"/>
          <!-- Delicate Coronal & Lambdoid Suture Squiggles -->
          <path d="M44,14 Q42,26 44,36 M74,23 Q70,35 74,47" fill="none" stroke="${H.boneRim}" stroke-width="0.4" stroke-dasharray="1.5 1.2" opacity="0.55"/>

          <!-- Glowing Frontal Sinus (Anterior Left) -->
          <path d="M25,40 C26,35 29,34 30,39 C30,43 27,45 25,40 Z" fill="${H.sinusF}" fill-opacity="${isTen ? 0.6 : 0.85}" stroke="${isTen ? '#38bdf8' : '#64748b'}" stroke-width="0.45"/>

          <!-- Glowing Lavender Sphenoid Sinus Directly Below Sella (S#6 at 45,60) -->
          <path d="M39,57 C42,55 49,56 51,60 C52,64 47,66 42,64 C39,63 38,59 39,57 Z"
                fill="${H.sinusS}" fill-opacity="${isTen ? 0.58 : 0.85}" stroke="${isTen ? '#c4b5fd' : '#64748b'}" stroke-width="0.55"/>

          <!-- Prominent Sella Turcica Saddle (S#1 at 50,55):
               Ant Clinoid (S#4 at 47,50), Tuberculum (S#2 at 46,52), Dorsum/Post Clinoid (S#3 at 54,52), Clivus (S#5 at 58,65) -->
          <path d="M41,50 L47,50.5 C46,52 46.5,56.8 50,57 C53.5,56.8 54.5,53 54,51 L55.5,52 L61,67"
                fill="none" stroke="${H.boneRim}" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
          <ellipse cx="50" cy="54.2" rx="3.2" ry="2.2" fill="${H.gland}" opacity="${isTen ? 0.82 : 0.5}"/>

          <!-- Clivus Sloping Bone Band (S#5 at 58,65) -->
          <path d="M54.5,54 L60.5,67.5 L57.5,68.5 L52.5,57 Z" fill="${H.boneAlt}" stroke="${H.boneRim}" stroke-width="0.4"/>

          <!-- Mandibular Condyle (S#7 at 62,72) & Cute Smooth Jaw Ramus -->
          <ellipse cx="62" cy="72" rx="3.4" ry="2.6" fill="${H.boneAlt}" stroke="${H.boneRim}" stroke-width="0.55"/>
          <path d="M58,72 L56,78 Q46,81 32,77" fill="none" stroke="${H.boneRim}" stroke-width="0.65" opacity="0.72"/>
        </g>
        ${idaEyes(52, 30, 2.3, 1.0)}`;
    }

    // 4. CT CORONAL SINUS (Bone Window + OMU Funnel + Turbinates + Ethmoid/Maxillary!)
    if (id === 'hn.ct.sinus_cor') {
      return `
        <!-- Soft Coronal Face Contour -->
        <path d="M12,32 C12,12 28,6 50,6 C72,6 88,12 88,32 C89,55 83,76 74,86 C66,92 34,92 26,86 C17,76 11,55 12,32 Z"
              fill="${H.soft}" opacity="0.46" stroke="${H.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Frontal Bone Arch + Crista Galli & Cribriform Plate (S#10 at 50,20) -->
          <path d="M18,22 C24,10 36,8 50,8 C64,8 76,10 82,22 L78,24 C70,17 60,18 50,19.5 C40,18 30,17 22,24 Z"
                fill="${H.bone}" stroke="${H.boneRim}" stroke-width="0.6"/>
          <path d="M44,20 L56,20" stroke="${H.boneRim}" stroke-width="1.1" stroke-linecap="round"/>
          <path d="M50,15 L51.4,20 L48.6,20 Z" fill="${H.boneRim}"/>

          <!-- Bilateral Rounded Orbits (S#11 at 25,30) -->
          <ellipse cx="25.5" cy="31" rx="11.5" ry="10.2" fill="${H.cavity}" stroke="${H.boneRim}" stroke-width="0.75"/>
          <ellipse cx="74.5" cy="31" rx="11.5" ry="10.2" fill="${H.cavity}" stroke="${H.boneRim}" stroke-width="0.75"/>
          <circle cx="25.5" cy="31" r="4.5" fill="${H.globe}" opacity="${isTen ? 0.35 : 0.45}"/>
          <circle cx="74.5" cy="31" r="4.5" fill="${H.globe}" opacity="${isTen ? 0.35 : 0.45}"/>

          <!-- Bilateral Ethmoid Sinus Honeycomb (S#9 at 42,30) + Ethmoidal Bulla (S#3 at 42,42) -->
          ${[[41.5,26],[45.5,26],[41.5,32],[45.5,32],[42,38],[58.5,26],[54.5,26],[58.5,32],[54.5,32],[58,38]].map(([ex, ey]) =>
            `<circle cx="${ex}" cy="${ey}" r="2.7" fill="${H.sinusE}" fill-opacity="${isTen ? 0.45 : 0.85}" stroke="${H.boneRim}" stroke-width="0.45"/>`
          ).join('')}
          <ellipse cx="42" cy="42" rx="3.1" ry="2.6" fill="${H.sinusE}" fill-opacity="${isTen ? 0.58 : 0.85}" stroke="${H.boneRim}" stroke-width="0.55"/>
          <ellipse cx="58" cy="42" rx="3.1" ry="2.6" fill="${H.sinusE}" fill-opacity="${isTen ? 0.58 : 0.85}" stroke="${H.boneRim}" stroke-width="0.55"/>

          <!-- Bilateral Large Maxillary Sinuses (S#1 at 30,60) -->
          <path d="M18,48 C25,44 37,45 38.5,51 L38,71 C36,75 24,75 19,69 C16,64 16,53 18,48 Z"
                fill="${H.sinusM}" fill-opacity="${isTen ? 0.42 : 0.85}" stroke="${H.boneRim}" stroke-width="0.72"/>
          <path d="M82,48 C75,44 63,45 61.5,51 L62,71 C64,75 76,75 81,69 C84,64 84,53 82,48 Z"
                fill="${H.sinusM}" fill-opacity="${isTen ? 0.42 : 0.85}" stroke="${H.boneRim}" stroke-width="0.72"/>

          <!-- Central Nasal Cavity + Nasal Septum (S#8 at 50,55) -->
          <rect x="40" y="44" width="20" height="30" rx="4" fill="${H.air}" opacity="0.88"/>
          <line x1="50" y1="20" x2="50" y2="74" stroke="${H.boneRim}" stroke-width="0.85" stroke-linecap="round"/>

          <!-- OMU Drainage Channel: Ostiomeatal Unit (S#2 at 40,45) + Hiatus Semilunaris (S#4 at 40,48) + Uncinate Process (S#5 at 42,50) -->
          <path d="M37,49 Q40,46.5 41.5,43.5 M63,49 Q60,46.5 58.5,43.5" fill="none" stroke="${isTen ? '#fde047' : '#94a3b8'}" stroke-width="1.0" stroke-linecap="round"/>
          <path d="M40.5,53 Q41.5,49 43,47 M59.5,53 Q58.5,49 57,47" fill="none" stroke="${H.boneRim}" stroke-width="0.8" stroke-linecap="round"/>

          <!-- Middle Nasal Concha (S#6 at 45,50) & Inferior Nasal Concha (S#7 at 42,65) Scrolls -->
          <path d="M43.5,47 C47,47 47.5,54 44.5,55 C42.5,55 42.5,50 43.5,47 Z" fill="${H.muscle}" stroke="${H.boneRim}" stroke-width="0.4"/>
          <path d="M56.5,47 C53,47 52.5,54 55.5,55 C57.5,55 57.5,50 56.5,47 Z" fill="${H.muscle}" stroke="${H.boneRim}" stroke-width="0.4"/>
          <path d="M40.5,61 C45.5,60 46.5,68 42.5,69.5 C39.5,69.5 39,64 40.5,61 Z" fill="${H.muscle}" stroke="${H.boneRim}" stroke-width="0.45"/>
          <path d="M59.5,61 C54.5,60 53.5,68 57.5,69.5 C60.5,69.5 61,64 59.5,61 Z" fill="${H.muscle}" stroke="${H.boneRim}" stroke-width="0.45"/>

          <!-- Hard Palate Floor & Alveolar Ridge -->
          <path d="M28,76 Q50,74 72,76 L70,81 Q50,79 30,81 Z" fill="${H.bone}" stroke="${H.boneRim}" stroke-width="0.55"/>
        </g>
        ${idaEyes(50, 12.2, 2.0, 0.88)}`;
    }

    // 5. CT SAGITTAL SINUS (Facing LEFT: Frontal -> Ethmoid -> Sphenoid -> Sella + Hard Palate!)
    if (id === 'hn.ct.sinus_sag') {
      return `
        <!-- Soft Sagittal Face & Skull Profile Facing LEFT -->
        <path d="M24,8 C42,6 72,10 86,28 L86,92 L48,92 L46,78 L22,76 L20,62 L13,52 L21,40 C20,26 20,14 24,8 Z"
              fill="${H.soft}" opacity="0.44" stroke="${H.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Cranial Vault Bone & Anterior Skull Base -->
          <path d="M25,10 C42,8 70,12 84,30 L82,36 C68,20 44,16 32,20 L34,30 L56,33 L62,40 L71,39 L74,60 L66,64 L54,54 L26,48 L22,38 Z"
                fill="${H.bone}" stroke="${H.boneRim}" stroke-width="0.6"/>
          <!-- Frontal Brain Parenchyma Above Sinuses -->
          <path d="M35,18 C50,15 70,20 80,34 L73,37 L63,36 L55,31 L36,28 Z" fill="${H.cavity}" opacity="0.82"/>

          <!-- Glowing Frontal Sinus (S#1 at 25,20) -->
          <path d="M22,26 C21,16 26,13 30,18 C32,23 28,29 22,26 Z"
                fill="${H.sinusF}" fill-opacity="${isTen ? 0.56 : 0.85}" stroke="${H.boneRim}" stroke-width="0.55"/>

          <!-- Glowing Mint Ethmoid Sinus Cells (S#2 at 40,35) -->
          ${[[35,34],[41,33],[47,35],[38,39],[44,39]].map(([ex, ey]) =>
            `<ellipse cx="${ex}" cy="${ey}" rx="3.5" ry="2.7" fill="${H.sinusE}" fill-opacity="${isTen ? 0.52 : 0.85}" stroke="${H.boneRim}" stroke-width="0.45"/>`
          ).join('')}

          <!-- Glowing Lavender Sphenoid Sinus (S#3 at 62,45) -->
          <path d="M53,42 C56,38 66,38 69,43 C70,49 65,53 58,52 C53,51 51,46 53,42 Z"
                fill="${H.sinusS}" fill-opacity="${isTen ? 0.58 : 0.85}" stroke="${H.boneRim}" stroke-width="0.6"/>

          <!-- Sella Turcica Cup Right Above Sphenoid Sinus (S#4 at 65,38) -->
          <path d="M59,36 C61,40 68,40 70,35.5" fill="none" stroke="${H.boneRim}" stroke-width="1.15" stroke-linecap="round"/>
          <ellipse cx="64.5" cy="36.8" rx="3.4" ry="2.1" fill="${H.gland}" opacity="${isTen ? 0.85 : 0.55}"/>

          <!-- Nasal Cavity Airway & Curved Turbinates -->
          <path d="M22,48 L52,48 L62,56 L62,88 L52,88 L50,64 L24,62 Z" fill="${H.air}" opacity="0.88"/>
          <path d="M28,50 Q38,47 48,51 M26,57 Q38,54 49,58" fill="none" stroke="${H.muscle}" stroke-width="2.6" stroke-linecap="round" opacity="0.82"/>

          <!-- Hard Palate Horizontal Bone Shelf (S#5 at 35,65) -->
          <rect x="23" y="63" width="27" height="3.8" rx="1.9" fill="${H.bone}" stroke="${H.boneRim}" stroke-width="0.55"/>
          <!-- Soft Tongue Below Hard Palate -->
          <path d="M24,70 C32,68 44,70 48,77 L46,88 L26,86 Z" fill="${H.muscle}" opacity="0.62"/>
        </g>
        ${idaEyes(56, 22, 2.1, 0.92)}`;
    }

    // 6. CT AXIAL ORBIT (Two Globes + Lenses + Optic Nerves + Rectus Cones + Lamina Papyracea + Ethmoid!)
    if (id === 'hn.ct.orbit_ax') {
      return `
        <!-- Anterior Head/Face Axial Contour -->
        <path d="M12,48 C10,24 22,12 40,12 C46,12 48,8 50,8 C52,8 54,12 60,12 C78,12 90,24 88,48 C87,74 74,90 50,90 C26,90 13,74 12,48 Z"
              fill="${H.soft}" opacity="0.46" stroke="${H.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Bony Lateral Orbital Walls / Greater Wing Sphenoid (S#11 at 20,50) & Orbital Cones -->
          <path d="M16,24 L23,54 L36,60 M84,24 L77,54 L64,60" fill="none" stroke="${H.bone}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Retrobulbar Fat Cones (45 deg diverging cones!) -->
          <path d="M18,24 L42,24 L40,56 L26,52 Z" fill="${H.fat}" opacity="${isTen ? 0.34 : 0.25}"/>
          <path d="M82,24 L58,24 L60,56 L74,52 Z" fill="${H.fat}" opacity="${isTen ? 0.34 : 0.25}"/>

          <!-- Central Ethmoid Sinus Honeycomb (S#7 at 50,35) & Paper-Thin Lamina Papyracea (S#6 at 42,35) -->
          <rect x="42.5" y="21" width="15" height="29" rx="4.5" fill="${H.sinusE}" fill-opacity="${isTen ? 0.44 : 0.85}" stroke="${H.boneRim}" stroke-width="0.65"/>
          <line x1="50" y1="21" x2="50" y2="50" stroke="${H.boneRim}" stroke-width="0.5"/>
          <line x1="42.5" y1="30" x2="57.5" y2="30" stroke="${H.boneRim}" stroke-width="0.4" opacity="0.7"/>
          <line x1="42.5" y1="40" x2="57.5" y2="40" stroke="${H.boneRim}" stroke-width="0.4" opacity="0.7"/>

          <!-- Optic Canal (S#10 at 40,55) & Superior Orbital Fissure (S#9 at 35,58) -->
          <ellipse cx="40" cy="55" rx="2.6" ry="3.8" fill="${H.cavity}" stroke="${H.boneRim}" stroke-width="0.5"/>
          <ellipse cx="60" cy="55" rx="2.6" ry="3.8" fill="${H.cavity}" stroke="${H.boneRim}" stroke-width="0.5"/>
          <ellipse cx="34" cy="58" rx="3.2" ry="2.0" transform="rotate(-25 34 58)" fill="${H.cavity}" stroke="${H.cavityRim}" stroke-width="0.45"/>
          <ellipse cx="66" cy="58" rx="3.2" ry="2.0" transform="rotate(25 66 58)" fill="${H.cavity}" stroke="${H.cavityRim}" stroke-width="0.45"/>

          <!-- Medial Rectus (S#4 at 38,38) & Lateral Rectus (S#5 at 22,38) Muscles Converging to Apex -->
          <path d="M38.5,27 Q39.5,39 40,53 M21.5,27 Q25,40 34,55" fill="none" stroke="${H.muscle}" stroke-width="2.9" stroke-linecap="round"/>
          <path d="M61.5,27 Q60.5,39 60,53 M78.5,27 Q75,40 66,55" fill="none" stroke="${H.muscle}" stroke-width="2.9" stroke-linecap="round"/>

          <!-- Optic Nerve-Sheath Complex (S#3 at 35,45) Gently S-Curving to Optic Canal -->
          <path d="M30,34 C31,42 35,45 40,54 M70,34 C69,42 65,45 60,54" fill="none" stroke="${H.nerve}" stroke-width="2.5" stroke-linecap="round"/>

          <!-- Bilateral Luminous Globes (S#1 at 30,25) + Biconvex Lenses (S#2 at 30,15) -->
          <circle cx="30" cy="24.5" r="9.6" fill="${H.globe}" fill-opacity="${isTen ? 0.88 : 0.85}" stroke="${H.boneRim}" stroke-width="0.7"/>
          <circle cx="70" cy="24.5" r="9.6" fill="${H.globe}" fill-opacity="${isTen ? 0.88 : 0.85}" stroke="${H.boneRim}" stroke-width="0.7"/>
          <ellipse cx="30" cy="17.2" rx="4.2" ry="1.8" fill="${H.lens}" stroke="${H.cavityRim}" stroke-width="0.4"/>
          <ellipse cx="70" cy="17.2" rx="4.2" ry="1.8" fill="${H.lens}" stroke="${H.cavityRim}" stroke-width="0.4"/>

          <!-- Lacrimal Gland Superolateral (S#8 at 20,20) -->
          <ellipse cx="19.5" cy="20" rx="2.6" ry="4.0" transform="rotate(-18 19.5 20)" fill="${H.gland}" stroke="${H.boneRim}" stroke-width="0.4"/>
          <ellipse cx="80.5" cy="20" rx="2.6" ry="4.0" transform="rotate(18 80.5 20)" fill="${H.gland}" stroke="${H.boneRim}" stroke-width="0.4"/>

          <!-- Posterior Sphenoid Body / Brainstem Cushion -->
          <path d="M22,64 C32,60 68,60 78,64 C78,78 66,86 50,86 C34,86 22,78 22,64 Z" fill="${H.boneAlt}" opacity="0.65" stroke="${H.boneRim}" stroke-width="0.5"/>
        </g>
        ${idaEyes(50, 73.5, 2.4, 1.0)}`;
    }

    // 7. MRI-T2 CORONAL ORBIT (4 Rectus + Superior Oblique + Optic Nerve + Thin Floor + Maxillary Sinus!)
    if (id === 'hn.ct.orbit_cor') {
      return `
        <path d="M10,36 C10,12 28,6 50,6 C72,6 90,12 90,36 C90,62 82,84 72,90 L28,90 C18,84 10,62 10,36 Z"
              fill="${H.soft}" opacity="0.46" stroke="${H.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Frontal Brain Lobe Above Orbits -->
          <path d="M18,20 C24,10 36,9 50,9 C64,9 76,10 82,20 C72,22 60,21 50,23 C40,21 28,22 18,20 Z" fill="${H.boneAlt}" opacity="0.72" stroke="${H.boneRim}" stroke-width="0.5"/>

          <!-- Bilateral Rounded Bony Orbits Filled with Bright T2 Retrobulbar Fat -->
          <ellipse cx="32.5" cy="41" rx="15.5" ry="18.5" fill="${H.fat}" fill-opacity="${isTen ? 0.55 : 0.72}" stroke="${H.boneRim}" stroke-width="0.8"/>
          <ellipse cx="67.5" cy="41" rx="15.5" ry="18.5" fill="${H.fat}" fill-opacity="${isTen ? 0.55 : 0.72}" stroke="${H.boneRim}" stroke-width="0.8"/>

          <!-- Extraocular Muscles Around Optic Nerve (Right Orbit = S#1..6, Mirrored Left Orbit!) -->
          <!-- S#1 Superior Rectus + Levator (35,25) -->
          <ellipse cx="34.5" cy="25.5" rx="6.2" ry="2.8" fill="${H.muscle}" stroke="${H.boneRim}" stroke-width="0.45"/>
          <ellipse cx="65.5" cy="25.5" rx="6.2" ry="2.8" fill="${H.muscle}" stroke="${H.boneRim}" stroke-width="0.45"/>
          <!-- S#2 Inferior Rectus (35,55) -->
          <ellipse cx="34.5" cy="55" rx="5.8" ry="2.7" fill="${H.muscle}" stroke="${H.boneRim}" stroke-width="0.45"/>
          <ellipse cx="65.5" cy="55" rx="5.8" ry="2.7" fill="${H.muscle}" stroke="${H.boneRim}" stroke-width="0.45"/>
          <!-- S#3 Medial Rectus (42,40) -->
          <ellipse cx="42.5" cy="40.5" rx="2.7" ry="5.6" fill="${H.muscle}" stroke="${H.boneRim}" stroke-width="0.45"/>
          <ellipse cx="57.5" cy="40.5" rx="2.7" ry="5.6" fill="${H.muscle}" stroke="${H.boneRim}" stroke-width="0.45"/>
          <!-- S#4 Lateral Rectus (20,40) -->
          <ellipse cx="20.5" cy="40.5" rx="2.7" ry="5.6" fill="${H.muscle}" stroke="${H.boneRim}" stroke-width="0.45"/>
          <ellipse cx="79.5" cy="40.5" rx="2.7" ry="5.6" fill="${H.muscle}" stroke="${H.boneRim}" stroke-width="0.45"/>
          <!-- S#6 Superior Oblique (42,28) -->
          <circle cx="42.2" cy="28.5" r="2.5" fill="${H.gland}" stroke="${H.boneRim}" stroke-width="0.4"/>
          <circle cx="57.8" cy="28.5" r="2.5" fill="${H.gland}" stroke="${H.boneRim}" stroke-width="0.4"/>

          <!-- S#5 Optic Nerve (33,40) Surrounded by Bright T2 CSF Sheath Ring! -->
          <circle cx="33" cy="40.5" r="4.8" fill="${H.globe}" stroke="${H.cavityRim}" stroke-width="0.5"/>
          <circle cx="33" cy="40.5" r="2.8" fill="${H.nerve}" stroke="#0f172a" stroke-width="0.45"/>
          <circle cx="67" cy="40.5" r="4.8" fill="${H.globe}" stroke="${H.cavityRim}" stroke-width="0.5"/>
          <circle cx="67" cy="40.5" r="2.8" fill="${H.nerve}" stroke="#0f172a" stroke-width="0.45"/>

          <!-- S#7 Thin Orbital Floor (Maxilla at 35,62) Separating Orbit from Maxillary Sinus -->
          <path d="M21,60 Q33,63.2 44,60 M56,60 Q67,63.2 79,60" fill="none" stroke="${H.boneRim}" stroke-width="1.2" stroke-linecap="round"/>

          <!-- S#8 Bilateral Maxillary Sinuses (35,75) -->
          <path d="M22,64 C28,64 41,64 42,68 L41,82 C38,85 27,84 23,79 C21,75 21,67 22,64 Z"
                fill="${H.sinusM}" fill-opacity="${isTen ? 0.44 : 0.85}" stroke="${H.boneRim}" stroke-width="0.6"/>
          <path d="M78,64 C72,64 59,64 58,68 L59,82 C62,85 73,84 77,79 C79,75 79,67 78,64 Z"
                fill="${H.sinusM}" fill-opacity="${isTen ? 0.44 : 0.85}" stroke="${H.boneRim}" stroke-width="0.6"/>

          <!-- Central Nasal Cavity + Septum + S#9 Nasolacrimal Duct (45,65) -->
          <line x1="50" y1="24" x2="50" y2="82" stroke="${H.boneRim}" stroke-width="0.7"/>
          <circle cx="45" cy="65" r="2.1" fill="${H.cavity}" stroke="${H.cavityRim}" stroke-width="0.55"/>
          <circle cx="55" cy="65" r="2.1" fill="${H.cavity}" stroke="${H.cavityRim}" stroke-width="0.55"/>
        </g>
        ${idaEyes(50, 15.2, 2.2, 0.95)}`;
    }

    // 8. CT AXIAL TEMPORAL BONE (Cochlea Snail + Semicircular Canal + Ice-Cream Ossicles + IAC + Mastoid Honeycomb!)
    if (id === 'hn.ct.temporal') {
      return `
        <!-- Temporal Bone & Posterior Fossa Background -->
        <ellipse cx="50" cy="52" rx="44" ry="42" fill="${H.soft}" opacity="0.42" stroke="${H.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <!-- Soft Cerebellar Hemisphere / CPA Region Medially -->
        <path d="M46,60 C56,56 76,58 84,70 C84,82 72,88 54,86 C46,84 44,72 46,60 Z" fill="${H.boneAlt}" opacity="0.52" stroke="${H.boneRim}" stroke-width="0.45"/>

        <g${glow}>
          <!-- Dense Petrous Temporal Pyramid (Bone Window!) -->
          <path d="M12,38 C16,28 32,26 52,32 C68,37 82,45 80,56 C76,63 62,62 50,64 C44,72 38,84 26,84 C15,84 11,72 12,56 Z"
                fill="${H.bone}" stroke="${H.boneRim}" stroke-width="0.72" stroke-linejoin="round"/>

          <!-- S#1 External Auditory Canal (20,50) Entering from Left -->
          <path d="M10,46 L29,46 C31,46 31,54 29,54 L10,54 Z" fill="${H.air}" stroke="${H.cavityRim}" stroke-width="0.55"/>
          <!-- Tympanic Membrane Line -->
          <line x1="29.5" y1="46" x2="28.5" y2="54" stroke="${isTen ? '#5eead4' : '#94a3b8'}" stroke-width="0.65" stroke-dasharray="1.4 1"/>

          <!-- S#8 Epitympanum / Attic (38,40) + Middle Ear Tympanic Cavity -->
          <path d="M29,43 C32,35 41,34 43,41 C44,48 41,54 34,54 C30,54 28,49 29,43 Z"
                fill="${H.air}" stroke="${H.cavityRim}" stroke-width="0.55"/>

          <!-- S#2 Ossicles: Malleus Head + Incus Body ("ICE CREAM CONE" at 35,45!) -->
          <circle cx="34.2" cy="43.5" r="2.3" fill="${H.boneRim}" stroke="${isTen ? '#38bdf8' : '#64748b'}" stroke-width="0.4"/>
          <path d="M35.5,45.2 L39.2,48.5 L35.8,48.8 Z" fill="${H.boneAlt}" stroke="${H.boneRim}" stroke-width="0.35"/>

          <!-- S#3 Cute Glowing COCHLEA SNAIL SPIRAL (48,50)! -->
          <path d="M48,50 m-5.2,1.2 c0,-4.5 3.6,-7.2 7.2,-6.0 c3.0,1.0 4.0,4.5 2.4,7.0 c-1.5,2.2 -4.6,2.4 -6.0,0.6 c-1.2,-1.5 -0.4,-3.8 1.4,-4.0 c1.4,-0.2 2.2,1.0 1.4,2.0"
                fill="none" stroke="${H.cochlea}" stroke-width="1.65" stroke-linecap="round"/>

          <!-- S#4 Vestibule + Semicircular Canal Loop (45,38) -->
          <path d="M42.5,39.5 C40,35.5 43.5,32 47.5,33.5 C50.5,34.8 50.5,39 47.2,40.5 Z"
                fill="${H.cavity}" stroke="${H.cochlea}" stroke-width="1.25"/>

          <!-- S#5 Internal Auditory Canal (58,45) with Golden CN VII/VIII Strands! -->
          <path d="M51.5,43 L68,41 C71,41 72,49 68,49 L51.5,47 Z" fill="${H.cavity}" stroke="${H.cavityRim}" stroke-width="0.5"/>
          <path d="M52,44.2 L69,43.5 M52,46.0 L69,46.5" stroke="${H.nerve}" stroke-width="0.7" stroke-linecap="round"/>

          <!-- S#7 Mastoid Antrum (30,58) + S#6 Mastoid Air Cells Honeycomb (25,70) -->
          <ellipse cx="30" cy="58" rx="4.4" ry="3.5" fill="${H.sinusE}" fill-opacity="${isTen ? 0.52 : 0.85}" stroke="${H.boneRim}" stroke-width="0.5"/>
          ${[[21,64],[27,65],[33,66],[19,70],[25,71],[31,72],[22,76],[28,77]].map(([mx, my]) =>
            `<circle cx="${mx}" cy="${my}" r="2.7" fill="${H.sinusE}" fill-opacity="${isTen ? 0.45 : 0.85}" stroke="${H.boneRim}" stroke-width="0.45"/>`
          ).join('')}

          <!-- S#9 Sigmoid Sinus Plate (35,80) — Smooth Curved Posterior Wall -->
          <path d="M39,67 C37,74 35,79 31,84" fill="none" stroke="${H.vein}" stroke-width="2.6" stroke-linecap="round" opacity="0.72"/>
          <path d="M37.5,67 C35.5,74 33.5,79 29.5,84" fill="none" stroke="${H.boneRim}" stroke-width="0.85" stroke-linecap="round"/>
        </g>
        ${idaEyes(65, 73, 2.2, 0.95)}`;
    }

    // 9. SOFT TISSUE NECK LATERAL XR (Facing LEFT: Epiglottis Leaf + Vallecula + Trachea + Prevertebral Stripe!)
    if (id === 'hn.xr.neck_lat') {
      const cYs = [22, 33, 44, 55, 66, 77];
      return `
        <!-- Cute Smooth Lateral Neck Silhouette (Facing LEFT) -->
        <path d="M16,6 L78,6 L82,94 L20,94 L20,56 C14,52 12,42 15,34 L12,26 L18,18 Z"
              fill="${H.soft}" opacity="0.48" stroke="${H.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Mandible Chin Contour Anteriorly -->
          <path d="M14,34 C17,34 22,36 23,41 C22,45 18,46 14,44 Z" fill="${H.boneAlt}" stroke="${H.boneRim}" stroke-width="0.5"/>

          <!-- Continuous Dark Airway Column: Nasopharynx (S#1 30,15) -> Oropharynx (S#3 35,32) -> Hypopharynx (S#8 42,50) -> Trachea (S#9 38,75) -->
          <path d="M22,12 C34,11 45,14 45,24 L45,56 L42,64 L42,92 L34,92 L34,64 L32,54 L28,44 L29,34 L34,26 L22,22 Z"
                fill="${H.air}" stroke="${H.cavityRim}" stroke-width="0.5"/>

          <!-- Adenoid Pad in Nasopharynx Roof (S#1 at 30,15) -->
          <path d="M26,11 C32,11 40,13 43,18 C37,19 30,18 26,15 Z" fill="${H.gland}" opacity="0.72"/>

          <!-- Soft Palate Curving Down (S#2 at 25,25) -->
          <path d="M18,22 C24,22 29,25 31,31 C28,32 24,29 20,26 Z" fill="${H.muscle}" stroke="${H.boneRim}" stroke-width="0.4"/>

          <!-- Tongue Base + Vallecula Air Pocket (S#5 at 30,42) -->
          <path d="M16,32 C22,31 28,34 29,41 C27,45 21,46 16,44 Z" fill="${H.muscle}" opacity="0.65"/>
          <ellipse cx="30.5" cy="42.5" rx="2.2" ry="3.2" fill="${H.air}"/>

          <!-- Delicate Slim Leaf-Like Epiglottis (S#4 at 35,42 — "Normal Pinky Finger") -->
          <path d="M33.5,47.5 C33.5,43 34.5,39.5 36.2,39.2 C37.8,39.2 37.6,43.5 36.2,48 Z"
                fill="${H.cartilage}" stroke="${H.boneRim}" stroke-width="0.5"/>

          <!-- Floating Horseshoe Hyoid Bone (S#6 at 25,48) -->
          <path d="M22,47.5 Q26,46 30,48.5 Q26,50.5 22,49.5 Z" fill="${H.bone}" stroke="${H.boneRim}" stroke-width="0.5"/>

          <!-- Laryngeal Ventricle / Vocal Fold Slit (S#7 at 35,58) & Cricoid (S#11 at 38,65) -->
          <ellipse cx="36" cy="58" rx="4.5" ry="1.8" fill="${H.cavity}" stroke="${isTen ? '#5eead4' : '#94a3b8'}" stroke-width="0.55"/>
          <rect x="33.5" y="63.5" width="9.5" height="3.2" rx="1.6" fill="${H.cartilage}" opacity="0.82" stroke="${H.boneRim}" stroke-width="0.4"/>

          <!-- Subtle Tracheal Rings (S#9 at 38,75) -->
          ${[70,75,80,85].map(ty => `<line x1="34.5" y1="${ty}" x2="41.5" y2="${ty}" stroke="${H.cavityRim}" stroke-width="0.5" opacity="0.45"/>`).join('')}

          <!-- Sleek Prevertebral Soft Tissue Stripe (S#10 at 50,40 — Rule: C2 <= 7mm!) -->
          <path d="M46,16 L54,16 L54,88 L43,88 L43,64 L46,56 Z" fill="${H.gland}" fill-opacity="${isTen ? 0.34 : 0.35}" stroke="${isTen ? '#fda4af' : '#64748b'}" stroke-width="0.45" stroke-dasharray="2 1.5"/>

          <!-- Stacked Plump C2-C7 Cervical Vertebral Bodies Posteriorly -->
          ${cYs.map((y, i) => `
            <rect x="55" y="${y}" width="13.5" height="8.2" rx="2.6" fill="${H.bone}" stroke="${H.boneRim}" stroke-width="0.52"/>
            <rect x="70" y="${y + 1.5}" width="9" height="5.2" rx="2.2" fill="${H.bonePost}" opacity="0.72"/>
          `).join('')}
        </g>
        ${idaEyes(61.8, 48, 1.9, 0.9)}`;
    }

    // 10. CT AXIAL NASOPHARYNX (Trapezoid Airway + Torus Tubarius + Fossa of Rosenmuller + Parapharyngeal Fat!)
    if (id === 'hn.ct.naso') {
      return `
        <ellipse cx="50" cy="52" rx="44" ry="42" fill="${H.soft}" opacity="0.48" stroke="${H.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Anterior Maxillary Sinuses / Nasal Choanae -->
          <ellipse cx="32" cy="22" rx="9" ry="7" fill="${H.sinusM}" fill-opacity="${isTen ? 0.38 : 0.85}" stroke="${H.boneRim}" stroke-width="0.5"/>
          <ellipse cx="68" cy="22" rx="9" ry="7" fill="${H.sinusM}" fill-opacity="${isTen ? 0.38 : 0.85}" stroke="${H.boneRim}" stroke-width="0.5"/>

          <!-- S#5 Pterygoid Plates (28,35) -->
          <path d="M25,31 L30,38 L34,33 M75,31 L70,38 L66,33" fill="none" stroke="${H.bone}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>

          <!-- S#7 Bright Warm Parapharyngeal Fat Triangles (28,50) -->
          <polygon points="24,44 33,47 28,57" fill="${H.fat}" opacity="${isTen ? 0.72 : 0.35}" stroke="${H.boneRim}" stroke-width="0.35"/>
          <polygon points="76,44 67,47 72,57" fill="${H.fat}" opacity="${isTen ? 0.72 : 0.35}" stroke="${H.boneRim}" stroke-width="0.35"/>

          <!-- S#1 Central Trapezoid Nasopharynx Airway (50,45) with:
               S#3 Eustachian Tube Opening (40,40), S#2 Torus Tubarius Bumps (38,45), S#4 Fossa of Rosenmuller (35,52) -->
          <path d="M40,36 L60,36 C62,38 64,41 61,43 C58,44 58,47 61,48 C66,50 67,54 62,55 L38,55 C33,54 34,50 39,48 C42,47 42,44 39,43 C36,41 38,38 40,36 Z"
                fill="${H.air}" stroke="${H.cavityRim}" stroke-width="0.65"/>

          <!-- Highlighted Torus Tubarius Cushions (S#2 at 38,45) -->
          <ellipse cx="38.2" cy="45.2" rx="2.8" ry="3.2" fill="${H.gland}" stroke="${H.boneRim}" stroke-width="0.45"/>
          <ellipse cx="61.8" cy="45.2" rx="2.8" ry="3.2" fill="${H.gland}" stroke="${H.boneRim}" stroke-width="0.45"/>

          <!-- S#6 Paired Longus Colli Prevertebral Muscles (50,62) -->
          <ellipse cx="44.5" cy="62" rx="5.2" ry="3.8" fill="${H.muscle}" opacity="0.82" stroke="${H.boneRim}" stroke-width="0.4"/>
          <ellipse cx="55.5" cy="62" rx="5.2" ry="3.8" fill="${H.muscle}" opacity="0.82" stroke="${H.boneRim}" stroke-width="0.4"/>

          <!-- S#8 Carotid Space: ICA (25,62) & IJV -->
          <circle cx="25" cy="62" r="3.4" fill="${H.artery}" stroke="${H.boneRim}" stroke-width="0.5"/>
          <circle cx="75" cy="62" r="3.4" fill="${H.artery}" stroke="${H.boneRim}" stroke-width="0.5"/>
          <ellipse cx="19.5" cy="66" rx="3.8" ry="2.8" fill="${H.vein}" opacity="0.82" stroke="${H.boneRim}" stroke-width="0.45"/>
          <ellipse cx="80.5" cy="66" rx="3.8" ry="2.8" fill="${H.vein}" opacity="0.82" stroke="${H.boneRim}" stroke-width="0.45"/>

          <!-- Clivus / C1 Vertebral Body Posteriorly -->
          <rect x="37" y="70" width="26" height="15" rx="5.5" fill="${H.bone}" stroke="${H.boneRim}" stroke-width="0.6"/>
        </g>
        ${idaEyes(50, 77.5, 2.3, 0.95)}`;
    }

    // 11. CT AXIAL OROPHARYNX / HYOID (Base of Tongue + Vallecula + Palatine Tonsils + Submandibular + CCA/IJV!)
    if (id === 'hn.ct.oro') {
      return `
        <ellipse cx="50" cy="52" rx="44" ry="42" fill="${H.soft}" opacity="0.48" stroke="${H.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Anterior Mandible Jaw Arch -->
          <path d="M22,22 C28,11 40,9 50,9 C60,9 72,11 78,22" fill="none" stroke="${H.bone}" stroke-width="3.2" stroke-linecap="round"/>

          <!-- S#4 Bilateral Submandibular Glands (20,30) -->
          <ellipse cx="20.5" cy="31" rx="7.2" ry="5.5" transform="rotate(-22 20.5 31)" fill="${H.gland}" stroke="${H.boneRim}" stroke-width="0.55"/>
          <ellipse cx="79.5" cy="31" rx="7.2" ry="5.5" transform="rotate(22 79.5 31)" fill="${H.gland}" stroke="${H.boneRim}" stroke-width="0.55"/>

          <!-- S#5 U-Shaped Hyoid Bone (50,25) -->
          <path d="M36,27 Q50,21 64,27" fill="none" stroke="${H.boneRim}" stroke-width="1.9" stroke-linecap="round"/>

          <!-- S#1 Plump Base of Tongue (50,30) -->
          <ellipse cx="50" cy="31.5" rx="14.5" ry="6.2" fill="${H.muscle}" stroke="${H.boneRim}" stroke-width="0.5"/>

          <!-- S#2 Twin Vallecula / Oropharyngeal Airway (50,40) -->
          <path d="M36,39 C40,36 47,37 50,39.5 C53,37 60,36 64,39 C64,45 58,49 50,49 C42,49 36,45 36,39 Z"
                fill="${H.air}" stroke="${H.cavityRim}" stroke-width="0.6"/>

          <!-- S#3 Plump Palatine Tonsils (35,40) -->
          <ellipse cx="34.5" cy="40.5" rx="4.2" ry="5.2" fill="${H.gland}" stroke="${H.boneRim}" stroke-width="0.5"/>
          <ellipse cx="65.5" cy="40.5" rx="4.2" ry="5.2" fill="${H.gland}" stroke="${H.boneRim}" stroke-width="0.5"/>

          <!-- S#7 Retropharyngeal Space Stripe (50,52) -->
          <rect x="38" y="50.5" width="24" height="3.4" rx="1.7" fill="${H.fat}" opacity="${isTen ? 0.55 : 0.3}" stroke="${H.cavityRim}" stroke-width="0.35" stroke-dasharray="1.8 1.2"/>

          <!-- S#6 CCA / IJV Carotid Sheath (25,55) + SCM Muscle Lateral -->
          <ellipse cx="14.5" cy="56" rx="4.5" ry="9" transform="rotate(14 14.5 56)" fill="${H.muscle}" opacity="0.55"/>
          <ellipse cx="85.5" cy="56" rx="4.5" ry="9" transform="rotate(-14 85.5 56)" fill="${H.muscle}" opacity="0.55"/>
          <circle cx="26.5" cy="56" r="3.4" fill="${H.artery}" stroke="${H.boneRim}" stroke-width="0.5"/>
          <circle cx="73.5" cy="56" r="3.4" fill="${H.artery}" stroke="${H.boneRim}" stroke-width="0.5"/>
          <ellipse cx="21" cy="52" rx="3.8" ry="2.8" fill="${H.vein}" stroke="${H.boneRim}" stroke-width="0.45"/>
          <ellipse cx="79" cy="52" rx="3.8" ry="2.8" fill="${H.vein}" stroke="${H.boneRim}" stroke-width="0.45"/>

          <!-- Cervical Vertebral Body Posteriorly -->
          <rect x="37" y="61" width="26" height="17" rx="5.5" fill="${H.bone}" stroke="${H.boneRim}" stroke-width="0.6"/>
          <ellipse cx="50" cy="84" rx="9" ry="5.5" fill="${H.cavity}" stroke="${H.cavityRim}" stroke-width="0.45"/>
        </g>
        ${idaEyes(50, 69.5, 2.3, 0.95)}`;
    }

    // 12. CT AXIAL LARYNX / GLOTTIS (Thyroid Cartilage V + True Vocal Folds + Arytenoids + Pyriform + Thyroid Gland!)
    if (id === 'hn.ct.larynx') {
      return `
        <ellipse cx="50" cy="52" rx="44" ry="42" fill="${H.soft}" opacity="0.48" stroke="${H.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- S#1 V-Shaped Thyroid Cartilage Shield Anteriorly (50,25) -->
          <path d="M29,48 L46,23 Q50,19 54,23 L71,48" fill="none" stroke="${H.cartilage}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M29,48 L46,23 Q50,19 54,23 L71,48" fill="none" stroke="${H.boneRim}" stroke-width="0.7" stroke-linecap="round" stroke-linejoin="round"/>

          <!-- Central Diamond/Teardrop Glottic Airway -->
          <path d="M50,28 C54,36 56,46 53,53 L47,53 C44,46 46,36 50,28 Z" fill="${H.air}" stroke="${H.cavityRim}" stroke-width="0.6"/>

          <!-- S#2 Sleek True Vocal Folds (42,40) -->
          <path d="M49,29 L41,49 L45,51 L49.5,33 Z" fill="${H.muscle}" stroke="${H.boneRim}" stroke-width="0.45"/>
          <path d="M51,29 L59,49 L55,51 L50.5,33 Z" fill="${H.muscle}" stroke="${H.boneRim}" stroke-width="0.45"/>

          <!-- S#3 Triangular Arytenoid Cartilages (45,55) -->
          <polygon points="44.5,51 47.5,56.5 41.5,56.5" fill="${H.boneRim}" stroke="${H.cavityRim}" stroke-width="0.45"/>
          <polygon points="55.5,51 58.5,56.5 52.5,56.5" fill="${H.boneRim}" stroke="${H.cavityRim}" stroke-width="0.45"/>

          <!-- S#4 Paired Pyriform Sinuses (30,50) -->
          <ellipse cx="31" cy="50" rx="5.2" ry="3.4" transform="rotate(-24 31 50)" fill="${H.air}" stroke="${H.cavityRim}" stroke-width="0.5"/>
          <ellipse cx="69" cy="50" rx="5.2" ry="3.4" transform="rotate(24 69 50)" fill="${H.air}" stroke="${H.cavityRim}" stroke-width="0.5"/>

          <!-- S#5 Thyroid Gland Lobes (30,65) Hugging Lower Larynx/Trachea -->
          <ellipse cx="31" cy="64.5" rx="6.8" ry="5.5" transform="rotate(18 31 64.5)" fill="${H.thyroid}" opacity="0.88" stroke="${H.boneRim}" stroke-width="0.55"/>
          <ellipse cx="69" cy="64.5" rx="6.8" ry="5.5" transform="rotate(-18 69 64.5)" fill="${H.thyroid}" opacity="0.88" stroke="${H.boneRim}" stroke-width="0.55"/>

          <!-- S#6 CCA (20,60) & S#7 IJV (18,55) -->
          <circle cx="20.5" cy="61" r="3.4" fill="${H.artery}" stroke="${H.boneRim}" stroke-width="0.5"/>
          <circle cx="79.5" cy="61" r="3.4" fill="${H.artery}" stroke="${H.boneRim}" stroke-width="0.5"/>
          <ellipse cx="17.5" cy="54.5" rx="3.9" ry="2.8" fill="${H.vein}" stroke="${H.boneRim}" stroke-width="0.45"/>
          <ellipse cx="82.5" cy="54.5" rx="3.9" ry="2.8" fill="${H.vein}" stroke="${H.boneRim}" stroke-width="0.45"/>

          <!-- Cervical Vertebral Body Posteriorly -->
          <rect x="38" y="70" width="24" height="16" rx="5.5" fill="${H.bone}" stroke="${H.boneRim}" stroke-width="0.6"/>
        </g>
        ${idaEyes(50, 78, 2.2, 0.95)}`;
    }

    // 13. CT SAGITTAL NECK WITH CONTRAST (Facing LEFT: Nasopharynx -> Oropharynx -> Epiglottis -> False/True Cords -> Trachea!)
    if (id === 'hn.ct.neck_sag') {
      const cYs = [24, 34, 44, 54, 64, 74, 84];
      return `
        <path d="M16,6 L82,6 L84,96 L18,96 L18,56 C12,50 12,38 15,30 L18,16 Z"
              fill="${H.soft}" opacity="0.48" stroke="${H.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Clivus & Anterior Skull Base -->
          <path d="M32,6 L56,6 L58,22 L46,18 Z" fill="${H.boneAlt}" stroke="${H.boneRim}" stroke-width="0.5"/>

          <!-- Continuous Sagittal Airway Column (S#1 Naso 35,20 -> S#3 Oro 38,38 -> S#7 Hypo 45,55 -> S#12 Trachea 40,85) -->
          <path d="M24,14 C36,12 48,16 48,26 L48,60 L45,68 L45,94 L35,94 L35,68 L33,54 L31,44 L34,34 L36,24 L24,22 Z"
                fill="${H.air}" stroke="${H.cavityRim}" stroke-width="0.55"/>

          <!-- S#2 Soft Palate (30,30) -->
          <path d="M20,24 C27,24 32,27 34,34 C30,35 26,31 22,28 Z" fill="${H.muscle}" stroke="${H.boneRim}" stroke-width="0.45"/>

          <!-- Plump Tongue Cushion & Mandibular Symphysis -->
          <path d="M15,32 C24,30 31,34 32,43 C30,48 22,49 15,46 Z" fill="${H.muscle}" opacity="0.72"/>
          <ellipse cx="16" cy="48" rx="3.2" ry="4.5" fill="${H.bone}" stroke="${H.boneRim}" stroke-width="0.5"/>

          <!-- S#6 Hyoid Bone (25,50) + S#5 Vallecula (33,47) + S#4 Epiglottis (38,48) -->
          <rect x="22.5" y="48.5" width="5.5" height="3.2" rx="1.6" fill="${H.bone}" stroke="${H.boneRim}" stroke-width="0.5"/>
          <ellipse cx="33" cy="47" rx="2.0" ry="2.8" fill="${H.air}"/>
          <path d="M36,53 C36,48.5 37.5,45 39.2,44.8 C40.8,45 40.5,49 38.8,53.5 Z" fill="${H.cartilage}" stroke="${H.boneRim}" stroke-width="0.5"/>

          <!-- S#8 Vestibular Fold (38,58) + S#9 Laryngeal Ventricle (38,62) + S#10 Vocal Fold (38,65) -->
          <ellipse cx="38" cy="58.2" rx="4.2" ry="1.7" fill="${H.gland}" stroke="${H.boneRim}" stroke-width="0.4"/>
          <ellipse cx="38" cy="61.6" rx="4.5" ry="1.4" fill="${H.air}" stroke="${H.cavityRim}" stroke-width="0.45"/>
          <ellipse cx="38" cy="65.0" rx="4.2" ry="1.7" fill="${H.muscle}" stroke="${H.boneRim}" stroke-width="0.4"/>

          <!-- S#11 Cricoid Cartilage (40,72) & Tracheal Rings -->
          <rect x="35" y="70.5" width="10" height="3.2" rx="1.6" fill="${H.cartilage}" stroke="${H.boneRim}" stroke-width="0.45"/>
          ${[77,82,87,92].map(ty => `<line x1="35.5" y1="${ty}" x2="44.5" y2="${ty}" stroke="${H.cavityRim}" stroke-width="0.5" opacity="0.5"/>`).join('')}

          <!-- Cervical Spine + Spinal Cord Behind -->
          <rect x="70" y="20" width="7" height="72" rx="3.5" fill="${H.cavity}" stroke="${H.cavityRim}" stroke-width="0.45"/>
          <rect x="72" y="20" width="3.2" height="72" rx="1.6" fill="${isTen ? '#6ee7b7' : '#64748b'}" opacity="0.8"/>
          ${cYs.map(y => `<rect x="56" y="${y}" width="12.5" height="7.6" rx="2.4" fill="${H.bone}" stroke="${H.boneRim}" stroke-width="0.5"/>`).join('')}
        </g>
        ${idaEyes(62.2, 47.8, 1.9, 0.9)}`;
    }

    // 14. CT CORONAL LARYNX (Hourglass Double-Shelf: Epiglottis -> Pyriform -> False Cords -> Ventricle -> True Cords -> Subglottic Arches!)
    if (id === 'hn.ct.larynx_cor') {
      return `
        <path d="M12,10 L88,10 L86,92 L14,92 Z" fill="${H.soft}" opacity="0.46" stroke="${H.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Bilateral Thyroid Cartilage Wings & Lower Thyroid Lobes -->
          <path d="M24,30 L28,62 M76,30 L72,62" fill="none" stroke="${H.cartilage}" stroke-width="2.6" stroke-linecap="round"/>
          <ellipse cx="30" cy="76" rx="8.5" ry="11.5" fill="${H.thyroid}" opacity="0.72" stroke="${H.boneRim}" stroke-width="0.5"/>
          <ellipse cx="70" cy="76" rx="8.5" ry="11.5" fill="${H.thyroid}" opacity="0.72" stroke="${H.boneRim}" stroke-width="0.5"/>

          <!-- Classic Hourglass / Double-Shelf Coronal Larynx Airway!
               S#6 Subglottis (50,68) forms smooth graceful arched shoulders below vocal cords -->
          <path d="M36,12 L64,12 L62,38 C59,41 56,43 56,46 C59,47 61,49 61,50 C61,51 59,53 55,54 C55,57 59,62 61,68 L61,92 L39,92 L39,68 C41,62 45,57 45,54 C41,53 39,51 39,50 C39,49 41,47 44,46 C44,43 41,41 38,38 Z"
                fill="${H.air}" stroke="${H.cavityRim}" stroke-width="0.65"/>

          <!-- S#1 Cute Leaf-Shaped Epiglottis at Top Center (50,15) -->
          <path d="M40,17 C41,10 59,10 60,17 C58,22 42,22 40,17 Z" fill="${H.cartilage}" stroke="${H.boneRim}" stroke-width="0.6"/>

          <!-- S#2 Bilateral Pyriform Recesses (30,35) -->
          <path d="M25,28 C29,26 35,28 36,35 C36,41 31,44 27,41 C24,38 23,31 25,28 Z" fill="${H.air}" stroke="${H.cavityRim}" stroke-width="0.55"/>
          <path d="M75,28 C71,26 65,28 64,35 C64,41 69,44 73,41 C76,38 77,31 75,28 Z" fill="${H.air}" stroke="${H.cavityRim}" stroke-width="0.55"/>

          <!-- S#3 Vestibular (False) Folds (42,45) — Upper Plump Peach Shelves -->
          <path d="M32,41 C37,40 44,42 45,45.5 C44,48 37,48 32,47 Z" fill="${H.gland}" stroke="${H.boneRim}" stroke-width="0.45"/>
          <path d="M68,41 C63,40 56,42 55,45.5 C56,48 63,48 68,47 Z" fill="${H.gland}" stroke="${H.boneRim}" stroke-width="0.45"/>

          <!-- S#4 Laryngeal Ventricle Air Notches (42,50) — Clearly Visible! -->
          <ellipse cx="41.5" cy="50" rx="4.2" ry="1.8" fill="${H.air}" stroke="${H.cavityRim}" stroke-width="0.5"/>
          <ellipse cx="58.5" cy="50" rx="4.2" ry="1.8" fill="${H.air}" stroke="${H.cavityRim}" stroke-width="0.5"/>

          <!-- S#5 Vocal (True) Folds (42,55) — Lower Sharper Rose Shelves -->
          <path d="M32,52.5 C38,52 44.5,53 45.5,55.5 C44.5,58.5 38,59 32,58 Z" fill="${H.muscle}" stroke="${H.boneRim}" stroke-width="0.5"/>
          <path d="M68,52.5 C62,52 55.5,53 54.5,55.5 C55.5,58.5 62,59 68,58 Z" fill="${H.muscle}" stroke="${H.boneRim}" stroke-width="0.5"/>

          <!-- Tracheal Airway Rings Below Subglottis -->
          ${[74,80,86].map(ty => `<line x1="40" y1="${ty}" x2="60" y2="${ty}" stroke="${H.cavityRim}" stroke-width="0.5" opacity="0.45"/>`).join('')}
        </g>
        ${idaEyes(50, 15.8, 2.1, 0.9)}`;
    }

    // 15. TRANSVERSE THYROID ULTRASOUND (Butterfly Lobes + Isthmus + Trachea Air Shadow + CCA/IJV + Strap Muscles + Esophagus!)
    return `
      <!-- Linear Ultrasound Probe Field Window -->
      <path d="M12,10 L88,10 L94,88 Q50,96 6,88 Z" fill="${H.soft}" opacity="${isTen ? 0.65 : 0.85}" stroke="${H.softStroke}" stroke-width="0.7"/>
      <!-- Anterior Skin & Subcutaneous Echo Line -->
      <path d="M12,15 Q50,13 88,15" fill="none" stroke="${H.boneRim}" stroke-width="1.2" opacity="0.65"/>

      <g${glow}>
        <!-- S#6 Anterior Strap Muscles Ribbon (35,25) -->
        <path d="M18,24 Q34,20 48,24 L46,28 Q34,25 20,28 Z" fill="${H.cavity}" opacity="0.75" stroke="${H.cavityRim}" stroke-width="0.4"/>
        <path d="M82,24 Q66,20 52,24 L54,28 Q66,25 80,28 Z" fill="${H.cavity}" opacity="0.75" stroke="${H.cavityRim}" stroke-width="0.4"/>

        <!-- S#3 Trachea Bright Anterior Ring + Dark Posterior Acoustic Air Shadow (50,55) -->
        <path d="M39,55 C39,46 61,46 61,55 L64,90 L36,90 Z" fill="${H.air}" opacity="0.92"/>
        <path d="M40,54 C42,46.5 58,46.5 60,54" fill="none" stroke="${H.boneRim}" stroke-width="1.8" stroke-linecap="round"/>
        <!-- Reverberation Comet-Tail Echo Lines Inside Trachea Shadow -->
        ${[61,68,75].map(ry => `<path d="M43,${ry} Q50,${ry - 2.5} 57,${ry}" fill="none" stroke="${H.cavityRim}" stroke-width="0.45" opacity="0.35"/>`).join('')}

        <!-- S#7 Esophagus Target Ring Posterior-Left of Trachea (62,58) -->
        <ellipse cx="63" cy="58.5" rx="5.2" ry="3.8" fill="${H.cavity}" stroke="${H.boneRim}" stroke-width="0.55"/>
        <ellipse cx="63" cy="58.5" rx="2.2" ry="1.4" fill="${H.gland}" opacity="0.7"/>

        <!-- Cute Butterfly Thyroid Gland: S#1 Rt Lobe (30,45) + Lt Lobe (70,45) + S#2 Isthmus (50,30)! -->
        <path d="M41,29 L59,29 C65,28 76,30 78,42 C79,53 71,59 63,56 C59,54 58,47 58,40 L42,40 C42,47 41,54 37,56 C29,59 21,53 22,42 C24,30 35,28 41,29 Z"
              fill="${H.thyroid}" fill-opacity="${isTen ? 0.92 : 0.78}" stroke="${H.boneRim}" stroke-width="0.75" stroke-linejoin="round"/>

        <!-- S#4 Round Pulsatile CCA (15,50) & S#5 Compressible Oval IJV (12,40) -->
        <circle cx="15.5" cy="50" r="5.2" fill="${H.air}" stroke="${H.artery}" stroke-width="1.15"/>
        <circle cx="84.5" cy="50" r="5.2" fill="${H.air}" stroke="${H.artery}" stroke-width="1.15"/>
        <ellipse cx="12.5" cy="39.5" rx="6.2" ry="3.8" transform="rotate(-15 12.5 39.5)" fill="${H.air}" stroke="${H.vein}" stroke-width="1.05"/>
        <ellipse cx="87.5" cy="39.5" rx="6.2" ry="3.8" transform="rotate(15 87.5 39.5)" fill="${H.air}" stroke="${H.vein}" stroke-width="1.05"/>
      </g>
      <!-- Pure Ida 2-dot eyes right on the Thyroid Isthmus! -->
      ${idaEyes(50, 34, 2.2, 0.95)}`;
  }

  /* ============================================================================
   * ULTRA-DETAILED CHEST ANATOMY RENDERER — STYLE A (Soft Kawaii-Ida + Clean Pastel Ribcage Ref!)
   * All 11 Chest Views (CXR PA/Lat/AP + CT Axial Levels + CT Lung/Cor/Sag)
   * 1:1 mapped to S coordinates in raydieData.js + TEN / Film Grayscale support!
   * ============================================================================ */
  function chestPal(isTen, isLungWin) {
    return isTen ? {
      isTen: true,
      soft: '#142748', softStroke: '#5eead4',
      bone: 'url(#rdPastelL)',
      boneAlt: 'url(#rdPastelR)',
      bonePost: '#7dd3fc',
      boneRim: '#ffffff',
      lung: isLungWin ? '#13324a' : '#0b1e38',
      lungRim: '#5eead4',
      air: '#071124',
      airRim: '#7dd3fc',
      heart: 'url(#rdRoseGrad)',
      artery: '#fb7185',
      vein: '#38bdf8',
      pa: '#c4b5fd',
      fat: '#fef3c7',
      fissure: '#5eead4',
      diaph: '#1e3a5f',
      tube: '#fde047'
    } : {
      isTen: false,
      soft: 'url(#rdGraySoft)', softStroke: '#475569',
      bone: 'url(#rdGrayBone)',
      boneAlt: '#cbd5e1',
      bonePost: '#94a3b8',
      boneRim: '#f8fafc',
      lung: isLungWin ? '#1a222e' : '#080b10',
      lungRim: '#475569',
      air: '#04060a',
      airRim: '#64748b',
      heart: '#64748b',
      artery: '#cbd5e1',
      vein: '#94a3b8',
      pa: '#b8c4d4',
      fat: '#334155',
      fissure: '#94a3b8',
      diaph: '#475569',
      tube: '#f8fafc'
    };
  }

  function drawChestView(v, isTen) {
    const id = v.id;
    const isLungWin = id === 'chest.ct.lung' || id === 'chest.ct.cor';
    const C = chestPal(isTen, isLungWin);
    const glow = isTen ? ' filter="url(#rdVGlow)"' : '';

    // 1 & 3. CXR PA UPRIGHT & CXR AP SUPINE (Inspired by Clean Rounded Pastel Ribcage Reference!)
    if (id === 'chest.cxr.pa' || id === 'chest.cxr.ap') {
      const isAP = id === 'chest.cxr.ap';
      const clavY = isAP ? 10 : 12.5;
      const heartW = isAP ? 21 : 17;
      const ribYs = [22, 30, 38, 46, 54, 62, 70];
      return `
        <!-- Clean Rounded Torso + Neck + Shoulders Silhouette (Ref #1 & #3!) -->
        <path d="M38,2 L62,2 C65,7 72,9 84,13 C92,16 96,24 96,36 L94,96 L6,96 L4,36 C4,24 8,16 16,13 C28,9 35,7 38,2 Z"
              fill="${C.soft}" opacity="0.54" stroke="${C.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>

        <!-- Subtle Rounded Humeral Heads & Scapulae (PA pulled out S#20 at 8,25; AP overlapping lungs S#2 at 15,28) -->
        <g opacity="${isTen ? 0.55 : 0.45}">
          <circle cx="8" cy="21" r="4.8" fill="${C.bonePost}"/>
          <path d="M5,25 L1,36 L7,38 L11,26 Z" fill="${C.bonePost}"/>
          <circle cx="92" cy="21" r="4.8" fill="${C.bonePost}"/>
          <path d="M95,25 L99,36 L93,38 L89,26 Z" fill="${C.bonePost}"/>
          ${isAP
            ? `<path d="M12,18 L24,20 L20,38 L10,32 Z M88,18 L76,20 L80,38 L90,32 Z" fill="${C.bone}" opacity="0.55" stroke="${C.boneRim}" stroke-width="0.4"/>`
            : `<path d="M6,20 L13,22 L10,36 L4,31 Z M94,20 L87,22 L90,36 L96,31 Z" fill="${C.bone}" opacity="0.48" stroke="${C.boneRim}" stroke-width="0.35"/>`}
        </g>

        <!-- Midline Thoracic Spine Column Behind Mediastinum -->
        <g opacity="${isTen ? 0.36 : 0.32}">
          ${[6,14,22,30,38,46,54,62,70,78,86].map(y => `<rect x="44.5" y="${y}" width="11" height="6" rx="2" fill="${C.bonePost}"/>`).join('')}
        </g>

        <g${glow}>
          <!-- Luminous Translucent Lungs (Ref #2 Soft Teal-Navy Glow!) -->
          <path d="M46,16 C28,15 15,28 11,54 C9,68 9.5,79 12,83 Q28,70 46,74 Z"
                fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.72" stroke-linejoin="round"/>
          <path d="M54,16 C72,15 85,28 89,54 C91,68 90.5,79 88,83 Q72,73 54,77 Z"
                fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.72" stroke-linejoin="round"/>

          <!-- Graceful Layered Posterior Ribs (S#18 at 20,30) + Soft Anterior Costal Arch (Ref #1!) -->
          <g fill="none" stroke-linecap="round">
            ${ribYs.map((y, idx) => `
              <path d="M45,${y - 2} C31,${y - 4.5} 18,${y - 1} ${12 + idx * 0.4},${y + 4.5}" stroke="${C.bonePost}" stroke-width="2.1" opacity="${isTen ? 0.34 : 0.36}"/>
              <path d="M55,${y - 2} C69,${y - 4.5} 82,${y - 1} ${88 - idx * 0.4},${y + 4.5}" stroke="${C.bonePost}" stroke-width="2.1" opacity="${isTen ? 0.34 : 0.36}"/>
              ${idx < 5 ? `
                <path d="M14,${y + 6} Q28,${y + 11} 45,${y + 8}" stroke="${C.bone}" stroke-width="1.35" opacity="${isTen ? 0.24 : 0.25}"/>
                <path d="M86,${y + 6} Q72,${y + 11} 55,${y + 8}" stroke="${C.bone}" stroke-width="1.35" opacity="${isTen ? 0.24 : 0.25}"/>
              ` : ''}
            `).join('')}
          </g>

          <!-- Delicate Branching Pulmonary Vascular Markings (S#9 Rt Hilum 38,42 · S#8 Lt Hilum 62,40 Higher!) -->
          <g fill="none" stroke="${isTen ? '#7dd3fc' : '#64748b'}" stroke-linecap="round" opacity="0.48">
            <path d="M40,42 C34,36 28,32 22,30 M40,42 C33,44 25,49 18,56 M40,44 C35,53 29,62 24,68" stroke-width="1.15"/>
            <path d="M60,39 C66,33 72,29 78,27 M60,40 C67,43 75,48 82,55 M60,42 C65,52 71,61 76,68" stroke-width="1.15"/>
          </g>
          <ellipse cx="38.5" cy="42.5" rx="4.2" ry="5.2" fill="${C.pa}" opacity="${isTen ? 0.42 : 0.38}"/>
          <ellipse cx="61.5" cy="39.5" rx="4.2" ry="5.2" fill="${C.pa}" opacity="${isTen ? 0.42 : 0.38}"/>

          <!-- S#15 Minor (Horizontal) Fissure on Right Lung (26,46) -->
          <path d="M14,46.5 Q28,45.5 41,46" fill="none" stroke="${C.fissure}" stroke-width="0.65" stroke-dasharray="2.2 1.6" opacity="0.82"/>

          <!-- S#1 Trachea (50,18) -> S#2 Carina (50,31) -> S#3 Rt Main (45,34 Steeper) & S#4 Lt Main (56,35 Horizontal) -->
          <path d="M47.8,4 L52.2,4 L52.2,30 L61,36 L59.5,38.5 L50,32.5 L44,38.5 L42,36.5 L47.8,30 Z"
                fill="${C.air}" stroke="${C.airRim}" stroke-width="0.5"/>
          <!-- S#5 Right Paratracheal Stripe (46,22) -->
          <line x1="46.2" y1="16" x2="46.2" y2="29" stroke="${isTen ? '#5eead4' : '#cbd5e1'}" stroke-width="0.8" opacity="0.72"/>

          <!-- Mediastinum: S#6 Aortic Knob (58,27) + S#7 Main Pulmonary Artery (61,37) + Plump Heart (S#10 RA 36,56 · S#11 LV 67,58) -->
          <circle cx="57" cy="27.5" r="5.2" fill="${C.artery}" opacity="${isTen ? 0.85 : 0.62}" stroke="${C.boneRim}" stroke-width="0.45"/>
          <ellipse cx="59.5" cy="37" rx="4.6" ry="3.8" fill="${C.pa}" opacity="${isTen ? 0.78 : 0.58}" stroke="${C.boneRim}" stroke-width="0.4"/>
          <path d="M44,34 C37,42 34,54 36,66 C42,72 ${50 + heartW},73 ${52 + heartW},61 C${52 + heartW},48 62,38 56,34 Z"
                fill="${C.heart}" opacity="${isTen ? 0.92 : 0.85}" stroke="${C.boneRim}" stroke-width="0.65" stroke-linejoin="round"/>

          <!-- Graceful S-Curved Pastel Clavicles (S#17 PA 30,12 · S#3 AP 30,10) -->
          <path d="M12,${clavY + 3.5} C21,${clavY - 1.5} 34,${clavY - 0.5} 46,${clavY + 3.5}" fill="none" stroke="${C.bone}" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M88,${clavY + 3.5} C79,${clavY - 1.5} 66,${clavY - 0.5} 54,${clavY + 3.5}" fill="none" stroke="${C.bone}" stroke-width="2.5" stroke-linecap="round"/>

          <!-- Smooth Hemidiaphragm Domes (S#12 Rt 28,72 Higher than S#13 Lt 72,75) + Sharp S#14 Rt CP Angle (12,82) -->
          <path d="M8,83 Q27,69 48,75 Q73,72 92,84 L92,96 L8,96 Z"
                fill="${C.diaph}" stroke="${C.boneRim}" stroke-width="0.55"/>

          <!-- S#16 Gastric Air Bubble Under Left Dome (72,80) -->
          <ellipse cx="72" cy="80.5" rx="7.5" ry="4.2" fill="${C.air}" stroke="${C.airRim}" stroke-width="0.45"/>

          <!-- Subtle S#19 Breast Shadows (25,70) -->
          ${!isAP ? `
            <path d="M14,68 Q25,77 37,70 M86,68 Q75,77 63,70" fill="none" stroke="${C.boneRim}" stroke-width="0.5" opacity="0.28" stroke-dasharray="2 2"/>
          ` : `
            <!-- AP ICU Lines & Tubes (S#4 ETT 50,26 · S#5 CVC 44,32 · S#6 NG Tube 72,82) -->
            <path d="M50,2 L50,26" fill="none" stroke="${C.tube}" stroke-width="1.35" stroke-linecap="round"/>
            <circle cx="50" cy="26" r="1.4" fill="${C.tube}"/>
            <path d="M35,3 C39,14 43,22 44,33" fill="none" stroke="${isTen ? '#38bdf8' : '#e2e8f0'}" stroke-width="1.25" stroke-linecap="round"/>
            <circle cx="44" cy="33" r="1.3" fill="${isTen ? '#38bdf8' : '#e2e8f0'}"/>
            <path d="M52,2 L51.5,58 C51.5,68 62,76 72,82" fill="none" stroke="${isTen ? '#34d399' : '#cbd5e1'}" stroke-width="1.05" stroke-dasharray="2.4 1.4" stroke-linecap="round"/>
            <circle cx="72" cy="82" r="1.3" fill="${isTen ? '#34d399' : '#cbd5e1'}"/>
          `}
        </g>
        <!-- Pure Ida 2-dot eyes right on the Cute Heart! -->
        ${idaEyes(52, 56, 2.5, 1.05)}`;
    }

    // 2. CXR LEFT LATERAL (Posterior=LEFT, Anterior=RIGHT! Sternum right, T-Spine left, Fissures + Domes!)
    if (id === 'chest.cxr.lat') {
      const tYs = [12, 20, 28, 36, 44, 52, 60, 68, 76];
      return `
        <path d="M10,6 L84,8 C87,32 86,64 82,94 L10,94 Z" fill="${C.soft}" opacity="0.5" stroke="${C.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Luminous Lateral Lung Field (Dark Retrosternal S#1 72,35 & Retrocardiac S#2 30,60 Clear Spaces!) -->
          <path d="M24,14 C44,11 68,14 78,24 L78,78 Q50,74 22,86 C18,64 19,36 24,14 Z"
                fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.7"/>

          <!-- Stacked Thoracic Spine on LEFT (S#8 at 18,55 — Normal Spine Sign: Darker Inferiorly!) -->
          ${tYs.map((y, i) => `
            <rect x="13" y="${y}" width="10.5" height="6.2" rx="2.1" fill="${C.bone}" opacity="${(0.88 - i * 0.055).toFixed(2)}" stroke="${C.boneRim}" stroke-width="0.4"/>
          `).join('')}

          <!-- Anterior Sternum on RIGHT -->
          <rect x="77" y="18" width="4.4" height="14" rx="2" fill="${C.bone}" stroke="${C.boneRim}" stroke-width="0.45"/>
          <rect x="77.5" y="33.5" width="4.2" height="32" rx="2" fill="${C.bone}" stroke="${C.boneRim}" stroke-width="0.45"/>

          <!-- S#7 Vertical Trachea Air Column (50,20) -->
          <rect x="47.5" y="6" width="5" height="32" rx="2.5" fill="${C.air}" stroke="${C.airRim}" stroke-width="0.5"/>

          <!-- S#3 Major (Oblique) Fissure (50,50) & S#4 Minor (Horizontal) Fissure (62,45) -->
          <path d="M32,24 L68,78" fill="none" stroke="${C.fissure}" stroke-width="0.8" stroke-dasharray="2.4 1.6" opacity="0.85"/>
          <path d="M49,47 L76,45" fill="none" stroke="${C.fissure}" stroke-width="0.7" stroke-dasharray="2.2 1.5" opacity="0.82"/>

          <!-- Cute Plump Lateral Heart: S#5 RV Anterior (65,60) & S#6 LA Posterior (42,52) -->
          <path d="M40,46 C46,37 64,38 72,52 C76,62 74,73 64,76 C50,78 38,70 38,58 C38,53 38,49 40,46 Z"
                fill="${C.heart}" opacity="${isTen ? 0.92 : 0.84}" stroke="${C.boneRim}" stroke-width="0.65"/>

          <!-- Overlapping Hemidiaphragms: S#11 Rt Dome Full (45,82) & S#10 Lt Dome Silhouetted Anteriorly (60,80) + S#9 Post CP Angle (20,85) -->
          <path d="M18,86 Q44,74 78,80 L78,94 L18,94 Z" fill="${C.diaph}" opacity="0.72"/>
          <path d="M18,86 Q45,73 78,80" fill="none" stroke="${C.boneRim}" stroke-width="0.95" stroke-linecap="round"/>
          <path d="M21,88 Q42,78 60,80" fill="none" stroke="${isTen ? '#7dd3fc' : '#cbd5e1'}" stroke-width="0.8" stroke-dasharray="2.2 1.4" stroke-linecap="round"/>
        </g>
        ${idaEyes(56, 58, 2.3, 1.0)}`;
    }

    // 4. CT AXIAL THORACIC INLET (Manubrium + Trachea + Esophagus + 5 Great Vessels + Lung Apices!)
    if (id === 'chest.ct.inlet') {
      return `
        <ellipse cx="50" cy="52" rx="45" ry="38" fill="${C.soft}" opacity="0.52" stroke="${C.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Bilateral Dark S#8 Lung Apices (20,50) -->
          <ellipse cx="22" cy="52" rx="13" ry="18" fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.6"/>
          <ellipse cx="78" cy="52" rx="13" ry="18" fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.6"/>
          <!-- Anterior Manubrium & Clavicular Heads -->
          <rect x="37" y="19" width="26" height="6.5" rx="3.2" fill="${C.bone}" stroke="${C.boneRim}" stroke-width="0.55"/>
          <!-- Posterior Thoracic Vertebral Body -->
          <rect x="39" y="66" width="22" height="15" rx="5" fill="${C.bone}" stroke="${C.boneRim}" stroke-width="0.6"/>

          <!-- S#1 Trachea (50,45) & S#2 Esophagus Posterior-Left (53,55) -->
          <circle cx="50" cy="45" r="5.5" fill="${C.air}" stroke="${C.airRim}" stroke-width="0.65"/>
          <ellipse cx="53.5" cy="55.5" rx="4.2" ry="2.6" fill="${C.heart}" opacity="0.72" stroke="${C.boneRim}" stroke-width="0.45"/>

          <!-- Anterior Venous Layer: S#3 Rt Brachiocephalic V (38,38) & S#4 Lt Brachiocephalic V Crossing Anteriorly (62,34) -->
          <circle cx="38" cy="37.5" r="3.8" fill="${C.vein}" stroke="${C.boneRim}" stroke-width="0.5"/>
          <path d="M41,35 Q53,31 64,34" fill="none" stroke="${C.vein}" stroke-width="5.2" stroke-linecap="round"/>
          <path d="M41,35 Q53,31 64,34" fill="none" stroke="${C.boneRim}" stroke-width="0.45" stroke-linecap="round" opacity="0.65"/>

          <!-- Middle Arterial Layer: S#5 Brachiocephalic Trunk (45,40), S#6 Lt CCA (55,40), S#7 Lt Subclavian A (60,44) -->
          <circle cx="45" cy="40" r="3.1" fill="${C.artery}" stroke="${C.boneRim}" stroke-width="0.5"/>
          <circle cx="55" cy="39.5" r="2.7" fill="${C.artery}" stroke="${C.boneRim}" stroke-width="0.5"/>
          <circle cx="60" cy="44" r="2.9" fill="${C.artery}" stroke="${C.boneRim}" stroke-width="0.5"/>
        </g>
        ${idaEyes(50, 73.5, 2.2, 0.95)}`;
    }

    // 5. CT AXIAL AORTIC ARCH (Sausage-Shaped Arch + SVC + Trachea + Esophagus + Ant Mediastinum 4T Fat!)
    if (id === 'chest.ct.arch') {
      return `
        <ellipse cx="50" cy="52" rx="45" ry="40" fill="${C.soft}" opacity="0.52" stroke="${C.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Bilateral Dark S#6 Lungs in Mediastinal Window (20,50) -->
          <path d="M35,24 C17,26 10,44 12,64 C14,76 24,80 37,74 Z" fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.6"/>
          <path d="M65,24 C83,26 90,44 88,64 C86,76 76,80 63,74 Z" fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.6"/>
          <!-- Anterior Sternum & Posterior Vertebra -->
          <rect x="42" y="16" width="16" height="5.5" rx="2.6" fill="${C.bone}" stroke="${C.boneRim}" stroke-width="0.55"/>
          <rect x="39" y="68" width="22" height="15" rx="5" fill="${C.bone}" stroke="${C.boneRim}" stroke-width="0.6"/>

          <!-- S#5 Anterior Mediastinum Fat/Thymus Triangle (50,30) — 4T Zone! -->
          <polygon points="41,24 59,24 54,36 46,36" fill="${C.fat}" opacity="${isTen ? 0.45 : 0.3}" stroke="${C.boneRim}" stroke-width="0.4" stroke-dasharray="1.8 1.2"/>

          <!-- S#1 Classic Diagonal Sausage-Shaped Aortic Arch (52,45) -->
          <path d="M44,37 C49,33 59,40 64,51 C66,57 60,61 55,57 C50,51 43,44 44,37 Z"
                fill="${C.artery}" stroke="${C.boneRim}" stroke-width="0.65"/>

          <!-- S#2 Round SVC Right of Arch (36,45) -->
          <circle cx="36" cy="45" r="4.6" fill="${C.vein}" stroke="${C.boneRim}" stroke-width="0.55"/>

          <!-- S#3 Trachea (47,55) & S#4 Esophagus (52,62) -->
          <circle cx="47" cy="54.5" r="4.8" fill="${C.air}" stroke="${C.airRim}" stroke-width="0.6"/>
          <ellipse cx="52" cy="62" rx="3.8" ry="2.4" fill="${C.heart}" opacity="0.72" stroke="${C.boneRim}" stroke-width="0.4"/>
        </g>
        ${idaEyes(50, 75.5, 2.2, 0.95)}`;
    }

    // 6. CT AXIAL AORTOPULMONARY WINDOW (Asc Aorta + Desc Aorta + AP Window Fat + SVC + Azygos Arch!)
    if (id === 'chest.ct.apw') {
      return `
        <ellipse cx="50" cy="52" rx="45" ry="40" fill="${C.soft}" opacity="0.52" stroke="${C.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <path d="M35,24 C17,26 10,44 12,64 C14,76 24,80 37,74 Z" fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.6"/>
          <path d="M65,24 C83,26 90,44 88,64 C86,76 76,80 63,74 Z" fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.6"/>
          <rect x="42" y="16" width="16" height="5.5" rx="2.6" fill="${C.bone}" stroke="${C.boneRim}" stroke-width="0.55"/>
          <rect x="39" y="69" width="22" height="15" rx="5" fill="${C.bone}" stroke="${C.boneRim}" stroke-width="0.6"/>

          <!-- S#3 AP Window Fat Pocket (56,45) -->
          <ellipse cx="56" cy="46" rx="7.5" ry="6.2" fill="${C.fat}" opacity="${isTen ? 0.5 : 0.3}" stroke="${C.boneRim}" stroke-width="0.45" stroke-dasharray="1.8 1.2"/>

          <!-- S#1 Ascending Aorta (45,40) & S#2 Descending Aorta (60,65) -->
          <circle cx="45.5" cy="40" r="6.4" fill="${C.artery}" stroke="${C.boneRim}" stroke-width="0.6"/>
          <circle cx="60" cy="64.5" r="5.2" fill="${C.artery}" stroke="${C.boneRim}" stroke-width="0.6"/>

          <!-- S#4 SVC (35,42) + S#5 Azygos Arch Curving Into Posterior SVC (38,55) -->
          <path d="M36,44 C36,52 38,58 43,64" fill="none" stroke="${C.vein}" stroke-width="3.6" stroke-linecap="round"/>
          <circle cx="35.5" cy="42.5" r="4.8" fill="${C.vein}" stroke="${C.boneRim}" stroke-width="0.55"/>

          <!-- S#6 Trachea / Carina (48,55) -->
          <ellipse cx="48.5" cy="55" rx="6.2" ry="4.4" fill="${C.air}" stroke="${C.airRim}" stroke-width="0.6"/>
        </g>
        ${idaEyes(50, 76.5, 2.2, 0.95)}`;
    }

    // 7. CT AXIAL MAIN PA / CARINA (Slingshot PA Bifurcation Passing Behind Asc Aorta + Main Bronchi!)
    if (id === 'chest.ct.pa') {
      return `
        <ellipse cx="50" cy="52" rx="45" ry="40" fill="${C.soft}" opacity="0.52" stroke="${C.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <path d="M34,24 C16,26 10,44 12,64 C14,76 24,80 37,74 Z" fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.6"/>
          <path d="M66,24 C84,26 90,44 88,64 C86,76 76,80 63,74 Z" fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.6"/>
          <rect x="42" y="16" width="16" height="5.5" rx="2.6" fill="${C.bone}" stroke="${C.boneRim}" stroke-width="0.55"/>
          <rect x="39" y="71" width="22" height="14" rx="5" fill="${C.bone}" stroke="${C.boneRim}" stroke-width="0.6"/>

          <!-- S#1 Main Pulmonary Trunk (52,38) -> S#2 Rt PA (42,47) & S#3 Lt PA (62,47) Slingshot Bifurcation! -->
          <path d="M51,32 C56,33 58,40 60,44 L67,49 C69,51 67,55 63,53 L52,47 L38,51 C34,52 33,47 36,45 L46,41 C46,36 47,32 51,32 Z"
                fill="${C.pa}" stroke="${C.boneRim}" stroke-width="0.65" stroke-linejoin="round"/>

          <!-- Ascending Aorta Anterior to Rt PA + SVC -->
          <circle cx="43" cy="39" r="5.6" fill="${C.artery}" stroke="${C.boneRim}" stroke-width="0.55"/>
          <circle cx="34" cy="41" r="4.0" fill="${C.vein}" stroke="${C.boneRim}" stroke-width="0.5"/>

          <!-- S#4 Rt Main Bronchus (42,57) & S#5 Lt Main Bronchus (58,57) -->
          <circle cx="42.5" cy="57" r="3.8" fill="${C.air}" stroke="${C.airRim}" stroke-width="0.6"/>
          <circle cx="58" cy="57" r="3.8" fill="${C.air}" stroke="${C.airRim}" stroke-width="0.6"/>

          <!-- S#7 Esophagus (52,66) & S#6 Descending Aorta (62,68) -->
          <ellipse cx="52" cy="65.5" rx="3.8" ry="2.2" fill="${C.heart}" opacity="0.72" stroke="${C.boneRim}" stroke-width="0.4"/>
          <circle cx="62" cy="67.5" r="4.8" fill="${C.artery}" stroke="${C.boneRim}" stroke-width="0.55"/>
        </g>
        ${idaEyes(50, 78, 2.2, 0.95)}`;
    }

    // 8. CT AXIAL 4-CHAMBER HEART (RV Front + LV Left + RA Right + LA Back + Pulmonary Veins + Desc Aorta!)
    if (id === 'chest.ct.heart') {
      return `
        <ellipse cx="50" cy="52" rx="45" ry="40" fill="${C.soft}" opacity="0.52" stroke="${C.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <path d="M32,26 C15,28 10,46 12,64 C14,76 25,80 37,74 Z" fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.6"/>
          <path d="M68,26 C85,28 90,46 88,64 C86,76 75,80 63,74 Z" fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.6"/>
          <rect x="42" y="16" width="16" height="5.5" rx="2.6" fill="${C.bone}" stroke="${C.boneRim}" stroke-width="0.55"/>
          <rect x="39" y="72" width="22" height="14" rx="5" fill="${C.bone}" stroke="${C.boneRim}" stroke-width="0.6"/>

          <!-- S#6 Pulmonary Veins Entering LA (40,58) -->
          <path d="M32,59 L45,58 M68,59 L55,58" stroke="${C.artery}" stroke-width="3.2" stroke-linecap="round" opacity="0.82"/>

          <!-- 4-Chamber Plump Pastel Heart -->
          <!-- S#3 RA (35,50) -->
          <ellipse cx="36" cy="50" rx="8.2" ry="9.2" fill="${C.vein}" fill-opacity="${isTen ? 0.78 : 0.72}" stroke="${C.boneRim}" stroke-width="0.55"/>
          <!-- S#1 RV Anterior-Most (45,35) -->
          <path d="M38,40 C38,29 53,27 60,36 L52,47 L38,45 Z" fill="${C.vein}" fill-opacity="${isTen ? 0.9 : 0.78}" stroke="${C.boneRim}" stroke-width="0.55"/>
          <!-- S#4 LA Posterior-Most (50,58) -->
          <ellipse cx="50" cy="57.5" rx="9.5" ry="6.2" fill="${C.heart}" stroke="${C.boneRim}" stroke-width="0.55"/>
          <!-- S#2 Thick-Walled LV (60,45) -->
          <path d="M53,45 C58,36 72,38 72,50 C72,59 60,61 52,55 Z" fill="${C.artery}" stroke="${C.boneRim}" stroke-width="1.35"/>

          <!-- S#5 Descending Aorta Posterior to LA (60,68) -->
          <circle cx="60" cy="68" r="4.6" fill="${C.artery}" stroke="${C.boneRim}" stroke-width="0.55"/>
        </g>
        ${idaEyes(50, 79, 2.2, 0.95)}`;
    }

    // 9. CT AXIAL LUNG WINDOW (Major Fissures + Tapering Pulmonary Vessels + Clear Subpleural Periphery!)
    if (id === 'chest.ct.lung') {
      return `
        <ellipse cx="50" cy="52" rx="46" ry="41" fill="${C.soft}" opacity="0.46" stroke="${C.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Large Expanded Lungs in Lung Window (W1500/L-500) -->
          <path d="M44,20 C22,19 9,35 9,56 C9,74 22,82 39,76 L44,62 Z" fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.75"/>
          <path d="M56,20 C78,19 91,35 91,56 C91,74 78,82 61,76 L56,62 Z" fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.75"/>

          <!-- Crisp Curved Major Fissures: S#1 Rt Major Fissure (30,50) & S#2 Lt Major Fissure (70,52) -->
          <path d="M13,56 Q27,48 42,50" fill="none" stroke="${C.fissure}" stroke-width="0.75" stroke-dasharray="2.2 1.4" opacity="0.9"/>
          <path d="M87,58 Q73,50 58,52" fill="none" stroke="${C.fissure}" stroke-width="0.75" stroke-dasharray="2.2 1.4" opacity="0.9"/>

          <!-- S#5 Tapering Branching Pulmonary Vessels (25,35) Stopping 1 cm Short of S#6 Subpleural Periphery (12,60) -->
          <g fill="none" stroke="${isTen ? '#7dd3fc' : '#94a3b8'}" stroke-linecap="round" opacity="0.78">
            <path d="M38,44 C31,38 25,34 19,32 M29,37 L25,28 M38,48 C30,54 24,62 19,67 M28,57 L24,66" stroke-width="1.2"/>
            <path d="M62,44 C69,38 75,34 81,32 M71,37 L75,28 M62,48 C70,54 76,62 81,67 M72,57 L76,66" stroke-width="1.2"/>
          </g>

          <!-- Central Mediastinum + S#3 RUL Bronchus (35,45) + S#4 Bronchus Intermedius (42,55) -->
          <ellipse cx="50" cy="48" rx="11" ry="15" fill="${C.bonePost}" opacity="0.35"/>
          <circle cx="36" cy="45.5" r="3.4" fill="${C.air}" stroke="${C.airRim}" stroke-width="0.65"/>
          <circle cx="42" cy="54.5" r="3.6" fill="${C.air}" stroke="${C.airRim}" stroke-width="0.65"/>
          <circle cx="58" cy="52" r="3.6" fill="${C.air}" stroke="${C.airRim}" stroke-width="0.65"/>
          <rect x="40" y="69" width="20" height="14" rx="5" fill="${C.bone}" stroke="${C.boneRim}" stroke-width="0.6"/>
        </g>
        ${idaEyes(50, 76, 2.2, 0.95)}`;
    }

    // 10. CT CORONAL LUNG WINDOW (Full Tracheobronchial Tree + Minor Fissure + Bilateral Diaphragm Domes!)
    if (id === 'chest.ct.cor') {
      return `
        <path d="M36,4 L64,4 C74,10 88,18 92,36 L90,94 L10,94 L8,36 C12,18 26,10 36,4 Z" fill="${C.soft}" opacity="0.46" stroke="${C.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Bilateral Coronal Lungs -->
          <path d="M46,18 C27,16 14,32 12,58 L13,80 Q30,72 46,76 Z" fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.72"/>
          <path d="M54,18 C73,16 86,32 88,58 L87,80 Q70,74 54,78 Z" fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.72"/>

          <!-- S#7 Rt Minor Fissure (28,45) -->
          <path d="M14,45.5 Q28,44 43,45" fill="none" stroke="${C.fissure}" stroke-width="0.75" stroke-dasharray="2.2 1.4" opacity="0.88"/>

          <!-- Full Glowing Tracheobronchial Tree:
               S#1 Trachea (50,15) -> S#2 Carina (50,32) -> S#3 RUL (40,32), S#4 Bronchus Intermedius (44,40), S#5 LUL (60,38), S#6 LLL (58,48) -->
          <path d="M50,6 L50,32 M50,32 L44,39 L40,52 M46,35 L36,31 M50,32 L58,39 L58,52 M56,37 L67,35"
                fill="none" stroke="${C.air}" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M50,6 L50,32 M50,32 L44,39 L40,52 M46,35 L36,31 M50,32 L58,39 L58,52 M56,37 L67,35"
                fill="none" stroke="${C.airRim}" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round"/>

          <!-- Central Cute Heart Silhouette -->
          <path d="M44,46 C38,54 39,68 48,73 C58,74 67,68 65,56 C63,46 54,44 44,46 Z" fill="${C.heart}" opacity="0.88" stroke="${C.boneRim}" stroke-width="0.6"/>

          <!-- S#8 Rt Hemidiaphragm (30,78) & S#9 Lt Hemidiaphragm (70,80) -->
          <path d="M10,82 Q30,72 50,78 Q70,74 90,84 L90,94 L10,94 Z" fill="${C.diaph}" stroke="${C.boneRim}" stroke-width="0.55"/>
        </g>
        ${idaEyes(52, 60, 2.3, 1.0)}`;
    }

    // 11. CT SAGITTAL MEDIASTINUM (Posterior=LEFT, Anterior=RIGHT! Plane of Ludwig + 3 Mediastinal Compartments!)
    const sYs = [12, 20, 28, 36, 44, 52, 60, 68, 76, 84];
    return `
      <path d="M10,6 L86,8 L84,94 L10,94 Z" fill="${C.soft}" opacity="0.48" stroke="${C.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
      <g${glow}>
        <!-- Three Color-Tinted Mediastinal Compartments Below Plane of Ludwig (y=28):
             S#6 Anterior (70,40), S#7 Middle (50,50), S#8 Posterior (28,55) -->
        <rect x="64" y="28" width="13" height="44" rx="4" fill="${isTen ? '#fcd34d' : '#475569'}" opacity="${isTen ? 0.2 : 0.24}" stroke="${isTen ? '#fde047' : '#64748b'}" stroke-width="0.45" stroke-dasharray="2 1.4"/>
        <rect x="38" y="28" width="25" height="48" rx="5" fill="${isTen ? '#fb7185' : '#475569'}" opacity="${isTen ? 0.16 : 0.2}" stroke="${isTen ? '#fda4af' : '#64748b'}" stroke-width="0.45" stroke-dasharray="2 1.4"/>
        <rect x="24" y="28" width="13" height="54" rx="4" fill="${isTen ? '#a78bfa' : '#475569'}" opacity="${isTen ? 0.2 : 0.24}" stroke="${isTen ? '#c4b5fd' : '#64748b'}" stroke-width="0.45" stroke-dasharray="2 1.4"/>

        <!-- S#4 Thoracic Spine on LEFT (18,50) -->
        ${sYs.map(y => `<rect x="13" y="${y}" width="10" height="6" rx="2" fill="${C.bone}" stroke="${C.boneRim}" stroke-width="0.45"/>`).join('')}

        <!-- Sternum on RIGHT: S#1 Manubrium (80,20), S#2 Sternal Body (80,45), S#3 Xiphoid (78,65) -->
        <rect x="77" y="14" width="5.5" height="12.5" rx="2.2" fill="${C.bone}" stroke="${C.boneRim}" stroke-width="0.5"/>
        <rect x="77.5" y="28.5" width="4.8" height="29" rx="2.2" fill="${C.bone}" stroke="${C.boneRim}" stroke-width="0.5"/>
        <path d="M78,59 L81.5,59 L79,68 Z" fill="${C.boneAlt}" stroke="${C.boneRim}" stroke-width="0.45"/>

        <!-- S#5 Plane of Ludwig (Sternal Angle -> T4/T5 at y=28!) -->
        <line x1="23" y1="28" x2="77" y2="28" stroke="${isTen ? '#5eead4' : '#f8fafc'}" stroke-width="1.1" stroke-dasharray="3 2"/>

        <!-- Trachea + Great Vessels + Cute Plump Heart in Middle Mediastinum -->
        <rect x="46" y="8" width="5" height="28" rx="2.5" fill="${C.air}" stroke="${C.airRim}" stroke-width="0.5"/>
        <path d="M52,38 C52,24 34,24 34,38 L34,84" fill="none" stroke="${C.artery}" stroke-width="4.2" stroke-linecap="round" opacity="0.82"/>
        <path d="M40,48 C44,38 59,39 63,52 C65,64 59,74 49,74 C40,74 37,60 40,48 Z" fill="${C.heart}" stroke="${C.boneRim}" stroke-width="0.6"/>
      </g>
      ${idaEyes(51, 56, 2.2, 1.0)}`;
  }

  /* ============================================================================
   * ULTRA-DETAILED CVS ANATOMY RENDERER — STYLE A (Soft Kawaii-Ida)
   * All 17 CVS Views (Heart CXR / CT Cardiac Levels / Cardiac MRI / Angio & Echo PLAX)
   * 1:1 mapped to S coordinates in raydieData.js + TEN / Film Grayscale support!
   * ============================================================================ */
  function drawCVSView(v, isTen) {
    const id = v.id;
    const C = chestPal(isTen, false);
    const glow = isTen ? ' filter="url(#rdVGlow)"' : '';
    const myo = isTen ? '#fda4af' : '#475569';
    const blood = isTen ? '#e0f2fe' : '#e2e8f0';
    const rvCol = isTen ? '#7dd3fc' : '#94a3b8';

    // 1. HEART CXR PA (Color-Coded Right & Left Cardiac Contour Arcs + CTR Measurement Lines!)
    if (id === 'cvs.cxr.pa') {
      const ribYs = [22, 30, 38, 46, 54, 62, 70];
      return `
        <path d="M38,2 L62,2 C65,7 72,9 84,13 C92,16 96,24 96,36 L94,96 L6,96 L4,36 C4,24 8,16 16,13 C28,9 35,7 38,2 Z"
              fill="${C.soft}" opacity="0.48" stroke="${C.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Soft Translucent Lungs & Delicate Ribs -->
          <path d="M46,16 C28,15 15,28 11,54 C9,68 9.5,79 12,83 Q28,70 46,74 Z" fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.65"/>
          <path d="M54,16 C72,15 85,28 89,54 C91,68 90.5,79 88,83 Q72,73 54,77 Z" fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.65"/>
          <g fill="none" stroke="${C.bonePost}" stroke-width="1.6" stroke-linecap="round" opacity="0.26">
            ${ribYs.map(y => `<path d="M45,${y - 2} C31,${y - 4} 18,${y - 1} 12,${y + 4}"/><path d="M55,${y - 2} C69,${y - 4} 82,${y - 1} 88,${y + 4}"/>`).join('')}
          </g>
          <!-- Graceful Clavicles -->
          <path d="M12,15 C22,11 34,11 46,15 M88,15 C78,11 66,11 54,15" fill="none" stroke="${C.bone}" stroke-width="2.1" stroke-linecap="round" opacity="0.82"/>
          <!-- S#12 Descending Aorta Line Behind Heart (57,50) -->
          <line x1="57" y1="29" x2="56.5" y2="75" stroke="${isTen ? '#fb7185' : '#cbd5e1'}" stroke-width="0.9" stroke-dasharray="2.4 1.6" opacity="0.8"/>

          <!-- Plump Glowing Heart + Great Vessels -->
          <!-- S#1 SVC (40,28) + S#2 Azygos Arch (43,33) + S#4 IVC (38,70) -->
          <rect x="38.5" y="18" width="6.5" height="22" rx="3" fill="${C.vein}" opacity="0.72"/>
          <circle cx="43.5" cy="33" r="2.6" fill="${C.vein}" stroke="${C.boneRim}" stroke-width="0.45"/>
          <rect x="36.5" y="65" width="5.5" height="10" rx="2" fill="${C.vein}" opacity="0.72"/>
          <!-- S#5 Lt Subclavian (58,18) + S#6 Aortic Knob (60,27) + S#7 PA Trunk (63,37) + S#8 LA Appendage (64,45) -->
          <path d="M56,14 L59,25" stroke="${C.artery}" stroke-width="2.6" stroke-linecap="round" opacity="0.8"/>
          <circle cx="58" cy="27" r="5.2" fill="${C.artery}" stroke="${C.boneRim}" stroke-width="0.5"/>
          <ellipse cx="61" cy="37" rx="4.8" ry="4.0" fill="${C.pa}" stroke="${C.boneRim}" stroke-width="0.45"/>
          <ellipse cx="62.5" cy="45" rx="3.2" ry="3.2" fill="${C.heart}" opacity="0.82"/>
          <!-- Main Cardiac Silhouette: S#3 RA (35,55) & S#9 LV (68,58) -->
          <path d="M43,36 C36,44 33,55 36,68 C43,73 66,74 70,62 C72,51 64,40 56,36 Z"
                fill="${C.heart}" opacity="0.92" stroke="${C.boneRim}" stroke-width="0.65"/>

          <!-- Color-Coded Contour Highlight Arcs (Right: Sky/Cyan, Left 4 Bumps: Gold/Rose/Mint!) -->
          <path d="M38.5,20 L38.5,38" stroke="${isTen ? '#38bdf8' : '#f8fafc'}" stroke-width="1.35" stroke-linecap="round"/>
          <path d="M37,43 C33,51 33,60 36,68" fill="none" stroke="${isTen ? '#5eead4' : '#f8fafc'}" stroke-width="1.45" stroke-linecap="round"/>
          <path d="M59,22 C63,24 63,30 59,32" fill="none" stroke="${isTen ? '#fde047' : '#f8fafc'}" stroke-width="1.4" stroke-linecap="round"/>
          <path d="M62,33 C66,35 66,40 62,42" fill="none" stroke="${isTen ? '#c4b5fd' : '#f8fafc'}" stroke-width="1.4" stroke-linecap="round"/>
          <path d="M65,48 C71,53 72,62 67,69" fill="none" stroke="${isTen ? '#fb7185' : '#f8fafc'}" stroke-width="1.5" stroke-linecap="round"/>

          <!-- Diaphragm Domes -->
          <path d="M8,83 Q27,69 48,75 Q73,72 92,84 L92,96 L8,96 Z" fill="${C.diaph}" stroke="${C.boneRim}" stroke-width="0.5"/>

          <!-- S#10 Transverse Cardiac Ø (50,58) & S#11 Transverse Thoracic Ø (50,74) CTR Ruler Lines! -->
          <line x1="34.5" y1="58" x2="70.5" y2="58" stroke="${isTen ? '#fde047' : '#ffffff'}" stroke-width="0.95" stroke-dasharray="2.4 1.4"/>
          <line x1="11.5" y1="74" x2="88.5" y2="74" stroke="${isTen ? '#5eead4' : '#cbd5e1'}" stroke-width="0.9" stroke-dasharray="2.4 1.4"/>
        </g>
        ${idaEyes(52, 52.5, 2.5, 1.05)}`;
    }

    // 2. HEART CXR LATERAL (Posterior=LEFT, Anterior=RIGHT! RV 1/3 Sternum + LA Back + Aortic Arch + IVC!)
    if (id === 'cvs.cxr.lat') {
      const tYs = [12, 20, 28, 36, 44, 52, 60, 68, 76];
      return `
        <path d="M10,6 L84,8 C87,32 86,64 82,94 L10,94 Z" fill="${C.soft}" opacity="0.48" stroke="${C.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <path d="M24,14 C44,11 68,14 78,24 L78,78 Q50,74 22,86 C18,64 19,36 24,14 Z" fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.65"/>
          ${tYs.map(y => `<rect x="13" y="${y}" width="10" height="6" rx="2" fill="${C.bone}" opacity="0.65" stroke="${C.boneRim}" stroke-width="0.35"/>`).join('')}
          <rect x="77" y="18" width="4.4" height="48" rx="2.1" fill="${C.bone}" stroke="${C.boneRim}" stroke-width="0.45"/>

          <!-- S#3 Asc Aorta (62,28) -> S#4 Aortic Arch (45,20) -> S#5 Prox Desc Aorta (35,35) -->
          <path d="M62,44 C64,26 56,18 45,19 C36,20 33,29 33,44 L33,82" fill="none" stroke="${C.artery}" stroke-width="6.5" stroke-linecap="round" opacity="0.88"/>
          <path d="M62,44 C64,26 56,18 45,19 C36,20 33,29 33,44 L33,82" fill="none" stroke="${C.boneRim}" stroke-width="0.5" opacity="0.65"/>

          <!-- S#2 Pulmonary Trunk (60,40) -->
          <path d="M58,48 Q61,38 54,34" fill="none" stroke="${C.pa}" stroke-width="5.8" stroke-linecap="round" opacity="0.88"/>

          <!-- S#8 IVC Entering Posterior-Inferiorly (38,80) -->
          <path d="M38,86 L40,72" stroke="${C.vein}" stroke-width="5.5" stroke-linecap="round" opacity="0.85"/>

          <!-- Lateral Heart: S#1 RV Front Touching Lower 1/3 Sternum (65,60), S#6 LA Back-Top (40,50), S#7 LV Back-Bottom (45,68) -->
          <path d="M38,48 C43,38 62,38 71,52 C76,62 74,73 63,76 C49,79 38,72 37,61 C36,56 36,51 38,48 Z"
                fill="${C.heart}" stroke="${C.boneRim}" stroke-width="0.65"/>
          <!-- Subtle Divider Showing RV (ant) vs LA/LV (post) -->
          <path d="M52,42 Q54,58 50,76 M38,58 Q46,57 52,59" fill="none" stroke="${C.boneRim}" stroke-width="0.55" stroke-dasharray="2 1.4" opacity="0.72"/>

          <path d="M18,86 Q45,74 78,80 L78,94 L18,94 Z" fill="${C.diaph}" opacity="0.75"/>
          <path d="M18,86 Q45,74 78,80" fill="none" stroke="${C.boneRim}" stroke-width="0.9"/>
        </g>
        ${idaEyes(58, 59, 2.3, 1.0)}`;
    }

    // 3. CT THORACIC INLET ARTERIAL (2 Artery Pairs + 2 IJVs + Trachea + Esophagus + Clavicles!)
    if (id === 'cvs.ct.inlet') {
      return `
        <ellipse cx="50" cy="52" rx="45" ry="38" fill="${C.soft}" opacity="0.52" stroke="${C.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <ellipse cx="21" cy="55" rx="12" ry="17" fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.6"/>
          <ellipse cx="79" cy="55" rx="12" ry="17" fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.6"/>
          <!-- S#9 Clavicles Anteriorly (25,30) & Posterior Vertebra -->
          <rect x="18" y="27" width="24" height="5.5" rx="2.7" transform="rotate(14 30 30)" fill="${C.bone}" stroke="${C.boneRim}" stroke-width="0.5"/>
          <rect x="58" y="27" width="24" height="5.5" rx="2.7" transform="rotate(-14 70 30)" fill="${C.bone}" stroke="${C.boneRim}" stroke-width="0.5"/>
          <rect x="39" y="68" width="22" height="15" rx="5" fill="${C.bone}" stroke="${C.boneRim}" stroke-width="0.6"/>

          <!-- S#1 Trachea (50,50) & S#8 Esophagus (53,58) -->
          <circle cx="50" cy="50" r="5.2" fill="${C.air}" stroke="${C.airRim}" stroke-width="0.65"/>
          <ellipse cx="53" cy="58.5" rx="4.0" ry="2.5" fill="${C.heart}" opacity="0.72" stroke="${C.boneRim}" stroke-width="0.4"/>

          <!-- S#6 Rt IJV (36,38) & S#7 Lt IJV (64,38) -->
          <ellipse cx="35.5" cy="38" rx="4.4" ry="3.2" fill="${C.vein}" stroke="${C.boneRim}" stroke-width="0.5"/>
          <ellipse cx="64.5" cy="38" rx="4.4" ry="3.2" fill="${C.vein}" stroke="${C.boneRim}" stroke-width="0.5"/>

          <!-- 2 Arterial Pairs: S#2 Rt CCA (42,42), S#3 Lt CCA (58,42), S#4 Rt Subclavian (36,50), S#5 Lt Subclavian (64,50) -->
          <circle cx="42" cy="42" r="3.1" fill="${C.artery}" stroke="${C.boneRim}" stroke-width="0.5"/>
          <circle cx="58" cy="42" r="3.1" fill="${C.artery}" stroke="${C.boneRim}" stroke-width="0.5"/>
          <circle cx="36" cy="50" r="3.3" fill="${C.artery}" stroke="${C.boneRim}" stroke-width="0.5"/>
          <circle cx="64" cy="50" r="3.3" fill="${C.artery}" stroke="${C.boneRim}" stroke-width="0.5"/>
        </g>
        ${idaEyes(50, 75.5, 2.2, 0.95)}`;
    }

    // 4. CT 5-VESSEL LEVEL T3 (Manubrium + Crossing Lt BCV + Rt BCV + 3 Arch Branches!)
    if (id === 'cvs.ct.5vessel') {
      return `
        <ellipse cx="50" cy="52" rx="45" ry="40" fill="${C.soft}" opacity="0.52" stroke="${C.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <path d="M33,28 C16,30 10,46 12,64 C14,76 24,80 37,74 Z" fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.6"/>
          <path d="M67,28 C84,30 90,46 88,64 C86,76 76,80 63,74 Z" fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.6"/>
          <!-- S#6 Manubrium (50,22) & Vertebra -->
          <rect x="37" y="19" width="26" height="6.2" rx="3" fill="${C.bone}" stroke="${C.boneRim}" stroke-width="0.55"/>
          <rect x="39" y="69" width="22" height="15" rx="5" fill="${C.bone}" stroke="${C.boneRim}" stroke-width="0.6"/>

          <!-- S#5 Lt BCV Crossing Anteriorly Behind Manubrium (55,32) & S#4 Rt BCV (36,42) -->
          <path d="M38,37 Q52,30 65,34" fill="none" stroke="${C.vein}" stroke-width="5.6" stroke-linecap="round"/>
          <circle cx="36" cy="42" r="4.2" fill="${C.vein}" stroke="${C.boneRim}" stroke-width="0.55"/>

          <!-- 3 Arch Branches R->L: S#1 Brachiocephalic (46,42), S#2 Lt CCA (55,42), S#3 Lt Subclavian (61,48) -->
          <circle cx="46" cy="42" r="3.6" fill="${C.artery}" stroke="${C.boneRim}" stroke-width="0.55"/>
          <circle cx="55" cy="42" r="3.0" fill="${C.artery}" stroke="${C.boneRim}" stroke-width="0.55"/>
          <circle cx="61" cy="48" r="3.2" fill="${C.artery}" stroke="${C.boneRim}" stroke-width="0.55"/>

          <!-- S#7 Trachea (50,52) & S#8 Esophagus (54,60) -->
          <circle cx="50" cy="52" r="5.0" fill="${C.air}" stroke="${C.airRim}" stroke-width="0.6"/>
          <ellipse cx="54" cy="60" rx="3.8" ry="2.4" fill="${C.heart}" opacity="0.72" stroke="${C.boneRim}" stroke-width="0.4"/>
        </g>
        ${idaEyes(50, 76.5, 2.2, 0.95)}`;
    }

    // 5, 6, 7. CT ARCH / APW / MPA (Reuse Exact Chest Axial Levels with Matching CVS Landmarks!)
    if (id === 'cvs.ct.arch') return drawChestView({ ...v, id: 'chest.ct.arch' }, isTen);
    if (id === 'cvs.ct.apw') return drawChestView({ ...v, id: 'chest.ct.apw' }, isTen);
    if (id === 'cvs.ct.mpa') return drawChestView({ ...v, id: 'chest.ct.pa' }, isTen);

    // 8. CT HIGH CARDIAC — AORTIC VALVE T7 ("MERCEDES-BENZ" 3-CUSP AORTIC ROOT!)
    if (id === 'cvs.ct.high') {
      return `
        <ellipse cx="50" cy="52" rx="45" ry="40" fill="${C.soft}" opacity="0.52" stroke="${C.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <path d="M32,26 C15,28 10,46 12,64 C14,76 25,80 37,74 Z" fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.6"/>
          <path d="M68,26 C85,28 90,46 88,64 C86,76 75,80 63,74 Z" fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.6"/>
          <rect x="42" y="16" width="16" height="5.5" rx="2.6" fill="${C.bone}" stroke="${C.boneRim}" stroke-width="0.55"/>
          <rect x="39" y="73" width="22" height="13" rx="5" fill="${C.bone}" stroke="${C.boneRim}" stroke-width="0.6"/>

          <!-- S#2 RVOT Anterior-Left-Superior (58,30) -->
          <ellipse cx="57" cy="31" rx="9.5" ry="6.8" transform="rotate(-14 57 31)" fill="${rvCol}" opacity="0.88" stroke="${C.boneRim}" stroke-width="0.55"/>
          <!-- S#3 Right Atrium / Auricle (35,42) -->
          <ellipse cx="36" cy="43" rx="8.5" ry="10.5" fill="${C.vein}" opacity="0.8" stroke="${C.boneRim}" stroke-width="0.55"/>
          <!-- S#4 Left Atrium Posterior (52,60) + S#5 Lt Auricle (65,42) -->
          <ellipse cx="52" cy="59.5" rx="11.5" ry="6.8" fill="${C.heart}" stroke="${C.boneRim}" stroke-width="0.55"/>
          <path d="M59,49 C64,46 69,44 68,39 C65,37 60,40 58,44 Z" fill="${C.heart}" stroke="${C.boneRim}" stroke-width="0.5"/>

          <!-- S#1 Central Aortic Root / Valve ("MERCEDES-BENZ SIGN" 3-Cusp at 50,45!) -->
          <circle cx="50" cy="45" r="7.4" fill="${C.artery}" stroke="${C.boneRim}" stroke-width="0.85"/>
          <path d="M50,45 L50,37.8 M50,45 L43.8,48.6 M50,45 L56.2,48.6" stroke="#ffffff" stroke-width="0.95" stroke-linecap="round"/>

          <!-- S#6 Descending Aorta (62,70) -->
          <circle cx="62" cy="70" r="4.6" fill="${C.artery}" stroke="${C.boneRim}" stroke-width="0.55"/>
        </g>
        ${idaEyes(50, 79.5, 2.2, 0.95)}`;
    }

    // 9. CT LOW CARDIAC 4-CHAMBER (RV + LV + IVS + RA + LA + TV + MV + Pericardial Rim!)
    if (id === 'cvs.ct.low') {
      return `
        <ellipse cx="50" cy="52" rx="45" ry="40" fill="${C.soft}" opacity="0.52" stroke="${C.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <path d="M30,26 C14,28 10,46 12,64 C14,76 25,80 37,74 Z" fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.6"/>
          <path d="M70,26 C86,28 90,46 88,64 C86,76 75,80 63,74 Z" fill="${C.lung}" stroke="${C.lungRim}" stroke-width="0.6"/>
          <rect x="42" y="15" width="16" height="5.5" rx="2.6" fill="${C.bone}" stroke="${C.boneRim}" stroke-width="0.55"/>
          <rect x="39" y="73" width="22" height="13" rx="5" fill="${C.bone}" stroke="${C.boneRim}" stroke-width="0.6"/>

          <!-- Thin Pericardial Envelope -->
          <ellipse cx="51" cy="46" rx="23.5" ry="20.5" fill="none" stroke="${C.fissure}" stroke-width="0.55" stroke-dasharray="2 1.6" opacity="0.72"/>

          <!-- S#4 RA (34,50) & S#1 RV Front (45,30) -->
          <ellipse cx="35.5" cy="50" rx="8.2" ry="9.2" fill="${C.vein}" opacity="0.78" stroke="${C.boneRim}" stroke-width="0.55"/>
          <path d="M36,41 C37,27 54,25 62,34 L53,45 L36,43 Z" fill="${rvCol}" opacity="0.88" stroke="${C.boneRim}" stroke-width="0.55"/>
          <!-- S#5 LA Back (52,58) & S#2 Thick-Walled LV (62,45) -->
          <ellipse cx="52" cy="58" rx="9.5" ry="6.4" fill="${C.heart}" stroke="${C.boneRim}" stroke-width="0.55"/>
          <path d="M53,45 C58,34 73,37 73,49 C73,58 61,61 52,55 Z" fill="${C.artery}" stroke="${C.boneRim}" stroke-width="1.5"/>
          <!-- S#3 Interventricular Septum (52,40) -->
          <path d="M49,47 Q53,40 60,34" fill="none" stroke="${C.boneRim}" stroke-width="2.1" stroke-linecap="round"/>
          <!-- S#6 Tricuspid Valve (40,42) & S#7 Mitral Valve (56,52) Leaflets -->
          <path d="M36,44 L44,41 M52,54 L60,51" stroke="${isTen ? '#fde047' : '#ffffff'}" stroke-width="1.25" stroke-linecap="round"/>

          <!-- S#8 Thoracic Desc Aorta (62,70) -->
          <circle cx="62" cy="70" r="4.6" fill="${C.artery}" stroke="${C.boneRim}" stroke-width="0.55"/>
        </g>
        ${idaEyes(50, 79.5, 2.2, 0.95)}`;
    }

    // 10. CARDIAC MRI 4-CHAMBER (Horizontal Long-Axis: Apex Down! LV/RV + LA/RA + MV/TV!)
    if (id === 'cvs.mri.4ch') {
      return `
        <ellipse cx="50" cy="52" rx="44" ry="43" fill="${C.soft}" opacity="0.46" stroke="${C.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- S#8 RA (38,22) & S#7 LA (60,22) Top Atria -->
          <ellipse cx="38" cy="24" rx="13" ry="12" fill="${rvCol}" opacity="0.78" stroke="${myo}" stroke-width="1.6"/>
          <ellipse cx="62" cy="24" rx="13" ry="12" fill="${blood}" opacity="0.86" stroke="${myo}" stroke-width="1.8"/>
          <!-- S#4 RV Free Wall (25,55) + S#3 Thick LV Lateral Wall (70,60) + S#1 LV Apex Down (50,85) -->
          <path d="M25,38 C20,56 32,76 47,84 L49,40 Z" fill="${rvCol}" opacity="0.82" stroke="${myo}" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M51,40 C68,40 76,58 68,75 C63,83 55,87 50,86 C48,74 49,56 51,40 Z" fill="${blood}" opacity="0.92" stroke="${myo}" stroke-width="3.6" stroke-linejoin="round"/>
          <!-- S#2 Interventricular Septum (50,55) -->
          <path d="M50,38 L50,85" stroke="${myo}" stroke-width="3.4" stroke-linecap="round"/>
          <!-- S#6 Tricuspid Valve (38,40) & S#5 Mitral Valve (60,40) -->
          <path d="M31,40 L45,42 M54,40 L68,40" stroke="${isTen ? '#fde047' : '#ffffff'}" stroke-width="1.5" stroke-linecap="round"/>
        </g>
        ${idaEyes(61, 30, 2.2, 0.95)}`;
    }

    // 11. CARDIAC MRI 2-CHAMBER (Vertical Long-Axis: LA Left -> LV Ant Wall Top / Inf Wall Bottom -> Apex Right!)
    if (id === 'cvs.mri.2ch') {
      return `
        <ellipse cx="50" cy="52" rx="44" ry="42" fill="${C.soft}" opacity="0.46" stroke="${C.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- S#4 Left Atrium on Left (25,40) -->
          <ellipse cx="26" cy="40" rx="14" ry="15" fill="${blood}" opacity="0.84" stroke="${myo}" stroke-width="2.2"/>
          <!-- LV Cavity: S#1 Anterior Wall Top (60,30), S#2 Inferior Wall Bottom (45,70), S#3 Apex Right-Down (80,60) -->
          <path d="M37,33 C52,24 72,30 82,52 C85,60 80,68 70,71 C55,75 40,70 34,54 Z"
                fill="${blood}" opacity="0.92" stroke="${myo}" stroke-width="4.2" stroke-linejoin="round"/>
          <!-- Mitral Valve Plane -->
          <path d="M36,34 L34,53" stroke="${isTen ? '#fde047' : '#ffffff'}" stroke-width="1.6" stroke-linecap="round"/>
        </g>
        ${idaEyes(26, 40, 2.3, 1.0)}`;
    }

    // 12. CARDIAC MRI SHORT-AXIS (Iconic Donut LV + Papillary Muscles + Crescent RV + Septum!)
    if (id === 'cvs.mri.sax') {
      return `
        <ellipse cx="50" cy="52" rx="44" ry="42" fill="${C.soft}" opacity="0.46" stroke="${C.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- S#2 Crescent RV Hugging Left Side of LV (30,48) -->
          <path d="M47,29 C24,29 17,46 21,62 C25,74 37,78 48,72 C38,65 37,42 47,29 Z"
                fill="${rvCol}" opacity="0.86" stroke="${myo}" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- S#1 Iconic Thick-Walled Donut LV (58,50) & S#3 Septum (45,50) -->
          <circle cx="59" cy="50" r="20.5" fill="${myo}" stroke="${C.boneRim}" stroke-width="0.7"/>
          <circle cx="59" cy="50" r="12.5" fill="${blood}" opacity="0.95"/>
          <!-- S#4 Paired Papillary Muscles Inside LV Donut (62,58 & Anterolateral) -->
          <circle cx="63.5" cy="56.5" r="3.2" fill="${myo}" stroke="${C.boneRim}" stroke-width="0.4"/>
          <circle cx="63.5" cy="43.5" r="2.8" fill="${myo}" stroke="${C.boneRim}" stroke-width="0.4"/>
        </g>
        ${idaEyes(57, 50, 2.2, 0.95)}`;
    }

    // 13. CARDIAC MRI 3-CHAMBER LVOT (LA -> MV -> LV -> Aortic Valve / LVOT Rising Up!)
    if (id === 'cvs.mri.3ch') {
      return `
        <ellipse cx="50" cy="52" rx="44" ry="42" fill="${C.soft}" opacity="0.46" stroke="${C.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Ascending Aorta / S#2 LVOT & Aortic Valve (55,35) -->
          <path d="M51,42 L58,14 L70,18 L63,46 Z" fill="${C.artery}" opacity="0.85" stroke="${C.boneRim}" stroke-width="0.7"/>
          <!-- S#4 Left Atrium (25,35) -->
          <ellipse cx="26" cy="36" rx="13.5" ry="13" fill="${blood}" opacity="0.84" stroke="${myo}" stroke-width="2.2"/>
          <!-- S#1 Left Ventricle (50,65) -->
          <path d="M36,44 C46,38 62,40 68,54 C72,68 62,84 46,84 C34,82 28,66 36,44 Z"
                fill="${blood}" opacity="0.92" stroke="${myo}" stroke-width="4.0" stroke-linejoin="round"/>
          <!-- S#3 Mitral Valve (38,45) & Aortic Valve Leaflets (55,35) -->
          <path d="M34,42 L43,48" stroke="${isTen ? '#fde047' : '#ffffff'}" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M52,36 L63,34" stroke="${isTen ? '#fde047' : '#ffffff'}" stroke-width="1.6" stroke-linecap="round"/>
        </g>
        ${idaEyes(26, 36, 2.2, 0.95)}`;
    }

    // 14. CORONARY ANGIOGRAPHY LCA (RAO Caudal: Catheter -> LM -> LAD + Diagonal + LCx + OM!)
    if (id === 'cvs.angio.lca') {
      const bg = isTen ? '' : '<rect x="0" y="0" width="100" height="100" fill="#cbd5e1"/>';
      const v1 = isTen ? '#fb7185' : '#111827';
      const v2 = isTen ? '#fde047' : '#1f2937';
      const cath = isTen ? '#5eead4' : '#334155';
      return `${bg}
        <!-- Ghosted Cute Heart Silhouette Behind Coronary Tree -->
        <path d="M34,24 C20,38 22,68 48,84 C74,78 82,52 68,30 C58,20 44,18 34,24 Z" fill="${isTen ? '#162a4d' : '#94a3b8'}" opacity="0.34" stroke="${isTen ? '#5eead4' : '#64748b'}" stroke-width="0.45" stroke-dasharray="2 2"/>
        <g${glow} fill="none" stroke-linecap="round" stroke-linejoin="round">
          <!-- S#6 Catheter Tip (20,22) -->
          <path d="M6,38 Q12,24 22,22" stroke="${cath}" stroke-width="2.1"/>
          <!-- S#1 Left Main (30,25) -->
          <path d="M22,22 L34,28" stroke="${v1}" stroke-width="3.6"/>
          <!-- S#2 LAD Sweeping Down Interventricular Groove (55,60) + S#3 Diagonal Branches (60,45) -->
          <path d="M34,28 C44,33 52,44 56,58 C59,70 62,80 68,88" stroke="${v1}" stroke-width="2.8"/>
          <path d="M48,38 C56,40 64,44 72,50 M54,51 C63,53 70,58 76,65" stroke="${v2}" stroke-width="1.6"/>
          <!-- Septal Perforators off LAD -->
          <path d="M46,42 L43,49 M52,52 L48,59 M56,64 L52,70" stroke="${v1}" stroke-width="0.95" opacity="0.8"/>
          <!-- S#4 LCx Curving Down Left AV Groove (35,55) + S#5 Obtuse Marginals (45,75) -->
          <path d="M34,28 C30,40 31,52 36,64 C40,72 46,79 52,84" stroke="${v1}" stroke-width="2.4"/>
          <path d="M33,48 C39,55 44,64 46,76 M36,62 C44,68 48,75 50,82" stroke="${v2}" stroke-width="1.5"/>
        </g>`;
    }

    // 15. CORONARY ANGIOGRAPHY RCA (LAO Classic C-Shape: Origin -> SA/Conal -> Acute Marginal -> AV Nodal + PDA!)
    if (id === 'cvs.angio.rca') {
      const bg = isTen ? '' : '<rect x="0" y="0" width="100" height="100" fill="#cbd5e1"/>';
      const v1 = isTen ? '#fb7185' : '#111827';
      const v2 = isTen ? '#fde047' : '#1f2937';
      const cath = isTen ? '#5eead4' : '#334155';
      return `${bg}
        <path d="M26,22 C16,40 22,74 52,86 C78,80 84,48 68,26 C56,16 36,16 26,22 Z" fill="${isTen ? '#162a4d' : '#94a3b8'}" opacity="0.34" stroke="${isTen ? '#5eead4' : '#64748b'}" stroke-width="0.45" stroke-dasharray="2 2"/>
        <g${glow} fill="none" stroke-linecap="round" stroke-linejoin="round">
          <!-- Catheter to S#1 RCA Origin (30,20) -->
          <path d="M10,32 Q18,22 29,20" stroke="${cath}" stroke-width="2.1"/>
          <!-- Classic C-Shaped RCA Sweep -->
          <path d="M29,20 C44,18 54,28 54,44 C54,60 48,74 58,82 L76,84" stroke="${v1}" stroke-width="3.0"/>
          <!-- S#3 SA Nodal Branch Up (28,12) & S#2 Conal Branch (38,18) -->
          <path d="M33,19 C31,14 28,11 25,9" stroke="${v2}" stroke-width="1.4"/>
          <path d="M38,20 C43,17 48,17 53,19" stroke="${v2}" stroke-width="1.35"/>
          <!-- S#4 Acute Marginal Branch (60,50) -->
          <path d="M54,44 C61,48 69,53 76,60" stroke="${v2}" stroke-width="1.7"/>
          <!-- S#5 AV Nodal Branch (55,80) & S#6 PDA Posterior Interventricular (70,82) -->
          <path d="M55,78 L54,70" stroke="${v2}" stroke-width="1.35"/>
          <path d="M58,82 C66,83 74,83 84,80" stroke="${v1}" stroke-width="2.1"/>
        </g>`;
    }

    // 16. AORTOGRAM ARCH (Ascending Aorta -> Arch -> Brachiocephalic + Lt CCA + Lt Subclavian + Vertebral/Thyrocervical/ITA!)
    if (id === 'cvs.angio.arch') {
      const bg = isTen ? '' : '<rect x="0" y="0" width="100" height="100" fill="#cbd5e1"/>';
      const v1 = isTen ? '#fb7185' : '#111827';
      const v2 = isTen ? '#fde047' : '#1f2937';
      return `${bg}
        <g${glow} fill="none" stroke-linecap="round" stroke-linejoin="round">
          <!-- S#1 Asc Aorta (35,70) -> S#2 Aortic Arch (50,45) -> Descending Aorta -->
          <path d="M32,88 C32,68 34,50 48,44 C62,38 72,48 72,66 L72,92" stroke="${v1}" stroke-width="7.2"/>
          <!-- S#3 Brachiocephalic Trunk (40,35) -> S#5 Rt CCA (38,15) & S#4 Rt Subclavian (25,30) -->
          <path d="M42,44 L39,30 L38,8" stroke="${v1}" stroke-width="3.2"/>
          <path d="M39,30 C32,29 22,30 12,35" stroke="${v1}" stroke-width="2.8"/>
          <!-- S#8 Vertebral A (28,15), S#9 Thyrocervical Trunk (30,22), S#10 Internal Thoracic A (28,45) -->
          <path d="M27,30 L27,10" stroke="${v2}" stroke-width="1.6"/>
          <path d="M31,29 L30,19 M30,22 L25,19" stroke="${v2}" stroke-width="1.25"/>
          <path d="M29,31 L27,54" stroke="${v2}" stroke-width="1.35"/>
          <!-- S#6 Lt CCA (52,15) & S#7 Lt Subclavian A (65,25) -->
          <path d="M51,42 L52,8" stroke="${v1}" stroke-width="2.6"/>
          <path d="M60,42 C64,31 66,22 76,18" stroke="${v1}" stroke-width="2.8"/>
          <path d="M65,27 L64,12" stroke="${v2}" stroke-width="1.4"/>
        </g>`;
    }

    // 17. ECHO PARASTERNAL LONG AXIS (PLAX) — US Sector Fan: RV Top + IVS + LV + LV Post Wall + Aortic Root + LA + MV + Pericardium!
    return `
      <!-- Echo Sector Fan Window -->
      <path d="M40,6 L60,6 L94,86 Q50,96 6,86 Z" fill="${C.soft}" opacity="${isTen ? 0.68 : 0.88}" stroke="${C.softStroke}" stroke-width="0.7"/>
      <g${glow}>
        <!-- S#1 RV Cavity at Top (50,25) -->
        <path d="M34,20 Q52,18 68,26 L64,34 Q48,30 30,33 Z" fill="${C.air}" stroke="${rvCol}" stroke-width="0.8"/>
        <!-- S#2 Interventricular Septum IVS (45,40) -->
        <path d="M24,38 Q44,36 62,38 L62,43 Q44,41 24,44 Z" fill="${myo}" stroke="${C.boneRim}" stroke-width="0.5"/>
        <!-- S#3 LV Cavity Middle (40,52) + S#5 Aortic Root Right-Upper (72,42) -->
        <path d="M20,44 Q42,41 62,42 L84,38 L86,49 L64,53 Q44,64 20,62 Z" fill="${C.air}" stroke="${C.airRim}" stroke-width="0.6"/>
        <!-- S#6 Left Atrium Bottom-Right (72,62) -->
        <ellipse cx="72" cy="61" rx="12" ry="9" fill="${C.air}" stroke="${C.heart}" stroke-width="0.75"/>
        <!-- S#4 LV Posterior Wall (40,68) -->
        <path d="M18,64 Q42,66 60,68 L58,74 Q40,72 16,70 Z" fill="${myo}" stroke="${C.boneRim}" stroke-width="0.5"/>
        <!-- S#7 Mitral Valve Leaflets Opening Toward IVS (60,55) -->
        <path d="M62,48 L54,53 M62,62 L55,58" stroke="${isTen ? '#fde047' : '#ffffff'}" stroke-width="1.5" stroke-linecap="round"/>
        <!-- Aortic Valve Cusps in S#5 Aortic Root -->
        <path d="M68,42 L74,44 M68,48 L74,45" stroke="${isTen ? '#fde047' : '#ffffff'}" stroke-width="1.2" stroke-linecap="round"/>
        <!-- S#8 Bright Posterior Pericardium Line (45,78) -->
        <path d="M14,76 Q46,79 84,74" fill="none" stroke="${C.boneRim}" stroke-width="1.8" stroke-linecap="round"/>
      </g>
      ${idaEyes(40, 52, 2.2, 0.95)}`;
  }

  /* ============================================================================
   * STYLE A — SOFT KAWAII-IDA ABD & GI RENDERER (ALL 22 VIEWS!)
   * Plain AXR (2), Barium & ERCP (5), Ultrasound (5), CT / MRI / Angio (10)
   * ============================================================================ */
  function giPal(isTen) {
    return isTen ? {
      soft: '#102446', softStroke: '#38bdf8',
      cavity: '#071124', gas: '#050c1a', gasRim: '#5eead4',
      liver: '#fda4af', liverDeep: '#fb7185', liverRim: '#ffe4e6',
      gb: '#6ee7b7', gbLumen: '#064e3b', gbRim: '#d1fae5',
      stomach: '#bae6fd', stomachLumen: '#0b2545', stomachRim: '#e0f2fe',
      pancreas: '#fde68a', pancRim: '#fef9c3',
      spleen: '#c4b5fd', spleenRim: '#ede9fe',
      bowel: '#fed7aa', bowelRim: '#ffedd5',
      colon: '#fecdd3', colonRim: '#ffe4e6',
      barium: '#f8fafc', bariumMid: '#e0f2fe', bariumRim: '#7dd3fc',
      duct: '#5eead4', pd: '#fde047',
      artery: '#fb7185', vein: '#38bdf8', portal: '#67e8f9',
      kidney: '#a5b4fc', bone: '#e0f2fe', boneRim: '#ffffff',
      muscle: '#3b4e6b', fat: '#fef08a', usSector: '#0d223f', usParen: '#fda4af'
    } : {
      soft: '#1b222c', softStroke: '#475569',
      cavity: '#070a10', gas: '#030508', gasRim: '#64748b',
      liver: 'url(#rdGrayOrgan)', liverDeep: 'url(#rdGrayOrganDeep)', liverRim: '#cbd5e1',
      gb: '#334155', gbLumen: '#080c14', gbRim: '#94a3b8',
      stomach: '#475569', stomachLumen: '#090e16', stomachRim: '#94a3b8',
      pancreas: '#8893a3', pancRim: '#cbd5e1',
      spleen: 'url(#rdGrayOrgan)', spleenRim: '#cbd5e1',
      bowel: '#4f5a68', bowelRim: '#94a3b8',
      colon: '#3e4856', colonRim: '#94a3b8',
      barium: '#f8fafc', bariumMid: '#e2e8f0', bariumRim: '#ffffff',
      duct: '#e2e8f0', pd: '#cbd5e1',
      artery: '#e2e8f0', vein: '#94a3b8', portal: '#cbd5e1',
      kidney: '#8994a4', bone: '#e2e8f0', boneRim: '#f8fafc',
      muscle: '#475569', fat: '#18202c', usSector: '#11161f', usParen: '#64748b'
    };
  }

  function drawGIView(v, isTen) {
    const id = v.id;
    const G = giPal(isTen);
    const glow = isTen ? ' filter="url(#rdVGlow)"' : '';

    // Shared US Sector Fan Shell helper
    const usFan = `<path d="M38,6 L62,6 L95,85 Q50,96 5,85 Z" fill="${G.usSector}" opacity="${isTen ? 0.72 : 0.92}" stroke="${G.softStroke}" stroke-width="0.65"/>`;

    // Shared Axial Abdomen CT Body Shell + Vertebra helper
    const ctShell = (vertY) => {
      const vy = vertY || 72;
      return `
        <ellipse cx="50" cy="50" rx="45" ry="38" fill="${G.soft}" opacity="0.54" stroke="${G.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <ellipse cx="50" cy="50" rx="40.5" ry="33.5" fill="${G.cavity}" opacity="0.82" stroke="${G.softStroke}" stroke-width="0.35"/>
        <!-- Vertebral Body + Posterior Elements -->
        <rect x="43" y="${vy - 6}" width="14" height="11" rx="4.2" fill="${G.bone}" stroke="${G.boneRim}" stroke-width="0.5"/>
        <path d="M44,${vy + 3} L46,${vy + 10} L50,${vy + 12} L54,${vy + 10} L56,${vy + 3}" fill="none" stroke="${G.bone}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>`;
    };

    // =========================================================================
    // 1. PLAIN AXR SUPINE (Liver/Spleen/Kidneys/Psoas/Properitoneal Fat + Peripheral Colon Haustra + Central SB Valvulae!)
    // =========================================================================
    if (id === 'gi.axr.supine') {
      return `
        <!-- Soft Abdomen Contour -->
        <path d="M12,4 C30,2 70,2 88,4 C93,34 93,66 88,96 L12,96 C7,66 7,34 12,4 Z"
              fill="${G.soft}" opacity="0.52" stroke="${G.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <!-- S#13 Properitoneal Fat Line (10,55) -->
        <path d="M10.5,24 C8.8,44 8.8,64 11.5,82 M89.5,24 C91.2,44 91.2,64 88.5,82" fill="none" stroke="${G.fat}" stroke-width="1.4" stroke-linecap="round" opacity="${isTen ? 0.65 : 0.4}"/>
        <g${glow}>
          <!-- Lower Ribcage + Lumbar Spine + Pelvic Brim -->
          <g fill="none" stroke="${G.bone}" stroke-width="1.35" opacity="0.34" stroke-linecap="round">
            <path d="M44,8 Q26,11 14,22 M56,8 Q74,11 86,22 M44,16 Q28,19 18,28 M56,16 Q72,19 82,28"/>
          </g>
          ${[12, 21, 30, 39, 48, 57, 66].map(y => `<rect x="45" y="${y}" width="10" height="6.2" rx="1.8" fill="${G.bone}" opacity="0.45" stroke="${G.boneRim}" stroke-width="0.3"/>`).join('')}
          <path d="M22,74 C16,66 28,62 42,72 L58,72 C72,62 84,66 78,74 C76,88 64,95 50,94 C36,95 24,88 22,74 Z"
                fill="${G.bone}" opacity="0.28" stroke="${G.boneRim}" stroke-width="0.45"/>

          <!-- S#11 Bilateral Psoas Margins (38,60) -->
          <path d="M45,38 L36,68 M55,38 L64,68" fill="none" stroke="${G.muscle}" stroke-width="4.2" stroke-linecap="round" opacity="0.55"/>
          <path d="M44,39 L35,68 M56,39 L65,68" fill="none" stroke="${G.boneRim}" stroke-width="0.65" stroke-dasharray="2.4 1.4" opacity="0.72"/>

          <!-- S#12 Bilateral Renal Outlines (35,42 & 65,38) -->
          <ellipse cx="35" cy="42" rx="6.2" ry="10" fill="${G.kidney}" opacity="0.52" stroke="${G.boneRim}" stroke-width="0.45"/>
          <ellipse cx="65" cy="38" rx="6.2" ry="10" fill="${G.kidney}" opacity="0.46" stroke="${G.boneRim}" stroke-width="0.45"/>

          <!-- S#1 Liver Shadow RUQ (25,25) & Spleen LUQ -->
          <path d="M13,15 C24,10 42,13 48,20 C41,28 31,34 15,37 C12,30 12,21 13,15 Z"
                fill="${G.liver}" opacity="0.88" stroke="${G.liverRim}" stroke-width="0.55"/>
          <ellipse cx="83" cy="21" rx="5.5" ry="9" fill="${G.spleen}" opacity="0.72" stroke="${G.spleenRim}" stroke-width="0.45"/>

          <!-- S#2 Stomach Gas Bubble (62,25) + S#3 Duodenal Bulb (45,35) -->
          <path d="M55,16 C64,13 73,19 71,28 C68,35 58,36 53,30 C52,25 53,19 55,16 Z"
                fill="${G.stomachLumen}" stroke="${G.stomach}" stroke-width="1.35"/>
          <ellipse cx="45" cy="35" rx="4.2" ry="3.0" fill="${G.stomachLumen}" stroke="${G.stomach}" stroke-width="0.9"/>

          <!-- Peripheral Colon Frame with Haustra: S#7 Asc (22,55) -> S#4 Hepatic Flex (28,40) -> S#6 Transv (50,45) -> S#5 Splenic Flex (75,28) -> S#8 Desc (78,55) -> S#9 Sigmoid (60,78) -> S#10 Rectum (50,88) -->
          <path d="M22,70 C19,59 20,47 26,40 C36,41 43,45 52,45 C63,44 71,36 75,28 C80,35 81,47 78,58 C76,68 70,74 60,78 C54,80 50,83 50,90"
                fill="none" stroke="${G.colon}" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.86"/>
          <path d="M22,70 C19,59 20,47 26,40 C36,41 43,45 52,45 C63,44 71,36 75,28 C80,35 81,47 78,58 C76,68 70,74 60,78 C54,80 50,83 50,90"
                fill="none" stroke="${G.gas}" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.72"/>
          <!-- Incomplete Haustral Folds Along Colon -->
          <g stroke="${G.colonRim}" stroke-width="0.65" opacity="0.85">
            <line x1="18.5" y1="62" x2="23" y2="62"/><line x1="18.5" y1="53" x2="23.5" y2="53"/><line x1="20.5" y1="45" x2="25" y2="46"/>
            <line x1="38" y1="41" x2="38" y2="45"/><line x1="50" y1="41" x2="50" y2="45.5"/><line x1="62" y1="40" x2="62" y2="44.5"/>
            <line x1="76" y1="38" x2="81" y2="38"/><line x1="76" y1="48" x2="81" y2="48"/><line x1="75" y1="58" x2="80" y2="58"/>
          </g>

          <!-- Central Small Bowel Loops with Fine Valvulae Conniventes -->
          <path d="M35,51 C44,48 56,50 64,53 C56,58 44,58 36,61 C45,65 56,64 63,67"
                fill="none" stroke="${G.bowel}" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.75"/>
          <path d="M35,51 C44,48 56,50 64,53 C56,58 44,58 36,61 C45,65 56,64 63,67"
                fill="none" stroke="${G.bowelRim}" stroke-width="0.55" stroke-dasharray="1.2 1.6" opacity="0.9"/>
        </g>
        ${idaEyes(25, 22, 2.2, 0.95)}`;
    }

    // =========================================================================
    // 2. PLAIN AXR ERECT (Both Hemidiaphragms + Subdiaphragmatic Space + Gastric Air-Fluid Bubble + Central Air-Fluid Levels!)
    // =========================================================================
    if (id === 'gi.axr.erect') {
      return `
        <path d="M12,3 L88,3 L90,96 L10,96 Z" fill="${G.soft}" opacity="0.48" stroke="${G.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Lower Lung Bases Above Diaphragms -->
          <path d="M12,3 L47,3 L47,16 Q29,9 12,20 Z" fill="${G.gas}" stroke="${G.gasRim}" stroke-width="0.45"/>
          <path d="M53,3 L88,3 L88,22 Q71,12 53,18 Z" fill="${G.gas}" stroke="${G.gasRim}" stroke-width="0.45"/>
          <!-- S#1 Subdiaphragmatic Space (30,8) & Diaphragm Domes (Rt higher than Lt) -->
          <path d="M12,20 Q30,9 48,16 Q70,12 88,22" fill="none" stroke="${G.boneRim}" stroke-width="1.65" stroke-linecap="round"/>

          <!-- Liver Dome RUQ -->
          <path d="M13,21 Q30,11 47,18 C43,29 31,36 14,38 Z" fill="${G.liver}" opacity="0.86" stroke="${G.liverRim}" stroke-width="0.55"/>

          <!-- S#3 Gastric Fundus Air-Fluid Bubble (65,15) with Crisp Horizontal Meniscus! -->
          <path d="M56,22 C56,14 63,11 71,14 C75,16 76,22 74,27 C70,31 59,30 56,22 Z" fill="${G.stomach}" opacity="0.78" stroke="${G.stomachRim}" stroke-width="0.6"/>
          <path d="M56.5,20 C57,14 63,11.5 71,14.5 C74,16 75,18.5 75,20 Z" fill="${G.gas}"/>
          <line x1="56.5" y1="20" x2="75" y2="20" stroke="${G.boneRim}" stroke-width="0.95"/>

          <!-- Lumbar Spine Faint Background -->
          ${[26, 36, 46, 56, 66, 76].map(y => `<rect x="45.5" y="${y}" width="9" height="6.5" rx="1.6" fill="${G.bone}" opacity="0.28"/>`).join('')}

          <!-- S#2 Bowel Loops with Physiological Air-Fluid Levels (50,50) -->
          ${[
            [32, 46, 15, 7],
            [50, 50, 17, 7.5],
            [66, 58, 14, 7],
            [38, 66, 16, 7]
          ].map(([bx, by, rx, ry]) => `
            <ellipse cx="${bx}" cy="${by}" rx="${rx}" ry="${ry}" fill="${G.bowel}" opacity="0.8" stroke="${G.bowelRim}" stroke-width="0.55"/>
            <path d="M${bx - rx + 1.2},${by} A${rx - 1.2},${ry - 1.2} 0 0 1 ${bx + rx - 1.2},${by} Z" fill="${G.gas}"/>
            <line x1="${bx - rx + 1.2}" y1="${by}" x2="${bx + rx - 1.2}" y2="${by}" stroke="${G.boneRim}" stroke-width="0.85"/>
          `).join('')}

          <!-- Pelvic Brim -->
          <path d="M22,78 C18,72 30,70 42,78 L58,78 C70,70 82,72 78,78 C76,90 64,95 50,94 C36,95 24,90 22,78 Z"
                fill="${G.bone}" opacity="0.26" stroke="${G.boneRim}" stroke-width="0.45"/>
        </g>
        ${idaEyes(28, 25, 2.2, 0.95)}`;
    }

    // =========================================================================
    // 3. BARIUM SWALLOW (Esophagography: Vallecula, Piriform Sinus, 3 Normal Impressions + GEJ + Gastric Fundus!)
    // =========================================================================
    if (id === 'gi.ba.swallow') {
      return `
        <path d="M18,3 L82,3 L84,97 L16,97 Z" fill="${G.soft}" opacity="0.42" stroke="${G.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Ghosted Thoracic Anatomy Explaining the 3 Left-Sided Impressions! -->
          <!-- Aortic Arch (left-sided impression at 52,35) -->
          <circle cx="62" cy="35" r="7.5" fill="${G.artery}" opacity="${isTen ? 0.36 : 0.24}" stroke="${G.artery}" stroke-width="0.55" stroke-dasharray="2 1.5"/>
          <!-- Lt Main Bronchus (impression at 52,45) -->
          <path d="M55,44 L74,48" stroke="${G.gasRim}" stroke-width="4.8" stroke-linecap="round" opacity="${isTen ? 0.34 : 0.22}"/>
          <!-- Left Atrium / Heart (impression at 52,58) -->
          <ellipse cx="67" cy="60" rx="13" ry="11" fill="${G.liver}" opacity="${isTen ? 0.28 : 0.18}" stroke="${G.liverRim}" stroke-width="0.5" stroke-dasharray="2 1.5"/>

          <!-- S#1 Pharynx Vallecula (45,8) & S#2 Piriform Sinus (40,12) -->
          <path d="M36,5 C38,14 42,18 48,18 C54,18 58,14 60,5" fill="none" stroke="${G.barium}" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M37,11 Q41,16 45,14 M59,11 Q55,16 51,14" fill="none" stroke="${G.bariumRim}" stroke-width="1.4" stroke-linecap="round"/>
          <ellipse cx="45" cy="8.5" rx="3.5" ry="2.2" fill="${G.bariumMid}" opacity="0.88"/>
          <ellipse cx="40" cy="12.5" rx="2.6" ry="3.2" fill="${G.barium}" opacity="0.85"/>

          <!-- Barium-Filled Esophageal Column with Smooth Indents at S#3 Aortic Arch (52,35), S#4 Lt Main Bronchus (52,45), S#5 LA (52,58) -> S#6 GEJ (55,80) -->
          <path d="M44,17 L44,30 C44,34 45,39 45,42 C45,46 45,51 45,54 C45,62 47,70 51,78
                   L56,82 L58,78 C56,70 53,64 52,58 C51,55 54,50 53,45 C52,43 54,39 52,35 C51,33 53,28 52,17 Z"
                fill="${G.barium}" stroke="${G.bariumRim}" stroke-width="0.65"/>
          <!-- Delicate Longitudinal Mucosal Folds -->
          <path d="M48,20 L48,74 M50.2,22 L51,76" fill="none" stroke="${G.softStroke}" stroke-width="0.35" opacity="0.55"/>

          <!-- Diaphragm Line at GEJ -->
          <path d="M16,80 Q46,75 84,82" fill="none" stroke="${G.boneRim}" stroke-width="0.9" stroke-dasharray="2.5 1.5" opacity="0.6"/>

          <!-- S#7 Gastric Fundus (62,88) -->
          <path d="M51,81 C57,79 73,80 76,88 C77,94 64,96 54,94 C48,93 46,85 51,81 Z"
                fill="${G.stomach}" stroke="${G.stomachRim}" stroke-width="0.65"/>
        </g>
        ${idaEyes(63, 88.5, 2.2, 0.95)}`;
    }

    // =========================================================================
    // 4. UPPER GI STUDY (UGI: J-Shaped Stomach + Rugal Folds + Duodenal Cap D1 + C-Loop D2/D3/D4-DJ Flexure!)
    // =========================================================================
    if (id === 'gi.ba.ugi') {
      return `
        <path d="M10,4 L90,4 L90,96 L10,96 Z" fill="${G.soft}" opacity="0.42" stroke="${G.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Faint Spine Reference (DJ Flexure is LEFT of spine at level of Pylorus!) -->
          ${[16, 28, 40, 52, 64, 76].map(y => `<rect x="45.5" y="${y}" width="9" height="8" rx="1.8" fill="${G.bone}" opacity="0.22"/>`).join('')}

          <!-- Duodenal C-Loop: S#7 D1 Cap (35,58) -> S#8 D2 (28,70) -> S#9 D3 (40,82) -> S#10 D4 / DJ Flexure (58,72) -->
          <path d="M39,60 C34,54 29,56 28,62 C27,70 28,78 36,82 C44,85 52,82 57,74 L63,76"
                fill="none" stroke="${G.bariumMid}" stroke-width="7.2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M39,60 C34,54 29,56 28,62 C27,70 28,78 36,82 C44,85 52,82 57,74 L63,76"
                fill="none" stroke="${G.bariumRim}" stroke-width="0.7" stroke-dasharray="1.8 1.5"/>
          <!-- Triangular Flame-Shaped Duodenal Cap D1 (35,58) -->
          <path d="M40,61 C38,54 32,53 31,59 C31,63 36,64 40,61 Z" fill="${G.barium}" stroke="${G.bariumRim}" stroke-width="0.55"/>

          <!-- Plump J-Shaped Stomach: S#1 Fundus (60,15), S#2 Body (62,40), S#3 Lesser Curv (50,35), S#4 Greater Curv (75,45), S#5 Antrum (52,62), S#6 Pylorus (42,62) -->
          <path d="M51,14 C56,7 72,9 77,20 C82,32 81,50 72,62 C64,71 50,71 42,65 L39,61 C43,58 49,57 52,54 C54,48 51,38 50,30 C49,23 48,18 51,14 Z"
                fill="${G.barium}" stroke="${G.bariumRim}" stroke-width="0.7"/>
          <!-- Soft Sky-Blue Fundus Air Cap + Gastric Rugal Folds -->
          <ellipse cx="62" cy="16" rx="9.5" ry="6.2" fill="${G.stomach}" opacity="0.65"/>
          <path d="M56,28 C60,36 62,46 57,58 M64,26 C68,36 69,48 62,61 M71,30 C74,40 73,50 67,60"
                fill="none" stroke="${G.softStroke}" stroke-width="0.55" opacity="0.48" stroke-linecap="round"/>
          <!-- Pyloric Canal Narrowing (42,62) -->
          <rect x="39" y="59.5" width="5.5" height="4.2" rx="2" fill="${G.bariumMid}" stroke="${G.bariumRim}" stroke-width="0.5"/>
        </g>
        ${idaEyes(63, 40, 2.4, 1.0)}`;
    }

    // =========================================================================
    // 5. SMALL BOWEL FOLLOW-THROUGH (SBFT: Feathery Jejunum LUQ + Smooth Ileum RLQ + Terminal Ileum -> Cecum!)
    // =========================================================================
    if (id === 'gi.ba.sbft') {
      return `
        <path d="M10,4 L90,4 L90,96 L10,96 Z" fill="${G.soft}" opacity="0.44" stroke="${G.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Ghosted Stomach & Duodenal C-Loop Top -->
          <path d="M54,10 C66,8 76,16 70,24 C63,28 52,25 50,18 Z" fill="${G.stomach}" opacity="0.28"/>

          <!-- S#1 Feathery Jejunum in LUQ (65,35) — Prominent Closely-Packed Valvulae Conniventes! -->
          <path d="M54,24 C66,22 78,26 77,33 C76,39 56,37 54,43 C52,49 74,46 73,53 C72,58 55,55 51,60"
                fill="none" stroke="${G.barium}" stroke-width="7.8" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M54,24 C66,22 78,26 77,33 C76,39 56,37 54,43 C52,49 74,46 73,53 C72,58 55,55 51,60"
                fill="none" stroke="${G.softStroke}" stroke-width="6.8" stroke-dasharray="0.9 1.3" opacity="0.55"/>

          <!-- S#2 Smooth Ileum in Mid/Lower Abdomen (40,65) — Fewer Folds, Smoother Wall -->
          <path d="M51,60 C44,58 34,60 35,66 C36,71 54,68 53,74 C52,79 38,78 34,74"
                fill="none" stroke="${G.bowel}" stroke-width="6.2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M51,60 C44,58 34,60 35,66 C36,71 54,68 53,74 C52,79 38,78 34,74"
                fill="none" stroke="${G.barium}" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.88"/>

          <!-- S#3 Terminal Ileum (30,72) -> S#4 Cecum (25,75) -->
          <path d="M35,72 L27,73" fill="none" stroke="${G.barium}" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M18,62 C18,56 29,56 29,63 L29,82 C29,88 18,88 18,82 Z"
                fill="${G.colon}" stroke="${G.colonRim}" stroke-width="0.65"/>
        </g>
        ${idaEyes(23.5, 75, 2.0, 0.9)}`;
    }

    // =========================================================================
    // 6. BARIUM ENEMA (Double Contrast Colon Frame: Cecum + Appendix + Haustra + Taenia Coli + Flexures + Sigmoid/Rectum!)
    // =========================================================================
    if (id === 'gi.ba.enema') {
      return `
        <path d="M10,4 L90,4 L90,96 L10,96 Z" fill="${G.soft}" opacity="0.44" stroke="${G.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Double-Contrast Colon Outer Luminous Barium Wall -->
          <path d="M22,74 L22,42 C22,33 24,29 30,30 C41,33 50,36 60,33 C70,30 75,23 78,22 C82,25 82,36 80,50 C79,62 76,72 68,76 C60,79 54,78 51,83 L50,92"
                fill="none" stroke="${G.barium}" stroke-width="11.5" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Air-Filled Dark Lumen Inside Double Contrast -->
          <path d="M22,74 L22,42 C22,33 24,29 30,30 C41,33 50,36 60,33 C70,30 75,23 78,22 C82,25 82,36 80,50 C79,62 76,72 68,76 C60,79 54,78 51,83 L50,92"
                fill="none" stroke="${isTen ? '#12294a' : '#111827'}" stroke-width="8.4" stroke-linecap="round" stroke-linejoin="round"/>

          <!-- S#10 Taenia Coli Longitudinal Band Along Transverse Colon (50,32) -->
          <path d="M30,30 C41,33 50,35 60,32 C69,29 74,24 78,22" fill="none" stroke="${G.colon}" stroke-width="1.35" stroke-dasharray="3 1.4" opacity="0.88"/>

          <!-- S#9 Crisp Haustra Sacculations All Around Colon (80,40) -->
          <g stroke="${G.barium}" stroke-width="1.15" opacity="0.92" stroke-linecap="round">
            <line x1="17" y1="62" x2="22" y2="62"/><line x1="17" y1="52" x2="22" y2="52"/><line x1="17" y1="42" x2="22" y2="42"/>
            <line x1="36" y1="29" x2="36" y2="34"/><line x1="46" y1="31" x2="46" y2="36"/><line x1="56" y1="30" x2="56" y2="35"/><line x1="66" y1="27" x2="66" y2="32"/>
            <line x1="79" y1="32" x2="85" y2="32"/><line x1="79" y1="40" x2="85" y2="40"/><line x1="79" y1="49" x2="85" y2="49"/><line x1="78" y1="58" x2="84" y2="58"/>
          </g>

          <!-- S#1 Plump Cecum Pouch (22,72) & S#11 Cute Appendix (28,82) -->
          <ellipse cx="22" cy="73" rx="6.8" ry="8.5" fill="${G.colon}" stroke="${G.barium}" stroke-width="1.1"/>
          <path d="M25,79 Q29,82 28,86 Q27,89 31,89" fill="none" stroke="${G.barium}" stroke-width="2.2" stroke-linecap="round"/>

          <!-- S#8 Rectal Ampulla (50,90) -->
          <ellipse cx="50" cy="90" rx="6.5" ry="5.5" fill="${G.colon}" stroke="${G.barium}" stroke-width="1.0"/>
        </g>
        ${idaEyes(22, 72.5, 2.0, 0.9)}`;
    }

    // =========================================================================
    // 7. ERCP / CHOLANGIOGRAM (IHD + CHD + Cystic Duct + GB + CBD + Pancreatic Duct + Ampulla + Endoscope!)
    // =========================================================================
    if (id === 'gi.ercp') {
      return `
        <path d="M10,4 L90,4 L90,96 L10,96 Z" fill="${G.soft}" opacity="0.44" stroke="${G.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Ghosted Liver & Pancreas Silhouettes Behind Biliary Tree -->
          <path d="M12,18 C22,9 46,10 66,18 C58,31 40,38 16,40 Z" fill="${G.liver}" opacity="${isTen ? 0.22 : 0.14}"/>
          <path d="M46,66 C56,62 76,60 85,65 C82,73 60,76 46,74 Z" fill="${G.pancreas}" opacity="${isTen ? 0.28 : 0.16}"/>

          <!-- S#5 Pear-Shaped Gallbladder (30,52) & S#4 Spiral Cystic Duct (38,45) -->
          <path d="M35,45 C28,45 20,51 22,59 C24,65 33,65 36,59 C38,54 38,49 35,45 Z"
                fill="${G.gb}" stroke="${G.gbRim}" stroke-width="0.65"/>
          <path d="M35,46 Q39,43 44,47" fill="none" stroke="${G.duct}" stroke-width="2.1" stroke-linecap="round"/>

          <!-- S#1 Rt Hepatic Duct (35,25), S#2 Lt Hepatic Duct (55,25), S#3 CHD (45,38), S#6 CBD (48,55) -> S#7 Ampulla (50,72) -->
          <g fill="none" stroke="${G.duct}" stroke-linecap="round" stroke-linejoin="round">
            <path d="M24,18 L34,25 L45,33 M30,15 L35,25 M22,28 L34,25" stroke-width="1.8"/>
            <path d="M64,17 L55,25 L45,33 M58,15 L55,25 M67,26 L55,25" stroke-width="1.8"/>
            <path d="M45,33 L45,46 C46,53 48,62 50,72" stroke-width="3.4"/>
          </g>

          <!-- S#8 Main Pancreatic Duct (Wirsung) (70,68) Joining at Ampulla -->
          <path d="M50,72 C58,70 68,68 82,65" fill="none" stroke="${G.pd}" stroke-width="2.3" stroke-linecap="round"/>
          <path d="M64,69 L66,64 M73,67 L75,62 M70,68 L72,73" fill="none" stroke="${G.pd}" stroke-width="0.95" stroke-linecap="round" opacity="0.8"/>

          <!-- S#7 Ampulla of Vater Papilla (50,72) -->
          <circle cx="50" cy="72" r="2.8" fill="${G.barium}" stroke="${G.pd}" stroke-width="0.7"/>

          <!-- S#9 Duodenoscope / Endoscope Curving Through Stomach Into D2 (55,78)! -->
          <path d="M64,6 C68,26 70,50 67,68 C65,78 58,83 51,75" fill="none" stroke="${isTen ? '#94a3b8' : '#334155'}" stroke-width="5.2" stroke-linecap="round"/>
          <path d="M64,6 C68,26 70,50 67,68 C65,78 58,83 51,75" fill="none" stroke="${G.boneRim}" stroke-width="0.9" stroke-dasharray="3 2" opacity="0.7"/>
          <!-- Cannulation Wire Into CBD -->
          <path d="M51,75 Q49,70 48,62" fill="none" stroke="${G.barium}" stroke-width="0.85" stroke-dasharray="1.4 1"/>
        </g>
        ${idaEyes(29.5, 55, 2.0, 0.9)}`;
    }

    // =========================================================================
    // 8. US LIVER (Transverse Hepatic Veins — Classic "PLAYBOY BUNNY" Sign Into IVC!)
    // =========================================================================
    if (id === 'gi.us.liver') {
      return `
        ${usFan}
        <g${glow}>
          <!-- Plump Liver Parenchyma: S#7 Rt Lobe (20,40), S#6 Lt Lobe (70,30), S#5 Caudate Lobe (52,62) -->
          <path d="M12,56 C10,36 22,22 46,20 C68,18 82,25 84,36 C82,48 68,54 56,58 C46,66 22,68 12,56 Z"
                fill="${G.liver}" opacity="${isTen ? 0.78 : 0.68}" stroke="${G.liverRim}" stroke-width="0.65"/>
          <ellipse cx="52" cy="61" rx="8.5" ry="5.5" fill="${G.liverDeep}" opacity="0.75" stroke="${G.liverRim}" stroke-width="0.45"/>

          <!-- Classic "PLAYBOY BUNNY" SIGN: S#4 IVC (48,70) + S#1 Rt HV (25,55) + S#2 Mid HV (45,45) + S#3 Lt HV (62,40) -->
          <g fill="none" stroke="${G.gas}" stroke-linecap="round">
            <path d="M48,70 C39,63 31,59 22,53" stroke-width="4.8"/>
            <path d="M48,70 C47,58 46,50 44,39" stroke-width="4.6"/>
            <path d="M48,70 C54,57 59,47 66,36" stroke-width="4.2"/>
          </g>
          <g fill="none" stroke="${G.vein}" stroke-width="0.65" opacity="0.82" stroke-linecap="round">
            <path d="M48,70 C39,63 31,59 22,53"/>
            <path d="M48,70 C47,58 46,50 44,39"/>
            <path d="M48,70 C54,57 59,47 66,36"/>
          </g>
          <ellipse cx="48" cy="70" rx="6.8" ry="5.4" fill="${G.gas}" stroke="${G.vein}" stroke-width="1.15"/>
        </g>
        ${idaEyes(24, 38, 2.2, 0.95)}`;
    }

    // =========================================================================
    // 9. US PORTAL / PANCREAS (Transverse: Bright-Walled PV + Splenic V + Pancreas + SMA + Aorta/IVC + Celiac "Seagull"!)
    // =========================================================================
    if (id === 'gi.us.portal') {
      return `
        ${usFan}
        <g${glow}>
          <!-- Anterior Left Lobe Liver Wedge + S#10 Fissure for Lig. Venosum (55,35) -->
          <path d="M18,46 C22,26 42,18 72,22 C78,28 74,38 58,40 C42,42 26,48 18,46 Z"
                fill="${G.liver}" opacity="${isTen ? 0.68 : 0.58}" stroke="${G.liverRim}" stroke-width="0.55"/>
          <path d="M44,38 Q55,34 66,36" fill="none" stroke="${G.boneRim}" stroke-width="1.25" stroke-linecap="round"/>

          <!-- S#4 Pancreas Head (42,50) & S#5 Pancreas Body (60,48) Draped Over Splenic Vein! -->
          <path d="M35,51 C36,44 46,43 57,44 C67,45 76,47 78,52 C74,56 62,55 51,54 C43,55 36,56 35,51 Z"
                fill="${G.pancreas}" opacity="0.88" stroke="${G.pancRim}" stroke-width="0.6"/>

          <!-- S#2 Splenic Vein (60,55) -> S#3 Portal Confluence (48,55) -> S#1 Echogenic-Walled Portal Vein (35,45) -->
          <path d="M74,56 C64,55 54,54 47,54 C42,51 38,47 31,43" fill="none" stroke="${G.boneRim}" stroke-width="5.6" stroke-linecap="round"/>
          <path d="M74,56 C64,55 54,54 47,54 C42,51 38,47 31,43" fill="none" stroke="${G.gas}" stroke-width="3.6" stroke-linecap="round"/>

          <!-- S#9 Celiac Trunk "Seagull Sign" (50,60) + S#6 SMA With Bright Echogenic Collar (50,65) -->
          <path d="M41,59 Q46,58 50,61 Q54,58 59,59" fill="none" stroke="${G.artery}" stroke-width="1.7" stroke-linecap="round"/>
          <circle cx="50" cy="65" r="3.4" fill="${G.boneRim}" opacity="0.85"/>
          <circle cx="50" cy="65" r="2.0" fill="${G.artery}"/>

          <!-- S#7 Aorta (50,78) & S#8 IVC (35,75) Anterior to Spine Shadow -->
          <circle cx="50" cy="78" r="5.2" fill="${G.gas}" stroke="${G.artery}" stroke-width="1.2"/>
          <ellipse cx="35" cy="75" rx="6.2" ry="4.5" fill="${G.gas}" stroke="${G.vein}" stroke-width="1.15"/>
          <path d="M41,85 Q50,82 59,85" fill="none" stroke="${G.boneRim}" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
        </g>
        ${idaEyes(61, 48.5, 2.0, 0.9)}`;
    }

    // =========================================================================
    // 10. US RUQ OBLIQUE (Pear-Shaped Anechoic Gallbladder + "MICKEY MOUSE" Portal Triad = PV + CBD + HA!)
    // =========================================================================
    if (id === 'gi.us.ruq') {
      return `
        ${usFan}
        <g${glow}>
          <!-- Liver Parenchyma Background Inside Sector -->
          <path d="M12,68 C14,32 30,16 64,18 C82,24 88,46 84,74 Q50,84 12,68 Z"
                fill="${G.liver}" opacity="${isTen ? 0.62 : 0.54}" stroke="${G.liverRim}" stroke-width="0.55"/>

          <!-- S#7 IVC Deep Posteriorly (40,70) -->
          <ellipse cx="40" cy="70" rx="7.5" ry="5.2" fill="${G.gas}" stroke="${G.vein}" stroke-width="1.1"/>

          <!-- Classic "MICKEY MOUSE" PORTAL TRIAD: S#5 Portal V Face (38,45) + S#4 CBD Ear (35,38) + S#6 Hepatic A Ear (32,40) -->
          <circle cx="38" cy="45" r="4.6" fill="${G.gas}" stroke="${G.boneRim}" stroke-width="1.15"/>
          <circle cx="35.5" cy="38.5" r="2.2" fill="${G.gas}" stroke="${G.duct}" stroke-width="0.95"/>
          <circle cx="31.5" cy="40.5" r="2.1" fill="${G.gas}" stroke="${G.artery}" stroke-width="0.95"/>

          <!-- Main Lobar Fissure Bright Line Connecting Porta to GB Neck -->
          <line x1="39" y1="45" x2="43" y2="48" stroke="${G.boneRim}" stroke-width="1.15" stroke-dasharray="1.6 1"/>

          <!-- Pear-Shaped Anechoic Gallbladder: S#3 Neck (40,45) -> S#2 Body (50,55) -> S#1 Fundus (60,60) -->
          <path d="M40,46 C46,45 56,48 64,54 C70,59 69,67 61,68 C52,69 44,62 41,54 C39,50 38,47 40,46 Z"
                fill="${G.gbLumen}" stroke="${G.gb}" stroke-width="1.6"/>
          <!-- Posterior Acoustic Enhancement Glow Behind Fluid-Filled GB -->
          <path d="M46,66 L68,66 L74,82 L42,82 Z" fill="${G.gb}" opacity="0.16"/>
        </g>
        ${idaEyes(55, 57, 2.2, 0.95)}`;
    }

    // =========================================================================
    // 11. US RT FLANK / FAST RUQ (Rt Lobe Liver + Hepatorenal Recess "MORISON'S POUCH" + Rt Kidney!)
    // =========================================================================
    if (id === 'gi.us.flank') {
      return `
        ${usFan}
        <g${glow}>
          <!-- S#1 Rt Lobe Liver Superior/Anterior (40,35) -->
          <path d="M14,50 C16,28 32,16 56,18 C68,22 70,38 58,48 C44,54 24,56 14,50 Z"
                fill="${G.liver}" opacity="${isTen ? 0.84 : 0.72}" stroke="${G.liverRim}" stroke-width="0.6"/>

          <!-- S#3 Hepatorenal Recess / Morison's Pouch Potential Interface Line (48,52) -->
          <path d="M32,54 Q48,52 64,47" fill="none" stroke="${isTen ? '#fde047' : '#ffffff'}" stroke-width="1.15" stroke-dasharray="2.5 1.5"/>

          <!-- S#2 Bean-Shaped Rt Kidney Inferior/Posterior (55,65) with Echogenic Central Renal Sinus! -->
          <path d="M36,64 C37,55 48,51 62,53 C73,55 78,63 74,72 C69,79 54,80 43,76 C37,73 35,69 36,64 Z"
                fill="${G.kidney}" opacity="0.82" stroke="${G.boneRim}" stroke-width="0.65"/>
          <!-- Central Bright Echogenic Renal Sinus Fat -->
          <ellipse cx="56" cy="65" rx="11.5" ry="5.4" fill="${G.boneRim}" opacity="${isTen ? 0.76 : 0.85}"/>
          <!-- Subtle Hypoechoic Renal Pyramids -->
          <g fill="${G.cavity}" opacity="0.48">
            <circle cx="44" cy="60" r="2.2"/><circle cx="54" cy="57" r="2.2"/><circle cx="65" cy="59" r="2.2"/>
            <circle cx="46" cy="72" r="2.2"/><circle cx="58" cy="73" r="2.2"/>
          </g>
        </g>
        ${idaEyes(38, 35, 2.2, 0.95)}`;
    }

    // =========================================================================
    // 12. US LT INTERCOSTAL / FAST LUQ (Spleen + Splenorenal Recess + Lt Kidney!)
    // =========================================================================
    if (id === 'gi.us.spleen') {
      return `
        ${usFan}
        <g${glow}>
          <!-- S#1 Crescentic Soft-Violet Spleen (50,45) -->
          <path d="M22,46 C26,28 46,20 66,26 C78,31 80,45 70,54 C56,58 34,57 22,46 Z"
                fill="${G.spleen}" opacity="${isTen ? 0.84 : 0.72}" stroke="${G.spleenRim}" stroke-width="0.6"/>

          <!-- S#3 Splenorenal Recess Interface Line (55,60) -->
          <path d="M38,59 Q55,60 72,56" fill="none" stroke="${isTen ? '#fde047' : '#ffffff'}" stroke-width="1.15" stroke-dasharray="2.5 1.5"/>

          <!-- S#2 Bean-Shaped Lt Kidney (55,70) -->
          <path d="M37,70 C38,62 49,59 62,61 C72,63 76,70 72,78 C67,84 53,85 43,80 C38,77 36,74 37,70 Z"
                fill="${G.kidney}" opacity="0.82" stroke="${G.boneRim}" stroke-width="0.65"/>
          <ellipse cx="56" cy="71" rx="10.5" ry="4.8" fill="${G.boneRim}" opacity="${isTen ? 0.76 : 0.85}"/>
        </g>
        ${idaEyes(48, 41, 2.2, 0.95)}`;
    }

    // =========================================================================
    // 13. CT AXIAL T10 DOME (Hepatic Veins + IVC + Esophagus + Aorta + Heart Apex + Lung Bases + Xiphoid!)
    // =========================================================================
    if (id === 'gi.ct.dome') {
      return `
        ${ctShell(74)}
        <g${glow}>
          <!-- S#7 Xiphoid / Costal Cartilage Anteriorly (50,10) -->
          <rect x="44" y="10" width="12" height="4.2" rx="2" fill="${G.bone}" stroke="${G.boneRim}" stroke-width="0.5"/>
          <!-- S#6 Posterior Lung Bases (80,75 & 20,75) -->
          <ellipse cx="78" cy="73" rx="9" ry="7" fill="${G.gas}" stroke="${G.gasRim}" stroke-width="0.6"/>
          <ellipse cx="22" cy="73" rx="8.5" ry="6.5" fill="${G.gas}" stroke="${G.gasRim}" stroke-width="0.6"/>
          <!-- S#5 Apex of Heart Anterior-Left (70,20) -->
          <path d="M56,18 C66,14 80,19 81,28 C78,36 62,36 55,28 Z" fill="${G.artery}" opacity="0.72" stroke="${G.liverRim}" stroke-width="0.55"/>

          <!-- Large Coral-Pink Liver Dome (Right + Left Dome) -->
          <path d="M13,44 C15,24 34,17 52,22 C58,28 57,42 52,55 C45,65 26,69 16,60 C12,55 12,50 13,44 Z"
                fill="${G.liver}" opacity="0.9" stroke="${G.liverRim}" stroke-width="0.65"/>

          <!-- S#1 Three Hepatic Veins (35,40) Converging Into S#2 IVC (48,58) -->
          <g fill="none" stroke="${G.vein}" stroke-width="2.5" stroke-linecap="round">
            <path d="M24,42 L48,58"/><path d="M35,34 L48,58"/><path d="M46,31 L48,58"/>
          </g>
          <ellipse cx="48" cy="58" rx="4.4" ry="3.6" fill="${G.vein}" stroke="${G.boneRim}" stroke-width="0.55"/>

          <!-- S#3 Esophagus (55,55) & S#4 Abdominal Aorta (58,62) -->
          <ellipse cx="55" cy="55" rx="3.4" ry="2.4" fill="${G.bowel}" stroke="${G.bowelRim}" stroke-width="0.45"/>
          <circle cx="58" cy="62" r="4.2" fill="${G.artery}" stroke="${G.boneRim}" stroke-width="0.55"/>
        </g>
        ${idaEyes(27, 50, 2.2, 0.95)}`;
    }

    // =========================================================================
    // 14. CT AXIAL T11 EGJ (Caudate Lobe + Porta + EGJ + Stomach Fundus + Rt Crus + Rt Adrenal + Spleen!)
    // =========================================================================
    if (id === 'gi.ct.egj') {
      return `
        ${ctShell(73)}
        <g${glow}>
          <!-- Liver Right/Left Lobes + S#1 Caudate Lobe (48,50) + S#7 Porta Hepatis (42,40) -->
          <path d="M13,48 C14,25 32,18 52,23 C55,30 52,40 46,45 C42,58 26,68 16,61 Z"
                fill="${G.liver}" opacity="0.9" stroke="${G.liverRim}" stroke-width="0.65"/>
          <ellipse cx="47.5" cy="50" rx="5.5" ry="4.8" fill="${G.liverDeep}" stroke="${G.liverRim}" stroke-width="0.5"/>
          <!-- Porta Triad Dot Cluster (42,40) -->
          <circle cx="42.5" cy="40.5" r="3.4" fill="${G.portal}" stroke="${G.boneRim}" stroke-width="0.45"/>
          <circle cx="40" cy="38" r="1.4" fill="${G.artery}"/><circle cx="43.5" cy="37.5" r="1.3" fill="${G.duct}"/>

          <!-- S#2 EGJ (60,45) Entering S#3 Stomach Fundus (70,40) with Air-Fluid Level! -->
          <path d="M58,45 C61,34 74,30 81,38 C84,45 77,52 67,50 C61,49 58,47 58,45 Z"
                fill="${G.stomach}" stroke="${G.stomachRim}" stroke-width="0.6"/>
          <path d="M61,39 C64,33 74,32 79,39 Z" fill="${G.gas}"/>
          <circle cx="60" cy="45" r="3.1" fill="${G.bowel}" stroke="${G.bowelRim}" stroke-width="0.5"/>

          <!-- S#5 Soft-Violet Spleen (82,55) -->
          <path d="M76,47 C84,43 90,50 88,61 C85,68 77,67 74,59 C73,54 74,49 76,47 Z"
                fill="${G.spleen}" opacity="0.9" stroke="${G.spleenRim}" stroke-width="0.6"/>

          <!-- S#4 Rt Crus of Diaphragm (52,60) & S#6 Rt Adrenal (40,60) -->
          <path d="M46,66 Q50,59 54,60 Q58,61 60,67" fill="none" stroke="${G.muscle}" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M38,62 L40,58 L43,61" fill="none" stroke="${G.pancreas}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- IVC & Aorta -->
          <ellipse cx="46" cy="58" rx="3.8" ry="3.0" fill="${G.vein}" stroke="${G.boneRim}" stroke-width="0.45"/>
          <circle cx="55" cy="63" r="4.0" fill="${G.artery}" stroke="${G.boneRim}" stroke-width="0.5"/>
        </g>
        ${idaEyes(81, 56, 2.0, 0.9)}`;
    }

    // =========================================================================
    // 15. CT AXIAL CELIAC (Celiac Trunk "Seagull" + Pancreas Body/Tail + Splenic V + Lt Adrenal λ + GB + D1 + Spleen!)
    // =========================================================================
    if (id === 'gi.ct.celiac') {
      return `
        ${ctShell(74)}
        <g${glow}>
          <!-- Liver Right Lobe + S#5 Mint Gallbladder (28,40) -->
          <path d="M12,48 C13,27 26,20 38,24 C36,36 30,52 24,64 C15,63 12,56 12,48 Z"
                fill="${G.liver}" opacity="0.88" stroke="${G.liverRim}" stroke-width="0.6"/>
          <ellipse cx="28" cy="40" rx="5.2" ry="4.4" fill="${G.gb}" stroke="${G.gbRim}" stroke-width="0.6"/>

          <!-- S#6 D1 Duodenum (38,38) & S#7 Splenic Flexure (78,30) -->
          <circle cx="38" cy="38" r="4.4" fill="${G.stomach}" stroke="${G.stomachRim}" stroke-width="0.5"/>
          <ellipse cx="77" cy="30" rx="6.2" ry="4.6" fill="${G.colon}" stroke="${G.colonRim}" stroke-width="0.55"/>
          <ellipse cx="77" cy="29" rx="3.8" ry="2.2" fill="${G.gas}"/>

          <!-- Violet Spleen (82,45) — target for Splenic Laceration! -->
          <path d="M77,39 C85,37 90,44 88,55 C85,63 77,62 75,54 C74,48 75,42 77,39 Z"
                fill="${G.spleen}" opacity="0.9" stroke="${G.spleenRim}" stroke-width="0.6"/>

          <!-- S#2 Pastel-Yellow Pancreas Body/Tail (65,48) + S#3 Splenic Vein Right Behind It (65,52) -->
          <path d="M46,47 C54,43 66,43 75,47 C74,52 63,52 52,52 C47,52 45,50 46,47 Z"
                fill="${G.pancreas}" opacity="0.92" stroke="${G.pancRim}" stroke-width="0.55"/>
          <path d="M47,52 C56,51 66,51 75,52" fill="none" stroke="${G.vein}" stroke-width="2.4" stroke-linecap="round"/>

          <!-- S#4 Lt Adrenal λ-Shape (65,60) -->
          <path d="M62,62 L65,57 L68,62 M65,57 L65,54" fill="none" stroke="${G.pancreas}" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>

          <!-- S#8 IVC (45,58) + S#9 Aorta (55,62) + S#1 Celiac Trunk "SEAGULL SIGN" (55,52)! -->
          <ellipse cx="45" cy="58" rx="4.2" ry="3.2" fill="${G.vein}" stroke="${G.boneRim}" stroke-width="0.5"/>
          <circle cx="55" cy="62" r="4.2" fill="${G.artery}" stroke="${G.boneRim}" stroke-width="0.55"/>
          <path d="M55,58 L55,52 M46,50 Q50,51 55,52 Q60,51 64,50" fill="none" stroke="${G.artery}" stroke-width="2.2" stroke-linecap="round"/>
        </g>
        ${idaEyes(21, 47, 2.0, 0.9)}`;
    }

    // =========================================================================
    // 16. CT AXIAL PANCREAS HEAD (Pancreas Head + Uncinate + Portal Confluence + CBD + D2 + SMA + LRV Nutcracker + Kidneys!)
    // =========================================================================
    if (id === 'gi.ct.panc') {
      return `
        ${ctShell(74)}
        <g${glow}>
          <!-- Lower Tip of Right Liver -->
          <path d="M13,44 C15,32 23,28 28,34 C26,45 22,55 15,56 Z" fill="${G.liver}" opacity="0.82" stroke="${G.liverRim}" stroke-width="0.5"/>

          <!-- S#8 Bilateral Kidneys (28,68 & 74,68) -->
          <ellipse cx="28" cy="67" rx="7.5" ry="6.2" fill="${G.kidney}" opacity="0.88" stroke="${G.boneRim}" stroke-width="0.55"/>
          <ellipse cx="73" cy="67" rx="7.5" ry="6.2" fill="${G.kidney}" opacity="0.88" stroke="${G.boneRim}" stroke-width="0.55"/>

          <!-- S#3 Pylorus Anterior (38,32) & S#5 D2 Wrapping Pancreas Head (30,50) -->
          <ellipse cx="38" cy="32" rx="7.2" ry="4.4" fill="${G.stomach}" stroke="${G.stomachRim}" stroke-width="0.55"/>
          <ellipse cx="30" cy="50" rx="4.6" ry="5.5" fill="${G.bowel}" stroke="${G.bowelRim}" stroke-width="0.55"/>

          <!-- S#1 Pancreas Head (42,48) + S#9 Uncinate Process Behind SMV (45,55) + S#4 CBD Dot (38,52) -->
          <path d="M35,44 C39,40 48,41 51,46 C51,51 49,56 44,57 C38,57 34,53 35,44 Z"
                fill="${G.pancreas}" opacity="0.92" stroke="${G.pancRim}" stroke-width="0.6"/>
          <circle cx="38" cy="52" r="1.7" fill="${G.duct}" stroke="${G.gbLumen}" stroke-width="0.45"/>

          <!-- S#2 Portal Venous Confluence SMV + Splenic V (48,45) -->
          <ellipse cx="48.5" cy="45.5" rx="4.5" ry="3.4" fill="${G.portal}" stroke="${G.boneRim}" stroke-width="0.5"/>

          <!-- Aorta + IVC + S#6 SMA Origin (52,55) + S#7 Lt Renal Vein Nutcracker Between SMA & Aorta (55,58)! -->
          <ellipse cx="42" cy="62" rx="4.2" ry="3.2" fill="${G.vein}" stroke="${G.boneRim}" stroke-width="0.5"/>
          <circle cx="53" cy="64" r="4.1" fill="${G.artery}" stroke="${G.boneRim}" stroke-width="0.5"/>
          <path d="M67,65 C62,60 56,58 45,60" fill="none" stroke="${G.vein}" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="52" cy="55" r="2.6" fill="${G.artery}" stroke="${G.boneRim}" stroke-width="0.55"/>
        </g>
        ${idaEyes(41, 47, 1.9, 0.85)}`;
    }

    // =========================================================================
    // 17. CT AXIAL D3 / SMA-SMV (SMA Left + SMV Right + D3 Nutcracker Window + Mesentery + Asc/Desc Colon + Jejunum!)
    // =========================================================================
    if (id === 'gi.ct.d3') {
      return `
        ${ctShell(74)}
        <g${glow}>
          <!-- S#4 Fan-Shaped Mesentery (50,35) -->
          <ellipse cx="50" cy="36" rx="22" ry="12" fill="${G.fat}" opacity="${isTen ? 0.16 : 0.12}" stroke="${G.fat}" stroke-width="0.4" stroke-dasharray="2 2"/>

          <!-- S#5 Ascending Colon (22,45), S#6 Descending Colon (80,45), S#7 Jejunum (65,35) -->
          <ellipse cx="22" cy="45" rx="6.8" ry="8.5" fill="${G.colon}" stroke="${G.colonRim}" stroke-width="0.6"/>
          <ellipse cx="22" cy="44" rx="3.5" ry="4.5" fill="${G.gas}"/>
          <ellipse cx="80" cy="45" rx="6.2" ry="8.0" fill="${G.colon}" stroke="${G.colonRim}" stroke-width="0.6"/>
          <ellipse cx="80" cy="44" rx="3.2" ry="4.2" fill="${G.gas}"/>
          <path d="M57,33 C62,28 70,30 71,36 C68,42 58,41 57,33 Z" fill="${G.bowel}" stroke="${G.bowelRim}" stroke-width="0.55"/>

          <!-- Lower Renal Poles -->
          <ellipse cx="29" cy="68" rx="6.0" ry="5.0" fill="${G.kidney}" opacity="0.72" stroke="${G.boneRim}" stroke-width="0.45"/>
          <ellipse cx="72" cy="68" rx="6.0" ry="5.0" fill="${G.kidney}" opacity="0.72" stroke="${G.boneRim}" stroke-width="0.45"/>

          <!-- IVC & Aorta -->
          <ellipse cx="43" cy="62" rx="4.0" ry="3.2" fill="${G.vein}" stroke="${G.boneRim}" stroke-width="0.5"/>
          <circle cx="53" cy="62" r="4.0" fill="${G.artery}" stroke="${G.boneRim}" stroke-width="0.5"/>

          <!-- S#3 3rd Part Duodenum D3 Passing Horizontally Between SMA & Aorta (50,55)! -->
          <path d="M35,55 Q50,53.5 64,55" fill="none" stroke="${G.bowel}" stroke-width="5.2" stroke-linecap="round"/>
          <path d="M35,55 Q50,53.5 64,55" fill="none" stroke="${G.bowelRim}" stroke-width="0.6"/>

          <!-- Normal Relationship: S#2 SMV on RIGHT (46,48) & S#1 SMA on LEFT (52,48)! -->
          <circle cx="46" cy="48" r="3.4" fill="${G.vein}" stroke="${G.boneRim}" stroke-width="0.55"/>
          <circle cx="52" cy="48" r="2.7" fill="${G.artery}" stroke="${G.boneRim}" stroke-width="0.55"/>
        </g>
        ${idaEyes(50, 73.5, 2.0, 0.85)}`;
    }

    // =========================================================================
    // 18. CT AXIAL PELVIS INLET (Cecum + Appendix + Ileum + Iliac Bifurcation + IMA + Psoas!)
    // =========================================================================
    if (id === 'gi.ct.pelvis_inlet') {
      return `
        ${ctShell(75)}
        <g${glow}>
          <!-- Iliac Wings Laterally -->
          <path d="M16,54 C14,66 19,76 28,79 M84,54 C86,66 81,76 72,79" fill="none" stroke="${G.bone}" stroke-width="4.4" stroke-linecap="round" opacity="0.82"/>

          <!-- S#6 Bilateral Psoas Muscles (35,70 & 65,70) -->
          <ellipse cx="35" cy="70" rx="7.2" ry="6.2" fill="${G.muscle}" stroke="${G.boneRim}" stroke-width="0.55"/>
          <ellipse cx="65" cy="70" rx="7.2" ry="6.2" fill="${G.muscle}" stroke="${G.boneRim}" stroke-width="0.55"/>

          <!-- S#2 Cecum RLQ (25,50) + S#3 Blind-Ending Appendix (28,58) -->
          <ellipse cx="25" cy="50" rx="8.5" ry="7.8" fill="${G.colon}" stroke="${G.colonRim}" stroke-width="0.65"/>
          <ellipse cx="25" cy="49" rx="4.8" ry="4.0" fill="${G.gas}"/>
          <path d="M27,56 Q31,59 29,63" fill="none" stroke="${G.gb}" stroke-width="2.4" stroke-linecap="round"/>

          <!-- S#4 Ileum Loops Anteriorly (40,40) & Descending/Sigmoid Left -->
          <ellipse cx="40" cy="40" rx="7.5" ry="5.4" fill="${G.bowel}" stroke="${G.bowelRim}" stroke-width="0.55"/>
          <ellipse cx="56" cy="36" rx="7.0" ry="5.0" fill="${G.bowel}" stroke="${G.bowelRim}" stroke-width="0.55"/>
          <ellipse cx="75" cy="50" rx="6.8" ry="6.2" fill="${G.colon}" stroke="${G.colonRim}" stroke-width="0.55"/>

          <!-- S#1 Rt & Lt Common Iliac Arteries (45,58 & 55,58) + S#5 IMA (56,48) -->
          <circle cx="45" cy="58" r="3.2" fill="${G.artery}" stroke="${G.boneRim}" stroke-width="0.55"/>
          <circle cx="55" cy="58" r="3.2" fill="${G.artery}" stroke="${G.boneRim}" stroke-width="0.55"/>
          <circle cx="41" cy="61" r="2.7" fill="${G.vein}" opacity="0.85"/>
          <circle cx="59" cy="61" r="2.7" fill="${G.vein}" opacity="0.85"/>
          <circle cx="56" cy="48" r="2.1" fill="${G.artery}" stroke="${G.boneRim}" stroke-width="0.5"/>
        </g>
        ${idaEyes(24.5, 49.5, 2.0, 0.9)}`;
    }

    // =========================================================================
    // 19. CT CORONAL PORTOVENOUS (Full Pastel Abdominal Panorama: Liver, GB, Stomach, Spleen, Pancreas, SMA, Bowel, Psoas, Bladder!)
    // =========================================================================
    if (id === 'gi.ct.cor') {
      return `
        <path d="M12,4 C30,2 70,2 88,4 C93,34 93,66 86,96 L14,96 C7,66 7,34 12,4 Z"
              fill="${G.soft}" opacity="0.48" stroke="${G.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- S#1 Liver Rt Lobe (25,25) + S#2 Mint Gallbladder (28,38) -->
          <path d="M13,18 C16,8 38,8 52,16 C47,26 36,33 18,38 C13,34 12,26 13,18 Z"
                fill="${G.liver}" opacity="0.92" stroke="${G.liverRim}" stroke-width="0.65"/>
          <ellipse cx="28" cy="38" rx="4.4" ry="5.6" fill="${G.gb}" stroke="${G.gbRim}" stroke-width="0.6"/>

          <!-- S#3 Stomach Fundus (68,18) & S#4 Violet Spleen (82,30) -->
          <path d="M56,14 C64,10 75,14 75,24 C72,32 61,32 56,25 Z" fill="${G.stomach}" stroke="${G.stomachRim}" stroke-width="0.6"/>
          <ellipse cx="82" cy="30" rx="6.5" ry="11.5" fill="${G.spleen}" opacity="0.9" stroke="${G.spleenRim}" stroke-width="0.6"/>

          <!-- S#5 Pancreas Head/Body (45,42) + S#11 SMA (50,48) + S#6 DJ Junction (58,45) -->
          <path d="M38,44 C41,38 56,37 64,41 C62,46 50,47 39,47 Z" fill="${G.pancreas}" opacity="0.92" stroke="${G.pancRim}" stroke-width="0.55"/>
          <path d="M50,40 L50,58" stroke="${G.artery}" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="58" cy="45" r="3.4" fill="${G.bowel}" stroke="${G.bowelRim}" stroke-width="0.5"/>

          <!-- S#9 Bilateral Psoas Muscles (35,75 & 65,75) -->
          <path d="M44,54 L32,82 M56,54 L68,82" fill="none" stroke="${G.muscle}" stroke-width="6.8" stroke-linecap="round" opacity="0.65"/>

          <!-- S#7 Jejunum LUQ (65,55) & S#8 Ileum RLQ (40,70) -->
          <path d="M58,50 C66,48 75,52 72,58 C68,63 58,60 61,66 C65,70 74,68 72,74"
                fill="none" stroke="${G.bowel}" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.88"/>
          <path d="M28,62 C36,60 46,64 44,70 C40,75 30,73 34,79 C40,82 48,79 52,82"
                fill="none" stroke="${G.colon}" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.86"/>

          <!-- S#10 Urinary Bladder Pelvis Floor (50,92) -->
          <ellipse cx="50" cy="91.5" rx="11.5" ry="5.5" fill="${G.stomach}" opacity="0.82" stroke="${G.stomachRim}" stroke-width="0.6"/>
        </g>
        ${idaEyes(27, 22, 2.2, 0.95)}`;
    }

    // =========================================================================
    // 20. CT 4-PHASE LIVER (Main Portovenous Liver CT + 4-Phase Strip: PRE -> ART -> PV -> DEL!)
    // =========================================================================
    if (id === 'gi.ct.liver4') {
      return `
        ${ctShell(67)}
        <g${glow}>
          <!-- S#1 Large Liver Parenchyma (30,40) -->
          <path d="M12,44 C14,22 34,15 56,21 C60,29 56,42 48,50 C41,62 24,66 15,58 C12,53 12,48 12,44 Z"
                fill="${G.liver}" opacity="0.92" stroke="${G.liverRim}" stroke-width="0.65"/>

          <!-- S#3 Portal Vein Branch Inside Liver (42,45) -->
          <path d="M44,46 L34,42 M44,46 L36,52 M44,46 L50,43" fill="none" stroke="${G.portal}" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="43" cy="45" r="3.4" fill="${G.portal}" stroke="${G.boneRim}" stroke-width="0.5"/>

          <!-- Stomach & S#4 Spleen (80,45) -->
          <ellipse cx="66" cy="32" rx="8.5" ry="6.5" fill="${G.stomach}" opacity="0.72" stroke="${G.stomachRim}" stroke-width="0.55"/>
          <path d="M75,38 C83,35 89,42 87,53 C84,61 76,60 74,52 C73,46 74,41 75,38 Z"
                fill="${G.spleen}" opacity="0.9" stroke="${G.spleenRim}" stroke-width="0.6"/>
          <!-- Subtle Zebra Enhancement Pattern on Spleen -->
          <path d="M77,43 Q82,42 85,45 M76,49 Q81,48 85,51" fill="none" stroke="${G.spleenRim}" stroke-width="0.7" opacity="0.65"/>

          <!-- IVC & S#2 Bright Enhancing Aorta (55,60) -->
          <ellipse cx="46" cy="56" rx="4.0" ry="3.2" fill="${G.vein}" stroke="${G.boneRim}" stroke-width="0.5"/>
          <circle cx="55" cy="60" r="4.4" fill="${G.artery}" stroke="${G.boneRim}" stroke-width="0.6"/>

          <!-- 4-Phase Enhancement Legend Strip at Bottom (PRE / ART / PV / DEL) -->
          <g font-size="2.35" font-weight="800" text-anchor="middle">
            ${[
              [17, 'PRE', isTen ? '#64748b' : '#475569'],
              [39, 'ART (30s)', isTen ? '#fb7185' : '#e2e8f0'],
              [61, 'PV (70s)', isTen ? '#67e8f9' : '#cbd5e1'],
              [83, 'DEL (3m)', isTen ? '#c4b5fd' : '#94a3b8']
            ].map(([px, lbl, col]) => `
              <rect x="${px - 10}" y="89.5" width="20" height="6.2" rx="3.1" fill="#071124" fill-opacity="0.88" stroke="${col}" stroke-width="0.6"/>
              <text x="${px}" y="93.4" fill="${col}">${lbl}</text>
            `).join('')}
          </g>
        </g>
        ${idaEyes(26, 48, 2.2, 0.95)}`;
    }

    // =========================================================================
    // 21. MRI LIVER 2x2 QUAD PANEL (T1 In-Phase | T1 Opposed-Phase | T2 FS | Heavy T2 MRCP!)
    // =========================================================================
    if (id === 'gi.mri.liver') {
      const miniAb = (ox, oy, livCol, fatStroke, bgCol, lbl, extra) => `
        <g transform="translate(${ox},${oy})">
          <rect x="2" y="2" width="46" height="46" rx="6" fill="${bgCol}" stroke="${G.softStroke}" stroke-width="0.55"/>
          <ellipse cx="25" cy="25" rx="19" ry="15" fill="${G.cavity}" stroke="${fatStroke}" stroke-width="1.35"/>
          <path d="M9,25 C10,16 19,13 28,16 C28,22 24,29 15,32 C10,31 9,28 9,25 Z" fill="${livCol}" stroke="${fatStroke}" stroke-width="0.55"/>
          <ellipse cx="37" cy="25" rx="4.2" ry="6.2" fill="${isTen ? '#a78bfa' : '#64748b'}" opacity="0.85"/>
          <circle cx="26" cy="30" r="2.2" fill="${G.artery}" opacity="0.8"/>
          ${extra || ''}
          <text x="25" y="45.2" text-anchor="middle" fill="${isTen ? '#5eead4' : '#e2e8f0'}" font-size="2.65" font-weight="800">${lbl}</text>
        </g>`;
      return `
        <g${glow}>
          <!-- S#1 T1 In-Phase (25,25): Bright Subcut Fat + Normal Liver -->
          ${miniAb(0, 0, isTen ? '#fda4af' : '#94a3b8', isTen ? '#fde68a' : '#e2e8f0', isTen ? '#0b1933' : '#0b0f17', 'T1 IN-PHASE', '')}
          <!-- S#2 T1 Opposed-Phase (75,25): Crisp Black India-Ink Etching Rim Around Organs! -->
          ${miniAb(50, 0, isTen ? '#fb7185' : '#64748b', '#020617', isTen ? '#0b1933' : '#0b0f17', 'T1 OPPOSED (INK)', '<ellipse cx="25" cy="25" rx="19" ry="15" fill="none" stroke="#000000" stroke-width="1.2"/>')}
          <!-- S#3 T2 Fat-Sat (25,75): Dark Suppressed Fat + Bright Fluid/GB/CSF! -->
          ${miniAb(0, 50, isTen ? '#475569' : '#334155', '#1e293b', isTen ? '#071226' : '#070a10', 'T2 FAT-SAT',
            `<ellipse cx="18" cy="28" rx="3.2" ry="2.2" fill="#ffffff" stroke="${isTen ? '#5eead4' : '#ffffff'}" stroke-width="0.6"/>
             <circle cx="25" cy="35" r="2.0" fill="#ffffff"/>`)}
          <!-- S#4 Heavy T2 MRCP (75,75): Dark Background + Glowing White-Cyan Biliary Tree & Pancreatic Duct! -->
          <g transform="translate(50,50)">
            <rect x="2" y="2" width="46" height="46" rx="6" fill="#040812" stroke="${G.softStroke}" stroke-width="0.55"/>
            <g fill="none" stroke="${isTen ? '#5eead4' : '#ffffff'}" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12,12 L19,17 L24,21 M29,12 L24,17 L24,21 M15,18 L19,17" stroke-width="1.3"/>
              <path d="M24,21 L24,35" stroke-width="2.2"/>
              <path d="M24,34 C30,33 36,31 41,29" stroke="${isTen ? '#fde047' : '#e2e8f0'}" stroke-width="1.5"/>
            </g>
            <ellipse cx="14" cy="28" rx="4.2" ry="5.5" fill="${isTen ? '#6ee7b7' : '#f8fafc'}" opacity="0.92"/>
            <text x="25" y="45.2" text-anchor="middle" fill="${isTen ? '#5eead4' : '#e2e8f0'}" font-size="2.65" font-weight="800">MRCP (HEAVY T2)</text>
          </g>
        </g>
        ${idaEyes(17, 23, 1.8, 0.85)}`;
    }

    // =========================================================================
    // 22. CELIAC ANGIOGRAPHY (DSA: Celiac Trunk -> Common Hepatic / Proper Hepatic / GDA / Splenic / Lt Gastric + SMA!)
    // =========================================================================
    const bg = isTen ? '' : '<rect x="0" y="0" width="100" height="100" fill="#cbd5e1"/>';
    const v1 = isTen ? '#fb7185' : '#111827';
    const v2 = isTen ? '#fde047' : '#1f2937';
    const cath = isTen ? '#5eead4' : '#334155';
    return `${bg}
      <!-- Ghosted Liver & Spleen Outlines Behind Celiac Arterial Tree -->
      <path d="M10,22 C18,12 40,12 48,22 C44,38 30,48 12,48 Z" fill="${isTen ? '#fda4af' : '#94a3b8'}" opacity="0.16" stroke="${isTen ? '#fda4af' : '#64748b'}" stroke-width="0.45" stroke-dasharray="2 2"/>
      <ellipse cx="80" cy="40" rx="11" ry="15" fill="${isTen ? '#c4b5fd' : '#94a3b8'}" opacity="0.18" stroke="${isTen ? '#c4b5fd' : '#64748b'}" stroke-width="0.45" stroke-dasharray="2 2"/>
      <g${glow} fill="none" stroke-linecap="round" stroke-linejoin="round">
        <!-- Catheter Ascending Abdominal Aorta Into S#1 Celiac Trunk (50,55) -->
        <path d="M50,96 L50,55" stroke="${cath}" stroke-width="2.1" stroke-dasharray="4 1.8" opacity="0.8"/>
        <circle cx="50" cy="55" r="3.4" fill="${v1}"/>

        <!-- S#2 Common Hepatic A (35,50) -> S#3 Proper Hepatic A (30,40) + Intrahepatic Branches -->
        <path d="M50,55 C44,53 39,51 35,50 C33,45 31,41 28,36" stroke="${v1}" stroke-width="3.0"/>
        <path d="M28,36 C24,29 19,24 14,21 M28,36 C28,28 32,22 36,18 M28,36 C22,36 16,38 12,42" stroke="${v2}" stroke-width="1.6"/>

        <!-- S#4 Gastroduodenal Artery GDA Descending Behind Duodenum (35,58) -->
        <path d="M35,50 C35,56 35,63 38,70 C40,74 44,77 48,78" stroke="${v2}" stroke-width="2.1"/>

        <!-- S#5 Tortuous Splenic Artery Sweeping Left (70,45) -->
        <path d="M50,55 C57,51 62,53 67,47 C71,42 75,46 80,40" stroke="${v1}" stroke-width="2.8"/>
        <path d="M80,40 L86,33 M80,40 L88,43 M80,40 L84,50" stroke="${v2}" stroke-width="1.45"/>

        <!-- S#6 Left Gastric Artery Arcing Superiorly (55,40) -->
        <path d="M50,55 C52,47 54,41 58,34 C61,30 65,28 68,31" stroke="${v2}" stroke-width="1.85"/>

        <!-- S#7 SMA Origin Below Celiac (50,75) -->
        <path d="M50,72 L50,88 M50,76 L42,84 M50,78 L58,86 M50,82 L44,90" stroke="${v1}" stroke-width="2.2" opacity="0.78"/>
      </g>
      ${idaEyes(23, 30, 2.0, 0.85)}`;
  }

  /* ============================================================================
   * STYLE A — ULTRA-DETAILED SOFT KAWAII-IDA URO & PELVIS RENDERER (ALL 12 VIEWS!)
   * Supports Plain KUB, IVU (1m->5m->15m->PV), RGU/VCUG, US (Kidney/Bladder/Ovary),
   * CT (Axial Hilum, Coronal Urographic, NCCT KUB) & MRI T2 (Kidneys, Prostate, Uterus)
   * ============================================================================ */
  function uroPal(isTen) {
    return isTen ? {
      soft: '#102446', softStroke: '#38bdf8',
      cavity: '#071124', dark: '#040a16',
      kidney: '#d8b4fe', kidneyMed: '#a78bfa', kidneyRim: '#f5d0fe',
      sinus: '#fef08a', sinusRim: '#fde047',
      pelvis: '#5eead4', ureter: '#7dd3fc', ureterRim: '#ccfbf1',
      contrast: '#f8fafc', contrastGlow: '#7dd3fc',
      bladder: '#bae6fd', bladderLumen: '#071d38', bladderRim: '#e0f2fe',
      prostate: '#fed7aa', prostateMid: '#fdba74', prostateRim: '#ffedd5',
      pz: '#f0fdfa', tz: '#fda4af', cz: '#c4b5fd',
      uterus: '#fda4af', uterusRim: '#ffe4e6',
      endo: '#f8fafc', jz: '#1e1b4b', myo: '#fda4af',
      ovary: '#6ee7b7', ovaryRim: '#d1fae5', follicle: '#0c4a6e',
      adrenal: '#fde68a', adrenalRim: '#fef9c3',
      artery: '#fb7185', vein: '#38bdf8',
      liver: '#fbcfe8', rectum: '#94a3b8', rectumLumen: '#0f172a',
      bone: '#e0f2fe', boneRim: '#ffffff',
      psoas: '#3b4e6b', fat: '#fef08a', usSector: '#0d223f'
    } : {
      soft: '#1b222c', softStroke: '#475569',
      cavity: '#070a10', dark: '#030508',
      kidney: 'url(#rdGrayOrgan)', kidneyMed: 'url(#rdGrayOrganDeep)', kidneyRim: '#cbd5e1',
      sinus: '#e2e8f0', sinusRim: '#ffffff',
      pelvis: '#475569', ureter: '#94a3b8', ureterRim: '#cbd5e1',
      contrast: '#ffffff', contrastGlow: '#e2e8f0',
      bladder: '#64748b', bladderLumen: '#090d14', bladderRim: '#cbd5e1',
      prostate: '#7b8696', prostateMid: '#596373', prostateRim: '#cbd5e1',
      pz: '#e2e8f0', tz: '#64748b', cz: '#475569',
      uterus: '#7b8696', uterusRim: '#cbd5e1',
      endo: '#f8fafc', jz: '#111827', myo: '#64748b',
      ovary: '#64748b', ovaryRim: '#cbd5e1', follicle: '#090d14',
      adrenal: '#94a3b8', adrenalRim: '#cbd5e1',
      artery: '#e2e8f0', vein: '#94a3b8',
      liver: '#8893a3', rectum: '#475569', rectumLumen: '#090d14',
      bone: '#e2e8f0', boneRim: '#f8fafc',
      psoas: '#475569', fat: '#18202c', usSector: '#11161f'
    };
  }

  function drawUroView(v, isTen) {
    const id = v.id;
    const U = uroPal(isTen);
    const glow = isTen ? ' filter="url(#rdVGlow)"' : '';
    const usFan = `<path d="M36,6 L64,6 L95,86 Q50,97 5,86 Z" fill="${U.usSector}" opacity="${isTen ? 0.74 : 0.94}" stroke="${U.softStroke}" stroke-width="0.6"/>`;

    // Soft Kawaii bean-shaped kidney helper (side: -1 = Rt on left of screen, +1 = Lt on right)
    const beanPath = (cx, cy, sx, sy, side) => {
      // Smooth rounded kidney silhouette with gentle medial hilum dimple
      const s = side; // -1 for right kidney (hilum faces right), +1 for left kidney (hilum faces left)
      return `M${cx - s * sx * 0.25},${cy - sy}
              C${cx + s * sx * 0.95},${cy - sy * 1.05} ${cx + s * sx * 1.05},${cy + sy * 1.05} ${cx - s * sx * 0.25},${cy + sy}
              C${cx - s * sx * 0.78},${cy + sy * 0.92} ${cx - s * sx * 0.75},${cy + sy * 0.35} ${cx - s * sx * 0.42},${cy + sy * 0.14}
              C${cx - s * sx * 0.22},${cy} ${cx - s * sx * 0.22},${cy} ${cx - s * sx * 0.42},${cy - sy * 0.14}
              C${cx - s * sx * 0.75},${cy - sy * 0.35} ${cx - s * sx * 0.78},${cy - sy * 0.92} ${cx - s * sx * 0.25},${cy - sy} Z`;
    };

    const ctShell = (vertY) => {
      const vy = vertY || 74;
      return `
        <ellipse cx="50" cy="51" rx="45" ry="38" fill="${U.soft}" opacity="0.54" stroke="${U.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <ellipse cx="50" cy="51" rx="40.5" ry="33.5" fill="${U.cavity}" opacity="0.84" stroke="${U.softStroke}" stroke-width="0.35"/>
        <!-- Lumbar Vertebral Body + Posterior Elements -->
        <rect x="43" y="${vy - 6}" width="14" height="11" rx="4.2" fill="${U.bone}" stroke="${U.boneRim}" stroke-width="0.5"/>
        <path d="M44,${vy + 3} L46,${vy + 10} L50,${vy + 12} L54,${vy + 10} L56,${vy + 3}" fill="none" stroke="${U.bone}" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round" opacity="0.82"/>`;
    };

    // =========================================================================
    // 1. PLAIN KUB (Rt/Lt Kidneys + Psoas Shadows + Ureter Course over TP + 3 Narrowings PUJ/Brim/VUJ + Bladder + Phlebolith Zone)
    // =========================================================================
    if (id === 'uro.xr.kub') {
      return `
        <path d="M12,4 C30,2 70,2 88,4 C93,34 93,66 88,96 L12,96 C7,66 7,34 12,4 Z"
              fill="${U.soft}" opacity="0.5" stroke="${U.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Lower Ribs (T11-T12) -->
          <g fill="none" stroke="${U.bone}" stroke-width="1.35" opacity="0.34" stroke-linecap="round">
            <path d="M44,8 Q26,11 14,22 M56,8 Q74,11 86,22 M44,15 Q28,18 19,27 M56,15 Q72,18 81,27"/>
          </g>
          <!-- Lumbar Spine with Transverse Processes (S#7 Ureter crosses TP!) -->
          ${[12, 21, 30, 39, 48, 57, 66].map(y => `
            <rect x="45" y="${y}" width="10" height="6.0" rx="2.0" fill="${U.bone}" opacity="0.46" stroke="${U.boneRim}" stroke-width="0.35"/>
            <line x1="39.5" y1="${y + 3}" x2="45" y2="${y + 3}" stroke="${U.bone}" stroke-width="1.6" stroke-linecap="round" opacity="0.38"/>
            <line x1="55" y1="${y + 3}" x2="60.5" y2="${y + 3}" stroke="${U.bone}" stroke-width="1.6" stroke-linecap="round" opacity="0.38"/>`).join('')}
          <!-- Soft Rounded Kawaii Pelvis Ring (Iliac Wings + SI Joint + Sacrum + Obturator Foramina) -->
          <path d="M21,74 C14,64 27,59 42,70 L58,70 C73,59 86,64 79,74 C77,89 65,95 50,94 C35,95 23,89 21,74 Z"
                fill="${U.bone}" opacity="0.28" stroke="${U.boneRim}" stroke-width="0.5"/>
          <ellipse cx="36" cy="87" rx="4.2" ry="2.8" fill="${U.cavity}" opacity="0.65" stroke="${U.boneRim}" stroke-width="0.35"/>
          <ellipse cx="64" cy="87" rx="4.2" ry="2.8" fill="${U.cavity}" opacity="0.65" stroke="${U.boneRim}" stroke-width="0.35"/>

          <!-- S#3 & S#4 Bilateral Psoas Shadows (40,55 & 60,55) -->
          <path d="M45,28 L35,68 L44,68 Z" fill="${U.psoas}" opacity="0.52"/>
          <path d="M55,28 L65,68 L56,68 Z" fill="${U.psoas}" opacity="0.52"/>
          <path d="M44.5,29 L35,68 M55.5,29 L65,68" fill="none" stroke="${U.boneRim}" stroke-width="0.65" stroke-dasharray="2.4 1.4" opacity="0.72"/>

          <!-- S#1 Rt Kidney (30,30) & S#2 Lt Kidney (68,25 — higher than Rt!) -->
          <path d="${beanPath(30, 30, 8.8, 12.2, -1)}" fill="${U.kidney}" opacity="${isTen ? 0.86 : 0.65}" stroke="${U.kidneyRim}" stroke-width="0.6"/>
          <path d="${beanPath(68, 25, 8.8, 12.2, 1)}" fill="${U.kidney}" opacity="${isTen ? 0.86 : 0.65}" stroke="${U.kidneyRim}" stroke-width="0.6"/>

          <!-- S#6 PUJ (38,35) -> S#7 Ureter Course (42,55) -> S#8 Pelvic Brim/SI (40,70) -> S#9 VUJ (45,82) -->
          <path d="M35,31 C39,34 41,44 42,55 C42,63 40,67 40,70 C40,76 42,80 45,82"
                fill="none" stroke="${U.ureter}" stroke-width="1.65" stroke-dasharray="2.4 1.4" stroke-linecap="round" opacity="${isTen ? 0.9 : 0.55}"/>
          <path d="M63,26 C59,30 58,42 58,55 C58,63 60,67 60,70 C60,76 58,80 55,82"
                fill="none" stroke="${U.ureter}" stroke-width="1.5" stroke-dasharray="2.4 1.4" stroke-linecap="round" opacity="${isTen ? 0.72 : 0.42}"/>
          <!-- 3 Narrowing Rings (PUJ, Pelvic Brim, VUJ) -->
          <circle cx="38" cy="35" r="2.2" fill="none" stroke="${U.pelvis}" stroke-width="0.65" opacity="0.85"/>
          <circle cx="40" cy="70" r="2.2" fill="none" stroke="${U.pelvis}" stroke-width="0.65" opacity="0.85"/>
          <circle cx="45" cy="82" r="2.2" fill="none" stroke="${U.pelvis}" stroke-width="0.65" opacity="0.85"/>

          <!-- S#5 Urinary Bladder + Perivesical Fat Halo (50,85) -->
          <ellipse cx="50" cy="85" rx="14" ry="8.5" fill="none" stroke="${U.fat}" stroke-width="1.2" opacity="${isTen ? 0.45 : 0.25}"/>
          <ellipse cx="50" cy="85" rx="12" ry="7.2" fill="${U.bladder}" opacity="${isTen ? 0.85 : 0.6}" stroke="${U.bladderRim}" stroke-width="0.6"/>

          <!-- S#10 Phlebolith Zone (35,80 — round ring with lucent center!) -->
          <circle cx="34.5" cy="80.5" r="1.6" fill="${U.cavity}" stroke="${U.boneRim}" stroke-width="0.7" opacity="0.85"/>
          <circle cx="31.5" cy="82.5" r="1.2" fill="${U.cavity}" stroke="${U.boneRim}" stroke-width="0.6" opacity="0.7"/>
        </g>
        ${idaEyes(69.5, 24.5, 2.0, 0.9)}`;
    }

    // =========================================================================
    // 2. IVU SERIES (Luminous White-Cyan Collecting System: Nephrogram + Cupped Calyces + Pelvis + Ureters + Bladder + Time Bar)
    // =========================================================================
    if (id === 'uro.ivu') {
      return `
        <path d="M12,4 C30,2 70,2 88,4 C93,34 93,66 88,96 L12,96 C7,66 7,34 12,4 Z"
              fill="${U.soft}" opacity="0.48" stroke="${U.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Subtle Spine & Pelvis Background -->
          ${[15, 24, 33, 42, 51, 60].map(y => `<rect x="45.5" y="${y}" width="9" height="5.5" rx="1.8" fill="${U.bone}" opacity="0.25"/>`).join('')}
          <path d="M22,74 C16,66 28,62 42,72 L58,72 C72,62 84,66 78,74 C76,88 64,95 50,94 C36,95 24,88 22,74 Z"
                fill="${U.bone}" opacity="0.2" stroke="${U.boneRim}" stroke-width="0.4"/>

          <!-- S#1 Nephrogram Blush (30,30 & 68,26) -->
          <path d="${beanPath(29, 30, 9.6, 13.0, -1)}" fill="${U.kidney}" opacity="${isTen ? 0.62 : 0.45}" stroke="${U.kidneyRim}" stroke-width="0.65"/>
          <path d="${beanPath(70, 26, 9.6, 13.0, 1)}" fill="${U.kidney}" opacity="${isTen ? 0.52 : 0.4}" stroke="${U.kidneyRim}" stroke-width="0.55"/>

          <!-- Rt Luminous Collecting System: S#2 Cupped Minor Calyces (25,25) -> S#3 Major Calyx (28,30) -> S#4 Infundibulum (32,32) -> S#5 Renal Pelvis (36,35) -->
          <g fill="none" stroke="${U.contrast}" stroke-linecap="round" stroke-linejoin="round">
            <!-- Cupped Minor Calyces (wine-glass cups!) -->
            <path d="M23,22 C24.5,24 26.5,24 27.5,22 M22.5,29 C24,30.5 25.5,31.5 24.5,33 M24.5,36 C26.5,35.5 28,36.5 27.5,38.5" stroke-width="1.35"/>
            <!-- Major Calyces & Infundibula -->
            <path d="M25.5,24 L30,29 L34.5,33 M24.5,31 L30,31.5 L34.5,33.5 M26.5,37 L31,34.5 L34.5,34.5" stroke-width="1.75" stroke="${U.contrastGlow}"/>
          </g>
          <!-- S#5 Funnel-shaped Renal Pelvis (36,35) -->
          <path d="M33,31 C36,30.5 39,33 38.5,37.5 C36.5,37.5 34.5,36.5 33,35 Z" fill="${U.contrast}" stroke="${U.contrastGlow}" stroke-width="0.65"/>

          <!-- Lt Symmetric Luminous Collecting System -->
          <g fill="none" stroke="${U.contrast}" stroke-linecap="round" stroke-linejoin="round" opacity="0.92">
            <path d="M75.5,19 C74,21 72,21 71,19 M76,26 C74.5,27.5 73,28.5 74,30 M74,33 C72,32.5 70.5,33.5 71,35.5" stroke-width="1.25"/>
            <path d="M73,21 L68.5,26 L64,30 M74,28 L68.5,28.5 L64,30.5 M72,34 L67.5,31.5 L64,31.5" stroke-width="1.6" stroke="${U.contrastGlow}"/>
          </g>
          <path d="M65.5,28 C62.5,27.5 60,30 60.5,34.5 C62.5,34.5 64.5,33.5 65.5,32 Z" fill="${U.contrast}" stroke="${U.contrastGlow}" stroke-width="0.6"/>

          <!-- S#6 Rt Ureter (40,55) & S#7 Lt Ureter (60,55) Glowing Bright -->
          <path d="M37.5,36.5 C40,42 40.5,48 40,55 C39.5,63 40,73 44.5,82" fill="none" stroke="${U.contrast}" stroke-width="2.1" stroke-linecap="round"/>
          <path d="M37.5,36.5 C40,42 40.5,48 40,55 C39.5,63 40,73 44.5,82" fill="none" stroke="${U.contrastGlow}" stroke-width="0.85" stroke-linecap="round"/>
          <path d="M61.5,33.5 C59.5,40 59.5,48 60,55 C60.5,63 60,73 55.5,82" fill="none" stroke="${U.contrast}" stroke-width="2.1" stroke-linecap="round"/>
          <path d="M61.5,33.5 C59.5,40 59.5,48 60,55 C60.5,63 60,73 55.5,82" fill="none" stroke="${U.contrastGlow}" stroke-width="0.85" stroke-linecap="round"/>

          <!-- S#8 Contrast-Filled Bright Bladder (50,85) -->
          <ellipse cx="50" cy="85" rx="13.5" ry="7.8" fill="${U.contrast}" opacity="${isTen ? 0.94 : 0.9}" stroke="${U.contrastGlow}" stroke-width="0.8"/>
        </g>

        <!-- IVU Timing Strip (1m -> 5m -> 15m -> PV) cleanly tucked at top-right -->
        <g pointer-events="none">
          <rect x="61" y="4.5" width="35" height="6.2" rx="3.1" fill="#071022" fill-opacity="0.85" stroke="${U.pelvis}" stroke-width="0.45"/>
          <text x="78.5" y="8.6" text-anchor="middle" fill="${isTen ? '#ccfbf1' : '#e2e8f0'}" font-size="2.65" font-weight="800" letter-spacing="0.02em">1m → 5m → 15m → PV</text>
        </g>
        ${idaEyes(50, 84.5, 2.6, 0.95)}`;
    }

    // =========================================================================
    // 3. RGU / VCUG (Male Urethra 4 Segments: Prostatic / Membranous / Bulbar / Penile + Bladder Neck)
    // =========================================================================
    if (id === 'uro.rgu') {
      return `
        <path d="M10,4 C30,2 70,2 90,4 L92,94 L8,94 Z" fill="${U.soft}" opacity="0.45" stroke="${U.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <g${glow}>
          <!-- Oblique Pelvic Floor & Pubic Symphysis Context -->
          <ellipse cx="32" cy="44" rx="11" ry="7" transform="rotate(-18 32 44)" fill="${U.bone}" opacity="0.25" stroke="${U.boneRim}" stroke-width="0.45"/>
          <path d="M18,52 Q48,47 76,55" fill="none" stroke="${U.psoas}" stroke-width="2.4" stroke-dasharray="2.5 1.8" opacity="0.55"/>

          <!-- S#5 Contrast-Filled Bladder & Bladder Neck (40,15) -->
          <path d="M22,17 C22,7 58,7 58,17 C58,25 49,29 44,30 C39,29 22,25 22,17 Z"
                fill="${U.contrast}" opacity="${isTen ? 0.92 : 0.88}" stroke="${U.contrastGlow}" stroke-width="0.75"/>

          <!-- Pastel Peach Prostate Gland Embracing Prostatic Urethra (45,35) -->
          <ellipse cx="45" cy="35" rx="9.5" ry="6.8" fill="${U.prostate}" opacity="${isTen ? 0.72 : 0.45}" stroke="${U.prostateRim}" stroke-width="0.55"/>

          <!-- Soft Penile Shaft Outline Around Penile Urethra -->
          <path d="M55,48 C65,48 76,50 86,55 C90,57 90,64 85,66 C74,69 62,67 52,63"
                fill="${U.soft}" opacity="0.65" stroke="${U.softStroke}" stroke-width="0.5"/>

          <!-- Male Urethra Luminous Contrast Column (4 Classic Segments!) -->
          <!-- S#1 Prostatic (45,35) -> S#2 Narrow Membranous (48,45) -> S#3 Wider Bulbar (55,55) -> S#4 Penile (75,60) -->
          <path d="M43,29 C44.5,33 45.5,37 46.5,41" fill="none" stroke="${U.contrast}" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M46.5,41 C47.5,44 48,46.5 49,49" fill="none" stroke="${U.contrast}" stroke-width="1.65" stroke-linecap="round"/>
          <path d="M49,49 C51.5,54 55,56.5 62,57.5" fill="none" stroke="${U.contrast}" stroke-width="3.8" stroke-linecap="round"/>
          <path d="M62,57.5 C70,58.5 78,60 85,60.5" fill="none" stroke="${U.contrast}" stroke-width="2.6" stroke-linecap="round"/>
          <!-- Inner cyan sheen -->
          <path d="M43,29 C45,35 47,42 49,49 C52,55 58,57 62,57.5 C70,58.5 78,60 85,60.5"
                fill="none" stroke="${U.contrastGlow}" stroke-width="0.9" stroke-linecap="round"/>

          <!-- Subtle Segment Divider Ticks -->
          <g stroke="${U.pelvis}" stroke-width="0.55" stroke-dasharray="1.5 1.2" opacity="0.75">
            <line x1="40" y1="41" x2="53" y2="41"/>
            <line x1="42" y1="49" x2="56" y2="49"/>
            <line x1="62" y1="51" x2="62" y2="64"/>
          </g>
        </g>
        ${idaEyes(40, 16, 2.8, 1.0)}`;
    }

    // =========================================================================
    // 4. US KIDNEY LONGITUDINAL (Liver Comparison + Morison's Pouch + Cortex + Hypoechoic Pyramids + Bright Echogenic Sinus + Length Caliper)
    // =========================================================================
    if (id === 'uro.us.kidney') {
      return `
        ${usFan}
        <g${glow}>
          <!-- S#4 Liver Parenchyma Comparison (30,15) -->
          <path d="M24,10 L56,10 C55,21 44,28 24,33 L16,24 Z"
                fill="${U.liver}" opacity="${isTen ? 0.62 : 0.58}" stroke="${U.kidneyRim}" stroke-width="0.5"/>
          <!-- S#6 Morison's Pouch Echogenic Interface (40,25) -->
          <path d="M22,33 Q40,24 59,28" fill="none" stroke="${U.boneRim}" stroke-width="1.35" stroke-linecap="round" opacity="0.88"/>

          <!-- Longitudinal Right Kidney Bean (centered ~48,50) -->
          <!-- S#1 Renal Cortex (30,40) -->
          <ellipse cx="48" cy="51" rx="28" ry="16.5" transform="rotate(-8 48 51)"
                   fill="${U.kidney}" opacity="${isTen ? 0.85 : 0.7}" stroke="${U.kidneyRim}" stroke-width="0.7"/>

          <!-- S#2 Hypoechoic Medullary Pyramids (40,45) arrayed around sinus -->
          <g fill="${U.kidneyMed}" stroke="${U.cavity}" stroke-width="0.4" opacity="0.92">
            <ellipse cx="32" cy="46" rx="4.2" ry="2.8" transform="rotate(24 32 46)"/>
            <ellipse cx="40" cy="43" rx="4.4" ry="2.7" transform="rotate(8 40 43)"/>
            <ellipse cx="52" cy="42" rx="4.4" ry="2.7" transform="rotate(-10 52 42)"/>
            <ellipse cx="63" cy="45" rx="4.2" ry="2.8" transform="rotate(-24 63 45)"/>
            <ellipse cx="38" cy="59" rx="4.2" ry="2.7" transform="rotate(-14 38 59)"/>
            <ellipse cx="54" cy="59" rx="4.4" ry="2.7" transform="rotate(12 54 59)"/>
          </g>

          <!-- S#3 Bright Echogenic Central Renal Sinus Fat (50,50) -->
          <ellipse cx="49" cy="51" rx="14.5" ry="6.2" transform="rotate(-8 49 51)"
                   fill="${U.sinus}" opacity="${isTen ? 0.92 : 0.92}" stroke="${U.sinusRim}" stroke-width="0.6"/>

          <!-- S#5 Kidney Length Measurement Caliper (50,80: 9-12 cm) -->
          <g stroke="${U.pelvis}" stroke-width="0.75" opacity="0.88">
            <line x1="22" y1="78" x2="76" y2="78" stroke-dasharray="2.4 1.6"/>
            <line x1="22" y1="75" x2="22" y2="81"/><line x1="76" y1="75" x2="76" y2="81"/>
          </g>
          <text x="50" y="84.5" text-anchor="middle" fill="${isTen ? '#ccfbf1' : '#cbd5e1'}" font-size="2.9" font-weight="800">9–12 cm</text>
        </g>
        ${idaEyes(49, 51, 2.4, 0.95)}`;
    }

    // =========================================================================
    // 5. US BLADDER SUPRAPUBIC (Anechoic Bladder + Bilateral Doppler Ureteric Jets + Prostate / Uterus-Vagina + Rectum)
    // =========================================================================
    if (id === 'uro.us.bladder') {
      return `
        ${usFan}
        <g${glow}>
          <!-- Bright Posterior Acoustic Enhancement Band Behind Anechoic Bladder -->
          <path d="M26,50 L74,50 L80,82 L20,82 Z" fill="${U.boneRim}" opacity="${isTen ? 0.1 : 0.14}"/>

          <!-- S#1 Anechoic Fluid-Filled Bladder (50,35) -->
          <path d="M23,34 C23,19 77,19 77,34 C77,50 64,59 50,59 C36,59 23,50 23,34 Z"
                fill="${U.bladderLumen}" stroke="${U.bladderRim}" stroke-width="1.05"/>

          <!-- S#6 Color Doppler Ureteric Jets (42,55 & symmetric 58,55) -->
          <path d="M36,56 Q41,51 47,42" fill="none" stroke="${isTen ? '#fb923c' : '#e2e8f0'}" stroke-width="2.6" stroke-linecap="round" opacity="0.92"/>
          <path d="M36,56 Q41,51 47,42" fill="none" stroke="${isTen ? '#fde047' : '#ffffff'}" stroke-width="1.0" stroke-linecap="round"/>
          <path d="M64,56 Q59,51 54,43" fill="none" stroke="${isTen ? '#38bdf8' : '#cbd5e1'}" stroke-width="2.1" stroke-linecap="round" opacity="0.78"/>

          <!-- S#2 Prostate Gland Inferior to Bladder Base (50,70) -->
          <ellipse cx="48" cy="70" rx="11.5" ry="7.8" fill="${U.prostate}" opacity="${isTen ? 0.88 : 0.72}" stroke="${U.prostateRim}" stroke-width="0.6"/>

          <!-- S#3 Uterus (65,55) & S#4 Vagina (60,72) Female Reference Silhouette -->
          <path d="M59,50 C63,43 74,45 73,54 C71,61 65,64 62,68 L58,76"
                fill="${U.uterus}" opacity="${isTen ? 0.72 : 0.48}" stroke="${U.uterusRim}" stroke-width="0.55" stroke-dasharray="2.2 1.2"/>
          <path d="M63,65 L58,76" fill="none" stroke="${U.endo}" stroke-width="1.3" stroke-linecap="round" opacity="0.82"/>

          <!-- S#5 Rectum Deep Posterior (70,80) -->
          <ellipse cx="70" cy="80" rx="8.5" ry="5.2" fill="${U.rectumLumen}" stroke="${U.rectum}" stroke-width="1.15"/>
          <path d="M64,79 Q70,77 76,79" fill="none" stroke="${U.boneRim}" stroke-width="0.8" opacity="0.75"/>
        </g>
        ${idaEyes(50, 32, 3.0, 1.05)}`;
    }

    // =========================================================================
    // 6. US OVARY / TVUS (Uterus + Bright Endometrial Stripe + Ovary with Follicles + Pouch of Douglas)
    // =========================================================================
    if (id === 'uro.us.ovary') {
      return `
        ${usFan}
        <g${glow}>
          <!-- S#1 Pear-Shaped Uterus (50,40) -->
          <path d="M31,38 C31,21 63,21 65,37 C66,48 56,57 49,64 C44,64 38,60 35,53 C32,48 31,43 31,38 Z"
                fill="${U.uterus}" opacity="${isTen ? 0.88 : 0.72}" stroke="${U.uterusRim}" stroke-width="0.65"/>

          <!-- S#2 Bright Echogenic Endometrial Stripe (50,40) -->
          <path d="M40,33 C47,36 53,42 50,55" fill="none" stroke="${U.endo}" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M40,33 C47,36 53,42 50,55" fill="none" stroke="${isTen ? '#fda4af' : '#94a3b8'}" stroke-width="0.75" stroke-linecap="round"/>

          <!-- S#3 Almond-Shaped Ovary with Dark Round Follicles (75,55) -->
          <ellipse cx="75" cy="55" rx="11.5" ry="8.2" transform="rotate(-14 75 55)"
                   fill="${U.ovary}" opacity="${isTen ? 0.88 : 0.74}" stroke="${U.ovaryRim}" stroke-width="0.6"/>
          <!-- Follicles inside Ovary -->
          ${[[70,52,2.1],[76,50,2.3],[81,54,2.0],[73,58,2.2],[79,59,1.8]].map(([fx, fy, fr]) =>
            `<circle cx="${fx}" cy="${fy}" r="${fr}" fill="${U.follicle}" stroke="${U.ovaryRim}" stroke-width="0.45"/>`).join('')}

          <!-- S#4 Pouch of Douglas (Rectouterine Recess, 60,80) -->
          <path d="M44,76 Q60,85 75,75 Q61,80 44,76 Z"
                fill="${U.cavity}" stroke="${U.ureter}" stroke-width="0.8" stroke-dasharray="2.2 1.4" opacity="0.88"/>
        </g>
        ${idaEyes(44, 46, 2.3, 0.95)}`;
    }

    // =========================================================================
    // 7. AXIAL CT RENAL HILUM (Bilateral Kidneys + Cortex/Medulla/Pelvis + Rt Renal A behind IVC + Lt Renal V crossing Anterior to Aorta under SMA + Adrenals + Gerota!)
    // =========================================================================
    if (id === 'uro.ct.kidney') {
      return `
        ${ctShell(74)}
        <g${glow}>
          <!-- Bilateral Psoas Muscles beside Vertebra -->
          <ellipse cx="38" cy="69" rx="5.5" ry="6.2" fill="${U.psoas}" opacity="0.75" stroke="${U.softStroke}" stroke-width="0.35"/>
          <ellipse cx="62" cy="69" rx="5.5" ry="6.2" fill="${U.psoas}" opacity="0.75" stroke="${U.softStroke}" stroke-width="0.35"/>

          <!-- Anterior Liver Edge (Right) & Bowel Loops Context -->
          <path d="M13,44 C15,27 28,20 39,23 C33,31 24,38 13,44 Z" fill="${U.liver}" opacity="${isTen ? 0.45 : 0.45}"/>

          <!-- S#13 Gerota Fascia / Perirenal Fat Envelope (15,55 & 85,55) -->
          <ellipse cx="27" cy="55" rx="15" ry="14" fill="none" stroke="${U.fat}" stroke-width="0.75" stroke-dasharray="2.5 1.8" opacity="0.65"/>
          <ellipse cx="73" cy="55" rx="15" ry="14" fill="none" stroke="${U.fat}" stroke-width="0.75" stroke-dasharray="2.5 1.8" opacity="0.55"/>

          <!-- S#12 Adrenal Glands Inverted-Y (38,30 & 62,30) -->
          <path d="M35,34 L38,29 L41,34 M38,29 L38,25" fill="none" stroke="${U.adrenal}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M59,34 L62,29 L65,34 M62,29 L62,25" fill="none" stroke="${U.adrenal}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>

          <!-- S#6 Rt Renal Artery PASSING BEHIND IVC (40,50) — drawn BEFORE IVC so it visually passes behind! -->
          <path d="M50,55 C44,53 39,52 33,53" fill="none" stroke="${U.artery}" stroke-width="2.4" stroke-linecap="round"/>
          <!-- S#7 Lt Renal Artery (58,50) -->
          <path d="M50,55 C56,53 62,53 66,54" fill="none" stroke="${U.artery}" stroke-width="2.4" stroke-linecap="round"/>

          <!-- S#10 Abdominal Aorta (50,55) & S#11 IVC (42,52) -->
          <circle cx="50" cy="55" r="4.8" fill="${U.artery}" stroke="${U.boneRim}" stroke-width="0.55"/>
          <ellipse cx="42" cy="51.5" rx="4.8" ry="3.8" fill="${U.vein}" stroke="${U.boneRim}" stroke-width="0.55"/>

          <!-- S#8 Lt Renal Vein CROSSING ANTERIOR TO AORTA UNDER SMA (55,45) — drawn AFTER Aorta! -->
          <path d="M66,51 C61,47 55,45.5 49,46 C46,46.5 44,48 42,50" fill="none" stroke="${U.vein}" stroke-width="2.6" stroke-linecap="round"/>
          <!-- S#9 Rt Renal Vein (38,48) -->
          <path d="M34,51 C36.5,49 39,49 41,50.5" fill="none" stroke="${U.vein}" stroke-width="2.5" stroke-linecap="round"/>
          <!-- Tiny SMA Dot Anterior to Lt Renal Vein (Nutcracker Landmark!) -->
          <circle cx="51" cy="42.5" r="2.0" fill="${U.artery}" stroke="${U.boneRim}" stroke-width="0.45"/>

          <!-- S#1 Rt Kidney (28,55): S#3 Cortex (20,52) + S#4 Medulla (25,55) + S#5 Renal Pelvis (35,55) -->
          <path d="M34,47 C22,42 15,49 16,56 C17,64 25,67 34,62 C31,58 31,52 34,47 Z"
                fill="${U.kidney}" stroke="${U.kidneyRim}" stroke-width="0.65"/>
          <path d="M31,50 C24,48 20,51 21,56 C22,60 26,62 31,59 C29,56 29,53 31,50 Z"
                fill="${U.kidneyMed}" opacity="0.88"/>
          <ellipse cx="33.5" cy="55" rx="3.4" ry="2.8" fill="${U.pelvis}" stroke="${U.ureterRim}" stroke-width="0.45"/>

          <!-- S#2 Lt Kidney (72,55) -->
          <path d="M66,47 C78,42 85,49 84,56 C83,64 75,67 66,62 C69,58 69,52 66,47 Z"
                fill="${U.kidney}" stroke="${U.kidneyRim}" stroke-width="0.65"/>
          <path d="M69,50 C76,48 80,51 79,56 C78,60 74,62 69,59 C71,56 71,53 69,50 Z"
                fill="${U.kidneyMed}" opacity="0.88"/>
          <ellipse cx="66.5" cy="55" rx="3.4" ry="2.8" fill="${U.pelvis}" stroke="${U.ureterRim}" stroke-width="0.45"/>
        </g>
        ${idaEyes(75.5, 55, 1.8, 0.85)}`;
    }

    // =========================================================================
    // 8. CORONAL CT UROGRAPHIC (Bilateral Kidneys + Calyces/Pelvis + Ureters Descending + Contrast Bladder)
    // =========================================================================
    if (id === 'uro.ct.cor') {
      return `
        <path d="M12,4 C30,2 70,2 88,4 C93,34 93,66 88,96 L12,96 C7,66 7,34 12,4 Z"
              fill="${U.soft}" opacity="0.52" stroke="${U.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <ellipse cx="50" cy="49" rx="39" ry="44" fill="${U.cavity}" opacity="0.68"/>
        <g${glow}>
          <!-- Faint Iliac Wings & Lumbar Spine -->
          ${[16, 25, 34, 43, 52, 61].map(y => `<rect x="46" y="${y}" width="8" height="5.2" rx="1.6" fill="${U.bone}" opacity="0.28"/>`).join('')}
          <path d="M22,74 C16,66 28,63 42,72 L58,72 C72,63 84,66 78,74 C76,88 64,95 50,94 C36,95 24,88 22,74 Z"
                fill="${U.bone}" opacity="0.24" stroke="${U.boneRim}" stroke-width="0.4"/>

          <!-- Central Aorta & IVC -->
          <line x1="52.5" y1="12" x2="52.5" y2="66" stroke="${U.artery}" stroke-width="3.2" opacity="0.55" stroke-linecap="round"/>
          <line x1="47" y1="12" x2="47" y2="66" stroke="${U.vein}" stroke-width="3.4" opacity="0.48" stroke-linecap="round"/>

          <!-- Bilateral Kidneys: S#6 Cortex/Medulla (20,30) + S#1 Calyx (25,30) + S#2 Renal Pelvis (32,35) -->
          <path d="${beanPath(26, 30, 10.5, 14.5, -1)}" fill="${U.kidney}" stroke="${U.kidneyRim}" stroke-width="0.65"/>
          <path d="${beanPath(74, 28, 10.5, 14.5, 1)}" fill="${U.kidney}" stroke="${U.kidneyRim}" stroke-width="0.65"/>
          <!-- Medullary Pyramids inside -->
          <path d="${beanPath(27, 30, 6.2, 9.2, -1)}" fill="${U.kidneyMed}" opacity="0.65"/>
          <path d="${beanPath(73, 28, 6.2, 9.2, 1)}" fill="${U.kidneyMed}" opacity="0.65"/>

          <!-- Contrast-Filled Calyces & Renal Pelvis -->
          <g fill="none" stroke="${U.contrast}" stroke-linecap="round">
            <path d="M23,23 L29,29 L33,34 M22,30 L29,31 L33,34 M24,37 L29,34 L33,34.5" stroke-width="1.75"/>
            <path d="M77,21 L71,27 L67,32 M78,28 L71,29 L67,32 M76,35 L71,32 L67,32.5" stroke-width="1.75"/>
          </g>
          <path d="M30,32 C34,32 36,35 35.5,39 C33,38.5 31,37 30,35 Z" fill="${U.contrast}" stroke="${U.pelvis}" stroke-width="0.5"/>
          <path d="M70,30 C66,30 64,33 64.5,37 C67,36.5 69,35 70,33 Z" fill="${U.contrast}" stroke="${U.pelvis}" stroke-width="0.5"/>

          <!-- S#3 Rt Ureter (38,60) & S#4 Lt Ureter (62,60) -->
          <path d="M35,38 C38,46 38.5,54 38,60 C37.5,69 39,77 44,84" fill="none" stroke="${U.contrast}" stroke-width="2.1" stroke-linecap="round"/>
          <path d="M65,36 C62,44 61.5,52 62,60 C62.5,69 61,77 56,84" fill="none" stroke="${U.contrast}" stroke-width="2.1" stroke-linecap="round"/>

          <!-- S#5 Contrast-Filled Bladder (50,88) -->
          <ellipse cx="50" cy="88" rx="13.5" ry="7.2" fill="${U.contrast}" opacity="${isTen ? 0.92 : 0.88}" stroke="${U.bladderRim}" stroke-width="0.7"/>
        </g>
        ${idaEyes(50, 87.5, 2.5, 0.95)}`;
    }

    // =========================================================================
    // 9. AXIAL NCCT KUB (Non-Contrast Stone Protocol: Ureter Dot near Psoas + Bilateral Psoas + Lower Pole Kidneys)
    // =========================================================================
    if (id === 'uro.ct.nckub') {
      return `
        ${ctShell(74)}
        <g${glow}>
          <!-- S#2 Bilateral Psoas Muscles (35,65 & 65,65) -->
          <ellipse cx="35" cy="66" rx="7.2" ry="7.8" fill="${U.psoas}" stroke="${U.softStroke}" stroke-width="0.5"/>
          <ellipse cx="65" cy="66" rx="7.2" ry="7.8" fill="${U.psoas}" stroke="${U.softStroke}" stroke-width="0.5"/>

          <!-- Unenhanced Aorta & IVC (lower contrast than CECT!) -->
          <circle cx="51" cy="57" r="4.5" fill="${U.artery}" opacity="${isTen ? 0.62 : 0.55}" stroke="${U.softStroke}" stroke-width="0.45"/>
          <ellipse cx="43" cy="55" rx="4.5" ry="3.5" fill="${U.vein}" opacity="${isTen ? 0.58 : 0.48}" stroke="${U.softStroke}" stroke-width="0.45"/>

          <!-- S#3 Non-Contrast Lower Pole Kidneys (28,45 & 72,44 — homogeneous, no IV contrast) -->
          <ellipse cx="27" cy="45" rx="10" ry="8.5" transform="rotate(-14 27 45)"
                   fill="${U.kidney}" opacity="${isTen ? 0.82 : 0.72}" stroke="${U.kidneyRim}" stroke-width="0.6"/>
          <ellipse cx="73" cy="44" rx="10" ry="8.5" transform="rotate(14 73 44)"
                   fill="${U.kidney}" opacity="${isTen ? 0.82 : 0.72}" stroke="${U.kidneyRim}" stroke-width="0.6"/>

          <!-- S#1 Ureter Soft-Tissue Dot Anterior-Medial to Psoas (40,60 & symmetric 60,60) + Soft-Tissue Rim Reference -->
          <circle cx="40" cy="60" r="3.4" fill="none" stroke="${U.pelvis}" stroke-width="0.55" stroke-dasharray="1.5 1.2" opacity="0.8"/>
          <circle cx="40" cy="60" r="1.8" fill="${U.ureter}" stroke="${U.ureterRim}" stroke-width="0.5"/>
          <circle cx="60" cy="60" r="1.8" fill="${U.ureter}" opacity="0.82" stroke="${U.ureterRim}" stroke-width="0.45"/>

          <!-- Anterior Bowel Gas Loops -->
          <ellipse cx="36" cy="30" rx="8" ry="4.5" fill="${U.dark}" stroke="${U.softStroke}" stroke-width="0.45"/>
          <ellipse cx="62" cy="29" rx="9" ry="5" fill="${U.dark}" stroke="${U.softStroke}" stroke-width="0.45"/>
        </g>
        ${idaEyes(73, 44, 2.0, 0.9)}`;
    }

    // =========================================================================
    // 10. AXIAL MRI T2 KIDNEYS (Clear Cortex/Medulla T2 Contrast + Flow-Void IVC/Aorta + Renal Arteries + Adrenals)
    // =========================================================================
    if (id === 'uro.mri.ax') {
      return `
        ${ctShell(74)}
        <g${glow}>
          <!-- Bilateral Psoas -->
          <ellipse cx="38" cy="69" rx="5.5" ry="6.2" fill="${U.psoas}" opacity="0.72"/>
          <ellipse cx="62" cy="69" rx="5.5" ry="6.2" fill="${U.psoas}" opacity="0.72"/>

          <!-- S#5 Adrenals Inverted-Y (38,30 & 62,30) -->
          <path d="M35,34 L38,29 L41,34 M38,29 L38,25" fill="none" stroke="${U.adrenal}" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M59,34 L62,29 L65,34 M62,29 L62,25" fill="none" stroke="${U.adrenal}" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>

          <!-- S#4 Renal Arteries (45,50 — MRI T2 Flow-Void) -->
          <path d="M52,52 C46,51 40,51 34,53 M52,52 C58,51 63,51 66,53" fill="none" stroke="${isTen ? U.artery : '#111827'}" stroke-width="2.1" stroke-linecap="round"/>

          <!-- S#2 IVC (42,50) & S#3 Aorta (52,52) — MRI T2 Dark Flow-Void with Bright Rim -->
          <ellipse cx="42" cy="50" rx="4.6" ry="3.6" fill="${isTen ? U.vein : '#090d14'}" stroke="${U.boneRim}" stroke-width="0.65"/>
          <circle cx="52" cy="52" r="4.6" fill="${isTen ? U.artery : '#090d14'}" stroke="${U.boneRim}" stroke-width="0.65"/>

          <!-- S#1 Bilateral Kidneys with Crisp T2 Corticomedullary Differentiation (28,55 & 72,55) -->
          <path d="M34,46 C21,41 14,49 15,56 C16,65 25,68 34,63 C31,58 31,51 34,46 Z"
                fill="${U.kidney}" stroke="${U.kidneyRim}" stroke-width="0.65"/>
          <path d="M31,49 C23,47 19,51 20,56 C21,61 26,63 31,60 C29,56 29,52 31,49 Z"
                fill="${isTen ? '#7dd3fc' : '#cbd5e1'}" opacity="0.88"/>
          <ellipse cx="33" cy="55" rx="3.0" ry="2.4" fill="${U.endo}" opacity="0.9"/>

          <path d="M66,46 C79,41 86,49 85,56 C84,65 75,68 66,63 C69,58 69,51 66,46 Z"
                fill="${U.kidney}" stroke="${U.kidneyRim}" stroke-width="0.65"/>
          <path d="M69,49 C77,47 81,51 80,56 C79,61 74,63 69,60 C71,56 71,52 69,49 Z"
                fill="${isTen ? '#7dd3fc' : '#cbd5e1'}" opacity="0.88"/>
          <ellipse cx="67" cy="55" rx="3.0" ry="2.4" fill="${U.endo}" opacity="0.9"/>
        </g>
        ${idaEyes(75.5, 55, 1.8, 0.85)}`;
    }

    // =========================================================================
    // 11. AXIAL T2 MRI PROSTATE (Bright Peripheral Zone + Transition Zone + Central Zone + Rectum + NV Bundles 5 & 7 o'clock!)
    // =========================================================================
    if (id === 'uro.mri.pelvis_m') {
      return `
        <ellipse cx="50" cy="52" rx="44" ry="40" fill="${U.soft}" opacity="0.54" stroke="${U.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <ellipse cx="50" cy="52" rx="39" ry="35" fill="${U.cavity}" opacity="0.84" stroke="${U.softStroke}" stroke-width="0.35"/>
        <g${glow}>
          <!-- Anterior Pubic Symphysis & Bilateral Obturator Internus / Femoral Heads -->
          <rect x="42" y="16" width="16" height="6" rx="3" fill="${U.bone}" opacity="0.65" stroke="${U.boneRim}" stroke-width="0.45"/>
          <path d="M15,38 C19,50 19,64 15,74 M85,38 C81,50 81,64 85,74" fill="none" stroke="${U.psoas}" stroke-width="5.2" stroke-linecap="round" opacity="0.65"/>

          <!-- Prostate Gland Capsule Centered (50,56) -->
          <!-- S#1 Bright T2-Hyperintense PERIPHERAL ZONE (50,70 — embracing posterior & lateral 70%!) -->
          <path d="M27,54 C27,36 73,36 73,54 C73,72 62,79 50,79 C38,79 27,72 27,54 Z"
                fill="${U.pz}" opacity="${isTen ? 0.94 : 0.92}" stroke="${U.prostateRim}" stroke-width="0.75"/>

          <!-- S#3 Central Zone Wedge at Superior/Base (50,40) -->
          <path d="M36,41 C42,36 58,36 64,41 L58,49 L42,49 Z"
                fill="${U.cz}" opacity="0.88" stroke="${U.softStroke}" stroke-width="0.4"/>

          <!-- S#2 Transition Zone Paired Lobes Around Urethra (50,50) -->
          <ellipse cx="43.5" cy="52" rx="7.8" ry="9.5" fill="${U.tz}" opacity="${isTen ? 0.88 : 0.8}" stroke="${U.prostateRim}" stroke-width="0.45"/>
          <ellipse cx="56.5" cy="52" rx="7.8" ry="9.5" fill="${U.tz}" opacity="${isTen ? 0.88 : 0.8}" stroke="${U.prostateRim}" stroke-width="0.45"/>
          <!-- Tiny Central Prostatic Urethra -->
          <circle cx="50" cy="52" r="2.0" fill="${U.cavity}" stroke="${U.boneRim}" stroke-width="0.45"/>

          <!-- S#5 Neurovascular Bundles at 5 & 7 o'clock! (35,80 & 65,80) -->
          <g>
            <circle cx="35" cy="79" r="3.2" fill="${U.adrenal}" opacity="0.35" stroke="${U.adrenal}" stroke-width="0.6" stroke-dasharray="1.5 1"/>
            <circle cx="34.2" cy="78.5" r="1.2" fill="${U.artery}"/><circle cx="36.2" cy="79.8" r="1.2" fill="${U.vein}"/>
            <circle cx="65" cy="79" r="3.2" fill="${U.adrenal}" opacity="0.35" stroke="${U.adrenal}" stroke-width="0.6" stroke-dasharray="1.5 1"/>
            <circle cx="65.8" cy="78.5" r="1.2" fill="${U.artery}"/><circle cx="63.8" cy="79.8" r="1.2" fill="${U.vein}"/>
          </g>

          <!-- S#4 Rectum Directly Posterior (50,90) -->
          <ellipse cx="50" cy="89" rx="13" ry="6.2" fill="${U.rectumLumen}" stroke="${U.rectum}" stroke-width="1.45"/>
        </g>
        ${idaEyes(50, 68, 3.0, 1.0)}`;
    }

    // =========================================================================
    // 12. SAGITTAL T2 MRI UTERUS (Anterior=LEFT Bladder, Posterior=RIGHT Rectum, 3-Layer Uterus: Bright Endometrium / Dark Junctional Zone / Myometrium + Cervix + Ovary!)
    // =========================================================================
    if (id === 'uro.mri.pelvis_f') {
      return `
        <path d="M10,6 C30,3 70,3 90,6 L92,94 L8,94 Z" fill="${U.soft}" opacity="0.48" stroke="${U.softStroke}" stroke-width="0.45" stroke-dasharray="2.2 2"/>
        <rect x="12" y="10" width="76" height="80" rx="16" fill="${U.cavity}" opacity="0.72"/>
        <g${glow}>
          <!-- Anterior Pubic Symphysis (left-bottom) & Posterior Sacrum/Coccyx Curve (right) -->
          <ellipse cx="22" cy="84" rx="5.5" ry="7.5" transform="rotate(24 22 84)" fill="${U.bone}" opacity="0.62" stroke="${U.boneRim}" stroke-width="0.45"/>
          <path d="M84,26 C88,42 89,58 84,74 C82,80 78,84 74,86" fill="none" stroke="${U.bone}" stroke-width="5.2" stroke-linecap="round" opacity="0.45"/>

          <!-- S#5 Bright T2-White Urine-Filled Bladder Anteriorly (30,70 — LEFT!) -->
          <path d="M18,72 C18,59 35,57 42,67 C44,75 37,81 26,80 C21,79 18,76 18,72 Z"
                fill="${isTen ? '#7dd3fc' : '#f8fafc'}" opacity="${isTen ? 0.9 : 0.92}" stroke="${U.bladderRim}" stroke-width="0.75"/>

          <!-- S#6 Rectum Posteriorly (80,70 — RIGHT!) -->
          <path d="M77,38 C81,50 82,62 79,74 C77,81 73,86 70,89"
                fill="none" stroke="${U.rectum}" stroke-width="8.5" stroke-linecap="round" opacity="0.78"/>
          <path d="M77,38 C81,50 82,62 79,74 C77,81 73,86 70,89"
                fill="none" stroke="${U.rectumLumen}" stroke-width="5.2" stroke-linecap="round"/>

          <!-- S#7 Ovary with Bright T2 Follicles Superior-Posterior (70,30) -->
          <ellipse cx="70" cy="30" rx="8.5" ry="5.8" transform="rotate(-18 70 30)"
                   fill="${U.ovary}" opacity="${isTen ? 0.88 : 0.65}" stroke="${U.ovaryRim}" stroke-width="0.55"/>
          ${[[66,29,1.4],[70,27,1.5],[74,30,1.4],[71,32.5,1.3]].map(([fx, fy, fr]) =>
            `<circle cx="${fx}" cy="${fy}" r="${fr}" fill="${U.endo}" opacity="0.95"/>`).join('')}

          <!-- Anteverted Uterus — Classic 3-Layer MRI T2 Zonal Anatomy! -->
          <!-- Layer 1: S#3 Outer Myometrium (40,35) -->
          <path d="M31,39 C30,22 52,19 61,32 C66,40 64,53 60,64 C58,69 52,70 48,66 C45,62 46,55 43,51 C36,48 31,45 31,39 Z"
                fill="${U.myo}" opacity="${isTen ? 0.9 : 0.72}" stroke="${U.uterusRim}" stroke-width="0.65"/>

          <!-- Layer 2: S#2 DARK Junctional Zone (45,40) -->
          <path d="M38,38 C39,28 53,27 56,37 C58,45 56,55 54,63 C52,65 49,64 49,60 C49,54 47,48 43,45 C39,43 38,41 38,38 Z"
                fill="${U.jz}" opacity="0.94" stroke="${isTen ? '#a78bfa' : '#334155'}" stroke-width="0.4"/>

          <!-- Layer 3: S#1 BRIGHT T2-White Endometrium (50,40) -->
          <path d="M42,37 C45,33 52,35 53,42 C54,48 53,55 52,62"
                fill="none" stroke="${U.endo}" stroke-width="3.6" stroke-linecap="round"/>

          <!-- S#4 Cervix (55,65) + Vaginal Canal Descending -->
          <path d="M49,62 L60,63 L56,77 L46,75 Z" fill="${U.jz}" opacity="0.85" stroke="${U.uterusRim}" stroke-width="0.45"/>
          <path d="M53,63 L50,76 L44,88" fill="none" stroke="${U.endo}" stroke-width="2.0" stroke-linecap="round" opacity="0.9"/>
        </g>
        ${idaEyes(28, 70, 2.2, 0.95)}`;
    }

    return '';
  }

  /* ============================================================================
   * STYLE A — SOFT KAWAII-IDA LIMBS & JOINTS RENDERER (ALL 21 VIEWS!)
   * Translucent soft-tissue silhouettes + rounded pearl/ice-blue bones with
   * medullary shading + mint cartilage/joints + pastel coral tendons + yellow
   * fat pads + inverted-grayscale DSA & T2/PD FS MRI support!
   * ============================================================================ */
  function limbPal(isTen, isMri) {
    if (isMri) {
      return isTen ? {
        soft: '#122240', softStroke: '#475569',
        bone: '#6e87ad', boneMed: '#4e678c', cortex: '#090f1e',
        cartilage: '#5eead4', joint: '#0a1428',
        muscle: '#f48fb1', tendon: '#0b1020', tendonStroke: '#64748b',
        fat: '#23314d', fluid: '#38bdf8',
        lineA: '#5eead4', lineB: '#fde047', lineC: '#fda4af',
        ves1: '#fb7185', ves2: '#fde047'
      } : {
        soft: '#1e2430', softStroke: '#334155',
        bone: '#374151', boneMed: '#1f2937', cortex: '#090d14',
        cartilage: '#cbd5e1', joint: '#0a0e16',
        muscle: '#4b5563', tendon: '#070a10', tendonStroke: '#64748b',
        fat: '#1e293b', fluid: '#f8fafc',
        lineA: '#e2e8f0', lineB: '#cbd5e1', lineC: '#94a3b8',
        ves1: '#111827', ves2: '#334155'
      };
    }
    return isTen ? {
      soft: '#1b3b6f', softStroke: '#60a5fa',
      bone: '#d8f0ff', boneMed: '#9ecdf7', cortex: '#f8fdff',
      cartilage: '#5eead4', joint: '#0b1c36',
      muscle: '#fda4af', tendon: '#fda4af', tendonStroke: '#ffe4e6',
      fat: '#fef08a', fluid: '#38bdf8',
      lineA: '#5eead4', lineB: '#fde047', lineC: '#fda4af',
      ves1: '#fb7185', ves2: '#fde047'
    } : {
      soft: '#1f2937', softStroke: '#475569',
      bone: '#dce4ee', boneMed: '#9aa7b8', cortex: '#f8fafc',
      cartilage: '#94a3b8', joint: '#0a0d14',
      muscle: '#64748b', tendon: '#788496', tendonStroke: '#94a3b8',
      fat: '#475569', fluid: '#cbd5e1',
      lineA: '#e2e8f0', lineB: '#cbd5e1', lineC: '#94a3b8',
      ves1: '#111827', ves2: '#334155'
    };
  }

  function drawLimbView(v, isTen) {
    const id = v.id;
    const isMri = v.mod.startsWith('MRI');
    const L = limbPal(isTen, isMri);
    const glow = isTen ? ' filter="url(#rdVGlow)"' : '';
    const bStroke = `stroke="${L.cortex}" stroke-width="0.52" stroke-linejoin="round" stroke-linecap="round"`;
    const sStyle = `fill="${L.soft}" fill-opacity="${isTen ? '0.44' : '0.68'}" stroke="${L.softStroke}" stroke-width="0.45" stroke-opacity="0.55"`;

    // =========================================================================
    // 1. SHOULDER AP (Ext Rot)
    // =========================================================================
    if (id === 'limb.sh.ap') {
      return `
        <path d="M88,4 C62,4 36,6 22,16 C12,24 10,44 13,66 L16,96 L46,96 L48,68 C58,76 74,80 88,80 Z" ${sStyle}/>
        <g fill="none" stroke="${L.boneMed}" stroke-width="2.6" stroke-linecap="round" opacity="${isTen ? '0.22' : '0.28'}">
          <path d="M58,28 Q74,26 88,30"/><path d="M56,42 Q74,40 88,45"/><path d="M56,56 Q74,54 88,60"/><path d="M58,70 Q74,68 88,74"/>
        </g>
        <g${glow}>
          <path d="M50,24 L79,22 C82,36 78,66 64,74 C55,66 49,50 48,38 Z" fill="${L.boneMed}" fill-opacity="0.72" ${bStroke}/>
          <path d="M76,25 Q54,19 37,13 C31,11 26,15 30,19 C35,21 43,19 48,23 Z" fill="${L.bone}" ${bStroke}/>
          <path d="M88,12 C74,7 58,7 47,11 C46,13 46,15 48,15 C60,12 74,13 88,17 Z" fill="${L.bone}" ${bStroke}/>
          <line x1="45" y1="9.5" x2="45" y2="16.5" stroke="${L.cartilage}" stroke-width="1.3" stroke-linecap="round"/>
          <path d="M50,26 C53,24 60,25 60,30 C60,33 54,34 50,31 Z" fill="${L.bone}" ${bStroke}/>
          <path d="M49,30 C46,35 46,43 49,47 C52,47 54,43 53,38 C53,33 52,30 49,30 Z" fill="${L.bone}" ${bStroke}/>
          <path d="M46.5,31 Q44.2,38 46.5,46" fill="none" stroke="${L.cartilage}" stroke-width="1.15" stroke-linecap="round" opacity="0.85"/>
          <path d="M36,26 C44,26 46,35 44,43 C42,47 40,51 40,58 L41,94 L23,94 L22,58 C21,49 18,43 18,36 C18,30 24,28 28,28 C30,26 33,26 36,26 Z" fill="${L.bone}" ${bStroke}/>
          <path d="M27,54 L36,54 L37,93 L27,93 Z" fill="${L.boneMed}" opacity="0.58"/>
          <path d="M20,33 Q24,30 27,36 Q24,41 20,39 Z" fill="${L.boneMed}" opacity="0.45"/>
          <ellipse cx="39" cy="41.5" rx="2.8" ry="3.6" fill="${L.boneMed}" opacity="0.48"/>
          <path d="M26,44 Q33,47 42,44" fill="none" stroke="${L.lineA}" stroke-width="0.55" stroke-dasharray="1.8 1.4" opacity="0.7"/>
          <path d="M21,55 L41,55" fill="none" stroke="${L.lineB}" stroke-width="0.55" stroke-dasharray="1.8 1.4" opacity="0.7"/>
        </g>
        ${idaEyes(31.5, 74, 2.4, 1.05) + idaEyes(70, 42, 2.5, 1.05)}`;
    }

    // =========================================================================
    // 2. SHOULDER TRANSCAPULAR (Y) VIEW
    // =========================================================================
    if (id === 'limb.sh.y') {
      return `
        <path d="M22,8 C42,5 68,8 80,22 C86,38 78,66 66,94 L32,94 C22,68 14,38 22,8 Z" ${sStyle}/>
        <g${glow}>
          <path d="M24,18 C28,14 35,16 40,22 L50,36 L60,22 C65,17 72,18 72,24 C72,28 65,30 57,37 L54,44 L54,84 C54,89 46,89 46,84 L46,44 L43,37 L27,25 C22,23 21,20 24,18 Z" fill="${L.boneMed}" fill-opacity="0.88" ${bStroke}/>
          <circle cx="50" cy="40" r="9.5" fill="none" stroke="${L.lineA}" stroke-width="1.05" stroke-dasharray="2.4 1.6" opacity="0.88"/>
          <path d="M43,48 L57,48 L56,94 L44,94 Z" fill="${L.bone}" opacity="0.65" ${bStroke}/>
          <circle cx="50" cy="40" r="11.5" fill="${L.bone}" fill-opacity="0.9" ${bStroke}/>
          <circle cx="50" cy="40" r="7.5" fill="${L.boneMed}" opacity="0.32"/>
        </g>
        ${idaEyes(50, 34, 2.4, 1.0)}`;
    }

    // =========================================================================
    // 3. SHOULDER CORONAL OBLIQUE MRI (T2 FS)
    // =========================================================================
    if (id === 'limb.sh.mri') {
      return `
        <path d="M88,6 C62,4 34,6 18,18 C10,28 10,56 14,94 L50,94 L56,66 C68,72 80,74 88,74 Z" ${sStyle}/>
        <path d="M22,18 C13,26 12,48 16,74 L24,74 C21,50 22,32 29,22 Z" fill="${L.muscle}" opacity="0.58" stroke="${L.cortex}" stroke-width="0.4"/>
        <path d="M26,14 C32,10 46,10 53,15 C54,18 48,20 38,19 C30,19 25,18 26,14 Z" fill="${L.bone}" stroke="${L.cortex}" stroke-width="0.65"/>
        <path d="M52,18 C62,11 78,12 86,20 C84,28 68,31 52,29 Z" fill="${L.muscle}" opacity="0.82" stroke="${L.cortex}" stroke-width="0.45"/>
        <path d="M23,27 C30,22 42,22 51,25" fill="none" stroke="${L.fluid}" stroke-width="1.35" stroke-linecap="round" opacity="0.9"/>
        <path d="M53,24 C44,24 33,26 24,33 L26,37 C34,31 44,30 53,30 Z" fill="${L.tendon}" stroke="${L.tendonStroke}" stroke-width="0.5"/>
        <path d="M55,36 L82,34 L82,64 L57,58 C53,51 53,42 55,36 Z" fill="${L.bone}" stroke="${L.cortex}" stroke-width="0.6"/>
        <polygon points="53,36 58,39 54,43" fill="${L.tendon}" stroke="${L.cartilage}" stroke-width="0.45"/>
        <g${glow}>
          <path d="M36,33 C47,33 50,43 47,53 C44,58 43,66 43,94 L24,94 L23,60 C21,50 20,42 23,36 C26,33 31,33 36,33 Z" fill="${L.bone}" stroke="${L.cortex}" stroke-width="0.7"/>
          <path d="M27,54 L39,54 L39,93 L27,93 Z" fill="${L.boneMed}" opacity="0.65"/>
          <path d="M40,33.5 C48,35 50.5,44 48,52" fill="none" stroke="${L.cartilage}" stroke-width="1.5" stroke-linecap="round"/>
        </g>
        ${idaEyes(33, 72, 2.5, 1.05) + idaEyes(74, 21, 2.4, 1.0)}`;
    }

    // =========================================================================
    // 4. ELBOW AP
    // =========================================================================
    if (id === 'limb.el.ap') {
      return `
        <path d="M26,4 L72,4 C76,22 80,38 76,56 L72,96 L24,96 L20,56 C18,38 22,22 26,4 Z" ${sStyle}/>
        <g${glow}>
          <path d="M36,4 L60,4 L61,20 C65,24 72,27 71,33 C70,37 66,40 65,45 C63,49 54,49 48,46 C42,49 32,49 30,44 C29,39 24,35 25,30 C26,25 32,23 35,19 Z" fill="${L.bone}" ${bStroke}/>
          <path d="M41,4 L55,4 L55,26 L41,26 Z" fill="${L.boneMed}" opacity="0.52"/>
          <ellipse cx="48" cy="31" rx="6.2" ry="5.2" fill="${L.joint}" opacity="0.72" stroke="${L.cortex}" stroke-width="0.4"/>
          <path d="M28,49.5 Q36,51.2 44,49.5 M49,49.5 Q58,51.5 66,49.5" fill="none" stroke="${L.cartilage}" stroke-width="1.3" stroke-linecap="round" opacity="0.88"/>
          <path d="M24,54 L41,54 C42,57 40,60 37,62 L37,94 L27,94 L27,62 C24,60 23,57 24,54 Z" fill="${L.bone}" ${bStroke}/>
          <rect x="29.5" y="64" width="5" height="29" rx="2" fill="${L.boneMed}" opacity="0.52"/>
          <path d="M46,52 C52,49 62,50 66,54 L64,94 L50,94 L49,64 C47,60 45,56 46,52 Z" fill="${L.bone}" ${bStroke}/>
          <rect x="53.5" y="62" width="7" height="31" rx="2.5" fill="${L.boneMed}" opacity="0.52"/>
        </g>
        ${idaEyes(48, 15, 2.6, 1.1) + idaEyes(57, 76, 2.3, 1.0)}`;
    }

    // =========================================================================
    // 5. ELBOW LATERAL (90°) — Fat Pads + Anterior Humeral & Radiocapitellar Lines!
    // =========================================================================
    if (id === 'limb.el.lat') {
      return `
        <path d="M36,4 L68,4 L74,40 C82,50 82,66 72,72 L24,96 L6,74 L30,48 L36,4 Z" ${sStyle}/>
        <path d="M43,27 C39,31 38,37 41,41 L43.5,39 Z" fill="${L.fat}" opacity="0.88" stroke="${L.lineB}" stroke-width="0.45"/>
        <path d="M58.5,29 C62,32 62.5,38 59.5,41" fill="none" stroke="${L.fat}" stroke-width="0.65" stroke-dasharray="1.6 1.4" opacity="0.58"/>
        <g${glow}>
          <path d="M44,4 L59,4 L59,36 C61,44 58,52 50,53 C42,54 37,49 38,44 C39,40 43,38 44,34 Z" fill="${L.bone}" ${bStroke}/>
          <rect x="48" y="4" width="7" height="30" rx="2.5" fill="${L.boneMed}" opacity="0.52"/>
          <circle cx="43.5" cy="47.5" r="5.8" fill="${L.boneMed}" fill-opacity="0.45" stroke="${L.cortex}" stroke-width="0.55"/>
          <path d="M33,55 L42,59 L40,65 L24,84 L15,77 L33,59 Z" fill="${L.bone}" ${bStroke}/>
          <path d="M62,44 C70,44 76,50 74,58 C72,64 62,68 50,74 L30,93 L22,85 L46,62 C44,58 46,53 50,53 C53,55 58,55 61,51 Z" fill="${L.bone}" ${bStroke}/>
          <path d="M58,64 L32,87" stroke="${L.boneMed}" stroke-width="3.2" stroke-linecap="round" opacity="0.5"/>
        </g>
        <line x1="43.5" y1="8" x2="43.5" y2="57" stroke="${L.lineA}" stroke-width="0.8" stroke-dasharray="2.4 1.5"/>
        <line x1="20" y1="80" x2="46" y2="44.5" stroke="${L.lineB}" stroke-width="0.8" stroke-dasharray="2.4 1.5"/>
        ${idaEyes(51.5, 18, 2.3, 1.05) + idaEyes(67, 54, 2.2, 1.0)}`;
    }

    // =========================================================================
    // 6. WRIST PA (All 8 Carpal Bones + DRUJ + Gilula Arcs 1–3!)
    // =========================================================================
    if (id === 'limb.wr.pa') {
      return `
        <path d="M18,6 L82,6 L78,56 L76,96 L22,96 L20,56 Z" ${sStyle}/>
        <g${glow}>
          <path d="M17,6 L24,6 L27,20 L19,21 Z" fill="${L.bone}" ${bStroke}/>
          <path d="M31,6 L38,6 L39,21 L32,21 Z" fill="${L.bone}" ${bStroke}/>
          <path d="M44,6 L52,6 L52,21 L44,21 Z" fill="${L.bone}" ${bStroke}/>
          <path d="M55,6 L62,6 L61,21 L55,21 Z" fill="${L.bone}" ${bStroke}/>
          <path d="M65,6 L72,6 L70,22 L64,22 Z" fill="${L.bone}" ${bStroke}/>
          <rect x="24" y="24" width="10" height="11" rx="3.5" fill="${L.bone}" ${bStroke}/>
          <rect x="35" y="23" width="7.5" height="9.5" rx="3" fill="${L.bone}" ${bStroke}/>
          <path d="M43.5,23 L52.5,23 L53,36 C51,39 45,39 43,36 Z" fill="${L.bone}" ${bStroke}/>
          <path d="M54.5,23 L65.5,24 L65,36 C62,38 56,38 54.5,35 Z" fill="${L.bone}" ${bStroke}/>
          <circle cx="60.5" cy="31.5" r="2.2" fill="none" stroke="${L.boneMed}" stroke-width="0.7"/>
          <path d="M28,40 C31,36 39,37 41,42 C42,47 38,52 32,51 C27,50 26,44 28,40 Z" fill="${L.bone}" ${bStroke}/>
          <path d="M43,40 C46,39 51,39 54,41 C55,46 53,50 48,50 C44,50 42,46 43,40 Z" fill="${L.bone}" ${bStroke}/>
          <path d="M55.5,41 C59,39 65,41 66,46 C65,50 59,51 56,48 Z" fill="${L.bone}" ${bStroke}/>
          <circle cx="63.5" cy="42.5" r="3.2" fill="${L.boneMed}" fill-opacity="0.82" ${bStroke}/>
          <path d="M26,53 C28,58 34,56 44,54 L56,55 L56,94 L27,94 L26,64 Z" fill="${L.bone}" ${bStroke}/>
          <path d="M32,62 L51,62 L51,93 L32,93 Z" fill="${L.boneMed}" opacity="0.5"/>
          <path d="M59,57 L64,57 L66,53 L68,58 L71,62 L70,94 L59,94 Z" fill="${L.bone}" ${bStroke}/>
          <rect x="61.5" y="64" width="6" height="29" rx="2" fill="${L.boneMed}" opacity="0.5"/>
          <line x1="57.5" y1="56" x2="57.5" y2="68" stroke="${L.cartilage}" stroke-width="1.2" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke-width="0.72" stroke-dasharray="2.1 1.3" opacity="0.9">
          <path d="M29,51 Q47,53 65,49" stroke="${L.lineA}"/>
          <path d="M33,40 Q48,42 63,40" stroke="${L.lineB}"/>
          <path d="M42,37 Q53,39 65,36" stroke="${L.lineC}"/>
        </g>
        ${idaEyes(41, 77, 2.8, 1.15) + idaEyes(64.5, 78, 1.9, 0.9)}`;
    }

    // =========================================================================
    // 7. WRIST LATERAL ("Apple in a Cup on a Saucer" + Pronator Fat Stripe!)
    // =========================================================================
    if (id === 'limb.wr.lat') {
      return `
        <path d="M32,4 L68,4 C70,32 72,62 72,96 L28,96 C28,62 30,32 32,4 Z" ${sStyle}/>
        <path d="M35.5,58 C34.2,66 34.2,76 35.8,84" fill="none" stroke="${L.fat}" stroke-width="1.6" stroke-linecap="round" opacity="0.88"/>
        <g${glow}>
          <path d="M46,5 L54,5 L54,28 C54,31 46,31 46,28 Z" fill="${L.bone}" ${bStroke}/>
          <rect x="48" y="6" width="4" height="21" rx="1.5" fill="${L.boneMed}" opacity="0.5"/>
          <ellipse cx="50" cy="40" rx="6.2" ry="8.2" fill="${L.bone}" ${bStroke}/>
          <ellipse cx="50" cy="40" rx="3.4" ry="4.8" fill="${L.boneMed}" opacity="0.4"/>
          <path d="M42.5,50 C45,54 55,54 57.5,50 C59,56 56,61.5 50,61.5 C44,61.5 41,56 42.5,50 Z" fill="${L.bone}" ${bStroke}/>
          <path d="M40,64 C44,67 56,67 60,64 L59,95 L41,95 Z" fill="${L.bone}" ${bStroke}/>
          <rect x="45" y="69" width="10" height="25" rx="3" fill="${L.boneMed}" opacity="0.52"/>
        </g>
        <line x1="50" y1="6" x2="50" y2="92" stroke="${L.lineA}" stroke-width="0.6" stroke-dasharray="2.2 1.6" opacity="0.72"/>
        ${idaEyes(50, 36, 1.9, 0.85) + idaEyes(50, 84, 2.5, 1.05)}`;
    }

    // =========================================================================
    // 8. SCAPHOID VIEW (Ulnar Deviation Elongating Scaphoid Waist!)
    // =========================================================================
    if (id === 'limb.wr.scaph') {
      return `
        <path d="M14,12 L78,4 L84,54 L76,96 L22,96 L18,56 Z" ${sStyle}/>
        <g${glow}>
          <path d="M12,12 L22,9 L28,24 L18,27 Z" fill="${L.bone}" ${bStroke}/>
          <rect x="21" y="25" width="13" height="11" rx="3.8" fill="${L.bone}" ${bStroke}/>
          <path d="M46,24 L59,22 L61,39 C57,42 49,42 47,38 Z" fill="${L.boneMed}" fill-opacity="0.82" ${bStroke}/>
          <path d="M51,44 C56,42 63,43 65,49 C64,54 56,55 51,51 Z" fill="${L.boneMed}" fill-opacity="0.85" ${bStroke}/>
          <path d="M31,37 C35,33 42,35 44,41 C45,44 48,47 49,51 C50,56 44,59 39,56 C36,53 36,49 34,46 C31,44 29,40 31,37 Z" fill="${L.bone}" ${bStroke}/>
          <path d="M35,44 L44,47" stroke="${L.lineB}" stroke-width="0.55" stroke-dasharray="1.6 1.2" opacity="0.72"/>
          <path d="M25,56 C29,63 39,60 55,58 L56,95 L26,95 Z" fill="${L.bone}" ${bStroke}/>
          <rect x="32" y="65" width="18" height="29" rx="3" fill="${L.boneMed}" opacity="0.5"/>
          <path d="M60,61 L72,62 L71,95 L60,95 Z" fill="${L.bone}" ${bStroke}/>
        </g>
        ${idaEyes(41, 78, 2.8, 1.15) + idaEyes(35.5, 39, 1.6, 0.78)}`;
    }

    // =========================================================================
    // 9. HAND PA (5 Complete Fingers + Carpals — Matching Reference Images!)
    // =========================================================================
    if (id === 'limb.hand.pa') {
      const drawFinger = (fx, topY, dipY, pipY, mcpY, baseY, w) => `
        <rect x="${fx - w * 0.42}" y="${topY}" width="${w * 0.84}" height="${dipY - topY - 1}" rx="${w * 0.42}" fill="${L.bone}" ${bStroke}/>
        <rect x="${fx - w * 0.45}" y="${dipY + 1}" width="${w * 0.9}" height="${pipY - dipY - 2}" rx="${w * 0.36}" fill="${L.bone}" ${bStroke}/>
        <rect x="${fx - w * 0.48}" y="${pipY + 1}" width="${w * 0.96}" height="${mcpY - pipY - 2.2}" rx="${w * 0.38}" fill="${L.bone}" ${bStroke}/>
        <rect x="${fx - w * 0.5}" y="${mcpY + 1.5}" width="${w}" height="${baseY - mcpY - 2}" rx="${w * 0.42}" fill="${L.bone}" ${bStroke}/>
        <rect x="${fx - w * 0.24}" y="${mcpY + 5}" width="${w * 0.48}" height="${baseY - mcpY - 9}" rx="1.2" fill="${L.boneMed}" opacity="0.48"/>`;
      return `
        <path d="M46,2 C51,1 55,3 55,10 L56,28 C58,14 63,11 65,18 L66,34 C69,22 75,21 75,30 L76,68 C75,78 70,84 68,96 L30,96 C29,82 22,74 16,58 C10,48 11,40 16,38 C21,38 25,45 28,50 L29,18 C30,10 36,9 39,16 L41,30 L43,8 C43,4 45,2 46,2 Z" ${sStyle}/>
        <g${glow}>
          <g transform="rotate(-24 26 62)">
            <rect x="20" y="34" width="5.2" height="8" rx="2.5" fill="${L.bone}" ${bStroke}/>
            <rect x="19.6" y="43.5" width="6" height="11" rx="2.5" fill="${L.bone}" ${bStroke}/>
            <rect x="19" y="56" width="7.2" height="14" rx="2.8" fill="${L.bone}" ${bStroke}/>
          </g>
          ${drawFinger(36, 12, 18, 26, 39, 68, 5.4)}
          ${drawFinger(50, 3.5, 10, 21.5, 37.5, 68, 5.8)}
          ${drawFinger(60.5, 11, 17, 26, 39, 68, 5.2)}
          ${drawFinger(70, 22, 27, 33, 41, 68, 4.8)}
          <g fill="${L.bone}" ${bStroke}>
            <ellipse cx="36" cy="73" rx="4.5" ry="3.6"/><ellipse cx="44" cy="72" rx="4" ry="3.5"/>
            <ellipse cx="52" cy="72" rx="4.5" ry="4"/><ellipse cx="62" cy="73" rx="4.8" ry="3.8"/>
            <ellipse cx="40" cy="79" rx="5.2" ry="3.6"/><ellipse cx="51" cy="79" rx="4.8" ry="3.5"/><ellipse cx="62" cy="79" rx="4.6" ry="3.4"/>
          </g>
          <path d="M32,84 L54,84 L54,96 L33,96 Z" fill="${L.bone}" ${bStroke}/>
          <path d="M57,85 L68,85 L67,96 L57,96 Z" fill="${L.bone}" ${bStroke}/>
        </g>
        ${idaEyes(48, 76, 2.5, 1.0) + idaEyes(43, 90, 2.5, 1.0)}`;
    }

    // =========================================================================
    // 10. PELVIS AP (Matching Reference Images 2, 3, 4 + Shenton/Iliopectineal!)
    // =========================================================================
    if (id === 'limb.pelvis.ap') {
      return `
        <path d="M10,6 L90,6 C94,34 95,62 92,96 L64,96 L50,82 L36,96 L8,96 C5,62 6,34 10,6 Z" ${sStyle}/>
        <g${glow}>
          <rect x="44" y="6" width="12" height="7" rx="2" fill="${L.bone}" ${bStroke}/>
          <path d="M40,16 L60,16 L56,40 L50,45 L44,40 Z" fill="${L.bone}" ${bStroke}/>
          <path d="M39,20 C31,12 18,16 17,30 C16,36 20,40 20,45 C18,52 24,57 32,57 C36,57 38,60 40,65 L49,68 L49,76 L41,79 C37,83 31,84 29,78 C29,72 32,66 34,62 C36,58 37,54 38,48 L39,20 Z" fill="${L.bone}" ${bStroke}/>
          <path d="M61,20 C69,12 82,16 83,30 C84,36 80,40 80,45 C82,52 76,57 68,57 C64,57 62,60 60,65 L51,68 L51,76 L59,79 C63,83 69,84 71,78 C71,72 68,66 66,62 C64,58 63,54 62,48 L61,20 Z" fill="${L.bone}" ${bStroke}/>
          <ellipse cx="40" cy="72" rx="4.6" ry="3.8" fill="${L.joint}" stroke="${L.cortex}" stroke-width="0.45"/>
          <ellipse cx="60" cy="72" rx="4.6" ry="3.8" fill="${L.joint}" stroke="${L.cortex}" stroke-width="0.45"/>
          <path d="M39,20 L38,34 M61,20 L62,34 M50,67 L50,77" stroke="${L.cartilage}" stroke-width="1.0" stroke-linecap="round"/>
          <path d="M25,49 C29,49 31,54 29,58 C27,61 24,63 23,68 C25,72 24,76 21,77 L21,95 L12,95 L11,66 C9,62 10,57 14,57 C17,57 18,59 20,56 C20,52 22,49 25,49 Z" fill="${L.bone}" ${bStroke}/>
          <path d="M75,49 C71,49 69,54 71,58 C73,61 76,63 77,68 C75,72 76,76 79,77 L79,95 L88,95 L89,66 C91,62 90,57 86,57 C83,57 82,59 80,56 C80,52 78,49 75,49 Z" fill="${L.bone}" ${bStroke}/>
          <rect x="14.5" y="72" width="4" height="22" rx="1.8" fill="${L.boneMed}" opacity="0.5"/>
          <rect x="81.5" y="72" width="4" height="22" rx="1.8" fill="${L.boneMed}" opacity="0.5"/>
        </g>
        <path d="M38,38 Q32,50 48,67" fill="none" stroke="${L.lineB}" stroke-width="0.65" stroke-dasharray="2 1.4" opacity="0.82"/>
        <path d="M37,42 Q33,58 34,76" fill="none" stroke="${L.lineC}" stroke-width="0.65" stroke-dasharray="2 1.4" opacity="0.82"/>
        <path d="M44,67 C34,64 25,65 21,74" fill="none" stroke="${L.lineA}" stroke-width="0.95" stroke-dasharray="2.4 1.4"/>
        ${idaEyes(50, 28, 2.3, 1.0) + idaEyes(75, 55, 2.0, 0.9)}`;
    }

    // =========================================================================
    // 11. HIP AP (Close-Up: Shenton Line + Klein Line + Intertrochanteric Line!)
    // =========================================================================
    if (id === 'limb.hip.ap') {
      return `
        <path d="M6,6 L78,6 C86,32 88,64 84,96 L38,96 L28,74 L6,74 Z" ${sStyle}/>
        <g${glow}>
          <path d="M8,6 L54,6 C50,20 48,30 43,35 C34,29 22,34 21,47 C21,54 26,60 32,63 L28,76 L8,74 Z" fill="${L.boneMed}" fill-opacity="0.78" ${bStroke}/>
          <path d="M23,46 C23,35 35,30 44,36" fill="none" stroke="${L.cartilage}" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M35,34 C43,34 48,40 46,47 L56,52 C61,47 70,48 71,56 L72,95 L50,95 L48,74 C44,75 40,72 42,67 L41,61 C36,57 32,55 27,51 C23,45 26,34 35,34 Z" fill="${L.bone}" ${bStroke}/>
          <path d="M55,66 L66,66 L66,94 L55,94 Z" fill="${L.boneMed}" opacity="0.52"/>
          <path d="M64,53 L44,70" fill="none" stroke="${L.boneMed}" stroke-width="1.4" stroke-dasharray="2.2 1.4" opacity="0.85"/>
        </g>
        <path d="M12,62 C25,58 36,61 44,71" fill="none" stroke="${L.lineA}" stroke-width="1.05" stroke-dasharray="2.6 1.5"/>
        <line x1="62" y1="56" x2="29" y2="33" stroke="${L.lineB}" stroke-width="1.0" stroke-dasharray="2.6 1.5"/>
        ${idaEyes(33, 44, 2.5, 1.05) + idaEyes(61, 81, 2.6, 1.1)}`;
    }

    // =========================================================================
    // 12. KNEE AP (Matching Reference Images 1, 2, 3!)
    // =========================================================================
    if (id === 'limb.kn.ap') {
      return `
        <path d="M22,4 L78,4 C82,28 83,52 78,96 L20,96 C17,52 18,28 22,4 Z" ${sStyle}/>
        <g${glow}>
          <path d="M38,4 L62,4 L63,28 C68,35 71,44 67,49 C62,52 54,50 50,47 C46,50 36,52 32,48 C29,43 32,34 37,28 Z" fill="${L.bone}" ${bStroke}/>
          <rect x="43" y="4" width="14" height="32" rx="4" fill="${L.boneMed}" opacity="0.48"/>
          <path d="M41,28 C44,24 56,24 59,28 C61,34 57,42 50,44 C43,42 39,34 41,28 Z" fill="${L.bone}" fill-opacity="0.72" stroke="${L.cortex}" stroke-width="0.6"/>
          <path d="M33,52 Q41,53 47,52 M53,52 Q60,53.5 67,52" fill="none" stroke="${L.cartilage}" stroke-width="1.45" stroke-linecap="round" opacity="0.9"/>
          <path d="M24,62 C28,59 33,61 33,66 L32,96 L24,96 L24,68 Z" fill="${L.bone}" ${bStroke}/>
          <rect x="26.5" y="70" width="3.2" height="25" rx="1.4" fill="${L.boneMed}" opacity="0.5"/>
          <path d="M33,56 L47,55 L49,52.5 L51,55 L53,52.5 L55,55 L68,56 C71,61 67,68 63,72 L62,96 L38,96 L37,72 C33,67 31,61 33,56 Z" fill="${L.bone}" ${bStroke}/>
          <rect x="43" y="66" width="14" height="29" rx="4" fill="${L.boneMed}" opacity="0.5"/>
        </g>
        ${idaEyes(50, 16, 2.8, 1.15) + idaEyes(50, 78, 2.8, 1.15)}`;
    }

    // =========================================================================
    // 13. KNEE LATERAL (Patella + Tendons + Fat Pads + Suprapatellar Pouch + Fabella!)
    // =========================================================================
    if (id === 'limb.kn.lat') {
      return `
        <path d="M30,4 L76,4 C80,28 82,50 76,72 L70,96 L24,96 C18,64 16,42 22,24 Z" ${sStyle}/>
        <path d="M33,6 L39,6 L37,32 L30,32 Z" fill="${L.tendon}" opacity="0.78" stroke="${L.tendonStroke}" stroke-width="0.4"/>
        <path d="M28,47 L34,47 L35,66 L29,66 Z" fill="${L.tendon}" opacity="0.78" stroke="${L.tendonStroke}" stroke-width="0.4"/>
        <ellipse cx="42.5" cy="25" rx="3.4" ry="8.5" fill="${L.fat}" opacity="0.82"/>
        <ellipse cx="56.5" cy="25" rx="3.4" ry="9" fill="${L.fat}" opacity="0.82"/>
        <path d="M47,14 C51,14 52,25 50,35 C47,34 46,24 47,14 Z" fill="${L.joint}" stroke="${L.lineA}" stroke-width="0.6" stroke-dasharray="1.8 1.3"/>
        <g${glow}>
          <path d="M48,4 L64,4 L64,34 C72,40 72,53 62,56 C52,58 43,53 44,44 C45,38 48,34 48,28 Z" fill="${L.bone}" ${bStroke}/>
          <rect x="52" y="4" width="8" height="32" rx="3" fill="${L.boneMed}" opacity="0.5"/>
          <path d="M26,33 C30,30 36,33 36,40 C36,46 31,49 27,47 C24,44 24,36 26,33 Z" fill="${L.bone}" ${bStroke}/>
          <ellipse cx="71" cy="40" rx="2.6" ry="3.4" fill="${L.bone}" ${bStroke}/>
          <path d="M56,65 C61,63 65,67 64,74 L62,96 L55,96 Z" fill="${L.boneMed}" fill-opacity="0.8" ${bStroke}/>
          <path d="M36,59 L62,59 L58,96 L38,96 L37,72 C33,71 31,68 33,64 Z" fill="${L.bone}" ${bStroke}/>
          <rect x="43" y="66" width="11" height="29" rx="3" fill="${L.boneMed}" opacity="0.5"/>
        </g>
        ${idaEyes(30.5, 36.5, 1.8, 0.85) + idaEyes(48, 78, 2.5, 1.1)}`;
    }

    // =========================================================================
    // 14. KNEE SKYLINE / SUNRISE (Patellofemoral Axial View!)
    // =========================================================================
    if (id === 'limb.kn.sky') {
      return `
        <path d="M12,68 C16,28 32,12 50,12 C68,12 84,28 88,68 L84,90 L16,90 Z" ${sStyle}/>
        <g${glow}>
          <path d="M32,32 C34,20 66,20 68,32 C68,38 58,41 50,43 C42,41 32,38 32,32 Z" fill="${L.bone}" ${bStroke}/>
          <ellipse cx="50" cy="30" rx="11" ry="4.5" fill="${L.boneMed}" opacity="0.4"/>
          <path d="M34,37 L50,44 L66,37" fill="none" stroke="${L.cartilage}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M18,78 C16,58 24,44 34,44 C41,44 45,51 50,51 C55,51 59,46 66,46 C76,46 84,58 82,78 C78,86 64,88 50,84 C36,88 22,86 18,78 Z" fill="${L.bone}" ${bStroke}/>
          <ellipse cx="34" cy="64" rx="10" ry="11" fill="${L.boneMed}" opacity="0.42"/>
          <ellipse cx="66" cy="64" rx="10" ry="11" fill="${L.boneMed}" opacity="0.42"/>
        </g>
        ${idaEyes(50, 26, 2.7, 1.05)}`;
    }

    // =========================================================================
    // 15. KNEE SAGITTAL MRI (PD / T2: ACL + PCL + Menisci + Blumensaat Line!)
    // =========================================================================
    if (id === 'limb.kn.mri') {
      return `
        <path d="M22,4 L78,4 C82,34 80,66 74,96 L22,96 C14,66 14,34 22,4 Z" ${sStyle}/>
        <path d="M21,6 L27,6 L26,28 L20,28 Z M21,45 L27,45 L31,66 L25,66 Z" fill="${L.tendon}" stroke="${L.tendonStroke}" stroke-width="0.45"/>
        <path d="M28,46 L38,52 L34,64 L27,58 Z" fill="${L.fat}" opacity="0.72"/>
        <g${glow}>
          <ellipse cx="22.5" cy="36.5" rx="5.5" ry="9" fill="${L.bone}" stroke="${L.cortex}" stroke-width="0.65"/>
          <path d="M40,4 L64,4 L64,34 C72,41 70,52 56,54 C42,55 34,48 36,38 C38,32 40,28 40,4 Z" fill="${L.bone}" stroke="${L.cortex}" stroke-width="0.7"/>
          <rect x="45" y="6" width="13" height="32" rx="4" fill="${L.boneMed}" opacity="0.58"/>
          <path d="M32,62 L68,62 L63,96 L35,96 L34,72 C30,70 29,65 32,62 Z" fill="${L.bone}" stroke="${L.cortex}" stroke-width="0.7"/>
          <rect x="40" y="68" width="18" height="27" rx="4" fill="${L.boneMed}" opacity="0.58"/>
          <path d="M36,48 C42,55 58,56 67,50 M34,61 L66,61" fill="none" stroke="${L.cartilage}" stroke-width="1.65" stroke-linecap="round"/>
        </g>
        <polygon points="31,55 41,59.5 31,61" fill="${L.tendon}" stroke="${L.cartilage}" stroke-width="0.45"/>
        <polygon points="69,54 58,59.5 69,61" fill="${L.tendon}" stroke="${L.cartilage}" stroke-width="0.45"/>
        <path d="M51,38 C60,39 64,47 64,61" fill="none" stroke="${L.tendon}" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M51,38 C60,39 64,47 64,61" fill="none" stroke="${L.tendonStroke}" stroke-width="0.55" stroke-linecap="round"/>
        <path d="M56,36 L44,58" fill="none" stroke="${L.tendon}" stroke-width="2.9" stroke-linecap="round"/>
        <path d="M56,36 L44,58" fill="none" stroke="${L.lineA}" stroke-width="0.7" stroke-dasharray="2 1.2"/>
        <line x1="60" y1="30" x2="45" y2="47" stroke="${L.lineB}" stroke-width="0.8" stroke-dasharray="2.2 1.5"/>
        ${idaEyes(52, 20, 2.6, 1.1) + idaEyes(50, 80, 2.6, 1.1)}`;
    }

    // =========================================================================
    // 16. ANKLE AP / MORTISE (Tibia, Fibula, Talar Dome, Uniform Clear Space!)
    // =========================================================================
    if (id === 'limb.an.ap') {
      return `
        <path d="M22,4 L74,4 L76,66 C76,84 68,94 50,94 C32,94 22,84 22,66 Z" ${sStyle}/>
        <g${glow}>
          <path d="M26,4 L36,4 L36,54 C36,64 34,74 28,74 C24,73 24,62 26,52 Z" fill="${L.bone}" ${bStroke}/>
          <rect x="29" y="6" width="4" height="52" rx="1.8" fill="${L.boneMed}" opacity="0.5"/>
          <path d="M40,4 L66,4 L66,48 C70,56 70,66 64,67 C61,67 60,61 59,57 L40,57 C38,53 38,44 40,36 Z" fill="${L.bone}" ${bStroke}/>
          <rect x="46" y="6" width="14" height="44" rx="4" fill="${L.boneMed}" opacity="0.5"/>
          <path d="M38,61 C40,58 58,58 60,61 L61,76 C56,79 44,79 38,76 Z" fill="${L.bone}" ${bStroke}/>
          <path d="M36,79 L64,79 C66,87 60,92 50,92 C40,92 34,87 36,79 Z" fill="${L.boneMed}" fill-opacity="0.72" ${bStroke}/>
        </g>
        <path d="M36.5,70 L36.5,59.5 Q49,58 61.5,59.5 L61.5,67" fill="none" stroke="${L.cartilage}" stroke-width="1.35" stroke-linecap="round"/>
        <path d="M38,44 L38,54" stroke="${L.lineB}" stroke-width="0.85" stroke-dasharray="1.8 1.2"/>
        ${idaEyes(53, 24, 2.8, 1.15) + idaEyes(49.5, 70, 2.5, 1.05)}`;
    }

    // =========================================================================
    // 17. ANKLE LATERAL (Matching Reference Images + Kager's Fat Pad + Achilles!)
    // =========================================================================
    if (id === 'limb.an.lat') {
      return `
        <path d="M30,4 L74,4 C78,24 88,42 89,64 C89,80 78,89 60,88 L12,84 C4,82 3,74 10,68 L28,50 L30,4 Z" ${sStyle}/>
        <path d="M77,6 L84,6 C86,28 87,48 83,68 L76,66 C80,48 79,28 77,6 Z" fill="${L.tendon}" opacity="0.82" stroke="${L.tendonStroke}" stroke-width="0.4"/>
        <polygon points="62,24 77,26 75,62 60,56" fill="${L.fat}" opacity="0.72" stroke="${L.lineB}" stroke-width="0.45"/>
        <g${glow}>
          <path d="M51,4 L60,4 L59,46 C58,50 52,50 51,45 Z" fill="${L.boneMed}" fill-opacity="0.82" ${bStroke}/>
          <path d="M35,4 L51,4 L51,38 C53,42 51,44 46,43 C42,42 38,43 35,42 C34,38 35,34 35,4 Z" fill="${L.bone}" ${bStroke}/>
          <rect x="39" y="6" width="8" height="30" rx="2.8" fill="${L.boneMed}" opacity="0.5"/>
          <path d="M36,46 C42,42 54,43 57,49 C57,55 48,58 38,57 C34,56 32,51 36,46 Z" fill="${L.bone}" ${bStroke}/>
          <path d="M44,61 C49,59 54,60 58,56 L72,58 C78,61 81,70 77,77 C72,82 56,82 44,76 C41,72 41,65 44,61 Z" fill="${L.bone}" ${bStroke}/>
          <ellipse cx="64" cy="70" rx="10" ry="6" fill="${L.boneMed}" opacity="0.38"/>
          <rect x="26" y="49" width="7.5" height="12" rx="3" fill="${L.bone}" ${bStroke}/>
          <rect x="17" y="51" width="7.5" height="10" rx="2.8" fill="${L.bone}" ${bStroke}/>
          <rect x="29" y="62" width="11" height="10" rx="3" fill="${L.bone}" ${bStroke}/>
          <path d="M8,64 L25,58 L27,66 L10,72 Z" fill="${L.bone}" ${bStroke}/>
          <path d="M12,73 L32,71 C35,71 35,76 31,77 L12,78 Z" fill="${L.bone}" ${bStroke}/>
        </g>
        ${idaEyes(43, 13, 2.2, 0.95) + idaEyes(68, 69, 2.6, 1.1)}`;
    }

    // =========================================================================
    // 18. FOOT AP (5 Toes + Metatarsals + Lisfranc & Chopart Alignment!)
    // =========================================================================
    if (id === 'limb.ft.ap') {
      const drawToe = (tx, topY, mtpY, baseY, w) => `
        <rect x="${tx - w * 0.44}" y="${topY}" width="${w * 0.88}" height="${mtpY - topY - 1.5}" rx="${w * 0.4}" fill="${L.bone}" ${bStroke}/>
        <rect x="${tx - w * 0.46}" y="${mtpY + 1.5}" width="${w * 0.92}" height="${baseY - mtpY - 2}" rx="${w * 0.4}" fill="${L.bone}" ${bStroke}/>`;
      return `
        <path d="M26,24 C27,12 36,6 50,4 C64,4 72,10 72,26 L70,74 C70,88 60,96 48,96 C36,96 28,86 28,72 Z" ${sStyle}/>
        <g${glow}>
          <rect x="58" y="4.5" width="7.5" height="6" rx="2.8" fill="${L.bone}" ${bStroke}/>
          <rect x="58" y="12" width="7.5" height="9" rx="2.8" fill="${L.bone}" ${bStroke}/>
          <rect x="57.5" y="23.5" width="8.5" height="23" rx="3.4" fill="${L.bone}" ${bStroke}/>
          <rect x="60" y="27" width="3.6" height="16" rx="1.5" fill="${L.boneMed}" opacity="0.48"/>
          ${drawToe(51.5, 6, 22, 47.5, 4.8)}
          ${drawToe(44.5, 9, 24, 49, 4.4)}
          ${drawToe(38, 13, 27, 51, 4.2)}
          ${drawToe(32, 18, 30, 54, 4.0)}
          <rect x="56.5" y="49" width="8.5" height="13" rx="3" fill="${L.bone}" ${bStroke}/>
          <rect x="48.5" y="50" width="7" height="11" rx="2.6" fill="${L.bone}" ${bStroke}/>
          <rect x="41" y="51" width="6.5" height="11" rx="2.6" fill="${L.bone}" ${bStroke}/>
          <rect x="30" y="56" width="11.5" height="15" rx="3.4" fill="${L.bone}" ${bStroke}/>
          <path d="M43,64 C48,62 60,62 65,65 C65,70 59,72 52,72 C46,72 43,69 43,64 Z" fill="${L.bone}" ${bStroke}/>
          <ellipse cx="54" cy="81" rx="10" ry="8" fill="${L.bone}" ${bStroke}/>
          <ellipse cx="45" cy="89" rx="11" ry="6.5" fill="${L.boneMed}" fill-opacity="0.82" ${bStroke}/>
        </g>
        <path d="M30,54 Q48,47 65,48" fill="none" stroke="${L.lineA}" stroke-width="0.9" stroke-dasharray="2.4 1.4"/>
        <path d="M30,71 Q46,62 64,63" fill="none" stroke="${L.lineB}" stroke-width="0.85" stroke-dasharray="2.4 1.4"/>
        ${idaEyes(61.5, 35, 1.8, 0.82) + idaEyes(54, 78, 2.3, 1.0)}`;
    }

    // =========================================================================
    // 19. FOOT LATERAL (Talonavicular / Subtalar / Calcaneocuboid + Böhler Angle 20–40°!)
    // =========================================================================
    if (id === 'limb.ft.lat') {
      return `
        <path d="M36,12 L68,12 C74,34 86,52 84,72 C82,84 68,87 48,84 L8,78 C3,76 4,68 12,62 L32,42 Z" ${sStyle}/>
        <g${glow}>
          <path d="M42,12 L58,12 L58,36 C54,39 46,39 42,36 Z" fill="${L.bone}" ${bStroke}/>
          <path d="M38,44 C44,38 56,39 60,46 C59,53 49,56 38,54 C35,51 35,47 38,44 Z" fill="${L.bone}" ${bStroke}/>
          <path d="M45,58 C51,55 57,54 62,56 L77,60 C82,64 82,74 76,78 C66,81 52,79 44,72 C42,67 42,61 45,58 Z" fill="${L.bone}" ${bStroke}/>
          <ellipse cx="64" cy="69" rx="10" ry="5.5" fill="${L.boneMed}" opacity="0.4"/>
          <rect x="30" y="45" width="7.5" height="12" rx="2.8" fill="${L.bone}" ${bStroke}/>
          <rect x="33" y="59" width="11" height="10" rx="3" fill="${L.bone}" ${bStroke}/>
          <rect x="22" y="49" width="7.5" height="10" rx="2.6" fill="${L.bone}" ${bStroke}/>
          <path d="M7,65 L23,58 L25,65 L9,71 Z M11,72 L32,68 L33,74 L12,77 Z" fill="${L.bone}" ${bStroke}/>
        </g>
        <path d="M38,44 L38,54 M46,56 Q54,54 60,55 M44,60 L44,70" fill="none" stroke="${L.cartilage}" stroke-width="1.2" stroke-linecap="round"/>
        <line x1="44" y1="58" x2="62" y2="53" stroke="${L.lineB}" stroke-width="1.05" stroke-dasharray="2.4 1.3"/>
        <line x1="58" y1="54" x2="82" y2="62" stroke="${L.lineB}" stroke-width="1.05" stroke-dasharray="2.4 1.3"/>
        <path d="M68,51.5 Q71,54 70,57.5" fill="none" stroke="${L.lineA}" stroke-width="0.95"/>
        ${idaEyes(50, 46, 2.2, 0.95) + idaEyes(66, 69, 2.6, 1.1)}`;
    }

    // =========================================================================
    // 20. UPPER LIMB DSA (Axillary -> Brachial -> Radial/Ulnar -> Palmar Arches!)
    // =========================================================================
    if (id === 'limb.dsa.ul') {
      const bg = isTen ? '' : '<rect x="0" y="0" width="100" height="100" fill="#cbd5e1"/>';
      return `${bg}
        <g fill="${isTen ? '#7dd3fc' : '#94a3b8'}" opacity="0.14" stroke="${isTen ? '#7dd3fc' : '#64748b'}" stroke-width="0.45" stroke-dasharray="2 2">
          <rect x="44" y="14" width="12" height="34" rx="5"/>
          <rect x="38" y="52" width="7" height="26" rx="3"/>
          <rect x="55" y="52" width="7" height="26" rx="3"/>
          <ellipse cx="50" cy="86" rx="14" ry="10"/>
        </g>
        <g${glow} fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M52,3 C51,12 50,24 50,49" stroke="${L.ves1}" stroke-width="3.2"/>
          <path d="M51,10 C56,8 61,8 65,6" stroke="${L.ves2}" stroke-width="1.6"/>
          <path d="M50,16 C56,17 61,19 65,22" stroke="${L.ves2}" stroke-width="1.5"/>
          <path d="M50,22 C55,24 59,27 63,31" stroke="${L.ves2}" stroke-width="1.5"/>
          <path d="M50,18 C44,17 39,19 36,22 M50,21 C44,22 39,23 36,25" stroke="${L.ves2}" stroke-width="1.45"/>
          <path d="M50,28 C45,32 43,37 42,45" stroke="${L.ves2}" stroke-width="1.8"/>
          <path d="M50,49 C44,54 40,62 40,81" stroke="${L.ves1}" stroke-width="2.3"/>
          <path d="M50,49 C56,54 60,62 60,83" stroke="${L.ves1}" stroke-width="2.4"/>
          <path d="M55,54 C52,57 51,62 51,73" stroke="${L.ves2}" stroke-width="1.45"/>
          <path d="M40,81 Q49,83 59,81" stroke="${L.ves2}" stroke-width="1.7"/>
          <path d="M41,84 Q50,89 60,83" stroke="${L.ves1}" stroke-width="2.1"/>
          <path d="M41,85 L37,96 M46,87 L44,97 M50,88 L50,97 M55,87 L56,97 M59,85 L63,96" stroke="${L.ves2}" stroke-width="1.2"/>
        </g>
        ${idaEyes(50, 76, 2.4, 1.0)}`;
    }

    // =========================================================================
    // 21. LOWER LIMB DSA (CFA -> PFA/Circumflex -> SFA -> Popliteal -> Trifurcation!)
    // =========================================================================
    const bg = isTen ? '' : '<rect x="0" y="0" width="100" height="100" fill="#cbd5e1"/>';
    return `${bg}
      <g fill="${isTen ? '#7dd3fc' : '#94a3b8'}" opacity="0.14" stroke="${isTen ? '#7dd3fc' : '#64748b'}" stroke-width="0.45" stroke-dasharray="2 2">
        <rect x="44" y="10" width="16" height="44" rx="6"/>
        <ellipse cx="52" cy="57" rx="10" ry="7"/>
        <rect x="45" y="65" width="13" height="31" rx="4"/>
        <rect x="37" y="68" width="5" height="28" rx="2"/>
      </g>
      <g${glow} fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M50,3 L50,18 C51,28 52,38 52,69" stroke="${L.ves1}" stroke-width="3.4"/>
        <path d="M50,16 C45,19 42,24 41,38" stroke="${L.ves2}" stroke-width="2.1"/>
        <path d="M45,19 C41,18 37,17 33,19" stroke="${L.ves2}" stroke-width="1.5"/>
        <path d="M50,17 C55,17 59,18 63,21" stroke="${L.ves2}" stroke-width="1.55"/>
        <path d="M52,58 C45,57 42,60 41,63 M52,58 C59,57 62,60 63,63" stroke="${L.ves2}" stroke-width="1.15" opacity="0.75"/>
        <path d="M52,69 C46,72 44,78 44,96" stroke="${L.ves1}" stroke-width="2.1"/>
        <path d="M52,69 C57,73 59,79 60,96" stroke="${L.ves1}" stroke-width="2.2"/>
        <path d="M54,74 C55,79 55,86 54,96" stroke="${L.ves2}" stroke-width="1.75"/>
      </g>
      ${idaEyes(52, 56, 2.3, 0.95)}`;
  }

  /* ============================================================================
   * 8 HERO SYSTEM ILLUSTRATIONS (Home 4x2 Gallery)
   * ============================================================================ */
  function renderSystemHero(sysId, pfx) {
    const id = pfx || ('rh_' + sysId + '_');
    const colors = {
      neuro: '#38bdf8', spine: '#a78bfa', hn: '#fcd34d', chest: '#5eead4',
      cvs: '#fb7185', gi: '#fb923c', uro: '#34d399', limb: '#f472b6'
    };
    const accent = colors[sysId] || '#5eead4';
    const P = xrayPal(true);
    let art = '';

    if (sysId === 'neuro') {
      art = `
        <g filter="url(#${id}Glow)">
          <path d="M214,220 C236,214 268,220 274,242 C278,262 258,274 234,270 C218,267 212,254 214,220 Z" fill="#99f6e4" fill-opacity="0.36" stroke="#5eead4" stroke-width="2.2"/>
          <path d="M224,232 Q248,232 266,238 M222,245 Q248,245 268,251 M226,257 Q246,257 260,262" fill="none" stroke="#5eead4" stroke-width="1.3" opacity="0.72"/>
          <path d="M116,172 C110,132 136,96 178,88 C218,80 266,94 286,126 C302,154 298,194 274,216 C256,234 228,232 208,224 C190,234 156,236 136,218 C120,204 118,188 116,172 Z" fill="url(#${id}WhiteMint)" stroke="#ffffff" stroke-width="2.6"/>
          <path d="M196,90 Q188,130 182,162 M138,184 Q188,180 236,164" fill="none" stroke="#2dd4bf" stroke-width="1.8" stroke-dasharray="4 3" opacity="0.7"/>
          <circle cx="144" cy="158" r="4" fill="#0f172a"/><circle cx="164" cy="158" r="4" fill="#0f172a"/>
          <path d="M188,220 L218,220 L222,244 C230,254 230,276 218,286 L212,374 Q202,386 192,374 L188,286 C178,276 178,254 188,244 Z" fill="url(#${id}MintDeep)" stroke="#ffffff" stroke-width="2.1"/>
          <path d="M198,214 Q170,174 150,140 M198,214 Q224,170 250,148 M202,226 L202,366" fill="none" stroke="#fb7185" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="198" cy="214" r="5" fill="#fde047"/>
        </g>`;
    } else if (sysId === 'spine') {
      const segs = [
        { y: 102, x: 174, w: 38, h: 18, c: '#fbcfe8', sp: 232 },
        { y: 126, x: 170, w: 40, h: 18, c: '#fbcfe8', sp: 230 },
        { y: 150, x: 169, w: 42, h: 19, c: '#fbcfe8', sp: 234 },
        { y: 176, x: 172, w: 46, h: 20, c: '#fef08a', sp: 244 },
        { y: 203, x: 178, w: 48, h: 21, c: '#fef08a', sp: 252 },
        { y: 231, x: 180, w: 50, h: 22, c: '#fef08a', sp: 256 },
        { y: 260, x: 176, w: 52, h: 23, c: '#bae6fd', sp: 254 },
        { y: 290, x: 172, w: 54, h: 24, c: '#bae6fd', sp: 252 },
        { y: 321, x: 176, w: 56, h: 24, c: '#bae6fd', sp: 256 }
      ];
      art = `
        <g filter="url(#${id}Glow)">
          <!-- Luminous Spinal Canal + Golden Cord & Cauda Equina -->
          <path d="M214,96 C208,136 226,188 228,236 C230,278 220,318 224,368" fill="none" stroke="#38bdf8" stroke-width="24" stroke-linecap="round" opacity="0.34"/>
          <path d="M214,96 C208,136 226,188 228,236 C230,274 222,300 220,322" fill="none" stroke="#fde047" stroke-width="9" stroke-linecap="round"/>
          <path d="M218,322 L214,368 M222,322 L222,370 M225,322 L230,366" fill="none" stroke="#fde047" stroke-width="2.4" stroke-linecap="round" opacity="0.88"/>
          <!-- Soft Curved Sacrum -->
          <path d="M184,352 L226,352 C238,360 242,376 232,388 L200,388 C192,378 184,366 184,352 Z" fill="url(#${id}Violet)" stroke="#ffffff" stroke-width="2"/>
          <!-- Plump Pastel Vertebral Stack -->
          ${segs.map((s, i) => `
            ${i > 0 ? `<rect x="${s.x + 4}" y="${s.y - 6}" width="${s.w - 8}" height="5.5" rx="2.7" fill="#e9d5ff" opacity="0.9"/>` : ''}
            <path d="M${s.x + s.w + 2},${s.y + 4} L${s.sp},${s.y + 11} C${s.sp + 5},${s.y + 14} ${s.sp + 1},${s.y + 20} ${s.sp - 6},${s.y + 18} L${s.x + s.w},${s.y + 15} Z" fill="${s.c}" opacity="0.72" stroke="#ffffff" stroke-width="1.3"/>
            <rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" rx="7.5" fill="${s.c}" stroke="#ffffff" stroke-width="1.8"/>
          `).join('')}
          <!-- Pure Ida 2-dot eyes on Mid Vertebra -->
          <circle cx="195" cy="242" r="3.6" fill="#0f172a"/><circle cx="211" cy="242" r="3.6" fill="#0f172a"/>
        </g>`;
    } else if (sysId === 'hn') {
      // Anti-Scary Cute Kawaii-Ida Head + Neck Silhouette with Glowing Sinuses + Pastel Butterfly Thyroid + Pure Ida Eyes!
      art = `
        <g filter="url(#${id}Glow)">
          <!-- Soft Rounded Shoulders & Neck Silhouette -->
          <path d="M126,382 C132,344 156,332 172,324 L172,262 L228,262 L228,324 C244,332 268,344 274,382 Q200,396 126,382 Z"
                fill="url(#${id}WhiteMint)" opacity="0.9" stroke="#ffffff" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Translucent Trachea Airway Column with Gentle Rings -->
          <rect x="187" y="266" width="26" height="114" rx="13" fill="#0f2947" opacity="0.72" stroke="#5eead4" stroke-width="1.6"/>
          <path d="M190,290 H210 M190,308 H210 M190,348 H210 M190,364 H210" stroke="#7dd3fc" stroke-width="1.4" opacity="0.55" stroke-linecap="round"/>
          <!-- Flanking Delicate Carotid / IJV Lines -->
          <path d="M164,274 L160,374 M236,274 L240,374" stroke="#fb7185" stroke-width="3.2" stroke-linecap="round" opacity="0.7"/>
          <path d="M154,280 L149,372 M246,280 L251,372" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round" opacity="0.62"/>
          <!-- Cute Pastel Rose-Pink Butterfly Thyroid Gland -->
          <path d="M188,314 L212,314 C224,302 246,308 246,328 C246,348 228,358 214,348 C208,344 208,334 208,328 L192,328 C192,334 192,344 186,348 C172,358 154,348 154,328 C154,308 176,302 188,314 Z"
                fill="url(#${id}Rose)" stroke="#ffffff" stroke-width="2.2" stroke-linejoin="round"/>

          <!-- Plump Soft Kawaii-Ida Rounded Head Silhouette (NO Scary Hollow Eye Sockets, NO Creepy Teeth!) -->
          <path d="M124,186 C122,126 152,92 200,92 C248,92 278,126 276,186 C276,222 256,258 232,272 C220,280 212,284 200,284 C188,284 180,280 168,272 C144,258 124,222 124,186 Z"
                fill="url(#${id}WhiteMint)" stroke="#ffffff" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- Cute Little Rounded Ears -->
          <path d="M124,174 C110,176 110,206 125,208" fill="url(#${id}WhiteMint)" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M276,174 C290,176 290,206 275,208" fill="url(#${id}WhiteMint)" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>

          <!-- Glowing Pastel Frontal Sinus Clouds -->
          <path d="M200,152 C188,156 168,152 166,140 C164,128 180,122 192,132 C197,136 203,136 208,132 C220,122 236,128 234,140 C232,152 212,156 200,152 Z"
                fill="#7dd3fc" fill-opacity="0.58" stroke="#38bdf8" stroke-width="1.6"/>
          <!-- Glowing Mint Ethmoid Sinus Cells Between Eyes -->
          <rect x="190" y="166" width="20" height="24" rx="9" fill="#5eead4" fill-opacity="0.52" stroke="#2dd4bf" stroke-width="1.4"/>
          <line x1="200" y1="168" x2="200" y2="218" stroke="#99f6e4" stroke-width="1.6" stroke-linecap="round" opacity="0.75"/>
          <!-- Glowing Ice-Blue Maxillary Sinus Cushions in Cheeks -->
          <path d="M150,208 C162,202 182,206 184,220 C184,236 172,244 158,238 C146,232 144,216 150,208 Z"
                fill="#93c5fd" fill-opacity="0.54" stroke="#38bdf8" stroke-width="1.5"/>
          <path d="M250,208 C238,202 218,206 216,220 C216,236 228,244 242,238 C254,232 256,216 250,208 Z"
                fill="#93c5fd" fill-opacity="0.54" stroke="#38bdf8" stroke-width="1.5"/>

          <!-- Pure Ida 2-Dot Dark Eyes (NO mouth, NO highlight, NO blush!) -->
          <circle cx="174" cy="180" r="4.6" fill="#0f172a"/>
          <circle cx="226" cy="180" r="4.6" fill="#0f172a"/>
        </g>`;
    } else if (sysId === 'chest') {
      // Soft Kawaii-Ida Clean Pastel Ribcage + Glowing Mint Lungs + Smooth S-Clavicles (Inspired by User's Chest Ref!)
      const rYs = [174, 206, 238, 270, 302];
      art = `
        <g filter="url(#${id}Glow)">
          <!-- Soft Translucent Glowing Mint-Sky Lungs Behind Ribcage -->
          <path d="M188,154 C144,154 114,196 112,268 C111,304 126,334 156,334 C176,334 188,318 188,298 Z"
                fill="url(#${id}MintDeep)" fill-opacity="0.52" stroke="#5eead4" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M212,154 C256,154 286,196 288,268 C289,304 274,334 244,334 C224,334 212,318 212,298 Z"
                fill="url(#${id}MintDeep)" fill-opacity="0.52" stroke="#5eead4" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Delicate Glowing Trachea + Bronchial Tree -->
          <path d="M200,104 L200,190 M200,186 L160,214 M174,204 L152,242 M200,186 L240,214 M226,204 L248,242"
                fill="none" stroke="#fde047" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.88"/>
          <!-- Subtle Pastel Heart Shadow Nestled Left of Center -->
          <path d="M206,236 C192,226 184,244 196,266 C208,284 228,290 236,278 C246,264 236,236 218,234 Z"
                fill="url(#${id}Rose)" opacity="0.72"/>

          <!-- Graceful Rounded Pastel-White Ribcage Arcs (Clean Flat-Vector Ref Style!) -->
          <g fill="none" stroke="url(#${id}WhiteMint)" stroke-linecap="round">
            ${rYs.map((y, idx) => `
              <path d="M186,${y} C144,${y - 8} 112,${y + 8} ${116 + idx * 5},${y + 32} Q150,${y + 42} 186,${y + 24}" stroke-width="${11 - idx * 0.4}" opacity="0.9"/>
              <path d="M214,${y} C256,${y - 8} 288,${y + 8} ${284 - idx * 5},${y + 32} Q250,${y + 42} 214,${y + 24}" stroke-width="${11 - idx * 0.4}" opacity="0.9"/>
            `).join('')}
          </g>

          <!-- Graceful S-Curved Clavicles -->
          <path d="M104,158 C132,138 164,142 188,158" fill="none" stroke="#ffffff" stroke-width="11" stroke-linecap="round"/>
          <path d="M296,158 C268,138 236,142 212,158" fill="none" stroke="#ffffff" stroke-width="11" stroke-linecap="round"/>

          <!-- Plump Cute Rounded Sternum (Manubrium + Body + Xiphoid) -->
          <path d="M184,156 C184,144 216,144 216,156 L212,286 C211,302 206,312 200,316 C194,312 189,302 188,286 Z"
                fill="url(#${id}WhiteMint)" stroke="#ffffff" stroke-width="2.4" stroke-linejoin="round"/>
          <!-- Pure Ida 2-Dot Dark Eyes Right on the Cute Manubrium! -->
          <circle cx="192" cy="172" r="3.8" fill="#0f172a"/>
          <circle cx="208" cy="172" r="3.8" fill="#0f172a"/>
        </g>`;
    } else if (sysId === 'cvs') {
      art = `
        <g filter="url(#${id}Glow)">
          <path d="M158,108 L158,192 M158,288 L158,364" stroke="url(#${id}Sky)" stroke-width="18" stroke-linecap="round"/>
          <path d="M196,176 C196,112 248,106 248,168 L248,362" fill="none" stroke="#fb7185" stroke-width="20" stroke-linecap="round"/>
          <path d="M206,120 L198,86 M224,114 L224,82 M240,122 L252,88" stroke="#fda4af" stroke-width="7.5" stroke-linecap="round"/>
          <path d="M208,196 C208,156 236,148 274,154 M218,162 L144,162" fill="none" stroke="#5eead4" stroke-width="14" stroke-linecap="round"/>
          <path d="M198,354 C124,306 112,238 140,192 C164,154 202,174 204,196 C214,172 252,158 274,196 C300,242 276,314 198,354 Z" fill="url(#${id}Rose)" stroke="#ffffff" stroke-width="2.8"/>
          <path d="M206,214 C204,252 214,296 202,340 M206,226 C236,232 258,252 268,274 M192,224 C162,234 150,264 166,296" fill="none" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="178" cy="242" r="4.2" fill="#0f172a"/><circle cx="222" cy="242" r="4.2" fill="#0f172a"/>
        </g>`;
    } else if (sysId === 'gi') {
      art = `
        <g filter="url(#${id}Glow)">
          <path d="M112,138 C116,104 188,100 226,120 C216,144 186,178 148,190 C122,198 108,176 112,138 Z" fill="url(#${id}Rose)" stroke="#ffffff" stroke-width="2.4"/>
          <ellipse cx="152" cy="186" rx="10" ry="15" transform="rotate(-18 152 186)" fill="url(#${id}Emerald)" stroke="#ffffff" stroke-width="1.8"/>
          <path d="M214,104 L214,132 C244,124 282,148 278,188 C274,220 232,228 206,214 C194,208 192,192 204,186 C224,188 238,172 228,150 Z" fill="url(#${id}Sky)" stroke="#ffffff" stroke-width="2.4"/>
          <path d="M182,214 Q228,200 270,198 Q266,218 228,224 Q196,232 182,214 Z" fill="url(#${id}Amber)" stroke="#ffffff" stroke-width="1.8"/>
          <path d="M124,352 L124,244 Q124,224 148,228 L254,234 Q278,236 278,262 L278,342 Q278,366 244,366 L202,366 L202,386" fill="none" stroke="url(#${id}WhiteMint)" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M156,262 Q200,252 244,264 Q200,282 156,290 Q200,304 244,316 Q200,334 156,338" fill="none" stroke="#fda4af" stroke-width="10" stroke-linecap="round" opacity="0.88"/>
          <circle cx="242" cy="172" r="3.6" fill="#0f172a"/><circle cx="258" cy="172" r="3.6" fill="#0f172a"/>
        </g>`;
    } else if (sysId === 'uro') {
      art = `
        <g filter="url(#${id}Glow)">
          <rect x="184" y="102" width="12" height="190" rx="6" fill="url(#${id}Sky)" opacity="0.88"/>
          <rect x="204" y="102" width="12" height="190" rx="6" fill="url(#${id}Rose)" opacity="0.88"/>
          <path d="M148,186 H252" stroke="#fb7185" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M148,196 H252" stroke="#38bdf8" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M138,144 C104,144 96,214 128,236 C148,248 164,228 152,208 C144,196 144,186 152,174 C162,158 154,144 138,144 Z" fill="url(#${id}Emerald)" stroke="#ffffff" stroke-width="2.5"/>
          <path d="M262,132 C296,132 304,202 272,224 C252,236 236,216 248,196 C256,184 256,174 248,162 C238,146 246,132 262,132 Z" fill="url(#${id}Emerald)" stroke="#ffffff" stroke-width="2.5"/>
          <path d="M152,194 C164,228 168,284 184,332 M248,182 C236,220 232,284 216,332" fill="none" stroke="#fde047" stroke-width="4.2" stroke-linecap="round"/>
          <path d="M164,336 C164,306 236,306 236,336 C236,368 214,380 200,382 C186,380 164,368 164,336 Z" fill="url(#${id}Sky)" stroke="#ffffff" stroke-width="2.5"/>
          <circle cx="188" cy="342" r="3.6" fill="#0f172a"/><circle cx="212" cy="342" r="3.6" fill="#0f172a"/>
        </g>`;
    } else {
      art = `<g transform="translate(76,92) scale(2.48,2.82)" filter="url(#${id}Glow)">${drawPelvisAP(P)}</g>`;
    }

    return `<svg class="rd-hero-svg" viewBox="0 0 400 465" aria-hidden="true">
      ${tenDefs(id)}
      ${tenBackdrop(id, accent, 14)}
      <g class="rd-float">${art}</g>
    </svg>`;
  }

  /* ============================================================================
   * FILM VIEWER ANATOMY RENDERER (Balanced TEN Stage Framing + Detailed Anatomy)
   * ============================================================================ */
  function renderViewAnatomy(v, styleMode) {
    const isTen = styleMode !== 'gray';
    const W = v.w || 100;
    const H = v.h || 100;
    const cx = W / 2, cy = H / 2;
    const id = v.id;
    const mod = v.mod;
    const P = xrayPal(isTen);

    // True TEN / Ida Monument Valley floating stage (glowing aura + diamond window + 4-point twinkle stars + luminous gradients!)
    const stageBg = isTen
      ? `<defs>
           <filter id="rdVGlow" x="-35%" y="-35%" width="170%" height="170%">
             <feGaussianBlur stdDeviation="1.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
           </filter>
           <filter id="rdVAura" x="-50%" y="-50%" width="200%" height="200%">
             <feGaussianBlur stdDeviation="5.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
           </filter>
           <linearGradient id="rdPastelL" x1="0" y1="0" x2="1" y2="1">
             <stop offset="0%" stop-color="#ffffff"/><stop offset="55%" stop-color="#e0f2fe"/><stop offset="100%" stop-color="#bae6fd"/>
           </linearGradient>
           <linearGradient id="rdPastelR" x1="0" y1="0" x2="1" y2="1">
             <stop offset="0%" stop-color="#f0fdfa"/><stop offset="55%" stop-color="#ccfbf1"/><stop offset="100%" stop-color="#99f6e4"/>
           </linearGradient>
           <linearGradient id="rdWmGrad" x1="0" y1="0" x2="0.4" y2="1">
             <stop offset="0%" stop-color="#bae6fd"/><stop offset="100%" stop-color="#99f6e4"/>
           </linearGradient>
           <linearGradient id="rdRoseGrad" x1="0" y1="0" x2="0.5" y2="1">
             <stop offset="0%" stop-color="#ffe4e6"/><stop offset="100%" stop-color="#fda4af"/>
           </linearGradient>
         </defs>
         <ellipse cx="${cx}" cy="${cy}" rx="${W * 0.34}" ry="${H * 0.38}" fill="#5eead4" opacity="0.14" filter="url(#rdVAura)"/>
         <polygon points="${cx},4 10,${cy} ${cx},${H - 4} ${W - 10},${cy}" fill="#0f293a" opacity="0.42" stroke="#5eead4" stroke-opacity="0.32" stroke-width="0.45"/>
         <g aria-hidden="true">
           <path class="rd-star" d="M12,16 l0.7,1.8 1.8,0.7 -1.8,0.7 -0.7,1.8 -0.7,-1.8 -1.8,-0.7 1.8,-0.7 Z" fill="#fde047"/>
           <path class="rd-star" d="M${W - 12},19 l0.6,1.6 1.6,0.6 -1.6,0.6 -0.6,1.6 -0.6,-1.6 -1.6,-0.6 1.6,-0.6 Z" fill="#5eead4" style="animation-delay:1.1s"/>
           <path class="rd-star" d="M10,${H - 16} l0.5,1.4 1.4,0.5 -1.4,0.5 -0.5,1.4 -0.5,-1.4 -1.4,-0.5 1.4,-0.5 Z" fill="#f472b6" style="animation-delay:1.9s"/>
           <path class="rd-star" d="M${W - 11},${H - 14} l0.5,1.4 1.4,0.5 -1.4,0.5 -0.5,1.4 -0.5,-1.4 -1.4,-0.5 1.4,-0.5 Z" fill="#a78bfa" style="animation-delay:0.8s"/>
         </g>`
      : `<defs>
           <radialGradient id="rdGrayBg" cx="50%" cy="46%" r="68%">
             <stop offset="0%" stop-color="${mod === 'Angio' ? '#dde3eb' : '#121722'}"/>
             <stop offset="70%" stop-color="${mod === 'Angio' ? '#c8d0dc' : '#080b12'}"/>
             <stop offset="100%" stop-color="${mod === 'Angio' ? '#aeb8c6' : '#030508'}"/>
           </radialGradient>
           <linearGradient id="rdGrayBone" x1="0" y1="0" x2="1" y2="1">
             <stop offset="0%" stop-color="#f8fafc"/><stop offset="52%" stop-color="#d5dde8"/><stop offset="100%" stop-color="#94a3b8"/>
           </linearGradient>
           <linearGradient id="rdGrayBoneAlt" x1="0" y1="0" x2="1" y2="1">
             <stop offset="0%" stop-color="#e2e8f0"/><stop offset="55%" stop-color="#a8b4c4"/><stop offset="100%" stop-color="#6b7788"/>
           </linearGradient>
           <radialGradient id="rdGraySoft" cx="48%" cy="45%" r="62%">
             <stop offset="0%" stop-color="#333e50"/><stop offset="65%" stop-color="#1e2532"/><stop offset="100%" stop-color="#10151e"/>
           </radialGradient>
           <radialGradient id="rdGrayOrgan" cx="44%" cy="40%" r="64%">
             <stop offset="0%" stop-color="#a6b0bf"/><stop offset="58%" stop-color="#768192"/><stop offset="100%" stop-color="#4e5868"/>
           </radialGradient>
           <radialGradient id="rdGrayOrganDeep" cx="46%" cy="42%" r="64%">
             <stop offset="0%" stop-color="#737e8f"/><stop offset="60%" stop-color="#4f5969"/><stop offset="100%" stop-color="#313a48"/>
           </radialGradient>
           <linearGradient id="rdGrayUsSector" x1="0" y1="0" x2="0" y2="1">
             <stop offset="0%" stop-color="#2c3544"/><stop offset="48%" stop-color="#181e28"/><stop offset="100%" stop-color="#0a0d13"/>
           </linearGradient>
         </defs>
         <rect x="0" y="0" width="${W}" height="${H}" fill="url(#rdGrayBg)"/>`;

    // 0. HEAD & NECK (All 15 Ultra-Detailed Style A Soft Kawaii-Ida Head & Neck Views, incl. Thyroid US!)
    if (v.sys === 'hn') {
      return `${stageBg}${drawHNView(v, isTen)}`;
    }
    // 0b. CVS (All 17 Ultra-Detailed Style A Soft Kawaii-Ida CVS Views, incl. Angio, CMR & Echo PLAX!)
    if (v.sys === 'cvs') {
      return `${stageBg}${drawCVSView(v, isTen)}`;
    }
    // 0c. ABD & GI (All 22 Ultra-Detailed Style A Soft Kawaii-Ida Abd & GI Views, incl. US, Barium/ERCP, CT, MRI & Celiac Angio!)
    if (v.sys === 'gi') {
      return `${stageBg}${drawGIView(v, isTen)}`;
    }
    // 0d. URO & PELVIS (All 12 Ultra-Detailed Style A Soft Kawaii-Ida Uro & Pelvis Views, incl. KUB, IVU, RGU, US, CT & MRI T2!)
    if (v.sys === 'uro') {
      return `${stageBg}${drawUroView(v, isTen)}`;
    }
    // 0e. LIMBS & JOINTS (All 21 Ultra-Detailed Style A Soft Kawaii-Ida Limbs & Joints Views, incl. XR, MRI T2/PD FS & UL/LL DSA!)
    if (v.sys === 'limb') {
      return `${stageBg}${drawLimbView(v, isTen)}`;
    }

    // 1. ULTRASOUND
    if (mod === 'US') {
      return `${stageBg}
        <path d="M${cx - 10} 6 L${cx + 10} 6 L${W - 6} ${H - 10} Q${cx} ${H + 3} 6 ${H - 10} Z" fill="${P.soft}" stroke="${P.organ1}" stroke-width="0.7"/>
        ${id.includes('thyroid')
          ? `<path d="M${cx - 6} ${cy} C${cx - 24} ${cy - 12} ${cx - 26} ${cy + 14} ${cx - 6} ${cy + 8} L${cx + 6} ${cy + 8} C${cx + 26} ${cy + 14} ${cx + 24} ${cy - 12} ${cx + 6} ${cy} Z" fill="${P.organ2}" opacity="0.75" stroke="#fff" stroke-width="0.6"/>
             <circle cx="${cx}" cy="${cy + 15}" r="7" fill="${P.cavity}" stroke="${P.bone}" stroke-width="0.6"/>
             <circle cx="${cx - 24}" cy="${cy + 4}" r="4.5" fill="${P.vessel}"/><circle cx="${cx + 24}" cy="${cy + 4}" r="4.5" fill="${P.vessel}"/>`
          : id.includes('kidney')
          ? `<ellipse cx="${cx}" cy="${cy + 4}" rx="28" ry="16" fill="${P.organ1}" opacity="0.55" stroke="${P.bone}" stroke-width="0.7"/>
             <ellipse cx="${cx}" cy="${cy + 4}" rx="15" ry="7" fill="${P.bone}" opacity="0.75"/>`
          : `<ellipse cx="${cx}" cy="${cy + 4}" rx="${W * 0.28}" ry="${H * 0.21}" fill="${P.organ1}" opacity="0.45" stroke="${P.organ1}" stroke-width="0.6"/>
             <ellipse cx="${cx - 6}" cy="${cy + 2}" rx="${W * 0.11}" ry="${H * 0.09}" fill="${P.cavity}"/>`}`;
    }

    // 2. ANGIO / DSA / CIRCLE OF WILLIS / MRV
    if (mod === 'Angio' || id.includes('cow') || id.includes('mrv')) {
      if (v.sys === 'neuro') return `${stageBg}${drawNeuroAngio(v, isTen)}`;
      const angioBg = isTen ? '#0b1630' : '#c7cdd6';
      const vCol = isTen ? '#fb7185' : '#111827';
      return `<rect x="0" y="0" width="${W}" height="${H}" fill="${angioBg}"/>
        <path d="M${cx} 10 C${cx - 5} 30 ${cx - 16} 44 ${cx - 30} 72 M${cx} 26 C${cx + 12} 40 ${cx + 24} 52 ${cx + 32} 80 M${cx - 14} 44 L${cx - 2} 78 M${cx + 14} 48 L${cx + 6} 84" fill="none" stroke="${vCol}" stroke-width="2.3" stroke-linecap="round"/>`;
    }

    // 3. NEURO (Ultra-detailed per all 6 reference images!)
    if (v.sys === 'neuro') {
      return `${stageBg}${drawNeuroView(v, isTen)}`;
    }

    // 4. CHEST (All 11 Ultra-Detailed Style A Soft Kawaii-Ida Chest Views!)
    if (v.sys === 'chest') {
      return `${stageBg}${drawChestView(v, isTen)}`;
    }

    // 4b. CVS CXR PA / AP & LATERAL
    if (id.includes('.cxr.pa') || id.includes('.cxr.ap')) {
      return `${stageBg}${drawRibcagePA(P, v.sys === 'cvs', id.includes('.ap'))}`;
    }
    if (id.includes('.cxr.lat')) {
      return `${stageBg}
        <path d="M12,6 L84,10 L82,92 L12,92 Z" fill="${P.soft}" opacity="0.55"/>
        ${[14,22,30,38,46,54,62,70,78].map(y => `<rect x="15" y="${y}" width="10" height="6" rx="1.2" fill="${P.boneMid}" stroke="${P.cortex}" stroke-width="0.35"/>`).join('')}
        <rect x="75" y="16" width="4.5" height="52" rx="2" fill="${P.bone}" stroke="${P.cortex}" stroke-width="0.4"/>
        <path d="M27,14 L73,18 L73,78 Q50,74 27,84 Z" fill="${P.lung}" stroke="${P.organ1}" stroke-width="0.7"/>
        <ellipse cx="58" cy="58" rx="16" ry="18" fill="${P.organ2}" opacity="0.6" stroke="#fff" stroke-width="0.6"/>
        <line x1="36" y1="22" x2="68" y2="76" stroke="${P.organ1}" stroke-width="0.8" stroke-dasharray="2 2"/>`;
    }

    // 6. SPINE (All 17 Ultra-Detailed Style A Soft Kawaii-Ida Spine Views!)
    if (v.sys === 'spine') {
      return `${stageBg}${drawSpineView(v, isTen)}`;
    }

    // 8. LIMBS & JOINTS
    if (v.sys === 'limb') {
      if (id.includes('.sh.')) return `${stageBg}${drawShoulderAP(P)}`;
      if (id.includes('.el.')) return `${stageBg}${drawElbow(P, id.includes('lat'))}`;
      if (id.includes('.wr.') || id.includes('.hand.')) return `${stageBg}${drawHandPA(P)}`;
      if (id.includes('.pelvis.') || id.includes('.hip.')) return `${stageBg}${drawPelvisAP(P)}`;
      if (id.includes('.kn.')) return `${stageBg}${drawKnee(P, id.includes('lat') || id.includes('mri'))}`;
      if (id.includes('.an.') || id.includes('.ft.')) return `${stageBg}${drawFootAnkle(P, id.includes('lat'))}`;
      return `${stageBg}${drawPelvisAP(P)}`;
    }

    // 9. CVS CARDIAC MRI SAX
    if (id === 'cvs.mri.sax') {
      return `${stageBg}
        <ellipse cx="${cx}" cy="${cy}" rx="38" ry="34" fill="${P.soft}" stroke="${P.organ1}" stroke-width="0.6"/>
        <circle cx="${cx + 6}" cy="${cy + 2}" r="18" fill="${P.organ2}" opacity="0.7" stroke="#fff" stroke-width="0.8"/>
        <circle cx="${cx + 6}" cy="${cy + 2}" r="10.5" fill="${P.bone}"/>
        <path d="M${cx - 8} ${cy - 14} C${cx - 24} ${cy - 6} ${cx - 24} ${cy + 14} ${cx - 6} ${cy + 18} C${cx - 14} ${cy + 6} ${cx - 14} ${cy - 6} ${cx - 8} ${cy - 14} Z" fill="${P.organ1}" opacity="0.55" stroke="${P.cortex}" stroke-width="1"/>`;
    }

    // 10. CT AXIAL (Chest / CVS / GI / Uro)
    if (mod === 'CT' || mod === 'CTA') {
      const isLung = id.includes('lung') || id.includes('chest');
      return `${stageBg}
        <ellipse cx="${cx}" cy="${cy}" rx="${W * 0.44}" ry="${H * 0.4}" fill="${P.soft}" stroke="${P.boneMid}" stroke-width="1"/>
        <ellipse cx="${cx}" cy="${cy}" rx="${W * 0.39}" ry="${H * 0.34}" fill="${isLung ? P.lung : '#10223d'}" stroke="${P.organ1}" stroke-width="0.5"/>
        <rect x="${cx - 6}" y="${cy + H * 0.16}" width="12" height="10" rx="3" fill="${P.bone}"/>
        <circle cx="${cx + 5}" cy="${cy + H * 0.08}" r="4.8" fill="${P.vessel}" stroke="#fff" stroke-width="0.6"/>
        <circle cx="${cx - 5}" cy="${cy - 4}" r="7.5" fill="${P.organ2}" opacity="0.72"/>
        ${!isLung ? `<ellipse cx="${cx - 18}" cy="${cy - 2}" rx="15" ry="12" fill="${P.organ3}" opacity="0.48"/><ellipse cx="${cx + 18}" cy="${cy + 2}" rx="10" ry="9" fill="${P.organ1}" opacity="0.45"/>` : ''}`;
    }

    // 11. GI AXR / Uro KUB
    return `${stageBg}
      <path d="M14,2 L86,2 L88,98 L12,98 Z" fill="${P.soft}" opacity="0.55"/>
      ${[8,16,24,32,40,48,56,64].map(y => `<rect x="45" y="${y}" width="10" height="5.5" rx="1.2" fill="${P.boneMid}" opacity="0.7"/>`).join('')}
      <path d="M44,10 Q22,14 14,26 M56,10 Q78,14 86,26 M44,18 Q24,22 18,32 M56,18 Q76,22 82,32" fill="none" stroke="${P.bone}" stroke-width="1.6" opacity="0.55"/>
      <path d="M22,74 C16,66 28,62 42,72 L58,72 C72,62 84,66 78,74 C76,88 64,95 50,94 C36,95 24,88 22,74 Z" fill="${P.boneMid}" opacity="0.55" stroke="${P.bone}" stroke-width="0.7"/>
      <ellipse cx="35" cy="36" rx="8" ry="13" fill="${P.organ1}" opacity="0.42" stroke="${P.organ1}" stroke-width="0.7"/>
      <ellipse cx="65" cy="33" rx="8" ry="13" fill="${P.organ1}" opacity="0.42" stroke="${P.organ1}" stroke-width="0.7"/>`;
  }

  /* Raydie Blue-Framed Ida X-Ray Emblem */
  function renderRaydieEmblem(size) {
    const s = size || 38;
    return `<svg viewBox="0 0 36 36" width="${s}" height="${s}" aria-hidden="true">
      <rect x="2" y="2" width="32" height="32" rx="8.5" fill="#0b1630" stroke="#38bdf8" stroke-width="2.6"/>
      <polygon points="18,4 23,11 13,11" fill="#5eead4"/>
      <circle cx="18" cy="18.5" r="7.5" fill="#f8fafc"/>
      <path d="M18,13.5v10M14,16.5h8M13.5,19.5h9" stroke="#38bdf8" stroke-width="1.3" stroke-linecap="round" opacity="0.62"/>
      <circle cx="15.2" cy="18.2" r="1.45" fill="#0f172a"/>
      <circle cx="20.8" cy="18.2" r="1.45" fill="#0f172a"/>
      <path d="M13.5,27.5 Q18,25.5 22.5,27.5 L23.5,31 L12.5,31 Z" fill="#38bdf8"/>
    </svg>`;
  }


  /* Rich Neuro Structure Hover Tooltips (pathways, nerves, connections) */
  const STRUCT_NOTES = {
    'Frontal horn LV': 'ส่วนหน้าของ Lateral ventricle ข้าง Septum pellucidum · ถูกดันโป่งเมื่อมี Hydrocephalus หรือฝ่อเป็น Box ใน Huntington',
    'Caudate head': 'ผนังด้านข้าง Frontal horn · ส่วนหนึ่งของ Striatum คุมการเคลื่อนไหว · ฝ่อใน Huntington disease',
    'Anterior limb IC': 'ทางผ่าน Frontopontine & Anterior thalamic radiation คั่นระหว่าง Caudate head กับ Lentiform nucleus',
    'Genu IC': 'ทางผ่าน Corticobulbar tract (ควบคุมกล้ามเนื้อใบหน้า–คอ ผ่าน CN nuclei)',
    'Posterior limb IC': 'ทางผ่าน Corticospinal tract (Motor แขน–ขา) & Sensory · อุดตัน (Lacunar) → Pure motor hemiplegia',
    'Lentiform (putamen+GP)': 'Putamen (นอก) + Globus pallidus (ใน) · รับเลือดจาก Lateral lenticulostriate a. → จุดเลือดออก HT อันดับ 1',
    'Putamen': 'ส่วนนอกของ Lentiform nucleus · รับเลือดจาก Lateral lenticulostriate a. (แขนง MCA) → ตำแหน่ง Hypertensive ICH พบบ่อยสุด',
    'Globus pallidus': 'ส่วนในของ Lentiform nucleus · ควบคุม Output ของ Basal ganglia (Direct/Indirect pathway)',
    'Thalamus': 'สถานีส่งต่อ Sensory ทุกชนิดสู่ Cortex (VPL รับร่างกาย · VPM รับใบหน้า) · เลี้ยงโดย PCA perforators',
    'Third ventricle': 'ช่อง CSF แนวกลางคั่น Thalamus ซ้าย–ขวา · รับน้ำจาก Foramen of Monro ส่งต่อไป Cerebral aqueduct',
    'Foramen of Monro': 'ช่องเชื่อม Lateral ventricle → 3rd ventricle · อุดตันจาก Colloid cyst → Obstructive hydrocephalus เฉียบพลัน',
    'Insula cortex': 'เปลือกสมองลึกใน Sylvian fissure · รับเลือดจาก MCA โดยตรง → Insular ribbon sign หายเป็นอาการแรกของ Acute MCA infarct',
    'External capsule': 'แถบ White matter คั่นระหว่าง Putamen กับ Claustrum/Insula',
    'Septum pellucidum': 'เยื่อบางแนวกลางคั่น Frontal horn ซ้าย–ขวา · ใช้วัด Midline shift (>5 mm = Mass effect รุนแรง)',
    'Pineal (Ca)': 'ต่อมสร้าง Melatonin อยู่หลัง 3rd V · มีหินปูนได้ปกติในผู้ใหญ่ · ก้อนโตกด Tectum → Parinaud syndrome',
    'Choroid plexus (Ca) atrium': 'จุดสร้าง CSF หลักใน Lateral ventricle · มีหินปูนได้ปกติในผู้ใหญ่',
    'Pons': 'ทางผ่าน Corticospinal tract, MLF, PPRF และเป็นจุดออกของ CN V, VI, VII, VIII · เลี้ยงโดย Basilar a.',
    'Fourth ventricle': 'ช่อง CSF หลัง Pons หน้า Cerebellum · ส่งน้ำออกสู่ Subarachnoid space ผ่าน Foramen of Magendie & Luschka',
    'Cerebellar hemisphere': 'คุมการทรงตัวและประสานงานกล้ามเนื้อข้างเดียวกัน (Ipsilateral ataxia) · เลี้ยงโดย SCA / AICA / PICA',
    'Cerebellar vermis': 'ส่วนกลาง Cerebellum คุมการทรงตัวลำตัวและท่าเดิน (Truncal ataxia)',
    'Prepontine cistern / basilar a.': 'แอ่ง CSF หน้า Pons มี Basilar a. และ CN VI วิ่งผ่าน · ก้อนในนี้กด CN VI ได้ง่าย',
    'Midbrain (cerebral peduncles)': 'จุดออก CN III (หน้า) & CN IV (หลัง) · มี Corticospinal tract ใน Peduncle และ Substantia nigra',
    'Suprasellar cistern (star)': 'แอ่ง CSF รูปดาว 5 แฉก มี Circle of Willis & Optic chiasm อยู่ภายใน · ขาวใน SAH · หายใน Uncal herniation',
    'Body of LV': 'ส่วนลำตัวของ Lateral ventricle ข้าง Corona radiata · ขยายโตใน Hydrocephalus',
    'Corona radiata': 'เส้นใย Motor/Sensory ที่แผ่จาก Cortex ลงมารวมเป็น Internal capsule',
    'Falx cerebri': 'แผ่นเยื่อหุ้มสมอง Dura แนวกลางแบ่งสมองซีกซ้าย–ขวา · SDH ไม่ข้าม Falx แต่ EDH ข้ามได้',
    'Corpus callosum: rostrum': 'ส่วนปลายหน้าสุดของ Corpus callosum เชื่อม Frontal lobe ซ้าย–ขวา',
    'Genu': 'ส่วนโค้งด้านหน้าของ Corpus callosum เชื่อม Prefrontal cortex สองข้าง · ใกล้ Pericallosal a. (ACA)',
    'Body': 'ส่วนลำตัว Corpus callosum เชื่อม Motor/Sensory cortex สองข้าง · GBM ชอบข้ามฝั่งตรงนี้ (Butterfly glioma)',
    'Splenium': 'ส่วนท้ายของ Corpus callosum เชื่อม Visual/Occipital cortex สองข้าง',
    'Cingulate gyrus': 'ส่วนหนึ่งของ Limbic system โค้งเหนือ Corpus callosum · Subfalcine herniation กดส่วนนี้',
    'Fornix': 'เส้นใยเชื่อม Hippocampus → Mammillary body (Papez circuit สำหรับความจำ)',
    'Pituitary: adenohypophysis': 'ต่อมใต้สมองส่วนหน้าใน Sella turcica · ก้อนโตดันขึ้นบนกด Optic chiasm → Bitemporal hemianopia',
    'Optic chiasm / infundibulum': 'จุดไขว้ Nasal retinal fibers ของ CN II · ถูกกดจาก Pituitary macroadenoma → Bitemporal hemianopia',
    'Medulla': 'จุดออก CN IX, X, XI, XII + ศูนย์หายใจ/หัวใจ + Pyramid (จุดไขว้ Corticospinal tract)',
    'Cisterna magna': 'แอ่ง CSF ใหญ่ใต้ Cerebellum หลัง Medulla · แคบลงเมื่อมี Chiari I malformation',
    'ICA': 'Internal carotid artery ผ่าน Carotid canal → Cavernous sinus (ติด CN III,IV,V1,V2,VI) → แตกเป็น ACA & MCA',
    'MCA (M1)': 'เลี้ยงหน้า–แขน, Broca/Wernicke (ซ้าย), Visuospatial (ขวา) · แตก Lateral lenticulostriate เลี้ยง BG/IC',
    'ACA (A1)': 'เชื่อมผ่าน AComm ไปเลี้ยง Medial frontal/parietal (คุมขา & การกลั้นปัสสาวะ)',
    'PComm': 'เชื่อม ICA ↔ PCA · Aneurysm จุดนี้กด CN III → ตาตก + ม่านตาขยาย (Pupil-involving CN III palsy)',
    'PCA': 'แยกจาก Basilar tip ไปเลี้ยง Occipital lobe (การมองเห็น) & Thalamus',
    'Basilar tip': 'ปลายยอด Basilar a. แตกเป็น PCA & SCA · จุดเกิด Aneurysm ใน Posterior circulation',
    'Superior sagittal sinus': 'หลอดเลือดดำใหญ่แนวกลางบนสุดรับเลือดจากสมองทั้งหมด → อุดตันใน CVT (Empty delta sign)',

    /* Spine Structure Hover Tooltips (4 Alignment Lines, Nerve Exits, Scottie Dog, Conus L1) */
    'Anterior arch C1': 'โค้งหน้าของ Atlas (C1) ยึดอยู่หน้า Dens ด้วย Transverse ligament · หักร่วมกับ Posterior arch ใน Jefferson burst fx',
    'Dens (odontoid)': 'เดือยกระดูกของ C2 ทำหน้าที่เป็นแกนหมุนศีรษะ · Type II fracture ที่ฐาน dens พบบ่อยสุดและเกิด Nonunion สูง',
    'Dens': 'เดือยกระดูก C2 (Odontoid process) อยู่กึ่งกลางระหว่าง Lateral mass C1 ทั้ง 2 ข้าง · หัก Type II ที่ฐานมักต้องยึดสกรู/Halo',
    'Dens C2': 'เดือยกระดูก C2 ในแนว Axial CT · ถูกยึดติดกับ Anterior arch C1 ด้วย Transverse ligament',
    'Atlanto-dental interval': 'ช่องระหว่างด้านหลัง Anterior arch C1 กับด้านหน้า Dens · ผู้ใหญ่ <3 mm, เด็ก <5 mm · กว้างขึ้น = Transverse lig. ขาด (RA, Down, Trauma)',
    'Atlanto-dental distance': 'ระยะห่าง Anterior arch C1 ถึง Dens · ค่าปกติผู้ใหญ่ <3 mm, เด็ก <5 mm · กว้างขึ้นบ่งชี้ Atlantoaxial instability',
    'C2 body': 'ลำตัวกระดูก Axis (C2) มี Dens ยื่นขึ้นบน · หักที่ Pars ทั้ง 2 ข้าง = Hangman fracture (hyperextension)',
    'Anterior vertebral line': 'เส้นที่ 1/4 ของ C-spine: ลากตามขอบหน้า Vertebral body ทุกปล้อง ต้องโค้ง Lordosis เรียบต่อเนื่อง (สะดุด = Listhesis / Teardrop fx)',
    'Posterior vertebral line': 'เส้นที่ 2/4 ของ C-spine: ลากตามขอบหลัง Vertebral body = ผนังหน้า Spinal canal · สะดุด/ยื่นหลัง = Retropulsion กดไขสันหลัง!',
    'Spinolaminar line': 'เส้นที่ 3/4 ของ C-spine: ลากตามโคน Spinous process = ผนังหลัง Spinal canal · ระยะห่างจากเส้นที่ 2 = ความกว้างคลองไขสันหลัง',
    'Posterior spinous line': 'เส้นที่ 4/4 ของ C-spine: ลากตามปลาย Spinous process ทุกปล้อง · ถ่างกว้างผิดปกติ = Posterior ligamentous injury (PLC tear)',
    'Facet joint': 'ข้อต่อระหว่าง Superior & Inferior articular process · C-spine เฉียง 45°, L-spine แนว Sagittal · เกิด Locked/Perched facet ใน Trauma',
    'Spinous process C7 (vertebra prominens)': 'ปุ่มกระดูกยาวสุดที่ต้นคอ (คลำได้ชัด) · ฟิล์ม C-spine Lateral ที่ดีต้องเห็นลงมาถึงรอยต่อ C7–T1 เสมอ!',
    'Prevertebral soft tissue': 'กฎ "7 at 2, 22 at 6": หนา ≤7 mm ที่ระดับ C2 และ ≤22 mm ที่ระดับ C6 · บวมหนาขึ้น = Prevertebral hematoma / Retropharyngeal abscess',
    'Intervertebral disc space': 'หมอนรองกระดูกคั่นระหว่าง Body · แคบลงใน DDD/Spondylosis หรือถูกทำลายเร็วใน Spondylodiscitis (Pott/Pyogenic)',
    'Anterior longitudinal lig.': 'เอ็นยาวด้านหน้ากระดูกสันหลัง (ALL) ต้าน Hyperextension · มีหินปูนสะสมเชื่อมปล้องใน DISH / AS',
    'Ligamentum flavum / supraspinous': 'เอ็นยืดหยุ่นสีเหลืองคลุมผนังหลัง Canal · หนาตัว (Hypertrophy) ในผู้สูงอายุ → Spinal canal stenosis',
    'Uncovertebral joint (uncinate C3–C7)': 'ข้อต่อ Uncinate เฉพาะ C3–C7 (Luschka joint) · งอกกระดูก (Osteophyte) ยื่นเข้า Neural foramen → กด Cervical nerve root',
    'Lateral mass C1': 'ก้อนกระดูกด้านข้างของ C1 รับน้ำหนักจาก Occipital condyle · ยื่นออกนอกขอบ C2 รวม >7 mm = Jefferson burst fracture!',
    'Lateral atlanto-dental space': 'ช่องว่างสองข้างระหว่าง Dens กับ Lateral mass C1 · ต้องสมมาตรซ้าย–ขวา (เบี้ยว = Rotatory subluxation หรือ Jefferson fx)',
    'Atlantoaxial joint': 'ข้อต่อ C1–C2 รับผิดชอบการหันศีรษะซ้าย–ขวาถึง 50% ของคอทั้งหมด',
    'Neural foramen': 'ช่องออกของเส้นประสาทไขสันหลัง: ระดับ C1–C7 เส้นประสาทออก "เหนือ" ปล้อง (C8 ออกใต้ C7), ส่วน T1–S5 ออก "ใต้" ปล้อง!',
    'Pedicle (owl eyes)': 'รูปตานกฮูก 2 ข้างบนฟิล์ม AP · ถ้าหายไป 1 ข้าง ("Winking owl sign") = Osteolytic bone metastasis!',
    'Paraspinal line': 'เส้นเงาเนื้อเยื่ออ่อนข้างกระดูกสันหลังอก · โป่งออกเป็นกระสวย = Paraspinal hematoma (Trauma) หรือ Cold abscess (TB Pott)',
    'Nose = transverse process': 'ส่วนประกอบ Scottie dog: จมูก = Transverse process (ยื่นไปด้านข้าง)',
    'Eye = pedicle': 'ส่วนประกอบ Scottie dog: ตา = Pedicle (มองตรง End-on เป็นวงรี)',
    'Ear = superior articular process': 'ส่วนประกอบ Scottie dog: หูตั้ง = Superior articular process (SAP) ของปล้องนั้น',
    'Neck = pars interarticularis': 'ส่วนประกอบ Scottie dog: คอ = Pars interarticularis · รอยแตกขีดดำพาดคอ ("หมาใส่ปลอกคอ") = Spondylolysis!',
    'Front leg = inferior articular process': 'ส่วนประกอบ Scottie dog: ขาหน้า = Inferior articular process (IAP) ต่อกับหูของปล้องถัดลงไป',
    'Body = lamina': 'ส่วนประกอบ Scottie dog: ลำตัว = Lamina ของปล้องนั้น',
    'Tail = contralat. superior articular process': 'ส่วนประกอบ Scottie dog: หาง = Superior articular process ฝั่งตรงข้าม',
    'Rear leg = contralat. inferior articular process': 'ส่วนประกอบ Scottie dog: ขาหลัง = Inferior articular process ฝั่งตรงข้าม',
    'Sacral promontory': 'ขอบหน้าบนของ S1 · จุดสังเกต Spondylolisthesis L5 บน S1 (มักเกิดที่ L5–S1 และ L4–5 บ่อยสุด)',
    'Transverse foramen (VA)': 'รูใน Transverse process ของ C1–C6 มี Vertebral artery วิ่งขึ้นสู่สมอง · หักผ่านรูนี้ต้องทำ CTA ระวัง VA dissection!',
    'Transverse foramen': 'รูทางผ่านของ Vertebral artery (C1–C6) · C7 ปกติไม่มี VA ผ่าน (มีเฉพาะ Vertebral vein)',
    'Vertebral a. in transverse foramen': 'เห็นเป็นวงกลมดำ Flow void บน MRI T2 · ถ้าหายเป็นสีขาว = สงสัย VA thrombosis / dissection',
    'Spinous process (bifid)': 'ปลายแยก 2 แฉก (Bifid) เป็นเอกลักษณ์ของกระดูกคอ C2–C6',
    'Costovertebral joint': 'ข้อต่อระหว่างหัวซี่โครง (Rib head) กับ Thoracic vertebral body',
    'Costotransverse joint': 'ข้อต่อระหว่างปุ่มซี่โครง (Rib tubercle) กับ Transverse process ระดับอก',
    'Spinal cord': 'ไขสันหลังยาวจาก Foramen magnum → สิ้นสุดเป็น Conus medullaris ที่ระดับ L1 (ผู้ใหญ่) · T2 เห็นสีเทาเข้มล้อมด้วย CSF สีขาว',
    'Spinal cord (H-shaped GM)': 'ไขสันหลังตัดขวาง เห็น Gray matter รูปผีเสื้อ/ตัว H (Anterior horn = Motor, Posterior horn = Sensory) ล้อมด้วย White matter',
    'CSF (T2 ขาว)': 'น้ำไขสันหลังใน Subarachnoid space · MRI T2 สว่างขาว (Myelographic effect) ช่วยดูการกดทับ Cord/Root ได้ชัดที่สุด',
    'Cerebellar tonsil / foramen magnum': 'ปลายล่าง Cerebellum ต้องอยู่เหนือเส้น Foramen magnum (McRae line) · ยื่นต่ำกว่า >5 mm = Chiari I malformation',
    'Conus medullaris': 'ปลายเรียวของไขสันหลัง ปกติสิ้นสุดที่ T12–L1 (ไม่ต่ำกว่า L2) · ถ้าต่ำกว่า L2–3 = Tethered cord! (ทำ LP ที่ L3–4 / L4–5 จึงปลอดภัย)',
    'Cauda equina': 'มัดรากประสาทหางม้า (L2–S5) ลอยใน Thecal sac ใต้ Conus · ถูกกดทั้งหมด = Cauda equina syndrome (Saddle anesthesia + กลั้นปัสสาวะไม่ได้ = ภาวะฉุกเฉิน!)',
    'Nucleus pulposus (T2 ขาว)': 'แกนเจลกลางหมอนรองกระดูก มีน้ำสูงจึงขาวสว่างบน T2 · ถ้าแห้งเสื่อมจะดำ ("Black disc")',
    'Nucleus pulposus': 'แกนกลางหมอนรองกระดูก (T2 สว่างขาว) · ปลิ้นทะลุ Annulus ออกหลัง-ข้าง (Paracentral) → กด Traversing nerve root!',
    'Annulus fibrosus': 'วงแหวนเส้นใยเหนียวหุ้มรอบ Nucleus (T2 ดำ) · ด้านหลัง-ข้างบางกว่าด้านหลังกลาง (มี PLL พยุง) → HNP จึงมักปลิ้นแบบ Paracentral',
    'Thecal sac + cauda equina ("U" shape)': 'ถุงน้ำ CSF ทรงกลม/สามเหลี่ยม มีจุดรากประสาท Cauda equina เรียงเป็นรูปตัว U ชิดผนังหลังเวลาผู้ป่วยนอนหงาย',
    'Traversing nerve root (lateral recess)': 'รากประสาทที่กำลังวิ่งลงไปออกปล้องถัดไป · Paracentral HNP ที่ L4–5 จะกด **Traversing L5 root** (อ่อนแรงกระดกนิ้วโป้งเท้า EHL!)',
    'Exiting nerve root (foramen)': 'รากประสาทที่ออกในระดับนั้นทันที (เช่น L4 ที่ L4–5) · ถูกกดเฉพาะกรณี **Far-lateral / Foraminal HNP**!',
    'Exiting nerve root in neural foramen': 'รากประสาทวิ่งชิดด้านบนของรูกุญแจ Neural foramen ล้อมรอบด้วย Epidural fat สีขาว · ถ้า Fat หาย = Foraminal stenosis!',
    'Exiting nerve root': 'รากประสาทคอที่วิ่งออกทาง Neural foramen (C1–C7 ออกเหนือปล้อง เช่น C5–6 HNP กด C6 root!)',
    'Ligamentum flavum': 'เอ็นสีเหลืองผนังหลัง Canal เห็นเป็นตัว V สีดำบน MRI · หนาตัวร่วมกับ Facet hypertrophy → Central spinal stenosis',
    'Epidural fat': 'ไขมันหลัง Thecal sac (T1/T2 สว่างขาว) · ช่วยเป็นตัวกันกระแทกและเป็นเบาะบอกขอบเขต Normal neural foramen',
    'Contrast column': 'ลำสารทึบรังสีใน Thecal sac (Myelography) · ถ้าขาดตอนเป็น Hourglass/Cutoff = Extradural mass หรือ Large HNP กดทับ',
    'Nerve root sleeves': 'กระเปาะสารทึบรังสีที่ยื่นคลุมโคนรากประสาทสองข้าง · ถ้ากุดหาย (Amputated root sleeve) = รากประสาทถูกกดจาก HNP!',

    /* Head & Neck Structure Hover Tooltips (OMU, Rosenmuller, Retropharyngeal Rule, Orbit, Temporal, TIRADS) */
    'Frontal sinus': 'โพรงอากาศหน้าผาก ระบายผ่าน Frontal recess สู่ OMU · ดูชัดสุดในท่า Caldwell (AP 15°)',
    'Crista galli': 'หงอนกระดูกแนวกลางของ Ethmoid เป็นจุดเกาะของ Falx cerebri ด้านหน้า',
    'Lesser wing sphenoid': 'ขอบบนของ Superior orbital fissure และ Optic canal (CN II + Ophthalmic a.)',
    'Greater wing sphenoid (innominate line)': 'ผนังด้านข้างเบ้าตา เห็นเป็นเส้นเอียง Innominate line บนฟิล์ม Caldwell · หายไปเมื่อมี Bone destruction',
    'Orbit': 'เบ้าตาทรงกรวย 4 ช่องสำคัญ: Intraconal (Optic n.) / Conal (EOM) / Extraconal / Preseptal (หน้า Orbital septum)',
    'Ethmoid sinus': 'โพรงอากาศรังผึ้งระหว่างเบ้าตาทั้ง 2 ข้าง แยกจาก Orbit ด้วยผนังบาง Lamina papyracea → ลามเป็น Orbital cellulitis ได้ง่าย!',
    'Maxillary sinus': 'โพรงไซนัสใหญ่สุดอยู่ใต้เบ้าตา ระบายขึ้นด้านบนผ่าน OMU · ดูชัดสุดในท่า Waters (Air-fluid level = Acute sinusitis)',
    'Nasal septum': 'ผนังกั้นโพรงจมูกแนวกลาง (Perpendicular plate ethmoid + Vomer + Cartilage) · เบี้ยวมากอาจอุดตัน OMU',
    'Mastoid': 'ปุ่มกระดูกหลังหูมีโพรงอากาศรังผึ้งเชื่อมต่อกับ Middle ear ผ่าน Aditus ad antrum',
    'Mandible': 'กระดูกขากรรไกรล่าง เป็นวงแหวนกระดูก (Ring bone) → มักหัก 2 ตำแหน่งพร้อมกัน!',
    'Orbital floor': 'พื้นเบ้าตา (Maxilla) เป็นผนังที่บางที่สุดคู่กับ Medial wall → แตกง่ายใน Blowout fx (Teardrop sign + Entrapment of IR)',
    'Orbital floor (maxilla)': 'ผนังพื้นเบ้าตาบางเฉียบเหนือ Maxillary sinus · แตกจากแรงกระแทกตรงลูกตา → ไขมัน/Inferior rectus ตกลงไปในไซนัส',
    'Zygomatic arch': 'โค้งกระดูกโหนกแก้ม · หักร่วมกับ Lat orbital wall & Maxillary wall = ZMC (Tripod) fracture!',
    'Inferior nasal concha': 'เยื่อบุเทอร์บิเนตล่าง ปกติโตสลับข้างได้ตาม Nasal cycle · ระวังอย่าสับสนกับก้อนเนื้อ',
    'Sella turcica': 'แอ่งกระดูกทรงอานม้าบน Sphenoid เป็นที่อยู่ของต่อมใต้สมอง (Pituitary) · โป่งโต (Ballooning) ใน Pituitary macroadenoma',
    'Tuberculum sellae': 'ขอบหน้าของ Sella turcica อยู่ใกล้ Optic chiasm · จุดเกิด Tuberculum sellae meningioma',
    'Dorsum sellae / post clinoid': 'พนักพิงด้านหลัง Sella turcica · กร่อนหายในภาวะความดันในกะโหลกสูงเรื้อรัง (Chronic IICP)',
    'Anterior clinoid': 'เดือยกระดูกคู่หน้าของ Sella (ปลายด้านใน Lesser wing sphenoid) ชิดกับ ICA & Optic nerve',
    'Clivus': 'แผ่นกระดูกลาดเอียงหลัง Sella ลงสู่ Foramen magnum (หน้า Pons) · ก้อนทำลาย Clivus = Chordoma / Metastasis / NPC',
    'Sphenoid sinus': 'โพรงอากาศใต้ Sella turcica · ผ่าตัดต่อมใต้สมองทางจมูก (Transsphenoidal) ผ่านโพรงนี้โดยตรง!',
    'Condyle of mandible': 'หัวข้อต่อขากรรไกร (TMJ) อยู่หน้า External auditory canal · หักบ่อยเมื่อกระแทกคางตรง ๆ',
    'Ostiomeatal unit': 'OMU = ท่อระบายร่วมของ Frontal + Anterior ethmoid + Maxillary sinus (Maxillary ostium → Infundibulum → Hiatus semilunaris → Middle meatus) · อุดตันจุดเดียวไซนัสอักเสบทั้งแถบ!',
    'Ethmoidal bulla': 'เซลล์อากาศ Ethmoid ที่ใหญ่ที่สุด เป็นเพดานด้านบนของ Hiatus semilunaris ใน OMU',
    'Hiatus semilunaris': 'ร่องรูปพระจันทร์เสี้ยวคั่นระหว่าง Ethmoidal bulla กับ Uncinate process เป็นทางระบายหลักของ OMU',
    'Uncinate process': 'แผ่นกระดูกบางรูปเคียวขอบล่าง OMU · ศัลยแพทย์ ENT ตัดส่วนนี้เปิดทางระบายในการผ่าตัด FESS',
    'Middle nasal concha': 'เทอร์บิเนตกลาง คลุม Middle meatus และ OMU · ถ้ามีโพรงลมข้างในเรียก Concha bullosa (อาจเบียด OMU)',
    'Cribriform plate': 'แผ่นกระดูกพรุนกั้นโพรงจมูกกับ Anterior cranial fossa (ทางผ่าน CN I) · หัก → CSF rhinorrhea!',
    'Hard palate': 'เพดานแข็งกั้นระหว่างโพรงจมูกกับช่องปาก (Maxilla + Palatine bone)',
    'Globe': 'ลูกตา (Vitreous + Retina + Sclera) · บน MRI T2 สว่างขาว (น้ำ), CT สีเทาอ่อน',
    'Lens': 'เลนส์แก้วตา เห็นเป็นรูปเมล็ดถั่วสีขาวทึบเล็กน้อยด้านหน้าสุดของลูกตา · หลุดลอยใน Vitreous = Lens dislocation',
    'Optic nerve-sheath complex': 'CN II หุ้มด้วยเยื่อหุ้มสมองที่มี CSF รอบ ๆ · อยู่ใน Intraconal space ของ Orbit',
    'Medial rectus': 'กล้ามเนื้อกลอกตาเข้าใน (CN III) ติด Lamina papyracea · โตบ่อยสุดคู่กับ Inferior rectus ใน Thyroid eye disease ("I\'M SLO")',
    'Lateral rectus': 'กล้ามเนื้อกลอกตาออกนอก (CN VI) ชิดผนังด้านข้างเบ้าตา',
    'Lamina papyracea': 'ผนังกั้น Orbit กับ Ethmoid ที่บางเหมือนกระดาษ · เชื้อจาก Ethmoid sinusitis ทะลุผ่านเกิด Subperiosteal abscess & Orbital cellulitis!',
    'Lacrimal gland': 'ต่อมน้ำตาอยู่มุมบน-นอก (Superolateral) ใน Extraconal space ของ Orbit',
    'Superior orbital fissure': 'ช่องทางผ่านของ CN III, IV, V1, VI และ Superior ophthalmic vein เข้าสู่เบ้าตา',
    'Optic canal (lesser wing)': 'ช่องทางผ่านของ Optic nerve (CN II) และ Ophthalmic artery ที่ยอดกรวยเบ้าตา',
    'Superior rectus + levator': 'กล้ามเนื้อกลอกตาขึ้นบน + ยกเปลือกตา (CN III)',
    'Inferior rectus': 'กล้ามเนื้อกลอกตาลงล่าง (CN III) · ถูกหนีบ (Entrapment) ใน Orbital floor blowout fx → เหลือบขึ้นไม่ได้ + เห็นภาพซ้อน!',
    'Superior oblique': 'กล้ามเนื้อเฉียงบน (CN IV) อยู่มุมบน-ในของเบ้าตา',
    'Nasolacrimal duct': 'ท่อน้ำตาระบายจากหัวตาลงสู่ Inferior meatus ของโพรงจมูก',
    'External auditory canal': 'ช่องหูชั้นนอกนำคลื่นเสียงสู่เยื่อแก้วหู (Tympanic membrane)',
    'Middle ear (malleus/incus "ice cream cone")': 'กระดูกหู Malleus head (ลูกไอศกรีม) + Incus body (โคน) เรียงเป็นรูปโคนไอศกรีมใน Epitympanum · หลุด/กร่อนใน Trauma หรือ Cholesteatoma',
    'Cochlea': 'ก้นหอยรับเสียง (2.5 รอบ) อยู่ใน Petrous bone ด้านหน้า-ในของหูชั้นใน',
    'Semicircular canal': 'ท่อครึ่งวงกลม 3 แกน (Lateral, Superior, Posterior) คุมการทรงตัว',
    'Internal auditory canal': 'ช่องทางผ่านของ CN VII (หน้า-บน) และ CN VIII (Cochlear หน้า-ล่าง, Vestibular หลัง) · ขยายกว้างใน Vestibular schwannoma!',
    'Mastoid air cells': 'โพรงอากาศรังผึ้งในกระดูก Mastoid · ขุ่นขาว + ผนังกั้น (Septa) ถูกกัดกร่อน = Coalescent mastoiditis!',
    'Mastoid antrum': 'โพรงอากาศกลางขนาดใหญ่เชื่อม Middle ear attic เข้ากับ Mastoid air cells',
    'Epitympanum (attic)': 'ห้องบนของหูชั้นกลางเหนือเยื่อแก้วหู มี Scutum เป็นผนังนอก · ตำแหน่งยอดฮิตของ Acquired cholesteatoma (กัดกร่อน Scutum & Ossicles!)',
    'Sigmoid sinus plate': 'แผ่นกระดูกบางกั้น Mastoid air cells กับ Sigmoid venous sinus · ทะลุใน Mastoiditis → Sigmoid sinus thrombosis!',
    'Nasopharynx (adenoid)': 'โพรงหลังจมูก มีต่อม Adenoid ที่เพดานหลัง · เด็กเล็กโตได้ปกติ แต่ผู้ใหญ่มีก้อนต้องระวัง NPC!',
    'Soft palate': 'เพดานอ่อนกั้น Nasopharynx กับ Oropharynx เวลากลืน',
    'Oropharynx': 'คอหอยส่วนกลาง ตั้งแต่ Soft palate ถึงขอบบน Epiglottis (รวม Tonsils & Base of tongue)',
    'Epiglottis': 'ฝาปิดกล่องเสียง ปกติบางเรียวเหมือนนิ้วก้อย · บวมอ้วนเป็น "Thumbprint sign" ใน Acute epiglottitis (ฉุกเฉิน Airway!)',
    'Vallecula': 'แอ่งลมหน้า Epiglottis หลังโคนลิ้น · หายไปใน Epiglottitis และเป็นจุดที่ก้างปลาชอบติด!',
    'Hyoid': 'กระดูกโคนลิ้นรูปเกือกม้า (ระดับ C3) เป็นจุดเกาะกล้ามเนื้อคอและกล่องเสียง',
    'Laryngeal ventricle / vocal fold': 'ช่องลมแนวนอนคั่นระหว่าง False cord (บน) กับ True vocal cord (ล่าง)',
    'Hypopharynx': 'คอหอยส่วนล่าง (Pyriform sinus + Postcricoid + Posterior wall) ต่อลงหลอดอาหารที่ระดับ C6',
    'Trachea': 'หลอดลมคอ ปกติโปร่งดำขนาดสม่ำเสมอ · แคบเรียวเหมือนยอดโบสถ์ ("Steeple sign") ใน Croup!',
    'Cricoid': 'กระดูกอ่อนวงแหวนสมบูรณ์วงเดียวของกล่องเสียง (ระดับ C6) เป็นจุดแคบสุดของทางเดินหายใจเด็กเล็ก',
    'Nasopharynx airway': 'โพรงลมหลังจมูกรูปสี่เหลี่ยมคางหมู ต้องสมมาตรซ้าย–ขวาเสมอ!',
    'Torus tubarius': 'สันกระดูกอ่อนนูนด้านข้าง Nasopharynx คลุมรอบรูเปิดท่อยูสเตเชียน (Eustachian tube)',
    'Eustachian tube opening': 'รูเปิดท่อปรับความดันหูชั้นกลาง อยู่ด้านหน้า Torus tubarius · ถูก NPC อุด → น้ำขังในหูชั้นกลางข้างเดียว (Unilateral serous OM)',
    'Fossa of Rosenmüller': 'แอ่งลึกหลัง Torus tubarius · จุดเกิดอันดับ 1 ของ Nasopharyngeal carcinoma (NPC)! ต้องเช็กความสมมาตรซ้าย–ขวาทุกเคส',
    'Pterygoid plate': 'แผ่นกระดูกหลัง Maxilla เป็นจุดเกาะกล้ามเนื้อเคี้ยว (Masticator space)',
    'Longus colli': 'กล้ามเนื้อ Prevertebral คู่หน้า C-spine · มีหินปูน+บวมใน Calcific tendinitis ของ Longus colli (เลียนแบบ RPA!)',
    'Parapharyngeal fat': 'สามเหลี่ยมไขมันสำคัญด้านข้าง Pharynx · ดูทิศทางที่ไขมันถูกเบียดเพื่อเดาว่าก้อนมาจาก Space ไหน (Mucosal vs Parotid vs Carotid)!',
    'Base of tongue': 'โคนลิ้นส่วนหลัง 1/3 อยู่ใน Oropharynx (มี Lingual tonsils)',
    'Palatine tonsil': 'ต่อมทอนซิล 2 ข้างระหว่าง Tonsillar pillars · อักเสบลุกลามเป็น Peritonsillar abscess (Quinsy)',
    'Submandibular gland': 'ต่อมน้ำลายใต้ขากรรไกร · พบบ่อยที่สุดสำหรับนิ่วต่อมน้ำลาย (Sialolithiasis >80%!) และ Ludwig angina',
    'CCA / IJV': 'หลอดเลือดแดง Common carotid (กลม ผนังหนา) + หลอดเลือดดำ IJV (รี กดยุบ) ใน Carotid sheath · จุดสังเกตต่อมน้ำเหลืองคอ Level II–IV',
    'Retropharyngeal space': 'ช่องแคบหลัง Pharynx หน้า Prevertebral fascia · กฎความหนาเด็ก/ผู้ใหญ่: C2 ≤7 mm (เด็ก ≤1/2–2/3 ความกว้าง C2), C6 ≤22 mm (ผู้ใหญ่) / ≤14 mm (เด็ก) · หนาขึ้น = RPA!',
    'Thyroid cartilage': 'กระดูกอ่อนลูกกระเดือกรูปตัว V ปกป้องสายเสียงด้านหน้า',
    'Vocal fold': 'สายเสียงแท้ (True vocal cord) ระดับ Glottis · อัมพาตข้างเดียวจะเห็น Vocal cord แฟบและ Pyriform sinus ข้างเดียวกันถ่างกว้าง',
    'Arytenoid': 'กระดูกอ่อนรูปพีระมิดคู่ด้านหลังสายเสียง ทำหน้าที่เปิด–ปิดสายเสียง',
    'Pyriform sinus': 'แอ่งลมรูปกรวย 2 ข้างของ Hypopharynx · จุดที่ก้างปลาชอบติดและจุดเกิด Hypopharyngeal CA',
    'Thyroid gland (lower level)': 'ต่อมไทรอยด์รูปผีเสื้อโอบข้างหลอดลม · เนื้อไทรอยด์มีไอโอดีนสูงจึงดูขาวสว่าง (Hyperdense) แม้บน Non-contrast CT!',
    'Vestibular (false) fold': 'สายเสียงเทียม (False vocal cord) อยู่เหนือ Laryngeal ventricle มีไขมันมากกว่าสายเสียงแท้',
    'Vocal (true) fold': 'สายเสียงแท้ (True vocal cord) อยู่ใต้ Laryngeal ventricle เป็นกล้ามเนื้อ Thyroarytenoid',
    'Subglottis': 'ช่องใต้สายเสียงลงสู่หลอดลม ปกติโค้งมนเป็นไหล่กลม (Arched shoulders) · บวมแคบใน Croup จะเสียไหล่กลายเป็นยอดแหลม (Steeple sign)!',
    'Rt lobe': 'กลีบขวาของต่อมไทรอยด์ ปกติเนื้อละเอียดสม่ำเสมอ (Homogeneous) สว่างกว่า Strap muscles · ประเมินก้อนด้วยระบบ ACR TI-RADS',
    'Isthmus': 'คอคอดไทรอยด์เชื่อมกลีบซ้าย–ขวาพาดหน้าหลอดลม (ปกติหนา <4–5 mm)',
    'Trachea (air shadow)': 'หลอดลมบน US เห็นเป็นขอบโค้งขาวสว่างด้านหน้าและเงาดำ Acoustic shadowing ด้านหลัง (อากาศสะท้อนคลื่นเสียงเกือบ 100%)',
    'Strap muscles': 'กล้ามเนื้อคอชั้นตื้นด้านหน้าไทรอยด์ (Sternohyoid / Sternothyroid) เห็นเป็นแถบสีเข้ม (Hypoechoic) ใช้เป็นตัวเทียบความเข้มของก้อนไทรอยด์!',
    'Esophagus': 'หลอดอาหารบน US มักอยู่เยื้องซ้ายด้านหลังต่อมไทรอยด์ เห็นเป็นวง Target sign · บน CT อกอยู่หลังซ้ายของ Trachea หน้ากระดูกสันหลัง',

    /* Chest Structure Hover Tooltips (Silhouette Sign, Hidden Areas, Mediastinal Compartments, RIPE, Lines/Tubes) */
    'Carina': 'จุดแยกหลอดลมระดับ T4–T5 (Sternal angle) · มุมปกติ 50–75° (กว้างขึ้น = LA โต หรือ Subcarinal LN โต)',
    'Rt main bronchus': 'สั้น กว้าง และชันกว่าข้างซ้าย → สิ่งแปลกปลอม (FB aspiration) และท่อ ETT ที่ใส่ลึกเกินมักลงข้างขวา!',
    'Lt main bronchus': 'ยาวและวางตัวแนวนอนกว่าข้างขวา ลอดใต้ Aortic arch',
    'Rt paratracheal stripe': 'แถบเนื้อเยื่อบางข้างขวาหลอดลม (ปกติ ≤4 mm) · หนาขึ้น = Paratracheal LN โต / RUL mass / SVC โต',
    'Aortic knob': 'ส่วนโค้งด้านหลังของ Aortic arch เห็นเป็นปุ่มนูนบนสุดของขอบซ้าย Mediastinum · หายไปเมื่อมี LUL lesion (Silhouette sign)',
    'Main pulmonary a. (Lt)': 'ส่วนนูนที่ 2 ของขอบซ้ายหัวใจใต้ Aortic knob · โป่งโตใน Pulmonary arterial hypertension',
    'Lt hilum': 'ปกติขั้วปอดซ้ายอยู่ **สูงกว่า** ขั้วปอดขวาเสมอ (เพราะ Lt PA ข้ามบน Lt main bronchus) · ถ้าเท่ากันหรือต่ำกว่า = สงสัย Volume loss!',
    'Rt hilum': 'ประกอบด้วย Rt PA, PV, Bronchus และ LN · โตเป็นก้อน 2 ข้าง = Sarcoidosis / Lymphoma / TB',
    'Rt heart border (RA)': 'ขอบขวาหัวใจคือ Right atrium ติดกับ RML → ถ้าขอบขวาหาย = **RML pneumonia / collapse** (Silhouette sign +)!',
    'Lt heart border (LV)': 'ขอบซ้ายหัวใจคือ Left ventricle ติดกับ Lingula → ถ้าขอบซ้ายหาย = **Lingular pneumonia** (Silhouette sign +)!',
    'Rt hemidiaphragm': 'ปกติสูงกว่าซ้าย 1–1.5 cm (มีตับดันด้านล่าง) · ขอบหาย = **RLL lesion** · เห็นจันทร์เสี้ยวอากาศใต้ dome = Pneumoperitoneum!',
    'Lt hemidiaphragm': 'มีฟองลมกระเพาะอาหาร (Gastric bubble) อยู่ด้านล่าง · ขอบหาย = **LLL lesion**!',
    'Rt costophrenic angle': 'มุมแหลมระหว่างซี่โครงกับกระบังลม · ทู่ลง (Blunting) บน CXR PA เมื่อมี Pleural effusion ≥200 ml (Lateral เห็นตั้งแต่ ~50 ml!)',
    'Minor (horizontal) fissure': 'ร่องแบ่ง RUL กับ RML (มีเฉพาะปอดขวา!) · ถูกดึงยกขึ้นเป็นรูปตัว S = Golden S sign (RUL collapse จาก Central mass)',
    'Gastric bubble': 'ฟองลมใน Fundus กระเพาะอาหารใต้กระบังลมซ้าย · ถ้าห่างจากกระบังลม >1–2 cm = สงสัย Subpulmonic pleural effusion!',
    'Clavicle': 'เช็ก Rotation: ระยะจากหัวกระดูกไหปลาร้าซ้าย–ขวาถึง Spinous process ต้องเท่ากัน',
    'Posterior rib': 'เช็ก Inspiration: หายใจเข้าเต็มที่ต้องเห็น ≥10 Posterior ribs (หรือ ≥6 Anterior ribs) เหนือกระบังลมขวา',
    'Breast shadow': 'เงาเต้านมทำให้ปอดส่วนล่างดูขาวขึ้นได้เล็กน้อย · ระวังอย่าสับสนกับ Lower lobe consolidation (ดูขอบเรียบโค้งออกนอกทรวงอก)',
    'Scapula (pulled out)': 'ท่า PA หมุนข้อศอกมาด้านหน้าเพื่อดึงสะบักออกนอกเนื้อปอด · ท่า AP สะบักจะทับขอบปอด (อย่าสับสนกับ Pneumothorax!)',
    'Retrosternal clear space': 'ช่องลมดำหลังกระดูกอกบน Lateral CXR · ขาวทึบขึ้น = **Anterior mediastinal mass (4T)** · กว้างขึ้น = COPD/Emphysema',
    'Retrocardiac space': 'ช่องลมดำหลังหัวใจหน้ากระดูกสันหลัง · ขาวทึบ = LLL pneumonia หรือ **Hiatal hernia** (มี Air-fluid level!)',
    'Major (oblique) fissure': 'ร่องเฉียงจากระดับ T4–T5 ลงมาด้านหน้ากระบังลม แบ่ง Upper/Middle lobe ออกจาก Lower lobe ทั้ง 2 ข้าง',
    'Minor fissure': 'ร่องแนวนอนเฉพาะปอดขวา วิ่งจากกลาง Major fissure มาด้านหน้า',
    'RV (ant cardiac surface)': 'ห้องหัวใจที่อยู่ **หน้าสุด** ชิดด้านหลัง Sternum (แตะ Sternum <1/3 ของความสูงอกบน Lateral CXR)',
    'LA (post cardiac surface)': 'ห้องหัวใจที่อยู่ **หลังสุด** ชิด Esophagus · โตจะดัน Esophagus ไปด้านหลังและถ่างมุม Carina!',
    'Thoracic spine': 'Spine sign บน Lateral CXR: กระดูกสันหลังควรยิ่งต่ำยิ่งดำลง (เพราะเนื้อเยื่อบางลง) · ถ้าล่างขาวขึ้น = **Lower lobe consolidation/effusion!**',
    'Posterior CP angle': 'มุมลึกที่สุดของช่องเยื่อหุ้มปอด · Pleural effusion ปริมาณน้อย (~50 ml) จะเริ่มทู่ที่มุมนี้ก่อนบน Lateral CXR!',
    'Magnified heart': 'ท่า AP หัวใจอยู่ห่าง Detector จึงถูกขยายโตเทียม (Magnification) → **ห้ามวัด CTR** บนฟิล์ม AP!',
    'ETT tip': 'ปลายท่อช่วยหายใจควรอยู่เหนือ Carina **3–5 cm** (ระดับ T3–T4) · ลึกเกินจะลง Rt main bronchus ทำให้ปอดซ้ายแฟบ!',
    'CVC tip': 'ปลายสายสวนหลอดเลือดดำส่วนกลางควรอยู่บริเวณ **Cavoatrial junction** (รอยต่อ SVC–RA)',
    'NG tube tip': 'สาย NG ต้องวิ่งผ่านแนวกึ่งกลาง (Esophagus) ลงไปใต้กระบังลม ปลายม้วนอยู่ในกระเพาะอาหาร (>10 cm ใต้ EGJ) ก่อนเริ่ม feed!',
    'Aortic arch': 'เห็นเป็นรูปไส้กรอกวางทแยงจากหน้า-ขวาไปหลัง-ซ้ายบน Axial CT ระดับ T4',
    'SVC': 'หลอดเลือดดำใหญ่ด้านขวาของ Aorta รับเลือดจากศีรษะ–แขนลงสู่ RA · Azygos arch เทเข้าด้านหลัง SVC',
    'Anterior mediastinum (thymus/fat)': 'พื้นที่หน้า Aorta/หัวใจ หลัง Sternum · ตำแหน่งของ **4T**: Thymoma, Teratoma, Thyroid (retrosternal), Terrible lymphoma!',
    'AP window (fat)': 'แอ่งไขมันใต้ Aortic arch เหนือ Lt PA มี **Left recurrent laryngeal nerve (CN X)** วิ่งผ่าน → LN โตตรงนี้ทำให้เสียงแหบ!',
    'Azygos arch': 'หลอดเลือดดำ Azygos โค้งข้ามบน Rt main bronchus มาเทเข้าด้านหลัง SVC',
    'Main pulmonary trunk': 'ลำหลอดเลือดแดงปอดใหญ่ · เส้นผ่านศูนย์กลาง >29 mm หรือกว้างกว่า Ascending aorta = **Pulmonary hypertension!**',
    'Rt pulmonary a.': 'วิ่งลอดด้านหลัง Ascending aorta & SVC ไปยังปอดขวา · จุดเกิด Saddle PE บ่อยมากบน CTPA!',
    'Lt pulmonary a.': 'วิ่งข้ามด้านบนของ Lt main bronchus (ทำให้ขั้วปอดซ้ายสูงกว่าขวา!)',
    'Ascending aorta': 'หลอดเลือดแดงใหญ่ขาขึ้น อยู่ด้านหน้า-ขวาของ Pulmonary trunk · ตรวจ Intimal flap ใน Stanford Type A dissection',
    'Descending aorta': 'หลอดเลือดแดงใหญ่ขาลง อยู่ชิดด้านหน้า-ซ้ายของกระดูกสันหลังอก',
    'Pulmonary veins → LA': 'หลอดเลือดดำปอด 4 เส้นเทเลือดแดงเข้าสู่ Left atrium ด้านหลังสุด',
    'Rt major fissure': 'ร่องเฉียงเห็นเป็นเส้นบางสีขาวหรือแถบไร้หลอดเลือด (Avascular band) บน Lung window CT',
    'Lt major fissure': 'ร่องเฉียงแบ่ง LUL กับ LLL บน Lung window CT',
    'Rt upper lobe bronchus': 'Eparterial bronchus (ออกเหนือ Rt PA) แตกแขนงเร็วตั้งแต่ระดับ Carina',
    'Bronchus intermedius': 'ท่อหลอดลมต่อจาก Rt main bronchus หลังแยก RUL ก่อนแยกเป็น RML & RLL · ผนังหลังบางมาก (≤3 mm)',
    'Pulmonary vessels': 'หลอดเลือดปอดปกติจะค่อย ๆ เรียวเล็กลงจากขั้วปอดออกสู่ชายปอด และจับคู่ขนาดเท่ากับหลอดลม (Bronchoarterial ratio ≈ 1:1)',
    'Lung periphery (subpleural)': 'ระยะ 1–1.5 cm นอกสุดของปอดปกติจะไม่เห็นหลอดเลือด · ถ้าเห็นถุงลมรังผึ้ง (Honeycombing) ตรงนี้ = UIP/IPF!',
    'Plane of Ludwig (sternal angle → T4/5)': 'ระนาบสมมติจาก Sternal angle (Angle of Louis) ถึงหมอนรองกระดูก T4–T5 แบ่ง Superior กับ Inferior mediastinum (ตรงระดับ Carina & Aortic arch!)',
    'Anterior mediastinum': 'หน้า Pericardium หลัง Sternum: Thymus, Fat, LN, Internal mammary vessels → ก้อน = **4T**!',
    'Middle mediastinum': 'หัวใจ, Pericardium, Great vessels, Trachea/Bronchi, Hila, Phrenic & Vagus n. → ก้อน = Lymphadenopathy, Bronchogenic cyst, Aneurysm',
    'Posterior mediastinum': 'หลัง Pericardium ชิดกระดูกสันหลัง: Esophagus, Desc aorta, Azygos, Thoracic duct, Sympathetic chain → ก้อน = **Neurogenic tumor (Schwannoma/Neurofibroma)**!',

    /* CVS Structure Hover Tooltips (Cardiac Contours, CTR, Mercedes-Benz AV, CMR, Coronaries, PLAX Echo) */
    'Right atrium': 'ขอบขวาหลักของเงาหัวใจบน CXR PA · โตมากจนเป็นทรงกล่อง (Box-shaped heart) ใน Ebstein anomaly!',
    'IVC': 'หลอดเลือดดำใหญ่ด้านล่างเข้าสู่ RA ด้านหลังล่างของหัวใจ (เห็นชัดบน Lateral CXR หลัง LV)',
    'Aortic arch (knob)': 'ปุ่มนูนที่ 1 ของขอบซ้าย Mediastinum · บุ๋มเป็น "Figure-3 sign" ใน Coarctation of aorta!',
    'Pulmonary trunk': 'ปุ่มนูนที่ 2 ของขอบซ้ายหัวใจ · นูนเด่น = Pulmonary arterial hypertension (PAH) · เว้าหาย = Tetralogy of Fallot!',
    'LA appendage': 'ปุ่มนูนที่ 3 ของขอบซ้ายหัวใจ (ปกติเว้าเรียบ) · นูนเป็นขอบตรง (Straightening of left heart border) = **LAE จาก Mitral stenosis!**',
    'Left ventricle': 'ปุ่มนูนที่ 4 (ใหญ่สุด) ของขอบซ้ายหัวใจ · โตจะยื่นปลาย Apex ชี้ลงล่างและออกข้าง (Down & Out)',
    'Transverse cardiac Ø': 'ความกว้างสุดของหัวใจ (วัดจากเส้นกลางไปขอบขวาสุด + ขอบซ้ายสุด) · ใช้คำนวณ **CTR = Cardiac Ø / Thoracic Ø** (<50% ปกติ, >55% Cardiomegaly เฉพาะท่า PA!)',
    'Transverse thoracic Ø': 'ความกว้างภายในช่องอกที่กว้างที่สุด (ขอบในของซี่โครงเหนือระดับกระบังลม)',
    'Descending aorta line': 'เส้นเงา Aorta ขาลงหลังหัวใจ · ขอบหาย (Silhouette +) เมื่อมี LLL lesion หรือ Posterior mediastinal mass',
    'Right ventricle': 'ห้องหัวใจที่อยู่ **หน้าสุด** หลัง Sternum · ปกติแตะ Sternum ≤1/3 ล่างบน Lateral CXR (เกิน 1/3 = RVH!)',
    'Left atrium': 'ห้องหัวใจที่อยู่ **หลังสุดและบนสุด** (Base of heart) ชิด Esophagus · โตจะดัน Esophagus ไปด้านหลัง + Double density sign!',
    'Aortic root / valve (Mercedes sign)': 'ลิ้นหัวใจเอออร์ติก 3 แฉก (RCC, LCC, NCC) รูปดาว 3 แฉก **Mercedes-Benz sign** ระดับ T7 · มีหินปูนขาวเกาะหนาใน Degenerative Aortic Stenosis!',
    'RVOT': 'Right ventricular outflow tract อยู่ด้านหน้า–ซ้าย–บนของ Aortic root นำเลือดขึ้นสู่ Pulmonary trunk',
    'Interventricular septum': 'ผนังกั้นห้องล่างซ้าย–ขวา · โค้งเบียดเข้า LV เป็นรูปตัว D ("D-shaped LV") ใน RV pressure overload (PAH / Massive PE)!',
    'Tricuspid valve': 'ลิ้นหัวใจกั้น RA → RV (3 leaflets) · เลื่อนต่ำลงไปใน RV ใน Ebstein anomaly (สัมพันธ์กับมารดาใช้ Lithium!)',
    'Mitral valve': 'ลิ้นหัวใจกั้น LA → LV (2 leaflets) · บน Echo PLAX เปิดเข้าหา IVS ในช่วง Diastole',
    'LV (donut)': 'ภาพตัดขวาง CMR Short-axis เห็นผนัง LV กลมหนาสม่ำเสมอเหมือนโดนัท (ใช้คำนวณ EF และดู LGE MI scar!)',
    'RV (crescent)': 'ภาพตัดขวาง CMR Short-axis เห็น RV เป็นรูปพระจันทร์เสี้ยวโอบด้านข้างของ LV',
    'Papillary muscles': 'กล้ามเนื้อยึดสายเอ็น Chordae tendineae ของ Mitral valve (Anterolateral & Posteromedial) อยู่ในโพรง LV',
    'Aortic valve / LVOT': 'ทางออกของหัวใจห้องล่างซ้าย (Left ventricular outflow tract) สู่ Aortic valve · แคบลงใน HOCM (SAM)!',
    'Left main (LM)': 'หลอดเลือดหัวใจหลักด้านซ้าย แตกเป็น LAD และ LCx · ตีบที่ LM หรือ Proximal LAD เรียก **"Widow maker"**!',
    'LAD': 'Left anterior descending a. วิ่งลงร่องหน้าหัวใจเลี้ยงผนังหน้า (Anterior wall) + 2/3 หน้าของ Septum + Apex (ให้แขนง Diagonal & Septal)',
    'LCx': 'Left circumflex a. อ้อมไปร่องซ้ายเลี้ยงผนังข้าง (Lateral wall) ผ่านแขนง Obtuse marginal (OM)',
    'RCA origin': 'หลอดเลือดหัวใจขวาโค้งรูปตัว C เลี้ยง RV, ผนังล่าง (Inferior wall), SA node (~60%) และ AV node (~85–90%) → อุดตันเกิด Inferior STEMI + Bradycardia/AV block!',
    'PDA (posterior interventricular)': 'แขนงเลี้ยง Inferior wall & 1/3 หลังของ Septum · ประมาณ 85% มาจาก RCA (Right-dominant circulation)',
    'Pericardium (post)': 'เยื่อหุ้มหัวใจด้านหลังเห็นเป็นเส้นขาวสว่างบน Echo PLAX · น้ำที่อยู่ **หน้า** Descending aorta = Pericardial effusion (หลัง Desc aorta = Pleural effusion!)',

    /* Abd & GI Structure Hover Tooltips (3-6-9 Rule, Valvulae vs Haustra, Mickey Mouse, Playboy Bunny, Morison, Seagull, Nutcracker, Couinaud, LI-RADS, Rigler) */
    'Liver shadow': 'เงาเนื้อทึบ RUQ · ตับแบ่งตามระบบ **Couinaud 8 segments** (I = Caudate, II–IV = Left lobe, V–VIII = Right lobe) โดยใช้ 3 Hepatic veins และ Portal vein เป็นตัวแบ่ง!',
    'Stomach gas': 'เงาลมในกระเพาะใต้กระบังลมซ้าย · ในท่ายืนจะเห็น Air-fluid level ปกติ',
    'Hepatic flexure': 'มุมลำไส้ใหญ่ฝั่งขวาใต้ตับ อยู่ต่ำกว่า Splenic flexure เล็กน้อย',
    'Splenic flexure': 'มุมลำไส้ใหญ่ฝั่งซ้ายใต้ยอดม้าม อยู่สูงกว่า Hepatic flexure เสมอ · เป็น Watershed area เสี่ยง Ischemic colitis!',
    'Transverse colon': 'ลำไส้ใหญ่ส่วนขวาง · ใช้ **กฎ "3-6-9"**: Small bowel ≤3 cm, Colon ≤6 cm, Cecum ≤9 cm (เกินนี้ = Dilated / Obstruction!)',
    'Ascending colon': 'ลำไส้ใหญ่ขาขึ้นอยู่ขอบขวา (Peripheral) · แยกจาก Small bowel ด้วย **Haustra** (รอยคอดหนาไม่พาดข้ามตลอดลำ) เทียบกับ **Valvulae conniventes** (เส้นบางถี่พาดข้าม 100% ใน Jejunum!)',
    'Descending colon': 'ลำไส้ใหญ่ขาลงอยู่ขอบซ้าย (Peripheral) · ไร้ Haustra เรียบเป็นท่อ = **"Lead-pipe colon"** ใน Ulcerative colitis!',
    'Psoas margin': 'ขอบกล้ามเนื้อ Psoas 2 ข้างกระดูกสันหลัง · ถ้าขอบหาย (Obliterated) ให้สงสัย Retroperitoneal fluid / Hemorrhage / Abscess!',
    'Properitoneal fat line': 'แถบไขมันสีดำข้างผนังท้องด้านนอก · หายหรือขุ่นเมื่อมี Peritonitis หรือ Flank abscess',
    'Subdiaphragmatic space': 'ช่องใต้กระบังลม · เห็นเสี้ยวลมดำ (**Pneumoperitoneum**) ชัดสุดในท่า Upright CXR · ส่วนท่านอนหงายดู **Rigler double-wall sign** (เห็นผนังลำไส้ทั้งด้านในและด้านนอก!)',
    'Air-fluid level in bowel': 'ระดับน้ำ-ลมในลำไส้ท่ายืน · พบ >3–5 ระดับความสูงต่างกันแบบขั้นบันได (Step-ladder) = **Mechanical SBO!**',
    'Esophagogastric junction': 'รอยต่อหลอดอาหาร-กระเพาะ · ตีบเรียบเป็นจะงอยนก **"Bird-beak sign"** = Achalasia · ตีบขรุขระแบบ **"Apple-core"** = Esophageal CA!',
    'Lesser curvature': 'ขอบโค้งเล็กของกระเพาะ · ตำแหน่งพบบ่อยของ Benign gastric ulcer (Hampton line + radiating smooth folds)',
    'D4 / DJ flexure (ligament of Treitz)': 'ปกติต้องอยู่ **ด้านซ้ายของกระดูกสันหลัง** ที่ระดับเดียวกับ Duodenal bulb/Pylorus · ถ้าข้ามมาขวาหรือต่ำกว่า = **Malrotation!**',
    'Jejunum (feathery)': 'อยู่ LUQ ผนังมี **Valvulae conniventes** หนาแน่นคล้ายขนนก (Feathery) แตกต่างจาก Ileum ที่เรียบกว่า',
    'Terminal ileum': 'ลำไส้เล็กส่วนปลายก่อนเข้า Cecum · ตำแหน่งโปรดของ **Crohn disease** ("Cobblestone + String sign") และ TB ลำไส้!',
    'Haustra': 'ถุงกระเปาะของลำไส้ใหญ่ ผนังคอดไม่ข้ามตลอดลำและห่างกว่า Valvulae conniventes ของลำไส้เล็ก',
    'CBD': 'ท่อน้ำดีใหญ่ปกติ ≤6 mm (เพิ่ม +1 mm/10 ปีหลังอายุ 60, หลังตัดถุงน้ำดี ≤10 mm) · โตคู่กับ Pancreatic duct = **"Double-duct sign"** (CA head of pancreas!)',
    'Ampulla of Vater': 'จุดรวมของ CBD และ Main pancreatic duct เปิดเข้าสู่ D2 ด้านใน',
    'Rt hepatic v.': '1 ใน 3 Hepatic veins ที่ไหลรวมเข้า IVC เป็นรูป **"Playboy bunny sign"** บน US ตับ (แบ่ง Couinaud segments ขวาหน้า/หลัง)',
    'Middle hepatic v.': 'เส้นแบ่งหลักระหว่าง Functional Right lobe กับ Left lobe ของตับ (Cantlie line: GB fossa → IVC)',
    'Lt hepatic v.': 'หลอดเลือดดำตับซ้าย แบ่ง Lateral (II, III) กับ Medial (IV) ของตับซ้าย',
    'Caudate lobe': 'Couinaud Segment I อยู่ระหว่าง IVC กับ Ligamentum venosum · มีเลือดดำระบายตรงเข้า IVC → ใน Budd-Chiari syndrome และ Cirrhosis จะ **โตเด่น (Hypertrophy)**!',
    'Portal v. (bright wall)': 'หลอดเลือดดำพอร์ทัลมีผนังขาวสว่าง (Echogenic wall) จากเนื้อเยื่อเกี่ยวพันรอบท่อ (ต่างจาก Hepatic veins ที่ผนังบางไม่สว่าง!)',
    'Celiac trunk (seagull)': 'แขนงแรกหน้า Aorta แตกเป็น Common hepatic a. + Splenic a. รูป **"Seagull sign"** (นกนางนวลกางปีก!)',
    'CBD (anterior to PV)': 'จุดสังเกต **"Mickey Mouse sign"** ที่ Porta hepatis: หน้ามิกกี้ = Portal vein, หูขวาหน้า = CBD, หูซ้ายหน้า = Hepatic artery!',
    'Hepatorenal recess (Morison)': 'แอ่งระหว่างตับขวาและไตขวา = จุดต่ำสุดในท่านอนหงาย (Most dependent recess) → เลือด/น้ำในท้องจะมาขังที่นี่เป็นที่แรกบน **FAST US!**',
    'Splenorenal recess': 'แอ่งระหว่างม้ามและไตซ้าย ตรวจหา Hemoperitoneum ฝั่ง LUQ ใน FAST US',
    'Celiac trunk': 'แตก 3 แฉก (Left gastric, Splenic, Common hepatic) เห็นเป็น **"Seagull sign"** บน CT และ US',
    'Lt renal v. (between SMA & aorta)': 'หลอดเลือดดำไตซ้ายลอดช่อง **Nutcracker** ระหว่าง SMA กับ Aorta (เหนือ D3) → ถ้าโดนหนีบเกิด Nutcracker syndrome (Hematuria + Lt varicocele)',
    'SMV (Rt ของ SMA)': 'ปกติ SMV ต้องอยู่ **ด้านขวา** ของ SMA เสมอ · ถ้ากลับข้างหรือพันเป็นเกลียว **"Whirlpool sign"** = **Midgut volvulus / Malrotation!**',
    'D3': 'Duodenum ส่วนที่ 3 วิ่งขวางลอดช่อง **Nutcracker** ระหว่าง SMA ด้านหน้า กับ Aorta ด้านหลัง (SMA syndrome หนีบตรงนี้!)',
    'Appendix': 'ไส้ติ่งปกติเส้นผ่านศูนย์กลาง ≤6 mm กดยุบได้ (US) · >6 mm + ผนังหนา + Appendicolith + Fat stranding = **Acute appendicitis!**',
    'Liver parenchyma': 'CT ตับ 4 ระยะ (**LI-RADS**): Pre → Arterial (30s) → Portovenous (70s) → Delayed (3m) · **HCC** = Arterial hyperenhancement + Washout + Capsule · **Hemangioma** = Peripheral nodular discontinuous enhancement + Centripetal fill-in!',
    'GDA': 'Gastroduodenal artery วิ่งด้านหลัง D1/D2 · แหล่งเลือดออกรุนแรงที่สุดของ **Posterior duodenal ulcer**!',

    /* Uro & Pelvis Structure Hover Tooltips (3 Ureteric Narrowings, Phlebolith vs Stone, Bosniak, Rim Sign, Nutcracker, PI-RADS, Uterus 3-Layer, Pouch of Douglas, Ureteric Jet) */
    'Rt kidney': 'ไตขวาอยู่ต่ำกว่าไตซ้าย ~1–2 cm เพราะตับกดอยู่ด้านบน (ระดับ T12–L3) · ปกติยาว **9–12 cm** (~3–3.5 vertebral bodies)',
    'Lt kidney': 'ไตซ้ายอยู่สูงกว่าไตขวาเล็กน้อย (ระดับ T11–L2) ชิดม้ามและหางตับอ่อน · หลอดเลือดดำไตซ้ายยาวกว่าไตขวา (ข้ามหน้า Aorta!)',
    'Rt psoas shadow': 'ขอบกล้ามเนื้อ Psoas 2 ข้างกระดูกสันหลัง · ถ้าขอบหาย (Obliterated) ให้สงสัย Retroperitoneal hematoma / Perinephric abscess!',
    'Lt psoas shadow': 'ขอบกล้ามเนื้อ Psoas ซ้าย · แนวท่อไตจะวิ่งขนานและเฉียงเข้าด้านในตามขอบกล้ามเนื้อนี้',
    'Urinary bladder (perivesical fat)': 'กระเพาะปัสสาวะล้อมด้วยแถบไขมัน Perivesical fat บาง ๆ · แตกแบบ Extraperitoneal เห็น **"Molar tooth sign"**!',
    'PUJ': '**จุดตีบที่ 1 ของท่อไต** (Pelviureteric junction) · ตำแหน่งพบบ่อยของนิ่วอุดตันและ Congenital PUJ obstruction!',
    'Ureter course (over transverse processes)': 'แนวท่อไตปกติวิ่งพาดผ่านปลาย **Transverse processes ของ L2–L5** → ใช้แยกนิ่วในท่อไตออกจากหินปูนอื่นบน Plain KUB!',
    'Pelvic brim / SI joint': '**จุดตีบที่ 2 ของท่อไต** จุดที่ท่อไตข้าม Common iliac vessels หน้า SI joint (ตำแหน่งนิ่วติดบ่อยมาก!)',
    'VUJ': '**จุดตีบที่ 3 (แคบที่สุด!)** ของท่อไต (Vesicoureteric junction) · ตำแหน่งที่นิ่วท่อไตติดบ่อยที่สุด (~60–70%)!',
    'Phlebolith zone': 'หินปูนในหลอดเลือดดำอุ้งเชิงกราน (Benign): **กลม ขอบเรียบ มีจุดใสตรงกลาง (Lucent center)** อยู่ต่ำกว่าเส้น Interischial line (แยกจาก VUJ stone ที่มักขรุขระและไม่มีรูตรงกลาง!)',
    'Minor calyx (cupped)': 'กรวยไตเล็กปกติเว้าคมเป็นรูปถ้วย (Cupped / Sharp fornices) · ถ้าป้านทู่ (Blunting / Clubbing) = **Hydronephrosis** หรือ Papillary necrosis!',
    'Renal pelvis': 'กรวยไตส่วนกลางรับน้ำปัสสาวะจาก Major calyces · ถ้าเห็นเงาแหว่ง (Filling defect) ในผู้สูงอายุปัสสาวะเป็นเลือด = นึกถึง **TCC (Urothelial CA)** หรือ Radiolucent uric acid stone!',
    'Prostatic urethra': 'ท่อปัสสาวะส่วนที่วิ่งผ่านต่อมลูกหมาก (Posterior urethra) · โป่งโตเป็น **"Keyhole sign"** ในเด็กชายที่เป็น Posterior urethral valve (PUV)!',
    'Membranous urethra': 'ส่วนที่สั้นและแคบที่สุด ลอดผ่าน Urogenital diaphragm · **ฉีกขาดบ่อยที่สุดใน Pelvic fracture!** (ห้ามใส่ Foley ถ้ามีเลือดออกปลายท่อ → ทำ RGU ก่อน!)',
    'Bulbar urethra': 'ท่อปัสสาวะส่วนโค้งใต้กระดูกหัวหน่าว (Anterior urethra) · บาดเจ็บบ่อยที่สุดใน **Straddle injury** (ตกคร่อมรั้ว/จักรยาน)!',
    'Renal cortex': 'เนื้อไตชั้นนอกบน US ปกติ Isoechoic หรือ Hypoechoic กว่าตับขวาเล็กน้อย · ถ้าสว่างกว่าตับ = **Medical renal disease / CKD!**',
    'Renal medulla (pyramid)': 'ปิรามิดเนื้อไตสีเข้ม (Hypoechoic) เรียงตัวรอบ Renal sinus · เห็นขาวสว่างรอบขอบ = Medullary nephrocalcinosis!',
    'Renal sinus (fat, bright)': 'ไขมันและท่อไตกลางไต เห็นเป็นวงขาวสว่าง (Echogenic) บน US · ถ้าแยกออกเป็นถุงน้ำดำเชื่อมต่อกัน (**Bear-paw sign**) = **Hydronephrosis!**',
    'Kidney length': 'ความยาวไตปกติในผู้ใหญ่ **9–12 cm** (ต่างกัน 2 ข้างไม่เกิน 2 cm) · ไตเล็ก <9 cm + Cortex บางสว่าง = CKD; ไตโต >13 cm = Hydronephrosis / ADPKD / Pyelo!',
    'Morison pouch': 'แอ่งระหว่างตับขวาและไตขวา (Hepatorenal recess) · จุดแรกที่เลือด/น้ำมาขังในท่านอนหงายบน **FAST US!**',
    'Bladder (anechoic)': 'กระเพาะปัสสาวะเต็มน้ำเห็นสีดำสนิท (Anechoic) พร้อม Posterior acoustic enhancement · ใช้เป็น Acoustic window ดูต่อมลูกหมาก/มดลูก/รังไข่!',
    'Prostate': 'ต่อมลูกหมากปกติปริมาตร <30 mL · โตดันพื้นกระเพาะปัสสาวะ + ปัสสาวะเหลือค้าง (PVR >50–100 mL) = **BPH!**',
    'Ureteric jet (Doppler)': 'ลำน้ำปัสสาวะพุ่งจาก VUJ เข้ากระเพาะปัสสาวะเห็นสีสดบน Color Doppler · **ถ้าหายไปข้างเดียว** สงสัยนิ่วอุดตันท่อไตฝั่งนั้น!',
    'Rt renal a. (behind IVC)': 'หลอดเลือดแดงไตขวาวิ่งยาว **ลอดด้านหลัง IVC** จาก Aorta ไปไตขวา (จุดสอบ Anatomy ยอดฮิต!)',
    'Lt renal v. (ข้ามหน้า aorta ใต้ SMA)': 'หลอดเลือดดำไตซ้ายวิ่งยาว **ข้ามด้านหน้า Aorta ใต้ SMA** · ถ้าโดนหนีบ = **Nutcracker syndrome** (Hematuria + ปวดเอวซ้าย + Left varicocele)!',
    'Perirenal fat / Gerota fascia': 'ชั้นไขมันรอบไตหุ้มด้วย Gerota fascia · ถ้าไขมันขุ่นเป็นเส้น (Perinephric fat stranding) = การอักเสบ/อุดตันเฉียบพลัน (Stone / Pyelonephritis)!',
    'Ureter (soft tissue dot near psoas)': 'NCCT KUB (Non-contrast) = **Gold standard** หานิ่วไต-ท่อไต (ไว ~98%, เห็นแม้ Uric acid stone!) · นิ่วในท่อไตจะมี **"Soft-tissue rim sign"** (ผนังท่อไตบวมล้อมรอบ) แยกจาก Phlebolith ที่มี Comet-tail sign!',
    'Peripheral zone (T2 ขาว)': 'โซนด้านหลังของต่อมลูกหมาก (70% ของเนื้อต่อม) ปกติ **สว่างขาวบน MRI T2** · เป็นจุดเกิด **Prostate cancer ~70–75%** → เห็นเป็นก้อนสีดำ (T2-hypointense) + Restricted DWI (**PI-RADS**)!',
    'Transition zone': 'โซนรอบท่อปัสสาวะกลางต่อมลูกหมาก (5–10%) · เป็นจุดเกิดหลักของ **BPH** (โตเป็นก้อนกลมขอบชัด "Organized chaos")!',
    'Central zone': 'โซนรูปสามเหลี่ยมด้านบนฐานต่อมลูกหมาก ล้อมรอบ Ejaculatory ducts (เกิดมะเร็งน้อย <5%)',
    'Neurovascular bundle': 'มัดเส้นประสาทและหลอดเลือดเลี้ยงการแข็งตัว อยู่ที่ตำแหน่ง **5 และ 7 นาฬิกา** ด้านหลังข้างต่อมลูกหมาก · ประเมินบน MRI เพื่อดู Extracapsular extension (ECE)!',
    'Endometrium (ขาว)': 'ชั้นในสุดของโพรงมดลูก เห็นเป็นแถบ **ขาวสว่างบน MRI T2** และเส้นขาวสว่างบน US (ความหนาเปลี่ยนตามรอบเดือน; หลังหมดประจำเดือนต้อง ≤4–5 mm!)',
    'Junctional zone (ดำ)': 'ชั้นกล้ามเนื้อมดลูกส่วนในสุด เห็นเป็นแถบ **สีดำสนิทบน MRI T2** · ปกติหนา ≤8–12 mm · ถ้าหนา >12 mm + จุดขาวเล็ก ๆ = **Adenomyosis!**',
    'Myometrium': 'ชั้นกล้ามเนื้อมดลูกส่วนนอก สีเทากลางบน MRI T2 · เป็นตำแหน่งเกิด **Uterine leiomyoma (Fibroid)** ซึ่งจะเห็นเป็นก้อนกลมขอบชัด **สีดำ (T2-dark)!**',
    'Ovary (follicles)': 'รังไข่เห็นเป็นวงรีที่มีถุงฟองไข่ (Follicles) ขาวสว่างบน T2 / ดำบน US · ถ้าบวมโต + Follicles โดนเบียดเรียงขอบนอก (**String of pearls**) + ไร้ Doppler = **Ovarian torsion!**',
    'Ovary with follicles': 'รังไข่ปกติบน TVUS เห็น Follicles กลมดำหลายใบ · **PCOS** = ≥12–20 follicles เรียงรอบนอก ("String of pearls") แต่มี Doppler flow ปกติ ต่างจาก Ovarian torsion!',
    'Endometrial stripe': 'แถบเยื่อบุโพรงมดลูกขาวสว่างกลางมดลูกบน TVUS · ถ้าหญิงวัยเจริญพันธุ์ β-hCG สูงแต่มดลูกว่าง (Empty uterus) + มีก้อนข้างรังไข่ = **Ectopic pregnancy!**',
    'Pouch of Douglas': 'แอ่ง Rectouterine pouch หลังมดลูก/ช่องคลอด = จุดต่ำสุดของอุ้งเชิงกรานหญิง · เห็นน้ำดำ (Free fluid / Hemoperitoneum) + Adnexal mass = **Ruptured ectopic pregnancy!**',
    // --- LIMBS & JOINTS HIGH-YIELD TOOLTIPS ---
    'Acromion': 'ปลายด้านนอกของ Scapular spine สร้างหลังคาข้อไหล่ (Subacromial space) และต่อกับกระดูกไหปลาร้าที่ AC joint',
    'AC joint': 'ข้อ Acromioclavicular ปกติช่องกว้าง ≤5–7 mm และขอบล่างไหปลาร้าต้องตรงระดับขอบล่าง Acromion · ถ้ายกสูง = **AC separation (Rockwood)!**',
    'Coracoid process': 'จะงอยด้านหน้าของกระดูกสะบัก · จุดอ้างอิงสำคัญ: ใน **Anterior shoulder dislocation** หัวกระดูกจะหลุดมาอยู่ใต้ Coracoid (**Subcoracoid**)!',
    'Glenoid fossa': 'เบ้ากระดูกสะบักที่ตื้นมาก (อาศัย Labrum ช่วยโอบ) · บน Y-view หัวกระดูกต้นแขนต้องสวมตรงกลางเบ้า (จุดตัดตัว Y) เป๊ะ!',
    'Greater tubercle': 'ปุ่มด้านนอกของหัวกระดูกต้นแขน (ที่เกาะ Supraspinatus/Infraspinatus/Teres minor) · เห็นชัดด้านข้างในท่า External rotation; หายไปดูกลมเป็นหลอดไฟ (**Light-bulb sign**) ใน Posterior dislocation!',
    'Surgical neck': 'คอคอดใต้ปุ่มกระดูกต้นแขน จุดหักบ่อยที่สุดของ Proximal humerus · ระวังอันตรายต่อ **Axillary nerve** (ชาบริเวณ Deltoid badge + กางแขนไม่ได้)!',
    'Supraspinatus tendon': 'เส้นเอ็นที่ฉีกขาดบ่อยที่สุดของ Rotator cuff (Critical zone ห่าง Greater tubercle ~1 cm) · MRI T2 FS ปกติดำสนิท ถ้ามีเส้นน้ำขาวพาดผ่านเต็มความหนา = **Full-thickness tear!**',
    'Glenoid labrum (sup)': 'กระดูกอ่อนวงแหวนขอบเบ้าข้อไหล่ · ขอบบน (Superior labrum) ฉีก = **SLAP tear**, ขอบล่างหน้าฉีกจากไหล่หลุด = **Bankart lesion!**',
    'Anterior fat pad': 'ถุงไขมันหน้าข้อศอก ปกติแบนเรียบติดขอบกระดูก · ถ้าถูกน้ำ/เลือดในข้อดันยกขึ้นเป็นรูปใบเรือ (**Sail sign**) = มี Joint effusion (Occult fracture)!',
    'Posterior fat pad (ปกติไม่เห็น)': 'ซ่อนอยู่ใน Olecranon fossa จึง **ไม่ควรเห็นในคนปกติ!** ถ้าเห็นเงาไขมันดำด้านหลังแม้ไม่เห็นเส้นหัก = **Occult fracture** (ผู้ใหญ่ = Radial head, เด็ก = Supracondylar)!',
    'Anterior humeral line': 'เส้นตรงลากตามขอบหน้ากระดูก Humerus ลงมา · ปกติต้องผ่า **1/3 กลางของ Capitellum** · ถ้าผ่าด้านหน้า (พลาด Capitellum) = **Extension-type Supracondylar fx!**',
    'Radiocapitellar line': 'เส้นตรงลากผ่านแกนกลางคอและหัวกระดูก Radius · **ทุกมุมมองต้องชี้ตรงกลาง Capitellum เสมอ!** ถ้าชี้พลาด = Radial head dislocation (**Monteggia fx**)!',
    'Gilula arcs 1–3': 'แนวโค้งเรียบ 3 เส้นของกระดูกข้อมือ (Arc 1 ขอบล่าง S-L-T · Arc 2 ขอบบน S-L-T · Arc 3 ขอบล่าง Capitate-Hamate) · ถ้าเส้นหัก/สะดุด = **Carpal dislocation / Ligament tear!**',
    'Lunate (cup)': 'บน Wrist lateral ต้องเรียงซ้อนตรงเป็น **"Apple (Capitate) in a Cup (Lunate) on a Saucer (Radius)"** · ถ้า Lunate คว่ำเอียงไปด้าน Volar = **Spilled teacup sign (Lunate dislocation)!**',
    'Pronator fat stripe': 'แถบไขมันบางด้าน Volar หน้า Distal radius · ถ้าบวมโค้งนูนหรือหายไป = สัญญาณแฝงของ Occult distal radius fracture!',
    'Scaphoid waist': 'เอวกระดูก Scaphoid หักบ่อยที่สุดจากล้มเอามือยัน (FOOSH) + กดเจ็บ Anatomical snuffbox · เลือดเลี้ยงเข้าจากด้าน Distal → หักที่ Waist/Proximal pole เสี่ยง **AVN & Nonunion!**',
    '5th MC neck': 'คอกระดูกฝ่ามือนิ้วก้อย · จุดเกิด **Boxer fracture** (ต่อยกำแพง → หัวกระดูกงุ้มลงด้าน Volar)!',
    'Iliopectineal line (anterior column)': 'แนวโค้งต่อเนื่องขอบในของ Ilium → Superior pubic ramus แสดงความสมบูรณ์ของ **Anterior column** ของ Acetabulum/Pelvis!',
    'Ilioischial line (posterior column)': 'แนวเส้นขอบในของ Ischium แสดงความสมบูรณ์ของ **Posterior column** ของ Acetabulum!',
    'Shenton line': 'แนวโค้งเรียบต่อเนื่องจากขอบล่างของ Superior pubic ramus → ขอบล่างด้านในของ Femoral neck · **ถ้าโค้งสะดุด/ขาด** = Femoral neck fx, Hip dislocation หรือ DDH!',
    'Klein line (sup. neck)': 'เส้นตรงลากแนบขอบบนของ Femoral neck ขึ้นไปบน Hip AP · ปกติต้อง **เฉือนตัดผ่านส่วนบนของ Femoral epiphysis** · ถ้าไม่เฉือน (หัวกระดูกเลื่อนหลุดลงในเหมือนไอศกรีมตกโคน) = **SCFE!**',
    'Suprapatellar pouch': 'ถุงน้ำข้อเข่าเหนือกระดูกสะบ้า ปกติหนา <5–10 mm · ถ้าโป่งกว้าง + มีเส้นระดับชั้นไขมันลอยเหนือเลือด (**Lipohemarthrosis**) บน Cross-table lateral = **Intra-articular fracture!**',
    'Tibial spines (intercondylar eminence)': 'ปุ่มแหลมคู่กลางกระดูก Tibia เป็นจุดเกาะของ ACL/PCL · ถ้าหักดึงหลุด (Avulsion) ในเด็ก/วัยรุ่น = เทียบเท่า **ACL injury!**',
    'Medial joint space': 'ช่องข้อเข่าด้านใน รับน้ำหนักหลักจึงแคบลงก่อนเพื่อนใน **Osteoarthritis (LOSS: Loss of space, Osteophyte, Subchondral sclerosis & cysts)!**',
    'ACL (taut, oblique)': 'เอ็นไขว้หน้าบน MRI Sagittal ปกติตึงเฉียงสีดำสนิท **ขนานกับ Blumensaat line** · ถ้าขาดจะเห็นเป็นเส้นหยัก/ขาดหาย + Bone bruise ที่ Lat femoral condyle & Post-lat tibia (**Kissing contusion**)!',
    'PCL (curved dark)': 'เอ็นไขว้หลังบน MRI Sagittal เห็นเป็นแถบสีดำหนาโค้งมนคล้ายไม้ฮอกกี้ · ถ้าเห็นเส้นดำซ้อนใต้ PCL (**Double PCL sign**) = **Bucket-handle meniscal tear!**',
    'Posterior horn medial meniscus': 'เขากระดูกอ่อนหมอนรองเข่าด้านหลังใน เห็นเป็นสามเหลี่ยมสีดำคมบน MRI · ฉีกขาดบ่อยที่สุด เห็นเป็นเส้นขาวสว่าง (Linear high signal) ลากแตะผิวข้อ!',
    'Blumensaat line': 'เส้นหลังคาของ Intercondylar notch · ACL ปกติต้องวางตัวตึงขนานกับเส้นนี้เป๊ะ!',
    'Tibiofibular clear space': 'ช่องว่างระหว่าง Tibia กับ Fibula เหนือข้อเท้า ปกติ **<5–6 mm** · ถ้ากว้างออก = **Syndesmosis injury (Weber C / Maisonneuve fx)!**',
    'Medial clear space': 'ช่องข้อระหว่าง Medial malleolus กับ Talus ปกติ **≤4 mm** และกว้างเท่าช่องบน Talar dome · ถ้ากว้าง >4–5 mm = **Deltoid ligament tear (Unstable ankle)!**',
    'Kager\'s (pre-Achilles) fat pad': 'สามเหลี่ยมไขมันดำโปร่งหน้าเอ็นร้อยหวาย · ถ้าขุ่นทึบ/ขอบบิดเบี้ยว = **Achilles tendon rupture** หรือข้อเท้าบวมเลือด!',
    'Base 5th MT': 'ฐานกระดูกฝ่าเท้าที่ 5 · แยก **Avulsion fx** (ปลาย Tuberosity จาก Peroneus brevis, หายดี) vs **Jones fx** (เส้นหักขวางที่ Metadiaphyseal junction ห่างฐาน ~1.5 cm, เลือดเลี้ยงน้อย → เสี่ยง **Nonunion!**)',
    'Lisfranc (TMT) joint': 'ข้อต่อ Tarsometatarsal · กฎเหล็ก Foot AP: **ขอบในของ 2nd MT base ต้องตรงแนวเดียวกับขอบในของ Middle cuneiform!** ถ้าเยื้องหรือมีช่องห่าง 1st–2nd MT + Fleck sign = **Lisfranc injury!**',
    'Böhler angle': 'มุมที่เกิดจากเส้นลากยอดหน้า–ยอดกลาง–ยอดหลังของ Calcaneus ปกติ **20–40°** · ถ้าแบนลง **<20°** = **Calcaneal compression fracture** (ตกจากที่สูง → อย่าลืมตรวจ L-spine fx ร่วมด้วย!)',
    'Superficial femoral a.': 'หลอดเลือดแดงต้นขาหลัก วิ่งลอด **Adductor (Hunter) canal** ซึ่งพังผืดกดเบียดง่าย = **ตำแหน่งเกิด PAD / Atherosclerotic occlusion บ่อยที่สุดในขา!**',
    'Medial circumflex femoral a.': 'หลอดเลือดหลักที่เลี้ยง **Femoral head** · หักที่ Femoral neck (Intracapsular) ทำลายแขนงนี้ → เสี่ยง **Avascular necrosis (AVN)!**'
  };

  function getStructTip(item) {
    if (!item) return '';
    if (item.tip && item.tip.length > 22) return item.tip;
    const extra = STRUCT_NOTES[item.name] || '';
    if (item.tip && extra) return item.tip + ' · ' + extra;
    return extra || item.tip || '';
  }

  /* Vivid, Unmistakable Color-Highlighted Pathology Overlays for ALL 25 Neuro Lesions! */
  function renderDetailedLesionOverlay(lesion, view) {
    if (!lesion || !view) return '';
    const pt = lesion.pin[view.id];
    const x = pt ? pt[0] : 50;
    const y = pt ? pt[1] : 50;
    const id = lesion.id;

    // Color-coded highlight badge helper (auto-sized + XML-escaped so text never clips!)
    const tag = (tx, ty, label, col) => {
      const safe = String(label).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const w = Math.max(30, String(label).length * 1.62 + 4.8);
      return `
      <g pointer-events="none">
        <rect x="${(tx - w / 2).toFixed(1)}" y="${(ty - 3.6).toFixed(1)}" width="${w.toFixed(1)}" height="6.2" rx="3.1" fill="#090d1a" fill-opacity="0.9" stroke="${col}" stroke-width="0.6"/>
        <text x="${tx.toFixed(1)}" y="${(ty + 0.5).toFixed(1)}" text-anchor="middle" fill="${col}" font-size="2.45" font-weight="800">${safe}</text>
      </g>`;
    };

    if (id === 'edh') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Vivid Crimson-Amber Biconvex LENS compressing right hemisphere + Midline Shift arrow! -->
        <path d="M16,22 C31,29 31,49 16,56 C12,47 12,31 16,22 Z" fill="#ef4444" fill-opacity="0.78" stroke="#fde047" stroke-width="1.2"/>
        <path d="M34,42 L48,42 M44,39 L48,42 L44,45" fill="none" stroke="#fde047" stroke-width="1.3" stroke-linecap="round"/>
        ${tag(26, 17, 'EDH · BICONVEX LENS', '#fde047')}
      </g>`;
    }
    if (id === 'sdh') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Long Bright Orange-Red CRESCENT hugging entire hemisphere crossing sutures! -->
        <path d="M24,16 C12,30 11,64 25,82 C19,64 20,34 29,21 Z" fill="#f97316" fill-opacity="0.82" stroke="#fde047" stroke-width="1.1"/>
        <path d="M30,50 L46,50 M42,47 L46,50 L42,53" fill="none" stroke="#fde047" stroke-width="1.2" stroke-linecap="round"/>
        ${tag(26, 13, 'SDH · CRESCENT', '#fb923c')}
      </g>`;
    }
    if (id === 'sah') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Bright Glowing Gold-Crimson STAR filling Suprasellar Cistern + Sylvian Fissures! -->
        <path d="M50,33 C53,40 60,40 65,44 C59,48 58,53 60,58 C54,54 46,54 40,58 C42,53 41,48 35,44 C40,40 47,40 50,33 Z" fill="#ef4444" fill-opacity="0.85" stroke="#fde047" stroke-width="1.2"/>
        <path d="M22,42 Q31,44 37,44 M78,42 Q69,44 63,44" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
        ${tag(50, 29, 'SAH · STAR CISTERN', '#fde047')}
      </g>`;
    }
    if (id === 'ich') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Vivid Crimson Hematoma in Putamen + Surrounding Purple Edema Halo! -->
        <circle cx="31" cy="49" r="10.5" fill="#a855f7" fill-opacity="0.32" stroke="#c084fc" stroke-width="0.8" stroke-dasharray="2 1.5"/>
        <ellipse cx="31" cy="49" rx="6.8" ry="8.2" fill="#ef4444" fill-opacity="0.88" stroke="#fde047" stroke-width="1.1"/>
        ${tag(26, 33, 'PUTAMEN ICH', '#fde047')}
      </g>`;
    }
    if (id === 'ivh') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Crimson Blood Layering inside Occipital Horns / LV! -->
        <path d="M40,58 L47,58 L46,69 L39,69 Z M53,58 L60,58 L61,69 L54,69 Z" fill="#ef4444" fill-opacity="0.85" stroke="#fde047" stroke-width="1"/>
        <line x1="39" y1="58" x2="47" y2="58" stroke="#ffffff" stroke-width="0.8"/>
        ${tag(50, 77, 'IVH · BLOOD LEVEL', '#fde047')}
      </g>`;
    }
    if (id === 'mca_inf' || id === 'dwi_inf') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Vivid Violet-Amber Wedge Infarct in MCA Territory + Loss of Insular Ribbon! -->
        <path d="M18,32 C14,44 16,60 24,68 L36,56 L35,38 Z" fill="#a855f7" fill-opacity="0.62" stroke="#fde047" stroke-width="1.2" stroke-dasharray="2.5 1.5"/>
        <line x1="25" y1="45" x2="34" y2="45" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round"/>
        ${tag(26, 26, id === 'dwi_inf' ? 'DWI RESTRICTED' : 'MCA INFARCT', '#fde047')}
      </g>`;
    }
    if (id === 'lacunar') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <circle cx="38" cy="55" r="4.2" fill="#a855f7" fill-opacity="0.85" stroke="#fde047" stroke-width="1.1"/>
        ${tag(38, 63, 'LACUNAR (POST IC)', '#fde047')}
      </g>`;
    }
    if (id === 'herniation') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Mass Effect + Curved Shifted Midline Arrow >5mm! -->
        <ellipse cx="26" cy="36" rx="9" ry="11" fill="#ef4444" fill-opacity="0.65" stroke="#fde047" stroke-width="1.1"/>
        <path d="M50,18 Q58,38 50,62" fill="none" stroke="#fde047" stroke-width="1.8" stroke-dasharray="2.5 1.5"/>
        <path d="M38,36 L55,36 M51,33 L55,36 L51,39" fill="none" stroke="#fde047" stroke-width="1.4" stroke-linecap="round"/>
        ${tag(52, 24, 'MIDLINE SHIFT >5mm', '#fde047')}
      </g>`;
    }
    if (id === 'hydro') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Ballooned Dilated Lateral Ventricles (Glowing Electric Cyan-Violet!) -->
        <ellipse cx="42" cy="49" rx="7.5" ry="19" fill="#38bdf8" fill-opacity="0.58" stroke="#fde047" stroke-width="1.2"/>
        <ellipse cx="58" cy="49" rx="7.5" ry="19" fill="#38bdf8" fill-opacity="0.58" stroke="#fde047" stroke-width="1.2"/>
        ${tag(50, 24, 'BALLOONED LV', '#fde047')}
      </g>`;
    }
    if (id === 'abscess' || id === 'toxo') {
      const rings = id === 'toxo'
        ? [[30, 48, 5.2], [35, 37, 3.8], [67, 50, 4.4]]
        : [[30, 32, 7.2]];
      return `<g class="rd-lesion-pulse" pointer-events="none">
        ${rings.map(([rx, ry, r]) => `
          <circle cx="${rx}" cy="${ry}" r="${r + 3.2}" fill="#a855f7" fill-opacity="0.28"/>
          <circle cx="${rx}" cy="${ry}" r="${r}" fill="#fde047" fill-opacity="0.55" stroke="#ef4444" stroke-width="1.5"/>
        `).join('')}
        ${tag(32, 21, id === 'toxo' ? 'MULTIPLE RINGS' : 'SMOOTH RING ABSCESS', '#fde047')}
      </g>`;
    }
    if (id === 'gbm') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Irregular Thick Ring Butterfly GBM Crossing Corpus Callosum! -->
        <ellipse cx="50" cy="31" rx="18" ry="10.5" fill="#a855f7" fill-opacity="0.32"/>
        <path d="M35,28 C37,22 45,24 50,28 C55,24 63,22 65,28 C66,35 58,39 50,35 C42,39 34,35 35,28 Z" fill="#1e1b4b" fill-opacity="0.82" stroke="#ef4444" stroke-width="2.1"/>
        ${tag(50, 17, 'BUTTERFLY GBM', '#fde047')}
      </g>`;
    }
    if (id === 'mening') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Extra-Axial Dural-Based Round Mass + Dural Tail! -->
        <path d="M18,22 Q14,32 18,44" fill="none" stroke="#fde047" stroke-width="2" stroke-linecap="round"/>
        <path d="M17,26 C27,25 28,39 17,39 Z" fill="#f97316" fill-opacity="0.88" stroke="#fde047" stroke-width="1.1"/>
        ${tag(27, 20, 'DURAL TAIL MASS', '#fde047')}
      </g>`;
    }
    if (id === 'schwann') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Ice-Cream Cone CPA Mass Extending into IAC! -->
        <path d="M21,49 L32,45 C36,44 37,52 33,53 L21,50 Z" fill="#f97316" fill-opacity="0.88" stroke="#fde047" stroke-width="1.1"/>
        ${tag(30, 38, 'ICE-CREAM CONE CPA', '#fde047')}
      </g>`;
    }
    if (id === 'pit_adenoma') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Figure-of-8 / Snowman Pituitary Macroadenoma Elevating Optic Chiasm! -->
        <circle cx="41" cy="62" r="4.6" fill="#ef4444" fill-opacity="0.88" stroke="#fde047" stroke-width="1"/>
        <circle cx="41" cy="54.5" r="5.2" fill="#f97316" fill-opacity="0.88" stroke="#fde047" stroke-width="1"/>
        ${tag(41, 45, 'SNOWMAN PITUITARY', '#fde047')}
      </g>`;
    }
    if (id === 'ms') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Dawson Fingers: Ovoid Bright Plaques Perpendicular to Lateral Ventricles! -->
        <ellipse cx="37" cy="40" rx="4.2" ry="1.8" transform="rotate(-18 37 40)" fill="#fde047" stroke="#ef4444" stroke-width="0.7"/>
        <ellipse cx="36" cy="49" rx="4.5" ry="1.9" fill="#fde047" stroke="#ef4444" stroke-width="0.7"/>
        <ellipse cx="37" cy="58" rx="4.2" ry="1.8" transform="rotate(18 37 58)" fill="#fde047" stroke="#ef4444" stroke-width="0.7"/>
        <ellipse cx="63" cy="45" rx="4.2" ry="1.8" transform="rotate(12 63 45)" fill="#fde047" stroke="#ef4444" stroke-width="0.7"/>
        ${tag(34, 32, 'DAWSON FINGERS', '#fde047')}
      </g>`;
    }
    if (id === 'dai') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Punctate Microbleeds at Corpus Callosum & GM-WM Junction! -->
        ${[[44,33],[50,32],[58,34],[36,24],[66,26],[53,58]].map(([dx, dy]) => `<circle cx="${dx}" cy="${dy}" r="2.1" fill="#ef4444" stroke="#fde047" stroke-width="0.7"/>`).join('')}
        ${tag(50, 22, 'DAI MICROBLEEDS', '#fde047')}
      </g>`;
    }
    if (id === 'aneurysm') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Bright Glowing Berry Outpouching at AComm! -->
        <circle cx="50" cy="30" r="4.8" fill="#ef4444" fill-opacity="0.9" stroke="#fde047" stroke-width="1.3"/>
        ${tag(50, 21, 'BERRY ANEURYSM', '#fde047')}
      </g>`;
    }
    if (id === 'avm') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Tangled Vascular Nidus + Early Draining Vein! -->
        <circle cx="56" cy="38" r="8" fill="#ef4444" fill-opacity="0.45" stroke="#fde047" stroke-width="1.1" stroke-dasharray="2 1.2"/>
        <path d="M50,38 Q56,31 62,38 Q56,45 50,38 M52,34 Q58,41 60,34" fill="none" stroke="#fde047" stroke-width="1.4"/>
        ${tag(56, 25, 'AVM NIDUS', '#fde047')}
      </g>`;
    }
    if (id === 'cvt') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Thrombus Gap / Filling Defect in Superior Sagittal Sinus! -->
        <path d="M35,16 C45,11 58,11 68,16" fill="none" stroke="#ef4444" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="3 2"/>
        ${tag(50, 24, 'CVT · NO FLOW SSS', '#fde047')}
      </g>`;
    }
    if (id === 'skullfx') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Sharp Dark Linear Fracture Line Crossing Skull Table! -->
        <path d="M22,19 L34,25 L29,31" fill="none" stroke="#ef4444" stroke-width="2.1" stroke-linecap="round"/>
        <path d="M22,19 L34,25 L29,31" fill="none" stroke="#fde047" stroke-width="0.9" stroke-linecap="round"/>
        ${tag(34, 15, 'LINEAR FRACTURE', '#fde047')}
      </g>`;
    }
    if (id === 'chiari') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Pointed Peg-Like Cerebellar Tonsil Herniating Below Foramen Magnum! -->
        <line x1="48" y1="81" x2="72" y2="81" stroke="#38bdf8" stroke-width="1" stroke-dasharray="2 1.5"/>
        <path d="M60,79 L65,80 L61,91 Q58,85 60,79 Z" fill="#ef4444" fill-opacity="0.9" stroke="#fde047" stroke-width="1.1"/>
        ${tag(73, 88, 'TONSIL >5mm BELOW', '#fde047')}
      </g>`;
    }
    if (id === 'huntington') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Box-Car Dilated Frontal Horns from Caudate Atrophy! -->
        <rect x="36" y="29" width="12.5" height="14" rx="2.5" fill="#a855f7" fill-opacity="0.55" stroke="#fde047" stroke-width="1.2"/>
        <rect x="51.5" y="29" width="12.5" height="14" rx="2.5" fill="#a855f7" fill-opacity="0.55" stroke="#fde047" stroke-width="1.2"/>
        ${tag(50, 23, 'BOX-CAR VENTRICLES', '#fde047')}
      </g>`;
    }

    /* ========================================================================
     * ALL 19 SPINE LESIONS — Vivid Color-Highlighted Pathology Overlays!
     * ======================================================================== */
    if (id === 'jefferson') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- C1 Lateral Masses Splayed Outward Beyond C2 Lateral Borders (>7mm Overhang!) -->
        <rect x="13.5" y="34" width="12" height="18" rx="3.5" fill="#ef4444" fill-opacity="0.72" stroke="#fde047" stroke-width="1.1"/>
        <rect x="74.5" y="34" width="12" height="18" rx="3.5" fill="#ef4444" fill-opacity="0.72" stroke="#fde047" stroke-width="1.1"/>
        <line x1="25" y1="32" x2="25" y2="62" stroke="#fde047" stroke-width="0.85" stroke-dasharray="2 1.4"/>
        <line x1="75" y1="32" x2="75" y2="62" stroke="#fde047" stroke-width="0.85" stroke-dasharray="2 1.4"/>
        <path d="M24,43 L11,43 M14,40 L11,43 L14,46 M76,43 L89,43 M86,40 L89,43 L86,46" fill="none" stroke="#fde047" stroke-width="1.35" stroke-linecap="round"/>
        ${tag(50, 22, 'JEFFERSON · >7mm SPREAD', '#fde047')}
      </g>`;
    }
    if (id === 'odontoid') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Vivid Jagged Type II Fracture Across Base of Dens! -->
        <ellipse cx="50" cy="54" rx="10" ry="4.2" fill="#ef4444" fill-opacity="0.45"/>
        <path d="M41.5,54 L46,52.5 L50,55.5 L54,52.5 L58.5,54" fill="none" stroke="#ef4444" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M41.5,54 L46,52.5 L50,55.5 L54,52.5 L58.5,54" fill="none" stroke="#fde047" stroke-width="1.05" stroke-linecap="round"/>
        ${tag(50, 22, 'TYPE II DENS FRACTURE', '#fde047')}
      </g>`;
    }
    if (id === 'hangman') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Bilateral C2 Pars/Pedicle Fracture + Anterolisthesis C2 on C3! -->
        <path d="M48,19 L52.5,24.5 L49,29.5" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M48,19 L52.5,24.5 L49,29.5" fill="none" stroke="#fde047" stroke-width="1.05" stroke-linecap="round"/>
        <rect x="27" y="19.5" width="15" height="9" rx="2.6" fill="#ef4444" fill-opacity="0.58" stroke="#fde047" stroke-width="1.0"/>
        <path d="M36,24 L23,24 M26,21.5 L23,24 L26,26.5" fill="none" stroke="#fde047" stroke-width="1.3" stroke-linecap="round"/>
        ${tag(64, 15, 'HANGMAN · C2 PARS FX', '#fde047')}
      </g>`;
    }
    if (id === 'ai_instab') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Widened Atlanto-Dental Interval (>3mm Adult / >5mm Child)! -->
        <rect x="28.5" y="8.8" width="6.2" height="7.2" rx="1.6" fill="#ef4444" fill-opacity="0.88" stroke="#fde047" stroke-width="1.15"/>
        <path d="M23,12.4 L28,12.4 M41,12.4 L35.5,12.4" fill="none" stroke="#fde047" stroke-width="1.2" stroke-linecap="round"/>
        ${tag(56, 9, 'ADI >3mm · INSTABILITY', '#fde047')}
      </g>`;
    }
    if (id === 'teardrop') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Detached Anteroinferior Triangular Corner Fragment + Focal Kyphosis! -->
        <polygon points="29.5,67 35.5,72.5 27.5,73.5" fill="#ef4444" fill-opacity="0.92" stroke="#fde047" stroke-width="1.1"/>
        <path d="M29,63 L36,72" fill="none" stroke="#fde047" stroke-width="1.0" stroke-dasharray="1.8 1.2"/>
        <path d="M25,69 L21,73 M21,70 L21,73 L24,73" fill="none" stroke="#fde047" stroke-width="1.2" stroke-linecap="round"/>
        ${tag(26, 82, 'FLEXION TEARDROP FX', '#fde047')}
      </g>`;
    }
    if (id === 'facetdis') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Bilateral Facet Dislocation: >50% Forward Slip + Jumped/Locked Facet! -->
        <rect x="21" y="52.5" width="15.5" height="8.5" rx="2.6" fill="#ef4444" fill-opacity="0.78" stroke="#fde047" stroke-width="1.15"/>
        <circle cx="51" cy="57" r="4.6" fill="#f97316" fill-opacity="0.82" stroke="#fde047" stroke-width="1.1"/>
        <path d="M40,56.5 L20,56.5 M24,53.5 L20,56.5 L24,59.5" fill="none" stroke="#fde047" stroke-width="1.35" stroke-linecap="round"/>
        ${tag(52, 46, 'BILAT FACET JUMP >50%', '#fde047')}
      </g>`;
    }
    if (id === 'burst') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Crushed Vertebral Body + Sharp Retropulsed Fragment into Spinal Canal! -->
        <polygon points="32,14 49,13 50.5,22 32,21" fill="#ef4444" fill-opacity="0.72" stroke="#fde047" stroke-width="1.1"/>
        <polygon points="49.5,14 58.5,17.5 49.5,21.5" fill="#f97316" fill-opacity="0.95" stroke="#fde047" stroke-width="1.15"/>
        <path d="M48,17.5 L61,17.5 M57.5,15 L61,17.5 L57.5,20" fill="none" stroke="#fde047" stroke-width="1.3" stroke-linecap="round"/>
        ${tag(66, 10, 'BURST · RETROPULSED', '#fde047')}
      </g>`;
    }
    if (id === 'compress') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Classic Anterior Wedge Collapse with Intact Posterior Wall! -->
        <polygon points="31,29.5 49.5,26.5 49.5,36.5 31,35.5" fill="#f97316" fill-opacity="0.78" stroke="#fde047" stroke-width="1.15"/>
        <line x1="49.8" y1="26" x2="49.8" y2="37" stroke="#34d399" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M26,25 L26,33 M23.8,30.5 L26,33 L28.2,30.5" fill="none" stroke="#fde047" stroke-width="1.2" stroke-linecap="round"/>
        ${tag(32, 20, 'ANTERIOR WEDGE FX', '#fde047')}
      </g>`;
    }
    if (id === 'spondylolysis') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Unmistakable Glowing Crimson-Gold COLLAR Around the Scottie Dog's Neck (Pars Defect)! -->
        <path d="M45.5,41 L54.5,51" fill="none" stroke="#ef4444" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M45.5,41 L54.5,51" fill="none" stroke="#fde047" stroke-width="1.45" stroke-linecap="round" stroke-dasharray="2.2 1.2"/>
        <circle cx="50" cy="46" r="8.2" fill="none" stroke="#fde047" stroke-width="0.9" stroke-dasharray="2.4 1.6"/>
        ${tag(50, 15, 'SCOTTIE DOG COLLAR', '#fde047')}
      </g>`;
    }
    if (id === 'spondylolisth') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Anterior Slip of L5 Vertebral Body Over S1 (Meyerding Grade II)! -->
        <rect x="24.5" y="67.5" width="19.2" height="10.4" rx="2.8" fill="#ef4444" fill-opacity="0.78" stroke="#fde047" stroke-width="1.15"/>
        <line x1="52.5" y1="66" x2="52.5" y2="83" stroke="#fde047" stroke-width="0.9" stroke-dasharray="2 1.4"/>
        <path d="M43,72.5 L22,72.5 M26,69.5 L22,72.5 L26,75.5" fill="none" stroke="#fde047" stroke-width="1.35" stroke-linecap="round"/>
        ${tag(66, 74, 'ANTEROLISTHESIS L5/S1', '#fde047')}
      </g>`;
    }
    if (id === 'hnp') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Paracentral Disc Herniation Bulging Posteriorly & Compressing Traversing L5 Root! -->
        <path d="M45,35 C42,41 37,44 37.5,49.5 C38,53.5 44.5,53 47.5,47.5 C49,44 50,39 50,35 Z" fill="#ef4444" fill-opacity="0.88" stroke="#fde047" stroke-width="1.15"/>
        <circle cx="38.5" cy="50.5" r="3.4" fill="none" stroke="#fde047" stroke-width="1.2"/>
        <path d="M46,37 L40,48" fill="none" stroke="#fde047" stroke-width="1.2" stroke-linecap="round"/>
        ${tag(26, 56, 'HNP · PRESSES L5 ROOT', '#fde047')}
      </g>`;
    }
    if (id === 'cauda') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Massive Central Extruded Disc Obliterating Entire Thecal Sac & Cauda Equina! -->
        <path d="M39,49 C47,47 57.5,50 57.5,55.5 C57.5,61 47,63 39,60 Z" fill="#ef4444" fill-opacity="0.9" stroke="#fde047" stroke-width="1.2"/>
        <path d="M44,55 L56,55 M52.5,52.5 L56,55 L52.5,57.5" fill="none" stroke="#fde047" stroke-width="1.25" stroke-linecap="round"/>
        ${tag(66, 46, 'CAUDA EQUINA COMP', '#fde047')}
      </g>`;
    }
    if (id === 'cordcomp') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Dark Marrow-Replaced Metastatic Body + Epidural Mass Compressing Cervical Cord! -->
        <rect x="23" y="53" width="15.5" height="8" rx="2.4" fill="#6b21a8" fill-opacity="0.88" stroke="#fde047" stroke-width="1.1"/>
        <path d="M38.5,52 C45,51.5 50.5,55 50.5,59 C50.5,63.5 45,65.5 38.5,63 Z" fill="#ef4444" fill-opacity="0.88" stroke="#fde047" stroke-width="1.15"/>
        <path d="M40,58 L50,58" fill="none" stroke="#fde047" stroke-width="1.25" stroke-linecap="round"/>
        ${tag(65, 67, 'METS CORD COMP', '#fde047')}
      </g>`;
    }
    if (id === 'pott') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- 2 Adjacent Bodies + Destroyed Disc + Large Anterior Paraspinal Cold Abscess! -->
        <rect x="21.5" y="39" width="18" height="22" rx="3" fill="#f97316" fill-opacity="0.62" stroke="#fde047" stroke-width="1.1"/>
        <path d="M22,49 L39,51" stroke="#ef4444" stroke-width="2.6" stroke-dasharray="2.2 1.2"/>
        <ellipse cx="16.5" cy="50" rx="6.2" ry="14" fill="#ef4444" fill-opacity="0.72" stroke="#fde047" stroke-width="1.15"/>
        ${tag(34, 31, 'POTT · DISC + ABSCESS', '#fde047')}
      </g>`;
    }
    if (id === 'as') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Bridging Vertical Syndesmophytes Forming Continuous BAMBOO SPINE! -->
        <path d="M31.5,14 C28.5,24 28,36 28.5,48 C29,60 31,72 34,82" fill="none" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M51,14 C49.5,24 49,36 49.5,48 C50,60 52,72 54.5,82" fill="none" stroke="#ef4444" stroke-width="2.0" stroke-linecap="round"/>
        ${[24,38,52,66].map(by => `<circle cx="29.5" cy="${by}" r="2.2" fill="#ef4444" stroke="#fde047" stroke-width="0.7"/>`).join('')}
        ${tag(26, 10, 'BAMBOO SPINE (AS)', '#fde047')}
      </g>`;
    }
    if (id === 'syrinx') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Fusiform Bright Fluid-Filled Cavity Expanding Center of Cervical Cord! -->
        <ellipse cx="50" cy="45" rx="3.4" ry="16" fill="#38bdf8" fill-opacity="0.88" stroke="#fde047" stroke-width="1.2"/>
        <ellipse cx="50" cy="45" rx="1.6" ry="12" fill="#ffffff" opacity="0.85"/>
        ${tag(68, 36, 'SYRINX · FLUID TUBE', '#fde047')}
      </g>`;
    }
    if (id === 'epidural_abs') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Posterior Rim-Enhancing Epidural Pus Collection Pushing Thecal Sac Forward! -->
        <path d="M59,28 C53,31 51.5,39 52,47 C52.5,53 55.5,57 59.5,58 C62.5,50 62.5,36 59,28 Z" fill="#a855f7" fill-opacity="0.75" stroke="#ef4444" stroke-width="1.6"/>
        <path d="M58,31 C54.5,35 54,44 55,54" fill="none" stroke="#fde047" stroke-width="1.1" stroke-dasharray="2 1.2"/>
        <path d="M56,43 L46,43 M49,40.5 L46,43 L49,45.5" fill="none" stroke="#fde047" stroke-width="1.25" stroke-linecap="round"/>
        ${tag(70, 24, 'EPIDURAL ABSCESS', '#fde047')}
      </g>`;
    }
    if (id === 'tethered') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Low-Lying Conus Extending Below Normal L1/L2-3 Level Down to L4! -->
        <line x1="36" y1="22" x2="66" y2="22" stroke="#34d399" stroke-width="0.9" stroke-dasharray="2.2 1.4"/>
        <path d="M47.2,18 L52.8,18 L51.6,55 Q50,62 48.4,55 Z" fill="#ef4444" fill-opacity="0.82" stroke="#fde047" stroke-width="1.1"/>
        <line x1="50" y1="60" x2="51.5" y2="85" stroke="#fde047" stroke-width="1.7" stroke-linecap="round"/>
        ${tag(69, 44, 'LOW CONUS (BELOW L2-3)', '#fde047')}
      </g>`;
    }
    if (id === 'transverse_myel') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Long-Segment T2 Hyperintense Inflammatory Band Inside Cervical Cord! -->
        <rect x="46.2" y="23" width="7.4" height="27" rx="3.7" fill="#f97316" fill-opacity="0.82" stroke="#fde047" stroke-width="1.2"/>
        <rect x="48.2" y="26" width="3.4" height="21" rx="1.7" fill="#fde047" opacity="0.72"/>
        ${tag(68, 28, 'TRANSVERSE MYELITIS', '#fde047')}
      </g>`;
    }

    /* ========================================================================
     * ALL 16 HEAD & NECK LESIONS — Vivid Color-Highlighted Pathology Overlays!
     * ======================================================================== */
    if (id === 'sinusitis') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Crisp Horizontal AIR-FLUID LEVEL Filling Lower Half of Right Maxillary Sinus! -->
        <path d="M27,55.5 L42.2,55.5 L41.5,63 C39.5,66.2 33,65.8 29.5,62 C27.8,60 27.2,57.8 27,55.5 Z" fill="#f97316" fill-opacity="0.84" stroke="#fde047" stroke-width="1.05"/>
        <line x1="26.5" y1="55.5" x2="42.8" y2="55.5" stroke="#ffffff" stroke-width="1.3" stroke-linecap="round"/>
        ${tag(34, 73, 'AIR-FLUID LEVEL', '#fde047')}
      </g>`;
    }
    if (id === 'omu_block') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Glowing Crimson Plug Blocking OMU + Opacified Maxillary & Ethmoid Sinuses! -->
        <path d="M18.5,48.5 C25,44.5 36.5,45.5 38,51 L37.5,70.5 C35.5,74 24.5,74 19.5,68.5 C16.5,63.5 16.5,53.5 18.5,48.5 Z" fill="#f97316" fill-opacity="0.58" stroke="#fde047" stroke-width="1.0"/>
        <ellipse cx="40.5" cy="46.2" rx="3.4" ry="2.6" fill="#ef4444" fill-opacity="0.92" stroke="#fde047" stroke-width="1.15"/>
        <circle cx="42" cy="36" r="4.5" fill="#f97316" fill-opacity="0.58" stroke="#fde047" stroke-width="0.9"/>
        ${tag(28, 84, 'OMU PLUG + OPACIFIED', '#fde047')}
      </g>`;
    }
    if (id === 'npc') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Asymmetric Crimson Soft-Tissue Mass Obliterating Right Fossa of Rosenmuller! -->
        <path d="M33,46 C38,44 45,46 46,51.5 C46,56 39,58 34,56 C30,54 30,48 33,46 Z" fill="#ef4444" fill-opacity="0.88" stroke="#fde047" stroke-width="1.2"/>
        <path d="M37,51 L48,48 M44.5,46.5 L48,48 L45.5,51" fill="none" stroke="#fde047" stroke-width="1.15" stroke-linecap="round"/>
        ${tag(50, 29, 'NPC · ROSENMÜLLER', '#fde047')}
      </g>`;
    }
    if (id === 'blowout') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Cracked Orbital Floor + Classic Vivid TEARDROP SIGN Hanging into Maxillary Sinus! -->
        <path d="M27,60.5 L31.5,64 L36,61 L40,63.5" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M31.5,62 C31.5,67 30,72.5 34.5,73.5 C39,72.5 37.5,67 37.5,62 Z" fill="#f97316" fill-opacity="0.92" stroke="#fde047" stroke-width="1.15"/>
        <path d="M34.5,56 L34.5,69 M32.2,66.2 L34.5,69 L36.8,66.2" fill="none" stroke="#fde047" stroke-width="1.15" stroke-linecap="round"/>
        ${tag(36, 86, 'BLOWOUT · TEARDROP', '#fde047')}
      </g>`;
    }
    if (id === 'orb_cell') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Ethmoid Opacification + Rim-Enhancing Subperiosteal Abscess Along Lamina Papyracea + Proptosis Arrow! -->
        <rect x="42.5" y="24" width="7.2" height="22" rx="2.5" fill="#f97316" fill-opacity="0.62" stroke="#fde047" stroke-width="0.9"/>
        <path d="M42.5,27 C36.5,29 36.5,41 42.5,43 Z" fill="#ef4444" fill-opacity="0.9" stroke="#fde047" stroke-width="1.2"/>
        <path d="M30,24 L30,11 M27.5,14 L30,11 L32.5,14" fill="none" stroke="#fde047" stroke-width="1.35" stroke-linecap="round"/>
        ${tag(36, 66, 'SUBPERIOSTEAL ABSCESS', '#fde047')}
      </g>`;
    }
    if (id === 'zmc') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Classic ZMC TRIPOD FRACTURE: 3-4 Glowing Fracture Bolts (Zygomatic Arch, Lat Orbital Wall, Orbital Floor/Maxilla)! -->
        <path d="M14,48 L21,52 L17,56" fill="none" stroke="#ef4444" stroke-width="2.3" stroke-linecap="round"/>
        <path d="M14,48 L21,52 L17,56" fill="none" stroke="#fde047" stroke-width="1.0" stroke-linecap="round"/>
        <path d="M23,32 L28,36" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M23,32 L28,36" fill="none" stroke="#fde047" stroke-width="0.95" stroke-linecap="round"/>
        <path d="M32,41 L35,48" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M32,41 L35,48" fill="none" stroke="#fde047" stroke-width="0.95" stroke-linecap="round"/>
        <path d="M25,58 L30,63" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M25,58 L30,63" fill="none" stroke="#fde047" stroke-width="0.95" stroke-linecap="round"/>
        ${tag(30, 74, 'ZMC TRIPOD FX (3-4 PTS)', '#fde047')}
      </g>`;
    }
    if (id === 'mastoid') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Cloudy Opacified Mastoid Air Cells with Coalescent Eroded Septa! -->
        <ellipse cx="26" cy="70" rx="10.5" ry="9.5" fill="#f97316" fill-opacity="0.72" stroke="#fde047" stroke-width="1.2" stroke-dasharray="2.4 1.4"/>
        <circle cx="24" cy="71" r="4.5" fill="#ef4444" fill-opacity="0.82" stroke="#fde047" stroke-width="0.9"/>
        ${tag(34, 88, 'COALESCENT MASTOIDITIS', '#fde047')}
      </g>`;
    }
    if (id === 'cholesteatoma') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Glowing Pearly-Crimson Keratin Mass in Attic (Epitympanum) Eroding Scutum & Ossicles! -->
        <ellipse cx="37.5" cy="40.5" rx="6.2" ry="5.5" fill="#ef4444" fill-opacity="0.82" stroke="#fde047" stroke-width="1.2"/>
        <circle cx="37.5" cy="40.5" r="2.8" fill="#fef08a" opacity="0.85"/>
        <path d="M30,43 L35,40" stroke="#fde047" stroke-width="1.1" stroke-dasharray="1.5 1"/>
        ${tag(50, 26, 'ATTIC CHOLESTEATOMA', '#fde047')}
      </g>`;
    }
    if (id === 'epiglottitis') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Unmistakable Swollen THUMBPRINT SIGN Epiglottis Obliterating Vallecula! -->
        <path d="M29,48 C27.5,41 31,35.5 36.5,36.5 C41.5,37.5 42,43.5 39,49 Z" fill="#ef4444" fill-opacity="0.9" stroke="#fde047" stroke-width="1.3"/>
        <path d="M33,40 Q36,39 38,42" fill="none" stroke="#fef08a" stroke-width="0.9" opacity="0.85"/>
        ${tag(58, 32, 'THUMBPRINT SIGN', '#fde047')}
      </g>`;
    }
    if (id === 'croup') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Subglottic Narrowing + Classic AP STEEPLE SIGN Inset Badge! -->
        <path d="M34,63 L36.8,72 L34,82 L42,82 L39.2,72 L42,63 Z" fill="#ef4444" fill-opacity="0.85" stroke="#fde047" stroke-width="1.15"/>
        <!-- Mini AP Steeple Sign Silhouette Inset on Right -->
        <rect x="65" y="59" width="23" height="27" rx="4.5" fill="#090d1a" fill-opacity="0.92" stroke="#fde047" stroke-width="0.8"/>
        <path d="M76.5,63 L81.5,80 L71.5,80 Z" fill="#f97316" fill-opacity="0.85" stroke="#fde047" stroke-width="0.9"/>
        <text x="76.5" y="84.2" text-anchor="middle" fill="#fde047" font-size="2.3" font-weight="800">AP STEEPLE</text>
        ${tag(69, 53, 'CROUP · STEEPLE SIGN', '#fde047')}
      </g>`;
    }
    if (id === 'rpa') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Thickened Bulging Prevertebral/Retropharyngeal Soft Tissue (>7mm at C2) + Gas Bubbles! -->
        <path d="M54,24 L54,58 C48,57 42,50 42,41 C42,32 48,25 54,24 Z" fill="#ef4444" fill-opacity="0.82" stroke="#fde047" stroke-width="1.2"/>
        <circle cx="47.5" cy="37" r="1.4" fill="#0f172a" stroke="#fde047" stroke-width="0.5"/>
        <circle cx="49" cy="43" r="1.1" fill="#0f172a" stroke="#fde047" stroke-width="0.5"/>
        <path d="M51,41 L38,41 M41.5,38.5 L38,41 L41.5,43.5" fill="none" stroke="#fde047" stroke-width="1.25" stroke-linecap="round"/>
        ${tag(66, 20, 'RPA · >7mm AT C2', '#fde047')}
      </g>`;
    }
    if (id === 'ludwig') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Bilateral Submandibular/Sublingual Cellulitis + Gas Bubbles Pushing Tongue Posteriorly! -->
        <ellipse cx="22" cy="30" rx="9" ry="7" fill="#f97316" fill-opacity="0.72" stroke="#fde047" stroke-width="1.1" stroke-dasharray="2 1.2"/>
        <ellipse cx="78" cy="30" rx="9" ry="7" fill="#f97316" fill-opacity="0.72" stroke="#fde047" stroke-width="1.1" stroke-dasharray="2 1.2"/>
        <path d="M26,22 Q50,15 74,22 Q68,30 50,29 Q32,30 26,22 Z" fill="#ef4444" fill-opacity="0.55" stroke="#fde047" stroke-width="0.9"/>
        ${[[19,29],[24,32],[76,29],[81,32],[46,24],[54,25]].map(([gx, gy]) =>
          `<circle cx="${gx}" cy="${gy}" r="1.4" fill="#090d1a" stroke="#fde047" stroke-width="0.6"/>`
        ).join('')}
        ${tag(50, 14, 'LUDWIG · FLOOR GAS', '#fde047')}
      </g>`;
    }
    if (id === 'thyroid_nod') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Suspicious TIRADS Nodule: Solid Dark Taller-Than-Wide + Irregular Margin + Microcalcifications! -->
        <path d="M30,36 C33,35 35.5,39 35,45 C35.8,50 32.5,54 29.5,53.5 C26.5,53 25,48.5 25.5,43.5 C25,39 27.5,36.5 30,36 Z"
              fill="#0f172a" fill-opacity="0.9" stroke="#ef4444" stroke-width="1.35"/>
        <circle cx="29.5" cy="42" r="0.95" fill="#ffffff"/>
        <circle cx="31.8" cy="46" r="0.9" fill="#ffffff"/>
        <circle cx="28.6" cy="48.5" r="0.85" fill="#ffffff"/>
        <path d="M23,44.5 L37,44.5 M30,34 L30,55" stroke="#fde047" stroke-width="0.65" stroke-dasharray="1.4 1"/>
        ${tag(34, 66, 'TIRADS · TALL + Ca', '#fde047')}
      </g>`;
    }
    if (id === 'goiter') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Enlarged Multinodular Thyroid Wrapping & Deviating Trachea Contralaterally! -->
        <ellipse cx="32" cy="60" rx="14.5" ry="12.5" fill="#f97316" fill-opacity="0.72" stroke="#fde047" stroke-width="1.25"/>
        <circle cx="29" cy="57" r="4" fill="#ef4444" fill-opacity="0.6" stroke="#fde047" stroke-width="0.7"/>
        <circle cx="36" cy="64" r="3.5" fill="#ef4444" fill-opacity="0.6" stroke="#fde047" stroke-width="0.7"/>
        <path d="M44,50 L58,50 M54.5,47.5 L58,50 L54.5,52.5" fill="none" stroke="#fde047" stroke-width="1.3" stroke-linecap="round"/>
        ${tag(36, 80, 'GOITER · TRACHEA SHIFT', '#fde047')}
      </g>`;
    }
    if (id === 'ln_neck') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Round Enlarged Metastatic Cervical LN (>1cm) with Central Necrosis ("DONUT" Rim Enhancement)! -->
        <circle cx="24" cy="58" r="6.8" fill="#ef4444" fill-opacity="0.85" stroke="#fde047" stroke-width="1.25"/>
        <circle cx="24" cy="58" r="3.4" fill="#090d1a" stroke="#fde047" stroke-width="0.7" stroke-dasharray="1.4 1"/>
        ${tag(30, 74, 'NECROTIC LN (DONUT)', '#fde047')}
      </g>`;
    }
    if (id === 'pharyngeal_fb') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Crisp Glowing Linear Radiopaque FISH BONE Lodged Horizontally in Hypopharynx! -->
        <circle cx="44" cy="55" r="7.5" fill="#ef4444" fill-opacity="0.28" stroke="#fde047" stroke-width="0.85" stroke-dasharray="2 1.4"/>
        <line x1="38.5" y1="53.5" x2="50.5" y2="56.2" stroke="#ffffff" stroke-width="1.65" stroke-linecap="round"/>
        <line x1="38.5" y1="53.5" x2="50.5" y2="56.2" stroke="#fde047" stroke-width="0.65" stroke-linecap="round"/>
        ${tag(66, 56, 'FISH BONE FB', '#fde047')}
      </g>`;
    }

    /* ========================================================================
     * ALL 26 CHEST LESIONS — Vivid Color-Highlighted Pathology Overlays!
     * ======================================================================== */
    if (id === 'pna_rul') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- RUL Consolidation Wedge with Sharp Straight Lower Border at Minor Fissure! -->
        <path d="M44,17 C29,17 18,26 14,46 L42,46 Z" fill="#f97316" fill-opacity="0.62" stroke="#fde047" stroke-width="1.1"/>
        <line x1="13" y1="46" x2="43" y2="46" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round"/>
        ${tag(30, 53, 'RUL · MINOR FISSURE', '#fde047')}
      </g>`;
    }
    if (id === 'pna_rml') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- RML Consolidation Obliterating Right Heart Border (Silhouette Sign +) While Diaphragm Stays Crisp! -->
        <path d="M20,47 L41,47 C39,56 38,64 38,69 L18,67 C16,60 17,53 20,47 Z" fill="#f97316" fill-opacity="0.68" stroke="#fde047" stroke-width="1.15"/>
        <path d="M36,48 Q35,58 36,68" fill="none" stroke="#ef4444" stroke-width="2.4" stroke-dasharray="2.2 1.4"/>
        ${tag(28, 39, 'RML · RT HEART GONE', '#fde047')}
      </g>`;
    }
    if (id === 'pna_lll') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Retrocardiac LLL Sail Opacity Obliterating Left Hemidiaphragm While Lt Heart Border Stays Crisp! -->
        <path d="M55,58 L78,66 L82,79 Q68,77 54,78 Z" fill="#f97316" fill-opacity="0.68" stroke="#fde047" stroke-width="1.15"/>
        <path d="M56,76 Q69,75 81,79" fill="none" stroke="#ef4444" stroke-width="2.4" stroke-dasharray="2.2 1.4"/>
        ${tag(68, 88, 'LLL · LT DOME GONE', '#fde047')}
      </g>`;
    }
    if (id === 'pna_ling') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Lingular Consolidation Obliterating Left Heart Border (Silhouette Sign +)! -->
        <path d="M62,46 L81,48 C83,56 82,64 78,68 L62,67 C65,60 65,52 62,46 Z" fill="#f97316" fill-opacity="0.68" stroke="#fde047" stroke-width="1.15"/>
        <path d="M65,48 Q68,58 65,67" fill="none" stroke="#ef4444" stroke-width="2.4" stroke-dasharray="2.2 1.4"/>
        ${tag(72, 39, 'LINGULA · LT HEART GONE', '#fde047')}
      </g>`;
    }
    if (id === 'airbronch') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Bright Consolidation Patch with Dark Branching AIR BRONCHOGRAM Tree Inside! -->
        <path d="M16,32 C22,25 36,27 38,38 C39,48 30,52 21,50 C14,47 12,38 16,32 Z" fill="#f8fafc" fill-opacity="0.82" stroke="#fde047" stroke-width="1.15"/>
        <path d="M36,41 L26,38 L19,35 M27,39 L22,45 M30,39 L28,31" fill="none" stroke="#090d1a" stroke-width="1.9" stroke-linecap="round"/>
        ${tag(28, 22, 'AIR BRONCHOGRAM', '#fde047')}
      </g>`;
    }
    if (id === 'effusion') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Blunted Right CP Angle with Classic Upward-Curving MENISCUS SIGN! -->
        <path d="M10,55 C15,67 27,73 44,74 L44,84 L10,84 Z" fill="#38bdf8" fill-opacity="0.72" stroke="#fde047" stroke-width="1.15"/>
        <path d="M10,55 C16,68 28,73 43,74" fill="none" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round"/>
        ${tag(26, 89, 'EFFUSION · MENISCUS', '#fde047')}
      </g>`;
    }
    if (id === 'ptx') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Jet-Black Lucent Apical Air Rim + Sharp Bright VISCERAL PLEURAL LINE! -->
        <path d="M10,48 C11,28 20,17 34,16 C27,25 22,38 20,54 L10,56 Z" fill="#020617" fill-opacity="0.85" stroke="#fde047" stroke-width="0.9"/>
        <path d="M34,16 C27,25 22,38 20,54" fill="none" stroke="#fde047" stroke-width="1.65" stroke-linecap="round"/>
        ${tag(28, 62, 'VISCERAL PLEURAL LINE', '#fde047')}
      </g>`;
    }
    if (id === 'tension') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Hyperlucent Expanded Right Hemithorax + Depressed Diaphragm + Contralateral Mediastinal Shift Arrows! -->
        <path d="M44,16 C26,15 13,28 10,56 L11,83 L45,83 Z" fill="#020617" fill-opacity="0.78" stroke="#ef4444" stroke-width="1.35" stroke-dasharray="3 1.5"/>
        <path d="M36,42 L60,42 M55,38.5 L60,42 L55,45.5" fill="none" stroke="#fde047" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M36,56 L62,56 M57,52.5 L62,56 L57,59.5" fill="none" stroke="#fde047" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M26,70 L26,82 M23,78 L26,82 L29,78" fill="none" stroke="#ef4444" stroke-width="1.4" stroke-linecap="round"/>
        ${tag(50, 12, 'TENSION PTX · SHIFT', '#fde047')}
      </g>`;
    }
    if (id === 'atelectasis') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- RUL Collapse Pulling Minor Fissure Upward into GOLDEN S SIGN + Trachea Pulled Right! -->
        <path d="M45,16 C30,16 20,23 16,35 C24,30 33,35 44,36 Z" fill="#f97316" fill-opacity="0.74" stroke="#fde047" stroke-width="1.15"/>
        <path d="M16,35 C23,28 31,31 35,34 C39,37 44,36 46,32" fill="none" stroke="#fde047" stroke-width="1.9" stroke-linecap="round"/>
        <circle cx="40" cy="34" r="4.2" fill="#ef4444" fill-opacity="0.85" stroke="#fde047" stroke-width="0.9"/>
        <path d="M54,23 L42,23 M46,20.5 L42,23 L46,25.5" fill="none" stroke="#fde047" stroke-width="1.35" stroke-linecap="round"/>
        ${tag(32, 43, 'GOLDEN S · RUL COLLAPSE', '#fde047')}
      </g>`;
    }
    if (id === 'mass') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Spiculated Corona-Radiata Lung Mass (>3cm) in Right Upper/Mid Lung! -->
        <circle cx="26" cy="36" r="7.2" fill="#ef4444" fill-opacity="0.88" stroke="#fde047" stroke-width="1.15"/>
        ${[0,45,90,135,180,225,270,315].map(deg => {
          const rad = deg * Math.PI / 180;
          return `<line x1="${(26 + Math.cos(rad) * 7.2).toFixed(1)}" y1="${(36 + Math.sin(rad) * 7.2).toFixed(1)}" x2="${(26 + Math.cos(rad) * 11.5).toFixed(1)}" y2="${(36 + Math.sin(rad) * 11.5).toFixed(1)}" stroke="#fde047" stroke-width="1.15" stroke-linecap="round"/>`;
        }).join('')}
        ${tag(28, 20, 'SPICULATED MASS', '#fde047')}
      </g>`;
    }
    if (id === 'pancoast') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Apical Superior Sulcus Mass Eroding Right 1st-2nd Ribs! -->
        <path d="M22,15 C28,12 40,13 44,21 C41,28 29,29 21,25 C17,22 18,17 22,15 Z" fill="#ef4444" fill-opacity="0.85" stroke="#fde047" stroke-width="1.2"/>
        <path d="M22,17 L28,22 M28,17 L22,22" stroke="#fde047" stroke-width="1.2" stroke-linecap="round"/>
        ${tag(34, 34, 'PANCOAST APEX TUMOR', '#fde047')}
      </g>`;
    }
    if (id === 'cavity') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Thick-Walled RUL Cavitary Ring with Internal Lucency & Horizontal Air-Fluid Level! -->
        <circle cx="30" cy="28" r="8.2" fill="#090d1a" stroke="#ef4444" stroke-width="2.6"/>
        <path d="M23.5,29.5 L36.5,29.5 A6.5,6.5 0 0 1 23.5,29.5 Z" fill="#f97316" fill-opacity="0.88"/>
        <line x1="23.5" y1="29.5" x2="36.5" y2="29.5" stroke="#fde047" stroke-width="1.15"/>
        ${tag(32, 42, 'CAVITY · AIR-FLUID', '#fde047')}
      </g>`;
    }
    if (id === 'miliary') {
      const dots = [[24,26],[32,24],[19,35],[28,36],[36,33],[16,47],[24,48],[32,46],[18,59],[27,60],[35,58],[22,68],[66,26],[74,28],[64,37],[72,38],[80,36],[68,48],[77,49],[83,47],[72,60],[80,61],[66,68],[76,69]];
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Uniform 1-3mm Millet-Seed Micronodules Throughout Both Lungs! -->
        ${dots.map(([dx, dy]) => `<circle cx="${dx}" cy="${dy}" r="1.15" fill="#fde047" stroke="#ef4444" stroke-width="0.35"/>`).join('')}
        ${tag(50, 14, 'MILIARY TB · MILLET SEEDS', '#fde047')}
      </g>`;
    }
    if (id === 'edema') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Classic Bilateral BAT-WING Perihilar Haze + Peripheral Lower Horizontal KERLEY B LINES! -->
        <path d="M44,32 C28,28 19,42 22,58 C26,66 36,64 43,54 Z" fill="#f97316" fill-opacity="0.56" stroke="#fde047" stroke-width="1.0" stroke-dasharray="2.4 1.4"/>
        <path d="M56,32 C72,28 81,42 78,58 C74,66 64,64 57,54 Z" fill="#f97316" fill-opacity="0.56" stroke="#fde047" stroke-width="1.0" stroke-dasharray="2.4 1.4"/>
        <path d="M11,64 H17 M11,68 H17 M11,72 H17 M83,64 H89 M83,68 H89 M83,72 H89" stroke="#fde047" stroke-width="1.25" stroke-linecap="round"/>
        ${tag(50, 22, 'BAT-WING + KERLEY B', '#fde047')}
      </g>`;
    }
    if (id === 'copd') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Hyperinflated Lungs + Flattened Low Hemidiaphragms + Narrow Tubular Heart! -->
        <line x1="12" y1="79" x2="46" y2="79" stroke="#fde047" stroke-width="1.9" stroke-linecap="round"/>
        <line x1="54" y1="80" x2="88" y2="80" stroke="#fde047" stroke-width="1.9" stroke-linecap="round"/>
        <path d="M28,70 L28,77 M25.5,74.5 L28,77 L30.5,74.5 M72,71 L72,78 M69.5,75.5 L72,78 L74.5,75.5" fill="none" stroke="#ef4444" stroke-width="1.35" stroke-linecap="round"/>
        <circle cx="24" cy="24" r="6" fill="none" stroke="#fde047" stroke-width="0.9" stroke-dasharray="2 1.4"/>
        ${tag(50, 88, 'COPD · FLAT DIAPHRAGM', '#fde047')}
      </g>`;
    }
    if (id === 'bronchiect') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Classic SIGNET RING SIGN (Dilated Thick-Walled Bronchus + Smaller Adjacent Artery Gem) + Tram Tracks! -->
        <circle cx="33" cy="60" r="5.2" fill="#090d1a" stroke="#fde047" stroke-width="1.65"/>
        <circle cx="39.5" cy="57" r="2.2" fill="#ef4444" stroke="#ffffff" stroke-width="0.6"/>
        <path d="M18,56 L27,63 M16,60 L25,67" stroke="#fde047" stroke-width="1.25" stroke-linecap="round"/>
        ${tag(32, 74, 'SIGNET RING + TRAM TRACK', '#fde047')}
      </g>`;
    }
    if (id === 'ild') {
      const cells = [[12,56],[16,58],[12,62],[16,64],[14,68],[18,70],[22,72],[88,58],[84,60],[88,64],[84,66],[86,70],[82,72]];
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Subpleural Basal Stacked Cystic HONEYCOMBING (UIP/IPF)! -->
        ${cells.map(([hx, hy]) => `<circle cx="${hx}" cy="${hy}" r="2.3" fill="#090d1a" stroke="#fde047" stroke-width="0.95"/>`).join('')}
        ${tag(26, 84, 'SUBPLEURAL HONEYCOMBING', '#fde047')}
      </g>`;
    }
    if (id === 'pe') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Dark SADDLE EMBOLUS Filling Defect Straddling Main PA Bifurcation into Rt & Lt PA! -->
        <path d="M39,47 C45,42 56,42 63,49 C61,52 54,48 51,47 C47,48 41,51 39,47 Z" fill="#090d1a" stroke="#ef4444" stroke-width="1.5"/>
        <path d="M41,47 C46,43.5 55,43.5 61,49" fill="none" stroke="#fde047" stroke-width="0.9" stroke-dasharray="2 1.2"/>
        ${tag(50, 26, 'SADDLE PE · FILLING DEFECT', '#fde047')}
      </g>`;
    }
    if (id === 'antmed') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Lobulated 4T Anterior Mediastinal Mass Behind Sternum in Front of Aortic Arch! -->
        <path d="M39,24 C45,20 55,20 61,24 C63,31 58,38 50,37 C42,38 37,31 39,24 Z" fill="#ef4444" fill-opacity="0.82" stroke="#fde047" stroke-width="1.25"/>
        ${tag(50, 12, 'ANT MED MASS (4T)', '#fde047')}
      </g>`;
    }
    if (id === 'postmed') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Smooth Round Paravertebral Neurogenic Tumor in Posterior Mediastinum! -->
        <ellipse cx="29" cy="46" rx="7.2" ry="9.5" fill="#ef4444" fill-opacity="0.82" stroke="#fde047" stroke-width="1.25"/>
        ${tag(44, 34, 'POST MED · NEUROGENIC', '#fde047')}
      </g>`;
    }
    if (id === 'hilarln') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Classic Bilateral Lobulated Potato-Like Hilar Lymphadenopathy (Sarcoidosis/Lymphoma)! -->
        <ellipse cx="37" cy="42" rx="6.8" ry="8.5" fill="#ef4444" fill-opacity="0.78" stroke="#fde047" stroke-width="1.2"/>
        <ellipse cx="63" cy="39" rx="6.8" ry="8.5" fill="#ef4444" fill-opacity="0.78" stroke="#fde047" stroke-width="1.2"/>
        ${tag(50, 22, 'BILATERAL HILAR LN', '#fde047')}
      </g>`;
    }
    if (id === 'hiatal') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Round Retrocardiac Gas-Filled Pouch with Crisp Horizontal AIR-FLUID LEVEL Behind Heart! -->
        <circle cx="33" cy="64" r="8.2" fill="#090d1a" stroke="#fde047" stroke-width="1.35"/>
        <path d="M25.5,65.5 L40.5,65.5 A7.5,7.5 0 0 1 25.5,65.5 Z" fill="#f97316" fill-opacity="0.88"/>
        <line x1="25.5" y1="65.5" x2="40.5" y2="65.5" stroke="#ffffff" stroke-width="1.2"/>
        ${tag(36, 76, 'HIATAL HERNIA · LEVEL', '#fde047')}
      </g>`;
    }
    if (id === 'freeair') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Crisp Glowing Crescent SUBDIAPHRAGMATIC FREE AIR Under Right Hemidiaphragm! -->
        <path d="M16,78 C24,71 36,71 44,75 C36,75.5 25,76.5 16,78 Z" fill="#020617" stroke="#fde047" stroke-width="1.4"/>
        <path d="M18,77 C25,72 35,72 42,74.5" fill="none" stroke="#ef4444" stroke-width="1.4" stroke-linecap="round"/>
        ${tag(30, 88, 'PNEUMOPERITONEUM', '#fde047')}
      </g>`;
    }
    if (id === 'plaque') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Calcified HOLLY-LEAF Parietal Pleural Plaques Along Lateral Wall & Diaphragm! -->
        <path d="M11,48 C15,49 16,56 14,62 L10,60 Z" fill="#f8fafc" fill-opacity="0.9" stroke="#fde047" stroke-width="1.15"/>
        <path d="M89,50 C85,51 84,57 86,63 L90,61 Z" fill="#f8fafc" fill-opacity="0.9" stroke="#fde047" stroke-width="1.15"/>
        <rect x="20" y="71.5" width="14" height="2.6" rx="1.2" fill="#f8fafc" stroke="#fde047" stroke-width="0.9"/>
        ${tag(28, 84, 'HOLLY-LEAF PLAQUES', '#fde047')}
      </g>`;
    }
    if (id === 'fbaspir') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Glowing Bean/Peanut Lodged in Right Main Bronchus + Unilateral Hyperlucent Air Trapping! -->
        <path d="M45,18 C27,17 14,30 11,56 L12,80 Q28,70 45,74 Z" fill="#020617" fill-opacity="0.45" stroke="#fde047" stroke-width="0.9" stroke-dasharray="2.5 1.5"/>
        <ellipse cx="45" cy="36" rx="3.2" ry="4.4" transform="rotate(24 45 36)" fill="#ef4444" stroke="#fde047" stroke-width="1.25"/>
        ${tag(32, 47, 'FB IN RT MAIN · AIR TRAP', '#fde047')}
      </g>`;
    }
    if (id === 'ett_low') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- ETT Advancing Past Carina Into Right Main Bronchus + Left Lung Collapse Opacity! -->
        <path d="M50,2 L50,31 L43,40" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M50,2 L50,31 L43,40" fill="none" stroke="#fde047" stroke-width="1.1" stroke-linecap="round"/>
        <circle cx="43" cy="40" r="2.8" fill="#ef4444" stroke="#fde047" stroke-width="0.9"/>
        <path d="M55,18 C72,17 85,30 88,56 L87,80 Q72,73 55,77 Z" fill="#f97316" fill-opacity="0.45" stroke="#fde047" stroke-width="1.0" stroke-dasharray="2.5 1.5"/>
        ${tag(70, 26, 'ETT TOO DEEP · LT COLLAPSE', '#fde047')}
      </g>`;
    }

    /* ========================================================================
     * ALL 18 CVS LESIONS — Vivid Color-Highlighted Pathology Overlays!
     * (Note: `pe` is shared with chest.ct.pa & cvs.ct.mpa above!)
     * ======================================================================== */
    if (id === 'cardiomeg') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Enlarged Cardiac Silhouette with CTR > 55% Measurement Bar! -->
        <path d="M40,36 C28,45 24,58 29,72 C38,76 74,76 78,62 C80,48 68,38 56,36 Z" fill="#ef4444" fill-opacity="0.48" stroke="#fde047" stroke-width="1.35" stroke-dasharray="3 1.5"/>
        <line x1="26" y1="60" x2="78" y2="60" stroke="#fde047" stroke-width="1.5"/>
        <line x1="26" y1="57" x2="26" y2="63" stroke="#fde047" stroke-width="1.3"/>
        <line x1="78" y1="57" x2="78" y2="63" stroke="#fde047" stroke-width="1.3"/>
        ${tag(50, 84, 'CARDIOMEGALY · CTR >55%', '#fde047')}
      </g>`;
    }
    if (id === 'lae') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Double Density Behind Right Heart + Bulging LA Appendage + Widened Splayed Carina (>90 deg)! -->
        <circle cx="48" cy="49" r="10.5" fill="#ef4444" fill-opacity="0.52" stroke="#fde047" stroke-width="1.3" stroke-dasharray="2.4 1.4"/>
        <ellipse cx="64.5" cy="45" rx="4.5" ry="5.2" fill="#f97316" fill-opacity="0.88" stroke="#fde047" stroke-width="1.15"/>
        <path d="M41,38 L50,31 L63,34" fill="none" stroke="#fde047" stroke-width="1.45" stroke-linecap="round"/>
        ${tag(50, 20, 'LAE · DOUBLE DENSITY', '#fde047')}
      </g>`;
    }
    if (id === 'rvh') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Enlarged RV Filling Retrosternal Space (>1/3 Sternum Contact on Lateral CXR)! -->
        <path d="M58,36 C68,34 77,38 77,52 L77,74 L58,72 Z" fill="#ef4444" fill-opacity="0.65" stroke="#fde047" stroke-width="1.3" stroke-dasharray="2.5 1.4"/>
        <path d="M62,46 L74,42 M70,40 L74,42 L71.5,45.5" fill="none" stroke="#fde047" stroke-width="1.3" stroke-linecap="round"/>
        ${tag(50, 12, 'RVH · RETROSTERNAL FILL', '#fde047')}
      </g>`;
    }
    if (id === 'lvh') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Down-and-Out Enlarged Left Ventricular Apex Plunging Toward Diaphragm! -->
        <path d="M62,48 C74,52 80,64 75,74 C67,77 56,74 54,66 Z" fill="#ef4444" fill-opacity="0.65" stroke="#fde047" stroke-width="1.3"/>
        <path d="M64,58 L75,70 M71,70 L75,70 L75,66" fill="none" stroke="#fde047" stroke-width="1.4" stroke-linecap="round"/>
        ${tag(68, 85, 'LVH · APEX DOWN & OUT', '#fde047')}
      </g>`;
    }
    if (id === 'pah') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Bulging Main PA Trunk + Dilated Central PAs + Peripheral Pruning! -->
        <circle cx="62" cy="37" r="7.2" fill="#ef4444" fill-opacity="0.82" stroke="#fde047" stroke-width="1.3"/>
        <ellipse cx="38" cy="43" rx="6.2" ry="7.2" fill="#f97316" fill-opacity="0.72" stroke="#fde047" stroke-width="1.1"/>
        <path d="M22,40 L26,44 M26,40 L22,44 M78,38 L82,42 M82,38 L78,42" stroke="#fde047" stroke-width="1.15" stroke-linecap="round"/>
        ${tag(50, 20, 'PAH · BULGING PA + PRUNING', '#fde047')}
      </g>`;
    }
    if (id === 'pvh') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Cephalization ("ANTLER SIGN"): Engorged Upper Lobe Pulmonary Veins Larger Than Lower! -->
        <path d="M39,40 C34,30 29,24 23,19 M37,35 C34,26 35,20 38,16 M61,38 C66,28 71,22 77,18 M63,34 C66,25 65,19 62,16"
              fill="none" stroke="#ef4444" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M39,40 C34,30 29,24 23,19 M61,38 C66,28 71,22 77,18" fill="none" stroke="#fde047" stroke-width="0.95" stroke-linecap="round"/>
        ${tag(50, 12, 'CEPHALIZATION (ANTLER)', '#fde047')}
      </g>`;
    }
    if (id === 'pericard') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Circumferential Glowing Cyan Fluid Halo Surrounding All 4 Heart Chambers Inside Pericardium! -->
        <ellipse cx="51" cy="46" rx="25.5" ry="22.5" fill="none" stroke="#38bdf8" stroke-width="4.8" stroke-opacity="0.75"/>
        <ellipse cx="51" cy="46" rx="27.5" ry="24.5" fill="none" stroke="#fde047" stroke-width="1.1" stroke-dasharray="2.5 1.5"/>
        ${tag(50, 14, 'PERICARDIAL EFFUSION', '#fde047')}
      </g>`;
    }
    if (id === 'dissect') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Crisp Intimal Flap Dividing True & False Lumen in Both Ascending (Stanford A) & Descending Aorta! -->
        <circle cx="43" cy="39" r="6.8" fill="#ef4444" fill-opacity="0.52" stroke="#fde047" stroke-width="1.2"/>
        <path d="M37.5,36.5 Q43,40 48.5,41.5" fill="none" stroke="#ffffff" stroke-width="1.65" stroke-linecap="round"/>
        <circle cx="62" cy="67.5" r="5.5" fill="#ef4444" fill-opacity="0.48" stroke="#fde047" stroke-width="1.1"/>
        <path d="M58,65 Q62,67.5 66,70" fill="none" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round"/>
        ${tag(50, 23, 'STANFORD A · INTIMAL FLAP', '#fde047')}
      </g>`;
    }
    if (id === 'aaa') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Ballooned Dilated Ascending Aorta (>4cm) with Crescentic Mural Thrombus! -->
        <circle cx="45.5" cy="40" r="11.5" fill="#ef4444" fill-opacity="0.62" stroke="#fde047" stroke-width="1.35"/>
        <path d="M35.5,35 C38,29 52,29 55.5,36 C51,33 41,33 35.5,35 Z" fill="#1e1b4b" fill-opacity="0.85" stroke="#fde047" stroke-width="0.7"/>
        ${tag(48, 22, 'AORTIC ANEURYSM (>4cm)', '#fde047')}
      </g>`;
    }
    if (id === 'coarct') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Classic FIGURE-3 SIGN at Aortic Knob + Inferior RIB NOTCHING (Ribs 3-8)! -->
        <path d="M57,21 C64,22 64,27 58,28.5 C65,30 65,36 57,37" fill="none" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M57,21 C64,22 64,27 58,28.5 C65,30 65,36 57,37" fill="none" stroke="#ef4444" stroke-width="1.0" stroke-linecap="round"/>
        ${[[20,32],[25,33],[19,40],[24,41],[78,32],[83,33],[79,40],[84,41]].map(([rx, ry]) =>
          `<circle cx="${rx}" cy="${ry}" r="1.35" fill="#ef4444" stroke="#fde047" stroke-width="0.5"/>`
        ).join('')}
        ${tag(50, 14, 'COARCT · FIGURE-3 + NOTCH', '#fde047')}
      </g>`;
    }
    if (id === 'tof') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Classic BOOT-SHAPED HEART (Coeur en Sabot: Upturned Apex + Concave PA Bay)! -->
        <path d="M40,44 C35,54 36,68 44,72 L70,68 C78,66 80,55 72,53 C64,51 60,44 55,39 Z" fill="#ef4444" fill-opacity="0.68" stroke="#fde047" stroke-width="1.35"/>
        <path d="M68,62 L75,54 M71,54 L75,54 L75,58" fill="none" stroke="#fde047" stroke-width="1.35" stroke-linecap="round"/>
        ${tag(50, 84, 'TOF · BOOT-SHAPED HEART', '#fde047')}
      </g>`;
    }
    if (id === 'tga') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Classic EGG-ON-A-STRING: Narrow Superior Vascular Pedicle + Egg-Shaped Tilted Heart! -->
        <line x1="50" y1="18" x2="50" y2="39" stroke="#fde047" stroke-width="2.2"/>
        <ellipse cx="52" cy="56" rx="18" ry="13.5" transform="rotate(-14 52 56)" fill="#f97316" fill-opacity="0.65" stroke="#fde047" stroke-width="1.35"/>
        ${tag(50, 84, 'TGA · EGG-ON-A-STRING', '#fde047')}
      </g>`;
    }
    if (id === 'tapvr') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Classic SNOWMAN / FIGURE-OF-8 Heart (Dilated Vertical Vein + SVC Upper Loop Over Heart)! -->
        <circle cx="50" cy="30" r="12.5" fill="#f97316" fill-opacity="0.62" stroke="#fde047" stroke-width="1.3"/>
        <ellipse cx="51" cy="57" rx="18.5" ry="15" fill="#ef4444" fill-opacity="0.52" stroke="#fde047" stroke-width="1.3"/>
        ${tag(50, 84, 'TAPVR · SNOWMAN SIGN', '#fde047')}
      </g>`;
    }
    if (id === 'ebstein') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Huge BOX-SHAPED Heart from Massive Right Atrial Enlargement! -->
        <rect x="24" y="38" width="52" height="36" rx="7" fill="#ef4444" fill-opacity="0.58" stroke="#fde047" stroke-width="1.4" stroke-dasharray="3 1.5"/>
        ${tag(50, 84, 'EBSTEIN · BOX-SHAPED RA', '#fde047')}
      </g>`;
    }
    if (id === 'mi_scar') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Bright Glowing Subendocardial-to-Transmural LGE MI Scar Arc in LV Lateral Wall Donut! -->
        <path d="M68,36 C78,43 78,57 68,64 C73,56 73,44 68,36 Z" fill="#ffffff" stroke="#fde047" stroke-width="1.45"/>
        <path d="M65,39 C72,45 72,55 65,61" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round"/>
        ${tag(54, 21, 'LGE · TRANSMURAL MI SCAR', '#fde047')}
      </g>`;
    }
    if (id === 'lad_sten') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Focal Bottleneck Narrowing ("WIDOW MAKER") in Proximal/Mid LAD! -->
        <circle cx="53.5" cy="51" r="7.5" fill="#ef4444" fill-opacity="0.34" stroke="#fde047" stroke-width="1.1" stroke-dasharray="2.2 1.3"/>
        <path d="M49,47 L52.5,51 L49,55 M58,47 L54.5,51 L58,55" fill="none" stroke="#fde047" stroke-width="1.4" stroke-linecap="round"/>
        ${tag(66, 35, 'LAD STENOSIS (BOTTLENECK)', '#fde047')}
      </g>`;
    }
    if (id === 'rca_occl') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Abrupt Contrast CUT-OFF Occlusion in Mid RCA! -->
        <circle cx="54" cy="45" r="7.5" fill="#ef4444" fill-opacity="0.38" stroke="#fde047" stroke-width="1.15"/>
        <path d="M49,41 L59,49 M59,41 L49,49" stroke="#fde047" stroke-width="1.75" stroke-linecap="round"/>
        <path d="M54,50 C52,62 50,74 58,82 L76,84" fill="none" stroke="#090d1a" stroke-width="3.6" stroke-dasharray="2.4 2" opacity="0.82"/>
        ${tag(66, 31, 'RCA TOTAL CUT-OFF', '#fde047')}
      </g>`;
    }
    if (id === 'calcif') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Bright Chalky Dense Calcium Plaques on All 3 Mercedes-Benz Aortic Valve Cusps! -->
        <circle cx="50" cy="41.5" r="2.2" fill="#ffffff" stroke="#fde047" stroke-width="0.9"/>
        <circle cx="46.5" cy="47.2" r="2.3" fill="#ffffff" stroke="#fde047" stroke-width="0.9"/>
        <circle cx="53.5" cy="47.2" r="2.1" fill="#ffffff" stroke="#fde047" stroke-width="0.9"/>
        <circle cx="50" cy="45" r="9.5" fill="none" stroke="#fde047" stroke-width="1.0" stroke-dasharray="2.2 1.4"/>
        ${tag(50, 23, 'AORTIC VALVE CALCIFICATION', '#fde047')}
      </g>`;
    }

    /* =========================================================================
     * ALL 33 ABD & GI PATHOLOGY OVERLAYS (AXR 8 · Barium 9 · US 6 · CT/MRI/Angio 10)
     * ========================================================================= */
    if (id === 'sbo') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Central Step-Ladder Dilated Small Bowel Loops (>3 cm) with Complete Valvulae Conniventes! -->
        ${[[40,38],[56,47],[42,57],[58,66]].map(([bx, by]) => `
          <rect x="${bx - 16}" y="${by - 5}" width="32" height="10" rx="5" fill="#f97316" fill-opacity="0.62" stroke="#fde047" stroke-width="1.2"/>
          <path d="M${bx - 11},${by - 4.5} L${bx - 11},${by + 4.5} M${bx - 5},${by - 4.5} L${bx - 5},${by + 4.5} M${bx + 1},${by - 4.5} L${bx + 1},${by + 4.5} M${bx + 7},${by - 4.5} L${bx + 7},${by + 4.5} M${bx + 12},${by - 4.5} L${bx + 12},${by + 4.5}" stroke="#ffffff" stroke-width="0.95" opacity="0.92"/>
        `).join('')}
        ${tag(50, 82, 'SBO · STEP-LADDER >3cm', '#fde047')}
      </g>`;
    }
    if (id === 'lbo') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Massively Dilated Peripheral Colon Frame (>6cm, Cecum >9cm) with Incomplete Haustra! -->
        <path d="M21,72 L21,40 C21,34 26,32 34,34 C46,36 58,35 74,29 C81,34 81,52 78,66" fill="none" stroke="#ef4444" stroke-opacity="0.68" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M21,72 L21,40 C21,34 26,32 34,34 C46,36 58,35 74,29 C81,34 81,52 78,66" fill="none" stroke="#fde047" stroke-width="1.35" stroke-dasharray="3.5 2"/>
        <circle cx="22" cy="70" r="8.5" fill="#ef4444" fill-opacity="0.55" stroke="#fde047" stroke-width="1.25"/>
        ${tag(50, 86, 'LBO · PERIPHERAL >6cm', '#fde047')}
      </g>`;
    }
    if (id === 'sigvolv') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Classic Giant Inverted-U COFFEE-BEAN SIGN Arising From Pelvis Toward RUQ! -->
        <g transform="rotate(-24 52 54)">
          <ellipse cx="42" cy="54" rx="12" ry="26" fill="#f97316" fill-opacity="0.65" stroke="#fde047" stroke-width="1.4"/>
          <ellipse cx="62" cy="54" rx="12" ry="26" fill="#ef4444" fill-opacity="0.62" stroke="#fde047" stroke-width="1.4"/>
          <line x1="52" y1="29" x2="52" y2="79" stroke="#ffffff" stroke-width="2.1" stroke-linecap="round"/>
        </g>
        ${tag(52, 16, 'SIGMOID VOLVULUS · COFFEE BEAN', '#fde047')}
      </g>`;
    }
    if (id === 'ileus') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Diffusely Dilated BOTH Small Bowel & Colon Loops Including Gas Down to Rectum! -->
        <path d="M22,68 L22,42 Q50,36 78,34 L78,64 Q64,76 50,86" fill="none" stroke="#38bdf8" stroke-opacity="0.62" stroke-width="10" stroke-linecap="round"/>
        ${[[42,46],[58,52],[44,61],[56,68]].map(([bx, by]) => `<ellipse cx="${bx}" cy="${by}" rx="12" ry="4.5" fill="#f97316" fill-opacity="0.58" stroke="#fde047" stroke-width="0.95"/>`).join('')}
        <circle cx="50" cy="87" r="5.5" fill="#38bdf8" fill-opacity="0.65" stroke="#fde047" stroke-width="1.15"/>
        ${tag(50, 15, 'PARALYTIC ILEUS · ALL LOOPS', '#fde047')}
      </g>`;
    }
    if (id === 'freeair2') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- RIGLER DOUBLE-WALL SIGN (Gas Inside + Outside Bowel Wall) + Bright Falciform Ligament Sign! -->
        <ellipse cx="52" cy="54" rx="17" ry="8.5" fill="#090d1a" fill-opacity="0.65" stroke="#ffffff" stroke-width="2.2"/>
        <ellipse cx="52" cy="54" rx="19.5" ry="11" fill="none" stroke="#fde047" stroke-width="1.15" stroke-dasharray="2.5 1.5"/>
        <ellipse cx="52" cy="54" rx="14.5" ry="6" fill="none" stroke="#38bdf8" stroke-width="1.05" stroke-dasharray="2 1.5"/>
        <!-- Falciform Ligament Vertical Bright Line Over RUQ -->
        <line x1="43" y1="16" x2="43" y2="36" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M18,24 Q30,14 44,18" fill="none" stroke="#fde047" stroke-width="2.0" stroke-linecap="round"/>
        ${tag(54, 75, 'RIGLER SIGN + FALCIFORM LIG', '#fde047')}
      </g>`;
    }
    if (id === 'ascites') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Ground-Glass Haziness Filling Flanks + Central Floating Bowel Loops! -->
        <path d="M10,16 L33,16 C28,44 28,68 35,88 L10,88 Z M90,16 L67,16 C72,44 72,68 65,88 L90,88 Z" fill="#38bdf8" fill-opacity="0.48" stroke="#7dd3fc" stroke-width="0.9"/>
        <path d="M12,76 Q50,94 88,76 L88,94 L12,94 Z" fill="#38bdf8" fill-opacity="0.52"/>
        <ellipse cx="50" cy="50" rx="16" ry="13" fill="#f97316" fill-opacity="0.42" stroke="#fde047" stroke-width="1.25" stroke-dasharray="2.5 1.5"/>
        ${tag(50, 84, 'ASCITES · FLOATING BOWEL', '#fde047')}
      </g>`;
    }
    if (id === 'calc') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- RUQ Faceted Gallstones + L1-L2 Pancreatic Calcifications + Renal Calculus! -->
        <g fill="#ffffff" stroke="#fde047" stroke-width="0.85">
          <polygon points="27,31 31,32 30,36 26,35"/><polygon points="32,33 36,34 35,38 31,37"/><polygon points="28,37 32,38 31,41 27,40"/>
          <circle cx="46" cy="33" r="1.4"/><circle cx="51" cy="31" r="1.6"/><circle cx="56" cy="30" r="1.5"/><circle cx="61" cy="29" r="1.7"/><circle cx="66" cy="27" r="1.4"/>
          <ellipse cx="65" cy="40" rx="3.2" ry="2.2"/>
        </g>
        <circle cx="57" cy="30" r="11" fill="none" stroke="#fde047" stroke-width="1.0" stroke-dasharray="2.4 1.5"/>
        ${tag(52, 82, 'CALC · GB / PANCREAS / RENAL', '#fde047')}
      </g>`;
    }
    if (id === 'dbubble') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Classic Neonatal DOUBLE BUBBLE SIGN (Dilated Stomach + Dilated D1) + Gasless Distal Abdomen! -->
        <circle cx="64" cy="28" r="14" fill="#f97316" fill-opacity="0.65" stroke="#fde047" stroke-width="1.5"/>
        <circle cx="38" cy="35" r="10.5" fill="#ef4444" fill-opacity="0.65" stroke="#fde047" stroke-width="1.5"/>
        <rect x="20" y="54" width="60" height="28" rx="8" fill="#090d1a" fill-opacity="0.58" stroke="#64748b" stroke-width="0.8" stroke-dasharray="2.5 2"/>
        <text x="50" y="70" text-anchor="middle" fill="#94a3b8" font-size="3.1" font-weight="800">GASLESS DISTAL BOWEL</text>
        ${tag(50, 88, 'DOUBLE BUBBLE · DUOD ATRESIA', '#fde047')}
      </g>`;
    }
    if (id === 'achalasia') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Dilated Esophagus Tapering Smoothly Into Classic BIRD-BEAK SIGN at Distal LES! -->
        <path d="M36,24 L62,24 C63,46 61,64 56,74 L55,84 L53,74 C44,64 36,48 36,24 Z" fill="#f97316" fill-opacity="0.56" stroke="#fde047" stroke-width="1.4"/>
        <circle cx="55" cy="79" r="6.5" fill="none" stroke="#ef4444" stroke-width="1.35" stroke-dasharray="2.2 1.4"/>
        ${tag(52, 16, 'ACHALASIA · BIRD-BEAK SIGN', '#fde047')}
      </g>`;
    }
    if (id === 'esoca') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Irregular Shouldered Circumferential APPLE-CORE Stricture in Mid-Esophagus! -->
        <path d="M40,46 C44,46 47,49 48,55 C47,61 44,64 40,64 Z M60,46 C56,46 53,49 52,55 C53,61 56,64 60,64 Z" fill="#ef4444" fill-opacity="0.82" stroke="#fde047" stroke-width="1.15"/>
        <circle cx="50" cy="55" r="11" fill="none" stroke="#fde047" stroke-width="1.1" stroke-dasharray="2.4 1.5"/>
        ${tag(52, 37, 'ESOPHAGEAL CA · APPLE-CORE', '#fde047')}
      </g>`;
    }
    if (id === 'zenker') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Contrast-Filled Posterior Pharyngeal Outpouching (Killian Dehiscence)! -->
        <path d="M44,12 C34,11 28,17 30,24 C32,29 40,28 45,22 Z" fill="#ef4444" fill-opacity="0.78" stroke="#fde047" stroke-width="1.35"/>
        <path d="M31,18 L43,18" stroke="#ffffff" stroke-width="1.0"/>
        ${tag(54, 34, 'ZENKER DIVERTICULUM POUCH', '#fde047')}
      </g>`;
    }
    if (id === 'gu') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Benign Lesser-Curvature Ulcer Crater Projecting Beyond Lumen + Radiating Smooth Folds! -->
        <path d="M50,31 C43,31 41,38 50,39 Z" fill="#ef4444" fill-opacity="0.88" stroke="#fde047" stroke-width="1.3"/>
        <path d="M51,35 L59,28 M51,35 L61,35 M51,35 L59,42" stroke="#fde047" stroke-width="1.2" stroke-linecap="round"/>
        ${tag(52, 22, 'BENIGN ULCER · CRATER + FOLDS', '#fde047')}
      </g>`;
    }
    if (id === 'pyloric') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Elongated Narrowed Pyloric Channel (STRING SIGN / DOUBLE TRACK) + Hypertrophied Muscle! -->
        <ellipse cx="42" cy="61.5" rx="7.5" ry="6" fill="#ef4444" fill-opacity="0.58" stroke="#fde047" stroke-width="1.2"/>
        <path d="M35,60.5 Q42,60 49,60.5 M35,62.8 Q42,62.3 49,62.8" fill="none" stroke="#ffffff" stroke-width="1.15" stroke-linecap="round"/>
        ${tag(50, 88, 'HPS · STRING / DOUBLE-TRACK', '#fde047')}
      </g>`;
    }
    if (id === 'crohn') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Terminal Ileum STRING SIGN + Ulcerated COBBLESTONE Mucosal Pattern! -->
        <path d="M27,72 C31,72 36,72 41,70" fill="none" stroke="#fde047" stroke-width="2.1" stroke-linecap="round"/>
        <ellipse cx="34" cy="72" rx="9" ry="5.5" fill="#ef4444" fill-opacity="0.48" stroke="#fde047" stroke-width="1.15" stroke-dasharray="2.2 1.4"/>
        ${[[31,70],[35,70],[33,73.5],[37,73.5]].map(([cx, cy]) => `<rect x="${cx}" y="${cy}" width="2.5" height="2.2" rx="0.8" fill="#ffffff" stroke="#ef4444" stroke-width="0.4"/>`).join('')}
        ${tag(50, 88, 'CROHN · COBBLESTONE + STRING', '#fde047')}
      </g>`;
    }
    if (id === 'uc') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Featureless Ahaustral Narrowed LEAD-PIPE Descending & Sigmoid Colon! -->
        <path d="M79,26 C81,38 80,52 76,66 C71,75 60,79 51,84 L50,92" fill="none" stroke="#ef4444" stroke-opacity="0.72" stroke-width="7.2" stroke-linecap="round"/>
        <path d="M79,26 C81,38 80,52 76,66 C71,75 60,79 51,84 L50,92" fill="none" stroke="#fde047" stroke-width="1.35" stroke-linecap="round"/>
        ${tag(52, 54, 'UC · LEAD-PIPE COLON (NO HAUSTRA)', '#fde047')}
      </g>`;
    }
    if (id === 'coloca') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Classic Annular Shouldered APPLE-CORE Carcinoma in Sigmoid Colon! -->
        <path d="M54,73 C57,76 63,76 66,73 L66,83 C63,80 57,80 54,83 Z" fill="#ef4444" fill-opacity="0.84" stroke="#fde047" stroke-width="1.25"/>
        <circle cx="60" cy="78" r="9.5" fill="none" stroke="#fde047" stroke-width="1.1" stroke-dasharray="2.4 1.5"/>
        ${tag(52, 62, 'COLON CA · APPLE-CORE SIGN', '#fde047')}
      </g>`;
    }
    if (id === 'intuss') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Telescoping COILED-SPRING / MENISCUS Filling Defect at Hepatic Flexure! -->
        <ellipse cx="26" cy="31" rx="8.5" ry="7.5" fill="#ef4444" fill-opacity="0.62" stroke="#fde047" stroke-width="1.3"/>
        <path d="M21,28 C25,25 30,27 29,31 C28,35 22,34 22,31 C22,29 26,28 26,31" fill="none" stroke="#ffffff" stroke-width="1.35" stroke-linecap="round"/>
        ${tag(52, 16, 'INTUSSUSCEPTION · COILED SPRING', '#fde047')}
      </g>`;
    }
    if (id === 'gallstone') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Hyperechoic Stone in Dependent GB + Crisp Jet-Black CLEAN ACOUSTIC SHADOW Posteriorly! -->
        <polygon points="48,60 58,60 66,88 42,88" fill="#020617" fill-opacity="0.92" stroke="#64748b" stroke-width="0.6" stroke-dasharray="2 1.5"/>
        <ellipse cx="53" cy="59" rx="5.2" ry="3.4" fill="#ffffff" stroke="#fde047" stroke-width="1.35"/>
        <text x="54" y="79" text-anchor="middle" fill="#94a3b8" font-size="2.0" font-weight="800">SHADOW</text>
        ${tag(50, 16, 'GALLSTONE + ACOUSTIC SHADOW', '#fde047')}
      </g>`;
    }
    if (id === 'cholecystitis') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Diffusely Thickened GB Wall (>3mm) + Impacted Neck Stone + Pericholecystic Fluid Halo! -->
        <path d="M40,46 C46,45 56,48 64,54 C70,59 69,67 61,68 C52,69 44,62 41,54 C39,50 38,47 40,46 Z" fill="none" stroke="#ef4444" stroke-width="3.8" stroke-opacity="0.82"/>
        <path d="M40,46 C46,45 56,48 64,54 C70,59 69,67 61,68 C52,69 44,62 41,54 C39,50 38,47 40,46 Z" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="2.5 1.5"/>
        <circle cx="42" cy="48" r="2.6" fill="#ffffff" stroke="#fde047" stroke-width="1.0"/>
        ${tag(50, 16, 'CHOLECYSTITIS · WALL >3mm', '#fde047')}
      </g>`;
    }
    if (id === 'cbdstone') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Dilated CBD (>6mm) Anterior to PV + Bright Impacted Intraductal Stone + Shadow! -->
        <circle cx="35.5" cy="38.5" r="5.4" fill="#ef4444" fill-opacity="0.52" stroke="#fde047" stroke-width="1.35"/>
        <circle cx="35.5" cy="38.5" r="2.3" fill="#ffffff" stroke="#fde047" stroke-width="0.8"/>
        <polygon points="33.5,41 37.5,41 40,62 31,62" fill="#020617" fill-opacity="0.72"/>
        ${tag(52, 16, 'CBD STONE · DILATED DUCT >6mm', '#fde047')}
      </g>`;
    }
    if (id === 'fatty') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Diffusely Hyperechoic "BRIGHT LIVER" Parenchyma + Posterior Beam Attenuation! -->
        <path d="M12,56 C10,36 22,22 46,20 C68,18 82,25 84,36 C82,48 68,54 56,58 C46,66 22,68 12,56 Z" fill="#fef08a" fill-opacity="0.48" stroke="#fde047" stroke-width="1.3"/>
        <path d="M14,68 L84,68 L90,85 Q50,94 10,85 Z" fill="#020617" fill-opacity="0.55"/>
        ${tag(50, 84, 'FATTY LIVER · BRIGHT PARENCHYMA', '#fde047')}
      </g>`;
    }
    if (id === 'abscess_liver') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Hypoechoic Clustered / Target Liver Abscess with Thick Enhancing Rim & Debris! -->
        <circle cx="28" cy="44" r="9.5" fill="#090d1a" fill-opacity="0.78" stroke="#ef4444" stroke-width="2.0"/>
        <circle cx="28" cy="44" r="11" fill="none" stroke="#fde047" stroke-width="1.0" stroke-dasharray="2.4 1.4"/>
        <circle cx="25" cy="42" r="3.2" fill="#334155" stroke="#fb7185" stroke-width="0.6"/>
        <circle cx="31" cy="46" r="3.4" fill="#334155" stroke="#fb7185" stroke-width="0.6"/>
        ${tag(52, 16, 'LIVER ABSCESS · TARGET/CLUSTER', '#fde047')}
      </g>`;
    }
    if (id === 'fast') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Unmistakable Jet-Black ANECHOIC FLUID STRIPE Inside Morison's Pouch (FAST Positive!) -->
        <path d="M31,54 C42,49 54,48 66,45 C65,51 54,56 41,58 C35,59 31,57 31,54 Z" fill="#020617" fill-opacity="0.96" stroke="#38bdf8" stroke-width="1.45"/>
        <path d="M31,54 C42,49 54,48 66,45" fill="none" stroke="#fde047" stroke-width="1.1" stroke-dasharray="2.4 1.4"/>
        ${tag(50, 16, 'FAST (+) · MORISON FLUID STRIPE', '#fde047')}
      </g>`;
    }
    if (id === 'malrot') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Classic WHIRLPOOL SIGN: SMV & Mesentery Swirling Clockwise Around SMA! -->
        <circle cx="49" cy="48" r="10.5" fill="#ef4444" fill-opacity="0.34" stroke="#fde047" stroke-width="1.2" stroke-dasharray="2.4 1.4"/>
        <path d="M49,48 C52,44 56,47 55,52 C53,57 44,57 42,51 C40,44 47,38 54,41 C59,43 60,51 57,56" fill="none" stroke="#38bdf8" stroke-width="2.1" stroke-linecap="round"/>
        <circle cx="49" cy="48" r="2.6" fill="#ef4444" stroke="#ffffff" stroke-width="0.7"/>
        ${tag(50, 16, 'MALROTATION · WHIRLPOOL SIGN', '#fde047')}
      </g>`;
    }
    if (id === 'appendicitis') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Dilated Thick-Walled Appendix (>6mm) + Bright Appendicolith + Periappendiceal Fat Stranding! -->
        <circle cx="29" cy="59" r="11" fill="#f97316" fill-opacity="0.32" stroke="#f97316" stroke-width="0.9" stroke-dasharray="2 1.6"/>
        <path d="M26,55 Q33,59 31,66" fill="none" stroke="#ef4444" stroke-width="5.2" stroke-linecap="round"/>
        <path d="M26,55 Q33,59 31,66" fill="none" stroke="#fde047" stroke-width="1.2" stroke-linecap="round"/>
        <circle cx="29" cy="59" r="2.1" fill="#ffffff" stroke="#fde047" stroke-width="0.8"/>
        ${tag(50, 16, 'APPENDICITIS >6mm + FECALITH', '#fde047')}
      </g>`;
    }
    if (id === 'diverticulitis') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Inflamed Sigmoid Outpouchings (Diverticula) + Wall Thickening + Fat Stranding! -->
        <ellipse cx="55" cy="79" rx="14" ry="8.5" fill="#f97316" fill-opacity="0.38" stroke="#fde047" stroke-width="1.15" stroke-dasharray="2.4 1.4"/>
        ${[[46,76],[51,73],[59,74],[63,79],[54,84]].map(([dx, dy]) => `<circle cx="${dx}" cy="${dy}" r="2.4" fill="#ef4444" stroke="#fde047" stroke-width="0.8"/>`).join('')}
        ${tag(50, 62, 'SIGMOID DIVERTICULITIS + STRAND', '#fde047')}
      </g>`;
    }
    if (id === 'hcc') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Classic LI-RADS HCC: Arterial Hyperenhancement + Portovenous Washout + Enhancing Capsule! -->
        <circle cx="30" cy="35" r="8.5" fill="#ef4444" fill-opacity="0.72" stroke="#fde047" stroke-width="1.7"/>
        <circle cx="30" cy="35" r="5.2" fill="#1e293b" fill-opacity="0.65" stroke="#fb7185" stroke-width="1.1" stroke-dasharray="2 1.2"/>
        ${tag(50, 13, 'HCC · APHE + WASHOUT + CAPSULE', '#fde047')}
      </g>`;
    }
    if (id === 'hemangioma') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Classic Hepatic Hemangioma: Peripheral Nodular Discontinuous Enhancement + Centripetal Fill-In! -->
        <circle cx="24" cy="31" r="8.8" fill="#0f172a" fill-opacity="0.58" stroke="#38bdf8" stroke-width="0.9" stroke-dasharray="2 1.5"/>
        ${[[24,23],[31,26],[32,33],[27,39],[19,38],[16,31],[18,25]].map(([nx, ny]) => `<circle cx="${nx}" cy="${ny}" r="2.0" fill="#fde047" stroke="#ef4444" stroke-width="0.65"/>`).join('')}
        <path d="M24,26 L24,29 M29,31 L26,31 M24,36 L24,33 M19,31 L22,31" stroke="#ffffff" stroke-width="0.95" stroke-linecap="round"/>
        ${tag(50, 13, 'HEMANGIOMA · NODULAR FILL-IN', '#fde047')}
      </g>`;
    }
    if (id === 'pancreatitis') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Swollen Edematous Pancreas + Hazy Peripancreatic Fat Stranding & Fluid Collections! -->
        <ellipse cx="48" cy="48" rx="18" ry="11.5" fill="#f97316" fill-opacity="0.42" stroke="#fde047" stroke-width="1.2" stroke-dasharray="2.4 1.5"/>
        <path d="M32,42 L26,37 M38,37 L35,31 M58,38 L64,33 M64,48 L71,48 M56,57 L62,62" stroke="#38bdf8" stroke-width="1.35" stroke-linecap="round"/>
        ${tag(50, 16, 'PANCREATITIS · FAT STRANDING', '#fde047')}
      </g>`;
    }
    if (id === 'panc_ca') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Hypodense Pancreatic Head Mass + Classic DOUBLE-DUCT SIGN (Dilated CBD + Dilated PD)! -->
        <circle cx="42" cy="48" r="7.5" fill="#1e1b4b" fill-opacity="0.88" stroke="#ef4444" stroke-width="1.5"/>
        <!-- Dilated CBD + Dilated Pancreatic Duct ("Double Duct") -->
        <path d="M36,36 C37,41 38,44 39,47" fill="none" stroke="#5eead4" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M47,47 C54,46 62,46 69,48" fill="none" stroke="#fde047" stroke-width="3.0" stroke-linecap="round"/>
        ${tag(50, 16, 'PANC CA · DOUBLE-DUCT SIGN', '#fde047')}
      </g>`;
    }
    if (id === 'splenic_lac') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Jagged Hypodense Laceration Cleft Through Spleen + Surrounding Hemoperitoneum! -->
        <path d="M74,36 C86,34 94,43 91,58 C88,67 74,66 71,56" fill="none" stroke="#ef4444" stroke-width="3.8" stroke-opacity="0.72"/>
        <path d="M76,44 L83,48 L79,53 L87,56" fill="none" stroke="#090d1a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M76,44 L83,48 L79,53 L87,56" fill="none" stroke="#fde047" stroke-width="1.0" stroke-linecap="round" stroke-linejoin="round"/>
        ${tag(52, 16, 'SPLENIC LACERATION + HEMOPERIT', '#fde047')}
      </g>`;
    }
    if (id === 'portal_ht') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Nodular Shrunken Cirrhotic Liver + Splenomegaly + Varices + Bilateral Ascites! -->
        <path d="M14,22 Q18,16 24,18 Q30,13 36,17 Q42,14 45,20 Q40,28 32,30 Q25,35 16,33 Z" fill="#ef4444" fill-opacity="0.58" stroke="#fde047" stroke-width="1.3"/>
        <ellipse cx="81" cy="34" rx="9" ry="16" fill="#a855f7" fill-opacity="0.62" stroke="#fde047" stroke-width="1.3"/>
        <path d="M56,28 Q62,24 65,30 Q60,34 66,36" fill="none" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M10,36 L16,36 L16,74 L10,74 Z M84,54 L90,54 L90,78 L84,78 Z" fill="#38bdf8" fill-opacity="0.48"/>
        ${tag(50, 84, 'CIRRHOSIS · SPLENOMEG + ASCITES', '#fde047')}
      </g>`;
    }
    if (id === 'gisbleed') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Vivid ACTIVE CONTRAST BLUSH / EXTRAVASATION Pooling Outside GDA Into Duodenum! -->
        <circle cx="36" cy="60" r="8.5" fill="#ef4444" fill-opacity="0.72" stroke="#fde047" stroke-width="1.4"/>
        <path d="M35,58 C31,61 29,67 34,70 C40,72 44,66 41,61 Z" fill="#fde047" fill-opacity="0.88" stroke="#ef4444" stroke-width="1.0"/>
        <circle cx="36" cy="60" r="12.5" fill="none" stroke="#fde047" stroke-width="1.05" stroke-dasharray="2.4 1.4"/>
        ${tag(54, 16, 'GI BLEED · ACTIVE CONTRAST BLUSH', '#fde047')}
      </g>`;
    }

    /* =========================================================================
     * URO & PELVIS VIVID PATHOLOGY OVERLAYS (ALL 24 LESIONS!)
     * ========================================================================= */
    if (id === 'stone_kub') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Radiopaque White Ureteric Stone + Highlighted 3 Narrowing Sites (PUJ / Pelvic Brim / VUJ)! -->
        <path d="M38,35 C41,44 42,55 40,70 C40,76 42,80 45,82" fill="none" stroke="#fde047" stroke-width="1.4" stroke-dasharray="2.4 1.6" opacity="0.88"/>
        <circle cx="38" cy="35" r="2.6" fill="#ef4444" fill-opacity="0.45" stroke="#fde047" stroke-width="0.9"/>
        <circle cx="40" cy="70" r="2.6" fill="#ef4444" fill-opacity="0.45" stroke="#fde047" stroke-width="0.9"/>
        <circle cx="45" cy="82" r="2.6" fill="#ef4444" fill-opacity="0.45" stroke="#fde047" stroke-width="0.9"/>
        <!-- Vivid Bright White Stone at Mid-Ureter -->
        <circle cx="40" cy="62" r="5.8" fill="#ef4444" fill-opacity="0.32" stroke="#fde047" stroke-width="1.15" stroke-dasharray="2.2 1.3"/>
        <ellipse cx="40" cy="62" rx="2.7" ry="2.0" transform="rotate(-18 40 62)" fill="#ffffff" stroke="#fde047" stroke-width="0.95"/>
        ${tag(50, 12, 'URETERIC STONE · 3 NARROWINGS', '#fde047')}
      </g>`;
    }
    if (id === 'staghorn') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Classic STAGHORN CALCULUS (Bright Branching Antler Filling Entire Rt Renal Pelvis & Calyces!) -->
        <path d="M35,33 C33,28 29,24 25,22 M35,33 C31,30 27,29 23,29 M35,33 C32,35 28,36 25,38 M35,33 C37,33 38,35 37,37"
              fill="none" stroke="#fde047" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.55"/>
        <path d="M35,33 C33,28 29,24 25,22 M35,33 C31,30 27,29 23,29 M35,33 C32,35 28,36 25,38 M35,33 C37,33 38,35 37,37"
              fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="25" cy="22" r="1.8" fill="#ffffff" stroke="#fde047" stroke-width="0.6"/>
        <circle cx="23" cy="29" r="1.8" fill="#ffffff" stroke="#fde047" stroke-width="0.6"/>
        <circle cx="25" cy="38" r="1.8" fill="#ffffff" stroke="#fde047" stroke-width="0.6"/>
        <ellipse cx="30" cy="30" rx="11" ry="13.5" fill="none" stroke="#ef4444" stroke-width="1.1" stroke-dasharray="2.4 1.5"/>
        ${tag(52, 12, 'STAGHORN CALCULUS · ANTLER CAST', '#fde047')}
      </g>`;
    }
    if (id === 'emphys') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- EMPHYSEMATOUS PYELONEPHRITIS: Mottled Jet-Black Gas Bubbles & Crescent Gas Inside Rt Renal Parenchyma! -->
        <ellipse cx="30" cy="30" rx="10.5" ry="13.5" fill="#ef4444" fill-opacity="0.32" stroke="#fde047" stroke-width="1.2" stroke-dasharray="2.4 1.4"/>
        ${[[26,23,2.3],[31,21,1.9],[24,29,2.5],[30,28,2.1],[34,31,1.8],[26,35,2.4],[32,36,2.0],[28,40,1.7]].map(([gx, gy, gr]) =>
          `<circle cx="${gx}" cy="${gy}" r="${gr}" fill="#020617" stroke="#fde047" stroke-width="0.75"/>`).join('')}
        <path d="M22,22 C19,27 19,34 23,39" fill="none" stroke="#020617" stroke-width="2.4" stroke-linecap="round"/>
        ${tag(52, 12, 'EMPHYSEMATOUS PYELO · GAS IN KIDNEY', '#fde047')}
      </g>`;
    }
    if (id === 'tcc') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- UROTHELIAL CARCINOMA (TCC): Irregular Dark Filling Defect in Renal Pelvis (+ Bladder Wall Defect) on IVU! -->
        <path d="M32.5,31.5 C35,30 38.5,32 38,36 C36.5,38 33.5,37.5 32.5,35 Z" fill="#090d1a" fill-opacity="0.94" stroke="#ef4444" stroke-width="1.45"/>
        <circle cx="35.5" cy="34.5" r="6.8" fill="none" stroke="#fde047" stroke-width="1.05" stroke-dasharray="2.2 1.4"/>
        <!-- Secondary Bladder Wall Filling Defect -->
        <path d="M55,81 C59,81 62,84 61,88 C58,89 55,87 55,81 Z" fill="#090d1a" fill-opacity="0.9" stroke="#fb7185" stroke-width="1.0"/>
        ${tag(50, 15, 'TCC · FILLING DEFECT (PELVIS/BLADDER)', '#fde047')}
      </g>`;
    }
    if (id === 'duplex') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- DUPLEX COLLECTING SYSTEM + Classic DROOPING LILY SIGN (Obstructed Upper Pole Pushing Lower Pole Down & Out!) -->
        <!-- Obstructed Non-Opacified Swollen Upper Pole Mass -->
        <circle cx="28" cy="21" r="6.8" fill="#ef4444" fill-opacity="0.45" stroke="#fde047" stroke-width="1.25" stroke-dasharray="2.2 1.3"/>
        <!-- Lower Pole Calyces Drooping Downward & Laterally ("Drooping Lily"!) -->
        <path d="M35,36 C31,34 26,35 22,38 M35,36 C30,38 26,41 24,44 M35,36 C32,40 30,43 29,46" fill="none" stroke="#5eead4" stroke-width="2.1" stroke-linecap="round"/>
        <!-- Bifid / Double Ureter Descending -->
        <path d="M33,27 C36,36 37,46 37.5,56 C38,65 39,74 43,82" fill="none" stroke="#fde047" stroke-width="1.65" stroke-dasharray="2.6 1.4" stroke-linecap="round"/>
        <!-- Downward Push Arrow -->
        <path d="M27,26 L23,34 M21,31 L23,34 L26,32" fill="none" stroke="#fde047" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
        ${tag(50, 15, 'DUPLEX SYSTEM · DROOPING LILY SIGN', '#fde047')}
      </g>`;
    }
    if (id === 'vur') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- VESICOURETERAL REFLUX (VUR) on VCUG: Bright Contrast Refluxing UP Into Dilated Tortuous Ureter! -->
        <path d="M30,14 C23,12 18,18 22,24 C26,30 16,35 20,42 C24,47 32,44 30,36" fill="none" stroke="#ef4444" stroke-width="5.6" stroke-linecap="round" opacity="0.55"/>
        <path d="M32,16 C25,17 20,22 23,28 C25,33 17,38 20,45" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M32,16 C25,17 20,22 23,28 C25,33 17,38 20,45" fill="none" stroke="#38bdf8" stroke-width="1.3" stroke-linecap="round"/>
        <!-- Upward Reflux Flow Arrows -->
        <path d="M27,13 L23,9 M21,12 L23,9 L26,10" fill="none" stroke="#fde047" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="21" cy="10" r="4.8" fill="#fde047" fill-opacity="0.35" stroke="#fde047" stroke-width="1.1"/>
        ${tag(54, 86, 'VUR · CONTRAST REFLUX UP URETER', '#fde047')}
      </g>`;
    }
    if (id === 'puv') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- POSTERIOR URETHRAL VALVE (PUV): Classic KEYHOLE SIGN (Thick Trabeculated Bladder + Dilated Posterior Urethra!) -->
        <!-- Trabeculated Thick-Walled Bladder Top of Keyhole -->
        <path d="M21,17 C21,6 59,6 59,17 C59,26 50,29 45,30 C39,29 21,26 21,17 Z" fill="#ef4444" fill-opacity="0.28" stroke="#fde047" stroke-width="1.6" stroke-dasharray="2.4 1.2"/>
        <!-- Markedly Dilated Posterior / Prostatic Urethra (Bottom Bulb of Keyhole!) -->
        <path d="M38,29 L52,29 C54,36 53,42 47.5,43 C42,42 36,36 38,29 Z" fill="#fde047" fill-opacity="0.72" stroke="#ef4444" stroke-width="1.6"/>
        <!-- Abrupt Valve Cutoff Line -->
        <line x1="41" y1="43.5" x2="54" y2="43.5" stroke="#ef4444" stroke-width="2.0" stroke-linecap="round"/>
        ${tag(54, 86, 'PUV · KEYHOLE SIGN + TRABECULATION', '#fde047')}
      </g>`;
    }
    if (id === 'urethral_inj') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- URETHRAL INJURY on RGU: Vivid Irregular Contrast Extravasation Cloud at Membranous/Bulbar Junction! -->
        <path d="M47,47 C54,43 62,48 61,55 C60,62 50,65 44,60 C39,56 42,49 47,47 Z" fill="#ef4444" fill-opacity="0.62" stroke="#fde047" stroke-width="1.45" stroke-dasharray="2.4 1.3"/>
        <path d="M49,50 C54,49 58,53 56,58 C53,61 47,59 46,55 Z" fill="#fde047" fill-opacity="0.88"/>
        <!-- Leak Droplets -->
        <circle cx="63" cy="52" r="1.6" fill="#fde047"/><circle cx="42" cy="61" r="1.5" fill="#fde047"/>
        ${tag(52, 86, 'URETHRAL INJURY · CONTRAST LEAK', '#fde047')}
      </g>`;
    }
    if (id === 'hydro_us') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- HYDRONEPHROSIS on US: Interconnected Jet-Black Anechoic Dilated Calyces & Pelvis ("BEAR-PAW SIGN"!) -->
        <ellipse cx="49" cy="51" rx="11.5" ry="6.2" transform="rotate(-8 49 51)" fill="#020617" fill-opacity="0.95" stroke="#38bdf8" stroke-width="1.4"/>
        <!-- Communicating Dilated Calyceal "Toes" -->
        ${[[34,45,4.2],[42,42,4.4],[53,41,4.4],[62,45,4.2],[41,59,3.8],[55,58,3.8]].map(([cx0, cy0, r0]) =>
          `<circle cx="${cx0}" cy="${cy0}" r="${r0}" fill="#020617" fill-opacity="0.94" stroke="#38bdf8" stroke-width="1.15"/>`).join('')}
        <path d="M37,47 L43,49 M44,45 L47,48 M52,44 L51,48 M59,47 L55,49 M43,56 L46,53 M54,55 L52,53" stroke="#020617" stroke-width="3.6" stroke-linecap="round"/>
        <ellipse cx="49" cy="51" rx="22" ry="13.5" transform="rotate(-8 49 51)" fill="none" stroke="#fde047" stroke-width="1.05" stroke-dasharray="2.4 1.5"/>
        ${tag(50, 14, 'HYDRONEPHROSIS · BEAR-PAW SIGN', '#fde047')}
      </g>`;
    }
    if (id === 'cyst') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- SIMPLE RENAL CYST (Bosniak I): Round Thin-Walled Jet-Black Anechoic Cyst + Bright Posterior Acoustic Enhancement! -->
        <!-- Posterior Acoustic Enhancement Beam Directly Deep to Cyst -->
        <path d="M18,39 L32,39 L37,72 L13,72 Z" fill="#fde047" fill-opacity="0.22"/>
        <path d="M19,40 L14,71 M31,40 L36,71" stroke="#fde047" stroke-width="0.9" stroke-dasharray="2 1.4" opacity="0.8"/>
        <!-- Crisp Round Anechoic Cyst -->
        <circle cx="25" cy="35" r="7.5" fill="#020617" fill-opacity="0.96" stroke="#5eead4" stroke-width="1.5"/>
        ${tag(52, 14, 'SIMPLE CYST · ANECHOIC + ENHANCE', '#fde047')}
      </g>`;
    }
    if (id === 'bph') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- BPH: Markedly Enlarged Bilobed Prostate Indenting Bladder Floor + Post-Void Residual (PVR)! -->
        <path d="M35,72 C35,55 46,50 50,55 C54,50 65,55 65,72 C65,79 58,82 50,82 C42,82 35,79 35,72 Z"
              fill="#ef4444" fill-opacity="0.62" stroke="#fde047" stroke-width="1.55"/>
        <!-- Upward Intravesical Protrusion Arrows -->
        <path d="M50,63 L50,53 M47,56 L50,53 L53,56" fill="none" stroke="#fde047" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Residual Urine Pool in Bladder -->
        <path d="M27,41 Q50,47 73,41 C71,52 62,56 50,54 C38,56 29,52 27,41 Z" fill="#38bdf8" fill-opacity="0.32" stroke="#38bdf8" stroke-width="0.9" stroke-dasharray="2 1.4"/>
        ${tag(50, 14, 'BPH · BLADDER INDENTATION + PVR', '#fde047')}
      </g>`;
    }
    if (id === 'ovary_torsion') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- OVARIAN TORSION: Enlarged Edematous Ovary + Peripheral Follicles ("STRING OF PEARLS") + Absent Doppler Flow! -->
        <ellipse cx="74" cy="55" rx="15.5" ry="12" transform="rotate(-12 74 55)" fill="#ef4444" fill-opacity="0.52" stroke="#fde047" stroke-width="1.5"/>
        <!-- Peripheral Displaced Follicles ("String of Pearls") -->
        ${[[62,52],[65,46],[72,44],[80,46],[86,51],[86,58],[81,64],[73,66],[65,63],[61,58]].map(([fx, fy]) =>
          `<circle cx="${fx}" cy="${fy}" r="2.1" fill="#020617" stroke="#5eead4" stroke-width="0.75"/>`).join('')}
        <!-- Absent Flow Cross Symbol -->
        <path d="M70,51 L78,59 M78,51 L70,59" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/>
        ${tag(50, 14, 'OVARIAN TORSION · PEARLS + NO FLOW', '#fde047')}
      </g>`;
    }
    if (id === 'ectopic') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- RUPTURED ECTOPIC PREGNANCY: Thick Echogenic TUBAL RING Adnexal Mass + Free Fluid in Pouch of Douglas + Empty Uterus! -->
        <!-- Thick Echogenic Tubal Ring ("Ring of Fire") between Uterus & Ovary -->
        <circle cx="65" cy="48" r="6.8" fill="#020617" fill-opacity="0.92" stroke="#ef4444" stroke-width="2.6"/>
        <circle cx="65" cy="48" r="8.6" fill="none" stroke="#fde047" stroke-width="1.1" stroke-dasharray="2.2 1.3"/>
        <!-- Jet-Black Free Fluid / Hemoperitoneum Pooling in Pouch of Douglas! -->
        <path d="M40,74 C52,70 68,70 79,74 C76,84 67,89 58,88 C48,87 42,82 40,74 Z" fill="#020617" fill-opacity="0.95" stroke="#38bdf8" stroke-width="1.55"/>
        <text x="59" y="81.5" text-anchor="middle" fill="#38bdf8" font-size="2.6" font-weight="800">HEMOPERITONEUM</text>
        ${tag(50, 14, 'ECTOPIC · TUBAL RING + FREE FLUID', '#fde047')}
      </g>`;
    }
    if (id === 'stone_ct') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- NCCT KUB URETERIC STONE: Bright White Calcific Dot + SOFT-TISSUE RIM SIGN + Perinephric Fat Stranding! -->
        <!-- Perinephric Fat Stranding Wisps Around Rt Kidney -->
        <path d="M18,41 L12,38 M17,48 L11,49 M22,54 L18,59 M34,37 L38,32" stroke="#f97316" stroke-width="1.3" stroke-linecap="round" opacity="0.88"/>
        <!-- Thick Edematous Ureteric Wall ("Soft-Tissue Rim Sign") -->
        <circle cx="40" cy="60" r="6.5" fill="#ef4444" fill-opacity="0.52" stroke="#fde047" stroke-width="1.35"/>
        <!-- Bright White Hyperdense Stone Inside Rim -->
        <circle cx="40" cy="60" r="2.7" fill="#ffffff" stroke="#fde047" stroke-width="0.9"/>
        ${tag(50, 15, 'URETERIC STONE · SOFT-TISSUE RIM SIGN', '#fde047')}
      </g>`;
    }
    if (id === 'pyelo') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- ACUTE PYELONEPHRITIS: Swollen Rt Kidney + Wedge-Shaped STRIATED NEPHROGRAM (Tiger Stripes) + Fat Stranding! -->
        <ellipse cx="26" cy="55" rx="14.5" ry="13.5" fill="#f97316" fill-opacity="0.28" stroke="#fde047" stroke-width="1.15" stroke-dasharray="2.4 1.4"/>
        <!-- Wedge-shaped Hypoenhancing Striations Radiating From Hilum to Cortex -->
        <path d="M31,53 L18,47 L16,52 L31,54 Z M31,56 L16,56 L18,61 L31,57 Z M32,58 L22,64 L27,66 L33,59 Z"
              fill="#090d1a" fill-opacity="0.85" stroke="#ef4444" stroke-width="0.9"/>
        <path d="M14,48 L9,45 M13,56 L8,57 M17,64 L12,68" stroke="#f97316" stroke-width="1.25" stroke-linecap="round"/>
        ${tag(50, 15, 'PYELONEPHRITIS · STRIATED NEPHROGRAM', '#fde047')}
      </g>`;
    }
    if (id === 'rcc') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- RENAL CELL CARCINOMA (RCC): Heterogeneous Exophytic Enhancing Mass on Lt Kidney + Renal Vein Tumor Thrombus! -->
        <circle cx="77" cy="50" r="10.5" fill="#ef4444" fill-opacity="0.72" stroke="#fde047" stroke-width="1.6"/>
        <!-- Heterogeneous Central Necrosis -->
        <ellipse cx="79" cy="49" rx="4.2" ry="3.2" fill="#090d1a" fill-opacity="0.82" stroke="#fb7185" stroke-width="0.8"/>
        <!-- Tumor Thrombus Invading Lt Renal Vein Toward IVC -->
        <path d="M67,50 C62,47 56,46 50,46.5" fill="none" stroke="#fde047" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M67,50 C62,47 56,46 50,46.5" fill="none" stroke="#ef4444" stroke-width="1.6" stroke-linecap="round"/>
        ${tag(50, 15, 'RCC · EXOPHYTIC MASS + VEIN THROMBUS', '#fde047')}
      </g>`;
    }
    if (id === 'aml') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- ANGIOMYOLIPOMA (AML): Well-Defined Renal Mass With Dark MACROSCOPIC FAT (HU < -20) + Internal Vessels! -->
        <circle cx="75" cy="60" r="9.2" fill="#020617" fill-opacity="0.92" stroke="#fde047" stroke-width="1.5"/>
        <!-- Macroscopic Fat Pockets (Dark Black) + Tortuous Angiomatous Vessels -->
        <circle cx="72" cy="58" r="3.4" fill="#18202c" stroke="#fde047" stroke-width="0.7"/>
        <path d="M71,62 Q76,58 79,63 M74,55 Q78,59 81,56" fill="none" stroke="#ef4444" stroke-width="1.5" stroke-linecap="round"/>
        <text x="75" y="61" text-anchor="middle" fill="#fde047" font-size="2.35" font-weight="800">FAT</text>
        ${tag(50, 15, 'AML · MACROSCOPIC FAT (HU < -20)', '#fde047')}
      </g>`;
    }
    if (id === 'renal_trauma') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- RENAL LACERATION + Subcapsular / Perinephric Hematoma! -->
        <!-- Crescentic Subcapsular / Perinephric Hematoma -->
        <path d="M22,42 C10,44 9,64 23,68 C17,62 16,49 22,42 Z" fill="#ef4444" fill-opacity="0.78" stroke="#fde047" stroke-width="1.3"/>
        <!-- Jagged Hypodense Laceration Cleft Through Rt Kidney -->
        <path d="M18,53 L25,55 L22,58 L31,56" fill="none" stroke="#020617" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M18,53 L25,55 L22,58 L31,56" fill="none" stroke="#fde047" stroke-width="1.0" stroke-linecap="round" stroke-linejoin="round"/>
        ${tag(50, 15, 'RENAL LACERATION + HEMATOMA', '#fde047')}
      </g>`;
    }
    if (id === 'ras') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- RENAL ARTERY STENOSIS (RAS): Tight Proximal Narrowing + Post-Stenotic Dilatation! -->
        <!-- Focal Pinpoint Stenosis Near Ostium -->
        <circle cx="43" cy="52" r="5.5" fill="#ef4444" fill-opacity="0.34" stroke="#fde047" stroke-width="1.15" stroke-dasharray="2.2 1.3"/>
        <path d="M46,53 L43,52.5 L40,52" fill="none" stroke="#fde047" stroke-width="1.2" stroke-linecap="round"/>
        <!-- Post-Stenotic Dilatation Bulb -->
        <ellipse cx="37" cy="52.5" rx="3.4" ry="2.2" fill="#ef4444" fill-opacity="0.82" stroke="#fde047" stroke-width="1.0"/>
        <!-- Pinch Arrows -->
        <path d="M43,45 L43,49 M43,59 L43,55" stroke="#fde047" stroke-width="1.3" stroke-linecap="round"/>
        ${tag(50, 15, 'RENAL A. STENOSIS · POST-STENOTIC DIL', '#fde047')}
      </g>`;
    }
    if (id === 'adpkd') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- ADPKD: Massively Enlarged Bilateral Kidneys Packed With Innumerable Round Cysts ("Cluster of Grapes")! -->
        <ellipse cx="26" cy="34" rx="14.5" ry="21" fill="#ef4444" fill-opacity="0.28" stroke="#fde047" stroke-width="1.2" stroke-dasharray="2.4 1.4"/>
        <ellipse cx="74" cy="32" rx="14.5" ry="21" fill="#ef4444" fill-opacity="0.28" stroke="#fde047" stroke-width="1.2" stroke-dasharray="2.4 1.4"/>
        ${[[20,22,4.2],[29,20,4.5],[24,29,4.8],[32,31,4.0],[18,34,4.2],[26,39,4.6],[32,45,4.2],[21,46,4.0],
           [70,19,4.4],[79,21,4.2],[74,28,4.8],[67,31,4.0],[81,33,4.2],[73,38,4.6],[68,44,4.0],[78,45,4.2]].map(([cx0, cy0, r0]) =>
          `<circle cx="${cx0}" cy="${cy0}" r="${r0}" fill="#0c4a6e" fill-opacity="0.9" stroke="#5eead4" stroke-width="0.9"/>`).join('')}
        ${tag(50, 10, 'ADPKD · BILATERAL GIANT CYSTIC KIDNEYS', '#fde047')}
      </g>`;
    }
    if (id === 'bladder_rupt') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- EXTRAPERITONEAL BLADDER RUPTURE: Classic MOLAR TOOTH SIGN (Contrast Extravasation in Space of Retzius)! -->
        <path d="M35,84 C32,76 41,74 50,76 C59,74 68,76 65,84 L68,94 C64,96 58,95 56,89 L50,86 L44,89 C42,95 36,96 32,94 Z"
              fill="#fde047" fill-opacity="0.72" stroke="#ef4444" stroke-width="1.55" stroke-linejoin="round"/>
        <ellipse cx="50" cy="83" rx="8.5" ry="4.5" fill="#ffffff" stroke="#ef4444" stroke-width="1.0"/>
        ${tag(50, 68, 'BLADDER RUPTURE · MOLAR TOOTH SIGN', '#fde047')}
      </g>`;
    }
    if (id === 'horseshoe') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- HORSESHOE KIDNEY: Lower Poles Fused Across Midline Anterior to Aorta (Trapped Beneath IMA)! -->
        <path d="M26,35 C24,49 32,59 50,59 C68,59 76,49 74,35 L66,35 C66,45 61,51 50,51 C39,51 34,45 34,35 Z"
              fill="#ef4444" fill-opacity="0.58" stroke="#fde047" stroke-width="1.5" stroke-linejoin="round"/>
        <!-- Highlighted Midline Parenchymal Isthmus -->
        <rect x="41" y="50" width="18" height="9.5" rx="4.2" fill="#fde047" fill-opacity="0.48" stroke="#fde047" stroke-width="1.15" stroke-dasharray="2.2 1.2"/>
        <text x="50" y="56" text-anchor="middle" fill="#ffffff" font-size="2.55" font-weight="800">ISTHMUS</text>
        ${tag(50, 12, 'HORSESHOE KIDNEY · FUSED LOWER POLES', '#fde047')}
      </g>`;
    }
    if (id === 'prostate_ca') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- PROSTATE CANCER (PI-RADS 4/5): Focal T2-HYPOINTENSE (DARK) Lesion Inside Normally Bright Peripheral Zone! -->
        <ellipse cx="52" cy="72" rx="7.8" ry="5.2" fill="#020617" fill-opacity="0.94" stroke="#ef4444" stroke-width="1.75"/>
        <ellipse cx="52" cy="72" rx="10.2" ry="7.4" fill="none" stroke="#fde047" stroke-width="1.15" stroke-dasharray="2.4 1.4"/>
        ${tag(50, 12, 'PROSTATE CA · T2-DARK IN PZ (PI-RADS)', '#fde047')}
      </g>`;
    }
    if (id === 'fibroid') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- UTERINE LEIOMYOMA (FIBROID): Well-Defined T2-DARK Whorled Mass Indenting Bright Endometrial Cavity! -->
        <circle cx="40" cy="36" r="8.2" fill="#090d1a" fill-opacity="0.95" stroke="#ef4444" stroke-width="1.65"/>
        <!-- Classic Whorled Smooth-Muscle Swirls -->
        <path d="M36,35 C38,31 44,32 43,36 C42,40 37,39 38,35" fill="none" stroke="#a78bfa" stroke-width="0.95" stroke-linecap="round"/>
        <circle cx="40" cy="36" r="10.4" fill="none" stroke="#fde047" stroke-width="1.05" stroke-dasharray="2.4 1.4"/>
        <!-- Arrow showing indentation of Endometrium -->
        <path d="M45,38 L50,41" stroke="#fde047" stroke-width="1.35" stroke-linecap="round"/>
        ${tag(50, 12, 'FIBROID · WELL-DEFINED T2-DARK MASS', '#fde047')}
      </g>`;
    }

    // =========================================================================
    // LIMBS & JOINTS — ALL 37 DETAILED COLOR-HIGHLIGHTED LESION OVERLAYS!
    // =========================================================================
    if (id === 'sh_ant') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Anterior Subcoracoid Dislocation: Displaced Humeral Head Under Coracoid + Empty Glenoid + Hill-Sachs/Bankart! -->
        <circle cx="35" cy="38" r="10" fill="none" stroke="#38bdf8" stroke-width="0.9" stroke-dasharray="2.2 1.4" opacity="0.8"/>
        <circle cx="52" cy="48" r="10.5" fill="#ef4444" fill-opacity="0.62" stroke="#fde047" stroke-width="1.4"/>
        <path d="M44,41 L49,45" stroke="#fde047" stroke-width="1.3" stroke-linecap="round"/>
        <path d="M37,39 L44,44" stroke="#ffffff" stroke-width="1.0" stroke-dasharray="2 1.2"/>
        <path d="M46,42 Q49,40 50,44" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
        ${tag(50, 86, 'ANT DISLOC · SUBCORACOID', '#fde047')}
      </g>`;
    }
    if (id === 'sh_post') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Posterior Dislocation: Classic LIGHT-BULB SIGN + Vacant Glenoid Rim Sign! -->
        <circle cx="33" cy="37" r="10.5" fill="#fde047" fill-opacity="0.45" stroke="#fde047" stroke-width="1.5"/>
        <path d="M26,45 L40,45 L38,53 L28,53 Z" fill="#f97316" fill-opacity="0.55" stroke="#fde047" stroke-width="0.9"/>
        <path d="M46,31 L46,46" stroke="#ef4444" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M43,38 L49,38" stroke="#ffffff" stroke-width="1.1"/>
        ${tag(50, 86, 'POST DISLOC · LIGHT-BULB SIGN', '#fde047')}
      </g>`;
    }
    if (id === 'rc_tear') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Full-Thickness Supraspinatus Tendon Tear: Fluid-Bright Gap + Retracted Stump! -->
        <path d="M31,26 L44,24 L44,33 L32,35 Z" fill="#38bdf8" fill-opacity="0.85" stroke="#fde047" stroke-width="1.35"/>
        <path d="M46,24 L56,23 L56,30 L46,31 Z" fill="#ef4444" fill-opacity="0.72" stroke="#ffffff" stroke-width="0.7"/>
        <path d="M48,27 L55,27" stroke="#fde047" stroke-width="1.2" stroke-linecap="round"/>
        ${tag(50, 11, 'SUPRASPINATUS FULL-THICK TEAR', '#38bdf8')}
      </g>`;
    }
    if (id === 'surg_neck') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Surgical Neck Humerus Fracture Line + Axillary Nerve Risk -->
        <path d="M19,53 L26,56 L32,53 L38,57 L43,54" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M19,53 L26,56 L32,53 L38,57 L43,54" fill="none" stroke="#fde047" stroke-width="1.05" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="31" cy="55" r="11" fill="none" stroke="#ef4444" stroke-width="0.95" stroke-dasharray="2.2 1.4"/>
        ${tag(52, 84, 'SURGICAL NECK FX · AXILLARY N.', '#fde047')}
      </g>`;
    }
    if (id === 'clav_fx') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Middle 1/3 Clavicle Fracture + Superior Displacement (SCM Pull!) -->
        <path d="M62,7 L84,11 L83,15 L61,11 Z" fill="#ef4444" fill-opacity="0.72" stroke="#fde047" stroke-width="1.1"/>
        <path d="M58,8 L63,16" stroke="#fde047" stroke-width="2.0" stroke-linecap="round"/>
        <path d="M72,9 L72,3 M69.5,5.5 L72,3 L74.5,5.5" fill="none" stroke="#fde047" stroke-width="1.2" stroke-linecap="round"/>
        ${tag(50, 84, 'CLAVICLE MID-1/3 FX (SCM PULL)', '#fde047')}
      </g>`;
    }
    if (id === 'supracond') {
      if (view.id === 'limb.dsa.ul') {
        return `<g class="rd-lesion-pulse" pointer-events="none">
          <!-- Brachial Artery Injury / Abrupt Cutoff at Supracondylar Level on Upper Limb DSA! -->
          <circle cx="50" cy="40" r="8.5" fill="#ef4444" fill-opacity="0.62" stroke="#fde047" stroke-width="1.35"/>
          <path d="M44,38 L56,42 M44,42 L56,38" stroke="#fde047" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M50,43 L50,51" stroke="#090d1a" stroke-width="3.6"/>
          ${tag(50, 14, 'BRACHIAL A. INJURY (SUPRACOND)', '#fde047')}
        </g>`;
      }
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Supracondylar Humerus Fracture + Anterior Humeral Line MISSING Posteriorly Displaced Capitellum! -->
        <path d="M41,37 L49,40 L56,36 L62,40" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M41,37 L49,40 L56,36 L62,40" fill="none" stroke="#fde047" stroke-width="1.0" stroke-linecap="round"/>
        <!-- Posteriorly Displaced Capitellum + Anterior Humeral Line Passing Anterior to It -->
        <circle cx="54" cy="49" r="5.5" fill="#ef4444" fill-opacity="0.62" stroke="#fde047" stroke-width="1.2"/>
        <line x1="43.5" y1="8" x2="43.5" y2="59" stroke="#fde047" stroke-width="1.35"/>
        <path d="M59,28 C66,31 67,38 61,42 Z" fill="#fde047" fill-opacity="0.72" stroke="#ef4444" stroke-width="0.9"/>
        ${tag(50, 12, 'SUPRACOND FX · AHL MISSES CAPIT', '#fde047')}
      </g>`;
    }
    if (id === 'effusion_el') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Classic Anterior SAIL SIGN + Visible POSTERIOR FAT PAD! -->
        <path d="M43,23 C33,28 31,37 40,42 L43.5,39 Z" fill="#fde047" fill-opacity="0.82" stroke="#ef4444" stroke-width="1.25"/>
        <path d="M59,27 C67,31 68,39 60,43 Z" fill="#f97316" fill-opacity="0.84" stroke="#fde047" stroke-width="1.25"/>
        ${tag(50, 12, 'SAIL SIGN + POST FAT PAD (EFF)', '#fde047')}
      </g>`;
    }
    if (id === 'radhead') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Radial Head Fracture Line + Lateral Joint Effusion -->
        <path d="M30,53 L34,58 L31,63" fill="none" stroke="#ef4444" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M30,53 L34,58 L31,63" fill="none" stroke="#fde047" stroke-width="1.0" stroke-linecap="round"/>
        <circle cx="32" cy="58" r="9.5" fill="none" stroke="#fde047" stroke-width="1.1" stroke-dasharray="2.2 1.4"/>
        ${tag(50, 13, 'RADIAL HEAD FRACTURE', '#fde047')}
      </g>`;
    }
    if (id === 'monteggia') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Monteggia: Proximal Ulna Fracture + Dislocated Radial Head OFF Radiocapitellar Line! -->
        <path d="M37,71 L46,79" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M37,71 L46,79" stroke="#fde047" stroke-width="1.0" stroke-linecap="round"/>
        <path d="M23,49 L32,53 L30,59 L15,74 L9,68 Z" fill="#ef4444" fill-opacity="0.68" stroke="#fde047" stroke-width="1.2"/>
        <line x1="12" y1="71" x2="36" y2="38" stroke="#fde047" stroke-width="1.2" stroke-dasharray="2.4 1.4"/>
        ${tag(50, 12, 'MONTEGGIA · ULNA FX + RH DISLOC', '#fde047')}
      </g>`;
    }
    if (id === 'colles') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Colles Fracture: Distal Radius Fx + Dorsal Angulation (DINNER-FORK DEFORMITY)! -->
        <path d="M39,77 L47,74 L54,78 L61,75" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M39,77 L47,74 L54,78 L61,75" fill="none" stroke="#fde047" stroke-width="1.0" stroke-linecap="round"/>
        <path d="M51,72 L60,55 L58,34 L64,34 L67,56 L58,74 Z" fill="#ef4444" fill-opacity="0.58" stroke="#fde047" stroke-width="1.15"/>
        <path d="M53,46 L65,46 M62,43 L66,46 L62,49" fill="none" stroke="#fde047" stroke-width="1.3" stroke-linecap="round"/>
        ${tag(50, 12, 'COLLES FX · DINNER-FORK DORSAL', '#fde047')}
      </g>`;
    }
    if (id === 'scaph_fx') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Scaphoid Waist Fracture Line + Proximal Pole AVN Risk Glow -->
        <path d="M33,47 L46,42" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M33,47 L46,42" stroke="#fde047" stroke-width="1.05" stroke-linecap="round"/>
        <ellipse cx="44" cy="52" rx="5.5" ry="4.5" fill="#f97316" fill-opacity="0.58" stroke="#fde047" stroke-width="0.95" stroke-dasharray="2 1.2"/>
        ${tag(50, 13, 'SCAPHOID WAIST FX · AVN RISK', '#fde047')}
      </g>`;
    }
    if (id === 'perilunate') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Lunate Dislocation: Classic SPILLED TEACUP SIGN (Lunate Tipped Volarly)! -->
        <g transform="rotate(-72 40 56)">
          <path d="M33,51 C36,55 46,55 49,51 C50,57 47,62 41,62 C35,62 32,57 33,51 Z" fill="#ef4444" fill-opacity="0.82" stroke="#fde047" stroke-width="1.35"/>
        </g>
        <path d="M47,55 L34,55 M37,52 L33,55 L37,58" fill="none" stroke="#fde047" stroke-width="1.3" stroke-linecap="round"/>
        ${tag(50, 12, 'LUNATE DISLOC · SPILLED TEACUP', '#fde047')}
      </g>`;
    }
    if (id === 'boxer') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Boxer Fracture: 5th Metacarpal Neck Fracture + Volar Angulation -->
        <path d="M66,43 L74,45" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M66,43 L74,45" stroke="#fde047" stroke-width="1.0" stroke-linecap="round"/>
        <circle cx="70" cy="43" r="8" fill="none" stroke="#fde047" stroke-width="1.1" stroke-dasharray="2.2 1.4"/>
        ${tag(50, 86, 'BOXER FX · 5TH MC NECK', '#fde047')}
      </g>`;
    }
    if (id === 'neck_fx') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Femoral Neck Fracture + Broken Shenton Line Step-Off! -->
        <path d="M41,49 L45,55 L49,61" fill="none" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M41,49 L45,55 L49,61" fill="none" stroke="#fde047" stroke-width="1.1" stroke-linecap="round"/>
        <path d="M12,62 C22,59 29,60 35,63" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
        <path d="M36,56 C41,59 45,63 48,68" fill="none" stroke="#ef4444" stroke-width="1.6"/>
        ${tag(50, 14, 'FEMORAL NECK FX · SHENTON BROKEN', '#fde047')}
      </g>`;
    }
    if (id === 'intertroch') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Intertrochanteric Oblique Fracture Line GT -> LT -->
        <path d="M68,51 L58,59 L52,61 L42,71" fill="none" stroke="#ef4444" stroke-width="3.0" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M68,51 L58,59 L52,61 L42,71" fill="none" stroke="#fde047" stroke-width="1.15" stroke-linecap="round"/>
        ${tag(50, 14, 'INTERTROCHANTERIC FX (GT-LT)', '#fde047')}
      </g>`;
    }
    if (id === 'avn_hip') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- AVN Femoral Head: CRESCENT SIGN + Subchondral Collapse/Sclerosis! -->
        <path d="M21,51 Q25,47 30,52" fill="none" stroke="#090d1a" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M21,51 Q25,47 30,52" fill="none" stroke="#fde047" stroke-width="1.35" stroke-linecap="round"/>
        <circle cx="25" cy="54" r="7.5" fill="#ef4444" fill-opacity="0.4" stroke="#ef4444" stroke-width="1.1" stroke-dasharray="2 1.2"/>
        ${tag(50, 14, 'AVN HIP · CRESCENT SIGN', '#fde047')}
      </g>`;
    }
    if (id === 'scfe') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- SCFE: Ice-Cream Falling Off Cone + KLEIN LINE MISSES EPIPHYSIS! -->
        <ellipse cx="32" cy="49" rx="10" ry="8.5" fill="#ef4444" fill-opacity="0.65" stroke="#fde047" stroke-width="1.3"/>
        <line x1="64" y1="54" x2="29" y2="28" stroke="#fde047" stroke-width="1.5"/>
        <path d="M36,41 L32,48" stroke="#ffffff" stroke-width="1.2" stroke-linecap="round"/>
        ${tag(50, 13, 'SCFE · KLEIN LINE MISSES HEAD', '#fde047')}
      </g>`;
    }
    if (id === 'ddh') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- DDH: Hilgenreiner & Perkin Quadrant Lines + Superolateral Displaced Femoral Head! -->
        <line x1="8" y1="51" x2="54" y2="51" stroke="#38bdf8" stroke-width="1.05" stroke-dasharray="2.2 1.4"/>
        <line x1="25" y1="34" x2="25" y2="70" stroke="#38bdf8" stroke-width="1.05" stroke-dasharray="2.2 1.4"/>
        <circle cx="19" cy="45" r="5.2" fill="#ef4444" fill-opacity="0.78" stroke="#fde047" stroke-width="1.35"/>
        ${tag(50, 13, 'DDH · HEAD SUPEROLAT QUADRANT', '#fde047')}
      </g>`;
    }
    if (id === 'perthes') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Legg-Calvé-Perthes: Flattened, Dense, Fragmented Femoral Epiphysis! -->
        <path d="M19,54 Q25,51 31,54 L30,57 L20,57 Z" fill="#fde047" fill-opacity="0.88" stroke="#ef4444" stroke-width="1.3"/>
        <circle cx="22" cy="55" r="1.4" fill="#ef4444"/><circle cx="28" cy="55" r="1.4" fill="#ef4444"/>
        <circle cx="25" cy="55" r="8.5" fill="none" stroke="#fde047" stroke-width="1.0" stroke-dasharray="2 1.3"/>
        ${tag(50, 14, 'PERTHES · FLAT FRAGMENTED HEAD', '#fde047')}
      </g>`;
    }
    if (id === 'pelvic_fx') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Open-Book Pelvic Ring Fracture: Widened Pubic Symphysis (>2.5 cm) + SI Diastasis! -->
        <rect x="46" y="67" width="8" height="10" rx="2" fill="#ef4444" fill-opacity="0.75" stroke="#fde047" stroke-width="1.2"/>
        <path d="M44,72 L37,72 M56,72 L63,72" stroke="#fde047" stroke-width="1.5" stroke-linecap="round"/>
        <rect x="37" y="20" width="3.5" height="14" rx="1.2" fill="#ef4444" fill-opacity="0.72" stroke="#fde047" stroke-width="0.9"/>
        ${tag(50, 13, 'OPEN-BOOK PELVIS · SYMPHYSIS >2.5CM', '#fde047')}
      </g>`;
    }
    if (id === 'knee_eff') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Knee Effusion / LIPOHEMARTHROSIS: Fat-Fluid Level in Distended Suprapatellar Pouch! -->
        <path d="M42,10 C53,9 57,17 55,23 L42,23 C40,17 41,12 42,10 Z" fill="#fde047" fill-opacity="0.88" stroke="#ffffff" stroke-width="0.8"/>
        <path d="M42,23 L55,23 C54,32 51,37 47,37 C43,36 41,30 42,23 Z" fill="#ef4444" fill-opacity="0.78" stroke="#fde047" stroke-width="0.9"/>
        <line x1="39" y1="23" x2="58" y2="23" stroke="#ffffff" stroke-width="1.35"/>
        ${tag(50, 86, 'LIPOHEMARTHROSIS · FAT-FLUID', '#fde047')}
      </g>`;
    }
    if (id === 'plateau') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Depressed / Split Lateral Tibial Plateau Fracture -->
        <path d="M32,60 L44,61 L46,56" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M36,56 L39,67 L44,73" fill="none" stroke="#fde047" stroke-width="1.35" stroke-linecap="round"/>
        <path d="M38,50 L38,58 M35.5,55.5 L38,58 L40.5,55.5" fill="none" stroke="#fde047" stroke-width="1.3" stroke-linecap="round"/>
        ${tag(50, 13, 'LAT TIBIAL PLATEAU DEPRESSED FX', '#fde047')}
      </g>`;
    }
    if (id === 'acl') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Disrupted Wavy ACL + Kissing Bone Bruise Contusions! -->
        <path d="M55,37 Q51,42 54,46 Q46,48 45,57" fill="none" stroke="#ef4444" stroke-width="3.0" stroke-linecap="round"/>
        <path d="M55,37 Q51,42 54,46 Q46,48 45,57" fill="none" stroke="#fde047" stroke-width="1.1" stroke-dasharray="2 1.2"/>
        <ellipse cx="44" cy="46" rx="5.5" ry="4" fill="#38bdf8" fill-opacity="0.65" stroke="#fde047" stroke-width="0.95"/>
        <ellipse cx="60" cy="67" rx="5.5" ry="4" fill="#38bdf8" fill-opacity="0.65" stroke="#fde047" stroke-width="0.95"/>
        ${tag(50, 12, 'ACL TEAR + KISSING BONE BRUISE', '#38bdf8')}
      </g>`;
    }
    if (id === 'meniscus') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Posterior Horn Medial Meniscus Tear: Bright Linear High Signal Reaching Articular Surface! -->
        <polygon points="69,54 58,59.5 69,61" fill="#ef4444" fill-opacity="0.48" stroke="#fde047" stroke-width="1.0"/>
        <path d="M67,56 L62,60.5" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round"/>
        <circle cx="64" cy="58.5" r="7.5" fill="none" stroke="#fde047" stroke-width="1.05" stroke-dasharray="2 1.3"/>
        ${tag(50, 13, 'MENISCAL TEAR · LINEAR HIGH SIG', '#fde047')}
      </g>`;
    }
    if (id === 'oa') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Knee OA (LOSS): Medial Space Loss + Osteophytes + Subchondral Sclerosis + Cysts! -->
        <rect x="53" y="51" width="15" height="3.2" rx="1.5" fill="#ef4444" fill-opacity="0.82"/>
        <polygon points="67,48 74,47 68,52" fill="#fde047" stroke="#ef4444" stroke-width="0.7"/>
        <polygon points="68,56 75,57 68,60" fill="#fde047" stroke="#ef4444" stroke-width="0.7"/>
        <path d="M54,56.5 L67,56.5" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="60" cy="61" r="2.1" fill="#090d1a" stroke="#fde047" stroke-width="0.8"/>
        ${tag(50, 13, 'KNEE OA · LOSS (MEDIAL NARROW)', '#fde047')}
      </g>`;
    }
    if (id === 'patella_disloc') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Lateral Patellar Dislocation: Patella Shifted Laterally Over Lateral Condyle! -->
        <path d="M16,38 C18,27 44,27 46,38 C46,43 38,46 31,47 C24,46 16,43 16,38 Z" fill="#ef4444" fill-opacity="0.72" stroke="#fde047" stroke-width="1.35"/>
        <path d="M50,31 L36,36 M40,32 L35,36 L41,38" fill="none" stroke="#fde047" stroke-width="1.4" stroke-linecap="round"/>
        ${tag(50, 12, 'LATERAL PATELLAR DISLOCATION', '#fde047')}
      </g>`;
    }
    if (id === 'weber') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Ankle Fracture (Weber A/B/C) + Widened Medial Clear Space! -->
        <path d="M24,57 L36,63" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M24,57 L36,63" stroke="#fde047" stroke-width="1.05" stroke-linecap="round"/>
        <line x1="21" y1="68" x2="36" y2="68" stroke="#38bdf8" stroke-width="0.8" stroke-dasharray="1.8 1.2"/>
        <line x1="21" y1="49" x2="38" y2="49" stroke="#f97316" stroke-width="0.8" stroke-dasharray="1.8 1.2"/>
        <rect x="60" y="59" width="4.5" height="10" rx="1.5" fill="#ef4444" fill-opacity="0.75" stroke="#fde047" stroke-width="0.9"/>
        ${tag(50, 13, 'WEBER B/C FX + MED CLEAR SPACE', '#fde047')}
      </g>`;
    }
    if (id === 'achilles') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Complete Achilles Tendon Rupture + Kager's Fat Pad Obliteration! -->
        <rect x="75" y="34" width="12" height="12" rx="3" fill="#ef4444" fill-opacity="0.78" stroke="#fde047" stroke-width="1.3"/>
        <path d="M77,37 L85,43 M85,37 L77,43" stroke="#fde047" stroke-width="1.4" stroke-linecap="round"/>
        <polygon points="62,28 75,30 74,58 61,54" fill="#f97316" fill-opacity="0.42" stroke="#fde047" stroke-width="0.9" stroke-dasharray="2 1.3"/>
        ${tag(50, 13, 'ACHILLES RUPTURE · KAGER OBLIT', '#fde047')}
      </g>`;
    }
    if (id === 'calc_fx') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Calcaneal Compression Fracture + Flattened Böhler Angle (<20°)! -->
        <path d="M52,58 L60,67 L69,62 L75,71" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="44" y1="60" x2="62" y2="59" stroke="#fde047" stroke-width="1.5"/>
        <line x1="59" y1="59" x2="82" y2="61" stroke="#fde047" stroke-width="1.5"/>
        ${tag(50, 14, 'CALCANEAL FX · BOHLER <20 DEG', '#fde047')}
      </g>`;
    }
    if (id === 'lisfranc') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Lisfranc Injury: Widened 1st-2nd MT Gap + Misaligned 2nd MT + Fleck Sign! -->
        <rect x="53.5" y="42" width="4.2" height="10" rx="1.5" fill="#ef4444" fill-opacity="0.78" stroke="#fde047" stroke-width="1.0"/>
        <circle cx="55.5" cy="48.5" r="1.4" fill="#ffffff" stroke="#ef4444" stroke-width="0.6"/>
        <path d="M47,47 L52,47 M59,47 L64,47" stroke="#fde047" stroke-width="1.35" stroke-linecap="round"/>
        ${tag(50, 13, 'LISFRANC · 1-2 MT GAP + FLECK', '#fde047')}
      </g>`;
    }
    if (id === 'jones') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Jones Fracture (Metadiaphyseal Junction 5th MT) vs Avulsion Tuberosity! -->
        <path d="M25,70 L25,79" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M25,70 L25,79" stroke="#fde047" stroke-width="1.05" stroke-linecap="round"/>
        <path d="M32,70 L32,78" stroke="#38bdf8" stroke-width="1.3" stroke-dasharray="1.8 1.2"/>
        <circle cx="25" cy="74.5" r="7.5" fill="none" stroke="#fde047" stroke-width="1.05" stroke-dasharray="2 1.3"/>
        ${tag(50, 13, 'JONES FX (NONUNION) VS AVULSION', '#fde047')}
      </g>`;
    }
    if (id === 'gout') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Gout (1st MTP): Rat-Bite Punched-Out Erosions + Overhanging Edge + Tophus! -->
        <ellipse cx="69" cy="22" rx="6.5" ry="8" fill="#f97316" fill-opacity="0.52" stroke="#fde047" stroke-width="1.1" stroke-dasharray="2 1.2"/>
        <path d="M64,19 C60,20 60,25 64,25" fill="#090d1a" stroke="#ef4444" stroke-width="1.4"/>
        <path d="M64,18 L67,17 M64,26 L67,27" stroke="#fde047" stroke-width="1.3" stroke-linecap="round"/>
        ${tag(50, 86, 'GOUT · RAT-BITE EROSION + TOPHUS', '#fde047')}
      </g>`;
    }
    if (id === 'osteosarcoma') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Osteosarcoma (Metaphysis): SUNBURST Periosteal Reaction + CODMAN TRIANGLE! -->
        <ellipse cx="59" cy="36" rx="9" ry="7.5" fill="#ef4444" fill-opacity="0.55" stroke="#fde047" stroke-width="1.1"/>
        <g stroke="#fde047" stroke-width="1.15" stroke-linecap="round">
          <line x1="63" y1="31" x2="73" y2="27"/><line x1="65" y1="34" x2="76" y2="33"/>
          <line x1="65" y1="37" x2="76" y2="38"/><line x1="63" y1="40" x2="73" y2="44"/>
        </g>
        <polygon points="62,22 69,30 62,30" fill="#38bdf8" fill-opacity="0.82" stroke="#ffffff" stroke-width="0.7"/>
        ${tag(50, 12, 'OSTEOSARCOMA · SUNBURST + CODMAN', '#fde047')}
      </g>`;
    }
    if (id === 'ewing') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Ewing Sarcoma (Diaphysis): Permeative Lesion + ONION-SKIN Multilamellated Periosteum! -->
        <rect x="40" y="13" width="16" height="19" rx="4" fill="#ef4444" fill-opacity="0.52" stroke="#fde047" stroke-width="1.0" stroke-dasharray="1.8 1.2"/>
        <g fill="none" stroke="#fde047" stroke-width="0.95">
          <path d="M36,12 Q33,22 36,33"/><path d="M33.5,14 Q30.5,22 33.5,31"/>
          <path d="M60,12 Q63,22 60,33"/><path d="M62.5,14 Q65.5,22 62.5,31"/>
        </g>
        ${tag(50, 86, 'EWING SARCOMA · ONION-SKIN', '#fde047')}
      </g>`;
    }
    if (id === 'gct') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Giant Cell Tumor (Epiphysis-Metaphysis): Eccentric SOAP-BUBBLE Lytic Reaching Subchondral Bone! -->
        <path d="M49,38 C56,35 67,38 68,47 C67,51 58,52 50,49 Z" fill="#090d1a" fill-opacity="0.78" stroke="#fde047" stroke-width="1.25"/>
        <g fill="none" stroke="#f97316" stroke-width="0.85">
          <circle cx="55" cy="43" r="3.4"/><circle cx="61.5" cy="43" r="3.6"/><circle cx="58.5" cy="47.5" r="3.2"/>
        </g>
        ${tag(50, 13, 'GCT · SOAP-BUBBLE SUBCHONDRAL', '#fde047')}
      </g>`;
    }
    if (id === 'osteomyelitis') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- Osteomyelitis: Cortical Destruction + SEQUESTRUM + INVOLUCRUM + Soft-Tissue Swelling! -->
        <ellipse cx="43" cy="21" rx="13" ry="11" fill="#f97316" fill-opacity="0.34" stroke="#f97316" stroke-width="0.9" stroke-dasharray="2 1.3"/>
        <rect x="37" y="14" width="12" height="14" rx="3" fill="#090d1a" fill-opacity="0.72" stroke="#ef4444" stroke-width="1.2"/>
        <rect x="40" y="18" width="5.5" height="6" rx="1.5" fill="#ffffff" stroke="#fde047" stroke-width="0.9"/>
        <path d="M33,13 Q31,21 33,29 M53,13 Q55,21 53,29" fill="none" stroke="#fde047" stroke-width="1.35" stroke-linecap="round"/>
        ${tag(50, 86, 'OSTEOMYELITIS · SEQUEST + INVOLUC', '#fde047')}
      </g>`;
    }
    if (id === 'pad') {
      return `<g class="rd-lesion-pulse" pointer-events="none">
        <!-- PAD: Abrupt SFA Occlusion at Adductor Canal + Tortuous Collateral Vessels! -->
        <rect x="49" y="36" width="6" height="15" rx="2" fill="#090d1a" stroke="#ef4444" stroke-width="1.3"/>
        <path d="M47,36 L57,36" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/>
        <!-- Tortuous Collaterals Bypassing Occluded SFA -->
        <path d="M51,32 C42,35 39,40 44,44 C38,48 43,53 51,55" fill="none" stroke="#fde047" stroke-width="1.45" stroke-linecap="round"/>
        <path d="M52,33 C60,36 62,42 58,47 C62,51 58,55 52,56" fill="none" stroke="#38bdf8" stroke-width="1.3" stroke-linecap="round"/>
        ${tag(50, 14, 'PAD · SFA OCCLUSION + COLLATERALS', '#fde047')}
      </g>`;
    }

    // Fallback vivid color-highlighted pathology marker for any other lesion
    return `<g class="rd-lesion-pulse" pointer-events="none">
      <circle cx="${x}" cy="${y}" r="9.5" fill="#ef4444" fill-opacity="0.45" stroke="#fde047" stroke-width="1.3" stroke-dasharray="2.4 1.4"/>
      <circle cx="${x}" cy="${y}" r="4.2" fill="#f97316" fill-opacity="0.88" stroke="#ffffff" stroke-width="0.7"/>
      ${tag(Math.max(20, Math.min(80, x)), Math.max(12, y - 13), (lesion.iconWord || 'LESION').toUpperCase(), '#fde047')}
    </g>`;
  }

  window.RAYDIE_ART = {
    getStructTip,
    renderDetailedLesionOverlay,
    renderSystemHero,
    renderViewAnatomy,
    renderScoutInset,
    renderRaydieEmblem
  };
})();
