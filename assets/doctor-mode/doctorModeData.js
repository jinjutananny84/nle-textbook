/* Doctor Mode — Single-Source-of-Truth Adapter linking Patient Cards to existing data/<ch>-numbers.json & data/<ch>-flows.json */
(function () {
  'use strict';

  const SYSTEMS = [
    { id: 'all', label: 'ทั้งหมด' },
    { id: 'b10', label: 'B10 ต่อมไร้ท่อ (Endocrine)' },
    { id: 'kt-repro', label: 'Repro / OB-GYN' }
  ];

  const SYMPTOM_FILTERS = [
    { id: 'goiter', label: 'คอโต (Goiter)' },
    { id: 'edema', label: 'หน้า/ขาบวม' },
    { id: 'obesity', label: 'อ้วนลงพุง' },
    { id: 'acanthosis', label: 'ปื้นดำคอ' },
    { id: 'acne', label: 'สิว / ขนดก' },
    { id: 'pregnancy', label: 'ตั้งครรภ์' }
  ];

  const CARDS = [
    {
      id: 'hyperthyroidism-graves',
      code: '1.1',
      title: "Hyperthyroidism / Graves' Disease",
      thTitle: 'ภาวะไทรอยด์เป็นพิษ / เกรฟส์',
      chapterId: 'b10',
      systemLabel: 'B10 ต่อมไร้ท่อ · Thyroid',
      box: 11,
      accent: '#e07a5f',
      symptomTags: ['goiter'],
      searchTerms: 'hyperthyroid graves tsh ft4 ft3 raiu goiter exophthalmos pretibial myxedema tremor thyrotoxicosis',
      portrait: {
        src: 'assets/doctor-mode/hyperthyroidism-graves/id-portrait.jpg',
        cues: ['คอโตชัด (Goiter)', 'ตาโปน (Exophthalmos)', 'แก้มแดงร้อน']
      },
      fullBody: {
        src: 'assets/doctor-mode/hyperthyroidism-graves/full-body.jpg',
        habitus: 'ผอมเพรียว (Weight loss)',
        cues: ['มือสั่นละเอียด (Fine tremor)', 'ผื่นหนาหน้าแข้ง (Pretibial myxedema)']
      },
      labs: [
        { name: 'TSH', role: 'initial', note: 'คัดกรองตัวแรก' },
        { name: 'Free T4 / Free T3', role: 'initial', note: 'ยืนยัน Overt vs Subclinical' },
        { name: 'TRAb (TSH-R Ab)', role: 'confirm', note: 'จำเพาะต่อ Graves' },
        { name: 'RAIU Scan', role: 'confirm', note: 'แยกสร้างมาก vs ต่อมแตก' }
      ],
      cutpoints: [
        {
          id: 'tsh-low',
          label: 'Serum TSH (คัดกรองแรก)',
          displayValue: '< 0.4 mIU/L',
          normalLabel: 'ปกติ 0.4–4.0',
          abnormalLabel: 'ถูกกด (Hyperthyroid)',
          unit: 'mIU/L',
          direction: 'low',
          zones: [
            { type: 'abnormal', pct: 32, text: '< 0.4' },
            { type: 'normal', pct: 46, text: '0.4–4.0' },
            { type: 'warn', pct: 22, text: '> 4.0' }
          ],
          markerPct: 32,
          markerText: '0.4',
          note: 'TSH ต่ำ + FT4 สูง = Primary hyperthyroid · ถ้า FT4 ปกติแต่ FT3 สูง = T3-toxicosis',
          sourceRef: { ch: 'b10', matchName: 'T4 : T3 ที่ต่อมปล่อย' }
        },
        {
          id: 'iodide-wait',
          label: 'Thyroid storm: ให้ Iodide หลัง Thionamide',
          displayValue: '≥ 1 ชม.',
          normalLabel: 'ให้ PTU ก่อนเสมอ',
          abnormalLabel: 'รออย่างน้อย 1 ชม.',
          unit: 'ชม.',
          direction: 'high',
          zones: [
            { type: 'abnormal', pct: 38, text: '< 1 ชม. (ห้าม)' },
            { type: 'normal', pct: 62, text: '≥ 1 ชม. จึงให้ Iodide' }
          ],
          markerPct: 38,
          markerText: '1 ชม.',
          note: 'กันต่อมนำ iodine ไปสร้างฮอร์โมนเพิ่ม (Jod-Basedow)',
          sourceRef: { ch: 'b10', matchName: 'ให้ iodide หลัง thionamide' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b10', flowId: 'toxic' },
        altFlowRef: { ch: 'b10', flowId: 'tft' },
        startLabel: 'TSH ↓ (< 0.4)',
        branches: [
          { cond: 'FT4 ↑ + RAIU ↑ ทั่วต่อม', dx: "Graves' Disease", sub: 'TRAb + · ตาโปน · bruit' },
          { cond: 'FT4 ↑ + RAIU ↑ เฉพาะก้อน', dx: 'Toxic MNG / Adenoma', sub: 'Hot nodule (มะเร็ง < 1%)' },
          { cond: 'FT4 ↑ + RAIU ↓ + Tg สูง', dx: 'Thyroiditis', sub: 'Subacute (ปวดคอ ESR ↑) / Postpartum' },
          { cond: 'FT4 ปกติ + FT3 ปกติ', dx: 'Subclinical Hyperthyroid', sub: 'ถ้า FT3 ↑ = T3-toxicosis' }
        ]
      }
    },

    {
      id: 'hypothyroidism',
      code: '1.2',
      title: 'Hypothyroidism',
      thTitle: 'ภาวะพร่องไทรอยด์ฮอร์โมน',
      chapterId: 'b10',
      systemLabel: 'B10 ต่อมไร้ท่อ · Thyroid',
      box: 9,
      accent: '#5b8fb9',
      symptomTags: ['goiter', 'edema'],
      searchTerms: 'hypothyroid hashimoto anti-tpo tsh ft4 levothyroxine puffy face weight gain myxedema',
      portrait: {
        src: 'assets/doctor-mode/hypothyroidism/id-portrait.jpg',
        cues: ['หน้าบวมฉุ / เปลือกตาบวม', 'ผิวแห้งซีดอมเหลือง', 'คิ้วด้านนอกบาง · คอโตเล็กน้อย']
      },
      fullBody: {
        src: 'assets/doctor-mode/hypothyroidism/full-body.jpg',
        habitus: 'ท้วมขึ้นเล็กน้อย (Mild weight gain)',
        cues: ['ผิวแขนขาแห้งกร้าน', 'ท่าทางอ่อนเพลียช้า ๆ']
      },
      labs: [
        { name: 'TSH', role: 'initial', note: 'ไวสุดสำหรับ Primary' },
        { name: 'Free T4', role: 'initial', note: 'แยก Overt vs Subclinical / Central' },
        { name: 'Anti-TPO Ab', role: 'confirm', note: 'ยืนยัน Hashimoto thyroiditis' }
      ],
      cutpoints: [
        {
          id: 'tsh-high',
          label: 'Serum TSH (Primary Hypothyroid)',
          displayValue: '> 4.0 mIU/L',
          normalLabel: 'ปกติ 0.4–4.0',
          abnormalLabel: 'TSH สูง (≥ 10 รักษา)',
          unit: 'mIU/L',
          direction: 'high',
          zones: [
            { type: 'normal', pct: 42, text: '0.4–4.0' },
            { type: 'warn', pct: 26, text: '4–10' },
            { type: 'abnormal', pct: 32, text: '> 10' }
          ],
          markerPct: 42,
          markerText: '4.0',
          note: 'TSH ↑ + FT4 ↓ = Primary hypothyroid · TSH ↓/ปกติ + FT4 ↓ = Central hypothyroid',
          sourceRef: { ch: 'b10', matchName: 'ตรวจ TSH หลังปรับ levothyroxine' }
        },
        {
          id: 'lt4-recheck',
          label: 'เจาะ TSH ซ้ำหลังปรับ Levothyroxine',
          displayValue: '6–8 สัปดาห์',
          normalLabel: 'รอ steady state',
          abnormalLabel: 'ครบ 6–8 สัปดาห์',
          unit: 'สัปดาห์',
          direction: 'band',
          zones: [
            { type: 'warn', pct: 48, text: '< 6 wk (เร็วไป)' },
            { type: 'normal', pct: 34, text: '6–8 wk ✓' },
            { type: 'warn', pct: 18, text: '> 8 wk' }
          ],
          markerPct: 48,
          markerText: '6–8 wk',
          note: 'เพราะ T4 มี half-life ~7 วัน จึงต้องรอ 6–8 สัปดาห์กว่า TSH จะนิ่ง',
          sourceRef: { ch: 'b10', matchName: 'ตรวจ TSH หลังปรับ levothyroxine' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b10', flowId: 'tft' },
        startLabel: 'สงสัย Hypothyroid → ส่ง TSH + FT4',
        branches: [
          { cond: 'TSH ↑ + FT4 ↓', dx: 'Primary Hypothyroid', sub: 'พบบ่อยสุด: Hashimoto (Anti-TPO +)' },
          { cond: 'TSH ↑ + FT4 ปกติ', dx: 'Subclinical Hypothyroid', sub: 'พิจารณาให้ LT4 ถ้า TSH ≥ 10 / มีอาการ / ตั้งครรภ์' },
          { cond: 'TSH ↓/ปกติ + FT4 ↓', dx: 'Central Hypothyroid', sub: 'โรค Pituitary/Hypothalamus · ติดตามด้วย FT4' }
        ]
      }
    },

    {
      id: 'cushings-syndrome',
      code: '1.3',
      title: "Cushing's Syndrome",
      thTitle: 'กลุ่มอาการคุชชิ่ง (Cortisol เกิน)',
      chapterId: 'b10',
      systemLabel: 'B10 ต่อมไร้ท่อ · Adrenal',
      box: 20,
      accent: '#9b5de5',
      symptomTags: ['obesity', 'acne'],
      searchTerms: 'cushing cortisol dst dexamethasone acth ufc moon face buffalo hump striae plethora adrenal pituitary',
      portrait: {
        src: 'assets/doctor-mode/cushings-syndrome/id-portrait.jpg',
        cues: ['หน้ากลมแดง (Moon face · Plethora)', 'สิวแดง', 'หนอกหลังคอ (Buffalo hump)']
      },
      fullBody: {
        src: 'assets/doctor-mode/cushings-syndrome/full-body.jpg',
        habitus: 'อ้วนลงพุง + แขนขาเรียวลีบ',
        cues: ['รอยแตกลายสีม่วงแดงกว้าง (Violaceous striae)', 'กล้ามเนื้อต้นแขนขาลีบ']
      },
      labs: [
        { name: '1-mg Overnight DST', role: 'initial', note: 'คัดกรอง (≥ 2 อย่าง)' },
        { name: '24-h Urine Free Cortisol', role: 'initial', note: 'คัดกรอง' },
        { name: 'Late-Night Salivary Cortisol', role: 'initial', note: 'คัดกรอง (ไม่ใช้ morning!)' },
        { name: 'Plasma ACTH', role: 'confirm', note: 'แยก Dependent vs Independent' },
        { name: 'High-dose DST / CRH', role: 'confirm', note: 'แยก Pituitary vs Ectopic' }
      ],
      cutpoints: [
        {
          id: 'dst-1mg',
          label: '1-mg Overnight DST (8.00 น. Cortisol)',
          displayValue: '> 1.8 µg/dL',
          normalLabel: 'กดลง ≤ 1.8 (ปกติ)',
          abnormalLabel: 'กดไม่ลง > 1.8 (บวก)',
          unit: 'µg/dL',
          direction: 'high',
          zones: [
            { type: 'normal', pct: 45, text: '≤ 1.8 (กดได้)' },
            { type: 'abnormal', pct: 55, text: '> 1.8 (Hypercortisolism)' }
          ],
          markerPct: 45,
          markerText: '1.8',
          note: 'กิน Dexamethasone 1 mg เวลา 23.00 น. → เจาะ Cortisol 8.00 น. (ต้องยืนยัน ≥ 2 test)',
          sourceRef: { ch: 'b10', matchName: '1 mg overnight DST' }
        },
        {
          id: 'plasma-acth',
          label: 'Plasma ACTH (แยกต้นเหตุ Cushing)',
          displayValue: '< 10 vs > 20 pg/mL',
          normalLabel: '< 10 Independent',
          abnormalLabel: '> 20 Dependent',
          unit: 'pg/mL',
          direction: 'band',
          zones: [
            { type: 'warn', pct: 33, text: '< 10 (Adrenal)' },
            { type: 'normal', pct: 24, text: '10–20' },
            { type: 'abnormal', pct: 43, text: '> 20 (ACTH-dep)' }
          ],
          markerPct: 57,
          markerText: '10 / 20',
          note: 'ACTH < 10 = ACTH-independent (CT adrenal) · ACTH > 20 = ACTH-dependent (High-dose DST)',
          sourceRef: { ch: 'b10', matchName: 'Plasma ACTH แยก Cushing' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b10', flowId: 'cushing' },
        startLabel: 'ตัด Exogenous steroid ก่อน → ยืนยัน ≥ 2 screening tests',
        branches: [
          { cond: 'Plasma ACTH < 10 pg/mL', dx: 'Adrenal Adenoma / CA', sub: 'ACTH-independent → CT adrenal' },
          { cond: 'ACTH > 20 + High-dose DST กดได้', dx: 'Cushing Disease (Pituitary)', sub: 'MRI pituitary ± IPSS' },
          { cond: 'ACTH > 20 + High-dose DST กดไม่ได้', dx: 'Ectopic ACTH', sub: 'SCLC, carcinoid → CT chest' }
        ]
      }
    },

    {
      id: 'diabetes-dka',
      code: '1.4',
      title: 'Diabetes Mellitus / DKA',
      thTitle: 'เบาหวาน และภาวะเลือดเป็นกรดคีโตน',
      chapterId: 'b10',
      systemLabel: 'B10 ต่อมไร้ท่อ · Pancreas',
      box: 24,
      accent: '#e63946',
      symptomTags: ['obesity', 'acanthosis'],
      searchTerms: 'dm diabetes dka hhs fpg ogtt hba1c glucose ketone anion gap potassium acanthosis nigricans',
      portrait: {
        src: 'assets/doctor-mode/diabetes-dka/id-portrait.jpg',
        cues: ['อ่อนเพลีย ริมฝีปากแห้ง (Dehydration)', 'ปื้นดำคล้ำรอบคอ (Acanthosis nigricans)']
      },
      fullBody: {
        src: 'assets/doctor-mode/diabetes-dka/full-body.svg',
        habitus: 'อ้วนลงพุง (High BMI / Central obesity)',
        cues: ['ปื้นดำรอบคอ', 'แผล/รอยคล้ำเรื้อรังที่เท้า (Diabetic foot)']
      },
      labs: [
        { name: 'FPG (อด ≥ 8 ชม.)', role: 'initial', note: 'เลือดดำ' },
        { name: 'HbA1c', role: 'initial', note: 'สะท้อน 2–3 เดือน' },
        { name: '2-h OGTT (75 g)', role: 'initial', note: 'ไวต่อ IGT/DM' },
        { name: 'VBG pH, HCO₃⁻, Ketone, K⁺, AG', role: 'confirm', note: 'ประเมิน DKA' }
      ],
      cutpoints: [
        {
          id: 'dm-fpg',
          label: 'FPG (Fasting Plasma Glucose)',
          displayValue: '≥ 126 mg/dL',
          normalLabel: '< 100 ปกติ',
          abnormalLabel: '≥ 126 DM',
          unit: 'mg/dL',
          direction: 'high',
          zones: [
            { type: 'normal', pct: 36, text: '< 100' },
            { type: 'warn', pct: 28, text: '100–125 (IFG)' },
            { type: 'abnormal', pct: 36, text: '≥ 126 (DM)' }
          ],
          markerPct: 64,
          markerText: '126',
          note: 'อดอาหาร ≥ 8 ชม. · ไม่มีอาการต้องผิดปกติ 2 test (หรือ 2 ชนิดในเลือดครั้งเดียว)',
          sourceRef: { ch: 'b10', matchName: 'FPG วินิจฉัย DM' }
        },
        {
          id: 'dm-hba1c',
          label: 'HbA1c (วินิจฉัย DM)',
          displayValue: '≥ 6.5%',
          normalLabel: '< 5.7% ปกติ',
          abnormalLabel: '≥ 6.5% DM',
          unit: '%',
          direction: 'high',
          zones: [
            { type: 'normal', pct: 36, text: '< 5.7%' },
            { type: 'warn', pct: 28, text: '5.7–6.4%' },
            { type: 'abnormal', pct: 36, text: '≥ 6.5%' }
          ],
          markerPct: 64,
          markerText: '6.5%',
          note: '2-h OGTT ≥ 200 หรือ Random PG ≥ 200 + อาการชัด = DM ทันที',
          sourceRef: { ch: 'b10', matchName: 'HbA1c วินิจฉัย DM' }
        },
        {
          id: 'dka-k',
          label: 'DKA: เกณฑ์ K⁺ ก่อนให้ Insulin',
          displayValue: 'K < 3.3 (ห้ามให้ Insulin)',
          normalLabel: '3.3–5.3 ให้ Insulin+K',
          abnormalLabel: '< 3.3 เติม K ก่อน!',
          unit: 'mEq/L',
          direction: 'low',
          zones: [
            { type: 'abnormal', pct: 34, text: '< 3.3 (เติม K ก่อน)' },
            { type: 'warn', pct: 36, text: '3.3–5.3 (Insulin+K)' },
            { type: 'normal', pct: 30, text: '> 5.3 (Insulin)' }
          ],
          markerPct: 34,
          markerText: '3.3',
          note: 'DKA: Glucose > 250 · pH < 7.3 · HCO₃ < 18 · Ketone + · High AG · น้ำ → K → Insulin',
          sourceRef: { ch: 'b10', matchName: 'DKA: ให้ K ก่อน insulin เมื่อ' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b10', flowId: 'dm' },
        altFlowRef: { ch: 'b10', flowId: 'dka' },
        startLabel: 'วินิจฉัย DM (126 · 200 · 6.5) & DKA',
        branches: [
          { cond: 'FPG ≥ 126 / OGTT ≥ 200 / HbA1c ≥ 6.5% (2 tests)', dx: 'Diabetes Mellitus', sub: 'หรือ Random ≥ 200 + อาการ (ครั้งเดียวพอ)' },
          { cond: 'FPG 100–125 / OGTT 140–199 / A1C 5.7–6.4%', dx: 'Prediabetes (IFG/IGT)', sub: 'ปรับพฤติกรรม ± Metformin' },
          { cond: 'Glucose > 250 + pH < 7.3 + Ketone ↑', dx: 'DKA (IV NSS → เช็ก K < 3.3 → Insulin)', sub: 'ถ้า Glucose > 600 + Osm > 320 + ไม่มีคีโตน = HHS' }
        ]
      }
    },

    {
      id: 'pcos',
      code: '1.5',
      title: 'PCOS (Polycystic Ovary Syndrome)',
      thTitle: 'กลุ่มอาการถุงน้ำรังไข่หลายใบ',
      chapterId: 'kt-repro',
      systemLabel: 'Repro / OB-GYN · Endocrine',
      box: 12,
      accent: '#d97706',
      symptomTags: ['acne', 'acanthosis', 'obesity'],
      searchTerms: 'pcos rotterdam testosterone lh fsh 17-ohp prolactin tsh ogtt hirsutism acne acanthosis anovulation',
      portrait: {
        src: 'assets/doctor-mode/pcos/id-portrait.jpg',
        cues: ['สิวอักเสบคาง/กราม', 'ขนเข้มเหนือริมฝีปาก/คาง (Hirsutism)', 'ปื้นดำคอ (Acanthosis)']
      },
      fullBody: {
        src: 'assets/doctor-mode/pcos/full-body.svg',
        habitus: 'ท้วม / อ้วนลงพุง (Insulin resistance)',
        cues: ['อ้วนลงพุง (Central adiposity)', 'ปื้นดำคอ + สิวกราม']
      },
      labs: [
        { name: 'Free / Total Testosterone', role: 'initial', note: 'ดู Hyperandrogenism' },
        { name: 'LH : FSH ratio', role: 'initial', note: 'มักสูง > 2:1' },
        { name: 'TSH, Prolactin, 17-OHP', role: 'exclude', note: 'ตัด Mimics (Hypothyroid, PRL, NCCAH)' },
        { name: '75-g OGTT / Lipid', role: 'confirm', note: 'คัดกรอง Insulin resistance' }
      ],
      cutpoints: [
        {
          id: 'pcos-rotterdam',
          label: 'Rotterdam Criteria (Diagnosis)',
          displayValue: '≥ 2 ใน 3 ข้อ',
          normalLabel: '< 2 ข้อ',
          abnormalLabel: '≥ 2/3 ข้อ (+ ตัดโรคอื่น)',
          unit: 'ข้อ',
          direction: 'high',
          zones: [
            { type: 'normal', pct: 35, text: '0–1 ข้อ' },
            { type: 'abnormal', pct: 65, text: '≥ 2/3 ข้อ = PCOS' }
          ],
          markerPct: 35,
          markerText: '≥ 2/3',
          note: '1) Oligo/Anovulation · 2) Hyperandrogenism (คลินิก/แลป) · 3) PCO on US (≥ 12–20 ฟอง/ข้าง)'
        },
        {
          id: 'pcos-lhfsh',
          label: 'LH : FSH Ratio & 17-OHP (Rule out NCCAH)',
          displayValue: 'LH:FSH > 2:1 · 17-OHP < 200',
          normalLabel: '17-OHP < 200 ng/dL',
          abnormalLabel: 'LH:FSH > 2:1',
          unit: 'ratio',
          direction: 'high',
          zones: [
            { type: 'normal', pct: 48, text: 'LH:FSH ~1:1' },
            { type: 'abnormal', pct: 52, text: 'LH:FSH > 2:1 (PCOS)' }
          ],
          markerPct: 48,
          markerText: '2 : 1',
          note: 'ถ้า 17-OHP เช้า > 200 ng/dL → สงสัย Non-classic CAH (21-OH def) · Testosterone > 150–200 ระวังเนื้องอก'
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b10', flowId: 'prl' },
        startLabel: 'ประจำเดือนห่าง + สิว/ขนดก → ตัด Mimics ก่อน',
        branches: [
          { cond: 'TSH ↑ หรือ PRL ↑ หรือ 17-OHP > 200', dx: 'ตัด Hypothyroid / HyperPRL / NCCAH', sub: 'รักษาตามสาเหตุจำเพาะก่อน' },
          { cond: 'ตัด Mimics แล้ว + ครบ ≥ 2/3 Rotterdam', dx: 'PCOS (Polycystic Ovary Syndrome)', sub: 'Tx ลดน้ำหนัก + COC (ปรับรอบ/ลดขน) ± Metformin / Letrozole (อยากมีบุตร)' },
          { cond: 'Testosterone สูงมาก (> 150–200) + Virilization เร็ว', dx: 'Androgen-secreting Tumor', sub: 'ส่ง Pelvic US / CT adrenal ด่วน' }
        ]
      }
    },

    {
      id: 'preeclampsia',
      code: '1.6',
      title: 'Preeclampsia / HDP',
      thTitle: 'ครรภ์เป็นพิษ / ความดันสูงขณะตั้งครรภ์',
      chapterId: 'kt-repro',
      systemLabel: 'Repro / OB-GYN · Pregnancy',
      box: 13,
      accent: '#dc2626',
      symptomTags: ['pregnancy', 'edema'],
      searchTerms: 'preeclampsia eclampsia hellp hdp gestational hypertension bp 140/90 160/110 proteinuria upcr platelet cr ast alt pregnancy edema',
      portrait: {
        src: 'assets/doctor-mode/preeclampsia/id-portrait.jpg',
        cues: ['หน้าและเปลือกตาบวมฉุ', 'แก้มแดง · ปวดศีรษะ / ตาพร่า (Severe feature)']
      },
      fullBody: {
        src: 'assets/doctor-mode/preeclampsia/full-body.jpg',
        habitus: 'หญิงตั้งครรภ์ (GA ≥ 20 สัปดาห์)',
        cues: ['ท้องโตตั้งครรภ์', 'ขาและข้อเท้าบวมเป่ง 2 ข้าง (Pitting edema)']
      },
      labs: [
        { name: 'BP (วัดห่าง ≥ 4 ชม.)', role: 'initial', note: 'GA ≥ 20 สัปดาห์' },
        { name: 'Urine Protein / UPCR', role: 'initial', note: '≥ 300 mg/24h หรือ UPCR ≥ 0.3' },
        { name: 'CBC (Platelet)', role: 'confirm', note: '< 100,000 = Severe' },
        { name: 'Cr, AST / ALT', role: 'confirm', note: 'Cr > 1.1 หรือ AST/ALT ≥ 2× = Severe' }
      ],
      cutpoints: [
        {
          id: 'pe-bp',
          label: 'Blood Pressure (GA ≥ 20 สัปดาห์)',
          displayValue: '≥ 140/90 · Severe ≥ 160/110',
          normalLabel: '< 140/90',
          abnormalLabel: '≥ 160/110 Severe',
          unit: 'mmHg',
          direction: 'high',
          zones: [
            { type: 'normal', pct: 35, text: '< 140/90' },
            { type: 'warn', pct: 30, text: '≥ 140/90' },
            { type: 'abnormal', pct: 35, text: '≥ 160/110 (Severe)' }
          ],
          markerPct: 35,
          markerText: '140/90 · 160/110',
          note: 'BP ≥ 140/90 ห่างกัน ≥ 4 ชม. (ถ้า ≥ 160/110 ยืนยันในไม่กี่นาทีแล้วให้ยาลดความดันทันที)',
          sourceRef: { ch: 'b7', matchName: '≥140/90' }
        },
        {
          id: 'pe-protein',
          label: 'Proteinuria (UPCR / 24-h Urine)',
          displayValue: 'UPCR ≥ 0.3 · ≥ 300 mg/24h',
          normalLabel: 'UPCR < 0.3',
          abnormalLabel: 'UPCR ≥ 0.3 (Dipstick ≥ 2+)',
          unit: 'ratio',
          direction: 'high',
          zones: [
            { type: 'normal', pct: 46, text: 'UPCR < 0.3' },
            { type: 'abnormal', pct: 54, text: 'UPCR ≥ 0.3 / ≥ 300 mg' }
          ],
          markerPct: 46,
          markerText: '0.3 / 300',
          note: 'แม้ไม่มีโปรตีนในปัสสาวะ แต่มี Severe features (Plt < 100k, Cr > 1.1, LFT ≥ 2×, ปวดหัว/ตาพร่า) = Preeclampsia with severe features!'
        }
      ],
      diagnosisTree: {
        flowRef: null,
        startLabel: 'หญิงตั้งครรภ์ GA ≥ 20 wk + BP ≥ 140/90 mmHg',
        branches: [
          { cond: 'ไม่มี Proteinuria + ไม่มี Severe features', dx: 'Gestational Hypertension', sub: 'ติดตามใกล้ชิด · คลอดที่ ~37 wk' },
          { cond: 'มี Proteinuria (UPCR ≥ 0.3) แต่ไม่มี Severe', dx: 'Preeclampsia (w/o Severe)', sub: 'คลอดที่ ≥ 37 wk · ระวังพัฒนาเป็น Severe' },
          { cond: 'BP ≥ 160/110 หรือ Plt < 100k / Cr > 1.1 / AST,ALT ≥ 2× / ปวดหัวตาพร่า', dx: 'Preeclampsia with Severe Features', sub: 'ให้ MgSO₄ กันชัก + ยาลด BP (Hydralazine/Labetalol/Nifedipine) + คลอด ≥ 34 wk' }
        ]
      }
    }
  ];

  /* Single-source-of-truth adapter: enriches each card with live repo numbers & flows */
  function resolveCards(chapters) {
    const chMap = {};
    (chapters || []).forEach(c => { chMap[c.id] = c; });

    return CARDS.map(card => {
      const enrichedCutpoints = (card.cutpoints || []).map(cp => {
        let repoItem = null;
        if (cp.sourceRef && chMap[cp.sourceRef.ch]) {
          const items = chMap[cp.sourceRef.ch].numbers || [];
          const needle = (cp.sourceRef.matchName || '').toLowerCase();
          repoItem = items.find(it =>
            (it.name || '').toLowerCase().includes(needle) ||
            (it.v || '').toLowerCase().includes(needle)
          ) || null;
        }
        return Object.assign({}, cp, { repoItem });
      });

      let repoFlow = null;
      if (card.diagnosisTree && card.diagnosisTree.flowRef && chMap[card.diagnosisTree.flowRef.ch]) {
        const flows = chMap[card.diagnosisTree.flowRef.ch].flows || [];
        repoFlow = flows.find(f => f.id === card.diagnosisTree.flowRef.flowId) || null;
      }

      return Object.assign({}, card, {
        cutpoints: enrichedCutpoints,
        repoFlow
      });
    });
  }

  /* Helper for bidirectional lookup from Numbers / Flows views */
  function findCardByFlow(chId, flowId) {
    return CARDS.find(c =>
      c.diagnosisTree && (
        (c.diagnosisTree.flowRef && c.diagnosisTree.flowRef.ch === chId && c.diagnosisTree.flowRef.flowId === flowId) ||
        (c.diagnosisTree.altFlowRef && c.diagnosisTree.altFlowRef.ch === chId && c.diagnosisTree.altFlowRef.flowId === flowId)
      )
    ) || null;
  }

  function findCardByNumber(chId, itemName) {
    const low = (itemName || '').toLowerCase();
    return CARDS.find(c =>
      (c.cutpoints || []).some(cp =>
        cp.sourceRef && cp.sourceRef.ch === chId && low.includes((cp.sourceRef.matchName || '').toLowerCase())
      )
    ) || null;
  }

  window.DOCTOR_MODE_DATA = {
    SYSTEMS,
    SYMPTOM_FILTERS,
    CARDS,
    resolveCards,
    findCardByFlow,
    findCardByNumber
  };
})();
