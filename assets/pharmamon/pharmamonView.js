/* Pharmamon / Drug-Mon — Interactive Pharmadex, Evolution Tree, Concept Sheet & Active Recall Drills */
(function () {
  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function renderPharmamonPage(container, ctx) {
    const D = window.PHARMAMON_DATA;
    const ART = window.PHARMAMON_ART;
    if (!D || !ART) {
      container.innerHTML = '<p class="empty">กำลังโหลดข้อมูล Pharmamon…</p>';
      return;
    }

    const S = ctx.state;
    if (!S.pharmamon || typeof S.pharmamon !== 'object') S.pharmamon = {};
    const saveState = ctx.save;

    const ui = {
      tab: 'dex',          // dex | evo | bosses | drill
      group: 'all',
      organ: 'all',
      mastery: 'all',      // all | todo | done
      q: '',
      modalId: null,
      activeEmbIdx: 0,
      drillMode: 'guess',  // guess | boss | rival
      drillScore: 0,
      drillTotal: 0,
      drillQ: null,
      drillAnswered: null
    };

    function isMastered(id) { return !!(S.pharmamon && S.pharmamon[id] && S.pharmamon[id].done); }
    function toggleMastery(id) {
      if (!S.pharmamon) S.pharmamon = {};
      const cur = isMastered(id);
      S.pharmamon[id] = { done: !cur, updated: Date.now() };
      saveState();
    }
    function masteryStats() {
      const total = D.PHARMAMONS.length;
      const done = D.PHARMAMONS.filter(p => isMastered(p.id)).length;
      return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
    }

    function cardHTML(p, extraClass) {
      const m = isMastered(p.id);
      const seTags = (p.emblems || []).slice(0, 2).map(e => {
        const meta = D.SE_EMBLEMS[e.type];
        return `<span class="pm-se-dot">${esc(meta ? meta.short : e.type)}</span>`;
      }).join('');
      return `
        <div class="pm-card ${m ? 'mastered' : ''} ${extraClass || ''}" data-open-id="${p.id}">
          ${m ? '<span class="pm-mastery-mark" title="จำได้แล้ว">✓</span>' : ''}
          <div class="pm-card-art">${ART.renderPharmamonSVG(p)}</div>
          <div class="pm-card-name">${esc(p.name)}</div>
          <div class="pm-card-sub">${esc(p.pkmRef)} · ${esc(p.pkmJa)}</div>
          <div class="pm-card-tags">${seTags}</div>
          <span class="pm-num-badge">${esc(p.num)}</span>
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
        const opts = [target, ...pool].sort(() => Math.random() - 0.5);
        ui.drillQ = { kind: 'guess', target, opts };
      } else if (ui.drillMode === 'boss') {
        const boss = D.BOSSES[Math.floor(Math.random() * D.BOSSES.length)];
        const rightId = boss.counters[Math.floor(Math.random() * boss.counters.length)];
        const rightDrug = D.byId[rightId];
        const traps = (boss.trapIds || []).map(id => D.byId[id]).filter(Boolean);
        const others = D.PHARMAMONS.filter(p => !boss.counters.includes(p.id) && !boss.trapIds.includes(p.id))
          .sort(() => Math.random() - 0.5);
        const wrongPool = [...traps, ...others].slice(0, 3);
        const opts = [rightDrug, ...wrongPool].sort(() => Math.random() - 0.5);
        ui.drillQ = { kind: 'boss', boss, rightDrug, opts };
      } else {
        const rival = D.RIVALS[Math.floor(Math.random() * D.RIVALS.length)];
        const others = D.RIVALS.filter(r => r.id !== rival.id).sort(() => Math.random() - 0.5);
        const opts = [rival, ...others].sort(() => Math.random() - 0.5);
        ui.drillQ = { kind: 'rival', rival, opts };
      }
    }

    function renderDexTab() {
      const organs = Array.from(new Set(Object.values(D.SE_EMBLEMS).map(e => e.organ)));
      const list = filteredDrugs();
      return `
        <div class="pm-filters">
          <input class="pm-search" id="pmSearch" type="search" placeholder="ค้นหาชื่อยา, โปเกม่อน, เชื้อ (เช่น MRSA, Pseudo, CRAB), SE…" value="${esc(ui.q)}">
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
          ? `<div class="pm-grid">${list.map(p => cardHTML(p)).join('')}</div>`
          : `<p class="empty">ไม่พบ Pharmamon ที่ตรงกับตัวกรอง ลองล้างคำค้นหาดูครับ</p>`}
      `;
    }

    function renderEvoTab() {
      return D.EVO_CHAINS.map(ch => `
        <div class="pm-evo-chain">
          <div class="pm-evo-head">
            <strong>${esc(ch.title)}</strong>
            <span class="pm-hero-sub">${esc(ch.desc)}</span>
          </div>
          <div class="pm-evo-row">
            ${ch.members.map((id, i) => {
              const p = D.byId[id];
              if (!p) return '';
              return (i > 0 ? '<span class="pm-evo-arrow">→</span>' : '') + cardHTML(p, 'pm-evo-node');
            }).join('')}
          </div>
        </div>
      `).join('');
    }

    function renderBossesTab() {
      return `
        <h2 class="pm-section-title">บอสเชื้อดื้อยา (Disney Villains — Bauhaus Overlap)</h2>
        <div class="pm-grid">
          ${D.BOSSES.map(b => `
            <div class="pm-card" data-drill-boss="${b.id}" title="คลิกเพื่อลองสู้บอสนี้">
              <div class="pm-card-art">${ART.renderBossSVG(b)}</div>
              <div class="pm-card-name">${esc(b.name)}</div>
              <div class="pm-card-sub">${esc(b.bug)}</div>
              <div class="pm-card-tags"><span class="pm-se-dot">${esc(b.counterLabel.split(' ')[0])}…</span></div>
              <span class="pm-num-badge">BOSS</span>
            </div>
          `).join('')}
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
            <div style="font-size:.84rem;color:var(--mut)">ทายชื่อยาจากรูปร่าง &amp; อวัยวะ/SE เรืองแสงรอบตัว</div>
            <div style="width:190px;height:190px;margin:8px auto">${ART.renderPharmamonSVG(p)}</div>
            <div class="pm-card-tags" style="margin-bottom:6px">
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
              return `<button class="pm-opt-btn ${cls}" data-ans="${o.id}" ${ui.drillAnswered ? 'disabled' : ''}>${esc(o.name)}<div style="font-size:.74rem;font-weight:400;color:var(--mut)">${esc(o.mech)}</div></button>`;
            }).join('')}
          </div>
          ${ui.drillAnswered ? `
            <div class="pm-feedback ${ui.drillAnswered === p.id ? 'ok' : 'bad'}">
              <strong>${ui.drillAnswered === p.id ? 'ถูกต้อง! 🎉' : 'ยังไม่ถูก — คำตอบคือ ' + esc(p.name)}</strong><br>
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
            <div style="width:170px;height:170px;margin:6px auto">${ART.renderBossSVG(b)}</div>
            <div style="font-size:.86rem;line-height:1.5;margin-bottom:8px">${esc(b.scenario)}</div>
          </div>
          <div class="pm-drill-opts">
            ${q.opts.map(o => {
              let cls = '';
              if (ui.drillAnswered) {
                if (b.counters.includes(o.id)) cls = 'correct';
                else if (o.id === ui.drillAnswered) cls = 'wrong';
              }
              return `<button class="pm-opt-btn ${cls}" data-ans="${o.id}" ${ui.drillAnswered ? 'disabled' : ''}>${esc(o.name)}<div style="font-size:.74rem;font-weight:400;color:var(--mut)">${esc(o.pkmRef)} · ${esc(o.mech)}</div></button>`;
            }).join('')}
          </div>
          ${ui.drillAnswered ? `
            <div class="pm-feedback ${isCorrect ? 'ok' : 'bad'}">
              <strong>${isCorrect ? 'ปราบบอสสำเร็จ! 🎉' : (isTrap ? 'ติดกับดักข้อสอบ! ⚠️' : 'ยังไม่ตรงจุดอ่อนบอส')}</strong><br>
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
            <div style="font-size:.84rem;color:var(--mut)">คู่ปรับ / ข้อห้ามใช้ร่วมกันของ <b>${esc(r.leftLabel)}</b> คือข้อใด?</div>
            <div style="width:165px;height:165px;margin:8px auto">${d ? ART.renderPharmamonSVG(d) : ''}</div>
          </div>
          <div class="pm-drill-opts">
            ${q.opts.map(o => {
              let cls = '';
              if (ui.drillAnswered) {
                if (o.id === r.id) cls = 'correct';
                else if (o.id === ui.drillAnswered) cls = 'wrong';
              }
              return `<button class="pm-opt-btn ${cls}" data-ans="${o.id}" ${ui.drillAnswered ? 'disabled' : ''}>${esc(o.rightLabel)}<div style="font-size:.74rem;font-weight:400;color:var(--mut)">${esc(o.danger)}</div></button>`;
            }).join('')}
          </div>
          ${ui.drillAnswered ? `
            <div class="pm-feedback ${ui.drillAnswered === r.id ? 'ok' : 'bad'}">
              <strong>${ui.drillAnswered === r.id ? 'แม่นมาก! 🎉' : 'คำตอบคือ ' + esc(r.rightLabel) + ' (' + esc(r.danger) + ')'}</strong><br>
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
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-size:.82rem;color:var(--mut)">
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
      const embs = p.emblems || [];
      const activeEmb = embs[ui.activeEmbIdx] || embs[0] || null;
      const chain = D.EVO_CHAINS.find(c => c.id === p.evoChain);
      const teams = (p.tagTeams || []).map(id => D.TAG_TEAMS.find(t => t.id === id)).filter(Boolean);
      const rivals = (p.rivals || []).map(id => D.RIVALS.find(r => r.id === id)).filter(Boolean);

      return `
        <div class="pm-modal-backdrop" id="pmBackdrop">
          <div class="pm-modal" role="dialog" aria-modal="true">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:12px">
              <div>
                <div style="font-size:.76rem;font-weight:700;color:var(--mut)">#${esc(p.num)} · ${esc(p.mech)} · ${esc(p.evoLabel)}</div>
                <h2 style="margin:2px 0 0;font-size:1.25rem">${esc(p.name)}</h2>
                <div class="pm-hero-sub">${esc(p.nickname)} (${esc(p.pkmRef)} · ${esc(p.pkmJa)})</div>
              </div>
              <div style="display:flex;gap:8px;align-items:center">
                <button class="pm-tab ${m ? 'active' : ''}" id="pmToggleMastery">${m ? '✓ จำได้แล้ว' : '+ ติ๊กจำได้'}</button>
                <button class="pm-tab" id="pmCloseModal" aria-label="ปิด">✕</button>
              </div>
            </div>

            <div class="pm-modal-grid">
              <div class="pm-stage-box">
                <div style="width:205px;height:205px;margin:0 auto" id="pmModalSvg">
                  ${ART.renderPharmamonSVG(p, { interactive: true })}
                </div>
                <div style="font-size:.74rem;color:var(--mut);margin-top:2px">คลิกที่อวัยวะ/ไอคอนเรืองแสงรอบตัวเพื่อดูคำอธิบาย SE</div>
                <div class="pm-chip-row" style="justify-content:center;margin:8px 0 0">
                  ${embs.map((e, i) => `<button class="pm-chip ${i === ui.activeEmbIdx ? 'active' : ''}" data-emb-btn="${i}">${esc(D.SE_EMBLEMS[e.type]?.short || e.type)}</button>`).join('')}
                </div>
                ${activeEmb ? `
                  <div class="pm-hotspot-box">
                    <div style="font-weight:700;margin-bottom:2px">${esc(activeEmb.title)}</div>
                    <div>${esc(activeEmb.desc)}</div>
                  </div>
                ` : ''}
                ${p.partner ? `<div style="margin-top:8px;font-size:.78rem;color:var(--mut)">คู่หู: <b>${esc(p.partner)}</b></div>` : ''}
              </div>

              <div>
                <div style="padding:10px 12px;border-radius:10px;background:rgba(94,234,212,0.1);font-size:.85rem;line-height:1.5;margin-bottom:10px">
                  <strong>จุดจำออกสอบ:</strong> ${esc(p.pearls)}
                </div>
                <div class="pm-spec-grid">
                  <div class="pm-spec-box kill">
                    <strong>✓ เชื้อที่ฆ่าได้ / ข้อบ่งใช้เด่น</strong>
                    <ul>${(p.kills || []).map(k => `<li>${esc(k)}</li>`).join('')}</ul>
                  </div>
                  <div class="pm-spec-box trap">
                    <strong>✕ ไม่คลุม / กับดักข้อสอบ</strong>
                    <ul>${(p.traps || []).map(t => `<li>${esc(t)}</li>`).join('')}</ul>
                  </div>
                </div>
                <div class="pm-spec-box" style="margin-bottom:10px">
                  <strong>PK / การดูดซึม &amp; ปรับโดส:</strong> ${esc(p.pk)}
                </div>

                ${chain && chain.members.length > 1 ? `
                  <div style="margin-bottom:10px">
                    <div style="font-size:.78rem;font-weight:700;color:var(--mut);margin-bottom:4px">สายวิวัฒนาการเดียวกัน (${esc(chain.title)})</div>
                    <div class="pm-chip-row" style="margin:0">
                      ${chain.members.map(id => {
                        const sib = D.byId[id];
                        return sib ? `<button class="pm-chip ${id === p.id ? 'active' : ''}" data-jump-id="${id}">${esc(sib.name)}</button>` : '';
                      }).join('')}
                    </div>
                  </div>
                ` : ''}

                ${teams.length ? `
                  <div style="margin-bottom:8px;font-size:.82rem">
                    <strong>Tag-Team:</strong> ${teams.map(t => `<span class="pm-se-dot">${esc(t.drugNames)} — ${esc(t.title)}</span>`).join(' ')}
                  </div>
                ` : ''}
                ${rivals.length ? `
                  <div style="font-size:.82rem">
                    <strong>Rivals (ห้ามคู่):</strong> ${rivals.map(r => `<span class="pm-se-dot" style="color:#f43f5e">${esc(r.rightLabel)} (${esc(r.danger)})</span>`).join(' ')}
                  </div>
                ` : ''}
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

      container.innerHTML = `
        <div class="pm-wrap">
          <div class="pm-hero">
            <div>
              <h1>Pharmamon <span class="pm-hero-sub">Antibiotics · Bauhaus Overlap Edition</span></h1>
            </div>
            <div class="pm-progress-pill" title="ความจำ Pharmamon (ซิงก์อัตโนมัติในบัญชีของคุณ)">
              <span>จำได้ <b>${st.done}/${st.total}</b> (${st.pct}%)</span>
              <div class="pm-prog-bar"><div class="pm-prog-fill" style="width:${st.pct}%"></div></div>
            </div>
          </div>

          <div class="pm-tabs">
            <button class="pm-tab ${ui.tab === 'dex' ? 'active' : ''}" data-tab="dex">Pharmadex (${D.PHARMAMONS.length})</button>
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
      container.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => {
        ui.tab = b.dataset.tab;
        if (ui.tab === 'drill' && !ui.drillQ) buildDrillQuestion();
        paint();
      });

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

      container.querySelectorAll('[data-group]').forEach(b => b.onclick = () => {
        ui.group = b.dataset.group;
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
        const rightId = b.counters[0];
        const rightDrug = D.byId[rightId];
        const traps = (b.trapIds || []).map(id => D.byId[id]).filter(Boolean);
        const others = D.PHARMAMONS.filter(p => !b.counters.includes(p.id) && !b.trapIds.includes(p.id)).sort(() => Math.random() - 0.5);
        const opts = [rightDrug, ...traps, ...others].slice(0, 4).sort(() => Math.random() - 0.5);
        ui.drillQ = { kind: 'boss', boss: b, rightDrug, opts };
        ui.drillAnswered = null;
        paint();
      });

      // Modal events
      const bd = container.querySelector('#pmBackdrop');
      if (bd) {
        bd.onclick = e => { if (e.target === bd) { ui.modalId = null; paint(); } };
        const closeBtn = container.querySelector('#pmCloseModal');
        if (closeBtn) closeBtn.onclick = () => { ui.modalId = null; paint(); };
        const togBtn = container.querySelector('#pmToggleMastery');
        if (togBtn) togBtn.onclick = () => { toggleMastery(ui.modalId); paint(); };
        container.querySelectorAll('[data-emb-btn], .pm-emblem-btn').forEach(el => {
          el.onclick = () => {
            ui.activeEmbIdx = +(el.dataset.embBtn ?? el.dataset.emblemIdx ?? 0);
            paint();
          };
        });
        container.querySelectorAll('[data-jump-id]').forEach(b => b.onclick = () => {
          ui.modalId = b.dataset.jumpId;
          ui.activeEmbIdx = 0;
          paint();
        });
      }

      // Drill events
      container.querySelectorAll('[data-dmode]').forEach(b => b.onclick = () => {
        ui.drillMode = b.dataset.dmode;
        buildDrillQuestion();
        paint();
      });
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
