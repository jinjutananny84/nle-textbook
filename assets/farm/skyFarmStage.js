/* Sky Garden Farm — Frameless Monument Valley SVG Stage, Preview Mode & Fullscreen Modal (v3) */
(function () {
  let _uidSeq = 0;
  let _previewMode = 'live'; // 'live' | '0' | '50' | '100' | 'mixed'
  let _previewOpen = false;
  let _modalEl = null;
  let _modalZoom = false;

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function isDarkNow() {
    const dt = document.documentElement.dataset.theme;
    if (dt === 'dark') return true;
    if (dt === 'light') return false;
    return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  function computeEffectiveZoneStats(liveStats, previewMode) {
    const cfg = window.SKY_FARM_CONFIG;
    const out = {};
    const byCh = (liveStats && liveStats.byCh) || {};
    cfg.FARM_ZONES_CONFIG.forEach(z => {
      const real = byCh[z.chId] || { known: 0, total: 0, pct: 0 };
      if (!previewMode || previewMode === 'live') {
        out[z.id] = { known: real.known, total: real.total, pct: real.pct };
      } else {
        let pct = 0;
        if (previewMode === '0') pct = 0;
        else if (previewMode === '50') pct = 50;
        else if (previewMode === '100') pct = 100;
        else if (previewMode === 'mixed') pct = cfg.MIXED_PREVIEW_PCT[z.id] != null ? cfg.MIXED_PREVIEW_PCT[z.id] : 50;
        const total = real.total || 20;
        const known = Math.round((pct / 100) * total);
        out[z.id] = { known, total, pct };
      }
    });
    return out;
  }

  function renderStageHTML({ stats, focusCh = '', compact = false, showPreview = true }) {
    const cfg = window.SKY_FARM_CONFIG;
    const uid = 'sf' + (++_uidSeq);
    const dark = isDarkNow();
    const eff = computeEffectiveZoneStats(stats, _previewMode);
    const pctMap = {};
    cfg.FARM_ZONES_CONFIG.forEach(z => { pctMap[z.id] = eff[z.id].pct; });

    const svgArt = window.SKY_FARM_AMBIENT.renderSkyFarmSVG(pctMap, { dark, uid });
    const interactiveHtml = window.SKY_FARM_BADGE.renderZoneButtonsHTML(cfg.FARM_ZONES_CONFIG, eff, { focusCh, compact });

    const previewHtml = showPreview ? `<div class="sf-pv-wrap${_previewOpen ? ' is-open' : ''}${_previewMode !== 'live' ? ' is-active' : ''}" data-sf-pv-wrap>
      <button type="button" class="sf-pv-toggle" data-sf-pv-toggle aria-expanded="${_previewOpen ? 'true' : 'false'}" title="พรีวิวระดับฟาร์มโดยไม่กระทบข้อมูลที่บันทึกไว้">
        <span class="sf-pv-ic" aria-hidden="true">✦</span>
        <span>พรีวิวระดับฟาร์ม${_previewMode !== 'live' ? ` (${escHtml(_previewMode === 'mixed' ? 'Mixed' : _previewMode + '%')})` : ''}</span>
      </button>
      <div class="sf-pv-menu" role="group" aria-label="เลือกโหมดพรีวิวระดับฟาร์ม">
        ${cfg.PREVIEW_MODES.map(m =>
          `<button type="button" class="sf-pv-opt${_previewMode === m.key ? ' on' : ''}" data-sf-pv="${m.key}">${escHtml(m.label)}</button>`
        ).join('')}
      </div>
    </div>` : '';

    return `<div class="sf-stage${compact ? ' is-compact' : ''}${dark ? ' is-dark' : ' is-light'}" data-sf-stage>
      <div class="sf-stage-art">${svgArt}</div>
      ${interactiveHtml}
      <button type="button" class="sf-ida-hit" data-sf-ida title="ทักทายน้อง Ida ✦" aria-label="น้อง Ida"></button>
      ${previewHtml}
    </div>`;
  }

  function renderCardHTML({ mode = 'home', focusCh = '', stats }) {
    const cfg = window.SKY_FARM_CONFIG;
    const dark = isDarkNow();
    const z = focusCh ? cfg.BY_CH_ID[focusCh] : null;
    const st = z && stats && stats.byCh ? (stats.byCh[z.chId] || { known: 0, total: 0, pct: 0 }) : null;
    const known = stats ? stats.known : 0;
    const total = stats ? stats.total : 0;
    const pct = stats ? stats.pct : 0;

    const badgeTxt = z
      ? `${z.icon} โซน ${escHtml(z.label)} · ${escHtml(z.zoneName)}`
      : '🌾 สวนลอยฟ้าจำยา & เชื้อ (12 โซนประจำบท)';

    const headingTxt = z && st
      ? `จำยา &amp; เชื้อบทนี้ได้แล้ว <b>${st.known}</b> / ${st.total} ตัว (${st.pct}%)`
      : `จำได้แล้ว <b>${known}</b> / ${total} ตัว (${pct}%) <small>· แตะเกาะหรือป้ายเพื่อเปิดบทนั้น</small>`;

    const actions = [
      z ? `<button type="button" class="btn small sf-act-btn" data-hdz="">🏡 ดูฟาร์มใหญ่รวม</button>` : '',
      `<button type="button" class="btn small sf-act-btn sf-expand-btn" data-sf-expand title="ขยายฟาร์มเต็มจอ">⤢ ขยายเต็มจอ</button>`,
      mode === 'home' ? `<a class="btn small sf-act-btn" href="#/db">💊 Drug &amp; Bug ↗</a>` : ''
    ].filter(Boolean).join('');

    return `<section class="sf-frameless ${mode === 'home' ? 'is-home' : ''}${z ? ' is-single' : ''}${dark ? ' is-dark' : ' is-light'}" data-sf-card>
      <div class="sf-card-hd">
        <div class="sf-card-meta">
          <span class="sf-card-pill">${badgeTxt}</span>
          <h3>${headingTxt}</h3>
        </div>
        <div class="sf-card-acts">${actions}</div>
      </div>
      <div class="sf-cloud-wrap">
        ${renderStageHTML({ stats, focusCh, compact: false, showPreview: true })}
      </div>
    </section>`;
  }

  function renderDrawerHTML({ stats, focusCh = '' }) {
    return `<div class="sf-drawer-frameless">
      ${renderStageHTML({ stats, focusCh, compact: true, showPreview: false })}
      <button type="button" class="sf-drawer-fs-btn" data-sf-expand title="ขยายสวนลอยฟ้าเต็มจอ">⤢ เต็มจอ</button>
    </div>`;
  }

  function applyPreviewToStage(stageEl, liveStats) {
    if (!stageEl) return;
    const cfg = window.SKY_FARM_CONFIG;
    const eff = computeEffectiveZoneStats(liveStats, _previewMode);

    let anyTopT3 = false;
    let centerT3 = false;

    cfg.FARM_ZONES_CONFIG.forEach(z => {
      const st = eff[z.id];
      const tier = cfg.tierOf(st.pct);
      if (tier >= 3 && (z.id === 'MSK' || z.id === 'B10' || z.id === 'B5')) anyTopT3 = true;
      if (tier >= 3 && (z.id === 'B4' || z.id === 'B10')) centerT3 = true;

      stageEl.querySelectorAll(`[data-sf-t2="${z.id}"]`).forEach(el => {
        el.style.opacity = tier >= 2 ? '1' : '0';
      });
      stageEl.querySelectorAll(`[data-sf-t3="${z.id}"]`).forEach(el => {
        el.style.opacity = tier >= 3 ? '1' : '0';
      });

      const badge = stageEl.querySelector(`[data-sf-badge="${z.id}"]`);
      if (badge) {
        badge.classList.remove('sf-t1', 'sf-t2', 'sf-t3');
        badge.classList.add('sf-t' + tier);
        const pctEl = badge.querySelector('.sf-b-pct');
        if (pctEl) pctEl.textContent = st.pct + '%';
        let star = badge.querySelector('.sf-b-star');
        if (tier === 3 && !star) {
          star = document.createElement('span');
          star.className = 'sf-b-star';
          star.setAttribute('aria-hidden', 'true');
          star.textContent = '✦';
          const tip = badge.querySelector('.sf-b-tip');
          badge.insertBefore(star, tip || null);
        } else if (tier < 3 && star) {
          star.remove();
        }
        const tip = badge.querySelector('.sf-b-tip');
        if (tip) {
          tip.innerHTML = `<b>${escHtml(z.zoneName)}</b><br>จำได้แล้ว ${st.known} / ${st.total} ตัว${_previewMode !== 'live' ? ' <em>(พรีวิว)</em>' : ''}`;
        }
      }
    });

    stageEl.querySelectorAll('[data-sf-aurora]').forEach(el => {
      el.style.opacity = anyTopT3 ? '1' : '0';
    });
    stageEl.querySelectorAll('[data-sf-center-t3]').forEach(el => {
      el.style.opacity = centerT3 ? '1' : '0';
    });

    const pvWrap = stageEl.querySelector('[data-sf-pv-wrap]');
    if (pvWrap) {
      pvWrap.classList.toggle('is-open', _previewOpen);
      pvWrap.classList.toggle('is-active', _previewMode !== 'live');
      const tog = pvWrap.querySelector('[data-sf-pv-toggle]');
      if (tog) {
        tog.setAttribute('aria-expanded', _previewOpen ? 'true' : 'false');
        const lbl = tog.querySelector('span:last-child');
        if (lbl) {
          lbl.textContent = 'พรีวิวระดับฟาร์ม' + (_previewMode !== 'live' ? ` (${_previewMode === 'mixed' ? 'Mixed' : _previewMode + '%'})` : '');
        }
      }
      pvWrap.querySelectorAll('[data-sf-pv]').forEach(b => {
        b.classList.toggle('on', b.getAttribute('data-sf-pv') === _previewMode);
      });
    }
  }

  function showMiniToast(msg) {
    let el = document.getElementById('sfMiniToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'sfMiniToast';
      el.className = 'sf-mini-toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function closeFullscreenModal() {
    if (_modalEl) {
      _modalEl.remove();
      _modalEl = null;
      _modalZoom = false;
      document.body.classList.remove('sf-modal-open');
    }
  }

  function openFullscreenModal({ stats, focusCh = '', onPick }) {
    closeFullscreenModal();
    const cfg = window.SKY_FARM_CONFIG;
    const dark = isDarkNow();
    const effLive = computeEffectiveZoneStats(stats, 'live');
    let t2Count = 0, t3Count = 0;
    cfg.FARM_ZONES_CONFIG.forEach(z => {
      const t = cfg.tierOf(effLive[z.id].pct);
      if (t >= 3) t3Count++;
      else if (t >= 2) t2Count++;
    });

    const modal = document.createElement('div');
    modal.className = `sf-modal${dark ? ' is-dark' : ' is-light'}`;
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'สวนลอยฟ้าจำยา & เชื้อ เต็มจอ');
    modal.innerHTML = `
      <div class="sf-modal-backdrop" data-sf-close></div>
      <div class="sf-modal-shell">
        <div class="sf-modal-bar">
          <div class="sf-modal-summary">
            <span class="sf-modal-title">🌾 สวนลอยฟ้าจำยา &amp; เชื้อ</span>
            <span class="sf-modal-stat">จำได้แล้ว <b>${stats.known}/${stats.total}</b> (${stats.pct}%)</span>
            <span class="sf-modal-tiers">Tier 2: <b>${t2Count}</b> · Tier 3 ✦: <b>${t3Count}</b> / 12 โซน</span>
          </div>
          <div class="sf-modal-acts">
            <button type="button" class="sf-modal-btn" data-sf-zoom>🔍 ซูม 1.45×</button>
            <button type="button" class="sf-modal-btn sf-modal-x" data-sf-close aria-label="ปิดหน้าต่างเต็มจอ">✕</button>
          </div>
        </div>
        <div class="sf-modal-viewport" data-sf-viewport>
          <div class="sf-modal-stage-wrap" data-sf-stage-wrap>
            ${renderStageHTML({ stats, focusCh, compact: false, showPreview: true })}
          </div>
        </div>
      </div>`;

    document.body.appendChild(modal);
    document.body.classList.add('sf-modal-open');
    _modalEl = modal;
    if (window.NLE_ICONIZE) window.NLE_ICONIZE(modal);

    modal.querySelectorAll('[data-sf-close]').forEach(el => {
      el.onclick = () => closeFullscreenModal();
    });

    const zoomBtn = modal.querySelector('[data-sf-zoom]');
    const vp = modal.querySelector('[data-sf-viewport]');
    if (zoomBtn && vp) {
      zoomBtn.onclick = () => {
        _modalZoom = !_modalZoom;
        vp.classList.toggle('is-zoomed', _modalZoom);
        zoomBtn.classList.toggle('on', _modalZoom);
        zoomBtn.textContent = _modalZoom ? '🔍 พอดีจอ (1×)' : '🔍 ซูม 1.45×';
        if (_modalZoom) {
          requestAnimationFrame(() => {
            vp.scrollLeft = (vp.scrollWidth - vp.clientWidth) / 2;
            vp.scrollTop = (vp.scrollHeight - vp.clientHeight) / 2;
          });
        }
      };
    }

    const onKey = e => {
      if (e.key === 'Escape') {
        closeFullscreenModal();
        window.removeEventListener('keydown', onKey);
      }
    };
    window.addEventListener('keydown', onKey);

    bindStage(modal, {
      stats,
      focusCh,
      onPick: zid => {
        closeFullscreenModal();
        if (onPick) onPick(zid);
        else location.hash = zid ? `#/db?ch=${zid}` : '#/db';
      }
    });
  }

  function bindStage(root, { stats, focusCh = '', onPick } = {}) {
    if (!root) return;

    root.querySelectorAll('[data-hdz]').forEach(el => {
      el.onclick = () => {
        const zid = el.getAttribute('data-hdz');
        if (onPick) onPick(zid);
        else location.hash = zid ? `#/db?ch=${zid}` : '#/db';
      };
    });

    root.querySelectorAll('[data-sf-ida]').forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        showMiniToast('น้อง Ida ขยิบตาให้กำลังใจ! ✦ สู้ ๆ นะคะ');
      };
    });

    root.querySelectorAll('[data-sf-stage]').forEach(stage => {
      const setHover = (zoneId, on) => {
        const hit = stage.querySelector(`[data-sf-zone="${zoneId}"]`);
        const badge = stage.querySelector(`[data-sf-badge="${zoneId}"]`);
        if (hit) hit.classList.toggle('is-hover', on);
        if (badge) badge.classList.toggle('is-hover', on);
      };

      stage.querySelectorAll('[data-sf-zone]').forEach(hit => {
        const zId = hit.getAttribute('data-sf-zone');
        hit.onmouseenter = () => setHover(zId, true);
        hit.onmouseleave = () => setHover(zId, false);
        hit.onfocus = () => setHover(zId, true);
        hit.onblur = () => setHover(zId, false);
      });

      stage.querySelectorAll('[data-sf-badge]').forEach(badge => {
        const zId = badge.getAttribute('data-sf-badge');
        badge.onmouseenter = () => setHover(zId, true);
        badge.onmouseleave = () => setHover(zId, false);
        badge.onfocus = () => setHover(zId, true);
        badge.onblur = () => setHover(zId, false);
      });

      const pvTog = stage.querySelector('[data-sf-pv-toggle]');
      if (pvTog) {
        pvTog.onclick = e => {
          e.stopPropagation();
          _previewOpen = !_previewOpen;
          document.querySelectorAll('[data-sf-stage]').forEach(st => applyPreviewToStage(st, stats));
        };
      }
      stage.querySelectorAll('[data-sf-pv]').forEach(btn => {
        btn.onclick = e => {
          e.stopPropagation();
          _previewMode = btn.getAttribute('data-sf-pv') || 'live';
          document.querySelectorAll('[data-sf-stage]').forEach(st => applyPreviewToStage(st, stats));
        };
      });
    });

    root.querySelectorAll('[data-sf-expand]').forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        openFullscreenModal({ stats, focusCh, onPick });
      };
    });
  }

  window.SKY_FARM = {
    renderCardHTML,
    renderDrawerHTML,
    renderStageHTML,
    openFullscreenModal,
    closeFullscreenModal,
    bindStage
  };
})();
