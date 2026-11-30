/* Doctor Mode — Part 2: Hematology & Infectious Disease (H1, ID1) 10 Patient Cards.
   The web has no Heme/ID chapter yet, so numbers live on the card (sourceRef: null) unless a
   matching item exists in data/<ch>-numbers.json (then sourceRef links to it).
   Registers itself through window.DOCTOR_MODE_PARTS (shared plumbing for Parts 2–5). */
(function () {
  'use strict';

  const CARDS = [
    /* ===== H1: Anemia & Bleeding ===== */
    {
      id: 'heme-ida-thal', artKey: 'ida', group: 'H1', code: 'H1.1', idNum: 'NLE-HEME-001',
      title: 'Iron Deficiency Anemia vs Thalassemia', thTitle: 'โลหิตจางขาดธาตุเหล็ก vs ธาลัสซีเมีย',
      chapterId: null, box: null, systemLabel: 'Hematology · H1 Microcytic anemia',
      accent: '#f43f5e', glowColor: '#a78bfa', activeOrgans: ['spleen', 'liver'], symptomTags: ['pallor'],
      searchTerms: 'ida iron deficiency thalassemia microcytic mcv 80 ferritin 30 15 tsat 20 mentzer 13 rdw hb typing hba2 koilonychia angular cheilitis',
      portrait: { cues: ['หน้าและริมฝีปากซีด (Pallor)', 'มุมปากเปื่อยแดง (Angular cheilitis)', 'Thal เด่น: โหนกแก้ม/หน้าผากนูน + ตาเหลืองอ่อน'] },
      fullBody: {
        habitus: 'PALE · KOILONYCHIA (± HSM IN THAL)',
        cues: ['ผิวซีดทั้งตัว', 'เล็บแบนเว้าเป็นช้อน (Koilonychia)', 'ตับม้ามโตเล็กน้อย (Thalassemia)']
      },
      labs: [
        { name: 'CBC + RBC indices + RDW', role: 'initial', note: 'MCV < 80 · RDW สูงใน IDA, ปกติใน Thal trait' },
        { name: 'Mentzer index (MCV ÷ RBC)', role: 'initial', note: '< 13 คิด Thal · > 13 คิด IDA' },
        { name: 'Ferritin · Serum iron · TIBC · TSAT', role: 'confirm', note: 'Ferritin ต่ำ = IDA แน่นอน' },
        { name: 'Hb typing (HbA2, HbE, HbF)', role: 'confirm', note: 'HbA2 > 3.5% = β-thal trait' }
      ],
      cutpoints: [
        {
          id: 'heme-mcv-micro', label: 'MCV (Microcytic)', displayValue: '< 80 fL',
          zones: [{ type: 'abnormal', pct: 30, text: '< 80 Microcytic' }, { type: 'normal', pct: 45, text: '80–100' }, { type: 'warn', pct: 25, text: '> 100 Macro' }],
          markerPct: 30, markerText: '80',
          note: 'Microcytic: IDA · Thalassemia · Anemia of chronic disease · Sideroblastic (TAILS)', sourceRef: null
        },
        {
          id: 'heme-ferritin', label: 'Serum ferritin (IDA)', displayValue: '< 30 ng/mL (< 15 จำเพาะมาก)',
          zones: [{ type: 'abnormal', pct: 20, text: '< 15' }, { type: 'warn', pct: 18, text: '15–30' }, { type: 'normal', pct: 62, text: '> 30 (ถ้าอักเสบใช้ < 100)' }],
          markerPct: 38, markerText: '30',
          note: 'Ferritin เป็น acute phase reactant · TSAT < 20% สนับสนุน IDA · ACD: ferritin ปกติ/สูง TIBC ต่ำ', sourceRef: null
        },
        {
          id: 'heme-mentzer', label: 'Mentzer index (MCV ÷ RBC ล้าน)', displayValue: '< 13 Thal · > 13 IDA',
          zones: [{ type: 'warn', pct: 45, text: '< 13 คิด Thal trait' }, { type: 'abnormal', pct: 55, text: '> 13 คิด IDA' }],
          markerPct: 45, markerText: '13',
          note: 'Thal trait: RBC count สูงแต่เม็ดเล็ก · ใช้คัดกรองเท่านั้น ยืนยันด้วย ferritin + Hb typing', sourceRef: null
        }
      ],
      diagnosisTree: {
        startLabel: 'MCV < 80 → ดู Ferritin ก่อน',
        branches: [
          { cond: 'Ferritin < 30 · TSAT < 20% · RDW สูง', dx: 'Iron deficiency anemia', sub: 'หาสาเหตุเสียเลือด (GI, ประจำเดือน) · ให้ Fe' },
          { cond: 'Ferritin ปกติ · Mentzer < 13 · RBC สูง', dx: 'Thalassemia trait', sub: 'Hb typing: HbA2 > 3.5% = β-thal · HbE' },
          { cond: 'Ferritin ปกติ/สูง · TIBC ต่ำ · โรคเรื้อรัง', dx: 'Anemia of chronic disease', sub: 'Hepcidin สูง' },
          { cond: 'Ferritin สูง · Ringed sideroblasts', dx: 'Sideroblastic anemia', sub: 'Lead · Alcohol · INH (B6)' }
        ]
      }
    },
    {
      id: 'heme-megaloblastic', artKey: 'b12', group: 'H1', code: 'H1.2', idNum: 'NLE-HEME-002',
      title: 'Megaloblastic Anemia (Vit B12 / Folate)', thTitle: 'โลหิตจางเม็ดเลือดแดงตัวโต',
      chapterId: null, box: null, systemLabel: 'Hematology · H1 Macrocytic anemia',
      accent: '#db2777', glowColor: '#f472b6', activeOrgans: ['stomach'], symptomTags: ['pallor'],
      searchTerms: 'megaloblastic b12 folate pernicious mcv 100 hypersegmented neutrophil 200 pg mma homocysteine glossitis subacute combined degeneration',
      portrait: { cues: ['หน้าซีด ตาเหลืองอ่อน (Mild icterus)', 'ลิ้นเลี่ยนแดงจัด (Beefy red glossitis)'] },
      fullBody: {
        habitus: 'ELDERLY · PALE-LEMON SKIN',
        cues: ['ชาปลายมือปลายเท้า (Glove-and-stocking · B12)', 'กระเพาะเรืองแสง (Atrophic gastritis / Pernicious anemia)']
      },
      labs: [
        { name: 'CBC: MCV · PBS', role: 'initial', note: 'Macro-ovalocytes + hypersegmented PMN' },
        { name: 'Serum B12 · Folate', role: 'initial', note: 'B12 < 200 pg/mL = ขาด' },
        { name: 'MMA · Homocysteine', role: 'confirm', note: 'B12 ก้ำกึ่ง 200–300 → MMA แยก' },
        { name: 'Anti-intrinsic factor Ab', role: 'confirm', note: 'Pernicious anemia' }
      ],
      cutpoints: [
        {
          id: 'heme-mcv-macro', label: 'MCV (Macrocytic)', displayValue: '> 100 fL',
          zones: [{ type: 'warn', pct: 25, text: '< 80' }, { type: 'normal', pct: 45, text: '80–100' }, { type: 'abnormal', pct: 30, text: '> 100 Macro' }],
          markerPct: 70, markerText: '100',
          note: 'Megaloblastic (B12/folate/ยา MTX, hydroxyurea) vs Non-megaloblastic (alcohol, liver, hypothyroid, retic สูง)', sourceRef: null
        },
        {
          id: 'heme-hyperseg', label: 'Hypersegmented neutrophils (PBS)', displayValue: '≥ 6 lobes 1 ตัว หรือ 5 lobes ≥ 5%',
          zones: [{ type: 'normal', pct: 50, text: '2–4 lobes' }, { type: 'abnormal', pct: 50, text: '≥ 5–6 lobes' }],
          markerPct: 50, markerText: '5–6',
          note: 'เจอก่อน anemia ชัด · จำเพาะต่อ megaloblastic', sourceRef: null
        },
        {
          id: 'heme-b12', label: 'Serum Vitamin B12', displayValue: '< 200 pg/mL',
          zones: [{ type: 'abnormal', pct: 30, text: '< 200 ขาด' }, { type: 'warn', pct: 20, text: '200–300 ก้ำกึ่ง' }, { type: 'normal', pct: 50, text: '> 300' }],
          markerPct: 30, markerText: '200',
          note: 'MMA ↑ + Homocysteine ↑ = B12 · Homocysteine ↑ อย่างเดียว = Folate · ห้ามให้ folate เดี่ยวใน B12 def (neuro แย่ลง)', sourceRef: null
        }
      ],
      diagnosisTree: {
        startLabel: 'MCV > 100 + Hypersegmented PMN → ส่ง B12 / Folate',
        branches: [
          { cond: 'B12 ต่ำ / MMA ↑ + Hcy ↑ · มี neuro (ชา, proprioception เสีย)', dx: 'Vitamin B12 deficiency', sub: 'Pernicious anemia (anti-IF) · Vegan · Gastrectomy · Metformin' },
          { cond: 'Folate ต่ำ · MMA ปกติ + Hcy ↑ · ไม่มี neuro', dx: 'Folate deficiency', sub: 'Alcohol · ตั้งครรภ์ · ยา MTX, phenytoin' },
          { cond: 'MCV > 100 แต่ไม่มี hyperseg · B12/folate ปกติ', dx: 'Non-megaloblastic macrocytosis', sub: 'Alcohol · Liver · Hypothyroid · Reticulocytosis' }
        ]
      }
    },
    {
      id: 'heme-hemolytic', artKey: 'hemolysis', group: 'H1', code: 'H1.3', idNum: 'NLE-HEME-003',
      title: 'Hemolytic Anemia (AIHA / G6PD)', thTitle: 'โลหิตจางจากเม็ดเลือดแดงแตก',
      chapterId: null, box: null, systemLabel: 'Hematology · H1 Hemolysis',
      accent: '#d97706', glowColor: '#a78bfa', activeOrgans: ['spleen'], symptomTags: ['pallor'],
      searchTerms: 'hemolytic hemolysis aiha g6pd coombs dat reticulocyte rpi ldh indirect bilirubin haptoglobin 25 spherocyte bite heinz splenomegaly',
      portrait: { cues: ['หน้าซีด', 'ตาขาวเหลืองชัด (Scleral icterus)'] },
      fullBody: {
        habitus: 'PALE-YELLOW · SPLENOMEGALY',
        cues: ['ผิวอมเหลืองซีด', 'ม้ามโต (ท้องซ้ายบน)', 'ปัสสาวะสีโค้ก (Intravascular hemolysis)']
      },
      labs: [
        { name: 'Reticulocyte count / RPI', role: 'initial', note: 'RPI > 2 = ไขกระดูกตอบสนอง' },
        { name: 'LDH ↑ · Indirect bilirubin ↑ · Haptoglobin ↓', role: 'initial', note: 'Hemolysis panel' },
        { name: 'PBS', role: 'initial', note: 'Spherocyte · Bite/Heinz · Schistocyte' },
        { name: 'Direct Coombs (DAT)', role: 'confirm', note: '+ = Immune (AIHA)' },
        { name: 'G6PD assay', role: 'confirm', note: 'ตรวจซ้ำหลังหาย 2–3 เดือน (retic ทำให้ผลปกติลวง)' }
      ],
      cutpoints: [
        {
          id: 'heme-rpi', label: 'Reticulocyte production index (RPI)', displayValue: '> 2 (ตอบสนองดี)',
          zones: [{ type: 'warn', pct: 40, text: '< 2 ไขกระดูกไม่ตอบสนอง' }, { type: 'abnormal', pct: 60, text: '> 2 Hemolysis / เสียเลือด' }],
          markerPct: 40, markerText: '2',
          note: 'RPI = Retic% × (Hct/45) ÷ maturation factor · Retic > 2% ร่วมกับ anemia', sourceRef: null
        },
        {
          id: 'heme-hapto', label: 'Serum haptoglobin', displayValue: '< 25 mg/dL',
          zones: [{ type: 'abnormal', pct: 30, text: '< 25 Hemolysis' }, { type: 'normal', pct: 70, text: '30–200' }],
          markerPct: 30, markerText: '25',
          note: 'Haptoglobin จับ free Hb → ต่ำสุดใน intravascular · LDH ↑ + Indirect bili ↑ ประกอบ', sourceRef: null
        }
      ],
      diagnosisTree: {
        startLabel: 'Anemia + Retic ↑ + LDH ↑ + Haptoglobin ↓ → ทำ DAT',
        branches: [
          { cond: 'DAT + · Spherocytes', dx: 'Autoimmune hemolytic anemia', sub: 'Warm IgG (SLE, CLL) → steroid · Cold IgM (Mycoplasma, EBV)' },
          { cond: 'DAT − · Bite / Heinz bodies · หลังยา/ถั่วปากอ้า/ติดเชื้อ', dx: 'G6PD deficiency', sub: 'X-linked · เลี่ยง primaquine, dapsone, sulfa' },
          { cond: 'DAT − · Schistocytes · Plt ต่ำ', dx: 'MAHA (TTP / HUS / DIC)', sub: 'TTP → plasma exchange ด่วน' },
          { cond: 'DAT − · Spherocytes · ประวัติครอบครัว', dx: 'Hereditary spherocytosis', sub: 'EMA binding test · MCHC สูง' }
        ]
      }
    },
    {
      id: 'heme-itp', artKey: 'itp', group: 'H1', code: 'H1.4', idNum: 'NLE-HEME-004',
      title: 'Thrombocytopenia / Bleeding (ITP vs DIC)', thTitle: 'เกล็ดเลือดต่ำ เลือดออกง่าย',
      chapterId: 'b4', box: 17, systemLabel: 'Hematology · H1 Bleeding',
      accent: '#be123c', glowColor: '#a78bfa', activeOrgans: ['spleen'], symptomTags: ['bleeding'],
      searchTerms: 'itp dic platelet 100000 20000 30000 petechiae purpura ecchymosis pt aptt fibrinogen d-dimer isth ttp',
      portrait: { cues: ['หน้าซีด สีหน้ากังวล', 'เลือดกำเดา + เลือดออกตามไรฟัน', 'Petechiae ที่แก้ม/คาง'] },
      fullBody: {
        habitus: 'NORMAL HABITUS · NO SPLENOMEGALY',
        cues: ['Petechiae หน้าแข้งทั้งสองข้าง', 'Ecchymoses ต้นแขน/ต้นขา', 'ม้ามขนาดปกติ (ถ้าโต → คิดโรคอื่น)']
      },
      labs: [
        { name: 'CBC + Peripheral smear', role: 'initial', note: 'Plt ต่ำเดี่ยว ๆ · ตัด pseudothrombocytopenia' },
        { name: 'PT / aPTT', role: 'initial', note: 'ITP ปกติ · DIC ยาว' },
        { name: 'Fibrinogen · D-dimer', role: 'confirm', note: 'ISTH overt DIC score' },
        { name: 'HIV · HCV · H. pylori', role: 'confirm', note: 'หา secondary ITP' }
      ],
      cutpoints: [
        {
          id: 'heme-itp-plt', label: 'Platelet count (ITP)', displayValue: '< 100,000 /µL',
          zones: [{ type: 'abnormal', pct: 22, text: '< 20–30k (รักษา)' }, { type: 'warn', pct: 38, text: '30k–100k' }, { type: 'normal', pct: 40, text: '150k–450k' }],
          markerPct: 60, markerText: '100k',
          note: 'นิยาม ITP: Plt < 100,000 · เริ่มรักษา (steroid/IVIG) เมื่อ < 20,000–30,000 หรือมีเลือดออก', sourceRef: null
        },
        {
          id: 'heme-dic-isth', label: 'ISTH Overt DIC score', displayValue: '≥ 5 คะแนน',
          zones: [{ type: 'normal', pct: 62, text: '< 5 (non-overt)' }, { type: 'abnormal', pct: 38, text: '≥ 5 (Overt DIC)' }],
          markerPct: 62, markerText: '5',
          note: 'Plt + D-dimer + PT ที่ยาวขึ้น + Fibrinogen < 100 mg/dL', sourceRef: null
        },
        {
          id: 'heme-purpura-size', label: 'ขนาดจุดเลือดออกบนผิว', displayValue: 'Petechiae < 3 mm',
          zones: [{ type: 'warn', pct: 30, text: '< 3 mm petechiae' }, { type: 'warn', pct: 35, text: '3–10 mm purpura' }, { type: 'abnormal', pct: 35, text: '> 1 cm ecchymosis' }],
          markerPct: 30, markerText: '3 mm',
          note: 'Petechiae/เลือดออกเยื่อบุ = ปัญหาเกล็ดเลือด · ข้อ/กล้ามเนื้อ = ปัญหา coagulation factor',
          sourceRef: { ch: 'b4', matchName: 'Purpura ขนาด' }
        }
      ],
      diagnosisTree: {
        startLabel: 'Plt ต่ำ + เลือดออกผิว/เยื่อบุ → ดู PT/aPTT',
        branches: [
          { cond: 'PT/aPTT ปกติ · Plt ต่ำอย่างเดียว · smear ปกติ', dx: 'ITP', sub: 'Diagnosis of exclusion' },
          { cond: 'PT/aPTT ยาว · Fibrinogen ต่ำ · D-dimer สูง + sepsis', dx: 'DIC', sub: 'รักษาโรคต้นเหตุ' },
          { cond: 'Schistocytes + ไข้ + ไต + neuro · PT ปกติ', dx: 'TTP', sub: 'ADAMTS13 ต่ำ → plasma exchange' }
        ]
      }
    },
    {
      id: 'heme-leukemia-fn', artKey: 'leukemia', group: 'H1', code: 'H1.5', idNum: 'NLE-HEME-005',
      title: 'Acute Leukemia / Febrile Neutropenia', thTitle: 'มะเร็งเม็ดเลือดขาวเฉียบพลัน / ไข้ช่วงเม็ดเลือดขาวต่ำ',
      chapterId: null, box: null, systemLabel: 'Hematology · H1 Leukemia & FN',
      accent: '#7c3aed', glowColor: '#a78bfa', activeOrgans: ['liver', 'spleen'], symptomTags: ['pallor', 'fever', 'bleeding'],
      searchTerms: 'acute leukemia aml all apl blast 20 auer rod febrile neutropenia anc 500 1000 38.3 38.0 mascc 21 cefepime gingival hyperplasia',
      portrait: { cues: ['ซีดจัด + แก้มแดงไข้สูง', 'เหงือกบวมแดงเลือดซึม (AML M4/M5)', 'แผลร้อนใน/ฝ้าขาวในปาก'] },
      fullBody: {
        habitus: 'PALE · HEPATOSPLENOMEGALY',
        cues: ['จ้ำเลือด + petechiae แขนขา', 'ตับม้ามโต (Leukemic infiltration)']
      },
      labs: [
        { name: 'CBC + PBS', role: 'initial', note: 'Blasts · Pancytopenia · ANC' },
        { name: 'Hemoculture × 2 (ก่อน ATB)', role: 'initial', note: 'FN: ให้ ATB ภายใน 1 ชม.' },
        { name: 'Bone marrow + Flow cytometry', role: 'confirm', note: 'MPO/Auer rod = AML · TdT = ALL' },
        { name: 'Cytogenetics · Coag (DIC ใน APL)', role: 'confirm', note: 't(15;17) PML-RARA' }
      ],
      cutpoints: [
        {
          id: 'heme-blast', label: 'Blasts ในเลือด/ไขกระดูก', displayValue: '≥ 20% = Acute leukemia',
          zones: [{ type: 'normal', pct: 25, text: '< 5%' }, { type: 'warn', pct: 35, text: '5–19% (MDS)' }, { type: 'abnormal', pct: 40, text: '≥ 20% Acute leukemia' }],
          markerPct: 60, markerText: '20%',
          note: 'ยกเว้น AML ที่มี t(15;17), t(8;21), inv(16) วินิจฉัยได้แม้ blasts < 20%', sourceRef: null
        },
        {
          id: 'heme-anc', label: 'ANC (Neutropenia)', displayValue: '< 500 /µL (หรือคาดว่าจะ < 500 ใน 48 ชม.)',
          zones: [{ type: 'abnormal', pct: 25, text: '< 500 Severe' }, { type: 'warn', pct: 30, text: '500–1,500' }, { type: 'normal', pct: 45, text: '> 1,500' }],
          markerPct: 25, markerText: '500',
          note: 'ANC < 100 = profound · ANC < 1,000 ที่คาดว่าจะลด ก็นับเป็น FN', sourceRef: null
        },
        {
          id: 'heme-fn-temp', label: 'ไข้ใน Febrile neutropenia', displayValue: '≥ 38.3°C ครั้งเดียว · ≥ 38.0°C นาน ≥ 1 ชม.',
          zones: [{ type: 'normal', pct: 45, text: '< 38.0' }, { type: 'warn', pct: 25, text: '38.0–38.2 (≥ 1 ชม.)' }, { type: 'abnormal', pct: 30, text: '≥ 38.3' }],
          markerPct: 70, markerText: '38.3',
          note: 'Oral temp · ห้ามวัดทางทวารหนักในผู้ป่วย neutropenia', sourceRef: null
        },
        {
          id: 'heme-mascc', label: 'MASCC risk index', displayValue: '≥ 21 = Low risk',
          zones: [{ type: 'abnormal', pct: 40, text: '< 21 High risk → IV admit' }, { type: 'normal', pct: 60, text: '≥ 21 Low risk → oral ได้' }],
          markerPct: 40, markerText: '21',
          note: 'Low risk: Ciprofloxacin + Amoxicillin-clavulanate (OPD ได้ถ้าติดตามใกล้ชิด)', sourceRef: null
        }
      ],
      diagnosisTree: {
        startLabel: 'Pancytopenia / Blasts ในเลือด หรือ ไข้ + ANC < 500',
        branches: [
          { cond: 'Blasts ≥ 20% · MPO + / Auer rods', dx: 'AML', sub: 'Gum hypertrophy (M4/M5) · ผู้ใหญ่' },
          { cond: 'Promyelocytes + DIC เลือดออก · t(15;17)', dx: 'APL (AML M3)', sub: 'ให้ ATRA ทันทีที่สงสัย' },
          { cond: 'Blasts ≥ 20% · TdT + · เด็ก · ปวดกระดูก', dx: 'ALL', sub: 'Mediastinal mass (T-ALL) · CNS prophylaxis' },
          { cond: 'ไข้ + ANC < 500 หลังเคมีบำบัด', dx: 'Febrile neutropenia', sub: 'Hemoculture → Cefepime / Pip-tazo ภายใน 1 ชม.' }
        ]
      }
    },

    /* ===== ID1: Infectious Disease ===== */
    {
      id: 'id-sepsis', artKey: 'sepsis', group: 'ID1', code: 'ID1.1', idNum: 'NLE-ID-001',
      title: 'Sepsis & Septic Shock', thTitle: 'ภาวะติดเชื้อในกระแสเลือด / ช็อกจากการติดเชื้อ',
      chapterId: 'b7', box: 31, systemLabel: 'Infectious Disease · ID1 Sepsis',
      accent: '#dc2626', glowColor: '#38bdf8', activeOrgans: ['lungs', 'kidneys'], symptomTags: ['fever'],
      searchTerms: 'sepsis septic shock sofa 2 qsofa 22 100 lactate 2 4 map 65 hemoculture 1 hour bundle 30 ml/kg norepinephrine mottled',
      portrait: { cues: ['หน้าแดงไข้สูง / ซีดเหงื่อซึม', 'สับสน อ่อนแรง', 'ริมฝีปากแห้ง'] },
      fullBody: {
        habitus: 'TOXIC · HYPOPERFUSION',
        cues: ['ลายผิวม่วงคล้ำที่เข่า/ขา (Mottled skin)', 'ปลายมือเขียวคล้ำ (Peripheral cyanosis)', 'ปอด + ไต เรืองแสง (Organ dysfunction)']
      },
      labs: [
        { name: 'Lactate', role: 'initial', note: 'วัดซ้ำถ้า > 2' },
        { name: 'Hemoculture × 2 (ก่อน ATB)', role: 'initial', note: 'ไม่ให้เลื่อน ATB เกิน 1 ชม.' },
        { name: 'SOFA labs: PaO2/FiO2 · Plt · Bili · Cr · GCS · MAP', role: 'confirm', note: 'ΔSOFA ≥ 2 = organ dysfunction' }
      ],
      cutpoints: [
        {
          id: 'id-sofa', label: 'SOFA score (Sepsis-3)', displayValue: 'เพิ่ม ≥ 2 คะแนน',
          zones: [{ type: 'normal', pct: 40, text: 'Δ < 2' }, { type: 'abnormal', pct: 60, text: 'Δ ≥ 2 = Sepsis' }],
          markerPct: 40, markerText: '2',
          note: 'qSOFA ≥ 2 (RR ≥ 22, สับสน, SBP ≤ 100) เป็นแค่ red flag ไม่ใช่เกณฑ์วินิจฉัย · SSC 2021 ไม่แนะนำใช้ qSOFA เดี่ยว ๆ คัดกรอง', sourceRef: null
        },
        {
          id: 'id-lactate', label: 'Serum lactate', displayValue: '> 2 mmol/L · ≥ 4 ให้ IV fluid 30 mL/kg',
          zones: [{ type: 'normal', pct: 35, text: '< 2' }, { type: 'warn', pct: 30, text: '2–4' }, { type: 'abnormal', pct: 35, text: '≥ 4' }],
          markerPct: 35, markerText: '2',
          note: 'Septic shock = ต้องใช้ vasopressor ให้ MAP ≥ 65 + lactate > 2 แม้ให้น้ำพอแล้ว', sourceRef: null
        },
        {
          id: 'id-map', label: 'Mean arterial pressure เป้าหมาย', displayValue: '≥ 65 mmHg',
          zones: [{ type: 'abnormal', pct: 40, text: '< 65 → Norepinephrine' }, { type: 'normal', pct: 60, text: '≥ 65' }],
          markerPct: 40, markerText: '65',
          note: 'MAP = DBP + (SBP − DBP)/3 · Norepinephrine เป็นตัวแรก', sourceRef: { ch: 'b7', matchName: 'Mean arterial pressure' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b7', flowId: 'shock' },
        startLabel: 'สงสัยติดเชื้อ → ประเมิน SOFA + Lactate + MAP',
        branches: [
          { cond: 'ติดเชื้อ + ΔSOFA ≥ 2', dx: 'Sepsis', sub: 'Hour-1 bundle: lactate · H/C · ATB · fluid' },
          { cond: 'ต้องใช้ vasopressor ให้ MAP ≥ 65 + Lactate > 2 หลังให้น้ำพอ', dx: 'Septic shock', sub: 'Norepinephrine · ± hydrocortisone ถ้ายังช็อก' },
          { cond: 'ติดเชื้อ · ΔSOFA < 2', dx: 'Infection (no sepsis)', sub: 'ติดตามซ้ำ · qSOFA บวก = เฝ้าระวังใกล้ชิด' }
        ]
      }
    },
    {
      id: 'id-dengue', artKey: 'dengue', group: 'ID1', code: 'ID1.2', idNum: 'NLE-ID-002',
      title: 'Dengue Fever / DHF / DSS', thTitle: 'ไข้เดงกี / ไข้เลือดออก / ช็อก',
      chapterId: 'b4', box: 29, systemLabel: 'Infectious Disease · ID1 Arbovirus',
      accent: '#e11d48', glowColor: '#f59e0b', activeOrgans: ['liver'], symptomTags: ['fever', 'rash', 'bleeding'],
      searchTerms: 'dengue dhf dss ns1 igm tourniquet platelet 100000 hct 20 pulse pressure 20 wbc 5000 warning sign white islands sea of red plasma leakage',
      portrait: { cues: ['หน้าแดงก่ำ (Facial flushing)', 'ตาแดง', 'เลือดซึมไรฟันเล็กน้อย'] },
      fullBody: {
        habitus: 'FLUSHED · CONVALESCENT RASH',
        cues: ['ผื่นแดงปื้นมีจุดขาว ("White islands in a sea of red")', 'Tourniquet test บวก (petechiae ใต้ cuff)', 'ตับโตกดเจ็บ']
      },
      labs: [
        { name: 'NS1 Ag (วัน 1–5) / IgM (หลังวัน 5)', role: 'initial', note: 'ถ้าลบแต่สงสัย → multiplex RT-PCR' },
        { name: 'CBC serial: WBC · Plt · Hct', role: 'initial', note: 'ดูทุกวันช่วง critical phase' },
        { name: 'Tourniquet test', role: 'initial', note: '≥ 10 จุด/ตร.นิ้ว = บวก' },
        { name: 'Warning signs · Pulse pressure', role: 'confirm', note: 'ปวดท้อง อาเจียนมาก เลือดออก ซึม ตับโต' }
      ],
      cutpoints: [
        {
          id: 'id-dengue-plt', label: 'Platelet (DHF)', displayValue: '≤ 100,000 /µL',
          zones: [{ type: 'abnormal', pct: 40, text: '≤ 100k' }, { type: 'warn', pct: 20, text: '100–150k' }, { type: 'normal', pct: 40, text: '> 150k' }],
          markerPct: 40, markerText: '100k',
          note: 'WBC ≤ 5,000 มาก่อน · Plt ลดเร็ว + Hct ขึ้น = เข้าสู่ critical phase', sourceRef: null
        },
        {
          id: 'id-dengue-hct', label: 'Hct เพิ่มจาก baseline (Plasma leakage)', displayValue: '≥ 20%',
          zones: [{ type: 'normal', pct: 55, text: '< 20%' }, { type: 'abnormal', pct: 45, text: '≥ 20% = รั่ว' }],
          markerPct: 55, markerText: '20%',
          note: 'หรือมี pleural effusion / ascites / albumin ต่ำ', sourceRef: null
        },
        {
          id: 'id-dengue-pp', label: 'Pulse pressure (DSS)', displayValue: '≤ 20 mmHg',
          zones: [{ type: 'abnormal', pct: 35, text: '≤ 20 Shock' }, { type: 'normal', pct: 65, text: '> 20' }],
          markerPct: 35, markerText: '20',
          note: 'Narrow PP มาก่อน hypotension · ให้ crystalloid 10 mL/kg/hr แล้วปรับตาม Hct', sourceRef: null
        }
      ],
      diagnosisTree: {
        startLabel: 'ไข้สูงลอย 2–7 วัน + NS1/IgM + → ดู Plt · Hct · PP',
        branches: [
          { cond: 'WBC ≤ 5,000 · Tourniquet + · ไม่มีรั่ว', dx: 'Dengue fever (DF)', sub: 'Paracetamol · ห้าม NSAIDs/aspirin' },
          { cond: 'Plt ≤ 100k + Hct ↑ ≥ 20% / effusion', dx: 'DHF (plasma leakage)', sub: 'Critical phase ช่วงไข้ลง 24–48 ชม.' },
          { cond: 'PP ≤ 20 / hypotension / มือเท้าเย็น', dx: 'Dengue shock syndrome', sub: 'Crystalloid 10 mL/kg/hr · ซีดลง Hct ตก → ให้เลือด' }
        ]
      }
    },
    {
      id: 'id-tb', artKey: 'tb', group: 'ID1', code: 'ID1.3', idNum: 'NLE-ID-003',
      title: 'Tuberculosis (Pulmonary & Disseminated)', thTitle: 'วัณโรคปอดและวัณโรคแพร่กระจาย',
      chapterId: 'b6', box: 28, systemLabel: 'Infectious Disease · ID1 TB',
      accent: '#0ea5e9', glowColor: '#38bdf8', activeOrgans: ['lungs'], symptomTags: ['fever'],
      searchTerms: 'tuberculosis tb afb xpert genexpert mtb rif cavity upper lobe tst igra 5 10 15 mm scrofula erythema nodosum 2hrze ltbi',
      portrait: { cues: ['หน้าซูบผอมซีด', 'ต่อมน้ำเหลืองคอโต (Scrofula)'] },
      fullBody: {
        habitus: 'CACHECTIC · WEIGHT LOSS',
        cues: ['ผอมแห้งมาก', 'ปอดกลีบบนมีโพรง (Upper lobe cavity)', 'ตุ่มแดงนูนเจ็บที่หน้าแข้ง (Erythema nodosum)']
      },
      labs: [
        { name: 'Xpert MTB/RIF (sputum)', role: 'initial', note: 'ได้ทั้งเชื้อ + rifampicin resistance' },
        { name: 'CXR', role: 'initial', note: 'Upper lobe infiltrate / cavity' },
        { name: 'Sputum AFB · Culture', role: 'confirm', note: 'Culture = gold standard (หลายสัปดาห์)' },
        { name: 'TST / IGRA', role: 'confirm', note: 'ใช้หา latent TB ไม่ใช่ active TB' }
      ],
      cutpoints: [
        {
          id: 'id-tst', label: 'Tuberculin skin test (Induration)', displayValue: '≥ 5 / ≥ 10 / ≥ 15 mm ตามกลุ่มเสี่ยง',
          zones: [{ type: 'normal', pct: 25, text: '< 5' }, { type: 'warn', pct: 25, text: '≥ 5 HIV/contact/IS' }, { type: 'warn', pct: 25, text: '≥ 10 เสี่ยงปานกลาง' }, { type: 'abnormal', pct: 25, text: '≥ 15 ทุกคน' }],
          markerPct: 25, markerText: '5 · 10 · 15',
          note: '≥ 5: HIV, ใกล้ชิดผู้ป่วย, steroid/transplant, CXR fibrotic · ≥ 10: บุคลากรการแพทย์, IVDU, DM/CKD, เด็ก < 4 ปี · ≥ 15: ไม่มีความเสี่ยง', sourceRef: null
        },
        {
          id: 'id-tb-contact', label: 'ผู้สัมผัสเด็ก → TB preventive therapy', displayValue: 'อายุ < 5 ปี ให้แม้ผลแรกลบ',
          zones: [{ type: 'abnormal', pct: 40, text: '< 5 ปี ให้ TPT เลย' }, { type: 'normal', pct: 60, text: '≥ 5 ปี ตามผล TST/IGRA' }],
          markerPct: 40, markerText: '5 ปี',
          note: 'ตัด active TB ก่อนเสมอ (อาการ + CXR)', sourceRef: { ch: 'b6', matchName: 'TB contact' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b6', flowId: 'tb' },
        startLabel: 'ไอ > 2 สัปดาห์ ไข้ต่ำ ๆ เหงื่อกลางคืน น้ำหนักลด → Xpert MTB/RIF',
        branches: [
          { cond: 'Xpert + · Rif sensitive', dx: 'Active pulmonary TB', sub: '2HRZE / 4HR' },
          { cond: 'Xpert + · Rif resistant', dx: 'RR / MDR-TB', sub: 'ส่ง culture + DST · สูตรยาดื้อยา' },
          { cond: 'Xpert − แต่ยังสงสัย', dx: 'ส่ง Culture', sub: 'Gold standard · พิจารณา empirical' },
          { cond: 'ไม่มีอาการ · CXR ปกติ · TST/IGRA +', dx: 'Latent TB (LTBI)', sub: 'TPT: 3HP / 6H' }
        ]
      }
    },
    {
      id: 'id-hiv', artKey: 'hiv', group: 'ID1', code: 'ID1.4', idNum: 'NLE-ID-004',
      title: 'HIV / AIDS & Opportunistic Infections', thTitle: 'เอชไอวี / เอดส์ และโรคติดเชื้อฉวยโอกาส',
      chapterId: 'b6', box: 29, systemLabel: 'Infectious Disease · ID1 HIV',
      accent: '#9333ea', glowColor: '#38bdf8', activeOrgans: ['lungs'], symptomTags: ['fever', 'rash'],
      searchTerms: 'hiv aids anti-hiv 4th generation viral load cd4 200 100 50 pcp toxoplasma cryptococcus mac cmv oral candidiasis kaposi ppe tmp-smx art',
      portrait: { cues: ['หน้าผอม', 'ฝ้าขาวหนาที่ลิ้น/กระพุ้งแก้ม (Oral candidiasis)', 'ตุ่มม่วงแดงบนหน้า (Kaposi / PPE)'] },
      fullBody: {
        habitus: 'WASTING · THIN',
        cues: ['ตุ่มคันนูนแดงดำตามแขนขา (PPE)', 'ปอดเรืองแสง (PCP)']
      },
      labs: [
        { name: 'Anti-HIV (4th gen Ag/Ab)', role: 'initial', note: 'ไทย: ยืนยันด้วย 3 วิธีต่างหลักการ' },
        { name: 'HIV RNA (Viral load)', role: 'initial', note: 'ช่วง window / acute HIV' },
        { name: 'CD4 count', role: 'confirm', note: 'กำหนด OI prophylaxis' },
        { name: 'Serum CrAg · Toxo IgG · CMV', role: 'confirm', note: 'คัดกรองตาม CD4' }
      ],
      cutpoints: [
        {
          id: 'id-cd4', label: 'CD4 count กับ OI', displayValue: '< 200 PCP · < 100 Toxo/Crypto · < 50 MAC/CMV',
          zones: [{ type: 'abnormal', pct: 15, text: '< 50' }, { type: 'abnormal', pct: 13, text: '< 100' }, { type: 'warn', pct: 17, text: '< 200' }, { type: 'normal', pct: 55, text: '≥ 200' }],
          markerPct: 45, markerText: '200',
          note: '< 200: TMP-SMX (PCP) · < 100 + Toxo IgG +: TMP-SMX ครอบคลุม, CrAg screening · < 50: CMV retinitis, MAC',
          sourceRef: { ch: 'b6', matchName: 'PCP · ให้ TMP-SMX' }
        }
      ],
      diagnosisTree: {
        startLabel: 'Anti-HIV + → Viral load + CD4 → เริ่ม ART ทุกคน',
        branches: [
          { cond: 'Anti-HIV ยืนยัน + (3 วิธี)', dx: 'HIV infection', sub: 'เริ่ม ART เร็ว ไม่ต้องรอ CD4' },
          { cond: 'CD4 < 200 · ไอแห้ง เหนื่อยเวลาออกแรง · LDH ↑', dx: 'PCP', sub: 'TMP-SMX + steroid ถ้า PaO2 < 70' },
          { cond: 'CD4 < 100 · ปวดหัว ไข้ · CrAg +', dx: 'Cryptococcal meningitis', sub: 'Ampho B + flucytosine · ชะลอ ART 4–6 wk' },
          { cond: 'CD4 < 100 · ring-enhancing lesions', dx: 'Cerebral toxoplasmosis', sub: 'Pyrimethamine + sulfadiazine' }
        ]
      }
    },
    {
      id: 'id-tropical', artKey: 'tropical', group: 'ID1', code: 'ID1.5', idNum: 'NLE-ID-005',
      title: 'Tropical Febrile Illness (Scrub / Lepto / Malaria)', thTitle: 'ไข้เขตร้อน: สครับไทฟัส / เลปโตฯ / มาลาเรีย',
      chapterId: null, box: null, systemLabel: 'Infectious Disease · ID1 Tropical fever',
      accent: '#16a34a', glowColor: '#f87171', activeOrgans: ['kidneys', 'liver'], symptomTags: ['fever'],
      searchTerms: 'scrub typhus eschar leptospirosis weil conjunctival suffusion calf tenderness mat 1:400 malaria thick thin film falciparum vivax artesunate doxycycline',
      portrait: { cues: ['ตาแดงไม่มีขี้ตา (Conjunctival suffusion · Lepto)', 'ตาเหลือง (Weil)', 'แผลสะเก็ดดำบุหรี่จี้ที่คอ (Eschar · Scrub)'] },
      fullBody: {
        habitus: 'JAUNDICED · FEBRILE',
        cues: ['ผิวเหลือง (Lepto / Malaria)', 'Eschar ที่รักแร้/ขาหนีบ', 'กดเจ็บน่อง (Calf tenderness · Lepto)', 'ไต + ตับ เรืองแสง (Weil disease)']
      },
      labs: [
        { name: 'Thick & thin blood film', role: 'initial', note: 'Thick = หาเชื้อ · Thin = species + %parasitemia' },
        { name: 'CBC · LFT · Cr · UA', role: 'initial', note: 'Plt ต่ำ · AKI · Bili ↑' },
        { name: 'Scrub: หา eschar · IgM', role: 'confirm', note: 'Eschar = clue สำคัญสุด' },
        { name: 'Lepto: MAT · PCR', role: 'confirm', note: 'PCR ดีช่วงสัปดาห์แรก' }
      ],
      cutpoints: [
        {
          id: 'id-malaria-para', label: 'P. falciparum parasitemia (Severe)', displayValue: '> 10% (WHO) · > 2% ระวัง',
          zones: [{ type: 'normal', pct: 35, text: '< 2%' }, { type: 'warn', pct: 30, text: '2–10%' }, { type: 'abnormal', pct: 35, text: '> 10% Severe' }],
          markerPct: 65, markerText: '10%',
          note: 'Severe malaria (สับสน ชัก AKI ARDS Hb < 7) → IV Artesunate · P. vivax ให้ primaquine (ตรวจ G6PD ก่อน)', sourceRef: null
        },
        {
          id: 'id-lepto-mat', label: 'Leptospirosis MAT titer', displayValue: '≥ 1:400 (หรือ 4-fold rise)',
          zones: [{ type: 'normal', pct: 50, text: '< 1:400' }, { type: 'abnormal', pct: 50, text: '≥ 1:400' }],
          markerPct: 50, markerText: '1:400',
          note: 'Antibody ขึ้นหลังวัน 5–7 · ไม่ต้องรอผลก่อนให้ยา', sourceRef: null
        }
      ],
      diagnosisTree: {
        startLabel: 'ไข้เฉียบพลัน + ประวัติเข้าป่า/ลุยน้ำ/ทำนา → หา clue เดียว',
        branches: [
          { cond: 'Eschar (สะเก็ดดำบุหรี่จี้) · ต่อมน้ำเหลืองโต', dx: 'Scrub typhus', sub: 'Doxycycline (ไข้ลงใน 24–48 ชม.)' },
          { cond: 'Conjunctival suffusion · กดเจ็บน่อง · ตาเหลือง + AKI', dx: 'Leptospirosis (Weil)', sub: 'Penicillin G / Ceftriaxone · mild: Doxycycline' },
          { cond: 'ไข้หนาวสั่นเป็นรอบ · เข้าป่าชายแดน · film +', dx: 'Malaria', sub: 'Falciparum severe → IV Artesunate' },
          { cond: 'ยังแยกไม่ได้ · film −', dx: 'Undifferentiated fever', sub: 'Doxycycline คลุม Scrub + Lepto' }
        ]
      }
    }
  ];

  (window.DOCTOR_MODE_PARTS = window.DOCTOR_MODE_PARTS || []).push({
    system: { id: 'heme-id', label: 'Heme & ID' },
    groupLabel: 'กลุ่มย่อย Heme & ID:',
    groups: [
      { id: 'all', label: 'ทุกกลุ่ม Heme/ID' },
      { id: 'H1', label: 'H1 โลหิตจาง/เลือดออก/มะเร็งเลือด' },
      { id: 'ID1', label: 'ID1 ติดเชื้อ/ไข้' }
    ],
    symptoms: [
      { id: 'pallor', label: 'ซีด/ตาเหลือง' },
      { id: 'bleeding', label: 'เลือดออก/จ้ำ' },
      { id: 'fever', label: 'ไข้' }
    ],
    cards: CARDS.map(c => Object.assign({ systemId: 'heme-id' }, c))
  });
})();
