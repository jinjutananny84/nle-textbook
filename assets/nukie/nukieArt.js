/* Nukie Art — 100% Original Soft Kawaii-Ida Nuclear Medicine SVG Renderer
 * Supports 3 Color Modes: 'ten' (Soft Kawaii-Ida), 'gamma' (Invert Grayscale Film), 'heat' (SPECT/PET Fire-Rainbow)
 * Includes: Emblem, 9 System Heroes, Scout Insets, 28 Nuclear Views, Paired Anatomy Views, Lesion Overlays & STRUCT_NOTES
 */
(function () {
  'use strict';

  /* Pure Ida 2-dot dark eyes: NO mouth, NO highlight, NO blush — placed on ONE main structure per image */
  function idaEyes(cx, cy, spread, r, col) {
    const sp = spread || 2.1;
    const rad = r || 1.1;
    const fill = col || '#0f172a';
    const isLight = /^#(?:f|e|d|c)/i.test(fill);
    const halo = isLight ? 'rgba(2,6,23,0.45)' : 'rgba(248,250,252,0.42)';
    return `<g pointer-events="none">
      <circle cx="${(cx - sp).toFixed(2)}" cy="${cy.toFixed(2)}" r="${(rad + 0.35).toFixed(2)}" fill="${halo}"/>
      <circle cx="${(cx + sp).toFixed(2)}" cy="${cy.toFixed(2)}" r="${(rad + 0.35).toFixed(2)}" fill="${halo}"/>
      <circle cx="${(cx - sp).toFixed(2)}" cy="${cy.toFixed(2)}" r="${rad}" fill="${fill}"/>
      <circle cx="${(cx + sp).toFixed(2)}" cy="${cy.toFixed(2)}" r="${rad}" fill="${fill}"/>
    </g>`;
  }

  /* Helper: Which Nuclear Medicine studies are clinically displayed on a BLACK PACS background (SPECT/PET/Gated/Dynamic)? */
  function isDarkRealFilm(view) {
    if (!view || !view.id) return false;
    return /^(cardiac\.mpi|cardiac\.muga|cardiac\.pet|lung\.pet\.ct|brain\.fdg\.spect|renal\.mag3|renal\.irc|hn\.pet)/.test(view.id);
  }

  /* Color Palette Helper for all 3 Scan Display Modes (Modality-true in 'gamma' Real Film mode!) */
  function scanPal(mode, view) {
    if (mode === 'gamma') {
      const vid = (view && view.id) || '';
      if (vid.startsWith('cardiac.mpi')) {
        return {
          mode: 'gamma', realStyle: 'pacs-thermal', isTen: false, isDarkFilm: true,
          bg: '#04050a', body: '#12102b', bodyStroke: '#312e81',
          organDim: '#1e1b4b', organMed: '#6366f1', organHi: '#ec4899',
          hot: 'url(#nkRealMpi)', hotCore: '#fef08a',
          cold: '#05060d', coldStroke: '#3b82f6',
          accent: '#f97316', accent2: '#a855f7', stroke: '#4338ca',
          eyeCol: '#0f172a', text: '#e2e8f0'
        };
      }
      if (vid.startsWith('cardiac.muga') || vid.startsWith('cardiac.pet')) {
        return {
          mode: 'gamma', realStyle: 'pacs-muga', isTen: false, isDarkFilm: true,
          bg: '#05060c', body: '#13162b', bodyStroke: '#334155',
          organDim: '#1e293b', organMed: '#4f46e5', organHi: '#f97316',
          hot: 'url(#nkRealWarm)', hotCore: '#fef08a',
          cold: '#070912', coldStroke: '#475569',
          accent: '#fb923c', accent2: '#38bdf8', stroke: '#64748b',
          eyeCol: '#0f172a', text: '#e2e8f0'
        };
      }
      if (vid.startsWith('lung.pet.ct') || vid.startsWith('brain.fdg.spect') || vid.startsWith('hn.pet')) {
        return {
          mode: 'gamma', realStyle: 'pacs-petct', isTen: false, isDarkFilm: true,
          bg: '#05070c', body: 'url(#nkRealCtBody)', bodyStroke: '#64748b',
          organDim: '#1f2937', organMed: '#6b7280', organHi: '#e2e8f0',
          hot: 'url(#nkRealWarm)', hotCore: '#fef08a',
          cold: '#06080f', coldStroke: '#475569',
          accent: '#38bdf8', accent2: '#f59e0b', stroke: '#94a3b8',
          eyeCol: '#0f172a', text: '#f1f5f9'
        };
      }
      if (vid.startsWith('renal.mag3') || vid.startsWith('renal.irc')) {
        return {
          mode: 'gamma', realStyle: 'pacs-dyn', isTen: false, isDarkFilm: true,
          bg: '#05070b', body: '#111622', bodyStroke: '#334155',
          organDim: '#334155', organMed: '#94a3b8', organHi: '#e2e8f0',
          hot: 'url(#nkRealWhiteHot)', hotCore: '#ffffff',
          cold: '#070a10', coldStroke: '#475569',
          accent: '#38bdf8', accent2: '#f472b6', stroke: '#94a3b8',
          eyeCol: '#0f172a', text: '#e2e8f0'
        };
      }
      return {
        mode: 'gamma', realStyle: 'scinti-inv', isTen: false, isDarkFilm: false,
        bg: 'url(#nkRealScintiBg)', body: 'url(#nkRealScintiBody)', bodyStroke: '#cbd5e1',
        organDim: '#cbd5e1', organMed: 'url(#nkRealScintiMed)', organHi: '#475569',
        hot: 'url(#nkRealScintiHot)', hotCore: '#0b1120',
        cold: '#f8fafc', coldStroke: '#94a3b8',
        accent: '#334155', accent2: '#64748b', stroke: '#64748b',
        eyeCol: '#f8fafc', text: '#0f172a'
      };
    }
    if (mode === 'heat') {
      return {
        mode: 'heat', isTen: false, isDarkFilm: true,
        bg: '#020206', body: '#111033', bodyStroke: '#312e81',
        organDim: '#1e1b4b', organMed: '#6d28d9', organHi: '#dc2626',
        hot: 'url(#nkFireGrad)', hotCore: '#fef08a',
        cold: '#09091a', coldStroke: '#4c1d95',
        accent: '#f59e0b', accent2: '#ec4899', stroke: '#7c3aed',
        eyeCol: '#0f172a', text: '#fef3c7'
      };
    }
    /* Default: Style A — Soft Kawaii-Ida (TEN Luminous Pastel) */
    return {
      mode: 'ten', isTen: true, isDarkFilm: true,
      bg: 'transparent', body: '#162447', bodyStroke: '#7dd3fc',
      organDim: '#1e3a5f', organMed: '#5eead4', organHi: '#c4b5fd',
      hot: '#fde047', hotCore: '#ffffff',
      cold: '#0b1328', coldStroke: '#64748b',
      accent: '#f472b6', accent2: '#38bdf8', stroke: '#e2e8f0',
      eyeCol: '#0f172a', text: '#f8fafc'
    };
  }

  /* Shared Monument Valley <defs> for Hero & Stage */
  function tenDefs(pfx) {
    return `<defs>
      <filter id="${pfx}Glow" x="-35%" y="-35%" width="170%" height="170%">
        <feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="${pfx}Aura" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="14" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <linearGradient id="${pfx}HatL" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ddd6fe"/><stop offset="100%" stop-color="#a78bfa"/></linearGradient>
      <linearGradient id="${pfx}HatR" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#a78bfa"/><stop offset="100%" stop-color="#6d28d9"/></linearGradient>
      <linearGradient id="${pfx}Mint" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0%" stop-color="#ecfdf5"/><stop offset="55%" stop-color="#6ee7b7"/><stop offset="100%" stop-color="#10b981"/></linearGradient>
      <linearGradient id="${pfx}Sky" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0%" stop-color="#f0f9ff"/><stop offset="55%" stop-color="#7dd3fc"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient>
      <linearGradient id="${pfx}Rose" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0%" stop-color="#fff1f2"/><stop offset="55%" stop-color="#fda4af"/><stop offset="100%" stop-color="#fb7185"/></linearGradient>
      <linearGradient id="${pfx}Violet" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0%" stop-color="#f5f3ff"/><stop offset="55%" stop-color="#c4b5fd"/><stop offset="100%" stop-color="#8b5cf6"/></linearGradient>
      <linearGradient id="${pfx}Amber" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0%" stop-color="#fffbeb"/><stop offset="55%" stop-color="#fde68a"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient>
      <linearGradient id="${pfx}Diamond" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1e1b4b" stop-opacity="0.65"/><stop offset="100%" stop-color="#0b1026" stop-opacity="0.8"/></linearGradient>
    </defs>`;
  }

  function tenBackdrop(pfx, accentColor) {
    return `
      <g aria-hidden="true">
        <path class="nk-star" d="M44,58 l2,5 5,2 -5,2 -2,5 -2,-5 -5,-2 5,-2 Z" fill="#fde047"/>
        <path class="nk-star" d="M352,74 l1.8,4.6 4.6,1.8 -4.6,1.8 -1.8,4.6 -1.8,-4.6 -4.6,-1.8 4.6,-1.8 Z" fill="#6ee7b7" style="animation-delay:1.1s"/>
        <path class="nk-star" d="M38,282 l1.6,3.8 3.8,1.6 -3.8,1.6 -1.6,3.8 -1.6,-3.8 -3.8,-1.6 3.8,-1.6 Z" fill="#f472b6" style="animation-delay:1.8s"/>
        <path class="nk-star" d="M360,304 l1.6,3.8 3.8,1.6 -3.8,1.6 -1.6,3.8 -1.6,-3.8 -3.8,-1.6 3.8,-1.6 Z" fill="#c4b5fd" style="animation-delay:0.6s"/>
      </g>
      <ellipse cx="200" cy="220" rx="108" ry="150" fill="${accentColor || '#a78bfa'}" opacity="0.14" filter="url(#${pfx}Aura)"/>
      <polygon points="200,74 88,224 200,392 312,224" fill="url(#${pfx}Diamond)" stroke="${accentColor || '#a78bfa'}" stroke-width="1.3" stroke-opacity="0.42"/>
      <g transform="translate(0,4)">
        <ellipse cx="200" cy="434" rx="82" ry="9" fill="#020617" opacity="0.55"/>
        <polygon points="200,398 266,420 200,442 134,420" fill="${accentColor || '#a78bfa'}" opacity="0.9"/>
        <polygon points="200,404 252,420 200,436 148,420" fill="#171e46"/>
        <polygon points="134,420 200,442 200,448 134,426" fill="#8b5cf6" opacity="0.82"/>
        <polygon points="266,420 200,442 200,448 266,426" fill="#4c1d95" opacity="0.82"/>
      </g>
      <g filter="url(#${pfx}Glow)">
        <polygon points="200,14 172,64 200,64" fill="url(#${pfx}HatL)"/>
        <polygon points="200,14 228,64 200,64" fill="url(#${pfx}HatR)"/>
        <ellipse cx="200" cy="64" rx="28" ry="3.8" fill="#ddd6fe" opacity="0.5"/>
      </g>`;
  }

  /* Nukie Emblem (Violet/Emerald Glowing Ida Isotope Twin of Raydie!) */
  function renderNukieEmblem(size) {
    const s = size || 38;
    return `<svg viewBox="0 0 36 36" width="${s}" height="${s}" aria-hidden="true">
      <rect x="2" y="2" width="32" height="32" rx="8.5" fill="#121436" stroke="#a78bfa" stroke-width="2.4"/>
      <ellipse cx="18" cy="19" rx="11" ry="4.2" transform="rotate(-28 18 19)" fill="none" stroke="#34d399" stroke-width="1.1" opacity="0.72"/>
      <ellipse cx="18" cy="19" rx="11" ry="4.2" transform="rotate(28 18 19)" fill="none" stroke="#fde047" stroke-width="1.1" opacity="0.72"/>
      <polygon points="18,4 23,11 13,11" fill="#c4b5fd"/>
      <circle cx="18" cy="19" r="6.8" fill="#f8fafc"/>
      <circle cx="15.5" cy="18.8" r="1.35" fill="#0f172a"/>
      <circle cx="20.5" cy="18.8" r="1.35" fill="#0f172a"/>
      <path d="M13.5,27.5 Q18,25.5 22.5,27.5 L23.5,31 L12.5,31 Z" fill="#a78bfa"/>
    </svg>`;
  }

  /* 8 Hero System Illustrations (4x2 Gallery on Home) */
  function renderSystemHero(sysId) {
    const id = 'nh_' + sysId + '_';
    const colors = {
      bone: '#38bdf8', endo: '#f472b6', cardiac: '#fb7185', lung: '#5eead4',
      renal: '#34d399', brain: '#a78bfa', gi: '#fb923c', onco: '#fbbf24', hn: '#22d3ee'
    };
    const accent = colors[sysId] || '#a78bfa';
    let art = '';

    if (sysId === 'bone') {
      art = `<g filter="url(#${id}Glow)">
        <rect x="172" y="100" width="56" height="250" rx="28" fill="url(#${id}Sky)" stroke="#fff" stroke-width="2"/>
        <circle cx="176" cy="112" r="24" fill="url(#${id}Sky)" stroke="#fff" stroke-width="2"/>
        <circle cx="224" cy="112" r="24" fill="url(#${id}Sky)" stroke="#fff" stroke-width="2"/>
        <circle cx="176" cy="340" r="24" fill="url(#${id}Sky)" stroke="#fff" stroke-width="2"/>
        <circle cx="224" cy="340" r="24" fill="url(#${id}Sky)" stroke="#fff" stroke-width="2"/>
        <circle cx="200" cy="200" r="18" fill="#fde047" opacity="0.92"/>
        <circle cx="200" cy="200" r="9" fill="#ffffff"/>
        <circle cx="188" cy="146" r="4.2" fill="#0f172a"/><circle cx="212" cy="146" r="4.2" fill="#0f172a"/>
      </g>`;
    } else if (sysId === 'endo') {
      art = `<g filter="url(#${id}Glow)">
        <rect x="186" y="102" width="28" height="254" rx="14" fill="#1e293b" stroke="#7dd3fc" stroke-width="1.8"/>
        <path d="M186,184 L214,184 C236,154 276,174 274,228 C272,276 238,292 214,264 L186,264 C162,292 128,276 126,228 C124,174 164,154 186,184 Z" fill="url(#${id}Rose)" stroke="#fff" stroke-width="2.4"/>
        <circle cx="156" cy="212" r="16" fill="#fde047" opacity="0.92"/>
        <circle cx="246" cy="248" r="11" fill="#34d399" stroke="#fff" stroke-width="1.8"/>
        <circle cx="192" cy="224" r="4" fill="#0f172a"/><circle cx="208" cy="224" r="4" fill="#0f172a"/>
      </g>`;
    } else if (sysId === 'cardiac') {
      art = `<g filter="url(#${id}Glow)">
        <circle cx="200" cy="228" r="88" fill="none" stroke="url(#${id}Rose)" stroke-width="34"/>
        <path d="M262,166 A88,88 0 0 1 288,228" fill="none" stroke="#fde047" stroke-width="34" stroke-linecap="round" opacity="0.88"/>
        <circle cx="200" cy="228" r="54" fill="#0d132b" stroke="#fda4af" stroke-width="2"/>
        <path d="M158,230 L176,230 L186,204 L200,254 L214,218 L224,230 L242,230" fill="none" stroke="#5eead4" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="188" cy="140" r="4" fill="#0f172a"/><circle cx="212" cy="140" r="4" fill="#0f172a"/>
      </g>`;
    } else if (sysId === 'lung') {
      art = `<g filter="url(#${id}Glow)">
        <path d="M200,104 L200,186 M200,182 L158,216 M200,182 L242,216" stroke="#fde047" stroke-width="7" stroke-linecap="round"/>
        <path d="M188,154 C142,154 114,200 112,282 C112,324 146,336 188,314 Z" fill="url(#${id}Mint)" stroke="#fff" stroke-width="2.4"/>
        <path d="M212,154 C258,154 286,200 288,282 C288,324 254,336 212,314 Z" fill="url(#${id}Sky)" stroke="#fff" stroke-width="2.4"/>
        <path d="M114,244 L154,258 L126,306 Z" fill="#0f172a" stroke="#fb7185" stroke-width="2.5" stroke-dasharray="5 3"/>
        <circle cx="144" cy="214" r="4.2" fill="#0f172a"/><circle cx="164" cy="214" r="4.2" fill="#0f172a"/>
      </g>`;
    } else if (sysId === 'renal') {
      art = `<g filter="url(#${id}Glow)">
        <path d="M142,148 C104,148 98,236 134,256 C158,268 172,244 158,220 C148,204 148,192 158,176 C168,158 158,148 142,148 Z" fill="url(#${id}Mint)" stroke="#fff" stroke-width="2.4"/>
        <path d="M258,138 C296,138 302,226 266,246 C242,258 228,234 242,210 C252,194 252,182 242,166 C232,148 242,138 258,138 Z" fill="url(#${id}Mint)" stroke="#fff" stroke-width="2.4"/>
        <path d="M158,204 Q174,270 186,316 M242,194 Q226,270 214,316" fill="none" stroke="#fde047" stroke-width="4.5" stroke-linecap="round"/>
        <ellipse cx="200" cy="336" rx="40" ry="26" fill="url(#${id}Sky)" stroke="#fff" stroke-width="2.2"/>
        <circle cx="188" cy="336" r="4" fill="#0f172a"/><circle cx="212" cy="336" r="4" fill="#0f172a"/>
      </g>`;
    } else if (sysId === 'brain') {
      art = `<g filter="url(#${id}Glow)">
        <ellipse cx="200" cy="226" rx="92" ry="108" fill="url(#${id}Violet)" stroke="#fff" stroke-width="2.6"/>
        <ellipse cx="200" cy="226" rx="72" ry="86" fill="#171e46" opacity="0.72"/>
        <path d="M174,186 C154,192 146,222 154,250 C158,262 172,258 170,242 C168,224 174,210 184,202 C192,194 184,182 174,186 Z" fill="#fde047"/>
        <path d="M226,186 C246,192 254,222 246,250 C242,262 228,258 230,242 C232,224 226,210 216,202 C208,194 216,182 226,186 Z" fill="#fde047"/>
        <circle cx="188" cy="154" r="4.2" fill="#0f172a"/><circle cx="212" cy="154" r="4.2" fill="#0f172a"/>
      </g>`;
    } else if (sysId === 'gi') {
      art = `<g filter="url(#${id}Glow)">
        <path d="M116,160 C120,118 206,112 246,138 C232,172 194,208 148,218 C122,224 110,196 116,160 Z" fill="url(#${id}Amber)" stroke="#fff" stroke-width="2.4"/>
        <ellipse cx="164" cy="226" rx="16" ry="22" transform="rotate(-16 164 226)" fill="url(#${id}Mint)" stroke="#fff" stroke-width="2"/>
        <path d="M196,196 L196,262 Q196,288 228,292 L268,292" fill="none" stroke="#fde047" stroke-width="10" stroke-linecap="round"/>
        <circle cx="162" cy="166" r="4.2" fill="#0f172a"/><circle cx="182" cy="166" r="4.2" fill="#0f172a"/>
      </g>`;
    } else if (sysId === 'hn') {
      art = `<g filter="url(#${id}Glow)">
        <path d="M150,130 Q200,96 250,130 Q264,186 240,230 L230,262 L170,262 L160,230 Q136,186 150,130 Z" fill="url(#${id}Sky)" stroke="#fff" stroke-width="2.4"/>
        <rect x="184" y="262" width="32" height="70" rx="12" fill="url(#${id}Mint)" stroke="#fff" stroke-width="2"/>
        <path d="M176,176 L182,214 L196,240 M224,176 L218,214 L204,240" fill="none" stroke="#fde047" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="182" cy="214" r="9" fill="#fde047"/>
        <path d="M140,350 Q200,330 260,350" fill="none" stroke="#fb7185" stroke-width="10" stroke-linecap="round"/>
        <circle cx="186" cy="168" r="4.2" fill="#0f172a"/><circle cx="214" cy="168" r="4.2" fill="#0f172a"/>
      </g>`;
    } else {
      art = `<g filter="url(#${id}Glow)">
        <ellipse cx="200" cy="228" rx="84" ry="112" fill="#17214a" stroke="#fbbf24" stroke-width="2.2"/>
        <circle cx="200" cy="148" r="26" fill="url(#${id}Amber)" stroke="#fff" stroke-width="2"/>
        <circle cx="164" cy="224" r="14" fill="#fde047"/>
        <circle cx="236" cy="224" r="14" fill="#fde047"/>
        <path d="M164,224 Q182,196 200,180 Q218,196 236,224" fill="none" stroke="#6ee7b7" stroke-width="3.5" stroke-dasharray="6 4"/>
        <circle cx="200" cy="300" r="18" fill="url(#${id}Sky)"/>
        <circle cx="190" cy="148" r="3.8" fill="#0f172a"/><circle cx="210" cy="148" r="3.8" fill="#0f172a"/>
      </g>`;
    }

    return `<svg class="nk-hero-svg" viewBox="0 0 400 465" aria-hidden="true">
      ${tenDefs(id)}
      ${tenBackdrop(id, accent)}
      <g class="nk-float">${art}</g>
    </svg>`;
  }

  /* Scout / Modality Mini Inset (Top-left corner of Viewer) */
  function renderScoutInset(v) {
    const tagMap = {
      bone: '99mTc-MDP', endo: 'ENDOCRINE', cardiac: 'MPI / MUGA', lung: 'V/Q · PET',
      renal: 'DMSA/MAG3', brain: 'DaT · PET', gi: 'HIDA · GI', onco: 'SLNB · PET', hn: 'H&N · GRAFT'
    };
    const colMap = {
      bone: '#38bdf8', endo: '#f472b6', cardiac: '#fb7185', lung: '#5eead4',
      renal: '#34d399', brain: '#a78bfa', gi: '#fb923c', onco: '#fbbf24', hn: '#22d3ee'
    };
    const col = colMap[v.sys] || '#a78bfa';
    const tag = tagMap[v.sys] || 'NUC MED';
    return `<div class="nk-scout-box">
      <svg viewBox="0 0 84 68" width="76" height="62" style="display:block;border-radius:10px;background:rgba(8,12,28,0.9);border:1px solid ${col}66">
        <circle cx="42" cy="28" r="18" fill="${col}" opacity="0.16"/>
        <circle cx="42" cy="28" r="10" fill="none" stroke="${col}" stroke-width="1.4" stroke-dasharray="3 2"/>
        <circle cx="42" cy="28" r="4" fill="#fde047"/>
        <path d="M42,8 V14 M42,42 V48 M22,28 H28 M56,28 H62" stroke="${col}" stroke-width="1.3" stroke-linecap="round"/>
        <text x="42" y="61" text-anchor="middle" fill="${col}" font-size="7.5" font-weight="800" font-family="system-ui,sans-serif">${tag}</text>
      </svg>
    </div>`;
  }

  /* Stage Background for Viewer (3 modes: ten | gamma | heat) — with Modality-True Dimensional Gradients */
  function renderStageBg(mode, W, H, P) {
    const cx = W / 2, cy = H / 2;
    if (mode === 'gamma') {
      const dark = !!(P && P.isDarkFilm);
      return `<defs>
        <radialGradient id="nkRealScintiBg" cx="50%" cy="46%" r="68%">
          <stop offset="0%" stop-color="#f8fafc"/><stop offset="72%" stop-color="#eef2f6"/><stop offset="100%" stop-color="#dde4ee"/>
        </radialGradient>
        <linearGradient id="nkRealScintiBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e5ebf2"/><stop offset="55%" stop-color="#d5dee9"/><stop offset="100%" stop-color="#c3cfde"/>
        </linearGradient>
        <radialGradient id="nkRealScintiMed" cx="46%" cy="42%" r="60%">
          <stop offset="0%" stop-color="#475569"/><stop offset="65%" stop-color="#7c8b9e"/><stop offset="100%" stop-color="#a8b5c5"/>
        </radialGradient>
        <radialGradient id="nkRealScintiHot" cx="48%" cy="46%" r="55%">
          <stop offset="0%" stop-color="#020617"/><stop offset="48%" stop-color="#1e293b"/><stop offset="82%" stop-color="#475569"/><stop offset="100%" stop-color="#94a3b8" stop-opacity="0.72"/>
        </radialGradient>
        <radialGradient id="nkRealMpi" cx="48%" cy="48%" r="54%">
          <stop offset="0%" stop-color="#fef08a"/><stop offset="35%" stop-color="#f97316"/><stop offset="68%" stop-color="#d946ef"/><stop offset="100%" stop-color="#3b82f6"/>
        </radialGradient>
        <radialGradient id="nkRealWarm" cx="48%" cy="46%" r="56%">
          <stop offset="0%" stop-color="#fef9c3"/><stop offset="32%" stop-color="#fbbf24"/><stop offset="68%" stop-color="#ea580c"/><stop offset="100%" stop-color="#7c2d12"/>
        </radialGradient>
        <radialGradient id="nkRealCtBody" cx="50%" cy="48%" r="56%">
          <stop offset="0%" stop-color="#374151"/><stop offset="65%" stop-color="#1f2937"/><stop offset="100%" stop-color="#111827"/>
        </radialGradient>
        <radialGradient id="nkRealWhiteHot" cx="46%" cy="44%" r="56%">
          <stop offset="0%" stop-color="#ffffff"/><stop offset="52%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#64748b"/>
        </radialGradient>
        <filter id="nkRealSoft" x="-18%" y="-18%" width="136%" height="136%">
          <feGaussianBlur stdDeviation="0.45" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <rect x="0" y="0" width="${W}" height="${H}" rx="4" fill="${dark ? (P.bg || '#05070c') : 'url(#nkRealScintiBg)'}"/>
      ${dark
        ? `<ellipse cx="${cx}" cy="${cy}" rx="${W * 0.44}" ry="${H * 0.44}" fill="#1e293b" opacity="0.18"/>`
        : `<rect x="1.2" y="1.2" width="${W - 2.4}" height="${H - 2.4}" rx="3.4" fill="none" stroke="#cbd5e1" stroke-width="0.5" opacity="0.7"/>`}`;
    }
    if (mode === 'heat') {
      return `<defs>
        <filter id="nkHotGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="1.8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <radialGradient id="nkFireGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffffff"/><stop offset="28%" stop-color="#fde047"/><stop offset="58%" stop-color="#ef4444"/><stop offset="85%" stop-color="#7c3aed"/><stop offset="100%" stop-color="#1e1b4b" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="${W}" height="${H}" rx="4" fill="#020206"/>`;
    }
    return `<defs>
      <filter id="nkVGlow" x="-35%" y="-35%" width="170%" height="170%">
        <feGaussianBlur stdDeviation="1.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="nkVAura" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="5.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>
    <ellipse cx="${cx}" cy="${cy}" rx="${W * 0.34}" ry="${H * 0.38}" fill="#a78bfa" opacity="0.14" filter="url(#nkVAura)"/>
    <polygon points="${cx},4 10,${cy} ${cx},${H - 4} ${W - 10},${cy}" fill="#141b42" opacity="0.46" stroke="#c4b5fd" stroke-opacity="0.34" stroke-width="0.45"/>
    <g aria-hidden="true">
      <path class="nk-star" d="M12,16 l0.7,1.8 1.8,0.7 -1.8,0.7 -0.7,1.8 -0.7,-1.8 -1.8,-0.7 1.8,-0.7 Z" fill="#fde047"/>
      <path class="nk-star" d="M${W - 12},19 l0.6,1.6 1.6,0.6 -1.6,0.6 -0.6,1.6 -0.6,-1.6 -1.6,-0.6 1.6,-0.6 Z" fill="#6ee7b7" style="animation-delay:1.1s"/>
      <path class="nk-star" d="M10,${H - 16} l0.5,1.4 1.4,0.5 -1.4,0.5 -0.5,1.4 -0.5,-1.4 -1.4,-0.5 1.4,-0.5 Z" fill="#f472b6" style="animation-delay:1.8s"/>
      <path class="nk-star" d="M${W - 11},${H - 14} l0.5,1.4 1.4,0.5 -1.4,0.5 -0.5,1.4 -0.5,-1.4 -1.4,-0.5 1.4,-0.5 Z" fill="#c4b5fd" style="animation-delay:0.7s"/>
    </g>`;
  }

  /* Helper: Draw a mini whole-body skeleton silhouette at center x */
  function drawSkeletonFigure(x, P, opts) {
    const o = opts || {};
    const boneC = o.super ? P.hot : P.organMed;
    const boneOp = o.super ? 0.96 : 0.72;
    const isPeds = !!o.peds;
    const headR = isPeds ? 7.8 : 5.8;
    const skullY = isPeds ? 15 : 13;
    return `
      <!-- Soft body silhouette -->
      <path d="M${x - 10},22 Q${x},18 ${x + 10},22 L${x + 15},50 L${x + 11},52 L${x + 9},34 L${x + 9},54 L${x + 10},91 L${x + 4},91 L${x + 2},58 L${x - 2},58 L${x - 4},91 L${x - 10},91 L${x - 9},54 L${x - 9},34 L${x - 11},52 L${x - 15},50 Z"
            fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.45" opacity="0.65"/>
      <!-- Skull -->
      <ellipse cx="${x}" cy="${skullY}" rx="${headR * 0.85}" ry="${headR}" fill="${boneC}" stroke="${P.stroke}" stroke-width="0.45" opacity="${boneOp}"/>
      ${o.eyes ? idaEyes(x, skullY, 2.0, 0.95, P.eyeCol) : ''}
      <!-- Spine & Sternum -->
      <rect x="${x - 2}" y="22" width="4" height="27" rx="1.8" fill="${boneC}" opacity="${boneOp}"/>
      <!-- Clavicles & Ribs -->
      <path d="M${x - 9},24 Q${x},22 ${x + 9},24" fill="none" stroke="${boneC}" stroke-width="1.5" stroke-linecap="round"/>
      ${[27,31,35,39].map(y => `<path d="M${x - 7.5},${y} Q${x},${y - 1.2} ${x + 7.5},${y}" fill="none" stroke="${boneC}" stroke-width="0.9" opacity="0.72"/>`).join('')}
      <!-- Pelvis -->
      <path d="M${x - 8},48 Q${x},53 ${x + 8},48 Q${x + 6},56 ${x},56 Q${x - 6},56 ${x - 8},48 Z" fill="${boneC}" opacity="${boneOp}"/>
      <!-- Arms & Legs -->
      <path d="M${x - 9},25 L${x - 13},49 M${x + 9},25 L${x + 13},49 M${x - 5.5},55 L${x - 6.5},89 M${x + 5.5},55 L${x + 6.5},89"
            fill="none" stroke="${boneC}" stroke-width="2.1" stroke-linecap="round" opacity="${boneOp}"/>
      <!-- Kidneys (Post) & Bladder (Ant) -->
      ${o.post && !o.super ? `<ellipse cx="${x - 5}" cy="42" rx="2.3" ry="3.6" fill="${P.organHi}" opacity="0.75"/><ellipse cx="${x + 5}" cy="42" rx="2.3" ry="3.6" fill="${P.organHi}" opacity="0.75"/>` : ''}
      ${!o.post && !o.super ? `<ellipse cx="${x}" cy="54" rx="3.4" ry="2.6" fill="${P.hot}" opacity="0.9"/>` : ''}
      <!-- Pediatric Active Growth Plates! -->
      ${isPeds ? `
        <g fill="${P.hot}" stroke="${P.hotCore}" stroke-width="0.35">
          <rect x="${x - 11.5}" y="27.5" width="4.2" height="2" rx="1"/>
          <rect x="${x + 7.3}" y="27.5" width="4.2" height="2" rx="1"/>
          <rect x="${x - 15}" y="48.5" width="3.6" height="1.8" rx="0.9"/>
          <rect x="${x + 11.4}" y="48.5" width="3.6" height="1.8" rx="0.9"/>
          <rect x="${x - 9}" y="69.5" width="5.2" height="2.4" rx="1"/>
          <rect x="${x + 3.8}" y="69.5" width="5.2" height="2.4" rx="1"/>
          <rect x="${x - 9}" y="73" width="5.2" height="2.2" rx="1"/>
          <rect x="${x + 3.8}" y="73" width="5.2" height="2.2" rx="1"/>
          <rect x="${x - 8.5}" y="86.5" width="4.5" height="2" rx="1"/>
          <rect x="${x + 4}" y="86.5" width="4.5" height="2" rx="1"/>
        </g>` : ''}`;
  }

  /* ============================================================================
   * MAIN NUCLEAR MEDICINE VIEW RENDERER (All 23 Views across 8 Systems)
   * ============================================================================ */
  function renderViewScan(v, mode) {
    const P = scanPal(mode || 'ten', v);
    const bg = renderStageBg(P.mode, 100, 100, P);
    const id = v.id;
    let body = '';

    /* 1. BONE & INFECTION */
    if (id === 'bone.wb.antpost') {
      body = `
        ${drawSkeletonFigure(28, P, { post: false, eyes: true })}
        ${drawSkeletonFigure(72, P, { post: true, eyes: false })}
        <text x="28" y="96.5" text-anchor="middle" fill="${P.text}" font-size="3.2" font-weight="800" opacity="0.78">ANTERIOR WB</text>
        <text x="72" y="96.5" text-anchor="middle" fill="${P.text}" font-size="3.2" font-weight="800" opacity="0.78">POSTERIOR WB</text>`;
    } else if (id === 'bone.peds') {
      body = `
        ${drawSkeletonFigure(50, P, { post: false, peds: true, eyes: true })}
        <text x="50" y="96.5" text-anchor="middle" fill="${P.text}" font-size="3.1" font-weight="800" opacity="0.8">PEDIATRIC BONE SCAN (SYMMETRIC GROWTH PLATES)</text>`;
    } else if (id === 'bone.3phase') {
      const cols = [
        { x: 18, lbl: '1. FLOW (0–60s)', op: 0.45 },
        { x: 50, lbl: '2. BLOOD POOL (3m)', op: 0.65 },
        { x: 82, lbl: '3. DELAYED (3h)', op: 0.9 }
      ];
      body = cols.map((c, idx) => `
        <rect x="${c.x - 13}" y="14" width="26" height="74" rx="6" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.45" opacity="0.55"/>
        <!-- Bilateral feet plantar/dorsal -->
        <path d="M${c.x - 7},34 C${c.x - 9},48 ${c.x - 9},72 ${c.x - 5},80 C${c.x - 2},82 ${c.x - 1},72 ${c.x - 2},42 Z" fill="${P.organMed}" opacity="${c.op}"/>
        <path d="M${c.x + 7},34 C${c.x + 9},48 ${c.x + 9},72 ${c.x + 5},80 C${c.x + 2},82 ${c.x + 1},72 ${c.x + 2},42 Z" fill="${P.organMed}" opacity="${c.op}"/>
        ${idx === 1 ? idaEyes(c.x - 5, 56, 1.5, 0.85, P.eyeCol) : ''}
        <text x="${c.x}" y="22" text-anchor="middle" fill="${P.text}" font-size="2.6" font-weight="800">${c.lbl}</text>
      `).join('');
    } else if (id === 'bone.spine.spect') {
      body = `
        <!-- Axial/Coronal Vertebra SPECT -->
        <ellipse cx="50" cy="48" rx="34" ry="30" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.5" opacity="0.5"/>
        <!-- Vertebral Body -->
        <path d="M32,36 C32,24 68,24 68,36 C68,46 62,50 50,50 C38,50 32,46 32,36 Z" fill="${P.organMed}" stroke="${P.stroke}" stroke-width="0.55"/>
        ${idaEyes(50, 36, 3.2, 1.25, P.eyeCol)}
        <!-- Pedicles, Pars & Posterior Arch -->
        <path d="M36,48 L32,62 L44,70 L50,78 L56,70 L68,62 L64,48" fill="none" stroke="${P.organHi}" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Transverse Processes -->
        <path d="M32,56 L18,54 M68,56 L82,54" stroke="${P.organMed}" stroke-width="4.5" stroke-linecap="round"/>
        <!-- Spinal Canal -->
        <ellipse cx="50" cy="58" rx="8.5" ry="6.5" fill="${P.cold}" stroke="${P.stroke}" stroke-width="0.4"/>
        <text x="50" y="94" text-anchor="middle" fill="${P.text}" font-size="3.1" font-weight="800">LUMBAR SPINE SPECT (AXIAL / CORONAL)</text>`;
    } else if (id === 'bone.wbc.marrow') {
      body = `
        <!-- Left: 99mTc-HMPAO WBC | Right: 99mTc-Sulfur Colloid Marrow -->
        <rect x="10" y="14" width="38" height="74" rx="8" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.5" opacity="0.55"/>
        <rect x="52" y="14" width="38" height="74" rx="8" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.5" opacity="0.55"/>
        <!-- Femur + Knee Prosthesis (Left) -->
        <rect x="24" y="22" width="12" height="24" rx="4" fill="${P.organMed}" opacity="0.72"/>
        <rect x="23" y="45" width="14" height="7" rx="2" fill="${P.cold}" stroke="${P.stroke}" stroke-width="0.6"/>
        <rect x="24" y="54" width="12" height="26" rx="4" fill="${P.organMed}" opacity="0.72"/>
        ${idaEyes(30, 32, 2.2, 1.0, P.eyeCol)}
        <!-- Marrow Scan (Right) -->
        <rect x="66" y="22" width="12" height="24" rx="4" fill="${P.organHi}" opacity="0.68"/>
        <rect x="65" y="45" width="14" height="7" rx="2" fill="${P.cold}" stroke="${P.stroke}" stroke-width="0.6"/>
        <rect x="66" y="54" width="12" height="26" rx="4" fill="${P.organHi}" opacity="0.68"/>
        <text x="29" y="20" text-anchor="middle" fill="${P.text}" font-size="2.9" font-weight="800">99mTc-HMPAO WBC</text>
        <text x="71" y="20" text-anchor="middle" fill="${P.text}" font-size="2.9" font-weight="800">MARROW COLLOID</text>`;
    }

    /* 2. ENDOCRINE */
    else if (id === 'endo.thyroid.tc') {
      body = `
        <!-- Soft Neck Contour -->
        <path d="M26,14 L26,76 Q50,86 74,76 L74,14 Z" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.45" opacity="0.48"/>
        <!-- Salivary Glands (Top) -->
        <ellipse cx="33" cy="17" rx="6" ry="4" fill="${P.organMed}" opacity="0.58"/>
        <ellipse cx="67" cy="17" rx="6" ry="4" fill="${P.organMed}" opacity="0.58"/>
        <!-- Normal Butterfly Thyroid -->
        <path d="M45,46 L55,46 C62,32 72,38 72,54 C72,68 62,74 55,64 L45,64 C38,74 28,68 28,54 C28,38 38,32 45,46 Z"
              fill="${P.organHi}" stroke="${P.stroke}" stroke-width="0.65" opacity="0.9"/>
        ${idaEyes(50, 55, 2.3, 1.05, P.eyeCol)}
        <!-- SSN Marker -->
        <circle cx="50" cy="84" r="2.2" fill="none" stroke="${P.accent}" stroke-width="0.8"/>
        <text x="50" y="92" text-anchor="middle" fill="${P.text}" font-size="2.9" font-weight="800">PINHOLE THYROID · SSN MARKER</text>`;
    } else if (id === 'endo.parathyroid.mibi') {
      body = `
        <!-- Early 10m (Left) vs Delayed 2-4h (Right) -->
        <rect x="8" y="14" width="40" height="76" rx="8" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.45" opacity="0.52"/>
        <rect x="52" y="14" width="40" height="76" rx="8" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.45" opacity="0.52"/>
        <!-- Early Salivary + Thyroid + Heart -->
        <ellipse cx="22" cy="21" rx="4" ry="2.5" fill="${P.organMed}" opacity="0.65"/>
        <ellipse cx="34" cy="21" rx="4" ry="2.5" fill="${P.organMed}" opacity="0.65"/>
        <path d="M25,38 L31,38 C35,31 40,34 40,42 C40,49 35,51 31,46 L25,46 C21,51 16,49 16,42 C16,34 21,31 25,38 Z" fill="${P.organHi}" opacity="0.9"/>
        ${idaEyes(28, 42, 1.8, 0.85, P.eyeCol)}
        <ellipse cx="32" cy="76" rx="9" ry="7" fill="${P.organMed}" opacity="0.52"/>
        <!-- Delayed Salivary + Washed-out Thyroid + Heart -->
        <ellipse cx="66" cy="21" rx="4" ry="2.5" fill="${P.organMed}" opacity="0.6"/>
        <ellipse cx="78" cy="21" rx="4" ry="2.5" fill="${P.organMed}" opacity="0.6"/>
        <path d="M69,38 L75,38 C79,31 84,34 84,42 C84,49 79,51 75,46 L69,46 C65,51 60,49 60,42 C60,34 65,31 69,38 Z" fill="${P.organDim}" stroke="${P.stroke}" stroke-width="0.4" stroke-dasharray="1.5 1.2" opacity="0.45"/>
        <ellipse cx="76" cy="76" rx="9" ry="7" fill="${P.organMed}" opacity="0.48"/>
        <text x="28" y="20" text-anchor="middle" fill="${P.text}" font-size="2.6" font-weight="800" dy="-2">EARLY 10m (+THORAX)</text>
        <text x="72" y="20" text-anchor="middle" fill="${P.text}" font-size="2.6" font-weight="800" dy="-2">DELAYED 90m–4h</text>`;
    } else if (id === 'endo.adrenal.mibg') {
      body = `
        <!-- Torso Silhouette -->
        <path d="M24,18 Q50,12 76,18 L78,86 Q50,92 22,86 Z" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.5" opacity="0.52"/>
        <!-- Physiological Liver -->
        <path d="M28,36 C30,26 52,26 56,34 C52,44 38,48 28,44 Z" fill="${P.organHi}" opacity="0.72"/>
        ${idaEyes(41, 36, 2.3, 1.0, P.eyeCol)}
        <!-- Faint Kidney Outlines (DMSA Reference) -->
        <ellipse cx="38" cy="60" rx="5.5" ry="8.5" fill="none" stroke="${P.organMed}" stroke-width="0.8" stroke-dasharray="2 1.5"/>
        <ellipse cx="62" cy="58" rx="5.5" ry="8.5" fill="none" stroke="${P.organMed}" stroke-width="0.8" stroke-dasharray="2 1.5"/>
        <!-- Adrenal Triangles -->
        <polygon points="38,47 34,53 42,53" fill="${P.organMed}" opacity="0.55"/>
        <polygon points="62,45 58,51 66,51" fill="${P.organMed}" opacity="0.55"/>
        <!-- Bladder -->
        <ellipse cx="50" cy="83" rx="6" ry="4.5" fill="${P.hot}" opacity="0.8"/>
        <text x="50" y="95" text-anchor="middle" fill="${P.text}" font-size="2.9" font-weight="800">123I-MIBG / IODOCHOLESTEROL / DOTATATE</text>`;
    }

    /* 3. CARDIAC */
    else if (id === 'cardiac.mpi.slices') {
      const ringC = P.mode === 'heat' ? '#f97316' : (P.mode === 'gamma' ? '#1e293b' : '#fb7185');
      const innerC = P.cold;
      body = `
        <!-- Row 1: STRESS -->
        <rect x="8" y="10" width="84" height="36" rx="7" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.45" opacity="0.5"/>
        <text x="12" y="16" fill="${P.text}" font-size="2.8" font-weight="800">ROW A: STRESS (Adenosine / Exercise)</text>
        <!-- SA Donut -->
        <circle cx="22" cy="29" r="9.5" fill="${ringC}" stroke="${P.hotCore}" stroke-width="0.4"/>
        <circle cx="22" cy="29" r="4.5" fill="${innerC}"/>
        <!-- VLA Horseshoe (right-facing U) -->
        <path d="M44,21 L54,21 C61,21 61,37 54,37 L44,37" fill="none" stroke="${ringC}" stroke-width="4.6" stroke-linecap="round"/>
        <!-- HLA Horseshoe (up-facing U) -->
        <path d="M72,37 L72,26 C72,19 88,19 88,26 L88,37" fill="none" stroke="${ringC}" stroke-width="4.6" stroke-linecap="round"/>
        ${idaEyes(22, 29, 1.7, 0.8, P.mode === 'gamma' ? '#0f172a' : '#f8fafc')}

        <!-- Row 2: REST -->
        <rect x="8" y="52" width="84" height="36" rx="7" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.45" opacity="0.5"/>
        <text x="12" y="58" fill="${P.text}" font-size="2.8" font-weight="800">ROW B: REST (Baseline Perfusion)</text>
        <circle cx="22" cy="71" r="9.5" fill="${ringC}" stroke="${P.hotCore}" stroke-width="0.4"/>
        <circle cx="22" cy="71" r="4.5" fill="${innerC}"/>
        <path d="M44,63 L54,63 C61,63 61,79 54,79 L44,79" fill="none" stroke="${ringC}" stroke-width="4.6" stroke-linecap="round"/>
        <path d="M72,79 L72,68 C72,61 88,61 88,68 L88,79" fill="none" stroke="${ringC}" stroke-width="4.6" stroke-linecap="round"/>

        <text x="22" y="94" text-anchor="middle" fill="${P.text}" font-size="2.8" font-weight="800">SA (Short Axis)</text>
        <text x="52" y="94" text-anchor="middle" fill="${P.text}" font-size="2.8" font-weight="800">VLA (Vertical)</text>
        <text x="80" y="94" text-anchor="middle" fill="${P.text}" font-size="2.8" font-weight="800">HLA (Horizontal)</text>`;
    } else if (id === 'cardiac.pet.viability') {
      const perfC = P.mode === 'heat' ? '#dc2626' : (P.mode === 'gamma' ? '#334155' : '#38bdf8');
      const fdgC = P.mode === 'heat' ? '#fde047' : (P.mode === 'gamma' ? '#0f172a' : '#fde047');
      body = `
        <rect x="8" y="16" width="40" height="68" rx="8" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.45" opacity="0.5"/>
        <rect x="52" y="16" width="40" height="68" rx="8" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.45" opacity="0.5"/>
        <!-- Left: Perfusion Donut with Lateral/Inferior Defect -->
        <circle cx="28" cy="52" r="14" fill="none" stroke="${perfC}" stroke-width="6.5"/>
        <path d="M37,42 A14,14 0 0 1 35,64" fill="none" stroke="${P.cold}" stroke-width="7.2"/>
        ${idaEyes(28, 52, 2.2, 1.0, P.mode === 'gamma' ? '#0f172a' : '#e2e8f0')}
        <!-- Right: 18F-FDG Donut BRIGHT in same wall! -->
        <circle cx="72" cy="52" r="14" fill="none" stroke="${P.organHi}" stroke-width="6.5"/>
        <path d="M81,42 A14,14 0 0 1 79,64" fill="none" stroke="${fdgC}" stroke-width="7.5" stroke-linecap="round"/>
        <text x="28" y="24" text-anchor="middle" fill="${P.text}" font-size="2.8" font-weight="800">PERFUSION ↓</text>
        <text x="72" y="24" text-anchor="middle" fill="${P.text}" font-size="2.8" font-weight="800">18F-FDG ↑ (MISMATCH)</text>
        <text x="50" y="92" text-anchor="middle" fill="${P.text}" font-size="2.9" font-weight="800">HIBERNATING VIABLE MYOCARDIUM</text>`;
    } else if (id === 'cardiac.muga') {
      body = `
        <!-- Top: ED vs ES Gated Blood Pool -->
        <rect x="8" y="10" width="40" height="44" rx="7" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.45" opacity="0.5"/>
        <rect x="52" y="10" width="40" height="44" rx="7" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.45" opacity="0.5"/>
        <text x="28" y="17" text-anchor="middle" fill="${P.text}" font-size="2.8" font-weight="800">END-DIASTOLE (ED)</text>
        <text x="72" y="17" text-anchor="middle" fill="${P.text}" font-size="2.8" font-weight="800">END-SYSTOLE (ES)</text>
        <!-- RV & LV Blood Pool -->
        <ellipse cx="20" cy="34" rx="5.5" ry="9" fill="${P.organMed}" opacity="0.72"/>
        <ellipse cx="32" cy="36" rx="8.5" ry="11.5" fill="${P.hot}" stroke="#5eead4" stroke-width="0.9"/>
        ${idaEyes(32, 36, 2.0, 0.9, P.eyeCol)}
        <ellipse cx="63" cy="34" rx="4.5" ry="8" fill="${P.organMed}" opacity="0.72"/>
        <ellipse cx="73" cy="36" rx="5.2" ry="7.2" fill="${P.hot}" stroke="#fb7185" stroke-width="0.9"/>
        <!-- Bottom: LV Volume Curve -->
        <rect x="10" y="58" width="80" height="32" rx="6" fill="${P.cold}" stroke="${P.stroke}" stroke-width="0.5"/>
        <path d="M16,66 Q32,68 46,83 Q64,72 84,66" fill="none" stroke="#5eead4" stroke-width="1.6" stroke-linecap="round"/>
        <text x="50" y="64" text-anchor="middle" fill="${P.mode === 'gamma' ? '#0f172a' : '#ccfbf1'}" font-size="2.8" font-weight="800">LV VOLUME CURVE · NORMAL LVEF = 64% (>55%)</text>`;
    }

    /* 4. LUNG & CHEST */
    else if (id === 'lung.vq') {
      body = `
        <rect x="6" y="14" width="42" height="72" rx="8" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.45" opacity="0.5"/>
        <rect x="52" y="14" width="42" height="72" rx="8" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.45" opacity="0.5"/>
        <text x="27" y="21" text-anchor="middle" fill="${P.text}" font-size="2.9" font-weight="800">PERFUSION (99mTc-MAA)</text>
        <text x="73" y="21" text-anchor="middle" fill="${P.text}" font-size="2.9" font-weight="800">VENTILATION (81mKr)</text>
        <!-- Perfusion Lungs -->
        <path d="M25,28 C16,28 11,42 11,68 Q18,65 25,67 Z" fill="${P.organHi}" stroke="${P.stroke}" stroke-width="0.45" opacity="0.88"/>
        <path d="M29,28 C38,28 43,42 43,68 Q36,64 29,60 Z" fill="${P.organHi}" stroke="${P.stroke}" stroke-width="0.45" opacity="0.88"/>
        ${idaEyes(18, 46, 1.8, 0.85, P.eyeCol)}
        <!-- Ventilation Lungs -->
        <path d="M71,28 C62,28 57,42 57,68 Q64,65 71,67 Z" fill="${P.organMed}" stroke="${P.stroke}" stroke-width="0.45" opacity="0.88"/>
        <path d="M75,28 C84,28 89,42 89,68 Q82,64 75,60 Z" fill="${P.organMed}" stroke="${P.stroke}" stroke-width="0.45" opacity="0.88"/>
        <text x="50" y="94" text-anchor="middle" fill="${P.text}" font-size="2.9" font-weight="800">COMPARE Q vs V · UNMATCHED = PE</text>`;
    } else if (id === 'lung.pet.ct') {
      body = `
        <!-- Coronal Chest PET/CT -->
        <path d="M22,18 Q50,12 78,18 L80,86 L20,86 Z" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.45" opacity="0.55"/>
        <!-- Lungs -->
        <path d="M46,22 C30,22 24,38 24,62 Q35,58 46,60 Z" fill="${P.cold}" stroke="${P.organMed}" stroke-width="0.5"/>
        <path d="M54,22 C70,22 76,38 76,62 Q65,58 54,60 Z" fill="${P.cold}" stroke="${P.organMed}" stroke-width="0.5"/>
        <!-- Physiological Heart & Liver -->
        <ellipse cx="58" cy="52" rx="7.5" ry="6.5" fill="${P.organHi}" opacity="0.82"/>
        ${idaEyes(58, 52, 2.0, 0.9, P.eyeCol)}
        <path d="M24,66 C26,60 48,60 52,66 L48,80 L24,78 Z" fill="${P.organMed}" opacity="0.62"/>
        <text x="50" y="94" text-anchor="middle" fill="${P.text}" font-size="2.9" font-weight="800">CHEST 18F-FDG PET/CT STAGING</text>`;
    }

    /* 5. RENAL */
    else if (id === 'renal.dmsa') {
      body = `
        <path d="M20,16 Q50,12 80,16 L82,80 Q50,86 18,80 Z" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.45" opacity="0.48"/>
        <!-- Posterior View: Left Kidney on Left, Right Kidney on Right -->
        <path d="M35,28 C22,28 20,64 35,66 C42,66 44,56 40,48 C44,40 42,28 35,28 Z" fill="${P.organHi}" stroke="${P.stroke}" stroke-width="0.6" opacity="0.92"/>
        <path d="M65,32 C78,32 80,68 65,70 C58,70 56,60 60,52 C56,44 58,32 65,32 Z" fill="${P.organHi}" stroke="${P.stroke}" stroke-width="0.6" opacity="0.92"/>
        ${idaEyes(32, 46, 2.0, 0.95, P.eyeCol)}
        <rect x="26" y="79" width="48" height="11" rx="4" fill="${P.cold}" stroke="${P.organMed}" stroke-width="0.5"/>
        <text x="50" y="86" text-anchor="middle" fill="${P.mode === 'gamma' ? '#0f172a' : '#6ee7b7'}" font-size="3.1" font-weight="800">SPLIT FUNCTION: L 49% · R 51%</text>`;
    } else if (id === 'renal.mag3') {
      body = `
        <!-- Top Mini Sequential Kidneys + Bottom 3-Curve MAG3 Renogram Graph! -->
        <rect x="10" y="10" width="80" height="18" rx="5" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.4" opacity="0.55"/>
        ${[22,42,62,80].map((cx, i) => `
          <ellipse cx="${cx - 4}" cy="19" rx="2.5" ry="4.2" fill="${P.organMed}" opacity="${0.9 - i * 0.2}"/>
          <ellipse cx="${cx + 4}" cy="19" rx="2.5" ry="4.2" fill="${P.hot}" opacity="${0.5 + i * 0.14}"/>
        `).join('')}
        ${idaEyes(22 - 4, 19, 1.1, 0.55, P.eyeCol)}
        <!-- Renogram Time-Activity Curve Graph -->
        <rect x="10" y="31" width="80" height="58" rx="6" fill="${P.cold}" stroke="${P.stroke}" stroke-width="0.5"/>
        <!-- Axes -->
        <path d="M18,38 V82 H85" fill="none" stroke="${P.stroke}" stroke-width="0.7"/>
        <!-- Lasix vertical line -->
        <line x1="56" y1="36" x2="56" y2="82" stroke="#fde047" stroke-width="0.7" stroke-dasharray="2 1.5"/>
        <text x="56" y="35" text-anchor="middle" fill="#fde047" font-size="2.5" font-weight="800">LASIX (15m)</text>
        <!-- Curve 1: Normal (Emerald) -->
        <path d="M18,82 C22,52 26,44 30,48 C38,60 52,72 84,78" fill="none" stroke="#34d399" stroke-width="1.6"/>
        <!-- Curve 2: True PUJ Obstruction (Rose) -->
        <path d="M18,82 C24,58 36,48 56,42 L84,38" fill="none" stroke="#fb7185" stroke-width="1.7"/>
        <!-- Curve 3: Non-Obstructed Saggy Pelvis (Amber) -->
        <path d="M18,82 C24,56 36,48 56,45 C62,48 68,66 84,74" fill="none" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="3 1.5"/>
        <text x="20" y="95" fill="#34d399" font-size="2.5" font-weight="800">● Normal</text>
        <text x="45" y="95" fill="#fb7185" font-size="2.5" font-weight="800">● PUJ Obstruct</text>
        <text x="74" y="95" fill="#fbbf24" font-size="2.5" font-weight="800">● Saggy</text>`;
    } else if (id === 'renal.irc') {
      body = `
        <!-- Left: Voiding Scan | Right: VUR Voiding Curve -->
        <rect x="8" y="14" width="46" height="72" rx="7" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.45" opacity="0.5"/>
        <ellipse cx="23" cy="34" rx="5.5" ry="9" fill="${P.organMed}" opacity="0.6"/>
        <ellipse cx="39" cy="34" rx="5.5" ry="9" fill="${P.organMed}" opacity="0.6"/>
        <ellipse cx="31" cy="68" rx="9" ry="7.5" fill="${P.hot}" opacity="0.9"/>
        ${idaEyes(31, 68, 2.2, 0.95, P.eyeCol)}
        <!-- Curve box -->
        <rect x="57" y="14" width="35" height="72" rx="7" fill="${P.cold}" stroke="${P.stroke}" stroke-width="0.5"/>
        <path d="M62,24 V78 H88" fill="none" stroke="${P.stroke}" stroke-width="0.6"/>
        <!-- Bladder emptying curve -->
        <path d="M63,32 L72,34 L86,74" fill="none" stroke="#38bdf8" stroke-width="1.4"/>
        <!-- Normal flat kidney curve -->
        <path d="M63,72 L86,72" fill="none" stroke="#34d399" stroke-width="1.2" stroke-dasharray="2 1.5"/>
        <text x="74" y="22" text-anchor="middle" fill="${P.text}" font-size="2.6" font-weight="800">VOIDING CURVE</text>
        <text x="50" y="94" text-anchor="middle" fill="${P.text}" font-size="2.9" font-weight="800">INDIRECT RADIONUCLIDE CYSTOGRAPHY</text>`;
    }

    /* 6. BRAIN */
    else if (id === 'brain.datscan') {
      body = `
        <!-- Axial Brain Contour -->
        <ellipse cx="50" cy="50" rx="34" ry="40" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.65" opacity="0.68"/>
        <ellipse cx="50" cy="50" rx="28" ry="34" fill="${P.organDim}" opacity="0.6"/>
        <!-- Normal Symmetric Comma-shaped Striata (Caudate + Putamen) -->
        <path d="M41,37 C34,39 30,49 33,59 C34,62 39,61 38,56 C37,50 39,45 43,42 C46,40 44,36 41,37 Z" fill="${P.hot}" stroke="${P.hotCore}" stroke-width="0.45"/>
        <path d="M59,37 C66,39 70,49 67,59 C66,62 61,61 62,56 C63,50 61,45 57,42 C54,40 56,36 59,37 Z" fill="${P.hot}" stroke="${P.hotCore}" stroke-width="0.45"/>
        ${idaEyes(50, 26, 2.5, 1.1, P.mode === 'gamma' ? '#0f172a' : '#e2e8f0')}
        <text x="50" y="95.5" text-anchor="middle" fill="${P.text}" font-size="2.9" font-weight="800">NORMAL SYMMETRIC COMMA STRIATA (DaTscan)</text>`;
    } else if (id === 'brain.fdg.spect') {
      body = `
        <!-- Axial Cortical Ribbon (High FDG / HMPAO) -->
        <ellipse cx="50" cy="50" rx="34" ry="40" fill="${P.organHi}" stroke="${P.stroke}" stroke-width="0.65" opacity="0.9"/>
        <ellipse cx="50" cy="50" rx="24" ry="30" fill="${P.body}" opacity="0.88"/>
        <!-- Basal Ganglia & Thalami -->
        <ellipse cx="42" cy="48" rx="4.5" ry="7.5" fill="${P.organMed}" opacity="0.85"/>
        <ellipse cx="58" cy="48" rx="4.5" ry="7.5" fill="${P.organMed}" opacity="0.85"/>
        <!-- Midline & Ventricles -->
        <line x1="50" y1="12" x2="50" y2="88" stroke="${P.cold}" stroke-width="1"/>
        ${idaEyes(50, 24, 2.4, 1.05, P.eyeCol)}
        <text x="50" y="95.5" text-anchor="middle" fill="${P.text}" font-size="2.9" font-weight="800">BRAIN 18F-FDG PET / 99mTc-HMPAO SPECT</text>`;
    } else if (id === 'brain.cbf') {
      body = `
        <!-- Left: Anterior planar head (normal perfusion) -->
        <ellipse cx="28" cy="40" rx="17" ry="22" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.5" opacity="0.6"/>
        <ellipse cx="28" cy="36" rx="14" ry="17" fill="${P.organHi}" stroke="${P.stroke}" stroke-width="0.55" opacity="0.88"/>
        <ellipse cx="28" cy="38" rx="9" ry="11" fill="${P.body}" opacity="0.7"/>
        <ellipse cx="24" cy="44" rx="2.6" ry="3.6" fill="${P.organMed}" opacity="0.9"/>
        <ellipse cx="32" cy="44" rx="2.6" ry="3.6" fill="${P.organMed}" opacity="0.9"/>
        <ellipse cx="28" cy="62" rx="8" ry="3.6" fill="${P.organMed}" opacity="0.75"/>
        <path d="M24,72 Q28,80 32,72" fill="none" stroke="${P.organDim}" stroke-width="2.2" stroke-linecap="round" opacity="0.9"/>
        ${idaEyes(28, 28, 2.2, 1.0, P.eyeCol)}
        <!-- Right: Axial SPECT slice (symmetric MCA territories) -->
        <ellipse cx="68" cy="46" rx="20" ry="25" fill="${P.organHi}" stroke="${P.stroke}" stroke-width="0.6" opacity="0.88"/>
        <ellipse cx="68" cy="46" rx="13" ry="17" fill="${P.body}" opacity="0.85"/>
        <ellipse cx="63" cy="46" rx="3" ry="5" fill="${P.organMed}" opacity="0.9"/>
        <ellipse cx="73" cy="46" rx="3" ry="5" fill="${P.organMed}" opacity="0.9"/>
        <line x1="68" y1="22" x2="68" y2="70" stroke="${P.cold}" stroke-width="0.8"/>
        <text x="28" y="90" text-anchor="middle" fill="${P.text}" font-size="2.7" font-weight="800">ANTERIOR PLANAR</text>
        <text x="68" y="90" text-anchor="middle" fill="${P.text}" font-size="2.7" font-weight="800">AXIAL SPECT</text>
`;
    }

    /* 7. GI & HEPATOBILIARY */
    else if (id === 'gi.hida') {
      body = `
        <path d="M18,16 Q50,12 82,16 L84,84 Q50,90 16,84 Z" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.45" opacity="0.48"/>
        <!-- Liver -->
        <path d="M22,30 C24,20 50,20 56,28 C52,38 38,44 24,42 Z" fill="${P.organHi}" stroke="${P.stroke}" stroke-width="0.55" opacity="0.88"/>
        ${idaEyes(37, 30, 2.2, 1.0, P.eyeCol)}
        <!-- CBD & Gallbladder -->
        <path d="M44,38 L46,56 Q48,66 64,66" fill="none" stroke="${P.hot}" stroke-width="2.4" stroke-linecap="round"/>
        <ellipse cx="34" cy="54" rx="5.5" ry="7.5" transform="rotate(-15 34 54)" fill="${P.hot}" stroke="${P.hotCore}" stroke-width="0.5"/>
        <!-- Duodenum / Bowel -->
        <path d="M58,64 Q72,62 74,72 Q68,78 56,74" fill="none" stroke="${P.organMed}" stroke-width="5.5" stroke-linecap="round" opacity="0.85"/>
        <text x="50" y="94" text-anchor="middle" fill="${P.text}" font-size="2.9" font-weight="800">NORMAL 99mTc-HIDA (LIVER → GB → BOWEL)</text>`;
    } else if (id === 'gi.meckel') {
      body = `
        <path d="M20,16 Q50,12 80,16 L82,86 Q50,92 18,86 Z" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.45" opacity="0.48"/>
        <!-- Stomach (Hot) -->
        <path d="M54,22 C66,20 74,28 70,38 C66,44 54,44 50,36 C52,30 56,26 54,22 Z" fill="${P.hot}" stroke="${P.hotCore}" stroke-width="0.5"/>
        ${idaEyes(61, 32, 2.0, 0.95, P.eyeCol)}
        <!-- Faint Bowel Outline -->
        <rect x="30" y="50" width="40" height="24" rx="10" fill="none" stroke="${P.stroke}" stroke-width="0.45" stroke-dasharray="2 2" opacity="0.5"/>
        <!-- Bladder (Hot) -->
        <ellipse cx="50" cy="83" rx="7" ry="5" fill="${P.hot}" opacity="0.88"/>
        <text x="50" y="95" text-anchor="middle" fill="${P.text}" font-size="2.9" font-weight="800">99mTcO4⁻ MECKEL’S SCAN (+CIMETIDINE)</text>`;
    } else if (id === 'gi.bleed.empty') {
      body = `
        <path d="M18,16 Q50,12 82,16 L84,84 Q50,90 16,84 Z" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.45" opacity="0.48"/>
        <!-- Aorta & Iliac Blood Pool -->
        <path d="M50,22 V56 L38,78 M50,56 L62,78" fill="none" stroke="${P.organHi}" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
        <!-- Stomach -->
        <ellipse cx="60" cy="28" rx="9" ry="6.5" fill="${P.organMed}" opacity="0.72"/>
        ${idaEyes(60, 28, 2.0, 0.9, P.eyeCol)}
        <!-- Spleen (LUQ) -->
        <ellipse cx="75" cy="34" rx="4.5" ry="7.5" fill="${P.organHi}" opacity="0.75"/>
        <!-- Colon Frame -->
        <path d="M32,72 V48 Q50,44 68,48 V72" fill="none" stroke="${P.stroke}" stroke-width="4" stroke-linecap="round" opacity="0.28"/>
        <text x="50" y="94" text-anchor="middle" fill="${P.text}" font-size="2.8" font-weight="800">GI BLEED · EMPTYING · WBC · SPLEEN</text>`;
    }

    /* 8. BREAST, LYMPHATICS, ONCOLOGY PET & PITFALLS */
    else if (id === 'onco.slnb') {
      body = `
        <!-- Left: Breast SLNB | Right: Lower Limb Lymphoscintigraphy -->
        <rect x="8" y="14" width="40" height="72" rx="8" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.45" opacity="0.5"/>
        <rect x="52" y="14" width="40" height="72" rx="8" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.45" opacity="0.5"/>
        <!-- SLNB Injection + Track + Axillary Node -->
        <circle cx="24" cy="54" r="6" fill="${P.cold}" stroke="${P.hot}" stroke-width="1.2" stroke-dasharray="2 1.2"/>
        <path d="M24,48 Q28,40 34,30" fill="none" stroke="${P.organMed}" stroke-width="1.6" stroke-dasharray="2 1.2"/>
        <circle cx="34" cy="30" r="3.8" fill="${P.hot}" stroke="${P.hotCore}" stroke-width="0.5"/>
        ${idaEyes(24, 54, 1.5, 0.75, P.mode === 'gamma' ? '#0f172a' : '#fde047')}
        <!-- Lower Limb Lymphatics -->
        <path d="M66,84 L68,36 M80,84 L78,36" fill="none" stroke="${P.organMed}" stroke-width="1.3" opacity="0.8"/>
        <circle cx="68" cy="36" r="2.8" fill="${P.hot}"/><circle cx="78" cy="36" r="2.8" fill="${P.hot}"/>
        <circle cx="66" cy="84" r="2.6" fill="${P.hot}"/><circle cx="80" cy="84" r="2.6" fill="${P.hot}"/>
        <text x="28" y="21" text-anchor="middle" fill="${P.text}" font-size="2.7" font-weight="800">BREAST SLNB</text>
        <text x="72" y="21" text-anchor="middle" fill="${P.text}" font-size="2.7" font-weight="800">LIMB LYMPHO</text>`;
    } else if (id === 'onco.lymphoma') {
      body = `
        <!-- Left: Baseline Lymphoma | Right: Post-6 Cycles Chemo (CMR!) -->
        ${drawSkeletonFigure(28, P, { post: false, eyes: true })}
        <!-- Baseline Bulky Mediastinal + Neck + Abd Nodes -->
        <circle cx="24" cy="24" r="3.6" fill="${P.hot}" stroke="#fb7185" stroke-width="0.6"/>
        <ellipse cx="28" cy="34" rx="5.5" ry="6.5" fill="${P.hot}" stroke="#fb7185" stroke-width="0.6"/>
        <circle cx="28" cy="48" r="4.2" fill="${P.hot}" stroke="#fb7185" stroke-width="0.6"/>
        ${drawSkeletonFigure(72, P, { post: false, eyes: false })}
        <text x="28" y="96.5" text-anchor="middle" fill="#fda4af" font-size="2.9" font-weight="800">PRE-CHEMO (ACTIVE)</text>
        <text x="72" y="96.5" text-anchor="middle" fill="#6ee7b7" font-size="2.9" font-weight="800">POST-6 CYCLES (CMR!)</text>`;
    }

    /* 9. HEAD & NECK · VASCULAR */
    else if (id === 'hn.pet') {
      body = `
        <!-- Coronal MIP head-neck-chest -->
        <path d="M38,6 Q50,2 62,6 Q66,16 62,24 L58,30 L60,48 Q76,52 82,64 L84,92 L16,92 L18,64 Q24,52 40,48 L42,30 L38,24 Q34,16 38,6 Z" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.5" opacity="0.6"/>
        <ellipse cx="50" cy="13" rx="9.5" ry="8" fill="${P.organHi}" opacity="0.9"/>
        ${idaEyes(50, 12, 2.2, 1.0, P.eyeCol)}
        <!-- Tonsils / oropharynx faint -->
        <circle cx="46" cy="28" r="1.8" fill="${P.organMed}" opacity="0.7"/><circle cx="54" cy="28" r="1.8" fill="${P.organMed}" opacity="0.7"/>
        <!-- Larynx -->
        <rect x="47.5" y="38" width="5" height="7" rx="2" fill="${P.organDim}" stroke="${P.stroke}" stroke-width="0.35" opacity="0.85"/>
        <!-- Heart & mediastinum -->
        <ellipse cx="53" cy="72" rx="9" ry="8" fill="${P.organMed}" opacity="0.65"/>
        <text x="50" y="91.5" text-anchor="middle" fill="${P.text}" font-size="2.8" font-weight="800">18F-FDG PET/CT · HEAD &amp; NECK MIP</text>`;
    } else if (id === 'hn.dacryo') {
      body = `
        <!-- Face outline -->
        <path d="M18,14 Q50,4 82,14 Q88,50 72,82 Q50,94 28,82 Q12,50 18,14 Z" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.5" opacity="0.55"/>
        <!-- Eyes with tracer drop -->
        <ellipse cx="32" cy="26" rx="8" ry="4" fill="${P.organMed}" opacity="0.8"/>
        <ellipse cx="68" cy="26" rx="8" ry="4" fill="${P.organMed}" opacity="0.8"/>
        <circle cx="36" cy="27" r="2.2" fill="${P.hot}"/><circle cx="64" cy="27" r="2.2" fill="${P.hot}"/>
        <!-- Normal bilateral drainage: sac → NLD → nose -->
        <path d="M38,30 L41,42 L44,62 Q46,72 50,76" fill="none" stroke="${P.hot}" stroke-width="2" stroke-linecap="round" opacity="0.9"/>
        <path d="M62,30 L59,42 L56,62 Q54,72 50,76" fill="none" stroke="${P.hot}" stroke-width="2" stroke-linecap="round" opacity="0.9"/>
        <circle cx="41" cy="42" r="2.6" fill="${P.hot}" stroke="${P.hotCore}" stroke-width="0.4"/>
        <circle cx="59" cy="42" r="2.6" fill="${P.hot}" stroke="${P.hotCore}" stroke-width="0.4"/>
        <ellipse cx="50" cy="77" rx="6" ry="3" fill="${P.hot}" opacity="0.85"/>
        ${idaEyes(50, 52, 2.2, 1.0, P.eyeCol)}
        <text x="50" y="91.5" text-anchor="middle" fill="${P.text}" font-size="2.8" font-weight="800">NORMAL: BOTH DUCTS DRAIN TO NOSE ≤20 MIN</text>`;
    } else if (id === 'hn.vascular') {
      body = `
        <!-- Left: WBC anterior abdomen -->
        <path d="M10,16 Q28,12 46,16 L46,88 Q28,92 10,88 Z" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.45" opacity="0.5"/>
        <path d="M12,26 C14,20 28,20 30,28 C27,38 20,42 12,40 Z" fill="${P.organMed}" opacity="0.8"/>
        <ellipse cx="38" cy="32" rx="5" ry="7" fill="${P.hot}" opacity="0.9"/>
        <path d="M28,44 L28,66 M28,66 L22,84 M28,66 L34,84" fill="none" stroke="${P.organDim}" stroke-width="2.4" stroke-linecap="round" opacity="0.9"/>
        <rect x="18" y="56" width="4" height="22" rx="2" fill="${P.organDim}" opacity="0.6"/><rect x="34" y="56" width="4" height="22" rx="2" fill="${P.organDim}" opacity="0.6"/>
        ${idaEyes(21, 30, 2.0, 0.9, P.eyeCol)}
        <!-- Right: FDG coronal -->
        <path d="M54,16 Q72,12 90,16 L90,88 Q72,92 54,88 Z" fill="${P.body}" stroke="${P.bodyStroke}" stroke-width="0.45" opacity="0.5"/>
        <path d="M72,40 L72,66 M72,66 L66,84 M72,66 L78,84" fill="none" stroke="${P.organDim}" stroke-width="2.6" stroke-linecap="round" opacity="0.9"/>
        <ellipse cx="64" cy="34" rx="4.5" ry="5" fill="${P.organMed}" opacity="0.55"/><ellipse cx="80" cy="34" rx="4.5" ry="5" fill="${P.organMed}" opacity="0.55"/>
        <text x="28" y="96" text-anchor="middle" fill="${P.text}" font-size="2.6" font-weight="800">99mTc-HMPAO WBC</text>
        <text x="72" y="96" text-anchor="middle" fill="${P.text}" font-size="2.6" font-weight="800">18F-FDG PET</text>`;
    } else {
      /* onco.pitfalls */
      body = `
        ${drawSkeletonFigure(50, P, { post: false, eyes: true })}
        <!-- Physiological Brain & Heart & Bladder -->
        <ellipse cx="50" cy="12" rx="5.2" ry="5.6" fill="${P.hot}" opacity="0.88"/>
        <ellipse cx="53" cy="34" rx="3.4" ry="3.8" fill="${P.organHi}" opacity="0.78"/>
        <text x="50" y="96.5" text-anchor="middle" fill="${P.text}" font-size="2.9" font-weight="800">18F-FDG PET WHOLE-BODY MIP (CLICK PITFALLS)</text>`;
    }

    return P.mode === 'gamma' ? `${bg}<g filter="url(#nkRealSoft)">${body}</g>` : `${bg}${body}`;
  }

  /* ============================================================================
   * LESION / PATHOLOGY OVERLAY (Mode-aware: TEN / Real Clinical Film / Heatmap)
   * ============================================================================ */
  function renderLesionOverlay(lesion, view, mode) {
    if (!lesion || !view) return '';
    const pt = lesion.pin[view.id];
    if (!pt) return '';
    const [x, y] = pt;
    const isDarkGamma = mode === 'gamma' && isDarkRealFilm(view);
    const isLightGamma = mode === 'gamma' && !isDarkGamma;
    const isHeat = mode === 'heat';
    const hotC = isLightGamma ? '#090d16' : (isHeat || isDarkGamma ? '#fef08a' : '#fde047');
    const hotRim = isLightGamma ? '#dc2626' : (isHeat || isDarkGamma ? '#f97316' : '#fb7185');
    const coldC = isLightGamma ? '#ffffff' : '#050814';
    const id = lesion.id;

    let art = `<circle cx="${x}" cy="${y}" r="6.5" fill="${hotC}" stroke="${hotRim}" stroke-width="1.3" opacity="0.92"/>`;

    if (id === 'brain_death') {
      const coldFill = isGamma ? '#f8fafc' : '#050814';
      art = `<ellipse cx="28" cy="36" rx="14.5" ry="17.5" fill="${coldFill}" stroke="${hotRim}" stroke-width="0.8" stroke-dasharray="2 1.2"/>
        <ellipse cx="68" cy="46" rx="20.5" ry="25.5" fill="${coldFill}" stroke="${hotRim}" stroke-width="0.8" stroke-dasharray="2 1.2"/>
        <path d="M24,72 Q28,82 32,72" fill="none" stroke="${hotC}" stroke-width="3.4" stroke-linecap="round"/>
        <ellipse cx="28" cy="74" rx="4" ry="3" fill="${hotC}" stroke="${hotRim}" stroke-width="0.6"/>
        <text x="28" y="38" text-anchor="middle" fill="${hotRim}" font-size="2.6" font-weight="900">EMPTY SKULL</text>
        <text x="28" y="82" text-anchor="middle" fill="${hotRim}" font-size="2.4" font-weight="900">HOT NOSE</text>
        <text x="68" y="48" text-anchor="middle" fill="${hotRim}" font-size="2.6" font-weight="900">NO CBF</text>`;
    }
    if (id === 'cva_perfusion') {
      const coldFill = isGamma ? '#f8fafc' : '#050814';
      art = `<path d="M68,24 A20,25 0 0 1 88,46 L72,46 Z" fill="${coldFill}" stroke="${hotRim}" stroke-width="0.8" stroke-dasharray="2 1.2"/>
        <text x="80" y="40" text-anchor="middle" fill="${hotRim}" font-size="2.4" font-weight="900">MCA</text>`;
    }
    if (id === 'epiphora_block') {
      const coldFill = isGamma ? '#f8fafc' : '#050814';
      art = `<path d="M38,30 L41,42 L44,62 Q46,72 50,76" fill="none" stroke="${coldFill}" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="41" cy="42" r="4.2" fill="${hotC}" stroke="${hotRim}" stroke-width="1"/>
        <circle cx="36" cy="27" r="3.2" fill="${hotC}" stroke="${hotRim}" stroke-width="0.8"/>
        <text x="30" y="52" text-anchor="middle" fill="${hotRim}" font-size="2.5" font-weight="900">STUCK AT SAC</text>`;
    }

    if (id === 'bone_mets') {
      const pts = [[72,26],[72,34],[72,41],[67,30],[77,38],[68,49],[76,51],[28,32],[25,49]];
      art = pts.map(([px, py]) => `<circle cx="${px}" cy="${py}" r="2.6" fill="${hotC}" stroke="${hotRim}" stroke-width="0.7"/>`).join('');
    } else if (id === 'superscan') {
      art = `
        <rect x="25.5" y="21" width="5" height="31" rx="2" fill="${hotC}" stroke="${hotRim}" stroke-width="0.8"/>
        <rect x="69.5" y="21" width="5" height="31" rx="2" fill="${hotC}" stroke="${hotRim}" stroke-width="0.8"/>
        <text x="72" y="43" text-anchor="middle" fill="${hotRim}" font-size="2.6" font-weight="900">NO KIDNEYS!</text>`;
    } else if (id === 'rib_fx') {
      art = [30,34,38].map((ry, i) => `<circle cx="${20 - i * 0.4}" cy="${ry}" r="2.2" fill="${hotC}" stroke="${hotRim}" stroke-width="0.75"/>`).join('')
        + `<line x1="19.5" y1="28" x2="18.8" y2="41" stroke="${hotRim}" stroke-width="0.6" stroke-dasharray="1.5 1"/>`;
    } else if (id === 'osteomyelitis') {
      art = view.id === 'bone.3phase'
        ? [13, 45, 77].map(fx => `<circle cx="${fx}" cy="76" r="3.6" fill="${hotC}" stroke="${hotRim}" stroke-width="0.9"/>`).join('')
        : `<circle cx="${x}" cy="${y}" r="4.5" fill="${hotC}" stroke="${hotRim}" stroke-width="1"/>`;
    } else if (id === 'pji_vs_loosen') {
      art = `<path d="M22,36 C20,44 20,56 22,62 M38,36 C40,44 40,56 38,62" fill="none" stroke="${hotC}" stroke-width="3.2" stroke-linecap="round"/>
        <rect x="20" y="34" width="20" height="30" rx="5" fill="none" stroke="${hotRim}" stroke-width="1" stroke-dasharray="2 1.2"/>`;
    } else if (id === 'paget') {
      art = `<path d="M28,48 L37,48 C38,56 34,62 29,60 Z" fill="${hotC}" stroke="${hotRim}" stroke-width="1"/>`;
    } else if (id === 'graves') {
      art = `<path d="M44,44 L56,44 C64,28 76,36 76,55 C76,71 64,77 56,66 L44,66 C36,77 24,71 24,55 C24,36 36,28 44,44 Z" fill="${hotC}" stroke="${hotRim}" stroke-width="1.2" opacity="0.9"/>`;
    } else if (id === 'toxic_nodule') {
      art = `<path d="M45,46 L55,46 C62,32 72,38 72,54 C72,68 62,74 55,64 L45,64 C38,74 28,68 28,54 C28,38 38,32 45,46 Z" fill="${coldC}" opacity="0.82"/>
        <ellipse cx="36" cy="48" rx="6.5" ry="8.5" fill="${hotC}" stroke="${hotRim}" stroke-width="1.2"/>`;
    } else if (id === 'cold_nodule') {
      art = `<circle cx="64" cy="58" r="6.8" fill="${coldC}" stroke="${hotRim}" stroke-width="1.4" stroke-dasharray="2.2 1.2"/>`;
    } else if (id === 'thyroiditis') {
      art = `<path d="M45,46 L55,46 C62,32 72,38 72,54 C72,68 62,74 55,64 L45,64 C38,74 28,68 28,54 C28,38 38,32 45,46 Z" fill="${coldC}" stroke="${hotRim}" stroke-width="1.1" stroke-dasharray="2 1.5" opacity="0.92"/>
        <text x="50" y="57" text-anchor="middle" fill="${hotRim}" font-size="3.2" font-weight="900">NO UPTAKE</text>`;
    } else if (id === 'lingual_thyroid') {
      art = `<path d="M45,46 L55,46 C62,32 72,38 72,54 C72,68 62,74 55,64 L45,64 C38,74 28,68 28,54 C28,38 38,32 45,46 Z" fill="${coldC}" opacity="0.88"/>
        <circle cx="50" cy="22" r="6.2" fill="${hotC}" stroke="${hotRim}" stroke-width="1.2"/>`;
    } else if (id === 'mng') {
      art = `<circle cx="36" cy="46" r="4.5" fill="${hotC}" stroke="${hotRim}" stroke-width="0.9"/>
        <circle cx="62" cy="48" r="4.5" fill="${coldC}" stroke="${hotRim}" stroke-width="0.9"/>
        <circle cx="60" cy="61" r="4" fill="${hotC}" stroke="${hotRim}" stroke-width="0.9"/>`;
    } else if (id === 'rev_ischemia') {
      art = `<path d="M29,22 A9.5,9.5 0 0 1 28,37" fill="none" stroke="${coldC}" stroke-width="5.2"/>
        <circle cx="29" cy="29" r="5" fill="none" stroke="${hotRim}" stroke-width="1.1" stroke-dasharray="2 1"/>
        <text x="22" y="45" text-anchor="middle" fill="${hotRim}" font-size="2.6" font-weight="900">DEFECT → FILLS AT REST!</text>`;
    } else if (id === 'fixed_infarct') {
      art = `<circle cx="58" cy="29" r="4.5" fill="${coldC}" stroke="${hotRim}" stroke-width="1.1"/>
        <circle cx="58" cy="71" r="4.5" fill="${coldC}" stroke="${hotRim}" stroke-width="1.1"/>
        <text x="52" y="45" text-anchor="middle" fill="${hotRim}" font-size="2.6" font-weight="900">FIXED BOTH ROWS</text>`;
    } else if (id === 'pe_vq') {
      art = `<path d="M11,50 L21,54 L13,66 Z" fill="${coldC}" stroke="${hotRim}" stroke-width="1.2" stroke-dasharray="2 1"/>
        <text x="27" y="76" text-anchor="middle" fill="${hotRim}" font-size="2.7" font-weight="900">Q DEFECT · V NORMAL</text>`;
    } else if (id === 'copd_vq') {
      art = `<ellipse cx="36" cy="36" rx="4.8" ry="5.5" fill="${coldC}" stroke="${hotRim}" stroke-width="1"/>
        <ellipse cx="82" cy="36" rx="4.8" ry="5.5" fill="${coldC}" stroke="${hotRim}" stroke-width="1"/>`;
    } else if (id === 'cortical_scar') {
      art = `<path d="M26,29 L34,35 L25,40 Z" fill="${coldC}" stroke="${hotRim}" stroke-width="1.2"/>`;
    } else if (id === 'horseshoe') {
      art = `<path d="M36,62 Q50,74 64,62" fill="none" stroke="${hotC}" stroke-width="7.5" stroke-linecap="round"/>
        <path d="M36,62 Q50,74 64,62" fill="none" stroke="${hotRim}" stroke-width="1.1" stroke-dasharray="2 1.2"/>`;
    } else if (id === 'vur_reflux') {
      art = `<path d="M63,72 L70,72 L76,40 L82,66 L86,70" fill="none" stroke="${hotRim}" stroke-width="1.8"/>
        <circle cx="76" cy="40" r="2.8" fill="${hotC}" stroke="${hotRim}" stroke-width="0.9"/>`;
    } else if (id === 'parkinson_dlb') {
      art = `<ellipse cx="34" cy="54" rx="5.5" ry="7.5" fill="${coldC}" opacity="0.92"/>
        <ellipse cx="66" cy="54" rx="5.5" ry="7.5" fill="${coldC}" opacity="0.92"/>
        <circle cx="41" cy="40" r="3.4" fill="${hotC}" stroke="${hotRim}" stroke-width="1"/>
        <circle cx="59" cy="40" r="3.4" fill="${hotC}" stroke="${hotRim}" stroke-width="1"/>
        <text x="50" y="72" text-anchor="middle" fill="${hotRim}" font-size="3" font-weight="900">DOT / PERIOD SIGN</text>`;
    } else if (id === 'alzheimer') {
      art = `<path d="M18,50 C18,64 24,74 32,78" fill="none" stroke="${coldC}" stroke-width="7.5" stroke-linecap="round"/>
        <path d="M82,50 C82,64 76,74 68,78" fill="none" stroke="${coldC}" stroke-width="7.5" stroke-linecap="round"/>
        <circle cx="24" cy="60" r="5" fill="none" stroke="${hotRim}" stroke-width="1" stroke-dasharray="2 1"/>
        <circle cx="76" cy="60" r="5" fill="none" stroke="${hotRim}" stroke-width="1" stroke-dasharray="2 1"/>`;
    } else if (id === 'epilepsy_focus') {
      art = `<ellipse cx="76" cy="54" rx="5.5" ry="9" fill="${coldC}" stroke="${hotRim}" stroke-width="1.3" stroke-dasharray="2 1"/>`;
    } else if (id === 'acute_chole') {
      art = `<ellipse cx="34" cy="54" rx="6.2" ry="8.2" transform="rotate(-15 34 54)" fill="${coldC}" stroke="${hotRim}" stroke-width="1.3" stroke-dasharray="2 1.2"/>
        <text x="34" y="55" text-anchor="middle" fill="${hotRim}" font-size="2.5" font-weight="900">NO GB</text>`;
    } else if (id === 'lymphedema') {
      art = `<path d="M62,50 C60,64 60,76 64,84 L71,84 C73,74 73,62 71,50 Z" fill="${hotC}" stroke="${hotRim}" stroke-width="1" opacity="0.82"/>`;
    } else if (id === 'pitfall_bat') {
      art = `<ellipse cx="42" cy="26" rx="4.5" ry="2.6" fill="${hotC}" stroke="${hotRim}" stroke-width="0.9"/>
        <ellipse cx="58" cy="26" rx="4.5" ry="2.6" fill="${hotC}" stroke="${hotRim}" stroke-width="0.9"/>`;
    }

    return `<g class="nk-hot-pulse" pointer-events="none">${art}</g>`;
  }

  /* ============================================================================
   * ANATOMY VS PHYSIOLOGY — PAIRED ANATOMY SCHEMATIC (LEFT PANE)
   * ============================================================================ */
  function renderAnatomyCompare(v) {
    const sys = v.sys;
    let art = '';
    if (sys === 'bone') {
      art = `<rect x="8" y="6" width="84" height="88" rx="8" fill="#0d1118" stroke="#334155" stroke-width="0.6"/>
        <path d="M42,14 L43,46 Q50,51 57,46 L58,14 Z" fill="#cbd5e1" opacity="0.82"/>
        <path d="M41,86 L43,54 Q50,49 57,54 L59,86 Z" fill="#cbd5e1" opacity="0.82"/>
        <text x="50" y="91" text-anchor="middle" fill="#94a3b8" font-size="3" font-weight="700">XR: CORTEX LOOKS NORMAL EARLY!</text>`;
    } else if (sys === 'endo') {
      art = `<path d="M40,8 L60,8 L92,86 Q50,96 8,86 Z" fill="#141a24" stroke="#475569" stroke-width="0.6"/>
        <path d="M44,44 L56,44 C68,36 74,54 58,56 L42,56 C26,54 32,36 44,44 Z" fill="#475569" stroke="#94a3b8" stroke-width="0.6"/>
        <circle cx="62" cy="49" r="5" fill="#1e293b" stroke="#cbd5e1" stroke-width="0.6"/>
        <circle cx="50" cy="64" r="6.5" fill="#05070c" stroke="#64748b" stroke-width="0.6"/>
        <text x="50" y="91" text-anchor="middle" fill="#94a3b8" font-size="3" font-weight="700">US/CT: ANATOMY ONLY (HOT vs COLD?)</text>`;
    } else if (sys === 'cardiac') {
      art = `<ellipse cx="50" cy="48" rx="38" ry="34" fill="#141922" stroke="#475569" stroke-width="0.6"/>
        <circle cx="54" cy="50" r="17" fill="#475569" stroke="#cbd5e1" stroke-width="0.8"/>
        <circle cx="54" cy="50" r="10" fill="#94a3b8"/>
        <path d="M42,36 Q56,30 68,42" fill="none" stroke="#e2e8f0" stroke-width="1.6" stroke-dasharray="2 1.2"/>
        <text x="50" y="91" text-anchor="middle" fill="#94a3b8" font-size="3" font-weight="700">CCTA/ECHO: STRUCTURE & STENOSIS</text>`;
    } else if (sys === 'lung') {
      art = `<ellipse cx="50" cy="48" rx="40" ry="34" fill="#1e2430" stroke="#64748b" stroke-width="0.6"/>
        <ellipse cx="32" cy="48" rx="14" ry="20" fill="#05070c" stroke="#475569" stroke-width="0.5"/>
        <ellipse cx="68" cy="48" rx="14" ry="20" fill="#05070c" stroke="#475569" stroke-width="0.5"/>
        <path d="M50,36 L36,46 M50,36 L64,46" stroke="#e2e8f0" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="42" cy="42" r="2.2" fill="#0f172a"/>
        <text x="50" y="91" text-anchor="middle" fill="#94a3b8" font-size="3" font-weight="700">CTPA / CT CHEST: ANATOMY + CONTRAST</text>`;
    } else if (sys === 'renal') {
      art = `<path d="M40,8 L60,8 L92,86 Q50,96 8,86 Z" fill="#141a24" stroke="#475569" stroke-width="0.6"/>
        <ellipse cx="50" cy="52" rx="26" ry="15" fill="#475569" stroke="#94a3b8" stroke-width="0.6"/>
        <ellipse cx="50" cy="52" rx="13" ry="8" fill="#090c12" stroke="#cbd5e1" stroke-width="0.6"/>
        <text x="50" y="91" text-anchor="middle" fill="#94a3b8" font-size="3" font-weight="700">US: DILATED PELVIS (OBSTRUCTED?)</text>`;
    } else if (sys === 'brain') {
      art = `<ellipse cx="50" cy="48" rx="34" ry="38" fill="#475569" stroke="#e2e8f0" stroke-width="1"/>
        <ellipse cx="50" cy="48" rx="28" ry="32" fill="#334155"/>
        <line x1="50" y1="14" x2="50" y2="82" stroke="#94a3b8" stroke-width="0.7"/>
        <path d="M47,36 Q40,34 42,48 Q40,60 47,62 Z M53,36 Q60,34 58,48 Q60,60 53,62 Z" fill="#090c12"/>
        <text x="50" y="93" text-anchor="middle" fill="#94a3b8" font-size="3" font-weight="700">MRI BRAIN: NORMAL IN EARLY PD/AD!</text>`;
    } else if (sys === 'gi') {
      art = `<ellipse cx="50" cy="48" rx="40" ry="34" fill="#1e2430" stroke="#64748b" stroke-width="0.6"/>
        <path d="M22,42 C24,26 48,26 52,38 C46,50 32,54 22,50 Z" fill="#64748b"/>
        <ellipse cx="36" cy="52" rx="6" ry="4" fill="#090c12" stroke="#cbd5e1" stroke-width="0.7"/>
        <circle cx="36" cy="52" r="2" fill="#f8fafc"/>
        <text x="50" y="91" text-anchor="middle" fill="#94a3b8" font-size="3" font-weight="700">US/CT: STONE / FLUID (ACTIVE LEAK?)</text>`;
    } else if (sys === 'hn') {
      art = `<ellipse cx="50" cy="46" rx="36" ry="34" fill="#1e2430" stroke="#64748b" stroke-width="0.6"/>
        <rect x="44" y="30" width="12" height="30" rx="4" fill="#334155" stroke="#94a3b8" stroke-width="0.6"/>
        <ellipse cx="32" cy="44" rx="6" ry="5" fill="#64748b" stroke="#cbd5e1" stroke-width="0.6"/>
        <path d="M47,40 Q50,46 53,40" fill="none" stroke="#e2e8f0" stroke-width="1"/>
        <text x="50" y="91" text-anchor="middle" fill="#94a3b8" font-size="3" font-weight="700">CT/US: SIZE ONLY (ACTIVE? WHERE IS PRIMARY?)</text>`;
    } else {
      art = `<ellipse cx="50" cy="48" rx="40" ry="34" fill="#1e2430" stroke="#64748b" stroke-width="0.6"/>
        <ellipse cx="50" cy="46" rx="14" ry="12" fill="#64748b" stroke="#cbd5e1" stroke-width="0.7"/>
        <text x="50" y="91" text-anchor="middle" fill="#94a3b8" font-size="3" font-weight="700">CT: RESIDUAL MASS (VIABLE OR SCAR?)</text>`;
    }
    return `<svg viewBox="0 0 100 100" style="width:100%;max-height:300px;display:block" aria-hidden="true">${art}</svg>`;
  }

  /* Structure Hover Tooltips */
  const STRUCT_NOTES = {
    'Cranium & Facial bones': 'จับ 99mTc-MDP สม่ำเสมอตามปกติ · ถ้าเข้มจัดและขยายโตสงสัย Paget’s disease หรือ Mets',
    'Sternum & Sternoclavicular jx': 'ข้อต่อ SC มักจับเข้มเล็กน้อยในผู้ใหญ่ (Degenerative) และเป็นตำแหน่งคลาสสิกของ SAPHO syndrome',
    'Thoracolumbar Spine (Post)': 'เห็นชัดกว่าในภาพ Posterior · ตำแหน่งพบบ่อยที่สุดของ Bone Metastases (Axial skeleton)',
    'Sacroiliac (SI) Joints': 'จุดอ้างอิงความเข้มกระดูกปกติ · Sacroiliitis จะจับเข้มผิดปกติสองข้าง',
    'Kidneys (Excretion)': '99mTc-MDP ขับออกทางไต — หาก “ไม่เห็นไตเลย” ร่วมกับกระดูกเข้มจัด = Superscan!',
    'Urinary Bladder (Hot)': 'จุดรวมรังสีที่ขับออกทางปัสสาวะ ต้องให้ผู้ป่วยปัสสาวะก่อนถ่ายเพื่อไม่ให้บังกระดูกเชิงกราน',
    'Distal Femoral & Prox Tibial Physes': 'แผ่นการเจริญเติบโต (Epiphyseal growth plates) ในเด็กจับ MDP เข้มมากสมมาตรเป็นปกติ!',
    'Salivary Glands (Parotid/Submandibular)': 'จับ 99mTcO4⁻ เป็นปกติ · ใน Graves’ disease ต่อมน้ำลายจะจางลงเพราะไทรอยด์แย่งจับไปหมด',
    'Right Thyroid Lobe': 'ปกติสมมาตรกับกลีบซ้าย · ใช้เปรียบเทียบ Hot vs Cold nodule',
    'Suprasternal Notch Marker (SSN)': 'จุดมาร์กอ้างอิงทางกายวิภาค เพื่อเช็กว่ามี Retrosternal goitre ยื่นลงทรวงอกหรือไม่',
    'Early Heart/Mediastinum FOV': 'ภาพ 10 นาทีของ Parathyroid SestaMIBI ต้องคลุมทรวงอกเสมอเพื่อไม่ให้พลาด Ectopic Adenoma ใน AP-Window!',
    'Short Axis (SA) — Stress': 'ภาพตัดขวางรูปโดนัท: ด้านบน Anterior, ล่าง Inferior, ซ้าย Septal, ขวา Lateral',
    'LV Time-Volume Curve': 'ใช้คำนวณ LVEF จาก (ED − ES) / (ED − Bkg) × 100% · ค่าปกติ >55%',
    'Right Lung Perfusion (Q)': 'สะท้อนการไหลเวียนเลือดจาก 99mTc-MAA (40 µm) · ถ้าแหว่งเป็นสามเหลี่ยมแต่ V ปกติ = PE!',
    'Left Kidney Cortex (Post View = Left)': 'ในภาพ Posterior ไตซ้ายจะอยู่ด้านซ้ายมือของผู้ดู (ต่างจากภาพ Anterior!)',
    'Normal Curve (Peak 3–5m, Rapid Washout)': 'เฟส 1 Flow → เฟส 2 Uptake พีคที่ 3–5 นาที → เฟส 3 ขับออกเร็ว T½ < 10–15 นาที',
    'True PUJ Obstruction (Rising/Plateau)': 'กราฟไม่ลดลงแม้ฉีด Furosemide (Lasix) → ยืนยันการอุดกั้นจริงที่ต้องผ่าตัด Pyeloplasty',
    'Saggy Extrarenal Pelvis (Drops post-Lasix)': 'คั่งตอนแรกแต่ดิ่งลงเร็วหลังฉีด Lasix → ไม่อุดกั้น ไม่ต้องผ่าตัด!',
    'Right Putamen (Comma Tail)': 'ส่วนหางของลูกน้ำบน DaTscan — หายไปก่อนใน Parkinson’s Disease & DLB จนเหลือแต่จุด (Dot sign)!',
    'Gallbladder (Visualized <60m)': 'ต้องเห็นภายใน 60 นาทีบน HIDA · ถ้าไม่เห็นเลย = Acute Cholecystitis (Cystic duct อุดตัน)',
    'Stomach (Physiological Uptake)': 'ใน Meckel’s scan จุด Ectopic gastric mucosa ที่ RLQ ต้องโผล่พร้อมกระเพาะอาหาร!',
    'Axillary Sentinel Lymph Node': 'ต่อมน้ำเหลืองด่านแรกที่รับน้ำเหลืองจากก้อนมะเร็ง — ใช้ Gamma probe หาในห้องผ่าตัด',
    'Larynx / Vocal Cords': 'Pitfall ยอดฮิตบน FDG PET: ถ้าผู้ป่วยพูดคุยระหว่างรอถ่าย 60 นาที สายเสียงจะร้อนหลอกตา!'
  };

  function getStructTip(item) {
    if (!item) return '';
    return STRUCT_NOTES[item.name] || item.tip || 'โครงสร้างและจุดอ้างอิงสำคัญในการแปลผลภาพเวชศาสตร์นิวเคลียร์';
  }

  window.NUKIE_ART = {
    idaEyes,
    isDarkRealFilm,
    renderNukieEmblem,
    renderSystemHero,
    renderScoutInset,
    renderViewScan,
    renderLesionOverlay,
    renderAnatomyCompare,
    getStructTip
  };
})();
