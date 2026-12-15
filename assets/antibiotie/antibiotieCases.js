/* Antibiotie — Phase 3: Ward Sim RPG Case Bank (35 Cases across 5 MDCU Wards)
 * Sources: MDCU Faculty Lectures (A1–A7, B1–B2, C4) + Thai Guidelines / IDSA (labeled 'นอกคณะ' where supplemented)
 */
(function () {
  const WARDS = [
    {
      id: 'ward1',
      num: 'Ward 1',
      name: 'OPD & Respiratory Ward',
      short: 'OPD & Resp',
      icon: '🫁',
      color: '#38bdf8',
      sources: ['A1'],
      desc: 'Strep pharyngitis · ABRS · CAP IPD · MRMP · CAP เด็กรุนแรง · Post-Flu CAP'
    },
    {
      id: 'ward2',
      num: 'Ward 2',
      name: 'Urinary & GI Ward',
      short: 'UTI & GI',
      icon: '🧪',
      color: '#34d399',
      sources: ['A2', 'A3'],
      desc: 'Cystitis · Uncomp Pyelo · ESBL UTI · Lobar nephronia · Campylobacter · C. diff · Liver abscess'
    },
    {
      id: 'ward3',
      num: 'Ward 3',
      name: 'Skin & STD Clinic',
      short: 'Skin & STD',
      icon: '🩹',
      color: '#f97316',
      sources: ['A4', 'A5'],
      desc: 'Cellulitis · CA-MRSA · Animal bite · TSS · Melioidosis · V. vulnificus NF · Syphilis · GC · DGI/PID'
    },
    {
      id: 'ward4',
      num: 'Ward 4',
      name: 'Systemic & Tropical Ward',
      short: 'Tropical',
      icon: '🌿',
      color: '#facc15',
      sources: ['A6'],
      desc: 'Typhoid · Scrub typhus · Severe Leptospirosis · Actinomycosis · Nocardiosis · Neonatal Sepsis'
    },
    {
      id: 'ward5',
      num: 'Ward 5',
      name: 'ICU & Immunocompromised Boss',
      short: 'ICU Boss',
      icon: '🚨',
      color: '#f43f5e',
      sources: ['A6', 'A7'],
      desc: 'Sepsis/Shock · High/Low-Risk FN · CRAB VAP · PCP (+Steroid) · Cryptococcus · Aspergillosis'
    }
  ];

  const CASES = [
    /* ======================== WARD 1: OPD & RESPIRATORY (A1) ======================== */
    {
      id: 'w1_strep_pharyngitis',
      wardId: 'ward1',
      order: 1,
      title: 'Strep Pharyngitis (Centor 4)',
      subtitle: 'เจ็บคอ ไข้สูง มีหนองที่ทอนซิล ไม่มีอาการไอ',
      difficulty: 'Normal',
      sources: ['A1'],
      patient: {
        name: 'น.ส. พลอย',
        ageSex: 'หญิง 19 ปี',
        setting: 'OPD อายุรกรรม',
        chiefComplaint: 'ไข้สูง เจ็บคอมาก กลืนลำบาก 2 วัน ไม่มีน้ำมูก ไม่มีไอ',
        vitals: 'BT 38.7°C · PR 98 · RR 18 · BP 114/72',
        pe: 'Tonsils 2+ bilateral with white exudates, tender anterior cervical LN, lungs clear',
        labs: 'Modified Centor Score = 4 (ไข้ + Exudate + Tender ant. cervical LN + ไม่มีไอ)',
        gramStain: 'Throat swab (ถ้าทำ): Gram+ cocci in chains',
        agarClue: 'Blood Agar: β-hemolysis วงใสชัดเจน · ไว Bacitracin'
      },
      step1: {
        prompt: 'Step 1 (Organ): ระบุตำแหน่งการติดเชื้อและความรุนแรง',
        options: [
          { id: 'a', label: 'Acute Bacterial Pharyngotonsillitis (OPD · Mild)', sub: 'Centor 4 เข้าได้กับ GAS — รักษาแบบผู้ป่วยนอก', correct: true, feedback: 'ถูกต้อง! Centor ≥4 มีโอกาสเป็น GAS สูง สามารถให้ยาปฏิชีวนะแบบ OPD ได้เลย' },
          { id: 'b', label: 'Viral Pharyngitis (ไม่ต้องให้ ATB)', sub: 'อาการหวัด ไอ มีน้ำมูก', correct: false, feedback: 'เคสนี้ไม่มีไอ ไม่มีน้ำมูก แต่มีไข้สูง + tonsillar exudate + tender cervical LN (Centor 4) จึงสงสัย GAS' },
          { id: 'c', label: 'Deep Neck Infection / Peritonsillar Abscess (IPD)', sub: 'อ้าปากไม่ได้ เสียงอู้อี้ ลิ้นไก่เอียง', correct: false, feedback: 'ตรวจร่างกายไม่มี trismus, uvula deviation หรือเสียง hot potato voice' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): เลือกเชื้อก่อโรคหลักที่สงสัย',
        multi: false,
        choices: [
          { bugId: 'strep', label: 'Streptococcus pyogenes (GAS)', sub: 'Gram+ cocci in chains · β-hemolysis', correct: true },
          { bugId: 'mssa', label: 'Staphylococcus aureus (MSSA)', sub: 'Gram+ cocci in clusters', correct: false },
          { bugId: 'atypical', label: 'Mycoplasma pneumoniae', sub: 'ไม่มีผนังเซลล์', correct: false },
          { bugId: 'anaerobe', label: 'Oral Anaerobes', sub: 'โตในที่ไร้ O₂', correct: false }
        ],
        explanation: 'GAS (Group A Streptococcus) เป็นเชื้อแบคทีเรียหลักของ Acute exudative pharyngitis และยังไม่เคยมีรายงานดื้อ Penicillin!'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): สั่งยาที่แคบและตรงจุดที่สุด (ระวัง Over-broad!)',
        allowCombo: false,
        drugPool: ['amoxicillin', 'pen_v', 'amox_clav', 'azithromycin', 'ceftriaxone', 'clindamycin'],
        optimalRegimens: [['amoxicillin'], ['pen_v']],
        acceptableRegimens: [],
        overbroadDrugs: ['amox_clav', 'ceftriaxone', 'azithromycin'],
        routes: ['PO', 'IV', 'IM'],
        correctRoute: 'PO',
        doseOptions: [
          { id: 'od', label: 'Amoxicillin 1 g PO OD (หรือ 500 mg BID) × 10 วัน', correct: true },
          { id: 'short', label: 'ให้แค่ 3–5 วัน พอไข้ลงก็หยุดได้เลย', correct: false },
          { id: 'high', label: 'ต้องให้ High-dose 1 g q8h เพราะ GAS ดื้อ Penicillin สูง', correct: false }
        ],
        masteryDrugs: ['amoxicillin', 'pen_v'],
        explanation: 'GAS ยังไว Penicillin 100%! Amoxicillin 1 g OD (หรือ Pen V) กินครบ 10 วัน เพื่อป้องกัน Acute Rheumatic Fever — การสั่ง Amox/Clav หรือ Azithro เป็น Over-broad (และ GAS ดื้อ Macrolide สูงในไทย)'
      },
      step4: {
        dayLabel: 'Day 3 Follow-up',
        cultureResult: 'Throat swab culture: Group A Streptococcus (Penicillin-S, Erythromycin-R)',
        clinicalUpdate: 'ไข้ลงแล้ว เจ็บคอลดลงมาก กินอาหารได้ปกติ ไม่มีผื่นแพ้ยา',
        actionPrompt: 'อาการดีขึ้นมากใน Day 3 — แผนการรักษาต่อคือ?',
        actionOptions: [
          { id: 'cont', label: 'กิน Amoxicillin / Pen V เดิมต่อให้ครบ 10 วัน', sub: 'แม้หายเจ็บคอแล้ว ต้องครบเพื่อกำจัดเชื้อและกัน ARF', correct: true, feedback: 'ถูกต้อง! ต้องกินครบ 10 วันเสมอเพื่อป้องกัน Acute Rheumatic Fever' },
          { id: 'stop', label: 'หยุดยาได้ทันทีใน Day 3 เพราะไข้ลงแล้ว', sub: 'ลดระยะเวลาใช้ยา', correct: false, feedback: 'ห้ามหยุดก่อน 10 วัน! จะเสี่ยง Eradication failure และเกิด Acute Rheumatic Fever' },
          { id: 'switch', label: 'เปลี่ยนเป็น Azithromycin 3 วัน จะได้กินน้อยลง', sub: 'สะดวกกว่า', correct: false, feedback: 'ผลเพาะเชื้อดื้อ Erythromycin/Macrolide อยู่แล้ว และไม่ควรเปลี่ยนจาก Narrow-spectrum ที่ได้ผลดี' }
        ],
        durationOptions: [
          { id: '10d', label: 'ครบ 10 วัน (มาตรฐานป้องกัน ARF)', correct: true },
          { id: '5d', label: '5 วัน', correct: false },
          { id: '14d', label: '14 วัน', correct: false }
        ],
        explanation: 'สไลด์ A1 เน้นย้ำ: GAS pharyngitis ต้องได้ Penicillin/Amoxicillin ครบ 10 วัน (หรือ Benzathine PenG IM 1 เข็มถ้ากลัวกินไม่ครบ)'
      },
      step5: {
        speaker: 'staff',
        speakerName: 'อ.นพดล (ID Staff)',
        questions: [
          {
            q: 'ถ้าคนไข้รายนี้มีประวัติ "แพ้ Penicillin แบบผื่นลมพิษไม่รุนแรง (Non-anaphylaxis)" และอยู่ไทย เลือกยาอะไรดี?',
            options: [
              { label: 'Cephalexin (1st gen Ceph) 10 วัน', correct: true, feedback: 'ถูกต้อง! แพ้แบบไม่รุนแรงใช้ 1st gen Ceph (Cephalexin) ได้ Cross-reactivity ต่ำมาก และไม่ติดปัญหาดื้อ Macrolide' },
              { label: 'Azithromycin เป็นตัวเลือกแรกเสมอ', correct: false, feedback: 'ในไทย GAS/Strep ดื้อ Macrolide ค่อนข้างสูง เลี่ยงถ้าใช้ Cephalexin ได้ (ถ้าแพ้แบบ Anaphylaxis ค่อยใช้ Clindamycin/Macrolide)' },
              { label: 'Ciprofloxacin PO 5 วัน', correct: false, feedback: 'Ciprofloxacin ไม่ครอบ Strep!' }
            ],
            pearl: 'GAS ไม่เคยดื้อ Penicillin · แพ้ไม่รุนแรง → Cephalexin · แพ้รุนแรง (Anaphylaxis) → Clindamycin / Macrolide'
          }
        ]
      }
    },

    {
      id: 'w1_abrs',
      wardId: 'ward1',
      order: 2,
      title: 'Acute Bacterial Rhinosinusitis (ABRS)',
      subtitle: 'น้ำมูกเขียวปวดโหนกแก้ม Double Sickening + เคยได้ Amox เดือนก่อน',
      difficulty: 'Normal',
      sources: ['A1'],
      patient: {
        name: 'นาย กิตติ',
        ageSex: 'ชาย 34 ปี',
        setting: 'OPD ENT / อายุรกรรม',
        chiefComplaint: 'เป็นหวัดมา 6 วัน เหมือนจะดีขึ้น แต่วันที่ 7 กลับมามีไข้สูง ปวดหน่วงโหนกแก้ม น้ำมูกข้นเขียว',
        vitals: 'BT 38.4°C · PR 92 · RR 18 · BP 122/76',
        pe: 'Maxillary sinus tenderness bilateral, purulent postnasal drip; ประวัติเคยได้ Amoxicillin เมื่อ 3 สัปดาห์ก่อน',
        labs: 'ไม่ต้องส่ง lab/imaging เพิ่มใน Uncomplicated ABRS',
        gramStain: 'เชื้อหลัก: S. pneumoniae (G+ diplococci) + H. influenzae (G- coccobacilli)',
        agarClue: 'Blood Agar (α-hemolysis) + Chocolate Agar (ต้องการ Factor X & V)'
      },
      step1: {
        prompt: 'Step 1 (Organ): อาการ "ดีขึ้นแล้วกลับแย่ลง (Double sickening)" เข้าได้กับภาวะใด?',
        options: [
          { id: 'a', label: 'Acute Bacterial Rhinosinusitis (ABRS) · มีความเสี่ยงเชื้อดื้อยา', sub: 'Double sickening + ได้ ATB ใน 1 เดือนที่ผ่านมา', correct: true, feedback: 'ถูกต้อง! เกณฑ์ ABRS คือ ≥10 วันไม่ดีขึ้น / Severe ≥3–4 วัน / หรือ Double sickening' },
          { id: 'b', label: 'Viral Rhinosinusitis (สังเกตอาการอย่างเดียว)', sub: 'ไม่ต้องให้ยาปฏิชีวนะ', correct: false, feedback: 'Double sickening เป็นเกณฑ์ชัดเจนของ Bacterial superinfection ที่ต้องได้ ATB' },
          { id: 'c', label: 'Invasive Fungal Sinusitis (Emergency)', sub: 'พบในเบาหวาน DKA / Neutropenia', correct: false, feedback: 'คนไข้แข็งแรงดี ไม่มีภาวะภูมิคุ้มกันต่ำหรือเนื้อตายสีดำในจมูก' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): เลือก 2 เชื้อหลักของ ABRS (ต้องระวัง β-lactamase!)',
        multi: true,
        choices: [
          { bugId: 'strep', label: 'S. pneumoniae', sub: 'G+ diplococci · เสี่ยง PISP', correct: true },
          { bugId: 'hflu', label: 'H. influenzae / M. catarrhalis', sub: 'G- · สร้าง β-lactamase 50–90%!', correct: true },
          { bugId: 'pseudo', label: 'P. aeruginosa', sub: 'เชื้อ รพ.', correct: false },
          { bugId: 'mrsa', label: 'MRSA', sub: 'ดื้อ β-lactam', correct: false }
        ],
        explanation: 'ABRS เกิดจาก S. pneumoniae, H. influenzae (~50% สร้าง β-lactamase) และ M. catarrhalis (>90% สร้าง β-lactamase)'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): คนไข้เคยได้ Amoxicillin เมื่อ 3 สัปดาห์ก่อน เลือกยาอะไร?',
        allowCombo: false,
        drugPool: ['amoxicillin', 'amox_clav', 'azithromycin', 'levofloxacin', 'ceftriaxone', 'clindamycin'],
        optimalRegimens: [['amox_clav']],
        acceptableRegimens: [['levofloxacin']],
        overbroadDrugs: ['ceftriaxone', 'levofloxacin'],
        routes: ['PO', 'IV', 'IM'],
        correctRoute: 'PO',
        doseOptions: [
          { id: 'hd', label: 'High-dose Amox/Clav (Amox 2 g q12h หรือ 875/125 mg + เสริม Amox)', correct: true },
          { id: 'std', label: 'Standard Amoxicillin เดี่ยว 500 mg TID', correct: false },
          { id: 'iv', label: 'ต้อง Admit ฉีด IV ทุกราย', correct: false }
        ],
        masteryDrugs: ['amox_clav'],
        explanation: 'เคยได้ ATB ใน 1 เดือนที่ผ่านมา → เสี่ยง PISP และ β-lactamase H. flu → เลือก High-dose Amox/Clav PO! (Levofloxacin เก็บไว้กรณีแพ้ β-lactam รุนแรง)'
      },
      step4: {
        dayLabel: 'Day 3 Follow-up',
        cultureResult: 'ไม่มีผลเพาะเชื้อ (OPD ABRS ไม่ต้องเจาะไซนัสเพาะเชื้อ)',
        clinicalUpdate: 'อาการปวดโหนกแก้มลดลง 80% ไข้ลงแล้ว น้ำมูกใสขึ้น กินยาได้ปกติ ไม่มีถ่ายเหลวรุนแรง',
        actionPrompt: 'Day 3 อาการดีขึ้นชัดเจน วางแผนต่ออย่างไร?',
        actionOptions: [
          { id: 'cont', label: 'กิน High-dose Amox/Clav ต่อจนครบ 5–7 วัน', sub: 'ผู้ใหญ่ Uncomplicated ABRS ใช้ 5–7 วัน', correct: true, feedback: 'ถูกต้อง! ผู้ใหญ่ Uncomplicated ABRS ตอบสนองดี ให้ครบ 5–7 วันพอ (เด็ก 10–14 วัน)' },
          { id: 'esc', label: 'เปลี่ยนเป็น Levofloxacin เพื่อคลุมให้กว้างขึ้น', sub: 'กันดื้อยา', correct: false, feedback: 'อาการดีขึ้นชัดเจนแล้ว ไม่จำเป็นต้องเปลี่ยนเป็น FQ (เสี่ยง tendinitis / mask TB)' },
          { id: 'ct', label: 'ส่ง CT Sinus ทุกรายก่อนหยุดยา', sub: 'เช็กว่าไซนัสใส', correct: false, feedback: 'ไม่จำเป็น! CT มักยังมีความหนาของเยื่อบุค้างอยู่ได้หลายสัปดาห์หลังหายแล้ว' }
        ],
        durationOptions: [
          { id: '5-7d', label: '5–7 วัน (ผู้ใหญ่)', correct: true },
          { id: '3d', label: '3 วัน', correct: false },
          { id: '21d', label: '21 วัน', correct: false }
        ],
        explanation: 'ABRS ผู้ใหญ่ที่ตอบสนองดีใน 72 ชม. ให้ครบ 5–7 วัน (สไลด์ A1 + IDSA)'
      },
      step5: {
        speaker: 'resident',
        speakerName: 'พี่ Resident ปี 2',
        questions: [
          {
            q: 'ทำไมเราไม่ใช้ Azithromycin เป็นยาหลักใน ABRS หรือ CAP OPD แบบเดี่ยวๆ ในไทย?',
            options: [
              { label: 'เพราะ S. pneumoniae ในไทยดื้อ Macrolide สูงมาก (NARST ~47%)', correct: true, feedback: 'แม่นมาก! ข้อมูล NARST ในสไลด์ A1: S. pneumoniae ไว Erythromycin แค่ ~53% เท่านั้น' },
              { label: 'เพราะ Azithromycin ไม่เข้าเนื้อเยื่อไซนัส', correct: false, feedback: 'Azithromycin เข้าเนื้อเยื่อได้ดีมาก แต่ปัญหาหลักคืออัตราการดื้อยาของ S. pneumoniae ในไทยสูง' },
              { label: 'เพราะ Azithromycin ฆ่า H. influenzae ไม่ได้เลย', correct: false, feedback: 'ปัญหาสำคัญที่สุดคือ S. pneumoniae ดื้อ Macrolide สูงในไทย' }
            ],
            pearl: 'NARST ไทย (A1): S. pneumoniae ไว Erythro แค่ ~53%, ไว Cefdinir แค่ ~58%, แต่ไว Levofloxacin 99% และ Amoxicillin High-dose ยังครอบ PISP ได้ดี'
          }
        ]
      }
    },

    {
      id: 'w1_cap_ipd',
      wardId: 'ward1',
      order: 3,
      title: 'CAP ผู้ใหญ่ Admit (CURB-65 = 2)',
      subtitle: 'ไข้สูง ไอเสมหะเหลือง หอบเหนื่อย CXR RLL consolidation',
      difficulty: 'Normal',
      sources: ['A1'],
      patient: {
        name: 'นาย สมชาย',
        ageSex: 'ชาย 67 ปี (HTN, ไม่มีประวัติ Admit ใน 3 เดือน)',
        setting: 'หอผู้ป่วยอายุรกรรม (IPD Non-ICU)',
        chiefComplaint: 'ไข้สูง หนาวสั่น ไอมีเสมหะสีเหลืองเขียว เหนื่อยหอบ 3 วัน',
        vitals: 'BT 39.0°C · PR 112 · RR 28 · BP 108/68 · SpO₂ 93% RA',
        pe: 'Crepitation + bronchial breath sound at RLL, alert & oriented',
        labs: 'WBC 16,400 (N 86%) · BUN 24 mg/dL · Cr 1.1 · CURB-65 = 2 (Age≥65 + BUN>19)',
        imaging: 'CXR: RLL lobar consolidation, no pleural effusion',
        gramStain: 'Sputum Gram stain: numerous PMN, Gram+ lancet-shaped diplococci',
        agarClue: 'Blood Agar: α-hemolysis สีเขียว + ไว Optochin (P)'
      },
      step1: {
        prompt: 'Step 1 (Organ): ระบุวินิจฉัยและระดับความรุนแรง',
        options: [
          { id: 'a', label: 'Community-Acquired Pneumonia (CAP) · IPD Non-ICU', sub: 'CURB-65 = 2, ต้อง Admit ให้ IV ATB (ยังไม่ถึงเกณฑ์ ICU)', correct: true, feedback: 'ถูกต้อง! CURB-65 = 2 ควร Admit Ward และให้ Empirical IV ATB สำหรับ IPD CAP' },
          { id: 'b', label: 'CAP · OPD รักษาแบบผู้ป่วยนอก', sub: 'ให้ยากินกลับบ้าน', correct: false, feedback: 'อายุ 67 + BUN 24 (CURB-65 = 2) + SpO₂ 93% ควร Admit ดูแลใน รพ.' },
          { id: 'c', label: 'Hospital-Acquired Pneumonia (HAP)', sub: 'ต้องคลุม Pseudomonas + MRSA ทันที', correct: false, feedback: 'คนไข้มาจากบ้าน ไม่มีประวัติ Admit หรือได้ IV ATB ใน 90 วัน จึงเป็น CAP' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): IPD CAP ต้องคลุมกลุ่มเชื้อใดบ้างในการสั่ง Empirical?',
        multi: true,
        choices: [
          { bugId: 'strep', label: 'S. pneumoniae (Typical)', sub: 'G+ diplococci · เชื้ออันดับ 1 ของ CAP', correct: true },
          { bugId: 'atypical', label: 'Atypical pathogens', sub: 'Mycoplasma / Chlamydophila / Legionella', correct: true },
          { bugId: 'pseudo', label: 'P. aeruginosa', sub: 'ไม่จำเป็นใน CAP ทั่วไปที่ไม่มี risk', correct: false },
          { bugId: 'mrsa', label: 'HA-MRSA', sub: 'ไม่มี risk factor', correct: false }
        ],
        explanation: 'CAP IPD ต้องคลุมทั้ง Typical (S. pneumoniae, H. influenzae) และ Atypical (Mycoplasma, Legionella) เสมอ!'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): สั่งยา Combo (หรือ Monotherapy ที่เหมาะสม) สำหรับ IPD CAP',
        allowCombo: true,
        drugPool: ['ceftriaxone', 'azithromycin', 'doxycycline', 'levofloxacin', 'meropenem', 'pip_tazo', 'vancomycin'],
        optimalRegimens: [['ceftriaxone', 'azithromycin'], ['ceftriaxone', 'doxycycline'], ['levofloxacin']],
        acceptableRegimens: [],
        overbroadDrugs: ['meropenem', 'pip_tazo', 'vancomycin'],
        routes: ['IV', 'PO', 'IV + PO'],
        correctRoute: 'IV + PO',
        doseOptions: [
          { id: 'std', label: 'Ceftriaxone 2 g IV OD + Azithromycin 500 mg PO/IV OD', correct: true },
          { id: 'mono', label: 'Ceftriaxone 2 g IV OD ตัวเดียวก็พอ ไม่ต้องคลุม Atypical', correct: false },
          { id: 'mero', label: 'Meropenem + Vancomycin กันเหนียวไว้ก่อน', correct: false }
        ],
        masteryDrugs: ['ceftriaxone', 'azithromycin'],
        explanation: 'CAP IPD (A1): Ceftriaxone + Macrolide (Azithromycin) หรือ Doxycycline · หรือ Respiratory FQ (Levofloxacin) เดี่ยว — การให้ Pip/Tazo หรือ Meropenem ใน CAP ที่ไม่มี risk Pseudomonas ถือว่า Over-broad!'
      },
      step4: {
        dayLabel: 'Day 3 Follow-up',
        cultureResult: 'Hemoculture ×2: No growth · Sputum C/S: S. pneumoniae (Penicillin-S, Ceftriaxone-S)',
        clinicalUpdate: 'ไข้ลงมา 37.1°C นาน >24 ชม., หายเหนื่อย SpO₂ 97% RA, กินอาหารทางปากได้ดี, WBC ลงเหลือ 9,800',
        actionPrompt: 'Day 3 อาการดีขึ้นและผลขึ้น Penicillin-S S. pneumoniae — ตัดสินใจอย่างไร?',
        actionOptions: [
          { id: 'ivpo', label: 'De-escalate + IV→PO Switch เป็น Amoxicillin PO (และครบ Azithro 3 วัน)', sub: 'เข้าเกณฑ์ IV-to-PO switch ครบทุกข้อ!', correct: true, feedback: 'ยอดเยี่ยม! Stewardship ระดับเทพ: ไข้ลง กินได้ ผลไว Penicillin → เปลี่ยนเป็น Amoxicillin PO กลับบ้านได้เลย' },
          { id: 'keepiv', label: 'นอนฉีด Ceftriaxone IV ต่อจนครบ 14 วัน', sub: 'ปลอดภัยกว่า', correct: false, feedback: 'นอน รพ. นานเกินจำเป็น เพิ่มความเสี่ยงติดเชื้อใน รพ. (HAI) และ phlebitis!' },
          { id: 'esc', label: 'เพิ่ม Vancomycin เพราะกลัว MRSA ซ่อนอยู่', sub: 'กันไว้ก่อน', correct: false, feedback: 'คนไข้ดีขึ้นมากและผลเพาะเชื้อชัดเจนแล้ว ไม่ต้องเพิ่ม Vancomycin' }
        ],
        durationOptions: [
          { id: '5-7d', label: 'รวมทั้งหมด 5–7 วัน (ถ้าไข้ลง ≥48 ชม.)', correct: true },
          { id: '14d', label: '14 วัน', correct: false },
          { id: '21d', label: '21 วัน', correct: false }
        ],
        explanation: 'CAP ที่ตอบสนองดี รักษาสั้นลงเหลือ 5–7 วัน และรีบทำ IV→PO Switch เมื่ออาการคงที่และกินได้'
      },
      step5: {
        speaker: 'staff',
        speakerName: 'อ.นพดล (ID Staff)',
        questions: [
          {
            q: 'ถ้าคนไข้ CAP ในไทย เรากำลังลังเลว่าจะใช้ Levofloxacin Monotherapy ข้อควรระวังสำคัญในบ้านเราคืออะไร?',
            options: [
              { label: 'ระวัง Mask อาการวัณโรคปอด (TB) และทำให้เกิด MDR-TB ได้!', correct: true, feedback: 'ถูกต้องที่สุด! Fluoroquinolone มีฤทธิ์ต้าน M. tuberculosis ทำให้ไข้ลงชั่วคราว วินิจฉัย TB ล่าช้า และดื้อ FQ' },
              { label: 'Levofloxacin ไม่ครอบ S. pneumoniae', correct: false, feedback: 'Levofloxacin ครอบ S. pneumoniae ดีมาก (ไว ~99% ในไทย) แต่ต้องระวังเรื่อง TB' },
              { label: 'Levofloxacin ไม่ครอบ Legionella', correct: false, feedback: 'Levofloxacin เป็นหนึ่งในยาหลักของ Legionella ด้วยซ้ำ' }
            ],
            pearl: 'ในไทยที่ TB ชุกชุม: ก่อนสั่ง Respiratory FQ ใน CAP ต้องมั่นใจว่าไม่ใช่ TB! β-lactam + Macrolide จึงมักถูกเลือกเป็นตัวแรก'
          }
        ]
      }
    },

    {
      id: 'w1_mrmp',
      wardId: 'ward1',
      order: 4,
      title: 'Macrolide-Resistant Mycoplasma (MRMP)',
      subtitle: 'วัยรุ่นไข้ไอแห้ง CXR interstitial ได้ Azithromycin 3 วันแล้วยังไข้สูง!',
      difficulty: 'Hard',
      sources: ['A1'],
      patient: {
        name: 'ด.ญ. มิ้นท์',
        ageSex: 'หญิง 14 ปี',
        setting: 'OPD → IPD กุมาร/อายุรกรรม',
        chiefComplaint: 'ไข้สูง ไอแห้งเรื้อรัง 5 วัน ได้ Azithromycin จากคลินิกมาครบ 3 วันแล้ว ไข้ยัง 39°C ไม่ลง!',
        vitals: 'BT 39.1°C · PR 104 · RR 24 · BP 106/68 · SpO₂ 95% RA',
        pe: 'Lungs: mild fine crepitation bilateral lower lobes (อาการฟังปอดน้อยกว่าภาพ CXR)',
        labs: 'WBC 8,200 (N 68%, L 25%) · Nasopharyngeal PCR: Mycoplasma pneumoniae Positive!',
        imaging: 'CXR: Bilateral perihilar & lower lobe interstitial infiltration (Walking pneumonia)',
        gramStain: 'ไม่ย้อมติดสี Gram (ไม่มีผนังเซลล์)',
        agarClue: 'ไม่ขึ้นบนจานเพาะเชื้อ Blood / MacConkey ทั่วไป (ต้องใช้ PCR)'
      },
      step1: {
        prompt: 'Step 1 (Organ): สิ่งที่เกิดขึ้นหลังได้ Azithromycin 3 วันแต่ไข้ไม่ลงคือ?',
        options: [
          { id: 'a', label: 'Atypical Pneumonia ที่สงสัย Macrolide-Resistant Mycoplasma (MRMP)', sub: 'PCR ยืนยัน M. pneumoniae แต่ไม่ตอบ Macrolide ใน 48–72 ชม.', correct: true, feedback: 'ถูกต้อง! ในเด็กและวัยรุ่นไทยพบ MRMP สูงถึง ~22% (สไลด์ A1)' },
          { id: 'b', label: 'เปลี่ยนเป็น Ceftriaxone IV เพราะน่าจะเป็น Typical CAP', sub: 'β-lactam แรงกว่า', correct: false, feedback: 'M. pneumoniae ไม่มีผนังเซลล์! Ceftriaxone จะไม่ได้ผลเลยแม้แต่นิดเดียว' },
          { id: 'c', label: 'Viral pneumonia รอหายเอง ไม่ต้องเปลี่ยนยา', sub: 'ไม่ต้องให้ ATB', correct: false, feedback: 'PCR ยืนยัน M. pneumoniae และอาการยังไข้สูงต่อเนื่อง จำเป็นต้องเปลี่ยนกลุ่มยา' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): เลือกเชื้อที่ไม่มี Cell Wall ตัวนี้',
        multi: false,
        choices: [
          { bugId: 'atypical', label: 'Mycoplasma pneumoniae (MRMP)', sub: 'ไม่มีผนังเซลล์ · ไม่ขึ้น Agar ทั่วไป', correct: true },
          { bugId: 'strep', label: 'S. pneumoniae (PRSP)', sub: 'Gram+ diplococci', correct: false },
          { bugId: 'hflu', label: 'H. influenzae', sub: 'Chocolate agar', correct: false },
          { bugId: 'mssa', label: 'S. aureus', sub: 'Golden β-hemolysis', correct: false }
        ],
        explanation: 'M. pneumoniae ไม่มีผนังเซลล์ จึงดื้อ β-lactam โดยธรรมชาติ และปัจจุบันดื้อ Macrolide (23S rRNA mutation) ~22% ในไทย'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): อายุ 14 ปี ยาตัวเลือกแรกสำหรับ MRMP คือ?',
        allowCombo: false,
        drugPool: ['doxycycline', 'levofloxacin', 'ceftriaxone', 'amox_clav', 'azithromycin', 'vancomycin'],
        optimalRegimens: [['doxycycline']],
        acceptableRegimens: [['levofloxacin']],
        overbroadDrugs: ['ceftriaxone', 'vancomycin'],
        routes: ['PO', 'IV', 'IM'],
        correctRoute: 'PO',
        doseOptions: [
          { id: 'doxy', label: 'Doxycycline 100 mg PO BID × 7–10 วัน (กินน้ำตามมากๆ ห้ามนอนทันที)', correct: true },
          { id: 'azith', label: 'เบิ้ลโดส Azithromycin ซ้ำอีก 5 วัน', correct: false },
          { id: 'cef', label: 'Ceftriaxone 2 g IV OD', correct: false }
        ],
        masteryDrugs: ['doxycycline'],
        explanation: 'MRMP ในเด็กอายุ ≥8 ปี / ผู้ใหญ่: Drug of choice คือ Doxycycline (หากอายุน้อยมากหรือแพ้ใช้ Levofloxacin ได้)'
      },
      step4: {
        dayLabel: 'Day 3 หลังเปลี่ยนเป็น Doxycycline',
        cultureResult: 'M. pneumoniae 23S rRNA A2063G mutation detected (Macrolide-R)',
        clinicalUpdate: 'ไข้ลงภายใน 24 ชม. หลังเริ่ม Doxycycline! ไอลดลง SpO₂ 99% RA',
        actionPrompt: 'อาการดีขึ้นเร็วมากหลังได้ Doxycycline — แผนต่อคือ?',
        actionOptions: [
          { id: 'cont', label: 'กิน Doxycycline ต่อให้ครบ 7–10 วัน พร้อมแนะนำวิธีป้องกัน Esophagitis', sub: 'ดื่มน้ำตามเต็มแก้วและนั่งตัวตรง ≥30 นาที', correct: true, feedback: 'ถูกต้อง! และอย่าลืมเตือนเรื่องแสงแดด (Photosensitivity) กับห้ามกินพร้อมนม/ยาลดกรด' },
          { id: 'stop', label: 'หยุดยาได้เลยเพราะไข้ลงแล้ว', sub: 'กลัวฟันเหลือง', correct: false, feedback: 'อายุ 14 ปีฟันแท้ขึ้นครบแล้ว และต้องกินให้ครบ 7–10 วันเพื่อป้องกันอาการกำเริบ' }
        ],
        durationOptions: [
          { id: '7-10d', label: '7–10 วัน', correct: true },
          { id: '3d', label: '3 วัน', correct: false },
          { id: '21d', label: '21 วัน', correct: false }
        ],
        explanation: 'Doxycycline 7–10 วัน ให้ผลการตอบสนองรวดเร็วมากใน MRMP'
      },
      step5: {
        speaker: 'resident',
        speakerName: 'พี่ Resident กุมาร/Med',
        questions: [
          {
            q: 'ข้อควรระวัง (ADR) คลาสสิกของ Doxycycline ที่ต้องบอกคนไข้ก่อนกลับบ้านคือ?',
            options: [
              { label: 'Pill esophagitis + Photosensitivity + ห้ามกินพร้อมนม/ธาตุเหล็ก (จับ Cation)', correct: true, feedback: 'ครบถ้วนเป๊ะ! นม/ยาลดกรด/ธาตุเหล็กลดการดูดซึม Doxycycline และเม็ดยาค้างหลอดอาหารทำให้เป็นแผลได้' },
              { label: 'Ototoxicity และ Nephrotoxicity ถาวร', correct: false, feedback: 'อันนั้นเป็น ADR ของ Aminoglycosides' },
              { label: 'Red man syndrome', correct: false, feedback: 'อันนั้นเป็นของ Vancomycin IV' }
            ],
            pearl: 'สไลด์ A1: M. pneumoniae ดื้อ Macrolide ~22% ในเด็กไทย → ถ้าได้ Azithro 48–72 ชม. ไข้ไม่ลง นึกถึง MRMP แล้วสลับไป Doxycycline!'
          }
        ]
      }
    },

    /* ======================== WARD 2: URINARY & GI (A2, A3) ======================== */
    {
      id: 'w2_cystitis',
      wardId: 'ward2',
      order: 1,
      title: 'Acute Uncomplicated Cystitis',
      subtitle: 'หญิง 26 ปี ปัสสาวะแสบขัด บ่อย ไม่มีไข้ ไม่ปวดบั้นเอว',
      difficulty: 'Normal',
      sources: ['A2'],
      patient: {
        name: 'น.ส. แพรว',
        ageSex: 'หญิง 26 ปี (ไม่ตั้งครรภ์, สุขภาพดี)',
        setting: 'OPD อายุรกรรม',
        chiefComplaint: 'ปัสสาวะแสบขัด ปัสสาวะบ่อยกะปริดกะปรอย 2 วัน ไม่มีไข้ ไม่ปวดหลัง ไม่มีตกขาว',
        vitals: 'BT 36.8°C · PR 78 · RR 16 · BP 112/70',
        pe: 'Mild suprapubic tenderness, CVA tenderness negative bilateral',
        labs: 'UA: WBC 50–100/HPF, Nitrite Positive, Leukocyte esterase 3+, Bacteria many',
        gramStain: 'Urine Gram (ถ้าทำ): Gram-negative rods',
        agarClue: 'MacConkey Agar: โคโลนีสีชมพูสด (Lactose Fermenter · E. coli)'
      },
      step1: {
        prompt: 'Step 1 (Organ): ระบุตำแหน่งและความซับซ้อนของ UTI รายนี้',
        options: [
          { id: 'a', label: 'Acute Uncomplicated Cystitis (Lower UTI)', sub: 'หญิงไม่ตั้งครรภ์ ไม่มีไข้ CVA negative', correct: true, feedback: 'ถูกต้อง! Lower UTI แบบ Uncomplicated ไม่จำเป็นต้องส่ง Urine C/S ด้วยซ้ำ' },
          { id: 'b', label: 'Acute Pyelonephritis (Upper UTI)', sub: 'ติดเชื้อถึงเนื้อไต', correct: false, feedback: 'ไม่มีไข้ หนาวสั่น หรือ CVA tenderness จึงไม่ใช่ Upper UTI' },
          { id: 'c', label: 'Asymptomatic Bacteriuria (ไม่ต้องรักษา)', sub: 'ไม่มีอาการ', correct: false, feedback: 'คนไข้มีอาการปัสสาวะแสบขัดและบ่อยชัดเจน ต้องรักษา' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): เชื้ออันดับ 1 (~80%) ของ Uncomplicated Cystitis คือ?',
        multi: false,
        choices: [
          { bugId: 'gnr', label: 'E. coli (Enteric GNR)', sub: 'MacConkey ชมพู (LF) · เชื้ออันดับ 1', correct: true },
          { bugId: 'pseudo', label: 'P. aeruginosa', sub: 'มักเจอในสายสวน/รพ.', correct: false },
          { bugId: 'strep', label: 'Streptococcus pyogenes', sub: 'ไม่ค่อยก่อ UTI', correct: false },
          { bugId: 'anaerobe', label: 'Bacteroides fragilis', sub: 'Anaerobe ลำไส้', correct: false }
        ],
        explanation: 'E. coli ก่อโรค 75–90% ของ Uncomplicated cystitis (และปัจจุบันในไทยมี ESBL CA-UTI สูง แต่ Nitrofurantoin/Fosfomycin ยังไวดีมาก!)'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): ตาม Guideline ไทย 2568 (สไลด์ A2) 1st-line Cystitis คือ?',
        allowCombo: false,
        drugPool: ['nitrofurantoin', 'fosfomycin', 'ciprofloxacin', 'ceftriaxone', 'meropenem', 'amox_clav'],
        optimalRegimens: [['nitrofurantoin'], ['fosfomycin']],
        acceptableRegimens: [['amox_clav']],
        overbroadDrugs: ['ciprofloxacin', 'ceftriaxone', 'meropenem'],
        routes: ['PO', 'IV', 'IM'],
        correctRoute: 'PO',
        doseOptions: [
          { id: 'nitro', label: 'Nitrofurantoin 100 mg PO BID × 5 วัน (หรือ Fosfomycin 3 g PO single dose)', correct: true },
          { id: 'cipro', label: 'Ciprofloxacin 500 mg PO BID × 7 วัน เป็น 1st-line', correct: false },
          { id: 'cef', label: 'Ceftriaxone 2 g IV × 5 วัน', correct: false }
        ],
        masteryDrugs: ['nitrofurantoin', 'fosfomycin'],
        explanation: 'Guideline ไทย 2568 (A2): Uncomplicated cystitis ใช้ Nitrofurantoin 5 วัน หรือ Fosfomycin single dose — เลี่ยง FQ (Cipro/Norflox) เป็น 1st-line เพราะ E. coli ดื้อสูงและทำ Collateral damage!'
      },
      step4: {
        dayLabel: 'Day 3 Follow-up (ทางโทรศัพท์)',
        cultureResult: 'ไม่ได้ส่ง Urine C/S (ตามมาตรฐาน Uncomplicated cystitis)',
        clinicalUpdate: 'อาการแสบขัดหายสนิทตั้งแต่ Day 2 ไม่มีไข้ ปัสสาวะสีเหลืองน้ำตาลเข้มขึ้นเล็กน้อย (จาก Nitrofurantoin)',
        actionPrompt: 'คนไข้ถามว่าปัสสาวะสีเข้มขึ้นเล็กน้อยและหายแสบแล้ว ต้องทำอย่างไร?',
        actionOptions: [
          { id: 'reassure', label: 'อธิบายว่าเป็นผลข้างเคียงปกติของ Nitrofurantoin และกินต่อให้ครบ 5 วัน', sub: 'ปัสสาวะสีน้ำตาลเป็นเรื่องปกติ ไม่อันตราย', correct: true, feedback: 'ถูกต้อง! Nitrofurantoin ทำปัสสาวะสีน้ำตาลได้ปกติ กินครบ 5 วันก็จบ' },
          { id: 'stop', label: 'หยุดยาทันทีเพราะสงสัยไตวายเฉียบพลัน', sub: 'กลัว nephrotoxicity', correct: false, feedback: 'สีปัสสาวะที่เข้มขึ้นเป็นเมแทบอไลต์ปกติของยา ไม่ใช่ไตวาย' }
        ],
        durationOptions: [
          { id: '5d', label: '5 วัน (Nitrofurantoin) / 1 วัน (Fosfomycin)', correct: true },
          { id: '14d', label: '14 วัน', correct: false },
          { id: '1d_nitro', label: 'Nitrofurantoin กินเม็ดเดียวพอ', correct: false }
        ],
        explanation: 'Nitrofurantoin 5 วัน / Fosfomycin 3 g single dose ให้ผลดีมากและกระทบลำไส้น้อย (Minimal collateral damage)'
      },
      step5: {
        speaker: 'staff',
        speakerName: 'อ.นพดล (ID Staff)',
        questions: [
          {
            q: 'ทำไมห้ามใช้ Nitrofurantoin ในคนไข้ Acute Pyelonephritis?',
            options: [
              { label: 'เพราะระดับยาในเลือดและเนื้อไตต่ำมาก ออกฤทธิ์เข้มข้นเฉพาะในน้ำปัสสาวะ!', correct: true, feedback: 'เป๊ะมาก! จำแม่นๆ: Nitrofurantoin & Fosfomycin ใช้ได้เฉพาะ Lower UTI (Cystitis) ห้ามใช้ใน Pyelonephritis' },
              { label: 'เพราะ Nitrofurantoin ไม่ครอบ E. coli', correct: false, feedback: 'Nitrofurantoin ครอบ E. coli (รวมถึง ESBL E. coli!) ได้ดีมาก แต่ปัญหาคือ PK ไม่เข้าเนื้อไต' },
              { label: 'เพราะ Nitrofurantoin ต้องฉีด IV เท่านั้น', correct: false, feedback: 'Nitrofurantoin เป็นยากิน PO เท่านั้น' }
            ],
            pearl: 'A2 UTI: Nitrofurantoin (5 วัน) & Fosfomycin (Single dose) = พระเอก Cystitis (ได้แม้กระทั่ง ESBL!) แต่ห้ามใช้ใน Pyelonephritis!'
          }
        ]
      }
    },

    {
      id: 'w2_esbl_uti',
      wardId: 'ward2',
      order: 2,
      title: 'ESBL Pyelonephritis (กับดัก Day 3!)',
      subtitle: 'ให้ Ceftriaxone ไปแล้ว ผล C/S ขึ้น ESBL-R แต่อาการดีขึ้นมากแล้ว ทำไงต่อ?!',
      difficulty: 'Hard',
      sources: ['A2'],
      patient: {
        name: 'นาง สมศรี',
        ageSex: 'หญิง 52 ปี (ไม่มีโรคประจำตัว ไม่เคยได้ ATB ใน 3 เดือน)',
        setting: 'หอผู้ป่วยอายุรกรรม (IPD)',
        chiefComplaint: 'ไข้สูง หนาวสั่น ปวดบั้นเอวขวา ปัสสาวะแสบขัด 2 วัน',
        vitals: 'BT 39.2°C · PR 102 · RR 20 · BP 118/74 (No sepsis/shock)',
        pe: 'Right CVA tenderness positive, mild suprapubic tenderness',
        labs: 'WBC 15,200 (N 85%) · Cr 0.9 · UA: WBC >100/HPF, Nitrite+',
        gramStain: 'Urine Gram: many Gram-negative rods',
        agarClue: 'MacConkey: โคโลนีชมพูสด (E. coli) · ต่อมาพบ Keyhole synergy (ESBL+)'
      },
      step1: {
        prompt: 'Step 1 (Organ): แรกรับยังไม่มี sepsis และไม่มีประวัติ MDRO ใน 3 เดือน ประเมินอย่างไร?',
        options: [
          { id: 'a', label: 'Acute Pyelonephritis (Non-sepsis, No MDRO risk)', sub: 'Upper UTI ที่เริ่มด้วย Ceftriaxone IV ได้', correct: true, feedback: 'ถูกต้อง! ถ้าไม่มี sepsis และไม่มีประวัติ MDRO ใน 3 เดือน สไลด์ A2 แนะนำเริ่ม Ceftriaxone 2 g IV OD' },
          { id: 'b', label: 'Septic Shock จาก Urosepsis', sub: 'ต้องเริ่ม Meropenem ทันที', correct: false, feedback: 'BP 118/74, RR 20, alert ดี ไม่มีเกณฑ์ sepsis/shock หรือประวัติ MDRO ใน 3 เดือน' },
          { id: 'c', label: 'Uncomplicated Cystitis', sub: 'ให้ Nitrofurantoin กลับบ้าน', correct: false, feedback: 'มีไข้ 39.2°C + CVA tenderness เป็น Pyelonephritis ห้ามให้ Nitrofurantoin!' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): เชื้อที่ต้องนึกถึงใน Acute Pyelonephritis (และต้องระวัง ESBL ในไทย)',
        multi: false,
        choices: [
          { bugId: 'gnr', label: 'E. coli (Enteric GNR)', sub: 'เชื้ออันดับ 1 ของ Pyelonephritis', correct: true },
          { bugId: 'esbl', label: 'ESBL E. coli (แต่ยังไม่มี risk แรกรับ)', sub: 'พบ ~39% ใน CA-UTI ไทย', correct: false },
          { bugId: 'mrsa', label: 'MRSA', sub: 'พบน้อยมากใน UTI', correct: false },
          { bugId: 'atypical', label: 'Mycoplasma', sub: 'ไม่ก่อ Pyelonephritis', correct: false }
        ],
        explanation: 'แรกรับเชื้อหลักคือ E. coli (GNR) — แม้ไทยจะมี ESBL สูง แต่ถ้าไม่มี Sepsis และไม่มีประวัติได้ ATB/MDRO ใน 3 เดือน ยังเริ่มด้วย Ceftriaxone ได้เพื่อลดการใช้ Carbapenem เกินจำเป็น'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): สั่งยาแรกรับสำหรับ Pyelonephritis ที่ไม่มี Sepsis/MDRO risk',
        allowCombo: false,
        drugPool: ['ceftriaxone', 'meropenem', 'ertapenem', 'nitrofurantoin', 'amikacin', 'ciprofloxacin'],
        optimalRegimens: [['ceftriaxone']],
        acceptableRegimens: [['amikacin']],
        overbroadDrugs: ['meropenem', 'ertapenem'],
        routes: ['IV', 'PO', 'IM'],
        correctRoute: 'IV',
        doseOptions: [
          { id: '2g', label: 'Ceftriaxone 2 g IV OD (สไลด์ A2 เน้น 2 g/day ใน Pyelonephritis!)', correct: true },
          { id: '1g', label: 'Ceftriaxone 1 g IV ทุก 3 วัน', correct: false },
          { id: 'po', label: 'Nitrofurantoin PO 5 วัน', correct: false }
        ],
        masteryDrugs: ['ceftriaxone'],
        explanation: 'สไลด์ A2 อ.นพดล: Pyelonephritis ไม่มี sepsis → Ceftriaxone 2 g IV OD (ให้ระดับยาในปัสสาวะสูงมาก!) เลี่ยงเริ่ม Meropenem ถ้าไม่มี sepsis/MDRO risk'
      },
      step4: {
        dayLabel: 'Day 3 Follow-up (โจทย์เด็ด อ.นพดล!)',
        cultureResult: 'Urine C/S: E. coli (ESBL-positive · Ceftriaxone-R, Cipro-R, TMP-SMX-S, Ertapenem-S, Meropenem-S) · H/C: No growth',
        clinicalUpdate: 'ไข้ลงสนิท 36.8°C มา 36 ชม. แล้ว! ไม่ปวดเอว กินอาหารได้ปกติ สดชื่นดีมาก',
        actionPrompt: 'ผล Culture ดื้อ Ceftriaxone (ESBL) แต่คนไข้ไข้ลงสบายดีมากแล้ว! ทำอย่างไรดี?',
        actionOptions: [
          { id: 'keep_or_po', label: 'รักษาตามคลินิก! ให้ยาเดิมต่อ (หรือ Step-down ยากินที่ไวเช่น TMP-SMX) + ติดตามใกล้ชิด', sub: 'ระดับ Ceftriaxone ในปัสสาวะสูงกว่า MIC มาก และ Hemoculture ลบ', correct: true, feedback: 'สุดยอด!! เคสคลาสสิก อ.นพดล: "Treat the patient, not just the lab!" ถ้าไข้ลงดีและ H/C ลบ ไม่จำเป็นต้องเปลี่ยนเป็น Carbapenem — สามารถให้ต่อหรือ Switch PO ตัวที่ไวได้เลย!' },
          { id: 'mero', label: 'รีบเปลี่ยนเป็น Meropenem IV ทันที 14 วัน เพราะผลเขียนว่า ESBL-R', sub: 'ต้องตรงตามใบ Culture เสมอ', correct: false, feedback: 'กับดักยอดฮิต! ใบ C/S ใช้ breakpoint ของระดับยาในเลือด แต่ในปัสสาวะ Ceftriaxone เข้มข้นสูงมาก เมื่อคนไข้ดีขึ้นชัดเจนและ H/C ลบ ไม่ต้อง Escalate เป็น Meropenem' },
          { id: 'stop', label: 'หยุดยาทั้งหมดทันที', sub: 'หายแล้ว', correct: false, feedback: 'Pyelonephritis ยังต้องรักษาต่อให้ครบระยะเวลา (7–10 วัน)' }
        ],
        durationOptions: [
          { id: '7-10d', label: 'รวม 7–10 วัน', correct: true },
          { id: '3d', label: '3 วัน', correct: false },
          { id: '21d', label: '21 วัน', correct: false }
        ],
        explanation: 'บทเรียนทองจากคาบ A2 UTI อ.นพดล: ถ้าผล Urine C/S ขึ้น ESBL-R แต่ Hemoculture negative และอาการดีขึ้นมาก → ไม่ต้องเปลี่ยนเป็น Carbapenem (แต่ถ้ายังมีไข้หรือมี Bacteremia ต้องเปลี่ยนเป็น Ertapenem/Meropenem ทันที!)'
      },
      step5: {
        speaker: 'staff',
        speakerName: 'อ.นพดล (ID Staff)',
        questions: [
          {
            q: 'แล้วถ้าใน Day 3 รายนี้ "ยังมีไข้สูง 38.8°C และผล Hemoculture ขึ้น ESBL E. coli ด้วย" เราควรเลือก Carbapenem ตัวไหนที่ฉีดวันละครั้งได้สะดวก (ไม่มี risk Pseudomonas)?',
            options: [
              { label: 'Ertapenem 1 g IV OD', correct: true, feedback: 'ถูกต้อง! Ertapenem ครอบ ESBL ดีมาก ฉีดวันละครั้ง และไม่เปลือง Anti-pseudomonal carbapenem อย่าง Meropenem' },
              { label: 'Ceftazidime IV', correct: false, feedback: 'Ceftazidime โดนเอนไซม์ ESBL ตัดขาดหมด!' },
              { label: 'Vancomycin IV', correct: false, feedback: 'Vancomycin ครอบเฉพาะ Gram+ ไม่ครอบ E. coli' }
            ],
            pearl: 'จำง่าย (A2): Ertapenem = พระเอก ESBL UTI/Intra-abd ฉีด OD (แต่ไม่ได้ Pseudo / Acineto / C. diff)'
          }
        ]
      }
    },

    {
      id: 'w2_lobar_nephronia',
      wardId: 'ward2',
      order: 3,
      title: 'Acute Lobar Nephronia (ไข้ไม่ลง Day 3)',
      subtitle: 'Pyelonephritis ได้ Ceftriaxone ที่ไวเชื้อ แต่ Day 4 ไข้ยัง 39°C!',
      difficulty: 'Hard',
      sources: ['A2'],
      patient: {
        name: 'น.ส. ฟ้า',
        ageSex: 'หญิง 29 ปี (ไม่มีโรคประจำตัว)',
        setting: 'หอผู้ป่วยอายุรกรรม (IPD)',
        chiefComplaint: 'มาด้วยไข้สูง หนาวสั่น ปวดบั้นเอวซ้าย ได้ Ceftriaxone 2 g IV OD ไปแล้ว 72 ชม. แต่ไข้ยังสูง 39°C',
        vitals: 'BT 39.0°C · PR 106 · RR 20 · BP 114/72',
        pe: 'Persistent left CVA tenderness, no shock',
        labs: 'WBC 17,500 · Urine C/S: E. coli (Ceftriaxone-S, Cephalexin-S) · H/C: No growth',
        imaging: 'ยังไม่ได้ทำ CT/Ultrasound ไต',
        gramStain: 'Urine: Gram-negative rods',
        agarClue: 'MacConkey: โคโลนีชมพู (E. coli ไว Ceftriaxone)'
      },
      step1: {
        prompt: 'Step 1 (Organ): ได้ยาตรงเชื้อ (Ceftriaxone-S) ครบ 72 ชม. แต่ไข้ยังไม่ลง ต้องสงสัยอะไร?',
        options: [
          { id: 'a', label: 'Complicated Pyelonephritis (Acute Lobar Nephronia / Renal Abscess / Obstruction)', sub: 'ต้องส่ง Imaging (US/CT KUB) หาภาวะแทรกซ้อน!', correct: true, feedback: 'ถูกต้อง! Pyelonephritis ที่ได้ยาตรงเชื้อแล้ว 72 ชม. ไข้ไม่ลง ต้องหา Complication เสมอ!' },
          { id: 'b', label: 'Uncomplicated Cystitis', sub: 'เปลี่ยนเป็นยากินกลับบ้าน', correct: false, feedback: 'ยังมีไข้ 39°C และ CVA tenderness ชัดเจน' },
          { id: 'c', label: 'Drug fever จาก Ceftriaxone — หยุดยาได้เลย', sub: 'ไม่ต้องทำ Imaging', correct: false, feedback: 'Drug fever เป็น diagnosis of exclusion ต้องหา Complication ทางกายวิภาคของไตก่อนเสมอ!' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): เชื้อก่อโรคใน Acute Lobar Nephronia (ALN) รายนี้คือ?',
        multi: false,
        choices: [
          { bugId: 'gnr', label: 'E. coli (Susceptible GNR)', sub: 'ผล C/S ยืนยันไว Ceftriaxone', correct: true },
          { bugId: 'esbl', label: 'ESBL E. coli', sub: 'ผล C/S บอกว่าไว Ceftriaxone ไม่ใช่ ESBL', correct: false },
          { bugId: 'mrsa', label: 'MRSA', sub: 'ไม่ใช่เชื้อที่เพาะขึ้น', correct: false },
          { bugId: 'pseudo', label: 'P. aeruginosa', sub: 'ไม่ใช่เชื้อที่เพาะขึ้น', correct: false }
        ],
        explanation: 'เชื้อยังเป็น E. coli ที่ไว Ceftriaxone ปัญหาไม่ใช่ดื้อยา แต่เป็นพยาธิสภาพแบบ Focal bacterial nephritis (Lobar nephronia) ที่ไข้ลงช้ากว่าปกติ'
      },
      step3: {
        prompt: 'Step 3 (3D — Drug Choice): ระหว่างรอผล CT ไต เชื้อไว Ceftriaxone ชัดเจน ควรใช้ยาใดต่อ?',
        allowCombo: false,
        drugPool: ['ceftriaxone', 'meropenem', 'vancomycin', 'nitrofurantoin', 'cefepime', 'cephalexin'],
        optimalRegimens: [['ceftriaxone']],
        acceptableRegimens: [],
        overbroadDrugs: ['meropenem', 'vancomycin', 'cefepime'],
        routes: ['IV', 'PO', 'IM'],
        correctRoute: 'IV',
        doseOptions: [
          { id: 'cont', label: 'ให้ Ceftriaxone 2 g IV OD ต่อ (ไม่ต้อง Escalate) + ส่ง CT/US ไต', correct: true },
          { id: 'mero', label: 'รีบเปลี่ยนเป็น Meropenem เพราะไข้ไม่ลง', correct: false },
          { id: 'nitro', label: 'สลับเป็น Nitrofurantoin PO ทันที', correct: false }
        ],
        masteryDrugs: ['ceftriaxone', 'cephalexin'],
        explanation: 'เชื้อไว Ceftriaxone อยู่แล้ว การเปลี่ยนเป็น Meropenem ไม่ช่วยลดไข้เร็วขึ้น แต่เสีย Stewardship! หัวใจคือส่ง Imaging หา Obstruction/Abscess/ALN'
      },
      step4: {
        dayLabel: 'Day 5 (ผล CT Abdomen กลับมา)',
        cultureResult: 'CT KUB with contrast: Wedge-shaped hypodense lesion at left kidney (Acute Lobar Nephronia, no drainable abscess, no stone)',
        clinicalUpdate: 'Day 5 ไข้เริ่มลงเหลือ 37.2°C ปวดเอวลดลงมาก กินอาหารได้ดี',
        actionPrompt: 'CT ยืนยัน Acute Lobar Nephronia (ไม่มีหนองให้เจาะ) ไข้ลงแล้ว วางแผน Step-down และระยะเวลาอย่างไร?',
        actionOptions: [
          { id: 'stepdown', label: 'IV→PO Step-down เป็น Cephalexin (หรือยากินที่ไว) ต่อจนครบ 2–3 สัปดาห์', sub: 'ALN ต้องรักษานานกว่า Pyelo ปกติ (14–21 วัน) เพื่อกันกลายเป็นฝีไต!', correct: true, feedback: 'เป๊ะมาก! สไลด์ A2 เน้นว่า Acute Lobar Nephronia ต้องให้ยาครบ 2–3 สัปดาห์ (Step-down เป็น Cephalexin PO ได้เมื่อไข้ลง)' },
          { id: 'short7', label: 'หยุดยาครบ 7 วันเหมือน Pyelo ทั่วไป', sub: 'ไข้ลงแล้วพอ', correct: false, feedback: 'ถ้าให้แค่ 7 วัน ALN มีโอกาสกลับเป็นซ้ำหรือกลายเป็น Renal abscess สูงมาก!' }
        ],
        durationOptions: [
          { id: '14-21d', label: 'รวม 14–21 วัน (2–3 สัปดาห์)', correct: true },
          { id: '5d', label: '5 วัน', correct: false },
          { id: '7d', label: '7 วัน', correct: false }
        ],
        explanation: 'Acute Lobar Nephronia (A2): ไข้ลงช้ากว่า Pyelonephritis ปกติ ไม่ต้องเจาะระบาย แต่ต้องให้ยาปฏิชีวนะนาน 2–3 สัปดาห์'
      },
      step5: {
        speaker: 'staff',
        speakerName: 'อ.นพดล (ID Staff)',
        questions: [
          {
            q: 'ถ้า CT ไตของคนไข้พบ "Obstructing ureteric stone + Hydronephrosis" ร่วมกับติดเชื้อ สิ่งที่เร่งด่วนที่สุดคือ?',
            options: [
              { label: 'รีบปรึกษา Uro เพื่อระบายปัสสาวะ (Ureteric stent / PCN) ควบคู่กับ IV ATB', correct: true, feedback: 'ถูกต้อง! Infected hydronephrosis เป็นภาวะฉุกเฉินทางศัลยศาสตร์ระบบปัสสาวะ ต้อง Decompress ทันที' },
              { label: 'ให้ยาปฏิชีวนะอย่างเดียวรอนิ่วหลุดเอง 2 สัปดาห์', correct: false, feedback: 'อันตรายมาก! จะเกิด Septic shock และไตเสียอย่างรวดเร็วถ้าไม่ระบาย' }
            ],
            pearl: 'ไข้ไม่ลงใน 72 ชม. ของ Pyelonephritis (A2): 1) เชื้อดื้อยา 2) Obstruction 3) Abscess / Acute Lobar Nephronia'
          }
        ]
      }
    },

    {
      id: 'w2_campylobacter',
      wardId: 'ward2',
      order: 4,
      title: 'Invasive Dysentery (Campylobacter)',
      subtitle: 'ถ่ายเป็นมูกเลือด ปวดบิด ไข้สูง หลังกินไก่ย่างสุกๆ ดิบๆ',
      difficulty: 'Normal',
      sources: ['A3'],
      patient: {
        name: 'นาย บอล',
        ageSex: 'ชาย 24 ปี',
        setting: 'OPD อายุรกรรม',
        chiefComplaint: 'ถ่ายเหลวเป็นมูกปนเลือด 8 ครั้ง/วัน ปวดบิดท้อง ไข้สูง 38.8°C หลังกินไก่ย่างเมื่อ 2 วันก่อน',
        vitals: 'BT 38.8°C · PR 104 · RR 18 · BP 110/68',
        pe: 'Mild diffuse abdominal tenderness, hyperactive bowel sound, no guarding',
        labs: 'Stool exam: WBC >50/HPF, RBC 20–30/HPF · Stool Gram: curved gull-wing Gram-negative rods',
        gramStain: 'Curved / S-shaped (Gull-wing) Gram-negative rods',
        agarClue: 'Campy-BAP Agar (โตที่ 42°C, Microaerophilic)'
      },
      step1: {
        prompt: 'Step 1 (Organ): อาการท้องเสียแบบใดที่ "มีข้อบ่งชี้" ให้ยาปฏิชีวนะ?',
        options: [
          { id: 'a', label: 'Acute Invasive / Inflammatory Diarrhea (Dysentery)', sub: 'ไข้สูง + ถ่ายมูกเลือด + Stool WBC สูง → มีข้อบ่งชี้ให้ ATB', correct: true, feedback: 'ถูกต้อง! Acute diarrhea ส่วนใหญ่ไม่ต้องให้ ATB แต่ถ้าเป็น Dysentery (ไข้สูง + มูกเลือด) ควรให้ Empirical ATB' },
          { id: 'b', label: 'Acute Watery Diarrhea (Viral) — ไม่ต้องให้ ATB', sub: 'ให้แค่ ORS', correct: false, feedback: 'เคสนี้มีไข้สูง 38.8°C + ถ่ายมูกเลือด + Stool WBC >50 + Gull-wing rods ชัดเจน' },
          { id: 'c', label: 'STEC (E. coli O157:H7) — ห้ามให้ ATB', sub: 'มักไม่มีไข้สูง แต่เสี่ยง HUS', correct: false, feedback: 'STEC มักไม่มีไข้สูงและไม่เห็น Gull-wing curved rods (จำไว้ว่าถ้าสงสัย STEC ห้ามให้ ATB เพราะเพิ่ม HUS!)' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): Gull-wing curved Gram-negative rods หลังกินไก่ไม่สุกคือกลุ่มใด?',
        multi: false,
        choices: [
          { bugId: 'gnr', label: 'Campylobacter jejuni (Enteric GNR)', sub: 'Curved G- rods · ดื้อ Cipro สูงในไทย!', correct: true },
          { bugId: 'mssa', label: 'Staphylococcus aureus (Toxin)', sub: 'อาเจียนเร็ว 2–6 ชม. ไม่มีไข้', correct: false },
          { bugId: 'strep', label: 'Streptococcus', sub: 'ไม่ก่อ dysentery', correct: false },
          { bugId: 'spiro', label: 'Spirochete', sub: 'เกลียวยาว', correct: false }
        ],
        explanation: 'Campylobacter jejuni (และ Shigella) เป็นเชื้อหลักของ Dysentery ในไทย — จุดสำคัญคือ Campylobacter ในไทยดื้อ Fluoroquinolone สูง!'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): ยาตัวเลือกแรกสำหรับ Campylobacter / Shigella ในไทยคือ?',
        allowCombo: false,
        drugPool: ['azithromycin', 'ciprofloxacin', 'amoxicillin', 'ceftriaxone', 'metronidazole', 'vancomycin'],
        optimalRegimens: [['azithromycin']],
        acceptableRegimens: [],
        overbroadDrugs: ['ceftriaxone', 'vancomycin'],
        routes: ['PO', 'IV', 'IM'],
        correctRoute: 'PO',
        doseOptions: [
          { id: 'azith', label: 'Azithromycin 500 mg PO OD × 3 วัน (หรือ 1 g single dose)', correct: true },
          { id: 'cipro', label: 'Ciprofloxacin 500 mg PO BID × 5 วัน (1st-line)', correct: false },
          { id: 'metro', label: 'Metronidazole 400 mg PO TID × 7 วัน', correct: false }
        ],
        masteryDrugs: ['azithromycin'],
        explanation: 'สไลด์ A3 GI: Azithromycin เป็น 1st-line สำหรับ Campylobacter และ Shigella ในไทย เพราะ Campylobacter ดื้อ Ciprofloxacin สูง (และในไทยดื้อ FQ สูงมากในสัตว์ปีก)'
      },
      step4: {
        dayLabel: 'Day 3 Follow-up',
        cultureResult: 'Stool C/S: Campylobacter jejuni (Azithromycin-S, Ciprofloxacin-R)',
        clinicalUpdate: 'ไข้ลงแล้ว ถ่ายเหลือวันละ 1–2 ครั้ง ไม่มีเลือดปน กินอาหารอ่อนได้',
        actionPrompt: 'ผลเพาะเชื้อยืนยัน Campylobacter ดื้อ Cipro แต่ไว Azithromycin — ทำอย่างไรต่อ?',
        actionOptions: [
          { id: 'finish', label: 'กิน Azithromycin ครบ 3 วัน แล้วหยุดยาได้เลย + ดื่มน้ำเกลือแร่', sub: 'ครบคอร์สและอาการดีขึ้นมากแล้ว', correct: true, feedback: 'ถูกต้อง! Azithromycin 3 วันเพียงพอสำหรับ Uncomplicated Campylobacter enteritis' },
          { id: 'switch_cef', label: 'Admit ฉีด Ceftriaxone ต่ออีก 7 วัน', sub: 'กันติดเชื้อในเลือด', correct: false, feedback: 'ไม่จำเป็น คนไข้หายดีแล้ว' }
        ],
        durationOptions: [
          { id: '3d', label: '3 วัน', correct: true },
          { id: '10d', label: '10 วัน', correct: false },
          { id: '14d', label: '14 วัน', correct: false }
        ],
        explanation: 'Azithromycin 500 mg OD × 3 วัน ช่วยลดระยะเวลาอาการและกำจัดเชื้อได้อย่างมีประสิทธิภาพ'
      },
      step5: {
        speaker: 'resident',
        speakerName: 'พี่ Resident GI',
        questions: [
          {
            q: 'ภาวะแทรกซ้อนทางระบบประสาทที่ออกสอบบ่อยหลังติดเชื้อ Campylobacter jejuni คืออะไร?',
            options: [
              { label: 'Guillain-Barré Syndrome (GBS) — กล้ามเนื้ออ่อนแรงขาขึ้นบน + Areflexia', correct: true, feedback: 'แม่นมาก! เกิดจาก Molecular mimicry ระหว่าง LPS ของ C. jejuni กับ ganglioside ของเส้นประสาท' },
              { label: 'Myasthenia Gravis', correct: false, feedback: 'MG ไม่ได้สัมพันธ์กับ C. jejuni โดยตรง' },
              { label: 'Bacterial Meningitis', correct: false, feedback: 'GBS (และ Reactive arthritis) คือภาวะแทรกซ้อนคลาสสิกของ C. jejuni' }
            ],
            pearl: 'A3 GI: Campylobacter / Shigella → Azithromycin (อย่าใช้ Cipro เป็น 1st-line!) · ระวัง GBS ตามหลัง Campylobacter'
          }
        ]
      }
    },

    {
      id: 'w2_cdiff',
      wardId: 'ward2',
      order: 5,
      title: 'C. difficile Colitis (Antibiotic-Associated)',
      subtitle: 'ถ่ายเหลวเป็นน้ำวันละ 10 ครั้ง หลังได้ Clindamycin 1 สัปดาห์',
      difficulty: 'Normal',
      sources: ['A3'],
      patient: {
        name: 'นาง มาลี',
        ageSex: 'หญิง 68 ปี',
        setting: 'หอผู้ป่วยอายุรกรรม (IPD)',
        chiefComplaint: 'ถ่ายเหลวเป็นน้ำกลิ่นเหม็นมาก 10 ครั้ง/วัน ปวดท้อง ไข้ต่ำๆ หลังได้ Clindamycin รักษาฝีฟันเมื่อ 1 สัปดาห์ก่อน',
        vitals: 'BT 38.2°C · PR 100 · RR 20 · BP 112/70',
        pe: 'Diffuse lower abdominal tenderness, no rebound tenderness',
        labs: 'WBC 13,800 · Cr 1.0 · Stool C. diff GDH+ / Toxin A&B Positive!',
        gramStain: 'Gram+ spore-forming anaerobic bacilli',
        agarClue: 'Anaerobic Blood Agar (โตเฉพาะในตู้ไร้ O₂)'
      },
      step1: {
        prompt: 'Step 1 (Organ): วินิจฉัยและประเมินความรุนแรงของ C. difficile Infection (CDI)',
        options: [
          { id: 'a', label: 'Non-severe C. difficile Infection (Initial episode)', sub: 'WBC <15,000 และ Cr <1.5 mg/dL ไม่มี shock/ileus', correct: true, feedback: 'ถูกต้อง! WBC 13,800 (<15,000) และ Cr 1.0 (<1.5) จัดเป็น Non-severe CDI และต้องหยุด Clindamycin ทันที!' },
          { id: 'b', label: 'Fulminant CDI (Shock / Megacolon)', sub: 'ต้องให้ PO Vanco + IV Metro ทันที', correct: false, feedback: 'BP ปกติ ไม่มี ileus/megacolon จึงยังเป็น Non-severe' },
          { id: 'c', label: 'Viral Gastroenteritis', sub: 'ให้ Loperamide หยุดถ่าย', correct: false, feedback: 'ห้ามให้ Loperamide ใน CDI! เสี่ยง Toxic megacolon' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): C. difficile จัดอยู่ในกลุ่มเชื้อใด?',
        multi: false,
        choices: [
          { bugId: 'anaerobe', label: 'Clostridioides difficile (Spore-forming Anaerobe)', sub: 'โตในที่ไร้ O₂ · สร้าง Toxin A/B', correct: true },
          { bugId: 'gnr', label: 'Salmonella spp.', sub: 'Enteric GNR', correct: false },
          { bugId: 'mssa', label: 'S. aureus', sub: 'Gram+ clusters', correct: false },
          { bugId: 'pseudo', label: 'P. aeruginosa', sub: 'Aerobic G- rod', correct: false }
        ],
        explanation: 'C. difficile เป็น Gram+ spore-forming anaerobe ที่เจริญเติบโตเมื่อยาปฏิชีวนะ (โดยเฉพาะ Clindamycin, FQ, 3GC) ทำลาย normal flora ในลำไส้'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): สั่งยาตัวเลือกแรกสำหรับ C. difficile (ระวัง Route ให้ดี!!)',
        allowCombo: false,
        drugPool: ['vancomycin', 'metronidazole', 'clindamycin', 'ceftriaxone', 'meropenem', 'ciprofloxacin'],
        optimalRegimens: [['vancomycin']],
        acceptableRegimens: [['metronidazole']],
        overbroadDrugs: ['ceftriaxone', 'meropenem', 'ciprofloxacin', 'clindamycin'],
        routes: ['PO', 'IV', 'IM'],
        correctRoute: 'PO',
        doseOptions: [
          { id: 'povanco', label: 'Oral Vancomycin 125 mg PO q6h × 10 วัน (+ หยุด Clindamycin)', correct: true },
          { id: 'ivvanco', label: 'IV Vancomycin 1 g IV q12h × 10 วัน', correct: false },
          { id: 'loper', label: 'Loperamide + Ciprofloxacin PO', correct: false }
        ],
        masteryDrugs: ['vancomycin'],
        explanation: 'กับดักคลาสสิก! Vancomycin รักษา C. diff ต้องให้ทางปาก (PO) เท่านั้น เพราะไม่ถูกดูดซึมและออกฤทธิ์เข้มข้นในลำไส้ — IV Vancomycin ไม่เข้าสู่ lumen ลำไส้จึงไม่ได้ผล!'
      },
      step4: {
        dayLabel: 'Day 3 Follow-up',
        cultureResult: 'Stool C. diff Toxin A/B ยืนยันบวก (ไม่จำเป็นต้องตรวจซ้ำหลังรักษา)',
        clinicalUpdate: 'ถ่ายลดลงเหลือวันละ 2 ครั้ง เริ่มเป็นก้อน ไข้ลง ปวดท้องลดลงมาก',
        actionPrompt: 'อาการดีขึ้นมากแล้ว ใน Day 10 หลังรักษาครบ ต้องส่งตรวจ Stool Toxin ซ้ำเพื่อ "Test of cure" หรือไม่?',
        actionOptions: [
          { id: 'nocure', label: 'กิน Oral Vancomycin ต่อให้ครบ 10 วัน และ "ไม่ต้อง" ส่ง Test of cure ซ้ำ', sub: 'Stool toxin/PCR ยังบวกได้หลายสัปดาห์แม้หายแล้ว', correct: true, feedback: 'ถูกต้อง! ห้ามส่ง Test of cure เพราะจะทำให้รักษาซ้ำโดยไม่จำเป็น และอย่าลืมล้างมือด้วยสบู่และน้ำ (แอลกอฮอล์ฆ่าสปอร์ไม่ได้!)' },
          { id: 'retest', label: 'ต้องส่ง Stool Toxin ซ้ำจนกว่าจะ Negative ถึงจะหยุดยาได้', sub: 'เช็กให้ชัวร์', correct: false, feedback: 'ผิด! ห้ามทำ Test of cure ใน CDI' }
        ],
        durationOptions: [
          { id: '10d', label: '10 วัน', correct: true },
          { id: '3d', label: '3 วัน', correct: false },
          { id: '28d', label: '28 วัน', correct: false }
        ],
        explanation: 'Oral Vancomycin 125 mg q6h × 10 วัน (หรือ Fidaxomicin) · หยุด offending ATB · Contact precaution + ล้างมือด้วยสบู่และน้ำ'
      },
      step5: {
        speaker: 'staff',
        speakerName: 'อ.นพดล (ID Staff)',
        questions: [
          {
            q: 'เวลาเดินออกจากห้องผู้ป่วย C. difficile ทำไมต้องล้างมือด้วย "สบู่และน้ำ" แทนการใช้ Alcohol hand rub?',
            options: [
              { label: 'เพราะแอลกอฮอล์ไม่สามารถทำลาย Spore ของ C. difficile ได้ ต้องใช้การชะล้างด้วยสบู่และน้ำ', correct: true, feedback: 'ถูกต้องเป๊ะ! ข้อสอบออกบ่อยมากเรื่อง C. diff spore ทนแอลกอฮอล์' },
              { label: 'เพราะแอลกอฮอล์ทำให้ C. diff แบ่งตัวเร็วขึ้น', correct: false, feedback: 'เหตุผลคือสปอร์ทนต่อแอลกอฮอล์ จึงต้องล้างออกเชิงกลด้วยสบู่และน้ำ' }
            ],
            pearl: 'A3 GI: C. diff = หยุดยาเดิม + Oral Vancomycin 125 mg q6h × 10 วัน (ห้าม IV Vanco!) + ล้างมือด้วยสบู่และน้ำ'
          }
        ]
      }
    },

    {
      id: 'w2_liver_abscess',
      wardId: 'ward2',
      order: 6,
      title: 'Liver Abscess (Pyogenic vs Amebic)',
      subtitle: 'ไข้สูงหนาวสั่น ปวดชายโครงขวา US พบฝีตับ 5 ซม.',
      difficulty: 'Hard',
      sources: ['A3'],
      patient: {
        name: 'นาย วิชัย',
        ageSex: 'ชาย 56 ปี (DM type 2)',
        setting: 'หอผู้ป่วยอายุรกรรม (IPD)',
        chiefComplaint: 'ไข้สูง หนาวสั่น ปวดตื้อชายโครงขวา เบื่ออาหาร 6 วัน',
        vitals: 'BT 39.3°C · PR 108 · RR 22 · BP 108/66',
        pe: 'RUQ tenderness, liver span 15 cm, mild icteric sclera',
        labs: 'WBC 18,900 (N 88%) · ALP 210 · TB 2.1 · AST/ALT 68/74',
        imaging: 'US Abdomen: Solitary 5.2 cm hypoechoic abscess at right lobe of liver',
        gramStain: 'รอเจาะดูดหนอง (Aspiration) ส่ง Gram & C/S',
        agarClue: 'ต้องคลุมทั้ง Enteric GNR (K. pneumoniae/E. coli) + Gut Anaerobes + E. histolytica'
      },
      step1: {
        prompt: 'Step 1 (Organ): ระบุตำแหน่งและความจำเป็นด้านหัตถการ',
        options: [
          { id: 'a', label: 'Liver Abscess >5 cm · ต้องให้ Empirical IV ATB + พิจารณา Drainage', sub: 'คลุม GNR + Anaerobe + Ameba ก่อนทราบผลหนอง', correct: true, feedback: 'ถูกต้อง! ฝีตับขนาด ≥5 ซม. ควรให้ Empirical IV ATB ร่วมกับ Percutaneous drainage เพื่อทั้งรักษาและหาเชื้อ' },
          { id: 'b', label: 'Acute Viral Hepatitis', sub: 'รักษาตามอาการ', correct: false, feedback: 'US พบฝีในตับชัดเจน 5.2 ซม. และ WBC 18,900' },
          { id: 'c', label: 'Uncomplicated Cholelithiasis', sub: 'นัดผ่าตัดแบบไม่เร่งด่วน', correct: false, feedback: 'มีฝีตับและไข้สูง 39.3°C ต้องรักษาเร่งด่วน' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): Empirical Liver Abscess ต้องคลุมเชื้อแบคทีเรีย 2 กลุ่มหลักใด?',
        multi: true,
        choices: [
          { bugId: 'gnr', label: 'Enteric GNR (K. pneumoniae / E. coli)', sub: 'พบบ่อยมากในคนไข้ DM เอเชีย!', correct: true },
          { bugId: 'anaerobe', label: 'Gut Anaerobes (Bacteroides) (+ E. histolytica)', sub: 'ต้องมีตัวคลุม Anaerobe ใต้กระบังลม', correct: true },
          { bugId: 'atypical', label: 'Mycoplasma', sub: 'ไม่ก่อฝีตับ', correct: false },
          { bugId: 'spiro', label: 'T. pallidum', sub: 'ไม่ใช่เชื้อหลัก', correct: false }
        ],
        explanation: 'Liver abscess ในไทยต้องคลุม K. pneumoniae/E. coli + Anaerobes + Entamoeba histolytica (Amebic liver abscess) ไปพร้อมกันก่อนได้ผลหนอง'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): สั่งยา Combo มาตรฐานสำหรับ Liver Abscess (คลุมได้ทั้ง Pyogenic + Amebic!)',
        allowCombo: true,
        drugPool: ['ceftriaxone', 'metronidazole', 'pip_tazo', 'meropenem', 'clindamycin', 'vancomycin'],
        optimalRegimens: [['ceftriaxone', 'metronidazole']],
        acceptableRegimens: [['pip_tazo']],
        overbroadDrugs: ['meropenem', 'vancomycin'],
        routes: ['IV', 'PO', 'IM'],
        correctRoute: 'IV',
        doseOptions: [
          { id: 'combo', label: 'Ceftriaxone 2 g IV OD + Metronidazole 500 mg IV q8h', correct: true },
          { id: 'cefonly', label: 'Ceftriaxone 2 g IV OD ตัวเดียวพอ', correct: false },
          { id: 'clinda', label: 'Ceftriaxone + Clindamycin (ไม่คลุม Ameba)', correct: false }
        ],
        masteryDrugs: ['ceftriaxone', 'metronidazole'],
        explanation: 'สไลด์ A3: Ceftriaxone + Metronidazole เป็นสูตรทองของ Liver abscess เพราะคลุมได้ครบทั้ง K. pneumoniae/E. coli + Bacteroides + E. histolytica!'
      },
      step4: {
        dayLabel: 'Day 3 (ผลเจาะระบายหนองกลับมา)',
        cultureResult: 'Pus aspiration: ครีมข้นเหลือง · C/S: Klebsiella pneumoniae (Ceftriaxone-S, Cipro-S, Amox/Clav-S) · Ameba PCR negative',
        clinicalUpdate: 'หลังใส่สายระบาย (PCD) + ยา ไข้ลงเหลือ 37.3°C ปวดท้องลดลงมาก หนองออกน้อยลง',
        actionPrompt: 'ผลยืนยัน Pyogenic K. pneumoniae (ไม่ใช่ Ameba) และไว Ceftriaxone — ปรับยาอย่างไร?',
        actionOptions: [
          { id: 'deesc', label: 'หยุด Metronidazole ได้ (De-escalate) คง Ceftriaxone IV ต่อจนอาการคงที่แล้ว Step-down ยากิน', sub: 'ไม่พบ Ameba และได้ K. pneumoniae เดี่ยวที่ไว Ceftriaxone', correct: true, feedback: 'ยอดเยี่ยม! De-escalate หยุด Metronidazole เมื่อตัด Ameba/Anaerobe ออกแล้ว และรักษาฝีตับรวม 4–6 สัปดาห์' },
          { id: 'esc', label: 'เปลี่ยนเป็น Meropenem IV', sub: 'กว้างกว่า', correct: false, feedback: 'เชื้อไว Ceftriaxone ชัดเจนและอาการดีขึ้นมากแล้ว ห้าม Escalate!' }
        ],
        durationOptions: [
          { id: '4-6w', label: '4–6 สัปดาห์ (IV 2 สัปดาห์ + PO step-down)', correct: true },
          { id: '5d', label: '5 วัน', correct: false },
          { id: '7d', label: '7 วัน', correct: false }
        ],
        explanation: 'Pyogenic liver abscess รักษา 4–6 สัปดาห์ (IV จนไข้ลงและฝียุบ แล้วต่อ PO ที่ไว เช่น Amox/Clav หรือ Cipro) และตรวจตาถ้าเป็น K. pneumoniae ในผู้ป่วย DM (เสี่ยง Endophthalmitis!)'
      },
      step5: {
        speaker: 'staff',
        speakerName: 'อ.นพดล (ID Staff)',
        questions: [
          {
            q: 'ถ้าผลเจาะหนองได้สีน้ำตาลคล้าย "กะปิ/Anchovy paste" และ PCR บวก E. histolytica หลังจบ Metronidazole 10 วันต้องให้ยาอะไรต่อ?',
            options: [
              { label: 'Luminal agent (เช่น Paromomycin) เพื่อกำจัด Cyst ในลำไส้ไม่ให้กลับเป็นซ้ำ', correct: true, feedback: 'แม่นมาก! Metronidazole ฆ่า Trophozoite ในเนื้อตับได้ดี แต่ต้องตามด้วย Luminal agent กำจัด Cyst ในลำไส้' },
              { label: 'Ceftriaxone IV ต่ออีก 4 สัปดาห์', correct: false, feedback: 'Ameba เป็นโปรโตซัว ไม่ตอบสนองต่อ Ceftriaxone' }
            ],
            pearl: 'A3 GI: Liver abscess = Ceftriaxone + Metronidazole · ถ้าเป็น K. pneumoniae ใน DM อย่าลืมเช็กตา (Endophthalmitis)!'
          }
        ]
      }
    },

    /* ======================== WARD 3: SKIN & STD CLINIC (A4, A5) ======================== */
    {
      id: 'w3_cellulitis',
      wardId: 'ward3',
      order: 1,
      title: 'Non-Purulent Cellulitis (MSSA/GAS)',
      subtitle: 'ขาซ้ายบวมแดงร้อนขอบไม่ชัด ไข้สูง ไม่มีหนอง',
      difficulty: 'Normal',
      sources: ['A4'],
      patient: {
        name: 'นาย ประเสริฐ',
        ageSex: 'ชาย 58 ปี (DM, tinea pedis ง่ามนิ้วเท้า)',
        setting: 'หอผู้ป่วยอายุรกรรม (IPD)',
        chiefComplaint: 'ขาซ้ายบวมแดงร้อน ลามขึ้นอย่างรวดเร็ว มีไข้หนาวสั่น 2 วัน',
        vitals: 'BT 38.9°C · PR 104 · RR 20 · BP 124/76',
        pe: 'Left lower leg: warm, tender, ill-defined erythema, no fluctuance/pus, no crepitus, pain proportionate to exam',
        labs: 'WBC 15,600 (N 84%) · Cr 0.9 · FBS 165',
        gramStain: 'Non-purulent cellulitis ไม่ต้อง swab ผิวหนัง',
        agarClue: 'Blood Agar: β-hemolysis (GAS) หรือ Golden β-hemolysis (MSSA)'
      },
      step1: {
        prompt: 'Step 1 (Organ): แยก Cellulitis ออกจาก Necrotizing Fasciitis (NF) รายนี้เป็นแบบใด?',
        options: [
          { id: 'a', label: 'Non-purulent Cellulitis (Moderate — มีไข้สูง Admit IV)', sub: 'ไม่มีหนอง ไม่มี pain out of proportion ไม่มี bullae/crepitus', correct: true, feedback: 'ถูกต้อง! มีไข้สูงและลามเร็วควร Admit ให้ IV anti-staph/strep ATB' },
          { id: 'b', label: 'Necrotizing Fasciitis (Surgical Emergency)', sub: 'ปวดเกินรอยโรค มี hemorrhagic bullae / crepitus / shock', correct: false, feedback: 'รายนี้ BP ปกติ ไม่มี bullae ไม่มี crepitus และปวดตามรอยโรค จึงเป็น Cellulitis' },
          { id: 'c', label: 'Purulent Abscess (ต้อง I&D เป็นหลัก)', sub: 'คลำได้ก้อนนุ่มมีหนอง', correct: false, feedback: 'ตรวจร่างกาย no fluctuance/pus จึงเป็น Non-purulent' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): เชื้อหลักของ Non-purulent Cellulitis คือ?',
        multi: true,
        choices: [
          { bugId: 'strep', label: 'GAS (β-hemolytic Strep)', sub: 'เชื้ออันดับ 1 ของ Non-purulent cellulitis', correct: true },
          { bugId: 'mssa', label: 'MSSA (S. aureus)', sub: 'พบร่วมได้บ่อย', correct: true },
          { bugId: 'pseudo', label: 'P. aeruginosa', sub: 'ไม่จำเป็นใน cellulitis ทั่วไป', correct: false },
          { bugId: 'anaerobe', label: 'Bacteroides', sub: 'ไม่ใช่แผลเบาหวานลึกมีกลิ่นเหม็น', correct: false }
        ],
        explanation: 'Non-purulent cellulitis เกิดจาก β-hemolytic Streptococci (GAS) และ MSSA เป็นหลัก'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): สั่งยา IV ที่ตรงเป้าที่สุดสำหรับ Cellulitis',
        allowCombo: false,
        drugPool: ['cefazolin', 'cloxacillin', 'ceftriaxone', 'meropenem', 'vancomycin', 'pip_tazo'],
        optimalRegimens: [['cefazolin'], ['cloxacillin']],
        acceptableRegimens: [],
        overbroadDrugs: ['ceftriaxone', 'meropenem', 'vancomycin', 'pip_tazo'],
        routes: ['IV', 'PO', 'IM'],
        correctRoute: 'IV',
        doseOptions: [
          { id: 'cfz', label: 'Cefazolin 1–2 g IV q8h หรือ Cloxacillin 1–2 g IV q6h', correct: true },
          { id: 'vanco', label: 'Vancomycin IV เป็น 1st-line ทุกราย', correct: false },
          { id: 'cef3', label: 'Ceftriaxone 2 g IV OD (กว้างกว่าครอบ Gram-)', correct: false }
        ],
        masteryDrugs: ['cefazolin', 'cloxacillin'],
        explanation: 'สไลด์ A4: Cellulitis IV ใช้ Cefazolin หรือ Cloxacillin (การให้ Ceftriaxone หรือ Pip/Tazo เป็น Over-broad และ Ceftriaxone ฆ่า MSSA ด้อยกว่า Cefazolin/Cloxa!)'
      },
      step4: {
        dayLabel: 'Day 3 Follow-up',
        cultureResult: 'Hemoculture ×2: No growth (Cellulitis มักเพาะเชื้อในเลือดไม่ขึ้น >90%)',
        clinicalUpdate: 'ไข้ลงมา 36.9°C ขอบแดงที่ขีดปากกาไว้ยุบลงชัดเจน ไม่บวมตึงแล้ว กินได้ดี',
        actionPrompt: 'Day 3 ขายุบ ไข้ลงแล้ว — Step-down เป็นยากินตัวใด?',
        actionOptions: [
          { id: 'po', label: 'IV→PO Switch เป็น Cephalexin หรือ Dicloxacillin PO ต่อจนครบ 5–7 วัน', sub: 'พร้อมรักษาง่ามเท้าอับชื้น (Tinea pedis) กันเป็นซ้ำ!', correct: true, feedback: 'ถูกต้อง! Cephalexin / Dicloxacillin PO เป็นตัว Step-down มาตรฐานของ Cefazolin / Cloxacillin' },
          { id: 'keepiv', label: 'ฉีด IV ต่ออีก 14 วัน', sub: 'กลัวไม่หายขาด', correct: false, feedback: 'เกินจำเป็น! Cellulitis ที่ตอบสนองดีใช้รวม 5–7 วันพอ' }
        ],
        durationOptions: [
          { id: '5-7d', label: 'รวม 5–7 วัน (ยกขาสูง + รักษา Tinea pedis)', correct: true },
          { id: '21d', label: '21 วัน', correct: false },
          { id: '2d', label: '2 วัน', correct: false }
        ],
        explanation: 'Cellulitis (A4): Cefazolin/Cloxacillin IV → Cephalexin/Dicloxacillin PO รวม 5–7 วัน (และแก้ปัจจัยเสี่ยงเช่น Tinea pedis)'
      },
      step5: {
        speaker: 'resident',
        speakerName: 'พี่ Resident Med',
        questions: [
          {
            q: 'ข้อดีของ Cefazolin เมื่อเทียบกับ Cloxacillin IV ในการรักษา Cellulitis / MSSA คือ?',
            options: [
              { label: 'ฉีดห่างกว่า (q8h vs q6h) และเกิด Phlebitis (เส้นเลือดดำอักเสบ) น้อยกว่า Cloxacillin มาก', correct: true, feedback: 'ถูกต้อง! Cloxacillin IV กัดเส้นเลือดเกิด phlebitis บ่อยมาก Cefazolin จึงนิยมใช้บนวอร์ด' },
              { label: 'Cefazolin ครอบ MRSA ได้ด้วย', correct: false, feedback: 'Cefazolin ไม่ครอบ MRSA!' }
            ],
            pearl: 'A4 Skin: Cellulitis = Cefazolin/Cloxacillin IV → Cephalexin/Dicloxacillin PO (อย่าเผลอสั่ง Ceftriaxone!)'
          }
        ]
      }
    },

    {
      id: 'w3_mrsa_abscess',
      wardId: 'ward3',
      order: 2,
      title: 'Purulent Abscess (CA-MRSA)',
      subtitle: 'ฝีหนองขนาด 4 ซม. ที่ต้นขา กิน Cephalexin มา 4 วันแล้วไม่ยุบ!',
      difficulty: 'Normal',
      sources: ['A4'],
      patient: {
        name: 'นาย เอก',
        ageSex: 'ชาย 27 ปี (นักกีฬาฟิตเนส)',
        setting: 'OPD ศัลยกรรม / อายุรกรรม',
        chiefComplaint: 'มีก้อนฝีปวดบวมแดงที่ต้นขาขวา 6 วัน กิน Cephalexin จากร้านยามา 4 วัน ก้อนโตขึ้นและมีไข้ต่ำๆ',
        vitals: 'BT 38.0°C · PR 88 · RR 18 · BP 118/74',
        pe: 'Right thigh: 4×4 cm erythematous tender fluctuant mass with surrounding cellulitis 3 cm',
        labs: 'Pus Gram stain (หลัง I&D): numerous PMN, Gram+ cocci in grape-like clusters',
        gramStain: 'Gram+ cocci in clusters (Staphylococci)',
        agarClue: 'Blood Agar: Golden β-hemolysis + ดื้อ Cefoxitin disk (FOX-R = MRSA!)'
      },
      step1: {
        prompt: 'Step 1 (Organ): การรักษา "หัวใจหลัก" ของ Purulent Abscess คืออะไร?',
        options: [
          { id: 'a', label: 'Purulent Skin Abscess (สงสัย CA-MRSA) · ต้อง I&D + Oral Anti-MRSA', sub: 'มี surrounding cellulitis + ไม่ตอบ Cephalexin', correct: true, feedback: 'ถูกต้อง! I&D (ผ่าระบายหนอง) สำคัญที่สุด และเนื่องจากมีไข้/surrounding cellulitis/ไม่ตอบ Cephalexin จึงให้ยาคลุม CA-MRSA ร่วมด้วย' },
          { id: 'b', label: 'ให้ยาปฏิชีวนะอย่างเดียวโดยไม่ผ่า I&D', sub: 'รอฝีแตกเอง', correct: false, feedback: 'ฝีหนองที่มี fluctuance ต้องทำ I&D เสมอ ยาอย่างเดียวซึมเข้าโพรงหนองไม่พอ!' },
          { id: 'c', label: 'Non-purulent Cellulitis', sub: 'ให้ Dicloxacillin ต่อ', correct: false, feedback: 'ไม่ตอบ Cephalexin แล้ว (β-lactam failure) ต้องสงสัย CA-MRSA' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): ฝีหนองที่ไม่ตอบต่อ Cephalexin + FOX-R คือเชื้อใด?',
        multi: false,
        choices: [
          { bugId: 'mrsa', label: 'CA-MRSA (S. aureus ดื้อ β-lactam)', sub: 'มีโล่ PBP2a (mecA) · FOX-R', correct: true },
          { bugId: 'mssa', label: 'MSSA', sub: 'ควรตอบสนองต่อ Cephalexin', correct: false },
          { bugId: 'strep', label: 'GAS', sub: 'ไว Cephalexin ดีมาก', correct: false },
          { bugId: 'gnr', label: 'E. coli', sub: 'Gram-negative rod', correct: false }
        ],
        explanation: 'CA-MRSA มี PBP2a จึงดื้อ Cephalexin / Dicloxacillin ทุกตัว แต่มักยังไวต่อยากินเช่น TMP-SMX, Doxycycline, Clindamycin'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): ยากิน OPD สำหรับ CA-MRSA หลังทำ I&D คือ?',
        allowCombo: false,
        drugPool: ['tmp_smx', 'clindamycin', 'doxycycline', 'dicloxacillin', 'amox_clav', 'vancomycin'],
        optimalRegimens: [['tmp_smx'], ['clindamycin'], ['doxycycline']],
        acceptableRegimens: [],
        overbroadDrugs: ['vancomycin'],
        routes: ['PO', 'IV', 'IM'],
        correctRoute: 'PO',
        doseOptions: [
          { id: 'tmpsmx', label: 'TMP-SMX (1–2 DS tabs PO BID) หรือ Clindamycin 300 mg PO q8h × 5–7 วัน', correct: true },
          { id: 'ivvanco', label: 'Admit ฉีด Vancomycin IV 14 วัน', correct: false },
          { id: 'amoxc', label: 'เปลี่ยนเป็น Amox/Clav PO', correct: false }
        ],
        masteryDrugs: ['tmp_smx', 'clindamycin'],
        explanation: 'CA-MRSA OPD (A4): ใช้ TMP-SMX, Doxycycline หรือ Clindamycin (เช็ก D-test!) — ไม่ต้อง Admit ฉีด Vancomycin ในเคสที่ไม่รุนแรง'
      },
      step4: {
        dayLabel: 'Day 3 (ผล Pus C/S กลับมา)',
        cultureResult: 'Pus C/S: MRSA (Cefoxitin-R, TMP-SMX-S, Erythromycin-R, Clindamycin-S แต่ D-test POSITIVE!)',
        clinicalUpdate: 'แผล I&D แห้งดี ไม่มีหนองใหม่ ไข้ลงแล้ว',
        actionPrompt: 'ดูผล C/S ให้ดี: "D-test POSITIVE" หมายความว่าอย่างไร?',
        actionOptions: [
          { id: 'dtest', label: 'ห้ามใช้ Clindamycin (Inducible resistance)! คง/เปลี่ยนเป็น TMP-SMX ครบ 5–7 วัน', sub: 'D-test บวก = เชื้อจะดื้อ Clindamycin ระหว่างรักษา!', correct: true, feedback: 'แม่นมาก! D-test Positive = Inducible MLSB resistance → ต้องหลีกเลี่ยง Clindamycin แล้วใช้ TMP-SMX (หรือ Doxycycline) แทน' },
          { id: 'useclinda', label: 'ใช้ Clindamycin ได้ปกติเพราะผลเขียนว่า Clindamycin-S', sub: 'D-test ไม่สำคัญ', correct: false, feedback: 'กับดักออกสอบระดับตำนาน! ถ้า D-test Positive จะเกิด Treatment failure ระหว่างกิน Clindamycin!' }
        ],
        durationOptions: [
          { id: '5-7d', label: '5–7 วัน (หลัง I&D)', correct: true },
          { id: '14d', label: '14 วัน', correct: false },
          { id: '28d', label: '28 วัน', correct: false }
        ],
        explanation: 'สไลด์ A4 & B1: D-test ตรวจ Inducible Clindamycin resistance ใน S. aureus ที่ Erythro-R / Clinda-S — ถ้าบวกห้ามใช้ Clindamycin!'
      },
      step5: {
        speaker: 'staff',
        speakerName: 'อ.นพดล (ID Staff)',
        questions: [
          {
            q: 'ถ้าคนไข้มี "Non-purulent cellulitis + Abscess" ร่วมกัน และเลือกใช้ TMP-SMX ควรระวังช่องโหว่อะไร?',
            options: [
              { label: 'TMP-SMX ครอบ GAS (Strep) ได้ไม่ดีนัก ถ้าสงสัย GAS ร่วมอาจต้องบวก β-lactam หรือใช้ Clindamycin (ถ้า D-test ลบ)', correct: true, feedback: 'ยอดเยี่ยม! TMP-SMX และ Doxycycline เด่น CA-MRSA แต่ไม่ค่อยครอบ β-hemolytic Strep' },
              { label: 'TMP-SMX ไม่ครอบ MRSA', correct: false, feedback: 'TMP-SMX ครอบ CA-MRSA ดีมาก!' }
            ],
            pearl: 'CA-MRSA = I&D + TMP-SMX / Doxy / Clinda (เช็ก D-test!) · HA-MRSA / รุนแรง = Vancomycin / Linezolid'
          }
        ]
      }
    },

    {
      id: 'w3_animal_bite',
      wardId: 'ward3',
      order: 3,
      title: 'Cat Bite Wound (แมวกัดมือ)',
      subtitle: 'แมวจรกัดหลังมือ 14 ชม. บวมแดงปวดมากอย่างรวดเร็ว',
      difficulty: 'Normal',
      sources: ['A4'],
      patient: {
        name: 'น.ส. แนน',
        ageSex: 'หญิง 31 ปี',
        setting: 'ER / OPD',
        chiefComplaint: 'ถูกแมวกัดที่หลังมือขวาเมื่อ 14 ชั่วโมงก่อน ตอนนี้บวมแดงปวดตุบๆ เร็วมาก',
        vitals: 'BT 38.1°C · PR 92 · RR 18 · BP 116/72',
        pe: 'Right dorsum of hand: 2 deep puncture wounds with erythema, swelling, tenderness; full ROM of fingers (no tenosynovitis)',
        labs: 'ไม่ต้องเจาะเลือดในเคสไม่รุนแรง · อย่าลืมเช็ก Tetanus + Rabies PEP!',
        gramStain: 'Polymicrobial: Pasteurella multocida (G- coccobacilli) + Staph/Strep + Oral Anaerobes',
        agarClue: 'Blood Agar + Anaerobic Agar (Polymicrobial bite flora)'
      },
      step1: {
        prompt: 'Step 1 (Organ): แผลแมวกัดที่มือมีลักษณะสำคัญและต้องทำอะไรบ้าง?',
        options: [
          { id: 'a', label: 'Cat Bite Wound at Hand · High-risk site (ต้องให้ Prophylactic/Empirical ATB + Rabies/Tetanus)', sub: 'แมวกัดฟันแหลมแทงลึก + ตำแหน่งมือเสี่ยงติดเชื้อสูงมาก ไม่ควรเย็บปิด!', correct: true, feedback: 'ถูกต้อง! แผลแมวกัดที่มือต้องให้ ATB ทุกราย + ล้างแผล + ไม่เย็บปิด + วัคซีนพิษสุนัขบ้า/บาดทะยัก' },
          { id: 'b', label: 'เย็บปิดแผลให้สวยงาม + ไม่ต้องให้ ATB', sub: 'แผลเล็กนิดเดียว', correct: false, feedback: 'ห้ามเย็บปิดแผลถูกกัดแบบ puncture ที่มือ! จะขังเชื้อ Pasteurella และ Anaerobe จนเป็นฝี' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): แผลแมวกัดต้องคลุม Polymicrobial กลุ่มใดบ้าง?',
        multi: true,
        choices: [
          { bugId: 'hflu', label: 'Pasteurella multocida (G- coccobacilli)', sub: 'บวมแดงเร็วใน <24 ชม.!', correct: true },
          { bugId: 'mssa', label: 'Staph / Strep', sub: 'เชื้อผิวหนังและช่องปาก', correct: true },
          { bugId: 'anaerobe', label: 'Oral Anaerobes', sub: 'Fusobacterium / Prevotella', correct: true },
          { bugId: 'pseudo', label: 'P. aeruginosa', sub: 'ไม่ใช่เชื้อหลักในแผลสัตว์กัด', correct: false }
        ],
        explanation: 'แผลหมา/แมวกัด = Pasteurella multocida (บวมเร็วใน 12–24 ชม.) + Staph/Strep + Anaerobes'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): Drug of Choice (DOC) ของแผลหมา/แมว/คนกัด คือ?',
        allowCombo: false,
        drugPool: ['amox_clav', 'cephalexin', 'dicloxacillin', 'clindamycin', 'ceftriaxone', 'meropenem'],
        optimalRegimens: [['amox_clav']],
        acceptableRegimens: [],
        overbroadDrugs: ['meropenem'],
        routes: ['PO', 'IV', 'IM'],
        correctRoute: 'PO',
        doseOptions: [
          { id: 'amoxc', label: 'Amox/Clav 875/125 mg PO BID (หรือ 625 mg TID) × 5–7 วัน', correct: true },
          { id: 'cloxa', label: 'Dicloxacillin / Cephalexin PO (เหมือน Cellulitis ทั่วไป)', correct: false },
          { id: 'clinda', label: 'Clindamycin PO เดี่ยว', correct: false }
        ],
        masteryDrugs: ['amox_clav'],
        explanation: 'สไลด์ A4: Amox/Clav เป็น DOC ของแผลกัดทุกชนิด! กับดักสำคัญ: ห้ามใช้ Cephalexin / Dicloxacillin / Clindamycin เดี่ยวๆ เพราะไม่ครอบ Pasteurella multocida!'
      },
      step4: {
        dayLabel: 'Day 2 Follow-up (นัดดูแผล 48 ชม.)',
        cultureResult: 'ไม่จำเป็นต้องส่งเพาะเชื้อในแผลไม่รุนแรงที่ตอบสนองดี',
        clinicalUpdate: 'มือยุบบวมลง 70% ขยับนิ้วได้สุดไม่เจ็บ ไข้ลงแล้ว ได้ฉีด Rabies vaccine + ERIG และ Tetanus เรียบร้อย',
        actionPrompt: 'แผลดีขึ้นชัดเจนใน 48 ชม. วางแผนต่ออย่างไร?',
        actionOptions: [
          { id: 'cont', label: 'กิน Amox/Clav ต่อให้ครบ 5–7 วัน + นัดฉีด Rabies vaccine ตามตาราง', sub: 'ดูแลแผลเปิดให้สะอาด', correct: true, feedback: 'ถูกต้อง! แผลกัดที่มือที่ตอบสนองดีกินครบ 5–7 วัน (ถ้าแค่ prophylaxis ในแผลยังไม่ติดเชื้อ 3–5 วัน)' },
          { id: 'iv', label: 'เปลี่ยนเป็น Meropenem IV', sub: 'กลัวติดเชื้อเข้ากระดูก', correct: false, feedback: 'แผลยุบและขยับนิ้วได้ดี ไม่ต้องเปลี่ยนเป็น IV' }
        ],
        durationOptions: [
          { id: '5-7d', label: '5–7 วัน (ติดเชื้อผิวหนังไม่ซับซ้อน)', correct: true },
          { id: '21d', label: '21 วัน', correct: false },
          { id: '1d', label: '1 วัน', correct: false }
        ],
        explanation: 'Amox/Clav 5–7 วัน + ติดตามอาการ 48 ชม. เพื่อเฝ้าระวัง Septic arthritis / Flexor tenosynovitis'
      },
      step5: {
        speaker: 'resident',
        speakerName: 'พี่ Resident ER',
        questions: [
          {
            q: 'ถ้าคนไข้แผลแมวกัด "แพ้ Penicillin รุนแรง" จะสั่งสูตรยาอะไรแทน Amox/Clav?',
            options: [
              { label: 'Doxycycline (หรือ Cipro/TMP-SMX) + Clindamycin หรือ Metronidazole', correct: true, feedback: 'เป๊ะ! ต้องจับคู่ตัวที่คลุม Pasteurella (Doxy/Cipro/TMP-SMX) + ตัวที่คลุม Anaerobe (Clinda/Metro)!' },
              { label: 'Cephalexin เดี่ยวๆ', correct: false, feedback: 'Cephalexin ไม่ครอบทั้ง Pasteurella และ Anaerobe!' }
            ],
            pearl: 'A4 Skin: Animal/Human bite = Amox/Clav (DOC) · ห้ามสั่ง Cephalexin/Dicloxacillin เดี่ยวเพราะพลาด Pasteurella!'
          }
        ]
      }
    },

    {
      id: 'w3_tss',
      wardId: 'ward3',
      order: 4,
      title: 'Toxic Shock Syndrome (TSS)',
      subtitle: 'ไข้สูง ความดันตก ผื่นแดงทั่วตัว + แผลผ่าตัดติดเชื้อ Staph',
      difficulty: 'Hard',
      sources: ['A4'],
      patient: {
        name: 'น.ส. กิ๊บ',
        ageSex: 'หญิง 23 ปี',
        setting: 'ER → ICU',
        chiefComplaint: 'ไข้สูง 40°C หน้ามืด ผื่นแดงคล้ายแดดเผาทั่วตัว ตาแดง ถ่ายเหลว 1 วัน หลังมีแผลฝีที่เข่า',
        vitals: 'BT 39.9°C · PR 132 · RR 26 · BP 78/48 (Shock!)',
        pe: 'Diffuse erythroderma (sunburn-like rash), conjunctival injection, strawberry tongue, erythematous wound at right knee',
        labs: 'WBC 19,200 · Plt 88,000 · Cr 2.3 · AST/ALT 140/160 · CPK 680 (Multiorgan involvement ≥3 systems)',
        gramStain: 'Wound swab: Gram+ cocci in clusters (S. aureus)',
        agarClue: 'Blood Agar: Golden β-hemolysis (S. aureus สร้าง TSST-1 superantigen)'
      },
      step1: {
        prompt: 'Step 1 (Organ): ไข้สูง + Shock + Erythroderma + Multiorgan (≥3 ระบบ) เข้าได้กับภาวะใด?',
        options: [
          { id: 'a', label: 'Staphylococcal Toxic Shock Syndrome (TSS · Septic Shock)', sub: 'Emergency! Resuscitation + Source control + Anti-toxin ATB', correct: true, feedback: 'ถูกต้อง! เข้าเกณฑ์ TSS ครบถ้วน ต้องให้สารน้ำ/Vasopressor + ล้างแผล/เอาสิ่งแปลกปลอมออก + ยาฆ่าเชื้อบวกยาลด Toxin!' },
          { id: 'b', label: 'Simple Cellulitis', sub: 'ให้ Cefazolin ตัวเดียว', correct: false, feedback: 'มี Shock + Erythroderma + ไต/ตับ/เกล็ดเลือดผิดปกติ เป็น TSS ต้องบวก Anti-toxin agent!' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): เชื้อหลักที่สร้าง Superantigen Toxin (TSST-1 / SpeA) ใน TSS คือ?',
        multi: true,
        choices: [
          { bugId: 'mssa', label: 'S. aureus (MSSA/MRSA)', sub: 'สร้าง TSST-1 superantigen', correct: true },
          { bugId: 'strep', label: 'GAS (S. pyogenes)', sub: 'Streptococcal TSS (สร้าง SpeA/B)', correct: true },
          { bugId: 'gnr', label: 'E. coli', sub: 'ไม่ก่อ TSS', correct: false },
          { bugId: 'atypical', label: 'Mycoplasma', sub: 'ไม่ก่อ TSS', correct: false }
        ],
        explanation: 'TSS เกิดจาก Superantigen toxin ของ S. aureus หรือ GAS ที่กระตุ้น T-cell อย่างรุนแรงจนเกิด Cytokine storm'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): สั่งยา Combo ที่ฆ่าเชื้อ + ยับยั้งการสร้าง Toxin!',
        allowCombo: true,
        drugPool: ['cloxacillin', 'cefazolin', 'clindamycin', 'vancomycin', 'ceftriaxone', 'meropenem'],
        optimalRegimens: [['cloxacillin', 'clindamycin'], ['cefazolin', 'clindamycin'], ['vancomycin', 'clindamycin']],
        acceptableRegimens: [],
        overbroadDrugs: ['ceftriaxone', 'meropenem'],
        routes: ['IV', 'PO', 'IM'],
        correctRoute: 'IV',
        doseOptions: [
          { id: 'tss', label: 'Cloxacillin/Cefazolin (หรือ Vanco ถ้าเสี่ยง MRSA) IV + Clindamycin 600–900 mg IV q8h', correct: true },
          { id: 'mono', label: 'Cloxacillin IV ตัวเดียว (ไม่ต้องบวก Clindamycin)', correct: false },
          { id: 'po', label: 'Dicloxacillin PO', correct: false }
        ],
        masteryDrugs: ['cloxacillin', 'clindamycin'],
        explanation: 'สไลด์ A4: หัวใจของ TSS คือต้องบวก **Clindamycin** (จับ 50S ribosome ยับยั้งการสร้าง Toxin ได้แม้เชื้อหยุดแบ่งตัว!) คู่กับ Anti-staph β-lactam (หรือ Vancomycin ถ้าเสี่ยง MRSA) ± IVIG'
      },
      step4: {
        dayLabel: 'Day 3 Follow-up (ICU)',
        cultureResult: 'Wound C/S: MSSA (Cloxacillin-S, Clindamycin-S) · H/C: No growth',
        clinicalUpdate: 'หยุด Vasopressor ได้แล้ว ความดัน 112/70 ไข้ลงเหลือ 37.4°C ค่าไตและเกล็ดเลือดดีขึ้น',
        actionPrompt: 'ผลขึ้น MSSA (ไว Cloxacillin) และอาการคงที่แล้ว ปรับแผนอย่างไร?',
        actionOptions: [
          { id: 'deesc', label: 'De-escalate (ถ้าเริ่ม Vanco ให้เปลี่ยนเป็น Cloxacillin/Cefazolin) + ให้ Clindamycin ต่อจนพ้นภาวะ shock/toxin แล้วครบ 10–14 วัน', sub: 'MSSA ต้องใช้ β-lactam เสมอ (ดีกว่า Vanco!)', correct: true, feedback: 'ยอดเยี่ยม! ถ้าผลขึ้น MSSA ต้องรีบ De-escalate จาก Vanco กลับมา Cloxacillin/Cefazolin เสมอ และให้ Clindamycin ช่วงแรกจนพ้นระยะ Toxin' },
          { id: 'keepvanco', label: 'ใช้ Vancomycin ต่อจนครบ 14 วันเพราะแรงกว่า', sub: 'ไม่ต้องเปลี่ยน', correct: false, feedback: 'ผิด! ใน MSSA, Cloxacillin/Cefazolin ฆ่าเชื้อเร็วกว่าและลดอัตราตายได้ดีกว่า Vancomycin อย่างมีนัยสำคัญ!' }
        ],
        durationOptions: [
          { id: '10-14d', label: '10–14 วัน', correct: true },
          { id: '3d', label: '3 วัน', correct: false },
          { id: '5d', label: '5 วัน', correct: false }
        ],
        explanation: 'TSS รักษา 10–14 วัน (ให้ Clindamycin ช่วง 48–72 ชม. แรกจนพ้น shock) และพิจารณา IVIG ในรายที่รุนแรงมาก (โดยเฉพาะ Strep TSS)'
      },
      step5: {
        speaker: 'staff',
        speakerName: 'อ.นพดล (ID Staff)',
        questions: [
          {
            q: 'ทำไม Clindamycin ถึงเป็นพระเอกที่ต้องบวกเพิ่มใน Toxic Shock Syndrome และ Necrotizing Fasciitis?',
            options: [
              { label: 'ยับยั้ง Ribosome 50S ทำให้หยุดการสร้าง Superantigen Toxin ได้ทันที (และไม่ถูกจำกัดด้วย Eagle effect)', correct: true, feedback: 'เป๊ะมาก! Penicillin/Cloxa ฆ่าเชื้อได้แต่หยุด toxin ที่กำลังผลิตไม่ได้เร็วเท่า Clindamycin (หรือ Linezolid)' },
              { label: 'เพราะ Clindamycin เป็น Bactericidal ที่แรงกว่า Cloxacillin', correct: false, feedback: 'Clindamycin เป็น Bacteriostatic แต่จุดเด่นคือ Anti-toxin effect!' }
            ],
            pearl: 'A4 Skin: TSS = Anti-staph (Cloxa/Cefazolin หรือ Vanco) + Clindamycin (ยับยั้ง 50S Toxin!) ± IVIG'
          }
        ]
      }
    },

    {
      id: 'w3_melioidosis',
      wardId: 'ward3',
      order: 5,
      title: 'Melioidosis (ไข้ดิน · B. pseudomallei)',
      subtitle: 'ชาวนาอีสาน เบาหวาน ไข้สูงหนาวสั่น ฝีในม้ามและปอด',
      difficulty: 'Hard',
      sources: ['A4', 'A6'],
      patient: {
        name: 'นาย บุญมี',
        ageSex: 'ชาย 54 ปี (ชาวนา จ.ขอนแก่น · DM type 2 คุมไม่ดี)',
        setting: 'หอผู้ป่วยอายุรกรรม (IPD)',
        chiefComplaint: 'ไข้สูงหนาวสั่น ไอเหนื่อย ปวดท้องซ้ายบน 5 วัน หลังลุยโคลนทำนาช่วงหน้าฝน',
        vitals: 'BT 39.4°C · PR 116 · RR 24 · BP 102/64',
        pe: 'Crepitation at RUL, tender splenomegaly, small pustule at left shin',
        labs: 'WBC 14,800 · FBS 286 · Cr 1.4',
        imaging: 'CXR: RUL patchy infiltration · US Abdomen: Multiple small splenic abscesses',
        gramStain: 'Pus Gram: Gram-negative rods with bipolar staining (Safety-pin appearance!)',
        agarClue: 'Ashdown Agar: โคโลนีสีม่วงย่นคล้ายกลีบกุหลาบ (Wrinkled violet) · ดื้อ Colistin/Gentamicin!'
      },
      step1: {
        prompt: 'Step 1 (Organ): ชาวนาอีสาน + DM + ฝีหลายอวัยวะ (ปอด/ม้าม) + Safety-pin GNR คือ?',
        options: [
          { id: 'a', label: 'Disseminated Melioidosis (B. pseudomallei)', sub: 'Intensive IV phase (≥10–14 วัน) → Eradication PO phase (3–6 เดือน)!', correct: true, feedback: 'ถูกต้อง! ประวัติชาวนา + DM + หน้าฝน + Multiple splenic abscesses + Safety-pin GNR คือ Melioidosis ชัดเจน!' },
          { id: 'b', label: 'CAP ธรรมดา', sub: 'ให้ Ceftriaxone + Azithromycin', correct: false, feedback: 'อันตรายมาก!! B. pseudomallei ดื้อ Ceftriaxone โดยธรรมชาติ! ถ้ารักษาแบบ CAP ธรรมดาคนไข้จะเสียชีวิต!' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): B. pseudomallei มีลักษณะดื้อยาคล้ายกลุ่มใด (ต้องใช้ Anti-pseudomonal)?',
        multi: false,
        choices: [
          { bugId: 'pseudo', label: 'Burkholderia pseudomallei (กลุ่ม Pseudomonadales / G- rod)', sub: 'Safety-pin · ดื้อ Ceftriaxone/Gentamicin/Colistin!', correct: true },
          { bugId: 'strep', label: 'S. pneumoniae', sub: 'Gram+ diplococci', correct: false },
          { bugId: 'mssa', label: 'S. aureus', sub: 'Gram+ clusters', correct: false },
          { bugId: 'spiro', label: 'Leptospira', sub: 'Spirochete', correct: false }
        ],
        explanation: 'B. pseudomallei ดื้อ Penicillin, Ampicillin, 1st/2nd gen Ceph, Ceftriaxone, Gentamicin และ Colistin โดยธรรมชาติ!'
      },
      step3: {
        prompt: 'Step 3 (3D — Intensive Phase IV): สั่งยา Intensive Phase สำหรับ Melioidosis (A4/A6)',
        allowCombo: false,
        drugPool: ['ceftazidime', 'meropenem', 'ceftriaxone', 'pip_tazo', 'tmp_smx', 'gentamicin'],
        optimalRegimens: [['ceftazidime'], ['meropenem']],
        acceptableRegimens: [['ceftazidime', 'tmp_smx']],
        overbroadDrugs: [],
        routes: ['IV', 'PO', 'IM'],
        correctRoute: 'IV',
        doseOptions: [
          { id: 'caz', label: 'Ceftazidime 2 g IV q8h (หรือ Meropenem 1 g IV q8h ในราย ICU/Shock) ≥10–14 วัน', correct: true },
          { id: 'cef3', label: 'Ceftriaxone 2 g IV OD', correct: false },
          { id: 'tmppo', label: 'TMP-SMX PO เดี่ยวตั้งแต่แรกเลย', correct: false }
        ],
        masteryDrugs: ['ceftazidime', 'tmp_smx'],
        explanation: 'สไลด์ A4: Melioidosis Intensive phase = **Ceftazidime IV** (หรือ Meropenem ถ้ามี Septic shock / CNS) อย่างน้อย 10–14 วัน (ถ้ามีฝีอวัยวะลึกอาจนาน 4 สัปดาห์)'
      },
      step4: {
        dayLabel: 'Day 14 (จบ Intensive Phase · ไข้ลงแล้ว)',
        cultureResult: 'H/C & Pus C/S: Burkholderia pseudomallei (Ceftazidime-S, Meropenem-S, TMP-SMX-S)',
        clinicalUpdate: 'ไข้ลงสนิทตั้งแต่ Day 7 อาการปอดและม้ามดีขึ้นมาก พร้อมกลับบ้านไปต่อ Eradication Phase',
        actionPrompt: 'ยาตัวเลือกแรกสำหรับ **Eradication Phase (PO)** เพื่อป้องกัน Melioidosis กลับเป็นซ้ำคือ?',
        actionOptions: [
          { id: 'tmpsmx', label: 'TMP-SMX PO กินต่อเนื่อง 3–6 เดือน (12–20 สัปดาห์)', sub: 'ลดอัตรา Relapse จาก >20% เหลือ <5%', correct: true, feedback: 'ถูกต้องที่สุด! Melioidosis ต้องต่อ Eradication phase ด้วย TMP-SMX 3–6 เดือนเสมอ (ถ้าแพ้ใช้ Amox/Clav หรือ Doxy)' },
          { id: 'stop', label: 'หยุดยาได้เลยหลังครบ IV 14 วัน', sub: 'ไข้ลงแล้ว', correct: false, feedback: 'ห้ามหยุด! Melioidosis มีอัตรา Relapse สูงมากถ้าไม่กิน Eradication phase 3–6 เดือน' }
        ],
        durationOptions: [
          { id: '3-6m', label: 'Eradication PO 3–6 เดือน (12–20 สัปดาห์)', correct: true },
          { id: '7d', label: '7 วัน', correct: false },
          { id: '14d', label: '14 วัน', correct: false }
        ],
        explanation: 'Melioidosis มี 2 เฟสเสมอ: 1) Intensive IV (Ceftazidime/Meropenem ≥10–14 วัน) → 2) Eradication PO (TMP-SMX 3–6 เดือน)'
      },
      step5: {
        speaker: 'staff',
        speakerName: 'อ.นพดล (ID Staff)',
        questions: [
          {
            q: 'ข้อใดเป็นกับดักสำคัญของ B. pseudomallei ที่ทำให้นศพ.สั่งยาผิดบ่อยที่สุด?',
            options: [
              { label: 'B. pseudomallei ดื้อ Ceftriaxone, Gentamicin และ Colistin! ต้องใช้ Ceftazidime หรือ Meropenem เท่านั้น', correct: true, feedback: 'จำขึ้นใจ! โจทย์ชาวนาอีสาน+DM+ฝีตับ/ม้าม/ปอด ห้ามสั่ง Ceftriaxone เด็ดขาด ต้อง Ceftazidime หรือ Meropenem!' },
              { label: 'B. pseudomallei ไว Penicillin G มาก', correct: false, feedback: 'ดื้อ Penicillin G โดยธรรมชาติ!' }
            ],
            pearl: 'A4: Melioidosis = Intensive: Ceftazidime (หรือ Mero) IV ≥14 วัน → Eradication: TMP-SMX PO 3–6 เดือน'
          }
        ]
      }
    },

    {
      id: 'w3_syphilis',
      wardId: 'ward3',
      order: 6,
      title: 'Primary Syphilis (+ Jarisch-Herxheimer)',
      subtitle: 'แผลริมแข็งไม่เจ็บที่อวัยวะเพศ ผล RPR 1:32 · ฉีดยาแล้วไข้หนาวสั่น!',
      difficulty: 'Normal',
      sources: ['A5'],
      patient: {
        name: 'นาย เจมส์',
        ageSex: 'ชาย 28 ปี',
        setting: 'STD Clinic / OPD',
        chiefComplaint: 'มีแผลเดี่ยวๆ ไม่เจ็บที่อวัยวะเพศมา 10 วัน มีประวัติเพศสัมพันธ์ไม่ได้ป้องกันเมื่อ 4 สัปดาห์ก่อน',
        vitals: 'BT 36.9°C · PR 76 · RR 16 · BP 118/74',
        pe: 'Single 1 cm clean-based, indurated, painless ulcer (chancre) at coronal sulcus; painless bilateral inguinal LN',
        labs: 'Syphilis CIA (Treponemal): Reactive · RPR: Reactive 1:32 · Anti-HIV: Negative',
        gramStain: 'ย้อม Gram ไม่ติด — ต้องใช้ Dark-field microscopy เห็นเกลียวเคลื่อนไหว',
        agarClue: 'ไม่สามารถเพาะเชื้อ T. pallidum บน Agar ได้!'
      },
      step1: {
        prompt: 'Step 1 (Organ): แผลเดี่ยว ขอบแข็ง ไม่เจ็บ + RPR 1:32 คือระยะใดของ Syphilis?',
        options: [
          { id: 'a', label: 'Primary Syphilis (Early Syphilis <1 ปี)', sub: 'Painless chancre · รักษาด้วย Single-dose IM', correct: true, feedback: 'ถูกต้อง! Primary Syphilis อยู่ในกลุ่ม Early Syphilis (<1 ปี)' },
          { id: 'b', label: 'Late Latent Syphilis (>1 ปี)', sub: 'ต้องฉีด 3 สัปดาห์ติดกัน', correct: false, feedback: 'มีแผล Chancre ชัดเจนและรับเชื้อมา 4 สัปดาห์ เป็น Primary (Early) Syphilis' },
          { id: 'c', label: 'Chancroid (H. ducreyi)', sub: 'แผลนิ่ม เจ็บมาก มีหนอง', correct: false, feedback: 'Chancroid เป็นแผลเจ็บ (painful) ขอบนิ่ม แต่รายนี้เป็นแผลแข็งไม่เจ็บ + RPR บวก' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): เลือกเชื้อเกลียวสว่านตัวนี้',
        multi: false,
        choices: [
          { bugId: 'spiro', label: 'Treponema pallidum (Spirochete)', sub: 'เกลียวบาง · Dark-field · เพาะเชื้อไม่ได้', correct: true },
          { bugId: 'hflu', label: 'Haemophilus ducreyi', sub: 'แผลริมอ่อน (เจ็บ)', correct: false },
          { bugId: 'atypical', label: 'Chlamydia trachomatis', sub: 'ท่อปัสสาวะอักเสบ', correct: false },
          { bugId: 'gnr', label: 'E. coli', sub: 'Enteric GNR', correct: false }
        ],
        explanation: 'Treponema pallidum เป็น Spirochete ที่ยังไวต่อ Penicillin G 100% (ไม่เคยดื้อ Penicillin!)'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): สั่งยามาตรฐานสำหรับ Early Syphilis (ระวัง Route!)',
        allowCombo: false,
        drugPool: ['pen_g', 'doxycycline', 'ceftriaxone', 'azithromycin', 'amoxicillin', 'ciprofloxacin'],
        optimalRegimens: [['pen_g']],
        acceptableRegimens: [['doxycycline']],
        overbroadDrugs: ['ciprofloxacin'],
        routes: ['IM', 'IV', 'PO'],
        correctRoute: 'IM',
        doseOptions: [
          { id: 'bpg', label: 'Benzathine Penicillin G 2.4 million units IM × 1 เข็ม (Single dose)', correct: true },
          { id: 'bpg3', label: 'Benzathine Penicillin G 2.4 mU IM สัปดาห์ละครั้ง × 3 สัปดาห์', correct: false },
          { id: 'azith', label: 'Azithromycin 2 g PO single dose เป็น 1st-line', correct: false }
        ],
        masteryDrugs: ['pen_g'],
        explanation: 'สไลด์ A5 STD: Early Syphilis = **Benzathine Penicillin G 2.4 mU IM single dose** (หากแพ้ Penicillin ให้ Doxycycline 100 mg PO BID × 14 วัน; ห้ามใช้ Azithromycin เพราะดื้อสูง!)'
      },
      step4: {
        dayLabel: '8 ชั่วโมงหลังฉีด Benzathine PenG (คนไข้กลับมา ER!)',
        cultureResult: 'ไม่มียาอื่นเพิ่มเติม · ผิวหนังไม่มีลมพิษ ไม่มีหายใจลำบาก',
        clinicalUpdate: '8 ชม. หลังฉีดยามีไข้สูง 38.6°C หนาวสั่น ปวดเมื่อยตัว ปวดหัว (BP 116/72 ปกติ ไม่มีผื่นลมพิษ)',
        actionPrompt: 'เกิดอะไรขึ้นใน 8 ชม. หลังฉีด Penicillin รักษา Syphilis และจัดการอย่างไร?',
        actionOptions: [
          { id: 'jh', label: 'Jarisch-Herxheimer Reaction! ให้ยาลดไข้/NSAIDs + อธิบายว่าหายเองใน 24 ชม. (ไม่ใช่แพ้ยา!)', sub: 'เกิดจากเชื้อ Spirochete แตกพร้อมกันปล่อย Endotoxin/Lipoprotein', correct: true, feedback: 'เป๊ะมาก!! ห้ามติดป้าย "แพ้ Penicillin" ให้คนไข้เด็ดขาด เพราะนี่คือ Jarisch-Herxheimer Reaction ไม่ใช่ Drug allergy!' },
          { id: 'allergy', label: 'Anaphylaxis แพ้ Penicillin — ฉีด Adrenaline และลงประวัติแพ้ยาถาวร', sub: 'ห้ามใช้ Penicillin อีก', correct: false, feedback: 'ไม่มีลมพิษ ไม่มีหลอดลมตีบ BP ปกติ — อาการไข้หนาวสั่นใน 24 ชม. แรกหลังฉีดยา Syphilis คือ Jarisch-Herxheimer!' }
        ],
        durationOptions: [
          { id: 'single', label: 'ฉีด Single dose ครบแล้ว (นัดตรวจ RPR ซ้ำที่ 6, 12 เดือน ลดลง ≥4 เท่า)', correct: true },
          { id: '3w', label: 'ต้องเปลี่ยนไปฉีดต่ออีก 3 สัปดาห์', correct: false }
        ],
        explanation: 'Jarisch-Herxheimer Reaction เกิดใน 24 ชม. แรกหลังรักษา Syphilis (โดยเฉพาะ Early syphilis) รักษาตามอาการด้วยยาลดไข้และหายเองใน 24 ชม.'
      },
      step5: {
        speaker: 'staff',
        speakerName: 'อ.นพดล (ID Staff)',
        questions: [
          {
            q: 'ถ้าเป็น "หญิงตั้งครรภ์เป็น Syphilis และแพ้ Penicillin" แนวทางมาตรฐานคืออะไร?',
            options: [
              { label: 'ทำ Penicillin Desensitization แล้วฉีด Benzathine Penicillin G (เพราะยาอื่นป้องกัน Congenital syphilis ไม่ได้!)', correct: true, feedback: 'แม่นมาก! Doxycycline ห้ามใช้ในหญิงตั้งครรภ์ และมีเพียง Penicillin เท่านั้นที่ป้องกัน Congenital syphilis ได้สมบูรณ์' },
              { label: 'ให้ Doxycycline 14 วันแทนได้เลย', correct: false, feedback: 'Doxycycline ห้ามใช้ในหญิงตั้งครรภ์!' }
            ],
            pearl: 'A5 STD: Early Syphilis = Benzathine PenG 2.4 mU IM ×1 · Late/Unknown = ×3 wk · Neurosyphilis = Aqueous PenG IV 10–14 วัน · ระวัง Jarisch-Herxheimer!'
          }
        ]
      }
    },

    {
      id: 'w3_gonorrhea',
      wardId: 'ward3',
      order: 7,
      title: 'Acute Gonococcal Urethritis (GC)',
      subtitle: 'หนองข้นไหลจากท่อปัสสาวะ แสบขัด · Guideline ไทย 2567 ใช้โดสไหน?',
      difficulty: 'Normal',
      sources: ['A5'],
      patient: {
        name: 'นาย โอม',
        ageSex: 'ชาย 25 ปี',
        setting: 'STD Clinic / OPD',
        chiefComplaint: 'ปัสสาวะแสบขัด มีหนองสีเหลืองข้นไหลจากท่อปัสสาวะมา 3 วัน',
        vitals: 'BT 37.0°C · PR 78 · RR 16 · BP 118/74',
        pe: 'Purulent urethral discharge, no genital ulcer, no scrotal tenderness',
        labs: 'Urethral discharge Gram stain: numerous PMN with **intracellular Gram-negative diplococci** (เม็ดกาแฟคู่ในเม็ดเลือดขาว)',
        gramStain: 'Intracellular Gram-negative kidney-shaped diplococci',
        agarClue: 'Thayer-Martin / Modified Chocolate Agar (CO₂ 5%)'
      },
      step1: {
        prompt: 'Step 1 (Organ): Gram stain พบ Intracellular Gram- diplococci ชัดเจน วินิจฉัยคือ?',
        options: [
          { id: 'a', label: 'Uncomplicated Gonococcal Urethritis (ต้องคัดกรอง/คลุม Chlamydia ร่วมด้วย)', sub: 'GC มักพบร่วมกับ Chlamydia (Co-infection) สูง!', correct: true, feedback: 'ถูกต้อง! พบเชื้อหนองในแท้ชัดเจน และควรคลุม Chlamydia (NGU) ร่วมด้วยถ้ายังไม่ได้ตรวจ NAAT แยก' },
          { id: 'b', label: 'Non-gonococcal Urethritis (NGU) อย่างเดียว', sub: 'ให้ Doxycycline เดี่ยว', correct: false, feedback: 'Gram stain พบ Intracellular Gram- diplococci ชัดเจน เป็น Gonorrhea!' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): เลือกเชื้อที่ต้องคลุมในการรักษาหนองใน (กรณีไม่มีผล NAAT Chlamydia)',
        multi: true,
        choices: [
          { bugId: 'hflu', label: 'Neisseria gonorrhoeae (Gram- diplococci)', sub: 'ดื้อ Penicillin/Cipro/Azithro สูง ต้องใช้ Ceftriaxone!', correct: true },
          { bugId: 'atypical', label: 'Chlamydia trachomatis (Intracellular)', sub: 'พบร่วมกับ GC บ่อยมาก!', correct: true },
          { bugId: 'mrsa', label: 'MRSA', sub: 'ไม่ใช่เชื้อ STD', correct: false },
          { bugId: 'anaerobe', label: 'Bacteroides', sub: 'ไม่ใช่เชื้อหลัก', correct: false }
        ],
        explanation: 'N. gonorrhoeae (Intracellular G- diplococci) มักพบร่วมกับ C. trachomatis (Intracellular atypical)'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): ตามแนวทางประเทศไทย 2567 (สไลด์ A5) สั่งยา GC + คลุม Chlamydia อย่างไร?',
        allowCombo: true,
        drugPool: ['ceftriaxone', 'doxycycline', 'azithromycin', 'ciprofloxacin', 'pen_g', 'cefixime'],
        optimalRegimens: [['ceftriaxone', 'doxycycline'], ['ceftriaxone']],
        acceptableRegimens: [['ceftriaxone', 'azithromycin']],
        overbroadDrugs: [],
        routes: ['IM', 'PO', 'IV'],
        correctRoute: 'IM',
        doseOptions: [
          { id: 'gc1g', label: 'Ceftriaxone 1 g IM single dose (ไทย 2567!) + Doxycycline 100 mg PO BID × 7 วัน (คลุม Chlamydia)', correct: true },
          { id: 'gc250', label: 'Ciprofloxacin 500 mg PO single dose', correct: false },
          { id: 'pen', label: 'Benzathine Penicillin G 2.4 mU IM', correct: false }
        ],
        masteryDrugs: ['ceftriaxone', 'doxycycline'],
        explanation: 'อัปเดตสไลด์ A5 (แนวทางไทย 2567): Gonorrhea ใช้ **Ceftriaxone 1 g IM single dose** (ปรับเพิ่มจาก 250/500 mg เพื่อสู้สายพันธุ์ดื้อยา!) + Doxycycline 7 วัน ถ้ายังไม่ได้ตัด Chlamydia'
      },
      step4: {
        dayLabel: 'Day 7 Follow-up',
        cultureResult: 'Urine NAAT: N. gonorrhoeae Positive, C. trachomatis Positive · HIV/Syphilis screening Negative',
        clinicalUpdate: 'หนองหยุดไหลตั้งแต่ Day 2 อาการแสบขัดหายสนิท',
        actionPrompt: 'อาการหายดีแล้ว สิ่งสำคัญที่ห้ามลืมใน STD Clinic คือ?',
        actionOptions: [
          { id: 'partner', label: 'รักษาคู่นอน (Partner treatment) + งดเพศสัมพันธ์ 7 วันหลังรักษา + ตรวจซ้ำถ้ามีอาการ', sub: 'กัน Ping-pong reinfection!', correct: true, feedback: 'ถูกต้องที่สุด! ถ้าไม่รักษาคู่นอนจะติดกลับไปกลับมา (Ping-pong effect)' },
          { id: 'repeat', label: 'ฉีด Ceftriaxone 1 g ซ้ำทุกสัปดาห์อีก 3 ครั้ง', sub: 'กันดื้อยา', correct: false, feedback: 'ไม่จำเป็น! ฉีดเข็มเดียวเพียงพอแล้ว' }
        ],
        durationOptions: [
          { id: 'single7', label: 'Ceftriaxone Single dose + Doxycycline 7 วัน', correct: true },
          { id: '14d', label: 'Ceftriaxone 14 วัน', correct: false }
        ],
        explanation: 'รักษาคู่นอน + ตรวจคัดกรอง HIV/Syphilis/HBV + งดเพศสัมพันธ์ 7 วัน'
      },
      step5: {
        speaker: 'resident',
        speakerName: 'พี่ Resident STD Clinic',
        questions: [
          {
            q: 'ทำไมปัจจุบันไม่แนะนำให้ใช้ Azithromycin 1 g single dose คู่กับ Ceftriaxone เป็นสูตรหลักสำหรับ Chlamydia แล้ว (เปลี่ยนเป็น Doxycycline 7 วัน)?',
            options: [
              { label: 'Doxycycline 7 วันกำจัด Chlamydia (โดยเฉพาะ Rectal) ดีกว่า และลดการกระตุ้นให้ N. gonorrhoeae ดื้อ Azithromycin', correct: true, feedback: 'แม่นมาก! เป็นเหตุผลหลักของทั้ง CDC และแนวทางไทย 2567' },
              { label: 'เพราะ Azithromycin ห้ามใช้ในผู้ชาย', correct: false, feedback: 'ใช้ได้ แต่ Doxycycline 7 วันประสิทธิภาพดีกว่าและลดปัญหาดื้อ Macrolide' }
            ],
            pearl: 'A5 STD (ไทย 2567): GC = Ceftriaxone 1 g IM ×1 · NGU/Chlamydia = Doxycycline 100 mg BID ×7 วัน (Azithro เก็บไว้กรณีหญิงตั้งครรภ์/กินไม่ครบ)'
          }
        ]
      }
    },

    /* ======================== WARD 4: SYSTEMIC & TROPICAL (A6) ======================== */
    {
      id: 'w4_typhoid',
      wardId: 'ward4',
      order: 1,
      title: 'Enteric Fever (Typhoid Fever)',
      subtitle: 'ไข้สูงลอยแบบขั้นบันได 7 วัน ชีพจรช้ากว่าไข้ (Relative bradycardia)',
      difficulty: 'Normal',
      sources: ['A6'],
      patient: {
        name: 'นาย ต้น',
        ageSex: 'ชาย 22 ปี',
        setting: 'หอผู้ป่วยอายุรกรรม (IPD)',
        chiefComplaint: 'ไข้สูงขึ้นเรื่อยๆ มา 7 วัน ปวดหัว ปวดท้องอืด ท้องผูกสลับถ่ายเหลว',
        vitals: 'BT 39.5°C · PR 76 (Relative bradycardia!) · RR 18 · BP 110/68',
        pe: 'Coated tongue, faint salmon-colored maculopapular rash on abdomen (Rose spots), mild hepatosplenomegaly',
        labs: 'WBC 4,100 (Leukopenia) · Plt 135,000 · AST/ALT 95/110 · H/C pending',
        gramStain: 'Hemoculture: Gram-negative rods (motile)',
        agarClue: 'MacConkey Agar: โคโลนีสีใส/ซีด (Non-Lactose Fermenter · Salmonella Typhi)'
      },
      step1: {
        prompt: 'Step 1 (Organ): ไข้สูงลอย + Relative bradycardia + Rose spots + Leukopenia เข้าได้กับ?',
        options: [
          { id: 'a', label: 'Enteric Fever (Typhoid Fever · Systemic GNR bacteremia)', sub: 'Admit ให้ Empirical IV/PO ATB + ส่ง Hemoculture (ไวสุดสัปดาห์ที่ 1!)', correct: true, feedback: 'ถูกต้อง! สัปดาห์แรกของ Typhoid เจาะ Hemoculture โอกาสขึ้นสูงสุด (60–80%)' },
          { id: 'b', label: 'Acute Viral Upper Respiratory Infection', sub: 'ให้ Paracetamol กลับบ้าน', correct: false, feedback: 'ไข้สูงลอย 7 วัน + Relative bradycardia + Hepatosplenomegaly ต้องนึกถึง Enteric fever' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): เชื้อก่อโรค Typhoid Fever คือกลุ่มใด?',
        multi: false,
        choices: [
          { bugId: 'gnr', label: 'Salmonella enterica serovar Typhi (NLF GNR)', sub: 'MacConkey สีซีด (Non-LF)', correct: true },
          { bugId: 'atypical', label: 'Orientia tsutsugamushi', sub: 'มักมี Eschar', correct: false },
          { bugId: 'spiro', label: 'Leptospira', sub: 'ปวดน่อง ตาแดง', correct: false },
          { bugId: 'mssa', label: 'S. aureus', sub: 'Gram+ clusters', correct: false }
        ],
        explanation: 'S. Typhi เป็น Non-lactose fermenting Gram-negative rod (MacConkey สีใส) ที่แพร่ทางอาหาร/น้ำปนเปื้อน'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): สั่งยา Empirical IV สำหรับ Typhoid ที่ Admit',
        allowCombo: false,
        drugPool: ['ceftriaxone', 'ciprofloxacin', 'azithromycin', 'amoxicillin', 'meropenem', 'vancomycin'],
        optimalRegimens: [['ceftriaxone'], ['ciprofloxacin'], ['azithromycin']],
        acceptableRegimens: [],
        overbroadDrugs: ['meropenem', 'vancomycin'],
        routes: ['IV', 'PO', 'IM'],
        correctRoute: 'IV',
        doseOptions: [
          { id: 'cef', label: 'Ceftriaxone 2 g IV OD (ปลอดภัยสุดเมื่อยังไม่รู้ผลดื้อ FQ)', correct: true },
          { id: 'vanco', label: 'Vancomycin IV', correct: false },
          { id: 'amox', label: 'Amoxicillin PO 3 วัน', correct: false }
        ],
        masteryDrugs: ['ceftriaxone', 'ciprofloxacin'],
        explanation: 'สไลด์ A6: Typhoid ที่ Admit ใช้ Ceftriaxone 2 g IV OD (หรือ Azithromycin PO ในเคสไม่รุนแรง; Cipro ใช้เมื่อผลยืนยันว่าไว FQ เพราะปัจจุบันในเอเชียใต้/เอเชียตะวันออกเฉียงใต้ดื้อ FQ เพิ่มขึ้น)'
      },
      step4: {
        dayLabel: 'Day 4 Follow-up',
        cultureResult: 'Hemoculture: Salmonella Typhi (Ceftriaxone-S, Azithromycin-S, Ciprofloxacin-S)',
        clinicalUpdate: 'ไข้เริ่มลงเหลือ 37.4°C (Typhoid ไข้ลงช้าหน่อย ประมาณ 4–5 วัน!) ปวดท้องลดลง กินได้ดี',
        actionPrompt: 'ผลขึ้น S. Typhi ไวทั้ง Ceftriaxone และ Cipro — ทำอย่างไรต่อ?',
        actionOptions: [
          { id: 'po', label: 'IV→PO Switch เป็น Ciprofloxacin (หรือ Azithromycin) PO ต่อจนครบ 7–14 วัน', sub: 'ผลยืนยันไว Cipro แล้ว เปลี่ยนเป็นยากินกลับบ้านได้!', correct: true, feedback: 'ถูกต้อง! เมื่อไข้ลงและผลไว Cipro/Azithro สามารถ Step-down เป็นยากินต่อจนครบคอร์ส' },
          { id: 'esc', label: 'เปลี่ยนเป็น Meropenem เพราะ Day 3 ไข้ยังไม่ลงสนิท', sub: 'กลัวดื้อยา', correct: false, feedback: 'Typhoid ไข้จะค่อยๆ ลงใน 4–5 วันเป็นปกติ (ไม่ลงพรวดพราดใน 24 ชม. เหมือน Scrub typhus!)' }
        ],
        durationOptions: [
          { id: '7-14d', label: '7–14 วัน (Ceftriaxone 10–14 วัน / Cipro 7–10 วัน)', correct: true },
          { id: '3d', label: '3 วัน', correct: false }
        ],
        explanation: 'จำคลินิก: ไข้ Typhoid มักลงใน 4–5 วันหลังได้ยา (ช้ากว่า Scrub typhus ที่ลงใน 24–48 ชม.)'
      },
      step5: {
        speaker: 'resident',
        speakerName: 'พี่ Resident ID',
        questions: [
          {
            q: 'ภาวะแทรกซ้อนอันตรายในสัปดาห์ที่ 3 ของ Typhoid Fever ที่ไม่ได้รักษาคือ?',
            options: [
              { label: 'Intestinal bleeding / Ileal perforation (ที่ Peyer\'s patches)', correct: true, feedback: 'เป๊ะมาก! สัปดาห์ที่ 3 เกิด necrosis ที่ Peyer\'s patch ทำให้เลือดออกหรือลำไส้ทะลุได้' },
              { label: 'Acute Rheumatic Fever', correct: false, feedback: 'ARF เป็นของ GAS pharyngitis' }
            ],
            pearl: 'A6 Systemic: Typhoid = Ceftriaxone (IPD) หรือ Azithromycin/Cipro (ถ้าไว) · ไข้ลงใน 4–5 วัน'
          }
        ]
      }
    },

    {
      id: 'w4_scrub_typhus',
      wardId: 'ward4',
      order: 2,
      title: 'Scrub Typhus (ไข้รากสาดใหญ่ · Eschar!)',
      subtitle: 'กลับจากเดินป่า ไข้สูง ปวดหัว ตรวจเจอแผลสะเก็ดดำที่รักแร้',
      difficulty: 'Normal',
      sources: ['A6'],
      patient: {
        name: 'นาย ภูมิ',
        ageSex: 'ชาย 30 ปี',
        setting: 'OPD / IPD อายุรกรรม',
        chiefComplaint: 'ไข้สูง หนาวสั่น ปวดหัวรุนแรง ปวดเมื่อยตัว 5 วัน หลังไปกางเต็นท์เดินป่าภาคเหนือเมื่อ 10 วันก่อน',
        vitals: 'BT 39.2°C · PR 104 · RR 20 · BP 112/70',
        pe: 'Painless black necrotic crust with erythematous rim (**Eschar**) at left axilla! Generalized lymphadenopathy',
        labs: 'WBC 7,400 · Plt 102,000 · AST/ALT 132/148 (Mild transaminitis) · Scrub typhus IgM pending',
        gramStain: 'Obligate intracellular bacteria — ย้อม Gram ไม่ติด',
        agarClue: 'ไม่ขึ้นบน Agar ทั่วไป (วินิจฉัยจาก Eschar + Serology/PCR)'
      },
      step1: {
        prompt: 'Step 1 (Organ): ไข้สูงหลังเดินป่า + ตรวจเจอ **Eschar** ที่รักแร้ วินิจฉัยคือ?',
        options: [
          { id: 'a', label: 'Scrub Typhus (Orientia tsutsugamushi)', sub: 'Pathognomonic sign = Eschar (จากตัวไรอ่อน/Chigger กัด)!', correct: true, feedback: 'ถูกต้อง! เจอ Eschar + ไข้หลังเข้าป่า = Scrub typhus เริ่มยาได้เลยไม่ต้องรอผล Serology!' },
          { id: 'b', label: 'Dengue Hemorrhagic Fever (รอผลอย่างเดียวไม่ให้ ATB)', sub: 'เกล็ดเลือดต่ำ 102,000', correct: false, feedback: 'กับดักในไทย! Scrub typhus ทำเกล็ดเลือดต่ำและตับอักเสบคล้ายไข้เลือดออกได้ แต่มี Eschar ชัดเจน ต้องรีบให้ Doxycycline!' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): Orientia tsutsugamushi อยู่ในกลุ่มเชื้อใด?',
        multi: false,
        choices: [
          { bugId: 'atypical', label: 'Orientia tsutsugamushi (Intracellular / Rickettsiales)', sub: 'อยู่ในเซลล์ · ดื้อ β-lactam โดยธรรมชาติ!', correct: true },
          { bugId: 'spiro', label: 'Leptospira', sub: 'ไม่มี Eschar', correct: false },
          { bugId: 'gnr', label: 'Salmonella Typhi', sub: 'ไม่มี Eschar', correct: false },
          { bugId: 'mssa', label: 'S. aureus', sub: 'ไม่ใช่แผล Eschar ของตัวไรอ่อน', correct: false }
        ],
        explanation: 'O. tsutsugamushi (Scrub typhus) และ R. typhi (Murine typhus) เป็น Obligate intracellular bacteria — ใช้ β-lactam ไม่ได้ผลเลย!'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): Drug of Choice ของ Scrub & Murine Typhus คือ?',
        allowCombo: false,
        drugPool: ['doxycycline', 'azithromycin', 'ceftriaxone', 'amox_clav', 'ciprofloxacin', 'meropenem'],
        optimalRegimens: [['doxycycline']],
        acceptableRegimens: [['azithromycin']],
        overbroadDrugs: ['ceftriaxone', 'meropenem'],
        routes: ['PO', 'IV', 'IM'],
        correctRoute: 'PO',
        doseOptions: [
          { id: 'doxy', label: 'Doxycycline 100 mg PO BID × 7 วัน (หญิงตั้งครรภ์ใช้ Azithromycin)', correct: true },
          { id: 'cef', label: 'Ceftriaxone 2 g IV OD', correct: false },
          { id: 'amox', label: 'Amox/Clav PO 7 วัน', correct: false }
        ],
        masteryDrugs: ['doxycycline'],
        explanation: 'สไลด์ A6: Scrub/Murine typhus = **Doxycycline 100 mg PO BID × 7 วัน** (ถ้าตั้งครรภ์ใช้ Azithromycin)'
      },
      step4: {
        dayLabel: 'Day 2 Follow-up (48 ชม.)',
        cultureResult: 'Scrub typhus IgM: Positive',
        clinicalUpdate: 'ไข้ลงฮวบเหลือ 36.7°C ภายใน 24–36 ชม. หลังกิน Doxycycline! หายปวดหัว สดชื่นมาก',
        actionPrompt: 'ไข้ลงเร็วมากใน 24–48 ชม. (Dramatic defervescence) แผนต่อคือ?',
        actionOptions: [
          { id: 'cont', label: 'กิน Doxycycline ต่อจนครบ 7 วัน', sub: 'การที่ไข้ลงเร็วใน 48 ชม. ยืนยันการวินิจฉัย Scrub typhus ได้ดีมาก!', correct: true, feedback: 'ถูกต้อง! ถ้าได้ Doxycycline 48 ชม. ไข้ไม่ลงเลย ให้ทบทวนการวินิจฉัยใหม่!' },
          { id: 'stop', label: 'หยุดยาได้เลยใน Day 2', sub: 'ไข้ลงแล้ว', correct: false, feedback: 'ต้องกินให้ครบ 7 วันเพื่อป้องกัน Relapse' }
        ],
        durationOptions: [
          { id: '7d', label: '7 วัน', correct: true },
          { id: '2d', label: '2 วัน', correct: false },
          { id: '21d', label: '21 วัน', correct: false }
        ],
        explanation: 'Scrub typhus ตอบสนองต่อ Doxycycline เร็วมาก (ไข้ลงใน 24–48 ชม.) กินครบ 7 วัน'
      },
      step5: {
        speaker: 'staff',
        speakerName: 'อ.นพดล (ID Staff)',
        questions: [
          {
            q: 'ถ้าผู้ป่วย Scrub typhus รายนี้เป็น "หญิงตั้งครรภ์ 24 สัปดาห์" เราจะเปลี่ยนไปใช้ยาอะไรแทน Doxycycline?',
            options: [
              { label: 'Azithromycin (500 mg OD × 3–5 วัน หรือ 1 g แล้วตามด้วย 500 mg)', correct: true, feedback: 'ถูกต้อง! Azithromycin ปลอดภัยในหญิงตั้งครรภ์และได้ผลดีมากใน Scrub typhus' },
              { label: 'Ceftriaxone IV', correct: false, feedback: 'Ceftriaxone ไม่ครอบ O. tsutsugamushi!' }
            ],
            pearl: 'A6 Tropical: Scrub/Murine typhus = Doxycycline 7 วัน (ตั้งครรภ์ → Azithromycin) · อย่าลืมแหวกรักแร้/ขาหนีบหา Eschar!'
          }
        ]
      }
    },

    {
      id: 'w4_leptospirosis',
      wardId: 'ward4',
      order: 3,
      title: 'Severe Leptospirosis (Weil\'s Disease)',
      subtitle: 'ลุยน้ำท่วม ไข้สูง ปวดน่อง ตาแดง ตัวเหลือง ไตวายเฉียบพลัน',
      difficulty: 'Hard',
      sources: ['A6'],
      patient: {
        name: 'นาย สมหมาย',
        ageSex: 'ชาย 44 ปี (เกษตรกร)',
        setting: 'หอผู้ป่วยอายุรกรรม (IPD)',
        chiefComplaint: 'ไข้สูง หนาวสั่น ปวดน่องสองข้างมาก ตาแดง ตัวเหลือง ปัสสาวะออกน้อย 4 วัน หลังลุยน้ำท่วมขัง',
        vitals: 'BT 39.1°C · PR 112 · RR 24 · BP 98/60 · SpO₂ 95% RA',
        pe: 'Marked conjunctival suffusion (ตาแดงไม่มีขี้ตา), icteric sclera, severe calf tenderness bilateral',
        labs: 'WBC 13,400 · Plt 72,000 · Cr 3.4 (AKI!) · TB/DB 8.5/6.2 · AST/ALT 98/86 · CPK 1,450',
        gramStain: 'Dark-field microscopy (ไม่ใช่ Gram stain): fine coiled spirochetes',
        agarClue: 'ไม่ขึ้นบน Agar ทั่วไป (ใช้ EMJH medium พิเศษ หรือตรวจ IgM/PCR)'
      },
      step1: {
        prompt: 'Step 1 (Organ): ลุยน้ำ + ปวดน่อง + ตาแดง + เหลือง + ไตวาย (Weil\'s syndrome) ระดับความรุนแรงคือ?',
        options: [
          { id: 'a', label: 'Severe Leptospirosis (Weil\'s Disease · Organ dysfunction)', sub: 'มี AKI + Jaundice + Thrombocytopenia → ต้อง Admit ให้ IV ATB!', correct: true, feedback: 'ถูกต้อง! Severe leptospirosis มี Organ failure (ไต/ตับ/ปอด) ต้องให้ IV ATB ทันที' },
          { id: 'b', label: 'Mild Anicteric Leptospirosis (OPD)', sub: 'ให้ Doxycycline PO กลับบ้าน', correct: false, feedback: 'มี Cr 3.4 + TB 8.5 + BP 98/60 เป็น Severe (Weil\'s) ห้ามให้ยากินกลับบ้าน!' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): Leptospira interrogans อยู่ในกลุ่มเชื้อใด?',
        multi: false,
        choices: [
          { bugId: 'spiro', label: 'Leptospira interrogans (Spirochete)', sub: 'เกลียวปลายงอ (Hooked ends)', correct: true },
          { bugId: 'atypical', label: 'Orientia tsutsugamushi', sub: 'Scrub typhus', correct: false },
          { bugId: 'gnr', label: 'E. coli', sub: 'Gram- rod', correct: false },
          { bugId: 'strep', label: 'GAS', sub: 'Gram+ chains', correct: false }
        ],
        explanation: 'Leptospira เป็น Spirochete ที่แพร่ทางปัสสาวะหนูในน้ำท่วมขัง ไวต่อ Penicillin G, Ceftriaxone และ Doxycycline'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): สั่งยา IV สำหรับ Severe Leptospirosis (A6)',
        allowCombo: false,
        drugPool: ['ceftriaxone', 'pen_g', 'doxycycline', 'meropenem', 'vancomycin', 'ciprofloxacin'],
        optimalRegimens: [['ceftriaxone'], ['pen_g']],
        acceptableRegimens: [['doxycycline']],
        overbroadDrugs: ['meropenem', 'vancomycin'],
        routes: ['IV', 'PO', 'IM'],
        correctRoute: 'IV',
        doseOptions: [
          { id: 'cef', label: 'Ceftriaxone 1–2 g IV OD (หรือ Penicillin G 1.5 mU IV q6h) × 7 วัน', correct: true },
          { id: 'vanco', label: 'Vancomycin IV 14 วัน', correct: false },
          { id: 'cipro', label: 'Ciprofloxacin PO 5 วัน', correct: false }
        ],
        masteryDrugs: ['ceftriaxone', 'pen_g'],
        explanation: 'สไลด์ A6: Severe Leptospirosis ใช้ **Ceftriaxone IV** (สะดวก ฉีด OD และคลุม GNR sepsis ไปด้วยระหว่างรอผล!) หรือ **Penicillin G IV** (ส่วน Mild OPD ใช้ Doxycycline PO)'
      },
      step4: {
        dayLabel: 'Day 3 Follow-up',
        cultureResult: 'Leptospira PCR (Blood): Positive · H/C: No growth',
        clinicalUpdate: 'ไข้ลงแล้ว Cr เริ่มลดจาก 3.4 → 2.1 ปัสสาวะออกดี ไม่มีไอเป็นเลือด (Pulmonary hemorrhage negative)',
        actionPrompt: 'อาการดีขึ้นชัดเจน วางแผนระยะเวลาการรักษาอย่างไร?',
        actionOptions: [
          { id: '7d', label: 'ให้ Ceftriaxone IV (หรือ Step-down Doxycycline PO เมื่อกินได้และอาการคงที่) จนครบ 7 วัน', sub: 'Leptospirosis รักษาครบ 7 วัน', correct: true, feedback: 'ถูกต้อง! ครบ 7 วัน + ประคับประคองน้ำ/เกลือแร่ และเฝ้าระวัง Pulmonary hemorrhage' },
          { id: '28d', label: 'ให้ IV ต่อจนครบ 28 วัน', sub: 'กลัวไตไม่ฟื้น', correct: false, feedback: 'ไม่จำเป็น! 7 วันเพียงพอในการกำจัดเชื้อ' }
        ],
        durationOptions: [
          { id: '7d', label: '7 วัน', correct: true },
          { id: '3d', label: '3 วัน', correct: false },
          { id: '21d', label: '21 วัน', correct: false }
        ],
        explanation: 'Leptospirosis รักษา 7 วัน (Mild: Doxy PO · Severe: Ceftriaxone หรือ PenG IV)'
      },
      step5: {
        speaker: 'resident',
        speakerName: 'พี่ Resident Med',
        questions: [
          {
            q: 'ถ้ามีกลุ่มอาสาสมัครต้องลงพื้นที่น้ำท่วมสูงที่มีการระบาด Leptospirosis ยาสำหรับ Chemoprophylaxis คือ?',
            options: [
              { label: 'Doxycycline 200 mg PO สัปดาห์ละ 1 ครั้ง (ช่วงที่เสี่ยง)', correct: true, feedback: 'เป๊ะมาก! สไลด์ A6: Doxycycline 200 mg weekly ใช้ป้องกัน Leptospirosis ในกลุ่มเสี่ยงสูงได้' },
              { label: 'Ceftriaxone 2 g IM ทุกสัปดาห์', correct: false, feedback: 'ใช้ Doxycycline 200 mg PO สัปดาห์ละครั้ง' }
            ],
            pearl: 'A6 Tropical: Leptospirosis Mild = Doxy PO · Severe (Weil\'s) = Ceftriaxone / PenG IV 7 วัน · Prophylaxis = Doxy 200 mg/wk'
          }
        ]
      }
    },

    {
      id: 'w4_actinomycosis',
      wardId: 'ward4',
      order: 4,
      title: 'Cervicofacial Actinomycosis (กับดัก Anaerobe!)',
      subtitle: 'ก้อนแข็งเรื้อรังที่มุมกรามมีรูหนอง + เม็ดสีเหลือง Sulfur granules',
      difficulty: 'Hard',
      sources: ['A6'],
      patient: {
        name: 'นาย ดำรง',
        ageSex: 'ชาย 49 ปี (ฟันผุเรื้อรัง เพิ่งถอนฟันกรามเมื่อ 2 เดือนก่อน)',
        setting: 'OPD / IPD ศัลยกรรมช่องปาก-อายุรกรรม',
        chiefComplaint: 'มีก้อนแข็งไม่ค่อยเจ็บที่มุมกรามขวามา 6 สัปดาห์ มีรูเปิดซึมหนองปนเม็ดเล็กๆ สีเหลือง',
        vitals: 'BT 37.4°C · PR 80 · RR 16 · BP 124/76',
        pe: 'Indurated woody mass at right mandibular angle with draining sinus tract and yellowish **sulfur granules**',
        labs: 'WBC 10,800 · Biopsy/Gram: branching filamentous Gram-positive rods, modified acid-fast NEGATIVE',
        gramStain: 'Branching filamentous Gram-positive rods (Modified AFB Negative — แยกจาก Nocardia!)',
        agarClue: 'Anaerobic Blood Agar: โตช้า 5–14 วัน (Molar-tooth colonies)'
      },
      step1: {
        prompt: 'Step 1 (Organ): ก้อนแข็งที่กรามหลังทำฟัน + Sinus tract + Sulfur granules + Mod-AFB Negative คือ?',
        options: [
          { id: 'a', label: 'Cervicofacial Actinomycosis (Lumpy jaw)', sub: 'Chronic granulomatous anaerobic infection — ต้องรักษานาน 6–12 เดือน!', correct: true, feedback: 'ถูกต้อง! Sulfur granules + Branching G+ rods + Mod-AFB Negative = Actinomycosis (ถ้า Mod-AFB Positive = Nocardia!)' },
          { id: 'b', label: 'Nocardiosis', sub: 'ต้องใช้ TMP-SMX', correct: false, feedback: 'Nocardia เป็น Aerobe และ Modified Acid-Fast POSITIVE (มักเจอในปอด/สมองคนภูมิต่ำ)' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): Actinomyces israelii จัดอยู่ในกลุ่มใด (แต่มีข้อยกเว้นเรื่องยา!)?',
        multi: false,
        choices: [
          { bugId: 'anaerobe', label: 'Actinomyces israelii (Anaerobic G+ branching rod)', sub: 'กับดัก: เป็น Anaerobe แต่ดื้อ Metronidazole!', correct: true },
          { bugId: 'mssa', label: 'S. aureus', sub: 'Gram+ clusters', correct: false },
          { bugId: 'gnr', label: 'Enteric GNR', sub: 'Gram- rods', correct: false },
          { bugId: 'spiro', label: 'Spirochete', sub: 'เกลียวสว่าน', correct: false }
        ],
        explanation: 'Actinomyces เป็น Anaerobic Gram+ branching rod ที่ไว Penicillin มาก แต่ **ดื้อ Metronidazole, Cephalexin และ Dicloxacillin โดยธรรมชาติ!**'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): Drug of Choice ของ Actinomycosis คือ? (ระวังกับดัก Metronidazole!)',
        allowCombo: false,
        drugPool: ['pen_g', 'amoxicillin', 'metronidazole', 'cephalexin', 'dicloxacillin', 'ciprofloxacin'],
        optimalRegimens: [['pen_g'], ['amoxicillin']],
        acceptableRegimens: [],
        overbroadDrugs: [],
        routes: ['IV', 'PO', 'IM'],
        correctRoute: 'IV',
        doseOptions: [
          { id: 'peng', label: 'High-dose Penicillin G IV (18–24 mU/day) 2–6 สัปดาห์ → Step-down Amoxicillin / Pen V PO', correct: true },
          { id: 'metro', label: 'Metronidazole IV (เพราะเป็น Anaerobe)', correct: false },
          { id: 'cloxa', label: 'Dicloxacillin / Cephalexin PO', correct: false }
        ],
        masteryDrugs: ['pen_g', 'amoxicillin'],
        explanation: 'สไลด์ A6: Actinomycosis = **Penicillin G IV → Amoxicillin / Pen V PO** — ห้ามใช้ Metronidazole, Cephalexin, Dicloxacillin เด็ดขาด!'
      },
      step4: {
        dayLabel: 'Week 4 Follow-up (หลังได้ Penicillin G IV)',
        cultureResult: 'Anaerobic culture: Actinomyces israelii (Penicillin-S)',
        clinicalUpdate: 'ก้อนที่กรามยุบลงมาก รูหนองปิดสนิทแล้ว พร้อม Step-down เป็นยากินกลับบ้าน',
        actionPrompt: 'Step-down เป็น Amoxicillin / Pen V PO แล้วต้องกินนานแค่ไหน?',
        actionOptions: [
          { id: 'long', label: 'Amoxicillin หรือ Penicillin V PO ต่อเนื่องนาน 6–12 เดือน', sub: 'ต้องรักษานานเพราะเนื้อเยื่อพังผืดหนา ยาซึมยาก เสี่ยง Relapse สูง', correct: true, feedback: 'ถูกต้อง! Actinomycosis ต้องรักษาด้วย Penicillin/Amoxicillin นาน 6–12 เดือน' },
          { id: 'short', label: 'กินต่ออีก 7 วันก็พอ', sub: 'รูหนองปิดแล้ว', correct: false, feedback: 'ถ้ารักษาสั้นจะกลับเป็นซ้ำเกือบแน่นอน!' }
        ],
        durationOptions: [
          { id: '6-12m', label: '6–12 เดือน (IV 2–6 สัปดาห์ + PO ต่อ)', correct: true },
          { id: '14d', label: '14 วัน', correct: false },
          { id: '1m', label: '1 เดือน', correct: false }
        ],
        explanation: 'Actinomycosis (A6): High-dose PenG IV 2–6 สัปดาห์ แล้วต่อ Amoxicillin/Pen V PO รวม 6–12 เดือน'
      },
      step5: {
        speaker: 'staff',
        speakerName: 'อ.นพดล (ID Staff)',
        questions: [
          {
            q: 'ข้อสอบออกบ่อยมาก: ยา 3 ตัวใดที่ "ห้ามใช้" ใน Actinomycosis แม้จะเป็น Anaerobe / Gram+?',
            options: [
              { label: 'Metronidazole, Cephalexin และ Dicloxacillin (เชื้อดื้อโดยธรรมชาติ!)', correct: true, feedback: 'จำแม่นระดับเทพ! ทั้ง 3 ตัวนี้อยู่ในสไลด์ A6 เลยว่าห้ามใช้ใน Actinomycosis' },
              { label: 'Penicillin G และ Amoxicillin', correct: false, feedback: 'สองตัวนี้คือ Drug of Choice!' }
            ],
            pearl: 'A6: Actinomycosis (Mod-AFB−, Sulfur granules) = PenG/Amox 6–12 เดือน · ห้าม Metro/Cephalexin/Dicloxa! (ต่างจาก Nocardia ที่ Mod-AFB+ ใช้ TMP-SMX)'
          }
        ]
      }
    },

    /* ======================== WARD 5: ICU & IMMUNOCOMPROMISED BOSS (A6, A7) ======================== */
    {
      id: 'w5_fn_high',
      wardId: 'ward5',
      order: 1,
      title: 'BOSS · High-Risk Febrile Neutropenia + C-Line',
      subtitle: 'AML หลังเคมี ANC 120 ไข้ 38.9°C มีรอยแดงกดเจ็บรอบ Central Line!',
      difficulty: 'Boss',
      sources: ['A6'],
      patient: {
        name: 'นาย ธีระ',
        ageSex: 'ชาย 48 ปี (AML Day 10 post-chemotherapy)',
        setting: 'Hematology / ICU Ward',
        chiefComplaint: 'ไข้สูงหนาวสั่น 38.9°C มา 2 ชั่วโมง ปวดแดงบริเวณสาย Hickman central line',
        vitals: 'BT 38.9°C · PR 118 · RR 22 · BP 102/64',
        pe: 'Erythema, warmth, and tenderness around right subclavian central line exit site; lungs clear; abdomen soft',
        labs: 'WBC 300 (ANC = 120 cells/µL · Profound Neutropenia!) · Plt 32,000 · Cr 1.0 · MASCC score = 16 (High Risk!)',
        gramStain: 'รีบเจาะ H/C จาก Peripheral + C-line พร้อมกัน แล้วให้ยาภายใน 1 ชม.!',
        agarClue: 'ต้องคลุม P. aeruginosa + Enterobacterales + MRSA (เพราะติดเชื้อ C-line!)'
      },
      step1: {
        prompt: 'Step 1 (Organ): ANC 120 + ไข้ 38.9°C + C-line site infection ประเมินระดับความเสี่ยงอย่างไร?',
        options: [
          { id: 'a', label: 'High-Risk Febrile Neutropenia + Catheter-Related Infection (Emergency!)', sub: 'ต้องให้ Anti-pseudomonal β-lactam + Vancomycin ภายใน 1 ชั่วโมง!', correct: true, feedback: 'ถูกต้อง! High-risk FN ต้องได้ Anti-pseudomonal β-lactam ทันที และเคสนี้มี C-line site infection จึงมีข้อบ่งชี้บวก Vancomycin!' },
          { id: 'b', label: 'Low-Risk FN — ให้ Cipro + Amox/Clav PO กลับบ้าน', sub: 'รักษา OPD', correct: false, feedback: 'AML post-chemo ANC 120 + MASCC <21 + C-line infection เป็น High-risk FN ห้ามให้กลับบ้านเด็ดขาด!' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): High-Risk FN ที่มีแผลแดงรอบ C-line ต้องคลุมเชื้อ 2 ตัวหลักใด?',
        multi: true,
        choices: [
          { bugId: 'pseudo', label: 'P. aeruginosa (+ Enterobacterales)', sub: 'หัวใจของ FN ทุกเคส!', correct: true },
          { bugId: 'mrsa', label: 'MRSA / CoNS (Catheter-related)', sub: 'มีข้อบ่งชี้บวก Vanco เพราะ C-line infection!', correct: true },
          { bugId: 'spiro', label: 'Spirochete', sub: 'ไม่เกี่ยว', correct: false },
          { bugId: 'atypical', label: 'Mycoplasma', sub: 'ไม่ใช่เชื้อหลักแรกรับ', correct: false }
        ],
        explanation: 'High-risk FN ต้องคลุม Pseudomonas เสมอ + บวก Vancomycin เมื่อมีข้อบ่งชี้ (C-line infection / Cellulitis / Pneumonia / Hemodynamic instability / Known MRSA)'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): สั่งยา Combo ภายใน 1 ชั่วโมงสำหรับ High-Risk FN + C-line!',
        allowCombo: true,
        drugPool: ['cefepime', 'pip_tazo', 'ceftazidime', 'meropenem', 'vancomycin', 'ceftriaxone'],
        optimalRegimens: [['cefepime', 'vancomycin'], ['pip_tazo', 'vancomycin'], ['ceftazidime', 'vancomycin'], ['meropenem', 'vancomycin']],
        acceptableRegimens: [],
        overbroadDrugs: [],
        routes: ['IV', 'PO', 'IM'],
        correctRoute: 'IV',
        doseOptions: [
          { id: 'fn', label: 'Cefepime 2 g IV q8h (หรือ Pip/Tazo 4.5 g q6h) + Vancomycin IV (Loading + TDM)', correct: true },
          { id: 'cef3', label: 'Ceftriaxone + Vancomycin (ไม่คลุม Pseudomonas!)', correct: false },
          { id: 'mono', label: 'Cefepime เดี่ยว ไม่ต้องบวก Vancomycin', correct: false }
        ],
        masteryDrugs: ['cefepime', 'vancomycin'],
        explanation: 'สไลด์ A6: High-risk FN = Anti-pseudomonal β-lactam (Cefepime / Pip-Tazo / Ceftazidime / Carbapenem) + **Vancomycin** เมื่อมี C-line infection (หมายเหตุ: Cefepime + Vanco เสี่ยง AKI น้อยกว่า Pip/Tazo + Vanco!)'
      },
      step4: {
        dayLabel: 'Day 3 Follow-up',
        cultureResult: 'H/C (Peripheral & C-line): No growth at 48–72h · รอยแดงรอบ C-line ยุบลงมาก',
        clinicalUpdate: 'ไข้ลงมา 37.0°C ความดันปกติ แต่อยู่ในช่วง ANC ยังต่ำ (ANC 250)',
        actionPrompt: 'ครบ 48–72 ชม. H/C ไม่ขึ้น MRSA และไข้ลงแล้ว — จัดการ Vancomycin อย่างไร?',
        actionOptions: [
          { id: 'stopvanco', label: 'หยุด Vancomycin ได้ (De-escalate!) เพื่อลดพิษไต แต่คง Anti-pseudomonal β-lactam จนกว่า ANC จะฟื้น', sub: 'กฎทอง FN: ไม่ขึ้น G+ ดื้อยาใน 48–72 ชม. ให้รีบหยุด Vancomycin!', correct: true, feedback: 'สุดยอด Stewardship! IDSA/สไลด์ A6: หยุด Vancomycin หลัง 48–72 ชม. ถ้า H/C ไม่ขึ้น MRSA/G+ เพื่อลด Nephrotoxicity!' },
          { id: 'keepboth', label: 'ให้ Vancomycin คู่ Cefepime ไปเรื่อยๆ จนกว่า ANC >1,500', sub: 'กันเหนียว', correct: false, feedback: 'เพิ่มความเสี่ยงไตวาย (AKI) และ VRE โดยไม่จำเป็น!' }
        ],
        durationOptions: [
          { id: 'anc', label: 'คง β-lactam จนไข้ลงและ ANC ฟื้น (>500)', correct: true },
          { id: '3d', label: 'หยุดยาทั้งหมดใน Day 3', correct: false }
        ],
        explanation: 'Stewardship ใน FN: เริ่ม Vancomycin เมื่อมีข้อบ่งชี้ แต่ต้องประเมินหยุดใน 48–72 ชม. ถ้าผลเพาะเชื้อไม่ขึ้น G+ ดื้อยา!'
      },
      step5: {
        speaker: 'staff',
        speakerName: 'อ.นพดล (ID Staff)',
        questions: [
          {
            q: 'ถ้าคนไข้ High-risk FN รายนี้ได้ Cefepime ไปแล้ว 4–7 วัน "ไข้ยังสูงลอย" โดยผลเพาะเชื้อแบคทีเรียลบหมด ต้องนึกถึงและเพิ่มยาอะไร?',
            options: [
              { label: 'Invasive Fungal Infection → ส่ง CT Chest + Galactomannan และเริ่ม Empirical Antifungal (เช่น Amphotericin B / Echinocandin / Voriconazole)', correct: true, feedback: 'แม่นมาก! ไข้ไม่ลงใน Day 4–7 ของ FN = คิดถึงเชื้อรา (Candida / Aspergillus)!' },
              { label: 'เปลี่ยนเป็น Ceftriaxone', correct: false, feedback: 'Ceftriaxone แคบลงและไม่ครอบเชื้อรา' }
            ],
            pearl: 'A6 FN: Anti-pseudomonal β-lactam ± Vanco (C-line/Cellulitis/Pneumonia/Shock) ± Metro (อาการท้อง) · ไข้ไม่ลง 4–7 วัน → คิดถึงเชื้อรา!'
          }
        ]
      }
    },

    {
      id: 'w5_crab',
      wardId: 'ward5',
      order: 2,
      title: 'BOSS · ICU CRAB VAP (A. baumannii)',
      subtitle: 'นอน ICU ใส่ท่อช่วยหายใจ 10 วัน เสมหะขึ้น CRAB ดื้อ Meropenem!',
      difficulty: 'Boss',
      sources: ['A6'],
      externalNote: 'นอกคณะ (IDSA 2024: High-dose Sulbactam combination)',
      patient: {
        name: 'นาย ประวิทย์',
        ageSex: 'ชาย 65 ปี (Post-op ICU, On ETT Day 10)',
        setting: 'ICU อายุรกรรม',
        chiefComplaint: 'ไข้สูง 39.2°C เสมหะข้นเขียวมากขึ้น FiO₂ ต้องปรับเพิ่มจาก 0.4 เป็น 0.7',
        vitals: 'BT 39.2°C · PR 122 · RR 26 (Ventilator) · BP 92/58 (On NE low dose)',
        pe: 'Coarse crepitations both lungs, purulent ETT secretions',
        labs: 'WBC 21,400 · Cr 1.3 · CXR: New right lower & middle lobe infiltration',
        gramStain: 'ETT aspirate Gram: numerous PMN, Gram-negative coccobacilli',
        agarClue: 'MacConkey: โคโลนีสีซีดอมม่วง (Acinetobacter) · ใน ICU ไทยดื้อ Carbapenem (CRAB) 70–88%!'
      },
      step1: {
        prompt: 'Step 1 (Organ): ติดเชื้อปอดหลังใส่ท่อช่วยหายใจ >48 ชม. + ICU ไทย 10 วัน คือ?',
        options: [
          { id: 'a', label: 'Ventilator-Associated Pneumonia (VAP) · สูงมากที่จะเป็น MDR/CRAB', sub: 'ต้องส่ง ETT C/S + ใช้สูตร Combination สำหรับ CRAB เมื่อผลยืนยัน', correct: true, feedback: 'ถูกต้อง! ICU ไทย (KCMH/รพ.ใหญ่) พบ CRAB สูงถึง 70–88% ของ A. baumannii!' },
          { id: 'b', label: 'Community-Acquired Pneumonia', sub: 'ให้ Ceftriaxone + Azithromycin', correct: false, feedback: 'ใส่ท่อใน ICU มา 10 วัน เป็น VAP ไม่ใช่ CAP!' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): Boss ตัวร้ายของ ICU ไทยที่ดื้อ Carbapenem สูง 70–88% คือ?',
        multi: false,
        choices: [
          { bugId: 'acineto', label: 'Carbapenem-Resistant A. baumannii (CRAB)', sub: 'G- coccobacilli · Oxidase− · ICU Boss!', correct: true },
          { bugId: 'strep', label: 'S. pneumoniae', sub: 'Community bug', correct: false },
          { bugId: 'hflu', label: 'H. influenzae', sub: 'Community bug', correct: false },
          { bugId: 'spiro', label: 'Leptospira', sub: 'Tropical bug', correct: false }
        ],
        explanation: 'CRAB (Carbapenem-Resistant Acinetobacter baumannii) ดื้อ Meropenem, Pip/Tazo, Cefepime และ Ceftazidime เกือบหมด!'
      },
      step3: {
        prompt: 'Step 3 (3D — Directed/Empirical CRAB): ผลเบื้องต้นยืนยัน CRAB (Meropenem-R) สั่งสูตร Combination ≥2 ตัว (A6 / IDSA 2024)!',
        allowCombo: true,
        drugPool: ['amp_sul', 'colistin', 'meropenem', 'ceftriaxone', 'cefepime', 'vancomycin'],
        optimalRegimens: [['amp_sul', 'colistin']],
        acceptableRegimens: [['colistin', 'meropenem']],
        overbroadDrugs: ['vancomycin'],
        routes: ['IV', 'PO', 'IM'],
        correctRoute: 'IV',
        doseOptions: [
          { id: 'crab', label: 'High-dose Sulbactam (Amp/Sulbactam 9 g sulbactam/day) + Colistin (Loading + Maintenance)', correct: true },
          { id: 'mono', label: 'Colistin IV ตัวเดียว (Monotherapy)', correct: false },
          { id: 'mero', label: 'Meropenem IV ตัวเดียว', correct: false }
        ],
        masteryDrugs: ['amp_sul', 'colistin'],
        explanation: 'สไลด์ A6 + IDSA 2024 (นอกคณะ): CRAB ต้องใช้ **Combination ≥2 ตัว** ที่มี **High-dose Sulbactam** (ใน Ampicillin/sulbactam เพราะตัว Sulbactam เองมีฤทธิ์จับ PBP ของ Acinetobacter!) คู่กับ Colistin / Polymyxin B (หรือ Minocycline/Tigecycline)'
      },
      step4: {
        dayLabel: 'Day 4 Follow-up (ICU)',
        cultureResult: 'ETT C/S: A. baumannii (Meropenem-R, Cefepime-R, Colistin-I/S)',
        clinicalUpdate: 'ไข้ลงเหลือ 37.6°C, FiO₂ ลดลงเหลือ 0.4, หยุด NE ได้แล้ว แต่ต้องเฝ้าระวัง Cr ใกล้ชิด (Colistin nephrotoxic!)',
        actionPrompt: 'ระหว่างให้ Colistin + High-dose Amp/Sulbactam ใน ICU ต้องติดตาม ADR สำคัญข้อใดใกล้ชิดที่สุด?',
        actionOptions: [
          { id: 'renal', label: 'ติดตามค่าไต (Cr/Urine output) และอาการทางระบบประสาททุกวัน + ปรับโดสตาม CrCl', sub: 'Colistin มีพิษต่อไต (Nephrotoxicity) และประสาท (Neurotoxicity) สูงมาก!', correct: true, feedback: 'ถูกต้อง! Colistin ทำให้เกิด AKI ได้บ่อยมาก ต้องมอนิเตอร์ Cr ทุกวันและให้ครบ 7–14 วันตามคลินิก' },
          { id: 'stop', label: 'หยุดยาใน Day 4 เพราะไข้ลงแล้ว', sub: 'กลัวไตวาย', correct: false, feedback: 'VAP จาก CRAB ต้องให้ครบอย่างน้อย 7–10 วัน มิฉะนั้นจะกลับมารุนแรงถึงชีวิต' }
        ],
        durationOptions: [
          { id: '7-10d', label: '7–10 วัน (VAP ที่ตอบสนองดี)', correct: true },
          { id: '3d', label: '3 วัน', correct: false },
          { id: '28d', label: '28 วัน', correct: false }
        ],
        explanation: 'CRAB VAP รักษา 7–10 วัน พร้อมเฝ้าระวัง Nephrotoxicity จาก Colistin อย่างใกล้ชิด'
      },
      step5: {
        speaker: 'staff',
        speakerName: 'อ.นพดล (ID Staff)',
        questions: [
          {
            q: 'ในสูตร Ampicillin/Sulbactam สำหรับรักษา CRAB ตัวไหนกันแน่ที่เป็นตัวออกฤทธิ์ฆ่า Acinetobacter?',
            options: [
              { label: 'ตัว Sulbactam เอง! (จับ PBP ของ Acinetobacter ได้โดยตรง จึงต้องคำนวณ High-dose Sulbactam)', correct: true, feedback: 'แม่นมาก! นี่คือเหตุผลที่สไลด์ A6 เน้นคำว่า "High-dose Sulbactam" ไม่ใช่ Ampicillin!' },
              { label: 'ตัว Ampicillin', correct: false, feedback: 'Acinetobacter ดื้อ Ampicillin โดยธรรมชาติ ตัวที่ออกฤทธิ์คือ Sulbactam!' }
            ],
            pearl: 'A6 ICU Boss: CRAB = Combination ≥2 ตัว (High-dose Sulbactam + Colistin/Poly B หรือ Minocycline) · ระวัง Nephrotoxicity!'
          }
        ]
      }
    },

    {
      id: 'w5_pcp',
      wardId: 'ward5',
      order: 3,
      title: 'BOSS · Pneumocystis Pneumonia (PCP)',
      subtitle: 'HIV CD4 45 หอบเหนื่อย SpO₂ ตกเวลาเดิน PaO₂ 62 mmHg — ต้องให้ Steroid ไหม?',
      difficulty: 'Boss',
      sources: ['A7'],
      patient: {
        name: 'นาย ก้อง',
        ageSex: 'ชาย 36 ปี (HIV ขาดยา · CD4 = 45 cells/µL)',
        setting: 'หอผู้ป่วยอายุรกรรม (IPD)',
        chiefComplaint: 'ไอแห้ง เหนื่อยหอบมากขึ้นเรื่อยๆ มา 2 สัปดาห์ ไข้ต่ำๆ น้ำหนักลด',
        vitals: 'BT 37.9°C · PR 112 · RR 28 · BP 114/72 · SpO₂ 89% RA (ตกจาก 94% หลังเดิน!)',
        pe: 'Oral thrush (ฝ้าขาวในปาก), lungs relatively clear with mild dry crackles',
        labs: 'LDH 580 U/L (สูงมาก!) · ABG (RA): **PaO₂ = 62 mmHg**, A-a gradient = 42 mmHg · Induced sputum: Pneumocystis jirovecii cysts',
        imaging: 'CXR: Bilateral symmetric perihilar ground-glass opacity (Bat-wing / Interstitial)',
        gramStain: 'GMS stain / Immunofluorescence: cup-shaped cysts of P. jirovecii',
        agarClue: 'เชื้อราที่ไม่สามารถเพาะเชื้อบนจาน Agar ได้!'
      },
      step1: {
        prompt: 'Step 1 (Organ): HIV CD4 <200 + Bilateral GGO + LDH สูง + **PaO₂ 62 mmHg** ประเมินความรุนแรงอย่างไร?',
        options: [
          { id: 'a', label: 'Moderate-to-Severe PCP (เข้าเกณฑ์ให้ Adjunctive Steroid!)', sub: 'PaO₂ ≤70 mmHg หรือ A-a gradient ≥35 mmHg → ต้องให้ Prednisolone ร่วมด้วย!', correct: true, feedback: 'ถูกต้องที่สุด!! PaO₂ = 62 (≤70) และ A-a gradient = 42 (≥35) เข้าเกณฑ์ให้ Steroid เพื่อลดการอักเสบของปอดและลดอัตราตาย!' },
          { id: 'b', label: 'Mild PCP (ไม่ต้องให้ Steroid)', sub: 'ให้ยากินอย่างเดียว', correct: false, feedback: 'เช็ก ABG ใหม่! PaO₂ 62 mmHg (≤70) เป็น Moderate-to-Severe ต้องได้ Steroid!' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): P. jirovecii เป็นเชื้อราที่จัดอยู่ในกลุ่มพิเศษ (ไม่ตอบ Azole/AmB!)',
        multi: false,
        choices: [
          { bugId: 'atypical', label: 'Pneumocystis jirovecii (Atypical Fungus · ไม่ขึ้น Agar)', sub: 'ไม่มี ergosterol → ไม่ตอบ Azole/AmB ต้องใช้ TMP-SMX!', correct: true },
          { bugId: 'strep', label: 'S. pneumoniae', sub: 'Typical CAP', correct: false },
          { bugId: 'pseudo', label: 'P. aeruginosa', sub: 'Nosocomial', correct: false },
          { bugId: 'mrsa', label: 'MRSA', sub: 'Gram+ clusters', correct: false }
        ],
        explanation: 'P. jirovecii เป็นเชื้อราที่ไม่มี Ergosterol ในเยื่อหุ้มเซลล์ จึงใช้ Antifungal ทั่วไป (AmB/Azole) ไม่ได้ผล — ยาหลักคือ High-dose TMP-SMX!'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): Drug of Choice ของ PCP คือ?',
        allowCombo: false,
        drugPool: ['tmp_smx', 'amphotericin_b', 'fluconazole', 'voriconazole', 'ceftriaxone', 'azithromycin'],
        optimalRegimens: [['tmp_smx']],
        acceptableRegimens: [],
        overbroadDrugs: ['amphotericin_b', 'voriconazole'],
        routes: ['IV', 'PO', 'IM'],
        correctRoute: 'IV',
        doseOptions: [
          { id: 'pcp', label: 'High-dose TMP-SMX (15–20 mg/kg/day ของ TMP แบ่ง q6–8h) + Prednisolone (Tapering 21 วัน)', correct: true },
          { id: 'proph', label: 'TMP-SMX 1 DS tab OD (โดส Prophylaxis)', correct: false },
          { id: 'ampho', label: 'Amphotericin B IV เพราะเป็นเชื้อรา', correct: false }
        ],
        masteryDrugs: ['tmp_smx'],
        explanation: 'สไลด์ A7: PCP = **High-dose TMP-SMX (15–20 mg/kg/day TMP)** × 21 วัน + **Prednisolone** เมื่อ PaO₂ ≤70 หรือ A-a gradient ≥35!'
      },
      step4: {
        dayLabel: 'Day 5 Follow-up',
        cultureResult: 'Sputum PCR/IFA: P. jirovecii Positive · AFB ×3 Negative',
        clinicalUpdate: 'SpO₂ ดีขึ้นเป็น 96% RA, หายเหนื่อยมาก, K⁺ 4.6, Cr 1.0, ไม่มีผื่นแพ้ยา',
        actionPrompt: 'อาการดีขึ้นมากและกินได้แล้ว — ระยะเวลารักษา PCP และการป้องกันซ้ำ (Secondary prophylaxis) คือ?',
        actionOptions: [
          { id: '21d', label: 'Step-down เป็น High-dose TMP-SMX PO จนครบ 21 วัน แล้วต่อ Secondary Prophylaxis (1 DS tab OD) จนกว่า CD4 >200', sub: 'พร้อมเริ่มยาต้าน HIV (ART) ใน 2 สัปดาห์!', correct: true, feedback: 'สมบูรณ์แบบ! รักษาครบ 21 วัน → Secondary prophylaxis จน CD4 >200 นาน ≥3 เดือน' },
          { id: '7d', label: 'หยุดยาครบ 7 วันได้เลย', sub: 'หายเหนื่อยแล้ว', correct: false, feedback: 'PCP ต้องรักษาครบ 21 วันเต็ม!' }
        ],
        durationOptions: [
          { id: '21d', label: '21 วัน (+ Secondary prophylaxis จน CD4 >200)', correct: true },
          { id: '7d', label: '7 วัน', correct: false },
          { id: '10d', label: '10 วัน', correct: false }
        ],
        explanation: 'PCP รักษา 21 วัน + Prednisolone 21 วัน (taper) + ระวัง ADR ของ High-dose TMP-SMX (ผื่น SJS/TEN, Hyperkalemia, กดไขกระดูก, G6PD hemolysis)'
      },
      step5: {
        speaker: 'staff',
        speakerName: 'อ.นพดล (ID Staff)',
        questions: [
          {
            q: 'ตัวเลข Cut-off ที่ออกสอบทุกปีสำหรับ "ข้อบ่งชี้ให้ Adjunctive Steroid ใน PCP" คือ?',
            options: [
              { label: 'PaO₂ ≤ 70 mmHg หรือ A-a gradient ≥ 35 mmHg (Room Air)', correct: true, feedback: 'จำแม่นมาก! ตัวเลข 70 / 35 ต้องขึ้นใจ!' },
              { label: 'PaO₂ ≤ 90 mmHg หรือ CD4 < 100', correct: false, feedback: 'เกณฑ์คือ PaO₂ ≤ 70 mmHg หรือ A-a gradient ≥ 35 mmHg' }
            ],
            pearl: 'A7 Fungus: PCP = High-dose TMP-SMX 21 วัน (+ Prednisolone ถ้า PaO₂ ≤70 หรือ A-a ≥35) · Prophylaxis เมื่อ CD4 <200'
          }
        ]
      }
    },

    {
      id: 'w5_crypto',
      wardId: 'ward5',
      order: 4,
      title: 'BOSS · Cryptococcal Meningitis',
      subtitle: 'HIV CD4 28 ปวดหัวรุนแรง คอแข็ง India ink พบ Encapsulated yeast!',
      difficulty: 'Boss',
      sources: ['A7'],
      patient: {
        name: 'นาย แมน',
        ageSex: 'ชาย 33 ปี (HIV เพิ่งวินิจฉัย · CD4 = 28 cells/µL)',
        setting: 'หอผู้ป่วยอายุรกรรม (IPD)',
        chiefComplaint: 'ปวดหัวรุนแรงมากขึ้นเรื่อยๆ 10 วัน คลื่นไส้อาเจียน มองเห็นภาพซ้อน ไข้ต่ำๆ',
        vitals: 'BT 38.0°C · PR 86 · RR 18 · BP 126/78',
        pe: 'Stiff neck positive, bilateral papilledema (CN VI palsy), alert',
        labs: 'LP: Opening pressure **34 cmH₂O (สูงมาก!)** · CSF WBC 22 (L 90%) · Prot 85 · Gluc 32 · **India ink: encapsulated budding yeast** · CSF CrAg Positive!',
        gramStain: 'India ink stain: round budding yeast with thick clear halo (capsule)',
        agarClue: 'Sabouraud Dextrose Agar: Mucoid cream-colored yeast colonies'
      },
      step1: {
        prompt: 'Step 1 (Organ): ปวดหัว + Opening pressure 34 + India ink บวก การจัดการที่สำคัญคู่กับยาต้านเชื้อราคือ?',
        options: [
          { id: 'a', label: 'Cryptococcal Meningitis with High ICP · Induction Antifungal + Therapeutic LP ลด ICP!', sub: 'การเจาะระบาย CSF ลด Opening pressure ช่วยลดอัตราตายได้มาก!', correct: true, feedback: 'ถูกต้อง! นอกจาก Induction antifungal แล้ว ต้องทำ Serial therapeutic LP ลด ICP ให้ <20 cmH₂O (หรือลดลง 50%) ด้วย!' },
          { id: 'b', label: 'ให้ยาต้านเชื้อรา + เริ่มยาต้าน HIV (ART) วันนี้เลย', sub: 'รีบเพิ่ม CD4 ทันที', correct: false, feedback: 'ห้ามเริ่ม ART ทันทีใน Cryptococcal meningitis! เสี่ยง CNS-IRIS ถึงชีวิต ต้องรอ 4–6 สัปดาห์หลังเริ่มยาเชื้อรา!' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): Cryptococcus neoformans เป็นเชื้อราชนิดใด?',
        multi: false,
        choices: [
          { bugId: 'atypical', label: 'Cryptococcus neoformans (Encapsulated Yeast)', sub: 'India ink + CrAg บวก · ดื้อ Echinocandin!', correct: true },
          { bugId: 'strep', label: 'S. pneumoniae', sub: 'Acute bacterial meningitis (PMN สูง)', correct: false },
          { bugId: 'listeria', label: 'Listeria monocytogenes', sub: 'Gram+ rod', correct: false },
          { bugId: 'spiro', label: 'Neurosyphilis', sub: 'VDRL บวก', correct: false }
        ],
        explanation: 'Cryptococcus neoformans เป็น Encapsulated yeast ที่ดื้อ Echinocandin โดยธรรมชาติ และต้องรักษาแบบ 3 ระยะ (Induction → Consolidation → Maintenance)'
      },
      step3: {
        prompt: 'Step 3 (3D — Induction Phase): สั่งยา Induction Phase สำหรับ Cryptococcal Meningitis (A7)',
        allowCombo: true,
        drugPool: ['amphotericin_b', 'fluconazole', 'voriconazole', 'echinocandin', 'ceftriaxone', 'acyclovir'],
        optimalRegimens: [['amphotericin_b', 'fluconazole'], ['amphotericin_b']],
        acceptableRegimens: [],
        overbroadDrugs: ['voriconazole', 'ceftriaxone'],
        routes: ['IV', 'PO', 'IV + PO'],
        correctRoute: 'IV + PO',
        doseOptions: [
          { id: 'amb', label: 'L-AmB 10 mg/kg ×1 + 5-FC + Fluconazole (หรือ AmB-D + 5-FC/Fluconazole 2 สัปดาห์)', correct: true },
          { id: 'echino', label: 'Caspofungin (Echinocandin) IV 14 วัน', correct: false },
          { id: 'flumono', label: 'Fluconazole 200 mg PO OD ตัวเดียวตั้งแต่ Induction', correct: false }
        ],
        masteryDrugs: ['amphotericin_b', 'fluconazole'],
        explanation: 'สไลด์ A7: Cryptococcal meningitis Induction = **L-AmB 10 mg/kg ×1 + 5-FC + Fluconazole** (WHO/AMBITION) หรือ AmB-D + 5-FC/Fluconazole 2 สัปดาห์ — ห้ามใช้ Echinocandin (ไม่เข้า CNS และ Cryptococcus ดื้อ!)'
      },
      step4: {
        dayLabel: 'Day 14 (จบ Induction Phase)',
        cultureResult: 'Repeat CSF C/S: No growth · Opening pressure ลงเหลือ 16 cmH₂O',
        clinicalUpdate: 'หายปวดหัวแล้ว ไม่มีภาพซ้อน K⁺ 3.4 (ต้องคอยเติม K/Mg ระหว่างให้ AmB!)',
        actionPrompt: 'จบ Induction 2 สัปดาห์แล้ว ระยะต่อไป (Consolidation & Maintenance) ใช้ยาอะไร?',
        actionOptions: [
          { id: 'flu', label: 'Fluconazole PO (Consolidation 400–800 mg/d × 8 สัปดาห์ → Maintenance 200 mg/d จนกว่า CD4 >100 และ VL กดได้)', sub: 'Fluconazole เข้า CSF ดีมาก!', correct: true, feedback: 'เป๊ะมาก! Induction (AmB) → Consolidation (Fluconazole 8 สัปดาห์) → Maintenance (Fluconazole 200 mg/d) และเริ่ม ART ที่ 4–6 สัปดาห์!' },
          { id: 'stop', label: 'หยุดยาเชื้อราทั้งหมดใน Day 14', sub: 'CSF ลบแล้ว', correct: false, feedback: 'จะ Relapse แน่นอน! ต้องต่อ Consolidation 8 สัปดาห์ + Maintenance' }
        ],
        durationOptions: [
          { id: '3phase', label: 'Induction 2 wk → Consolidation 8 wk → Maintenance ≥1 ปี', correct: true },
          { id: '14d', label: '14 วันจบเลย', correct: false }
        ],
        explanation: 'จำ 3 เฟสของ Cryptococcal meningitis + ห้ามลืมชะลอ ART ออกไป 4–6 สัปดาห์เพื่อป้องกัน CNS-IRIS!'
      },
      step5: {
        speaker: 'staff',
        speakerName: 'อ.นพดล (ID Staff)',
        questions: [
          {
            q: 'คำท่องจำ ADR ของ Amphotericin B จากสไลด์ A7 ("เค / แมก / ไต / ไข้ / สั่น / ซีด") หมายถึงอะไร?',
            options: [
              { label: 'Hypokalemia, Hypomagnesemia, Nephrotoxicity, Fever/Chills (Infusion reaction) และ Anemia', correct: true, feedback: 'ท่องได้เป๊ะมาก! ต้องเช็ก K, Mg, Cr เป็นประจำ และ Pre-hydrate ด้วย NSS เพื่อลดพิษไต' },
              { label: 'Hyperkalemia, ตาพร่า และตับวายเฉียบพลัน', correct: false, feedback: 'Amphotericin B ทำ HypoK & HypoMg (ส่วนตาพร่าคือ Voriconazole!)' }
            ],
            pearl: 'A7 Fungus: AmB = "เค/แมก/ไต/ไข้/สั่น/ซีด" · Cryptococcus = L-AmB + 5-FC + Fluconazole + เจาะลด ICP + ชะลอ ART 4–6 สัปดาห์!'
          }
        ]
      }
    },

    {
      id: 'w5_aspergillosis',
      wardId: 'ward5',
      order: 5,
      title: 'BOSS · Invasive Pulmonary Aspergillosis',
      subtitle: 'AML Neutropenia นาน 14 วัน ไข้ไม่ลง CT Chest พบ Halo Sign!',
      difficulty: 'Boss',
      sources: ['A7'],
      patient: {
        name: 'นาง วิภา',
        ageSex: 'หญิง 55 ปี (AML · Prolonged Neutropenia ANC <100 นาน 14 วัน)',
        setting: 'Hematology / ICU Ward',
        chiefComplaint: 'ได้ Cefepime มา 6 วันแล้ว ไข้ยังสูง 38.7°C มีอาการเจ็บหน้าอกเวลาหายใจเข้าและไอปนเลือดเล็กน้อย',
        vitals: 'BT 38.7°C · PR 110 · RR 24 · BP 112/70 · SpO₂ 94% RA',
        pe: 'Decreased breath sound right upper chest, pleuritic chest pain',
        labs: 'ANC 80 · Serum Galactomannan index = 2.4 (Positive!) · H/C bacterial negative',
        imaging: 'CT Chest: Pulmonary nodule surrounded by ground-glass opacity (**Halo sign**!)',
        gramStain: 'BAL/Biopsy: Septate hyphae branching at acute (45°) angles',
        agarClue: 'Sabouraud Agar: โคโลนีราสายสีเขียวเทา (Aspergillus fumigatus)'
      },
      step1: {
        prompt: 'Step 1 (Organ): Prolonged Neutropenia + Pleuritic pain/Hemoptysis + CT **Halo sign** + Galactomannan บวก คือ?',
        options: [
          { id: 'a', label: 'Invasive Pulmonary Aspergillosis (IPA)', sub: 'Angioinvasive mold — ต้องเริ่ม Anti-mold 1st-line ทันที!', correct: true, feedback: 'ถูกต้อง! Halo sign (เลือดออกรอบก้อนราจากการลุกลามหลอดเลือด) + Galactomannan บวก = Invasive Aspergillosis ชัดเจน!' },
          { id: 'b', label: 'Candidemia', sub: 'ให้ Fluconazole PO', correct: false, feedback: 'Fluconazole ไม่ครอบ Aspergillus เลยแม้แต่นิดเดียว! ถ้าสั่ง Fluconazole คนไข้จะเสียชีวิต!' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): Aspergillus fumigatus (Septate 45° hyphae) ดื้อยาเชื้อราตัวใด?',
        multi: false,
        choices: [
          { bugId: 'atypical', label: 'Aspergillus spp. (Angioinvasive Mold)', sub: 'Septate 45° · Galactomannan+ · ดื้อ Fluconazole!', correct: true },
          { bugId: 'pseudo', label: 'P. aeruginosa', sub: 'Bacterial', correct: false },
          { bugId: 'mrsa', label: 'MRSA', sub: 'Bacterial', correct: false },
          { bugId: 'anaerobe', label: 'Anaerobes', sub: 'Bacterial', correct: false }
        ],
        explanation: 'Aspergillus เป็นราสายที่ลุกลามหลอดเลือด (Angioinvasive) — **Fluconazole ไม่ครอบ Aspergillus!** ต้องใช้ Voriconazole (1st-line)'
      },
      step3: {
        prompt: 'Step 3 (3D — Directed Antifungal): ยา 1st-line สำหรับ Invasive Aspergillosis (A7) คือ?',
        allowCombo: false,
        drugPool: ['voriconazole', 'amphotericin_b', 'fluconazole', 'echinocandin', 'meropenem', 'tmp_smx'],
        optimalRegimens: [['voriconazole']],
        acceptableRegimens: [['amphotericin_b']],
        overbroadDrugs: ['meropenem'],
        routes: ['IV', 'PO', 'IM'],
        correctRoute: 'IV',
        doseOptions: [
          { id: 'vori', label: 'Voriconazole IV (Loading 6 mg/kg q12h ×2 → 4 mg/kg q12h) + เจาะ TDM trough 1–5.5 mg/L', correct: true },
          { id: 'flu', label: 'Fluconazole 400 mg IV OD', correct: false },
          { id: 'tmp', label: 'High-dose TMP-SMX IV', correct: false }
        ],
        masteryDrugs: ['voriconazole'],
        explanation: 'สไลด์ A7: Invasive Aspergillosis 1st-line คือ **Voriconazole** (ให้ Loading dose + เจาะระดับยา TDM trough 1–5.5 mg/L; ถ้าสงสัย Mucor ร่วมต้องใช้ L-AmB เพราะ Voriconazole ไม่ครอบ Mucor!)'
      },
      step4: {
        dayLabel: 'Day 7 Follow-up',
        cultureResult: 'BAL culture: Aspergillus fumigatus · Voriconazole trough = 3.2 mg/L (อยู่ในช่วงเป้าหมาย 1–5.5!)',
        clinicalUpdate: 'ไข้ลงแล้ว เจ็บหน้าอกลดลง แต่คนไข้บอกว่าเห็นภาพสีเพี้ยน/ตาพร่าชั่วคราวหลังได้ยา (Visual disturbance)',
        actionPrompt: 'คนไข้มีอาการตาพร่าชั่วคราว (Visual disturbance) แต่ระดับยา trough 3.2 mg/L ปกติ — จัดการอย่างไร?',
        actionOptions: [
          { id: 'reassure', label: 'อธิบายว่าเป็น ADR ที่พบบ่อยและชั่วคราวของ Voriconazole (หายเองได้) คงยาต่ออย่างน้อย 6–12 สัปดาห์', sub: 'พร้อมเช็ก Drug interaction (CYP3A4 inhibitor แรงมาก!)', correct: true, feedback: 'ยอดเยี่ยม! ตาพร่า/เห็นสีเพี้ยน (Photopsia) เป็น ADR เอกลักษณ์ของ Voriconazole ที่มักหายเองได้ ไม่ต้องหยุดยาถ้าไม่รุนแรง' },
          { id: 'switch_flu', label: 'เปลี่ยนเป็น Fluconazole แทน', sub: 'ไม่ทำให้ตาพร่า', correct: false, feedback: 'ห้ามเด็ดขาด! Fluconazole ไม่ครอบ Aspergillus!' }
        ],
        durationOptions: [
          { id: '6-12w', label: 'อย่างน้อย 6–12 สัปดาห์ (จนกว่าภูมิฟื้นและรอยโรคยุบ)', correct: true },
          { id: '7d', label: '7 วัน', correct: false },
          { id: '14d', label: '14 วัน', correct: false }
        ],
        explanation: 'Invasive Aspergillosis รักษานาน ≥6–12 สัปดาห์ ด้วย Voriconazole (สลับเป็น PO ได้เมื่ออาการคงที่และดูดซึมดี)'
      },
      step5: {
        speaker: 'staff',
        speakerName: 'อ.นพดล (ID Staff)',
        questions: [
          {
            q: 'ถ้า CT Chest พบ "Reversed halo sign" ในผู้ป่วยเบาหวาน DKA หรือสงสัย Mucormycosis ห้ามใช้ยาตัวใดเป็นยาหลัก?',
            options: [
              { label: 'Voriconazole! (ไม่ครอบ Mucor ต้องใช้ Liposomal Amphotericin B!)', correct: true, feedback: 'แม่นระดับ ID Fellow! Voriconazole ครอบ Aspergillus ดีที่สุด แต่เป็น "ช่องโหว่" ต่อ Mucorales — เจอ Mucor ต้อง Amphotericin B!' },
              { label: 'Amphotericin B', correct: false, feedback: 'Amphotericin B คือยาหลักของ Mucormycosis!' }
            ],
            pearl: 'A7 Fungus: Aspergillus = Voriconazole (≥6 wk, TDM 1–5.5, ตาพร่า, CYP3A4↓) · Mucor = Amphotericin B ("นึกอะไรไม่ออก บอกแอมโฟ")!'
          }
        ]
      }
    },

    /* ======================== PHASE 3 EXPANSION (+9 CASES → 35 TOTAL) ======================== */
    {
      id: 'w1_cap_peds_severe',
      wardId: 'ward1',
      order: 5,
      title: 'CAP เด็กรุนแรง (+ สงสัย S. aureus)',
      subtitle: 'เด็ก 2 ขวบ ไข้สูง หอบมาก CXR พบ Empyema / Pneumatocele',
      difficulty: 'Hard',
      sources: ['A1'],
      patient: {
        name: 'ด.ช. ต้นกล้า',
        ageSex: 'ชาย 2 ปี (วัคซีนพื้นฐานครบ ไม่เคยได้ PCV)',
        setting: 'หอผู้ป่วยกุมารเวชกรรม (IPD)',
        chiefComplaint: 'ไข้สูง 39.5°C ไอหอบเร็ว ปีกจมูกบาน อกบุ๋ม 2 วัน อาการทรุดลงเร็ว',
        vitals: 'BT 39.5°C · PR 152 · RR 54 · SpO2 90% RA',
        pe: 'Subcostal retraction, decreased breath sound right lower lung, dullness to percussion',
        labs: 'WBC 24,500 (N 85%) · CXR: RLL consolidation with right pleural effusion + small pneumatocele',
        gramStain: 'Pleural fluid: Gram+ cocci in clusters (สงสัย S. aureus) + อาจมี S. pneumoniae / H. flu',
        agarClue: 'Blood Agar: โคโลนีสีเหลืองทอง β-hemolysis (MSSA)'
      },
      step1: {
        prompt: 'Step 1 (Organ): เด็ก 2 ขวบ หอบมาก + Effusion + Pneumatocele บ่งชี้ภาวะใด?',
        options: [
          { id: 'a', label: 'Severe Pediatric CAP with Complicated Effusion/Empyema (IPD)', sub: 'Pneumatocele เป็นภาพจำคลาสสิกของ S. aureus pneumonia', correct: true, feedback: 'ถูกต้อง! Severe CAP เด็กที่มี effusion/pneumatocele ต้องรับไว้ใน รพ. และคลุม S. aureus ร่วมด้วย' },
          { id: 'b', label: 'Mild OPD CAP (กิน Amoxicillin กลับบ้าน)', sub: 'ติดตามอาการที่บ้าน', correct: false, feedback: 'มี SpO2 90% อกบุ๋ม และ effusion — เป็น Severe CAP ต้อง Admit IV ทันที!' },
          { id: 'c', label: 'Viral Bronchiolitis (RSV)', sub: 'ไม่ต้องให้ ATB', correct: false, feedback: 'Lobar consolidation + empyema + pneumatocele เป็น Bacterial pneumonia ชัดเจน' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): เลือก 2 เชื้อสำคัญที่ต้องคลุมใน Severe Pediatric CAP ที่มี Pneumatocele',
        multi: true,
        choices: [
          { bugId: 'strep', label: 'S. pneumoniae', sub: 'เชื้อหลัก CAP เด็ก', correct: true },
          { bugId: 'mssa', label: 'S. aureus (MSSA)', sub: 'เด่น Pneumatocele / Empyema!', correct: true },
          { bugId: 'pseudo', label: 'P. aeruginosa', sub: 'เชื้อ รพ.', correct: false },
          { bugId: 'spiro', label: 'T. pallidum', sub: 'Spirochete', correct: false }
        ],
        explanation: 'สไลด์ A1: CAP เด็กรุนแรงต้องคลุม S. pneumoniae + H. influenzae และถ้ามี Pneumatocele/Empyema/อาการทรุดเร็ว ต้องเพิ่มยาคลุม S. aureus!'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): สั่งยา IV Combo 2 ตัวสำหรับ Severe Pediatric CAP + สงสัย MSSA',
        allowCombo: true,
        drugPool: ['ceftriaxone', 'cefotaxime', 'cloxacillin', 'ampicillin', 'azithromycin', 'meropenem'],
        optimalRegimens: [['ceftriaxone', 'cloxacillin'], ['cefotaxime', 'cloxacillin']],
        acceptableRegimens: [['ampicillin', 'cloxacillin']],
        overbroadDrugs: ['meropenem'],
        routes: ['IV', 'PO', 'IM'],
        correctRoute: 'IV',
        doseOptions: [
          { id: 'combo', label: 'Cefotaxime หรือ Ceftriaxone IV + Cloxacillin IV (150–200 mg/kg/day) + ระบายหนอง ICD', correct: true },
          { id: 'amox', label: 'Amoxicillin PO กินที่บ้าน', correct: false },
          { id: 'mero', label: 'Meropenem IV เดี่ยวทุกราย', correct: false }
        ],
        masteryDrugs: ['ceftriaxone', 'cloxacillin'],
        explanation: 'สไลด์ A1: CAP เด็กรุนแรงใช้ Cefotaxime/Ceftriaxone IV และเพิ่ม Cloxacillin IV เมื่อสงสัย S. aureus (Pneumatocele/Empyema) — ถ้าทารก <1 เดือนค่อยใช้ Ampicillin + AG'
      },
      step4: {
        dayLabel: 'Day 3 Follow-up',
        cultureResult: 'Pleural fluid C/S: MSSA (Oxacillin-S, Cefazolin-S, Clindamycin-S) · H/C: No growth',
        clinicalUpdate: 'ใส่ ICD ระบายหนองออกดี ไข้ลดจาก 39.5→37.8°C หอบลดลงมาก SpO2 97% on cannula 1 LPM',
        actionPrompt: 'ผลเพาะเชื้อยืนยัน MSSA ตัวเดียว — ปรับยาอย่างไรตามหลัก Stewardship?',
        actionOptions: [
          { id: 'deesc', label: 'De-escalate: หยุด Ceftriaxone คง Cloxacillin IV (หรือ Cefazolin) ต่อจนไข้ลงแล้วค่อย Switch PO', sub: 'ตัดยาที่เกินออก เหลือเฉพาะ Anti-MSSA', correct: true, feedback: 'ยอดเยี่ยม! ยืนยัน MSSA แล้ว สามารถหยุด Ceftriaxone และให้ Cloxacillin/Cefazolin เดี่ยวต่อได้' },
          { id: 'add_vanco', label: 'เพิ่ม Vancomycin IV เพราะเป็น Empyema', sub: 'กันดื้อยา', correct: false, feedback: 'ผลยืนยัน MSSA (Oxacillin-S) แล้ว Cloxacillin ฆ่า MSSA ดีกว่า Vancomycin!' }
        ],
        durationOptions: [
          { id: '14-21d', label: '2–3 สัปดาห์ (Empyema / Complicated CAP)', correct: true },
          { id: '5d', label: '5 วัน', correct: false },
          { id: '3d', label: '3 วัน', correct: false }
        ],
        explanation: 'Complicated CAP ที่มี Empyema จาก MSSA มักต้องรักษานาน 2–4 สัปดาห์ (IV จนอาการดีขึ้นและไข้ลง แล้วต่อ PO)'
      },
      step5: {
        speaker: 'staff',
        speakerName: 'อ.นพดล (ID Staff)',
        questions: [
          {
            q: 'ถ้าเด็กอายุ <1 เดือน มาด้วย Severe CAP / Sepsis สูตร Empirical ต่างจากเด็ก 2 ขวบอย่างไร?',
            options: [
              { label: 'ใช้ Ampicillin + Gentamicin (หรือ Cefotaxime) — ห้ามใช้ Ceftriaxone!', correct: true, feedback: 'แม่นมาก! ทารก <1 เดือนต้องคลุม GBS + E. coli + Listeria (Ampicillin) และห้ามใช้ Ceftriaxone เพราะแย่งจับ Bilirubin!' },
              { label: 'ใช้ Ceftriaxone + Azithromycin เหมือนผู้ใหญ่', correct: false, feedback: 'Ceftriaxone ห้ามใช้ในทารก <1 เดือน และไม่ครอบ Listeria!' }
            ],
            pearl: 'สไลด์ A1: CAP เด็ก <1 เดือน = Ampicillin + AG (หรือ Cefotaxime) · เด็กโต Severe + Pneumatocele = 3rd gen Ceph + Cloxacillin'
          }
        ]
      }
    },

    {
      id: 'w1_cap_secondary',
      wardId: 'ward1',
      order: 6,
      title: 'Secondary Bacterial CAP (Post-Influenza)',
      subtitle: 'เพิ่งหายไข้หวัดใหญ่ 3 วัน กลับมามีไข้สูง ไอเสมหะปนเลือด CXR multilobar',
      difficulty: 'Normal',
      sources: ['A1'],
      patient: {
        name: 'นาย ภาคิน',
        ageSex: 'ชาย 42 ปี แข็งแรงดี',
        setting: 'หอผู้ป่วยอายุรกรรม (IPD)',
        chiefComplaint: 'เป็น Influenza A เมื่อ 7 วันก่อน ดีขึ้น 2 วันแล้วกลับมามีไข้สูง หนาวสั่น ไอเสมหะสีสนิมปนเลือด',
        vitals: 'BT 39.2°C · PR 114 · RR 28 · BP 108/68 · SpO2 92% RA',
        pe: 'Crepitation both lower lungs, bronchial breath sound RLL',
        labs: 'WBC 19,200 (N 88%) · CXR: Multilobar patchy consolidation with early cavitation',
        gramStain: 'Sputum: Many PMN, Gram+ cocci in clusters + lancet diplococci',
        agarClue: 'Blood Agar: โคโลนีสีทอง β-hemolysis (MSSA) ร่วมกับ α-hemolysis (S. pneumoniae)'
      },
      step1: {
        prompt: 'Step 1 (Organ): รูปแบบ "ดีขึ้นหลังไข้หวัดใหญ่แล้วทรุดซ้ำ (Biphasic illness)" บ่งชี้ภาวะใด?',
        options: [
          { id: 'a', label: 'Secondary Bacterial CAP (Post-Influenza Pneumonia)', sub: 'ต้องระวัง S. aureus (Necrotizing) และ S. pneumoniae เป็นพิเศษ!', correct: true, feedback: 'ถูกต้อง! Post-influenza pneumonia มีความเสี่ยงสูงต่อ S. aureus และ S. pneumoniae' },
          { id: 'b', label: 'Influenza relapse (ให้ Oseltamivir อย่างเดียวพอ)', sub: 'ไม่ต้องให้ ATB', correct: false, feedback: 'ไข้กลับสูง + WBC 19,200 + cavitation เป็น Secondary bacterial superinfection ชัดเจน' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): เชื้อเด่น 2 ตัวใน Post-Influenza Secondary Bacterial CAP คือ?',
        multi: true,
        choices: [
          { bugId: 'mssa', label: 'S. aureus (MSSA)', sub: 'เด่น Necrotizing / Cavitation หลังไข้หวัดใหญ่!', correct: true },
          { bugId: 'strep', label: 'S. pneumoniae', sub: 'เชื้อ CAP หลัก', correct: true },
          { bugId: 'esbl', label: 'ESBL E. coli', sub: 'เชื้อ UTI ดื้อยา', correct: false },
          { bugId: 'anaerobe', label: 'C. difficile', sub: 'เชื้อลำไส้', correct: false }
        ],
        explanation: 'หลังติดเชื้อ Influenza เยื่อบุหลอดลมถูกทำลาย ทำให้ S. aureus และ S. pneumoniae (รวมถึง H. flu) แทรกซ้อนได้ง่ายและรุนแรง'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): สั่งยา IV ที่คลุมทั้ง S. pneumoniae และ S. aureus (MSSA) ได้ชัวร์!',
        allowCombo: true,
        drugPool: ['ceftriaxone', 'cloxacillin', 'amox_clav', 'azithromycin', 'ciprofloxacin', 'meropenem'],
        optimalRegimens: [['ceftriaxone', 'cloxacillin'], ['amox_clav']],
        acceptableRegimens: [['ceftriaxone', 'azithromycin']],
        overbroadDrugs: ['meropenem'],
        routes: ['IV', 'PO', 'IM'],
        correctRoute: 'IV',
        doseOptions: [
          { id: 'combo', label: 'Ceftriaxone 2 g IV OD + Cloxacillin 2 g IV q4–6h (หรือ Amox/Clav IV ± Macrolide)', correct: true },
          { id: 'cipro', label: 'Ciprofloxacin PO เดี่ยว', correct: false },
          { id: 'azith', label: 'Azithromycin PO เดี่ยว 3 วัน', correct: false }
        ],
        masteryDrugs: ['ceftriaxone', 'cloxacillin'],
        explanation: 'สไลด์ A1: Post-influenza CAP ที่รุนแรงต้องคลุม MSSA ด้วย! Ceftriaxone เดี่ยวครอบ MSSA ได้ไม่ดีพอใน necrotizing pneumonia → เพิ่ม Cloxacillin IV (หรือใช้ Amox/Clav IV)'
      },
      step4: {
        dayLabel: 'Day 3 Follow-up',
        cultureResult: 'Sputum & H/C: MSSA (Oxacillin-S, Cefazolin-S)',
        clinicalUpdate: 'ไข้ลงเหลือ 37.5°C ไม่หอบแล้ว SpO2 96% RA',
        actionPrompt: 'ผลขึ้น MSSA — แผนการปรับยาที่ถูกต้องคือ?',
        actionOptions: [
          { id: 'deesc', label: 'De-escalate เหลือ Cloxacillin IV (หรือ Cefazolin) จนครบ IV ค่อยต่อ Dicloxacillin/Cephalexin PO', sub: 'หยุดยาส่วนเกินที่ไม่จำเป็น', correct: true, feedback: 'ถูกต้อง! De-escalate ให้ตรงเชื้อ MSSA และประเมินระยะเวลาตามว่ามี bacteremia/cavitation หรือไม่' },
          { id: 'esc', label: 'เปลี่ยนเป็น Meropenem + Vancomycin', sub: 'กันเชื้อ รพ.', correct: false, feedback: 'คนไข้ดีขึ้นและผลยืนยัน MSSA แล้ว ไม่ต้อง Escalate!' }
        ],
        durationOptions: [
          { id: '14d', label: '14 วัน (กรณีมี MSSA bacteremia / necrotizing CAP)', correct: true },
          { id: '3d', label: '3 วัน', correct: false },
          { id: '5d', label: '5 วัน', correct: false }
        ],
        explanation: 'MSSA Pneumonia ที่มี bacteremia หรือ cavitation ต้องให้ยานานอย่างน้อย 14 วัน (ต่างจาก CAP ทั่วไปที่ 5–7 วัน)'
      },
      step5: {
        speaker: 'resident',
        speakerName: 'พี่ Resident ปี 2',
        questions: [
          {
            q: 'ถ้าคนไข้ Post-Influenza CAP มีประวัติติดเชื้อรุนแรง shock + ไอเป็นเลือดสดในวัยรุ่น ควรนึกถึงสายพันธุ์ใดของ S. aureus ที่อาจต้องเพิ่ม Vancomycin + Clindamycin?',
            options: [
              { label: 'PVL-producing CA-MRSA (Necrotizing hemorrhagic pneumonia)', correct: true, feedback: 'เป๊ะมาก! ถ้าสงสัย CA-MRSA necrotizing pneumonia ต้องใช้ Vancomycin + Clindamycin (หรือ Linezolid) เพื่อทั้งฆ่า MRSA และลด PVL toxin' },
              { label: 'Enterococcus faecalis', correct: false, feedback: 'Enterococcus ไม่ใช่เชื้อหลักของ Post-influenza necrotizing pneumonia' }
            ],
            pearl: 'Post-Influenza CAP = นึกถึง S. aureus + S. pneumoniae เสมอ! ถ้าสงสัย CA-MRSA รุนแรง/hemoptysis → เพิ่ม Anti-MRSA + Anti-toxin (Linezolid หรือ Vanco + Clinda)'
          }
        ]
      }
    },

    {
      id: 'w2_pyelo_uncomp',
      wardId: 'ward2',
      order: 7,
      title: 'Uncomplicated Pyelonephritis (Non-Sepsis)',
      subtitle: 'หญิงวัยทำงาน ไข้สูง ปวดเอว CVA tenderness+ · ไม่มี Sepsis ไม่มี MDRO risk',
      difficulty: 'Normal',
      sources: ['A2'],
      patient: {
        name: 'น.ส. มะลิ',
        ageSex: 'หญิง 27 ปี แข็งแรงดี ไม่เคย Admit ไม่เคยได้ ATB ใน 3 เดือน',
        setting: 'หอผู้ป่วยอายุรกรรม (IPD — กินไม่ได้ คลื่นไส้อาเจียน)',
        chiefComplaint: 'ไข้สูง หนาวสั่น ปวดเอวขวา ปัสสาวะแสบขัด คลื่นไส้อาเจียน 2 วัน',
        vitals: 'BT 38.9°C · PR 102 · RR 18 · BP 116/74 (Stable, ไม่ shock)',
        pe: 'Right CVA tenderness positive, abdomen soft, no guarding',
        labs: 'UA: WBC >100/HPF, Nitrite+, Leukocyte esterase 3+ · Cr 0.7 · ส่ง U/C & H/C แล้ว',
        gramStain: 'Urine Gram stain: Gram-negative rods จำนวนมาก',
        agarClue: 'MacConkey Agar: โคโลนีสีชมพูเข้ม (Lactose fermenter · E. coli)'
      },
      step1: {
        prompt: 'Step 1 (Organ): ระบุภาวะและความเสี่ยงเชื้อดื้อยาของเคสนี้',
        options: [
          { id: 'a', label: 'Acute Uncomplicated Pyelonephritis (Non-sepsis · Low MDRO risk)', sub: 'ไม่มี Shock ไม่มีประวัติ ATB/Admit ใน 3 เดือน', correct: true, feedback: 'ถูกต้อง! แยกให้ชัดระหว่าง Non-sepsis (Ceftriaxone) กับ Sepsis/MDRO risk (Carbapenem)' },
          { id: 'b', label: 'Uncomplicated Cystitis (ให้ Nitrofurantoin 5 วันพอ)', sub: 'ติดเชื้อกระเพาะปัสสาวะ', correct: false, feedback: 'มีไข้สูง หนาวสั่น ปวดเอว CVA+ เป็น Pyelonephritis! ห้ามใช้ Nitrofurantoin เพราะเข้าเนื้อไตไม่ได้!' },
          { id: 'c', label: 'Septic Shock from ESBL UTI (ต้อง Meropenem ทันที)', sub: 'เสี่ยงดื้อยาสูงมาก', correct: false, feedback: 'BP 116/74 ปกติ ไม่มีประวัติ MDRO ใน 3 เดือน — อย่า Over-broad ด้วย Meropenem!' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): เชื้อก่อโรคอันดับ 1 ของ Community-acquired Pyelonephritis คือ?',
        multi: false,
        choices: [
          { bugId: 'gnr', label: 'E. coli (Community non-ESBL)', sub: 'G− rod · MacConkey ชมพู', correct: true },
          { bugId: 'esbl', label: 'ESBL E. coli (ดื้อยา)', sub: 'มักสัมพันธ์กับ MDRO risk / Sepsis', correct: false },
          { bugId: 'pseudo', label: 'P. aeruginosa', sub: 'มักสัมพันธ์กับสายสวน/รพ.', correct: false },
          { bugId: 'mssa', label: 'S. aureus', sub: 'G+ cocci in clusters', correct: false }
        ],
        explanation: 'สไลด์ A2: >80% ของ Uncomplicated Pyelonephritis เกิดจาก E. coli'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): สั่งยา IV ตัวแรกให้ตรงแนวทาง A2 โดยไม่ Over-broad!',
        allowCombo: false,
        drugPool: ['ceftriaxone', 'meropenem', 'ertapenem', 'nitrofurantoin', 'amoxicillin', 'vancomycin'],
        optimalRegimens: [['ceftriaxone']],
        acceptableRegimens: [],
        overbroadDrugs: ['meropenem', 'ertapenem'],
        routes: ['IV', 'PO', 'IM'],
        correctRoute: 'IV',
        doseOptions: [
          { id: 'ctx', label: 'Ceftriaxone 2 g IV OD (จนไข้ลงและกินได้ แล้วค่อย Switch PO ตาม C/S)', correct: true },
          { id: 'nitro', label: 'Nitrofurantoin 100 mg PO BID', correct: false },
          { id: 'mero', label: 'Meropenem 1 g IV q8h ทุกราย', correct: false }
        ],
        masteryDrugs: ['ceftriaxone'],
        explanation: 'สไลด์ A2 อ.นพดล: Pyelonephritis ที่ไม่มี sepsis และไม่มีความเสี่ยง MDRO ใน 3 เดือน → เริ่มด้วย Ceftriaxone IV (หรือ AG) ไม่ต้องเริ่ม Carbapenem!'
      },
      step4: {
        dayLabel: 'Day 3 Follow-up',
        cultureResult: 'U/C: E. coli >10⁵ CFU/mL (Ceftriaxone-S, Cefixime-S, Ciprofloxacin-S, Amp-R) · H/C: No growth',
        clinicalUpdate: 'ไข้ลงสนิท 24 ชม. หายคลื่นไส้ กินอาหารได้ปกติ ปวดเอวลดลงมาก',
        actionPrompt: 'Day 3 ไข้ลง กินได้ ผล C/S ไวต่อยากิน — จัดการต่ออย่างไร?',
        actionOptions: [
          { id: 'iv2po', label: 'IV → PO Switch (เช่น Ciprofloxacin 7 วัน หรือ Cefixime/Amox-Clav 10–14 วัน) และให้กลับบ้านได้', sub: 'ลดวันนอน รพ. และความเสี่ยงสาย IV', correct: true, feedback: 'แม่นมาก! อาการดีขึ้น กินได้ และมียากินที่ไว → รีบ Switch PO ตามผล C/S' },
          { id: 'keep_iv', label: 'นอน รพ. ฉีด Ceftriaxone IV ให้ครบ 14 วัน', sub: 'ปลอดภัยกว่า', correct: false, feedback: 'ไม่จำเป็นต้องฉีด IV ครบ 14 วันถ้าไข้ลงและกินยากินที่ไวได้แล้ว!' }
        ],
        durationOptions: [
          { id: '7-14d', label: '7 วัน (ถ้าใช้ FQ) หรือ 10–14 วัน (ถ้าใช้ β-lactam PO)', correct: true },
          { id: '3d', label: '3 วัน', correct: false },
          { id: '28d', label: '28 วัน', correct: false }
        ],
        explanation: 'สไลด์ A2: Pyelonephritis ใช้ระยะเวลา 7 วันสำหรับ Fluoroquinolone หรือ 10–14 วันสำหรับ Oral β-lactam'
      },
      step5: {
        speaker: 'staff',
        speakerName: 'อ.นพดล (ID Staff)',
        questions: [
          {
            q: 'ทำไมเราห้ามใช้ Nitrofurantoin หรือ Fosfomycin PO รักษา Acute Pyelonephritis?',
            options: [
              { label: 'เพราะยาทั้งสองตัวมีความเข้มข้นสูงเฉพาะในน้ำปัสสาวะ แต่เข้าเนื้อไต (Renal parenchyma) และกระแสเลือดได้ต่ำมาก!', correct: true, feedback: 'เป๊ะที่สุด! Nitrofurantoin & Fosfomycin เก็บไว้สำหรับ Lower UTI (Cystitis) เท่านั้น!' },
              { label: 'เพราะ E. coli ดื้อ Nitrofurantoin เกือบ 100%', correct: false, feedback: 'E. coli ยังไว Nitrofurantoin สูงมาก (>90%) แต่ปัญหาคือ PK ยาไม่เข้าเนื้อไต!' }
            ],
            pearl: 'A2 UTI: Cystitis = Nitrofurantoin / Fosfomycin · Pyelo non-sepsis = Ceftriaxone → PO switch · Pyelo + sepsis/MDRO = Meropenem/Imipenem!'
          }
        ]
      }
    },

    {
      id: 'w3_vibrio_nf',
      wardId: 'ward3',
      order: 8,
      title: 'Vibrio vulnificus Necrotizing Fasciitis',
      subtitle: 'ตับแข็ง ลุยน้ำทะเล ขาบวมปวดรุนแรง Hemorrhagic bullae + Shock!',
      difficulty: 'Boss',
      sources: ['A4'],
      patient: {
        name: 'นาย สมศักดิ์',
        ageSex: 'ชาย 56 ปี (Alcoholic cirrhosis)',
        setting: 'ห้องฉุกเฉิน (ER → ICU/OR)',
        chiefComplaint: 'เมื่อวานไปจับปูริมทะเลถูกเปลือกหอยบาด วันนี้ขาซ้ายบวมแดงปวดทรมานมาก มีตุ่มน้ำสีคล้ำ ไข้สูง หน้ามืด',
        vitals: 'BT 39.4°C · PR 128 · RR 28 · BP 82/48 · Lactate 5.8',
        pe: 'Left leg tense edema, severe pain out of proportion, hemorrhagic bullae, ecchymosis spreading rapidly',
        labs: 'WBC 18,400 · Plt 68,000 · TB 4.2 · Cr 2.1 · LRINEC score 9',
        gramStain: 'Bullae fluid: Curved Gram-negative rods (Comma-shaped)',
        agarClue: 'TCBS Agar: โคโลนีสีเขียว (Sucrose non-fermenter · V. vulnificus)'
      },
      step1: {
        prompt: 'Step 1 (Organ): ตับแข็ง + สัมผัสน้ำทะเล + Hemorrhagic bullae + Pain out of proportion + Shock คือภาวะฉุกเฉินใด?',
        options: [
          { id: 'a', label: 'Necrotizing Fasciitis with Septic Shock (Surgical Emergency!)', sub: 'ต้องให้ ATB ทันที + ปรึกษาศัลยกรรม Debridement ด่วน!', correct: true, feedback: 'ถูกต้อง! อัตราตายสูงมากหากช้า — ต้องได้ทั้ง ATB ตรงเชื้อและ Emergency Surgical Debridement!' },
          { id: 'b', label: 'Simple Cellulitis (ให้ Cloxacillin IV รอดูอาการ 48 ชม.)', sub: 'ไม่เร่งด่วน', correct: false, feedback: 'อันตรายถึงชีวิต! Hemorrhagic bullae + pain out of proportion + shock คือ Necrotizing Fasciitis!' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): เชื้อจำเพาะที่มากับน้ำทะเล/อาหารทะเลดิบในผู้ป่วยตับแข็งคือ?',
        multi: false,
        choices: [
          { bugId: 'gnr', label: 'Vibrio vulnificus (Curved G− rod)', sub: 'ชอบน้ำเค็ม/กร่อย · ตับแข็งเสี่ยงช็อกเร็วมาก!', correct: true },
          { bugId: 'mssa', label: 'S. aureus (MSSA)', sub: 'G+ cocci in clusters', correct: false },
          { bugId: 'strep', label: 'GAS (Monomicrobial NF)', sub: 'มักไม่มีประวัติน้ำทะเล/ตับแข็ง', correct: false },
          { bugId: 'atypical', label: 'Mycoplasma', sub: 'ไม่มีผนังเซลล์', correct: false }
        ],
        explanation: 'Vibrio vulnificus เป็น Curved G− rod ที่รุนแรงมากในผู้ป่วยตับแข็ง/เหล็กเกิน (Hemochromatosis) หลังสัมผัสน้ำทะเลหรือกินหอยนางรมดิบ'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): สั่งยา Combo 2 ตัวมาตรฐานสำหรับ Vibrio vulnificus NF!',
        allowCombo: true,
        drugPool: ['ceftazidime', 'ceftriaxone', 'doxycycline', 'cloxacillin', 'vancomycin', 'metronidazole'],
        optimalRegimens: [['ceftazidime', 'doxycycline'], ['ceftriaxone', 'doxycycline']],
        acceptableRegimens: [],
        overbroadDrugs: [],
        routes: ['IV', 'PO', 'IM'],
        correctRoute: 'IV',
        doseOptions: [
          { id: 'v_combo', label: '3rd gen Ceph (Ceftazidime หรือ Ceftriaxone IV) + Doxycycline (100 mg q12h) + Emergency Debridement', correct: true },
          { id: 'cloxa', label: 'Cloxacillin IV เดี่ยว', correct: false },
          { id: 'vanco', label: 'Vancomycin IV เดี่ยว', correct: false }
        ],
        masteryDrugs: ['ceftazidime', 'doxycycline'],
        explanation: 'สไลด์ A4: Vibrio vulnificus NF ใช้ **3rd gen Cephalosporin (Ceftazidime/Ceftriaxone) + Doxycycline** (ลดอัตราตายดีกว่ายาเดี่ยวชัดเจน!) คู่กับ Emergency Surgical Debridement'
      },
      step4: {
        dayLabel: 'Day 3 Follow-up',
        cultureResult: 'H/C & Tissue C/S: Vibrio vulnificus (Ceftazidime-S, Ceftriaxone-S, Doxycycline-S, Ciprofloxacin-S)',
        clinicalUpdate: 'ผ่าตัด Debridement 2 รอบแล้ว แผลเริ่มสะอาด หยุด Norepinephrine ได้แล้ว ไข้ลดลง',
        actionPrompt: 'ผลยืนยัน V. vulnificus และควบคุม Source control ได้ดี — วางแผนต่ออย่างไร?',
        actionOptions: [
          { id: 'cont', label: 'ให้ 3rd gen Ceph + Doxycycline ต่อจนควบคุมการติดเชื้อและแผลดีขึ้น (รวม ~7–14 วัน) พร้อมดูแลแผลต่อเนื่อง', sub: 'ปรับเป็น Ciprofloxacin/Doxycycline PO ได้เมื่ออาการคงที่ดี', correct: true, feedback: 'ถูกต้อง! คงสูตรยาที่ไวต่อ V. vulnificus จนอาการคงที่และแผลสะอาดดี' },
          { id: 'stop', label: 'หยุดยาได้ทันทีหลังผ่าตัดรอบแรก', sub: 'ตัดเนื้อตายออกหมดแล้ว', correct: false, feedback: 'มี Bacteremia ร่วมด้วย ห้ามหยุดยาทันที!' }
        ],
        durationOptions: [
          { id: '10-14d', label: '10–14 วัน (ตามการตอบสนองของแผลและ Bacteremia)', correct: true },
          { id: '3d', label: '3 วัน', correct: false },
          { id: '6m', label: '6 เดือน', correct: false }
        ],
        explanation: 'V. vulnificus NF + Bacteremia รักษาอย่างน้อย 10–14 วันควบคู่การดูแลแผลผ่าตัด'
      },
      step5: {
        speaker: 'staff',
        speakerName: 'อ.นพดล (ID Staff)',
        questions: [
          {
            q: 'ถ้าคนไข้เปลี่ยนประวัติจาก "น้ำทะเล" เป็น "น้ำจืด/โคลนคลอง" แล้วเกิด Necrotizing Fasciitis เชื้อน้ำจืดที่ต้องนึกถึงคืออะไร?',
            options: [
              { label: 'Aeromonas hydrophila (ใช้ Ciprofloxacin หรือ 3rd/4th gen Ceph เช่น Ceftazidime/Cefepime)', correct: true, feedback: 'เก่งมาก! แยกให้แม่น: น้ำเค็ม/ทะเล = Vibrio vulnificus · น้ำจืด/โคลน = Aeromonas hydrophila!' },
              { label: 'Treponema pallidum', correct: false, feedback: 'T. pallidum คือเชื้อซิฟิลิส ไม่ใช่เชื้อ NF จากน้ำจืด' }
            ],
            pearl: 'A4 Skin NF: น้ำเค็ม/ตับแข็ง = Vibrio vulnificus (3rd Ceph + Doxy) · น้ำจืด = Aeromonas · ปกติ/เจ็บเกินแผล = GAS/Polymicrobial (Pip-Tazo/Mero + Clinda + Vanco)'
          }
        ]
      }
    },

    {
      id: 'w3_dgi_pid',
      wardId: 'ward3',
      order: 9,
      title: 'Pelvic Inflammatory Disease (PID / DGI)',
      subtitle: 'หญิง 23 ปี ไข้ ปวดท้องน้อย ตกขาวเป็นหนอง โยกปากมดลูกเจ็บ (CMT+)',
      difficulty: 'Normal',
      sources: ['A5'],
      patient: {
        name: 'น.ส. แพรว',
        ageSex: 'หญิง 23 ปี (เพศสัมพันธ์ไม่ป้องกัน 1 สัปดาห์ก่อน · UPT negative)',
        setting: 'OPD นรีเวช / STD Clinic',
        chiefComplaint: 'ปวดหน่วงท้องน้อย 2 ข้าง ไข้ต่ำๆ ตกขาวสีเหลืองเขียวมีกลิ่น 3 วัน',
        vitals: 'BT 38.2°C · PR 96 · RR 18 · BP 112/70',
        pe: 'Lower abdominal tenderness without rebound; PV: mucopurulent cervical discharge, positive cervical motion tenderness (CMT+), bilateral adnexal tenderness',
        labs: 'UPT negative · Vaginal wet smear: numerous WBC · ส่ง Cervical swab PCR for GC/CT',
        gramStain: 'Endocervical swab: Gram-negative intracellular diplococci',
        agarClue: 'Thayer-Martin Agar: โคโลนีใส Oxidase+ (N. gonorrhoeae)'
      },
      step1: {
        prompt: 'Step 1 (Organ): ปวดท้องน้อย + ตกขาวหนอง + CMT+ + UPT negative คือภาวะใด?',
        options: [
          { id: 'a', label: 'Acute Pelvic Inflammatory Disease (Mild-to-Moderate · OPD)', sub: 'ต้องคลุมทั้ง N. gonorrhoeae + C. trachomatis + Anaerobes!', correct: true, feedback: 'ถูกต้อง! เกณฑ์ขั้นต่ำ PID คือมี CMT หรือ uterine/adnexal tenderness ในหญิงวัยเจริญพันธุ์ที่มีความเสี่ยง' },
          { id: 'b', label: 'Uncomplicated Cystitis', sub: 'ให้ Nitrofurantoin 5 วัน', correct: false, feedback: 'มี CMT+ และ mucopurulent cervicitis ชัดเจน — ไม่ใช่แค่ Cystitis!' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): เลือกเชื้อสำคัญที่ต้องคลุมในการรักษา PID (GC + Chlamydia + Anaerobe)',
        multi: true,
        choices: [
          { bugId: 'gnr', label: 'N. gonorrhoeae (G− diplococci)', sub: 'ต้อง Ceftriaxone 1 g IM (ไทย 2567)!', correct: true },
          { bugId: 'atypical', label: 'Chlamydia trachomatis', sub: 'Intracellular · ต้อง Doxycycline 14 วัน!', correct: true },
          { bugId: 'anaerobe', label: 'Vaginal Anaerobes', sub: 'เติม Metronidazole 14 วัน!', correct: true },
          { bugId: 'mrsa', label: 'MRSA', sub: 'ไม่ใช่เชื้อหลัก PID', correct: false }
        ],
        explanation: 'PID เป็นการติดเชื้อหลายชนิด (Polymicrobial): N. gonorrhoeae + C. trachomatis + Anaerobes (เช่น BV-associated anaerobes)'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): เลือก 2 ยาหลักในชุด PID OPD (Ceftriaxone + Doxycycline; และเพิ่ม Metronidazole)',
        allowCombo: true,
        drugPool: ['ceftriaxone', 'doxycycline', 'metronidazole', 'pen_g', 'cloxacillin', 'vancomycin'],
        optimalRegimens: [['ceftriaxone', 'doxycycline']],
        acceptableRegimens: [['ceftriaxone', 'metronidazole']],
        overbroadDrugs: [],
        routes: ['IM', 'PO', 'IV'],
        correctRoute: 'IM',
        doseOptions: [
          { id: 'pid_std', label: 'Ceftriaxone 1 g IM single dose (แนวทางไทย 2567) + Doxycycline 100 mg PO BID + Metronidazole 500 mg PO BID × 14 วัน', correct: true },
          { id: 'pen', label: 'Benzathine PenG IM เข็มเดียว', correct: false },
          { id: 'ctx_only', label: 'Ceftriaxone 1 g IM เข็มเดียว ไม่ต้องกินยาต่อ', correct: false }
        ],
        masteryDrugs: ['ceftriaxone', 'doxycycline'],
        explanation: 'สไลด์ A5 (แนวทางไทย 2567): PID แบบ OPD ใช้ **Ceftriaxone 1 g IM ×1 + Doxycycline 100 mg BID ×14 วัน + Metronidazole 500 mg BID ×14 วัน** (และอย่าลืมรักษาคู่นอน!)'
      },
      step4: {
        dayLabel: 'Day 3 Follow-up (นัดตรวจซ้ำ 72 ชม.)',
        cultureResult: 'PCR Cervical swab: Positive for N. gonorrhoeae and C. trachomatis · HIV/Syphilis negative',
        clinicalUpdate: 'ไข้ลงแล้ว ปวดท้องน้อยลดลง 70% ตกขาวน้อยลงมาก ไม่มีคลื่นไส้',
        actionPrompt: 'Day 3 อาการดีขึ้นชัดเจน — ข้อใดสำคัญมากที่ต้องทำควบคู่กับการกินยาต่อให้ครบ 14 วัน?',
        actionOptions: [
          { id: 'partner', label: 'กิน Doxycycline + Metronidazole ต่อให้ครบ 14 วัน + เรียกคู่นอนมาตรวจรักษา + งดเพศสัมพันธ์จนรักษาครบทั้งคู่', sub: 'ป้องกัน Re-infection และภาวะมีบุตรยาก/ท้องนอกมดลูก', correct: true, feedback: 'ครบถ้วนสมบูรณ์! การรักษาคู่นอนใน 60 วันที่ผ่านมาสำคัญมากเพื่อไม่ให้ติดซ้ำ' },
          { id: 'stop', label: 'หยุดยาได้ทันทีเพราะอาการปวดท้องหายแล้ว', sub: 'ลดผลข้างเคียงยา', correct: false, feedback: 'PID ต้องกินครบ 14 วันเพื่อป้องกัน Tubo-ovarian abscess และภาวะมีบุตรยาก!' }
        ],
        durationOptions: [
          { id: '14d', label: '14 วัน (Doxycycline + Metronidazole)', correct: true },
          { id: '5d', label: '5 วัน', correct: false },
          { id: '1d', label: '1 วัน', correct: false }
        ],
        explanation: 'PID รักษา 14 วันเต็ม + นัดประเมินใน 72 ชม. (ถ้าไม่ดีขึ้นต้อง Admit IV / อัลตราซาวด์หา TOA) + รักษาคู่นอนเสมอ'
      },
      step5: {
        speaker: 'staff',
        speakerName: 'อ.นพดล (ID Staff)',
        questions: [
          {
            q: 'ถ้าคนไข้มาด้วย "ไข้ + ปวดข้อหลายข้อ + Tenosynovitis + ตุ่มหนองปลายมือเท้า (Dermatitis-Arthritis syndrome)" ซึ่งคือ DGI (Disseminated Gonococcal Infection) ต้องให้ Ceftriaxone อย่างไร?',
            options: [
              { label: 'Admit ให้ Ceftriaxone 1 g IV q24h (อย่างน้อย 7 วัน) ± รักษา Chlamydia ร่วมด้วย', correct: true, feedback: 'ถูกต้อง! DGI ต้อง Admit ฉีด Ceftriaxone 1 g IV ทุก 24 ชม. อย่างน้อย 7 วัน (ไม่ใช่เข็มเดียวแบบ Urethritis!)' },
              { label: 'ให้ Ceftriaxone 250 mg IM เข็มเดียวกลับบ้าน', correct: false, feedback: 'DGI เป็นการติดเชื้อแพร่กระจายเข้ากระแสเลือดและข้อ ต้อง Admit ฉีด IV!' }
            ],
            pearl: 'A5 STD (ไทย 2567): Uncomplicated GC = Ceftriaxone 1 g IM ×1 · PID = Ceftriaxone 1 g IM ×1 + Doxy + Metro ×14d · DGI = Ceftriaxone 1 g IV OD ≥7d'
          }
        ]
      }
    },

    {
      id: 'w4_nocardiosis',
      wardId: 'ward4',
      order: 5,
      title: 'Pulmonary & CNS Nocardiosis',
      subtitle: 'SLE กิน Prednisolone สูง · ไข้เรื้อรัง ปอดเป็นโพรง + ฝีสมอง · Modified AFB+!',
      difficulty: 'Hard',
      sources: ['A6'],
      patient: {
        name: 'น.ส. ดารา',
        ageSex: 'หญิง 38 ปี (SLE ได้ Prednisolone 40 mg/day + MMF)',
        setting: 'หอผู้ป่วยอายุรกรรม (IPD)',
        chiefComplaint: 'ไข้ต่ำๆ ไอมีเสมหะ 3 สัปดาห์ ร่วมกับปวดศีรษะและแขนซ้ายอ่อนแรง 4 วัน',
        vitals: 'BT 38.3°C · PR 94 · RR 20 · BP 124/76',
        pe: 'Mild left hemiparesis (motor grade 4/5), crackles RUL',
        labs: 'CXR: RUL cavitary nodule · MRI Brain: 2 ring-enhancing lesions at right frontoparietal lobe',
        gramStain: 'Sputum & BAL: Gram-positive beaded branching filamentous rods · Modified AFB POSITIVE (Weakly acid-fast)!',
        agarClue: 'Chalky white wrinkled colonies (โตช้า 3–7 วัน · กลิ่นดิน · Aerobic)'
      },
      step1: {
        prompt: 'Step 1 (Organ): ปอดเป็นโพรง + ฝีสมอง ในผู้ป่วยกิน Steroid + Modified AFB+ คือภาวะใด?',
        options: [
          { id: 'a', label: 'Disseminated Nocardiosis (Pulmonary + Brain Abscess)', sub: 'ผู้ป่วยกดภูมิ (Cell-mediated immunity ต่ำ) เสี่ยง Nocardia แพร่ไปสมองสูงมาก!', correct: true, feedback: 'ถูกต้อง! พบ Pulmonary Nocardiosis ในคนไข้กดภูมิ ต้องทำ Brain MRI เสมอแม้ยังไม่มีอาการทางสมอง!' },
          { id: 'b', label: 'Cervicofacial Actinomycosis', sub: 'Anaerobe · Modified AFB Negative', correct: false, feedback: 'จำคู่เทียบให้แม่น! Nocardia = Aerobic + Modified AFB POSITIVE (ปอด/สมอง) · Actinomyces = Anaerobic + AFB NEGATIVE (กราม/Sulfur granules)!' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): เลือกเชื้อที่ย้อมติด Gram+ beaded branching + Modified AFB Positive',
        multi: false,
        choices: [
          { bugId: 'strep', label: 'Nocardia spp. (Aerobic Gram+ branching · mAFB+)', sub: 'Drug of choice: High-dose TMP-SMX!', correct: true },
          { bugId: 'anaerobe', label: 'Actinomyces israelii (Anaerobic · mAFB−)', sub: 'Drug of choice: Penicillin G', correct: false },
          { bugId: 'gnr', label: 'B. pseudomallei', sub: 'G− safety-pin', correct: false },
          { bugId: 'mrsa', label: 'MRSA', sub: 'G+ cocci in clusters', correct: false }
        ],
        explanation: 'Nocardia เป็น Aerobic Gram+ branching beaded filament ที่ติดสี Modified AFB (Weakly acid-fast) ต่างจาก Actinomyces ที่เป็น Anaerobe และไม่ติด AFB!'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): ยาหลักอันดับ 1 ของ Nocardiosis (+ จับคู่ Carbapenem ในเคส Brain/Disseminated)',
        allowCombo: true,
        drugPool: ['tmp_smx', 'meropenem', 'amikacin', 'pen_g', 'metronidazole', 'vancomycin'],
        optimalRegimens: [['tmp_smx', 'meropenem'], ['tmp_smx', 'amikacin'], ['tmp_smx']],
        acceptableRegimens: [],
        overbroadDrugs: [],
        routes: ['IV', 'PO', 'IM'],
        correctRoute: 'IV',
        doseOptions: [
          { id: 'noc_std', label: 'High-dose TMP-SMX (15 mg/kg/day of TMP) + Imipenem/Meropenem (หรือ Amikacin) ใน Disseminated/CNS', correct: true },
          { id: 'peng', label: 'Penicillin G IV (เหมือน Actinomycosis)', correct: false },
          { id: 'vanco', label: 'Vancomycin + Metronidazole', correct: false }
        ],
        masteryDrugs: ['tmp_smx'],
        explanation: 'สไลด์ A6: **TMP-SMX** คือ Drug of choice ของ Nocardiosis! (ในเคส Disseminated หรือมี Brain abscess ให้เริ่ม 2–3 ตัว เช่น TMP-SMX + Imipenem/Meropenem หรือ Amikacin ก่อน)'
      },
      step4: {
        dayLabel: 'Week 4 Follow-up',
        cultureResult: 'BAL C/S: Nocardia asteroides complex (TMP-SMX-S, Imipenem-S, Linezolid-S)',
        clinicalUpdate: 'ไข้ลงแล้ว แขนซ้ายแรงกลับมาเป็น 5/5 MRI Brain ซ้ำฝีสมองยุบลง >50%',
        actionPrompt: 'อาการทางสมองดีขึ้นมากหลังได้ยา IV 4 สัปดาห์ — แผนการรักษาต่อคือ?',
        actionOptions: [
          { id: 'long_po', label: 'Step-down เป็น Oral TMP-SMX (ตาม C/S) และกินต่อเนื่องยาว 6–12 เดือน (CNS/กดภูมิ ≥12 เดือน)', sub: 'ระวัง Hyperkalemia / กดไขกระดูก / ผื่นแพ้ยา', correct: true, feedback: 'ถูกต้อง! Nocardiosis ใน CNS หรือผู้ป่วยกดภูมิต้องรักษานานอย่างน้อย 12 เดือนเพื่อกัน Relapse' },
          { id: 'stop', label: 'หยุดยาครบ 4 สัปดาห์พอ', sub: 'อาการหายดีแล้ว', correct: false, feedback: 'ห้ามหยุดเร็ว! Nocardiosis มีอัตราการกลับเป็นซ้ำ (Relapse) สูงมากถ้ารักษาสั้น!' }
        ],
        durationOptions: [
          { id: '12m', label: 'อย่างน้อย 12 เดือน (CNS / Immunocompromised)', correct: true },
          { id: '14d', label: '14 วัน', correct: false },
          { id: '4w', label: '4 สัปดาห์', correct: false }
        ],
        explanation: 'Pulmonary Nocardiosis รักษา ≥6 เดือน; ถ้ามี CNS involvement หรือกดภูมิ รักษา ≥12 เดือน!'
      },
      step5: {
        speaker: 'staff',
        speakerName: 'อ.นพดล (ID Staff)',
        questions: [
          {
            q: 'สรุปคู่เทียบออกสอบบ่อย: Nocardia vs Actinomyces ต่างกันอย่างไรทั้งเชื้อและยา?',
            options: [
              { label: 'Nocardia = Aerobic · Modified AFB+ · ยาหลัก TMP-SMX | Actinomyces = Anaerobic · AFB− · ยาหลัก Penicillin G/Amox', correct: true, feedback: 'คมกริบ! ท่องคู่เทียบนี้ไว้ได้คะแนนฟรีทุกสนามสอบ!' },
              { label: 'ทั้งคู่ใช้ Metronidazole เป็นยาหลัก', correct: false, feedback: 'ห้ามใช้ Metronidazole! ทั้ง Nocardia และ Actinomyces ดื้อ Metronidazole!' }
            ],
            pearl: 'A6 คู่เทียบทอง: Nocardia (Aerobic, mAFB+, ปอด+สมอง, กดภูมิ → TMP-SMX) vs Actinomyces (Anaerobic, AFB−, กราม+Sulfur granules → Pen G/Amox)!'
          }
        ]
      }
    },

    {
      id: 'w4_neonatal_sepsis',
      wardId: 'ward4',
      order: 6,
      title: 'Neonatal Sepsis / Meningitis (<1 เดือน)',
      subtitle: 'ทารกแรกเกิด 9 วัน ไข้ ซึม ไม่ดูดนม กระหม่อมตึง · ห้ามหลุด Listeria!',
      difficulty: 'Hard',
      sources: ['A1', 'A6'],
      patient: {
        name: 'ด.ญ. ใบบัว',
        ageSex: 'หญิง 9 วัน (คลอดครบกำหนด น้ำเดินก่อนคลอด 20 ชม.)',
        setting: 'NICU / หอผู้ป่วยทารกแรกเกิด',
        chiefComplaint: 'ไข้ 38.6°C ซึมลง ไม่ยอมดูดนม ร้องเสียงแหลม 12 ชั่วโมง',
        vitals: 'BT 38.6°C · PR 172 · RR 60 · BP 62/38',
        pe: 'Lethargic, bulging anterior fontanelle, mild jaundice (total bilirubin 11 mg/dL)',
        labs: 'CSF: WBC 820 (PMN 82%), Protein 180, Glucose 24 (Blood 82)',
        gramStain: 'CSF Gram stain: Gram-positive short rods (tumbling motility) — สงสัย Listeria monocytogenes!',
        agarClue: 'Blood Agar: โคโลนีเล็ก Narrow β-hemolysis (Listeria) · ต้องคลุม GBS & E. coli ร่วมด้วย'
      },
      step1: {
        prompt: 'Step 1 (Organ): ทารกอายุ 9 วัน ไข้ ซึม กระหม่อมตึง CSF PMN เด่น น้ำตาลต่ำ คือภาวะใด?',
        options: [
          { id: 'a', label: 'Neonatal Sepsis & Bacterial Meningitis (<1 เดือน)', sub: 'ต้องให้ยา IV ที่ครอบ GBS + E. coli + Listeria ทันที!', correct: true, feedback: 'ถูกต้อง! ทารก <1 เดือนมีกลุ่มเชื้อจำเพาะต่างจากเด็กโตและผู้ใหญ่' },
          { id: 'b', label: 'Viral Meningitis (สังเกตอาการอย่างเดียว)', sub: 'ไม่ต้องให้ ATB', correct: false, feedback: 'CSF WBC 820 PMN เด่น + น้ำตาลต่ำมาก + Gram+ rods = Bacterial Meningitis ฉุกเฉิน!' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): เลือก 2 กลุ่มเชื้อสำคัญใน Neonatal Meningitis (รวมเชื้อที่ Cephalosporin ฆ่าไม่ได้!)',
        multi: true,
        choices: [
          { bugId: 'listeria', label: 'Listeria monocytogenes', sub: 'G+ short rod · ดื้อ Ceph ทุกตัว!', correct: true },
          { bugId: 'gnr', label: 'E. coli (และ GBS)', sub: 'เชื้อหลักทารกแรกเกิด', correct: true },
          { bugId: 'pseudo', label: 'P. aeruginosa', sub: 'เชื้อ ICU โต', correct: false },
          { bugId: 'atypical', label: 'Mycoplasma', sub: 'ไม่มีผนังเซลล์', correct: false }
        ],
        explanation: '3 เชื้อทองคำของ Neonatal Sepsis/Meningitis (<1 เดือน): GBS (S. agalactiae), E. coli และ Listeria monocytogenes!'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): สั่งยา IV Combo 2 ตัวสำหรับทารกแรกเกิด (ระวังกับดัก Ceftriaxone!)',
        allowCombo: true,
        drugPool: ['ampicillin', 'gentamicin', 'cefotaxime', 'ceftriaxone', 'vancomycin', 'ciprofloxacin'],
        optimalRegimens: [['ampicillin', 'gentamicin'], ['ampicillin', 'cefotaxime']],
        acceptableRegimens: [],
        overbroadDrugs: [],
        routes: ['IV', 'PO', 'IM'],
        correctRoute: 'IV',
        doseOptions: [
          { id: 'neo_std', label: 'Ampicillin IV (Meningitic dose) + Gentamicin IV หรือ Cefotaxime IV', correct: true },
          { id: 'ctx', label: 'Ceftriaxone IV เดี่ยว (ฉีดวันละครั้งสะดวกกว่า)', correct: false },
          { id: 'vanco', label: 'Vancomycin + Ciprofloxacin', correct: false }
        ],
        masteryDrugs: ['ampicillin', 'gentamicin'],
        explanation: 'ห้ามใช้ Ceftriaxone ในทารก <1 เดือน! 1) ไม่ครอบ Listeria 2) แย่งจับ Albumin ทำให้ Unconjugated bilirubin พุ่งเสี่ยง Kernicterus + ตกตะกอนกับ Calcium!'
      },
      step4: {
        dayLabel: 'Day 3 Follow-up',
        cultureResult: 'CSF & H/C: Listeria monocytogenes (Ampicillin-S, Gentamicin synergistic)',
        clinicalUpdate: 'ไข้ลงแล้ว ตื่นตัวดูดนมได้ดีขึ้น กระหม่อมไม่ตึง ไม่มีชัก',
        actionPrompt: 'ผลยืนยัน Listeria monocytogenes ใน CSF — วางแผนการรักษาต่ออย่างไร?',
        actionOptions: [
          { id: 'amp_gent', label: 'ให้ Ampicillin IV ต่อเนื่องครบ 14–21 วัน (ร่วมกับ Gentamicin ช่วงแรกเพื่อ Synergy)', sub: 'Ampicillin เป็น Drug of choice ของ Listeria', correct: true, feedback: 'ถูกต้อง! Listeria meningitis รักษาด้วย Ampicillin (+ Gentamicin synergy ช่วงแรก) นาน 14–21 วัน' },
          { id: 'switch_ctx', label: 'เปลี่ยนเป็น Ceftriaxone IV เพื่อให้ฉีดวันละครั้ง', sub: 'สะดวกกว่า', correct: false, feedback: 'ห้ามเด็ดขาด! Cephalosporin ไม่ครอบ Listeria และห้ามใช้ในทารกแรกเกิด!' }
        ],
        durationOptions: [
          { id: '14-21d', label: '14–21 วัน (Listeria Meningitis)', correct: true },
          { id: '5d', label: '5 วัน', correct: false },
          { id: '7d', label: '7 วัน', correct: false }
        ],
        explanation: 'Listeria meningitis ใช้ Ampicillin IV นาน 14–21 วัน (และในผู้ใหญ่ >50 ปี หรือภูมิต่ำที่เป็น Meningitis ก็ต้องเพิ่ม Ampicillin คู่ Ceftriaxone ด้วย!)'
      },
      step5: {
        speaker: 'staff',
        speakerName: 'อ.นพดล (ID Staff)',
        questions: [
          {
            q: 'นอกจากทารกแรกเกิด (<1 เดือน) แล้ว ผู้ป่วย Bacterial Meningitis กลุ่มใดอีกที่ต้องเพิ่ม Ampicillin เพื่อคลุม Listeria?',
            options: [
              { label: 'ผู้สูงอายุ >50 ปี, หญิงตั้งครรภ์ และผู้ป่วยภูมิคุ้มกันต่ำ', correct: true, feedback: 'เป๊ะมาก! กลุ่มเสี่ยง Listeria = ทารก <1 เดือน, อายุ >50 ปี, ตั้งครรภ์, ภูมิต่ำ (Alcoholism/Steroid/Malignancy)' },
              { label: 'วัยรุ่นอายุ 18 ปีที่แข็งแรงดีทุกคน', correct: false, feedback: 'วัยรุ่นแข็งแรงดีเชื้อหลักคือ S. pneumoniae / N. meningitidis (Ceftriaxone ± Vanco)' }
            ],
            pearl: 'จำสูตร Neonatal <1 เดือน = Ampicillin + Gentamicin (หรือ Cefotaxime) · ห้าม Ceftriaxone ในทารกแรกเกิด (Kernicterus + หลุด Listeria)!'
          }
        ]
      }
    },

    {
      id: 'w5_sepsis_shock',
      wardId: 'ward5',
      order: 6,
      title: 'BOSS · Healthcare-Associated Septic Shock',
      subtitle: 'เพิ่งนอน รพ. 2 สัปดาห์ก่อน · ไข้สูง หนาวสั่น BP 78/46 Lactate 5.2 · 1-Hour Bundle!',
      difficulty: 'Boss',
      sources: ['A6', 'B2'],
      patient: {
        name: 'นาย ประเสริฐ',
        ageSex: 'ชาย 71 ปี (DM, เพิ่งนอน ICU 2 สัปดาห์ก่อนและได้ Ceftriaxone 7 วัน)',
        setting: 'ห้องฉุกเฉิน → ICU',
        chiefComplaint: 'ไข้สูง หนาวสั่น ซึมสับสน หายใจเร็ว 6 ชั่วโมงก่อนมา รพ.',
        vitals: 'BT 39.6°C · PR 126 · RR 30 · BP 78/46 (MAP 56) · SpO2 92%',
        pe: 'Confused (GCS 13), cool mottled extremities, Foley catheter in place with turbid urine',
        labs: 'WBC 22,800 (Bands 15%) · Lactate 5.2 mmol/L · Cr 2.4 (baseline 1.1) · ส่ง H/C 2 sets + U/C ก่อนให้ยา',
        gramStain: 'Urine Gram stain: Numerous Gram-negative rods',
        agarClue: 'ประวัติได้ Ceftriaxone + นอน ICU ใน 90 วัน → เสี่ยงสูงต่อ ESBL และ Pseudomonas!'
      },
      step1: {
        prompt: 'Step 1 (Organ): BP 78/46 + Lactate 5.2 + ซึมสับสน + ประวัตินอน รพ./ได้ ATB ใน 90 วัน — เป้าหมายเร่งด่วนที่สุดคือ?',
        options: [
          { id: 'a', label: 'Healthcare-Associated Septic Shock (Start Broad-Spectrum IV ATB within 1 Hour!)', sub: 'เจาะ H/C 2 sets แล้วรีบให้ยาครอบ ESBL + Pseudomonas ใน 1 ชม.!', correct: true, feedback: 'ถูกต้อง! ใน Septic Shock ทุกชั่วโมงที่ช้า อัตราตายเพิ่มขึ้นชัดเจน — Hit hard & early แล้วค่อย De-escalate Day 3!' },
          { id: 'b', label: 'รอผลเพาะเชื้อ 48 ชม. ค่อยเริ่มยาเพื่อป้องกันเชื้อดื้อยา', sub: 'ทำ Stewardship เต็มที่', correct: false, feedback: 'ห้ามรอใน Septic Shock! Stewardship ที่ดีคือ "Hit hard early in shock → De-escalate fast when culture returns!"' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): เลือก 2 เชื้อดื้อยาสำคัญที่ต้องคลุมใน Healthcare-Associated Septic Shock รายนี้',
        multi: true,
        choices: [
          { bugId: 'esbl', label: 'ESBL Enterobacterales', sub: 'เพิ่งได้ Ceftriaxone ใน 90 วัน', correct: true },
          { bugId: 'pseudo', label: 'P. aeruginosa', sub: 'เพิ่งนอน ICU + มีสายสวน', correct: true },
          { bugId: 'strep', label: 'GAS', sub: 'เชื้อชุมชนทั่วไป', correct: false },
          { bugId: 'spiro', label: 'T. pallidum', sub: 'Spirochete', correct: false }
        ],
        explanation: 'ผู้ป่วย Septic Shock ที่มีประวัตินอน รพ./ได้ 3rd gen Ceph ใน 90 วัน ต้องคลุมทั้ง ESBL และ Pseudomonas!'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): สั่งยา IV ตัวหลัก + หลัก PK/PD ที่ช่วยเพิ่ม %fT>MIC ใน Septic Shock!',
        allowCombo: false,
        drugPool: ['meropenem', 'ertapenem', 'ceftriaxone', 'pip_tazo', 'vancomycin', 'amox_clav'],
        optimalRegimens: [['meropenem']],
        acceptableRegimens: [['pip_tazo']],
        overbroadDrugs: [],
        routes: ['IV', 'PO', 'IM'],
        correctRoute: 'IV',
        doseOptions: [
          { id: 'ext', label: 'Meropenem 1 g IV Loading แล้วต่อ Extended Infusion (หยดนาน 3 ชม. q8h) เพื่อเพิ่ม %fT>MIC!', correct: true },
          { id: 'erta', label: 'Ertapenem 1 g IV OD (ไม่ครอบ Pseudomonas)', correct: false },
          { id: 'ctx', label: 'Ceftriaxone 2 g IV OD', correct: false }
        ],
        masteryDrugs: ['meropenem'],
        explanation: 'สไลด์ A6 & B2: ใน Septic Shock ที่เสี่ยงทั้ง ESBL + Pseudomonas เลือก **Meropenem** และใช้ **Extended Infusion (หยดนาน 3 ชม.)** หลัง Loading dose เพื่อเพิ่มเวลา %fT>MIC (Time-dependent killing)!'
      },
      step4: {
        dayLabel: 'Day 3 Follow-up',
        cultureResult: 'H/C 2/2 & U/C: E. coli non-ESBL (Ceftriaxone-S, Amox/Clav-S, Meropenem-S)',
        clinicalUpdate: 'หยุด Norepinephrine แล้ว 24 ชม. ไข้ลง รู้ตัวดี ถอดสายสวนปัสสาวะแล้ว',
        actionPrompt: 'ผล H/C ยืนยันว่าเป็น non-ESBL E. coli (ไว Ceftriaxone) และพ้นภาวะช็อกแล้ว — ขั้นตอนทองของ Stewardship คือ?',
        actionOptions: [
          { id: 'deesc', label: 'De-escalate จาก Meropenem → Ceftriaxone IV (หรือ PO ตาม C/S) ทันที!', sub: 'Hit hard early in shock, De-escalate fast when C/S returns!', correct: true, feedback: 'สมบูรณ์แบบ! นี่คือหัวใจของ Antimicrobial Stewardship ที่แท้จริง!' },
          { id: 'keep_mero', label: 'ให้ Meropenem ต่อจนครบ 14 วันเพราะเคยช็อกมาก่อน', sub: 'กลัวกลับมาช็อก', correct: false, feedback: 'งานวิจัยยืนยันว่าการ De-escalate ตามผล C/S เมื่อพ้นช็อกแล้วปลอดภัยเท่าเดิมและลดเชื้อดื้อ Carbapenem!' }
        ],
        durationOptions: [
          { id: '7-10d', label: '7–10 วัน (Uncomplicated G− Bacteremia ที่ควบคุม Source ได้ดี)', correct: true },
          { id: '3d', label: '3 วัน', correct: false },
          { id: '28d', label: '28 วัน', correct: false }
        ],
        explanation: 'หลักฐานปัจจุบันยืนยันว่า Uncomplicated Enterobacterales bacteremia ที่ควบคุมแหล่งติดเชื้อได้และตอบสนองดี รักษา 7–10 วันเพียงพอ'
      },
      step5: {
        speaker: 'staff',
        speakerName: 'อ.นพดล (ID Staff)',
        questions: [
          {
            q: 'หลัก PK/PD (สไลด์ B2): ทำไม Beta-lactam (เช่น Meropenem, Pip/Tazo, Cefepime) ใน Septic Shock จึงแนะนำให้หยดแบบ Extended Infusion (3–4 ชม.)?',
            options: [
              { label: 'เพราะเป็น Time-dependent killing — ยิ่งระดับยาอยู่เหนือ MIC นาน (%fT>MIC สูง) ยิ่งฆ่าเชื้อได้ดี!', correct: true, feedback: 'แม่นระดับ Pharmaco A+! Beta-lactam = %fT>MIC · Aminoglycoside = Cmax/MIC · Vanco/FQ = AUC/MIC!' },
              { label: 'เพราะเป็น Concentration-dependent killing ต้องให้ Peak สูงสุด', correct: false, feedback: 'Peak สูงสุด (Cmax/MIC) คือ Aminoglycoside (จึงฉีดวันละครั้ง OD) ไม่ใช่ Beta-lactam!' }
            ],
            pearl: 'B2 PK/PD: β-lactam = %fT>MIC (Loading + Extended infusion ใน Sepsis) · AG = Cmax/MIC (OD high peak) · Vanco/FQ = AUC/MIC!'
          }
        ]
      }
    },

    {
      id: 'w5_fn_low',
      wardId: 'ward5',
      order: 7,
      title: 'Low-Risk Febrile Neutropenia (MASCC ≥21)',
      subtitle: 'CA Breast หลังคีโม ANC 320 · ไข้ 38.4°C แต่สบายดี ไม่มีอาการรุนแรง ไม่มี C-line!',
      difficulty: 'Normal',
      sources: ['A6'],
      patient: {
        name: 'น.ส. กานดา',
        ageSex: 'หญิง 46 ปี (Breast cancer, Day 10 post-chemo, ไม่มี C-line, บ้านอยู่ใกล้ รพ.)',
        setting: 'OPD มะเร็งวิทยา / ER',
        chiefComplaint: 'วัดไข้ที่บ้านได้ 38.4°C ไม่มีหนาวสั่น ไม่หอบ ไม่ปวดท้อง กินข้าวดื่มน้ำได้ปกติ',
        vitals: 'BT 38.4°C · PR 88 · RR 16 · BP 118/74 · SpO2 99%',
        pe: 'Alert, looks well, no mucositis, lungs clear, abdomen soft, no skin lesion, no central catheter',
        labs: 'CBC: WBC 900, ANC 320/µL (คาดว่า neutropenia สั้น ≤7 วัน) · Cr 0.7 · MASCC Risk Index = 24 (Low risk ≥21!)',
        gramStain: 'ส่ง H/C 2 sets + CXR ปกติ · ไม่มีจุดติดเชื้อชัดเจน',
        agarClue: 'Low-Risk FN (MASCC ≥21, Solid tumor, คาด ANC ฟื้นไว ≤7 วัน) สามารถให้ Oral ATB แบบ OPD ได้!'
      },
      step1: {
        prompt: 'Step 1 (Organ): ANC 320 + ไข้ 38.4°C แต่ MASCC = 24, สบายดี, ไม่มี C-line, คาดเม็ดเลือดขาวฟื้นใน ≤7 วัน จัดเป็นกลุ่มใด?',
        options: [
          { id: 'a', label: 'Low-Risk Febrile Neutropenia (MASCC ≥21 · พิจารณา Oral ATB + ติดตามใกล้ชิดได้!)', sub: 'ต่างจาก High-Risk FN ที่ต้อง Admit ฉีด Anti-Pseudomonal IV', correct: true, feedback: 'ถูกต้อง! ประเมิน MASCC ≥21 + ไม่มีเกณฑ์ High-risk + กินได้ + มา รพ. ง่าย → รักษาแบบ Oral OPD ได้!' },
          { id: 'b', label: 'High-Risk FN (ต้อง Admit ฉีด Meropenem + Vancomycin ทันที)', sub: 'กลัวช็อก', correct: false, feedback: 'เคสนี้เป็น Low-risk ชัดเจน (MASCC 24, solid tumor, no shock, no C-line) — อย่า Over-treat!' }
        ]
      },
      step2: {
        prompt: 'Step 2 (Organism): แม้เป็น Low-Risk FN แต่สูตรยากินยังต้องครอบ 2 กลุ่มเชื้อใดบ้าง?',
        multi: true,
        choices: [
          { bugId: 'pseudo', label: 'P. aeruginosa & Enteric GNR', sub: 'ต้องมียา Anti-Pseudomonal แบบกิน (Ciprofloxacin)!', correct: true },
          { bugId: 'strep', label: 'Gram+ (Strep / MSSA) & Anaerobes', sub: 'ต้องจับคู่ Amox/Clav!', correct: true },
          { bugId: 'mrsa', label: 'HA-MRSA (ต้องให้ Vancomycin ทุกราย)', sub: 'ไม่มี C-line / cellulitis / pneumonia', correct: false },
          { bugId: 'spiro', label: 'Syphilis', sub: 'ไม่เกี่ยวข้อง', correct: false }
        ],
        explanation: 'Low-risk FN ยังต้องครอบ Pseudomonas + GNR + Gram+ (Strep/MSSA) ด้วยสูตร Oral Combo!'
      },
      step3: {
        prompt: 'Step 3 (3D — Empirical Drug): สั่งยา Oral Combo 2 ตัวมาตรฐานสำหรับ Low-Risk FN (MASCC ≥21)!',
        allowCombo: true,
        drugPool: ['ciprofloxacin', 'amox_clav', 'meropenem', 'vancomycin', 'ceftriaxone', 'nitrofurantoin'],
        optimalRegimens: [['ciprofloxacin', 'amox_clav']],
        acceptableRegimens: [],
        overbroadDrugs: ['meropenem', 'vancomycin'],
        routes: ['PO', 'IV', 'IM'],
        correctRoute: 'PO',
        doseOptions: [
          { id: 'low_fn', label: 'Ciprofloxacin 500–750 mg PO BID + Amox/Clav 625–1000 mg PO BID (ติดตามอาการใกล้ชิดใน 24–48 ชม.)', correct: true },
          { id: 'cipro_only', label: 'Ciprofloxacin PO เดี่ยว (หลุด Strep!)', correct: false },
          { id: 'mero_vanco', label: 'Meropenem + Vancomycin IV', correct: false }
        ],
        masteryDrugs: ['ciprofloxacin', 'amox_clav'],
        explanation: 'สไลด์ A6: Low-risk FN (MASCC ≥21) ใช้ **Ciprofloxacin + Amox/Clav PO** (Cipro คุม Pseudomonas/GNR + Amox/Clav อุดช่องโหว่ Gram+ Strep/MSSA ที่ Cipro ครอบไม่ได้!)'
      },
      step4: {
        dayLabel: 'Day 3 Follow-up (นัดตรวจซ้ำ OPD)',
        cultureResult: 'H/C 2 sets: No growth · CBC ซ้ำ: ANC ขึ้นเป็น 1,100/µL!',
        clinicalUpdate: 'ไข้ลงสนิทตั้งแต่ Day 2 สบายดี กินอาหารได้ปกติ ไม่มีถ่ายเหลว',
        actionPrompt: 'Day 3 ไข้ลง >24 ชม. H/C negative และ ANC ฟื้น >500 แล้ว — วางแผนต่ออย่างไร?',
        actionOptions: [
          { id: 'finish', label: 'กินยาต่อจนครบระยะสั้น (ไข้ลง ≥48 ชม. และ ANC >500) แล้วหยุดยาได้', sub: 'ไม่จำเป็นต้องให้ยายาวถ้า ANC ฟื้นและไม่มีแหล่งติดเชื้อ', correct: true, feedback: 'ยอดเยี่ยม! เมื่อ ANC >500 และไข้ลง ≥48 ชม. + H/C negative สามารถหยุดยาได้ปลอดภัย' },
          { id: 'admit', label: 'รับ Admit ฉีด Cefepime ต่ออีก 14 วัน', sub: 'กันไข้กลับ', correct: false, feedback: 'ANC ฟื้นแล้วและไข้ลงสนิท ไม่จำเป็นต้อง Admit!' }
        ],
        durationOptions: [
          { id: 'afeb_anc', label: 'จนไข้ลง ≥48 ชม. และ ANC >500/µL (มักรวม ~5–7 วัน)', correct: true },
          { id: '21d', label: '21 วัน', correct: false },
          { id: '1d', label: '1 วัน', correct: false }
        ],
        explanation: 'Low-risk FN ที่ไม่มีแหล่งติดเชื้อจำเพาะ สามารถหยุดยาได้เมื่อไข้ลง ≥48 ชม. และ ANC ฟื้นตัว >500/µL'
      },
      step5: {
        speaker: 'resident',
        speakerName: 'พี่ Resident ปี 2',
        questions: [
          {
            q: 'ทำไม Low-Risk FN จึงต้องให้ "Ciprofloxacin คู่กับ Amox/Clav" แทนที่จะให้ Ciprofloxacin เดี่ยว?',
            options: [
              { label: 'เพราะ Ciprofloxacin ไม่ครอบ Streptococci (S. pneumoniae / Viridans strep) จึงต้องให้ Amox/Clav อุดช่องโหว่ Gram+!', correct: true, feedback: 'เป๊ะที่สุด! จำเชื่อมโยงกับ Blind-Spot Puzzle: Cipro ไม่ครอบ Strep!' },
              { label: 'เพราะ Amox/Clav ครอบ Pseudomonas ได้ดีกว่า Ciprofloxacin', correct: false, feedback: 'Amox/Clav ไม่ครอบ Pseudomonas! ตัวที่ครอบ Pseudomonas คือ Ciprofloxacin' }
            ],
            pearl: 'A6 FN: High-Risk (ANC <500 >7d / MASCC <21 / AML) = Pip-Tazo/Cefepime/Mero IV · Low-Risk (MASCC ≥21) = Ciprofloxacin + Amox/Clav PO!'
          }
        ]
      }
    }
  ];

  window.ANTIBIOTIE_CASES = {
    WARDS,
    CASES,
    wardById: id => WARDS.find(w => w.id === id) || null,
    caseById: id => CASES.find(c => c.id === id) || null,
    casesInWard: wardId => CASES.filter(c => c.wardId === wardId).sort((a, b) => a.order - b.order)
  };
})();
