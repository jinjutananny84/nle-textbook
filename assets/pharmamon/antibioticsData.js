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
    vitb6:     { id: 'vitb6',     label: 'คู่หู Vitamin B6',        organ: 'ตัวช่วยเสริม',  color: '#fde047', short: '+ Vit B6' },
    chill:     { id: 'chill',     label: 'ไข้หนาวสั่น (Shake & Bake)', organ: 'ระบบทั่วไป',  color: '#7dd3fc', short: 'Chills/Fever' },
    nouti:     { id: 'nouti',     label: 'ห้ามใช้ใน UTI / CSF น้อย', organ: 'ทางเดินปัสสาวะ', color: '#fb7185', short: 'No UTI/CSF' },
    skin:      { id: 'skin',      label: 'ผิวคล้ำแดง-น้ำตาล',       organ: 'ผิวหนัง',       color: '#a78bfa', short: 'Skin Pigment' },
    cyp:       { id: 'cyp',       label: 'ยับยั้ง CYP3A4 แรง',      organ: 'ตับ',           color: '#fbbf24', short: 'CYP3A4 Inh' },
    preg:      { id: 'preg',      label: 'ห้ามหญิงตั้งครรภ์ / ทารก', organ: 'ครรภ์/ทารก',    color: '#fb7185', short: 'No Preg/Neo' }
  };

  const DRUG_GROUPS = [
    { id: 'all',       label: 'ทั้งหมด (46)',                 color: '#5eead4' },
    { id: 'cellwall',  label: 'Cell Wall & Glycopeptide',     color: '#fb923c' },
    { id: 'protein',   label: 'Protein Synthesis (30S/50S)',  color: '#a78bfa' },
    { id: 'dna_folate',label: 'DNA/RNA · Folate · Polymyxin', color: '#38bdf8' },
    { id: 'abx_extra', label: 'Novel BL/BLI & อื่น ๆ',        color: '#f97316' },
    { id: 'tb',        label: 'TB & Leprosy (Myco)',          color: '#34d399' },
    { id: 'fungal',    label: 'Antifungals (ต้านรา)',         color: '#c084fc' },
    { id: 'viral',     label: 'Antivirals (ต้านไวรัส)',        color: '#38bdf8' },
    { id: 'parasite',  label: 'Antiparasitics (ต้านปรสิต)',    color: '#f59e0b' }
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
    },

    // ================= 3.4 REMAINING ANTIBACTERIALS & NOVEL BL/BLI (#24–#30) =================
    {
      id: 'teico', num: '24', name: 'Teicoplanin', nickname: 'นักชก Glycopeptide (IV/IM)',
      pkmRef: 'Hitmonchan', pkmJa: 'エビワラー', group: 'abx_extra', mech: 'Glycopeptide (D-Ala-D-Ala)',
      evoChain: 'glycopeptide', evoStage: 2, evoLabel: 'Glycopeptide IM/IV',
      accent: '#d97706', secondary: '#fde68a', partner: null,
      emblems: [{ type: 'kidney', x: 142, y: 44, title: 'พิษต่อไต / หู', desc: 'ระวัง Nephrotoxicity และ Ototoxicity คล้าย Vancomycin แต่เกิด Red Man syndrome น้อยกว่าและฉีด IM ได้' }],
      kills: ['MRSA, MRSE, Gram+ รุนแรง'], traps: ['ไม่คลุม Gram-negative และ VRE'],
      pk: 'ฉีดได้ทั้ง IV และ IM · ค่าครึ่งชีวิตยาว ขับทางไต',
      pearls: 'สายต่อยประชิดกลุ่มเดียวกับ Vancomycin แต่ฉีด IM ได้และ Red man น้อยกว่า',
      tagTeams: [], rivals: []
    },
    {
      id: 'fosfo', num: '25', name: 'Fosfomycin', nickname: 'เกราะหนามเจาะผนังเซลล์ระยะต้น',
      pkmRef: 'Sandslash', pkmJa: 'サンドパン', group: 'abx_extra', mech: 'MurA Inhibitor (Early Cell Wall)',
      evoChain: 'abx_other', evoStage: 1, evoLabel: 'UTI Specialist',
      accent: '#eab308', secondary: '#fef08a', partner: null,
      emblems: [{ type: 'shield', x: 142, y: 44, title: 'MurA / กินซองเดียวจบใน Cystitis', desc: 'ยับยั้ง MurA ระยะต้นสุดของการสร้างผนังเซลล์ · กิน 3g ครั้งเดียวใน Uncomplicated UTI (รวม ESBL/VRE UTI)' }],
      kills: ['Uncomplicated Cystitis (E. coli, ESBL, VRE UTI)'], traps: ['ไม่ใช้ใน Pyelonephritis (ระดับยาในเนื้อไตต่ำ)'],
      pk: 'PO ซองเดียว 3g เข้มข้นสูงในปัสสาวะ',
      pearls: 'เจาะผนังเซลล์ระยะต้นสุด (MurA) — กินครั้งเดียวจบใน Cystitis แต่ไม่ใช้ในกรวยไตอักเสบ',
      tagTeams: [], rivals: []
    },
    {
      id: 'chloram', num: '26', name: 'Chloramphenicol', nickname: 'เงาพร่าลอยเข้าสมอง',
      pkmRef: 'Haunter', pkmJa: 'ゴースト', group: 'abx_extra', mech: '50S Peptidyl Transferase',
      evoChain: 'abx_other', evoStage: 2, evoLabel: 'CNS Penetration',
      accent: '#a855f7', secondary: '#e9d5ff', partner: null,
      emblems: [
        { type: 'marrow', x: 142, y: 44, title: 'Aplastic Anemia (ถาวร!)', desc: 'กดไขกระดูกแบบ Idiosyncratic Aplastic anemia (ไม่ขึ้นกับโดส ถาวรได้)' },
        { type: 'preg', x: 36, y: 46, title: 'Gray Baby Syndrome', desc: 'ทารกแรกเกิดขาด UDP-glucuronyl transferase ทำให้ยาคั่ง ตัวสีเทา ความดันตก!' }
      ],
      kills: ['เข้า CNS ดีมาก (ทางเลือกใน Meningitis เมื่อแพ้ Beta-lactam รุนแรง)', 'Rickettsia / Typhoid บางกรณี'],
      traps: ['Aplastic anemia และ Gray baby syndrome ในทารกแรกเกิด'],
      pk: 'เข้าเนื้อเยื่อและ CSF ดีมาก · ตับเมตาบอไลซ์ผ่าน Glucuronidation',
      pearls: 'จำ 2 พิษระดับตำนานของ Haunter: ไขกระดูกฝ่อ (Aplastic anemia) & Gray baby syndrome',
      tagTeams: [], rivals: []
    },
    {
      id: 'tige', num: '27', name: 'Tigecycline', nickname: 'ร่างน้ำแข็งดัดแปลงต้าน CRAB',
      pkmRef: 'Glaceon', pkmJa: 'グレイシア', group: 'abx_extra', mech: 'Glycylcycline (30S)',
      evoChain: 'protein30', evoStage: 3, evoLabel: 'Glycylcycline',
      accent: '#38bdf8', secondary: '#bae6fd', partner: null,
      emblems: [
        { type: 'nouti', x: 142, y: 44, title: 'ห้ามใช้ใน UTI & Bacteremia!', desc: 'ขับทางน้ำดี ระดับยาในปัสสาวะและเลือดต่ำ ห้ามใช้ใน UTI และ Bacteremia!' },
        { type: 'liver', x: 36, y: 48, title: 'ตับ / GI / ห้ามเด็กและคนท้อง', desc: 'คลื่นไส้อาเจียนเด่น + ข้อห้ามในเด็ก/คนท้องเหมือน Tetracycline' }
      ],
      kills: ['MDR / CRAB / MRSA / VRE / Anaerobes (ในเนื้อเยื่ออ่อน/ช่องท้อง)'],
      traps: ['ห้ามใช้ใน UTI & Bacteremia!', 'ไม่คลุม Pseudomonas & Proteus'],
      pk: 'IV only · ขับทางน้ำดี/ตับ ไม่ต้องปรับโดสไต',
      pearls: 'ร่างดัดแปลงของ Tetracycline — กากบาททับ UTI/เลือด และไม่คลุม Pseudomonas',
      tagTeams: [], rivals: []
    },
    {
      id: 'ctol-tazo', num: '28', name: 'Ceftolozane-Tazobactam', nickname: 'ใบไม้คมกริบปราบ DTR-Pa',
      pkmRef: 'Sceptile', pkmJa: 'ジュカイン', group: 'abx_extra', mech: 'Novel BL/BLI (DTR-Pa)',
      evoChain: 'novel_bl', evoStage: 1, evoLabel: 'DTR-Pseudomonas',
      accent: '#22c55e', secondary: '#bbf7d0', partner: 'Tazobactam',
      emblems: [{ type: 'shield', x: 142, y: 44, title: 'DTR Pseudomonas ตัวท็อป', desc: 'ทนกลไก Efflux pump & Porin loss ของ DTR P. aeruginosa ได้ดีมาก' }],
      kills: ['DTR Pseudomonas aeruginosa', 'ESBL Enterobacterales'],
      traps: ['ไม่คลุม CRE (KPC/MBL) และ CRAB'],
      pk: 'IV · ปรับโดสตามไต',
      pearls: 'ตัวท็อปสำหรับ DTR Pseudomonas aeruginosa',
      tagTeams: [], rivals: []
    },
    {
      id: 'caz-avi', num: '29', name: 'Ceftazidime-Avibactam', nickname: 'กลยุทธ์พลังจิตต้าน KPC/OXA',
      pkmRef: 'Alakazam', pkmJa: 'フーディン', group: 'abx_extra', mech: 'Novel BL/BLI (KPC/OXA-48)',
      evoChain: 'novel_bl', evoStage: 2, evoLabel: 'CRE (KPC/OXA-48)',
      accent: '#facc15', secondary: '#fef08a', partner: 'Avibactam (+ Aztreonam ใน MBL)',
      emblems: [{ type: 'shield', x: 142, y: 44, title: 'KPC / OXA-48 (+ Aztreonam ใน MBL)', desc: 'Avibactam ยับยั้ง KPC & OXA-48 · ถ้าเจอ MBL ให้จับคู่ Aztreonam!' }],
      kills: ['CRE (KPC, OXA-48)', 'DTR P. aeruginosa', 'MBL / S. maltophilia (เมื่อคู่ Aztreonam)'],
      traps: ['ตัวเดี่ยวไม่คลุม MBL และไม่คลุม CRAB'],
      pk: 'IV · ปรับโดสตามไต',
      pearls: 'เจอ KPC/OXA-48 ใช้ CAZ-AVI เดี่ยว · เจอ MBL จับคู่ Aztreonam!',
      tagTeams: ['mbl-duo'], rivals: []
    },
    {
      id: 'sul-durlo', num: '30', name: 'Sulbactam-Durlobactam', nickname: 'เกราะโลหะคู่พิชิต CRAB',
      pkmRef: 'Metang', pkmJa: 'メタング', group: 'abx_extra', mech: 'PBP1/3 + Durlobactam',
      evoChain: 'novel_bl', evoStage: 3, evoLabel: 'Anti-CRAB',
      accent: '#60a5fa', secondary: '#bfdbfe', partner: 'Durlobactam',
      emblems: [{ type: 'shield', x: 142, y: 44, title: 'อาวุธเจาะจง CRAB (IDSA)', desc: 'Sulbactam จับ PBP1/3 ของ A. baumannii โดยตรง โดยมี Durlobactam ปกป้องเอนไซม์' }],
      kills: ['CRAB (Carbapenem-resistant A. baumannii — IDSA preferred!)'],
      traps: ['เจาะจง CRAB เท่านั้น (ไม่คลุม Pseudomonas / CRE)'],
      pk: 'IV · ปรับโดสตามไต (ให้คู่ Carbapenem ตาม IDSA)',
      pearls: 'โลหะคู่เจาะจง CRAB ตามแนวทาง IDSA ใหม่ล่าสุด',
      tagTeams: [], rivals: []
    },

    // ================= 3.5 ANTIMYCOBACTERIALS EXTRA (#31–#33) =================
    {
      id: 'beda', num: '31', name: 'Bedaquiline', nickname: 'ประภาคารปราบ MDR-TB',
      pkmRef: 'Ampharos', pkmJa: 'デンリュウ', group: 'tb', mech: 'Mycobacterial ATP Synthase',
      evoChain: 'myco_extra', evoStage: 1, evoLabel: 'MDR-TB',
      accent: '#facc15', secondary: '#fef08a', partner: null,
      emblems: [{ type: 'heart', x: 142, y: 44, title: 'QT Prolongation แรง', desc: 'ยืดช่วง QT ชัดเจน ต้องเช็ค EKG สม่ำเสมอและระวัง CYP3A4 interaction' }],
      kills: ['MDR-MTB (แกนหลักสูตรดื้อยาหลายขนาน)'], traps: ['QT prolongation & ตับอักเสบ'],
      pk: 'PO พร้อมอาหาร · ค่าครึ่งชีวิตยาวมาก (หลายเดือน)',
      pearls: 'ประภาคารเรืองแสงสำหรับ MDR-TB — จำคลื่นหัวใจ QT ยืด!',
      tagTeams: [], rivals: []
    },
    {
      id: 'clofa', num: '32', name: 'Clofazimine', nickname: 'เงาเข้มสูตรโรคเรื้อน MB',
      pkmRef: 'Umbreon', pkmJa: 'ブラッキー', group: 'tb', mech: 'Anti-Leprosy (MB MDT)',
      evoChain: 'myco_extra', evoStage: 2, evoLabel: 'Leprosy (MB)',
      accent: '#a78bfa', secondary: '#fde047', partner: null,
      emblems: [{ type: 'skin', x: 142, y: 44, title: 'ผิวคล้ำแดง-น้ำตาล (B4)', desc: 'สะสมในผิวหนังทำให้ผิวคล้ำสีแดง-น้ำตาล (ค่อย ๆ จางหลังหยุดยา)' }],
      kills: ['M. leprae (WHO Multibacillary MDT: Rif + Dapsone + Clofazimine 12 ด.)'], traps: ['ผิวคล้ำแดง-น้ำตาล & ปวดท้อง/GI'],
      pk: 'PO พร้อมอาหาร · สะสมในเนื้อเยื่อไขมัน',
      pearls: 'อยู่ในสูตร WHO MB Leprosy (B4) เด่นเรื่องผิวคล้ำแดง-น้ำตาล',
      tagTeams: [], rivals: []
    },
    {
      id: 'dapsone', num: '33', name: 'Dapsone', nickname: 'โลหะคู่ปราบโรคเรื้อน & PCP',
      pkmRef: 'Magnemite', pkmJa: 'コイル', group: 'tb', mech: 'DHPS Inhibitor (Anti-Leprosy)',
      evoChain: 'myco_extra', evoStage: 3, evoLabel: 'Leprosy & PCP',
      accent: '#94a3b8', secondary: '#fca5a5', partner: null,
      emblems: [{ type: 'blood', x: 142, y: 44, title: 'G6PD แตก & MetHb (B4)', desc: 'ห้าม/ระวังใน G6PD deficiency (เม็ดเลือดแดงแตก) และทำให้เกิด Methemoglobinemia!' }],
      kills: ['M. leprae (WHO MDT PB 6 ด. / MB 12 ด.)', 'PCP prophylaxis'], traps: ['G6PD hemolysis & Methemoglobinemia (ออกสอบ B4 บ่อย!)'],
      pk: 'PO · ตับเมตาบอไลซ์ผ่าน Acetylation',
      pearls: 'สูตรโรคเรื้อน WHO (B4) — จำแม่นเรื่อง G6PD แตก & Methemoglobinemia!',
      tagTeams: [], rivals: []
    },

    // ================= 3.6 ANTIFUNGALS (#34–#37) =================
    {
      id: 'ampho-b', num: '34', name: 'Amphotericin B', nickname: 'กระดองกว้างเจาะผนังรา (Polyene)',
      pkmRef: 'Lapras', pkmJa: 'ラプラス', group: 'fungal', mech: 'Binds Ergosterol (Pores)',
      evoChain: 'fungal', evoStage: 1, evoLabel: 'Polyene',
      accent: '#38bdf8', secondary: '#bae6fd', partner: 'Flucytosine (ใน Cryptococcal meningitis)',
      emblems: [
        { type: 'chill', x: 36, y: 46, title: 'Shake & Bake (ไข้หนาวสั่น)', desc: 'Infusion-related fever & chills (รุ่น Liposomal AmB เบากว่า)' },
        { type: 'kidney', x: 142, y: 44, title: 'Nephrotoxic + K⁺/Mg²⁺ รั่ว', desc: 'พิษต่อไต, distal RTA, Hypokalemia และ Hypomagnesemia (Liposomal พิษไตน้อยกว่า)' }
      ],
      kills: ['กว้างสุด: Cryptococcal meningitis (+5-FC B3), Invasive Candida, Aspergillus, Mucor, Dimorphic', 'ปลอดภัยในหญิงตั้งครรภ์!'],
      traps: ['Shake & Bake, พิษต่อไต, เสีย K⁺ & Mg²⁺'],
      pk: 'IV only · ไม่ต้องปรับโดสตามไต · L-AmB ปลอดภัยกว่า AmB-D',
      pearls: 'จับ Ergosterol เจาะรูผนังรา (B3/B4) — ปลอดภัยในคนท้อง แต่ระวัง Shake & Bake + ไต + K⁺/Mg²⁺ ต่ำ',
      tagTeams: [], rivals: []
    },
    {
      id: 'azole', num: '35', name: 'Azoles (Flu/Itra/Vori/Posa)', nickname: 'พลังจิตบล็อก CYP51 สร้างผนังรา',
      pkmRef: 'Espeon', pkmJa: 'エーフィ', group: 'fungal', mech: '14α-Demethylase (CYP51)',
      evoChain: 'fungal', evoStage: 2, evoLabel: 'Triazoles',
      accent: '#c084fc', secondary: '#e9d5ff', partner: null,
      emblems: [
        { type: 'eye', x: 142, y: 44, title: 'Vori: ตาพร่า / แสงวาบ / แพ้แดด', desc: 'Voriconazole เด่นเรื่อง Visual disturbance, Photosensitivity & CYP2C19 (Itraconazole ระวัง CHF)' },
        { type: 'liver', x: 36, y: 48, title: 'ตับอักเสบ + CYP Inhibition', desc: 'Hepatotoxicity & CYP inhibition ทุกตัว · ห้ามในหญิงตั้งครรภ์ไตรมาส 1' }
      ],
      kills: ['Fluconazole: Crypto maintenance (B3) & Candida', 'Itraconazole: Histoplasma/Talaromyces', 'Voriconazole: Invasive Aspergillus DOC', 'Posa/Isavu: Mucorales'],
      traps: ['Fluconazole ไม่คลุม Mold & C. krusei', 'Voriconazole ไม่คลุม Mucor!', 'ห้ามคนท้องไตรมาส 1'],
      pk: 'Fluconazole ขับทางไต · Vori/Itra ผ่าน CYP (Vori ทำ TDM)',
      pearls: 'ยับยั้ง Lanosterol 14α-demethylase (CYP51 — B3) · Vori = Aspergillus (ตา/แดด), Itra = CHF, Isavu = QT สั้นลง',
      tagTeams: [], rivals: []
    },
    {
      id: 'echino', num: '36', name: 'Echinocandins (Caspo/Mica)', nickname: 'ซัพพอร์ตสุดปลอดภัยตีผนังรา',
      pkmRef: 'Blissey', pkmJa: 'ハピナス', group: 'fungal', mech: 'β-1,3-D-Glucan Synthase',
      evoChain: 'fungal', evoStage: 3, evoLabel: 'Echinocandin',
      accent: '#f472b6', secondary: '#fbcfe8', partner: null,
      emblems: [
        { type: 'shield', x: 142, y: 44, title: 'ฆ่า Candida แรง & ทนยาดีมาก', desc: 'Invasive candidiasis (รวม C. glabrata, C. krusei, C. auris) ผลข้างเคียงต่ำมาก' },
        { type: 'nouti', x: 36, y: 48, title: 'ไม่คลุม Crypto & เข้า CSF/UTI น้อย', desc: 'ไม่คลุม Cryptococcus, Trichosporon, Mucor และเข้าสมอง/ตา/ปัสสาวะน้อยมาก!' }
      ],
      kills: ['Invasive Candidiasis (1st line! รวมสายดื้อ Azole)'],
      traps: ['ไม่คลุม Cryptococcus & Mucor!', 'ห้ามใช้ใน Candida UTI / Meningitis / Endophthalmitis'],
      pk: 'IV only · ไม่ต้องปรับโดสตามไต',
      pearls: 'ปลอดภัยสุดในกลุ่มต้านรา — เด่น Invasive Candida แต่จำจุดบอด: ไม่คลุม Crypto และไม่ลงฉี่/สมอง',
      tagTeams: [], rivals: []
    },
    {
      id: 'flucyto', num: '37', name: 'Flucytosine (5-FC)', nickname: 'ตัวแปลงร่างเป็น 5-FU คู่ AmB',
      pkmRef: 'Ditto', pkmJa: 'メタモン', group: 'fungal', mech: 'Converted to 5-FU (DNA/RNA)',
      evoChain: 'fungal', evoStage: 4, evoLabel: 'Pyrimidine Analog',
      accent: '#d8b4fe', secondary: '#f3e8ff', partner: 'Amphotericin B (ใน Cryptococcus)',
      emblems: [{ type: 'marrow', x: 142, y: 44, title: 'กดไขกระดูก & ห้ามใช้เดี่ยว', desc: 'Bone marrow suppression สูงขึ้นเมื่อไตเสื่อมจาก AmB และห้ามใช้เดี่ยวเพราะดื้อเร็วมาก' }],
      kills: ['Cryptococcal meningitis induction (คู่กับ Amphotericin B — B3!)'],
      traps: ['ห้ามใช้ Monotherapy (ดื้อเร็วมาก!)'],
      pk: 'PO · ขับทางไต ต้องปรับโดส/เช็คพิษสะสมเมื่อไตเสื่อม',
      pearls: 'แปลงร่างเป็น 5-FU ในเซลล์รา — ใช้คู่ AmB ใน Cryptococcal meningitis (B3) เท่านั้น!',
      tagTeams: [], rivals: []
    },

    // ================= 3.7 ANTIVIRALS (#38–#43) =================
    {
      id: 'acyl', num: '38', name: 'Acyclovir / Valacyclovir', nickname: 'คริสตัลต้านเริม-งูสวัด (Viral TK)',
      pkmRef: 'Wartortle', pkmJa: 'カメール', group: 'viral', mech: 'Viral TK → DNA Pol Termination',
      evoChain: 'viral_herpes', evoStage: 1, evoLabel: 'Anti-HSV/VZV',
      accent: '#38bdf8', secondary: '#e0f2fe', partner: null,
      emblems: [{ type: 'kidney', x: 142, y: 44, title: 'Crystalline Nephropathy (B4)', desc: 'ตกผลึกในท่อไตหากให้ IV เร็ว/ขาดน้ำ (ต้อง hydrate ดี) และ Neurotoxicity เมื่อขนาดสูง' }],
      kills: ['HSV-1/2 (รวม Encephalitis temporal lobe B3!)', 'VZV (อีสุกอีใส/งูสวัด B4)'],
      traps: ['HSV ดื้อ Acyclovir (ขาด Viral TK) → เปลี่ยนเป็น Foscarnet! (B4)', 'Acyclovir cream ได้ผลน้อยไม่แนะนำ'],
      pk: 'Acyclovir PO bioavailability 15–20% · Valacyclovir (L-valyl ester prodrug) 54–70% กินน้อยครั้งกว่า',
      pearls: 'ออกฤทธิ์เฉพาะเซลล์ติดเชื้อเพราะต้องใช้ Viral TK เติม P ตัวแรก (B4) · IV ระวัง Crystal nephropathy',
      tagTeams: [], rivals: []
    },
    {
      id: 'ganci', num: '39', name: 'Ganciclovir / Valganciclovir', nickname: 'เงาต้าน CMV (UL97)',
      pkmRef: 'CMV Shadow', pkmJa: 'ヨマワル', group: 'viral', mech: 'CMV UL97 → DNA Pol Inhibitor',
      evoChain: 'viral_herpes', evoStage: 2, evoLabel: 'Anti-CMV',
      accent: '#6366f1', secondary: '#c7d2fe', partner: null,
      emblems: [{ type: 'marrow', x: 142, y: 44, title: 'กดไขกระดูก (Neutropenia)', desc: 'Myelosuppression (เม็ดเลือดขาวต่ำ/เกล็ดเลือดต่ำ) พบบ่อยมาก ต้องติดตาม CBC' }],
      kills: ['CMV (Retinitis, Colitis, Pneumonitis, Transplant prophylaxis)'],
      traps: ['CMV ดื้อ UL97 kinase → เปลี่ยนเป็น Foscarnet!'],
      pk: 'Ganciclovir IV · Valganciclovir PO prodrug · ปรับโดสตามไต',
      pearls: 'ต้องอาศัย CMV UL97 kinase ในการ activate — พิษเด่นสุดคือ Myelosuppression',
      tagTeams: [], rivals: []
    },
    {
      id: 'foscarnet', num: '40', name: 'Foscarnet / Cidofovir', nickname: 'ดิจิทัลเจาะตรงไม่ง้อ Viral TK',
      pkmRef: 'Porygon', pkmJa: 'ポリゴン', group: 'viral', mech: 'Direct Viral Pol (No TK/UL97)',
      evoChain: 'viral_herpes', evoStage: 3, evoLabel: 'Resistant HSV/CMV',
      accent: '#f472b6', secondary: '#7dd3fc', partner: null,
      emblems: [{ type: 'kidney', x: 142, y: 44, title: 'พิษไต + Ca²⁺/Mg²⁺ ต่ำ (B4)', desc: 'Nephrotoxicity และเกลือแร่ต่ำ (Hypocalcemia → ชัก!, Hypomagnesemia)' }],
      kills: ['HSV ดื้อ Acyclovir (TK− B4!)', 'CMV ดื้อ Ganciclovir (UL97−)'],
      traps: ['พิษต่อไตแรง + Ca/Mg ต่ำ (ต้อง Hydrate + เช็คเกลือแร่)'],
      pk: 'IV only · ขับทางไต',
      pearls: 'Pyrophosphate analog ไม่ต้องใช้ Viral TK — ตัวแก้เมื่อ HSV/CMV ดื้อ Acyclovir/Ganciclovir (B4)!',
      tagTeams: [], rivals: []
    },
    {
      id: 'hiv-art', num: '41', name: 'HIV ART (TDF/TAF · ABC · EFV · DTG)', nickname: 'สายริบบิ้นต้าน HIV',
      pkmRef: 'Sylveon', pkmJa: 'ニンフィア', group: 'viral', mech: 'NRTI / NNRTI / INSTI / PI',
      evoChain: 'viral_sys', evoStage: 1, evoLabel: 'Antiretrovirals',
      accent: '#f472b6', secondary: '#bae6fd', partner: null,
      emblems: [
        { type: 'kidney', x: 142, y: 44, title: 'TDF: ไต & กระดูกบาง', desc: 'TDF พิษต่อไต (Fanconi) และกระดูกมากกว่า TAF · DTG ห้ามกินพร้อม cations 2+, 3+' },
        { type: 'lightning', x: 36, y: 46, title: 'EFV ฝันร้าย · ABC HLA-B*5701', desc: 'EFV เด่นเรื่อง CNS/ฝันร้าย · Abacavir (ABC) ต้องตรวจ HLA-B*5701 ก่อนให้เสมอ!' }
      ],
      kills: ['HIV-1/2 (สูตรหลัก TDF/TAF + 3TC/FTC + DTG) และ TDF/TAF/3TC คลุม HBV ด้วย'],
      traps: ['ห้ามให้ ABC ถ้า HLA-B*5701 บวก', 'DTG ห้ามกินพร้อมนม/ยาลดกรด/ธาตุเหล็ก'],
      pk: 'PO สูตรรวมวันละครั้ง · เช็ค renal function และ drug interaction',
      pearls: 'จำ 4 ตัวออกสอบ: TDF (ไต/กระดูก), ABC (HLA-B*5701), EFV (ฝันร้าย), DTG (ห้าม cations)',
      tagTeams: [], rivals: []
    },
    {
      id: 'flu', num: '42', name: 'Oseltamivir / Baloxavir', nickname: 'นกลมต้านไข้หวัดใหญ่ A/B',
      pkmRef: 'Pidgeotto', pkmJa: 'ピジョン', group: 'viral', mech: 'Neuraminidase / Endonuclease',
      evoChain: 'viral_sys', evoStage: 2, evoLabel: 'Anti-Influenza',
      accent: '#fb923c', secondary: '#fef3c7', partner: null,
      emblems: [{ type: 'shield', x: 142, y: 44, title: 'เริ่มใน 48 ชม. / Baloxavir โดสเดียว', desc: 'Oseltamivir กิน 5 วัน (ยับยั้ง Neuraminidase) · Baloxavir กินครั้งเดียวจบ แต่ห้ามกินพร้อม cations 2+, 3+!' }],
      kills: ['Influenza A & B'], traps: ['Baloxavir ห้ามกินพร้อมนม/ยาลดกรด/ธาตุเหล็ก'],
      pk: 'PO · Oseltamivir ปรับโดสตามไต',
      pearls: 'เริ่มเร็วใน 48 ชม. — Oseltamivir (5 วัน) vs Baloxavir (โดสเดียว ห้าม cations)',
      tagTeams: [], rivals: []
    },
    {
      id: 'covid', num: '43', name: 'Nirmatrelvir-r / Remdesivir', nickname: 'สายปรับโหมดต้าน COVID-19',
      pkmRef: 'Rotom', pkmJa: 'ロトム', group: 'viral', mech: 'Mpro / RdRp Inhibitor',
      evoChain: 'viral_sys', evoStage: 3, evoLabel: 'Anti-SARS-CoV-2',
      accent: '#f97316', secondary: '#7dd3fc', partner: 'Ritonavir (PK booster)',
      emblems: [{ type: 'cyp', x: 142, y: 44, title: 'Ritonavir ยับยั้ง CYP3A4 แรงมาก!', desc: 'Paxlovid มี Ritonavir ที่เป็น Potent CYP3A4 inhibitor — ต้องเช็คยาประจำตัวคนไข้ทุกตัวก่อนสั่ง!' }],
      kills: ['COVID-19 (Nirmatrelvir-r PO ในกลุ่มเสี่ยง / Remdesivir IV)'],
      traps: ['Drug interaction รุนแรงจาก Ritonavir (Statin, DOAC, Tacrolimus) · Molnupiravir ห้ามในคนท้อง/เด็ก'],
      pk: 'Nirmatrelvir-r PO 5 วัน (ปรับตามไต) · Remdesivir IV',
      pearls: 'จำ Ritonavir = Potent CYP3A4 inhibitor แรงมาก เช็ค interaction ทุกครั้ง!',
      tagTeams: [], rivals: []
    },

    // ================= 3.8 ANTIPARASITICS (#44–#46) =================
    {
      id: 'artemisinin', num: '44', name: 'Artesunate / Primaquine', nickname: 'ตะวัน-จันทราปราบมาลาเรีย',
      pkmRef: 'Solrock & Lunatone', pkmJa: 'ソルロック', group: 'parasite', mech: 'Free Radicals / Anti-Hypnozoite',
      evoChain: 'parasite', evoStage: 1, evoLabel: 'Antimalarials',
      accent: '#f59e0b', secondary: '#fde68a', partner: null,
      emblems: [
        { type: 'blood', x: 36, y: 46, title: 'G6PD Hemolysis / MetHb', desc: 'Primaquine & Quinine กระตุ้นเม็ดเลือดแดงแตกใน G6PD deficiency' },
        { type: 'preg', x: 142, y: 44, title: 'ห้าม Primaquine ในคนท้อง', desc: 'Artesunate IV เป็น DOC ใน Severe malaria (ใช้ได้ในคนท้อง) แต่ Primaquine ห้ามในหญิงตั้งครรภ์!' }
      ],
      kills: ['Severe malaria: Artesunate IV (DOC!)', 'P. vivax / P. ovale hypnozoite (ระยะหลับในตับ): Primaquine'],
      traps: ['ห้าม Primaquine ในหญิงตั้งครรภ์และ G6PD deficiency!'],
      pk: 'Artesunate IV เร็วมาก · Primaquine PO 14 วัน',
      pearls: 'Severe malaria = Artesunate IV · เก็บระยะหลับตับ (vivax/ovale) = Primaquine (เช็ค G6PD & ห้ามคนท้อง!)',
      tagTeams: [], rivals: []
    },
    {
      id: 'helminth', num: '45', name: 'Albendazole / Ivermectin / PZQ', nickname: 'สายปราบพยาธิครบวงจร',
      pkmRef: 'Caterpie', pkmJa: 'キャタピー', group: 'parasite', mech: 'Microtubule / Cl⁻ Channel / Ca²⁺',
      evoChain: 'parasite', evoStage: 2, evoLabel: 'Anthelmintics',
      accent: '#4ade80', secondary: '#bbf7d0', partner: null,
      emblems: [
        { type: 'shield', x: 142, y: 44, title: 'Ivermectin = DOC Strongyloides!', desc: 'คัดกรอง/รักษา Strongyloides ก่อนให้ Steroid เพื่อป้องกัน Hyperinfection syndrome!' },
        { type: 'preg', x: 36, y: 48, title: 'Benzimidazole ห้ามท้องไตรมาส 1', desc: 'Albendazole / Mebendazole มีความเสี่ยง Teratogenic ในไตรมาสแรก' }
      ],
      kills: ['Albendazole: พยาธิตัวกลม & Neurocysticercosis', 'Ivermectin: Strongyloides (DOC!)', 'Praziquantel: พยาธิใบไม้ (Opisthorchis/Schistosoma) & พยาธิตืด'],
      traps: ['ให้ Steroid ในคนมี Strongyloides โดยไม่คัดกรอง → Hyperinfection เสียชีวิตได้!'],
      pk: 'PO (Albendazole กินพร้อมอาหารมันเพิ่มการดูดซึมใน NCC)',
      pearls: 'จำ 3 ตัวแม่น ๆ: Strongyloides = Ivermectin · ใบไม้/ตืด = Praziquantel · ตัวกลม/NCC = Albendazole',
      tagTeams: [], rivals: []
    },
    {
      id: 'pcp-toxo', num: '46', name: 'Pyrimethamine / Pentamidine', nickname: 'พลังจิตต้าน PCP & Toxoplasma',
      pkmRef: 'Kadabra', pkmJa: 'ユンゲラー', group: 'parasite', mech: 'DHFR Inhibitor / Anti-PCP',
      evoChain: 'parasite', evoStage: 3, evoLabel: 'PCP & Toxo',
      accent: '#eab308', secondary: '#fef08a', partner: 'Leucovorin (Folinic acid)',
      emblems: [
        { type: 'marrow', x: 142, y: 44, title: 'Pyrimethamine กดไขกระดูก (+Leucovorin)', desc: 'ต้องให้คู่ Folinic acid (Leucovorin) เสมอเพื่อป้องกัน Bone marrow suppression!' },
        { type: 'kidney', x: 36, y: 48, title: 'Pentamidine: น้ำตาลตก/ความดันตก/ไต', desc: 'Pentamidine ระวัง Hypoglycemia, Hypotension, Pancreatitis และ Nephrotoxicity' }
      ],
      kills: ['Toxoplasmosis (Pyrimethamine + Sulfadiazine + Leucovorin)', 'PCP (Pentamidine / Atovaquone เมื่อแพ้ TMP-SMX)'],
      traps: ['ลืมให้ Leucovorin คู่ Pyrimethamine → กดไขกระดูกรุนแรง!'],
      pk: 'Pyrimethamine PO · Pentamidine IV/พ่น',
      pearls: 'Pyrimethamine ต้องคู่ Folinic acid (Leucovorin) เสมอ · Pentamidine ระวังน้ำตาลตก + ความดันตก + ไต',
      tagTeams: [], rivals: []
    }
  ];

  // ================= 4.1 DISNEY VILLAIN BOSSES (Geometric Bauhaus Overlap + Microbiology Lab Circles) =================
  const BOSSES = [
    {
      id: 'maleficent', name: 'Maleficent', bug: 'CRAB / MDR-GN (A. baumannii ดื้อ Carbapenem)',
      title: 'ราชินีปีกมืดแห่ง ICU', accent: '#a855f7', secondary: '#4ade80',
      scenario: 'ผู้ป่วย ICU ใส่ท่อช่วยหายใจเป็น VAP ผลเพาะเชื้อขึ้น Carbapenem-resistant Acinetobacter baumannii (CRAB)',
      counters: ['amoxi', 'colistin', 'sul-durlo'],
      counterLabel: 'High-dose Ampicillin-Sulbactam + Colistin / Sulbactam-Durlobactam',
      trapIds: ['erta', 'ceph3'],
      trapReason: 'Ertapenem และ Ceftriaxone ไม่คลุม Acinetobacter (CRAB ดื้อ Carbapenem แล้ว ต้องใช้ High-dose Sulbactam + Colistin หรือ Sulbactam-Durlobactam!)',
      labCircles: [
        { kind: 'scope', pattern: 'gn-coccobacilli', label: 'Gram− Coccobacilli', sub: 'แท่งสั้นอ้วนติดสีชมพู (Oxidase−)' },
        { kind: 'plate', agar: 'mac-nlf', label: 'MacConkey (NLF)', sub: 'โคโลนีใส/สีซีด ไม่หมักแลกโตส' }
      ]
    },
    {
      id: 'ursula', name: 'Ursula', bug: 'Pseudomonas aeruginosa',
      title: 'แม่มดหนวดดื้อยาหลายทาง', accent: '#c084fc', secondary: '#2dd4bf',
      scenario: 'ผู้ป่วยนอน รพ. นาน มีไข้สูง ปอดอักเสบ ผลย้อมพบ Gram-negative rods สงสัย Pseudomonas aeruginosa',
      counters: ['ceph3', 'mero-imi', 'fq', 'ceph45', 'ctol-tazo'],
      counterLabel: 'Ceftazidime / Cefepime / Meropenem / Ciprofloxacin / Ceftolozane-Tazo',
      trapIds: ['erta', 'ceph1', 'tetra'],
      trapReason: 'Ertapenem (Snorlax), Cefazolin (Gen 1) และ Doxycycline ไม่คลุม Pseudomonas!',
      labCircles: [
        { kind: 'scope', pattern: 'gn-rods', label: 'Gram− Slender Rods', sub: 'แท่งเรียวสีชมพู (Oxidase+)' },
        { kind: 'plate', agar: 'mac-nlf', label: 'MacConkey (NLF)', sub: 'โคโลนีสีซีด ไม่หมักแลกโตส' },
        { kind: 'plate', agar: 'pseudo-green', label: 'Pyocyanin Pigment', sub: 'สีเขียวอมฟ้า เงาโลหะ กลิ่นองุ่น' }
      ]
    },
    {
      id: 'evilqueen', name: 'Evil Queen', bug: 'MRSA (Methicillin-resistant S. aureus)',
      title: 'ราชินีเกราะ PBP2a', accent: '#e11d48', secondary: '#fde047',
      scenario: 'ผู้ป่วยติดเชื้อในกระแสเลือดจากสายสวนหลอดเลือด (CRBSI) ผลเพาะเชื้อขึ้น MRSA',
      counters: ['vanco', 'linezolid', 'ceph45', 'teico'],
      counterLabel: 'Vancomycin (IV) / Linezolid / Ceftaroline / Teicoplanin',
      trapIds: ['cloxa', 'ceph1', 'mero-imi'],
      trapReason: 'Cloxacillin, Cefazolin และ Meropenem แพ้เกราะ PBP2a ของ MRSA ทั้งหมด!',
      labCircles: [
        { kind: 'scope', pattern: 'gp-clusters', label: 'Gram+ Cocci Clusters', sub: 'กลมสีม่วงเรียงพวงองุ่น (Cat+/Coag+)' },
        { kind: 'plate', agar: 'blood-beta-gold', label: 'Blood Agar (β-hemolysis)', sub: 'โคโลนีสีเหลืองทอง วงใสรอบตัว' },
        { kind: 'plate', agar: 'msa-yellow', label: 'Mannitol Salt Agar', sub: 'อาหารเปลี่ยนเป็นสีเหลือง (Ferment+)' }
      ]
    },
    {
      id: 'hades', name: 'Hades', bug: 'ESBL / CRE (Enterobacterales ดื้อยา)',
      title: 'เจ้าแห่งไฟเอนไซม์ทำลาย Beta-lactam', accent: '#38bdf8', secondary: '#f97316',
      scenario: 'ผู้ป่วยติดเชื้อในกระแสเลือดจากทางเดินปัสสาวะ ผลเพาะเชื้อขึ้น ESBL-producing E. coli',
      counters: ['mero-imi', 'erta', 'caz-avi'],
      counterLabel: 'Meropenem / Imipenem / Ertapenem (ESBL) · CAZ-AVI (CRE)',
      trapIds: ['ceph3', 'amoxi'],
      trapReason: 'ESBL ทำลาย Ceftriaxone และ Penicillins ทั่วไปได้หมด ต้องใช้ Carbapenem!',
      labCircles: [
        { kind: 'scope', pattern: 'gn-rods', label: 'Gram− Bacilli', sub: 'แท่งสีชมพู (Enterobacterales)' },
        { kind: 'plate', agar: 'mac-lf', label: 'MacConkey (LF Pink)', sub: 'โคโลนีสีชมพูสด/เมือก (หมักแลกโตส)' },
        { kind: 'plate', agar: 'emb-sheen', label: 'EMB Agar (E. coli)', sub: 'เงาโลหะสีเขียว (Green metallic sheen)' }
      ]
    },
    {
      id: 'facilier', name: 'Dr. Facilier', bug: 'Actinomyces / S. maltophilia (ตัวลวงข้อสอบ)',
      title: 'จอมมายากลสายดักข้อสอบ', accent: '#f43f5e', secondary: '#a78bfa',
      scenario: 'ผู้ป่วยมีก้อนฝีที่ขากรรไกรมี Sulfur granules (Actinomyces) หรือปอดอักเสบในผู้ป่วยภูมิคุ้มกันต่ำจาก S. maltophilia',
      counters: ['pen-gv', 'tmpsmx'],
      counterLabel: 'Penicillin G/Amoxi (Actinomyces) · TMP-SMX (S. maltophilia)',
      trapIds: ['metro', 'mero-imi'],
      trapReason: 'กับดักคลาสสิก! Actinomyces ไม่ตอบสนองต่อ Metronidazole และ S. maltophilia ดื้อ Carbapenem โดยธรรมชาติ (ต้องใช้ TMP-SMX)!',
      labCircles: [
        { kind: 'scope', pattern: 'gp-branching', label: 'Gram+ Branching Rods', sub: 'สายแตกกิ่งสีม่วง (Anaerobe, Non-AFB)' },
        { kind: 'plate', agar: 'blood-sulfur', label: 'Blood Agar (Anaerobic)', sub: 'เม็ด Sulfur granules / โคโลนีฟันกราม' }
      ]
    },
    {
      id: 'cruella', name: 'Cruella de Vil', bug: 'Cryptococcus neoformans (Fungal)',
      title: 'ราชินีขนเฟอร์ขาวดำแห่งแคปซูลใส', accent: '#5eead4', secondary: '#e11d48',
      scenario: 'ผู้ป่วย HIV CD4 < 100 ปวดศีรษะรุนแรง คอแข็ง CSF ย้อม India Ink พบยีสต์มีแคปซูลใสหนา',
      counters: ['ampho-b', 'flucyto', 'azole'],
      counterLabel: 'Amphotericin B + Flucytosine (Induction) → Fluconazole (B3)',
      trapIds: ['echino'],
      trapReason: 'Echinocandins ไม่คลุม Cryptococcus และเข้า CSF น้อยมาก! ห้ามใช้เด็ดขาด',
      labCircles: [
        { kind: 'scope', pattern: 'india-ink', label: 'India Ink Halo', sub: 'ยีสต์มีแคปซูลใสหนาบนพื้นดำ' },
        { kind: 'plate', agar: 'sda-cream', label: 'SDA Mucoid', sub: 'โคโลนีสีครีมเมือกมันเยิ้ม' }
      ]
    },
    {
      id: 'scar', name: 'Scar', bug: 'Aspergillus & Mucorales (Invasive Molds)',
      title: 'ราชสีห์รอยแผลเป็นแห่งสปอร์รา', accent: '#f59e0b', secondary: '#4ade80',
      scenario: 'ผู้ป่วยเม็ดเลือดขาวต่ำ/เบาหวาน DKA มีไข้ ไอเป็นเลือดหรือโพรงจมูกดำ สงสัย Invasive Mold',
      counters: ['azole', 'ampho-b'],
      counterLabel: 'Voriconazole (Aspergillus) · Amphotericin B / Posaconazole (Mucor)',
      trapIds: ['echino', 'flucyto'],
      trapReason: 'Fluconazole ไม่คลุม Mold และ Voriconazole ไม่คลุม Mucorales (เจอ Mucor ต้องใช้ AmB / Posaconazole / Isavuconazole!)',
      labCircles: [
        { kind: 'scope', pattern: 'hyphae-45', label: '45° Septate Hyphae', sub: 'สายราแตกกิ่งมุมแหลม 45° (Aspergillus)' },
        { kind: 'plate', agar: 'sda-mold', label: 'SDA Blue-Green', sub: 'โคโลนีรากำมะหยี่สีเขียวขอบขาว' }
      ]
    },
    {
      id: 'jafar', name: 'Jafar', bug: 'Resistant HSV (TK−) & CMV (UL97−)',
      title: 'จอมเวทคทาอสรพิษดื้อ Viral TK', accent: '#ef4444', secondary: '#fde047',
      scenario: 'ผู้ป่วยภูมิคุ้มกันต่ำเป็นเริมเรื้อรังดื้อ Acyclovir (TK−) หรือ CMV ดื้อ Ganciclovir (UL97−)',
      counters: ['foscarnet', 'acyl', 'ganci'],
      counterLabel: 'Acyclovir / Ganciclovir · ดื้อ TK− / UL97− เปลี่ยนเป็น Foscarnet!',
      trapIds: ['flu', 'covid'],
      trapReason: 'เชื้อที่ขาด Viral TK หรือกลายพันธุ์ UL97 จะไม่กระตุ้น Acyclovir/Ganciclovir ต้องเปลี่ยนเป็น Foscarnet ที่ยับยั้ง DNA Pol โดยตรง!',
      labCircles: [
        { kind: 'scope', pattern: 'mngc-owl', label: 'Tzanck / Owl-Eye', sub: 'MNGC & Cowdry A (HSV) / Owl-eye (CMV)' }
      ]
    },
    {
      id: 'hook', name: 'Captain Hook', bug: 'Severe Malaria & Strongyloides',
      title: 'กัปตันตะขอเหล็กแห่งปรสิตเขตร้อน', accent: '#f97316', secondary: '#fde68a',
      scenario: 'ผู้ป่วยไข้สูงซึมจาก P. falciparum (Severe malaria) หรือผู้ป่วยได้สเตียรอยด์แล้วเกิด Strongyloides hyperinfection',
      counters: ['artemisinin', 'helminth'],
      counterLabel: 'Artesunate IV (Severe Malaria) · Ivermectin (Strongyloides DOC)',
      trapIds: ['pcp-toxo'],
      trapReason: 'Severe malaria ต้องให้ Artesunate IV ทันที · Strongyloides ต้องให้ Ivermectin และควรคัดกรองก่อนให้ Steroid!',
      labCircles: [
        { kind: 'scope', pattern: 'malaria-ring', label: 'Blood Smear Ring', sub: 'Ring form / Banana gametocyte (P. falciparum)' },
        { kind: 'plate', agar: 'stool-larva', label: 'Stool Larvae', sub: 'ตัวอ่อน Rhabditiform larva (Strongyloides)' }
      ]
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
      title: 'พิชิต CRAB (แนวทางในไทย)',
      drugs: ['amoxi', 'colistin'],
      drugNames: 'High-dose Ampicillin-Sulbactam + Colistin',
      bossId: 'maleficent',
      why: 'Sulbactam ขนาดสูงมีฤทธิ์จับ PBP ของ A. baumannii โดยตรง ผสานพลังกับ Colistin สลายเยื่อหุ้มเซลล์'
    },
    {
      id: 'mbl-duo',
      title: 'พิชิตเชื้อ MBL / S. maltophilia ดื้อยาหนัก',
      drugs: ['caz-avi', 'tmpsmx'],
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
    },
    {
      id: 'crypto-duo',
      title: 'Cryptococcal Meningitis Induction (B3)',
      drugs: ['ampho-b', 'flucyto'],
      drugNames: 'Amphotericin B + Flucytosine (5-FC)',
      bossId: 'cruella',
      why: 'ลดปริมาณเชื้อราใน CSF ได้เร็วที่สุดในช่วง Induction 2 สัปดาห์ ก่อนเปลี่ยนต่อเป็น Fluconazole maintenance'
    },
    {
      id: 'leprosy-duo',
      title: 'WHO MDT โรคเรื้อน Multibacillary (B4)',
      drugs: ['tb-rif', 'dapsone'],
      drugNames: 'Rifampicin + Dapsone + Clofazimine (12 เดือน)',
      bossId: 'facilier',
      why: 'สูตรผสม 3 ตัวป้องกันการดื้อยาของ M. leprae (ถ้าเป็น Paucibacillary 6 เดือนใช้ Rifampicin + Dapsone)'
    },
    {
      id: 'toxo-duo',
      title: 'CNS Toxoplasmosis (Ring-enhancing lesion)',
      drugs: ['pcp-toxo', 'tmpsmx'],
      drugNames: 'Pyrimethamine + Sulfadiazine + Leucovorin',
      bossId: 'hook',
      why: 'ต้องให้ Leucovorin (Folinic acid) คู่กันเสมอเพื่อป้องกันภาวะไขกระดูกฝ่อจาก Pyrimethamine'
    },
    {
      id: 'crab-idsa-duo',
      title: 'CRAB แนวทาง IDSA รุ่นใหม่',
      drugs: ['sul-durlo', 'mero-imi'],
      drugNames: 'Sulbactam-Durlobactam + Carbapenem',
      bossId: 'maleficent',
      why: 'Durlobactam ปกป้อง Sulbactam จากเอนไซม์ดื้อยา เพื่อให้จับ PBP1/3 ของ CRAB ได้เต็มประสิทธิภาพ'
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
      leftLabel: 'Tetracyclines / FQ / DTG / Baloxavir',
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
    },
    {
      id: 'rif-cyp',
      drugId: 'tb-rif',
      leftLabel: 'Rifampicin (CYP Inducer แรง)',
      rightLabel: 'ยาคุม · Warfarin · ยาต้าน HIV',
      type: 'Potent CYP450 Induction',
      danger: 'ระดับยาอื่นตกลงจนรักษาไม่ได้ผล!',
      why: 'Rifampicin เร่งเอนไซม์ CYP แรงมาก ทำให้ยาคุมกำเนิดพลาด/ตั้งครรภ์ หรือ Warfarin/ART ไม่ได้ผล ต้องเปลี่ยนยาหรือปรับโดส'
    },
    {
      id: 'paxlovid-cyp',
      drugId: 'covid',
      leftLabel: 'Paxlovid (Ritonavir)',
      rightLabel: 'Simvastatin · Tacrolimus · DOACs',
      type: 'Potent CYP3A4 Inhibition',
      danger: 'พิษจากยาอื่นพุ่งสูงรุนแรง!',
      why: 'Ritonavir ยับยั้ง CYP3A4 แรงมาก เสี่ยงกล้ามเนื้อสลาย (Rhabdomyolysis) หรือเลือดออกรุนแรง ต้องเช็ค Drug interaction ทุกครั้ง'
    },
    {
      id: 'g6pd-traps',
      drugId: 'dapsone',
      leftLabel: 'Dapsone / Primaquine / TMP-SMX',
      rightLabel: 'ผู้ป่วย G6PD Deficiency',
      type: 'Pharmacogenetic Contraindication',
      danger: 'Acute Hemolytic Anemia!',
      why: 'กระตุ้นภาวะเม็ดเลือดแดงแตกเฉียบพลัน (และ Dapsone เสี่ยง Methemoglobinemia เด่นใน B4) ต้องตรวจคัดกรอง G6PD ก่อนให้!'
    },
    {
      id: 'echino-crypto',
      drugId: 'echino',
      leftLabel: 'Echinocandins / Tigecycline',
      rightLabel: 'Cryptococcus / UTI & Bacteremia',
      type: 'Exam Trap / Blind Spot',
      danger: 'รักษาไม่ได้ผล (จุดบอดยา)!',
      why: 'Echinocandins ไม่คลุม Cryptococcus และไม่เข้า CSF/UTI · Tigecycline ขับทางน้ำดี ระดับยาในปัสสาวะ/เลือดต่ำ ห้ามใช้ใน UTI/Bacteremia!'
    }
  ];

  // Evolution Chains for Evolution Tree View (with expandable MOA & Key Exam Takeaways!)
  const EVO_CHAINS = [
    {
      id: 'penicillin', title: 'สาย Penicillins (Eevee Branching)', desc: 'แตกสายจาก Pen G/V ไปเป็นเกราะ MSSA และสายขยายสเปกตรัม + BLI',
      moa: 'จับกับ Penicillin-Binding Proteins (PBPs) ยับยั้งการเชื่อม Peptidoglycan cross-linking ที่ผนังเซลล์แบคทีเรีย (Bactericidal, Time-dependent: %fT>MIC)',
      keyPoints: [
        'แพ้ยาแบบ Type I (Anaphylaxis) และระวัง Jarisch-Herxheimer ใน Syphilis/Leptospirosis',
        'เจอ MSSA ให้ De-escalate มาเป็น Cloxacillin · เจอ Listeria ใช้ Ampicillin · เจอ Actinomyces ใช้ Penicillin/Amoxi',
        'คู่หู BLI (Clavulanate/Sulbactam/Tazobactam) ช่วยกัน beta-lactamase · High-dose Ampi-Sulbactam สู้ CRAB ได้'
      ],
      members: ['pen-gv', 'cloxa', 'amoxi']
    },
    {
      id: 'ceph', title: 'สาย Cephalosporins (Gen 1 → Gen 5)', desc: 'โตเป็นขั้นจาก Gram+ สู่ Gram- / CNS / Pseudomonas และ MRSA',
      moa: 'Beta-lactam จับ PBP ยับยั้งการสร้างผนังเซลล์ (Bactericidal, Time-dependent) โครงสร้างทน Penicillinase ได้ดีกว่า Penicillin ทั่วไป',
      keyPoints: [
        'กฎ LAME (เชื้อที่ Cephalosporin รุ่น 1–4 ไม่คลุม): Listeria, Atypicals, MRSA (ยกเว้น Gen 5 Ceftaroline), Enterococci',
        'จำตัวเด่นเฉพาะทาง: Gen 2 Cefoxitin = Anaerobe · Gen 3 Ceftriaxone = CNS/ไม่ปรับไต (ไม่ Pseudo) · Ceftazidime = Pseudo · Gen 4 Cefepime = Pseudo+AmpC · Gen 5 Ceftaroline = MRSA (ไม่ Pseudo)',
        'Ceftriaxone ขับทางน้ำดีเป็นหลัก ไม่ต้องปรับโดสไต แต่ห้ามผสม Ca²⁺ ในทารกแรกเกิด'
      ],
      members: ['ceph1', 'ceph2', 'ceph3', 'ceph45']
    },
    {
      id: 'carbapenem', title: 'สาย Carbapenems', desc: 'ต้าน ESBL ตัวท็อป — แยกตัวคลุม Pseudomonas vs q24h ไม่คลุม Pseudo',
      moa: 'Beta-lactam ที่ทนทานต่อ ESBL และ AmpC สูงมาก จับ PBP ยับยั้งผนังเซลล์ครอบคลุมทั้ง Gram+, Gram− และ Anaerobes (Bactericidal, Time-dependent)',
      keyPoints: [
        'Drug of choice สำหรับ ESBL-producing Enterobacterales (ไม่ใช้ Pip-Tazo เดี่ยวใน ESBL bacteremia ตาม MERINO trial)',
        'Meropenem: Extended infusion 3–4 ชม. ใน sepsis & ปลอดภัยใน CNS · Imipenem: เสี่ยงชักสูง + ต้องคู่ Cilastatin กันไต',
        'Ertapenem ฉีดวันละครั้ง (q24h) สะดวก แต่ไม่คลุม Pseudomonas และ Acinetobacter!'
      ],
      members: ['mero-imi', 'erta']
    },
    {
      id: 'glycopeptide', title: 'สาย Glycopeptides', desc: 'จอมพลังทุบ MRSA (Vancomycin IV/PO & Teicoplanin IV/IM)',
      moa: 'จับปลาย D-Ala-D-Ala ของ Peptidoglycan precursor ขัดขวางการต่อสายผนังเซลล์ (โมเลกุลใหญ่ผ่าน Outer membrane ของ Gram− ไม่ได้ จึงคลุมเฉพาะ Gram+)',
      keyPoints: [
        'Vancomycin IV = MRSA · Vancomycin PO = C. difficile เท่านั้น (ไม่ดูดซึมเข้าเลือด)',
        'พิษเด่น 3 จุด: Red Man syndrome (หยด IV เร็ว), Ototoxicity, Nephrotoxicity (ทำ TDM: AUC/MIC)',
        'VRE ดื้อยาโดยเปลี่ยนปลายจาก D-Ala-D-Ala เป็น D-Ala-D-Lac · Teicoplanin ฉีด IM ได้และ Red Man น้อยกว่า'
      ],
      members: ['vanco', 'teico']
    },
    {
      id: 'novel_bl', title: 'สาย Novel BL/BLI (เชื้อดื้อยา ICU)', desc: 'DTR Pseudomonas · CRE (KPC/OXA-48/MBL) · CRAB (IDSA)',
      moa: 'ผสาน Beta-lactam รุ่นใหม่กับ Non-β-lactam β-lactamase inhibitor (Avibactam, Durlobactam) เพื่อเอาชนะเอนไซม์ดื้อยาระดับ Carbapenemase',
      keyPoints: [
        'DTR P. aeruginosa → Ceftolozane-tazobactam หรือ Ceftazidime-avibactam',
        'CRE ชนิด KPC / OXA-48 → Ceftazidime-avibactam · ถ้าเป็น MBL (NDM) → CAZ-AVI + Aztreonam!',
        'CRAB (A. baumannii ดื้อ Carbapenem) → Sulbactam-durlobactam + Carbapenem (IDSA) หรือ High-dose Ampi-Sulbactam + Colistin'
      ],
      members: ['ctol-tazo', 'caz-avi', 'sul-durlo']
    },
    {
      id: 'protein30', title: 'สาย 30S Inhibitors', desc: 'Aminoglycosides · Tetracyclines · Tigecycline (ห้าม UTI!)',
      moa: 'จับหน่วยย่อย 30S ของไรโบโซมแบคทีเรีย: Aminoglycosides ทำให้ mRNA อ่านผิด (Bactericidal) ส่วน Tetracyclines บล็อก tRNA ไม่ให้เข้า A-site (Bacteriostatic)',
      keyPoints: [
        'Aminoglycosides ต้องใช้ O₂ ขนส่งเข้าเซลล์ → ไม่คลุม Anaerobes เลย! พิษเด่น: หู + ไต + กล้ามเนื้อ (ห้ามใน MG)',
        'Tetracyclines (Doxycycline = DOC Scrub typhus) → ฟันเปลี่ยนสี (ห้ามเด็ก <8 ปี/คนท้อง), แพ้แดด, ห้ามกินพร้อมนม/Ca²⁺ Fe²⁺ Al³⁺',
        'Tigecycline ขยายสเปกตรัมสู้ MDR/CRAB แต่ห้ามใช้ใน UTI และ Bacteremia (ระดับยาในเลือด/ฉี่ต่ำ)'
      ],
      members: ['ag', 'tetra', 'tige']
    },
    {
      id: 'protein50', title: 'สาย 50S Inhibitors', desc: 'Macrolides · Clindamycin · Linezolid · Chloramphenicol',
      moa: 'จับหน่วยย่อย 50S ของไรโบโซม ยับยั้งการต่อสายเปปไทด์ (Peptidyl transferase / Translocation) หรือบล็อกการประกอบ 70S initiation complex (Linezolid)',
      keyPoints: [
        'Macrolides (Atypical/Pertussis): QT ยืด + ป่วน GI + ยับยั้ง CYP (ยกเว้น Azithromycin เบากว่า)',
        'Clindamycin: Anaerobe เหนือกระบังลม & ลด Toxin แต่ไม่ฆ่า C. diff แถมกระตุ้น C. diff colitis!',
        'Linezolid (MRSA/VRE/Nocardia): ตาพร่า + ชาปลายประสาท + PLT ต่ำ + ห้ามคู่ SSRI (Serotonin syndrome) · Chloramphenicol: Aplastic anemia & Gray baby'
      ],
      members: ['macro', 'clinda', 'linezolid', 'chloram']
    },
    {
      id: 'dna', title: 'สาย DNA / RNA & UTI', desc: 'Fluoroquinolones · Metronidazole · Fosfomycin',
      moa: 'ทำลายกรดนิวคลีอิกหรือผนังเซลล์ระยะต้น: FQ ยับยั้ง DNA Gyrase/Topo IV · Metronidazole สร้าง Free radicals ตัด DNA ในสภาวะไร้ออกซิเจน · Fosfomycin ยับยั้ง MurA',
      keyPoints: [
        'FQ: Cipro/Levo คลุม Pseudo (ยากินตัวเดียวที่คลุม Pseudo) แต่ Moxifloxacin ไม่คลุม Pseudo & ไม่ใช้ UTI · ระวังเอ็นร้อยหวายฉีก (ห้ามเด็ก ≤18), QT, ห้ามนม/แร่ธาตุ',
        'Metronidazole (GET GAP): ห้ามแอลกอฮอล์ (Disulfiram-like) และกับดักคลาสสิก = ไม่คลุม Actinomyces!',
        'Fosfomycin กิน 3g ซองเดียวจบใน Uncomplicated Cystitis (ไม่ใช้ใน Pyelonephritis)'
      ],
      members: ['fq', 'metro', 'fosfo']
    },
    {
      id: 'folate', title: 'สาย Anti-Folate & Polymyxin', desc: 'TMP-SMX (คู่หู 2 ขั้น) & Colistin (ไพ่ตาย CRAB/CRE)',
      moa: 'TMP-SMX ยับยั้งการสังเคราะห์ Folate 2 ขั้นตอนติดกัน (DHPS + DHFR) แบบเสริมฤทธิ์ · Colistin แทรกซึมทำลายเยื่อหุ้มเซลล์ Gram− แบบผงซักฟอก',
      keyPoints: [
        'TMP-SMX = ยาหลักของ Nocardia, S. maltophilia, PCP · พิษเด่น: ผื่นรุนแรง SJS/TEN, G6PD แตก, K⁺ สูง',
        'Colistin / Polymyxin B เก็บเป็นไพ่ตายสำหรับ CRAB/CRE พิษต่อไตและระบบประสาทสูงมาก',
        'Proteus, Providencia, Morganella, Serratia ดื้อต่อ Colistin โดยธรรมชาติ!'
      ],
      members: ['tmpsmx', 'colistin']
    },
    {
      id: 'tb', title: 'ทีม TB Squad (2IRZE / 4IR)', desc: 'Squirtle Squad 4 ตัวสูตรมาตรฐานรักษาวัณโรค',
      moa: 'โจมตี M. tuberculosis หลายเป้าหมายพร้อมกันเพื่อป้องกันดื้อยา: INH (Mycolic acid), RIF (RNA Pol), PZA (สภาวะกรดใน macrophage), EMB (Arabinosyltransferase)',
      keyPoints: [
        'จำพิษประจำตัว 4 สหาย: I = ขาด Vit B6 (ชัก/ชา) + ตับ · R = น้ำตาส้ม + เร่ง CYP แรง · Z = เกาต์/ยูริกสูง + ตับแรงสุด · E = ตาบอดสีแดง-เขียว (E=Eye) + ปรับไต',
        'I, R, Z เด่นเรื่อง Hepatotoxicity (ต้องเช็ค LFT) ส่วน E ไม่ค่อยพิษตับแต่ต้องปรับความถี่เมื่อไตเสื่อม',
        'ต้องให้ Vitamin B6 คู่ INH เสมอในกลุ่มเสี่ยง (คนท้อง, HIV, DM, ดื่มสุรา, ทุพโภชนาการ)'
      ],
      members: ['tb-inh', 'tb-rif', 'tb-pza', 'tb-emb']
    },
    {
      id: 'myco_extra', title: 'สาย MDR-TB & โรคเรื้อน (WHO MDT)', desc: 'Bedaquiline (MDR-TB) · Clofazimine & Dapsone (Leprosy)',
      moa: 'Bedaquiline ยับยั้ง ATP synthase ของเชื้อดื้อยา MDR-TB · Dapsone ยับยั้ง DHPS และ Clofazimine จับ DNA ของ M. leprae',
      keyPoints: [
        'WHO MDT โรคเรื้อน (B4): PB = Rif + Dapsone (6 เดือน) · MB = Rif + Dapsone + Clofazimine (12 เดือน)',
        'Bedaquiline ระวัง QT prolongation แรง · Clofazimine ทำให้ผิวคล้ำสีแดง-น้ำตาล',
        'Dapsone ออกสอบบ่อยเรื่อง Hemolysis ใน G6PD deficiency และ Methemoglobinemia!'
      ],
      members: ['beda', 'clofa', 'dapsone']
    },
    {
      id: 'fungal', title: 'สาย Antifungals (ยาต้านรา)', desc: 'Polyene (AmB) · Azoles · Echinocandins · Flucytosine',
      moa: 'เล็งเป้า Ergosterol (AmB เจาะรู, Azoles บล็อก CYP51) · ผนังเซลล์ β-1,3-Glucan (Echinocandins) · DNA/RNA (Flucytosine → 5-FU)',
      keyPoints: [
        'Cryptococcal meningitis (B3): Amphotericin B + Flucytosine (induction) → Fluconazole (maintenance)',
        'Invasive Aspergillus = Voriconazole (ระวังตาพร่า/แพ้แดด/CYP2C19) · Mucormycosis = AmB / Posaconazole / Isavuconazole',
        'Echinocandins ปลอดภัยสุดสำหรับ Invasive Candida แต่ไม่คลุม Cryptococcus/Mucor และเข้า CSF/ปัสสาวะน้อย · AmB ปลอดภัยสุดในหญิงตั้งครรภ์'
      ],
      members: ['ampho-b', 'azole', 'echino', 'flucyto']
    },
    {
      id: 'viral_herpes', title: 'สาย Antivirals — Herpes & CMV', desc: 'Acyclovir (Viral TK) · Ganciclovir (UL97) · Foscarnet (TK−)',
      moa: 'Nucleoside analogs ที่ต้องถูกเอนไซม์ไวรัส (Viral TK / UL97) เติมฟอสเฟตตัวแรกก่อนยับยั้ง Viral DNA Polymerase · ส่วน Foscarnet ยับยั้งตรงโดยไม่ง้อ Viral TK',
      keyPoints: [
        'Acyclovir (HSV encephalitis B3 / VZV B4): เลือกออกฤทธิ์เฉพาะเซลล์ติดเชื้อ · IV ระวัง Crystal nephropathy (ต้อง hydrate)',
        'Valacyclovir เป็น L-valyl prodrug ดูดซึมดีกว่า (54–70% vs 15–20%) กินน้อยครั้งกว่า',
        'HSV ดื้อ Acyclovir (TK−) หรือ CMV ดื้อ Ganciclovir (UL97−) → เปลี่ยนเป็น Foscarnet! (ระวังไต + Ca²⁺/Mg²⁺ ต่ำ)'
      ],
      members: ['acyl', 'ganci', 'foscarnet']
    },
    {
      id: 'viral_sys', title: 'สาย Antivirals — HIV · Flu · COVID-19', desc: 'HIV ART · Oseltamivir/Baloxavir · Nirmatrelvir-r/Remdesivir',
      moa: 'ยับยั้งวงจรไวรัสเฉพาะชนิด: HIV (Reverse transcriptase / Integrase / Protease), Flu (Neuraminidase / Endonuclease), COVID-19 (Mpro / RdRp)',
      keyPoints: [
        'HIV ART: TDF พิษไต/กระดูกมากกว่า TAF · ABC ตรวจ HLA-B*5701 ก่อนให้ · EFV ฝันร้าย · DTG ห้ามกินพร้อม cations 2+, 3+',
        'Influenza: เริ่มภายใน 48 ชม. (Baloxavir กินครั้งเดียว แต่ห้ามกินพร้อมนม/แร่ธาตุ 2+, 3+)',
        'Paxlovid (Nirmatrelvir-ritonavir): Ritonavir ยับยั้ง CYP3A4 แรงมาก ต้องเช็ค Drug interaction ทุกครั้ง!'
      ],
      members: ['hiv-art', 'flu', 'covid']
    },
    {
      id: 'parasite', title: 'สาย Antiparasitics (มาลาเรีย · พยาธิ · PCP)', desc: 'Artesunate/Primaquine · Albendazole/Ivermectin/PZQ · Pyrimethamine',
      moa: 'ทำลายปรสิตด้วย Free radicals (Artemisinins), ยับยั้ง Microtubule (Albendazole), เปิด Cl⁻ channel ทำให้พยาธิอัมพาต (Ivermectin) หรือเพิ่ม Ca²⁺ (Praziquantel)',
      keyPoints: [
        'Severe malaria = Artesunate IV (DOC) · เก็บ Hypnozoite ในตับ (P. vivax/ovale) = Primaquine (เช็ค G6PD & ห้ามคนท้อง!)',
        'Strongyloides = Ivermectin (DOC! คัดกรองก่อนให้ Steroid กัน Hyperinfection) · ใบไม้/ตืด = Praziquantel · ตัวกลม/NCC = Albendazole',
        'Toxoplasmosis: Pyrimethamine + Sulfadiazine ต้องให้คู่ Leucovorin (Folinic acid) กันไขกระดูกฝ่อเสมอ'
      ],
      members: ['artemisinin', 'helminth', 'pcp-toxo']
    }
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
