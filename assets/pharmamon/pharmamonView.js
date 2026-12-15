/* Pokedrug / Pharmamon — Futuristic × Monument Valley Dark Cockpit, Spectrum Tables, 6-Col Compact, Armored Villains & 4 Evo Themes (v151) */
(function () {
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  const SYSTEMS = [
    { id: 'all', label: 'ทุกบท', short: 'All', color: '#2dd4bf', groups: null },
    { id: 'antimicrobials', label: 'S1 · Antimicrobials', short: 'S1 · Antimicrobials', color: '#10b981', groups: ['cellwall','protein','dna_folate','abx_extra','tb','fungal','viral','parasite'] },
    { id: 'respiratory', label: 'S2 · Respiratory', short: 'S2 · Respiratory', color: '#38bdf8', groups: ['respiratory'] },
    { id: 'cns', label: 'S3 · CNS & Psych', short: 'S3 · CNS & Psych', color: '#a78bfa', groups: ['cns'] },
    { id: 'repro_endo', label: 'S4 · Repro & Endo', short: 'S4 · Repro & Endo', color: '#f472b6', groups: ['repro_endo'] },
    { id: 'msk_immuno', label: 'S5 · MSK · Immuno · Heme', short: 'S5 · MSK/Immuno/Heme', color: '#fb923c', groups: ['msk_immuno'] },
    { id: 'gi_hepato', label: 'S6 · GI & Hepato', short: 'S6 · GI & Hepato', color: '#38bdf8', groups: ['gi_hepato'] },
    { id: 'derm_eye', label: 'S7A · Derm & Eye', short: 'S7A · Derm & Eye', color: '#a3e635', groups: ['derm_eye'] },
    { id: 'er_anes', label: 'S7B · ER & Anesthesia', short: 'S7B · ER & Anes', color: '#f97316', groups: ['er_anes'] },
    { id: 'cvs', label: 'S8 · CVS (หัวใจ/ความดัน)', short: 'S8 · CVS', color: '#fb7185', groups: ['cvs'], splitOnly: true },
    { id: 'renal', label: 'S9 · Renal (ไต/ขับปัสสาวะ)', short: 'S9 · Renal', color: '#38bdf8', groups: ['renal'], splitOnly: true }
  ];

  // Master Antibiotic Spectrum Table (23 Core Drugs × 14 Pathogen Columns)
  const MASTER_COLS = [
    { k: 'mssa', lbl: 'MSSA' }, { k: 'mrsa', lbl: 'MRSA' }, { k: 'strep', lbl: 'Strep' },
    { k: 'faecalis', lbl: 'E. faecalis' }, { k: 'vre', lbl: 'VRE' },
    { k: 'oralAn', lbl: 'Oral An.' }, { k: 'gutAn', lbl: 'Gut (Bact.)' }, { k: 'cdiff', lbl: 'C. diff' },
    { k: 'ecoli', lbl: 'E.coli/Kleb' }, { k: 'hflu', lbl: 'H.flu/Prot' }, { k: 'pseudo', lbl: 'Pseudomonas' },
    { k: 'esbl', lbl: 'ESBL/AmpC' }, { k: 'cre', lbl: 'CRE/CRAB' },
    { k: 'atyp', lbl: 'Atypicals' }
  ];
  const MASTER_ROWS = [
    { id: 'pen-gv',    cat: 'beta', col: '#fb923c', note: 'Syphilis · Actinomyces',      v: [0,0,2,1,0, 2,0,0, 0,0,0,0,0, 0] },
    { id: 'cloxa',     cat: 'beta', col: '#f97316', note: 'DOC MSSA',                    v: [2,0,1,0,0, 0,0,0, 0,0,0,0,0, 0] },
    { id: 'amoxi',     cat: 'beta', col: '#38bdf8', note: '+BLI คลุม MSSA/Gut/PA',       v: [1,0,2,2,0, 2,1,0, 1,2,1,0,1, 0] },
    { id: 'ceph1',     cat: 'beta', col: '#fb923c', note: 'Surg Proph · MSSA',           v: [2,0,2,0,0, 1,0,0, 1,1,0,0,0, 0] },
    { id: 'ceph2',     cat: 'beta', col: '#f59e0b', note: 'Cefoxitin คลุม Gut An.',      v: [1,0,2,0,0, 1,2,0, 2,2,0,0,0, 0] },
    { id: 'ceph3',     cat: 'beta', col: '#eab308', note: 'Ceftazidime คลุม PA',         v: [1,0,2,0,0, 1,0,0, 2,2,2,0,0, 0] },
    { id: 'ceph45',    cat: 'beta', col: '#ef4444', note: 'Cefepime(PA) · Ceftar(MRSA)', v: [2,2,2,0,0, 1,0,0, 2,2,2,1,0, 0] },
    { id: 'mero-imi',  cat: 'beta', col: '#10b981', note: 'Broadest · ESBL DOC',         v: [2,0,2,1,0, 2,2,0, 2,2,2,2,0, 0] },
    { id: 'erta',      cat: 'beta', col: '#14b8a6', note: 'ไม่คลุม Pseudomonas!',        v: [2,0,2,0,0, 2,2,0, 2,2,0,2,0, 0] },
    { id: 'vanco',     cat: 'gp',   col: '#a855f7', note: 'MRSA IV · C.diff PO',         v: [2,2,2,2,0, 1,0,2, 0,0,0,0,0, 0] },
    { id: 'linezolid', cat: 'gp',   col: '#c084fc', note: 'MRSA + VRE (50S)',            v: [2,2,2,2,2, 1,0,0, 0,0,0,0,0, 0] },
    { id: 'clinda',    cat: 'ana',  col: '#ec4899', note: 'Above Diaphragm · CA-MRSA',   v: [2,1,2,0,0, 2,1,0, 0,0,0,0,0, 0] },
    { id: 'metro',     cat: 'ana',  col: '#22c55e', note: 'Below Diaphragm · C.diff',    v: [0,0,0,0,0, 1,2,2, 0,0,0,0,0, 0] },
    { id: 'ag',        cat: 'gn',   col: '#8b5cf6', note: 'Gram- Synergy (ห้ามเดี่ยว)',  v: [1,0,0,1,0, 0,0,0, 2,2,2,1,0, 0] },
    { id: 'fq',        cat: 'gn',   col: '#0ea5e9', note: 'Cipro(PA) · Moxi(An/No UTI)', v: [1,0,2,1,0, 1,1,0, 2,2,2,0,0, 2] },
    { id: 'macro',     cat: 'ana',  col: '#38bdf8', note: 'Atypicals · CAP',             v: [1,0,2,0,0, 1,0,0, 0,2,0,0,0, 2] },
    { id: 'tetra',     cat: 'gp',   col: '#f59e0b', note: 'Doxy: CA-MRSA · Atypical',    v: [2,2,1,0,0, 1,0,0, 1,2,0,0,0, 2] },
    { id: 'tmpsmx',    cat: 'gp',   col: '#6366f1', note: 'CA-MRSA · S.malto · PCP',     v: [2,2,1,0,0, 0,0,0, 2,2,0,0,0, 0] },
    { id: 'ctol-tazo', cat: 'icu',  col: '#f97316', note: 'DTR-Pseudomonas!',            v: [0,0,1,0,0, 0,0,0, 2,2,2,2,0, 0] },
    { id: 'caz-avi',   cat: 'icu',  col: '#a855f7', note: 'KPC & OXA-48 (ไม่คลุม NDM)',  v: [0,0,0,0,0, 0,0,0, 2,2,2,2,2, 0] },
    { id: 'sul-durlo', cat: 'icu',  col: '#ec4899', note: 'CRAB Targeted!',              v: [0,0,0,0,0, 0,0,0, 1,1,0,0,2, 0] },
    { id: 'colistin',  cat: 'icu',  col: '#64748b', note: 'Last Resort CRE/CRAB',        v: [0,0,0,0,0, 0,0,0, 2,2,2,2,2, 0] },
    { id: 'tige',      cat: 'icu',  col: '#10b981', note: 'CRAB/VRE (ไม่คลุม PA!)',      v: [2,2,2,2,2, 2,2,0, 2,2,0,2,2, 2] }
  ];

  // Focused Resistance & Common Exam Pathogens Sub-Tables
  const SUB_TABLES = {
    cre_gn: {
      id: 'cre_gn',
      title: '1. เชื้อดื้อยา Gram-Negative (ESBL · AmpC · KPC · OXA-48 · NDM · DTR-PA · CRAB)',
      desc: 'ตารางเลือกยาเมื่อดื้อ 1st-line — จำแม่นว่าตัวไหนแก้ KPC/OXA-48 ตัวไหนโดน NDM ตีแตก และตัวไหนปราบ CRAB!',
      cols: ['ESBL', 'AmpC', 'KPC', 'OXA-48', 'NDM (MBL)', 'P. aeruginosa (DTR)', 'CRAB (Acineto)'],
      rows: [
        { id: 'mero-imi',  vals: ['g:DOC', 'g:ดีมาก', 'r:ดื้อ', 'r:ดื้อ', 'r:ดื้อ', 'y:ถ้าไม่ DTR', 'r:ดื้อ'] },
        { id: 'ceph45',    vals: ['y:ไม่แนะนำ', 'g:DOC', 'r:ดื้อ', 'r:ดื้อ', 'r:ดื้อ', 'g:1st-line', 'r:ดื้อ'] },
        { id: 'ctol-tazo', vals: ['g:ดี', 'y:พอได้', 'r:ดื้อ', 'r:ดื้อ', 'r:ดื้อ', 'g:DOC DTR-PA', 'r:ดื้อ'] },
        { id: 'caz-avi',   vals: ['g:ดีมาก', 'g:ดีมาก', 'g:DOC KPC', 'g:DOC OXA', 'r:ดื้อ (+ATM)', 'g:ดี', 'r:ดื้อ'] },
        { id: 'sul-durlo', vals: ['y:ไม่เด่น', 'r:ไม่ใช้', 'r:ไม่ใช้', 'r:ไม่ใช้', 'r:ไม่ใช้', 'r:ดื้อ', 'g:DOC CRAB'] },
        { id: 'amoxi',     vals: ['r:ดื้อ', 'r:ดื้อ', 'r:ดื้อ', 'r:ดื้อ', 'r:ดื้อ', 'r:ไม่คลุม', 'g:HD Ampi-Sul'] },
        { id: 'tige',      vals: ['g:ดี', 'g:ดี', 'g:ดี', 'g:ดี', 'g:ดี', 'r:ดื้อธรรมชาติ', 'g:ใช้ร่วม'] },
        { id: 'colistin',  vals: ['g:สำรอง', 'g:สำรอง', 'g:สำรอง', 'g:สำรอง', 'g:สำรอง', 'g:สำรอง', 'g:สำรองพิษไต'] }
      ]
    },
    staph_gp: {
      id: 'staph_gp',
      title: '2. ขั้นบันได Gram-Positive (MSSA → MRSA → VRSA / VRE · C. diff)',
      desc: 'เจอ MSSA ต้องรีบ De-escalate จาก Vanco กลับมา Cloxacillin/Cefazolin · ดื้อ Vanco (VRE/VRSA) ขยับไป Linezolid!',
      cols: ['MSSA (1st-line)', 'MRSA (IV รุนแรง)', 'MRSA (ผิวหนัง PO)', 'E. faecalis', 'VRE (faecium)', 'C. diff (PO)'],
      rows: [
        { id: 'cloxa',     vals: ['g:DOC #1', 'r:ดื้อ PBP2a', 'r:ดื้อ', 'r:ไม่คลุม', 'r:ดื้อ', 'r:ไม่ใช้'] },
        { id: 'ceph1',     vals: ['g:DOC #1', 'r:ดื้อ PBP2a', 'r:ดื้อ', 'r:LAME rule', 'r:ดื้อ', 'r:ไม่ใช้'] },
        { id: 'vanco',     vals: ['y:ด้อยกว่า Cloxa', 'g:DOC #1', 'r:IV เท่านั้น', 'g:ดี', 'r:ดื้อ VRE', 'g:DOC PO'] },
        { id: 'teico',     vals: ['y:สำรอง', 'g:ใช้แทน Vanco', 'r:IV/IM', 'g:ดี', 'r:ดื้อ VanA', 'y:PO ได้'] },
        { id: 'linezolid', vals: ['y:เก็บไว้ก่อน', 'g:Pneumonia ดี', 'g:PO ได้', 'g:ดี', 'g:DOC VRE', 'r:ไม่ใช้'] },
        { id: 'ceph45',    vals: ['g:ดี', 'g:Ceftaroline', 'r:IV เท่านั้น', 'r:ไม่คลุม', 'r:ดื้อ', 'r:ไม่ใช้'] },
        { id: 'tmpsmx',    vals: ['g:ดี', 'y:ไม่ใช้ติดเชื้อเลือด', 'g:DOC CA-MRSA', 'r:ดื้อในร่างกาย', 'r:ดื้อ', 'r:ไม่ใช้'] },
        { id: 'tetra',     vals: ['g:Doxy', 'y:ไม่ใช้ติดเชื้อเลือด', 'g:DOC CA-MRSA', 'r:ดื้อมาก', 'y:Tige ได้', 'r:ไม่ใช้'] }
      ]
    },
    common_traps: {
      id: 'common_traps',
      title: '3. เชื้อออกสอบบ่อย & กับดัก (Pseudomonas · Anaerobes · Atypicals · Listeria · Actinomyces · S. malto)',
      desc: 'รวมจุดที่ข้อสอบชอบหลอก — เช่น Ertapenem ไม่คลุม PA, Actinomyces ใช้ Penicillin ห้ามใช้ Metro, S. maltophilia ใช้ TMP-SMX!',
      cols: ['P. aeruginosa', 'Oral Anaerobe', 'Gut Anaerobe', 'Atypicals', 'Actinomyces', 'Listeria', 'S. maltophilia'],
      rows: [
        { id: 'pen-gv',   vals: ['r:ไม่คลุม', 'g:ดีมาก', 'r:ไม่คลุม', 'r:ไม่มีผนัง', 'g:DOC!', 'y:Ampi ดีกว่า', 'r:ดื้อ'] },
        { id: 'amoxi',    vals: ['y:Pip-Tazo คลุม', 'g:ดีมาก', 'g:Amoxi-Clav', 'r:ไม่คลุม', 'g:DOC!', 'g:DOC Ampi!', 'r:ดื้อ'] },
        { id: 'ceph3',    vals: ['g:Ceftazidime', 'y:อ่อน', 'r:ไม่คลุม', 'r:ไม่คลุม', 'r:ไม่ใช้', 'r:LAME rule!', 'r:ดื้อ'] },
        { id: 'erta',     vals: ['r:กับดัก! ไม่คลุม', 'g:ดีมาก', 'g:ดีมาก', 'r:ไม่คลุม', 'y:เกินจำเป็น', 'r:ไม่คลุม', 'r:ดื้อ'] },
        { id: 'metro',    vals: ['r:ไม่คลุม', 'y:อ่อนกว่า Clinda', 'g:DOC Gut!', 'r:ไม่คลุม', 'r:กับดัก! ดื้อ', 'r:ไม่คลุม', 'r:ดื้อ'] },
        { id: 'clinda',   vals: ['r:ไม่คลุม', 'g:DOC Oral!', 'y:ดื้อมากขึ้น', 'r:ไม่คลุม', 'y:ทางเลือก', 'r:ไม่คลุม', 'r:ดื้อ'] },
        { id: 'fq',       vals: ['g:Cipro/Levo', 'y:Moxi ดี', 'y:Moxi ดี', 'g:DOC', 'r:ไม่ใช้', 'r:ไม่ใช้', 'y:Levo ทางเลือก'] },
        { id: 'tmpsmx',   vals: ['r:ดื้อธรรมชาติ', 'r:ไม่คลุม', 'r:ไม่คลุม', 'r:ไม่คลุม', 'r:ไม่ใช้', 'y:ทางเลือก', 'g:DOC #1!'] }
      ]
    }
  };

  // Villain Resistance Armor Progression & Sub-Table Links
  const BOSS_PROGRESSION = {
    evilqueen: {
      subTable: 'staph_gp',
      tiers: [
        { lbl: 'MSSA', sub: 'Base Form · แพ้ Cloxacillin/Cefazolin', armor: 0 },
        { lbl: 'MRSA', sub: 'เกราะ PBP2a + โล่เงิน · ใช้ Vancomycin', armor: 1 },
        { lbl: 'VRSA / VISA', sub: 'เกราะผลึกดำเต็มตัว + ดาบคู่ · ต้อง Linezolid!', armor: 2 }
      ]
    },
    hades: {
      subTable: 'cre_gn',
      tiers: [
        { lbl: 'Wild E.coli', sub: 'Base Form · แพ้ Ceftriaxone', armor: 0 },
        { lbl: 'ESBL / AmpC', sub: 'เกราะเอนไซม์เพลิง · ใช้ Meropenem / Cefepime', armor: 1 },
        { lbl: 'CRE (KPC/NDM)', sub: 'เกราะนรกเต็มยศ + ตรีศูล · CAZ-AVI / Colistin!', armor: 2 }
      ]
    },
    ursula: {
      subTable: 'cre_gn',
      tiers: [
        { lbl: 'Wild PA', sub: 'Base Form · แพ้ Cefepime / Pip-Tazo', armor: 0 },
        { lbl: 'MDR-PA', sub: 'เกราะ Efflux Pump · ใช้ Meropenem / Ceftolozane', armor: 1 },
        { lbl: 'DTR-PA', sub: 'เกราะเลวีอาธานเต็มตัว + คทา · Ceftolozane-Tazo!', armor: 2 }
      ]
    },
    maleficent: {
      subTable: 'cre_gn',
      tiers: [
        { lbl: 'Acinetobacter', sub: 'Base Form · แพ้ Ampi-Sulbactam', armor: 0 },
        { lbl: 'MDR-AB', sub: 'เกราะปีกเหล็ก · ใช้ High-dose Ampi-Sulbactam', armor: 1 },
        { lbl: 'CRAB', sub: 'เกราะคริสตัลมืด + คทามังกร · Sulbactam-Durlo!', armor: 2 }
      ]
    },
    facilier: {
      subTable: 'common_traps',
      tiers: [
        { lbl: 'Actinomyces', sub: 'ตัวลวงห้าม Metro · ใช้ Penicillin!', armor: 0 },
        { lbl: 'Listeria', sub: 'เกราะกัน Ceph (LAME) · ใช้ Ampicillin!', armor: 1 },
        { lbl: 'S. maltophilia', sub: 'เกราะกัน Carbapenem · ต้อง TMP-SMX!', armor: 2 }
      ]
    }
  };

  function renderArmoredBossSVG(ART, boss, armorTier) {
    const base = ART.renderBossSVG(boss, { isDark: true });
    if (!armorTier || armorTier === 0) return base;
    let overlay = '';
    if (armorTier === 1) {
      overlay = `
        <g pointer-events="none">
          <path d="M46,118 Q62,102 78,118 L72,134 L50,130 Z" fill="#475569" stroke="#38bdf8" stroke-width="2"/>
          <path d="M154,118 Q138,102 122,118 L128,134 L150,130 Z" fill="#475569" stroke="#38bdf8" stroke-width="2"/>
          <path d="M24,106 L48,100 L48,138 Q36,154 24,138 Z" fill="rgba(15,23,42,0.88)" stroke="#38bdf8" stroke-width="2.6"/>
          <path d="M36,108 L36,142 M28,122 L44,122" stroke="#7dd3fc" stroke-width="2"/>
          <polygon points="164,90 176,126 160,126" fill="#cbd5e1" stroke="#38bdf8" stroke-width="1.5"/>
          <rect x="164" y="126" width="8" height="14" rx="2" fill="#f59e0b"/>
        </g>`;
    } else if (armorTier >= 2) {
      overlay = `
        <g pointer-events="none">
          <circle cx="100" cy="100" r="88" fill="none" stroke="#f43f5e" stroke-width="2.5" stroke-dasharray="10 6" opacity="0.8"/>
          <polygon points="36,116 58,92 80,118 68,142 42,136" fill="#1e1b4b" stroke="#fb7185" stroke-width="2.4"/>
          <polygon points="164,116 142,92 120,118 132,142 158,136" fill="#1e1b4b" stroke="#fb7185" stroke-width="2.4"/>
          <polygon points="100,118 112,132 100,146 88,132" fill="#f43f5e" stroke="#fde047" stroke-width="2"/>
          <polygon points="74,46 84,22 100,38 116,22 126,46" fill="#fbbf24" stroke="#f43f5e" stroke-width="2"/>
          <line x1="26" y1="42" x2="26" y2="170" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
          <path d="M12,56 L26,28 L40,56 M26,28 L26,64" fill="none" stroke="#fb7185" stroke-width="3.2" stroke-linecap="round"/>
          <polygon points="174,34 184,126 164,126" fill="#f43f5e" stroke="#fde047" stroke-width="2"/>
          <rect x="160" y="124" width="28" height="7" rx="3" fill="#fbbf24"/>
          <rect x="170" y="131" width="8" height="20" rx="2" fill="#9f1239"/>
        </g>`;
    }
    return base.replace('</svg>', overlay + '</svg>');
  }

  function renderEvoBgSVG(style) {
    if (style === 'emerald') {
      return `<svg class="pm-meadow-svg" viewBox="0 0 1100 300" preserveAspectRatio="xMidYMid slice"><rect width="1100" height="300" fill="#04191e"/><g fill="#030f12"><path d="M0,300 L0,40 L70,80 L70,300 Z"/><path d="M1100,300 L1100,30 L1020,80 L1020,300 Z"/></g><rect x="512" y="34" width="46" height="220" fill="#34d399" opacity="0.35"/><path d="M512,34 Q535,4 558,34 Z" fill="#e0f2fe" opacity="0.7"/><polygon points="140,255 550,220 960,255 550,290" fill="#0c3b3a" stroke="#2dd4bf" stroke-opacity="0.45"/><path d="M562,22 A14,14 0 1,1 550,44 A11,11 0 1,0 562,22 Z" fill="#ccfbf1" opacity="0.8"/></svg>`;
    }
    if (style === 'sunlit') {
      return `<svg class="pm-meadow-svg" viewBox="0 0 1100 300" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="evSun" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f7fee7"/><stop offset="55%" stop-color="#d9f99d"/><stop offset="100%" stop-color="#86efac"/></linearGradient></defs><rect width="1100" height="300" fill="url(#evSun)"/><path d="M0,210 Q180,120 360,200 T720,190 T1100,205 L1100,300 L0,300 Z" fill="#a7f3d0" opacity="0.7"/><path d="M0,248 Q260,185 550,235 T1100,230 L1100,300 L0,300 Z" fill="#4ade80" opacity="0.45"/><rect x="940" y="68" width="42" height="175" fill="#d6c5a3"/><polygon points="940,68 961,44 982,68" fill="#ef4444"/><path d="M961,44 Q982,36 998,48 Q982,56 961,52 Z" fill="#dc2626"/></svg>`;
    }
    if (style === 'pastel') {
      return `<svg class="pm-meadow-svg" viewBox="0 0 1100 300" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="evPas" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e0f2fe"/><stop offset="55%" stop-color="#fce7f3"/><stop offset="100%" stop-color="#ccfbf1"/></linearGradient></defs><rect width="1100" height="300" fill="url(#evPas)"/><g fill="#ffffff" opacity="0.65"><circle cx="160" cy="80" r="46"/><circle cx="210" cy="70" r="56"/><circle cx="910" cy="72" r="52"/></g><polygon points="120,255 550,218 980,255 550,290" fill="#ffffff" opacity="0.78" stroke="#5eead4"/><rect x="78" y="96" width="38" height="160" fill="#fbcfe8"/><path d="M78,96 Q97,68 116,96 Z" fill="#f472b6"/></svg>`;
    }
    return `<svg class="pm-meadow-svg" viewBox="0 0 1100 300" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="evTw" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1e1b4b"/><stop offset="52%" stop-color="#581c87" stop-opacity="0.75"/><stop offset="100%" stop-color="#0f172a"/></linearGradient></defs><rect width="1100" height="300" fill="url(#evTw)"/><path d="M895,38 A15,15 0 1,1 882,62 A12,12 0 1,0 895,38 Z" fill="#fef9c3" opacity="0.85"/><g fill="#1e293b" opacity="0.85"><rect x="46" y="88" width="48" height="212"/><path d="M46,88 Q70,58 94,88 Z" fill="#334155"/><rect x="64" y="132" width="12" height="20" rx="6" fill="#fde047"/><rect x="975" y="72" width="56" height="228"/><path d="M975,72 Q1003,38 1031,72 Z" fill="#334155"/><rect x="996" y="122" width="14" height="22" rx="7" fill="#fde047"/></g></svg>`;
  }

  function renderPharmamonPage(container, ctx) {
    const BASE_D = window.PHARMAMON_DATA;
    const ART = window.PHARMAMON_ART;
    const MAP = window.PHARMAMON_MAP;
    if (!BASE_D || !ART) {
      container.innerHTML = '<p class="empty">กำลังโหลดข้อมูล Pharmamon…</p>';
      return;
    }

    const S = ctx.state;
    if (!S.pharmamon || typeof S.pharmamon !== 'object') S.pharmamon = {};
    if (!S.pokedrugEvoBg) S.pokedrugEvoBg = 'twilight';
    const saveState = ctx.save;

    const isSplit = !!(ctx.splitMode && window.POKEDRUG_SPLIT);
    const D = isSplit ? window.POKEDRUG_SPLIT.buildSplitData(BASE_D) : BASE_D;
    if (isSplit && window.POKEDRUG_SPLIT.migrateProgress(S, D)) {
      saveState();
    }
    const resolveId = id => {
      if (!id) return null;
      if (D.byId && D.byId[id]) return id;
      return (D.resolveId && D.resolveId(id)) || id;
    };

    const ACTIVE_SYSTEMS = SYSTEMS.filter(s => !s.splitOnly || isSplit);
    const SECTORS = ((MAP && MAP.COUNTRIES) || []).filter(c => !c.splitOnly || isSplit);
    const SECTOR_BY_ID = (MAP && MAP.COUNTRY_BY_ID) || {};

    const ui = {
      tab: 'map',           // map | dex | evo | bosses | drill
      compact6: true,
      groupByEvo: true,
      specFilter: 'all',
      subTable: 'cre_gn',
      zoomCountry: null,
      system: 'all',
      subGroup: 'all',
      organ: 'all',
      mastery: 'all',
      q: '',
      collapsed: {},
      modalId: null,
      activeEmbIdx: 0,
      activeFormIdx: 0,
      cardForms: {},
      bossModalId: null,
      drillMode: 'guess',
      drillScore: 0,
      drillTotal: 0,
      drillQ: null,
      drillAnswered: null,
      openEvo: {},
      cypFilter: 'all',
      cypSide: 'ind',
      cypAgent: 'tb-rif',
      cypVictim: 'warfarin',
      dsQ: '',
      dsScope: 'all'
    };

    /* ===== owner draft: pmCypLab — CYP450 Inducer/Inhibitor Data, Badges & Interactive Lab ===== */
    const CYP_FLAME_SVG = '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M8.5 1.5C9.5 4.2 7 5.5 7.5 7.5c.3 1.1 1.4 1.4 2.1.6.7-.8.9-1.9.7-2.8 1.9 1.4 2.8 3.4 2.5 5.6-.4 2.3-2.3 3.8-4.8 3.8-2.7 0-4.8-1.9-4.8-4.6 0-2.5 1.5-4.7 3.7-6.8.5-.5 1.1-1.2 1.6-1.8z" fill="currentColor"/></svg>';
    const CYP_ICE_SVG = '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M8 1.5v13M2.4 4.8l11.2 6.4M13.6 4.8L2.4 11.2M6.3 2.8L8 4.4l1.7-1.6M6.3 13.2L8 11.6l1.7 1.6M3.1 6.7l2-.6-.5-2.1M12.9 9.3l-2 .6.5 2.1M12.9 6.7l-2-.6.5-2.1M3.1 9.3l2 .6-.5 2.1" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>';

    const CYP_AGENTS = [
      // Inducers (CRAP GPS)
      { id: 'tb-rif', drugId: 'tb-rif', role: 'ind', code: 'R', name: 'Rifampicin', iso: 'CYP3A4 · 2C9 · 2C19 (แรงสุด)', note: 'เร่งทำลายยาแรงที่สุด! ทำ COCs ล้มเหลว, Warfarin/CNI/HIV ART ตกฮวบ', safeAlt: 'Rifabutin (เหนี่ยวนำน้อยกว่ามาก)' },
      { id: 'cns-cbz', drugId: 'cns-cbz', role: 'ind', code: 'C', name: 'Carbamazepine', iso: 'CYP3A4 · Auto-inducer', note: 'เร่งทำลายทั้งยาอื่น (COCs, Warfarin) และทำลายตัวเองด้วย!', safeAlt: 'Levetiracetam (ไม่ยุ่งกับ CYP)' },
      { id: 'cns-phenytoin', drugId: 'cns-phenytoin', role: 'ind', code: 'P', name: 'Phenytoin', iso: 'CYP3A4 · 2C9', note: 'เร่งทำลาย COCs, Warfarin, Steroids, Vitamin D (กระดูกบาง)', safeAlt: 'Levetiracetam' },
      { id: 'cns-phenobarb', drugId: 'cns-phenobarb', role: 'ind', code: 'P', name: 'Phenobarbital', iso: 'CYP3A4 · 2C9 · UGT', note: 'เร่งทำลาย Warfarin, COCs, Theophylline, Steroids', safeAlt: 'Levetiracetam' },
      { id: 'cyp-griseo', drugId: null, role: 'ind', code: 'G', name: 'Griseofulvin', iso: 'CYP3A4 · 2C9', note: 'ยาเชื้อราที่ดันเป็น Inducer (ตรงข้ามกับ Azoles ที่เป็น Inhibitor!) ทำ Warfarin/COCs ตก', safeAlt: 'Terbinafine (ไม่เร่ง CYP)' },
      { id: 'cyp-stjohn', drugId: null, role: 'ind', code: 'S', name: "St. John's Wort", iso: 'CYP3A4 · P-gp', note: 'สมุนไพรแก้ซึมเศร้า — ทำ COCs ล้มเหลว, Cyclosporine ตกจนสลัดอวัยวะ + เสี่ยง Serotonin syndrome', safeAlt: 'งดสมุนไพรนี้เมื่อกินยาประจำ' },
      { id: 'cyp-alc-chr', drugId: null, role: 'ind', code: 'A', name: 'Chronic Alcohol (เหล้าเรื้อรัง)', iso: 'CYP2E1', note: 'เหล้าเรื้อรังเร่ง CYP2E1 → เปลี่ยน Paracetamol เป็น NAPQI พิษตับรุนแรง!', safeAlt: 'ลดโดส Paracetamol ≤ 2 g/วัน ในคนดื่มหนัก' },
      { id: 'cyp-smoke', drugId: null, role: 'ind', code: 'Sm', name: 'Smoking (บุหรี่)', iso: 'CYP1A2', note: 'ควันบุหรี่ (PAH) เร่ง CYP1A2 → Theophylline/Clozapine ตก · ถ้าหยุดสูบกะทันหัน ระดับยาจะพุ่งเป็นพิษ!', safeAlt: 'ลดโดส Clozapine/Theophylline ทันทีเมื่อคนไข้เลิกบุหรี่' },
      // Inhibitors (SICKFACES.COM + Ritonavir / Amiodarone)
      { id: 'macro', drugId: 'macro', role: 'inh', code: 'E', name: 'Clarithromycin / Erythromycin', iso: 'CYP3A4 · P-gp', note: 'ห้ามชน Colchicine (พิษถึงตาย!) และ Statins (Rhabdomyolysis!)', safeAlt: 'Azithromycin (ไม่ยับยั้ง CYP3A4!)' },
      { id: 'azole', drugId: 'azole', role: 'inh', code: 'K/F', name: 'Azoles (Keto / Flu / Itra / Vori)', iso: 'CYP3A4 · 2C9', note: 'เบรก CYP แรงมาก! ดัน Warfarin เลือดออก, Cyclosporine/Colchicine/Statins พิษ', safeAlt: 'Echinocandins (ไม่ยุ่ง CYP)' },
      { id: 'metro', drugId: 'metro', role: 'inh', code: 'M', name: 'Metronidazole', iso: 'CYP2C9', note: 'ดัน Warfarin จน INR พุ่งเลือดออกง่าย (+ ห้ามกินคู่แอลกอฮอล์ Disulfiram-like)', safeAlt: 'ติดตาม INR ใกล้ชิด / ลดโดส Warfarin' },
      { id: 'tmpsmx', drugId: 'tmpsmx', role: 'inh', code: 'S', name: 'TMP-SMX (Sulfonamides)', iso: 'CYP2C9', note: 'ดัน Warfarin จนเลือดออก + แย่งจับโปรตีน + ดัน Phenytoin/Sulfonylurea (น้ำตาลตก)', safeAlt: 'Nitrofurantoin / Cephalexin (ถ้าใช้แทนได้)' },
      { id: 'fq', drugId: 'fq', role: 'inh', code: 'C', name: 'Ciprofloxacin', iso: 'CYP1A2', note: 'ดัน Theophylline (ชัก/ใจสั่น), Clozapine, Warfarin', safeAlt: 'Levofloxacin (ไม่ยับยั้ง CYP1A2)' },
      { id: 'gi-ppi', drugId: 'gi-ppi', role: 'inh', code: 'O', name: 'Omeprazole / Esomeprazole', iso: 'CYP2C19', note: 'ข้อยกเว้นออกสอบ! ขวางการเปลี่ยน Prodrug Clopidogrel → เกล็ดเลือดจับตัวอุด Stent!', safeAlt: 'Pantoprazole (ไม่ยับยั้ง CYP2C19!)' },
      { id: 'gi-h2', drugId: 'gi-h2', role: 'inh', code: 'C', name: 'Cimetidine', iso: 'Pan-CYP Inhibitor', note: 'ยับยั้ง CYP เกือบทุกตัว (Warfarin, Theophylline, Phenytoin) + ฤทธิ์ Anti-androgen (นมโต)', safeAlt: 'Famotidine (ปลอดภัย ไม่ยับยั้ง CYP!)' },
      { id: 'tb-inh', drugId: 'tb-inh', role: 'inh', code: 'I', name: 'Isoniazid (INH)', iso: 'CYP2C9 · 2C19 · 3A4', note: 'ตรงข้าม Rifampicin! INH เป็น Inhibitor ดัน Phenytoin/CBZ/Warfarin เป็นพิษ', safeAlt: 'เช็กระดับยา Phenytoin/INR เมื่อเริ่ม INH' },
      { id: 'cns-valproate', drugId: 'cns-valproate', role: 'inh', code: 'S', name: 'Sodium Valproate', iso: 'UGT · CYP2C9', note: 'เบรกการกำจัด Lamotrigine จนระดับพุ่ง 2 เท่า → เสี่ยง SJS/TEN รุนแรง!', safeAlt: 'ลดโดส Lamotrigine ลงครึ่งหนึ่งและไต่ช้ามาก' },
      { id: 'covid', drugId: 'covid', role: 'inh', code: 'R', name: 'Ritonavir (Paxlovid)', iso: 'CYP3A4 (แรงที่สุด!)', note: 'ตั้งใจใช้เบรก CYP3A4 เพื่อบูสต์ยาต้านไวรัส → ห้ามชน Statins, Colchicine, Tacrolimus, Amiodarone', safeAlt: 'หยุด Statin ชั่วคราว หรือเปลี่ยนเป็น Molnupiravir/Remdesivir' },
      { id: 'msk-cni', drugId: 'msk-cni', role: 'inh', code: 'Cy', name: 'Cyclosporine', iso: 'CYP3A4 · P-gp', note: 'เป็นทั้งเหยื่อและตัวยับยั้ง P-gp → ห้ามชน Colchicine/Statins', safeAlt: 'ปรับโดสและเจาะระดับยาใกล้ชิด' },
      { id: 'cns-ssri', drugId: 'cns-ssri', role: 'inh', code: 'SSRI', name: 'Fluoxetine / Paroxetine / Fluvoxamine', iso: 'CYP2D6 · 1A2', note: 'เบรก CYP2D6 → ลดฤทธิ์ Tamoxifen/Codeine (Prodrug!) · Fluvoxamine ดัน Theophylline', safeAlt: 'Sertraline / Escitalopram (ชนยาน้อยสุด)' },
      { id: 'cyp-amio', drugId: null, role: 'inh', code: 'A', name: 'Amiodarone / Grapefruit / Verapamil', iso: 'CYP3A4 · 2C9 · 2D6 · P-gp', note: 'Amiodarone ดัน Warfarin/Digoxin พิษ · Grapefruit เบรก CYP3A4 ลำไส้ → Statins/CCBs/Midazolam พิษ · Verapamil/Diltiazem เบรก CYP3A4/P-gp', safeAlt: 'ลดโดส Warfarin/Digoxin 30–50% · งดน้ำเกรปฟรุต' }
    ];
    const CYP_BY_DRUG = {};
    CYP_AGENTS.forEach(a => { if (a.drugId) CYP_BY_DRUG[a.drugId] = a; });
    if (isSplit && D.SPLIT_CYP_OVERRIDES) {
      Object.assign(CYP_BY_DRUG, D.SPLIT_CYP_OVERRIDES);
    }

    const CYP_VICTIMS = [
      {
        id: 'warfarin', name: 'Warfarin', tag: 'CYP2C9 · Narrow TI', drugId: null, isProdrug: false,
        indEffect: 'INR ตก ↓ → เลือดแข็งตัวเกิดลิ่มเลือดอุดตัน (DVT / Stroke / Valve thrombosis)',
        inhEffect: 'INR พุ่ง ↑ → เลือดออกรุนแรง (GI bleed / เลือดออกในสมอง!)',
        topInd: ['tb-rif', 'cns-cbz', 'cns-phenytoin', 'cns-phenobarb', 'cyp-griseo'],
        topInh: ['metro', 'tmpsmx', 'azole', 'gi-h2', 'cyp-amio', 'tb-inh']
      },
      {
        id: 'cocs', name: 'COCs (ยาคุม)', tag: 'CYP3A4 · เสี่ยงท้อง', drugId: 'repro-cocs', isProdrug: false,
        indEffect: 'ระดับ Estrogen/Progestin ตก ↓ → เลือดออกกะปริดกะปรอย + ตั้งครรภ์ไม่พึงประสงค์! (ออกสอบบ่อยมาก)',
        inhEffect: 'ระดับ Estrogen สูงขึ้น ↑ → คลื่นไส้ คัดตึงเต้านม เสี่ยงลิ่มเลือด VTE เพิ่มขึ้น',
        topInd: ['tb-rif', 'cns-cbz', 'cns-phenytoin', 'cns-phenobarb', 'cyp-griseo', 'cyp-stjohn'],
        topInh: ['azole', 'macro', 'covid', 'cyp-amio']
      },
      {
        id: 'colch-statin', name: 'Colchicine / Statins', tag: 'CYP3A4 · P-gp', drugId: 'msk-colchicine', isProdrug: false,
        indEffect: 'ระดับยาตก ↓ → คุมเกาต์ / ลดไขมันไม่ได้ผล (ต้องปรับเพิ่มขนาดหรือเปลี่ยนตัว)',
        inhEffect: 'ระดับยาพุ่ง ↑ → Colchicine พิษถึงตาย (กดไขกระดูก/อวัยวะล้มเหลว) · Statin เกิด Rhabdomyolysis!',
        topInd: ['tb-rif', 'cns-cbz', 'cns-phenytoin', 'cyp-stjohn'],
        topInh: ['macro', 'azole', 'msk-cni', 'covid', 'cyp-amio']
      },
      {
        id: 'cni', name: 'Cyclosporine / Tacrolimus', tag: 'CYP3A4 · ปลูกถ่ายอวัยวะ', drugId: 'msk-cni', isProdrug: false,
        indEffect: 'ระดับยากดภูมิตก ↓ → ร่างกายสลัดอวัยวะปลูกถ่าย (Acute Graft Rejection!)',
        inhEffect: 'ระดับยาพุ่ง ↑ → พิษต่อไตเฉียบพลัน (Nephrotoxicity), มือสั่น, ความดันพุ่ง, ชัก',
        topInd: ['tb-rif', 'cns-cbz', 'cns-phenytoin', 'cns-phenobarb', 'cyp-stjohn'],
        topInh: ['azole', 'macro', 'covid', 'cyp-amio']
      },
      {
        id: 'theo-pheny', name: 'Theophylline / Phenytoin', tag: 'CYP1A2 / 2C9 · ชัก', drugId: 'resp-theophylline', isProdrug: false,
        indEffect: 'ระดับยาตก ↓ → หอบหืดกำเริบ (คนสูบบุหรี่ต้องเพิ่มโดส Theophylline!) หรือชักซ้ำ',
        inhEffect: 'ระดับยาพุ่ง ↑ → Theophylline ใจสั่น/ชัก/Arrhythmia · Phenytoin ตากระตุก เดินเซ (Ataxia/Nystagmus)',
        topInd: ['tb-rif', 'cns-phenobarb', 'cyp-alc-chr'],
        topInh: ['fq', 'macro', 'gi-h2', 'tb-inh', 'cns-ssri']
      },
      {
        id: 'clopidogrel', name: 'Clopidogrel (ข้อยกเว้น Prodrug!)', tag: 'CYP2C19 · ต้องปลุกฤทธิ์', drugId: null, isProdrug: true,
        indEffect: 'เปลี่ยนเป็น Active form เร็วขึ้น ↑ → ฤทธิ์ต้านเกล็ดเลือดแรงขึ้น เสี่ยงเลือดออกง่ายขึ้น',
        inhEffect: '⚠️ กลับหัว! เพราะเป็น Prodrug → เจอ Omeprazole/CYP2C19 Inhibitor จะเปลี่ยนเป็นตัวออกฤทธิ์ไม่ได้ → ลิ่มเลือดอุด Stent!',
        topInd: ['tb-rif', 'cyp-stjohn'],
        topInh: ['gi-ppi', 'azole', 'tb-inh', 'cns-ssri']
      },
      {
        id: 'codeine-tamox', name: 'Codeine / Tamoxifen (Prodrug!)', tag: 'CYP2D6 · ปลุกฤทธิ์', drugId: 'cns-opioids', isProdrug: true,
        indEffect: 'เปลี่ยนเป็น Morphine/Endoxifen เร็วขึ้น ↑ (ใน Ultra-rapid metabolizer เด็กเสี่ยงกดการหายใจถึงตาย!)',
        inhEffect: '⚠️ กลับหัว! เจอ Fluoxetine / Paroxetine (CYP2D6 Inhibitor) → Codeine ไม่หายปวด · Tamoxifen กันมะเร็งเต้านมไม่ได้ผล (เปลี่ยนเป็น Venlafaxine/Escitalopram)',
        topInd: ['tb-rif'],
        topInh: ['cns-ssri', 'cyp-amio']
      },
      {
        id: 'pcm-2e1', name: 'Paracetamol (พิษตับ NAPQI!)', tag: 'CYP2E1 · เหล้าเรื้อรัง', drugId: 'cns-pcm', isProdrug: true,
        indEffect: '⚠️ กลับหัวเป็นพิษ! Chronic Alcohol เร่ง CYP2E1 → เปลี่ยนพาราเป็นพิษ NAPQI พุ่ง + กลูตาไธโอนพร่อง → ตับวายเฉียบพลัน! (แก้ด้วย NAC)',
        inhEffect: 'การสร้าง NAPQI ช้าลง (แต่ถ้าดื่มเหล้าเฉียบพลันร่วมกับพารา ยังต้องระวังพิษตับเมื่อเหล้าหมดฤทธิ์)',
        topInd: ['cyp-alc-chr', 'tb-inh'],
        topInh: ['cyp-amio']
      },
      {
        id: 'ccb-bzd', name: 'CCBs (Amlodipine) / Midazolam', tag: 'CYP3A4 · เกรปฟรุต', drugId: 'cns-bzd', isProdrug: false,
        indEffect: 'ระดับยาตก ↓ → คุมความดันไม่ได้ (CCB) หรือคลายกังวล/กันชักไม่ได้ผล',
        inhEffect: 'ระดับยาพุ่ง ↑ → CCB ความดันตกวูบ หน้าแดง ขาบวม · Midazolam/Alprazolam ง่วงซึมลึกกดหายใจ (ใช้ LOT: Lorazepam/Oxazepam/Temazepam แทน!)',
        topInd: ['tb-rif', 'cns-cbz', 'cns-phenytoin', 'cyp-stjohn'],
        topInh: ['macro', 'azole', 'covid', 'cyp-amio']
      },
      {
        id: 'clozapine', name: 'Clozapine / Caffeine (บุหรี่!)', tag: 'CYP1A2 · เลิกบุหรี่พุ่ง', drugId: 'cns-ap', isProdrug: false,
        indEffect: 'คนสูบบุหรี่เร่ง CYP1A2 → ระดับ Clozapine ตก (อาการทางจิตกำเริบ) · แต่ถ้าหยุดบุหรี่กะทันหัน ยาจะพุ่งเป็นพิษ!',
        inhEffect: 'เจอ Ciprofloxacin / Fluvoxamine เบรก CYP1A2 → ระดับ Clozapine พุ่ง → ชัก ง่วงซึมรุนแรง ความดันตก!',
        topInd: ['cyp-smoke', 'tb-rif', 'cns-cbz'],
        topInh: ['fq', 'cns-ssri', 'gi-h2']
      }
    ];

    const CYP_ISOFORMS = [
      { iso: 'CYP3A4', share: '~50% ของยาทั้งหมด!', color: '#fb923c', subs: 'Statins (Simva/Atorva), Colchicine, CCBs (Amlo/Nifedipine/Verapamil), COCs, Cyclosporine/Tacrolimus, Midazolam/Alprazolam', ind: 'Rifampicin, CBZ, Phenytoin, Phenobarb, St. John\'s Wort', inh: 'Clarithro/Erythro, Azoles, Ritonavir, Grapefruit, Verapamil/Diltiazem' },
      { iso: 'CYP2D6', share: '~25% · ยาจิตเวช/หัวใจ/แก้ปวด', color: '#c084fc', subs: 'Codeine & Tramadol (Prodrug!), Tamoxifen (Prodrug!), Metoprolol, TCAs, Haloperidol/Risperidone', ind: '(แทบไม่ถูกเหนี่ยวนำ — ขึ้นกับพันธุกรรม Poor vs Ultra-rapid!)', inh: 'Fluoxetine, Paroxetine, Bupropion, Quinidine, Amiodarone' },
      { iso: 'CYP2C9', share: 'ยาช่วงแคบ (Narrow TI)', color: '#38bdf8', subs: 'Warfarin (S-isomer), Phenytoin, Sulfonylureas (Glipizide), NSAIDs, Losartan', ind: 'Rifampicin, CBZ, Phenobarb', inh: 'Metronidazole, TMP-SMX, Fluconazole, Amiodarone, Valproate' },
      { iso: 'CYP2C19', share: 'Prodrug & กระเพาะ', color: '#2dd4bf', subs: 'Clopidogrel (Prodrug! สำคัญสุด), PPIs (Omeprazole), Diazepam', ind: 'Rifampicin, St. John\'s Wort', inh: 'Omeprazole / Esomeprazole (→ เปลี่ยนเป็น Pantoprazole!), Fluconazole, INH' },
      { iso: 'CYP1A2', share: 'บุหรี่ & คาเฟอีน', color: '#fbbf24', subs: 'Theophylline, Clozapine, Olanzapine, Caffeine', ind: 'Smoking (บุหรี่ — เลิกสูบกะทันหันยาพุ่ง!), Rifampicin, CBZ', inh: 'Ciprofloxacin, Fluvoxamine, Cimetidine' },
      { iso: 'CYP2E1', share: 'เหล้า & พาราเซตามอล', color: '#fb7185', subs: 'Paracetamol → สร้างพิษ NAPQI!, Isoniazid, Volatile anesthetics', ind: 'Chronic Alcohol (เหล้าเรื้อรัง → พิษตับพารา!), Isoniazid', inh: 'Disulfiram (Acute alcohol แย่งจับ)' }
    ];

    function cypBadgeHTML(drugId) {
      if (!ctx.cypLab) return '';
      const info = CYP_BY_DRUG[drugId];
      if (!info) return '';
      return info.role === 'ind'
        ? `<span class="pm-cyp-badge is-ind" title="CYP Inducer (${esc(info.iso)}): ${esc(info.note)}">${CYP_FLAME_SVG} CYP↑</span>`
        : `<span class="pm-cyp-badge is-inh" title="CYP Inhibitor (${esc(info.iso)}): ${esc(info.note)}">${CYP_ICE_SVG} CYP↓</span>`;
    }

    // Antibiotie Ward Sim RPG — Pokedrug Mastery Star Sync
    const AB_TO_PM_FALLBACK = {
      pen_g: 'pen-gv', pen_v: 'pen-gv', cloxacillin: 'cloxa', dicloxacillin: 'cloxa',
      ampicillin: 'amoxi', amoxicillin: 'amoxi', amox_clav: 'amoxi', amp_sul: 'amoxi', pip_tazo: 'amoxi',
      cefazolin: 'ceph1', cephalexin: 'ceph1', cefuroxime: 'ceph2', cefoxitin: 'ceph2',
      ceftriaxone: 'ceph3', cefotaxime: 'ceph3', cefixime: 'ceph3', cefdinir: 'ceph3', ceftazidime: 'ceph3',
      cefepime: 'ceph45', ceftaroline: 'ceph45', meropenem: 'mero-imi', ertapenem: 'erta',
      vancomycin: 'vanco', azithromycin: 'macro', clarithromycin: 'macro', clindamycin: 'clinda',
      gentamicin: 'ag', amikacin: 'ag', doxycycline: 'tetra', tigecycline: 'tige',
      ciprofloxacin: 'fq', levofloxacin: 'fq', tmp_smx: 'tmpsmx', linezolid: 'linezolid',
      colistin: 'colistin', metronidazole: 'metro', nitrofurantoin: 'fosfo', fosfomycin: 'fosfo',
      chloramphenicol: 'chloram', amphotericin_b: 'ampho-b', fluconazole: 'azole',
      voriconazole: 'azole', echinocandin: 'echino', acyclovir: 'acyl', ganciclovir: 'ganci',
      albendazole: 'helminth', praziquantel: 'helminth', ivermectin: 'helminth'
    };
    function getWardMasteryStars(p) {
      try {
        const raw = localStorage.getItem('antibiotie_state_v1');
        if (!raw) return 0;
        const abState = JSON.parse(raw);
        const dm = abState && abState.drugMastery;
        if (!dm) return 0;
        const map = (window.ANTIBIOTIE_DATA && window.ANTIBIOTIE_DATA.POKEDRUG_MAP) || AB_TO_PM_FALLBACK;
        const pmId = typeof p === 'string' ? p : p.id;
        const parentId = (typeof p === 'object' && p && (p.parent || p.parentId || p.origId)) || '';
        let total = 0;
        Object.keys(dm).forEach(abId => {
          const normAb = abId.replace(/_/g, '-');
          const mappedPm = map[abId];
          if (normAb === pmId || abId === pmId || mappedPm === pmId || (parentId && mappedPm === parentId && !isSplit)) {
            total += (dm[abId] || 0);
          }
        });
        return total;
      } catch (_) {
        return 0;
      }
    }
    function wardMasteryBadgeHTML(p) {
      const stars = getWardMasteryStars(p);
      if (!stars) return '';
      return `<span class="pm-ward-badge" title="Antibiotie Ward Mastery: ผ่านเคสวอร์ดด้วยยานี้ ${stars} ดาว">🏥 ★${stars}</span>`;
    }

    /* จำตำแหน่งล่าสุด — เปิดใหม่กลับไปที่ยา/แท็บ/ตัวกรองเดิมเสมอ (เก็บในเครื่อง + ซิงก์ใน S) */
    const REMEMBER_KEYS = ['tab', 'compact6', 'groupByEvo', 'specFilter', 'subTable', 'zoomCountry', 'system', 'subGroup', 'organ', 'mastery', 'q', 'modalId', 'bossModalId', 'lastDrugId', 'lastBossId', 'dsQ', 'dsScope'];
    const LP_KEY = 'nle-tb-lastpos';
    const readLP = () => { try { return JSON.parse(localStorage.getItem(LP_KEY) || '{}') || {}; } catch (_) { return {}; } };
    const remember = ctx.remember !== false;
    ui.lastDrugId = null;
    ui.lastBossId = null;
    if (remember) {
      const saved = readLP().pokedrug || S.pokedrugLast;
      if (saved && typeof saved === 'object') REMEMBER_KEYS.forEach(k => { if (k in saved) ui[k] = saved[k]; });
      if (ui.lastDrugId) ui.lastDrugId = resolveId(ui.lastDrugId);
      if (ui.lastDrugId && !D.byId[ui.lastDrugId]) ui.lastDrugId = null;
      if (ui.lastBossId && !(D.bossById && D.bossById[ui.lastBossId])) ui.lastBossId = null;
      if (ui.modalId) ui.modalId = resolveId(ui.modalId);
      if (ui.modalId && !D.byId[ui.modalId]) ui.modalId = null;
      if (ui.bossModalId && !(D.bossById && D.bossById[ui.bossModalId])) ui.bossModalId = null;
      // เปิดกลับไปที่ยา/บอสตัวล่าสุดเสมอ แม้ตอนออกจะกดปิดการ์ดไปแล้ว
      if (!ui.modalId && !ui.bossModalId) {
        if (ui.lastBossId && saved && saved.lastKind === 'boss') ui.bossModalId = ui.lastBossId;
        else if (ui.lastDrugId) ui.modalId = ui.lastDrugId;
      }
      if (ui.tab === 'drill') buildDrillQuestion();
    }
    if (ctx.focusDrugId) {
      const targetId = (ctx.focusFormId && D.byId[ctx.focusFormId]) ? ctx.focusFormId : resolveId(ctx.focusDrugId);
      if (D.byId[targetId]) {
        ui.modalId = targetId;
        ui.bossModalId = null;
        const fp = D.byId[targetId];
        if (ctx.formsUpgrade && ctx.focusFormId && fp && Array.isArray(fp.forms)) {
          const fIdx = fp.forms.findIndex(f => f.id === ctx.focusFormId);
          if (fIdx >= 0) { ui.activeFormIdx = fIdx; ui.cardForms[fp.id] = fIdx; }
        }
      }
    }
    let _lastSnap = '';
    let _lastKind = 'drug';
    function rememberUI() {
      if (!remember) return;
      if (ui.modalId) { ui.lastDrugId = ui.modalId; _lastKind = 'drug'; }
      if (ui.bossModalId) { ui.lastBossId = ui.bossModalId; _lastKind = 'boss'; }
      const snap = { lastKind: _lastKind };
      REMEMBER_KEYS.forEach(k => { snap[k] = ui[k]; });
      const js = JSON.stringify(snap);
      if (js === _lastSnap) return;
      _lastSnap = js;
      try { const lp = readLP(); lp.pokedrug = snap; localStorage.setItem(LP_KEY, JSON.stringify(lp)); } catch (_) {}
      S.pokedrugLast = snap;
      saveState();
    }

    function isMastered(id) { return !!(S.pharmamon && S.pharmamon[id] && S.pharmamon[id].done); }
    function isStarred(id) { return !!(S.pharmamon && S.pharmamon[id] && S.pharmamon[id].star); }
    function toggleMastery(id) {
      if (!S.pharmamon) S.pharmamon = {};
      const cur = S.pharmamon[id] || {};
      S.pharmamon[id] = { ...cur, done: !cur.done, updated: Date.now() };
      saveState();
      if (ctx.onMasteryChange) ctx.onMasteryChange();
    }
    function toggleStar(id) {
      if (!S.pharmamon) S.pharmamon = {};
      const cur = S.pharmamon[id] || {};
      S.pharmamon[id] = { ...cur, star: !cur.star, updated: Date.now() };
      saveState();
      if (ctx.onMasteryChange) ctx.onMasteryChange();
    }
    function masteryStats() {
      const total = D.PHARMAMONS.length;
      const done = D.PHARMAMONS.filter(p => isMastered(p.id)).length;
      const starred = D.PHARMAMONS.filter(p => isStarred(p.id)).length;
      return { done, starred, total, pct: total ? Math.round((done / total) * 100) : 0 };
    }
    function headAvatarHTML(drugId, col) {
      const p = D.byId[resolveId(drugId)];
      if (!p) return '';
      return `<span class="pm-head-av" data-open-id="${p.id}" style="--head-col:${col || '#2dd4bf'}" title="${esc(p.name)} (${esc(p.pkmRef)})">${ART.renderPharmamonSVG(p, { isDark: true, showEmblems: false, showHalo: false })}</span>`;
    }

    let _pmDocSeq = 0;
    function getActiveForm(p, idxOverride) {
      if (!ctx.formsUpgrade || !p || !Array.isArray(p.forms) || p.forms.length < 2) return null;
      const idx = idxOverride != null ? idxOverride : (ui.activeFormIdx || 0);
      return p.forms[idx] || p.forms[0] || null;
    }
    function renderFormTabsHTML(p, activeIdx) {
      if (!ctx.formsUpgrade || !p || !Array.isArray(p.forms) || p.forms.length < 2) return '';
      return `
        <div class="pm-form-tabs" role="tablist" aria-label="สลับร่างยาในการ์ดนี้">
          ${p.forms.map((f, i) => `
            <button type="button" role="tab" aria-selected="${i === activeIdx ? 'true' : 'false'}" class="pm-form-tab ${i === activeIdx ? 'active' : ''}" data-form-idx="${i}" style="--form-col:${esc(f.haloColor || '#38bdf8')}">
              <span class="pm-form-dot"></span>
              <span>${esc(f.short || f.name)}</span>
            </button>`).join('')}
        </div>`;
    }
    function renderFormDetailHTML(p, activeForm, activeIdx) {
      if (!ctx.formsUpgrade || !activeForm) return '';
      const total = (p.forms && p.forms.length) || 1;
      return `
        <div class="pm-stat-panel pm-form-box" style="--form-col:${esc(activeForm.haloColor || '#38bdf8')}">
          <div class="pm-form-box-hd">
            <strong>${esc(activeForm.name)}</strong>
            <span class="pm-form-badge">ร่าง ${activeIdx + 1}/${total}</span>
          </div>
          ${activeForm.use ? `<div class="pm-form-use"><b>ใช้กับโรค:</b> ${esc(activeForm.use)}</div>` : ''}
          ${activeForm.pearls ? `<div class="pm-form-pearl"><b>จุดต่างร่างนี้:</b> ${esc(activeForm.pearls)}</div>` : ''}
        </div>`;
    }
    function renderDoctorLinksHTML(p, activeForm) {
      if (!ctx.formsUpgrade) return '';
      const DM = window.DOCTOR_MODE_DATA;
      const DART = window.DOCTOR_MODE_ART;
      if (!DM || !Array.isArray(DM.CARDS)) return '';
      const rawIds = [];
      if (activeForm && Array.isArray(activeForm.doctorCards)) rawIds.push(...activeForm.doctorCards);
      if (Array.isArray(p.doctorCards)) rawIds.push(...p.doctorCards);
      const seen = new Set();
      const cards = [];
      for (const id of rawIds) {
        if (seen.has(id)) continue;
        seen.add(id);
        const c = (DM.byId && DM.byId[id]) || DM.CARDS.find(x => x.id === id);
        if (c) cards.push(c);
        if (cards.length >= 4) break;
      }
      if (!cards.length) return '';
      return `
        <div class="pm-doc-links">
          <div class="pm-doc-links-hd">การ์ดคนไข้ที่เชื่อมโยง (คลิกเปิดใน Doctor Mode)</div>
          <div class="pm-doc-grid">
            ${cards.map(c => `
              <button type="button" class="pm-doc-mini" data-open-doc="${esc(c.id)}" style="--dm-ac:${esc(c.accent || '#34d399')}" title="เปิดการ์ดคนไข้ ${esc(c.title)} ใน Doctor Mode">
                <span class="pm-doc-ava">${DART && DART.portraitSVG ? DART.portraitSVG(c, true, 'pm' + (++_pmDocSeq)) : ''}</span>
                <span class="pm-doc-meta">
                  <strong>${esc(c.title)}</strong>
                  <small>${esc(c.thTitle || c.systemLabel || '')}</small>
                </span>
                <span class="pm-doc-go">Doctor →</span>
              </button>`).join('')}
          </div>
        </div>`;
    }

    function cardHTML(p) {
      const m = isMastered(p.id);
      const st = ctx.starMode && isStarred(p.id);
      const sec = SECTOR_BY_ID[p.group] || { color: '#2dd4bf' };
      const hasForms = ctx.formsUpgrade && Array.isArray(p.forms) && p.forms.length > 1;
      const fIdx = hasForms ? (ui.cardForms[p.id] || 0) : 0;
      const activeForm = hasForms ? (p.forms[fIdx] || p.forms[0]) : null;
      const activeEmbs = (activeForm && Array.isArray(activeForm.emblems) && activeForm.emblems.length) ? activeForm.emblems : (p.emblems || []);
      const se = activeEmbs.slice(0, 2).map(e => `<span class="pm-se-pill" title="${esc(e.title)}">${ART.lineIconSVG(e.type)}</span>`).join('');
      const cardAccent = activeForm && activeForm.haloColor ? `linear-gradient(90deg,${activeForm.haloColor},${sec.color})` : `linear-gradient(90deg,${sec.color},#38bdf8)`;
      return `
        <div class="pm-card ${m ? 'mastered' : ''} ${st ? 'starred' : ''}" data-open-id="${p.id}" style="--sec-color:${activeForm ? activeForm.haloColor : sec.color};--card-accent:${cardAccent}">
          <div class="pm-card-top">
            <span class="pm-card-num">#${esc(p.num)}</span>
            ${wardMasteryBadgeHTML(p)}
            ${cypBadgeHTML(p.id)}
            ${m ? '<span class="pm-card-check" title="จำได้แล้ว">✓</span>' : ''}
            ${ctx.starMode ? `<button type="button" class="pm-card-star ${st ? 'is-on' : ''}" data-star-id="${p.id}" title="${st ? 'เอาดาวออก' : 'ติดดาวไว้จำทีหลัง'}" aria-label="${st ? 'เอาดาวออก' : 'ติดดาวไว้จำทีหลัง'}">${st ? '★' : '☆'}</button>` : ''}
            <div class="pm-card-art">${ART.renderPharmamonSVG(p, { isDark: true, form: activeForm })}</div>
            ${hasForms ? `
              <div class="pm-card-forms" title="มี ${p.forms.length} ร่างตามจำนวนยา · คลิกจุดเพื่อสลับร่าง">
                ${p.forms.map((f, i) => `<button type="button" class="pm-cf-dot ${i === fIdx ? 'active' : ''}" data-card-form="${p.id}:${i}" style="--dot-col:${esc(f.haloColor || '#38bdf8')}" title="${esc(f.short || f.name)}${f.use ? ' — ' + esc(f.use) : ''}" aria-label="ร่าง ${esc(f.short || f.name)}"></button>`).join('')}
                <span class="pm-cf-cnt">${p.forms.length} ร่าง</span>
              </div>` : ''}
          </div>
          <div class="pm-card-ft">
            <div style="min-width:0">
              <div class="pm-card-name">${esc(p.name)}</div>
              <div class="pm-card-sub">${activeForm ? `<span style="color:${esc(activeForm.haloColor || '#5eead4')};font-weight:700">${esc(activeForm.short)}</span> · ` : ''}${p.pkmDex ? `<span class="pm-dex-tag">Dex #${String(p.pkmDex).padStart(3, '0')}</span> ` : ''}${esc(p.pkmRef)} · ${esc(p.pkmJa)}</div>
            </div>
            <div style="display:flex;gap:2px;flex-shrink:0">${se}</div>
          </div>
        </div>`;
    }

    function renderMasterSpectrumHTML() {
      const rows = MASTER_ROWS.filter(r => ui.specFilter === 'all' || r.cat === ui.specFilter);
      return `
        <section class="pm-spec-panel">
          <div class="pm-spec-hd">
            <div>
              <span class="pm-map-pill">MASTER ANTIBIOTIC SPECTRUM CHART</span>
              <h3 style="margin:4px 0 0;font-size:0.9rem">ตารางรวม Spectrum ยาปฏิชีวนะทั้งหมด <small style="opacity:.75;font-weight:400">· มีหัวโปเกม่อนประจำยาทุกแถว (คลิกเพื่อเปิดโปรไฟล์)</small></h3>
            </div>
            <div style="display:flex;gap:4px;flex-wrap:wrap">
              ${[['all','ทั้งหมด'],['beta','Beta-Lactams'],['gp','MRSA / Gram+'],['gn','Gram- / PA'],['ana','Anaerobes / Atyp'],['icu','ICU Reserve']].map(([k,l]) =>
                `<button type="button" class="pm-chip ${ui.specFilter === k ? 'active' : ''}" data-spec-f="${k}">${l}</button>`
              ).join('')}
            </div>
          </div>
          <div class="pm-spec-scroll">
            <table class="pm-spec-tbl">
              <thead>
                <tr>
                  <th rowspan="2" class="td-drug" style="text-align:center;color:#5eead4">ยา &amp; หัวโปเกม่อน</th>
                  <th colspan="5" class="th-gp">GRAM POSITIVE COCCI</th>
                  <th colspan="3" class="th-an">ANAEROBES</th>
                  <th colspan="5" class="th-gn">GRAM NEGATIVE BACILLI</th>
                  <th colspan="1" class="th-at">ATYP</th>
                </tr>
                <tr>${MASTER_COLS.map(c => `<th class="th-sub">${c.lbl}</th>`).join('')}</tr>
              </thead>
              <tbody>
                ${rows.map(r => {
                  const p = D.byId[resolveId(r.id)];
                  if (!p) return '';
                  return `
                    <tr>
                      <td class="td-drug" data-open-id="${p.id}">
                        <div class="pm-drug-cell">
                          ${headAvatarHTML(p.id, r.col)}
                          <div><strong>${esc(p.name.split('/')[0].trim())}</strong><small>${esc(r.note)}</small></div>
                        </div>
                      </td>
                      ${r.v.map(val => {
                        if (val === 2) return `<td class="pm-cov-2" style="--bar-col:${r.col}cc">●</td>`;
                        if (val === 1) return `<td class="pm-cov-1">◐</td>`;
                        return `<td class="pm-cov-0">·</td>`;
                      }).join('')}
                    </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
          <div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:7px;font-size:0.72rem;opacity:.8">
            <span><b style="color:#34d399">● สีเต็ม:</b> คลุมดี / Drug of Choice</span>
            <span><b style="color:#fde68a">◐ แถบลาย:</b> คลุมบางส่วน / ต้องมีคู่หู (BLI) หรือใช้เฉพาะตัวในกลุ่ม</span>
            <span><b>· ว่าง:</b> ไม่คลุม / กับดักข้อสอบ</span>
          </div>
        </section>`;
    }

    function renderSubTableBodyHTML(subKey) {
      const st = SUB_TABLES[subKey];
      if (!st) return '';
      return `
        <div style="font-size:0.78rem;opacity:.85;margin-bottom:8px">${esc(st.desc)}</div>
        <div class="pm-spec-scroll">
          <table class="pm-spec-tbl" style="min-width:680px">
            <thead>
              <tr>
                <th class="td-drug" style="text-align:center;color:#5eead4">ยา &amp; หัวโปเกม่อน</th>
                ${st.cols.map(c => `<th class="th-sub" style="padding:6px 5px;color:#fff">${esc(c)}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${st.rows.map(r => {
                const p = D.byId[resolveId(r.id)];
                if (!p) return '';
                return `
                  <tr>
                    <td class="td-drug" data-open-id="${p.id}">
                      <div class="pm-drug-cell">
                        ${headAvatarHTML(p.id, '#38bdf8')}
                        <div><strong>${esc(p.name)}</strong><small>${esc(p.pkmRef)}</small></div>
                      </div>
                    </td>
                    ${r.vals.map(code => {
                      const [lvl, txt] = code.split(':');
                      const cls = lvl === 'g' ? 'pm-tl-g' : (lvl === 'y' ? 'pm-tl-y' : 'pm-tl-r');
                      return `<td class="${cls}">${esc(txt)}</td>`;
                    }).join('')}
                  </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
        <div style="display:flex;gap:12px;margin-top:6px;font-size:0.7rem;opacity:.8">
          <span><b style="color:#4ade80">■ เขียว:</b> 1st-Line / คลุมดีมาก</span>
          <span><b style="color:#fbbf24">■ เหลือง:</b> ทางเลือก / ใช้เฉพาะเงื่อนไข</span>
          <span><b style="color:#f87171">■ แดง:</b> ดื้อยา / ห้ามใช้ (กับดักข้อสอบ)</span>
        </div>`;
    }

    function renderMapTab() {
      const mapHtml = MAP ? MAP.renderMapCardHTML(S, { mode: 'dex', zoomCountry: ui.zoomCountry }) : '';
      return `
        ${mapHtml}
        ${renderMasterSpectrumHTML()}
        <section class="pm-spec-panel">
          <div class="pm-spec-hd">
            <div>
              <span class="pm-map-pill" style="color:#fbbf24;border-color:rgba(251,191,36,0.45)">FOCUSED RESISTANCE &amp; COMMON BUG SUB-TABLES</span>
              <h3 style="margin:4px 0 0;font-size:0.9rem">ตารางย่อยเจาะลึกเชื้อดื้อยา &amp; การขยับยาเมื่อดื้อ 1st-Line</h3>
            </div>
            <div style="display:flex;gap:5px;flex-wrap:wrap">
              <button type="button" class="pm-map-act ${ui.subTable === 'cre_gn' ? 'is-on' : ''}" data-subtbl="cre_gn">1. CRE / MDR Gram-</button>
              <button type="button" class="pm-map-act ${ui.subTable === 'staph_gp' ? 'is-on' : ''}" data-subtbl="staph_gp">2. MSSA → MRSA → VRE</button>
              <button type="button" class="pm-map-act ${ui.subTable === 'common_traps' ? 'is-on' : ''}" data-subtbl="common_traps">3. เชื้อออกสอบ &amp; กับดัก</button>
            </div>
          </div>
          ${renderSubTableBodyHTML(ui.subTable)}
        </section>`;
    }

    function renderDexTab() {
      const organs = Array.from(new Set(Object.values(D.SE_EMBLEMS).map(e => e.organ)));
      const sys = SYSTEMS.find(s => s.id === ui.system);
      const q = ui.q.trim().toLowerCase();
      const list = D.PHARMAMONS.filter(p => {
        if (sys && sys.groups && !sys.groups.includes(p.group)) return false;
        if (ui.subGroup !== 'all' && p.group !== ui.subGroup) return false;
        if (ui.mastery === 'done' && !isMastered(p.id)) return false;
        if (ui.mastery === 'todo' && isMastered(p.id)) return false;
        if (ui.mastery === 'star' && !isStarred(p.id)) return false;
        if (ctx.cypLab && ui.cypFilter !== 'all') {
          const ci = CYP_BY_DRUG[p.id];
          if (!ci || ci.role !== ui.cypFilter) return false;
        }
        if (ui.organ !== 'all' && !(p.emblems || []).some(e => D.SE_EMBLEMS[e.type]?.organ === ui.organ)) return false;
        if (q && ![p.name, p.shortName, p.nickname, p.pkmRef, p.pkmJa, p.pkmDex ? ('#' + String(p.pkmDex).padStart(3, '0') + ' ' + p.pkmDex) : '', p.mech, p.mechBrief, p.familyGroup, p.pearls, ...(p.aliases || []), ...(p.kills || []), ...(p.traps || []), ...((p.forms || []).flatMap(f => [f.name, f.short, f.use, f.pearls, f.mechBrief]))].join(' ').toLowerCase().includes(q)) return false;
        return true;
      });

      const evoTitleById = Object.fromEntries((D.EVO_CHAINS || []).map(ch => [ch.id, ch.title]));
      const renderSectorItems = items => {
        if (!isSplit || !ui.groupByEvo) {
          return `<div class="pm-grid-6 ${ui.compact6 ? '' : 'is-relaxed'}">${items.map(cardHTML).join('')}</div>`;
        }
        const byChain = [];
        const bucket = new Map();
        items.forEach(p => {
          const k = p.evoChain || ('_other_' + p.group);
          if (!bucket.has(k)) {
            const arr = [];
            bucket.set(k, arr);
            byChain.push({ key: k, title: evoTitleById[k] || p.mech || 'อื่น ๆ', items: arr });
          }
          bucket.get(k).push(p);
        });
        return byChain.map(g => {
          const gDone = g.items.filter(p => isMastered(p.id)).length;
          return `
            <div class="pm-evo-subblock">
              <div class="pm-evo-subhdr">
                <span>${esc(g.title)} <small style="opacity:.7">(${g.items.length} ยา)</small></span>
                <span class="pm-evo-substat">${gDone}/${g.items.length}</span>
              </div>
              <div class="pm-grid-6 ${ui.compact6 ? '' : 'is-relaxed'}">${g.items.map(cardHTML).join('')}</div>
            </div>`;
        }).join('');
      };

      const grouped = SECTORS.map(sec => {
        const items = list.filter(p => p.group === sec.id);
        if (!items.length) return '';
        const isCol = !!ui.collapsed[sec.id];
        const done = items.filter(p => isMastered(p.id)).length;
        return `
          <div class="pm-sec-block">
            <button type="button" class="pm-sec-hdr" data-tog-sec="${sec.id}" style="--sec-color:${sec.color}">
              <strong>${esc(sec.name)} <span style="font-weight:400;opacity:.72">(${items.length} ตัว)</span></strong>
              <span style="font-family:monospace;font-size:0.78rem;color:#5eead4">${done}/${items.length} ${isCol ? '▸' : '▾'}</span>
            </button>
            ${isCol ? '' : renderSectorItems(items)}
          </div>`;
      }).join('');

      return `
        <div class="pm-session-bar">
          ${ACTIVE_SYSTEMS.map(s => `<button type="button" class="pm-sys-btn ${ui.system === s.id ? 'active' : ''}" data-sys="${s.id}">${esc(s.short)}</button>`).join('')}
        </div>
        <div class="pm-filters">
          <input class="pm-search" id="pmSearch" type="search" placeholder="ค้นหาชื่อยา, โปเกม่อน, Dex #006, เชื้อ/โรค (MRSA, Asthma, VTE), SE…" value="${esc(ui.q)}">
          ${isSplit ? `
            <div class="pm-view-seg" role="group" aria-label="รูปแบบการเรียงการ์ด">
              <button type="button" class="pm-chip ${ui.groupByEvo ? 'active' : ''}" data-evo-view="1" title="จัดกลุ่มตามสายวิวัฒนาการ/กลุ่มยา">ตามสายวิวัฒนาการ</button>
              <button type="button" class="pm-chip ${!ui.groupByEvo ? 'active' : ''}" data-evo-view="0" title="เรียงเป็นตาราง Pokédex รวม">เรียง Pokédex</button>
            </div>` : ''}
          <select class="pm-select" id="pmOrgan">
            <option value="all">อวัยวะ/SE: ทั้งหมด</option>
            ${organs.map(o => `<option value="${esc(o)}" ${ui.organ === o ? 'selected' : ''}>${esc(o)}</option>`).join('')}
          </select>
          <select class="pm-select" id="pmMastery">
            <option value="all" ${ui.mastery === 'all' ? 'selected' : ''}>สถานะ: ทั้งหมด</option>
            ${ctx.starMode ? `<option value="star" ${ui.mastery === 'star' ? 'selected' : ''}>★ ติดดาวไว้ทวน (${D.PHARMAMONS.filter(p => isStarred(p.id)).length})</option>` : ''}
            <option value="todo" ${ui.mastery === 'todo' ? 'selected' : ''}>ยังไม่ได้จำ</option>
            <option value="done" ${ui.mastery === 'done' ? 'selected' : ''}>จำได้แล้ว</option>
          </select>
        </div>
        <div class="pm-chip-row">
          ${ctx.starMode ? `<button type="button" class="pm-chip pm-chip-star ${ui.mastery === 'star' ? 'active' : ''}" id="pmChipStar">★ ติดดาวไว้ทวน (${D.PHARMAMONS.filter(p => isStarred(p.id)).length})</button>` : ''}
          ${ctx.cypLab ? `
            <button type="button" class="pm-chip pm-chip-cyp-ind ${ui.cypFilter === 'ind' ? 'active' : ''}" data-cyp-f="ind">${CYP_FLAME_SVG} CYP↑ Inducer (${D.PHARMAMONS.filter(p => CYP_BY_DRUG[p.id]?.role === 'ind').length})</button>
            <button type="button" class="pm-chip pm-chip-cyp-inh ${ui.cypFilter === 'inh' ? 'active' : ''}" data-cyp-f="inh">${CYP_ICE_SVG} CYP↓ Inhibitor (${D.PHARMAMONS.filter(p => CYP_BY_DRUG[p.id]?.role === 'inh').length})</button>` : ''}
          <button type="button" class="pm-chip ${ui.subGroup === 'all' ? 'active' : ''}" data-sub="all">ทุกโซนย่อย (${list.length})</button>
          ${SECTORS.map(s => `<button type="button" class="pm-chip ${ui.subGroup === s.id ? 'active' : ''}" data-sub="${s.id}">${esc(s.short)}</button>`).join('')}
        </div>
        ${grouped || '<p class="empty">ไม่พบ Pharmamon ที่ตรงกับตัวกรอง ลองล้างคำค้นหาดูครับ</p>'}`;
    }

    function renderEvoTab() {
      const evoBg = S.pokedrugEvoBg || 'twilight';
      const isLight = evoBg === 'sunlit' || evoBg === 'pastel';
      const sys = SYSTEMS.find(s => s.id === ui.system);
      const chains = D.EVO_CHAINS.filter(ch => !sys || !sys.groups || ch.members.some(id => D.byId[id] && sys.groups.includes(D.byId[id].group)));

      return `
        <div class="pm-session-bar" style="justify-content:space-between">
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            ${ACTIVE_SYSTEMS.map(s => `<button type="button" class="pm-sys-btn ${ui.system === s.id ? 'active' : ''}" data-sys="${s.id}">${esc(s.short)}</button>`).join('')}
          </div>
          <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap">
            <span style="font-size:0.72rem;opacity:.75">ฉากหลัง:</span>
            ${[['twilight','Twilight (มืด)'],['emerald','Emerald Spire (มืด)'],['sunlit','Sunlit Valley (สว่าง)'],['pastel','Pastel Sky (สว่าง)']].map(([k,l]) =>
              `<button type="button" class="pm-chip ${evoBg === k ? 'active' : ''}" data-evobg="${k}">${l}</button>`
            ).join('')}
          </div>
        </div>
        ${chains.map(ch => {
          const isOpen = !!ui.openEvo[ch.id];
          return `
            <div class="pm-evo-chain ${isLight ? 'is-light-bg' : ''}" data-meadow="${isLight ? 'light' : 'dark'}">
              <div class="pm-meadow-bg" aria-hidden="true">${renderEvoBgSVG(evoBg)}</div>
              <div class="pm-evo-head">
                <div class="pm-evo-title-wrap">
                  <strong>${esc(ch.title)}</strong>
                  <span class="pm-hero-sub">${esc(ch.desc)}</span>
                </div>
                ${ch.moa ? `<button type="button" class="pm-moa-btn ${isOpen ? 'open' : ''}" data-evo-toggle="${ch.id}">${isOpen ? '− ซ่อนกลไก' : '+ กลไก & จุดจำ'}</button>` : ''}
              </div>
              ${isOpen && ch.moa ? `
                <div class="pm-moa-panel">
                  <div class="pm-moa-row"><strong>กลไก (MOA):</strong> ${esc(ch.moa)}</div>
                  ${(ch.keyPoints && ch.keyPoints.length) ? `<div class="pm-moa-pts"><strong>จุดออกสอบ:</strong><ul>${ch.keyPoints.map(pt => `<li>${esc(pt)}</li>`).join('')}</ul></div>` : ''}
                </div>` : ''}
              <div class="pm-evo-grid-6 ${ui.compact6 ? '' : 'is-relaxed'}">
                ${ch.members.map((id, i) => {
                  const p = D.byId[id];
                  if (!p) return '';
                  return `<div class="pm-evo-slot">${cardHTML(p)}${i < ch.members.length - 1 ? '<span class="pm-evo-arrow">→</span>' : ''}</div>`;
                }).join('')}
              </div>
            </div>`;
        }).join('')}`;
    }

    function renderBossesTab() {
      return `
        <h2 class="pm-section-title">บอสเชื้อดื้อยา (Disney Villains · ${D.BOSSES.length} ตัว · คลิกดูเกราะดื้อยา 3 ขั้น &amp; ตารางย่อย)</h2>
        <div class="pm-grid-6 ${ui.compact6 ? '' : 'is-relaxed'}">
          ${D.BOSSES.map((b, i) => {
            const prog = BOSS_PROGRESSION[b.id];
            return `
              <div class="pm-card" data-open-boss="${b.id}" style="--sec-color:#f43f5e;--card-accent:linear-gradient(90deg,#f43f5e,#a855f7)">
                <div class="pm-card-top">
                  <span class="pm-card-num">B${i + 1}</span>
                  <div class="pm-boss-stage">
                    ${prog ? `<div class="pm-boss-flank left" title="${esc(prog.tiers[0].lbl)}">${renderArmoredBossSVG(ART, b, 0)}</div>` : ''}
                    <div class="pm-boss-main">${renderArmoredBossSVG(ART, b, prog ? 1 : 0)}</div>
                    ${prog ? `<div class="pm-boss-flank right" title="${esc(prog.tiers[2].lbl)}">${renderArmoredBossSVG(ART, b, 2)}</div>` : ''}
                    ${prog ? `<span class="pm-boss-tier-badge">${esc(prog.tiers.map(t => t.lbl.split(' ')[0]).join(' → '))}</span>` : ''}
                  </div>
                </div>
                <div class="pm-card-ft">
                  <div style="min-width:0">
                    <div class="pm-card-name">${esc(b.name)}</div>
                    <div class="pm-card-sub" style="color:#fda4af">${esc(b.bug)}</div>
                  </div>
                </div>
              </div>`;
          }).join('')}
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
                <div style="font-weight:700;font-size:.88rem">${esc(t.drugNames)}</div>
                <div class="pm-hero-sub" style="margin:2px 0 5px">${esc(t.title)}</div>
                <div style="font-size:.8rem;line-height:1.45">${esc(t.why)}</div>
              </div>`;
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
                  <div style="font-weight:700;font-size:.85rem;max-width:130px;text-align:center">${esc(r.rightLabel)}</div>
                </div>
                <div style="font-weight:700;font-size:.88rem;color:#fb7185">${esc(r.danger)}</div>
                <div class="pm-hero-sub" style="margin:2px 0 5px">${esc(r.leftLabel)} vs ${esc(r.rightLabel)}</div>
                <div style="font-size:.8rem;line-height:1.45">${esc(r.why)}</div>
              </div>`;
          }).join('')}
        </div>`;
    }

    function buildDrillQuestion() {
      ui.drillAnswered = null;
      if (ui.drillMode === 'guess') {
        const target = D.PHARMAMONS[Math.floor(Math.random() * D.PHARMAMONS.length)];
        const pool = D.PHARMAMONS.filter(p => p.id !== target.id).sort(() => Math.random() - 0.5).slice(0, 3);
        ui.drillQ = { kind: 'guess', target, opts: [target, ...pool].sort(() => Math.random() - 0.5) };
      } else if (ui.drillMode === 'boss') {
        const boss = D.BOSSES[Math.floor(Math.random() * D.BOSSES.length)];
        const rightDrug = D.byId[boss.counters[0]];
        const traps = (boss.trapIds || []).map(id => D.byId[id]).filter(Boolean);
        const others = D.PHARMAMONS.filter(p => !boss.counters.includes(p.id) && !boss.trapIds.includes(p.id)).sort(() => Math.random() - 0.5);
        ui.drillQ = { kind: 'boss', boss, opts: [rightDrug, ...traps, ...others].slice(0, 4).sort(() => Math.random() - 0.5) };
      } else {
        const rival = D.RIVALS[Math.floor(Math.random() * D.RIVALS.length)];
        const others = D.RIVALS.filter(r => r.id !== rival.id).sort(() => Math.random() - 0.5).slice(0, 3);
        ui.drillQ = { kind: 'rival', rival, opts: [rival, ...others].sort(() => Math.random() - 0.5) };
      }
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
            <div style="width:190px;height:190px;margin:8px auto">${ART.renderPharmamonSVG(p, { isDark: true })}</div>
          </div>
          <div class="pm-drill-opts">
            ${q.opts.map(o => {
              let cls = '';
              if (ui.drillAnswered) { if (o.id === p.id) cls = 'correct'; else if (o.id === ui.drillAnswered) cls = 'wrong'; }
              return `<button class="pm-opt-btn ${cls}" data-ans="${o.id}" ${ui.drillAnswered ? 'disabled' : ''}>${esc(o.name)}<div style="font-size:.74rem;font-weight:400;color:var(--muted)">${esc(o.mech)}</div></button>`;
            }).join('')}
          </div>
          ${ui.drillAnswered ? `<div class="pm-feedback ${ui.drillAnswered === p.id ? 'ok' : 'bad'}"><strong>${ui.drillAnswered === p.id ? 'ถูกต้อง!' : 'คำตอบคือ ' + esc(p.name)}</strong><br>${esc(p.pearls)}</div>` : ''}`;
      } else if (q.kind === 'boss') {
        const b = q.boss;
        const ok = ui.drillAnswered && b.counters.includes(ui.drillAnswered);
        body = `
          <div style="text-align:center">
            <div style="font-weight:700;color:${b.accent || '#fb7185'}">BOSS: ${esc(b.name)} — ${esc(b.bug)}</div>
            <div style="width:175px;height:175px;margin:6px auto">${ART.renderBossSVG(b, { isDark: true })}</div>
            <div style="font-size:.85rem;line-height:1.5;margin-bottom:8px">${esc(b.scenario)}</div>
          </div>
          <div class="pm-drill-opts">
            ${q.opts.map(o => {
              let cls = '';
              if (ui.drillAnswered) { if (b.counters.includes(o.id)) cls = 'correct'; else if (o.id === ui.drillAnswered) cls = 'wrong'; }
              return `<button class="pm-opt-btn ${cls}" data-ans="${o.id}" ${ui.drillAnswered ? 'disabled' : ''}>${esc(o.name)}<div style="font-size:.74rem;font-weight:400;color:var(--muted)">${esc(o.pkmRef)} · ${esc(o.mech)}</div></button>`;
            }).join('')}
          </div>
          ${ui.drillAnswered ? `<div class="pm-feedback ${ok ? 'ok' : 'bad'}"><strong>${ok ? 'ปราบบอสสำเร็จ!' : 'ยังไม่ตรงจุดอ่อนบอส'}</strong><br>ตัวแก้ทาง: <b>${esc(b.counterLabel)}</b><br>${esc(b.trapReason)}</div>` : ''}`;
      } else {
        const r = q.rival;
        const d = D.byId[r.drugId];
        body = `
          <div style="text-align:center">
            <div style="font-size:.84rem;color:var(--muted)">คู่ปรับ / ข้อห้ามใช้ร่วมกันของ <b>${esc(r.leftLabel)}</b> คือข้อใด?</div>
            <div style="width:170px;height:170px;margin:8px auto">${d ? ART.renderPharmamonSVG(d, { isDark: true }) : ''}</div>
          </div>
          <div class="pm-drill-opts">
            ${q.opts.map(o => {
              let cls = '';
              if (ui.drillAnswered) { if (o.id === r.id) cls = 'correct'; else if (o.id === ui.drillAnswered) cls = 'wrong'; }
              return `<button class="pm-opt-btn ${cls}" data-ans="${o.id}" ${ui.drillAnswered ? 'disabled' : ''}>${esc(o.rightLabel)}<div style="font-size:.74rem;font-weight:400;color:var(--muted)">${esc(o.danger)}</div></button>`;
            }).join('')}
          </div>
          ${ui.drillAnswered ? `<div class="pm-feedback ${ui.drillAnswered === r.id ? 'ok' : 'bad'}"><strong>${ui.drillAnswered === r.id ? 'แม่นมาก!' : 'คำตอบคือ ' + esc(r.rightLabel)}</strong><br>${esc(r.why)}</div>` : ''}`;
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
        </div>`;
    }

    function renderModal() {
      if (!ui.modalId) return '';
      const p = D.byId[ui.modalId];
      if (!p) return '';
      const m = isMastered(p.id);
      const st = ctx.starMode && isStarred(p.id);
      const sec = SECTOR_BY_ID[p.group] || { name: p.group, color: '#2dd4bf' };
      const hasForms = ctx.formsUpgrade && Array.isArray(p.forms) && p.forms.length > 1;
      const fIdx = hasForms ? Math.min(ui.activeFormIdx || 0, p.forms.length - 1) : 0;
      const activeForm = hasForms ? p.forms[fIdx] : null;
      const embs = (activeForm && Array.isArray(activeForm.emblems) && activeForm.emblems.length) ? activeForm.emblems : (p.emblems || []);
      const activeEmb = embs[ui.activeEmbIdx] || embs[0] || null;
      const chain = D.EVO_CHAINS.find(c => c.id === p.evoChain);
      const mechBrief = ctx.formsUpgrade ? ((activeForm && activeForm.mechBrief) || p.mechBrief || '') : '';
      return `
        <div class="pm-modal-backdrop" id="pmBackdrop">
          <div class="pm-modal${ctx.modalV2 ? ' pm-modal-v2' : ''}" role="dialog" aria-modal="true">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
              <span style="font-size:.75rem;font-weight:800;letter-spacing:.06em;color:${sec.color}">#${esc(p.num)} · ${esc(sec.name)}${hasForms ? ` · ${p.forms.length} ร่าง` : ''}</span>
              <button class="pm-map-act" id="pmCloseModal" aria-label="ปิด">✕ ปิด</button>
            </div>
            ${ctx.modalV2 ? renderShowcaseV2(p, m, embs, activeEmb, chain, activeForm, fIdx, mechBrief) : `
            <div class="pm-showcase-grid">
              <div>
                <div style="font-size:1.05rem;font-weight:800;line-height:1.25">${esc(p.name)}</div>
                <div class="pm-mech-line">${esc(p.mech)} · ${esc(p.evoLabel)}${mechBrief ? ` <span class="pm-mech-brief">— ${esc(mechBrief)}</span>` : ''}</div>
                <div style="margin:0 0 10px;font-size:.76rem;opacity:.8">${esc(p.nickname)} (${p.pkmDex ? `National Dex #${String(p.pkmDex).padStart(3, '0')} · ` : ''}${esc(p.pkmRef)} · ${esc(p.pkmJa)})</div>
                ${renderFormDetailHTML(p, activeForm, fIdx)}
                <div class="pm-stat-panel"><strong style="color:#fbbf24">จุดจำออกสอบ</strong><div>${esc(p.pearls)}</div></div>
                <div class="pm-stat-panel"><strong>PK / ปรับโดส:</strong> ${esc(p.pk)}${p.partner ? `<div style="margin-top:5px"><strong>คู่หู:</strong> ${esc(p.partner)}</div>` : ''}</div>
                ${renderDoctorLinksHTML(p, activeForm)}
                <div class="pm-modal-acts">
              <button class="pm-tab ${m ? 'active' : ''}" id="pmToggleMastery" style="flex:1">${m ? '✓ จำได้แล้ว' : '✓ ติ๊กจำได้แล้ว'}</button>
              ${ctx.starMode ? `<button class="pm-tab pm-star-btn ${st ? 'active' : ''}" id="pmToggleStar" style="flex:1">${st ? '★ ติดดาวแล้ว' : '☆ ติดดาวไว้ทวน'}</button>` : ''}
              ${['cellwall','protein','dna_folate','abx_extra','tb','fungal','viral','parasite'].includes(p.group) ? `<a class="pm-tab" href="#/antibiotie?drug=${encodeURIComponent(p.id)}" style="text-decoration:none;text-align:center;flex:1;border-color:#f97316;color:#fdba74;">🗺️ Antibiotie</a>` : ''}
            </div>
              </div>
              <div style="text-align:center">
                ${renderFormTabsHTML(p, fIdx)}
                <div style="width:210px;height:210px;margin:0 auto">${ART.renderPharmamonSVG(p, { interactive: true, isDark: true, form: activeForm })}</div>
                <div style="font-size:.72rem;opacity:.75;margin-top:4px">คลิกอวัยวะลายเส้นบนตัวน้อง หรือปุ่มขวา</div>
              </div>
              <div>
                <div class="pm-hex-row">
                  ${embs.map((e, i) => `
                    <button class="pm-hex-btn ${i === ui.activeEmbIdx ? 'active' : ''}" data-emb-btn="${i}" title="${esc(e.title)}">
                      ${ART.lineIconSVG(e.type)}
                      <span style="font-size:8.5px;font-weight:700;max-width:48px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(D.SE_EMBLEMS[e.type]?.short || e.type)}</span>
                    </button>`).join('')}
                </div>
                ${activeEmb ? `<div class="pm-stat-panel" style="border-color:rgba(253,224,71,0.45)"><strong style="color:#fcd34d">${esc(activeEmb.title)}</strong><div>${esc(activeEmb.desc)}</div></div>` : ''}
                <div class="pm-stat-panel" style="border-color:rgba(52,211,153,0.4)"><strong style="color:#34d399">✓ เชื้อที่ฆ่าได้ / ข้อบ่งใช้เด่น</strong><ul>${(p.kills || []).map(k => `<li>${esc(k)}</li>`).join('')}</ul></div>
                <div class="pm-stat-panel" style="border-color:rgba(244,63,94,0.4)"><strong style="color:#fb7185">✕ ไม่คลุม / กับดักข้อสอบ</strong><ul>${(p.traps || []).map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
                ${chain && chain.members.length > 1 ? `
                  <div style="margin-top:6px">
                    <div style="font-size:.7rem;opacity:.72">สายวิวัฒนาการ (คลิกตัวที่ลอยอยู่เพื่อสลับดู)</div>
                    <div class="pm-evo-float-row">
                      ${chain.members.map((id, idx) => {
                        const sib = D.byId[id];
                        if (!sib) return '';
                        return `<button type="button" class="pm-evo-float-mon ${id === p.id ? 'is-cur' : ''}" data-jump-id="${id}" style="animation-delay:-${(idx * 0.45).toFixed(2)}s" title="${esc(sib.name)} (${esc(sib.pkmRef)})">${ART.renderPharmamonSVG(sib, { isDark: true, showEmblems: false, showHalo: false })}</button>`;
                      }).join('')}
                    </div>
                  </div>` : ''}
              </div>
            </div>`}
          </div>
        </div>`;
    }

    /* owner draft: pmModalVScroll — เลื่อนบน-ล่างอย่างเดียว + สายวิวัฒนาการอยู่ใต้ตัวละครหลัก */
    function renderShowcaseV2(p, m, embs, activeEmb, chain, activeForm, fIdx, mechBrief) {
      const st = ctx.starMode && isStarred(p.id);
      const evo = chain && chain.members.length > 1 ? `
        <div class="pm-v2-evo">
          <div style="font-size:.7rem;opacity:.72">สายวิวัฒนาการ (คลิกตัวที่ลอยอยู่เพื่อสลับดู)</div>
          <div class="pm-evo-float-row">
            ${chain.members.map((id, idx) => {
              const sib = D.byId[id];
              if (!sib) return '';
              return `<button type="button" class="pm-evo-float-mon ${id === p.id ? 'is-cur' : ''}" data-jump-id="${id}" style="animation-delay:-${(idx * 0.45).toFixed(2)}s" title="${esc(sib.name)} (${esc(sib.pkmRef)})">${ART.renderPharmamonSVG(sib, { isDark: true, showEmblems: false, showHalo: false })}</button>`;
            }).join('')}
          </div>
        </div>` : '';
      return `
        <div class="pm-showcase-grid pm-showcase-v2">
          <div class="pm-v2-head">
            <div style="font-size:1.05rem;font-weight:800;line-height:1.25">${esc(p.name)}</div>
            <div class="pm-mech-line">${esc(p.mech)} · ${esc(p.evoLabel)}${mechBrief ? ` <span class="pm-mech-brief">— ${esc(mechBrief)}</span>` : ''}</div>
            <div style="margin:0 0 10px;font-size:.76rem;opacity:.8">${esc(p.nickname)} (${p.pkmDex ? `National Dex #${String(p.pkmDex).padStart(3, '0')} · ` : ''}${esc(p.pkmRef)} · ${esc(p.pkmJa)})</div>
            ${renderFormTabsHTML(p, fIdx)}
          </div>
          <div class="pm-v2-art">
            <div class="pm-v2-art-svg">${ART.renderPharmamonSVG(p, { interactive: true, isDark: true, form: activeForm })}</div>
            <div style="font-size:.72rem;opacity:.75;margin-top:4px">คลิกอวัยวะลายเส้นบนตัวน้อง หรือปุ่มสัญลักษณ์</div>
            ${evo}
          </div>
          <div class="pm-v2-info">
            ${renderFormDetailHTML(p, activeForm, fIdx)}
            ${ctx.cypLab && CYP_BY_DRUG[p.id] ? (() => {
              const ci = CYP_BY_DRUG[p.id];
              return `<div class="pm-stat-panel pm-cyp-modal-box ${ci.role === 'ind' ? 'is-ind' : 'is-inh'}">
                <strong style="display:flex;align-items:center;gap:5px">${ci.role === 'ind' ? CYP_FLAME_SVG + ' CYP Inducer (เร่งทำลายยา → ยาเหยื่อจืด)' : CYP_ICE_SVG + ' CYP Inhibitor (เบรกเอนไซม์ → ยาเหยื่อพุ่งเป็นพิษ)'}</strong>
                <div style="font-size:.74rem;opacity:.88;margin-top:3px">${esc(ci.iso)} · ${esc(ci.note)}</div>
                <div style="font-size:.72rem;opacity:.78;margin-top:3px"><strong>ทางเลือกปลอดภัย:</strong> ${esc(ci.safeAlt)}</div>
              </div>`;
            })() : ''}
            <div class="pm-stat-panel"><strong style="color:#fbbf24">จุดจำออกสอบ</strong><div>${esc(p.pearls)}</div></div>
            <div class="pm-stat-panel"><strong>PK / ปรับโดส:</strong> ${esc(p.pk)}${p.partner ? `<div style="margin-top:5px"><strong>คู่หู:</strong> ${esc(p.partner)}</div>` : ''}</div>
            ${renderDoctorLinksHTML(p, activeForm)}
            ${ctx.knowledgeGraph && window.NLE_KG ? window.NLE_KG.renderDeepDiveBar(window.NLE_KG.forDrug(p.id), { hideDrugs: true }) : ''}
            <div class="pm-modal-acts">
              <button class="pm-tab ${m ? 'active' : ''}" id="pmToggleMastery" style="flex:1">${m ? '✓ จำได้แล้ว' : '✓ ติ๊กจำได้แล้ว'}</button>
              ${ctx.starMode ? `<button class="pm-tab pm-star-btn ${st ? 'active' : ''}" id="pmToggleStar" style="flex:1">${st ? '★ ติดดาวแล้ว' : '☆ ติดดาวไว้ทวน'}</button>` : ''}
              ${['cellwall','protein','dna_folate','abx_extra','tb','fungal','viral','parasite'].includes(p.group) ? `<a class="pm-tab" href="#/antibiotie?drug=${encodeURIComponent(p.id)}" style="text-decoration:none;text-align:center;flex:1;border-color:#f97316;color:#fdba74;">🗺️ Antibiotie</a>` : ''}
            </div>
          </div>
          <div class="pm-v2-side">
            <div class="pm-hex-row">
              ${embs.map((e, i) => `
                <button class="pm-hex-btn ${i === ui.activeEmbIdx ? 'active' : ''}" data-emb-btn="${i}" title="${esc(e.title)}">
                  ${ART.lineIconSVG(e.type)}
                  <span style="font-size:8.5px;font-weight:700;max-width:48px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(D.SE_EMBLEMS[e.type]?.short || e.type)}</span>
                </button>`).join('')}
            </div>
            ${activeEmb ? `<div class="pm-stat-panel" style="border-color:rgba(253,224,71,0.45)"><strong style="color:#fcd34d">${esc(activeEmb.title)}</strong><div>${esc(activeEmb.desc)}</div></div>` : ''}
            <div class="pm-stat-panel" style="border-color:rgba(52,211,153,0.4)"><strong style="color:#34d399">✓ เชื้อที่ฆ่าได้ / ข้อบ่งใช้เด่น</strong><ul>${(p.kills || []).map(k => `<li>${esc(k)}</li>`).join('')}</ul></div>
            <div class="pm-stat-panel" style="border-color:rgba(244,63,94,0.4)"><strong style="color:#fb7185">✕ ไม่คลุม / กับดักข้อสอบ</strong><ul>${(p.traps || []).map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
          </div>
        </div>`;
    }

    function renderBossModal() {
      if (!ui.bossModalId) return '';
      const b = D.bossById[ui.bossModalId];
      if (!b) return '';
      const prog = BOSS_PROGRESSION[b.id];
      const labs = b.labCircles || [];
      return `
        <div class="pm-modal-backdrop" id="pmBossBackdrop">
          <div class="pm-modal" style="max-width:940px" role="dialog" aria-modal="true">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap">
              <span style="font-size:.82rem;font-weight:800;color:#fb7185">VILLAIN PROFILE · ${esc(b.name)} — ${esc(b.bug)}</span>
              <div style="display:flex;gap:6px">
                <button type="button" class="pm-map-act is-on" data-drill-this-boss="${b.id}">ลองสู้บอสนี้ใน Drill →</button>
                <button type="button" class="pm-map-act" id="pmCloseBossModal">✕ ปิด</button>
              </div>
            </div>
            ${prog ? `
              <div style="font-size:.78rem;color:#5eead4;font-weight:700;margin-bottom:6px">วิวัฒนาการความดื้อยา (ยิ่งดื้อยา เกราะ &amp; อาวุธยิ่งแกร่ง)</div>
              <div class="pm-armor-row">
                ${prog.tiers.map(t => `
                  <div class="pm-armor-tier ${t.armor === 2 ? 'is-max' : ''}">
                    <div class="pm-armor-svg">${renderArmoredBossSVG(ART, b, t.armor)}</div>
                    <div style="font-weight:800;font-size:.82rem">${esc(t.lbl)}</div>
                    <div style="font-size:.7rem;opacity:.8;margin-top:2px">${esc(t.sub)}</div>
                  </div>`).join('')}
              </div>` : `<div style="width:140px;height:140px;margin:0 auto 10px">${ART.renderBossSVG(b, { isDark: true })}</div>`}
            <div class="pm-stat-panel">
              <strong style="color:#fbbf24">สถานการณ์ข้อสอบ:</strong> ${esc(b.scenario)}<br>
              <strong style="color:#34d399">ตัวแก้ทาง:</strong> ${esc(b.counterLabel)} · <strong style="color:#fb7185">กับดัก:</strong> ${esc(b.trapReason)}
            </div>
            ${labs.length ? `
              <div class="pm-lab-strip" style="border-radius:10px;margin-bottom:10px">
                ${labs.map(l => `<div class="pm-lab-item">${ART.renderLabCircleSVG ? ART.renderLabCircleSVG(l) : ''}<div class="pm-lab-lbl">${esc(l.label)}</div><div class="pm-lab-sub">${esc(l.sub)}</div></div>`).join('')}
              </div>` : ''}
            ${prog && prog.subTable ? `
              <div style="margin-top:8px">
                <div style="font-size:.78rem;color:#38bdf8;font-weight:700;margin-bottom:6px">ตารางย่อยเปรียบเทียบยาแก้ทางสำหรับบอสนี้ (พร้อมหัวโปเกม่อน)</div>
                ${renderSubTableBodyHTML(prog.subTable)}
              </div>` : ''}
          </div>
        </div>`;
    }

    function renderCypTab() {
      const agents = CYP_AGENTS.filter(a => a.role === ui.cypSide);
      let agent = CYP_AGENTS.find(a => a.id === ui.cypAgent && a.role === ui.cypSide) || agents[0];
      ui.cypAgent = agent.id;
      const victim = CYP_VICTIMS.find(v => v.id === ui.cypVictim) || CYP_VICTIMS[0];
      ui.cypVictim = victim.id;

      const isInd = agent.role === 'ind';
      const isPcmTox = victim.id === 'pcm-2e1';
      const isProdrugTrap = victim.isProdrug && !isPcmTox && !isInd;
      const isTopPair = isInd ? victim.topInd.includes(agent.id) : victim.topInh.includes(agent.id);
      const isStrongBroad = ['tb-rif', 'cns-cbz', 'cns-phenytoin', 'azole', 'macro', 'covid', 'gi-h2', 'cyp-amio'].includes(agent.id);
      let dangerPct = 30;
      if (isPcmTox) {
        dangerPct = isInd ? (isTopPair ? 95 : 55) : 24;
      } else if (victim.isProdrug) {
        dangerPct = !isInd ? (isTopPair ? 92 : 62) : (isTopPair ? 72 : 32);
      } else if (isTopPair) {
        dangerPct = isInd ? 86 : 94;
      } else if (isStrongBroad) {
        dangerPct = isInd ? 62 : 70;
      } else {
        dangerPct = 28;
      }
      const meterCls = dangerPct >= 80 ? 'is-high' : dangerPct >= 50 ? 'is-low' : 'is-safe';
      const meterLabel = isPcmTox
        ? (isInd ? `อันตราย ${dangerPct}% · พิษ NAPQI พุ่ง (ตับวาย!)` : `อันตราย ${dangerPct}% · สร้าง NAPQI ช้าลง`)
        : victim.isProdrug
          ? (!isInd ? `อันตราย ${dangerPct}% · Prodrug ไม่ทำงาน!` : `อันตราย ${dangerPct}% · Active form สูงขึ้น`)
          : (dangerPct < 45
              ? `อันตราย ${dangerPct}% · ผลต่อเอนไซม์นี้ค่อนข้างน้อย`
              : (isInd ? `อันตราย ${dangerPct}% · ระดับยาตก (ไม่ได้ผล!)` : `อันตราย ${dangerPct}% · ระดับยาพุ่ง (เป็นพิษ!)`));
      const outcomeText = isInd ? victim.indEffect : victim.inhEffect;
      const agentDrug = agent.drugId ? D.byId[agent.drugId] : null;
      const victimDrug = victim.drugId ? D.byId[victim.drugId] : null;

      const renderMiniChip = id => {
        const a = CYP_AGENTS.find(x => x.id === id);
        if (!a) return '';
        const p = a.drugId ? D.byId[a.drugId] : null;
        return `
          <button type="button" class="pm-cyp-mini ${a.role === 'ind' ? 'is-ind' : 'is-inh'}" ${p ? `data-open-id="${p.id}"` : `data-cyp-pick="${a.id}"`} title="${esc(a.name)} — ${esc(a.note)}">
            ${p ? `<span class="pm-cyp-mini-svg">${ART.renderPharmamonSVG(p, { isDark: true, showEmblems: false, showHalo: false })}</span>` : `<span class="pm-cyp-mini-ltr">${esc(a.code)}</span>`}
            <span>${esc(a.name)}</span>
          </button>`;
      };

      return `
        <div class="pm-cyp-wrap">
          <!-- Section 1: CYP Arena — ห้องผสมยา -->
          <section class="pm-cyp-card">
            <div class="pm-cyp-hd">
              <div>
                <h2 class="pm-cyp-title">CYP450 Arena · ห้องผสมยา (Inducer vs Inhibitor)</h2>
                <div class="pm-cyp-sub">เลือก <b>ตัวกระทำ (ฝั่งไฟ / น้ำแข็ง)</b> คู่กับ <b>ยาเหยื่อ</b> เพื่อดูว่าเกจระดับยาพุ่งเป็นพิษหรือดิ่งจนไม่ได้ผล</div>
              </div>
              <div class="pm-cyp-side-sw">
                <button type="button" class="pm-cyp-sw-btn is-ind ${ui.cypSide === 'ind' ? 'active' : ''}" data-cyp-side="ind">${CYP_FLAME_SVG} เร่งเครื่อง Inducers (CRAP GPS)</button>
                <button type="button" class="pm-cyp-sw-btn is-inh ${ui.cypSide === 'inh' ? 'active' : ''}" data-cyp-side="inh">${CYP_ICE_SVG} เบรกเอนไซม์ Inhibitors (SICKFACES.COM)</button>
              </div>
            </div>

            <div class="pm-cyp-step-lbl">1. เลือกตัวกระทำ (${ui.cypSide === 'ind' ? '🔥 เตาไฟเร่งเผายา → ยาเหยื่อจืด' : '🧊 น้ำแข็งเบรกเอนไซม์ → ยาเหยื่อคั่งเป็นพิษ'})</div>
            <div class="pm-cyp-agent-grid">
              ${agents.map(a => {
                const p = a.drugId ? D.byId[a.drugId] : null;
                return `
                  <button type="button" class="pm-cyp-agent ${a.role === 'ind' ? 'is-ind' : 'is-inh'} ${a.id === agent.id ? 'active' : ''}" data-cyp-agent="${a.id}">
                    <span class="pm-cyp-code">${esc(a.code)}</span>
                    ${p ? `<span class="pm-cyp-av">${ART.renderPharmamonSVG(p, { isDark: true, showEmblems: false, showHalo: false })}</span>` : `<span class="pm-cyp-av is-icon">${a.role === 'ind' ? CYP_FLAME_SVG : CYP_ICE_SVG}</span>`}
                    <span class="pm-cyp-aname">${esc(a.name)}</span>
                  </button>`;
              }).join('')}
            </div>

            <div class="pm-cyp-step-lbl" style="margin-top:12px">2. เลือกยาเหยื่อ (${CYP_VICTIMS.length} Substrates ออกสอบบ่อย · ครบทุก CYP หลัก)</div>
            <div class="pm-cyp-victim-row">
              ${CYP_VICTIMS.map(v => `
                <button type="button" class="pm-cyp-vbtn ${v.id === victim.id ? 'active' : ''} ${v.isProdrug ? 'is-prodrug' : ''}" data-cyp-victim="${v.id}">
                  <strong>${esc(v.name)}</strong>
                  <span>${esc(v.tag)}</span>
                </button>`).join('')}
            </div>

            <!-- Live Result Stage -->
            <div class="pm-cyp-stage ${meterCls}">
              <div class="pm-cyp-versus">
                <div class="pm-cyp-actor">
                  ${agentDrug
                    ? `<button type="button" class="pm-cyp-actor-art" data-open-id="${agentDrug.id}" title="คลิกดูการ์ด ${esc(agentDrug.name)}">${ART.renderPharmamonSVG(agentDrug, { isDark: true, showEmblems: false, showHalo: false })}</button>`
                    : `<div class="pm-cyp-actor-art is-badge">${isInd ? CYP_FLAME_SVG : CYP_ICE_SVG}</div>`}
                  <div class="pm-cyp-actor-lbl">${esc(agent.name)}</div>
                  <div class="pm-cyp-actor-sub">${isInd ? 'CYP↑ Inducer' : 'CYP↓ Inhibitor'} · ${esc(agent.iso)}</div>
                </div>
                <div class="pm-cyp-plus">${isInd ? '+ 🔥' : '+ 🧊'}</div>
                <div class="pm-cyp-actor">
                  ${victimDrug
                    ? `<button type="button" class="pm-cyp-actor-art" data-open-id="${victimDrug.id}" title="คลิกดูการ์ด ${esc(victimDrug.name)}">${ART.renderPharmamonSVG(victimDrug, { isDark: true, showEmblems: false, showHalo: false })}</button>`
                    : `<div class="pm-cyp-actor-art is-badge is-victim">🎯</div>`}
                  <div class="pm-cyp-actor-lbl">${esc(victim.name)}</div>
                  <div class="pm-cyp-actor-sub">${esc(victim.tag)}</div>
                </div>
              </div>

              <div class="pm-cyp-meter-box">
                <div class="pm-cyp-meter-top">
                  <span>ระดับความอันตราย</span>
                  <strong>${meterLabel}</strong>
                </div>
                <div class="pm-cyp-meter-track" role="progressbar" aria-valuenow="${dangerPct}" aria-valuemin="0" aria-valuemax="100">
                  <div class="pm-cyp-meter-fill" style="--danger:${dangerPct}%"></div>
                </div>
                <div class="pm-cyp-meter-ends">
                  <span>ปลอดภัย</span>
                  <span>อันตราย</span>
                </div>
              </div>

              <div class="pm-cyp-outcome">
                <div><strong>ผลทางคลินิก:</strong> ${esc(outcomeText)}</div>
                <div style="margin-top:5px"><strong>จุดจำตัวกระทำ (${esc(agent.name)}):</strong> ${esc(agent.note)}</div>
                <div style="margin-top:5px;color:#5eead4"><strong>✓ ทางเลือกปลอดภัยกว่า:</strong> ${esc(agent.safeAlt)}</div>
                ${isProdrugTrap ? `<div class="pm-cyp-trap-note">จำแม่น ๆ: <b>Clopidogrel</b> และ <b>Codeine / Tamoxifen</b> เป็น <b>Prodrug</b> ต้องพึ่ง CYP ปลุกฤทธิ์ → เจอ Inhibitor ฤทธิ์จะ <b>ลดลง</b> (ตรงข้ามยาอื่น!)</div>` : ''}
              </div>
            </div>
          </section>

          <!-- Section 1.5: ตารางสรุป 6 CYP Isoforms หลักที่ออกสอบบ่อย -->
          <section class="pm-cyp-card">
            <div class="pm-cyp-hd">
              <div>
                <h2 class="pm-cyp-title">แผนที่ 6 เอนไซม์ CYP หลักที่ออกสอบบ่อย (CYP3A4 · 2D6 · 2C9 · 2C19 · 1A2 · 2E1)</h2>
                <div class="pm-cyp-sub">แยกตามเอนไซม์ให้เห็นชัดว่าตัวไหนรับผิดชอบยากลุ่มไหน และคู่กรณีตัวหลักคือใคร</div>
              </div>
            </div>
            <div class="pm-cyp-iso-grid">
              ${CYP_ISOFORMS.map(x => `
                <div class="pm-cyp-iso-card" style="--iso-col:${x.color}">
                  <div class="pm-cyp-iso-hd">
                    <span class="pm-cyp-iso-pill">${esc(x.iso)}</span>
                    <span class="pm-cyp-iso-share">${esc(x.share)}</span>
                  </div>
                  <div class="pm-cyp-iso-row"><strong>ยาเหยื่อ (Substrates):</strong> ${esc(x.subs)}</div>
                  <div class="pm-cyp-iso-row is-ind"><strong>${CYP_FLAME_SVG} Inducers:</strong> ${esc(x.ind)}</div>
                  <div class="pm-cyp-iso-row is-inh"><strong>${CYP_ICE_SVG} Inhibitors:</strong> ${esc(x.inh)}</div>
                </div>`).join('')}
            </div>
          </section>

          <!-- Section 2: กระดาน 10 ยาเหยื่อออกสอบบ่อย -->
          <section class="pm-cyp-card">
            <div class="pm-cyp-hd">
              <div>
                <h2 class="pm-cyp-title">กระดาน ${CYP_VICTIMS.length} ยาเหยื่อออกสอบบ่อย (Substrate Victim Board)</h2>
                <div class="pm-cyp-sub">คลิกที่ตัวโปเกม่อนคู่กรณีเพื่อเปิดการ์ดยาได้ทันที — ฝั่งซ้าย 🔥 ทำยาจืด · ฝั่งขวา 🧊 ทำยาเป็นพิษ</div>
              </div>
            </div>
            <div class="pm-cyp-board">
              ${CYP_VICTIMS.map(v => `
                <div class="pm-cyp-vrow ${v.id === victim.id ? 'is-focus' : ''} ${v.isProdrug ? 'is-prodrug' : ''}">
                  <div class="pm-cyp-vrow-hd">
                    <div>
                      <strong>${esc(v.name)}</strong>
                      <span class="pm-cyp-vtag">${esc(v.tag)}</span>
                    </div>
                    <button type="button" class="pm-map-act" data-cyp-victim="${v.id}">ลองผสมใน Arena ↑</button>
                  </div>
                  <div class="pm-cyp-vrow-cols">
                    <div class="pm-cyp-vcol is-ind">
                      <div class="pm-cyp-vcol-lbl">${CYP_FLAME_SVG} ชน Inducers → ${v.isProdrug ? 'Active form สูงขึ้น' : 'ยาจืด / ไม่ได้ผล'}</div>
                      <div class="pm-cyp-vcol-txt">${esc(v.indEffect)}</div>
                      <div class="pm-cyp-mini-list">${v.topInd.map(renderMiniChip).join('')}</div>
                    </div>
                    <div class="pm-cyp-vcol is-inh">
                      <div class="pm-cyp-vcol-lbl">${CYP_ICE_SVG} ชน Inhibitors → ${v.isProdrug ? '⚠️ Prodrug ไม่ทำงาน!' : 'ยาพุ่งเป็นพิษ!'}</div>
                      <div class="pm-cyp-vcol-txt">${esc(v.inhEffect)}</div>
                      <div class="pm-cyp-mini-list">${v.topInh.map(renderMiniChip).join('')}</div>
                    </div>
                  </div>
                </div>`).join('')}
            </div>
          </section>

          <!-- Section 3: สูตรท่องจำด่วน -->
          <section class="pm-cyp-card pm-cyp-cheat">
            <div class="pm-cyp-cheat-col is-ind">
              <strong>${CYP_FLAME_SVG} สูตร Inducers = "CRAP GPS" (เร่งเผายา → ยาเหยื่อตก!)</strong>
              <div><b>C</b>arbamazepine · <b>R</b>ifampicin · <b>A</b>lcohol (เรื้อรัง) · <b>P</b>henytoin · <b>G</b>riseofulvin · <b>P</b>henobarbital · <b>S</b>t. John's Wort (+ Smoking)</div>
            </div>
            <div class="pm-cyp-cheat-col is-inh">
              <strong>${CYP_ICE_SVG} สูตร Inhibitors = "SICKFACES.COM" (เบรกเอนไซม์ → ยาเหยื่อเป็นพิษ!)</strong>
              <div><b>S</b>odium valproate · <b>I</b>soniazid · <b>C</b>imetidine · <b>K</b>etoconazole · <b>F</b>luconazole · <b>A</b>lcohol (เฉียบพลัน) · <b>C</b>iprofloxacin · <b>E</b>rythromycin/Clarithro · <b>S</b>ulfonamides (TMP-SMX) · <b>C</b>yclosporine · <b>O</b>meprazole · <b>M</b>etronidazole (+ Ritonavir, Amiodarone, Grapefruit)</div>
            </div>
          </section>
        </div>`;
    }

    /* ===== owner draft: pmDrugSearch — ช่องค้นหายาโดยเฉพาะ (ชื่อยา/กลุ่ม-กลไก/ข้อบ่งใช้/ผลข้างเคียง/ข้อห้าม) ===== */
    const DS_SCOPES = [
      { id: 'all', label: 'ทั้งหมด' },
      { id: 'name', label: 'ชื่อยา', w: 40 },
      { id: 'cls', label: 'กลุ่ม/กลไก', w: 22 },
      { id: 'use', label: 'ข้อบ่งใช้/เชื้อ', w: 20 },
      { id: 'se', label: 'ผลข้างเคียง', w: 18 },
      { id: 'trap', label: 'ข้อห้าม/กับดัก/CYP', w: 16 },
      { id: 'etc', label: 'PK/Pearls', w: 8 }
    ];
    const DS_W = {}; const DS_LABEL = {};
    DS_SCOPES.forEach(s => { DS_W[s.id] = s.w || 0; DS_LABEL[s.id] = s.label; });
    const DS_SUGGEST = ['MRSA', 'QT', 'Serotonin', 'G6PD', 'ตั้งครรภ์', 'พิษต่อไต', 'CYP3A4', 'Gout', 'Asthma', 'Prodrug', 'Antidote', 'ชัก'];
    const dsNorm = s => String(s == null ? '' : s).toLowerCase();
    const dsCompact = s => dsNorm(s).replace(/[\s\-–—_/.,·()'’+]+/g, '');
    let _dsIndex = null;
    function dsBuildIndex() {
      if (_dsIndex) return _dsIndex;
      _dsIndex = D.PHARMAMONS.map(p => {
        const f = [];
        const add = (k, text, formIdx) => { if (text == null || text === '') return; const t = String(text); f.push({ k, t, n: dsNorm(t), c: dsCompact(t), formIdx: formIdx == null ? -1 : formIdx }); };
        add('name', p.name); add('name', p.pkmRef); add('etc', p.nickname);
        const sec = SECTOR_BY_ID[p.group];
        if (sec) { add('cls', sec.short); add('cls', sec.name); }
        const sys = SYSTEMS.find(s => s.groups && s.groups.includes(p.group));
        if (sys) add('cls', sys.label);
        add('cls', p.mech); add('cls', p.mechBrief); add('cls', p.evoLabel);
        (p.kills || []).forEach(x => add('use', x));
        (p.emblems || []).forEach(e => { const def = D.SE_EMBLEMS[e.type]; add('se', [e.title, e.desc].filter(Boolean).join(' — ')); if (def) add('se', def.label + ' (' + def.organ + ')'); });
        (p.traps || []).forEach(x => add('trap', x));
        const ci = CYP_BY_DRUG[p.id];
        if (ci) add('trap', (ci.role === 'ind' ? 'CYP Inducer (เหนี่ยวนำ) ' : 'CYP Inhibitor (ยับยั้ง) ') + ci.iso + ' — ' + ci.note);
        add('etc', p.pk); add('etc', p.pearls); add('etc', p.partner);
        (p.forms || []).forEach((fm, i) => {
          const fmNames = [];
          [fm.name, fm.short, ...(fm.aliases || [])].forEach(x => { if (x && !fmNames.some(y => dsNorm(y).includes(dsNorm(x)))) fmNames.push(x); });
          add('name', fmNames.join(' / '), i);
          add('cls', fm.mechBrief, i);
          add('use', fm.use, i);
          add('etc', fm.pearls, i);
          (fm.emblems || []).forEach(e => add('se', [e.title, e.desc].filter(Boolean).join(' — '), i));
        });
        return { p, f };
      });
      return _dsIndex;
    }
    function dsSearch(q, scope) {
      const toks = dsNorm(q).split(/\s+/).filter(Boolean);
      if (!toks.length) return [];
      const ctoks = toks.map(dsCompact);
      const out = [];
      dsBuildIndex().forEach(row => {
        const fields = scope === 'all' ? row.f : row.f.filter(x => x.k === scope);
        let score = 0;
        const hits = [];
        for (let i = 0; i < toks.length; i++) {
          const t = toks[i], ct = ctoks[i];
          let best = null, bestS = 0, nHit = 0;
          for (const x of fields) {
            if (!(x.n.includes(t) || (ct && x.c.includes(ct)))) continue;
            nHit++;
            let s = DS_W[x.k] || 5;
            if (x.k === 'name') { if (x.n === t) s += 60; else if (x.n.startsWith(t)) s += 30; }
            else if (x.n.startsWith(t)) s += 4;
            if (s > bestS) { bestS = s; best = x; }
          }
          if (!best) return;
          score += bestS + Math.min(nHit - 1, 4) * 3;
          hits.push(best);
        }
        // ช่องที่ตรงหลายคำ — เลือกช่องที่เกี่ยวมากสุดมาโชว์ snippet (ไม่เกิน 2 บรรทัด)
        const seen = new Set();
        const shown = [];
        fields.map(x => ({ x, m: toks.filter(t => x.n.includes(t)).length }))
          .filter(o => o.m > 0 && o.x.t !== row.p.name)
          .sort((a, b) => (b.m - a.m) || ((DS_W[b.x.k] || 0) - (DS_W[a.x.k] || 0)))
          .forEach(o => { if (shown.length < 2 && !seen.has(o.x.t)) { seen.add(o.x.t); shown.push(o.x); } });
        if (!shown.length && hits[0].t !== row.p.name) shown.push(hits[0]);
        const formHit = hits.find(h => h.formIdx >= 0) || shown.find(h => h.formIdx >= 0);
        out.push({ p: row.p, score, shown, kinds: Array.from(new Set(hits.map(h => h.k))), formIdx: formHit ? formHit.formIdx : -1 });
      });
      return out.sort((a, b) => (b.score - a.score) || String(a.p.num).localeCompare(String(b.p.num)));
    }
    function dsMark(text, toks) {
      const raw = String(text);
      const low = raw.toLowerCase();
      // ตัดช่วงรอบคำแรกที่เจอ ให้สั้นอ่านง่าย
      let first = -1;
      toks.forEach(t => { const i = low.indexOf(t); if (i >= 0 && (first < 0 || i < first)) first = i; });
      let a = 0, b = raw.length;
      if (raw.length > 140) { a = Math.max(0, first - 50); b = Math.min(raw.length, a + 140); }
      const seg = raw.slice(a, b), segL = seg.toLowerCase();
      const marks = new Array(seg.length).fill(false);
      toks.forEach(t => { if (!t) return; let i = segL.indexOf(t); while (i >= 0) { for (let j = i; j < i + t.length; j++) marks[j] = true; i = segL.indexOf(t, i + t.length); } });
      let html = '', on = false;
      for (let i = 0; i < seg.length; i++) {
        if (marks[i] !== on) { html += marks[i] ? '<mark>' : '</mark>'; on = marks[i]; }
        html += esc(seg[i]);
      }
      if (on) html += '</mark>';
      return (a > 0 ? '…' : '') + html + (b < raw.length ? '…' : '');
    }
    function dsResultsHTML() {
      const q = (ui.dsQ || '').trim();
      if (!q) {
        return `<div class="pm-ds-hint">พิมพ์ชื่อยา (ไทย/อังกฤษ), ชื่อโปเกม่อน, กลุ่มยา, กลไก, โรค/เชื้อ, ผลข้างเคียง หรือข้อห้ามก็ได้ · พิมพ์หลายคำเว้นวรรคเพื่อหาให้แคบลง (เช่น <b>QT macrolide</b>)
          <div class="pm-ds-sugg">${DS_SUGGEST.map(s => `<button type="button" class="pm-chip" data-ds-sugg="${esc(s)}">${esc(s)}</button>`).join('')}</div></div>`;
      }
      const res = dsSearch(q, ui.dsScope || 'all');
      if (!res.length) return `<div class="pm-ds-hint">ไม่พบยาที่ตรงกับ “${esc(q)}”${ui.dsScope !== 'all' ? ` ในหมวด ${esc(DS_LABEL[ui.dsScope])} — <button type="button" class="pm-ds-link" data-ds-scope="all">ลองค้นทุกหมวด</button>` : ' ลองสะกดใหม่หรือลดจำนวนคำ'}</div>`;
      const toks = dsNorm(q).split(/\s+/).filter(Boolean);
      const LIM = 40;
      const rows = res.slice(0, LIM).map(r => {
        const p = r.p;
        const sec = SECTOR_BY_ID[p.group];
        const fm = r.formIdx >= 0 && p.forms ? p.forms[r.formIdx] : null;
        return `<button type="button" class="pm-ds-row" data-ds-open="${esc(p.id)}" data-ds-form="${r.formIdx}" style="--ds-col:${esc(p.accent || '#5eead4')}">
          <span class="pm-ds-av">${ART.renderPharmamonSVG(p, { isDark: true, showEmblems: false, showHalo: false })}</span>
          <span class="pm-ds-main">
            <span class="pm-ds-name">${dsMark(p.name, toks)}${isMastered(p.id) ? ' <span class="pm-ds-done" title="จำได้แล้ว">✓</span>' : ''}${isStarred(p.id) ? ' <span class="pm-ds-star" title="ติดดาว">★</span>' : ''}</span>
            <span class="pm-ds-sub">#${esc(p.num)} ${esc(p.pkmRef)}${sec ? ' · ' + esc(sec.short) : ''}${fm ? ' · <b>' + esc(fm.short || fm.name) + '</b>' : ''}</span>
            ${r.shown.map(x => `<span class="pm-ds-snip"><i>${esc(DS_LABEL[x.k])}</i>${dsMark(x.t, toks)}</span>`).join('')}
          </span>
        </button>`;
      }).join('');
      return `<div class="pm-ds-count">พบ <b>${res.length}</b> ตัว${res.length > LIM ? ` (แสดง ${LIM} ตัวแรก)` : ''} · กด Enter เปิดตัวแรก</div><div class="pm-ds-list">${rows}</div>`;
    }
    function renderDrugSearchHTML() {
      if (!ctx.drugSearch) return '';
      const sc = ui.dsScope || 'all';
      return `<section class="pm-ds" id="pmDs">
        <div class="pm-ds-bar">
          <svg class="pm-ds-ico" viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M13 13l4.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          <input id="pmDsInput" class="pm-ds-input" type="search" enterkeyhint="search" autocomplete="off" spellcheck="false" placeholder="ค้นหายา… ชื่อยา · กลุ่ม · กลไก · โรค/เชื้อ · ผลข้างเคียง · ข้อห้าม" value="${esc(ui.dsQ || '')}" aria-label="ค้นหายาใน Pokedrug">
          ${ui.dsQ ? '<button type="button" class="pm-ds-clear" id="pmDsClear" aria-label="ล้างคำค้นหา">×</button>' : '<kbd class="pm-ds-kbd" title="กด / เพื่อค้นหา">/</kbd>'}
        </div>
        <div class="pm-ds-scopes">${DS_SCOPES.map(s => `<button type="button" class="pm-chip ${sc === s.id ? 'active' : ''}" data-ds-scope="${s.id}">${esc(s.label)}</button>`).join('')}</div>
        <div class="pm-ds-results" id="pmDsResults">${dsResultsHTML()}</div>
      </section>`;
    }
    function dsOpen(id, formIdx) {
      if (!D.byId[id]) return;
      ui.modalId = id;
      ui.bossModalId = null;
      ui.activeEmbIdx = 0;
      if (ctx.formsUpgrade && formIdx >= 0) { ui.activeFormIdx = formIdx; ui.cardForms[id] = formIdx; }
      else ui.activeFormIdx = ui.cardForms[id] || 0;
      paint();
    }
    function bindDrugSearch() {
      const box = container.querySelector('#pmDs');
      if (!box) return;
      const inp = box.querySelector('#pmDsInput');
      const resEl = box.querySelector('#pmDsResults');
      const bindRows = () => {
        resEl.querySelectorAll('[data-ds-open]').forEach(b => b.onclick = () => dsOpen(b.dataset.dsOpen, +b.dataset.dsForm));
        resEl.querySelectorAll('[data-ds-sugg]').forEach(b => b.onclick = () => { ui.dsQ = b.dataset.dsSugg; inp.value = ui.dsQ; refresh(); inp.focus(); });
        resEl.querySelectorAll('[data-ds-scope]').forEach(b => b.onclick = () => setScope(b.dataset.dsScope));
      };
      const refreshBar = () => {
        const bar = box.querySelector('.pm-ds-bar');
        const old = bar.querySelector('.pm-ds-clear, .pm-ds-kbd');
        const want = ui.dsQ ? 'clear' : 'kbd';
        if (old && old.classList.contains('pm-ds-' + want)) return;
        if (old) old.remove();
        bar.insertAdjacentHTML('beforeend', ui.dsQ ? '<button type="button" class="pm-ds-clear" id="pmDsClear" aria-label="ล้างคำค้นหา">×</button>' : '<kbd class="pm-ds-kbd" title="กด / เพื่อค้นหา">/</kbd>');
        const cl = bar.querySelector('#pmDsClear');
        if (cl) cl.onclick = () => { ui.dsQ = ''; inp.value = ''; refresh(); inp.focus(); };
      };
      const refresh = () => { resEl.innerHTML = dsResultsHTML(); bindRows(); refreshBar(); rememberUI(); };
      const setScope = s => {
        ui.dsScope = s;
        box.querySelectorAll('.pm-ds-scopes [data-ds-scope]').forEach(b => b.classList.toggle('active', b.dataset.dsScope === s));
        refresh();
      };
      inp.oninput = () => { ui.dsQ = inp.value; refresh(); };
      inp.onkeydown = e => {
        if (e.key === 'Enter') { const f = resEl.querySelector('[data-ds-open]'); if (f) { e.preventDefault(); inp.blur(); dsOpen(f.dataset.dsOpen, +f.dataset.dsForm); } }
        else if (e.key === 'Escape') { ui.dsQ = ''; inp.value = ''; refresh(); }
      };
      box.querySelectorAll('.pm-ds-scopes [data-ds-scope]').forEach(b => b.onclick = () => setScope(b.dataset.dsScope));
      const cl = box.querySelector('#pmDsClear');
      if (cl) cl.onclick = () => { ui.dsQ = ''; inp.value = ''; refresh(); inp.focus(); };
      bindRows();
      // กด "/" ที่ไหนก็ได้ในหน้า Pokedrug เพื่อโฟกัสช่องค้นหา
      if (!window.__pmDsSlash) {
        window.__pmDsSlash = true;
        document.addEventListener('keydown', e => {
          if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
          const a = document.activeElement;
          if (a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' || a.isContentEditable)) return;
          const el = document.getElementById('pmDsInput');
          if (!el || !el.offsetParent) return;
          e.preventDefault();
          el.focus(); el.select();
        });
      }
    }

    function paint() {
      const st = masteryStats();
      let content = '';
      if (ui.tab === 'map') content = renderMapTab();
      else if (ui.tab === 'dex') content = renderDexTab();
      else if (ui.tab === 'evo') content = renderEvoTab();
      else if (ui.tab === 'bosses') content = renderBossesTab();
      else if (ui.tab === 'cyp' && ctx.cypLab) content = renderCypTab();
      else content = renderDrillTab();

      container.innerHTML = `
        <div class="pm-wrap pm-nexus-theme">
          <div class="pm-hero">
            <div>
              <h1>POKEDRUG NEXUS <span class="pm-hero-sub">${D.PHARMAMONS.length} Drugs · ${SECTORS.length} Countries + ${MAP && MAP.FUTURE_CHAPTERS ? MAP.FUTURE_CHAPTERS.length : 0} Standby · Spectrum &amp; Armored Villains</span></h1>
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <button type="button" class="pm-map-act ${ui.compact6 ? 'is-on' : ''}" id="pmToggle6">
                ${ui.compact6 ? '⊞ ย่อการ์ด: 6 ตัว/แถว' : '⊞ การ์ดปกติ: 4 ตัว/แถว'}
              </button>
              ${ctx.starMode ? `<button type="button" class="pm-map-act pm-hero-star ${ui.tab === 'dex' && ui.mastery === 'star' ? 'is-on' : ''}" id="pmHeroStar" title="ดูรายการยาที่ติดดาวไว้ทวนทีหลัง">★ ติดดาว <b>${st.starred}</b></button>` : ''}
              <div class="pm-progress-pill" title="ความจำ Pokedrug (ซิงก์อัตโนมัติในบัญชีของคุณ)">
                <span>จำได้ <b>${st.done}/${st.total}</b> (${st.pct}%)</span>
                <div class="pm-prog-bar"><div class="pm-prog-fill" style="width:${st.pct}%"></div></div>
              </div>
            </div>
          </div>

          ${renderDrugSearchHTML()}

          <div class="pm-tabs">
            <button class="pm-tab ${ui.tab === 'map' ? 'active' : ''}" data-tab="map">Map &amp; Spectrum</button>
            <button class="pm-tab ${ui.tab === 'dex' ? 'active' : ''}" data-tab="dex">Pokedrug Dex (${D.PHARMAMONS.length})</button>
            <button class="pm-tab ${ui.tab === 'evo' ? 'active' : ''}" data-tab="evo">Evolution Tree (${D.EVO_CHAINS.length})</button>
            <button class="pm-tab ${ui.tab === 'bosses' ? 'active' : ''}" data-tab="bosses">Villains · Tag-Team · Rivals</button>
            ${ctx.cypLab ? `<button class="pm-tab pm-tab-cyp ${ui.tab === 'cyp' ? 'active' : ''}" data-tab="cyp">${CYP_FLAME_SVG} CYP450 Lab</button>` : ''}
            <button class="pm-tab ${ui.tab === 'drill' ? 'active' : ''}" data-tab="drill">Active Recall Drills</button>
          </div>

          ${content}
          ${renderModal()}
          ${renderBossModal()}
        </div>`;
      bind();
      bindDrugSearch();
      rememberUI();
    }

    function bind() {
      const t6 = container.querySelector('#pmToggle6');
      if (t6) t6.onclick = () => { ui.compact6 = !ui.compact6; paint(); };
      const hs = container.querySelector('#pmHeroStar');
      if (hs) hs.onclick = () => {
        if (ui.tab === 'dex' && ui.mastery === 'star') ui.mastery = 'all';
        else { ui.tab = 'dex'; ui.mastery = 'star'; ui.system = 'all'; ui.subGroup = 'all'; }
        paint();
      };
      const cs = container.querySelector('#pmChipStar');
      if (cs) cs.onclick = () => { ui.mastery = ui.mastery === 'star' ? 'all' : 'star'; paint(); };
      container.querySelectorAll('[data-cyp-f]').forEach(b => b.onclick = () => {
        ui.cypFilter = ui.cypFilter === b.dataset.cypF ? 'all' : b.dataset.cypF;
        paint();
      });
      container.querySelectorAll('[data-cyp-side]').forEach(b => b.onclick = () => {
        ui.cypSide = b.dataset.cypSide;
        paint();
      });
      container.querySelectorAll('[data-cyp-agent]').forEach(b => b.onclick = () => {
        ui.cypAgent = b.dataset.cypAgent;
        paint();
      });
      container.querySelectorAll('[data-cyp-victim]').forEach(b => b.onclick = () => {
        ui.cypVictim = b.dataset.cypVictim;
        paint();
      });
      container.querySelectorAll('[data-cyp-pick]').forEach(b => b.onclick = () => {
        const a = CYP_AGENTS.find(x => x.id === b.dataset.cypPick);
        if (a) { ui.cypSide = a.role; ui.cypAgent = a.id; paint(); }
      });
      container.querySelectorAll('[data-star-id]').forEach(b => b.onclick = e => {
        e.stopPropagation();
        toggleStar(b.dataset.starId);
        paint();
      });
      container.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => {
        ui.tab = b.dataset.tab;
        if (ui.tab === 'drill' && !ui.drillQ) buildDrillQuestion();
        paint();
      });
      container.querySelectorAll('[data-spec-f]').forEach(b => b.onclick = () => { ui.specFilter = b.dataset.specF; paint(); });
      container.querySelectorAll('[data-subtbl]').forEach(b => b.onclick = () => { ui.subTable = b.dataset.subtbl; paint(); });
      container.querySelectorAll('[data-sys]').forEach(b => b.onclick = () => { ui.system = b.dataset.sys; ui.subGroup = 'all'; paint(); });
      container.querySelectorAll('[data-sub]').forEach(b => b.onclick = () => { ui.subGroup = b.dataset.sub; paint(); });
      container.querySelectorAll('[data-evo-view]').forEach(b => b.onclick = () => { ui.groupByEvo = b.dataset.evoView === '1'; paint(); });
      container.querySelectorAll('[data-tog-sec]').forEach(b => b.onclick = () => { ui.collapsed[b.dataset.togSec] = !ui.collapsed[b.dataset.togSec]; paint(); });
      container.querySelectorAll('[data-evobg]').forEach(b => b.onclick = () => {
        S.pokedrugEvoBg = b.dataset.evobg;
        saveState();
        paint();
      });
      container.querySelectorAll('[data-evo-toggle]').forEach(b => b.onclick = () => {
        ui.openEvo[b.dataset.evoToggle] = !ui.openEvo[b.dataset.evoToggle];
        paint();
      });

      if (MAP) {
        MAP.bindMapCard(container, S, {
          save: saveState,
          onThemeChange: () => { paint(); if (ctx.onMasteryChange) ctx.onMasteryChange(); },
          onZoomCountry: cid => { ui.zoomCountry = cid; paint(); },
          onPickDrug: id => { ui.modalId = id; ui.bossModalId = null; ui.activeEmbIdx = 0; paint(); }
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

      container.querySelectorAll('[data-card-form]').forEach(b => b.onclick = e => {
        e.stopPropagation();
        const [did, idxStr] = (b.dataset.cardForm || '').split(':');
        if (did) {
          ui.cardForms[did] = +idxStr || 0;
          paint();
        }
      });
      container.querySelectorAll('[data-open-id]').forEach(el => el.onclick = e => {
        e.stopPropagation();
        ui.modalId = el.dataset.openId;
        ui.bossModalId = null;
        ui.activeEmbIdx = 0;
        ui.activeFormIdx = ui.cardForms[ui.modalId] || 0;
        paint();
      });
      container.querySelectorAll('[data-open-boss]').forEach(el => el.onclick = () => {
        ui.bossModalId = el.dataset.openBoss;
        ui.modalId = null;
        paint();
      });
      container.querySelectorAll('[data-drill-this-boss]').forEach(el => el.onclick = () => {
        const b = D.bossById[el.dataset.drillThisBoss];
        if (!b) return;
        ui.bossModalId = null;
        ui.tab = 'drill';
        ui.drillMode = 'boss';
        const rightDrug = D.byId[b.counters[0]];
        const traps = (b.trapIds || []).map(id => D.byId[id]).filter(Boolean);
        const others = D.PHARMAMONS.filter(p => !b.counters.includes(p.id) && !b.trapIds.includes(p.id)).sort(() => Math.random() - 0.5);
        ui.drillQ = { kind: 'boss', boss: b, opts: [rightDrug, ...traps, ...others].slice(0, 4).sort(() => Math.random() - 0.5) };
        ui.drillAnswered = null;
        paint();
      });

      const bd = container.querySelector('#pmBackdrop');
      if (bd) {
        bd.onclick = e => { if (e.target === bd) { ui.modalId = null; paint(); } };
        const cl = container.querySelector('#pmCloseModal');
        if (cl) cl.onclick = () => { ui.modalId = null; paint(); };
        const tg = container.querySelector('#pmToggleMastery');
        if (tg) tg.onclick = () => { toggleMastery(ui.modalId); paint(); };
        const ts = container.querySelector('#pmToggleStar');
        if (ts) ts.onclick = () => { toggleStar(ui.modalId); paint(); };
        container.querySelectorAll('[data-form-idx]').forEach(b => b.onclick = () => {
          ui.activeFormIdx = +b.dataset.formIdx || 0;
          if (ui.modalId) ui.cardForms[ui.modalId] = ui.activeFormIdx;
          ui.activeEmbIdx = 0;
          paint();
        });
        container.querySelectorAll('[data-open-doc]').forEach(b => b.onclick = () => {
          const cid = b.dataset.openDoc;
          if (!cid) return;
          if (ctx.onOpenPatient) ctx.onOpenPatient(cid);
          else location.hash = '#/doctor?card=' + encodeURIComponent(cid);
        });
        container.querySelectorAll('[data-emb-btn], .pm-emblem-btn').forEach(el => {
          el.onclick = () => { ui.activeEmbIdx = +(el.dataset.embBtn ?? el.dataset.emblemIdx ?? 0); paint(); };
        });
        container.querySelectorAll('[data-jump-id]').forEach(b => b.onclick = () => {
          ui.modalId = b.dataset.jumpId; ui.activeEmbIdx = 0; ui.activeFormIdx = ui.cardForms[ui.modalId] || 0; paint();
        });
      }

      const bbd = container.querySelector('#pmBossBackdrop');
      if (bbd) {
        bbd.onclick = e => { if (e.target === bbd) { ui.bossModalId = null; paint(); } };
        const cl = container.querySelector('#pmCloseBossModal');
        if (cl) cl.onclick = () => { ui.bossModalId = null; paint(); };
      }

      container.querySelectorAll('[data-dmode]').forEach(b => b.onclick = () => { ui.drillMode = b.dataset.dmode; buildDrillQuestion(); paint(); });
      const nq = container.querySelector('#pmNextQ');
      if (nq) nq.onclick = () => { buildDrillQuestion(); paint(); };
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
