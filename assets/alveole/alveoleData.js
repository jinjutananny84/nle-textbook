/* Alveole — Complete B6 & KT-RS Respiratory System Data (34 Visual Mnemonic Cards + 4-Layer Atlas + 3 Grouped Maps) */
(function () {
  'use strict';

  const ICON_INNER = {
    // === ♥ AIRWAY & EMBRYO (8) ===
    croup: '<polygon points="32,8 22,52 42,52" fill="#38bdf8" fill-opacity="0.28" stroke="#5eead4" stroke-width="2.6" stroke-linejoin="round"/><line x1="25" y1="36" x2="39" y2="36" stroke="#fde047" stroke-width="2.2"/><line x1="28" y1="24" x2="36" y2="24" stroke="#fde047" stroke-width="2"/><text x="32" y="61" text-anchor="middle" font-size="8.2" fill="#fde047" font-weight="800">STEEPLE</text>',
    epiglottitis: '<path d="M24,52 L24,24 C24,14 40,14 40,24 L40,52" fill="#f43f5e" fill-opacity="0.34" stroke="#fb7185" stroke-width="3" stroke-linecap="round"/><ellipse cx="32" cy="23" rx="6" ry="5" fill="#fecdd3" fill-opacity="0.6"/><text x="32" y="61" text-anchor="middle" font-size="8.2" fill="#fde047" font-weight="800">THUMB</text>',
    epistaxis: '<path d="M22,14 L38,14 L46,36 C46,42 38,44 32,44 L22,44 Z" fill="#1e293b" stroke="#5eead4" stroke-width="2.4" stroke-linejoin="round"/><line x1="24" y1="23" x2="38" y2="23" stroke="#94a3b8" stroke-width="2"/><line x1="24" y1="31" x2="40" y2="31" stroke="#94a3b8" stroke-width="2"/><path d="M36,44 C36,52 44,54 44,48 C44,45 40,42 36,44 Z" fill="#ef4444" stroke="#fca5a5" stroke-width="1.3"/><circle cx="30" cy="39" r="3" fill="#ef4444"/>',
    rln: '<path d="M18,16 L32,46 L46,16" fill="none" stroke="#e2f8f5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M24,22 Q32,34 40,22" fill="none" stroke="#fb7185" stroke-width="2.4" stroke-dasharray="3 2"/><path d="M14,48 C14,56 50,56 50,48" fill="none" stroke="#fcd34d" stroke-width="2.8" stroke-linecap="round"/><text x="32" y="13" text-anchor="middle" font-size="8.2" fill="#5eead4" font-weight="800">PCA/RLN</text>',
    fb: '<path d="M32,10 L32,30 L18,52 M32,30 L48,46" fill="none" stroke="#94a3b8" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="22" cy="44" rx="7" ry="5" transform="rotate(-30 22 44)" fill="#f59e0b" stroke="#fef08a" stroke-width="1.8"/><text x="48" y="20" text-anchor="middle" font-size="8.5" fill="#fde047" font-weight="900">RMB</text>',
    nrds: '<circle cx="24" cy="30" r="11" fill="#cbd5e1" fill-opacity="0.22" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/><circle cx="42" cy="30" r="11" fill="#cbd5e1" fill-opacity="0.22" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/><path d="M32,14 L32,34 L22,42 M32,34 L42,42" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/><text x="32" y="58" text-anchor="middle" font-size="8.2" fill="#fde047" font-weight="800">DPPC &lt;34w</text>',
    tef: '<path d="M22,12 L22,52" stroke="#5eead4" stroke-width="5.5" stroke-linecap="round"/><path d="M42,12 L42,26 C42,30 36,30 36,24" fill="none" stroke="#fb7185" stroke-width="4.5" stroke-linecap="round"/><path d="M24,38 L42,44 L42,54" fill="none" stroke="#fb7185" stroke-width="4.5" stroke-linecap="round"/><text x="32" y="61" text-anchor="middle" font-size="8" fill="#fde047" font-weight="800">TYPE C</text>',
    cdh: '<path d="M12,44 Q24,38 30,44" fill="none" stroke="#5eead4" stroke-width="3.5" stroke-linecap="round"/><path d="M46,44 Q52,44 54,46" fill="none" stroke="#5eead4" stroke-width="3.5" stroke-linecap="round"/><path d="M34,48 C30,36 32,20 42,20 C48,20 48,30 40,30 C48,30 50,40 40,42" fill="none" stroke="#fb923c" stroke-width="4.2" stroke-linecap="round"/><text x="32" y="59" text-anchor="middle" font-size="8" fill="#fde047" font-weight="800">BOCHDALEK</text>',

    // === ◆ OBSTRUCTIVE & RESTRICTIVE (8) ===
    ar: '<circle cx="24" cy="24" r="6" fill="#c084fc" fill-opacity="0.4" stroke="#e9d5ff" stroke-width="1.8"/><circle cx="40" cy="24" r="6" fill="#c084fc" fill-opacity="0.4" stroke="#e9d5ff" stroke-width="1.8"/><path d="M26,38 C26,48 38,48 38,38 C38,32 32,26 32,26 C32,26 26,32 26,38 Z" fill="#38bdf8" stroke="#bae6fd" stroke-width="1.6"/><text x="32" y="59" text-anchor="middle" font-size="8.2" fill="#5eead4" font-weight="800">IgE·INCS</text>',
    asthma: '<path d="M22,12 L34,12 L34,36 L48,36 L48,48 L22,48 Z" fill="#38bdf8" fill-opacity="0.32" stroke="#7dd3fc" stroke-width="2.4" stroke-linejoin="round"/><rect x="25" y="15" width="6" height="10" rx="1.5" fill="#fde047"/><path d="M51,38 L57,35 M51,42 L58,42 M51,46 L57,49" stroke="#5eead4" stroke-width="2.2" stroke-linecap="round"/><text x="32" y="60" text-anchor="middle" font-size="8" fill="#fde047" font-weight="800">BDR+ β2</text>',
    copd: '<ellipse cx="32" cy="30" rx="19" ry="18" fill="#fb923c" fill-opacity="0.22" stroke="#fdba74" stroke-width="2.8"/><path d="M16,22 Q32,16 48,22 M14,30 Q32,25 50,30 M16,38 Q32,34 48,38" fill="none" stroke="#fde047" stroke-width="1.8"/><line x1="16" y1="52" x2="48" y2="52" stroke="#5eead4" stroke-width="3" stroke-linecap="round"/><text x="32" y="61" text-anchor="middle" font-size="8" fill="#fed7aa" font-weight="800">BARREL</text>',
    bronchiectasis: '<line x1="12" y1="22" x2="52" y2="22" stroke="#5eead4" stroke-width="3.2" stroke-linecap="round"/><line x1="12" y1="36" x2="52" y2="36" stroke="#5eead4" stroke-width="3.2" stroke-linecap="round"/><line x1="20" y1="18" x2="20" y2="40" stroke="#94a3b8" stroke-width="2"/><line x1="32" y1="18" x2="32" y2="40" stroke="#94a3b8" stroke-width="2"/><line x1="44" y1="18" x2="44" y2="40" stroke="#94a3b8" stroke-width="2"/><circle cx="32" cy="50" r="6" fill="none" stroke="#fde047" stroke-width="2.4"/><circle cx="39" cy="46" r="2.8" fill="#fb7185"/>',
    ipf: '<polygon points="22,16 30,12 38,16 38,25 30,29 22,25" fill="#f59e0b" fill-opacity="0.28" stroke="#fcd34d" stroke-width="2"/><polygon points="34,27 42,23 50,27 50,36 42,40 34,36" fill="#f59e0b" fill-opacity="0.28" stroke="#fcd34d" stroke-width="2"/><polygon points="14,29 22,25 30,29 30,38 22,42 14,38" fill="#f59e0b" fill-opacity="0.28" stroke="#fcd34d" stroke-width="2"/><polygon points="24,40 32,36 40,40 40,49 32,53 24,49" fill="#f59e0b" fill-opacity="0.28" stroke="#fcd34d" stroke-width="2"/>',
    silicosis: '<ellipse cx="32" cy="30" rx="16" ry="20" fill="#1e293b" stroke="#f8fafc" stroke-width="3"/><path d="M22,26 L28,31 L34,25 L42,32" fill="none" stroke="#fde047" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><text x="32" y="60" text-anchor="middle" font-size="7.8" fill="#fde047" font-weight="800">EGGSHELL</text>',
    asbestosis: '<line x1="14" y1="32" x2="50" y2="32" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/><circle cx="14" cy="32" r="5.5" fill="#fb923c" stroke="#fef08a" stroke-width="1.6"/><circle cx="50" cy="32" r="5.5" fill="#fb923c" stroke="#fef08a" stroke-width="1.6"/><circle cx="26" cy="32" r="3.5" fill="#fde047"/><circle cx="38" cy="32" r="3.5" fill="#fde047"/><text x="32" y="56" text-anchor="middle" font-size="8" fill="#5eead4" font-weight="800">LOWER</text>',
    vasculitis: '<circle cx="22" cy="22" r="7" fill="#a78bfa" fill-opacity="0.4" stroke="#ddd6fe" stroke-width="2"/><circle cx="42" cy="22" r="7" fill="#a78bfa" fill-opacity="0.4" stroke="#ddd6fe" stroke-width="2"/><path d="M20,40 C20,34 44,34 44,40 C44,50 36,52 32,46 C28,52 20,50 20,40 Z" fill="#fb7185" fill-opacity="0.35" stroke="#fda4af" stroke-width="2"/><text x="32" y="61" text-anchor="middle" font-size="7.8" fill="#fde047" font-weight="800">ANCA·GBM</text>',

    // === ★ PLEURA, VASCULAR & ER (6) ===
    ptx: '<path d="M14,14 C10,24 10,44 18,52 L28,52 L28,14 Z" fill="#1e293b" stroke="#fb7185" stroke-width="2.2"/><path d="M26,22 C20,28 20,40 26,44 Z" fill="#fb7185" fill-opacity="0.75"/><path d="M34,12 Q42,30 44,52" fill="none" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/><path d="M18,32 L38,32 M33,27 L39,32 L33,37" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/><text x="32" y="61" text-anchor="middle" font-size="8" fill="#fca5a5" font-weight="800">SHIFT!</text>',
    effusion: '<rect x="14" y="14" width="36" height="38" rx="8" fill="#1e293b" stroke="#7dd3fc" stroke-width="2.2"/><path d="M15,34 Q32,42 49,26 L49,50 L15,50 Z" fill="#38bdf8" fill-opacity="0.55"/><path d="M15,34 Q32,42 49,26" fill="none" stroke="#fde047" stroke-width="2.4"/><text x="32" y="61" text-anchor="middle" font-size="8" fill="#bae6fd" font-weight="800">LIGHT</text>',
    edema: '<path d="M32,32 C22,14 10,20 12,34 C14,44 24,46 32,36 C40,46 50,44 52,34 C54,20 42,14 32,32 Z" fill="#f472b6" fill-opacity="0.45" stroke="#fbcfe8" stroke-width="2.2"/><circle cx="24" cy="30" r="2.2" fill="#fff"/><circle cx="40" cy="30" r="2.2" fill="#fff"/><text x="32" y="58" text-anchor="middle" font-size="8" fill="#fde047" font-weight="800">BAT-WING</text>',
    ards: '<circle cx="24" cy="28" r="11" fill="#38bdf8" fill-opacity="0.22" stroke="#ef4444" stroke-width="2.6" stroke-dasharray="4 2"/><circle cx="40" cy="28" r="11" fill="#38bdf8" fill-opacity="0.22" stroke="#ef4444" stroke-width="2.6" stroke-dasharray="4 2"/><path d="M16,32 L48,32" stroke="#fca5a5" stroke-width="2.5"/><text x="32" y="55" text-anchor="middle" font-size="8.2" fill="#fde047" font-weight="800">P/F&lt;200</text>',
    pe: '<path d="M32,50 L32,26 L16,16 M32,26 L48,16" fill="none" stroke="#38bdf8" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="32" cy="26" rx="9" ry="5.5" fill="#ef4444" stroke="#fde047" stroke-width="1.8"/><text x="32" y="60" text-anchor="middle" font-size="8.2" fill="#fde047" font-weight="800">CTPA</text>',
    co: '<circle cx="24" cy="38" r="10" fill="#ef4444" stroke="#fecaca" stroke-width="2"/><circle cx="41" cy="40" r="10" fill="#dc2626" stroke="#fecaca" stroke-width="2"/><path d="M26,28 Q32,12 40,29" fill="none" stroke="#4ade80" stroke-width="2.6" stroke-linecap="round"/><text x="32" y="59" text-anchor="middle" font-size="8.2" fill="#fde047" font-weight="800">COHb ←</text>',

    // === △ INFECTION & TB (7) ===
    cap: '<polygon points="22,22 30,30 22,38 14,30" fill="#fb923c" stroke="#fef08a" stroke-width="2"/><polygon points="42,22 50,30 42,38 34,30" fill="#fb923c" stroke="#fef08a" stroke-width="2"/><text x="32" y="56" text-anchor="middle" font-size="8" fill="#5eead4" font-weight="800">LANCET</text>',
    atypical: '<path d="M16,34 C14,22 28,14 40,18 C52,22 52,38 42,46 C30,52 18,46 16,34 Z" fill="#f8fafc" fill-opacity="0.9" stroke="#cbd5e1" stroke-width="1.8"/><circle cx="33" cy="31" r="8" fill="#f59e0b" stroke="#fde047" stroke-width="1.5"/><text x="32" y="60" text-anchor="middle" font-size="7.8" fill="#fde047" font-weight="800">FRIED EGG</text>',
    abscess: '<circle cx="32" cy="31" r="17" fill="#1e293b" stroke="#fb923c" stroke-width="3"/><path d="M16,33 L48,33 A16,16 0 0,1 16,33 Z" fill="#a3e635" fill-opacity="0.65"/><line x1="16" y1="33" x2="48" y2="33" stroke="#fde047" stroke-width="2.2"/><text x="32" y="59" text-anchor="middle" font-size="7.8" fill="#fde047" font-weight="800">AIR-FLUID</text>',
    tb: '<path d="M14,48 C14,22 24,12 32,12 C40,12 50,22 50,48 Z" fill="#1e293b" stroke="#5eead4" stroke-width="2.4"/><circle cx="32" cy="28" r="10" fill="#020617" stroke="#ef4444" stroke-width="2.6"/><line x1="27" y1="28" x2="37" y2="25" stroke="#f43f5e" stroke-width="2.4" stroke-linecap="round"/><text x="32" y="59" text-anchor="middle" font-size="8.2" fill="#fde047" font-weight="800">APEX CAV</text>',
    pcp: '<ellipse cx="26" cy="26" rx="11" ry="6.5" fill="#1e293b" stroke="#cbd5e1" stroke-width="2.5"/><path d="M19,26 Q26,31 33,26" fill="none" stroke="#fde047" stroke-width="1.8"/><ellipse cx="40" cy="40" rx="10" ry="6" fill="#1e293b" stroke="#cbd5e1" stroke-width="2.5"/><text x="32" y="59" text-anchor="middle" font-size="8" fill="#5eead4" font-weight="800">GMS &lt;200</text>',
    aspergillus: '<circle cx="32" cy="29" r="16" fill="#0b1122" stroke="#5eead4" stroke-width="2.2"/><circle cx="32" cy="34" r="10" fill="#a78bfa" fill-opacity="0.6" stroke="#ddd6fe" stroke-width="1.6"/><path d="M22,20 Q32,14 42,20" fill="none" stroke="#fde047" stroke-width="2.5" stroke-linecap="round"/><text x="32" y="59" text-anchor="middle" font-size="7.8" fill="#fde047" font-weight="800">45° BALL</text>',
    pertussis: '<circle cx="24" cy="28" r="11" fill="#f43f5e" fill-opacity="0.3" stroke="#fb7185" stroke-width="2.2"/><circle cx="38" cy="28" r="11" fill="#f43f5e" fill-opacity="0.3" stroke="#fb7185" stroke-width="2.2"/><circle cx="21" cy="27" r="2.6" fill="#fde047"/><circle cx="31" cy="28" r="2.6" fill="#fde047"/><circle cx="41" cy="27" r="2.6" fill="#fde047"/><text x="32" y="56" text-anchor="middle" font-size="7.8" fill="#5eead4" font-weight="800">WHOOP·RSV</text>',

    // === □ CANCER & PHARM (5) ===
    lungca: '<circle cx="26" cy="28" r="11" fill="#ef4444" fill-opacity="0.45" stroke="#fca5a5" stroke-width="2.2"/><circle cx="44" cy="38" r="8" fill="#38bdf8" fill-opacity="0.45" stroke="#7dd3fc" stroke-width="2.2"/><text x="26" y="31" text-anchor="middle" font-size="8" fill="#fff" font-weight="900">C</text><text x="44" y="41" text-anchor="middle" font-size="8" fill="#fff" font-weight="900">P</text><text x="32" y="59" text-anchor="middle" font-size="8" fill="#fde047" font-weight="800">SCLC·SCC</text>',
    pancoast: '<circle cx="32" cy="24" r="11" fill="#ef4444" fill-opacity="0.6" stroke="#fde047" stroke-width="2.2"/><path d="M18,22 L12,16 M46,22 L52,16 M20,30 L12,34 M44,30 L52,34" stroke="#fca5a5" stroke-width="2.6" stroke-linecap="round"/><circle cx="26" cy="46" r="4" fill="#0f172a" stroke="#5eead4" stroke-width="1.8"/><circle cx="39" cy="46" r="2.2" fill="#0f172a" stroke="#fde047" stroke-width="1.8"/><text x="32" y="61" text-anchor="middle" font-size="7.8" fill="#fde047" font-weight="800">HORNER</text>',
    svc: '<line x1="24" y1="12" x2="24" y2="50" stroke="#38bdf8" stroke-width="7" stroke-linecap="round"/><circle cx="38" cy="28" r="11" fill="#a78bfa" fill-opacity="0.55" stroke="#ddd6fe" stroke-width="2.2"/><text x="38" y="31" text-anchor="middle" font-size="8.5" fill="#fff" font-weight="900">4T</text><text x="32" y="60" text-anchor="middle" font-size="8" fill="#bae6fd" font-weight="800">SVC·MG</text>',
    mesothelioma: '<path d="M20,16 C12,24 12,44 22,50 L42,50 C52,44 52,24 44,16 Z" fill="#1e293b" stroke="#fb923c" stroke-width="5.5" stroke-linejoin="round"/><text x="32" y="37" text-anchor="middle" font-size="8.5" fill="#fde047" font-weight="900">SHELL</text><text x="32" y="60" text-anchor="middle" font-size="7.6" fill="#fed7aa" font-weight="800">MESO·NPC</text>',
    pharm: '<rect x="14" y="20" width="36" height="20" rx="10" fill="#fb923c" fill-opacity="0.35" stroke="#fde047" stroke-width="2.4"/><line x1="32" y1="20" x2="32" y2="40" stroke="#fde047" stroke-width="2"/><text x="23" y="33" text-anchor="middle" font-size="8.5" fill="#fff" font-weight="900">HR</text><text x="41" y="33" text-anchor="middle" font-size="8.5" fill="#fff" font-weight="900">ZE</text><text x="32" y="56" text-anchor="middle" font-size="8" fill="#5eead4" font-weight="800">B6·GOUT</text>',

    // === MAP BANNER ICONS ===
    mapPft: '<line x1="10" y1="34" x2="54" y2="34" stroke="#64748b" stroke-width="1.6"/><path d="M12,34 L22,12 C34,20 44,28 52,34" fill="none" stroke="#5eead4" stroke-width="2.8"/><path d="M12,34 L20,20 C26,31 38,32 52,34" fill="none" stroke="#fb7185" stroke-width="2.4" stroke-dasharray="3 2"/><path d="M12,34 C22,50 42,50 52,34" fill="none" stroke="#38bdf8" stroke-width="2.4"/>',
    mapVq: '<line x1="10" y1="50" x2="54" y2="50" stroke="#64748b" stroke-width="1.6"/><line x1="10" y1="50" x2="10" y2="12" stroke="#64748b" stroke-width="1.6"/><path d="M10,50 C20,46 24,26 32,20 C40,14 48,14 54,14" fill="none" stroke="#5eead4" stroke-width="2.8"/><path d="M10,50 C24,48 30,30 38,24 C45,18 50,17 54,17" fill="none" stroke="#fb7185" stroke-width="2.4"/>',
    mapInf: '<circle cx="24" cy="24" r="10" fill="#ef4444" fill-opacity="0.38" stroke="#fca5a5" stroke-width="2.2"/><circle cx="42" cy="36" r="9" fill="#a78bfa" fill-opacity="0.38" stroke="#ddd6fe" stroke-width="2.2"/><circle cx="22" cy="44" r="6" fill="#fde047" fill-opacity="0.38" stroke="#fde047" stroke-width="1.8"/>'
  };

  // All 34 High-Yield Respiratory Cards from data/b6.md (35 boxes) + data/kt-rs.md (26 boxes)
  const CARDS = [
    // === LEFT WING (16): ♥ AIRWAY & EMBRYO (8) + ◆ OBSTRUCTIVE & RESTRICTIVE (8) ===
    { id:'croup', wing:'left', group:'airway', cat:'airway', view:'interior', x:230, y:168, bx:116, by:132, icon:'croup', color:'#5eead4', exam:'79/129', ref:'#/b6/24', refLabel:'B6 กล่อง 24 · KT-RS 19',
      short:'Croup (Parainfluenza)', sub:'หอคอย Steeple · ไอแมวน้ำ', title:'Croup (Laryngotracheobronchitis · Parainfluenza)',
      cause:'Parainfluenza virus (HN & F protein) ในเด็ก 6 เดือน–3 ปี → บวมใต้สายเสียง (subglottic edema & narrowing)',
      sign:'ไข้ไม่สูง ค่อย ๆ เป็น · ไอเสียงก้องเหมือนแมวน้ำ (barking cough) + เสียงแหบ + inspiratory stridor แย่ตอนกลางคืน · X-ray คอ: Steeple (pencil) sign',
      trap:'ออกสอบ 79/129! ตำแหน่งที่ involve มากสุด = Larynx/Subglottis · รักษาด้วย Dexamethasone + Nebulized epinephrine!' },
    { id:'epiglottitis', wing:'left', group:'airway', cat:'airway', view:'interior', x:230, y:146, bx:344, by:124, icon:'epiglottitis', color:'#fb7185', exam:'B6', ref:'#/b6/24', refLabel:'B6 กล่อง 24 · KT-RS 19',
      short:'Epiglottitis (Hib)', sub:'นิ้วโป้ง Thumb · Tripod', title:'Acute Epiglottitis (H. influenzae type b)',
      cause:'H. influenzae type b (Hib · ต้องการ X hemin + V NAD บน chocolate agar) ทำให้ฝาปิดกล่องเสียง (supraglottis) บวมฉับพลัน',
      sign:'ไข้สูงฉับพลัน เด็กดูป่วยหนัก น้ำลายไหลยืด (drooling) นั่งโน้มตัวค้ำแขน (tripod) + stridor · Lateral neck X-ray: Thumb sign',
      trap:'ห้ามกดลิ้นตรวจคอเพราะจะกระตุ้น laryngospasm อุดกั้นทางเดินหายใจทันที! รีบดูแล Airway + IV Ceftriaxone!' },
    { id:'epistaxis', wing:'left', group:'airway', cat:'airway', view:'interior', x:230, y:118, bx:116, by:84, icon:'epistaxis', color:'#38bdf8', exam:'74–76, 78/197', ref:'#/b6/1', refLabel:'B6 กล่อง 1 · KT-RS 1',
      short:'Sinus & Epistaxis', sub:'ตึก 3 ชั้น Meatus · Kiesselbach', title:'Nasal Meatus · Paranasal Sinus & Epistaxis',
      cause:'Sphenoethmoidal recess→Sphenoid · Superior→Post. ethmoid · Middle (hiatus semilunaris)→Frontal, Maxillary, Ant. ethmoid · Inferior→Nasolacrimal duct',
      sign:'Maxillary sinus ก้มหน้า/เอียงหัวแล้วหนองไหล (ostium อยู่สูง) · Anterior epistaxis (90%) = Kiesselbach plexus · Posterior (รุนแรง ไหลลงคอ) = Sphenopalatine a.',
      trap:'ออกสอบ 4/6 ปี! Inferior meatus มีเฉพาะ Nasolacrimal duct (อุดแล้วน้ำตาไหล epiphora ไม่มี sinus เปิด) · ผ่า Pituitary ผ่าน Sphenoid sinus!' },
    { id:'rln', wing:'left', group:'airway', cat:'airway', view:'interior', x:244, y:162, bx:346, by:172, icon:'rln', color:'#fcd34d', exam:'75–76, 79', ref:'#/b6/2', refLabel:'B6 กล่อง 2 · KT-RS 2',
      short:'Larynx · RLN & SLN', sub:'เสียงแหบ · Post. cricoarytenoid', title:'Laryngeal Muscles & Nerves (RLN · SLN · Ortner)',
      cause:'CN X แตก RLN (ซ้ายอ้อม aortic arch คู่ inf. thyroid a.) เลี้ยงทุกมัดยกเว้น cricothyroid · Ext. SLN (คู่ sup. thyroid a.) เลี้ยง cricothyroid · Int. SLN = sensory เหนือ cord',
      sign:'Posterior cricoarytenoid = มัดเดียวที่เปิด (abduct) cord · RLN เสียข้างเดียว = เสียงแหบ · เสีย 2 ข้าง = Stridor ฉุกเฉิน · Ext. SLN เสีย = ร้องเสียงสูงไม่ได้ · Int. SLN เสีย = สำลักเงียบ',
      trap:'ออกสอบ 75, 76, 79! ผ่าตัดไทรอยด์เสียงแหบ = RLN · เปิด Airway ฉุกเฉินเมื่อใส่ท่อไม่ได้ = Cricothyroidotomy (cricothyroid membrane) · เสียงแหบจาก LA โต = Ortner!' },
    { id:'fb', wing:'left', group:'airway', cat:'airway', view:'interior', x:206, y:248, bx:112, by:236, icon:'fb', color:'#f59e0b', exam:'KT-RS', ref:'#/b6/21', refLabel:'B6 กล่อง 4, 21 · KT-RS 4, 17',
      short:'Foreign Body (RMB)', sub:'ถั่วติดขวา · Hyperlucent', title:'Foreign Body Aspiration (Right Main Bronchus)',
      cause:'Right main bronchus สั้น กว้าง และตั้งชันกว่าซ้าย (~25° vs ~45°) เด็กสำลักถั่ว/ของเล่นจึงลงขวาบ่อยสุด (ท่านั่ง → basal RLL · ท่านอน → superior seg. lower lobe)',
      sign:'ประวัติสำลัก choking + wheeze ข้างเดียว · อุดแบบ one-way valve → air trapping → CXR หายใจออกเห็นปอดข้างนั้นดำโปร่ง (hyperlucent) + mediastinum ดันไปตรงข้าม',
      trap:'รักษาด้วย Bronchoscopy เอาสิ่งแปลกปลอมออก · จำท่านอนหงาย (คนติดเตียง/หมดสติ) = Superior segment ของ lower lobe ไม่ใช่ basal!' },
    { id:'nrds', wing:'left', group:'airway', cat:'lobe', view:'interior', x:166, y:342, bx:106, by:344, icon:'nrds', color:'#60a5fa', exam:'74, 77–79, 79/234', ref:'#/b6/6', refLabel:'B6 กล่อง 6 · KT-RS 5',
      short:'NRDS (Surfactant)', sub:'Ground-glass · Type II <34w', title:'Neonatal RDS (Hyaline Membrane Disease)',
      cause:'ทารกคลอดก่อนกำหนด (<34 wk · แม่ DM เสี่ยงเพิ่มเพราะ insulin ยับยั้ง) Type II pneumocyte สร้าง Surfactant (DPPC) ไม่พอ → Surface tension สูง (Laplace P=2T/r) ถุงลมเล็กแฟบ',
      sign:'หอบเขียวตั้งแต่แรกคลอด · CXR: Bilateral ground-glass + air bronchogram · พยาธิ: Hyaline membrane · วัดปอดพร้อมด้วย L/S ratio > 2',
      trap:'ออกสอบ 5/6 ปี (79/234)! ป้องกัน = Antenatal steroid (Betamethasone/Dexamethasone) ให้แม่ · Surfactant ลดแรงตึงผิว ไม่ใช่ lubricant และไม่ช่วย diffusion!' },
    { id:'tef', wing:'left', group:'airway', cat:'airway', view:'interior', x:230, y:214, bx:348, by:222, icon:'tef', color:'#f472b6', exam:'76/213', ref:'#/b6/6', refLabel:'B6 กล่อง 6 · KT-RS 5',
      short:'TEF (Type C)', sub:'น้ำลายล้น · NG ขดกลับ', title:'Tracheoesophageal Fistula (TEF · VACTERL)',
      cause:'Foregut endoderm แยกหลอดลม–หลอดอาหาร (tracheoesophageal septum) ไม่สมบูรณ์ช่วง Embryonic (wk 4) · Type C พบบ่อยสุด (Esophageal atresia + distal TEF)',
      sign:'แม่มี Polyhydramnios · ทารกน้ำลายฟูมปาก สำลักนมมื้อแรก · ใส่สาย NG tube แล้วขดกลับในอก · Type C มีลมเข้ากระเพาะ → ท้องป่อง · ตรวจหา VACTERL',
      trap:'ออกสอบ 76/213! แยกจาก CDH: TEF ท้องป่อง (มีลมเข้ากระเพาะ) + NG ขดกลับ · ส่วน CDH ท้องแฟบ (scaphoid)!' },
    { id:'cdh', wing:'left', group:'airway', cat:'lobe', view:'exterior', x:286, y:458, bx:350, by:486, icon:'cdh', color:'#fb923c', exam:'77/142, 79/124', ref:'#/b6/6', refLabel:'B6 กล่อง 6 · KT-RS 5',
      short:'CDH (Bochdalek)', sub:'ท้องแฟบ · ไส้อยู่ในอกซ้าย', title:'Congenital Diaphragmatic Hernia (Bochdalek)',
      cause:'Pleuroperitoneal membrane ปิดไม่สนิท (มักซ้ายหลัง = Bochdalek) อวัยวะในท้องดันขึ้นไปอยู่ในช่องอกซ้าย → กดปอดจนเกิด Pulmonary hypoplasia (ตัวชี้ขาดการรอด)',
      sign:'ทารกหอบเขียว + ท้องแฟบ (scaphoid abdomen) + ได้ยินเสียงลำไส้ในอกซ้าย · CXR: ก้อนคล้าย cyst/ลำไส้ในอกซ้าย + mediastinal shift ไปขวา',
      trap:'ออกสอบ 77/142 & 79/124! ระวังข้อ 79/124 ถ้าตัวเลือกเขียน "bronchial tree แตกแขนงผิดปกติ" = CPAM ไม่ใช่ CDH!' },

    // === ◆ OBSTRUCTIVE & RESTRICTIVE (8) ===
    { id:'ar', wing:'left', group:'obsres', cat:'airway', view:'interior', x:216, y:126, bx:114, by:182, icon:'ar', color:'#c084fc', exam:'76/20, 77/140', ref:'#/b6/15', refLabel:'B6 กล่อง 15, 30 · KT-RS 14, 24',
      short:'Allergic Rhinitis', sub:'Turbinate ซีด · INCS · H1', title:'Allergic Rhinitis & Antihistamine / Decongestant',
      cause:'Type I HS: Allergen → Th2 → IgE เกาะ mast cell → degranulation หลั่ง Histamine (เร็ว: คัน จาม น้ำมูกใส) + Leukotriene (ช้า: คัดจมูก)',
      sign:'จาม น้ำมูกใส คัดจมูก คันตา ไม่มีไข้ · Allergic shiner (ขอบตาคล้ำ), Nasal crease, Pale boggy turbinate (บวมซีดไม่แดง)',
      trap:'ออกสอบ 76/20, 77/140! ยาดีสุด = INCS · คนขับรถ/HT+ท้องผูก = 2nd-gen H1 (Loratadine/Fexofenadine · ตั้งครรภ์ใช้ Cetirizine) · พ่น Oxymetazoline >5 วัน → Rebound congestion!' },
    { id:'asthma', wing:'left', group:'obsres', cat:'airway', view:'interior', x:190, y:302, bx:106, by:292, icon:'asthma', color:'#38bdf8', exam:'77/129, 78/201, 79/128', ref:'#/b6/16', refLabel:'B6 กล่อง 16, 34 · KT-RS 14, 25',
      short:'Asthma (BDR+)', sub:'พ่นยา β2 · Samter triad', title:'Bronchial Asthma (Reversible Obstruction · AHR)',
      cause:'Chronic eosinophilic airway inflammation + AHR · กระตุ้นจากสารก่อภูมิแพ้/ออกกำลัง/Aspirin (Samter triad: Asthma + Nasal polyp + แพ้ Aspirin → เบนไป Leukotriene)',
      sign:'หอบ Wheeze (bronchiole) เป็น ๆ หาย ๆ · PFT: FEV1/FVC ↓ + BDR บวก (FEV1 ↑ ≥12% และ ≥200 mL) · Histo: BM หนา, Goblet↑, Curschmann spiral, Charcot-Leyden',
      trap:'ออกทุกปี! Controller หลัก = ICS ± LABA (ห้าม LABA เดี่ยว!) · Reliever = SABA (β2→AC→↑cAMP) · Acute severe พ่น SABA ไม่ดี → Systemic steroid (Pred/IV Dexa) · ห้าม Propranolol!' },
    { id:'copd', wing:'left', group:'obsres', cat:'physio', view:'exterior', x:154, y:374, bx:104, by:400, icon:'copd', color:'#fb923c', exam:'76/277, 77/133, 79/126', ref:'#/b6/17', refLabel:'B6 กล่อง 17 · KT-RS 15',
      short:'COPD (Emphysema)', sub:'ถังเบียร์ · Radial traction ↓', title:'COPD: Emphysema & Chronic Bronchitis',
      cause:'บุหรี่ทำลาย Club cell & ปล่อย Elastase ทำลายผนังถุงลม (Centriacinar = บุหรี่ upper · Panacinar = α1-AT def. lower) → เสีย Elastic recoil & Radial traction → Dynamic airway compression',
      sign:'40 pack-year ไอเรื้อรัง เหนื่อยค่อย ๆ แย่ลง (ไม่ตอบ BD) · Barrel chest · CXR: Hyperinflation + Flattened diaphragm · PFT: Compliance ↑, RV/TLC ↑, DLCO ↓',
      trap:'ออก 3 ปีซ้อน (76/277, 77/133, 79/126)! ยาหลัก COPD = LAMA (Tiotropium) ± LABA (ไม่ใช่ ICS!) · ให้ O2 เป้า SpO2 88–92% (เกินจะยกเลิก HPV + CO2 คั่ง) · Bupropion ห้ามในลมชัก!' },
    { id:'bronchiectasis', wing:'left', group:'obsres', cat:'airway', view:'interior', x:180, y:398, bx:108, by:456, icon:'bronchiectasis', color:'#5eead4', exam:'77/4', ref:'#/b6/25', refLabel:'B6 กล่อง 25 · KT-RS 20',
      short:'Bronchiectasis', sub:'รางรถไฟ Tram-track · Kartagener', title:'Bronchiectasis & Kartagener Syndrome',
      cause:'หลอดลมขยายถาวรจากการอักเสบซ้ำ (หลัง TB, Cystic fibrosis, ABPA, Primary ciliary dyskinesia: Kartagener = dynein arm เสีย + situs inversus + sinusitis + มีบุตรยาก)',
      sign:'ไอเสมหะหนองปริมาณมากเรื้อรัง ไอเป็นเลือด Clubbing · CT: Tram-track & Signet-ring sign (หลอดลมโตกว่าหลอดเลือดแดงคู่กัน) · ติดเชื้อ Pseudomonas / NTM',
      trap:'ออกสอบ 77/4 (Kartagener)! PFT เป็น Obstructive (scooped loop) ที่ "ไม่ตอบสนองยาขยายหลอดลม" เหมือน COPD!' },
    { id:'ipf', wing:'left', group:'obsres', cat:'physio', view:'exterior', x:308, y:414, bx:356, by:428, icon:'ipf', color:'#fcd34d', exam:'77/130, 79/138', ref:'#/b6/18', refLabel:'B6 กล่อง 18 · KT-RS 16',
      short:'IPF (UIP)', sub:'รังผึ้ง Honeycombing · Velcro', title:'Idiopathic Pulmonary Fibrosis (UIP Pattern)',
      cause:'พังผืดใน interstitium ปอดไม่ทราบสาเหตุ (ยาที่ทำ fibrosis: Bleomycin, Amiodarone, MTX, Busulfan, Nitrofurantoin) → Compliance ↓ + Diffusion defect (O2 ต่ำก่อน CO2)',
      sign:'ผู้สูงอายุ เหนื่อยเวลาออกแรง ไอแห้ง ฟังได้ Velcro crackles ฐานปอด + Clubbing · PFT: Restrictive (FEV1/FVC ปกติ/สูง, TLC ↓, DLCO ↓) · HRCT: Subpleural basal Honeycombing',
      trap:'ออกสอบ 77/130, 79/138! เห็น FVC 51%, FEV1 52%, Ratio 98% ห้ามตอบ obstructive → ตอบ Restrictive! รักษา Antifibrotic · หายขาดทางเดียวคือ Lung transplant!' },
    { id:'silicosis', wing:'left', group:'obsres', cat:'lobe', view:'exterior', x:166, y:236, bx:106, by:236, icon:'silicosis', color:'#e2e8f0', exam:'76–79', ref:'#/b6/18', refLabel:'B6 กล่อง 18 · KT-RS 16',
      short:'Silicosis & Coal', sub:'เปลือกไข่ Eggshell · เสี่ยง TB', title:'Silicosis · Coal Worker & Byssinosis',
      cause:'Silicosis: ตัด/โม่หิน ทำแก้ว ก่อสร้างถนน (ซิลิกาทำลาย macrophage) · Coal (Anthracosis): เหมืองถ่านหิน (black pigment) · Byssinosis: ฝ้าย ป่าน ปอ (Monday chest tightness)',
      sign:'Upper lobe nodule (เพราะ apex V/Q สูง ขับฝุ่นช้า) · Silicosis มี Eggshell calcification ที่ hilar node · Caplan syndrome = RA + pneumoconiosis',
      trap:'ออกทุกปี! ถามภาวะแทรกซ้อนของ Silicosis → Pulmonary TB! · ถามโรคฝุ่นที่อยู่ lower lobe → มีแค่ Asbestos ตัวเดียว!' },
    { id:'asbestosis', wing:'left', group:'obsres', cat:'lobe', view:'exterior', x:154, y:434, bx:112, by:512, icon:'asbestosis', color:'#f59e0b', exam:'76/68, 79', ref:'#/b6/18', refLabel:'B6 กล่อง 18 · KT-RS 16',
      short:'Asbestosis & EVALI', sub:'ใยหิน Lower lobe · Plaque', title:'Asbestosis (Lower Lobe) & EVALI (E-cig)',
      cause:'Asbestos: ช่างก่อสร้าง ผ้าเบรก ต่อเรือ ฉนวนท่อ · EVALI: สูบบุหรี่ไฟฟ้าใน 90 วัน + infiltrate ไม่มีสาเหตุอื่น (biopsy พบ lipid-laden macrophage)',
      sign:'Asbestosis เด่น Lower lobe (ตัวเดียวในกลุ่มฝุ่น!) + Calcified pleural plaque + Ferruginous (asbestos) bodies รูปดัมเบลล์',
      trap:'ออกสอบ 76/68! Asbestos ทำให้เกิด "Bronchogenic carcinoma บ่อยที่สุด" แต่จำเพาะสุดคือ "Mesothelioma" · Plaque อย่างเดียวแปลว่าเคยสัมผัส ยังไม่ใช่ fibrosis!' },
    { id:'vasculitis', wing:'left', group:'obsres', cat:'vessel', view:'interior', x:264, y:352, bx:354, by:374, icon:'vasculitis', color:'#a78bfa', exam:'79/200', ref:'#/b6/19', refLabel:'B6 กล่อง 19',
      short:'Sarcoid · GPA · GBM', sub:'c-ANCA · Anti-GBM Linear', title:'Sarcoidosis · GPA (Wegener) · Goodpasture',
      cause:'Sarcoid: Non-caseating granuloma (macrophage สร้าง 1α-hydroxylase → ↑Vit D/Ca) · GPA: c-ANCA (PR3) · EGPA: p-ANCA+Asthma+Eos · Goodpasture: Anti-GBM (Type IV collagen)',
      sign:'Sarcoid: Bilateral hilar LN + ACE↑ + Erythema nodosum · GPA: ไซนัสอักเสบ + ก้อน/โพรงในปอด + GN · Goodpasture: ไอเป็นเลือด + RPGN (RBC cast) + Linear IgG',
      trap:'ออกสอบ 79/200! ไอเป็นเลือด + ปัสสาวะมี RBC cast + Cr สูง → ตรวจ Anti-GBM! · Berylliosis (อวกาศ) ให้ภาพ granuloma เหมือน Sarcoid!' },

    // === RIGHT WING (18): ★ PLEURA, VASCULAR & ER (6) + △ INFECTION & TB (7) + □ CANCER & PHARM (5) ===
    { id:'ptx', wing:'right', group:'pleura', cat:'lobe', view:'exterior', x:324, y:294, bx:362, by:272, icon:'ptx', color:'#ef4444', exam:'75, 77/135, 79/119', ref:'#/b6/21', refLabel:'B6 กล่อง 7, 21 · KT-RS 17',
      short:'Tension PTX', sub:'ปอดแฟบ · Trachea เบี้ยว!', title:'Pneumothorax & Tension Pneumothorax',
      cause:'Primary spontaneous = ชายหนุ่มสูงผอม subpleural bleb แตก · Trauma/แทงอก/แทง subclavian ทะลุ cervical pleura → เสีย negative intrapleural pressure (Ppl = Patm)',
      sign:'เจ็บอกหอบฉับพลัน เสียงหายใจลด เคาะโปร่ง (hyperresonance) · CXR: Visceral pleural line + ไม่มี lung marking · Tension: Trachea เบี้ยวออก + BP ตก + JVP โป่ง',
      trap:'ออกสอบ 77/135, 79/119! Tension PTX ต้องทำ Needle decompression ทันทีไม่ต้องรอ X-ray! · ถูกแทงปอดซ้าย ข้างที่ Ppl ยังติดลบคือ "ข้างขวา"!' },
    { id:'effusion', wing:'right', group:'pleura', cat:'lobe', view:'exterior', x:322, y:434, bx:360, by:536, icon:'effusion', color:'#38bdf8', exam:'77/36, 79/110', ref:'#/b6/21', refLabel:'B6 กล่อง 5, 21 · KT-RS 17',
      short:'Pleural Effusion', sub:'ขอบโค้ง · Light Criteria', title:'Pleural Effusion & Thoracentesis Layers',
      cause:'Transudate (hydrostatic↑/oncotic↓: CHF บ่อยสุด, cirrhosis, nephrotic) vs Exudate (permeability↑: Pneumonia, TB, CA, PE) · Chylothorax = TG สูง (thoracic duct ฉีก)',
      sign:'เคาะทึบ (dullness) + เสียงหายใจลด + Trachea เบี้ยวออก (ตรงข้าม Atelectasis ที่เบี้ยวเข้า!) · Light criteria (Exudate ≥1 ข้อ): Protein >0.5 · LDH >0.6 · Fluid LDH >2/3 ULN',
      trap:'ออกสอบ 77/36, 79/110! เข็มเจาะ pleura แทงชิด "ขอบบนซี่โครงล่าง" (หลบ VAN) ผ่าน parietal pleura หยุดที่ pleural space — "ไม่ผ่าน visceral pleura"!' },
    { id:'edema', wing:'right', group:'pleura', cat:'vessel', view:'interior', x:264, y:304, bx:358, by:322, icon:'edema', color:'#f472b6', exam:'75, 79/125, 79/141', ref:'#/b6/20', refLabel:'B6 กล่อง 20 · KT-RS 17',
      short:'Pulmonary Edema', sub:'ปีกผีเสื้อ Bat-wing · Kerley B', title:'Cardiogenic Pulmonary Edema (CHF)',
      cause:'หัวใจซ้ายล้มเหลว → Hydrostatic pressure ↑ → น้ำรั่วเข้า interstitium & alveoli (Compliance ↓, Work of breathing ↑, J receptor → หายใจเร็วตื้น) · Terbutaline tocolytic ก็ทำได้!',
      sign:'Orthopnea, PND, ไอเสมหะฟองสีชมพู (pink frothy sputum), Crepitation สองข้าง, JVP↑ · CXR: Cephalization → Kerley B lines → Bat-wing (perihilar) opacity',
      trap:'ออกสอบ 79/125, 79/141! น้ำในถุงลมทำตัวเหมือน Shunt + น้ำใน interstitium ทำ Diffusion defect → ให้ O2 แล้ว hypoxemia แก้ได้ไม่หมด!' },
    { id:'ards', wing:'right', group:'pleura', cat:'physio', view:'interior', x:292, y:342, bx:364, by:486, icon:'ards', color:'#f43f5e', exam:'KT-RS', ref:'#/b6/20', refLabel:'B6 กล่อง 20 · KT-RS 17',
      short:'ARDS (DAD)', sub:'Non-cardiogenic · P/F <200', title:'Acute Respiratory Distress Syndrome (ARDS)',
      cause:'Non-cardiogenic pulmonary edema จาก Sepsis, Pneumonia, Aspiration, Trauma, Pancreatitis → ผนังถุงลมรั่ว (permeability ↑) + Surfactant เสีย',
      sign:'หอบรุนแรง Refractory hypoxemia (Shunt · ให้ O2 ไม่ดีขึ้น) · P/F ratio < 200 (ALI < 300) · CXR: Bilateral alveolar infiltrate (white-out) · Histo: DAD + Hyaline membrane',
      trap:'อย่าสับสน ARDS (ผู้ใหญ่ permeability↑) กับ NRDS (ทารกขาด surfactant) แม้ CXR และ hyaline membrane จะคล้ายกัน!' },
    { id:'pe', wing:'right', group:'pleura', cat:'vessel', view:'exterior', x:246, y:268, bx:356, by:222, icon:'pe', color:'#60a5fa', exam:'79/133', ref:'#/b6/20', refLabel:'B6 กล่อง 10, 20 · KT-RS 9, 17',
      short:'Pulmonary Embolism', sub:'Dead space ∞ · CTPA', title:'Pulmonary Embolism (PE · V/Q = ∞)',
      cause:'ลิ่มเลือด DVT ขา (หลังผ่าตัด/บินนาน/CA) อุด Pulmonary artery → Alveolar dead space (มีลมไม่มีเลือด V/Q = ∞) + Obstructive shock',
      sign:'หอบฉับพลัน เจ็บอก pleuritic ไอเป็นเลือด · ABG: Hypoxemia (A–a กว้าง) + Respiratory alkalosis · ECG: Sinus tachy (บ่อยสุด), S1Q3T3',
      trap:'ออกสอบ 79/133! D-dimer ใช้ "Rule out" ตอนสงสัยต่ำ (บวกไม่ยืนยัน) · ยืนยัน Definitive diagnosis = CTPA! · IVDU + หลายก้อน cavitate = Septic emboli (S. aureus)!' },
    { id:'co', wing:'right', group:'pleura', cat:'physio', view:'interior', x:276, y:386, bx:230, by:542, icon:'co', color:'#ef4444', exam:'79/120', ref:'#/b6/8', refLabel:'B6 กล่อง 8 · KT-RS 8',
      short:'CO Poisoning', sub:'Cherry-red · SpO2 หลอก ←', title:'CO Poisoning & Cyanide (Histotoxic Hypoxia)',
      cause:'CO (อู่รถ/จอดรถใต้ดิน/เผาถ่าน) จับ Hb แน่นกว่า O2 ~250 เท่า → ลด O2 content + Left shift (Hb ไม่ยอมปล่อย O2) · Cyanide ยับยั้ง cytochrome oxidase',
      sign:'CO: ปวดหัว สับสน ผิวแดง cherry-red · Pulse oximeter อ่าน SpO2 ปกติหลอก! ต้องตรวจ Co-oximetry · Cyanide: Venous PO2 สูง (ชนิดเดียวที่ PvO2 ↑!)',
      trap:'ออกสอบ 79/120! COHb → Left shift + รักษาด้วย 100% O2 (หรือ Hyperbaric) · Methemoglobin (Fe³⁺) SpO2 ค้างที่ ~85%!' },

    // === △ INFECTION & TB (7) ===
    { id:'cap', wing:'right', group:'infect', cat:'lobe', view:'exterior', x:166, y:334, bx:106, by:350, icon:'cap', color:'#fb923c', exam:'74–76, 79/130', ref:'#/b6/26', refLabel:'B6 กล่อง 26 · KT-RS 21',
      short:'CAP Typical', sub:'Lancet คู่ · Consolidation', title:'Typical CAP (S. pneumoniae · Klebsiella · Melioidosis)',
      cause:'S. pneumoniae บ่อยสุด (GP lancet diplococci, capsule → opsonization) · ดื่มเหล้า = Klebsiella (currant jelly) · หลัง Flu = S. aureus · DM อีสาน = B. pseudomallei (bipolar safety pin)',
      sign:'ไข้สูง ไอมีเสมหะ (rusty) · Sign of consolidation: Dullness, Bronchial breath sound, ↑Tactile fremitus, Egophony · Lobar 4 ระยะ: Congestion→Red→Gray hepatization→Resolution',
      trap:'ออกสอบ 76/50, 79/130! วัคซีนเด็ก <2 ปีต้องใช้ Conjugate (T-dependent) · GN diplococci รูปไตในเสมหะ/ไซนัส = Moraxella (79/132) · รักษา CAP = β-lactam + Macrolide หรือ Resp. FQ!' },
    { id:'atypical', wing:'right', group:'infect', cat:'airway', view:'interior', x:298, y:304, bx:362, by:374, icon:'atypical', color:'#fde047', exam:'78/104, 79/140', ref:'#/b6/27', refLabel:'B6 กล่อง 27 · KT-RS 21',
      short:'Atypical (Mycoplasma)', sub:'ไข่ดาว PPLO · Cold agglut.', title:'Atypical Pneumonia (Mycoplasma · Legionella)',
      cause:'Mycoplasma pneumoniae (ไม่มี cell wall → ย้อม Gram ไม่ติด, β-lactam ไม่ได้ผล!) · Legionella (แอร์/น้ำปนเปื้อน, เลี้ยงบน BCYE, Na ต่ำ + ท้องเสีย + urine Ag)',
      sign:'Walking pneumonia: ไอแห้ง ไข้ต่ำเป็นสัปดาห์ Film แย่กว่าอาการ (bilateral interstitial) · Mycoplasma: Fried-egg colony บน PPLO, Bullous myringitis, Cold agglutinin (IgM anti-I)',
      trap:'ออกสอบ 78/104, 79/123, 79/140! ได้ Ceftriaxone ไม่ดี → เปลี่ยนเป็น Macrolide · ได้ Azithromycin ไม่ดี (ดื้อ) → Doxycycline หรือ FQ!' },
    { id:'abscess', wing:'right', group:'infect', cat:'lobe', view:'exterior', x:196, y:368, bx:110, by:408, icon:'abscess', color:'#a3e635', exam:'B6', ref:'#/b6/27', refLabel:'B6 กล่อง 4, 27 · KT-RS 21',
      short:'Aspiration & Abscess', sub:'โพรง Air-fluid level', title:'Aspiration Pneumonia & Lung Abscess',
      cause:'สำลักเชื้อจากช่องปาก (Mixed aerobe + anaerobe) ในคนดื่มเหล้า ฟันผุ ติดเตียง หมดสติ · ท่านอนหงายลง Superior segment ของ lower lobe',
      sign:'ไอมีเสมหะเหม็นเน่า ไข้ · CXR: Cavity with air-fluid level (โพรงมีระดับน้ำและลม)',
      trap:'ยาคลุมทั้ง aerobe + anaerobe = Amoxicillin-clavulanate หรือ Ceftriaxone + Clindamycin!' },
    { id:'tb', wing:'right', group:'infect', cat:'lobe', view:'exterior', x:180, y:194, bx:114, by:178, icon:'tb', color:'#ef4444', exam:'75, 78/203, 79/134', ref:'#/b6/28', refLabel:'B6 กล่อง 28 · KT-RS 22',
      short:'Pulmonary TB', sub:'ถ้ำยอดปอด · Caseating', title:'Pulmonary Tuberculosis (Primary vs Reactivation)',
      cause:'Primary: Ghon focus + hilar LN (Ghon complex) · Secondary Reactivation: Apex (O2/V/Q สูง!) · ภูมิ: Macrophage→IL-12→Th1→IFN-γ · TNF-α คง granuloma (anti-TNF → reactivation!)',
      sign:'ไอเรื้อรัง ไอเป็นเลือด ไข้ต่ำ เหงื่อออกกลางคืน น้ำหนักลด · Histo: Caseating granuloma + Epithelioid + Langhans giant cell · Initial rapid test: Xpert MTB/RIF (ตรวจ rpoB ด้วย)',
      trap:'ออกสอบทุกปี! Gold standard = Culture · TST/IGRA แยก active ไม่ได้ · เด็ก <5 ปีสัมผัส TB ต้องให้ Preventive therapy แม้ผลแรกลบ (window period · 78/203, 79/136)!' },
    { id:'pcp', wing:'right', group:'infect', cat:'airway', view:'interior', x:260, y:414, bx:358, by:432, icon:'pcp', color:'#38bdf8', exam:'74.2/45, 79/36', ref:'#/b6/29', refLabel:'B6 กล่อง 29 · KT-RS 23',
      short:'PCP & Nocardia', sub:'ถ้วย GMS · mAFB+ · TMP-SMX', title:'PCP (HIV CD4<200) & Nocardia (mAFB+)',
      cause:'PCP (Pneumocystis jirovecii): HIV CD4 < 200 · Nocardia: SLE/Transplant · GP branching filament · AFB ลบแต่ modified AFB บวก · มักมี Brain abscess ร่วม',
      sign:'PCP: เหนื่อยค่อยเป็นค่อยไป ออกแรง SpO2 ตก ฟังปอดปกติ · CXR: Bilateral ground-glass · ย้อม GMS เห็น cyst รูปถ้วย/จานบิน · รักษาทั้งคู่ด้วย TMP-SMX (+ Steroid ใน PCP hypoxemia)',
      trap:'ออกสอบ 79/36 & 74.2/45! PCP แพ้ Sulfa → Clindamycin + Primaquine! · เด็ก 10 เดือนเป็น PCP + เชื้อราในปากซ้ำ = CD40L defect (Hyper-IgM)!' },
    { id:'aspergillus', wing:'right', group:'infect', cat:'vessel', view:'exterior', x:282, y:214, bx:358, by:172, icon:'aspergillus', color:'#c084fc', exam:'75.2/29, 77/143', ref:'#/b6/29', refLabel:'B6 กล่อง 29 · KT-RS 23',
      short:'Aspergillus (45°)', sub:'ลูกบอลรา · Angioinvasive', title:'Aspergillus (Aspergilloma · ABPA · Invasive)',
      cause:'Aspergillus fumigatus: Septate hyphae แตกแขนงมุมแหลม 45° (dichotomous) · เทียบ Mucor = กว้างไม่มี septum มุมป้าน (DKA)',
      sign:'① Aspergilloma: ก้อนราในโพรง TB เก่า + Air crescent sign + ไอเป็นเลือด ② ABPA: Asthma/CF + Finger-in-glove + Eos↑ ③ Invasive (Neutropenia): Halo sign + รุกหลอดเลือด→Infarct',
      trap:'ออกสอบ 75.2/29, 77/143! Invasive aspergillosis รักษาด้วย Voriconazole (ห้ามตอบ Aspergilloma ถ้าชันสูตรเจอ hyphae ในผนังหลอดเลือด + thrombosis!) · กินปูดิบไข่มีฝา = Paragonimus!' },
    { id:'pertussis', wing:'right', group:'infect', cat:'airway', view:'interior', x:200, y:272, bx:112, by:292, icon:'pertussis', color:'#fb7185', exam:'76/11, 79/127, 79/135', ref:'#/b6/25', refLabel:'B6 กล่อง 24, 25 · KT-RS 19, 20',
      short:'Pertussis · RSV · Diph.', sub:'Whoop · Syncytia · Elek', title:'Pertussis · RSV Bronchiolitis & Diphtheria',
      cause:'Pertussis: Bordetella pertussis (GNCB) สร้าง toxin ADP-ribosylate Gi → ↑cAMP + Lymphocytosis · RSV: F protein → Syncytia (ทารก <2 ปี) · Diphtheria: EF-2 toxin',
      sign:'Pertussis: ไอเป็นชุดตามด้วยสูดดัง Whoop + ตาขาวแดง (Rx Macrolide) · RSV: Wheeze+crackles + Multinucleated clump · Diphtheria: เยื่อสีเทา + Bull neck + Myocarditis (ตรวจ Elek test)',
      trap:'ออกสอบ 79/127, 79/135, 76/11! Influenza: Oseltamivir ยับยั้ง Neuraminidase (viral release) · หวัด+ตาแดง = Adenovirus · Owl\'s eye = CMV ไม่ใช่ RSV!' },

    // === □ CANCER & PHARM (5) ===
    { id:'lungca', wing:'right', group:'cancer', cat:'vessel', view:'exterior', x:204, y:294, bx:110, by:462, icon:'lungca', color:'#ef4444', exam:'74–75, 78–79', ref:'#/b6/22', refLabel:'B6 กล่อง 22 · KT-RS 18',
      short:'Lung Cancer (3 ชนิด)', sub:'SCLC "A" · SCC "C" · Adeno', title:'Lung Cancer: SCLC · Squamous · Adenocarcinoma',
      cause:'Central: Small cell (neuroendocrine, chromogranin A, nuclear molding) & Squamous (บุหรี่, keratin pearl, intercellular bridge, cavity) · Peripheral: Adeno (หญิงไม่สูบ, TTF-1, EGFR)',
      sign:'Paraneoplastic: SCLC = "ตัว A" (ACTH Cushing, ADH SIADH, LEMS ดีขึ้นหลังออกแรง) · SCC = "ตัว C" (PTHrP → Ca สูง!) · Adeno = Clubbing/HOA · Large cell = Gynecomastia (hCG)',
      trap:'ออกสอบทุกปี (79/66 LEMS)! SCLC ให้ Chemo ไม่ผ่าตัด · มะเร็งปอดลามไป Hilar LN ก่อน (78/149) · Adeno EGFR ในคนเอเชียใช้ TKI (ดื้อด้วย T790M)!' },
    { id:'pancoast', wing:'right', group:'cancer', cat:'vessel', view:'exterior', x:278, y:186, bx:354, by:120, icon:'pancoast', color:'#f43f5e', exam:'79', ref:'#/b6/22', refLabel:'B6 กล่อง 22 · KT-RS 18',
      short:'Pancoast + Horner', sub:'ก้อนยอดปอด · แหบ · ม่านตาเล็ก', title:'Pancoast Tumor (Superior Sulcus) & Horner Syndrome',
      cause:'มะเร็งที่ยอดปอด (Apex) ลุกลามกดโครงสร้างรอบข้าง: Sympathetic chain/stellate ganglion, RLN, Brachial plexus (C8–T1), Phrenic n., SVC',
      sign:'Horner triad (Ptosis หนังตาตก + Miosis รูม่านตาเล็ก + Anhidrosis) + เสียงแหบ (RLN) + ปวดชา/อ่อนแรงมือด้าน ulnar',
      trap:'โจทย์คลาสสิก: ชายสูบบุหรี่ ก้อนยอดปอด + Ptosis + Miosis + เสียงแหบ → กด Sympathetic trunk และ Recurrent laryngeal nerve!' },
    { id:'svc', wing:'right', group:'cancer', cat:'vessel', view:'exterior', x:222, y:236, bx:230, by:92, icon:'svc', color:'#818cf8', exam:'77/136, 78/161', ref:'#/b6/5', refLabel:'B6 กล่อง 5, 22 · KT-RS 18',
      short:'SVC & Thymoma (4T)', sub:'หน้าแขนบวม · MG หนังตาตก', title:'SVC Syndrome & Anterior Mediastinum (4T · Thymoma)',
      cause:'Anterior mediastinal mass = 4T (Thymoma, Teratoma, Thyroid, Terrible lymphoma) · Thymoma กด Left brachiocephalic v. และสัมพันธ์ Myasthenia Gravis (anti-AChR) + PRCA',
      sign:'SVC syndrome: หน้าบวม แขนบวม เส้นเลือดหน้าอกโป่ง (ขาไม่บวม!) · Thymoma + MG: หนังตาตก เห็นภาพซ้อน อ่อนแรงแย่ลงเมื่อใช้ซ้ำตอนเย็น (ตรงข้าม LEMS!)',
      trap:'ออกสอบ 77/136 & 78/161! แยก MG (Thymoma · แย่ลงเมื่อใช้ซ้ำ) ออกจาก LEMS (SCLC · ดีขึ้นเมื่อออกแรง + DTR ลด)!' },
    { id:'mesothelioma', wing:'right', group:'cancer', cat:'lobe', view:'exterior', x:138, y:328, bx:106, by:518, icon:'mesothelioma', color:'#fb923c', exam:'76/68', ref:'#/b6/23', refLabel:'B6 กล่อง 23 · KT-RS 18',
      short:'Mesothelioma & NPC', sub:'เปลือกหุ้มปอด · EBV Rosenmüller', title:'Mesothelioma (Asbestos) & Nasopharyngeal CA (EBV)',
      cause:'Mesothelioma: มะเร็งเยื่อหุ้มปอดจาก Asbestos (ยีน BAP1, CDKN2A, NF2) · NPC: Undifferentiated SCC จาก EBV เริ่มที่ Fossa of Rosenmüller',
      sign:'Mesothelioma: Pleura หนาเป็นเปลือกหุ้มรอบปอด + น้ำในช่องเยื่อหุ้มปอด · NPC: ก้อนคอโตไม่เจ็บ คัดจมูก/หูอื้อข้างเดียว (อุด Eustachian tube) เลือดกำเดา CN palsy',
      trap:'ออกสอบ 76/68! เห็น Mesothelioma ในคนงานโรงงานฉนวน/ผ้าเบรก → ตอบ Asbestos · เห็นชายวัยกลางคน ก้อนคอ+หูอื้อข้างเดียว → EBV (NPC)!' },
    { id:'pharm', wing:'right', group:'cancer', cat:'physio', view:'interior', x:230, y:366, bx:230, by:548, icon:'pharm', color:'#2dd4bf', exam:'74–79, 79/10', ref:'#/b6/31', refLabel:'B6 กล่อง 31, 34 · KT-RS 25, 26',
      short:'ยา TB (RIPE) & ยาหอบ', sub:'H–B6 · R–ส้ม · Z–Gout · E–ตา', title:'ยา TB (2HRZE/4HR) · ยา Asthma/COPD & ยาแก้ไอ',
      cause:'TB 2HRZE/4HR: H (mycolic acid, katG) · R (RNA pol, rpoB, CYP inducer) · Z (กรด) · E (arabinogalactan) · ยาแก้ไอ: ห้ามกดไอเมื่อมีเสมหะ · ACEi → Bradykinin ไอแห้ง (เปลี่ยน ARB)',
      sign:'H = ตับ+ปลายประสาทอักเสบ (ให้ B6!) · R = น้ำสีส้ม+ตับ+ยาคุมล้มเหลว · Z = ตับ+Gout (uric↑) · E = Optic neuritis (ตาบอดสีแดง-เขียว, ไม่พิษตับ!)',
      trap:'ออกสอบ 5/6 ปี! ปวดข้อ Gout = Pyrazinamide (79/10) · ตับอักเสบตัวที่ใช้ต่อได้ = Ethambutol (77/39) · inhA mutation = ดื้อ Ethionamide · ICS = เชื้อราในปาก · Theophylline = PDE inh. TI แคบ!' }
  ];

  // Dynamic 4-Layer Atlas Reference Strip
  const ATLAS = {
    exterior: {
      lobe: 'ปอดขวา 3 กลีบ (RUL/RML/RLL · Horizontal+Oblique) · ซ้าย 2 กลีบ (LUL+Lingula/LLL) · ขอบปอด 6-8-10 vs Pleura 8-10-12 · ปวดไหล่ = Phrenic (C3–5) · แทงเข็มชิดขอบบนซี่ล่าง ไม่ผ่าน Visceral pleura',
      airway: 'Apex (Pancoast / Reactivation TB) · RML ลบขอบหัวใจขวา / RLL ลบขอบ Diaphragm (Silhouette sign) · ฟัง RUL ที่ 2nd ICS · Lower lobe ฟังด้านหลังถึง T10 · Diaphragm 4 ส่วน (Bochdalek ซ้ายหลัง)',
      physio: 'Compliance: Emphysema ↑ (เสีย elastic recoil/radial traction) vs Fibrosis/Edema/NRDS ↓ · Intrapleural P ปกติ −5 cmH2O (รั่ว = Patm → ปอดแฟบ) · West Zone 1 (Apex V/Q↑) → Zone 3 (Base V/Q↓)',
      vessel: 'Mediastinum หน้า = 4T (Thymoma กด L brachiocephalic v. + MG) · SVC syndrome (หน้าแขนบวม) · Lymph: Intrapulmonary → Hilar (แรกสุด!) → Carinal → Paratracheal · PE (Dead space V/Q=∞)'
    },
    interior: {
      lobe: 'Embryo: Foregut endoderm → Pseudoglandular (wk 5–16) → Canalicular (16–26 เริ่มแลกก๊าซ) → Saccular (26–36 สร้าง Surfactant DPPC) → Alveolar · คลอด <34 wk → NRDS (Antenatal steroid)',
      airway: 'Nasal Meatus (Middle = F/M/AE · Inferior = NL duct) · Larynx (Post. cricoarytenoid เปิด, RLN แหบ) · RMB สั้นกว้างชัน (FB/Aspiration) · Bronchiole ไม่มี cartilage มี smooth muscle (Wheeze) + Club cell · Type II สร้าง DPPC',
      physio: 'Spirometry วัด RV/FRC/TLC ไม่ได้ · Obstructive (FEV1/FVC↓, scooped) vs Restrictive (ratio ปกติ, TLC↓) · O2–Hb Curve (P50=27 · Right shift: ↑CO2/H+/Temp/2,3-BPG · Left: COHb) · Central (CO2) vs Peripheral (O2<60)',
      vessel: 'Alveolar–Capillary diffusion (Fick: O2 เสียก่อนใน Fibrosis) · Shunt (V/Q=0 ให้ O2 ไม่ดีขึ้น: ARDS/Edema/Atelectasis) · HPV (ปอดหดหลอดเลือดเมื่อ O2 ต่ำ) · Invasive Aspergillus รุกหลอดเลือด→Infarct'
    }
  };

  // === GROUPED MAP 1: PFT SPIROMETRY & FLOW-VOLUME LOOP ===
  const PFT_PATTERNS = [
    { id:'normal', name:'Normal Spirometry', fev1fvc:'≥ 75% (GOLD ≥ 70%)', fvc:'≥ 80%', tlc:'ปกติ', rv:'ปกติ', dlco:'ปกติ', color:'#5eead4',
      loop:'ยอดแหลมช่วงหายใจออก (PEFR สูง) แล้วลงเป็นเส้นตรงเฉียง · หายใจเข้าโค้งครึ่งวงกลมสมมาตร',
      note:'ถ้า FEV1/FVC ≥75% และ FVC ≥80% ให้ดู FEF25–75 ต่อ (<65% = Small airway disease) · Spirometry วัด RV, FRC, TLC ไม่ได้ ต้องใช้ Body plethysmography / He dilution' },
    { id:'asthma', name:'Obstructive — Asthma (Reversible)', fev1fvc:'< 75% (↓)', fvc:'ปกติ / ↓ เล็กน้อย', tlc:'ปกติ / ↑', rv:'↑↑ (Air trapping)', dlco:'ปกติ / ↑', color:'#38bdf8',
      loop:'Scooped (เว้าลงเหมือนช้อน) ช่วงหายใจออก · หลังพ่น BD ลูปดีขึ้นชัดเจน!',
      note:'Bronchodilator response บวก: FEV1 เพิ่ม ≥ 12% และ ≥ 200 mL · Acute asthma มี air trapping → RV ↑, FRC ↑ · DLCO ปกติ (ใช้แยกจาก Emphysema!)' },
    { id:'copd', name:'Obstructive — COPD / Bronchiectasis', fev1fvc:'< 70% post-BD (↓↓)', fvc:'ปกติ / ↓ เทียม', tlc:'↑ (Hyperinflation)', rv:'↑↑ (Barrel chest)', dlco:'↓ (Emphysema)', color:'#fb923c',
      loop:'Scooped ลึกมาก (Dog-leg) จาก Dynamic airway compression · ไม่ตอบสนอง BD!',
      note:'ถ้า FVC < 80% ร่วมด้วย อย่ารีบตอบ Mixed! ให้คำนวณ Corrected FVC = FVC + (70 − ratio) · Emphysema: Compliance ↑, Elastic recoil ↓, DLCO ↓ (79/126)' },
    { id:'restrictive', name:'Restrictive — IPF / Chest Wall / NM', fev1fvc:'ปกติ / สูง (≥80–98%)', fvc:'< 80% (↓↓)', tlc:'↓↓ (ยืนยันด้วย TLC!)', rv:'↓ (IPF) / ↑ (MG)', dlco:'↓ (IPF) / ปกติ (Wall)', color:'#fcd34d',
      loop:'Witch\'s hat: รูปทรงเหมือนปกติทุกอย่าง แต่ "ย่อส่วนเล็กลง" แนวแกนนอนแคบลง',
      note:'ออกสอบ 77/130 & 79/138! FVC 51%, FEV1 52%, Ratio 98% = Restrictive · แยก Parenchyma (IPF: DLCO ↓) vs Extraparenchyma (อ้วน/MG: DLCO ปกติ)!' },
    { id:'upper', name:'Upper Airway Obstruction (3 แบบ)', fev1fvc:'แปรผัน', fvc:'ปกติ', tlc:'ปกติ', rv:'ปกติ', dlco:'ปกติ', color:'#f472b6',
      loop:'① Fixed (Tracheal stenosis): แบนทั้งเข้า–ออก (กล่องสี่เหลี่ยม) · ② Variable Intrathoracic: แบนช่วง "หายใจออก" · ③ Variable Extrathoracic (Vocal cord/Croup): แบนช่วง "หายใจเข้า" (Stridor)',
      note:'จำง่าย: Extra = แบนตอนหายใจ "เข้า" (ความดันในท่อลบดูดผนังยุบ) · Intra = แบนตอนหายใจ "ออก" (ความดันในอกบีบท่อ) · Fixed = แบนทั้ง 2 ด้าน!' }
  ];

  // === GROUPED MAP 2: V/Q WEST ZONES · O2-Hb CURVE & ABG ===
  const WEST_ZONES = [
    { id:'z1', name:'Zone 1 (Apex · ยอดปอด)', pressure:'PA > Pa > Pv', vq:'V/Q สูง (~3.0) · PO2 สูง · PCO2 ต่ำ', color:'#fde047',
      note:'ปกติแทบไม่มี Zone 1 (เกิดเมื่อ Shock / PEEP สูง → Dead space!) · ยอดปอด O2 สูงและน้ำเหลืองไหลช้า → TB Reactivation & Silicosis/Coal ชอบอยู่ที่ Apex!' },
    { id:'z2', name:'Zone 2 (Middle · กลางปอด)', pressure:'Pa > PA > Pv (Waterfall)', vq:'V/Q สมดุล (~0.8–1.0)', color:'#5eead4',
      note:'เลือดไหลตามความต่าง (Pa − PA) เหมือนน้ำตก · PVR ต่ำสุดที่ FRC · เมื่อออกกำลังกาย Recruitment + Distension เปิดเส้นเลือดไปยอดปอดมากขึ้น' },
    { id:'z3', name:'Zone 3 (Base · ฐานปอด)', pressure:'Pa > Pv > PA', vq:'V/Q ต่ำ (~0.6) · Perfusion มากสุด', color:'#38bdf8',
      note:'แรงโน้มถ่วงทำให้ทั้ง V และ Q เพิ่มลงล่าง แต่ Q เพิ่มเร็วกว่า V → ฐานปอดจึง V/Q ต่ำกว่ายอดปอด' },
    { id:'shunt', name:'Shunt (V/Q = 0) vs Dead Space (V/Q = ∞)', pressure:'A–a Gradient กว้างทั้งคู่!', vq:'Shunt = มีเลือดไม่มีลม · Dead Space = มีลมไม่มีเลือด', color:'#fb7185',
      note:'Shunt (Atelectasis, ARDS, Edema, AVM, FB อุด): ให้ O2 100% "ไม่ดีขึ้น" (78/198, 79/139) · Dead Space (PE, Shock): ลมเข้าออกเปล่า · Hypoventilation/ที่สูง = A–a ปกติ!' }
  ];

  const O2_SHIFTS = {
    right: { title:'Right Shift (P50 ↑ → ปล่อย O2 ให้เนื้อเยื่อง่ายขึ้น)', color:'#fb7185',
      factors:'CADET, face Right! → ↑ CO2 · ↑ Acid (H⁺ / pH↓) · ↑ 2,3-BPG · Exercise · ↑ Temperature (Hyperthermia)',
      exam:'ออกสอบ 79/118! นักวิ่งมาราธอนไปอยู่ที่สูงนาน ๆ → ↑EPO (Polycythemia) + ↑2,3-BPG → Right shift (↓Hb–O2 affinity) · Tension PTX + CO2 คั่ง = Affinity ลด!' },
    left: { title:'Left Shift (P50 ↓ → จับ O2 แน่น ไม่ยอมปล่อยให้เนื้อเยื่อ)', color:'#38bdf8',
      factors:'↓ CO2 (Hyperventilation/Panic) · Alkalosis (pH↑) · ↓ Temp · ↓ 2,3-BPG · HbF · Methemoglobin · CO poisoning',
      exam:'ออกสอบ! Hyperventilation + มือจีบเกร็ง (Carpopedal spasm) → CO2 ต่ำ → Left shift (Affinity เพิ่ม) · ขึ้นที่สูง "ช่วงแรก" หายใจเร็ว → Respiratory alkalosis → Left shift!' },
    co: { title:'CO Poisoning (ลด Max O2 Content + Left Shift!)', color:'#c084fc',
      factors:'CO จับ Hb แน่นกว่า O2 ~250 เท่า → แย่งที่ O2 และทำให้ Hb ที่เหลือจับ O2 แน่นขึ้น (Left shift)',
      exam:'ออกสอบ 79/120! รปภ.อู่รถใต้ดิน ปวดหัว สับสน SpO2 99% (หลอก!) · ยืนยันด้วย Co-oximetry · รักษา 100% O2 / Hyperbaric!' }
  };

  const ABG_ROWS = [
    { dis:'Metabolic Acidosis', prim:'HCO3⁻ ↓ · pH ↓', comp:'Winter: PaCO2 = 1.5 × HCO3 + 8 ± 2', trap:'ถ้า PaCO2 จริงต่ำกว่า Winter = มี Resp. alkalosis ซ้อน (Salicylate) · คิด AG = Na−(Cl+HCO3) และ Delta-delta (77/128)' },
    { dis:'Metabolic Alkalosis', prim:'HCO3⁻ ↑ · pH ↑', comp:'PaCO2 ≈ 0.7 × HCO3 + 21 ± 2', trap:'อาเจียนเสีย HCl, Loop/Thiazide diuretic (HypoK)' },
    { dis:'Respiratory Acidosis', prim:'PaCO2 ↑ · pH ↓', comp:'ต่อ PCO2 ↑10: Acute HCO3 ↑1 · Chronic ↑4', trap:'Opioid RR 8 (เข็มฉีดยา), COPD CO2 คั่ง, Phrenic/GBS อ่อนแรง (A–a ปกติ!)' },
    { dis:'Respiratory Alkalosis', prim:'PaCO2 ↓ · pH ↑', comp:'ต่อ PCO2 ↓10: Acute HCO3 ↓2 · Chronic ↓5', trap:'Panic attack (มือจีบ), ที่สูงระยะแรก, PE, Salicylate ระยะแรก' }
  ];

  // === GROUPED MAP 3: LUNG CANCER · PNEUMONIA/IMMUNOCOMP · TB RIPE ===
  const CANCER_ZONES = [
    { id:'sclc', name:'Small Cell Lung CA (SCLC)', loc:'Central (ใกล้ขั้วปอด)', color:'#ef4444',
      histo:'Neuroendocrine (Chromogranin A+) · เซลล์เล็ก Salt-and-pepper · Nuclear molding · TP53/RB1',
      para:'"ตัว A": Ectopic ACTH (Cushing, K↓) · ADH (SIADH, Na 110) · Lambert-Eaton (LEMS: ดีขึ้นหลังออกแรง, DTR↓ · 79/66)',
      rx:'แพร่กระจายเร็วมาก → รักษาด้วย Chemotherapy (ไม่ผ่าตัด!)' },
    { id:'scc', name:'Squamous Cell CA (SCC)', loc:'Central (Hilar · มักเป็นโพรง)', color:'#fb923c',
      histo:'สัมพันธ์สูบบุหรี่จัด (Squamous metaplasia) · Keratin pearl + Intercellular bridge',
      para:'"ตัว C": Hypercalcemia (PTHrP · Ca 14 ปัสสาวะบ่อย) · Cavity · Central',
      rx:'ผ่าตัดได้ถ้าเจอระยะต้น · แพร่ไป Hilar LN ก่อน (78/149)' },
    { id:'adeno', name:'Adenocarcinoma (พบบ่อยสุด)', loc:'Peripheral (ขอบปอด)', color:'#38bdf8',
      histo:'หญิง / คนไม่สูบบุหรี่ · Gland/Mucin+ · TTF-1+ · Lepidic/Acinar/Papillary',
      para:'Clubbing (Hypertrophic osteoarthropathy) · Hypercoagulability/Thrombosis',
      rx:'ตรวจยีน EGFR (คนเอเชีย → TKI · ดื้อด้วย T790M) · ALK · ROS1 · KRAS' },
    { id:'pancoast', name:'Pancoast Tumor & SVC', loc:'Apex ยอดปอด / Mediastinum', color:'#a78bfa',
      histo:'มักเป็น NSCLC ที่ยอดปอด (Superior sulcus) · กดรอบข้าง',
      para:'Horner (Ptosis/Miosis/Anhidrosis) + เสียงแหบ (RLN) + ชาแขน ulnar (Brachial plexus) + SVC syndrome (หน้าแขนบวม)',
      rx:'SVC emergency ถ้ากล่องเสียงบวม/ซึม · Anterior mediastinum = 4T (Thymoma + MG)' }
  ];

  const BUG_CLUES = [
    { clue:'GP Lancet diplococci · เสมหะสีสนิม · ตัดม้าม', bug:'S. pneumoniae (Capsule → Opsonization)', rx:'β-lactam ± Macrolide (76/50)', color:'#fb923c' },
    { clue:'ดื่มเหล้า · เสมหะแดงคล้ำ (Currant jelly)', bug:'Klebsiella pneumoniae', rx:'3rd-gen Cephalosporin', color:'#f59e0b' },
    { clue:'DM อีสาน ทำนา · GNB Bipolar (Safety pin)', bug:'Burkholderia pseudomallei (Melioidosis)', rx:'Ceftazidime / Meropenem (79/130)', color:'#ef4444' },
    { clue:'Walking pneumonia · ไข่ดาว PPLO · Cold agglutinin', bug:'Mycoplasma pneumoniae (ไม่มี cell wall)', rx:'Macrolide → ดื้อใช้ Doxy/FQ (79/140)', color:'#fde047' },
    { clue:'แอร์/น้ำปนเปื้อน · Na ต่ำ + ท้องเสีย · BCYE', bug:'Legionella pneumophila (Urine Ag)', rx:'Macrolide / Resp. FQ', color:'#38bdf8' },
    { clue:'HIV CD4 <200 · Sat drop · GMS รูปถ้วย', bug:'Pneumocystis jirovecii (PCP)', rx:'TMP-SMX + Steroid (แพ้: Clinda+Primaquine · 79/36)', color:'#5eead4' },
    { clue:'SLE/Transplant · คล้าย TB + Brain abscess · mAFB+', bug:'Nocardia (GP branching filament)', rx:'TMP-SMX (74.2/45)', color:'#a78bfa' },
    { clue:'Neutropenia/โพรงเก่า · Septate 45° · Halo/Air crescent', bug:'Aspergillus fumigatus', rx:'Invasive: Voriconazole (77/143)', color:'#f472b6' }
  ];

  const TB_DRUGS = [
    { code:'H', name:'Isoniazid (INH)', mech:'ยับยั้ง Mycolic acid (ต้องกระตุ้นด้วย katG)', se:'Hepatitis + Peripheral neuropathy → ต้องให้ Pyridoxine (Vit B6) ทุกครั้ง! · inhA mutation → ดื้อ Ethionamide', color:'#5eead4' },
    { code:'R', name:'Rifampicin (RIF)', mech:'ยับยั้ง RNA polymerase (ดื้อที่ยีน rpoB · Xpert ตรวจ)', se:'น้ำตา/ปัสสาวะสีส้ม + Hepatitis (ตัวเหลือง) + Potent CYP450 inducer (ยาคุม/Warfarin ล้มเหลว!)', color:'#fb923c' },
    { code:'Z', name:'Pyrazinamide (PZA)', mech:'ออกฤทธิ์ดีในสภาวะกรด (ใน macrophage)', se:'Hepatitis + Hyperuricemia / ปวดข้อ Gout! (ออกสอบ 4 รอบ · 79/10)', color:'#ef4444' },
    { code:'E', name:'Ethambutol (EMB)', mech:'ยับยั้ง Arabinogalactan (ผนังเซลล์)', se:'Optic neuritis (ตาพร่า ตาบอดสีแดง-เขียว) · "ไม่เป็นพิษต่อตับ!" (ใช้ต่อได้เมื่อตับอักเสบ · 77/39)', color:'#a78bfa' }
  ];

  window.ALVEOLE_DATA = { ICON_INNER, CARDS, ATLAS, PFT_PATTERNS, WEST_ZONES, O2_SHIFTS, ABG_ROWS, CANCER_ZONES, BUG_CLUES, TB_DRUGS };
})();
