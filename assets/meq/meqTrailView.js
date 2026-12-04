/* Symptom Trail (#/trail) — "ตามรอยอาการ" 6-Stop MEQ Content View + Left Side Panel Support */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  // Shared in-memory cache so Trail & Quest don't re-fetch index.json / data files repeatedly
  const CACHE = window.__MEQ_DATA_CACHE || (window.__MEQ_DATA_CACHE = {
    index: null,
    trails: {},
    cases: {}
  });

  async function loadIndex() {
    if (CACHE.index) return CACHE.index;
    const r = await fetch('data/meq/index.json');
    if (!r.ok) throw new Error('โหลด data/meq/index.json ไม่สำเร็จ (' + r.status + ')');
    CACHE.index = await r.json();
    return CACHE.index;
  }

  async function loadSystemTrails(sysObj) {
    if (!sysObj || !sysObj.trails) return null;
    if (CACHE.trails[sysObj.system]) return CACHE.trails[sysObj.system];
    const r = await fetch(sysObj.trails);
    if (!r.ok) throw new Error('โหลด ' + sysObj.trails + ' ไม่สำเร็จ');
    const data = await r.json();
    CACHE.trails[sysObj.system] = data;
    return data;
  }

  async function loadSystemCases(sysObj) {
    if (!sysObj || !sysObj.cases) return null;
    if (CACHE.cases[sysObj.system]) return CACHE.cases[sysObj.system];
    try {
      const r = await fetch(sysObj.cases);
      if (!r.ok) return null;
      const data = await r.json();
      CACHE.cases[sysObj.system] = data;
      return data;
    } catch (_) {
      return null;
    }
  }

  function renderMeqTrailPage(container, ctx) {
    const ART = window.MEQ_ART;
    if (!ART) {
      container.innerHTML = '<p class="empty">กำลังโหลดกราฟิกตามรอยอาการ…</p>';
      return;
    }
    const opts = ctx || {};
    const _pk = opts.persistKey || '';
    const isPanel = !!opts.isPanel;
    const embedded = !!opts.embedded;
    const onOpenQuest = typeof opts.onOpenQuest === 'function' ? opts.onOpenQuest : null;

    const state = {
      sys: opts.focusSys || '',
      trailId: opts.focusId || '',
      mapView: 'map',
      mapLayers: { paths: true, towers: true, stars: true, labels: true },
      heroView: 'staircase',
      heroLayers: { steps: true, glow: true, labels: true },
      activeStop: 1,
      hideAns: false,
      revealed: {} // keys unblurred individually while hideAns is true
    };

    if (_pk) {
      try {
        const sv = JSON.parse(localStorage.getItem(_pk) || 'null');
        if (sv && typeof sv === 'object') {
          if (!state.sys && typeof sv.sys === 'string') state.sys = sv.sys;
          if (!state.trailId && typeof sv.trailId === 'string') state.trailId = sv.trailId;
          if (typeof sv.hideAns === 'boolean') state.hideAns = sv.hideAns;
          if (typeof sv.mapView === 'string') state.mapView = sv.mapView;
        }
      } catch (_) {}
    }

    function savePersist() {
      if (!_pk) return;
      try {
        localStorage.setItem(_pk, JSON.stringify({
          sys: state.sys,
          trailId: state.trailId,
          hideAns: state.hideAns,
          mapView: state.mapView
        }));
      } catch (_) {}
    }

    // Floating desktop hover card for DDx rows
    let hoverCardEl = document.getElementById('meqDdxHoverCard');
    if (!hoverCardEl) {
      hoverCardEl = document.createElement('div');
      hoverCardEl.id = 'meqDdxHoverCard';
      hoverCardEl.className = 'meq-hover-card';
      hoverCardEl.hidden = true;
      document.body.appendChild(hoverCardEl);
    }
    const hideHoverCard = () => { if (hoverCardEl) hoverCardEl.hidden = true; };

    let indexData = null;
    let curSysData = null;
    let curCasesData = null;

    container.innerHTML = `<div class="meq-wrap"><div class="meq-loading">${ART.ic('trail', 20)} กำลังโหลดแผนที่ตามรอยอาการ…</div></div>`;

    async function init() {
      try {
        indexData = await loadIndex();
        const systems = indexData.systems || [];

        // If focusId was provided (e.g., #/trail?id=b7-chest-pain), infer system
        if (state.trailId && !state.sys) {
          const prefix = state.trailId.split('-')[0];
          if (systems.some(s => s.system === prefix)) state.sys = prefix;
        }
        if (!state.sys) {
          const firstReady = systems.find(s => s.status === 'done' && s.trails) || systems.find(s => s.trails) || systems[0];
          state.sys = firstReady ? firstReady.system : 'b7';
        }
        await selectSystem(state.sys, true);
      } catch (err) {
        container.innerHTML = `<div class="meq-wrap"><p class="empty">โหลดข้อมูลไม่สำเร็จ: ${esc(err.message)}</p></div>`;
      }
    }

    async function selectSystem(sysId, keepTrail) {
      state.sys = sysId;
      if (!keepTrail) state.trailId = '';
      const sysObj = (indexData.systems || []).find(s => s.system === sysId);
      curSysData = sysObj && sysObj.trails ? await loadSystemTrails(sysObj) : null;
      curCasesData = sysObj && sysObj.cases ? await loadSystemCases(sysObj) : null;
      if (state.trailId && curSysData) {
        const exists = (curSysData.trails || []).some(t => t.id === state.trailId);
        if (!exists) state.trailId = '';
      }
      savePersist();
      render();
    }

    function blurSpan(key, html, tag) {
      const t = tag || 'span';
      if (!state.hideAns || state.revealed[key]) {
        return `<${t} class="meq-ans">${html}</${t}>`;
      }
      return `<${t} class="meq-ans meq-blur" data-meq-reveal="${esc(key)}" tabindex="0" role="button" title="แตะเพื่อเปิดดูคำตอบ">${html}</${t}>`;
    }

    function render() {
      hideHoverCard();
      if (!container.isConnected) return;
      if (state.trailId && curSysData) {
        const trail = (curSysData.trails || []).find(t => t.id === state.trailId);
        if (trail) {
          renderTrailDetail(trail);
          return;
        }
      }
      renderHome();
    }

    /* ---------- HOME VIEW: Monument Valley System Map + Symptom Cards ---------- */
    function renderHome() {
      const systems = (indexData && indexData.systems) || [];
      const curSysObj = systems.find(s => s.system === state.sys) || systems[0];
      const trails = (curSysData && curSysData.trails) || [];
      const cases = (curCasesData && curCasesData.cases) || [];

      const sysPillsHtml = systems.map(s => {
        const isDone = s.status === 'done' && s.trails;
        const isProg = s.status === 'in-progress';
        const isSel = s.system === state.sys;
        const stLabel = isDone ? 'พร้อม' : isProg ? 'กำลังทำ' : 'เร็ว ๆ นี้';
        return `<button type="button" class="meq-sys-pill${isSel ? ' is-active' : ''}${isDone ? ' is-done' : ' is-planned'}" data-sys="${esc(s.system)}">
          <span class="meq-sys-code">${esc(s.system.toUpperCase())}</span>
          <span class="meq-sys-short">${esc(ART.SYS_SHORT[s.system] || s.systemName)}</span>
          <span class="meq-sys-st">${stLabel}</span>
        </button>`;
      }).join('');

      let cardsHtml = '';
      if (trails.length) {
        cardsHtml = `<div class="meq-trail-cards">
          ${trails.map(t => {
            const linkedCases = cases.filter(c => c.trailId === t.id);
            return `<article class="meq-trail-card" data-open-trail="${esc(t.id)}">
              <div class="meq-tc-top">
                <div class="meq-tc-char">${ART.renderCharacterSVG(t, 82, state.sys)}</div>
                <div class="meq-tc-head">
                  <div class="meq-tc-badge">${ART.ic('spark', 13)} ${esc((t.character && t.character.name) || 'ตัวละครอาการ')}</div>
                  <h3 class="meq-tc-title">${esc(t.title)}</h3>
                  <div class="meq-tc-en">${esc(t.titleEn || '')}</div>
                </div>
              </div>
              <p class="meq-tc-concept">${esc((t.character && t.character.concept) || '')}</p>
              <p class="meq-tc-opening">${esc(t.opening || '')}</p>
              <div class="meq-tc-meta">
                <span>${ART.ic('flag', 13)} ${(t.redFlags || []).length} Red flags</span>
                <span>${ART.ic('siren', 13)} ${(t.emergencies || []).length} ฉุกเฉิน</span>
                <span>${ART.ic('scale', 13)} ${(t.ddx || []).length} DDx</span>
              </div>
              <div class="meq-tc-acts">
                <button type="button" class="meq-btn meq-btn-primary" data-open-trail="${esc(t.id)}">
                  ${ART.ic('trail', 15)} เดินตามรอย 6 ด่าน
                </button>
                ${linkedCases.length ? `<button type="button" class="meq-btn meq-btn-ghost" data-open-quest="${esc(linkedCases[0].id)}" data-stop-prop="1">${ART.ic('quest', 15)} ทำ Mock Test</button>` : ''}
              </div>
            </article>`;
          }).join('')}
        </div>`;
      } else {
        cardsHtml = `<div class="meq-coming-card">
          <div class="meq-coming-ic">${ART.ic('trail', 28)}</div>
          <h3>${esc((curSysObj && curSysObj.system.toUpperCase()) || '')} — ${esc((curSysObj && curSysObj.systemName) || '')}</h3>
          <p>เนื้อหาตามรอยอาการของระบบนี้กำลังเตรียมอยู่ (สถานะ: <b>${esc((curSysObj && curSysObj.status) || 'planned')}</b>)<br>เมื่อเพิ่มไฟล์ใน <code>data/meq/index.json</code> ระบบจะโผล่ขึ้นมาให้อัตโนมัติทันที</p>
        </div>`;
      }

      const headerHtml = embedded ? '' : `<div class="meq-header">
          <div class="meq-header-left">
            <div class="meq-emblem-raw">${ART.renderLogoIconSVG(44)}</div>
            <div>
              <div class="meq-title-row">
                <h1 class="meq-h1">ตามรอยอาการ</h1>
                <span class="meq-pill-tag">MEQ Symptom Trail · 6 ด่าน</span>
              </div>
              <p class="meq-sub">แผนที่ระบบ B2–B10 สำหรับสอบ PLO 12.2 MEQ · แตะระบบบนแผนที่หรือด้านข้างเพื่อเปิดการ์ดอาการ</p>
            </div>
          </div>
          <div class="meq-header-acts">
            <a class="meq-btn meq-btn-accent" href="#/meq">${ART.ic('quest', 16)} Mock Test MEQ</a>
          </div>
        </div>`;

      container.innerHTML = `<div class="${embedded ? 'meq-inner' : 'meq-wrap'}${isPanel ? ' is-panel' : ''}">
        ${headerHtml}

        <div class="meq-sys-bar">${sysPillsHtml}</div>

        <div class="meq-home-grid">
          <section class="meq-mv-card">
            <div class="meq-mv-bar">
              <div class="meq-seg">
                <button type="button" class="meq-seg-btn${state.mapView === 'map' ? ' is-on' : ''}" data-mview="map">หอคอย B2–B10</button>
                <button type="button" class="meq-seg-btn${state.mapView === 'constellation' ? ' is-on' : ''}" data-mview="constellation">กลุ่มดาว</button>
              </div>
              <div class="meq-layer-pills">
                <button type="button" class="meq-lp${state.mapLayers.paths ? ' is-on' : ''}" data-mlayer="paths">เส้นทาง</button>
                <button type="button" class="meq-lp${state.mapLayers.towers ? ' is-on' : ''}" data-mlayer="towers">หอคอย</button>
                <button type="button" class="meq-lp${state.mapLayers.stars ? ' is-on' : ''}" data-mlayer="stars">ดาว</button>
                <button type="button" class="meq-lp${state.mapLayers.labels ? ' is-on' : ''}" data-mlayer="labels">ป้ายชื่อ</button>
              </div>
            </div>
            <div class="meq-mv-stage">
              ${ART.renderSystemMapSVG(systems, { view: state.mapView, layers: state.mapLayers, activeSys: state.sys })}
            </div>
          </section>

          <section class="meq-home-right">
            <div class="meq-sec-head">
              <div>
                <span class="meq-sec-kicker">${esc((curSysObj && curSysObj.system.toUpperCase()) || '')}</span>
                <h2 class="meq-h2">${esc((curSysData && curSysData.systemName) || (curSysObj && curSysObj.systemName) || '')}</h2>
              </div>
              <span class="meq-count-badge">${trails.length} อาการ</span>
            </div>
            ${cardsHtml}
          </section>
        </div>
      </div>`;

      // Bind home interactions
      container.querySelectorAll('[data-sys]').forEach(el => {
        el.addEventListener('click', () => selectSystem(el.dataset.sys, false));
        el.addEventListener('keydown', e => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectSystem(el.dataset.sys, false); }
        });
      });
      container.querySelectorAll('[data-mview]').forEach(b => {
        b.onclick = () => { state.mapView = b.dataset.mview; savePersist(); renderHome(); };
      });
      container.querySelectorAll('[data-mlayer]').forEach(b => {
        b.onclick = () => { state.mapLayers[b.dataset.mlayer] = !state.mapLayers[b.dataset.mlayer]; renderHome(); };
      });
      container.querySelectorAll('[data-open-quest]').forEach(b => {
        b.addEventListener('click', e => {
          e.stopPropagation();
          const cid = b.dataset.openQuest;
          if (onOpenQuest) onOpenQuest(cid);
          else location.hash = '#/meq?case=' + encodeURIComponent(cid);
        });
      });
      container.querySelectorAll('[data-open-trail]').forEach(el => {
        el.addEventListener('click', e => {
          if (e.target.closest('[data-stop-prop]')) return;
          e.stopPropagation();
          state.trailId = el.dataset.openTrail;
          state.activeStop = 1;
          state.revealed = {};
          savePersist();
          render();
          if (!isPanel) window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });
    }

    /* ---------- DETAIL VIEW: 6-Stop Symptom Trail ---------- */
    function renderTrailDetail(trail) {
      const cases = (curCasesData && curCasesData.cases) || [];
      const linkedCase = cases.find(c => c.trailId === trail.id);
      const ddxList = trail.ddx || [];

      const stopNavHtml = [
        [1, 'steth', '1. Presenting'],
        [2, 'flag',  '2. Red flag'],
        [3, 'siren', '3. Emergency'],
        [4, 'scale', '4. Rule in/out'],
        [5, 'flask', '5. Workup'],
        [6, 'chain', '6. Patho & Tx']
      ].map(([n, icName, lbl]) => `
        <button type="button" class="meq-jump-btn${state.activeStop === n ? ' is-active' : ''}" data-jump-stop="${n}">
          ${ART.ic(icName, 14)} <span>${lbl}</span>
        </button>
      `).join('');

      // Stop 1: Presenting with
      const stop1Html = `<section class="meq-stop-card" id="meqStop1" data-stop-sec="1">
        <div class="meq-stop-head s1">
          <span class="meq-stop-num">1</span>
          <div>
            <h3>Presenting with — ซักประวัติ &amp; ตรวจร่างกาย</h3>
            <p>เริ่มจากโจทย์เปิดเคส → ซักประวัติให้ครบกรอบและตรวจร่างกายตรงจุด</p>
          </div>
        </div>
        <div class="meq-opening-box">
          <div class="meq-opening-lbl">${ART.ic('steth', 15)} โจทย์เปิดอาการ</div>
          <p>${esc(trail.opening || '')}</p>
        </div>
        <div class="meq-two-col">
          <div class="meq-sub-box">
            <h4>${ART.ic('book', 15)} ซักประวัติที่ต้องถาม (History)</h4>
            <ul class="meq-list">${(trail.history || []).map(h => `<li>${esc(h)}</li>`).join('')}</ul>
          </div>
          <div class="meq-sub-box">
            <h4>${ART.ic('steth', 15)} ตรวจร่างกายที่ต้องทำ (PE)</h4>
            <ul class="meq-list">${(trail.pe || []).map(p => `<li>${esc(p)}</li>`).join('')}</ul>
          </div>
        </div>
      </section>`;

      // Stop 2: Red flags
      const stop2Html = `<section class="meq-stop-card" id="meqStop2" data-stop-sec="2">
        <div class="meq-stop-head s2">
          <span class="meq-stop-num">2</span>
          <div>
            <h3>Red Flag — สัญญาณอันตรายห้ามพลาด</h3>
            <p>เห็น sign เหล่านี้ต้องนึกถึงโรคอันตรายทันที${state.hideAns ? ' (แตะช่องเบลอเพื่อเปิดเฉลย)' : ''}</p>
          </div>
        </div>
        <div class="meq-rf-grid">
          ${(trail.redFlags || []).map((rf, i) => `
            <div class="meq-rf-item">
              <div class="meq-rf-sign">${ART.ic('flag', 15)} <span>${esc(rf.sign)}</span></div>
              <div class="meq-rf-arrow">${ART.ic('arrowRight', 14)}</div>
              <div class="meq-rf-think">${blurSpan('rf-' + i, esc(rf.think), 'span')}</div>
            </div>
          `).join('')}
        </div>
      </section>`;

      // Stop 3: Emergency
      const stop3Html = `<section class="meq-stop-card" id="meqStop3" data-stop-sec="3">
        <div class="meq-stop-head s3">
          <span class="meq-stop-num">3</span>
          <div>
            <h3>Emergency — ภาวะฉุกเฉินต้องจัดการทันที</h3>
            <p>จับ clue ให้ไว แล้วสั่งการรักษาเบื้องต้นให้ถูก</p>
          </div>
        </div>
        <div class="meq-em-grid">
          ${(trail.emergencies || []).map((em, i) => `
            <div class="meq-em-card">
              <div class="meq-em-top">
                ${ART.renderDdxIconSVG(em.dx, 44)}
                <div>
                  <div class="meq-em-dx">${esc(em.dx)}</div>
                  <div class="meq-em-clue"><b>Clue:</b> ${esc(em.clue)}</div>
                </div>
              </div>
              <div class="meq-em-act">
                <span class="meq-em-act-lbl">${ART.ic('siren', 13)} Action</span>
                ${blurSpan('em-' + i, esc(em.action), 'div')}
              </div>
            </div>
          `).join('')}
        </div>
      </section>`;

      // Stop 4: Rule in / Rule out landscape table
      const stop4Html = `<section class="meq-stop-card" id="meqStop4" data-stop-sec="4">
        <div class="meq-stop-head s4">
          <span class="meq-stop-num">4</span>
          <div>
            <h3>Rule in / Rule out — ตารางเทียบ DDx แนวนอน</h3>
            <p>ชี้เมาส์บนแถวโรค (คอมพิวเตอร์) เพื่อดูสรุปย่อ หรือแตะเพื่อกระโดดไปดูห่วงโซ่พยาธิ</p>
          </div>
        </div>
        <div class="meq-table-scroll">
          <table class="meq-ddx-table">
            <thead>
              <tr>
                <th class="col-dx">โรค (DDx)</th>
                <th class="col-in">Rule in (ชี้เข้า)</th>
                <th class="col-out">Rule out (ช่วยตัด)</th>
                <th class="col-kf">Key finding</th>
              </tr>
            </thead>
            <tbody>
              ${ddxList.map((d, i) => `
                <tr class="meq-ddx-row" data-ddx-idx="${i}">
                  <td class="col-dx">
                    <div class="meq-dx-cell">
                      ${ART.renderDdxIconSVG(d.dx, 46)}
                      <span class="meq-dx-name">${esc(d.dx)}</span>
                    </div>
                  </td>
                  <td class="col-in">
                    ${(d.ruleIn && d.ruleIn.length)
                      ? `<ul class="meq-mini-list in">${d.ruleIn.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`
                      : '<span class="meq-muted">—</span>'}
                  </td>
                  <td class="col-out">
                    ${(d.ruleOut && d.ruleOut.length)
                      ? `<ul class="meq-mini-list out">${d.ruleOut.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`
                      : '<span class="meq-muted">—</span>'}
                  </td>
                  <td class="col-kf">${blurSpan('kf4-' + i, esc(d.keyFinding || '—'), 'span')}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>`;

      // Stop 5: Workup & thinking
      const stop5Html = `<section class="meq-stop-card" id="meqStop5" data-stop-sec="5">
        <div class="meq-stop-head s5">
          <span class="meq-stop-num">5</span>
          <div>
            <h3>Workup &amp; Thinking — ส่งตรวจอะไร เมื่อไร แปลผลอย่างไร</h3>
            <p>สรุปการส่งตรวจหลักและผลจำเพาะของแต่ละ DDx</p>
          </div>
        </div>
        <div class="meq-table-scroll">
          <table class="meq-wk-table">
            <thead><tr><th>การส่งตรวจ (Test)</th><th>เมื่อไร (When)</th><th>แปลผล (Result)</th></tr></thead>
            <tbody>
              ${(trail.workup || []).map((w, i) => `
                <tr>
                  <td><b>${esc(w.test)}</b></td>
                  <td>${esc(w.when)}</td>
                  <td>${blurSpan('wk-' + i, esc(w.result), 'span')}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        <div class="meq-ddx-tests-grid">
          ${ddxList.map((d, i) => `
            <div class="meq-dt-card">
              <div class="meq-dt-head">
                ${ART.renderDdxIconSVG(d.dx, 36)}
                <strong>${esc(d.dx)}</strong>
              </div>
              <ul class="meq-mini-list">${(d.tests || []).map(t => `<li>${esc(t)}</li>`).join('')}</ul>
              <div class="meq-dt-kf">
                <span class="meq-kf-tag">Key finding</span>
                ${blurSpan('kf5-' + i, esc(d.keyFinding || '—'), 'span')}
              </div>
            </div>
          `).join('')}
        </div>
      </section>`;

      // Stop 6: Pathophysiology picture chain + Lab why + Treatment
      const stop6Html = `<section class="meq-stop-card" id="meqStop6" data-stop-sec="6">
        <div class="meq-stop-head s6">
          <span class="meq-stop-num">6</span>
          <div>
            <h3>Pathophysiology + Lab Why + Treatment</h3>
            <p>ห่วงโซ่พยาธิสรีรวิทยา (สาเหตุ → กลไก → อาการ/Lab) พร้อมเหตุผลผลแล็บ การรักษา ลิงก์ยา Pokedrug และกล่องตำรา</p>
          </div>
        </div>
        <div class="meq-patho-cards">
          ${ddxList.map((d, i) => {
            const steps = d.patho || [];
            const chainHtml = steps.map((st, si) => `
              <div class="meq-pnode">
                <div class="meq-pnode-top">
                  ${ART.renderPathoNodeSVG(st, si, steps.length)}
                  <span class="meq-pnode-step">ขั้น ${si + 1}</span>
                </div>
                <div class="meq-pnode-txt">${blurSpan(`p-${i}-${si}`, esc(st), 'span')}</div>
              </div>
              ${si < steps.length - 1 ? `<div class="meq-parrow" aria-hidden="true">${ART.ic('arrowRight', 18, 'ic-h')}${ART.ic('arrowDown', 18, 'ic-v')}</div>` : ''}
            `).join('');

            const drugsHtml = (d.drugs || []).length
              ? `<div class="meq-chip-row"><span class="meq-chip-lbl">${ART.ic('pill', 13)} Pokedrug:</span>${d.drugs.map(did => `<button type="button" class="meq-drug-chip" data-drug-id="${esc(did)}">${ART.ic('pill', 13)} ${esc(did)}</button>`).join('')}</div>`
              : '';

            const refsHtml = (d.refs || []).length
              ? `<div class="meq-chip-row"><span class="meq-chip-lbl">${ART.ic('book', 13)} อ่านต่อในตำรา:</span>${d.refs.map(ref => `<a class="meq-ref-chip" href="#/${esc(ref)}">${ART.ic('link', 12)} ${esc(ref.toUpperCase())}</a>`).join('')}</div>`
              : '';

            return `<article class="meq-ddx-detail" id="meqDdx${i}">
              <div class="meq-ddx-dhead">
                ${ART.renderDdxIconSVG(d.dx, 54)}
                <div>
                  <h4>${esc(d.dx)}</h4>
                  <div class="meq-ddx-dkf">${blurSpan('kf6-' + i, esc(d.keyFinding || ''), 'span')}</div>
                </div>
              </div>
              <div class="meq-chain-wrap">
                <div class="meq-chain-lbl">${ART.ic('chain', 14)} ห่วงโซ่พยาธิสรีรวิทยา</div>
                <div class="meq-chain">${chainHtml}</div>
              </div>
              ${d.labWhy ? `<div class="meq-labwhy">
                <div class="meq-labwhy-lbl">${ART.ic('flask', 14)} ทำไม Lab / ECG ถึงเป็นแบบนี้?</div>
                <div>${blurSpan('lw-' + i, esc(d.labWhy), 'span')}</div>
              </div>` : ''}
              <div class="meq-tx-box">
                <div class="meq-tx-lbl">${ART.ic('shield', 14)} แนวทางการรักษา (Treatment)</div>
                <ul class="meq-list">${(d.tx || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
              </div>
              ${(drugsHtml || refsHtml) ? `<div class="meq-links-bar">${drugsHtml}${refsHtml}</div>` : ''}
            </article>`;
          }).join('')}
        </div>
      </section>`;

      // Exam tips box
      const tipsHtml = (trail.examTips && trail.examTips.length) ? `<section class="meq-tips-box">
        <div class="meq-tips-head">${ART.ic('bulb', 18)} เทคนิคเขียนตอบ MEQ ให้ได้คะแนนเต็ม</div>
        <ul class="meq-list">${trail.examTips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      </section>` : '';

      container.innerHTML = `<div class="${embedded ? 'meq-inner' : 'meq-wrap'}${isPanel ? ' is-panel' : ''}">
        <div class="meq-detail-top">
          <button type="button" class="meq-btn meq-btn-ghost" id="meqBackToMap">${ART.ic('back', 15)} กลับแผนที่</button>
          <div class="meq-detail-acts">
            <button type="button" class="meq-btn${state.hideAns ? ' meq-btn-amber' : ' meq-btn-ghost'}" id="meqHideAnsBtn">
              ${ART.ic(state.hideAns ? 'eyeOff' : 'eye', 15)} ซ่อนเฉลย: ${state.hideAns ? 'เปิด' : 'ปิด'}
            </button>
            ${linkedCase ? `<button type="button" class="meq-btn meq-btn-accent" data-open-quest="${esc(linkedCase.id)}">${ART.ic('quest', 15)} ทำ Mock Test อาการนี้</button>` : ''}
          </div>
        </div>

        <div class="meq-trail-hero-grid">
          <div class="meq-hero-info">
            <div class="meq-hero-char-row">
              <div class="meq-hero-char-wrap">${ART.renderCharacterSVG(trail, 92, state.sys)}</div>
              <div>
                <span class="meq-pill-tag">${esc(state.sys.toUpperCase())} · ${esc((trail.character && trail.character.name) || '')}</span>
                <h1 class="meq-h1">${esc(trail.title)}</h1>
                <div class="meq-en-sub">${esc(trail.titleEn || '')}</div>
              </div>
            </div>
            <p class="meq-hero-concept">${esc((trail.character && trail.character.concept) || '')}</p>
            <div class="meq-jump-bar">${stopNavHtml}</div>
          </div>

          <div class="meq-mv-card meq-hero-mv">
            <div class="meq-mv-bar">
              <div class="meq-seg">
                <button type="button" class="meq-seg-btn${state.heroView === 'staircase' ? ' is-on' : ''}" data-hview="staircase">บันได 6 ด่าน</button>
                <button type="button" class="meq-seg-btn${state.heroView === 'linear' ? ' is-on' : ''}" data-hview="linear">แนวตรง</button>
              </div>
              <div class="meq-layer-pills">
                <button type="button" class="meq-lp${state.heroLayers.steps ? ' is-on' : ''}" data-hlayer="steps">แท่น</button>
                <button type="button" class="meq-lp${state.heroLayers.glow ? ' is-on' : ''}" data-hlayer="glow">แสง</button>
                <button type="button" class="meq-lp${state.heroLayers.labels ? ' is-on' : ''}" data-hlayer="labels">ชื่อด่าน</button>
              </div>
            </div>
            <div class="meq-mv-stage">
              ${ART.renderSixStopHeroSVG(trail, { activeStop: state.activeStop, view: state.heroView, layers: state.heroLayers })}
            </div>
          </div>
        </div>

        <div class="meq-stops-stack">
          ${stop1Html}
          ${stop2Html}
          ${stop3Html}
          ${stop4Html}
          ${stop5Html}
          ${stop6Html}
          ${tipsHtml}
        </div>
      </div>`;

      // Back & Mock Test buttons
      const backBtn = container.querySelector('#meqBackToMap');
      if (backBtn) backBtn.onclick = () => { state.trailId = ''; savePersist(); renderHome(); };
      container.querySelectorAll('[data-open-quest]').forEach(b => {
        b.onclick = () => {
          const cid = b.dataset.openQuest;
          if (onOpenQuest) onOpenQuest(cid);
          else location.hash = '#/meq?case=' + encodeURIComponent(cid);
        };
      });

      const hideBtn = container.querySelector('#meqHideAnsBtn');
      if (hideBtn) hideBtn.onclick = () => {
        state.hideAns = !state.hideAns;
        state.revealed = {};
        savePersist();
        renderTrailDetail(trail);
      };

      container.querySelectorAll('[data-hview]').forEach(b => {
        b.onclick = () => { state.heroView = b.dataset.hview; renderTrailDetail(trail); };
      });
      container.querySelectorAll('[data-hlayer]').forEach(b => {
        b.onclick = () => { state.heroLayers[b.dataset.hlayer] = !state.heroLayers[b.dataset.hlayer]; renderTrailDetail(trail); };
      });

      function goToStop(n) {
        state.activeStop = n;
        const target = container.querySelector('#meqStop' + n);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        container.querySelectorAll('[data-jump-stop]').forEach(b => b.classList.toggle('is-active', +b.dataset.jumpStop === n));
      }
      container.querySelectorAll('[data-jump-stop]').forEach(b => {
        b.onclick = () => goToStop(+b.dataset.jumpStop);
      });
      container.querySelectorAll('[data-stop]').forEach(g => {
        g.addEventListener('click', () => goToStop(+g.dataset.stop));
        g.addEventListener('keydown', e => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goToStop(+g.dataset.stop); }
        });
      });

      // Individual reveal on blurred answer tap
      container.querySelectorAll('[data-meq-reveal]').forEach(el => {
        const reveal = () => {
          state.revealed[el.dataset.meqReveal] = true;
          el.classList.remove('meq-blur');
          el.removeAttribute('title');
        };
        el.addEventListener('click', reveal);
        el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); reveal(); } });
      });

      // Pokedrug chips
      container.querySelectorAll('[data-drug-id]').forEach(b => {
        b.onclick = () => {
          if (opts.onOpenDrug) opts.onOpenDrug(b.dataset.drugId);
          else location.hash = '#/pokedrug';
        };
      });

      // Desktop hover summary window on DDx table rows + click jump to Stop 6 detail
      const canHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      container.querySelectorAll('.meq-ddx-row').forEach(row => {
        const idx = +row.dataset.ddxIdx;
        const d = ddxList[idx];
        if (!d) return;
        row.addEventListener('click', () => {
          hideHoverCard();
          const sec = container.querySelector('#meqDdx' + idx);
          if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        if (canHover && !isPanel) {
          row.addEventListener('mouseenter', e => {
            const pathoPreview = (d.patho || []).slice(0, 2).join(' → ');
            const txPreview = (d.tx || []).slice(0, 2).join(' · ');
            hoverCardEl.innerHTML = `
              <div class="meq-hc-head">
                ${ART.renderDdxIconSVG(d.dx, 44)}
                <div>
                  <div class="meq-hc-title">${esc(d.dx)}</div>
                  <div class="meq-hc-sub">คลิกเพื่อกระโดดไปด่าน 6</div>
                </div>
              </div>
              ${d.keyFinding ? `<div class="meq-hc-row"><b>Key:</b> ${state.hideAns ? '(ซ่อนเฉลยอยู่)' : esc(d.keyFinding)}</div>` : ''}
              ${pathoPreview ? `<div class="meq-hc-row"><b>Patho:</b> ${state.hideAns ? '(ซ่อนเฉลยอยู่)' : esc(pathoPreview)}</div>` : ''}
              ${txPreview ? `<div class="meq-hc-row"><b>Tx:</b> ${esc(txPreview)}</div>` : ''}
            `;
            hoverCardEl.hidden = false;
            positionHoverCard(e);
          });
          row.addEventListener('mousemove', positionHoverCard);
          row.addEventListener('mouseleave', hideHoverCard);
        }
      });
    }

    function positionHoverCard(e) {
      if (!hoverCardEl || hoverCardEl.hidden) return;
      const pad = 16;
      const w = hoverCardEl.offsetWidth || 320;
      const h = hoverCardEl.offsetHeight || 180;
      let x = e.clientX + 18;
      let y = e.clientY + 14;
      if (x + w + pad > window.innerWidth) x = Math.max(pad, e.clientX - w - 18);
      if (y + h + pad > window.innerHeight) y = Math.max(pad, window.innerHeight - h - pad);
      hoverCardEl.style.left = x + 'px';
      hoverCardEl.style.top = y + 'px';
    }

    init();
  }

  /* Unified MEQ Hub ("12"): Symptom Trail + 3-Station Mock Test + Search Guide + Search Drills */
  function renderMeqHubPage(container, ctx) {
    const ART = window.MEQ_ART;
    if (!ART) {
      container.innerHTML = '<p class="empty">กำลังโหลด 12…</p>';
      return;
    }
    const opts = ctx || {};
    const isPanel = !!opts.isPanel;
    const _pk = opts.persistKey ? opts.persistKey + '-hub' : '';
    const VALID_TABS = ['trail', 'quest', 'guide', 'drill'];
    let activeTab = VALID_TABS.includes(opts.initialTab) ? opts.initialTab : 'trail';
    let pendingCaseId = opts.focusCaseId || '';
    let pendingTrailId = opts.focusId || '';
    let pendingSys = opts.focusSys || '';

    if (_pk && !opts.focusCaseId && !opts.focusId && !opts.initialTab) {
      try {
        const sv = localStorage.getItem(_pk);
        if (VALID_TABS.includes(sv)) activeTab = sv;
      } catch (_) {}
    }

    container.innerHTML = `<div class="meq-wrap${isPanel ? ' is-panel' : ''}">
      <div class="meq-header meq-hub-header">
        <div class="meq-header-left">
          <div class="meq-emblem-raw">${ART.renderLogoIconSVG(46)}</div>
          <div>
            <div class="meq-title-row">
              <h1 class="meq-h1">12</h1>
              <span class="meq-pill-tag">PLO 12.2 · Search × Approach</span>
            </div>
            <p class="meq-sub">ตามรอยอาการ 6 ด่าน · Mock Test 3 ด่าน (3/3/9 นาที) · สรุปการสืบค้น · Drill ฝึกสืบค้น</p>
          </div>
        </div>
        <div class="meq-hub-tabs" role="tablist" aria-label="สลับโหมด 12">
          <button type="button" class="meq-hub-tab" data-hub-tab="trail" role="tab">
            ${ART.ic('trail', 15)} <span>ตามรอยอาการ</span>
          </button>
          <button type="button" class="meq-hub-tab is-mock" data-hub-tab="quest" role="tab">
            ${ART.ic('timer', 15)} <span>Mock Test 3 ด่าน</span>
          </button>
          <button type="button" class="meq-hub-tab" data-hub-tab="guide" role="tab">
            ${ART.ic('book', 15)} <span>สรุปการสืบค้น</span>
          </button>
          <button type="button" class="meq-hub-tab" data-hub-tab="drill" role="tab">
            ${ART.ic('spark', 15)} <span>Drill สืบค้น</span>
          </button>
        </div>
      </div>
      <div class="meq-hub-body" id="meqHubBody"></div>
    </div>`;

    const bodyEl = container.querySelector('#meqHubBody');

    function syncTabs() {
      container.querySelectorAll('[data-hub-tab]').forEach(b => {
        const on = b.dataset.hubTab === activeTab;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
    }

    function mountTab(tab, extra) {
      activeTab = tab;
      if (_pk) { try { localStorage.setItem(_pk, tab); } catch (_) {} }
      syncTabs();
      bodyEl.innerHTML = '';
      if (tab === 'quest') {
        if (window.MEQ_QUEST_VIEW && window.MEQ_QUEST_VIEW.renderMeqQuestPage) {
          window.MEQ_QUEST_VIEW.renderMeqQuestPage(bodyEl, {
            state: opts.state,
            save: opts.save,
            embedded: true,
            isPanel,
            focusCaseId: (extra && extra.caseId) || pendingCaseId || '',
            mode: (extra && extra.mode) || opts.mode || '',
            onOpenTrail: tid => mountTab('trail', { trailId: tid })
          });
          pendingCaseId = '';
        } else {
          bodyEl.innerHTML = '<p class="empty">กำลังโหลด Mock Test MEQ…</p>';
        }
      } else if (tab === 'guide') {
        if (window.MEQ_SEARCH_VIEW && window.MEQ_SEARCH_VIEW.renderMeqGuidePage) {
          window.MEQ_SEARCH_VIEW.renderMeqGuidePage(bodyEl, { embedded: true, isPanel });
        } else {
          bodyEl.innerHTML = '<p class="empty">กำลังโหลดสรุปการสืบค้น…</p>';
        }
      } else if (tab === 'drill') {
        if (window.MEQ_SEARCH_VIEW && window.MEQ_SEARCH_VIEW.renderMeqDrillPage) {
          window.MEQ_SEARCH_VIEW.renderMeqDrillPage(bodyEl, {
            state: opts.state,
            save: opts.save,
            embedded: true,
            isPanel
          });
        } else {
          bodyEl.innerHTML = '<p class="empty">กำลังโหลด Drill ฝึกสืบค้น…</p>';
        }
      } else {
        renderMeqTrailPage(bodyEl, {
          embedded: true,
          isPanel,
          persistKey: opts.persistKey || '',
          focusSys: (extra && extra.sys) || pendingSys || '',
          focusId: (extra && extra.trailId) || pendingTrailId || '',
          onOpenDrug: opts.onOpenDrug,
          onOpenQuest: cid => mountTab('quest', { caseId: cid })
        });
        pendingTrailId = '';
        pendingSys = '';
      }
    }

    container.querySelectorAll('[data-hub-tab]').forEach(b => {
      b.onclick = () => {
        if (b.dataset.hubTab === activeTab && !pendingCaseId && !pendingTrailId) return;
        mountTab(b.dataset.hubTab);
      };
    });

    mountTab(activeTab);
  }

  window.MEQ_TRAIL_VIEW = {
    renderMeqTrailPage,
    renderMeqHubPage,
    loadIndex
  };
})();
