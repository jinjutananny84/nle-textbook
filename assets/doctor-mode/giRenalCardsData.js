/* Doctor Mode — Part 4: GI, Hepatobiliary & Renal (G1.1–G1.6, K1.1–K1.5 — 11 Patient Cards).
   GI/Hep cards link to B8 (data/b8-numbers.json, data/b8-flows.json);
   Renal cards link to B9 (data/b9-numbers.json, data/b9-flows.json).
   Registers itself through window.DOCTOR_MODE_PARTS (shared plumbing for Parts 2–5). */
(function () {
  'use strict';

  const CARDS = [
    /* ===== G1: GI & Hepatobiliary ===== */
    {
      id: 'gi-ugib', artKey: 'ugib', group: 'G1', code: 'G1.1', idNum: 'NLE-B8-016',
      title: 'Upper GI Bleeding (Variceal vs Non-variceal)', thTitle: 'เลือดออกทางเดินอาหารส่วนบน',
      chapterId: 'b8', box: 16, systemLabel: 'B8 ทางเดินอาหาร · G1 GI Bleeding',
      accent: '#dc2626', glowColor: '#f87171', activeOrgans: ['stomach'], symptomTags: ['bleeding', 'pallor'],
      searchTerms: 'ugib upper gi bleeding variceal non-variceal hematemesis melena hb 7 transfusion bun/cr 20 30 glasgow blatchford rockall egd 12 24 hr octreotide terlipressin ppi',
      portrait: { cues: ['ใบหน้าซีดมาก (Severe pallor)', 'ริมฝีปากแห้ง', 'สีหน้าหน้ามืดวิงเวียน'] },
      fullBody: {
        habitus: 'SEVERE PALLOR · HEMODYNAMIC RISK',
        cues: ['ผิวซีดทั้งตัว', 'จุดเส้นเลือดฝอยแดงรูปแมงมุม (Spider nevi) หากเป็น Variceal', 'หลอดอาหาร/กระเพาะอาหารเรืองแสงแดง']
      },
      labs: [
        { name: 'CBC (Hb/Hct · Plt) + Type & Crossmatch', role: 'initial', note: 'ดูระดับซีดและเตรียมเลือด · ระยะเฉียบพลัน Hb อาจยังไม่ตกทันที' },
        { name: 'BUN / Cr ratio · Coagulogram · LFT', role: 'initial', note: 'BUN/Cr > 20–30 ชี้ Upper GI bleed · LFT/INR ประเมินตับแข็ง' },
        { name: 'Glasgow-Blatchford / Rockall Score', role: 'initial', note: 'GBS = 0 พิจารณากลับบ้านได้ · ประเมินความเสี่ยง rebleeding' },
        { name: 'EGD ภายใน < 12–24 ชม.', role: 'confirm', note: 'Variceal (< 12 ชม. → EVL) · Non-variceal (< 24 ชม. → Forrest classification)' }
      ],
      cutpoints: [
        {
          id: 'gi-ugib-hb', label: 'เกณฑ์ให้เลือด (Restrictive Transfusion)', displayValue: 'Hb < 7 g/dL (เป้า 7–9)',
          zones: [{ type: 'abnormal', pct: 35, text: '< 7 → ให้ PRC' }, { type: 'warn', pct: 25, text: '7–8 (ACS/ช็อก)' }, { type: 'normal', pct: 40, text: '> 8 ไม่ต้องให้เพิ่ม' }],
          markerPct: 35, markerText: 'Hb 7',
          note: 'Variceal ห้ามเติมเลือดเกินเป้า (Hb > 9) เพราะเพิ่ม portal pressure ทำให้เลือดออกซ้ำ', sourceRef: null
        },
        {
          id: 'gi-ugib-buncr', label: 'BUN / Cr ratio (ชี้ตำแหน่งเลือดออก)', displayValue: '> 20–30 = Upper GI bleed',
          zones: [{ type: 'normal', pct: 45, text: '< 20 (Lower / ปกติ)' }, { type: 'abnormal', pct: 55, text: '> 20–30 Upper GI' }],
          markerPct: 45, markerText: '20–30',
          note: 'เลือดถูกย่อยและดูดซึมโปรตีนในลำไส้เล็ก + prerenal hypoperfusion ทำให้ BUN สูงเด่น', sourceRef: null
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b8', flowId: 'gib' },
        altFlowRef: { ch: 'b8', flowId: 'varix' },
        startLabel: 'อาเจียนเป็นเลือด (Hematemesis) / ถ่ายดำ (Melena) → ABC & Resuscitate ก่อน',
        branches: [
          { cond: 'มี Stigmata ตับแข็ง / ดื่มเหล้า / เกล็ดเลือดต่ำ', dx: 'Suspected Variceal Bleeding', sub: 'IV Octreotide/Terlipressin + IV Ceftriaxone + EGD < 12 ชม. (EVL)' },
          { cond: 'กิน NSAID / H. pylori / ปวดลิ้นปี่ (ไม่มีโรคตับ)', dx: 'Non-variceal (PUD / Mallory-Weiss)', sub: 'IV PPI bolus + drip + EGD < 24 ชม.' },
          { cond: 'ถ่ายเลือดสด + ช็อกรุนแรง', dx: 'Brisk UGIB vs Lower GIB', sub: 'Stabilize → EGD ตัด UGIB ก่อนทำ colonoscopy / CTA' }
        ]
      }
    },
    {
      id: 'gi-cirrhosis', artKey: 'cirrhosis', group: 'G1', code: 'G1.2', idNum: 'NLE-B8-029',
      title: 'Cirrhosis, Ascites & SBP', thTitle: 'ตับแข็ง ท้องมาน และการติดเชื้อในช่องท้อง',
      chapterId: 'b8', box: 29, systemLabel: 'B8 ทางเดินอาหาร · G1 Portal HT',
      accent: '#d97706', glowColor: '#fbbf24', activeOrgans: ['liver'], symptomTags: ['pallor', 'edema'],
      searchTerms: 'cirrhosis ascites sbp portal hypertension jaundice spider angioma caput medusae palmar erythema saag 1.1 pmn 250 child-pugh meld paracentesis cefotaxime albumin',
      portrait: { cues: ['ตาขาวเหลืองเด่น (Jaundice)', 'แก้มด้านข้างบวม (Parotid enlargement)', 'จุดแดง Spider angioma ที่แก้ม/คอ'] },
      fullBody: {
        habitus: 'MARKED ASCITES · WASTED LIMBS',
        cues: ['ท้องโตป่องมาก + Caput medusae', 'ฝ่ามือแดง (Palmar erythema)', 'แขนขาลีบผอม + ตับแข็งหดเล็กเรืองแสง']
      },
      labs: [
        { name: 'LFT · Albumin · INR · CBC (Plt)', role: 'initial', note: 'คำนวณ Child-Pugh (A/B/C) และ MELD score' },
        { name: 'Diagnostic Paracentesis: Cell count & diff', role: 'confirm', note: 'ดู PMN ≥ 250 = SBP (เจาะทุกรายที่ admit / ไข้ / ปวดท้อง / HE)' },
        { name: 'Ascitic Albumin & Total Protein (SAAG)', role: 'confirm', note: 'SAAG = Serum Alb − Ascitic Alb แยก Portal HT' },
        { name: 'Ascitic fluid Gram stain & Culture (ขวด H/C)', role: 'confirm', note: 'เชื้อพบบ่อย: E. coli, Klebsiella' }
      ],
      cutpoints: [
        {
          id: 'gi-saag', label: 'SAAG (Serum − Ascites Albumin Gradient)', displayValue: '≥ 1.1 g/dL = Portal HT',
          zones: [{ type: 'normal', pct: 45, text: '< 1.1 (TB / CA / Nephrotic)' }, { type: 'abnormal', pct: 55, text: '≥ 1.1 Portal HT' }],
          markerPct: 45, markerText: '1.1',
          note: 'SAAG ≥ 1.1 + Protein < 2.5 = Cirrhosis · ≥ 2.5 = Cardiac/Budd-Chiari', sourceRef: { ch: 'b8', matchName: 'SAAG บอก' }
        },
        {
          id: 'gi-sbp-pmn', label: 'Ascitic PMN (วินิจฉัย SBP)', displayValue: '≥ 250 cells/mm³',
          zones: [{ type: 'normal', pct: 50, text: '< 250 (No SBP)' }, { type: 'abnormal', pct: 50, text: '≥ 250 = SBP' }],
          markerPct: 50, markerText: '250',
          note: 'รักษาทันที: IV Cefotaxime/Ceftriaxone + IV Albumin (1.5 g/kg D1, 1 g/kg D3) กัน HRS', sourceRef: { ch: 'b8', matchName: 'SBP: ascitic PMN' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b8', flowId: 'saag' },
        startLabel: 'ผู้ป่วยท้องมาน (Ascites) → เจาะน้ำในช่องท้อง (Paracentesis)',
        branches: [
          { cond: 'SAAG ≥ 1.1 + Ascitic protein < 2.5 g/dL', dx: 'Cirrhosis (Portal HT)', sub: 'จำกัดเค็ม + Spironolactone:Furosemide (100:40)' },
          { cond: 'SAAG ≥ 1.1 + Ascitic protein ≥ 2.5 g/dL', dx: 'Cardiac ascites / Budd-Chiari', sub: 'ดู JVP สูง · Echo / Doppler hepatic vein' },
          { cond: 'SAAG < 1.1 g/dL', dx: 'Peritoneal carcinomatosis / TB / Nephrotic', sub: 'ส่ง cytology · ADA · AFB / Urine protein' },
          { cond: 'PMN ≥ 250 cells/mm³ (ไม่ว่าจะ culture ขึ้นไหม)', dx: 'Spontaneous Bacterial Peritonitis (SBP)', sub: 'IV 3rd-gen Cephalosporin + Albumin ทันที' }
        ]
      }
    },
    {
      id: 'gi-hepatitis', artKey: 'hepatitis', group: 'G1', code: 'G1.3', idNum: 'NLE-B8-027',
      title: 'Acute Hepatitis & Obstructive Jaundice', thTitle: 'ตับอักเสบเฉียบพลันและดีซ่านอุดกั้น',
      chapterId: 'b8', box: 27, systemLabel: 'B8 ทางเดินอาหาร · G1 LFT & Jaundice',
      accent: '#ca8a04', glowColor: '#facc15', activeOrgans: ['liver'], symptomTags: ['pallor', 'abdpain'],
      searchTerms: 'hepatitis obstructive jaundice deep jaundice pruritus r-factor 5 2 ast alt ratio 2 alcoholic alp ggt direct bilirubin viral panel hbsag anti-hav ultrasound',
      portrait: { cues: ['ตาขาวและผิวหน้าเหลืองเข้ม (Deep jaundice)', 'รอยเกาแดงเล็กๆ ที่ลำคอจากอาการคัน'] },
      fullBody: {
        habitus: 'DEEP JAUNDICE · RUQ DISCOMFORT',
        cues: ['ผิวเหลืองทั่วตัว + รอยเกาตามแขนขา', 'มือแตะชายโครงขวา (RUQ discomfort)', 'ตับโต + ถุงน้ำดีเรืองแสง']
      },
      labs: [
        { name: 'LFT (AST · ALT · ALP · GGT · TB/DB)', role: 'initial', note: 'คำนวณ R-factor = (ALT/ULN) ÷ (ALP/ULN) แยก pattern' },
        { name: 'Viral Hepatitis Panel (Anti-HAV IgM · HBsAg · Anti-HBc IgM · Anti-HCV)', role: 'confirm', note: 'คัดกรองไวรัสตับอักเสบเมื่อเป็น Hepatocellular' },
        { name: 'Ultrasound Upper Abdomen', role: 'confirm', note: 'ตรวจแรกเมื่อเป็น Cholestatic → ดูท่อน้ำดีขยาย (CBD dilation) / นิ่ว' },
        { name: 'Acetaminophen level / INR', role: 'initial', note: 'AST/ALT > 1,000 + INR สูง/ซึม = Acute liver failure' }
      ],
      cutpoints: [
        {
          id: 'gi-rfactor', label: 'R-factor = (ALT/ULN) ÷ (ALP/ULN)', displayValue: '≥ 5 Hepatocellular · ≤ 2 Cholestatic',
          zones: [{ type: 'abnormal', pct: 35, text: '≤ 2 Cholestatic' }, { type: 'warn', pct: 30, text: '2–5 Mixed' }, { type: 'abnormal', pct: 35, text: '≥ 5 Hepatocellular' }],
          markerPct: 65, markerText: '2 / 5',
          note: 'Cholestatic (ALP + GGT สูง) → ทำ US ดูท่อน้ำดี · Hepatocellular → หาไวรัส/ยา/แอลกอฮอล์/ขาดเลือด', sourceRef: null
        },
        {
          id: 'gi-astalt', label: 'AST : ALT ratio & ระดับเอนไซม์', displayValue: 'AST:ALT > 2 (Alcoholic) · > 1,000 (Ischemic/Toxic/Viral)',
          zones: [{ type: 'normal', pct: 40, text: '< 1 (Viral / NAFLD)' }, { type: 'warn', pct: 25, text: '1–2' }, { type: 'abnormal', pct: 35, text: '> 2 Alcoholic' }],
          markerPct: 65, markerText: '> 2',
          note: 'Alcoholic hepatitis มัก AST < 300–500 และขาด Vit B6 · Ischemic/Para มัก AST/ALT > 1,000', sourceRef: { ch: 'b8', matchName: 'Alcoholic liver AST:ALT' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b8', flowId: 'lft' },
        altFlowRef: { ch: 'b8', flowId: 'jaundice' },
        startLabel: 'ตาเหลืองตัวเหลือง + LFT ผิดปกติ → ดู Direct Bilirubin และ R-factor',
        branches: [
          { cond: 'Indirect Bilirubin เด่น (> 80%) · LFT ปกติ', dx: 'Pre-hepatic (Hemolysis / Gilbert)', sub: 'ตรวจ CBC, Retic, LDH, Haptoglobin' },
          { cond: 'R-factor ≥ 5 (AST/ALT สูงเด่น > 1,000)', dx: 'Acute Hepatocellular Injury', sub: 'Acute viral · Paracetamol · Ischemic hepatitis' },
          { cond: 'AST:ALT > 2 (AST < 300) + ดื่มสุรา', dx: 'Alcoholic Hepatitis', sub: 'ประเมิน Maddrey DF ≥ 32 → Prednisolone' },
          { cond: 'R-factor ≤ 2 (ALP/GGT + DB สูงเด่น)', dx: 'Cholestatic / Obstructive Jaundice', sub: 'US ท้อง → ท่อน้ำดีขยาย = นิ่ว CBD / CA head of pancreas' }
        ]
      }
    },
    {
      id: 'gi-pancreatitis', artKey: 'pancreatitis', group: 'G1', code: 'G1.4', idNum: 'NLE-B8-015',
      title: 'Acute Pancreatitis', thTitle: 'ตับอ่อนอักเสบเฉียบพลัน',
      chapterId: 'b8', box: 15, systemLabel: 'B8 ทางเดินอาหาร · G1 Pancreas',
      accent: '#ea580c', glowColor: '#fb923c', activeOrgans: ['pancreas'], symptomTags: ['abdpain'],
      searchTerms: 'acute pancreatitis amylase lipase 3x uln atlanta 2/3 bisap ranson cullen grey-turner triglyceride 1000 calcium gallstone alcohol',
      portrait: { cues: ['ใบหน้าเหงื่อซึมเจ็บปวดรุนแรง', 'ตาขาวเหลืองอ่อน'] },
      fullBody: {
        habitus: 'EPIGASTRIC GUARDING · HEMORRHAGIC SIGNS',
        cues: ['มือกุมลิ้นปี่ (ปวดทะลุหลัง)', 'รอยช้ำม่วงคล้ำรอบสะดือ (Cullen) และสีข้าง (Grey-Turner)', 'ตับอ่อนเรืองแสงส้ม']
      },
      labs: [
        { name: 'Serum Lipase / Amylase', role: 'confirm', note: '≥ 3× ULN (Lipase จำเพาะกว่าและอยู่นานกว่า)' },
        { name: 'CBC · BUN · Cr · LFT · Ca²⁺ · Triglyceride', role: 'initial', note: 'หาสาเหตุ (นิ่ว/TG > 1,000) และประเมิน BISAP / Ranson' },
        { name: 'US Upper Abdomen', role: 'initial', note: 'หานิ่วถุงน้ำดี (Gallstone) เป็นสาเหตุอันดับ 1' },
        { name: 'CT Abdomen with contrast (ถ้าจำเป็น)', role: 'confirm', note: 'ทำเมื่อวินิจฉัยไม่ชัด หรือประเมิน necrosis หลัง 48–72 ชม.' }
      ],
      cutpoints: [
        {
          id: 'gi-panc-enz', label: 'เกณฑ์ Atlanta (2 ใน 3 ข้อ) · Amylase / Lipase', displayValue: '≥ 3× ULN',
          zones: [{ type: 'normal', pct: 45, text: '< 3× ULN' }, { type: 'abnormal', pct: 55, text: '≥ 3× ULN (เข้าเกณฑ์)' }],
          markerPct: 45, markerText: '3× ULN',
          note: 'Atlanta 2/3: ① ปวดลิ้นปี่ทะลุหลัง ② Lipase/Amylase ≥ 3× ULN ③ ภาพรังสีเข้าได้', sourceRef: { ch: 'b8', matchName: 'Acute pancreatitis: amylase/lipase' }
        },
        {
          id: 'gi-panc-tg', label: 'Hypertriglyceridemia & BISAP Risk', displayValue: 'TG > 1,000 mg/dL · BISAP ≥ 3 (รุนแรง)',
          zones: [{ type: 'normal', pct: 40, text: 'BISAP 0–2 (Mild)' }, { type: 'abnormal', pct: 60, text: 'BISAP ≥ 3 / BUN > 25' }],
          markerPct: 40, markerText: 'BUN 25 / TG 1000',
          note: 'BISAP: BUN > 25 · Impaired mental · SIRS · Age > 60 · Pleural effusion · Ca²⁺ ต่ำบอก fat necrosis', sourceRef: { ch: 'b8', matchName: 'TG ที่ทำให้เกิด pancreatitis' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b8', flowId: 'pancreatitis' },
        startLabel: 'ปวดลิ้นปี่รุนแรงทะลุหลัง คลื่นไส้อาเจียน → เข้าเกณฑ์ 2/3 Atlanta?',
        branches: [
          { cond: 'ALT สูง / US เจอนิ่วถุงน้ำดี', dx: 'Gallstone Pancreatitis', sub: 'IV LRS + แก้ปวด + ERCP ถ้ามี cholangitis/CBD อุดกั้น → Cholecystectomy' },
          { cond: 'ดื่มสุราเรื้อรัง / TG > 1,000 / ยา / Ca สูง', dx: 'Alcohol / HTG / Metabolic Pancreatitis', sub: 'IV fluid + งดน้ำงดอาหารช่วงแรกแล้วเริ่มกินเร็ว · HTG ให้ IV insulin' },
          { cond: 'Cullen / Grey-Turner sign · BISAP ≥ 3 · Organ failure > 48 ชม.', dx: 'Severe / Hemorrhagic Pancreatitis', sub: 'ดูแลใน ICU · เฝ้าระวัง infected necrosis' }
        ]
      }
    },
    {
      id: 'gi-appendicitis', artKey: 'appendicitis', group: 'G1', code: 'G1.5', idNum: 'NLE-B8-026',
      title: 'Acute Appendicitis & Acute Cholecystitis', thTitle: 'ไส้ติ่งอักเสบเฉียบพลันและถุงน้ำดีอักเสบเฉียบพลัน',
      chapterId: 'b8', box: 26, systemLabel: 'B8 ทางเดินอาหาร · G1 Acute Abdomen',
      accent: '#e11d48', glowColor: '#fb7185', activeOrgans: ['appendix', 'gallbladder'], symptomTags: ['abdpain', 'fever'],
      searchTerms: 'appendicitis cholecystitis mcburney rlq murphy ruq alvarado 4 5 6 7 tokyo guidelines wbc 10000 ultrasound ct abdomen',
      portrait: { cues: ['แก้มแดงไข้ (Febrile flushed face)', 'สีหน้าเจ็บปวดบิดเบี้ยว'] },
      fullBody: {
        habitus: 'FOCAL GUARDING · RLQ / RUQ',
        cues: ['มือกุมท้องขวาล่าง (RLQ — McBurney’s point)', 'จุดเรืองแสง RLQ (ไส้ติ่ง) และ RUQ (ถุงน้ำดี — Murphy’s sign)']
      },
      labs: [
        { name: 'CBC (WBC + PMN shift) · UA · UPT (หญิงวัยเจริญพันธุ์)', role: 'initial', note: 'WBC > 10,000–12,000 · UPT ตัด ectopic pregnancy ทุกครั้ง' },
        { name: 'Alvarado Score (MANTRELS)', role: 'initial', note: '≤ 4 โอกาสน้อย · 5–6 ส่งภาพรังสี · ≥ 7 ผ่าตัด/ศัลยแพทย์' },
        { name: 'LFT · Amylase/Lipase (เมื่อปวด RUQ)', role: 'initial', note: 'แยก Acute cholecystitis vs Ascending cholangitis' },
        { name: 'US Abdomen / CT Abdomen', role: 'confirm', note: 'US ดูถุงน้ำดีผนังหนา > 4 mm + pericholecystic fluid · CT แม่นยำสุดในไส้ติ่งผู้ใหญ่' }
      ],
      cutpoints: [
        {
          id: 'gi-alvarado', label: 'Alvarado Score (Appendicitis)', displayValue: '≤ 4 ต่ำ · 5–6 กลาง · ≥ 7 สูง',
          zones: [{ type: 'normal', pct: 35, text: '≤ 4 Low' }, { type: 'warn', pct: 30, text: '5–6 US/CT' }, { type: 'abnormal', pct: 35, text: '≥ 7 High → OR' }],
          markerPct: 65, markerText: '7',
          note: 'MANTRELS: Migration, Anorexia, Nausea, Tenderness RLQ (2), Rebound, Elevation temp, Leukocytosis >10k (2), Shift left', sourceRef: null
        },
        {
          id: 'gi-tokyo', label: 'Tokyo Guidelines (Acute Cholecystitis)', displayValue: 'A (Local) + B (Systemic) + C (Imaging)',
          zones: [{ type: 'normal', pct: 33, text: 'A: Murphy / RUQ' }, { type: 'warn', pct: 33, text: 'B: ไข้ / WBC / CRP' }, { type: 'abnormal', pct: 34, text: 'C: US ผนังหนา/นิ่ว' }],
          markerPct: 66, markerText: 'A+B+C',
          note: 'A+B = Suspected · A+B+C = Definite · US: GB wall > 4 mm, sonographic Murphy’s sign, pericholecystic fluid', sourceRef: null
        }
      ],
      diagnosisTree: {
        startLabel: 'ปวดท้องเฉียบพลัน + ไข้ + WBC > 10,000–12,000 → ดูตำแหน่งกดเจ็บ',
        branches: [
          { cond: 'ปวดย้ายจากสะดือมา RLQ · McBurney + · Alvarado ≥ 7', dx: 'Acute Appendicitis', sub: 'NPO + IV fluid + ATB → Appendectomy (เด็ก/หญิงตั้งครรภ์ใช้ US ก่อน)' },
          { cond: 'ปวด RUQ หลังอาหารมัน · Murphy’s sign + · ไข้ · TB ปกติ/ขึ้นน้อย', dx: 'Acute Cholecystitis', sub: 'NPO + IV ATB → Early laparoscopic cholecystectomy' },
          { cond: 'ปวด RUQ + ไข้สูงหนาวสั่น + ตาเหลือง (Charcot triad)', dx: 'Acute Ascending Cholangitis', sub: 'IV ATB + Urgent ERCP biliary drainage' }
        ]
      }
    },
    {
      id: 'gi-ibd', artKey: 'ibd', group: 'G1', code: 'G1.6', idNum: 'NLE-B8-022',
      title: 'Inflammatory Bowel Disease (UC vs Crohn’s)', thTitle: 'ลำไส้อักเสบเรื้อรัง (UC และ Crohn’s)',
      chapterId: 'b8', box: 22, systemLabel: 'B8 ทางเดินอาหาร · G1 Chronic Diarrhea',
      accent: '#be123c', glowColor: '#fb7185', activeOrgans: ['bowel'], symptomTags: ['abdpain', 'pallor', 'rash'],
      searchTerms: 'ibd ulcerative colitis crohn aphthous ulcer erythema nodosum pyoderma gangrenosum fecal calprotectin crp esr colonoscopy skip lesion continuous cobblestone crypt abscess',
      portrait: { cues: ['ใบหน้าซีดอ่อนเพลีย', 'แผลร้อนในสีขาวขอบแดงในปาก (Aphthous ulcers)'] },
      fullBody: {
        habitus: 'THIN · EXTRAINTESTINAL SIGNS',
        cues: ['รูปร่างผอมน้ำหนักลด', 'หน้าแข้งมีตุ่มนูนแดงเจ็บ (Erythema nodosum) + แผลขอบม่วงลึก (Pyoderma gangrenosum)', 'ลำไส้เรืองแสงแดง']
      },
      labs: [
        { name: 'Fecal Calprotectin · CRP · ESR', role: 'initial', note: 'แยก Inflammatory (IBD) ออกจาก Functional (IBS)' },
        { name: 'CBC · Ferritin · Albumin', role: 'initial', note: 'ประเมินภาวะโลหิตจางและขาดสารอาหาร' },
        { name: 'Stool exam · Culture · C. difficile toxin', role: 'initial', note: 'ต้องตัดการติดเชื้อออกก่อนเสมอ (โดยเฉพาะก่อนให้สเตียรอยด์)' },
        { name: 'Colonoscopy + Biopsy', role: 'confirm', note: 'Gold standard แยก UC vs Crohn’s' }
      ],
      cutpoints: [
        {
          id: 'gi-calpro', label: 'Fecal Calprotectin (คัดกรอง IBD vs IBS)', displayValue: '< 50 ปกติ · > 200–250 µg/g บ่งชี้ IBD',
          zones: [{ type: 'normal', pct: 35, text: '< 50 (IBS)' }, { type: 'warn', pct: 25, text: '50–200 (ก้ำกึ่ง)' }, { type: 'abnormal', pct: 40, text: '> 200–250 IBD' }],
          markerPct: 60, markerText: '200–250',
          note: 'Calprotectin สูงมาก + ถ่ายมูกเลือดเรื้อรัง > 4 สัปดาห์ → ส่ง Colonoscopy', sourceRef: null
        },
        {
          id: 'gi-ibd-scope', label: 'Colonoscopy & Biopsy (UC vs Crohn’s)', displayValue: 'Continuous mucosa (UC) vs Skip transmural (Crohn’s)',
          zones: [{ type: 'abnormal', pct: 50, text: 'UC: Rectum ต่อเนื่อง + Crypt abscess' }, { type: 'warn', pct: 50, text: 'Crohn’s: Skip + Granuloma + Fistula' }],
          markerPct: 50, markerText: 'UC | CD',
          note: 'UC สัมพันธ์กับ PSC, p-ANCA+, toxic megacolon · Crohn’s สัมพันธ์กับ ASCA+, terminal ileum (ขาด B12/นิ่วถุงน้ำดี)', sourceRef: null
        }
      ],
      diagnosisTree: {
        startLabel: 'ท้องเสียเรื้อรัง (> 4 สัปดาห์) ± ถ่ายมูกเลือด ± น้ำหนักลด → ตัดเชื้อในอุจจาระก่อน',
        branches: [
          { cond: 'Rectal involvement ต่อเนื่อง · ชั้น mucosa · ถ่ายเป็นเลือดเด่น', dx: 'Ulcerative Colitis (UC)', sub: '5-ASA (Mesalamine) · Flare: Steroid · เสี่ยง CA colon (ส่องกล้องหลัง 8 ปี)' },
          { cond: 'Skip lesions (ปากถึงทวาร) · Transmural · Non-caseating granuloma · Fistula', dx: 'Crohn’s Disease', sub: 'Steroid / Immunomodulator / Anti-TNF · ระวัง stricture & abscess' },
          { cond: 'Fecal calprotectin < 50 · ไม่มี alarm features · ปวดท้องดีขึ้นหลังถ่าย', dx: 'Irritable Bowel Syndrome (IBS)', sub: 'ปรับอาหาร (Low FODMAP) + รักษาตามอาการ' }
        ]
      }
    },

    /* ===== K1: Renal & Electrolytes ===== */
    {
      id: 'ren-aki', artKey: 'aki', group: 'K1', code: 'K1.1', idNum: 'NLE-B9-020',
      title: 'Acute Kidney Injury (Prerenal / Intrinsic / Postrenal)', thTitle: 'ไตวายเฉียบพลัน',
      chapterId: 'b9', box: 20, systemLabel: 'B9 ไตและทางเดินปัสสาวะ · K1 AKI',
      accent: '#ea580c', glowColor: '#fb923c', activeOrgans: ['kidneys'], symptomTags: ['edema'],
      searchTerms: 'aki acute kidney injury kdigo cr 0.3 48 hr 1.5x urine 0.5 ml/kg/hr 6 hr fena 1 2 bun/cr 20 prerenal atn muddy brown cast ain eosinophil postrenal',
      portrait: { cues: ['เปลือกตาบวมเล็กน้อย (Fluid overload)', 'หรือริมฝีปากแห้งผาก (Dehydration)', 'สีหน้าอ่อนเพลีย'] },
      fullBody: {
        habitus: 'VARIABLE VOLUME STATUS',
        cues: ['ขาบวมเล็กน้อยหรือรูปร่างปกติตามชนิด AKI', 'ไตทั้ง 2 ข้างเรืองแสงส้ม']
      },
      labs: [
        { name: 'Serum Cr · BUN · Electrolytes (K⁺, HCO₃⁻)', role: 'initial', note: 'ดู Cr ขึ้นเทียบ baseline + ระวัง HyperK / Acidosis' },
        { name: 'UA + Urine microscopy (Casts)', role: 'confirm', note: 'Hyaline = Prerenal · Muddy brown = ATN · WBC cast = AIN · RBC cast = GN' },
        { name: 'Urine Na · Urine Cr → คำนวณ FENa', role: 'confirm', note: 'FENa < 1% (Prerenal) vs > 2% (ATN) · ถ้าได้ยาขับปัสสาวะใช้ FEUrea < 35%' },
        { name: 'US KUB / Bladder scan', role: 'initial', note: 'ตัด Postrenal obstruction (Hydronephrosis / ปัสสาวะค้าง)' }
      ],
      cutpoints: [
        {
          id: 'ren-kdigo', label: 'KDIGO AKI Definition', displayValue: 'Cr ↑ ≥ 0.3 (48 ชม.) / ≥ 1.5× (7 วัน) / UO < 0.5 mL/kg/hr ≥ 6 ชม.',
          zones: [{ type: 'normal', pct: 35, text: 'Stage 1: 1.5–1.9×' }, { type: 'warn', pct: 30, text: 'Stage 2: 2–2.9×' }, { type: 'abnormal', pct: 35, text: 'Stage 3: ≥ 3× / Cr ≥ 4' }],
          markerPct: 35, markerText: '0.3 / 1.5×',
          note: 'ข้อบ่งชี้ฟอกไตฉุกเฉิน (AEIOU): Acidosis, Electrolyte (HyperK), Intoxication, Overload, Uremia', sourceRef: null
        },
        {
          id: 'ren-fena', label: 'FENa & BUN/Cr ratio (แยก Prerenal vs ATN)', displayValue: 'FENa < 1% (Prerenal) vs > 2% (ATN)',
          zones: [{ type: 'warn', pct: 38, text: '< 1% Prerenal (BUN/Cr > 20)' }, { type: 'normal', pct: 22, text: '1–2%' }, { type: 'abnormal', pct: 40, text: '> 2% Intrinsic ATN' }],
          markerPct: 38, markerText: '1% / 2%',
          note: 'Prerenal: UNa < 20, SG > 1.020 · ATN: UNa > 40, SG ≈ 1.010 + muddy brown granular casts', sourceRef: { ch: 'b9', matchName: 'FENa prerenal / ATN' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b9', flowId: 'aki' },
        startLabel: 'Cr สูงขึ้นเฉียบพลัน / ปัสสาวะออกน้อย → ตัด Postrenal ก่อนเสมอ',
        branches: [
          { cond: 'Bladder scan ค้าง / US พบ Hydronephrosis', dx: 'Postrenal AKI', sub: 'ใส่สายสวนปัสสาวะ (Foley) / ระบายอุดกั้นทันที' },
          { cond: 'ขาดน้ำ/ช็อก · FENa < 1% · UNa < 20 · BUN/Cr > 20', dx: 'Prerenal AKI', sub: 'ให้สารน้ำทดแทน + หยุด NSAID/ACEI/ARB ชั่วคราว' },
          { cond: 'FENa > 2% · Muddy brown cast (หลังช็อก/ยาพิษไต)', dx: 'Intrinsic: Acute Tubular Necrosis (ATN)', sub: 'Supportive + หลีกเลี่ยง nephrotoxin + ติดตาม AEIOU' },
          { cond: 'ผื่น + ไข้ + Eosinophil ในเลือด/ปัสสาวะ หลังเริ่มยา 1–2 สัปดาห์', dx: 'Acute Interstitial Nephritis (AIN)', sub: 'หยุดยาต้นเหตุ (NSAID/Beta-lactam/PPI/Rifampin)' }
        ]
      }
    },
    {
      id: 'ren-ckd', artKey: 'ckd', group: 'K1', code: 'K1.2', idNum: 'NLE-B9-022',
      title: 'Chronic Kidney Disease (CKD) & Uremia', thTitle: 'โรคไตเรื้อรังและภาวะยูรีเมีย',
      chapterId: 'b9', box: 22, systemLabel: 'B9 ไตและทางเดินปัสสาวะ · K1 CKD',
      accent: '#7c3aed', glowColor: '#a78bfa', activeOrgans: ['kidneys'], symptomTags: ['edema', 'pallor'],
      searchTerms: 'ckd chronic kidney disease uremia egfr g1 g2 g3a g3b g4 g5 90 60 45 30 15 uacr 30 300 sallow skin pruritus anemia epo pth phosphate calcium',
      portrait: { cues: ['ผิวหน้าซีดอมเหลืองคล้ำ (Sallow uremic skin)', 'ใบหน้าบวมฉุอ่อนเพลีย'] },
      fullBody: {
        habitus: 'UREMIC SALLOW · BILATERAL EDEMA',
        cues: ['ขาทั้งสองข้างบวม (Bilateral edema)', 'รอยเกาตามแขนขา (Uremic pruritus)', 'ไตสองข้างขนาดเล็กฝ่อเรืองแสงม่วง']
      },
      labs: [
        { name: 'eGFR + UACR (คงอยู่นาน > 3 เดือน)', role: 'confirm', note: 'จัดระยะ G1–G5 และ A1–A3' },
        { name: 'Electrolytes (K⁺, HCO₃⁻) · CBC', role: 'initial', note: 'ดู HyperK (มักเกิดเมื่อ GFR < 20), Met. acidosis, Normocytic anemia' },
        { name: 'Ca²⁺ · PO₄³⁻ · intact PTH · Vit D', role: 'initial', note: 'CKD-MBD: PO₄ สูง → Ca ต่ำ → Secondary hyperparathyroidism' },
        { name: 'US KUB', role: 'confirm', note: 'ไตฝ่อเล็ก (< 9 cm) + increased echogenicity (ยกเว้น DM/ADPKD/Amyloid)' }
      ],
      cutpoints: [
        {
          id: 'ren-egfr', label: 'CKD eGFR Staging (mL/min/1.73m² · > 3 เดือน)', displayValue: 'G1 ≥90 · G2 60 · G3a 45 · G3b 30 · G4 15 · G5 <15',
          zones: [{ type: 'normal', pct: 30, text: 'G1–2 ≥60' }, { type: 'warn', pct: 35, text: 'G3a–3b (30–59)' }, { type: 'abnormal', pct: 35, text: 'G4–5 (<30 / <15)' }],
          markerPct: 65, markerText: '60 / 30 / 15',
          note: 'G5 (< 15) = Kidney failure → เตรียม RRT (HD/PD/KT) · ACEI/ARB ยอมให้ Cr ขึ้นได้ ≤ 30%', sourceRef: { ch: 'b9', matchName: 'CKD stage' }
        },
        {
          id: 'ren-uacr', label: 'Albuminuria Category (UACR mg/g)', displayValue: 'A1 < 30 · A2 30–300 · A3 > 300',
          zones: [{ type: 'normal', pct: 35, text: 'A1 < 30' }, { type: 'warn', pct: 30, text: 'A2 30–300' }, { type: 'abnormal', pct: 35, text: 'A3 > 300' }],
          markerPct: 35, markerText: '30 / 300',
          note: 'A2–A3 → ได้ประโยชน์ชัดเจนจาก ACEI/ARB + SGLT2i เพื่อชะลอไตเสื่อม', sourceRef: { ch: 'b9', matchName: 'Albuminuria A1 / A2 / A3' }
        }
      ],
      diagnosisTree: {
        startLabel: 'eGFR < 60 หรือมีไตเสียหาย (Albuminuria/US ผิดปกติ) นาน > 3 เดือน',
        branches: [
          { cond: 'G1–G4 ยังไม่มีอาการยูรีเมีย', dx: 'CKD ชะลอไตเสื่อม & แก้ภาวะแทรกซ้อน', sub: 'คุม BP/น้ำตาล · ACEI/ARB + SGLT2i · แก้ซีด (เหล็กก่อน EPO) · Phosphate binder' },
          { cond: 'G5 + Pericarditis / Encephalopathy / เลือดออก / น้ำท่วมปอด / HyperK ดื้อยา', dx: 'Uremic Emergency (Indication for Dialysis)', sub: 'ฟอกไตฉุกเฉิน (Hemodialysis) ทันที' },
          { cond: 'ไตขนาดโตแม้ eGFR ต่ำ', dx: 'คิดถึง DM · ADPKD · Amyloid · HIVAN', sub: 'ตรวจ US ดูถุงน้ำ / น้ำตาล / SPEP' }
        ]
      }
    },
    {
      id: 'ren-nephrotic', artKey: 'nephrotic', group: 'K1', code: 'K1.3', idNum: 'NLE-B9-018',
      title: 'Nephrotic Syndrome', thTitle: 'กลุ่มอาการเนโฟรติก (โปรตีนรั่วในปัสสาวะมาก)',
      chapterId: 'b9', box: 18, systemLabel: 'B9 ไตและทางเดินปัสสาวะ · K1 Glomerular',
      accent: '#0284c7', glowColor: '#38bdf8', activeOrgans: ['kidneys'], symptomTags: ['edema', 'pallor'],
      searchTerms: 'nephrotic syndrome anasarca periorbital edema proteinuria 3.5 upcr albumin 3.0 hyperlipidemia oval fat bodies fatty cast mcd fsgs membranous diabetic nephropathy',
      portrait: { cues: ['เปลือกตาและใบหน้าบวมเป่งมาก (Marked periorbital edema)', 'ผิวซีด'] },
      fullBody: {
        habitus: 'ANASARCA · SEVERE GENERALIZED EDEMA',
        cues: ['บวมทั้งตัวชัดเจน (Anasarca)', 'ท้องบวม + ขาและข้อเท้าบวมเป่งกดบุ๋มมาก', 'ไตเรืองแสงทอง']
      },
      labs: [
        { name: '24-hr Urine Protein หรือ Spot UPCR', role: 'confirm', note: '> 3.5 g/day (เด็ก > 40 mg/m²/hr หรือ UPCR > 2)' },
        { name: 'Serum Albumin + Lipid Profile', role: 'confirm', note: 'Albumin < 3.0 g/dL + Cholesterol/TG สูงเด่น' },
        { name: 'UA + Microscopy', role: 'initial', note: 'Protein 3+–4+ · Oval fat bodies / Fatty casts (Maltese cross)' },
        { name: 'Secondary workup (FBS/HbA1c · ANA · HBV/HCV · HIV · PLA2R)', role: 'confirm', note: 'หาสาเหตุทุติยภูมิ · ผู้ใหญ่มักต้องทำ Kidney biopsy' }
      ],
      cutpoints: [
        {
          id: 'ren-neph-prot', label: 'Nephrotic-range Proteinuria', displayValue: '> 3.5 g/day (หรือ UPCR > 3.5)',
          zones: [{ type: 'normal', pct: 35, text: '< 0.15 ปกติ' }, { type: 'warn', pct: 30, text: '0.15–3.5 Subnephrotic' }, { type: 'abnormal', pct: 35, text: '> 3.5 Nephrotic' }],
          markerPct: 65, markerText: '3.5 g/d',
          note: 'ร่วมกับ Hypoalbuminemia (< 3.0 g/dL) + Edema + Hyperlipidemia ± Lipiduria', sourceRef: { ch: 'b9', matchName: 'Proteinuria ระดับ nephrotic' }
        },
        {
          id: 'ren-neph-alb', label: 'Serum Albumin & ภาวะแทรกซ้อนลิ่มเลือด', displayValue: 'Albumin < 3.0 g/dL (เสี่ยง DVT/RVT เมื่อ < 2.0–2.5)',
          zones: [{ type: 'abnormal', pct: 45, text: '< 2.5 เสี่ยงลิ่มเลือดสูง' }, { type: 'warn', pct: 20, text: '2.5–3.0' }, { type: 'normal', pct: 35, text: '> 3.5 ปกติ' }],
          markerPct: 45, markerText: '2.5 / 3.0',
          note: 'เสีย Antithrombin III → เสี่ยง Renal vein thrombosis (เฉพาะ Membranous) · เสีย IgG → ติดเชื้อ Pneumococcus (SBP)', sourceRef: null
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b9', flowId: 'gn' },
        startLabel: 'บวมทั้งตัว + ปัสสาวะเป็นฟอง + Protein > 3.5 g/day → แยกอายุและสาเหตุ',
        branches: [
          { cond: 'เด็ก (2–10 ปี) · EM: Podocyte effacement · ตอบสเตียรอยด์ดีมาก', dx: 'Minimal Change Disease (MCD)', sub: 'ลองให้ Prednisolone ก่อนไม่ต้องรีบ biopsy' },
          { cond: 'ผู้ใหญ่ / อ้วน / HIV · Segmental sclerosis', dx: 'FSGS', sub: 'มักดื้อสเตียรอยด์กว่า MCD · ACEI/ARB + Statin' },
          { cond: 'ผู้ใหญ่ · Anti-PLA2R+ / HBV / มะเร็ง · Spike & dome', dx: 'Membranous Nephropathy', sub: 'เสี่ยง Renal vein thrombosis สูงสุด' },
          { cond: 'เบาหวานมานาน + เบาหวานขึ้นตา · Kimmelstiel-Wilson', dx: 'Diabetic Nephropathy', sub: 'สาเหตุทุติยภูมิพบบ่อยสุด · คุมน้ำตาล + ACEI/ARB + SGLT2i' }
        ]
      }
    },
    {
      id: 'ren-agn', artKey: 'agn', group: 'K1', code: 'K1.4', idNum: 'NLE-B9-017',
      title: 'Acute Glomerulonephritis (Nephritic / PSGN)', thTitle: 'ไตอักเสบเฉียบพลัน (กลุ่มอาการเนฟริติก)',
      chapterId: 'b9', box: 17, systemLabel: 'B9 ไตและทางเดินปัสสาวะ · K1 Glomerular',
      accent: '#be123c', glowColor: '#fb7185', activeOrgans: ['kidneys'], symptomTags: ['edema', 'rash'],
      searchTerms: 'agn acute glomerulonephritis nephritic psgn post-streptococcal impetigo hematuria coca-cola dysmorphic rbc cast c3 low aso anti-dnase b iga nephropathy rpgn',
      portrait: { cues: ['เปลือกตาบวมปานกลาง', 'แก้มแดงตึงจากความดันสูง (Hypertension)'] },
      fullBody: {
        habitus: 'MILD EDEMA · POST-IMPETIGO CRUSTS',
        cues: ['ข้อเท้าบวมเล็กน้อย', 'หน้าแข้งมีสะเก็ดแผลพุพองเดิมใกล้หาย (Post-impetigo PSGN)', 'ไตเรืองแสงแดง + ปัสสาวะสีน้ำล้างเนื้อ']
      },
      labs: [
        { name: 'UA + Microscopy', role: 'confirm', note: 'Dysmorphic RBC + RBC casts (Pathognomonic) · Protein < 3.5 g/day' },
        { name: 'Complement C3 / C4', role: 'confirm', note: 'C3 ต่ำ C4 ปกติ (PSGN) · C3 & C4 ต่ำทั้งคู่ (Lupus / Cryo) · ปกติ (IgA / ANCA / anti-GBM)' },
        { name: 'ASO titer / Anti-DNase B', role: 'confirm', note: 'ASO สูงหลังเจ็บคอ · Anti-DNase B ไวกว่าในแผลผิวหนัง (Impetigo)' },
        { name: 'ANA · ANCA · Anti-GBM (ถ้าสงสัย RPGN/SLE)', role: 'confirm', note: 'Cr ขึ้นเร็วเป็นสัปดาห์ → ต้องรีบทำ Biopsy หา Crescents' }
      ],
      cutpoints: [
        {
          id: 'ren-psgn-time', label: 'ระยะห่างหลังติดเชื้อ (PSGN vs IgA)', displayValue: 'IgA: 1–2 วัน · PSGN: เจ็บคอ 1–2 wk / ผิวหนัง 2–6 wk',
          zones: [{ type: 'warn', pct: 25, text: '1–2 วัน (IgA)' }, { type: 'abnormal', pct: 40, text: '1–2 wk คอ (PSGN)' }, { type: 'abnormal', pct: 35, text: '2–6 wk ผิว (PSGN)' }],
          markerPct: 25, markerText: '2d | 2w',
          note: 'IgA nephropathy ปัสสาวะเป็นเลือดพร้อมเป็นหวัด (Synpharyngitic) และ C3 ปกติ', sourceRef: { ch: 'b9', matchName: 'PSGN หลังเจ็บคอ' }
        },
        {
          id: 'ren-agn-prot', label: 'ระดับ Proteinuria & C3 Recovery', displayValue: 'Protein < 3.5 g/day · C3 กลับปกติใน 6–8 สัปดาห์',
          zones: [{ type: 'abnormal', pct: 55, text: '< 3.5 g/d + RBC cast (Nephritic)' }, { type: 'warn', pct: 45, text: '> 3.5 g/d (Overlap)' }],
          markerPct: 55, markerText: '3.5 g/d',
          note: 'PSGN: EM เห็น Subepithelial humps · ถ้า C3 ไม่กลับปกติหลัง 8 สัปดาห์ให้คิดถึง MPGN / Lupus', sourceRef: null
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b9', flowId: 'gn' },
        altFlowRef: { ch: 'b9', flowId: 'rpgn' },
        startLabel: 'บวม + ความดันสูง + ปัสสาวะสีน้ำล้างเนื้อ (RBC cast) → ดู C3 และระยะเวลา',
        branches: [
          { cond: 'C3 ต่ำ · หลังเจ็บคอ 1–2 wk หรือแผลพุพอง 2–6 wk · ASO/Anti-DNase B+', dx: 'Post-streptococcal GN (PSGN)', sub: 'Supportive: จำกัดน้ำเกลือ + Diuretic + ยาลดความดัน (หายเองส่วนใหญ่)' },
          { cond: 'C3 ปกติ · ปัสสาวะสีโค้กหลัง URI แค่ 1–2 วัน', dx: 'IgA Nephropathy (Berger)', sub: 'คุม BP ด้วย ACEI/ARB · ติดตาม proteinuria' },
          { cond: 'C3 & C4 ต่ำ · หญิงสาวปวดข้อ/ผื่นผีเสื้อ · ANA/anti-dsDNA+', dx: 'Lupus Nephritis', sub: 'Biopsy แบ่ง Class → Steroid + MMF/Cyclophosphamide' },
          { cond: 'Cr ขึ้นเร็วมากในไม่กี่วัน–สัปดาห์ · Crescents ใน Biopsy', dx: 'Rapidly Progressive GN (RPGN)', sub: 'แยก IF: Linear (Goodpasture) · Granular (SLE/PSGN) · Pauci-immune (ANCA)' }
        ]
      }
    },
    {
      id: 'ren-electrolyte', artKey: 'electrolyte', group: 'K1', code: 'K1.5', idNum: 'NLE-B9-010',
      title: 'Electrolyte & Acid-Base Emergencies', thTitle: 'ภาวะฉุกเฉินเกลือแร่และกรด-ด่าง',
      chapterId: 'b9', box: 10, systemLabel: 'B9 ไตและทางเดินปัสสาวะ · K1 Electrolyte/ABG',
      accent: '#0f766e', glowColor: '#2dd4bf', activeOrgans: ['heart', 'kidneys'], symptomTags: ['weakness', 'dyspnea'],
      searchTerms: 'electrolyte acid base hyponatremia 135 120 ods 8 10 hyperkalemia 5.5 6.5 ekg peaked t calcium gluconate insulin anion gap mudpiles hardups winter formula kussmaul',
      portrait: { cues: ['สีหน้าซึมสับสน (Severe Hyponatremia)', 'อ้าปากหายใจหอบลึก (Kussmaul ใน Severe acidosis)'] },
      fullBody: {
        habitus: 'WEAKNESS · CARDIAC/ACID-BASE RISK',
        cues: ['ท่าทางกล้ามเนื้ออ่อนแรง (Hypo/HyperK⁺)', 'หัวใจเรืองแสง + คลื่น Peaked T', 'ไตเรืองแสงฟ้า']
      },
      labs: [
        { name: 'Electrolytes (Na⁺ · K⁺ · Cl⁻ · HCO₃⁻) + Serum Osm', role: 'initial', note: 'คำนวณ Anion gap = Na − (Cl + HCO₃) และปรับตาม Albumin' },
        { name: '12-lead EKG (ทันทีเมื่อสงสัย HyperK⁺ / HypoK⁺)', role: 'initial', note: 'HyperK: Peaked T → PR ยาว → QRS กว้าง → Sine wave' },
        { name: 'ABG + Lactate + Urine Anion Gap', role: 'confirm', note: 'ใช้ Winter’s formula ตรวจ compensation ของ Met. acidosis' },
        { name: 'Urine Osm + Urine Na (ใน Hyponatremia)', role: 'confirm', note: 'Posm → Uosm → Volume status (SIAD: Uosm > 100, UNa > 20–40)' }
      ],
      cutpoints: [
        {
          id: 'ren-na-ods', label: 'Hyponatremia & เพดานการแก้ Na⁺', displayValue: '< 135 (Severe < 120) · แก้ไม่เกิน 8–10 mEq/L/24 ชม.',
          zones: [{ type: 'abnormal', pct: 35, text: '< 120 ชัก/ซึม → 3% NaCl' }, { type: 'warn', pct: 30, text: '120–134' }, { type: 'normal', pct: 35, text: '135–145 ปกติ' }],
          markerPct: 35, markerText: '120 / ≤8–10',
          note: 'แก้เร็วเกิน > 8–10 mEq/L/24 ชม. เสี่ยง Osmotic Demyelination Syndrome (ODS)', sourceRef: null
        },
        {
          id: 'ren-k-ekg', label: 'Hyperkalemia & Anion Gap / Winter’s Formula', displayValue: 'K⁺ > 5.5 (ฉุกเฉิน ≥ 6.5 หรือมี EKG) · AG ≈ 12',
          zones: [{ type: 'normal', pct: 35, text: 'K 3.5–5.0' }, { type: 'warn', pct: 25, text: '5.5–6.4' }, { type: 'abnormal', pct: 40, text: '≥ 6.5 / EKG → Ca gluconate' }],
          markerPct: 60, markerText: '6.5 / AG 12',
          note: 'Winter’s: expected PaCO₂ = 1.5(HCO₃) + 8 ± 2 · HAGMA = MUDPILES · NAGMA = HARDUPS', sourceRef: { ch: 'b9', matchName: 'Winter formula' }
        }
      ],
      diagnosisTree: {
        flowRef: { ch: 'b9', flowId: 'hyperk-tx' },
        altFlowRef: { ch: 'b9', flowId: 'abg' },
        startLabel: 'เกลือแร่/กรด-ด่างวิกฤต → ป้องกันหัวใจหยุดเต้นและสมองบวมก่อน',
        branches: [
          { cond: 'HyperK⁺ ≥ 6.5 หรือ EKG เปลี่ยน (Peaked T / QRS กว้าง)', dx: 'Emergency Hyperkalemia', sub: '① 10% Ca gluconate IV ② RI 10 U + 50% glucose / Salbutamol ③ ขับออก (Lasix/Binder/HD)' },
          { cond: 'Hyponatremia + ชัก/ซึมมาก (Acute/Severe < 120)', dx: 'Symptomatic Hyponatremia', sub: '3% NaCl bolus เพิ่ม Na 4–6 mEq/L เร็ว แต่รวม 24 ชม. ห้ามเกิน 8–10' },
          { cond: 'pH < 7.35 + HCO₃⁻ ต่ำ + AG > 12', dx: 'HAGMA (MUDPILES)', sub: 'ตรวจ Lactate, Ketone, Renal, Osmolar gap + เช็ก Winter’s formula' },
          { cond: 'pH < 7.35 + HCO₃⁻ ต่ำ + AG ปกติ (≈12)', dx: 'NAGMA (HARDUPS)', sub: 'ดู Urine AG: ลบ = เสียทาง GI (ท้องเสีย) · บวก = RTA' }
        ]
      }
    }
  ];

  (window.DOCTOR_MODE_PARTS = window.DOCTOR_MODE_PARTS || []).push({
    system: { id: 'gi-renal', label: 'GI & Renal' },
    groupLabel: 'กลุ่มย่อย GI & Renal:',
    groups: [
      { id: 'all', label: 'ทุกกลุ่ม GI/Renal' },
      { id: 'G1', label: 'G1 ทางเดินอาหารและตับ' },
      { id: 'K1', label: 'K1 ไตและเกลือแร่' }
    ],
    symptoms: [
      { id: 'abdpain', label: 'ปวดท้อง/RUQ-RLQ' },
      { id: 'edema', label: 'หน้า/ขาบวม' },
      { id: 'pallor', label: 'ซีด/ตาเหลือง' },
      { id: 'bleeding', label: 'เลือดออก/จ้ำ' }
    ],
    cards: CARDS.map(c => Object.assign({ systemId: 'gi-renal' }, c))
  });
})();
