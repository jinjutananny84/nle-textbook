/* Antibiotie — Phase 2: Ward Sim RPG Engine (Extern ปี 4 รพ.ภูมิพลฯ)
 * 5 Wards · 5-Step 3O + 3D Clinical Flow · Stewardship Penalty · No-Peek Bonus · Pokedrug Mastery Sync
 */
(function () {
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normSetKey(arr) {
    return (arr || []).slice().sort().join('+');
  }

  function getStewardshipGrade(avg) {
    if (avg >= 90) return { grade: 'S', label: 'ID Steward Master', color: '#34d399' };
    if (avg >= 80) return { grade: 'A', label: 'Sharp Clinician', color: '#38bdf8' };
    if (avg >= 65) return { grade: 'B', label: 'Careful Prescriber', color: '#facc15' };
    return { grade: 'C', label: 'Watch Over-broad!', color: '#fb7185' };
  }

  function createWardController(ctx) {
    // ctx: { DATA, ART, CASES_DB, getShowAgar, toggleAgar, openDrugInDrawer, openBugInDrawer, onStateChanged, onOpenPokedrug }
    const wardState = {
      activeWardId: 'ward1',
      freePlay: false,
      activeCaseId: null,
      step: 1, // 1..5, 6 = summary
      chartCollapsed: false,
      peekedDrawer: false,
      // Per-case working state
      s1Choice: null,
      s1Done: false,
      s1Correct: false,

      s2Selected: [],
      s2Done: false,
      s2Correct: false,

      s3Drugs: [],
      s3Route: '',
      s3Dose: '',
      s3Done: false,
      s3Result: null, // { drugOk, routeOk, doseOk, overbroad, points }

      s4Action: null,
      s4Duration: null,
      s4Done: false,
      s4Correct: false,

      s5Answers: {}, // qIdx -> optIdx
      s5Done: false,

      stewardship: 100,
      summaryData: null
    };

    function isCaseUnlocked(c) {
      if (wardState.freePlay) return true;
      const saved = ctx.DATA.loadState();
      const done = saved.completedCases || {};
      if (done[c.id]) return true;
      // First case of Ward 1 is always unlocked; first case of other wards unlocked if any case in prev ward is done
      const wardCases = ctx.CASES_DB.casesInWard(c.wardId);
      const idx = wardCases.findIndex(x => x.id === c.id);
      if (idx === 0) {
        const wIdx = ctx.CASES_DB.WARDS.findIndex(w => w.id === c.wardId);
        if (wIdx <= 0) return true;
        const prevWard = ctx.CASES_DB.WARDS[wIdx - 1];
        const prevCases = ctx.CASES_DB.casesInWard(prevWard.id);
        return prevCases.some(pc => !!done[pc.id]);
      }
      return !!done[wardCases[idx - 1].id];
    }

    function startCase(caseId) {
      wardState.activeCaseId = caseId;
      wardState.step = 1;
      wardState.chartCollapsed = false;
      wardState.peekedDrawer = false;
      wardState.s1Choice = null;
      wardState.s1Done = false;
      wardState.s1Correct = false;
      wardState.s2Selected = [];
      wardState.s2Done = false;
      wardState.s2Correct = false;
      wardState.s3Drugs = [];
      wardState.s3Route = '';
      wardState.s3Dose = '';
      wardState.s3Done = false;
      wardState.s3Result = null;
      wardState.s4Action = null;
      wardState.s4Duration = null;
      wardState.s4Done = false;
      wardState.s4Correct = false;
      wardState.s5Answers = {};
      wardState.s5Done = false;
      wardState.stewardship = 100;
      wardState.summaryData = null;
      ctx.rerender();
    }

    function exitCase() {
      wardState.activeCaseId = null;
      wardState.summaryData = null;
      ctx.rerender();
    }

    function markDrawerPeeked() {
      if (wardState.activeCaseId && wardState.step >= 1 && wardState.step <= 4) {
        wardState.peekedDrawer = true;
      }
    }

    function finalizeCase(c) {
      // Score calculation
      let correctSteps = 0;
      if (wardState.s1Correct) correctSteps++;
      if (wardState.s2Correct) correctSteps++;
      if (wardState.s3Result && wardState.s3Result.drugOk) correctSteps++;
      if (wardState.s4Correct) correctSteps++;
      const s5Qs = (c.step5 && c.step5.questions) || [];
      let s5Correct = 0;
      s5Qs.forEach((q, qi) => {
        const chosen = wardState.s5Answers[qi];
        if (chosen != null && q.options[chosen] && q.options[chosen].correct) s5Correct++;
      });
      if (s5Qs.length === 0 || s5Correct === s5Qs.length) correctSteps++;

      let stars = 1;
      if (correctSteps >= 4 && wardState.stewardship >= 80) stars = 3;
      else if (correctSteps >= 3 && wardState.stewardship >= 60) stars = 2;

      const baseExp = c.difficulty === 'Boss' ? 110 : c.difficulty === 'Hard' ? 85 : 65;
      const starBonus = stars === 3 ? 30 : stars === 2 ? 15 : 0;
      const noPeekBonus = !wardState.peekedDrawer ? 25 : 0;
      const stewBonus = wardState.stewardship >= 95 ? 20 : wardState.stewardship >= 80 ? 10 : 0;
      const totalExp = baseExp + starBonus + noPeekBonus + stewBonus;

      const st = ctx.DATA.loadState();
      if (!st.completedCases) st.completedCases = {};
      if (!st.drugMastery) st.drugMastery = {};

      const prev = st.completedCases[c.id];
      // Award full EXP on first completion, or small refresher EXP (+15) on replay
      const expGain = prev ? Math.max(0, totalExp - (prev.expEarned || 0)) || 15 : totalExp;
      st.exp = (st.exp || 0) + expGain;

      // Update running stewardship average
      const prevCount = Object.keys(st.completedCases).length;
      const prevAvg = typeof st.stewardshipAvg === 'number' ? st.stewardshipAvg : 100;
      st.stewardshipAvg = prev
        ? Math.round((prevAvg * Math.max(1, prevCount - 1) + wardState.stewardship) / Math.max(1, prevCount))
        : Math.round((prevAvg * prevCount + wardState.stewardship) / (prevCount + 1));

      st.completedCases[c.id] = {
        stars: prev ? Math.max(prev.stars || 0, stars) : stars,
        stewardship: prev ? Math.max(prev.stewardship || 0, wardState.stewardship) : wardState.stewardship,
        expEarned: prev ? Math.max(prev.expEarned || 0, totalExp) : totalExp,
        noPeek: !wardState.peekedDrawer || (prev && prev.noPeek),
        completedAt: Date.now()
      };

      // Award Ward Mastery Stars to key drugs of this case
      const masteryDrugs = (c.step3 && c.step3.masteryDrugs) || [];
      const masteredNames = [];
      masteryDrugs.forEach(did => {
        if (!prev) {
          st.drugMastery[did] = (st.drugMastery[did] || 0) + 1;
        } else if (!st.drugMastery[did]) {
          st.drugMastery[did] = 1;
        }
        masteredNames.push(did);
      });

      ctx.DATA.saveState(st);

      wardState.summaryData = {
        stars,
        correctSteps,
        stewardship: wardState.stewardship,
        baseExp,
        starBonus,
        noPeekBonus,
        stewBonus,
        totalExp,
        expGain,
        isReplay: !!prev,
        masteryDrugs: masteredNames
      };
      wardState.step = 6;
      if (ctx.onStateChanged) ctx.onStateChanged();
      ctx.rerender();
    }

    function renderWardMap() {
      const saved = ctx.DATA.loadState();
      const doneMap = saved.completedCases || {};
      const totalCases = ctx.CASES_DB.CASES.length;
      const doneCount = Object.keys(doneMap).filter(id => ctx.CASES_DB.caseById(id)).length;
      const totalStars = Object.keys(doneMap).reduce((acc, id) => acc + ((doneMap[id] && doneMap[id].stars) || 0), 0);
      const maxStars = totalCases * 3;
      const stewAvg = typeof saved.stewardshipAvg === 'number' ? saved.stewardshipAvg : 100;
      const stewMeta = getStewardshipGrade(stewAvg);
      const masteredCount = Object.keys(saved.drugMastery || {}).length;

      const activeWard = ctx.CASES_DB.wardById(wardState.activeWardId) || ctx.CASES_DB.WARDS[0];
      const wardCases = ctx.CASES_DB.casesInWard(activeWard.id);

      return `
        <div class="ab-ward-hero">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h2 style="margin:0;font-size:17px;font-weight:800;">🏥 Ward Sim RPG — Extern ปี 4 รพ.ภูมิพลฯ</h2>
              <span class="ab-pill" style="background:rgba(249,115,22,0.18);border-color:rgba(249,115,22,0.5);color:#fdba74;">3O + 3D · ${totalCases} เคสคณะ MDCU</span>
            </div>
            <div style="font-size:12px;color:var(--ab-muted);margin-top:4px;">
              ฝึกสั่งยาแบบคลินิกจริง 5 ขั้น: <b>Organ → Organism → Empirical 3D → Day 3 Culture → Ward Round</b> (ไม่แอบเปิด Quick Drawer รับโบนัส +25 EXP!)
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <button type="button" class="ab-chip ${wardState.freePlay ? 'is-active' : ''}" id="abFreePlayBtn" title="สลับระหว่างปลดล็อกตามลำดับ หรือเปิดเล่นอิสระทุกเคส">
              ${wardState.freePlay ? '🔓 Free-Play: ON (เล่นได้ทุกเคส)' : '🔒 โหมดไต่ด่าน (กดเพื่อเปิด Free-Play)'}
            </button>
          </div>
        </div>

        <div class="ab-ward-stats">
          <div class="ab-stat-box">
            <div class="ab-stat-lbl">เคสที่ผ่านแล้ว</div>
            <div class="ab-stat-val">${doneCount} <small>/ ${totalCases}</small></div>
          </div>
          <div class="ab-stat-box">
            <div class="ab-stat-lbl">ดาวสะสม</div>
            <div class="ab-stat-val" style="color:#fde047;">★ ${totalStars} <small>/ ${maxStars}</small></div>
          </div>
          <div class="ab-stat-box">
            <div class="ab-stat-lbl">Stewardship Rank</div>
            <div class="ab-stat-val" style="color:${stewMeta.color};">${stewMeta.grade} <small>(${stewAvg}%)</small></div>
          </div>
          <div class="ab-stat-box">
            <div class="ab-stat-lbl">Pokedrug Mastery</div>
            <div class="ab-stat-val" style="color:#c4b5fd;">💊 ${masteredCount} <small>ยา</small></div>
          </div>
        </div>

        <div class="ab-ward-selector">
          ${ctx.CASES_DB.WARDS.map(w => {
            const wCases = ctx.CASES_DB.casesInWard(w.id);
            const wDone = wCases.filter(c => !!doneMap[c.id]).length;
            const wStars = wCases.reduce((s, c) => s + ((doneMap[c.id] && doneMap[c.id].stars) || 0), 0);
            const pct = wCases.length ? Math.round((wDone / wCases.length) * 100) : 0;
            const isActive = w.id === activeWard.id;
            return `
              <button type="button" class="ab-ward-tab ${isActive ? 'is-active' : ''}" data-select-ward="${w.id}" style="--wcol:${w.color};">
                <div style="display:flex;align-items:center;justify-content:space-between;width:100%;">
                  <span style="font-size:11px;font-weight:800;color:${w.color};">${w.icon} ${esc(w.num)}</span>
                  <span style="font-size:10.5px;color:#fde047;font-weight:700;">★ ${wStars}/${wCases.length * 3}</span>
                </div>
                <div style="font-size:12.5px;font-weight:800;text-align:left;margin:3px 0 4px;">${esc(w.short)}</div>
                <div class="ab-ward-pbar"><span style="width:${pct}%;background:${w.color};"></span></div>
                <div style="font-size:10px;color:var(--ab-muted);text-align:left;margin-top:3px;">${wDone}/${wCases.length} เคส · ${esc(w.sources.join(', '))}</div>
              </button>
            `;
          }).join('')}
        </div>

        <div class="ab-ward-board">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <div>
              <h3 style="margin:0;font-size:15px;font-weight:800;color:${activeWard.color};">${activeWard.icon} ${esc(activeWard.num)} · ${esc(activeWard.name)}</h3>
              <div style="font-size:11.5px;color:var(--ab-muted);margin-top:2px;">${esc(activeWard.desc)}</div>
            </div>
            <div class="ab-pill-list">
              ${activeWard.sources.map(code => {
                const src = ctx.DATA.SOURCES[code];
                return src
                  ? `<a class="ab-pill ab-pill-src" href="${esc(src.url)}" target="_blank" rel="noopener">📄 สไลด์ ${esc(src.code)}</a>`
                  : `<span class="ab-pill">${esc(code)}</span>`;
              }).join('')}
            </div>
          </div>

          <div class="ab-case-grid">
            ${wardCases.map((c, idx) => {
              const rec = doneMap[c.id];
              const unlocked = isCaseUnlocked(c);
              const diffCls = c.difficulty === 'Boss' ? 'is-boss' : c.difficulty === 'Hard' ? 'is-hard' : '';
              return `
                <div class="ab-case-card ${rec ? 'is-done' : ''} ${unlocked ? '' : 'is-locked'} ${diffCls}">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:6px;">
                    <span class="ab-case-num">เคส ${idx + 1} · <span class="ab-diff-tag ${diffCls}">${esc(c.difficulty)}</span></span>
                    <span style="font-size:12px;color:#fde047;letter-spacing:1px;">
                      ${rec ? '★'.repeat(rec.stars) + '☆'.repeat(3 - rec.stars) : (unlocked ? '☆☆☆' : '🔒')}
                    </span>
                  </div>
                  <div style="font-size:13.5px;font-weight:800;line-height:1.3;margin-bottom:4px;">${esc(c.title)}</div>
                  <div style="font-size:11.5px;color:var(--ab-muted);line-height:1.4;margin-bottom:10px;flex:1;">${esc(c.subtitle)}</div>
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                    <div style="display:flex;gap:4px;flex-wrap:wrap;">
                      ${c.sources.map(s => `<span class="ab-pill ab-pill-src" style="font-size:10px;padding:1px 6px;">${esc(s)}</span>`).join('')}
                      ${c.externalNote ? `<span class="ab-pill ab-pill-ext" style="font-size:10px;padding:1px 6px;">นอกคณะ</span>` : ''}
                    </div>
                    ${unlocked
                      ? `<button type="button" class="ab-play-btn" data-start-case="${c.id}">${rec ? 'เล่นซ้ำ ↻' : 'รับเคส ▶'}</button>`
                      : `<span style="font-size:11px;color:var(--ab-muted);">ผ่านเคสก่อนหน้า</span>`
                    }
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    function renderPatientChart(c) {
      const p = c.patient;
      return `
        <div class="ab-chart-card">
          <div class="ab-chart-hd">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span style="font-size:14px;">📋</span>
              <strong>${esc(p.name)}</strong>
              <span class="ab-pill" style="font-size:10.5px;">${esc(p.ageSex)}</span>
              <span class="ab-pill" style="font-size:10.5px;color:#7dd3fc;">${esc(p.setting)}</span>
            </div>
            <button type="button" class="ab-chip" id="abToggleChart">${wardState.chartCollapsed ? 'กาง Chart ▾' : 'ย่อ Chart ▴'}</button>
          </div>
          ${wardState.chartCollapsed ? '' : `
            <div class="ab-chart-body">
              <div class="ab-chart-row"><span><b>CC:</b> ${esc(p.chiefComplaint)}</span></div>
              <div class="ab-chart-grid">
                <div><b>V/S:</b> <span style="color:#fde68a;">${esc(p.vitals)}</span></div>
                <div><b>PE:</b> ${esc(p.pe)}</div>
                <div><b>Lab:</b> ${esc(p.labs)}</div>
                ${p.imaging ? `<div><b>Imaging:</b> ${esc(p.imaging)}</div>` : ''}
                <div><b>🔬 Gram/Micro:</b> <span style="color:#c4b5fd;">${esc(p.gramStain)}</span></div>
                <div><b>🧫 Agar Clue:</b> <span style="color:#5eead4;">${esc(p.agarClue)}</span></div>
              </div>
            </div>
          `}
        </div>
      `;
    }

    function renderStep1(c) {
      const s1 = c.step1;
      const chosenOpt = s1.options.find(o => o.id === wardState.s1Choice);
      return `
        <div class="ab-step-panel">
          <h3 class="ab-step-title">🎯 ${esc(s1.prompt)}</h3>
          <div class="ab-opt-list">
            ${s1.options.map(o => {
              const isPicked = wardState.s1Choice === o.id;
              let cls = '';
              if (wardState.s1Done) {
                if (o.correct) cls = 'is-correct';
                else if (isPicked && !o.correct) cls = 'is-wrong';
              } else if (isPicked) cls = 'is-picked';
              return `
                <button type="button" class="ab-opt-btn ${cls}" data-s1-opt="${o.id}" ${wardState.s1Done ? 'disabled' : ''}>
                  <div style="font-weight:700;font-size:13px;">${esc(o.label)}</div>
                  <div style="font-size:11.5px;color:var(--ab-muted);margin-top:2px;">${esc(o.sub)}</div>
                </button>
              `;
            }).join('')}
          </div>
          ${wardState.s1Done && chosenOpt ? `
            <div class="ab-fb-box ${chosenOpt.correct ? 'is-ok' : 'is-bad'}">
              <b>${chosenOpt.correct ? '✅ แม่นยำ!' : '❌ ยังไม่ใช่จุดที่ตรงที่สุด:'}</b> ${esc(chosenOpt.feedback)}
            </div>
            <div class="ab-step-actions">
              <button type="button" class="ab-next-btn" id="abNextStep">ไป Step 2 · เดาเชื้อ (Organism) →</button>
            </div>
          ` : ''}
        </div>
      `;
    }

    function renderStep2(c) {
      const s2 = c.step2;
      const showAgar = ctx.getShowAgar();
      return `
        <div class="ab-step-panel">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <div>
              <h3 class="ab-step-title" style="margin:0;">🦠 ${esc(s2.prompt)}</h3>
              <div style="font-size:11.5px;color:var(--ab-muted);margin-top:2px;">
                ${s2.multi ? 'เลือกได้หลายข้อ (เลือกเชื้อหลักให้ครบแล้วกดตรวจคำตอบ)' : 'เลือกเชื้อที่สงสัยมากที่สุด 1 ข้อ'}
              </div>
            </div>
            <button type="button" class="ab-agar-inline ${showAgar ? 'is-on' : ''}" id="abWardAgarToggle">
              🧫 Agar: ${showAgar ? 'ON' : 'OFF'}
            </button>
          </div>

          <div class="ab-bug-choice-grid">
            ${s2.choices.map((ch, idx) => {
              const isSel = wardState.s2Selected.indexOf(idx) >= 0;
              let cls = isSel ? 'is-picked' : '';
              if (wardState.s2Done) {
                if (ch.correct) cls = 'is-correct';
                else if (isSel && !ch.correct) cls = 'is-wrong';
              }
              return `
                <div class="ab-bug-choice ${cls}" data-s2-idx="${idx}">
                  <div class="ab-bug-choice-art">
                    ${ctx.ART.renderBugSVG(ch.bugId, { isDark: true, showAgar, cls: 'ab-svg-sm' })}
                  </div>
                  <div style="font-size:12.5px;font-weight:800;margin-top:4px;">${esc(ch.label)}</div>
                  <div style="font-size:11px;color:var(--ab-muted);margin-top:2px;line-height:1.35;">${esc(ch.sub)}</div>
                  <button type="button" class="ab-inspect-mini" data-ward-inspect-bug="${ch.bugId}" title="เปิดดูรายละเอียดเชื้อใน Quick Drawer">ดูการ์ดเชื้อ ↗</button>
                </div>
              `;
            }).join('')}
          </div>

          ${!wardState.s2Done ? `
            <div class="ab-step-actions">
              <button type="button" class="ab-next-btn" id="abCheckS2" ${wardState.s2Selected.length === 0 ? 'disabled' : ''}>ยืนยันเชื้อที่เลือก ✓</button>
            </div>
          ` : `
            <div class="ab-fb-box ${wardState.s2Correct ? 'is-ok' : 'is-bad'}">
              <b>${wardState.s2Correct ? '✅ ตรงเชื้อก่อโรค!' : '⚠️ ทบทวนเชื้อก่อโรค:'}</b> ${esc(s2.explanation)}
            </div>
            <div class="ab-step-actions">
              <button type="button" class="ab-next-btn" id="abNextStep">ไป Step 3 · สั่งยา Empirical (3D) →</button>
            </div>
          `}
        </div>
      `;
    }

    function renderStep3(c) {
      const s3 = c.step3;
      const res = wardState.s3Result;
      return `
        <div class="ab-step-panel">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
            <h3 class="ab-step-title" style="margin:0;">💊 ${esc(s3.prompt)}</h3>
            <span class="ab-pill" style="font-size:11px;color:#fde68a;">
              ${s3.allowCombo ? 'เลือกได้ 1–2 ตัว (Combo ได้)' : 'เลือกยาเดี่ยว 1 ตัว'}
            </span>
          </div>

          <div class="ab-sec-title" style="margin-top:6px;">1) เลือกตัวยา (Drug)</div>
          <div class="ab-drug-picker-grid">
            ${s3.drugPool.map(did => {
              const d = ctx.DATA.byId(did);
              if (!d) return '';
              const isSel = wardState.s3Drugs.indexOf(did) >= 0;
              const isOver = s3.overbroadDrugs && s3.overbroadDrugs.indexOf(did) >= 0;
              const isOpt = s3.optimalRegimens.some(reg => reg.indexOf(did) >= 0);
              let cls = isSel ? 'is-picked' : '';
              if (wardState.s3Done) {
                if (isOpt) cls = 'is-correct';
                else if (isSel && isOver) cls = 'is-overbroad';
                else if (isSel) cls = 'is-wrong';
              }
              return `
                <div class="ab-drug-pick ${cls}" data-s3-drug="${did}">
                  <div class="ab-drug-pick-art">${ctx.ART.renderDrugSVG(did, { isDark: true, cls: 'ab-svg-xs' })}</div>
                  <div style="font-size:12px;font-weight:800;line-height:1.2;">${esc(d.name)}</div>
                  <div style="font-size:10px;color:var(--ab-muted);">${esc(d.route.split(' ')[0])}</div>
                  <button type="button" class="ab-inspect-mini" data-ward-inspect-drug="${did}" title="เปิดดูใน Quick Drawer (จะเสียโบนัสสั่งจากหัวเอง)">ⓘ ดูยา</button>
                </div>
              `;
            }).join('')}
          </div>

          <div class="ab-3d-subgrid">
            <div>
              <div class="ab-sec-title">2) ช่องทางให้ยา (Route)</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                ${s3.routes.map(r => {
                  const isSel = wardState.s3Route === r;
                  let cls = isSel ? 'is-active' : '';
                  if (wardState.s3Done) {
                    if (r === s3.correctRoute) cls = 'is-route-ok';
                    else if (isSel) cls = 'is-route-bad';
                  }
                  return `<button type="button" class="ab-chip ${cls}" data-s3-route="${esc(r)}" ${wardState.s3Done ? 'disabled' : ''}>${esc(r)}</button>`;
                }).join('')}
              </div>
            </div>
            <div>
              <div class="ab-sec-title">3) หลักการให้ขนาดยา (Dose Principle)</div>
              <div class="ab-dose-list">
                ${s3.doseOptions.map(opt => {
                  const isSel = wardState.s3Dose === opt.id;
                  let cls = isSel ? 'is-picked' : '';
                  if (wardState.s3Done) {
                    if (opt.correct) cls = 'is-correct';
                    else if (isSel && !opt.correct) cls = 'is-wrong';
                  }
                  return `
                    <button type="button" class="ab-dose-btn ${cls}" data-s3-dose="${opt.id}" ${wardState.s3Done ? 'disabled' : ''}>
                      ${esc(opt.label)}
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          </div>

          ${!wardState.s3Done ? `
            <div class="ab-step-actions">
              <button type="button" class="ab-next-btn" id="abCheckS3" ${(!wardState.s3Drugs.length || !wardState.s3Route || !wardState.s3Dose) ? 'disabled' : ''}>
                ✍️ เซ็นใบสั่งยา (Order ATB)
              </button>
            </div>
          ` : `
            ${res.overbroad ? `
              <div class="ab-fb-box is-warn" style="margin-bottom:8px;">
                ⚠️ <b>Stewardship Penalty (-20):</b> คุณเลือกยาที่กว้างเกินจำเป็น (Over-broad spectrum)! บนวอร์ดจริงควรเลือกยาแคบที่สุดที่คลุมเชื้อเป้าหมายได้ เพื่อลดการสร้างเชื้อดื้อยา
              </div>
            ` : ''}
            <div class="ab-fb-box ${res.drugOk && res.routeOk && res.doseOk ? 'is-ok' : (res.drugOk ? 'is-warn' : 'is-bad')}">
              <b>${res.drugOk ? (res.routeOk && res.doseOk ? '✅ สั่งยา 3D แม่นยำครบถ้วน!' : '◐ เลือกยาถูก แต่เช็ก Route/Dose เพิ่มเติม:') : '❌ ยังไม่ตรงสูตรมาตรฐาน:'}</b>
              ${esc(s3.explanation)}
            </div>
            <div class="ab-step-actions">
              <button type="button" class="ab-next-btn" id="abNextStep">ไป Step 4 · Day 3 Follow-up & ผล Culture →</button>
            </div>
          `}
        </div>
      `;
    }

    function renderStep4(c) {
      const s4 = c.step4;
      const chosenAct = s4.actionOptions.find(o => o.id === wardState.s4Action);
      return `
        <div class="ab-step-panel">
          <h3 class="ab-step-title">🧫 Step 4 · ${esc(s4.dayLabel || 'Day 3 Follow-up')}</h3>
          <div class="ab-day3-grid">
            <div class="ab-day3-box is-lab">
              <div style="font-size:11px;font-weight:800;color:#7dd3fc;margin-bottom:4px;">🔬 ผลเพาะเชื้อ / ตรวจเพิ่มเติม</div>
              <div style="font-size:12.5px;line-height:1.45;">${esc(s4.cultureResult)}</div>
            </div>
            <div class="ab-day3-box is-clin">
              <div style="font-size:11px;font-weight:800;color:#6ee7b7;margin-bottom:4px;">🩺 อัปเดตอาการคนไข้</div>
              <div style="font-size:12.5px;line-height:1.45;">${esc(s4.clinicalUpdate)}</div>
            </div>
          </div>

          <div class="ab-sec-title">1) การตัดสินใจปรับยา (${esc(s4.actionPrompt)})</div>
          <div class="ab-opt-list">
            ${s4.actionOptions.map(o => {
              const isSel = wardState.s4Action === o.id;
              let cls = isSel ? 'is-picked' : '';
              if (wardState.s4Done) {
                if (o.correct) cls = 'is-correct';
                else if (isSel && !o.correct) cls = 'is-wrong';
              }
              return `
                <button type="button" class="ab-opt-btn ${cls}" data-s4-act="${o.id}" ${wardState.s4Done ? 'disabled' : ''}>
                  <div style="font-weight:700;font-size:13px;">${esc(o.label)}</div>
                  <div style="font-size:11.5px;color:var(--ab-muted);margin-top:2px;">${esc(o.sub)}</div>
                </button>
              `;
            }).join('')}
          </div>

          <div class="ab-sec-title">2) ระยะเวลาการรักษา (Duration)</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            ${s4.durationOptions.map(d => {
              const isSel = wardState.s4Duration === d.id;
              let cls = isSel ? 'is-active' : '';
              if (wardState.s4Done) {
                if (d.correct) cls = 'is-route-ok';
                else if (isSel) cls = 'is-route-bad';
              }
              return `<button type="button" class="ab-chip ${cls}" data-s4-dur="${d.id}" ${wardState.s4Done ? 'disabled' : ''}>⏱ ${esc(d.label)}</button>`;
            }).join('')}
          </div>

          ${!wardState.s4Done ? `
            <div class="ab-step-actions">
              <button type="button" class="ab-next-btn" id="abCheckS4" ${(!wardState.s4Action || !wardState.s4Duration) ? 'disabled' : ''}>ยืนยันแผน Day 3 ✓</button>
            </div>
          ` : `
            <div class="ab-fb-box ${wardState.s4Correct ? 'is-ok' : 'is-bad'}">
              <b>${wardState.s4Correct ? '✅ ตัดสินใจ Day 3 ได้เฉียบขาด!' : '⚠️ ข้อควรจำ Day 3:'}</b>
              ${chosenAct ? esc(chosenAct.feedback) + ' · ' : ''}${esc(s4.explanation)}
            </div>
            <div class="ab-step-actions">
              <button type="button" class="ab-next-btn" id="abNextStep">ไป Step 5 · Ward Round Discussion →</button>
            </div>
          `}
        </div>
      `;
    }

    function renderStep5(c) {
      const s5 = c.step5;
      const qs = s5.questions || [];
      const allAnswered = qs.every((_, qi) => wardState.s5Answers[qi] != null);
      const anyCorrect = qs.some((q, qi) => wardState.s5Answers[qi] != null && q.options[wardState.s5Answers[qi]] && q.options[wardState.s5Answers[qi]].correct);
      const mood = allAnswered ? (anyCorrect ? 'happy' : 'thinking') : 'neutral';
      const srcs = (c.sources || []).map(k => ctx.DATA.SOURCES[k]).filter(Boolean);

      return `
        <div class="ab-step-panel">
          <div class="ab-round-banner">
            <div class="ab-round-avatar">
              ${ctx.ART.renderClinicianSVG(s5.speaker || 'staff', mood)}
            </div>
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="ab-pill" style="background:rgba(245,158,11,0.18);border-color:rgba(245,158,11,0.5);color:#fde047;">
                  🩺 Ward Round Discussion
                </span>
                <strong style="font-size:14px;">${esc(s5.speakerName)}</strong>
              </div>
              <div style="font-size:12px;color:var(--ab-muted);margin-top:4px;">
                "ก่อนจบเคสนี้ ขอลองถามคำถามคลาสสิกตอนราวด์วอร์ดสักข้อนะครับ Extern!"
              </div>
            </div>
          </div>

          ${qs.map((q, qi) => {
            const ansIdx = wardState.s5Answers[qi];
            const answered = ansIdx != null;
            const picked = answered ? q.options[ansIdx] : null;
            return `
              <div class="ab-round-q">
                <div style="font-size:13.5px;font-weight:800;margin-bottom:8px;line-height:1.45;">
                  Q${qi + 1}: ${esc(q.q)}
                  ${q.isExternal ? `<span class="ab-pill ab-pill-ext" style="margin-left:6px;">นอกคณะ</span>` : ''}
                </div>
                <div class="ab-opt-list">
                  ${q.options.map((o, oi) => {
                    let cls = '';
                    if (answered) {
                      if (o.correct) cls = 'is-correct';
                      else if (oi === ansIdx && !o.correct) cls = 'is-wrong';
                    }
                    return `
                      <button type="button" class="ab-opt-btn ${cls}" data-s5-q="${qi}" data-s5-o="${oi}" ${answered ? 'disabled' : ''}>
                        <div style="font-weight:600;font-size:12.5px;">${esc(o.label)}</div>
                      </button>
                    `;
                  }).join('')}
                </div>
                ${answered && picked ? `
                  <div class="ab-fb-box ${picked.correct ? 'is-ok' : 'is-bad'}" style="margin-top:8px;">
                    <b>${picked.correct ? '✅ ตอบได้ดีมาก!' : '💡 เฉลยตอนราวด์:'}</b> ${esc(picked.feedback)}
                  </div>
                  <div class="ab-pearl-box">
                    <span>✨ <b>Take-home Pearl:</b> ${esc(q.pearl)}</span>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}

          ${allAnswered ? `
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-top:14px;padding-top:12px;border-top:1px solid var(--ab-border);">
              <div class="ab-pill-list">
                <span style="font-size:11.5px;color:var(--ab-muted);align-self:center;">อ้างอิงสไลด์คณะ:</span>
                ${srcs.map(s => `<a class="ab-pill ab-pill-src" href="${esc(s.url)}" target="_blank" rel="noopener">📄 ${esc(s.label)} ↗</a>`).join('')}
                ${c.externalNote ? `<span class="ab-pill ab-pill-ext">นอกคณะ: ${esc(c.externalNote)}</span>` : ''}
              </div>
              <button type="button" class="ab-next-btn" id="abFinishCase">🏆 สรุปผลเคส & รับ EXP →</button>
            </div>
          ` : ''}
        </div>
      `;
    }

    function renderSummary(c) {
      const sum = wardState.summaryData;
      const saved = ctx.DATA.loadState();
      const rank = ctx.DATA.getRank(saved.exp || 0);
      const wardCases = ctx.CASES_DB.casesInWard(c.wardId);
      const idx = wardCases.findIndex(x => x.id === c.id);
      const nextCase = idx >= 0 && idx + 1 < wardCases.length ? wardCases[idx + 1] : null;

      return `
        <div class="ab-summary-card">
          <div style="font-size:34px;color:#fde047;letter-spacing:4px;margin-bottom:4px;">
            ${'★'.repeat(sum.stars)}${'☆'.repeat(3 - sum.stars)}
          </div>
          <h2 style="margin:0;font-size:20px;font-weight:800;">ผ่านเคส ${esc(c.title)} แล้ว!</h2>
          <div style="font-size:12.5px;color:var(--ab-muted);margin-top:4px;">
            ความแม่นยำ ${sum.correctSteps}/5 ขั้น · Stewardship ${sum.stewardship}% · ยศปัจจุบัน: <b style="color:#fde047;">${esc(rank.title)} (${saved.exp} EXP)</b>
          </div>

          <div class="ab-exp-breakdown">
            <div><span>Base Case EXP</span><b>+${sum.baseExp}</b></div>
            <div><span>Star Bonus (${sum.stars}★)</span><b>+${sum.starBonus}</b></div>
            <div><span>Stewardship Bonus (${sum.stewardship}%)</span><b>+${sum.stewBonus}</b></div>
            <div><span>${sum.noPeekBonus ? '🧠 สั่งจากหัวเอง! (No-Peek)' : '📖 เปิดดู Quick Drawer'}</span><b>+${sum.noPeekBonus}</b></div>
            <div class="is-total"><span>${sum.isReplay ? 'EXP ที่ได้รับเพิ่ม (เล่นซ้ำ)' : 'รวม EXP ที่ได้รับ'}</span><b style="color:#fde047;">+${sum.expGain} EXP</b></div>
          </div>

          ${sum.masteryDrugs.length ? `
            <div class="ab-mastery-box">
              <div style="font-size:12px;font-weight:800;color:#fde047;margin-bottom:8px;">
                ⭐ สะสม Ward Mastery Star แล้ว! (ซิงก์กลับไปแสดงบนการ์ดยาใน Pokedrug)
              </div>
              <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
                ${sum.masteryDrugs.map(did => {
                  const d = ctx.DATA.byId(did);
                  if (!d) return '';
                  const cnt = (saved.drugMastery && saved.drugMastery[did]) || 1;
                  return `
                    <div class="ab-mastery-chip" data-ward-inspect-drug="${did}" title="คลิกดูใน Quick Drawer">
                      ${ctx.ART.renderDrugSVG(did, { isDark: true, cls: 'ab-svg-mini' })}
                      <div>
                        <div style="font-size:12px;font-weight:800;">${esc(d.name)}</div>
                        <div style="font-size:10.5px;color:#fde047;">🏥 ★${cnt} Ward Mastery</div>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          ` : ''}

          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:16px;">
            <button type="button" class="ab-chip" id="abBackToMap" style="padding:8px 14px;font-size:12.5px;">← กลับแผนที่วอร์ด</button>
            <button type="button" class="ab-chip" id="abReplayCase" style="padding:8px 14px;font-size:12.5px;">↻ เล่นเคสนี้ซ้ำ</button>
            ${nextCase ? `<button type="button" class="ab-next-btn" data-start-case="${nextCase.id}">เคสถัดไป: ${esc(nextCase.title)} →</button>` : ''}
          </div>
        </div>
      `;
    }

    function renderActiveCase() {
      const c = ctx.CASES_DB.caseById(wardState.activeCaseId);
      if (!c) return renderWardMap();
      const ward = ctx.CASES_DB.wardById(c.wardId);
      const steps = [
        { n: 1, label: '1. Organ' },
        { n: 2, label: '2. Organism' },
        { n: 3, label: '3. 3D Empiric' },
        { n: 4, label: '4. Day 3 C/S' },
        { n: 5, label: '5. Ward Round' }
      ];

      return `
        <div class="ab-case-topbar">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <button type="button" class="ab-chip" id="abBackToMap">← แผนที่วอร์ด</button>
            <span class="ab-pill" style="border-color:${ward ? ward.color : 'var(--ab-accent)'};color:${ward ? ward.color : 'var(--ab-accent)'};">${ward ? esc(ward.num) : ''}</span>
            <strong style="font-size:14.5px;">${esc(c.title)}</strong>
            ${c.sources.map(s => `<span class="ab-pill ab-pill-src" style="font-size:10px;">${esc(s)}</span>`).join('')}
            ${c.externalNote ? `<span class="ab-pill ab-pill-ext" style="font-size:10px;">นอกคณะ</span>` : ''}
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="ab-pill" style="font-size:11px;color:${wardState.stewardship >= 80 ? '#6ee7b7' : '#fda4af'};">
              🛡️ Stewardship: ${wardState.stewardship}%
            </span>
            <span class="ab-pill" style="font-size:11px;color:${wardState.peekedDrawer ? 'var(--ab-muted)' : '#fde047'};">
              ${wardState.peekedDrawer ? '📖 เปิดดู Quick Drawer แล้ว' : '🧠 สั่งจากหัวเอง! (+25 EXP)'}
            </span>
          </div>
        </div>

        <div class="ab-stepper">
          ${steps.map(st => `
            <div class="ab-step-pill ${wardState.step === st.n ? 'is-active' : (wardState.step > st.n ? 'is-done' : '')}">
              ${wardState.step > st.n ? '✓ ' : ''}${st.label}
            </div>
          `).join('')}
        </div>

        ${wardState.step <= 5 ? renderPatientChart(c) : ''}

        ${wardState.step === 1 ? renderStep1(c)
          : wardState.step === 2 ? renderStep2(c)
          : wardState.step === 3 ? renderStep3(c)
          : wardState.step === 4 ? renderStep4(c)
          : wardState.step === 5 ? renderStep5(c)
          : renderSummary(c)}
      `;
    }

    function render() {
      return wardState.activeCaseId ? renderActiveCase() : renderWardMap();
    }

    function bind(container) {
      const fpBtn = container.querySelector('#abFreePlayBtn');
      if (fpBtn) fpBtn.onclick = () => { wardState.freePlay = !wardState.freePlay; ctx.rerender(); };

      container.querySelectorAll('[data-select-ward]').forEach(b => {
        b.onclick = () => { wardState.activeWardId = b.dataset.selectWard; ctx.rerender(); };
      });
      container.querySelectorAll('[data-start-case]').forEach(b => {
        b.onclick = () => startCase(b.dataset.startCase);
      });

      const backBtn = container.querySelector('#abBackToMap');
      if (backBtn) backBtn.onclick = exitCase;

      const replayBtn = container.querySelector('#abReplayCase');
      if (replayBtn) replayBtn.onclick = () => startCase(wardState.activeCaseId);

      const toggleChart = container.querySelector('#abToggleChart');
      if (toggleChart) toggleChart.onclick = () => { wardState.chartCollapsed = !wardState.chartCollapsed; ctx.rerender(); };

      const wardAgar = container.querySelector('#abWardAgarToggle');
      if (wardAgar) wardAgar.onclick = () => { ctx.toggleAgar(); };

      // Drawer inspection from inside Ward case (marks peeked during steps 1-4)
      container.querySelectorAll('[data-ward-inspect-drug]').forEach(el => {
        el.onclick = e => {
          e.stopPropagation();
          markDrawerPeeked();
          ctx.openDrugInDrawer(el.dataset.wardInspectDrug);
        };
      });
      container.querySelectorAll('[data-ward-inspect-bug]').forEach(el => {
        el.onclick = e => {
          e.stopPropagation();
          markDrawerPeeked();
          ctx.openBugInDrawer(el.dataset.wardInspectBug);
        };
      });

      const c = wardState.activeCaseId ? ctx.CASES_DB.caseById(wardState.activeCaseId) : null;
      if (!c) return;

      // Step 1
      container.querySelectorAll('[data-s1-opt]').forEach(b => {
        b.onclick = () => {
          if (wardState.s1Done) return;
          wardState.s1Choice = b.dataset.s1Opt;
          const opt = c.step1.options.find(o => o.id === wardState.s1Choice);
          wardState.s1Correct = !!(opt && opt.correct);
          wardState.s1Done = true;
          ctx.rerender();
        };
      });

      // Step 2
      container.querySelectorAll('[data-s2-idx]').forEach(el => {
        el.onclick = () => {
          if (wardState.s2Done) return;
          const idx = Number(el.dataset.s2Idx);
          if (c.step2.multi) {
            const pos = wardState.s2Selected.indexOf(idx);
            if (pos >= 0) wardState.s2Selected.splice(pos, 1);
            else wardState.s2Selected.push(idx);
          } else {
            wardState.s2Selected = [idx];
          }
          ctx.rerender();
        };
      });
      const checkS2 = container.querySelector('#abCheckS2');
      if (checkS2) {
        checkS2.onclick = () => {
          const expected = c.step2.choices.map((ch, i) => ch.correct ? i : -1).filter(i => i >= 0);
          wardState.s2Correct = normSetKey(wardState.s2Selected) === normSetKey(expected);
          wardState.s2Done = true;
          ctx.rerender();
        };
      }

      // Step 3
      container.querySelectorAll('[data-s3-drug]').forEach(el => {
        el.onclick = () => {
          if (wardState.s3Done) return;
          const did = el.dataset.s3Drug;
          if (c.step3.allowCombo) {
            const pos = wardState.s3Drugs.indexOf(did);
            if (pos >= 0) wardState.s3Drugs.splice(pos, 1);
            else {
              if (wardState.s3Drugs.length >= 2) wardState.s3Drugs.shift();
              wardState.s3Drugs.push(did);
            }
          } else {
            wardState.s3Drugs = [did];
          }
          ctx.rerender();
        };
      });
      container.querySelectorAll('[data-s3-route]').forEach(b => {
        b.onclick = () => {
          if (wardState.s3Done) return;
          wardState.s3Route = b.dataset.s3Route;
          ctx.rerender();
        };
      });
      container.querySelectorAll('[data-s3-dose]').forEach(b => {
        b.onclick = () => {
          if (wardState.s3Done) return;
          wardState.s3Dose = b.dataset.s3Dose;
          ctx.rerender();
        };
      });
      const checkS3 = container.querySelector('#abCheckS3');
      if (checkS3) {
        checkS3.onclick = () => {
          const pickedKey = normSetKey(wardState.s3Drugs);
          const optHit = c.step3.optimalRegimens.some(reg => normSetKey(reg) === pickedKey);
          const accHit = (c.step3.acceptableRegimens || []).some(reg => normSetKey(reg) === pickedKey);
          const overbroad = wardState.s3Drugs.some(did => (c.step3.overbroadDrugs || []).indexOf(did) >= 0);
          const routeOk = wardState.s3Route === c.step3.correctRoute;
          const doseObj = c.step3.doseOptions.find(d => d.id === wardState.s3Dose);
          const doseOk = !!(doseObj && doseObj.correct);

          if (overbroad) wardState.stewardship = Math.max(40, wardState.stewardship - 20);
          else if (!optHit && !accHit) wardState.stewardship = Math.max(50, wardState.stewardship - 15);
          if (!routeOk) wardState.stewardship = Math.max(40, wardState.stewardship - 10);

          wardState.s3Result = {
            drugOk: optHit || accHit,
            routeOk,
            doseOk,
            overbroad
          };
          wardState.s3Done = true;
          ctx.rerender();
        };
      }

      // Step 4
      container.querySelectorAll('[data-s4-act]').forEach(b => {
        b.onclick = () => {
          if (wardState.s4Done) return;
          wardState.s4Action = b.dataset.s4Act;
          ctx.rerender();
        };
      });
      container.querySelectorAll('[data-s4-dur]').forEach(b => {
        b.onclick = () => {
          if (wardState.s4Done) return;
          wardState.s4Duration = b.dataset.s4Dur;
          ctx.rerender();
        };
      });
      const checkS4 = container.querySelector('#abCheckS4');
      if (checkS4) {
        checkS4.onclick = () => {
          const actObj = c.step4.actionOptions.find(o => o.id === wardState.s4Action);
          const durObj = c.step4.durationOptions.find(d => d.id === wardState.s4Duration);
          const actOk = !!(actObj && actObj.correct);
          const durOk = !!(durObj && durObj.correct);
          if (!actOk) wardState.stewardship = Math.max(40, wardState.stewardship - 15);
          wardState.s4Correct = actOk && durOk;
          wardState.s4Done = true;
          ctx.rerender();
        };
      }

      // Step 5
      container.querySelectorAll('[data-s5-q]').forEach(b => {
        b.onclick = () => {
          const qi = Number(b.dataset.s5Q);
          const oi = Number(b.dataset.s5O);
          if (wardState.s5Answers[qi] != null) return;
          wardState.s5Answers[qi] = oi;
          ctx.rerender();
        };
      });

      const nextBtn = container.querySelector('#abNextStep');
      if (nextBtn) {
        nextBtn.onclick = () => {
          wardState.step = Math.min(5, wardState.step + 1);
          ctx.rerender();
        };
      }

      const finishBtn = container.querySelector('#abFinishCase');
      if (finishBtn) finishBtn.onclick = () => finalizeCase(c);
    }

    return {
      render,
      bind,
      markDrawerPeeked,
      isInActiveCase: () => !!wardState.activeCaseId
    };
  }

  window.ANTIBIOTIE_WARD = {
    createWardController
  };
})();
