/* Doctor Mode — 2-Col Compact Horizontal ID Grid + Click-to-Open Full 3-Zone Clinical ID Detail */
(function () {
  'use strict';

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function renderDoctorModePage(container, ctx) {
    const D = window.DOCTOR_MODE_DATA;
    const ART = window.DOCTOR_MODE_ART;
    if (!D || !ART) {
      container.innerHTML = '<p class="empty">กำลังโหลด Doctor Mode…</p>';
      return;
    }

    const S = ctx.state || {};
    if (!S.doctorMode || typeof S.doctorMode !== 'object') S.doctorMode = {};
    if (S.doctorModeTheme !== 'light' && S.doctorModeTheme !== 'dark') {
      S.doctorModeTheme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    }
    const saveState = ctx.save || function () {};
    const chapters = ctx.chapters || [];
    const cards = D.resolveCards(chapters);
    const focusCardId = ctx.focusCardId || '';

    const ui = {
      system: 'all',
      neuroGroup: 'all',
      mskGroup: 'all',
      subGroup: 'all',
      symptom: 'all',
      q: '',
      blind: !!S.doctorModeBlind,
      openCardId: focusCardId && cards.some(c => c.id === focusCardId) ? focusCardId : '',
      revealed: {},
      zoomCardId: '',
      zoomType: ''
    };

    /* จำตำแหน่งล่าสุด — เปิดใหม่กลับไปที่การ์ดโรค/ตัวกรองเดิมเสมอ (เก็บในเครื่อง + ซิงก์ใน S) */
    const REMEMBER_KEYS = ['system', 'neuroGroup', 'mskGroup', 'subGroup', 'symptom', 'q', 'openCardId', 'lastCardId'];
    const LP_KEY = 'nle-tb-lastpos';
    const readLP = () => { try { return JSON.parse(localStorage.getItem(LP_KEY) || '{}') || {}; } catch (_) { return {}; } };
    const remember = ctx.remember !== false;
    ui.lastCardId = '';
    if (remember) {
      const saved = readLP().doctor || S.doctorLast;
      if (saved && typeof saved === 'object') REMEMBER_KEYS.forEach(k => { if (k in saved) ui[k] = saved[k]; });
      if (ui.lastCardId && !cards.some(c => c.id === ui.lastCardId)) ui.lastCardId = '';
      if (ui.openCardId && !cards.some(c => c.id === ui.openCardId)) ui.openCardId = '';
      // เปิดกลับไปที่การ์ดโรคล่าสุดเสมอ แม้ตอนออกจะกดกลับหน้ารวมไปแล้ว
      if (!ui.openCardId && ui.lastCardId) ui.openCardId = ui.lastCardId;
      if (focusCardId && cards.some(c => c.id === focusCardId)) ui.openCardId = focusCardId;
    }
    let _lastSnap = '';
    function rememberUI() {
      if (!remember) return;
      if (ui.openCardId) ui.lastCardId = ui.openCardId;
      const snap = {};
      REMEMBER_KEYS.forEach(k => { snap[k] = ui[k]; });
      const js = JSON.stringify(snap);
      if (js === _lastSnap) return;
      _lastSnap = js;
      try { const lp = readLP(); lp.doctor = snap; localStorage.setItem(LP_KEY, JSON.stringify(lp)); } catch (_) {}
      S.doctorLast = snap;
      saveState();
    }
    const scrollTopFn = ctx.scrollTop || (() => scrollTo({ top: 0, behavior: 'smooth' }));

    const isDmDark = () => S.doctorModeTheme === 'dark';

    function isMastered(id) {
      return !!(S.doctorMode && S.doctorMode[id] && S.doctorMode[id].done);
    }
    function toggleMastery(id) {
      if (!S.doctorMode) S.doctorMode = {};
      S.doctorMode[id] = { done: !isMastered(id), updated: Date.now() };
      saveState();
    }
    function isRevealed(cardId, key) {
      return !ui.blind || !!ui.revealed[cardId + '|' + key];
    }

    function headlineCutpoint(card) {
      const first = (card.cutpoints || [])[0];
      if (!first) return '';
      return first.displayValue || '';
    }

    function renderGauge(card, cp) {
      const rev = isRevealed(card.id, 'cp-' + cp.id);
      const blurCls = rev ? '' : ' dm-blurred';
      const repoBadge = cp.repoItem
        ? `<a class="dm-src-chip" href="#/${esc(cp.sourceRef.ch)}/${cp.repoItem.box}" title="ดึงจาก Numbers · กล่อง ${cp.repoItem.box}">${esc(cp.sourceRef.ch.toUpperCase())}·${cp.repoItem.box} ↗</a>`
        : '';

      const zonesHtml = (cp.zones || []).map(z =>
        `<div class="dm-gz dm-gz-${z.type}" style="width:${z.pct}%"><span>${rev ? esc(z.text) : '•••'}</span></div>`
      ).join('');

      return `
        <div class="dm-gauge${blurCls}" data-reveal="${esc(card.id)}|cp-${esc(cp.id)}">
          <div class="dm-gauge-head">
            <span class="dm-gauge-lbl">${esc(cp.label)}</span>
            <div class="dm-gauge-right">
              <strong class="dm-gauge-val${blurCls}">${rev ? esc(cp.displayValue) : 'แตะดูตัวเลข'}</strong>
              ${repoBadge}
            </div>
          </div>
          <div class="dm-gauge-track">
            <div class="dm-gauge-bar">${zonesHtml}</div>
            <div class="dm-gauge-pin" style="left:${cp.markerPct}%">
              <span class="dm-gauge-pin-tag${blurCls}">${rev ? esc(cp.markerText) : '?'}</span>
            </div>
          </div>
          ${cp.note ? `<div class="dm-gauge-note${blurCls}">${rev ? esc(cp.note) : 'แตะแถบนี้เพื่อเฉลยคำอธิบาย cutpoint'}</div>` : ''}
        </div>
      `;
    }

    function renderMiniTree(card) {
      const dt = card.diagnosisTree;
      if (!dt) return '';
      const flowLink = dt.flowRef
        ? `<a class="dm-tree-link" href="#/flows?ch=${esc(dt.flowRef.ch)}&flow=${esc(dt.flowRef.flowId)}">เปิด Flowchart เต็ม ↗</a>`
        : card.chapterId ? `<a class="dm-tree-link" href="#/flows?ch=${esc(card.chapterId)}">ดู Flowchart บทนี้ ↗</a>` : '';

      const branchesHtml = (dt.branches || []).map((b, idx) => {
        const rev = isRevealed(card.id, 'dx-' + idx);
        const blurCls = rev ? '' : ' dm-blurred';
        return `
          <div class="dm-branch" data-reveal="${esc(card.id)}|dx-${idx}">
            <div class="dm-branch-cond"><span class="dm-if">If</span> ${esc(b.cond)}</div>
            <div class="dm-branch-arrow">→</div>
            <div class="dm-branch-dx${blurCls}">
              <b>${rev ? esc(b.dx) : 'แตะเพื่อเฉลยโรค'}</b>
              ${b.sub ? `<small>${rev ? esc(b.sub) : '••••••'}</small>` : ''}
            </div>
          </div>
        `;
      }).join('');

      return `
        <div class="dm-sec">
          <div class="dm-sec-h">
            <span>MINI DIAGNOSIS TREE${card.repoFlow ? ' · ' + esc(card.repoFlow.title) : ''}</span>
            ${flowLink}
          </div>
          <div class="dm-tree-start">${esc(dt.startLabel)}</div>
          <div class="dm-tree-branches">${branchesHtml}</div>
        </div>
      `;
    }

    /* Compact Horizontal ID Card for 2-Column Grid Overview */
    function renderCompactCard(card, dark) {
      const mastered = isMastered(card.id);
      const cutStr = headlineCutpoint(card);
      const cuesHtml = (card.portrait.cues || []).slice(0, 2).map(q =>
        `<span class="dm-cue-pill${ui.blind ? ' dm-blurred' : ''}">${ui.blind ? '•••' : esc(q)}</span>`
      ).join('');

      return `
        <article class="dm-card dm-mini-card${mastered ? ' is-mastered' : ''}" data-open-card="${esc(card.id)}" style="--dm-accent:${card.accent}">
          <header class="dm-id-header dm-mini-header">
            <div class="dm-mini-head-l">
              <div class="dm-id-kicker">${esc(card.systemLabel)}</div>
              <h2 class="dm-mini-title${ui.blind ? ' dm-blurred' : ''}">${ui.blind ? '??? (แตะทายโรค)' : esc(card.title)}</h2>
            </div>
            <div class="dm-mini-head-r">
              ${mastered ? '<span class="dm-mini-ok" title="จำได้แล้ว">✓</span>' : ''}
              <div class="dm-holo-seal dm-holo-sm"><span>${esc(card.code)}</span></div>
            </div>
          </header>

          <div class="dm-mini-body">
            <!-- Left: ID Portrait -->
            <div class="dm-art-box dm-mini-id">
              ${ART.portraitSVG(card, dark, 'g')}
            </div>

            <!-- Middle: Mini Floating Full-Body Ida + Rainbow Winks -->
            <div class="dm-mini-float-slot">
              <div class="dm-mini-float-inner">
                ${ART.fullBodySVG(card, dark, 'gm', true)}
              </div>
            </div>

            <!-- Right: Concise Clinical Info -->
            <div class="dm-mini-info">
              <div class="dm-mini-th">${ui.blind ? 'สังเกตอาการจากภาพด้านซ้าย' : esc(card.thTitle)}</div>
              <div class="dm-cues">${cuesHtml}</div>
              ${cutStr ? `<div class="dm-mini-cut${ui.blind ? ' dm-blurred' : ''}">${ui.blind ? 'Cutpoint ซ่อนอยู่' : esc(cutStr)}</div>` : ''}
              <div class="dm-mini-foot">
                <div class="dm-barcode dm-barcode-sm"></div>
                <span class="dm-mini-more">ดูการ์ดเต็ม →</span>
              </div>
            </div>
          </div>
        </article>
      `;
    }

    /* Full 3-Zone Detail Card */
    function renderDetailCard(card, dark) {
      const mastered = isMastered(card.id);
      const revTitle = isRevealed(card.id, 'title');
      const revCues = isRevealed(card.id, 'cues');

      const portraitCues = (card.portrait.cues || []).map(c =>
        `<span class="dm-cue-pill${revCues ? '' : ' dm-blurred'}" data-reveal="${esc(card.id)}|cues">${revCues ? esc(c) : 'แตะดูจุดสังเกต'}</span>`
      ).join('');

      const bodyCues = (card.fullBody.cues || []).map(c =>
        `<span class="dm-cue-pill${revCues ? '' : ' dm-blurred'}" data-reveal="${esc(card.id)}|cues">${revCues ? esc(c) : 'แตะดูอาการ'}</span>`
      ).join('');

      const labsHtml = (card.labs || []).map(l =>
        `<span class="dm-lab-chip dm-lab-${l.role || 'initial'}" title="${esc(l.note || '')}">${esc(l.name)}</span>`
      ).join('');

      return `
        <div class="dm-detail-nav">
          <button type="button" class="dm-nav-btn dm-nav-back" id="dmBackGrid">← กลับหน้ารวมการ์ด (${cards.length} ใบ)</button>
          <div class="dm-detail-nav-r">
            <button type="button" class="dm-nav-btn" id="dmPrevCard">‹ การ์ดก่อนหน้า</button>
            <button type="button" class="dm-nav-btn" id="dmNextCard">การ์ดถัดไป ›</button>
          </div>
        </div>

        <article class="dm-card${mastered ? ' is-mastered' : ''}" id="dm-card-${esc(card.id)}" style="--dm-accent:${card.accent}">
          <header class="dm-id-header">
            <div class="dm-id-brand" data-reveal="${esc(card.id)}|title">
              <div class="dm-id-emblem">✚</div>
              <div class="dm-id-titles">
                <div class="dm-id-kicker">NANNIE COMPRE · CLINICAL ID REGISTRY</div>
                <h2 class="dm-card-title${revTitle ? '' : ' dm-blurred'}">
                  ${revTitle ? `${esc(card.title)} <span class="dm-card-th">· ${esc(card.thTitle)}</span>` : '??? (แตะเพื่อเฉลยชื่อโรค)'}
                </h2>
              </div>
            </div>
            <div class="dm-id-head-right">
              ${ui.blind ? `<button type="button" class="dm-hbtn" data-reveal-all="${esc(card.id)}">👁 เฉลยการ์ดนี้</button>` : ''}
              ${card.chapterId && card.box ? `<a class="dm-hbtn" href="#/${esc(card.chapterId)}/${card.box}" title="อ่านเนื้อหาในตำรา">📖 กล่อง ${card.box}</a>` : ''}
              <button type="button" class="dm-hbtn dm-hbtn-master${mastered ? ' on' : ''}" data-master="${esc(card.id)}">${mastered ? '✓ จำได้แล้ว' : '○ ยังไม่แม่น'}</button>
              <div class="dm-holo-seal" title="Case ${esc(card.code)}"><span>${esc(card.code)}</span></div>
            </div>
          </header>

          <div class="dm-zones">
            <section class="dm-zone dm-zone-id">
              <div class="dm-panel dm-id-frame">
                <div class="dm-strip-lbl"><span>ID PHOTO</span><span>#${esc(card.code)}</span></div>
                <div class="dm-art-box dm-art-id" data-zoom-card="${esc(card.id)}" data-zoom-type="portrait" title="แตะเพื่อขยายดูชัด ๆ">
                  ${ART.portraitSVG(card, dark, 'd')}
                </div>
                <div class="dm-cues">${portraitCues}</div>
              </div>
            </section>

            <section class="dm-zone dm-zone-body">
              <div class="dm-panel dm-body-stage">
                <div class="dm-strip-lbl"><span>HEIGHT SCALE (CM)</span><span>IDA PEDESTAL</span></div>
                <div class="dm-art-box dm-art-body" data-zoom-card="${esc(card.id)}" data-zoom-type="body" title="แตะเพื่อขยายดูชัด ๆ">
                  ${ART.fullBodySVG(card, dark, 'db', false)}
                </div>
                <div class="dm-habitus-bar${revCues ? '' : ' dm-blurred'}" data-reveal="${esc(card.id)}|cues">
                  ${revCues ? esc(card.fullBody.habitus) : 'แตะดูรูปร่าง (Habitus)'}
                </div>
                <div class="dm-cues">${bodyCues}</div>
              </div>
            </section>

            <section class="dm-zone dm-zone-clinical">
              <div class="dm-clinical-stack">
                <div class="dm-sec">
                  <div class="dm-sec-h"><span>LABS TO ORDER</span><small>สีเข้ม = ส่งคัดกรองแรก</small></div>
                  <div class="dm-labs">${labsHtml}</div>
                </div>
                <div class="dm-sec">
                  <div class="dm-sec-h"><span>KEY CUTPOINTS (VISUAL GAUGE)</span><small>${ui.blind ? 'แตะแต่ละแถบเพื่อเฉลย' : 'เชื่อมตรงกับ Numbers'}</small></div>
                  <div class="dm-gauges">${(card.cutpoints || []).map(cp => renderGauge(card, cp)).join('')}</div>
                </div>
                ${renderMiniTree(card)}
              </div>
              <div class="dm-barcode-row">
                <div class="dm-barcode"></div>
                <span>${esc(card.idNum || ('CASE-' + card.code))}</span>
              </div>
            </section>
          </div>
        </article>
      `;
    }

    function filteredCards() {
      const q = ui.q.trim().toLowerCase();
      return cards.filter(c => {
        if (ui.system !== 'all' && (c.systemId || c.chapterId) !== ui.system) return false;
        if (D.SUB_GROUPS && D.SUB_GROUPS[ui.system] && ui.subGroup !== 'all' && c.group !== ui.subGroup) return false;
        if (ui.system === 'b3' && ui.neuroGroup !== 'all' && c.group !== ui.neuroGroup) return false;
        if (ui.system === 'b5' && ui.mskGroup !== 'all' && c.group !== ui.mskGroup) return false;
        if (ui.symptom !== 'all' && !(c.symptomTags || []).includes(ui.symptom)) return false;
        if (q) {
          const hay = (c.title + ' ' + c.thTitle + ' ' + c.searchTerms + ' ' + c.systemLabel).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
    }

    function draw() {
      const dark = isDmDark();
      const list = filteredCards();
      const masteredCount = cards.filter(c => isMastered(c.id)).length;
      const pct = Math.round((masteredCount / Math.max(1, cards.length)) * 100);
      const openCard = ui.openCardId ? cards.find(c => c.id === ui.openCardId) : null;
      const zoomCard = ui.zoomCardId ? cards.find(c => c.id === ui.zoomCardId) : null;

      container.innerHTML = `
        <div class="dm-wrap ${dark ? 'dm-dark' : 'dm-light'}">
          <div class="dm-hero">
            <div class="dm-hero-top">
              <div>
                <span class="dm-pill-badge">OWNER PREVIEW · ${cards.length} CARDS</span>
                <h1>🩺 Doctor Mode</h1>
                <p>การ์ดคนไข้ ID สไตล์ <b>Ida โปร่งแสง + อวัยวะเรืองแสงตามโรค</b> · แตะการ์ดในหน้ารวมเพื่อเปิดดู <b>Full-Body + Cutpoint Gauge + Diagnosis Tree</b></p>
              </div>
              <div class="dm-hero-controls">
                <div class="dm-progress-box">
                  <div class="dm-progress-txt">จำได้แล้ว <b>${masteredCount}/${cards.length}</b> (${pct}%)</div>
                  <div class="dm-progress-bar"><i style="width:${pct}%"></i></div>
                </div>
                <div class="dm-ctrl-row">
                  <button type="button" id="dmThemeBtn" class="dm-theme-btn">
                    ${dark ? '🌙 Dark (Obsidian)' : '☀️ Light (Ivory)'}
                  </button>
                  <label class="dm-blind-toggle${ui.blind ? ' on' : ''}">
                    <input type="checkbox" id="dmBlindChk" ${ui.blind ? 'checked' : ''}>
                    <span>🔒 Blind Mode</span>
                  </label>
                </div>
              </div>
            </div>

            ${!openCard ? `
              <div class="dm-toolbar">
                <input type="search" id="dmSearch" class="dm-search" placeholder="ค้นชื่อโรค, แลป, cutpoint เช่น TSH, Cushing, 126, UPCR…" value="${esc(ui.q)}">
                <div class="dm-filter-group">
                  ${D.SYSTEMS.map(s => `<button type="button" class="dm-chip${ui.system === s.id ? ' on' : ''}" data-sys="${esc(s.id)}">${esc(s.label)}</button>`).join('')}
                </div>
              </div>
              ${ui.system === 'b3' && D.NEURO_GROUPS ? `
                <div class="dm-symptom-bar">
                  <small>กลุ่มย่อย B3 Neuro:</small>
                  ${D.NEURO_GROUPS.map(ng => `<button type="button" class="dm-sym-chip${ui.neuroGroup === ng.id ? ' on' : ''}" data-ngrp="${esc(ng.id)}">${esc(ng.label)}</button>`).join('')}
                </div>
              ` : ''}
              ${ui.system === 'b5' && D.MSK_GROUPS ? `
                <div class="dm-symptom-bar">
                  <small>กลุ่มย่อย B5 MSK/Rheum:</small>
                  ${D.MSK_GROUPS.map(mg => `<button type="button" class="dm-sym-chip${ui.mskGroup === mg.id ? ' on' : ''}" data-mgrp="${esc(mg.id)}">${esc(mg.label)}</button>`).join('')}
                </div>
              ` : ''}
              ${D.SUB_GROUPS && D.SUB_GROUPS[ui.system] ? `
                <div class="dm-symptom-bar">
                  <small>${esc(D.SUB_GROUPS[ui.system].label)}</small>
                  ${D.SUB_GROUPS[ui.system].groups.map(g => `<button type="button" class="dm-sym-chip${ui.subGroup === g.id ? ' on' : ''}" data-sgrp="${esc(g.id)}">${esc(g.label)}</button>`).join('')}
                </div>
              ` : ''}
              <div class="dm-symptom-bar">
                <small>กรองตามอาการเด่น:</small>
                <button type="button" class="dm-sym-chip${ui.symptom === 'all' ? ' on' : ''}" data-sym="all">ทั้งหมด</button>
                ${D.SYMPTOM_FILTERS.map(sf => `<button type="button" class="dm-sym-chip${ui.symptom === sf.id ? ' on' : ''}" data-sym="${esc(sf.id)}">${esc(sf.label)}</button>`).join('')}
              </div>
            ` : ''}
          </div>

          ${openCard
            ? renderDetailCard(openCard, dark)
            : `<div class="dm-grid-2col">${list.length ? list.map(c => renderCompactCard(c, dark)).join('') : '<p class="empty">ไม่พบการ์ดคนไข้ที่ตรงกับคำค้น — ลองล้างตัวกรองดูนะครับ</p>'}</div>`
          }

          ${zoomCard ? `
            <div class="dm-lightbox" id="dmLightbox">
              <div class="dm-lightbox-inner">
                <div class="dm-lightbox-h">
                  <b>${esc(zoomCard.title)} — ${ui.zoomType === 'portrait' ? 'ID Portrait' : 'Full-Body + Ida Pedestal'}</b>
                  <button type="button" class="dm-lightbox-close" id="dmCloseZoom">✕</button>
                </div>
                <div class="dm-lightbox-svg">
                  ${ui.zoomType === 'portrait' ? ART.portraitSVG(zoomCard, dark, 'z') : ART.fullBodySVG(zoomCard, dark, 'z', false)}
                </div>
              </div>
            </div>
          ` : ''}
        </div>
      `;

      bindEvents();
      rememberUI();
    }

    function bindEvents() {
      const themeBtn = container.querySelector('#dmThemeBtn');
      if (themeBtn) {
        themeBtn.onclick = () => {
          S.doctorModeTheme = isDmDark() ? 'light' : 'dark';
          saveState();
          draw();
        };
      }

      const blindChk = container.querySelector('#dmBlindChk');
      if (blindChk) {
        blindChk.onchange = e => {
          ui.blind = e.target.checked;
          S.doctorModeBlind = ui.blind ? 1 : 0;
          ui.revealed = {};
          saveState();
          draw();
        };
      }

      const searchEl = container.querySelector('#dmSearch');
      if (searchEl) {
        searchEl.oninput = e => {
          ui.q = e.target.value;
          const pos = e.target.selectionStart;
          draw();
          const nextSearch = container.querySelector('#dmSearch');
          if (nextSearch) {
            nextSearch.focus();
            try { nextSearch.setSelectionRange(pos, pos); } catch (_) {}
          }
        };
      }

      container.querySelectorAll('[data-sys]').forEach(btn => { btn.onclick = () => { ui.system = btn.dataset.sys; ui.neuroGroup = 'all'; ui.mskGroup = 'all'; ui.subGroup = 'all'; draw(); }; });
      container.querySelectorAll('[data-ngrp]').forEach(btn => { btn.onclick = () => { ui.neuroGroup = btn.dataset.ngrp; draw(); }; });
      container.querySelectorAll('[data-sgrp]').forEach(btn => { btn.onclick = () => { ui.subGroup = btn.dataset.sgrp; draw(); }; });
      container.querySelectorAll('[data-mgrp]').forEach(btn => { btn.onclick = () => { ui.mskGroup = btn.dataset.mgrp; draw(); }; });
      container.querySelectorAll('[data-sym]').forEach(btn => { btn.onclick = () => { ui.symptom = btn.dataset.sym; draw(); }; });

      container.querySelectorAll('[data-open-card]').forEach(el => {
        el.onclick = () => {
          ui.openCardId = el.dataset.openCard;
          ui.revealed = {};
          draw();
          scrollTopFn();
        };
      });

      const backBtn = container.querySelector('#dmBackGrid');
      if (backBtn) {
        backBtn.onclick = () => { ui.openCardId = ''; ui.revealed = {}; draw(); };
      }

      const prevBtn = container.querySelector('#dmPrevCard');
      if (prevBtn) {
        prevBtn.onclick = () => {
          const idx = cards.findIndex(c => c.id === ui.openCardId);
          ui.openCardId = cards[(idx - 1 + cards.length) % cards.length].id;
          ui.revealed = {};
          draw();
        };
      }

      const nextBtn = container.querySelector('#dmNextCard');
      if (nextBtn) {
        nextBtn.onclick = () => {
          const idx = cards.findIndex(c => c.id === ui.openCardId);
          ui.openCardId = cards[(idx + 1) % cards.length].id;
          ui.revealed = {};
          draw();
        };
      }

      container.querySelectorAll('[data-master]').forEach(btn => { btn.onclick = () => { toggleMastery(btn.dataset.master); draw(); }; });

      container.querySelectorAll('[data-reveal]').forEach(el => {
        el.onclick = e => {
          if (!ui.blind || e.target.closest('a')) return;
          const key = el.dataset.reveal;
          ui.revealed[key] = !ui.revealed[key];
          draw();
        };
      });

      container.querySelectorAll('[data-reveal-all]').forEach(btn => {
        btn.onclick = () => {
          const cid = btn.dataset.revealAll;
          const card = cards.find(c => c.id === cid);
          if (!card) return;
          ui.revealed[cid + '|title'] = true;
          ui.revealed[cid + '|cues'] = true;
          (card.cutpoints || []).forEach(cp => { ui.revealed[cid + '|cp-' + cp.id] = true; });
          ((card.diagnosisTree && card.diagnosisTree.branches) || []).forEach((_, idx) => {
            ui.revealed[cid + '|dx-' + idx] = true;
          });
          draw();
        };
      });

      container.querySelectorAll('[data-zoom-card]').forEach(el => {
        el.onclick = () => {
          ui.zoomCardId = el.dataset.zoomCard;
          ui.zoomType = el.dataset.zoomType;
          draw();
        };
      });

      const lb = container.querySelector('#dmLightbox');
      if (lb) {
        lb.onclick = e => {
          if (e.target === lb || e.target.id === 'dmCloseZoom') {
            ui.zoomCardId = '';
            ui.zoomType = '';
            draw();
          }
        };
      }
    }

    draw();
  }

  window.DOCTOR_MODE_VIEW = {
    renderDoctorModePage
  };
})();
