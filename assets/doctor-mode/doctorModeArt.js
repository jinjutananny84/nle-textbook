/* Doctor Mode — Translucent Ida / Monument Valley 2D Vector SVG Art Engine (Style B Dark + Style C Light) */
(function () {
  'use strict';

  function heightChartSVG(isDark) {
    const line = isDark ? 'rgba(148,163,184,0.22)' : 'rgba(30,41,59,0.18)';
    const major = isDark ? 'rgba(226,232,240,0.42)' : 'rgba(15,23,42,0.48)';
    const txt = isDark ? 'rgba(203,213,225,0.68)' : 'rgba(30,41,59,0.62)';
    let rows = '';
    for (let cm = 190, y = 18; cm >= 130; cm -= 5, y += 17) {
      const isMaj = cm % 10 === 0;
      rows += `<line x1="25" y1="${y}" x2="175" y2="${y}" stroke="${isMaj ? major : line}" stroke-width="${isMaj ? 1.2 : 0.65}"/>`;
      if (isMaj) {
        rows += `<text x="21" y="${y + 3}" text-anchor="end" font-size="7.5" font-weight="700" fill="${txt}" font-family="ui-monospace,monospace">${cm}</text>`;
        rows += `<text x="179" y="${y + 3}" text-anchor="start" font-size="7.5" font-weight="700" fill="${txt}" font-family="ui-monospace,monospace">${cm}</text>`;
      }
    }
    return rows;
  }

  function idaPedestalSVG(accent, isDark) {
    const t1 = isDark ? '#232946' : '#e7dfd8';
    const t2 = isDark ? '#171b31' : '#d6c9bf';
    return `
      <g transform="translate(0, 10)">
        <polygon points="100,220 160,238 100,256 40,238" fill="${t1}"/>
        <polygon points="100,225 144,238 100,251 56,238" fill="${t2}"/>
        <polyline points="40,238 100,256 160,238" fill="none" stroke="${accent}" stroke-width="2" stroke-opacity="0.9"/>
        <ellipse cx="100" cy="238" rx="28" ry="6.5" fill="${isDark ? '#020617' : '#64748b'}" opacity="${isDark ? 0.5 : 0.2}"/>
      </g>
    `;
  }

  /* Left ID Portrait: Minimalist round dot eyes (no sparkle), translucent Ida light-shadow shading */
  function portraitSVG(card, isDark, uidSuffix) {
    const id = card.artKey || card.id;
    const uid = id + '-' + (uidSuffix || 'p');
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

        <!-- Minimalist round dot eyes (no sparkle) -->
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

  /* Slow rainbow twinkling Ida winks surrounding the floating full-body figure */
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

  /* Full-Body SVG: Height-Chart Frame + Ida Pedestal + Calm White Internal Organs (ONLY affected organ glows!) */
  function fullBodySVG(card, isDark, uidSuffix, mini) {
    const id = card.artKey || card.id;
    const uid = id + '-' + (uidSuffix || (mini ? 'm' : 'b'));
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
      <svg viewBox="${mini ? '26 30 148 242' : '0 0 200 270'}" class="dm-svg" aria-hidden="true">
        <defs>
          <filter id="orgGlow-${uid}" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="3.5" result="b"/>
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        ${mini ? '' : `<rect width="200" height="270" fill="${bg}"/>${heightChartSVG(isDark)}`}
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

          <!-- Internal Ida Organs: calm translucent white by default; colored + glowing ONLY when active -->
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
    fullBodySVG
  };
})();
