/* Doctor Mode — 3-Col Compact Horizontal ID Grid + 3-Level Review Aura/Wings + Click-to-Open Full 3-Zone Clinical ID Detail */
(function () {
  'use strict';

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  /* 3-Level Review Overlays: Lv1 = soft pastel rainbow aura, Lv2 = rainbow + extra winks, Lv3 = feathered angel wings + golden halo */
  function reviewOverlayHTML(lv, kind, uid, isChild) {
    if (!lv || lv < 1) return '';
    const isPortrait = kind === 'portrait';
    const aura = `<div class="dm-rev-aura dm-rev-aura-${lv}" aria-hidden="true"></div>`;
    const haloY = isPortrait ? 19 : (isChild ? 84 : 42);
    const wingY = isChild ? 156 : 122;

    if (isPortrait) {
      let s = '';
      if (lv >= 2) {
        s += `<g>
          <path class="dm-wink-fast" d="M24,32 l2.2,5.6 l5.6,2.2 l-5.6,2.2 l-2.2,5.6 l-2.2,-5.6 l-5.6,-2.2 l5.6,-2.2 Z" fill="#fde047" style="animation-delay:0s"/>
          <path class="dm-wink-fast" d="M136,36 l2,5 l5,2 l-5,2 l-2,5 l-2,-5 l-5,-2 l5,-2 Z" fill="#5eead4" style="animation-delay:.6s"/>
          <path class="dm-wink-fast" d="M22,146 l2,5 l5,2 l-5,2 l-2,5 l-2,-5 l-5,-2 l5,-2 Z" fill="#f472b6" style="animation-delay:1.2s"/>
          <path class="dm-wink-fast" d="M138,150 l2.2,5.5 l5.5,2.2 l-5.5,2.2 l-2.2,5.5 l-2.2,-5.5 l-5.5,-2.2 l5.5,-2.2 Z" fill="#a78bfa" style="animation-delay:1.7s"/>
          <circle class="dm-wink-fast" cx="122" cy="22" r="2.2" fill="#38bdf8" style="animation-delay:.3s"/>
        </g>`;
      }
      if (lv >= 3) {
        s += `<g class="dm-angel-halo" filter="url(#dm-hgl-${uid})">
          <ellipse cx="80" cy="${haloY}" rx="28" ry="6.2" fill="none" stroke="#fde047" stroke-width="3.8" opacity="0.96"/>
          <ellipse cx="80" cy="${haloY}" rx="28" ry="6.2" fill="none" stroke="#ffffff" stroke-width="1.3" opacity="0.95"/>
        </g>`;
      }
      return aura + (s ? `<svg class="dm-rev-over" viewBox="0 0 160 200" aria-hidden="true"><defs><filter id="dm-hgl-${uid}" x="-40%" y="-80%" width="180%" height="260%"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>${s}</svg>` : '');
    }

    const vb = kind === 'mini' ? '26 30 148 242' : '0 0 200 274';
    let s = '';
    if (lv >= 3) {
      s += `<g filter="url(#dm-hgl-${uid})">
        <g class="dm-wing-l" style="transform-origin:86px ${wingY + 10}px">
          <path d="M84,${wingY} C52,${wingY - 26} 28,${wingY - 30} 22,${wingY - 12} C18,${wingY + 2} 34,${wingY + 14} 52,${wingY + 18} C36,${wingY + 21} 28,${wingY + 32} 37,${wingY + 39} C46,${wingY + 46} 64,${wingY + 38} 80,${wingY + 26} Z" fill="url(#dm-wg-${uid})" opacity="0.88"/>
          <path d="M82,${wingY + 5} C58,${wingY - 14} 40,${wingY - 16} 36,${wingY - 4} C34,${wingY + 6} 47,${wingY + 14} 62,${wingY + 18} C51,${wingY + 21} 47,${wingY + 28} 54,${wingY + 33} C61,${wingY + 36} 72,${wingY + 30} 80,${wingY + 22} Z" fill="#ffffff" opacity="0.65"/>
        </g>
        <g class="dm-wing-r" style="transform-origin:114px ${wingY + 10}px">
          <path d="M116,${wingY} C148,${wingY - 26} 172,${wingY - 30} 178,${wingY - 12} C182,${wingY + 2} 166,${wingY + 14} 148,${wingY + 18} C164,${wingY + 21} 172,${wingY + 32} 163,${wingY + 39} C154,${wingY + 46} 136,${wingY + 38} 120,${wingY + 26} Z" fill="url(#dm-wg-${uid})" opacity="0.88"/>
          <path d="M118,${wingY + 5} C142,${wingY - 14} 160,${wingY - 16} 164,${wingY - 4} C166,${wingY + 6} 153,${wingY + 14} 138,${wingY + 18} C149,${wingY + 21} 153,${wingY + 28} 146,${wingY + 33} C139,${wingY + 36} 128,${wingY + 30} 120,${wingY + 22} Z" fill="#ffffff" opacity="0.65"/>
        </g>
      </g>
      <g class="dm-angel-halo" filter="url(#dm-hgl-${uid})">
        <ellipse cx="100" cy="${haloY}" rx="22" ry="5.5" fill="none" stroke="#fde047" stroke-width="3.8" opacity="0.98"/>
        <ellipse cx="100" cy="${haloY}" rx="22" ry="5.5" fill="none" stroke="#ffffff" stroke-width="1.3" opacity="0.96"/>
      </g>`;
    }
    if (lv >= 2) {
      s += `<g>
        <path class="dm-wink-fast" d="M44,68 l2.4,6 l6,2.4 l-6,2.4 l-2.4,6 l-2.4,-6 l-6,-2.4 l6,-2.4 Z" fill="#fde047" style="animation-delay:0s"/>
        <path class="dm-wink-fast" d="M156,74 l2.2,5.6 l5.6,2.2 l-5.6,2.2 l-2.2,5.6 l-2.2,-5.6 l-5.6,-2.2 l5.6,-2.2 Z" fill="#5eead4" style="animation-delay:.5s"/>
        <path class="dm-wink-fast" d="M34,126 l2.1,5.2 l5.2,2.1 l-5.2,2.1 l-2.1,5.2 l-2.1,-5.2 l-5.2,-2.1 l5.2,-2.1 Z" fill="#f472b6" style="animation-delay:1s"/>
        <path class="dm-wink-fast" d="M166,132 l2.3,5.8 l5.8,2.3 l-5.8,2.3 l-2.3,5.8 l-2.3,-5.8 l-5.8,-2.3 l5.8,-2.3 Z" fill="#a78bfa" style="animation-delay:1.5s"/>
        <path class="dm-wink-fast" d="M46,192 l2,5 l5,2 l-5,2 l-2,5 l-2,-5 l-5,-2 l5,-2 Z" fill="#38bdf8" style="animation-delay:.8s"/>
        <path class="dm-wink-fast" d="M154,196 l2,5 l5,2 l-5,2 l-2,5 l-2,-5 l-5,-2 l5,-2 Z" fill="#fb7185" style="animation-delay:1.35s"/>
        <path class="dm-wink-fast" d="M72,48 l1.6,4 l4,1.6 l-4,1.6 l-1.6,4 l-1.6,-4 l-4,-1.6 l4,-1.6 Z" fill="#6ee7b7" style="animation-delay:.3s"/>
        <path class="dm-wink-fast" d="M130,50 l1.6,4 l4,1.6 l-4,1.6 l-1.6,4 l-1.6,-4 l-4,-1.6 l4,-1.6 Z" fill="#fde047" style="animation-delay:1.85s"/>
        <circle class="dm-wink-fast" cx="62" cy="164" r="2.4" fill="#f9a8d4" style="animation-delay:1.1s"/>
        <circle class="dm-wink-fast" cx="138" cy="166" r="2.4" fill="#7dd3fc" style="animation-delay:.6s"/>
      </g>`;
    }
    return aura + (s ? `<svg class="dm-rev-over" viewBox="${vb}" aria-hidden="true"><defs>
      <linearGradient id="dm-wg-${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="52%" stop-color="#e0f2fe"/>
        <stop offset="100%" stop-color="#fde68a"/>
      </linearGradient>
      <filter id="dm-hgl-${uid}" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="2.6" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter></defs>${s}</svg>` : '');
  }

  function renderReviewDots(cardId, lv, compact) {
    const tips = [
      'ทวนรอบ 1: แสงสายรุ้งอ่อน',
      'ทวนรอบ 2: แสงสายรุ้ง + วิบวับเพิ่มขึ้น',
      'ทวนรอบ 3: ปีกและวงแหวนนางฟ้า'
    ];
    return `<div class="dm-rev-dots${compact ? ' is-sm' : ''}" title="ติ๊กทวน 3 รอบ (กดซ้ำเพื่อลดรอบ)">
      ${[1, 2, 3].map(n => `
        <button type="button" class="dm-rev-dot dm-rev-dot-${n}${lv >= n ? ' on' : ''}" data-rev-set="${esc(cardId)}|${n}" title="${tips[n - 1]}" aria-label="${tips[n - 1]}">${n === 3 && lv >= 3 ? '✦' : (lv >= n ? '✓' : n)}</button>
      `).join('')}
    </div>`;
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
      mode: 'cards',
      system: 'all',
      neuroGroup: 'all',
      mskGroup: 'all',
      subGroup: 'all',
      symptom: 'all',
      reviewFilter: 'all',
      q: '',
      blind: !!S.doctorModeBlind,
      openCardId: focusCardId && cards.some(c => c.id === focusCardId) ? focusCardId : '',
      revealed: {},
      zoomCardId: '',
      zoomType: ''
    };
    const diffRoomState = {
      famIdx: 0,
      blind: false,
      filters: { nature: 'all', zone: 'all', age: 'all' },
      selectedId: 'osteosarcoma',
      vsIds: [],
      vsOpen: false,
      blitzActive: false,
      blitzQIdx: 0,
      blitzScore: 0
    };

    /* จำตำแหน่งล่าสุด — เปิดใหม่กลับไปที่การ์ดโรค/ตัวกรองเดิมเสมอ (เก็บในเครื่อง + ซิงก์ใน S) */
    const REMEMBER_KEYS = ['system', 'neuroGroup', 'mskGroup', 'subGroup', 'symptom', 'reviewFilter', 'q', 'openCardId', 'lastCardId'];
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

    function getReviewLevel(id) {
      const rec = S.doctorMode && S.doctorMode[id];
      if (!rec) return 0;
      if (typeof rec.level === 'number') return Math.max(0, Math.min(3, rec.level));
      return rec.done ? 1 : 0;
    }
    function isMastered(id) {
      return getReviewLevel(id) >= 1;
    }
    function setReviewLevel(id, targetLv) {
      if (!S.doctorMode) S.doctorMode = {};
      const cur = getReviewLevel(id);
      const next = cur === targetLv ? targetLv - 1 : targetLv;
      S.doctorMode[id] = { level: next, done: next > 0, updated: Date.now() };
      saveState();
    }
    function isChildCard(card) {
      return card.systemId === 'peds' || card.artKey === 'hydro';
    }
    function isRevealed(cardId, key) {
      return !ui.blind || !!ui.revealed[cardId + '|' + key];
    }

    function headlineCutpoint(card) {
      const first = (card.cutpoints || [])[0];
      if (!first) return '';
      return first.displayValue || '';
    }

    const ENRICH_MAP = window.DOCTOR_ENRICH_DATA || {};
    const PM_DATA = window.PHARMAMON_DATA;
    const PM_ART = window.PHARMAMON_ART;
    const pmById = new Map();
    if (PM_DATA && Array.isArray(PM_DATA.PHARMAMONS)) {
      PM_DATA.PHARMAMONS.forEach(p => pmById.set(p.id, p));
    }

    function getEnrich(cardId) {
      return ctx.showTxPatho ? (ENRICH_MAP[cardId] || null) : null;
    }

    function resolvePokedrug(drugId, displayName, explicitForm) {
      if (!drugId) return null;
      const p = pmById.get(drugId);
      if (!p) return null;
      let form = null;
      if (Array.isArray(p.forms) && p.forms.length > 1) {
        if (explicitForm) {
          form = p.forms.find(f => f.id === explicitForm) || null;
        }
        if (!form && displayName) {
          const low = String(displayName).toLowerCase();
          form = p.forms.find(f => {
            const keys = [f.id, f.short, f.name, ...(f.aliases || [])].filter(Boolean);
            return keys.some(k => {
              const kl = String(k).toLowerCase();
              return kl.length >= 3 && (low.includes(kl) || kl.includes(low));
            });
          }) || null;
        }
      }
      return { drug: p, form };
    }

    function renderPathoSection(card) {
      const en = getEnrich(card.id);
      if (!en || !en.patho) return '';
      const rev = isRevealed(card.id, 'patho');
      return `
        <div class="dm-sec dm-patho-sec${rev ? '' : ' dm-blurred'}" data-reveal="${esc(card.id)}|patho">
          <div class="dm-sec-h">
            <span>PATHOPHYSIOLOGY &amp; OVERVIEW</span>
            <small>${ui.blind ? 'แตะเพื่อเฉลยกลไกโรค' : 'กลไกและภาพรวมโรค'}</small>
          </div>
          <p class="dm-patho-txt">${rev ? esc(en.patho) : 'แตะเพื่อเฉลยรายละเอียดและ Pathophysiology ของโรคนี้…'}</p>
        </div>
      `;
    }

    function renderTreatmentSection(card, dark) {
      const en = getEnrich(card.id);
      if (!en || !Array.isArray(en.tx) || !en.tx.length) return '';

      const linesHtml = en.tx.map(tier => {
        const ln = tier.line || 1;
        const rev = isRevealed(card.id, 'tx-' + ln);
        const drugsHtml = (tier.drugs || []).map(d => {
          const hit = d.id ? resolvePokedrug(d.id, d.name, d.form) : null;
          if (hit && PM_ART) {
            const p = hit.drug;
            const f = hit.form;
            const svg = PM_ART.renderPharmamonSVG(p, { isDark: dark, showEmblems: false, showHalo: false, form: f });
            const pkmName = (f && f.short) ? `${p.pkmRef} · ${f.short}` : p.pkmRef;
            const titleTip = `เปิดการ์ดยา ${p.name} (${p.pkmRef}) ใน Pokedrug`;
            return `
              <button type="button" class="dm-tx-poke" data-open-pokedrug="${esc(p.id)}"${f ? ` data-open-pokeform="${esc(f.id)}"` : ''} title="${esc(titleTip)}">
                <span class="dm-tx-poke-art" aria-hidden="true">${svg}</span>
                <span class="dm-tx-poke-info">
                  <strong class="dm-tx-poke-name">${esc(d.name)} <span class="dm-tx-ext">↗</span></strong>
                  <span class="dm-tx-poke-sub">${esc(d.role || pkmName)}</span>
                </span>
              </button>
            `;
          }
          return `
            <div class="dm-tx-pill">
              <strong class="dm-tx-pill-name">${esc(d.name)}</strong>
              ${d.role ? `<span class="dm-tx-pill-sub">${esc(d.role)}</span>` : ''}
            </div>
          `;
        }).join('');

        return `
          <div class="dm-tx-row dm-tx-l${ln}${rev ? '' : ' dm-blurred'}" data-reveal="${esc(card.id)}|tx-${ln}">
            <div class="dm-tx-row-head">
              <span class="dm-tx-badge dm-tx-b${ln}">${esc(tier.title || (ln === 1 ? '1st Line' : ln === 2 ? '2nd Line' : '3rd Line'))}</span>
              ${tier.note ? `<span class="dm-tx-note">${rev ? esc(tier.note) : 'แตะแถวนี้เพื่อเฉลยแนวทางการรักษา'}</span>` : ''}
            </div>
            <div class="dm-tx-drugs">
              ${rev ? drugsHtml : '<span class="dm-tx-hidden-hint">แตะเพื่อเฉลยยารักษาโรค</span>'}
            </div>
          </div>
        `;
      }).join('');

      return `
        <div class="dm-sec dm-tx-sec">
          <div class="dm-sec-h">
            <span>TREATMENT LADDER (1ST → 2ND → 3RD LINE)</span>
            <small>${ui.blind ? 'แตะแต่ละขั้นเพื่อเฉลย' : 'กดโปเกม่อนเพื่อเปิดการ์ดยา Pokedrug ↗'}</small>
          </div>
          <div class="dm-tx-ladder">${linesHtml}</div>
        </div>
      `;
    }

    function renderMiniFirstLinePokes(card, dark) {
      if (ui.blind || !PM_ART) return '';
      const en = getEnrich(card.id);
      if (!en || !Array.isArray(en.tx) || !en.tx.length) return '';
      const firstLine = en.tx[0];
      const pokes = [];
      const seen = new Set();
      for (const d of (firstLine.drugs || [])) {
        if (!d.id) continue;
        const hit = resolvePokedrug(d.id, d.name, d.form);
        if (!hit) continue;
        const key = hit.form ? `${hit.drug.id}@${hit.form.id}` : hit.drug.id;
        if (seen.has(key)) continue;
        seen.add(key);
        pokes.push({ d, hit });
        if (pokes.length >= 3) break;
      }
      if (!pokes.length) return '';
      return `<div class="dm-mini-pokes" title="ยา 1st Line (กดเปิดใน Pokedrug)">${pokes.map(({ d, hit }) => `
        <button type="button" class="dm-mini-poke-btn" data-open-pokedrug="${esc(hit.drug.id)}"${hit.form ? ` data-open-pokeform="${esc(hit.form.id)}"` : ''} title="1st Line: ${esc(d.name)} (${esc(hit.drug.pkmRef)}) — กดเปิด Pokedrug">
          ${PM_ART.renderPharmamonSVG(hit.drug, { isDark: dark, showEmblems: false, showHalo: false, form: hit.form })}
        </button>
      `).join('')}</div>`;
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

    /* Compact Horizontal ID Card for 3-Column Grid Overview */
    function renderCompactCard(card, dark) {
      const lv = getReviewLevel(card.id);
      const child = isChildCard(card);
      const cutStr = headlineCutpoint(card);
      const cuesHtml = (card.portrait.cues || []).slice(0, 2).map(q =>
        `<span class="dm-cue-pill${ui.blind ? ' dm-blurred' : ''}">${ui.blind ? '•••' : esc(q)}</span>`
      ).join('');

      return `
        <article class="dm-card dm-mini-card${lv ? ` is-mastered is-lv${lv}` : ''}" data-open-card="${esc(card.id)}" style="--dm-accent:${card.accent}">
          <header class="dm-id-header dm-mini-header">
            <div class="dm-mini-head-l">
              <div class="dm-id-kicker">${esc(card.systemLabel)}</div>
              <h2 class="dm-mini-title${ui.blind ? ' dm-blurred' : ''}">${ui.blind ? '??? (แตะทายโรค)' : esc(card.title)}</h2>
            </div>
            <div class="dm-mini-head-r">
              ${renderReviewDots(card.id, lv, true)}
              <div class="dm-holo-seal dm-holo-sm"><span>${esc(card.code)}</span></div>
            </div>
          </header>

          <div class="dm-mini-body">
            <!-- Left: ID Portrait -->
            <div class="dm-art-box dm-mini-id dm-stage">
              ${reviewOverlayHTML(lv, 'portrait', 'gp-' + card.id, child)}
              ${ART.portraitSVG(card, dark, 'g')}
            </div>

            <!-- Middle: Mini Floating Full-Body TAN + Rainbow / Angel Overlay -->
            <div class="dm-mini-float-slot">
              <div class="dm-mini-float-inner dm-stage">
                ${reviewOverlayHTML(lv, 'mini', 'gm-' + card.id, child)}
                ${ART.fullBodySVG(card, dark, 'gm', true)}
              </div>
            </div>

            <!-- Right: Concise Clinical Info -->
            <div class="dm-mini-info">
              <div class="dm-mini-th">${ui.blind ? 'สังเกตอาการจากภาพด้านซ้าย' : esc(card.thTitle)}</div>
              <div class="dm-cues">${cuesHtml}</div>
              ${cutStr ? `<div class="dm-mini-cut${ui.blind ? ' dm-blurred' : ''}">${ui.blind ? 'Cutpoint ซ่อนอยู่' : esc(cutStr)}</div>` : ''}
              <div class="dm-mini-foot">
                ${renderMiniFirstLinePokes(card, dark) || '<div class="dm-barcode dm-barcode-sm"></div>'}
                <span class="dm-mini-more">ดูการ์ดเต็ม →</span>
              </div>
            </div>
          </div>
        </article>
      `;
    }

    /* Full 3-Zone Detail Card */
    function renderDetailCard(card, dark) {
      const lv = getReviewLevel(card.id);
      const child = isChildCard(card);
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

        <article class="dm-card${lv ? ` is-mastered is-lv${lv}` : ''}" id="dm-card-${esc(card.id)}" style="--dm-accent:${card.accent}">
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
              <div class="dm-rev-wrap-det">
                <span class="dm-rev-lbl">${lv === 3 ? 'รอบ 3 นางฟ้า' : lv === 2 ? 'รอบ 2 วิบวับ' : lv === 1 ? 'รอบ 1 สายรุ้ง' : 'ทวน 3 รอบ'}</span>
                ${renderReviewDots(card.id, lv, false)}
              </div>
              <div class="dm-holo-seal" title="Case ${esc(card.code)}"><span>${esc(card.code)}</span></div>
            </div>
          </header>

          <div class="dm-zones">
            <section class="dm-zone dm-zone-id">
              <div class="dm-panel dm-id-frame">
                <div class="dm-strip-lbl"><span>ID PHOTO</span><span>#${esc(card.code)}</span></div>
                <div class="dm-art-box dm-art-id dm-stage" data-zoom-card="${esc(card.id)}" data-zoom-type="portrait" title="แตะเพื่อขยายดูชัด ๆ">
                  ${reviewOverlayHTML(lv, 'portrait', 'dp-' + card.id, child)}
                  ${ART.portraitSVG(card, dark, 'd')}
                </div>
                <div class="dm-cues">${portraitCues}</div>
              </div>
            </section>

            <section class="dm-zone dm-zone-body">
              <div class="dm-panel dm-body-stage">
                <div class="dm-strip-lbl"><span>HEIGHT SCALE (CM)</span><span>IDA PEDESTAL</span></div>
                <div class="dm-art-box dm-art-body dm-stage" data-zoom-card="${esc(card.id)}" data-zoom-type="body" title="แตะเพื่อขยายดูชัด ๆ">
                  ${reviewOverlayHTML(lv, 'body', 'db-' + card.id, child)}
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
                ${renderPathoSection(card)}
                <div class="dm-sec">
                  <div class="dm-sec-h"><span>LABS TO ORDER</span><small>สีเข้ม = ส่งคัดกรองแรก</small></div>
                  <div class="dm-labs">${labsHtml}</div>
                </div>
                <div class="dm-sec">
                  <div class="dm-sec-h"><span>KEY CUTPOINTS (VISUAL GAUGE)</span><small>${ui.blind ? 'แตะแต่ละแถบเพื่อเฉลย' : 'เชื่อมตรงกับ Numbers'}</small></div>
                  <div class="dm-gauges">${(card.cutpoints || []).map(cp => renderGauge(card, cp)).join('')}</div>
                </div>
                ${renderMiniTree(card)}
                ${renderTreatmentSection(card, dark)}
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
        if (ui.reviewFilter && ui.reviewFilter !== 'all') {
          const lv = getReviewLevel(c.id);
          if (ui.reviewFilter === 'todo' && lv > 0) return false;
          if (ui.reviewFilter === '1' && lv !== 1) return false;
          if (ui.reviewFilter === '2' && lv !== 2) return false;
          if (ui.reviewFilter === '3' && lv !== 3) return false;
        }
        if (q) {
          const en = getEnrich(c.id);
          const enTxt = en ? (en.patho + ' ' + (en.tx || []).map(t => (t.note || '') + ' ' + (t.drugs || []).map(d => d.name + ' ' + (d.role || '')).join(' ')).join(' ')) : '';
          const hay = (c.title + ' ' + c.thTitle + ' ' + c.searchTerms + ' ' + c.systemLabel + ' ' + enTxt).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
    }

    function draw() {
      const dark = isDmDark();
      const list = filteredCards();
      const masteredCount = cards.filter(c => getReviewLevel(c.id) >= 1).length;
      const lv1Count = cards.filter(c => getReviewLevel(c.id) === 1).length;
      const lv2Count = cards.filter(c => getReviewLevel(c.id) === 2).length;
      const lv3Count = cards.filter(c => getReviewLevel(c.id) === 3).length;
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
                <p>การ์ดคนไข้ ID สไตล์ <b>TAN โปร่งแสง + อวัยวะเรืองแสงตามโรค</b> · กดตุ้ม <b>1·2·3</b> เพื่อทวน 3 รอบ (สายรุ้ง → วิบวับ → นางฟ้า)</p>
              </div>
              <div class="dm-hero-controls">
                <div class="dm-progress-box">
                  <div class="dm-progress-txt">ทวนแล้ว <b>${masteredCount}/${cards.length}</b> (${pct}%) · รอบ1: <b>${lv1Count}</b> · รอบ2: <b>${lv2Count}</b> · ✦นางฟ้า: <b>${lv3Count}</b></div>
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

            ${!openCard && ctx.showDiffRoom && window.DOCTOR_DIFF_ROOM ? `
              <div class="dm-mode-bar" role="tablist" aria-label="โหมด Doctor Mode">
                <button type="button" class="dm-mode-tab${ui.mode !== 'diff' ? ' on' : ''}" data-dm-mode="cards">การ์ดคนไข้ (${cards.length})</button>
                <button type="button" class="dm-mode-tab${ui.mode === 'diff' ? ' on' : ''}" data-dm-mode="diff">ห้องแยกโรคด่วน (${window.DOCTOR_DIFF_ROOM.FAMILIES.length} Family)</button>
              </div>
            ` : ''}

            ${!openCard && ui.mode !== 'diff' ? `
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
                <small>รอบทวน:</small>
                <button type="button" class="dm-sym-chip${ui.reviewFilter === 'all' ? ' on' : ''}" data-rvf="all">ทั้งหมด</button>
                <button type="button" class="dm-sym-chip${ui.reviewFilter === 'todo' ? ' on' : ''}" data-rvf="todo">ยังไม่ทวน (${cards.length - masteredCount})</button>
                <button type="button" class="dm-sym-chip${ui.reviewFilter === '1' ? ' on' : ''}" data-rvf="1">รอบ 1 สายรุ้ง (${lv1Count})</button>
                <button type="button" class="dm-sym-chip${ui.reviewFilter === '2' ? ' on' : ''}" data-rvf="2">รอบ 2 วิบวับ (${lv2Count})</button>
                <button type="button" class="dm-sym-chip${ui.reviewFilter === '3' ? ' on' : ''}" data-rvf="3">✦ รอบ 3 นางฟ้า (${lv3Count})</button>
              </div>
              <div class="dm-symptom-bar">
                <small>กรองตามอาการเด่น:</small>
                <button type="button" class="dm-sym-chip${ui.symptom === 'all' ? ' on' : ''}" data-sym="all">ทั้งหมด</button>
                ${D.SYMPTOM_FILTERS.map(sf => `<button type="button" class="dm-sym-chip${ui.symptom === sf.id ? ' on' : ''}" data-sym="${esc(sf.id)}">${esc(sf.label)}</button>`).join('')}
              </div>
            ` : ''}
          </div>

          ${openCard
            ? renderDetailCard(openCard, dark)
            : (ui.mode === 'diff' && ctx.showDiffRoom && window.DOCTOR_DIFF_ROOM)
              ? `<div id="dmDiffRoomHost"></div>`
              : `${(ctx.showTower && window.DOCTOR_MODE_MAP) ? window.DOCTOR_MODE_MAP.renderTowerCardHTML(S, { mode: 'overview' }) : ''}
                 <div class="dm-grid-3col">${list.length ? list.map(c => renderCompactCard(c, dark)).join('') : '<p class="empty">ไม่พบการ์ดคนไข้ที่ตรงกับคำค้น — ลองล้างตัวกรองดูนะครับ</p>'}</div>`
          }

          ${zoomCard ? `
            <div class="dm-lightbox" id="dmLightbox">
              <div class="dm-lightbox-inner">
                <div class="dm-lightbox-h">
                  <b>${esc(zoomCard.title)} — ${ui.zoomType === 'portrait' ? 'ID Portrait' : 'Full-Body + TAN Pedestal'}</b>
                  <button type="button" class="dm-lightbox-close" id="dmCloseZoom">✕</button>
                </div>
                <div class="dm-lightbox-svg dm-stage">
                  ${reviewOverlayHTML(getReviewLevel(zoomCard.id), ui.zoomType === 'portrait' ? 'portrait' : 'body', 'z-' + zoomCard.id, isChildCard(zoomCard))}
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
      container.querySelectorAll('[data-rvf]').forEach(btn => { btn.onclick = () => { ui.reviewFilter = btn.dataset.rvf; draw(); }; });

      container.querySelectorAll('[data-rev-set]').forEach(btn => {
        btn.onclick = e => {
          e.stopPropagation();
          const parts = btn.dataset.revSet.split('|');
          setReviewLevel(parts[0], +parts[1]);
          draw();
        };
      });

      container.querySelectorAll('[data-open-card]').forEach(el => {
        el.onclick = e => {
          if (e.target.closest('[data-rev-set]') || e.target.closest('[data-open-pokedrug]')) return;
          ui.openCardId = el.dataset.openCard;
          ui.revealed = {};
          draw();
          scrollTopFn();
        };
      });

      container.querySelectorAll('[data-open-pokedrug]').forEach(btn => {
        btn.onclick = e => {
          e.preventDefault();
          e.stopPropagation();
          const drugId = btn.dataset.openPokedrug;
          const formId = btn.dataset.openPokeform || '';
          if (!drugId) return;
          if (typeof ctx.onOpenDrug === 'function') {
            ctx.onOpenDrug(drugId, formId);
          } else {
            location.hash = '#/pharmamon?drug=' + encodeURIComponent(drugId) + (formId ? '&form=' + encodeURIComponent(formId) : '');
          }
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

      /* Legacy master button fallback */
      container.querySelectorAll('[data-master]').forEach(btn => { btn.onclick = () => { setReviewLevel(btn.dataset.master, 1); draw(); }; });

      container.querySelectorAll('[data-reveal]').forEach(el => {
        el.onclick = e => {
          if (!ui.blind || e.target.closest('a') || e.target.closest('[data-open-pokedrug]')) return;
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
          ui.revealed[cid + '|patho'] = true;
          ui.revealed[cid + '|tx-1'] = true;
          ui.revealed[cid + '|tx-2'] = true;
          ui.revealed[cid + '|tx-3'] = true;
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

      container.querySelectorAll('[data-dm-mode]').forEach(btn => {
        btn.onclick = () => {
          ui.mode = btn.dataset.dmMode;
          draw();
        };
      });

      const diffHost = container.querySelector('#dmDiffRoomHost');
      if (diffHost && ctx.showDiffRoom && window.DOCTOR_DIFF_ROOM) {
        window.DOCTOR_DIFF_ROOM.renderDiffRoom(diffHost, {
          dark: isDmDark(),
          cards,
          roomState: diffRoomState,
          onPickCard: cid => {
            ui.openCardId = cid;
            ui.revealed = {};
            draw();
            scrollTopFn();
          }
        });
      }

      if (ctx.showTower && window.DOCTOR_MODE_MAP) {
        window.DOCTOR_MODE_MAP.bindTowerCard(container, S, {
          save: saveState,
          onChange: () => draw(),
          onPickCard: cid => {
            ui.openCardId = cid;
            ui.revealed = {};
            draw();
            scrollTopFn();
          }
        });
      }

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
