/* Doctor Mode — Parts 2–5 Art Extension (Heme/ID · Cardio/Resp · GI/Renal · Peds)
   Lineless translucent TAN / Monument Valley 2D vector art. Wraps window.DOCTOR_MODE_ART:
   new artKeys are drawn here, everything else falls through to the original engine. */
(function () {
  'use strict';

  const BASE = window.DOCTOR_MODE_ART || {};
  const P25_KEYS = new Set(['cirrhosis', 'itp', 'hydro']);

  /* ---------- Palette (clinical skin tones) ---------- */
  const SKIN = {
    normal:   ['#fce5d4', '#e9c2a6', '#d9a98b'],
    pale:     ['#faf0ea', '#ecdcd3', '#dcc6bb'],
    jaundice: ['#f8e6a6', '#e9c96f', '#cfa648'],
    baby:     ['#fde9da', '#f1cdb4', '#e2b597']
  };

  function theme(isDark) {
    return {
      bg: isDark ? '#11182c' : '#f3efe9',
      bgBody: isDark ? '#0e1528' : '#f7f4ef',
      glassL: isDark ? 'rgba(186,230,253,0.18)' : 'rgba(255,255,255,0.86)',
      glassR: isDark ? 'rgba(56,189,248,0.10)' : 'rgba(203,213,225,0.50)',
      glassHi: isDark ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.75)',
      organIdle: isDark ? 'rgba(248,250,252,0.22)' : 'rgba(100,116,139,0.18)',
      organLine: isDark ? 'rgba(248,250,252,0.42)' : 'rgba(100,116,139,0.38)',
      glassLine: isDark ? '#67e8f9' : '#94a3b8',
      hair: isDark ? '#38bdf8' : '#334155',
      hairOp: isDark ? 0.42 : 0.86,
      ink: '#0f172a',
      shade: isDark ? 0.16 : 0.07
    };
  }

  /* Gradient defs for a skin palette: lit (top-left) → shadow (bottom-right) */
  function skinDefs(uid, pal) {
    return `
      <linearGradient id="sk-${uid}" x1="0.15" y1="0" x2="0.85" y2="1">
        <stop offset="0%" stop-color="${pal[0]}"/>
        <stop offset="70%" stop-color="${pal[1]}"/>
        <stop offset="100%" stop-color="${pal[2]}"/>
      </linearGradient>
      <radialGradient id="hl-${uid}" cx="35%" cy="28%" r="55%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
      </radialGradient>
      <filter id="gl-${uid}" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="3.2" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="soft-${uid}" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="1.1"/>
      </filter>`;
  }

  /* Lineless 3-face isometric TAN pedestal (light top, lit left, shaded right) + accent rim plate */
  function pedestal(accent, isDark) {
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

  /* Height scale: soft translucent rails + tick rungs, NO numerals inside the art */
  function heightScale(isDark, toddler) {
    const minor = isDark ? 'rgba(148,163,184,0.20)' : 'rgba(30,41,59,0.12)';
    const major = isDark ? 'rgba(226,232,240,0.34)' : 'rgba(15,23,42,0.26)';
    const rail = isDark ? 'rgba(125,211,252,0.07)' : 'rgba(148,163,184,0.12)';
    let g = `<rect x="14" y="12" width="9" height="226" rx="4.5" fill="${rail}"/>
             <rect x="177" y="12" width="9" height="226" rx="4.5" fill="${rail}"/>`;
    for (let i = 0, y = 18; y <= 226; i++, y += 17) {
      const maj = i % 2 === 0;
      g += `<rect x="${maj ? 14 : 18}" y="${y - (maj ? 0.6 : 0.35)}" width="${maj ? 172 : 164}" height="${maj ? 1.2 : 0.7}" fill="${maj ? major : minor}"/>`;
    }
    return g;
  }

  function winks() {
    return `
      <g class="dm-winks" aria-hidden="true">
        <path class="dm-wink" d="M44,58 l1.6,4.2 l4.2,1.6 l-4.2,1.6 l-1.6,4.2 l-1.6,-4.2 l-4.2,-1.6 l4.2,-1.6 Z" fill="#fde047" style="animation-delay:0s"/>
        <path class="dm-wink" d="M156,64 l1.5,3.9 l3.9,1.5 l-3.9,1.5 l-1.5,3.9 l-1.5,-3.9 l-3.9,-1.5 l3.9,-1.5 Z" fill="#5eead4" style="animation-delay:1.1s"/>
        <path class="dm-wink" d="M38,142 l1.4,3.6 l3.6,1.4 l-3.6,1.4 l-1.4,3.6 l-1.4,-3.6 l-3.6,-1.4 l3.6,-1.4 Z" fill="#f472b6" style="animation-delay:2.2s"/>
        <path class="dm-wink" d="M162,150 l1.5,3.8 l3.8,1.5 l-3.8,1.5 l-1.5,3.8 l-1.5,-3.8 l-3.8,-1.5 l3.8,-1.5 Z" fill="#a78bfa" style="animation-delay:3.1s"/>
        <path class="dm-wink" d="M52,204 l1.2,3.1 l3.1,1.2 l-3.1,1.2 l-1.2,3.1 l-1.2,-3.1 l-3.1,-1.2 l3.1,-1.2 Z" fill="#38bdf8" style="animation-delay:1.8s"/>
        <circle class="dm-wink" cx="150" cy="208" r="1.9" fill="#fde047" style="animation-delay:2.7s"/>
      </g>`;
  }

  /* Spider angioma: central arteriole + radiating legs (fine, no outline) */
  function spider(x, y, s) {
    s = s || 1;
    let legs = '';
    for (let a = 0; a < 6; a++) {
      const r = (a * 60 + 15) * Math.PI / 180;
      const x2 = x + Math.cos(r) * 4.2 * s, y2 = y + Math.sin(r) * 4.2 * s;
      legs += `<path d="M${x},${y} Q${(x + x2) / 2 + 0.8 * s},${(y + y2) / 2 - 0.6 * s} ${x2.toFixed(1)},${y2.toFixed(1)}" stroke="#ef4444" stroke-width="${0.55 * s}" fill="none" stroke-linecap="round" opacity="0.85"/>`;
    }
    return `<g>${legs}<circle cx="${x}" cy="${y}" r="${1.5 * s}" fill="#dc2626"/></g>`;
  }

  /* Petechiae scatter: deterministic pseudo-random pinpoint dots */
  function petechiae(cx, cy, w, h, n, seed, r) {
    let s = seed || 7, out = '';
    const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    for (let i = 0; i < n; i++) {
      const x = cx + (rnd() - 0.5) * w, y = cy + (rnd() - 0.5) * h;
      const col = rnd() > 0.45 ? '#c0262f' : '#8b1a2b';
      out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${((r || 0.9) * (0.75 + rnd() * 0.5)).toFixed(2)}" fill="${col}" opacity="${(0.7 + rnd() * 0.3).toFixed(2)}"/>`;
    }
    return out;
  }

  /* Ecchymosis: layered translucent plates — purple core, violet rim, yellow-green healing edge */
  function bruise(x, y, rx, ry, rot) {
    return `<g transform="rotate(${rot || 0} ${x} ${y})">
      <ellipse cx="${x + 1}" cy="${y + 0.6}" rx="${rx * 1.18}" ry="${ry * 1.2}" fill="#a3a84a" opacity="0.28"/>
      <ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#7c3aed" opacity="0.42"/>
      <ellipse cx="${x - 0.6}" cy="${y - 0.3}" rx="${rx * 0.62}" ry="${ry * 0.6}" fill="#4c1d95" opacity="0.5"/>
    </g>`;
  }

  /* Capsule limb from (x1,y1) to (x2,y2): lit core + shadow side, no outlines */
  let CUR_DARK = false;
  /* Flat line limbs exactly like the original engine: lighter left side, darker right side */
  function limb(x1, y1, x2, y2, w) {
    const left = x2 < 100 || (x2 === 100 && x1 < 100);
    const col = left ? (CUR_DARK ? '#cbd5e1' : '#64748b') : (CUR_DARK ? '#94a3b8' : '#475569');
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  }

  /* ======================= ID PORTRAITS (160×200) ======================= */

  function shoulders(t, accent) {
    return `
      <path d="M22,200 L44,140 Q80,128 116,140 L138,200 Z" fill="${t.glassL}"/>
      <path d="M80,133 Q100,134 116,140 L138,200 L80,200 Z" fill="${t.glassR}"/>
      <path d="M44,140 Q80,128 116,140 L114,146 Q80,135 46,146 Z" fill="${t.glassHi}"/>
      <path d="M68,136 L80,152 L92,136 Z" fill="${accent}" opacity="0.18"/>`;
  }

  function portraitCirrhosis(card, isDark, uid) {
    const t = theme(isDark);
    const pal = SKIN.jaundice;
    return `
      <svg viewBox="0 0 160 200" class="dm-svg" aria-hidden="true">
        <defs>${skinDefs(uid, pal)}</defs>
        <rect width="160" height="200" fill="${t.bg}"/>
        <polygon points="80,0 150,200 10,200" fill="${card.accent}" opacity="${isDark ? 0.09 : 0.06}"/>
        ${shoulders(t, card.accent)}
        <rect x="65" y="104" width="30" height="36" rx="12" fill="url(#sk-${uid})"/>
        <rect x="80" y="104" width="15" height="36" rx="6" fill="#7c5a46" opacity="0.08"/>
        ${spider(72, 124, 0.95)}
        ${spider(86, 131, 0.8)}

        <!-- parotid swelling: soft lobes in front of the ears widen the jaw -->
        <ellipse cx="51.5" cy="77" rx="4.5" ry="7" fill="${pal[1]}"/>
        <ellipse cx="108.5" cy="77" rx="4.5" ry="7" fill="${pal[2]}"/>
        <ellipse cx="56" cy="94" rx="8" ry="10.5" fill="url(#sk-${uid})"/>
        <ellipse cx="104" cy="94" rx="8" ry="10.5" fill="url(#sk-${uid})"/>
        <ellipse cx="106" cy="96" rx="5.5" ry="8" fill="#7c5a46" opacity="0.08"/>

        <ellipse cx="80" cy="77" rx="32" ry="33" fill="url(#sk-${uid})"/>
        <path d="M80,42 A30,34 0 0 1 80,110 Z" fill="#7c5a46" opacity="${t.shade}"/>
        <ellipse cx="72" cy="60" rx="18" ry="14" fill="url(#hl-${uid})"/>

        <!-- thinning grey hair (receding) -->
        <path d="M52,62 C52,40 66,36 80,36 C94,36 108,40 108,62 C102,50 94,47 88,50 C84,46 76,46 72,50 C66,47 58,50 52,62 Z" fill="#9aa3ad" opacity="0.78"/>
        <path d="M80,36 C94,36 108,40 108,62 C102,50 94,47 88,50 C86,45 82,43 80,43 Z" fill="#6b7480" opacity="0.35"/>

        <!-- under-eye shadow -->
        <ellipse cx="66" cy="81" rx="7" ry="2.6" fill="#8a6a3a" opacity="0.18"/>
        <ellipse cx="94" cy="81" rx="7" ry="2.6" fill="#8a6a3a" opacity="0.18"/>

        <!-- SCLERAL ICTERUS: dot eyes sitting on a soft yellow tint plate -->
        <ellipse cx="66" cy="75" rx="7.5" ry="4.6" fill="#f3c623" opacity="0.55"/>
        <ellipse cx="94" cy="75" rx="7.5" ry="4.6" fill="#f3c623" opacity="0.55"/>
        <circle cx="66" cy="75" r="3.1" fill="#0f172a"/>
        <circle cx="94" cy="75" r="3.1" fill="#0f172a"/>

        ${spider(101, 92, 0.85)}
        <ellipse cx="58" cy="88" rx="7" ry="4" fill="#fb923c" opacity="0.28"/>
        <ellipse cx="102" cy="86" rx="7" ry="4" fill="#fb923c" opacity="0.22"/>
        <path d="M75,99 Q80,97.5 85,99" stroke="#8a5a40" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      </svg>`;
  }

  function portraitITP(card, isDark, uid) {
    const t = theme(isDark);
    const pal = SKIN.pale;
    return `
      <svg viewBox="0 0 160 200" class="dm-svg" aria-hidden="true">
        <defs>${skinDefs(uid, pal)}</defs>
        <rect width="160" height="200" fill="${t.bg}"/>
        <polygon points="80,0 150,200 10,200" fill="${card.accent}" opacity="${isDark ? 0.09 : 0.06}"/>

        <!-- long hair back layer -->
        <path d="M44,74 C40,40 60,32 80,32 C100,32 120,40 116,74 L120,130 C108,136 96,134 92,128 L68,128 C64,134 52,136 40,130 Z" fill="${t.hair}" opacity="${t.hairOp * 0.9}"/>
        ${shoulders(t, card.accent)}
        <rect x="67" y="104" width="26" height="34" rx="11" fill="url(#sk-${uid})"/>
        <rect x="80" y="104" width="13" height="34" rx="6" fill="#7c5a46" opacity="0.07"/>

        <ellipse cx="80" cy="77" rx="31" ry="32" fill="url(#sk-${uid})"/>
        <path d="M80,43 A29,33 0 0 1 80,109 Z" fill="#7c5a46" opacity="${t.shade}"/>
        <ellipse cx="72" cy="60" rx="18" ry="14" fill="url(#hl-${uid})"/>

        <!-- fringe -->
        <path d="M51,70 C50,44 64,36 80,36 C96,36 110,44 109,70 C104,56 96,50 86,52 C80,50 70,52 62,58 C57,61 53,65 51,70 Z" fill="${t.hair}" opacity="${t.hairOp}"/>

        <circle cx="66" cy="75" r="3.1" fill="#0f172a"/>
        <circle cx="94" cy="75" r="3.1" fill="#0f172a"/>

        <ellipse cx="57" cy="85" rx="7" ry="4" fill="#fb7185" opacity="0.22"/>
        <ellipse cx="103" cy="85" rx="7" ry="4" fill="#fb7185" opacity="0.22"/>
        <!-- epistaxis drip -->
        <path d="M80,84 C78.4,88 77.6,90 78.4,92 C79.2,93.6 81.2,93.2 81.4,91.4 C81.6,89.4 80.8,87 80,84 Z" fill="#c0262f"/>
        <!-- PETECHIAE: 3 bold dots on each cheek -->
        <g fill="#c0262f"><circle cx="54" cy="88" r="2.3"/><circle cx="61" cy="92" r="2"/><circle cx="56" cy="96" r="1.8"/>
          <circle cx="106" cy="88" r="2.3"/><circle cx="99" cy="92" r="2"/><circle cx="104" cy="96" r="1.8"/></g>
        <!-- mucosal bleeding: a single blood drop at the mouth -->
        <path d="M80,96 C77.2,100.6 75.8,103 76.4,105.4 C77,107.8 79,108.8 80,108.8 C81,108.8 83,107.8 83.6,105.4 C84.2,103 82.8,100.6 80,96 Z" fill="#c0262f"/>
        <ellipse cx="78.6" cy="104" rx="1.1" ry="1.8" fill="#ffffff" opacity="0.45"/>
      </svg>`;
  }

  function portraitHydro(card, isDark, uid) {
    const t = theme(isDark);
    const pal = SKIN.baby;
    return `
      <svg viewBox="0 0 160 200" class="dm-svg" aria-hidden="true">
        <defs>${skinDefs(uid, pal)}
                  </defs>
        <rect width="160" height="200" fill="${t.bg}"/>
        <polygon points="80,0 150,200 10,200" fill="${card.accent}" opacity="${isDark ? 0.09 : 0.06}"/>

        <!-- small toddler shoulders -->
        <path d="M34,200 L50,162 Q80,152 110,162 L126,200 Z" fill="${t.glassL}"/>
        <path d="M80,156 Q98,157 110,162 L126,200 L80,200 Z" fill="${t.glassR}"/>
        <path d="M50,162 Q80,152 110,162 L109,167 Q80,158 51,167 Z" fill="${t.glassHi}"/>
        <rect x="70" y="134" width="20" height="24" rx="9" fill="url(#sk-${uid})"/>

        <!-- MACROCEPHALY: oversized cranium, face crowded into the lower third -->
        <ellipse cx="80" cy="80" rx="55" ry="58" fill="url(#sk-${uid})"/>
        <path d="M80,22 A55,58 0 0 1 80,138 Z" fill="#7c5a46" opacity="${t.shade}"/>
        <!-- bulging anterior fontanelle -->
        <ellipse cx="80" cy="27" rx="14" ry="5.5" fill="#ffffff" opacity="0.35"/>
        <!-- frontal bossing: lit dome + soft shelf above the brows -->
        <ellipse cx="78" cy="64" rx="36" ry="26" fill="url(#hl-${uid})"/>
        <ellipse cx="80" cy="96" rx="32" ry="5" fill="#7c5a46" opacity="0.08"/>

        <!-- dilated scalp veins -->
        <g fill="none" stroke="#5b7fc9" stroke-linecap="round" opacity="0.5">
          <path d="M42,64 C48,56 45,48 53,40 C58,35 56,30 62,26" stroke-width="1.4"/>
          <path d="M118,66 C112,58 116,50 108,42 C103,37 106,32 100,27" stroke-width="1.4"/>
          <path d="M58,84 C62,76 58,70 64,64" stroke-width="1"/>
          <path d="M102,82 C99,74 103,69 97,62" stroke-width="1"/>
        </g>
        <path d="M70,24 Q74,18 80,22 Q86,17 90,24" fill="none" stroke="${t.hair}" stroke-opacity="${t.hairOp * 0.7}" stroke-width="1.4" stroke-linecap="round"/>

        <!-- SUNSET EYES: dot eyes sunk to the bottom of a pale lid plate -->
        <ellipse cx="67" cy="111" rx="7" ry="6" fill="#ffffff" opacity="0.55"/>
        <ellipse cx="93" cy="111" rx="7" ry="6" fill="#ffffff" opacity="0.55"/>
        <circle cx="67" cy="115" r="3.3" fill="#0f172a"/>
        <circle cx="93" cy="115" r="3.3" fill="#0f172a"/>

        <path d="M74.5,128.5 Q80,132 85.5,128.5" stroke="#b5654f" stroke-width="1.7" fill="none" stroke-linecap="round"/>
        <ellipse cx="57" cy="123" rx="5.5" ry="3.2" fill="#fb7185" opacity="0.18"/>
        <ellipse cx="103" cy="123" rx="5.5" ry="3.2" fill="#fb7185" opacity="0.18"/>
      </svg>`;
  }

  /* ======================= FULL BODY (200×270) ======================= */

  function frame(card, isDark, uid, mini, pal, inner, toddler) {
    const t = theme(isDark);
    return `
      <svg viewBox="${mini ? '26 30 148 242' : '0 0 200 274'}" class="dm-svg" aria-hidden="true">
        <defs>${skinDefs(uid, pal)}</defs>
        ${mini ? '' : `<rect width="200" height="274" fill="${t.bgBody}"/>${BASE.heightChartSVG ? BASE.heightChartSVG(isDark, !!toddler) : heightScale(isDark, toddler)}`}
        ${BASE.idaPedestalSVG ? BASE.idaPedestalSVG(card.accent, isDark) : pedestal(card.accent, isDark)}
        ${winks()}
        <g class="dm-float">${inner}</g>
      </svg>`;
  }

  function organ(active, col, uid, d, t, extra) {
    return active
      ? `<path d="${d}" fill="${col}" fill-opacity="0.9" stroke="#ffffff" stroke-width="0.9" filter="url(#gl-${uid})" class="dm-pulse" ${extra || ''}/>`
      : `<path d="${d}" fill="${t.organIdle}" stroke="${t.organLine}" stroke-width="0.7" ${extra || ''}/>`;
  }

  /* Adult glass torso + idle organs (lungs, heart, kidneys) shared by adult cards */
  function adultTorso(t, w) {
    w = w || 32;
    return `
      <polygon points="100,90 ${100 + w},188 ${100 - w},188" fill="${t.glassL}" stroke="${t.glassLine}" stroke-opacity="0.45" stroke-width="1.2"/>
      <polygon points="100,90 ${100 + w},188 100,188" fill="${t.glassR}"/>
            <path d="M97,114 C88,113 82,122 83,134 C84,139 92,138 97,134 Z" fill="${t.organIdle}" stroke="${t.organLine}" stroke-width="0.7"/>
      <path d="M103,114 C112,113 118,122 117,134 C116,139 108,138 103,134 Z" fill="${t.organIdle}" stroke="${t.organLine}" stroke-width="0.7"/>
      <path d="M101,123 C100,119 94,120 95,126 C96,132 102,136 104,138 C107,135 110,130 109,125 C108,120 102,120 101,123 Z" fill="${t.organIdle}" stroke="${t.organLine}" stroke-width="0.7"/>`;
  }

  function adultHead(t, uid, opts) {
    const o = opts || {};
    return `<g transform="translate(100,90) scale(1.2) translate(-100,-90)">
      <rect x="95" y="80" width="10" height="14" rx="4" fill="url(#sk-${uid})"/>
      <ellipse cx="100" cy="68" rx="16.5" ry="17.5" fill="url(#sk-${uid})" stroke="${t.glassLine}" stroke-opacity="0.4" stroke-width="0.8"/>
      <ellipse cx="90.5" cy="74.5" rx="3.2" ry="2" fill="#fb7185" opacity="0.3"/>
      <ellipse cx="109.5" cy="74.5" rx="3.2" ry="2" fill="#fb7185" opacity="0.3"/>
      ${o.hair || ''}
      ${o.sclera ? `<ellipse cx="94" cy="69" rx="3.4" ry="2.3" fill="${o.sclera}" opacity="0.55"/><ellipse cx="106" cy="69" rx="3.4" ry="2.3" fill="${o.sclera}" opacity="0.55"/>` : ''}
      <circle cx="94" cy="69.2" r="1.6" fill="${t.ink}"/>
      <circle cx="106" cy="69.2" r="1.6" fill="${t.ink}"/>
      ${o.face || ''}</g>`;
  }

  function bodyCirrhosis(card, isDark, uid, mini) {
    const t = theme(isDark);
    const pal = SKIN.jaundice;
    const inner = `
      <!-- thin wasted legs -->
      ${limb(91, 186, 90, 236, 4.2)}
      ${limb(109, 186, 110, 236, 4.2)}
      <!-- wasted arms -->
      ${limb(74, 112, 58, 154, 3.6)}
      ${limb(126, 112, 142, 154, 3.6)}
      <!-- PALMAR ERYTHEMA -->
      <circle cx="58" cy="156" r="3.6" fill="#e8546b"/>
      <circle cx="142" cy="156" r="3.6" fill="#e8546b"/>

      ${adultTorso(t, 30)}
      ${spider(91, 107, 0.7)}${spider(109, 104, 0.6)}

      <!-- shrunken nodular cirrhotic liver (glow) -->
      ${organ(true, '#b45309', uid, 'M83,141 Q92,136 103,140 Q100,147 94,149 Q86,150 83,146 Z', t)}
      <g fill="#fcd34d" opacity="0.6"><circle cx="88" cy="143" r="1.3"/><circle cx="93" cy="141.5" r="1.1"/><circle cx="97" cy="144" r="1.2"/><circle cx="90" cy="146.5" r="1"/></g>
      <!-- congestive splenomegaly (portal HT) -->
      <ellipse cx="117" cy="143" rx="7.5" ry="5.2" fill="#8b5cf6" opacity="0.55"/>

      <!-- MARKED ASCITES: tense round belly with straw-coloured fluid plates -->
      <ellipse cx="100" cy="166" rx="33" ry="25" fill="${t.glassL}" stroke="${t.glassLine}" stroke-opacity="0.45" stroke-width="1.2"/>
      <path d="M100,141 A33,25 0 0 1 100,191 Z" fill="${t.glassR}"/>
      <ellipse cx="100" cy="172" rx="29" ry="17" fill="#f2cf73" opacity="0.30"/>
      <path d="M72,170 Q86,165 100,170 T128,170 L128,173 Q114,168 100,173 T72,173 Z" fill="#fff7d6" opacity="0.55">
        <animateTransform attributeName="transform" type="translate" values="0 0;0 -1.2;0 0" dur="5.5s" repeatCount="indefinite"/>
      </path>
      <ellipse cx="88" cy="154" rx="12" ry="5" fill="#ffffff" opacity="${isDark ? 0.12 : 0.55}"/>
      <!-- CAPUT MEDUSAE around umbilicus -->
      <g fill="none" stroke="#5b6fc4" stroke-width="1.1" stroke-linecap="round" opacity="0.8">
        <path d="M100,165 C96,160 98,155 93,151"/>
        <path d="M100,165 C105,160 102,155 108,151"/>
        <path d="M100,165 C93,165 90,170 84,168"/>
        <path d="M100,165 C107,165 110,170 116,168"/>
        <path d="M100,165 C97,171 99,176 95,180"/>
        <path d="M100,165 C103,171 101,176 105,180"/>
      </g>
      <circle cx="100" cy="165" r="1.8" fill="#8a6a3a" opacity="0.7"/>

      ${adultHead(t, uid, {
        sclera: '#f3c623',
        hair: `<path d="M84,63 C84,48 116,48 116,63 C110,55 103,54 100,55 C97,54 90,55 84,63 Z" fill="#9aa3ad" opacity="0.8"/>`,
        face: `<ellipse cx="85" cy="74" rx="3.6" ry="4.6" fill="url(#sk-${uid})"/><ellipse cx="115" cy="74" rx="3.6" ry="4.6" fill="url(#sk-${uid})"/>`
      })}`;
    return frame(card, isDark, uid, mini, pal, inner);
  }

  function bodyITP(card, isDark, uid, mini) {
    const t = theme(isDark);
    const pal = SKIN.pale;
    const inner = `
      ${limb(91, 186, 90, 236, 5.5)}
      ${limb(109, 186, 110, 236, 5.5)}
      <!-- PETECHIAE on both shins (dependent areas) -->
      <g fill="#c0262f"><circle cx="90" cy="206" r="1.9"/><circle cx="89.6" cy="216" r="1.7"/><circle cx="90.4" cy="226" r="1.9"/></g>
      <g fill="#c0262f"><circle cx="110.2" cy="210" r="1.9"/><circle cx="110.8" cy="222" r="1.7"/></g>
      <!-- ECCHYMOSES: thigh + shin -->
      ${bruise(110.4, 196, 4.6, 7, 6)}
      

      ${limb(74, 112, 58, 154, 4.5)}
      ${limb(126, 112, 142, 154, 4.5)}
      ${bruise(134, 132, 4.4, 6.5, -20)}
      <g fill="#c0262f"><circle cx="65" cy="138" r="1.9"/><circle cx="62" cy="146" r="1.7"/></g>

      ${adultTorso(t, 31)}
      <path d="M84,142 Q93,137 104,142 Q100,149 95,151 Q87,152 84,148 Z" fill="${t.organIdle}" stroke="${t.organLine}" stroke-width="0.7"/>
      <!-- spleen = site of antibody-coated platelet clearance (normal size in ITP) -->
      ${organ(true, '#a78bfa', uid, 'M112,139 Q120,138 121,144 Q120,150 113,148 Q109,144 112,139 Z', t)}
      <ellipse cx="88" cy="162" rx="4" ry="6" fill="${t.organIdle}" stroke="${t.organLine}" stroke-width="0.7"/>
      <ellipse cx="112" cy="162" rx="4" ry="6" fill="${t.organIdle}" stroke="${t.organLine}" stroke-width="0.7"/>

      ${adultHead(t, uid, {
        hair: `<path d="M83,70 C80,46 120,46 117,70 L118,86 C114,88 112,84 112,78 C110,62 104,56 100,56 C94,56 89,62 88,78 C88,84 86,88 82,86 Z" fill="${t.hair}" opacity="${t.hairOp}"/>`,
        face: ''
      })}`;
    return frame(card, isDark, uid, mini, pal, inner);
  }

  function bodyHydro(card, isDark, uid, mini) {
    const t = theme(isDark);
    const pal = SKIN.baby;
    const inner = `
      <!-- toddler: short limbs, small trunk -->
      ${limb(95, 214, 94, 236, 5)}
      ${limb(105, 214, 106, 236, 5)}
      ${limb(90, 192, 82, 210, 4)}
      ${limb(110, 192, 118, 210, 4)}
      <path d="M100,184 L117,218 L83,218 Z" fill="${t.glassL}" stroke="${t.glassLine}" stroke-opacity="0.45" stroke-width="1"/>
      <path d="M100,184 L117,218 L100,218 Z" fill="${t.glassR}"/>
      <rect x="96" y="178" width="8" height="8" rx="3" fill="url(#sk-${uid})"/>

      <!-- expected head size for age (ghost plate) -->
      <ellipse cx="100" cy="166" rx="13" ry="13.5" fill="${card.accent}" opacity="${isDark ? 0.16 : 0.10}"/>
      <!-- MACROCEPHALY -->
      <ellipse cx="100" cy="150" rx="27" ry="29" fill="url(#sk-${uid})"/>
      <path d="M100,121 A27,29 0 0 1 100,179 Z" fill="#7c5a46" opacity="${t.shade}"/>
      <ellipse cx="96" cy="140" rx="17" ry="13" fill="url(#hl-${uid})"/>
      <!-- dilated ventricles glowing through the skull -->
      ${organ(true, '#22d3ee', uid, 'M99,139 C92,133 84,138 86,146 C87,151 92,152 95,149 C96,155 92,159 95,161 C98,159 99,152 99,147 Z', t)}
      ${organ(true, '#22d3ee', uid, 'M101,139 C108,133 116,138 114,146 C113,151 108,152 105,149 C104,155 108,159 105,161 C102,159 101,152 101,147 Z', t)}
      <g fill="none" stroke="#5b7fc9" stroke-width="0.9" stroke-linecap="round" opacity="0.5">
        <path d="M78,140 C82,134 80,129 86,125"/><path d="M122,141 C118,135 121,130 114,125"/>
      </g>
      <!-- sunset eyes (dot) -->
      <ellipse cx="94" cy="168" rx="2.6" ry="2.2" fill="#ffffff" opacity="0.5"/>
      <ellipse cx="106" cy="168" rx="2.6" ry="2.2" fill="#ffffff" opacity="0.5"/>
      <circle cx="94" cy="169.4" r="1.7" fill="${t.ink}"/>
      <circle cx="106" cy="169.4" r="1.7" fill="${t.ink}"/>
`;
    return frame(card, isDark, uid, mini, pal, inner, true);
  }

  /* ======================= PART 2 · HEMATOLOGY & ID ======================= */
  Object.assign(SKIN, {
    vpale:    ['#fbf5f1', '#efe3dc', '#e0d0c7'],
    pjaund:   ['#f9efcc', '#ecdca2', '#d9c27f'],
    flushed:  ['#fcd8c8', '#f2b39c', '#de947c'],
    sallow:   ['#f1dcc6', '#dcbf9f', '#c7a582']
  });

  /* Portrait hair */
  function pHair(kind, t) {
    if (kind === 'long') return {
      back: `<path d="M44,74 C40,40 60,32 80,32 C100,32 120,40 116,74 L120,130 C108,136 96,134 92,128 L68,128 C64,134 52,136 40,130 Z" fill="${t.hair}" opacity="${t.hairOp * 0.9}"/>`,
      front: `<path d="M51,70 C50,44 64,36 80,36 C96,36 110,44 109,70 C104,56 96,50 86,52 C80,50 70,52 62,58 C57,61 53,65 51,70 Z" fill="${t.hair}" opacity="${t.hairOp}"/>`
    };
    if (kind === 'grey') return {
      back: '',
      front: `<path d="M52,62 C52,40 66,36 80,36 C94,36 108,40 108,62 C102,50 94,47 88,50 C84,46 76,46 72,50 C66,47 58,50 52,62 Z" fill="#9aa3ad" opacity="0.8"/>`
    };
    return { /* short */
      back: '',
      front: `<path d="M50,68 C48,42 64,35 80,35 C96,35 112,42 110,68 C106,55 98,49 88,50 C80,48 70,49 62,53 C56,56 52,61 50,68 Z" fill="${t.hair}" opacity="${t.hairOp}"/>`
    };
  }

  /* Generic ID portrait: o = { pal, hair, thin, eye (tint plate colour), eye2 (inner plate), cheek, cheekOp, mouth, under, over } */
  function portraitP2(card, isDark, uid, o) {
    const t = theme(isDark);
    const pal = SKIN[o.pal] || SKIN.normal;
    const h = pHair(o.hair, t);
    const rx = o.thin ? 26 : 31, ry = o.thin ? 33 : 32;
    const plate = (c, op, w, hgt) => `<ellipse cx="66" cy="75" rx="${w || 7.5}" ry="${hgt || 4.6}" fill="${c}" opacity="${op}"/><ellipse cx="94" cy="75" rx="${w || 7.5}" ry="${hgt || 4.6}" fill="${c}" opacity="${op}"/>`;
    return `
      <svg viewBox="0 0 160 200" class="dm-svg" aria-hidden="true">
        <defs>${skinDefs(uid, pal)}</defs>
        <rect width="160" height="200" fill="${t.bg}"/>
        <polygon points="80,0 150,200 10,200" fill="${card.accent}" opacity="${isDark ? 0.09 : 0.06}"/>
        ${h.back}
        ${shoulders(t, card.accent)}
        <rect x="${o.thin ? 69 : 67}" y="104" width="${o.thin ? 22 : 26}" height="34" rx="10" fill="url(#sk-${uid})"/>
        <rect x="80" y="104" width="${o.thin ? 11 : 13}" height="34" rx="6" fill="#7c5a46" opacity="0.07"/>
        ${o.neck || ''}
        <ellipse cx="80" cy="77" rx="${rx}" ry="${ry}" fill="url(#sk-${uid})"/>
        <path d="M80,${77 - ry + 2} A${rx - 2},${ry - 2} 0 0 1 80,${77 + ry - 2} Z" fill="#7c5a46" opacity="${t.shade}"/>
        <ellipse cx="72" cy="60" rx="${o.thin ? 15 : 18}" ry="14" fill="url(#hl-${uid})"/>
        ${o.thin ? `<ellipse cx="60" cy="92" rx="5" ry="8" fill="#7c5a46" opacity="0.12"/><ellipse cx="100" cy="92" rx="5" ry="8" fill="#7c5a46" opacity="0.14"/>` : ''}
        ${h.front}
        ${o.under || ''}
        ${o.eye ? plate(o.eye, o.eyeOp || 0.55) : ''}
        ${o.eye2 ? plate(o.eye2, 0.6, 4.6, 2.8) : ''}
        <circle cx="66" cy="75" r="3.1" fill="#0f172a"/>
        <circle cx="94" cy="75" r="3.1" fill="#0f172a"/>
        <ellipse cx="57" cy="86" rx="7" ry="4" fill="${o.cheek || '#fb7185'}" opacity="${o.cheekOp || 0.22}"/>
        <ellipse cx="103" cy="86" rx="7" ry="4" fill="${o.cheek || '#fb7185'}" opacity="${o.cheekOp || 0.22}"/>
        ${o.mouth || ''}
        ${o.over || ''}
      </svg>`;
  }

  /* Organ paths (body coords) */
  const ORG = {
    liver: 'M84,142 Q93,137 104,142 Q100,149 95,151 Q87,152 84,148 Z',
    liverBig: 'M79,139 Q94,132 108,139 Q105,153 95,156 Q82,157 79,149 Z',
    spleen: 'M112,139 Q120,138 121,144 Q120,150 113,148 Q109,144 112,139 Z',
    spleenBig: 'M109,136 Q124,133 127,146 Q126,160 114,157 Q105,147 109,136 Z',
    stomach: 'M104,140 Q114,137 117,144 Q118,152 109,153 Q103,150 106,146 Q102,144 104,140 Z',
    lungL: 'M97,114 C88,113 82,122 83,134 C84,139 92,138 97,134 Z',
    lungR: 'M103,114 C112,113 118,122 117,134 C116,139 108,138 103,134 Z',
    heart: 'M101,123 C100,119 94,120 95,126 C96,132 102,136 104,138 C107,135 110,130 109,125 C108,120 102,120 101,123 Z',
    kidL: 'M88,156 C85,156 84,160 84,162 C84,165 85,168 88,168 C91,168 92,165 92,162 C92,159 91,156 88,156 Z',
    kidR: 'M112,156 C109,156 108,160 108,162 C108,165 109,168 112,168 C115,168 116,165 116,162 C116,159 115,156 112,156 Z'
  };

  /* Head hair for full body (head coords before 1.2 scale) */
  function bHair(kind, t) {
    if (kind === 'long') return `<path d="M83,70 C80,46 120,46 117,70 L118,86 C114,88 112,84 112,78 C110,62 104,56 100,56 C94,56 89,62 88,78 C88,84 86,88 82,86 Z" fill="${t.hair}" opacity="${t.hairOp}"/>`;
    if (kind === 'grey') return `<path d="M84,63 C84,48 116,48 116,63 C110,55 103,54 100,55 C97,54 90,55 84,63 Z" fill="#9aa3ad" opacity="0.8"/>`;
    return `<path d="M83.5,66 C82,48 118,48 116.5,66 C112,57 105,55 100,56 C95,55 88,57 83.5,66 Z" fill="${t.hair}" opacity="${t.hairOp}"/>`;
  }

  /* Generic adult full body: o = { pal, hair, sclera, legW, armW, torsoW, act:{organ:colour}, big:{liver,spleen}, stomach, legsFx, armsFx, torsoFx, face } */
  function bodyP2(card, isDark, uid, mini, o) {
    const t = theme(isDark);
    const pal = SKIN[o.pal] || SKIN.normal;
    const act = o.act || {};
    const big = o.big || {};
    const org = (key, d) => organ(!!act[key], act[key], uid, d, t);
    const inner = `
      ${limb(91, 186, 90, 236, o.legW || 5.5)}
      ${limb(109, 186, 110, 236, o.legW || 5.5)}
      ${o.legsFx || ''}
      ${o.arms != null ? o.arms : limb(74, 112, 58, 154, o.armW || 4.5) + limb(126, 112, 142, 154, o.armW || 4.5)}
      ${o.armsFx || ''}
      ${adultTorso(t, o.torsoW || 31)}
      ${o.belly || ''}
      ${act.lungs ? organ(true, act.lungs, uid, ORG.lungL, t) + organ(true, act.lungs, uid, ORG.lungR, t) : ''}
      ${act.heart ? organ(true, act.heart, uid, ORG.heart, t) : ''}
      ${org('liver', big.liver ? ORG.liverBig : ORG.liver)}
      ${o.stomach ? org('stomach', ORG.stomach) : org('spleen', big.spleen ? ORG.spleenBig : ORG.spleen)}
      ${org('kidneys', ORG.kidL)}${org('kidneys', ORG.kidR)}
      ${o.torsoFx || ''}
      ${adultHead(t, uid, { sclera: o.sclera, hair: bHair(o.hair, t), face: o.face || '' })}
      ${o.after || ''}`;
    return frame(card, isDark, uid, mini, pal, inner);
  }

  /* Small shared marks */
  const dot = (x, y, r, c, op) => `<circle cx="${x}" cy="${y}" r="${r}"${c ? ` fill="${c}"` : ''}${op ? ` opacity="${op}"` : ''}/>`;
  const drop = (x, y, s) => { s = s || 1; return `<path d="M${x},${y} C${x - 2.6 * s},${y + 4.4 * s} ${x - 3.6 * s},${y + 6.8 * s} ${x - 2.9 * s},${y + 8.6 * s} C${x - 2.2 * s},${y + 10.6 * s} ${x + 2.2 * s},${y + 10.6 * s} ${x + 2.9 * s},${y + 8.6 * s} C${x + 3.6 * s},${y + 6.8 * s} ${x + 2.6 * s},${y + 4.4 * s} ${x},${y} Z" fill="#c0262f"/>`; };
  const eschar = (x, y, s) => { s = s || 1; return `<g><circle cx="${x}" cy="${y}" r="${5.2 * s}" fill="#ef4444" opacity="0.32"/><circle cx="${x}" cy="${y}" r="${3 * s}" fill="#1c1917"/><circle cx="${x - 0.9 * s}" cy="${y - 0.9 * s}" r="${0.9 * s}" fill="#57534e"/></g>`; };
  const sweat = (x, y) => `<path d="M${x},${y} C${x - 2},${y + 3.4} ${x - 2.4},${y + 5} ${x - 1.4},${y + 6.2} C${x - 0.6},${y + 7} ${x + 0.6},${y + 7} ${x + 1.4},${y + 6.2} C${x + 2.4},${y + 5} ${x + 2},${y + 3.4} ${x},${y} Z" fill="#7dd3fc" opacity="0.85"/>`;
  const heat = (x, y) => `<path d="M${x},${y} q2,-3 0,-6 q-2,-3 0,-6" fill="none" stroke="#fb923c" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/>`;

  /* --- H1.1 IDA vs Thalassemia --- */
  function portraitIDA(card, isDark, uid) {
    return portraitP2(card, isDark, uid, {
      pal: 'vpale', hair: 'long', cheekOp: 0.1,
      mouth: `<path d="M74,98 Q80,100.5 86,98" stroke="#d9b3a8" stroke-width="2" fill="none" stroke-linecap="round"/>
        <ellipse cx="72.5" cy="98" rx="2.4" ry="1.8" fill="#dc2626" opacity="0.85"/><ellipse cx="87.5" cy="98" rx="2.4" ry="1.8" fill="#dc2626" opacity="0.85"/>`
    });
  }
  function bodyIDA(card, isDark, uid, mini) {
    const spoon = (x, y) => `<g><ellipse cx="${x}" cy="${y}" rx="4.4" ry="3" fill="#efe3dc" stroke="#b9a49a" stroke-width="0.6"/><ellipse cx="${x}" cy="${y + 0.5}" rx="2.6" ry="1.5" fill="#c9b2a6" opacity="0.8"/></g>`;
    return bodyP2(card, isDark, uid, mini, {
      pal: 'vpale', hair: 'long', act: { spleen: '#a78bfa', liver: '#d97706' }, big: { spleen: true, liver: true },
      armsFx: spoon(57, 157) + spoon(143, 157)
    });
  }

  /* --- H1.2 Megaloblastic --- */
  function portraitB12(card, isDark, uid) {
    return portraitP2(card, isDark, uid, {
      pal: 'pjaund', hair: 'grey', eye: '#f3c623', eyeOp: 0.35, cheekOp: 0.12,
      mouth: `<path d="M73,97 Q80,95 87,97 Q86,106 80,107 Q74,106 73,97 Z" fill="#e11d48"/>
        <ellipse cx="77.5" cy="100" rx="2.2" ry="1.4" fill="#ffffff" opacity="0.5"/>`
    });
  }
  function bodyB12(card, isDark, uid, mini) {
    const band = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#8b5cf6" stroke-width="9" stroke-linecap="round" opacity="0.38"/>`;
    return bodyP2(card, isDark, uid, mini, {
      pal: 'pjaund', hair: 'grey', sclera: '#f3c623', stomach: true, act: { stomach: '#f472b6' },
      legsFx: band(90, 222, 90, 236) + band(110, 222, 110, 236),
      armsFx: band(62, 145, 58, 154) + band(138, 145, 142, 154)
    });
  }

  /* --- H1.3 Hemolytic --- */
  function portraitHemo(card, isDark, uid) {
    return portraitP2(card, isDark, uid, {
      pal: 'pjaund', hair: 'short', eye: '#f2b705', eyeOp: 0.75, cheekOp: 0.12,
      mouth: `<path d="M75,98 Q80,99.5 85,98" stroke="#a9775c" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
    });
  }
  function bodyHemo(card, isDark, uid, mini) {
    return bodyP2(card, isDark, uid, mini, {
      pal: 'pjaund', hair: 'short', sclera: '#f2b705', act: { spleen: '#a78bfa' }, big: { spleen: true },
      torsoFx: `<ellipse cx="100" cy="180" rx="5" ry="3.6" fill="#7c2d12" opacity="0.7"/>`
    });
  }

  /* --- H1.5 Acute leukemia / Febrile neutropenia --- */
  function portraitLeuk(card, isDark, uid) {
    return portraitP2(card, isDark, uid, {
      pal: 'vpale', hair: 'short', cheek: '#ef4444', cheekOp: 0.42,
      mouth: `<path d="M72,96 Q80,93 88,96 Q87,103 80,103.5 Q73,103 72,96 Z" fill="#f472b6"/>
        <path d="M73.5,97 Q80,95.4 86.5,97 Q80,99 73.5,97 Z" fill="#be185d" opacity="0.55"/>
        <circle cx="84" cy="100.5" r="1.5" fill="#ffffff" opacity="0.9"/>
        ${drop(76, 103, 0.55)}`,
      over: heat(116, 42) + heat(124, 50) + heat(108, 36)
    });
  }
  function bodyLeuk(card, isDark, uid, mini) {
    return bodyP2(card, isDark, uid, mini, {
      pal: 'vpale', hair: 'short', act: { liver: '#d97706', spleen: '#a78bfa' }, big: { liver: true, spleen: true },
      legsFx: bruise(110.4, 214, 4.2, 6.4, 6) + `<g fill="#c0262f">${dot(90, 208, 1.9)}${dot(89.6, 220, 1.7)}</g>`,
      armsFx: bruise(66, 134, 4, 6, 20)
    });
  }

  /* --- ID1.1 Sepsis --- */
  function portraitSepsis(card, isDark, uid) {
    return portraitP2(card, isDark, uid, {
      pal: 'flushed', hair: 'grey', cheek: '#ef4444', cheekOp: 0.4,
      mouth: `<path d="M75,99 Q80,97 85,99" stroke="#c9a59a" stroke-width="2" fill="none" stroke-linecap="round"/>`,
      over: sweat(60, 58) + sweat(101, 54) + sweat(108, 72) +
        `<path d="M112,32 c4,-4 10,0 6,4 c-3,3 -7,0 -4,-2" fill="none" stroke="#a78bfa" stroke-width="1.6" stroke-linecap="round" opacity="0.8"/>`
    });
  }
  function bodySepsis(card, isDark, uid, mini) {
    const mottle = (x, y) => `<g opacity="0.75"><ellipse cx="${x - 1.5}" cy="${y}" rx="4.2" ry="3" fill="#7c3aed" opacity="0.45"/><ellipse cx="${x + 2}" cy="${y + 3}" rx="3" ry="2.4" fill="#6366f1" opacity="0.45"/></g>`;
    return bodyP2(card, isDark, uid, mini, {
      pal: 'flushed', hair: 'grey', act: { lungs: '#38bdf8', kidneys: '#f87171' },
      legsFx: mottle(90, 210) + mottle(110, 212) + mottle(90, 230) + mottle(110, 230),
      armsFx: `<circle cx="58" cy="155" r="3.8" fill="#6366f1" opacity="0.75"/><circle cx="142" cy="155" r="3.8" fill="#6366f1" opacity="0.75"/>`
    });
  }

  /* --- ID1.2 Dengue --- */
  function portraitDengue(card, isDark, uid) {
    return portraitP2(card, isDark, uid, {
      pal: 'flushed', hair: 'short', eye: '#ef4444', eyeOp: 0.45, cheek: '#ef4444', cheekOp: 0.45,
      mouth: `<path d="M75,98 Q80,99.5 85,98" stroke="#a65b4c" stroke-width="1.8" fill="none" stroke-linecap="round"/>${drop(83, 98.5, 0.5)}`
    });
  }
  function bodyDengue(card, isDark, uid, mini) {
    const sea = (x1, y1, x2, y2, w) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#ef4444" stroke-width="${w}" stroke-linecap="round" opacity="0.42"/>`;
    const isles = (pts) => pts.map(p => dot(p[0], p[1], p[2] || 1.6, '#ffffff', 0.92)).join('');
    return bodyP2(card, isDark, uid, mini, {
      pal: 'flushed', hair: 'short', act: { liver: '#d97706' },
      legsFx: sea(91, 192, 90, 234, 9) + sea(109, 192, 110, 234, 9) + isles([[90, 200], [91, 214], [89.6, 226], [110, 204], [109.6, 220]]),
      armsFx: `<rect x="66" y="124" width="12" height="5" rx="2" transform="rotate(-23 72 126)" fill="${card.accent}" opacity="0.85"/>
        <g fill="#c0262f">${dot(64, 136, 1.7)}${dot(61.6, 142, 1.6)}${dot(65.6, 143, 1.4)}</g>
        ${sea(130, 122, 140, 150, 8)}${isles([[134, 132], [138, 143]])}`,
      torsoFx: `<polygon points="100,98 126,180 74,180" fill="#ef4444" opacity="0.22"/>${isles([[92, 150, 2.2], [106, 158, 2.4], [96, 170, 2], [110, 172, 1.8], [100, 140, 1.8]])}`
    });
  }

  /* --- ID1.3 Tuberculosis --- */
  function portraitTB(card, isDark, uid) {
    return portraitP2(card, isDark, uid, {
      pal: 'sallow', hair: 'short', thin: true, cheekOp: 0.1,
      under: `<ellipse cx="66" cy="81" rx="6.5" ry="2.4" fill="#7c5a46" opacity="0.18"/><ellipse cx="94" cy="81" rx="6.5" ry="2.4" fill="#7c5a46" opacity="0.18"/>`,
      neck: `<g><circle cx="66" cy="118" r="5.2" fill="${SKIN.sallow[1]}"/><circle cx="66" cy="118" r="5.2" fill="#7c5a46" opacity="0.12"/><circle cx="64.6" cy="116.6" r="2" fill="#ffffff" opacity="0.35"/>
        <circle cx="63" cy="128" r="4.2" fill="${SKIN.sallow[1]}"/><circle cx="63" cy="128" r="4.2" fill="#7c5a46" opacity="0.12"/>
        <circle cx="95" cy="121" r="3.8" fill="${SKIN.sallow[2]}"/></g>`,
      mouth: `<path d="M75,99 Q80,98 85,99" stroke="#8a5a40" stroke-width="1.7" fill="none" stroke-linecap="round"/>`
    });
  }
  function bodyTB(card, isDark, uid, mini) {
    const nod = (x, y) => `<g><circle cx="${x}" cy="${y}" r="3.4" fill="#e11d48" opacity="0.72"/><circle cx="${x - 1}" cy="${y - 1}" r="1.2" fill="#fecdd3" opacity="0.8"/></g>`;
    const t = theme(isDark);
    return bodyP2(card, isDark, uid, mini, {
      pal: 'sallow', hair: 'short', legW: 3.6, armW: 3.2, torsoW: 26, act: { lungs: '#38bdf8' },
      legsFx: nod(90, 214) + nod(110.4, 222) + nod(89.6, 226),
      torsoFx: `<circle cx="91" cy="119" r="3.2" fill="${isDark ? '#0f172a' : '#1e293b'}" opacity="0.65"/><circle cx="91" cy="119" r="3.2" fill="none" stroke="#ffffff" stroke-width="0.8" opacity="0.7"/>`
    });
  }

  /* --- ID1.4 HIV / AIDS --- */
  function portraitHIV(card, isDark, uid) {
    const ks = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.78}" fill="#9d174d" opacity="0.72"/><ellipse cx="${x - r * 0.3}" cy="${y - r * 0.3}" rx="${r * 0.35}" ry="${r * 0.28}" fill="#f9a8d4" opacity="0.45"/>`;
    return portraitP2(card, isDark, uid, {
      pal: 'sallow', hair: 'short', thin: true, cheekOp: 0.1,
      mouth: `<path d="M72,96 Q80,93.5 88,96 Q87,105 80,106 Q73,105 72,96 Z" fill="#fb7185"/>
        <g fill="#ffffff"><ellipse cx="77" cy="99.5" rx="2.6" ry="1.8"/><ellipse cx="83" cy="101.5" rx="2.2" ry="1.6"/><ellipse cx="79.5" cy="103.2" rx="1.6" ry="1.1"/></g>`,
      over: ks(97, 62, 3.6) + ks(62, 90, 3) + ks(100, 94, 2.4)
    });
  }
  function bodyHIV(card, isDark, uid, mini) {
    const ppe = (pts) => pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="2" fill="#7f1d1d" opacity="0.85"/><circle cx="${p[0] - 0.6}" cy="${p[1] - 0.6}" r="0.8" fill="#f87171" opacity="0.8"/>`).join('');
    return bodyP2(card, isDark, uid, mini, {
      pal: 'sallow', hair: 'short', legW: 4, armW: 3.6, torsoW: 28, act: { lungs: '#38bdf8' },
      legsFx: ppe([[90, 204], [89.7, 218], [110.2, 210], [110.6, 226]]),
      armsFx: ppe([[67, 128], [62, 142], [133, 128], [139, 144]])
    });
  }

  /* --- ID1.5 Tropical febrile illnesses --- */
  function portraitTropical(card, isDark, uid) {
    return portraitP2(card, isDark, uid, {
      pal: 'jaundice', hair: 'short', eye: '#ef4444', eyeOp: 0.42, eye2: '#f3c623', cheekOp: 0.2,
      mouth: `<path d="M75,98 Q80,99.5 85,98" stroke="#8a5a40" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
      neck: eschar(87, 124, 1.05)
    });
  }
  function bodyTropical(card, isDark, uid, mini) {
    return bodyP2(card, isDark, uid, mini, {
      pal: 'jaundice', hair: 'short', sclera: '#f3c623', act: { kidneys: '#f87171', liver: '#d97706' },
      legsFx: `<ellipse cx="90" cy="216" rx="5.4" ry="9" fill="#ef4444" opacity="0.4" class="dm-pulse"/><ellipse cx="110" cy="216" rx="5.4" ry="9" fill="#ef4444" opacity="0.4" class="dm-pulse"/>`,
      torsoFx: eschar(80, 117, 0.8) + eschar(94, 184, 0.8)
    });
  }

  /* ======================= PART 3 · CARDIOVASCULAR & RESPIRATORY ======================= */
  Object.assign(SKIN, {
    ruddy:    ['#fcd5c4', '#efb19a', '#dc937a'],
    ashen:    ['#f3ece8', '#e2d6d0', '#cfc0b9'],
    dusky:    ['#efdedb', '#dcc5c3', '#c6aeae']
  });

  /* Wider flat limb segment in the same slate as the limb itself (edema / swollen calf) */
  function swell(x1, y1, x2, y2, w) {
    const left = x2 < 100 || (x2 === 100 && x1 < 100);
    const col = left ? (CUR_DARK ? '#cbd5e1' : '#64748b') : (CUR_DARK ? '#94a3b8' : '#475569');
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  }
  const pit = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="1.6" ry="1.1" fill="#ffffff" opacity="0.55"/>`;
  const puff = (x, y, s) => { s = s || 1; return `<g fill="#bae6fd" opacity="0.8"><circle cx="${x}" cy="${y}" r="${2.6 * s}"/><circle cx="${x + 4.4 * s}" cy="${y - 1.6 * s}" r="${2 * s}"/><circle cx="${x + 7.8 * s}" cy="${y - 3.6 * s}" r="${1.4 * s}"/></g>`; };
  const fist = (x, y, pal) => `<circle cx="${x}" cy="${y}" r="4.4" fill="${pal[1]}"/><circle cx="${x - 1.2}" cy="${y - 1.2}" r="1.8" fill="#ffffff" opacity="0.4"/>`;
  const tinyHeart = (x, y, s, c) => { s = s || 1; return `<path d="M${x},${y + 6 * s} C${x - 9 * s},${y} ${x - 5 * s},${y - 7 * s} ${x},${y - 2.6 * s} C${x + 5 * s},${y - 7 * s} ${x + 9 * s},${y} ${x},${y + 6 * s} Z" fill="${c}"/>`; };
  const cyanLips = (open) => open
    ? `<ellipse cx="80" cy="99" rx="5" ry="3.6" fill="#7c3aed" opacity="0.85"/><ellipse cx="80" cy="99.4" rx="3" ry="2" fill="#1e1b4b" opacity="0.7"/>`
    : `<path d="M74,98 Q80,100 86,98" stroke="#7c3aed" stroke-width="2.4" fill="none" stroke-linecap="round" opacity="0.85"/>`;
  /* Trachea on the portrait neck, deviated by dx at its lower end */
  const tracheaP = (dx) => `<path d="M80,104 C80,114 ${80 + dx * 0.6},122 ${80 + dx},136" stroke="#f1d0c8" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.95"/>
    <g stroke="#d4a59a" stroke-width="1.1" stroke-linecap="round" opacity="0.8"><path d="M77,110 h6"/><path d="M${77 + dx * 0.25},117 h6"/><path d="M${77 + dx * 0.55},124 h6"/><path d="M${77 + dx * 0.85},131 h6"/></g>`;

  /* --- C1.1 Hypertension --- */
  function portraitHTN(card, isDark, uid) {
    const arc = (r, op) => `<path d="M${112 + r * 0.2},${46 - r} A${r},${r} 0 0 1 ${118 + r},${60}" fill="none" stroke="#ef4444" stroke-width="1.8" stroke-linecap="round" opacity="${op}"/>`;
    return portraitP2(card, isDark, uid, {
      pal: 'ruddy', hair: 'grey', cheek: '#ef4444', cheekOp: 0.45,
      /* blurred vision: faint ghost dot beside each eye */
      eye: '#ffffff', eyeOp: 0.35,
      under: `<circle cx="68.4" cy="74" r="3.1" fill="#0f172a" opacity="0.18"/><circle cx="96.4" cy="74" r="3.1" fill="#0f172a" opacity="0.18"/>`,
      mouth: `<path d="M74,99 L86,99" stroke="#9a4a3a" stroke-width="2" stroke-linecap="round"/>`,
      over: `<g class="dm-pulse">${arc(6, 0.75)}${arc(11, 0.5)}${arc(16, 0.3)}</g>`
    });
  }
  function bodyHTN(card, isDark, uid, mini) {
    const t = theme(isDark);
    return bodyP2(card, isDark, uid, mini, {
      pal: 'ruddy', hair: 'grey', legW: 6.5, armW: 5.2, torsoW: 36, act: { heart: '#ef4444', kidneys: '#f87171' },
      belly: `<ellipse cx="100" cy="168" rx="25" ry="15" fill="${t.glassL}" stroke="${t.glassLine}" stroke-opacity="0.4" stroke-width="1"/><path d="M100,153 A25,15 0 0 1 100,183 Z" fill="${t.glassR}"/>`,
      after: `<g class="dm-pulse"><path d="M118,42 A14,14 0 0 1 126,58" fill="none" stroke="#ef4444" stroke-width="1.8" stroke-linecap="round" opacity="0.7"/><path d="M121,36 A20,20 0 0 1 132,59" fill="none" stroke="#ef4444" stroke-width="1.6" stroke-linecap="round" opacity="0.4"/></g>`
    });
  }

  /* --- C1.2 Acute coronary syndrome --- */
  function portraitACS(card, isDark, uid) {
    return portraitP2(card, isDark, uid, {
      pal: 'ashen', hair: 'short', cheekOp: 0.08,
      mouth: `<path d="M73,101 Q80,95.5 87,101" stroke="#9a7a70" stroke-width="2" fill="none" stroke-linecap="round"/>`,
      over: sweat(58, 56) + sweat(100, 52) + sweat(110, 70) + sweat(52, 78) + sweat(84, 46)
    });
  }
  function bodyACS(card, isDark, uid, mini) {
    const pal = SKIN.ashen;
    const t = theme(isDark);
    return bodyP2(card, isDark, uid, mini, {
      pal: 'ashen', hair: 'short', torsoW: 34, legW: 6, act: { heart: '#dc2626' },
      arms: limb(74, 112, 58, 154, 5),
      torsoFx: `<path d="M104,130 C106,127 108,126 109,124 C109.5,128 107,133 104,136 Z" fill="#450a0a" opacity="0.7"/>`,
      /* LEVINE SIGN: clenched fist over the sternum */
      after: `${limb(126, 112, 108, 127, 5)}${fist(104, 126, pal)}` + sweat(84, 40) + sweat(114, 46)
    });
  }

  /* --- C1.3 Heart failure --- */
  function portraitHF(card, isDark, uid) {
    return portraitP2(card, isDark, uid, {
      pal: 'dusky', hair: 'grey', cheekOp: 0.12,
      neck: `<path d="M72,106 C69,112 73.5,118 70.5,124 C68,129 71.5,133 70,138" stroke="#4f63b8" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.85" class="dm-pulse"/>
        <path d="M72,106 C69,112 73.5,118 70.5,124" stroke="#a5b4fc" stroke-width="0.9" fill="none" stroke-linecap="round" opacity="0.8"/>`,
      mouth: `<ellipse cx="80" cy="99" rx="4.6" ry="4" fill="#7f1d1d" opacity="0.85"/><ellipse cx="80" cy="97.6" rx="3" ry="1.3" fill="#fca5a5" opacity="0.5"/>`,
      over: puff(90, 104, 0.9)
    });
  }
  function bodyHF(card, isDark, uid, mini) {
    return bodyP2(card, isDark, uid, mini, {
      pal: 'dusky', hair: 'grey', act: { heart: '#ef4444', lungs: '#60a5fa' },
      legsFx: swell(90.4, 214, 90, 236, 10.5) + swell(109.6, 214, 110, 236, 10.5) + pit(88.6, 224) + pit(111.4, 228) + pit(90.8, 231),
      torsoFx: `<ellipse cx="100" cy="176" rx="20" ry="8" fill="#f2cf73" opacity="0.32"/>
        <g fill="#dbeafe" opacity="0.85"><circle cx="88" cy="132" r="1.4"/><circle cx="92" cy="128" r="1.1"/><circle cx="111" cy="132" r="1.4"/><circle cx="108" cy="128" r="1.1"/></g>`
    });
  }

  /* --- C1.4 Atrial fibrillation --- */
  function portraitAF(card, isDark, uid) {
    return portraitP2(card, isDark, uid, {
      pal: 'pale', hair: 'long', cheekOp: 0.14,
      mouth: `<path d="M74,99 q2,-2 4,0 t4,0 t4,0" stroke="#9a6a5a" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
      over: `<g class="dm-pulse">${tinyHeart(60, 166, 1.1, '#f43f5e')}</g>
        <path d="M46,160 l3,-4 l2,6 l3,-9 l2,7 l2,-3" fill="none" stroke="#fb7185" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>
        <path d="M68,168 l2,-5 l2,4 l3,-7 l2,6" fill="none" stroke="#fb7185" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>`
    });
  }
  function bodyAF(card, isDark, uid, mini) {
    const zz = (x, y) => `<path d="M${x},${y} l1.6,-2.4 l1.6,2.4 l1.6,-2.4 l1.6,2.4" fill="none" stroke="#fb7185" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>`;
    return bodyP2(card, isDark, uid, mini, {
      pal: 'pale', hair: 'long', act: { heart: '#f43f5e' },
      torsoFx: `<g class="dm-pulse">${zz(89, 118)}${zz(104, 116)}</g><circle cx="98" cy="124.5" r="1.9" fill="#7f1d1d"/>`,
      legsFx: swell(90.2, 228, 90, 236, 7.5) + swell(109.8, 228, 110, 236, 7.5)
    });
  }

  /* --- C1.5 Dyslipidemia & metabolic syndrome --- */
  function portraitLipid(card, isDark, uid) {
    const xan = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="4.4" ry="2.4" fill="#facc15" opacity="0.9"/><ellipse cx="${x - 1}" cy="${y - 0.7}" rx="1.8" ry="0.9" fill="#fef9c3" opacity="0.9"/>`;
    return portraitP2(card, isDark, uid, {
      pal: 'normal', hair: 'grey', cheekOp: 0.25,
      under: `<circle cx="66" cy="75" r="5.2" fill="none" stroke="#e2e8f0" stroke-width="1.8" opacity="0.95"/><circle cx="94" cy="75" r="5.2" fill="none" stroke="#e2e8f0" stroke-width="1.8" opacity="0.95"/>` + xan(71, 68.5) + xan(89, 68.5),
      mouth: `<path d="M75,99 Q80,101 85,99" stroke="#9a6a5a" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
      neck: `<ellipse cx="80" cy="112" rx="15" ry="6" fill="${SKIN.normal[1]}"/>`
    });
  }
  function bodyLipid(card, isDark, uid, mini) {
    const t = theme(isDark);
    const tx = (x) => `<circle cx="${x}" cy="231" r="3.4" fill="#facc15"/><circle cx="${x - 1}" cy="230" r="1.2" fill="#fef9c3"/>`;
    return bodyP2(card, isDark, uid, mini, {
      pal: 'normal', hair: 'grey', legW: 6.5, armW: 5.2, torsoW: 36, act: { liver: '#eab308' },
      belly: `<ellipse cx="100" cy="164" rx="31" ry="21" fill="${t.glassL}" stroke="${t.glassLine}" stroke-opacity="0.45" stroke-width="1.1"/>
        <path d="M100,143 A31,21 0 0 1 100,185 Z" fill="${t.glassR}"/>
        <ellipse cx="100" cy="168" rx="25" ry="14" fill="#fde68a" opacity="0.38"/>
        <ellipse cx="88" cy="152" rx="11" ry="4.4" fill="#ffffff" opacity="${isDark ? 0.12 : 0.5}"/>`,
      legsFx: tx(90) + tx(110)
    });
  }

  /* --- C1.6 Infective endocarditis --- */
  function portraitIE(card, isDark, uid) {
    const pete = (x) => `<g fill="#dc2626">${dot(x - 3, 78.6, 1.1)}${dot(x + 0.5, 79.6, 1.2)}${dot(x + 3.6, 78.4, 1)}</g>`;
    return portraitP2(card, isDark, uid, {
      pal: 'pale', hair: 'short', eye: '#ffffff', eyeOp: 0.7, cheek: '#ef4444', cheekOp: 0.34,
      over: pete(66) + pete(94) + heat(114, 42) + heat(122, 50),
      mouth: `<path d="M75,99 Q80,100 85,99" stroke="#a88a80" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
    });
  }
  function bodyIE(card, isDark, uid, mini) {
    const osler = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#be123c"/><circle cx="${x - 0.8}" cy="${y - 0.8}" r="0.9" fill="#fda4af"/>`;
    const jane = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="3.4" ry="2.2" fill="#f87171" opacity="0.75"/>`;
    return bodyP2(card, isDark, uid, mini, {
      pal: 'pale', hair: 'short', act: { heart: '#dc2626', spleen: '#a78bfa' },
      armsFx: osler(57, 157) + osler(143, 157) + jane(61, 150) + jane(139, 150),
      legsFx: jane(90, 238) + jane(110, 238),
      torsoFx: `<g class="dm-pulse"><circle cx="101" cy="127" r="2" fill="#fef3c7"/><circle cx="103" cy="125.6" r="1.6" fill="#fde68a"/><circle cx="99.4" cy="125.4" r="1.4" fill="#fef3c7"/></g>`
    });
  }

  /* --- R1.1 Asthma --- */
  function portraitAsthma(card, isDark, uid) {
    return portraitP2(card, isDark, uid, {
      pal: 'normal', hair: 'long', cheekOp: 0.2,
      under: `<path d="M59,80 Q66,84.5 73,80" stroke="#6d28d9" stroke-width="2.6" fill="none" stroke-linecap="round" opacity="0.32"/><path d="M87,80 Q94,84.5 101,80" stroke="#6d28d9" stroke-width="2.6" fill="none" stroke-linecap="round" opacity="0.32"/>`,
      mouth: `<ellipse cx="80" cy="99" rx="3.8" ry="3.2" fill="#9f1239" opacity="0.8"/>`,
      over: `<path d="M90,100 q3,-2 6,0 t6,0 t6,0" fill="none" stroke="#38bdf8" stroke-width="1.6" stroke-linecap="round" opacity="0.8"/><path d="M92,106 q3,-2 6,0 t6,0" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-linecap="round" opacity="0.55"/>`
    });
  }
  function airways(squeeze) {
    const ring = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="1.4" fill="#f43f5e" opacity="0.85"/>`;
    return `<g stroke="#0ea5e9" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.9">
        <path d="M100,100 L100,114"/><path d="M100,114 Q95,117 91,124"/><path d="M100,114 Q105,117 109,124"/>
        <path d="M93,121 L87,127"/><path d="M107,121 L113,127"/><path d="M91,124 L91,131"/><path d="M109,124 L109,131"/></g>
      ${squeeze ? ring(94, 119) + ring(106, 119) + ring(89, 126) + ring(111, 126) : ''}`;
  }
  function bodyAsthma(card, isDark, uid, mini) {
    return bodyP2(card, isDark, uid, mini, {
      pal: 'normal', hair: 'long', act: { lungs: '#38bdf8' },
      torsoFx: `<g class="dm-pulse">${airways(true)}</g>`
    });
  }

  /* --- R1.2 COPD --- */
  function portraitCOPD(card, isDark, uid) {
    return portraitP2(card, isDark, uid, {
      pal: 'dusky', hair: 'grey', thin: true, cheekOp: 0.1,
      under: `<ellipse cx="66" cy="81" rx="6.5" ry="2.4" fill="#7c5a46" opacity="0.16"/><ellipse cx="94" cy="81" rx="6.5" ry="2.4" fill="#7c5a46" opacity="0.16"/>`,
      mouth: `<ellipse cx="80" cy="99" rx="3.4" ry="2.8" fill="none" stroke="#7c3aed" stroke-width="2.4" opacity="0.9"/>` + puff(86, 99, 1)
    });
  }
  function bodyCOPD(card, isDark, uid, mini) {
    const t = theme(isDark);
    const big = 'M98,110 C84,108 76,120 77,136 C78,144 90,144 98,138 Z';
    const bigR = 'M102,110 C116,108 124,120 123,136 C122,144 110,144 102,138 Z';
    return bodyP2(card, isDark, uid, mini, {
      pal: 'dusky', hair: 'grey', legW: 3.6, armW: 3.2,
      torsoFx: `<ellipse cx="100" cy="127" rx="26" ry="21" fill="${t.glassL}" stroke="${t.glassLine}" stroke-opacity="0.5" stroke-width="1.1"/>
        <path d="M100,106 A26,21 0 0 1 100,148 Z" fill="${t.glassR}"/>
        ${organ(true, '#7dd3fc', uid, big, t)}${organ(true, '#7dd3fc', uid, bigR, t)}
        <g fill="#ffffff" opacity="0.7"><circle cx="86" cy="122" r="2"/><circle cx="90" cy="132" r="1.6"/><circle cx="113" cy="121" r="2"/><circle cx="110" cy="132" r="1.6"/></g>
        <path d="M101,123 C100,119 95,120 96,126 C97,131 102,135 104,137 C106,134 109,130 108,125 C107,120 102,120 101,123 Z" fill="${t.organIdle}" stroke="${t.organLine}" stroke-width="0.7"/>`
    });
  }

  /* --- R1.3 Community-acquired pneumonia --- */
  function portraitCAP(card, isDark, uid) {
    return portraitP2(card, isDark, uid, {
      pal: 'flushed', hair: 'short', cheek: '#ef4444', cheekOp: 0.45,
      mouth: `<path d="M75,99 Q80,97.5 85,99" stroke="#8b5cf6" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.75"/>`,
      over: heat(114, 42) + heat(122, 50) + heat(106, 36) + puff(90, 106, 0.8)
    });
  }
  function bodyCAP(card, isDark, uid, mini) {
    const t = theme(isDark);
    const pal = SKIN.flushed;
    return bodyP2(card, isDark, uid, mini, {
      pal: 'flushed', hair: 'short',
      arms: limb(126, 112, 142, 154, 4.5),
      torsoFx: `${organ(true, '#f59e0b', uid, 'M84,126 C86,123 93,123 97,126 L97,134 C92,138 84,139 83,134 Z', t)}
        <g fill="#fffbeb" opacity="0.8"><circle cx="88" cy="129" r="1.1"/><circle cx="92" cy="132" r="1.2"/><circle cx="86.6" cy="133.4" r="0.9"/></g>`,
      /* hand splinting the painful side of the chest (pleuritic pain) */
      after: `${limb(74, 112, 78, 132, 4.5)}${fist(80, 134, pal)}`
    });
  }

  /* --- R1.4 Pleural effusion --- */
  function portraitEffusion(card, isDark, uid) {
    return portraitP2(card, isDark, uid, {
      pal: 'pale', hair: 'grey', cheekOp: 0.14,
      mouth: `<ellipse cx="80" cy="99" rx="3.4" ry="2.4" fill="#7f1d1d" opacity="0.75"/>`,
      over: puff(87, 101, 0.7) + puff(94, 108, 0.55)
    });
  }
  function bodyEffusion(card, isDark, uid, mini) {
    const t = theme(isDark);
    return bodyP2(card, isDark, uid, mini, {
      pal: 'pale', hair: 'grey', act: {},
      torsoFx: `<path d="M97,114 C88,113 82,122 83,134 C84,139 92,138 97,134 Z" fill="${isDark ? '#0f172a' : '#ffffff'}" opacity="0.9"/>
        ${organ(true, '#38bdf8', uid, 'M97,114 C90,113 86,118 86,123 C90,124 94,123 97,122 Z', t)}
        <path d="M83.5,128 Q86,123.5 90,124.5 Q94,125.5 97,123 L97,134 C92,138 84,139 83,134 Z" fill="#60a5fa" opacity="0.72"/>
        <path d="M83.5,128 Q86,123.5 90,124.5 Q94,125.5 97,123" fill="none" stroke="#e0f2fe" stroke-width="1.2" opacity="0.9">
          <animateTransform attributeName="transform" type="translate" values="0 0;0 -0.8;0 0" dur="4.5s" repeatCount="indefinite"/></path>`
    });
  }

  /* --- R1.5 Pulmonary embolism & DVT --- */
  function portraitPE(card, isDark, uid) {
    return portraitP2(card, isDark, uid, {
      pal: 'ashen', hair: 'long', eye: '#ffffff', eyeOp: 0.6, cheekOp: 0.08,
      mouth: cyanLips(true),
      over: sweat(56, 60) + sweat(104, 54)
    });
  }
  function bodyPE(card, isDark, uid, mini) {
    const t = theme(isDark);
    return bodyP2(card, isDark, uid, mini, {
      pal: 'ashen', hair: 'long', act: { lungs: '#38bdf8' },
      /* unilateral swollen red calf (DVT) */
      legsFx: swell(109.7, 202, 110, 232, 11) + `<ellipse cx="110" cy="217" rx="6.6" ry="13" fill="#ef4444" opacity="0.5" class="dm-pulse"/><ellipse cx="110" cy="214" rx="1.6" ry="4.5" fill="#7f1d1d" opacity="0.85"/>`,
      torsoFx: `<path d="M106,118 L116,124 L112,133 Z" fill="#7f1d1d" opacity="0.6"/><rect x="101.5" y="114.5" width="6" height="3.4" rx="1.7" fill="#450a0a" opacity="0.9"/>`
    });
  }

  /* --- R1.6 Pneumothorax & ARDS --- */
  function portraitPTX(card, isDark, uid) {
    return portraitP2(card, isDark, uid, {
      pal: 'dusky', hair: 'short', thin: false, cheekOp: 0.08,
      neck: tracheaP(7),
      mouth: cyanLips(true),
      over: sweat(56, 58) + sweat(106, 56) + sweat(60, 44)
    });
  }
  function bodyPTX(card, isDark, uid, mini) {
    const t = theme(isDark);
    return bodyP2(card, isDark, uid, mini, {
      pal: 'dusky', hair: 'short', act: {},
      torsoFx: `
        <!-- right hemithorax hyperexpanded with air, lung collapsed to the hilum -->
        <ellipse cx="88" cy="126" rx="15" ry="17" fill="${isDark ? 'rgba(186,230,253,0.16)' : 'rgba(224,242,254,0.85)'}" stroke="#7dd3fc" stroke-width="1" stroke-dasharray="2 2"/>
        ${organ(true, '#38bdf8', uid, 'M97,118 C93,118 92,123 93,129 C94,132 96,132 97,130 Z', t)}
        <!-- left lung: ARDS bilateral-pattern white-out patches -->
        ${organ(true, '#93c5fd', uid, 'M103,114 C112,113 118,122 117,134 C116,139 108,138 103,134 Z', t)}
        <g fill="#f8fafc" opacity="0.85"><circle cx="108" cy="120" r="1.8"/><circle cx="113" cy="126" r="2"/><circle cx="107" cy="130" r="1.7"/><circle cx="112" cy="133" r="1.4"/></g>
`,
      after: `<path d="M100,92 C100,100 103,106 106,112" stroke="#f1d0c8" stroke-width="3.2" fill="none" stroke-linecap="round"/>`
    });
  }

  const P3_ART = {
    htn: [portraitHTN, bodyHTN], acs: [portraitACS, bodyACS], hf: [portraitHF, bodyHF],
    af: [portraitAF, bodyAF], lipid: [portraitLipid, bodyLipid], ie: [portraitIE, bodyIE],
    asthma: [portraitAsthma, bodyAsthma], copd: [portraitCOPD, bodyCOPD], cap: [portraitCAP, bodyCAP],
    effusion: [portraitEffusion, bodyEffusion], pe: [portraitPE, bodyPE], ptx: [portraitPTX, bodyPTX]
  };

  /* ======================= PART 4 · GI, HEPATOBILIARY & RENAL ======================= */
  Object.assign(SKIN, {
    deepJaund: ['#f6dd7a', '#e3ba44', '#c29224']
  });

  const scratch = (x, y, rot) => `<g transform="rotate(${rot || 0} ${x} ${y})" stroke="#dc2626" stroke-width="0.9" stroke-linecap="round" opacity="0.72"><path d="M${x - 3},${y - 2} L${x + 3},${y - 1}"/><path d="M${x - 2.5},${y + 0.4} L${x + 3.5},${y + 1.4}"/><path d="M${x - 3},${y + 2.8} L${x + 2.5},${y + 3.6}"/></g>`;
  const dizzy = (x, y) => `<path d="M${x},${y} c4,-4 10,0 6,4 c-3,3 -7,0 -4,-2" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-linecap="round" opacity="0.8"/>`;
  const puffyEye = (op) => `<ellipse cx="66" cy="70" rx="8.5" ry="3.4" fill="#d8b4a0" opacity="${op}"/><ellipse cx="94" cy="70" rx="8.5" ry="3.4" fill="#d8b4a0" opacity="${op}"/><ellipse cx="66" cy="81" rx="9" ry="4.2" fill="#d8b4a0" opacity="${op}"/><ellipse cx="94" cy="81" rx="9" ry="4.2" fill="#d8b4a0" opacity="${op}"/>`;
  const bowelPath = 'M86,162 Q94,157 100,162 Q106,167 114,162 Q115,172 108,175 Q100,171 92,175 Q85,172 86,162 Z';
  const pancreasPath = 'M88,150 Q100,145 113,150 Q114,155 104,156 Q94,157 88,154 Z';

  /* --- G1.1 Upper GI Bleeding --- */
  function portraitUGIB(card, isDark, uid) {
    return portraitP2(card, isDark, uid, {
      pal: 'vpale', hair: 'short', cheekOp: 0.06,
      mouth: `<path d="M74,98 Q80,96.5 86,98" stroke="#c9a89d" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M78,96.5 L78.5,99.5 M82.5,96.5 L82,99.5" stroke="#9a7568" stroke-width="0.9" stroke-linecap="round"/>`,
      over: dizzy(112, 34) + dizzy(44, 42)
    });
  }
  function bodyUGIB(card, isDark, uid, mini) {
    const t = theme(isDark);
    return bodyP2(card, isDark, uid, mini, {
      pal: 'vpale', hair: 'short', stomach: true, act: { stomach: '#dc2626' },
      torsoFx: spider(91, 107, 0.72) + spider(109, 105, 0.65) +
        `<path d="M100,98 L100,138" stroke="#dc2626" stroke-width="2.4" stroke-linecap="round" opacity="0.85" class="dm-pulse"/>`
    });
  }

  /* --- G1.3 Acute Hepatitis & Obstructive Jaundice --- */
  function portraitHepatitis(card, isDark, uid) {
    return portraitP2(card, isDark, uid, {
      pal: 'deepJaund', hair: 'short', eye: '#f59e0b', eyeOp: 0.78, cheekOp: 0.14,
      neck: scratch(74, 122, -15) + scratch(87, 128, 12),
      mouth: `<path d="M75,99 Q80,97.5 85,99" stroke="#8a6428" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
    });
  }
  function bodyHepatitis(card, isDark, uid, mini) {
    const pal = SKIN.deepJaund;
    return bodyP2(card, isDark, uid, mini, {
      pal: 'deepJaund', hair: 'short', sclera: '#f59e0b', act: { liver: '#eab308' }, big: { liver: true },
      arms: limb(126, 112, 142, 154, 4.5),
      legsFx: scratch(90, 214, 10) + scratch(110, 222, -12),
      armsFx: scratch(135, 136, 18),
      torsoFx: `<ellipse cx="89" cy="153" rx="3.8" ry="2.6" fill="#16a34a" opacity="0.9" class="dm-pulse"/>`,
      after: `${limb(74, 112, 82, 146, 4.5)}${fist(86, 147, pal)}`
    });
  }

  /* --- G1.4 Acute Pancreatitis --- */
  function portraitPancreatitis(card, isDark, uid) {
    return portraitP2(card, isDark, uid, {
      pal: 'pjaund', hair: 'short', eye: '#f3c623', eyeOp: 0.42, cheekOp: 0.16,
      mouth: `<path d="M73,100 Q80,95.5 87,100" stroke="#9a684a" stroke-width="2" fill="none" stroke-linecap="round"/>`,
      over: sweat(57, 56) + sweat(102, 52) + sweat(109, 72) + sweat(52, 76)
    });
  }
  function bodyPancreatitis(card, isDark, uid, mini) {
    const t = theme(isDark);
    const pal = SKIN.pjaund;
    return bodyP2(card, isDark, uid, mini, {
      pal: 'pjaund', hair: 'short', sclera: '#f3c623',
      arms: '',
      torsoFx: `${organ(true, '#f97316', uid, pancreasPath, t)}
        ${bruise(100, 166, 6.2, 4.8, 0)}
        ${bruise(77, 164, 4.8, 7.5, -10)}${bruise(123, 164, 4.8, 7.5, 10)}
        <circle cx="100" cy="166" r="1.5" fill="#4c1d95" opacity="0.8"/>`,
      after: `${limb(74, 112, 92, 149, 4.5)}${limb(126, 112, 108, 149, 4.5)}${fist(95, 150, pal)}${fist(105, 150, pal)}`
    });
  }

  /* --- G1.5 Acute Appendicitis & Acute Cholecystitis --- */
  function portraitAppendicitis(card, isDark, uid) {
    return portraitP2(card, isDark, uid, {
      pal: 'flushed', hair: 'short', cheek: '#ef4444', cheekOp: 0.46,
      mouth: `<path d="M73,100 Q80,95.5 87,100" stroke="#9a4a3a" stroke-width="2" fill="none" stroke-linecap="round"/>`,
      over: heat(114, 42) + heat(122, 50) + sweat(58, 58)
    });
  }
  function bodyAppendicitis(card, isDark, uid, mini) {
    const pal = SKIN.flushed;
    return bodyP2(card, isDark, uid, mini, {
      pal: 'flushed', hair: 'short',
      arms: limb(126, 112, 142, 154, 4.5),
      torsoFx: `<circle cx="88" cy="171" r="6" fill="#ef4444" opacity="0.82" filter="url(#gl-${uid})" class="dm-pulse"/>
        <circle cx="88" cy="171" r="2.2" fill="#fef2f2"/>
        <ellipse cx="89" cy="151" rx="4.2" ry="3" fill="#16a34a" opacity="0.72" class="dm-pulse"/>`,
      after: `${limb(74, 112, 82, 169, 4.5)}${fist(86, 171, pal)}`
    });
  }

  /* --- G1.6 Inflammatory Bowel Disease (UC vs Crohn's) --- */
  function portraitIBD(card, isDark, uid) {
    return portraitP2(card, isDark, uid, {
      pal: 'vpale', hair: 'long', thin: true, cheekOp: 0.1,
      mouth: `<path d="M72,96 Q80,93.5 88,96 Q87,104 80,104.5 Q73,104 72,96 Z" fill="#e11d48" opacity="0.85"/>
        <circle cx="76.5" cy="99.5" r="2.1" fill="#ffffff" stroke="#dc2626" stroke-width="0.8"/>
        <circle cx="83.5" cy="100.5" r="1.8" fill="#ffffff" stroke="#dc2626" stroke-width="0.8"/>`
    });
  }
  function bodyIBD(card, isDark, uid, mini) {
    const t = theme(isDark);
    const en = (x, y) => `<circle cx="${x}" cy="${y}" r="3.4" fill="#e11d48" opacity="0.78"/><circle cx="${x - 0.9}" cy="${y - 0.9}" r="1.1" fill="#fecdd3"/>`;
    const pg = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="4.2" ry="5.5" fill="#6b21a8" opacity="0.85"/><ellipse cx="${x}" cy="${y}" rx="2.4" ry="3.4" fill="#ef4444" opacity="0.85"/>`;
    return bodyP2(card, isDark, uid, mini, {
      pal: 'vpale', hair: 'long', legW: 3.8, armW: 3.4, torsoW: 27,
      legsFx: en(90, 210) + en(89.6, 222) + pg(110.2, 218),
      torsoFx: organ(true, '#e11d48', uid, bowelPath, t)
    });
  }

  /* --- K1.1 Acute Kidney Injury --- */
  function portraitAKI(card, isDark, uid) {
    return portraitP2(card, isDark, uid, {
      pal: 'pale', hair: 'short', cheekOp: 0.12,
      under: puffyEye(0.32),
      mouth: `<path d="M74,99 Q80,97.5 86,99" stroke="#b89184" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M78,97.5 L78.5,100.5 M82,97.5 L81.5,100.5" stroke="#8a6357" stroke-width="0.85"/>`
    });
  }
  function bodyAKI(card, isDark, uid, mini) {
    return bodyP2(card, isDark, uid, mini, {
      pal: 'pale', hair: 'short', act: { kidneys: '#f97316' },
      legsFx: swell(90.2, 224, 90, 236, 8) + swell(109.8, 224, 110, 236, 8)
    });
  }

  /* --- K1.2 Chronic Kidney Disease & Uremia --- */
  function portraitCKD(card, isDark, uid) {
    return portraitP2(card, isDark, uid, {
      pal: 'sallow', hair: 'grey', cheekOp: 0.12,
      under: puffyEye(0.45) + `<ellipse cx="66" cy="82" rx="7" ry="2.6" fill="#7c5a46" opacity="0.22"/><ellipse cx="94" cy="82" rx="7" ry="2.6" fill="#7c5a46" opacity="0.22"/>`,
      mouth: `<path d="M75,99 Q80,97.5 85,99" stroke="#8a6a50" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
    });
  }
  function bodyCKD(card, isDark, uid, mini) {
    const t = theme(isDark);
    const smallKL = 'M88,158 C86,158 85.4,160.5 85.4,162 C85.4,164 86,166 88,166 C90,166 90.6,164 90.6,162 C90.6,160 90,158 88,158 Z';
    const smallKR = 'M112,158 C110,158 109.4,160.5 109.4,162 C109.4,164 110,166 112,166 C114,166 114.6,164 114.6,162 C114.6,160 114,158 112,158 Z';
    return bodyP2(card, isDark, uid, mini, {
      pal: 'sallow', hair: 'grey',
      legsFx: swell(90.4, 212, 90, 236, 10.5) + swell(109.6, 212, 110, 236, 10.5) + pit(89, 224) + pit(111, 228) + scratch(90, 206, 12) + scratch(110, 216, -15),
      armsFx: scratch(65, 136, -18) + scratch(135, 138, 16),
      torsoFx: organ(true, '#a855f7', uid, smallKL, t) + organ(true, '#a855f7', uid, smallKR, t)
    });
  }

  /* --- K1.3 Nephrotic Syndrome --- */
  function portraitNephrotic(card, isDark, uid) {
    return portraitP2(card, isDark, uid, {
      pal: 'pale', hair: 'long', cheekOp: 0.14,
      under: `<ellipse cx="66" cy="70" rx="10" ry="5" fill="#e2cfc4" opacity="0.9"/>
        <ellipse cx="94" cy="70" rx="10" ry="5" fill="#e2cfc4" opacity="0.9"/>
        <ellipse cx="66" cy="81.5" rx="11" ry="6" fill="#d8c0b4" opacity="0.88"/>
        <ellipse cx="94" cy="81.5" rx="11" ry="6" fill="#d8c0b4" opacity="0.88"/>
        <ellipse cx="52" cy="88" rx="11" ry="12" fill="url(#sk-${uid})"/>
        <ellipse cx="108" cy="88" rx="11" ry="12" fill="url(#sk-${uid})"/>`,
      mouth: `<path d="M75,99 Q80,100.5 85,99" stroke="#b08c80" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
    });
  }
  function bodyNephrotic(card, isDark, uid, mini) {
    const t = theme(isDark);
    return bodyP2(card, isDark, uid, mini, {
      pal: 'pale', hair: 'long', legW: 7.5, armW: 6, torsoW: 35, act: { kidneys: '#eab308' },
      belly: `<ellipse cx="100" cy="166" rx="31" ry="22" fill="${t.glassL}" stroke="${t.glassLine}" stroke-opacity="0.45" stroke-width="1.1"/>
        <path d="M100,144 A31,22 0 0 1 100,188 Z" fill="${t.glassR}"/>
        <ellipse cx="100" cy="171" rx="25" ry="13" fill="#bae6fd" opacity="0.34"/>`,
      legsFx: swell(90.4, 200, 90, 236, 13.5) + swell(109.6, 200, 110, 236, 13.5) + pit(88.6, 220) + pit(111.4, 224) + pit(90.6, 230)
    });
  }

  /* --- K1.4 Acute Glomerulonephritis (Nephritic / PSGN) --- */
  function portraitAGN(card, isDark, uid) {
    return portraitP2(card, isDark, uid, {
      pal: 'ruddy', hair: 'short', cheek: '#ef4444', cheekOp: 0.42,
      under: puffyEye(0.55),
      mouth: `<path d="M75,99 L85,99" stroke="#9a4a3a" stroke-width="1.8" stroke-linecap="round"/>`
    });
  }
  function bodyAGN(card, isDark, uid, mini) {
    const crust = (x, y) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#d97706" opacity="0.82"/><circle cx="${x}" cy="${y}" r="1.6" fill="#fef08a" opacity="0.85"/>`;
    return bodyP2(card, isDark, uid, mini, {
      pal: 'ruddy', hair: 'short', act: { kidneys: '#e11d48' },
      legsFx: swell(90.2, 226, 90, 236, 8.5) + swell(109.8, 226, 110, 236, 8.5) + crust(90, 210) + crust(110.4, 218),
      torsoFx: `<ellipse cx="100" cy="180" rx="5.5" ry="4" fill="#991b1b" opacity="0.78"/>`
    });
  }

  /* --- K1.5 Electrolyte & Acid-Base Emergencies --- */
  function portraitElectrolyte(card, isDark, uid) {
    return portraitP2(card, isDark, uid, {
      pal: 'ashen', hair: 'short', cheekOp: 0.1,
      mouth: `<ellipse cx="80" cy="99" rx="5" ry="4.5" fill="#7f1d1d" opacity="0.82"/><ellipse cx="80" cy="97.5" rx="3" ry="1.4" fill="#fca5a5" opacity="0.5"/>`,
      over: dizzy(112, 34) + puff(88, 102, 1.05)
    });
  }
  function bodyElectrolyte(card, isDark, uid, mini) {
    return bodyP2(card, isDark, uid, mini, {
      pal: 'ashen', hair: 'short', act: { heart: '#ef4444', kidneys: '#38bdf8' },
      arms: limb(74, 112, 66, 160, 4.5) + limb(126, 112, 134, 160, 4.5),
      torsoFx: `<path d="M92,126 l3,0 l2,-8 l2,8 l3,0" fill="none" stroke="#fef08a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" class="dm-pulse"/>`
    });
  }

  /* ======================= PART 5 · PEDIATRICS, GROWTH & EXANTHEMS ======================= */
  function portraitChild(card, isDark, uid, o) {
    const t = theme(isDark);
    const pal = SKIN[o.pal] || SKIN.baby;
    const rx = o.rx || 36, ry = o.ry || 35, cy = o.cy || 84;
    return `
      <svg viewBox="0 0 160 200" class="dm-svg" aria-hidden="true">
        <defs>${skinDefs(uid, pal)}</defs>
        <rect width="160" height="200" fill="${t.bg}"/>
        <polygon points="80,0 150,200 10,200" fill="${card.accent}" opacity="${isDark ? 0.09 : 0.06}"/>
        <path d="M34,200 L50,156 Q80,146 110,156 L126,200 Z" fill="${t.glassL}"/>
        <path d="M80,150 Q98,151 110,156 L126,200 L80,200 Z" fill="${t.glassR}"/>
        <path d="M50,156 Q80,146 110,156 L109,161 Q80,152 51,161 Z" fill="${t.glassHi}"/>
        <rect x="69" y="116" width="22" height="36" rx="9" fill="url(#sk-${uid})"/>
        ${o.neck || ''}
        <ellipse cx="80" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#sk-${uid})"/>
        <path d="M80,${cy - ry + 2} A${rx - 2},${ry - 2} 0 0 1 80,${cy + ry - 2} Z" fill="#7c5a46" opacity="${t.shade}"/>
        <ellipse cx="72" cy="${cy - 16}" rx="20" ry="14" fill="url(#hl-${uid})"/>
        ${o.hair != null ? o.hair : `<path d="M46,${cy - 10} C46,${cy - 38} 64,${cy - 42} 80,${cy - 42} C96,${cy - 42} 114,${cy - 38} 114,${cy - 10} C106,${cy - 22} 96,${cy - 26} 86,${cy - 23} C80,${cy - 26} 70,${cy - 25} 62,${cy - 20} C55,${cy - 18} 50,${cy - 14} 46,${cy - 10} Z" fill="${t.hair}" opacity="${t.hairOp}"/>`}
        ${o.under || ''}
        ${o.eye ? `<ellipse cx="66" cy="${cy + 2}" rx="8" ry="5" fill="${o.eye}" opacity="${o.eyeOp || 0.55}"/><ellipse cx="94" cy="${cy + 2}" rx="8" ry="5" fill="${o.eye}" opacity="${o.eyeOp || 0.55}"/>` : ''}
        <circle cx="66" cy="${cy + 2}" r="3.4" fill="#0f172a"/>
        <circle cx="94" cy="${cy + 2}" r="3.4" fill="#0f172a"/>
        <ellipse cx="55" cy="${cy + 13}" rx="7.5" ry="4.5" fill="${o.cheek || '#fb7185'}" opacity="${o.cheekOp != null ? o.cheekOp : 0.28}"/>
        <ellipse cx="105" cy="${cy + 13}" rx="7.5" ry="4.5" fill="${o.cheek || '#fb7185'}" opacity="${o.cheekOp != null ? o.cheekOp : 0.28}"/>
        ${o.mouth || `<path d="M74,${cy + 21} Q80,${cy + 24} 86,${cy + 21}" stroke="#b5654f" stroke-width="1.8" fill="none" stroke-linecap="round"/>`}
        ${o.over || ''}
      </svg>`;
  }

  /* Child full body on toddler height scale (shorter trunk/limbs, cuter head ratio) */
  function bodyChild(card, isDark, uid, mini, o) {
    const t = theme(isDark);
    const pal = SKIN[o.pal] || SKIN.baby;
    const dy = o.dy || 0; /* shift vertically for shorter/infant stature */
    const legW = o.legW || 5, armW = o.armW || 4, tw = o.torsoW || 22;
    const inner = `
      ${o.backFx || ''}
      ${o.legs != null ? o.legs : limb(94, 198 + dy, 93, 236, legW) + limb(106, 198 + dy, 107, 236, legW)}
      ${o.legsFx || ''}
      ${o.arms != null ? o.arms : limb(83, 152 + dy, 72, 184 + dy, armW) + limb(117, 152 + dy, 128, 184 + dy, armW)}
      ${o.armsFx || ''}
      <polygon points="100,${136 + dy} ${100 + tw},${200 + dy} ${100 - tw},${200 + dy}" fill="${t.glassL}" stroke="${t.glassLine}" stroke-opacity="0.45" stroke-width="1.1"/>
      <polygon points="100,${136 + dy} ${100 + tw},${200 + dy} 100,${200 + dy}" fill="${t.glassR}"/>
      ${o.belly || ''}
      ${o.torsoFx || ''}
      <rect x="96" y="${127 + dy}" width="8" height="11" rx="3.5" fill="url(#sk-${uid})"/>
      <ellipse cx="100" cy="${111 + dy}" rx="20" ry="20.5" fill="url(#sk-${uid})" stroke="${t.glassLine}" stroke-opacity="0.35" stroke-width="0.8"/>
      <path d="M100,${90.5 + dy} A20,20.5 0 0 1 100,${131.5 + dy} Z" fill="#7c5a46" opacity="${t.shade}"/>
      ${o.hair != null ? o.hair : `<path d="M81,${107 + dy} C81,${89 + dy} 119,${89 + dy} 119,${107 + dy} C113,${98 + dy} 105,${96 + dy} 100,${97 + dy} C95,${96 + dy} 87,${98 + dy} 81,${107 + dy} Z" fill="${t.hair}" opacity="${t.hairOp}"/>`}
      ${o.sclera ? `<ellipse cx="93" cy="${113 + dy}" rx="3.4" ry="2.3" fill="${o.sclera}" opacity="0.65"/><ellipse cx="107" cy="${113 + dy}" rx="3.4" ry="2.3" fill="${o.sclera}" opacity="0.65"/>` : ''}
      <circle cx="93" cy="${113 + dy}" r="1.9" fill="${t.ink}"/>
      <circle cx="107" cy="${113 + dy}" r="1.9" fill="${t.ink}"/>
      <ellipse cx="88" cy="${118.5 + dy}" rx="3.2" ry="2" fill="${o.cheek || '#fb7185'}" opacity="0.3"/>
      <ellipse cx="112" cy="${118.5 + dy}" rx="3.2" ry="2" fill="${o.cheek || '#fb7185'}" opacity="0.3"/>
      ${o.face || ''}
      ${o.after || ''}`;
    return frame(card, isDark, uid, mini, pal, inner, true);
  }

  /* --- P1.2 Malnutrition (Marasmus vs Kwashiorkor) --- */
  function portraitMalnutrition(card, isDark, uid) {
    return portraitChild(card, isDark, uid, {
      pal: 'sallow', rx: 39, ry: 35, cheekOp: 0.12,
      /* Flag sign: pale reddish-copper bands alternating in sparse hair */
      hair: `<path d="M46,72 C46,44 64,40 80,40 C96,40 114,44 114,72 C106,60 96,56 86,58 C80,55 70,56 62,60 Z" fill="#57534e" opacity="0.85"/>
        <path d="M52,58 Q80,48 108,58" stroke="#d97706" stroke-width="5" fill="none" opacity="0.85"/>
        <path d="M58,48 Q80,42 102,48" stroke="#fbbf24" stroke-width="3.2" fill="none" opacity="0.8"/>`,
      mouth: `<path d="M75,105 Q80,103.5 85,105" stroke="#8a6a50" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
    });
  }
  function bodyMalnutrition(card, isDark, uid, mini) {
    const t = theme(isDark);
    const flake = (x, y) => `<polygon points="${x - 2.6},${y - 1.5} ${x + 2.4},${y - 2} ${x + 3},${y + 2} ${x - 2},${y + 2.2}" fill="#b45309" opacity="0.72"/>`;
    return bodyChild(card, isDark, uid, mini, {
      pal: 'sallow', dy: 14, legW: 3.4, armW: 2.8, torsoW: 20,
      hair: `<path d="M81,120 C81,102 119,102 119,120 C112,112 104,110 100,111 C95,110 88,112 81,120 Z" fill="#57534e" opacity="0.85"/><path d="M84,113 Q100,107 116,113" stroke="#d97706" stroke-width="3" fill="none" opacity="0.85"/>`,
      belly: `<ellipse cx="100" cy="196" rx="25" ry="18" fill="${t.glassL}" stroke="${t.glassLine}" stroke-opacity="0.45" stroke-width="1.1"/>
        <ellipse cx="100" cy="200" rx="20" ry="11" fill="#fde68a" opacity="0.34"/>`,
      legsFx: swell(93.4, 224, 93, 236, 8) + swell(106.6, 224, 107, 236, 8) + flake(93.5, 214) + flake(106.5, 218) + flake(93, 226)
    });
  }

  /* --- P1.3 Short Stature (GHD vs Familial / CDGP) --- */
  function portraitShortStat(card, isDark, uid) {
    return portraitChild(card, isDark, uid, {
      pal: 'baby', rx: 38, ry: 36, cheekOp: 0.38,
      mouth: `<path d="M74,104 Q80,108 86,104" stroke="#c26a5a" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
    });
  }
  function bodyShortStat(card, isDark, uid, mini) {
    const t = theme(isDark);
    return bodyChild(card, isDark, uid, mini, {
      pal: 'baby', dy: 28, legW: 4.6, armW: 3.8, torsoW: 19,
      /* Reference standard height dashed line + subtle ghost silhouette above */
      backFx: `<line x1="28" y1="84" x2="172" y2="84" stroke="#eab308" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.85"/>
        <ellipse cx="100" cy="102" rx="17" ry="17.5" fill="${card.accent}" opacity="${isDark ? 0.14 : 0.08}"/>
        <line x1="140" y1="86" x2="140" y2="117" stroke="#eab308" stroke-width="1.4" stroke-linecap="round" opacity="0.8"/>`,
      torsoFx: `<circle cx="100" cy="135" r="3.4" fill="#38bdf8" filter="url(#gl-${uid})" class="dm-pulse"/>`
    });
  }

  /* --- P1.4 Scurvy & Severe Dental Caries --- */
  function portraitScurvy(card, isDark, uid) {
    return portraitChild(card, isDark, uid, {
      pal: 'pale', cheekOp: 0.16,
      /* Open mouth showing swollen bleeding gums + dark brown-black dental caries */
      mouth: `<path d="M68,99 Q80,96 92,99 Q91,112 80,113 Q69,112 68,99 Z" fill="#dc2626"/>
        <rect x="71" y="100.5" width="18" height="5.5" rx="2" fill="#f8fafc"/>
        <rect x="73" y="101" width="3.2" height="4.5" rx="0.8" fill="#451a03"/>
        <rect x="78.2" y="101" width="3.8" height="4.5" rx="0.8" fill="#1c1917"/>
        <rect x="84" y="101" width="3" height="4.5" rx="0.8" fill="#451a03"/>
        <path d="M70,100.5 Q80,98 90,100.5" stroke="#b91c1c" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        ${drop(75, 105, 0.45)}${drop(85, 105.5, 0.4)}`
    });
  }
  function bodyScurvy(card, isDark, uid, mini) {
    return bodyChild(card, isDark, uid, mini, {
      pal: 'pale', dy: 8,
      /* Slightly flexed painful legs (frog-leg / pseudoparalysis hint) */
      legs: limb(94, 206, 89, 221, 5) + limb(89, 221, 93, 236, 5) + limb(106, 206, 111, 221, 5) + limb(111, 221, 107, 236, 5),
      legsFx: `<circle cx="89" cy="221" r="4.8" fill="#f97316" opacity="0.48" class="dm-pulse"/><circle cx="111" cy="221" r="4.8" fill="#f97316" opacity="0.48" class="dm-pulse"/>
        <g fill="#dc2626">${dot(91, 212, 1.5)}${dot(89.5, 226, 1.5)}${dot(92.5, 231, 1.4)}${dot(109, 213, 1.5)}${dot(110.5, 226, 1.5)}${dot(107.5, 231, 1.4)}</g>`
    });
  }

  /* --- P1.5 Kawasaki Disease --- */
  function portraitKawasaki(card, isDark, uid) {
    return portraitChild(card, isDark, uid, {
      pal: 'flushed', eye: '#ef4444', eyeOp: 0.55, cheek: '#ef4444', cheekOp: 0.45,
      /* Unilateral cervical lymphadenopathy */
      neck: `<ellipse cx="64" cy="128" rx="7.5" ry="9" fill="${SKIN.flushed[1]}"/><ellipse cx="64" cy="128" rx="7.5" ry="9" fill="#ef4444" opacity="0.18"/>`,
      /* Cracked red lips + strawberry tongue */
      mouth: `<path d="M71,100 Q80,97 89,100 Q88,111 80,112.5 Q72,111 71,100 Z" fill="#dc2626"/>
        <g fill="#fecdd3">${dot(76, 104, 0.9)}${dot(80, 105, 0.9)}${dot(84, 104, 0.9)}${dot(78, 108, 0.9)}${dot(82, 108, 0.9)}</g>`,
      over: heat(116, 42) + heat(124, 50)
    });
  }
  function bodyKawasaki(card, isDark, uid, mini) {
    const t = theme(isDark);
    return bodyChild(card, isDark, uid, mini, {
      pal: 'flushed', dy: 8,
      /* Swollen red palms & soles + polymorphous trunk/leg rash + glowing coronary/heart */
      armsFx: `<circle cx="72" cy="193" r="4.6" fill="#dc2626" opacity="0.9"/><circle cx="128" cy="193" r="4.6" fill="#dc2626" opacity="0.9"/>`,
      legsFx: `<ellipse cx="93" cy="236" rx="5" ry="3.2" fill="#dc2626" opacity="0.9"/><ellipse cx="107" cy="236" rx="5" ry="3.2" fill="#dc2626" opacity="0.9"/>
        <g fill="#ef4444" opacity="0.72">${dot(93, 214, 1.8)}${dot(107, 218, 1.8)}${dot(94, 224, 1.6)}</g>`,
      torsoFx: `${organ(true, '#dc2626', uid, 'M100,162 C99,159 95,160 95.5,164 C96,168 100,171 101.5,172 C104,170 106,166 105.5,163 C105,159 101,159 100,162 Z', t)}
        <g fill="#ef4444" opacity="0.58">${dot(92, 178, 2)}${dot(107, 182, 2.2)}${dot(98, 188, 1.9)}${dot(104, 194, 1.8)}${dot(90, 192, 1.7)}</g>`
    });
  }

  /* --- P1.6 Pediatric Exanthems (Measles / Rubella / Scarlet Fever) --- */
  function portraitExanthem(card, isDark, uid) {
    return portraitChild(card, isDark, uid, {
      pal: 'flushed', eye: '#ef4444', eyeOp: 0.45, cheek: '#ef4444', cheekOp: 0.5,
      /* Circumoral pallor + Koplik spots inside cheek + rhinorrhea */
      under: `<ellipse cx="80" cy="103" rx="14" ry="9" fill="#fdf2ea" opacity="0.72"/>`,
      mouth: `<path d="M73,101 Q80,98 87,101 Q86,108 80,109 Q74,108 73,101 Z" fill="#e11d48"/>
        <g fill="#ffffff">${dot(76, 103.5, 1.1)}${dot(78.5, 105, 1)}${dot(83.5, 103.5, 1.1)}</g>`,
      over: `<path d="M81,92 C81,95 82,97 81.5,98.5" stroke="#bae6fd" stroke-width="2" stroke-linecap="round"/>
        <g fill="#ef4444" opacity="0.68">${dot(56, 72, 1.8)}${dot(104, 72, 1.8)}${dot(52, 92, 1.9)}${dot(108, 92, 1.9)}${dot(62, 62, 1.6)}${dot(98, 62, 1.6)}</g>`
    });
  }
  function bodyExanthem(card, isDark, uid, mini) {
    return bodyChild(card, isDark, uid, mini, {
      pal: 'flushed', dy: 8,
      torsoFx: `<g fill="#ef4444" opacity="0.65">${dot(94, 162, 2.2)}${dot(105, 166, 2.1)}${dot(90, 174, 2.2)}${dot(102, 178, 2.3)}${dot(109, 184, 2)}${dot(93, 188, 2.1)}${dot(100, 195, 2)}${dot(108, 196, 1.9)}</g>`,
      armsFx: `<g fill="#ef4444" opacity="0.7">${dot(78, 174, 1.8)}${dot(74, 184, 1.7)}${dot(122, 174, 1.8)}${dot(126, 184, 1.7)}</g>`,
      legsFx: `<g fill="#ef4444" opacity="0.7">${dot(93, 212, 1.8)}${dot(94, 224, 1.7)}${dot(107, 216, 1.8)}${dot(106, 228, 1.7)}</g>`,
      face: `<g fill="#ef4444" opacity="0.65">${dot(87, 114, 1.2)}${dot(113, 114, 1.2)}${dot(90, 121, 1.1)}${dot(110, 121, 1.1)}</g>`
    });
  }

  /* --- P1.7 Neonatal Jaundice (Hyperbilirubinemia) --- */
  function portraitNeoJaundice(card, isDark, uid) {
    return portraitChild(card, isDark, uid, {
      pal: 'deepJaund', rx: 38, ry: 36, eye: '#f59e0b', eyeOp: 0.78, cheek: '#f59e0b', cheekOp: 0.25,
      /* Newborn wisps of hair */
      hair: `<path d="M72,49 Q76,42 80,47 Q85,41 89,49" fill="none" stroke="${theme(isDark).hair}" stroke-opacity="0.7" stroke-width="1.6" stroke-linecap="round"/>`,
      mouth: `<path d="M75,105 Q80,108 85,105" stroke="#a16207" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
    });
  }
  function bodyNeoJaundice(card, isDark, uid, mini) {
    const t = theme(isDark);
    return bodyChild(card, isDark, uid, mini, {
      pal: 'deepJaund', dy: 24, legW: 4.8, armW: 4, torsoW: 20, sclera: '#f59e0b',
      hair: `<path d="M95,115 Q98,110 100,113 Q103,110 105,115" fill="none" stroke="${t.hair}" stroke-opacity="0.65" stroke-width="1.3" stroke-linecap="round"/>`,
      /* Kramer progression gradient overlay: deepest yellow at head/chest fading down to legs */
      torsoFx: `<polygon points="100,160 119,224 81,224" fill="#facc15" opacity="0.34"/>
        ${organ(true, '#d97706', uid, 'M89,192 Q96,188 104,192 Q102,198 95,199 Q89,198 89,192 Z', t)}`,
      legsFx: `<line x1="94" y1="222" x2="93" y2="236" stroke="#facc15" stroke-width="6.5" stroke-linecap="round" opacity="0.42"/>
        <line x1="106" y1="222" x2="107" y2="236" stroke="#facc15" stroke-width="6.5" stroke-linecap="round" opacity="0.42"/>`
    });
  }

  /* --- P1.8 Pediatric Airway Emergencies (Croup / Epiglottitis / AOM) --- */
  function portraitPedsAirway(card, isDark, uid) {
    return portraitChild(card, isDark, uid, {
      pal: 'flushed', cheek: '#ef4444', cheekOp: 0.45,
      /* Open mouth + drooling (epiglottitis) */
      mouth: `<ellipse cx="80" cy="104" rx="5.5" ry="4.8" fill="#7f1d1d" opacity="0.85"/>
        <path d="M82,107 C82,113 84,117 82.5,121 C81.4,123 84.5,123.5 84.5,120.5 C84.5,117 83.5,112 83.2,107 Z" fill="#7dd3fc" opacity="0.9"/>`,
      over: heat(116, 42) + heat(124, 50)
    });
  }
  function bodyPedsAirway(card, isDark, uid, mini) {
    return bodyChild(card, isDark, uid, mini, {
      pal: 'flushed', dy: 12,
      /* Tripod posture: arms bracing forward toward knees */
      arms: limb(84, 166, 90, 214, 4) + limb(116, 166, 110, 214, 4),
      torsoFx: `<path d="M100,148 L100,172" stroke="#f97316" stroke-width="4" stroke-linecap="round" filter="url(#gl-${uid})" class="dm-pulse"/>
        <ellipse cx="100" cy="153" rx="4.5" ry="3.2" fill="#ef4444" opacity="0.9" class="dm-pulse"/>`
    });
  }

  /* --- P1.9 Acute Diarrhea & Pediatric Dehydration --- */
  function portraitPedsDiarrhea(card, isDark, uid) {
    return portraitChild(card, isDark, uid, {
      pal: 'pale', cheekOp: 0.1,
      /* Sunken eyes + dry cracked lips + crying without tears */
      under: `<ellipse cx="66" cy="87" rx="8.5" ry="6" fill="#64748b" opacity="0.34"/><ellipse cx="94" cy="87" rx="8.5" ry="6" fill="#64748b" opacity="0.34"/>`,
      mouth: `<ellipse cx="80" cy="105" rx="5.5" ry="4" fill="#9f1239" opacity="0.8"/>
        <path d="M76,102 L76.5,104.5 M84,102 L83.5,104.5" stroke="#fde2e2" stroke-width="0.9"/>`
    });
  }
  function bodyPedsDiarrhea(card, isDark, uid, mini) {
    const t = theme(isDark);
    return bodyChild(card, isDark, uid, mini, {
      pal: 'pale', dy: 10, torsoW: 19,
      arms: limb(84, 164, 80, 198, 3.8) + limb(116, 164, 120, 198, 3.8),
      torsoFx: organ(true, '#38bdf8', uid, 'M90,188 Q100,183 110,188 Q110,198 100,200 Q90,198 90,188 Z', t)
    });
  }

  /* --- P1.10 Pediatric UTI & Intussusception --- */
  function portraitPedsUTI(card, isDark, uid) {
    return portraitChild(card, isDark, uid, {
      pal: 'flushed', cheek: '#ef4444', cheekOp: 0.44,
      mouth: `<path d="M73,106 Q80,101.5 87,106" stroke="#9a4a3a" stroke-width="2" fill="none" stroke-linecap="round"/>`,
      over: heat(116, 42) + heat(124, 50)
    });
  }
  function bodyPedsUTI(card, isDark, uid, mini) {
    const pal = SKIN.flushed;
    return bodyChild(card, isDark, uid, mini, {
      pal: 'flushed', dy: 10,
      arms: '',
      torsoFx: `<circle cx="94" cy="192" r="5.5" fill="#ef4444" opacity="0.82" filter="url(#gl-${uid})" class="dm-pulse"/>
        <circle cx="94" cy="192" r="2.6" fill="#fef08a" opacity="0.9"/>
        <ellipse cx="100" cy="202" rx="4.5" ry="3.5" fill="#f59e0b" opacity="0.85" class="dm-pulse"/>`,
      after: `${limb(84, 164, 92, 192, 3.8)}${limb(116, 164, 108, 192, 3.8)}${fist(95, 193, pal)}${fist(105, 193, pal)}`
    });
  }

  const P45_ART = {
    ugib: [portraitUGIB, bodyUGIB], hepatitis: [portraitHepatitis, bodyHepatitis],
    pancreatitis: [portraitPancreatitis, bodyPancreatitis], appendicitis: [portraitAppendicitis, bodyAppendicitis],
    ibd: [portraitIBD, bodyIBD], aki: [portraitAKI, bodyAKI], ckd: [portraitCKD, bodyCKD],
    nephrotic: [portraitNephrotic, bodyNephrotic], agn: [portraitAGN, bodyAGN],
    electrolyte: [portraitElectrolyte, bodyElectrolyte],
    malnutrition: [portraitMalnutrition, bodyMalnutrition], shortstat: [portraitShortStat, bodyShortStat],
    scurvy: [portraitScurvy, bodyScurvy], kawasaki: [portraitKawasaki, bodyKawasaki],
    exanthem: [portraitExanthem, bodyExanthem], neonataljaundice: [portraitNeoJaundice, bodyNeoJaundice],
    pedsairway: [portraitPedsAirway, bodyPedsAirway], pedsdiarrhea: [portraitPedsDiarrhea, bodyPedsDiarrhea],
    pedsuti: [portraitPedsUTI, bodyPedsUTI]
  };

  const P2_ART = {
    ida: [portraitIDA, bodyIDA], b12: [portraitB12, bodyB12], hemolysis: [portraitHemo, bodyHemo],
    leukemia: [portraitLeuk, bodyLeuk], sepsis: [portraitSepsis, bodySepsis], dengue: [portraitDengue, bodyDengue],
    tb: [portraitTB, bodyTB], hiv: [portraitHIV, bodyHIV], tropical: [portraitTropical, bodyTropical]
  };
  Object.assign(P2_ART, P3_ART, P45_ART);
  Object.keys(P2_ART).forEach(k => P25_KEYS.add(k));

  /* ---------- Router: wrap original engine ---------- */
  function portraitSVG(card, isDark, uidSuffix) {
    const id = card.artKey || card.id;
    if (!P25_KEYS.has(id)) return BASE.portraitSVG(card, isDark, uidSuffix);
    const uid = 'p25' + id + '-' + (uidSuffix || 'p');
    if (P2_ART[id]) return P2_ART[id][0](card, isDark, uid);
    if (id === 'cirrhosis') return portraitCirrhosis(card, isDark, uid);
    if (id === 'itp') return portraitITP(card, isDark, uid);
    return portraitHydro(card, isDark, uid);
  }

  function fullBodySVG(card, isDark, uidSuffix, mini) {
    const id = card.artKey || card.id;
    if (!P25_KEYS.has(id)) return BASE.fullBodySVG(card, isDark, uidSuffix, mini);
    const uid = 'b25' + id + '-' + (uidSuffix || (mini ? 'm' : 'b'));
    CUR_DARK = !!isDark;
    if (P2_ART[id]) return P2_ART[id][1](card, isDark, uid, mini);
    if (id === 'cirrhosis') return bodyCirrhosis(card, isDark, uid, mini);
    if (id === 'itp') return bodyITP(card, isDark, uid, mini);
    return bodyHydro(card, isDark, uid, mini);
  }

  window.DOCTOR_MODE_ART = Object.assign({}, BASE, { portraitSVG, fullBodySVG });
})();
