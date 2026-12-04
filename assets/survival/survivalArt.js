/* Survival Art — 14 Category Mascots & Monument Valley Survival World (Zero deps, no raw emoji) */
(function () {
  'use strict';

  /* Track chapters that already reached 100% during this session for one-shot firework burst */
  const seenFull = new Set();
  let initializedFull = false;

  /* ---------- Helpers ---------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function cleanGroup(g) {
    const s = String(g || 'PLO 6').replace(/^[^A-Za-z0-9\u0E00-\u0E7F]+/, '').trim();
    if (/คลิปติว/.test(s)) return 'คลิปติวอาจารย์';
    return s || 'PLO 6';
  }

  function shortLabel(ch) {
    const id = String(ch.id || '').toLowerCase();
    if (/^b\d+$/.test(id)) return id.toUpperCase();
    if (id === 'plo8') return 'PLO 8';
    const map = {
      'kt-embryo': 'Embryo',
      'kt-repro': 'Repro',
      'kt-msk': 'MSK',
      'kt-parasit': 'Parasit',
      'kt-rs': 'RS'
    };
    if (map[id]) return map[id];
    const t = String(ch.title || id).replace(/\s*·.*/, '').trim();
    return t.length > 9 ? t.slice(0, 8) + '…' : t;
  }

  /* ============================================================
   * PART 1: 14 CATEGORY MASCOTS (viewBox 0 0 64 64, 42x42 display)
   * Rules: single-dot eyes, no nose/eyebrows, soft rosy cheeks,
   * clean pastel silhouette, isometric/circle plate, light & dark.
   * ============================================================ */
  const CAT_BG = {
    nerve:   { l: '#ede9fe', d: '#251f47', rim: '#8b7cf6' },
    heart:   { l: '#ffe4e6', d: '#3d1624', rim: '#f43f5e' },
    lung:    { l: '#e0f2fe', d: '#112a3d', rim: '#38bdf8' },
    kidney:  { l: '#ccfbf1', d: '#0f2f30', rim: '#14b8a6' },
    gut:     { l: '#fef3c7', d: '#382510', rim: '#f59e0b' },
    hormone: { l: '#fef9c3', d: '#362d10', rim: '#eab308' },
    bone:    { l: '#e2e8f0', d: '#1e2738', rim: '#94a3b8' },
    skin:    { l: '#ffe4ea', d: '#3b1925', rim: '#fb7185' },
    repro:   { l: '#fce7f3', d: '#3a1630', rim: '#ec4899' },
    embryo:  { l: '#ecfccb', d: '#1e3012', rim: '#84cc16' },
    drug:    { l: '#f3e8ff', d: '#2c1942', rim: '#a855f7' },
    bug:     { l: '#dcfce7', d: '#123021', rim: '#22c55e' },
    tumor:   { l: '#fee2e2', d: '#3b151a', rim: '#ef4444' },
    care:    { l: '#d1fae5', d: '#103028', rim: '#10b981' }
  };

  function plate(cat, dark) {
    const p = CAT_BG[cat] || CAT_BG.care;
    const fill = dark ? p.d : p.l;
    const rimOp = dark ? '0.45' : '0.32';
    const hiOp = dark ? '0.10' : '0.65';
    return `<rect x="4" y="4" width="56" height="56" rx="18" fill="${fill}" stroke="${p.rim}" stroke-opacity="${rimOp}" stroke-width="1.6"/>`
      + `<ellipse cx="32" cy="52" rx="18" ry="4.5" fill="${p.rim}" opacity="${dark ? '0.18' : '0.14'}"/>`
      + `<path d="M16 11h20" stroke="#ffffff" stroke-opacity="${hiOp}" stroke-width="2.2" stroke-linecap="round"/>`;
  }

  function face(x1, x2, y, eyeCol, cheekCol, mouth) {
    const ec = eyeCol || '#1e1b4b';
    const cc = cheekCol || '#fb7185';
    const mx = (x1 + x2) / 2;
    const mSvg = mouth === 'stubborn'
      ? `<path d="M${mx - 3.2} ${y + 4.8}h6.4" stroke="${ec}" stroke-width="1.7" stroke-linecap="round" opacity=".82"/>`
      : mouth === 'none'
        ? ''
        : `<path d="M${mx - 2.6} ${y + 3.4}q2.6 2.3 5.2 0" fill="none" stroke="${ec}" stroke-width="1.5" stroke-linecap="round" opacity=".75"/>`;
    return `<circle cx="${x1}" cy="${y}" r="2.2" fill="${ec}"/>`
      + `<circle cx="${x2}" cy="${y}" r="2.2" fill="${ec}"/>`
      + `<ellipse cx="${x1 - 3.2}" cy="${y + 2.6}" rx="2.5" ry="1.4" fill="${cc}" opacity=".52"/>`
      + `<ellipse cx="${x2 + 3.2}" cy="${y + 2.6}" rx="2.5" ry="1.4" fill="${cc}" opacity=".52"/>`
      + mSvg;
  }

  const MASCOTS = {
    /* 1. ประสาท — round neuron soma + dendrite feelers + glowing axon spark */
    nerve(dark) {
      const body = dark ? '#9d8df8' : '#8b7cf6';
      const shade = dark ? '#6d5bd6' : '#7362e0';
      const spark = '#fde047';
      return `<g class="sv-m-body">
        <path d="M36 40c5 4 9 6 14 7" fill="none" stroke="${body}" stroke-width="4.2" stroke-linecap="round"/>
        <g stroke="${body}" stroke-width="3.2" stroke-linecap="round" fill="none">
          <path d="M24 20l-6-7"/><path d="M32 18v-8"/><path d="M40 20l6-6"/>
          <path d="M19 28l-7-1"/><path d="M21 37l-7 4"/><path d="M44 29l6-2"/>
        </g>
        <circle cx="17.5" cy="12.5" r="2.2" fill="#c4b5fd"/><circle cx="32" cy="9.5" r="2.3" fill="#c4b5fd"/><circle cx="46.5" cy="13.5" r="2.2" fill="#c4b5fd"/>
        <circle cx="11.5" cy="27" r="2" fill="#c4b5fd"/><circle cx="13.5" cy="41.5" r="2" fill="#c4b5fd"/>
        <circle cx="31" cy="31" r="13.5" fill="${body}"/>
        <path d="M31 17.5a13.5 13.5 0 0 1 0 27c5 0 11-5 11-13.5s-6-13.5-11-13.5z" fill="${shade}" opacity=".32"/>
        <ellipse cx="25.5" cy="24" rx="4" ry="2.2" transform="rotate(-25 25.5 24)" fill="#ffffff" opacity=".32"/>
        ${face(26.2, 35.8, 30.8, '#1e1b4b', '#f472b6')}
        <path class="sv-m-spark" d="M51 41l1.7 4.2 4.3 1.7-4.3 1.7-1.7 4.2-1.7-4.2-4.3-1.7 4.3-1.7z" fill="${spark}"/>
      </g>`;
    },

    /* 2. หัวใจ — plump teardrop heart with ECG belt */
    heart(dark) {
      const body = dark ? '#fb5a76' : '#f43f5e';
      const shade = '#be123c';
      return `<g class="sv-m-beat">
        <path d="M32 51C21 44 13 35.5 13 25.5c0-6.5 5-11.5 11.2-11.5 3.6 0 6.5 1.8 7.8 4.4 1.3-2.6 4.2-4.4 7.8-4.4 6.2 0 11.2 5 11.2 11.5C51 35.5 43 44 32 51z" fill="${body}"/>
        <path d="M32 18.4c1.3-2.6 4.2-4.4 7.8-4.4 6.2 0 11.2 5 11.2 11.5C51 35.5 43 44 32 51V18.4z" fill="${shade}" opacity=".24"/>
        <ellipse cx="22.5" cy="21" rx="4.2" ry="2.4" transform="rotate(-32 22.5 21)" fill="#ffffff" opacity=".36"/>
        <path d="M16 37.5h8.5l2.6-5.2 3.2 9.4 3.1-6.8 2 2.6H48" fill="none" stroke="#fff7ed" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" opacity=".95"/>
        ${face(26.2, 37.8, 27.2, '#3b0a1a', '#fecdd3', 'none')}
      </g>`;
    },

    /* 3. ปอด — twin cloud lobes gently breathing */
    lung(dark) {
      const lobe = dark ? '#5cc8fa' : '#38bdf8';
      const shade = '#0284c7';
      const tube = dark ? '#bae6fd' : '#7dd3fc';
      return `<g class="sv-m-breathe">
        <path d="M32 12v11m0 0l-6 5m6-5l6 5" fill="none" stroke="${tube}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M28 24c-2-3.5-8-4-11.5-.5-3.5 3.5-4.5 12-3.5 18 .8 5 4.8 7 9.5 6.2 3.6-.6 5.5-2.8 5.5-6.2V24z" fill="${lobe}"/>
        <path d="M36 24c2-3.5 8-4 11.5-.5 3.5 3.5 4.5 12 3.5 18-.8 5-4.8 7-9.5 6.2-3.6-.6-5.5-2.8-5.5-6.2V24z" fill="${lobe}"/>
        <path d="M47.5 23.5c3.5 3.5 4.5 12 3.5 18-.8 5-4.8 7-9.5 6.2-1.8-.3-3.2-.9-4.1-1.9 6.5-.2 10.6-5.2 10.1-22.3z" fill="${shade}" opacity=".22"/>
        <ellipse cx="20" cy="27.5" rx="3.4" ry="1.8" transform="rotate(-24 20 27.5)" fill="#ffffff" opacity=".45"/>
        <ellipse cx="42" cy="27.5" rx="3.4" ry="1.8" transform="rotate(24 42 27.5)" fill="#ffffff" opacity=".45"/>
        ${face(22.5, 41.5, 36.2, '#0c2a44', '#fda4af', 'none')}
        <path d="M29.6 39.2q2.4 2.2 4.8 0" fill="none" stroke="#0c2a44" stroke-width="1.5" stroke-linecap="round" opacity=".7"/>
      </g>`;
    },

    /* 4. ไต — Kissnie-style teal kidney bean */
    kidney(dark) {
      const body = dark ? '#2dd4bf' : '#14b8a6';
      const shade = '#0f766e';
      return `<g class="sv-m-body">
        <path d="M16 32h7" stroke="#f43f5e" stroke-width="2.6" stroke-linecap="round" opacity=".82"/>
        <path d="M17 36h6" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round" opacity=".85"/>
        <path d="M33 13c11.5 0 18.5 7.8 17 19.5-1.5 11.4-8.2 18.5-17.2 18.5-7.4 0-11.2-6.5-5.8-12.5 3.2-3.6 3.2-7.8 0-11.4-5.4-6-1.4-14.1 6-14.1z" fill="${body}"/>
        <path d="M44 18.5c4.8 4.2 7 10.8 5.9 18.2-1.2 8.2-5.6 13.8-12.2 14.3 5.5-3.2 8.8-9.2 9.2-17 .3-6.2-.8-11.5-2.9-15.5z" fill="${shade}" opacity=".26"/>
        <ellipse cx="35.5" cy="20.5" rx="4.5" ry="2.1" transform="rotate(14 35.5 20.5)" fill="#ffffff" opacity=".36"/>
        ${face(34.5, 42.8, 32, '#082f2e', '#fda4af')}
      </g>`;
    },

    /* 5. ทางเดินอาหาร — smiling J-stomach pouch + coiled intestine tail */
    gut(dark) {
      const body = dark ? '#fbbf24' : '#f59e0b';
      const shade = '#b45309';
      const tail = dark ? '#fdba74' : '#fb923c';
      return `<g class="sv-m-body">
        <path d="M26 12v7" stroke="${body}" stroke-width="5" stroke-linecap="round"/>
        <path d="M25 44c0 5 11 5.5 16 2.5 3.5-2 4.5-6.5 1.5-8.5" fill="none" stroke="${tail}" stroke-width="5.2" stroke-linecap="round"/>
        <path d="M23 17c-6.5 1-10.5 7-10 15.5.5 9 7.8 14.5 17 14 9.5-.5 16-6.2 15.5-14-.5-6.2-5.2-9.5-10.2-8.2-3.6 1-5.8-1-6.3-5.3-.3-2.2-2.8-2.5-6-2z" fill="${body}"/>
        <path d="M45.5 32.5c.5 7.8-6 13.5-15.5 14-5 .3-9.5-1.2-12.6-4.2 4.4 1.6 9.8 1.8 14.6.7 7.6-1.7 12.2-5.8 13.5-10.5z" fill="${shade}" opacity=".24"/>
        <ellipse cx="21" cy="25" rx="3.8" ry="2" transform="rotate(-35 21 25)" fill="#ffffff" opacity=".38"/>
        ${face(23.5, 33.5, 33.5, '#451a03', '#fb7185')}
      </g>`;
    },

    /* 6. ฮอร์โมน — radiant golden butterfly thyroid / sun */
    hormone(dark) {
      const body = dark ? '#facc15' : '#eab308';
      const shade = '#a16207';
      const ray = dark ? '#fde047' : '#f59e0b';
      return `<g class="sv-m-body">
        <g stroke="${ray}" stroke-width="2.3" stroke-linecap="round" opacity=".78">
          <line x1="32" y1="8.5" x2="32" y2="13"/>
          <line x1="15" y1="14" x2="18.5" y2="17.5"/>
          <line x1="49" y1="14" x2="45.5" y2="17.5"/>
          <line x1="10" y1="32" x2="14" y2="32"/>
          <line x1="50" y1="32" x2="54" y2="32"/>
          <line x1="17" y1="50" x2="20" y2="46.5"/>
          <line x1="47" y1="50" x2="44" y2="46.5"/>
        </g>
        <path d="M28 29c-2-7-7.5-11-12-8.5-4.5 2.5-4.8 11.5-2.2 18.5 2.4 6.2 8.2 8.5 12.2 4.2 1.8-1.8 3.2-4.8 6-4.8s4.2 3 6 4.8c4 4.3 9.8 2 12.2-4.2 2.6-7 2.3-16-2.2-18.5-4.5-2.5-10 1.5-12 8.5-1.2 1.5-6.8 1.5-8 0z" fill="${body}"/>
        <path d="M48 20.5c4.5 2.5 4.8 11.5 2.2 18.5-2 5.2-6.4 7.7-10.2 5.6 5.2-2.5 8.2-11.2 6.8-23.5.4-.3.8-.5 1.2-.6z" fill="${shade}" opacity=".22"/>
        <ellipse cx="20.5" cy="26" rx="3.2" ry="1.8" transform="rotate(-20 20.5 26)" fill="#ffffff" opacity=".48"/>
        <ellipse cx="43.5" cy="26" rx="3.2" ry="1.8" transform="rotate(20 43.5 26)" fill="#ffffff" opacity=".48"/>
        ${face(26.5, 37.5, 33.2, '#422006', '#fb7185')}
      </g>`;
    },

    /* 7. กระดูก/กล้ามเนื้อ — The Bone style cute pastel long bone */
    bone(dark) {
      const body = dark ? '#e2e8f0' : '#f8fafc';
      const shade = dark ? '#94a3b8' : '#cbd5e1';
      return `<g class="sv-m-body" transform="rotate(-14 32 32)">
        <path d="M23 19c-4.2-1.8-4.5-7.8 0-9.2 3.2-1 6.2 1.2 9 2.2 2.8-1 5.8-3.2 9-2.2 4.5 1.4 4.2 7.4 0 9.2-1.8.8-2.6 2.5-2.6 5v16c0 2.5.8 4.2 2.6 5 4.2 1.8 4.5 7.8 0 9.2-3.2 1-6.2-1.2-9-2.2-2.8 1-5.8 3.2-9 2.2-4.5-1.4-4.2-7.4 0-9.2 1.8-.8 2.6-2.5 2.6-5V24c0-2.5-.8-4.2-2.6-5z" fill="${body}" stroke="${shade}" stroke-width="1.4"/>
        <path d="M32 12c2.8-1 5.8-3.2 9-2.2 4.5 1.4 4.2 7.4 0 9.2-1.8.8-2.6 2.5-2.6 5v16c0 2.5.8 4.2 2.6 5 4.2 1.8 4.5 7.8 0 9.2-3.2 1-6.2-1.2-9-2.2V12z" fill="${shade}" opacity=".28"/>
        ${face(28.4, 35.6, 31.5, '#1e293b', '#fda4af')}
      </g>`;
    },

    /* 8. ผิวหนัง — 3-layer pastel skin cake + cute wavy hairs */
    skin(dark) {
      const l1 = dark ? '#fda4af' : '#fb7185';
      const l2 = dark ? '#fbcfe8' : '#fecdd3';
      const l3 = dark ? '#fde68a' : '#fef08a';
      return `<g class="sv-m-body">
        <path d="M24 22c-1.5-5 1-8.5 3.5-10.5M38 22c1-4.8 3.8-7.5 6.5-8.5" fill="none" stroke="${dark ? '#f8fafc' : '#475569'}" stroke-width="2.2" stroke-linecap="round"/>
        <rect x="14" y="40" width="36" height="10" rx="4.5" fill="${l3}"/>
        <rect x="14" y="29" width="36" height="13" rx="3" fill="${l2}"/>
        <path d="M14 25a5 5 0 0 1 5-5h26a5 5 0 0 1 5 5v6H14z" fill="${l1}"/>
        <rect x="38" y="20" width="12" height="30" rx="4" fill="#881337" opacity=".10"/>
        <path d="M19 23.5h12" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".45"/>
        ${face(26.5, 37.5, 34.8, '#4c0519', '#f43f5e')}
      </g>`;
    },

    /* 9. สืบพันธุ์ — blooming pink 5-petal flower with mint leaves */
    repro(dark) {
      const pet = dark ? '#f472b6' : '#ec4899';
      const pet2 = dark ? '#fbcfe8' : '#f9a8d4';
      const leaf = '#34d399';
      return `<g class="sv-m-body">
        <path d="M22 47c-5.5 0-9-3-9-6 4.5-1 8.5 1 11 4.5z" fill="${leaf}"/>
        <path d="M42 47c5.5 0 9-3 9-6-4.5-1-8.5 1-11 4.5z" fill="${leaf}"/>
        <circle cx="32" cy="18" r="8.5" fill="${pet}"/>
        <circle cx="44.5" cy="27" r="8.5" fill="${pet}"/>
        <circle cx="40" cy="41.5" r="8.5" fill="${pet}"/>
        <circle cx="24" cy="41.5" r="8.5" fill="${pet}"/>
        <circle cx="19.5" cy="27" r="8.5" fill="${pet}"/>
        <circle cx="32" cy="31.5" r="11.2" fill="${pet2}"/>
        <circle cx="32" cy="31.5" r="9.8" fill="${dark ? '#fdf2f8' : '#fff1f2'}"/>
        ${face(27.5, 36.5, 31.2, '#500724', '#fb7185')}
      </g>`;
    },

    /* 10. Embryo — curled lime-mint sprout inside glowing ring */
    embryo(dark) {
      const ring = dark ? '#a3e635' : '#84cc16';
      const body = dark ? '#bef264' : '#a3e635';
      const leaf = '#22c55e';
      return `<g class="sv-m-body">
        <circle cx="32" cy="34" r="19" fill="${ring}" opacity="${dark ? '.16' : '.18'}" stroke="${ring}" stroke-width="2.4" stroke-dasharray="6 3"/>
        <path d="M32 16c0-5 5-8 8.5-7-1 4.5-4.5 7-8.5 7z" fill="${leaf}"/>
        <path d="M32 16c0-4-4-6.5-7-5.5 1 3.8 3.8 5.5 7 5.5z" fill="#4ade80"/>
        <path d="M33 21c7.5 0 12 5.5 11.5 12.5-.6 7.8-6.8 12.5-14 11.8-6.2-.6-9.8-5-9-10.2.6-3.8 3.5-5.6 6.4-4.5 2 .8 2.8 3 1.8 4.8-.8 1.5-2.6 1.5-3.2.2" fill="${body}"/>
        <ellipse cx="32.5" cy="31.5" rx="10.5" ry="9.5" fill="${body}"/>
        <ellipse cx="28" cy="26.5" rx="3.5" ry="1.8" transform="rotate(-25 28 26.5)" fill="#ffffff" opacity=".45"/>
        ${face(28.2, 36.8, 31.8, '#1a2e05', '#fb7185')}
      </g>`;
    },

    /* 11. ยา — Pokedrug-style two-tone mini capsule */
    drug(dark) {
      const top = dark ? '#c084fc' : '#a855f7';
      const bot = dark ? '#f5f3ff' : '#ffffff';
      const shade = '#6b21a8';
      return `<g class="sv-m-body" transform="rotate(-24 32 32)">
        <rect x="20" y="12" width="24" height="40" rx="12" fill="${bot}" stroke="${top}" stroke-width="1.6"/>
        <path d="M20 24a12 12 0 0 1 24 0v8H20z" fill="${top}"/>
        <rect x="33" y="12" width="11" height="40" rx="5.5" fill="${shade}" opacity=".14"/>
        <path d="M24.5 18.5v8" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>
        ${face(27.5, 36.5, 34, '#2e1065', '#f472b6')}
      </g>
      <path class="sv-m-spark" d="M49 14l1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3z" fill="#fde047"/>`;
    },

    /* 12. เชื้อ — friendly plump green bacterium with cilia & tail */
    bug(dark) {
      const body = dark ? '#4ade80' : '#22c55e';
      const shade = '#15803d';
      return `<g class="sv-m-body">
        <path d="M46 42c4 2 6 6 3 9" fill="none" stroke="${body}" stroke-width="2.6" stroke-linecap="round"/>
        <g stroke="${body}" stroke-width="2.4" stroke-linecap="round">
          <line x1="22" y1="15" x2="20" y2="11"/><line x1="32" y1="14" x2="32" y2="9.5"/><line x1="42" y1="15" x2="44" y2="11"/>
          <line x1="15" y1="26" x2="10.5" y2="25"/><line x1="15" y1="38" x2="10.5" y2="39"/>
          <line x1="49" y1="26" x2="53.5" y2="25"/><line x1="49" y1="37" x2="53.5" y2="37"/>
          <line x1="23" y1="49" x2="21" y2="53"/><line x1="36" y1="49" x2="37" y2="53.5"/>
        </g>
        <rect x="15" y="15" width="34" height="34" rx="16" fill="${body}"/>
        <path d="M35 15h-2a16 16 0 0 1 0 34h2a14 14 0 0 0 14-14v-6a14 14 0 0 0-14-14z" fill="${shade}" opacity=".24"/>
        <circle cx="22.5" cy="23" r="2.2" fill="#bbf7d0" opacity=".65"/>
        <circle cx="42" cy="41.5" r="1.8" fill="#bbf7d0" opacity=".55"/>
        ${face(26.5, 37.5, 31.5, '#052e16', '#fda4af')}
      </g>`;
    },

    /* 13. เนื้องอก — lumpy crimson blob with cute stubborn dot-eye face */
    tumor(dark) {
      const body = dark ? '#f87171' : '#ef4444';
      const shade = '#991b1b';
      return `<g class="sv-m-body">
        <path d="M23 18c2-4.8 9-5.8 13-2.5 4.2-2.6 10.5.5 10.2 5.5 4.6 2.2 5.8 8.8 2.4 12.8 2.5 5-1.5 11.2-7.2 10.8-2.8 4.4-9.8 4.8-13.2 1.2-5 2.4-11.2-1.5-10.6-7-4.5-2.6-5-9.5-1.2-13.2-1.8-4.8 2-9.6 6.6-7.6z" fill="${body}"/>
        <path d="M46.2 21c4.6 2.2 5.8 8.8 2.4 12.8 2.5 5-1.5 11.2-7.2 10.8-1.6 2.5-4.6 3.8-7.6 3.5 6.4-2.8 11.6-11.8 10.4-27.5.7.1 1.4.2 2 .4z" fill="${shade}" opacity=".26"/>
        <ellipse cx="25" cy="24.5" rx="3.4" ry="1.8" transform="rotate(-22 25 24.5)" fill="#ffffff" opacity=".32"/>
        ${face(27, 37, 32, '#450a0a', '#fecaca', 'stubborn')}
      </g>`;
    },

    /* 14. Holistic (PLO 8) — two gentle hands cradling a glowing emerald heart */
    care(dark) {
      const heart = dark ? '#34d399' : '#10b981';
      const hand = dark ? '#fde68a' : '#fcd34d';
      const handShade = '#d97706';
      return `<g class="sv-m-body">
        <path d="M32 41C24.5 36.2 19.5 30.8 19.5 24c0-4.4 3.4-7.8 7.6-7.8 2.4 0 4.3 1.2 4.9 3 .6-1.8 2.5-3 4.9-3 4.2 0 7.6 3.4 7.6 7.8 0 6.8-5 12.2-12.5 17z" fill="${heart}"/>
        <ellipse cx="26" cy="21" rx="2.8" ry="1.5" transform="rotate(-30 26 21)" fill="#ffffff" opacity=".4"/>
        ${face(27.8, 36.2, 26.5, '#064e3b', '#fda4af', 'none')}
        <path d="M12 35c1.5 8.5 8 14.5 19 15.5l1-5.2c-6.8-.6-11.5-4.5-13.5-10.3-1.2-3.4-7.1-3.2-6.5 0z" fill="${hand}"/>
        <path d="M52 35c-1.5 8.5-8 14.5-19 15.5l-1-5.2c6.8-.6 11.5-4.5 13.5-10.3 1.2-3.4 7.1-3.2 6.5 0z" fill="${hand}"/>
        <path d="M52 35c-1.5 8.5-8 14.5-19 15.5l-.4-2.2c9.5-1.2 15.2-6.2 17.8-13.8.7-.2 1.7-.1 1.6.5z" fill="${handShade}" opacity=".24"/>
      </g>`;
    }
  };

  function mascot(cat, opts) {
    const fn = MASCOTS[cat];
    if (!fn) return '';
    const dark = !!(opts && opts.dark);
    return `<svg class="sv-m-svg" viewBox="0 0 64 64" width="42" height="42" aria-hidden="true">${plate(cat, dark)}${fn(dark)}</svg>`;
  }

  /* ============================================================
   * PART 2: SURVIVAL WORLD — MONUMENT VALLEY FLOATING ARCHIPELAGO
   * Desktop viewBox 1200x420 · Mobile viewBox 400x700
   * ============================================================ */

  function litWindows(p, x, ys, colLit, colOff) {
    const tiers = p >= 100 ? 4 : p >= 75 ? 3 : p >= 50 ? 2 : p >= 25 ? 1 : 0;
    let out = '';
    for (let i = 0; i < ys.length; i++) {
      const on = i < tiers;
      const y = ys[i];
      out += `<rect x="${x - 1.7}" y="${y}" width="3.4" height="5.2" rx="1.6" fill="${on ? colLit : colOff}" opacity="${on ? '0.96' : '0.45'}"/>`;
      if (on) {
        out += `<circle cx="${x}" cy="${y + 2.6}" r="4.2" fill="${colLit}" opacity="0.22"/>`;
      }
    }
    return out;
  }

  /* Mini 3-face shaded isometric tower matching theme.shape */
  function miniTowerSVG(th, p, dark) {
    const wl = th.wl || '#8b9dc3';
    const wr = th.wr || '#5a6b94';
    const top = th.top || '#f5f7ff';
    const arch = th.arch || '#1e2544';
    const spire = th.spire || wr;
    const win = th.win || '#ffe48c';
    const gem = th.gem || '#fde047';
    const shape = th.shape || 'zigzag';
    const dim = p === 0 ? (dark ? '0.72' : '0.80') : '1';
    let s = `<g opacity="${dim}">`;

    if (shape === 'twin') {
      /* Twin isometric towers + sky arch */
      s += `<polygon points="-15,-4 -9,-7 -3,-4 -3,-32 -15,-32" fill="${wr}"/>`
        + `<polygon points="-15,-4 -9,-1 -9,-32 -15,-32" fill="${wl}"/>`
        + `<polygon points="-15,-32 -9,-35 -3,-32 -9,-29" fill="${top}"/>`
        + `<polygon points="3,-4 9,-7 15,-4 15,-36 3,-36" fill="${wr}"/>`
        + `<polygon points="3,-4 9,-1 9,-36 3,-36" fill="${wl}"/>`
        + `<polygon points="3,-36 9,-39 15,-36 9,-33" fill="${top}"/>`
        + `<polygon points="-6,-18 6,-18 6,-12 -6,-12" fill="${wl}"/>`
        + `<path d="M-4 -4v-7a4 4 0 0 1 8 0v7z" fill="${arch}"/>`
        + `<polygon points="9,-46 13,-36 5,-36" fill="${spire}"/>`
        + litWindows(p, -12, [-14, -22], win, arch)
        + litWindows(p, 6, [-14, -22, -30], win, arch);
    } else if (shape === 'spiral') {
      /* Tiered isometric pagoda / spiral sanctuary */
      s += `<polygon points="-14,-3 0,4 0,-12 -14,-19" fill="${wl}"/>`
        + `<polygon points="14,-3 0,4 0,-12 14,-19" fill="${wr}"/>`
        + `<polygon points="0,-25 14,-19 0,-12 -14,-19" fill="${top}"/>`
        + `<polygon points="-10,-19 0,-14 0,-28 -10,-33" fill="${wl}"/>`
        + `<polygon points="10,-19 0,-14 0,-28 10,-33" fill="${wr}"/>`
        + `<polygon points="0,-38 10,-33 0,-28 -10,-33" fill="${top}"/>`
        + `<polygon points="0,-48 6,-35 -6,-35" fill="${spire}"/>`
        + `<path d="M-3.5 -2v-6.5a3.5 3.5 0 0 1 7 0V-2z" fill="${arch}"/>`
        + litWindows(p, -5.5, [-14, -26], win, arch)
        + litWindows(p, 5.5, [-14, -26], win, arch);
    } else if (shape === 'forest') {
      /* Central sanctuary + flanking slender spires */
      s += `<polygon points="-17,-4 -13,-6 -9,-4 -9,-26 -17,-26" fill="${spire}" opacity=".85"/>`
        + `<polygon points="-13,-34 -9,-26 -17,-26" fill="${wl}"/>`
        + `<polygon points="9,-4 13,-6 17,-4 17,-24 9,-24" fill="${spire}" opacity=".85"/>`
        + `<polygon points="13,-32 17,-24 9,-24" fill="${wr}"/>`
        + `<polygon points="-9,-2 0,3 0,-34 -9,-39" fill="${wl}"/>`
        + `<polygon points="9,-2 0,3 0,-34 9,-39" fill="${wr}"/>`
        + `<polygon points="0,-44 9,-39 0,-34 -9,-39" fill="${top}"/>`
        + `<path d="M-3.5 -1v-7a3.5 3.5 0 0 1 7 0v7z" fill="${arch}"/>`
        + litWindows(p, -4.5, [-12, -20, -28], win, arch)
        + litWindows(p, 4.5, [-16, -24], win, arch);
    } else {
      /* zigzag — stepped ziggurat + angled stair */
      s += `<polygon points="-14,-3 0,4 0,-16 -14,-23" fill="${wl}"/>`
        + `<polygon points="14,-3 0,4 0,-16 14,-23" fill="${wr}"/>`
        + `<polygon points="0,-29 14,-23 0,-16 -14,-23" fill="${top}"/>`
        + `<polygon points="-8,-23 0,-19 0,-38 -8,-42" fill="${wl}"/>`
        + `<polygon points="8,-23 0,-19 0,-38 8,-42" fill="${wr}"/>`
        + `<polygon points="0,-46 8,-42 0,-38 -8,-42" fill="${top}"/>`
        + `<polyline points="-11,-16 0,-10 9,-24 0,-34" fill="none" stroke="${top}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".88"/>`
        + `<path d="M-3.2 -2v-6.5a3.2 3.2 0 0 1 6.4 0V-2z" fill="${arch}"/>`
        + litWindows(p, -4, [-12, -25, -34], win, arch)
        + litWindows(p, 4, [-15, -28], win, arch);
    }
    s += '</g>';

    /* 100% Completed Gem + Sparkles above spire */
    if (p >= 100) {
      s += `<g class="sv-w-gem">
        <circle cx="0" cy="-55" r="10.5" fill="${gem}" opacity="0.26"/>
        <polygon points="0,-62 5.2,-55 0,-48 -5.2,-55" fill="#ffffff"/>
        <polygon points="0,-62 5.2,-55 0,-48" fill="${gem}" opacity="0.88"/>
        <path class="sv-w-twinkle" d="M-11 -59l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1z" fill="#fffbeb"/>
        <path class="sv-w-twinkle" style="animation-delay:.9s" d="M11 -52l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z" fill="${gem}"/>
      </g>`;
    }
    return s;
  }

  /* 3-face shaded isometric floating island pedestal (TAN pedestal style) */
  function islandBaseSVG(th, isCur, dark) {
    const top = dark ? '#2a335c' : '#f4eee8';
    const left = dark ? '#1d2446' : '#dfd3c7';
    const right = dark ? '#131833' : '#c7b7a8';
    const rockL = dark ? '#181e3a' : '#b8a799';
    const rockR = dark ? '#0f1329' : '#9c8b7e';
    const accent = th.trail || '#5eead4';
    let s = '';
    if (isCur) {
      s += `<ellipse class="sv-w-ring" cx="0" cy="4" rx="35" ry="16" fill="none" stroke="${accent}" stroke-width="2.2" opacity=".88"/>`
        + `<ellipse cx="0" cy="4" rx="40" ry="18.5" fill="none" stroke="${th.gem || accent}" stroke-width="1" stroke-dasharray="3 4" opacity=".55"/>`;
    }
    /* Floating underside rock */
    s += `<polygon points="-24,10 0,21 0,31 -14,22" fill="${rockL}"/>`
      + `<polygon points="24,10 0,21 0,31 14,22" fill="${rockR}"/>`
      /* 3-face isometric slab */
      + `<polygon points="-28,4 0,16 0,22 -28,10" fill="${left}"/>`
      + `<polygon points="28,4 0,16 0,22 28,10" fill="${right}"/>`
      + `<polygon points="0,-8 28,4 0,16 -28,4" fill="${top}"/>`
      /* Accent rim matching chapter theme */
      + `<polygon points="-28,4 0,16 0,18 -28,6" fill="${accent}" opacity="${isCur ? '0.88' : '0.45'}"/>`
      + `<polygon points="28,4 0,16 0,18 28,6" fill="${accent}" opacity="${isCur ? '0.52' : '0.26'}"/>`;
    return s;
  }

  /* TAN (white cone-hat traveler) standing on current island */
  function idaTravelerSVG(trail) {
    return `<g class="sv-w-ida" transform="translate(15,-2)" style="pointer-events:none">
      <circle cx="0" cy="-9" r="10" fill="${trail || '#5eead4'}" opacity="0.32"/>
      <polygon points="0,-13 4.2,-1.5 -4.2,-1.5" fill="#ffffff"/>
      <polygon points="0,-13 4.2,-1.5 0,-1.5" fill="#cbd5e1" opacity="0.45"/>
      <circle cx="0" cy="-14.2" r="1.8" fill="#1e2745"/>
      <polygon points="0,-21 3.4,-14 -3.4,-14" fill="#ffffff"/>
    </g>`;
  }

  /* One-shot subtle firework burst when a chapter newly reaches 100% */
  function fireworkBurstSVG(gem) {
    const cols = ['#fde047', gem || '#5eead4', '#f472b6', '#ffffff'];
    let rays = '';
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const x1 = (Math.cos(a) * 6).toFixed(1), y1 = (-55 + Math.sin(a) * 6).toFixed(1);
      const x2 = (Math.cos(a) * 20).toFixed(1), y2 = (-55 + Math.sin(a) * 20).toFixed(1);
      rays += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${cols[i % cols.length]}" stroke-width="2" stroke-linecap="round"/>`;
    }
    return `<g class="sv-w-burst" style="pointer-events:none">${rays}</g>`;
  }

  /* Group chapters in display order */
  function groupChapters(chapters) {
    const order = [];
    const map = {};
    for (const c of chapters || []) {
      const g = cleanGroup(c.group);
      if (!map[g]) { map[g] = []; order.push(g); }
      map[g].push(c);
    }
    return order.map(name => ({ name, items: map[name] }));
  }

  /* Compute desktop (1200x420) positions for all chapters across 3 zones */
  function layoutDesktop(groups) {
    const nodes = [];
    const zoneBoxes = [];
    const total = groups.reduce((a, g) => a + g.items.length, 0) || 1;
    const padL = 56, padR = 56, gapZone = 26;
    const availW = 1200 - padL - padR - gapZone * Math.max(0, groups.length - 1);
    let cursorX = padL;

    groups.forEach((g, gi) => {
      const count = g.items.length;
      const weight = Math.max(count === 1 ? 1.35 : count, 1.35);
      const totalW = groups.reduce((a, x) => a + Math.max(x.items.length === 1 ? 1.35 : x.items.length, 1.35), 0);
      const zoneW = (availW * weight) / totalW;
      const x0 = cursorX;
      const x1 = cursorX + zoneW;
      zoneBoxes.push({ name: g.name, x: x0, w: zoneW, cx: (x0 + x1) / 2 });

      if (count <= 2) {
        g.items.forEach((ch, idx) => {
          const x = count === 1 ? (x0 + x1) / 2 : x0 + zoneW * (idx === 0 ? 0.3 : 0.7);
          const y = count === 1 ? 218 : (idx % 2 === 0 ? 186 : 254);
          nodes.push({ ch, x, y, gi });
        });
      } else {
        /* 2 staggered rows so islands never overlap and feel like a floating archipelago */
        const topRow = Math.ceil(count / 2);
        const botRow = count - topRow;
        const step = zoneW / Math.max(topRow, 1);
        for (let i = 0; i < count; i++) {
          const isTop = i % 2 === 0;
          const col = Math.floor(i / 2);
          const x = isTop
            ? x0 + step * (col + 0.5)
            : x0 + (zoneW / Math.max(botRow, 1)) * (col + 0.5);
          const y = isTop ? 164 + (col % 2) * 14 : 302 - (col % 2) * 14;
          nodes.push({ ch: g.items[i], x, y, gi });
        }
      }
      cursorX = x1 + gapZone;
    });
    return { nodes, zoneBoxes, total };
  }

  /* Compute mobile (400x700+) positions stacked cleanly by zone */
  function layoutMobile(groups) {
    const nodes = [];
    const zoneBoxes = [];
    let yCur = 64;
    const perRow = 3;

    groups.forEach((g, gi) => {
      const count = g.items.length;
      const rows = Math.ceil(count / perRow);
      const zoneTop = yCur;
      const firstRowY = zoneTop + 82;
      for (let i = 0; i < count; i++) {
        const r = Math.floor(i / perRow);
        const c = i % perRow;
        const inThisRow = Math.min(perRow, count - r * perRow);
        const rowW = 356;
        const startX = 22 + (rowW / inThisRow) * 0.5;
        const x = startX + c * (rowW / inThisRow);
        const y = firstRowY + r * 116 + (c === 1 && inThisRow === 3 ? 12 : 0);
        nodes.push({ ch: g.items[i], x, y, gi });
      }
      const zoneH = 82 + (rows - 1) * 116 + 70;
      zoneBoxes.push({ name: g.name, x: 14, y: zoneTop, w: 372, h: zoneH, cx: 200 });
      yCur += zoneH + 14;
    });

    const totalH = Math.max(660, yCur + 8);
    return { nodes, zoneBoxes, totalH };
  }

  function renderScene({ dark, current, groups, layout, W, H, mobile, freshFull, sumD, sumN }) {
    const uid = mobile ? 'svm' : 'svd';
    const sky = dark
      ? ['#0a1026', '#1e2252', '#4c2e66']
      : ['#c6ddf5', '#e4e7fa', '#fbe7d9'];
    const txtMain = dark ? '#e2e8f0' : '#1e293b';
    const txtSub = dark ? '#94a3b8' : '#475569';
    const zoneFill = dark ? 'rgba(255,255,255,0.035)' : 'rgba(255,255,255,0.34)';
    const zoneStroke = dark ? 'rgba(255,255,255,0.09)' : 'rgba(100,116,139,0.16)';
    const sumP = sumN ? Math.round((sumD * 100) / sumN) : 0;

    /* Stars */
    const starPts = mobile
      ? [[28, 22], [86, 16], [156, 26], [238, 18], [322, 24], [372, 42], [44, 62], [354, 88]]
      : [[44, 24], [138, 18], [260, 32], [410, 20], [560, 28], [720, 18], [880, 30], [1030, 22], [1148, 36], [190, 58], [640, 52], [960, 60]];
    const stars = starPts.map(([x, y], i) =>
      `<circle cx="${x}" cy="${y}" r="${i % 3 === 0 ? 1.3 : 0.9}" fill="#ffffff" opacity="${dark ? (i % 2 ? 0.78 : 0.45) : 0.55}"/>`
    ).join('');

    /* Soft Monument Valley horizon clouds */
    const clouds = mobile
      ? `<g fill="#ffffff" opacity="${dark ? '0.05' : '0.42'}"><ellipse cx="70" cy="68" rx="54" ry="12"/><ellipse cx="330" cy="78" rx="48" ry="10"/></g>`
      : `<g fill="#ffffff" opacity="${dark ? '0.045' : '0.42'}"><ellipse cx="160" cy="84" rx="90" ry="14"/><ellipse cx="610" cy="72" rx="115" ry="15"/><ellipse cx="1040" cy="88" rx="85" ry="13"/></g>`;

    /* Zone backdrops & subtle labels */
    const zones = layout.zoneBoxes.map(z => {
      if (mobile) {
        return `<g>
          <rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="16" fill="${zoneFill}" stroke="${zoneStroke}" stroke-width="1"/>
          <text x="${z.x + 12}" y="${z.y + 16}" font-size="10.5" font-weight="600" fill="${txtSub}" letter-spacing="0.4">${esc(z.name)}</text>
        </g>`;
      }
      return `<g>
        <rect x="${z.x - 10}" y="82" width="${z.w + 20}" height="314" rx="18" fill="${zoneFill}" stroke="${zoneStroke}" stroke-width="1"/>
        <text x="${z.cx}" y="102" text-anchor="middle" font-size="11.5" font-weight="600" fill="${txtSub}" letter-spacing="0.5">${esc(z.name)}</text>
      </g>`;
    }).join('');

    /* Single connecting bridge path across islands */
    const nodes = layout.nodes;
    let bridges = '';
    for (let i = 0; i < nodes.length - 1; i++) {
      const a = nodes[i], b = nodes[i + 1];
      const mx = ((a.x + b.x) / 2).toFixed(1);
      const my = (((a.y + b.y) / 2) + (a.gi === b.gi ? 10 : -14)).toFixed(1);
      const d = `M${a.x.toFixed(1)} ${(a.y + 6).toFixed(1)} Q${mx} ${my} ${b.x.toFixed(1)} ${(b.y + 6).toFixed(1)}`;
      const lit = a.ch.p >= 100;
      const col = lit ? (a.ch.theme && a.ch.theme.trail ? a.ch.theme.trail : '#5eead4') : (dark ? 'rgba(203,213,225,0.28)' : 'rgba(100,116,139,0.34)');
      if (lit) {
        bridges += `<path d="${d}" fill="none" stroke="${col}" stroke-width="5.5" stroke-linecap="round" opacity="0.24"/>`
          + `<path d="${d}" fill="none" stroke="${col}" stroke-width="2.2" stroke-linecap="round" opacity="0.92"/>`;
      } else {
        bridges += `<path d="${d}" fill="none" stroke="${col}" stroke-width="1.6" stroke-dasharray="4 4" stroke-linecap="round"/>`;
      }
    }

    /* Islands + Mini Towers + Labels + TAN */
    const islands = nodes.map((nd, idx) => {
      const ch = nd.ch;
      const th = ch.theme || {};
      const isCur = ch.id === current;
      const lbl = shortLabel(ch);
      const progTxt = `${ch.d}/${ch.n}`;
      const pillBg = dark ? 'rgba(15,23,42,0.72)' : 'rgba(255,255,255,0.82)';
      const pillStroke = isCur ? (th.trail || '#5eead4') : (dark ? 'rgba(148,163,184,0.25)' : 'rgba(100,116,139,0.22)');
      const bobDelay = ((idx % 5) * 0.45).toFixed(2);
      const scale = mobile ? '0.88' : '1';
      return `<a class="sv-isle${isCur ? ' is-cur' : ''}${ch.p >= 100 ? ' is-full' : ''}" href="#/survival?ch=${esc(ch.id)}" data-ch="${esc(ch.id)}">
        <title>${esc(ch.title)} · ${progTxt} (${ch.p}%)</title>
        <g transform="translate(${nd.x.toFixed(1)},${nd.y.toFixed(1)}) scale(${scale})">
          <g class="sv-isle-float" style="animation-delay:${bobDelay}s">
            ${islandBaseSVG(th, isCur, dark)}
            ${miniTowerSVG(th, ch.p, dark)}
            ${isCur ? idaTravelerSVG(th.trail) : ''}
            ${freshFull.has(ch.id) ? fireworkBurstSVG(th.gem) : ''}
          </g>
          <g transform="translate(0,40)">
            <rect x="-32" y="-10" width="64" height="27" rx="8" fill="${pillBg}" stroke="${pillStroke}" stroke-width="${isCur ? 1.4 : 0.9}"/>
            <text x="0" y="1.5" text-anchor="middle" font-size="10.5" font-weight="700" fill="${txtMain}">${esc(lbl)}</text>
            <text x="0" y="13" text-anchor="middle" font-size="9" font-weight="600" fill="${ch.p >= 100 ? (th.trail || '#10b981') : txtSub}">${progTxt}</text>
          </g>
        </g>
      </a>`;
    }).join('');

    /* Header strip inside sky: Crescent moon + title + overall progress pill */
    const progW = mobile ? 148 : 190;
    const progX = W - progW - 18;
    const fillW = Math.round(((progW - 24) * sumP) / 100);
    const header = `
      <path d="M36 22a9.5 9.5 0 1 0 10.6 12.6 7.5 7.5 0 1 1-10.6-12.6z" fill="${dark ? '#ffe799' : '#fff8d6'}" opacity="0.94"/>
      <text x="56" y="31" font-size="${mobile ? 12.5 : 15}" font-weight="700" fill="${txtMain}" letter-spacing="0.4">SURVIVAL WORLD</text>
      <text x="56" y="45" font-size="${mobile ? 9.2 : 10.5}" fill="${txtSub}">${mobile ? 'แตะเกาะข้ามบท · จำครบไฟสว่าง' : 'แตะเกาะเพื่อข้ามบท · ยิ่งจำครบ หอคอยยิ่งสว่าง'}</text>
      <g transform="translate(${progX},16)">
        <rect width="${progW}" height="34" rx="11" fill="${dark ? 'rgba(15,23,42,0.58)' : 'rgba(255,255,255,0.72)'}" stroke="${zoneStroke}" stroke-width="1"/>
        <text x="12" y="14" font-size="10" font-weight="600" fill="${txtSub}">จำแล้ว ${sumD}/${sumN}</text>
        <text x="${progW - 12}" y="14" text-anchor="end" font-size="10.5" font-weight="700" fill="${dark ? '#5eead4' : '#0f766e'}">${sumP}%</text>
        <rect x="12" y="21" width="${progW - 24}" height="5.5" rx="3" fill="${dark ? 'rgba(148,163,184,0.22)' : 'rgba(100,116,139,0.2)'}"/>
        <rect x="12" y="21" width="${fillW}" height="5.5" rx="3" fill="${dark ? '#5eead4' : '#14b8a6'}"/>
      </g>`;

    return `<svg class="${mobile ? 'sv-w-mob' : 'sv-w-desk'}" viewBox="0 0 ${W} ${H}" role="img" aria-label="แผนที่เกาะ Survival World">
      <defs>
        <linearGradient id="${uid}-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${sky[0]}"/>
          <stop offset="56%" stop-color="${sky[1]}"/>
          <stop offset="100%" stop-color="${sky[2]}"/>
        </linearGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#${uid}-sky)"/>
      ${stars}
      ${clouds}
      ${header}
      ${zones}
      ${bridges}
      ${islands}
    </svg>`;
  }

  function renderWorld(opts) {
    const dark = !!(opts && opts.dark);
    const current = (opts && opts.current) || '';
    const chapters = (opts && opts.chapters) || [];
    if (!chapters.length) return '';

    /* Detect newly-completed 100% chapters for one-shot firework */
    const freshFull = new Set();
    for (const c of chapters) {
      if (c.p >= 100) {
        if (initializedFull && !seenFull.has(c.id)) freshFull.add(c.id);
        seenFull.add(c.id);
      } else {
        seenFull.delete(c.id);
      }
    }
    initializedFull = true;

    const groups = groupChapters(chapters);
    const sumD = chapters.reduce((a, c) => a + (c.d || 0), 0);
    const sumN = chapters.reduce((a, c) => a + (c.n || 0), 0);

    const deskLayout = layoutDesktop(groups);
    const mobLayout = layoutMobile(groups);

    return `<div class="sv-world-wrap${dark ? ' is-dark' : ''}">`
      + renderScene({ dark, current, groups, layout: deskLayout, W: 1200, H: 420, mobile: false, freshFull, sumD, sumN })
      + renderScene({ dark, current, groups, layout: mobLayout, W: 400, H: mobLayout.totalH, mobile: true, freshFull, sumD, sumN })
      + `</div>`;
  }

  window.SURVIVAL_ART = { mascot, renderWorld };
})();
