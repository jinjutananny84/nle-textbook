/* Pharmamon / Drug-Mon — Master Antibiotics Dataset (Cells, Protein, DNA/RNA, TB, Bosses, Tag-Team, Rivals) */
(function () {
  // SE / PK Glowing Organ & Symbol Emblem Definitions (Ida-style floating glowing emblems)
  const SE_EMBLEMS = {
    allergy:   { id: 'allergy',   label: 'แพ้ยา / Anaphylaxis',    organ: 'ภูมิคุ้มกัน',   color: '#f472b6', short: 'Anaphylaxis' },
    shield:    { id: 'shield',    label: 'เกราะกันเอนไซม์ / คู่หู', organ: 'ตัวช่วยเสริม', color: '#5eead4', short: 'Partner/BLI' },
    hourglass: { id: 'hourglass', label: 'Extended Infusion / PK', organ: 'เวลาฉีด',       color: '#fbbf24', short: 'Infusion/PK' },
    lightning: { id: 'lightning', label: 'ชัก (Seizure) / CNS',    organ: 'สมอง',          color: '#fde047', short: 'Seizure/CNS' },
    kidney:    { id: 'kidney',    label: 'พิษต่อไต / ปรับโดสไต',   organ: 'ไต',            color: '#60a5fa', short: 'Nephrotoxic' },
    ear:       { id: 'ear',       label: 'พิษต่อหู (Ototoxic)',     organ: 'หู',            color: '#a78bfa', short: 'Ototoxic' },
    redskin:   { id: 'redskin',   label: 'Red Man / ผื่นรุนแรง',    organ: 'ผิวหนัง',       color: '#fb7185', short: 'Skin/RedMan' },
    muscle:    { id: 'muscle',    label: 'กล้ามเนื้ออ่อนแรง (MG)',  organ: 'กล้ามเนื้อ',    color: '#c084fc', short: 'NMJ/MG' },
    tooth:     { id: 'tooth',     label: 'ฟันเปลี่ยนสี (ห้ามเด็ก/ท้อง)', organ: 'ฟัน/กระดูก', color: '#fcd34d', short: 'Tooth/Bone' },
    sun:       { id: 'sun',       label: 'แพ้แสง (Photosensitivity)', organ: 'ผิวหนัง',      color: '#fb923c', short: 'Photosens' },
    nomilk:    { id: 'nomilk',    label: 'ห้ามนม / Ca²⁺ Fe²⁺ Al³⁺', organ: 'ทางเดินอาหาร',  color: '#93c5fd', short: 'No Milk/Ion' },
    heart:     { id: 'heart',     label: 'QT Prolongation',        organ: 'หัวใจ',         color: '#f43f5e', short: 'QT Prolong' },
    gut:       { id: 'gut',       label: 'ป่วน GI / C. diff Risk',  organ: 'ลำไส้',         color: '#4ade80', short: 'GI / C.diff' },
    eye:       { id: 'eye',       label: 'ตาพร่า / Optic Neuropathy', organ: 'ตา',          color: '#38bdf8', short: 'Optic Neuro' },
    nerve:     { id: 'nerve',     label: 'ชาปลายประสาท',            organ: 'ปลายประสาท',    color: '#c4b5fd', short: 'Neuropathy' },
    marrow:    { id: 'marrow',    label: 'กดไขกระดูก (PLT/WBC ต่ำ)', organ: 'ไขกระดูก',      color: '#f9a8d4', short: 'Myelosupp' },
    tendon:    { id: 'tendon',    label: 'เอ็นร้อยหวายฉีก / Gout',  organ: 'ข้อ/เอ็น',      color: '#fdba74', short: 'Tendon/Joint' },
    noalc:     { id: 'noalc',     label: 'ห้ามแอลกอฮอล์ (Disulfiram)', organ: 'ตับ/เมตาบอลิซึม', color: '#fb7185', short: 'No Alcohol' },
    blood:     { id: 'blood',     label: 'G6PD แตก / K⁺ สูง',       organ: 'เลือด/เกลือแร่', color: '#f87171', short: 'G6PD / K⁺' },
    liver:     { id: 'liver',     label: 'ตับอักเสบ (Hepatotoxic)', organ: 'ตับ',           color: '#fb923c', short: 'Hepatotoxic' },
    orangedrop:{ id: 'orangedrop',label: 'สารคัดหลั่งสีส้ม + CYP',  organ: 'ตับ/สารคัดหลั่ง', color: '#f97316', short: 'Orange + CYP' },
    vitb6:     { id: 'vitb6',     label: 'คู่หู Vitamin B6',        organ: 'ตัวช่วยเสริม',  color: '#fde047', short: '+ Vit B6' }
  };

  const DRUG_GROUPS = [
    { id: 'all',       label: 'ทั้งหมด',                 color: '#5eead4' },
    { id: 'cellwall',  label: 'Cell Wall & Glycopeptide', color: '#fb923c' },
    { id: 'protein',   label: 'Protein Synthesis (30S/50S)', color: '#a78bfa' },
    { id: 'dna_folate',label: 'DNA/RNA · Folate · Polymyxin', color: '#38bdf8' },
    { id: 'tb',        label: 'ยา TB (2IRZE / 4IR)',     color: '#34d399' }
  ];

  // Full Antibiotics Pharmamon Roster (21 Core Cards matching Master Material 3.1 - 3.3)
  const PHARMAMONS = [
    // ================= 3.1 CELL WALL & GLYCOPEPTIDES =================
    {
      id: 'pen-gv', num: '01', name: 'Penicillin G / V', nickname: 'ต้นกำเนิดสายเบต้า-แลคแทม',
      pkmRef: 'Eevee', pkmJa: 'イーブイ', group: 'cellwall', mech: 'Cell Wall (PBP)',
      evoChain: 'penicillin', evoStage: 1, evoLabel: 'Base Form',
      accent: '#e2a97e', secondary: '#f7e2c4',
      partner: null,
      emblems: [
        { type: 'allergy', x: 140, y: 44, title: 'แพ้ยา / Anaphylaxis', desc: 'ระวัง Type I hypersensitivity (Anaphylaxis) และปฏิกิริยา Jarisch-Herxheimer ตอนรักษา Syphilis' }
      ],
      kills: ['Syphilis (T. pallidum — Drug of choice)', 'Leptospirosis', 'Actinomyces (จุดออกสอบ!)', 'Strep pyogenes / Strep viridans'],
      traps: ['ไม่คลุม MSSA (โดน beta-lactamase ทำลาย)', 'ไม่คลุม Gram-negative ทั่วไป'],
      pk: 'Pen G ฉีด IV/IM (ไม่ทนกรด) · Pen V กิน PO ได้ · ขับทางไต',
      pearls: 'ตัวตั้งต้นสาย Penicillin แตกสายวิวัฒนาการได้เหมือน Eevee — จำแม่นว่า Actinomyces ใช้ Penicillin/Amoxi (ห้ามใช้ Metronidazole!)',
      tagTeams: [], rivals: ['metro-actino']
    },
    {
      id: 'cloxa', num: '02', name: 'Cloxacillin / Dicloxacillin', nickname: 'เกราะเพลิงต้าน MSSA',
      pkmRef: 'Flareon', pkmJa: 'ブースター', group: 'cellwall', mech: 'Anti-staph Penicillin',
      evoChain: 'penicillin', evoStage: 2, evoLabel: 'Branch: Anti-Staph',
      accent: '#f97316', secondary: '#fde68a',
      partner: null,
      emblems: [
        { type: 'shield', x: 142, y: 46, title: 'ทน Penicillinase (MSSA)', desc: 'โครงสร้างเกะกะกันเอนไซม์ penicillinase ของ MSSA ได้ จึงเป็นยาหลักสำหรับ MSSA' },
        { type: 'liver', x: 36, y: 52, title: 'ระวังตับ / Phlebitis', desc: 'ขับออกทางตับ/น้ำดีเป็นหลัก ไม่ต้องปรับโดสไตมาก แต่ระวังเส้นเลือดอักเสบเวลาฉีด IV' }
      ],
      kills: ['MSSA (Methicillin-sensitive S. aureus — ยาหลัก!)', 'Strep (รองลงมา)'],
      traps: ['ไม่คลุม MRSA (MRSA เปลี่ยน PBP เป็น PBP2a)', 'ไม่คลุม Gram-negative และ Enterococci'],
      pk: 'Cloxacillin IV/PO (กินตอนท้องว่าง) · ขับทางตับเป็นหลัก',
      pearls: 'เจอผลเพาะเชื้อเป็น MSSA ให้รีบ De-escalate มาเป็น Cloxacillin หรือ Cefazolin เสมอ',
      tagTeams: [], rivals: []
    },
    {
      id: 'amoxi', num: '03', name: 'Amoxicillin / Ampicillin', nickname: 'สายขยายสเปกตรัม + คู่หู BLI',
      pkmRef: 'Vaporeon', pkmJa: 'シャワーズ', group: 'cellwall', mech: 'Aminopenicillin (+ BLI)',
      evoChain: 'penicillin', evoStage: 2, evoLabel: 'Branch: Extended',
      accent: '#38bdf8', secondary: '#bae6fd',
      partner: 'BLI (Clavulanate / Sulbactam / Tazobactam)',
      emblems: [
        { type: 'shield', x: 144, y: 48, title: 'คู่หู BLI กันเอนไซม์', desc: 'จับคู่ Clavulanate / Sulbactam / Tazobactam ช่วยกัน beta-lactamase · High-dose Ampi-Sulbactam ใช้สู้ CRAB (A. baumannii) ได้!' },
        { type: 'allergy', x: 36, y: 52, title: 'ผื่นใน EBV / แพ้ยา', desc: 'ให้ Amoxi/Ampi ในคนไข้ EBV infectious mononucleosis จะเกิดผื่นแดงทั่วตัว' }
      ],
      kills: ['Enterococci (E. faecalis)', 'Listeria monocytogenes (Ampicillin = DOC!)', 'H. influenzae / E. coli ที่ไม่ดื้อ', 'CRAB (เมื่อใช้ High-dose Ampi-Sulbactam)'],
      traps: ['ตัวเดี่ยวไม่คลุม MSSA และ ESBL', 'ต้องมีคู่หู BLI (เช่น Piperacillin-Tazobactam) ถึงจะขยายไปคลุม Pseudomonas/Anaerobes'],
      pk: 'Amoxicillin ดูดซึม PO ดีกว่า Ampicillin · ขับทางไต',
      pearls: 'คู่หู BLI ตัวจิ๋วช่วยปลดล็อกพลัง — จำ High-dose Ampicillin-Sulbactam สำหรับ CRAB และ Ampicillin สำหรับ Listeria ในเยื่อหุ้มสมองอักเสบ',
      tagTeams: ['crab-duo'], rivals: []
    },
    {
      id: 'ceph1', num: '04', name: 'Cefazolin / Cephalexin', nickname: 'Cephalosporin Gen 1',
      pkmRef: 'Charmander', pkmJa: 'ヒトカゲ', group: 'cellwall', mech: 'Cephalosporin Gen 1',
      evoChain: 'ceph', evoStage: 1, evoLabel: 'Gen 1',
      accent: '#fb923c', secondary: '#fef08a',
      partner: null,
      emblems: [
        { type: 'shield', x: 140, y: 44, title: 'เด่น Gram+ / Surgical Prophylaxis', desc: 'ยาหลักป้องกันการติดเชื้อก่อนผ่าตัด (Surgical prophylaxis) และใช้รักษา MSSA ได้ดี' },
        { type: 'kidney', x: 36, y: 54, title: 'ปรับโดสตามไต', desc: 'ขับออกทางไตเป็นหลัก ต้องปรับขนาดยาเมื่อ eGFR ลดลง' }
      ],
      kills: ['MSSA (ใช้แทน Cloxacillin ได้ในหลายเคส)', 'Streptococcus', 'PEcK (Proteus, E. coli, Klebsiella บางส่วน)'],
      traps: ['ไม่เข้า CNS', 'ไม่คลุม MRSA, Enterococci (LAME rule), Pseudomonas, Anaerobes'],
      pk: 'Cefazolin IV · Cephalexin PO · ขับทางไต',
      pearls: 'ร่างแรกของสาย Ceph (Charmander) — โฟกัส Gram+ (MSSA, Strep) และ Surgical Prophylaxis',
      tagTeams: [], rivals: []
    },
    {
      id: 'ceph2', num: '05', name: 'Cefuroxime / Cefoxitin', nickname: 'Cephalosporin Gen 2',
      pkmRef: 'Charmeleon', pkmJa: 'リザード', group: 'cellwall', mech: 'Cephalosporin Gen 2',
      evoChain: 'ceph', evoStage: 2, evoLabel: 'Gen 2',
      accent: '#f97316', secondary: '#fed7aa',
      partner: null,
      emblems: [
        { type: 'gut', x: 142, y: 46, title: 'Cefoxitin คลุม Anaerobe', desc: 'กลุ่ม Cephamycin (Cefoxitin) แตกต่างจาก Gen 2 อื่นตรงที่คลุม Bacteroides / Anaerobes ในช่องท้องและอุ้งเชิงกรานได้' }
      ],
      kills: ['H. influenzae, M. catarrhalis, N. gonorrhoeae (ขยับไป Gram-)', 'Anaerobes (เฉพาะ Cefoxitin / Cefotetan)'],
      traps: ['ไม่คลุม Pseudomonas, MRSA, Enterococci', 'ไม่เหมาะกับ Meningitis'],
      pk: 'Cefuroxime มีทั้ง IV และ PO · Cefoxitin IV · ขับทางไต',
      pearls: 'ร่างกลาง (Charmeleon) — ขยับสเปกตรัม Gram- มากขึ้น และจำ Cefoxitin = คลุม Anaerobe ในช่องท้อง/PID',
      tagTeams: [], rivals: []
    },
    {
      id: 'ceph3', num: '06', name: 'Ceftriaxone / Cefotaxime / Ceftazidime', nickname: 'Cephalosporin Gen 3',
      pkmRef: 'Charizard', pkmJa: 'リザードン', group: 'cellwall', mech: 'Cephalosporin Gen 3',
      evoChain: 'ceph', evoStage: 3, evoLabel: 'Gen 3',
      accent: '#ea580c', secondary: '#2dd4bf',
      partner: 'Avibactam (คู่หู Ceftazidime-Avibactam)',
      emblems: [
        { type: 'lightning', x: 36, y: 44, title: 'เข้า CNS ได้ดี', desc: 'Ceftriaxone / Cefotaxime ผ่าน BBB ได้ดี ใช้เป็น Empiric therapy ใน Bacterial meningitis' },
        { type: 'shield', x: 144, y: 46, title: 'Ceftazidime คลุม Pseudomonas', desc: 'Ceftazidime เด่นด้าน Pseudomonas aeruginosa แต่พลัง Gram+ อ่อนลง (ไม่ใช้เดี่ยวกับ MSSA)' },
        { type: 'liver', x: 142, y: 98, title: 'Ceftriaxone ขับทางน้ำดี', desc: 'Ceftriaxone ไม่ต้องปรับโดสไต แต่ระวัง Biliary sludging และห้ามผสมกับสารละลายที่มี Ca²⁺ ในทารกแรกเกิด' }
      ],
      kills: ['Gram-negative แรงขึ้น (Enterobacterales)', 'S. pneumoniae / N. meningitidis / N. gonorrhoeae (Ceftriaxone)', 'Pseudomonas aeruginosa (เฉพาะ Ceftazidime!)'],
      traps: ['Ceftriaxone ไม่คลุม Pseudomonas!', 'Ceftazidime ไม่เด่น Gram+!', 'ไม่คลุม ESBL, MRSA, Listeria, Enterococci'],
      pk: 'Ceftriaxone วันละ 1–2 ครั้ง ไม่ต้องปรับโดสไต · Ceftazidime ปรับโดสไต',
      pearls: 'ร่าง Charizard — แยกให้แม่น: Ceftriaxone เข้า CNS + ไม่ปรับไต (ไม่คลุม Pseudo) vs Ceftazidime คลุม Pseudo (แต่ไม่เด่น Gram+)',
      tagTeams: ['mbl-duo'], rivals: []
    },
    {
      id: 'ceph45', num: '07', name: 'Cefepime / Ceftaroline', nickname: 'Cephalosporin Gen 4 & Gen 5',
      pkmRef: 'Mega Charizard', pkmJa: 'メガリザードン', group: 'cellwall', mech: 'Cephalosporin Gen 4–5',
      evoChain: 'ceph', evoStage: 4, evoLabel: 'Gen 4–5',
      accent: '#6366f1', secondary: '#5eead4',
      partner: null,
      emblems: [
        { type: 'lightning', x: 36, y: 46, title: 'Cefepime Neurotoxicity', desc: 'Cefepime ระวัง Encephalopathy / Myoclonus / ชัก โดยเฉพาะในผู้ป่วยไตเสื่อมที่ไม่ได้ปรับโดส' },
        { type: 'shield', x: 144, y: 46, title: 'Gen 4 Pseudo vs Gen 5 MRSA', desc: 'Cefepime (Gen 4) คลุมกว้างรวม Pseudomonas + AmpC · Ceftaroline (Gen 5) คลุม MRSA ได้แต่ไม่คลุม Pseudomonas!' }
      ],
      kills: ['Cefepime: Gram+ (MSSA) + Gram- กว้าง + Pseudomonas + AmpC (ใช้ใน FN)', 'Ceftaroline: MRSA + Gram+ เด่น'],
      traps: ['Ceftaroline ไม่คลุม Pseudomonas (กับดักยอดฮิต!)', 'Cefepime ไม่คลุม MRSA และ ESBL (ใช้ Carbapenem ดีกว่า)'],
      pk: 'ฉีด IV ทั้งคู่ · ขับทางไต ต้องปรับโดสเมื่อไตเสื่อม',
      pearls: 'ร่าง Mega: จำคู่ตรงข้าม Gen 4 Cefepime = Pseudomonas (ไม่ MRSA) · Gen 5 Ceftaroline = MRSA (ไม่ Pseudomonas)',
      tagTeams: [], rivals: []
    },
    {
      id: 'mero-imi', num: '08', name: 'Meropenem / Imipenem', nickname: 'นักรบออร่าต้าน ESBL',
      pkmRef: 'Lucario', pkmJa: 'ルカリオ', group: 'cellwall', mech: 'Carbapenem (Anti-Pseudo)',
      evoChain: 'carbapenem', evoStage: 1, evoLabel: 'Broad Carbapenem',
      accent: '#3b82f6', secondary: '#fde047',
      partner: 'Cilastatin (กันเอนไซม์ไต DHP-1 ให้ Imipenem)',
      emblems: [
        { type: 'hourglass', x: 142, y: 44, title: 'Extended Infusion 3–4 ชม.', desc: 'Meropenem แบบหยดช้า 3–4 ชม. เพิ่มเวลา %fT>MIC ให้ฆ่าเชื้อดื้อยาแรงขึ้น (เหมือนนาฬิกาทรายของ Ida!)' },
        { type: 'lightning', x: 36, y: 44, title: 'Imipenem เสี่ยงชัก (CNS)', desc: 'Imipenem ลด Seizure threshold สูงกว่า Meropenem จึงเลี่ยงใช้ในโรคทางสมอง/Meningitis' },
        { type: 'kidney', x: 142, y: 100, title: 'คู่หู Cilastatin กันไต', desc: 'Imipenem ต้องให้คู่ Cilastatin เพื่อยับยั้ง Renal DHP-1 ไม่ให้ยาถูกทำลายและเกิดพิษต่อไต' }
      ],
      kills: ['ESBL-producing Enterobacterales (ยาหลัก!)', 'Pseudomonas aeruginosa', 'Anaerobes & Gram+ ทั่วไป', 'Febrile Neutropenia / Nocardia CNS (Imipenem)'],
      traps: ['ไม่คลุม MRSA, VRE, Stenotrophomonas maltophilia, CRAB/CRE'],
      pk: 'IV · ปรับโดสตามไต · Meropenem เข้า CNS ปลอดภัยกว่า Imipenem',
      pearls: 'Lucario กิมมิคเหมือน Ida เป๊ะ: นาฬิกาทราย (Extended infusion 3–4 ชม.) + สายฟ้าชัก (Imipenem) + โล่ Cilastatin',
      tagTeams: ['fn-duo', 'nocardia-duo'], rivals: []
    },
    {
      id: 'erta', num: '09', name: 'Ertapenem', nickname: 'คาร์บาพีเนมสายชิลวันละครั้ง',
      pkmRef: 'Snorlax', pkmJa: 'カビゴン', group: 'cellwall', mech: 'Carbapenem (No Pseudo)',
      evoChain: 'carbapenem', evoStage: 2, evoLabel: 'q24h Carbapenem',
      accent: '#475569', secondary: '#99f6e4',
      partner: null,
      emblems: [
        { type: 'hourglass', x: 142, y: 46, title: 'ฉีดวันละครั้ง (q24h)', desc: 'ค่าครึ่งชีวิตยาว ฉีดแค่วันละ 1 ครั้ง สะดวกสำหรับ OPAT / รักษา ESBL นอก รพ.' },
        { type: 'kidney', x: 36, y: 52, title: 'ปรับโดสไต (CrCl <30)', desc: 'ขับทางไตเป็นหลัก ต้องลดขนาดเหลือ 500 mg q24h เมื่อ CrCl <30' }
      ],
      kills: ['ESBL-producing E. coli / Klebsiella (ชุมชน/UTI/IAI)', 'Anaerobes & Gram+ ทั่วไป'],
      traps: ['ไม่คลุม Pseudomonas aeruginosa และ Acinetobacter! (ห้ามใช้ใน HAP/VAP หรือ FN!)'],
      pk: 'IV / IM วันละ 1 ครั้ง (q24h) · ขับทางไต',
      pearls: 'Snorlax สายชิล ฉีดวันละครั้งพอ — แต่ขี้เกียจวิ่งตาม Pseudomonas กับ Acinetobacter!',
      tagTeams: [], rivals: []
    },
    {
      id: 'vanco', num: '10', name: 'Vancomycin', nickname: 'จอมพลังทุบ MRSA',
      pkmRef: 'Machamp', pkmJa: 'カイリキー', group: 'cellwall', mech: 'Glycopeptide (D-Ala-D-Ala)',
      evoChain: 'glycopeptide', evoStage: 1, evoLabel: 'Glycopeptide',
      accent: '#64748b', secondary: '#fb7185',
      partner: null,
      emblems: [
        { type: 'redskin', x: 36, y: 44, title: 'Red Man Syndrome', desc: 'ฉีด IV เร็วเกินไปกระตุ้น Mast cell หลั่ง Histamine (ไม่ใช่ IgE allergy!) → แก้โดยหยดช้าลง ≥1–2 ชม. + antihistamine' },
        { type: 'ear', x: 144, y: 44, title: 'Ototoxicity', desc: 'พิษต่อหูชั้นใน โดยเฉพาะเมื่อใช้ร่วมกับ Aminoglycosides หรือระดับยาสูง' },
        { type: 'kidney', x: 142, y: 102, title: 'Nephrotoxicity + TDM', desc: 'พิษต่อไต (ยิ่งสูงเมื่อคู่ Piperacillin-Tazobactam) ต้องเจาะวัดระดับยา AUC/MIC หรือ Trough' }
      ],
      kills: ['MRSA (ยาหลัก IV!)', 'Strep / Enterococcus ที่ดื้อ Penicillin', 'C. difficile (ต้องแบบกิน PO เท่านั้น เพราะไม่ดูดซึมเข้ากระแสเลือด!)'],
      traps: ['ไม่คลุม Gram-negative เลย (โมเลกุลใหญ่ผ่าน outer membrane ไม่ได้)', 'ไม่คลุม VRE (เปลี่ยนเป็น D-Ala-D-Lac)'],
      pk: 'IV สำหรับ systemic MRSA · PO ใช้เฉพาะ C. difficile เท่านั้น · ขับทางไต',
      pearls: 'จำ 3 อวัยวะเรืองแสงของ Machamp: ผิวแดงไอร้อน (Red Man) + หู (Oto) + ไต (Nephro)',
      tagTeams: ['fn-duo'], rivals: []
    },

    // ================= 3.2 PROTEIN SYNTHESIS INHIBITORS =================
    {
      id: 'ag', num: '11', name: 'Amikacin / Gentamicin', nickname: 'สายฟ้าฟาด 30S ฆ่าเฉียบพลัน',
      pkmRef: 'Electabuzz', pkmJa: 'エレブー', group: 'protein', mech: '30S Inhibitor (Bactericidal)',
      evoChain: 'protein30', evoStage: 1, evoLabel: 'Aminoglycoside',
      accent: '#eab308', secondary: '#fef08a',
      partner: null,
      emblems: [
        { type: 'ear', x: 142, y: 44, title: 'Ototoxicity (ถาวรได้)', desc: 'ทำลายทั้ง Cochlea (หูตึง) และ Vestibular (เวียนหัวทรงตัวไม่ได้) อาจไม่หายขาด' },
        { type: 'kidney', x: 36, y: 46, title: 'Nephrotoxicity (ATN)', desc: 'ทำลาย Proximal tubule (มักฟื้นได้) นิยมให้แบบ Extended-interval (วันละครั้ง) เพื่อลดพิษไต' },
        { type: 'muscle', x: 142, y: 102, title: 'NMJ Blockade (ห้ามใน MG)', desc: 'ยับยั้งการหลั่ง ACh ที่ปลายประสาท ทำให้อาการ Myasthenia gravis กำเริบหนัก!' }
      ],
      kills: ['Aerobic Gram-negative แรงมาก (รวม Pseudomonas)', 'Synergy กับ Beta-lactam ใน Enterococcal endocarditis'],
      traps: ['ไม่คลุม Anaerobes เลย! (ต้องใช้ O₂ ขนส่งเข้าเซลล์แบคทีเรีย)', 'ไม่ใช้เดี่ยวใน Gram+'],
      pk: 'Concentration-dependent killing + Post-antibiotic effect · ขับทางไต + TDM',
      pearls: 'Electabuzz: พิษ 3 จุดเรืองแสง — หู + ไต + กล้ามเนื้อ (MG) และต้องมี O₂ ถึงจะเข้าเซลล์ได้ (ฆ่า Anaerobe ไม่ได้!)',
      tagTeams: [], rivals: []
    },
    {
      id: 'tetra', num: '12', name: 'Doxycycline / Tigecycline', nickname: 'จิ้งจอกทะเลทรายต้าน Rickettsia',
      pkmRef: 'Vulpix', pkmJa: 'ロコン', group: 'protein', mech: '30S Inhibitor',
      evoChain: 'protein30', evoStage: 2, evoLabel: 'Tetracycline',
      accent: '#f97316', secondary: '#fed7aa',
      partner: null,
      emblems: [
        { type: 'tooth', x: 36, y: 44, title: 'ฟันเปลี่ยนสี / ยับยั้งกระดูก', desc: 'จับกับ Ca²⁺ ในฟันและกระดูก → ห้ามใช้ในเด็กเล็ก (<8 ปี) และหญิงตั้งครรภ์!' },
        { type: 'sun', x: 144, y: 44, title: 'Photosensitivity', desc: 'แพ้แสงแดดง่ายมาก ต้องหลบแดด/ทากันแดด + ระวัง Pill esophagitis (ดื่มน้ำตามเยอะ ๆ ห้ามนอนทันที)' },
        { type: 'nomilk', x: 142, y: 102, title: 'ห้ามนม / Ca²⁺ Fe²⁺ Al³⁺', desc: 'จับตัวเป็น Chelation กับแร่ธาตุ 2+, 3+ ในนม/ยาลดกรด/ธาตุเหล็ก ทำให้ยาไม่ดูดซึม' }
      ],
      kills: ['Rickettsia (Scrub typhus, Murine typhus — Doxycycline = DOC!)', 'Leptospirosis (mild)', 'Atypical pneumonia (Mycoplasma, Chlamydia)', 'Tigecycline: เชื้อดื้อยา MDR/CRAB บางเคส'],
      traps: ['Tigecycline ห้ามใช้ใน UTI และ Bacteremia (ระดับยาในปัสสาวะและเลือดต่ำ!)', 'ไม่คลุม Pseudomonas'],
      pk: 'Doxycycline ขับทางอุจจาระ ไม่ต้องปรับโดสไต!',
      pearls: 'Vulpix 3 ไอคอนเด่น: ฟันเปลี่ยนสี + พระอาทิตย์ (แพ้แสง) + ห้ามนม/แร่ธาตุ · จำ Doxy = Scrub typhus & ไม่ต้องปรับไต',
      tagTeams: [], rivals: ['milk-chelation']
    },
    {
      id: 'macro', num: '13', name: 'Azithromycin / Clarithromycin', nickname: 'เสียงเพลง 50S คุม Atypical',
      pkmRef: 'Jigglypuff', pkmJa: 'プリン', group: 'protein', mech: '50S Inhibitor (Macrolide)',
      evoChain: 'protein50', evoStage: 1, evoLabel: 'Macrolide',
      accent: '#f472b6', secondary: '#fbcfe8',
      partner: null,
      emblems: [
        { type: 'heart', x: 142, y: 44, title: 'QT Prolongation', desc: 'ยืดช่วง QT เสี่ยง Torsades de pointes โดยเฉพาะเมื่อใช้คู่ยาอื่นที่ยืด QT' },
        { type: 'gut', x: 36, y: 50, title: 'ป่วน GI (Motilin agonist)', desc: 'กระตุ้น Motilin receptor (เด่นสุดใน Erythromycin) ทำให้คลื่นไส้ ปวดท้อง ท้องเสีย' },
        { type: 'liver', x: 142, y: 102, title: 'ยับยั้ง CYP450', desc: 'Erythromycin & Clarithromycin ยับยั้ง CYP แรง (ตีกับ Statin/Warfarin) ยกเว้น Azithromycin ที่เบากว่า!' }
      ],
      kills: ['Atypical pneumonia (Mycoplasma, Legionella, Chlamydia)', 'Pertussis (ไอกรน)', 'MAC (Clarithro/Azithro) · Enteric fever บางกรณี'],
      traps: ['ดื้อต่อ S. pneumoniae สูงขึ้น ไม่นิยมใช้เดี่ยวใน CAP รุนแรง'],
      pk: 'Azithromycin ค่าครึ่งชีวิตยาว กินสั้น 3–5 วัน · ขับทางน้ำดี/ตับ',
      pearls: 'Jigglypuff: คลื่นหัวใจ QT ยืด + ป่วนท้อง GI + CYP (จำว่า Azithromycin ปลอดภัยเรื่อง CYP สุดในกลุ่ม)',
      tagTeams: [], rivals: []
    },
    {
      id: 'clinda', num: '14', name: 'Clindamycin', nickname: 'เงา 50S เหนือกระบังลม',
      pkmRef: 'Gengar', pkmJa: 'ゲンガー', group: 'protein', mech: '50S Inhibitor (Lincosamide)',
      evoChain: 'protein50', evoStage: 2, evoLabel: 'Lincosamide',
      accent: '#8b5cf6', secondary: '#c4b5fd',
      partner: null,
      emblems: [
        { type: 'gut', x: 142, y: 46, title: 'เสี่ยง C. difficile Colitis สูง!', desc: 'ตัวกระตุ้น Pseudomembranous colitis (C. diff) คลาสสิกออกสอบบ่อยมาก!' }
      ],
      kills: ['Gram+ (รวม CA-MRSA บางส่วน + ลด Toxin ใน Necrotizing fasciitis/TSS)', 'Anaerobes เหนือกระบังลม (Aspiration pneumonia, Lung abscess)'],
      traps: ['ไม่คลุม C. difficile! (แถมเป็นตัวกระตุ้นให้เกิด C. diff ด้วย)', 'ไม่คลุม Gram-negative aerobic และ Enterococci'],
      pk: 'ดูดซึม PO ดี · ขับทางตับ ไม่ต้องปรับโดสไต',
      pearls: 'Gengar เงาเจ้าเล่ห์: ฆ่า Anaerobe เหนือกระบังลม + หยุด Toxin ได้ แต่ไม่ฆ่า C. diff แถมเรียก C. diff มาแทน!',
      tagTeams: [], rivals: []
    },
    {
      id: 'linezolid', num: '15', name: 'Linezolid', nickname: 'เป็ดมึน 50S พิชิต VRE & MRSA',
      pkmRef: 'Psyduck', pkmJa: 'コダック', group: 'protein', mech: '50S Inhibitor (Oxazolidinone)',
      evoChain: 'protein50', evoStage: 3, evoLabel: 'Oxazolidinone',
      accent: '#facc15', secondary: '#fef08a',
      partner: null,
      emblems: [
        { type: 'eye', x: 36, y: 44, title: 'Optic Neuropathy (ตาพร่า/ตาบอดสี)', desc: 'ใช้เกิน 2–4 สัปดาห์เสี่ยงพิษต่อเส้นประสาทตาและชาปลายมือเท้า (Mitochondrial toxicity)' },
        { type: 'marrow', x: 144, y: 44, title: 'กดไขกระดูก (เกล็ดเลือดต่ำ)', desc: 'Myelosuppression เด่นสุดคือ Thrombocytopenia ต้องเช็ค CBC ทุกสัปดาห์เมื่อใช้นาน' },
        { type: 'lightning', x: 142, y: 102, title: 'MAO-i → Serotonin Syndrome', desc: 'มีฤทธิ์ยับยั้ง MAO อ่อน ๆ ห้ามใช้คู่ SSRI / SNRI เสี่ยง Serotonin syndrome!' }
      ],
      kills: ['MRSA (รวม MRSA pneumonia เพราะเข้าปอดดี)', 'VRE (Vancomycin-resistant Enterococci)', 'Nocardia (ยารอง/ดื้อยา)'],
      traps: ['ไม่คลุม Gram-negative', 'ห้ามใช้ร่วมกับ SSRI (คู่ปรับ Serotonin syndrome!)'],
      pk: 'Bioavailability PO ~100% (สลับ IV→PO ได้ทันที) · ไม่ต้องปรับโดสไต',
      pearls: 'Psyduck ปวดหัวตาพร่า: จำ 3 จุด — ตา/ปลายประสาท + กดไขกระดูก (PLT ต่ำ) + ห้ามคู่ SSRI',
      tagTeams: [], rivals: ['linezolid-ssri']
    },

    // ================= 3.3 DNA/RNA, ANTI-FOLATE, POLYMYXINS & TB =================
    {
      id: 'fq', num: '16', name: 'Cipro / Levo / Moxifloxacin', nickname: 'นินจาตัดสาย DNA Gyrase',
      pkmRef: 'Greninja', pkmJa: 'ゲッコウガ', group: 'dna_folate', mech: 'DNA Gyrase / Topo IV',
      evoChain: 'dna', evoStage: 1, evoLabel: 'Fluoroquinolone',
      accent: '#2563eb', secondary: '#93c5fd',
      partner: null,
      emblems: [
        { type: 'tendon', x: 142, y: 44, title: 'เอ็นร้อยหวายฉีก (ห้ามเด็ก ≤18)', desc: 'Tendinitis / Tendon rupture (เสี่ยงเพิ่มเมื่อใช้ร่วม Steroid) และทำลายกระดูกอ่อน → ห้ามเด็ก ≤18 ปี & หญิงตั้งครรภ์' },
        { type: 'heart', x: 36, y: 46, title: 'QT Prolongation', desc: 'ยืดช่วง QT และระวัง Aortic aneurysm rupture ในผู้สูงอายุ' },
        { type: 'nomilk', x: 142, y: 102, title: 'ห้ามนม / แร่ธาตุ 2+, 3+', desc: 'ถูก Chelate โดย Ca²⁺, Mg²⁺, Al³⁺, Fe²⁺ ในนม/ยาลดกรด ทำให้ยาดูดซึมลดลง' }
      ],
      kills: ['Cipro / Levo: Gram-negative แรง + Pseudomonas (ยากินตัวเดียวที่คลุม Pseudo!)', 'Levo / Moxi: Respiratory FQ (คลุม S. pneumoniae + Atypical)', 'Moxifloxacin: คลุม Anaerobes เพิ่ม'],
      traps: ['Moxifloxacin ไม่คลุม Pseudomonas และไม่ใช้ใน UTI! (ขับทางตับ ไม่ลงปัสสาวะ)'],
      pk: 'Bioavailability PO สูง · Cipro/Levo ปรับโดสไต · Moxi ไม่ปรับไต',
      pearls: 'Greninja นินจาข้อเท้าเจ็บ: แยกให้ขาด Cipro/Levo คลุม Pseudo vs Moxifloxacin คลุม Anaerobe แต่ไม่คลุม Pseudo/ไม่ใช้ UTI',
      tagTeams: [], rivals: ['milk-chelation']
    },
    {
      id: 'metro', num: '17', name: 'Metronidazole', nickname: 'รากพิษต้าน Anaerobes & Protozoa',
      pkmRef: 'Bulbasaur', pkmJa: 'フシギダネ', group: 'dna_folate', mech: 'DNA Free Radical Damage',
      evoChain: 'dna', evoStage: 2, evoLabel: 'Nitroimidazole',
      accent: '#34d399', secondary: '#a7f3d0',
      partner: null,
      emblems: [
        { type: 'noalc', x: 142, y: 44, title: 'ห้ามแอลกอฮอล์ (Disulfiram-like)', desc: 'ดื่มเหล้าขณะกินยาจะหน้าแดง คลื่นไส้อาเจียน ใจสั่นรุนแรง (ยับยั้ง Aldehyde dehydrogenase)' },
        { type: 'nerve', x: 36, y: 48, title: 'รสโลหะ + ชาปลายประสาท', desc: 'Metallic taste ในปาก และ Peripheral neuropathy / Cerebellar toxicity เมื่อใช้นาน' }
      ],
      kills: ['Anaerobes ใต้กระบังลม (Bacteroides fragilis)', 'C. difficile (ทางเลือกรองตามสไลด์บางเคส)', 'Protozoa: Giardia, Entamoeba histolytica, Trichomonas'],
      traps: ['กับดักออกสอบ: ไม่คลุม Actinomyces! (ต้องใช้ Penicillin/Amoxi)', 'ไม่คลุม Aerobic bacteria เลย'],
      pk: 'PO/IV เข้า CNS และฝีหนองได้ดีมาก · ขับทางตับ',
      pearls: 'Bulbasaur: จำสูตร GET GAP (Giardia, Entamoeba, Trichomonas, Gardnerella, Anaerobes, H. Pylori) + ห้ามเหล้า + ไม่ฆ่า Actinomyces!',
      tagTeams: [], rivals: ['metro-alc', 'metro-actino']
    },
    {
      id: 'tmpsmx', num: '18', name: 'TMP-SMX (Co-trimoxazole)', nickname: 'คู่หูสายฟ้าบล็อก Folate 2 ขั้น',
      pkmRef: 'Pikachu & Raichu', pkmJa: 'ピカチュウ', group: 'dna_folate', mech: 'Folate Pathway (DHPS + DHFR)',
      evoChain: 'folate', evoStage: 1, evoLabel: 'Synergistic Duo',
      accent: '#facc15', secondary: '#fb923c',
      partner: 'Trimethoprim + Sulfamethoxazole (คู่หู 2 ขั้น)',
      emblems: [
        { type: 'redskin', x: 142, y: 44, title: 'ผื่นรุนแรง SJS / TEN', desc: 'แพ้ยาซัลฟาอาจรุนแรงถึงขั้น Stevens-Johnson syndrome / TEN' },
        { type: 'blood', x: 36, y: 46, title: 'G6PD แตก + K⁺ สูง (HyperK)', desc: 'กระตุ้นเม็ดเลือดแดงแตกใน G6PD deficiency + TMP บล็อก ENaC ที่ไตทำให้ K⁺ สูงและ Cr หลอกสูง' }
      ],
      kills: ['Nocardia (ยาหลัก!)', 'Stenotrophomonas maltophilia (ยาหลัก!)', 'Pneumocystis jirovecii (PCP) & Toxoplasmosis', 'CA-MRSA (ผิวหนัง) & UTI'],
      traps: ['ไม่คลุม Pseudomonas และ Anaerobes', 'ระวังใน G6PD, หญิงตั้งครรภ์ (ไตรมาส 1 & ใกล้คลอด Kernicterus)'],
      pk: 'PO/IV เข้า CNS ได้ดี · ปรับโดสตามไต',
      pearls: 'คู่หู Pikachu & Raichu: บล็อก Folate 2 ขั้น — ยาหลักของ Nocardia, S. maltophilia, PCP และระวัง SJS + G6PD + K⁺ สูง',
      tagTeams: ['nocardia-duo'], rivals: []
    },
    {
      id: 'colistin', num: '19', name: 'Colistin / Polymyxin B', nickname: 'ไพ่ตายสลายเยื่อหุ้มเชื้อดื้อหนัก',
      pkmRef: 'Mewtwo', pkmJa: 'ミュウツー', group: 'dna_folate', mech: 'Cell Membrane Detergent',
      evoChain: 'polymyxin', evoStage: 1, evoLabel: 'Last-Resort',
      accent: '#c084fc', secondary: '#e9d5ff',
      partner: null,
      emblems: [
        { type: 'kidney', x: 142, y: 44, title: 'Nephrotoxicity สูงมาก', desc: 'พิษต่อไตสูงเป็นอันดับต้น ๆ (Colistin สูงกว่า Polymyxin B) ต้องคุมระดับไตใกล้ชิด' },
        { type: 'nerve', x: 36, y: 48, title: 'Neurotoxicity', desc: 'ชาปาก ชาปลายมือเท้า เวียนหัว หรือกดการหายใจจาก NMJ blockade' }
      ],
      kills: ['CRAB (Carbapenem-resistant A. baumannii)', 'CRE (Carbapenem-resistant Enterobacterales)', 'MDR Pseudomonas'],
      traps: ['ไม่คลุม Gram-positive และ Anaerobes', 'Proteus, Providencia, Morganella, Serratia ดื้อโดยธรรมชาติ!'],
      pk: 'Colistin ให้เป็น prodrug (CMS) ขับทางไต · Polymyxin B ไม่ต้องปรับไต (ไม่ใช้ใน UTI)',
      pearls: 'Mewtwo ไพ่ตายบอสใหญ่ — เก็บไว้ใช้กับ CRAB/CRE เท่านั้นเพราะพิษไต + พิษประสาทแรงมาก',
      tagTeams: ['crab-duo'], rivals: []
    },

    // ================= TB SQUAD (2IRZE / 4IR — SQUIRTLE SQUAD) =================
    {
      id: 'tb-inh', num: '20', name: 'Isoniazid (INH)', nickname: 'หัวหน้าทีม TB Squad (I)',
      pkmRef: 'Squirtle Squad #1', pkmJa: 'ゼニガメ I', group: 'tb', mech: 'Mycolic Acid Synthesis',
      evoChain: 'tb', evoStage: 1, evoLabel: 'TB: I',
      accent: '#38bdf8', secondary: '#fde047',
      partner: 'Vitamin B6 (Pyridoxine)',
      emblems: [
        { type: 'vitb6', x: 142, y: 44, title: 'คู่หู Vitamin B6', desc: 'INH ทำให้ขาด Vit B6 → ต้องให้ Vit B6 คู่เสมอเพื่อป้องกันชักและชาปลายประสาท!' },
        { type: 'liver', x: 36, y: 48, title: 'Hepatotoxicity + ยับยั้ง CYP', desc: 'ตับอักเสบ (เฝ้าระวัง LFT) และ INH ยับยั้ง CYP450 (ตรงข้ามกับ Rifampicin)' }
      ],
      kills: ['Mycobacterium tuberculosis (Active & Latent TB — ยาหลักตัวสำคัญ!)'],
      traps: ['ห้ามลืม Vit B6 ในคนท้อง, DM, HIV, ดื่มสุรา, ทุพโภชนาการ'],
      pk: 'PO · ตับเมตาบอไลซ์ผ่าน Acetylation (Fast vs Slow acetylator)',
      pearls: 'Squirtle Squad ตัวที่ 1 (I): จำ INH = ขวด Vit B6 กันชัก/ชา + ตับอักเสบ + SLE-like (Drug-induced lupus)',
      tagTeams: [], rivals: []
    },
    {
      id: 'tb-rif', num: '21', name: 'Rifampicin (RIF)', nickname: 'สายสีส้มเร่งเอนไซม์ (R)',
      pkmRef: 'Squirtle Squad #2', pkmJa: 'ゼニガメ R', group: 'tb', mech: 'RNA Polymerase Inhibitor',
      evoChain: 'tb', evoStage: 2, evoLabel: 'TB: R',
      accent: '#f97316', secondary: '#7dd3fc',
      partner: null,
      emblems: [
        { type: 'orangedrop', x: 142, y: 44, title: 'สารคัดหลั่งสีส้ม + เร่ง CYP แรง!', desc: 'ปัสสาวะ น้ำตา เหงื่อ เปลี่ยนเป็นสีส้มแดง (ไม่อันตราย แต่เตือนคนไข้!) และเร่งเอนไซม์ CYP ทำให้ระดับยาคุม/Warfarin/ARV ตกฮวบ!' },
        { type: 'liver', x: 36, y: 48, title: 'Hepatotoxicity', desc: 'ตับอักเสบ (โดยเฉพาะ Cholestatic pattern)' }
      ],
      kills: ['Mycobacterium tuberculosis (สูตร 2IRZE/4IR)', 'Meningococcal prophylaxis', 'Biofilm (ร่วมกับยาอื่นใน Prosthetic Staph)'],
      traps: ['ห้ามใช้เดี่ยวใน TB (ดื้อยาเร็วมาก)', 'เช็ค Drug interaction ทุกครั้งเพราะเป็น Potent CYP inducer!'],
      pk: 'PO กินตอนท้องว่าง · ขับทางน้ำดี ไม่ต้องปรับโดสไต',
      pearls: 'Squirtle Squad ตัวที่ 2 (R): น้ำตาสีส้ม + เร่ง CYP ทำยาอื่นระดับตก',
      tagTeams: [], rivals: []
    },
    {
      id: 'tb-pza', num: '22', name: 'Pyrazinamide (PZA)', nickname: 'สายกรดยูริก 2 เดือนแรก (Z)',
      pkmRef: 'Squirtle Squad #3', pkmJa: 'ゼニガメ Z', group: 'tb', mech: 'Acidic pH Bactericidal',
      evoChain: 'tb', evoStage: 3, evoLabel: 'TB: Z',
      accent: '#0ea5e9', secondary: '#fdba74',
      partner: null,
      emblems: [
        { type: 'tendon', x: 142, y: 44, title: 'กรดยูริกสูง / Gout กำเริบ', desc: 'ยับยั้งการขับกรดยูริกที่ไต ทำให้ปวดข้อ/นิ้วเท้าบวมแบบเก๊าท์ได้' },
        { type: 'liver', x: 36, y: 48, title: 'Hepatotoxicity แรงสุดในสูตร!', desc: 'เป็นตัวที่ทำให้เกิดตับอักเสบได้บ่อยสุดในสูตร IRZE' }
      ],
      kills: ['M. tuberculosis ในภาวะกรด (ใน macrophage) — ใช้เฉพาะ 2 เดือนแรก (2IRZE)'],
      traps: ['ปรับความถี่เป็น 3 ครั้ง/สัปดาห์เมื่อไตเสื่อมหนัก (CrCl <30)'],
      pk: 'PO · ขับทางไต',
      pearls: 'Squirtle Squad ตัวที่ 3 (Z): นิ้วเท้าบวมเก๊าท์ (Hyperuricemia) + ตับอักเสบเด่น',
      tagTeams: [], rivals: []
    },
    {
      id: 'tb-emb', num: '23', name: 'Ethambutol (EMB)', nickname: 'สายแว่นตาแดง-เขียว (E)',
      pkmRef: 'Squirtle Squad #4', pkmJa: 'ゼニガメ E', group: 'tb', mech: 'Arabinosyltransferase',
      evoChain: 'tb', evoStage: 4, evoLabel: 'TB: E',
      accent: '#2dd4bf', secondary: '#93c5fd',
      partner: null,
      emblems: [
        { type: 'eye', x: 142, y: 44, title: 'Optic Neuropathy (ตาบอดสีแดง-เขียว)', desc: 'Retrobulbar optic neuritis — มองสีแดง-เขียวเพี้ยน ตาพร่า (ตรวจสายตาก่อนและระหว่างกินยา!)' },
        { type: 'kidney', x: 36, y: 48, title: 'ปรับโดสตามไต', desc: 'ขับทางไตเป็นหลัก ต้องปรับเป็น 3 ครั้ง/สัปดาห์เมื่อไตเสื่อม (CrCl <30)' }
      ],
      kills: ['M. tuberculosis (2 เดือนแรกของสูตร 2IRZE) & MAC'],
      traps: ['E = Eye! ออกสอบแยกสีแดง-เขียวบ่อยมาก (ต่างจากตัวอื่นที่เด่นตับ EMB ไม่เด่นพิษตับ)'],
      pk: 'PO · ขับทางไต',
      pearls: 'Squirtle Squad ตัวที่ 4 (E): E = Eye (ตาบอดสีแดง-เขียว) + ปรับโดสไต (ไม่ค่อยพิษตับ)',
      tagTeams: [], rivals: []
    }
  ];

  // ================= 4.1 DISNEY VILLAIN BOSSES (Geometric Bauhaus Overlap) =================
  const BOSSES = [
    {
      id: 'maleficent', name: 'Maleficent', bug: 'CRAB / MDR-GN (A. baumannii ดื้อ Carbapenem)',
      title: 'ราชินีปีกมืดแห่ง ICU', accent: '#a855f7', secondary: '#4ade80',
      scenario: 'ผู้ป่วย ICU ใส่ท่อช่วยหายใจเป็น VAP ผลเพาะเชื้อขึ้น Carbapenem-resistant Acinetobacter baumannii (CRAB)',
      counters: ['amoxi', 'colistin'],
      counterLabel: 'High-dose Ampicillin-Sulbactam + Colistin',
      trapIds: ['erta', 'ceph3'],
      trapReason: 'Ertapenem และ Ceftriaxone ไม่คลุม Acinetobacter (CRAB ดื้อ Carbapenem แล้ว ต้องใช้ High-dose Sulbactam + Colistin!)'
    },
    {
      id: 'ursula', name: 'Ursula', bug: 'Pseudomonas aeruginosa',
      title: 'แม่มดหนวดดื้อยาหลายทาง', accent: '#c084fc', secondary: '#2dd4bf',
      scenario: 'ผู้ป่วยนอน รพ. นาน มีไข้สูง ปอดอักเสบ ผลย้อมพบ Gram-negative rods สงสัย Pseudomonas aeruginosa',
      counters: ['ceph3', 'mero-imi', 'fq', 'ceph45'],
      counterLabel: 'Ceftazidime / Cefepime / Meropenem / Ciprofloxacin',
      trapIds: ['erta', 'ceph1', 'tetra'],
      trapReason: 'Ertapenem (Snorlax), Cefazolin (Gen 1) และ Doxycycline ไม่คลุม Pseudomonas!'
    },
    {
      id: 'evilqueen', name: 'Evil Queen', bug: 'MRSA (Methicillin-resistant S. aureus)',
      title: 'ราชินีเกราะ PBP2a', accent: '#e11d48', secondary: '#fde047',
      scenario: 'ผู้ป่วยติดเชื้อในกระแสเลือดจากสายสวนหลอดเลือด (CRBSI) ผลเพาะเชื้อขึ้น MRSA',
      counters: ['vanco', 'linezolid', 'ceph45'],
      counterLabel: 'Vancomycin (IV) / Linezolid / Ceftaroline',
      trapIds: ['cloxa', 'ceph1', 'mero-imi'],
      trapReason: 'Cloxacillin, Cefazolin และ Meropenem แพ้เกราะ PBP2a ของ MRSA ทั้งหมด!'
    },
    {
      id: 'hades', name: 'Hades', bug: 'ESBL / CRE (Enterobacterales ดื้อยา)',
      title: 'เจ้าแห่งไฟเอนไซม์ทำลาย Beta-lactam', accent: '#38bdf8', secondary: '#f97316',
      scenario: 'ผู้ป่วยติดเชื้อในกระแสเลือดจากทางเดินปัสสาวะ ผลเพาะเชื้อขึ้น ESBL-producing E. coli',
      counters: ['mero-imi', 'erta'],
      counterLabel: 'Meropenem / Imipenem / Ertapenem (สำหรับ ESBL)',
      trapIds: ['ceph3', 'amoxi'],
      trapReason: 'ESBL ทำลาย Ceftriaxone และ Penicillins ทั่วไปได้หมด ต้องใช้ Carbapenem!'
    },
    {
      id: 'facilier', name: 'Dr. Facilier', bug: 'Actinomyces / S. maltophilia (ตัวลวงข้อสอบ)',
      title: 'จอมมายากลสายดักข้อสอบ', accent: '#f43f5e', secondary: '#a78bfa',
      scenario: 'ผู้ป่วยมีก้อนฝีที่ขากรรไกรมี Sulfur granules (Actinomyces) หรือปอดอักเสบในผู้ป่วยภูมิคุ้มกันต่ำจาก S. maltophilia',
      counters: ['pen-gv', 'tmpsmx'],
      counterLabel: 'Penicillin G/Amoxi (Actinomyces) · TMP-SMX (S. maltophilia)',
      trapIds: ['metro', 'mero-imi'],
      trapReason: 'กับดักคลาสสิก! Actinomyces ไม่ตอบสนองต่อ Metronidazole และ S. maltophilia ดื้อ Carbapenem โดยธรรมชาติ (ต้องใช้ TMP-SMX)!'
    }
  ];

  // ================= 4.2 TAG-TEAM COMBOS =================
  const TAG_TEAMS = [
    {
      id: 'fn-duo',
      title: 'High-Risk Febrile Neutropenia + สาย C-line บวมแดง',
      drugs: ['mero-imi', 'vanco'],
      drugNames: 'Meropenem + Vancomycin',
      bossId: 'ursula',
      why: 'Meropenem คลุม Gram- / Pseudomonas / ESBL ส่วน Vancomycin เสริมคลุม MRSA จากสายสวนหลอดเลือด (C-line)'
    },
    {
      id: 'crab-duo',
      title: 'พิชิต CRAB (A. baumannii ดื้อ Carbapenem)',
      drugs: ['amoxi', 'colistin'],
      drugNames: 'High-dose Ampicillin-Sulbactam + Colistin',
      bossId: 'maleficent',
      why: 'Sulbactam ขนาดสูงมีฤทธิ์จับ PBP ของ A. baumannii โดยตรง ผสานพลังกับ Colistin สลายเยื่อหุ้มเซลล์'
    },
    {
      id: 'mbl-duo',
      title: 'พิชิตเชื้อ MBL / S. maltophilia ดื้อยาหนัก',
      drugs: ['ceph3', 'tmpsmx'],
      drugNames: 'Ceftazidime-Avibactam + Aztreonam (หรือ TMP-SMX)',
      bossId: 'hades',
      why: 'Aztreonam ทนเอนไซม์ MBL ส่วน Avibactam ช่วยกัน ESBL/AmpC ที่มักพบร่วมกัน (ตามแนวทาง IDSA)'
    },
    {
      id: 'nocardia-duo',
      title: 'พิชิต Nocardia ลามเข้าสมอง (CNS Nocardiosis)',
      drugs: ['tmpsmx', 'mero-imi'],
      drugNames: 'TMP-SMX + Imipenem',
      bossId: 'facilier',
      why: 'TMP-SMX เป็นยาหลักเข้า CNS ดี เสริมด้วย Imipenem ในเคสรุนแรง/ลามเข้าสมอง'
    }
  ];

  // ================= 4.3 RIVALS (ห้ามใช้คู่กัน / กับดัก) =================
  const RIVALS = [
    {
      id: 'linezolid-ssri',
      drugId: 'linezolid',
      leftLabel: 'Linezolid',
      rightLabel: 'SSRI / SNRI',
      type: 'Drug-Drug Interaction',
      danger: 'Serotonin Syndrome',
      why: 'Linezolid มีฤทธิ์ยับยั้ง MAO อ่อน ๆ เมื่อใช้คู่ SSRI จะเกิดไข้สูง สั่น กระสับกระส่าย Clonus (Serotonin syndrome)'
    },
    {
      id: 'milk-chelation',
      drugId: 'tetra',
      leftLabel: 'Tetracyclines / Fluoroquinolones',
      rightLabel: 'นม · Ca²⁺ · Fe²⁺ · Al³⁺',
      type: 'Drug-Food / Ion Chelation',
      danger: 'ลดการดูดซึมยาอย่างรุนแรง',
      why: 'เกิด Chelation กับไอออนบวก 2+, 3+ ในนม ยาลดกรด และธาตุเหล็ก ต้องเว้นห่างกันอย่างน้อย 2–4 ชม.'
    },
    {
      id: 'metro-alc',
      drugId: 'metro',
      leftLabel: 'Metronidazole',
      rightLabel: 'แอลกอฮอล์',
      type: 'Drug-Alcohol Interaction',
      danger: 'Disulfiram-like Reaction',
      why: 'หน้าแดง คลื่นไส้อาเจียนรุนแรง ใจสั่น ความดันตก ห้ามดื่มแอลกอฮอล์ระหว่างกินยาและหลังหยุดยา 48–72 ชม.'
    },
    {
      id: 'metro-actino',
      drugId: 'metro',
      leftLabel: 'Metronidazole',
      rightLabel: 'Actinomyces (กับดัก!)',
      type: 'Exam Trap / Intrinsic Resistance',
      danger: 'ไม่ตอบสนองต่อการรักษา!',
      why: 'แม้ Actinomyces เป็น Anaerobe แต่ดื้อต่อ Metronidazole เสมอ — ต้องใช้ Penicillin G หรือ Amoxicillin!'
    }
  ];

  // Evolution Chains for Evolution Tree View
  const EVO_CHAINS = [
    { id: 'penicillin', title: 'สาย Penicillins (Eevee Branching)', desc: 'แตกสายจาก Pen G/V ไปเป็นเกราะ MSSA และสายขยายสเปกตรัม + BLI', members: ['pen-gv', 'cloxa', 'amoxi'] },
    { id: 'ceph',       title: 'สาย Cephalosporins (Gen 1 → Gen 5)', desc: 'โตเป็นขั้นจาก Gram+ สู่ Gram- / CNS / Pseudomonas และ MRSA', members: ['ceph1', 'ceph2', 'ceph3', 'ceph45'] },
    { id: 'carbapenem', title: 'สาย Carbapenems', desc: 'ต้าน ESBL ตัวท็อป — แยกตัวคลุม Pseudomonas vs q24h ไม่คลุม Pseudo', members: ['mero-imi', 'erta'] },
    { id: 'glycopeptide', title: 'สาย Glycopeptides', desc: 'จอมพลังทุบ MRSA (IV) และ C. difficile (PO)', members: ['vanco'] },
    { id: 'protein30',  title: 'สาย 30S Inhibitors', desc: 'Aminoglycosides (ฆ่าเฉียบพลัน) & Tetracyclines (Rickettsia/Atypical)', members: ['ag', 'tetra'] },
    { id: 'protein50',  title: 'สาย 50S Inhibitors', desc: 'Macrolides · Clindamycin (Anaerobe/C.diff) · Linezolid (VRE/MRSA)', members: ['macro', 'clinda', 'linezolid'] },
    { id: 'dna',        title: 'สาย DNA / RNA', desc: 'Fluoroquinolones & Metronidazole', members: ['fq', 'metro'] },
    { id: 'folate',     title: 'สาย Anti-Folate & Polymyxin', desc: 'TMP-SMX (คู่หู 2 ขั้น) & Colistin (ไพ่ตาย CRAB/CRE)', members: ['tmpsmx', 'colistin'] },
    { id: 'tb',         title: 'ทีม TB Squad (2IRZE / 4IR)', desc: 'Squirtle Squad 4 ตัวสูตรมาตรฐานรักษาวัณโรค', members: ['tb-inh', 'tb-rif', 'tb-pza', 'tb-emb'] }
  ];

  window.PHARMAMON_DATA = {
    SE_EMBLEMS,
    DRUG_GROUPS,
    PHARMAMONS,
    BOSSES,
    TAG_TEAMS,
    RIVALS,
    EVO_CHAINS,
    byId: Object.fromEntries(PHARMAMONS.map(p => [p.id, p])),
    bossById: Object.fromEntries(BOSSES.map(b => [b.id, b]))
  };
})();
