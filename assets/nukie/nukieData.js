/* Nukie (นูคกี้) — Interactive Nuclear Medicine Atlas Dataset
 * 9 Systems · 28 Nuclear Medicine Views · 67 Pathology Patterns · Radiopharmaceuticals · Basics Lab · Radionuclide Therapy
 * 100% original Thai–English medical exam synthesis for NLE / clinical rotations.
 */
(function () {
  'use strict';

  const SYSTEMS = [
    {
      id: 'bone',
      label: 'Bone & Infection',
      th: 'กระดูก ข้อเทียม และการติดเชื้อ',
      tracerShort: '99mTc-MDP · HMPAO WBC · 18F-NaF',
      shape: 'square',
      color: '#38bdf8',
      approach: [
        'กลไกจับรังสีของ 99mTc-MDP/HDP ขึ้นกับ 2 ปัจจัยหลัก: เลือดมาเลี้ยงดี (Blood flow) + กิจกรรมสร้างกระดูก (Osteoblastic activity)',
        'แยก Pattern สำคัญ: Mets = กระจายไม่เป็นระเบียบตามแกนกลาง (Axial skeleton) · Fracture = เรียงเป็นแนวตรง (Linear ribs) หรือจุดเดียว',
        '3-Phase Bone Scan: Osteomyelitis ร้อนทั้ง 3 เฟส (Flow + Blood Pool + Delayed) · Cellulitis ร้อนแค่เฟส 1–2 และจางในเฟส 3',
        'กระดูกเด็กปกติจะมี Epiphyseal Growth Plates เรืองแสงเข้มสมมาตรสองข้าง (อย่าอ่านผิดเป็นรอยโรค!)',
        'ข้อเทียมเจ็บ (Prosthetic Joint): ใช้ WBC Scan เทียบ Bone Marrow Scan — ถ้า WBC+ แต่ Marrow- (Mismatch) = ติดเชื้อ (PJI)'
      ],
      regions: [
        { id: 'wb', label: 'Whole-Body & Peds', views: ['bone.wb.antpost', 'bone.peds'] },
        { id: 'focal', label: '3-Phase, Spine SPECT & WBC', views: ['bone.3phase', 'bone.spine.spect', 'bone.wbc.marrow'] }
      ]
    },
    {
      id: 'endo',
      label: 'Endocrine',
      th: 'ไทรอยด์ พาราไทรอยด์ ต่อมหมวกไต & NET',
      tracerShort: '99mTcO4⁻ · 123I · SestaMIBI · MIBG',
      shape: 'triangle',
      color: '#f472b6',
      approach: [
        'Thyroid Scan: 99mTcO4⁻ (80 MBq) ไม่ต้องหยุดยาต้านไทรอยด์ แต่ถ้าใช้ 123I (20 MBq) ต้องหยุดยาก่อน · ระวัง IV Iodine CT contrast บล็อก 131I ได้นานถึง 1 ปี',
        'Thyrotoxicosis แยก 3 แบบบนสแกน: Graves (จับเข้มทั่วต่อม + พื้นหลังจาง) · Toxic Nodule (ก้อนร้อนกดเนื้อที่เหลือ) · Viral Thyroiditis (ต่อมไม่จับเลย!)',
        'Solitary Cold Nodule มีโอกาสมะเร็ง ~5% → ต้องทำ US + FNA ต่อเสมอ (ส่วน Hot Nodule โอกาสมะเร็งต่ำมาก)',
        'Parathyroid Dual-Phase SestaMIBI: ไทรอยด์ปกติจะ Washout ออกเร็ว ส่วน Parathyroid Adenoma จะค้างเข้มที่ 90 นาที–4 ชม. (ภาพ 10 นาทีต้องคลุมทรวงอกเพื่อหา Ectopic!)',
        'Adrenal & NET: Medulla (Pheo) ใช้ 123I-MIBG (อย่าลืมบล็อกไทรอยด์ด้วย KI!) · Cortex (Conn) ใช้ 131I-Iodocholesterol · NET ใช้ 68Ga-DOTATATE / 111In-Octreotide'
      ],
      regions: [
        { id: 'thyroid', label: 'Thyroid Scintigraphy', views: ['endo.thyroid.tc'] },
        { id: 'parathyroid', label: 'Parathyroid Dual-Phase', views: ['endo.parathyroid.mibi'] },
        { id: 'adrenal', label: 'Adrenal & NET', views: ['endo.adrenal.mibg'] }
      ]
    },
    {
      id: 'cardiac',
      label: 'Cardiac',
      th: 'กล้ามเนื้อหัวใจขาดเลือด (MPI) & MUGA',
      tracerShort: '99mTc-SestaMIBI · 18F-FDG · 99mTc-RBC',
      shape: 'heart',
      color: '#fb7185',
      approach: [
        'MPI SPECT เทียบแถวบน (Stress: Adenosine/Dobutamine/Dipyridamole) กับแถวล่าง (Rest) ใน 3 ระนาบ SA / VLA / HLA',
        'Reversible Ischemia = มีรอยแหว่งตอน Stress แต่กลับมาเต็มตอน Rest (ส่งทำ CAG/Stent) · Fixed Infarct = แหว่งทั้ง Stress & Rest',
        'Hibernating Myocardium: ดูเหมือน Fixed defect บน MPI แต่ยังรอดชีวิต → ทำ Cardiac PET จะเห็น Perfusion↓ แต่ 18F-FDG↑ (Mismatch) → ผ่าตัด/ทำบอลลูนแล้วฟื้นได้!',
        'MUGA (99mTc-RBC Gated Blood Pool): วัด LVEF แม่นยำและทำซ้ำได้ดี (ปกติ >55%, RVEF ~35%) นิยมติดตามพิษต่อหัวใจจาก Herceptin / Doxorubicin'
      ],
      regions: [
        { id: 'mpi', label: 'MPI SPECT (Stress/Rest)', views: ['cardiac.mpi.slices'] },
        { id: 'viability', label: 'Viability PET & MUGA', views: ['cardiac.pet.viability', 'cardiac.muga'] }
      ]
    },
    {
      id: 'lung',
      label: 'Lung & Chest',
      th: 'V/Q Scan ลิ่มเลือดอุดกั้นปอด & PET/CT ปอด',
      tracerShort: '99mTc-MAA + 81mKr · 18F-FDG · 67Ga',
      shape: 'diamond',
      color: '#5eead4',
      approach: [
        'V/Q Scan: ฉีด 99mTc-MAA (40 µm ติดในเส้นเลือดฝอยปอด) + สูด 81mKr (t½ 13 วิ, 190 keV ถ่ายพร้อม 99mTc 140 keV ได้เลย ไม่ปนเปื้อนห้อง)',
        'Pulmonary Embolism (PE) = Wedge-shaped Unmatched Perfusion Defect (เลือดไม่ไป แต่ลมยังเข้าปกติ) · ปลอดภัยในหญิงตั้งครรภ์!',
        'ข้อควรระวัง MAA: ห้ามฉีดผ่านสาย IV เดิม (ติดลิ่มเลือดปลายสาย → Clumping) และถ้ามี Right-to-Left Shunt จะเห็นรังสีหลุดขึ้นสมองและไต!',
        'Chest 18F-FDG PET/CT: ประเมินก้อนเดี่ยวในปอด (SPN) และ Staging มะเร็งปอดเพื่อแยกว่าผ่าตัดได้ (Stage I) หรือลุกลามต่อมน้ำเหลืองขั้วปอด/ข้างหลอดลม (N2/N3 = ผ่าไม่ได้)'
      ],
      regions: [
        { id: 'vq', label: 'V/Q Scan', views: ['lung.vq'] },
        { id: 'chest_pet', label: 'Chest PET/CT & Ga-67', views: ['lung.pet.ct'] }
      ]
    },
    {
      id: 'renal',
      label: 'Renal',
      th: 'ไต (DMSA, MAG3 Renogram & VUR)',
      tracerShort: '99mTc-DMSA · 99mTc-MAG3 + Lasix',
      shape: 'hex',
      color: '#34d399',
      approach: [
        'Static 99mTc-DMSA: จับที่เปลือกไต (Proximal tubule) ดูแผลเป็นไต (Cortical scar) และ Split Renal Function (ปกติ 45–55% · ถ้า <15% ใน Gross hydronephrosis พิจารณาตัดไต)',
        'หลัง UTI ในเด็ก ต้องให้ยาปฏิชีวนะป้องกันและรอครบ 6 เดือนก่อนทำ DMSA (ทำเร็วไปจะแยก Acute pyelonephritis จากแผลเป็นถาวรไม่ได้)',
        'Dynamic 99mTc-MAG3 + Furosemide (Lasix): แยก True PUJ Obstruction (กราฟพุ่งค้างไม่ลงหลังให้ Lasix) ออกจาก Saggy Extrarenal Pelvis (กราฟลงเร็วหลังให้ Lasix — ไม่ต้องผ่าตัด!)',
        'Indirect Radionuclide Cystography: ถ่ายต่อเนื่องตอนเด็กปัสสาวะท้ายการตรวจ MAG3 เพื่อจับ Spike ของ VUR ย้อนขึ้นไต'
      ],
      regions: [
        { id: 'static', label: 'Static DMSA', views: ['renal.dmsa'] },
        { id: 'dynamic', label: 'Dynamic MAG3 & VUR', views: ['renal.mag3', 'renal.irc'] }
      ]
    },
    {
      id: 'brain',
      label: 'Brain',
      th: 'สมอง (DaTscan, Dementia, Epilepsy & PET)',
      tracerShort: '123I-FP-CIT · 99mTc-HMPAO · 18F-FDG',
      shape: 'circle',
      color: '#a78bfa',
      approach: [
        '123I-FP-CIT (DaTscan) / 18F-DOPA: ปกติเห็น Striatum เป็นรูป “ลูกน้ำสมมาตรสองข้าง (Comma)” · Parkinson & DLB จะเสีย Putamen เหลือแต่ Caudate เป็น “จุด (Period/Dot)”',
        'แยก Dementia ให้แม่น (สำคัญมากเพราะยาบางตัวทำ DLB แย่ลง!): Alzheimer = Temporo-parietal hypoperfusion + DaTscan ปกติ · DLB = DaTscan ผิดปกติ!',
        'Epilepsy วางแผนผ่าตัด: ตรวจช่วงไม่ชัก (Interictal FDG PET) = จุดกำเนิดชักจะเย็น (Hypometabolism) · ตรวจขณะชัก (Ictal SPECT) = ร้อนจัด (Hyperperfusion)',
        'HIV+ มี Ring-enhancing lesion บน CT/MRI: CNS Lymphoma = FDG-Hot · Toxoplasmosis = FDG-Cold'
      ],
      regions: [
        { id: 'dat', label: 'DaTscan (Parkinson/DLB)', views: ['brain.datscan'] },
        { id: 'neuro_pet', label: 'SPECT/PET (Dementia & Epilepsy)', views: ['brain.fdg.spect'] },
        { id: 'cbf', label: 'Cerebral Blood Flow (CVA & Brain Death)', views: ['brain.cbf'] }
      ]
    },
    {
      id: 'gi',
      label: 'GI & Hepatobiliary',
      th: 'ทางเดินอาหาร ตับ ถุงน้ำดี & ม้าม',
      tracerShort: '99mTc-HIDA · TcO4⁻ · RBC · Colloid',
      shape: 'star',
      color: '#fb923c',
      approach: [
        '99mTc-HIDA (Bilirubin analogue): ปกติไหล ตับ → CBD → ถุงน้ำดี → ลำไส้เล็กใน 60 นาที · ถ้าไม่เห็นถุงน้ำดี = Acute Cholecystitis · หลังผ่าตัดใช้จับ Bile leak / CBD clip',
        'Meckel’s Scan (99mTcO4⁻): จับเฉพาะ Ectopic gastric mucosa ที่ทำให้เลือดออกในเด็ก/วัยรุ่น — เห็นจุดร้อนที่ RLQ ขึ้นพร้อมกระเพาะอาหาร (ให้ Cimetidine ลด background)',
        'GI Bleeding (99mTc-RBC): จับเลือดออกต่ำสุดได้ถึง 0.1–0.4 mL/min เห็นจุดรังสีเคลื่อนที่ตามลำไส้ในภาพต่อเนื่อง',
        'Gastric Emptying: Solid (99mTc-Colloid) ปกติ T½ < 90 นาที · Liquid (111In-DTPA) ปกติ T½ < 30 นาที · Active Crohn’s ใช้ 99mTc-HMPAO WBC · Splenunculus ใช้ Denatured RBC'
      ],
      regions: [
        { id: 'hida', label: 'HIDA & Meckel’s', views: ['gi.hida', 'gi.meckel'] },
        { id: 'gi_other', label: 'Bleed, Emptying, WBC & Spleen', views: ['gi.bleed.empty'] }
      ]
    },
    {
      id: 'onco',
      label: 'Breast, Lymph & PET',
      th: 'ต่อมน้ำเหลืองเซนติเนล มะเร็งต่อมน้ำเหลือง & Pitfalls',
      tracerShort: '99mTc-Nanocolloid · 18F-FDG PET/CT',
      shape: 'capsule',
      color: '#fbbf24',
      approach: [
        'Sentinel Lymph Node (SLNB): ฉีด 99mTc-Nanocolloid (20–40 MBq) เข้าชั้นผิวหนังรอบก้อนมะเร็งเต้านม/Melanoma — ปิดบังจุดฉีด (Masking) เพื่อเห็นต่อมน้ำเหลืองด่านแรกชัด + ใช้ Gamma probe ในห้องผ่าตัด',
        'Lower Limb Lymphoscintigraphy: ฉีดระหว่างนิ้วเท้า 1–2 เพื่อแยก Lymphedema (เห็น Dermal backflow คั่งในชั้นผิวหนัง ไม่มีต่อมน้ำเหลืองขาหนีบ)',
        'Lymphoma PET/CT: ใช้ประเมินระยะ (Staging) และตรวจตอบสนองต่อเคมีบำบัด (Interim PET หลัง 2–6 รอบ) ถ้าจุดร้อนหายเกลี้ยง = Complete Metabolic Response!',
        'FDG PET Pitfalls (ออกสอบบ่อย!): พูดคุยตอนรอถ่าย → Vocal cord ร้อน · น้ำตาลสูงในเบาหวาน → จับกล้ามเนื้อ/เห็นก้อนไม่ชัด · หนาว/เกร็ง → Brown fat/คอ · ฉีดรั่วนอกเส้น (Tissued) → ร้อนที่แขนและรักแร้ลวง!'
      ],
      regions: [
        { id: 'lymph', label: 'Sentinel Node & Lymphatics', views: ['onco.slnb'] },
        { id: 'pet_onco', label: 'Lymphoma & FDG Pitfalls', views: ['onco.lymphoma', 'onco.pitfalls'] }
      ]
    },
    {
      id: 'hn',
      label: 'Head & Neck · Vascular',
      th: 'ศีรษะและคอ ท่อน้ำตา & หลอดเลือด (Graft infection)',
      tracerShort: '18F-FDG PET/CT · 99mTcO4⁻ หยอดตา · HMPAO WBC',
      shape: 'star',
      color: '#22d3ee',
      approach: [
        'Head & Neck NM ส่วนใหญ่คือมะเร็ง ใช้ 18F-FDG PET/CT (350 MBq ถ่ายที่ 60 นาที งดอาหาร 6 ชม.) และส่งข้อมูลต่อให้ RT simulator วางแผนฉายรังสีได้แม่นยำ',
        'ก้อนที่คอ (SCC) หา primary ไม่เจอ → PET/CT ก่อน panendoscopy · ต่อมน้ำเหลืองโตที่พบบ่อยคือ Lymphoma → PET + US-guided biopsy',
        'เสียงแหบ + vocal cord ผิดปกติข้างเดียว → PET/CT เห็น FDG จำกัดที่สายเสียงข้างนั้น (ระวัง pitfall: พูดคุยระหว่างรอ = สายเสียงร้อนสองข้าง)',
        'Epiphora: หยอด 99mTcO4⁻ 4 MBq ตาละ 1 หยด ถ่ายด้วย pinhole collimator (16 เฟรม × 10 วิ แล้ว 5–20 นาที) · physiological กว่า dacryocystography ที่อัดสารด้วยแรงดัน',
        'Vascular graft infection: Arteriography → CT/US (แยก fibrosis จาก infection ไม่ได้) → 99mTc-HMPAO WBC (200 MBq, 1 & 3 ชม.) หรือ FDG PET/CT ในรายที่สงสัย'
      ],
      regions: [
        { id: 'hn_pet', label: 'Head & Neck PET/CT', views: ['hn.pet'] },
        { id: 'lacrimal', label: 'Lacrimal Drainage', views: ['hn.dacryo'] },
        { id: 'vascular', label: 'Vascular Graft', views: ['hn.vascular'] }
      ]
    }
  ];

  const VIEWS = {
    /* 1. BONE & INFECTION */
    'bone.wb.antpost': {
      id: 'bone.wb.antpost', sys: 'bone', region: 'wb', mod: 'Planar', modRaw: '99mTc-MDP Whole-Body',
      plane: 'Ant / Post Whole-Body', level: 'Delayed 3h',
      orient: { L: 'R', R: 'L', T: 'ANT', B: 'POST' },
      rp: {
        agent: '99mTc-MDP / HDP (Bisphosphonate)',
        mech: 'Chemisorption จับกับ Hydroxyapatite crystal ตามสัดส่วน Blood flow + Osteoblastic activity',
        timing: 'ถ่ายภาพ Whole-Body ที่ 2–4 ชม. หลังฉีด (ดื่มน้ำมาก ๆ และปัสสาวะก่อนถ่าย)',
        dose: '600 MBq IV (ผู้ใหญ่) · 18F-NaF PET 250 MBq',
        prep: 'ไม่ต้องงดอาหาร · ระวังปนเปื้อนปัสสาวะในผู้ป่วยกลั้นไม่อยู่ · ห้ามในหญิงตั้งครรภ์/ให้นมบุตร (งดให้นมชั่วคราว)'
      },
      compare: {
        anatMod: 'Plain X-Ray (Spine / Ribs / Wrist)',
        anatTitle: 'X-Ray ปกติ / ยังไม่เห็นรอยแตกหรือ Mets ระยะแรก',
        physioTitle: 'Bone Scan 99mTc-MDP — จุด Hot Spot ชัดก่อน X-Ray หลายสัปดาห์!',
        whyNuk: 'X-Ray ต้องรอให้เนื้อกระดูกถูกทำลายหรือเสียแคลเซียมถึง 30–50% จึงจะมองเห็น แต่ Bone Scan จับความเปลี่ยนแปลงของ Osteoblastic activity ได้ตั้งแต่ระยะแรกและตรวจได้ทั้งตัวในการฉีดครั้งเดียว!'
      },
      note: 'ปกติเห็นโครงกระดูกสมมาตร ไตจาง ๆ และกระเพาะปัสสาวะเข้ม (ทางขับออกของรังสี)',
      S: [
        { n: 1, name: 'Cranium & Facial bones', x: 28, y: 12 },
        { n: 2, name: 'Sternum & Sternoclavicular jx', x: 28, y: 27 },
        { n: 3, name: 'Thoracolumbar Spine (Post)', x: 72, y: 36 },
        { n: 4, name: 'Sacroiliac (SI) Joints', x: 72, y: 50 },
        { n: 5, name: 'Kidneys (Excretion)', x: 64, y: 42 },
        { n: 6, name: 'Urinary Bladder (Hot)', x: 28, y: 54 },
        { n: 7, name: 'Long Bones & Knees', x: 23, y: 74 }
      ],
      L: ['bone_mets', 'superscan', 'rib_fx', 'stress_fx', 'paget']
    },
    'bone.peds': {
      id: 'bone.peds', sys: 'bone', region: 'wb', mod: 'Planar', modRaw: 'Pediatric 99mTc-MDP',
      plane: 'Anterior Whole-Body', level: 'Child Growth Plates',
      orient: { L: 'R', R: 'L', T: 'ANT', B: 'PEDS' },
      rp: {
        agent: '99mTc-MDP / HDP (EANM Pediatric Dose)',
        mech: 'จับเข้มมากเป็นปกติที่ Epiphyseal Growth Plates ที่กำลังแบ่งตัวสร้างกระดูกยาว',
        timing: 'ถ่ายภาพที่ 2–3 ชม. (ทายาชาเฉพาะที่ก่อนเจาะเลือด ไม่จำเป็นต้องวางยาสลบ)',
        dose: 'ปรับลดตามน้ำหนักตัว (EANM card)',
        prep: 'ให้ความชุ่มชื้นและเปลี่ยนผ้าอ้อมก่อนถ่ายเพื่อไม่ให้ปัสสาวะบังเชิงกราน'
      },
      compare: {
        anatMod: 'Pediatric X-Ray',
        anatTitle: 'X-Ray ข้อเท้า/ข้อมือเด็ก ปกติในระยะแรกของ Osteomyelitis หรือ Occult Fx',
        physioTitle: 'Pediatric Bone Scan — เห็น Growth plates สมมาตร + จุดติดเชื้อ/แตกชัด',
        whyNuk: 'ในเด็กที่มีอาการเดินกะเผลก (Limp), ไข้ไม่ทราบสาเหตุ หรือสงสัย NAI (Non-accidental injury) Bone Scan ช่วยสแกนหาตำแหน่งติดเชื้อหรือกระดูกแตกร้าวซ่อนเร้นทั่วตัวได้ไวกว่า X-Ray'
      },
      note: 'หัวใจสำคัญ: Epiphyseal plates (ไหล่ ข้อมือ เข่า ข้อเท้า) จับเข้มสมมาตรสองข้างคือภาวะปกติในเด็ก!',
      S: [
        { n: 1, name: 'Large Cranium vs Face', x: 50, y: 15 },
        { n: 2, name: 'Proximal Humeral Physis', x: 34, y: 29 },
        { n: 3, name: 'Distal Radial Physis', x: 25, y: 51 },
        { n: 4, name: 'Distal Femoral & Prox Tibial Physes', x: 43, y: 71 },
        { n: 5, name: 'Distal Tibial Physis', x: 43, y: 88 }
      ],
      L: ['stress_fx', 'osteomyelitis']
    },
    'bone.3phase': {
      id: 'bone.3phase', sys: 'bone', region: 'focal', mod: '3-Phase', modRaw: '3-Phase Bone Scan',
      plane: 'Flow · Blood Pool · Delayed', level: 'Lower Extremity / Foot',
      orient: { L: 'R', R: 'L', T: 'FLOW/BP', B: 'DELAY 3H' },
      rp: {
        agent: '99mTc-MDP (600 MBq IV Bolus)',
        mech: 'แยก Hyperemia ของเนื้อเยื่ออ่อน (Phase 1–2) ออกจาก Osteoblastic bone uptake (Phase 3)',
        timing: 'Phase 1: 0–60 วิ (Flow) · Phase 2: 2–5 นาที (Blood Pool) · Phase 3: 3 ชม. (Delayed)',
        dose: '600 MBq IV bolus ที่หน้ากล้อง Gamma',
        prep: 'ไม่ต้องเตรียมพิเศษ · วางขา/เท้าสองข้างให้สมมาตรเพื่อเปรียบเทียบ'
      },
      compare: {
        anatMod: 'Foot X-Ray (Diabetic Foot)',
        anatTitle: 'X-Ray เท้าผู้ป่วยเบาหวานยังไม่เห็นกระดูกกร่อน (ต้องรอ 10–14 วัน)',
        physioTitle: '3-Phase Bone Scan — ร้อนทั้ง 3 เฟสที่นิ้วโป้ง = Acute Osteomyelitis!',
        whyNuk: 'X-Ray ระยะแรกของกระดูกอักเสบติดเชื้อมักปกติ 3-Phase Bone Scan แยก Acute Osteomyelitis (ร้อนทั้ง 3 เฟส) จาก Cellulitis (ร้อนแค่เฟส 1–2, เฟส 3 จาง) ได้ทันที!'
      },
      note: 'จำง่าย: Osteomyelitis = Hot-Hot-Hot (3 เฟส) · Cellulitis = Hot-Hot-Cold (จางในเฟส 3)',
      S: [
        { n: 1, name: 'Phase 1: Angiographic Flow (0–60s)', x: 18, y: 26 },
        { n: 2, name: 'Phase 2: Tissue Blood Pool (3m)', x: 50, y: 26 },
        { n: 3, name: 'Phase 3: Delayed Bone (3h)', x: 82, y: 26 },
        { n: 4, name: 'Normal Contralateral Foot', x: 75, y: 74 }
      ],
      L: ['osteomyelitis', 'stress_fx']
    },
    'bone.spine.spect': {
      id: 'bone.spine.spect', sys: 'bone', region: 'focal', mod: 'SPECT', modRaw: 'Spine Bone SPECT',
      plane: 'Coronal / Axial SPECT', level: 'Lumbar Spine (L4–L5)',
      orient: { L: 'R', R: 'L', T: 'SPECT', B: 'L-SPINE' },
      rp: {
        agent: '99mTc-MDP / HDP (SPECT)',
        mech: 'ถ่ายภาพตัดขวาง 3 มิติ แยก Anterior vertebral body ออกจาก Posterior elements (Pars / Facet)',
        timing: 'ถ่าย SPECT ที่ 3 ชม. หลังฉีด',
        dose: '600–750 MBq IV',
        prep: 'ผู้ป่วยนอนนิ่ง 20–30 นาที · ใช้ร่วมกับ CT/MRI เพื่อยืนยันกายวิภาค'
      },
      compare: {
        anatMod: 'CT / MRI Lumbar Spine',
        anatTitle: 'Planar scan อาจเห็นไม่ชัด · CT/MRI เห็นรอยร้าวหรือหมอนรองกระดูก',
        physioTitle: 'Spine SPECT — ชี้เป้า Active Pars Defect (Spondylolysis) & Discitis แม่นยำ',
        whyNuk: 'ในนักกีฬา/นักบัลเล่ต์วัยรุ่นที่ปวดหลังส่วนล่าง Planar bone scan อาจปกติ แต่ SPECT แยกจุดร้อนที่ Posterior pars interarticularis ได้ชัดเจนและบอกได้ว่าแผลยัง Active อยู่หรือไม่'
      },
      note: 'SPECT เพิ่มความไวและบอกตำแหน่งหน้า–หลังของกระดูกสันหลังได้ดีกว่า Planar มาก',
      S: [
        { n: 1, name: 'Vertebral Body (Anterior)', x: 50, y: 36 },
        { n: 2, name: 'Pars Interarticularis (Posterior)', x: 35, y: 60 },
        { n: 3, name: 'Intervertebral Endplates (L4/L5)', x: 50, y: 48 },
        { n: 4, name: 'Spinous Process', x: 50, y: 74 }
      ],
      L: ['spondylolysis', 'discitis']
    },
    'bone.wbc.marrow': {
      id: 'bone.wbc.marrow', sys: 'bone', region: 'focal', mod: 'WBC-Marrow', modRaw: '99mTc-HMPAO WBC + Marrow',
      plane: 'Anterior Knee / Hip', level: 'Prosthetic Joint Evaluation',
      orient: { L: 'R', R: 'L', T: 'WBC', B: 'MARROW' },
      rp: {
        agent: '99mTc-HMPAO Labelled WBC (200 MBq) + 99mTc-Sulfur Colloid',
        mech: 'เม็ดเลือดขาววิ่งไปจุดติดเชื้อ (Neutrophil chemotaxis) · เทียบกับ Marrow scan เพื่อตัด Reticuloendothelial marrow ออก',
        timing: 'เจาะเลือด 60 mL แยก/ติดฉลากเม็ดเลือดขาว ~3 ชม. → ฉีดกลับผู้ป่วย ถ่ายที่ 1 และ 3 ชม.',
        dose: '200 MBq IV (ต้องตรวจชื่อผู้ป่วยซ้ำอย่างเข้มงวดก่อนฉีดคืน!)',
        prep: 'ไม่ต้องงดอาหาร · เจ้าหน้าที่คนเดียวควรเจาะและฉีดคืนเพื่อป้องกันสลับเลือด'
      },
      compare: {
        anatMod: 'Knee / Hip Prosthesis X-Ray',
        anatTitle: 'X-Ray ข้อเข่า/ข้อสะโพกเทียมไม่เห็นความแตกต่างชัดระหว่างหลวมกับติดเชื้อ',
        physioTitle: 'WBC+/Marrow- Mismatch = ติดเชื้อ (PJI) · Tip uptake บน Bone scan = หลวม (Loosening)',
        whyNuk: 'โลหะของข้อเทียมทำให้เกิด Artifact รุนแรงบน CT/MRI และ Bone scan ธรรมดาจะร้อนได้นาน >1 ปีหลังผ่าตัด การใช้ WBC + Marrow scan จึงเป็นมาตรฐานทองคำแยก Infection vs Aseptic Loosening!'
      },
      note: 'PJI = WBC จับเข้มรอบข้อเทียม แต่ Marrow ไม่จับ (Spatial mismatch) · Loosening = จับเฉพาะปลายแกน Stem บน Bone scan',
      S: [
        { n: 1, name: 'Femoral Prosthesis Component', x: 30, y: 38 },
        { n: 2, name: 'Tibial Prosthesis Component', x: 30, y: 60 },
        { n: 3, name: 'Bone Marrow (Sulfur Colloid)', x: 72, y: 48 },
        { n: 4, name: 'Normal Contralateral Joint', x: 72, y: 74 }
      ],
      L: ['pji_vs_loosen']
    },

    /* 2. ENDOCRINE */
    'endo.thyroid.tc': {
      id: 'endo.thyroid.tc', sys: 'endo', region: 'thyroid', mod: 'Planar', modRaw: '99mTcO4⁻ / 123I Thyroid',
      plane: 'Anterior Neck (Pinhole)', level: 'Thyroid & Salivary Glands',
      orient: { L: 'R', R: 'L', T: 'ANT', B: 'SSN' },
      rp: {
        agent: '99mTc-Pertechnetate (99mTcO4⁻) 80 MBq หรือ 123I-Iodide 20 MBq',
        mech: 'ถูกดูดซึมผ่าน NIS (Na⁺/I⁻ Symporter) เข้าเซลล์ไทรอยด์ · 99mTcO4⁻ ถูก Trap เท่านั้น ส่วน 123I ถูก Organify ด้วย',
        timing: 'ถ่ายภาพที่ 15–20 นาทีหลังฉีดด้วย Pinhole collimator (วางจุดมาร์กที่ Sternal notch)',
        dose: '80 MBq IV (99mTcO4⁻) · 20 MBq (123I)',
        prep: '99mTcO4⁻ ไม่ต้องหยุดยาไทรอยด์ · 123I ต้องหยุด Carbimazole/Methimazole/Thyroxine ก่อน · ห้ามในหญิงตั้งครรภ์'
      },
      compare: {
        anatMod: 'Thyroid Ultrasound',
        anatTitle: 'US เห็นขนาดก้อน แยก Solid vs Cyst และเจาะ FNA ได้ แต่ไม่รู้ว่าก้อนสร้างฮอร์โมนไหม',
        physioTitle: 'Thyroid Scan — แยก Hot vs Cold Nodule และแยก Graves / Toxic Nodule / Thyroiditis!',
        whyNuk: 'ผู้ป่วย TSH ต่ำ (Thyrotoxicosis) ต้องรู้ว่าเป็น Graves, Toxic Nodule หรือ Viral Thyroiditis (ซึ่งไม่ต้องกลืนแร่/ให้ยาต้านไทรอยด์!) สแกนนิวเคลียร์บอกการทำงานของเนื้อต่อมได้โดยตรง'
      },
      note: 'ปกติเป็นรูปผีเสื้อสมมาตรสองกลีบ เห็นต่อมน้ำลาย (Salivary glands) จาง ๆ ด้านบน',
      S: [
        { n: 1, name: 'Salivary Glands (Parotid/Submandibular)', x: 34, y: 16 },
        { n: 2, name: 'Right Thyroid Lobe', x: 38, y: 52 },
        { n: 3, name: 'Left Thyroid Lobe', x: 62, y: 52 },
        { n: 4, name: 'Thyroid Isthmus', x: 50, y: 58 },
        { n: 5, name: 'Suprasternal Notch Marker (SSN)', x: 50, y: 84 }
      ],
      L: ['graves', 'toxic_nodule', 'cold_nodule', 'mng', 'thyroiditis', 'lingual_thyroid']
    },
    'endo.parathyroid.mibi': {
      id: 'endo.parathyroid.mibi', sys: 'endo', region: 'parathyroid', mod: 'Dual-Phase', modRaw: '99mTc-SestaMIBI Parathyroid',
      plane: 'Early (10m) vs Delayed (2–4h)', level: 'Neck + Upper Thorax',
      orient: { L: 'R', R: 'L', T: '10m', B: '90m/4h' },
      rp: {
        agent: '99mTc-SestaMIBI (Lipophilic cation)',
        mech: 'จับในไมโทคอนเดรีย (Mitochondria-rich oxyphil cells) — ไทรอยด์ปกติ Washout เร็ว แต่ Parathyroid adenoma ค้างนาน!',
        timing: 'ถ่ายที่ 10–20 นาที (คลุมทรวงอกหา Ectopic!) และภาพช้าที่ 90 นาที – 4 ชม. (+ SPECT 60 นาที)',
        dose: '900 MBq IV',
        prep: 'ไม่ต้องเตรียมพิเศษ · ห้ามในหญิงตั้งครรภ์ · ตรวจแคลเซียม/PTH ยืนยัน Primary Hyperparathyroidism ก่อน'
      },
      compare: {
        anatMod: 'Neck Ultrasound',
        anatTitle: 'US หาต่อมพาราไทรอยด์หลังไทรอยด์ได้ แต่มองไม่ทะลุกระดูกอก (Mediastinum)',
        physioTitle: 'Dual-Phase SestaMIBI — เห็นจุดค้างชัดเจนหลังไทรอยด์จาง และจับ Ectopic ในทรวงอกได้!',
        whyNuk: 'ต่อมพาราไทรอยด์ผิดที่ (Ectopic) พบได้ตั้งแต่ใต้ไทรอยด์ลงไปถึง AP-Window ในทรวงอก SestaMIBI ช่วยชี้เป้าก่อนผ่าตัดแบบแผลเล็ก (Minimally invasive parathyroidectomy)'
      },
      note: 'ภาพซ้าย 10 นาที (เห็นทั้งไทรอยด์+พาราไทรอยด์) → ภาพขวา 2–4 ชม. (ไทรอยด์จาง เหลือแต่ก้อน Adenoma!)',
      S: [
        { n: 1, name: 'Early Thyroid Uptake (10m)', x: 28, y: 40 },
        { n: 2, name: 'Early Heart/Mediastinum FOV', x: 32, y: 74 },
        { n: 3, name: 'Delayed Thyroid Washout (2–4h)', x: 72, y: 40 },
        { n: 4, name: 'Salivary Glands (Physiological)', x: 72, y: 18 }
      ],
      L: ['pt_adenoma', 'pt_ectopic']
    },
    'endo.adrenal.mibg': {
      id: 'endo.adrenal.mibg', sys: 'endo', region: 'adrenal', mod: 'SPECT/PET', modRaw: '123I-MIBG / Iodocholesterol / DOTATATE',
      plane: 'Anterior / Posterior Torso', level: 'Adrenal & Whole-Body NET',
      orient: { L: 'R', R: 'L', T: 'ANT', B: '24H' },
      rp: {
        agent: '123I-MIBG (400 MBq) · 131I-Iodocholesterol (20 MBq) · 68Ga-DOTATATE / 111In-Octreotide (200 MBq)',
        mech: 'MIBG = Norepinephrine analogue จับ Adrenal medulla · Iodocholesterol = จับ Cortex · DOTATATE = จับ Somatostatin receptor (SSTR2)',
        timing: 'MIBG ถ่ายที่ 4 & 24 ชม. · Iodocholesterol ถ่าย 5–11 วัน · DOTATATE PET ถ่ายที่ 60 นาที',
        dose: '123I-MIBG 400 MBq · 111In-Octreotide 200 MBq',
        prep: 'สำคัญ! ใช้ 123I / 131I ต้องบล็อกไทรอยด์ด้วย Potassium Iodide (KI) และหยุดยาที่กวน MIBG (เช่น Labetalol, TCA)'
      },
      compare: {
        anatMod: 'CT / MRI Adrenal',
        anatTitle: 'CT/MRI เห็นก้อนต่อมหมวกไต แต่บอกยากว่าเป็น Functional tumor หรือ Incidentaloma และอาจพลาดก้อน Ectopic',
        physioTitle: '123I-MIBG / 68Ga-DOTATATE — ยืนยัน Pheo/NET + ค้นหาก้อน Ectopic & Mets ทั่วตัว + ประเมิน Theranostics!',
        whyNuk: 'Pheochromocytoma และ NET เกิดได้ทุกที่ในร่างกาย (Ectopic / Paraganglioma) การสแกนด้วย MIBG หรือ DOTATATE ช่วยระบุตำแหน่งทั้งตัวและบอกล่วงหน้าได้ว่าจะรักษาด้วย 131I-MIBG หรือ 177Lu-DOTATATE ได้ผลไหม'
      },
      note: 'ปกติ MIBG จับที่ต่อมน้ำลาย ตับ หัวใจ และกระเพาะปัสสาวะ (Adrenal ปกติแทบไม่เห็นหรือเห็นจางมาก)',
      S: [
        { n: 1, name: 'Liver (Physiological Uptake)', x: 38, y: 40 },
        { n: 2, name: 'Right Adrenal Bed', x: 39, y: 52 },
        { n: 3, name: 'Left Adrenal Bed', x: 61, y: 50 },
        { n: 4, name: 'Kidneys Reference (DMSA)', x: 62, y: 60 },
        { n: 5, name: 'Urinary Bladder', x: 50, y: 84 }
      ],
      L: ['pheo_mibg', 'conns_adrenal', 'net_dotatate']
    },

    /* 3. CARDIAC */
    'cardiac.mpi.slices': {
      id: 'cardiac.mpi.slices', sys: 'cardiac', region: 'mpi', mod: 'SPECT', modRaw: '99mTc-SestaMIBI MPI SPECT',
      plane: 'Stress vs Rest (SA · VLA · HLA)', level: 'Myocardial Perfusion',
      orient: { L: 'SEPT', R: 'LAT', T: 'STRESS', B: 'REST' },
      rp: {
        agent: '99mTc-SestaMIBI หรือ 99mTc-Tetrofosmin',
        mech: 'จับเข้าเซลล์กล้ามเนื้อหัวใจตามสัดส่วน Coronary blood flow และ Mitochondrial membrane potential',
        timing: 'ทำ Stress ก่อน (Adenosine/Dobutamine/Dipyridamole) — ถ้าปกติไม่ต้องทำ Rest! (1-day รอ 5–6 ชม. หรือ 2-day protocol)',
        dose: '800 MBq IV ที่ Peak Stress (+ ECG Gating วัด LVEF)',
        prep: 'งดคาเฟอีน (ชา กาแฟ ช็อกโกแลต โคล่า) 12–24 ชม. ก่อน Adenosine/Dipyridamole · เตรียมรถ Emergency trolley พร้อม!'
      },
      compare: {
        anatMod: 'Coronary CT Angiography (CCTA)',
        anatTitle: 'CCTA เห็นคราบหินปูน/หลอดเลือดตีบเชิงกายวิภาค แต่ไม่รู้ว่ากล้ามเนื้อหัวใจขาดเลือดจริงหรือไม่',
        physioTitle: 'MPI SPECT — พิสูจน์ Functional Ischemia (Reversible vs Fixed) เพื่อตัดสินใจทำ Stent!',
        whyNuk: 'หลอดเลือดตีบ 50–70% บน CT ไม่ได้แปลว่ากล้ามเนื้อขาดเลือดเสมอไป MPI SPECT แสดงการไหลเวียนเลือดระดับหลอดเลือดฝอยจริง ช่วยคัดกรองว่าใครควรทำ Coronary Angiography & Stenting'
      },
      note: 'แถวบน = Stress · แถวล่าง = Rest · 3 มุมมอง: Short Axis (โดนัท), VLA (เกือกม้านอน), HLA (เกือกม้าตั้ง)',
      S: [
        { n: 1, name: 'Short Axis (SA) — Stress', x: 22, y: 27 },
        { n: 2, name: 'Vertical Long Axis (VLA) — Stress', x: 52, y: 27 },
        { n: 3, name: 'Horizontal Long Axis (HLA) — Stress', x: 80, y: 27 },
        { n: 4, name: 'Short Axis (SA) — Rest', x: 22, y: 71 },
        { n: 5, name: 'Vertical Long Axis (VLA) — Rest', x: 52, y: 71 },
        { n: 6, name: 'Horizontal Long Axis (HLA) — Rest', x: 80, y: 71 }
      ],
      L: ['rev_ischemia', 'fixed_infarct', 'dcm_mpi']
    },
    'cardiac.pet.viability': {
      id: 'cardiac.pet.viability', sys: 'cardiac', region: 'viability', mod: 'PET', modRaw: '18F-FDG Cardiac Viability PET',
      plane: 'Perfusion vs 18F-FDG Metabolism', level: 'Hibernating Myocardium',
      orient: { L: 'PERF', R: 'FDG', T: 'ANT', B: 'INF' },
      rp: {
        agent: 'Perfusion (13NH3 / 82Rb / SestaMIBI) + Metabolism (18F-FDG)',
        mech: 'กล้ามเนื้อที่ขาดเลือดเรื้อรังแต่ยังไม่ตาย (Hibernating) จะสลับมาใช้กลูโคสแทนกรดไขมัน → จับ FDG สูงสวนทาง Perfusion ต่ำ!',
        timing: 'ให้ Glucose load (± Insulin clamp) ก่อนฉีด 18F-FDG เพื่อให้หัวใจจับกลูโคสเต็มที่ แล้วถ่ายที่ 60 นาที',
        dose: '250–370 MBq 18F-FDG IV',
        prep: 'ควบคุมระดับน้ำตาลในเลือด (Glucose loading protocol) · ห้ามในหญิงตั้งครรภ์'
      },
      compare: {
        anatMod: 'MPI SPECT (Fixed Defect)',
        anatTitle: 'MPI SPECT ธรรมดาเห็นเป็น Fixed Defect เหมือนแผลเป็นตายแล้ว',
        physioTitle: '18F-FDG PET — เห็น Perfusion↓ / FDG↑ Mismatch = กล้ามเนื้อยังรอด (Viable)!',
        whyNuk: 'การแยกแผลเป็นตายถาวร (Scar: Perfusion↓ + FDG↓) ออกจากกล้ามเนื้อจำศีล (Hibernating: Perfusion↓ + FDG↑) ตัดสินชะตาว่าการทำ CABG/PCI จะช่วยให้ LVEF ฟื้นตัวได้จริงหรือไม่'
      },
      note: 'Mismatch (เลือดน้อยแต่กินน้ำตาลเก่ง) = Hibernating Viable · Matched Defect = Scar',
      S: [
        { n: 1, name: 'Perfusion Map (Reduced Wall)', x: 28, y: 50 },
        { n: 2, name: '18F-FDG Metabolism Map', x: 72, y: 50 },
        { n: 3, name: 'Viable Mismatch Zone', x: 78, y: 60 },
        { n: 4, name: 'Normal Septal Wall', x: 62, y: 48 }
      ],
      L: ['hibernating']
    },
    'cardiac.muga': {
      id: 'cardiac.muga', sys: 'cardiac', region: 'viability', mod: 'Gated', modRaw: '99mTc-RBC MUGA Scan',
      plane: 'LAO 45° (Best Septal) + Volume Curve', level: 'ED vs ES · LVEF',
      orient: { L: 'RV', R: 'LV', T: 'ED/ES', B: 'CURVE' },
      rp: {
        agent: '99mTc-Labelled RBC (In vivo: Stannous Pyrophosphate → 99mTcO4⁻)',
        mech: 'ติดฉลากเม็ดเลือดแดงในหลอดเลือด วัดการเปลี่ยนแปลงของ Count ในห้องหัวใจซ้ายระหว่างคลายตัว (ED) กับบีบตัว (ES)',
        timing: 'ฉีด Stannous pyrophosphate รอ 20 นาที → ฉีด 99mTcO4⁻ แล้วถ่าย ECG-Gated มุม LAO 45° แยก RV/LV ชัดที่สุด',
        dose: '800 MBq IV',
        prep: 'ไม่ต้องงดอาหาร · ใช้เครื่อง/วิธีเดิมซ้ำทุกครั้งเวลาติดตามเคมีบำบัด · LVEF ปกติ >55%, RVEF ~35%'
      },
      compare: {
        anatMod: 'Transthoracic Echocardiogram (Echo)',
        anatTitle: 'Echo ขึ้นกับฝีมือผู้ตรวจและมุมหน้าต่างเสียง (Acoustic window) ในคนอ้วน/COPD',
        physioTitle: 'MUGA Scan — คำนวณ LVEF จาก Count โดยตรง ไม่ต้องเดารูปทรงหัวใจ แม่นยำและทำซ้ำได้สูง!',
        whyNuk: 'ผู้ป่วยมะเร็งเต้านมที่รับ Herceptin (Trastuzumab) หรือ Doxorubicin ต้องการค่า LVEF ที่นิ่งและเที่ยงตรงทุก 3 เดือนเพื่อหยุดยาได้ทันก่อนหัวใจวาย MUGA มีความคลาดเคลื่อนระหว่างผู้ตรวจต่ำมาก'
      },
      note: 'สูตร LVEF = (ED counts − ES counts) / (ED counts − Background) × 100% · ปกติ > 55%',
      S: [
        { n: 1, name: 'End-Diastole (ED) LV ROI', x: 28, y: 36 },
        { n: 2, name: 'End-Systole (ES) LV ROI', x: 70, y: 36 },
        { n: 3, name: 'Right Ventricle (RV)', x: 20, y: 34 },
        { n: 4, name: 'LV Time-Volume Curve', x: 50, y: 78 }
      ],
      L: ['cardiotox_muga']
    },

    /* 4. LUNG & CHEST */
    'lung.vq': {
      id: 'lung.vq', sys: 'lung', region: 'vq', mod: 'V/Q', modRaw: '99mTc-MAA + 81mKr V/Q Scan',
      plane: 'Perfusion (Q) vs Ventilation (V)', level: 'Ant / Post / Oblique',
      orient: { L: 'R', R: 'L', T: 'PERF (Q)', B: 'VENT (V)' },
      rp: {
        agent: 'Perfusion: 99mTc-MAA (80 MBq) · Ventilation: 81mKr gas (190 keV, t½ 13s) / 133Xe / Technegas',
        mech: 'อนุภาค MAA (~40 µm) ไปอุดกั้นชั่วคราวใน Pulmonary capillaries (<0.1%) สะท้อนการไหลเวียนเลือด · ก๊าซ 81mKr สะท้อนการกระจายลม',
        timing: 'ฉีด MAA ท่านอนหงาย + สูด 81mKr ถ่ายพร้อมกันได้เลย (แยก Energy window 140 vs 190 keV) · ควรตรวจภายใน <10 วันหลังมีอาการ',
        dose: '80 MBq 99mTc-MAA IV (ลดจำนวนอนุภาคหากมี R→L Shunt หรือ Pulmonary HTN)',
        prep: 'ไม่ห้ามในหญิงตั้งครรภ์! · ห้ามฉีด MAA ผ่านสาย IV เดิมที่มีเลือดค้าง (จะจับตัวเป็นก้อน Clumping ในปอด)'
      },
      compare: {
        anatMod: 'CT Pulmonary Angiography (CTPA)',
        anatTitle: 'CTPA เห็นลิ่มเลือดโดยตรงและทำได้ 24 ชม. แต่ให้รังสีเต้านมสูงกว่า + ต้องฉีดสารทึบรังสี (เสี่ยงไต/แพ้)',
        physioTitle: 'V/Q Scan — Unmatched Wedge Perfusion Defect · ปลอดภัยกว่าในหญิงตั้งครรภ์/ไตวาย/แพ้สารทึบ!',
        whyNuk: 'ในหญิงตั้งครรภ์ที่ CXR ปกติ หรือผู้ป่วย CKD/แพ้ Contrast V/Q Scan ให้ปริมาณรังสีต่อทารกและเต้านมต่ำกว่า CTPA มาก และไม่ใช้สารทึบรังสีไอโอดีน'
      },
      note: 'ด้านซ้าย = Perfusion (Q) · ด้านขวา = Ventilation (V) · PE = Q แหว่งเป็นลิ่ม (Wedge) แต่ V ปกติ!',
      S: [
        { n: 1, name: 'Right Lung Perfusion (Q)', x: 20, y: 46 },
        { n: 2, name: 'Left Lung Perfusion (Q)', x: 36, y: 46 },
        { n: 3, name: 'Right Lung Ventilation (V)', x: 64, y: 46 },
        { n: 4, name: 'Left Lung Ventilation (V)', x: 80, y: 46 },
        { n: 5, name: 'Cardiac Impression (Left)', x: 35, y: 60 }
      ],
      L: ['pe_vq', 'copd_vq', 'rl_shunt', 'preop_split']
    },
    'lung.pet.ct': {
      id: 'lung.pet.ct', sys: 'lung', region: 'chest_pet', mod: 'PET/CT', modRaw: '18F-FDG Chest PET/CT',
      plane: 'Coronal MIP + Axial Fusion', level: 'SPN & Lung CA Staging',
      orient: { L: 'R', R: 'L', T: 'PET/CT', B: 'STAGING' },
      rp: {
        agent: '18F-FDG (Fluorodeoxyglucose) 350–400 MBq · หรือ 67Ga-Citrate 150 MBq (Sarcoid)',
        mech: 'เซลล์มะเร็งและเซลล์อักเสบ (Macrophage ใน TB/Sarcoid) ใช้กลูโคสสูงผ่าน GLUT-1 และถูกกักในเซลล์หลัง Phosphorylation',
        timing: 'นอนพักเงียบ ๆ ในห้องมืดหลังฉีด 60 นาทีจึงเริ่มสแกน (67Ga ถ่ายที่ 48 & 72 ชม.)',
        dose: '350–400 MBq 18F-FDG IV',
        prep: 'งดอาหาร/น้ำหวานอย่างน้อย 6 ชม. (ตรวจระดับน้ำตาล <150–200 mg/dL) · งดออกกำลังกายหนัก 24 ชม.'
      },
      compare: {
        anatMod: 'Chest X-Ray / CT Chest',
        anatTitle: 'CT เห็นขนาดก้อนและต่อมน้ำเหลือง แต่ต่อมขนาด <1 cm อาจมีมะเร็งซ่อนอยู่ หรือต่อมโตอาจแค่อักเสบ',
        physioTitle: '18F-FDG PET/CT — บอก Metabolic Activity & Staging แม่นยำ ลดการผ่าตัดที่ไม่จำเป็น!',
        whyNuk: 'PET/CT เปลี่ยนแผนการรักษามะเร็งปอดได้ถึง 20–40% โดยตรวจพบต่อมน้ำเหลือง Mediastinal (N2/N3) หรือการแพร่กระจายไปต่อมหมวกไต/กระดูกตั้งแต่แรก ช่วยเลี่ยงการผ่าตัดเปิดอกที่ไร้ประโยชน์'
      },
      note: 'Operable Stage I = ก้อนเดียวไม่มี N2/N3/M1 · Inoperable = มีจุดร้อนที่ Hilum / Paratracheal / Distant Mets',
      S: [
        { n: 1, name: 'Right Lung Field', x: 34, y: 42 },
        { n: 2, name: 'Left Lung Field', x: 66, y: 42 },
        { n: 3, name: 'Right Hilum & Paratracheal Nodes', x: 46, y: 36 },
        { n: 4, name: 'Myocardium (Physiological FDG)', x: 58, y: 52 },
        { n: 5, name: 'Liver Reference Background', x: 38, y: 74 }
      ],
      L: ['spn_pet', 'lung_staging', 'tb_sarcoid']
    },

    /* 5. RENAL */
    'renal.dmsa': {
      id: 'renal.dmsa', sys: 'renal', region: 'static', mod: 'Static', modRaw: '99mTc-DMSA Static Renal',
      plane: 'Posterior + Oblique Views', level: 'Cortical Integrity & Split Function',
      orient: { L: 'L', R: 'R', T: 'POST', B: 'SPLIT %' },
      rp: {
        agent: '99mTc-DMSA (Dimercaptosuccinic Acid)',
        mech: 'จับแน่นที่เซลล์ Proximal convoluted tubule ใน Renal cortex (คงตัวนาน ไม่ถูกขับออกเร็วเหมือน MAG3)',
        timing: 'ถ่ายภาพ Posterior, Anterior และ Oblique ที่ 2–4 ชม. หลังฉีด',
        dose: '80 MBq IV (ผู้ใหญ่) · ลดตามน้ำหนักในเด็ก',
        prep: 'ดื่มน้ำปกติ (ไม่ Overhydrate) · หลัง UTI ในเด็กต้องให้ยาปฏิชีวนะป้องกันและรอครบ 6 เดือนก่อนทำ DMSA!'
      },
      compare: {
        anatMod: 'Renal Ultrasound / MRI',
        anatTitle: 'US เห็นรูปร่างไตและ Hydronephrosis แต่ประเมิน % การทำงานแยกข้างและแผลเป็นขนาดเล็กได้ไม่แม่นเท่า',
        physioTitle: '99mTc-DMSA — มาตรฐานทองคำตรวจ Cortical Scar & Split Renal Function (ปกติ 45–55%)',
        whyNuk: 'DMSA คำนวณสัดส่วนการทำงานของไตซ้าย–ขวาด้วยวิธี Geometric mean ได้แม่นยำ ถ้าไตที่บวมน้ำทำงานเหลือ <15% ศัลยแพทย์จะพิจารณาตัดไตออกแทนการผ่าตัดซ่อม'
      },
      note: 'ภาพ Posterior: ไตซ้ายอยู่ซ้ายมือผู้ดู (L) · ไตขวาอยู่ขวามือผู้ดู (R) · ปกติ Split function 45–55%',
      S: [
        { n: 1, name: 'Left Kidney Cortex (Post View = Left)', x: 32, y: 46 },
        { n: 2, name: 'Right Kidney Cortex (Post View = Right)', x: 68, y: 50 },
        { n: 3, name: 'Upper Pole', x: 32, y: 31 },
        { n: 4, name: 'Lower Pole', x: 32, y: 63 },
        { n: 5, name: 'Split Function Box (45–55%)', x: 50, y: 84 }
      ],
      L: ['cortical_scar', 'gross_hydro', 'horseshoe', 'transplant_renal']
    },
    'renal.mag3': {
      id: 'renal.mag3', sys: 'renal', region: 'dynamic', mod: 'Dynamic', modRaw: '99mTc-MAG3 + Lasix Renogram',
      plane: 'Dynamic Scan + 3 Time-Activity Curves', level: 'Obstruction vs Saggy Pelvis',
      orient: { L: 'L', R: 'R', T: 'POST', B: 'TIME (m)' },
      rp: {
        agent: '99mTc-MAG3 (Mercaptoacetyltriglycine) + IV Furosemide (Lasix)',
        mech: 'ขับออกทาง Tubular secretion อย่างรวดเร็ว (~90%) ดีกว่า DTPA โดยเฉพาะในเด็กเล็กและไตเสื่อม',
        timing: 'ถ่าย Dynamic ต่อเนื่อง 20–30 นาที · ฉีด Furosemide (Lasix) ก่อนหรือนาทีที่ 15 เพื่อทดสอบการชะล้าง (Washout)',
        dose: '100 MBq IV (ผู้ใหญ่) · ลดตามน้ำหนักในเด็ก',
        prep: 'ดื่มน้ำให้เพียงพอก่อนตรวจ (Well hydrated) และปัสสาวะก่อนเริ่มสแกน'
      },
      compare: {
        anatMod: 'Renal Ultrasound (Dilated Pelvis)',
        anatTitle: 'US เห็นกรวยไตขยายโต (Hydronephrosis) แต่แยกไม่ได้ว่าอุดกั้นจริงหรือแค่กรวยไตหย่อนยาน!',
        physioTitle: 'MAG3 + Lasix Renogram — กราฟ 3 แบบแยก True PUJ Obstruction vs Saggy Pelvis ชัดเจน!',
        whyNuk: 'การผ่าตัด Pyeloplasty ในกรวยไตที่แค่หย่อน (Non-obstructed saggy extrarenal pelvis) ไม่ช่วยผู้ป่วยเลย MAG3 + Lasix พิสูจน์การทำงานจริง: ถ้าลงเร็วหลัง Lasix = ไม่ต้องผ่า!'
      },
      note: 'กราฟ 3 เส้นสำคัญ: เขียว = ปกติ (ขึ้นเร็วลงเร็ว) · แดง = True PUJ Obstruction (พุ่งค้างหลัง Lasix) · เหลือง = Saggy Pelvis (ค้างตอนแรกแล้วดิ่งลงเร็วหลัง Lasix!)',
      S: [
        { n: 1, name: 'Normal Curve (Peak 3–5m, Rapid Washout)', x: 42, y: 66 },
        { n: 2, name: 'True PUJ Obstruction (Rising/Plateau)', x: 78, y: 40 },
        { n: 3, name: 'Saggy Extrarenal Pelvis (Drops post-Lasix)', x: 76, y: 64 },
        { n: 4, name: 'Lasix (Furosemide) Injection Marker', x: 56, y: 28 }
      ],
      L: ['puj_obstruct', 'saggy_pelvis']
    },
    'renal.irc': {
      id: 'renal.irc', sys: 'renal', region: 'dynamic', mod: 'Reflux', modRaw: 'Indirect Radionuclide Cystography',
      plane: 'Posterior Voiding Phase + Curve', level: 'Vesicoureteral Reflux (VUR)',
      orient: { L: 'L', R: 'R', T: 'VOIDING', B: 'BLADDER' },
      rp: {
        agent: '99mTc-MAG3 (ต่อท้าย Dynamic Renogram)',
        mech: 'ไม่ต้องใส่สายสวนปัสสาวะ! รอให้รังสีลงกระเพาะปัสสาวะเต็ม แล้วถ่ายภาพขณะเด็กยืน/นั่งปัสสาวะหน้ากล้อง',
        timing: 'ถ่ายต่อเนื่องขณะถ่ายปัสสาวะ (Micturition frames + Time-Activity curve)',
        dose: 'ใช้โดสเดียวกับ MAG3 (ไม่ต้องฉีดเพิ่ม)',
        prep: 'เหมาะในเด็กที่ฝึกขับถ่ายได้แล้ว (Toilet-trained) · รังสีต่ำกว่า MCUG มาก'
      },
      compare: {
        anatMod: 'Fluoroscopic MCUG (VCUG)',
        anatTitle: 'MCUG เห็นรายละเอียดท่อปัสสาวะ (เช่น PUV) แต่ต้องใส่สายสวนและรับรังสีสูงกว่า',
        physioTitle: 'Indirect Cystography — ไม่ต้องสวนปัสสาวะ จับ Spike รังสีที่ไหลย้อนขึ้นไตตอนเบ่งฉี่!',
        whyNuk: 'ใช้ติดตาม Grade 4 VUR ในเด็ก (ซึ่งเสี่ยงต่อแผลเป็นไตและความดันสูงตอนโต) ได้อย่างเป็นมิตรกับเด็กและให้ปริมาณรังสีน้อยกว่า MCUG หลายสิบเท่า'
      },
      note: 'ขณะกระเพาะปัสสาวะลดระดับลง ถ้ากราฟไตพุ่งขึ้น (Spike) = มีปัสสาวะไหลย้อน (VUR)!',
      S: [
        { n: 1, name: 'Left Kidney ROI', x: 26, y: 32 },
        { n: 2, name: 'Right Kidney ROI', x: 46, y: 34 },
        { n: 3, name: 'Urinary Bladder Emptying', x: 36, y: 66 },
        { n: 4, name: 'VUR Spike on Voiding Curve', x: 76, y: 46 }
      ],
      L: ['vur_reflux']
    },

    /* 6. BRAIN */
    'brain.datscan': {
      id: 'brain.datscan', sys: 'brain', region: 'dat', mod: 'SPECT', modRaw: '123I-FP-CIT (DaTscan) / 18F-DOPA',
      plane: 'Axial Striatum Level', level: 'Presynaptic Dopamine Transporter',
      orient: { L: 'R', R: 'L', T: 'ANT', B: 'POST' },
      rp: {
        agent: '123I-Ioflupane (FP-CIT, Cocaine analogue) 185 MBq · หรือ 18F-DOPA PET 250 MBq',
        mech: 'จับจำเพาะกับ Presynaptic Dopamine Transporters (DaT) ใน Striatum (Caudate + Putamen)',
        timing: 'ถ่าย SPECT ที่ 3–6 ชม. หลังฉีด',
        dose: '185 MBq 123I-FP-CIT IV',
        prep: 'บล็อกไทรอยด์ด้วย Potassium Iodide (KI) ก่อนฉีด · หยุดยาที่แย่งจับ DaT (เช่น Amphetamine, Bupropion, Cocaine)'
      },
      compare: {
        anatMod: 'MRI Brain (Basal Ganglia)',
        anatTitle: 'MRI สมองในโรค Parkinson & DLB ระยะแรกจะดู “ปกติสมบูรณ์” ไม่เห็นความผิดปกติ!',
        physioTitle: 'DaTscan — เห็น Striatum หดจากรูป “ลูกน้ำ (Comma)” เหลือแค่ “จุด (Period/Dot)”!',
        whyNuk: 'แยก Parkinson’s Disease / DLB (DaTscan ผิดปกติ) ออกจาก Essential Tremor / Drug-induced Parkinsonism / Alzheimer’s (DaTscan ปกติ) ได้ตั้งแต่ระยะแรกก่อนอาการชัดเจน!'
      },
      note: 'ปกติ = ลูกน้ำสมมาตร (Comma) · Parkinson/DLB = เสีย Putamen เหลือแต่หัว Caudate เป็นจุด (Dot/Period)!',
      S: [
        { n: 1, name: 'Right Caudate Head', x: 40, y: 40 },
        { n: 2, name: 'Right Putamen (Comma Tail)', x: 33, y: 52 },
        { n: 3, name: 'Left Caudate Head', x: 60, y: 40 },
        { n: 4, name: 'Left Putamen (Comma Tail)', x: 67, y: 52 }
      ],
      L: ['parkinson_dlb']
    },
    'brain.fdg.spect': {
      id: 'brain.fdg.spect', sys: 'brain', region: 'neuro_pet', mod: 'PET/SPECT', modRaw: '18F-FDG PET / 99mTc-HMPAO SPECT',
      plane: 'Axial Cortex & Temporal Lobes', level: 'Dementia · Epilepsy · Neuro-Onco',
      orient: { L: 'R', R: 'L', T: 'ANT', B: 'POST' },
      rp: {
        agent: '99mTc-HMPAO (500 MBq SPECT) · 18F-FDG (250 MBq PET)',
        mech: 'HMPAO = ผ่าน BBB จับตาม Regional Cerebral Blood Flow · FDG = วัด Cerebral Glucose Metabolism',
        timing: 'ฉีดในห้องมืดเงียบสงบ ตาเปิด/ปิดตามโปรโตคอล (ลดสิ่งเร้า) แล้วถ่ายที่ 30–60 นาที',
        dose: '500 MBq 99mTc-HMPAO · 250 MBq 18F-FDG',
        prep: 'งดอาหาร 4–6 ชม. สำหรับ FDG · งดคาเฟอีน/แอลกอฮอล์ · สำหรับ Ictal Epilepsy ต้องฉีดทันทีที่เริ่มชัก!'
      },
      compare: {
        anatMod: 'CT / MRI Brain',
        anatTitle: 'หลังฉายแสงสมองหรือในผู้ป่วย HIV+ ที่มี Ring-enhancing lesion — CT/MRI แยกเนื้องอกกับแผลตาย/ฝีได้ยาก',
        physioTitle: 'Brain FDG PET / HMPAO — แยก Tumor Recurrence (Hot) vs Radionecrosis (Cold) & Lymphoma vs Toxo!',
        whyNuk: 'ในลมชักดื้อยา (Intractable epilepsy) ที่ MRI ปกติ Interictal FDG PET ชี้จุดกำเนิดชัก (Hypometabolism) เพื่อวางแผนผ่าตัด และใน HIV+ ช่วยแยก CNS Lymphoma (FDG-Hot) จาก Toxoplasmosis (FDG-Cold)'
      },
      note: 'ปกติเปลือกสมอง (Cortex) และ Basal ganglia จับ FDG/HMPAO เข้มสมมาตรสองข้าง',
      S: [
        { n: 1, name: 'Frontal Cortex', x: 50, y: 22 },
        { n: 2, name: 'Temporo-Parietal Cortex (R)', x: 24, y: 56 },
        { n: 3, name: 'Temporo-Parietal Cortex (L)', x: 76, y: 56 },
        { n: 4, name: 'Occipital Cortex (Visual)', x: 50, y: 80 },
        { n: 5, name: 'Basal Ganglia & Thalamus', x: 50, y: 48 }
      ],
      L: ['alzheimer', 'epilepsy_focus', 'tumor_vs_rad', 'hiv_cns']
    },

    'brain.cbf': {
      id: 'brain.cbf', sys: 'brain', region: 'cbf', mod: 'SPECT', modRaw: '99mTc-HMPAO Cerebral Perfusion',
      plane: 'Anterior Planar + Axial SPECT', level: 'Cerebral Blood Flow',
      orient: { L: 'R', R: 'L', T: 'ANT', B: 'AXIAL' },
      rp: {
        agent: '99mTc-HMPAO (Exametazime) · 500 MBq',
        mech: 'Lipophilic ผ่าน blood–brain barrier แล้วถูกขังในเซลล์สมองตามสัดส่วนการไหลเวียนเลือด (ภาพ "ล็อก" ไว้ตอนฉีด)',
        timing: 'ฉีดในห้องเงียบ แสงสลัว หลับตา · ถ่ายได้ตั้งแต่ 15 นาทีถึงหลายชั่วโมง (ไม่เปลี่ยนแปลง)',
        dose: '500 MBq IV',
        prep: 'ไม่ต้องงดอาหาร · Brain death: ฉีดที่ ICU แล้วนำไปถ่าย ไม่ถูกรบกวนจากยากล่อมประสาท/hypothermia'
      },
      compare: {
        anatMod: 'CT / MRI Brain',
        anatTitle: 'CT ช่วงแรกของ stroke อาจยังปกติ และบอกไม่ได้ว่ายังมีเลือดไปเลี้ยงสมองหรือไม่',
        physioTitle: 'HMPAO SPECT — เห็นการไหลเวียนเลือดสมองจริง ทั้ง CVA และการไม่มีเลือดเลี้ยงสมองเลย',
        whyNuk: 'CBF study บอก "การทำงาน" ไม่ใช่ "รูปร่าง" ใช้ประเมินขอบเขต CVA ก่อน/หลังผ่าตัดสมอง และใช้เป็น ancillary test ยืนยัน brain death เมื่อ clinical exam เชื่อถือไม่ได้'
      },
      note: 'ซ้าย = Normal perfusion (เปลือกสมองและ basal ganglia จับสมมาตร) · ขวา = Axial SPECT เทียบซีก',
      S: [
        { n: 1, name: 'Cerebral Cortex (Normal Perfusion)', x: 28, y: 30 },
        { n: 2, name: 'Basal Ganglia / Thalamus', x: 28, y: 44 },
        { n: 3, name: 'Cerebellum', x: 28, y: 62 },
        { n: 4, name: 'Scalp & Nasal Region (External Carotid)', x: 28, y: 76 },
        { n: 5, name: 'MCA Territory (Axial)', x: 64, y: 44 }
      ],
      L: ['cva_perfusion', 'brain_death']
    },

    /* 7. GI & HEPATOBILIARY */
    'gi.hida': {
      id: 'gi.hida', sys: 'gi', region: 'hida', mod: 'Dynamic', modRaw: '99mTc-HIDA Cholescintigraphy',
      plane: 'Anterior Abdomen (0–60m)', level: 'Liver → CBD → GB → Duodenum',
      orient: { L: 'R', R: 'L', T: 'ANT', B: '60 MIN' },
      rp: {
        agent: '99mTc-HIDA (Iminodiacetic Acid — Bilirubin analogue)',
        mech: 'เซลล์ตับ (Hepatocytes) ดูดซึมและขับออกทางน้ำดีเหมือน Bilirubin → CBD → ถุงน้ำดี → ลำไส้เล็ก',
        timing: 'ถ่าย Dynamic ต่อเนื่อง 0–60 นาที (ถ้าไม่เห็นถุงน้ำดีที่ 60 นาที อาจให้ Morphine หรือถ่ายช้าถึง 4 ชม.)',
        dose: '150 MBq IV',
        prep: 'งดอาหาร 4–6 ชม. (แต่อย่างดนานเกิน 24 ชม. เพราะถุงน้ำดีจะเต็มจนรังสีเข้าไม่ได้ → False positive!)'
      },
      compare: {
        anatMod: 'RUQ Ultrasound / MRCP',
        anatTitle: 'US เห็นนิ่วและผนังถุงน้ำดีหนา แต่หลังผ่าตัดเห็นแค่ถุงน้ำ (Fluid collection) ไม่รู้ว่าเป็นน้ำดีรั่วหรือเลือดเก่า',
        physioTitle: '99mTc-HIDA — ยืนยัน Cystic duct อุดตัน (Acute Cholecystitis) และพิสูจน์ Active Bile Leak!',
        whyNuk: 'HIDA มีความไวสูงที่สุด (>95%) ใน Acute Cholecystitis (ไม่เห็นถุงน้ำดีเลย) และเป็นวิธีเดียวที่แสดงการรั่วของน้ำดีแบบ Real-time หลังผ่าตัดส่องกล้องถุงน้ำดี (LC)'
      },
      note: 'ปกติ: ตับสว่างนาทีที่ 5 → CBD & ถุงน้ำดีนาทีที่ 15–30 → ลำไส้เล็ก (Duodenum) ภายใน 60 นาที',
      S: [
        { n: 1, name: 'Liver Parenchyma', x: 34, y: 30 },
        { n: 2, name: 'Common Bile Duct (CBD)', x: 46, y: 48 },
        { n: 3, name: 'Gallbladder (Visualized <60m)', x: 34, y: 54 },
        { n: 4, name: 'Duodenum / Small Bowel', x: 64, y: 66 }
      ],
      L: ['acute_chole', 'bile_leak']
    },
    'gi.meckel': {
      id: 'gi.meckel', sys: 'gi', region: 'hida', mod: 'Dynamic', modRaw: '99mTcO4⁻ Meckel’s Scan',
      plane: 'Anterior Abdomen (Serial 0–60m)', level: 'Ectopic Gastric Mucosa',
      orient: { L: 'R', R: 'L', T: 'ANT', B: 'RLQ' },
      rp: {
        agent: '99mTc-Pertechnetate (99mTcO4⁻)',
        mech: 'จับจำเพาะกับ Mucin-secreting cells ของเยื่อบุกระเพาะอาหาร (ทั้งกระเพาะจริงและ Ectopic gastric mucosa ใน Meckel’s)',
        timing: 'ถ่าย Dynamic 60 นาที — จุด Meckel’s ต้องโผล่ “พร้อมกับกระเพาะอาหาร” และอยู่นิ่งที่ RLQ',
        dose: '400 MBq IV (ผู้ใหญ่) · ลดตามน้ำหนักในเด็ก',
        prep: 'งดอาหาร 6 ชม. + ให้ H2-Blocker (Cimetidine/Famotidine) ก่อนตรวจเพื่อลดการหลั่งรังสีออกจากเยื่อบุกระเพาะ!'
      },
      compare: {
        anatMod: 'Barium Follow-Through / CT',
        anatTitle: 'Barium/CT มักมองไม่เห็นติ่งเล็ก ๆ ในลำไส้เล็ก และบอกไม่ได้ว่ามีเยื่อบุกระเพาะอาหารหรือไม่',
        physioTitle: 'Meckel’s Scan — จับเฉพาะติ่งที่มี Functioning Gastric Mucosa (ตัวการที่ทำให้เลือดออก!)',
        whyNuk: 'Meckel’s diverticulum ที่มีเลือดออกทางทวารหนักไม่เจ็บ (Painless LGIB) ในเด็ก/วัยรุ่นเกือบทั้งหมดเกิดจากกรดของ Ectopic gastric mucosa ซึ่ง 99mTcO4⁻ ตรวจพบได้อย่างจำเพาะ'
      },
      note: 'เกณฑ์บวก: จุดร้อนคงที่บริเวณ RLQ ที่ปรากฏเวลาเดียวกับกระเพาะอาหาร (อย่าสับสนกับท่อไต/กระเพาะปัสสาวะ)',
      S: [
        { n: 1, name: 'Stomach (Physiological Uptake)', x: 62, y: 30 },
        { n: 2, name: 'RLQ Meckel’s Region', x: 36, y: 62 },
        { n: 3, name: 'Urinary Bladder', x: 50, y: 84 }
      ],
      L: ['meckel_div']
    },
    'gi.bleed.empty': {
      id: 'gi.bleed.empty', sys: 'gi', region: 'gi_other', mod: 'Multi-GI', modRaw: 'RBC Bleed · Emptying · WBC · Spleen',
      plane: 'Anterior Abdomen', level: 'Functional GI Studies',
      orient: { L: 'R', R: 'L', T: 'ANT', B: 'GI LAB' },
      rp: {
        agent: '99mTc-RBC (400 MBq) · 99mTc-Colloid (12 MBq) · 99mTc-HMPAO WBC (200 MBq) · Denatured RBC (100 MBq)',
        mech: 'RBC = เลือดรั่วเข้าลำไส้ · Colloid = วัด Gastric emptying (Solid T½ <90m, Liquid <30m) · WBC = ลำไส้อักเสบ · Denatured RBC = ม้ามจับทำลาย',
        timing: 'Bleed ถ่ายต่อเนื่อง 60–90 นาที · Emptying ถ่ายทุก 30 นาทีถึง 2–4 ชม. · WBC 1 & 3 ชม. · Spleen 15–30 นาที',
        dose: 'RBC 400 MBq · Emptying 12 MBq · WBC 200 MBq · Denatured RBC 100 MBq',
        prep: 'Gastric Emptying งดอาหาร 6 ชม. และหยุดยาเร่ง/ชะลอลำไส้ · Spleen scan อุ่นเม็ดเลือดแดงที่ 49.5°C เพื่อทำให้เสียสภาพ'
      },
      compare: {
        anatMod: 'CT Angiography / Barium / Colonoscopy',
        anatTitle: 'CTA ต้องมีเลือดออกเร็ว >0.5 mL/min และถ่ายได้แค่ชั่วขณะเดียว · Barium บอกไม่ได้ว่า Crohn’s ยัง Active ไหม',
        physioTitle: 'GI Nuclear Med — จับเลือดออกช้า (0.1 mL/min) ต่อเนื่องเป็นชั่วโมง + วัดความเร็วกระเพาะ + จับ Crohn’s/Splenunculus!',
        whyNuk: 'เลือดออกในลำไส้มักออกเป็นพัก ๆ (Intermittent) การใช้ 99mTc-RBC ถ่ายต่อเนื่องได้นานหลายชั่วโมงช่วยจับจังหวะเลือดออกได้ไวกว่า CTA และ Denatured RBC ยืนยันก้อนม้ามเสริม (Splenunculus) โดยไม่ต้องผ่าตัด!'
      },
      note: 'รวม 4 การตรวจ GI สำคัญ: GI Bleed (RBC) · Gastroparesis (Colloid) · Active Crohn’s (WBC) · Splenunculus (Denatured RBC)',
      S: [
        { n: 1, name: 'Stomach (Gastric Emptying ROI)', x: 60, y: 28 },
        { n: 2, name: 'Spleen / LUQ (Denatured RBC)', x: 74, y: 34 },
        { n: 3, name: 'Terminal Ileum / RLQ (Crohn’s WBC)', x: 34, y: 64 },
        { n: 4, name: 'Descending/Sigmoid Colon (GI Bleed)', x: 66, y: 66 },
        { n: 5, name: 'Aorta & Iliac Vessels (RBC Pool)', x: 50, y: 52 }
      ],
      L: ['gi_bleed', 'gastroparesis', 'crohn_wbc', 'splenunculus']
    },

    /* 8. BREAST, LYMPHATICS, ONCOLOGY PET/CT & PITFALLS */
    'onco.slnb': {
      id: 'onco.slnb', sys: 'onco', region: 'lymph', mod: 'Lympho', modRaw: '99mTc-Nanocolloid SLNB & Lymphatics',
      plane: 'Breast/Axilla SLNB & Lower Limb', level: 'Lymphatic Drainage Mapping',
      orient: { L: 'R', R: 'L', T: 'ANT', B: 'LYMPH' },
      rp: {
        agent: '99mTc-Nanocolloid (ขนาดอนุภาค 5–80 nm)',
        mech: 'ฉีดเข้าชั้นผิวหนัง (Intradermal) → ไหลเข้าท่อน้ำเหลืองไปติดค้างที่ต่อมน้ำเหลืองด่านแรก (Sentinel Lymph Node)',
        timing: 'ทำเช้าวันผ่าตัด (20 MBq) หรือบ่ายวันก่อนผ่าตัด (40 MBq) · ถ่ายที่ 15–30 นาที และทำเครื่องหมายบนผิวหนัง',
        dose: '20–40 MBq Intradermal (+ Blue dye & Gamma probe ในห้องผ่าตัด)',
        prep: 'ไม่ต้องเตรียมพิเศษ · ปิดบังจุดฉีด (Lead masking) เพื่อไม่ให้แสงจ้ากลบต่อมน้ำเหลืองใกล้เคียง'
      },
      compare: {
        anatMod: 'Mammogram / Axillary Ultrasound',
        anatTitle: 'US ดูได้แค่ขนาดต่อมน้ำเหลือง แต่ไม่รู้ว่าต่อมไหนคือ “ด่านแรก” ที่รับน้ำเหลืองจากก้อนมะเร็งโดยตรง',
        physioTitle: 'Lymphoscintigraphy — แสดงเส้นทางน้ำเหลืองจริง ชี้เป้า Sentinel Node ลดการเลาะรักแร้เกินจำเป็น!',
        whyNuk: 'การเลาะเฉพาะ Sentinel Node แทนการเลาะต่อมน้ำเหลืองรักแร้ทั้งหมด (ALND) ช่วยลดภาวะแขนบวม (Lymphedema) ได้มหาศาล และในขาบวมยังแยก Lymphedema จากหลอดเลือดดำอุดตันได้ชัดเจน'
      },
      note: 'ซ้าย = Breast/Melanoma SLNB (Injection site + Lymphatic track → Sentinel node) · ขวา = Lower Limb Lymphoscintigraphy',
      S: [
        { n: 1, name: 'Intradermal Injection Site (Masked)', x: 24, y: 54 },
        { n: 2, name: 'Lymphatic Channel Track', x: 28, y: 42 },
        { n: 3, name: 'Axillary Sentinel Lymph Node', x: 34, y: 30 },
        { n: 4, name: 'Normal Inguinal Nodes (Lower Limb)', x: 74, y: 36 },
        { n: 5, name: 'Interdigital Toe Injection (1st–2nd)', x: 74, y: 84 }
      ],
      L: ['slnb_breast', 'lymphedema', 'scintimammo']
    },
    'onco.lymphoma': {
      id: 'onco.lymphoma', sys: 'onco', region: 'pet_onco', mod: 'PET/CT', modRaw: '18F-FDG PET/CT Lymphoma',
      plane: 'Baseline vs Post-Chemo (6 Cycles)', level: 'Staging & Interim Response',
      orient: { L: 'PRE', R: 'POST', T: 'FDG MIP', B: 'RESPONSE' },
      rp: {
        agent: '18F-FDG (350–400 MBq ผู้ใหญ่ · ลดตามน้ำหนักในเด็ก)',
        mech: 'เซลล์มะเร็งต่อมน้ำเหลือง (HD / High-grade NHL) แบ่งตัวเร็วมากและจับ FDG สูง → ใช้ Deauville 5-point scale ประเมินผลรักษา',
        timing: 'ตรวจก่อนรักษา (Baseline) และตรวจซ้ำหลังเคมีบำบัด 2–3 รอบ (Interim) หรือครบ 6 รอบ (End-of-treatment)',
        dose: '350–400 MBq IV (สแกนที่ 60 นาที)',
        prep: 'งดอาหาร 6 ชม. · นอนพักนิ่งในห้องมืดอุ่น ๆ · ตรวจระดับน้ำตาลก่อนฉีด'
      },
      compare: {
        anatMod: 'CT Chest / Abdomen (Size Only)',
        anatTitle: 'หลังให้เคมีบำบัด ก้อนต่อมน้ำเหลืองในอกอาจยังเหลือเป็นพังผืด (Residual mass) บน CT แยกไม่ออกว่าตายหรือยัง!',
        physioTitle: '18F-FDG PET/CT — บอก Metabolic Response ได้ทันที ถ้าก้อนไม่จับ FDG แล้ว = หายขาด (CMR)!',
        whyNuk: 'ใน Hodgkin Lymphoma และ DLBCL ขนาดก้อนบน CT ยุบช้ากว่าเมแทบอลิซึมมาก Interim PET ช่วยตัดสินใจได้ตั้งแต่รอบที่ 2–3 ว่าจะลดความแรงยา (ลดพิษ) หรือปรับสูตรยาใหม่'
      },
      note: 'ซ้าย = Baseline (ต่อมน้ำเหลืองคอ/อก/ท้องร้อนจัด) · ขวา = หลังเคมีบำบัด (เหลือเฉพาะ Uptake ปกติในสมองและกระเพาะปัสสาวะ!)',
      S: [
        { n: 1, name: 'Baseline Mediastinal / Neck Mass', x: 28, y: 34 },
        { n: 2, name: 'Baseline Abdominal Nodes', x: 28, y: 54 },
        { n: 3, name: 'Post-Chemo Cleared Thorax', x: 72, y: 34 },
        { n: 4, name: 'Physiological Brain & Bladder', x: 72, y: 74 }
      ],
      L: ['lymphoma_resp']
    },
    'onco.pitfalls': {
      id: 'onco.pitfalls', sys: 'onco', region: 'pet_onco', mod: 'PET Pitfalls', modRaw: '18F-FDG PET Artifacts & Pitfalls',
      plane: 'Whole-Body Coronal MIP', level: 'High-Yield Exam Traps!',
      orient: { L: 'R', R: 'L', T: 'MIP', B: 'PITFALLS' },
      rp: {
        agent: '18F-FDG (Glucose Analogue)',
        mech: 'ทุกเนื้อเยื่อที่ใช้กลูโคสสูง (สมอง, หัวใจ, กล้ามเนื้อที่ขยับ, ไขมันสีน้ำตาล, การอักเสบ) จะจับ FDG ได้โดยไม่ใช่มะเร็ง!',
        timing: 'ช่วง 60 นาทีหลังฉีด (Uptake phase) สำคัญที่สุด — ห้ามพูด ห้ามเคี้ยว ห้ามเดิน ห้ามหนาว!',
        dose: '350–400 MBq IV',
        prep: 'งดอาหาร 6 ชม. · คุมเบาหวาน (Glucose <150–200) · ห้องพักต้องอุ่นและเงียบ · ตรวจสาย IV ให้ดีป้องกัน Extravasation'
      },
      compare: {
        anatMod: 'CT / Clinical Correlation',
        anatTitle: 'ถ้าดู PET อย่างเดียวโดยไม่เทียบ CT และประวัติ อาจอ่าน Brown fat หรือ Vocal cord ผิดเป็นมะเร็ง!',
        physioTitle: 'PET/CT Fusion + รู้จัก 5 Pitfalls คลาสสิก = อ่านฟิล์ม PET ได้แม่นยำ 100%!',
        whyNuk: 'การเข้าใจ Physiological uptake & Artifacts (พูดคุย, เบาหวานคุมไม่ดี, Brown fat, ฉีดรั่ว Tissued) เป็นหัวใจสำคัญที่สุดในการลด False Positive และ False Negative ของ PET/CT'
      },
      note: 'คลิกเลือกแต่ละ Pitfall ด้านขวาเพื่อดูตำแหน่งและกลไกหลอกตาบนภาพ FDG PET!',
      S: [
        { n: 1, name: 'Brain (Intense Physiological FDG)', x: 50, y: 12 },
        { n: 2, name: 'Larynx / Vocal Cords', x: 50, y: 24 },
        { n: 3, name: 'Supraclavicular / Neck (BAT/Muscle)', x: 38, y: 28 },
        { n: 4, name: 'Heart & Kidneys / Bladder', x: 54, y: 42 },
        { n: 5, name: 'Antecubital Injection Site', x: 24, y: 50 }
      ],
      L: ['pitfall_vocal', 'pitfall_dm', 'pitfall_bat', 'pitfall_extrav', 'pitfall_physio']
    },

    /* 9. HEAD & NECK · VASCULAR (Frank p82–87, p139–141) */
    'hn.pet': {
      id: 'hn.pet', sys: 'hn', region: 'hn_pet', mod: 'PET/CT', modRaw: '18F-FDG Head & Neck PET/CT',
      plane: 'Coronal MIP Head–Neck–Chest', level: 'Tumour Staging',
      orient: { L: 'R', R: 'L', T: 'ANT', B: 'MIP' },
      rp: {
        agent: '18F-FDG 350 MBq',
        mech: 'Glucose analogue → GLUT → hexokinase phosphorylation ติดค้างในเซลล์ที่ใช้กลูโคสสูง (มะเร็ง, อักเสบ, กล้ามเนื้อที่ทำงาน)',
        timing: 'ฉีดแล้วนอนพักเงียบ ๆ ในห้องมืด 60 นาที แล้วสแกน',
        dose: '350 MBq IV',
        prep: 'งดอาหาร 6 ชม. · คุมน้ำตาล · ห้ามพูด/เคี้ยวหมากฝรั่งระหว่างรอ (กัน vocal cord & กล้ามเนื้อเคี้ยวร้อนหลอก) · ห้ามในหญิงตั้งครรภ์'
      },
      compare: {
        anatMod: 'CT Neck / Laryngoscopy',
        anatTitle: 'CT เห็นต่อมน้ำเหลืองโตและสายเสียงบวม แต่ยังไม่รู้ว่าต้นตอมะเร็งซ่อนอยู่ตรงไหน',
        physioTitle: 'FDG PET/CT — เจอทั้งก้อนที่คอ primary ที่ซ่อนอยู่ และมะเร็งที่ไม่คาดคิด',
        whyNuk: 'ในหนังสือ ผู้ป่วยมาด้วยก้อนที่คอ PET พบทั้งก้อน primary ที่ลิ้น และมะเร็งเต้านมที่ไม่มีใครคาดคิด แสดงพลังของ PET ในการหามะเร็งทั้งตัว'
      },
      note: 'ปกติ FDG จับสมอง ต่อมทอนซิล/lymphoid tissue และกล้ามเนื้อเคี้ยวได้บ้าง · ต้องเทียบ CT fusion ทุกครั้ง',
      S: [
        { n: 1, name: 'Brain (Physiological FDG)', x: 50, y: 12 },
        { n: 2, name: 'Base of Tongue / Oropharynx', x: 50, y: 30 },
        { n: 3, name: 'Larynx / Vocal Cords', x: 50, y: 42 },
        { n: 4, name: 'Level II Cervical Nodes', x: 38, y: 36 },
        { n: 5, name: 'Mediastinum & Heart', x: 50, y: 70 }
      ],
      L: ['neck_unknown_primary', 'vocal_cord_ca', 'neck_lymphoma']
    },
    'hn.dacryo': {
      id: 'hn.dacryo', sys: 'hn', region: 'lacrimal', mod: 'Dynamic', modRaw: '99mTcO4⁻ Lacrimal Drainage Scintigraphy',
      plane: 'Anterior Pinhole (Both Eyes)', level: '0–20 min Clearance',
      orient: { L: 'R', R: 'L', T: 'ANT', B: 'PINHOLE' },
      rp: {
        agent: '99mTc-pertechnetate 4 MBq ต่อหยด',
        mech: 'หยอดเข้าตาข้างละ 1 หยด เช็ดส่วนเกินออก แล้วติดตามการไหลตามธรรมชาติผ่าน puncta → canaliculi → lacrimal sac → nasolacrimal duct → โพรงจมูก',
        timing: '16 เฟรม × 10 วินาที แล้วถ่ายที่ 5, 10, 15, 20 นาที ด้วย pinhole collimator',
        dose: '4 MBq ต่อตา (หยอดตา)',
        prep: 'ไม่ต้องเตรียมตัว · ข้อห้าม: ตั้งครรภ์'
      },
      compare: {
        anatMod: 'Dacryocystography (Contrast X-ray)',
        anatTitle: 'อัดสารทึบรังสีด้วยแรงดันจนท่อดูเหมือนเปิด (false patency)',
        physioTitle: 'Dacryoscintigraphy — ดูการไหลของน้ำตาตามธรรมชาติจริง',
        whyNuk: 'ไม่ต้องใส่สายหรืออัดแรงดัน ผู้ป่วยยอมรับได้ดีกว่า และบอกได้ว่าท่อทำงานจริงหรือไม่'
      },
      note: 'ปกติ tracer ไหลลงถึงโพรงจมูกทั้งสองข้างภายใน ~10–20 นาที',
      S: [
        { n: 1, name: 'Right Eye / Medial Canthus', x: 32, y: 26 },
        { n: 2, name: 'Left Eye / Medial Canthus', x: 68, y: 26 },
        { n: 3, name: 'Right Lacrimal Sac', x: 40, y: 42 },
        { n: 4, name: 'Left Nasolacrimal Duct', x: 60, y: 56 },
        { n: 5, name: 'Nasal Cavity (Drainage End-point)', x: 50, y: 76 }
      ],
      L: ['epiphora_block']
    },
    'hn.vascular': {
      id: 'hn.vascular', sys: 'hn', region: 'vascular', mod: 'WBC/PET', modRaw: '99mTc-HMPAO WBC / 18F-FDG Graft',
      plane: 'Anterior Abdomen + Coronal PET', level: 'Aortic Graft Infection',
      orient: { L: 'R', R: 'L', T: 'WBC', B: 'PET' },
      rp: {
        agent: '99mTc-HMPAO labelled WBC 200 MBq หรือ 18F-FDG 350 MBq',
        mech: 'WBC ที่ติดฉลากเดินทางไปสะสมที่จุดอักเสบติดเชื้อ · FDG จับในเซลล์อักเสบที่ใช้กลูโคสสูง',
        timing: 'WBC ถ่ายที่ 1 และ 3 ชม. · PET ถ่ายที่ 60 นาที',
        dose: 'WBC 200 MBq · FDG 350 MBq',
        prep: 'PET/CT งดอาหาร 6 ชม. · WBC ต้องเจาะเลือดผู้ป่วยไปติดฉลากก่อน'
      },
      compare: {
        anatMod: 'CT / Ultrasound',
        anatTitle: 'CT เห็น collection รอบ graft ชัด แต่แยก fibrosis จาก active inflammation ไม่ได้',
        physioTitle: 'WBC/FDG — เห็นการอักเสบติดเชื้อที่ graft จริง',
        whyNuk: 'ในหนังสือ WBC เห็นแค่จุดจาง ๆ กลางท้อง แต่ FDG PET จับเข้มชัดตรงตำแหน่งอักเสบ จึงช่วยตัดสินใจรักษาได้'
      },
      note: 'ซ้าย = WBC scan (ตับ ม้าม ไขกระดูกจับเป็นปกติ) · ขวา = FDG PET coronal',
      S: [
        { n: 1, name: 'Liver (Normal WBC)', x: 20, y: 34 },
        { n: 2, name: 'Spleen (Normal WBC — Hottest)', x: 36, y: 34 },
        { n: 3, name: 'Aortic Graft Course', x: 28, y: 58 },
        { n: 4, name: 'Iliac Limbs of Graft', x: 28, y: 76 },
        { n: 5, name: 'Peri-graft Region (PET)', x: 72, y: 58 }
      ],
      L: ['graft_infection']
    }
  };

  const LESIONS = {
    /* 1. BONE */
    bone_mets: {
      id: 'bone_mets', sys: 'bone', name: 'Multiple Bone Metastases', iconWord: 'METS',
      views: ['bone.wb.antpost'], pin: { 'bone.wb.antpost': [72, 34] },
      look: 'จุด Hot-spot หลายตำแหน่งกระจาย “ไม่เป็นระเบียบ (Random/Irregular)” ตามแกนกลางลำตัว (Axial skeleton: กระดูกสันหลัง ซี่โครง เชิงกราน กะโหลก)',
      why: 'เซลล์มะเร็ง (Prostate, Breast, Lung, Kidney, Thyroid) กระตุ้น Osteoblastic reaction รอบรอยโรค ทำให้จับ 99mTc-MDP สูง',
      pearl: 'ระวัง! Multiple Myeloma & Purely lytic RCC mets อาจไม่จับ MDP (False negative / Cold lesion) · 18F-NaF PET มีความไวสูงกว่า MDP',
      next: 'MRI Spine หากสงสัย Cord compression หรือ X-Ray/CT เฉพาะจุด'
    },
    superscan: {
      id: 'superscan', sys: 'bone', name: 'Superscan (Diffuse Mets / Metabolic)', iconWord: 'SUPER',
      views: ['bone.wb.antpost'], pin: { 'bone.wb.antpost': [28, 38] },
      look: 'โครงกระดูกแกนกลางสว่างเข้มมากผิดปกติจน “สวยเกินจริง” แต่ไม่เห็นเงาไต (Faint/Absent kidneys) และ Soft tissue พื้นหลังจางมาก!',
      why: 'กระดูกทั่วตัวดูดซับ 99mTc-MDP ไปเกือบหมดจนไม่เหลือรังสีไปขับออกทางไต',
      pearl: 'พบบ่อยสุดใน Metastatic Prostate CA (มักไม่สม่ำเสมอตาม Axial) vs Metabolic bone disease เช่น Hyperparathyroidism/Renal osteodystrophy (สม่ำเสมอรวมถึงกะโหลกและแขนขา)',
      next: 'ตรวจ PSA, Alkaline Phosphatase, Calcium/PTH'
    },
    rib_fx: {
      id: 'rib_fx', sys: 'bone', name: 'Linear Rib Fractures (Trauma)', iconWord: 'RIB FX',
      views: ['bone.wb.antpost'], pin: { 'bone.wb.antpost': [20, 34] },
      look: 'จุด Hot-spot เรียงต่อกันเป็น “เส้นตรง (Linear)” บนซี่โครงหลายซี่ติดกัน',
      why: 'แรงกระแทกที่หน้าอกทำให้ซี่โครงหักเรียงแนวเดียวกัน ต่างจาก Mets ที่มักกระจายสุ่มและวิ่งตามความยาวซี่โครง',
      pearl: 'ซักประวัติอุบัติเหตุ/CPR เสมอ! · รอยหักจะยังคงร้อนบน Bone scan ได้นาน 6–18 เดือน',
      next: 'Correlation กับประวัติ Trauma และ CXR'
    },
    stress_fx: {
      id: 'stress_fx', sys: 'bone', name: 'Occult Scaphoid / Tibial Stress Fracture', iconWord: 'STRESS',
      views: ['bone.wb.antpost', 'bone.peds', 'bone.3phase'],
      pin: { 'bone.wb.antpost': [23, 78], 'bone.peds': [25, 55], 'bone.3phase': [86, 62] },
      look: 'จุด Hot-spot เข้มเฉพาะที่ (Focal) บนกระดูกหน้าแข้ง (Mid-tibia) หรือกระดูกข้อมือ Scaphoid ทั้งที่ X-Ray ปกติ!',
      why: 'Bone scan ไวต่อการบาดเจ็บของ Periosteum และ Microfracture มาก (บวกได้ภายใน 24–72 ชม.) ก่อนที่ X-Ray จะเห็น Callus',
      pearl: 'ปวดข้อมือที่ Anatomical snuffbox หลังล้มแล้ว X-Ray ปกติ → ใส่เฝือก + ทำ MRI หรือ Bone scan เพื่อไม่ให้พลาด Scaphoid fx (เสี่ยง AVN!)',
      next: 'MRI (ไม่มีรังสีและเห็น Edema ชัด) หรือพักการใช้งาน'
    },
    osteomyelitis: {
      id: 'osteomyelitis', sys: 'bone', name: 'Acute Osteomyelitis (Hot All 3 Phases)', iconWord: 'OSTEO',
      views: ['bone.3phase', 'bone.peds'],
      pin: { 'bone.3phase': [86, 78], 'bone.peds': [57, 86] },
      look: 'จับรังสีเข้มขึ้นทั้ง 3 เฟส: Flow↑ (Phase 1) + Blood Pool↑ (Phase 2) + Delayed Bone↑ (Phase 3)',
      why: 'การติดเชื้อในกระดูกทำให้เกิดทั้ง Hyperemia ของหลอดเลือดและการกระตุ้น Osteoblast ที่กระดูก',
      pearl: 'เทียบกับ Cellulitis: ร้อนแค่ Phase 1–2 แต่ Phase 3 จะจางลง! · ในเท้าเบาหวาน X-Ray มักปกติใน 2 สัปดาห์แรก',
      next: 'MRI (Gold standard) + เจาะเพาะเชื้อก่อนให้ยาปฏิชีวนะระยะยาว'
    },
    pji_vs_loosen: {
      id: 'pji_vs_loosen', sys: 'bone', name: 'Prosthetic Joint Infection vs Loosening', iconWord: 'PJI',
      views: ['bone.wbc.marrow'], pin: { 'bone.wbc.marrow': [30, 44] },
      look: 'PJI = 99mTc-HMPAO WBC จับเข้มรอบข้อเทียม แต่ Sulfur Colloid Marrow ไม่จับ (Spatially Mismatched) · Aseptic Loosening = Bone scan จับเฉพาะปลาย Stem (Tip uptake) และ WBC ลบ',
      why: 'การผ่าตัดข้อเทียมทำให้ไขกระดูกย้ายตำแหน่ง (Marrow packing) จึงต้องเอา Marrow scan มาลบออกเพื่อให้ได้ความจำเพาะ >90%',
      pearl: 'อย่าใช้ Bone scan ธรรมดาวินิจฉัยติดเชื้อในข้อเทียมที่เพิ่งผ่า <1 ปี เพราะกระดูกยัง Remodel อยู่ตามปกติ',
      next: 'เจาะน้ำไขข้อ (Joint aspiration) ส่ง Cell count + Culture'
    },
    paget: {
      id: 'paget', sys: 'bone', name: 'Paget’s Disease of Bone', iconWord: 'PAGET',
      views: ['bone.wb.antpost'], pin: { 'bone.wb.antpost': [34, 52] },
      look: 'จับรังสีเข้มจัดสม่ำเสมอทั่วทั้งชิ้นกระดูก (Intense uniform uptake) พร้อมเห็นกระดูกขยายโตและผิดรูป (เช่น Hemipelvis, Femur, Tibia, กะโหลก)',
      why: 'มีการสลายและสร้างกระดูกใหม่เร็วเกินปกติ (High bone turnover) มักลามจากปลายข้อ (Subchondral) ยาวตลอดชิ้นกระดูก',
      pearl: 'ALP สูงมากแต่ Calcium/Phosphate ปกติ! · Bone scan ช่วยบอกขอบเขต (Polyostotic vs Monostotic) และติดตามหลังให้ Bisphosphonate',
      next: 'Plain X-Ray ยืนยัน Cortical thickening & Coarse trabeculae'
    },
    spondylolysis: {
      id: 'spondylolysis', sys: 'bone', name: 'Spondylolysis (Pars Defect on SPECT)', iconWord: 'PARS',
      views: ['bone.spine.spect'], pin: { 'bone.spine.spect': [35, 60] },
      look: 'จุด Hot-spot ชัดเจนที่ Posterior element (Pars interarticularis L5) บนภาพ SPECT ทั้งที่ Planar scan แทบปกติ',
      why: 'Stress fracture ของ Pars interarticularis ในนักกีฬา/นักบัลเล่ต์วัยรุ่นที่แอ่นหลังซ้ำ ๆ',
      pearl: 'ถ้า SPECT ร้อน = Acute/Active stress fracture (มีโอกาสเชื่อมติดได้ด้วยการใส่ Brace & พัก) · ถ้าเย็น = Old non-union',
      next: 'Thin-slice CT Lumbar spine เพื่อยืนยันรอยแตก'
    },
    discitis: {
      id: 'discitis', sys: 'bone', name: 'Discitis / Spondylodiscitis', iconWord: 'DISC',
      views: ['bone.spine.spect'], pin: { 'bone.spine.spect': [50, 48] },
      look: 'จับรังสีเข้มเป็นแถบคู่บนขอบกระดูกสันหลัง 2 ปล้องติดกัน (Adjacent endplates เช่น L4–L5) บน SPECT',
      why: 'การติดเชื้อที่หมอนรองกระดูกและขอบกระดูกสันหลัง (Endplates) ทำให้เกิด Hyperemia และ Bone reaction รุนแรง',
      pearl: 'แยกจาก Degenerative change หรือ Mets ที่มักเป็นปล้องเดียว · ภาพ MRI คือตัวบอก Epidural abscess และ Cord compression ได้ดีที่สุด',
      next: 'MRI Spine with Contrast + Hemoculture / Biopsy'
    },

    /* 2. ENDOCRINE */
    graves: {
      id: 'graves', sys: 'endo', name: 'Graves’ Disease (Diffuse Toxic Goitre)', iconWord: 'GRAVES',
      views: ['endo.thyroid.tc'], pin: { 'endo.thyroid.tc': [44, 43] },
      look: 'ต่อมไทรอยด์โตและจับรังสีเข้มจัดสม่ำเสมอทั้งสองกลีบ (Intense diffuse homogeneous uptake) + พื้นหลังและต่อมน้ำลายจางลงมาก!',
      why: 'แอนติบอดี TRAb กระตุ้น TSH receptor ทั่วทั้งต่อม ทำให้ดูดจับ 99mTcO4⁻ / 123I เข้าเซลล์อย่างรุนแรง',
      pearl: 'อาจเห็น Pyramidal lobe ยื่นขึ้นตรงกลาง · รักษาด้วยยาต้านไทรอยด์ หรือกลืนแร่ 131I (400–550 MBq)',
      next: 'พิจารณา Antithyroid drugs หรือ 131I Radioiodine therapy'
    },
    toxic_nodule: {
      id: 'toxic_nodule', sys: 'endo', name: 'Toxic Autonomous Nodule (Hot Nodule)', iconWord: 'HOT NOD',
      views: ['endo.thyroid.tc'], pin: { 'endo.thyroid.tc': [37, 46] },
      look: 'ก้อนเดี่ยวจับรังสีเข้มจัด (Hot nodule) ในขณะที่เนื้อไทรอยด์ส่วนที่เหลือจางหายไปหมด (Suppressed rest of gland)',
      why: 'ก้อนสร้างฮอร์โมนไทรอยด์เองโดยไม่ง้อ TSH → ส่ง Negative feedback กด TSH ต่ำจนเนื้อต่อมปกติหลับ (ไม่จับรังสี)',
      pearl: 'โอกาสมะเร็งต่ำมาก (<1%) ไม่จำเป็นต้อง FNA! · หลังกลืนแร่ 131I (~450 MBq) เนื้อต่อมปกติที่หลับอยู่จะตื่นกลับมาทำงานใน 3–6 เดือน (มัก Euthyroid!)',
      next: '131I Therapy หรือ Surgery (ไม่ต้อง FNA)'
    },
    cold_nodule: {
      id: 'cold_nodule', sys: 'endo', name: 'Solitary Cold Nodule (~5% CA)', iconWord: 'COLD',
      views: ['endo.thyroid.tc'], pin: { 'endo.thyroid.tc': [63, 58] },
      look: 'รอยแหว่งไม่จับรังสี (Photopenic / Cold defect) ขยายขอบกลีบไทรอยด์',
      why: 'ก้อนไม่ทำงานจับไอโอดีน (ส่วนใหญ่เป็น Cyst หรือ Benign colloid nodule แต่อีก ~5–10% เป็นมะเร็งไทรอยด์!)',
      pearl: 'จำขึ้นใจสอบ NLE: Cold nodule ต้องทำ Thyroid Ultrasound เสมอ ถ้าเป็น Solid → ทำ FNA Biopsy ทันที! (อายุน้อยยิ่งเสี่ยงมะเร็งสูง)',
      next: 'Thyroid Ultrasound + FNA Biopsy'
    },
    mng: {
      id: 'mng', sys: 'endo', name: 'Multinodular Goitre (MNG)', iconWord: 'MNG',
      views: ['endo.thyroid.tc'], pin: { 'endo.thyroid.tc': [50, 56] },
      look: 'ต่อมไทรอยด์ขยายโตผิดรูป มีทั้งจุดร้อน (Hot) และจุดเย็น (Cold) สลับกันเป็นหย่อม ๆ (Patchy heterogeneous uptake)',
      why: 'การกระตุ้นซ้ำ ๆ เป็นเวลานานทำให้เกิดหลายก้อนที่มีความสามารถจับรังสีต่างกัน · ก้อนโตมากอาจดันหลอดลมเบี้ยว (Tracheal deviation/Stridor)',
      pearl: 'Toxic MNG รักษาด้วย 131I ได้ ส่วน Non-toxic MNG ที่กดหลอดลมรักษาด้วยการผ่าตัด',
      next: 'US ประเมิน Dominant cold nodule / CXR ดู Tracheal compression'
    },
    thyroiditis: {
      id: 'thyroiditis', sys: 'endo', name: 'Subacute / Viral Thyroiditis', iconWord: 'NO UPTK',
      views: ['endo.thyroid.tc'], pin: { 'endo.thyroid.tc': [50, 50] },
      look: 'ต่อมไทรอยด์ “แทบไม่จับรังสีเลย (Absent/Very low uptake)” เห็นแต่ต่อมน้ำลายและพื้นหลังเข้ม ทั้งที่ผู้ป่วยมีอาการไทรอยด์เป็นพิษ (fT4↑ TSH↓)!',
      why: 'การอักเสบทำลายเซลล์ไทรอยด์ทำให้ฮอร์โมนที่เก็บไว้รั่วเข้ากระแสเลือด (ไม่ใช่การสร้างเพิ่ม) เซลล์จึงไม่ดูดจับรังสี',
      pearl: 'ออกสอบบ่อยสุด! ห้ามให้ Antithyroid drugs หรือกลืนแร่ 131I เพราะหายเองได้ (Self-limiting) — รักษาประคับประคองด้วย Beta-blocker + NSAIDs/Steroids',
      next: 'Beta-blocker + ติดตาม TFT (มักผ่านระยะ Hypothyroid ชั่วคราวก่อนหาย)'
    },
    lingual_thyroid: {
      id: 'lingual_thyroid', sys: 'endo', name: 'Ectopic Lingual Thyroid', iconWord: 'LINGUAL',
      views: ['endo.thyroid.tc'], pin: { 'endo.thyroid.tc': [50, 22] },
      look: 'พบก้อนจับรังสีแนวกลางสูงที่ “โคนลิ้น (Base of tongue)” ระหว่างต่อมน้ำลายสองข้าง และไม่มีเนื้อไทรอยด์ที่คอปกติ!',
      why: 'ต่อมไทรอยด์ไม่เคลื่อนลงตาม Thyroglossal duct ในระยะตัวอ่อน (70% ไม่มีเนื้อไทรอยด์ที่คอเลย)',
      pearl: 'ห้ามผ่าตัดก้อนที่โคนลิ้นออกโดยไม่ได้ทำ Thyroid scan ก่อน มิฉะนั้นผู้ป่วยจะขาดไทรอยด์ตลอดชีวิต!',
      next: 'ตรวจ TFT (มัก Hypothyroid) + ให้ Thyroxine suppression'
    },
    pt_adenoma: {
      id: 'pt_adenoma', sys: 'endo', name: 'Parathyroid Adenoma (Delayed Retention)', iconWord: 'PT ADEN',
      views: ['endo.parathyroid.mibi'], pin: { 'endo.parathyroid.mibi': [78, 48] },
      look: 'ภาพ 10 นาทีเห็นทั้งไทรอยด์และก้อน → ภาพช้า 90 นาที–4 ชม. ไทรอยด์จางหายไป แต่เหลือจุด Hot-spot ค้างเด่นที่ขั้วล่างซ้ายของไทรอยด์!',
      why: 'Parathyroid adenoma อุดมด้วย Oxyphil cells ที่มีไมโทคอนเดรียหนาแน่น จึงกักเก็บ 99mTc-SestaMIBI นานกว่าเนื้อไทรอยด์ปกติ',
      pearl: 'ไม่สามารถแยก Adenoma จาก Carcinoma ได้ด้วยสแกน และ Diffuse hyperplasia มักมองไม่เห็น · SPECT ที่ 60 นาทีช่วยบอกความลึกให้ศัลยแพทย์',
      next: 'Neck US + Minimally Invasive Parathyroidectomy'
    },
    pt_ectopic: {
      id: 'pt_ectopic', sys: 'endo', name: 'Ectopic Mediastinal / AP-Window Adenoma', iconWord: 'ECTOPIC',
      views: ['endo.parathyroid.mibi'], pin: { 'endo.parathyroid.mibi': [72, 66] },
      look: 'พบจุด Hot-spot ค้างในภาพช้าบริเวณ “กลางทรวงอก (Aorto-pulmonary window / Anterior mediastinum)”',
      why: 'ต่อมพาราไทรอยด์คู่ล่างเจริญร่วมกับ Thymus จึงอาจเคลื่อนต่ำลงไปอยู่ในทรวงอกได้',
      pearl: 'นี่คือเหตุผลที่ภาพ 10 นาทีของ Parathyroid scan “ต้องคลุมทั้งทรวงอก (Whole thorax)” เสมอ!',
      next: 'SPECT/CT หรือ 4D-CT Chest ระบุตำแหน่งก่อนผ่าตัด'
    },
    pheo_mibg: {
      id: 'pheo_mibg', sys: 'endo', name: 'Pheochromocytoma (123I-MIBG)', iconWord: 'PHEO',
      views: ['endo.adrenal.mibg'], pin: { 'endo.adrenal.mibg': [61, 50] },
      look: 'จุดจับ 123I-MIBG เข้มจัดที่ต่อมหมวกไต (หรือตำแหน่ง Ectopic เช่น ใต้ไต/Para-aortic) ชัดเจนที่ภาพ 24 ชม.',
      why: 'MIBG มีโครงสร้างคล้าย Norepinephrine จึงถูกดูดเก็บเข้า Catecholamine storage granules ในเซลล์ Chromaffin',
      pearl: 'จำ 2 ข้อสอบ: 1) ต้องบล็อกไทรอยด์ด้วย Potassium Iodide (KI) เสมอ! 2) ถ้าเป็น Metastatic Pheo และ MIBG บวก → รักษาด้วย 131I-MIBG ได้!',
      next: '24h Urine/Plasma Metanephrines + Alpha-blocker ก่อนผ่าตัด'
    },
    conns_adrenal: {
      id: 'conns_adrenal', sys: 'endo', name: 'Conn’s Adrenal Cortical Adenoma', iconWord: 'CONN',
      views: ['endo.adrenal.mibg'], pin: { 'endo.adrenal.mibg': [61, 46] },
      look: 'จับ 131I-Iodocholesterol เข้มเพียงข้างเดียว (Unilateral adrenal cortex uptake) ที่วัน 5–11 (เทียบตำแหน่งขั้วบนไตด้วย DMSA)',
      why: 'Cholesterol เป็นสารตั้งต้นในการสร้าง Aldosterone/Cortisol ของ Adrenal cortex · ต้องใช้ 131I (t½ = 8 วัน) เพราะตรวจยาวถึง 11 วัน',
      pearl: 'ช่วยแยก Unilateral Conn’s adenoma (ผ่าตัดหายขาด) จาก Bilateral adrenal hyperplasia (รักษาด้วย Spironolactone)',
      next: 'Aldosterone/Renin ratio + CT/MRI Adrenal / Adrenal Venous Sampling'
    },
    net_dotatate: {
      id: 'net_dotatate', sys: 'endo', name: 'Carcinoid / NET (68Ga-DOTATATE / Octreotide)', iconWord: 'NET',
      views: ['endo.adrenal.mibg'], pin: { 'endo.adrenal.mibg': [48, 34] },
      look: 'จุด Hot-spot หลายตำแหน่งในทรวงอก/ตับ/ลำไส้เล็ก บน 111In-Octreotide หรือ 68Ga-DOTATATE PET/CT',
      why: 'Well-differentiated NET แสดงตัวรับ Somatostatin Receptor (SSTR2) สูงมากบนผิวเซลล์',
      pearl: 'Theranostics คลาสสิก: ถ้า 68Ga-DOTATATE บวก → รักษาด้วย PRRT (177Lu-DOTATATE / 90Y-Lanreotide) ได้! · ถ้า 123I-MIBG บวก → ใช้ 131I-MIBG',
      next: 'Chromogranin A / 24h 5-HIAA + พิจารณา PRRT'
    },

    /* 3. CARDIAC */
    rev_ischemia: {
      id: 'rev_ischemia', sys: 'cardiac', name: 'Reversible Myocardial Ischemia', iconWord: 'ISCHEM',
      views: ['cardiac.mpi.slices'], pin: { 'cardiac.mpi.slices': [26, 32] },
      look: 'แถวบน (Stress): ผนังหัวใจด้านข้าง/ล่างแหว่งเย็น (Perfusion defect) → แถวล่าง (Rest): สีกลับมาเต็มสมบูรณ์ (Fills in at Rest!)',
      why: 'หลอดเลือดโคโรนารีตีบจึงขยายตัวสู้ตอน Stress ไม่ได้ (Coronary steal) แต่ตอนพักเลือดยังไหลเลี้ยงกล้ามเนื้อที่ยังมีชีวิตได้พอ',
      pearl: 'ข้อบ่งชี้สำคัญในการส่งทำ Coronary Angiography (CAG) ± Stenting เพราะช่วยลดอาการเจ็บอกและป้องกัน MI!',
      next: 'Coronary Angiography (CAG) + Optimal Medical Therapy'
    },
    fixed_infarct: {
      id: 'fixed_infarct', sys: 'cardiac', name: 'Fixed / Irreversible Infarct (Scar)', iconWord: 'INFARCT',
      views: ['cardiac.mpi.slices'], pin: { 'cardiac.mpi.slices': [56, 73] },
      look: 'รอยแหว่งที่ยอดหัวใจ (Apex) หรือผนังล่าง “คงเดิมทั้งแถวบน (Stress) และแถวล่าง (Rest)” ไม่เติมเต็มตอนพัก!',
      why: 'กล้ามเนื้อหัวใจตายกลายเป็นพังผืด (Scar) ไม่มีเซลล์ที่มีชีวิตจับ SestaMIBI ทั้งตอนพักและตอนออกแรง',
      pearl: 'ระวัง! Hibernating myocardium อาจดูคล้าย Fixed defect บน MPI ได้ → หากสงสัยว่ายังรอด ให้ส่ง Cardiac 18F-FDG PET!',
      next: 'Medical therapy (ACEi/Beta-blocker/Statin) หรือเช็ก Viability PET'
    },
    dcm_mpi: {
      id: 'dcm_mpi', sys: 'cardiac', name: 'Dilated Cardiomyopathy (DCM)', iconWord: 'DCM',
      views: ['cardiac.mpi.slices'], pin: { 'cardiac.mpi.slices': [80, 27] },
      look: 'โพรงหัวใจห้องซ้าย (LV cavity) ขยายโตมาก ผนังกล้ามเนื้อบางเฉียบ และ LVEF ต่ำมาก (<35%)',
      why: 'กล้ามเนื้อหัวใจเสื่อมและยืดขยายทั่วทั้งห้อง (เช่น Alcoholic cardiomyopathy, Viral myocarditis, Ischemic)',
      pearl: 'MPI ช่วยแยก Ischemic cardiomyopathy (มี Focal defect ตามแนวหลอดเลือด) จาก Non-ischemic DCM (บางและลดลงสม่ำเสมอ)',
      next: 'Echocardiogram + Guideline-Directed Heart Failure Therapy'
    },
    hibernating: {
      id: 'hibernating', sys: 'cardiac', name: 'Hibernating Viable Myocardium (PET Mismatch)', iconWord: 'VIABLE',
      views: ['cardiac.pet.viability'], pin: { 'cardiac.pet.viability': [78, 60] },
      look: 'ด้านซ้าย (Perfusion): ผนังด้านข้าง/ล่างเลือดไปเลี้ยงน้อย → ด้านขวา (18F-FDG): สว่างจ้าจับกลูโคสเข้มจัด (Perfusion↓ / FDG↑ Mismatch!)',
      why: 'กล้ามเนื้อหัวใจที่ขาดเลือดเรื้อรังลดการบีบตัวเพื่อประหยัดพลังงาน (จำศีล) และเปลี่ยนมาเผาผลาญกลูโคสแทนกรดไขมันเพื่อเอาชีวิตรอด',
      pearl: 'Mismatch = ยังมีชีวิต (Revascularize แล้วหัวใจฟื้น!) · Matched Defect (Perfusion↓ + FDG↓) = Scar ตายถาวร',
      next: 'พิจารณา CABG / PCI เพื่อฟื้นฟูการบีบตัวของ LV'
    },
    cardiotox_muga: {
      id: 'cardiotox_muga', sys: 'cardiac', name: 'Chemo Cardiotoxicity (LVEF Drop on MUGA)', iconWord: 'LVEF↓',
      views: ['cardiac.muga'], pin: { 'cardiac.muga': [70, 38] },
      look: 'ห้อง LV ตอน End-Systole (ES) บีบตัวเล็กลงน้อยมาก + Volume curve ตื้นลง → LVEF ตกลงต่ำกว่า 50% (หรือลดลง >10% จากค่าตั้งต้น)',
      why: 'ยาเคมีบำบัดกลุ่ม Anthracycline (Doxorubicin) และ Herceptin (Trastuzumab) ทำลายกล้ามเนื้อหัวใจ',
      pearl: 'MUGA ให้ค่า LVEF ที่ทำซ้ำได้แม่นยำมาก (ปกติ >55%) — สำคัญต้องใช้วิธีเดิมทุกครั้งเพื่อเปรียบเทียบแนวโน้ม',
      next: 'ปรึกษาแพทย์หัวใจ/มะเร็งวิทยา พิจารณาพักยาเคมี + เริ่ม ACEi/Beta-blocker'
    },

    /* 4. LUNG & CHEST */
    pe_vq: {
      id: 'pe_vq', sys: 'lung', name: 'Pulmonary Embolism (Unmatched V/Q Defect)', iconWord: 'PE',
      views: ['lung.vq'], pin: { 'lung.vq': [18, 56] },
      look: 'รอยแหว่งรูปสามเหลี่ยมชิดขอบปอด (Wedge-shaped) บนภาพ Perfusion (Q) แต่ภาพ Ventilation (V) ในตำแหน่งเดียวกัน “ปกติสมบูรณ์” (Unmatched defect!)',
      why: 'ลิ่มเลือดอุดตันแขนงหลอดเลือดแดงปอด ทำให้อนุภาค 99mTc-MAA ผ่านไม่ได้ แต่หลอดลมยังเปิดรับก๊าซ 81mKr ได้ปกติ',
      pearl: 'ปลอดภัยในหญิงตั้งครรภ์! · ต้องทำภายใน 10 วันหลังเกิดอาการ (ช้ากว่านี้ลิ่มเลือดหดตัวอาจเกิด False negative)',
      next: 'Anticoagulation (LMWH / DOAC) ทันทีหาก High probability'
    },
    copd_vq: {
      id: 'copd_vq', sys: 'lung', name: 'COPD / Asthma (Matched V/Q Defect)', iconWord: 'COPD',
      views: ['lung.vq'], pin: { 'lung.vq': [78, 36] },
      look: 'รอยแหว่งไม่สม่ำเสมอที่ปรากฏ “ตรงกันทั้งภาพ Perfusion (Q) และ Ventilation (V)” (Matched defect)',
      why: 'หลอดลมตีบ/ถุงลมโป่งพองทำให้ลมเข้าไม่ได้ → เกิด Hypoxic pulmonary vasoconstriction หดหลอดเลือดตามมา จึงลดลงทั้งคู่',
      pearl: 'ถ้า CXR ผิดปกติหรือมี COPD มาก V/Q มักได้ผล Indeterminate → ควรเลือก CTPA แทน (หากไม่มีข้อห้าม)',
      next: 'เทียบ CXR · หากยังสงสัย PE ให้ทำ CTPA หรือ Doppler US ขา'
    },
    rl_shunt: {
      id: 'rl_shunt', sys: 'lung', name: 'Right-to-Left Shunt (Brain/Kidney MAA)', iconWord: 'SHUNT',
      views: ['lung.vq'], pin: { 'lung.vq': [28, 18] },
      look: 'พบการจับรังสี 99mTc-MAA หลุดออกไปที่ “สมองและไต” (ปกติต้องติดอยู่ในปอด 100%!)',
      why: 'เลือดดำที่มีอนุภาค MAA ลัดวงจรผ่านรูรั่วในหัวใจ (ASD/VSD/PFO) หรือ Pulmonary AVM เข้าสู่ Systemic circulation โดยไม่ผ่านปอด',
      pearl: 'อันตราย! หากทราบว่ามี R→L Shunt ต้องลดจำนวนอนุภาค MAA ลงอย่างมากเพื่อป้องกันการอุดตันเส้นเลือดฝอยในสมอง',
      next: 'Bubble-contrast Echocardiogram หา Intracardiac / Intrapulmonary shunt'
    },
    preop_split: {
      id: 'preop_split', sys: 'lung', name: 'Pre-op Regional Split Lung Function', iconWord: 'SPLIT Q',
      views: ['lung.vq'], pin: { 'lung.vq': [36, 46] },
      look: 'แบ่งเขต ROI ปอดซ้าย–ขวา (บน/ล่าง) บนภาพ Perfusion เพื่อคำนวณ % การทำงานของแต่ละกลีบ (เช่น Lt 55% / Rt 45%)',
      why: 'ประเมินว่าหลังตัดกลีบปอดหรือตัดปอดทั้งข้าง (Pneumonectomy) ผู้ป่วยจะเหลือ FEV1 เพียงพอหายใจเองได้หรือไม่',
      pearl: 'Predicted Post-op FEV1 = Pre-op FEV1 × (% perfusion ของปอดข้างที่เหลืออยู่)',
      next: 'ใช้ร่วมกับ Spirometry (FEV1 & DLCO) ก่อนผ่าตัดมะเร็งปอด'
    },
    spn_pet: {
      id: 'spn_pet', sys: 'lung', name: 'Solitary Pulmonary Nodule (SPN)', iconWord: 'SPN',
      views: ['lung.pet.ct'], pin: { 'lung.pet.ct': [66, 48] },
      look: 'ก้อนเดี่ยวในเนื้อปอดจับ 18F-FDG เข้ม (SUVmax > 2.5) ชัดเจนบนภาพ PET/CT',
      why: 'ก้อนมะเร็งปอดมีอัตราการเผาผลาญกลูโคสสูงกว่าก้อนเนื้องอกธรรมดา',
      pearl: 'ระวัง False Positive จากการอักเสบ/ติดเชื้อ (TB, Granuloma, Fungal) และ False Negative ในก้อนขนาด <8 mm หรือ Adenocarcinoma โตช้า (AIS/Carcinoid)',
      next: 'CT-guided Biopsy หรือ Surgical Resection'
    },
    lung_staging: {
      id: 'lung_staging', sys: 'lung', name: 'Lung CA Staging (N2/N3 Inoperable Mets)', iconWord: 'N2/N3',
      views: ['lung.pet.ct'], pin: { 'lung.pet.ct': [46, 34] },
      look: 'ก้อนมะเร็งปอดขวา + จุด Hot-spot กระจายไปต่อมน้ำเหลืองขั้วปอด (Hilum) และข้างหลอดลม (Right paratracheal N2) หรือต่อมหมวกไต!',
      why: 'PET/CT ตรวจจับ Metastasis ทั้งต่อมน้ำเหลืองและอวัยวะไกลได้ในครั้งเดียว',
      pearl: 'จุดเปลี่ยนการรักษา: Stage I (ก้อนเดียวไร้ต่อม) = ผ่าตัดได้ (Operable) · พบ N2/N3 หรือ Distant Mets = ผ่าไม่ได้ (เปลี่ยนเป็น Chemo-RT/Systemic therapy!)',
      next: 'EBUS-TBNA ยืนยันต่อมน้ำเหลือง + วางแผน Chemo-RT / Targeted therapy'
    },
    tb_sarcoid: {
      id: 'tb_sarcoid', sys: 'lung', name: 'Active TB / Sarcoidosis (FDG / 67Ga)', iconWord: 'TB/SARC',
      views: ['lung.pet.ct'], pin: { 'lung.pet.ct': [36, 26] },
      look: 'จับ FDG หรือ 67Ga-Citrate เข้มที่ยอดปอดขวา (Active TB) หรือต่อมน้ำเหลืองขั้วปอดสองข้าง (Sarcoidosis: Lambda/Panda sign)',
      why: 'Activated macrophages และ Lymphocytes ใน Granuloma จับทั้ง FDG และ 67Ga (ผ่าน Lactoferrin/Transferrin)',
      pearl: 'CXR แยกไม่ได้ว่าเงาฝ้าที่ยอดปอดเป็นแผลเป็นเก่าหรือ TB กำเริบ — PET/CT ช่วยบอก Disease Activity และเป็นสาเหตุ False-positive มะเร็งปอดที่พบบ่อยในไทย!',
      next: 'Sputum AFB / GeneXpert หรือ EBUS biopsy'
    },

    /* 5. RENAL */
    cortical_scar: {
      id: 'cortical_scar', sys: 'renal', name: 'Renal Cortical Scar (Post-UTI DMSA)', iconWord: 'SCAR',
      views: ['renal.dmsa'], pin: { 'renal.dmsa': [32, 32] },
      look: 'รอยแหว่งเว้าเป็นลิ่มที่ขอบเปลือกไต (Wedge-shaped photopenic cortical defect) พร้อมขอบไตยุบตัวและ Split function ลดลง',
      why: 'Pyelonephritis ทำลายเซลล์ท่อไตส่วนต้นกลายเป็นพังผืดถาวร ไม่จับ 99mTc-DMSA',
      pearl: 'กฎเหล็กสอบเด็ก: ต้องรอครบ 6 เดือนหลังหายจาก UTI (ขณะกินยาปฏิชีวนะป้องกัน) จึงค่อยทำ DMSA เพื่อไม่ให้สับสนกับ Acute pyelonephritis ชั่วคราว!',
      next: 'ตรวจความดันโลหิต & โปรตีนในปัสสาวะระยะยาว + ประเมิน VUR'
    },
    gross_hydro: {
      id: 'gross_hydro', sys: 'renal', name: 'Gross Hydronephrosis (<15% Function)', iconWord: '<15%',
      views: ['renal.dmsa'], pin: { 'renal.dmsa': [68, 50] },
      look: 'ไตข้างที่บวมน้ำเหลือเปลือกบางเฉียบจับ DMSA จางมาก (Split Renal Function < 15%) เทียบกับไตอีกข้างที่โตชดเชย (>85%)',
      why: 'การอุดกั้นเรื้อรังทำลายเนื้อไตจนเกือบไม่เหลือการทำงาน',
      pearl: 'ตัวเลขตัดใจผ่าตัด: ถ้า DMSA Split function < 15% มักพิจารณาผ่าตัดไตออก (Nephrectomy) เพราะซ่อมไปก็ไม่ฟื้นและเสี่ยงติดเชื้อ/ความดันสูง',
      next: 'ปรึกษาศัลยแพทย์ระบบทางเดินปัสสาวะพิจารณา Nephrectomy'
    },
    horseshoe: {
      id: 'horseshoe', sys: 'renal', name: 'Horseshoe Kidney (Isthmus Fusion)', iconWord: 'HORSE',
      views: ['renal.dmsa'], pin: { 'renal.dmsa': [50, 64] },
      look: 'ขั้วล่างของไตซ้ายและขวาเชื่อมติดกันข้ามแนวกลางลำตัวเป็นรูปเกือกม้า (U-shape) หน้ากระดูกสันหลัง (เห็นชัดในภาพ Anterior!)',
      why: 'ความผิดปกติแต่กำเนิดที่ไตเชื่อมกันที่ขั้วล่างและติดใต้ Inferior Mesenteric Artery (IMA)',
      pearl: 'DMSA ยืนยันว่า Isthmus ที่เชื่อมกันเป็นเนื้อไตที่ทำงานจริง (Functioning parenchyma) และระวังภาวะแทรกซ้อน PUJ obstruction / นิ่ว',
      next: 'ตรวจ US / MAG3 หากมีภาวะ Hydronephrosis ร่วม'
    },
    transplant_renal: {
      id: 'transplant_renal', sys: 'renal', name: 'Renal Transplant Assessment (Iliac Fossa)', iconWord: 'GRAFT',
      views: ['renal.dmsa'], pin: { 'renal.dmsa': [66, 74] },
      look: 'ไตปลูกถ่ายอยู่ในอุ้งเชิงกรานด้านหน้า (Right/Left Iliac Fossa) → ถ่ายภาพ Anterior เพื่อประเมิน Perfusion & Excretion',
      why: 'ใช้ติดตามหลังผ่าตัดปลูกถ่ายไต: ATN (เลือดเข้าดีแต่ขับช้า, ค่อย ๆ ดีขึ้น) vs Acute Rejection (เลือดเข้าลดลง + ขับแย่ลง) vs Urine leak/Obstruction',
      pearl: 'ระวัง! ไตปลูกถ่ายอยู่ด้านหน้าจึงต้องถ่าย Anterior view (ต่างจากไตปกติที่อยู่ด้านหลังต้องถ่าย Posterior view)',
      next: 'Doppler Ultrasound + Biopsy หากสงสัย Rejection'
    },
    puj_obstruct: {
      id: 'puj_obstruct', sys: 'renal', name: 'True PUJ Obstruction (No Washout post-Lasix)', iconWord: 'PUJ OB',
      views: ['renal.mag3'], pin: { 'renal.mag3': [78, 40] },
      look: 'กราฟ Time-Activity Curve พุ่งขึ้นค้าง (Rising / Plateau) และ “ไม่ลดลงเลยแม้ฉีด Furosemide (Lasix)” (T½ > 20 นาที)!',
      why: 'รอยต่อกรวยไต–ท่อไต (PUJ) ตีบตันจริง แรงดันปัสสาวะที่เพิ่มขึ้นจาก Lasix จึงชะล้างรังสีออกไม่ได้',
      pearl: 'ข้อบ่งชี้สำคัญในการผ่าตัดแก้ไข (Pyeloplasty) เพื่อรักษาการทำงานของไตไม่ให้เสื่อมถาวร!',
      next: 'พิจารณา Pyeloplasty (ติดตาม Split function)'
    },
    saggy_pelvis: {
      id: 'saggy_pelvis', sys: 'renal', name: 'Non-Obstructed "Saggy" Extrarenal Pelvis', iconWord: 'SAGGY',
      views: ['renal.mag3'], pin: { 'renal.mag3': [76, 64] },
      look: 'กราฟคั่งสูงในช่วงแรกเหมือนอุดกั้น แต่พอฉีด Furosemide (Lasix) แล้ว “กราฟดิ่งลงอย่างรวดเร็ว (Rapid washout, T½ < 10 นาที)”!',
      why: 'กรวยไตแค่กว้างหย่อนยาน (Extrarenal pelvis) ทำให้น้ำปัสสาวะไหลเอื่อยตอนปกติ แต่ไม่ได้ตีบตันจริง พอขับปัสสาวะแรงขึ้นก็ระบายหมดทันที',
      pearl: 'ออกสอบบ่อยมาก! ไม่ต้องผ่าตัด (Conservative follow-up) เพราะการผ่าตัดกรวยไตหย่อนไม่ได้ช่วยให้ดีขึ้น!',
      next: 'ไม่ต้องผ่าตัด · ติดตามอาการและ US เป็นระยะ'
    },
    vur_reflux: {
      id: 'vur_reflux', sys: 'renal', name: 'Vesicoureteral Reflux (VUR Voiding Spike)', iconWord: 'VUR',
      views: ['renal.irc'], pin: { 'renal.irc': [76, 46] },
      look: 'ขณะกระเพาะปัสสาวะกำลังบีบตัวถ่ายออก (กราฟกระเพาะปัสสาวะลดลง) เกิด “ยอดแหลม (Activity spike)” พุ่งย้อนขึ้นไปที่ไตในกราฟและภาพต่อเนื่อง!',
      why: 'ลิ้นปิดเปิดบริเวณ VUJ ไม่สมบูรณ์ ทำให้ปัสสาวะไหลย้อนขึ้นท่อไตและกรวยไตเมื่อแรงดันในกระเพาะปัสสาวะสูง',
      pearl: 'VUR เกรดสูงร่วมกับ UTI ซ้ำในเด็ก <5 ปี เป็นสาเหตุสำคัญของ Renal scarring และ Hypertension ตอนโต',
      next: 'Antibiotic prophylaxis / ติดตาม DMSA หรือผ่าตัดแก้หากเกรดสูง'
    },

    /* 6. BRAIN */
    parkinson_dlb: {
      id: 'parkinson_dlb', sys: 'brain', name: 'Parkinson’s Disease / DLB (Period/Dot Sign)', iconWord: 'DOT',
      views: ['brain.datscan'], pin: { 'brain.datscan': [30, 61] },
      look: 'หางของลูกน้ำ (Putamen) หายไปข้างเดียวหรือสองข้าง เหลือแต่จุดกลมเล็กที่ Caudate head → เปลี่ยนจากรูป “ลูกน้ำ (Comma)” เป็น “จุด (Period/Dot)”!',
      why: 'เซลล์ประสาทโดพามีนใน Substantia nigra เสื่อมลง (Nigrostriatal degeneration) เริ่มเสียที่ Posterior putamen ก่อน (ด้านตรงข้ามกับแขนขาที่สั่น)',
      pearl: 'จำคู่แยกโรค: Parkinson & DLB = DaTscan ผิดปกติ (Dot sign) · Essential Tremor & Alzheimer’s = DaTscan ปกติ (Comma)! (ระวัง: Stroke ที่ Basal ganglia ก็ทำให้ DaTscan หายได้เช่นกัน)',
      next: 'เริ่ม Levodopa (PD) หรือ Cholinesterase inhibitor (DLB — เลี่ยง Antipsychotics!)'
    },
    alzheimer: {
      id: 'alzheimer', sys: 'brain', name: 'Alzheimer’s Disease (Temporo-Parietal)', iconWord: 'AD',
      views: ['brain.fdg.spect'], pin: { 'brain.fdg.spect': [24, 58] },
      look: 'ลดการไหลเวียนเลือด/เมแทบอลิซึมสมมาตรสองข้างที่ “Temporo-Parietal & Posterior Cingulate cortex” (โดย Sensorimotor & Visual cortex ยังปกติ)',
      why: 'Amyloid plaque และ Tau tangles ทำลาย Synapses ในกลีบสมองส่วนความจำและการรับรู้มิติ',
      pearl: 'แยกจาก DLB: Alzheimer = DaTscan ปกติ + Visual/Occipital cortex ปกติ · DLB = DaTscan ผิดปกติ + Occipital hypometabolism!',
      next: 'Neurocognitive assessment + MRI (Hippocampal atrophy)'
    },
    epilepsy_focus: {
      id: 'epilepsy_focus', sys: 'brain', name: 'Epilepsy Focus (Interictal Cold / Ictal Hot)', iconWord: 'EPILEP',
      views: ['brain.fdg.spect'], pin: { 'brain.fdg.spect': [76, 54] },
      look: 'Interictal 18F-FDG PET (ช่วงไม่ชัก): จุดกำเนิดชักที่ Temporal lobe ซ้ายจะเย็น/มืด (Hypometabolism) · Ictal SPECT (ขณะชัก): จุดเดียวกันจะร้อนจ้า (Hyperperfusion)!',
      why: 'ช่วงไม่ชักเนื้อสมองบริเวณรอยโรคทำงานน้อยกว่าปกติ แต่ขณะชักเซลล์ประสาทปล่อยไฟฟ้ามหาศาลจึงดึงเลือดมาเลี้ยงสูงมาก',
      pearl: 'การนำภาพ PET/SPECT มาซ้อนทับกับ MRI (SISCOM / PET-MRI) ช่วยศัลยแพทย์ระบบประสาทตัดจุดกำเนิดชักได้อย่างแม่นยำ',
      next: 'Video-EEG + MRI Epilepsy protocol เพื่อวางแผนผ่าตัด'
    },
    tumor_vs_rad: {
      id: 'tumor_vs_rad', sys: 'brain', name: 'Brain Tumor Recurrence vs Radionecrosis', iconWord: 'RECURR',
      views: ['brain.fdg.spect'], pin: { 'brain.fdg.spect': [34, 68] },
      look: 'Tumor Recurrence (High-grade Glioma) = จับ 18F-FDG เข้มร้อน (Hot) · Radiation Necrosis = ไม่จับ FDG (Cold/Photopenic)',
      why: 'หลังฉายแสงสมอง ภาพ CT/MRI มักเห็นขอบสว่างและบวมคล้ายกันทั้งคู่ แต่เนื้อตายจากการฉายแสงไม่มีเมแทบอลิซึมกลูโคส',
      pearl: 'Amino acid PET (11C-MET / 18F-FET) ให้คอนทราสต์ดีกว่า FDG เพราะเนื้อสมองปกติจับกรดอะมิโนต่ำมาก',
      next: 'ปรึกษา Neuro-oncology MDT เพื่อปรับแผนการรักษา'
    },
    hiv_cns: {
      id: 'hiv_cns', sys: 'brain', name: 'HIV CNS Lymphoma (Hot) vs Toxoplasmosis (Cold)', iconWord: 'HIV CNS',
      views: ['brain.fdg.spect'], pin: { 'brain.fdg.spect': [68, 66] },
      look: 'ผู้ป่วย HIV+ ที่มี Ring-enhancing lesion บน CT/MRI: Primary CNS Lymphoma = FDG-Hot (จับเข้ม) · Cerebral Toxoplasmosis = FDG-Cold (ไม่จับ/จับน้อยกว่าเปลือกสมอง)',
      why: 'เซลล์มะเร็งต่อมน้ำเหลืองแบ่งตัวสูงมาก จึงจับ FDG (และ 201Tl) เข้มจัด ต่างจากฝี/เนื้อตายของ Toxoplasmosis',
      pearl: 'High-Yield สุด ๆ ในข้อสอบอายุรศาสตร์และ NLE! ช่วยหลีกเลี่ยงการผ่าตัดเปิดสมองตัดชิ้นเนื้อโดยไม่จำเป็น',
      next: 'ถ้า Cold → ลองรักษา Toxoplasmosis 2 สัปดาห์แล้วทำ MRI ซ้ำ · ถ้า Hot → Stereotactic biopsy'
    },

    /* 7. GI & HEPATOBILIARY */
    acute_chole: {
      id: 'acute_chole', sys: 'gi', name: 'Acute Cholecystitis (No Gallbladder on HIDA)', iconWord: 'NO GB',
      views: ['gi.hida'], pin: { 'gi.hida': [34, 54] },
      look: 'เห็นตับ, CBD และลำไส้เล็กครบภายใน 60 นาที แต่ “ไม่เห็นถุงน้ำดีเลย (Persistent non-visualization of GB)”!',
      why: 'นิ่วอุดตัน Cystic duct ทำให้ 99mTc-HIDA ไม่สามารถไหลเข้าถุงน้ำดีได้',
      pearl: 'อาจเห็น Rim sign (ขอบตับข้างถุงน้ำดีเรืองแสงเข้มจาก Hyperemia = เสี่ยง Gangrenous cholecystitis!) · ระวัง False positive ถ้างดอาหาร >24 ชม. หรือเพิ่งกินข้าว <4 ชม.',
      next: 'IV Antibiotics + Early Laparoscopic Cholecystectomy'
    },
    bile_leak: {
      id: 'bile_leak', sys: 'gi', name: 'Post-Op Bile Leak / CBD Clip', iconWord: 'LEAK',
      views: ['gi.hida'], pin: { 'gi.hida': [44, 62] },
      look: 'Bile Leak = เห็นรังสีรั่วไหลกระจายออกนอกทางเดินน้ำดีเข้าช่องท้อง (Peritoneal extravasation) · CBD Clip = ตับจับดีแต่รังสีไม่ไหลเข้า CBD และลำไส้เลย!',
      why: 'ภาวะแทรกซ้อนหลังผ่าตัดถุงน้ำดี (LC) ที่ท่อ Cystic stump รั่วหรือคลิปหนีบโดน CBD',
      pearl: 'HIDA พิสูจน์ได้ว่าของเหลวในท้องเป็น “น้ำดีที่ยังรั่วอยู่จริง” ต่างจาก US/CT ที่เห็นแค่ถุงน้ำ',
      next: 'ERCP + Biliary Stenting / Surgical repair'
    },
    meckel_div: {
      id: 'meckel_div', sys: 'gi', name: 'Meckel’s Diverticulum (RLQ Gastric Mucosa)', iconWord: 'MECKEL',
      views: ['gi.meckel'], pin: { 'gi.meckel': [36, 62] },
      look: 'จุด Hot-spot กลมเล็กที่ช่องท้องขวาล่าง (RLQ) โผล่ขึ้นมา “พร้อมกับกระเพาะอาหาร” และเข้มขึ้นเรื่อย ๆ โดยไม่เคลื่อนที่',
      why: 'Rule of 2s (2% ประชากร, ยาว 2 นิ้ว, ห่าง Ileocecal valve 2 ฟุต, อายุ <2 ปี) — เฉพาะติ่งที่มี Ectopic gastric mucosa เท่านั้นที่หลั่งกรดกัดจนเลือดออก',
      pearl: 'ให้ H2-Blocker (Cimetidine) ก่อนตรวจเพื่อยับยั้งการหลั่งรังสีออกจากเซลล์เยื่อบุกระเพาะ → ทำให้จุด Meckel’s ค้างสว่างชัดขึ้น!',
      next: 'Surgical Resection of Meckel’s Diverticulum'
    },
    gi_bleed: {
      id: 'gi_bleed', sys: 'gi', name: 'Active Lower GI Bleeding (99mTc-RBC)', iconWord: 'BLEED',
      views: ['gi.bleed.empty'], pin: { 'gi.bleed.empty': [66, 66] },
      look: 'จุด Hot-spot นอกหลอดเลือดในช่องท้องที่ “เข้มขึ้นและเคลื่อนที่เปลี่ยนรูปร่างตามแนวลำไส้” ในภาพถ่ายต่อเนื่อง (Dynamic frames)',
      why: 'เม็ดเลือดแดงติดฉลาก 99mTc รั่วจากหลอดเลือด (เช่น AVM, Diverticulosis) เข้าสู่โพรงลำไส้แล้วถูกบีบตัวพาไปตาม Peristalsis',
      pearl: 'ตรวจจับเลือดออกได้ไวถึง 0.1–0.4 mL/min (ไวกว่า CTA/Angio) และถ่ายติดตามได้นานถึง 24 ชม. เหมาะกับเลือดออกเป็นพัก ๆ!',
      next: 'Targeted Colonoscopy หรือ Mesenteric Angiography & Embolization'
    },
    gastroparesis: {
      id: 'gastroparesis', sys: 'gi', name: 'Delayed Gastric Emptying (Gastroparesis)', iconWord: 'DELAY',
      views: ['gi.bleed.empty'], pin: { 'gi.bleed.empty': [60, 28] },
      look: 'อาหารติดฉลาก 99mTc-Colloid ค้างอยู่ในกระเพาะอาหารนานผิดปกติ: Solid T½ > 90 นาที (หรือค้าง >10% ที่ 4 ชม.)',
      why: 'เส้นประสาท Vagus เสื่อม (พบบ่อยสุดในผู้ป่วยเบาหวานเรื้อรัง!) ทำให้กระเพาะบีบตัวช้า',
      pearl: 'จำค่าปกติ: Liquid (111In-DTPA) T½ < 30 นาที · Solid (99mTc-Colloid) T½ < 90 นาที · ต้องตัด Mechanical obstruction ออกด้วย EGD ก่อน!',
      next: 'คุมน้ำตาล + แบ่งมื้ออาหารเล็ก ๆ + Prokinetic (Metoclopramide/Domperidone)'
    },
    crohn_wbc: {
      id: 'crohn_wbc', sys: 'gi', name: 'Active Crohn’s Disease (Terminal Ileum WBC)', iconWord: 'CROHN',
      views: ['gi.bleed.empty'], pin: { 'gi.bleed.empty': [34, 64] },
      look: '99mTc-HMPAO Labelled WBC จับเข้มบริเวณช่องท้องขวาล่าง (Terminal ileum) ที่ภาพ 1 ชม. และชัดขึ้นที่ 3 ชม.',
      why: 'เม็ดเลือดขาวอพยพเข้าสู่ผนังลำไส้ที่มีการอักเสบกำเริบ (Active inflammation)',
      pearl: 'Barium/CT เห็นแค่ลำไส้ตีบ (Stricture) แต่ WBC Scan แยกได้ว่ากำลังอักเสบ (ตอบสนองต่อ Steroid/Biologic) หรือเป็นแค่พังผืดเก่า (ต้องผ่าตัด)',
      next: 'ปรับยาต้านการอักเสบ (Steroids / Anti-TNF) หรือ MR Enterography'
    },
    splenunculus: {
      id: 'splenunculus', sys: 'gi', name: 'Splenunculus / Accessory Spleen', iconWord: 'SPLEEN',
      views: ['gi.bleed.empty'], pin: { 'gi.bleed.empty': [74, 34] },
      look: 'จุด Hot-spot กลมคมชัดที่ช่องท้องซ้ายบน (LUQ) บนภาพ Heat-denatured 99mTc-RBC Scan',
      why: 'เม็ดเลือดแดงที่ถูกทำให้เสียสภาพด้วยความร้อนจะถูกจับทำลายอย่างจำเพาะโดยเนื้อเยื่อม้าม (Reticuloendothelial tissue) เท่านั้น',
      pearl: 'ช่วยยืนยันว่าก้อนใน LUQ หรือหางตับอ่อนเป็น “ม้ามเสริม” ไม่ใช่เนื้องอก (ไม่ต้องผ่า!) หรือใช้หาม้ามที่เหลือในผู้ป่วย ITP ที่กลับมาเกล็ดเลือดต่ำหลังตัดม้าม',
      next: 'ไม่ต้องผ่าตัดหากเป็น Incidentaloma · ผ่าตัดออกหากเป็น Recurrent ITP'
    },

    /* 8. BREAST, LYMPHATICS, ONCOLOGY PET/CT & PITFALLS */
    slnb_breast: {
      id: 'slnb_breast', sys: 'onco', name: 'Sentinel Lymph Node (Breast CA / Melanoma)', iconWord: 'SLNB',
      views: ['onco.slnb'], pin: { 'onco.slnb': [34, 30] },
      look: 'เห็นจุดฉีด (Injection site — มักปิดบังด้วยแผ่นตะกั่ว Masking) + เส้นทางท่อน้ำเหลืองวิ่งสู่จุด Hot-spot ด่านแรกที่รักแร้ (Sentinel node)',
      why: '99mTc-Nanocolloid ไหลตามท่อน้ำเหลืองแบบเดียวกับเซลล์มะเร็ง ทำให้รู้ตำแหน่งต่อมน้ำเหลืองด่านแรกที่ต้องตัดส่งตรวจ',
      pearl: 'ใช้คู่กับ Blue dye และ Handheld Gamma Probe ในห้องผ่าตัด · สำหรับ Scintimammography (99mTc-SestaMIBI 900 MBq) ต้องฉีดที่หลอดเลือดดำ “เท้า” เพื่อไม่ให้ยาที่รั่วไปค้างรักแร้ลวง!',
      next: 'Sentinel Node Biopsy → ถ้า Negative ไม่ต้องเลาะต่อมน้ำเหลืองรักแร้ทั้งหมด'
    },
    lymphedema: {
      id: 'lymphedema', sys: 'onco', name: 'Lymphedema (Dermal Backflow)', iconWord: 'LYMPH',
      views: ['onco.slnb'], pin: { 'onco.slnb': [74, 62] },
      look: 'ขาข้างผิดปกติไม่เห็นท่อน้ำเหลืองตรงและไม่เห็นต่อมน้ำเหลืองขาหนีบ (Inguinal nodes) แต่เห็นรังสีซึมกระจายปื้นกว้างในชั้นผิวหนัง (“Dermal Backflow”)!',
      why: 'ท่อน้ำเหลืองอุดตันหรือผิดปกติแต่กำเนิด ทำให้ 99mTc-Nanocolloid ที่ฉีดระหว่างนิ้วเท้า 1–2 ไหลย้อนออกสู่ชั้นผิวหนัง',
      pearl: 'มาตรฐานทองคำแยก Lymphedema ออกจากขาบวมจากหลอดเลือดดำ (Venous insufficiency) หรือ Lipedema',
      next: 'Compression therapy + Complete Decongestive Therapy (CDT)'
    },
    lymphoma_resp: {
      id: 'lymphoma_resp', sys: 'onco', name: 'Lymphoma Interim Chemo Response', iconWord: 'CMR',
      views: ['onco.lymphoma'], pin: { 'onco.lymphoma': [72, 34] },
      look: 'ซ้าย (ก่อนรักษา): ก้อนต่อมน้ำเหลืองคอ อก ท้อง สว่างจัด · ขวา (หลังเคมีบำบัด 6 รอบ): จุดร้อนหายเกลี้ยง (Deauville Score 1–2 = Complete Metabolic Response!)',
      why: 'เซลล์มะเร็งต่อมน้ำเหลืองที่ตายแล้วจะหยุดจับ 18F-FDG ทันที แม้ก้อนพังผืดบน CT จะยังไม่ยุบหมด',
      pearl: 'Interim PET หลัง 2–3 รอบช่วยทำนายพยากรณ์โรคได้แม่นยำมาก หากยังร้อนอยู่ (Deauville 4–5) แพทย์จะปรับสูตรยาให้แรงขึ้นทันที',
      next: 'ติดตามอาการตามโปรโตคอล (Deauville 1–3 = ตอบสนองสมบูรณ์)'
    },
    pitfall_vocal: {
      id: 'pitfall_vocal', sys: 'onco', name: 'Pitfall: Vocal Cord Uptake (Talking)', iconWord: 'TALK',
      views: ['onco.pitfalls'], pin: { 'onco.pitfalls': [50, 24] },
      look: 'จุด Hot-spot สมมาตร (หรือข้างเดียวถ้าอีกข้างอัมพาต!) บริเวณกล่องเสียง (Larynx / Vocal cords)',
      why: 'ผู้ป่วยพูดคุยหรือไอระหว่างช่วง 60 นาทีหลังฉีด 18F-FDG ทำให้กล้ามเนื้อสายเสียงใช้กลูโคสสูง',
      pearl: 'วิธีป้องกัน: สั่งผู้ป่วยงดพูดคุยและงดเคี้ยวหมากฝรั่งเด็ดขาดระหว่างรอสแกน · ถ้าจับข้างเดียวต้องแยกจาก Vocal cord palsy อีกข้างหรือมะเร็งกล่องเสียงด้วย CT/Laryngoscopy!',
      next: 'เทียบ CT Anatomy + ซักประวัติว่าพูดระหว่างรอถ่ายหรือไม่'
    },
    pitfall_dm: {
      id: 'pitfall_dm', sys: 'onco', name: 'Pitfall: Uncontrolled DM (Hyperglycemia)', iconWord: 'DM HIGH',
      views: ['onco.pitfalls'], pin: { 'onco.pitfalls': [50, 56] },
      look: 'ภาพ PET ดูมัว ๆ สัญญาณกล้ามเนื้อลายทั่วตัวสูง แต่ก้อนมะเร็งและสมองจับ FDG ลดลงมาก (Poor tumor-to-background ratio!)',
      why: 'น้ำตาลกลูโคสในเลือดที่สูงเกินไป (>200 mg/dL) แย่งจับตัวรับ GLUT กับ FDG และอินซูลินที่สูงผลัก FDG เข้ากล้ามเนื้อหมด!',
      pearl: 'ต้องเจาะตรวจ Blood glucose ก่อนฉีด FDG ทุกครั้ง (เป้าหมาย <150–200 mg/dL) และห้ามฉีด Rapid-acting insulin ใกล้เวลาฉีด FDG!',
      next: 'เลื่อนตรวจและควบคุมระดับน้ำตาลให้ดีก่อนนัดทำ PET ใหม่'
    },
    pitfall_bat: {
      id: 'pitfall_bat', sys: 'onco', name: 'Pitfall: Brown Fat (BAT) & Neck Tension', iconWord: 'BAT',
      views: ['onco.pitfalls'], pin: { 'onco.pitfalls': [38, 28] },
      look: 'จุด Hot-spot สมมาตรสองข้างบริเวณไหปลาร้า (Supraclavicular), ข้างคอ และข้างกระดูกสันหลัง (Paraspinal)',
      why: 'ไขมันสีน้ำตาล (Brown Adipose Tissue) ถูกกระตุ้นด้วยความหนาวเย็น (Thermogenesis) หรือกล้ามเนื้อคอเกร็งในคนไข้ที่กังวล/อายุน้อย',
      pearl: 'เทียบ CT จะเห็นว่าจุดร้อนอยู่บน “เนื้อไขมัน (-50 ถึง -100 HU)” ไม่ใช่ต่อมน้ำเหลือง! · ป้องกันโดยห่มผ้าให้อุ่น หรือให้ Propranolol/Diazepam ก่อนฉีด',
      next: 'ยืนยันบน CT ว่าตรงกับ Fat attenuation (ไม่ใช่ Lymph node)'
    },
    pitfall_extrav: {
      id: 'pitfall_extrav', sys: 'onco', name: 'Pitfall: Extravasation ("Tissued" Injection)', iconWord: 'TISSUED',
      views: ['onco.pitfalls'], pin: { 'onco.pitfalls': [24, 50] },
      look: 'ปื้น Hot-spot เข้มจัดที่ข้อพับแขน/หลังมือจุดฉีด + อาจเห็นต่อมน้ำเหลืองรักแร้ข้างเดียวกันร้อนลวง!',
      why: 'เข็ม IV หลุดออกนอกเส้นเลือด ทำให้ FDG รั่วเข้าเนื้อเยื่อและถูกดูดซึมตามท่อน้ำเหลืองไปค้างที่ต่อมน้ำเหลืองรักแร้ (เหมือน SLNB!)',
      pearl: 'ค่า SUV ทั้งตัวจะต่ำกว่าความเป็นจริง และห้ามอ่านต่อมน้ำเหลืองรักแร้ข้างที่ฉีดรั่วเป็นมะเร็งแพร่กระจายโดยไม่เช็กจุดฉีด!',
      next: 'บันทึกในรายงาน · หากรั่วมากอาจต้องนัดตรวจซ้ำ'
    },
    pitfall_physio: {
      id: 'pitfall_physio', sys: 'onco', name: 'Physiological FDG Uptake (Normal!)', iconWord: 'NORMAL',
      views: ['onco.pitfalls'], pin: { 'onco.pitfalls': [50, 12] },
      look: 'จับ FDG เข้มเป็นปกติที่: สมอง (Brain — ใช้น้ำตาลตลอดเวลา), หัวใจ (Myocardium — แปรผันได้), ไต/ท่อไต/กระเพาะปัสสาวะ (ทางขับออก), ต่อมทอนซิล/น้ำลาย และลำไส้ (โดยเฉพาะคนกิน Metformin!)',
      why: 'FDG ขับออกทางไต (ต่างจากกลูโคสปกติที่ไม่ถูกขับในปัสสาวะ) จึงเห็นกระเพาะปัสสาวะสว่างจัดเสมอ',
      pearl: 'อย่าลืมให้ผู้ป่วยปัสสาวะก่อนเข้าเครื่องสแกนเพื่อไม่ให้รังสีในกระเพาะปัสสาวะบังรอยโรคในอุ้งเชิงกราน!',
      next: 'ใช้ตับ (Liver) เป็นจุดอ้างอิงพื้นฐาน (Reference background)'
    },
    /* 6b. BRAIN — CEREBRAL BLOOD FLOW */
    cva_perfusion: {
      id: 'cva_perfusion', sys: 'brain', name: 'CVA — MCA Territory Perfusion Defect', iconWord: 'CVA',
      views: ['brain.cbf'], pin: { 'brain.cbf': [70, 42] }, rq: 'stroke HMPAO SPECT',
      look: 'บริเวณ MCA territory ข้างหนึ่งไม่จับ HMPAO (cold) เป็นรูปลิ่มตามเขตหลอดเลือด เทียบกับซีกตรงข้ามที่ปกติ',
      why: 'เนื้อสมองที่ขาดเลือดไม่มีเลือดนำ tracer เข้าไป · CBF ใช้ประเมินขอบเขต CVA และความเสียหายก่อน/หลังผ่าตัดสมอง',
      pearl: 'หนังสือ Frank: CVA ใหม่ ๆ อาจเห็นได้แม้ใน bone scan ธรรมดา เพราะสมองที่เสียหายทำให้ bone agent ผ่าน blood–brain barrier ได้ · Multi-infarct dementia วินิจฉัยด้วย CT/MRI',
      next: 'CT/MRI brain + stroke work-up (หลอดเลือด, หัวใจ, ปัจจัยเสี่ยง)'
    },
    brain_death: {
      id: 'brain_death', sys: 'brain', name: 'Brain Death — No Intracranial Perfusion', iconWord: 'NO CBF',
      views: ['brain.cbf'], pin: { 'brain.cbf': [38, 22] }, rq: 'brain death scintigraphy',
      look: 'ไม่มี tracer ในเนื้อสมองเลย ("empty skull" / light-bulb sign) แต่ scalp และจมูกเข้ม ("hot nose sign")',
      why: 'ICP สูงเกินความดันเลือดแดง เลือดไม่เข้าหลอดเลือดในกะโหลก จึงถูกเบี่ยงไป external carotid → ใบหน้าและจมูก',
      pearl: '(เนื้อหาเสริม นอกหนังสือ Frank) ใช้เป็น ancillary test เมื่อ clinical exam/apnoea test ทำไม่ได้ เช่น ได้ barbiturate ขนาดสูง hypothermia หรือบาดเจ็บใบหน้ารุนแรง · EEG ถูกรบกวนจากยาได้แต่ CBF ไม่ถูกรบกวน',
      next: 'ประกาศ brain death ตามเกณฑ์ของประเทศ แจ้งญาติ และพิจารณาการบริจาคอวัยวะ'
    },

    /* 8b. BREAST */
    scintimammo: {
      id: 'scintimammo', sys: 'onco', name: 'Scintimammography (SestaMIBI)', iconWord: 'MIBI',
      views: ['onco.slnb'], pin: { 'onco.slnb': [30, 46] }, rq: 'sestamibi breast',
      look: 'จุดจับ 99mTc-sestaMIBI เข้มเฉพาะที่ในเต้านม (± ต่อมน้ำเหลืองรักแร้) — แปลผลแบบ "all or nothing": ถ้าจับ = tumour',
      why: 'SestaMIBI เป็น tumour-seeking agent สะสมในไมโทคอนเดรียของเซลล์มะเร็งที่เมแทบอลิซึมสูง',
      pearl: 'ฉีดที่หลังเท้าเสมอ! ถ้าฉีดที่แขนแล้วรั่ว (extravasation) ต่อมน้ำเหลืองรักแร้จะจับจนดูเหมือนมะเร็งกระจาย · ใช้เป็น second-line เมื่อ mammogram แปลผลยาก (หลังผ่าตัด/ฉายแสง เต้านมแน่นในคนอายุน้อย)',
      next: 'Mammogram + US + biopsy ยังเป็น first-line เสมอ'
    },

    /* 9. HEAD & NECK · VASCULAR */
    neck_unknown_primary: {
      id: 'neck_unknown_primary', sys: 'hn', name: 'Neck Node with Occult Primary (Base of Tongue)', iconWord: 'PRIMARY',
      views: ['hn.pet'], pin: { 'hn.pet': [54, 30] }, rq: 'unknown primary head neck PET',
      look: 'ต่อมน้ำเหลืองคอ level II จับ FDG เข้ม และพบจุดร้อนที่โคนลิ้น/oropharynx ข้างเดียวกัน (primary ที่ส่องกล้องไม่เห็น)',
      why: 'เซลล์มะเร็ง SCC ใช้กลูโคสสูง PET สแกนทั้งตัวจึงเจอ primary ที่เล็กหรือซ่อนอยู่ใต้เยื่อบุ',
      pearl: 'ทำ PET ก่อน panendoscopy/biopsy เพื่อไม่ให้การอักเสบจาก biopsy หลอกตา · หนังสือ: PET เจอทั้ง primary ที่ลิ้นและมะเร็งเต้านมที่ไม่คาดคิด',
      next: 'Targeted biopsy → MDT (chemoradiation/ผ่าตัด) · ส่ง PET/CT ให้ RT planning'
    },
    vocal_cord_ca: {
      id: 'vocal_cord_ca', sys: 'hn', name: 'Unilateral Vocal Cord Carcinoma', iconWord: 'VOCAL',
      views: ['hn.pet'], pin: { 'hn.pet': [46, 42] }, rq: 'laryngeal carcinoma PET',
      look: 'FDG จับเข้มที่สายเสียง "ข้างเดียว" ตรงกับสายเสียงที่บวมผิดรูปบน CT (fusion ยืนยันว่าจำกัดอยู่ที่สายเสียงข้างนั้น)',
      why: 'มะเร็งกล่องเสียงใช้กลูโคสสูง ต่างจากกล้ามเนื้อสายเสียงปกติที่พักอยู่',
      pearl: 'แยกจาก pitfall: ผู้ป่วยพูดคุยระหว่างรอ → สายเสียงร้อน "สองข้างสมมาตร" · ถ้าเส้นประสาท recurrent laryngeal เป็นอัมพาตข้างหนึ่ง ข้างที่ปกติจะร้อนเพราะทำงานชดเชย!',
      next: 'Laryngoscopy + biopsy ยืนยัน แล้ววางแผน RT/ผ่าตัด'
    },
    neck_lymphoma: {
      id: 'neck_lymphoma', sys: 'hn', name: 'Cervical Lymphoma (HD/NHL)', iconWord: 'LYMPH',
      views: ['hn.pet'], pin: { 'hn.pet': [34, 38] }, rq: 'lymphoma neck PET',
      look: 'ต่อมน้ำเหลืองคอหลายต่อมโตและจับ FDG เข้ม อาจต่อเนื่องลง supraclavicular/mediastinum',
      why: 'Lymphoma เป็นสาเหตุต่อมน้ำเหลืองคอโตที่พบบ่อยกว่ามะเร็ง head & neck ในหลายกลุ่มอายุ เซลล์แบ่งตัวเร็วจับ FDG สูง',
      pearl: 'หนังสือ: ตรวจด้วย PET + Ultrasound (US เห็นต่อม low-echo ชัดและนำ biopsy ได้) · PET ใช้ staging ทั้งตัว (เช่น stage IVB)',
      next: 'US-guided core/excisional biopsy → staging PET/CT → ส่ง haematology'
    },
    epiphora_block: {
      id: 'epiphora_block', sys: 'hn', name: 'Nasolacrimal Duct Obstruction (Epiphora)', iconWord: 'BLOCK',
      views: ['hn.dacryo'], pin: { 'hn.dacryo': [40, 44] }, rq: 'dacryoscintigraphy',
      look: 'ข้างที่ตัน tracer ค้างที่ตา/lacrimal sac ไม่ไหลลงโพรงจมูกภายใน 20 นาที ขณะที่ข้างปกติไหลลงถึงจมูก',
      why: 'ท่อน้ำตาตีบหรือตัน (มักเป็น primary acquired NLDO ในผู้สูงอายุหญิง) น้ำตาจึงล้นออกนอกตา',
      pearl: 'Dacryocystography อัดสารด้วยแรงดันอาจทำให้ท่อดูเปิดทั้งที่ทำงานไม่ได้ · scintigraphy เป็น physiological test ที่ผู้ป่วยรับได้ดีกว่า',
      next: 'ส่ง oculoplastic พิจารณา dacryocystorhinostomy (DCR)'
    },
    graft_infection: {
      id: 'graft_infection', sys: 'hn', name: 'Aortic Graft Infection', iconWord: 'GRAFT',
      views: ['hn.vascular'], pin: { 'hn.vascular': [72, 58] }, rq: 'aortic graft infection PET',
      look: 'FDG จับเข้มเฉพาะที่รอบ graft ตรงกับ collection บน CT · WBC scan อาจเห็นเพียงจุดจาง ๆ กลางท้อง',
      why: 'เซลล์อักเสบที่ graft ติดเชื้อใช้กลูโคสสูงและดึงดูด WBC ต่างจาก fibrosis หลังผ่าตัดที่ไม่มีการอักเสบ active',
      pearl: 'Diagnostic algorithm (Frank): Arteriography → CT/US → HMPAO หรือ PET/CT ในรายสงสัย · หลังผ่าตัดใหม่ ๆ FDG จับรอบ graft แบบจาง ๆ สม่ำเสมอได้ ระวังแปลผลเกิน',
      next: 'Prolonged IV antibiotics + vascular surgery (มักต้องเอา graft ออกและ revascularise)'
    }
  };

  /* BASICS LAB & PHYSICS DATA */
  const BASICS = {
    modalities: [
      {
        id: 'xr_ct', name: 'X-Ray & CT', badge: 'Ionising · Anatomy', ionizing: true, color: '#38bdf8',
        source: 'หลอด X-ray ภายนอกยิงผ่านร่างกาย (รังสีหยุดทันทีเมื่อปิดสวิตช์)',
        info: 'ข้อมูลกายวิภาค (Anatomy) อาศัยการดูดกลืนรังสีต่างกันของเนื้อเยื่อ (Air → Bone)',
        best: 'กระดูกหัก, ปอด, เลือดออกสมอง, นิ่วไต, Trauma, Staging กายวิภาค'
      },
      {
        id: 'us', name: 'Ultrasound (US)', badge: 'Non-Ionising · Anatomy', ionizing: false, color: '#34d399',
        source: 'คลื่นเสียงความถี่สูงจากหัวตรวจสะท้อนกลับ Real-time (ไม่ใช้รังสี)',
        info: 'ข้อมูลกายวิภาค + การไหลเวียน (Doppler) · ปลอดภัยที่สุดในหญิงตั้งครรภ์และเด็ก!',
        best: 'ถุงน้ำดี/นิ่ว, ไต/Hydronephrosis, ไทรอยด์ + FNA, สูติกรรม, หลอดเลือดขา'
      },
      {
        id: 'mri', name: 'MRI', badge: 'Non-Ionising · Anatomy', ionizing: false, color: '#f472b6',
        source: 'สนามแม่เหล็กแรงสูง + คลื่นวิทยุ (RF) กระตุ้น H⁺ Proton (ระวังโลหะ/Pacemaker!)',
        info: 'ข้อมูลกายวิภาคเนื้อเยื่ออ่อนละเอียดสูงสุด (+ fMRI ดูสรีรวิทยาสมอง)',
        best: 'สมอง/Stroke, ไขสันหลัง, เส้นเอ็น/ข้อ, ตับ/ทางเดินน้ำดี (MRCP), อุ้งเชิงกราน'
      },
      {
        id: 'nucmed', name: 'Nuclear Medicine (SPECT/PET)', badge: 'Ionising · Physiology', ionizing: true, color: '#a78bfa',
        source: 'ฉีด/กิน/สูดสารเภสัชรังสี → “ตัวผู้ป่วย” เป็นแหล่งปล่อยรังสีแกมมา (γ) ต่อเนื่องจนสลายตัว!',
        info: 'ข้อมูลสรีรวิทยาและระดับโมเลกุล (Physiology / Metabolism) — ภาพอาจดูไม่เหมือนกายวิภาคเลย!',
        best: 'Bone Mets/Stress Fx, ไทรอยด์/พาราไทรอยด์, Cardiac MPI/MUGA, V/Q PE, DMSA/MAG3, DaTscan, PET/CT มะเร็ง'
      }
    ],
    isotopes: [
      { iso: '99mTc', name: 'Technetium-99m', t12: '6 ชม.', rad: 'γ (140 keV)', use: 'พระเอกของเวชศาสตร์นิวเคลียร์! Bone (MDP), Thyroid (TcO4⁻), Parathyroid/Cardiac (SestaMIBI), V/Q (MAA), DMSA, MAG3, HIDA, RBC, WBC' },
      { iso: '123I', name: 'Iodine-123', t12: '13.2 ชม.', rad: 'γ (159 keV)', use: 'ถ่ายภาพคุณภาพสูง (ไม่ทำลายเนื้อเยื่อ): Thyroid scan, 123I-MIBG (Pheo/NET), 123I-FP-CIT (DaTscan Parkinson)' },
      { iso: '131I', name: 'Iodine-131', t12: '8 วัน', rad: 'β⁻ + γ (364 keV)', use: 'การรักษา (Therapy) เป็นหลัก! Graves’, Toxic Nodule, Papillary/Follicular Thyroid CA, 131I-MIBG, 131I-Iodocholesterol (Conn’s 11 วัน)' },
      { iso: '18F', name: 'Fluorine-18', t12: '110 นาที', rad: 'β⁺ → 2×511 keV', use: 'PET/CT: 18F-FDG (มะเร็ง, สมอง, หัวใจ Hibernating), 18F-NaF (Bone PET), 18F-DOPA (Parkinson/NET)' },
      { iso: '111In', name: 'Indium-111', t12: '2.8 วัน', rad: 'γ (171, 245 keV)', use: '111In-Octreotide (NET/Carcinoid), 111In-DTPA (Liquid Gastric Emptying / Cisternography), 111In-WBC' },
      { iso: '67Ga', name: 'Gallium-67', t12: '78 ชม.', rad: 'γ (93, 185, 300 keV)', use: 'Active Sarcoidosis (Panda/Lambda sign), FUO/Infection เรื้อรัง (ถ่ายที่ 48–72 ชม. รอให้ลำไส้เคลียร์)' },
      { iso: '81mKr', name: 'Krypton-81m', t12: '13 วินาที!', rad: 'γ (190 keV)', use: 'ก๊าซตรวจ Ventilation ใน V/Q Scan — ถ่ายพร้อม 99mTc (140 keV) ได้เลยและสลายหมดทันทีไม่ปนเปื้อนห้อง!' },
      { iso: '90Y', name: 'Yttrium-90', t12: '64 ชม.', rad: 'Pure β⁻', use: 'การรักษาเท่านั้น! 90Y Microspheres (SIRT มะเร็งตับ HCC/Liver Mets), 90Y-Ibritumomab (NHL), 90Y-DOTATOC' },
      { iso: '89Sr / 153Sm', name: 'Strontium-89 / Samarium-153', t12: '50.5 วัน / 46 ชม.', rad: 'β⁻ (± γ)', use: 'บรรเทาอาการปวดจาก Bone Metastases (ต้องมี Positive Bone Scan ก่อนเสมอ!)' }
    ],
    hlPresets: [
      { label: '99mTc-MDP (Bone)', tp: 6, tb: 24, note: 't½ phys = 6h, t½ biol ≈ 24h → t½ eff = 4.8h (ขับทางไตเร็ว)' },
      { label: '18F-FDG (PET)', tp: 1.83, tb: 12, note: 't½ phys = 1.83h (110m), t½ biol ≈ 12h → t½ eff ≈ 1.59h (สลายไวมาก)' },
      { label: '131I (Thyroid)', tp: 192, tb: 240, note: 't½ phys = 8d (192h), t½ biol ≈ 10d (240h) → t½ eff ≈ 106.7h (4.4 วัน!)' },
      { label: '123I-MIBG', tp: 13.2, tb: 36, note: 't½ phys = 13.2h, t½ biol ≈ 36h → t½ eff ≈ 9.66h' }
    ],
    unitsAndSafety: [
      { k: 'หน่วยกัมมันตภาพรังสี: Becquerel (Bq) vs Curie (Ci)', c: '#a78bfa', v: '1 Bq = 1 การสลายตัว/วินาที (หน่วย SI) · งานตรวจวินิจฉัยใช้ MBq (10⁶ Bq) ส่วนงานรักษาใช้ GBq (10⁹ Bq) · หน่วยเก่าในสหรัฐฯ: 1 mCi = 37 MBq (1 Ci = 3.7 × 10¹⁰ Bq)' },
      { k: 'หลัก ALARA (As Low As Reasonably Achievable)', c: '#34d399', v: 'ใช้ปริมาณรังสีต่ำสุดที่ยังได้ภาพวินิจฉัยชัดเจน ตรวจสอบชื่อผู้ป่วย–ชนิดสาร–วัด Dose calibrator ก่อนฉีดทุกครั้ง (ควบคุมตามกฎหมายเช่น ARSAC/IR(ME)R)' },
      { k: 'Pregnancy Rule (หญิงวัยเจริญพันธุ์ 12–55 ปี)', c: '#fb7185', v: 'ต้องซักประวัติประจำเดือน/การคุมกำเนิด/โอกาสตั้งครรภ์เสมอ (ในวัยรุ่นซักอย่างเหมาะสมโดยมีเจ้าหน้าที่หญิงและไม่มีผู้ปกครองอยู่ด้วย) · ข้อยกเว้น: V/Q Scan ทำได้ในหญิงตั้งครรภ์ที่สงสัย PE เพราะประโยชน์สูงกว่าความเสี่ยงมาก!' },
      { k: 'Breastfeeding & Incontinence', c: '#fbbf24', v: 'สารรังสีบางตัวขับออกทางน้ำนม (เช่น 99mTcO4⁻, 131I) ต้องงดให้นมชั่วคราวหรือหยุดถาวรตามชนิดไอโซโทป · ผู้ป่วยกลั้นปัสสาวะไม่อยู่ต้องแจ้งแผนกล่วงหน้าเพื่อป้องกันการปนเปื้อน (อาจต้องใส่สายสวน)' }
    ]
  };

  /* RADIONUCLIDE THERAPY & THERANOSTICS DATA */
  const THERAPY = {
    concept: {
      betaRange: 'อนุภาค Beta-minus (β⁻) มีระยะวิ่งในเนื้อเยื่อเพียง 2–11 mm → ทำลายเซลล์เป้าหมายอย่างแม่นยำโดยกระทบรอบข้างน้อยที่สุด (ต่างจากรังสี γ ที่ทะลุออกนอกตัวเพื่อถ่ายภาพ)',
      theranostics: '“See what you treat, Treat what you see” — ใช้ไอโซโทปปล่อย γ/β⁺ ถ่ายภาพก่อนเพื่อพิสูจน์ว่าก้อนมีตัวรับจริง แล้วจึงสลับมาติดฉลากด้วยไอโซโทปปล่อย β⁻ เพื่อยิงทำลายก้อนนั้นโดยตรง!'
    },
    pairs: [
      { diag: '123I / 99mTcO4⁻', tx: '131I (NaI)', target: 'NIS Symporter — Graves’ / Papillary & Follicular Thyroid CA' },
      { diag: '123I-MIBG', tx: '131I-MIBG', target: 'NET Transporter — Medullary Thyroid CA / Carcinoid / Metastatic Pheo' },
      { diag: '68Ga-DOTATATE / 111In-Octreotide', tx: '177Lu-DOTATATE / 90Y-Lanreotide', target: 'Somatostatin Receptor (SSTR2) — Neuroendocrine Tumors (NET)' },
      { diag: '99mTc-MDP Bone Scan', tx: '89Sr / 153Sm-EDTMP / 223Ra', target: 'Osteoblastic Bone Metastases (บรรเทาอาการปวดกระดูก)' }
    ],
    benign: [
      {
        title: 'Graves’ Disease (Diffuse Toxic Goitre)',
        isotope: '131I (NaI) · 400–550 MBq (Oral)',
        detail: 'นิยมให้ขนาด ~550 MBq เพื่อให้คุมโรคเร็วแล้วให้ Thyroxine ทดแทน (แม้ให้ขนาดต่ำ 400 MBq ผู้ป่วยถึง ~95% ก็มักกลายเป็น Hypothyroid ภายใน 1 ปี จึงต้องติดตาม TFT เสมอ!)'
      },
      {
        title: 'Toxic Autonomous Nodule',
        isotope: '131I (NaI) · ~450 MBq (Oral)',
        detail: 'แร่ไอโอดีนจะพุ่งเข้าทำลายเฉพาะก้อนที่ร้อน ส่วนเนื้อไทรอยด์ปกติที่หลับอยู่ (Suppressed) จะไม่ได้รับรังสีและตื่นกลับมาทำงานใน 3–6 เดือน ทำให้ผู้ป่วยมักกลับมา Euthyroid!'
      },
      {
        title: 'Toxic Multinodular Goitre (Toxic MNG)',
        isotope: '131I (NaI) · 550 MBq (Oral)',
        detail: 'ใช้ได้ผลดีใน Toxic MNG (แต่ Non-toxic MNG ที่กดเบียดหลอดลมไม่ตอบสนองต่อ 131I → รักษาด้วยการผ่าตัด!)'
      }
    ],
    precautions: [
      'ห้ามตั้งครรภ์เด็ดขาด (ตรวจ UPT ก่อนกลืนแร่) และคุมกำเนิดอย่างน้อย 6 เดือนหลังรักษาทั้งชายและหญิง',
      'หลีกเลี่ยงการใกล้ชิดเด็กเล็กและหญิงตั้งครรภ์ตามระยะเวลาที่กำหนด (เช่น 1–3 สัปดาห์ตามขนาดยา)',
      'ดื่มน้ำมาก ๆ กดชักโครก 2 ครั้งหลังปัสสาวะ ล้างมือสะอาด และไม่ควรมีภาวะกลั้นปัสสาวะไม่อยู่',
      'ต้องเซ็นใบยินยอม (Informed consent) และติดตามผลเลือด TFT ต่อเนื่องเพื่อเริ่ม Thyroxine ทันทีเมื่อเข้าสู่ภาวะ Hypothyroid'
    ],
    malignant: [
      {
        title: 'Papillary / Follicular Thyroid Carcinoma',
        isotope: '131I · 3.7–5.5 GBq (Post-Total Thyroidectomy)',
        detail: 'ทำหลังผ่าตัด Total thyroidectomy เมื่อ TSH สูงขึ้น (กระตุ้นเซลล์มะเร็งที่เหลือจับ 131I) → ถ่าย Post-ablation Whole-Body Scan ที่วันที่ 7 เพื่อหาเนื้อเหลือและ Metastases ในปอด/กระดูก · ตรวจติดตามด้วย 123I'
      },
      {
        title: 'Medullary Thyroid CA / NET / Metastatic Pheo',
        isotope: '131I-MIBG (หรือ 177Lu-DOTATATE / 90Y-Lanreotide)',
        detail: 'Medullary Thyroid CA เป็น NET จึง “ไม่จับ 131I-Iodide” ต้องรักษาด้วย 131I-MIBG! · ต้องสแกนด้วย 123I-MIBG ก่อนเสมอ ถ้าก้อนไม่จับ MIBG ให้เปลี่ยนไปใช้กลุ่ม Somatostatin analogue (PRRT)'
      },
      {
        title: 'Painful Osteoblastic Bone Metastases',
        isotope: '89Sr (Strontium-89) · 153Sm-EDTMP · 186Re-HEDP',
        detail: 'ไอโซโทปปล่อย β⁻ จับที่ขอบรอบรอยโรคกระดูกช่วยลดปวดได้นานหลายเดือน (ต้องมี Positive Bone Scan ยืนยัน Osteoblastic activity และเช็ก CBC ระวังไขกระดูกกดตัว)'
      },
      {
        title: 'HCC & Unresectable Liver Metastases (SIRT)',
        isotope: '90Y Glass/Resin Microspheres · 131I-Lipiodol',
        detail: 'ฉีดผ่านสายสวนเข้าหลอดเลือดแดงตับ (Selective hepatic artery) โดยตรง อนุภาคไปอุดในเส้นเลือดเนื้องอกและปล่อยรังสี β⁻ ทำลายก้อนเฉพาะที่ (ประเมินผลด้วย CT และ 18F-FDG PET)'
      },
      {
        title: 'Non-Hodgkin Lymphoma (Follicular NHL)',
        isotope: '90Y-Ibritumomab Tiuxetan (Zevalin)',
        detail: 'Radioimmunotherapy ใช้ Monoclonal antibody จำเพาะต่อ CD20 บนเซลล์ B-cell lymphoma พารังสี β⁻ ไปทำลายก้อนอย่างจำเพาะ (Pure β⁻ จึงไม่ต้องนอนห้องตะกั่วเหมือน 131I-Tositumomab)'
      }
    ]
  };

  window.NUKIE_DATA = { SYSTEMS, VIEWS, LESIONS, BASICS, THERAPY };
})();
