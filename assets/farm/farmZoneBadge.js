/* Sky Garden Farm — Interactive Zone Hotspots & Frosted Progress Badges */
(function () {
  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderZoneButtonsHTML(zones, zoneStatsById, opts) {
    const cfg = window.SKY_FARM_CONFIG;
    const focusCh = (opts && opts.focusCh) || '';
    const compact = !!(opts && opts.compact);

    const hotspots = [];
    const badges = [];

    zones.forEach(z => {
      const st = zoneStatsById[z.id] || { known: 0, total: 0, pct: 0 };
      const tier = cfg.tierOf(st.pct);
      const isFocus = focusCh && focusCh === z.chId;

      // 1. Generous invisible clickable island hotspot + soft pastel hover halo
      const hx = (z.mask.cx / 10).toFixed(2);
      const hy = (z.mask.cy / 10).toFixed(2);
      const hw = Math.min(26, (z.mask.rx * 1.45) / 10).toFixed(2);
      const hh = Math.min(24, (z.mask.ry * 1.35) / 10).toFixed(2);

      hotspots.push(
        `<button type="button" class="sf-zone-hit${isFocus ? ' is-focus' : ''}" ` +
        `data-sf-zone="${z.id}" data-hdz="${z.chId}" ` +
        `aria-label="เปิดบท ${escHtml(z.label)} (${st.pct}% · จำได้แล้ว ${st.known}/${st.total} ตัว)" ` +
        `style="left:${hx}%;top:${hy}%;width:${hw}%;height:${hh}%">` +
        `<span class="sf-zone-halo" aria-hidden="true"></span>` +
        `</button>`
      );

      // 2. Interactive Monument Valley dark frosted progress pill badge
      const tipPos = z.badge.y < 24 ? 'tip-bottom' : 'tip-top';
      const sparkle = tier === 3 ? `<span class="sf-b-star" aria-hidden="true">✦</span>` : '';

      badges.push(
        `<button type="button" class="sf-badge sf-t${tier}${isFocus ? ' is-focus' : ''}${compact ? ' is-compact' : ''} ${tipPos}" ` +
        `data-sf-badge="${z.id}" data-hdz="${z.chId}" ` +
        `style="left:${z.badge.x}%;top:${z.badge.y}%">` +
        `<span class="sf-b-lbl">${escHtml(z.label)}</span>` +
        `<span class="sf-b-dot" aria-hidden="true">•</span>` +
        `<span class="sf-b-pct">${st.pct}%</span>` +
        sparkle +
        `<span class="sf-b-tip" role="tooltip"><b>${escHtml(z.zoneName)}</b><br>จำได้แล้ว ${st.known} / ${st.total} ตัว</span>` +
        `</button>`
      );
    });

    return `<div class="sf-hit-layer">${hotspots.join('')}</div><div class="sf-badge-layer">${badges.join('')}</div>`;
  }

  window.SKY_FARM_BADGE = {
    renderZoneButtonsHTML
  };
})();
