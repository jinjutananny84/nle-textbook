/* Doctor Mode — Horizontal 3-Zone Patient Cards, Visual Cutpoint Gauges, Mini Diagnosis Tree & Blind Recall Mode */
(function () {
  'use strict';

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function renderDoctorModePage(container, ctx) {
    const D = window.DOCTOR_MODE_DATA;
    if (!D) {
      container.innerHTML = '<p class="empty">กำลังโหลด Doctor Mode…</p>';
      return;
    }

    const S = ctx.state || {};
    if (!S.doctorMode || typeof S.doctorMode !== 'object') S.doctorMode = {};
    const saveState = ctx.save || function () {};
    const chapters = ctx.chapters || [];
    const cards = D.resolveCards(chapters);
    const focusCardId = ctx.focusCardId || '';

    const ui = {
      system: 'all',
      symptom: 'all',
      q: '',
      blind: !!S.doctorModeBlind,
      revealed: {}, // key: cardId + '|' + itemKey
      zoomSrc: '',
      zoomTitle: ''
    };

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
        <div class="dm-gauge${blurCls}" data-reveal="${esc(card.id)}|cp-${esc(cp.id)}" title="${ui.blind && !rev ? 'แตะเพื่อเฉลยค่า Cutpoint' : ''}">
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
        : `<a class="dm-tree-link" href="#/flows?ch=${esc(card.chapterId)}">ดู Flowchart บทนี้ ↗</a>`;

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

    function renderCard(card) {
      const mastered = isMastered(card.id);
      const revTitle = isRevealed(card.id, 'title');
      const revCues = isRevealed(card.id, 'cues');
      const isFocused = focusCardId && focusCardId === card.id;

      const portraitCues = (card.portrait.cues || []).map(c =>
        `<span class="dm-cue-pill${revCues ? '' : ' dm-blurred'}" data-reveal="${esc(card.id)}|cues">${revCues ? esc(c) : 'แตะดูจุดสังเกต'}</span>`
      ).join('');

      const bodyCues = (card.fullBody.cues || []).map(c =>
        `<span class="dm-cue-pill dm-cue-body${revCues ? '' : ' dm-blurred'}" data-reveal="${esc(card.id)}|cues">${revCues ? esc(c) : 'แตะดูอาการ'}</span>`
      ).join('');

      const labsHtml = (card.labs || []).map(l =>
        `<span class="dm-lab-chip dm-lab-${l.role || 'initial'}" title="${esc(l.note || '')}">${esc(l.name)}</span>`
      ).join('');

      return `
        <article class="dm-card${mastered ? ' is-mastered' : ''}${isFocused ? ' is-focused' : ''}" id="dm-card-${esc(card.id)}" style="--dm-accent:${card.accent}">
          <header class="dm-card-head">
            <div class="dm-card-title-wrap" data-reveal="${esc(card.id)}|title">
              <span class="dm-card-code">CASE ${esc(card.code)}</span>
              <div class="dm-card-names">
                <h2 class="dm-card-title${revTitle ? '' : ' dm-blurred'}">${revTitle ? esc(card.title) : '??? (แตะเพื่อเฉลยชื่อโรค)'}</h2>
                <span class="dm-card-sub${revTitle ? '' : ' dm-blurred'}">${revTitle ? esc(card.thTitle) : 'Blind Mode เปิดอยู่'} · ${esc(card.systemLabel)}</span>
              </div>
            </div>
            <div class="dm-card-actions">
              ${ui.blind ? `<button type="button" class="dm-btn-mini" data-reveal-all="${esc(card.id)}">👁 เฉลยการ์ดนี้</button>` : ''}
              <a class="dm-btn-mini" href="#/${esc(card.chapterId)}/${card.box}" title="อ่านเนื้อหาในตำรา">📖 กล่อง ${card.box}</a>
              <button type="button" class="dm-btn-mastery${mastered ? ' on' : ''}" data-master="${esc(card.id)}">${mastered ? '✓ จำได้แล้ว' : '○ ยังไม่แม่น'}</button>
            </div>
          </header>

          <div class="dm-zones">
            <!-- Zone 1: Left — Clinical ID Portrait (~25%) -->
            <section class="dm-zone dm-zone-id">
              <div class="dm-id-frame">
                <div class="dm-id-strip">
                  <span>PATIENT ID</span>
                  <span>#${esc(card.code)}</span>
                </div>
                <div class="dm-id-photo-wrap" data-zoom="${esc(card.portrait.src)}" data-zoom-title="${esc(card.title)} — ID Portrait">
                  <img src="${esc(card.portrait.src)}" alt="${esc(card.title)} ID portrait" loading="lazy">
                </div>
                <div class="dm-id-cues">${portraitCues}</div>
              </div>
            </section>

            <!-- Zone 2: Middle — Full-Body Standing + Ida Pedestal (~30%) -->
            <section class="dm-zone dm-zone-body">
              <div class="dm-body-stage">
                <div class="dm-height-scale" aria-hidden="true">
                  <i></i><i></i><i></i><i></i><i></i><i></i>
                </div>
                <div class="dm-body-photo-wrap" data-zoom="${esc(card.fullBody.src)}" data-zoom-title="${esc(card.title)} — Full Body">
                  <img src="${esc(card.fullBody.src)}" alt="${esc(card.title)} full body on Ida pedestal" loading="lazy">
                </div>
                <div class="dm-habitus-bar${revCues ? '' : ' dm-blurred'}" data-reveal="${esc(card.id)}|cues">
                  ${revCues ? esc(card.fullBody.habitus) : 'แตะดูรูปร่าง (Habitus)'}
                </div>
                <div class="dm-body-cues">${bodyCues}</div>
              </div>
            </section>

            <!-- Zone 3: Right — Labs, Visual Cutpoint Gauges & Mini Diagnosis Tree (~45%) -->
            <section class="dm-zone dm-zone-clinical">
              <div class="dm-sec">
                <div class="dm-sec-h"><span>LABS TO ORDER</span><small>สีเข้ม = ส่งคัดกรองแรก</small></div>
                <div class="dm-labs">${labsHtml}</div>
              </div>

              <div class="dm-sec">
                <div class="dm-sec-h"><span>KEY CUTPOINTS (VISUAL GAUGE)</span><small>${ui.blind ? 'แตะแต่ละแถบเพื่อเฉลย' : 'เชื่อมตรงกับ Numbers'}</small></div>
                <div class="dm-gauges">${(card.cutpoints || []).map(cp => renderGauge(card, cp)).join('')}</div>
              </div>

              ${renderMiniTree(card)}
            </section>
          </div>
        </article>
      `;
    }

    function filteredCards() {
      const q = ui.q.trim().toLowerCase();
      return cards.filter(c => {
        if (ui.system !== 'all' && c.chapterId !== ui.system) return false;
        if (ui.symptom !== 'all' && !(c.symptomTags || []).includes(ui.symptom)) return false;
        if (q) {
          const hay = (c.title + ' ' + c.thTitle + ' ' + c.searchTerms + ' ' + c.systemLabel).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
    }

    function draw() {
      const list = filteredCards();
      const masteredCount = cards.filter(c => isMastered(c.id)).length;
      const pct = Math.round((masteredCount / Math.max(1, cards.length)) * 100);

      container.innerHTML = `
        <div class="dm-wrap">
          <div class="dm-hero">
            <div class="dm-hero-top">
              <div>
                <span class="dm-pill-badge">PREVIEW · PILOT BATCH 1 (${cards.length} CARDS)</span>
                <h1>🩺 Doctor Mode</h1>
                <p>การ์ดคนไข้แนวนอนเชื่อม <b>อาการจริง (ID + Full-Body บนแท่น Ida)</b> → <b>แลป</b> → <b>แถบสี Cutpoint</b> → <b>Diagnosis Tree</b> จากข้อมูลจริงในเว็บ</p>
              </div>
              <div class="dm-hero-controls">
                <div class="dm-progress-box">
                  <div class="dm-progress-txt">จำได้แล้ว <b>${masteredCount}/${cards.length}</b> (${pct}%)</div>
                  <div class="dm-progress-bar"><i style="width:${pct}%"></i></div>
                </div>
                <label class="dm-blind-toggle${ui.blind ? ' on' : ''}">
                  <input type="checkbox" id="dmBlindChk" ${ui.blind ? 'checked' : ''}>
                  <span>🔒 Blind Cutpoint Mode</span>
                </label>
              </div>
            </div>

            <div class="dm-toolbar">
              <input type="search" id="dmSearch" class="dm-search" placeholder="ค้นชื่อโรค, แลป, cutpoint เช่น TSH, Cushing, 126, UPCR…" value="${esc(ui.q)}">
              <div class="dm-filter-group">
                ${D.SYSTEMS.map(s => `<button type="button" class="dm-chip${ui.system === s.id ? ' on' : ''}" data-sys="${esc(s.id)}">${esc(s.label)}</button>`).join('')}
              </div>
            </div>

            <div class="dm-symptom-bar">
              <small>กรองตามอาการเด่น:</small>
              <button type="button" class="dm-sym-chip${ui.symptom === 'all' ? ' on' : ''}" data-sym="all">ทั้งหมด</button>
              ${D.SYMPTOM_FILTERS.map(sf => `<button type="button" class="dm-sym-chip${ui.symptom === sf.id ? ' on' : ''}" data-sym="${esc(sf.id)}">${esc(sf.label)}</button>`).join('')}
            </div>
          </div>

          <div class="dm-list">
            ${list.length ? list.map(renderCard).join('') : '<p class="empty">ไม่พบการ์ดคนไข้ที่ตรงกับคำค้น — ลองล้างตัวกรองดูนะครับ</p>'}
          </div>

          ${ui.zoomSrc ? `
            <div class="dm-lightbox" id="dmLightbox">
              <div class="dm-lightbox-inner">
                <div class="dm-lightbox-h">
                  <b>${esc(ui.zoomTitle)}</b>
                  <button type="button" class="dm-lightbox-close" id="dmCloseZoom">✕</button>
                </div>
                <img src="${esc(ui.zoomSrc)}" alt="${esc(ui.zoomTitle)}">
              </div>
            </div>
          ` : ''}
        </div>
      `;

      bindEvents();
    }

    function bindEvents() {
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

      container.querySelectorAll('[data-sys]').forEach(btn => {
        btn.onclick = () => { ui.system = btn.dataset.sys; draw(); };
      });

      container.querySelectorAll('[data-sym]').forEach(btn => {
        btn.onclick = () => { ui.symptom = btn.dataset.sym; draw(); };
      });

      container.querySelectorAll('[data-master]').forEach(btn => {
        btn.onclick = () => { toggleMastery(btn.dataset.master); draw(); };
      });

      container.querySelectorAll('[data-reveal]').forEach(el => {
        el.onclick = e => {
          if (!ui.blind) return;
          if (e.target.closest('a')) return;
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

      container.querySelectorAll('[data-zoom]').forEach(el => {
        el.onclick = () => {
          ui.zoomSrc = el.dataset.zoom;
          ui.zoomTitle = el.dataset.zoomTitle || '';
          draw();
        };
      });

      const lb = container.querySelector('#dmLightbox');
      if (lb) {
        lb.onclick = e => {
          if (e.target === lb || e.target.id === 'dmCloseZoom') {
            ui.zoomSrc = '';
            ui.zoomTitle = '';
            draw();
          }
        };
      }
    }

    draw();

    if (focusCardId) {
      requestAnimationFrame(() => {
        const el = container.querySelector('#dm-card-' + focusCardId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
  }

  window.DOCTOR_MODE_VIEW = {
    renderDoctorModePage
  };
})();
