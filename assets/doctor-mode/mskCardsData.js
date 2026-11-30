/* Doctor Mode — Part 6: MSK & Rheumatology (B5) 17 Patient Cards (M1–M5) linking to data/b5-numbers.json & data/b5-flows.json */
(function () {
  'use strict';

  const MSK_CARDS = [
    /* ===== M1: Acute Monoarthritis & Crystal Arthropathies ===== */
    {
      id: 'msk-septic',
      artKey: 'septic',
      group: 'M1',
      code: 'M1.1',
      idNum: 'NLE-B5-003',
      title: 'Septic Arthritis (Acute Bacterial)',
      thTitle: 'ข้ออักเสบติดเชื้อเฉียบพลัน',
      chapterId: 'b5',
      systemLabel: 'B5 กระดูกและข้อ · M1 Acute Joint',
      box: 3,
      accent: '#ef4444',
      glowColor: '#fb7185',
      activeOrgans: [],
      symptomTags: ['joint'],
      searchTerms: 'septic arthritis monoarthritis synovial wbc 50000 pmn 75 90 kocher 38.5 esr 40 gonococcal arthrocentesis',
      portrait: {
        cues: ['สีหน้าเจ็บปวดทรมาน', 'แก้มแดงร้อนจากไข้สูง (Toxic / Febrile)']
      },
      fullBody: {
        habitus: 'NON-WEIGHT BEARING + HOT SWOLLEN KNEE',
        cues: ['ลงน้ำหนักขาไม่ได้', 'ข้อเข่าข้างหนึ่งบวมแดงจัด']
      },
      labs: [
        { name: 'Arthrocentesis (ก่อนให้ ATB!)', role: 'initial', note: 'Cell count · Gram · Culture · Crystal' },
        { name: 'Synovial WBC / %PMN', role: 'initial', note: '> 50,000 /µL · PMN > 75–90%' },
        { name: 'Kocher Criteria (ในเด็ก)', role: 'confirm', note: 'ไข้ >38.5 · เดินไม่ได้ · ESR >40 · WBC >12k' }
      ],
      cutpoints: [
        {
          id: 'msk-septic-wbc',
          label: 'Synovial Fluid WBC (Septic Arthritis)',
          displayValue: '> 50,000 /µL · PMN > 75–90%',
          zones: [
            { type: 'normal', pct: 32, text: '< 2k (OA)' },
            { type: 'warn', pct: 34, text: '2k–50k (Inflam)' },
            { type: 'abnormal', pct: 34, text: '> 50k (Septic!)' }
          ],
          markerPct: 66,
          markerText: '50,000',
          note: 'เด็กใช้ Kocher criteria (ไข้ >38.5°C, เดินไม่ได้, ESR >40, WBC >12,000) · ข้อเทียม WBC > 3,000 ชวนคิดติดเชื้อ',
          sourceRef: { ch: 'b5', matchName: 'Septic arthritis' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b5', flowId: 'septic' },
        altFlowRef: { ch: 'b5', flowId: 'synovial' },
        startLabel: 'ข้อเดียวบวมแดงร้อน + ไข้ → เจาะข้อก่อนให้ ATB',
        branches: [
          { cond: 'WBC > 50,000 + PMN > 75–90% + Glu ต่ำ', dx: 'Bacterial Septic Arthritis', sub: 'ระบายหนอง + IV ATB ทันที' },
          { cond: 'หนุ่มสาว Sexually active + Tenosynovitis + ผื่น', dx: 'Gonococcal Arthritis', sub: 'Ceftriaxone + Doxycycline' }
        ]
      }
    },

    {
      id: 'msk-gout',
      artKey: 'gout',
      group: 'M1',
      code: 'M1.2',
      idNum: 'NLE-B5-004',
      title: 'Gout (Acute Flare & Tophaceous)',
      thTitle: 'โรคเกาต์ (ผลึกกรดยูริก)',
      chapterId: 'b5',
      systemLabel: 'B5 กระดูกและข้อ · M1 Crystal',
      box: 4,
      accent: '#f97316',
      glowColor: '#fb923c',
      activeOrgans: ['kidneys'],
      symptomTags: ['joint'],
      searchTerms: 'gout podagra 1st mtp tophi tophus msu needle negatively birefringent uric acid urate 6 5 colchicine allopurinol',
      portrait: {
        cues: ['สีหน้าเจ็บปวด', 'ก้อน Tophi สีขาวชอล์กที่ขอบใบหู']
      },
      fullBody: {
        habitus: 'METABOLIC HABITUS + PODAGRA (1st MTP)',
        cues: ['โคนนิ้วหัวแม่เท้าบวมแดงเป่ง', 'ก้อน Tophi ที่ข้อศอก']
      },
      labs: [
        { name: 'Synovial Polarized Light (MSU)', role: 'initial', note: 'Needle-shaped · Negatively birefringent' },
        { name: 'Serum Uric Acid (ติดตาม ULT)', role: 'confirm', note: 'เป้า < 6 mg/dL (< 5 ถ้ามี Tophi)' }
      ],
      cutpoints: [
        {
          id: 'msk-gout-urate',
          label: 'เป้าหมาย Serum Urate ใน Gout (ULT)',
          displayValue: '< 6 mg/dL (< 5 ถ้ามี Tophi)',
          zones: [
            { type: 'normal', pct: 45, text: '< 6 (< 5 Tophi) ✓' },
            { type: 'abnormal', pct: 55, text: '≥ 6 เสี่ยงกำเริบ' }
          ],
          markerPct: 45,
          markerText: '< 6 / < 5',
          note: 'MSU crystal: รูปเข็ม · Negatively birefringent · Synovial WBC 2,000–50,000 · Flare ให้ Colchicine/NSAID/Steroid',
          sourceRef: { ch: 'b5', matchName: 'เป้าหมาย serum urate ใน gout' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b5', flowId: 'synovial' },
        startLabel: 'เจาะน้ำไขข้อ Inflammatory (2,000–50,000) → ดู Polarized Light',
        branches: [
          { cond: 'Needle-shaped · Negatively birefringent', dx: 'Gout (MSU Crystals)', sub: 'Flare: Colchicine/NSAID · ULT: Allopurinol เป้า < 6 (< 5 Tophi)' },
          { cond: 'Rhomboid · Weakly positively birefringent', dx: 'Pseudogout (CPPD)', sub: 'เด่นข้อเข่า/ข้อมือ + Chondrocalcinosis' }
        ]
      }
    },

    {
      id: 'msk-cppd',
      artKey: 'cppd',
      group: 'M1',
      code: 'M1.3',
      idNum: 'NLE-B5-023',
      title: 'Pseudogout (CPPD)',
      thTitle: 'โรคเกาต์เทียม (ผลึกแคลเซียม)',
      chapterId: 'b5',
      systemLabel: 'B5 กระดูกและข้อ · M1 Crystal',
      box: 23,
      accent: '#38bdf8',
      glowColor: '#7dd3fc',
      activeOrgans: [],
      symptomTags: ['joint'],
      searchTerms: 'pseudogout cppd rhomboid positively birefringent chondrocalcinosis knee wrist hemochromatosis hyperparathyroidism hypomagnesemia',
      portrait: {
        cues: ['ผู้สูงอายุสีหน้าเจ็บปวดปานกลาง']
      },
      fullBody: {
        habitus: 'ELDERLY · SWOLLEN KNEE / WRIST',
        cues: ['ข้อเข่าหรือข้อมือข้างหนึ่งบวมแดง (ต่างจาก Gout ที่เด่นนิ้วโป้งเท้า)']
      },
      labs: [
        { name: 'Synovial Polarized Light (CPP)', role: 'initial', note: 'Rhomboid · Weakly positive birefringent' },
        { name: 'X-ray (Chondrocalcinosis)', role: 'confirm', note: 'หินปูนจับกระดูกอ่อนข้อเข่า/ข้อมือ' },
        { name: 'Ca²⁺, Mg²⁺, Ferritin, PTH, TSH', role: 'exclude', note: 'หาเหตุรอง 4H ในคนอายุน้อย' }
      ],
      cutpoints: [
        {
          id: 'msk-cppd-wbc',
          label: 'Synovial WBC & Crystal (CPPD)',
          displayValue: 'WBC 2,000–50,000 · Rhomboid (+)',
          zones: [
            { type: 'normal', pct: 30, text: '< 2k OA' },
            { type: 'warn', pct: 40, text: '2k–50k (CPPD)' },
            { type: 'abnormal', pct: 30, text: '> 50k Septic' }
          ],
          markerPct: 46,
          markerText: 'Rhomboid +',
          note: 'หาโรคต้นเหตุ (4H): Hemochromatosis, HyperPTH, HypoMg, Hypothyroidism โดยเฉพาะถ้าเป็นก่อนอายุ 50 ปี',
          sourceRef: { ch: 'b5', matchName: 'Inflammatory (RA, gout, CPPD)' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b5', flowId: 'synovial' },
        startLabel: 'ผู้สูงอายุข้อเข่า/ข้อมือบวมแดงเฉียบพลัน',
        branches: [
          { cond: 'Rhomboid + Weakly positive birefringent + Chondrocalcinosis', dx: 'Pseudogout (CPPD)', sub: 'Tx NSAID / Colchicine / Intra-articular steroid' },
          { cond: 'พบในคนอายุน้อย (< 50 ปี)', dx: 'หา Secondary Causes (4H)', sub: 'ตรวจ Ferritin, Ca, Mg, PTH, TSH' }
        ]
      }
    },

    /* ===== M2: Chronic Arthritis & Spondyloarthritis ===== */
    {
      id: 'msk-ra',
      artKey: 'ra',
      group: 'M2',
      code: 'M2.1',
      idNum: 'NLE-B5-002A',
      title: 'Rheumatoid Arthritis (RA)',
      thTitle: 'ข้ออักเสบรูมาตอยด์',
      chapterId: 'b5',
      systemLabel: 'B5 กระดูกและข้อ · M2 Chronic Joint',
      box: 2,
      accent: '#ec4899',
      glowColor: '#f472b6',
      activeOrgans: ['lungs'],
      symptomTags: ['joint'],
      searchTerms: 'ra rheumatoid arthritis acr eular 6/10 6 weeks morning stiffness 1 hr rf anti-ccp mcp pip sparing dip ulnar deviation swan neck methotrexate',
      portrait: {
        cues: ['อ่อนเพลียซีดเล็กน้อย (ACD)', 'ตาแห้งแดงระเรื่อ (Episcleritis / Sjögren)']
      },
      fullBody: {
        habitus: 'SYMMETRIC MCP/PIP + ULNAR DEVIATION',
        cues: ['ข้อนิ้ว MCP/PIP บวมสมมาตร (เว้น DIP)', 'Rheumatoid nodules ที่ข้อศอก']
      },
      labs: [
        { name: 'RF & Anti-CCP (จำเพาะสุด)', role: 'initial', note: 'Serology หลัก' },
        { name: 'ESR / CRP', role: 'initial', note: 'Acute phase reactants' },
        { name: 'X-ray Hand (Marginal erosion)', role: 'confirm', note: 'Periarticular osteopenia + Erosion' }
      ],
      cutpoints: [
        {
          id: 'msk-ra-score',
          label: 'ACR/EULAR 2010 Score & Morning Stiffness',
          displayValue: 'Score ≥ 6/10 · ≥ 6 สัปดาห์ · Stiffness ≥ 1 ชม.',
          zones: [
            { type: 'normal', pct: 46, text: '< 6 / < 30m (OA)' },
            { type: 'abnormal', pct: 54, text: '≥ 6/10 · ≥ 1 hr (RA)' }
          ],
          markerPct: 46,
          markerText: '≥ 6/10 · ≥ 1 hr',
          note: 'เริ่ม DMARDs (Methotrexate เป็นตัวแรก + Folic acid) เร็วที่สุดเพื่อป้องกันข้อผิดรูป',
          sourceRef: { ch: 'b5', matchName: 'ACR/EULAR 2010 classification RA' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b5', flowId: 'jointpain' },
        startLabel: 'ปวดข้อหลายข้อสมมาตร ข้อเล็ก (B5·23)',
        branches: [
          { cond: 'Stiffness ≥ 1 ชม. + MCP/PIP (เว้น DIP) + Anti-CCP +', dx: 'Rheumatoid Arthritis (RA)', sub: '1st-line DMARD: Methotrexate' },
          { cond: 'Stiffness < 30 นาที + เด่น DIP/เข่า', dx: 'Osteoarthritis (OA)', sub: 'Mechanical · ไม่มีการอักเสบระบบ' }
        ]
      }
    },

    {
      id: 'msk-oa',
      artKey: 'oa',
      group: 'M2',
      code: 'M2.2',
      idNum: 'NLE-B5-002B',
      title: 'Osteoarthritis (OA — Knee & Hand)',
      thTitle: 'โรคข้อเสื่อม (เข่าและมือ)',
      chapterId: 'b5',
      systemLabel: 'B5 กระดูกและข้อ · M2 Mechanical',
      box: 2,
      accent: '#10b981',
      glowColor: '#34d399',
      activeOrgans: [],
      symptomTags: ['joint', 'back'],
      searchTerms: 'oa osteoarthritis morning stiffness 30 min synovial wbc 2000 genu varum heberden bouchard dip osteophytes joint space narrowing',
      portrait: {
        cues: ['ผู้สูงอายุสีหน้าปกติ ไม่มีไข้ ไม่มีผื่น ไม่มีอาการทางระบบ']
      },
      fullBody: {
        habitus: 'ELDERLY · HIGH BMI · GENU VARUM',
        cues: ['ข้อเข่าโก่งออก (Genu varum)', 'ปุ่มกระดูก Heberden (DIP) / Bouchard (PIP)']
      },
      labs: [
        { name: 'X-ray (LOSS: Narrowing, Osteophytes)', role: 'initial', note: 'Subchondral sclerosis & cysts' },
        { name: 'Synovial WBC (< 2,000 /µL)', role: 'confirm', note: 'Non-inflammatory (ใส หนืด)' }
      ],
      cutpoints: [
        {
          id: 'msk-oa-stiff',
          label: 'Morning Stiffness & Synovial WBC (OA)',
          displayValue: '< 30 นาที · WBC < 2,000 /µL',
          zones: [
            { type: 'normal', pct: 44, text: '< 30m · < 2k (OA)' },
            { type: 'abnormal', pct: 56, text: '≥ 1 hr · ≥ 2k (Inflam)' }
          ],
          markerPct: 44,
          markerText: '< 30 min',
          note: 'ปวดมากขึ้นเมื่อใช้งาน ดีขึ้นเมื่อพัก · การรักษาหลัก: ลดน้ำหนัก + กายภาพบำบัด + Paracetamol / Topical NSAID',
          sourceRef: { ch: 'b5', matchName: 'Non-inflammatory (OA, trauma)' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b5', flowId: 'jointpain' },
        altFlowRef: { ch: 'b5', flowId: 'synovial' },
        startLabel: 'ปวดข้อ → ถาม ① อักเสบไหม (B5·23)',
        branches: [
          { cond: 'Stiffness < 30 นาที + ปวดตอนใช้งาน + X-ray Osteophyte', dx: 'Osteoarthritis (OA)', sub: 'Mechanical · Non-inflammatory' },
          { cond: 'Stiffness ≥ 1 ชม. + ปวดตอนพักดีขึ้นเมื่อขยับ', dx: 'Inflammatory Arthritis (RA / SpA)', sub: 'ตรวจ RF/Anti-CCP หรือ HLA-B27' }
        ]
      }
    },

    {
      id: 'msk-as',
      artKey: 'as',
      group: 'M2',
      code: 'M2.3',
      idNum: 'NLE-B5-002C',
      title: 'Ankylosing Spondylitis (Axial SpA)',
      thTitle: 'ข้อสันหลังอักเสบยึดติด',
      chapterId: 'b5',
      systemLabel: 'B5 กระดูกและข้อ · M2 Spondyloarthritis',
      box: 2,
      accent: '#6366f1',
      glowColor: '#818cf8',
      activeOrgans: ['spine'],
      symptomTags: ['back', 'joint'],
      searchTerms: 'ankylosing spondylitis axial spa bamboo spine schober 5 cm hla-b27 uveitis kyphosis achilles enthesitis sacroiliitis 40 45 3 months',
      portrait: {
        cues: ['ชายหนุ่มตาแดงข้างเดียว (Anterior uveitis)', 'คอยื่นโค้งมาด้านหน้า']
      },
      fullBody: {
        habitus: 'YOUNG MALE · KYPHOSIS + ACHILLES',
        cues: ['หลังแข็งโค้งค่อม (Bamboo spine)', 'ส้นเท้าบวมแดง (Achilles enthesitis)']
      },
      labs: [
        { name: 'HLA-B27', role: 'initial', note: 'พบบ่อยในกลุ่ม Seronegative SpA' },
        { name: 'Modified Schober Test (< 5 cm)', role: 'initial', note: 'หลังแข็งขยายน้อยกว่า 5 cm' },
        { name: 'X-ray / MRI Sacroiliitis', role: 'confirm', note: 'Bamboo spine (ระยะท้าย)' }
      ],
      cutpoints: [
        {
          id: 'msk-as-schober',
          label: 'Modified Schober Test & Onset Criteria',
          displayValue: '< 5 cm · อายุ < 40–45 ปี · ปวดหลัง > 3 เดือน',
          zones: [
            { type: 'abnormal', pct: 46, text: '< 5 cm (หลังแข็ง AS)' },
            { type: 'normal', pct: 54, text: '≥ 5 cm ปกติ' }
          ],
          markerPct: 46,
          markerText: '< 5 cm',
          note: 'Inflammatory back pain: ปวดตอนเช้ามืด ดีขึ้นเมื่อขยับ/ออกกำลังกาย · 1st-line: NSAIDs + กายภาพ → Anti-TNF'
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b5', flowId: 'jointpain' },
        startLabel: 'ชายอายุน้อย < 45 ปี ปวดหลังเรื้อรัง > 3 เดือน',
        branches: [
          { cond: 'Sacroiliitis + Schober < 5 cm + HLA-B27 +', dx: 'Ankylosing Spondylitis (Axial SpA)', sub: 'NSAIDs + กายภาพบำบัด → Anti-TNF / IL-17' },
          { cond: 'มีผื่นสะเก็ดเงิน + Dactylitis', dx: 'Psoriatic Arthritis (PsA)', sub: 'CASPAR ≥ 3' }
        ]
      }
    },

    {
      id: 'msk-psa',
      artKey: 'psa',
      group: 'M2',
      code: 'M2.4',
      idNum: 'NLE-B5-002D',
      title: 'Psoriatic (PsA) & Reactive Arthritis',
      thTitle: 'ข้ออักเสบสะเก็ดเงิน / รีแอกทีฟ',
      chapterId: 'b5',
      systemLabel: 'B5 กระดูกและข้อ · M2 Spondyloarthritis',
      box: 2,
      accent: '#d946ef',
      glowColor: '#e879f9',
      activeOrgans: [],
      symptomTags: ['joint', 'rash'],
      searchTerms: 'psoriatic arthritis psa reactive arthritis caspar 3 dactylitis sausage digit nail pitting pencil in cup rf negative reiter',
      portrait: {
        cues: ['ผื่นปื้นแดงสะเก็ดเงินที่ไรผม/หลังหู', 'ตาแดงเยื่อบุตาอักเสบ (Reactive)']
      },
      fullBody: {
        habitus: 'SCALY PLAQUES + SAUSAGE DIGITS',
        cues: ['ผื่นสะเก็ดเงินข้อศอก/เข่า', 'นิ้วบวมไส้กรอก (Dactylitis) + เล็บเป็นหลุม']
      },
      labs: [
        { name: 'CASPAR Criteria (≥ 3 pts)', role: 'initial', note: 'RF Negative' },
        { name: 'X-ray (Pencil-in-cup)', role: 'confirm', note: 'เด่นที่ข้อ DIP' },
        { name: 'STI / Stool Workup (Reactive)', role: 'confirm', note: 'Chlamydia / Salmonella / Shigella' }
      ],
      cutpoints: [
        {
          id: 'msk-psa-caspar',
          label: 'CASPAR Criteria (Psoriatic Arthritis)',
          displayValue: '≥ 3 คะแนน (RF Negative)',
          zones: [
            { type: 'normal', pct: 48, text: '< 3 pts' },
            { type: 'abnormal', pct: 52, text: '≥ 3 pts = PsA' }
          ],
          markerPct: 48,
          markerText: '≥ 3 pts',
          note: 'Reactive Triad: Conjunctivitis (ตาแดง) + Urethritis (แสบขัด) + Arthritis (ข้อใหญ่ขาไม่สมมาตร)'
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b5', flowId: 'jointpain' },
        startLabel: 'ข้ออักเสบ 2–4 ข้อไม่สมมาตร + RF ลบ (Seronegative SpA)',
        branches: [
          { cond: 'ผื่นสะเก็ดเงิน + Dactylitis + Nail pitting + CASPAR ≥ 3', dx: 'Psoriatic Arthritis (PsA)', sub: 'X-ray: Pencil-in-cup deformity' },
          { cond: 'หลังท้องเสีย / STI + ตาแดง + ท่อปัสสาวะอักเสบ', dx: 'Reactive Arthritis', sub: 'HLA-B27 + · Tx NSAIDs' }
        ]
      }
    },

    /* ===== M3: Systemic Autoimmune & Vasculitis ===== */
    {
      id: 'msk-sle',
      artKey: 'sle',
      group: 'M3',
      code: 'M3.1',
      idNum: 'NLE-B5-003S',
      title: 'Systemic Lupus Erythematosus (SLE)',
      thTitle: 'โรคเอสแอลอี / แพ้ภูมิตัวเอง',
      chapterId: 'b5',
      systemLabel: 'B5 กระดูกและข้อ · M3 Autoimmune',
      box: 3,
      accent: '#f43f5e',
      glowColor: '#fb7185',
      activeOrgans: ['kidneys'],
      symptomTags: ['rash', 'joint'],
      searchTerms: 'sle lupus malar rash butterfly alopecia oral ulcer ana 1:80 eular acr 10 anti-dsdna anti-sm c3 c4 proteinuria upcr 0.5 nephritis',
      portrait: {
        cues: ['ผื่นปีกผีเสื้อเว้นร่องแก้ม (Malar rash)', 'ผมร่วงบาง + แผลในปาก']
      },
      fullBody: {
        habitus: 'YOUNG FEMALE · PHOTOSENSITIVITY + EDEMA',
        cues: ['ผื่นแพ้แดดนอกร่มผ้า', 'ข้อนิ้วบวม + ข้อเท้าบวม (Lupus nephritis)']
      },
      labs: [
        { name: 'ANA (≥ 1:80 Entry)', role: 'initial', note: 'Sensitivity > 95%' },
        { name: 'Anti-dsDNA & Anti-Sm', role: 'confirm', note: 'dsDNA ติดตามโรค · Sm จำเพาะสุด' },
        { name: 'C3 / C4 (ต่ำตอนกำเริบ)', role: 'confirm', note: 'Complement consumption' },
        { name: 'UA / UPCR (≥ 0.5) & CBC', role: 'initial', note: 'คัดกรอง Lupus nephritis / Cytopenia' }
      ],
      cutpoints: [
        {
          id: 'msk-sle-score',
          label: 'EULAR/ACR 2019 SLE Criteria & Nephritis',
          displayValue: 'ANA ≥ 1:80 + Score ≥ 10 · UPCR ≥ 0.5',
          zones: [
            { type: 'normal', pct: 46, text: 'ANA ลบ (แทบตัดได้)' },
            { type: 'abnormal', pct: 54, text: 'ANA ≥ 1:80 + ≥ 10 = SLE' }
          ],
          markerPct: 46,
          markerText: '≥ 10 pts',
          note: 'Anti-dsDNA ขึ้นลงตาม activity · Anti-Sm จำเพาะสุด · Anti-histone = Drug-induced (Hydralazine, Procainamide, INH)'
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b5', flowId: 'sle' },
        startLabel: 'หญิงวัยเจริญพันธุ์ ผื่น ข้อ หลายระบบ → ส่ง ANA ก่อน (B5·3)',
        branches: [
          { cond: 'ANA ลบ', dx: 'แทบตัด SLE ออกได้', sub: 'Sensitivity > 95%' },
          { cond: 'ANA ≥ 1:80 + Anti-dsDNA / Anti-Sm + C3/C4 ต่ำ', dx: 'SLE', sub: 'ให้ Hydroxychloroquine ทุกราย + กันแดด!' }
        ]
      }
    },

    {
      id: 'msk-ssc',
      artKey: 'ssc',
      group: 'M3',
      code: 'M3.2',
      idNum: 'NLE-B5-003C',
      title: 'Systemic Sclerosis (Scleroderma)',
      thTitle: 'โรคหนังแข็ง',
      chapterId: 'b5',
      systemLabel: 'B5 กระดูกและข้อ · M3 Autoimmune',
      box: 3,
      accent: '#06b6d4',
      glowColor: '#22d3ee',
      activeOrgans: ['lungs', 'heart'],
      symptomTags: ['rash'],
      searchTerms: 'systemic sclerosis scleroderma microstomia telangiectasia sclerodactyly raynaud crest anti-centromere anti-scl-70 ild pah renal crisis',
      portrait: {
        cues: ['หน้าตึงมันเงา จมูกแหลม ปากเล็ก (Microstomia)', 'จุดแดง Telangiectasia']
      },
      fullBody: {
        habitus: 'SCLERODACTYLY + RAYNAUD + ILD/PAH',
        cues: ['นิ้วมือเรียวแข็งตึง (Sclerodactyly)', 'ปลายนิ้วขาว-ม่วง (Raynaud)']
      },
      labs: [
        { name: 'ANA & Anti-Centromere', role: 'initial', note: 'Limited / CREST' },
        { name: 'Anti-Scl-70 (Topoisomerase I)', role: 'confirm', note: 'Diffuse / ILD' },
        { name: 'HRCT Chest / PFT / Echo', role: 'confirm', note: 'คัดกรอง ILD & PAH' }
      ],
      cutpoints: [
        {
          id: 'msk-ssc-ab',
          label: 'แยกชนิด Limited (CREST) vs Diffuse SSc',
          displayValue: 'Centromere → PAH · Scl-70 → ILD / Renal Crisis',
          zones: [
            { type: 'warn', pct: 50, text: 'Limited: Centromere (PAH)' },
            { type: 'abnormal', pct: 50, text: 'Diffuse: Scl-70 (ILD/Renal)' }
          ],
          markerPct: 50,
          markerText: 'CREST vs Diff',
          note: 'Scleroderma Renal Crisis (ความดันพุ่ง + ไตวายเฉียบพลัน) → ให้ ACE inhibitor (Captopril) ทันที!'
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b5', flowId: 'sle' },
        startLabel: 'Raynaud + ผิวแข็งตึง → แยกชนิดด้วย Antibody',
        branches: [
          { cond: 'Anti-Centromere + (CREST: Calcinosis, Raynaud, Esoph, Sclero, Telang)', dx: 'Limited Systemic Sclerosis', sub: 'เฝ้าระวัง Pulmonary HTN (Echo)' },
          { cond: 'Anti-Scl-70 + ผิวแข็งลามต้นแขน/ลำตัว', dx: 'Diffuse Systemic Sclerosis', sub: 'เฝ้าระวัง ILD (HRCT) & Renal Crisis (ACEi)' }
        ]
      }
    },

    {
      id: 'msk-dmpm',
      artKey: 'dmpm',
      group: 'M3',
      code: 'M3.3',
      idNum: 'NLE-B5-013M',
      title: 'Dermatomyositis / Polymyositis',
      thTitle: 'กล้ามเนื้ออักเสบ (DM / PM)',
      chapterId: 'b5',
      systemLabel: 'B5 กระดูกและข้อ · M3 Autoimmune',
      box: 13,
      accent: '#a855f7',
      glowColor: '#c084fc',
      activeOrgans: ['lungs'],
      symptomTags: ['rash', 'weakness'],
      searchTerms: 'dermatomyositis polymyositis heliotrope v-sign shawl gottron papules proximal weakness ck aldolase anti-jo-1 mi-2 mda5 cancer screening',
      portrait: {
        cues: ['เปลือกตาบนบวมม่วง (Heliotrope rash)', 'ผื่นแดงรูปตัว V ที่คอ/อก (V-sign)']
      },
      fullBody: {
        habitus: 'PROXIMAL WEAKNESS + GOTTRON PAPULES',
        cues: ['แขนขาต้นล้าอ่อนแรง', 'ตุ่มม่วงหลังข้อนิ้ว (Gottron\'s papules)']
      },
      labs: [
        { name: 'Serum CK / Aldolase / AST-ALT', role: 'initial', note: 'CK สูงชัดเจน (> 5×)' },
        { name: 'Anti-Jo-1 / Mi-2 / MDA5', role: 'confirm', note: 'Anti-Jo-1 สัมพันธ์กับ ILD' },
        { name: 'Age-appropriate Cancer Screening', role: 'confirm', note: 'สำคัญมากใน Dermatomyositis ผู้ใหญ่!' }
      ],
      cutpoints: [
        {
          id: 'msk-dmpm-ck',
          label: 'Muscle Enzymes (CK) & Malignancy Workup',
          displayValue: 'CK ↑↑ (> 5×) · คัดกรองมะเร็งในผู้ใหญ่ทุกราย',
          zones: [
            { type: 'normal', pct: 42, text: 'CK ปกติ (คิดถึง PMR)' },
            { type: 'abnormal', pct: 58, text: 'CK ↑↑ + Proximal weakness' }
          ],
          markerPct: 42,
          markerText: 'CK ↑↑',
          note: 'Anti-Jo-1 = Antisynthetase syndrome (ILD + Mechanic\'s hands) · Tx High-dose Steroid',
          sourceRef: { ch: 'b5', matchName: 'Rhabdomyolysis: CK' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b5', flowId: 'sle' },
        startLabel: 'Proximal Muscle Weakness + CK สูงมาก',
        branches: [
          { cond: 'มี Heliotrope + Gottron\'s papules + V-sign', dx: 'Dermatomyositis', sub: 'ต้องคัดกรองมะเร็งแฝง (รังไข่/ปอด/GI)' },
          { cond: 'ไม่มีผื่น + Endomysial CD8+ T-cell', dx: 'Polymyositis', sub: 'Tx Steroid ± Methotrexate / Azathioprine' }
        ]
      }
    },

    {
      id: 'msk-gca',
      artKey: 'gca',
      group: 'M3',
      code: 'M3.4',
      idNum: 'NLE-B5-013G',
      title: 'Giant Cell Arteritis (GCA) vs Takayasu',
      thTitle: 'หลอดเลือดแดงขมับ / ใหญ่ อักเสบ',
      chapterId: 'b5',
      systemLabel: 'B5 กระดูกและข้อ · M3 Large-Vessel Vasculitis',
      box: 13,
      accent: '#f59e0b',
      glowColor: '#fbbf24',
      activeOrgans: ['brain', 'heart'],
      symptomTags: ['headache'],
      searchTerms: 'gca giant cell temporal arteritis takayasu pmr polymyalgia rheumatica age 50 40 esr 50 jaw claudication aion steroid biopsy',
      portrait: {
        cues: ['ผู้สูงอายุ > 50 ปี เส้นเลือดขมับนูนแดงคดเคี้ยว', 'ปวดกรามเวลาเคี้ยว + ตาข้างหนึ่งพร่า']
      },
      fullBody: {
        habitus: 'ELDERLY > 50 YR (GCA) vs < 40 YR (TAKAYASU)',
        cues: ['ไหล่-สะโพกตึง (PMR)', 'Takayasu: BP 2 แขนต่าง > 10 mmHg']
      },
      labs: [
        { name: 'ESR (> 50 mm/hr) & CRP', role: 'initial', note: 'สูงเด่นมาก' },
        { name: 'Temporal Artery Biopsy', role: 'confirm', note: 'ห้ามรอผลก่อนให้ Steroid!' },
        { name: 'BP 2 แขน (Takayasu)', role: 'initial', note: 'ต่างกัน > 10 mmHg' }
      ],
      cutpoints: [
        {
          id: 'msk-gca-age',
          label: 'Age & ESR Cutpoint (GCA vs Takayasu)',
          displayValue: 'GCA > 50 ปี · ESR > 50 · Takayasu < 40 ปี',
          zones: [
            { type: 'warn', pct: 44, text: '< 40 ปี (Takayasu)' },
            { type: 'abnormal', pct: 56, text: '> 50 ปี + ESR > 50 (GCA!)' }
          ],
          markerPct: 44,
          markerText: '50 yr / ESR 50',
          note: 'ให้ High-dose Steroid ทันทีที่สงสัย GCA เพื่อป้องกันตาบอดถาวร (AION) แล้วค่อยทำ Biopsy ภายใน 1–2 สัปดาห์',
          sourceRef: { ch: 'b5', matchName: 'PMR: อายุ' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b5', flowId: 'sle' },
        startLabel: 'Large-Vessel Vasculitis → ดูอายุผู้ป่วยก่อน',
        branches: [
          { cond: 'อายุ > 50 ปี + ปวดขมับ/กราม + ESR > 50 + PMR', dx: 'Giant Cell Arteritis (GCA)', sub: 'High-dose Steroid ทันที!' },
          { cond: 'หญิงเอเชีย < 40 ปี + ชีพจรเบา + BP 2 แขนต่าง > 10', dx: 'Takayasu Arteritis', sub: 'Pulseless disease · CTA/MRA aorta' }
        ]
      }
    },

    {
      id: 'msk-anca',
      artKey: 'anca',
      group: 'M3',
      code: 'M3.5',
      idNum: 'NLE-B5-003V',
      title: 'ANCA Vasculitis & IgA Vasculitis (HSP)',
      thTitle: 'หลอดเลือดฝอยอักเสบ (GPA / EGPA / HSP)',
      chapterId: 'b5',
      systemLabel: 'B5 กระดูกและข้อ · M3 Small-Vessel Vasculitis',
      box: 3,
      accent: '#be123c',
      glowColor: '#fb7185',
      activeOrgans: ['lungs', 'kidneys'],
      symptomTags: ['rash'],
      searchTerms: 'anca gpa wegener mpa egpa churg strauss iga vasculitis hsp saddle nose palpable purpura pr3 mpo eosinophils 10 rbc cast',
      portrait: {
        cues: ['สันจมูกยุบแบน (Saddle-nose — GPA)', 'เลือดกำเดา / ไซนัสอักเสบเรื้อรัง']
      },
      fullBody: {
        habitus: 'PALPABLE PURPURA (LEGS / BUTTOCKS)',
        cues: ['ผื่นจ้ำเลือดนูนสีม่วงแดงหน้าแข้ง/ก้น', 'ข้อเท้าบวม']
      },
      labs: [
        { name: 'c-ANCA (PR3) / p-ANCA (MPO)', role: 'initial', note: 'GPA = PR3 · MPA/EGPA = MPO' },
        { name: 'CBC (Eosinophils > 10% ใน EGPA)', role: 'initial', note: 'ร่วมกับหอบหืด' },
        { name: 'UA (Dysmorphic RBC / Casts)', role: 'initial', note: 'คัดกรอง RPGN' },
        { name: 'Skin Biopsy (IgA ใน HSP)', role: 'confirm', note: 'Leukocytoclastic vasculitis + IgA' }
      ],
      cutpoints: [
        {
          id: 'msk-anca-eos',
          label: 'ANCA Profile & Eosinophil Cutpoint',
          displayValue: 'PR3 (GPA) · MPO (MPA/EGPA) · Eos > 10% (EGPA)',
          zones: [
            { type: 'abnormal', pct: 34, text: 'c-ANCA (GPA)' },
            { type: 'warn', pct: 33, text: 'p-ANCA (MPA/EGPA)' },
            { type: 'normal', pct: 33, text: 'IgA (HSP)' }
          ],
          markerPct: 50,
          markerText: 'PR3 vs MPO',
          note: 'GPA = หูคอจมูก (Saddle nose) + ปอด (Cavitary) + ไต (RPGN) · HSP = เด็ก + Purpura ขา/ก้น + ปวดท้อง/ข้อ'
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b5', flowId: 'sle' },
        startLabel: 'Palpable Purpura + ไต / ปอด / ไซนัสอักเสบ',
        branches: [
          { cond: 'ไซนัส/สันจมูกยุบ + ปอด + ไต + c-ANCA (PR3) +', dx: 'GPA (Wegener\'s)', sub: 'Steroid + Rituximab / Cyclophosphamide' },
          { cond: 'หอบหืด + Eosinophils > 10% + p-ANCA (MPO) +', dx: 'EGPA (Churg-Strauss)', sub: 'Mononeuritis multiplex' },
          { cond: 'เด็ก + Purpura ขา/ก้น + ปวดท้อง/ข้อ + IgA', dx: 'IgA Vasculitis (HSP)', sub: 'มักหายเอง (Supportive) · ติดตาม UA' }
        ]
      }
    },

    /* ===== M4: Metabolic Bone Diseases ===== */
    {
      id: 'msk-osteo',
      artKey: 'osteo',
      group: 'M4',
      code: 'M4.1',
      idNum: 'NLE-B5-006A',
      title: 'Osteoporosis & Fragility Fracture',
      thTitle: 'โรคกระดูกพรุน',
      chapterId: 'b5',
      systemLabel: 'B5 กระดูกและข้อ · M4 Metabolic Bone',
      box: 6,
      accent: '#eab308',
      glowColor: '#facc15',
      activeOrgans: ['spine'],
      symptomTags: ['back'],
      searchTerms: 'osteoporosis osteopenia dexa t-score -2.5 -1.0 z-score -2.0 frax 20 3 dowager hump kyphosis height loss 4 cm bisphosphonate alendronate',
      portrait: {
        cues: ['หญิงสูงอายุวัยหมดประจำเดือน ใบหน้าผอมบาง']
      },
      fullBody: {
        habitus: 'ELDERLY FEMALE · HEIGHT LOSS > 4 CM + KYPHOSIS',
        cues: ['ตัวเตี้ยลงชัดเจนบนสเกลส่วนสูง (> 4 cm)', 'หลังค่อมโค้งเด่น (Dowager\'s hump)']
      },
      labs: [
        { name: 'DEXA Scan (T-score / Z-score)', role: 'initial', note: 'หญิง ≥ 65 ปี · ชาย ≥ 70 ปี' },
        { name: 'FRAX 10-yr Risk', role: 'initial', note: 'Major ≥ 20% หรือ Hip ≥ 3%' },
        { name: 'Ca, PO₄, Vit D, PTH, TSH', role: 'exclude', note: 'ตัด Secondary osteoporosis' }
      ],
      cutpoints: [
        {
          id: 'msk-osteo-tscore',
          label: 'DEXA T-score Cutpoints (WHO)',
          displayValue: '≤ −2.5 Osteoporosis · −1.0 ถึง −2.5 Osteopenia',
          zones: [
            { type: 'abnormal', pct: 36, text: '≤ −2.5 พรุน' },
            { type: 'warn', pct: 30, text: '−1.0 ถึง −2.5 บาง' },
            { type: 'normal', pct: 34, text: '≥ −1.0 ปกติ' }
          ],
          markerPct: 36,
          markerText: '−2.5',
          note: 'อายุน้อย < 50 ปีใช้ Z-score ≤ −2.0 · Bisphosphonate: กินท้องว่าง น้ำเปล่า นั่ง/ยืนตรง 30 นาที (กันหลอดอาหารอักเสบ)',
          sourceRef: { ch: 'b5', matchName: 'Osteoporosis (T-score)' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b5', flowId: 'jointpain' },
        startLabel: 'คัดกรองหญิง ≥ 65 ปี / ชาย ≥ 70 ปี / กระดูกหักเปราะ → DEXA',
        branches: [
          { cond: 'T-score ≤ −2.5 หรือมี Fragility fracture', dx: 'Osteoporosis', sub: '1st-line: Bisphosphonate (Alendronate) + Ca/Vit D' },
          { cond: 'Osteopenia (−1.0 ถึง −2.5) + FRAX Major ≥ 20% / Hip ≥ 3%', dx: 'เริ่มยารักษากระดูกพรุนเช่นกัน', sub: 'ลดความเสี่ยงกระดูกสะโพก/สันหลังหัก' }
        ]
      }
    },

    {
      id: 'msk-rickets',
      artKey: 'rickets',
      group: 'M4',
      code: 'M4.2',
      idNum: 'NLE-B5-006B',
      title: 'Osteomalacia / Rickets & Paget Disease',
      thTitle: 'กระดูกอ่อน (ขาดวิตามินดี) / โรคพาเจ็ต',
      chapterId: 'b5',
      systemLabel: 'B5 กระดูกและข้อ · M4 Metabolic Bone',
      box: 6,
      accent: '#14b8a6',
      glowColor: '#2dd4bf',
      activeOrgans: [],
      symptomTags: ['back'],
      searchTerms: 'osteomalacia rickets paget vitamin d 20 30 frontal bossing bowed legs genu varum rachitic rosary isolated alp pth calcium phosphate',
      portrait: {
        cues: ['หน้าผากนูนใหญ่ / ศีรษะโต (Frontal bossing / Paget skull)']
      },
      fullBody: {
        habitus: 'BOWED LEGS (GENU VARUM) + RACHITIC ROSARY',
        cues: ['ขาโก่งชัดเจน 2 ข้าง', 'ตุ่มซี่โครงลูกประคำ (Rachitic rosary)']
      },
      labs: [
        { name: '25(OH) Vitamin D (< 20)', role: 'initial', note: 'Deficiency < 20 · Insufficiency 20–30' },
        { name: 'Ca²⁺, PO₄, PTH', role: 'initial', note: 'ต่ำใน Osteomalacia vs ปกติใน Paget' },
        { name: 'Serum ALP', role: 'confirm', note: 'Isolated ↑↑ ALP เด่นมากใน Paget' }
      ],
      cutpoints: [
        {
          id: 'msk-vitd',
          label: '25(OH) Vitamin D Cutpoints',
          displayValue: '< 20 Deficiency · 20–30 Insufficiency',
          zones: [
            { type: 'abnormal', pct: 36, text: '< 20 ขาด (Rickets)' },
            { type: 'warn', pct: 28, text: '20–30 พร่อง' },
            { type: 'normal', pct: 36, text: '≥ 30 ปกติ' }
          ],
          markerPct: 36,
          markerText: '20 ng/mL',
          note: 'Osteomalacia/Rickets: Ca ↓ PO₄ ↓ PTH ↑ ALP ↑ · Paget: Ca/PO₄ ปกติ แต่ Isolated ↑↑ ALP + หมวกคับ/หูตึง'
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b5', flowId: 'jointpain' },
        startLabel: 'ALP สูง + กระดูกโก่ง/กะโหลกโต → ดู Ca & PO₄',
        branches: [
          { cond: 'Ca ↓ · PO₄ ↓ · PTH ↑ · Vit D < 20', dx: 'Osteomalacia / Rickets', sub: 'เสริม Vitamin D + Calcium' },
          { cond: 'Ca ปกติ · PO₄ ปกติ · Isolated ↑↑ ALP', dx: 'Paget Disease of Bone', sub: 'Osteoclast ทำงานเกิน → Tx Bisphosphonate' }
        ]
      }
    },

    /* ===== M5: Orthopedic Emergencies, Spine & Severe MSK Infections ===== */
    {
      id: 'msk-compartment',
      artKey: 'compartment',
      group: 'M5',
      code: 'M5.1',
      idNum: 'NLE-B5-021',
      title: 'Acute Compartment Syndrome',
      thTitle: 'ความดันในช่องกล้ามเนื้อสูงเฉียบพลัน',
      chapterId: 'b5',
      systemLabel: 'B5 กระดูกและข้อ · M5 Ortho Emergency',
      box: 21,
      accent: '#dc2626',
      glowColor: '#f87171',
      activeOrgans: [],
      symptomTags: ['joint'],
      searchTerms: 'compartment syndrome delta p 30 fasciotomy 6 hr 6ps pain passive stretch out of proportion tibia fracture swollen calf',
      portrait: {
        cues: ['สีหน้าเจ็บปวดรุนแรงเกินบาดแผล (Pain out of proportion)', 'เหงื่อซึมตึงเครียด']
      },
      fullBody: {
        habitus: 'TENSE SHINY SWOLLEN CALF + PALE FOOT',
        cues: ['หน้าแข้งข้างหนึ่งบวมตึงเงาแข็งเป่ง', 'ปลายเท้าซีดเย็น (6Ps)']
      },
      labs: [
        { name: 'Compartment Pressure (ΔP ≤ 30)', role: 'initial', note: 'DBP − Compartment P ≤ 30 mmHg' },
        { name: '6Ps Clinical Exam', role: 'initial', note: 'Pain on passive stretch มาเร็วสุด!' },
        { name: 'CK / Urine Myoglobin', role: 'confirm', note: 'เฝ้าระวัง Rhabdomyolysis' }
      ],
      cutpoints: [
        {
          id: 'msk-comp-dp',
          label: 'Delta P (DBP − Compartment Pressure) & Window',
          displayValue: 'ΔP ≤ 30 mmHg (Abs > 30) · Fasciotomy < 6 ชม.',
          zones: [
            { type: 'abnormal', pct: 44, text: '≤ 30 mmHg (ผ่าด่วน!)' },
            { type: 'normal', pct: 56, text: '> 30 mmHg' }
          ],
          markerPct: 44,
          markerText: 'ΔP ≤ 30',
          note: 'อย่ารอ Pulselessness (มาช้าเกินไป!) · รีบตัดเฝือก/ผ้าพันออก วางขาระดับหัวใจ และส่งผ่า Fasciotomy < 6 ชม.',
          sourceRef: { ch: 'b5', matchName: 'Compartment syndrome: ΔP' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b5', flowId: 'jointpain' },
        startLabel: 'กระดูกหักหน้าแข้ง (Tibia) + ปวดมากเกินเหตุ',
        branches: [
          { cond: 'Pain on passive stretch + น่องแข็งตึง + ΔP ≤ 30 mmHg', dx: 'Acute Compartment Syndrome', sub: 'ตัดเฝือก + Emergent Fasciotomy < 6 ชม.' }
        ]
      }
    },

    {
      id: 'msk-hnp',
      artKey: 'hnp',
      group: 'M5',
      code: 'M5.2',
      idNum: 'NLE-B5-014',
      title: 'Low Back Pain Red Flags & Lumbar HNP',
      thTitle: 'หมอนรองกระดูกทับเส้นประสาท / ปวดหลัง',
      chapterId: 'b5',
      systemLabel: 'B5 กระดูกและข้อ · M5 Spine',
      box: 14,
      accent: '#f97316',
      glowColor: '#fb923c',
      activeOrgans: ['spine'],
      symptomTags: ['back', 'weakness'],
      searchTerms: 'hnp lumbar radiculopathy sciatica foot drop l4 l5 s1 slr 30 70 red flags cauda equina pvr 100 200 mri disc herniation',
      portrait: {
        cues: ['สีหน้าบิดเบี้ยวเจ็บปวดหลังร้าวลงขา']
      },
      fullBody: {
        habitus: 'SCIATICA LINE + FOOT DROP (L5)',
        cues: ['แนวปวดร้าวสีแดง-ส้มจากสะโพกลงขา', 'ปลายเท้าตก (Foot drop — L5)']
      },
      labs: [
        { name: 'SLR Test (บวกที่ 30–70°)', role: 'initial', note: 'ประเมิน Sciatic root tension' },
        { name: 'L4 / L5 / S1 Neuro Exam', role: 'initial', note: 'Myotome · Dermatome · Reflex' },
        { name: 'PVR (> 100–200 mL) & MRI', role: 'confirm', note: 'ทำด่วนเมื่อมี Red flags / Cauda' }
      ],
      cutpoints: [
        {
          id: 'msk-hnp-slr',
          label: 'Straight Leg Raise (SLR) & Cauda PVR',
          displayValue: 'SLR + (30–70°) · Red Flag / PVR > 100–200 → MRI',
          zones: [
            { type: 'normal', pct: 48, text: 'SLR + 30–70° (HNP)' },
            { type: 'abnormal', pct: 52, text: 'Red Flag / PVR > 100 → MRI ด่วน' }
          ],
          markerPct: 48,
          markerText: '30–70°',
          note: 'L4: Knee jerk ↓ · L5: Foot drop (EHL/Dorsiflex) ไม่มี reflex · S1: Ankle jerk ↓ Plantarflex'
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b5', flowId: 'disc' },
        startLabel: 'ปวดหลังร้าวลงขา → แยกราก L4 / L5 / S1 (B5·14)',
        branches: [
          { cond: 'L3–L4 (กดราก L4)', dx: 'Quadriceps อ่อนแรง + Knee jerk ↓', sub: 'ชาหน้าแข้งด้านใน' },
          { cond: 'L4–L5 (กดราก L5)', dx: 'Foot drop / EHL อ่อนแรง (ไม่มี reflex)', sub: 'ชาหลังเท้า' },
          { cond: 'L5–S1 (กดราก S1)', dx: 'Plantarflexion อ่อนแรง + Ankle jerk ↓', sub: 'ชาขอบเท้าด้านนอก' }
        ]
      }
    },

    {
      id: 'msk-necfasc',
      artKey: 'necfasc',
      group: 'M5',
      code: 'M5.3',
      idNum: 'NLE-B5-021N',
      title: 'Necrotizing Fasciitis & Osteomyelitis',
      thTitle: 'แบคทีเรียกินเนื้อ / กระดูกอักเสบติดเชื้อ',
      chapterId: 'b5',
      systemLabel: 'B5 กระดูกและข้อ · M5 Severe Infection',
      box: 21,
      accent: '#991b1b',
      glowColor: '#ef4444',
      activeOrgans: [],
      symptomTags: ['rash'],
      searchTerms: 'necrotizing fasciitis osteomyelitis lrinec 6 8 hemorrhagic bullae crepitus probe to bone mri debridement clindamycin',
      portrait: {
        cues: ['สีหน้าซีดอ่อนเพลีย ป่วยหนัก ไข้สูง (Toxic / Septic)']
      },
      fullBody: {
        habitus: 'HEMORRHAGIC BULLAE / DEEP FOOT ULCER',
        cues: ['ผื่นแดงคล้ำม่วงลามเร็ว + ตุ่มพองเลือด', 'แผลลึกถึงกระดูก (OM)']
      },
      labs: [
        { name: 'LRINEC Score (≥ 6 / ≥ 8)', role: 'initial', note: 'CRP, WBC, Hb, Na, Cr, Glucose' },
        { name: 'Probe-to-Bone Test (OM)', role: 'initial', note: 'เจอกระดูก = สงสัย Osteomyelitis สูงมาก' },
        { name: 'MRI (ไวสุดใน OM) / Culture', role: 'confirm', note: 'ห้ามรอ Imaging ใน Necrotizing Fasciitis!' }
      ],
      cutpoints: [
        {
          id: 'msk-lrinec',
          label: 'LRINEC Score (Necrotizing Fasciitis)',
          displayValue: '≥ 6 สงสัย · ≥ 8 เสี่ยงสูงมาก → ผ่าตัดด่วน!',
          zones: [
            { type: 'normal', pct: 44, text: '< 6 เสี่ยงต่ำ' },
            { type: 'warn', pct: 26, text: '6–7 สงสัย' },
            { type: 'abnormal', pct: 30, text: '≥ 8 ผ่าด่วน!' }
          ],
          markerPct: 44,
          markerText: '≥ 6 / ≥ 8',
          note: 'Necrotizing Fasciitis: ผ่า Debridement ฉุกเฉิน + Broad ATB + Clindamycin (กด toxin) · OM: MRI ไวสุด + Bone biopsy'
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b5', flowId: 'septic' },
        startLabel: 'ผื่นแดงลามเร็วปวดมาก / แผลเท้าลึกเรื้อรัง',
        branches: [
          { cond: 'Hemorrhagic bullae + Crepitus + LRINEC ≥ 6 + Toxic', dx: 'Necrotizing Fasciitis', sub: 'Emergent Surgical Debridement + Broad ATB + Clindamycin' },
          { cond: 'แผลเท้าเบาหวาน + Probe-to-bone (+) + ESR สูง', dx: 'Osteomyelitis', sub: 'MRI (Most sensitive) + Bone biopsy/culture' }
        ]
      }
    }
  ];

  window.DOCTOR_MODE_MSK_CARDS = MSK_CARDS;
})();
