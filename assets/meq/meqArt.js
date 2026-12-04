/* MEQ Art Engine — 4 House Graphic Styles for Symptom Trail (#/trail) & MEQ Case Quest (#/meq)
   (1) Ida Monument Valley Glowing Geometric (viewBox 460x630)
   (2) Bauhaus Lineless Symptom Characters (viewBox 100x100, zero outlines)
   (3A) 24x24 Monochrome Line Art Icons
   (3B) 64x64 Iconic Disease Memory Badges in Geometric Frames + Patho Chain Nodes
   Zero raw emojis anywhere. */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  /* =========================================================================
     STYLE (3A): 24x24 Monochrome Line Art (Kissnie style)
     ========================================================================= */
  const IC24 = {
    trail:      '<path d="M5 19c2-4 5-5 7-5s5-1 7-5"/><circle cx="5" cy="19" r="2"/><circle cx="12" cy="14" r="2"/><circle cx="19" cy="9" r="2"/><path d="M19 5V3M17 5h4"/>',
    quest:      '<path d="M6 3h9l4 4v14H6Z"/><path d="M15 3v4h4"/><path d="M9.5 11.5h5M9.5 15h3.5"/><path d="m14.5 16.5 1.5 1.5 3-3"/>',
    flag:       '<path d="M5 21V4h12l-2.8 4.2L17 12.5H5"/>',
    siren:      '<path d="M7 18v-5a5 5 0 0 1 10 0v5"/><path d="M5 18h14v2H5Z"/><path d="M12 4v2M5.5 7.5l1.4 1.4M18.5 7.5l-1.4 1.4M3.5 13h2M18.5 13h2"/>',
    scale:      '<path d="M12 4v16M7 20h10M5 8h14"/><path d="M5 8 3 13a3 3 0 0 0 6 0L7 8M19 8l-2 5a3 3 0 0 0 6 0l-2-5"/>',
    flask:      '<path d="M9 3h6M10 3v5.5L5.2 17a2.5 2.5 0 0 0 2.2 3.7h9.2a2.5 2.5 0 0 0 2.2-3.7L14 8.5V3"/><path d="M7.5 15h9"/>',
    chain:      '<circle cx="5.5" cy="12" r="2.5"/><circle cx="12" cy="12" r="2.5"/><circle cx="18.5" cy="12" r="2.5"/><path d="M8 12h1.5M14.5 12H16"/>',
    steth:      '<path d="M5 4v5a4 4 0 0 0 8 0V4M9 13v3a4 4 0 0 0 8 0v-2"/><circle cx="17" cy="12" r="2"/>',
    eye:        '<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.5"/>',
    eyeOff:     '<path d="M3 3l18 18"/><path d="M10.5 6.2A9.7 9.7 0 0 1 12 6c6 0 9.5 6 9.5 6a16 16 0 0 1-3.2 3.8M6.5 8.5A15.8 15.8 0 0 0 2.5 12s3.5 6 9.5 6a9.6 9.6 0 0 0 4-.9"/>',
    timer:      '<circle cx="12" cy="13" r="7.5"/><path d="M12 13V9.5M9.5 3h5M12 3v2.5M17.5 7.5l1.5-1.5"/>',
    lock:       '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/>',
    unlock:     '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 6.7-1.4"/>',
    check:      '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    checkBox:   '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8.5 12 2.5 2.5 4.8-5"/>',
    send:       '<path d="M20 4 10 14"/><path d="M20 4 13.5 20l-3.5-6-6-3.5Z"/>',
    book:       '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16.5H6.5A2.5 2.5 0 0 0 4 21.5Z"/><path d="M4 5.5v16M8 7.5h8M8 11.5h5"/>',
    pill:       '<rect x="7" y="3.5" width="10" height="17" rx="5" transform="rotate(35 12 12)"/><path d="m8.5 8.5 7 7"/>',
    bulb:       '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.8 10.6c.7.6 1.1 1.4 1.3 2.4h5c.2-1 .6-1.8 1.3-2.4A6 6 0 0 0 12 3Z"/>',
    arrowRight: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
    arrowDown:  '<path d="M12 5v14m-5-5 5 5 5-5"/>',
    back:       '<path d="M19 12H5m5-5-5 5 5 5"/>',
    chart:      '<path d="M4 20h16"/><rect x="6" y="12" width="3" height="8" rx="1"/><rect x="11" y="7" width="3" height="13" rx="1"/><rect x="16" y="10" width="3" height="10" rx="1"/>',
    spark:      '<path d="M12 3l2 6.5L20.5 12 14 14.5 12 21l-2-6.5L3.5 12 10 9.5Z"/>',
    layers:     '<polygon points="12,3 21,8 12,13 3,8"/><polyline points="3,12.5 12,17.5 21,12.5"/><polyline points="3,16.5 12,21.5 21,16.5"/>',
    play:       '<polygon points="7,5 19,12 7,19"/>',
    redo:       '<path d="M4 12a8 8 0 1 1 2.3 5.6"/><polyline points="4,17 4,12 9,12"/>',
    history:    '<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>',
    info:       '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r=".8" fill="currentColor" stroke="none"/>',
    trash:      '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
    link:       '<path d="M10 14a4 4 0 0 0 5.6 0l2.8-2.8a4 4 0 0 0-5.6-5.6L11.5 7"/><path d="M14 10a4 4 0 0 0-5.6 0l-2.8 2.8a4 4 0 0 0 5.6 5.6L12.5 17"/>',
    shield:     '<path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6Z"/><path d="m9 12 2 2 4-4"/>'
  };

  function ic(name, size, cls) {
    const sz = size || 18;
    const p = IC24[name] || IC24.spark;
    return `<svg class="meq-ic${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" width="${sz}" height="${sz}" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  }

  /* =========================================================================
     STYLE (2): Bauhaus Lineless Symptom Characters (viewBox 100x100, NO outlines)
     Overlapping simple geometric shapes, 2-3 meaningful pastel colors,
     small dark dot eyes (#0f172a), visual mnemonic hidden on body.
     ========================================================================= */
  const CHAR_ART = {
    // B7-1: น้องหัวใจแน่น — หัวใจถือก้อนหินกดทับหน้าอก + เงา 4 ตัวร้ายด้านหลัง
    'b7-chest-pain': `
      <!-- 4 deadly shadow silhouettes behind (MI, Dissection, PE, Tension PTX) -->
      <polygon points="14,34 24,14 34,34" fill="#334155" opacity="0.34"/>
      <rect x="68" y="16" width="16" height="22" rx="4" fill="#334155" opacity="0.30"/>
      <circle cx="20" cy="70" r="11" fill="#334155" opacity="0.26"/>
      <polygon points="82,56 93,74 71,74" fill="#334155" opacity="0.28"/>
      <!-- Soft pastel glow circle -->
      <circle cx="50" cy="52" r="34" fill="#fda4af" opacity="0.18"/>
      <!-- Heart-shaped lineless pastel body -->
      <circle cx="38" cy="44" r="19" fill="#fda4af"/>
      <circle cx="62" cy="44" r="19" fill="#fb7185"/>
      <polygon points="21,50 79,50 50,86" fill="#fb7185"/>
      <!-- Soft inner highlight -->
      <ellipse cx="44" cy="42" rx="12" ry="9" fill="#fecdd3" opacity="0.7"/>
      <!-- Dark dot eyes (no nose/mouth, worried tilt via tiny pastel blush) -->
      <circle cx="42" cy="42" r="2.7" fill="#0f172a"/>
      <circle cx="58" cy="42" r="2.7" fill="#0f172a"/>
      <ellipse cx="36" cy="47" rx="3.5" ry="1.8" fill="#f43f5e" opacity="0.45"/>
      <ellipse cx="64" cy="47" rx="3.5" ry="1.8" fill="#f43f5e" opacity="0.45"/>
      <!-- Heavy stone block held pressing on chest -->
      <polygon points="33,58 50,51 67,58 63,76 37,76" fill="#64748b"/>
      <polygon points="33,58 50,51 50,76 37,76" fill="#94a3b8"/>
      <!-- Little pastel hands hugging the stone -->
      <circle cx="33" cy="65" r="5.5" fill="#fecdd3"/>
      <circle cx="67" cy="65" r="5.5" fill="#fda4af"/>
    `,
    // B7-2: น้องปั๊มล้า — หัวใจปั๊มน้ำเหนื่อยหอบ น้ำล้นขึ้นปอด (ซ้าย) และท่วมขาบวม (ขวา)
    'b7-dyspnea-edema': `
      <!-- Soft sky puddle & swollen pastel-blue edema base -->
      <ellipse cx="50" cy="84" rx="34" ry="10" fill="#7dd3fc" opacity="0.55"/>
      <ellipse cx="36" cy="80" rx="13" ry="8" fill="#93c5fd"/>
      <ellipse cx="64" cy="80" rx="13" ry="8" fill="#60a5fa"/>
      <!-- Water droplets overflowing upward (pulmonary edema) -->
      <path d="M30,28 C30,20 36,12 36,12 C36,12 42,20 42,28 A6,6 0 1,1 30,28 Z" fill="#7dd3fc"/>
      <path d="M58,24 C58,18 63,11 63,11 C63,11 68,18 68,24 A5,5 0 1,1 58,24 Z" fill="#5eead4"/>
      <circle cx="50" cy="18" r="3.5" fill="#bae6fd"/>
      <!-- Pump valve nozzle on top -->
      <rect x="44" y="24" width="12" height="12" rx="4" fill="#cbd5e1"/>
      <rect x="40" y="22" width="20" height="5" rx="2.5" fill="#94a3b8"/>
      <!-- Heart-pump body -->
      <rect x="26" y="34" width="48" height="42" rx="21" fill="#fda4af"/>
      <path d="M50,34 L74,34 L74,55 C74,67 63,76 50,76 Z" fill="#fb7185" opacity="0.72"/>
      <!-- Water level inside pump (overload) -->
      <rect x="30" y="57" width="40" height="15" rx="7" fill="#38bdf8" opacity="0.55"/>
      <!-- Tired dark dot eyes -->
      <circle cx="41" cy="48" r="2.6" fill="#0f172a"/>
      <circle cx="59" cy="48" r="2.6" fill="#0f172a"/>
      <rect x="37" y="44" width="8" height="2.4" rx="1.2" fill="#fda4af"/>
      <rect x="55" y="44" width="8" height="2.4" rx="1.2" fill="#fb7185"/>
      <!-- Soft blush -->
      <circle cx="35" cy="53" r="3" fill="#f43f5e" opacity="0.35"/>
      <circle cx="65" cy="53" r="3" fill="#f43f5e" opacity="0.35"/>
    `,
    // B7-3: น้องจังหวะเพี้ยน — หัวใจถือกลองตีผิดจังหวะ เร็วรัว/หยุดจนหน้ามืด
    'b7-palpitation-syncope': `
      <!-- Dizzy geometric stars above (syncope) -->
      <polygon points="30,14 32,19 37,21 32,23 30,28 28,23 23,21 28,19" fill="#fcd34d"/>
      <polygon points="72,12 73.5,16 77.5,17.5 73.5,19 72,23 70.5,19 66.5,17.5 70.5,16" fill="#5eead4"/>
      <circle cx="52" cy="14" r="3.2" fill="#c4b5fd"/>
      <!-- Irregular beat bars on sides (arrhythmia) -->
      <rect x="10" y="42" width="5" height="16" rx="2.5" fill="#fcd34d"/>
      <rect x="17" y="34" width="5" height="28" rx="2.5" fill="#5eead4"/>
      <rect x="80" y="46" width="5" height="12" rx="2.5" fill="#fcd34d"/>
      <rect x="87" y="36" width="5" height="24" rx="2.5" fill="#c4b5fd"/>
      <!-- Pastel lavender-rose heart character -->
      <circle cx="40" cy="46" r="17" fill="#f5d0fe"/>
      <circle cx="60" cy="46" r="17" fill="#e879f9" opacity="0.82"/>
      <polygon points="25,52 75,52 50,82" fill="#d946ef" opacity="0.72"/>
      <!-- Cute dark dot eyes (slightly off-kilter for syncope/irregularity) -->
      <circle cx="42" cy="45" r="2.7" fill="#0f172a"/>
      <circle cx="58" cy="47" r="2.5" fill="#0f172a"/>
      <!-- Drum held in front -->
      <rect x="31" y="59" width="38" height="24" rx="8" fill="#fcd34d"/>
      <ellipse cx="50" cy="61" rx="19" ry="6" fill="#fef3c7"/>
      <polygon points="36,66 44,80 52,66 60,80 65,68 65,76 60,83 52,72 44,83 36,72" fill="#fb7185" opacity="0.85"/>
      <!-- Drumsticks -->
      <circle cx="31" cy="57" r="4.5" fill="#5eead4"/>
      <circle cx="69" cy="55" r="4.5" fill="#5eead4"/>
    `
  };

  // System pastel palettes for automatic Bauhaus Lineless fallback when Claude adds B2–B10
  const SYS_PALETTE = {
    b2:  ['#fda4af', '#fb7185', '#fde047'], // Heme/Immuno
    b3:  ['#c4b5fd', '#a78bfa', '#5eead4'], // Neuro
    b4:  ['#fed7aa', '#fb923c', '#fda4af'], // Skin
    b5:  ['#99f6e4', '#2dd4bf', '#fcd34d'], // MSK
    b6:  ['#bae6fd', '#38bdf8', '#fda4af'], // Resp
    b7:  ['#fda4af', '#fb7185', '#5eead4'], // Cardio
    b8:  ['#fde68a', '#f59e0b', '#86efac'], // GI
    b9:  ['#a7f3d0', '#34d399', '#38bdf8'], // Renal
    b10: ['#fbcfe8', '#f472b6', '#fcd34d']  // Endocrine
  };

  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function renderCharacterSVG(trail, size, sysId) {
    const sz = size || 84;
    const id = (trail && trail.id) || '';
    if (CHAR_ART[id]) {
      return `<svg class="meq-char-svg" viewBox="0 0 100 100" width="${sz}" height="${sz}" aria-hidden="true">${CHAR_ART[id]}</svg>`;
    }
    const sys = sysId || id.split('-')[0] || 'b7';
    const pal = SYS_PALETTE[sys] || SYS_PALETTE.b7;
    const h = hashStr(id || (trail && trail.title) || 'trail');
    const variant = h % 3;
    let body = '';
    if (variant === 0) {
      body = `
        <circle cx="50" cy="52" r="34" fill="${pal[0]}" opacity="0.22"/>
        <rect x="26" y="28" width="48" height="50" rx="24" fill="${pal[0]}"/>
        <circle cx="62" cy="48" r="18" fill="${pal[1]}" opacity="0.65"/>
        <polygon points="50,14 60,30 40,30" fill="${pal[2]}"/>
        <circle cx="42" cy="50" r="2.8" fill="#0f172a"/>
        <circle cx="58" cy="50" r="2.8" fill="#0f172a"/>
        <rect x="38" y="64" width="24" height="10" rx="5" fill="${pal[2]}" opacity="0.85"/>`;
    } else if (variant === 1) {
      body = `
        <circle cx="50" cy="54" r="34" fill="${pal[2]}" opacity="0.20"/>
        <polygon points="50,16 82,76 18,76" fill="${pal[0]}"/>
        <polygon points="50,16 82,76 50,76" fill="${pal[1]}" opacity="0.55"/>
        <circle cx="50" cy="48" r="17" fill="#ffffff" opacity="0.92"/>
        <circle cx="44" cy="48" r="2.6" fill="#0f172a"/>
        <circle cx="56" cy="48" r="2.6" fill="#0f172a"/>
        <circle cx="50" cy="70" r="8" fill="${pal[2]}"/>`;
    } else {
      body = `
        <ellipse cx="50" cy="80" rx="28" ry="8" fill="${pal[2]}" opacity="0.38"/>
        <circle cx="50" cy="50" r="27" fill="${pal[0]}"/>
        <circle cx="34" cy="30" r="10" fill="${pal[1]}"/>
        <circle cx="66" cy="30" r="10" fill="${pal[1]}"/>
        <ellipse cx="50" cy="58" rx="17" ry="12" fill="${pal[2]}" opacity="0.72"/>
        <circle cx="41" cy="46" r="2.7" fill="#0f172a"/>
        <circle cx="59" cy="46" r="2.7" fill="#0f172a"/>`;
    }
    return `<svg class="meq-char-svg" viewBox="0 0 100 100" width="${sz}" height="${sz}" aria-hidden="true">${body}</svg>`;
  }

  /* =========================================================================
     STYLE (3B): 64x64 Iconic Disease Memory Badges in Geometric Frames
     Dark navy #0b1328 inside frame per group:
       heart (♥ cardiac), diamond (◆ vascular), triangle (△ emergency),
       circle (○ infection/inflam/other), square (□ metabolic/renal/GI), star (★ neuro)
     ========================================================================= */
  const FRAME_SHAPES = {
    heart:    { stroke: '#fb7185', path: 'M32,59 C32,59 7,43 7,24 C7,12 16,6 24,6 C29,6 32,10 32,13 C32,10 35,6 40,6 C48,6 57,12 57,24 C57,43 32,59 32,59 Z' },
    diamond:  { stroke: '#38bdf8', path: 'M32,4 L60,32 L32,60 L4,32 Z' },
    triangle: { stroke: '#fcd34d', path: 'M32,5 L59,56 L5,56 Z' },
    circle:   { stroke: '#5eead4', path: 'M32,5 A27,27 0 1,1 31.99,5 Z' },
    square:   { stroke: '#a78bfa', path: 'M9,9 H55 V55 H9 Z' },
    star:     { stroke: '#fcd34d', path: 'M32,4 L40,22 L60,24 L45,38 L49,58 L32,48 L15,58 L19,38 L4,24 L24,22 Z' }
  };

  function classifyDdx(dxName) {
    const s = String(dxName || '').toLowerCase();
    // Specific B7 & common medical matches
    if (/stemi|acs|acute coronary|infarct|myocardial/.test(s)) {
      return {
        frame: 'heart',
        inner: '<path d="M12,38 L21,38 L24,20 L28,23 C33,17 40,19 42,38 L52,38" fill="none" stroke="#fb7185" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M26,23 C33,17 40,19 42,38 L26,38 Z" fill="#fb7185" fill-opacity="0.28"/><text x="32" y="51" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fcd34d">ST↑</text>'
      };
    }
    if (/dissection|aortic/.test(s)) {
      return {
        frame: 'diamond',
        inner: '<path d="M24,48 L24,24 C24,16 40,16 40,24 L40,48" fill="none" stroke="#fb7185" stroke-width="5.5" stroke-linecap="round"/><path d="M24,46 L24,24 C24,18 35,18 38,25 L35,34 L40,42" fill="none" stroke="#fcd34d" stroke-width="2" stroke-dasharray="3 2"/><text x="32" y="42" text-anchor="middle" font-size="7.5" font-weight="900" fill="#ffffff">TEAR</text>'
      };
    }
    if (/pulmonary embolism|\bpe\b/.test(s)) {
      return {
        frame: 'diamond',
        inner: '<path d="M32,48 L32,27 L19,19 M32,27 L45,19" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/><ellipse cx="32" cy="27" rx="7.5" ry="4.5" fill="#fb7185" stroke="#fcd34d" stroke-width="1.5"/><text x="32" y="55" text-anchor="middle" font-size="7.2" font-weight="800" fill="#fcd34d">S1Q3</text>'
      };
    }
    if (/pericarditis/.test(s)) {
      return {
        frame: 'circle',
        inner: '<path d="M32,44 C20,35 17,26 21,20 C25,15 30,18 32,23 C34,18 39,15 43,20 C47,26 44,35 32,44 Z" fill="#1e293b" stroke="#fcd34d" stroke-width="2.6" stroke-dasharray="4 2"/><path d="M16,49 L23,49 Q32,42 41,49 L48,49" fill="none" stroke="#5eead4" stroke-width="2.4" stroke-linecap="round"/><text x="32" y="15" text-anchor="middle" font-size="7" font-weight="800" fill="#fcd34d">PR↓</text>'
      };
    }
    if (/stable angina|chronic coronary/.test(s)) {
      return {
        frame: 'heart',
        inner: '<path d="M13,34 L22,34 L25,22 L28,42 L42,42 L45,34 L51,34" fill="none" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><text x="32" y="53" text-anchor="middle" font-size="8" font-weight="800" fill="#5eead4">ST↓</text>'
      };
    }
    if (/gerd|musculoskeletal|costochondritis/.test(s)) {
      return {
        frame: 'circle',
        inner: '<path d="M24,18 L24,36 C24,44 40,44 40,36 L40,18" fill="none" stroke="#5eead4" stroke-width="3" stroke-linecap="round"/><path d="M32,38 V23 M28,27 L32,22 L36,27" fill="none" stroke="#fcd34d" stroke-width="2.4" stroke-linecap="round"/><text x="32" y="53" text-anchor="middle" font-size="7.2" font-weight="800" fill="#a78bfa">NON-CV</text>'
      };
    }
    if (/hfref|reduced ef/.test(s)) {
      return {
        frame: 'heart',
        inner: '<path d="M18,28 C18,18 46,18 46,28 C46,42 32,48 32,48 C32,48 18,42 18,28 Z" fill="#38bdf8" fill-opacity="0.25" stroke="#38bdf8" stroke-width="2.2"/><path d="M32,22 V36 M27,31 L32,37 L37,31" fill="none" stroke="#fb7185" stroke-width="2.6" stroke-linecap="round"/><text x="32" y="54" text-anchor="middle" font-size="7.5" font-weight="800" fill="#fcd34d">EF≤40</text>'
      };
    }
    if (/hfpef|preserved ef/.test(s)) {
      return {
        frame: 'heart',
        inner: '<circle cx="32" cy="30" r="14" fill="none" stroke="#fb7185" stroke-width="5.5"/><circle cx="32" cy="30" r="6" fill="#0b1328" stroke="#fcd34d" stroke-width="1.5"/><text x="32" y="54" text-anchor="middle" font-size="7.5" font-weight="800" fill="#5eead4">STIFF</text>'
      };
    }
    if (/valvular|stenosis|regurg|\bas\b|\bmr\b|\bms\b/.test(s)) {
      return {
        frame: 'heart',
        inner: '<polygon points="15,32 32,21 49,32 32,43" fill="#a78bfa" fill-opacity="0.32" stroke="#a78bfa" stroke-width="2.2"/><circle cx="32" cy="32" r="4" fill="#fcd34d"/><text x="32" y="54" text-anchor="middle" font-size="7.5" font-weight="800" fill="#5eead4">VALVE</text>'
      };
    }
    if (/nephrotic|cirrhosis|บวมที่ไม่ใช่หัวใจ/.test(s)) {
      return {
        frame: 'square',
        inner: '<path d="M22,22 Q32,14 42,22 Q46,34 32,44 Q18,34 22,22 Z" fill="#5eead4" fill-opacity="0.22" stroke="#5eead4" stroke-width="2.2"/><path d="M27,30 H37" stroke="#fcd34d" stroke-width="2.5" stroke-linecap="round"/><text x="32" y="52" text-anchor="middle" font-size="7.5" font-weight="800" fill="#fcd34d">ALB↓</text>'
      };
    }
    if (/atrial fibrillation|\baf\b/.test(s)) {
      return {
        frame: 'heart',
        inner: '<path d="M12,35 Q15,31 18,35 L21,18 L24,40 Q29,32 34,36 Q38,31 42,35 L45,18 L48,40 Q51,33 54,36" fill="none" stroke="#a78bfa" stroke-width="2.5" stroke-linecap="round"/><text x="32" y="53" text-anchor="middle" font-size="7.5" font-weight="800" fill="#fcd34d">IRREG</text>'
      };
    }
    if (/psvt|avnrt|svt/.test(s)) {
      return {
        frame: 'heart',
        inner: '<circle cx="32" cy="29" r="11" fill="none" stroke="#5eead4" stroke-width="2.6" stroke-dasharray="5 2.5"/><path d="M40,21 L44,25 L38,27" fill="none" stroke="#fcd34d" stroke-width="2.2"/><text x="32" y="52" text-anchor="middle" font-size="7.5" font-weight="800" fill="#fb7185">PSVT</text>'
      };
    }
    if (/ventricular tachycardia|torsades|\bvt\b/.test(s)) {
      return {
        frame: 'triangle',
        inner: '<path d="M12,35 C16,20 20,46 24,35 C28,24 32,46 36,35 C40,20 44,48 48,35 L53,35" fill="none" stroke="#fb7185" stroke-width="2.6" stroke-linecap="round"/><text x="32" y="52" text-anchor="middle" font-size="7.2" font-weight="800" fill="#fcd34d">VT/TdP</text>'
      };
    }
    if (/brady|av block/.test(s)) {
      return {
        frame: 'heart',
        inner: '<line x1="14" y1="30" x2="25" y2="30" stroke="#5eead4" stroke-width="3"/><line x1="39" y1="30" x2="50" y2="30" stroke="#94a3b8" stroke-width="3" stroke-dasharray="3 2"/><rect x="26" y="19" width="12" height="22" rx="2.5" fill="#fb7185" fill-opacity="0.35" stroke="#fb7185" stroke-width="2"/><text x="32" y="52" text-anchor="middle" font-size="7.5" font-weight="800" fill="#fcd34d">BLOCK</text>'
      };
    }
    if (/syncope|vasovagal|orthostatic/.test(s)) {
      return {
        frame: 'star',
        inner: '<circle cx="32" cy="28" r="10" fill="none" stroke="#38bdf8" stroke-width="2.4"/><path d="M32,22 V34 M28,30 L32,35 L36,30" fill="none" stroke="#fcd34d" stroke-width="2.2" stroke-linecap="round"/><text x="32" y="50" text-anchor="middle" font-size="7.2" font-weight="800" fill="#5eead4">BP↓</text>'
      };
    }
    if (/tamponade|pneumothorax|shock|emergency|rupture/.test(s)) {
      return {
        frame: 'triangle',
        inner: '<path d="M32,19 V35" stroke="#fb7185" stroke-width="3.8" stroke-linecap="round"/><circle cx="32" cy="43" r="2.6" fill="#fcd34d"/><text x="32" y="53" text-anchor="middle" font-size="7" font-weight="800" fill="#fcd34d">STAT</text>'
      };
    }
    if (/stroke|seizure|meningitis|neuro|migraine/.test(s)) {
      return {
        frame: 'star',
        inner: '<circle cx="32" cy="29" r="11" fill="#a78bfa" fill-opacity="0.28" stroke="#a78bfa" stroke-width="2.2"/><path d="M27,29 Q32,22 37,29 Q32,36 27,29" fill="none" stroke="#5eead4" stroke-width="2"/>'
      };
    }
    if (/infection|sepsis|pneumonia|uti|abscess|tb/.test(s)) {
      return {
        frame: 'circle',
        inner: '<circle cx="32" cy="30" r="10" fill="#5eead4" fill-opacity="0.25" stroke="#5eead4" stroke-width="2.2"/><circle cx="28" cy="27" r="2" fill="#fcd34d"/><circle cx="36" cy="32" r="2.2" fill="#fb7185"/>'
      };
    }
    // Generic crisp fallback with initials
    const word = (dxName || 'DX').replace(/[^A-Za-z0-9]/g, '').slice(0, 4).toUpperCase() || 'DDX';
    return {
      frame: 'square',
      inner: `<circle cx="32" cy="27" r="11" fill="#38bdf8" fill-opacity="0.22" stroke="#5eead4" stroke-width="2.2"/><text x="32" y="49" text-anchor="middle" font-size="8" font-weight="800" fill="#fcd34d">${esc(word)}</text>`
    };
  }

  function renderDdxIconSVG(dxName, size) {
    const sz = size || 48;
    const spec = classifyDdx(dxName);
    const fr = FRAME_SHAPES[spec.frame] || FRAME_SHAPES.circle;
    return `<svg class="meq-ddx-ic" viewBox="0 0 64 64" width="${sz}" height="${sz}" aria-hidden="true">
      <path d="${fr.path}" fill="#0b1328" stroke="${fr.stroke}" stroke-width="2.4" stroke-linejoin="round"/>
      ${spec.inner}
    </svg>`;
  }

  // Small 3B-style node badge for Stop 6 Pathophysiology chain
  function renderPathoNodeSVG(stepText, idx, total) {
    const s = String(stepText || '').toLowerCase();
    const isFirst = idx === 0;
    const isLast = idx === total - 1;
    let color = '#38bdf8';
    let symbol = '';
    if (isFirst) {
      color = '#fcd34d';
      symbol = '<polygon points="22,9 26,18 35,22 26,26 22,35 18,26 9,22 18,18" fill="#fcd34d" fill-opacity="0.28" stroke="#fcd34d" stroke-width="1.8"/>';
    } else if (/thrombus|rupture|อุด|ฉีก|แตก|ตาย|necrosis|ischemia|shock|tamponade|stroke/.test(s)) {
      color = '#fb7185';
      symbol = '<path d="M24,10 L14,23 H22 L20,34 L30,21 H22 Z" fill="#fb7185" fill-opacity="0.32" stroke="#fb7185" stroke-width="1.8" stroke-linejoin="round"/>';
    } else if (/troponin|st|pr|bnp|lab|ecg|na|k|pa|a–a|gradient|crepit|edema|บวม|หอบ|ปวด|เจ็บ/.test(s) || isLast) {
      color = '#5eead4';
      symbol = '<path d="M10,24 H16 L19,14 L23,30 L26,20 L29,24 H34" fill="none" stroke="#5eead4" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
    } else {
      color = '#a78bfa';
      symbol = '<circle cx="22" cy="22" r="9" fill="#a78bfa" fill-opacity="0.22" stroke="#a78bfa" stroke-width="2"/><path d="M18,22 H26 M23,19 L26,22 L23,25" fill="none" stroke="#fcd34d" stroke-width="1.8" stroke-linecap="round"/>';
    }
    return `<svg class="meq-patho-ic" viewBox="0 0 44 44" width="36" height="36" aria-hidden="true">
      <rect x="3" y="3" width="38" height="38" rx="11" fill="#0b1328" stroke="${color}" stroke-width="2"/>
      ${symbol}
    </svg>`;
  }

  /* =========================================================================
     STYLE (1): Ida Monument Valley Glowing Geometric (viewBox 460x630)
     (A) System Map (B2–B10) with toggleable layers + switchable views
     (B) 6-Stop Stepping-Stone Staircase Hero for Symptom Trail
     ========================================================================= */
  const SYS_SHORT = {
    b2: 'Heme', b3: 'Neuro', b4: 'Skin', b5: 'MSK',
    b6: 'Resp', b7: 'Cardio', b8: 'GI', b9: 'Renal', b10: 'Endo'
  };

  // Isometric ascending Monument Valley path coordinates for up to 9 systems (B2..B10)
  const MAP_COORDS = [
    { x: 108, y: 500 }, // B2
    { x: 222, y: 462 }, // B3
    { x: 344, y: 422 }, // B4
    { x: 332, y: 342 }, // B5
    { x: 210, y: 306 }, // B6
    { x: 112, y: 244 }, // B7 (Cardio — bright focal terrace!)
    { x: 230, y: 194 }, // B8
    { x: 342, y: 152 }, // B9
    { x: 230, y: 92 }   // B10 (Summit)
  ];

  const ORBIT_COORDS = [
    { x: 230, y: 104 }, // B2
    { x: 348, y: 156 }, // B3
    { x: 382, y: 274 }, // B4
    { x: 340, y: 394 }, // B5
    { x: 230, y: 448 }, // B6
    { x: 120, y: 394 }, // B7
    { x: 78,  y: 274 }, // B8
    { x: 112, y: 156 }, // B9
    { x: 230, y: 274 }  // B10
  ];

  function idaFigureSVG(cx, cy, scale) {
    const sc = scale || 1;
    return `<g class="meq-ida" transform="translate(${cx},${cy}) scale(${sc})">
      <ellipse cx="0" cy="24" rx="15" ry="4.5" fill="#020617" opacity="0.5"/>
      <!-- Faceted left/right cloak -->
      <polygon points="0,-6 -13,22 0,24" fill="#5eead4"/>
      <polygon points="0,-6 13,22 0,24" fill="#14b8a6"/>
      <!-- White minimalist head with 2 dark round eyes (no nose/mouth) -->
      <circle cx="0" cy="-14" r="9.5" fill="#ffffff"/>
      <circle cx="-3.2" cy="-13.5" r="1.45" fill="#0f172a"/>
      <circle cx="3.2" cy="-13.5" r="1.45" fill="#0f172a"/>
      <!-- Mint cone hat (left/right faceted) -->
      <polygon points="0,-40 -10.5,-21 0,-21" fill="#99f6e4"/>
      <polygon points="0,-40 10.5,-21 0,-21" fill="#2dd4bf"/>
    </g>`;
  }

  function renderSystemMapSVG(systems, opts) {
    const o = opts || {};
    const view = o.view === 'constellation' ? 'constellation' : 'map';
    const layers = Object.assign({ paths: true, towers: true, stars: true, labels: true }, o.layers || {});
    const activeSys = o.activeSys || 'b7';
    const coords = view === 'constellation' ? ORBIT_COORDS : MAP_COORDS;
    const list = Array.isArray(systems) ? systems : [];

    // Connecting bridge path
    let pathLines = '';
    if (layers.paths && list.length > 1) {
      const pts = list.map((_, i) => coords[i % coords.length]);
      if (view === 'map') {
        for (let i = 0; i < pts.length - 1; i++) {
          const a = pts[i], b = pts[i + 1];
          const lit = (list[i].status === 'done' || list[i + 1].status === 'done');
          pathLines += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${lit ? '#5eead4' : '#475569'}" stroke-width="${lit ? '4' : '2.5'}" stroke-dasharray="${lit ? '' : '6 5'}" opacity="${lit ? '0.78' : '0.45'}" stroke-linecap="round"/>`;
        }
      } else {
        pathLines += `<circle cx="230" cy="274" r="158" fill="none" stroke="#5eead4" stroke-width="1.6" stroke-dasharray="5 6" opacity="0.34"/>`;
        pathLines += `<circle cx="230" cy="274" r="96" fill="none" stroke="#a78bfa" stroke-width="1.2" stroke-dasharray="3 6" opacity="0.28"/>`;
      }
    }

    // System isometric monoliths / nodes
    let nodesHtml = '';
    let idaPos = coords[0];
    list.forEach((sys, i) => {
      const c = coords[i % coords.length];
      const isDone = sys.status === 'done';
      const isProg = sys.status === 'in-progress';
      const isSel = sys.system === activeSys;
      if (isSel) idaPos = c;

      const topC = isDone ? '#5eead4' : isProg ? '#fcd34d' : '#334155';
      const leftC = isDone ? '#2dd4bf' : isProg ? '#f59e0b' : '#1e293b';
      const rightC = isDone ? '#0f766e' : isProg ? '#b45309' : '#0f172a';
      const h = isDone ? 26 : 16;

      const towerSvg = layers.towers ? `
        ${isDone || isSel ? `<ellipse cx="${c.x}" cy="${c.y}" rx="42" ry="22" fill="${isDone ? '#5eead4' : '#a78bfa'}" opacity="${isSel ? '0.28' : '0.16'}" filter="url(#mvAura)"/>` : ''}
        <!-- Isometric monolith block -->
        <polygon points="${c.x},${c.y - 16} ${c.x + 30},${c.y} ${c.x},${c.y + 16} ${c.x - 30},${c.y}" fill="${topC}" stroke="${isSel ? '#fde047' : 'rgba(255,255,255,0.22)'}" stroke-width="${isSel ? '2.2' : '1'}"/>
        <polygon points="${c.x - 30},${c.y} ${c.x},${c.y + 16} ${c.x},${c.y + 16 + h} ${c.x - 30},${c.y + h}" fill="${leftC}" opacity="0.92"/>
        <polygon points="${c.x + 30},${c.y} ${c.x},${c.y + 16} ${c.x},${c.y + 16 + h} ${c.x + 30},${c.y + h}" fill="${rightC}" opacity="0.94"/>
      ` : `<circle cx="${c.x}" cy="${c.y}" r="${isDone ? 14 : 10}" fill="${topC}" stroke="${isSel ? '#fde047' : '#ffffff'}" stroke-width="1.6"/>`;

      const labelSvg = layers.labels ? `
        <text x="${c.x}" y="${c.y + 4}" text-anchor="middle" font-size="11.5" font-weight="800" fill="${isDone ? '#06202a' : '#e2e8f0'}">${esc(sys.system.toUpperCase())}</text>
        <text x="${c.x}" y="${c.y + h + 29}" text-anchor="middle" font-size="10" font-weight="700" fill="${isDone ? '#ccfbf1' : '#94a3b8'}">${esc(SYS_SHORT[sys.system] || sys.systemName)}</text>
      ` : '';

      nodesHtml += `<g class="meq-map-node ${isDone ? 'is-done' : 'is-planned'}${isSel ? ' is-selected' : ''}" data-sys="${esc(sys.system)}" role="button" tabindex="0" aria-label="${esc(sys.system.toUpperCase() + ' ' + sys.systemName)}">
        ${towerSvg}
        ${labelSvg}
      </g>`;
    });

    const starsSvg = layers.stars ? `<g aria-hidden="true">
      <path class="meq-star" d="M56,64 l2.2,5.5 5.5,2.2 -5.5,2.2 -2.2,5.5 -2.2,-5.5 -5.5,-2.2 5.5,-2.2 Z" fill="#fde047"/>
      <path class="meq-star" d="M402,80 l2,5 5,2 -5,2 -2,5 -2,-5 -5,-2 5,-2 Z" fill="#5eead4" style="animation-delay:1.1s"/>
      <path class="meq-star" d="M46,320 l1.8,4.2 4.2,1.8 -4.2,1.8 -1.8,4.2 -1.8,-4.2 -4.2,-1.8 4.2,-1.8 Z" fill="#f472b6" style="animation-delay:1.9s"/>
      <path class="meq-star" d="M412,300 l1.8,4.2 4.2,1.8 -4.2,1.8 -1.8,4.2 -1.8,-4.2 -4.2,-1.8 4.2,-1.8 Z" fill="#a78bfa" style="animation-delay:0.7s"/>
      <path class="meq-star" d="M388,524 l1.6,3.8 3.8,1.6 -3.8,1.6 -1.6,3.8 -1.6,-3.8 -3.8,-1.6 3.8,-1.6 Z" fill="#38bdf8" style="animation-delay:1.5s"/>
    </g>` : '';

    return `<svg class="meq-mv-svg" viewBox="0 0 460 630" role="img" aria-label="แผนที่ระบบร่างกาย B2 ถึง B10 สไตล์ Monument Valley">
      <defs>
        <radialGradient id="mvSky" cx="50%" cy="18%" r="78%">
          <stop offset="0%" stop-color="#17264b"/>
          <stop offset="58%" stop-color="#0b1122"/>
          <stop offset="100%" stop-color="#070b16"/>
        </radialGradient>
        <filter id="mvAura" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="12" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <rect width="460" height="630" rx="20" fill="url(#mvSky)"/>
      ${starsSvg}
      <!-- Isometric Diamond Pedestal at base -->
      <g aria-hidden="true">
        <ellipse cx="230" cy="596" rx="108" ry="12" fill="#020617" opacity="0.6"/>
        <polygon points="230,552 316,580 230,608 144,580" fill="#5eead4" opacity="0.88"/>
        <polygon points="230,560 298,580 230,600 162,580" fill="#17254a"/>
        <polygon points="144,580 230,608 230,615 144,587" fill="#2dd4bf" opacity="0.85"/>
        <polygon points="316,580 230,608 230,615 316,587" fill="#0f766e" opacity="0.85"/>
      </g>
      ${pathLines}
      ${nodesHtml}
      ${idaFigureSVG(idaPos.x, idaPos.y - 26, 0.92)}
    </svg>`;
  }

  // 6-Stop Monument Valley Stepping-Stone Staircase Hero (viewBox 460x630)
  const SIX_STOPS = [
    { n: 1, title: '1. Presenting with', sub: 'ซักประวัติ & ตรวจร่างกาย', x: 120, y: 506, color: '#38bdf8' },
    { n: 2, title: '2. Red Flag',        sub: 'ธงแดงห้ามพลาด',         x: 326, y: 426, color: '#fb7185' },
    { n: 3, title: '3. Emergency',       sub: 'ฉุกเฉินต้องแก้ทันที',     x: 136, y: 348, color: '#f97316' },
    { n: 4, title: '4. Rule in / out',   sub: 'ตารางเทียบ DDx',         x: 324, y: 268, color: '#a78bfa' },
    { n: 5, title: '5. Workup',          sub: 'ส่งตรวจ & แปลผล',       x: 138, y: 188, color: '#fcd34d' },
    { n: 6, title: '6. Patho + Tx',      sub: 'ห่วงโซ่กลไก & รักษา',     x: 248, y: 102, color: '#5eead4' }
  ];

  function renderSixStopHeroSVG(trail, opts) {
    const o = opts || {};
    const activeStop = o.activeStop || 1;
    const layers = Object.assign({ steps: true, glow: true, labels: true }, o.layers || {});
    const view = o.view === 'linear' ? 'linear' : 'staircase';

    const pts = view === 'linear'
      ? SIX_STOPS.map((s, i) => Object.assign({}, s, { x: 230, y: 516 - i * 82 }))
      : SIX_STOPS;

    let bridges = '';
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const passed = activeStop > a.n;
      bridges += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${passed ? '#5eead4' : '#64748b'}" stroke-width="${passed ? '4' : '2.6'}" stroke-dasharray="${passed ? '' : '6 5'}" opacity="0.72" stroke-linecap="round"/>`;
    }

    let stones = '';
    let idaPt = pts[0];
    pts.forEach(s => {
      const isAct = s.n === activeStop;
      if (isAct) idaPt = s;
      const w = view === 'linear' ? 88 : 42;
      const h = 18;
      stones += `<g class="meq-stop-node${isAct ? ' is-active' : ''}" data-stop="${s.n}" role="button" tabindex="0" aria-label="${esc(s.title)}">
        ${layers.glow ? `<ellipse cx="${s.x}" cy="${s.y}" rx="${w + 10}" ry="24" fill="${s.color}" opacity="${isAct ? '0.28' : '0.13'}" filter="url(#mvStopAura)"/>` : ''}
        ${layers.steps ? `
          <polygon points="${s.x},${s.y - 18} ${s.x + w},${s.y} ${s.x},${s.y + 18} ${s.x - w},${s.y}" fill="${s.color}" fill-opacity="${isAct ? '0.96' : '0.78'}" stroke="${isAct ? '#ffffff' : 'rgba(255,255,255,0.25)'}" stroke-width="${isAct ? '2.2' : '1'}"/>
          <polygon points="${s.x - w},${s.y} ${s.x},${s.y + 18} ${s.x},${s.y + 18 + h} ${s.x - w},${s.y + h}" fill="${s.color}" fill-opacity="0.45"/>
          <polygon points="${s.x + w},${s.y} ${s.x},${s.y + 18} ${s.x},${s.y + 18 + h} ${s.x + w},${s.y + h}" fill="#0f172a" fill-opacity="0.78"/>
        ` : `<circle cx="${s.x}" cy="${s.y}" r="18" fill="${s.color}" stroke="#ffffff" stroke-width="1.8"/>`}
        <text x="${s.x}" y="${s.y + 4}" text-anchor="middle" font-size="12" font-weight="900" fill="#061224">${s.n}</text>
        ${layers.labels ? `
          <text x="${view === 'linear' ? s.x + 106 : (s.x < 230 ? s.x + 54 : s.x - 54)}" y="${s.y - 2}" text-anchor="${view === 'linear' ? 'start' : (s.x < 230 ? 'start' : 'end')}" font-size="12" font-weight="800" fill="#f8fafc">${esc(s.title)}</text>
          <text x="${view === 'linear' ? s.x + 106 : (s.x < 230 ? s.x + 54 : s.x - 54)}" y="${s.y + 14}" text-anchor="${view === 'linear' ? 'start' : (s.x < 230 ? 'start' : 'end')}" font-size="10" font-weight="600" fill="#94a3b8">${esc(s.sub)}</text>
        ` : ''}
      </g>`;
    });

    return `<svg class="meq-mv-svg meq-stop-svg" viewBox="0 0 460 630" role="img" aria-label="บันได 6 ด่านตามรอยอาการ ${esc(trail && trail.title || '')}">
      <defs>
        <radialGradient id="mvStopSky" cx="50%" cy="16%" r="80%">
          <stop offset="0%" stop-color="#17264b"/>
          <stop offset="58%" stop-color="#0b1122"/>
          <stop offset="100%" stop-color="#070b16"/>
        </radialGradient>
        <filter id="mvStopAura" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="12" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <rect width="460" height="630" rx="20" fill="url(#mvStopSky)"/>
      <g aria-hidden="true">
        <path class="meq-star" d="M54,60 l2,5 5,2 -5,2 -2,5 -2,-5 -5,-2 5,-2 Z" fill="#fde047"/>
        <path class="meq-star" d="M404,90 l2,5 5,2 -5,2 -2,5 -2,-5 -5,-2 5,-2 Z" fill="#5eead4" style="animation-delay:1s"/>
        <path class="meq-star" d="M44,270 l1.8,4 4,1.8 -4,1.8 -1.8,4 -1.8,-4 -4,-1.8 4,-1.8 Z" fill="#fb7185" style="animation-delay:1.8s"/>
        <path class="meq-star" d="M412,340 l1.8,4 4,1.8 -4,1.8 -1.8,4 -1.8,-4 -4,-1.8 4,-1.8 Z" fill="#a78bfa" style="animation-delay:0.6s"/>
      </g>
      <g aria-hidden="true">
        <ellipse cx="230" cy="596" rx="102" ry="11" fill="#020617" opacity="0.58"/>
        <polygon points="230,554 310,580 230,606 150,580" fill="#5eead4" opacity="0.86"/>
        <polygon points="230,562 292,580 230,598 168,580" fill="#17254a"/>
        <polygon points="150,580 230,606 230,613 150,587" fill="#2dd4bf" opacity="0.82"/>
        <polygon points="310,580 230,606 230,613 310,587" fill="#0f766e" opacity="0.82"/>
      </g>
      ${bridges}
      ${stones}
      ${idaFigureSVG(idaPt.x, idaPt.y - 26, 0.9)}
    </svg>`;
  }

  let _logoUid = 0;
  function renderLogoIconSVG(size) {
    const sz = size || 28;
    const gid = 'meqRb' + (++_logoUid);
    return `<svg class="meq-logo-svg" viewBox="0 0 24 24" width="${sz}" height="${sz}" aria-hidden="true">
      <defs>
        <linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f43f5e"/>
          <stop offset="22%" stop-color="#fb923c"/>
          <stop offset="44%" stop-color="#fde047"/>
          <stop offset="66%" stop-color="#34d399"/>
          <stop offset="84%" stop-color="#38bdf8"/>
          <stop offset="100%" stop-color="#a855f7"/>
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="5.2" fill="#0b1630" stroke="url(#${gid})" stroke-width="2.1"/>
      <!-- B7 Middle-aged man heart character (น้องหัวใจแน่น) -->
      <path d="M12,19.4 C7.1,16.1 5.6,12.5 7.2,9.7 C8.5,7.4 11.1,8 12,9.8 C12.9,8 15.5,7.4 16.8,9.7 C18.4,12.5 16.9,16.1 12,19.4 Z" fill="#fda4af"/>
      <path d="M12,9.8 C12.9,8 15.5,7.4 16.8,9.7 C18.4,12.5 16.9,16.1 12,19.4 Z" fill="#fb7185" opacity="0.65"/>
      <!-- Neat middle-aged hair swoop -->
      <path d="M7.6,9.2 C8.8,6.7 11.5,6.4 13.8,7.3 C15.1,7.8 16.1,8.5 16.4,9.4 C14.6,8.4 12.6,8.4 12,9.4 C11.1,8.3 9.2,8.4 7.6,9.2 Z" fill="#334155"/>
      <!-- Dark round eyes -->
      <circle cx="9.9" cy="12" r="0.95" fill="#0f172a"/>
      <circle cx="14.1" cy="12" r="0.95" fill="#0f172a"/>
      <!-- Cute minimalist mustache (middle-aged man) -->
      <path d="M10.1,13.6 Q11,13 12,13.6 Q13,13 13.9,13.6" fill="none" stroke="#334155" stroke-width="1.05" stroke-linecap="round"/>
      <!-- Heavy stone block pressing on chest -->
      <polygon points="8.6,15.2 12,14.1 15.4,15.2 14.7,18.2 9.3,18.2" fill="#64748b"/>
      <polygon points="8.6,15.2 12,14.1 12,18.2 9.3,18.2" fill="#94a3b8"/>
    </svg>`;
  }

  window.MEQ_ART = {
    ic,
    renderLogoIconSVG,
    renderCharacterSVG,
    renderDdxIconSVG,
    renderPathoNodeSVG,
    renderSystemMapSVG,
    renderSixStopHeroSVG,
    SYS_SHORT
  };
})();
