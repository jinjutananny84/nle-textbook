/* Kissnie — Visual Nephron Mind-Map, Tubule Cell, RAAS & Darrow-Yannet (v180, Zero Raw Emojis) */
(function () {
  // Crisp monochrome line-art SVG icons (white/currentColor — matches Monument Valley & Pixel theme)
  const IC_PATHS = {
    kidney: '<path d="M10 4c5 0 8 3.5 7 8.5-.8 4.5-3.5 7.5-7 7.5-3 0-4.5-3-2-5.5 1.5-1.5 1.5-3 0-4.5C5.5 7.5 7 4 10 4Z"/>',
    map: '<polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/>',
    cycle: '<path d="M21 12a9 9 0 0 1-15.5 6.3"/><path d="M3 12a9 9 0 0 1 15.5-6.3"/><polyline points="21 6 21 12 15 12"/><polyline points="3 18 3 12 9 12"/>',
    scale: '<line x1="12" y1="3" x2="12" y2="21"/><path d="M5 7h14"/><path d="M5 7l-2.5 6h5L5 7Z"/><path d="M19 7l-2.5 6h5L19 7Z"/><line x1="8" y1="21" x2="16" y2="21"/>',
    dna: '<path d="M7 3c0 5 10 5 10 10s-10 5-10 10"/><path d="M17 3c0 5-10 5-10 10s10 5 10 10"/><line x1="8.5" y1="7" x2="15.5" y2="7"/><line x1="8.5" y1="17" x2="15.5" y2="17"/>',
    drop: '<path d="M12 3c4.5 6 6 10 6 12a6 6 0 0 1-12 0c0-2 1.5-6 6-12Z"/>',
    heart: '<path d="M12 20s-7-4.5-8.5-9A5 5 0 0 1 12 6a5 5 0 0 1 8.5 5c-1.5 4.5-8.5 9-8.5 9Z"/>',
    steth: '<path d="M5 3v6a5 5 0 0 0 10 0V3"/><path d="M10 14v3a4 4 0 0 0 8 0v-2"/><circle cx="18" cy="13" r="2"/>',
    bulb: '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3Z"/>',
    ext: '<path d="M14 5h5v5"/><line x1="10" y1="14" x2="19" y2="5"/><path d="M19 14v5H5V5h5"/>',
    box: '<rect x="3" y="4" width="18" height="16" rx="2"/><line x1="11" y1="4" x2="11" y2="20"/>',
    flask: '<path d="M9 3h6"/><path d="M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/>',
    pulse: '<polyline points="2 12 6 12 9 5 13 19 16 12 22 12"/>',
    star: '<polygon points="12 2.5 14.9 8.6 21.5 9.5 16.7 14.1 17.9 20.7 12 17.5 6.1 20.7 7.3 14.1 2.5 9.5 9.1 8.6 12 2.5"/>',
    radar: '<circle cx="12" cy="12" r="2.2"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4"/><path d="M7.8 16.2a6 6 0 0 1 0-8.4"/><path d="M19.1 4.9a10 10 0 0 1 0 14.2"/><path d="M4.9 19.1a10 10 0 0 1 0-14.2"/>'
  };
  function ic(name, cls) {
    return `<svg class="kn-ic ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true">${IC_PATHS[name] || IC_PATHS.kidney}</svg>`;
  }

  function isDarkNow() {
    const dt = document.documentElement.dataset.theme;
    if (dt === 'dark') return true;
    if (dt === 'light') return false;
    return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  // 1. GEN 3 ION-MONS (Bauhaus Overlap Lineless SVG — matching Pokedrug style)
  const ION_MONS = {
    h2o: {
      symbol: 'H₂O', poke: 'Mudkip', num: '#0258', color: '#0ea5e9', bg: '#e0f2fe',
      reason: 'สีฟ้าสดใสเหมือนน้ำ', where: 'PCT (65%) · TDL (AQP1) · CD (AQP2)',
      inner: '<ellipse cx="74" cy="60" rx="14" ry="18" fill="#bae6fd" transform="rotate(18 74 60)"/><polygon points="50,12 41,38 59,38" fill="#0284c7"/><ellipse cx="48" cy="64" rx="22" ry="16" fill="#38bdf8"/><circle cx="44" cy="46" r="20" fill="#38bdf8"/><ellipse cx="44" cy="54" rx="14" ry="9" fill="#bae6fd"/><polygon points="22,48 31,42 31,54" fill="#fb923c"/><polygon points="66,48 57,42 57,54" fill="#fb923c"/><circle cx="38" cy="43" r="3" fill="#0f172a"/><circle cx="50" cy="43" r="3" fill="#0f172a"/>'
    },
    na: {
      symbol: 'Na⁺', poke: 'Plusle', num: '#0311', color: '#ef4444', bg: '#fee2e2',
      reason: 'มีเครื่องหมายบวก (+) ชัดเจน จับคู่กับ Minun (Cl⁻) เป็น NaCl', where: 'PCT 65% · TAL 25% · DCT 5% · CD 3%',
      inner: '<ellipse cx="35" cy="24" rx="7" ry="17" fill="#ef4444" transform="rotate(-18 35 24)"/><ellipse cx="65" cy="24" rx="7" ry="17" fill="#dc2626" transform="rotate(18 65 24)"/><polygon points="50,52 34,84 66,84" fill="#fef3c7"/><circle cx="50" cy="46" r="21" fill="#fef9c3"/><circle cx="36" cy="50" r="6" fill="#ef4444"/><circle cx="64" cy="50" r="6" fill="#ef4444"/><path d="M36,47 v6 M33,50 h6 M64,47 v6 M61,50 h6" stroke="#fff" stroke-width="2" stroke-linecap="round"/><circle cx="43" cy="42" r="2.8" fill="#1e293b"/><circle cx="57" cy="42" r="2.8" fill="#1e293b"/>'
    },
    cl: {
      symbol: 'Cl⁻', poke: 'Minun', num: '#0312', color: '#3b82f6', bg: '#dbeafe',
      reason: 'คู่แฝดของ Plusle มีเครื่องหมายลบ (−) สื่อถึง Cl⁻', where: 'NKCC2 (2Cl⁻) · NCC · ClC-Kb',
      inner: '<ellipse cx="35" cy="24" rx="7" ry="17" fill="#3b82f6" transform="rotate(-18 35 24)"/><ellipse cx="65" cy="24" rx="7" ry="17" fill="#2563eb" transform="rotate(18 65 24)"/><polygon points="50,52 34,84 66,84" fill="#fef3c7"/><circle cx="50" cy="46" r="21" fill="#fef9c3"/><circle cx="36" cy="50" r="6" fill="#3b82f6"/><circle cx="64" cy="50" r="6" fill="#3b82f6"/><path d="M33,50 h6 M61,50 h6" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><circle cx="43" cy="42" r="2.8" fill="#1e293b"/><circle cx="57" cy="42" r="2.8" fill="#1e293b"/>'
    },
    k: {
      symbol: 'K⁺', poke: 'Tropius', num: '#0357', color: '#ca8a04', bg: '#fef9c3',
      reason: 'มีพวงกล้วยห้อยคอจริงๆ จำ K⁺ = กล้วย ได้ทันที', where: 'TAL (NKCC2 + ROMK) · CD (Aldosterone)',
      inner: '<ellipse cx="26" cy="54" rx="20" ry="12" fill="#22c55e" transform="rotate(-22 26 54)"/><ellipse cx="74" cy="54" rx="20" ry="12" fill="#16a34a" transform="rotate(22 74 54)"/><rect x="44" y="34" width="12" height="36" rx="6" fill="#a16207"/><ellipse cx="50" cy="72" rx="20" ry="15" fill="#92400e"/><circle cx="50" cy="30" r="13" fill="#b45309"/><ellipse cx="44" cy="44" rx="4.5" ry="9" fill="#facc15"/><ellipse cx="50" cy="46" rx="4.5" ry="9" fill="#fde047"/><ellipse cx="56" cy="44" rx="4.5" ry="9" fill="#eab308"/><circle cx="46" cy="29" r="2.2" fill="#fef08a"/><circle cx="54" cy="29" r="2.2" fill="#fef08a"/>'
    },
    ca: {
      symbol: 'Ca²⁺', poke: 'Ninjask', num: '#0291', color: '#64748b', bg: '#f1f5f9',
      reason: 'ปีกสีขาวโปร่งเหมือนแคลเซียม', where: 'TAL (Paracellular) · DCT (TRPV5/NCX)',
      inner: '<ellipse cx="26" cy="38" rx="22" ry="9" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" transform="rotate(-24 26 38)"/><ellipse cx="74" cy="38" rx="22" ry="9" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5" transform="rotate(24 74 38)"/><ellipse cx="50" cy="60" rx="16" ry="20" fill="#1e293b"/><rect x="37" y="54" width="26" height="7" rx="3.5" fill="#fde047"/><circle cx="50" cy="38" r="14" fill="#334155"/><circle cx="44" cy="38" r="3" fill="#ef4444"/><circle cx="56" cy="38" r="3" fill="#ef4444"/>'
    },
    mg: {
      symbol: 'Mg²⁺', poke: 'Aron', num: '#0304', color: '#64748b', bg: '#e2e8f0',
      reason: 'เกราะแร่เหล็กสีเงิน-เทา สื่อถึงแร่ธาตุ Mg²⁺', where: 'TAL (65% Paracellular) · DCT (TRPM6)',
      inner: '<ellipse cx="54" cy="60" rx="24" ry="18" fill="#334155"/><path d="M36,48 Q58,34 74,56 L68,68 Q52,58 36,64 Z" fill="#cbd5e1"/><circle cx="38" cy="54" r="19" fill="#e2e8f0"/><circle cx="33" cy="53" r="4.5" fill="#1e293b"/><circle cx="33" cy="53" r="2.2" fill="#38bdf8"/>'
    },
    h: {
      symbol: 'H⁺', poke: 'Torchic', num: '#0255', color: '#ea580c', bg: '#ffedd5',
      reason: 'ลูกเจี๊ยบธาตุไฟสีส้มแดง เผ็ดร้อนเหมือนกรด H⁺', where: 'PCT (NHE3) · α-IC (H⁺-ATPase)',
      inner: '<polygon points="50,10 42,28 58,28" fill="#facc15"/><circle cx="50" cy="66" r="18" fill="#f97316"/><path d="M34,58 Q50,68 66,58 L62,70 Q50,76 38,70 Z" fill="#fde047"/><circle cx="50" cy="40" r="17" fill="#fb923c"/><circle cx="43" cy="39" r="2.8" fill="#1e293b"/><circle cx="57" cy="39" r="2.8" fill="#1e293b"/><polygon points="50,43 46,48 54,48" fill="#fef08a"/>'
    },
    hco3: {
      symbol: 'HCO₃⁻', poke: 'Spheal', num: '#0363', color: '#0891b2', bg: '#cffafe',
      reason: 'กลมฟ้าอ่อนนุ่มนวลเหมือนฟองโซดาบัฟเฟอร์ด่าง', where: 'PCT (ดูด 80%) · α-IC (AE1 สร้างใหม่)',
      inner: '<circle cx="50" cy="54" r="30" fill="#60a5fa"/><ellipse cx="50" cy="68" rx="22" ry="15" fill="#fef3c7"/><circle cx="30" cy="36" r="6" fill="#3b82f6"/><circle cx="70" cy="36" r="6" fill="#3b82f6"/><circle cx="40" cy="48" r="3" fill="#0f172a"/><circle cx="60" cy="48" r="3" fill="#0f172a"/>'
    },
    glu: {
      symbol: 'Glucose', poke: 'Skitty', num: '#0300', color: '#db2777', bg: '#fce7f3',
      reason: 'ชมพู-ครีมหวานน่ารักเหมือนน้ำตาล', where: 'PCT (SGLT2 → GLUT2 · Threshold 180)',
      inner: '<polygon points="34,36 22,16 44,28" fill="#f472b6"/><polygon points="66,36 78,16 56,28" fill="#ec4899"/><ellipse cx="50" cy="68" rx="18" ry="15" fill="#f9a8d4"/><circle cx="50" cy="46" r="20" fill="#f472b6"/><ellipse cx="50" cy="52" rx="15" ry="11" fill="#fef3c7"/><path d="M40,48 Q43,45 46,48 M54,48 Q57,45 60,48" fill="none" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>'
    },
    po4: {
      symbol: 'PO₄³⁻', poke: 'Sableye', num: '#0302', color: '#7c3aed', bg: '#ede9fe',
      reason: 'คริสตัลอัญมณีม่วง-เพชร เหมือนผลึกฟอสเฟต/ATP', where: 'PCT (NaPi · โดน PTH ยับยั้ง)',
      inner: '<polygon points="28,44 12,30 34,34" fill="#7c3aed"/><polygon points="72,44 88,30 66,34" fill="#6d28d9"/><polygon points="50,52 30,84 70,84" fill="#6d28d9"/><circle cx="50" cy="44" r="20" fill="#8b5cf6"/><polygon points="41,38 46,44 41,50 36,44" fill="#bae6fd"/><polygon points="59,38 64,44 59,50 54,44" fill="#bae6fd"/>'
    },
    alb: {
      symbol: 'Albumin', poke: 'Wailord', num: '#0321', color: '#1d4ed8', bg: '#dbeafe',
      reason: 'วาฬยักษ์ตัวใหญ่ ผ่าน Glomerulus ไม่ได้ (ถ้ารั่ว = Nephrotic)', where: 'กั้นไว้ที่ Podocyte + GBM (−)',
      inner: '<ellipse cx="50" cy="54" rx="38" ry="22" fill="#2563eb"/><path d="M16,58 Q50,76 84,58 Q74,76 50,76 Q26,76 16,58 Z" fill="#fef3c7"/><circle cx="28" cy="46" r="3" fill="#fff"/><circle cx="28" cy="52" r="2.6" fill="#0f172a"/><polygon points="84,50 96,38 94,58" fill="#1d4ed8"/>'
    }
  };

  const DRUG_ART = {
    furo: '<polygon points="50,18 24,78 76,78" fill="#f97316"/><circle cx="50" cy="34" r="15" fill="#fb923c"/><circle cx="44" cy="34" r="2.8" fill="#1e293b"/><circle cx="56" cy="34" r="2.8" fill="#1e293b"/>',
    thiazide: '<circle cx="50" cy="56" r="24" fill="#38bdf8"/><circle cx="50" cy="34" r="15" fill="#7dd3fc"/><circle cx="44" cy="34" r="2.8" fill="#0f172a"/><circle cx="56" cy="34" r="2.8" fill="#0f172a"/>',
    acetaz: '<polygon points="50,20 28,74 72,74" fill="#a855f7"/><circle cx="50" cy="38" r="16" fill="#c084fc"/><circle cx="44" cy="37" r="2.8" fill="#fef08a"/><circle cx="56" cy="37" r="2.8" fill="#fef08a"/>',
    sglt2: '<circle cx="50" cy="54" r="24" fill="#f472b6"/><circle cx="50" cy="60" r="13" fill="#fef3c7"/><circle cx="43" cy="46" r="2.8" fill="#1e293b"/><circle cx="57" cy="46" r="2.8" fill="#1e293b"/>',
    spiro: '<polygon points="50,18 26,76 74,76" fill="#10b981"/><circle cx="50" cy="36" r="15" fill="#34d399"/><circle cx="44" cy="35" r="2.8" fill="#064e3b"/><circle cx="56" cy="35" r="2.8" fill="#064e3b"/>',
    amil: '<circle cx="50" cy="52" r="24" fill="#facc15"/><circle cx="43" cy="48" r="2.8" fill="#1e293b"/><circle cx="57" cy="48" r="2.8" fill="#1e293b"/>',
    adh: '<path d="M50,16 C70,40 74,56 74,64 A24,24 0 0 1 26,64 C26,56 30,40 50,16 Z" fill="#0ea5e9"/><circle cx="43" cy="58" r="2.8" fill="#fff"/><circle cx="57" cy="58" r="2.8" fill="#fff"/>',
    nsaid: '<polygon points="50,18 24,78 76,78" fill="#ef4444"/><circle cx="50" cy="36" r="15" fill="#f87171"/><circle cx="44" cy="36" r="2.8" fill="#1e293b"/><circle cx="56" cy="36" r="2.8" fill="#1e293b"/>',
    acei: '<circle cx="50" cy="52" r="24" fill="#6366f1"/><polygon points="50,16 38,36 62,36" fill="#818cf8"/><circle cx="43" cy="50" r="2.8" fill="#fef08a"/><circle cx="57" cy="50" r="2.8" fill="#fef08a"/>',
    mannitol: '<circle cx="50" cy="52" r="24" fill="#06b6d4"/><circle cx="50" cy="52" r="12" fill="#cffafe"/>',
    // Gen 3 Hormone Pokémon (Star Frame)
    renin: '<polygon points="50,12 58,36 82,36 62,50 70,74 50,58 30,74 38,50 18,36 42,36" fill="#fde047"/><circle cx="50" cy="54" r="17" fill="#f8fafc"/><rect x="30" y="34" width="6" height="14" rx="2" fill="#38bdf8"/><rect x="64" y="34" width="6" height="14" rx="2" fill="#38bdf8"/><circle cx="44" cy="52" r="2.6" fill="#0f172a"/><circle cx="56" cy="52" r="2.6" fill="#0f172a"/>',
    ang2: '<path d="M22,74 Q36,24 54,48 T82,26" fill="none" stroke="#16a34a" stroke-width="15" stroke-linecap="round"/><path d="M22,74 Q36,24 54,48 T82,26" fill="none" stroke="#facc15" stroke-width="3.5" stroke-dasharray="6 8"/><circle cx="76" cy="30" r="12" fill="#22c55e"/><polygon points="82,20 94,14 86,28" fill="#15803d"/><circle cx="78" cy="28" r="2.4" fill="#fef08a"/>',
    aldo: '<polygon points="50,18 20,76 80,76" fill="#dc2626"/><polygon points="28,36 14,24 34,48" fill="#ef4444"/><polygon points="72,36 86,24 66,48" fill="#b91c1c"/><circle cx="50" cy="40" r="17" fill="#ef4444"/><path d="M36,56 L64,56 M40,66 L60,66" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/><circle cx="43" cy="39" r="2.8" fill="#fef08a"/><circle cx="57" cy="39" r="2.8" fill="#fef08a"/>',
    adh: '<ellipse cx="50" cy="56" rx="34" ry="20" fill="#1d4ed8"/><ellipse cx="22" cy="52" rx="16" ry="9" fill="#2563eb" transform="rotate(-18 22 52)"/><ellipse cx="78" cy="52" rx="16" ry="9" fill="#2563eb" transform="rotate(18 78 52)"/><path d="M28,60 Q50,74 72,60" fill="none" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"/><circle cx="38" cy="50" r="2.8" fill="#fef08a"/><circle cx="62" cy="50" r="2.8" fill="#fef08a"/>',
    pth: '<polygon points="62,24 84,12 72,36" fill="#334155"/><circle cx="50" cy="54" r="24" fill="#f8fafc"/><circle cx="50" cy="40" r="17" fill="#e2e8f0"/><path d="M36,34 Q50,24 64,34" fill="#334155"/><circle cx="43" cy="42" r="2.8" fill="#ef4444"/><circle cx="57" cy="42" r="2.8" fill="#ef4444"/>',
    anp: '<path d="M28,78 C24,46 68,54 64,26" fill="none" stroke="#fef3c7" stroke-width="14" stroke-linecap="round"/><ellipse cx="32" cy="76" rx="14" ry="8" fill="#38bdf8"/><circle cx="64" cy="28" r="12" fill="#fef3c7"/><path d="M54,22 Q44,12 50,32" fill="#f43f5e"/><path d="M74,22 Q84,12 78,32" fill="#f43f5e"/><circle cx="60" cy="27" r="2.2" fill="#be123c"/><circle cx="68" cy="27" r="2.2" fill="#be123c"/>',
    // Kidney-Made Hormone Pokémon (Munna excluded: duplicate of anes-general)
    // #0566 Archen — EPO (สีแดง-เหลืองเหมือนเม็ดเลือดแดง!)
    epo: '<polygon points="74,42 96,24 84,52" fill="#0284c7"/><polygon points="22,60 44,52 38,76 14,72" fill="#fde047"/><polygon points="78,60 56,52 62,76 86,72" fill="#facc15"/><polygon points="14,72 22,64 26,80" fill="#0284c7"/><polygon points="86,72 78,64 74,80" fill="#0284c7"/><ellipse cx="50" cy="64" rx="16" ry="15" fill="#fde047"/><path d="M36,48 L64,48 L56,60 L44,60 Z" fill="#ef4444"/><ellipse cx="44" cy="34" rx="18" ry="12" fill="#ef4444"/><path d="M48,22 A14,12 0 0 1 62,34 L48,40 Z" fill="#0284c7"/><circle cx="48" cy="33" r="4.8" fill="#fff"/><circle cx="47" cy="33" r="2.2" fill="#0f172a"/><rect x="40" y="76" width="5" height="12" rx="2" fill="#ef4444"/><rect x="55" y="76" width="5" height="12" rx="2" fill="#dc2626"/>',
    // #0558 Crustle — Calcitriol / 1α-hydroxylase (เปลือกหินแคลเซียมเหมือนกระดูก!)
    calcitriol: '<polygon points="22,26 76,18 86,52 72,66 20,62 16,40" fill="#92400e"/><polygon points="22,26 76,18 80,32 20,38" fill="#b45309"/><path d="M18,46 L82,42" stroke="#f59e0b" stroke-width="5" opacity="0.8"/><path d="M20,56 L78,54" stroke="#451a03" stroke-width="4"/><ellipse cx="48" cy="70" rx="24" ry="12" fill="#f97316"/><circle cx="28" cy="76" r="11" fill="#475569"/><circle cx="64" cy="78" r="11" fill="#334155"/><circle cx="40" cy="64" r="4.5" fill="#fef08a"/><circle cx="40" cy="64" r="2" fill="#0f172a"/><circle cx="52" cy="64" r="4.5" fill="#fef08a"/><circle cx="52" cy="64" r="2" fill="#0f172a"/>',
    // #0549 Lilligant — Prostaglandins (ดอกไม้ส้มบานกว้างเหมือนขยายหลอดเลือด Afferent!)
    pg: '<ellipse cx="50" cy="74" rx="26" ry="20" fill="#86efac"/><ellipse cx="38" cy="74" rx="14" ry="18" fill="#4ade80"/><ellipse cx="62" cy="74" rx="14" ry="18" fill="#4ade80"/><path d="M22,56 Q34,48 44,58 M78,56 Q66,48 56,58" fill="none" stroke="#15803d" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="44" r="15" fill="#f8fafc"/><path d="M36,38 Q50,24 64,38" fill="#4ade80"/><ellipse cx="60" cy="24" rx="14" ry="9" fill="#f97316" transform="rotate(-18 60 24)"/><ellipse cx="70" cy="32" rx="12" ry="8" fill="#fb923c" transform="rotate(24 70 32)"/><circle cx="66" cy="18" r="5" fill="#facc15"/><ellipse cx="45" cy="44" rx="2.4" ry="4" fill="#ea580c"/><ellipse cx="55" cy="44" rx="2.4" ry="4" fill="#ea580c"/><polygon points="42,56 50,62 58,56 50,52" fill="#fde047"/>',
    // #0548 Petilil — Thrombopoietin / TPO (หน่อเล็กน่ารักเหมือนเกล็ดเลือด/ส่วนน้อย!)
    tpo: '<ellipse cx="50" cy="22" rx="7" ry="16" fill="#16a34a"/><ellipse cx="38" cy="26" rx="6" ry="13" fill="#22c55e" transform="rotate(-28 38 26)"/><ellipse cx="62" cy="26" rx="6" ry="13" fill="#22c55e" transform="rotate(28 62 26)"/><ellipse cx="50" cy="76" rx="20" ry="11" fill="#fef08a"/><circle cx="50" cy="54" r="22" fill="#ecfccb"/><circle cx="50" cy="54" r="22" fill="#d9f99d" opacity="0.65"/><ellipse cx="50" cy="58" rx="14" ry="12" fill="#ffffff"/><ellipse cx="44" cy="58" rx="2.6" ry="4.5" fill="#dc2626"/><ellipse cx="56" cy="58" rx="2.6" ry="4.5" fill="#dc2626"/>'
  };

  // Mini target-organ icons placed at BOTTOM-LEFT of Kidney-Made Hormone Stars!
  const TARGET_ORGAN_SVGS = {
    rbc:    '<circle cx="0" cy="0" r="9.5" fill="#7f1d1d" stroke="#fca5a5" stroke-width="1.3"/><ellipse cx="0" cy="0" rx="5.5" ry="4.5" fill="#ef4444"/><ellipse cx="0" cy="0" rx="2.5" ry="1.8" fill="#991b1b"/>',
    bone:   '<circle cx="0" cy="0" r="9.5" fill="#1e293b" stroke="#e2e8f0" stroke-width="1.3"/><path d="M-4,-3 L4,3" stroke="#f8fafc" stroke-width="3" stroke-linecap="round"/><circle cx="-4.5" cy="-4.2" r="2" fill="#f8fafc"/><circle cx="-2.8" cy="-1.5" r="2" fill="#f8fafc"/><circle cx="4.5" cy="4.2" r="2" fill="#f8fafc"/><circle cx="2.8" cy="1.5" r="2" fill="#f8fafc"/>',
    vessel: '<circle cx="0" cy="0" r="9.5" fill="#450a0a" stroke="#fda4af" stroke-width="1.3"/><path d="M-5.5,2 C-2,-4 2,-4 5.5,2" fill="none" stroke="#f87171" stroke-width="3" stroke-linecap="round"/><path d="M-5.5,4.5 C-2,0 2,0 5.5,4.5" fill="none" stroke="#fb7185" stroke-width="1.4" stroke-linecap="round"/>',
    plt:    '<circle cx="0" cy="0" r="9.5" fill="#3b0764" stroke="#e9d5ff" stroke-width="1.3"/><polygon points="-4,-2 -1,-5 2,-1 -2,2" fill="#f472b6"/><polygon points="2,1 5,-1 4,4 0,4" fill="#c084fc"/><circle cx="-3" cy="4" r="1.6" fill="#fbcfe8"/>'
  };

  const KIDNEY_HORMONES = [
    { id: 'epo', name: 'EPO (Erythropoietin)', short: 'EPO', poke: 'Archen', num: '#0566', seg: 'pct', mapX: 306, mapY: 64, organ: 'rbc', organLabel: 'ไขกระดูก / เม็ดเลือดแดง (RBC)',
      cell: 'Peritubular Interstitial Cell (ข้าง PCT)', role: 'กระตุ้นไขกระดูกสร้างเม็ดเลือดแดง (RBC ↑)', deficit: 'ขาดใน CKD → Normocytic Anemia (ซีดเรื้อรัง)' },
    { id: 'calcitriol', name: 'Calcitriol (Active Vit D)', short: 'Calcitriol', poke: 'Crustle', num: '#0558', seg: 'pct', mapX: 404, mapY: 164, organ: 'bone', organLabel: 'กระดูก & ลำไส้ (ดูด Ca²⁺/PO₄³⁻)',
      cell: 'PCT (เอนไซม์ 1α-hydroxylase)', role: 'เปลี่ยน 25(OH)D → 1,25(OH)₂D เพิ่มดูด Ca²⁺/PO₄³⁻ และเสริมกระดูก', deficit: 'ขาด 1α-hydroxylase ใน CKD → CKD-MBD กระดูกบางหักง่าย (ข้อ 78/9!)' },
    { id: 'pg', name: 'Prostaglandins (PGE₂/PGI₂)', short: 'PG (ขยายขาเข้า)', poke: 'Lilligant', num: '#0549', seg: 'glom', mapX: 60, mapY: 66, organ: 'vessel', organLabel: 'หลอดเลือด Afferent Arteriole',
      cell: 'Renal Medulla & Vascular Endothelium', role: 'ขยายหลอดเลือดขาเข้า Afferent Arteriole เพื่อรักษา GFR', deficit: 'โดน NSAIDs ยับยั้ง → Afferent หด → Prerenal AKI!' },
    { id: 'tpo', name: 'Thrombopoietin (TPO · ส่วนน้อย)', short: 'TPO (ส่วนน้อย)', poke: 'Petilil', num: '#0548', seg: 'pct', mapX: 244, mapY: 158, organ: 'plt', organLabel: 'ไขกระดูก / เกล็ดเลือด (Platelets)',
      cell: 'PCT (ส่วนน้อย — ตับสร้างเป็นหลัก!)', role: 'กระตุ้น Megakaryocyte สร้างเกล็ดเลือด (Platelets)', deficit: 'จุดสอบข้อ 74.1/79: สารจากไตที่สร้างเกล็ดเลือด = TPO (แต่ตับสร้างหลัก)' },
    { id: 'renin', name: 'Renin (จาก JGA)', short: 'Renin (JGA)', poke: 'Jirachi', num: '#0385', seg: 'glom', mapX: 72, mapY: 134, organ: 'vessel', organLabel: 'ระบบหลอดเลือด / RAAS',
      cell: 'JG Cells (ผนัง Afferent Arteriole)', role: 'ตัด Angiotensinogen → Ang I เริ่มวงจร RAAS กู้ความดัน BP', deficit: 'กระตุ้นเมื่อ BP ตก · NaCl ต่ำที่ Macula Densa · β₁ Sympathetic' }
  ];
  const KIDNEY_HORMONE_BY_ID = Object.fromEntries(KIDNEY_HORMONES.map(k => [k.id, k]));

  // Pale-yellow softly glowing Star SVG with target-organ mini-icon at bottom-left!
  function kidneyStarSVG(kh, cx, cy, scale, isDark, clickAttr) {
    const sc = scale || 0.96;
    const fill = isDark ? '#1a1a10' : '#fefce8';
    return `<g class="kn-kstar-glow" ${clickAttr || ''} transform="translate(${cx},${cy})">
      <path d="${STAR_PATH}" transform="scale(${sc})" fill="${fill}" stroke="#fef08a" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="0" cy="0" r="${15 * sc}" fill="#fef08a" opacity="${isDark ? 0.30 : 0.35}"/>
      <g transform="translate(${-13 * sc},${-13 * sc}) scale(${0.26 * sc})">${DRUG_ART[kh.id]}</g>
      <!-- Mini Target Organ Icon at Bottom-Left! -->
      <g transform="translate(${-18 * sc},${14 * sc}) scale(${0.92 * sc})">${TARGET_ORGAN_SVGS[kh.organ] || TARGET_ORGAN_SVGS.rbc}</g>
      <rect x="-38" y="${21 * sc}" width="76" height="14" rx="7" fill="${isDark ? '#422006' : '#fef9c3'}" stroke="#fef08a" stroke-width="1.2"/>
      <text x="0" y="${21 * sc + 10}" text-anchor="middle" font-size="8.5" font-weight="800" fill="${isDark ? '#fef9c3' : '#713f12'}">${kh.short}</text>
    </g>`;
  }

  const HORMONE_MONS = [
    { id: 'renin', name: 'Renin', poke: 'Jirachi', num: '#0385', color: '#eab308', bg: '#fef9c3', seg: 'glom',
      reason: 'ดาวขอพรสีทอง — ตัวจุดชนวนแรกของระบบ RAAS ที่ JGA!', where: 'หลั่งจาก JGA เมื่อ BP ตก / NaCl ต่ำ / β₁ กระตุ้น' },
    { id: 'ang2', name: 'Angiotensin II', poke: 'Rayquaza', num: '#0384', color: '#16a34a', bg: '#dcfce7', seg: 'glom',
      reason: 'มังกรเขียวมรกต (Weather Trio) — คุม RAAS ทั้งระบบ + หด Efferent + ดูด Na⁺ PCT!', where: 'Efferent Arteriole · PCT (NHE3) · กระตุ้น Aldosterone & ADH' },
    { id: 'aldo', name: 'Aldosterone', poke: 'Groudon', num: '#0383', color: '#dc2626', bg: '#fee2e2', seg: 'cd',
      reason: 'เจ้าแห่งแผ่นดิน/เกลือ (Weather Trio) — เก็บ Na⁺ เกลือเข้าตัว ขับ K⁺ & H⁺ ทิ้ง!', where: 'Collecting Duct (Principal ENaC/ROMK + α-IC)' },
    { id: 'adh', name: 'ADH (Vasopressin)', poke: 'Kyogre', num: '#0382', color: '#1d4ed8', bg: '#dbeafe', seg: 'cd',
      reason: 'เจ้าแห่งมหาสมุทร (Weather Trio) — เปิด AQP2 ดูดน้ำกลับเต็มที่!', where: 'Collecting Duct (V2 receptor → AQP2)' },
    { id: 'pth', name: 'PTH', poke: 'Absol', num: '#0359', color: '#475569', bg: '#f1f5f9', seg: 'dct',
      reason: 'สีขาวสง่าเหมือนกระดูก — ดึง Ca²⁺ กลับที่ DCT และไล่ PO₄³⁻ ที่ PCT!', where: 'DCT (+ TRPV5 ดูด Ca²⁺) · PCT (− NaPi ขับ PO₄³⁻)' },
    { id: 'anp', name: 'ANP / BNP', poke: 'Milotic', num: '#0350', color: '#0284c7', bg: '#e0f2fe', seg: 'glom',
      reason: 'สง่างามจากหัวใจ — คลาย Afferent เพิ่ม GFR + ต้าน ENaC ขับเกลือ/น้ำเวลาบวม!', where: 'Glomerulus (+ Afferent) · Collecting Duct (− ENaC)' }
  ];

  // 5 Unique Floating Rainbow-Aura Sensor Pokémon (Audino excluded: duplicate of endo-dm)
  const SENSOR_BODIES = {
    chingling: '<g transform="rotate(-24 146 72)"><rect x="116" y="48" width="66" height="24" rx="12" fill="#f43f5e"/><rect x="132" y="48" width="24" height="24" fill="#f8fafc"/><ellipse cx="182" cy="52" rx="12" ry="6" fill="#f43f5e" transform="rotate(-18 182 52)"/><ellipse cx="184" cy="60" rx="12" ry="6" fill="#f8fafc"/><ellipse cx="182" cy="68" rx="12" ry="6" fill="#f43f5e" transform="rotate(18 182 68)"/></g><g transform="rotate(24 146 116)"><rect x="118" y="96" width="68" height="24" rx="12" fill="#e11d48"/><rect x="134" y="96" width="24" height="24" fill="#f1f5f9"/><ellipse cx="186" cy="100" rx="12" ry="6" fill="#e11d48" transform="rotate(-18 186 100)"/><ellipse cx="188" cy="108" rx="12" ry="6" fill="#f8fafc"/><ellipse cx="186" cy="116" rx="12" ry="6" fill="#e11d48" transform="rotate(18 186 116)"/></g><circle cx="122" cy="98" r="11" fill="#eab308"/><ellipse cx="52" cy="128" rx="14" ry="8" fill="#facc15" transform="rotate(16 52 128)"/><ellipse cx="122" cy="144" rx="14" ry="8" fill="#eab308" transform="rotate(-14 122 144)"/><ellipse cx="82" cy="156" rx="13" ry="8" fill="#eab308"/><circle cx="94" cy="118" r="38" fill="#facc15"/><circle cx="88" cy="106" r="24" fill="#fef08a" opacity="0.55"/><ellipse cx="114" cy="130" rx="11" ry="7" fill="#334155" transform="rotate(-24 114 130)"/><ellipse cx="76" cy="120" rx="3.4" ry="5.5" fill="#1e293b"/><ellipse cx="98" cy="126" rx="3.4" ry="5.5" fill="#1e293b"/><circle cx="75" cy="118" r="1.2" fill="#fff"/><circle cx="97" cy="124" r="1.2" fill="#fff"/><path d="M82,132 Q87,136 92,133" fill="none" stroke="#854d0e" stroke-width="2.2" stroke-linecap="round"/>',
    vibrava: '<polygon points="150,74 166,44 176,66 160,84" fill="#15803d" stroke="#334155" stroke-width="3" stroke-linejoin="round"/><polygon points="126,64 128,34 146,52 138,72" fill="#22c55e" stroke="#334155" stroke-width="3" stroke-linejoin="round"/><polygon points="94,104 68,52 106,42 120,86" fill="#22c55e" stroke="#334155" stroke-width="3.2" stroke-linejoin="round"/><polygon points="118,108 158,64 192,78 154,118" fill="#16a34a" stroke="#334155" stroke-width="3.2" stroke-linejoin="round"/><path d="M74,126 Q116,120 156,78" fill="none" stroke="#fef08a" stroke-width="22" stroke-linecap="round"/><polygon points="96,108 74,64 108,56 118,96" fill="#4ade80" stroke="#334155" stroke-width="3" stroke-linejoin="round" opacity="0.92"/><polygon points="116,112 156,74 184,88 148,122" fill="#4ade80" stroke="#334155" stroke-width="3" stroke-linejoin="round" opacity="0.92"/><circle cx="96" cy="108" r="7" fill="#f8fafc"/><circle cx="114" cy="112" r="7" fill="#f8fafc"/><path d="M82,136 L74,154 L84,160 M108,136 L114,158 L126,158 M124,130 L138,150 L148,148" fill="none" stroke="#334155" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="64,122 32,116 62,130" fill="#fde047"/><polygon points="68,128 40,144 74,136" fill="#eab308"/><ellipse cx="78" cy="128" rx="22" ry="16" fill="#fef08a"/><circle cx="82" cy="128" r="10.5" fill="#22c55e"/><circle cx="84" cy="128" r="5.5" fill="#0f172a"/><circle cx="81" cy="125" r="2.2" fill="#fff"/>',
    luvdisc: '<path d="M46,112 C46,102 106,42 138,52 C164,60 166,94 146,112 C166,130 164,164 138,172 C106,182 46,122 46,112 Z" fill="#f472b6"/><path d="M62,102 C82,78 118,54 138,60 C150,64 152,82 142,96 C124,84 94,86 62,102 Z" fill="#fbcfe8" opacity="0.48"/><path d="M46,112 C50,98 68,90 84,96 C92,102 92,122 84,128 C68,134 50,126 46,112 Z" fill="#fce7f3"/><line x1="48" y1="112" x2="60" y2="112" stroke="#9d174d" stroke-width="2" stroke-linecap="round"/><ellipse cx="132" cy="112" rx="9" ry="12" fill="#fce7f3" opacity="0.88"/><ellipse cx="106" cy="108" rx="8.5" ry="11" fill="#0f172a"/><ellipse cx="105" cy="106" rx="3.4" ry="4.5" fill="#fff"/>',
    dustox: '<polygon points="104,110 24,62 34,116 58,144 96,142" fill="#4ade80"/><polygon points="24,62 36,68 44,114 34,116" fill="#16a34a"/><polygon points="118,110 194,82 178,132 144,150 116,140" fill="#22c55e"/><polygon points="194,82 182,90 168,130 178,132" fill="#15803d"/><ellipse cx="68" cy="102" rx="18" ry="8" fill="none" stroke="#ec4899" stroke-width="5.5" transform="rotate(14 68 102)"/><ellipse cx="76" cy="122" rx="9" ry="3.8" fill="#ec4899"/><ellipse cx="152" cy="116" rx="14" ry="6.5" fill="none" stroke="#ec4899" stroke-width="5" transform="rotate(-14 152 116)"/><ellipse cx="114" cy="114" rx="25" ry="38" fill="#c4b5fd" transform="rotate(24 114 114)"/><path d="M96,122 Q114,132 128,128 M92,134 Q108,144 122,140" fill="none" stroke="#8b5cf6" stroke-width="2.4" opacity="0.65"/><ellipse cx="122" cy="58" rx="8" ry="18" fill="#fde047" transform="rotate(-10 122 58)"/><ellipse cx="152" cy="74" rx="8" ry="17" fill="#facc15" transform="rotate(36 152 74)"/><ellipse cx="110" cy="108" rx="10" ry="13" fill="#fde047" transform="rotate(16 110 108)"/><circle cx="107" cy="104" r="2.6" fill="#0f172a"/><circle cx="114" cy="110" r="2.6" fill="#0f172a"/><circle cx="105" cy="113" r="2.4" fill="#0f172a"/><ellipse cx="136" cy="118" rx="9" ry="11" fill="#facc15" transform="rotate(18 136 118)"/><circle cx="134" cy="115" r="2.4" fill="#0f172a"/><circle cx="140" cy="120" r="2.4" fill="#0f172a"/><path d="M116,124 Q122,132 130,126" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/><circle cx="98" cy="136" r="7" fill="#f43f5e"/><circle cx="126" cy="146" r="7" fill="#f43f5e"/>',
    roselia: '<polygon points="110,32 98,66 122,66" fill="#22c55e"/><polygon points="78,52 94,78 106,66" fill="#4ade80"/><polygon points="142,52 126,78 114,66" fill="#16a34a"/><path d="M96,112 Q74,126 62,112" fill="none" stroke="#bef264" stroke-width="5.5" stroke-linecap="round"/><path d="M124,112 Q146,126 158,112" fill="none" stroke="#bef264" stroke-width="5.5" stroke-linecap="round"/><circle cx="52" cy="104" r="20" fill="#f43f5e"/><circle cx="44" cy="96" r="11" fill="#fb7185"/><circle cx="58" cy="108" r="10" fill="#e11d48"/><circle cx="168" cy="102" r="21" fill="#0ea5e9"/><circle cx="176" cy="96" r="11" fill="#38bdf8"/><circle cx="164" cy="108" r="11" fill="#0284c7"/><ellipse cx="110" cy="144" rx="22" ry="30" fill="#d9f99d"/><path d="M88,120 Q110,114 132,120 Q122,162 110,174 Q94,160 88,120 Z" fill="#22c55e"/><polygon points="110,118 103,146 117,146" fill="#fef08a"/><polygon points="88,116 110,110 104,124" fill="#16a34a"/><polygon points="132,116 110,110 116,124" fill="#16a34a"/><circle cx="110" cy="86" r="23" fill="#d9f99d"/><path d="M88,78 Q110,58 132,78 L122,86 L110,74 L98,86 Z" fill="#22c55e"/><path d="M95,92 Q100,96 105,92 M115,92 Q120,96 125,92" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round"/><path d="M106,100 Q110,103 114,100" fill="none" stroke="#4d7c0f" stroke-width="1.8" stroke-linecap="round"/>'
  };

  const SENSORS = [
    {
      id: 'chingling', poke: 'Chingling', num: '#0433', name: 'Macula Densa (Chemoreceptor)', short: 'Macula Densa',
      primarySeg: 'tal', mapX: 590, mapY: 112,
      site: 'ปลาย TAL / ต้น DCT ที่ชิดกับ Glomerulus (JGA)',
      detects: 'ตรวจจับ NaCl ↓ ในน้ำปัสสาวะที่ไหลผ่าน (ผ่าน NKCC2) — กระดิ่งสั่นเตือนเมื่อเกลือมาถึงน้อย',
      hormones: [
        { name: 'Renin (Jirachi)', role: 'หลั่ง Prostaglandin → กระตุ้น JGA หลั่ง Renin เปิดระบบ RAAS' },
        { name: 'Angiotensin II (Rayquaza)', role: 'หด Efferent เพื่อคง GFR + กระตุ้น Aldosterone เก็บเกลือ' }
      ],
      effect: 'เพิ่มการหลั่ง Renin + คลาย Afferent (Tubuloglomerular Feedback) ให้เลือดเข้าไตมากขึ้น',
      clinical: 'Loop Diuretic (Furosemide) บล็อก NKCC2 ที่ Macula Densa ด้วย → หลอกให้ไตคิดว่า NaCl ต่ำ → Renin พุ่ง'
    },
    {
      id: 'vibrava', poke: 'Vibrava', num: '#0329', name: 'JG Cells (Renal Baroreceptor)', short: 'JG Baroreceptor',
      primarySeg: 'glom', mapX: 110, mapY: 162,
      site: 'ผนังหลอดเลือดขาเข้า Afferent Arteriole (JGA)',
      detects: 'ตรวจจับแรงยืด/ความดันเลือดขาเข้าตก (BP ↓) และรับสัญญาณ Sympathetic (β₁)',
      hormones: [
        { name: 'Renin (Jirachi)', role: 'หลั่ง Renin เข้ากระแสเลือดทันทีเพื่อเปลี่ยน Angiotensinogen → Ang I' },
        { name: 'Aldosterone (Groudon)', role: 'ปลายทาง RAAS: เก็บ Na⁺ เข้าเลือดดึงความดันขึ้น' }
      ],
      effect: 'เปิดระบบ RAAS เต็มรูปแบบเพื่อกู้ความดันเลือด (BP ↑) และคง GFR',
      clinical: 'Renal Artery Stenosis (หลอดเลือดไตตีบ) → Vibrava เข้าใจว่า BP ตกตลอด → Secondary Hyperaldosteronism + HTN'
    },
    {
      id: 'luvdisc', poke: 'Luvdisc', num: '#0370', name: 'Atrial Stretch Receptor (หัวใจ)', short: 'Atrial Stretch',
      primarySeg: 'glom', mapX: 196, mapY: 54,
      site: 'หัวใจห้องบนขวา (Atrium) → ส่งสัญญาณตรงมาที่ Glomerulus & CD',
      detects: 'ตรวจจับผนังหัวใจถูกยืดจากภาวะน้ำเกิน / Volume Overload (Stretch ↑)',
      hormones: [
        { name: 'ANP / BNP (Milotic)', role: 'หลั่งจากหัวใจเพื่อต้าน RAAS และเร่งขับเกลือ + น้ำทิ้ง' }
      ],
      effect: 'คลาย Afferent เพิ่ม GFR + ยับยั้ง ENaC ที่ CD + กดการหลั่ง Renin & Aldosterone',
      clinical: 'ใน Heart Failure ค่า BNP/NT-proBNP พุ่งสูงเพราะผนังหัวใจถูกยืดหนัก'
    },
    {
      id: 'dustox', poke: 'Dustox', num: '#0269', name: 'Peritubular O₂ Sensor (Hypoxia)', short: 'Peritubular O₂',
      primarySeg: 'pct', mapX: 342, mapY: 164,
      site: 'Peritubular Interstitial Cells ข้าง PCT (Renal Cortex)',
      detects: 'ตรวจจับภาวะขาดออกซิเจน (Hypoxia / O₂ ↓ / ซีด) ผ่านกลไก HIF-2α',
      hormones: [
        { name: 'Erythropoietin (EPO)', role: 'ส่งสัญญาณไปไขกระดูกให้เร่งสร้างเม็ดเลือดแดง (RBC ↑)' }
      ],
      effect: 'เพิ่มการสร้างเม็ดเลือดแดงเพื่อนำออกซิเจนกลับมาเลี้ยงไตและร่างกาย',
      clinical: 'ใน CKD เซลล์นี้ถูกทำลาย → ขาด EPO → เกิด Normocytic Anemia (ต้องฉีด EPO ทดแทน)'
    },
    {
      id: 'roselia', poke: 'Roselia', num: '#0315', name: 'Osmoreceptor (ฟ้า) & CaSR (แดง)', short: 'Osm & CaSR',
      primarySeg: 'cd', mapX: 836, mapY: 228,
      site: 'Hypothalamus → CD (ดอกฟ้า) · Parathyroid & TAL Basolateral (ดอกแดง)',
      detects: 'ถือ 2 ดอก: ดอกฟ้าตรวจ Serum Osm ↑ (>285) · ดอกแดงตรวจ Serum Ca²⁺ เปลี่ยนแปลง',
      hormones: [
        { name: 'ADH (Kyogre)', role: 'ดอกฟ้า (Osm ↑) → หลั่ง ADH เปิด AQP2 ดูดน้ำที่ Collecting Duct' },
        { name: 'PTH (Absol) & Calcitriol', role: 'ดอกแดง (Ca²⁺ ↓) → หลั่ง PTH ดูด Ca²⁺ ที่ DCT + สร้าง Vit D ที่ PCT' }
      ],
      effect: 'คุมสมดุลความเข้มข้นน้ำ (Osm) และระดับแคลเซียม (Ca²⁺) คู่กัน',
      clinical: 'ถ้า Ca²⁺ สูงเกิน → CaSR ที่ TAL สั่งหยุดดูด Ca²⁺ เพื่อขับทิ้ง · ถ้า Osm สูงแต่ขาด ADH = Central DI'
    }
  ];
  const SENSOR_BY_ID = Object.fromEntries(SENSORS.map(s => [s.id, s]));
  const SEG_SENSORS = {
    glom: [{ id: 'vibrava', x: 425, y: 88 }, { id: 'luvdisc', x: 425, y: 245 }],
    pct:  [{ id: 'dustox',  x: 425, y: 245 }],
    tdl:  [],
    tal:  [{ id: 'chingling', x: 425, y: 84 }, { id: 'roselia', x: 425, y: 232 }],
    dct:  [{ id: 'chingling', x: 425, y: 84 }],
    cd:   [{ id: 'roselia', x: 425, y: 250 }, { id: 'luvdisc', x: 425, y: 84 }]
  };

  function renderSensorFloatingSVG(id, cx, cy, scale, isSelected, isDark, uidPrefix, clickAttr) {
    const s = SENSOR_BY_ID[id];
    if (!s) return '';
    const uid = (uidPrefix || 'rb') + '_' + id + '_' + Math.round(cx);
    const attr = clickAttr || `data-pick-sensor="${id}"`;
    return `<g class="kn-sensor-hit ${isSelected ? 'selected' : ''}" ${attr} transform="translate(${cx},${cy})">
      <defs>
        <radialGradient id="${uid}" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stop-color="#fef08a" stop-opacity="${isDark ? 0.65 : 0.72}"/>
          <stop offset="32%"  stop-color="#f472b6" stop-opacity="${isDark ? 0.45 : 0.48}"/>
          <stop offset="58%"  stop-color="#a855f7" stop-opacity="${isDark ? 0.34 : 0.36}"/>
          <stop offset="80%"  stop-color="#38bdf8" stop-opacity="${isDark ? 0.24 : 0.28}"/>
          <stop offset="100%" stop-color="#34d399" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <g class="kn-sensor-float">
        <circle cx="0" cy="0" r="${56 * scale}" fill="url(#${uid})"/>
        <circle cx="0" cy="0" r="${40 * scale}" fill="url(#${uid})" opacity="0.72"/>
        <g pointer-events="none">
          <path class="kn-tw-1" transform="translate(${-36 * scale},${-26 * scale}) scale(${0.62 * scale})" d="M0,-10 L2.8,-2.8 L10,0 L2.8,2.8 L0,10 L-2.8,2.8 L-10,0 L-2.8,-2.8 Z" fill="#fef08a"/>
          <path class="kn-tw-2" transform="translate(${34 * scale},${-22 * scale}) scale(${0.55 * scale})" d="M0,-10 L2.8,-2.8 L10,0 L2.8,2.8 L0,10 L-2.8,2.8 L-10,0 L-2.8,-2.8 Z" fill="#f9a8d4"/>
          <path class="kn-tw-3" transform="translate(${38 * scale},${20 * scale}) scale(${0.60 * scale})" d="M0,-10 L2.8,-2.8 L10,0 L2.8,2.8 L0,10 L-2.8,2.8 L-10,0 L-2.8,-2.8 Z" fill="#7dd3fc"/>
          <path class="kn-tw-2" transform="translate(${-32 * scale},${22 * scale}) scale(${0.50 * scale})" d="M0,-10 L2.8,-2.8 L10,0 L2.8,2.8 L0,10 L-2.8,2.8 L-10,0 L-2.8,-2.8 Z" fill="#6ee7b7"/>
          <circle class="kn-tw-1" cx="${4 * scale}" cy="${-38 * scale}" r="${2.4 * scale}" fill="#ffffff"/>
          <circle class="kn-tw-3" cx="${-42 * scale}" cy="${-2 * scale}" r="${2.0 * scale}" fill="#fde047"/>
        </g>
        <g transform="translate(${-46 * scale},${-46 * scale}) scale(${0.42 * scale})">${SENSOR_BODIES[id]}</g>
      </g>
      <rect x="-46" y="${35 * scale}" width="92" height="16" rx="8" fill="${isSelected ? '#f59e0b' : (isDark ? 'rgba(9,13,22,0.88)' : 'rgba(15,23,42,0.88)')}" stroke="${isSelected ? '#fef08a' : 'rgba(255,255,255,0.28)'}" stroke-width="1.2"/>
      <text x="0" y="${35 * scale + 11}" text-anchor="middle" font-size="9" font-weight="800" fill="${isSelected ? '#0f172a' : '#ffffff'}">${s.short}</text>
    </g>`;
  }

  function ionCircleSVG(ionId, cx, cy, isDark) {
    const m = ION_MONS[ionId];
    if (!m) return '';
    const r = 17;
    const discBg = isDark ? '#090d16' : '#ffffff';
    const halo = isDark
      ? `<circle cx="0" cy="0" r="${r - 2}" fill="${m.color}" opacity="0.25"/><circle cx="0" cy="0" r="${r - 4.5}" fill="none" stroke="${m.color}" stroke-opacity="0.45" stroke-width="0.9"/>`
      : '';
    return `<g transform="translate(${cx},${cy})">
      <circle cx="0" cy="0" r="${r}" fill="${discBg}" stroke="${m.color}" stroke-width="2"/>
      ${halo}
      <g transform="translate(-15,-15) scale(0.30)">${m.inner}</g>
      <rect x="-18" y="12" width="36" height="13" rx="6.5" fill="${m.color}"/>
      <text x="0" y="21.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">${m.symbol}</text>
    </g>`;
  }

  const HEART_PATH = 'M 0,21 C -2,20 -25,6 -25,-8 C -25,-20 -13,-25 -4,-18 C -1.5,-16 0,-13 0,-12 C 0,-13 1.5,-16 4,-18 C 13,-25 25,-20 25,-8 C 25,6 2,20 0,21 Z';
  const STAR_PATH  = 'M 0,-26 L 7.6,-9.5 L 25.5,-7.6 L 12.2,4.4 L 15.8,22.2 L 0,13.2 L -15.8,22.2 L -12.2,4.4 L -25.5,-7.6 L -7.6,-9.5 Z';

  function drugHeartSVG(drug, cx, cy, isOn, isDark) {
    const isInh = drug.kind === 'inhibit';
    const isHor = !!drug.isHormone;
    const ring = isInh ? '#ef4444' : (isHor ? '#f59e0b' : '#10b981');
    const bg = isDark ? '#090d16' : (isOn ? (isInh ? '#fef2f2' : '#fefce8') : '#ffffff');
    const shapePath = isHor ? STAR_PATH : HEART_PATH;
    const halo = isDark
      ? `<circle cx="0" cy="${isHor ? 0 : -2}" r="15" fill="${ring}" opacity="${isOn ? 0.40 : 0.26}"/><path d="${shapePath}" transform="scale(0.82)" fill="none" stroke="${ring}" stroke-opacity="0.5" stroke-width="1"/>`
      : `<circle cx="0" cy="${isHor ? 0 : -2}" r="14" fill="${ring}" opacity="0.14"/>`;
    return `<g class="kn-drug-svg" data-drug-sim="${drug.id}" transform="translate(${cx},${cy})">
      ${isOn ? `<path d="${shapePath}" transform="scale(1.18)" fill="${ring}" opacity="0.28" class="kn-pulse"/>` : ''}
      <path d="${shapePath}" fill="${bg}" stroke="${ring}" stroke-width="${isOn ? 3.8 : 3}" stroke-linejoin="round"/>
      ${halo}
      <g transform="translate(-14,${isHor ? -14 : -18}) scale(0.28)">${DRUG_ART[drug.art] || DRUG_ART.furo}</g>
      <circle cx="17" cy="11" r="8" fill="${isInh ? '#ef4444' : '#10b981'}" stroke="${bg}" stroke-width="1.5"/>
      <text x="17" y="14.5" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff">${isInh ? '−' : '+'}</text>
      <rect x="-42" y="25" width="84" height="15" rx="7.5" fill="${isOn ? ring : (isDark ? '#1e293b' : '#0f172a')}"/>
      <text x="0" y="35.5" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">${drug.name}</text>
    </g>`;
  }

  function standaloneHeartIconSVG(drug, isDark, size) {
    const sz = size || 54;
    const isInh = drug.kind === 'inhibit';
    const isHor = !!drug.isHormone;
    const ring = isInh ? '#ef4444' : (isHor ? '#f59e0b' : '#10b981');
    const bg = isDark ? '#090d16' : (isInh ? '#fef2f2' : (isHor ? '#fefce8' : '#ecfdf5'));
    const shapePath = isHor ? STAR_PATH : HEART_PATH;
    const halo = isDark
      ? `<circle cx="0" cy="${isHor ? 0 : -2}" r="15" fill="${ring}" opacity="0.30"/><path d="${shapePath}" transform="scale(0.82)" fill="none" stroke="${ring}" stroke-opacity="0.5" stroke-width="1"/>`
      : `<circle cx="0" cy="${isHor ? 0 : -2}" r="14" fill="${ring}" opacity="0.14"/>`;
    return `<svg viewBox="-30 -30 60 60" width="${sz}" height="${sz}" style="width:${sz}px;height:${sz}px;min-width:${sz}px;min-height:${sz}px;display:block;flex-shrink:0">
      <path d="${shapePath}" fill="${bg}" stroke="${ring}" stroke-width="3" stroke-linejoin="round"/>
      ${halo}
      <g transform="translate(-14,${isHor ? -14 : -18}) scale(0.28)">${DRUG_ART[drug.art] || DRUG_ART.furo}</g>
      <circle cx="17" cy="11" r="8" fill="${isInh ? '#ef4444' : '#10b981'}" stroke="${bg}" stroke-width="1.5"/>
      <text x="17" y="14.5" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff">${isInh ? '−' : '+'}</text>
    </svg>`;
  }

  function patientPortraitSVG(artKey, accent) {
    const skins = {
      nephrotic: { face: '#f3e5dc', shade: '#e2cfc4', hair: '#475569', bg: '#e0f2fe' },
      agn:       { face: '#f5cfc0', shade: '#e5a996', hair: '#334155', bg: '#fee2e2' },
      aki:       { face: '#f3e4d8', shade: '#dec9b8', hair: '#3f3f46', bg: '#ffedd5' },
      ckd:       { face: '#dfd3b8', shade: '#c7b898', hair: '#94a3b8', bg: '#ede9fe' },
      electrolyte:{ face: '#e2e8f0', shade: '#cbd5e1', hair: '#334155', bg: '#fef3c7' },
      bartter:   { face: '#fde6d2', shade: '#f3cfa8', hair: '#7c2d12', bg: '#ffedd5' },
      gitelman:  { face: '#fde6d2', shade: '#f3cfa8', hair: '#0369a1', bg: '#e0f2fe' },
      fanconi:   { face: '#f3e5dc', shade: '#e2cfc4', hair: '#6d28d9', bg: '#ede9fe' },
      liddle:    { face: '#f5cfc0', shade: '#e5a996', hair: '#4c1d95', bg: '#f3e8ff' }
    };
    const s = skins[artKey] || skins.aki;
    let cues = '';
    if (artKey === 'nephrotic') {
      cues = `<ellipse cx="38" cy="49" rx="8" ry="4.2" fill="#d8c0b4"/><ellipse cx="62" cy="49" rx="8" ry="4.2" fill="#d8c0b4"/><ellipse cx="26" cy="56" rx="7" ry="9" fill="${s.face}"/><ellipse cx="74" cy="56" rx="7" ry="9" fill="${s.face}"/>`;
    } else if (artKey === 'agn') {
      cues = '<ellipse cx="38" cy="49" rx="7" ry="3.2" fill="#d8a89a"/><ellipse cx="62" cy="49" rx="7" ry="3.2" fill="#d8a89a"/><circle cx="34" cy="57" r="6" fill="#ef4444" opacity="0.35"/><circle cx="66" cy="57" r="6" fill="#ef4444" opacity="0.35"/>';
    } else if (artKey === 'ckd') {
      cues = '<ellipse cx="38" cy="50" rx="6" ry="2.4" fill="#7c5a46" opacity="0.35"/><ellipse cx="62" cy="50" rx="6" ry="2.4" fill="#7c5a46" opacity="0.35"/>';
    } else if (artKey === 'electrolyte') {
      cues = '<path d="M12,84 L26,84 L31,70 L36,88 L42,60 L48,84 L88,84" fill="none" stroke="#ef4444" stroke-width="2" opacity="0.72"/>';
    }
    return `<svg viewBox="0 0 100 100" style="width:100%;height:100%;display:block">
      <rect width="100" height="100" fill="${s.bg}"/>
      <path d="M18,100 C18,78 32,72 50,72 C68,72 82,78 82,100 Z" fill="${accent}" opacity="0.24"/>
      <path d="M24,100 C24,82 36,77 50,77 C64,77 76,82 76,100 Z" fill="#ffffff" opacity="0.86"/>
      <path d="M50,82 C54,82 57,84.5 56,88.5 C55,92 53,94 50,94 C47.5,94 46.5,92 48.5,90 C49.5,89 49.5,87.5 48.5,86.5 C46.5,84.5 47.5,82 50,82 Z" fill="${accent}"/>
      <rect x="44" y="64" width="12" height="12" rx="4" fill="${s.shade}"/>
      <path d="M28,42 C28,22 72,22 72,42 L72,48 L28,48 Z" fill="${s.hair}"/>
      <ellipse cx="50" cy="50" rx="22" ry="24" fill="${s.face}"/>
      <path d="M50,26 A22,24 0 0 1 50,74 Z" fill="${s.shade}" opacity="0.28"/>
      <path d="M28,42 C32,26 68,26 72,42 C64,34 36,34 28,42 Z" fill="${s.hair}"/>
      ${cues}
      <circle cx="40" cy="47" r="2.4" fill="#1e293b"/><circle cx="60" cy="47" r="2.4" fill="#1e293b"/>
      <path d="M44,61 Q50,59 56,61" fill="none" stroke="#8a6357" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`;
  }

  // 2. SEGMENT DATA
  const SEGMENTS = {
    glom: {
      id: 'glom', name: '1. Glomerulus & Filtration Barrier', badge: 'กรองน้ำ · กั้น Wailord (Albumin)', osm: '300 mOsm',
      summary: 'เลือดเข้า Afferent (PG ขยาย) ผ่านด่านขนาด (Podocyte) + ประจุลบ (GBM) กั้นโปรตีน ออกทาง Efferent (Ang II หด)',
      lumenNote: 'Capillary (เลือดกรอง)', cellNote: 'GBM (−) & Podocyte',
      channels: [
        { id: 'afferent', wall: 'apical', y: 100, type: 'channel', name: 'Afferent Arteriole', sub: 'PG ขยาย → เลือดเข้า', dir: 'in', ions: ['h2o', 'na'] },
        { id: 'barrier', wall: 'apical', y: 220, type: 'para', name: 'Podocyte & GBM (−)', sub: 'กั้น Wailord (Albumin) ไว้', dir: 'in', ions: ['alb'] },
        { id: 'efferent', wall: 'baso', y: 160, type: 'channel', name: 'Efferent Arteriole', sub: 'Ang II หด → คง GFR', dir: 'out', ions: ['h2o'] }
      ],
      drugs: [
        { id: 'nsaid', name: 'NSAIDs', kind: 'inhibit', target: 'afferent', art: 'nsaid', x: 195, y: 74, pokedrugId: 'cns-nsaids',
          blood: 'หด Afferent → GFR ตกฮวบ (Triple Whammy)', urine: 'Urine output ↓ · FENa < 1%' },
        { id: 'anp_g', name: 'ANP (Milotic)', kind: 'enhance', isHormone: true, target: 'afferent', art: 'anp', x: 195, y: 152, pokedrugId: '', dbHash: '#/ch/b9',
          blood: 'คลาย Afferent → เพิ่ม GFR ขับน้ำ/เกลือเมื่อหัวใจบวม', urine: 'Natriuresis ↑ · ขับ Na⁺ & น้ำ' },
        { id: 'acei', name: 'ACEi / ARB', kind: 'inhibit', target: 'efferent', art: 'acei', x: 648, y: 122, pokedrugId: '', dbHash: '#/drugs/b9',
          blood: 'คลาย Efferent → Cr ขึ้นนิด (<30% OK) · K⁺ ↑', urine: 'ลด Proteinuria ปกป้องไตระยะยาว' },
        { id: 'ang2_g', name: 'Ang II (Rayquaza)', kind: 'enhance', isHormone: true, target: 'efferent', art: 'ang2', x: 648, y: 204, pokedrugId: '', dbHash: '#/ch/b9',
          blood: 'หด Efferent → รักษาแรงดันกรอง GFR ไว้เมื่อ BP ตก', urine: 'FF (Filtration Fraction) ↑' }
      ],
      patients: [
        { id: 'ren-nephrotic', dmId: 'ren-nephrotic', art: 'nephrotic', code: 'K1.3', title: 'Nephrotic Syndrome', sub: 'บวมทั้งตัว โปรตีนรั่ว >3.5 g', broken: 'Podocyte/GBM พัง → Wailord (Albumin) รั่วลงปัสสาวะ', accent: '#0284c7' },
        { id: 'ren-agn', dmId: 'ren-agn', art: 'agn', code: 'K1.4', title: 'Acute GN (PSGN)', sub: 'ฉี่สีโค้ก บวม ความดันสูง', broken: 'Immune complex อักเสบที่ Glomerulus → RBC cast', accent: '#dc2626' },
        { id: 'ren-aki', dmId: 'ren-aki', art: 'aki', code: 'K1.1', title: 'Prerenal AKI', sub: 'เลือดเข้าไตน้อย', broken: 'ขาดน้ำ / เจอ Triple Whammy → GFR ร่วง', accent: '#ea580c' }
      ],
      pearl: 'Triple Whammy = NSAID (หดขาเข้า) + ACEi/ARB (คลายขาออก) + Diuretic (น้ำน้อย) → ไตวายเฉียบพลัน'
    },
    pct: {
      id: 'pct', name: '2. Proximal Convoluted Tubule (PCT)', badge: 'ดูดทุกอย่างที่มีค่า (65%)', osm: '300 mOsm (Isosmotic)',
      summary: 'ดูด Na⁺/น้ำ 65%, Glucose 100% (SGLT2), HCO₃⁻ 80% (NHE3 + CA) และ PO₄³⁻ (NaPi)',
      lumenNote: 'Lumen (300 mOsm)', cellNote: 'PCT Cell (Brush Border)',
      channels: [
        { id: 'sglt2', wall: 'apical', y: 85, type: 'symport', name: 'SGLT2', sub: 'Na⁺ + Glucose (90%)', dir: 'in', ions: ['na', 'glu'] },
        { id: 'nhe3', wall: 'apical', y: 175, type: 'antiport', name: 'NHE3 + CA', sub: 'Na⁺ เข้า ↔ H⁺ ออก (ดูด HCO₃⁻)', dir: 'anti', ions: ['na', 'h', 'hco3'] },
        { id: 'napi', wall: 'apical', y: 265, type: 'symport', name: 'NaPi', sub: 'Na⁺ + PO₄³⁻', dir: 'in', ions: ['na', 'po4'] },
        { id: 'glut2', wall: 'baso', y: 95, type: 'channel', name: 'GLUT2', sub: 'Glucose ออกเลือด', dir: 'out', ions: ['glu'] },
        { id: 'nak_pct', wall: 'baso', y: 185, type: 'atpase', name: 'Na⁺/K⁺-ATPase', sub: 'ปั๊ม 3Na⁺ ออกเลือด', dir: 'anti', ions: ['na', 'k'] },
        { id: 'nbc', wall: 'baso', y: 270, type: 'symport', name: 'NBCe1', sub: 'Na⁺ + 3HCO₃⁻ ออกเลือด', dir: 'out', ions: ['hco3'] }
      ],
      drugs: [
        { id: 'sglt2i', name: 'SGLT2i', kind: 'inhibit', target: 'sglt2', art: 'sglt2', x: 195, y: 55, pokedrugId: 'endo-dm',
          blood: 'ลดน้ำตาล · ดีต่อหัวใจ/ไต · ระวัง Euglycemic DKA', urine: 'Glucosuria ทั้งที่น้ำตาลเลือดปกติ · ระวังเชื้อรา' },
        { id: 'acetaz', name: 'Acetazolamide', kind: 'inhibit', target: 'nhe3', art: 'acetaz', x: 195, y: 146, pokedrugId: 'eye-glaucoma',
          blood: 'HCO₃⁻ ↓ (NAGMA) · K⁺ ↓ (= Proximal RTA)', urine: 'Urine HCO₃⁻ ↑ (ปัสสาวะด่าง pH ↑)' },
        { id: 'ang2_pct', name: 'Ang II (Rayquaza)', kind: 'enhance', isHormone: true, target: 'nhe3', art: 'ang2', x: 382, y: 112, pokedrugId: '', dbHash: '#/ch/b9',
          blood: 'กระตุ้น NHE3 ดูด Na⁺ + HCO₃⁻ กลับ (Contraction alkalosis)', urine: 'เก็บเกลือและด่างกลับเข้าเลือด' },
        { id: 'pth_pct', name: 'PTH (Absol)', kind: 'inhibit', isHormone: true, target: 'napi', art: 'pth', x: 195, y: 262, pokedrugId: '', dbHash: '#/ch/b9',
          blood: 'Serum PO₄³⁻ ↓ (ขับฟอสเฟตทิ้ง)', urine: 'Phosphaturia ↑' }
      ],
      patients: [
        { id: 'fanconi', dmId: 'ren-electrolyte', art: 'fanconi', code: 'B9-05', title: 'Fanconi / Proximal RTA-2', sub: 'PCT พังทั้งแผง', broken: 'รั่ว Glucose, PO₄³⁻, Amino acid, HCO₃⁻ → NAGMA + HypoK', accent: '#7c3aed' },
        { id: 'ren-aki', dmId: 'ren-aki', art: 'aki', code: 'K1.1', title: 'Intrinsic AKI (ATN)', sub: 'ท่อไตขาดเลือดตาย', broken: 'เซลล์ PCT หลุดลอก → Muddy brown cast · FENa > 2%', accent: '#ea580c' }
      ],
      pearl: 'Glucosuria ทั้งที่น้ำตาลเลือดปกติ = Fanconi syndrome หรือยา SGLT2i · ส่วน Acetazolamide = Proximal RTA ที่เราสร้างเอง'
    },
    tdl: {
      id: 'tdl', name: '3. Thin Descending Limb (TDL)', badge: 'ปล่อยน้ำออกอย่างเดียว (AQP1)', osm: '300 → 1,200 mOsm',
      summary: 'ผนังมี AQP1 ให้น้ำ (Mudkip) ไหลออกสู่ Medulla ที่เค็มจัด เกลือผ่านไม่ได้ → ปัสสาวะเข้มสุด 1,200 mOsm',
      lumenNote: 'Lumen (เข้มขึ้นเรื่อยๆ)', cellNote: 'Thin Epithelium (AQP1)',
      channels: [
        { id: 'aqp1', wall: 'apical', y: 155, type: 'channel', name: 'Aquaporin-1 (AQP1)', sub: 'H₂O ซึมออกอย่างเดียว', dir: 'in', ions: ['h2o'] },
        { id: 'aqp1_b', wall: 'baso', y: 155, type: 'channel', name: 'Medulla Interstitium', sub: 'เข้าสู่ Vasa Recta', dir: 'out', ions: ['h2o'] }
      ],
      drugs: [
        { id: 'mannitol', name: 'Mannitol', kind: 'inhibit', target: 'aqp1', art: 'mannitol', x: 195, y: 120, pokedrugId: '',
          blood: 'ดึงน้ำเข้า ECF ก่อนขับ (ห้ามใน HF / Pulmonary edema)', urine: 'Osmotic diuresis · ลด ICP/IOP' }
      ],
      patients: [
        { id: 'ren-electrolyte', dmId: 'ren-electrolyte', art: 'electrolyte', code: 'K1.5', title: 'Translocational HypoNa', sub: 'Na⁺ ต่ำปลอมจาก Osmole', broken: 'Mannitol หรือน้ำตาลสูงดึงน้ำจากเซลล์ออก ECF', accent: '#0284c7' }
      ],
      pearl: 'จำคู่กัน: ขาลง = น้ำออก (300→1200) · ขาขึ้น TAL = เกลือออก น้ำไม่ออก (1200→100)'
    },
    tal: {
      id: 'tal', name: '4. Thick Ascending Limb (TAL)', badge: 'ไม่ให้น้ำผ่าน · Lumen (+)', osm: '600 → 200 mOsm',
      summary: 'NKCC2 ดูด Na⁺/K⁺/2Cl⁻ → K⁺ ซึมกลับทาง ROMK → Lumen เป็นประจุบวก (+) ดัน Ca²⁺ & Mg²⁺ ลอดซอกเซลล์',
      lumenNote: 'Lumen (+) บวก', cellNote: 'TAL Cell (กันน้ำ)',
      channels: [
        { id: 'nkcc2', wall: 'apical', y: 100, type: 'symport', name: 'NKCC2', sub: 'Na⁺ · K⁺ · 2Cl⁻', dir: 'in', ions: ['na', 'k', 'cl'] },
        { id: 'romk_tal', wall: 'apical', y: 205, type: 'channel', name: 'ROMK', sub: 'K⁺ ซึมกลับ (+)', dir: 'out', ions: ['k'] },
        { id: 'nak_tal', wall: 'baso', y: 120, type: 'atpase', name: 'Na⁺/K⁺-ATPase', sub: '3Na⁺ ออก · 2K⁺ เข้า', dir: 'anti', ions: ['na', 'k'] },
        { id: 'clckb', wall: 'baso', y: 215, type: 'channel', name: 'ClC-Kb', sub: 'Cl⁻ เข้าเลือด', dir: 'out', ions: ['cl'] },
        { id: 'claudin', wall: 'para', y: 315, type: 'para', name: 'Claudin-16/19 (Paracellular)', sub: 'ประจุ (+) ดัน Ca²⁺, Mg²⁺ ลอดซอกเซลล์', dir: 'in', ions: ['ca', 'mg'] }
      ],
      drugs: [
        { id: 'furo', name: 'Furosemide', kind: 'inhibit', target: 'nkcc2', art: 'furo', x: 205, y: 65, pokedrugId: '',
          blood: 'K⁺ ↓ · Met. Alkalosis · Ca²⁺ ↓ · Mg²⁺ ↓ · Ototoxic (หูดับ)', urine: 'Urine Ca²⁺ ↑ (ใช้ลด HyperCa) · ทำปัสสาวะเข้มไม่ได้ (Max Osm ↓)' }
      ],
      patients: [
        { id: 'bartter', dmId: 'ren-electrolyte', art: 'bartter', code: 'B9-05', title: 'Bartter Syndrome', sub: 'เหมือนกิน Furosemide ตลอดชีวิต', broken: 'NKCC2/ROMK พัง → HypoK, Met.Alk, Urine Ca²⁺ สูง, Concentrate ไม่ได้', accent: '#f97316' },
        { id: 'ren-ckd', dmId: 'ren-ckd', art: 'ckd', code: 'K1.2', title: 'CKD + Fluid Overload + HyperK', sub: 'ไตวายเรื้อรัง บวม K⁺ สูง', broken: 'เลือก Furosemide ขับน้ำ & K⁺ (ห้าม K-sparing)', accent: '#7c3aed' }
      ],
      pearl: 'Loops Lose Calcium: บล็อก NKCC2 → K ไม่ recycle → Lumen ไม่บวก → Ca²⁺ & Mg²⁺ ลอดซอกไม่ได้เลยรั่วทิ้ง'
    },
    dct: {
      id: 'dct', name: '5. Early Distal Convoluted Tubule (DCT)', badge: 'ปัสสาวะจางที่สุด (100 mOsm)', osm: '100 mOsm (Diluting)',
      summary: 'NCC ดูด NaCl ต่อโดยไม่มีน้ำตาม + ดูด Ca²⁺ ผ่าน TRPV5 ตาม PTH (Thiazide บล็อก NCC → ดัน Ca²⁺ เข้าเลือดเพิ่ม)',
      lumenNote: 'Lumen (100 จางสุด)', cellNote: 'Early DCT Cell (กันน้ำ)',
      channels: [
        { id: 'ncc', wall: 'apical', y: 110, type: 'symport', name: 'NCC', sub: 'Na⁺ + Cl⁻ (ไม่มีน้ำตาม)', dir: 'in', ions: ['na', 'cl'] },
        { id: 'trpv5', wall: 'apical', y: 230, type: 'channel', name: 'TRPV5', sub: 'Ca²⁺ เข้า (ตาม PTH)', dir: 'in', ions: ['ca'] },
        { id: 'nak_dct', wall: 'baso', y: 110, type: 'atpase', name: 'Na⁺/K⁺-ATPase', sub: 'ปั๊ม Na⁺ ออกเลือด', dir: 'anti', ions: ['na', 'k'] },
        { id: 'ncx', wall: 'baso', y: 230, type: 'antiport', name: 'NCX (Na⁺/Ca²⁺)', sub: 'Na⁺ เข้า ↔ Ca²⁺ ออกเลือด', dir: 'anti', ions: ['na', 'ca'] }
      ],
      drugs: [
        { id: 'thiazide', name: 'HCTZ (Thiazide)', kind: 'inhibit', target: 'ncc', art: 'thiazide', x: 200, y: 78, pokedrugId: '', dbHash: '#/drugs/b9',
          blood: 'Ca²⁺ ↑ (ห้ามให้ใน HyperCa) · K⁺ ↓ · Na⁺ ↓ · Urate/Sugar ↑', urine: 'Urine Ca²⁺ ↓ (ป้องกันนิ่วแคลเซียม + รักษา NDI)' },
        { id: 'pth_dct', name: 'PTH (Absol)', kind: 'enhance', isHormone: true, target: 'trpv5', art: 'pth', x: 200, y: 225, pokedrugId: '', dbHash: '#/ch/b9',
          blood: 'Serum Ca²⁺ ↑ (กระตุ้น TRPV5 ดูดแคลเซียม)', urine: 'Urine Ca²⁺ ↓' }
      ],
      patients: [
        { id: 'gitelman', dmId: 'ren-electrolyte', art: 'gitelman', code: 'B9-05', title: 'Gitelman Syndrome', sub: 'เหมือนกิน Thiazide ตลอดชีวิต', broken: 'NCC พัง → HypoK, Met.Alk, Urine Ca²⁺ ต่ำ, Mg²⁺ ต่ำชัด', accent: '#0ea5e9' },
        { id: 'ren-electrolyte', dmId: 'ren-electrolyte', art: 'electrolyte', code: 'K1.5', title: 'Thiazide Hyponatremia', sub: 'Na⁺ ต่ำในผู้สูงอายุ', broken: 'บล็อกการเจือจางปัสสาวะที่ DCT → เสี่ยง Na⁺ ตก', accent: '#0284c7' }
      ],
      pearl: 'ทำไม Thiazide ทำ Ca²⁺ สูง? บล็อก NCC → Na⁺ ในเซลล์ต่ำ → NCX ด้านเลือดเลยดูด Na⁺ เข้าแลก Ca²⁺ ออกเลือดได้แรงขึ้น'
    },
    cd: {
      id: 'cd', name: '6. Collecting Duct (Principal & α-IC)', badge: 'ปรับละเอียดด้วย Aldosterone & ADH', osm: '50 – 1,200 (ตาม ADH)',
      summary: 'Principal cell ดูด Na⁺ (ENaC) ขับ K⁺ (ROMK) ดูดน้ำ (AQP2) · α-IC ขับกรด H⁺ (H⁺-ATPase) และสร้าง HCO₃⁻ ใหม่',
      lumenNote: 'Lumen (Lumen − ลบ)', cellNote: 'Principal + α-IC Cell',
      channels: [
        { id: 'enac', wall: 'apical', y: 85, type: 'channel', name: 'ENaC', sub: 'Na⁺ เข้า → Lumen ลบ', dir: 'in', ions: ['na'] },
        { id: 'romk_cd', wall: 'apical', y: 170, type: 'channel', name: 'ROMK', sub: 'ขับ K⁺ ออก (ตาม Aldo)', dir: 'out', ions: ['k'] },
        { id: 'aqp2', wall: 'apical', y: 255, type: 'channel', name: 'AQP2', sub: 'H₂O เข้า (ตาม ADH)', dir: 'in', ions: ['h2o'] },
        { id: 'nak_cd', wall: 'baso', y: 105, type: 'atpase', name: 'Na⁺/K⁺-ATPase', sub: 'Aldosterone กระตุ้น', dir: 'anti', ions: ['na', 'k'] },
        { id: 'hatpase', wall: 'baso', y: 225, type: 'atpase', name: 'α-IC: H⁺-ATPase / AE1', sub: 'ขับ H⁺ · ส่ง HCO₃⁻ เข้าเลือด', dir: 'out', ions: ['h', 'hco3'] }
      ],
      drugs: [
        { id: 'amil', name: 'Amil / TMP', kind: 'inhibit', target: 'enac', art: 'amil', x: 195, y: 58, pokedrugId: 'tmpsmx',
          blood: 'K⁺ ↑ (HyperK — ระวัง TMP-SMX)', urine: 'รักษา Liddle & Lithium NDI' },
        { id: 'anp_cd', name: 'ANP (Milotic)', kind: 'inhibit', isHormone: true, target: 'enac', art: 'anp', x: 195, y: 138, pokedrugId: '', dbHash: '#/ch/b9',
          blood: 'ยับยั้ง ENaC ขับ Na⁺/น้ำทิ้ง ลดความดันและอาการบวม', urine: 'Natriuresis ↑' },
        { id: 'spiro', name: 'Spironolactone', kind: 'inhibit', target: 'nak_cd', art: 'spiro', x: 648, y: 66, pokedrugId: '', dbHash: '#/drugs/b9',
          blood: 'K⁺ ↑ · Met.Acidosis · Gynecomastia', urine: 'ออกฤทธิ์จากด้านเลือด (HFrEF, Ascites)' },
        { id: 'aldo_cd', name: 'Aldo (Groudon)', kind: 'enhance', isHormone: true, target: 'nak_cd', art: 'aldo', x: 648, y: 146, pokedrugId: '', dbHash: '#/ch/b9',
          blood: 'เก็บ Na⁺ (BP ↑) · ขับ K⁺ (HypoK) · ขับ H⁺ (Met.Alk)', urine: 'Urine K⁺ ↑ · Urine Na⁺ ↓' },
        { id: 'adh', name: 'ADH (Kyogre)', kind: 'enhance', isHormone: true, target: 'aqp2', art: 'adh', x: 195, y: 255, pokedrugId: '', dbHash: '#/drugs/b9',
          blood: 'Serum Osm ↓ (มากเกิน = SIADH → HypoNa)', urine: 'เปิด AQP2 · Urine Osm ↑ เข้มข้น' }
      ],
      patients: [
        { id: 'ren-electrolyte', dmId: 'ren-electrolyte', art: 'electrolyte', code: 'K1.5', title: 'Hyperkalemia · SIADH / DI', sub: 'ภาวะฉุกเฉินเกลือแร่', broken: 'ขาด Aldo/ได้ K-sparing → HyperK · หรือ ADH พัง/Lithium → DI', accent: '#dc2626' },
        { id: 'liddle', dmId: 'ren-electrolyte', art: 'liddle', code: 'B9-05', title: 'Liddle Syndrome / RTA-1', sub: 'ENaC เปิดค้าง / H⁺-ATPase พัง', broken: 'Liddle: HTN + HypoK + Renin/Aldo ต่ำ · RTA-1: Urine pH > 5.5 + นิ่ว', accent: '#8b5cf6' }
      ],
      pearl: 'Spironolactone เข้าจากด้านเลือด (Basolateral) มาจับ MR ในเซลล์ ไม่ต้องรอถูกกรอง · ส่วน TMP-SMX แอบบล็อก ENaC ทำ HyperK'
    }
  };

  const RAAS_DRUGS = [
    { id: 'none', name: 'ปกติ (ไม่มียา)', cut: '', info: 'ภาวะปกติเมื่อความดันตก / Na⁺ ต่ำที่ Macula densa / Sympathetic (β₁) กระตุ้น → JGA หลั่ง Renin → Ang II ทำ 6 อย่าง: หดหลอดเลือด, หด Efferent, ดูด Na⁺ ที่ PCT, กระตุ้น Aldosterone, หลั่ง ADH และกระหายน้ำ' },
    { id: 'bb', name: 'β-blocker (ตัด Renin)', cut: 'renin', info: 'บล็อก β₁ ที่ JGA → ลดการหลั่ง Renin ตั้งแต่ต้นน้ำ (ลดความดัน + ลดหัวใจทำงาน)' },
    { id: 'acei', name: 'ACEi (ตัด ACE)', cut: 'ace', info: 'บล็อกเอนไซม์ ACE ที่ปอด → Ang I ไม่เป็น Ang II (ขยาย Efferent, ลด Proteinuria, K⁺ สูง) + สะสม Bradykinin → ไอแห้ง / Angioedema' },
    { id: 'arb', name: 'ARB (ตัด AT₁)', cut: 'at1', info: 'บล็อก AT₁ receptor โดยตรง → ได้ผลดีเหมือน ACEi (คลาย Efferent, ลด Proteinuria) แต่ไม่ยุ่งกับ Bradykinin → ไม่ไอแห้ง' },
    { id: 'spiro', name: 'Spironolactone (ตัด Aldo)', cut: 'aldo', info: 'บล็อก Aldosterone receptor (MR) ที่ Collecting Duct → ขับ Na⁺ เก็บ K⁺ (HyperK, Gynecomastia)' }
  ];

  const DY_CASES = [
    { id: 'normal', name: 'ปกติ (Baseline)', icfW: 240, ecfW: 120, osmH: 130, tag: 'Osm 300 · ICF 2/3 · ECF 1/3', why: 'ภาวะสมดุลปกติ: ICF (ในเซลล์) มีปริมาตรเป็น 2 เท่าของ ECF (นอกเซลล์) และความเข้มข้นเท่ากันที่ ~300 mOsm/L' },
    { id: 'diarrhea', name: 'ท้องเสีย (Isotonic Loss)', icfW: 240, ecfW: 78, osmH: 130, tag: 'ECF ↓ · ICF เท่าเดิม · Osm เท่าเดิม', why: 'เสียทั้งน้ำและเกลือเท่าๆ กัน → Osm ไม่เปลี่ยน → น้ำไม่ย้ายเข้าออกเซลล์ → เฉพาะกล่อง ECF หดแคบลง' },
    { id: 'siadh', name: 'SIADH / น้ำเกิน (Hypotonic Gain)', icfW: 285, ecfW: 152, osmH: 96, tag: 'ECF ↑ · ICF ↑ (เซลล์บวม) · Osm ↓', why: 'ได้น้ำเปล่าเกิน → ECF เจือจาง (Osm ตก) → น้ำไหลเข้าเซลล์ (ICF บวม → ระวังสมองบวม) กล่องทั้งคู่เตี้ยลงแต่กว้างขึ้น' },
    { id: 'di', name: 'DI / เสียน้ำ (Water Loss)', icfW: 196, ecfW: 96, osmH: 168, tag: 'ECF ↓ · ICF ↓ (เซลล์เหี่ยว) · Osm ↑', why: 'เสียน้ำเปล่าอย่างเดียว → ECF เข้มข้นขึ้น (Osm สูง) → ดึงน้ำออกจากเซลล์ → ทั้ง ICF & ECF แคบลงแต่กล่องสูงขึ้น' },
    { id: 'nacl', name: 'ได้ 3% NaCl (Hypertonic Gain)', icfW: 192, ecfW: 162, osmH: 168, tag: 'ECF ↑ · ICF ↓ (เซลล์เหี่ยว) · Osm ↑', why: 'เติมเกลือเข้มข้นเข้า ECF → Osm พุ่ง → ดึงน้ำจาก ICF มาเข้า ECF → ECF บวมกว้างขึ้น แต่ ICF แคบเหี่ยวลง' },
    { id: 'adrenal', name: 'Adrenal Insufficiency (เสียเกลือ)', icfW: 274, ecfW: 86, osmH: 102, tag: 'ECF ↓ · ICF ↑ · Osm ↓ (HypoNa)', why: 'ขาด Aldosterone → เสีย Na⁺ มากกว่าน้ำ → ECF จาง (Osm ต่ำ) → น้ำย้ายเข้า ICF ทำให้ ECF หดแต่ ICF บวม' }
  ];

  function getChStyle(type, isDark) {
    const light = {
      symport:  { fill: '#dcfce7', stroke: '#10b981', text: '#065f46' },
      antiport: { fill: '#ede9fe', stroke: '#8b5cf6', text: '#5b21b6' },
      channel:  { fill: '#e0f2fe', stroke: '#0ea5e9', text: '#075985' },
      atpase:   { fill: '#fef3c7', stroke: '#f59e0b', text: '#92400e' },
      para:     { fill: '#cffafe', stroke: '#06b6d4', text: '#155e75' }
    };
    const dark = {
      symport:  { fill: '#064e3b', stroke: '#34d399', text: '#a7f3d0' },
      antiport: { fill: '#3b0764', stroke: '#c084fc', text: '#e9d5ff' },
      channel:  { fill: '#0c4a6e', stroke: '#38bdf8', text: '#bae6fd' },
      atpase:   { fill: '#451a03', stroke: '#fbbf24', text: '#fde68a' },
      para:     { fill: '#164e63', stroke: '#22d3ee', text: '#a5f3fc' }
    };
    return (isDark ? dark : light)[type] || (isDark ? dark.channel : light.channel);
  }

  const GLOM_MACRO_BODIES = {
    // #0637 Volcarona — RBC (เม็ดเลือดแดง · สีแดงเพลิง!)
    volcarona: '<polygon points="106,108 32,34 52,92 84,116" fill="#dc2626"/><polygon points="114,108 188,34 168,92 136,116" fill="#ef4444"/><polygon points="104,114 22,102 58,136 96,128" fill="#f97316"/><polygon points="116,114 198,102 162,136 124,128" fill="#ea580c"/><polygon points="104,128 46,184 88,166 104,142" fill="#dc2626"/><polygon points="116,128 174,184 132,166 116,142" fill="#b91c1c"/><circle cx="58" cy="68" r="7" fill="#1e293b"/><circle cx="162" cy="68" r="7" fill="#1e293b"/><circle cx="52" cy="116" r="5.5" fill="#1e293b"/><circle cx="168" cy="116" r="5.5" fill="#1e293b"/><ellipse cx="110" cy="148" rx="22" ry="26" fill="#334155"/><path d="M84,132 Q110,152 136,132 Q128,162 110,168 Q92,162 84,132 Z" fill="#bae6fd" opacity="0.85"/><ellipse cx="110" cy="108" rx="26" ry="30" fill="#f8fafc"/><path d="M96,74 Q88,48 104,64 M124,74 Q132,48 116,64" fill="none" stroke="#ef4444" stroke-width="6.5" stroke-linecap="round"/><circle cx="110" cy="82" r="14" fill="#334155"/><circle cx="104" cy="84" r="3.4" fill="#38bdf8"/><circle cx="116" cy="84" r="3.4" fill="#38bdf8"/>',
    // #0599 Klink — WBC / Platelets (เฟืองคู่สีเงิน-ขาว!)
    klink: '<g transform="translate(80,86)"><circle r="34" fill="#cbd5e1"/><rect x="-7" y="-44" width="14" height="88" rx="4" fill="#e2e8f0"/><rect x="-44" y="-7" width="88" height="14" rx="4" fill="#e2e8f0"/><rect x="-7" y="-44" width="14" height="88" rx="4" fill="#e2e8f0" transform="rotate(60)"/><rect x="-7" y="-44" width="14" height="88" rx="4" fill="#e2e8f0" transform="rotate(-60)"/><circle r="23" fill="#64748b"/><circle r="10" fill="#0284c7"/><circle cx="-11" cy="-9" r="5" fill="#fff"/><circle cx="-11" cy="-9" r="2.2" fill="#0f172a"/><path d="M8,-10 h8 M12,-14 v8" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></g><g transform="translate(144,138)"><circle r="32" fill="#cbd5e1"/><rect x="-6.5" y="-41" width="13" height="82" rx="4" fill="#e2e8f0"/><rect x="-41" y="-6.5" width="82" height="13" rx="4" fill="#e2e8f0"/><rect x="-6.5" y="-41" width="13" height="82" rx="4" fill="#e2e8f0" transform="rotate(60)"/><rect x="-6.5" y="-41" width="13" height="82" rx="4" fill="#e2e8f0" transform="rotate(-60)"/><circle r="21" fill="#64748b"/><circle r="9.5" fill="#0ea5e9"/><circle cx="-10" cy="8" r="4.8" fill="#fff"/><circle cx="-10" cy="8" r="2" fill="#0f172a"/><path d="M6,-12 h8 M10,-16 v8" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></g>',
    // #0547 Whimsicott — Albumin (−) (ปุยฝ้ายขาวฟูเหมือนไข่ขาว/อัลบูมิน!)
    whimsicott: '<circle cx="110" cy="96" r="56" fill="#fef9c3"/><circle cx="64" cy="98" r="32" fill="#fef3c7"/><circle cx="156" cy="98" r="32" fill="#fef3c7"/><circle cx="84" cy="58" r="28" fill="#fef9c3"/><circle cx="136" cy="58" r="28" fill="#fef9c3"/><circle cx="72" cy="140" r="26" fill="#fef3c7"/><circle cx="148" cy="140" r="26" fill="#fef3c7"/><ellipse cx="110" cy="152" rx="24" ry="26" fill="#92400e"/><circle cx="110" cy="116" r="26" fill="#92400e"/><circle cx="78" cy="108" r="16" fill="#16a34a"/><circle cx="142" cy="108" r="16" fill="#15803d"/><circle cx="110" cy="94" r="22" fill="#fef9c3"/><ellipse cx="98" cy="116" rx="4" ry="7" fill="#f97316"/><ellipse cx="122" cy="116" rx="4" ry="7" fill="#f97316"/><path d="M100,126 Q110,136 120,126 Z" fill="#f43f5e"/><ellipse cx="110" cy="136" rx="18" ry="8" fill="#fef9c3"/>',
    // #0528 Swoobat — Large Globulin / IgG (ปีกใหญ่สีน้ำเงิน-ขาว!)
    swoobat: '<polygon points="88,100 22,42 36,118 76,124" fill="#475569"/><polygon points="132,100 198,42 184,118 144,124" fill="#334155"/><circle cx="110" cy="136" r="30" fill="#e0f2fe"/><circle cx="88" cy="138" r="16" fill="#bae6fd"/><circle cx="132" cy="138" r="16" fill="#bae6fd"/><circle cx="110" cy="98" r="28" fill="#0369a1"/><polygon points="110,48 94,78 126,78" fill="#0284c7"/><path d="M110,108 C108,107 96,98 96,90 C96,84 103,82 108,86 L110,88 L112,86 C117,82 124,84 124,90 C124,98 112,107 110,108 Z" fill="#f472b6"/><path d="M110,103 C109,102 101,96 101,91 C101,88 105,87 108,89 L110,91 L112,89 C115,87 119,88 119,91 C119,96 111,102 110,103 Z" fill="#0f172a"/><circle cx="92" cy="96" r="5" fill="#fff"/><circle cx="93" cy="96" r="2.5" fill="#0f172a"/><circle cx="128" cy="96" r="5" fill="#fff"/><circle cx="127" cy="96" r="2.5" fill="#0f172a"/>',
    // #0577 Solosis — Small Protein (โปรตีนเล็ก · เจลเขียวใสกลม!)
    solosis: '<circle cx="110" cy="110" r="64" fill="#bbf7d0" opacity="0.52"/><circle cx="110" cy="110" r="52" fill="#86efac" opacity="0.65"/><circle cx="92" cy="112" r="32" fill="#4ade80"/><circle cx="128" cy="112" r="32" fill="#4ade80"/><circle cx="144" cy="84" r="14" fill="#a3e635"/><polygon points="110,96 100,114 110,130 120,114" fill="#a16207"/><ellipse cx="82" cy="112" rx="6" ry="10" fill="#14532d"/><ellipse cx="132" cy="114" rx="6" ry="10" fill="#14532d"/>',
    // #0556 Maractus — Immune Complex / Antigen-Antibody (หนามอักเสบติดค้างใน Glom!)
    maractus: '<ellipse cx="62" cy="86" rx="18" ry="14" fill="#84cc16" transform="rotate(-28 62 86)"/><circle cx="48" cy="70" r="14" fill="#f472b6"/><circle cx="48" cy="70" r="5" fill="#fef08a"/><ellipse cx="152" cy="68" rx="18" ry="14" fill="#84cc16" transform="rotate(24 152 68)"/><circle cx="164" cy="48" r="16" fill="#f472b6"/><circle cx="164" cy="48" r="5.5" fill="#fef08a"/><ellipse cx="110" cy="148" rx="22" ry="30" fill="#65a30d"/><path d="M88,154 Q110,174 132,154 L126,184 L110,172 L94,184 Z" fill="#0f766e"/><circle cx="106" cy="96" r="24" fill="#84cc16"/><polygon points="104,64 98,82 112,82" fill="#fde047"/><circle cx="96" cy="98" r="6" fill="#fef08a"/><circle cx="116" cy="98" r="6" fill="#fef08a"/><circle cx="96" cy="98" r="2.8" fill="#ca8a04"/><circle cx="116" cy="98" r="2.8" fill="#ca8a04"/>'
  };

  const GLOM_MACROS = [
    { id: 'volcarona', poke: 'Volcarona', num: '#0637', name: 'RBC (เม็ดเลือดแดง)', layer: 1, color: '#ef4444', bg: '#fee2e2',
      reason: 'สีแดงเพลิงเหมือนเม็ดเลือดแดง — ตัวใหญ่เกินรู Endothelium (70 nm)',
      blockedAt: 'ชั้น 1: Fenestrated Endothelium', leakIn: 'Nephritic / AGN (พบ RBC Cast & Dysmorphic RBC)' },
    { id: 'klink', poke: 'Klink', num: '#0599', name: 'WBC / Platelets', layer: 1, color: '#64748b', bg: '#f1f5f9',
      reason: 'เฟืองคู่สีเงิน-ขาวเหมือนเม็ดเลือดขาว/เกล็ดเลือด',
      blockedAt: 'ชั้น 1: Fenestrated Endothelium', leakIn: 'การอักเสบติดเชื้อรุนแรง (Pyelonephritis / AIN → WBC Cast)' },
    { id: 'whimsicott', poke: 'Whimsicott', num: '#0547', name: 'Albumin (ประจุลบ −)', layer: 2, color: '#eab308', bg: '#fef9c3',
      reason: 'ปุยฝ้ายขาวฟูเหมือนไข่ขาวอัลบูมิน — ถูก GBM ประจุลบ (−) ผลักเด้งกลับ!',
      blockedAt: 'ชั้น 2: GBM ประจุลบ (Heparan Sulfate − − −)', leakIn: 'Nephrotic / Minimal Change Disease (โปรตีนรั่ว >3.5 g/d!)' },
    { id: 'swoobat', poke: 'Swoobat', num: '#0528', name: 'Large Globulin / IgG', layer: 2, color: '#0284c7', bg: '#e0f2fe',
      reason: 'ปีกใหญ่สีน้ำเงิน-ขาว ผ่านตาข่าย Type IV Collagen ของ GBM ไม่ได้',
      blockedAt: 'ชั้น 2: GBM (Size + Charge Barrier)', leakIn: 'Non-selective Proteinuria (GBM ฉีกขาดรุนแรง)' },
    { id: 'solosis', poke: 'Solosis', num: '#0577', name: 'Small Protein (โปรตีนเล็ก)', layer: 3, color: '#22c55e', bg: '#dcfce7',
      reason: 'เจลเขียวใสกลมเล็ก ผ่าน 2 ชั้นแรกได้บ้างแต่ถูกกั้นที่ Slit Diaphragm ด่านสุดท้าย',
      blockedAt: 'ชั้น 3: Podocyte Slit Diaphragm (Nephrin · 4–14 nm)', leakIn: 'Podocyte effacement / Nephrotic Syndrome' },
    { id: 'maractus', poke: 'Maractus', num: '#0556', name: 'Immune Complex', layer: 2, color: '#ec4899', bg: '#fce7f3',
      reason: 'หนามอักเสบที่ชอบไปเกาะติดค้างใน GBM / Mesangium กระตุ้น Complement!',
      blockedAt: 'ติดค้างใน Subendothelium / GBM / Subepithelium', leakIn: 'PSGN (Subepithelial humps) · IgA (Mesangium) · Lupus' }
  ];

  function macroCircleSVG(id, cx, cy, isDark, label) {
    const m = GLOM_MACROS.find(x => x.id === id);
    if (!m) return '';
    const r = 24;
    const discBg = isDark ? '#090d16' : '#ffffff';
    const halo = isDark
      ? `<circle cx="0" cy="0" r="${r - 2}" fill="${m.color}" opacity="0.28"/><circle cx="0" cy="0" r="${r - 5}" fill="none" stroke="${m.color}" stroke-opacity="0.5" stroke-width="1"/>`
      : `<circle cx="0" cy="0" r="${r - 3}" fill="${m.color}" opacity="0.12"/>`;
    return `<g transform="translate(${cx},${cy})">
      <circle cx="0" cy="0" r="${r}" fill="${discBg}" stroke="${m.color}" stroke-width="2.6"/>
      ${halo}
      <g transform="translate(-21,-21) scale(0.19)">${GLOM_MACRO_BODIES[id]}</g>
      <rect x="-34" y="18" width="68" height="14" rx="7" fill="${m.color}"/>
      <text x="0" y="28" text-anchor="middle" font-size="8.4" font-weight="800" fill="#ffffff">${label || m.name.split(' ')[0]}</text>
    </g>`;
  }

  // 10 Glomerular Diseases as PvZ Shooter Plants (Ranked Lv.1 → Lv.5 by Severity)
  const PVZ_BODIES = {
    peashooter: '<ellipse cx="110" cy="176" rx="34" ry="10" fill="#15803d"/><ellipse cx="86" cy="172" rx="22" ry="9" fill="#22c55e" transform="rotate(-18 86 172)"/><ellipse cx="134" cy="172" rx="22" ry="9" fill="#16a34a" transform="rotate(18 134 172)"/><path d="M110,174 Q102,140 108,112" fill="none" stroke="#16a34a" stroke-width="14" stroke-linecap="round"/><polygon points="78,76 50,62 66,92" fill="#16a34a"/><circle cx="104" cy="86" r="34" fill="#4ade80"/><circle cx="96" cy="74" r="18" fill="#86efac" opacity="0.55"/><rect x="122" y="72" width="38" height="28" rx="8" fill="#22c55e"/><ellipse cx="160" cy="86" rx="12" ry="20" fill="#4ade80"/><ellipse cx="162" cy="86" rx="7" ry="13" fill="#052e16"/><ellipse cx="114" cy="78" rx="6" ry="8.5" fill="#0f172a"/><circle cx="116" cy="75" r="2.4" fill="#fff"/>',
    puffshroom: '<ellipse cx="110" cy="154" rx="26" ry="20" fill="#e9d5ff"/><ellipse cx="110" cy="162" rx="20" ry="12" fill="#d8b4fe" opacity="0.7"/><ellipse cx="110" cy="108" rx="46" ry="34" fill="#9333ea"/><ellipse cx="96" cy="96" rx="22" ry="14" fill="#c084fc" opacity="0.55"/><circle cx="80" cy="102" r="7" fill="#a855f7"/><circle cx="136" cy="98" r="9" fill="#7e22ce"/><rect x="128" y="136" width="22" height="16" rx="6" fill="#d8b4fe"/><ellipse cx="150" cy="144" rx="5.5" ry="9" fill="#3b0764"/><circle cx="98" cy="142" r="4.5" fill="#0f172a"/><circle cx="116" cy="142" r="4.5" fill="#0f172a"/><circle cx="99.5" cy="140.5" r="1.6" fill="#fff"/><circle cx="117.5" cy="140.5" r="1.6" fill="#fff"/>',
    repeater: '<ellipse cx="110" cy="178" rx="36" ry="10" fill="#15803d"/><ellipse cx="84" cy="174" rx="24" ry="9" fill="#22c55e" transform="rotate(-18 84 174)"/><ellipse cx="136" cy="174" rx="24" ry="9" fill="#16a34a" transform="rotate(18 136 174)"/><path d="M110,174 Q102,140 108,112" fill="none" stroke="#15803d" stroke-width="15" stroke-linecap="round"/><polygon points="78,72 44,50 66,82" fill="#15803d"/><polygon points="76,86 42,84 68,98" fill="#22c55e"/><polygon points="82,98 52,110 78,108" fill="#16a34a"/><circle cx="104" cy="86" r="35" fill="#22c55e"/><rect x="122" y="70" width="40" height="30" rx="8" fill="#16a34a"/><ellipse cx="162" cy="85" rx="12" ry="21" fill="#4ade80"/><ellipse cx="164" cy="85" rx="7" ry="14" fill="#052e16"/><ellipse cx="114" cy="80" rx="6" ry="7.5" fill="#0f172a"/><circle cx="116" cy="78" r="2.2" fill="#fff"/><path d="M98,66 L124,74" stroke="#14532d" stroke-width="5" stroke-linecap="round"/>',
    cactus: '<ellipse cx="110" cy="176" rx="28" ry="12" fill="#15803d"/><path d="M84,126 C56,126 56,94 64,84" fill="none" stroke="#22c55e" stroke-width="20" stroke-linecap="round"/><path d="M136,126 C164,126 164,94 156,84" fill="none" stroke="#16a34a" stroke-width="20" stroke-linecap="round"/><rect x="82" y="54" width="56" height="122" rx="28" fill="#4ade80"/><rect x="94" y="56" width="32" height="118" rx="16" fill="#22c55e" opacity="0.6"/><circle cx="110" cy="48" r="13" fill="#f43f5e"/><circle cx="102" cy="46" r="7" fill="#fb7185"/><circle cx="118" cy="46" r="7" fill="#e11d48"/><polygon points="82,78 68,72 82,84" fill="#fef08a"/><polygon points="138,78 152,72 138,84" fill="#fef08a"/><polygon points="82,112 68,110 82,118" fill="#fef08a"/><polygon points="138,112 152,110 138,118" fill="#fef08a"/><circle cx="98" cy="88" r="5" fill="#0f172a"/><circle cx="122" cy="88" r="5" fill="#0f172a"/><ellipse cx="110" cy="108" rx="9" ry="7" fill="#052e16"/>',
    snowpea: '<ellipse cx="110" cy="178" rx="34" ry="10" fill="#0284c7"/><ellipse cx="86" cy="174" rx="22" ry="9" fill="#38bdf8" transform="rotate(-18 86 174)"/><ellipse cx="134" cy="174" rx="22" ry="9" fill="#0ea5e9" transform="rotate(18 134 174)"/><path d="M110,174 Q102,140 108,112" fill="none" stroke="#16a34a" stroke-width="14" stroke-linecap="round"/><polygon points="80,68 46,44 68,84" fill="#bae6fd"/><polygon points="74,84 38,84 68,98" fill="#7dd3fc"/><polygon points="84,100 54,116 80,110" fill="#38bdf8"/><circle cx="104" cy="86" r="34" fill="#38bdf8"/><circle cx="96" cy="74" r="18" fill="#e0f2fe" opacity="0.65"/><rect x="122" y="72" width="38" height="28" rx="8" fill="#0ea5e9"/><ellipse cx="160" cy="86" rx="12" ry="20" fill="#7dd3fc"/><ellipse cx="162" cy="86" rx="7" ry="13" fill="#082f49"/><ellipse cx="114" cy="78" rx="6" ry="8.5" fill="#0f172a"/><circle cx="116" cy="75" r="2.4" fill="#fff"/>',
    kernelpult: '<ellipse cx="110" cy="172" rx="40" ry="13" fill="#16a34a"/><ellipse cx="78" cy="166" rx="22" ry="10" fill="#4ade80" transform="rotate(-18 78 166)"/><ellipse cx="142" cy="166" rx="22" ry="10" fill="#22c55e" transform="rotate(18 142 166)"/><path d="M74,168 C74,104 90,72 110,72 C130,72 146,104 146,168 Z" fill="#facc15"/><path d="M84,116 H136 M80,134 H140 M78,152 H142 M110,76 V166" stroke="#eab308" stroke-width="2.4" opacity="0.65"/><path d="M110,76 Q96,46 66,58" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/><rect x="44" y="42" width="28" height="22" rx="5" fill="#fef08a" stroke="#ca8a04" stroke-width="2.5"/><circle cx="96" cy="118" r="5" fill="#0f172a"/><circle cx="122" cy="118" r="5" fill="#0f172a"/><path d="M104,132 Q110,138 116,132" fill="none" stroke="#854d0e" stroke-width="2.6" stroke-linecap="round"/>',
    threepeater: '<ellipse cx="110" cy="178" rx="38" ry="10" fill="#15803d"/><path d="M110,174 C110,140 72,134 62,96" fill="none" stroke="#16a34a" stroke-width="10" stroke-linecap="round"/><path d="M110,174 L110,78" fill="none" stroke="#15803d" stroke-width="11" stroke-linecap="round"/><path d="M110,174 C110,140 148,134 158,96" fill="none" stroke="#16a34a" stroke-width="10" stroke-linecap="round"/><circle cx="58" cy="92" r="22" fill="#4ade80"/><ellipse cx="82" cy="92" rx="7" ry="12" fill="#052e16"/><circle cx="64" cy="88" r="3.6" fill="#0f172a"/><circle cx="110" cy="68" r="24" fill="#22c55e"/><ellipse cx="138" cy="68" rx="8" ry="13" fill="#052e16"/><circle cx="116" cy="64" r="4" fill="#0f172a"/><circle cx="158" cy="98" r="22" fill="#4ade80"/><ellipse cx="182" cy="98" rx="7" ry="12" fill="#052e16"/><circle cx="164" cy="94" r="3.6" fill="#0f172a"/>',
    gloomshroom: '<ellipse cx="110" cy="158" rx="34" ry="24" fill="#bae6fd"/><ellipse cx="110" cy="108" rx="54" ry="42" fill="#7c3aed"/><ellipse cx="96" cy="92" rx="26" ry="16" fill="#a855f7" opacity="0.5"/><circle cx="58" cy="104" r="14" fill="#581c87" stroke="#c084fc" stroke-width="3"/><circle cx="162" cy="104" r="14" fill="#581c87" stroke="#c084fc" stroke-width="3"/><circle cx="84" cy="70" r="13" fill="#581c87" stroke="#c084fc" stroke-width="3"/><circle cx="136" cy="70" r="13" fill="#581c87" stroke="#c084fc" stroke-width="3"/><circle cx="110" cy="112" r="13" fill="#3b0764" stroke="#e9d5ff" stroke-width="2.5"/><path d="M88,148 L104,154 M132,148 L116,154" stroke="#1e1b4b" stroke-width="3.5" stroke-linecap="round"/><circle cx="96" cy="156" r="3.6" fill="#0f172a"/><circle cx="124" cy="156" r="3.6" fill="#0f172a"/>',
    gatlingpea: '<ellipse cx="110" cy="178" rx="38" ry="10" fill="#14532d"/><ellipse cx="82" cy="174" rx="24" ry="9" fill="#16a34a" transform="rotate(-18 82 174)"/><ellipse cx="138" cy="174" rx="24" ry="9" fill="#15803d" transform="rotate(18 138 174)"/><path d="M110,174 Q102,140 108,112" fill="none" stroke="#15803d" stroke-width="15" stroke-linecap="round"/><circle cx="104" cy="92" r="34" fill="#22c55e"/><path d="M62,84 C64,44 138,44 146,80 L60,88 Z" fill="#166534"/><path d="M62,80 H144" stroke="#052e16" stroke-width="5"/><rect x="128" y="76" width="44" height="32" rx="6" fill="#1e293b"/><circle cx="170" cy="85" r="6" fill="#0f172a" stroke="#64748b" stroke-width="2"/><circle cx="170" cy="99" r="6" fill="#0f172a" stroke="#64748b" stroke-width="2"/><circle cx="158" cy="92" r="6" fill="#0f172a" stroke="#64748b" stroke-width="2"/><circle cx="114" cy="92" r="5.5" fill="#0f172a"/><circle cx="116" cy="90" r="2" fill="#fff"/>',
    cobcannon: '<rect x="40" y="138" width="140" height="24" rx="6" fill="#b45309"/><rect x="46" y="144" width="128" height="12" rx="4" fill="#d97706"/><circle cx="68" cy="166" r="16" fill="#78350f" stroke="#451a03" stroke-width="4"/><circle cx="68" cy="166" r="5" fill="#fde047"/><circle cx="152" cy="166" r="16" fill="#78350f" stroke="#451a03" stroke-width="4"/><circle cx="152" cy="166" r="5" fill="#fde047"/><path d="M42,138 C46,84 116,74 176,104 L168,142 Z" fill="#16a34a"/><path d="M46,128 C58,92 114,88 158,108 L152,136 Z" fill="#22c55e"/><g transform="rotate(-14 148 94)"><ellipse cx="148" cy="94" rx="34" ry="22" fill="#facc15" stroke="#ca8a04" stroke-width="2.5"/><path d="M126,84 H170 M122,94 H174 M126,104 H170 M148,74 V114" stroke="#eab308" stroke-width="2.2"/></g><circle cx="88" cy="116" r="5.5" fill="#0f172a"/><circle cx="112" cy="114" r="5.5" fill="#0f172a"/><path d="M78,106 L96,110 M122,104 L104,108" stroke="#052e16" stroke-width="3.5" stroke-linecap="round"/>',
    // Non-Glomerular PvZ & PvZ 2 Plants (14 unique)
    sunshroom: '<ellipse cx="110" cy="156" rx="28" ry="22" fill="#fef08a"/><ellipse cx="110" cy="108" rx="48" ry="36" fill="#f59e0b"/><ellipse cx="96" cy="96" rx="24" ry="16" fill="#fde047" opacity="0.72"/><circle cx="80" cy="104" r="8" fill="#fbbf24"/><circle cx="140" cy="102" r="9" fill="#d97706"/><circle cx="96" cy="148" r="5" fill="#0f172a"/><circle cx="124" cy="148" r="5" fill="#0f172a"/><path d="M103,158 Q110,164 117,158" fill="none" stroke="#92400e" stroke-width="2.5" stroke-linecap="round"/>',
    jalapeno: '<path d="M120,44 C132,32 146,38 144,50" fill="none" stroke="#16a34a" stroke-width="8" stroke-linecap="round"/><path d="M126,50 C148,74 148,144 102,174 C78,186 64,174 74,154 C96,124 98,84 112,52 Z" fill="#ef4444"/><path d="M96,96 L112,104 M134,96 L118,104" stroke="#450a0a" stroke-width="4" stroke-linecap="round"/><circle cx="104" cy="108" r="5.5" fill="#fff"/><circle cx="105" cy="108" r="2.6" fill="#0f172a"/><circle cx="124" cy="108" r="5.5" fill="#fff"/><circle cx="123" cy="108" r="2.6" fill="#0f172a"/><path d="M98,128 Q114,120 128,130 L124,142 Q112,134 98,140 Z" fill="#fef08a" stroke="#7f1d1d" stroke-width="2"/>',
    cherrybomb: '<path d="M84,116 Q104,54 120,48 Q128,74 146,118" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/><ellipse cx="134" cy="48" rx="18" ry="8" fill="#22c55e" transform="rotate(-20 134 48)"/><circle cx="80" cy="138" r="34" fill="#dc2626"/><circle cx="144" cy="144" r="30" fill="#b91c1c"/><circle cx="72" cy="138" r="4" fill="#0f172a"/><circle cx="88" cy="138" r="4" fill="#0f172a"/><path d="M68,152 Q80,144 92,152" fill="none" stroke="#fef08a" stroke-width="3" stroke-linecap="round"/><circle cx="136" cy="142" r="3.6" fill="#0f172a"/><circle cx="152" cy="142" r="3.6" fill="#0f172a"/>',
    doomshroom: '<ellipse cx="110" cy="154" rx="34" ry="26" fill="#64748b"/><ellipse cx="110" cy="102" rx="58" ry="42" fill="#1e293b"/><path d="M84,136 L104,144 M136,136 L116,144" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/><circle cx="94" cy="146" r="7" fill="#ef4444"/><circle cx="126" cy="146" r="7" fill="#ef4444"/><circle cx="95" cy="146" r="2.6" fill="#fef08a"/><circle cx="127" cy="146" r="2.6" fill="#fef08a"/>',
    fumeshroom: '<ellipse cx="110" cy="156" rx="38" ry="26" fill="#bae6fd"/><ellipse cx="110" cy="102" rx="56" ry="42" fill="#7c3aed"/><rect x="148" y="88" width="28" height="24" rx="8" fill="#6d28d9"/><ellipse cx="176" cy="100" rx="8" ry="14" fill="#3b0764"/><circle cx="94" cy="148" r="5.5" fill="#0f172a"/><circle cx="122" cy="148" r="5.5" fill="#0f172a"/>',
    scaredyshroom: '<rect x="100" y="96" width="20" height="78" rx="10" fill="#bae6fd"/><ellipse cx="110" cy="84" rx="38" ry="28" fill="#7c3aed"/><circle cx="98" cy="94" r="7" fill="#fff"/><circle cx="99" cy="94" r="3" fill="#0f172a"/><circle cx="122" cy="94" r="7" fill="#fff"/><circle cx="121" cy="94" r="3" fill="#0f172a"/><ellipse cx="110" cy="112" rx="6" ry="9" fill="#3b0764"/>',
    chomper: '<ellipse cx="110" cy="178" rx="34" ry="10" fill="#15803d"/><path d="M110,174 Q94,144 106,118" fill="none" stroke="#16a34a" stroke-width="14" stroke-linecap="round"/><circle cx="110" cy="94" r="44" fill="#7c3aed"/><polygon points="74,64 50,48 68,84" fill="#c084fc"/><path d="M104,94 L166,64 A44,44 0 0 1 166,126 Z" fill="#be123c"/><polygon points="122,84 130,96 138,78" fill="#fff"/><polygon points="142,74 148,88 156,70" fill="#fff"/><polygon points="124,106 132,96 140,112" fill="#fff"/>',
    spikeweed: '<ellipse cx="110" cy="148" rx="68" ry="24" fill="#78350f"/><polygon points="62,144 74,98 88,144" fill="#cbd5e1" stroke="#334155" stroke-width="2.5"/><polygon points="94,142 110,82 126,142" fill="#f8fafc" stroke="#334155" stroke-width="2.5"/><polygon points="132,144 146,98 158,144" fill="#cbd5e1" stroke="#334155" stroke-width="2.5"/><circle cx="94" cy="148" r="6" fill="#fef08a"/><circle cx="94" cy="148" r="2.6" fill="#0f172a"/><circle cx="126" cy="148" r="6" fill="#fef08a"/><circle cx="126" cy="148" r="2.6" fill="#0f172a"/>',
    melonpult: '<ellipse cx="110" cy="168" rx="48" ry="16" fill="#15803d"/><ellipse cx="110" cy="144" rx="44" ry="30" fill="#22c55e"/><path d="M110,114 Q102,74 72,72" fill="none" stroke="#16a34a" stroke-width="8" stroke-linecap="round"/><ellipse cx="64" cy="68" rx="28" ry="22" fill="#4ade80" stroke="#15803d" stroke-width="3"/><circle cx="96" cy="142" r="5" fill="#0f172a"/><circle cx="124" cy="142" r="5" fill="#0f172a"/>',
    wintermelon: '<ellipse cx="110" cy="168" rx="48" ry="16" fill="#0369a1"/><ellipse cx="110" cy="144" rx="44" ry="30" fill="#38bdf8"/><path d="M110,114 Q102,74 72,72" fill="none" stroke="#0284c7" stroke-width="8" stroke-linecap="round"/><ellipse cx="64" cy="68" rx="28" ry="22" fill="#7dd3fc" stroke="#0284c7" stroke-width="3"/><circle cx="96" cy="142" r="5" fill="#0f172a"/><circle cx="124" cy="142" r="5" fill="#0f172a"/>',
    // PvZ 2 Specials from user's chart!
    firepea: '<ellipse cx="110" cy="178" rx="34" ry="10" fill="#b45309"/><path d="M110,174 Q102,140 108,112" fill="none" stroke="#ea580c" stroke-width="14" stroke-linecap="round"/><polygon points="84,64 56,34 94,54" fill="#facc15"/><polygon points="104,54 114,22 124,56" fill="#ef4444"/><circle cx="104" cy="88" r="34" fill="#f97316"/><circle cx="96" cy="76" r="18" fill="#fef08a" opacity="0.65"/><rect x="122" y="74" width="38" height="28" rx="8" fill="#ea580c"/><ellipse cx="160" cy="88" rx="12" ry="20" fill="#facc15"/><ellipse cx="162" cy="88" rx="7" ry="13" fill="#7c2d12"/><circle cx="114" cy="80" r="6" fill="#fef08a"/><circle cx="115" cy="80" r="2.6" fill="#7c2d12"/>',
    thistle: '<ellipse cx="110" cy="166" rx="40" ry="14" fill="#15803d"/><circle cx="110" cy="126" r="38" fill="#4ade80"/><circle cx="110" cy="78" r="24" fill="#ec4899"/><polygon points="86,74 74,48 98,66" fill="#f472b6"/><polygon points="110,64 110,36 120,66" fill="#f43f5e"/><polygon points="134,74 146,48 122,66" fill="#f472b6"/><polygon points="74,116 56,110 74,124" fill="#fef08a"/><polygon points="146,116 164,110 146,124" fill="#fef08a"/><circle cx="96" cy="124" r="5.5" fill="#0f172a"/><circle cx="124" cy="124" r="5.5" fill="#0f172a"/>',
    squash: '<path d="M110,46 C126,38 134,50 124,60" fill="none" stroke="#15803d" stroke-width="8" stroke-linecap="round"/><path d="M110,54 C146,62 164,124 156,162 C148,182 72,182 64,162 C56,124 74,62 110,54 Z" fill="#84cc16"/><path d="M78,108 L104,118 M142,108 L116,118" stroke="#365314" stroke-width="5" stroke-linecap="round"/><circle cx="94" cy="122" r="6" fill="#fff"/><circle cx="96" cy="122" r="3" fill="#0f172a"/><circle cx="126" cy="122" r="6" fill="#fff"/><circle cx="124" cy="122" r="3" fill="#0f172a"/><path d="M96,144 Q110,138 124,144" fill="none" stroke="#365314" stroke-width="3.5" stroke-linecap="round"/>',
    caulipower: '<ellipse cx="110" cy="164" rx="44" ry="18" fill="#16a34a"/><circle cx="110" cy="112" r="40" fill="#e2e8f0"/><circle cx="80" cy="108" r="24" fill="#f8fafc"/><circle cx="140" cy="108" r="24" fill="#f8fafc"/><circle cx="110" cy="80" r="26" fill="#f1f5f9"/><circle cx="94" cy="124" r="6" fill="#a855f7"/><circle cx="126" cy="124" r="6" fill="#a855f7"/><circle cx="94" cy="124" r="2.5" fill="#fef08a"/><circle cx="126" cy="124" r="2.5" fill="#fef08a"/>'
  };

  const TUBULE_DISEASES = [
    { id: 'ras', seg: 'glom', power: 4, plant: 'Squash (PvZ2)', art: 'squash', color: '#84cc16', bx: 78, by: 252,
      name: 'Renal Artery Stenosis (RAS)', mech: 'หลอดเลือดขาเข้าตีบ → JG cell คิดว่า BP ตกตลอด',
      kw: 'Secondary Hyperaldosteronism · HTN รุนแรง · Bruit หน้าท้อง', clue: 'ห้ามให้ ACEi/ARB ถ้าตีบ 2 ข้าง (Bilateral RAS → AKI!)' },
    { id: 'fanconi', seg: 'pct', power: 2, plant: 'Sun-shroom', art: 'sunshroom', color: '#f59e0b', bx: 356, by: 66,
      name: 'Fanconi / Proximal RTA (Type 2)', mech: 'PCT ดูดกลับไม่ได้ทั้งแผง (SGLT2/NaPi/NHE3)',
      kw: 'Glucosuria ทั้งที่น้ำตาลเลือดปกติ · NAGMA + HypoK · กระดูกอ่อน', clue: 'Tenofovir · Multiple Myeloma · Wilson · Lead' },
    { id: 'atn', seg: 'pct', power: 4, plant: 'Jalapeno', art: 'jalapeno', color: '#ef4444', bx: 486, by: 66,
      name: 'Acute Tubular Necrosis (ATN)', mech: 'เซลล์ท่อ PCT/TAL ขาดเลือดหรือโดนพิษตายหลุดลอก',
      kw: 'Muddy brown granular cast · FENa > 2% · UNa > 40 · SG 1.010', clue: 'หลังช็อก/Sepsis · Aminoglycoside · Contrast · Rhabdo' },
    { id: 'ain', seg: 'pct', power: 3, plant: 'Cherry Bomb', art: 'cherrybomb', color: '#dc2626', bx: 486, by: 256,
      name: 'Acute Interstitial Nephritis (AIN)', mech: 'แพ้ยาอักเสบที่ Interstitium (Type IV)',
      kw: 'WBC cast + Eosinophiluria · ไข้ + ผื่น + Cr ขึ้น', clue: 'หลังกิน NSAIDs / β-lactam / PPI / Rifampin 1–2 สัปดาห์ → หยุดยา!' },
    { id: 'pyelo', seg: 'pct', power: 3, plant: 'Fire Peashooter (PvZ2)', art: 'firepea', color: '#f97316', bx: 356, by: 256,
      name: 'Acute Pyelonephritis', mech: 'ติดเชื้อแบคทีเรียลามขึ้นกรวยไต & เนื้อไต (E. coli)',
      kw: 'ไข้สูงหนาวสั่น + ปวดเอว CVA+ · WBC cast · Nitrite+', clue: 'แยกจาก Cystitis ที่มีไข้/ปวดเอว/WBC cast → IV Ceftriaxone / FQ' },
    { id: 'papillary', seg: 'tdl', power: 4, plant: 'Doom-shroom', art: 'doomshroom', color: '#64748b', bx: 425, by: 84,
      name: 'Renal Papillary Necrosis', mech: 'ยอด Medulla/Papilla ขาดเลือดตายหลุด',
      kw: 'Gross hematuria + ปวดเอว · IVP: Ring sign', clue: 'POSTCARDS: DM, Sickle cell, Pyelo, NSAIDs เรื้อรัง' },
    { id: 'stone', seg: 'tdl', power: 3, plant: 'Homing Thistle (PvZ2)', art: 'thistle', color: '#ec4899', bx: 425, by: 248,
      name: 'Nephrolithiasis (นิ่วไต)', mech: 'ผลึกตกตะกอนอุดจุดแคบ 3 จุดของ Ureter (UPJ/Brim/UVJ)',
      kw: 'CaOx (ซองจดหมาย) · Uric (ใส X-ray) · Struvite (ฝาโลง) · Cystine (6 เหลี่ยม)', clue: 'CT KUB non-contrast แม่นสุด · ปวดร้าวขาหนีบ + Hematuria' },
    { id: 'bartter', seg: 'tal', power: 2, plant: 'Fume-shroom', art: 'fumeshroom', color: '#7c3aed', bx: 488, by: 84,
      name: 'Bartter Syndrome', mech: 'NKCC2 / ROMK พังแต่กำเนิด (= กิน Furosemide)',
      kw: 'HypoK + Met.Alkalosis + BP ปกติ · Urine Ca²⁺ สูง · Max Osm ลด', clue: 'ทำปัสสาวะเข้มไม่ได้ (เสีย Medullary gradient)' },
    { id: 'adpkd', seg: 'tal', power: 3, plant: 'Caulipower (PvZ2)', art: 'caulipower', color: '#a855f7', bx: 488, by: 232,
      name: 'ADPKD (ถุงน้ำไตพันธุกรรม)', mech: 'PKD1/PKD2 พัง → ถุงน้ำขยายทั่วเนื้อไต',
      kw: 'ไตโตคลำได้ 2 ข้าง + HTN + Hematuria + Berry aneurysm (SAH!)', clue: 'คัดกรองด้วย US ไต · คุม BP ด้วย ACEi/ARB (Tolvaptan ชะลอ)' },
    { id: 'gitelman', seg: 'dct', power: 1, plant: 'Scaredy-shroom', art: 'scaredyshroom', color: '#8b5cf6', bx: 425, by: 236,
      name: 'Gitelman Syndrome', mech: 'NCC พังแต่กำเนิด (= กิน Thiazide)',
      kw: 'HypoK + Met.Alkalosis + BP ปกติ · Urine Ca²⁺ ต่ำ · Mg²⁺ ต่ำชัด!', clue: 'แยกจาก Bartter ที่ Urine Ca ต่ำ + Mg ต่ำชัด + Concentrate ได้' },
    { id: 'liddle', seg: 'cd', power: 3, plant: 'Chomper', art: 'chomper', color: '#a855f7', bx: 356, by: 82,
      name: 'Liddle Syndrome', mech: 'ENaC เปิดค้างดูด Na⁺ ตลอดเวลา (Gain-of-function)',
      kw: 'HTN อายุน้อย + HypoK + Met.Alkalosis · Renin ต่ำ & Aldo ต่ำ!', clue: 'รักษาด้วย Amiloride (Spironolactone ไม่ได้ผล!)' },
    { id: 'rta14', seg: 'cd', power: 3, plant: 'Spikeweed', art: 'spikeweed', color: '#94a3b8', bx: 492, by: 244,
      name: 'Distal RTA (Type 1) & Type 4 RTA', mech: 'Type 1: α-IC H⁺-ATPase พัง · Type 4: ขาด/ดื้อ Aldo',
      kw: 'Type 1: NAGMA + HypoK + Urine pH > 5.5 + นิ่ว · Type 4: NAGMA + HyperK!', clue: 'Type 1 = Sjögren/AmphoB · Type 4 = DM/ACEi/Spiro' },
    { id: 'di', seg: 'cd', power: 3, plant: 'Melon-pult', art: 'melonpult', color: '#22c55e', bx: 356, by: 244,
      name: 'Diabetes Insipidus (Central / NDI)', mech: 'ขาด ADH หรือ AQP2 ดื้อ ADH (Lithium / HyperCa)',
      kw: 'Polyuria ฉี่ใส + Urine Osm < 300 + Hypernatremia', clue: 'DDAVP test: Central ตอบ (+50%) · NDI รักษาด้วย Thiazide / Amiloride' },
    { id: 'siadh', seg: 'cd', power: 4, plant: 'Winter Melon', art: 'wintermelon', color: '#38bdf8', bx: 492, by: 82,
      name: 'SIADH (ADH หลั่งเกิน)', mech: 'AQP2 เปิดค้างดูดน้ำเกิน → น้ำเจือจางสมองบวม',
      kw: 'Euvolemic HypoNa + Urine Osm > 100 + UNa > 40', clue: 'Small cell lung CA · CNS · SSRI · แก้ Na⁺ ≤ 8–10/24 ชม. (กัน ODS!)' }
  ];

  const GLOM_DISEASES = [
    { id: 'mcd', power: 1, tierLbl: 'Lv.1 · เบาสุด', plant: 'Peashooter', art: 'peashooter', name: 'Minimal Change (MCD)', syn: 'Nephrotic', mode: 'nephrotic', color: '#4ade80',
      where: 'Podocyte (เสียประจุลบ · ไม่มี deposit)', lm: 'ปกติ (Normal)', ifRes: 'ลบ (Negative)', em: 'Foot process effacement',
      clue: 'เด็ก · หลังติดเชื้อ/วัคซีน · NSAID · Hodgkin · ตอบ Steroid ดีมาก', bx: 556, by: 118 },
    { id: 'psgn', power: 1, tierLbl: 'Lv.1 · หายเอง', plant: 'Puff-shroom', art: 'puffshroom', name: 'PSGN (Post-strep GN)', syn: 'Nephritic', mode: 'nephritic', color: '#a855f7',
      where: 'Subepithelial (ใต้ Podocyte)', lm: 'Diffuse proliferative (PMN)', ifRes: 'Granular "Starry sky / Lumpy-bumpy"', em: 'Subepithelial hump',
      clue: 'เด็ก · เจ็บคอ 2 wk / ผิวหนัง 2–6 wk · ASO+ · C3 ต่ำ · หายเองเกือบหมด', bx: 474, by: 124 },
    { id: 'iga', power: 2, tierLbl: 'Lv.2 · เป็นซ้ำ', plant: 'Repeater', art: 'repeater', name: 'IgA (Berger) / HSP', syn: 'Nephritic', mode: 'nephritic', color: '#22c55e',
      where: 'Mesangium (IgA สะสม)', lm: 'Mesangial proliferation', ifRes: 'Mesangial IgA', em: 'Mesangial deposit',
      clue: 'Gross hematuria 1–2 วันหลัง URI · เป็นซ้ำ · Complement ปกติ · GN พบบ่อยสุด', bx: 257, by: 288 },
    { id: 'membranous', power: 2, tierLbl: 'Lv.2 · หนาเรื้อรัง', plant: 'Cactus', art: 'cactus', name: 'Membranous Nephropathy', syn: 'Nephrotic', mode: 'nephrotic', color: '#f43f5e',
      where: 'Subepithelial (GBM หนา)', lm: 'GBM หนา · Silver: Spike & Dome', ifRes: 'IgG / C3 granular', em: 'Subepithelial deposit',
      clue: 'ผู้ใหญ่ · Anti-PLA2R · คนแก่น้ำหนักลดหา Solid cancer · HBV · SLE Class V', bx: 474, by: 226 },
    { id: 'fsgs', power: 3, tierLbl: 'Lv.3 · ลุกลาม CKD', plant: 'Snow Pea', art: 'snowpea', name: 'FSGS (Focal Segmental)', syn: 'Nephrotic', mode: 'nephrotic', color: '#38bdf8',
      where: 'Podocyte + Segmental sclerosis', lm: 'Segmental sclerosis & hyalinosis', ifRes: 'ลบ (หรือ IgM/C3 เล็กน้อย)', em: 'Foot process effacement',
      clue: 'HIV (HIVAN) · Heroin · Obesity · Sickle cell · ดื้อ Steroid แย่กว่า MCD', bx: 556, by: 228 },
    { id: 'dn', power: 3, tierLbl: 'Lv.3 · CKD พบบ่อยสุด', plant: 'Kernel-pult', art: 'kernelpult', name: 'Diabetic Nephropathy (+ Amyloid)', syn: 'Nephrotic', mode: 'nephrotic', color: '#facc15',
      where: 'GBM หนา + Mesangium + 2 ขา', lm: 'Nodular Kimmelstiel–Wilson (K-W) + Hyaline 2 ขา', ifRes: 'Linear IgG จางๆ (ไม่จำเพาะ)', em: 'GBM หนา + Mesangial expansion',
      clue: 'ระยะแรก: Microalbuminuria (30–300) → ACEi/SGLT2i · (*Amyloid: Congo red → Apple-green)', bx: 398, by: 304 },
    { id: 'mpgn', power: 3, tierLbl: 'Lv.3 · ลูกผสม 2 สาย', plant: 'Threepeater', art: 'threepeater', name: 'MPGN (Membranoproliferative)', syn: 'Nephritic + Nephrotic', mode: 'nephritic', color: '#10b981',
      where: 'Subendothelial + Mesangial interposition', lm: 'Tram-track (Double contour GBM)', ifRes: 'C3 / IgG granular', em: 'Subendothelial deposit',
      clue: 'HCV · Cryoglobulinemia · C3 ต่ำ · มาด้วยทั้ง Nephritic + Nephrotic', bx: 324, by: 270 },
    { id: 'lupus', power: 4, tierLbl: 'Lv.4 · รุนแรงมาก', plant: 'Gloom-shroom', art: 'gloomshroom', name: 'Lupus Nephritis (SLE IV)', syn: 'Nephritic / RPGN', mode: 'nephritic', color: '#8b5cf6',
      where: 'Subendothelial (ผนังหนาเป็นลวด)', lm: 'Wire-loop lesion (+ Crescent)', ifRes: 'Full House (IgG, IgA, IgM, C3, C1q)', em: 'Subendothelial deposit',
      clue: 'หญิง · ผื่นหน้า · ANA / anti-dsDNA+ · C3 & C4 ต่ำทั้งคู่', bx: 324, by: 158 },
    { id: 'anca', power: 4, tierLbl: 'Lv.4 · ไตวายไว RPGN', plant: 'Gatling Pea', art: 'gatlingpea', name: 'Pauci-Immune RPGN (ANCA)', syn: 'RPGN', mode: 'nephritic', color: '#f97316',
      where: 'Bowman’s Space (Crescent · ไม่มี deposit)', lm: 'Crescentic GN ทำลายไว', ifRes: 'Pauci-immune (ไม่ติดสี!)', em: 'ไม่มี immune deposit',
      clue: 'GPA (c-ANCA PR3 · ไซนัส+ปอด) · MPA (p-ANCA MPO) · EGPA (Asthma + Eosinophil)', bx: 758, by: 148 },
    { id: 'goodpasture', power: 5, tierLbl: 'Lv.5 · บอสฉุกเฉินสุด!', plant: 'Cob Cannon', art: 'cobcannon', name: 'Anti-GBM (Goodpasture)', syn: 'RPGN + ปอดแตก', mode: 'nephritic', color: '#ef4444',
      where: 'Linear ตาม GBM (Collagen IV α3)', lm: 'Crescentic GN รุนแรง', ifRes: 'Linear IgG (โรคเดียวที่เป็น Linear!)', em: 'ไม่มีก้อน deposit',
      clue: 'Hemoptysis (ไอเป็นเลือด) + Hematuria + RBC cast · หวัด/สูบบุหรี่นำ', bx: 398, by: 186 }
  ];

  // Frameless Fiery Red-Orange-Yellow Aura behind PvZ Shooters (like Receptor rainbow glow, ZERO border!)
  function renderPvzFloatingSVG(d, cx, cy, scale, isSelected, isDark, uidPrefix) {
    const uid = (uidPrefix || 'fire') + '_' + d.id;
    const sc = scale || 1;
    return `<g class="kn-sensor-hit ${isSelected ? 'selected' : ''}" data-pick-pvz="${d.id}" transform="translate(${cx},${cy})">
      <defs>
        <radialGradient id="${uid}" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stop-color="#fef08a" stop-opacity="${isDark ? 0.72 : 0.78}"/>
          <stop offset="38%"  stop-color="#fb923c" stop-opacity="${isDark ? 0.52 : 0.56}"/>
          <stop offset="70%"  stop-color="#ef4444" stop-opacity="${isDark ? 0.36 : 0.38}"/>
          <stop offset="100%" stop-color="#dc2626" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <g class="kn-pvz-bob">
        <circle cx="0" cy="0" r="${44 * sc}" fill="url(#${uid})"/>
        ${isSelected ? `<circle cx="0" cy="0" r="${36 * sc}" fill="url(#${uid})" class="kn-pulse"/>` : ''}
        <g transform="translate(${-32 * sc},${-32 * sc}) scale(${0.29 * sc})">${PVZ_BODIES[d.art]}</g>
      </g>
      <rect x="-34" y="${22 * sc}" width="68" height="14" rx="7" fill="${isSelected ? '#ef4444' : (isDark ? 'rgba(9,13,22,0.88)' : 'rgba(15,23,42,0.86)')}" stroke="${isSelected ? '#fef08a' : 'rgba(251,146,60,0.55)'}" stroke-width="1.1"/>
      <text x="0" y="${22 * sc + 9.8}" text-anchor="middle" font-size="8" font-weight="800" fill="#ffffff">${d.name.split(' ')[0]} · L${d.power}</text>
    </g>`;
  }

  function renderPvzStageSVG(d, isDark, size) {
    const sz = size || 54;
    const uid = 'pvzt_' + d.id + '_' + sz;
    return `<svg viewBox="-46 -46 92 92" width="${sz}" height="${sz}" style="width:${sz}px;height:${sz}px;min-width:${sz}px;min-height:${sz}px;display:block;flex-shrink:0;overflow:visible">
      <defs>
        <radialGradient id="${uid}" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stop-color="#fef08a" stop-opacity="${isDark ? 0.78 : 0.82}"/>
          <stop offset="40%"  stop-color="#fb923c" stop-opacity="${isDark ? 0.56 : 0.58}"/>
          <stop offset="72%"  stop-color="#ef4444" stop-opacity="${isDark ? 0.36 : 0.38}"/>
          <stop offset="100%" stop-color="#dc2626" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="0" cy="0" r="44" fill="url(#${uid})"/>
      <g class="kn-pvz-bob"><g transform="translate(-36,-36) scale(0.33)">${PVZ_BODIES[d.art] || ''}</g></g>
    </svg>`;
  }

  function renderGlomBarrierSVG(mode, isDark, activePvzId) {
    const isNephrotic = mode === 'nephrotic';
    const isNephritic = mode === 'nephritic';
    const bloodBg = isDark ? '#2f131b' : '#fee2e2';
    const bowmanBg = isDark ? '#0b253e' : '#e0f2fe';
    const l1Bg = isDark ? '#3f1d28' : '#fecdd3';
    const l2Bg = isDark ? '#2e1065' : '#ede9fe';
    const l3Bg = isDark ? '#422006' : '#fef3c7';
    const txtDark = isDark ? '#f8fafc' : '#0f172a';
    const subTxt = isDark ? '#cbd5e1' : '#334155';

    // Bounce-back arrow helper
    const bounce = (x1, y, x2, col) => `
      <path d="M ${x1},${y} L ${x2},${y} Q ${x2 + 10},${y - 10} ${x2 - 12},${y - 16}" fill="none" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/>
      <polygon points="${x2 - 16},${y - 17} ${x2 - 8},${y - 21} ${x2 - 9},${y - 12}" fill="${col}"/>`;
    // Pass-through arrow helper
    const pass = (x1, y, x2, col, dashed) => `
      <line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${col}" stroke-width="2.8" ${dashed ? 'stroke-dasharray="5 4"' : ''} stroke-linecap="round"/>
      <polygon points="${x2 + 5},${y} ${x2 - 5},${y - 5} ${x2 - 5},${y + 5}" fill="${col}"/>`;

    return `<svg viewBox="0 0 840 385">
      <!-- LEFT: CAPILLARY BLOOD -->
      <rect x="10" y="14" width="172" height="357" rx="16" fill="${bloodBg}" stroke="#f87171" stroke-width="2.4"/>
      <text x="96" y="36" text-anchor="middle" font-size="11.5" font-weight="800" fill="${isDark ? '#fca5a5' : '#b91c1c'}">Capillary Blood (เลือด)</text>

      <!-- LAYER 1: FENESTRATED ENDOTHELIUM -->
      <rect x="196" y="42" width="122" height="329" rx="14" fill="${l1Bg}" stroke="#fb7185" stroke-width="2.2" ${isNephritic ? 'stroke-dasharray="8 6"' : ''}/>
      <text x="257" y="62" text-anchor="middle" font-size="10.5" font-weight="800" fill="${isDark ? '#fda4af' : '#9f1239'}">1. Endothelium</text>
      <text x="257" y="76" text-anchor="middle" font-size="9" font-weight="700" fill="${subTxt}">รู 70–100 nm</text>
      ${[105, 165, 225, 285, 335].map(y => `<rect x="242" y="${y}" width="30" height="12" rx="6" fill="${isDark ? '#081525' : '#ffffff'}" opacity="0.75"/>`).join('')}

      <!-- LAYER 2: GBM (NEGATIVE CHARGE) -->
      <rect x="332" y="42" width="134" height="329" rx="14" fill="${l2Bg}" stroke="${isNephrotic ? '#ef4444' : '#8b5cf6'}" stroke-width="2.4" ${isNephrotic || isNephritic ? 'stroke-dasharray="7 5"' : ''}/>
      <text x="399" y="62" text-anchor="middle" font-size="10.5" font-weight="800" fill="${isDark ? '#d8b4fe' : '#5b21b6'}">2. GBM (Collagen IV)</text>
      <text x="399" y="76" text-anchor="middle" font-size="9" font-weight="800" fill="${isNephrotic ? '#ef4444' : '#a855f7'}">${isNephrotic ? 'เสียประจุลบ!' : 'Heparan SO₄ (− − −)'}</text>
      ${!isNephrotic ? [112, 168, 224, 280, 336].map(y => `<g transform="translate(399,${y})"><circle r="10" fill="#7c3aed"/><text y="4" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">−</text></g>`).join('') : '<text x="399" y="210" text-anchor="middle" font-size="11" font-weight="800" fill="#ef4444">Charge Barrier พัง!</text>'}

      <!-- LAYER 3: PODOCYTE FOOT PROCESSES -->
      <rect x="480" y="42" width="132" height="329" rx="14" fill="${l3Bg}" stroke="${isNephrotic ? '#ef4444' : '#f59e0b'}" stroke-width="2.4" ${isNephrotic ? 'stroke-dasharray="7 5"' : ''}/>
      <text x="546" y="62" text-anchor="middle" font-size="10.5" font-weight="800" fill="${isDark ? '#fde68a' : '#92400e'}">3. Podocyte Slit</text>
      <text x="546" y="76" text-anchor="middle" font-size="9" font-weight="700" fill="${isNephrotic ? '#ef4444' : subTxt}">${isNephrotic ? 'Foot Effacement!' : 'Nephrin (4–14 nm)'}</text>
      ${[108, 158, 208, 258, 308].map(y => `<rect x="494" y="${y}" width="104" height="24" rx="10" fill="#f59e0b" opacity="${isNephrotic ? 0.35 : 0.78}"/>`).join('')}

      <!-- RIGHT: BOWMAN'S SPACE (FILTRATE) -->
      <rect x="626" y="14" width="204" height="357" rx="16" fill="${bowmanBg}" stroke="#38bdf8" stroke-width="2.4"/>
      <text x="728" y="36" text-anchor="middle" font-size="11.5" font-weight="800" fill="${isDark ? '#7dd3fc' : '#0369a1'}">Bowman’s Space (กรองผ่าน)</text>

      <!-- 1. RBC (Volcarona) & WBC (Klink) — blocked at Layer 1 (unless Nephritic!) -->
      ${macroCircleSVG('volcarona', 64, 102, isDark, 'RBC')}
      ${isNephritic
        ? pass(92, 102, 668, '#ef4444', true) + macroCircleSVG('volcarona', 706, 102, isDark, 'RBC รั่ว!')
        : bounce(92, 102, 192, '#ef4444')}

      ${macroCircleSVG('klink', 132, 152, isDark, 'WBC/Plt')}
      ${bounce(160, 152, 194, '#64748b')}

      <!-- 2. Albumin (Whimsicott) — blocked by GBM (-) (unless Nephrotic!) -->
      ${macroCircleSVG('whimsicott', 64, 202, isDark, 'Albumin −')}
      ${isNephrotic
        ? pass(92, 202, 668, '#eab308', true) + macroCircleSVG('whimsicott', 706, 192, isDark, 'รั่ว >3.5g!')
        : bounce(92, 202, 326, '#eab308')}

      <!-- 3. Large Globulin (Swoobat) + Immune Complex (Maractus) -->
      ${macroCircleSVG('swoobat', 132, 252, isDark, 'IgG ใหญ่')}
      ${bounce(160, 252, 328, '#0284c7')}
      ${isNephritic ? macroCircleSVG('maractus', 399, 140, isDark, 'Immune Cpx') : ''}

      <!-- 4. Small Protein (Solosis) — blocked at Layer 3 Podocyte -->
      ${macroCircleSVG('solosis', 64, 302, isDark, 'โปรตีนเล็ก')}
      ${isNephrotic
        ? pass(92, 302, 668, '#22c55e', true)
        : bounce(92, 302, 474, '#22c55e')}

      <!-- 5. SMALL IONS & WATER — PASS THROUGH ALL 3 LAYERS 100%! -->
      ${pass(130, 344, 646, '#38bdf8', false)}
      ${ionCircleSVG('h2o', 674, 328, isDark)}
      ${ionCircleSVG('na', 718, 328, isDark)}
      ${ionCircleSVG('glu', 762, 328, isDark)}
      ${ionCircleSVG('k', 804, 328, isDark)}
      <text x="728" y="362" text-anchor="middle" font-size="9.5" font-weight="800" fill="${txtDark}">น้ำ · เกลือ · น้ำตาล ผ่านได้ 100%</text>

      <!-- ALL 10 PVZ SHOOTERS PINNED ON THEIR EXACT LESION ZONES (Frameless Fiery Aura!) -->
      ${GLOM_DISEASES.map(d => renderPvzFloatingSVG(d, d.bx, d.by, d.id === activePvzId ? 0.96 : 0.78, d.id === activePvzId, isDark, 'bar')).join('')}
    </svg>`;
  }

  const SEG_KIDNEY_HORMONES = {
    glom: [{ id: 'pg', x: 750, y: 74 }, { id: 'renin', x: 750, y: 245 }],
    pct:  [{ id: 'epo', x: 755, y: 54 }, { id: 'calcitriol', x: 755, y: 152 }, { id: 'tpo', x: 755, y: 248 }],
    tdl:  [], tal: [], dct: [], cd: []
  };

  function renderTubuleSVG(seg, activeDrugId, activeSensorId, isDark) {
    const simDrug = seg.drugs.find(d => d.id === activeDrugId) || null;
    const hasPara = seg.channels.some(c => c.wall === 'para');
    const H = hasPara ? 375 : 325;
    const p = isDark ? {
      lumenFill: '#0b253e', lumenStroke: '#38bdf8', lumenTxt: '#7dd3fc', flow: '#0284c7',
      bloodFill: '#2f131b', bloodStroke: '#f87171', bloodTxt: '#fca5a5',
      cellFill: '#262012', cellStroke: '#eab308', nucFill: '#713f12', nucStroke: '#facc15', cellTxt: '#fef08a',
      apicalTxt: '#38bdf8', basoTxt: '#f87171'
    } : {
      lumenFill: '#e0f2fe', lumenStroke: '#38bdf8', lumenTxt: '#0369a1', flow: '#7dd3fc',
      bloodFill: '#fee2e2', bloodStroke: '#f87171', bloodTxt: '#b91c1c',
      cellFill: '#fef9c3', cellStroke: '#eab308', nucFill: '#fde047', nucStroke: '#ca8a04', cellTxt: '#854d0e',
      apicalTxt: '#0284c7', basoTxt: '#b91c1c'
    };

    let chSVG = '';
    seg.channels.forEach(ch => {
      const st = getChStyle(ch.type, isDark);
      const isHit = simDrug && simDrug.target === ch.id;
      const isBlocked = isHit && simDrug.kind === 'inhibit';
      const isEnhanced = isHit && simDrug.kind === 'enhance';
      const op = isBlocked ? 0.35 : 1;

      if (ch.wall === 'apical') {
        chSVG += `<g opacity="${op}">
          <rect x="242" y="${ch.y - 26}" width="84" height="52" rx="14" fill="${st.fill}" stroke="${st.stroke}" stroke-width="${isEnhanced ? 4 : 2.6}"/>
          <text x="284" y="${ch.y - 4}" text-anchor="middle" font-size="11.5" font-weight="800" fill="${st.text}">${ch.name}</text>
          <text x="284" y="${ch.y + 11}" text-anchor="middle" font-size="8.8" font-weight="600" fill="${st.text}">${ch.sub}</text>
          ${ch.dir === 'out'
            ? `<line x1="335" y1="${ch.y}" x2="218" y2="${ch.y}" stroke="${st.stroke}" stroke-width="3.2" stroke-linecap="round"/><polygon points="212,${ch.y} 224,${ch.y - 6} 224,${ch.y + 6}" fill="${st.stroke}"/>`
            : ch.dir === 'anti'
            ? `<line x1="215" y1="${ch.y - 10}" x2="342" y2="${ch.y - 10}" stroke="${st.stroke}" stroke-width="2.6"/><polygon points="348,${ch.y - 10} 337,${ch.y - 15} 337,${ch.y - 5}" fill="${st.stroke}"/>
               <line x1="348" y1="${ch.y + 10}" x2="220" y2="${ch.y + 10}" stroke="${st.stroke}" stroke-width="2.6"/><polygon points="214,${ch.y + 10} 225,${ch.y + 5} 225,${ch.y + 15}" fill="${st.stroke}"/>`
            : `<line x1="212" y1="${ch.y}" x2="342" y2="${ch.y}" stroke="${st.stroke}" stroke-width="3.2" stroke-linecap="round"/><polygon points="348,${ch.y} 336,${ch.y - 6} 336,${ch.y + 6}" fill="${st.stroke}"/>`
          }
          ${ch.ions.map((ion, idx) => ionCircleSVG(ion, 118 - idx * 42, ch.y, isDark)).join('')}
        </g>`;
        if (isBlocked) chSVG += `<g transform="translate(284,${ch.y})"><circle r="17" fill="#ef4444"/><path d="M-7,-7 L7,7 M7,-7 L-7,7" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></g>`;
      } else if (ch.wall === 'baso') {
        chSVG += `<g opacity="${op}">
          <rect x="530" y="${ch.y - 26}" width="92" height="52" rx="14" fill="${st.fill}" stroke="${st.stroke}" stroke-width="${isEnhanced ? 4 : 2.6}"/>
          <text x="576" y="${ch.y - 4}" text-anchor="middle" font-size="11" font-weight="800" fill="${st.text}">${ch.name}</text>
          <text x="576" y="${ch.y + 11}" text-anchor="middle" font-size="8.5" font-weight="600" fill="${st.text}">${ch.sub}</text>
          <line x1="518" y1="${ch.y}" x2="646" y2="${ch.y}" stroke="${st.stroke}" stroke-width="3.2" stroke-linecap="round"/>
          <polygon points="652,${ch.y} 640,${ch.y - 6} 640,${ch.y + 6}" fill="${st.stroke}"/>
          ${ch.ions.map((ion, idx) => ionCircleSVG(ion, 702 + idx * 42, ch.y, isDark)).join('')}
        </g>`;
        if (isBlocked) chSVG += `<g transform="translate(576,${ch.y})"><circle r="17" fill="#ef4444"/><path d="M-7,-7 L7,7 M7,-7 L-7,7" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></g>`;
      } else if (ch.wall === 'para') {
        const paraBlocked = simDrug && simDrug.id === 'furo';
        chSVG += `<g opacity="${paraBlocked ? 0.35 : 1}">
          <rect x="260" y="${ch.y - 22}" width="335" height="44" rx="12" fill="${st.fill}" stroke="${st.stroke}" stroke-width="2.4" stroke-dasharray="6 4"/>
          <text x="428" y="${ch.y - 2}" text-anchor="middle" font-size="11" font-weight="800" fill="${st.text}">${ch.name}</text>
          <text x="428" y="${ch.y + 13}" text-anchor="middle" font-size="9" font-weight="600" fill="${st.text}">${paraBlocked ? 'ไม่มี Lumen (+) ดันแล้ว → รั่วลงปัสสาวะ' : ch.sub}</text>
          <line x1="175" y1="${ch.y}" x2="655" y2="${ch.y}" stroke="${st.stroke}" stroke-width="3" stroke-dasharray="6 4"/>
          <polygon points="662,${ch.y} 650,${ch.y - 6} 650,${ch.y + 6}" fill="${st.stroke}"/>
          ${ch.ions.map((ion, idx) => ionCircleSVG(ion, 118 - idx * 42, ch.y, isDark)).join('')}
        </g>`;
      }
    });

    const drugsSVG = seg.drugs.map(d => drugHeartSVG(d, d.x, d.y, activeDrugId === d.id, isDark)).join('');
    const segSensors = SEG_SENSORS[seg.id] || [];
    const sensorsSVG = segSensors.map(sp => renderSensorFloatingSVG(sp.id, sp.x, sp.y, 0.88, activeSensorId === sp.id, isDark, 'tub')).join('');
    const segKH = SEG_KIDNEY_HORMONES[seg.id] || [];
    const khSVG = segKH.map(kp => {
      const kh = KIDNEY_HORMONE_BY_ID[kp.id];
      return kh ? kidneyStarSVG(kh, kp.x, kp.y, 0.88, isDark, `data-pick-kh="${kh.id}"`) : '';
    }).join('');
    const segTubDz = TUBULE_DISEASES.filter(d => d.seg === seg.id);
    const tubDzSVG = segTubDz.map(d => renderPvzFloatingSVG(d, d.bx, d.by, 0.74, false, isDark, 'tubdz')).join('');
    return `<svg viewBox="0 0 820 ${H}">
      <rect x="12" y="14" width="236" height="${H - 28}" rx="18" fill="${p.lumenFill}" stroke="${p.lumenStroke}" stroke-width="2.5"/>
      <text x="130" y="36" text-anchor="middle" font-size="12" font-weight="800" fill="${p.lumenTxt}">${seg.lumenNote}</text>
      <path d="M 30 60 L 30 ${H - 55}" stroke="${p.flow}" stroke-width="5" stroke-linecap="round"/>
      <polygon points="22,${H - 58} 38,${H - 58} 30,${H - 42}" fill="#38bdf8"/>
      <rect x="615" y="14" width="193" height="${H - 28}" rx="18" fill="${p.bloodFill}" stroke="${p.bloodStroke}" stroke-width="2.5"/>
      <text x="712" y="36" text-anchor="middle" font-size="12" font-weight="800" fill="${p.bloodTxt}">Blood (เข้าเลือด)</text>
      <rect x="275" y="48" width="300" height="${hasPara ? 232 : H - 72}" rx="26" fill="${p.cellFill}" stroke="${p.cellStroke}" stroke-width="3.2"/>
      <ellipse cx="425" cy="${hasPara ? 162 : H / 2}" rx="42" ry="30" fill="${p.nucFill}" opacity="0.7" stroke="${p.nucStroke}" stroke-width="1.5"/>
      <text x="425" y="${hasPara ? 166 : H / 2 + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="${p.cellTxt}">${seg.cellNote}</text>
      <text x="284" y="36" text-anchor="middle" font-size="10.5" font-weight="800" fill="${p.apicalTxt}">APICAL (ฝั่งท่อ)</text>
      <text x="576" y="36" text-anchor="middle" font-size="10.5" font-weight="800" fill="${p.basoTxt}">BASOLATERAL (ฝั่งเลือด)</text>
      ${chSVG}
      ${drugsSVG}
      ${sensorsSVG}
      ${khSVG}
      ${tubDzSVG}
    </svg>`;
  }

  function renderNephronMapSVG(curSeg, overlays, isDark) {
    const z1 = isDark ? 'rgba(14,38,66,0.65)' : 'rgba(240,249,255,0.72)';
    const z2 = isDark ? 'rgba(12,52,86,0.58)' : 'rgba(186,230,253,0.58)';
    const z3 = isDark ? 'rgba(8,66,108,0.62)' : 'rgba(125,211,252,0.55)';
    const zTxt = isDark ? '#7dd3fc' : '#0369a1';
    const dNeg = isDark ? '#fca5a5' : '#991b1b';
    const dPos = isDark ? '#6ee7b7' : '#047857';
    const dzTxt = isDark ? '#fcd34d' : '#92400e';
    const vTxt = isDark ? '#f87171' : '#b91c1c';
    const nFill = isDark ? '#0f2238' : '#ffffff';
    const nTxt = isDark ? '#f1f5f9' : '#0f172a';
    const node = (id, x, y, w, lbl) => `
      <g class="kn-seg-node ${curSeg === id ? 'active' : ''}" data-seg="${id}" transform="translate(${x},${y})">
        <rect class="kn-node-pill" x="${-w / 2}" y="-13" width="${w}" height="26" rx="13" fill="${nFill}" stroke="#0284c7" stroke-width="1.6"/>
        <text x="0" y="4" text-anchor="middle" font-size="11" font-weight="800" fill="${nTxt}">${lbl}</text>
      </g>`;

    const mapStarPin = (artKey, label, seg, x, y) => `
      <g class="kn-seg-node" data-seg="${seg}" transform="translate(${x},${y})">
        <path d="${STAR_PATH}" transform="scale(0.92)" fill="${isDark ? '#090d16' : '#fefce8'}" stroke="#f59e0b" stroke-width="2.8" stroke-linejoin="round"/>
        ${isDark ? `<circle cx="0" cy="0" r="13" fill="#f59e0b" opacity="0.28"/>` : ''}
        <g transform="translate(-12,-12) scale(0.24)">${DRUG_ART[artKey]}</g>
        <rect x="-32" y="19" width="64" height="14" rx="7" fill="${isDark ? '#78350f' : '#fef3c7'}" stroke="#f59e0b" stroke-width="1.2"/>
        <text x="0" y="29" text-anchor="middle" font-size="8.8" font-weight="800" fill="${isDark ? '#fef08a' : '#92400e'}">${label}</text>
      </g>`;

    return `<svg viewBox="0 0 980 410">
      <defs>
        <linearGradient id="knTubGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#fef3c7"/><stop offset="50%" stop-color="#fde68a"/><stop offset="100%" stop-color="#fdba74"/>
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="980" height="172" rx="14" fill="${z1}"/>
      <rect x="0" y="172" width="980" height="102" fill="${z2}"/>
      <rect x="0" y="274" width="980" height="136" rx="14" fill="${z3}"/>
      <line x1="16" y1="172" x2="964" y2="172" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="6 5" opacity="0.45"/>
      <line x1="16" y1="274" x2="964" y2="274" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="6 5" opacity="0.45"/>
      <text x="16" y="22" font-size="11.5" font-weight="800" fill="${zTxt}">RENAL CORTEX (300 mOsm)</text>
      <text x="16" y="192" font-size="11" font-weight="800" fill="${zTxt}">OUTER MEDULLA (400–600)</text>
      <text x="16" y="294" font-size="11" font-weight="800" fill="${zTxt}">INNER MEDULLA (800–1200)</text>

      <path d="M 65 88 L 118 88 C 135 88, 138 72, 152 72 C 166 72, 166 104, 152 104 C 138 104, 136 88, 152 88" fill="none" stroke="#ef4444" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M 168 88 C 215 88, 225 126, 275 102 C 315 82, 345 130, 385 124 C 430 120, 445 148, 445 210 L 445 318 C 445 352, 520 352, 520 318 L 520 210 C 520 144, 575 120, 625 112 C 680 102, 725 130, 775 106" fill="none" stroke="#ef4444" stroke-width="3.8" opacity="0.6" stroke-linecap="round"/>
      <text x="46" y="76" font-size="10" font-weight="700" fill="${vTxt}">Afferent</text>
      <text x="172" y="74" font-size="10" font-weight="700" fill="${vTxt}">Efferent</text>
      <text x="458" y="236" font-size="10" font-weight="700" fill="${vTxt}" opacity="0.88">Vasa Recta</text>

      <path d="M 128 68 C 102 68, 102 122, 138 122 C 166 122, 178 112, 186 106" fill="#e0f2fe" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
      <circle cx="148" cy="92" r="17" fill="#fca5a5" stroke="#dc2626" stroke-width="2.4"/>
      <path d="M 137 90 Q 148 79 159 90 Q 148 103 137 90" fill="none" stroke="#b91c1c" stroke-width="2"/>

      <path d="M 184 106 C 215 106, 215 72, 250 78 C 285 84, 275 134, 315 128 C 350 122, 345 84, 385 95 C 415 102, 422 134, 422 168" fill="none" stroke="#0284c7" stroke-width="19" stroke-linecap="round"/>
      <path d="M 184 106 C 215 106, 215 72, 250 78 C 285 84, 275 134, 315 128 C 350 122, 345 84, 385 95 C 415 102, 422 134, 422 168" fill="none" stroke="url(#knTubGrad)" stroke-width="13" stroke-linecap="round"/>
      <path d="M 422 168 L 422 318 C 422 350, 542 350, 542 318 L 542 266" fill="none" stroke="#0284c7" stroke-width="11.5" stroke-linecap="round"/>
      <path d="M 422 168 L 422 318 C 422 350, 542 350, 542 318 L 542 266" fill="none" stroke="#bae6fd" stroke-width="7" stroke-linecap="round"/>
      <path d="M 542 266 L 542 124 C 542 96, 565 84, 595 88" fill="none" stroke="#0369a1" stroke-width="19" stroke-linecap="round"/>
      <path d="M 542 266 L 542 124 C 542 96, 565 84, 595 88" fill="none" stroke="#fcd34d" stroke-width="13" stroke-linecap="round"/>
      <path d="M 595 88 C 635 94, 640 132, 680 125 C 718 118, 725 80, 765 88 C 795 94, 818 104, 845 104" fill="none" stroke="#0284c7" stroke-width="18" stroke-linecap="round"/>
      <path d="M 595 88 C 635 94, 640 132, 680 125 C 718 118, 725 80, 765 88 C 795 94, 818 104, 845 104" fill="none" stroke="#fed7aa" stroke-width="12.5" stroke-linecap="round"/>
      <path d="M 845 72 L 845 356" fill="none" stroke="#0284c7" stroke-width="23" stroke-linecap="round"/>
      <path d="M 845 72 L 845 356" fill="none" stroke="#fdba74" stroke-width="16" stroke-linecap="round"/>

      ${overlays.osm ? `<g>
        <g transform="translate(215,130)"><rect x="-22" y="-10" width="44" height="19" rx="9.5" fill="#fff" stroke="#0284c7"/><text y="3" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">300</text></g>
        <g transform="translate(482,368)"><rect x="-32" y="-10" width="64" height="19" rx="9.5" fill="#0c4a6e"/><text y="3" text-anchor="middle" font-size="10" font-weight="700" fill="#e0f2fe">1200 Max</text></g>
        <g transform="translate(646,66)"><rect x="-36" y="-10" width="72" height="19" rx="9.5" fill="#fef08a" stroke="#ca8a04"/><text y="3" text-anchor="middle" font-size="10" font-weight="800" fill="#854d0e">100 จางสุด</text></g>
        <g transform="translate(845,382)"><rect x="-42" y="-11" width="84" height="22" rx="10" fill="#0284c7"/><text y="3" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">50–1200 (ADH)</text></g>
      </g>` : ''}

      ${overlays.drugs ? `<g>
        <g transform="translate(115,44)" class="kn-seg-node" data-seg="glom"><circle r="10" fill="#fee2e2" stroke="#ef4444" stroke-width="2"/><text y="3.5" text-anchor="middle" font-size="10" font-weight="900" fill="#b91c1c">−</text><text x="14" y="3.5" font-size="10" font-weight="700" fill="${dNeg}">NSAID / ACEi</text></g>
        <g transform="translate(295,44)" class="kn-seg-node" data-seg="pct"><circle r="10" fill="#fee2e2" stroke="#ef4444" stroke-width="2"/><text y="3.5" text-anchor="middle" font-size="10" font-weight="900" fill="#b91c1c">−</text><text x="14" y="3.5" font-size="10" font-weight="700" fill="${dNeg}">Acetaz · SGLT2i</text></g>
        <g transform="translate(585,206)" class="kn-seg-node" data-seg="tal"><circle r="10" fill="#fee2e2" stroke="#ef4444" stroke-width="2"/><text y="3.5" text-anchor="middle" font-size="10" font-weight="900" fill="#b91c1c">−</text><text x="14" y="3.5" font-size="10" font-weight="700" fill="${dNeg}">Furosemide</text></g>
        <g transform="translate(715,44)" class="kn-seg-node" data-seg="dct"><circle r="10" fill="#fee2e2" stroke="#ef4444" stroke-width="2"/><text y="3.5" text-anchor="middle" font-size="10" font-weight="900" fill="#b91c1c">−</text><text x="14" y="3.5" font-size="10" font-weight="700" fill="${dNeg}">Thiazide</text></g>
        <g transform="translate(888,166)" class="kn-seg-node" data-seg="cd"><circle r="10" fill="#fee2e2" stroke="#ef4444" stroke-width="2"/><text y="3.5" text-anchor="middle" font-size="10" font-weight="900" fill="#b91c1c">−</text><text x="14" y="3.5" font-size="10" font-weight="700" fill="${dNeg}">Spiro / Amil</text></g>
      </g>` : ''}

      ${overlays.hormones !== false ? `<g>
        ${mapStarPin('anp', 'ANP', 'glom', 176, 178)}
        ${mapStarPin('ang2', 'Ang II', 'pct', 268, 178)}
        ${mapStarPin('pth', 'PTH (PCT)', 'pct', 372, 62)}
        ${mapStarPin('pth', 'PTH (DCT)', 'dct', 756, 166)}
        ${mapStarPin('aldo', 'Aldosterone', 'cd', 918, 224)}
        ${mapStarPin('adh', 'ADH (AQP2)', 'cd', 918, 304)}
        <!-- Pale-Yellow Glowing Stars: Kidney-Made Hormones + Bottom-Left Organ Icons -->
        ${KIDNEY_HORMONES.map(kh => kidneyStarSVG(kh, kh.mapX, kh.mapY, 0.90, isDark, `data-map-kh="${kh.id}" data-map-seg="${kh.seg}"`)).join('')}
      </g>` : ''}

      ${overlays.sensors !== false ? `<g>
        ${SENSORS.map(s => renderSensorFloatingSVG(s.id, s.mapX, s.mapY, 0.96, false, isDark, 'map', `data-map-sensor="${s.id}" data-map-seg="${s.primarySeg}"`)).join('')}
      </g>` : ''}

      ${overlays.dz ? `<g>
        <text x="148" y="150" text-anchor="middle" font-size="9.5" font-weight="700" fill="${dzTxt}">Nephrotic · AGN</text>
        <text x="315" y="154" text-anchor="middle" font-size="9.5" font-weight="700" fill="${dzTxt}">Fanconi · RTA-2</text>
        <text x="615" y="232" text-anchor="middle" font-size="9.5" font-weight="700" fill="${dzTxt}">Bartter (Ca↑)</text>
        <text x="720" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="${dzTxt}">Gitelman (Ca↓)</text>
        <text x="914" y="216" text-anchor="middle" font-size="9.5" font-weight="700" fill="${dzTxt}">Liddle · DI · RTA-1</text>
      </g>` : ''}

      ${node('glom', 148, 122, 100, '1. Glomerulus')}
      ${node('pct', 302, 106, 100, '2. PCT (65%)')}
      ${node('tdl', 368, 286, 118, '3. Descending')}
      ${node('tal', 542, 174, 104, '4. TAL (NKCC2)')}
      ${node('dct', 705, 108, 104, '5. DCT (NCC)')}
      ${node('cd', 845, 126, 116, '6. Collecting Duct')}
    </svg>`;
  }

  function renderRAASSVG(cut, isDark) {
    const dim = step => {
      const order = ['renin', 'ace', 'at1', 'aldo'];
      if (!cut) return 1;
      return order.indexOf(step) >= order.indexOf(cut) ? 0.32 : 1;
    };
    const xMark = (x, y, show) => show ? `<g transform="translate(${x},${y})"><circle r="14" fill="#ef4444"/><path d="M-5,-5 L5,5 M5,-5 L-5,5" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>` : '';
    const cardFill = isDark ? '#0f2238' : '#ffffff';
    const cardTxt = isDark ? '#f1f5f9' : '#0f172a';
    const stimStroke = isDark ? '#1e3a5f' : '#cbd5e1';

    const miniStar = (artKey, label, x, y) => `
      <g transform="translate(${x},${y})">
        <path d="${STAR_PATH}" transform="scale(0.95)" fill="${isDark ? '#090d16' : '#fefce8'}" stroke="#f59e0b" stroke-width="2.8" stroke-linejoin="round"/>
        ${isDark ? '<circle cx="0" cy="0" r="14" fill="#f59e0b" opacity="0.28"/>' : ''}
        <g transform="translate(-13,-13) scale(0.26)">${DRUG_ART[artKey]}</g>
        <rect x="-32" y="19" width="64" height="13" rx="6.5" fill="${isDark ? '#78350f' : '#fef3c7'}" stroke="#f59e0b" stroke-width="1"/>
        <text x="0" y="28.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="${isDark ? '#fef08a' : '#92400e'}">${label}</text>
      </g>`;
    const raasHeartDrug = (id, artKey, label, x, y, active) => `
      <g class="kn-drug-svg" data-raas="${id}" transform="translate(${x},${y})">
        ${active ? `<path d="${HEART_PATH}" transform="scale(0.95)" fill="#ef4444" opacity="0.3" class="kn-pulse"/>` : ''}
        <path d="${HEART_PATH}" transform="scale(0.76)" fill="${isDark ? '#090d16' : '#fef2f2'}" stroke="#ef4444" stroke-width="${active ? 3.8 : 2.8}" stroke-linejoin="round"/>
        <g transform="translate(-11,-13) scale(0.22)">${DRUG_ART[artKey] || DRUG_ART.acei}</g>
        <circle cx="13" cy="8" r="6" fill="#ef4444"/><text x="13" y="11" text-anchor="middle" font-size="9" font-weight="900" fill="#fff">−</text>
        <rect x="-30" y="17" width="60" height="13" rx="6.5" fill="${active ? '#ef4444' : (isDark ? '#1e293b' : '#0f172a')}"/>
        <text x="0" y="26.5" text-anchor="middle" font-size="8.2" font-weight="700" fill="#fff">${label}</text>
      </g>`;
    const miniIon = (ionId, x, y) => {
      const m = ION_MONS[ionId];
      if (!m) return '';
      return `<g transform="translate(${x},${y})">
        <circle r="13" fill="${isDark ? '#090d16' : '#ffffff'}" stroke="${m.color}" stroke-width="1.8"/>
        <g transform="translate(-11,-11) scale(0.22)">${m.inner}</g>
      </g>`;
    };

    return `<svg viewBox="0 0 920 400">
      <rect x="20" y="34" width="150" height="58" rx="14" fill="${isDark ? '#451a03' : '#fef3c7'}" stroke="#f59e0b" stroke-width="2"/>
      <text x="95" y="58" text-anchor="middle" font-size="12" font-weight="800" fill="${isDark ? '#fde68a' : '#92400e'}">ตับ (Liver)</text>
      <text x="95" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="${isDark ? '#fbbf24' : '#b45309'}">Angiotensinogen</text>

      <line x1="170" y1="63" x2="265" y2="63" stroke="#38bdf8" stroke-width="3"/><polygon points="272,63 260,57 260,69" fill="#38bdf8"/>
      ${miniStar('renin', 'Renin', 220, 32)}
      ${raasHeartDrug('bb', 'nsaid', 'β-blocker', 220, 108, cut === 'renin')}
      ${xMark(220, 63, cut === 'renin')}

      <g opacity="${dim('renin')}">
        <rect x="275" y="34" width="130" height="58" rx="14" fill="${isDark ? '#172554' : '#dbeafe'}" stroke="#60a5fa" stroke-width="2"/>
        <text x="340" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="${isDark ? '#bfdbfe' : '#1e40af'}">Angiotensin I</text>
      </g>

      <line x1="405" y1="63" x2="495" y2="63" stroke="#818cf8" stroke-width="3"/><polygon points="502,63 490,57 490,69" fill="#818cf8"/>
      <rect x="418" y="22" width="66" height="24" rx="8" fill="${isDark ? '#312e81' : '#ede9fe'}" stroke="#818cf8"/>
      <text x="451" y="38" text-anchor="middle" font-size="10.5" font-weight="800" fill="${isDark ? '#e0e7ff' : '#4338ca'}">ACE (ปอด)</text>
      ${raasHeartDrug('acei', 'acei', 'ACEi', 451, 108, cut === 'ace')}
      ${xMark(451, 63, cut === 'ace')}
      ${cut === 'ace' ? '<text x="451" y="148" text-anchor="middle" font-size="9.5" font-weight="800" fill="#f87171">↑ Bradykinin (ไอแห้ง)</text>' : ''}

      <g opacity="${dim('ace')}">
        <rect x="505" y="28" width="155" height="68" rx="16" fill="${isDark ? '#450a0a' : '#fee2e2'}" stroke="#f87171" stroke-width="2.5"/>
        <text x="582" y="57" text-anchor="middle" font-size="14" font-weight="900" fill="${isDark ? '#fecaca' : '#991b1b'}">Angiotensin II</text>
        <text x="582" y="77" text-anchor="middle" font-size="10.5" font-weight="700" fill="${isDark ? '#fca5a5' : '#b91c1c'}">(จับ AT₁ Receptor)</text>
        ${miniStar('ang2', 'Rayquaza', 694, 58)}
      </g>
      ${raasHeartDrug('arb', 'acei', 'ARB', 640, 126, cut === 'at1')}
      ${xMark(582, 126, cut === 'at1')}

      <g opacity="${dim('at1')}">
        <line x1="582" y1="96" x2="582" y2="174" stroke="#f87171" stroke-width="2.5"/>
        <line x1="100" y1="174" x2="825" y2="174" stroke="#f87171" stroke-width="2.5"/>
        ${[
          { x: 35,  t: '1. หดหลอดเลือด', s: '↑ TPR → ↑ BP', c: '#f87171', ions: [] },
          { x: 182, t: '2. หด Efferent', s: 'คง GFR ไว้', c: '#fb7185', ions: [] },
          { x: 329, t: '3. ดูด Na⁺ (PCT)', s: 'กระตุ้น NHE3', c: '#fb923c', ions: ['na', 'hco3'] },
          { x: 476, t: '4. หลั่ง ADH', s: 'ดูด H₂O (AQP2)', c: '#38bdf8', ions: ['h2o'] },
          { x: 623, t: '5. กระหายน้ำ', s: 'Hypothalamus', c: '#60a5fa', ions: ['h2o'] }
        ].map(b => `
          <line x1="${b.x + 65}" y1="174" x2="${b.x + 65}" y2="198" stroke="${b.c}" stroke-width="2"/>
          <rect x="${b.x}" y="198" width="130" height="62" rx="12" fill="${cardFill}" stroke="${b.c}" stroke-width="2"/>
          <text x="${b.x + 65}" y="222" text-anchor="middle" font-size="11" font-weight="800" fill="${cardTxt}">${b.t}</text>
          <text x="${b.x + 65}" y="240" text-anchor="middle" font-size="10" font-weight="600" fill="${b.c}">${b.s}</text>
          ${b.ions.map((ion, idx) => miniIon(ion, b.x + 112 - idx * 28, 260)).join('')}
        `).join('')}
        ${miniStar('adh', 'ADH (Kyogre)', 541, 286)}

        <line x1="825" y1="174" x2="825" y2="198" stroke="#34d399" stroke-width="2"/>
        <g opacity="${dim('aldo')}">
          <rect x="760" y="198" width="144" height="68" rx="12" fill="${isDark ? '#064e3b' : '#dcfce7'}" stroke="#34d399" stroke-width="2.5"/>
          <text x="832" y="220" text-anchor="middle" font-size="11.5" font-weight="800" fill="${isDark ? '#a7f3d0' : '#065f46'}">6. Aldosterone</text>
          <text x="832" y="237" text-anchor="middle" font-size="10" font-weight="700" fill="${isDark ? '#6ee7b7' : '#047857'}">เก็บ Na⁺ · ขับ K⁺, H⁺</text>
          ${miniIon('na', 782, 266)}${miniIon('k', 810, 266)}${miniIon('h', 838, 266)}
          ${miniStar('aldo', 'Groudon', 874, 286)}
        </g>
        ${raasHeartDrug('spiro', 'spiro', 'Spiro', 886, 152, cut === 'aldo')}
        ${xMark(825, 198, cut === 'aldo')}
      </g>

      <rect x="20" y="330" width="880" height="56" rx="14" fill="${cardFill}" stroke="${stimStroke}" stroke-width="1.5"/>
      <text x="460" y="353" text-anchor="middle" font-size="11.5" font-weight="800" fill="#38bdf8">3 สิ่งที่กระตุ้นให้ไตหลั่ง Renin:</text>
      <text x="460" y="373" text-anchor="middle" font-size="11" font-weight="600" fill="${isDark ? '#cbd5e1' : '#334155'}">1) ความดันเลือดตกที่ Afferent (Baroreceptor)   2) NaCl ต่ำที่ Macula Densa   3) Sympathetic (β₁) กระตุ้น JGA</text>
    </svg>`;
  }

  function renderDYSVG(c, isDark) {
    const baseY = 235, centerX = 320;
    const axisCol = isDark ? '#94a3b8' : '#475569';
    const dashCol = isDark ? '#f8fafc' : '#0f172a';
    const icfFill = isDark ? '#0c4a6e' : '#bae6fd';
    const ecfFill = isDark ? '#7f1d1d' : '#fecaca';
    const icfTxt = isDark ? '#bae6fd' : '#0369a1';
    const ecfTxt = isDark ? '#fecaca' : '#b91c1c';
    return `<svg viewBox="0 0 560 270" style="width:100%;height:auto;display:block">
      <line x1="40" y1="20" x2="40" y2="${baseY}" stroke="${axisCol}" stroke-width="2"/>
      <line x1="40" y1="${baseY}" x2="540" y2="${baseY}" stroke="${axisCol}" stroke-width="2"/>
      <text x="16" y="130" text-anchor="middle" font-size="11" font-weight="800" fill="${axisCol}" transform="rotate(-90 16 130)">Osmolality (mOsm)</text>
      <text x="290" y="260" text-anchor="middle" font-size="11" font-weight="800" fill="${axisCol}">← ICF Volume | ECF Volume →</text>
      <rect x="${centerX - c.icfW}" y="${baseY - c.osmH}" width="${c.icfW}" height="${c.osmH}" fill="${icfFill}" stroke="#38bdf8" stroke-width="2.8" rx="4"/>
      <rect x="${centerX}" y="${baseY - c.osmH}" width="${c.ecfW}" height="${c.osmH}" fill="${ecfFill}" stroke="#f87171" stroke-width="2.8" rx="4"/>
      <rect x="${centerX - 240}" y="${baseY - 130}" width="240" height="130" fill="none" stroke="${dashCol}" stroke-width="1.8" stroke-dasharray="6 4"/>
      <rect x="${centerX}" y="${baseY - 130}" width="120" height="130" fill="none" stroke="${dashCol}" stroke-width="1.8" stroke-dasharray="6 4"/>
      <text x="${centerX - c.icfW / 2}" y="${baseY - c.osmH / 2 + 4}" text-anchor="middle" font-size="14" font-weight="900" fill="${icfTxt}">ICF</text>
      <text x="${centerX + c.ecfW / 2}" y="${baseY - c.osmH / 2 + 4}" text-anchor="middle" font-size="14" font-weight="900" fill="${ecfTxt}">ECF</text>
      <text x="48" y="${baseY - 136}" font-size="9.5" font-weight="700" fill="${axisCol}">เส้นประ = ปกติ (300 mOsm)</text>
    </svg>`;
  }

  const DRUG_COMPARE_ROWS = [
    { id: 'acetaz', name: 'Acetazolamide', sub: 'CA Inhibitor', seg: 'pct', segLabel: 'PCT (CA)', kind: 'inhibit', art: 'acetaz', pokedrugId: 'eye-glaucoma',
      k: 'K⁺ ↓', ca: 'นิ่ว CaPO₄', ab: 'NAGMA (HCO₃⁻ รั่ว)', mimic: 'Proximal RTA (Type 2)', se: 'ปัสสาวะด่าง · แพ้ Sulfa · ใช้ใน Glaucoma / ขึ้นที่สูง', tags: ['inhibit', 'hypok'] },
    { id: 'sglt2i', name: 'SGLT2 Inhibitor', sub: 'Empa / Dapa', seg: 'pct', segLabel: 'PCT (SGLT2)', kind: 'inhibit', art: 'sglt2', pokedrugId: 'endo-dm',
      k: 'ปกติ', ca: 'ปกติ', ab: 'Euglycemic DKA', mimic: 'Renal Glucosuria', se: 'ติดเชื้อราอวัยวะเพศ · ดีต่อหัวใจและไต', tags: ['inhibit'] },
    { id: 'mannitol', name: 'Mannitol', sub: 'Osmotic Diuretic', seg: 'tdl', segLabel: 'PCT + TDL', kind: 'inhibit', art: 'mannitol', pokedrugId: '', dbHash: '#/drugs/b9',
      k: 'ปกติ/↓', ca: 'ปกติ', ab: 'ปกติ', mimic: '—', se: 'ห้ามใช้ใน HF / Pulmonary edema · ลด ICP/IOP', tags: ['inhibit'] },
    { id: 'furo', name: 'Furosemide', sub: 'Loop Diuretic', seg: 'tal', segLabel: 'TAL (NKCC2)', kind: 'inhibit', art: 'furo', pokedrugId: '', dbHash: '#/drugs/b9',
      k: 'K⁺ ↓', ca: 'Ca²⁺ ↓ · Mg²⁺ ↓', ab: 'Met. Alkalosis', mimic: 'Bartter Syndrome', se: 'Ototoxic (หูดับ) · แพ้ Sulfa · ใช้ลด HyperCa / CKD บวม K สูง', tags: ['inhibit', 'hypok', 'ca'] },
    { id: 'thiazide', name: 'HCTZ (Thiazide)', sub: 'Thiazide Diuretic', seg: 'dct', segLabel: 'Early DCT (NCC)', kind: 'inhibit', art: 'thiazide', pokedrugId: '', dbHash: '#/drugs/b9',
      k: 'K⁺ ↓', ca: 'Ca²⁺ ↑ (ห้าม HyperCa!)', ab: 'Met. Alkalosis', mimic: 'Gitelman Syndrome', se: 'HyperGLUC (Glucose/Lipid/Urate/Ca ↑) · HypoNa · กันนิ่ว Ca / รักษา NDI', tags: ['inhibit', 'hypok', 'ca'] },
    { id: 'spiro', name: 'Spironolactone', sub: 'Aldo Antagonist', seg: 'cd', segLabel: 'CD (MR ด้านเลือด)', kind: 'inhibit', art: 'spiro', pokedrugId: '', dbHash: '#/drugs/b9',
      k: 'K⁺ ↑ (HyperK)', ca: 'ปกติ', ab: 'Met. Acidosis', mimic: 'Type 4 RTA', se: 'Gynecomastia · ใช้ใน HFrEF, Cirrhosis Ascites (100:40)', tags: ['inhibit', 'hyperk'] },
    { id: 'amil', name: 'Amiloride / TMP-SMX', sub: 'ENaC Blocker', seg: 'cd', segLabel: 'CD (ENaC)', kind: 'inhibit', art: 'amil', pokedrugId: 'tmpsmx',
      k: 'K⁺ ↑ (HyperK)', ca: 'ปกติ', ab: 'Met. Acidosis', mimic: 'ตรงข้าม Liddle', se: 'รักษา Liddle & Lithium-induced NDI · ระวัง TMP-SMX ทำ K สูง', tags: ['inhibit', 'hyperk'] },
    { id: 'nsaid', name: 'NSAIDs', sub: 'COX Inhibitor', seg: 'glom', segLabel: 'Afferent (PG)', kind: 'inhibit', art: 'nsaid', pokedrugId: 'cns-nsaids',
      k: 'K⁺ ↑', ca: 'ปกติ', ab: 'AKI', mimic: 'Prerenal AKI', se: 'หด Afferent · ห้ามชน ACEi+Diuretic (Triple Whammy)', tags: ['inhibit', 'hyperk'] },
    { id: 'acei', name: 'ACEi / ARB', sub: 'RAAS Blocker', seg: 'glom', segLabel: 'Efferent (Ang II)', kind: 'inhibit', art: 'acei', pokedrugId: '', dbHash: '#/drugs/b9',
      k: 'K⁺ ↑ (HyperK)', ca: 'ปกติ', ab: 'Type 4 RTA', mimic: '—', se: 'ลด Proteinuria ปกป้องไต · ACEi ไอแห้ง · ห้ามหญิงท้อง / RAS 2 ข้าง', tags: ['inhibit', 'hyperk'] },
    { id: 'adh', name: 'ADH (Kyogre)', sub: 'V2 Agonist · ฮอร์โมน', seg: 'cd', segLabel: 'CD (AQP2)', kind: 'enhance', isHormone: true, art: 'adh', pokedrugId: '', dbHash: '#/drugs/b9',
      k: 'ปกติ', ca: 'ปกติ', ab: 'Na⁺ ↓ (ถ้าเกิน)', mimic: 'SIADH (ถ้าเกิน)', se: 'เปิด AQP2 ดูดน้ำกลับ · ใช้รักษา Central DI', tags: ['enhance', 'hormone'] },
    { id: 'aldo_cd', name: 'Aldosterone (Groudon)', sub: 'Mineralocorticoid · ฮอร์โมน', seg: 'cd', segLabel: 'CD (ENaC/ROMK)', kind: 'enhance', isHormone: true, art: 'aldo', pokedrugId: '', dbHash: '#/ch/b9',
      k: 'K⁺ ↓ (HypoK)', ca: 'ปกติ', ab: 'Met. Alkalosis', mimic: 'Conn / Liddle', se: 'เก็บ Na⁺ (BP ↑) · ขับ K⁺ และ H⁺ ที่ Collecting Duct', tags: ['enhance', 'hypok', 'hormone'] },
    { id: 'ang2_g', name: 'Angiotensin II (Rayquaza)', sub: 'RAAS Master · ฮอร์โมน', seg: 'glom', segLabel: 'Efferent + PCT', kind: 'enhance', isHormone: true, art: 'ang2', pokedrugId: '', dbHash: '#/ch/b9',
      k: 'กระตุ้น Aldo → K⁺ ↓', ca: 'ปกติ', ab: 'Contraction Alk', mimic: 'Renovascular HT', se: 'หด Efferent คง GFR · ดูด Na⁺ PCT · กระตุ้น Aldo & ADH', tags: ['enhance', 'hormone'] },
    { id: 'pth_dct', name: 'PTH (Absol)', sub: 'Parathyroid · ฮอร์โมน', seg: 'dct', segLabel: 'DCT (TRPV5) / PCT (NaPi)', kind: 'enhance', isHormone: true, art: 'pth', pokedrugId: '', dbHash: '#/ch/b9',
      k: 'ปกติ', ca: 'Ca²⁺ ↑ · PO₄³⁻ ↓', ab: '—', mimic: 'HyperPTH', se: 'กระตุ้นดูด Ca²⁺ ที่ DCT แต่ยับยั้ง NaPi ขับ PO₄³⁻ ที่ PCT', tags: ['enhance', 'ca', 'hormone'] },
    { id: 'anp_g', name: 'ANP / BNP (Milotic)', sub: 'Natriuretic · ฮอร์โมน', seg: 'glom', segLabel: 'Afferent (+) / CD (−)', kind: 'inhibit', isHormone: true, art: 'anp', pokedrugId: '', dbHash: '#/ch/b9',
      k: 'ปกติ', ca: 'ปกติ', ab: '—', mimic: '—', se: 'หลั่งเมื่อหัวใจบวม → คลาย Afferent เพิ่ม GFR + ยับยั้ง ENaC ขับเกลือ', tags: ['inhibit', 'hormone'] },
    { id: 'epo', name: 'EPO (Archen)', sub: 'ฮอร์โมนไตสร้าง · เป้าหมาย: เม็ดเลือดแดง', seg: 'pct', segLabel: 'Peritubular (PCT)', kind: 'enhance', isHormone: true, isKidneyMade: true, art: 'epo', pokedrugId: '', dbHash: '#/ch/b9',
      k: '—', ca: '—', ab: 'RBC ↑', mimic: 'CKD Anemia (ขาด)', se: 'สร้างที่ Peritubular cell · กระตุ้นไขกระดูกสร้าง RBC · ขาดใน CKD = ซีด', tags: ['enhance', 'hormone', 'kidney'] },
    { id: 'calcitriol', name: 'Calcitriol (Crustle)', sub: 'ฮอร์โมนไตสร้าง · เป้าหมาย: กระดูก/ลำไส้', seg: 'pct', segLabel: 'PCT (1α-hydroxylase)', kind: 'enhance', isHormone: true, isKidneyMade: true, art: 'calcitriol', pokedrugId: '', dbHash: '#/ch/b9',
      k: '—', ca: 'Ca²⁺ ↑ · PO₄³⁻ ↑', ab: 'เสริมกระดูก', mimic: 'CKD-MBD (ขาด)', se: 'เอนไซม์ 1α-hydroxylase ที่ PCT · ขาดใน CKD = กระดูกบางหักง่าย (ข้อ 78/9)', tags: ['enhance', 'hormone', 'kidney', 'ca'] },
    { id: 'pg', name: 'Prostaglandins (Lilligant)', sub: 'ฮอร์โมนไตสร้าง · เป้าหมาย: หลอดเลือด', seg: 'glom', segLabel: 'Medulla → Afferent', kind: 'enhance', isHormone: true, isKidneyMade: true, art: 'pg', pokedrugId: '', dbHash: '#/ch/b9',
      k: '—', ca: '—', ab: 'GFR ↑', mimic: 'NSAID AKI (ถูกบล็อก)', se: 'ขยายหลอดเลือดขาเข้า Afferent Arteriole · โดน NSAIDs ยับยั้ง → AKI!', tags: ['enhance', 'hormone', 'kidney'] },
    { id: 'tpo', name: 'TPO (Petilil)', sub: 'ฮอร์โมนไตสร้าง (ส่วนน้อย) · เป้าหมาย: เกล็ดเลือด', seg: 'pct', segLabel: 'PCT (ส่วนน้อย · ตับหลัก)', kind: 'enhance', isHormone: true, isKidneyMade: true, art: 'tpo', pokedrugId: '', dbHash: '#/ch/b9',
      k: '—', ca: '—', ab: 'Platelets ↑', mimic: '—', se: 'จุดสอบข้อ 74.1/79: สารจากไตที่สร้างเกล็ดเลือด = TPO (แต่ตับสร้างหลัก)', tags: ['enhance', 'hormone', 'kidney'] },
    { id: 'renin', name: 'Renin (Jirachi)', sub: 'ฮอร์โมนไตสร้าง · เป้าหมาย: หลอดเลือด/RAAS', seg: 'glom', segLabel: 'JGA (Afferent)', kind: 'enhance', isHormone: true, isKidneyMade: true, art: 'renin', pokedrugId: '', dbHash: '#/ch/b9',
      k: 'กระตุ้น RAAS → K⁺ ↓', ca: '—', ab: 'BP ↑', mimic: 'Renovascular HT', se: 'หลั่งเมื่อ BP ตก · NaCl ต่ำที่ Macula Densa · β₁ Sympathetic', tags: ['enhance', 'hormone', 'kidney'] }
  ];

  // 2.9 ACID-BASE INTERACTIVE FLOWCHART & ABG CHECKER HELPERS
  const AB_PRESETS = [
    { id: 'dka_vom', label: 'DKA + อาเจียน (Mixed)', ph: 7.30, pco2: 30, hco3: 14, na: 138, cl: 92, alb: 4.0, note: 'HAGMA + Met.Alk ซ้อน (Δratio > 2)' },
    { id: 'diarrhea', label: 'ท้องเสีย NAGMA', ph: 7.28, pco2: 30, hco3: 14, na: 138, cl: 114, alb: 4.0, note: 'Pure NAGMA · ตรวจ UAG ต่อ (< 0 = Gut)' },
    { id: 'vomit', label: 'อาเจียน Met.Alk', ph: 7.52, pco2: 48, hco3: 38, na: 136, cl: 86, alb: 4.0, note: 'BP ปกติ/ต่ำ → ตรวจ Urine Cl < 20 (ให้ NSS)' },
    { id: 'copd', label: 'COPD เรื้อรัง (1:4)', ph: 7.34, pco2: 60, hco3: 32, na: 140, cl: 98, alb: 4.0, note: 'Chronic Resp. Acidosis (HCO₃ ↑ +4 ต่อ 10)' },
    { id: 'pe', label: 'PE เฉียบพลัน (2:5)', ph: 7.50, pco2: 26, hco3: 20, na: 140, cl: 108, alb: 4.0, note: 'Acute Resp. Alkalosis (HCO₃ ↓ −2 ต่อ 10)' },
    { id: 'ckd_alb', label: 'CKD Albumin ต่ำ (ซ่อน HAGMA!)', ph: 7.32, pco2: 32, hco3: 16, na: 138, cl: 110, alb: 2.0, note: 'AG ดิบ = 12 ดูเหมือนปกติ แต่แก้ Albumin แล้ว = 17!' }
  ];

  function abIonChip(ionId, label, isDark) {
    const m = ION_MONS[ionId];
    if (!m) return '';
    const bg = isDark ? '#090d16' : '#ffffff';
    const halo = isDark ? `<circle cx="50" cy="52" r="38" fill="${m.color}" opacity="0.26"/>` : '';
    return `<span class="kn-ab-chip" style="border-color:${m.color}66;background:${isDark ? 'rgba(9,13,22,0.85)' : m.bg}">
      <svg viewBox="0 0 100 100" width="24" height="24" style="width:24px;height:24px;min-width:24px;min-height:24px;border-radius:50%;background:${bg};border:1.5px solid ${m.color};display:block;flex-shrink:0">${halo}${m.inner}</svg>
      <span><strong>${m.symbol}</strong> ${label || m.poke}</span>
    </span>`;
  }

  function abHormoneChip(hId, label, isDark) {
    const kh = KIDNEY_HORMONE_BY_ID[hId];
    if (kh) {
      return `<button type="button" class="kn-ab-chip kn-ab-chip-btn" data-map-kh="${kh.id}" data-map-seg="${kh.seg}" style="border-color:rgba(250,204,21,0.65);background:${isDark ? 'rgba(254,240,138,0.12)' : '#fefce8'}">
        <svg viewBox="-34 -32 68 62" width="26" height="24" style="width:26px;height:24px;min-width:26px;min-height:24px;display:block;flex-shrink:0">${kidneyStarSVG(kh, 0, -4, 0.72, isDark, '')}</svg>
        <span><strong>${kh.short}</strong> ${label || kh.poke}</span>
      </button>`;
    }
    const h = HORMONE_MONS.find(x => x.id === hId);
    if (!h) return '';
    const stageBg = isDark ? '#090d16' : '#fefce8';
    return `<button type="button" class="kn-ab-chip kn-ab-chip-btn" data-jump-seg="${h.seg}" style="border-color:rgba(245,158,11,0.6);background:${isDark ? 'rgba(245,158,11,0.14)' : '#fffbeb'}">
      <svg viewBox="-30 -30 60 60" width="25" height="25" style="width:25px;height:25px;min-width:25px;min-height:25px;display:block;flex-shrink:0">
        <path d="${STAR_PATH}" fill="${stageBg}" stroke="#f59e0b" stroke-width="3.2" stroke-linejoin="round"/>
        ${isDark ? `<circle cx="0" cy="0" r="14" fill="${h.color}" opacity="0.34"/>` : ''}
        <g transform="translate(-14,-14) scale(0.28)">${DRUG_ART[h.id]}</g>
      </svg>
      <span><strong>${h.name}</strong> ${label || h.poke}</span>
    </button>`;
  }

  function abDrugChip(drugId, label, isDark) {
    const r = DRUG_COMPARE_ROWS.find(x => x.id === drugId);
    if (!r) return '';
    return `<button type="button" class="kn-ab-chip kn-ab-chip-btn" data-jump-seg="${r.seg}" data-jump-drug="${r.id}" style="border-color:rgba(239,68,68,0.48);background:${isDark ? 'rgba(239,68,68,0.12)' : '#fef2f2'}">
      ${standaloneHeartIconSVG(r, isDark, 24)}
      <span><strong>${label || r.name}</strong></span>
    </button>`;
  }

  function abPvzChip(tubId, label, isDark) {
    const d = TUBULE_DISEASES.find(x => x.id === tubId);
    if (!d) return '';
    return `<button type="button" class="kn-ab-chip kn-ab-chip-btn" data-jump-seg="${d.seg}" style="border-color:rgba(251,146,60,0.62);background:${isDark ? 'rgba(234,88,12,0.15)' : '#fff7ed'}">
      ${renderPvzStageSVG(d, isDark, 28)}
      <span><strong>${label || d.name}</strong> <small style="opacity:0.75">(${d.plant})</small></span>
    </button>`;
  }

  function abPtBtn(dmId, label) {
    return `<button type="button" class="kn-ab-pt-btn" data-open-pt="${dmId}">${ic('steth')} ${label} ${ic('ext')}</button>`;
  }

  function analyzeABG(v) {
    const ph = parseFloat(v.ph), pco2 = parseFloat(v.pco2), hco3 = parseFloat(v.hco3);
    const na = parseFloat(v.na), cl = parseFloat(v.cl), alb = parseFloat(v.alb);
    if ([ph, pco2, hco3].some(x => Number.isNaN(x))) {
      return { error: 'กรอกค่า pH, PaCO₂ และ HCO₃⁻ ให้ครบเพื่อคำนวณ' };
    }
    const status = ph < 7.35 ? 'Acidemia' : (ph > 7.45 ? 'Alkalemia' : 'pH ปกติ (7.35–7.45 · ระวัง Mixed!)');
    let primary = 'Normal / Mixed';
    let branch = 'met_acid';
    let compTitle = '';
    let compDetail = '';
    let nextStep = '';
    let ptLinks = [];

    const hasElect = !Number.isNaN(na) && !Number.isNaN(cl);
    const rawAG = hasElect ? +(na - (cl + hco3)).toFixed(1) : null;
    const albVal = Number.isNaN(alb) ? 4.0 : alb;
    const corrAG = rawAG !== null ? +(rawAG + (albVal < 4 ? 2.5 * (4 - albVal) : 0)).toFixed(1) : null;

    if (ph < 7.35 || (ph <= 7.40 && (hco3 < 22 || pco2 > 45))) {
      if (hco3 < 22 && (pco2 <= 45 || ph < 7.35 && (24 - hco3) >= (pco2 - 40) * 0.4)) {
        primary = 'Metabolic Acidosis';
        branch = 'met_acid';
        const wMid = +(1.5 * hco3 + 8).toFixed(1);
        const wLo = +(wMid - 2).toFixed(1), wHi = +(wMid + 2).toFixed(1);
        compTitle = `Winter’s Formula: Expected PaCO₂ = ${wLo} – ${wHi} mmHg`;
        if (pco2 < wLo) compDetail = `PaCO₂ จริง (${pco2}) < ${wLo} → มี <strong>Respiratory Alkalosis ซ้อน</strong> (เช่น Salicylate / Sepsis)`;
        else if (pco2 > wHi) compDetail = `PaCO₂ จริง (${pco2}) > ${wHi} → มี <strong>Respiratory Acidosis ซ้อน</strong> (ปอดล้า/กดหายใจ)`;
        else compDetail = `PaCO₂ จริง (${pco2}) อยู่ในช่วง ${wLo}–${wHi} → <strong>ปอดชดเชยได้เหมาะสม (Appropriate)</strong>`;

        if (corrAG !== null) {
          if (corrAG > 12) {
            const dHCO3 = Math.max(0.1, 24 - hco3);
            const deltaRatio = +((corrAG - 12) / dHCO3).toFixed(2);
            let drTxt = deltaRatio < 1
              ? `Delta Ratio = ${deltaRatio} (< 1) → <strong>HAGMA + NAGMA ซ้อน</strong>`
              : (deltaRatio > 2
                ? `Delta Ratio = ${deltaRatio} (> 2) → <strong>HAGMA + Metabolic Alkalosis ซ้อน</strong> (เช่น DKA + อาเจียน!)`
                : `Delta Ratio = ${deltaRatio} (1–2) → <strong>Pure HAGMA</strong>`);
            nextStep = `Corrected AG = <strong>${corrAG}</strong> (> 12 → <strong>HAGMA</strong>) · ${drTxt} · ตรวจต่อ: Ketone, Lactate, Cr และ <strong>Osmolar Gap</strong> (ถ้าสงสัย Methanol/Ethylene glycol)`;
            ptLinks = [['diabetes-dka', 'DKA'], ['id-sepsis', 'Sepsis / Lactate'], ['ren-ckd', 'CKD / Uremia']];
          } else {
            nextStep = `Corrected AG = <strong>${corrAG}</strong> (≤ 12 → <strong>NAGMA / Hyperchloremic</strong>) · ตรวจต่อ: <strong>Urine Anion Gap (UAG = UNa + UK − UCl)</strong> เพื่อแยกท้องเสีย (< 0) กับ RTA (> 0 → ดู Urine pH & K⁺ ต่อ)`;
            ptLinks = [['ren-electrolyte', 'Electrolyte / RTA']];
          }
        } else {
          nextStep = 'กรอก Na⁺, Cl⁻, Albumin เพิ่มเพื่อคำนวณ Corrected Anion Gap แยก HAGMA vs NAGMA';
          ptLinks = [['diabetes-dka', 'DKA'], ['ren-electrolyte', 'Electrolyte / RTA']];
        }
      } else if (pco2 > 45) {
        primary = 'Respiratory Acidosis';
        branch = 'resp_acid';
        const dP = (pco2 - 40) / 10;
        const expAcute = +(24 + dP * 1).toFixed(1);
        const expChron = +(24 + dP * 4).toFixed(1);
        compTitle = `กฎ 1 : 4 → Acute HCO₃⁻ ≈ ${expAcute} · Chronic HCO₃⁻ ≈ ${expChron}`;
        if (Math.abs(hco3 - expChron) <= Math.abs(hco3 - expAcute)) {
          compDetail = `HCO₃⁻ จริง (${hco3}) ใกล้ฝั่ง Chronic (${expChron}) → <strong>Chronic Respiratory Acidosis</strong> (ไตปรับตัวแล้ว เช่น COPD)`;
          nextStep = 'ตรวจต่อ: <strong>A-a Gradient</strong> + ประวัติ COPD / ระวังการให้ O₂ เกินเป้า (เป้า SpO₂ 88–92%)';
          ptLinks = [['rs-copd', 'COPD (CO₂ Retainer)']];
        } else {
          compDetail = `HCO₃⁻ จริง (${hco3}) ใกล้ฝั่ง Acute (${expAcute}) → <strong>Acute Respiratory Acidosis</strong> (ไตยังปรับตัวไม่ทัน!)`;
          nextStep = 'ตรวจต่อ: <strong>A-a Gradient</strong> แยกกดศูนย์หายใจ (Opioid/CNS — ปกติ) vs ปอดล้า/อุดกั้น (Asthma fatigue — สูง)';
          ptLinks = [['rs-asthma', 'Severe Asthma'], ['rs-copd', 'COPD Exacerbation']];
        }
      }
    } else if (ph > 7.45 || (ph > 7.40 && (hco3 > 26 || pco2 < 35))) {
      if (hco3 > 26 && (pco2 >= 35 || (hco3 - 24) >= (40 - pco2) * 0.4)) {
        primary = 'Metabolic Alkalosis';
        branch = 'met_alk';
        const expP = +(40 + 0.7 * (hco3 - 24)).toFixed(1);
        compTitle = `Compensation: Expected PaCO₂ ≈ ${expP} ± 5 mmHg (ΔPaCO₂ = 0.7 × ΔHCO₃⁻)`;
        compDetail = Math.abs(pco2 - expP) <= 5
          ? `PaCO₂ จริง (${pco2}) ชดเชยเหมาะสม (ไม่ควรเกิน 55–60 เพราะ Hypoxia จะกระตุ้นให้หายใจ)`
          : (pco2 < expP - 5 ? `PaCO₂ (${pco2}) ต่ำกว่าคาด → มี <strong>Resp. Alkalosis ซ้อน</strong>` : `PaCO₂ (${pco2}) สูงกว่าคาด → มี <strong>Resp. Acidosis ซ้อน</strong>`);
        nextStep = '<strong>วัดความดันโลหิต (BP) ก่อนเสมอ!</strong> → ถ้า BP สูง: ตรวจ <strong>Renin & Aldo (ARR)</strong> · ถ้า BP ปกติ/ต่ำ: ตรวจ <strong>Urine Cl⁻</strong> (< 20 = อาเจียน ให้ NSS · > 20 = Diuretic/Bartter/Gitelman → ดู Urine Ca²⁺ ต่อ)';
        ptLinks = [['ren-electrolyte', 'Electrolyte / Bartter / Liddle'], ['ren-aki', 'RAS / AKI']];
      } else if (pco2 < 35) {
        primary = 'Respiratory Alkalosis';
        branch = 'resp_alk';
        const dP = (40 - pco2) / 10;
        const expAcute = +(24 - dP * 2).toFixed(1);
        const expChron = +(24 - dP * 5).toFixed(1);
        compTitle = `กฎ 2 : 5 → Acute HCO₃⁻ ≈ ${expAcute} · Chronic HCO₃⁻ ≈ ${expChron}`;
        if (Math.abs(hco3 - expChron) < Math.abs(hco3 - expAcute)) {
          compDetail = `HCO₃⁻ จริง (${hco3}) ใกล้ฝั่ง Chronic (${expChron}) → <strong>Chronic Respiratory Alkalosis</strong> (Pregnancy / Cirrhosis / High altitude)`;
        } else {
          compDetail = `HCO₃⁻ จริง (${hco3}) ใกล้ฝั่ง Acute (${expAcute}) → <strong>Acute Respiratory Alkalosis</strong> (ระวัง Free Ca²⁺ ต่ำ → มือจีบ!)`;
        }
        nextStep = '<strong>Rule out ภาวะอันตรายก่อนเสมอ!</strong> ตรวจ SpO₂ / A-a Gradient / D-dimer (<strong>PE</strong>), Lactate (<strong>Early Sepsis</strong>), หรือประวัติยา (<strong>Salicylate</strong>)';
        ptLinks = [['rs-pe', 'Pulmonary Embolism'], ['id-sepsis', 'Early Sepsis'], ['rs-asthma', 'Early Asthma']];
      }
    } else {
      primary = 'Normal ABG (หรือซ่อน Mixed Disorder!)';
      branch = 'met_acid';
      compTitle = 'pH 7.35–7.45 · PaCO₂ 35–45 · HCO₃⁻ 22–26';
      compDetail = (corrAG !== null && corrAG > 12)
        ? `เตือน! แม้ pH ปกติ แต่ <strong>Corrected AG = ${corrAG} (> 12)</strong> → มี <strong>HAGMA ซ่อนอยู่คู่กับ Alkalosis!</strong>`
        : 'ค่าหลักอยู่ในเกณฑ์ปกติ (แต่ในข้อสอบให้เช็ก Corrected AG เสมอ เผื่อซ่อน Mixed HAGMA + Met.Alk)';
      nextStep = 'ถ้า AG > 12 ให้คำนวณ Delta Ratio ทันที';
      ptLinks = [['diabetes-dka', 'DKA'], ['ren-electrolyte', 'Electrolyte']];
    }

    return { status, primary, branch, compTitle, compDetail, rawAG, corrAG, albVal, nextStep, ptLinks };
  }

  function renderAcidBaseFlowchart(ui, dark) {
    const br = ui.abBranch || 'met_acid';
    const tabs = [
      { id: 'met_acid', title: '1. Metabolic Acidosis', cut: 'pH < 7.35 · HCO₃⁻ < 22', accent: '#ef4444', sub: 'Winter → AG → Δratio / UAG → RTA' },
      { id: 'met_alk',  title: '2. Metabolic Alkalosis', cut: 'pH > 7.45 · HCO₃⁻ > 26', accent: '#0ea5e9', sub: 'BP → ARR หรือ Urine Cl⁻ → Urine Ca²⁺' },
      { id: 'resp_acid',title: '3. Respiratory Acidosis', cut: 'pH < 7.35 · PaCO₂ > 45', accent: '#8b5cf6', sub: 'กฎ 1 : 4 (Acute vs Chronic COPD)' },
      { id: 'resp_alk', title: '4. Respiratory Alkalosis', cut: 'pH > 7.45 · PaCO₂ < 35', accent: '#10b981', sub: 'กฎ 2 : 5 (Rule out PE / Sepsis ก่อน!)' },
      { id: 'checker',  title: '5. ฝึกคำนวณ ABG', cut: 'กรอก Lab → หาเส้นทาง', accent: '#f59e0b', sub: 'คำนวณ Winter · Corr AG · Δratio อัตโนมัติ' }
    ];

    let treeHtml = '';
    if (br === 'met_acid') {
      treeHtml = `
        <div class="kn-ab-node kn-ab-root" style="border-color:rgba(239,68,68,0.55)">
          <div class="kn-ab-node-hd">
            <span class="kn-ab-step" style="background:#ef4444">STEP 1–2</span>
            <strong>Metabolic Acidosis (กรดคั่ง หรือ เบสหาย)</strong>
            <span class="kn-ab-cut">Cutpoint: pH &lt; 7.35 &amp; HCO₃⁻ &lt; 22 mEq/L</span>
          </div>
          <div class="kn-ab-cast">${abIonChip('h', 'H⁺ เพิ่มขึ้น', dark)}${abIonChip('hco3', 'HCO₃⁻ ถูกใช้/รั่ว', dark)}</div>
        </div>
        <div class="kn-ab-arrow">▼ Step 3: เช็กการชดเชยของปอด (Compensation)</div>
        <div class="kn-ab-node" style="border-color:rgba(245,158,11,0.55)">
          <div class="kn-ab-node-hd">
            <span class="kn-ab-step" style="background:#f59e0b">STEP 3</span>
            <strong>Winter’s Formula: Expected PaCO₂ = 1.5 × HCO₃⁻ + 8 ± 2</strong>
            <span class="kn-ab-cut">ตรวจเทียบ PaCO₂ จริง</span>
          </div>
          <p class="kn-ab-why"><strong>เพราะอะไร:</strong> ปอดจะหายใจเร็วลึก (Kussmaul) เป่า CO₂ ทิ้งภายในไม่กี่ชั่วโมง — ถ้า <strong>PaCO₂ จริง &lt; ค่าคาด</strong> = มี <em>Resp. Alkalosis ซ้อน</em> (เช่น Salicylate, Sepsis) · ถ้า <strong>PaCO₂ จริง &gt; ค่าคาด</strong> = ปอดล้า มี <em>Resp. Acidosis ซ้อน</em></p>
        </div>
        <div class="kn-ab-arrow">▼ Step 4: คำนวณ Anion Gap (AG) + แก้ตาม Albumin!</div>
        <div class="kn-ab-node" style="border-color:rgba(56,189,248,0.55)">
          <div class="kn-ab-node-hd">
            <span class="kn-ab-step" style="background:#0284c7">STEP 4</span>
            <strong>Anion Gap = Na⁺ − (Cl⁻ + HCO₃⁻)</strong>
            <span class="kn-ab-cut">ปกติ 8–12 · ถ้า Alb &lt; 4 ให้ +2.5 ต่อทุก 1 g/dL ที่ต่ำ</span>
          </div>
          <p class="kn-ab-why"><strong>เพราะอะไร:</strong> Albumin (Wailord) เป็นประจุลบหลักในเลือด ถ้า Albumin ต่ำ (เช่น CKD/Nephrotic/Sepsis) จะทำให้ AG ดูเหมือนปกติปลอม ๆ จนพลาด HAGMA ที่ซ่อนอยู่!</p>
          <div class="kn-ab-cast">${abIonChip('na', 'Na⁺', dark)}${abIonChip('cl', 'Cl⁻', dark)}${abIonChip('hco3', 'HCO₃⁻', dark)}${abIonChip('alb', 'Albumin (−)', dark)}</div>
        </div>
        <div class="kn-ab-split">
          <div class="kn-ab-col" style="border-color:rgba(239,68,68,0.5)">
            <div class="kn-ab-col-hd" style="background:rgba(239,68,68,0.14);color:${dark ? '#fca5a5' : '#b91c1c'}">
              <span><strong>HAGMA</strong> (Corrected AG &gt; 12)</span>
              <span class="kn-ab-cut">มีกรดแปลกปลอมเพิ่ม!</span>
            </div>
            <div class="kn-ab-subnode">
              <div class="kn-ab-sub-title">ตรวจต่อ #1: Delta Ratio = (AG − 12) ÷ (24 − HCO₃⁻)</div>
              <p class="kn-ab-why"><strong>เพราะอะไร:</strong> เช็กว่ามีกรด/เบสอื่นซ้อนไหม (ปกติกรดเพิ่ม 1 ควรใช้ HCO₃⁻ ไป 1):</p>
              <ul class="kn-ab-list">
                <li><strong>&lt; 1</strong> → <strong>HAGMA + NAGMA ซ้อน</strong> (เช่น DKA + ท้องเสีย)</li>
                <li><strong>1 – 2</strong> → <strong>Pure HAGMA</strong> (ตรงไปตรงมา)</li>
                <li><strong>&gt; 2</strong> → <strong>HAGMA + Met. Alkalosis ซ้อน</strong> (เช่น DKA + อาเจียนหนัก!)</li>
              </ul>
            </div>
            <div class="kn-ab-subnode">
              <div class="kn-ab-sub-title">ตรวจต่อ #2: Osmolar Gap = Measured − [2Na + Glu/18 + BUN/2.8]</div>
              <p class="kn-ab-why"><strong>Cutpoint &gt; 10:</strong> สงสัยแอลกอฮอล์พิษไม่แตกตัว — <strong>Methanol</strong> (ตาบอด Optic neuritis) · <strong>Ethylene Glycol</strong> (ผลึก CaOx + AKI)</p>
            </div>
            <div class="kn-ab-subnode">
              <div class="kn-ab-sub-title">ตัวอย่างโรค (MUDPILES) + ตัวละคร &amp; การ์ดคนไข้</div>
              <ul class="kn-ab-list">
                <li><strong>DKA:</strong> น้ำตาลสูง + Ketone ↑ (K⁺ ในเลือดมักสูงตอนแรกแต่ทั้งตัวขาด!)</li>
                <li><strong>Lactic Acidosis:</strong> Type A (Sepsis/Shock) · Type B (Metformin MALA)</li>
                <li><strong>Uremia (CKD / ATN):</strong> GFR &lt; 20 ขับกรดซัลเฟต/ฟอสเฟตไม่ได้</li>
                <li><strong>Salicylate (Aspirin):</strong> 3 ระยะ (Resp.Alk → HAGMA → Resp.Acid)</li>
              </ul>
              <div class="kn-ab-cast">${abIonChip('glu', 'Glucose (DKA)', dark)}${abPvzChip('atn', 'ATN / AKI', dark)}</div>
              <div class="kn-ab-pts">${abPtBtn('diabetes-dka', 'การ์ด DKA')}${abPtBtn('id-sepsis', 'การ์ด Sepsis')}${abPtBtn('ren-ckd', 'การ์ด CKD')}${abPtBtn('ren-aki', 'การ์ด AKI')}</div>
            </div>
          </div>

          <div class="kn-ab-col" style="border-color:rgba(14,165,233,0.5)">
            <div class="kn-ab-col-hd" style="background:rgba(14,165,233,0.14);color:${dark ? '#7dd3fc' : '#0369a1'}">
              <span><strong>NAGMA</strong> (Corrected AG ≤ 12)</span>
              <span class="kn-ab-cut">Hyperchloremic · Cl⁻ ↑</span>
            </div>
            <div class="kn-ab-subnode">
              <div class="kn-ab-sub-title">ตรวจต่อ #1: Urine Anion Gap (UAG = U_Na + U_K − U_Cl)</div>
              <p class="kn-ab-why"><strong>เพราะอะไร:</strong> วัด NH₄⁺ ในฉี่ตรง ๆ ไม่ได้ จึงใช้ UAG เดากลับ — ถ้าไตดีจะขับ NH₄Cl ออกมาก → U_Cl สูง → UAG ติดลบ!</p>
              <div class="kn-ab-cast">${abIonChip('cl', 'Cl⁻ สูงชดเชย HCO₃⁻', dark)}${abIonChip('k', 'เช็ก K⁺ แยก RTA', dark)}</div>
            </div>
            <div class="kn-ab-subnode" style="border-left:3px solid #10b981">
              <div class="kn-ab-sub-title">Cutpoint A: UAG ติดลบ (&lt; 0) → “neGUTive” = เสียทางลำไส้ / ให้ NSS!</div>
              <p class="kn-ab-why">ไตขับกรด NH₄⁺ ได้ปกติ → ตัวอย่างโรค: <strong>Diarrhea (ท้องเสีย)</strong>, Ureterosigmoidostomy, <strong>ให้ 0.9% NSS เยอะเกิน</strong> (Cl⁻ 154)</p>
              <div class="kn-ab-pts">${abPtBtn('ren-electrolyte', 'การ์ด Electrolyte')}</div>
            </div>
            <div class="kn-ab-subnode" style="border-left:3px solid #8b5cf6">
              <div class="kn-ab-sub-title">Cutpoint B: UAG เป็นบวก (&gt; 0) → ไตขับกรดไม่ได้ = RTA!</div>
              <p class="kn-ab-why"><strong>ตรวจต่อ #2:</strong> ดู <strong>Urine pH</strong> และ <strong>Serum K⁺ (Tropius)</strong> แยก 3 ชนิด:</p>
              <ul class="kn-ab-list">
                <li><strong>Urine pH &gt; 5.5 + K⁺ ↓ → RTA Type 1 (Distal · α-IC):</strong> H⁺-ATPase พัง + นิ่วแคลเซียม (CaPO₄)</li>
                <li><strong>Urine pH &lt; 5.5 + K⁺ ↓ → RTA Type 2 (Proximal · PCT):</strong> ดูด HCO₃⁻ กลับไม่ได้ = <strong>Fanconi / Acetazolamide</strong> (รั่ว Glucose/PO₄³⁻)</li>
                <li><strong>Urine pH &lt; 5.5 + K⁺ ↑ → RTA Type 4 (Hypoaldo):</strong> ขาด/ดื้อ Aldosterone (DM, ACEi, Spironolactone) — <em>HyperK ตัวเดียว!</em></li>
              </ul>
              <div class="kn-ab-cast">${abPvzChip('rta14', 'RTA 1 & 4', dark)}${abPvzChip('fanconi', 'Fanconi / RTA-2', dark)}${abDrugChip('acetaz', 'Acetazolamide', dark)}${abDrugChip('spiro', 'Spironolactone', dark)}${abHormoneChip('aldo', 'Aldo ↓ (RTA-4)', dark)}</div>
              <div class="kn-ab-pts">${abPtBtn('ren-electrolyte', 'การ์ด Electrolyte / RTA')}</div>
            </div>
          </div>
        </div>
      `;
    } else if (br === 'met_alk') {
      treeHtml = `
        <div class="kn-ab-node kn-ab-root" style="border-color:rgba(14,165,233,0.55)">
          <div class="kn-ab-node-hd">
            <span class="kn-ab-step" style="background:#0284c7">STEP 1–3</span>
            <strong>Metabolic Alkalosis (เบสเกิน หรือ เสียกรด HCl)</strong>
            <span class="kn-ab-cut">pH &gt; 7.45 · HCO₃⁻ &gt; 26 · ΔPaCO₂ = 0.7 × ΔHCO₃⁻</span>
          </div>
          <p class="kn-ab-why"><strong>Compensation:</strong> ปอดหายใจช้าลงเพื่อกัก CO₂ แต่ PaCO₂ มักไม่เกิน 55–60 mmHg เพราะภาวะพร่อง O₂ จะกระตุ้นให้หายใจต่อ</p>
          <div class="kn-ab-cast">${abIonChip('hco3', 'HCO₃⁻ สูง', dark)}${abIonChip('k', 'มักเกิดร่วมกับ HypoK!', dark)}${abIonChip('cl', 'Cl⁻ มักต่ำ', dark)}</div>
        </div>
        <div class="kn-ab-arrow">▼ Step 4: วัดความดันโลหิต (Blood Pressure) ก่อนเสมอ!</div>
        <div class="kn-ab-node" style="border-color:rgba(245,158,11,0.55)">
          <div class="kn-ab-node-hd">
            <span class="kn-ab-step" style="background:#f59e0b">STEP 4</span>
            <strong>เช็ก BP (ความดันโลหิต) เป็นด่านแรก!</strong>
            <span class="kn-ab-cut">BP สูง (≥ 140/90) vs BP ปกติ / ต่ำ</span>
          </div>
          <p class="kn-ab-why"><strong>เพราะอะไร:</strong> แยกกลุ่ม <strong>“น้ำเกิน / ฮอร์โมนดูดเกลือเกิน (Mineralocorticoid / ENaC)”</strong> ที่ห้ามให้น้ำเกลือ ออกจากกลุ่ม <strong>“ขาดน้ำ / เสียกรด / ท่อไตพัง”</strong></p>
        </div>
        <div class="kn-ab-split">
          <div class="kn-ab-col" style="border-color:rgba(239,68,68,0.5)">
            <div class="kn-ab-col-hd" style="background:rgba(239,68,68,0.14);color:${dark ? '#fca5a5' : '#b91c1c'}">
              <span><strong>BP สูง</strong> (Mineralocorticoid / ENaC Excess)</span>
              <span class="kn-ab-cut">ตรวจ Renin &amp; Aldo (ARR)</span>
            </div>
            <div class="kn-ab-subnode">
              <div class="kn-ab-sub-title">ตรวจต่อ: Plasma Renin (Jirachi) &amp; Aldosterone (Groudon)</div>
              <p class="kn-ab-why"><strong>เพราะอะไร:</strong> ดูว่าความดันสูง + K⁺ ต่ำ + เลือดเป็นด่าง มาจากต่อมหมวกไต, หลอดเลือดไตตีบ, หรือท่อ ENaC เปิดค้างเอง:</p>
              <ul class="kn-ab-list">
                <li><strong>Renin ↓ · Aldo ↑ (ARR สูง):</strong> <strong>Conn Syndrome</strong> (Primary Hyperaldosteronism · ก้อนต่อมหมวกไต)</li>
                <li><strong>Renin ↑ · Aldo ↑:</strong> <strong>Renal Artery Stenosis (RAS)</strong> (หลอดเลือดไตตีบ → JGA หลั่ง Renin พุ่ง · ได้ยิน Renal bruit)</li>
                <li><strong>Renin ↓ · Aldo ↓:</strong> <strong>Liddle Syndrome</strong> (ENaC เปิดค้างตลอด — รักษาด้วย Amiloride!), <strong>Cushing</strong>, หรือกิน <strong>ชะเอมเทศ (Licorice)</strong></li>
              </ul>
              <div class="kn-ab-cast">${abHormoneChip('renin', 'Renin', dark)}${abHormoneChip('aldo', 'Aldosterone', dark)}${abPvzChip('ras', 'RAS', dark)}${abPvzChip('liddle', 'Liddle', dark)}${abDrugChip('amiloride', 'Amiloride', dark)}</div>
              <div class="kn-ab-pts">${abPtBtn('ren-electrolyte', 'การ์ด Liddle / Electrolyte')}${abPtBtn('ren-aki', 'การ์ด RAS / AKI')}</div>
            </div>
          </div>

          <div class="kn-ab-col" style="border-color:rgba(14,165,233,0.5)">
            <div class="kn-ab-col-hd" style="background:rgba(14,165,233,0.14);color:${dark ? '#7dd3fc' : '#0369a1'}">
              <span><strong>BP ปกติ หรือ ต่ำ</strong> (Volume Depletion)</span>
              <span class="kn-ab-cut">ตรวจ Urine Cl⁻</span>
            </div>
            <div class="kn-ab-subnode" style="border-left:3px solid #10b981">
              <div class="kn-ab-sub-title">Cutpoint A: Urine Cl⁻ &lt; 20 mEq/L (Saline-Responsive)</div>
              <p class="kn-ab-why"><strong>เพราะอะไร:</strong> ร่างกายขาดน้ำและ Cl⁻ จนไตต้องหวง Cl⁻ ไว้สุดชีวิต (U_Cl ต่ำ) → ให้ <strong>0.9% NSS + KCl</strong> แล้วหาย!</p>
              <ul class="kn-ab-list">
                <li><strong>Vomiting (อาเจียนหนัก) / NG Suction:</strong> เสีย HCl ทางกระเพาะ → ไตดูด Na⁺ คู่ HCO₃⁻ กลับ</li>
              </ul>
              <div class="kn-ab-pts">${abPtBtn('ren-electrolyte', 'การ์ด Electrolyte')}</div>
            </div>
            <div class="kn-ab-subnode" style="border-left:3px solid #f59e0b">
              <div class="kn-ab-sub-title">Cutpoint B: Urine Cl⁻ &gt; 20 mEq/L (Saline-Resistant)</div>
              <p class="kn-ab-why"><strong>ตรวจต่อ:</strong> ดู <strong>Urine Ca²⁺ (Ninjask)</strong> &amp; <strong>Serum Mg²⁺ (Aron)</strong> แยกตำแหน่งท่อที่พัง:</p>
              <ul class="kn-ab-list">
                <li><strong>Urine Ca²⁺ ↑:</strong> <strong>Furosemide (Loop)</strong> หรือ <strong>Bartter Syndrome</strong> (พังที่ TAL · NKCC2)</li>
                <li><strong>Urine Ca²⁺ ↓ + Mg²⁺ ↓:</strong> <strong>Thiazide</strong> หรือ <strong>Gitelman Syndrome</strong> (พังที่ DCT · NCC)</li>
              </ul>
              <div class="kn-ab-cast">${abIonChip('ca', 'Urine Ca²⁺', dark)}${abIonChip('mg', 'Mg²⁺', dark)}${abPvzChip('bartter', 'Bartter', dark)}${abPvzChip('gitelman', 'Gitelman', dark)}${abDrugChip('furo', 'Furosemide', dark)}${abDrugChip('thiazide', 'Thiazide', dark)}</div>
              <div class="kn-ab-pts">${abPtBtn('ren-electrolyte', 'การ์ด Bartter / Gitelman')}</div>
            </div>
          </div>
        </div>
      `;
    } else if (br === 'resp_acid') {
      treeHtml = `
        <div class="kn-ab-node kn-ab-root" style="border-color:rgba(139,92,246,0.55)">
          <div class="kn-ab-node-hd">
            <span class="kn-ab-step" style="background:#7c3aed">STEP 1–2</span>
            <strong>Respiratory Acidosis (Hypoventilation · ปอดคั่ง CO₂)</strong>
            <span class="kn-ab-cut">Cutpoint: pH &lt; 7.35 &amp; PaCO₂ &gt; 45 mmHg</span>
          </div>
          <div class="kn-ab-cast">${abIonChip('h', 'H⁺ เพิ่มจาก CO₂ + H₂O', dark)}${abIonChip('hco3', 'ไตสร้าง HCO₃⁻ ชดเชยใน 3–5 วัน', dark)}</div>
        </div>
        <div class="kn-ab-arrow">▼ Step 3–4: เช็กกฎ 1 : 4 (Acute vs Chronic) + คำนวณ A-a Gradient</div>
        <div class="kn-ab-split">
          <div class="kn-ab-col" style="border-color:rgba(239,68,68,0.5)">
            <div class="kn-ab-col-hd" style="background:rgba(239,68,68,0.14);color:${dark ? '#fca5a5' : '#b91c1c'}">
              <span><strong>Acute</strong> (เพิ่งเป็น · ไตยังปรับไม่ทัน)</span>
              <span class="kn-ab-cut">HCO₃⁻ ↑ +1 ต่อ PaCO₂ ↑ 10</span>
            </div>
            <div class="kn-ab-subnode">
              <div class="kn-ab-sub-title">ตรวจต่อ: A-a Gradient + ระดับความรู้สึกตัว</div>
              <p class="kn-ab-why"><strong>เพราะอะไร:</strong> เพราะไตต้องใช้เวลา 3–5 วันในการดูด HCO₃⁻ เพิ่ม ทำให้ pH ตกฮวบเร็ว (pH ↓ 0.08 ต่อ PaCO₂ ↑ 10) — ถ้า <strong>A-a Gradient ปกติ</strong> = ศูนย์หายใจ/กล้ามเนื้อพัง · ถ้า <strong>A-a สูง</strong> = ปอดพัง/หอบจนหมดแรง!</p>
              <ul class="kn-ab-list">
                <li><strong>Opioid / Morphine Overdose:</strong> กดศูนย์หายใจ (A-a ปกติ · แก้ด้วย Naloxone)</li>
                <li><strong>Severe Asthma Fatigue:</strong> หอบเหนื่อยจน PaCO₂ เริ่มขึ้น (<em>Normal/High PaCO₂ ในคนหอบ = สัญญาณอันตรายใกล้หยุดหายใจ!</em>)</li>
                <li><strong>GBS / Myasthenia Gravis / Airway Obstruction</strong></li>
              </ul>
              <div class="kn-ab-pts">${abPtBtn('rs-asthma', 'การ์ด Severe Asthma')}</div>
            </div>
          </div>

          <div class="kn-ab-col" style="border-color:rgba(139,92,246,0.5)">
            <div class="kn-ab-col-hd" style="background:rgba(139,92,246,0.14);color:${dark ? '#d8b4fe' : '#6d28d9'}">
              <span><strong>Chronic</strong> (&gt; 3–5 วัน · ไตชดเชยเต็มที่)</span>
              <span class="kn-ab-cut">HCO₃⁻ ↑ +4 ต่อ PaCO₂ ↑ 10</span>
            </div>
            <div class="kn-ab-subnode">
              <div class="kn-ab-sub-title">กลไกไตชดเชย &amp; จุดระวังออกสอบ</div>
              <p class="kn-ab-why"><strong>เพราะอะไร:</strong> เซลล์ PCT &amp; α-IC ในไตขับ H⁺ ทิ้งและดูด <strong>HCO₃⁻ (Spheal)</strong> กลับจน pH เกือบปกติ (pH ↓ แค่ 0.03 ต่อ PaCO₂ ↑ 10)</p>
              <ul class="kn-ab-list">
                <li><strong>COPD (CO₂ Retainer):</strong> ห้ามให้ออกซิเจนแรงเกินไป! เป้า <strong>SpO₂ 88–92%</strong> (กัน Haldane effect &amp; V/Q mismatch)</li>
                <li><strong>Acute-on-Chronic:</strong> คนไข้ COPD เดิมมี HCO₃⁻ สูง แล้วติดเชื้อหอบหนักจน PaCO₂ พุ่งเพิ่มฉับพลัน</li>
                <li><strong>Obesity Hypoventilation (OHS) / Kyphoscoliosis</strong></li>
              </ul>
              <div class="kn-ab-pts">${abPtBtn('rs-copd', 'การ์ด COPD')}</div>
            </div>
          </div>
        </div>
      `;
    } else if (br === 'resp_alk') {
      treeHtml = `
        <div class="kn-ab-node kn-ab-root" style="border-color:rgba(16,185,129,0.55)">
          <div class="kn-ab-node-hd">
            <span class="kn-ab-step" style="background:#059669">STEP 1–2</span>
            <strong>Respiratory Alkalosis (Hyperventilation · เป่า CO₂ ทิ้งเร็วเกิน)</strong>
            <span class="kn-ab-cut">Cutpoint: pH &gt; 7.45 &amp; PaCO₂ &lt; 35 mmHg</span>
          </div>
          <p class="kn-ab-why"><strong>ข้อควรระวังอันดับ 1:</strong> อย่าเพิ่งสรุปว่าเป็น Panic/เครียด! ต้อง <strong>Rule out ภาวะอันตรายถึงชีวิตก่อนเสมอ</strong> (PE, Early Sepsis, Hypoxemia, Salicylate) ด้วย SpO₂ / A-a Gradient / Lactate</p>
          <div class="kn-ab-cast">${abIonChip('h', 'H⁺ ลดลง', dark)}${abIonChip('ca', 'Free Ca²⁺ ต่ำ → มือจีบ!', dark)}${abIonChip('alb', 'Albumin จับ Ca²⁺ แน่นขึ้น', dark)}</div>
        </div>
        <div class="kn-ab-arrow">▼ Step 3–4: เช็กกฎ 2 : 5 (Acute vs Chronic)</div>
        <div class="kn-ab-split">
          <div class="kn-ab-col" style="border-color:rgba(16,185,129,0.5)">
            <div class="kn-ab-col-hd" style="background:rgba(16,185,129,0.14);color:${dark ? '#6ee7b7' : '#047857'}">
              <span><strong>Acute</strong> (เพิ่งเป่า CO₂ ทิ้งฉับพลัน)</span>
              <span class="kn-ab-cut">HCO₃⁻ ↓ −2 ต่อ PaCO₂ ↓ 10</span>
            </div>
            <div class="kn-ab-subnode">
              <div class="kn-ab-sub-title">ตรวจต่อ: SpO₂ · D-dimer/CTPA · Lactate · ประวัติยา</div>
              <p class="kn-ab-why"><strong>ผลต่อไอออน:</strong> เลือดเป็นด่างเร็ว → H⁺ หลุดจาก Albumin (Wailord) → Ca²⁺ (Ninjask) วิ่งไปจับ Albumin แทน → <strong>Ionized Ca²⁺ ต่ำ → ชาปาก / มือจีบ (Tetany)!</strong></p>
              <ul class="kn-ab-list">
                <li><strong>Pulmonary Embolism (PE):</strong> หอบเฉียบพลัน + Hypoxemia + A-a Gradient สูง</li>
                <li><strong>Early Sepsis / Pneumonia:</strong> กระตุ้นศูนย์หายใจก่อนที่ Lactate จะพุ่ง</li>
                <li><strong>Early Salicylate (Aspirin):</strong> กระตุ้น Medulla โดยตรง (ก่อนเปลี่ยนเป็น HAGMA)</li>
                <li><strong>Early Asthma / Panic Attack</strong></li>
              </ul>
              <div class="kn-ab-pts">${abPtBtn('rs-pe', 'การ์ด PE')}${abPtBtn('id-sepsis', 'การ์ด Sepsis')}${abPtBtn('rs-asthma', 'การ์ด Asthma')}</div>
            </div>
          </div>

          <div class="kn-ab-col" style="border-color:rgba(14,165,233,0.5)">
            <div class="kn-ab-col-hd" style="background:rgba(14,165,233,0.14);color:${dark ? '#7dd3fc' : '#0369a1'}">
              <span><strong>Chronic</strong> (&gt; 3–5 วัน · ไตขับ HCO₃⁻ ทิ้ง)</span>
              <span class="kn-ab-cut">HCO₃⁻ ↓ −5 ต่อ PaCO₂ ↓ 10</span>
            </div>
            <div class="kn-ab-subnode">
              <div class="kn-ab-sub-title">กลไก &amp; ตัวอย่างภาวะเรื้อรัง</div>
              <p class="kn-ab-why"><strong>เพราะอะไร:</strong> ไตลดการดูด <strong>HCO₃⁻ (Spheal)</strong> กลับจน pH เกือบกลับมาปกติ (pH ↑ แค่ 0.03 ต่อ PaCO₂ ↓ 10)</p>
              <ul class="kn-ab-list">
                <li><strong>Pregnancy (ตั้งครรภ์):</strong> Progesterone กระตุ้นศูนย์หายใจ (PaCO₂ ปกติของคนท้อง ≈ 30!)</li>
                <li><strong>High Altitude (ที่สูง):</strong> O₂ บาง → หายใจเร็วเรื้อรัง (ยาป้องกัน AMS = <strong>Acetazolamide</strong> ช่วยขับ HCO₃⁻!)</li>
                <li><strong>Cirrhosis / Hepatic Encephalopathy</strong></li>
              </ul>
              <div class="kn-ab-cast">${abIonChip('hco3', 'ไตขับ HCO₃⁻ ทิ้ง', dark)}${abDrugChip('acetaz', 'Acetazolamide (AMS)', dark)}</div>
            </div>
          </div>
        </div>
      `;
    } else {
      const res = analyzeABG(ui.abVals);
      treeHtml = `
        <div class="kn-ab-calc">
          <div style="font-weight:800;font-size:12.5px;margin-bottom:6px">${ic('bulb')} เลือกเคสจำลองข้อสอบ NLE (กดเพื่อเติมค่าอัตโนมัติ) หรือพิมพ์ค่า Lab เอง:</div>
          <div class="kn-pills-row" style="margin-bottom:10px">
            ${AB_PRESETS.map(p => `<button type="button" class="kn-pill-btn" data-ab-preset="${p.id}">${p.label}</button>`).join('')}
          </div>
          <div class="kn-ab-inputs">
            <label><span>pH <small>(7.35–7.45)</small></span><input type="number" step="0.01" data-ab-in="ph" value="${ui.abVals.ph}"></label>
            <label><span>PaCO₂ <small>(35–45)</small></span><input type="number" step="1" data-ab-in="pco2" value="${ui.abVals.pco2}"></label>
            <label><span>HCO₃⁻ <small>(22–26)</small></span><input type="number" step="1" data-ab-in="hco3" value="${ui.abVals.hco3}"></label>
            <label><span>Na⁺ <small>(135–145)</small></span><input type="number" step="1" data-ab-in="na" value="${ui.abVals.na}"></label>
            <label><span>Cl⁻ <small>(98–106)</small></span><input type="number" step="1" data-ab-in="cl" value="${ui.abVals.cl}"></label>
            <label><span>Albumin <small>(4.0 g/dL)</small></span><input type="number" step="0.1" data-ab-in="alb" value="${ui.abVals.alb}"></label>
          </div>
          <div class="kn-ab-result" id="knAbResult">
            ${res.error ? `<div style="color:#ef4444;font-weight:700">${res.error}</div>` : `
              <div class="kn-ab-res-top">
                <div>
                  <span class="kn-badge" style="margin-right:6px">${res.status}</span>
                  <strong style="font-size:14.5px;color:var(--kn-accent)">${res.primary}</strong>
                </div>
                <button type="button" class="kn-mini-btn pri" data-ab-branch="${res.branch}">ดู Flowchart สายนี้แบบเต็ม ${ic('ext')}</button>
              </div>
              <div class="kn-ab-res-row"><strong>Step 3 (Compensation):</strong> ${res.compTitle}<div style="margin-top:2px;color:var(--kn-muted)">${res.compDetail}</div></div>
              ${res.rawAG !== null ? `<div class="kn-ab-res-row"><strong>Step 4 (Anion Gap):</strong> AG ดิบ = <strong>${res.rawAG}</strong>${res.albVal < 4 ? ` → แก้ Albumin (${res.albVal}) = <strong style="color:#f59e0b">${res.corrAG}</strong>` : ` (Albumin ${res.albVal} ปกติ)`}</div>` : ''}
              <div class="kn-ab-res-row"><strong>ตรวจอะไรต่อ &amp; เพราะอะไร:</strong> ${res.nextStep}</div>
              ${res.ptLinks && res.ptLinks.length ? `<div class="kn-ab-pts" style="margin-top:8px">${res.ptLinks.map(([id, lb]) => abPtBtn(id, 'การ์ด ' + lb)).join('')}</div>` : ''}
            `}
          </div>
        </div>
      `;
    }

    return `
      <div class="kn-card" style="border-color:rgba(56,189,248,0.45)">
        <h2 class="kn-seg-title" style="margin-bottom:4px">${ic('scale')} 5-Step Acid–Base Flowchart (Cutpoint → ตรวจอะไรต่อ → เพราะอะไร → การ์ดคนไข้)</h2>
        <p class="kn-subtxt" style="margin-bottom:10px">กดเลือกสายที่ต้องการทบทวน หรือกดแท็บที่ 5 เพื่อลองกรอกค่า ABG คำนวณ Winter / Corrected AG / Delta Ratio อัตโนมัติ (กดไอคอนยา/โรค/การ์ดคนไข้เพื่อกระโดดดูรายละเอียดได้ทันที)</p>
        <div class="kn-ab-triage">
          <div class="kn-ab-tri-item" style="border-color:rgba(239,68,68,0.45)"><strong>pH &lt; 7.35</strong><span>Acidemia (H⁺ ↑)</span></div>
          <div class="kn-ab-tri-item" style="border-color:rgba(245,158,11,0.5)"><strong>pH 7.35 – 7.45</strong><span>Normal หรือ Mixed! (เช็ก AG เสมอ)</span></div>
          <div class="kn-ab-tri-item" style="border-color:rgba(14,165,233,0.45)"><strong>pH &gt; 7.45</strong><span>Alkalemia (H⁺ ↓)</span></div>
        </div>
        <div class="kn-ab-tabs">
          ${tabs.map(t => `
            <button type="button" class="kn-ab-tab ${br === t.id ? 'active' : ''}" data-ab-branch="${t.id}" style="--ab-col:${t.accent}">
              <div class="kn-ab-tab-title">${t.title}</div>
              <div class="kn-ab-tab-cut">${t.cut}</div>
              <div class="kn-ab-tab-sub">${t.sub}</div>
            </button>
          `).join('')}
        </div>
        <div class="kn-ab-stage">${treeHtml}</div>
      </div>
    `;
  }

  // 3. MAIN PAGE RENDERER (Supports Full-Page, Resizable Side Panel & Persistent Last State!)
  const KN_STATE_KEY = 'nle-tb-kissnie-ui';
  function loadSavedUI() {
    try { return JSON.parse(localStorage.getItem(KN_STATE_KEY) || '{}') || {}; } catch (_) { return {}; }
  }
  function saveUI(u) {
    try { localStorage.setItem(KN_STATE_KEY, JSON.stringify(u)); } catch (_) {}
  }

  function renderKissniePage(container, opts) {
    const o = opts || {};
    const saved = loadSavedUI();
    const ui = {
      tab: o.focusTab || saved.tab || 'map',
      seg: o.focusSeg || saved.seg || 'tal',
      drugSim: saved.drugSim || null,
      sensorId: saved.sensorId || null,
      khId: saved.khId || null,
      glomMode: saved.glomMode || 'normal',
      pvzId: saved.pvzId || 'goodpasture',
      pvzFilter: saved.pvzFilter || 'all',
      drugFilter: saved.drugFilter || 'all',
      raas: saved.raas || 'none',
      dy: saved.dy || 'diarrhea',
      abBranch: saved.abBranch || 'met_acid',
      abVals: Object.assign({ ph: 7.30, pco2: 30, hco3: 14, na: 138, cl: 92, alb: 4.0 }, saved.abVals || {}),
      overlays: Object.assign({ drugs: true, hormones: true, sensors: true, osm: true, dz: true }, saved.overlays || {})
    };
    saveUI(ui);

    function openDrugTarget(pokedrugId, dbHash) {
      if (pokedrugId) {
        if (typeof o.onOpenDrug === 'function') o.onOpenDrug(pokedrugId);
        else location.hash = '#/pokedrug?drug=' + encodeURIComponent(pokedrugId);
      } else {
        location.hash = dbHash || '#/drugs/b9';
      }
    }

    function draw() {
      const dark = isDarkNow();
      const seg = SEGMENTS[ui.seg] || SEGMENTS.tal;
      const simDrug = seg.drugs.find(d => d.id === ui.drugSim) || null;
      const activeSensor = ui.sensorId ? SENSOR_BY_ID[ui.sensorId] : null;
      const activeKH = ui.khId ? KIDNEY_HORMONE_BY_ID[ui.khId] : null;
      const curRaas = RAAS_DRUGS.find(d => d.id === ui.raas) || RAAS_DRUGS[0];
      const curDY = DY_CASES.find(c => c.id === ui.dy) || DY_CASES[1];

      let bodyHtml = '';
      if (ui.tab === 'map') {
        bodyHtml = `
          <div class="kn-bar">
            <div class="kn-ov-group">
              <span style="font-size:11.5px;font-weight:700;color:var(--kn-muted)">Layer แผนที่:</span>
              <button type="button" class="kn-ov-btn ${ui.overlays.sensors !== false ? '' : 'off'}" data-ov="sensors">${ic('radar')} Sensor (แสงรุ้ง)</button>
              <button type="button" class="kn-ov-btn ${ui.overlays.hormones !== false ? '' : 'off'}" data-ov="hormones">${ic('star')} ฮอร์โมน (ดาว)</button>
              <button type="button" class="kn-ov-btn ${ui.overlays.drugs ? '' : 'off'}" data-ov="drugs">${ic('heart')} ยาขับปัสสาวะ</button>
              <button type="button" class="kn-ov-btn ${ui.overlays.osm ? '' : 'off'}" data-ov="osm">${ic('drop')} Osmolality</button>
              <button type="button" class="kn-ov-btn ${ui.overlays.dz ? '' : 'off'}" data-ov="dz">${ic('steth')} โรคพังตรงไหน</button>
            </div>
            <span style="font-size:11.5px;color:var(--kn-muted)">คลิกด่านหรือ Sensor บน Nephron เพื่อดูรายละเอียด</span>
          </div>

          <div class="kn-sky">
            ${renderNephronMapSVG(ui.seg, ui.overlays, dark)}
            <div class="kn-seg-pills">
              ${Object.values(SEGMENTS).map(s => `<button type="button" class="kn-seg-pill ${ui.seg === s.id ? 'active' : ''}" data-seg="${s.id}">${s.name.split('(')[0].trim()}</button>`).join('')}
            </div>
          </div>

          <div class="kn-card">
            <div class="kn-seg-hd">
              <div>
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                  <h2 class="kn-seg-title">${seg.name}</h2>
                  <span class="kn-badge">${seg.badge}</span>
                  <span class="kn-badge" style="background:rgba(245,158,11,0.15);color:#f59e0b;border-color:rgba(245,158,11,0.35)">${ic('drop')} ${seg.osm}</span>
                </div>
                <p class="kn-subtxt">${seg.summary}</p>
              </div>
              <div class="kn-ch-legend">
                <span class="kn-ch-chip kn-ch-sym">Symport</span>
                <span class="kn-ch-chip kn-ch-anti">Antiport</span>
                <span class="kn-ch-chip kn-ch-chan">Channel</span>
                <span class="kn-ch-chip kn-ch-atp">ATPase</span>
                <span class="kn-ch-chip kn-ch-para">Paracellular</span>
              </div>
            </div>

            ${seg.id === 'glom' ? `
              <div class="kn-canvas-wrap" style="border-color:rgba(139,92,246,0.45)">
                <div class="kn-canvas-hint" style="align-items:center">
                  <span style="font-weight:800;color:var(--kn-fg)">ชั้นเนื้อเยื่อการกรอง Glomerular Filtration Barrier (3 ชั้น: Endothelium · GBM ประจุลบ · Podocyte)</span>
                  <div style="display:flex;gap:5px;flex-wrap:wrap">
                    <button type="button" class="kn-mini-btn ${ui.glomMode === 'normal' ? 'pri' : ''}" data-gmode="normal">ปกติ (กั้นครบ 3 ชั้น)</button>
                    <button type="button" class="kn-mini-btn ${ui.glomMode === 'nephrotic' ? 'pri' : ''}" data-gmode="nephrotic">Nephrotic (เสียประจุลบ/Podocyte)</button>
                    <button type="button" class="kn-mini-btn ${ui.glomMode === 'nephritic' ? 'pri' : ''}" data-gmode="nephritic">Nephritic / AGN (อักเสบ RBC รั่ว)</button>
                  </div>
                </div>
                ${renderGlomBarrierSVG(ui.glomMode, dark, ui.pvzId)}
                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;margin-top:8px;font-size:11.5px">
                  <div class="kn-rta-card" style="border-color:rgba(244,63,94,0.45)"><strong>1. Fenestrated Endothelium (70–100 nm)</strong><div>กั้นเซลล์เม็ดเลือด: <strong>Volcarona (RBC)</strong> &amp; <strong>Klink (WBC/Plt)</strong></div></div>
                  <div class="kn-rta-card" style="border-color:rgba(139,92,246,0.45)"><strong>2. GBM ประจุลบ (Heparan SO₄ −)</strong><div>ผลัก <strong>Whimsicott (Albumin −)</strong> และกั้น <strong>Swoobat (IgG)</strong></div></div>
                  <div class="kn-rta-card" style="border-color:rgba(245,158,11,0.45)"><strong>3. Podocyte Slit (Nephrin 4–14 nm)</strong><div>ด่านสุดท้ายกั้น <strong>Solosis (โปรตีนเล็ก)</strong> · ส่วนน้ำ/ไอออนเล็กผ่าน 100%</div></div>
                </div>
              </div>

              ${(() => {
                const pvzList = ui.pvzFilter === 'all' ? GLOM_DISEASES : GLOM_DISEASES.filter(d => d.syn.includes(ui.pvzFilter));
                const pvzF = [
                  { id: 'all', lbl: 'ทั้งหมด (10)' },
                  { id: 'Nephrotic', lbl: 'Nephrotic' },
                  { id: 'Nephritic', lbl: 'Nephritic' },
                  { id: 'RPGN', lbl: 'RPGN (Lv.4–5)' }
                ];
                return `<div class="kn-card" style="border-color:rgba(251,146,60,0.45)">
                  <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px">
                    <div>
                      <h3 style="margin:0;font-size:14px;font-weight:800">${ic('steth')} ตารางรวม 10 โรค Glomerulus × ปืน PvZ (เรียงความแรง Lv.1 → Lv.5)</h3>
                      <div style="font-size:11.5px;color:var(--kn-muted)">ปืนไร้กรอบ + แสงไฟแดง-ส้ม-เหลืองปักอยู่บนชั้นกรองครบทุกตัวด้านบน · กดแถวไหนเพื่อเน้นตัวนั้นบนแผนที่</div>
                    </div>
                    <div style="display:flex;gap:5px;flex-wrap:wrap">
                      ${pvzF.map(f => `<button type="button" class="kn-mini-btn ${ui.pvzFilter === f.id ? 'pri' : ''}" data-pvz-flt="${f.id}">${f.lbl}</button>`).join('')}
                    </div>
                  </div>

                  <div class="kn-tbl-wrap">
                    <table class="kn-tbl">
                      <thead>
                        <tr>
                          <th>ปืน PvZ &amp; โรค</th>
                          <th>ตำแหน่งพัง / Deposit</th>
                          <th>LM · IF · EM (Patho Keyword)</th>
                          <th>Clue ออกสอบ NLE</th>
                        </tr>
                      </thead>
                      <tbody>
                        ${pvzList.map(d => `
                          <tr data-pick-pvz="${d.id}" style="cursor:pointer;${ui.pvzId === d.id ? 'background:rgba(249,115,22,0.14);' : ''}">
                            <td>
                              <div style="display:flex;align-items:center;gap:8px">
                                ${renderPvzStageSVG(d, dark, 52)}
                                <div>
                                  <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin-bottom:2px">
                                    <span class="kn-pt-code" style="background:${d.color}">Lv.${d.power}</span>
                                    <span style="font-size:10.5px;color:var(--kn-muted);font-weight:700">${d.plant}</span>
                                  </div>
                                  <div style="font-weight:800;line-height:1.25">${d.name}</div>
                                  <div style="font-size:10.5px;color:var(--kn-muted)">${d.syn}</div>
                                </div>
                              </div>
                            </td>
                            <td style="font-weight:700;color:#f59e0b">${d.where}</td>
                            <td style="font-size:11.5px">
                              <div><strong style="color:#38bdf8">LM:</strong> ${d.lm}</div>
                              <div><strong style="color:#10b981">IF:</strong> ${d.ifRes}</div>
                              <div><strong style="color:#a855f7">EM:</strong> ${d.em}</div>
                            </td>
                            <td style="font-size:11.5px;max-width:220px">${d.clue}</td>
                          </tr>
                        `).join('')}
                      </tbody>
                    </table>
                  </div>
                </div>`;
              })()}
            ` : ''}

            <div class="kn-canvas-wrap">
              <div class="kn-canvas-hint">
                <span>คลิกที่ <strong>Sensor (แสงรุ้ง)</strong> · <strong>กรอบหัวใจยา</strong> · <strong>กรอบดาวฮอร์โมน</strong> บนภาพท่อเพื่อดูกลไก</span>
                <span>วงกลม = ไอออน · หัวใจ = ยา · ดาว = ฮอร์โมน · ลอยแสงรุ้ง = Sensor</span>
              </div>
              ${renderTubuleSVG(seg, ui.drugSim, ui.sensorId, dark)}
            </div>

            ${activeKH ? `
              <div class="kn-sensor-box" style="border-color:rgba(254,240,138,0.65);background:rgba(254,240,138,0.10)">
                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:6px">
                  <div style="display:flex;align-items:center;gap:10px">
                    <svg viewBox="-42 -36 84 78" width="66" height="62" style="flex-shrink:0">${kidneyStarSVG(activeKH, 0, -4, 0.96, dark, '')}</svg>
                    <div>
                      <div style="font-weight:800;font-size:13.5px">${ic('star')} ฮอร์โมนที่ไตสร้างเอง: ${activeKH.name} <span class="kn-badge">${activeKH.poke} ${activeKH.num}</span></div>
                      <div style="font-size:11.5px;color:var(--kn-muted)"><strong>เซลล์ที่สร้าง:</strong> ${activeKH.cell} · <strong>อวัยวะเป้าหมาย:</strong> ${activeKH.organLabel}</div>
                    </div>
                  </div>
                  <button type="button" class="kn-btn-sec" data-clear-kh="1">ปิด</button>
                </div>
                <div style="margin-bottom:4px"><strong>หน้าที่:</strong> ${activeKH.role}</div>
                <div style="font-size:12px"><strong>ขาดแล้วเป็นอะไร / จุดสอบ:</strong> ${activeKH.deficit}</div>
              </div>
            ` : ''}

            ${activeSensor ? `
              <div class="kn-sensor-box">
                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:6px">
                  <div style="display:flex;align-items:center;gap:10px">
                    <svg viewBox="-65 -65 130 130" width="64" height="64" style="flex-shrink:0">${renderSensorFloatingSVG(activeSensor.id, 0, -4, 0.9, false, dark, 'box', '')}</svg>
                    <div>
                      <div style="font-weight:800;font-size:13.5px">${ic('radar')} ${activeSensor.name} <span class="kn-badge">${activeSensor.poke} ${activeSensor.num}</span></div>
                      <div style="font-size:11.5px;color:var(--kn-muted)"><strong>ตำแหน่ง:</strong> ${activeSensor.site}</div>
                    </div>
                  </div>
                  <button type="button" class="kn-btn-sec" data-clear-sensor="1">ปิด</button>
                </div>
                <div style="margin-bottom:6px"><strong>ตรวจจับ:</strong> ${activeSensor.detects}</div>
                <div style="font-weight:800;font-size:12px;color:#f59e0b">${ic('star')} กระตุ้นฮอร์โมน:</div>
                <div class="kn-sensor-h-grid">
                  ${activeSensor.hormones.map(h => `<div class="kn-sensor-h-card"><div style="font-weight:800;color:#f59e0b">${ic('star')} ${h.name}</div><div style="color:var(--kn-muted);margin-top:2px">${h.role}</div></div>`).join('')}
                </div>
                <div style="font-size:12px"><strong>จุดสอบ / คลินิก:</strong> ${activeSensor.clinical}</div>
              </div>
            ` : ''}

            ${simDrug ? `
              <div class="kn-sim-box ${simDrug.kind === 'enhance' ? 'enhance' : ''}">
                <div>
                  <div style="font-weight:800;margin-bottom:3px">${ic('heart')} ${simDrug.kind === 'inhibit' ? 'กำลังจำลองการบล็อก:' : 'กำลังจำลองการกระตุ้น:'} ${simDrug.name}</div>
                  <div><strong>${ic('pulse')} เลือด:</strong> ${simDrug.blood}</div>
                  <div><strong>${ic('flask')} ปัสสาวะ:</strong> ${simDrug.urine}</div>
                </div>
                <div class="kn-sim-acts">
                  <button type="button" class="kn-btn-pri" data-open-drug="${simDrug.pokedrugId || ''}" data-open-db="${simDrug.dbHash || '#/drugs/b9'}">${simDrug.pokedrugId ? 'เปิดใน Pokedrug' : 'เปิดหน้ายา B9'} ${ic('ext')}</button>
                  <button type="button" class="kn-btn-sec" data-clear-sim="1">ปิดการจำลอง</button>
                </div>
              </div>
            ` : ''}

            <div class="kn-pearl">${ic('bulb')} <span>${seg.pearl}</span></div>

            ${(() => {
              const segTubDz = TUBULE_DISEASES.filter(d => d.seg === seg.id);
              if (!segTubDz.length) return '';
              return `<div class="kn-card" style="border-color:rgba(251,146,60,0.45);margin-bottom:12px">
                <h3 style="margin:0 0 8px;font-size:13.5px;font-weight:800">${ic('steth')} โรคที่พังในส่วนนี้ (PvZ แสงไฟแดง-ส้ม-เหลือง · ${segTubDz.length} โรค)</h3>
                <div class="kn-tbl-wrap">
                  <table class="kn-tbl">
                    <thead>
                      <tr>
                        <th>ตัวละคร PvZ &amp; โรค</th>
                        <th>กลไกที่พัง</th>
                        <th>Lab / Patho Keyword ออกสอบ</th>
                        <th>Clue / การรักษา</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${segTubDz.map(d => `
                        <tr>
                          <td>
                            <div style="display:flex;align-items:center;gap:8px">
                              ${renderPvzStageSVG(d, dark, 52)}
                              <div>
                                <div style="display:flex;align-items:center;gap:4px;margin-bottom:2px">
                                  <span class="kn-pt-code" style="background:${d.color}">Lv.${d.power}</span>
                                  <span style="font-size:10.5px;color:var(--kn-muted);font-weight:700">${d.plant}</span>
                                </div>
                                <div style="font-weight:800">${d.name}</div>
                              </div>
                            </div>
                          </td>
                          <td>${d.mech}</td>
                          <td style="font-weight:700;color:#f59e0b">${d.kw}</td>
                          <td style="font-size:11.5px">${d.clue}</td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              </div>`;
            })()}

            <h3 class="kn-pt-hd"><span>${ic('heart')} ยา &amp; ฮอร์โมนที่ออกฤทธิ์ตรงจุดนี้ (กดลิงก์ไปหน้ายาได้เหมือนคนไข้)</span><button type="button" class="kn-mini-btn" data-kn-tab="drugs">ดูตารางเทียบยาทั้งหมด ${ic('ext')}</button></h3>
            <div class="kn-drug-grid">
              ${seg.drugs.map(d => {
                const isOn = ui.drugSim === d.id;
                const isEnh = d.kind === 'enhance';
                return `<div class="kn-drug-card ${isOn ? 'sim-on' : ''} ${isEnh ? 'enhance' : ''}">
                  <div class="kn-drug-heart-ava" data-drug-sim="${d.id}" title="กดเพื่อจำลองผลบนภาพท่อ">${standaloneHeartIconSVG(d, dark, 56)}</div>
                  <div class="kn-pt-body">
                    <div class="kn-pt-top">
                      <strong style="font-size:12.5px">${d.name}</strong>
                      <span class="kn-pt-code" style="background:${isEnh ? '#10b981' : '#ef4444'}">${isEnh ? 'เสริม (+)' : 'ยับยั้ง (−)'}</span>
                    </div>
                    <div style="font-size:11px;margin-bottom:2px"><strong>เลือด:</strong> ${d.blood}</div>
                    <div style="font-size:11px;color:var(--kn-muted)"><strong>ปัสสาวะ:</strong> ${d.urine}</div>
                    <div class="kn-drug-acts">
                      <button type="button" class="kn-mini-btn" data-drug-sim="${d.id}">${isOn ? 'ปิดจำลอง' : 'จำลองบนท่อ'}</button>
                      <button type="button" class="kn-mini-btn pri" data-open-drug="${d.pokedrugId || ''}" data-open-db="${d.dbHash || '#/drugs/b9'}">${d.pokedrugId ? 'เปิดใน Pokedrug' : 'เปิดหน้ายา B9'} ${ic('ext')}</button>
                    </div>
                  </div>
                </div>`;
              }).join('')}
            </div>

            <h3 class="kn-pt-hd"><span>${ic('steth')} การ์ดคนไข้ที่พังตรงจุดนี้ (Doctor Mode)</span><span style="font-weight:600;color:var(--kn-muted)">กดการ์ดเพื่อเปิดหน้าคนไข้</span></h3>
            <div class="kn-pt-grid">
              ${seg.patients.map(pt => `
                <button type="button" class="kn-pt-card" data-open-pt="${pt.dmId || pt.id}">
                  <div class="kn-pt-ava">${patientPortraitSVG(pt.art, pt.accent)}</div>
                  <div class="kn-pt-body">
                    <div class="kn-pt-top">
                      <span class="kn-pt-code" style="background:${pt.accent}">${pt.code}</span>
                      <span class="kn-pt-go">เปิดการ์ด ${ic('ext')}</span>
                    </div>
                    <div class="kn-pt-title">${pt.title}</div>
                    <div class="kn-pt-sub">${pt.sub}</div>
                    <p class="kn-pt-broken">${pt.broken}</p>
                  </div>
                </button>
              `).join('')}
            </div>
          </div>
        `;
      } else if (ui.tab === 'drugs') {
        const filters = [
          { id: 'all', label: 'ทั้งหมด (19)' },
          { id: 'inhibit', label: 'หัวใจแดง (−) ยับยั้ง' },
          { id: 'hormone', label: 'กรอบดาว (ฮอร์โมนทั้งหมด)' },
          { id: 'kidney', label: 'ดาวเหลืองอ่อน (ไตสร้างเอง)' },
          { id: 'hyperk', label: 'ทำ K⁺ สูง (HyperK)' },
          { id: 'hypok', label: 'ทำ K⁺ ต่ำ (HypoK)' },
          { id: 'ca', label: 'เทียบผล Ca²⁺' }
        ];
        const rows = ui.drugFilter === 'all'
          ? DRUG_COMPARE_ROWS
          : DRUG_COMPARE_ROWS.filter(r => r.tags.includes(ui.drugFilter));
        bodyHtml = `
          <div class="kn-card">
            <h2 class="kn-seg-title" style="margin-bottom:4px">${ic('heart')} ตารางเทียบยาไต &amp; ยาขับปัสสาวะ (ไอคอนหัวใจ)</h2>
            <p class="kn-subtxt" style="margin-bottom:10px">หัวใจแดง (−) = ยับยั้ง · หัวใจเขียว (+) = เสริม/กระตุ้น · กดตำแหน่งเพื่อซูมไปด่านนั้น หรือกดปุ่มขวาสุดเพื่อเปิดหน้ายา</p>
            <div class="kn-pills-row">
              ${filters.map(f => `<button type="button" class="kn-pill-btn ${ui.drugFilter === f.id ? 'active' : ''}" data-dflt="${f.id}">${f.label}</button>`).join('')}
            </div>
            <div class="kn-tbl-wrap">
              <table class="kn-tbl">
                <thead>
                  <tr>
                    <th>ยา / ไอคอนหัวใจ</th>
                    <th>ตำแหน่ง / Channel</th>
                    <th>K⁺ · Ca²⁺ · Acid-Base</th>
                    <th>โรคที่เลียนแบบ</th>
                    <th>SE จุดสอบ &amp; การใช้</th>
                    <th>หน้ายา</th>
                  </tr>
                </thead>
                <tbody>
                  ${rows.map(r => {
                    const khObj = r.isKidneyMade ? KIDNEY_HORMONE_BY_ID[r.id] : null;
                    const iconHtml = khObj
                      ? `<svg viewBox="-34 -32 68 62" width="46" height="44" style="display:block;flex-shrink:0">${kidneyStarSVG(khObj, 0, -4, 0.85, dark, '')}</svg>`
                      : standaloneHeartIconSVG(r, dark, 42);
                    const jumpAttr = khObj
                      ? `data-map-kh="${khObj.id}" data-map-seg="${khObj.seg}"`
                      : `data-jump-seg="${r.seg}" data-jump-drug="${r.id}"`;
                    return `
                    <tr>
                      <td>
                        <div style="display:flex;align-items:center;gap:8px">
                          ${iconHtml}
                          <div>
                            <div style="font-weight:800">${r.name}</div>
                            <div style="font-size:11px;color:var(--kn-muted)">${r.sub}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <button type="button" class="kn-mini-btn" ${jumpAttr}>${r.segLabel}</button>
                      </td>
                      <td>
                        <div><span class="kn-tag ${r.k.includes('↑') ? 'kn-tag-up' : r.k.includes('↓') ? 'kn-tag-down' : 'kn-tag-grn'}">${r.k}</span></div>
                        <div><span class="kn-tag ${r.ca.includes('↑') ? 'kn-tag-amb' : r.ca.includes('↓') ? 'kn-tag-down' : ''}">${r.ca}</span></div>
                        <div style="font-size:11px;color:var(--kn-muted)">${r.ab}</div>
                      </td>
                      <td style="font-weight:700">${r.mimic}</td>
                      <td style="font-size:11.5px;max-width:240px">${r.se}</td>
                      <td>
                        <button type="button" class="kn-mini-btn pri" data-open-drug="${r.pokedrugId || ''}" data-open-db="${r.dbHash || '#/drugs/b9'}">${r.pokedrugId ? 'Pokedrug' : (khObj ? 'เนื้อหา B9' : 'ยา B9')} ${ic('ext')}</button>
                      </td>
                    </tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `;
      } else if (ui.tab === 'raas') {
        bodyHtml = `
          <div class="kn-card">
            <h2 class="kn-seg-title" style="margin-bottom:4px">${ic('cycle')} RAAS Cascade — คลิกยาเพื่อดูจุดตัดวงจร</h2>
            <p class="kn-subtxt" style="margin-bottom:10px">ตับ (Angiotensinogen) → ไต/JGA (Renin) → ปอด (ACE) → Ang II ทำ 6 อย่าง</p>
            <div class="kn-pills-row">
              ${RAAS_DRUGS.map(d => `<button type="button" class="kn-pill-btn ${ui.raas === d.id ? 'active-red' : ''}" data-raas="${d.id}">${d.name}</button>`).join('')}
            </div>
            <div class="kn-canvas-wrap">${renderRAASSVG(curRaas.cut, dark)}</div>
            <div class="kn-pearl" style="margin-bottom:0">${ic('bulb')} <span><strong>ผลของจุดตัด:</strong> ${curRaas.info}</span></div>
          </div>
        `;
      } else if (ui.tab === 'acid') {
        bodyHtml = `
          ${renderAcidBaseFlowchart(ui, dark)}

          <div class="kn-card">
            <h2 class="kn-seg-title" style="margin-bottom:4px">${ic('box')} Darrow–Yannet Simulator (ICF vs ECF)</h2>
            <p class="kn-subtxt" style="margin-bottom:10px">แกน X = ปริมาตรน้ำ (Volume) · แกน Y = Osmolality · เส้นประ = ปกติ (300 mOsm)</p>
            <div class="kn-pills-row">
              ${DY_CASES.map(c => `<button type="button" class="kn-pill-btn ${ui.dy === c.id ? 'active' : ''}" data-dy="${c.id}">${c.name}</button>`).join('')}
            </div>
            <div class="kn-dy-grid">
              <div class="kn-canvas-wrap" style="margin-bottom:0">${renderDYSVG(curDY, dark)}</div>
              <div>
                <div class="kn-card" style="margin-bottom:10px;border-color:rgba(56,189,248,0.45)">
                  <div style="font-weight:800;color:var(--kn-accent);margin-bottom:4px">${curDY.name}</div>
                  <div class="kn-badge" style="margin-bottom:6px;display:inline-block">${curDY.tag}</div>
                  <p style="margin:0;font-size:12.5px">${curDY.why}</p>
                </div>
                <div class="kn-pearl" style="margin-bottom:0">${ic('bulb')} <span>ทริกจำ: น้ำ (Mudkip) จะวิ่งไปหาฝั่งที่ <strong>Osm สูงกว่าเสมอ</strong> จนความสูงกล่อง ICF และ ECF เท่ากัน</span></div>
              </div>
            </div>
          </div>
        `;
      } else if (ui.tab === 'dex') {
        bodyHtml = `
          <div class="kn-card">
            <h2 class="kn-seg-title" style="margin-bottom:4px">${ic('radar')} Renal Sensor-Mon (ตัวลอยแสงสีรุ้ง + ดาวล้อมรอบ · 5 ตัว)</h2>
            <p class="kn-subtxt" style="margin-bottom:12px">ตัวตรวจจับสิ่งเร้าในไต (ไม่ซ้ำกับ Pokedrug 100%) — กดเพื่อกระโดดไปดูตำแหน่งและฮอร์โมนที่กระตุ้นบนท่อ</p>
            <div class="kn-dex-grid">
              ${SENSORS.map(s => `
                <div class="kn-dex-card">
                  <div class="kn-dex-stage" style="display:flex;align-items:center;justify-content:center;width:78px;height:78px">
                    <svg viewBox="-65 -65 130 130" style="width:74px;height:74px">${renderSensorFloatingSVG(s.id, 0, -4, 0.92, false, dark, 'dex', '')}</svg>
                  </div>
                  <div style="min-width:0;flex:1">
                    <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin-bottom:3px">
                      <span class="kn-badge">${s.short}</span>
                      <strong style="font-size:12.5px">${s.poke}</strong>
                      <span style="font-size:10.5px;color:var(--kn-muted)">${s.num}</span>
                    </div>
                    <div style="font-size:11.5px;color:var(--kn-muted);margin-bottom:4px">${s.detects}</div>
                    <div style="font-size:11px;padding-top:4px;border-top:1px solid var(--kn-border);display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
                      <span><strong>กระตุ้น:</strong> ${s.hormones.map(h => h.name.split(' ')[0]).join(' · ')}</span>
                      <button type="button" class="kn-mini-btn pri" data-map-sensor="${s.id}" data-map-seg="${s.primarySeg}">ดูบนท่อ ${ic('ext')}</button>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="kn-card">
            <h2 class="kn-seg-title" style="margin-bottom:4px">${ic('star')} ฮอร์โมนที่ไตสร้างเอง (ดาวเหลืองอ่อนเรืองแสง + อวัยวะเป้าหมาย · 5 ตัว)</h2>
            <p class="kn-subtxt" style="margin-bottom:12px">คัด Munna ออกแล้ว (ซ้ำยาสลบ anes-general) · มุมซ้ายล่างของดาวคืออวัยวะที่ฮอร์โมนไปกระตุ้น</p>
            <div class="kn-dex-grid">
              ${KIDNEY_HORMONES.map(kh => `
                <div class="kn-dex-card">
                  <div class="kn-dex-stage" style="display:flex;align-items:center;justify-content:center;width:78px;height:78px;background:${dark ? '#10120c' : '#fefce8'}">
                    <svg viewBox="-42 -34 84 74" style="width:74px;height:70px">${kidneyStarSVG(kh, 0, -4, 0.96, dark, '')}</svg>
                  </div>
                  <div style="min-width:0;flex:1">
                    <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin-bottom:3px">
                      <span class="kn-badge" style="background:rgba(254,240,138,0.2);color:${dark ? '#fef08a' : '#854d0e'};border-color:rgba(254,240,138,0.6)">${kh.short}</span>
                      <strong style="font-size:12.5px">${kh.poke}</strong>
                      <span style="font-size:10.5px;color:var(--kn-muted)">${kh.num}</span>
                    </div>
                    <div style="font-size:11.5px;color:var(--kn-muted);margin-bottom:4px"><strong>เป้าหมาย:</strong> ${kh.organLabel} · ${kh.role}</div>
                    <div style="font-size:11px;padding-top:4px;border-top:1px solid var(--kn-border);display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
                      <span><strong>ขาด/จุดสอบ:</strong> ${kh.deficit}</span>
                      <button type="button" class="kn-mini-btn pri" data-map-kh="${kh.id}" data-map-seg="${kh.seg}">ดูบนท่อ ${ic('ext')}</button>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="kn-card">
            <h2 class="kn-seg-title" style="margin-bottom:4px">${ic('star')} Gen 3 Hormone-Mon Cast (กรอบดาว · 6 ตัว)</h2>
            <p class="kn-subtxt" style="margin-bottom:12px">ฮอร์โมนไตและระบบ RAAS ในกรอบดาวสีทอง (Weather Trio: Rayquaza = Ang II · Groudon = Aldosterone · Kyogre = ADH)</p>
            <div class="kn-dex-grid">
              ${HORMONE_MONS.map(h => {
                const stageBg = dark ? '#090d16' : '#fefce8';
                return `<div class="kn-dex-card">
                  <div class="kn-dex-stage" style="display:flex;align-items:center;justify-content:center;background:${stageBg}">
                    <svg viewBox="-30 -30 60 60" style="width:64px;height:64px">
                      <path d="${STAR_PATH}" fill="${stageBg}" stroke="#f59e0b" stroke-width="3" stroke-linejoin="round"/>
                      ${dark ? `<circle cx="0" cy="0" r="15" fill="${h.color}" opacity="0.32"/>` : ''}
                      <g transform="translate(-14,-14) scale(0.28)">${DRUG_ART[h.id]}</g>
                    </svg>
                  </div>
                  <div style="min-width:0;flex:1">
                    <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin-bottom:3px">
                      <span style="font-size:11px;font-weight:800;padding:1px 7px;border-radius:999px;background:${h.bg};color:${h.color}">${h.name}</span>
                      <strong style="font-size:12.5px">${h.poke}</strong>
                      <span style="font-size:10.5px;color:var(--kn-muted)">${h.num}</span>
                    </div>
                    <div style="font-size:11.5px;color:var(--kn-muted);margin-bottom:4px">${h.reason}</div>
                    <div style="font-size:11px;padding-top:4px;border-top:1px solid var(--kn-border);display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
                      <span><strong>ออกฤทธิ์:</strong> ${h.where}</span>
                      <button type="button" class="kn-mini-btn" data-jump-seg="${h.seg}">ดูบนท่อ ${ic('ext')}</button>
                    </div>
                  </div>
                </div>`;
              }).join('')}
            </div>
          </div>

          <div class="kn-card">
            <h2 class="kn-seg-title" style="margin-bottom:4px">${ic('drop')} Glomerular Macromolecules &amp; Blood Cells (วงกลมใหญ่ · 6 ตัว)</h2>
            <p class="kn-subtxt" style="margin-bottom:12px">ตัวใหญ่ที่กรองไม่ผ่านชั้น Glomerulus (ถ้าหลุดลงปัสสาวะ = Nephrotic / Nephritic)</p>
            <div class="kn-dex-grid">
              ${GLOM_MACROS.map(m => `
                <div class="kn-dex-card">
                  <div class="kn-dex-stage" style="display:flex;align-items:center;justify-content:center;width:76px;height:76px">
                    <svg viewBox="-30 -30 60 66" style="width:68px;height:68px">${macroCircleSVG(m.id, 0, -2, dark, m.name.split(' ')[0])}</svg>
                  </div>
                  <div style="min-width:0;flex:1">
                    <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin-bottom:3px">
                      <span style="font-size:11px;font-weight:800;padding:1px 7px;border-radius:999px;background:${m.bg};color:${m.color}">${m.name}</span>
                      <strong style="font-size:12.5px">${m.poke}</strong>
                      <span style="font-size:10.5px;color:var(--kn-muted)">${m.num}</span>
                    </div>
                    <div style="font-size:11.5px;color:var(--kn-muted);margin-bottom:4px">${m.reason}</div>
                    <div style="font-size:11px;padding-top:4px;border-top:1px solid var(--kn-border)">
                      <div><strong>กั้นที่:</strong> ${m.blockedAt}</div>
                      <div><strong>รั่วใน:</strong> ${m.leakIn}</div>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="kn-card">
            <h2 class="kn-seg-title" style="margin-bottom:4px">${ic('dna')} Gen 3 Ion-Mon Cast (กรอบวงกลม · 11 ตัว)</h2>
            <p class="kn-subtxt" style="margin-bottom:12px">ดีไซน์ Bauhaus Overlap Lineless SVG เดียวกับ Pokedrug (พื้นดำ + วงแสง Halo ใน Dark Mode)</p>
            <div class="kn-dex-grid">
              ${Object.values(ION_MONS).map(m => {
                const haloCol = (m.symbol === 'Ca²⁺' || m.symbol === 'Mg²⁺') ? '#94a3b8' : m.color;
                const glow = dark
                  ? `<circle cx="50" cy="52" r="38" fill="${haloCol}" opacity="0.22"/><circle cx="50" cy="52" r="33" fill="none" stroke="${haloCol}" stroke-opacity="0.38" stroke-width="1.1"/><path d="M18,20 L19.2,23 L22,24.2 L19.2,25.4 L18,28.4 L16.8,25.4 L14,24.2 L16.8,23 Z" fill="#fef08a" opacity="0.85"/><path d="M82,24 L83,26.4 L85.4,27.4 L83,28.4 L82,30.8 L81,28.4 L78.6,27.4 L81,26.4 Z" fill="#fff" opacity="0.8"/>`
                  : `<circle cx="50" cy="52" r="36" fill="${haloCol}" opacity="0.12"/>`;
                return `<div class="kn-dex-card">
                  <div class="kn-dex-stage"><svg viewBox="0 0 100 100" style="width:100%;height:100%">${glow}${m.inner}</svg></div>
                  <div style="min-width:0;flex:1">
                    <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin-bottom:3px">
                      <span style="font-size:11px;font-weight:800;padding:1px 7px;border-radius:999px;background:${m.bg};color:${m.color}">${m.symbol}</span>
                      <strong style="font-size:12.5px">${m.poke}</strong>
                      <span style="font-size:10.5px;color:var(--kn-muted)">${m.num}</span>
                    </div>
                    <div style="font-size:11.5px;color:var(--kn-muted);margin-bottom:4px">${m.reason}</div>
                    <div style="font-size:11px;padding-top:4px;border-top:1px solid var(--kn-border)"><strong>จุดเด่น:</strong> ${m.where}</div>
                  </div>
                </div>`;
              }).join('')}
            </div>
          </div>
        `;
      }

      container.innerHTML = `<div class="kn-wrap">
        <div class="kn-hd">
          <div class="kn-brand">
            <div class="kn-logo">${ic('kidney', 'kn-ic-lg')}</div>
            <div>
              <div class="kn-title-row"><h1 class="kn-title">Kissnie</h1><span class="kn-badge">B9 Renal Visual Lab</span></div>
              <p class="kn-subtxt">Nephron Mind-Map · ท่อเซลล์ &amp; Channel · การ์ดคนไข้ · RAAS · Acid-Base</p>
            </div>
          </div>
          <div class="kn-tabs">
            <button type="button" class="kn-tab ${ui.tab === 'map' ? 'active' : ''}" data-kn-tab="map">${ic('map')} Nephron &amp; ท่อ</button>
            <button type="button" class="kn-tab ${ui.tab === 'drugs' ? 'active' : ''}" data-kn-tab="drugs">${ic('heart')} เทียบยา</button>
            <button type="button" class="kn-tab ${ui.tab === 'raas' ? 'active' : ''}" data-kn-tab="raas">${ic('cycle')} RAAS</button>
            <button type="button" class="kn-tab ${ui.tab === 'acid' ? 'active' : ''}" data-kn-tab="acid">${ic('scale')} Acid-Base &amp; DY</button>
            <button type="button" class="kn-tab ${ui.tab === 'dex' ? 'active' : ''}" data-kn-tab="dex">${ic('dna')} Ion-Dex</button>
          </div>
        </div>
        ${bodyHtml}
      </div>`;

      // Bind interactions + persist last state
      container.querySelectorAll('[data-kn-tab]').forEach(b => {
        b.onclick = () => { ui.tab = b.dataset.knTab; saveUI(ui); draw(); };
      });
      container.querySelectorAll('[data-ov]').forEach(b => {
        b.onclick = () => { const k = b.dataset.ov; ui.overlays[k] = !ui.overlays[k]; saveUI(ui); draw(); };
      });
      container.querySelectorAll('[data-seg]').forEach(el => {
        el.onclick = () => { ui.seg = el.dataset.seg; ui.drugSim = null; saveUI(ui); draw(); };
      });
      container.querySelectorAll('[data-drug-sim]').forEach(el => {
        el.onclick = () => { const id = el.dataset.drugSim; ui.drugSim = (ui.drugSim === id) ? null : id; saveUI(ui); draw(); };
      });
      const clr = container.querySelector('[data-clear-sim]');
      if (clr) clr.onclick = () => { ui.drugSim = null; saveUI(ui); draw(); };
      container.querySelectorAll('[data-pick-sensor]').forEach(el => {
        el.onclick = () => { const id = el.dataset.pickSensor; ui.sensorId = (ui.sensorId === id) ? null : id; saveUI(ui); draw(); };
      });
      container.querySelectorAll('[data-map-sensor]').forEach(el => {
        el.onclick = () => { ui.tab = 'map'; ui.seg = el.dataset.mapSeg || 'tal'; ui.sensorId = el.dataset.mapSensor; ui.drugSim = null; saveUI(ui); draw(); };
      });
      const clrS = container.querySelector('[data-clear-sensor]');
      if (clrS) clrS.onclick = () => { ui.sensorId = null; saveUI(ui); draw(); };
      container.querySelectorAll('[data-pick-kh]').forEach(el => {
        el.onclick = () => { const id = el.dataset.pickKh; ui.khId = (ui.khId === id) ? null : id; saveUI(ui); draw(); };
      });
      container.querySelectorAll('[data-map-kh]').forEach(el => {
        el.onclick = () => { ui.tab = 'map'; ui.seg = el.dataset.mapSeg || 'pct'; ui.khId = el.dataset.mapKh; ui.sensorId = null; ui.drugSim = null; saveUI(ui); draw(); };
      });
      const clrKH = container.querySelector('[data-clear-kh]');
      if (clrKH) clrKH.onclick = () => { ui.khId = null; saveUI(ui); draw(); };
      container.querySelectorAll('[data-gmode]').forEach(b => {
        b.onclick = () => { ui.glomMode = b.dataset.gmode; saveUI(ui); draw(); };
      });
      container.querySelectorAll('[data-pick-pvz]').forEach(b => {
        b.onclick = () => {
          ui.pvzId = b.dataset.pickPvz;
          const d = GLOM_DISEASES.find(x => x.id === ui.pvzId);
          if (d && d.mode) ui.glomMode = d.mode;
          saveUI(ui);
          draw();
        };
      });
      container.querySelectorAll('[data-pvz-flt]').forEach(b => {
        b.onclick = () => { ui.pvzFilter = b.dataset.pvzFlt; saveUI(ui); draw(); };
      });
      container.querySelectorAll('[data-dflt]').forEach(b => {
        b.onclick = () => { ui.drugFilter = b.dataset.dflt; saveUI(ui); draw(); };
      });
      container.querySelectorAll('[data-jump-seg]').forEach(b => {
        b.onclick = () => { ui.tab = 'map'; ui.seg = b.dataset.jumpSeg; ui.drugSim = b.dataset.jumpDrug || null; saveUI(ui); draw(); };
      });
      container.querySelectorAll('[data-raas]').forEach(b => {
        b.onclick = () => { const id = b.dataset.raas; ui.raas = (ui.raas === id && id !== 'none') ? 'none' : id; saveUI(ui); draw(); };
      });
      container.querySelectorAll('[data-dy]').forEach(b => {
        b.onclick = () => { ui.dy = b.dataset.dy; saveUI(ui); draw(); };
      });
      container.querySelectorAll('[data-ab-branch]').forEach(b => {
        b.onclick = () => { ui.abBranch = b.dataset.abBranch; saveUI(ui); draw(); };
      });
      container.querySelectorAll('[data-ab-preset]').forEach(b => {
        b.onclick = () => {
          const p = AB_PRESETS.find(x => x.id === b.dataset.abPreset);
          if (!p) return;
          ui.abVals = { ph: p.ph, pco2: p.pco2, hco3: p.hco3, na: p.na, cl: p.cl, alb: p.alb };
          saveUI(ui);
          draw();
        };
      });
      container.querySelectorAll('[data-ab-in]').forEach(inp => {
        inp.oninput = () => {
          ui.abVals[inp.dataset.abIn] = inp.value;
          saveUI(ui);
          const box = container.querySelector('#knAbResult');
          if (!box) return;
          const res = analyzeABG(ui.abVals);
          box.innerHTML = res.error ? `<div style="color:#ef4444;font-weight:700">${res.error}</div>` : `
            <div class="kn-ab-res-top">
              <div>
                <span class="kn-badge" style="margin-right:6px">${res.status}</span>
                <strong style="font-size:14.5px;color:var(--kn-accent)">${res.primary}</strong>
              </div>
              <button type="button" class="kn-mini-btn pri" data-ab-branch="${res.branch}">ดู Flowchart สายนี้แบบเต็ม ${ic('ext')}</button>
            </div>
            <div class="kn-ab-res-row"><strong>Step 3 (Compensation):</strong> ${res.compTitle}<div style="margin-top:2px;color:var(--kn-muted)">${res.compDetail}</div></div>
            ${res.rawAG !== null ? `<div class="kn-ab-res-row"><strong>Step 4 (Anion Gap):</strong> AG ดิบ = <strong>${res.rawAG}</strong>${res.albVal < 4 ? ` → แก้ Albumin (${res.albVal}) = <strong style="color:#f59e0b">${res.corrAG}</strong>` : ` (Albumin ${res.albVal} ปกติ)`}</div>` : ''}
            <div class="kn-ab-res-row"><strong>ตรวจอะไรต่อ &amp; เพราะอะไร:</strong> ${res.nextStep}</div>
            ${res.ptLinks && res.ptLinks.length ? `<div class="kn-ab-pts" style="margin-top:8px">${res.ptLinks.map(([id, lb]) => abPtBtn(id, 'การ์ด ' + lb)).join('')}</div>` : ''}
          `;
          box.querySelectorAll('[data-ab-branch]').forEach(b => {
            b.onclick = () => { ui.abBranch = b.dataset.abBranch; saveUI(ui); draw(); };
          });
          box.querySelectorAll('[data-open-pt]').forEach(b => {
            b.onclick = () => {
              const id = b.dataset.openPt;
              if (typeof o.onOpenPatient === 'function') o.onOpenPatient(id);
              else location.hash = '#/doctor?card=' + encodeURIComponent(id);
            };
          });
        };
      });
      container.querySelectorAll('[data-open-drug]').forEach(b => {
        b.onclick = () => openDrugTarget(b.dataset.openDrug, b.dataset.openDb);
      });
      container.querySelectorAll('[data-open-pt]').forEach(b => {
        b.onclick = () => {
          const id = b.dataset.openPt;
          if (typeof o.onOpenPatient === 'function') o.onOpenPatient(id);
          else location.hash = '#/doctor?card=' + encodeURIComponent(id);
        };
      });
    }

    draw();

    // Auto re-render when theme toggles
    if (!container._knThemeObs) {
      const obs = new MutationObserver(() => {
        if (container.querySelector('.kn-wrap')) draw();
      });
      obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
      container._knThemeObs = obs;
    }
  }

  window.KISSNIE_VIEW = { renderKissniePage };
})();
