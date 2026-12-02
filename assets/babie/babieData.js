/* =========================================================================
   BABIE_DATA — Complete Reproductive & Embryology Visual Mnemonic Dataset
   34 Cards (kt-embryo 1–15 + kt-repro 1–23) + 4-Layer Atlas + 3 Grouped Maps
   ========================================================================= */
(function () {
  'use strict';

  const ICON_INNER = {
    // === ♥ EMBRYO & GERM LAYERS / NEURAL CREST (8) ===
    germ3: '<path d="M12,22 Q32,12 52,22" fill="none" stroke="#38bdf8" stroke-width="6.5" stroke-linecap="round"/><path d="M12,33 Q32,25 52,33" fill="none" stroke="#fb7185" stroke-width="6.5" stroke-linecap="round"/><path d="M12,44 Q32,38 52,44" fill="none" stroke="#fcd34d" stroke-width="6.5" stroke-linecap="round"/><circle cx="32" cy="14" r="3" fill="#fde047"/><text x="32" y="59" text-anchor="middle" font-size="8.5" fill="#ccfbf1" font-weight="800">3 GERM</text>',
    oogenesis: '<circle cx="24" cy="30" r="14" fill="#f472b6" fill-opacity="0.25" stroke="#f9a8d4" stroke-width="2.4"/><circle cx="24" cy="30" r="5" fill="#fde047"/><rect x="40" y="16" width="14" height="12" rx="3" fill="#0f172a" stroke="#5eead4" stroke-width="1.8"/><text x="47" y="25" text-anchor="middle" font-size="8.5" fill="#5eead4" font-weight="900">P-I</text><rect x="40" y="34" width="14" height="12" rx="3" fill="#0f172a" stroke="#fb7185" stroke-width="1.8"/><text x="47" y="43" text-anchor="middle" font-size="8" fill="#fda4af" font-weight="900">M-II</text><text x="32" y="58" text-anchor="middle" font-size="8" fill="#fde047" font-weight="800">2 ARRESTS</text>',
    ntd: '<path d="M22,12 C18,22 18,42 22,52 L32,52 L32,12 Z" fill="#1e293b" stroke="#5eead4" stroke-width="2.4"/><circle cx="40" cy="36" r="12" fill="#38bdf8" fill-opacity="0.35" stroke="#7dd3fc" stroke-width="2.6"/><path d="M32,34 Q38,32 42,36 Q38,40 32,38" fill="none" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/><text x="32" y="59" text-anchor="middle" font-size="8.5" fill="#fde047" font-weight="800">AFP↑</text>',
    holopro: '<circle cx="32" cy="28" r="17" fill="#a78bfa" fill-opacity="0.25" stroke="#c4b5fd" stroke-width="2.5"/><ellipse cx="32" cy="28" rx="9" ry="6" fill="#0f172a" stroke="#fde047" stroke-width="2"/><circle cx="32" cy="28" r="3" fill="#5eead4"/><text x="32" y="58" text-anchor="middle" font-size="9" fill="#fde047" font-weight="900">SHH</text>',
    hirschsprung: '<path d="M12,38 C16,20 26,20 30,34 C34,46 44,44 50,24" fill="none" stroke="#5eead4" stroke-width="6" stroke-linecap="round"/><circle cx="16" cy="30" r="3.2" fill="#fde047"/><circle cx="25" cy="24" r="3.2" fill="#fde047"/><path d="M44,24 L52,32 M52,24 L44,32" stroke="#f43f5e" stroke-width="2.6" stroke-linecap="round"/><text x="32" y="58" text-anchor="middle" font-size="8" fill="#fde047" font-weight="800">NO GANGL</text>',
    digeorge: '<path d="M14,16 L50,16 M18,26 L46,26 M22,36 L42,36" stroke="#5eead4" stroke-width="4" stroke-linecap="round"/><circle cx="20" cy="36" r="5" fill="#fb7185" stroke="#fde047" stroke-width="1.6"/><circle cx="44" cy="36" r="5" fill="#fb7185" stroke="#fde047" stroke-width="1.6"/><text x="32" y="56" text-anchor="middle" font-size="8.5" fill="#fde047" font-weight="900">3rd · 22q11</text>',
    tefrds: '<path d="M24,10 L24,48 M24,28 L12,42 M24,28 L36,42" fill="none" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round"/><path d="M44,10 L44,24" fill="none" stroke="#fb7185" stroke-width="4.5" stroke-linecap="round"/><path d="M24,34 L44,38 L44,52" fill="none" stroke="#fb7185" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="44" cy="24" r="3.5" fill="#fde047"/>',
    gutwall: '<circle cx="32" cy="30" r="17" fill="#1e293b" stroke="#5eead4" stroke-width="2.4" stroke-dasharray="4 2"/><path d="M22,26 Q28,18 34,26 T44,26 M20,34 Q28,42 36,34 T46,34" fill="none" stroke="#fb923c" stroke-width="3.6" stroke-linecap="round"/><text x="32" y="58" text-anchor="middle" font-size="8" fill="#fde047" font-weight="800">SAC vs NO</text>',

    // === ◆ DSD · MÜLLERIAN/WOLFFIAN & ANATOMY (8) ===
    mullerian: '<path d="M32,52 L32,36 C32,26 16,12 14,22 C12,30 22,36 32,42 C42,36 52,30 50,22 C48,12 32,26 32,36" fill="#f472b6" fill-opacity="0.32" stroke="#f9a8d4" stroke-width="2.8" stroke-linejoin="round"/><line x1="32" y1="22" x2="32" y2="38" stroke="#fde047" stroke-width="2.2" stroke-dasharray="2.5 2"/>',
    cah: '<polygon points="16,38 32,14 48,38" fill="#f59e0b" fill-opacity="0.3" stroke="#fcd34d" stroke-width="2.6" stroke-linejoin="round"/><text x="32" y="34" text-anchor="middle" font-size="10" fill="#fff" font-weight="900">21</text><text x="32" y="56" text-anchor="middle" font-size="8.5" fill="#5eead4" font-weight="800">17-OHP↑</text>',
    ais5ard: '<circle cx="23" cy="28" r="10" fill="none" stroke="#38bdf8" stroke-width="2.8"/><path d="M30,21 L38,13 M32,13 L38,13 L38,19" stroke="#38bdf8" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M40,26 L54,40 M54,26 L40,40" stroke="#f43f5e" stroke-width="3.2" stroke-linecap="round"/><text x="32" y="57" text-anchor="middle" font-size="8.5" fill="#fde047" font-weight="800">46,XY</text>',
    turner: '<path d="M22,12 L16,42 L48,42 L42,12" fill="#a78bfa" fill-opacity="0.22" stroke="#c4b5fd" stroke-width="2.6" stroke-linejoin="round"/><circle cx="32" cy="20" r="8" fill="#1e293b" stroke="#5eead4" stroke-width="2.2"/><text x="32" y="57" text-anchor="middle" font-size="8.5" fill="#fde047" font-weight="800">45,X · XO</text>',
    hypocrypto: '<rect x="18" y="14" width="14" height="32" rx="7" fill="#38bdf8" fill-opacity="0.24" stroke="#7dd3fc" stroke-width="2.4"/><circle cx="25" cy="32" r="3.2" fill="#f43f5e"/><ellipse cx="44" cy="24" rx="7" ry="9" fill="#fcd34d" fill-opacity="0.3" stroke="#fde047" stroke-width="2.2"/><path d="M44,35 L44,48 M40,44 L44,49 L48,44" fill="none" stroke="#5eead4" stroke-width="2.4" stroke-linecap="round"/>',
    torsion: '<path d="M32,10 C26,16 38,20 26,26 C38,30 28,34 32,36" fill="none" stroke="#fde047" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="32" cy="44" rx="14" ry="9" fill="#ef4444" fill-opacity="0.38" stroke="#fca5a5" stroke-width="2.5"/><text x="32" y="47" text-anchor="middle" font-size="7.5" fill="#fff" font-weight="900">TWIST</text>',
    varicocele: '<ellipse cx="26" cy="36" rx="13" ry="15" fill="#1e293b" stroke="#38bdf8" stroke-width="2.2"/><path d="M18,28 Q24,22 28,28 T34,28 M18,36 Q24,30 28,36 T34,36 M20,44 Q26,38 32,44" fill="none" stroke="#60a5fa" stroke-width="2.6" stroke-linecap="round"/><circle cx="48" cy="22" r="7" fill="#fde047" fill-opacity="0.3" stroke="#fde047" stroke-width="1.8"/><text x="48" y="48" text-anchor="middle" font-size="8.5" fill="#5eead4" font-weight="800">L&gt;R</text>',
    pelvicsup: '<path d="M10,36 Q32,54 54,36" fill="none" stroke="#5eead4" stroke-width="4" stroke-linecap="round"/><path d="M22,16 L32,38 L42,16 Z" fill="#fb7185" fill-opacity="0.35" stroke="#fda4af" stroke-width="2.2"/><line x1="12" y1="28" x2="26" y2="28" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/><line x1="38" y1="28" x2="52" y2="28" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>',

    // === ★ OB · PREGNANCY · PLACENTA & COMPLICATIONS (6) ===
    ectopic: '<path d="M14,24 Q32,12 50,24" fill="none" stroke="#f9a8d4" stroke-width="5.5" stroke-linecap="round"/><path d="M26,24 L32,48 L38,24" fill="#fb7185" fill-opacity="0.25" stroke="#fda4af" stroke-width="2"/><circle cx="44" cy="21" r="7.5" fill="#ef4444" stroke="#fde047" stroke-width="2.2"/><text x="32" y="58" text-anchor="middle" font-size="8" fill="#fde047" font-weight="800">AMPULLA</text>',
    mole: '<circle cx="32" cy="18" r="6" fill="#5eead4" fill-opacity="0.45" stroke="#99f6e4" stroke-width="1.8"/><circle cx="24" cy="27" r="6" fill="#5eead4" fill-opacity="0.45" stroke="#99f6e4" stroke-width="1.8"/><circle cx="40" cy="27" r="6" fill="#5eead4" fill-opacity="0.45" stroke="#99f6e4" stroke-width="1.8"/><circle cx="20" cy="38" r="5.5" fill="#38bdf8" fill-opacity="0.45" stroke="#bae6fd" stroke-width="1.8"/><circle cx="32" cy="38" r="6" fill="#5eead4" fill-opacity="0.45" stroke="#99f6e4" stroke-width="1.8"/><circle cx="44" cy="38" r="5.5" fill="#38bdf8" fill-opacity="0.45" stroke="#bae6fd" stroke-width="1.8"/><circle cx="32" cy="49" r="5.5" fill="#fde047" fill-opacity="0.45" stroke="#fde047" stroke-width="1.8"/>',
    previa: '<path d="M18,14 C14,34 24,44 26,54 L38,54 C40,44 50,34 46,14 Z" fill="#1e293b" stroke="#fda4af" stroke-width="2.4"/><ellipse cx="32" cy="43" rx="13" ry="6.5" fill="#ef4444" stroke="#fde047" stroke-width="2"/><text x="32" y="29" text-anchor="middle" font-size="8" fill="#5eead4" font-weight="800">NO PAIN</text>',
    abruption: '<path d="M18,14 C14,34 24,44 26,54 L38,54 C40,44 50,34 46,14 Z" fill="#1e293b" stroke="#fda4af" stroke-width="2.4"/><path d="M22,18 C28,22 28,34 22,38" fill="none" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/><path d="M28,20 L34,26 L29,31 L35,37" fill="none" stroke="#fde047" stroke-width="2.5" stroke-linecap="round"/><text x="32" y="50" text-anchor="middle" font-size="8" fill="#fca5a5" font-weight="900">PAIN!</text>',
    pihpph: '<path d="M14,26 C14,14 50,14 50,26 C50,42 32,52 32,52 C32,52 14,42 14,26 Z" fill="#ef4444" fill-opacity="0.22" stroke="#fb7185" stroke-width="2.4"/><text x="32" y="27" text-anchor="middle" font-size="9" fill="#fde047" font-weight="900">BP↑↑</text><text x="32" y="40" text-anchor="middle" font-size="8.5" fill="#5eead4" font-weight="800">4T·TONE</text>',
    torch: '<path d="M24,52 L28,28 L36,28 L40,52 Z" fill="#f59e0b" fill-opacity="0.35" stroke="#fcd34d" stroke-width="2.2"/><path d="M32,10 C22,18 24,28 32,28 C40,28 42,18 32,10 Z" fill="#fb7185" stroke="#fde047" stroke-width="2"/><text x="32" y="46" text-anchor="middle" font-size="7.5" fill="#fff" font-weight="900">TORCH</text>',

    // === △ GYN · HORMONES · PCOS · ENDOMETRIOSIS & TUMORS (6) ===
    lhsurge: '<path d="M8,46 L22,44 L29,12 L36,44 L56,46" fill="none" stroke="#fde047" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="29" cy="12" r="4" fill="#fb7185"/><text x="32" y="59" text-anchor="middle" font-size="8.5" fill="#5eead4" font-weight="900">LH SURGE</text>',
    pcos: '<ellipse cx="32" cy="30" rx="20" ry="14" fill="#f472b6" fill-opacity="0.2" stroke="#f9a8d4" stroke-width="2.2"/><circle cx="20" cy="24" r="3.4" fill="#e0f2fe"/><circle cx="28" cy="20" r="3.4" fill="#e0f2fe"/><circle cx="38" cy="21" r="3.4" fill="#e0f2fe"/><circle cx="44" cy="28" r="3.4" fill="#e0f2fe"/><circle cx="40" cy="37" r="3.4" fill="#e0f2fe"/><circle cx="28" cy="38" r="3.4" fill="#e0f2fe"/><circle cx="19" cy="33" r="3.4" fill="#e0f2fe"/><text x="32" y="58" text-anchor="middle" font-size="8.5" fill="#fde047" font-weight="900">LH&gt;FSH</text>',
    endometriosis: '<circle cx="32" cy="30" r="17" fill="#78350f" fill-opacity="0.85" stroke="#fbbf24" stroke-width="2.4"/><circle cx="26" cy="26" r="4.5" fill="#92400e"/><circle cx="38" cy="35" r="3.5" fill="#b45309"/><text x="32" y="58" text-anchor="middle" font-size="8" fill="#fde68a" font-weight="800">CHOCO</text>',
    ovarytumor: '<circle cx="32" cy="30" r="16" fill="#a78bfa" fill-opacity="0.26" stroke="#c4b5fd" stroke-width="2.4"/><circle cx="32" cy="30" r="6" fill="#fde047" fill-opacity="0.55" stroke="#fde047" stroke-width="1.8"/><circle cx="32" cy="18" r="2.2" fill="#f9a8d4"/><circle cx="44" cy="30" r="2.2" fill="#f9a8d4"/><circle cx="32" cy="42" r="2.2" fill="#f9a8d4"/><circle cx="20" cy="30" r="2.2" fill="#f9a8d4"/><text x="32" y="58" text-anchor="middle" font-size="8" fill="#5eead4" font-weight="800">ROSETTE</text>',
    breastca: '<path d="M16,18 C14,36 22,48 34,48 C46,48 52,38 48,26 C45,18 32,16 16,18 Z" fill="#f472b6" fill-opacity="0.25" stroke="#f9a8d4" stroke-width="2.4"/><circle cx="45" cy="35" r="4" fill="#fb7185"/><circle cx="28" cy="28" r="5" fill="#ef4444" stroke="#fde047" stroke-width="1.6"/><text x="32" y="59" text-anchor="middle" font-size="8" fill="#fde047" font-weight="800">AXILLA LN</text>',
    testistumor: '<circle cx="32" cy="30" r="18" fill="#f8fafc" fill-opacity="0.92" stroke="#5eead4" stroke-width="2.2"/><circle cx="32" cy="30" r="7.5" fill="#f59e0b" stroke="#fbbf24" stroke-width="1.6"/><text x="32" y="59" text-anchor="middle" font-size="8" fill="#fde047" font-weight="800">FRIED EGG</text>',

    // === □ STI · DISCHARGE & GENITAL ULCERS (6) ===
    bv: '<path d="M14,32 C22,18 40,18 48,32 C40,46 22,46 14,32 Z" fill="#94a3b8" fill-opacity="0.38" stroke="#cbd5e1" stroke-width="2.4"/><polygon points="48,32 56,22 56,42" fill="#94a3b8" stroke="#cbd5e1" stroke-width="2"/><circle cx="24" cy="30" r="2.2" fill="#0f172a"/><text x="32" y="58" text-anchor="middle" font-size="8" fill="#5eead4" font-weight="800">FISHY·CLUE</text>',
    candida: '<polygon points="14,42 48,42 48,22 14,34" fill="#fef3c7" fill-opacity="0.9" stroke="#fde047" stroke-width="2.2" stroke-linejoin="round"/><circle cx="28" cy="36" r="2.6" fill="#f59e0b"/><circle cx="39" cy="32" r="3" fill="#f59e0b"/><text x="32" y="57" text-anchor="middle" font-size="8" fill="#fde047" font-weight="800">KOH·CURD</text>',
    trichomonas: '<path d="M22,18 C22,12 42,12 42,18 C44,34 38,46 32,48 C26,46 20,34 22,18 Z" fill="#4ade80" fill-opacity="0.35" stroke="#86efac" stroke-width="2.4"/><circle cx="28" cy="24" r="2" fill="#fb7185"/><circle cx="36" cy="26" r="2" fill="#fb7185"/><circle cx="31" cy="34" r="2" fill="#fb7185"/><path d="M24,14 L18,8 M32,12 L32,6 M40,14 L46,8" stroke="#86efac" stroke-width="2" stroke-linecap="round"/>',
    gct: '<circle cx="25" cy="28" r="8" fill="#fb7185" fill-opacity="0.5" stroke="#fda4af" stroke-width="2.2"/><circle cx="39" cy="28" r="8" fill="#fb7185" fill-opacity="0.5" stroke="#fda4af" stroke-width="2.2"/><text x="32" y="54" text-anchor="middle" font-size="8" fill="#fde047" font-weight="900">GC · PID</text>',
    syphilis: '<circle cx="32" cy="28" r="15" fill="#1e293b" stroke="#fb7185" stroke-width="4.2"/><circle cx="32" cy="28" r="8" fill="#be123c" fill-opacity="0.55"/><text x="32" y="57" text-anchor="middle" font-size="8" fill="#5eead4" font-weight="900">NO PAIN</text>',
    hsvchancroid: '<circle cx="24" cy="26" r="7" fill="#38bdf8" fill-opacity="0.45" stroke="#bae6fd" stroke-width="2.2"/><circle cx="38" cy="24" r="6.5" fill="#38bdf8" fill-opacity="0.45" stroke="#bae6fd" stroke-width="2.2"/><circle cx="31" cy="36" r="7" fill="#38bdf8" fill-opacity="0.45" stroke="#bae6fd" stroke-width="2.2"/><text x="32" y="57" text-anchor="middle" font-size="8.5" fill="#fca5a5" font-weight="900">PAINFUL</text>',

    // === MAP BANNER ICONS ===
    mapGerm: '<path d="M12,20 Q32,12 52,20" fill="none" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/><path d="M12,32 Q32,24 52,32" fill="none" stroke="#fb7185" stroke-width="6" stroke-linecap="round"/><path d="M12,44 Q32,36 52,44" fill="none" stroke="#fcd34d" stroke-width="6" stroke-linecap="round"/>',
    mapDsd: '<circle cx="32" cy="14" r="7" fill="#a78bfa" fill-opacity="0.4" stroke="#c4b5fd" stroke-width="2"/><line x1="32" y1="21" x2="18" y2="42" stroke="#f9a8d4" stroke-width="2.6"/><line x1="32" y1="21" x2="46" y2="42" stroke="#38bdf8" stroke-width="2.6"/><circle cx="18" cy="46" r="6" fill="#f472b6" fill-opacity="0.45" stroke="#f9a8d4" stroke-width="2"/><circle cx="46" cy="46" r="6" fill="#38bdf8" fill-opacity="0.45" stroke="#7dd3fc" stroke-width="2"/>',
    mapObgyn: '<rect x="10" y="14" width="20" height="36" rx="5" fill="#fb7185" fill-opacity="0.28" stroke="#fda4af" stroke-width="2"/><rect x="34" y="14" width="20" height="36" rx="5" fill="#5eead4" fill-opacity="0.28" stroke="#99f6e4" stroke-width="2"/><line x1="15" y1="26" x2="25" y2="26" stroke="#fde047" stroke-width="2.4"/><line x1="39" y1="26" x2="49" y2="26" stroke="#fde047" stroke-width="2.4"/><line x1="15" y1="36" x2="25" y2="36" stroke="#fff" stroke-width="2"/><line x1="39" y1="36" x2="49" y2="36" stroke="#fff" stroke-width="2"/>'
  };

  // 34 High-Yield Cards from data/kt-embryo.md (15 boxes) & data/kt-repro.md (23 boxes)
  const CARDS = [
    // === LEFT WING (16): ♥ EMBRYO & NEURAL CREST (8) + ◆ DSD & ANATOMY (8) ===
    { id:'germ3', wing:'left', group:'embryo', cat:'germ', view:'embryo', x:230, y:290, bx:106, by:132, icon:'germ3', color:'#5eead4', exam:'79/29', ref:'#/kt-embryo/1', refLabel:'kt-embryo กล่อง 1',
      short:'3 Germ Layers', sub:'Epiblast · 3 ชั้นรหัสสี', title:'3 Germ Layers & Epiblast Origin',
      cause:'ทุก germ layer มาจาก Epiblast (Hypoblast สลายไป) · Mesoderm แบ่งเป็น Paraxial (กล้ามเนื้อลาย/axial), Intermediate (ไต/ท่อเพศ), Lateral (เลือด/หัวใจ/dermis)',
      sign:'Ectoderm (Rathke pouch/lens/inner ear) · Neuroectoderm (CNS, retina, neurohypophysis) · Mesoderm (กล้ามเนื้อ, หลอดเลือด, dura mater, microglia, adrenal cortex) · Endoderm (GI/RS epithelium, thyroid follicular, parathyroid, thymus)',
      trap:'ออกสอบ 79/29! Hemangioma = Mesoderm อย่างเดียว · Dura = Mesoderm แต่ Pia+Arachnoid = Neural crest · Dermis = Mesoderm, Epidermis = Ectoderm!' },
    { id:'oogenesis', wing:'left', group:'embryo', cat:'germ', view:'embryo', x:166, y:192, bx:106, by:194, icon:'oogenesis', color:'#f472b6', exam:'Comp 75 (Mock/1)', ref:'#/kt-embryo/2', refLabel:'kt-embryo กล่อง 2',
      short:'Oocyte 2 จุดหยุด', sub:'Prophase I · Metaphase II', title:'Meiosis & Gametogenesis (2 จุดหยุด)',
      cause:'Crossing over เกิดเฉพาะ Prophase I (Meiosis I) · แม่อายุมากเสี่ยง Nondisjunction (Trisomy 21) · พ่ออายุมากเสี่ยง New mutation โรค AD (Achondroplasia, Marfan)',
      sign:'Oocyte หยุด 2 ครั้ง: ① Prophase I (dictyotene) จน puberty (LH surge ปลดล็อก) ② Metaphase II จนกว่าจะปฏิสนธิ · Spermatogenesis ~64 วัน เริ่ม puberty ไม่หยุด',
      trap:'ออกสอบ Comp 75 (Mock/1)! Primordial germ cell ชายก่อน puberty อยู่ใน Interphase · ปฏิสนธิที่ Ampulla · ZP3 → Acrosome reaction · Cortical reaction กัน polyspermy!' },
    { id:'ntd', wing:'left', group:'embryo', cat:'germ', view:'embryo', x:264, y:244, bx:358, by:132, icon:'ntd', color:'#38bdf8', exam:'77/25, 79/236', ref:'#/kt-embryo/5', refLabel:'kt-embryo กล่อง 5 & 7',
      short:'Anencephaly · Spina Bifida', sub:'ถุงน้ำหลัง · AFP↑ · Folate', title:'Neural Tube Defects (NTD) & Neurulation',
      cause:'Notochord (เศษคือ Nucleus pulposus) เหนี่ยวนำ ectoderm → Neural tube · Anterior neuropore ปิด ~วัน 25 (ไม่ปิด = Anencephaly) · Posterior ปิด ~วัน 27 (ไม่ปิด = Spina bifida)',
      sign:'Occulta (กระจุกขนที่หลัง) < Meningocele (meninges+CSF) < Meningomyelocele (+spinal cord, คู่ Arnold-Chiari II) · AFP ในเลือดแม่/น้ำคร่ำสูง · Folic acid 0.4 mg/day (เสี่ยงสูง 4 mg) ป้องกันได้ ~75%',
      trap:'ออกสอบ 77/25, 79/236! โจทย์ Anencephaly มักบอก US ไม่เห็นกะโหลก (acrania) + AFP สูง · Conus medullaris แรกเกิด L3 ผู้ใหญ่ L1–2!' },
    { id:'holopro', wing:'left', group:'embryo', cat:'germ', view:'embryo', x:230, y:168, bx:358, by:194, icon:'holopro', color:'#a78bfa', exam:'75.1/25, 76/9', ref:'#/kt-embryo/7', refLabel:'kt-embryo กล่อง 7',
      short:'Holoprosencephaly', sub:'สมองซีกเดียว · ยีน SHH', title:'Holoprosencephaly (SHH) & Brain Vesicles',
      cause:'Prosencephalon ไม่แบ่งซีกซ้าย–ขวา จากความผิดปกติของยีน Sonic Hedgehog (SHH) · สัมพันธ์ Trisomy 13 (Patau), Cyclopia, Fetal alcohol syndrome',
      sign:'สมองซีกเดียว ใบหน้ากลางผิดรูป (cyclopia/cleft) · จำ 3→5 vesicles: Diencephalon → Retina + CN II · Metencephalon → Pons+Cerebellum · Aqueductal stenosis = Congenital hydrocephalus บ่อยสุด',
      trap:'ออกสอบ 75.1/25, 76/9! เจอ Holoprosencephaly ตอบยีน SHH ทันที (WNT7/FGF/FBN เป็นยีนแขนขา) · Dandy-Walker = 4th ventricle โต ไม่มี vermis!' },
    { id:'hirschsprung', wing:'left', group:'embryo', cat:'germ', view:'embryo', x:256, y:352, bx:106, by:256, icon:'hirschsprung', color:'#fcd34d', exam:'75.1/82, 76/96, 77/22', ref:'#/kt-embryo/6', refLabel:'kt-embryo กล่อง 6',
      short:'Neural Crest · Hirschsprung', sub:'เซลล์นักเดินทาง · ไร้ Ganglion', title:'Neural Crest & Hirschsprung Disease',
      cause:'Neural crest ("เซลล์นักเดินทาง") ไม่ migrate ไปถึงลำไส้ใหญ่ส่วนปลาย (RET mutation) → ไม่มี Meissner & Auerbach enteric ganglia',
      sign:'ทารกไม่ถ่ายขี้เทา ท้องอืด ลำไส้ส่วนต้นพอง (megacolon) · Neural crest ยังให้: Adrenal medulla (chromaffin), Thyroid C cell, Pia+Arachnoid, Melanocyte, Schwann, DRG, AP septum',
      trap:'ออกสอบทุกปี (75.1/82, 76/96, 77/22)! Neural crest ไม่ migrate ขาด Chromaffin cell (adrenal medulla) · Microglia เป็น Mesoderm ไม่ใช่ Neural crest!' },
    { id:'digeorge', wing:'left', group:'embryo', cat:'germ', view:'embryo', x:236, y:236, bx:358, by:256, icon:'digeorge', color:'#fb7185', exam:'77/20, 78/167', ref:'#/kt-embryo/15', refLabel:'kt-embryo กล่อง 15',
      short:'DiGeorge · 3rd Pouch', sub:'22q11.2 · ไร้ Thymus/PTH', title:'Pharyngeal Pouches & DiGeorge Syndrome',
      cause:'22q11.2 deletion → 3rd & 4th pharyngeal pouches + neural crest ผิดปกติ (Pouch 3 = Thymus + Inferior parathyroid · Pouch 4 = Superior parathyroid)',
      sign:'CATCH-22: Conotruncal heart defect (Truncus arteriosus, TOF), ไม่มีเงา Thymus (T-cell ต่ำ ติดเชื้อซ้ำ), Hypocalcemia ชัก (ไม่มี parathyroid) · เชื่อมโยง neural crest เดียวกับ AP septum',
      trap:'ออกสอบ 77/20, 78/167! DiGeorge ตอบ 3rd pharyngeal pouch · Ureteric bud ผิดปกติ → Renal agenesis ไม่มี calyx/pelvis/collecting tubule (77/17)!' },
    { id:'tefrds', wing:'left', group:'embryo', cat:'germ', view:'embryo', x:212, y:268, bx:106, by:318, icon:'tefrds', color:'#38bdf8', exam:'74.2/24, 76/213, 77/142', ref:'#/kt-embryo/11', refLabel:'kt-embryo กล่อง 11 & 14',
      short:'TEF · Surfactant · CDH', sub:'สำลักนม · 24 wk · ไส้ดันปอด', title:'TEF · Lung Maturation (RDS) & CDH',
      cause:'TEF: TE septum แบ่งไม่สมบูรณ์ (82% = EA + distal TEF) · RDS: ขาด Surfactant จาก Type II pneumocyte (Terminal sac 24 wk) · CDH: Pleuroperitoneal membrane ซ้ายไม่ปิด',
      sign:'TEF: Polyhydramnios น้ำลายฟูม สำลักเขียว ใส่ NG ไม่ลง มีลมในกระเพาะ (+VACTERL) · RDS: Preterm/แม่ DM → CXR reticulogranular · CDH: ท้องแฟบ เสียงลำไส้ในอกซ้าย Pulmonary hypoplasia',
      trap:'ออกสอบ 74.2/24, 76/213, 77/142! ป้องกัน RDS = Antenatal betamethasone/dexamethasone · 24 wk (terminal sac) = เกณฑ์รอดชีวิต · ปวดกระบังลมร้าวไหล่ (Phrenic C3–5)!' },
    { id:'gutwall', wing:'left', group:'embryo', cat:'germ', view:'embryo', x:222, y:376, bx:106, by:380, icon:'gutwall', color:'#fb923c', exam:'75.1/55, 76/174, 79/6', ref:'#/kt-embryo/13', refLabel:'kt-embryo กล่อง 13 & 14',
      short:'Omphalocele · Urorectal', sub:'มีถุง vs ไร้ถุง · ขี้เทาในฉี่', title:'Abdominal Wall · Meckel & Urorectal Septum',
      cause:'Midgut ยื่นสะดือ wk 6–11 หมุน 270° ทวนเข็มรอบ SMA · Omphalocele (ไม่กลับเข้าท้อง) vs Gastroschisis (lateral fold/หลอดเลือด) · Urorectal septum แบ่ง cloaca',
      sign:'Omphalocele: มีถุง peritoneum ตรงสะดือ (Trisomy 13/18) · Gastroschisis: ไม่มีถุง ขวาสะดือ · Meckel: Vitelline duct ค้าง มี gastric mucosa เลือดออก · Urorectal ผิด: Meconium ออกทางปัสสาวะ/ช่องคลอด',
      trap:'ออกสอบ 75.1/55, 76/174, 79/6! เจอขี้เทาในปัสสาวะ/rectovaginal fistula ตอบ Urorectal septum · เหนือ Pectinate line = Endoderm ใต้ = Ectoderm!' },

    // === ◆ DSD · MÜLLERIAN/WOLFFIAN & ANATOMY (8) ===
    { id:'mullerian', wing:'left', group:'dsd', cat:'germ', view:'repro', x:230, y:260, bx:106, by:442, icon:'mullerian', color:'#f472b6', exam:'NLE 24, 77/18', ref:'#/kt-repro/2', refLabel:'kt-repro กล่อง 1 & 2',
      short:'Bicornuate · Didelphys', sub:'หัวใจ 2 แฉก · ท่อ Müllerian', title:'Müllerian Anomalies (MRKH · Didelphys · Bicornuate · Septate)',
      cause:'Paramesonephric (Müllerian) duct → ท่อนำไข่ มดลูก ปากมดลูก ช่องคลอดบน 1/3 · ผิดพลาด 3 แบบ: ไม่เกิด (MRKH) · ไม่เชื่อม (Didelphys/Bicornuate) · ผนังกลางไม่หาย (Septate)',
      sign:'MRKH: Primary amenorrhea เต้านม/รังไข่ปกติ ไม่มีมดลูก · Didelphys: มดลูก+cervix 2 อัน · Bicornuate: รูปหัวใจ cervix เดียว · Septate: พบบ่อยสุด เสี่ยงแท้งสูงสุด',
      trap:'ออกสอบ NLE 24, Comp 75, 77/18! อย่าสลับ: Didelphys = ไม่เชื่อมเลย · Bicornuate = เชื่อมไม่หมด · Septate = ผนังกลางไม่หาย · ช่องคลอดล่าง 2/3 มาจาก UG sinus!' },
    { id:'cah', wing:'left', group:'dsd', cat:'hormone', view:'repro', x:204, y:194, bx:358, by:318, icon:'cah', color:'#f59e0b', exam:'Comp 75, 75.1/24', ref:'#/kt-repro/4', refLabel:'kt-repro กล่อง 4',
      short:'CAH (21-OH / 11β)', sub:'46,XX กำกวม · 17-OHP↑', title:'Congenital Adrenal Hyperplasia (CAH · 46,XX DSD)',
      cause:'สาเหตุ 46,XX DSD พบบ่อยสุด! ขาดเอนไซม์สร้าง cortisol → ACTH↑ → adrenal hyperplasia → Androgen excess → เด็กหญิงอวัยวะเพศภายนอกกำกวม',
      sign:'21-hydroxylase (~95%): อวัยวะเพศกำกวม + Salt wasting (Na↓ K↑ BP↓) · 11β-hydroxylase: กำกวม + ความดันสูง K ต่ำ · ตรวจวินิจฉัยด้วย 17-OH progesterone สูง',
      trap:'ออกสอบ Comp 75, 75.1/24! โจทย์ 46,XX กำกวม + electrolyte ผิดปกติ ถามพยาธิกำเนิดตอบ Androgen excess · 21-OH = เกลือรั่ว · 11β = ความดันสูง!' },
    { id:'ais5ard', wing:'left', group:'dsd', cat:'germ', view:'repro', x:286, y:396, bx:358, by:380, icon:'ais5ard', color:'#38bdf8', exam:'NLE 24, 76/197', ref:'#/kt-repro/4', refLabel:'kt-repro กล่อง 4',
      short:'AIS vs 5α-Reductase', sub:'46,XY · ก้อนขาหนีบ', title:'46,XY DSD: AIS vs 5α-Reductase Deficiency',
      cause:'AIS (XLR): Androgen receptor เสีย (T สูงแต่ใช้ไม่ได้) · 5α-Reductase def. (AR): เปลี่ยน T → DHT ไม่ได้ (T:DHT สูง) · จำ: T คุมภายใน, DHT คุมภายนอก+prostate',
      sign:'AIS: หญิง 46,XY เต้านมสวย ขนน้อย มีก้อนขาหนีบ (อัณฑะ) ไม่มีทั้งมดลูก (AMH ทำลาย) และ Wolffian · 5ARD: ภายในเป็นชาย (Wolffian ปกติ) ภายนอกกำกวม → ช่วง puberty มีเสียงแตก/องคชาตโต',
      trap:'ออกสอบ NLE 24, 76/197! แยก AIS vs 5ARD ในตัวเลือกดูว่ามีอวัยวะภายในชาย (Wolffian) ไหม: AIS = ไม่มี · 5ARD = มี!' },
    { id:'turner', wing:'left', group:'dsd', cat:'germ', view:'repro', x:160, y:290, bx:106, by:504, icon:'turner', color:'#c084fc', exam:'kt-repro', ref:'#/kt-repro/4', refLabel:'kt-repro กล่อง 4',
      short:'Turner & Klinefelter', sub:'45,X คอพังผืด · 47,XXY', title:'Sex Chromosome DSD (Turner · Klinefelter · Swyer)',
      cause:'Turner: 45,X (Streak gonad, E₂ ต่ำ, FSH สูง) · Klinefelter: 47,XXY (Nondisjunction, อัณฑะเล็กแข็ง, T ต่ำ) · Swyer: 46,XY SRY mutation (Streak gonad ภายในหญิง)',
      sign:'Turner: ตัวเตี้ย Webbed neck หัวนมห่าง Cubitus valgus Primary amenorrhea + Coarctation of aorta + Horseshoe kidney · Klinefelter: สูง แขนขายาว Gynecomastia มีบุตรยาก',
      trap:'จำคู่ทองของอาจารย์: Turner ↔ Coarctation of aorta + Horseshoe kidney · Swyer = 46,XY แต่ไม่มี SRY จึงมีมดลูกแต่ไม่มี puberty!' },
    { id:'hypocrypto', wing:'left', group:'dsd', cat:'anat', view:'repro', x:304, y:444, bx:358, by:442, icon:'hypocrypto', color:'#60a5fa', exam:'NLE 24–25, 78/42, 79/226', ref:'#/kt-repro/3', refLabel:'kt-repro กล่อง 3',
      short:'Hypospadias · Cryptorchid', sub:'Ventral · อัณฑะค้างเสี่ยง CA', title:'Hypospadias & Cryptorchidism',
      cause:'Hypospadias: Urethral (urogenital) fold เชื่อมไม่สมบูรณ์ (พบบ่อยสุด) · Cryptorchidism: Gubernaculum ดึงอัณฑะลงถุงไม่สำเร็จ (Processus vaginalis เปิด → Hydrocele/Indirect hernia)',
      sign:'Hypospadias: รูเปิดปัสสาวะด้าน ventral + chordee (ห้ามขลิบ! เก็บหนังไว้ซ่อม) · Epispadias: ด้าน dorsal + Bladder exstrophy · Cryptorchidism: สร้างอสุจิลด เสี่ยง Testicular germ cell tumor (2 ข้าง: Inhibin B/T↓, FSH/LH↑)',
      trap:'ออกสอบ 2 ปีติด (NLE 24–25, 78/42, 79/226)! Hypospadias = Urethral fold · ดึงอัณฑะลงถุง = Gubernaculum · ไม่รักษาเสี่ยง Testicular cancer!' },
    { id:'torsion', wing:'left', group:'dsd', cat:'anat', view:'repro', x:318, y:464, bx:358, by:504, icon:'torsion', color:'#ef4444', exam:'kt-repro', ref:'#/kt-repro/6', refLabel:'kt-repro กล่อง 6 & 7',
      short:'Testicular Torsion', sub:'ถุงอัณฑะบิด · ไร้ Cremaster', title:'Testicular Torsion vs Epididymitis / Orchitis',
      cause:'Spermatic cord บิดตัว (Bell-clapper deformity) → เลือดขาดเฉียบพลัน · เทียบกับ Epididymitis (<35 ปี: GC/Chlamydia · >35 ปี: E. coli) และ Orchitis (Mumps + parotitis)',
      sign:'Torsion: ปวดเฉียบพลันรุนแรง อัณฑะลอยสูงแนวนอน Cremasteric reflex หาย Prehn sign ลบ (ยกไม่หายปวด) · Epididymitis: ปวดค่อยเป็น Prehn sign บวก + Cremasteric reflex ยังมี',
      trap:'Emergency! แยกด้วย Cremasteric reflex (หายใน Torsion · มีใน Epididymitis/Orchitis) และ Prehn sign (บวกใน Epididymitis)!' },
    { id:'varicocele', wing:'left', group:'dsd', cat:'vessel', view:'repro', x:312, y:424, bx:358, by:564, icon:'varicocele', color:'#38bdf8', exam:'NLE 23–25, 77/207', ref:'#/kt-repro/6', refLabel:'kt-repro กล่อง 6 & 8',
      short:'Varicocele vs Hydrocele', sub:'Bag of worms ซ้าย · ส่องไฟ', title:'Varicocele · Hydrocele & Gonadal Vein Drainage',
      cause:'Varicocele: Pampiniform plexus โป่ง มักเป็นข้างซ้ายเพราะ Left testicular (gonadal) vein เทเข้า Left renal vein เป็นมุมฉาก (ข้างขวาเข้า IVC ตรง) · Hydrocele: น้ำใน Tunica vaginalis',
      sign:'Varicocele: ก้อน "Bag of worms" ข้างซ้าย โตขึ้นเมื่อยืน/เบ่ง ส่องไฟไม่ผ่าน · Hydrocele: ก้อนตึงนุ่มไม่ปวด ส่องไฟผ่าน ไม่โตเมื่อเบ่ง · Indirect hernia: มี impulse ส่องไฟไม่ผ่าน',
      trap:'ออกสอบ NLE 23–25, 77/207! อาจารย์ย้ำมาก: Left gonadal vein → Left renal vein · ก้อนถุงอัณฑะส่องไฟผ่าน = Hydrocele!' },
    { id:'pelvicsup', wing:'left', group:'dsd', cat:'vessel', view:'repro', x:230, y:392, bx:106, by:564, icon:'pelvicsup', color:'#5eead4', exam:'NLE 23–25, 78/38', ref:'#/kt-repro/9', refLabel:'kt-repro กล่อง 7, 8, 9, 10',
      short:'Prolapse · Bartholin · LN', sub:'Cardinal · Ureter · ต่อม LN', title:'Pelvic Support · Ureter · Bartholin & Lymphatic Drainage',
      cause:'Level I กันมดลูกหย่อน: Cardinal (transverse cervical) + Uterosacral lig. + Levator ani · Ureter ลอดใต้ Uterine artery ที่ Cardinal lig. · Pudendal block ใช้ Ischial spine',
      sign:'Bartholin (4 & 8 นาฬิกา): Cyst = Marsupialization / Abscess = I&D · Mediolateral episiotomy: ระวัง External anal sphincter · น้ำเหลือง: Ovary/Testis → Para-aortic · Vulva/Scrotum/Penis → Superficial inguinal · Breast → Axillary',
      trap:'ออกสอบทุกปี (NLE 23–25)! CA ovary → Para-aortic (ห้ามตอบ external iliac!) · Round/Broad lig. แค่ secondary support · Culdocentesis เจาะ Posterior fornix เข้า Pouch of Douglas!' },

    // === RIGHT WING (18): ★ OB (6) + △ GYN & TUMORS (6) + □ STI (6) ===
    { id:'ectopic', wing:'right', group:'ob', cat:'anat', view:'repro', x:168, y:248, bx:158, by:132, icon:'ectopic', color:'#ef4444', exam:'NLE 24', ref:'#/kt-repro/18', refLabel:'kt-repro กล่อง 9 & 18',
      short:'Ectopic Pregnancy', sub:'ไข่ฝัง Ampulla · hCG ต่ำ', title:'Ectopic Pregnancy & Culdocentesis',
      cause:'ตัวอ่อนฝังตัวนอกโพรงมดลูก พบบ่อยสุดที่ Ampulla ของท่อนำไข่ (ที่เดียวกับปฏิสนธิ) · ปัจจัยเสี่ยง: PID/พังผืด · ส่วนทำหมัน Pomeroy ผูกตัดที่ Isthmus',
      sign:'ขาดประจำเดือน + ปวดท้องน้อยข้างเดียว + เลือดออกกะปริดกะปรอย + hCG ขึ้นช้ากว่าปกติ · ถ้าแตก: ช็อก เลือดคั่งใน Rectouterine pouch (Douglas) เจาะตรวจผ่าน Posterior fornix',
      trap:'ออกสอบ NLE 24! แยกจุดในท่อนำไข่: ปฏิสนธิ & Ectopic = Ampulla · ทำหมัน Pomeroy = Isthmus · เจาะดูดเลือด Culdocentesis = Posterior fornix → Rectouterine pouch!' },
    { id:'mole', wing:'right', group:'ob', cat:'hormone', view:'embryo', x:292, y:186, bx:306, by:132, icon:'mole', color:'#5eead4', exam:'NLE 25', ref:'#/kt-embryo/4', refLabel:'kt-embryo 4 · kt-repro 18',
      short:'Complete vs Partial Mole', sub:'พวงองุ่น · hCG หลักแสน', title:'Hydatidiform Mole & Choriocarcinoma (GTD)',
      cause:'Complete mole: ไข่ว่าง + sperm (46,XX จากพ่อทั้งหมด) ไม่มีตัวอ่อน · Partial mole: ไข่ปกติ + 2 sperm (69,XXY) มีส่วนทารก · Syncytiotrophoblast สร้าง hCG มากผิดปกติ',
      sign:'Complete mole: มดลูกโตกว่าอายุครรภ์ เลือดออก พวงองุ่น US "Snowstorm" hCG > 100,000 แพ้ท้องรุนแรง Preeclampsia ไตรมาสแรก · เสี่ยง Choriocarcinoma มากกว่า (hCG = tumor marker)',
      trap:'ออกสอบ NLE 25! แพ้ท้องรุนแรง 10 wk = hCG สูง (Syncytiotrophoblast สร้าง) · Preeclampsia <20 wk นึกถึง Molar pregnancy ทันที!' },
    { id:'previa', wing:'right', group:'ob', cat:'hormone', view:'repro', x:230, y:336, bx:158, by:194, icon:'previa', color:'#f43f5e', exam:'NLE (Prev C/S)', ref:'#/kt-repro/19', refLabel:'kt-repro กล่อง 19',
      short:'Placenta Previa · Accreta', sub:'รกขวางไม่เจ็บ · เคยผ่าคลอด', title:'Placenta Previa & Placenta Accreta Spectrum',
      cause:'รกเกาะต่ำปิดปากมดลูก (Previa) · ถ้าเคยผ่าตัดคลอด (Previous C/S) + Previa → รกฝังลึกเข้ากล้ามเนื้อมดลูก (Placenta accreta spectrum)',
      sign:'เลือดออกหลัง 20 สัปดาห์ สีแดงสด "ไม่เจ็บท้อง" (Painless bleeding) มดลูกนิ่ม ทารกมักปกติ · ห้ามตรวจภายใน (PV) จนกว่าจะ US ยืนยันตำแหน่งรก!',
      trap:'ออกสอบ! ปัจจัยเสี่ยงสำคัญสุดของ Placenta accreta = Previous cesarean delivery · จำคู่ต่าง: Previa = ไม่เจ็บ · Abruption = เจ็บ มดลูกแข็ง!' },
    { id:'abruption', wing:'right', group:'ob', cat:'hormone', view:'repro', x:248, y:294, bx:306, by:194, icon:'abruption', color:'#fb923c', exam:'kt-repro', ref:'#/kt-repro/19', refLabel:'kt-repro กล่อง 19',
      short:'Abruption · Vasa · Twins', sub:'รกลอกเจ็บแข็ง · MCMA', title:'Placental Abruption · Vasa Previa & Twins',
      cause:'Abruption: รกลอกตัวก่อนกำหนด (สัมพันธ์ HT/อุบัติเหตุ) · Vasa previa: Velamentous cord / succenturiate lobe · แฝด Monochorionic มี vascular anastomosis (TTTS/TAPS/TRAP)',
      sign:'Abruption: เลือดออกหลัง 20 wk "ปวดท้องมาก มดลูกแข็งเป็นกระดาน" · Vasa previa: เจาะถุงน้ำแล้วเลือดออก + FHR ตกทันที (เลือดทารก!) · Uterine rupture: เคยผ่ามดลูก ส่วนนำลอยขึ้น',
      trap:'สายสะดือพันกัน (Cord entanglement) เกิดเฉพาะแฝด MCMA เท่านั้น · Vasa previa เลือดที่เสียเป็นของ "ทารก" จึง FHR drop เร็วมาก!' },
    { id:'pihpph', wing:'right', group:'ob', cat:'hormone', view:'repro', x:230, y:214, bx:158, by:256, icon:'pihpph', color:'#fb7185', exam:'NLE (Tone)', ref:'#/kt-repro/20', refLabel:'kt-repro กล่อง 13 & 20',
      short:'PIH · Preeclampsia · PPH', sub:'BP≥140/90 · 4T (Tone)', title:'PIH · Preeclampsia · PPH & Pregnancy Physio',
      cause:'PIH: GA >20 wk BP ≥140/90 (+Proteinuria = Preeclampsia · ≥160/110 หรือมีอาการ = Severe · ชัก = Eclampsia) · PPH 4T: Tone (บ่อยสุด!), Trauma, Tissue, Thrombin',
      sign:'คนท้องปกติ: CO↑50%, BP ต่ำสุดไตรมาส 2, Dilutional anemia, Hypercoagulable (Protein S↓), Resp. alkalosis (P4), GFR↑ (BUN/Cr ต่ำ), hPL ทำแม่ดื้อ insulin (GDM 24–28 wk)',
      trap:'ออกสอบ! สาเหตุ PPH บ่อยสุด = Tone (uterine atony) · Tocolytic แยก Nifedipine (CCB) vs Atosiban (Oxytocin-R antagonist) · Indomethacin >48 ชม. ทำ PDA ตีบ!' },
    { id:'torch', wing:'right', group:'ob', cat:'germ', view:'embryo', x:196, y:154, bx:306, by:256, icon:'torch', color:'#fcd34d', exam:'NLE (Rubella), 78/35', ref:'#/kt-repro/17', refLabel:'kt-repro กล่อง 17 & 20',
      short:'TORCH & Chorioamnio.', sub:'Rubella หูตาใจ · GBS', title:'TORCH Infections · Chorioamnionitis & Breast Abscess',
      cause:'ติดเชื้อข้ามรก (TORCH) · Chorioamnionitis / PROM กลัว GBS → ให้ Ampicillin · Breast abscess หลังคลอด = S. aureus → Dicloxacillin · แม่ HBsAg+ → ทารกได้ HBV vaccine + HBIG ใน 12 ชม.',
      sign:'Rubella: หู (SNHL) ตา (Cataract) ใจ (PDA) + Blueberry muffin · CMV: Periventricular calcification · Toxo (แมว): Diffuse calcification + Hydrocephalus · Parvo B19: Hydrops fetalis · Syphilis: Hutchinson teeth',
      trap:'ออกสอบ! ทารกมีปัญหาหู+หัวใจ = Rubella · Parvo B19 = Fetal anemia → Hydrops fetalis · CMV (รอบ ventricle) vs Toxo (กระจายทั่วสมอง)!' },

    // === △ GYN · HORMONES · PCOS · ENDOMETRIOSIS & TUMORS (6) ===
    { id:'lhsurge', wing:'right', group:'gyn', cat:'hormone', view:'repro', x:230, y:148, bx:306, by:318, icon:'lhsurge', color:'#fde047', exam:'Comp 75, 77/214', ref:'#/kt-repro/12', refLabel:'kt-repro กล่อง 12 & 13',
      short:'LH Surge · Menstrual', sub:'พายุไข่ตก · Luteal 14 วัน', title:'Menstrual Cycle · LH Surge & Naegele Rule',
      cause:'E₂ สูง >200 pg/mL นาน 48 ชม. → Positive feedback เกิด LH surge → ตกไข่ → Corpus luteum สร้าง P₄ · ถ้าตั้งครรภ์ hCG เลี้ยง CL ถึง wk 7–9 (Luteal–placental shift)',
      sign:'Luteal phase คงที่ ~14 วัน (วันตกไข่ = ความยาวรอบ − 14) · E₂: มูกบางใส, proliferative · P₄: มูกข้น, secretory, อุณหภูมิสูง, คงครรภ์ไตรมาสแรก · Naegele: LMP + 7 วัน − 3 เดือน + 1 ปี',
      trap:'ออกสอบ Comp 75, 77/214! รอบ 24 วัน ตกไข่วันที่ 10 (ไม่ใช่ 14!) · ฮอร์โมนคงครรภ์ไตรมาสแรก = Progesterone · น้ำนมไหล (let-down) = Oxytocin!' },
    { id:'pcos', wing:'right', group:'gyn', cat:'hormone', view:'repro', x:304, y:260, bx:306, by:380, icon:'pcos', color:'#f472b6', exam:'Comp 75, NLE 24', ref:'#/kt-repro/22', refLabel:'kt-repro กล่อง 14 & 22',
      short:'PCOS & Menopause', sub:'ไข่มุกรังไข่ · LH>FSH · FSH↑', title:'PCOS · Amenorrhea & Menopause / POI',
      cause:'PCOS: ไข่ไม่ตกเรื้อรัง LH > FSH → androgen↑, insulin resistance · Menopause: Follicle หมด (ขาดประจำเดือน ≥12 เดือน, <45 = Early, <40 = POI จาก autoimmune/Fragile X)',
      sign:'PCOS: ประจำเดือนห่าง ขนดก สิว อ้วน US รังไข่เหมือนสร้อยไข่มุก (Letrozole กระตุ้นไข่ได้) · Menopause: ร้อนวูบวาบ E₂ ต่ำ FSH > LH สูง · Primary amenorrhea สืบค้น 13–14 (ไร้ 2° sex) / 15–16 (มีแล้ว)',
      trap:'ออกสอบ Comp 75, NLE 24! หญิงวัยเจริญพันธุ์ขาดประจำเดือน ตรวจ Urine hCG ก่อนเสมอ! · Progesterone withdrawal bleeding ออกบ่อย!' },
    { id:'endometriosis', wing:'right', group:'gyn', cat:'anat', view:'repro', x:156, y:264, bx:158, by:318, icon:'endometriosis', color:'#f59e0b', exam:'kt-repro', ref:'#/kt-repro/22', refLabel:'kt-repro กล่อง 22',
      short:'Endometriosis · Adeno.', sub:'ช็อกโกแลตซีสต์ · PGF₂α', title:'Endometriosis · Adenomyosis & Dysmenorrhea',
      cause:'Endometriosis: ทฤษฎี Sampson (retrograde menstruation) เยื่อบุโพรงมดลูกไปโตนอกมดลูก · Adenomyosis: เยื่อบุแทรกในกล้ามเนื้อมดลูก · Primary dysmenorrhea: PGF₂α สูง',
      sign:'Endometriosis: ปวดประจำเดือนมาก มีบุตรยาก เจ็บเวลามีเพศสัมพันธ์ + Chocolate cyst (endometrioma ที่รังไข่) · Adenomyosis: มดลูกโตนุ่มสม่ำเสมอ ประจำเดือนมาก+ปวด · Primary dysmenorrhea ให้ NSAIDs/OCP',
      trap:'จำแม่น: Chocolate cyst = Endometrioma ที่รังไข่ · ทฤษฎีอธิบาย = Sampson · ยาแก้ปวดประจำเดือนปฐมภูมิ = NSAIDs (ลด PGF₂α)!' },
    { id:'ovarytumor', wing:'right', group:'gyn', cat:'anat', view:'repro', x:306, y:286, bx:158, by:380, icon:'ovarytumor', color:'#c084fc', exam:'kt-repro', ref:'#/kt-repro/22', refLabel:'kt-repro กล่อง 22',
      short:'Ovarian Tumor · Hyperp.', sub:'Call-Exner · Unopposed E₂', title:'Ovarian Tumors · Endometrial Hyperplasia & CA Cervix',
      cause:'Granulosa cell tumor สร้าง estrogen → เสี่ยง Endometrial hyperplasia (Unopposed estrogen) · CA cervix เกิดจาก HPV 16, 18 · Yolk sac tumor รังไข่ในหญิงอายุน้อย',
      sign:'Granulosa cell tumor: Histo เห็น Call-Exner bodies · Yolk sac tumor: Schiller-Duval body + AFP สูง · Endometrial hyperplasia → รักษาด้วย Progesterone · CA cervix: Post-coital bleeding (คัดกรอง Pap เริ่ม 25 ปี)',
      trap:'AUB ใช้ระบบ PALM-COEIN · Endometrial hyperplasia จาก Unopposed estrogen รักษาด้วย Progesterone (และห้ามให้ Tamoxifen ในวัยหมดประจำเดือนเพราะเสี่ยง CA endometrium)!' },
    { id:'breastca', wing:'right', group:'gyn', cat:'anat', view:'repro', x:146, y:166, bx:158, by:442, icon:'breastca', color:'#f472b6', exam:'NLE 25', ref:'#/kt-repro/10', refLabel:'kt-repro กล่อง 10 & 21',
      short:'Breast CA · Paget · BI-RADS', sub:'Peau d\'orange · Axilla LN', title:'Breast Pathology · BI-RADS & Subtypes',
      cause:'IDC (80% บ่อยสุด) · ก้อนหญิงอายุน้อยเคลื่อนได้ = Fibroadenoma · 40–60 ปี โตเร็ว leaf-like = Phyllodes · Bloody nipple discharge บ่อยสุด = Intraductal papilloma · ผื่นแดงหัวนม = Paget',
      sign:'Inflammatory breast CA: ผิวเปลือกส้ม Peau d\'orange (dermal lymphatic invasion) · น้ำเหลือง 75% ไป Axillary LN · คัดกรอง MMG เริ่ม 40 ปี (BRCA 25 ปี) · BI-RADS 3 ติดตาม 3–6 ด. · BI-RADS ≥4 ตัดชิ้นเนื้อ',
      trap:'ออกสอบ NLE 25! มะเร็งเต้านมกระจายไป Axillary LN ก่อน · Luminal A (ER/PR+) ก่อนหมดปจด. ให้ Tamoxifen · หลังหมดปจด. ให้ Aromatase inhibitor (Anastrozole/Letrozole)!' },
    { id:'testistumor', wing:'right', group:'gyn', cat:'hormone', view:'repro', x:298, y:484, bx:306, by:442, icon:'testistumor', color:'#fbbf24', exam:'NLE 24, 77/199', ref:'#/kt-repro/21', refLabel:'kt-repro กล่อง 9, 11, 21',
      short:'Seminoma · BPH · Prostate', sub:'ไข่ดาว · Reinke · DHT', title:'Testicular Tumors · BPH & CA Prostate',
      cause:'Seminoma (30–40 ปี บ่อยสุด) · Yolk sac (เด็ก) · Leydig cell tumor · BPH (Transitional zone · จาก DHT) vs CA prostate (Peripheral/posterior zone · Total PSA↑ Free PSA↓)',
      sign:'Seminoma: ก้อนอัณฑะแข็งไม่เจ็บ Histo "Fried egg" · Yolk sac: Schiller-Duval body + AFP↑ ("SAC") · Leydig: Reinke crystals + Gynecomastia/Precocious puberty · ชายอ้วนลงพุง ED → Estradiol สูง (aromatase ในไขมัน)',
      trap:'ออกสอบ NLE 24, 77/199! Fried egg = Seminoma · Reinke crystal = Leydig · BPH = Transitional zone + DHT · CA prostate = Peripheral zone · สาเหตุ ED บ่อยสุด = Vascular!' },

    // === □ STI · DISCHARGE & GENITAL ULCERS (6) ===
    { id:'bv', wing:'right', group:'sti', cat:'anat', view:'repro', x:212, y:434, bx:158, by:504, icon:'bv', color:'#94a3b8', exam:'kt-repro', ref:'#/kt-repro/15', refLabel:'kt-repro กล่อง 15',
      short:'Bacterial Vaginosis', sub:'ปลาเน่า · Clue cell · pH>4.5', title:'Bacterial Vaginosis (Gardnerella vaginalis)',
      cause:'สมดุลช่องคลอดเสีย: Lactobacilli ลดลง Anaerobe (Gardnerella vaginalis) เพิ่มขึ้น · ไม่ถือเป็น STD จึงไม่ต้องรักษาคู่นอน',
      sign:'Amsel criteria (≥3/4): ① ตกขาวสีเทาขาวบาง ② pH > 4.5 ③ Whiff test (+KOH กลิ่นคาวปลา) ④ Wet smear เห็น Clue cells · รักษาด้วย Metronidazole',
      trap:'BV และ Candidiasis ไม่ใช่ STD (ไม่ต้องรักษาคู่) · ตกขาวกลิ่นคาวปลา + Clue cell = BV → Metronidazole!' },
    { id:'candida', wing:'right', group:'sti', cat:'anat', view:'repro', x:248, y:434, bx:306, by:504, icon:'candida', color:'#fde047', exam:'kt-repro', ref:'#/kt-repro/15', refLabel:'kt-repro กล่อง 15',
      short:'Candidiasis (VVC)', sub:'ชีส/นมบูด · คันมาก · KOH', title:'Vulvovaginal Candidiasis (Candida albicans)',
      cause:'Candida albicans (80–90%) เจริญเกินในภาวะเบาหวาน ตั้งครรภ์ ใช้ยาปฏิชีวนะ · pH ช่องคลอดปกติ (≤4.5) · ไม่ใช่ STD ไม่ต้องรักษาคู่',
      sign:'ตกขาวข้นขาวเป็นก้อนคล้ายนมบูด/ชีส คันมาก บวมแดง · ตรวจ 10% KOH เห็น Pseudohyphae & budding yeast · รักษาด้วย Clotrimazole เหน็บ หรือ Fluconazole กิน',
      trap:'ระวัง Fluconazole ยับยั้ง CYP3A4 และไม่ใช้ Fluconazole กินซ้ำในคนท้อง (ใช้ Clotrimazole เหน็บแทน)!' },
    { id:'trichomonas', wing:'right', group:'sti', cat:'anat', view:'repro', x:230, y:452, bx:230, by:534, icon:'trichomonas', color:'#4ade80', exam:'kt-repro', ref:'#/kt-repro/15', refLabel:'kt-repro กล่อง 15',
      short:'Trichomoniasis', sub:'ฟองเขียว · Strawberry cervix', title:'Trichomoniasis (Trichomonas vaginalis)',
      cause:'Protozoa มีแฟลเจลลา ติดต่อทางเพศสัมพันธ์ (STD) → ต้องรักษาคู่นอนด้วยเสมอ!',
      sign:'ตกขาวเป็นฟองสีเหลืองเขียว กลิ่นเหม็น แสบขัด เจ็บเวลามีเพศสัมพันธ์ · ตรวจปากมดลูกพบ Strawberry cervix · Wet smear เห็นเชื้อเคลื่อนไหวแบบกระตุก (motile trophozoites) · pH > 4.5',
      trap:'รักษาด้วย Metronidazole / Tinidazole และต้องรักษาคู่นอนด้วย (ต่างจาก BV ที่ไม่ต้องรักษาคู่)!' },
    { id:'gct', wing:'right', group:'sti', cat:'anat', view:'repro', x:204, y:316, bx:158, by:564, icon:'gct', color:'#fb7185', exam:'NLE 24–25, 76/6', ref:'#/kt-repro/15', refLabel:'kt-repro กล่อง 15 & 16',
      short:'GC · Chlamydia · PID', sub:'Diplococci · Fitz-Hugh-Curtis', title:'Gonorrhea · Chlamydia & Pelvic Inflammatory Disease (PID)',
      cause:'N. gonorrhoeae (Gram − intracellular diplococci) · C. trachomatis (D–K = cervicitis/urethritis, L1–L3 = LGV groove sign) · ลุกลามขึ้นบนเป็น PID ± TOA ± Fitz-Hugh-Curtis',
      sign:'GC: หนองเมือก, ข้อเข่าอักเสบ → Ceftriaxone · Chlamydia: Gram เห็นแต่ PMN ไม่เห็นเชื้อ → Azithromycin/Doxycycline · PID: ไข้ ปวดท้องน้อย Cervical motion tenderness · Fitz-Hugh-Curtis: พังผืด violin-string ปวด RUQ',
      trap:'ออกสอบทุกปี (NLE 24–25, 76/6)! PID OPD = Ceftriaxone 1g IM + Doxycycline + Metronidazole 14 วัน · ตั้งครรภ์/TOA ต้อง Admit IPD!' },
    { id:'syphilis', wing:'right', group:'sti', cat:'anat', view:'repro', x:216, y:476, bx:306, by:564, icon:'syphilis', color:'#f43f5e', exam:'75.2/23, 78/37, 79/238', ref:'#/kt-repro/16', refLabel:'kt-repro กล่อง 16',
      short:'Syphilis (Chancre)', sub:'แผลแข็งไม่เจ็บ · Pen G', title:'Syphilis (Treponema pallidum) & Serology',
      cause:'Spirochete (Treponema pallidum) ตรวจ Dark-field microscopy · Reverse algorithm: CMIA/TPHA → RPR/VDRL → TPHA ตัวที่ 2',
      sign:'Primary: Hard chancre แผลเดียว ขอบแข็ง ก้นสะอาด "ไม่เจ็บ" + LN สองข้างไม่เจ็บ · Secondary: ผื่นฝ่ามือฝ่าเท้า + Condyloma lata · รักษา: Benzathine Penicillin G (Early 1 dose, Late 3 doses)',
      trap:'ออกสอบ 75.2/23, 78/37, 79/238! หลังฉีด Pen G 1–2 ชม. มีไข้ = Jarisch-Herxheimer reaction (รักษาประคับประคอง ไม่ใช่แพ้ยา!) · TPHA+/RPR− = เคยรักษาแล้ว/ระยะท้าย!' },
    { id:'hsvchancroid', wing:'right', group:'sti', cat:'anat', view:'repro', x:246, y:476, bx:230, by:584, icon:'hsvchancroid', color:'#38bdf8', exam:'NLE 24–25, 77/114, 78/93', ref:'#/kt-repro/16', refLabel:'kt-repro กล่อง 16',
      short:'HSV · Chancroid · HPV', sub:'ตุ่มใสเจ็บ · ดอกกะหล่ำ', title:'Genital Herpes (HSV) · Chancroid · HPV & Molluscum',
      cause:'HSV-1/2: ตุ่มน้ำแตกเป็นแผลตื้น · Chancroid (H. ducreyi): แผลลึกสกปรก · HPV 6/11 (Condyloma acuminata) vs 16/18 (CA cervix) · Molluscum (Poxvirus)',
      sign:'HSV: หลายแผล ตื้น "เจ็บแสบ" Tzanck → Multinucleated giant cells (Acyclovir) · Chancroid: ลึก "เจ็บ" ก้นสกปรก LN ข้างเดียวเจ็บ (Azithro/Ceftriaxone) · HPV: ก้อนดอกกะหล่ำ (Koilocyte) · Molluscum: ตุ่มมันบุ๋มกลาง Koebner',
      trap:'ออกสอบ NLE 24–25, 77/114, 78/93! แยก 3 แผล: Syphilis = ไม่เจ็บสะอาด · HSV = ตุ่มน้ำตื้นเจ็บ · Chancroid = ลึกเจ็บสกปรก · ดอกกะหล่ำ = HPV 6,11!' }
  ];

  // Dynamic 4-Layer Atlas Reference Strip
  const ATLAS = {
    embryo: {
      germ: 'ทุก Germ layer มาจาก Epiblast · Ectoderm (ผิว/Rathke/lens) · Neuroectoderm (CNS/Retina) · Neural Crest (Hirschsprung/Adrenal medulla/Pia-Arachnoid/AP septum) · Mesoderm (Paraxial/Intermediate/Lateral · Dura) · Endoderm (GI/RS/Thyroid/Pouch 3–4)',
      anat: 'Intermediate mesoderm → ไต (Ureteric bud) + ท่อเพศ: Müllerian (หญิง: ท่อนำไข่ มดลูก บน 1/3 ช่องคลอด) vs Wolffian (ชาย: Epididymis, Vas, Seminal vesicle) · Urorectal septum แบ่ง Cloaca · Diaphragm จาก 4 แหล่ง (Phrenic C3–5)',
      hormone: 'Week 2 ("Week of twos"): Syncytiotrophoblast สร้าง hCG (เลือดวัน 8, ปัสสาวะวัน 10) เลี้ยง Corpus luteum สร้าง Progesterone จน Placenta รับช่วง wk 7–9 · RU-486 = PR blocker · 24 wk (Terminal sac) = Type II สร้าง Surfactant',
      vessel: 'Aortic arch 3 (Carotid), 4 (R subclavian / L Aortic arch), 6 (PA + PDA) · L RLN คล้อง Ductus · L Umbilical v. → Lig. teres · Ductus venosus → Lig. venosum · Umbilical a. → Medial umbilical lig. · เม็ดเลือดไตรมาสแรก = Yolk sac'
    },
    repro: {
      germ: 'ท่อเพศ & DSD: 46,XX + CAH (21-OH เกลือรั่ว / 11β ความดันสูง) · 46,XY + AIS (ไร้ทั้ง Müllerian/Wolffian) vs 5α-Reductase (มี Wolffian ไร้ DHT) · Müllerian anomalies (MRKH / Didelphys / Bicornuate / Septate) · Hypospadias (Urethral fold)',
      anat: 'Level I กันมดลูกหย่อน: Cardinal + Uterosacral lig. + Levator ani · Bartholin (4 & 8 นาฬิกา, Superficial pouch) · Cowper & External urethral sphincter (Deep pouch) · Mediolateral episiotomy กัน EAS · Breast (IDC 80%, BI-RADS ≥4 ตัดชิ้นเนื้อ)',
      hormone: 'HPG Axis: Leydig (LH → T/DHT) · Sertoli (FSH → Inhibin B/ABP/Aromatase) · E₂ >200 นาน 48 ชม. → LH surge → ตกไข่ · Luteal คงที่ 14 วัน · ครรภ์: CO↑50%, Dilutional anemia, Resp. alkalosis, hPL ดื้อ insulin · PPH บ่อยสุด = Tone (4T)',
      vessel: 'Ureter ลอดใต้ Uterine a. ที่ Cardinal lig. · L Gonadal v. → L Renal v. (Varicocele ซ้าย) vs R → IVC · Pudendal block = Ischial spine · LN: Ovary/Testis → Para-aortic · Vulva/Scrotum/Penis → Superficial inguinal · Breast → Axillary (75%)'
    }
  };

  // Map 1: 3 Germ Layers & Neural Crest + Week 1–4 Timeline
  const GERM_LAYERS = [
    { id:'ecto', name:'Surface Ectoderm', color:'#38bdf8', origin:'Epiblast → ผิวชั้นนอก + Placodes',
      gives:'Epidermis, ผม, เล็บ, ต่อมผิวหนัง/เต้านม · Adenohypophysis (Rathke pouch → เศษ = Craniopharyngioma) · Lens, Inner ear (CN VIII), Olfactory (CN I), ใต้ Pectinate line',
      trap:'จุดหลอก: Adenohypophysis = Surface/Oral ectoderm (ไม่ใช่ Neuroectoderm!) · Dermis = Mesoderm ไม่ใช่ Ectoderm!' },
    { id:'neuro', name:'Neuroectoderm (Neural Tube)', color:'#818cf8', origin:'Notochord เหนี่ยวนำ Ectoderm → Neural plate → Tube',
      gives:'Brain (3→5 vesicles), Spinal cord (Alar = sensory / Basal = motor), Retina & Optic nerve (จาก Diencephalon!), Neurohypophysis (Infundibulum), Oligodendrocyte',
      trap:'จุดหลอก: Ant. neuropore ปิด ~วัน 25 (Anencephaly) · Post. ปิด ~วัน 27 (Spina bifida) · Holoprosencephaly = ยีน SHH · Microglia = Mesoderm!' },
    { id:'crest', name:'Neural Crest ("เซลล์นักเดินทาง")', color:'#fde047', origin:'ขอบข้าง Neural fold → อพยพทั่วตัว (Cranial + Trunk)',
      gives:'PNS/DRG/Sympathetic/Enteric ganglia (Meissner/Auerbach) · Schwann cell · Melanocyte · Adrenal medulla (Chromaffin) · Pia & Arachnoid · Thyroid C cell · Odontoblast · AP septum (หัวใจ)',
      trap:'ออกทุกปี! Neurocristopathies: Hirschsprung (RET, 75.1/82), DiGeorge (22q11, 77/20), D-TGA/TOF/Truncus, Pheochromocytoma, Neuroblastoma, NF1!' },
    { id:'meso', name:'Mesoderm (Paraxial · Intermed. · Lateral)', color:'#fb7185', origin:'Epiblast ผ่าน Primitive streak (Week 3)',
      gives:'Paraxial (Somite): กล้ามเนื้อลายทั้งหมด (Quadriceps), Axial skeleton · Intermediate: ไต (Ureteric bud/Blastema), Gonads, Müllerian/Wolffian · Lateral: หัวใจ, หลอดเลือด, เม็ดเลือด, ม้าม, Dermis, Dura mater, Adrenal cortex, Microglia',
      trap:'ออกสอบ 79/29! Hemangioma = Mesoderm อย่างเดียว · Dura mater = Mesoderm (Pia/Arachnoid = Neural crest) · Adrenal cortex = Mesoderm (Medulla = Neural crest)!' },
    { id:'endo', name:'Endoderm (Gut Tube & Pouches)', color:'#4ade80', origin:'Epiblast แทนที่ Hypoblast → ท่อทางเดินอาหาร/หายใจ',
      gives:'เยื่อบุ GI + ทางเดินหายใจ (Lung bud wk 4) · ตับ, ถุงน้ำดี, ตับอ่อน · Pharyngeal pouches (Pouch 3: Thymus + Inf. parathyroid · Pouch 4: Sup. parathyroid) · Thyroid follicular cell · เยื่อบุ Bladder/Urethra (Allantois)',
      trap:'จุดหลอก: เฉพาะ "เยื่อบุ (epithelium)" เท่านั้นที่เป็น Endoderm · กล้ามเนื้อ/CT ผนังลำไส้และปอดมาจาก Visceral (splanchnic) mesoderm!' }
  ];

  const WEEK_TIMELINE = [
    { id:'w1', label:'Week 1 (วัน 1–7)', title:'Fertilization → Cleavage → Blastocyst ฝังตัว', color:'#38bdf8',
      detail:'ปฏิสนธิที่ Ampulla (วัน 1): Corona radiata → ZP3 กระตุ้น Acrosome reaction → Cortical reaction กัน polyspermy → Oocyte จบ Meiosis II (mtDNA จากแม่ทั้งหมด) · Blastomere เป็น Totipotent ถึง 8-cell · Morula → Blastocyst (Zona หาย ~วัน 4) → ฝังตัว ~วัน 7' },
    { id:'w2', label:'Week 2 ("Twos")', title:'Bilaminar Disc · Syncytiotrophoblast · hCG', color:'#f472b6',
      detail:'ทุกอย่างเป็นคู่: Epiblast+Hypoblast · Cyto+Syncytiotrophoblast (สร้าง hCG ตรวจเลือดวัน 8, ปัสสาวะวัน 10, เลี้ยง Corpus luteum จน wk 8) · Amniotic cavity + Yolk sac · EE Somatic + Visceral mesoderm · ผิดปกติ = Hydatidiform mole / Choriocarcinoma' },
    { id:'w3', label:'Week 3 (วัน 15–21)', title:'Gastrulation (3 Germ Layers) · Notochord · Yolk Sac เลือด', color:'#fde047',
      detail:'Primitive streak → Trilaminar disc (ทุกชั้นจาก Epiblast!) · Notochord (เศษ = Nucleus pulposus) เหนี่ยวนำ Neural plate · Heart tube เกิดจาก Splanchnic mesoderm · Yolk sac เริ่มสร้างเม็ดเลือดไตรมาสแรก (wk 3–8 → ตับ → ไขกระดูก)' },
    { id:'w4', label:'Week 4 (วัน 22–28)', title:'Body Folding · หัวใจเต้น · Neuropore ปิด · Lung Bud', color:'#4ade80',
      detail:'หัวใจเริ่มเต้น ~วัน 22 · Craniocaudal + Lateral folding ปิด Gut tube (ผิด → Gastroschisis) · Ant. neuropore ปิด ~วัน 25 (Anencephaly) · Post. ปิด ~วัน 27 (Spina bifida) · Lung bud แยกจาก Ventral foregut (ผิด → TEF) · Diaphragm อยู่ระดับคอ C3–5' }
  ];

  // Map 2: Sexual Differentiation & DSD Tree
  const DSD_NODES = [
    { id:'cah21', group:'xx', name:'CAH: 21-Hydroxylase Def. (~95%)', chrom:'46,XX', color:'#f59e0b',
      hormone:'Cortisol↓ · Aldosterone↓ · ACTH↑ · 17-OHP↑↑ · Androgen↑↑',
      internal:'หญิงปกติ (รังไข่ มดลูก ท่อนำไข่)', external:'กำกวม / คล้ายชาย + Salt wasting (Na↓ K↑ BP↓ ช็อก)',
      key:'ออกสอบ Comp 75, 75.1/24! สาเหตุ 46,XX DSD บ่อยสุด · พยาธิกำเนิด = Androgen excess · วินิจฉัยด้วย 17-OH progesterone!' },
    { id:'cah11', group:'xx', name:'CAH: 11β-Hydroxylase Def.', chrom:'46,XX', color:'#fb923c',
      hormone:'Cortisol↓ · 11-DOC↑ (ฤทธิ์ mineralocorticoid) · Androgen↑↑',
      internal:'หญิงปกติ (รังไข่ มดลูก)', external:'กำกวม + ความดันสูง (HT) + K ต่ำ (ตรงข้าม 21-OH!)',
      key:'จำเทียบ 3 ตัว: 21-OH = กำกวม+เกลือรั่ว · 11β-OH = กำกวม+ความดันสูง · 17α-OH = ความดันสูง+ไม่เป็นสาว (ขาดทั้ง cortisol & sex steroid)!' },
    { id:'mull', group:'xx', name:'Müllerian Anomalies (MRKH / Didelphys / Bicornuate / Septate)', chrom:'46,XX', color:'#f472b6',
      hormone:'ฮอร์โมนรังไข่ (E₂, FSH, LH) ปกติทุกอย่าง!',
      internal:'MRKH: ไม่มีมดลูก/ช่องคลอดบน · Didelphys: 2 มดลูก 2 cervix · Bicornuate: รูปหัวใจ · Septate: ผนังกลางค้าง',
      external:'หญิงปกติ · Secondary sex (เต้านม/ขน) ปกติ',
      key:'ออกสอบ NLE 24, Comp 75, 77/18! MRKH = Primary amenorrhea เต้านมปกติ ไม่มีมดลูก · Septate = พบบ่อยสุด เสี่ยงแท้งสูงสุด!' },
    { id:'ais', group:'xy', name:'Androgen Insensitivity Syndrome (AIS · XLR)', chrom:'46,XY', color:'#38bdf8',
      hormone:'Testosterone สูง · LH สูง · E₂ สูง (aromatase เปลี่ยน T → E₂)',
      internal:'ไม่มีทั้ง Müllerian (AMH ทำลาย) และ Wolffian (AR เสีย) · มีอัณฑะค้างที่ขาหนีบ/ท้อง',
      external:'หญิง (เต้านมโต ขนรักแร้/หัวหน่าวน้อย ช่องคลอดตื้นตัน)',
      key:'ออกสอบ NLE 24 (Mock/7)! หญิง 46,XY มีก้อนที่ขาหนีบ (อัณฑะ) ไม่มีมดลูก ไม่มีท่อ Wolffian = AIS!' },
    { id:'ard5', group:'xy', name:'5α-Reductase Deficiency (AR)', chrom:'46,XY', color:'#60a5fa',
      hormone:'Testosterone ปกติ · DHT ต่ำมาก → T:DHT ratio สูง!',
      internal:'ชายปกติ! (มี Epididymis, Vas, Seminal vesicle เพราะ T ทำงานได้ · อัณฑะไม่ลงถุง)',
      external:'แรกเกิดหญิง/กำกวม (ขาด DHT) → วัยรุ่น T พุ่งจึงมีองคชาตโต/เสียงแตก',
      key:'ออกสอบ 76/197! แยกจาก AIS ด้วยอวัยวะภายใน: 5ARD มี Wolffian (T ทำงานได้) แต่ขาด DHT คุมภายนอก!' },
    { id:'swyer', group:'xy', name:'Swyer Syndrome (Complete Gonadal Dysgenesis)', chrom:'46,XY', color:'#818cf8',
      hormone:'SRY mutation → ไม่มีอัณฑะ → ไม่มีทั้ง T และ AMH (FSH/LH สูง)',
      internal:'หญิงปกติ (มีมดลูก/ท่อนำไข่ เพราะไม่มี AMH) + Streak gonads',
      external:'หญิง · ไม่มี Puberty · Primary amenorrhea',
      key:'46,XY แต่ไม่มี SRY จึงพัฒนาไปตาม default pathway (หญิง) · ต้องตัด Streak gonad เพราะเสี่ยง Gonadoblastoma!' },
    { id:'turnerkline', group:'sex', name:'Turner (45,X) vs Klinefelter (47,XXY)', chrom:'45,X · 47,XXY', color:'#c084fc',
      hormone:'Turner: E₂↓, FSH>LH↑ · Klinefelter: T↓, FSH/LH↑, Inhibin B↓',
      internal:'Turner: Streak gonad + มดลูกเล็ก · Klinefelter: อัณฑะเล็กแข็ง สร้างอสุจิไม่ได้',
      external:'Turner: ตัวเตี้ย คอพังผืด หัวนมห่าง Cubitus valgus · Klinefelter: สูง แขนขายาว Gynecomastia',
      key:'Turner ↔ Coarctation of aorta + Horseshoe kidney · Klinefelter = Nondisjunction → Hypogonadism!' }
  ];

  // Map 3: OB-GYN & STI Quick-Compare Map (4 Interactive Tabs)
  const QUICK_TABS = {
    discharge: {
      title: 'เทียบตกขาวผิดปกติ (Vaginitis & Cervicitis)',
      ref: '#/kt-repro/15', refLabel: 'kt-repro กล่อง 15',
      items: [
        { name:'Bacterial Vaginosis (Gardnerella)', tag:'ไม่ใช่ STD · ไม่รักษาคู่', color:'#94a3b8',
          c1:'ตกขาวเทาขาวบาง กลิ่นคาวปลา (Amine) · pH > 4.5',
          c2:'Amsel ≥3/4: Wet smear เห็น Clue cells + Whiff test บวก',
          key:'รักษา: Metronidazole · Lactobacilli ลด Anaerobe เพิ่ม' },
        { name:'Candidiasis (Candida albicans 80–90%)', tag:'ไม่ใช่ STD · ไม่รักษาคู่', color:'#fde047',
          c1:'ตกขาวข้นขาวเหมือนนมบูด/ชีส คันมาก · pH ปกติ (≤4.5)',
          c2:'10% KOH เห็น Pseudohyphae & Budding yeast',
          key:'รักษา: Clotrimazole เหน็บ / Fluconazole กิน (ระวัง CYP3A4, ห้ามกินซ้ำในคนท้อง)' },
        { name:'Trichomoniasis (T. vaginalis)', tag:'STD · รักษาคู่นอนด้วย!', color:'#4ade80',
          c1:'ตกขาวฟองเหลืองเขียว แสบขัด + Strawberry cervix · pH > 4.5',
          c2:'Wet smear เห็นเชื้อเคลื่อนแบบกระตุก (Motile flagella) / PCR',
          key:'รักษา: Metronidazole / Tinidazole + รักษาคู่นอนเสมอ!' },
        { name:'Gonorrhea vs Chlamydia (D–K)', tag:'STD · ออกสอบทุกปี!', color:'#fb7185',
          c1:'GC: หนองเมือก แสบขัด ข้อเข่าอักเสบ · Chlamydia: มักไม่มีอาการ/หนองเมือก',
          c2:'GC: Gram − intracellular diplococci · Chlamydia: Gram เห็นแต่ PMN ไม่เห็นเชื้อ (NAAT/PCR)',
          key:'GC → Ceftriaxone (ออก NLE 24–25) · Chlamydia → Azithromycin / Doxycycline · PID → Ceftriaxone + Doxy + Metro 14 วัน!' }
      ]
    },
    ulcer: {
      title: 'เทียบแผลอวัยวะเพศ & ตุ่ม (Genital Ulcers & Warts)',
      ref: '#/kt-repro/16', refLabel: 'kt-repro กล่อง 16',
      items: [
        { name:'Primary Syphilis (Treponema pallidum)', tag:'ไม่เจ็บ · สะอาด', color:'#f43f5e',
          c1:'Hard chancre แผลเดียว ขอบแข็ง ก้นสะอาด "ไม่เจ็บ" · LN สองข้างไม่เจ็บ',
          c2:'Dark-field microscopy / Reverse serology (CMIA → RPR → TPHA)',
          key:'ออกสอบ 75.2/23, 78/37, 79/238! ยา: Benzathine Pen G · ไข้หลังฉีด 1–2 ชม. = Jarisch-Herxheimer · Secondary = ผื่นฝ่ามือฝ่าเท้า + Condyloma lata' },
        { name:'Genital Herpes (HSV-1, HSV-2)', tag:'เจ็บ · ตุ่มน้ำตื้น', color:'#38bdf8',
          c1:'ตุ่มน้ำใส → แตกเป็นแผลตื้น "หลายแผล เจ็บแสบ" · LN สองข้างเจ็บเล็กน้อย',
          c2:'Tzanck smear → Multinucleated giant cells / PCR',
          key:'ออกสอบ 78/93! ยา: Acyclovir / Valacyclovir / Famciclovir' },
        { name:'Chancroid (Haemophilus ducreyi)', tag:'เจ็บ · ลึกสกปรก', color:'#fb923c',
          c1:'แผลลึก "เจ็บ" ก้นสกปรกเลือดออกง่าย · LN ข้างเดียวโตเจ็บ (Bubo)',
          c2:'Clinical ± PCR / Gram stain (School of fish)',
          key:'ยา: Azithromycin / Ceftriaxone' },
        { name:'LGV · HPV · Molluscum', tag:'Groove · ดอกกะหล่ำ · บุ๋มกลาง', color:'#c084fc',
          c1:'LGV (Chlamydia L1–L3): ตุ่มไม่เจ็บ → LN ข้างเดียว Groove sign · HPV 6/11: ก้อนดอกกะหล่ำ (Condyloma acuminata) · Molluscum: ตุ่มมันบุ๋มกลาง Koebner',
          c2:'HPV: Koilocyte (77/114), 16/18 = CA cervix · Molluscum: Giemsa เห็น Inclusion body ชมพูใหญ่',
          key:'ออกสอบ NLE 24–25! LGV → Doxycycline · HPV/Molluscum → TCA, Podophyllin, Imiquimod' }
      ]
    },
    bleeding: {
      title: 'เทียบเลือดออกในครรภ์ (<20 สัปดาห์ vs >20 สัปดาห์)',
      ref: '#/kt-repro/18', refLabel: 'kt-repro กล่อง 18 & 19',
      items: [
        { name:'Abortion 5 ชนิด (<20 wk)', tag:'ดู Os เปิด/ปิด + ชิ้นเนื้อ', color:'#5eead4',
          c1:'Threatened (Os ปิด ทารกมีชีวิต) · Inevitable (Os เปิด ยังไม่หลุด) · Incomplete (Os เปิด ค้างบางส่วน)',
          c2:'Complete (หลุดหมด Os ปิด) · Missed (ทารกตาย ไม่มีอาการ Os ปิด)',
          key:'แยกง่ายสุด: Os เปิด = Inevitable / Incomplete · Os ปิด = Threatened / Complete / Missed' },
        { name:'Ectopic vs Complete/Partial Mole (<20 wk)', tag:'hCG ต่ำ vs สูงหลักแสน', color:'#fde047',
          c1:'Ectopic (Ampulla): ปวดท้องข้างเดียว hCG ต่ำ/ขึ้นช้า เจาะ Douglas พบเลือด · Complete mole: ไม่มีตัวอ่อน hCG >100,000 Snowstorm มดลูกโตกว่า GA',
          c2:'Partial mole: ไข่+2 sperm (69,XXY) มีส่วนทารก hCG สูงเล็กน้อย เสี่ยง Choriocarcinoma น้อยกว่า Complete',
          key:'Preeclampsia ในไตรมาสแรก / แพ้ท้องรุนแรง 10 wk → นึกถึง Molar pregnancy!' },
        { name:'Placenta Previa vs Placental Abruption (>20 wk)', tag:'ไม่เจ็บ vs เจ็บแข็ง', color:'#f43f5e',
          c1:'Placenta previa: เลือดแดงสด "ไม่เจ็บ" มดลูกนิ่ม (ห้าม PV!) · เสี่ยง Placenta accreta ถ้าเคยผ่าคลอด (Previous C/S)',
          c2:'Placental abruption: เลือดออก "เจ็บท้องมาก มดลูกแข็งเป็นกระดาน" สัมพันธ์ HT/อุบัติเหตุ',
          key:'ออกสอบ! ปัจจัยเสี่ยง Accreta = Previous C/S · จำสั้น: Previa = Painless · Abruption = Painful rigid uterus!' },
        { name:'Vasa Previa & Uterine Rupture (>20 wk)', tag:'FHR ตกหลังเจาะน้ำ · ส่วนนำลอย', color:'#fb923c',
          c1:'Vasa previa: Velamentous cord / Succenturiate lobe → เลือดที่เสียเป็นของทารก → เจาะถุงน้ำแล้ว FHR ตกทันที!',
          c2:'Uterine rupture: เคยผ่ามดลูก เจ็บมากเฉียบพลัน ส่วนนำลอยขึ้น (Loss of station)',
          key:'ครรภ์แฝด: TTTS/TAPS/TRAP เกิดใน Monochorionic · สายสะดือพันกันเกิดเฉพาะ MCMA!' }
      ]
    },
    tumors: {
      title: 'เทียบเนื้องอก รังไข่ · อัณฑะ · เต้านม + Tumor Markers',
      ref: '#/kt-repro/21', refLabel: 'kt-repro กล่อง 21 & 22',
      items: [
        { name:'Testicular Tumors (Seminoma · Yolk Sac · Leydig)', tag:'Fried egg · AFP · Reinke', color:'#fbbf24',
          c1:'Seminoma (30–40 ปี บ่อยสุด): ก้อนแข็งไม่เจ็บ Histo "Fried egg" · Yolk sac (เด็ก): Schiller-Duval body + AFP สูง ("SAC")',
          c2:'Leydig cell tumor: Reinke crystals + Gynecomastia / Precocious puberty · Choriocarcinoma: β-hCG สูงมาก · น้ำเหลืองอัณฑะไป Para-aortic LN',
          key:'ออกสอบ! ชาย 30 ปี Fried egg = Seminoma · ชาย 45 ปี Reinke crystal = Leydig cell tumor!' },
        { name:'Ovarian Tumors & Endometrial Hyperplasia', tag:'Call-Exner · AFP · Para-aortic', color:'#c084fc',
          c1:'Granulosa cell tumor: สร้าง E₂ + Histo Call-Exner bodies → เสี่ยง Endometrial hyperplasia · Yolk sac tumor รังไข่ (หญิงอายุน้อย): Schiller-Duval + AFP↑',
          c2:'Endometrial hyperplasia: Unopposed estrogen → รักษาด้วย Progesterone · มะเร็งรังไข่กระจายไป Para-aortic LN (ห้ามตอบ external iliac!)',
          key:'Progesterone withdrawal bleeding ออกสอบบ่อย · CA cervix = HPV 16,18 + Post-coital bleeding!' },
        { name:'Breast Pathology (Benign → Malignant)', tag:'IDC 80% · Paget · Peau d\'orange', color:'#f472b6',
          c1:'อายุน้อยก้อนกลิ้งได้ = Fibroadenoma · 40–60 ปี โตเร็ว leaf-like = Phyllodes · Bloody nipple discharge บ่อยสุด = Intraductal papilloma · ผื่นแดงหัวนม = Paget',
          c2:'IDC (80% บ่อยสุด) · Inflammatory breast CA = Peau d\'orange (dermal lymphatic invasion) · น้ำเหลือง 75% ไป Axillary LN',
          key:'ออกสอบ NLE 25! BI-RADS ≥4 ตัดชิ้นเนื้อ · Luminal A: ก่อนหมดปจด. = Tamoxifen · หลังหมดปจด. = Aromatase inhibitor · Triple negative = Chemo!' }
      ]
    }
  };

  window.BABIE_DATA = { ICON_INNER, CARDS, ATLAS, GERM_LAYERS, WEEK_TIMELINE, DSD_NODES, QUICK_TABS };
})();
