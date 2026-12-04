/* MEQ Case Quest (#/meq) — 4-Part Timed Exam Simulation + Self-Grading Checklist + Score Chart */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  const CACHE = window.__MEQ_DATA_CACHE || (window.__MEQ_DATA_CACHE = {
    index: null,
    trails: {},
    cases: {}
  });

  async function loadIndex() {
    if (CACHE.index) return CACHE.index;
    const r = await fetch('data/meq/index.json');
    if (!r.ok) throw new Error('โหลด data/meq/index.json ไม่สำเร็จ');
    CACHE.index = await r.json();
    return CACHE.index;
  }

  async function loadCasesForSystem(sysObj) {
    if (!sysObj || !sysObj.cases) return null;
    if (CACHE.cases[sysObj.system]) return CACHE.cases[sysObj.system];
    const r = await fetch(sysObj.cases);
    if (!r.ok) return null;
    const data = await r.json();
    CACHE.cases[sysObj.system] = data;
    return data;
  }

  async function loadTrailsForSystem(sysObj) {
    if (!sysObj || !sysObj.trails) return null;
    if (CACHE.trails[sysObj.system]) return CACHE.trails[sysObj.system];
    try {
      const r = await fetch(sysObj.trails);
      if (!r.ok) return null;
      const data = await r.json();
      CACHE.trails[sysObj.system] = data;
      return data;
    } catch (_) {
      return null;
    }
  }

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  }

  function fmtDate(ts) {
    try {
      const d = new Date(ts);
      return d.toLocaleDateString('th-TH', { day: 'numeric', month: 'short' }) + ' ' +
        d.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
    } catch (_) {
      return '';
    }
  }

  // Score calculation for a question given ticked checklist indices:
  // If answerKey has >= points items (e.g. "อย่างน้อย 6 ข้อ" with 7 keys), each tick = 1 pt capped at q.points.
  // If answerKey has < points items, scale proportionally to q.points (rounded to 0.5).
  function calcQuestionScore(q, tickedSet) {
    const pts = Number(q.points || 0);
    const keys = q.answerKey || [];
    if (!pts || !keys.length) return 0;
    const n = tickedSet ? tickedSet.size : 0;
    if (keys.length >= pts) return Math.min(pts, n);
    return Math.min(pts, Math.round((n / keys.length) * pts * 2) / 2);
  }

  function calcCaseTotalPoints(c) {
    return (c.parts || []).reduce((sum, p) => sum + (p.questions || []).reduce((qs, q) => qs + Number(q.points || 0), 0), 0);
  }

  function calcCaseTotalMinutes(c) {
    return (c.parts || []).reduce((sum, p) => sum + Number(p.minutes || 0), 0);
  }

  function renderMeqQuestPage(container, ctx) {
    const ART = window.MEQ_ART;
    if (!ART) {
      container.innerHTML = '<p class="empty">กำลังโหลด MEQ Case Quest…</p>';
      return;
    }
    const opts = ctx || {};
    const S = opts.state || {};
    const saveState = typeof opts.save === 'function' ? opts.save : () => {};
    const embedded = !!opts.embedded;
    const isPanel = !!opts.isPanel;
    const onOpenTrail = typeof opts.onOpenTrail === 'function' ? opts.onOpenTrail : null;

    if (!S.meq || typeof S.meq !== 'object') S.meq = { attempts: [] };
    if (!Array.isArray(S.meq.attempts)) S.meq.attempts = [];

    let indexData = null;
    const allCases = []; // { ...caseObj, system, systemName, trailObj }
    let timerId = null;

    const state = {
      screen: 'lobby', // lobby | exam | review
      sysFilter: 'all',
      mode: 'exam', // exam | practice
      activeCase: null,
      partIdx: 0,
      lockedParts: {}, // { 0: true, 1: true }
      answers: {}, // { 'p0q0': 'text...' }
      peeks: {}, // { 'p0q0': true } in practice mode
      ticks: {}, // { 'p0q0': Set([0, 2, ...]) }
      remainingSec: 0,
      curAttemptId: null,
      confirmEmpty: false
    };

    function stopTimer() {
      if (timerId) { clearInterval(timerId); timerId = null; }
    }

    function startPartTimer() {
      stopTimer();
      if (state.mode !== 'exam' || state.screen !== 'exam' || !state.activeCase) return;
      const part = state.activeCase.parts[state.partIdx];
      if (!part) return;
      state.remainingSec = Math.max(1, Number(part.minutes || 8)) * 60;
      updateTimerDOM();
      timerId = setInterval(() => {
        if (!container.isConnected || state.screen !== 'exam' || state.mode !== 'exam') {
          stopTimer();
          return;
        }
        state.remainingSec -= 1;
        updateTimerDOM();
        if (state.remainingSec <= 0) {
          stopTimer();
          lockAndAdvance(true);
        }
      }, 1000);
    }

    function updateTimerDOM() {
      const el = container.querySelector('#meqTimerVal');
      const wrap = container.querySelector('#meqTimerBadge');
      if (el) el.textContent = fmtTime(state.remainingSec);
      if (wrap) {
        wrap.classList.toggle('is-warn', state.remainingSec <= 120 && state.remainingSec > 30);
        wrap.classList.toggle('is-crit', state.remainingSec <= 30);
      }
    }

    function beginCase(c, mode) {
      stopTimer();
      state.activeCase = c;
      state.mode = mode || state.mode || 'exam';
      state.screen = 'exam';
      state.partIdx = 0;
      state.lockedParts = {};
      state.answers = {};
      state.peeks = {};
      state.ticks = {};
      state.curAttemptId = 'meq-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
      state.confirmEmpty = false;
      renderExam();
      if (state.mode === 'exam') startPartTimer();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function openPastAttempt(att) {
      const c = allCases.find(x => x.id === att.caseId);
      if (!c) return;
      stopTimer();
      state.activeCase = c;
      state.mode = att.mode || 'exam';
      state.screen = 'review';
      state.answers = Object.assign({}, att.answers || {});
      state.ticks = {};
      Object.entries(att.ticks || {}).forEach(([k, arr]) => {
        state.ticks[k] = new Set(Array.isArray(arr) ? arr : []);
      });
      state.curAttemptId = att.id;
      renderReview();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function persistCurrentAttempt() {
      if (!state.activeCase || !state.curAttemptId) return;
      const c = state.activeCase;
      const total = calcCaseTotalPoints(c);
      let earned = 0;
      (c.parts || []).forEach((p, pi) => {
        (p.questions || []).forEach((q, qi) => {
          earned += calcQuestionScore(q, state.ticks[`p${pi}q${qi}`]);
        });
      });
      const pct = total ? Math.round((earned / total) * 100) : 0;
      const ticksPlain = {};
      Object.entries(state.ticks).forEach(([k, set]) => {
        ticksPlain[k] = [...set];
      });
      const rec = {
        id: state.curAttemptId,
        ts: Date.now(),
        system: c.system,
        caseId: c.id,
        caseTitle: c.title,
        trailId: c.trailId || '',
        mode: state.mode,
        earned,
        total,
        pct,
        answers: Object.assign({}, state.answers),
        ticks: ticksPlain
      };
      const idx = S.meq.attempts.findIndex(a => a.id === rec.id);
      if (idx >= 0) {
        rec.ts = S.meq.attempts[idx].ts || rec.ts;
        S.meq.attempts[idx] = rec;
      } else {
        S.meq.attempts.unshift(rec);
        if (S.meq.attempts.length > 80) S.meq.attempts = S.meq.attempts.slice(0, 80);
      }
      saveState();
    }

    function lockAndAdvance(isTimeout) {
      if (!state.activeCase) return;
      // Save current textareas before leaving part
      container.querySelectorAll('textarea[data-qkey]').forEach(ta => {
        state.answers[ta.dataset.qkey] = ta.value;
      });
      state.lockedParts[state.partIdx] = true;
      state.confirmEmpty = false;
      stopTimer();

      if (state.partIdx + 1 < state.activeCase.parts.length) {
        state.partIdx += 1;
        renderExam(isTimeout ? 'หมดเวลา Part ก่อนหน้าแล้ว — ระบบล็อกคำตอบและเลื่อนมา Part ถัดไปอัตโนมัติ' : '');
        if (state.mode === 'exam') startPartTimer();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        state.screen = 'review';
        persistCurrentAttempt();
        renderReview();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }

    container.innerHTML = `<div class="meq-wrap"><div class="meq-loading">${ART.ic('quest', 20)} กำลังโหลดเคส MEQ…</div></div>`;

    async function init() {
      try {
        indexData = await loadIndex();
        const systems = indexData.systems || [];
        await Promise.all(systems.map(async s => {
          const [cd, td] = await Promise.all([loadCasesForSystem(s), loadTrailsForSystem(s)]);
          const trailsMap = {};
          if (td && Array.isArray(td.trails)) td.trails.forEach(t => { trailsMap[t.id] = t; });
          if (cd && Array.isArray(cd.cases)) {
            cd.cases.forEach(c => {
              allCases.push(Object.assign({}, c, {
                system: s.system,
                systemName: (td && td.systemName) || s.systemName,
                trailObj: trailsMap[c.trailId] || null
              }));
            });
          }
        }));

        if (opts.focusCaseId) {
          const hit = allCases.find(c => c.id === opts.focusCaseId);
          if (hit) {
            beginCase(hit, opts.mode === 'practice' ? 'practice' : 'exam');
            return;
          }
        }
        renderLobby();
      } catch (err) {
        container.innerHTML = `<div class="meq-wrap"><p class="empty">โหลดข้อมูลเคส MEQ ไม่สำเร็จ: ${esc(err.message)}</p></div>`;
      }
    }

    /* ---------- SCORE CHART PER SYSTEM (SVG) ---------- */
    function renderScoreChartSVG(systems, attempts) {
      const bySys = {};
      systems.forEach(s => { bySys[s.system] = { code: s.system.toUpperCase(), sum: 0, count: 0, status: s.status }; });
      attempts.forEach(a => {
        if (!bySys[a.system]) bySys[a.system] = { code: (a.system || '?').toUpperCase(), sum: 0, count: 0, status: 'done' };
        bySys[a.system].sum += Number(a.pct || 0);
        bySys[a.system].count += 1;
      });
      const rows = Object.values(bySys);
      const w = Math.max(420, rows.length * 54 + 40);
      const h = 164;
      const barW = 28;
      const chartTop = 22;
      const chartH = 104;

      const bars = rows.map((r, i) => {
        const avg = r.count ? Math.round(r.sum / r.count) : 0;
        const bh = Math.max(r.count ? 6 : 3, Math.round((avg / 100) * chartH));
        const x = 28 + i * 52;
        const y = chartTop + (chartH - bh);
        const fill = !r.count
          ? (r.status === 'done' ? 'rgba(94,234,212,0.22)' : 'rgba(148,163,184,0.18)')
          : avg >= 80 ? '#5eead4' : avg >= 60 ? '#fcd34d' : '#fb7185';
        return `<g>
          <rect x="${x}" y="${chartTop}" width="${barW}" height="${chartH}" rx="7" fill="rgba(148,163,184,0.10)"/>
          <rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="7" fill="${fill}"/>
          <text x="${x + barW / 2}" y="${y - 5}" text-anchor="middle" font-size="10" font-weight="800" fill="${r.count ? fill : '#64748b'}">${r.count ? avg + '%' : '—'}</text>
          <text x="${x + barW / 2}" y="${chartTop + chartH + 17}" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">${esc(r.code)}</text>
          <text x="${x + barW / 2}" y="${chartTop + chartH + 30}" text-anchor="middle" font-size="9" fill="#94a3b8">${r.count ? r.count + 'x' : ''}</text>
        </g>`;
      }).join('');

      return `<div class="meq-chart-scroll"><svg class="meq-chart-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="กราฟคะแนนเฉลี่ย MEQ แยกตามระบบ">
        <line x1="16" y1="${chartTop + chartH * 0.2}" x2="${w - 16}" y2="${chartTop + chartH * 0.2}" stroke="currentColor" stroke-opacity="0.08" stroke-dasharray="3 4"/>
        <line x1="16" y1="${chartTop + chartH * 0.5}" x2="${w - 16}" y2="${chartTop + chartH * 0.5}" stroke="currentColor" stroke-opacity="0.08" stroke-dasharray="3 4"/>
        ${bars}
      </svg></div>`;
    }

    /* ---------- LOBBY SCREEN ---------- */
    function renderLobby() {
      stopTimer();
      state.screen = 'lobby';
      const systems = (indexData && indexData.systems) || [];
      const attempts = S.meq.attempts || [];

      const bestByCase = {};
      attempts.forEach(a => {
        if (!bestByCase[a.caseId] || a.pct > bestByCase[a.caseId]) bestByCase[a.caseId] = a.pct;
      });

      const filteredCases = state.sysFilter === 'all'
        ? allCases
        : allCases.filter(c => c.system === state.sysFilter);

      const sysFiltersHtml = `<button type="button" class="meq-sys-pill${state.sysFilter === 'all' ? ' is-active' : ''} is-done" data-qsys="all">
        <span class="meq-sys-code">ทั้งหมด</span>
        <span class="meq-sys-st">${allCases.length} เคส</span>
      </button>` + systems.map(s => {
        const cnt = allCases.filter(c => c.system === s.system).length;
        return `<button type="button" class="meq-sys-pill${state.sysFilter === s.system ? ' is-active' : ''}${cnt ? ' is-done' : ' is-planned'}" data-qsys="${esc(s.system)}">
          <span class="meq-sys-code">${esc(s.system.toUpperCase())}</span>
          <span class="meq-sys-short">${esc(ART.SYS_SHORT[s.system] || s.systemName)}</span>
          <span class="meq-sys-st">${cnt ? cnt + ' เคส' : 'เร็ว ๆ นี้'}</span>
        </button>`;
      }).join('');

      const casesHtml = filteredCases.length ? `<div class="meq-case-grid">
        ${filteredCases.map(c => {
          const totalMin = calcCaseTotalMinutes(c);
          const totalPts = calcCaseTotalPoints(c);
          const best = bestByCase[c.id];
          return `<article class="meq-case-card">
            <div class="meq-cc-top">
              <div class="meq-cc-char">${ART.renderCharacterSVG(c.trailObj || { id: c.trailId, title: c.title }, 68, c.system)}</div>
              <div class="meq-cc-head">
                <div class="meq-cc-tags">
                  <span class="meq-pill-tag">${esc(c.system.toUpperCase())}</span>
                  ${best != null ? `<span class="meq-score-pill ${best >= 80 ? 'ok' : best >= 60 ? 'mid' : 'low'}">สูงสุด ${best}%</span>` : ''}
                </div>
                <h3>${esc(c.title)}</h3>
                <div class="meq-cc-meta">
                  <span>${ART.ic('layers', 13)} ${(c.parts || []).length} Parts</span>
                  <span>${ART.ic('timer', 13)} ${totalMin} นาที</span>
                  <span>${ART.ic('checkBox', 13)} ${totalPts} คะแนน</span>
                </div>
              </div>
            </div>
            <div class="meq-cc-acts">
              <button type="button" class="meq-btn meq-btn-primary" data-start-case="${esc(c.id)}" data-start-mode="exam">
                ${ART.ic('timer', 15)} สอบจับเวลา
              </button>
              <button type="button" class="meq-btn meq-btn-ghost" data-start-case="${esc(c.id)}" data-start-mode="practice">
                ${ART.ic('play', 15)} โหมดฝึกซ้อม
              </button>
              ${c.trailId ? `<button type="button" class="meq-btn meq-btn-subtle" data-go-trail="${esc(c.trailId)}">${ART.ic('trail', 14)} อ่านอาการ</button>` : ''}
            </div>
          </article>`;
        }).join('')}
      </div>` : `<div class="meq-coming-card">
        <div class="meq-coming-ic">${ART.ic('quest', 28)}</div>
        <h3>ยังไม่มีเคสในระบบนี้</h3>
        <p>กำลังทยอยเพิ่มเคสลง <code>data/meq/index.json</code> — เมื่อเพิ่มแล้วเคสจะโผล่ขึ้นมาให้อัตโนมัติ</p>
      </div>`;

      const histHtml = attempts.length ? `<div class="meq-hist-list">
        ${attempts.slice(0, 12).map(a => `
          <div class="meq-hist-item">
            <button type="button" class="meq-hist-main" data-open-att="${esc(a.id)}">
              <span class="meq-pill-tag">${esc((a.system || '').toUpperCase())}</span>
              <span class="meq-hist-title">${esc(a.caseTitle || a.caseId)}</span>
              <span class="meq-hist-mode">${a.mode === 'practice' ? 'ฝึกซ้อม' : 'สอบจริง'}</span>
              <span class="meq-hist-date">${esc(fmtDate(a.ts))}</span>
              <strong class="meq-score-pill ${a.pct >= 80 ? 'ok' : a.pct >= 60 ? 'mid' : 'low'}">${a.earned}/${a.total} (${a.pct}%)</strong>
            </button>
            <button type="button" class="meq-icon-del" data-del-att="${esc(a.id)}" title="ลบประวัตินี้">${ART.ic('trash', 14)}</button>
          </div>
        `).join('')}
      </div>` : `<p class="meq-muted" style="margin:8px 0 0">ยังไม่มีประวัติการทำเคส — ลองเริ่มเคสแรกได้เลย!</p>`;

      const lobbyHeaderHtml = embedded ? '' : `<div class="meq-header">
          <div class="meq-header-left">
            <div class="meq-emblem-raw">${ART.renderLogoIconSVG(44)}</div>
            <div>
              <div class="meq-title-row">
                <h1 class="meq-h1">12 · Mock Test MEQ</h1>
                <span class="meq-pill-tag">จำลองสอบ PLO 12.2 · 4 Parts ล็อกทีละตอน</span>
              </div>
              <p class="meq-sub">ฝึกเขียนตอบบน iPad แบบสอบจริง จับเวลาทีละ Part ส่งแล้วแก้ไขย้อนหลังไม่ได้ · ตรวจคำตอบเองพร้อมบันทึกกราฟคะแนน</p>
            </div>
          </div>
          <div class="meq-header-acts">
            <a class="meq-btn meq-btn-ghost" href="#/trail">${ART.ic('trail', 16)} ตามรอยอาการ</a>
          </div>
        </div>`;

      container.innerHTML = `<div class="${embedded ? 'meq-inner' : 'meq-wrap'}${isPanel ? ' is-panel' : ''}">
        ${lobbyHeaderHtml}

        <div class="meq-sys-bar">${sysFiltersHtml}</div>

        <section class="meq-section-card">
          <div class="meq-sec-head">
            <div>
              <span class="meq-sec-kicker">CASE LIBRARY</span>
              <h2 class="meq-h2">เลือกเคสฝึกทำ</h2>
            </div>
            <div class="meq-mode-hint">
              <span>${ART.ic('lock', 13)} โหมดสอบจริง: จับเวลา + ล็อกตอน</span>
              <span>${ART.ic('eye', 13)} โหมดฝึกซ้อม: ไม่จับเวลา + แอบดูเฉลยได้</span>
            </div>
          </div>
          ${casesHtml}
        </section>

        <div class="meq-stats-grid">
          <section class="meq-section-card">
            <div class="meq-sec-head">
              <div>
                <span class="meq-sec-kicker">PROGRESS</span>
                <h2 class="meq-h2">${ART.ic('chart', 18)} กราฟคะแนนเฉลี่ยแยกตามระบบ</h2>
              </div>
              <span class="meq-count-badge">ทำแล้ว ${attempts.length} ครั้ง</span>
            </div>
            ${renderScoreChartSVG(systems, attempts)}
          </section>

          <section class="meq-section-card">
            <div class="meq-sec-head">
              <div>
                <span class="meq-sec-kicker">HISTORY</span>
                <h2 class="meq-h2">${ART.ic('history', 18)} ประวัติการทำเคสล่าสุด</h2>
              </div>
            </div>
            ${histHtml}
          </section>
        </div>
      </div>`;

      container.querySelectorAll('[data-qsys]').forEach(b => {
        b.onclick = () => { state.sysFilter = b.dataset.qsys; renderLobby(); };
      });
      container.querySelectorAll('[data-start-case]').forEach(b => {
        b.onclick = () => {
          const c = allCases.find(x => x.id === b.dataset.startCase);
          if (c) beginCase(c, b.dataset.startMode);
        };
      });
      container.querySelectorAll('[data-open-att]').forEach(b => {
        b.onclick = () => {
          const att = S.meq.attempts.find(x => x.id === b.dataset.openAtt);
          if (att) openPastAttempt(att);
        };
      });
      container.querySelectorAll('[data-go-trail]').forEach(b => {
        b.onclick = () => {
          const tid = b.dataset.goTrail;
          if (onOpenTrail) onOpenTrail(tid);
          else location.hash = '#/trail?id=' + encodeURIComponent(tid);
        };
      });
      container.querySelectorAll('[data-del-att]').forEach(b => {
        b.onclick = () => {
          S.meq.attempts = S.meq.attempts.filter(x => x.id !== b.dataset.delAtt);
          saveState();
          renderLobby();
        };
      });
    }

    /* ---------- ACTIVE EXAM / PRACTICE SCREEN ---------- */
    function renderExam(noticeMsg) {
      const c = state.activeCase;
      if (!c) return renderLobby();
      const parts = c.parts || [];
      const part = parts[state.partIdx];
      const isExam = state.mode === 'exam';
      const isLast = state.partIdx === parts.length - 1;

      const stepperHtml = parts.map((p, i) => {
        const locked = !!state.lockedParts[i];
        const cur = i === state.partIdx;
        const canJump = !isExam;
        return `<button type="button" class="meq-step-pill${cur ? ' is-cur' : ''}${locked ? ' is-locked' : ''}" ${canJump ? `data-jump-part="${i}"` : 'disabled'}>
          ${locked ? ART.ic('lock', 12) : cur ? ART.ic('play', 12) : ''}
          <span>Part ${p.n}</span>
          <small>${p.minutes}m</small>
        </button>`;
      }).join('');

      // Cumulative info from Part 1 up to current partIdx (no answers shown)
      const infoCardsHtml = parts.slice(0, state.partIdx + 1).map((p, i) => {
        const isCurrent = i === state.partIdx;
        return `<div class="meq-info-block${isCurrent ? ' is-new' : ' is-prev'}">
          <div class="meq-info-hd">
            <span>${ART.ic('info', 14)} ข้อมูล Part ${p.n}${isCurrent ? ' (ใหม่)' : ' (ก่อนหน้า)'}</span>
          </div>
          <div class="meq-info-body">${esc(p.info || '').replace(/\n/g, '<br>')}</div>
        </div>`;
      }).join('');

      const questionsHtml = (part.questions || []).map((q, qi) => {
        const qkey = `p${state.partIdx}q${qi}`;
        const val = state.answers[qkey] || '';
        const peeking = !isExam && !!state.peeks[qkey];
        return `<div class="meq-q-card">
          <div class="meq-q-head">
            <div class="meq-q-title"><strong>ข้อ ${qi + 1}.</strong> ${esc(q.q)}</div>
            <span class="meq-pts-badge">${q.points} คะแนน</span>
          </div>
          <textarea class="meq-textarea" data-qkey="${esc(qkey)}" rows="5" placeholder="พิมพ์คำตอบที่นี่ (รองรับการพิมพ์บน iPad เหมือนห้องสอบจริง)…">${esc(val)}</textarea>
          ${!isExam ? `<div class="meq-peek-bar">
            <button type="button" class="meq-btn meq-btn-subtle" data-peek="${esc(qkey)}">
              ${ART.ic(peeking ? 'eyeOff' : 'eye', 14)} ${peeking ? 'ซ่อนเฉลย' : 'แอบดูเฉลย (โหมดฝึกซ้อม)'}
            </button>
            ${peeking ? `<div class="meq-peek-box">
              <div class="meq-peek-lbl">แนวคำตอบ (${(q.answerKey || []).length} ประเด็น):</div>
              <ul class="meq-list">${(q.answerKey || []).map(k => `<li>${esc(k)}</li>`).join('')}</ul>
            </div>` : ''}
          </div>` : ''}
        </div>`;
      }).join('');

      container.innerHTML = `<div class="${embedded ? 'meq-inner' : 'meq-wrap'} meq-exam-wrap${isPanel ? ' is-panel' : ''}">
        <div class="meq-exam-sticky">
          <div class="meq-exam-top">
            <div class="meq-exam-id">
              <button type="button" class="meq-btn meq-btn-ghost meq-btn-sm" id="meqExitExam">${ART.ic('back', 14)} ออก</button>
              <span class="meq-pill-tag">${esc(c.system.toUpperCase())}</span>
              <strong class="meq-exam-title">${esc(c.title)}</strong>
            </div>
            <div class="meq-exam-right">
              <button type="button" class="meq-btn meq-btn-sm ${isExam ? 'meq-btn-ghost' : 'meq-btn-amber'}" id="meqSwitchMode" title="สลับโหมดสอบจริง / ฝึกซ้อม">
                ${ART.ic(isExam ? 'lock' : 'unlock', 14)} ${isExam ? 'โหมดสอบจริง' : 'โหมดฝึกซ้อม'}
              </button>
              ${isExam ? `<div class="meq-timer-badge" id="meqTimerBadge">
                ${ART.ic('timer', 16)} <span id="meqTimerVal">${fmtTime(state.remainingSec)}</span>
              </div>` : `<div class="meq-timer-badge is-practice">${ART.ic('eye', 15)} ไม่จับเวลา</div>`}
            </div>
          </div>
          <div class="meq-stepper">${stepperHtml}</div>
        </div>

        ${noticeMsg ? `<div class="meq-notice">${ART.ic('timer', 15)} ${esc(noticeMsg)}</div>` : ''}

        <div class="meq-exam-grid">
          <section class="meq-info-col">
            <h2 class="meq-col-h">${ART.ic('book', 16)} ข้อมูลผู้ป่วยสะสม (Part 1–${part.n})</h2>
            <div class="meq-info-stack">${infoCardsHtml}</div>
          </section>

          <section class="meq-q-col">
            <h2 class="meq-col-h">${ART.ic('quest', 16)} คำถาม Part ${part.n} / ${parts.length}</h2>
            <div class="meq-q-stack">${questionsHtml}</div>

            <div class="meq-submit-bar">
              ${state.confirmEmpty ? `<div class="meq-confirm-row">
                <span>ยังมีช่องที่ไม่ได้พิมพ์คำตอบ ต้องการส่งและล็อก Part ${part.n} เลยไหม?</span>
                <button type="button" class="meq-btn meq-btn-danger" id="meqConfirmLock">ยืนยันส่งตอนนี้</button>
                <button type="button" class="meq-btn meq-btn-ghost" id="meqCancelLock">พิมพ์ต่อ</button>
              </div>` : `<button type="button" class="meq-btn meq-btn-primary meq-btn-lg" id="meqSubmitPart">
                ${ART.ic('send', 16)} ${isLast ? 'ส่ง Part สุดท้าย & ตรวจคะแนน' : `ส่ง Part ${part.n} ตอนนี้ (ล็อกคำตอบ & ไป Part ${part.n + 1})`}
              </button>`}
            </div>
          </section>
        </div>
      </div>`;

      // Auto-save textarea typing & auto-grow height for iPad comfort
      container.querySelectorAll('textarea[data-qkey]').forEach(ta => {
        const autoGrow = () => {
          ta.style.height = 'auto';
          ta.style.height = Math.max(128, ta.scrollHeight + 4) + 'px';
        };
        autoGrow();
        ta.addEventListener('input', () => {
          state.answers[ta.dataset.qkey] = ta.value;
          autoGrow();
        });
      });

      const exitBtn = container.querySelector('#meqExitExam');
      if (exitBtn) exitBtn.onclick = () => { stopTimer(); renderLobby(); };

      const swBtn = container.querySelector('#meqSwitchMode');
      if (swBtn) swBtn.onclick = () => {
        state.mode = state.mode === 'exam' ? 'practice' : 'exam';
        if (state.mode === 'exam') startPartTimer();
        else stopTimer();
        renderExam();
      };

      container.querySelectorAll('[data-jump-part]').forEach(b => {
        b.onclick = () => {
          state.partIdx = +b.dataset.jumpPart;
          renderExam();
        };
      });

      container.querySelectorAll('[data-peek]').forEach(b => {
        b.onclick = () => {
          state.peeks[b.dataset.peek] = !state.peeks[b.dataset.peek];
          renderExam();
        };
      });

      const subBtn = container.querySelector('#meqSubmitPart');
      if (subBtn) subBtn.onclick = () => {
        const hasEmpty = (part.questions || []).some((_, qi) => !(state.answers[`p${state.partIdx}q${qi}`] || '').trim());
        if (hasEmpty && isExam && !state.confirmEmpty) {
          state.confirmEmpty = true;
          renderExam();
          return;
        }
        lockAndAdvance(false);
      };
      const confBtn = container.querySelector('#meqConfirmLock');
      if (confBtn) confBtn.onclick = () => lockAndAdvance(false);
      const cancBtn = container.querySelector('#meqCancelLock');
      if (cancBtn) cancBtn.onclick = () => { state.confirmEmpty = false; renderExam(); };
    }

    /* ---------- REVIEW & SELF-GRADING CHECKLIST SCREEN ---------- */
    function renderReview() {
      stopTimer();
      const c = state.activeCase;
      if (!c) return renderLobby();
      const totalPts = calcCaseTotalPoints(c);

      function computeTotals() {
        let earned = 0;
        (c.parts || []).forEach((p, pi) => {
          (p.questions || []).forEach((q, qi) => {
            earned += calcQuestionScore(q, state.ticks[`p${pi}q${qi}`]);
          });
        });
        const pct = totalPts ? Math.round((earned / totalPts) * 100) : 0;
        return { earned, pct };
      }

      const { earned, pct } = computeTotals();

      const partsReviewHtml = (c.parts || []).map((p, pi) => `
        <section class="meq-rev-part">
          <div class="meq-rev-phd">
            <span class="meq-pill-tag">Part ${p.n}</span>
            <p class="meq-rev-pinfo">${esc(p.info || '').replace(/\n/g, '<br>')}</p>
          </div>
          ${(p.questions || []).map((q, qi) => {
            const qkey = `p${pi}q${qi}`;
            const userAns = (state.answers[qkey] || '').trim();
            const set = state.ticks[qkey] || (state.ticks[qkey] = new Set());
            const qScore = calcQuestionScore(q, set);
            return `<div class="meq-rev-q">
              <div class="meq-rev-qhead">
                <h4>ข้อ ${qi + 1}. ${esc(q.q)}</h4>
                <span class="meq-qscore-pill" data-qscore="${esc(qkey)}">${qScore} / ${q.points} คะแนน</span>
              </div>
              <div class="meq-rev-split">
                <div class="meq-rev-ans">
                  <div class="meq-rev-lbl">คำตอบที่เขียนไว้</div>
                  <div class="meq-rev-txt">${userAns ? esc(userAns).replace(/\n/g, '<br>') : '<span class="meq-muted">(ไม่ได้เขียนคำตอบ)</span>'}</div>
                </div>
                <div class="meq-rev-key">
                  <div class="meq-rev-lbl">เกณฑ์ให้คะแนน — ติ๊กข้อที่ตอบตรง (${q.points} คะแนนเต็ม)</div>
                  <div class="meq-checklist">
                    ${(q.answerKey || []).map((k, ki) => {
                      const chk = set.has(ki);
                      return `<label class="meq-chk-item${chk ? ' is-checked' : ''}">
                        <input type="checkbox" data-tick-q="${esc(qkey)}" data-tick-i="${ki}" ${chk ? 'checked' : ''}>
                        <span>${esc(k)}</span>
                      </label>`;
                    }).join('')}
                  </div>
                </div>
              </div>
            </div>`;
          }).join('')}
        </section>
      `).join('');

      container.innerHTML = `<div class="${embedded ? 'meq-inner' : 'meq-wrap'}${isPanel ? ' is-panel' : ''}">
        <div class="meq-rev-banner">
          <div class="meq-rev-bleft">
            <span class="meq-pill-tag">${esc(c.system.toUpperCase())} · ตรวจคำตอบด้วยตนเอง</span>
            <h1 class="meq-h1">${esc(c.title)}</h1>
            <p class="meq-sub">ติ๊กประเด็นในเกณฑ์เฉลยที่เขียนครอบคลุม ระบบจะคำนวณ % และบันทึกคะแนนลงประวัติให้อัตโนมัติ</p>
          </div>
          <div class="meq-rev-scorebox">
            <div class="meq-rev-pct" id="meqTotalPct">${pct}%</div>
            <div class="meq-rev-pts" id="meqTotalPts">${earned} / ${totalPts} คะแนน</div>
          </div>
        </div>

        <div class="meq-rev-acts">
          ${c.trailId ? `<button type="button" class="meq-btn meq-btn-accent" data-go-trail="${esc(c.trailId)}">${ART.ic('trail', 16)} อ่านเนื้อหาอาการนี้</button>` : ''}
          <button type="button" class="meq-btn meq-btn-primary" id="meqRedoCase">${ART.ic('redo', 15)} ทำเคสนี้อีกครั้ง</button>
          <button type="button" class="meq-btn meq-btn-ghost" id="meqBackLobby">${ART.ic('back', 15)} กลับหน้ารวมเคส</button>
        </div>

        <div class="meq-rev-stack">${partsReviewHtml}</div>
      </div>`;

      // Bind live self-check ticks + auto-save
      container.querySelectorAll('input[data-tick-q]').forEach(inp => {
        inp.addEventListener('change', () => {
          const qkey = inp.dataset.tickQ;
          const ki = +inp.dataset.tickI;
          const set = state.ticks[qkey] || (state.ticks[qkey] = new Set());
          if (inp.checked) set.add(ki);
          else set.delete(ki);
          inp.closest('.meq-chk-item').classList.toggle('is-checked', inp.checked);

          // Update individual question pill + total score live
          const m = qkey.match(/^p(\d+)q(\d+)$/);
          if (m) {
            const q = c.parts[+m[1]].questions[+m[2]];
            const pill = container.querySelector(`[data-qscore="${qkey}"]`);
            if (pill) pill.textContent = `${calcQuestionScore(q, set)} / ${q.points} คะแนน`;
          }
          const t = computeTotals();
          const pctEl = container.querySelector('#meqTotalPct');
          const ptsEl = container.querySelector('#meqTotalPts');
          if (pctEl) pctEl.textContent = t.pct + '%';
          if (ptsEl) ptsEl.textContent = `${t.earned} / ${totalPts} คะแนน`;
          persistCurrentAttempt();
        });
      });

      container.querySelectorAll('[data-go-trail]').forEach(b => {
        b.onclick = () => {
          const tid = b.dataset.goTrail;
          if (onOpenTrail) onOpenTrail(tid);
          else location.hash = '#/trail?id=' + encodeURIComponent(tid);
        };
      });
      const redoBtn = container.querySelector('#meqRedoCase');
      if (redoBtn) redoBtn.onclick = () => beginCase(c, state.mode);
      const backBtn = container.querySelector('#meqBackLobby');
      if (backBtn) backBtn.onclick = () => renderLobby();
    }

    init();
  }

  window.MEQ_QUEST_VIEW = {
    renderMeqQuestPage
  };
})();
