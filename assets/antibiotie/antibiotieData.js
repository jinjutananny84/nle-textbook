/* Antibiotie — Master Data Layer & Pokedrug Bridge (Phase 1)
 * Sources: MDCU Faculty Lectures (A1–A7, B1–B2) + bug-drug-data.json
 */
(function () {
  const SOURCES = {
    A1: { code: 'A1', label: 'A1 RS (อ.นพดล, 3050226/68)', url: 'https://drive.google.com/file/d/17oVNLVet3zqtYAQ1Sn1Cmrggk8a0y_pQ/view' },
    A2: { code: 'A2', label: 'A2 UTI (อ.นพดล, 3050228/68)', url: 'https://drive.google.com/file/d/1eNdtfh7GgNk8q3s1mrewH132UkdwxA1b/view' },
    A3: { code: 'A3', label: 'A3 GI (อ.นพดล, 3050308/69)', url: 'https://drive.google.com/file/d/1oTihSMcV1SN3ZQMqVdIugZwXjxG4_i_T/view' },
    A4: { code: 'A4', label: 'A4 Skin (อ.นพดล, 3050310/69)', url: 'https://drive.google.com/file/d/1UPxvIXhS2ud5cWLtRnRr1hdwVu3Hk1Jc/view' },
    A5: { code: 'A5', label: 'A5 STD (อ.นพดล, 3050314/69)', url: 'https://drive.google.com/file/d/1XJt55leBYGH3fSZLbMrNSRJN__bisP-r/view' },
    A6: { code: 'A6', label: 'A6 Systemic/ID (อ.นพดล, 3050318/69)', url: 'https://drive.google.com/file/d/1Wnw2IK7CRwCI3iRJcPxPOCI2hS60Oasg/view' },
    A7: { code: 'A7', label: 'A7 Fungus/Virus/Parasite (อ.นพดล, 3050318/69)', url: 'https://drive.google.com/file/d/1RTdGfa7707fq7lL1-9J5SMrBZ2qD36xz/view' },
    B1: { code: 'B1', label: 'B1 Principle Micro (อ.กันภัย, 3050214)', url: 'https://drive.google.com/file/d/1NjBvVRjn9sItf-1hBooiasj3l_tCqmeL/view' },
    B2: { code: 'B2', label: 'B2 Principle Pharmaco (อ.นพดล, 3000370)', url: 'https://drive.google.com/file/d/1x9pr8wzxKNHRn1MA0Kkz2EdZM0BAUo8M/view' }
  };

  const TARGETS = [
    {
      id: 'cellwall',
      name: 'Cell Wall Synthesis',
      short: 'Cell Wall',
      th: 'ยับยั้งการสร้างผนังเซลล์',
      color: '#f97316',
      mode: 'Bactericidal',
      desc: 'จับ PBP หรือ D-Ala-D-Ala ทำให้ผนังเซลล์แตก — ไม่ได้ผลกับ Mycoplasma (ไม่มีผนังเซลล์)',
      examples: 'Penicillins · Cephalosporins · Carbapenems · Vancomycin · Fosfomycin'
    },
    {
      id: 'protein30s',
      name: 'Protein Synthesis (30S)',
      short: '30S',
      th: 'จับหน่วยย่อยไรโบโซม 30S',
      color: '#facc15',
      mode: 'AG = Cidal / Tetra = Static',
      desc: 'Aminoglycoside (concentration-dependent, ฆ่า G− เร็ว) และ Tetracycline/Doxycycline (Atypical, Rickettsia, Spirochete)',
      examples: 'Gentamicin · Amikacin · Doxycycline · Tigecycline'
    },
    {
      id: 'protein50s',
      name: 'Protein Synthesis (50S)',
      short: '50S',
      th: 'จับหน่วยย่อยไรโบโซม 50S',
      color: '#a78bfa',
      mode: 'Static (ลด Toxin ได้ดี)',
      desc: 'Macrolide เด่น Atypical/GI, Clindamycin เด่น Anaerobe+ลด Toxin (TSS), Linezolid เด่น MRSA/VRE',
      examples: 'Azithromycin · Clarithromycin · Clindamycin · Linezolid · Chloramphenicol'
    },
    {
      id: 'dna_folate',
      name: 'DNA / Folate Pathway',
      short: 'DNA/Folate',
      th: 'รบกวน DNA และการสร้าง Folate',
      color: '#38bdf8',
      mode: 'Cidal (FQ/Metro/Nitro) / Static (TMP-SMX)',
      desc: 'FQ ยับยั้ง DNA gyrase (ดูดซึม PO ดี), TMP-SMX ยับยั้ง folate (PCP/Nocardia/Melioidosis), Metronidazole ทำลาย DNA ของ Anaerobe',
      examples: 'Ciprofloxacin · Levofloxacin · TMP-SMX · Metronidazole · Nitrofurantoin'
    },
    {
      id: 'membrane',
      name: 'Cell Membrane',
      short: 'Membrane',
      th: 'ทำลายเยื่อหุ้มเซลล์โดยตรง',
      color: '#ec4899',
      mode: 'Bactericidal (Last-resort MDR)',
      desc: 'Colistin / Polymyxin B แทรกทำลายเยื่อหุ้มของ MDR Gram-negative (CRAB, CRE, DTR Pseudomonas) ระวังพิษไตและประสาท',
      examples: 'Colistin · Polymyxin B'
    },
    {
      id: 'non_bacterial',
      name: 'Antifungal · Antiviral · Anthelmintic',
      short: 'รา/ไวรัส/พยาธิ',
      th: 'ยาต้านเชื้อรา · ไวรัส · พยาธิ (A3/A5/A7)',
      color: '#34d399',
      mode: 'Specific Target',
      desc: 'ครอบคลุมยาสำคัญใน Immunocompromised host (AmB, Azoles, Echinocandins, Acyclovir/Ganciclovir) และยาถ่ายพยาธิ GI',
      examples: 'Amphotericin B · Fluconazole · Voriconazole · Acyclovir · Albendazole · Praziquantel · Ivermectin'
    }
  ];

  // 13 Coverage Bug Columns with Microbiology + Agar Plate Profiles
  const BUGS = [
    {
      id: 'strep',
      name: 'Streptococci',
      short: 'Strep',
      sub: 'GAS · S. pneumoniae',
      gram: 'Gram+',
      gramColor: '#a78bfa',
      accent: '#a78bfa',
      morphology: 'Gram+ cocci in pairs (lancet) or chains + polysaccharide capsule',
      hasAgar: true,
      agarTitle: 'Blood Agar · α / β-hemolysis',
      agarDesc: 'S. pneumoniae: α-hemolysis สีเขียว + ไว Optochin (P) · GAS: β-hemolysis วงใสชัดเจน + ไว Bacitracin',
      resistance: 'PISP/PRSP เปลี่ยน PBP → เพิ่มโดส Amoxicillin หรือข้ามไป Ceftriaxone; ดื้อ Macrolide สูงในไทย (NARST ~47%)',
      syndromes: ['Pharyngotonsillitis (GAS)', 'AOM / ABRS', 'CAP (Typical)', 'Erysipelas', 'Meningitis']
    },
    {
      id: 'mssa',
      name: 'MSSA',
      short: 'MSSA',
      sub: 'S. aureus (ไว Cloxa)',
      gram: 'Gram+',
      gramColor: '#a78bfa',
      accent: '#fbbf24',
      morphology: 'Gram+ cocci in grape-like clusters · Catalase+ · Coagulase+',
      hasAgar: true,
      agarTitle: 'Blood Agar · Golden β-hemolysis',
      agarDesc: 'โคโลนีสีเหลืองทอง (aureus) มีวงใส β-hemolysis รอบโคโลนีบน Blood Agar',
      resistance: 'สร้าง Penicillinase ทำลาย PenG/Amoxicillin → ต้องใช้ Cloxacillin / Cefazolin (รีบ De-escalate จาก Vanco เสมอ!)',
      syndromes: ['Cellulitis / Abscess', 'Impetigo / SSSS', 'Toxic Shock Syndrome (+Clinda)', 'Severe CAP เด็ก']
    },
    {
      id: 'mrsa',
      name: 'MRSA',
      short: 'MRSA',
      sub: 'ดื้อ β-lactam เกือบหมด',
      gram: 'Gram+',
      gramColor: '#a78bfa',
      accent: '#f43f5e',
      morphology: 'Gram+ cocci in clusters + โล่ PBP2a (mecA gene)',
      hasAgar: true,
      agarTitle: 'Blood Agar · Golden β-hemolysis + Cefoxitin-R',
      agarDesc: 'โคโลนีทอง β-hemolysis เหมือน MSSA แต่ดื้อ Cefoxitin disk (ตัวแทนตรวจ PBP2a)',
      resistance: 'เปลี่ยนเป้าหมายเป็น PBP2a → ดื้อ β-lactam ทุกตัวยกเว้น Ceftaroline; HA-MRSA ใช้ Vancomycin / Linezolid, CA-MRSA ใช้ TMP-SMX / Clinda',
      syndromes: ['HA-MRSA Bacteremia / C-line', 'FN + Cellulitis/Pneumonia', 'ฝีหนองไม่ตอบ Cephalexin']
    },
    {
      id: 'entero',
      name: 'Enterococci',
      short: 'Entero',
      sub: 'E. faecalis · E. faecium',
      gram: 'Gram+',
      gramColor: '#a78bfa',
      accent: '#818cf8',
      morphology: 'Gram+ cocci in short chains/pairs · ทนเกลือ/น้ำดี',
      hasAgar: true,
      agarTitle: 'Blood Agar · γ-hemolysis (ไม่ย่อยเม็ดเลือด)',
      agarDesc: 'โคโลนีเทาเล็ก γ-hemolysis (มักไม่แตก) โตได้ใน Bile Esculin (สีดำ)',
      resistance: 'Cephalosporin ทุก Gen (1–4) ไม่ครอบ Enterococci โดยธรรมชาติ! E. faecalis ไว Ampicillin/Nitrofurantoin; VRE ใช้ Linezolid',
      syndromes: ['Enterococcal UTI', 'Infective Endocarditis (Amp/PenG + AG)', 'Intra-abdominal']
    },
    {
      id: 'listeria',
      name: 'Listeria',
      short: 'Listeria',
      sub: 'L. monocytogenes',
      gram: 'Gram+',
      gramColor: '#a78bfa',
      accent: '#c084fc',
      morphology: 'Gram+ short rod (tumbling motility) · ทนเย็น',
      hasAgar: true,
      agarTitle: 'Blood Agar · Narrow β-hemolysis',
      agarDesc: 'โคโลนีเล็กวงใสแคบๆ บน Blood Agar (มักเจอในทารกแรกเกิด หญิงตั้งครรภ์ ผู้สูงอายุ >50 หรือภูมิต่ำ)',
      resistance: 'Cephalosporin ไม่ครอบ Listeria โดยธรรมชาติ! Drug of choice คือ Ampicillin (หรือ PenG)',
      syndromes: ['Neonatal Sepsis/Meningitis (Amp + Gent)', 'Meningitis ในผู้สูงอายุ/ภูมิต่ำ']
    },
    {
      id: 'gnr',
      name: 'Enteric GNR',
      short: 'GNR',
      sub: 'E. coli · Kleb · Proteus · Salm',
      gram: 'Gram-',
      gramColor: '#fb7185',
      accent: '#fb7185',
      morphology: 'Gram-negative rods (Enterobacterales)',
      hasAgar: true,
      agarTitle: 'MacConkey Agar · Pink (LF) / Pale (NLF)',
      agarDesc: 'E. coli / Klebsiella = Lactose Fermenter โคโลนีสีชมพูสดบน MacConkey · Salmonella / Shigella = NLF สีใส',
      resistance: 'สาย CA ทั่วไปไว 3rd gen ceph (Ceftriaxone), Nitrofurantoin/Fosfomycin (cystitis); ระวัง AmpC (Enterobacter) ดื้อ 3GC ระหว่างรักษา',
      syndromes: ['UTI / Pyelonephritis', 'Typhoid / NTS / Shigella', 'Liver abscess', 'Sepsis']
    },
    {
      id: 'hflu',
      name: 'H. influenzae / M. cat',
      short: 'H.flu',
      sub: 'Respiratory Gram-',
      gram: 'Gram-',
      gramColor: '#fb7185',
      accent: '#f472b6',
      morphology: 'Gram- coccobacilli (H. flu) · Gram- diplococci (M. catarrhalis)',
      hasAgar: true,
      agarTitle: 'Chocolate Agar (ต้องการ Factor X & V)',
      agarDesc: 'H. influenzae ไม่ขึ้นบน Blood agar ธรรมดา ต้องเพาะบน Chocolate agar (น้ำตาลเข้ม) เพราะต้องการ Hemin (X) + NAD (V)',
      resistance: 'สร้าง β-lactamase (H. flu ~50%, M. cat >90%) → อัปจาก Amoxicillin เป็น Amox/Clav หรือ 2nd/3rd gen Ceph',
      syndromes: ['AOM / ABRS', 'CAP', 'COPD exacerbation']
    },
    {
      id: 'esbl',
      name: 'ESBL Enterobacterales',
      short: 'ESBL',
      sub: 'กรรไกรตัด 3rd Gen Ceph',
      gram: 'Gram-',
      gramColor: '#fb7185',
      accent: '#f59e0b',
      morphology: 'Gram- rod + เอนไซม์ ESBL (Extended-Spectrum β-Lactamase)',
      hasAgar: true,
      agarTitle: 'MacConkey Pink + Double-Disk Synergy (Keyhole)',
      agarDesc: 'โคโลนีชมพูบน MacConkey + ตรวจยืนยันด้วย Keyhole effect ระหว่าง Ceftazidime/Cefotaxime กับ Clavulanate',
      resistance: 'ตัด Penicillin + Cephalosporin (รวม Ceftriaxone!) ขาดหมด → Pyelo/Sepsis ใช้ Carbapenem (Mero/Erta); Cystitis ใช้ Nitro/Fosfo ได้',
      syndromes: ['ESBL CA-UTI (~39% ในไทย)', 'Urosepsis / เคยได้ ATB ใน 3 เดือน', 'HA-UTI']
    },
    {
      id: 'pseudo',
      name: 'P. aeruginosa',
      short: 'Pseudo',
      sub: 'เกราะหนา + Efflux + เขียวน้ำทะเล',
      gram: 'Gram-',
      gramColor: '#fb7185',
      accent: '#14b8a6',
      morphology: 'Gram- rod, Oxidase+, Non-lactose fermenter, กลิ่นองุ่น',
      hasAgar: true,
      agarTitle: 'Mueller-Hinton · Pyocyanin เขียวน้ำทะเล + Metallic Sheen',
      agarDesc: 'สร้างสารสีเขียวน้ำทะเล (Pyocyanin) กระจายทั่วจานเพาะ + ผิววาวโลหะ และไม่หมักแลคโตสบน MacConkey',
      resistance: 'เกราะ porin แคบ + ปั๊ม Efflux → Ceftriaxone และ Ertapenem ไม่ได้! ต้องใช้ Pip/Tazo, Ceftazidime, Cefepime, Meropenem, Cipro, Amikacin',
      syndromes: ['Febrile Neutropenia (High risk)', 'Ecthyma gangrenosum', 'Hot tub folliculitis', 'HAP/VAP']
    },
    {
      id: 'acineto',
      name: 'Acinetobacter (CRAB)',
      short: 'Acineto',
      sub: 'A. baumannii (ICU Boss)',
      gram: 'Gram-',
      gramColor: '#fb7185',
      accent: '#e11d48',
      morphology: 'Gram- coccobacilli, Oxidase-, Non-fermenter',
      hasAgar: true,
      agarTitle: 'MacConkey · โคโลนีสีซีด/ม่วงจาง (Late/Non-LF)',
      agarDesc: 'โคโลนีกลมนูนสีซีดอมม่วงจางบน MacConkey; ใน รพ.ไทย (KCMH) ดื้อ Carbapenem (CRAB) สูงถึง 70–88%',
      resistance: 'CRAB ดื้อเกือบทุกกลุ่ม → IDSA 2024 แนะนำ Combination ≥2 ตัว: High-dose Sulbactam + Colistin/Polymyxin B (หรือ Minocycline)',
      syndromes: ['ICU VAP / Bacteremia', 'Nosocomial Septic Shock']
    },
    {
      id: 'anaerobe',
      name: 'Anaerobes',
      short: 'Anaerobe',
      sub: 'Bacteroides · Oral · (ไม่รวม C. diff)',
      gram: 'Anaerobe',
      gramColor: '#34d399',
      accent: '#34d399',
      morphology: 'โตเฉพาะที่ไร้ O₂ (ช่องปาก, ลำไส้, ฝี, แผลกัด)',
      hasAgar: true,
      agarTitle: 'Anaerobic Blood Agar · โตในตู้ไร้ O₂ (กลิ่นเหม็น)',
      agarDesc: 'ไม่ขึ้นในจานเพาะปกติที่มีออกซิเจน ต้องบ่มใน Anaerobic jar; Bacteroides fragilis (ใต้กระบังลม) ดื้อ Penicillin',
      resistance: 'เหนือกระบังลมใช้ Clindamycin/PenG/Amox-clav · ใต้กระบังลม (Bacteroides) ใช้ Metronidazole, Pip/Tazo, Carbapenem, Cefoxitin',
      syndromes: ['Liver abscess / Intra-abdominal', 'Animal/Human bite', 'Aspiration pneumonia', 'FN มีอาการท้อง']
    },
    {
      id: 'atypical',
      name: 'Atypical / Intracellular',
      short: 'Atypical',
      sub: 'Mycoplasma · Chlamydia · Legionella · Rickettsia',
      gram: 'Atypical',
      gramColor: '#38bdf8',
      accent: '#38bdf8',
      morphology: 'ไม่มีผนังเซลล์ (Mycoplasma) หรืออยู่ในเซลล์ (Legionella/Chlamydia/Rickettsia)',
      hasAgar: false,
      agarTitle: 'ไม่ขึ้นบนจานเพาะเชื้อทั่วไป (ไม่ย้อมติด Gram)',
      agarDesc: 'วินิจฉัยด้วย PCR / Serology (IgM) / Urinary Ag (Legionella) แทนการเพาะเชื้อบน Blood/MacConkey',
      resistance: 'β-lactam ทุกตัวไม่ได้ผลโดยธรรมชาติ! ใช้ Macrolide (Azithro), Doxycycline, หรือ Respiratory FQ (Levofloxacin)',
      syndromes: ['Atypical CAP', 'NGU / Chlamydia', 'Scrub & Murine Typhus (Eschar)', 'Legionella']
    },
    {
      id: 'spiro',
      name: 'Spirochetes',
      short: 'Spiro',
      sub: 'Syphilis · Leptospirosis',
      gram: 'Spirochete',
      gramColor: '#fbbf24',
      accent: '#fbbf24',
      morphology: 'เกลียวสว่านบางมาก (มองด้วย Dark-field microscopy)',
      hasAgar: false,
      agarTitle: 'เพาะเชื้อไม่ได้ (T. pallidum) / อาหารเลี้ยงพิเศษ (Lepto)',
      agarDesc: 'Syphilis วินิจฉัยด้วย Treponemal + RPR/VDRL; Leptospirosis ดูอาการ + IgM/PCR',
      resistance: 'ยังไว Penicillin G มาก! Syphilis = Benzathine PenG (ระวัง Jarisch-Herxheimer); Lepto = Doxy (mild) หรือ Ceftriaxone/PenG (severe)',
      syndromes: ['Syphilis (Primary/Secondary/Neuro)', 'Leptospirosis (Weil\'s)']
    }
  ];

  // Starter 18 core ward drugs for Year 4
  const STARTER_IDS = new Set([
    'pen_g', 'cloxacillin', 'dicloxacillin', 'amoxicillin', 'amox_clav', 'pip_tazo',
    'cefazolin', 'ceftriaxone', 'ceftazidime', 'cefepime', 'meropenem',
    'vancomycin', 'azithromycin', 'doxycycline', 'clindamycin',
    'ciprofloxacin', 'levofloxacin', 'tmp_smx', 'metronidazole', 'nitrofurantoin'
  ]);

  // Bridge mapping Antibiotie drug ID -> Pokedrug (PHARMAMON_DATA / POKEDRUG_SPLIT_DATA) ID
  const POKEDRUG_MAP = {
    pen_g: 'pen-gv',
    pen_v: 'pen-gv',
    cloxacillin: 'cloxa',
    dicloxacillin: 'cloxa',
    ampicillin: 'amoxi',
    amoxicillin: 'amoxi',
    amox_clav: 'amoxi',
    amp_sul: 'amoxi',
    pip_tazo: 'amoxi',
    cefazolin: 'ceph1',
    cephalexin: 'ceph1',
    cefuroxime: 'ceph2',
    cefoxitin: 'ceph2',
    ceftriaxone: 'ceph3',
    cefotaxime: 'ceph3',
    cefixime: 'ceph3',
    cefdinir: 'ceph3',
    ceftazidime: 'ceph3',
    cefepime: 'ceph45',
    ceftaroline: 'ceph45',
    meropenem: 'mero-imi',
    ertapenem: 'erta',
    vancomycin: 'vanco',
    azithromycin: 'macro',
    clarithromycin: 'macro',
    clindamycin: 'clinda',
    gentamicin: 'ag',
    amikacin: 'ag',
    doxycycline: 'tetra',
    tigecycline: 'tige',
    ciprofloxacin: 'fq',
    levofloxacin: 'fq',
    tmp_smx: 'tmpsmx',
    linezolid: 'linezolid',
    colistin: 'colistin',
    metronidazole: 'metro',
    nitrofurantoin: 'fosfo',
    fosfomycin: 'fosfo',
    chloramphenicol: 'chloram',
    amphotericin_b: 'ampho-b',
    fluconazole: 'azole',
    voriconazole: 'azole',
    echinocandin: 'echino',
    acyclovir: 'acyl',
    ganciclovir: 'ganci',
    albendazole: 'helminth',
    praziquantel: 'helminth',
    ivermectin: 'helminth'
  };

  function inferTarget(class_, subclass, id) {
    if (class_ === 'Antifungal' || class_ === 'Antiviral' || class_ === 'Anthelmintic') return 'non_bacterial';
    if (class_ === 'Beta-lactam' || class_ === 'Glycopeptide' || id === 'fosfomycin') return 'cellwall';
    if (class_ === 'Aminoglycoside' || class_ === 'Tetracycline' || class_ === 'Glycylcycline') return 'protein30s';
    if (class_ === 'Macrolide' || class_ === 'Lincosamide' || class_ === 'Oxazolidinone' || class_ === 'Phenicol') return 'protein50s';
    if (class_ === 'Polymyxin') return 'membrane';
    return 'dna_folate';
  }

  const RAW_DRUGS = [
    {
      id: 'pen_g', name: 'Penicillin G', fullName: 'Penicillin G (aqueous, benzathine, procaine)',
      class_: 'Beta-lactam', subclass: 'Natural penicillin', route: 'IV/IM',
      mechanism: 'cell wall: จับ PBP ยับยั้ง transpeptidation (bactericidal)',
      pkpd: 'time-dependent (T>MIC 40-50%)',
      coverage: { strep: 2, mssa: 0, mrsa: 0, entero: 2, listeria: 2, gnr: 0, hflu: 0, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 1, atypical: 0, spiro: 2 },
      key_uses: ['syphilis (benzathine 2.4 mU IM)', 'neurosyphilis (aqueous IV)', 'strep IE (+AG)', 'neonatal sepsis (+gentamicin)', 'tetanus', 'actinomycosis', 'leptospirosis รุนแรง'],
      adr: ['แพ้ยา', 'Jarisch-Herxheimer ใน syphilis'],
      notes: 'dose เป็น unit; 1 mg = 1667 unit', nlem: 'b', sources: ['B2', 'A5', 'A6']
    },
    {
      id: 'pen_v', name: 'Penicillin V', fullName: 'Penicillin V',
      class_: 'Beta-lactam', subclass: 'Natural penicillin', route: 'PO',
      mechanism: 'cell wall: จับ PBP ยับยั้ง transpeptidation (bactericidal)',
      pkpd: 'time-dependent (T>MIC 40-50%)',
      coverage: { strep: 2, mssa: 0, mrsa: 0, entero: 2, listeria: 2, gnr: 0, hflu: 0, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 1, atypical: 0, spiro: 2 },
      key_uses: ['strep pharyngitis', 'actinomycosis (step-down)'],
      adr: ['แพ้ยา'], notes: '', nlem: 'b', sources: ['B2', 'A6']
    },
    {
      id: 'cloxacillin', name: 'Cloxacillin', fullName: 'Cloxacillin',
      class_: 'Beta-lactam', subclass: 'Anti-staph penicillin', route: 'IV/PO',
      mechanism: 'cell wall: จับ PBP ยับยั้ง transpeptidation (bactericidal)',
      pkpd: 'time-dependent (T>MIC 40-50%)',
      coverage: { strep: 2, mssa: 2, mrsa: 0, entero: 0, listeria: 0, gnr: 0, hflu: 0, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 0, atypical: 0, spiro: 0 },
      key_uses: ['cellulitis', 'SSSS', 'TSS (+clindamycin)', 'CAP เด็กสงสัย S. aureus'],
      adr: ['แพ้ยา', 'phlebitis'], notes: 'ยาหลักสำหรับ MSSA (รีบ de-escalate จาก Vanco)', nlem: 'b', sources: ['B2', 'A4', 'A1']
    },
    {
      id: 'dicloxacillin', name: 'Dicloxacillin', fullName: 'Dicloxacillin',
      class_: 'Beta-lactam', subclass: 'Anti-staph penicillin', route: 'PO',
      mechanism: 'cell wall: จับ PBP ยับยั้ง transpeptidation (bactericidal)',
      pkpd: 'time-dependent (T>MIC 40-50%)',
      coverage: { strep: 2, mssa: 2, mrsa: 0, entero: 0, listeria: 0, gnr: 0, hflu: 0, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 0, atypical: 0, spiro: 0 },
      key_uses: ['cellulitis (PO step-down)', 'impetigo หลายแห่ง', 'abscess หลัง I&D'],
      adr: ['แพ้ยา'], notes: 'ห้ามใน actinomycosis', nlem: 'b', sources: ['B2', 'A4', 'A6']
    },
    {
      id: 'ampicillin', name: 'Ampicillin', fullName: 'Ampicillin',
      class_: 'Beta-lactam', subclass: 'Aminopenicillin', route: 'IV',
      mechanism: 'cell wall: จับ PBP ยับยั้ง transpeptidation (bactericidal)',
      pkpd: 'time-dependent (T>MIC 40-50%)',
      coverage: { strep: 2, mssa: 0, mrsa: 0, entero: 2, listeria: 2, gnr: 1, hflu: 1, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 1, atypical: 0, spiro: 1 },
      key_uses: ['erysipelas', 'CAP เด็ก', 'neonatal sepsis (+AG)', 'enterococcal UTI', 'Listeria meningitis'],
      adr: ['ผื่น (EBV)', 'แพ้ยา'], notes: 'step-down = amoxicillin', nlem: 'b', sources: ['B2', 'A1', 'A2', 'A4']
    },
    {
      id: 'amoxicillin', name: 'Amoxicillin', fullName: 'Amoxicillin',
      class_: 'Beta-lactam', subclass: 'Aminopenicillin', route: 'PO',
      mechanism: 'cell wall: จับ PBP ยับยั้ง transpeptidation (bactericidal)',
      pkpd: 'time-dependent: GAS 1g OD · PSSP 1g q12h · PISP 1g q8h',
      coverage: { strep: 2, mssa: 0, mrsa: 0, entero: 2, listeria: 2, gnr: 1, hflu: 1, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 1, atypical: 0, spiro: 1 },
      key_uses: ['strep pharyngitis (1 g OD)', 'AOM/ABRS', 'CAP OPD (high dose ถ้า PISP)', 'lepto mild', 'actinomycosis'],
      adr: ['ผื่น', 'GI'], notes: 'H. influenzae ~50% สร้าง β-lactamase; ไม่ได้ Mycoplasma', nlem: 'b', sources: ['B2', 'A1']
    },
    {
      id: 'amox_clav', name: 'Amox/Clav', fullName: 'Amoxicillin/clavulanate',
      class_: 'Beta-lactam', subclass: 'BL/BLI', route: 'PO/IV',
      mechanism: 'cell wall: จับ PBP + Clavulanate ยับยั้ง β-lactamase',
      pkpd: 'time-dependent (T>MIC 40-50%)',
      coverage: { strep: 2, mssa: 2, mrsa: 0, entero: 2, listeria: 1, gnr: 2, hflu: 2, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 2, atypical: 0, spiro: 0 },
      key_uses: ['ABRS (high dose ถ้าเสี่ยงดื้อ)', 'หมา/แมว/คนกัด (DOC)', 'cystitis (alt)', 'UTI เด็ก', 'FN low risk (+cipro)'],
      adr: ['ท้องเสีย', 'ตับอักเสบ'], notes: 'ครอบ GAS, PSSP, Hi, Mcat, MSSA, Anaerobe', nlem: 'b', sources: ['B2', 'A1', 'A2', 'A4', 'A6']
    },
    {
      id: 'amp_sul', name: 'Amp/Sulbactam', fullName: 'Ampicillin/sulbactam',
      class_: 'Beta-lactam', subclass: 'BL/BLI', route: 'IV',
      mechanism: 'cell wall: จับ PBP + Sulbactam (มีฤทธิ์ต่อ Acinetobacter)',
      pkpd: 'time-dependent (T>MIC 40-50%)',
      coverage: { strep: 2, mssa: 2, mrsa: 0, entero: 2, listeria: 1, gnr: 2, hflu: 2, esbl: 0, pseudo: 0, acineto: 1, anaerobe: 2, atypical: 0, spiro: 0 },
      key_uses: ['CAP IPD (+macrolide)', 'CRAB (high-dose sulbactam + อีกตัว)'],
      adr: ['แพ้ยา'], notes: 'sulbactam มีฤทธิ์ตรงต่อ Acinetobacter', nlem: 's', sources: ['B2', 'A1', 'A6']
    },
    {
      id: 'pip_tazo', name: 'Pip/Tazo', fullName: 'Piperacillin/tazobactam',
      class_: 'Beta-lactam', subclass: 'Anti-pseudomonal penicillin + BLI', route: 'IV',
      mechanism: 'cell wall: จับ PBP + Tazobactam (bactericidal)',
      pkpd: 'time-dependent; extended infusion 3-4 ชม. ใน sepsis',
      coverage: { strep: 2, mssa: 2, mrsa: 0, entero: 1, listeria: 1, gnr: 2, hflu: 2, esbl: 1, pseudo: 2, acineto: 1, anaerobe: 2, atypical: 0, spiro: 0 },
      key_uses: ['nosocomial G− infection', 'febrile neutropenia high risk', 'liver abscess', 'intra-abdominal'],
      adr: ['แพ้ยา', 'พิษไตเพิ่มเมื่อใช้คู่ Vancomycin'], notes: 'ได้ทั้ง Pseudomonas + Anaerobe + MSSA', nlem: 's', sources: ['B2', 'A6', 'A3']
    },
    {
      id: 'cefazolin', name: 'Cefazolin', fullName: 'Cefazolin',
      class_: 'Beta-lactam', subclass: 'Cephalosporin 1st gen', route: 'IV',
      mechanism: 'cell wall: จับ PBP (bactericidal)',
      pkpd: 'time-dependent (T>MIC 40-50%)',
      coverage: { strep: 2, mssa: 2, mrsa: 0, entero: 0, listeria: 0, gnr: 1, hflu: 0, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 0, atypical: 0, spiro: 0 },
      key_uses: ['surgical prophylaxis (ส่วนใหญ่)', 'cellulitis IV', 'SSSS/TSS'],
      adr: ['แพ้ยา'], notes: 'Ceph ทุกตัวไม่ได้ Listeria/Enterococci (ยกเว้น Ceftaroline)', nlem: 'b', sources: ['B2', 'A4']
    },
    {
      id: 'cephalexin', name: 'Cephalexin', fullName: 'Cephalexin',
      class_: 'Beta-lactam', subclass: 'Cephalosporin 1st gen', route: 'PO',
      mechanism: 'cell wall: จับ PBP (bactericidal)',
      pkpd: 'time-dependent (T>MIC 40-50%)',
      coverage: { strep: 2, mssa: 2, mrsa: 0, entero: 0, listeria: 0, gnr: 1, hflu: 0, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 0, atypical: 0, spiro: 0 },
      key_uses: ['cellulitis PO', 'impetigo', 'UTI ที่รู้ว่าไว', 'lobar nephronia step-down'],
      adr: ['แพ้ยา'], notes: 'ห้ามใน actinomycosis', nlem: 'b', sources: ['B2', 'A4', 'A2']
    },
    {
      id: 'cefuroxime', name: 'Cefuroxime', fullName: 'Cefuroxime',
      class_: 'Beta-lactam', subclass: 'Cephalosporin 2nd gen', route: 'IV/PO',
      mechanism: 'cell wall: จับ PBP (bactericidal)',
      pkpd: 'time-dependent (T>MIC 40-50%)',
      coverage: { strep: 2, mssa: 2, mrsa: 0, entero: 0, listeria: 0, gnr: 1, hflu: 2, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 0, atypical: 0, spiro: 0 },
      key_uses: ['RS infection', 'bite wound (alt + anti-anaerobe)'],
      adr: ['แพ้ยา'], notes: 'เพิ่ม H. influenzae / Moraxella จาก Gen 1', nlem: 's', sources: ['B2', 'A4']
    },
    {
      id: 'cefoxitin', name: 'Cefoxitin', fullName: 'Cefoxitin',
      class_: 'Beta-lactam', subclass: 'Cephamycin (2nd gen)', route: 'IV',
      mechanism: 'cell wall: จับ PBP (bactericidal)',
      pkpd: 'time-dependent (T>MIC 40-50%)',
      coverage: { strep: 2, mssa: 2, mrsa: 0, entero: 0, listeria: 0, gnr: 1, hflu: 1, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 2, atypical: 0, spiro: 0 },
      key_uses: ['prophylaxis colorectal/appendectomy', 'PID/mixed anaerobe'],
      adr: ['แพ้ยา'], notes: 'Cephamycin จุดเด่นคือครอบ Anaerobe', nlem: '', sources: ['B2']
    },
    {
      id: 'ceftriaxone', name: 'Ceftriaxone', fullName: 'Ceftriaxone',
      class_: 'Beta-lactam', subclass: 'Cephalosporin 3rd gen', route: 'IV/IM',
      mechanism: 'cell wall: จับ PBP (bactericidal)',
      pkpd: 'time-dependent; วันละครั้ง (2 g/day ใน pyelo/sepsis)',
      coverage: { strep: 2, mssa: 2, mrsa: 0, entero: 0, listeria: 0, gnr: 2, hflu: 2, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 0, atypical: 0, spiro: 2 },
      key_uses: ['CAP IPD (+macrolide)', 'pyelonephritis (2 g/day)', 'meningitis', 'purpura fulminans STAT', 'gonorrhea 1 g IM', 'typhoid/NTS bacteremia', 'lepto รุนแรง', 'liver abscess (+metronidazole)'],
      adr: ['แพ้ยา', 'biliary sludge'], notes: 'ระดับในปัสสาวะสูงมาก; ช่องโหว่: ไม่ได้ MRSA/Entero/Listeria/Pseudo/Anaerobe/Atypical', nlem: 'b', sources: ['B2', 'A1', 'A2', 'A3', 'A4', 'A5', 'A6']
    },
    {
      id: 'cefotaxime', name: 'Cefotaxime', fullName: 'Cefotaxime',
      class_: 'Beta-lactam', subclass: 'Cephalosporin 3rd gen', route: 'IV',
      mechanism: 'cell wall: จับ PBP (bactericidal)',
      pkpd: 'time-dependent (T>MIC 40-50%)',
      coverage: { strep: 2, mssa: 2, mrsa: 0, entero: 0, listeria: 0, gnr: 2, hflu: 2, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 0, atypical: 0, spiro: 2 },
      key_uses: ['CAP เด็ก', 'neonatal (แทน ceftriaxone)', 'meningitis'],
      adr: ['แพ้ยา'], notes: 'ปลอดภัยในทารกแรกเกิด (ไม่แย่งจับ albumin กับ bilirubin)', nlem: 'b', sources: ['B2', 'A1']
    },
    {
      id: 'cefixime', name: 'Cefixime', fullName: 'Cefixime',
      class_: 'Beta-lactam', subclass: 'Cephalosporin 3rd gen oral', route: 'PO',
      mechanism: 'cell wall: จับ PBP (bactericidal)',
      pkpd: 'time-dependent (T>MIC 40-50%)',
      coverage: { strep: 1, mssa: 1, mrsa: 0, entero: 0, listeria: 0, gnr: 2, hflu: 2, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 0, atypical: 0, spiro: 0 },
      key_uses: ['gonorrhea alt (800 mg + azithro)', 'DGI step-down', 'cystitis alt'],
      adr: ['GI'], notes: 'G+ อ่อน; ด้อยใน GC ช่องคอ', nlem: 's', sources: ['B2', 'A5', 'A2']
    },
    {
      id: 'cefdinir', name: 'Cefdinir / Cefditoren', fullName: 'Cefdinir / cefditoren',
      class_: 'Beta-lactam', subclass: 'Cephalosporin 3rd gen oral', route: 'PO',
      mechanism: 'cell wall: จับ PBP (bactericidal)',
      pkpd: 'time-dependent (T>MIC 40-50%)',
      coverage: { strep: 2, mssa: 2, mrsa: 0, entero: 0, listeria: 0, gnr: 2, hflu: 2, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 0, atypical: 0, spiro: 0 },
      key_uses: ['RS infection', 'switch therapy'],
      adr: ['GI'], notes: 'S. pneumoniae ไว cefdinir แค่ 58% (NARST)', nlem: '', sources: ['B2', 'A1']
    },
    {
      id: 'ceftazidime', name: 'Ceftazidime', fullName: 'Ceftazidime',
      class_: 'Beta-lactam', subclass: 'Anti-pseudomonal cephalosporin', route: 'IV',
      mechanism: 'cell wall: จับ PBP (bactericidal)',
      pkpd: 'time-dependent (T>MIC 40-50%)',
      coverage: { strep: 1, mssa: 1, mrsa: 0, entero: 0, listeria: 0, gnr: 2, hflu: 2, esbl: 0, pseudo: 2, acineto: 1, anaerobe: 0, atypical: 0, spiro: 0 },
      key_uses: ['FN high risk', 'melioidosis (intensive)', 'HA G− infection'],
      adr: ['แพ้ยา'], notes: 'G+ อ่อน; + avibactam ใช้กับ MDR', nlem: 'b', sources: ['B2', 'A4', 'A6']
    },
    {
      id: 'cefepime', name: 'Cefepime', fullName: 'Cefepime',
      class_: 'Beta-lactam', subclass: 'Cephalosporin 4th gen', route: 'IV',
      mechanism: 'cell wall: จับ PBP (bactericidal)',
      pkpd: 'time-dependent (T>MIC 40-50%)',
      coverage: { strep: 2, mssa: 2, mrsa: 0, entero: 0, listeria: 0, gnr: 2, hflu: 2, esbl: 0, pseudo: 2, acineto: 1, anaerobe: 0, atypical: 0, spiro: 0 },
      key_uses: ['FN high risk', 'AmpC-Enterobacterales pyelo', 'HA G− infection'],
      adr: ['neurotoxicity / ชัก (ไตเสื่อม)'], notes: 'ได้ทั้ง G+ (ดีกว่า Ceftazidime) + Pseudomonas + AmpC', nlem: 's', sources: ['B2', 'A2', 'A6']
    },
    {
      id: 'ceftaroline', name: 'Ceftaroline', fullName: 'Ceftaroline',
      class_: 'Beta-lactam', subclass: 'Anti-MRSA cephalosporin (5th)', route: 'IV',
      mechanism: 'cell wall: จับ PBP2a ได้! (bactericidal)',
      pkpd: 'time-dependent (T>MIC 40-50%)',
      coverage: { strep: 2, mssa: 2, mrsa: 2, entero: 1, listeria: 0, gnr: 2, hflu: 2, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 0, atypical: 0, spiro: 0 },
      key_uses: ['HA-MRSA (alt)'],
      adr: ['แพ้ยา'], notes: 'Cephalosporin ตัวเดียวที่ครอบ MRSA แต่ไม่ได้ Pseudomonas', nlem: '', sources: ['B2', 'A4']
    },
    {
      id: 'meropenem', name: 'Meropenem / Imi', fullName: 'Meropenem / imipenem',
      class_: 'Beta-lactam', subclass: 'Carbapenem', route: 'IV',
      mechanism: 'cell wall: จับ PBP ทน ESBL (bactericidal)',
      pkpd: 'time-dependent; high dose + extended infusion ใน sepsis',
      coverage: { strep: 2, mssa: 2, mrsa: 0, entero: 0, listeria: 1, gnr: 2, hflu: 2, esbl: 2, pseudo: 2, acineto: 1, anaerobe: 2, atypical: 0, spiro: 0 },
      key_uses: ['pyelo + sepsis/MDRO', 'ESBL', 'FN ที่แย่ลง/pneumonia', 'CRAB (คู่)', 'Nocardia (imipenem)'],
      adr: ['ชัก (imipenem สูงกว่า)'], notes: 'imipenem คู่ cilastatin; S. maltophilia ดื้อโดยธรรมชาติ; ไม่ครอบ MRSA/Atypical', nlem: 's', sources: ['B2', 'A2', 'A6']
    },
    {
      id: 'ertapenem', name: 'Ertapenem', fullName: 'Ertapenem',
      class_: 'Beta-lactam', subclass: 'Carbapenem', route: 'IV',
      mechanism: 'cell wall: จับ PBP ทน ESBL (bactericidal)',
      pkpd: 'วันละครั้ง; protein binding 85-95%',
      coverage: { strep: 2, mssa: 2, mrsa: 0, entero: 0, listeria: 0, gnr: 2, hflu: 2, esbl: 2, pseudo: 0, acineto: 0, anaerobe: 2, atypical: 0, spiro: 0 },
      key_uses: ['ESBL UTI', 'intra-abdominal'],
      adr: ['แพ้ยา'], notes: 'จำง่าย: "Ertapenem ไม่ได้ Pseudo, Acineto, C. diff"', nlem: 's', sources: ['B2', 'A3', 'A6']
    },
    {
      id: 'vancomycin', name: 'Vancomycin', fullName: 'Vancomycin',
      class_: 'Glycopeptide', subclass: 'Anti-MRSA', route: 'IV (PO สำหรับ C. diff)',
      mechanism: 'cell wall: จับ D-Ala-D-Ala (bactericidal)',
      pkpd: 'AUC/MIC ≥400 (MRSA); ต้อง TDM',
      coverage: { strep: 2, mssa: 2, mrsa: 2, entero: 1, listeria: 0, gnr: 0, hflu: 0, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 1, atypical: 0, spiro: 0 },
      key_uses: ['HA-MRSA', 'FN มี C-line/cellulitis/pneumonia', 'oral สำหรับ C. diff'],
      adr: ['Red man flushing/infusion reaction', 'nephrotoxic', 'ototoxic'], notes: 'PO ไม่ดูดซึม อยู่ในลำไส้; ถ้าผลขึ้น MSSA ให้รีบเปลี่ยนเป็น Cloxa/Cefazolin', nlem: 'ex (cap)', sources: ['B2', 'A3', 'A4', 'A6']
    },
    {
      id: 'azithromycin', name: 'Azithromycin', fullName: 'Azithromycin',
      class_: 'Macrolide', subclass: '15-membered', route: 'PO/IV',
      mechanism: 'protein synthesis 50S',
      pkpd: 'half-life ยาว เข้าเซลล์ดี',
      coverage: { strep: 1, mssa: 0, mrsa: 0, entero: 0, listeria: 0, gnr: 0, hflu: 1, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 0, atypical: 2, spiro: 1 },
      key_uses: ['atypical CAP (+β-lactam)', 'pertussis (1st line)', 'Campylobacter', 'Shigella', 'cholera single dose', 'scrub typhus', 'Legionella'],
      adr: ['GI', 'QT prolong/arrhythmia'], notes: 'M. pneumoniae ดื้อในเด็กไทย ~22%; S. pneumoniae ไว erythro แค่ 53%', nlem: 's', sources: ['B2', 'A1', 'A3', 'A5', 'A6']
    },
    {
      id: 'clarithromycin', name: 'Clarithro / Erythro', fullName: 'Clarithromycin / erythromycin / roxithromycin',
      class_: 'Macrolide', subclass: '14-membered', route: 'PO',
      mechanism: 'protein synthesis 50S', pkpd: '',
      coverage: { strep: 1, mssa: 0, mrsa: 0, entero: 0, listeria: 0, gnr: 0, hflu: 1, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 0, atypical: 2, spiro: 0 },
      key_uses: ['atypical', 'diphtheria (erythro)', 'NTM (clarithro)'],
      adr: ['GI', 'QT prolong', 'CYP3A4 inhibitor'], notes: '', nlem: 's', sources: ['B2', 'A1', 'A4']
    },
    {
      id: 'clindamycin', name: 'Clindamycin', fullName: 'Clindamycin',
      class_: 'Lincosamide', subclass: 'Anti-anaerobe / Anti-toxin', route: 'IV/PO',
      mechanism: 'protein synthesis 50S (ยับยั้งการสร้าง toxin)', pkpd: '',
      coverage: { strep: 2, mssa: 2, mrsa: 1, entero: 0, listeria: 0, gnr: 0, hflu: 0, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 2, atypical: 0, spiro: 0 },
      key_uses: ['SSTI แพ้ penicillin', 'TSS (ลด toxin)', 'CA-MRSA', 'bite wound (+cipro/TMP-SMX)', 'vanco→clinda PO switch'],
      adr: ['ผื่น', 'ท้องเสีย/C. diff colitis'], notes: 'inducible resistance ตรวจด้วย D-test', nlem: 'b', sources: ['B2', 'A4', 'B1']
    },
    {
      id: 'gentamicin', name: 'Gentamicin', fullName: 'Gentamicin',
      class_: 'Aminoglycoside', subclass: '30S', route: 'IV/IM',
      mechanism: 'protein synthesis 30S (bactericidal)',
      pkpd: 'concentration-dependent (Cpeak/MIC ≥10-12), วันละครั้ง, มี PAE',
      coverage: { strep: 0, mssa: 1, mrsa: 0, entero: 1, listeria: 0, gnr: 2, hflu: 1, esbl: 1, pseudo: 1, acineto: 0, anaerobe: 0, atypical: 0, spiro: 0 },
      key_uses: ['neonatal sepsis (+ampicillin)', 'synergy ใน IE', 'GC alt (240 IM + azithro)', 'UTI'],
      adr: ['ototoxic (ถาวร)', 'nephrotoxic', 'NM blockade'], notes: 'ไม่ดูดซึมทางปาก', nlem: 'b', sources: ['B2', 'A2', 'A5']
    },
    {
      id: 'amikacin', name: 'Amikacin', fullName: 'Amikacin',
      class_: 'Aminoglycoside', subclass: '30S', route: 'IV',
      mechanism: 'protein synthesis 30S (bactericidal)', pkpd: 'concentration-dependent',
      coverage: { strep: 0, mssa: 1, mrsa: 0, entero: 0, listeria: 0, gnr: 2, hflu: 1, esbl: 2, pseudo: 2, acineto: 1, anaerobe: 0, atypical: 0, spiro: 0 },
      key_uses: ['pyelo alt', 'cystitis single dose', 'FN + GNB bacteremia/pneumonia', 'Nocardia (คู่)', 'MDR G− combination'],
      adr: ['ototoxic', 'nephrotoxic'], notes: 'ทนเอนไซม์ดื้อยาดีกว่า Gentamicin', nlem: 'b', sources: ['A2', 'A6']
    },
    {
      id: 'doxycycline', name: 'Doxycycline', fullName: 'Doxycycline',
      class_: 'Tetracycline', subclass: '30S', route: 'PO/IV',
      mechanism: 'protein synthesis 30S', pkpd: 'อาหาร/นมลดการดูดซึม 20%',
      coverage: { strep: 1, mssa: 1, mrsa: 1, entero: 0, listeria: 0, gnr: 0, hflu: 1, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 0, atypical: 2, spiro: 2 },
      key_uses: ['scrub/murine typhus', 'leptospirosis + prophylaxis', 'NGU/chlamydia', 'syphilis แพ้ penicillin', 'MRMP', 'cholera', 'Doxy-PEP 200 mg'],
      adr: ['esophagitis', 'photosensitivity', 'ฟันเปลี่ยนสี (เลี่ยงเด็ก/ตั้งครรภ์)', 'จับ cation'],
      notes: 'ยาเทพสาย Tropical + STD + Atypical', nlem: 'b', sources: ['B2', 'A1', 'A3', 'A5', 'A6']
    },
    {
      id: 'tigecycline', name: 'Tigecycline', fullName: 'Tigecycline',
      class_: 'Glycylcycline', subclass: '30S', route: 'IV',
      mechanism: 'protein synthesis 30S', pkpd: '',
      coverage: { strep: 2, mssa: 2, mrsa: 2, entero: 2, listeria: 0, gnr: 2, hflu: 1, esbl: 2, pseudo: 0, acineto: 1, anaerobe: 2, atypical: 1, spiro: 0 },
      key_uses: ['MDR (สำรอง)'], adr: ['คลื่นไส้'], notes: 'ไม่ได้ Pseudomonas และระดับในเลือด/ปัสสาวะต่ำ', nlem: '', sources: ['B2']
    },
    {
      id: 'ciprofloxacin', name: 'Ciprofloxacin', fullName: 'Ciprofloxacin / norfloxacin / ofloxacin',
      class_: 'Fluoroquinolone', subclass: 'Anti-pseudomonal FQ', route: 'PO/IV',
      mechanism: 'DNA gyrase / topoisomerase II', pkpd: 'AUC/MIC ≥100 (G−); ดูดซึม PO ดีมาก (85%)',
      coverage: { strep: 0, mssa: 1, mrsa: 1, entero: 0, listeria: 0, gnr: 2, hflu: 2, esbl: 1, pseudo: 2, acineto: 1, anaerobe: 0, atypical: 1, spiro: 0 },
      key_uses: ['FN low risk (+amox/clav)', 'typhoid', 'Shigella/Campylobacter alt', 'cystitis 3 วัน (ถ้าไว)', 'CA-MRSA', 'hot tub folliculitis'],
      adr: ['tendinitis/ปวดข้อ', 'QT prolong', 'dysglycemia', 'hemolysis (G6PD)', 'จับ cation'],
      notes: 'ยารูปแบบกินเพียงตัวเดียวที่ครอบ Pseudomonas; Campylobacter ดื้อ 22%', nlem: 's', sources: ['B2', 'A2', 'A3', 'A4', 'A6']
    },
    {
      id: 'levofloxacin', name: 'Levofloxacin', fullName: 'Levofloxacin / moxifloxacin',
      class_: 'Fluoroquinolone', subclass: 'Respiratory FQ', route: 'PO/IV',
      mechanism: 'DNA gyrase / topoisomerase', pkpd: 'AUC-dependent',
      coverage: { strep: 2, mssa: 1, mrsa: 1, entero: 0, listeria: 0, gnr: 2, hflu: 2, esbl: 1, pseudo: 1, acineto: 0, anaerobe: 0, atypical: 2, spiro: 0 },
      key_uses: ['CAP IPD monotherapy', 'PRSP', 'Legionella', 'MRMP', 'S. maltophilia (คู่)'],
      adr: ['tendinitis', 'QT prolong', 'dysglycemia'], notes: 'S. pneumoniae ไว 99% (NARST); ระวัง mask TB!', nlem: 's', sources: ['A1', 'A2', 'A6']
    },
    {
      id: 'tmp_smx', name: 'TMP-SMX', fullName: 'Trimethoprim/sulfamethoxazole (Bactrim)',
      class_: 'Sulfonamide', subclass: 'Folate inhibitor', route: 'PO/IV',
      mechanism: 'ยับยั้งการสร้าง folate 2 ขั้นตอน', pkpd: 'ดูดซึม PO ดี',
      coverage: { strep: 1, mssa: 2, mrsa: 2, entero: 0, listeria: 1, gnr: 2, hflu: 1, esbl: 1, pseudo: 0, acineto: 0, anaerobe: 0, atypical: 0, spiro: 0 },
      key_uses: ['PCP treatment + prophylaxis', 'toxo prophylaxis', 'Nocardia', 'melioidosis eradication', 'CA-MRSA', 'ESBL UTI (ถ้าไว)', 'S. maltophilia'],
      adr: ['SJS/TEN', 'hemolysis (G6PD)', 'กดไขกระดูก', 'kernicterus ในทารก'], notes: 'ดื้อเพิ่มขึ้นในไทย', nlem: 'b', sources: ['B2', 'A2', 'A3', 'A4', 'A6', 'A7']
    },
    {
      id: 'linezolid', name: 'Linezolid', fullName: 'Linezolid',
      class_: 'Oxazolidinone', subclass: '50S (MRSA/VRE)', route: 'IV/PO',
      mechanism: 'protein synthesis 50S', pkpd: 'PO bioavailability ~100%',
      coverage: { strep: 2, mssa: 2, mrsa: 2, entero: 2, listeria: 0, gnr: 0, hflu: 0, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 0, atypical: 0, spiro: 0 },
      key_uses: ['HA-MRSA', 'VRE', 'FN + cellulitis/pneumonia'],
      adr: ['myelosuppression (ใช้ >2 สัปดาห์)', 'optic neuritis', 'lactic acidosis', 'MAO-I (serotonin syndrome)'],
      notes: '', nlem: 'ex', sources: ['B2', 'A4', 'A6']
    },
    {
      id: 'colistin', name: 'Colistin / Poly B', fullName: 'Colistin / polymyxin B',
      class_: 'Polymyxin', subclass: 'Cell membrane', route: 'IV',
      mechanism: 'ทำลาย cell membrane', pkpd: '',
      coverage: { strep: 0, mssa: 0, mrsa: 0, entero: 0, listeria: 0, gnr: 2, hflu: 0, esbl: 2, pseudo: 2, acineto: 2, anaerobe: 0, atypical: 0, spiro: 0 },
      key_uses: ['CRAB (คู่ high-dose sulbactam)', 'MDR G− (meropenem + colistin)', 'DTR Pseudomonas cystitis'],
      adr: ['nephrotoxic', 'neurotoxic'], notes: 'mcr-1 (ดื้อ colistin) พบในหมู → เนื้อหมู → คน', nlem: 'ex', sources: ['B2', 'A6']
    },
    {
      id: 'metronidazole', name: 'Metronidazole', fullName: 'Metronidazole',
      class_: 'Nitroimidazole', subclass: 'Anti-anaerobe', route: 'PO/IV',
      mechanism: 'ทำลาย DNA (ต้อง reduction ในเชื้อ anaerobe)', pkpd: 'ดูดซึม PO 80%',
      coverage: { strep: 0, mssa: 0, mrsa: 0, entero: 0, listeria: 0, gnr: 0, hflu: 0, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 2, atypical: 0, spiro: 0 },
      key_uses: ['C. diff (alt)', 'amebic liver abscess', 'liver abscess (+ceftriaxone)', 'Giardia', 'BV/trichomonas', 'FN มีอาการท้อง', 'bite wound (+alt)'],
      adr: ['metallic taste', 'disulfiram-like', 'peripheral neuropathy'], notes: 'Actinomyces ดื้อโดยธรรมชาติ!', nlem: 'b', sources: ['B2', 'A3', 'A4', 'A5', 'A6']
    },
    {
      id: 'nitrofurantoin', name: 'Nitrofurantoin', fullName: 'Nitrofurantoin',
      class_: 'Others', subclass: 'Urinary antiseptic', route: 'PO',
      mechanism: 'ทำลาย DNA ผ่าน reactive intermediates', pkpd: 'ระดับในเลือดต่ำ ใช้แค่ cystitis',
      coverage: { strep: 0, mssa: 1, mrsa: 0, entero: 2, listeria: 0, gnr: 2, hflu: 0, esbl: 2, pseudo: 0, acineto: 0, anaerobe: 0, atypical: 0, spiro: 0 },
      key_uses: ['uncomplicated cystitis 5 วัน (1st line ไทย 2568)', 'ESBL cystitis'],
      adr: ['คลื่นไส้', 'ปัสสาวะสีน้ำตาล'], notes: 'ห้ามใช้ใน Pyelonephritis (ระดับในเนื้อไต/เลือดต่ำ)', nlem: 'b', sources: ['A2']
    },
    {
      id: 'fosfomycin', name: 'Fosfomycin', fullName: 'Fosfomycin',
      class_: 'Others', subclass: 'Cell wall (early step)', route: 'PO',
      mechanism: 'ยับยั้ง enolpyruvate transferase', pkpd: 'ระดับในปัสสาวะสูง >48 ชม. (single dose)',
      coverage: { strep: 0, mssa: 1, mrsa: 0, entero: 2, listeria: 0, gnr: 2, hflu: 0, esbl: 2, pseudo: 0, acineto: 0, anaerobe: 0, atypical: 0, spiro: 0 },
      key_uses: ['cystitis single dose', 'ESBL E. coli cystitis'],
      adr: ['GI'], notes: 'นอกบัญชี แต่สะดวกมากใน cystitis', nlem: 'นอกบัญชี', sources: ['A2']
    },
    {
      id: 'chloramphenicol', name: 'Chloramphenicol', fullName: 'Chloramphenicol',
      class_: 'Phenicol', subclass: '50S', route: 'IV/PO',
      mechanism: 'protein synthesis 50S', pkpd: '',
      coverage: { strep: 2, mssa: 1, mrsa: 0, entero: 0, listeria: 0, gnr: 1, hflu: 2, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 2, atypical: 1, spiro: 1 },
      key_uses: ['rickettsia/typhoid (alt, เก่า)'],
      adr: ['aplastic anemia (irreversible)', 'gray baby'], notes: '', nlem: '', sources: ['B2', 'A6']
    },
    {
      id: 'amphotericin_b', name: 'Amphotericin B', fullName: 'Amphotericin B (AmB-D, liposomal)',
      class_: 'Antifungal', subclass: 'Polyene', route: 'IV',
      mechanism: 'จับ ergosterol → membrane รั่ว', pkpd: '',
      coverage: { strep: 0, mssa: 0, mrsa: 0, entero: 0, listeria: 0, gnr: 0, hflu: 0, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 0, atypical: 0, spiro: 0 },
      key_uses: ['empirical antifungal ใน FN', 'cryptococcal meningitis induction', 'mucor', 'invasive fungal เกือบทุกชนิด'],
      adr: ['เค/แมก/ไต/ไข้/สั่น/ซีด (hypoK, hypoMg, nephrotox, fever/chills, anemia)'],
      notes: '"นึกอะไรไม่ออก บอกแอมโฟ"; lipid form ไตพังน้อยกว่า', nlem: 's', sources: ['A7']
    },
    {
      id: 'fluconazole', name: 'Fluconazole', fullName: 'Fluconazole',
      class_: 'Antifungal', subclass: 'Azole', route: 'PO/IV',
      mechanism: 'ยับยั้ง 14-α-demethylase', pkpd: 'เข้า CSF ดี',
      coverage: { strep: 0, mssa: 0, mrsa: 0, entero: 0, listeria: 0, gnr: 0, hflu: 0, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 0, atypical: 0, spiro: 0 },
      key_uses: ['candida', 'cryptococcus (consolidation/maintenance)', 'VVC'],
      adr: ['CYP inhibitor (2C19 แรง, 3A4 ปานกลาง)'], notes: 'C. glabrata/krusei ดื้อ; ไม่ได้ Aspergillus/Mucor', nlem: 'b', sources: ['A7']
    },
    {
      id: 'voriconazole', name: 'Voriconazole', fullName: 'Voriconazole',
      class_: 'Antifungal', subclass: 'Azole', route: 'PO/IV',
      mechanism: 'ยับยั้ง 14-α-demethylase', pkpd: 'TDM trough 1–5.5 mg/L',
      coverage: { strep: 0, mssa: 0, mrsa: 0, entero: 0, listeria: 0, gnr: 0, hflu: 0, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 0, atypical: 0, spiro: 0 },
      key_uses: ['invasive aspergillosis (1st line ≥6 สัปดาห์)', 'prophylaxis'],
      adr: ['ตาพร่า', 'photosensitivity', 'CYP3A4 inhibitor แรง'], notes: '', nlem: 'ex', sources: ['A7']
    },
    {
      id: 'echinocandin', name: 'Echinocandins', fullName: 'Caspofungin / micafungin / anidulafungin',
      class_: 'Antifungal', subclass: 'Echinocandin', route: 'IV',
      mechanism: 'ยับยั้ง glucan ใน cell wall เชื้อรา', pkpd: 'ไม่เข้า CNS, ไม่ออกปัสสาวะ',
      coverage: { strep: 0, mssa: 0, mrsa: 0, entero: 0, listeria: 0, gnr: 0, hflu: 0, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 0, atypical: 0, spiro: 0 },
      key_uses: ['invasive candidiasis', 'salvage aspergillosis'],
      adr: ['ทนดี'], notes: 'ไม่เข้า CNS ไม่ออกปัสสาวะ', nlem: 'ex', sources: ['A7']
    },
    {
      id: 'acyclovir', name: 'Acyclovir / Vala', fullName: 'Acyclovir / valacyclovir',
      class_: 'Antiviral', subclass: 'Nucleoside analog', route: 'IV/PO',
      mechanism: 'ยับยั้ง herpes DNA polymerase', pkpd: 'valacyclovir bioavail 54-70% vs acyclovir PO 15-20%',
      coverage: { strep: 0, mssa: 0, mrsa: 0, entero: 0, listeria: 0, gnr: 0, hflu: 0, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 0, atypical: 0, spiro: 0 },
      key_uses: ['HSV', 'VZV', 'genital herpes'],
      adr: ['crystalline nephropathy (IV)'], notes: 'ไม่ใช้กับ CMV', nlem: 'b', sources: ['A7', 'A5']
    },
    {
      id: 'ganciclovir', name: 'Ganciclovir', fullName: 'Ganciclovir / valganciclovir',
      class_: 'Antiviral', subclass: 'Nucleoside analog', route: 'IV/PO',
      mechanism: 'ยับยั้ง herpes DNA polymerase', pkpd: '',
      coverage: { strep: 0, mssa: 0, mrsa: 0, entero: 0, listeria: 0, gnr: 0, hflu: 0, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 0, atypical: 0, spiro: 0 },
      key_uses: ['CMV'], adr: ['กดไขกระดูก'], notes: '', nlem: 'ex', sources: ['A7']
    },
    {
      id: 'albendazole', name: 'Albendazole', fullName: 'Albendazole / mebendazole',
      class_: 'Anthelmintic', subclass: 'Benzimidazole', route: 'PO',
      mechanism: 'β-tubulin inhibitor', pkpd: 'กินกับอาหารมัน (albendazole)',
      coverage: { strep: 0, mssa: 0, mrsa: 0, entero: 0, listeria: 0, gnr: 0, hflu: 0, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 0, atypical: 0, spiro: 0 },
      key_uses: ['ascariasis, hookworm, enterobiasis (วัน 0, 14)', 'cysticercosis (albendazole)'],
      adr: ['ตับ/เลือดถ้าใช้นาน'], notes: 'mebendazole ดูดซึมน้อย ใช้ในลำไส้', nlem: 'b', sources: ['A3']
    },
    {
      id: 'praziquantel', name: 'Praziquantel', fullName: 'Praziquantel',
      class_: 'Anthelmintic', subclass: 'Cestode / Trematode', route: 'PO',
      mechanism: 'Ca2+ influx → spastic paralysis', pkpd: '',
      coverage: { strep: 0, mssa: 0, mrsa: 0, entero: 0, listeria: 0, gnr: 0, hflu: 0, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 0, atypical: 0, spiro: 0 },
      key_uses: ['opisthorchiasis 25 mg/kg TID 1-2 วัน', 'taeniasis', 'schistosoma'],
      adr: ['ปวดท้อง', 'มึนงง'], notes: '', nlem: 'b', sources: ['A3']
    },
    {
      id: 'ivermectin', name: 'Ivermectin', fullName: 'Ivermectin',
      class_: 'Anthelmintic', subclass: 'Strongyloides / Scabies', route: 'PO',
      mechanism: 'Cl− channel → paralysis', pkpd: '',
      coverage: { strep: 0, mssa: 0, mrsa: 0, entero: 0, listeria: 0, gnr: 0, hflu: 0, esbl: 0, pseudo: 0, acineto: 0, anaerobe: 0, atypical: 0, spiro: 0 },
      key_uses: ['strongyloidiasis (ก่อนกดภูมิ)', 'scabies', 'filariasis'],
      adr: ['post-treatment reaction'], notes: '', nlem: 'b', sources: ['A3']
    }
  ];

  const DRUGS = RAW_DRUGS.map(d => Object.assign({}, d, {
    starter: STARTER_IDS.has(d.id),
    targetGroup: inferTarget(d.class_, d.subclass, d.id),
    pokedrugId: POKEDRUG_MAP[d.id] || ''
  }));

  const SYNDROMES = [
    { site: 'Pharyngotonsillitis', bugs: ['GAS'], empiric: ['amoxicillin 10 วัน'], alt: ['cephalexin', 'macrolide/clindamycin (แพ้ penicillin)'], src: 'A1' },
    { site: 'ABRS / AOM', bugs: ['S. pneumoniae', 'H. influenzae', 'M. catarrhalis'], empiric: ['amoxicillin หรือ amox/clav'], alt: ['high-dose amox/clav ถ้าเสี่ยงดื้อ'], src: 'A1' },
    { site: 'CAP ผู้ใหญ่ OPD', bugs: ['S. pneumoniae', 'atypical'], empiric: ['amoxicillin (หรือ doxy/macrolide)'], alt: [], src: 'A1' },
    { site: 'CAP ผู้ใหญ่ IPD', bugs: ['S. pneumoniae', 'H. influenzae', 'atypical'], empiric: ['ceftriaxone + azithromycin'], alt: ['levofloxacin เดี่ยว', 'beta-lactam + doxycycline'], src: 'A1' },
    { site: 'CAP เด็กรุนแรง', bugs: ['S. pneumoniae', 'H. influenzae', 'S. aureus'], empiric: ['ampicillin/cefotaxime/ceftriaxone IV (<1 เดือน: ampicillin + AG)'], alt: ['+cloxacillin ถ้าสงสัย S. aureus', '+macrolide ถ้า atypical'], src: 'A1' },
    { site: 'Uncomplicated cystitis หญิง', bugs: ['E. coli'], empiric: ['nitrofurantoin 5 วัน', 'fosfomycin single dose'], alt: ['oral 3rd gen ceph 7 วัน', 'amox/clav', 'AG single dose'], src: 'A2' },
    { site: 'Pyelonephritis ไม่มี sepsis', bugs: ['E. coli'], empiric: ['ceftriaxone'], alt: ['aminoglycoside'], src: 'A2' },
    { site: 'Pyelo + sepsis หรือ MDRO ใน 3 เดือน', bugs: ['E. coli ESBL'], empiric: ['meropenem/imipenem'], alt: ['aminoglycoside'], src: 'A2' },
    { site: 'Acute diarrhea (ส่วนใหญ่ไม่ให้ ATB)', bugs: ['Shigella', 'Campylobacter', 'NTS', 'V. cholerae', 'STEC'], empiric: ['Shigella/Campylobacter: azithromycin', 'cholera: doxy/azithro', 'NTS กลุ่มเสี่ยง: ceftriaxone'], alt: ['ห้ามให้ใน STEC (HUS)'], src: 'A3' },
    { site: 'C. difficile', bugs: ['C. difficile'], empiric: ['oral vancomycin หรือ fidaxomicin'], alt: ['metronidazole'], src: 'A3' },
    { site: 'Liver abscess', bugs: ['GNB', 'anaerobe', 'E. histolytica'], empiric: ['ceftriaxone + metronidazole'], alt: ['pip/tazo'], src: 'A3' },
    { site: 'Cellulitis', bugs: ['S. aureus', 'GAS'], empiric: ['cloxacillin/cefazolin IV → dicloxacillin/cephalexin PO'], alt: ['clindamycin'], src: 'A4' },
    { site: 'Animal bite', bugs: ['Pasteurella', 'staph', 'strep', 'anaerobe'], empiric: ['amox/clav'], alt: ['cefuroxime/cipro/TMP-SMX/doxy + clinda หรือ metronidazole'], src: 'A4' },
    { site: 'Toxic shock syndrome', bugs: ['S. aureus', 'GAS'], empiric: ['cloxacillin/cefazolin + clindamycin'], alt: ['IVIG'], src: 'A4' },
    { site: 'Melioidosis', bugs: ['B. pseudomallei'], empiric: ['ceftazidime (± TMP-SMX) หรือ meropenem'], alt: ['eradication: TMP-SMX 3-6 เดือน'], src: 'A4' },
    { site: 'Syphilis early', bugs: ['T. pallidum'], empiric: ['benzathine PenG 2.4 mU IM single'], alt: ['doxy 14 วัน', 'ceftriaxone'], src: 'A5' },
    { site: 'Gonorrhea', bugs: ['N. gonorrhoeae'], empiric: ['ceftriaxone 1 g IM single (ไทย 2567)'], alt: ['cefixime 800 mg + azithro 2 g'], src: 'A5' },
    { site: 'NGU / chlamydia', bugs: ['C. trachomatis'], empiric: ['doxycycline'], alt: ['azithromycin'], src: 'A5' },
    { site: 'Febrile neutropenia high risk', bugs: ['P. aeruginosa', 'Enterobacterales', 'MRSA (ถ้ามี C-line)'], empiric: ['pip/tazo หรือ cefepime หรือ ceftazidime หรือ carbapenem'], alt: ['+vanco (C-line/cellulitis/pneumonia)', '+AG & carbapenem (GNB bacteremia)', '+metronidazole (อาการท้อง)'], src: 'A6' },
    { site: 'Scrub/murine typhus', bugs: ['O. tsutsugamushi', 'R. typhi'], empiric: ['doxycycline'], alt: ['azithromycin'], src: 'A6' },
    { site: 'Leptospirosis', bugs: ['Leptospira'], empiric: ['mild: doxy; severe: ceftriaxone/PenG'], alt: [], src: 'A6' },
    { site: 'Typhoid', bugs: ['S. Typhi'], empiric: ['ceftriaxone หรือ ciprofloxacin'], alt: ['azithromycin'], src: 'A6' },
    { site: 'CRAB', bugs: ['A. baumannii (CR)'], empiric: ['high-dose sulbactam + colistin/minocycline'], alt: [], src: 'A6' },
    { site: 'PCP', bugs: ['P. jirovecii'], empiric: ['TMP-SMX (+steroid ถ้า PaO2 ≤70)'], alt: [], src: 'A7' },
    { site: 'Cryptococcal meningitis', bugs: ['Cryptococcus'], empiric: ['L-AmB 10 mg/kg ×1 + 5-FC + fluconazole 2 สัปดาห์'], alt: ['AmB-D + 5-FC'], src: 'A7' }
  ];

  const LADDERS = [
    {
      id: 'betalactam',
      title: 'Beta-Lactam Escalation Ladder (แคบ → กว้างสุด)',
      subtitle: 'เห็นชัดๆ ว่าขยับขึ้นทีละขั้นได้เชื้ออะไรเพิ่ม และยังคงมี "ช่องโหว่" ตรงไหน',
      steps: [
        { drugId: 'pen_g', note: 'ฐานเริ่มต้น: Strep, Entero, Listeria, Syphilis, Actinomyces', blind: 'ไม่ครอบ MSSA, GNR, Pseudo' },
        { drugId: 'amoxicillin', note: 'ขยายรับ H.flu / GNR ที่ไม่สร้าง β-lactamase', blind: 'ไม่ครอบ MSSA, H.flu ดื้อ (~50%), Anaerobe ใต้กระบังลม' },
        { drugId: 'amox_clav', note: 'เติม BLI! ปลดล็อก MSSA + H.flu + GNR + Anaerobe', blind: 'ไม่ครอบ MRSA, ESBL, Pseudomonas' },
        { drugId: 'ceftriaxone', note: 'ยาสามัญประจำวอร์ด: GNR ดีมาก + PRSP + Neisseria + CSF', blind: 'ไม่ครอบ MRSA, Entero, Listeria, ESBL, Pseudo, Anaerobe, Atypical' },
        { drugId: 'pip_tazo', note: 'สาย Nosocomial / FN: ปลดล็อก Pseudomonas + Anaerobe + MSSA', blind: 'ไม่ครอบ MRSA, Atypical, ESBL รุนแรง (แนะนำ Carbapenem)' },
        { drugId: 'meropenem', note: 'ปืนใหญ่ Carbapenem: ปลดล็อก ESBL + Pseudo + Anaerobe', blind: 'ยังไม่ได้ MRSA, Atypical, S. maltophilia, CRAB' }
      ]
    },
    {
      id: 'grampos',
      title: 'Gram-Positive & MRSA Ladder',
      subtitle: 'จาก Strep → MSSA → CA-MRSA → HA-MRSA / VRE (และอย่าลืม De-escalate!)',
      steps: [
        { drugId: 'pen_g', note: 'GAS, Strep viridans, Syphilis', blind: 'แพ้ Penicillinase ของ MSSA' },
        { drugId: 'cloxacillin', note: 'ทน Penicillinase → ยาหลัก MSSA (Cellulitis, Bacteremia)', blind: 'ไม่ได้ MRSA, GNR' },
        { drugId: 'cefazolin', note: 'IV MSSA + Surgical prophylaxis (ทนดี ฉีดง่ายกว่า Cloxa)', blind: 'ไม่ได้ MRSA, Enterococci, Listeria' },
        { drugId: 'clindamycin', note: 'G+ + Anaerobe + ลด Toxin (TSS) + CA-MRSA บางสายพันธุ์', blind: 'ระวัง D-test (inducible R) และ C. diff' },
        { drugId: 'vancomycin', note: 'ยาหลัก HA-MRSA (IV) และ C. diff (PO)', blind: 'ไม่ได้ G− เลย; ถ้าผลขึ้น MSSA ต้องรีบ De-escalate!' },
        { drugId: 'linezolid', note: 'ครอบ HA-MRSA + VRE (กิน PO ได้ 100%)', blind: 'ใช้เกิน 2 สัปดาห์ระวังกดไขกระดูก / Optic neuritis' }
      ]
    },
    {
      id: 'gramneg',
      title: 'Gram-Negative & MDRO Ladder',
      subtitle: 'ไล่จาก CA-GNR → Anti-Pseudomonal → AmpC → ESBL → CRAB',
      steps: [
        { drugId: 'ceftriaxone', note: 'CA-Pyelonephritis, Typhoid, G− Sepsis', blind: 'ไม่ได้ Pseudomonas, AmpC, ESBL' },
        { drugId: 'ceftazidime', note: 'ปลดล็อก Pseudomonas + Melioidosis (Intensive)', blind: 'G+ อ่อน, ไม่ได้ ESBL/Anaerobe' },
        { drugId: 'cefepime', note: 'Gen 4: ได้ G+ คืน + Pseudomonas + AmpC Enterobacterales', blind: 'ไม่ได้ ESBL, Anaerobe, MRSA' },
        { drugId: 'ertapenem', note: 'Carbapenem วันละครั้งสำหรับ ESBL UTI / Intra-abd', blind: 'ไม่ได้ Pseudomonas, Acinetobacter, C. diff' },
        { drugId: 'meropenem', note: 'ESBL + Pseudomonas + Anaerobe (Extended infusion ใน sepsis)', blind: 'ไม่ได้ CRAB, S. maltophilia, MRSA' },
        { drugId: 'colistin', note: 'Last-resort สำหรับ CRAB (คู่ High-dose Sulbactam) / CRE', blind: 'ไม่ได้ G+ เลย; พิษไตและประสาทสูง' }
      ]
    }
  ];

  // Persistent Mastery & RPG Store (ready for Phase 2 & 3 + Pokedrug Sync)
  const STORE_KEY = 'antibiotie_state_v1';
  const RANKS = [
    { lv: 1, minExp: 0, title: 'Extern ปี 4' },
    { lv: 2, minExp: 200, title: 'Extern ปี 5' },
    { lv: 3, minExp: 500, title: 'Intern' },
    { lv: 4, minExp: 900, title: 'Med Resident' },
    { lv: 5, minExp: 1400, title: 'ID Fellow' }
  ];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { exp: 0, stewardshipAvg: 100, drugMastery: {}, completedCases: {}, showAgar: true };
  }

  function saveState(st) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (_) {}
  }

  function getRank(exp) {
    let cur = RANKS[0];
    for (const r of RANKS) {
      if (exp >= r.minExp) cur = r;
    }
    return cur;
  }

  function getPokedrugEntry(drugId) {
    const drug = DRUGS.find(d => d.id === drugId);
    if (!drug) return null;
    const pmId = drug.pokedrugId;
    const PD = window.PHARMAMON_DATA;
    if (!PD || !PD.PHARMAMONS) return null;
    return PD.PHARMAMONS.find(m => m.id === pmId) || null;
  }

  window.ANTIBIOTIE_DATA = {
    SOURCES,
    TARGETS,
    BUGS,
    DRUGS,
    SYNDROMES,
    LADDERS,
    POKEDRUG_MAP,
    RANKS,
    loadState,
    saveState,
    getRank,
    getPokedrugEntry,
    byId: id => DRUGS.find(d => d.id === id) || null,
    bugById: id => BUGS.find(b => b.id === id) || null
  };
})();
