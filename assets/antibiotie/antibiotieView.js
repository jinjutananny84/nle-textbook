/* Antibiotie — Phase 1 Main View (Coverage Map, Spectrum Ladder, 5-Target Cell & Quick Drawer)
 * MacBook 15" First · Integrated with Pokedrug (#/pharmamon)
 */
(function () {
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderAntibiotiePage(container, opts) {
    opts = opts || {};
    const DATA = window.ANTIBIOTIE_DATA;
    const ART = window.ANTIBIOTIE_ART;
    if (!DATA || !ART) {
      container.innerHTML = '<p style="padding:20px;">กำลังโหลดข้อมูล Antibiotie…</p>';
      return;
    }

    const saved = DATA.loadState();
    const state = {
      mode: opts.mode || 'map',            // 'map' | 'ward' | 'battle'
      subtab: opts.subtab || 'matrix',     // 'matrix' | 'ladder' | 'cell' | 'syndromes'
      tier: 'starter',                     // 'starter' | 'all'
      targetFilter: 'all',
      search: '',
      selectedDrug: opts.drug || 'ceftriaxone',
      selectedBug: opts.bug || 'strep',
      drawerTab: opts.bug ? 'bug' : 'drug', // 'drug' | 'bug' | 'compare'
      drawerOpen: typeof window !== 'undefined' ? window.innerWidth > 1120 : true,
      compareIds: ['ceftriaxone', 'pip_tazo', 'meropenem'],
      ladderId: 'betalactam',
      ladderStepIdx: 3,
      cellTarget: 'cellwall',
      showAgar: saved.showAgar !== false,
      highlightBug: ''
    };

    // If opened with a Pokedrug ID (from Pokedrug cross-link), resolve to Antibiotie drug ID
    if (opts.drug && !DATA.byId(opts.drug)) {
      const mapped = DATA.DRUGS.find(d => d.pokedrugId === opts.drug);
      if (mapped) {
        state.selectedDrug = mapped.id;
        if (!mapped.starter) state.tier = 'all';
      }
    }

    function persistAgar() {
      const s = DATA.loadState();
      s.showAgar = state.showAgar;
      DATA.saveState(s);
    }

    const wardCtrl = (window.ANTIBIOTIE_WARD && window.ANTIBIOTIE_CASES)
      ? window.ANTIBIOTIE_WARD.createWardController({
          DATA,
          ART,
          CASES_DB: window.ANTIBIOTIE_CASES,
          getShowAgar: () => state.showAgar,
          toggleAgar: () => { state.showAgar = !state.showAgar; persistAgar(); render(); },
          openDrugInDrawer: drugId => {
            state.selectedDrug = drugId;
            state.drawerTab = 'drug';
            state.drawerOpen = true;
            render();
          },
          openBugInDrawer: bugId => {
            state.selectedBug = bugId;
            state.drawerTab = 'bug';
            state.drawerOpen = true;
            render();
          },
          rerender: () => render()
        })
      : null;

    const battleCtrl = window.ANTIBIOTIE_BATTLE
      ? window.ANTIBIOTIE_BATTLE.createBattleController({
          DATA,
          ART,
          getShowAgar: () => state.showAgar,
          toggleAgar: () => { state.showAgar = !state.showAgar; persistAgar(); render(); },
          openDrugInDrawer: drugId => {
            state.selectedDrug = drugId;
            state.drawerTab = 'drug';
            state.drawerOpen = true;
            render();
          },
          openBugInDrawer: bugId => {
            state.selectedBug = bugId;
            state.drawerTab = 'bug';
            state.drawerOpen = true;
            render();
          },
          rerender: () => render()
        })
      : null;

    function filteredDrugs() {
      const q = state.search.trim().toLowerCase();
      return DATA.DRUGS.filter(d => {
        if (state.tier === 'starter' && !d.starter) return false;
        if (state.targetFilter !== 'all' && d.targetGroup !== state.targetFilter) return false;
        if (q) {
          const hay = (d.name + ' ' + d.fullName + ' ' + d.class_ + ' ' + d.subclass + ' ' + d.key_uses.join(' ')).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });
    }

    function renderMatrix() {
      const drugs = filteredDrugs();
      const bugs = DATA.BUGS;
      const groups = DATA.TARGETS.filter(t => drugs.some(d => d.targetGroup === t.id));

      return `
        <div class="ab-toolbar">
          <div class="ab-filter-row">
            <button class="ab-chip ${state.tier === 'starter' ? 'is-active' : ''}" data-tier="starter">⭐ ยาหลักบนวอร์ด (${DATA.DRUGS.filter(d => d.starter).length})</button>
            <button class="ab-chip ${state.tier === 'all' ? 'is-active' : ''}" data-tier="all">ครบทุกตัว (${DATA.DRUGS.length})</button>
            <span style="color:var(--ab-muted);font-size:11px;margin:0 4px;">|</span>
            <button class="ab-chip ${state.targetFilter === 'all' ? 'is-active' : ''}" data-tfilter="all">ทุกกลุ่ม</button>
            ${DATA.TARGETS.map(t => `
              <button class="ab-chip ${state.targetFilter === t.id ? 'is-active' : ''}" data-tfilter="${t.id}">${esc(t.short || t.name)}</button>
            `).join('')}
          </div>
          <div class="ab-filter-row">
            <input type="search" class="ab-search" id="abSearch" placeholder="ค้นหายา / โรค เช่น CAP, MRSA..." value="${esc(state.search)}" />
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;font-size:11.5px;color:var(--ab-muted);margin-bottom:8px;flex-wrap:wrap;gap:6px;">
          <div>คลิก <b>หัวคอลัมน์เชื้อ</b> เพื่อกรองยา + ดู Agar Plate · คลิก <b>แถวยา</b> เพื่อดู Pokedrug Card · ติ๊กกล่องเพื่อ <b>เทียบ 2–3 ยา</b></div>
          <div style="display:flex;gap:10px;align-items:center;">
            <span><span class="ab-dot ab-dot-2" style="width:16px;height:16px;font-size:9px;">✓</span> ครอบดี</span>
            <span><span class="ab-dot ab-dot-1" style="width:16px;height:16px;font-size:9px;">◐</span> บางส่วน</span>
            ${state.highlightBug ? `<button class="ab-chip is-active" id="abClearBugHi">ล้างการกรองเชื้อ: ${esc(DATA.bugById(state.highlightBug).short)} ✕</button>` : ''}
          </div>
        </div>

        <div class="ab-matrix-scroll">
          <table class="ab-matrix">
            <thead>
              <tr>
                <th class="ab-col-drug">ตัวยา (Route)</th>
                ${bugs.map(b => `
                  <th class="ab-bug-th ${state.highlightBug === b.id ? 'is-selected' : ''}" data-bug-col="${b.id}" title="${esc(b.name + ' — ' + b.sub)}">
                    ${ART.renderBugMiniSVG(b.id)}
                    <span class="ab-bug-th-name"><span class="ab-gram-dot" style="background:${b.gramColor}"></span>${esc(b.short)}</span>
                  </th>
                `).join('')}
              </tr>
            </thead>
            <tbody>
              ${groups.map(g => {
                const gDrugs = drugs.filter(d => d.targetGroup === g.id);
                return `
                  <tr class="ab-group-row">
                    <td colspan="${bugs.length + 1}" style="border-left:4px solid ${g.color};color:${g.color};">
                      ${esc(g.name)} — <span style="color:var(--ab-muted);font-weight:500;">${esc(g.th)}</span>
                    </td>
                  </tr>
                  ${gDrugs.map(d => {
                    const isSel = state.selectedDrug === d.id;
                    const isDim = state.highlightBug && (!d.coverage || !d.coverage[state.highlightBug]);
                    const isCmp = state.compareIds.indexOf(d.id) >= 0;
                    return `
                      <tr class="ab-drug-row ${isSel ? 'is-selected' : ''} ${isDim ? 'is-dimmed' : ''}" data-drug-row="${d.id}">
                        <td class="ab-drug-cell" style="border-left:3px solid ${g.color};">
                          <input type="checkbox" class="ab-cmp-cb" data-cmp="${d.id}" ${isCmp ? 'checked' : ''} title="ติ๊กเพื่อเทียบยา" />
                          <span class="ab-drug-name">${esc(d.name)}</span>
                          <span class="ab-route-tag">${esc(d.route.split(' ')[0])}</span>
                        </td>
                        ${bugs.map(b => {
                          const v = (d.coverage && d.coverage[b.id]) || 0;
                          const sym = v === 2 ? '✓' : v === 1 ? '◐' : '·';
                          return `
                            <td class="ab-cov-cell ${state.highlightBug === b.id ? 'is-col-hi' : ''}">
                              <span class="ab-dot ab-dot-${v}">${sym}</span>
                            </td>
                          `;
                        }).join('')}
                      </tr>
                    `;
                  }).join('')}
                `;
              }).join('')}
              ${drugs.length === 0 ? `<tr><td colspan="${bugs.length + 1}" style="padding:24px;text-align:center;color:var(--ab-muted);">ไม่พบตัวยาที่ตรงกับคำค้นหา</td></tr>` : ''}
            </tbody>
          </table>
        </div>
      `;
    }

    function renderLadder() {
      const ladder = DATA.LADDERS.find(l => l.id === state.ladderId) || DATA.LADDERS[0];
      const idx = Math.min(state.ladderStepIdx, ladder.steps.length - 1);
      const curStep = ladder.steps[idx];
      const prevStep = idx > 0 ? ladder.steps[idx - 1] : null;
      const curDrug = DATA.byId(curStep.drugId);
      const prevDrug = prevStep ? DATA.byId(prevStep.drugId) : null;

      const unlockedBugs = DATA.BUGS.filter(b => {
        const curV = (curDrug && curDrug.coverage[b.id]) || 0;
        const prevV = prevDrug ? ((prevDrug.coverage[b.id]) || 0) : 0;
        return curV > prevV;
      });
      const coveredBugs = DATA.BUGS.filter(b => curDrug && curDrug.coverage[b.id] === 2);

      return `
        <div class="ab-toolbar">
          <div class="ab-filter-row">
            ${DATA.LADDERS.map(l => `
              <button class="ab-chip ${state.ladderId === l.id ? 'is-active' : ''}" data-ladder="${l.id}">${esc(l.title.split(' (')[0])}</button>
            `).join('')}
          </div>
          <span style="font-size:12px;color:var(--ab-muted);">${esc(ladder.subtitle)}</span>
        </div>

        <div class="ab-ladder-grid">
          ${ladder.steps.map((st, i) => {
            const d = DATA.byId(st.drugId);
            return `
              <div class="ab-ladder-step ${i === idx ? 'is-active' : ''}" data-lstep="${i}">
                <div class="ab-ladder-num">ขั้นที่ ${i + 1}</div>
                <div class="ab-ladder-svg">${ART.renderDrugSVG(st.drugId, { cls: 'ab-ladder-svg', isDark: true })}</div>
                <div style="font-size:12.5px;font-weight:800;">${esc(d ? d.name : st.drugId)}</div>
                <div style="font-size:10.5px;color:var(--ab-muted);">${esc(d ? d.subclass : '')}</div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="ab-ladder-detail">
          <div class="ab-gain-box">
            <div style="font-weight:800;color:#6ee7b7;margin-bottom:6px;">
              ✨ ขั้นที่ ${idx + 1}: ${esc(curDrug ? curDrug.name : '')}
            </div>
            <div style="margin-bottom:8px;">${esc(curStep.note)}</div>
            <div style="font-size:11px;font-weight:700;color:var(--ab-muted);margin-bottom:4px;">
              ${prevDrug ? `เชื้อที่ปลดล็อกเพิ่มจาก ${esc(prevDrug.name)}:` : 'เชื้อหลักที่ครอบได้ในขั้นเริ่มต้น:'}
            </div>
            <div class="ab-pill-list">
              ${(unlockedBugs.length ? unlockedBugs : coveredBugs).map(b => `
                <span class="ab-pill ab-pill-good" data-open-bug="${b.id}">+ ${esc(b.short)}</span>
              `).join('')}
            </div>
          </div>

          <div class="ab-blind-box">
            <div style="font-weight:800;color:#fda4af;margin-bottom:6px;">⚠️ ช่องโหว่สำคัญ (Blind Spots)</div>
            <div style="margin-bottom:8px;">${esc(curStep.blind)}</div>
            <div style="font-size:11px;font-weight:700;color:var(--ab-muted);margin-bottom:4px;">ครอบดีทั้งหมด (${coveredBugs.length} กลุ่ม):</div>
            <div class="ab-pill-list">
              ${coveredBugs.map(b => `<span class="ab-pill" data-open-bug="${b.id}" style="cursor:pointer;">${esc(b.short)}</span>`).join('')}
            </div>
          </div>
        </div>
      `;
    }

    function renderCellTab() {
      const target = DATA.TARGETS.find(t => t.id === state.cellTarget) || DATA.TARGETS[0];
      const drugs = DATA.DRUGS.filter(d => d.targetGroup === target.id);
      return `
        <div class="ab-cell-layout">
          <div class="ab-cell-stage">
            <div style="font-size:12px;color:var(--ab-muted);margin-bottom:8px;">คลิกที่ <b>5 เป้าหมายบนเซลล์แบคทีเรีย</b> เพื่อดูกลุ่มยาที่ออกฤทธิ์ตรงจุดนั้น:</div>
            ${ART.renderCellDiagramSVG(state.cellTarget)}
          </div>
          <div>
            <div style="background:var(--ab-bg);border:1px solid ${target.color};border-radius:14px;padding:14px;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <h3 style="margin:0;font-size:16px;color:${target.color};">${esc(target.name)}</h3>
                <span class="ab-pill">${esc(target.mode)}</span>
              </div>
              <div style="font-size:12.5px;font-weight:700;margin:4px 0 6px;">${esc(target.th)}</div>
              <p style="margin:0;font-size:12.5px;color:var(--ab-muted);line-height:1.5;">${esc(target.desc)}</p>
            </div>

            <div class="ab-sec-title">ตัวยาในกลุ่มนี้ (${drugs.length} ตัว) — คลิกเพื่อดู Pokedrug Card</div>
            <div class="ab-target-drugs">
              ${drugs.map(d => `
                <div class="ab-mini-drug-card" data-open-drug="${d.id}">
                  ${ART.renderDrugSVG(d.id, { isDark: true })}
                  <div style="font-size:12px;font-weight:700;margin-top:4px;">${esc(d.name)}</div>
                  <div style="font-size:10px;color:var(--ab-muted);">${esc(d.route)}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    function renderSyndromesTab() {
      return `
        <div style="font-size:12px;color:var(--ab-muted);margin-bottom:10px;">
          สรุป <b>Empirical Therapy ตามโรค (25 Syndromes)</b> จากสไลด์คณะ MDCU (A1–A7) — อ้างอิงคู่กับโหมด Ward Sim RPG และ Bug Battle
        </div>
        <div class="ab-syn-grid">
          ${DATA.SYNDROMES.map(s => `
            <div class="ab-syn-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                <h4>${esc(s.site)}</h4>
                <span class="ab-pill ab-pill-src" style="font-size:10px;">${esc(s.src)}</span>
              </div>
              <div style="font-size:11.5px;color:#c4b5fd;margin-bottom:6px;">🦠 ${esc(s.bugs.join(' · '))}</div>
              <div style="font-size:12px;"><b>Empiric:</b> ${esc(s.empiric.join(' / '))}</div>
              ${s.alt && s.alt.length ? `<div style="font-size:11.5px;color:var(--ab-muted);margin-top:3px;"><b>Alt / หมายเหตุ:</b> ${esc(s.alt.join(' · '))}</div>` : ''}
            </div>
          `).join('')}
        </div>
      `;
    }

    function renderWardPreview() {
      const wards = [
        { num: 'Ward 1', name: 'OPD & Respiratory (A1)', cases: 'Strep pharyngitis, ABRS, CAP OPD/IPD, MRMP' },
        { num: 'Ward 2', name: 'Urinary & GI (A2, A3)', cases: 'Cystitis, Pyelo, ESBL UTI, Lobar nephronia, C. diff, Liver abscess' },
        { num: 'Ward 3', name: 'Skin & STD Clinic (A4, A5)', cases: 'Cellulitis, MRSA, Animal bite, TSS, Melioidosis, Syphilis, GC' },
        { num: 'Ward 4', name: 'Systemic & Tropical (A6)', cases: 'Typhoid, Scrub/Murine typhus, Leptospirosis, Actinomycosis' },
        { num: 'Ward 5', name: 'ICU & Immunocompromised Boss (A6, A7)', cases: 'Sepsis, Febrile Neutropenia, CRAB, PCP, Cryptococcus, Aspergillus' }
      ];
      return `
        <div class="ab-preview-box">
          <div style="font-size:32px;margin-bottom:6px;">🏥</div>
          <h2 style="margin:0 0 6px;font-size:18px;">Ward Sim RPG — Extern ปี 4 (Phase 2)</h2>
          <p style="margin:0 auto;max-width:580px;font-size:13px;color:var(--ab-muted);line-height:1.55;">
            เตรียมโครงสร้างฐานข้อมูล + ระบบ EXP/Mastery + Quick Drawer ไว้พร้อมแล้ว! ใน Phase 2 จะเปิดให้รับเคสจริงจากสไลด์คณะทีละขั้นตามกรอบ <b>3O + 3D</b> (Organ → Organism → Empirical Drug → Day 3 Culture De-escalate/PO Switch → อาจารย์ถาม Discuss ท้ายเคส)
          </p>
          <div class="ab-ward-preview-grid">
            ${wards.map(w => `
              <div class="ab-ward-card">
                <div style="font-size:11px;font-weight:800;color:var(--ab-accent);">${w.num}</div>
                <div style="font-size:13px;font-weight:700;margin:2px 0 4px;">${w.name}</div>
                <div style="font-size:11.5px;color:var(--ab-muted);line-height:1.4;">${w.cases}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    function renderBattlePreview() {
      return `
        <div class="ab-preview-box">
          <div style="font-size:32px;margin-bottom:6px;">⚔️</div>
          <h2 style="margin:0 0 6px;font-size:18px;">Bug Battle & Culture Follow-up (Phase 3)</h2>
          <p style="margin:0 auto;max-width:560px;font-size:13px;color:var(--ab-muted);line-height:1.55;">
            มินิเกมยิงเชื้อ 1–2 นาที พร้อมระบบ <b>Stewardship Score</b> (ถ้ายิงกว้างเกินจำเป็นเสียแต้ม!) + แอนิเมชันยาสะท้อนโล่ PBP2a/ESBL และมินิเกม <b>"Culture กลับมาแล้ว ทำไงต่อ?"</b> จากคาบ UTI อ.นพดล
          </p>
        </div>
      `;
    }

    function renderDrawer() {
      let body = '';
      if (state.drawerTab === 'drug') {
        const d = DATA.byId(state.selectedDrug) || DATA.DRUGS[0];
        const pm = DATA.getPokedrugEntry(d.id);
        const cov2 = DATA.BUGS.filter(b => d.coverage && d.coverage[b.id] === 2);
        const cov1 = DATA.BUGS.filter(b => d.coverage && d.coverage[b.id] === 1);
        const srcs = (d.sources || []).map(k => DATA.SOURCES[k]).filter(Boolean);
        const curSaved = DATA.loadState();
        const masteryStars = (curSaved.drugMastery && curSaved.drugMastery[d.id]) || 0;

        body = `
          <div class="ab-art-stage">
            <span class="ab-badge-tl">${esc(d.class_)} · ${esc(d.route)}</span>
            ${masteryStars ? `<span class="ab-mastery-tr" title="สะสมจากโหมด Ward Sim RPG">🏥 ★${masteryStars}</span>` : ''}
            ${ART.renderDrugSVG(d.id, { isDark: true, cls: 'ab-svg-md' })}
          </div>
          <div style="display:flex;align-items:baseline;justify-content:space-between;gap:6px;">
            <h3 style="margin:0;font-size:16px;font-weight:800;">${esc(d.fullName || d.name)}</h3>
            ${d.nlem ? `<span class="ab-pill" style="font-size:10px;">NLEM: ${esc(d.nlem)}</span>` : ''}
          </div>
          <div style="font-size:12px;color:var(--ab-muted);margin-top:2px;">${esc(d.subclass || d.class_)} · ${esc(d.mechanism)}</div>
          ${d.pkpd ? `<div style="font-size:11.5px;color:#7dd3fc;margin-top:4px;">⏱ PK/PD: ${esc(d.pkpd)}</div>` : ''}

          <div class="ab-sec-title">ครอบเชื้อได้ดี (${cov2.length})</div>
          <div class="ab-pill-list">
            ${cov2.length ? cov2.map(b => `<span class="ab-pill ab-pill-good" data-open-bug="${b.id}">${esc(b.short)}</span>`).join('') : '<span style="font-size:11.5px;color:var(--ab-muted);">— (ยาเฉพาะเชื้อรา/ไวรัส/พยาธิ)</span>'}
            ${cov1.map(b => `<span class="ab-pill" data-open-bug="${b.id}" style="cursor:pointer;opacity:0.85;">◐ ${esc(b.short)}</span>`).join('')}
          </div>

          <div class="ab-sec-title">ข้อบ่งใช้หลักบนวอร์ด</div>
          <ul style="margin:0;padding-left:16px;font-size:12px;line-height:1.5;color:var(--ab-text);">
            ${d.key_uses.map(u => `<li>${esc(u)}</li>`).join('')}
          </ul>

          <div class="ab-sec-title">ADR & ข้อควรระวัง ${pm ? '(ซิงก์จาก Pokedrug)' : ''}</div>
          <div class="ab-pill-list">
            ${d.adr.map(a => `<span class="ab-pill ab-pill-warn">${esc(a)}</span>`).join('')}
          </div>
          ${d.notes ? `<div style="font-size:11.5px;color:#fde68a;margin-top:6px;background:rgba(251,191,36,0.1);padding:7px 9px;border-radius:8px;">💡 ${esc(d.notes)}</div>` : ''}
          ${pm && pm.pearls ? `<div style="font-size:11.5px;color:#c4b5fd;margin-top:6px;background:rgba(167,139,250,0.1);padding:7px 9px;border-radius:8px;">✨ Pokedrug Pearl: ${esc(pm.pearls)}</div>` : ''}

          ${srcs.length ? `
            <div class="ab-sec-title">อ้างอิงสไลด์คณะ MDCU</div>
            <div class="ab-pill-list">
              ${srcs.map(s => `<a class="ab-pill ab-pill-src" href="${esc(s.url)}" target="_blank" rel="noopener">📄 ${esc(s.code)}</a>`).join('')}
            </div>
          ` : ''}

          ${d.pokedrugId ? `
            <button class="ab-pokedrug-btn" id="abOpenPokedrug" data-pm-id="${esc(d.pokedrugId)}">
              ✨ เปิดการ์ดเต็มใน Pokedrug ↗
            </button>
          ` : ''}
        `;
      } else if (state.drawerTab === 'bug') {
        const b = DATA.bugById(state.selectedBug) || DATA.BUGS[0];
        const goodDrugs = DATA.DRUGS.filter(d => d.coverage && d.coverage[b.id] === 2);
        body = `
          <div class="ab-art-stage">
            <span class="ab-badge-tl" style="border-color:${b.gramColor};">${esc(b.gram)}</span>
            <button type="button" class="ab-agar-toggle ${state.showAgar ? 'is-on' : ''}" id="abAgarToggle" title="เปิด/ปิดจานเพาะเชื้อด้านหลัง">
              🧫 Agar: ${state.showAgar ? 'ON' : 'OFF'}
            </button>
            ${ART.renderBugSVG(b.id, { isDark: true, showAgar: state.showAgar, cls: 'ab-svg-md' })}
          </div>
          <h3 style="margin:0;font-size:16px;font-weight:800;">${esc(b.name)}</h3>
          <div style="font-size:12px;color:var(--ab-muted);margin-top:2px;">${esc(b.sub)}</div>
          <div style="font-size:11.5px;margin-top:6px;">🔬 <b>ลักษณะ:</b> ${esc(b.morphology)}</div>

          <div class="ab-sec-title">🧫 ลักษณะบนจานเพาะเชื้อ (Agar Plate)</div>
          <div style="font-size:12px;background:var(--ab-bg);border:1px solid var(--ab-border);border-radius:10px;padding:8px 10px;line-height:1.45;">
            <div style="font-weight:700;color:${b.accent};margin-bottom:2px;">${esc(b.agarTitle)}</div>
            <div style="color:var(--ab-muted);">${esc(b.agarDesc)}</div>
          </div>

          <div class="ab-sec-title">🛡️ กลไกดื้อยา & จุดจำคลินิก</div>
          <div style="font-size:12px;color:#fda4af;background:rgba(244,63,94,0.1);border-radius:10px;padding:8px 10px;line-height:1.45;">
            ${esc(b.resistance)}
          </div>

          <div class="ab-sec-title">💊 ยาที่ครอบเชื้อนี้ได้ดี (${goodDrugs.length} ตัว)</div>
          <div class="ab-pill-list">
            ${goodDrugs.map(d => `<span class="ab-pill ab-pill-good" data-open-drug="${d.id}">${esc(d.name)}</span>`).join('')}
          </div>

          <div class="ab-sec-title">🏥 โรคที่พบบ่อย</div>
          <div class="ab-pill-list">
            ${b.syndromes.map(s => `<span class="ab-pill">${esc(s)}</span>`).join('')}
          </div>
        `;
      } else {
        const cmpDrugs = state.compareIds.map(id => DATA.byId(id)).filter(Boolean);
        body = cmpDrugs.length === 0
          ? `<div style="padding:24px;text-align:center;color:var(--ab-muted);font-size:12.5px;">ติ๊กกล่องหน้าชื่อยาในตาราง 2–3 ตัวเพื่อเทียบความต่างของสเปกตรัม</div>`
          : `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span style="font-size:12px;font-weight:700;">เทียบ ${cmpDrugs.length} ตัวยา</span>
              <button class="ab-chip" id="abClearCmp">ล้างทั้งหมด</button>
            </div>
            <div style="overflow-x:auto;">
              <table class="ab-matrix" style="font-size:11px;">
                <thead>
                  <tr>
                    <th style="text-align:left;padding:6px;">เชื้อ</th>
                    ${cmpDrugs.map(d => `<th style="padding:6px;">${esc(d.name)}</th>`).join('')}
                  </tr>
                </thead>
                <tbody>
                  ${DATA.BUGS.map(b => {
                    const vals = cmpDrugs.map(d => (d.coverage && d.coverage[b.id]) || 0);
                    const diff = new Set(vals).size > 1;
                    return `
                      <tr style="${diff ? 'background:rgba(249,115,22,0.12);' : ''}">
                        <td style="padding:5px 6px;font-weight:${diff ? '800' : '500'};">${esc(b.short)}</td>
                        ${vals.map(v => `<td style="text-align:center;padding:4px;"><span class="ab-dot ab-dot-${v}" style="width:18px;height:18px;font-size:10px;">${v === 2 ? '✓' : v === 1 ? '◐' : '·'}</span></td>`).join('')}
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
            <div style="font-size:11px;color:var(--ab-muted);margin-top:8px;">แถวสีส้ม = จุดที่ตัวยาเหล่านี้ครอบเชื้อต่างกัน</div>
          `;
      }

      return `
        <aside class="ab-drawer">
          <div class="ab-drawer-tabs">
            <button class="ab-drawer-tab ${state.drawerTab === 'drug' ? 'is-active' : ''}" data-dtab="drug">💊 ยา</button>
            <button class="ab-drawer-tab ${state.drawerTab === 'bug' ? 'is-active' : ''}" data-dtab="bug">🦠 เชื้อ & Agar</button>
            <button class="ab-drawer-tab ${state.drawerTab === 'compare' ? 'is-active' : ''}" data-dtab="compare">⚖️ เทียบ (${state.compareIds.length})</button>
          </div>
          ${body}
        </aside>
      `;
    }

    function render() {
      const curState = DATA.loadState();
      const rank = DATA.getRank(curState.exp || 0);
      let mainBody = '';

      if (state.mode === 'map') {
        mainBody = `
          <div class="ab-subtabs">
            <div class="ab-subtab-group">
              <button class="ab-subtab ${state.subtab === 'matrix' ? 'is-active' : ''}" data-subtab="matrix">📊 Coverage Matrix</button>
              <button class="ab-subtab ${state.subtab === 'ladder' ? 'is-active' : ''}" data-subtab="ladder">🪜 Spectrum Ladder</button>
              <button class="ab-subtab ${state.subtab === 'cell' ? 'is-active' : ''}" data-subtab="cell">🧬 5 เป้าหมาย (Cell)</button>
              <button class="ab-subtab ${state.subtab === 'syndromes' ? 'is-active' : ''}" data-subtab="syndromes">📋 Empirical 25 โรค</button>
            </div>
          </div>
          ${state.subtab === 'matrix' ? renderMatrix()
            : state.subtab === 'ladder' ? renderLadder()
            : state.subtab === 'cell' ? renderCellTab()
            : renderSyndromesTab()}
        `;
      } else if (state.mode === 'ward') {
        mainBody = wardCtrl ? wardCtrl.render() : renderWardPreview();
      } else {
        mainBody = battleCtrl ? battleCtrl.render() : renderBattlePreview();
      }

      const doneCasesCount = Object.keys(curState.completedCases || {}).length;
      const totalWardCases = window.ANTIBIOTIE_CASES ? window.ANTIBIOTIE_CASES.CASES.length : 35;

      container.innerHTML = `
        <div class="ab-wrap">
          <header class="ab-header">
            <div class="ab-brand">
              <div class="ab-brand-badge" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26"><circle cx="12" cy="12.2" r="9.4" fill="#991b1b" stroke="#fda4af" stroke-width="0.9"/><ellipse cx="12" cy="12.4" rx="7" ry="5.5" fill="#65a30d" opacity="0.72"/><circle cx="16.8" cy="7.4" r="1.8" fill="#f8fafc"/><ellipse cx="12" cy="12.6" rx="6.6" ry="4" fill="#e9d5ff" opacity="0.38"/><circle cx="9.2" cy="12.6" r="3" fill="#8b5cf6"/><circle cx="14.8" cy="12.6" r="3" fill="#a78bfa"/><circle cx="8.7" cy="12.3" r="0.8" fill="#0f172a"/><circle cx="15.3" cy="12.3" r="0.8" fill="#0f172a"/></svg>
              </div>
              <div>
                <h1>Antibiotie</h1>
                <small>ATB Studio & Ward Sim · เนื้อหาคณะ MDCU (A1–A7, B1–B2)</small>
              </div>
            </div>

            <div class="ab-mode-tabs">
              <button class="ab-mode-btn ${state.mode === 'map' ? 'is-active' : ''}" data-mode="map">🗺️ Coverage Map</button>
              <button class="ab-mode-btn ${state.mode === 'ward' ? 'is-active' : ''}" data-mode="ward">🏥 Ward Sim RPG <span class="ab-phase-tag">${doneCasesCount}/${totalWardCases}</span></button>
              <button class="ab-mode-btn ${state.mode === 'battle' ? 'is-active' : ''}" data-mode="battle">⚔️ Bug Battle</button>
            </div>

            <div class="ab-header-right">
              <span class="ab-rank-pill">⭐ ${esc(rank.title)} · ${curState.exp || 0} EXP</span>
              <button class="ab-icon-btn" id="abToggleDrawer">${state.drawerOpen ? 'พับแถบขวา ⇥' : '⇤ เปิดแถบข้อมูล'}</button>
            </div>
          </header>

          <div class="ab-studio ${state.drawerOpen ? '' : 'drawer-collapsed'}">
            <main class="ab-stage">${mainBody}</main>
            ${renderDrawer()}
          </div>
        </div>
      `;

      bindEvents();
    }

    function bindEvents() {
      container.querySelectorAll('[data-mode]').forEach(b => {
        b.onclick = () => {
          if (battleCtrl && b.dataset.mode !== 'battle') battleCtrl.destroy();
          state.mode = b.dataset.mode;
          render();
        };
      });
      container.querySelectorAll('[data-subtab]').forEach(b => {
        b.onclick = () => { state.subtab = b.dataset.subtab; render(); };
      });
      container.querySelectorAll('[data-tier]').forEach(b => {
        b.onclick = () => { state.tier = b.dataset.tier; render(); };
      });
      container.querySelectorAll('[data-tfilter]').forEach(b => {
        b.onclick = () => { state.targetFilter = b.dataset.tfilter; render(); };
      });
      const searchEl = container.querySelector('#abSearch');
      if (searchEl) {
        searchEl.oninput = e => {
          state.search = e.target.value;
          const pos = e.target.selectionStart;
          render();
          const next = container.querySelector('#abSearch');
          if (next) { next.focus(); next.setSelectionRange(pos, pos); }
        };
      }
      container.querySelectorAll('[data-bug-col]').forEach(th => {
        th.onclick = () => {
          const bid = th.dataset.bugCol;
          state.highlightBug = state.highlightBug === bid ? '' : bid;
          state.selectedBug = bid;
          state.drawerTab = 'bug';
          state.drawerOpen = true;
          render();
        };
      });
      const clrHi = container.querySelector('#abClearBugHi');
      if (clrHi) clrHi.onclick = () => { state.highlightBug = ''; render(); };

      container.querySelectorAll('[data-drug-row]').forEach(tr => {
        tr.onclick = e => {
          if (e.target && e.target.classList.contains('ab-cmp-cb')) return;
          state.selectedDrug = tr.dataset.drugRow;
          state.drawerTab = 'drug';
          state.drawerOpen = true;
          render();
        };
      });
      container.querySelectorAll('.ab-cmp-cb').forEach(cb => {
        cb.onclick = e => {
          e.stopPropagation();
          const id = cb.dataset.cmp;
          const i = state.compareIds.indexOf(id);
          if (i >= 0) state.compareIds.splice(i, 1);
          else {
            if (state.compareIds.length >= 3) state.compareIds.shift();
            state.compareIds.push(id);
          }
          render();
        };
      });
      container.querySelectorAll('[data-dtab]').forEach(b => {
        b.onclick = () => {
          if (state.mode === 'ward' && wardCtrl) wardCtrl.markDrawerPeeked();
          state.drawerTab = b.dataset.dtab;
          render();
        };
      });
      container.querySelectorAll('[data-open-bug]').forEach(el => {
        el.onclick = () => {
          if (state.mode === 'ward' && wardCtrl) wardCtrl.markDrawerPeeked();
          state.selectedBug = el.dataset.openBug;
          state.drawerTab = 'bug';
          state.drawerOpen = true;
          render();
        };
      });
      container.querySelectorAll('[data-open-drug]').forEach(el => {
        el.onclick = () => {
          if (state.mode === 'ward' && wardCtrl) wardCtrl.markDrawerPeeked();
          state.selectedDrug = el.dataset.openDrug;
          state.drawerTab = 'drug';
          state.drawerOpen = true;
          render();
        };
      });
      const agarBtn = container.querySelector('#abAgarToggle');
      if (agarBtn) {
        agarBtn.onclick = () => {
          state.showAgar = !state.showAgar;
          persistAgar();
          render();
        };
      }
      const pmBtn = container.querySelector('#abOpenPokedrug');
      if (pmBtn) {
        pmBtn.onclick = () => {
          const pmId = pmBtn.dataset.pmId;
          if (opts.onOpenDrug) opts.onOpenDrug(pmId);
          else location.hash = '#/pharmamon?drug=' + encodeURIComponent(pmId);
        };
      }
      const clrCmp = container.querySelector('#abClearCmp');
      if (clrCmp) clrCmp.onclick = () => { state.compareIds = []; render(); };

      const drwBtn = container.querySelector('#abToggleDrawer');
      if (drwBtn) drwBtn.onclick = () => { state.drawerOpen = !state.drawerOpen; render(); };

      container.querySelectorAll('[data-ladder]').forEach(b => {
        b.onclick = () => { state.ladderId = b.dataset.ladder; state.ladderStepIdx = 0; render(); };
      });
      container.querySelectorAll('[data-lstep]').forEach(el => {
        el.onclick = () => {
          state.ladderStepIdx = Number(el.dataset.lstep);
          const ladder = DATA.LADDERS.find(l => l.id === state.ladderId) || DATA.LADDERS[0];
          const st = ladder.steps[state.ladderStepIdx];
          if (st) { state.selectedDrug = st.drugId; state.drawerTab = 'drug'; }
          render();
        };
      });
      container.querySelectorAll('.ab-cell-zone').forEach(z => {
        z.onclick = () => { state.cellTarget = z.dataset.target; render(); };
      });

      if (state.mode === 'ward' && wardCtrl) {
        wardCtrl.bind(container);
      } else if (state.mode === 'battle' && battleCtrl) {
        battleCtrl.bind(container);
      }
    }

    render();
  }

  window.ANTIBIOTIE_VIEW = {
    renderAntibiotiePage
  };
})();
