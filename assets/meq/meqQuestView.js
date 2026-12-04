/* MEQ Case Quest (#/meq) — 3-Station "Search x Approach" (3/3/9 min) + 4-Part Approach Practice + Gemini Grader */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  const CACHE = window.__MEQ_DATA_CACHE || (window.__MEQ_DATA_CACHE = {
    index: null, trails: {}, cases: {}, guide: null, drills: null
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
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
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

  function hasSearch3(c) {
    return !!(c && Array.isArray(c.stations) && c.stations.length);
  }

  function getStages(c, format) {
    if (format === 'search3' && hasSearch3(c)) return c.stations;
    return (c && c.parts) || [];
  }

  function calcQuestionScore(q, tickedSet) {
    const pts = Number(q.points || 0);
    const keys = q.answerKey || [];
    if (!pts || !keys.length) return 0;
    const n = tickedSet ? tickedSet.size : 0;
    if (keys.length >= pts) return Math.min(pts, n);
    return Math.min(pts, Math.round((n / keys.length) * pts * 2) / 2);
  }

  function calcTotalPoints(stages) {
    return (stages || []).reduce((sum, p) => sum + (p.questions || []).reduce((qs, q) => qs + Number(q.points || 0), 0), 0);
  }

  function calcTotalMinutes(stages) {
    return (stages || []).reduce((sum, p) => sum + Number(p.minutes || 0), 0);
  }

  function renderLabTable(labs) {
    if (!Array.isArray(labs) || !labs.length) return '';
    return `<div class="meq-lab-wrap">
      <div class="meq-lab-title">ผลตรวจทางห้องปฏิบัติการ (Lab Results)</div>
      <div class="meq-table-scroll">
        <table class="meq-lab-table">
          <thead><tr><th>รายการตรวจ</th><th>ค่าที่ได้</th><th>ค่าปกติ (Ref)</th><th>Flag</th></tr></thead>
          <tbody>
            ${labs.map(l => {
              const fl = String(l.flag || '').toUpperCase();
              const cls = fl === 'H' ? ' is-high' : fl === 'L' ? ' is-low' : '';
              return `<tr class="meq-lab-row${cls}">
                <td><strong>${esc(l.test)}</strong></td>
                <td class="meq-lab-val">${esc(l.value)}</td>
                <td class="meq-muted">${esc(l.ref || '—')}</td>
                <td>${fl ? `<span class="meq-flag-pill ${fl === 'H' ? 'is-h' : 'is-l'}">${esc(fl)}</span>` : '<span class="meq-muted">—</span>'}</td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>`;
  }

  function renderPaperCard(paper, ART, isEn) {
    if (!paper) return '';
    const abs = paper.abstract || {};
    const doiUrl = paper.doi ? 'https://doi.org/' + encodeURIComponent(paper.doi).replace(/%2F/gi, '/') : '';
    const secs = [
      ['Background', abs.background],
      ['Methods', abs.methods],
      ['Results', abs.results],
      ['Conclusions', abs.conclusions]
    ].filter(([, v]) => v);
    const checkedLbl = isEn ? ' · Checked from: ' : ' · แหล่งตรวจ: ';

    return `<article class="meq-paper-card">
      <div class="meq-paper-top">
        ${paper.trial ? `<span class="meq-paper-trial">${esc(paper.trial)}</span>` : ''}
        ${doiUrl ? `<a class="meq-doi-link" href="${doiUrl}" target="_blank" rel="noopener">${ART.ic('link', 13)} DOI: ${esc(paper.doi)}</a>` : ''}
      </div>
      ${paper.citation ? `<div class="meq-paper-cite">${esc(paper.citation)}</div>` : ''}
      <div class="meq-paper-body">
        ${secs.map(([h, txt]) => `<div class="meq-paper-sec">
          <div class="meq-paper-sh">${esc(h)}</div>
          <p>${esc(txt)}</p>
        </div>`).join('')}
      </div>
      ${paper.note ? `<div class="meq-paper-note">${esc(paper.note)}${(paper.checkedFrom && paper.checkedFrom.length) ? checkedLbl + esc(paper.checkedFrom.join(', ')) : ''}</div>` : ''}
    </article>`;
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

    if (!S.meq || typeof S.meq !== 'object') S.meq = { attempts: [], drills: {} };
    if (!Array.isArray(S.meq.attempts)) S.meq.attempts = [];

    let indexData = null;
    const allCases = [];
    let timerId = null;

    const state = {
      screen: 'lobby',      // lobby | exam | review
      lobbyTab: 'search3',  // search3 (8 exam cases) | parts4 (approach practice)
      sysFilter: 'all',
      mode: 'exam',         // exam | practice
      activeFormat: 'search3',
      activeCase: null,
      partIdx: 0,
      lockedParts: {},
      answers: {},
      peeks: {},
      ticks: {},
      aiResults: {},        // { qkey: { score, max, hits, missing, feedback, model } }
      aiBusy: {},           // { qkey: true }
      aiErrors: {},         // { qkey: 'msg' }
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
      const stages = getStages(state.activeCase, state.activeFormat);
      const part = stages[state.partIdx];
      if (!part) return;
      state.remainingSec = Math.max(1, Number(part.minutes || 3)) * 60;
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
        wrap.classList.toggle('is-warn', state.remainingSec <= 60 && state.remainingSec > 20);
        wrap.classList.toggle('is-crit', state.remainingSec <= 20);
      }
    }

    function beginCase(c, mode, format) {
      stopTimer();
      state.activeCase = c;
      state.activeFormat = (format === 'parts4' || !hasSearch3(c)) ? 'parts4' : 'search3';
      state.mode = mode || 'exam';
      state.screen = 'exam';
      state.partIdx = 0;
      state.lockedParts = {};
      state.answers = {};
      state.peeks = {};
      state.ticks = {};
      state.aiResults = {};
      state.aiBusy = {};
      state.aiErrors = {};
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
      state.activeFormat = (att.format === 'search3' && hasSearch3(c)) ? 'search3' : 'parts4';
      state.mode = att.mode || 'exam';
      state.screen = 'review';
      state.answers = Object.assign({}, att.answers || {});
      state.ticks = {};
      Object.entries(att.ticks || {}).forEach(([k, arr]) => {
        state.ticks[k] = new Set(Array.isArray(arr) ? arr : []);
      });
      state.aiResults = Object.assign({}, att.aiResults || {});
      state.aiBusy = {};
      state.aiErrors = {};
      state.curAttemptId = att.id;
      renderReview();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function persistCurrentAttempt() {
      if (!state.activeCase || !state.curAttemptId) return;
      const c = state.activeCase;
      const stages = getStages(c, state.activeFormat);
      const total = calcTotalPoints(stages);
      let earned = 0;
      stages.forEach((p, pi) => {
        (p.questions || []).forEach((q, qi) => {
          earned += calcQuestionScore(q, state.ticks[`p${pi}q${qi}`]);
        });
      });
      const pct = total ? Math.round((earned / total) * 100) : 0;
      const ticksPlain = {};
      Object.entries(state.ticks).forEach(([k, set]) => { ticksPlain[k] = [...set]; });
      const rec = {
        id: state.curAttemptId,
        ts: Date.now(),
        system: c.system,
        caseId: c.id,
        caseTitle: c.title,
        trailId: c.trailId || '',
        format: state.activeFormat,
        mode: state.mode,
        earned,
        total,
        pct,
        answers: Object.assign({}, state.answers),
        ticks: ticksPlain,
        aiResults: Object.assign({}, state.aiResults)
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
      container.querySelectorAll('textarea[data-qkey]').forEach(ta => {
        state.answers[ta.dataset.qkey] = ta.value;
      });
      state.lockedParts[state.partIdx] = true;
      state.confirmEmpty = false;
      stopTimer();

      const stages = getStages(state.activeCase, state.activeFormat);
      if (state.partIdx + 1 < stages.length) {
        state.partIdx += 1;
        renderExam(isTimeout ? 'หมดเวลาด่านก่อนหน้าแล้ว — ระบบล็อกคำตอบและเลื่อนมาด่านถัดไปอัตโนมัติ' : '');
        if (state.mode === 'exam') startPartTimer();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        state.screen = 'review';
        persistCurrentAttempt();
        renderReview();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }

    container.innerHTML = `<div class="${embedded ? 'meq-inner' : 'meq-wrap'}"><div class="meq-loading">${ART.ic('quest', 20)} กำลังโหลดเคส MEQ…</div></div>`;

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
            beginCase(hit, opts.mode === 'practice' ? 'practice' : 'exam', hasSearch3(hit) ? 'search3' : 'parts4');
            return;
          }
        }
        renderLobby();
      } catch (err) {
        container.innerHTML = `<div class="${embedded ? 'meq-inner' : 'meq-wrap'}"><p class="empty">โหลดข้อมูลเคส MEQ ไม่สำเร็จ: ${esc(err.message)}</p></div>`;
      }
    }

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
      const search3Cases = allCases.filter(hasSearch3);
      const pool = state.lobbyTab === 'search3' ? search3Cases : allCases;

      const bestByKey = {};
      attempts.forEach(a => {
        const k = a.caseId + '|' + (a.format || 'parts4');
        if (!bestByKey[k] || a.pct > bestByKey[k]) bestByKey[k] = a.pct;
      });

      const filteredCases = state.sysFilter === 'all'
        ? pool
        : pool.filter(c => c.system === state.sysFilter);

      const sysFiltersHtml = `<button type="button" class="meq-sys-pill${state.sysFilter === 'all' ? ' is-active' : ''} is-done" data-qsys="all">
        <span class="meq-sys-code">ทั้งหมด</span>
        <span class="meq-sys-st">${pool.length} เคส</span>
      </button>` + systems.map(s => {
        const cnt = pool.filter(c => c.system === s.system).length;
        return `<button type="button" class="meq-sys-pill${state.sysFilter === s.system ? ' is-active' : ''}${cnt ? ' is-done' : ' is-planned'}" data-qsys="${esc(s.system)}">
          <span class="meq-sys-code">${esc(s.system.toUpperCase())}</span>
          <span class="meq-sys-short">${esc(ART.SYS_SHORT[s.system] || s.systemName)}</span>
          <span class="meq-sys-st">${cnt ? cnt + ' เคส' : '—'}</span>
        </button>`;
      }).join('');

      const fmt = state.lobbyTab;
      const casesHtml = filteredCases.length ? `<div class="meq-case-grid">
        ${filteredCases.map(c => {
          const stages = getStages(c, fmt);
          const totalMin = calcTotalMinutes(stages);
          const totalPts = calcTotalPoints(stages);
          const best = bestByKey[c.id + '|' + fmt];
          const paperTrial = fmt === 'search3' && stages[2] && stages[2].paper && stages[2].paper.trial;
          return `<article class="meq-case-card">
            <div class="meq-cc-top">
              <div class="meq-cc-char">${ART.renderCharacterSVG(c.trailObj || { id: c.trailId, title: c.title }, 68, c.system)}</div>
              <div class="meq-cc-head">
                <div class="meq-cc-tags">
                  <span class="meq-pill-tag">${esc(c.system.toUpperCase())}</span>
                  ${paperTrial ? `<span class="meq-pill-tag is-amber">${esc(paperTrial)}</span>` : ''}
                  ${best != null ? `<span class="meq-score-pill ${best >= 80 ? 'ok' : best >= 60 ? 'mid' : 'low'}">สูงสุด ${best}%</span>` : ''}
                </div>
                <h3>${esc(c.title)}</h3>
                <div class="meq-cc-meta">
                  <span>${ART.ic('layers', 13)} ${fmt === 'search3' ? '3 ด่าน (3/3/9m)' : stages.length + ' Parts'}</span>
                  <span>${ART.ic('timer', 13)} ${totalMin} นาที</span>
                  <span>${ART.ic('checkBox', 13)} ${totalPts} คะแนน</span>
                </div>
              </div>
            </div>
            <div class="meq-cc-acts">
              <button type="button" class="meq-btn meq-btn-primary" data-start-case="${esc(c.id)}" data-start-mode="exam" data-start-fmt="${fmt}">
                ${ART.ic('timer', 15)} สอบจับเวลา
              </button>
              <button type="button" class="meq-btn meq-btn-ghost" data-start-case="${esc(c.id)}" data-start-mode="practice" data-start-fmt="${fmt}">
                ${ART.ic('play', 15)} ฝึกซ้อม
              </button>
              ${c.trailId ? `<button type="button" class="meq-btn meq-btn-subtle" data-go-trail="${esc(c.trailId)}">${ART.ic('trail', 14)} อ่านอาการ</button>` : ''}
            </div>
          </article>`;
        }).join('')}
      </div>` : `<div class="meq-coming-card">
        <div class="meq-coming-ic">${ART.ic('quest', 28)}</div>
        <h3>ยังไม่มีเคสในระบบนี้</h3>
      </div>`;

      const histHtml = attempts.length ? `<div class="meq-hist-list">
        ${attempts.slice(0, 12).map(a => `
          <div class="meq-hist-item">
            <button type="button" class="meq-hist-main" data-open-att="${esc(a.id)}">
              <span class="meq-pill-tag">${esc((a.system || '').toUpperCase())}</span>
              <span class="meq-hist-title">${esc(a.caseTitle || a.caseId)}</span>
              <span class="meq-hist-mode">${a.format === 'search3' ? '3 ด่าน' : '4 Parts'} · ${a.mode === 'practice' ? 'ฝึกซ้อม' : 'สอบจริง'}</span>
              <span class="meq-hist-date">${esc(fmtDate(a.ts))}</span>
              <strong class="meq-score-pill ${a.pct >= 80 ? 'ok' : a.pct >= 60 ? 'mid' : 'low'}">${a.earned}/${a.total} (${a.pct}%)</strong>
            </button>
            <button type="button" class="meq-icon-del" data-del-att="${esc(a.id)}" title="ลบประวัตินี้">${ART.ic('trash', 14)}</button>
          </div>
        `).join('')}
      </div>` : `<p class="meq-muted" style="margin:8px 0 0">ยังไม่มีประวัติการทำเคส — ลองเริ่มเคสแรกได้เลย!</p>`;

      container.innerHTML = `<div class="${embedded ? 'meq-inner' : 'meq-wrap'}${isPanel ? ' is-panel' : ''}">
        <div class="meq-subtab-bar">
          <button type="button" class="meq-subtab${state.lobbyTab === 'search3' ? ' is-active' : ''}" data-ltab="search3">
            ${ART.ic('timer', 15)} <span>แนวสอบใหม่ 3 ด่าน (Search × Approach · ${search3Cases.length} เคส)</span>
          </button>
          <button type="button" class="meq-subtab${state.lobbyTab === 'parts4' ? ' is-active' : ''}" data-ltab="parts4">
            ${ART.ic('steth', 15)} <span>Approach Practice 4 Parts (${allCases.length} เคส)</span>
          </button>
        </div>

        <div class="meq-sys-bar">${sysFiltersHtml}</div>

        <section class="meq-section-card">
          <div class="meq-sec-head">
            <div>
              <span class="meq-sec-kicker">${state.lobbyTab === 'search3' ? 'SEARCH × APPROACH · 3 STATIONS (3 / 3 / 9 MIN)' : 'APPROACH PRACTICE · 4 PARTS'}</span>
              <h2 class="meq-h2">${state.lobbyTab === 'search3' ? 'เลือกเคสจำลองสอบ 3 ด่าน' : 'เลือกเคสฝึก Approach 4 ตอน'}</h2>
            </div>
            <div class="meq-mode-hint">
              <span>${ART.ic('lock', 13)} สอบจับเวลา: ล็อกด่านห้ามย้อน</span>
              <span>${ART.ic('eye', 13)} ฝึกซ้อม: ไม่จับเวลา + แอบดูเฉลยได้</span>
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

      container.querySelectorAll('[data-ltab]').forEach(b => {
        b.onclick = () => { state.lobbyTab = b.dataset.ltab; state.sysFilter = 'all'; renderLobby(); };
      });
      container.querySelectorAll('[data-qsys]').forEach(b => {
        b.onclick = () => { state.sysFilter = b.dataset.qsys; renderLobby(); };
      });
      container.querySelectorAll('[data-start-case]').forEach(b => {
        b.onclick = () => {
          const c = allCases.find(x => x.id === b.dataset.startCase);
          if (c) beginCase(c, b.dataset.startMode, b.dataset.startFmt);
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
      const isSearch3 = state.activeFormat === 'search3';
      const stages = getStages(c, state.activeFormat);
      const stage = stages[state.partIdx];
      const isExam = state.mode === 'exam';
      const isLast = state.partIdx === stages.length - 1;
      const isEn = !!(stage && (stage.lang === 'en' || stage.key === 'paper'));

      const stepperHtml = stages.map((p, i) => {
        const locked = !!state.lockedParts[i];
        const cur = i === state.partIdx;
        const canJump = !isExam;
        const pEn = p.lang === 'en' || p.key === 'paper';
        const label = isSearch3 ? (pEn ? `Station ${p.n}: ${p.title || p.key}` : `ด่าน ${p.n}: ${p.title || p.key}`) : `Part ${p.n}`;
        return `<button type="button" class="meq-step-pill${cur ? ' is-cur' : ''}${locked ? ' is-locked' : ''}" ${canJump ? `data-jump-part="${i}"` : 'disabled'}>
          ${locked ? ART.ic('lock', 12) : cur ? ART.ic('play', 12) : ''}
          <span>${esc(label)}</span>
          <small>${p.minutes}m</small>
        </button>`;
      }).join('');

      // Left column: cumulative info (+ Lab table on Station 2, + Paper card on Station 3!)
      let infoColHtml = '';
      if (isSearch3) {
        const s1 = stages[0];
        if (state.partIdx > 0 && s1) {
          infoColHtml += `<div class="meq-info-block is-prev">
            <div class="meq-info-hd">${ART.ic('info', 14)} ${isEn ? 'Patient Vignette (Station 1)' : 'โจทย์ผู้ป่วย (ด่าน 1)'}</div>
            <div class="meq-info-body">${esc(s1.info || '').replace(/\n/g, '<br>')}</div>
          </div>`;
        }
        infoColHtml += `<div class="meq-info-block is-new">
          <div class="meq-info-hd">${ART.ic('info', 14)} ${isEn ? `Station ${stage.n}: ` : `ด่าน ${stage.n}: `}${esc(stage.title || '')}</div>
          <div class="meq-info-body">${esc(stage.info || '').replace(/\n/g, '<br>')}</div>
        </div>`;
        if (stage.labs) infoColHtml += renderLabTable(stage.labs);
        if (stage.paper) infoColHtml += renderPaperCard(stage.paper, ART, isEn);
      } else {
        infoColHtml = stages.slice(0, state.partIdx + 1).map((p, i) => {
          const isCurrent = i === state.partIdx;
          return `<div class="meq-info-block${isCurrent ? ' is-new' : ' is-prev'}">
            <div class="meq-info-hd"><span>${ART.ic('info', 14)} ข้อมูล Part ${p.n}${isCurrent ? ' (ใหม่)' : ' (ก่อนหน้า)'}</span></div>
            <div class="meq-info-body">${esc(p.info || '').replace(/\n/g, '<br>')}</div>
          </div>`;
        }).join('');
      }

      const questionsHtml = (stage.questions || []).map((q, qi) => {
        const qkey = `p${state.partIdx}q${qi}`;
        const val = state.answers[qkey] || '';
        const peeking = !isExam && !!state.peeks[qkey];
        return `<div class="meq-q-card">
          <div class="meq-q-head">
            <div class="meq-q-title"><strong>${isEn ? `Q${qi + 1}.` : `ข้อ ${qi + 1}.`}</strong> ${esc(q.q)}</div>
            <span class="meq-pts-badge">${q.points} ${isEn ? 'pts' : 'คะแนน'}</span>
          </div>
          <textarea class="meq-textarea" data-qkey="${esc(qkey)}" rows="${isSearch3 ? 4 : 5}" placeholder="${isEn ? 'Write your answer in English here…' : 'พิมพ์คำตอบที่นี่ (รองรับการพิมพ์บน iPad เหมือนห้องสอบจริง)…'}">${esc(val)}</textarea>
          ${!isExam ? `<div class="meq-peek-bar">
            <button type="button" class="meq-btn meq-btn-subtle" data-peek="${esc(qkey)}">
              ${ART.ic(peeking ? 'eyeOff' : 'eye', 14)} ${isEn ? (peeking ? 'Hide answer key' : 'Peek answer key (Practice)') : (peeking ? 'ซ่อนเฉลย' : 'แอบดูเฉลย (โหมดฝึกซ้อม)')}
            </button>
            ${peeking ? `<div class="meq-peek-box">
              <div class="meq-peek-lbl">${isEn ? `Model answer (${(q.answerKey || []).length} points):` : `แนวคำตอบ (${(q.answerKey || []).length} ประเด็น):`}</div>
              <ul class="meq-list">${(q.answerKey || []).map(k => `<li>${esc(k)}</li>`).join('')}</ul>
            </div>` : ''}
          </div>` : ''}
        </div>`;
      }).join('');

      container.innerHTML = `<div class="${embedded ? 'meq-inner' : 'meq-wrap'} meq-exam-wrap${isPanel ? ' is-panel' : ''}">
        <div class="meq-exam-sticky">
          <div class="meq-exam-top">
            <div class="meq-exam-id">
              <button type="button" class="meq-btn meq-btn-ghost meq-btn-sm" id="meqExitExam">${ART.ic('back', 14)} ${isEn ? 'Exit' : 'ออก'}</button>
              <span class="meq-pill-tag">${esc(c.system.toUpperCase())} · ${isSearch3 ? (isEn ? '3 Stations' : '3 ด่าน') : '4 Parts'}</span>
              <strong class="meq-exam-title">${esc(c.title)}</strong>
            </div>
            <div class="meq-exam-right">
              <button type="button" class="meq-btn meq-btn-sm ${isExam ? 'meq-btn-ghost' : 'meq-btn-amber'}" id="meqSwitchMode">
                ${ART.ic(isExam ? 'lock' : 'unlock', 14)} ${isEn ? (isExam ? 'Exam mode' : 'Practice mode') : (isExam ? 'โหมดสอบจริง' : 'โหมดฝึกซ้อม')}
              </button>
              ${isExam ? `<div class="meq-timer-badge" id="meqTimerBadge">
                ${ART.ic('timer', 16)} ${isEn ? '<small style="font-size:11px;opacity:.85">Time left</small> ' : ''}<span id="meqTimerVal">${fmtTime(state.remainingSec)}</span>
              </div>` : `<div class="meq-timer-badge is-practice">${ART.ic('eye', 15)} ${isEn ? 'No timer' : 'ไม่จับเวลา'}</div>`}
            </div>
          </div>
          <div class="meq-stepper">${stepperHtml}</div>
        </div>

        ${noticeMsg ? `<div class="meq-notice">${ART.ic('timer', 15)} ${esc(noticeMsg)}</div>` : ''}

        <div class="meq-exam-grid${stage.paper ? ' is-paper-layout' : ''}">
          <section class="meq-info-col">
            <h2 class="meq-col-h">${ART.ic('book', 16)} ${stage.paper ? 'Research Paper (Station 3)' : stage.labs ? 'ข้อมูลผู้ป่วย & ผลแลป (Station 2)' : 'ข้อมูลผู้ป่วย'}</h2>
            <div class="meq-info-stack">${infoColHtml}</div>
          </section>

          <section class="meq-q-col">
            <h2 class="meq-col-h">${ART.ic('quest', 16)} ${isEn ? `Questions — Station ${stage.n}: ${esc(stage.title || '')}` : `คำถาม${isSearch3 ? `ด่าน ${stage.n}: ${esc(stage.title || '')}` : ` Part ${stage.n} / ${stages.length}`}`}</h2>
            <div class="meq-q-stack">${questionsHtml}</div>

            <div class="meq-submit-bar">
              ${state.confirmEmpty ? `<div class="meq-confirm-row">
                <span>${isEn ? 'Some answers are blank. Submit and lock now?' : 'ยังมีช่องที่ไม่ได้พิมพ์คำตอบ ต้องการส่งและล็อกตอนนี้เลยไหม?'}</span>
                <button type="button" class="meq-btn meq-btn-danger" id="meqConfirmLock">${isEn ? 'Confirm Submit' : 'ยืนยันส่งตอนนี้'}</button>
                <button type="button" class="meq-btn meq-btn-ghost" id="meqCancelLock">${isEn ? 'Keep Writing' : 'พิมพ์ต่อ'}</button>
              </div>` : `<button type="button" class="meq-btn meq-btn-primary meq-btn-lg" id="meqSubmitPart">
                ${ART.ic('send', 16)} ${isEn ? (isLast ? 'Submit & Review' : `Submit Station ${stage.n}`) : (isLast ? 'ส่งด่านสุดท้าย & ตรวจคะแนน' : `ส่งด่าน ${stage.n} ตอนนี้ (ล็อกคำตอบ & ไปด่าน ${stage.n + 1})`)}
              </button>`}
            </div>
          </section>
        </div>
      </div>`;

      container.querySelectorAll('textarea[data-qkey]').forEach(ta => {
        const autoGrow = () => {
          ta.style.height = 'auto';
          ta.style.height = Math.max(112, ta.scrollHeight + 4) + 'px';
        };
        autoGrow();
        ta.addEventListener('input', () => { state.answers[ta.dataset.qkey] = ta.value; autoGrow(); });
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
        b.onclick = () => { state.partIdx = +b.dataset.jumpPart; renderExam(); };
      });
      container.querySelectorAll('[data-peek]').forEach(b => {
        b.onclick = () => { state.peeks[b.dataset.peek] = !state.peeks[b.dataset.peek]; renderExam(); };
      });

      const subBtn = container.querySelector('#meqSubmitPart');
      if (subBtn) subBtn.onclick = () => {
        const hasEmpty = (stage.questions || []).some((_, qi) => !(state.answers[`p${state.partIdx}q${qi}`] || '').trim());
        if (hasEmpty && isExam && !state.confirmEmpty) { state.confirmEmpty = true; renderExam(); return; }
        lockAndAdvance(false);
      };
      const confBtn = container.querySelector('#meqConfirmLock');
      if (confBtn) confBtn.onclick = () => lockAndAdvance(false);
      const cancBtn = container.querySelector('#meqCancelLock');
      if (cancBtn) cancBtn.onclick = () => { state.confirmEmpty = false; renderExam(); };
    }

    /* ---------- REVIEW & SELF-GRADING + GEMINI GRADER SCREEN ---------- */
    function renderReview() {
      stopTimer();
      const c = state.activeCase;
      if (!c) return renderLobby();
      const isSearch3 = state.activeFormat === 'search3';
      const stages = getStages(c, state.activeFormat);
      const totalPts = calcTotalPoints(stages);
      const hasGem = window.MEQ_GEMINI && window.MEQ_GEMINI.hasKey();

      function computeTotals() {
        let earned = 0;
        stages.forEach((p, pi) => {
          (p.questions || []).forEach((q, qi) => {
            earned += calcQuestionScore(q, state.ticks[`p${pi}q${qi}`]);
          });
        });
        const pct = totalPts ? Math.round((earned / totalPts) * 100) : 0;
        return { earned, pct };
      }

      const { earned, pct } = computeTotals();

      const partsReviewHtml = stages.map((p, pi) => {
        const pEn = p.lang === 'en' || p.key === 'paper';
        return `
        <section class="meq-rev-part">
          <div class="meq-rev-phd">
            <span class="meq-pill-tag">${isSearch3 ? (pEn ? `Station ${p.n}: ${esc(p.title || p.key)}` : `ด่าน ${p.n}: ${esc(p.title || p.key)}`) : `Part ${p.n}`}</span>
            <p class="meq-rev-pinfo">${esc(p.info || '').replace(/\n/g, '<br>')}</p>
            ${p.labs ? renderLabTable(p.labs) : ''}
            ${p.paper ? renderPaperCard(p.paper, ART, pEn) : ''}
          </div>
          ${(p.questions || []).map((q, qi) => {
            const qkey = `p${pi}q${qi}`;
            const userAns = (state.answers[qkey] || '').trim();
            const set = state.ticks[qkey] || (state.ticks[qkey] = new Set());
            const qScore = calcQuestionScore(q, set);
            const ai = state.aiResults[qkey];
            const busy = !!state.aiBusy[qkey];
            const aiErr = state.aiErrors[qkey];
            return `<div class="meq-rev-q">
              <div class="meq-rev-qhead">
                <h4>${pEn ? `Q${qi + 1}.` : `ข้อ ${qi + 1}.`} ${esc(q.q)}</h4>
                <div class="meq-detail-acts">
                  ${hasGem ? `<button type="button" class="meq-btn meq-btn-sm meq-btn-accent" data-gem-q="${esc(qkey)}" ${busy ? 'disabled' : ''}>
                    ${ART.ic('spark', 13)} ${pEn ? (busy ? 'Grading…' : 'Grade with Gemini') : (busy ? 'กำลังตรวจ…' : 'ให้ Gemini ตรวจ')}
                  </button>` : ''}
                  <span class="meq-qscore-pill" data-qscore="${esc(qkey)}">${qScore} / ${q.points} ${pEn ? 'pts' : 'คะแนน'}</span>
                </div>
              </div>
              ${aiErr ? `<div class="meq-notice">${esc(aiErr)}</div>` : ''}
              ${ai ? `<div class="meq-ai-card">
                <div class="meq-ai-hd">${ART.ic('spark', 14)} <strong>${pEn ? `Gemini suggestion: ${ai.score} / ${ai.max}` : `Gemini แนะนำ: ${ai.score} / ${ai.max}`}</strong> <span class="meq-muted">${pEn ? '(matched points pre-ticked, you can override)' : '(ติ๊กข้อที่ตรงให้แล้ว แก้เองได้)'}</span></div>
                ${ai.feedback ? `<p class="meq-ai-fb">${esc(ai.feedback)}</p>` : ''}
                ${(ai.missing && ai.missing.length) ? `<div class="meq-ai-miss"><b>${pEn ? 'Missing points:' : 'ประเด็นที่ยังขาด:'}</b><ul>${ai.missing.map(m => `<li>${esc(m)}</li>`).join('')}</ul></div>` : ''}
              </div>` : ''}
              <div class="meq-rev-split">
                <div class="meq-rev-ans">
                  <div class="meq-rev-lbl">${pEn ? 'Your answer' : 'คำตอบที่เขียนไว้'}</div>
                  <div class="meq-rev-txt">${userAns ? esc(userAns).replace(/\n/g, '<br>') : `<span class="meq-muted">${pEn ? '(No answer written)' : '(ไม่ได้เขียนคำตอบ)'}</span>`}</div>
                </div>
                <div class="meq-rev-key">
                  <div class="meq-rev-lbl">${pEn ? `Scoring Rubric — tick matched points (${q.points} pts max)` : `เกณฑ์ให้คะแนน — ติ๊กข้อที่ตอบตรง (${q.points} คะแนนเต็ม)`}</div>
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
        </section>`;
      }).join('');

      container.innerHTML = `<div class="${embedded ? 'meq-inner' : 'meq-wrap'}${isPanel ? ' is-panel' : ''}">
        <div class="meq-rev-banner">
          <div class="meq-rev-bleft">
            <span class="meq-pill-tag">${esc(c.system.toUpperCase())} · ${isSearch3 ? 'Search × Approach 3 ด่าน' : 'Approach 4 Parts'} · ตรวจคำตอบ</span>
            <h1 class="meq-h1">${esc(c.title)}</h1>
            <p class="meq-sub">ติ๊กประเด็นในเกณฑ์เฉลยที่เขียนครอบคลุม${hasGem ? ' หรือกด "ให้ Gemini ตรวจ" ในแต่ละข้อแล้วปรับติ๊กเองได้' : ''} ระบบจะคำนวณ % และบันทึกคะแนนให้อัตโนมัติ</p>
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

      container.querySelectorAll('input[data-tick-q]').forEach(inp => {
        inp.addEventListener('change', () => {
          const qkey = inp.dataset.tickQ;
          const ki = +inp.dataset.tickI;
          const set = state.ticks[qkey] || (state.ticks[qkey] = new Set());
          if (inp.checked) set.add(ki);
          else set.delete(ki);
          inp.closest('.meq-chk-item').classList.toggle('is-checked', inp.checked);

          const m = qkey.match(/^p(\d+)q(\d+)$/);
          if (m) {
            const stg = stages[+m[1]];
            const q = stg.questions[+m[2]];
            const pEn = stg.lang === 'en' || stg.key === 'paper';
            const pill = container.querySelector(`[data-qscore="${qkey}"]`);
            if (pill) pill.textContent = `${calcQuestionScore(q, set)} / ${q.points} ${pEn ? 'pts' : 'คะแนน'}`;
          }
          const t = computeTotals();
          const pctEl = container.querySelector('#meqTotalPct');
          const ptsEl = container.querySelector('#meqTotalPts');
          if (pctEl) pctEl.textContent = t.pct + '%';
          if (ptsEl) ptsEl.textContent = `${t.earned} / ${totalPts} คะแนน`;
          persistCurrentAttempt();
        });
      });

      container.querySelectorAll('[data-gem-q]').forEach(b => {
        b.onclick = async () => {
          const qkey = b.dataset.gemQ;
          const m = qkey.match(/^p(\d+)q(\d+)$/);
          if (!m || !window.MEQ_GEMINI) return;
          const stg = stages[+m[1]];
          const q = stg.questions[+m[2]];
          const pEn = stg.lang === 'en' || stg.key === 'paper';
          state.aiBusy[qkey] = true;
          delete state.aiErrors[qkey];
          renderReview();
          try {
            const res = await window.MEQ_GEMINI.grade({
              question: q.q,
              answerKey: q.answerKey || [],
              points: q.points || 0,
              userAnswer: (state.answers[qkey] || '').trim(),
              lang: pEn ? 'en' : 'th'
            });
            state.aiResults[qkey] = res;
            state.ticks[qkey] = new Set(res.hits || []);
            persistCurrentAttempt();
          } catch (e) {
            state.aiErrors[qkey] = 'เรียก Gemini ไม่สำเร็จ: ' + (e.message || e);
          }
          state.aiBusy[qkey] = false;
          renderReview();
        };
      });

      container.querySelectorAll('[data-go-trail]').forEach(b => {
        b.onclick = () => {
          const tid = b.dataset.goTrail;
          if (onOpenTrail) onOpenTrail(tid);
          else location.hash = '#/trail?id=' + encodeURIComponent(tid);
        };
      });
      const redoBtn = container.querySelector('#meqRedoCase');
      if (redoBtn) redoBtn.onclick = () => beginCase(c, state.mode, state.activeFormat);
      const backBtn = container.querySelector('#meqBackLobby');
      if (backBtn) backBtn.onclick = () => renderLobby();
    }

    init();
  }

  window.MEQ_QUEST_VIEW = {
    renderMeqQuestPage
  };
})();
