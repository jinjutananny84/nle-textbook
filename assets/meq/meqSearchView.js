/* MEQ Search Guide (#/meq/guide) & Search Drills (#/meq/drill) — Search x Approach PLO 12.2 */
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

  async function loadGuideFile() {
    const r = await fetch('data/meq/search/guide.json');
    if (!r.ok) throw new Error('โหลด data/meq/search/guide.json ไม่สำเร็จ');
    return r.json();
  }
  async function loadGuide() {
    const ov = window.NLE_SYNC && window.NLE_SYNC.getContent ? window.NLE_SYNC.getContent('meqGuide') : null;
    if (ov && Array.isArray(ov.sections)) return ov;
    if (CACHE.guide) return CACHE.guide;
    const r = await fetch('data/meq/search/guide.json');
    if (!r.ok) throw new Error('โหลด data/meq/search/guide.json ไม่สำเร็จ');
    CACHE.guide = await r.json();
    return CACHE.guide;
  }

  async function loadDrills() {
    if (CACHE.drills) return CACHE.drills;
    const r = await fetch('data/meq/search/drills.json');
    if (!r.ok) throw new Error('โหลด data/meq/search/drills.json ไม่สำเร็จ');
    CACHE.drills = await r.json();
    return CACHE.drills;
  }

  const SEC_ICON_MAP = {
    compass: 'trail',
    target: 'spark',
    search: 'flask',
    ai: 'bulb',
    robot: 'bulb',
    paper: 'book',
    file: 'book',
    book: 'book',
    quote: 'link',
    calc: 'chart'
  };

  const TOPIC_LABELS = {
    all: 'ทั้งหมด',
    source: 'เลือกแหล่งข้อมูล',
    symbol: 'สัญลักษณ์ PubMed',
    string: 'เขียน Search String',
    ai: 'ใช้ AI & PDPA',
    design: 'Study Design',
    calc: 'คำนวณ NNT / CI / RR',
    appraise: 'Critical Appraisal',
    vancouver: 'อ้างอิง Vancouver'
  };

  function copyText(text, btn) {
    const done = () => {
      if (!btn) return;
      const orig = btn.dataset.orig || btn.innerHTML;
      btn.dataset.orig = orig;
      btn.innerHTML = `${window.MEQ_ART.ic('check', 13)} คัดลอกแล้ว`;
      btn.classList.add('is-copied');
      setTimeout(() => { btn.innerHTML = orig; btn.classList.remove('is-copied'); }, 1500);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, cb) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      cb();
    } catch (_) {}
  }

  /* =========================================================================
     1. SEARCH GUIDE VIEW (#/meq/guide)
     ========================================================================= */
  function renderMeqGuidePage(container, ctx) {
    const ART = window.MEQ_ART;
    if (!ART) { container.innerHTML = '<p class="empty">กำลังโหลด…</p>'; return; }
    const opts = ctx || {};
    const embedded = !!opts.embedded;
    const isPanel = !!opts.isPanel;

    container.innerHTML = `<div class="${embedded ? 'meq-inner' : 'meq-wrap'}"><div class="meq-loading">${ART.ic('book', 20)} กำลังโหลดสรุปการสืบค้น…</div></div>`;

    loadGuide().then(data0 => {
      let data = data0;
      if (!container.isConnected) return;
      const openState = {};
      (data.sections || []).forEach((s, i) => { openState[s.id] = i < 3; }); // open first 3 by default (including PubMed symbols!)

      function renderBlock(blk, bIdx) {
        if (blk.type === 'list') {
          return `<div class="meq-gblk">
            ${blk.h ? `<h4 class="meq-gblk-h">${esc(blk.h)}</h4>` : ''}
            <ul class="meq-list">${(blk.items || []).map(it => `<li>${esc(it)}</li>`).join('')}</ul>
          </div>`;
        }
        if (blk.type === 'table') {
          const headers = blk.headers || [];
          const isSymTable = headers.length > 0 && /สัญลักษณ์|ตัว|คำสั่ง|symbol/i.test(headers[0]);
          return `<div class="meq-gblk">
            ${blk.h ? `<h4 class="meq-gblk-h">${esc(blk.h)}</h4>` : ''}
            <div class="meq-table-scroll">
              <table class="meq-wk-table${isSymTable ? ' meq-sym-table' : ''}">
                <thead><tr>${headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
                <tbody>
                  ${(blk.rows || []).map(row => `<tr>${row.map((cell, ci) =>
                    ci === 0 && isSymTable
                      ? `<td class="meq-sym-col"><code>${esc(cell)}</code></td>`
                      : `<td>${esc(cell)}</td>`
                  ).join('')}</tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>`;
        }
        if (blk.type === 'code') {
          const codeStr = (blk.lines || []).join('\n');
          return `<div class="meq-gblk">
            <div class="meq-code-top">
              ${blk.h ? `<h4 class="meq-gblk-h" style="margin:0">${esc(blk.h)}</h4>` : '<span></span>'}
              <button type="button" class="meq-btn meq-btn-sm meq-btn-ghost" data-copy-code="${bIdx}">${ART.ic('link', 13)} คัดลอก</button>
            </div>
            <pre class="meq-code-pre"><code data-code-src="${bIdx}">${esc(codeStr)}</code></pre>
            ${blk.note ? `<p class="meq-code-note">${esc(blk.note)}</p>` : ''}
          </div>`;
        }
        return '';
      }

      let codeCounter = 0;
      const OWN = window.NLE_OWNER;
      const canEdit = !!(OWN && OWN.isOwner());
      let editing = false;
      let ed = null;
      const T = m => (OWN && OWN.toast ? OWN.toast(m) : alert(m));
      const splitRow = l => l.split('|').map(x => x.trim());
      const blkToText = b => b.type === 'table'
        ? [(b.headers || []).join(' | ')].concat((b.rows || []).map(r => r.join(' | '))).join('\n')
        : b.type === 'code' ? (b.lines || []).join('\n') : (b.items || []).join('\n');
      function edRead() {
        container.querySelectorAll('[data-ed]').forEach(el => {
          const path = el.dataset.ed.split('.');
          const v = el.value;
          if (path[0] === 'title' || path[0] === 'source') { ed[path[0]] = v; return; }
          const sec = ed.sections[+path[1]];
          if (!sec) return;
          if (path[0] === 's') { sec[path[2]] = v; return; }
          const b = sec.blocks[+path[2]];
          if (!b) return;
          if (path[3] === 'h' || path[3] === 'note') { b[path[3]] = v; return; }
          const lines = v.split('\n');
          if (b.type === 'table') {
            const ls = lines.map(x => x.trim()).filter(Boolean);
            b.headers = ls.length ? splitRow(ls[0]) : [];
            b.rows = ls.slice(1).map(splitRow);
          } else if (b.type === 'code') b.lines = lines;
          else b.items = lines.map(x => x.trim()).filter(Boolean);
        });
      }
      function drawEdit() {
        window.__MEQ_GUIDE_EDITING = true;
        const hint = { list: '1 บรรทัด = 1 ข้อ', table: 'บรรทัดแรก = หัวตาราง · คั่นช่องด้วย |', code: '1 บรรทัด = 1 บรรทัดโค้ด (มีปุ่มคัดลอก)' };
        const secs = ed.sections.map((sec, si) => `<article class="meq-gsec is-open meq-ged-sec">
            <div class="meq-ged-row"><input class="meq-ged-in meq-ged-title" data-ed="s.${si}.title" value="${esc(sec.title)}" placeholder="ชื่อหัวข้อ">
              <button type="button" class="meq-btn meq-btn-sm meq-btn-ghost" data-ged="secUp" data-si="${si}" ${si ? '' : 'disabled'}>↑</button>
              <button type="button" class="meq-btn meq-btn-sm meq-btn-ghost" data-ged="secDel" data-si="${si}">ลบหัวข้อ</button></div>
            <textarea class="meq-ged-in" rows="2" data-ed="s.${si}.summary" placeholder="สรุปสั้น ๆ">${esc(sec.summary || '')}</textarea>
            ${(sec.blocks || []).map((b, bi) => `<div class="meq-gblk meq-ged-blk">
              <div class="meq-ged-row"><span class="meq-ged-type">${b.type === 'table' ? 'ตาราง' : b.type === 'code' ? 'โค้ด/ตัวอย่าง' : 'รายการ'}</span>
                <input class="meq-ged-in" data-ed="b.${si}.${bi}.h" value="${esc(b.h || '')}" placeholder="หัวข้อย่อย">
                <button type="button" class="meq-btn meq-btn-sm meq-btn-ghost" data-ged="blkUp" data-si="${si}" data-bi="${bi}" ${bi ? '' : 'disabled'}>↑</button>
                <button type="button" class="meq-btn meq-btn-sm meq-btn-ghost" data-ged="blkDel" data-si="${si}" data-bi="${bi}">ลบ</button></div>
              <textarea class="meq-ged-in meq-ged-body" rows="${Math.min(14, Math.max(3, blkToText(b).split('\n').length + 1))}" data-ed="b.${si}.${bi}.body">${esc(blkToText(b))}</textarea>
              <small class="meq-ged-hint">${hint[b.type] || ''}</small>
              ${b.type === 'code' ? `<input class="meq-ged-in" data-ed="b.${si}.${bi}.note" value="${esc(b.note || '')}" placeholder="หมายเหตุใต้โค้ด">` : ''}
            </div>`).join('')}
            <div class="meq-ged-row"><span>เพิ่ม:</span>
              <button type="button" class="meq-btn meq-btn-sm" data-ged="add" data-si="${si}" data-t="list">+ รายการ</button>
              <button type="button" class="meq-btn meq-btn-sm" data-ged="add" data-si="${si}" data-t="table">+ ตาราง</button>
              <button type="button" class="meq-btn meq-btn-sm" data-ged="add" data-si="${si}" data-t="code">+ โค้ด</button></div>
          </article>`).join('');
        container.innerHTML = `<div class="${embedded ? 'meq-inner' : 'meq-wrap'}${isPanel ? ' is-panel' : ''}">
          <section class="meq-section-card meq-ged-bar">
            <span class="meq-sec-kicker">แก้ไข GUIDE (เจ้าของ)</span>
            <input class="meq-ged-in meq-ged-title" data-ed="title" value="${esc(ed.title || '')}">
            <textarea class="meq-ged-in" rows="2" data-ed="source">${esc(ed.source || '')}</textarea>
            <div class="meq-detail-acts">
              <button type="button" class="meq-btn meq-btn-sm" data-ged="publish">🚀 Publish ให้เพื่อน</button>
              <button type="button" class="meq-btn meq-btn-sm meq-btn-ghost" data-ged="cancel">ยกเลิก</button>
              <button type="button" class="meq-btn meq-btn-sm meq-btn-ghost" data-ged="reset">↩️ คืนค่าจากไฟล์ต้นฉบับ</button>
            </div>
            <p class="meq-sub">กด Publish แล้วเพื่อนทุกคนเห็นทันที (ไม่ต้องรอ deploy) · ข้อความในช่องยังไม่ถูกบันทึกจนกว่าจะกด Publish</p>
          </section>
          <div class="meq-gsec-stack">${secs}</div>
          <div class="meq-ged-row"><button type="button" class="meq-btn meq-btn-sm" data-ged="addSec">+ เพิ่มหัวข้อใหญ่</button></div>
        </div>`;
        container.querySelectorAll('[data-ged]').forEach(b => {
          b.onclick = async () => {
            const a = b.dataset.ged, si = +b.dataset.si, bi = +b.dataset.bi;
            edRead();
            if (a === 'cancel') { editing = false; window.__MEQ_GUIDE_EDITING = false; draw(); return; }
            if (a === 'secDel') { if (!confirm('ลบหัวข้อนี้ทั้งหมด?')) return; ed.sections.splice(si, 1); }
            if (a === 'secUp' && si) ed.sections.splice(si - 1, 0, ed.sections.splice(si, 1)[0]);
            if (a === 'blkDel') { if (!confirm('ลบกล่องนี้?')) return; ed.sections[si].blocks.splice(bi, 1); }
            if (a === 'blkUp' && bi) { const bl = ed.sections[si].blocks; bl.splice(bi - 1, 0, bl.splice(bi, 1)[0]); }
            if (a === 'add') {
              const t = b.dataset.t;
              ed.sections[si].blocks = ed.sections[si].blocks || [];
              ed.sections[si].blocks.push(t === 'table' ? { type: 'table', h: '', headers: ['หัว 1', 'หัว 2'], rows: [] } : t === 'code' ? { type: 'code', h: '', lines: [], note: '' } : { type: 'list', h: '', items: [] });
            }
            if (a === 'addSec') ed.sections.push({ id: 's' + Date.now(), title: 'หัวข้อใหม่', icon: 'book', summary: '', blocks: [{ type: 'list', h: '', items: [] }] });
            if (a === 'publish' || a === 'reset') {
              if (a === 'reset' && !confirm('คืน guide เป็นเวอร์ชันจากไฟล์ต้นฉบับ? (ที่แก้ไว้จะหาย)')) return;
              if (!window.NLE_SYNC || !window.NLE_SYNC.setContent) { T('ยังเชื่อมต่อ Cloud ไม่ได้'); return; }
              b.disabled = true;
              try {
                await window.NLE_SYNC.setContent('meqGuide', a === 'reset' ? null : ed);
                T(a === 'reset' ? '↩️ คืนค่า guide จากไฟล์ต้นฉบับแล้ว' : '🚀 Publish guide ให้เพื่อนแล้ว');
                editing = false; window.__MEQ_GUIDE_EDITING = false;
                data = a === 'reset' ? (CACHE.guide || await loadGuideFile()) : JSON.parse(JSON.stringify(ed));
                draw();
              } catch (e) { b.disabled = false; T('Publish ไม่สำเร็จ: ' + (e && e.message ? e.message : e)); }
              return;
            }
            drawEdit();
          };
        });
      }
      function draw() {
        if (editing) { drawEdit(); return; }
        window.__MEQ_GUIDE_EDITING = false;
        codeCounter = 0;
        const fmtHtml = (data.examFormat || []).map(st => `
          <div class="meq-fmt-card st-${esc(st.key)}">
            <div class="meq-fmt-top">
              <span class="meq-fmt-n">ด่าน ${st.n}</span>
              <span class="meq-fmt-min">${ART.ic('timer', 13)} ${st.minutes} นาที</span>
            </div>
            <div class="meq-fmt-title">${esc(st.title)}</div>
            <p class="meq-fmt-desc">${esc(st.desc)}</p>
          </div>
        `).join('');

        const secsHtml = (data.sections || []).map(sec => {
          const isOpen = !!openState[sec.id];
          const icName = SEC_ICON_MAP[sec.icon] || 'book';
          const blocksHtml = isOpen
            ? `<div class="meq-gsec-body">${(sec.blocks || []).map(b => renderBlock(b, ++codeCounter)).join('')}</div>`
            : '';
          return `<article class="meq-gsec${isOpen ? ' is-open' : ''}">
            <button type="button" class="meq-gsec-hd" data-toggle-sec="${esc(sec.id)}" aria-expanded="${isOpen ? 'true' : 'false'}">
              <div class="meq-gsec-left">
                <span class="meq-gsec-ic">${ART.ic(icName, 17)}</span>
                <div>
                  <h3>${esc(sec.title)}</h3>
                  <p>${esc(sec.summary || '')}</p>
                </div>
              </div>
              <span class="meq-gsec-chev">${ART.ic(isOpen ? 'arrowDown' : 'arrowRight', 16)}</span>
            </button>
            ${blocksHtml}
          </article>`;
        }).join('');

        container.innerHTML = `<div class="${embedded ? 'meq-inner' : 'meq-wrap'}${isPanel ? ' is-panel' : ''}">
          <section class="meq-section-card meq-fmt-banner">
            <div class="meq-sec-head">
              <div>
                <span class="meq-sec-kicker">EXAM FORMAT · PLO 12.2</span>
                <h2 class="meq-h2">${esc(data.title)}</h2>
                <p class="meq-sub">${esc(data.source || '')}</p>
              </div>
              <div class="meq-detail-acts">
                <button type="button" class="meq-btn meq-btn-sm meq-btn-ghost" id="meqGuideExpAll">กางทั้งหมด</button>
                <button type="button" class="meq-btn meq-btn-sm meq-btn-ghost" id="meqGuideColAll">พับทั้งหมด</button>
                ${canEdit ? '<button type="button" class="meq-btn meq-btn-sm" id="meqGuideEdit">✏️ แก้ไข guide</button>' : ''}
              </div>
            </div>
            <div class="meq-fmt-grid">${fmtHtml}</div>
          </section>

          <div class="meq-gsec-stack">${secsHtml}</div>
        </div>`;

        container.querySelectorAll('[data-toggle-sec]').forEach(b => {
          b.onclick = () => { openState[b.dataset.toggleSec] = !openState[b.dataset.toggleSec]; draw(); };
        });
        const expBtn = container.querySelector('#meqGuideExpAll');
        if (expBtn) expBtn.onclick = () => { (data.sections || []).forEach(s => { openState[s.id] = true; }); draw(); };
        const edBtn = container.querySelector('#meqGuideEdit');
        if (edBtn) edBtn.onclick = () => { ed = JSON.parse(JSON.stringify(data)); (ed.sections || []).forEach(x => { x.blocks = x.blocks || []; }); editing = true; draw(); };
        const colBtn = container.querySelector('#meqGuideColAll');
        if (colBtn) colBtn.onclick = () => { (data.sections || []).forEach(s => { openState[s.id] = false; }); draw(); };
        container.querySelectorAll('[data-copy-code]').forEach(b => {
          b.onclick = () => {
            const codeEl = container.querySelector(`[data-code-src="${b.dataset.copyCode}"]`);
            if (codeEl) copyText(codeEl.textContent || '', b);
          };
        });
      }

      draw();
    }).catch(err => {
      container.innerHTML = `<div class="${embedded ? 'meq-inner' : 'meq-wrap'}"><p class="empty">โหลดสรุปการสืบค้นไม่สำเร็จ: ${esc(err.message)}</p></div>`;
    });
  }

  /* =========================================================================
     2. SEARCH DRILLS VIEW (#/meq/drill)
     ========================================================================= */
  function renderMeqDrillPage(container, ctx) {
    const ART = window.MEQ_ART;
    if (!ART) { container.innerHTML = '<p class="empty">กำลังโหลด…</p>'; return; }
    const opts = ctx || {};
    const S = opts.state || {};
    const saveState = typeof opts.save === 'function' ? opts.save : () => {};
    const embedded = !!opts.embedded;
    const isPanel = !!opts.isPanel;

    if (!S.meq || typeof S.meq !== 'object') S.meq = { attempts: [], drills: {} };
    if (!S.meq.drills || typeof S.meq.drills !== 'object') S.meq.drills = {};

    container.innerHTML = `<div class="${embedded ? 'meq-inner' : 'meq-wrap'}"><div class="meq-loading">${ART.ic('spark', 20)} กำลังโหลด Drill ฝึกสืบค้น…</div></div>`;

    loadDrills().then(data => {
      if (!container.isConnected) return;
      const allDrills = data.drills || [];
      const topics = ['all', ...new Set(allDrills.map(d => d.topic).filter(Boolean))];

      const st = {
        topic: 'all',
        idx: 0,
        picked: null,       // choice index for current drill
        writeVal: '',       // textarea text for write drill
        writeRevealed: false,
        writeTicks: new Set(),
        aiBusy: false,
        aiRes: null,
        aiErr: ''
      };

      function getList() {
        return st.topic === 'all' ? allDrills : allDrills.filter(d => d.topic === st.topic);
      }

      function loadDrillState(d) {
        const saved = d && S.meq.drills[d.id];
        st.picked = (saved && typeof saved.picked === 'number') ? saved.picked : null;
        st.writeVal = (saved && typeof saved.text === 'string') ? saved.text : '';
        st.writeRevealed = !!(saved && saved.revealed);
        st.writeTicks = new Set(saved && Array.isArray(saved.ticks) ? saved.ticks : []);
        st.aiBusy = false;
        st.aiRes = (saved && saved.aiRes) || null;
        st.aiErr = '';
      }

      function saveDrillRecord(d, rec) {
        S.meq.drills[d.id] = Object.assign({}, S.meq.drills[d.id] || {}, rec, { ts: Date.now() });
        saveState();
      }

      function draw() {
        const list = getList();
        if (st.idx >= list.length) st.idx = 0;
        const d = list[st.idx];
        const doneCount = allDrills.filter(x => S.meq.drills[x.id] && S.meq.drills[x.id].done).length;
        const okCount = allDrills.filter(x => S.meq.drills[x.id] && S.meq.drills[x.id].ok).length;

        const topicBarHtml = topics.map(tp => {
          const cnt = tp === 'all' ? allDrills.length : allDrills.filter(x => x.topic === tp).length;
          return `<button type="button" class="meq-sys-pill${st.topic === tp ? ' is-active' : ''} is-done" data-dtopic="${esc(tp)}">
            <span class="meq-sys-code">${esc(TOPIC_LABELS[tp] || tp)}</span>
            <span class="meq-sys-st">${cnt}</span>
          </button>`;
        }).join('');

        let cardBodyHtml = '';
        if (!d) {
          cardBodyHtml = '<p class="meq-muted">ไม่มีข้อฝึกในหัวข้อนี้</p>';
        } else if (d.type === 'choice') {
          const answered = st.picked !== null;
          cardBodyHtml = `
            <div class="meq-drill-choices">
              ${(d.choices || []).map((ch, ci) => {
                let cls = 'meq-choice-btn';
                if (answered) {
                  if (ci === d.answer) cls += ' is-correct';
                  else if (ci === st.picked) cls += ' is-wrong';
                }
                return `<button type="button" class="${cls}" data-pick="${ci}" ${answered ? 'disabled' : ''}>
                  <span class="meq-choice-ltr">${String.fromCharCode(65 + ci)}</span>
                  <span>${esc(ch)}</span>
                </button>`;
              }).join('')}
            </div>
            ${answered ? `<div class="meq-drill-fb ${st.picked === d.answer ? 'is-ok' : 'is-bad'}">
              <strong>${st.picked === d.answer ? 'ถูกต้อง!' : 'ยังไม่ตรง — คำตอบที่ถูกคือ ' + String.fromCharCode(65 + d.answer)}</strong>
              ${d.explain ? `<p style="margin:4px 0 0">${esc(d.explain)}</p>` : ''}
            </div>` : ''}
          `;
        } else {
          // write drill
          const kps = d.keyPoints || [];
          const hasGem = window.MEQ_GEMINI && window.MEQ_GEMINI.hasKey();
          const scorePts = st.writeTicks.size;
          const pct = kps.length ? Math.round((scorePts / kps.length) * 100) : 0;

          cardBodyHtml = `
            <textarea class="meq-textarea" id="meqDrillTa" rows="4" placeholder="พิมพ์คำตอบที่นี่ (เช่น PubMed string, AI prompt, หรือ Vancouver reference)…">${esc(st.writeVal)}</textarea>
            <div class="meq-drill-wacts">
              <button type="button" class="meq-btn meq-btn-primary" id="meqDrillReveal">
                ${ART.ic(st.writeRevealed ? 'eyeOff' : 'eye', 15)} ${st.writeRevealed ? 'ซ่อนเฉลย' : 'ตรวจคำตอบ (เปิดเฉลย & Checklist)'}
              </button>
              ${hasGem ? `<button type="button" class="meq-btn meq-btn-accent" id="meqDrillGemini" ${st.aiBusy ? 'disabled' : ''}>
                ${ART.ic('spark', 15)} ${st.aiBusy ? 'Gemini กำลังตรวจ…' : 'ให้ Gemini ตรวจ'}
              </button>` : ''}
            </div>
            ${st.aiErr ? `<div class="meq-notice">${esc(st.aiErr)}</div>` : ''}
            ${st.aiRes ? `<div class="meq-ai-card">
              <div class="meq-ai-hd">${ART.ic('spark', 15)} <strong>Gemini ตรวจให้: ${st.aiRes.score} / ${st.aiRes.max}</strong> <span class="meq-muted">(${esc(st.aiRes.model || 'gemini')})</span></div>
              ${st.aiRes.feedback ? `<p class="meq-ai-fb">${esc(st.aiRes.feedback)}</p>` : ''}
              ${(st.aiRes.missing && st.aiRes.missing.length) ? `<div class="meq-ai-miss"><b>ประเด็นที่ยังขาด:</b><ul>${st.aiRes.missing.map(m => `<li>${esc(m)}</li>`).join('')}</ul></div>` : ''}
            </div>` : ''}
            ${st.writeRevealed ? `<div class="meq-drill-model">
              <div class="meq-rev-lbl">เฉลยต้นแบบ (Model Answer)</div>
              <pre class="meq-code-pre"><code>${esc(d.answer || '')}</code></pre>
              ${d.explain ? `<p class="meq-sub" style="margin:6px 0">${esc(d.explain)}</p>` : ''}
              ${kps.length ? `<div class="meq-rev-lbl" style="margin-top:10px">ติ๊กประเด็นที่ตอบตรง (${scorePts}/${kps.length} · ${pct}%)</div>
              <div class="meq-checklist">
                ${kps.map((kp, ki) => `<label class="meq-chk-item${st.writeTicks.has(ki) ? ' is-checked' : ''}">
                  <input type="checkbox" data-dtick="${ki}" ${st.writeTicks.has(ki) ? 'checked' : ''}>
                  <span>${esc(kp)}</span>
                </label>`).join('')}
              </div>` : ''}
            </div>` : ''}
          `;
        }

        container.innerHTML = `<div class="${embedded ? 'meq-inner' : 'meq-wrap'}${isPanel ? ' is-panel' : ''}">
          <div class="meq-sys-bar">${topicBarHtml}</div>

          <section class="meq-section-card">
            <div class="meq-sec-head">
              <div>
                <span class="meq-sec-kicker">${esc((d && (TOPIC_LABELS[d.topic] || d.topic)) || 'DRILL')} · ${d && d.type === 'write' ? 'เขียนตอบ' : 'ตัวเลือก'}</span>
                <h2 class="meq-h2">ข้อ ${st.idx + 1} / ${list.length}</h2>
              </div>
              <div class="meq-detail-acts">
                <span class="meq-count-badge">ทำแล้ว ${doneCount}/${allDrills.length} · ผ่าน ${okCount}</span>
              </div>
            </div>

            ${d ? `<div class="meq-drill-q">${esc(d.q)}</div>` : ''}
            ${cardBodyHtml}

            <div class="meq-drill-nav">
              <button type="button" class="meq-btn meq-btn-ghost" id="meqDrillPrev" ${st.idx === 0 ? 'disabled' : ''}>${ART.ic('back', 14)} ข้อก่อนหน้า</button>
              <button type="button" class="meq-btn meq-btn-ghost" id="meqDrillReset">${ART.ic('redo', 14)} ทำข้อนี้ใหม่</button>
              <button type="button" class="meq-btn meq-btn-primary" id="meqDrillNext" ${st.idx >= list.length - 1 ? 'disabled' : ''}>ข้อถัดไป ${ART.ic('arrowRight', 14)}</button>
            </div>
          </section>
        </div>`;

        container.querySelectorAll('[data-dtopic]').forEach(b => {
          b.onclick = () => {
            st.topic = b.dataset.dtopic;
            st.idx = 0;
            loadDrillState(getList()[0]);
            draw();
          };
        });

        if (d && d.type === 'choice') {
          container.querySelectorAll('[data-pick]').forEach(b => {
            b.onclick = () => {
              const p = +b.dataset.pick;
              st.picked = p;
              const ok = p === d.answer;
              saveDrillRecord(d, { type: 'choice', picked: p, done: true, ok, pct: ok ? 100 : 0 });
              draw();
            };
          });
        } else if (d && d.type === 'write') {
          const ta = container.querySelector('#meqDrillTa');
          if (ta) {
            ta.addEventListener('input', () => { st.writeVal = ta.value; });
          }
          const revBtn = container.querySelector('#meqDrillReveal');
          if (revBtn) revBtn.onclick = () => {
            st.writeRevealed = !st.writeRevealed;
            saveDrillRecord(d, { type: 'write', text: st.writeVal, revealed: st.writeRevealed, ticks: [...st.writeTicks], done: true });
            draw();
          };
          container.querySelectorAll('[data-dtick]').forEach(inp => {
            inp.addEventListener('change', () => {
              const ki = +inp.dataset.dtick;
              if (inp.checked) st.writeTicks.add(ki);
              else st.writeTicks.delete(ki);
              const kps = d.keyPoints || [];
              const pct = kps.length ? Math.round((st.writeTicks.size / kps.length) * 100) : 0;
              saveDrillRecord(d, {
                type: 'write', text: st.writeVal, revealed: true,
                ticks: [...st.writeTicks], done: true, pct, ok: pct >= 70
              });
              draw();
            });
          });
          const gemBtn = container.querySelector('#meqDrillGemini');
          if (gemBtn && window.MEQ_GEMINI) {
            gemBtn.onclick = async () => {
              st.aiBusy = true; st.aiErr = ''; draw();
              try {
                const kps = (d.keyPoints && d.keyPoints.length) ? d.keyPoints : [d.answer || ''];
                const res = await window.MEQ_GEMINI.grade({
                  question: d.q,
                  answerKey: kps,
                  points: kps.length,
                  userAnswer: st.writeVal
                });
                st.aiRes = res;
                st.writeRevealed = true;
                st.writeTicks = new Set(res.hits || []);
                const pct = kps.length ? Math.round((st.writeTicks.size / kps.length) * 100) : 0;
                saveDrillRecord(d, {
                  type: 'write', text: st.writeVal, revealed: true,
                  ticks: [...st.writeTicks], aiRes: res, done: true, pct, ok: pct >= 70
                });
              } catch (e) {
                st.aiErr = 'ตรวจด้วย Gemini ไม่สำเร็จ: ' + (e.message || e);
              }
              st.aiBusy = false;
              draw();
            };
          }
        }

        const prevBtn = container.querySelector('#meqDrillPrev');
        if (prevBtn) prevBtn.onclick = () => { if (st.idx > 0) { st.idx--; loadDrillState(list[st.idx]); draw(); } };
        const nextBtn = container.querySelector('#meqDrillNext');
        if (nextBtn) nextBtn.onclick = () => { if (st.idx < list.length - 1) { st.idx++; loadDrillState(list[st.idx]); draw(); } };
        const resetBtn = container.querySelector('#meqDrillReset');
        if (resetBtn && d) resetBtn.onclick = () => {
          delete S.meq.drills[d.id];
          saveState();
          loadDrillState(d);
          draw();
        };
      }

      loadDrillState(allDrills[0]);
      draw();
    }).catch(err => {
      container.innerHTML = `<div class="${embedded ? 'meq-inner' : 'meq-wrap'}"><p class="empty">โหลด Drill ไม่สำเร็จ: ${esc(err.message)}</p></div>`;
    });
  }

  window.MEQ_SEARCH_VIEW = {
    renderMeqGuidePage,
    renderMeqDrillPage
  };
})();
