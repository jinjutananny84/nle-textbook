/* Doctor Mode — Nervous System (B3) 16 Patient Cards (N1–N5) linking to data/b3-numbers.json & data/b3-flows.json */
(function () {
  'use strict';

  const NEURO_CARDS = [
    /* ===== N1: Cerebrovascular & Acute Intracranial ===== */
    {
      id: 'neuro-ais',
      artKey: 'ais',
      group: 'N1',
      code: 'N1.1',
      idNum: 'NLE-B3-023',
      title: 'Acute Ischemic Stroke (AIS)',
      thTitle: 'หลอดเลือดสมองตีบเฉียบพลัน',
      chapterId: 'b3',
      systemLabel: 'B3 ระบบประสาท · N1 Cerebrovascular',
      box: 23,
      accent: '#38bdf8',
      glowColor: '#38bdf8',
      activeOrgans: ['brain'],
      symptomTags: ['weakness'],
      searchTerms: 'ais stroke ischemic rt-pa alteplase tenecteplase thrombectomy lvo nihss facial droop hemiparesis gaze deviation 4.5 185/110 220/120',
      portrait: {
        cues: ['ปากเบี้ยวแต่ยักคิ้วได้ (UMN CN VII)', 'ตาเหล่มองข้างเดียว (Gaze deviation)']
      },
      fullBody: {
        habitus: 'HEMIPARESIS (แขนขาอ่อนแรงครึ่งซีก)',
        cues: ['แขนตกข้างลำตัวครึ่งซีก', 'เท้าจิก/ลากข้างอ่อนแรง']
      },
      labs: [
        { name: 'Non-contrast CT Brain', role: 'initial', note: 'ตัดเลือดออกก่อนเสมอ' },
        { name: 'DTX / Blood Glucose', role: 'initial', note: 'ตัด Hypoglycemia' },
        { name: 'NIHSS Score', role: 'initial', note: 'ประเมินความรุนแรง' },
        { name: 'CTA Brain/Neck (LVO)', role: 'confirm', note: 'ประเมิน Mechanical Thrombectomy' }
      ],
      cutpoints: [
        {
          id: 'ais-window',
          label: 'Alteplase (rt-PA) & Thrombectomy Window',
          displayValue: '≤ 4.5 ชม. (rt-PA) · ≤ 24 ชม. (MT)',
          zones: [
            { type: 'normal', pct: 34, text: '≤ 4.5 hr rt-PA' },
            { type: 'warn', pct: 36, text: '6–24 hr MT (LVO)' },
            { type: 'abnormal', pct: 30, text: '> 24 hr' }
          ],
          markerPct: 34,
          markerText: '4.5 hr',
          note: 'CT ต้องไม่มีเลือดออก · ถ้ามี LVO ทำ Mechanical Thrombectomy ได้ภายใน 24 ชม.',
          sourceRef: { ch: 'b3', matchName: 'Alteplase (rtPA) หน้าต่างเวลา' }
        },
        {
          id: 'ais-bp',
          label: 'BP ก่อนให้ Alteplase (vs ไม่ให้ rt-PA)',
          displayValue: '< 185/110 (ไม่ให้ rt-PA < 220/120)',
          zones: [
            { type: 'normal', pct: 46, text: '< 185/110 ให้ได้' },
            { type: 'warn', pct: 26, text: '185–220' },
            { type: 'abnormal', pct: 28, text: '≥ 220/120' }
          ],
          markerPct: 46,
          markerText: '185/110',
          note: 'ถ้าไม่ได้ให้ rt-PA ไม่ต้องรีบลดความดัน ยกเว้น BP ≥ 220/120 mmHg',
          sourceRef: { ch: 'b3', matchName: 'BP ก่อนให้ alteplase' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b3', flowId: 'stroke' },
        startLabel: 'อ่อนแรงครึ่งซีกเฉียบพลัน → CT ไม่ฉีดสี + DTX',
        branches: [
          { cond: 'CT ไม่มีเลือด + Onset ≤ 4.5 ชม. + BP < 185/110', dx: 'IV Alteplase / Tenecteplase', sub: 'ตามด้วย CTA หา LVO' },
          { cond: 'พบ Large Vessel Occlusion (LVO) ≤ 24 ชม.', dx: 'Mechanical Thrombectomy (MT)', sub: 'ทำร่วมกับหรือหลัง rt-PA' },
          { cond: 'CT พบเลือดออก (Hyperdensity)', dx: 'Hemorrhagic Stroke (ICH)', sub: 'ห้ามให้ยาละลายลิ่มเลือด · ลด BP เป้า ~140' }
        ]
      }
    },

    {
      id: 'neuro-ich',
      artKey: 'ich',
      group: 'N1',
      code: 'N1.2',
      idNum: 'NLE-B3-024',
      title: 'Intracerebral Hemorrhage (ICH)',
      thTitle: 'เลือดออกในเนื้อสมอง',
      chapterId: 'b3',
      systemLabel: 'B3 ระบบประสาท · N1 Cerebrovascular',
      box: 24,
      accent: '#ef4444',
      glowColor: '#f87171',
      activeOrgans: ['brain', 'heart'],
      symptomTags: ['weakness'],
      searchTerms: 'ich intracerebral hemorrhage stroke htn bp 140 anisocoria hyperdensity inr pcc hematoma',
      portrait: {
        cues: ['หน้าแดงตึง (Severe HTN)', 'ตาปรือซึมลง', 'รูม่านตาไม่เท่ากัน (Anisocoria)']
      },
      fullBody: {
        habitus: 'SEVERE HTN + HEMIPARESIS',
        cues: ['รูปร่างท้วมเล็กน้อย', 'แขนขาอ่อนแรงครึ่งซีกชัดเจน']
      },
      labs: [
        { name: 'Non-contrast CT Brain', role: 'initial', note: 'เห็น Hyperdensity ชัดเจน' },
        { name: 'Coagulogram (INR / Plt)', role: 'initial', note: 'เช็กยาต้านการแข็งตัวของเลือด' },
        { name: 'ICH Score / Volume (ABC/2)', role: 'confirm', note: 'ประเมินพยากรณ์โรค' }
      ],
      cutpoints: [
        {
          id: 'ich-bp',
          label: 'ICH + BP สูง: เป้าหมาย SBP',
          displayValue: '~140 mmHg (Nicardipine / Labetalol)',
          zones: [
            { type: 'normal', pct: 44, text: 'เป้า ~140 mmHg' },
            { type: 'warn', pct: 26, text: '140–180' },
            { type: 'abnormal', pct: 30, text: '> 180 เสี่ยงขยาย' }
          ],
          markerPct: 44,
          markerText: '140',
          note: 'ลด BP อย่างระมัดระวังไม่ให้ตกฮวบ · แก้ Coagulopathy ทันทีถ้ากิน Warfarin (4F-PCC + Vit K)',
          sourceRef: { ch: 'b3', matchName: 'ICH + BP สูง: เป้า SBP' }
        },
        {
          id: 'ich-vol',
          label: 'Hematoma Volume (ICH Score)',
          displayValue: '≥ 30 mL (พยากรณ์แย่)',
          zones: [
            { type: 'normal', pct: 50, text: '< 30 mL' },
            { type: 'abnormal', pct: 50, text: '≥ 30 mL / IVH' }
          ],
          markerPct: 50,
          markerText: '30 mL',
          note: 'ตำแหน่งพบบ่อยจาก HTN: Putamen > Thalamus > Pons > Cerebellum'
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b3', flowId: 'stroke' },
        startLabel: 'CT พบ Hyperdensity ในเนื้อสมอง',
        branches: [
          { cond: 'SBP > 150–220 mmHg', dx: 'IV Nicardipine / Labetalol (เป้า ~140)', sub: 'ลดโอกาส Hematoma expansion' },
          { cond: 'กิน Warfarin (INR สูง)', dx: '4-Factor PCC + IV Vitamin K', sub: 'แก้เร็วกว่า FFP' },
          { cond: 'Cerebellar bleed > 3 cm หรือกด Brainstem', dx: 'ผ่าตัดระบายเลือดฉุกเฉิน', sub: 'ป้องกัน Herniation' }
        ]
      }
    },

    {
      id: 'neuro-sah',
      artKey: 'sah',
      group: 'N1',
      code: 'N1.3',
      idNum: 'NLE-B3-024B',
      title: 'Subarachnoid Hemorrhage (SAH)',
      thTitle: 'เลือดออกใต้เยื่อหุ้มสมอง',
      chapterId: 'b3',
      systemLabel: 'B3 ระบบประสาท · N1 Cerebrovascular',
      box: 24,
      accent: '#f97316',
      glowColor: '#fb923c',
      activeOrgans: ['brain'],
      symptomTags: ['meningism', 'headache'],
      searchTerms: 'sah subarachnoid thunderclap headache stiff neck photophobia xanthochromia lp aneurysm nimodipine vasospasm 6 hr',
      portrait: {
        cues: ['ปวดศีรษะรุนแรงสุดในชีวิต (Thunderclap)', 'คอแข็งตึง (Stiff neck)', 'แพ้แสง (Photophobia)']
      },
      fullBody: {
        habitus: 'TENSE · MENINGEAL IRRITATION',
        cues: ['ตัวเกร็งจากการระคายเคืองเยื่อหุ้มสมอง']
      },
      labs: [
        { name: 'Non-contrast CT Brain (< 6 hr)', role: 'initial', note: 'ไว ~98% ใน 6 ชม. แรก' },
        { name: 'LP (RBC / Xanthochromia)', role: 'confirm', note: 'ทำเมื่อ CT ลบแต่สงสัยมาก' },
        { name: 'CTA / MRA Brain', role: 'confirm', note: 'หา Berry Aneurysm (AComM)' }
      ],
      cutpoints: [
        {
          id: 'sah-ct',
          label: 'ความไว CT Brain vs เวลาตั้งแต่ปวด',
          displayValue: '< 6 ชม. (ไว ~98%) · > 6 ชม. เจาะ LP',
          zones: [
            { type: 'normal', pct: 42, text: '< 6 hr (CT ไวมาก)' },
            { type: 'abnormal', pct: 58, text: '> 6 hr CT ลบ → เจาะ LP' }
          ],
          markerPct: 42,
          markerText: '6 hr',
          note: 'LP พบ RBC ไม่ลดลงในหลอด 1→4 + Xanthochromia (สีเหลืองหลัง 6–12 ชม.)'
        },
        {
          id: 'sah-nimo',
          label: 'Nimodipine ป้องกัน Vasospasm หลัง SAH',
          displayValue: 'วันที่ 4–10 (ช่วงเสี่ยงสูงสุด)',
          zones: [
            { type: 'normal', pct: 28, text: 'D1–3' },
            { type: 'abnormal', pct: 44, text: 'D4–10 (Vasospasm!)' },
            { type: 'warn', pct: 28, text: 'D11–21' }
          ],
          markerPct: 48,
          markerText: 'Day 4–10',
          note: 'ให้ Oral Nimodipine เพื่อลดภาวะสมองขาดเลือดจาก Vasospasm',
          sourceRef: { ch: 'b3', matchName: 'Nimodipine หลัง SAH' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b3', flowId: 'stroke' },
        startLabel: 'Thunderclap Headache → CT Brain ไม่ฉีดสี',
        branches: [
          { cond: 'CT พบเลือดใน Basal cisterns', dx: 'SAH → CTA หา Aneurysm + Nimodipine', sub: 'รักษาด้วย Clipping / Coiling' },
          { cond: 'CT ปกติ แต่สงสัยมาก (> 6 ชม.)', dx: 'เจาะ LP ดู Xanthochromia / RBC', sub: 'แยก Traumatic tap (RBC ลดลงหลอด 1→4)' }
        ]
      }
    },

    {
      id: 'neuro-edhsdh',
      artKey: 'edhsdh',
      group: 'N1',
      code: 'N1.4',
      idNum: 'NLE-B3-024C',
      title: 'Epidural (EDH) vs Subdural (SDH)',
      thTitle: 'เลือดออกเหนือ / ใต้เยื่อดูรา',
      chapterId: 'b3',
      systemLabel: 'B3 ระบบประสาท · N1 Cerebrovascular',
      box: 24,
      accent: '#a855f7',
      glowColor: '#c084fc',
      activeOrgans: ['brain'],
      symptomTags: ['weakness'],
      searchTerms: 'edh sdh epidural subdural hematoma biconvex lens crescent midline shift 5 mm blown pupil cn3 lucid interval trauma',
      portrait: {
        cues: ['รอยช้ำ/ปูดบวมที่ขมับ (Temporal trauma)', 'รูม่านตาขยายข้างเดียว (Blown pupil · CN III)']
      },
      fullBody: {
        habitus: 'CONTRALATERAL HEMIPARESIS',
        cues: ['แขนขาอ่อนแรงด้านตรงข้ามกับรอยช้ำ']
      },
      labs: [
        { name: 'Non-contrast CT Brain', role: 'initial', note: 'ดูรูปทรง Biconvex vs Crescent' },
        { name: 'GCS & Pupil Serial Check', role: 'initial', note: 'เฝ้าระวัง Uncal herniation' },
        { name: 'Neurosurgery Consult', role: 'confirm', note: 'ประเมินผ่าตัดฉุกเฉิน' }
      ],
      cutpoints: [
        {
          id: 'edhsdh-shift',
          label: 'เกณฑ์ผ่าตัด: Midline Shift / Thickness',
          displayValue: 'Shift > 5 mm · EDH > 30 mL · SDH > 10 mm',
          zones: [
            { type: 'normal', pct: 45, text: '≤ 5 mm (Observe)' },
            { type: 'abnormal', pct: 55, text: '> 5 mm / > 30 mL → ผ่าตัด' }
          ],
          markerPct: 45,
          markerText: '5 mm',
          note: 'Uncal herniation กด CN III → Blown pupil ข้างเดียว + อ่อนแรงฝั่งตรงข้าม'
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b3', flowId: 'stroke' },
        startLabel: 'Head Trauma → ลักษณะเลือดบน CT Brain',
        branches: [
          { cond: 'รูปเลนส์นูน (Biconvex) ไม่ข้าม Suture', dx: 'Epidural Hematoma (EDH)', sub: 'Middle meningeal artery แตก · Lucid interval' },
          { cond: 'รูปพระจันทร์เสี้ยว (Crescent) ข้าม Suture', dx: 'Subdural Hematoma (SDH)', sub: 'Bridging veins ฉีก · ผู้สูงอายุ/ดื่มเหล้า' }
        ]
      }
    },

    /* ===== N2: CNS Infections ===== */
    {
      id: 'neuro-bacmen',
      artKey: 'bacmen',
      group: 'N2',
      code: 'N2.1',
      idNum: 'NLE-B3-026A',
      title: 'Bacterial Meningitis',
      thTitle: 'เยื่อหุ้มสมองอักเสบจากแบคทีเรีย',
      chapterId: 'b3',
      systemLabel: 'B3 ระบบประสาท · N2 CNS Infection',
      box: 26,
      accent: '#ef4444',
      glowColor: '#fb7185',
      activeOrgans: ['brain'],
      symptomTags: ['meningism'],
      searchTerms: 'bacterial meningitis csf pmn glucose 40 protein 100 op 20 petechiae purpura meningitidis listeria stiff neck',
      portrait: {
        cues: ['แก้มแดงไข้สูง', 'คอแข็งเกร็ง (Nuchal rigidity)', 'จุดเลือดออก Petechiae']
      },
      fullBody: {
        habitus: 'HIGH FEVER + PETECHIAE / PURPURA',
        cues: ['ผื่นจ้ำเลือดสีม่วงแดงตามแขนขา (N. meningitidis)']
      },
      labs: [
        { name: 'CSF Profile (OP, WBC, Glu, Prot)', role: 'initial', note: 'PMN ↑↑ · Glu ↓↓' },
        { name: 'CSF Gram Stain / Culture', role: 'confirm', note: 'หาเชื้อก่อโรค' },
        { name: 'Hemoculture x 2', role: 'initial', note: 'ห้ามชะลอ ATB เพื่อรอ LP' }
      ],
      cutpoints: [
        {
          id: 'bacmen-csf',
          label: 'CSF Glucose & WBC (PMN Predominant)',
          displayValue: 'Glu < 40 (< 0.4) · WBC > 1,000 PMN',
          zones: [
            { type: 'abnormal', pct: 36, text: 'Glu < 40 (↓↓)' },
            { type: 'warn', pct: 24, text: '40–50' },
            { type: 'normal', pct: 40, text: '> 50 ปกติ' }
          ],
          markerPct: 36,
          markerText: 'Glu < 40',
          note: 'Protein > 100–200 · Opening pressure > 20 · ทารก < 1 เดือน: GBS, E. coli, Listeria',
          sourceRef: { ch: 'b3', matchName: 'Bacterial meningitis' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b3', flowId: 'csf' },
        startLabel: 'ไข้ ปวดหัว คอแข็ง → อ่าน CSF Glucose ก่อน',
        branches: [
          { cond: 'CSF Glu ↓↓ + PMN ↑↑ + Protein ↑↑', dx: 'Bacterial Meningitis', sub: 'ให้ Ceftriaxone + Vancomycin ± Dexamethasone ทันที' },
          { cond: 'อายุ < 1 เดือน หรือ > 50 ปี / ภูมิคุ้มกันต่ำ', dx: 'เพิ่ม Ampicillin คลุม Listeria', sub: 'ทารก < 1 เดือน = GBS, E. coli, Listeria' }
        ]
      }
    },

    {
      id: 'neuro-viralmen',
      artKey: 'viralmen',
      group: 'N2',
      code: 'N2.2',
      idNum: 'NLE-B3-026B',
      title: 'Viral Meningitis / HSV Encephalitis',
      thTitle: 'เยื่อหุ้มสมอง / สมองอักเสบจากไวรัส',
      chapterId: 'b3',
      systemLabel: 'B3 ระบบประสาท · N2 CNS Infection',
      box: 26,
      accent: '#06b6d4',
      glowColor: '#22d3ee',
      activeOrgans: ['brain'],
      symptomTags: ['meningism'],
      searchTerms: 'viral meningitis hsv encephalitis herpes labialis csf lymphocyte normal glucose pcr temporal lobe acyclovir',
      portrait: {
        cues: ['ไข้สูง สีหน้าสับสนเหม่อลอย', 'ตุ่มน้ำใสสีแดงรอบริมฝีปาก (Herpes labialis)']
      },
      fullBody: {
        habitus: 'FEVER + CONFUSION (AMS)',
        cues: ['อ่อนเพลีย สับสน (Altered mental status)']
      },
      labs: [
        { name: 'CSF Profile', role: 'initial', note: 'Lymphocyte เด่น · Glucose ปกติ' },
        { name: 'CSF HSV PCR', role: 'confirm', note: 'Gold standard สำหรับ HSV' },
        { name: 'MRI Brain (Temporal lobe)', role: 'confirm', note: 'เด่นที่ Medial temporal lobe' }
      ],
      cutpoints: [
        {
          id: 'viral-csf',
          label: 'CSF Profile (Viral vs Bacterial)',
          displayValue: 'Lymph ↑ · Glucose ปกติ · Prot ปกติ/↑นิด',
          zones: [
            { type: 'abnormal', pct: 40, text: 'Glu ต่ำ (Bac/TB)' },
            { type: 'normal', pct: 60, text: 'Glu ปกติ + Lymph ↑ (Viral)' }
          ],
          markerPct: 40,
          markerText: 'Glu ปกติ',
          note: 'หากมีสับสน/พฤติกรรมเปลี่ยน/ชัก (Encephalitis) ให้ IV Acyclovir ทันทีไม่ต้องรอผล PCR',
          sourceRef: { ch: 'b3', matchName: 'Viral meningitis' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b3', flowId: 'csf' },
        startLabel: 'CSF Glucose ปกติ + Lymphocyte เด่น',
        branches: [
          { cond: 'รู้ตัวดี ไม่มีอาการสมองอักเสบ', dx: 'Viral Meningitis', sub: 'รักษาประคับประคอง (Supportive)' },
          { cond: 'สับสน/ชัก/พฤติกรรมเปลี่ยน + MRI Temporal', dx: 'HSV Encephalitis', sub: 'IV Acyclovir ทันที!' }
        ]
      }
    },

    {
      id: 'neuro-tbmen',
      artKey: 'tbmen',
      group: 'N2',
      code: 'N2.3',
      idNum: 'NLE-B3-026C',
      title: 'Tuberculous (TB) Meningitis',
      thTitle: 'เยื่อหุ้มสมองอักเสบจากวัณโรค',
      chapterId: 'b3',
      systemLabel: 'B3 ระบบประสาท · N2 CNS Infection',
      box: 26,
      accent: '#eab308',
      glowColor: '#facc15',
      activeOrgans: ['brain', 'lungs'],
      symptomTags: ['meningism', 'headache'],
      searchTerms: 'tb tuberculous meningitis csf lymphocyte very low glucose very high protein cn palsy afb genexpert cxr',
      portrait: {
        cues: ['ใบหน้าซูบผอม (Chronic illness)', 'ตาเหล่/หนังตาตก (CN VI / III palsy)', 'คอแข็ง']
      },
      fullBody: {
        habitus: 'THIN / CACHECTIC HABITUS',
        cues: ['รูปร่างผอมแห้งเรื้อรัง']
      },
      labs: [
        { name: 'CSF Profile', role: 'initial', note: 'Lymph ↑ · Glu ↓↓ · Prot ↑↑↑' },
        { name: 'CSF AFB / GeneXpert MTB', role: 'confirm', note: 'ยืนยันเชื้อวัณโรค' },
        { name: 'Chest X-ray (CXR)', role: 'confirm', note: 'หา Pulmonary / Miliary TB' }
      ],
      cutpoints: [
        {
          id: 'tb-csf',
          label: 'CSF TB Profile',
          displayValue: 'Lymph ↑ · Glu ↓↓ · Prot สูงมาก (> 100–500)',
          zones: [
            { type: 'abnormal', pct: 35, text: 'Glu ต่ำมาก' },
            { type: 'warn', pct: 30, text: 'Lymph ↑' },
            { type: 'abnormal', pct: 35, text: 'Prot ↑↑↑' }
          ],
          markerPct: 35,
          markerText: 'Glu ↓↓',
          note: 'Basal meningeal exudate กด CN III, VI → ตาเหล่/หนังตาตก · Tx RIPE + Dexamethasone'
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b3', flowId: 'csf' },
        startLabel: 'CSF Glucose ต่ำ + Lymphocyte เด่น',
        branches: [
          { cond: 'Protein สูงมาก + อาการเรื้อรัง + CN palsy', dx: 'TB Meningitis', sub: 'RIPE + Dexamethasone' },
          { cond: 'ผู้ป่วย HIV (CD4 < 100) + OP สูงมาก', dx: 'Cryptococcal Meningitis', sub: 'India ink / CrAg +' }
        ]
      }
    },

    {
      id: 'neuro-crypto',
      artKey: 'crypto',
      group: 'N2',
      code: 'N2.4',
      idNum: 'NLE-B3-026D',
      title: 'Cryptococcal Meningitis',
      thTitle: 'เยื่อหุ้มสมองอักเสบจากเชื้อราคริปโต',
      chapterId: 'b3',
      systemLabel: 'B3 ระบบประสาท · N2 CNS Infection',
      box: 26,
      accent: '#ec4899',
      glowColor: '#f472b6',
      activeOrgans: ['brain'],
      symptomTags: ['meningism', 'headache'],
      searchTerms: 'cryptococcal meningitis hiv aids cd4 100 opening pressure 25 india ink crag umbilicated papules papilledema',
      portrait: {
        cues: ['ปวดหัวรุนแรง + ตาพร่า (ICP สูง)', 'ตุ่มนูนตรงกลางบุ๋ม (Umbilicated papules)']
      },
      fullBody: {
        habitus: 'IMMUNOCOMPROMISED (CD4 < 100)',
        cues: ['รูปร่างผอม (HIV / AIDS)']
      },
      labs: [
        { name: 'CSF Opening Pressure', role: 'initial', note: 'มักสูงมาก > 25 cmH₂O' },
        { name: 'CSF CrAg / India Ink', role: 'confirm', note: 'CrAg ไวกว่า India ink' },
        { name: 'CD4 Count', role: 'confirm', note: 'มักพบเมื่อ CD4 < 100' }
      ],
      cutpoints: [
        {
          id: 'crypto-op',
          label: 'CSF Opening Pressure & CD4 Cutpoint',
          displayValue: 'OP > 25 cmH₂O · CD4 < 100',
          zones: [
            { type: 'normal', pct: 42, text: '10–20 ปกติ' },
            { type: 'warn', pct: 20, text: '20–25' },
            { type: 'abnormal', pct: 38, text: '> 25 (เจาะระบาย!)' }
          ],
          markerPct: 62,
          markerText: '> 25 cmH₂O',
          note: 'WBC ใน CSF มักต่ำมาก · ต้องเจาะระบาย CSF ลด ICP ซ้ำ · Tx Amphotericin B + Flucytosine → Fluconazole'
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b3', flowId: 'csf' },
        startLabel: 'HIV (CD4 < 100) + ปวดหัวรุนแรง',
        branches: [
          { cond: 'OP > 25 cmH₂O + CrAg / India Ink +', dx: 'Cryptococcal Meningitis', sub: 'ระบาย CSF ลดความดัน + Amphotericin B' },
          { cond: 'มี Focal neuro deficit + Ring-enhancing MRI', dx: 'Cerebral Toxoplasmosis', sub: 'Tx Pyrimethamine + Sulfadiazine (หรือ TMP-SMX)' }
        ]
      }
    },

    /* ===== N3: Seizures & Status Epilepticus ===== */
    {
      id: 'neuro-status',
      artKey: 'status',
      group: 'N3',
      code: 'N3.1',
      idNum: 'NLE-B3-034A',
      title: 'Status Epilepticus',
      thTitle: 'ภาวะชักต่อเนื่อง',
      chapterId: 'b3',
      systemLabel: 'B3 ระบบประสาท · N3 Seizures',
      box: 34,
      accent: '#8b5cf6',
      glowColor: '#a78bfa',
      activeOrgans: ['brain'],
      symptomTags: ['seizure'],
      searchTerms: 'status epilepticus seizure t1 5 min t2 30 min 40 min bzd lorazepam diazepam midazolam phenytoin valproate levetiracetam',
      portrait: {
        cues: ['ตาเหลือกขึ้นบน', 'กัดลิ้นมีคราบเลือดมุมปาก', 'ริมฝีปากคล้ำเขียว']
      },
      fullBody: {
        habitus: 'TONIC-CLONIC RIGIDITY',
        cues: ['แขนขาเกร็งกระตุก 2 ข้าง']
      },
      labs: [
        { name: 'DTX / Blood Glucose', role: 'initial', note: 'แก้ Hypoglycemia ทันที (+ Thiamine)' },
        { name: 'Electrolytes (Na, Ca, Mg)', role: 'initial', note: 'หาสาเหตุกระตุ้นชัก' },
        { name: 'AED Drug Level', role: 'confirm', note: 'กรณีเป็นโรคลมชักเดิม' }
      ],
      cutpoints: [
        {
          id: 'se-clock',
          label: 'Status Epilepticus Clock (T1 / T2 / Refractory)',
          displayValue: '0–5 · 5–20 (BZD ≤2) · 20–40 · > 40 นาที',
          zones: [
            { type: 'normal', pct: 22, text: '0–5 ABC' },
            { type: 'warn', pct: 28, text: '5–20 BZD ≤2' },
            { type: 'abnormal', pct: 26, text: '20–40 AED' },
            { type: 'abnormal', pct: 24, text: '> 40 Refrac' }
          ],
          markerPct: 22,
          markerText: 'T1: 5 min',
          note: 'T1 = 5 นาทีเริ่ม BZD (ให้ได้ไม่เกิน 2 dose) · T2 = 30 นาทีเสี่ยงสมองเสียหายถาวร · > 40 นาที = Refractory',
          sourceRef: { ch: 'b3', matchName: 'Status epilepticus: ลำดับเวลา' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b3', flowId: 'status' },
        startLabel: 'ชักไม่หยุด → ทำตามนาฬิกา (B3·34)',
        branches: [
          { cond: '5–20 นาที', dx: 'IV Lorazepam / Diazepam หรือ IM Midazolam', sub: 'ให้ BZD ได้ไม่เกิน 2 dose' },
          { cond: '20–40 นาที', dx: 'IV Phenytoin / Valproate / Levetiracetam', sub: '2nd-line AED' },
          { cond: '> 40 นาที (Refractory)', dx: 'Midazolam / Propofol / Thiopental Infusion', sub: 'ใส่ท่อช่วยหายใจ + EEG monitoring' }
        ]
      }
    },

    {
      id: 'neuro-febrile',
      artKey: 'febrile',
      group: 'N3',
      code: 'N3.2',
      idNum: 'NLE-B3-034B',
      title: 'Febrile Seizure (Simple vs Complex)',
      thTitle: 'ชักจากไข้สูงในเด็ก',
      chapterId: 'b3',
      systemLabel: 'B3 ระบบประสาท · N3 Seizures (Ped)',
      box: 34,
      accent: '#f59e0b',
      glowColor: '#fbbf24',
      activeOrgans: ['brain'],
      symptomTags: ['seizure'],
      searchTerms: 'febrile seizure simple complex toddler 6 months 5 years 15 min focal recurrence 24 hr lp',
      portrait: {
        cues: ['เด็กเล็กแก้มแดงตัวร้อนจัด', 'สีหน้าตื่นตกใจหลังชัก']
      },
      fullBody: {
        habitus: 'TODDLER (6 MO – 5 YR · 60–120 CM)',
        cues: ['สัดส่วนเด็กเล็กเห็นบนสเกลส่วนสูงชัดเจน']
      },
      labs: [
        { name: 'ตรวจหาแหล่งไข้', role: 'initial', note: 'ไม่จำเป็นต้องส่ง Lab/EEG ใน Simple' },
        { name: 'ประเมินเกณฑ์เจาะ LP', role: 'confirm', note: 'ถ้ามี Meningeal signs / อายุน้อยยังไม่ได้วัคซีน' }
      ],
      cutpoints: [
        {
          id: 'fs-dur',
          label: 'ระยะเวลาชัก & อายุ (Simple vs Complex)',
          displayValue: 'อายุ 6 ด.–5 ปี · < 15 นาที vs ≥ 15 นาที',
          zones: [
            { type: 'normal', pct: 48, text: '< 15 min · Gen · 1×/24h' },
            { type: 'abnormal', pct: 52, text: '≥ 15 min / Focal / ซ้ำ 24h' }
          ],
          markerPct: 48,
          markerText: '15 min',
          note: 'เจาะ LP เมื่อมีอาการเยื่อหุ้มสมองอักเสบ หรืออายุ < 12 เดือนที่ยังไม่ได้วัคซีน Hib/PCV ครบ'
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b3', flowId: 'status' },
        startLabel: 'เด็กอายุ 6 เดือน – 5 ปี มีไข้ + ชัก',
        branches: [
          { cond: 'Generalized + < 15 นาที + ไม่ซ้ำใน 24 ชม.', dx: 'Simple Febrile Seizure', sub: 'พยากรณ์ดีมาก · เช็ดตัวลดไข้ + ให้คำแนะนำพ่อแม่' },
          { cond: 'Focal หรือ ≥ 15 นาที หรือซ้ำใน 24 ชม.', dx: 'Complex Febrile Seizure', sub: 'ประเมินหาสาเหตุเพิ่ม ± พิจารณา LP/EEG' }
        ]
      }
    },

    /* ===== N4: Neuromuscular, Peripheral Nerve & Spinal Cord ===== */
    {
      id: 'neuro-mg',
      artKey: 'mg',
      group: 'N4',
      code: 'N4.1',
      idNum: 'NLE-B3-040A',
      title: 'Myasthenia Gravis (MG)',
      thTitle: 'กล้ามเนื้ออ่อนแรงเอ็มจี',
      chapterId: 'b3',
      systemLabel: 'B3 ระบบประสาท · N4 NMJ',
      box: 40,
      accent: '#14b8a6',
      glowColor: '#2dd4bf',
      activeOrgans: ['lungs'],
      symptomTags: ['weakness', 'headache'],
      searchTerms: 'myasthenia gravis mg ptosis snarl ice pack achr musk thymoma crisis fvc 20 nif -30 pyridostigmine ivig',
      portrait: {
        cues: ['หนังตาตกไม่เท่ากัน (Asymmetric ptosis)', 'ยิ้มมุมปากไม่ขึ้น (Myasthenic snarl)']
      },
      fullBody: {
        habitus: 'FATIGABLE PROXIMAL WEAKNESS',
        cues: ['ไหล่ตกแขนล้า', 'เสี่ยง Myasthenic crisis (หายใจล้มเหลว)']
      },
      labs: [
        { name: 'Ice Pack Test', role: 'initial', note: 'หนังตาตกดีขึ้นหลังประคบเย็น' },
        { name: 'AChR Ab / MuSK Ab', role: 'confirm', note: 'ยืนยัน Autoantibody' },
        { name: 'CT Chest (Thymoma)', role: 'confirm', note: 'คัดกรองเนื้องอกต่อมไทมัส' },
        { name: 'FVC & NIF Monitoring', role: 'initial', note: 'เฝ้าระวัง Crisis' }
      ],
      cutpoints: [
        {
          id: 'mg-crisis',
          label: 'Myasthenic Crisis (เกณฑ์ใส่ท่อช่วยหายใจ)',
          displayValue: 'FVC < 15–20 mL/kg · NIF < −30 cmH₂O',
          zones: [
            { type: 'abnormal', pct: 42, text: '< 20 mL/kg (Intubate!)' },
            { type: 'normal', pct: 58, text: '≥ 20 mL/kg (Monitor)' }
          ],
          markerPct: 42,
          markerText: 'FVC 20',
          note: 'Rule of 20-30-40 · เมื่อเข้าสู่ Crisis ให้ใส่ท่อช่วยหายใจ + IVIG หรือ Plasmapheresis'
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b3', flowId: 'nmj' },
        altFlowRef: { ch: 'b3', flowId: 'localize' },
        startLabel: 'อ่อนแรงล้าง่าย (ตา/Bulbar) · Reflex ปกติ · ไม่เสียรับความรู้สึก',
        branches: [
          { cond: 'AChR Ab + / Ice pack test ดีขึ้น', dx: 'Myasthenia Gravis (MG)', sub: 'Pyridostigmine + Steroid/Immunosuppressant + CT Thymoma' },
          { cond: 'FVC < 20 mL/kg หรือ NIF อ่อนกว่า −30', dx: 'Myasthenic Crisis', sub: 'ใส่ท่อช่วยหายใจ + IVIG / Plasmapheresis' }
        ]
      }
    },

    {
      id: 'neuro-gbs',
      artKey: 'gbs',
      group: 'N4',
      code: 'N4.2',
      idNum: 'NLE-B3-004',
      title: 'Guillain-Barré Syndrome (GBS)',
      thTitle: 'จีบีเอส (อ่อนแรงไต่ขึ้น)',
      chapterId: 'b3',
      systemLabel: 'B3 ระบบประสาท · N4 Peripheral Nerve',
      box: 4,
      accent: '#0ea5e9',
      glowColor: '#38bdf8',
      activeOrgans: ['lungs'],
      symptomTags: ['weakness'],
      searchTerms: 'gbs guillain barre ascending paralysis areflexia albuminocytologic dissociation csf protein wbc fvc 20 campylobacter jejuni ivig',
      portrait: {
        cues: ['ใบหน้าอ่อนแรง 2 ข้าง (Bilateral facial)', 'สีหน้าเหนื่อยหอบเล็กน้อย']
      },
      fullBody: {
        habitus: 'ASCENDING PARALYSIS + AREFLEXIA',
        cues: ['ขาอ่อนแรงไต่ขึ้น 2 ข้าง', 'เข่าอ่อน Areflexia']
      },
      labs: [
        { name: 'CSF (Albuminocytologic dissoc.)', role: 'initial', note: 'Protein ↑ · WBC ปกติ' },
        { name: 'NCS / EMG', role: 'confirm', note: 'Demyelinating polyneuropathy' },
        { name: 'Serial FVC (< 20 mL/kg)', role: 'initial', note: 'เฝ้าระวังหายใจล้มเหลว' }
      ],
      cutpoints: [
        {
          id: 'gbs-csf',
          label: 'CSF Albuminocytologic Dissociation',
          displayValue: 'Protein ↑↑ · WBC ปกติ (< 5–10)',
          zones: [
            { type: 'normal', pct: 46, text: 'WBC < 10 + Prot ↑ (GBS)' },
            { type: 'abnormal', pct: 54, text: 'WBC > 50 (คิดถึงโรคอื่น)' }
          ],
          markerPct: 46,
          markerText: 'WBC < 10',
          note: 'มักตามหลังท้องเสีย (C. jejuni) 1–2 สัปดาห์ · รักษาด้วย IVIG หรือ PLEX (ไม่ให้ Steroid!)',
          sourceRef: { ch: 'b3', matchName: 'GBS (CSF)' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b3', flowId: 'nmj' },
        altFlowRef: { ch: 'b3', flowId: 'csf' },
        startLabel: 'อ่อนแรงทั่วตัว ไม่มี Sensory level (B3·40)',
        branches: [
          { cond: 'Ascending + Areflexia + CSF Prot ↑ เซลล์ปกติ', dx: 'Guillain-Barré Syndrome (GBS)', sub: 'IVIG หรือ Plasmapheresis · ติดตาม FVC < 20' },
          { cond: 'Descending + ม่านตาขยาย', dx: 'Botulism', sub: 'อาหารกระป๋อง/น้ำผึ้ง' }
        ]
      }
    },

    {
      id: 'neuro-cord',
      artKey: 'cord',
      group: 'N4',
      code: 'N4.3',
      idNum: 'NLE-B3-007',
      title: 'Spinal Cord Compression / Cauda Equina',
      thTitle: 'ไขสันหลัง / หางม้าถูกกดทับ',
      chapterId: 'b3',
      systemLabel: 'B3 ระบบประสาท · N4 Spinal Cord',
      box: 7,
      accent: '#e11d48',
      glowColor: '#fb7185',
      activeOrgans: ['spine'],
      symptomTags: ['weakness'],
      searchTerms: 'spinal cord compression cauda equina sensory level paraparesis saddle anesthesia pvr mri spine decompression 24 48 hr',
      portrait: {
        cues: ['สีหน้าเจ็บปวดรุนแรงจากปวดหลังร้าวลงขา']
      },
      fullBody: {
        habitus: 'SENSORY LEVEL + PARAPARESIS',
        cues: ['แถบระดับความรู้สึก (Sensory level) พาดเอว', 'ขาอ่อนแรง 2 ข้าง + ปัสสาวะคั่ง']
      },
      labs: [
        { name: 'Emergent MRI Whole Spine', role: 'initial', note: 'Gold standard ด่วนที่สุด' },
        { name: 'Post-void Residual (PVR)', role: 'initial', note: 'ประเมิน Urinary retention' },
        { name: 'IV Dexamethasone (ถ้า CA)', role: 'confirm', note: 'ลดบวมก่อนผ่าตัด/ฉายแสง' }
      ],
      cutpoints: [
        {
          id: 'cord-time',
          label: 'Time-to-Decompression Cutpoint',
          displayValue: '< 24–48 ชม. (Cauda Equina ฉุกเฉิน!)',
          zones: [
            { type: 'normal', pct: 44, text: '< 24–48 hr (ฟื้นตัวดี)' },
            { type: 'abnormal', pct: 56, text: '> 48 hr (เสี่ยงพิการถาวร)' }
          ],
          markerPct: 44,
          markerText: '24–48 hr',
          note: 'Saddle anesthesia + ปัสสาวะคั่ง (PVR สูง) + Bilateral sciatica = Cauda Equina Syndrome'
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b3', flowId: 'cord' },
        altFlowRef: { ch: 'b3', flowId: 'localize' },
        startLabel: 'ปวดหลัง + ขาอ่อนแรง 2 ข้าง + ปัสสาวะไม่ออก',
        branches: [
          { cond: 'Sensory level ชัด + UMN (Hyperreflexia / Babinski +)', dx: 'Spinal Cord Compression', sub: 'Emergent MRI spine + Steroid ถ้าสงสัยมะเร็ง' },
          { cond: 'Saddle anesthesia + LMN (Areflexia) + PVR ↑', dx: 'Cauda Equina Syndrome', sub: 'ผ่าตัด Decompression ภายใน 24–48 ชม.' }
        ]
      }
    },

    /* ===== N5: Movement, Dementia, Headache & CN ===== */
    {
      id: 'neuro-parkinson',
      artKey: 'parkinson',
      group: 'N5',
      code: 'N5.1',
      idNum: 'NLE-B3-040B',
      title: "Parkinson's Disease",
      thTitle: 'โรคพาร์กินสัน',
      chapterId: 'b3',
      systemLabel: 'B3 ระบบประสาท · N5 Movement',
      box: 40,
      accent: '#6366f1',
      glowColor: '#818cf8',
      activeOrgans: ['brain'],
      symptomTags: ['weakness'],
      searchTerms: 'parkinson bradykinesia rigidity pill rolling resting tremor masked facies stooped posture levodopa carbidopa',
      portrait: {
        cues: ['ใบหน้าเรียบเฉย (Masked facies)', 'กระพริบตาน้อย · ผู้สูงอายุ']
      },
      fullBody: {
        habitus: 'STOOPED POSTURE + RESTING TREMOR',
        cues: ['หลังค่อมโน้มตัวไปข้างหน้า', 'มือสั่นขณะพัก (Pill-rolling tremor)']
      },
      labs: [
        { name: 'Clinical Criteria (TRAP)', role: 'initial', note: 'ต้องมี Bradykinesia เสมอ' },
        { name: 'Levodopa Trial Response', role: 'confirm', note: 'ตอบสนองชัดเจน' },
        { name: 'Medication Review', role: 'exclude', note: 'ตัด Drug-induced (Antipsychotic)' }
      ],
      cutpoints: [
        {
          id: 'pd-criteria',
          label: 'เกณฑ์วินิจฉัยหลัก (MDS Criteria)',
          displayValue: 'Bradykinesia + (Rigidity หรือ Resting Tremor)',
          zones: [
            { type: 'normal', pct: 45, text: 'ต้องมี Bradykinesia' },
            { type: 'warn', pct: 55, text: '+ Rigidity / 4–6 Hz Tremor' }
          ],
          markerPct: 45,
          markerText: 'Bradykinesia',
          note: 'แยกจาก Essential tremor (Action/postural tremor 2 ข้าง, ดีขึ้นด้วยแอลกอฮอล์, Tx Propranolol)'
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b3', flowId: 'localize' },
        startLabel: 'สั่น + เคลื่อนไหวช้า → แยก Parkinsonism',
        branches: [
          { cond: 'Asymmetric resting tremor + ตอบสนอง Levodopa ดี', dx: "Idiopathic Parkinson's Disease", sub: 'Tx Levodopa/Carbidopa หรือ Dopamine agonist' },
          { cond: 'ประวัติกิน Antipsychotic / Metoclopramide', dx: 'Drug-induced Parkinsonism', sub: 'มักเป็นสมมาตร 2 ข้าง · หยุดยาต้นเหตุ' }
        ]
      }
    },

    {
      id: 'neuro-dementia',
      artKey: 'dementia',
      group: 'N5',
      code: 'N5.2',
      idNum: 'NLE-B3-040C',
      title: "Dementia (Alzheimer's) / NPH",
      thTitle: 'สมองเสื่อมอัลไซเมอร์ / น้ำคั่งโพรงสมอง',
      chapterId: 'b3',
      systemLabel: 'B3 ระบบประสาท · N5 Neurodegenerative',
      box: 40,
      accent: '#10b981',
      glowColor: '#34d399',
      activeOrgans: ['brain'],
      symptomTags: ['weakness'],
      searchTerms: 'dementia alzheimer nph normal pressure hydrocephalus tmse 23 mmse moca evans index 0.3 magnetic gait wet wobbly wacky b12 tsh vdrl',
      portrait: {
        cues: ['ผู้สูงอายุสีหน้าเหม่อลอยสับสนเล็กน้อย']
      },
      fullBody: {
        habitus: 'ELDERLY · WIDE MAGNETIC GAIT (NPH)',
        cues: ['ก้าวเท้าสั้นกว้างติดพื้น (Magnetic gait ใน NPH)']
      },
      labs: [
        { name: 'TMSE / MMSE / MoCA', role: 'initial', note: 'TMSE ≤ 23 สงสัยสมองเสื่อม' },
        { name: 'TSH, Vit B12, VDRL, HIV, Elec', role: 'exclude', note: 'ตัด Reversible causes เสมอ!' },
        { name: 'CT / MRI Brain (Evans Index)', role: 'confirm', note: 'Evans > 0.3 = NPH' }
      ],
      cutpoints: [
        {
          id: 'dem-tmse',
          label: 'TMSE & NPH Evans Index Cutpoints',
          displayValue: 'TMSE ≤ 23 · Evans Index > 0.3 (NPH)',
          zones: [
            { type: 'abnormal', pct: 44, text: 'TMSE ≤ 23 / Evans > 0.3' },
            { type: 'normal', pct: 56, text: 'ปกติ (> 23 / ≤ 0.3)' }
          ],
          markerPct: 44,
          markerText: '23 / 0.3',
          note: 'NPH Triad: Wet (ปัสสาวะราด) · Wobbly (เดินติดพื้น) · Wacky (ความจำเสื่อม) → Tap test + VP shunt'
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b3', flowId: 'localize' },
        startLabel: 'ความจำเสื่อม → ตัดสาเหตุที่รักษาหายได้ก่อนเสมอ',
        branches: [
          { cond: 'TSH ↑ / Vit B12 ↓ / VDRL + / ซึมเศร้า', dx: 'Reversible Dementia', sub: 'รักษาต้นเหตุหายได้!' },
          { cond: 'Wet + Wobbly + Wacky + Evans > 0.3', dx: 'Normal Pressure Hydrocephalus (NPH)', sub: 'ทำ CSF Tap test → VP shunt' },
          { cond: 'ลืมความจำระยะสั้นค่อยเป็นค่อยไป + ตัดเหตุอื่นแล้ว', dx: "Alzheimer's Disease", sub: 'Tx Donepezil / Rivastigmine (AChEI)' }
        ]
      }
    },

    {
      id: 'neuro-bells',
      artKey: 'bells',
      group: 'N5',
      code: 'N5.3',
      idNum: 'NLE-B3-035',
      title: "Bell's Palsy vs Primary Headaches",
      thTitle: 'ใบหน้าเบี้ยวครึ่งซีก (LMN) / ปวดศีรษะ',
      chapterId: 'b3',
      systemLabel: 'B3 ระบบประสาท · N5 CN VII & Headache',
      box: 35,
      accent: '#f43f5e',
      glowColor: '#fb7185',
      activeOrgans: ['brain'],
      symptomTags: ['headache'],
      searchTerms: 'bells palsy lmn cn7 steroid 72 hr house brackmann migraine 4-72 hr cluster 15-180 min oxygen 100 headache',
      portrait: {
        cues: ['ปากเบี้ยว + หลับตาไม่สนิท + หน้าผากเรียบ (LMN CN VII)']
      },
      fullBody: {
        habitus: 'NO LIMB WEAKNESS (แยกจาก Stroke!)',
        cues: ['กำลังแขนขาปกติ 100% (ไม่มี Hemiparesis)']
      },
      labs: [
        { name: 'House-Brackmann Grade', role: 'initial', note: 'ประเมินความรุนแรง CN VII' },
        { name: 'Oral Prednisolone (< 72 hr)', role: 'confirm', note: 'เริ่มเร็วที่สุด + ปิดตากันแห้ง' },
        { name: 'ICHD-3 Duration (Headache)', role: 'initial', note: 'แยก Migraine vs Cluster' }
      ],
      cutpoints: [
        {
          id: 'bells-steroid',
          label: "Bell's Palsy: หน้าต่างให้ Steroid",
          displayValue: 'ภายใน 72 ชม. (Prednisolone)',
          zones: [
            { type: 'normal', pct: 46, text: '< 72 hr (ให้ Steroid ดีสุด)' },
            { type: 'warn', pct: 54, text: '> 72 hr' }
          ],
          markerPct: 46,
          markerText: '72 hr',
          note: 'ยักคิ้วไม่ได้ (หน้าผากเรียบ) + แขนขาปกติ = LMN CN VII · อย่าลืมน้ำตาเทียม/ปิดตาก่อนนอน'
        },
        {
          id: 'headache-dur',
          label: 'Primary Headache Duration (Cluster vs Migraine)',
          displayValue: 'Cluster 15–180 นาที (O₂ 100%) · Migraine 4–72 ชม.',
          zones: [
            { type: 'abnormal', pct: 40, text: 'Cluster 15–180m' },
            { type: 'warn', pct: 40, text: 'Migraine 4–72h' },
            { type: 'normal', pct: 20, text: '> 72h' }
          ],
          markerPct: 40,
          markerText: '15–180m',
          note: 'Cluster: ปวดรอบตา + น้ำตา/น้ำมูกไหลข้างเดียว → O₂ 100% 12–15 L/min (Migraine → Triptan/NSAID)',
          sourceRef: { ch: 'b3', matchName: 'Cluster headache: ระยะเวลาปวด' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b3', flowId: 'localize' },
        startLabel: 'หน้าเบี้ยว → ดูรอยย่นหน้าผาก + กำลังแขนขา',
        branches: [
          { cond: 'ยักคิ้วไม่ได้ (หน้าผากเรียบ) + แขนขาปกติ', dx: "Bell's Palsy (LMN CN VII)", sub: 'Prednisolone < 72 ชม. + Eye care' },
          { cond: 'ยักคิ้วได้ (Forehead sparing) ± แขนขาอ่อนแรง', dx: 'Central / Stroke (UMN CN VII)', sub: 'ส่ง CT Brain ฉุกเฉิน!' }
        ]
      }
    }
  ];

  window.DOCTOR_MODE_NEURO_CARDS = NEURO_CARDS;
})();
