/* Doctor Mode — Part 5: Pediatrics, Growth, Nutrition & Exanthems (P1.1–P1.10 — 10 Patient Cards).
   Links to matching repo numbers/flows where present (b4/b7 Kawasaki, b4 rashfever, b8 Rotavirus/jaundice);
   pediatric-specific cutpoints live on the card with sourceRef: null.
   Registers itself through window.DOCTOR_MODE_PARTS (shared plumbing for Parts 2–5). */
(function () {
  'use strict';

  const CARDS = [
    {
      id: 'ped-hydro', artKey: 'hydro', group: 'P1', code: 'P1.1', idNum: 'NLE-PED-001',
      title: 'Macrocephaly / Hydrocephalus', thTitle: 'ศีรษะโตผิดปกติและภาวะโพรงสมองคั่งน้ำ',
      chapterId: 'b3', box: null, systemLabel: 'Pediatrics · P1 Neuro & Growth',
      accent: '#0284c7', glowColor: '#38bdf8', activeOrgans: ['brain'], symptomTags: ['peds', 'headache'],
      searchTerms: 'macrocephaly hydrocephalus head circumference +2 sd 97th percentile frontal bossing sunset eyes bulging fontanelle scalp veins vp shunt cranial ultrasound',
      portrait: { cues: ['ศีรษะโตผิดสัดส่วนชัดเจน (Macrocephaly)', 'หน้าผากนูน (Frontal bossing) + เส้นเลือดหนังศีรษะชัด', 'ตาเหลือกมองลงล่าง (Sunset eyes)'] },
      fullBody: {
        habitus: 'INFANT · DISPROPORTIONATE MACROCEPHALY',
        cues: ['เทียบสเกลส่วนสูงเห็นหัวโตกว่าลำตัวชัดเจน', 'โพรงสมอง (Ventricles) ขยายโตเรืองแสงฟ้า']
      },
      labs: [
        { name: 'วัดรอบศีรษะ (OFC) เทียบกราฟ + วัดรอบศีรษะพ่อแม่', role: 'initial', note: '> +2 SD (> 97th percentile) หรือตัดเส้นเปอร์เซ็นไทล์เร็ว' },
        { name: 'ตรวจกระหม่อมหน้า (Anterior fontanelle) + ตา', role: 'initial', note: 'กระหม่อมโป่งตึง + Sunset eyes = Increased ICP' },
        { name: 'Cranial Ultrasound (ถ้ากระหม่อมยังไม่ปิด)', role: 'confirm', note: 'ตรวจเร็ว ปลอดภัย ไม่ต้องดมยา ดู ventriculomegaly' },
        { name: 'CT / MRI Brain', role: 'confirm', note: 'แยก Communicating vs Non-communicating (Aqueductal stenosis / เนื้องอก)' }
      ],
      cutpoints: [
        {
          id: 'ped-ofc', label: 'Head Circumference (OFC)', displayValue: '> +2 SD (หรือ > 97th percentile)',
          zones: [{ type: 'normal', pct: 55, text: '−2 ถึง +2 SD ปกติ' }, { type: 'abnormal', pct: 45, text: '> +2 SD Macrocephaly' }],
          markerPct: 55, markerText: '+2 SD (P97)',
          note: 'หากเด็กพัฒนาการปกติ กระหม่อมไม่โป่ง และพ่อแม่หัวโต = Benign familial macrocephaly', sourceRef: null
        },
        {
          id: 'ped-icp', label: 'สัญญาณอันตราย Increased ICP ในทารก', displayValue: 'กระหม่อมโป่ง + Sunset eyes + เส้นเลือดหนังศีรษะชัด',
          zones: [{ type: 'normal', pct: 40, text: 'ติดตาม OFC ซ้ำ' }, { type: 'abnormal', pct: 60, text: 'มี IICP → Imaging ด่วน' }],
          markerPct: 40, markerText: 'Red flags',
          note: 'Cushing triad (BP สูง · ชีพจรช้า · หายใจผิดปกติ) เป็นอาการระยะท้ายมาก', sourceRef: null
        }
      ],
      diagnosisTree: {
        startLabel: 'เด็กเล็ก OFC > +2 SD (> 97th percentile) → ประเมินอาการ IICP และพัฒนาการ',
        branches: [
          { cond: 'กระหม่อมโป่งตึง · Sunset eyes · อาเจียนพุ่ง · OFC โตเร็ว', dx: 'Hydrocephalus (IICP)', sub: 'Cranial US / MRI ด่วน → ปรึกษาประสาทศัลยกรรม (VP shunt / ETV)' },
          { cond: 'ไม่มี IICP · พัฒนาการปกติ · พ่อ/แม่ OFC > 97th', dx: 'Benign Familial Macrocephaly', sub: 'ติดตามการเจริญเติบโตและพัฒนาการตามนัด' },
          { cond: 'มีจุดสีน้ำตาล Café-au-lait / พัฒนาการช้า', dx: 'Syndromic / Neurocutaneous (NF1, Sotos)', sub: 'ตรวจ MRI brain + ประเมินพันธุกรรม' }
        ]
      }
    },
    {
      id: 'ped-malnutrition', artKey: 'malnutrition', group: 'P1', code: 'P1.2', idNum: 'NLE-PED-002',
      title: 'Malnutrition (Marasmus vs Kwashiorkor)', thTitle: 'ภาวะทุพโภชนาการรุนแรงในเด็ก',
      chapterId: null, box: null, systemLabel: 'Pediatrics · P1 Nutrition',
      accent: '#b45309', glowColor: '#f59e0b', activeOrgans: ['liver'], symptomTags: ['peds', 'edema', 'rash'],
      searchTerms: 'malnutrition marasmus kwashiorkor sam severe acute malnutrition weight for height -2 -3 sd muac 11.5 flag sign flaky paint rash refeeding syndrome phosphate potassium',
      portrait: { cues: ['หน้าบวมกลม (Kwashiorkor) หรือแก้มตอบ (Marasmus)', 'ผมสีซีดแดงเป็นแถบ (Flag sign)'] },
      fullBody: {
        habitus: 'STUNTED · EDEMA / FLAKY-PAINT RASH',
        cues: ['ตัวเล็กผอมเตี้ยบนสเกลส่วนสูง แขนขาลีบ', 'ท้องป่องโต + ขาบวม + ผื่นผิวหนังลอกเป็นเกล็ด (Flaky-paint rash)']
      },
      labs: [
        { name: 'Weight-for-Height (WHZ) · Height-for-Age · MUAC', role: 'confirm', note: 'WHZ < −3 SD หรือ MUAC < 11.5 cm หรือบวมสองข้าง = SAM' },
        { name: 'Blood Glucose · Electrolytes (K⁺, PO₄³⁻, Mg²⁺)', role: 'initial', note: 'ระวัง Hypoglycemia และ Refeeding syndrome (PO₄/K/Mg ตกฮวบ)' },
        { name: 'Serum Albumin · CBC · Infection workup', role: 'initial', note: 'Kwashiorkor: Albumin ต่ำเด่น · ไข้มักไม่สูงแม้ติดเชื้อรุนแรง' }
      ],
      cutpoints: [
        {
          id: 'ped-whz', label: 'WHO Severe Acute Malnutrition (SAM · 6–59 เดือน)', displayValue: 'WHZ < −3 SD · MUAC < 11.5 cm · Bilateral edema',
          zones: [{ type: 'abnormal', pct: 35, text: '< −3 SD (SAM)' }, { type: 'warn', pct: 30, text: '−3 ถึง −2 (MAM)' }, { type: 'normal', pct: 35, text: '≥ −2 SD ปกติ' }],
          markerPct: 35, markerText: '−3 SD / 11.5',
          note: 'เจอข้อใดข้อหนึ่งจาก 3 ข้อถือเป็น SAM · MUAC < 11.5 cm ใช้คัดกรองภาคสนามเร็วมาก', sourceRef: null
        },
        {
          id: 'ped-refeed', label: 'Refeeding Syndrome (ช่วงเริ่มให้อาหาร)', displayValue: 'Hypophosphatemia · Hypokalemia · Hypomagnesemia',
          zones: [{ type: 'abnormal', pct: 50, text: 'เริ่ม F-75 ช้าๆ + เสริม K/Mg/PO₄' }, { type: 'warn', pct: 50, text: 'ห้ามให้เหล็กสัปดาห์แรก' }],
          markerPct: 50, markerText: 'F-75 → F-100',
          note: 'WHO 10 steps: แก้น้ำตาล/อุณหภูมิ/ขาดน้ำ/ติดเชื้อก่อน → เริ่ม F-75 → ค่อยเพิ่มเป็น F-100 และให้ธาตุเหล็กทีหลัง', sourceRef: null
        }
      ],
      diagnosisTree: {
        startLabel: 'เด็กตัวเล็กผอมหรือบวมผิดปกติ → ประเมิน WHZ, MUAC และอาการบวม',
        branches: [
          { cond: 'ผอมหนังหุ้มกระดูก · แขนขาลีบ · ไม่มีบวม · ขาดทั้งพลังงานและโปรตีน', dx: 'Marasmus', sub: 'รักษาตาม WHO SAM (F-75 → F-100) · ระวัง hypothermia/hypoglycemia' },
          { cond: 'บวมกดบุ๋มสองข้าง · ท้องโตไขมันพอกตับ · Flag sign · Flaky-paint rash', dx: 'Kwashiorkor', sub: 'ขาดโปรตีนเด่น · Albumin ต่ำ · รักษา SAM + เฝ้าระวัง refeeding' },
          { cond: 'WHZ −2 ถึง −3 SD ไม่มีบวม กินได้ปกติ', dx: 'Moderate Acute Malnutrition (MAM)', sub: 'เสริมอาหารพลังงานสูง + ติดตามน้ำหนักใกล้ชิด' }
        ]
      }
    },
    {
      id: 'ped-shortstat', artKey: 'shortstat', group: 'P1', code: 'P1.3', idNum: 'NLE-PED-003',
      title: 'Short Stature (GHD vs Familial / CDGP)', thTitle: 'ภาวะตัวเตี้ยในเด็ก',
      chapterId: 'b10', box: null, systemLabel: 'Pediatrics · P1 Growth & Endo',
      accent: '#2563eb', glowColor: '#60a5fa', activeOrgans: ['pituitary'], symptomTags: ['peds'],
      searchTerms: 'short stature ghd growth hormone deficiency familial cdgp constitutional delay height -2 sd 3rd percentile growth velocity 4 5 cm bone age chronological age igf-1 tsh karyotype turner',
      portrait: { cues: ['ใบหน้าอ่อนเยาว์กลมมนกว่าอายุจริง (Cherubic face)', 'แก้มกลมสมมาตร'] },
      fullBody: {
        habitus: 'PROPORTIONATE SHORT STATURE',
        cues: ['ระดับส่วนสูงต่ำกว่าเส้นมาตรฐานชัดเจน (สัดส่วนสมมาตร)', 'ต่อมใต้สมองเรืองแสงฟ้า']
      },
      labs: [
        { name: 'Plot กราฟส่วนสูง + คำนวณ Growth Velocity & Mid-parental Height', role: 'initial', note: 'Height < −2 SD (< 3rd percentile) · GV < 4–5 cm/yr ผิดปกติ' },
        { name: 'Bone Age X-ray (ข้อมือซ้าย)', role: 'confirm', note: 'เทียบ Bone Age (BA) กับ Chronological Age (CA) เป็นจุดแยกหลัก' },
        { name: 'IGF-1 · IGFBP-3 · TSH / Free T4', role: 'confirm', note: 'คัดกรอง GHD และ Hypothyroidism' },
        { name: 'Karyotype (เด็กหญิงทุกรายที่ตัวเตี้ยไม่ทราบสาเหตุ)', role: 'confirm', note: 'ตัด Turner syndrome (45,X)' }
      ],
      cutpoints: [
        {
          id: 'ped-ht-sd', label: 'นิยาม Short Stature & Growth Velocity', displayValue: 'Height < −2 SD (< P3) · GV < 4–5 cm/ปี (วัยเรียน)',
          zones: [{ type: 'abnormal', pct: 40, text: '< −2 SD / GV < 4–5' }, { type: 'normal', pct: 60, text: '≥ −2 SD / GV ปกติ' }],
          markerPct: 40, markerText: '−2 SD / 5 cm',
          note: 'GV ปกติ (≥ 5 cm/yr) มักเป็น Normal variant (FSS / CDGP) · GV ช้าลง/ตัดเส้นลง = Pathologic', sourceRef: null
        },
        {
          id: 'ped-boneage', label: 'Bone Age (BA) vs Chronological Age (CA)', displayValue: 'BA = CA (Familial) · BA < CA (CDGP / Endo)',
          zones: [{ type: 'normal', pct: 33, text: 'BA = CA (FSS)' }, { type: 'warn', pct: 33, text: 'BA < CA + GV ปกติ (CDGP)' }, { type: 'abnormal', pct: 34, text: 'BA < CA + GV ช้า (GHD/HypoT)' }],
          markerPct: 66, markerText: 'BA vs CA',
          note: 'CDGP (โตช้ากว่าวัย) มักมีประวัติพ่อ/แม่เข้าวัยรุ่นช้า แต่ความสูงสุดท้ายปกติ', sourceRef: null
        }
      ],
      diagnosisTree: {
        startLabel: 'เด็กส่วนสูง < −2 SD (< P3) → ดู Growth Velocity (GV) และ Bone Age',
        branches: [
          { cond: 'GV ปกติ · BA = CA · พ่อแม่เตี้ย', dx: 'Familial Short Stature (FSS)', sub: 'Normal variant · ความสูงสุดท้ายตาม Mid-parental height' },
          { cond: 'GV ปกติ · BA < CA · พ่อแม่เคยเป็นหนุ่มสาวช้า', dx: 'Constitutional Delay (CDGP)', sub: 'Normal variant · โตทันเพื่อนตอนเข้าวัยรุ่น' },
          { cond: 'GV ช้า (< 4–5 cm/yr) · BA < CA · หน้าอ่อนเยาว์ · IGF-1 ต่ำ', dx: 'Endocrine (GHD / Hypothyroidism / Cushing)', sub: 'ตรวจ TSH/FT4, IGF-1, GH stimulation test → ให้ GH / LT4' },
          { cond: 'เด็กหญิงเตี้ย + คอแผ่ + หัวนมห่าง (หรือไม่มีอาการอื่น)', dx: 'Turner Syndrome (45,X)', sub: 'ส่ง Karyotype + Echo (Coarctation/Bicuspid AV)' }
        ]
      }
    },
    {
      id: 'ped-scurvy', artKey: 'scurvy', group: 'P1', code: 'P1.4', idNum: 'NLE-PED-004',
      title: 'Scurvy (Vit C Deficiency) & Severe Dental Caries', thTitle: 'โรคลักปิดลักเปิด (ขาดวิตามินซี) และฟันผุรุนแรง',
      chapterId: null, box: null, systemLabel: 'Pediatrics · P1 Nutrition & Oral',
      accent: '#e11d48', glowColor: '#fb7185', activeOrgans: ['bones'], symptomTags: ['peds', 'bleeding'],
      searchTerms: 'scurvy vitamin c deficiency ascorbic acid dental caries bleeding gums perifollicular petechiae corkscrew hair pseudoparalysis wimberger ring frankel line 0.2',
      portrait: { cues: ['ฟันผุสีน้ำตาล-ดำชัดเจน (Severe dental caries)', 'เหงือกบวมแดงจัดมีเลือดออกตามไรฟัน (Bleeding gums)'] },
      fullBody: {
        habitus: 'PAINFUL FLEXED LEGS · PETECHIAE',
        cues: ['จุดเลือดออกรอบรูขุมขน (Perifollicular petechiae) ที่ต้นขา/หน้าแข้ง', 'ท่ายืนเข่างอเจ็บขา (Pseudoparalysis) + หัวเข่าเรืองแสง']
      },
      labs: [
        { name: 'Dietary History (กินนม UHT อย่างเดียว ไม่กินผักผลไม้)', role: 'initial', note: 'Clue สำคัญมากในเด็กเล็ก/เด็กออทิสติกที่เลือกกิน' },
        { name: 'Serum Vitamin C (Ascorbic acid)', role: 'confirm', note: '< 0.2 mg/dL ยืนยัน Scurvy (รักษาก่อนผลออกได้ถ้าคลินิกชัด)' },
        { name: 'X-ray Knee (Long bones)', role: 'confirm', note: 'Wimberger ring · White line of Frankel · Trümmerfeld zone · Pelkan spur' },
        { name: 'CBC · Ferritin · Coagulogram', role: 'initial', note: 'มักพบ Iron deficiency anemia ร่วมด้วย · Plt/PT/aPTT ปกติ' }
      ],
      cutpoints: [
        {
          id: 'ped-vitc', label: 'Serum Vitamin C (Ascorbic acid)', displayValue: '< 0.2 mg/dL = Deficiency (Scurvy)',
          zones: [{ type: 'abnormal', pct: 35, text: '< 0.2 Scurvy' }, { type: 'warn', pct: 25, text: '0.2–0.4 ต่ำ' }, { type: 'normal', pct: 40, text: '> 0.4 mg/dL ปกติ' }],
          markerPct: 35, markerText: '0.2',
          note: 'ให้ Vitamin C 100–300 mg/วัน อาการปวดขา/เลือดออกดีขึ้นเร็วมากภายใน 1–2 สัปดาห์', sourceRef: null
        },
        {
          id: 'ped-scurvy-xray', label: 'X-ray Knee Classic Signs', displayValue: 'Wimberger ring + Frankel line + Subperiosteal hemorrhage',
          zones: [{ type: 'abnormal', pct: 50, text: 'Scurvy: เจ็บขา + เหงือกเลือดออก' }, { type: 'warn', pct: 50, text: 'แยกจาก Rickets / Leukemia / Abuse' }],
          markerPct: 50, markerText: 'X-ray Knee',
          note: 'ต้องแยกจาก Rickets (ข้อมือ/เข่าบาน fraying/cupping) และ Leukemia (CBC ผิดปกติ)', sourceRef: null
        }
      ],
      diagnosisTree: {
        startLabel: 'เด็กไม่ยอมเดิน/เจ็บขา + เหงือกบวมเลือดออก + ฟันผุมาก → ซักประวัติอาหารและส่ง CBC + X-ray',
        branches: [
          { cond: 'ไม่กินผักผลไม้ · Perifollicular petechiae · X-ray มี Wimberger/Frankel · Plt ปกติ', dx: 'Scurvy (Vitamin C Deficiency)', sub: 'ให้ Vitamin C ทดแทน + แก้โภชนาการและดูแลฟันผุ' },
          { cond: 'ขาโก่ง · ข้อมือบาน · Rachitic rosary · ALP สูง · Ca/PO₄ ต่ำ', dx: 'Rickets (Vitamin D Deficiency)', sub: 'X-ray: Cupping & fraying metaphysis → ให้ Vit D + Ca' },
          { cond: 'ปวดกระดูก + ซีด + เกล็ดเลือดต่ำ + ตับม้ามโต', dx: 'Acute Leukemia', sub: 'ส่ง PBS ดู Blast + Bone marrow' }
        ]
      }
    },
    {
      id: 'ped-kawasaki', artKey: 'kawasaki', group: 'P1', code: 'P1.5', idNum: 'NLE-B7-KAW',
      title: 'Kawasaki Disease', thTitle: 'โรคคาวาซากิ',
      chapterId: 'b7', box: null, systemLabel: 'Pediatrics · P1 Vasculitis',
      accent: '#dc2626', glowColor: '#f87171', activeOrgans: ['heart'], symptomTags: ['peds', 'fever', 'rash'],
      searchTerms: 'kawasaki disease fever 5 days crash criteria strawberry tongue bilateral conjunctivitis cervical lymphadenopathy palmar erythema coronary aneurysm z-score 2.5 ivig 10 days aspirin',
      portrait: { cues: ['ไข้สูง + ตาแดงสองข้างไม่มีขี้ตา', 'ริมฝีปากแดงแตก + ลิ้นสตรอว์เบอร์รี', 'ต่อมน้ำเหลืองที่คอโตข้างเดียว (≥ 1.5 cm)'] },
      fullBody: {
        habitus: 'FEBRILE CHILD · EXANTHEM & SWOLLEN HANDS/FEET',
        cues: ['ผื่นแดงกระจายตามลำตัวและขา', 'ฝ่ามือและฝ่าเท้าบวมแดงจัด', 'หัวใจ/หลอดเลือดโคโรนารีเรืองแสงแดง']
      },
      labs: [
        { name: 'เกณฑ์คลินิก: ไข้ ≥ 5 วัน + ≥ 4/5 CRASH', role: 'confirm', note: 'Conjunctivitis · Rash · Adenopathy · Strawberry tongue/lips · Hands/feet' },
        { name: 'CBC · ESR · CRP · LFT · UA', role: 'initial', note: 'WBC สูง · Thrombocytosis (สัปดาห์ที่ 2) · ESR/CRP สูง · Sterile pyuria' },
        { name: 'Echocardiogram (Baseline + 2 & 6 wk)', role: 'confirm', note: 'วัด Coronary artery Z-score (≥ 2.5 = Aneurysm)' }
      ],
      cutpoints: [
        {
          id: 'ped-kaw-fever', label: 'เกณฑ์วินิจฉัย Kawasaki (CRASH)', displayValue: 'ไข้ ≥ 5 วัน + ≥ 4 ใน 5 ข้อ (อายุ < 5 ปี)',
          zones: [{ type: 'warn', pct: 40, text: '2–3 ข้อ → Incomplete KD' }, { type: 'abnormal', pct: 60, text: '≥ 4/5 ข้อ = Complete KD' }],
          markerPct: 40, markerText: '≥ 5 วัน + 4/5',
          note: 'BCG scar แดงบวมเป็น clue เด่นในเด็กไทย · Incomplete KD ใช้ lab (CRP ≥ 3, ESR ≥ 40) + Echo ช่วย', sourceRef: { ch: 'b4', matchName: 'Kawasaki ไข้นาน' }
        },
        {
          id: 'ped-kaw-ivig', label: 'เวลาทองการให้ IVIG & Coronary Z-score', displayValue: 'IVIG 2 g/kg ภายใน < 10 วัน · Z-score ≥ 2.5 = Aneurysm',
          zones: [{ type: 'normal', pct: 50, text: 'IVIG < 10 วัน (ลด CAA < 5%)' }, { type: 'abnormal', pct: 50, text: 'Z-score ≥ 2.5 (Aneurysm)' }],
          markerPct: 50, markerText: '< 10d / Z 2.5',
          note: 'ให้ IVIG 2 g/kg + Aspirin (ขนาดสูงลดอักเสบแล้วลดเป็น low-dose 3–5 mg/kg/day) · เลื่อนวัคซีนเชื้อเป็น 11 เดือน', sourceRef: null
        }
      ],
      diagnosisTree: {
        startLabel: 'เด็ก < 5 ปี ไข้สูง ≥ 5 วัน + ตาแดง/ปากแดง/ผื่น/มือเท้าบวม/คอโต',
        branches: [
          { cond: 'ครบ ≥ 4/5 CRASH criteria', dx: 'Complete Kawasaki Disease', sub: 'ให้ IVIG 2 g/kg + Aspirin ทันที (< 10 วัน) + ทำ Echo' },
          { cond: 'ไข้ ≥ 5 วัน + แค่ 2–3 ข้อ + ESR/CRP สูงมาก ± Echo ผิดปกติ', dx: 'Incomplete (Atypical) Kawasaki', sub: 'รักษาด้วย IVIG + Aspirin เช่นเดียวกันเพื่อป้องกัน Coronary aneurysm' },
          { cond: 'มีขี้ตาเยอะ + ไอ/น้ำมูก + จุดขาว Koplik', dx: 'แยกจาก Measles / Adenovirus / Scarlet fever', sub: 'Measles ไม่บวมมือเท้า · Scarlet fever ตอบ Penicillin' }
        ]
      }
    },
    {
      id: 'ped-exanthem', artKey: 'exanthem', group: 'P1', code: 'P1.6', idNum: 'NLE-B4-029',
      title: 'Pediatric Exanthems (Measles / Rubella / Scarlet Fever)', thTitle: 'ไข้ออกผื่นในเด็ก (หัด · หัดเยอรมัน · ไข้อีดำอีแดง)',
      chapterId: 'b4', box: 29, systemLabel: 'Pediatrics · P1 Infectious Exanthems',
      accent: '#e11d48', glowColor: '#fb7185', activeOrgans: ['skin'], symptomTags: ['peds', 'fever', 'rash'],
      searchTerms: 'exanthem measles rubella scarlet fever roseola parvovirus koplik spots 3c circumoral pallor strawberry tongue sandpaper rash pastia line fever to rash timeline rapid strep igm',
      portrait: { cues: ['ตาแดงน้ำมูกไหล + จุดขาว Koplik spots ในกระพุ้งแก้ม (หัด)', 'ผื่นสากแดงรอบปากซีด (Circumoral pallor) + ลิ้นสตรอว์เบอร์รี (ไข้อีดำอีแดง)'] },
      fullBody: {
        habitus: 'FEBRILE EXANTHEM · CEPHALOCAUDAL SPREAD',
        cues: ['ผื่นแดงปื้น (Maculopapular rash) กระจายจากใบหน้าลงลำตัวและแขนขา']
      },
      labs: [
        { name: 'ซัก Fever-to-Rash Timeline + ลักษณะผื่น', role: 'initial', note: 'Clue แยกโรคเร็วที่สุดในห้องตรวจ' },
        { name: 'Rapid Strep Test / Throat Swab Culture', role: 'confirm', note: 'ยืนยัน Group A Strep ใน Scarlet fever' },
        { name: 'Measles / Rubella IgM (หรือ PCR)', role: 'confirm', note: 'ยืนยันการระบาด + รายงานโรคติดต่อ' }
      ],
      cutpoints: [
        {
          id: 'ped-rash-time', label: 'Fever-to-Rash Timeline Tree', displayValue: '1–2 วัน (Rubella/Scarlet) vs 3–4 วัน (Measles/Roseola)',
          zones: [{ type: 'warn', pct: 45, text: '1–2 วัน: Rubella / Scarlet' }, { type: 'abnormal', pct: 55, text: '3–4 วัน: Measles (ไข้ยังสูง) / Roseola (ไข้ลง)' }],
          markerPct: 45, markerText: 'D1–2 | D3–4',
          note: 'Measles: ไข้สูงขึ้นพร้อมผื่นลามหัว→เท้า + 3C + Koplik · Roseola (HHV-6): ไข้สูง 3 วันแล้วไข้ลดปุ๊บผื่นขึ้นลำตัว', sourceRef: null
        },
        {
          id: 'ped-scarlet-cue', label: 'Clue เด่นแต่ละโรค (1-line Board Pearl)', displayValue: 'Koplik (หัด) · LN หลังหู (หัดเยอรมัน) · Sandpaper (อีดำอีแดง)',
          zones: [{ type: 'abnormal', pct: 33, text: 'Measles: 3C + Koplik' }, { type: 'warn', pct: 33, text: 'Rubella: Postauricular LN' }, { type: 'normal', pct: 34, text: 'Scarlet: Sandpaper + Pastia' }],
          markerPct: 33, markerText: 'Clue เดียว',
          note: 'Measles ต้องให้ Vitamin A (ลดตาย/ตาบอด) · Scarlet fever ให้ Amoxicillin/Penicillin V 10 วันกัน Rheumatic fever', sourceRef: null
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b4', flowId: 'rashfever' },
        startLabel: 'เด็กไข้ + ผื่นแดง → ดูจุดเด่น 1 อย่างและวันที่ผื่นขึ้น',
        branches: [
          { cond: '3C (Cough, Coryza, Conjunctivitis) + Koplik spots + ผื่นหน้าลงล่าง D3–4', dx: 'Measles (หัด)', sub: 'Airborne isolation + Vitamin A 2 วัน + Supportive' },
          { cond: 'ต่อมน้ำเหลืองหลังหู/ท้ายทอยโต + ผื่นจางเร็วใน 3 วัน (D1–2)', dx: 'Rubella (หัดเยอรมัน)', sub: 'ระวังหญิงตั้งครรภ์ (Congenital: PDA + Cataract + Deafness)' },
          { cond: 'ผื่นสากกระดาษทราย + Circumoral pallor + ลิ้นสตรอว์เบอร์รี + Pastia lines', dx: 'Scarlet Fever (GAS)', sub: 'Penicillin V / Amoxicillin 10 วัน (ป้องกัน Acute rheumatic fever)' },
          { cond: 'ไข้สูง 3 วัน ไข้ลดแล้วผื่นขึ้นลำตัว (เด็กยังร่าเริง)', dx: 'Roseola Infantum (HHV-6)', sub: 'หายเอง · ระวัง Febrile seizure ช่วงไข้สูง' }
        ]
      }
    },
    {
      id: 'ped-neojaund', artKey: 'neonataljaundice', group: 'P1', code: 'P1.7', idNum: 'NLE-PED-007',
      title: 'Neonatal Jaundice (Hyperbilirubinemia)', thTitle: 'ภาวะตัวเหลืองในทารกแรกเกิด',
      chapterId: 'b8', box: 25, systemLabel: 'Pediatrics · P1 Neonatology',
      accent: '#ca8a04', glowColor: '#facc15', activeOrgans: ['liver'], symptomTags: ['peds', 'pallor'],
      searchTerms: 'neonatal jaundice hyperbilirubinemia bhutani nomogram kramer progression pathologic 24 hr 5 mg/dl/day direct 2 20% coombs g6pd phototherapy exchange transfusion biliary atresia kasai 60 days',
      portrait: { cues: ['ทารกแรกเกิดผิวหน้าและตาขาวเหลืองสดชัดเจน'] },
      fullBody: {
        habitus: 'NEWBORN · KRAMER PROGRESSION',
        cues: ['สีผิวเหลืองไล่จากศีรษะลงลำตัวและขา (Kramer progression)', 'ตับเรืองแสงทอง']
      },
      labs: [
        { name: 'Total & Direct Bilirubin (Plot Bhutani Nomogram ตามชั่วโมงอายุ)', role: 'confirm', note: 'ตัดสินใจส่องไฟ (Phototherapy) หรือถ่ายเปลี่ยนเลือด (Exchange)' },
        { name: 'Blood group แม่-ลูก · Direct Coombs (DAT)', role: 'initial', note: 'หา ABO / Rh incompatibility' },
        { name: 'CBC · Reticulocyte · PBS · G6PD', role: 'initial', note: 'G6PD deficiency พบบ่อยมากในไทย (X-linked)' },
        { name: 'ดูสีอุจจาระ (อุจจาระสีซีด + Direct > 20%)', role: 'confirm', note: 'ตัด Biliary atresia → ต้องทำ Kasai ก่อนอายุ 60 วัน' }
      ],
      cutpoints: [
        {
          id: 'ped-path-jaund', label: 'เกณฑ์ Pathologic Jaundice (ผิดปกติทันที)', displayValue: 'เหลือง < 24 ชม. · ขึ้น > 5 mg/dL/วัน · DB > 2 หรือ > 20%',
          zones: [{ type: 'normal', pct: 40, text: 'Physiologic (D2–D7, <12–15)' }, { type: 'abnormal', pct: 60, text: 'Pathologic (<24h / >5/d / DB>20%)' }],
          markerPct: 40, markerText: '< 24 ชม.',
          note: 'เหลืองนาน > 14 วันในเด็กครบกำหนด (Prolonged jaundice) → ต้องเจาะ Direct bilirubin + TSH เสมอ', sourceRef: null
        },
        {
          id: 'ped-kasai', label: 'Cholestatic Jaundice (Biliary Atresia)', displayValue: 'Direct Bilirubin > 20% → ทำ Kasai ก่อนอายุ ~60 วัน',
          zones: [{ type: 'normal', pct: 50, text: 'ก่อน 60 วัน (ผลดีสุด)' }, { type: 'abnormal', pct: 50, text: '> 60–90 วัน (ตับแข็งเร็ว)' }],
          markerPct: 50, markerText: '60 วัน',
          note: 'ทารกอุจจาระสีซีด (Acholic stool) + ปัสสาวะสีเข้ม + US ไม่เห็นถุงน้ำดี/Triangular cord sign', sourceRef: { ch: 'b8', matchName: 'Kasai operation' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b8', flowId: 'jaundice' },
        startLabel: 'ทารกแรกเกิดตัวเหลือง → ดูอายุเป็นชั่วโมง + Direct Bilirubin + Coombs',
        branches: [
          { cond: 'เหลือง < 24 ชม. · Coombs+ (แม่ O ลูก A/B หรือ Rh−)', dx: 'Hemolytic Disease of Newborn (ABO/Rh)', sub: 'Intensive phototherapy ± IVIG ± Exchange transfusion (กัน Kernicterus)' },
          { cond: 'เหลืองเร็ว · Coombs− · เด็กชาย · Bite cells', dx: 'G6PD Deficiency', sub: 'Phototherapy + แจกบัตรห้ามยา/ถั่วปากอ้า/ลูกเหม็น' },
          { cond: 'เหลือง D2–5 · กินนมแม่น้อย (Breastfeeding) หรือ > D7 นมแม่พอ (Breast milk)', dx: 'Breastfeeding / Breast Milk Jaundice', sub: 'กระตุ้นเข้าเต้าถี่ขึ้น · Plot Bhutani เพื่อดูเกณฑ์ส่องไฟ' },
          { cond: 'เหลืองนาน > 2 สัปดาห์ + Direct > 20% + อุจจาระซีด', dx: 'Biliary Atresia / Neonatal Hepatitis', sub: 'US + HIDA/Intraop cholangiogram → Kasai ก่อนอายุ 60 วัน' }
        ]
      }
    },
    {
      id: 'ped-airway', artKey: 'pedsairway', group: 'P1', code: 'P1.8', idNum: 'NLE-PED-008',
      title: 'Pediatric Airway Emergencies (Croup / Epiglottitis / AOM)', thTitle: 'ภาวะฉุกเฉินทางเดินหายใจและหูชั้นกลางอักเสบในเด็ก',
      chapterId: 'b6', box: null, systemLabel: 'Pediatrics · P1 Upper Airway & ENT',
      accent: '#ea580c', glowColor: '#fb923c', activeOrgans: ['lungs'], symptomTags: ['peds', 'dyspnea', 'fever'],
      searchTerms: 'croup epiglottitis aom acute otitis media westley score centor mcisaac steeple sign thumbprint sign tripod drooling barking cough stridor dexamethasone racemic epinephrine',
      portrait: { cues: ['เด็กไข้สูง อ้าปากน้ำลายไหลย้อย (Drooling — Epiglottitis)', 'แก้มแดงไข้สูง'] },
      fullBody: {
        habitus: 'TRIPOD POSITION · UPPER AIRWAY DISTRESS',
        cues: ['โน้มตัวไปข้างหน้าเอามือยันเข่า (Tripod position)', 'หลอดลมส่วนบนและฝาปิดกล่องเสียงเรืองแสงแดง-ส้ม']
      },
      labs: [
        { name: 'ประเมิน Airway ก่อนเสมอ (ห้ามกดลิ้น/ทำให้เด็กร้องถ้าสงสัย Epiglottitis!)', role: 'initial', note: 'Epiglottitis = เตรียมใส่ท่อใน OR กับวิสัญญี/ENT' },
        { name: 'Westley Croup Score', role: 'initial', note: '≤ 2 Mild · 3–7 Moderate · ≥ 8 Severe (ให้ Nebulized epinephrine)' },
        { name: 'Lateral / AP Neck X-ray (เฉพาะรายที่อาการคงที่)', role: 'confirm', note: 'Croup = Steeple sign · Epiglottitis = Thumbprint sign' },
        { name: 'Otoscopy (AOM) · Centor/McIsaac Score (Pharyngitis)', role: 'confirm', note: 'AOM: แก้วหูโป่งแดง ขยับน้อย · Centor ≥ 4 → GAS' }
      ],
      cutpoints: [
        {
          id: 'ped-westley', label: 'Westley Croup Score (Parainfluenza)', displayValue: '≤ 2 Mild · 3–7 Moderate · ≥ 8 Severe',
          zones: [{ type: 'normal', pct: 30, text: '≤ 2 (Dexa อย่างเดียว)' }, { type: 'warn', pct: 40, text: '3–7 (+ Neb Epi)' }, { type: 'abnormal', pct: 30, text: '≥ 8 (ICU/Airway)' }],
          markerPct: 30, markerText: '2 / 8',
          note: 'Croup ทุกระดับให้ Oral/IM Dexamethasone 0.6 mg/kg · ถ้ามี stridor ขณะพักเพิ่ม Nebulized epinephrine', sourceRef: null
        },
        {
          id: 'ped-airway-xray', label: 'Neck X-ray & Centor/McIsaac Score', displayValue: 'Steeple (Croup) vs Thumbprint (Epiglottitis)',
          zones: [{ type: 'warn', pct: 50, text: 'Croup: ไอเสียงเห่า + Steeple' }, { type: 'abnormal', pct: 50, text: 'Epiglottitis: 4D + Thumbprint' }],
          markerPct: 50, markerText: 'Steeple | Thumb',
          note: 'Epiglottitis 4D: Drooling · Dysphagia · Dysphonia · Distress (H. influenzae type b) → Secure airway + IV Ceftriaxone', sourceRef: null
        }
      ],
      diagnosisTree: {
        startLabel: 'เด็กมีเสียง Stridor / ไอเสียงเห่า / ไข้สูงเจ็บหู → แยก Toxic vs Non-toxic',
        branches: [
          { cond: 'ไข้ต่ำ ไอเสียงเห่า (Barking cough) เสียงแหบ Stridor · Non-toxic', dx: 'Viral Croup (Laryngotracheobronchitis)', sub: 'Dexamethasone 0.6 mg/kg · มี stridor ขณะพักเพิ่ม Nebulized epinephrine' },
          { cond: 'ไข้สูง Toxic · Tripod · น้ำลายไหล · ไม่ไอ · ไม่ฉีดวัคซีน Hib', dx: 'Acute Epiglottitis (Emergency!)', sub: 'ห้ามตรวจคอ! ให้เด็กอยู่นิ่งกับแม่ → Secure airway ใน OR + IV Ceftriaxone' },
          { cond: 'ไข้สูง ดึงหู ร้องกวน · Otoscopy เห็นแก้วหูโป่งแดง (Bulging TM)', dx: 'Acute Otitis Media (AOM)', sub: 'High-dose Amoxicillin (80–90 mg/kg/day) · S. pneumoniae / NTHi' }
        ]
      }
    },
    {
      id: 'ped-diarrhea', artKey: 'pedsdiarrhea', group: 'P1', code: 'P1.9', idNum: 'NLE-PED-009',
      title: 'Acute Diarrhea & Pediatric Dehydration', thTitle: 'อุจจาระร่วงเฉียบพลันและภาวะขาดน้ำในเด็ก',
      chapterId: 'b8', box: 20, systemLabel: 'Pediatrics · P1 GI & Fluid',
      accent: '#0284c7', glowColor: '#38bdf8', activeOrgans: ['bowel'], symptomTags: ['peds', 'abdpain'],
      searchTerms: 'pediatric diarrhea dehydration who plan a b c 5% 10% sunken eyes no tears ors zinc rotavirus stool ph 5.5 reducing substance lrs nss',
      portrait: { cues: ['ตาลึกโบ๋ (Sunken eyes)', 'ริมฝีปากแห้งแตก', 'ร้องไห้ไม่มีน้ำตา'] },
      fullBody: {
        habitus: 'LETHARGIC · DEHYDRATED CHILD',
        cues: ['ท่าทางซึมอ่อนแรง ท้องแฟบเล็กน้อย', 'ลำไส้เรืองแสงฟ้า']
      },
      labs: [
        { name: 'ประเมิน WHO Dehydration (สภาพจิต · ตา · การดื่มน้ำ · Skin pinch)', role: 'initial', note: 'แยก No (<5%) · Some (5–10%) · Severe (>10%)' },
        { name: 'Stool exam (WBC · RBC · pH · Reducing substance)', role: 'initial', note: 'Rotavirus: น้ำล้วน pH < 5.5 + reducing substance+ · มูกเลือด = Invasive' },
        { name: 'Electrolytes · Blood glucose (เฉพาะราย Severe / IV fluid)', role: 'initial', note: 'ดู Hyper/Hyponatremic dehydration และ Hypokalemia' }
      ],
      cutpoints: [
        {
          id: 'ped-who-dehyd', label: 'WHO Dehydration (% Weight Loss) & Plan', displayValue: 'Plan A (<5%) · Plan B (5–10%) · Plan C (>10%)',
          zones: [{ type: 'normal', pct: 33, text: '< 5% Plan A (ORS บ้าน)' }, { type: 'warn', pct: 33, text: '5–10% Plan B (ORS 75 mL/kg/4h)' }, { type: 'abnormal', pct: 34, text: '> 10% Plan C (IV LRS/NSS)' }],
          markerPct: 66, markerText: '5% / 10%',
          note: 'Plan C (100 mL/kg): อายุ < 1 ปี ให้ 30 mL/kg ใน 1 ชม. + 70 ใน 5 ชม. · ≥ 1 ปี ให้ 30 ใน 30 นาที + 70 ใน 2.5 ชม.', sourceRef: null
        },
        {
          id: 'ped-rota-ph', label: 'Rotavirus / Osmotic Stool Clue & Zinc', displayValue: 'Stool pH < 5.5 + Reducing substance · เสริม Zinc 10–14 วัน',
          zones: [{ type: 'warn', pct: 50, text: 'pH < 5.5 (Viral/Lactose)' }, { type: 'normal', pct: 50, text: 'Zinc: <6m 10mg · ≥6m 20mg' }],
          markerPct: 50, markerText: 'pH < 5.5',
          note: 'ห้ามให้ยาหยุดถ่าย (Loperamide) ในเด็กเล็ก · กินนมแม่และอาหารต่อได้ทันทีเมื่อพ้นช็อก', sourceRef: { ch: 'b8', matchName: 'Rotavirus: stool pH' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b8', flowId: 'diarrhea' },
        startLabel: 'เด็กท้องเสียอาเจียน → ประเมินระดับขาดน้ำตาม WHO ก่อน',
        branches: [
          { cond: 'ร่าเริง ตาไม่ลึก ดื่มน้ำปกติ (< 5%)', dx: 'No Dehydration → Plan A', sub: 'ให้ ORS ทดแทนทุกครั้งที่ถ่าย + กินอาหารต่อ + Zinc 10–14 วัน' },
          { cond: 'กระสับกระส่าย ตาลึก กระหายน้ำ Skin pinch คืนช้า (5–10%)', dx: 'Some Dehydration → Plan B', sub: 'ORS 75 mL/kg ใน 4 ชม. แล้วประเมินซ้ำ' },
          { cond: 'ซึมมาก ดื่มไม่ได้ ตาลึกโบ๋ Skin pinch คืนช้ามาก > 2 วินาที (> 10%)', dx: 'Severe Dehydration → Plan C', sub: 'IV LRS/NSS 100 mL/kg ตามช่วงอายุ (1+5 ชม. หรือ 0.5+2.5 ชม.)' }
        ]
      }
    },
    {
      id: 'ped-uti', artKey: 'pedsuti', group: 'P1', code: 'P1.10', idNum: 'NLE-PED-010',
      title: 'Pediatric UTI & Intussusception', thTitle: 'ติดเชื้อทางเดินปัสสาวะและลำไส้กลืนกันในเด็ก',
      chapterId: 'b9', box: 23, systemLabel: 'Pediatrics · P1 Renal & GI Surgery',
      accent: '#d97706', glowColor: '#fbbf24', activeOrgans: ['bowel', 'kidneys'], symptomTags: ['peds', 'fever', 'abdpain'],
      searchTerms: 'pediatric uti urine culture 50000 100000 cfu/ml le nitrite vcug vur intussusception currant jelly stool sausage mass target donut sign pneumatic enema',
      portrait: { cues: ['เด็กเล็กแก้มแดงไข้สูงไม่ทราบสาเหตุ (UTI)', 'หรือสีหน้าซีดสลับร้องไห้เจ็บท้องเป็นพักๆ (Intussusception)'] },
      fullBody: {
        habitus: 'INFANT/TODDLER · COLICKY ABDOMINAL PAIN',
        cues: ['เด็กเล็กยืนกุมท้องท่าทางปวดบิดท้อง', 'ลำไส้ (Target sign) และกระเพาะปัสสาวะเรืองแสงแดง-ส้ม']
      },
      labs: [
        { name: 'UA (LE · Nitrite · WBC) + Urine Culture (Catheter / SPA)', role: 'confirm', note: 'ห้ามใช้ถุงแปะ (Bag) ส่ง culture เพราะปนเปื้อนสูง' },
        { name: 'US KUB (หลัง Febrile UTI ครั้งแรกในเด็ก < 2 ปี)', role: 'initial', note: 'ดูความผิดปกติของไต · ทำ VCUG เมื่อ US ผิดปกติหรือเป็นซ้ำ (หา VUR)' },
        { name: 'US Abdomen (สงสัย Intussusception)', role: 'confirm', note: 'Target / Donut sign (ความไวเกือบ 100%)' }
      ],
      cutpoints: [
        {
          id: 'ped-uti-cfu', label: 'Pediatric UTI Urine Culture Cutpoint', displayValue: 'Catheter ≥ 50,000 · Clean-catch ≥ 100,000 CFU/mL',
          zones: [{ type: 'normal', pct: 40, text: '< 50,000 (ปนเปื้อน)' }, { type: 'abnormal', pct: 60, text: '≥ 50,000 (Cath) / SPA ใดๆ' }],
          markerPct: 40, markerText: '50k / 100k',
          note: 'เด็ก 2–24 เดือนไข้สูงไม่มีแหล่งติดเชื้อต้องตรวจปัสสาวะเสมอ · เชื้ออันดับ 1 = E. coli', sourceRef: null
        },
        {
          id: 'ped-intuss', label: 'Intussusception (อายุพบบ่อย 6 เดือน–3 ปี)', displayValue: 'US: Target / Donut sign → Pneumatic / Hydrostatic reduction',
          zones: [{ type: 'warn', pct: 55, text: 'ไม่มี Peritonitis → Air/Saline enema' }, { type: 'abnormal', pct: 45, text: 'ช็อก/Peritonitis/ทะลุ → ผ่าตัดด่วน' }],
          markerPct: 55, markerText: 'Target Sign',
          note: 'Triad (ปวดท้องเป็นพักๆ งอเข่า + ก้อนรูปไส้กรอก RUQ + ถ่ายมูกเลือด Currant jelly) มักเป็นอาการท้ายแล้ว อย่ารอให้ครบ!', sourceRef: null
        }
      ],
      diagnosisTree: {
        startLabel: 'เด็กเล็กไข้สูงไม่ทราบแหล่ง หรือร้องงอเข่าปวดท้องเป็นพักๆ',
        branches: [
          { cond: 'ไข้สูงไม่มีหวัด · UA: LE+/Nitrite+ · Cath culture ≥ 50,000', dx: 'Pediatric Febrile UTI (Pyelonephritis)', sub: 'IV/PO Ceftriaxone หรือ Cefixime 7–14 วัน + ทำ US KUB' },
          { cond: 'อายุ 6 เดือน–2 ปี · ร้องเจ็บท้องเป็นพักๆ สลับซึม · US: Target/Donut sign', dx: 'Intussusception (Ileocolic)', sub: 'Resuscitate → Pneumatic/Hydrostatic enema reduction (ถ้าทะลุ/ช็อกให้ผ่าตัด)' },
          { cond: 'Febrile UTI เป็นซ้ำ หรือ US KUB พบ hydronephrosis/scarring', dx: 'สงสัย Vesicoureteral Reflux (VUR)', sub: 'ส่ง VCUG เพื่อจัดเกรด VUR (Grade I–V)' }
        ]
      }
    }
  ];

  (window.DOCTOR_MODE_PARTS = window.DOCTOR_MODE_PARTS || []).push({
    system: { id: 'peds', label: 'Pediatrics' },
    groupLabel: 'กลุ่มย่อย Pediatrics:',
    groups: [
      { id: 'all', label: 'ทุกกลุ่ม Pediatrics (10)' },
      { id: 'P1', label: 'P1 Growth, Nutrition & Exanthems' }
    ],
    symptoms: [
      { id: 'peds', label: 'เด็ก / การเจริญเติบโต' },
      { id: 'fever', label: 'ไข้' },
      { id: 'rash', label: 'ผื่นแพ้ภูมิ/จ้ำเลือด' },
      { id: 'abdpain', label: 'ปวดท้อง/RUQ-RLQ' }
    ],
    cards: CARDS.map(c => Object.assign({ systemId: 'peds' }, c))
  });
})();
