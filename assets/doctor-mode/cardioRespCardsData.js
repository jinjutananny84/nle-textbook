/* Doctor Mode — Part 3: Cardiovascular & Respiratory (C1, R1) 12 Patient Cards.
   Cardio cards link to B7 (data/b7-numbers.json, data/b7-flows.json); respiratory cards link to
   B6 (data/b6-*.json) and kt-rs where a matching number exists. Numbers the web does not have yet
   live on the card with sourceRef: null.
   Registers itself through window.DOCTOR_MODE_PARTS (shared plumbing for Parts 2–5). */
(function () {
  'use strict';

  const CARDS = [
    /* ===== C1: Cardiovascular ===== */
    {
      id: 'cv-htn', artKey: 'htn', group: 'C1', code: 'C1.1', idNum: 'NLE-B7-026',
      title: 'Hypertension & Hypertensive Emergency', thTitle: 'ความดันโลหิตสูง / ภาวะความดันวิกฤต',
      chapterId: 'b7', box: 26, systemLabel: 'B7 ระบบหัวใจ · C1 Hypertension',
      accent: '#dc2626', glowColor: '#f87171', activeOrgans: ['heart', 'kidneys'], symptomTags: ['headache', 'obesity'],
      searchTerms: 'hypertension ht 140/90 130/80 crisis 180/120 urgency emergency hmod lvh papilledema retinopathy aki secondary hypertension',
      portrait: { cues: ['หน้าแดงตึง (Flushed tense face)', 'ปวดท้ายทอย (Occipital headache)', 'ตาพร่ามัว (Blurred vision)'] },
      fullBody: {
        habitus: 'STOCKY · METABOLIC RISK',
        cues: ['รูปร่างท้วม', 'หัวใจเรืองแสง (LVH)', 'ไตเรืองแสง (Hypertensive nephropathy)']
      },
      labs: [
        { name: 'วัด BP ซ้ำ ≥ 2 ครั้ง / HBPM / ABPM', role: 'initial', note: 'ยืนยันก่อนวินิจฉัย · แยก white-coat' },
        { name: 'Cr · eGFR · K⁺ · UA', role: 'initial', note: 'ดู HMOD ที่ไต · K ต่ำ → คิด aldosteronism' },
        { name: 'EKG · CXR · Fundoscopy', role: 'initial', note: 'LVH · Papilledema / flame hemorrhage' },
        { name: 'Troponin · CT brain (ตามอาการ)', role: 'confirm', note: 'หา acute organ damage = Emergency' }
      ],
      cutpoints: [
        {
          id: 'cv-ht-def', label: 'นิยาม Hypertension (ไทย/ESC)', displayValue: '≥ 140/90 mmHg',
          zones: [{ type: 'normal', pct: 35, text: '< 130/80' }, { type: 'warn', pct: 25, text: '130–139/80–89' }, { type: 'abnormal', pct: 40, text: '≥ 140/90 HT' }],
          markerPct: 60, markerText: '140/90',
          note: 'ACC/AHA ใช้ ≥ 130/80 = Stage 1 · ไทย/ESC ใช้ ≥ 140/90', sourceRef: { ch: 'b7', matchName: 'นิยาม HT' }
        },
        {
          id: 'cv-ht-crisis', label: 'Hypertensive crisis', displayValue: '≥ 180/120 mmHg',
          zones: [{ type: 'normal', pct: 30, text: '< 140/90' }, { type: 'warn', pct: 35, text: '140–179/90–119' }, { type: 'abnormal', pct: 35, text: '≥ 180/120 Crisis' }],
          markerPct: 65, markerText: '180/120',
          note: 'ไม่มี organ damage = Urgency (ลดด้วยยากินใน 24–48 ชม.) · มี organ damage = Emergency (IV ลด MAP ≤ 25% ใน 1 ชม.)', sourceRef: null
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b7', flowId: 'sechtn' },
        startLabel: 'BP ≥ 180/120 → มี acute organ damage ไหม?',
        branches: [
          { cond: 'มี encephalopathy · stroke · ACS · pulmonary edema · AKI · aortic dissection', dx: 'Hypertensive emergency', sub: 'ICU + IV nicardipine/labetalol · ลด MAP ≤ 25% ชม.แรก (dissection ลด SBP < 120 ใน 20 นาที)' },
          { cond: 'ไม่มี organ damage เฉียบพลัน', dx: 'Hypertensive urgency', sub: 'ยากิน ลดช้า ๆ ใน 24–48 ชม. นัดติดตาม' },
          { cond: 'อายุน้อย / ดื้อยา ≥ 3 ตัว / K ต่ำ / bruit ที่ท้อง', dx: 'Secondary hypertension', sub: 'Renovascular · Primary aldosteronism · Pheo · Cushing' }
        ]
      }
    },
    {
      id: 'cv-acs', artKey: 'acs', group: 'C1', code: 'C1.2', idNum: 'NLE-B7-018',
      title: 'Acute Coronary Syndrome (STEMI / NSTEMI)', thTitle: 'กล้ามเนื้อหัวใจขาดเลือดเฉียบพลัน',
      chapterId: 'b7', box: 18, systemLabel: 'B7 ระบบหัวใจ · C1 Chest pain',
      accent: '#b91c1c', glowColor: '#ef4444', activeOrgans: ['heart'], symptomTags: ['chestpain'],
      searchTerms: 'acs stemi nstemi unstable angina st elevation v2 v3 troponin 99th percentile door to balloon 90 door to needle 30 pci 120 timi grace levine sign',
      portrait: { cues: ['หน้าซีด เหงื่อกาฬแตก (Diaphoresis)', 'สีหน้าเจ็บปวด ตื่นตระหนก'] },
      fullBody: {
        habitus: 'STOCKY · LEVINE SIGN',
        cues: ['กำมือทาบกลางอก (Levine sign)', 'หัวใจเรืองแสงมีบริเวณกล้ามเนื้อตาย (Infarct)']
      },
      labs: [
        { name: '12-lead EKG ภายใน 10 นาที', role: 'initial', note: 'ST↑ → STEMI · ไม่มี ST↑ → ดู troponin' },
        { name: 'hs-Troponin (0/1–3 ชม.)', role: 'initial', note: '> 99th percentile URL + ขึ้น/ลง = MI' },
        { name: 'Reperfusion', role: 'confirm', note: 'Door-to-balloon < 90 นาที · Door-to-needle < 30 นาที' },
        { name: 'TIMI / GRACE score', role: 'confirm', note: 'แบ่งความเสี่ยง NSTE-ACS → เลือก invasive timing' }
      ],
      cutpoints: [
        {
          id: 'cv-st-elev', label: 'ST elevation (STEMI) — 2 contiguous leads', displayValue: 'ทั่วไป ≥ 1 mm · V2–V3 ตามเพศ/อายุ',
          zones: [{ type: 'normal', pct: 40, text: '< 1 mm' }, { type: 'abnormal', pct: 60, text: '≥ 1 mm (V2–V3 ดูเกณฑ์)' }],
          markerPct: 40, markerText: '1 mm',
          note: 'V2–V3: ชาย ≥ 40 ปี ≥ 2 mm · ชาย < 40 ปี ≥ 2.5 mm · หญิง ≥ 1.5 mm · New LBBB/posterior MI ถือเป็น STEMI equivalent', sourceRef: null
        },
        {
          id: 'cv-trop', label: 'hs-Troponin (MI)', displayValue: '> 99th percentile URL',
          zones: [{ type: 'normal', pct: 50, text: '≤ 99th pct' }, { type: 'abnormal', pct: 50, text: '> 99th + rise/fall' }],
          markerPct: 50, markerText: '99th',
          note: 'เริ่มขึ้น 2–4 ชม. (hs ~1 ชม.) · peak 24–48 ชม. · อยู่ 7–10 วัน', sourceRef: { ch: 'b7', matchName: 'Troponin เริ่มขึ้น' }
        },
        {
          id: 'cv-pci', label: 'Primary PCI (First medical contact → device)', displayValue: '≤ 120 นาที (ถ้าทำไม่ได้ → fibrinolysis)',
          zones: [{ type: 'normal', pct: 60, text: '≤ 120 min PCI' }, { type: 'abnormal', pct: 40, text: '> 120 min → lysis ใน 30 นาที' }],
          markerPct: 60, markerText: '120',
          note: 'โรงพยาบาลที่ทำ PCI ได้: door-to-balloon < 90 นาที · ให้ยาละลายลิ่มเลือด door-to-needle < 30 นาที', sourceRef: { ch: 'b7', matchName: 'Primary PCI' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b7', flowId: 'acs' },
        altFlowRef: { ch: 'b7', flowId: 'stelev' },
        startLabel: 'เจ็บแน่นอก > 20 นาที → EKG ใน 10 นาที',
        branches: [
          { cond: 'ST↑ ใน 2 lead ติดกัน / new LBBB', dx: 'STEMI', sub: 'Primary PCI ≤ 120 นาที หรือ fibrinolysis ≤ 30 นาที' },
          { cond: 'ไม่มี ST↑ · Troponin > 99th + rise/fall', dx: 'NSTEMI', sub: 'DAPT + anticoagulant · invasive ตาม GRACE' },
          { cond: 'ไม่มี ST↑ · Troponin ปกติ · เจ็บขณะพัก', dx: 'Unstable angina', sub: 'รักษาแบบ NSTE-ACS' },
          { cond: 'ST↑ ทุก lead · PR depression · เจ็บดีขึ้นเมื่อโน้มตัว', dx: 'Acute pericarditis', sub: 'NSAID + colchicine' }
        ]
      }
    },
    {
      id: 'cv-hf', artKey: 'hf', group: 'C1', code: 'C1.3', idNum: 'NLE-B7-021',
      title: 'Heart Failure (HFrEF vs HFpEF) & Pulmonary Edema', thTitle: 'หัวใจล้มเหลว / น้ำท่วมปอด',
      chapterId: 'b7', box: 21, systemLabel: 'B7 ระบบหัวใจ · C1 Heart failure',
      accent: '#e11d48', glowColor: '#60a5fa', activeOrgans: ['heart', 'lungs'], symptomTags: ['dyspnea', 'edema'],
      searchTerms: 'heart failure hfref hfmref hfpef ef 40 50 bnp 100 nt-probnp 300 jvd pitting edema kerley b bat wing pulmonary edema orthopnea pnd',
      portrait: { cues: ['หอบเหนื่อย อ้าปากหายใจ', 'เส้นเลือดดำที่คอโป่ง (JVD)'] },
      fullBody: {
        habitus: 'CONGESTED · BILATERAL PITTING EDEMA',
        cues: ['ขา/ข้อเท้าบวมกดบุ๋มทั้งสองข้าง', 'ท้องมานเล็กน้อย (Ascites)', 'ปอดมีน้ำ + หัวใจโต']
      },
      labs: [
        { name: 'BNP / NT-proBNP', role: 'initial', note: 'ปกติ → แทบตัด HF ออกได้' },
        { name: 'CXR', role: 'initial', note: 'Cardiomegaly · Kerley B · Bat-wing · Effusion' },
        { name: 'Echocardiogram (LVEF)', role: 'confirm', note: 'แบ่ง HFrEF / HFmrEF / HFpEF' },
        { name: 'EKG · Troponin · Cr/Electrolyte · TSH', role: 'confirm', note: 'หาสาเหตุ/ตัวกระตุ้น' }
      ],
      cutpoints: [
        {
          id: 'cv-bnp', label: 'Natriuretic peptide (Acute HF)', displayValue: 'BNP > 100 · NT-proBNP > 300 pg/mL',
          zones: [{ type: 'normal', pct: 45, text: 'BNP < 100 ตัด HF' }, { type: 'abnormal', pct: 55, text: '> 100 / > 300 คิด HF' }],
          markerPct: 45, markerText: '100',
          note: 'Chronic (non-acute): BNP > 35 · NT-proBNP > 125 · ต่ำลวงในคนอ้วน · สูงใน CKD/AF/อายุมาก', sourceRef: null
        },
        {
          id: 'cv-lvef', label: 'LVEF แบ่งชนิด HF', displayValue: '≤ 40 HFrEF · 41–49 HFmrEF · ≥ 50 HFpEF',
          zones: [{ type: 'abnormal', pct: 40, text: '≤ 40% HFrEF' }, { type: 'warn', pct: 15, text: '41–49%' }, { type: 'normal', pct: 45, text: '≥ 50% HFpEF' }],
          markerPct: 40, markerText: '40%',
          note: 'HFrEF ได้ประโยชน์จากยา 4 เสา: ARNI/ACEI · β-blocker · MRA · SGLT2i', sourceRef: { ch: 'b7', matchName: 'HFrEF' }
        }
      ],
      diagnosisTree: {
        startLabel: 'หอบเหนื่อย + บวม + JVD → BNP แล้ว Echo',
        branches: [
          { cond: 'LVEF ≤ 40%', dx: 'HFrEF (Systolic HF)', sub: 'ARNI/ACEI + BB + MRA + SGLT2i' },
          { cond: 'LVEF 41–49%', dx: 'HFmrEF', sub: 'พิจารณายาแบบ HFrEF' },
          { cond: 'LVEF ≥ 50% + diastolic dysfunction · คนสูงอายุ HT', dx: 'HFpEF (Diastolic HF)', sub: 'Diuretic + SGLT2i + คุม BP/AF' },
          { cond: 'Bat-wing + หอบนอนราบไม่ได้ + crepitation ทั้งสองข้าง', dx: 'Acute cardiogenic pulmonary edema', sub: 'นั่ง + O₂ + IV furosemide + nitrate' }
        ]
      }
    },
    {
      id: 'cv-af', artKey: 'af', group: 'C1', code: 'C1.4', idNum: 'NLE-B7-013',
      title: 'Atrial Fibrillation (AF)', thTitle: 'หัวใจห้องบนเต้นสั่นพลิ้ว',
      chapterId: 'b7', box: 13, systemLabel: 'B7 ระบบหัวใจ · C1 Arrhythmia',
      accent: '#f43f5e', glowColor: '#fb7185', activeOrgans: ['heart'], symptomTags: ['chestpain'],
      searchTerms: 'atrial fibrillation af irregularly irregular no p wave cha2ds2-vasc 2 3 has-bled 3 anticoagulation doac warfarin rate control tsh',
      portrait: { cues: ['สีหน้ากังวล ใจสั่น', 'หน้าซีดเล็กน้อย', 'หัวใจเต้นไม่สม่ำเสมอ'] },
      fullBody: {
        habitus: 'NORMAL BUILD (± ANKLE EDEMA IF HF)',
        cues: ['หัวใจห้องบนสั่นพลิ้ว', 'ลิ่มเลือดใน left atrial appendage', 'ข้อเท้าบวมเล็กน้อยถ้ามี HF ร่วม']
      },
      labs: [
        { name: '12-lead EKG', role: 'initial', note: 'Irregularly irregular · ไม่มี P wave · QRS แคบ' },
        { name: 'TSH · Electrolyte · Cr', role: 'initial', note: 'หาสาเหตุ (thyrotoxicosis) + ปรับยา' },
        { name: 'Echocardiogram', role: 'confirm', note: 'Valvular AF (MS) · LA size · EF' },
        { name: 'CHA₂DS₂-VASc · HAS-BLED', role: 'confirm', note: 'ตัดสินใจให้ยาต้านการแข็งตัวของเลือด' }
      ],
      cutpoints: [
        {
          id: 'cv-chads', label: 'CHA₂DS₂-VASc → Anticoagulate', displayValue: '≥ 2 ชาย · ≥ 3 หญิง',
          zones: [{ type: 'normal', pct: 30, text: '0 ชาย / 1 หญิง' }, { type: 'warn', pct: 25, text: '1 ชาย / 2 หญิง พิจารณา' }, { type: 'abnormal', pct: 45, text: '≥ 2 ชาย / ≥ 3 หญิง ให้ OAC' }],
          markerPct: 55, markerText: '2/3',
          note: 'C-HF · H-HT · A₂-อายุ ≥ 75 (2) · D-DM · S₂-Stroke/TIA (2) · V-Vascular · A-65–74 · Sc-หญิง · Valvular AF (MS/mechanical valve) ใช้ warfarin', sourceRef: null
        },
        {
          id: 'cv-hasbled', label: 'HAS-BLED (Bleeding risk)', displayValue: '≥ 3 = เสี่ยงเลือดออกสูง',
          zones: [{ type: 'normal', pct: 55, text: '0–2' }, { type: 'abnormal', pct: 45, text: '≥ 3 ระวัง' }],
          markerPct: 55, markerText: '3',
          note: 'HAS-BLED สูงไม่ใช่ข้อห้ามให้ยา → แก้ปัจจัยที่แก้ได้ + ติดตามใกล้ชิด', sourceRef: null
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b7', flowId: 'tachy' },
        startLabel: 'ใจสั่น + EKG irregularly irregular ไม่มี P wave',
        branches: [
          { cond: 'Hemodynamic unstable (BP ตก · ช็อก · เจ็บอก)', dx: 'Unstable AF', sub: 'Synchronized cardioversion ทันที' },
          { cond: 'Stable · ไม่ทราบเวลาเริ่ม / > 48 ชม.', dx: 'AF — rate control + anticoagulate', sub: 'BB / non-DHP CCB · OAC ≥ 3 สัปดาห์ก่อน cardioversion' },
          { cond: 'Sawtooth flutter wave · rate ~150 สม่ำเสมอ', dx: 'Atrial flutter', sub: 'Anticoagulate เหมือน AF' },
          { cond: 'น้ำหนักลด มือสั่น TSH ต่ำ', dx: 'Thyrotoxic AF', sub: 'BB + รักษาไทรอยด์' }
        ]
      }
    },
    {
      id: 'cv-lipid', artKey: 'lipid', group: 'C1', code: 'C1.5', idNum: 'NLE-B7-017',
      title: 'Dyslipidemia & Metabolic Syndrome', thTitle: 'ไขมันในเลือดผิดปกติ / กลุ่มอาการเมตาบอลิก',
      chapterId: 'b7', box: 17, systemLabel: 'B7 ระบบหัวใจ · C1 Atherosclerosis',
      accent: '#ca8a04', glowColor: '#facc15', activeOrgans: ['liver'], symptomTags: ['obesity'],
      searchTerms: 'dyslipidemia ldl 55 70 100 190 tg 150 500 1000 hdl 40 50 metabolic syndrome waist 90 80 xanthelasma arcus tendon xanthoma familial hypercholesterolemia statin friedewald ascvd',
      portrait: { cues: ['ปื้นไขมันเหลืองที่หัวตา (Xanthelasma)', 'วงแหวนขาวเทารอบกระจกตา (Arcus)'] },
      fullBody: {
        habitus: 'CENTRAL OBESITY',
        cues: ['อ้วนลงพุง', 'ก้อนไขมันที่เอ็นร้อยหวาย (Tendon xanthoma)', 'ตับเรืองแสงเหลือง (Fatty liver)']
      },
      labs: [
        { name: 'Lipid profile (TC · LDL · HDL · TG)', role: 'initial', note: 'LDL คำนวณ Friedewald ใช้ไม่ได้เมื่อ TG ≥ 400' },
        { name: 'FPG / HbA1c · รอบเอว · BP', role: 'initial', note: 'นับเกณฑ์ Metabolic syndrome' },
        { name: '10-yr ASCVD risk (Thai CV risk)', role: 'confirm', note: 'กำหนดเป้า LDL' },
        { name: 'TSH · LFT · UA', role: 'confirm', note: 'หา secondary dyslipidemia + baseline ก่อน statin' }
      ],
      cutpoints: [
        {
          id: 'cv-ldl', label: 'LDL-C target ตามความเสี่ยง', displayValue: '< 55 · < 70 · < 100 · ≥ 190 = FH',
          zones: [{ type: 'normal', pct: 25, text: '< 55 very high' }, { type: 'normal', pct: 20, text: '< 70 high' }, { type: 'warn', pct: 25, text: '< 100 moderate' }, { type: 'abnormal', pct: 30, text: '≥ 190 statin ทันที' }],
          markerPct: 70, markerText: '190',
          note: 'LDL ≥ 190 + tendon xanthoma = คิด Familial hypercholesterolemia · LDL = TC − HDL − TG/5', sourceRef: { ch: 'b7', matchName: 'Friedewald LDL' }
        },
        {
          id: 'cv-tg', label: 'Triglyceride', displayValue: '≥ 150 สูง · ≥ 500 เริ่ม fibrate · > 1,000 pancreatitis',
          zones: [{ type: 'normal', pct: 30, text: '< 150' }, { type: 'warn', pct: 30, text: '150–499' }, { type: 'abnormal', pct: 40, text: '≥ 500–1,000 เสี่ยงตับอ่อนอักเสบ' }],
          markerPct: 60, markerText: '500',
          note: 'TG > 1,000 mg/dL เสี่ยง acute pancreatitis', sourceRef: { ch: 'b7', matchName: 'เริ่ม fibrate' }
        },
        {
          id: 'cv-mets', label: 'Metabolic syndrome (≥ 3 ใน 5)', displayValue: 'เอว ≥ 90 ช / ≥ 80 ญ · TG ≥ 150 · HDL < 40 ช / < 50 ญ · BP ≥ 130/85 · FPG ≥ 100',
          zones: [{ type: 'normal', pct: 50, text: '0–2 ข้อ' }, { type: 'abnormal', pct: 50, text: '≥ 3 ข้อ' }],
          markerPct: 50, markerText: '3',
          note: 'เกณฑ์รอบเอวของคนเอเชีย', sourceRef: null
        }
      ],
      diagnosisTree: {
        startLabel: 'Lipid profile ผิดปกติ → ดูตัวเด่น + clue ร่างกาย',
        branches: [
          { cond: 'LDL ≥ 190 · Tendon xanthoma · ญาติเป็น CAD อายุน้อย', dx: 'Familial hypercholesterolemia', sub: 'LDL receptor defect (AD) · High-intensity statin' },
          { cond: 'อ้วนลงพุง + TG สูง + HDL ต่ำ + BP/FPG สูง (≥ 3 ข้อ)', dx: 'Metabolic syndrome', sub: 'ปรับพฤติกรรม + คุมทุกปัจจัย' },
          { cond: 'TG > 1,000 · ปวดท้อง · eruptive xanthoma', dx: 'Severe hypertriglyceridemia', sub: 'Fibrate กัน pancreatitis' },
          { cond: 'ไขมันสูง + บวม/อ่อนเพลีย/TSH สูง', dx: 'Secondary dyslipidemia', sub: 'Hypothyroid · Nephrotic · ยา' }
        ]
      }
    },
    {
      id: 'cv-ie', artKey: 'ie', group: 'C1', code: 'C1.6', idNum: 'NLE-B7-025',
      title: 'Infective Endocarditis (IE)', thTitle: 'ลิ้นหัวใจติดเชื้อ',
      chapterId: 'b7', box: 25, systemLabel: 'B7 ระบบหัวใจ · C1 Infection',
      accent: '#be123c', glowColor: '#fda4af', activeOrgans: ['heart', 'spleen'], symptomTags: ['fever', 'rash'],
      searchTerms: 'infective endocarditis ie modified duke major minor hemoculture 3 sets echocardiogram vegetation osler janeway roth splinter s aureus strep viridans ivdu',
      portrait: { cues: ['หน้าซีด มีไข้', 'จุดเลือดออกที่เยื่อบุตา (Conjunctival petechiae)'] },
      fullBody: {
        habitus: 'FEBRILE · EMBOLIC SKIN SIGNS',
        cues: ['ตุ่มแดงม่วงกดเจ็บที่ปลายนิ้ว (Osler nodes)', 'จุดแดงราบไม่เจ็บที่ฝ่ามือ/ฝ่าเท้า (Janeway)', 'Vegetation บนลิ้นหัวใจ']
      },
      labs: [
        { name: 'Hemoculture ≥ 3 ชุด (ก่อนให้ยา)', role: 'initial', note: 'เจาะคนละตำแหน่ง ห่างกัน' },
        { name: 'TTE → TEE', role: 'initial', note: 'หา vegetation · abscess · TEE ไวกว่า' },
        { name: 'Modified Duke criteria', role: 'confirm', note: '2 Major / 1 Major + 3 Minor / 5 Minor' },
        { name: 'CBC · ESR/CRP · UA', role: 'confirm', note: 'Anemia · Hematuria (GN)' }
      ],
      cutpoints: [
        {
          id: 'cv-duke', label: 'Modified Duke criteria (Definite IE)', displayValue: '2 Major · 1 Major + 3 Minor · 5 Minor',
          zones: [{ type: 'normal', pct: 35, text: 'Rejected' }, { type: 'warn', pct: 30, text: 'Possible (1M+1m / 3m)' }, { type: 'abnormal', pct: 35, text: 'Definite' }],
          markerPct: 65, markerText: 'Definite',
          note: 'Major: blood culture typical organism ×2 · Echo vegetation/new regurgitation · Minor: predisposition, ไข้ ≥ 38°C, vascular (Janeway), immunologic (Osler, Roth, GN), culture ไม่เข้าเกณฑ์', sourceRef: null
        },
        {
          id: 'cv-hemoc', label: 'Blood culture ก่อนให้ยา', displayValue: '≥ 3 ชุด (อย่างน้อย ≥ 2)',
          zones: [{ type: 'warn', pct: 40, text: '1 ชุด ไม่พอ' }, { type: 'normal', pct: 60, text: '≥ 2–3 ชุด' }],
          markerPct: 40, markerText: '2–3',
          note: 'Typical: S. aureus · Viridans strep · Enterococcus · HACEK · IVDU = tricuspid + S. aureus', sourceRef: { ch: 'b7', matchName: 'Blood culture ก่อนให้ยา' }
        }
      ],
      diagnosisTree: {
        startLabel: 'ไข้ + murmur ใหม่ / IVDU / ลิ้นเทียม → H/C 3 ชุด + Echo',
        branches: [
          { cond: 'เฉียบพลัน · IVDU · tricuspid · septic emboli ปอด', dx: 'Acute IE — S. aureus', sub: 'Cloxacillin / Vancomycin (MRSA)' },
          { cond: 'กึ่งเฉียบพลัน · หลังทำฟัน · ลิ้นผิดปกติเดิม (RHD)', dx: 'Subacute IE — Viridans strep', sub: 'Penicillin G / Ceftriaxone' },
          { cond: 'มะเร็งลำไส้ใหญ่ / ผู้สูงอายุ', dx: 'Strep gallolyticus (bovis) IE', sub: 'ส่ง colonoscopy' },
          { cond: 'Culture ลบ · SLE · vegetation ปลอดเชื้อ', dx: 'Culture-negative / Libman-Sacks', sub: 'HACEK · Coxiella · Bartonella' }
        ]
      }
    },

    /* ===== R1: Respiratory ===== */
    {
      id: 'rs-asthma', artKey: 'asthma', group: 'R1', code: 'R1.1', idNum: 'NLE-B6-016',
      title: 'Asthma', thTitle: 'โรคหืด',
      chapterId: 'b6', box: 16, systemLabel: 'B6 ระบบหายใจ · R1 Obstructive',
      accent: '#0284c7', glowColor: '#38bdf8', activeOrgans: ['lungs'], symptomTags: ['dyspnea'],
      searchTerms: 'asthma fev1/fvc 0.7 0.75 reversibility 12% 200 ml pefr variability gina step ics formoterol wheeze allergic shiners atopy',
      portrait: { cues: ['หอบเหนื่อย หายใจมีเสียงวี้ด (Wheeze)', 'ใต้ตาคล้ำ (Allergic shiners)'] },
      fullBody: {
        habitus: 'NORMAL BUILD · TIGHT CHEST',
        cues: ['หลอดลมหดเกร็ง (Bronchoconstriction)', 'ปอดเรืองแสงทั้งสองข้าง']
      },
      labs: [
        { name: 'Spirometry + Bronchodilator test', role: 'initial', note: 'Obstructive + reversible' },
        { name: 'PEF variability', role: 'initial', note: 'Diurnal variability > 10% (เด็ก > 13%)' },
        { name: 'Methacholine challenge', role: 'confirm', note: 'ใช้เมื่อ spirometry ปกติแต่ยังสงสัย' },
        { name: 'Blood eosinophil · FeNO · IgE', role: 'confirm', note: 'Type 2 phenotype → biologic' }
      ],
      cutpoints: [
        {
          id: 'rs-bdr', label: 'Bronchodilator response (Reversibility)', displayValue: 'FEV1 ↑ ≥ 12% และ ≥ 200 mL',
          zones: [{ type: 'normal', pct: 50, text: '< 12% หรือ < 200 mL' }, { type: 'abnormal', pct: 50, text: '≥ 12% + ≥ 200 mL' }],
          markerPct: 50, markerText: '12%',
          note: 'Reversible = Asthma · COPD อาจ reversible บางส่วนได้แต่ ratio ไม่กลับปกติ', sourceRef: { ch: 'b6', matchName: 'Bronchodilator response' }
        },
        {
          id: 'rs-obstruct', label: 'FEV1/FVC (Obstructive)', displayValue: '< 0.70 (อาจารย์บางท่านใช้ < 0.75)',
          zones: [{ type: 'abnormal', pct: 45, text: '< 0.70 Obstructive' }, { type: 'warn', pct: 10, text: '0.70–0.75' }, { type: 'normal', pct: 45, text: '> 0.75' }],
          markerPct: 45, markerText: '0.70',
          note: 'เด็ก/คนหนุ่มสาวใช้ LLN ได้แม่นกว่า', sourceRef: { ch: 'b6', matchName: 'Obstructive' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b6', flowId: 'pft' },
        startLabel: 'หอบ วี้ด ไอกลางคืน เป็น ๆ หาย ๆ → Spirometry',
        branches: [
          { cond: 'FEV1/FVC ต่ำ + BDR ≥ 12% และ ≥ 200 mL', dx: 'Asthma', sub: 'GINA: ICS-formoterol PRN (Step 1–2) → ไต่ขั้น' },
          { cond: 'Spirometry ปกติ แต่อาการชวนคิด', dx: 'Asthma (variable)', sub: 'PEF variability / Methacholine challenge' },
          { cond: 'พูดเป็นคำ ๆ · silent chest · PaCO₂ ปกติ/สูง', dx: 'Life-threatening asthma attack', sub: 'SABA + ipratropium + systemic steroid + MgSO₄ · เตรียม intubate' },
          { cond: 'แพ้ aspirin/NSAID + nasal polyp', dx: 'AERD (Samter triad)', sub: 'เลี่ยง NSAID · Leukotriene antagonist' }
        ]
      }
    },
    {
      id: 'rs-copd', artKey: 'copd', group: 'R1', code: 'R1.2', idNum: 'NLE-B6-017',
      title: 'COPD', thTitle: 'โรคปอดอุดกั้นเรื้อรัง',
      chapterId: 'b6', box: 17, systemLabel: 'B6 ระบบหายใจ · R1 Obstructive',
      accent: '#475569', glowColor: '#7dd3fc', activeOrgans: ['lungs'], symptomTags: ['dyspnea'],
      searchTerms: 'copd post bd fev1/fvc 0.70 gold 1 2 3 4 80 50 30 abe mmrc 2 cat 10 spo2 88-92 barrel chest pursed lip emphysema chronic bronchitis ltot',
      portrait: { cues: ['ผู้สูงอายุ ห่อปากเป่าลม (Pursed-lip breathing)', 'ริมฝีปากอมม่วง (Cyanosis)'] },
      fullBody: {
        habitus: 'BARREL CHEST · WASTED LIMBS',
        cues: ['อกถังเบียร์ (Barrel chest)', 'แขนขาผอมลีบ', 'ปอดพองลม (Hyperinflation · Bullae)']
      },
      labs: [
        { name: 'Post-BD Spirometry', role: 'initial', note: 'FEV1/FVC < 0.70 หลังพ่นยา = ยืนยัน' },
        { name: 'mMRC / CAT · ประวัติกำเริบ', role: 'initial', note: 'จัดกลุ่ม GOLD A/B/E' },
        { name: 'CXR · CBC (eos)', role: 'confirm', note: 'Hyperinflation · flat diaphragm' },
        { name: 'ABG · SpO₂', role: 'confirm', note: 'CO₂ retention → ระวังให้ O₂ มาก' }
      ],
      cutpoints: [
        {
          id: 'rs-copd-dx', label: 'Post-BD FEV1/FVC (COPD)', displayValue: '< 0.70',
          zones: [{ type: 'abnormal', pct: 45, text: '< 0.70 COPD' }, { type: 'normal', pct: 55, text: '≥ 0.70' }],
          markerPct: 45, markerText: '0.70',
          note: 'GOLD 1 ≥ 80% · GOLD 2 50–79% · GOLD 3 30–49% · GOLD 4 < 30% (FEV1 %pred)', sourceRef: { ch: 'b6', matchName: 'COPD วินิจฉัย' }
        },
        {
          id: 'rs-gold-abe', label: 'GOLD ABE (อาการ + กำเริบ)', displayValue: 'mMRC ≥ 2 หรือ CAT ≥ 10 = อาการมาก',
          zones: [{ type: 'normal', pct: 35, text: 'A: อาการน้อย' }, { type: 'warn', pct: 30, text: 'B: อาการมาก' }, { type: 'abnormal', pct: 35, text: 'E: กำเริบ ≥ 2 / admit ≥ 1' }],
          markerPct: 35, markerText: 'CAT 10',
          note: 'A → bronchodilator · B → LABA+LAMA · E → LABA+LAMA (+ICS ถ้า eos ≥ 300)', sourceRef: null
        },
        {
          id: 'rs-copd-o2', label: 'Target SpO₂ (COPD exacerbation)', displayValue: '88–92%',
          zones: [{ type: 'abnormal', pct: 30, text: '< 88%' }, { type: 'normal', pct: 30, text: '88–92% เป้า' }, { type: 'warn', pct: 40, text: '> 92% เสี่ยง CO₂ คั่ง' }],
          markerPct: 45, markerText: '88–92',
          note: 'LTOT เมื่อ PaO₂ ≤ 55 mmHg หรือ SpO₂ ≤ 88% ขณะพัก', sourceRef: { ch: 'b6', matchName: 'เป้า SpO2 ใน COPD' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b6', flowId: 'pft' },
        startLabel: 'สูบบุหรี่ + หอบเรื้อรัง/ไอมีเสมหะ → Post-BD spirometry',
        branches: [
          { cond: 'FEV1/FVC < 0.70 หลังพ่นยา · ไม่กลับปกติ', dx: 'COPD', sub: 'แบ่ง GOLD 1–4 + ABE · เลิกบุหรี่สำคัญที่สุด' },
          { cond: 'ผอม อกถัง ห่อปาก ชมพู', dx: 'Emphysema-predominant (Pink puffer)', sub: 'DLCO ลด · Young + basal = α1-antitrypsin' },
          { cond: 'ไอมีเสมหะ ≥ 3 เดือน × 2 ปี · เขียว บวม', dx: 'Chronic bronchitis (Blue bloater)', sub: 'Cor pulmonale ได้' },
          { cond: 'หอบมากขึ้น เสมหะเปลี่ยนสี/มากขึ้น', dx: 'AECOPD', sub: 'SABA+SAMA · Pred 40 mg 5 วัน · ATB · NIV ถ้า pH < 7.35' }
        ]
      }
    },
    {
      id: 'rs-cap', artKey: 'cap', group: 'R1', code: 'R1.3', idNum: 'NLE-B6-026',
      title: 'Community-Acquired Pneumonia (CAP)', thTitle: 'ปอดอักเสบติดเชื้อในชุมชน',
      chapterId: 'b6', box: 26, systemLabel: 'B6 ระบบหายใจ · R1 Infection',
      accent: '#d97706', glowColor: '#fbbf24', activeOrgans: ['lungs'], symptomTags: ['fever', 'dyspnea'],
      searchTerms: 'community acquired pneumonia cap curb-65 confusion urea 7 rr 30 bp 90 60 age 65 consolidation infiltration pleuritic pain spo2 sputum gram stain s pneumoniae',
      portrait: { cues: ['แก้มแดงไข้สูง', 'หอบเหนื่อย ริมฝีปากคล้ำเล็กน้อย'] },
      fullBody: {
        habitus: 'FEBRILE · SPLINTING CHEST',
        cues: ['มือแตะชายโครงข้างที่เจ็บ (Pleuritic pain)', 'ปอดกลีบล่างข้างหนึ่งทึบ (Consolidation)']
      },
      labs: [
        { name: 'CXR', role: 'initial', note: 'Lobar consolidation · air bronchogram' },
        { name: 'SpO₂ · CBC · BUN/Cr', role: 'initial', note: 'ใช้คิด CURB-65' },
        { name: 'Sputum Gram stain/culture · Hemoculture', role: 'confirm', note: 'ส่งในราย admit/รุนแรง' },
        { name: 'Urine Ag (Legionella/Pneumococcus)', role: 'confirm', note: 'Severe CAP' }
      ],
      cutpoints: [
        {
          id: 'rs-curb65', label: 'CURB-65 (Confusion · Urea > 7 mmol/L · RR ≥ 30 · SBP < 90/DBP ≤ 60 · อายุ ≥ 65)', displayValue: '0–1 OPD · 2 Admit · ≥ 3 ICU/Severe',
          zones: [{ type: 'normal', pct: 35, text: '0–1 OPD' }, { type: 'warn', pct: 25, text: '2 Admit' }, { type: 'abnormal', pct: 40, text: '≥ 3 Severe' }],
          markerPct: 60, markerText: '3',
          note: 'Urea > 7 mmol/L ≈ BUN > 19–20 mg/dL · Severe CAP ใช้ ATS/IDSA criteria ร่วม', sourceRef: null
        },
        {
          id: 'rs-cap-spo2', label: 'SpO₂ (ต้องให้ O₂ / พิจารณา admit)', displayValue: '< 90–92%',
          zones: [{ type: 'abnormal', pct: 40, text: '< 90% ให้ O₂' }, { type: 'warn', pct: 15, text: '90–92%' }, { type: 'normal', pct: 45, text: '> 92%' }],
          markerPct: 40, markerText: '90',
          note: 'PO₂ 60 mmHg ≈ SpO₂ 90% (จุดหักของ O₂–Hb curve)', sourceRef: { ch: 'b6', matchName: 'O2–Hb curve' }
        }
      ],
      diagnosisTree: {
        startLabel: 'ไข้ ไอ หอบ + CXR infiltration → CURB-65',
        branches: [
          { cond: 'CURB-65 0–1 · ไม่มีโรคร่วม', dx: 'CAP — OPD', sub: 'Amoxicillin / Macrolide / Doxycycline' },
          { cond: 'CURB-65 2', dx: 'CAP — Admit ward', sub: 'β-lactam + Macrolide (หรือ Resp. FQ)' },
          { cond: 'CURB-65 ≥ 3 · septic shock · ใส่ท่อ', dx: 'Severe CAP — ICU', sub: 'β-lactam + Macrolide · หา MRSA/Pseudomonas risk' },
          { cond: 'ไข้ต่ำ ไอแห้ง CXR ไม่เข้ากับอาการ · คนหนุ่มสาว', dx: 'Atypical pneumonia', sub: 'Mycoplasma → Macrolide/Doxycycline' }
        ]
      }
    },
    {
      id: 'rs-effusion', artKey: 'effusion', group: 'R1', code: 'R1.4', idNum: 'NLE-B6-021',
      title: 'Pleural Effusion (Transudate vs Exudate)', thTitle: 'น้ำในช่องเยื่อหุ้มปอด',
      chapterId: 'b6', box: 21, systemLabel: 'B6 ระบบหายใจ · R1 Pleura',
      accent: '#2563eb', glowColor: '#60a5fa', activeOrgans: ['lungs'], symptomTags: ['dyspnea'],
      searchTerms: 'pleural effusion light criteria protein 0.5 ldh 0.6 2/3 transudate exudate thoracentesis ph 7.2 glucose 60 empyema ada 40 tb parapneumonic',
      portrait: { cues: ['หอบเหนื่อย หายใจตื้น'] },
      fullBody: {
        habitus: 'ONE HEMITHORAX FULL',
        cues: ['ทรวงอกข้างหนึ่งเต็มน้ำ ขยับน้อย (Meniscus)', 'ปอดข้างนั้นถูกกดแฟบ', 'ถ้าเป็น Transudate มักมีขาบวมร่วม']
      },
      labs: [
        { name: 'CXR / US chest', role: 'initial', note: 'Meniscus sign · blunt costophrenic angle' },
        { name: 'Thoracentesis + serum protein/LDH', role: 'initial', note: 'ใช้ Light\'s criteria' },
        { name: 'Pleural pH · Glucose · Cell count · Gram/AFB', role: 'confirm', note: 'แยก complicated parapneumonic / empyema' },
        { name: 'ADA · Cytology', role: 'confirm', note: 'TB pleuritis · Malignancy' }
      ],
      cutpoints: [
        {
          id: 'rs-light-prot', label: 'Light\'s: Protein ratio (pleural/serum)', displayValue: '> 0.5 = Exudate',
          zones: [{ type: 'normal', pct: 50, text: '≤ 0.5 Transudate' }, { type: 'abnormal', pct: 50, text: '> 0.5 Exudate' }],
          markerPct: 50, markerText: '0.5',
          note: 'เข้าเกณฑ์ข้อใดข้อหนึ่งใน 3 = Exudate', sourceRef: { ch: 'b6', matchName: 'Protein ratio' }
        },
        {
          id: 'rs-light-ldh', label: 'Light\'s: LDH ratio / Pleural LDH', displayValue: '> 0.6 หรือ > 2/3 ULN serum',
          zones: [{ type: 'normal', pct: 50, text: '≤ 0.6' }, { type: 'abnormal', pct: 50, text: '> 0.6 / > 2/3 ULN' }],
          markerPct: 50, markerText: '0.6',
          note: 'ผู้ป่วยได้ diuretic อาจทำให้ transudate ดูเป็น exudate → ใช้ serum–pleural albumin gradient > 1.2', sourceRef: { ch: 'b6', matchName: 'LDH ratio' }
        },
        {
          id: 'rs-pleural-ph', label: 'Pleural pH (Complicated / Empyema)', displayValue: '< 7.2 → ใส่สายระบาย',
          zones: [{ type: 'abnormal', pct: 35, text: '< 7.2 Drain' }, { type: 'normal', pct: 65, text: '≥ 7.2' }],
          markerPct: 35, markerText: '7.2',
          note: 'Glucose < 60 mg/dL: empyema, RA, TB, malignancy · ADA > 40 U/L ชวนคิด TB', sourceRef: null
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b6', flowId: 'effusion' },
        startLabel: 'Effusion → Thoracentesis → Light\'s criteria',
        branches: [
          { cond: 'ไม่เข้าเกณฑ์ Light ทั้ง 3 ข้อ · บวมทั้งตัว', dx: 'Transudate', sub: 'CHF · Cirrhosis · Nephrotic · Hypoalbumin' },
          { cond: 'Exudate + pH < 7.2 / Glucose < 60 / หนอง', dx: 'Complicated parapneumonic / Empyema', sub: 'ICD drainage + ATB' },
          { cond: 'Exudate lymphocyte เด่น + ADA > 40', dx: 'TB pleuritis', sub: 'Pleural biopsy · ยา TB' },
          { cond: 'Exudate bloody · น้ำหนักลด · cytology +', dx: 'Malignant effusion', sub: 'Lung · Breast · Lymphoma · Mesothelioma' }
        ]
      }
    },
    {
      id: 'rs-pe', artKey: 'pe', group: 'R1', code: 'R1.5', idNum: 'NLE-B7-030',
      title: 'Pulmonary Embolism (PE) & DVT', thTitle: 'ลิ่มเลือดอุดหลอดเลือดปอด / หลอดเลือดดำลึก',
      chapterId: 'b7', box: 30, systemLabel: 'B7 ระบบหัวใจ · R1 Vascular',
      accent: '#7c3aed', glowColor: '#f87171', activeOrgans: ['lungs'], symptomTags: ['dyspnea', 'chestpain', 'edema'],
      searchTerms: 'pulmonary embolism pe dvt wells 4 d-dimer 500 age adjusted age x 10 50 ctpa venous duplex compression ultrasound troponin rv strain s1q3t3 heparin thrombolysis',
      portrait: { cues: ['ตื่นตระหนก หอบเหนื่อยเฉียบพลัน', 'ริมฝีปากเขียวคล้ำ เหงื่อออก'] },
      fullBody: {
        habitus: 'UNILATERAL SWOLLEN RED CALF',
        cues: ['น่อง/ขาข้างเดียวบวมแดงตึง (DVT)', 'ลิ่มเลือดอุดหลอดเลือดปอด + ปอดตายเป็นลิ่ม (Infarct)']
      },
      labs: [
        { name: 'Wells score', role: 'initial', note: 'แบ่ง PE likely / unlikely ก่อนเลือกตรวจ' },
        { name: 'D-dimer (เฉพาะ PE unlikely)', role: 'initial', note: 'ลบ = ตัด PE ได้' },
        { name: 'CTPA', role: 'confirm', note: 'Gold standard ในทางปฏิบัติ (V/Q ถ้าแพ้ contrast/ไตไม่ดี)' },
        { name: 'Compression US ขา · Echo · Troponin/BNP', role: 'confirm', note: 'DVT · RV strain → submassive' }
      ],
      cutpoints: [
        {
          id: 'rs-wells-pe', label: 'Wells score (PE) 2-tier', displayValue: '≤ 4 Unlikely · > 4 Likely',
          zones: [{ type: 'normal', pct: 50, text: '≤ 4 → D-dimer' }, { type: 'abnormal', pct: 50, text: '> 4 → CTPA เลย' }],
          markerPct: 50, markerText: '4',
          note: 'DVT signs 3 · PE เป็นไปได้มากสุด 3 · HR > 100 1.5 · ไม่เคลื่อนไหว/ผ่าตัด 1.5 · VTE เดิม 1.5 · Hemoptysis 1 · มะเร็ง 1', sourceRef: null
        },
        {
          id: 'rs-ddimer', label: 'D-dimer (age-adjusted)', displayValue: '< 500 µg/L · อายุ > 50 ปี ใช้ อายุ × 10',
          zones: [{ type: 'normal', pct: 50, text: 'ต่ำกว่าเกณฑ์ → ตัด PE' }, { type: 'abnormal', pct: 50, text: 'สูง → CTPA' }],
          markerPct: 50, markerText: '500',
          note: 'Age-adjusted ใช้เฉพาะอายุ > 50 ปี (เช่น อายุ 70 → < 700) · ไวแต่ไม่จำเพาะ · ใช้ในกลุ่ม unlikely เท่านั้น', sourceRef: null
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b7', flowId: 'pe' },
        altFlowRef: { ch: 'b7', flowId: 'dvt' },
        startLabel: 'หอบเฉียบพลัน + เจ็บอก + หัวใจเต้นเร็ว → Wells score',
        branches: [
          { cond: 'Wells ≤ 4 + D-dimer ต่ำกว่าเกณฑ์', dx: 'PE excluded', sub: 'หาสาเหตุอื่น' },
          { cond: 'Wells > 4 หรือ D-dimer สูง → CTPA +', dx: 'Pulmonary embolism', sub: 'Anticoagulant (LMWH/DOAC)' },
          { cond: 'PE + BP < 90 / ช็อก', dx: 'Massive (high-risk) PE', sub: 'Systemic thrombolysis' },
          { cond: 'น่องข้างเดียวบวม ต่างกัน > 3 cm · compression US +', dx: 'Deep vein thrombosis', sub: 'Anticoagulant ≥ 3 เดือน' }
        ]
      }
    },
    {
      id: 'rs-ptx-ards', artKey: 'ptx', group: 'R1', code: 'R1.6', idNum: 'NLE-B6-020',
      title: 'Pneumothorax & ARDS', thTitle: 'ลมรั่วในช่องเยื่อหุ้มปอด / ภาวะหายใจล้มเหลวเฉียบพลันรุนแรง',
      chapterId: 'b6', box: 21, systemLabel: 'B6 ระบบหายใจ · R1 Pleura & ICU',
      accent: '#0f766e', glowColor: '#5eead4', activeOrgans: ['lungs'], symptomTags: ['dyspnea', 'chestpain'],
      searchTerms: 'pneumothorax tension tracheal deviation hyperresonance needle decompression visceral pleural line 2 cm 3 cm ards berlin pao2/fio2 300 200 100 peep bilateral infiltrate',
      portrait: { cues: ['หอบเหนื่อยรุนแรง ริมฝีปากเขียว', 'หลอดลมที่คอเบี่ยงไปด้านหนึ่ง (Tracheal deviation)'] },
      fullBody: {
        habitus: 'ASYMMETRIC HYPEREXPANDED HEMITHORAX',
        cues: ['ทรวงอกข้างหนึ่งโป่งตึงเต็มลม ปอดแฟบ', 'หัวใจ/หลอดลมถูกดันไปอีกข้าง (Tension)', 'ปอดอีกข้างขาวเป็นปื้น (ARDS)']
      },
      labs: [
        { name: 'Clinical: hyperresonance + trachea shift + BP ตก', role: 'initial', note: 'Tension → needle decompression ก่อน X-ray' },
        { name: 'CXR / Lung US', role: 'initial', note: 'Visceral pleural line · ไม่มี lung marking · ไม่มี lung sliding' },
        { name: 'ABG: PaO₂/FiO₂ (PEEP ≥ 5)', role: 'confirm', note: 'แบ่งความรุนแรง ARDS (Berlin)' },
        { name: 'Echo / BNP', role: 'confirm', note: 'แยก cardiogenic pulmonary edema' }
      ],
      cutpoints: [
        {
          id: 'rs-ptx-size', label: 'Pneumothorax size (Large)', displayValue: 'BTS ≥ 2 cm ที่ระดับ hilum · ACCP ≥ 3 cm ที่ apex',
          zones: [{ type: 'normal', pct: 45, text: 'Small → สังเกตอาการ/O₂' }, { type: 'abnormal', pct: 55, text: 'Large → aspirate / ICD' }],
          markerPct: 45, markerText: '2–3 cm',
          note: 'Tension วินิจฉัยทางคลินิก ไม่ต้องรอ CXR · Needle ที่ 2nd ICS MCL หรือ 4–5th ICS AAL', sourceRef: null
        },
        {
          id: 'rs-ards-pf', label: 'ARDS PaO₂/FiO₂ (Berlin, PEEP ≥ 5)', displayValue: '≤ 300 Mild · ≤ 200 Moderate · ≤ 100 Severe',
          zones: [{ type: 'abnormal', pct: 25, text: '≤ 100 Severe' }, { type: 'abnormal', pct: 25, text: '101–200 Mod' }, { type: 'warn', pct: 25, text: '201–300 Mild' }, { type: 'normal', pct: 25, text: '> 300' }],
          markerPct: 75, markerText: '300',
          note: 'Berlin: ภายใน 1 สัปดาห์ · bilateral opacity · ไม่ใช่ cardiac/fluid overload · (เกณฑ์เดิม AECC: ALI < 300, ARDS < 200)', sourceRef: { ch: 'kt-rs', matchName: 'P/F ratio' }
        }
      ],
      diagnosisTree: {
        startLabel: 'หอบเฉียบพลัน + เสียงหายใจลดข้างเดียว / hypoxemia ไม่ตอบ O₂',
        branches: [
          { cond: 'Hyperresonance + trachea shift ออก + BP ตก', dx: 'Tension pneumothorax', sub: 'Needle decompression ทันที → ICD' },
          { cond: 'ชายผอมสูง สูบบุหรี่ ไม่มีโรคปอดเดิม', dx: 'Primary spontaneous pneumothorax', sub: 'Apical bleb · เล็ก: O₂ · ใหญ่: aspirate' },
          { cond: 'มี COPD / โรคปอดเดิม', dx: 'Secondary spontaneous pneumothorax', sub: 'มักต้องใส่ ICD' },
          { cond: 'Sepsis/pneumonia/trauma + bilateral infiltrate + P/F ≤ 300 + ไม่ใช่หัวใจ', dx: 'ARDS', sub: 'Low tidal volume 6 mL/kg + PEEP + prone (P/F < 150)' }
        ]
      }
    }
  ];

  (window.DOCTOR_MODE_PARTS = window.DOCTOR_MODE_PARTS || []).push({
    system: { id: 'cardio-resp', label: 'Cardio & Resp' },
    groupLabel: 'กลุ่มย่อย Cardio & Resp:',
    groups: [
      { id: 'all', label: 'ทุกกลุ่ม Cardio/Resp' },
      { id: 'C1', label: 'C1 หัวใจและหลอดเลือด' },
      { id: 'R1', label: 'R1 ระบบหายใจ' }
    ],
    symptoms: [
      { id: 'chestpain', label: 'เจ็บอก/ใจสั่น' },
      { id: 'dyspnea', label: 'หอบเหนื่อย' },
      { id: 'edema', label: 'หน้า/ขาบวม' }
    ],
    cards: CARDS.map(c => Object.assign({ systemId: 'cardio-resp' }, c))
  });
})();
