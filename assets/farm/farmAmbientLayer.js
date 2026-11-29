/* Sky Garden Farm — Living Ambient SVG Animation Layer (0..1000 calibrated, GPU-friendly, reduced-motion aware) */
(function () {
  function waterfallGroup(x, yTop, yBot, width, delay) {
    const h = yBot - yTop;
    const x1 = x - width * 0.28;
    const x2 = x + width * 0.25;
    return `<g class="sf-wf">
      <line class="sf-wf-stream" x1="${x1}" y1="${yTop}" x2="${x1}" y2="${yBot}" stroke="#e0f7ff" stroke-width="${Math.max(1.8, width * 0.24)}" stroke-linecap="round" style="animation-delay:${delay}s"/>
      <line class="sf-wf-stream sf-wf-s2" x1="${x}" y1="${yTop}" x2="${x}" y2="${yBot}" stroke="#ffffff" stroke-width="${Math.max(2, width * 0.28)}" stroke-linecap="round" style="animation-delay:${(delay + 0.55).toFixed(2)}s"/>
      <line class="sf-wf-stream sf-wf-s3" x1="${x2}" y1="${yTop + h * 0.08}" x2="${x2}" y2="${yBot}" stroke="#bae6fd" stroke-width="${Math.max(1.5, width * 0.18)}" stroke-linecap="round" style="animation-delay:${(delay + 1.05).toFixed(2)}s"/>
      <ellipse class="sf-wf-mist" cx="${x}" cy="${yBot + 2}" rx="${width * 1.15}" ry="${Math.max(5, width * 0.48)}" fill="#ffffff" style="animation-delay:${delay}s"/>
      <ellipse class="sf-wf-mist sf-wf-m2" cx="${x + width * 0.35}" cy="${yBot - 2}" rx="${width * 0.72}" ry="${Math.max(4, width * 0.32)}" fill="#e0f2fe" style="animation-delay:${(delay + 0.7).toFixed(2)}s"/>
    </g>`;
  }

  function pondRipples(cx, cy, rx, ry, tier, cls) {
    const sparkles = [];
    const pts = cls === 'b6'
      ? [[cx - 38, cy - 12], [cx + 28, cy + 16], [cx - 10, cy + 24], [cx + 42, cy - 10], [cx - 48, cy + 12], [cx + 6, cy - 22]]
      : [[cx - 42, cy - 16], [cx + 34, cy + 12], [cx - 8, cy + 28], [cx + 48, cy - 14], [cx - 52, cy + 16], [cx + 12, cy - 26]];
    pts.forEach(([sx, sy], idx) => {
      const minTier = idx < 2 ? 1 : idx < 4 ? 2 : 3;
      const on = tier >= minTier;
      sparkles.push(`<g class="sf-pond-spark ${cls}-t${minTier}${on ? ' is-on' : ''}" data-sf-spark="${cls}" data-min-tier="${minTier}" transform="translate(${sx},${sy})">
        <path class="sf-twinkle" d="M0,-6 L1.5,-1.5 L6,0 L1.5,1.5 L0,6 L-1.5,1.5 L-6,0 L-1.5,-1.5 Z" fill="${minTier === 3 ? '#fef08a' : '#ffffff'}" style="animation-delay:${(idx * 0.45).toFixed(2)}s"/>
      </g>`);
    });
    return `<g class="sf-pond" data-sf-pond="${cls}">
      <ellipse class="sf-ripple" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#ffffff" stroke-width="1.6"/>
      <ellipse class="sf-ripple sf-r2" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#e0f2fe" stroke-width="1.4"/>
      <ellipse class="sf-ripple sf-r3" cx="${cx + 18}" cy="${cy - 8}" rx="${rx * 0.65}" ry="${ry * 0.65}" fill="none" stroke="#fce7f3" stroke-width="1.2"/>
      ${sparkles.join('')}
    </g>`;
  }

  function crystalPulse(cx, cy, zoneId, isTier3) {
    return `<g class="sf-crystal-fx${isTier3 ? ' is-on' : ''}" data-sf-tier3-fx="${zoneId}" transform="translate(${cx},${cy})">
      <circle class="sf-crystal-halo" cx="0" cy="0" r="24" fill="url(#sfGoldGlow)"/>
      <path class="sf-crystal-star" d="M0,-14 L3,-3 L14,0 L3,3 L0,14 L-3,3 L-14,0 L-3,-3 Z" fill="#fffbeb"/>
      <circle class="sf-crystal-orb" cx="-16" cy="-10" r="2.2" fill="#fde68a"/>
      <circle class="sf-crystal-orb sf-co2" cx="17" cy="-8" r="2" fill="#fbcfe8"/>
      <circle class="sf-crystal-orb sf-co3" cx="12" cy="14" r="1.8" fill="#a5f3fc"/>
    </g>`;
  }

  function renderAmbientSVG(zonePctMap, uid) {
    const cfg = window.SKY_FARM_CONFIG;
    const tB6 = cfg.tierOf(zonePctMap.B6 || 0);
    const tB9 = cfg.tierOf(zonePctMap.B9 || 0);
    const tB10 = cfg.tierOf(zonePctMap.B10 || 0);
    const tRS = cfg.tierOf(zonePctMap.RS || 0);
    const tMSK = cfg.tierOf(zonePctMap.MSK || 0);

    return `<svg class="sf-ambient-svg" viewBox="0 0 1000 1000" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="sfCloudW_${uid}" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.52"/>
          <stop offset="55%" stop-color="#ffe4f2" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="sfLanternGlow_${uid}" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="0.72"/>
          <stop offset="45%" stop-color="#fbbf24" stop-opacity="0.24"/>
          <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="sfGoldGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fffbeb" stop-opacity="0.82"/>
          <stop offset="50%" stop-color="#fde68a" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#fde68a" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- 1. Drifting Pastel Clouds (top-left, top-right, bottom corners) -->
      <g class="sf-clouds">
        <ellipse class="sf-cloud sf-c1" cx="110" cy="58" rx="95" ry="30" fill="url(#sfCloudW_${uid})"/>
        <ellipse class="sf-cloud sf-c2" cx="875" cy="72" rx="115" ry="34" fill="url(#sfCloudW_${uid})"/>
        <ellipse class="sf-cloud sf-c3" cx="88" cy="952" rx="110" ry="32" fill="url(#sfCloudW_${uid})"/>
        <ellipse class="sf-cloud sf-c4" cx="912" cy="948" rx="118" ry="34" fill="url(#sfCloudW_${uid})"/>
      </g>

      <!-- 2. Flowing Water & Waterfalls -->
      ${waterfallGroup(135, 120, 210, 20, 0)}
      ${waterfallGroup(155, 290, 410, 18, 0.35)}
      ${waterfallGroup(200, 370, 480, 16, 0.7)}
      ${waterfallGroup(295, 640, 720, 12, 0.25)}
      ${waterfallGroup(385, 710, 880, 18, 0.5)}

      <!-- 3. Rippling Ponds & Lotus Glow (B6 & B9) -->
      ${pondRipples(190, 600, 36, 20, tB6, 'b6')}
      ${pondRipples(540, 820, 44, 24, tB9, 'b9')}

      <!-- 4. Monument Bridge Subtle Mint-Teal Light Pulse (x: 45%–68%, y: 33%–44%) -->
      <g class="sf-bridge-pulse">
        <path id="sfBridgePath_${uid}" d="M450,430 L562,340 L678,402" fill="none" stroke="#6ee7d8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" class="sf-bridge-glow"/>
      </g>

      <!-- 5. Sakura Petals drifting from B4 (x: 49%, y: 52%) -->
      <g class="sf-sakura" transform="translate(490,520)">
        <ellipse class="sf-petal sf-p1" cx="-16" cy="-14" rx="4.2" ry="2.2" fill="#fbcfe8"/>
        <ellipse class="sf-petal sf-p2" cx="12" cy="-22" rx="3.8" ry="2" fill="#f9a8d4"/>
        <ellipse class="sf-petal sf-p3" cx="-4" cy="-6" rx="3.6" ry="1.9" fill="#fdf2f8"/>
        <ellipse class="sf-petal sf-p4" cx="22" cy="-10" rx="4" ry="2.1" fill="#f472b6"/>
        <ellipse class="sf-petal sf-p5" cx="-24" cy="2" rx="3.4" ry="1.8" fill="#fbcfe8"/>
      </g>

      <!-- 6. Golden Bee Motes orbiting B10 (x: 54%, y: 16%) -->
      <g class="sf-bees" transform="translate(540,160)">
        <g class="sf-bee sf-b1">
          <circle cx="0" cy="0" r="2.8" fill="#fde047"/>
          <circle cx="0" cy="0" r="6" fill="#fef08a" opacity="0.35"/>
        </g>
        <g class="sf-bee sf-b2">
          <circle cx="0" cy="0" r="2.5" fill="#fbbf24"/>
          <circle cx="0" cy="0" r="5.5" fill="#fef08a" opacity="0.32"/>
        </g>
        <g class="sf-bee sf-b3">
          <circle cx="0" cy="0" r="2.2" fill="#fde047"/>
        </g>
      </g>

      <!-- 7. Warm Lantern Glow + Drifting Fireflies around Parasit (x: 38%, y: 61%) -->
      <g class="sf-lantern" transform="translate(384,606)">
        <circle class="sf-lantern-halo" cx="0" cy="0" r="28" fill="url(#sfLanternGlow_${uid})"/>
        <circle class="sf-firefly sf-ff1" cx="-16" cy="12" r="2.2" fill="#fef08a"/>
        <circle class="sf-firefly sf-ff2" cx="14" cy="-8" r="2" fill="#fde047"/>
        <circle class="sf-firefly sf-ff3" cx="-8" cy="-18" r="1.8" fill="#fffbeb"/>
        <circle class="sf-firefly sf-ff4" cx="20" cy="14" r="2.1" fill="#fde68a"/>
      </g>

      <!-- 8. Tier 3 Starlight / Crystal Pulses (B10 dome 53%,8% · RS spire 70%,44% · MSK rainbow sparkle 22%,9%) -->
      ${crystalPulse(530, 80, 'B10', tB10 >= 3)}
      ${crystalPulse(700, 440, 'RS', tRS >= 3)}
      ${crystalPulse(218, 92, 'MSK', tMSK >= 3)}
    </svg>`;
  }

  window.SKY_FARM_AMBIENT = {
    renderAmbientSVG
  };
})();
