/* Pharmamon / Drug-Mon — Brawl-Style Battle Cards, Equal 4-Col Evolution Tree, 3-Col Showcase & Active Recall Drills (v137) */
(function () {
  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  const GROUP_STYLE = {
    cellwall:   { grad: 'linear-gradient(135deg, #fb923c 0%, #c2410c 100%)', ribbon: 'linear-gradient(90deg, #f97316, #ea580c)', rarity: 'EPIC · CELL WALL' },
    protein:    { grad: 'linear-gradient(135deg, #a78bfa 0%, #5b21b6 100%)', ribbon: 'linear-gradient(90deg, #8b5cf6, #6d28d9)', rarity: 'MYTHIC · 30S / 50S' },
    dna_folate: { grad: 'linear-gradient(135deg, #38bdf8 0%, #1d4ed8 100%)', ribbon: 'linear-gradient(90deg, #0ea5e9, #2563eb)', rarity: 'LEGENDARY · DNA / FOLATE' },
    abx_extra:  { grad: 'linear-gradient(135deg, #fb923c 0%, #9a3412 100%)', ribbon: 'linear-gradient(90deg, #f97316, #c2410c)', rarity: 'ANTIBACTERIAL · NOVEL' },
    tb:         { grad: 'linear-gradient(135deg, #34d399 0%, #0f766e 100%)', ribbon: 'linear-gradient(90deg, #10b981, #0d9488)', rarity: 'TB & LEPROSY' },
    fungal:     { grad: 'linear-gradient(135deg, #c084fc 0%, #6b21a8 100%)', ribbon: 'linear-gradient(90deg, #a855f7, #7e22ce)', rarity: 'ANTIFUNGAL' },
    viral:      { grad: 'linear-gradient(135deg, #38bdf8 0%, #1e40af 100%)', ribbon: 'linear-gradient(90deg, #0ea5e9, #1d4ed8)', rarity: 'ANTIVIRAL' },
    parasite:   { grad: 'linear-gradient(135deg, #f59e0b 0%, #b45309 100%)', ribbon: 'linear-gradient(90deg, #f59e0b, #d97706)', rarity: 'ANTIPARASITIC' },
    respiratory:{ grad: 'linear-gradient(135deg, #2dd4bf 0%, #0284c7 100%)', ribbon: 'linear-gradient(90deg, #14b8a6, #0284c7)', rarity: 'RESPIRATORY & ALLERGY' },
    cns:        { grad: 'linear-gradient(135deg, #c084fc 0%, #4c1d95 100%)', ribbon: 'linear-gradient(90deg, #a855f7, #6d28d9)', rarity: 'CNS & PSYCHIATRIC' },
    repro_endo: { grad: 'linear-gradient(135deg, #f472b6 0%, #9d174d 100%)', ribbon: 'linear-gradient(90deg, #ec4899, #be185d)', rarity: 'REPRO & ENDOCRINE' },
    boss:       { grad: 'linear-gradient(135deg, #3b0764 0%, #0f172a 100%)', ribbon: 'linear-gradient(90deg, #e11d48, #7c3aed)', rarity: 'VILLAIN BOSS' }
  };

  function renderPharmamonPage(container, ctx) {
    const D = window.PHARMAMON_DATA;
    const ART = window.PHARMAMON_ART;
    if (!D || !ART) {
      container.innerHTML = '<p class="empty">กำลังโหลดข้อมูล Pharmamon…</p>';
      return;
    }

    const S = ctx.state;
    if (!S.pharmamon || typeof S.pharmamon !== 'object') S.pharmamon = {};
    if (S.pokedrugTheme !== 'light' && S.pokedrugTheme !== 'dark') {
      S.pokedrugTheme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    }
    const saveState = ctx.save;
    const isPmDark = () => S.pokedrugTheme === 'dark';

    const ui = {
      tab: 'dex',          // dex | evo | bosses | drill
      group: 'all',
      organ: 'all',
      mastery: 'all',
      q: '',
      modalId: null,
      activeEmbIdx: 0,
      drillMode: 'guess',
      drillScore: 0,
      drillTotal: 0,
      drillQ: null,
      drillAnswered: null,
      openEvo: {}
    };

    function isMastered(id) { return !!(S.pharmamon && S.pharmamon[id] && S.pharmamon[id].done); }
    function toggleMastery(id) {
      if (!S.pharmamon) S.pharmamon = {};
      S.pharmamon[id] = { done: !isMastered(id), updated: Date.now() };
      saveState();
      if (ctx.onMasteryChange) ctx.onMasteryChange();
    }
    function masteryStats() {
      const total = D.PHARMAMONS.length;
      const done = D.PHARMAMONS.filter(p => isMastered(p.id)).length;
      return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
    }

    function battleCardHTML(p) {
      const m = isMastered(p.id);
      const gm = GROUP_STYLE[p.group] || GROUP_STYLE.cellwall;
      const sePills = (p.emblems || []).slice(0, 2).map(e => {
        const meta = D.SE_EMBLEMS[e.type];
        return `<span class="pm-bc-mini-pill" title="${esc(meta ? meta.label : e.title)}">${ART.lineIconSVG(e.type)}</span>`;
      }).join('');
      return `
        <div class="pm-battle-card ${m ? 'mastered' : ''}" data-open-id="${p.id}">
          <span class="pm-bc-crest">${esc(p.num)}</span>
          ${m ? '<span class="pm-bc-check" title="จำได้แล้ว">✓</span>' : ''}
          <div class="pm-bc-art-bg" style="background:${gm.grad}">
            <div class="pm-bc-pattern"></div>
            <div class="pm-card-art">${ART.renderPharmamonSVG(p, { isDark: isPmDark() })}</div>
          </div>
          <div class="pm-bc-footer">
            <div style="min-width:0;text-align:left">
              <div class="pm-bc-name">${esc(p.name)}</div>
              <div class="pm-bc-sub">${esc(p.pkmRef)} · ${esc(p.pkmJa)}</div>
            </div>
            <div class="pm-bc-pills">${sePills}</div>
          </div>
        </div>
      `;
    }

    function bossCardHTML(b, idx) {
      const gm = GROUP_STYLE.boss;
      const labs = b.labCircles || [];
      return `
        <div class="pm-battle-card pm-boss-card" data-drill-boss="${b.id}" title="คลิกเพื่อลองสู้บอสนี้">
          <span class="pm-bc-crest">B${idx + 1}</span>
          <div class="pm-bc-art-bg" style="background:${gm.grad}">
            <div class="pm-bc-pattern"></div>
            <div class="pm-card-art">${ART.renderBossSVG(b, { isDark: isPmDark() })}</div>
          </div>
          <div class="pm-bc-footer">
            <div style="min-width:0;text-align:left">
              <div class="pm-bc-name">${esc(b.name)}</div>
              <div class="pm-bc-sub">${esc(b.bug)}</div>
            </div>
            <div class="pm-bc-pills"><span class="pm-bc-mini-pill">${ART.lineIconSVG('lightning')}</span></div>
          </div>
          ${labs.length ? `
            <div class="pm-lab-strip">
              ${labs.map(l => `
                <div class="pm-lab-item" title="${esc(l.label)} — ${esc(l.sub)}">
                  ${ART.renderLabCircleSVG ? ART.renderLabCircleSVG(l) : ''}
                  <div class="pm-lab-lbl">${esc(l.label)}</div>
                  <div class="pm-lab-sub">${esc(l.sub)}</div>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `;
    }

    function filteredDrugs() {
      const q = ui.q.trim().toLowerCase();
      return D.PHARMAMONS.filter(p => {
        if (ui.group !== 'all' && p.group !== ui.group) return false;
        if (ui.mastery === 'done' && !isMastered(p.id)) return false;
        if (ui.mastery === 'todo' && isMastered(p.id)) return false;
        if (ui.organ !== 'all') {
          const hasOrg = (p.emblems || []).some(e => {
            const meta = D.SE_EMBLEMS[e.type];
            return meta && meta.organ === ui.organ;
          });
          if (!hasOrg) return false;
        }
        if (q) {
          const hay = [
            p.name, p.nickname, p.pkmRef, p.pkmJa, p.mech, p.pearls,
            ...(p.kills || []), ...(p.traps || []),
            ...(p.emblems || []).map(e => e.title + ' ' + e.desc)
          ].join(' ').toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
    }

    function buildDrillQuestion() {
      ui.drillAnswered = null;
      if (ui.drillMode === 'guess') {
        const target = D.PHARMAMONS[Math.floor(Math.random() * D.PHARMAMONS.length)];
        const pool = D.PHARMAMONS.filter(p => p.id !== target.id).sort(() => Math.random() - 0.5).slice(0, 3);
        ui.drillQ = { kind: 'guess', target, opts: [target, ...pool].sort(() => Math.random() - 0.5) };
      } else if (ui.drillMode === 'boss') {
        const boss = D.BOSSES[Math.floor(Math.random() * D.BOSSES.length)];
        const rightId = boss.counters[Math.floor(Math.random() * boss.counters.length)];
        const rightDrug = D.byId[rightId];
        const traps = (boss.trapIds || []).map(id => D.byId[id]).filter(Boolean);
        const others = D.PHARMAMONS.filter(p => !boss.counters.includes(p.id) && !boss.trapIds.includes(p.id)).sort(() => Math.random() - 0.5);
        ui.drillQ = { kind: 'boss', boss, rightDrug, opts: [rightDrug, ...traps, ...others].slice(0, 4).sort(() => Math.random() - 0.5) };
      } else {
        const rival = D.RIVALS[Math.floor(Math.random() * D.RIVALS.length)];
        const others = D.RIVALS.filter(r => r.id !== rival.id).sort(() => Math.random() - 0.5).slice(0, 3);
        ui.drillQ = { kind: 'rival', rival, opts: [rival, ...others].sort(() => Math.random() - 0.5) };
      }
    }

    function renderDexTab() {
      const organs = Array.from(new Set(Object.values(D.SE_EMBLEMS).map(e => e.organ)));
      const list = filteredDrugs();
      const mapHtml = window.PHARMAMON_MAP
        ? window.PHARMAMON_MAP.renderMapCardHTML(S, { mode: 'dex' })
        : '';
      return `
        ${mapHtml}
        <div class="pm-filters">
          <input class="pm-search" id="pmSearch" type="search" placeholder="ค้นหาชื่อยา, โปเกม่อน, โรค/เชื้อ (เช่น MRSA, Asthma, Anaphylaxis), SE…" value="${esc(ui.q)}">
          <select class="pm-select" id="pmOrgan">
            <option value="all">อวัยวะ/SE: ทั้งหมด</option>
            ${organs.map(o => `<option value="${esc(o)}" ${ui.organ === o ? 'selected' : ''}>${esc(o)}</option>`).join('')}
          </select>
          <select class="pm-select" id="pmMastery">
            <option value="all" ${ui.mastery === 'all' ? 'selected' : ''}>สถานะ: ทั้งหมด</option>
            <option value="todo" ${ui.mastery === 'todo' ? 'selected' : ''}>ยังไม่ได้จำ</option>
            <option value="done" ${ui.mastery === 'done' ? 'selected' : ''}>จำได้แล้ว</option>
          </select>
        </div>
        <div class="pm-chip-row">
          ${D.DRUG_GROUPS.map(g => `<button class="pm-chip ${ui.group === g.id ? 'active' : ''}" data-group="${g.id}">${esc(g.label)}</button>`).join('')}
        </div>
        ${list.length
          ? `<div class="pm-grid">${list.map(battleCardHTML).join('')}</div>`
          : `<p class="empty">ไม่พบ Pharmamon ที่ตรงกับตัวกรอง ลองล้างคำค้นหาดูครับ</p>`}
      `;
    }

    function renderEvoTab() {
      const dark = isPmDark();
      return D.EVO_CHAINS.map(ch => {
        const isOpen = !!ui.openEvo[ch.id];
        return `
        <div class="pm-evo-chain" data-meadow="${dark ? 'dark' : 'light'}">
          <div class="pm-meadow-bg" aria-hidden="true">${ART.renderMeadowBackdropSVG ? ART.renderMeadowBackdropSVG(dark) : ''}</div>
          <div class="pm-evo-head">
            <div class="pm-evo-title-wrap">
              <strong>${esc(ch.title)}</strong>
              <span class="pm-hero-sub">${esc(ch.desc)}</span>
            </div>
            ${ch.moa ? `<button type="button" class="pm-moa-btn ${isOpen ? 'open' : ''}" data-evo-toggle="${ch.id}">${isOpen ? '− ซ่อนกลไก' : '+ กลไก & จุดจำ'}</button>` : ''}
          </div>
          ${isOpen && ch.moa ? `
            <div class="pm-moa-panel">
              <div class="pm-moa-row"><strong>กลไกการออกฤทธิ์ (MOA):</strong> ${esc(ch.moa)}</div>
              ${(ch.keyPoints && ch.keyPoints.length) ? `
                <div class="pm-moa-pts">
                  <strong>สิ่งที่ควรรู้ / จุดออกสอบ:</strong>
                  <ul>${ch.keyPoints.map(pt => `<li>${esc(pt)}</li>`).join('')}</ul>
                </div>
              ` : ''}
            </div>
          ` : ''}
          <div class="pm-evo-grid-4">
            ${ch.members.map((id, i) => {
              const p = D.byId[id];
              if (!p) return '';
              const hasNext = i < ch.members.length - 1;
              return `<div class="pm-evo-slot">${battleCardHTML(p)}${hasNext ? '<span class="pm-evo-arrow">→</span>' : ''}</div>`;
            }).join('')}
          </div>
        </div>
      `;
      }).join('');
    }

    function renderBossesTab() {
      return `
        <h2 class="pm-section-title">บอสเชื้อดื้อยา (Disney Villains · ${D.BOSSES.length} ตัว พร้อมกล้องจุลทรรศน์ &amp; จานเพาะเชื้อ)</h2>
        <div class="pm-boss-grid">
          ${D.BOSSES.map((b, i) => bossCardHTML(b, i)).join('')}
        </div>

        <h2 class="pm-section-title">Tag-Team (จับคู่ลงสนามปราบบอส)</h2>
        <div class="pm-duo-grid">
          ${D.TAG_TEAMS.map(t => {
            const d1 = D.byId[t.drugs[0]], d2 = D.byId[t.drugs[1]], boss = D.bossById[t.bossId];
            return `
              <div class="pm-duo-card">
                <div class="pm-duo-visual">
                  <div class="pm-mini-svg">${d1 ? ART.renderPharmamonSVG(d1, { showEmblems: false, showHalo: false }) : ''}</div>
                  <span class="pm-plus-badge">+</span>
                  <div class="pm-mini-svg">${d2 ? ART.renderPharmamonSVG(d2, { showEmblems: false, showHalo: false }) : ''}</div>
                  <span class="pm-vs-badge">VS</span>
                  <div class="pm-mini-svg">${boss ? ART.renderBossSVG(boss) : ''}</div>
                </div>
                <div style="font-weight:700;font-size:.9rem">${esc(t.drugNames)}</div>
                <div class="pm-hero-sub" style="margin:2px 0 6px">${esc(t.title)}</div>
                <div style="font-size:.82rem;line-height:1.45">${esc(t.why)}</div>
              </div>
            `;
          }).join('')}
        </div>

        <h2 class="pm-section-title">Rivals (คู่ปรับ / ห้ามใช้คู่กัน / กับดักข้อสอบ)</h2>
        <div class="pm-duo-grid">
          ${D.RIVALS.map(r => {
            const d = D.byId[r.drugId];
            return `
              <div class="pm-duo-card">
                <div class="pm-duo-visual">
                  <div class="pm-mini-svg">${d ? ART.renderPharmamonSVG(d, { showHalo: false }) : ''}</div>
                  <span class="pm-vs-badge">ห้ามคู่!</span>
                  <div style="font-weight:700;font-size:.88rem;max-width:130px;text-align:center">${esc(r.rightLabel)}</div>
                </div>
                <div style="font-weight:700;font-size:.9rem;color:#f43f5e">${esc(r.danger)}</div>
                <div class="pm-hero-sub" style="margin:2px 0 6px">${esc(r.leftLabel)} vs ${esc(r.rightLabel)} · ${esc(r.type)}</div>
                <div style="font-size:.82rem;line-height:1.45">${esc(r.why)}</div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    function renderDrillTab() {
      if (!ui.drillQ) buildDrillQuestion();
      const q = ui.drillQ;
      let body = '';

      if (q.kind === 'guess') {
        const p = q.target;
        body = `
          <div style="text-align:center">
            <div style="font-size:.84rem;color:var(--muted)">ทายชื่อยาจากรูปร่าง &amp; อวัยวะ/SE เรืองแสงบนตัวน้อง</div>
            <div style="width:200px;height:200px;margin:8px auto">${ART.renderPharmamonSVG(p)}</div>
            <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-bottom:6px">
              ${(p.emblems || []).map(e => `<span class="pm-se-dot">${esc(e.title)}</span>`).join('')}
            </div>
          </div>
          <div class="pm-drill-opts">
            ${q.opts.map(o => {
              let cls = '';
              if (ui.drillAnswered) {
                if (o.id === p.id) cls = 'correct';
                else if (o.id === ui.drillAnswered) cls = 'wrong';
              }
              return `<button class="pm-opt-btn ${cls}" data-ans="${o.id}" ${ui.drillAnswered ? 'disabled' : ''}>${esc(o.name)}<div style="font-size:.74rem;font-weight:400;color:var(--muted)">${esc(o.mech)}</div></button>`;
            }).join('')}
          </div>
          ${ui.drillAnswered ? `
            <div class="pm-feedback ${ui.drillAnswered === p.id ? 'ok' : 'bad'}">
              <strong>${ui.drillAnswered === p.id ? 'ถูกต้อง!' : 'ยังไม่ถูก — คำตอบคือ ' + esc(p.name)}</strong><br>
              ${esc(p.pearls)}
            </div>
          ` : ''}
        `;
      } else if (q.kind === 'boss') {
        const b = q.boss;
        const isCorrect = ui.drillAnswered && b.counters.includes(ui.drillAnswered);
        const isTrap = ui.drillAnswered && b.trapIds.includes(ui.drillAnswered);
        body = `
          <div style="text-align:center">
            <div style="font-weight:700;color:${b.accent}">BOSS: ${esc(b.name)} — ${esc(b.bug)}</div>
            <div style="width:180px;height:180px;margin:6px auto">${ART.renderBossSVG(b)}</div>
            <div style="font-size:.86rem;line-height:1.5;margin-bottom:8px">${esc(b.scenario)}</div>
          </div>
          <div class="pm-drill-opts">
            ${q.opts.map(o => {
              let cls = '';
              if (ui.drillAnswered) {
                if (b.counters.includes(o.id)) cls = 'correct';
                else if (o.id === ui.drillAnswered) cls = 'wrong';
              }
              return `<button class="pm-opt-btn ${cls}" data-ans="${o.id}" ${ui.drillAnswered ? 'disabled' : ''}>${esc(o.name)}<div style="font-size:.74rem;font-weight:400;color:var(--muted)">${esc(o.pkmRef)} · ${esc(o.mech)}</div></button>`;
            }).join('')}
          </div>
          ${ui.drillAnswered ? `
            <div class="pm-feedback ${isCorrect ? 'ok' : 'bad'}">
              <strong>${isCorrect ? 'ปราบบอสสำเร็จ!' : (isTrap ? 'ติดกับดักข้อสอบ!' : 'ยังไม่ตรงจุดอ่อนบอส')}</strong><br>
              ตัวแก้ทาง: <b>${esc(b.counterLabel)}</b><br>
              ${esc(b.trapReason)}
            </div>
          ` : ''}
        `;
      } else {
        const r = q.rival;
        const d = D.byId[r.drugId];
        body = `
          <div style="text-align:center">
            <div style="font-size:.84rem;color:var(--muted)">คู่ปรับ / ข้อห้ามใช้ร่วมกันของ <b>${esc(r.leftLabel)}</b> คือข้อใด?</div>
            <div style="width:175px;height:175px;margin:8px auto">${d ? ART.renderPharmamonSVG(d) : ''}</div>
          </div>
          <div class="pm-drill-opts">
            ${q.opts.map(o => {
              let cls = '';
              if (ui.drillAnswered) {
                if (o.id === r.id) cls = 'correct';
                else if (o.id === ui.drillAnswered) cls = 'wrong';
              }
              return `<button class="pm-opt-btn ${cls}" data-ans="${o.id}" ${ui.drillAnswered ? 'disabled' : ''}>${esc(o.rightLabel)}<div style="font-size:.74rem;font-weight:400;color:var(--muted)">${esc(o.danger)}</div></button>`;
            }).join('')}
          </div>
          ${ui.drillAnswered ? `
            <div class="pm-feedback ${ui.drillAnswered === r.id ? 'ok' : 'bad'}">
              <strong>${ui.drillAnswered === r.id ? 'แม่นมาก!' : 'คำตอบคือ ' + esc(r.rightLabel) + ' (' + esc(r.danger) + ')'}</strong><br>
              ${esc(r.why)}
            </div>
          ` : ''}
        `;
      }

      return `
        <div class="pm-chip-row" style="justify-content:center">
          <button class="pm-chip ${ui.drillMode === 'guess' ? 'active' : ''}" data-dmode="guess">1. ทายยาจากภาพ &amp; SE</button>
          <button class="pm-chip ${ui.drillMode === 'boss' ? 'active' : ''}" data-dmode="boss">2. จัดทีมปราบบอส</button>
          <button class="pm-chip ${ui.drillMode === 'rival' ? 'active' : ''}" data-dmode="rival">3. ทวนคู่ปรับ (Rivals)</button>
        </div>
        <div class="pm-drill-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-size:.82rem;color:var(--muted)">
            <span>คะแนนรอบนี้: <b>${ui.drillScore} / ${ui.drillTotal}</b></span>
            <button class="pm-chip" id="pmNextQ">ข้อถัดไป →</button>
          </div>
          ${body}
        </div>
      `;
    }

    function renderModal() {
      if (!ui.modalId) return '';
      const p = D.byId[ui.modalId];
      if (!p) return '';
      const m = isMastered(p.id);
      const gm = GROUP_STYLE[p.group] || GROUP_STYLE.cellwall;
      const embs = p.emblems || [];
      const activeEmb = embs[ui.activeEmbIdx] || embs[0] || null;
      const chain = D.EVO_CHAINS.find(c => c.id === p.evoChain);
      const teams = (p.tagTeams || []).map(id => D.TAG_TEAMS.find(t => t.id === id)).filter(Boolean);
      const rivals = (p.rivals || []).map(id => D.RIVALS.find(r => r.id === id)).filter(Boolean);

      return `
        <div class="pm-modal-backdrop" id="pmBackdrop">
          <div class="pm-modal" role="dialog" aria-modal="true">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
              <span style="font-size:.75rem;font-weight:800;letter-spacing:.08em;color:#fcd34d">#${esc(p.num)} · ${esc(gm.rarity)}</span>
              <button class="pm-tab" id="pmCloseModal" aria-label="ปิด">✕</button>
            </div>

            <div class="pm-showcase-grid">
              <!-- LEFT: Tilted Name Ribbon + Mastery + Exam Pearl -->
              <div>
                <div class="pm-ribbon" style="background:${gm.ribbon}">
                  <div style="font-size:1.1rem;font-weight:800;line-height:1.2">${esc(p.name)}</div>
                  <div style="font-size:.72rem;font-weight:700;opacity:.92">${esc(p.mech)} · ${esc(p.evoLabel)}</div>
                </div>
                <div style="margin:8px 0 12px;font-size:.8rem;opacity:.8">${esc(p.nickname)} (${esc(p.pkmRef)} · ${esc(p.pkmJa)})</div>

                <div class="pm-stat-panel">
                  <div style="font-weight:700;margin-bottom:4px">จุดจำออกสอบ</div>
                  <div>${esc(p.pearls)}</div>
                </div>

                <div class="pm-stat-panel">
                  <strong>PK / ปรับโดส:</strong> ${esc(p.pk)}
                  ${p.partner ? `<div style="margin-top:6px"><strong>คู่หู:</strong> ${esc(p.partner)}</div>` : ''}
                </div>

                <button class="pm-tab ${m ? 'active' : ''}" id="pmToggleMastery" style="width:100%">${m ? '✓ จำได้แล้ว (Mastered)' : '★ ติ๊กจำได้แล้ว'}</button>
              </div>

              <!-- CENTER: Large Character Stage with Clickable On-Body SE -->
              <div style="text-align:center">
                <div style="width:230px;height:230px;margin:0 auto">${ART.renderPharmamonSVG(p, { interactive: true, isDark: isPmDark() })}</div>
                <div style="font-size:.74rem;opacity:.75;margin-top:4px">คลิกที่อวัยวะลายเส้นบนตัวน้อง หรือปุ่มฝั่งขวา</div>
              </div>

              <!-- RIGHT: Hex SE Ability Slots + Spectrum & Traps -->
              <div>
                <div style="font-size:.74rem;font-weight:800;letter-spacing:.06em;opacity:.75;margin-bottom:6px">HALLMARK SE / PK GIMMICKS</div>
                <div class="pm-hex-row">
                  ${embs.map((e, i) => `
                    <button class="pm-hex-btn ${i === ui.activeEmbIdx ? 'active' : ''}" data-emb-btn="${i}" title="${esc(e.title)}">
                      ${ART.lineIconSVG(e.type)}
                      <span style="font-size:9px;font-weight:700;max-width:50px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(D.SE_EMBLEMS[e.type]?.short || e.type)}</span>
                    </button>
                  `).join('')}
                </div>
                ${activeEmb ? `
                  <div class="pm-stat-panel" style="border-color:rgba(253,224,71,0.45)">
                    <div style="display:flex;align-items:center;gap:6px;font-weight:800;color:#fcd34d;margin-bottom:3px">
                      ${ART.lineIconSVG(activeEmb.type)}<span>${esc(activeEmb.title)}</span>
                    </div>
                    <div>${esc(activeEmb.desc)}</div>
                  </div>
                ` : ''}

                <div class="pm-stat-panel" style="border-color:rgba(52,211,153,0.4)">
                  <strong style="color:#34d399">✓ เชื้อที่ฆ่าได้ / ข้อบ่งใช้เด่น</strong>
                  <ul>${(p.kills || []).map(k => `<li>${esc(k)}</li>`).join('')}</ul>
                </div>
                <div class="pm-stat-panel" style="border-color:rgba(244,63,94,0.4)">
                  <strong style="color:#fb7185">✕ ไม่คลุม / กับดักข้อสอบ</strong>
                  <ul>${(p.traps || []).map(t => `<li>${esc(t)}</li>`).join('')}</ul>
                </div>

                ${chain && chain.members.length > 1 ? `
                  <div style="margin-top:8px">
                    <div style="font-size:.74rem;font-weight:700;opacity:.75;margin-bottom:4px">สายวิวัฒนาการ (${esc(chain.title)})</div>
                    <div class="pm-chip-row" style="margin:0">
                      ${chain.members.map(id => {
                        const sib = D.byId[id];
                        return sib ? `<button class="pm-chip ${id === p.id ? 'active' : ''}" data-jump-id="${id}">${esc(sib.name)}</button>` : '';
                      }).join('')}
                    </div>
                  </div>
                ` : ''}

                ${teams.length ? `<div style="margin-top:8px;font-size:.78rem"><strong>Tag-Team:</strong> ${teams.map(t => `<span class="pm-se-dot">${esc(t.drugNames)}</span>`).join(' ')}</div>` : ''}
                ${rivals.length ? `<div style="margin-top:4px;font-size:.78rem"><strong>Rivals:</strong> ${rivals.map(r => `<span class="pm-se-dot" style="color:#fb7185">${esc(r.rightLabel)} (${esc(r.danger)})</span>`).join(' ')}</div>` : ''}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function paint() {
      const st = masteryStats();
      let content = '';
      if (ui.tab === 'dex') content = renderDexTab();
      else if (ui.tab === 'evo') content = renderEvoTab();
      else if (ui.tab === 'bosses') content = renderBossesTab();
      else content = renderDrillTab();

      const pmDark = isPmDark();
      container.innerHTML = `
        <div class="pm-wrap">
          <div class="pm-hero">
            <div>
              <h1>Pokedrug <span class="pm-hero-sub">Antimicrobials · Resp · CNS · Repro/Endo · ${D.PHARMAMONS.length} Cards</span></h1>
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <button type="button" class="pm-tab" id="pmThemeToggle" title="สลับสีฉากหลังทุ่งหญ้าในกล่อง Evolution (ไม่เปลี่ยนพื้นหลังส่วนอื่นของเว็บ)">
                ${pmDark ? 'Box: Dark Meadow' : 'Box: Light Meadow'}
              </button>
              <div class="pm-progress-pill" title="ความจำ Pokedrug (ซิงก์อัตโนมัติในบัญชีของคุณ)">
                <span>จำได้ <b>${st.done}/${st.total}</b> (${st.pct}%)</span>
                <div class="pm-prog-bar"><div class="pm-prog-fill" style="width:${st.pct}%"></div></div>
              </div>
            </div>
          </div>

          <div class="pm-tabs">
            <button class="pm-tab ${ui.tab === 'dex' ? 'active' : ''}" data-tab="dex">Pokedrug Dex (${D.PHARMAMONS.length})</button>
            <button class="pm-tab ${ui.tab === 'evo' ? 'active' : ''}" data-tab="evo">Evolution Tree</button>
            <button class="pm-tab ${ui.tab === 'bosses' ? 'active' : ''}" data-tab="bosses">Boss · Tag-Team · Rivals</button>
            <button class="pm-tab ${ui.tab === 'drill' ? 'active' : ''}" data-tab="drill">Active Recall Drills</button>
          </div>

          ${content}
          ${renderModal()}
        </div>
      `;
      bind();
    }

    function bind() {
      const thBtn = container.querySelector('#pmThemeToggle');
      if (thBtn) {
        thBtn.onclick = () => {
          S.pokedrugTheme = isPmDark() ? 'light' : 'dark';
          saveState();
          paint();
        };
      }
      container.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => {
        ui.tab = b.dataset.tab;
        if (ui.tab === 'drill' && !ui.drillQ) buildDrillQuestion();
        paint();
      });

      if (window.PHARMAMON_MAP) {
        window.PHARMAMON_MAP.bindMapCard(container, S, {
          save: saveState,
          onThemeChange: () => { paint(); if (ctx.onMasteryChange) ctx.onMasteryChange(); },
          onPickCountry: cid => { ui.group = ui.group === cid ? 'all' : cid; paint(); },
          onPickDrug: id => { ui.modalId = id; ui.activeEmbIdx = 0; paint(); }
        });
      }

      const sInp = container.querySelector('#pmSearch');
      if (sInp) {
        sInp.oninput = e => {
          ui.q = e.target.value;
          const pos = sInp.selectionStart;
          paint();
          const next = container.querySelector('#pmSearch');
          if (next) { next.focus(); next.setSelectionRange(pos, pos); }
        };
      }
      const orgSel = container.querySelector('#pmOrgan');
      if (orgSel) orgSel.onchange = e => { ui.organ = e.target.value; paint(); };
      const masSel = container.querySelector('#pmMastery');
      if (masSel) masSel.onchange = e => { ui.mastery = e.target.value; paint(); };

      container.querySelectorAll('[data-group]').forEach(b => b.onclick = () => { ui.group = b.dataset.group; paint(); });
      container.querySelectorAll('[data-evo-toggle]').forEach(b => b.onclick = () => {
        const id = b.dataset.evoToggle;
        ui.openEvo[id] = !ui.openEvo[id];
        paint();
      });
      container.querySelectorAll('[data-open-id]').forEach(card => card.onclick = () => {
        ui.modalId = card.dataset.openId;
        ui.activeEmbIdx = 0;
        paint();
      });

      container.querySelectorAll('[data-drill-boss]').forEach(card => card.onclick = () => {
        const b = D.bossById[card.dataset.drillBoss];
        if (!b) return;
        ui.tab = 'drill';
        ui.drillMode = 'boss';
        const rightDrug = D.byId[b.counters[0]];
        const traps = (b.trapIds || []).map(id => D.byId[id]).filter(Boolean);
        const others = D.PHARMAMONS.filter(p => !b.counters.includes(p.id) && !b.trapIds.includes(p.id)).sort(() => Math.random() - 0.5);
        ui.drillQ = { kind: 'boss', boss: b, rightDrug, opts: [rightDrug, ...traps, ...others].slice(0, 4).sort(() => Math.random() - 0.5) };
        ui.drillAnswered = null;
        paint();
      });

      const bd = container.querySelector('#pmBackdrop');
      if (bd) {
        bd.onclick = e => { if (e.target === bd) { ui.modalId = null; paint(); } };
        const closeBtn = container.querySelector('#pmCloseModal');
        if (closeBtn) closeBtn.onclick = () => { ui.modalId = null; paint(); };
        const togBtn = container.querySelector('#pmToggleMastery');
        if (togBtn) togBtn.onclick = () => { toggleMastery(ui.modalId); paint(); };
        container.querySelectorAll('[data-emb-btn], .pm-emblem-btn').forEach(el => {
          el.onclick = () => { ui.activeEmbIdx = +(el.dataset.embBtn ?? el.dataset.emblemIdx ?? 0); paint(); };
        });
        container.querySelectorAll('[data-jump-id]').forEach(b => b.onclick = () => {
          ui.modalId = b.dataset.jumpId; ui.activeEmbIdx = 0; paint();
        });
      }

      container.querySelectorAll('[data-dmode]').forEach(b => b.onclick = () => { ui.drillMode = b.dataset.dmode; buildDrillQuestion(); paint(); });
      const nextBtn = container.querySelector('#pmNextQ');
      if (nextBtn) nextBtn.onclick = () => { buildDrillQuestion(); paint(); };

      container.querySelectorAll('[data-ans]').forEach(b => b.onclick = () => {
        if (ui.drillAnswered) return;
        const ans = b.dataset.ans;
        ui.drillAnswered = ans;
        ui.drillTotal++;
        const q = ui.drillQ;
        const ok = (q.kind === 'guess' && ans === q.target.id) ||
                   (q.kind === 'boss' && q.boss.counters.includes(ans)) ||
                   (q.kind === 'rival' && ans === q.rival.id);
        if (ok) ui.drillScore++;
        paint();
      });
    }

    paint();
  }

  window.PHARMAMON_VIEW = { renderPharmamonPage };
})();
