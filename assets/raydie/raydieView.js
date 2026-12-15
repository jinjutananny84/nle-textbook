/* Raydie — Interactive Imaging Atlas (Ida Body Map + Grayscale Film Viewer + Bauhaus Basics) */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  /* 24x24 Single-Line UI Icons (Kissnie style) */
  const IC_PATHS = {
    home: '<path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z"/><path d="M9.5 20.5v-6h5v6"/>',
    film: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7 8v8M17 8v8M10 9.5h4M10 12.5h4M10 15.5h4"/>',
    basics: '<path d="M13 3 5.5 13h5.5l-1 8L18.5 11H13z"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 10.5v5.5M12 7.5h.01"/>',
    swap: '<path d="M7 7h11l-3-3M17 17H6l3 3"/>',
    layers: '<path d="m12 4 8 4.5-8 4.5-8-4.5z"/><path d="m4 13 8 4.5 8-4.5"/>',
    quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.7 2.2c-.8.4-1.2.9-1.2 1.8v.5M12 17h.01"/>',
    dot: '<circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>',
    pin: '<path d="M12 20.5s6-5.2 6-10.5a6 6 0 1 0-12 0c0 5.3 6 10.5 6 10.5Z"/><circle cx="12" cy="10" r="2.2"/>',
    neuro: '<circle cx="12" cy="12" r="8"/><path d="M12 4v16M8 8.5c1.5 1 1.5 3 0 4M16 8.5c-1.5 1-1.5 3 0 4"/>',
    spine: '<rect x="8.5" y="3.5" width="7" height="3.5" rx="1"/><rect x="8.5" y="10.2" width="7" height="3.5" rx="1"/><rect x="8.5" y="17" width="7" height="3.5" rx="1"/>',
    hn: '<circle cx="12" cy="9" r="5"/><path d="M9 14v5M15 14v5M9 17h6"/>',
    chest: '<path d="M12 4v7M12 11c-3.5 0-6.5 2.5-6.5 6.5 0 2 1.5 2.5 3 2.5 1.8 0 3.5-1.5 3.5-3.5M12 11c3.5 0 6.5 2.5 6.5 6.5 0 2-1.5 2.5-3 2.5-1.8 0-3.5-1.5-3.5-3.5"/>',
    cvs: '<path d="M12 20s-7-4.5-7-9.5a4.2 4.2 0 0 1 7-3 4.2 4.2 0 0 1 7 3c0 5-7 9.5-7 9.5Z"/>',
    gi: '<path d="M7 6c0-1.5 2-2.5 5-2.5s5 1 5 2.5-2 2.5-5 2.5-5 1.2-5 3 2 3 5 3 5 1.2 5 3-2 2.5-5 2.5-5-1-5-2.5"/>',
    uro: '<path d="M8.5 6c-2.5 0-4 2.5-3.5 5.5.4 2.5 1.8 4 3.5 4 1.3 0 2-1.2 1-2.5-.6-.8-.6-1.5 0-2.3 1-1.2.3-4.7-1-4.7ZM15.5 6c2.5 0 4 2.5 3.5 5.5-.4 2.5-1.8 4-3.5 4-1.3 0-2-1.2-1-2.5.6-.8.6-1.5 0-2.3-1-1.2-.3-4.7 1-4.7Z"/><path d="M9.5 14.5v5M14.5 14.5v5"/>',
    limb: '<path d="M7 5a2 2 0 1 1 3 1.7l4 9.6a2 2 0 1 1-2.5 2.5l-4.8-9.2A2 2 0 0 1 7 5Z"/>'
  };
  function ic(name, size) {
    const s = size || 15;
    return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC_PATHS[name] || IC_PATHS.film}</svg>`;
  }

  /* 64x64 Lesion Sign Icon in system-specific geometric frame */
  const SHAPE_SYM = {
    circle: '○', square: '□', triangle: '△', diamond: '◆',
    heart: '♥', star: '★', hex: '⬡', capsule: '▭'
  };
  function framePath(shape) {
    if (shape === 'circle') return '<circle cx="32" cy="32" r="28" fill="#0b1328" stroke="STROKE" stroke-width="2.4"/>';
    if (shape === 'square') return '<rect x="6" y="6" width="52" height="52" rx="10" fill="#0b1328" stroke="STROKE" stroke-width="2.4"/>';
    if (shape === 'triangle') return '<polygon points="32,4 59,54 5,54" fill="#0b1328" stroke="STROKE" stroke-width="2.4" stroke-linejoin="round"/>';
    if (shape === 'diamond') return '<polygon points="32,4 60,32 32,60 4,32" fill="#0b1328" stroke="STROKE" stroke-width="2.4" stroke-linejoin="round"/>';
    if (shape === 'heart') return '<path d="M32 57 C11 43 6 30 11 19 C15 11 25 11 32 19 C39 11 49 11 53 19 C58 30 53 43 32 57 Z" fill="#0b1328" stroke="STROKE" stroke-width="2.4" stroke-linejoin="round"/>';
    if (shape === 'star') return '<polygon points="32,4 40,21 59,23 45,36 49,55 32,46 15,55 19,36 5,23 24,21" fill="#0b1328" stroke="STROKE" stroke-width="2.2" stroke-linejoin="round"/>';
    if (shape === 'hex') return '<polygon points="32,4 56,18 56,46 32,60 8,46 8,18" fill="#0b1328" stroke="STROKE" stroke-width="2.4" stroke-linejoin="round"/>';
    return '<rect x="5" y="13" width="54" height="38" rx="19" fill="#0b1328" stroke="STROKE" stroke-width="2.4"/>';
  }
  function lesionMotif(l, col) {
    const w = (l.iconWord || '').toUpperCase();
    const h = (l.iconHint || '').toLowerCase() + ' ' + (l.name || '').toLowerCase();
    if (/lens|edh/.test(w + h)) return `<path d="M22 17 Q32 28 22 39 Q15 28 22 17 Z" fill="#fcd34d" opacity="0.9"/>`;
    if (/moon|cres|sdh|freeair/.test(w + h)) return `<path d="M26 16 A12 12 0 1 0 38 36 A9 9 0 1 1 26 16 Z" fill="#fb7185"/>`;
    if (/star|sah/.test(w + h)) return `<polygon points="32,14 35,23 44,23 37,29 40,38 32,33 24,38 27,29 20,23 29,23" fill="#fcd34d" opacity="0.9"/>`;
    if (/ring|cav|signet|stone|ball|pearl|target|donut/.test(w + h)) return `<circle cx="32" cy="27" r="9" fill="none" stroke="${col}" stroke-width="2.6"/><circle cx="37" cy="21" r="2.6" fill="#fcd34d"/>`;
    if (/wing|bat|butter|sail|wedge|tree/.test(w + h)) return `<path d="M32 18 L20 26 L23 36 L32 30 L41 36 L44 26 Z" fill="${col}" opacity="0.82"/>`;
    if (/push|shift|edge|line|flap|tear|split|fx|crack|break/.test(w + h)) return `<path d="M19 20 L31 28 L25 32 L43 38" fill="none" stroke="#fb7185" stroke-width="2.6" stroke-linecap="round"/><path d="M37 19 L45 27 L37 35" fill="none" stroke="#5eead4" stroke-width="2" stroke-linecap="round"/>`;
    if (/smile|fluid|level|menisc|pool|eff/.test(w + h)) return `<path d="M18 32 Q32 40 46 25 L46 37 L18 37 Z" fill="#38bdf8" opacity="0.85"/>`;
    if (/comb|seed|dot|miliar|snow|spot/.test(w + h)) return `<g fill="${col}"><circle cx="24" cy="22" r="2.2"/><circle cx="32" cy="20" r="2.2"/><circle cx="40" cy="22" r="2.2"/><circle cx="28" cy="29" r="2.2"/><circle cx="36" cy="29" r="2.2"/><circle cx="32" cy="35" r="2.2"/></g>`;
    if (/spike|mass|tumor|apex|node|4t/.test(w + h)) return `<circle cx="32" cy="27" r="7.5" fill="#fb7185" opacity="0.88"/><path d="M32 15v4M32 35v4M20 27h4M40 27h4M23 19l3 3M41 35l-3-3M41 19l-3 3M23 35l3-3" stroke="#fcd34d" stroke-width="1.8" stroke-linecap="round"/>`;
    return `<circle cx="32" cy="26" r="8" fill="none" stroke="${col}" stroke-width="2.2" stroke-dasharray="4 2"/><circle cx="32" cy="26" r="3.2" fill="#fb7185"/>`;
  }
  function renderLesionIcon(l, sysMeta, size) {
    const s = size || 48;
    const col = (sysMeta && sysMeta.color) || '#5eead4';
    const shape = (sysMeta && sysMeta.shape) || 'diamond';
    const word = (l.iconWord || l.id.slice(0, 6)).toUpperCase().slice(0, 8);
    const frame = framePath(shape).replace('STROKE', col);
    const ty = shape === 'triangle' ? 49 : (shape === 'capsule' ? 45 : 49);
    return `<svg viewBox="0 0 64 64" width="${s}" height="${s}" aria-hidden="true" style="flex-shrink:0">
      ${frame}
      ${lesionMotif(l, col)}
      <text x="32" y="${ty}" text-anchor="middle" fill="#f8fafc" font-size="${word.length > 6 ? 7.2 : 8.5}" font-weight="800" font-family="system-ui,sans-serif" letter-spacing="0.04em">${esc(word)}</text>
    </svg>`;
  }

  /* 6 Bauhaus Lineless Modality Mascots (viewBox 0 0 100 100) */
  function renderMascot(modId, size) {
    const s = size || 78;
    let body = '';
    if (modId === 'XR') {
      body = `
        <rect x="20" y="22" width="60" height="62" rx="16" fill="#7dd3fc"/>
        <rect x="34" y="10" width="32" height="16" rx="6" fill="#38bdf8"/>
        <polygon points="62,8 53,22 61,22 55,34 71,18 62,18" fill="#fcd34d"/>
        <circle cx="38" cy="40" r="3.4" fill="#0f172a"/><circle cx="62" cy="40" r="3.4" fill="#0f172a"/>
        <rect x="28" y="52" width="8.5" height="22" rx="2" fill="#0f172a"/>
        <rect x="37" y="52" width="8.5" height="22" rx="2" fill="#475569"/>
        <rect x="46" y="52" width="8.5" height="22" rx="2" fill="#94a3b8"/>
        <rect x="55" y="52" width="8.5" height="22" rx="2" fill="#cbd5e1"/>
        <rect x="64" y="52" width="8.5" height="22" rx="2" fill="#ffffff"/>`;
    } else if (modId === 'FLUORO') {
      body = `
        <rect x="18" y="24" width="54" height="60" rx="16" fill="#a78bfa"/>
        <circle cx="34" cy="42" r="3.3" fill="#0f172a"/><circle cx="56" cy="42" r="3.3" fill="#0f172a"/>
        <polygon points="28,10 21,23 28,23 24,32 36,19 29,19" fill="#fcd34d"/>
        <path d="M68 46 L86 46 L83 74 Q77 79 71 74 Z" fill="#ffffff"/>
        <ellipse cx="77" cy="46" rx="9" ry="3.5" fill="#e0f2fe"/>
        <rect x="26" y="58" width="38" height="14" rx="7" fill="#c4b5fd"/>`;
    } else if (modId === 'US') {
      body = `
        <ellipse cx="50" cy="56" rx="28" ry="24" fill="#5eead4"/>
        <path d="M32 34 L68 34 L60 16 L40 16 Z" fill="#0d9488"/>
        <rect x="45" y="6" width="10" height="12" rx="4" fill="#14b8a6"/>
        <circle cx="39" cy="52" r="3.4" fill="#0f172a"/><circle cx="61" cy="52" r="3.4" fill="#0f172a"/>
        <path d="M35 66 Q50 76 65 66" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" opacity="0.5"/>
        <path d="M22 44 Q12 56 22 68" fill="none" stroke="#99f6e4" stroke-width="3" stroke-linecap="round"/>
        <path d="M78 44 Q88 56 78 68" fill="none" stroke="#99f6e4" stroke-width="3" stroke-linecap="round"/>
        <circle cx="80" cy="22" r="9" fill="#34d399"/><text x="80" y="25.5" text-anchor="middle" font-size="9" font-weight="900" fill="#064e3b">0</text>`;
    } else if (modId === 'CT') {
      body = `
        <circle cx="50" cy="52" r="36" fill="#fda4af"/>
        <circle cx="50" cy="52" r="18" fill="#0f172a"/>
        <path d="M20 52 A30 30 0 0 1 80 52" fill="none" stroke="#ffffff" stroke-width="6" stroke-dasharray="6 4" opacity="0.65"/>
        <circle cx="38" cy="28" r="3.2" fill="#0f172a"/><circle cx="62" cy="28" r="3.2" fill="#0f172a"/>
        <rect x="22" y="79" width="56" height="10" rx="5" fill="#fecdd3"/>
        <text x="50" y="86.5" text-anchor="middle" font-size="7.2" font-weight="900" fill="#881337">HU -1000 → +1000</text>`;
    } else if (modId === 'MRI') {
      body = `
        <path d="M24 22 L24 58 A26 26 0 0 0 76 58 L76 22 L62 22 L62 56 A12 12 0 0 1 38 56 L38 22 Z" fill="#fb7185"/>
        <rect x="24" y="16" width="14" height="11" rx="2" fill="#e2e8f0"/>
        <rect x="62" y="16" width="14" height="11" rx="2" fill="#e2e8f0"/>
        <circle cx="50" cy="44" r="10" fill="#38bdf8"/>
        <text x="50" y="47.5" text-anchor="middle" font-size="9.5" font-weight="900" fill="#082f49">H+</text>
        <circle cx="31" cy="54" r="2.8" fill="#0f172a"/><circle cx="69" cy="54" r="2.8" fill="#0f172a"/>
        <circle cx="80" cy="78" r="11" fill="#fef08a"/><path d="M74 72 L86 84" stroke="#e11d48" stroke-width="2.6"/><text x="80" y="81" text-anchor="middle" font-size="8" font-weight="900" fill="#881337">Fe</text>`;
    } else {
      body = `
        <rect x="18" y="22" width="64" height="14" rx="6" fill="#f472b6"/>
        <ellipse cx="50" cy="52" rx="26" ry="15" fill="#fbcfe8"/>
        <rect x="18" y="67" width="64" height="14" rx="6" fill="#ec4899"/>
        <circle cx="40" cy="51" r="3.2" fill="#0f172a"/><circle cx="60" cy="51" r="3.2" fill="#0f172a"/>
        <path d="M50 10v10M45 16l5 4 5-4M50 92V82M45 86l5-4 5 4" stroke="#f9a8d4" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    }
    return `<svg viewBox="0 0 100 100" width="${s}" height="${s}" aria-hidden="true">${body}</svg>`;
  }

  /* Ida Monument Valley Glowing Body Map (viewBox 0 0 460 630) */
  function renderHomeBodySvg(state, D) {
    const isBack = state.bodyView === 'back';
    const L = state.bodyLayers;
    const sysCounts = {};
    D.SYSTEMS.forEach(s => {
      const vCnt = s.regions.reduce((a, r) => a + r.views.length, 0);
      const lCnt = Object.values(D.LESIONS).filter(x => x.sys === s.id).length;
      sysCounts[s.id] = { v: vCnt, l: lCnt, color: s.color, label: s.label, shape: s.shape };
    });

    const pins = isBack
      ? [
          { sys: 'neuro', x: 230, y: 122, lx: 350, ly: 112 },
          { sys: 'hn', x: 230, y: 175, lx: 100, ly: 170 },
          { sys: 'spine', x: 230, y: 275, lx: 360, ly: 255 },
          { sys: 'chest', x: 205, y: 245, lx: 95, ly: 245 },
          { sys: 'uro', x: 252, y: 330, lx: 360, ly: 335 },
          { sys: 'limb', x: 155, y: 465, lx: 92, ly: 465 }
        ]
      : [
          { sys: 'neuro', x: 230, y: 118, lx: 355, ly: 110 },
          { sys: 'hn', x: 230, y: 172, lx: 100, ly: 168 },
          { sys: 'chest', x: 196, y: 244, lx: 95, ly: 235 },
          { sys: 'cvs', x: 248, y: 256, lx: 362, ly: 245 },
          { sys: 'gi', x: 224, y: 318, lx: 95, ly: 318 },
          { sys: 'uro', x: 230, y: 374, lx: 362, ly: 368 },
          { sys: 'spine', x: 230, y: 202, lx: 362, ly: 185 },
          { sys: 'limb', x: 156, y: 468, lx: 92, ly: 468 }
        ];

    return `
      <svg class="rd-body-svg" viewBox="0 0 460 630" id="rdBodySvg">
        <defs>
          <filter id="rdGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3.4" result="b"/>
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="rdAura" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="16" result="b"/>
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <linearGradient id="rdHatL" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#99f6e4"/><stop offset="100%" stop-color="#2dd4bf"/></linearGradient>
          <linearGradient id="rdHatR" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2dd4bf"/><stop offset="100%" stop-color="#0d9488"/></linearGradient>
          <linearGradient id="rdBodyL" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.92"/><stop offset="100%" stop-color="#7dd3fc" stop-opacity="0.72"/></linearGradient>
          <linearGradient id="rdBodyR" x1="1" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#bae6fd" stop-opacity="0.88"/><stop offset="100%" stop-color="#38bdf8" stop-opacity="0.62"/></linearGradient>
        </defs>

        <!-- Twinkling 4-point Monument Valley stars -->
        <g fill="#ccfbf1" opacity="0.75">
          <path class="rd-star" d="M74 70 L76 77 L83 79 L76 81 L74 88 L72 81 L65 79 L72 77 Z"/>
          <path class="rd-star" style="animation-delay:1.1s" d="M388 84 L390 90 L396 92 L390 94 L388 100 L386 94 L380 92 L386 90 Z"/>
          <path class="rd-star" style="animation-delay:0.6s" d="M58 380 L59.5 385 L64.5 386.5 L59.5 388 L58 393 L56.5 388 L51.5 386.5 L56.5 385 Z"/>
          <path class="rd-star" style="animation-delay:1.8s" d="M402 430 L404 436 L410 438 L404 440 L402 446 L400 440 L394 438 L400 436 Z"/>
        </g>

        <!-- Soft ambient aura behind Ida -->
        <ellipse cx="230" cy="310" rx="110" ry="200" fill="#2dd4bf" opacity="0.1" filter="url(#rdAura)"/>

        <!-- Isometric Diamond Pedestal -->
        <g transform="translate(230,575)">
          <polygon points="0,-24 98,0 0,24 -98,0" fill="#1e293b" stroke="#5eead4" stroke-opacity="0.45" stroke-width="1.2"/>
          <polygon points="-98,0 0,24 0,40 -98,16" fill="#0f172a"/>
          <polygon points="98,0 0,24 0,40 98,16" fill="#172554"/>
        </g>

        <g class="rd-float">
          <!-- Mint Split Cone Hat (Ida signature) -->
          <polygon points="230,22 200,96 230,96" fill="url(#rdHatL)"/>
          <polygon points="230,22 260,96 230,96" fill="url(#rdHatR)"/>

          <!-- Head (Neuro tap zone) -->
          <g class="rd-zone" data-go-sys="neuro">
            <circle cx="230" cy="122" r="30" fill="#f8fafc" stroke="#99f6e4" stroke-width="1.4"/>
            ${!isBack ? '<circle cx="219" cy="123" r="3.4" fill="#0f172a"/><circle cx="241" cy="123" r="3.4" fill="#0f172a"/>' : '<path d="M210 112 Q230 100 250 112" fill="none" stroke="#94a3b8" stroke-width="1.5" opacity="0.6"/>'}
          </g>

          <!-- Neck (H&N tap zone) -->
          <g class="rd-zone" data-go-sys="hn">
            <rect x="216" y="150" width="28" height="32" rx="10" fill="#cbd5e1" opacity="0.9"/>
          </g>

          <!-- Faceted Torso & Limbs Silhouette (Layer 1: Zones) -->
          <g opacity="${L.zones ? '1' : '0.28'}">
            <!-- Left & Right torso facets -->
            <path d="M230 182 L176 196 L168 310 L182 390 L230 396 Z" fill="url(#rdBodyL)"/>
            <path d="M230 182 L284 196 L292 310 L278 390 L230 396 Z" fill="url(#rdBodyR)"/>
            <!-- Arms (Limbs tap zone) -->
            <g class="rd-zone" data-go-sys="limb">
              <path d="M174 202 L144 345 Q142 358 154 358 L166 346 L180 245 Z" fill="#93c5fd" opacity="0.82"/>
              <path d="M286 202 L316 345 Q318 358 306 358 L294 346 L280 245 Z" fill="#60a5fa" opacity="0.78"/>
              <!-- Legs -->
              <path d="M186 390 L176 556 Q188 566 202 556 L220 404 Z" fill="#93c5fd" opacity="0.82"/>
              <path d="M274 390 L284 556 Q272 566 258 556 L240 404 Z" fill="#60a5fa" opacity="0.78"/>
            </g>
          </g>

          <!-- Layer 2: Skeleton (Spine, Ribs, Pelvis, Long bones) -->
          <g opacity="${L.skel ? '0.92' : '0'}" style="transition:opacity .2s">
            <g class="rd-zone" data-go-sys="spine">
              <rect x="223" y="162" width="14" height="220" rx="7" fill="#ede9fe" stroke="#a78bfa" stroke-width="1.5"/>
              ${[174,192,210,228,246,264,282,300,318,336,354].map(y => `<line x1="224" y1="${y}" x2="236" y2="${y}" stroke="#7c3aed" stroke-width="1.3"/>`).join('')}
            </g>
            <!-- Ribcage arcs -->
            <g stroke="#e2e8f0" stroke-width="2" fill="none" opacity="0.65">
              <path d="M188 214 Q230 202 272 214"/>
              <path d="M182 232 Q230 220 278 232"/>
              <path d="M180 250 Q230 238 280 250"/>
              <path d="M184 268 Q230 258 276 268"/>
              <path d="M192 284 Q230 276 268 284"/>
            </g>
            <!-- Pelvis & Femurs -->
            <path d="M184 372 Q230 398 276 372 Q268 408 230 406 Q192 408 184 372 Z" fill="none" stroke="#e2e8f0" stroke-width="2.5" opacity="0.7"/>
            <line x1="200" y1="406" x2="190" y2="540" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round" opacity="0.6"/>
            <line x1="260" y1="406" x2="270" y2="540" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round" opacity="0.6"/>
          </g>

          <!-- Layer 3: Glowing Organs (Lungs, Heart, GI, Kidneys) -->
          <g opacity="${L.organs ? '0.95' : '0'}" style="transition:opacity .2s">
            <!-- Lungs (Chest) -->
            <g class="rd-zone" data-go-sys="chest">
              <path d="M222 206 C194 206 182 238 184 274 C186 286 208 288 222 276 Z" fill="#5eead4" opacity="0.68" stroke="#ccfbf1" stroke-width="1.2"/>
              <path d="M238 206 C266 206 278 238 276 274 C274 286 252 288 238 276 Z" fill="#5eead4" opacity="0.68" stroke="#ccfbf1" stroke-width="1.2"/>
            </g>
            <!-- Heart (CVS, Front) -->
            ${!isBack ? `<g class="rd-zone" data-go-sys="cvs"><path d="M232 238 C222 228 214 242 222 256 C230 268 244 274 252 268 C260 258 256 238 242 236 Z" fill="#fb7185" stroke="#ffe4e6" stroke-width="1.4" filter="url(#rdGlow)"/></g>` : ''}
            <!-- GI / Liver & Bowel -->
            ${!isBack ? `<g class="rd-zone" data-go-sys="gi">
              <path d="M188 294 L234 294 L220 326 L186 320 Z" fill="#fb923c" opacity="0.72"/>
              <rect x="192" y="326" width="76" height="36" rx="14" fill="#fdba74" opacity="0.58" stroke="#fb923c" stroke-width="1.2"/>
            </g>` : ''}
            <!-- Kidneys & Bladder (Uro) -->
            <g class="rd-zone" data-go-sys="uro">
              <ellipse cx="206" cy="332" rx="10" ry="15" fill="#34d399" opacity="0.85" stroke="#a7f3d0" stroke-width="1.2"/>
              <ellipse cx="254" cy="332" rx="10" ry="15" fill="#34d399" opacity="0.85" stroke="#a7f3d0" stroke-width="1.2"/>
              <circle cx="230" cy="382" r="12" fill="#34d399" opacity="0.65"/>
            </g>
          </g>

          <!-- Layer 4: Vessels (Aorta / Vena Cava / Carotids / Iliacs) -->
          <g opacity="${L.vessels ? '0.88' : '0'}" style="transition:opacity .2s" fill="none" stroke-linecap="round">
            <path d="M234 236 C234 205 224 205 224 226 L224 365 L204 430 M224 365 L248 430" stroke="#fb7185" stroke-width="3.2"/>
            <path d="M220 156 L220 210 M240 156 L240 210" stroke="#fb7185" stroke-width="2"/>
            <path d="M214 218 L214 364 L196 425" stroke="#38bdf8" stroke-width="2.6" opacity="0.85"/>
          </g>

          <!-- Callout Pins for Tap Zones -->
          ${pins.map(p => {
            const c = sysCounts[p.sys];
            if (!c) return '';
            return `<g class="rd-zone-pin" data-go-sys="${p.sys}">
              <line x1="${p.x}" y1="${p.y}" x2="${p.lx}" y2="${p.ly}" stroke="${c.color}" stroke-width="1.2" stroke-dasharray="3 2" opacity="0.7"/>
              <circle cx="${p.x}" cy="${p.y}" r="5.5" fill="${c.color}" stroke="#0b1122" stroke-width="1.8"/>
              <rect x="${p.lx - 52}" y="${p.ly - 14}" width="104" height="28" rx="14" fill="#0b1328" stroke="${c.color}" stroke-width="1.4"/>
              <text x="${p.lx}" y="${p.ly - 1}" text-anchor="middle" fill="#f8fafc" font-size="10" font-weight="800">${SHAPE_SYM[c.shape]} ${esc(c.label)}</text>
              <text x="${p.lx}" y="${p.ly + 10}" text-anchor="middle" fill="${c.color}" font-size="8.2" font-weight="700">${c.v} views · ${c.l} lesions</text>
            </g>`;
          }).join('')}
        </g>
      </svg>`;
  }

  /* Procedural Grayscale Film Schematic Renderer */
  function renderFilmAnatomy(v) {
    const id = v.id;
    const mod = v.mod;
    const W = v.w || 100;
    const H = v.h || 100;
    const cx = W / 2, cy = H / 2;

    // Ultrasound fan sector
    if (mod === 'US') {
      return `
        <path d="M${cx - 10} 6 L${cx + 10} 6 L${W - 6} ${H - 10} Q${cx} ${H + 4} 6 ${H - 10} Z" fill="#181d26" stroke="#334155" stroke-width="0.6"/>
        <ellipse cx="${cx}" cy="${cy + 4}" rx="${W * 0.28}" ry="${H * 0.22}" fill="#2b3340" stroke="#475569" stroke-width="0.5"/>
        <ellipse cx="${cx - 6}" cy="${cy + 2}" rx="${W * 0.12}" ry="${H * 0.1}" fill="#090b10"/>
        <path d="M${cx - 18} ${cy - 8} Q${cx} ${cy - 18} ${cx + 18} ${cy - 6}" fill="none" stroke="#94a3b8" stroke-width="1.2" opacity="0.6"/>`;
    }
    // Angiography / DSA (inverted contrast: bright gray bg, dark vessels)
    if (mod === 'Angio') {
      return `
        <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="4" fill="#c7cdd6"/>
        <path d="M${cx} 12 C${cx - 4} 32 ${cx - 14} 42 ${cx - 28} 68 M${cx} 28 C${cx + 10} 40 ${cx + 22} 50 ${cx + 30} 78 M${cx - 12} 44 L${cx - 2} 76 M${cx + 12} 48 L${cx + 6} 82" fill="none" stroke="#111827" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M${cx - 18} 54 L${cx - 34} 58 M${cx + 20} 60 L${cx + 36} 62" fill="none" stroke="#1f2937" stroke-width="1.3" stroke-linecap="round"/>`;
    }
    // Chest PA / AP / CVS PA
    if (id.includes('.cxr.pa') || id.includes('.cxr.ap')) {
      const heartW = id.includes('.ap') ? 22 : 17;
      return `
        <rect x="6" y="4" width="88" height="92" rx="10" fill="#14181f"/>
        <!-- Clavicles & Spine -->
        <path d="M16 14 Q36 10 48 16 M84 14 Q64 10 52 16" stroke="#cbd5e1" stroke-width="2.2" fill="none" opacity="0.75"/>
        <rect x="46" y="8" width="8" height="78" rx="2" fill="#94a3b8" opacity="0.32"/>
        <!-- Lungs (black) -->
        <path d="M46 16 C26 16 12 38 11 78 Q26 70 46 74 Z" fill="#06080c" stroke="#334155" stroke-width="0.6"/>
        <path d="M54 16 C74 16 88 38 89 78 Q74 72 54 76 Z" fill="#06080c" stroke="#334155" stroke-width="0.6"/>
        <!-- Ribs -->
        <g stroke="#94a3b8" stroke-width="1.1" fill="none" opacity="0.34">
          ${[24,33,42,51,60,69].map(y => `<path d="M14 ${y} Q32 ${y - 4} 47 ${y + 2}"/><path d="M86 ${y} Q68 ${y - 4} 53 ${y + 2}"/>`).join('')}
        </g>
        <!-- Trachea + bronchi -->
        <path d="M50 8 L50 31 L43 37 M50 31 L57 37" stroke="#020408" stroke-width="3.2" fill="none"/>
        <path d="M50 8 L50 31" stroke="#475569" stroke-width="0.6" stroke-dasharray="1.5 1.5"/>
        <!-- Heart & Mediastinum -->
        <path d="M45 26 C40 34 36 46 37 64 C44 72 ${50 + heartW} 72 ${52 + heartW} 60 C${50 + heartW} 46 60 32 56 26 Z" fill="#64748b" opacity="0.85"/>
        <!-- Diaphragm domes & gastric bubble -->
        <path d="M10 80 Q28 69 48 76 Q72 72 90 82 L90 95 L10 95 Z" fill="#525c6a"/>
        <ellipse cx="72" cy="81" rx="7" ry="4" fill="#0b0e14"/>`;
    }
    // Chest Lateral
    if (id.includes('.cxr.lat') || id.includes('ct.sag')) {
      return `
        <rect x="8" y="6" width="84" height="88" rx="10" fill="#14181f"/>
        <rect x="14" y="10" width="9" height="78" rx="3" fill="#94a3b8" opacity="0.55"/>
        <rect x="76" y="16" width="4" height="52" rx="2" fill="#cbd5e1" opacity="0.65"/>
        <path d="M25 14 L74 18 L74 78 Q50 74 25 84 Z" fill="#07090e"/>
        <ellipse cx="58" cy="58" rx="16" ry="18" fill="#64748b" opacity="0.82"/>
        <line x1="36" y1="22" x2="68" y2="76" stroke="#475569" stroke-width="0.8" stroke-dasharray="2 2"/>
        <path d="M22 84 Q50 74 78 82 L78 92 L22 92 Z" fill="#525c6a"/>`;
    }
    // Neuro Axial CT / MRI Brain
    if (v.sys === 'neuro' && (mod === 'CT' || mod.startsWith('MRI') || mod === 'FLAIR' || mod === 'DWI')) {
      const csfCol = mod === 'MRI-T2' ? '#e2e8f0' : '#090c12';
      const parenCol = mod === 'MRI-T1' ? '#6b7280' : (mod === 'MRI-T2' ? '#4b5563' : '#5b6472');
      const skullCol = mod === 'CT' ? '#e5e7eb' : '#1f2937';
      return `
        <ellipse cx="${cx}" cy="${cy}" rx="37" ry="44" fill="${skullCol}" stroke="#94a3b8" stroke-width="1"/>
        <ellipse cx="${cx}" cy="${cy}" rx="33" ry="40" fill="${parenCol}"/>
        <!-- Midline falx -->
        <line x1="${cx}" y1="${cy - 39}" x2="${cx}" y2="${cy + 39}" stroke="#9ca3af" stroke-width="0.8" opacity="0.6"/>
        <!-- Lateral ventricles butterfly -->
        <path d="M${cx - 2} ${cy - 14} Q${cx - 11} ${cy - 18} ${cx - 8} ${cy - 4} Q${cx - 12} ${cy + 12} ${cx - 4} ${cy + 16} Q${cx - 2} ${cy + 6} ${cx - 2} ${cy - 14} Z" fill="${csfCol}"/>
        <path d="M${cx + 2} ${cy - 14} Q${cx + 11} ${cy - 18} ${cx + 8} ${cy - 4} Q${cx + 12} ${cy + 12} ${cx + 4} ${cy + 16} Q${cx + 2} ${cy + 6} ${cx + 2} ${cy - 14} Z" fill="${csfCol}"/>`;
    }
    // Spine Sagittal / Lateral
    if (v.sys === 'spine') {
      const isMri = mod.startsWith('MRI');
      return `
        <rect x="8" y="4" width="${W - 16}" height="${H - 8}" rx="6" fill="#0d1118"/>
        ${[14,26,38,50,62,74].map((y, i) => `
          <rect x="${cx - 16 + Math.sin(i * 0.6) * 3}" y="${y}" width="18" height="9.5" rx="1.5" fill="${isMri ? '#64748b' : '#cbd5e1'}" stroke="#475569" stroke-width="0.6"/>
          <rect x="${cx + 4 + Math.sin(i * 0.6) * 3}" y="${y + 2}" width="11" height="5" rx="1.5" fill="${isMri ? '#475569' : '#94a3b8'}"/>
        `).join('')}
        ${isMri ? `<path d="M${cx + 4} 10 Q${cx + 8} 48 ${cx + 3} 86" stroke="#e2e8f0" stroke-width="5.5" fill="none" opacity="0.75"/><path d="M${cx + 4} 10 Q${cx + 8} 48 ${cx + 3} 72" stroke="#475569" stroke-width="2.6" fill="none"/>` : ''}`;
    }
    // Cardiac MRI SAX
    if (id === 'cvs.mri.sax') {
      return `
        <ellipse cx="${cx}" cy="${cy}" rx="38" ry="34" fill="#181d26"/>
        <circle cx="${cx + 6}" cy="${cy + 2}" r="18" fill="#64748b" stroke="#94a3b8" stroke-width="1"/>
        <circle cx="${cx + 6}" cy="${cy + 2}" r="10.5" fill="#cbd5e1"/>
        <path d="M${cx - 8} ${cy - 14} C${cx - 24} ${cy - 6} ${cx - 24} ${cy + 14} ${cx - 6} ${cy + 18} C${cx - 14} ${cy + 6} ${cx - 14} ${cy - 6} ${cx - 8} ${cy - 14} Z" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>`;
    }
    // CT Axial Body (Chest / CVS / GI / Uro)
    if (mod === 'CT' || mod === 'CTA') {
      const isLung = id.includes('lung') || id.includes('chest');
      return `
        <ellipse cx="${cx}" cy="${cy}" rx="${W * 0.44}" ry="${H * 0.4}" fill="#2b3340" stroke="#64748b" stroke-width="1"/>
        <ellipse cx="${cx}" cy="${cy}" rx="${W * 0.39}" ry="${H * 0.34}" fill="${isLung ? '#0a0d14' : '#3a4352'}"/>
        <!-- Vertebral body posterior -->
        <rect x="${cx - 6}" y="${cy + H * 0.16}" width="12" height="11" rx="3" fill="#e2e8f0"/>
        <!-- Aorta & Central structures -->
        <circle cx="${cx + 5}" cy="${cy + H * 0.08}" r="5" fill="#cbd5e1" stroke="#475569" stroke-width="0.8"/>
        <circle cx="${cx - 5}" cy="${cy - 4}" r="8" fill="#94a3b8" opacity="0.75"/>
        ${!isLung ? `<ellipse cx="${cx - 18}" cy="${cy - 2}" rx="15" ry="13" fill="#5b6575"/><ellipse cx="${cx + 18}" cy="${cy + 2}" rx="10" ry="9" fill="#4f5866"/>` : ''}`;
    }
    // Limbs / Joints XR & MRI
    if (v.sys === 'limb') {
      return `
        <rect x="8" y="4" width="${W - 16}" height="${H - 8}" rx="8" fill="#10141c"/>
        <path d="M${cx - 11} 10 L${cx - 9} 40 Q${cx} 47 ${cx + 9} 40 L${cx + 11} 10 Z" fill="#cbd5e1" opacity="0.82"/>
        <path d="M${cx - 12} 90 L${cx - 10} 54 Q${cx} 49 ${cx + 10} 54 L${cx + 12} 90 Z" fill="#cbd5e1" opacity="0.82"/>
        <line x1="${cx - 14}" y1="47" x2="${cx + 14}" y2="47" stroke="#090c12" stroke-width="2.5"/>`;
    }
    // Generic XR / Fluoro / MRI (AXR, KUB, Barium, Skull)
    return `
      <rect x="8" y="4" width="${W - 16}" height="${H - 8}" rx="8" fill="#161b24" stroke="#334155" stroke-width="0.6"/>
      <rect x="${cx - 5}" y="8" width="10" height="${H - 16}" rx="2" fill="#94a3b8" opacity="0.35"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${W * 0.34}" ry="${H * 0.36}" fill="#242c38" opacity="0.65"/>
      <ellipse cx="${cx - 14}" cy="${cy - 10}" rx="10" ry="14" fill="#3b4554" opacity="0.7"/>
      <ellipse cx="${cx + 14}" cy="${cy - 10}" rx="10" ry="14" fill="#3b4554" opacity="0.7"/>`;
  }

  /* Lesion Overlay drawn on the SAME film when [ปกติ ⇄ มีรอยโรค] is ON */
  function renderLesionOverlay(lesion, view) {
    if (!lesion || !view) return '';
    const pt = lesion.pin[view.id];
    if (!pt) return '';
    const [x, y] = pt;
    const text = (lesion.look + ' ' + lesion.name).toLowerCase();
    const isDark = /air|ดำ|pneumo|gas|lucent|black|hypodense|infarct|cavity/.test(text);
    const fill = isDark ? '#020408' : '#f1f5f9';
    const op = isDark ? 0.85 : 0.72;
    let shape = `<ellipse cx="${x}" cy="${y}" rx="11" ry="8.5" fill="${fill}" opacity="${op}" stroke="#fb7185" stroke-width="1.4" stroke-dasharray="2.5 1.5"/>`;
    if (/biconvex|lens|edh/.test(text)) {
      shape = `<path d="M${x - 4} ${y - 12} Q${x + 12} ${y} ${x - 4} ${y + 12} Q${x - 10} ${y} ${x - 4} ${y - 12} Z" fill="#f8fafc" opacity="0.88" stroke="#fb7185" stroke-width="1.4"/>`;
    } else if (/crescent|sdh|จันทร์เสี้ยว/.test(text)) {
      shape = `<path d="M${x - 6} ${y - 14} Q${x + 10} ${y} ${x - 6} ${y + 14} Q${x + 2} ${y} ${x - 6} ${y - 14} Z" fill="#f8fafc" opacity="0.82" stroke="#fb7185" stroke-width="1.4"/>`;
    } else if (/meniscus|effusion|ระดับน้ำ/.test(text)) {
      shape = `<path d="M${x - 8} ${y + 10} L${x + 14} ${y + 10} L${x + 14} ${y - 6} Q${x + 2} ${y + 4} ${x - 8} ${y - 10} Z" fill="#e2e8f0" opacity="0.78" stroke="#fb7185" stroke-width="1.4"/>`;
    } else if (/pneumothorax|visceral pleural/.test(text)) {
      shape = `<path d="M${x + 6} ${y - 14} Q${x + 2} ${y} ${x + 6} ${y + 16}" fill="none" stroke="#f8fafc" stroke-width="1.3"/><rect x="${x - 10}" y="${y - 14}" width="15" height="30" rx="3" fill="#020408" opacity="0.75" stroke="#fb7185" stroke-width="1.2" stroke-dasharray="2 1.5"/>`;
    }
    return `<g class="rd-lesion-pulse" pointer-events="none">${shape}</g>`;
  }

  /* Collision-avoidance layout for pins so they don't overlap */
  function layoutPins(items, minDist) {
    const pts = items.map(it => ({ it, x: it.x, y: it.y }));
    const d = minDist || 6.5;
    for (let iter = 0; iter < 18; iter++) {
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[j].x - pts[i].x;
          const dy = pts[j].y - pts[i].y;
          const dist = Math.hypot(dx, dy) || 0.1;
          if (dist < d) {
            const push = (d - dist) * 0.5;
            const ux = dx / dist, uy = dy / dist;
            pts[i].x = Math.max(6, Math.min(94, pts[i].x - ux * push));
            pts[i].y = Math.max(6, Math.min(94, pts[i].y - uy * push));
            pts[j].x = Math.max(6, Math.min(94, pts[j].x + ux * push));
            pts[j].y = Math.max(6, Math.min(94, pts[j].y + uy * push));
          }
        }
      }
    }
    return pts;
  }

  /* Main Page Renderer */
  function renderRaydiePage(container, ctx) {
    const D = window.RAYDIE_DATA;
    if (!D) {
      container.innerHTML = '<p class="empty">กำลังโหลดข้อมูล Raydie…</p>';
      return;
    }

    const sysById = {};
    D.SYSTEMS.forEach(s => { sysById[s.id] = s; });

    const persistKey = (ctx && ctx.persistKey) || 'nle-tb-raydie-v1';
    const state = {
      tab: 'home',       // home | viewer | basics
      homeMode: 'gallery', // gallery (8 TEN systems) | bodymap
      filmStyle: 'ten',  // ten | gray
      bodyView: 'front', // front | back
      bodyLayers: { zones: true, skel: true, organs: true, vessels: false },
      sys: 'chest',
      region: 'cxr',
      mod: 'ALL',
      viewId: 'chest.cxr.pa',
      showS: true,
      showNames: true,
      showL: true,
      showLesionOverlay: false,
      blankQuiz: false,
      revealed: {},
      quizScore: { ok: 0, total: 0 },
      selS: null,
      selL: null,
      // Basics state
      ctW: 80,
      ctL: 40,
      mriIdx: 0,
      mriGuess: null,
      chooseQ: ''
    };

    // Restore saved state
    try {
      const sv = JSON.parse(localStorage.getItem(persistKey) || 'null');
      if (sv && typeof sv === 'object') {
        ['tab', 'bodyView', 'sys', 'region', 'mod', 'viewId'].forEach(k => {
          if (typeof sv[k] === 'string') state[k] = sv[k];
        });
      }
    } catch (_) {}

    // Handle deep link (?l=edh, ?v=chest.cxr.pa, ?sys=neuro, ?tab=basics) or ctx.focus
    function applyFocus(focus) {
      if (!focus) return;
      if (D.LESIONS[focus]) {
        const l = D.LESIONS[focus];
        const vid = l.views[0];
        if (vid && D.VIEWS[vid]) {
          state.tab = 'viewer';
          state.sys = D.VIEWS[vid].sys;
          state.region = D.VIEWS[vid].region;
          state.mod = 'ALL';
          state.viewId = vid;
          state.selL = l.id;
          state.showLesionOverlay = true;
        }
      } else if (D.VIEWS[focus]) {
        const v = D.VIEWS[focus];
        state.tab = 'viewer';
        state.sys = v.sys;
        state.region = v.region;
        state.mod = 'ALL';
        state.viewId = v.id;
      } else if (sysById[focus]) {
        selectSystem(focus);
      }
    }

    function saveState() {
      try {
        localStorage.setItem(persistKey, JSON.stringify({
          tab: state.tab, bodyView: state.bodyView, sys: state.sys,
          region: state.region, mod: state.mod, viewId: state.viewId
        }));
      } catch (_) {}
    }

    function selectSystem(sysId) {
      const s = sysById[sysId];
      if (!s) return;
      state.tab = 'viewer';
      state.sys = sysId;
      const reg = s.regions[0];
      state.region = reg ? reg.id : '';
      state.mod = 'ALL';
      state.viewId = (reg && reg.views[0]) || '';
      state.selS = null;
      state.selL = null;
      state.showLesionOverlay = false;
      state.revealed = {};
      saveState();
    }

    // Parse hash query if present
    const qStr = (location.hash.split('?')[1] || '');
    const params = new URLSearchParams(qStr);
    if (ctx && ctx.focus) applyFocus(ctx.focus);
    else if (params.get('l')) applyFocus(params.get('l'));
    else if (params.get('v')) applyFocus(params.get('v'));
    else if (params.get('sys')) applyFocus(params.get('sys'));
    else if (params.get('tab') === 'basics') state.tab = 'basics';

    // Ensure current viewId is valid
    if (!D.VIEWS[state.viewId]) selectSystem('chest');

    // Floating Hover Card on document.body (compact, pointer-events: none)
    let hoverEl = document.getElementById('rdHoverCard');
    if (!hoverEl) {
      hoverEl = document.createElement('div');
      hoverEl.id = 'rdHoverCard';
      hoverEl.className = 'rd-hover-card';
      document.body.appendChild(hoverEl);
    }
    function showHover(html, isLes) {
      hoverEl.innerHTML = html;
      hoverEl.classList.toggle('is-les', !!isLes);
      hoverEl.classList.add('show');
    }
    function hideHover() {
      hoverEl.classList.remove('show');
    }

    function openModal(title, bodyHtml) {
      hideHover();
      const old = document.getElementById('rdModalBg');
      if (old) old.remove();
      const bg = document.createElement('div');
      bg.id = 'rdModalBg';
      bg.className = 'rd-modal-bg';
      bg.innerHTML = `<div class="rd-modal" role="dialog" aria-modal="true">
        <div class="rd-modal-hd">
          <div style="font-weight:800;font-size:14.5px;color:#ccfbf1">${title}</div>
          <button type="button" class="rd-modal-close" aria-label="ปิด">✕</button>
        </div>
        <div>${bodyHtml}</div>
      </div>`;
      bg.addEventListener('click', e => {
        if (e.target === bg || e.target.closest('.rd-modal-close')) bg.remove();
      });
      document.body.appendChild(bg);
    }

    function renderModalityModal(modKey, sysObj) {
      const mKey = modKey.startsWith('MRI') || modKey === 'FLAIR' || modKey === 'DWI' ? 'MRI'
        : (modKey === 'Fluoro' || modKey === 'Angio' ? 'FLUORO' : (D.MOD[modKey] ? modKey : 'XR'));
      const m = D.MOD[mKey] || D.MOD.XR;
      const appHtml = sysObj && sysObj.approach && sysObj.approach.length
        ? `<div style="margin-top:14px;padding-top:12px;border-top:1px solid rgba(148,163,184,0.2)">
            <div style="font-size:12px;font-weight:800;color:#fcd34d;margin-bottom:6px">CHECKLIST การอ่านฟิล์ม (${esc(sysObj.label)})</div>
            ${sysObj.approach.map(a => `<div style="font-size:12px;line-height:1.5;margin-bottom:5px;color:#cbd5e1">• ${esc(a)}</div>`).join('')}
          </div>`
        : '';
      const html = `
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
          ${renderMascot(mKey, 66)}
          <div>
            <div style="font-size:15px;font-weight:800;color:#f8fafc">${esc(m.name)}</div>
            <span class="rd-ion-pill ${m.ionizing ? 'rd-ion-yes' : 'rd-ion-no'}">${m.ionizing ? 'Ionizing radiation: YES' : 'No Ionizing Radiation'}</span>
          </div>
        </div>
        <div class="rd-les-kv">
          ${m.items.map(it => `<div class="rd-les-kv-row" style="--kv-c:#38bdf8">
            <div class="rd-les-kv-k">${esc(it.k)}${it.add ? '<span class="rd-tag-add">เสริม</span>' : ''}</div>
            <div>${esc(it.v)}</div>
          </div>`).join('')}
        </div>
        ${appHtml}`;
      openModal(`Modality Card · ${esc(m.id)}`, html);
    }

    function render() {
      hideHover();
      const totalViews = Object.keys(D.VIEWS).length;
      const totalLesions = Object.keys(D.LESIONS).length;
      const curSys = sysById[state.sys] || D.SYSTEMS[0];

      let mainHtml = '';
      if (state.tab === 'home') {
        mainHtml = renderHomeHtml();
      } else if (state.tab === 'basics') {
        mainHtml = renderBasicsHtml();
      } else {
        mainHtml = renderViewerHtml(curSys);
      }

      container.innerHTML = `
        <div class="rd-wrap">
          <div class="rd-shell">
            <div class="rd-topbar">
              <div class="rd-brand">
                <div class="rd-emblem" style="padding:0;border:none;background:none;box-shadow:none;">
                  ${window.RAYDIE_ART ? window.RAYDIE_ART.renderRaydieEmblem(38) : ''}
                </div>
                <div>
                  <div class="rd-title-row">
                    <h1 class="rd-title">RAYDIE</h1>
                    <span class="rd-badge">Imaging Atlas · ${D.SYSTEMS.length} ระบบ · ${totalViews} views · ${totalLesions} lesions</span>
                  </div>
                  <p class="rd-sub">แตะอวัยวะบนแผนที่ Ida หรือเลือกชิประบบด้านล่างเพื่อเปิดฟิล์ม · สลับ [ปกติ ⇄ มีรอยโรค] และฝึก Quiz ได้ทันที</p>
                </div>
              </div>
              <div class="rd-nav-tabs">
                <button type="button" class="rd-tab-btn ${state.tab === 'home' ? 'active' : ''}" data-tab="home">${ic('home')} Body Map</button>
                <button type="button" class="rd-tab-btn ${state.tab === 'viewer' ? 'active' : ''}" data-tab="viewer">${ic('film')} Film Viewer</button>
                <button type="button" class="rd-tab-btn ${state.tab === 'basics' ? 'active' : ''}" data-tab="basics">${ic('basics')} Basics &amp; Lab</button>
              </div>
            </div>

            <!-- Always-on System Chips Row + Search -->
            <div class="rd-sys-row">
              ${D.SYSTEMS.map(s => {
                const lCnt = Object.values(D.LESIONS).filter(x => x.sys === s.id).length;
                return `<button type="button" class="rd-sys-chip ${state.tab === 'viewer' && state.sys === s.id ? 'active' : ''}" style="--sys-c:${s.color}" data-go-sys="${s.id}">
                  ${ic(s.id, 13)} ${esc(s.label)} <span class="rd-cnt">${lCnt}</span>
                </button>`;
              }).join('')}
              <div class="rd-search-box">
                <span class="rd-search-ic">${ic('search', 13)}</span>
                <input type="text" class="rd-search-input" id="rdSearchInput" placeholder="ค้นหา 198 รอยโรค / 135 มุมมอง…" autocomplete="off"/>
                <div class="rd-search-drop" id="rdSearchDrop" hidden></div>
              </div>
            </div>

            ${mainHtml}
          </div>
        </div>`;

      bindEvents();
    }

    function renderHomeHtml() {
      const L = state.bodyLayers;
      const modeBar = `
        <div class="rd-stage-bar" style="padding-top:12px;margin-bottom:4px">
          <div class="rd-seg">
            <button type="button" class="rd-btn ${state.homeMode === 'gallery' ? 'is-teal' : ''}" data-home-mode="gallery">8 ระบบสไตล์ TEN (Illustrated Atlas)</button>
            <button type="button" class="rd-btn ${state.homeMode === 'bodymap' ? 'is-teal' : ''}" data-home-mode="bodymap">Ida Body Map (แผนที่ทั้งตัว)</button>
          </div>
          <span style="font-size:11.5px;color:#94a3b8">คลิกภาพระบบใดก็ได้เพื่อเปิด Film Viewer &amp; 198 รอยโรค</span>
        </div>`;

      if (state.homeMode === 'gallery' && window.RAYDIE_ART) {
        return `${modeBar}
          <div class="rd-ten-gallery">
            ${D.SYSTEMS.map(s => {
              const vCnt = s.regions.reduce((a, r) => a + r.views.length, 0);
              const lCnt = Object.values(D.LESIONS).filter(x => x.sys === s.id).length;
              return `<button type="button" class="rd-ten-card" style="--sys-c:${s.color}" data-go-sys="${s.id}">
                ${window.RAYDIE_ART.renderSystemHero(s.id)}
                <div class="rd-ten-card-title" style="color:${s.color}">${SHAPE_SYM[s.shape]} ${esc(s.label.toUpperCase())}</div>
                <div class="rd-ten-card-th">${esc(s.th)}</div>
                <div class="rd-ten-card-meta"><span>${vCnt} views</span>·<span style="color:#fda4af">${lCnt} lesions</span></div>
              </button>`;
            }).join('')}
          </div>`;
      }

      return `${modeBar}
        <div class="rd-home-grid">
          <div class="rd-stage-card">
            <div class="rd-stage-bar">
              <div class="rd-seg">
                <button type="button" class="rd-btn ${state.bodyView === 'front' ? 'is-teal' : ''}" data-body-view="front">Front · หันหน้า</button>
                <button type="button" class="rd-btn ${state.bodyView === 'back' ? 'is-teal' : ''}" data-body-view="back">Back · หันหลัง</button>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:4px">
                <button type="button" class="rd-btn ${L.zones ? 'is-sky' : ''}" data-blayer="zones">1.โซน</button>
                <button type="button" class="rd-btn ${L.skel ? 'is-violet' : ''}" data-blayer="skel">2.กระดูก</button>
                <button type="button" class="rd-btn ${L.organs ? 'is-teal' : ''}" data-blayer="organs">3.อวัยวะ</button>
                <button type="button" class="rd-btn ${L.vessels ? 'is-rose' : ''}" data-blayer="vessels">4.หลอดเลือด</button>
              </div>
            </div>
            ${renderHomeBodySvg(state, D)}
          </div>

          <div>
            <div style="font-size:12.5px;font-weight:700;color:#ccfbf1;margin-bottom:10px">เลือกระบบเพื่อเปิด Film Viewer (8 ระบบ · 135 มุมมอง · 198 รอยโรค)</div>
            <div class="rd-sys-cards">
              ${D.SYSTEMS.map(s => {
                const vCnt = s.regions.reduce((a, r) => a + r.views.length, 0);
                const lCnt = Object.values(D.LESIONS).filter(x => x.sys === s.id).length;
                return `<button type="button" class="rd-sys-card" style="--sys-c:${s.color}" data-go-sys="${s.id}">
                  <div class="rd-sys-card-hd">
                    <span class="rd-sys-card-name" style="color:${s.color}">${ic(s.id, 15)} ${esc(s.label)}</span>
                    <span style="font-size:12px;color:${s.color}">${SHAPE_SYM[s.shape]}</span>
                  </div>
                  <div class="rd-sys-card-th">${esc(s.th)}</div>
                  <div class="rd-sys-card-meta">
                    <span>${vCnt} views</span><span>·</span><span style="color:#fda4af">${lCnt} lesions</span><span>·</span><span>${s.regions.length} regions</span>
                  </div>
                </button>`;
              }).join('')}
            </div>
          </div>
        </div>`;
    }

    function renderViewerHtml(curSys) {
      const reg = curSys.regions.find(r => r.id === state.region) || curSys.regions[0];
      const regViews = (reg ? reg.views : []).map(id => D.VIEWS[id]).filter(Boolean);
      const availMods = [];
      regViews.forEach(v => { if (!availMods.includes(v.mod)) availMods.push(v.mod); });
      if (state.mod !== 'ALL' && !availMods.includes(state.mod)) state.mod = 'ALL';
      const filteredViews = state.mod === 'ALL' ? regViews : regViews.filter(v => v.mod === state.mod);
      let curView = D.VIEWS[state.viewId];
      if (!curView || !filteredViews.some(v => v.id === curView.id)) {
        curView = filteredViews[0] || regViews[0];
        if (curView) state.viewId = curView.id;
      }
      if (!curView) return '<p class="empty">ไม่พบมุมมองในระบบนี้</p>';

      const viewIdx = filteredViews.findIndex(v => v.id === curView.id);
      const viewLesions = curView.L.map(lid => D.LESIONS[lid]).filter(Boolean);
      const activeLesion = (state.selL && D.LESIONS[state.selL]) || null;

      // Layout pins with collision avoidance
      const sPts = layoutPins(curView.S.map(s => ({ ...s, x: s.x, y: s.y })), 5.5);
      const lPts = layoutPins(viewLesions.map(l => {
        const pt = l.pin[curView.id] || [50, 50];
        return { l, x: pt[0], y: pt[1] };
      }), 7.5);

      const W = curView.w || 100;
      const H = curView.h || 100;
      const isLat = (/lat|sag/i.test(curView.plane) && !/\bap\b/i.test(curView.plane) && curView.id !== 'uro.us.bladder') || curView.id === 'limb.sh.y';
      const noseLeft = curView.id === 'neuro.mri.t1sag' || curView.id === 'uro.mri.pelvis_f' || curView.sys === 'spine' || curView.sys === 'hn' || (curView.sys === 'limb' && curView.id !== 'limb.sh.y');
      const lblLeft = isLat ? (noseLeft ? 'A' : 'P') : 'R';
      const lblRight = isLat ? (noseLeft ? 'P' : 'A') : 'L';

      // Keep CONSTANT viewBox width so the brain NEVER shrinks when toggling names ON/OFF!
      const showInlineNames = state.showS && state.showNames && !state.blankQuiz;
      const padX = 28; // Constant side margin -> brain stays LARGE & exact same size!
      const wrapTwoLines = (num, name) => {
        const full = `${num}. ${name}`;
        if (full.length <= 16) return [full];
        const mid = Math.min(16, Math.ceil(full.length / 2) + 2);
        let cut = full.lastIndexOf(' ', mid);
        if (cut < 5) cut = full.indexOf(' ', 6);
        if (cut < 0 || cut >= full.length - 2) return [full.slice(0, 17), full.slice(17, 34)];
        const l1 = full.slice(0, cut);
        const l2 = full.slice(cut + 1);
        if (l1.length > 18) return [full.slice(0, 17) + '-', full.slice(17, 34)];
        return [l1, l2.length > 18 ? l2.slice(0, 17) + '…' : l2];
      };

      const leftItems = [], rightItems = [];
      if (showInlineNames) {
        // Distribute naturally by x, and balance if one side is much heavier
        const sorted = [...sPts].sort((a, b) => a.x - b.x);
        sPts.forEach(p => {
          if (p.x < W * 0.46) leftItems.push({ ...p, ly: p.y, lines: wrapTwoLines(p.it.n, p.it.name) });
          else rightItems.push({ ...p, ly: p.y, lines: wrapTwoLines(p.it.n, p.it.name) });
        });
        while (leftItems.length - rightItems.length > 3) {
          leftItems.sort((a, b) => b.x - a.x);
          rightItems.push(leftItems.shift());
        }
        while (rightItems.length - leftItems.length > 3) {
          rightItems.sort((a, b) => a.x - b.x);
          leftItems.push(rightItems.shift());
        }
        const spaceLabels = (arr, minTop) => {
          const topBound = minTop || 10;
          arr.sort((a, b) => a.ly - b.ly);
          if (arr.length && arr[0].ly < topBound) arr[0].ly = topBound;
          for (let i = 1; i < arr.length; i++) {
            const need = (arr[i - 1].lines.length > 1 ? 5.2 : 3.9) + (arr[i].lines.length > 1 ? 4.2 : 3.0);
            if (arr[i].ly - arr[i - 1].ly < need) arr[i].ly = arr[i - 1].ly + need;
          }
          if (arr.length && arr[arr.length - 1].ly > H - 4) {
            arr[arr.length - 1].ly = H - 4;
            for (let i = arr.length - 2; i >= 0; i--) {
              const need = (arr[i].lines.length > 1 ? 5.2 : 3.9) + (arr[i + 1].lines.length > 1 ? 4.2 : 3.0);
              if (arr[i + 1].ly - arr[i].ly < need) arr[i].ly = arr[i + 1].ly - need;
            }
          }
          if (arr.length && arr[0].ly < topBound) {
            // Evenly distribute within [topBound, H - 4] so top-left scout box is never overlapped
            const span = Math.max(10, (H - 4) - topBound);
            arr.forEach((a, idx) => {
              a.ly = arr.length === 1 ? topBound : topBound + (span * idx) / (arr.length - 1);
            });
          }
        };
        spaceLabels(leftItems, 24);
        spaceLabels(rightItems, 12);
      }

      const drawLabelPill = (p, side) => {
        const isSel = state.selS === p.it.n;
        const lines = p.lines;
        const maxLen = Math.max(...lines.map(s => s.length));
        const boxW = Math.min(34, Math.max(15, maxLen * 1.95 + 3.2));
        const boxH = lines.length > 1 ? 8.6 : 5.2;
        const rx = side === 'L' ? -padX + 1.2 : W + padX - 1.2 - boxW;
        const anchorX = side === 'L' ? rx + boxW : rx;
        const textX = rx + 1.8;
        const topY = p.ly - boxH / 2;
        return `<g class="rd-s-lbl" data-s-num="${esc(p.it.n)}">
          <polyline points="${p.x},${p.y} ${anchorX},${p.ly}" fill="none" stroke="${isSel ? '#5eead4' : '#7dd3fc'}" stroke-width="${isSel ? 0.65 : 0.45}" opacity="${isSel ? 0.95 : 0.72}"/>
          <rect x="${rx.toFixed(1)}" y="${topY.toFixed(1)}" width="${boxW.toFixed(1)}" height="${boxH.toFixed(1)}" rx="2.1" fill="#071022" fill-opacity="0.9" stroke="${isSel ? '#5eead4' : 'rgba(125,211,252,0.42)'}" stroke-width="${isSel ? 0.65 : 0.4}"/>
          ${lines.length === 1
            ? `<text x="${textX.toFixed(1)}" y="${(p.ly + 1.15).toFixed(1)}" text-anchor="start" fill="${isSel ? '#5eead4' : '#f1f5f9'}" font-size="3.25" font-weight="700">${esc(lines[0])}</text>`
            : `<text x="${textX.toFixed(1)}" y="${(topY + 3.45).toFixed(1)}" text-anchor="start" fill="${isSel ? '#5eead4' : '#f1f5f9'}" font-size="3.05" font-weight="700">${esc(lines[0])}</text>
               <text x="${textX.toFixed(1)}" y="${(topY + 7.05).toFixed(1)}" text-anchor="start" fill="${isSel ? '#ccfbf1' : '#cbd5e1'}" font-size="3.05" font-weight="700">${esc(lines[1])}</text>`}
        </g>`;
      };

      const filmSvg = `
        <svg class="rd-film-svg" viewBox="${-padX} 0 ${W + padX * 2} ${H}" id="rdFilmSvg">
          ${window.RAYDIE_ART ? window.RAYDIE_ART.renderViewAnatomy(curView, state.filmStyle) : `<rect x="0" y="0" width="${W}" height="${H}" fill="#04060b"/>${renderFilmAnatomy(curView)}`}
          ${state.showLesionOverlay && activeLesion ? (window.RAYDIE_ART && window.RAYDIE_ART.renderDetailedLesionOverlay ? window.RAYDIE_ART.renderDetailedLesionOverlay(activeLesion, curView) : renderLesionOverlay(activeLesion, curView)) : ''}

          <!-- Radiologic orientation markers -->
          <g fill="#94a3b8" font-size="3.0" font-weight="700" opacity="0.65" pointer-events="none">
            <text x="2.5" y="${H / 2}">${lblLeft}</text>
            <text x="${W - 4.8}" y="${H / 2}">${lblRight}</text>
            <text x="${W / 2}" y="4.5" text-anchor="middle">${(/axial|transverse|multiphase liver|stone protocol/i.test(curView.plane) || curView.id === 'uro.ct.nckub' || curView.id === 'limb.kn.sky') ? 'A' : 'S'}</text>
            <text x="${W / 2}" y="${H - 1.8}" text-anchor="middle">${(/axial|transverse|multiphase liver|stone protocol/i.test(curView.plane) || curView.id === 'uro.ct.nckub' || curView.id === 'limb.kn.sky') ? 'P' : 'I'}</text>
          </g>

          <!-- In-Image Bold Pill Structure Labels (2-line wrapped, constant large image size!) -->
          ${showInlineNames ? leftItems.map(p => drawLabelPill(p, 'L')).join('') + rightItems.map(p => drawLabelPill(p, 'R')).join('') : ''}

          <!-- Compact Smaller Structure Dots -->
          ${state.showS ? sPts.map(({ it, x, y }) => {
            const isSel = state.selS === it.n;
            const rev = !state.blankQuiz || state.revealed['s_' + it.n];
            return `<g class="rd-s-dot ${isSel ? 'is-sel' : ''}" data-s-num="${esc(it.n)}">
              <circle cx="${x}" cy="${y}" r="${isSel ? 2.2 : 1.7}" fill="${isSel ? '#5eead4' : '#09142a'}" stroke="#5eead4" stroke-width="0.55"/>
              <text x="${x}" y="${y + 0.72}" text-anchor="middle" fill="${isSel ? '#042f2e' : '#ccfbf1'}" font-size="1.95" font-weight="600">${rev ? esc(it.n) : '?'}</text>
            </g>`;
          }).join('') : ''}

          <!-- Lesion pins -->
          ${state.showL ? lPts.map(({ it, x, y }) => {
            const l = it.l;
            const isSel = state.selL === l.id;
            return `<g class="rd-l-pin ${isSel ? 'is-sel' : ''}" data-l-id="${esc(l.id)}">
              <circle cx="${x}" cy="${y}" r="${isSel ? 3.2 : 2.3}" fill="${isSel ? '#ef4444' : 'rgba(244,63,94,0.9)'}" stroke="#fff1f2" stroke-width="0.65"/>
              <circle cx="${x}" cy="${y}" r="0.9" fill="#fff"/>
            </g>`;
          }).join('') : ''}
        </svg>`;

      // Active lesion detail card
      let lesDetailHtml = '';
      if (activeLesion) {
        const lSys = sysById[activeLesion.sys] || curSys;
        const otherViews = activeLesion.views.filter(vid => vid !== curView.id && D.VIEWS[vid]);
        lesDetailHtml = `
          <div class="rd-les-detail">
            <div class="rd-les-detail-hd">
              ${renderLesionIcon(activeLesion, lSys, 54)}
              <div style="flex:1;min-width:0">
                <div style="font-size:14px;font-weight:800;color:#fff">${esc(activeLesion.name)}${activeLesion.add ? '<span class="rd-tag-add">เสริม</span>' : ''}</div>
                <div style="font-size:11px;color:#fda4af">${esc(curView.modRaw)} · ${esc(curView.plane)}</div>
              </div>
              <button type="button" class="rd-btn ${state.showLesionOverlay ? 'is-rose' : 'is-teal'}" id="rdSwapBtn2">
                ${ic('swap', 13)} ${state.showLesionOverlay ? 'กำลังแสดงรอยโรค' : 'ปกติ → ดูรอยโรค'}
              </button>
            </div>
            <div class="rd-les-kv">
              <div class="rd-les-kv-row" style="--kv-c:#fb7185"><div class="rd-les-kv-k">LOOK / SIGN ON THIS FILM</div><div>${esc(activeLesion.look)}</div></div>
              <div class="rd-les-kv-row" style="--kv-c:#38bdf8"><div class="rd-les-kv-k">WHY / MECHANISM</div><div>${esc(activeLesion.why)}</div></div>
              <div class="rd-les-kv-row" style="--kv-c:#fcd34d"><div class="rd-les-kv-k">DDX / EXAM PEARL</div><div>${esc(activeLesion.pearl)}</div></div>
              ${activeLesion.next && activeLesion.next !== '—' ? `<div class="rd-les-kv-row" style="--kv-c:#5eead4"><div class="rd-les-kv-k">BEST NEXT IMAGING</div><div>${esc(activeLesion.next)}</div></div>` : ''}
            </div>
            <div class="rd-les-actions">
              ${activeLesion.ref ? `<a class="rd-ref-link" href="${esc(activeLesion.ref)}">เปิดบทอ้างอิง ${esc(activeLesion.ref)} →</a>` : ''}
              ${otherViews.map(vid => `<button type="button" class="rd-chip" data-jump-view="${esc(vid)}" data-jump-les="${esc(activeLesion.id)}">ดูใน ${esc(D.VIEWS[vid].mod)} (${esc(D.VIEWS[vid].plane)})</button>`).join('')}
              ${state.blankQuiz ? `
                <button type="button" class="rd-btn is-teal" data-qrate="ok">จำแม่น</button>
                <button type="button" class="rd-btn is-amber" data-qrate="mid">พอจำได้</button>
                <button type="button" class="rd-btn is-rose" data-qrate="no">ลืม</button>
              ` : ''}
            </div>
          </div>`;
      }

      // All lesions in this system (for quick browsing if current view has few)
      const sysLesions = Object.values(D.LESIONS).filter(l => l.sys === curSys.id);

      // Paired Nuclear Medicine Twin Link (Raydie Anatomy -> Nukie Physiology)
      const nukieTwinMap = {
        neuro: curView.id.includes('.bg') ? { v: 'brain.datscan', lbl: 'DaTscan (Nukie)' } : { v: 'brain.fdg.spect', lbl: 'Brain PET/SPECT (Nukie)' },
        spine: { v: 'bone.spine.spect', lbl: 'Spine SPECT (Nukie)' },
        hn: { v: 'endo.thyroid.tc', lbl: 'Thyroid/PT Scan (Nukie)' },
        chest: curView.id.includes('.pa') ? { v: 'lung.vq', lbl: 'V/Q Scan (Nukie)' } : { v: 'lung.pet.ct', lbl: 'Chest PET/CT (Nukie)' },
        cvs: { v: 'cardiac.mpi.slices', lbl: 'Cardiac MPI/MUGA (Nukie)' },
        gi: curView.id.includes('ruq') || curView.id.includes('liver') ? { v: 'gi.hida', lbl: 'HIDA Scan (Nukie)' } : { v: 'gi.bleed.empty', lbl: 'GI/Meckel Scan (Nukie)' },
        uro: curView.id.includes('kidney') ? { v: 'renal.mag3', lbl: 'MAG3 / DMSA (Nukie)' } : { v: 'renal.dmsa', lbl: 'Renal DMSA (Nukie)' },
        limb: curView.id.includes('ft') ? { v: 'bone.3phase', lbl: '3-Phase Bone (Nukie)' } : (curView.id.includes('kn') || curView.id.includes('hip') ? { v: 'bone.wbc.marrow', lbl: 'WBC/Marrow PJI (Nukie)' } : { v: 'bone.wb.antpost', lbl: 'Bone Scan (Nukie)' })
      };
      const nkTwin = nukieTwinMap[curView.sys] || null;

      return `
        <div class="rd-pickers">
          <div class="rd-picker-row">
            <span class="rd-picker-lbl">Region</span>
            ${curSys.regions.map(r => `<button type="button" class="rd-chip ${r.id === reg.id ? 'active' : ''}" data-reg="${esc(r.id)}">${esc(r.label)} (${r.views.length})</button>`).join('')}
          </div>
          <div class="rd-picker-row">
            <span class="rd-picker-lbl">Modality</span>
            <button type="button" class="rd-chip ${state.mod === 'ALL' ? 'mod-active' : ''}" data-mod="ALL">All (${regViews.length})</button>
            ${availMods.map(m => `<button type="button" class="rd-chip ${state.mod === m ? 'mod-active' : ''}" data-mod="${esc(m)}">${esc(m)}</button>`).join('')}
          </div>
          <div class="rd-picker-row">
            <span class="rd-picker-lbl">View</span>
            ${filteredViews.map(v => `<button type="button" class="rd-chip ${v.id === curView.id ? 'active' : ''}" data-vid="${esc(v.id)}">${esc(v.plane)}${v.level ? ' · ' + esc(v.level.split('·')[0].trim()) : ''}</button>`).join('')}
          </div>
          ${filteredViews.length > 1 ? `
            <div class="rd-slider-row">
              <span class="rd-slider-lbl">Level / Slice (${viewIdx + 1}/${filteredViews.length})</span>
              <input type="range" min="0" max="${filteredViews.length - 1}" value="${Math.max(0, viewIdx)}" id="rdLevelSlider"/>
              <span class="rd-slider-lbl" style="color:#7dd3fc">${esc(curView.level || curView.plane)}</span>
            </div>` : ''}
        </div>

        ${state.blankQuiz ? `
          <div class="rd-quiz-bar" style="margin-bottom:10px">
            <span><strong>Blank Quiz Mode:</strong> แตะจุด ? บนฟิล์มเพื่อเฉลยโครงสร้าง หรือแตะหมุดแดงเพื่อทายรอยโรค</span>
            <span>คะแนนรอบนี้: <strong>${state.quizScore.ok}/${state.quizScore.total}</strong> <button type="button" class="rd-btn" id="rdQuizReset" style="margin-left:6px">รีเซ็ต</button></span>
          </div>` : ''}

        <div class="rd-viewer-grid">
          <div class="rd-film-box">
            <div class="rd-film-bar">
              <div style="display:flex;flex-wrap:wrap;gap:5px">
                <button type="button" class="rd-btn ${state.showS ? 'is-teal' : ''}" data-toggle="showS">${ic('dot', 13)} จุด Structure (${curView.S.length})</button>
                <button type="button" class="rd-btn ${state.showNames ? 'is-sky' : ''}" data-toggle="showNames">ชื่อ Structure: ${state.showNames ? 'เปิด' : 'ปิด'}</button>
                <button type="button" class="rd-btn ${state.showL ? 'is-rose' : ''}" data-toggle="showL">${ic('pin', 13)} Lesions (${viewLesions.length})</button>
                <button type="button" class="rd-btn ${state.blankQuiz ? 'is-amber' : ''}" data-toggle="blankQuiz">${ic('quiz', 13)} Blank Quiz</button>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:5px">
                <button type="button" class="rd-btn ${state.filmStyle === 'ten' ? 'is-violet' : ''}" id="rdStyleBtn">
                  ${state.filmStyle === 'ten' ? 'สไตล์ TEN ⇄ Film จริง' : 'Film จริง ⇄ สไตล์ TEN'}
                </button>
                <button type="button" class="rd-btn ${state.showLesionOverlay ? 'is-rose' : 'is-sky'}" id="rdSwapBtn">
                  ${ic('swap', 13)} ${state.showLesionOverlay ? 'มีรอยโรค (ON)' : 'ปกติ ⇄ มีรอยโรค'}
                </button>
                ${nkTwin ? `<a class="rd-btn is-violet" href="#/nukie?v=${encodeURIComponent(nkTwin.v)}" style="text-decoration:none" title="เทียบภาพสรีรวิทยาเวชศาสตร์นิวเคลียร์ใน Nukie">☢ ${esc(nkTwin.lbl)} →</a>` : ''}
              </div>
            </div>
            <div class="rd-film-canvas-wrap">
              ${window.RAYDIE_ART ? window.RAYDIE_ART.renderScoutInset(curView) : ''}
              <div class="rd-corner-badge">${esc(curView.modRaw)} · ${esc(curView.plane)}${curView.level ? ' · ' + esc(curView.level) : ''}</div>
              <button type="button" class="rd-info-btn" id="rdModInfoBtn">${ic('info', 13)} ${esc(curView.mod)} &amp; Checklist</button>
              ${filmSvg}
            </div>
            <div class="rd-film-caption">
              <span>${curView.note ? esc(curView.note) : esc(curView.svgHint || 'Radiologic convention: Pt Right = Viewer Left')}</span>
              <span style="color:#64748b">ID: ${esc(curView.id)}</span>
            </div>
          </div>

          <div class="rd-side-box">
            ${lesDetailHtml}



            <div class="rd-panel-card">
              <div class="rd-panel-hd">
                <span style="color:#fda4af">รอยโรคในมุมมองนี้ (${viewLesions.length}) · ทั้งระบบ ${curSys.label} (${sysLesions.length})</span>
              </div>
              <div class="rd-les-grid">
                ${(viewLesions.length ? viewLesions : sysLesions).map(l => {
                  const onThisView = curView.L.includes(l.id);
                  return `<button type="button" class="rd-les-tile ${state.selL === l.id ? 'is-sel' : ''}" data-l-id="${esc(l.id)}">
                    ${renderLesionIcon(l, curSys, 42)}
                    <div style="min-width:0">
                      <div class="rd-les-tile-name">${esc(l.name)}${l.add ? '<span class="rd-tag-add">เสริม</span>' : ''}</div>
                      <div class="rd-les-tile-sub">${onThisView ? 'บนมุมมองนี้' : 'กดข้ามไปมุมมองของรอยโรค'}</div>
                    </div>
                  </button>`;
                }).join('')}
              </div>
            </div>
          </div>
        </div>`;
    }

    function computeGray(hu, w, l) {
      const v = Math.max(0, Math.min(1, (hu - (l - w / 2)) / Math.max(1, w)));
      const g = Math.round(v * 255);
      return `rgb(${g},${g},${g})`;
    }

    function renderBasicsHtml() {
      const B = D.BASICS;
      const mascots = [
        { id: 'XR', name: 'X-Ray-mon', sub: '5 Density Ladder', ion: true },
        { id: 'FLUORO', name: 'Fluoro-mon', sub: 'Real-time + Barium', ion: true },
        { id: 'US', name: 'Sono-mon', sub: 'Echo · No Radiation', ion: false },
        { id: 'CT', name: 'CT-mon', sub: 'Gantry + HU Scale', ion: true },
        { id: 'MRI', name: 'MRI-mon', sub: 'Magnet + H+ Proton', ion: false },
        { id: 'MAMMO', name: 'Mammo-mon', sub: 'Low kVp Compression', ion: true }
      ];

      // CT Window live slice preview
      const w = state.ctW, l = state.ctL;
      const winLeft = Math.max(0, Math.min(100, ((l - w / 2 + 1000) / 2000) * 100));
      const winWidth = Math.max(2, Math.min(100 - winLeft, (w / 2000) * 100));

      // MRI Sequence Matcher Game
      const qSeq = B.mriSeq[state.mriIdx % B.mriSeq.length];
      const opts = ['T1', 'T2', 'FLAIR', 'DWI', 'ADC', 'GRE/SWI', 'STIR / fat-sat', 'MRCP (heavy T2)'];
      const filteredChoose = state.chooseQ
        ? B.chooseTest.filter(r => (r.q + ' ' + r.a).toLowerCase().includes(state.chooseQ.toLowerCase()))
        : B.chooseTest;

      return `
        <div class="rd-basics-grid">
          <!-- 1. Bauhaus Modality Mascots -->
          <div class="rd-panel-card">
            <div class="rd-panel-hd"><span>1. Modality Mascots (แตะเพื่อเปิดการ์ดสรุปแต่ละ Modality)</span></div>
            <div class="rd-mascot-grid">
              ${mascots.map(m => `<button type="button" class="rd-mascot-card" data-open-mod="${m.id}">
                ${renderMascot(m.id, 78)}
                <div class="rd-mascot-name">${m.name}</div>
                <div class="rd-mascot-sub">${m.sub}</div>
                <span class="rd-ion-pill ${m.ion ? 'rd-ion-yes' : 'rd-ion-no'}">${m.ion ? 'Ionizing' : 'No Radiation'}</span>
              </button>`).join('')}
            </div>
          </div>

          <!-- 2. 5-Step Density Ladder -->
          <div class="rd-panel-card">
            <div class="rd-panel-hd"><span>2. X-Ray 5-Step Density Ladder (ดำ → ขาว)</span></div>
            <div class="rd-density-row">
              ${B.densities.map((d, i) => `<div class="rd-density-step">
                <div class="rd-density-swatch" style="background:${d.hex}"></div>
                <div style="font-size:12px;font-weight:800;color:#f8fafc">${i + 1}. ${esc(d.name)}</div>
                <div style="font-size:11px;color:#5eead4">${esc(d.th)}</div>
                <div style="font-size:10.5px;color:#94a3b8;margin-top:3px">${esc(d.ex)}</div>
              </div>`).join('')}
            </div>
          </div>

          <!-- 3. Interactive CT Window / Level Simulator -->
          <div class="rd-panel-card">
            <div class="rd-panel-hd"><span>3. CT Hounsfield Unit (HU) &amp; Window Simulator</span><span style="color:#7dd3fc">W: ${w} / L: ${l}</span></div>
            <div class="rd-ct-lab">
              <svg viewBox="0 0 120 120" width="220" height="220" style="margin:0 auto;display:block;border-radius:14px;background:#020408;border:1px solid rgba(148,163,184,0.25)">
                <rect x="0" y="0" width="120" height="120" fill="${computeGray(-1000, w, l)}"/>
                <!-- Skull / Bone (+700) -->
                <ellipse cx="60" cy="60" rx="46" ry="50" fill="${computeGray(700, w, l)}"/>
                <!-- Brain GM (+38) -->
                <ellipse cx="60" cy="60" rx="40" ry="44" fill="${computeGray(38, w, l)}"/>
                <!-- Brain WM (+25) -->
                <ellipse cx="60" cy="60" rx="31" ry="34" fill="${computeGray(25, w, l)}"/>
                <!-- Acute Hematoma (+65) -->
                <path d="M24 44 Q38 58 24 72 Q19 58 24 44 Z" fill="${computeGray(65, w, l)}"/>
                <!-- Ventricles CSF (+15) -->
                <ellipse cx="52" cy="56" rx="6" ry="12" fill="${computeGray(15, w, l)}"/>
                <ellipse cx="68" cy="56" rx="6" ry="12" fill="${computeGray(15, w, l)}"/>
                <!-- Air sinus (-1000) & Fat (-100) -->
                <ellipse cx="60" cy="18" rx="9" ry="4" fill="${computeGray(-1000, w, l)}"/>
                <circle cx="92" cy="86" r="6" fill="${computeGray(-100, w, l)}"/>
                <text x="60" y="109" text-anchor="middle" fill="#5eead4" font-size="5.6" font-weight="700">Bone +700 · Blood +65 · GM +38</text>
                <text x="60" y="116" text-anchor="middle" fill="#7dd3fc" font-size="5.6" font-weight="700">WM +25 · CSF +15 · Fat -100 · Air -1000</text>
              </svg>
              <div>
                <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px">
                  ${B.ctPresets.map(p => `<button type="button" class="rd-chip ${w === p.w && l === p.l ? 'mod-active' : ''}" data-ct-preset="${p.w},${p.l}" title="${esc(p.tip)}">${esc(p.label)} (${p.w}/${p.l})</button>`).join('')}
                </div>
                <div class="rd-hu-bar">
                  <div class="rd-hu-win" style="left:${winLeft}%;width:${winWidth}%"></div>
                </div>
                <div style="display:grid;gap:8px">
                  <label style="display:flex;align-items:center;gap:8px;font-size:12px">
                    <span style="min-width:92px">Width (W): <strong>${w}</strong></span>
                    <input type="range" min="20" max="2500" step="10" value="${w}" id="rdCtW" style="flex:1;accent-color:#5eead4"/>
                  </label>
                  <label style="display:flex;align-items:center;gap:8px;font-size:12px">
                    <span style="min-width:92px">Level (L): <strong>${l}</strong></span>
                    <input type="range" min="-800" max="800" step="10" value="${l}" id="rdCtL" style="flex:1;accent-color:#38bdf8"/>
                  </label>
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;font-size:10.5px;color:#94a3b8">
                  ${B.huTicks.map(t => `<span style="background:rgba(15,23,42,0.8);padding:2px 7px;border-radius:999px;border:1px solid rgba(148,163,184,0.2)">${esc(t.label)}: <strong style="color:#e2e8f0">${t.hu}</strong></span>`).join('')}
                </div>
              </div>
            </div>
          </div>

          <!-- 4. MRI Sequence Matcher Game + Table -->
          <div class="rd-panel-card">
            <div class="rd-panel-hd">
              <span>4. MRI Sequence Matcher Game ("ทาย Sequence")</span>
              <button type="button" class="rd-btn is-teal" id="rdMriNext">ข้อถัดไป →</button>
            </div>
            <div style="background:rgba(15,23,42,0.8);border:1px solid rgba(94,234,212,0.25);border-radius:12px;padding:10px 12px;margin-bottom:12px">
              <div style="font-size:12px;color:#94a3b8;margin-bottom:6px">ลักษณะสัญญาณนี้คือ Sequence ใด?</div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;font-size:12.5px;margin-bottom:10px">
                <span class="rd-badge">CSF: ${esc(qSeq.csf)}</span>
                <span class="rd-badge">Fat: ${esc(qSeq.fat)}</span>
                <span class="rd-badge">Water/Edema: ${esc(qSeq.water)}</span>
                <span class="rd-badge">Use: ${esc(qSeq.use)}</span>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:6px">
                ${opts.map(o => {
                  const picked = state.mriGuess === o;
                  const right = o === qSeq.seq;
                  const cls = state.mriGuess ? (right ? 'is-teal' : (picked ? 'is-rose' : '')) : '';
                  return `<button type="button" class="rd-btn ${cls}" data-mri-guess="${esc(o)}">${esc(o)}</button>`;
                }).join('')}
              </div>
              ${state.mriGuess ? `<div style="margin-top:8px;font-size:12px;color:${state.mriGuess === qSeq.seq ? '#6ee7b7' : '#fda4af'}">${state.mriGuess === qSeq.seq ? 'ถูกต้อง!' : 'เฉลย: ' + esc(qSeq.seq)} — ${esc(qSeq.other)} · ${esc(qSeq.use)}</div>` : ''}
            </div>
            <div class="rd-table-wrap">
              <table class="rd-table">
                <thead><tr><th>Sequence</th><th>CSF</th><th>Fat</th><th>Water/Edema</th><th>Blood / Special</th><th>Best Use</th></tr></thead>
                <tbody>
                  ${B.mriSeq.map(r => `<tr><td><strong>${esc(r.seq)}</strong></td><td>${esc(r.csf)}</td><td>${esc(r.fat)}</td><td>${esc(r.water)}</td><td>${esc(r.other)}</td><td>${esc(r.use)}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <!-- 5. Radiation Dose Ladder -->
          <div class="rd-panel-card">
            <div class="rd-panel-hd"><span>5. Radiation Dose Ladder (mSv โดยประมาณ)</span></div>
            <div>
              ${B.doses.map(d => {
                const pct = d.num <= 0 ? 0 : Math.max(4, Math.min(100, (Math.log10(d.num * 100 + 1) / Math.log10(2501)) * 100));
                return `<div class="rd-dose-row">
                  <span style="color:#cbd5e1;font-weight:600">${esc(d.name)}</span>
                  <div class="rd-dose-track"><div class="rd-dose-fill" style="width:${pct}%"></div></div>
                  <span style="text-align:right;color:${d.num === 0 ? '#6ee7b7' : '#fde68a'};font-weight:700">${esc(d.val)} mSv</span>
                </div>`;
              }).join('')}
            </div>
          </div>

          <!-- 6. Contraindications & Which Test? -->
          <div class="rd-panel-card">
            <div class="rd-panel-hd"><span>6. Contrast &amp; Contraindications</span></div>
            <div class="rd-les-kv">
              ${B.contra.map(c => `<div class="rd-les-kv-row" style="--kv-c:#fb7185"><div class="rd-les-kv-k">${esc(c.topic)}</div><div>${esc(c.detail)}</div></div>`).join('')}
            </div>
          </div>

          <div class="rd-panel-card">
            <div class="rd-panel-hd">
              <span>7. Which Test? ("เจอเคสนี้ส่งอะไร")</span>
              <input type="text" class="rd-search-input" id="rdChooseSearch" value="${esc(state.chooseQ)}" placeholder="กรองอาการ/โรค…" style="width:180px;padding-left:12px"/>
            </div>
            <div class="rd-table-wrap">
              <table class="rd-table">
                <thead><tr><th>Clinical Question</th><th>Recommended Imaging</th></tr></thead>
                <tbody>
                  ${filteredChoose.map(r => `<tr><td><strong>${esc(r.q)}</strong></td><td style="color:#ccfbf1">${esc(r.a)}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>`;
    }

    function bindEvents() {
      // Top nav tabs
      container.querySelectorAll('[data-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.tab = btn.dataset.tab;
          saveState();
          render();
        });
      });

      // System chips & Body map tap zones
      container.querySelectorAll('[data-go-sys]').forEach(el => {
        el.addEventListener('click', () => {
          selectSystem(el.dataset.goSys);
          render();
        });
      });

      // Home mode switch (8-System TEN Gallery vs Ida Body Map)
      container.querySelectorAll('[data-home-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.homeMode = btn.dataset.homeMode;
          render();
        });
      });

      // Film style toggle (TEN Luminous vs Classic Grayscale)
      const styleBtn = container.querySelector('#rdStyleBtn');
      if (styleBtn) {
        styleBtn.addEventListener('click', () => {
          state.filmStyle = state.filmStyle === 'ten' ? 'gray' : 'ten';
          render();
        });
      }

      // Body map Front/Back & 4 Layers
      container.querySelectorAll('[data-body-view]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.bodyView = btn.dataset.bodyView;
          saveState();
          render();
        });
      });
      container.querySelectorAll('[data-blayer]').forEach(btn => {
        btn.addEventListener('click', () => {
          const k = btn.dataset.blayer;
          state.bodyLayers[k] = !state.bodyLayers[k];
          render();
        });
      });

      // Global Search
      const sInp = container.querySelector('#rdSearchInput');
      const sDrop = container.querySelector('#rdSearchDrop');
      if (sInp && sDrop) {
        sInp.addEventListener('input', () => {
          const q = sInp.value.trim().toLowerCase();
          if (!q) { sDrop.hidden = true; return; }
          const hits = [];
          Object.values(D.LESIONS).forEach(l => {
            if ((l.name + ' ' + l.look + ' ' + l.iconWord).toLowerCase().includes(q)) {
              hits.push({ type: 'les', id: l.id, label: l.name, sub: l.sys.toUpperCase() });
            }
          });
          Object.values(D.VIEWS).forEach(v => {
            if ((v.plane + ' ' + v.level + ' ' + v.mod + ' ' + v.id).toLowerCase().includes(q)) {
              hits.push({ type: 'view', id: v.id, label: v.plane + (v.level ? ' · ' + v.level : ''), sub: v.mod });
            }
          });
          if (!hits.length) {
            sDrop.innerHTML = '<div style="padding:8px;font-size:11.5px;color:#94a3b8">ไม่พบรายการที่ตรงกัน</div>';
          } else {
            sDrop.innerHTML = hits.slice(0, 14).map(h => `
              <button type="button" class="rd-search-item" data-hit-id="${esc(h.id)}">
                <span class="rd-search-tag ${h.type === 'les' ? 'les' : ''}">${h.type === 'les' ? 'LESION' : esc(h.sub)}</span>
                <span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(h.label)}</span>
              </button>`).join('');
            sDrop.querySelectorAll('[data-hit-id]').forEach(b => {
              b.addEventListener('click', () => {
                applyFocus(b.dataset.hitId);
                saveState();
                render();
              });
            });
          }
          sDrop.hidden = false;
        });
        sInp.addEventListener('blur', () => setTimeout(() => { sDrop.hidden = true; }, 180));
      }

      // Viewer pickers
      container.querySelectorAll('[data-reg]').forEach(b => {
        b.addEventListener('click', () => {
          state.region = b.dataset.reg;
          state.mod = 'ALL';
          const reg = sysById[state.sys].regions.find(r => r.id === state.region);
          state.viewId = (reg && reg.views[0]) || state.viewId;
          state.selS = null;
          state.selL = null;
          state.showLesionOverlay = false;
          state.revealed = {};
          saveState();
          render();
        });
      });
      container.querySelectorAll('[data-mod]').forEach(b => {
        b.addEventListener('click', () => {
          state.mod = b.dataset.mod;
          state.selS = null;
          state.selL = null;
          state.showLesionOverlay = false;
          saveState();
          render();
        });
      });
      container.querySelectorAll('[data-vid]').forEach(b => {
        b.addEventListener('click', () => {
          state.viewId = b.dataset.vid;
          state.selS = null;
          state.selL = null;
          state.showLesionOverlay = false;
          state.revealed = {};
          saveState();
          render();
        });
      });
      const slider = container.querySelector('#rdLevelSlider');
      if (slider) {
        slider.addEventListener('input', () => {
          const curSys = sysById[state.sys];
          const reg = curSys.regions.find(r => r.id === state.region) || curSys.regions[0];
          const regViews = reg.views.map(id => D.VIEWS[id]).filter(Boolean);
          const fViews = state.mod === 'ALL' ? regViews : regViews.filter(v => v.mod === state.mod);
          const nv = fViews[Number(slider.value)];
          if (nv && nv.id !== state.viewId) {
            state.viewId = nv.id;
            state.selS = null;
            state.selL = null;
            state.showLesionOverlay = false;
            saveState();
            render();
          }
        });
      }

      // Layer toggles & Swap Normal <-> Lesion
      container.querySelectorAll('[data-toggle]').forEach(b => {
        b.addEventListener('click', () => {
          const k = b.dataset.toggle;
          state[k] = !state[k];
          if (k === 'blankQuiz') state.revealed = {};
          render();
        });
      });
      const doSwap = () => {
        const curView = D.VIEWS[state.viewId];
        if (!state.selL && curView && curView.L.length) state.selL = curView.L[0];
        state.showLesionOverlay = !state.showLesionOverlay;
        render();
      };
      const swap1 = container.querySelector('#rdSwapBtn');
      const swap2 = container.querySelector('#rdSwapBtn2');
      if (swap1) swap1.addEventListener('click', doSwap);
      if (swap2) swap2.addEventListener('click', doSwap);

      // ⓘ Modality & Checklist button
      const infoBtn = container.querySelector('#rdModInfoBtn');
      if (infoBtn) {
        infoBtn.addEventListener('click', () => {
          const curView = D.VIEWS[state.viewId];
          renderModalityModal(curView.mod, sysById[curView.sys]);
        });
      }

      // Structure dots hover & click
      const curView = D.VIEWS[state.viewId];
      container.querySelectorAll('[data-s-num]').forEach(el => {
        const nStr = el.dataset.sNum;
        const item = curView && curView.S.find(x => String(x.n) === nStr);
        if (!item) return;
        el.addEventListener('mouseenter', () => {
          if (state.blankQuiz && !state.revealed['s_' + item.n]) return;
          const richTip = (window.RAYDIE_ART && window.RAYDIE_ART.getStructTip) ? window.RAYDIE_ART.getStructTip(item) : (item.tip || '');
          showHover(`<div style="font-size:10.5px;color:#5eead4;font-weight:700">STRUCTURE #${esc(item.n)} · ${esc(curView.plane)}</div>
            <div style="font-size:13.5px;font-weight:800;color:#fff;margin:2px 0 4px">${esc(item.name)}</div>
            <div style="font-size:11.5px;color:#cbd5e1;line-height:1.5">${esc(richTip || 'โครงสร้างทางกายวิภาคสำคัญในมุมมองนี้')}</div>`, false);
        });
        el.addEventListener('mouseleave', hideHover);
        el.addEventListener('click', () => {
          state.selS = item.n;
          if (state.blankQuiz) state.revealed['s_' + item.n] = true;
          render();
        });
      });

      // Lesion pins & tiles hover & click
      container.querySelectorAll('[data-l-id]').forEach(el => {
        const l = D.LESIONS[el.dataset.lId];
        if (!l) return;
        const lSys = sysById[l.sys];
        el.addEventListener('mouseenter', () => {
          if (state.blankQuiz && state.selL !== l.id) return;
          showHover(`<div style="display:flex;align-items:center;gap:9px;margin-bottom:6px">
            ${renderLesionIcon(l, lSys, 44)}
            <div><div style="font-size:13px;font-weight:800;color:#fff">${esc(l.name)}</div>
            <div style="font-size:10.5px;color:#fda4af">${esc(l.iconWord || l.sys.toUpperCase())}</div></div>
          </div>
          <div style="font-size:11.5px;color:#e2e8f0;line-height:1.45"><strong>Look:</strong> ${esc(l.look)}</div>
          <div style="font-size:11px;color:#fde68a;margin-top:4px"><strong>Pearl:</strong> ${esc(l.pearl)}</div>`, true);
        });
        el.addEventListener('mouseleave', hideHover);
        el.addEventListener('click', () => {
          if (!curView || !curView.L.includes(l.id)) {
            applyFocus(l.id);
          } else {
            state.selL = l.id;
            state.showLesionOverlay = true;
          }
          saveState();
          render();
        });
      });

      // Jump to other modality for same lesion
      container.querySelectorAll('[data-jump-view]').forEach(b => {
        b.addEventListener('click', () => {
          const vid = b.dataset.jumpView;
          const v = D.VIEWS[vid];
          if (v) {
            state.sys = v.sys;
            state.region = v.region;
            state.mod = 'ALL';
            state.viewId = vid;
            state.selL = b.dataset.jumpLes || state.selL;
            state.showLesionOverlay = true;
            saveState();
            render();
          }
        });
      });

      // Quiz rating buttons
      container.querySelectorAll('[data-qrate]').forEach(b => {
        b.addEventListener('click', () => {
          state.quizScore.total += 1;
          if (b.dataset.qrate === 'ok') state.quizScore.ok += 1;
          render();
        });
      });
      const qReset = container.querySelector('#rdQuizReset');
      if (qReset) qReset.addEventListener('click', () => { state.quizScore = { ok: 0, total: 0 }; state.revealed = {}; render(); });

      // Basics tab bindings
      container.querySelectorAll('[data-open-mod]').forEach(b => {
        b.addEventListener('click', () => renderModalityModal(b.dataset.openMod, null));
      });
      container.querySelectorAll('[data-ct-preset]').forEach(b => {
        b.addEventListener('click', () => {
          const [pw, pl] = b.dataset.ctPreset.split(',').map(Number);
          state.ctW = pw;
          state.ctL = pl;
          render();
        });
      });
      const ctW = container.querySelector('#rdCtW');
      const ctL = container.querySelector('#rdCtL');
      if (ctW) ctW.addEventListener('input', () => { state.ctW = Number(ctW.value); render(); });
      if (ctL) ctL.addEventListener('input', () => { state.ctL = Number(ctL.value); render(); });

      container.querySelectorAll('[data-mri-guess]').forEach(b => {
        b.addEventListener('click', () => { state.mriGuess = b.dataset.mriGuess; render(); });
      });
      const mriNext = container.querySelector('#rdMriNext');
      if (mriNext) mriNext.addEventListener('click', () => { state.mriIdx = (state.mriIdx + 1) % D.BASICS.mriSeq.length; state.mriGuess = null; render(); });

      const cSearch = container.querySelector('#rdChooseSearch');
      if (cSearch) {
        cSearch.addEventListener('input', () => {
          state.chooseQ = cSearch.value;
          const pos = cSearch.selectionStart;
          render();
          const el2 = container.querySelector('#rdChooseSearch');
          if (el2) { el2.focus(); el2.setSelectionRange(pos, pos); }
        });
      }
    }

    render();
  }

  window.RAYDIE_VIEW = { renderRaydiePage };
})();
