/* Doctor Mode Enrichment Data — Pathophysiology & 1st / 2nd / 3rd Line Treatments linked to Pokedrug (82 Diseases) */
(function () {
  'use strict';

  const ENRICH = {
    /* ======================== 1. ENDOCRINE & REPRO (6) ======================== */
    'hyperthyroidism-graves': {
      patho: 'Autoimmune (Type II hypersensitivity) ที่สร้าง TRAb (TSH-receptor stimulating Ab) กระตุ้นต่อมไทรอยด์ให้สร้างและหลั่ง T3/T4 เกินต่อเนื่อง จนกด TSH และกระตุ้น orbital fibroblasts/dermal glycosaminoglycans เกิดตาโปน (Exophthalmos) และ Pretibial myxedema',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'คุมอาการใจสั่นด้วย Beta-blocker + ยาต้านไทรอยด์ (ไตรมาส 1 ตั้งครรภ์ & Thyroid storm ใช้ PTU)',
          drugs: [
            { id: 'endo-antithyroid', name: 'Methimazole (MMI)', role: 'Drug of choice ทั่วไป' },
            { id: 'endo-antithyroid', name: 'Propylthiouracil (PTU)', role: 'ตั้งครรภ์ T1 / Thyroid storm' },
            { name: 'Propranolol', role: 'ลดใจสั่น + ยับยั้ง T4→T3' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'รักษาหายขาดเมื่อกลับเป็นซ้ำหรือแพ้ยาต้านไทรอยด์ (ห้าม I-131 ในหญิงตั้งครรภ์/ตาโปนรุนแรง)',
          drugs: [
            { name: 'Radioactive Iodine (I-131)', role: 'ทำลายเนื้อต่อมถาวร' },
            { id: 'endo-steroids', name: 'Hydrocortisone / Prednisolone', role: 'Thyroid storm / Graves orbitopathy' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'ผ่าตัดต่อมไทรอยด์เมื่อคอโตกดเบียด, ตั้งครรภ์ที่แพ้ ATD หรือสงสัยมะเร็ง (ให้ Lugol/Iodide หลัง ATD ≥1 ชม.)',
          drugs: [
            { name: 'Subtotal / Total Thyroidectomy', role: 'ผ่าตัดรักษาหายขาด' },
            { name: 'Lugol’s Iodine / SSKI', role: 'ลดเลือดเลี้ยงต่อมก่อนผ่าตัด / Storm' }
          ]
        }
      ]
    },

    'hypothyroidism': {
      patho: 'ต่อมไทรอยด์สร้าง T4/T3 ไม่พอ ส่วนใหญ่เป็น Primary จาก Hashimoto thyroiditis (Anti-TPO/Anti-Tg ทำลายเนื้อต่อม) ทำให้เมแทบอลิซึมช้าลงและสะสม mucopolysaccharide ในชั้นหนังแท้ (Myxedema) จนหน้าบวม เสียงแหบ ชีพจรช้า',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'ให้ฮอร์โมนทดแทนตัวเดียว กินตอนท้องว่างตอนเช้า แล้วเจาะ TSH ซ้ำใน 6–8 สัปดาห์ (ผู้สูงอายุ/โรคหัวใจเริ่มโดสต่ำ)',
          drugs: [
            { id: 'endo-t4', name: 'Levothyroxine (L-T4)', role: 'Drug of choice ตลอดชีวิต' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'กรณี Myxedema coma (ฉุกเฉิน): ให้ IV L-T4 ร่วมกับ IV Hydrocortisone เสมอเพื่อกัน Adrenal crisis',
          drugs: [
            { id: 'endo-t4', name: 'IV Levothyroxine', role: 'Myxedema coma' },
            { id: 'endo-steroids', name: 'IV Hydrocortisone', role: 'ครอบคลุม Adrenal insufficiency ร่วม' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'ใช้ Liothyronine (T3) เสริมเฉพาะบางรายใน Myxedema coma ที่อาการวิกฤตมาก (ระวังหัวใจเต้นผิดจังหวะ)',
          drugs: [
            { name: 'Liothyronine (L-T3)', role: 'เสริมเฉพาะภาวะวิกฤต' }
          ]
        }
      ]
    },

    'cushings-syndrome': {
      patho: 'ภาวะ Cortisol ในเลือดสูงเรื้อรัง พบบ่อยสุดจาก Exogenous steroid (Iatrogenic) ส่วน Endogenous แบ่งเป็น ACTH-dependent (Cushing disease จาก Pituitary adenoma, Ectopic ACTH) และ ACTH-independent (Adrenal adenoma/carcinoma) ทำให้สลายโปรตีน กล้ามเนื้อลีบ สะสมไขมันแกนกลาง และความดัน/น้ำตาลสูง',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'ถ้าเกิดจากสเตียรอยด์ภายนอกให้ค่อย ๆ ลดขนาดยา (Taper) · ถ้าเป็นเนื้องอกให้ผ่าตัดเอาต้นเหตุออก',
          drugs: [
            { name: 'Transsphenoidal / Adrenal Surgery', role: 'Definitive Tx ตามสาเหตุ' },
            { id: 'endo-steroids', name: 'Hydrocortisone (Taper/Replacement)', role: 'กัน Adrenal crisis หลังผ่าตัด' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'ยาลดการสร้าง Cortisol (Steroidogenesis inhibitors) ใช้เตรียมก่อนผ่าตัดหรือกรณีผ่าตัดไม่หมด',
          drugs: [
            { id: 'azole', name: 'Ketoconazole', role: 'ยับยั้ง CYP17/11β-hydroxylase' },
            { name: 'Metyrapone / Osilodrostat', role: 'ยับยั้ง 11β-hydroxylase' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'กรณี Refractory Cushing disease ใช้ยาต้านตัวรับ Cortisol หรือฉายแสงต่อมใต้สมอง/ตัดต่อมหมวกไตสองข้าง',
          drugs: [
            { name: 'Mifepristone', role: 'Glucocorticoid receptor blocker' },
            { name: 'Pasireotide / Cabergoline', role: 'กดการหลั่ง ACTH จากต่อมใต้สมอง' }
          ]
        }
      ]
    },

    'diabetes-dka': {
      patho: 'ขาด Insulin สัมบูรณ์ (T1DM) หรือดื้อต่อ Insulin ร่วมกับตับอ่อนล้า (T2DM) ทำให้เซลล์นำกลูโคสไปใช้ไม่ได้ เกิดภาวะน้ำตาลสูงและปัสสาวะมาก (Osmotic diuresis) · ใน DKA มี Counter-regulatory hormones สูงจนสลายไขมันเป็น Ketone bodies เกิด High Anion Gap Metabolic Acidosis',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'T2DM ทั่วไปเริ่ม Metformin + ปรับพฤติกรรม · DKA ต้องให้ IV Fluid (NSS) → แก้ K⁺ → IV Regular Insulin',
          drugs: [
            { id: 'endo-dm', name: 'Metformin', role: '1st line T2DM ทุกราย' },
            { id: 'endo-dm', name: 'IV Regular Insulin', role: '1st line DKA (เมื่อ K⁺ ≥ 3.3)' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'T2DM ที่มีโรคหัวใจ/ไต (ASCVD, HF, CKD) หรืออ้วน ให้เสริม SGLT2i หรือ GLP-1 RA ทันที',
          drugs: [
            { id: 'endo-dm', name: 'SGLT2i (Empagliflozin / Dapagliflozin)', role: 'ลด HF & ชะลอ CKD' },
            { id: 'endo-dm', name: 'GLP-1 RA (Semaglutide / Liraglutide)', role: 'ลด ASCVD & ลดน้ำหนัก' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'ถ้ายังคุม HbA1c ไม่ได้ หรือ DKA ที่มีเลือดเป็นกรดรุนแรงมาก (pH < 6.9) พิจารณา Insulin regimen / NaHCO₃',
          drugs: [
            { id: 'endo-dm', name: 'Basal-Bolus Insulin / Sulfonylureas', role: 'เมื่อคุมน้ำตาลไม่ได้ตามเป้า' },
            { id: 'er-ca-bicarb', name: 'Sodium Bicarbonate', role: 'เฉพาะ DKA ที่ pH < 6.9' }
          ]
        }
      ]
    },

    'pcos': {
      patho: 'ความผิดปกติของแกน HPO (LH:FSH สูง) ร่วมกับภาวะดื้อต่ออินซูลิน (Insulin resistance) กระตุ้น Theca cells ในรังไข่สร้าง Androgen เกินและลด SHBG ทำให้ไข่ไม่ตกเรื้อรัง (Anovulation), ประจำเดือนห่าง, ขนดก/สิว และเสี่ยง Endometrial hyperplasia',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'ลดน้ำหนัก 5–10% · ไม่ต้องการมีบุตรใช้ COCs คุมรอบเดือน/ลดสิว-ขนดก · ต้องการมีบุตรใช้ Letrozole กระตุ้นไข่ตก',
          drugs: [
            { id: 'repro-cocs', name: 'Combined Oral Contraceptives (COCs)', role: 'คุมรอบเดือน & ลด Androgen' },
            { id: 'repro-ovulation', name: 'Letrozole', role: '1st line กระตุ้นไข่ตกใน PCOS' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'กรณีมีภาวะดื้ออินซูลิน/อ้วน ใช้ Metformin เสริม · หรือใช้ Clomiphene กระตุ้นไข่ตก / Progestin กันเยื่อบุโพรงมดลูกหนา',
          drugs: [
            { id: 'endo-dm', name: 'Metformin', role: 'ลด Insulin resistance' },
            { id: 'repro-ovulation', name: 'Clomiphene Citrate', role: '2nd line กระตุ้นไข่ตก' },
            { id: 'repro-progestin', name: 'Cyclic Progestin (DMPA / POP)', role: 'ป้องกัน Endometrial cancer' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'ขนดกดื้อยาเสริม Anti-androgen (ต้องคุมกำเนิดร่วม) · มีบุตรยากดื้อยากินใช้ Gonadotropins',
          drugs: [
            { name: 'Spironolactone', role: 'ต้าน Androgen ลดขนดก/สิว' },
            { id: 'repro-gonadotropin', name: 'Gonadotropins (FSH/hCG)', role: '3rd line กระตุ้นไข่ตก' }
          ]
        }
      ]
    },

    'preeclampsia': {
      patho: 'การฝังตัวของรกผิดปกติ (Defective spiral artery remodeling) ทำให้รกขาดเลือดและหลั่ง anti-angiogenic factors (sFlt-1) ทำลาย Endothelium ทั่วร่างกาย เกิด Vasospasm, ความดันสูง ≥140/90 หลัง GA 20 wk, โปรตีนรั่วในปัสสาวะ และ End-organ damage (HELLP / Eclampsia)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'รักษาหายขาดคือการคลอด (Delivery) · กันชักด้วย MgSO₄ · ลดความดันรุนแรง (≥160/110) ด้วย IV Labetalol / Hydralazine / Oral Nifedipine',
          drugs: [
            { id: 'repro-mgso4', name: 'Magnesium Sulfate (MgSO₄)', role: 'Drug of choice กัน/หยุดชัก' },
            { id: 'repro-tocolytic', name: 'Oral Nifedipine (Immediate)', role: 'ลด BP ฉุกเฉิน (ตัวเลือกหลัก)' },
            { name: 'IV Labetalol / Hydralazine', role: 'ลด Severe HTN ในหญิงตั้งครรภ์' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'คุมความดันระยะยาวในหญิงตั้งครรภ์ + ฉีด Steroid เร่งปอดทารกถ้า GA < 34 wk + ให้ Low-dose Aspirin ป้องกันตั้งแต่ GA 12–16 wk',
          drugs: [
            { name: 'Methyldopa / Labetalol (PO)', role: 'คุม BP ต่อเนื่องระหว่างตั้งครรภ์' },
            { id: 'endo-steroids', name: 'Dexamethasone / Betamethasone', role: 'เร่งพัฒนาปอดทารก (GA < 34 wk)' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'ถ้าเกิด MgSO₄ toxicity (หายใจช้า/DTR หาย) ให้ Calcium gluconate ทันที · ชักไม่หยุดหลัง MgSO₄ พิจารณา BZD',
          drugs: [
            { id: 'er-ca-bicarb', name: 'Calcium Gluconate 10%', role: 'Antidote ของ MgSO₄ toxicity' },
            { id: 'cns-bzd', name: 'Lorazepam / Diazepam', role: 'Refractory eclampsia seizure' }
          ]
        }
      ]
    },

    /* ======================== 2. NEURO B3 (16) ======================== */
    'neuro-ais': {
      patho: 'หลอดเลือดสมองอุดตันเฉียบพลันจาก Thrombus (Atherosclerosis) หรือ Embolus (เช่น จากหัวใจใน AF) ทำให้เนื้อสมองขาดออกซิเจนเกิด Core infarct ล้อมรอบด้วย Penumbra ที่ยังพอช่วยชีวิตได้หากเปิดหลอดเลือดทันเวลา',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'หลัง CT brain ตัดเลือดออก: ให้ IV Thrombolysis ภายใน 4.5 ชม. (± Mechanical thrombectomy ภายใน 6–24 ชม. ถ้าเป็น LVO)',
          drugs: [
            { name: 'IV Alteplase (rt-PA) / Tenecteplase', role: 'เปิดหลอดเลือดใน 4.5 ชม.' },
            { name: 'Aspirin (ASA)', role: 'ให้ภายใน 24–48 ชม. (รอ 24 ชม.หลัง rt-PA)' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'ป้องกันการเป็นซ้ำ (Secondary prevention): DAPT สั้น ๆ ใน Minor stroke/TIA + High-intensity Statin (ถ้ามี AF ใช้ Anticoagulant)',
          drugs: [
            { name: 'Clopidogrel + Aspirin (DAPT 21 วัน)', role: 'Minor stroke / High-risk TIA' },
            { name: 'Atorvastatin / Rosuvastatin', role: 'High-intensity Statin' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'คุมภาวะแทรกซ้อนสมองบวม/ความดันสูง (ก่อน rt-PA คุม BP <185/110) หรือส่งผ่าตัด Decompressive craniectomy',
          drugs: [
            { name: 'IV Nicardipine / Labetalol', role: 'คุม BP ตามเกณฑ์ Stroke' },
            { name: 'Mannitol / Hypertonic Saline', role: 'ลดความดันในกะโหลกเมื่อสมองบวม' }
          ]
        }
      ]
    },

    'neuro-ich': {
      patho: 'หลอดเลือดแดงฝอยในเนื้อสมองแตก (พบบ่อยสุดจาก HTN เรื้อรังทำลาย Charcot-Bouchard microaneurysm ที่ Basal ganglia/Thalamus/Pons หรือ Cerebral amyloid angiopathy ในผู้สูงอายุ) เกิดก้อนเลือดกดเบียดเนื้อสมองและเพิ่ม ICP เฉียบพลัน',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'ลดความดันอย่างรวดเร็วและปลอดภัย (เป้า SBP ~140 mmHg) + แก้ฤทธิ์ยาละลายลิ่มเลือดทันที (Reversal)',
          drugs: [
            { name: 'IV Nicardipine / Labetalol', role: 'ลด SBP ลดก้อนเลือดขยายตัว' },
            { name: '4-Factor PCC + Vitamin K', role: 'แก้ฤทธิ์ Warfarin ทันที' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'ลดความดันในกะโหลกศีรษะ (ICP) และป้องกัน/หยุดอาการชักหากเกิด Seizure',
          drugs: [
            { name: 'Mannitol / 3% Hypertonic Saline', role: 'Osmotherapy ลดสมองบวม' },
            { id: 'cns-lev', name: 'Levetiracetam', role: 'คุมอาการชัก (ถ้ามีชัก)' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'ผ่าตัดระบายเลือด (Surgical evacuation) โดยเฉพาะ Cerebellar ICH > 3 ซม. หรือใส่ EVD เมื่อมี Hydrocephalus',
          drugs: [
            { name: 'Craniotomy / EVD', role: 'Cerebellar ICH >3 ซม. / IVH' }
          ]
        }
      ]
    },

    'neuro-sah': {
      patho: 'เลือดออกในชั้น Subarachnoid space ส่วนใหญ่ (85%) จาก Saccular (Berry) aneurysm แตกบริเวณ Circle of Willis ทำให้ปวดศีรษะรุนแรงฉับพลันแบบ Thunderclap, ระคายเคืองเยื่อหุ้มสมอง และเสี่ยง Delayed cerebral ischemia จาก Vasospasm ในวันที่ 4–14',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'ให้ Oral Nimodipine ทุกรายเพื่อกัน Vasospasm + คุม BP (<160) + รีบปิด Aneurysm (Coiling/Clipping) ภายใน 24–72 ชม.',
          drugs: [
            { name: 'Nimodipine (PO)', role: 'Drug of choice กัน Vasospasm' },
            { name: 'Endovascular Coiling / Clipping', role: 'ปิด Aneurysm กันเลือดออกซ้ำ' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'คุมอาการปวดศีรษะรุนแรงและกันชักระยะสั้น (ห้ามให้ยาที่ทำให้ง่วงจนประเมิน Neuro sign ยาก)',
          drugs: [
            { id: 'cns-opioids', name: 'Fentanyl / Morphine', role: 'ลดปวดรุนแรงและลด sympathetic surge' },
            { id: 'cns-lev', name: 'Levetiracetam', role: 'กันชักระยะสั้นก่อนปิด Aneurysm' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'หากเกิด Vasospasm ให้กระตุ้นความดัน (Induced hypertension) ด้วย Vasopressor และระบายน้ำในโพรงสมอง (EVD)',
          drugs: [
            { id: 'er-pressor', name: 'Norepinephrine', role: 'Induced HTN ใน Delayed ischemia' },
            { id: 'gi-laxative', name: 'Stool Softeners (Docusate)', role: 'กันเบ่งถ่ายเพิ่ม ICP' }
          ]
        }
      ]
    },

    'neuro-edhsdh': {
      patho: 'EDH: เลือดออกระหว่างกะโหลกกับ Dura จาก Middle meningeal artery ฉีกขาด (มักมี Temporal fracture + Lucid interval, รูปเลนส์นูน Biconvex) · SDH: เลือดออกจาก Bridging veins ฉีกขาด (พบในผู้สูงอายุ/ติดเหล้า, รูปพระจันทร์เสี้ยว Crescent)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'ประเมิน ABC + คุม ICP + ผ่าตัดเปิดกะโหลกระบายก้อนเลือดฉุกเฉินเมื่อมี Mass effect / Midline shift > 5 มม. หรือ EDH > 30 มล.',
          drugs: [
            { name: 'Emergent Craniotomy / Burr Hole', role: 'Definitive Tx เมื่อมีข้อบ่งชี้' },
            { name: 'Mannitol / 3% Hypertonic Saline', role: 'ลด ICP ระหว่างรอผ่าตัด' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'ให้ยากันชักระยะสั้น (7 วัน) ใน Severe TBI/SDH เพื่อป้องกัน Early post-traumatic seizure',
          drugs: [
            { id: 'cns-lev', name: 'Levetiracetam', role: 'กันชักหลังบาดเจ็บศีรษะ (7 วัน)' },
            { id: 'cns-phenytoin', name: 'Phenytoin', role: 'ทางเลือกกัน Early seizure' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'กรณี Chronic SDH ที่ผ่าไม่ได้หรือกลับมาเป็นซ้ำ พิจารณา Middle meningeal artery embolization และหยุดยาต้านเกล็ดเลือด/ละลายลิ่มเลือด',
          drugs: [
            { name: 'Anticoagulant Reversal (PCC/Vit K)', role: 'หากผู้ป่วยกินยาละลายลิ่มเลือด' },
            { id: 'anes-general', name: 'Propofol (Sedation)', role: 'คุม ICP ในผู้ป่วยใส่ท่อช่วยหายใจ' }
          ]
        }
      ]
    },

    'neuro-bacmen': {
      patho: 'เชื้อแบคทีเรีย (S. pneumoniae, N. meningitidis; อายุ >50/ภูมิคุ้มกันต่ำเพิ่ม L. monocytogenes) ผ่านเข้าสู่ Subarachnoid space กระตุ้น Cytokine cascade ทำให้เยื่อหุ้มสมองอักเสบ สมองบวม และน้ำตาลใน CSF ต่ำลงมาก',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'ให้ Empirical IV Antibiotics ทันที (ห้ามรอ LP ถ้าช้า) + ให้ Dexamethasone ก่อนหรือพร้อม Abx โดสแรกเพื่อลดหูหนวก/สมองอักเสบ',
          drugs: [
            { id: 'ceph3', name: 'Ceftriaxone (2g IV q12h)', role: 'ครอบคลุม S. pneumo / N. meningitidis' },
            { id: 'vanco', name: 'Vancomycin', role: 'ครอบคลุม DRSP (ดื้อ Penicillin)' },
            { id: 'endo-steroids', name: 'Dexamethasone', role: 'ให้ก่อน/พร้อม Abx โดสแรก' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'อายุ >50 ปี, ตั้งครรภ์, ภูมิคุ้มกันบกพร่อง หรือทารกแรกเกิด ต้องบวก Ampicillin ครอบคลุม Listeria monocytogenes เสมอ',
          drugs: [
            { id: 'amoxi', name: 'Ampicillin', role: 'เพิ่มครอบคลุม Listeria monocytogenes' },
            { id: 'ceph45', name: 'Cefepime', role: 'กรณีสงสัย Pseudomonas (หลังผ่าตัดสมอง)' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'กรณีแพ้ Beta-lactam รุนแรง หรือดื้อยา (MDR) ใช้ Meropenem / Moxifloxacin + TMP-SMX (สำหรับ Listeria)',
          drugs: [
            { id: 'mero-imi', name: 'Meropenem', role: 'ทางเลือก Broad-spectrum ผ่าน BBB ดี' },
            { id: 'tmpsmx', name: 'TMP-SMX', role: 'รักษา Listeria เมื่อแพ้ Penicillin' },
            { id: 'tb-rif', name: 'Rifampicin', role: 'Chemoprophylaxis ผู้สัมผัส N. meningitidis' }
          ]
        }
      ]
    },

    'neuro-viralmen': {
      patho: 'Viral meningitis ส่วนใหญ่จาก Enterovirus มักไม่รุนแรงและหายเองได้ · แต่ HSV-1 Encephalitis ทำลายเนื้อสมองกลีบขมับ (Temporal lobe hemorrhagic necrosis) เกิดไข้ ซึม สับสน ชัก ต้องรีบให้ยาต้านไวรัสทันทีโดยไม่ต้องรอผล PCR',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'สงสัย HSV Encephalitis (ไข้ + ซึม/พฤติกรรมเปลี่ยน/ชัก) ให้ IV Acyclovir ทันที 14–21 วัน (Viral meningitis ทั่วไปรักษาตามอาการ)',
          drugs: [
            { id: 'acyl', name: 'IV Acyclovir (10 mg/kg q8h)', role: 'Drug of choice HSV Encephalitis' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'กรณีภูมิคุ้มกันบกพร่องสงสัย CMV Encephalitis ให้ IV Ganciclovir + คุมอาการชัก/ไข้',
          drugs: [
            { id: 'ganci', name: 'IV Ganciclovir', role: 'กรณีสงสัย CMV Encephalitis' },
            { id: 'cns-lev', name: 'Levetiracetam', role: 'คุมอาการชักจาก Encephalitis' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'เชื้อ HSV/CMV ดื้อ Acyclovir/Ganciclovir (Thymidine kinase mutation) เปลี่ยนไปใช้ IV Foscarnet',
          drugs: [
            { id: 'foscarnet', name: 'IV Foscarnet', role: 'HSV/CMV ดื้อยา (ระวังพิษไต)' }
          ]
        }
      ]
    },

    'neuro-tbmen': {
      patho: 'M. tuberculosis แพร่เข้าสู่เยื่อหุ้มสมองจาก Rich focus แตกเข้าสู่ Subarachnoid space ทำให้เกิด Thick gelatinous exudate ที่ฐานสมอง (Basal meningitis) กดเส้นประสาทสมอง (CN VI/III/IV) และอุดกั้นทางเดินน้ำไขสันหลังเกิด Hydrocephalus',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'สูตร 2HRZE + 10HR (รวม 12 เดือน) ร่วมกับ Adjunctive Corticosteroid ทุกรายเพื่อลดอัตราตายและความพิการ',
          drugs: [
            { id: 'tb-inh', name: 'Isoniazid (INH)', role: 'ผ่าน BBB ดีมาก + ให้ Vit B6' },
            { id: 'tb-rif', name: 'Rifampicin (RIF)', role: 'ยาหลัก 12 เดือน' },
            { id: 'tb-pza', name: 'Pyrazinamide (PZA)', role: 'ผ่าน CSF ดีมาก (2 เดือนแรก)' },
            { id: 'tb-emb', name: 'Ethambutol (EMB)', role: '2 เดือนแรก' },
            { id: 'endo-steroids', name: 'Dexamethasone / Prednisolone', role: 'ลด Basal exudate (ค่อย ๆ ลดใน 6–8 wk)' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'กรณีแพ้ยาตับอักเสบหรือสงสัยดื้อยา พิจารณาเสริม Fluoroquinolone รุ่นใหม่ที่ผ่านสมองได้ดี',
          drugs: [
            { id: 'fq', name: 'Levofloxacin / Moxifloxacin', role: 'ผ่าน BBB ดี / ใช้ใน MDR-TB' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'กรณี MDR-TB Meningitis ใช้ Linezolid / Bedaquiline ร่วมกับสูตรดื้อยา + ใส่ VP shunt ถ้ามี Hydrocephalus',
          drugs: [
            { id: 'linezolid', name: 'Linezolid', role: 'ผ่าน CSF สูงใน MDR-TB' },
            { id: 'beda', name: 'Bedaquiline', role: 'สูตร MDR-TB' }
          ]
        }
      ]
    },

    'neuro-crypto': {
      patho: 'รา Cryptococcus neoformans (มี Polysaccharide capsule หนา) สูดเข้าปอดแล้วแพร่สู่สมองในผู้ป่วยภูมิคุ้มกันบกพร่อง (HIV CD4 < 100) ทำให้เยื่อหุ้มสมองอักเสบเรื้อรังและแคปซูลราไปอุดตัน Arachnoid granulations จน ICP สูงมาก (>25 cmH₂O)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'Induction (2 wk): Amphotericin B + Flucytosine ร่วมกับเจาะหลังระบาย CSF ซ้ำทุกวันถ้าความดัน > 25 cmH₂O',
          drugs: [
            { id: 'ampho-b', name: 'Liposomal Amphotericin B', role: 'Induction ฆ่าราเร็วสุด' },
            { id: 'flucyto', name: 'Flucytosine (5-FC)', role: 'เสริมฤทธิ์ Induction' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'Consolidation (8 wk) และ Maintenance จนกว่า CD4 > 100 และคุม HIV ได้ด้วย ART (เริ่ม ART หลังรักษาเชื้อรา 4–6 wk เพื่อกัน IRIS)',
          drugs: [
            { id: 'azole', name: 'Fluconazole (High → Maintenance)', role: 'Consolidation & Secondary prophylaxis' },
            { id: 'hiv-art', name: 'HIV ART (เริ่มหลัง 4–6 wk)', role: 'ฟื้นฟู CD4 (ระวัง IRIS)' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'หากไม่มี Flucytosine ใช้ Amphotericin B + High-dose Fluconazole · ถ้า ICP สูงไม่ลงใส่ Lumbar drain / VP shunt',
          drugs: [
            { id: 'ampho-b', name: 'Amphotericin B + High-dose Fluconazole', role: 'สูตรสำรองเมื่อขาด 5-FC' }
          ]
        }
      ]
    },

    'neuro-status': {
      patho: 'ภาวะชักต่อเนื่อง ≥ 5 นาที หรือชักซ้ำโดยไม่ฟื้นสติ เกิดจากความไม่สมดุลระหว่าง GABAergic inhibition ที่ล้มเหลว (GABA-A receptor internalization) กับ Glutamate excitation ที่พุ่งสูง หากปล่อยเกิน 30 นาทีเซลล์ประสาทจะตายถาวร',
      tx: [
        {
          line: 1, title: '1st Line',
          note: '0–5 นาที (Emergent): ให้ Benzodiazepine ทันทีเพื่อหยุดชัก (IV Lorazepam/Diazepam หรือ IM Midazolam) + ตรวจ DTX/ให้ Thiamine+Glucose',
          drugs: [
            { id: 'cns-bzd', name: 'IV Lorazepam / Diazepam / IM Midazolam', role: 'หยุดชักทันที (ให้ซ้ำได้ 1 ครั้ง)' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: '5–20 นาที (Urgent control): ถ้ายังไม่หยุด ให้ IV Antiseizure loading dose ตัวใดตัวหนึ่ง',
          drugs: [
            { id: 'cns-lev', name: 'IV Levetiracetam', role: 'ปลอดภัย ใช้ง่าย ผลข้างเคียงน้อย' },
            { id: 'cns-valproate', name: 'IV Valproate', role: 'ดีมากใน Generalized SE' },
            { id: 'cns-phenytoin', name: 'IV Phenytoin / Fosphenytoin', role: 'ระวังหัวใจเต้นผิดจังหวะ/ความดันตก' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'Refractory SE (>30 นาที): ใส่ท่อช่วยหายใจและให้ยาสลบต่อเนื่อง (Continuous IV Anesthetics) หรือ IV Phenobarbital',
          drugs: [
            { id: 'anes-general', name: 'IV Propofol / Ketamine', role: 'Refractory SE (ICU)' },
            { id: 'cns-bzd', name: 'IV Midazolam Infusion', role: 'Continuous infusion' },
            { id: 'cns-phenobarb', name: 'IV Phenobarbital', role: 'ทางเลือก Refractory SE' }
          ]
        }
      ]
    },

    'neuro-febrile': {
      patho: 'ชักจากไข้สูงในเด็กอายุ 6 เดือน–5 ปี ที่ไม่มีการติดเชื้อในระบบประสาทหรือเกลือแร่ผิดปกติ เกิดจากสมองเด็กที่ยังพัฒนาไม่เต็มที่ไวต่ออุณหภูมิที่พุ่งขึ้นเร็วและ Cytokines (IL-1β) · Simple (<15 นาที, ทั่วตัว, 1 ครั้ง/24 ชม.) พยากรณ์โรคดีเยี่ยม',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'Simple febrile seizure ส่วนใหญ่หยุดเองใน <5 นาที: เช็ดตัวลดไข้ + ให้ยาลดไข้ + อธิบายให้ความมั่นใจผู้ปกครอง (ไม่ต้องให้ยากันชักระยะยาว)',
          drugs: [
            { id: 'cns-pcm', name: 'Paracetamol (Acetaminophen)', role: 'ลดไข้ให้เด็กสบายตัว' },
            { id: 'cns-nsaids', name: 'Ibuprofen (อายุ ≥6 เดือน)', role: 'ลดไข้ทางเลือก (ห้าม Aspirin)' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'หากชักนาน ≥ 5 นาที ให้รีบหยุดชักด้วย Benzodiazepine (IV/Rectal Diazepam หรือ Buccal/IM Midazolam)',
          drugs: [
            { id: 'cns-bzd', name: 'Rectal/IV Diazepam หรือ Midazolam', role: 'หยุดชักเมื่อชัก ≥ 5 นาที' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'กรณี Febrile Status Epilepticus (ไม่หยุดหลัง BZD 2 โดส) รักษาแบบ Status Epilepticus ด้วย IV Levetiracetam / Phenobarbital',
          drugs: [
            { id: 'cns-lev', name: 'IV Levetiracetam', role: 'Febrile status epilepticus' },
            { id: 'cns-phenobarb', name: 'IV Phenobarbital', role: 'ทางเลือกในเด็กเล็ก' }
          ]
        }
      ]
    },

    'neuro-mg': {
      patho: 'Autoimmune (Type II hypersensitivity) ที่สร้าง Anti-AChR Ab (หรือ Anti-MuSK) ทำลาย Nicotinic ACh receptors ที่ Postsynaptic NMJ ทำให้กล้ามเนื้ออ่อนแรงเมื่อใช้งานซ้ำ ๆ (Fatigable weakness — หนังตาตก เห็นภาพซ้อน ช่วงเย็นแย่ลง) สัมพันธ์กับ Thymoma/Thymic hyperplasia',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'เพิ่ม ACh ที่ NMJ ด้วย AChE inhibitor (Pyridostigmine) เป็นยาตั้งต้นทุกราย',
          drugs: [
            { name: 'Pyridostigmine', role: 'AChE inhibitor บรรเทาอาการทันที' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'กดภูมิคุ้มกันระยะยาวใน Generalized MG หรือไม่ตอบสนองต่อ Pyridostigmine (+ พิจารณา Thymectomy)',
          drugs: [
            { id: 'endo-steroids', name: 'Prednisolone', role: 'กดภูมิคุ้มกันหลัก (เริ่มโดสค่อย ๆ เพิ่ม)' },
            { id: 'msk-mmf-aza', name: 'Azathioprine / Mycophenolate (MMF)', role: 'Steroid-sparing ระยะยาว' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'Myasthenic Crisis (หายใจล้มเหลว) ใช้ IVIG หรือ Plasmapheresis · กรณีดื้อยา/Anti-MuSK ใช้ Rituximab หรือ CNI',
          drugs: [
            { name: 'IVIG / Plasmapheresis (PLEX)', role: 'Myasthenic crisis ฉุกเฉิน' },
            { id: 'msk-biologics', name: 'Rituximab', role: 'Refractory / Anti-MuSK MG' },
            { id: 'msk-cni', name: 'Tacrolimus', role: 'Immunosuppressant ทางเลือก' }
          ]
        }
      ]
    },

    'neuro-gbs': {
      patho: 'Autoimmune demyelinating polyneuropathy หลังติดเชื้อ (พบบ่อยสุด Campylobacter jejuni) ผ่านกลไก Molecular mimicry ทำลาย Myelin ของเส้นประสาทส่วนปลาย เกิด Ascending symmetric flaccid paralysis + Areflexia และ CSF Albuminocytologic dissociation',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'ให้ IVIG หรือ Plasmapheresis (ประสิทธิภาพเท่ากัน ไม่ต้องให้คู่กัน) ร่วมกับเฝ้าระวัง FVC/NIF เพื่อใส่ท่อช่วยหายใจทันท่วงที (ห้ามให้ Steroid เพราะไม่ได้ผล)',
          drugs: [
            { name: 'IVIG (0.4 g/kg/day × 5 วัน)', role: '1st line ใช้ง่ายและสะดวกสุด' },
            { name: 'Plasmapheresis (PLEX)', role: '1st line เทียบเท่า IVIG' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'คุมอาการปวดเส้นประสาท (Neuropathic pain) และป้องกัน DVT จากการนอนติดเตียง',
          drugs: [
            { id: 'msk-neuropathic', name: 'Gabapentin / Pregabalin', role: 'ลดปวดปลายประสาทใน GBS' },
            { name: 'LMWH / Enoxaparin', role: 'ป้องกัน DVT ระหว่างนอนโรงพยาบาล' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'ดูแลภาวะ Autonomic instability (ความดันเหวี่ยง/หัวใจเต้นผิดจังหวะ) และทำกายภาพบำบัดฟื้นฟู',
          drugs: [
            { name: 'Supportive ICU & Ventilator', role: 'เมื่อ FVC < 20 mL/kg หรือ NIF < 30' }
          ]
        }
      ]
    },

    'neuro-cord': {
      patho: 'การกดทับไขสันหลังหรือรากประสาท Cauda equina เฉียบพลัน (จาก Metastasis, หมอนรองกระดูกปลิ้น, Epidural abscess/hematoma) ทำให้ขาดเลือดและบวม เกิดขาอ่อนแรง ระดับชา (Sensory level) หรือ Saddle anesthesia + ปัสสาวะไม่ออก (ต้อง MRI ด่วน)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'ถ้าเกิดจากเนื้องอก/มะเร็ง ให้ High-dose IV Dexamethasone ทันทีเพื่อลดบวม + รีบส่งผ่าตัด Decompression ภายใน 24–48 ชม.',
          drugs: [
            { id: 'endo-steroids', name: 'IV Dexamethasone (High-dose)', role: 'ลดไขสันหลังบวมใน Malignant SCC' },
            { name: 'Emergent Surgical Decompression', role: 'กู้การทำงานของเส้นประสาท' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'หากเป็น Spinal Epidural Abscess ให้ Empirical IV Antibiotics ครอบคลุม MRSA + Gram-negative ทันที',
          drugs: [
            { id: 'vanco', name: 'IV Vancomycin', role: 'ครอบคลุม MRSA ใน Epidural abscess' },
            { id: 'ceph3', name: 'IV Ceftriaxone / Cefepime', role: 'ครอบคลุม Gram-negative' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'ฉายรังสีฉุกเฉิน (กรณีมะเร็งที่ผ่าตัดไม่ได้) + ยาลดปวดรากประสาท',
          drugs: [
            { name: 'Emergent Radiotherapy', role: 'Malignant SCC ที่ผ่าตัดไม่ได้' },
            { id: 'msk-neuropathic', name: 'Gabapentin / Pregabalin', role: 'ลดปวดรากประสาทเรื้อรัง' }
          ]
        }
      ]
    },

    'neuro-parkinson': {
      patho: 'ความเสื่อมของ Dopaminergic neurons ใน Substantia nigra pars compacta (พบ Lewy bodies จากการสะสม α-synuclein) ทำให้ Dopamine ใน Striatum ลดลงและ Acetylcholine เด่นกว่า เกิดอาการ TRAP: Resting Tremor, Rigidity, Bradykinesia, Postural instability',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'Levodopa/Carbidopa มีประสิทธิภาพสูงสุด (Carbidopa ยับยั้งการเปลี่ยนเป็น Dopamine นอกสมองลดคลื่นไส้)',
          drugs: [
            { id: 'cns-ldopa', name: 'Levodopa / Carbidopa', role: 'Drug of choice ประสิทธิภาพสูงสุด' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'ผู้ป่วยอายุน้อย (<65 ปี) หรือเสริมลดช่วง Wearing-off: ใช้ Dopamine agonist หรือ MAO-B inhibitor',
          drugs: [
            { name: 'Pramipexole / Ropinirole', role: 'Dopamine agonist (ระวังง่วง/ติดพนัน)' },
            { name: 'Selegiline / Rasagiline', role: 'MAO-B inhibitor ชะลอสลาย Dopamine' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'คุมอาการสั่นในคนอายุน้อย (Trihexyphenidyl), ลด Dyskinesia (Amantadine), COMT inhibitor (Entacapone) หรือ Deep Brain Stimulation',
          drugs: [
            { name: 'Entacapone / Amantadine', role: 'ลด Wearing-off / Levodopa dyskinesia' },
            { name: 'Trihexyphenidyl / Benztropine', role: 'Anticholinergic ลดสั่น (เลี่ยงในคนแก่)' }
          ]
        }
      ]
    },

    'neuro-dementia': {
      patho: 'ความเสื่อมของสมองที่กระทบชีวิตประจำวัน: Alzheimer (พบบ่อยสุด) เกิดจาก β-amyloid plaques + Hyperphosphorylated tau neurofibrillary tangles ทำลายสมองส่วน Hippocampus/Cortex และลด ACh · Vascular dementia จากสมองขาดเลือดหลายจุดแบบขั้นบันได',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'Mild–Moderate Alzheimer: เพิ่ม ACh ในสมองด้วย Cholinesterase inhibitors + คุมปัจจัยเสี่ยงหลอดเลือด (ใน Vascular dementia)',
          drugs: [
            { name: 'Donepezil / Rivastigmine / Galantamine', role: 'AChE inhibitor (Mild–Moderate)' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'Moderate–Severe Alzheimer: เสริม NMDA receptor antagonist (Memantine) เพื่อลด Glutamate excitotoxicity',
          drugs: [
            { name: 'Memantine', role: 'NMDA blocker (Moderate–Severe)' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'อาการทางจิตเวช/ซึมเศร้า/กระสับกระส่าย (BPSD): เริ่ม Non-pharm ก่อน แล้วจึงใช้ SSRI (เลี่ยง Antipsychotic ยกเว้นรุนแรง)',
          drugs: [
            { id: 'cns-ssri', name: 'Sertraline / Escitalopram', role: 'คุมซึมเศร้า/กระสับกระส่ายใน BPSD' },
            { id: 'cns-ap', name: 'Quetiapine / Risperidone', role: 'ใช้สั้น ๆ เฉพาะภาวะก้าวร้าวรุนแรง' }
          ]
        }
      ]
    },

    'neuro-bells': {
      patho: 'การอักเสบและบวมของเส้นประสาทสมองคู่ที่ 7 (Facial nerve) ในช่องกระดูก Facial canal มักสัมพันธ์กับการกระตุ้นซ้ำของ HSV-1 ทำให้กล้ามเนื้อใบหน้าครึ่งซีกอ่อนแรงแบบ LMN (ยักคิ้วไม่ได้ หลับตาไม่สนิท มุมปากตก รวมทั้งหน้าผาก)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'ให้ Oral Corticosteroid ภายใน 72 ชั่วโมงหลังเริ่มมีอาการ + ปิดตาและหยอดน้ำตาเทียมป้องกันกระจกตาเป็นแผล',
          drugs: [
            { id: 'endo-steroids', name: 'Prednisolone (1 mg/kg/day × 7–10 วัน)', role: '1st line ภายใน 72 ชม.' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'กรณีอาการรุนแรง (House-Brackmann ≥ IV) หรือสงสัย Ramsay Hunt syndrome (มีตุ่มน้ำในรูหู) ให้บวกยาต้านไวรัส',
          drugs: [
            { id: 'acyl', name: 'Valacyclovir / Acyclovir', role: 'เสริมในรายรุนแรง / Ramsay Hunt' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'ดูแลป้องกันกระจกตาแห้ง (Lubricating eye ointment + Eye tape ตอนนอน) และกายภาพกล้ามเนื้อใบหน้า',
          drugs: [
            { name: 'Artificial Tears & Eye Ointment', role: 'ป้องกัน Exposure keratitis' }
          ]
        }
      ]
    },

    /* ======================== 3. MSK / RHEUM B5 (17) ======================== */
    'msk-septic': {
      patho: 'การติดเชื้อแบคทีเรียในโพรงข้อโดยตรง (พบบ่อยสุด S. aureus; วัยรุ่นเพศสัมพันธ์เด่น N. gonorrhoeae) เอนไซม์จากเม็ดเลือดขาวและแบคทีเรียทำลายกระดูกอ่อนข้ออย่างรวดเร็วภายใน 24–48 ชั่วโมง ต้องเจาะข้อและให้ยาฉีดทันที',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'เจาะระบายหนอง (Arthrocentesis/Washout) + Empirical IV Abx ตาม Gram stain (ครอบคลุม MRSA + Gram-negative/Gonococcus)',
          drugs: [
            { id: 'vanco', name: 'IV Vancomycin', role: 'ครอบคลุม MRSA (Empirical)' },
            { id: 'ceph3', name: 'IV Ceftriaxone', role: 'ครอบคลุม Gonococcus & Gram-neg' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'เมื่อผลเพาะเชื้อยืนยัน MSSA ให้ลดสเปกตรัมเป็น Cloxacillin หรือ Cefazolin · ถ้าสงสัย Pseudomonas ใช้ Cefepime',
          drugs: [
            { id: 'cloxa', name: 'IV Cloxacillin', role: 'De-escalate เมื่อเป็น MSSA' },
            { id: 'ceph1', name: 'IV Cefazolin', role: 'ทางเลือก MSSA' },
            { id: 'ceph45', name: 'IV Cefepime', role: 'สงสัย Pseudomonas / IVDU' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'ผ่าตัดล้างข้อ (Arthroscopic/Open drainage) โดยเฉพาะข้อสะโพก/ไหล่ หรือข้อเทียมติดเชื้อ + ลดปวด',
          drugs: [
            { id: 'cns-pcm', name: 'Paracetamol', role: 'ลดปวด/ลดไข้ร่วม' },
            { name: 'Surgical Joint Washout', role: 'ระบายหนองซ้ำเมื่อไม่ดีขึ้น' }
          ]
        }
      ]
    },

    'msk-gout': {
      patho: 'ภาวะกรดยูริกในเลือดสูงจนตกผลึกเป็น Monosodium urate (MSU — รูปเข็ม Negative birefringence) ในข้อและเนื้อเยื่อ กระตุ้น NLRP3 inflammasome และ IL-1β ทำให้เกิดข้ออักเสบเฉียบพลันปวดบวมแดงร้อนรุนแรง (พบบ่อยที่ 1st MTP — Podagra)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'Acute Flare: เลือก NSAIDs, Colchicine หรือ Oral/IA Steroid ตัวใดตัวหนึ่งทันที (ห้ามเริ่ม/หยุดยาลดยูริกตอนกำลังกำเริบ)',
          drugs: [
            { id: 'msk-nsaid-nonsel', name: 'Naproxen / Ibuprofen', role: 'Acute flare (ถ้าไต/กระเพาะปกติ)' },
            { id: 'msk-colchicine', name: 'Colchicine', role: 'Acute flare (ดีสุดใน 24–36 ชม.)' },
            { id: 'endo-steroids', name: 'Prednisolone / IA Steroid', role: 'ดีในผู้ป่วย CKD / GI bleed' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'Chronic Urate-Lowering Therapy (เป้า Uric < 6 mg/dL, มี Tophi < 5): เริ่ม Allopurinol (ตรวจ HLA-B*5801 ก่อนในคนไทย) + กิน Colchicine กันกำเริบ',
          drugs: [
            { id: 'msk-xoi', name: 'Allopurinol', role: '1st line ยาลดกรดยูริก (XOI)' },
            { id: 'msk-xoi', name: 'Febuxostat', role: 'ทางเลือกเมื่อแพ้ Allopurinol / CKD' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'ยาลดยูริกกลุ่มขับทางปัสสาวะ (ห้ามใช้ถ้ามีนิ่วไต) หรือยาต้านการอักเสบแรงในรายดื้อยา',
          drugs: [
            { id: 'msk-uricosuric', name: 'Probenecid / Benzbromarone', role: 'Uricosuric (ถ้าไม่มีนิ่ว/ไตดี)' },
            { id: 'msk-nsaid-potent', name: 'Indomethacin', role: 'NSAID แรงสำหรับ Flare รุนแรง' }
          ]
        }
      ]
    },

    'msk-cppd': {
      patho: 'การสะสมผลึก Calcium pyrophosphate dihydrate (CPPD — รูปสี่เหลี่ยมขนมเปียกปูน Weakly positive birefringence) ในกระดูกอ่อนข้อ ทำให้เห็น Chondrocalcinosis บน X-ray และเกิดข้ออักเสบเฉียบพลันคล้ายเกาต์ (พบบ่อยสุดที่ข้อเข่า/ข้อมือ)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'ข้อเดียว (Monoarticular): เจาะดูดน้ำข้อแล้วฉีด Intra-articular steroid · หลายข้อ: ให้ NSAIDs หรือ Colchicine',
          drugs: [
            { id: 'endo-steroids', name: 'Intra-articular / Oral Steroid', role: 'ดีที่สุดในข้อเดียวหรือผู้สูงอายุ' },
            { id: 'msk-nsaid-nonsel', name: 'Naproxen / Ibuprofen', role: 'ลดปวดอักเสบเฉียบพลัน' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'ให้ Colchicine คุมอาการกำเริบ หรือกินขนาดต่ำป้องกันในรายที่กำเริบบ่อย (>2 ครั้ง/ปี)',
          drugs: [
            { id: 'msk-colchicine', name: 'Colchicine', role: 'Acute flare & Prophylaxis' },
            { id: 'msk-cox2', name: 'Celecoxib', role: 'ทางเลือกหากเสี่ยง GI bleed' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'กรณี Chronic CPPD polyarthritis ดื้อยา พิจารณา Hydroxychloroquine หรือ Methotrexate + หาสาเหตุร่วม (Hyperparathyroidism, Hemochromatosis)',
          drugs: [
            { id: 'msk-hcq', name: 'Hydroxychloroquine (HCQ)', role: 'Chronic refractory CPPD' },
            { id: 'msk-mtx', name: 'Methotrexate (MTX)', role: 'Refractory inflammatory CPPD' }
          ]
        }
      ]
    },

    'msk-ra': {
      patho: 'Autoimmune synovitis เรื้อรัง (สัมพันธ์กับ HLA-DR4, RF, Anti-CCP) เยื่อบุข้ออักเสบหนาตัวเป็น Pannus หลั่ง TNF-α/IL-1/IL-6 กัดกร่อนกระดูกอ่อนและกระดูกใต้ข้อ (Marginal erosions) ทำให้ข้อเล็กสมมาตรบวมตึงตอนเช้า >1 ชม. และข้อผิดรูป',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'เริ่ม csDMARD ทันทีที่วินิจฉัย (Methotrexate คือ Anchor drug + ให้ Folic acid เสมอ) ร่วมกับ Short-term Steroid/NSAIDs ช่วงรอออกฤทธิ์',
          drugs: [
            { id: 'msk-mtx', name: 'Methotrexate (MTX)', role: 'Anchor drug 1st line' },
            { id: 'heme-folate-b12', name: 'Folic Acid', role: 'ให้คู่ MTX ลดพิษไขกระดูก/แผลปาก' },
            { id: 'endo-steroids', name: 'Prednisolone (Bridging)', role: 'ลดอักเสบระยะสั้น 1–3 เดือน' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'กรณีคุมไม่สนิทหรือใช้ MTX ไม่ได้ ให้เสริม/เปลี่ยนเป็น csDMARD ตัวอื่น (Triple therapy: MTX + SSZ + HCQ หรือ Leflunomide)',
          drugs: [
            { id: 'msk-ssz-lef', name: 'Sulfasalazine / Leflunomide', role: 'csDMARD เสริมหรือทดแทน' },
            { id: 'msk-hcq', name: 'Hydroxychloroquine (HCQ)', role: 'Mild RA / ร่วมใน Triple therapy' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'Moderate–Severe RA ที่ดื้อต่อ MTX/csDMARD ให้เพิ่ม Biologic DMARDs (คัดกรอง TB & HBV ก่อนเริ่มยาเสมอ!)',
          drugs: [
            { id: 'msk-biologics', name: 'TNF-i (Adalimumab / Etanercept / Infliximab)', role: '1st Biologic หลังดื้อ MTX' },
            { id: 'msk-biologics', name: 'Rituximab', role: 'Anti-CD20 กรณีดื้อ TNF-i' }
          ]
        }
      ]
    },

    'msk-oa': {
      patho: 'ความเสื่อมของกระดูกอ่อนข้อ (Degenerative wear-and-tear + Chondrocyte matrix breakdown) ทำให้ผิวข้อสึก ช่องข้อแคบไม่สมมาตร กระดูกใต้ข้อหนาตัว (Subchondral sclerosis/cyst) และงอกเป็นกระดูกงอก (Osteophytes — Heberden/Bouchard nodes)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'ลดน้ำหนัก + กายภาพเพิ่มกำลังกล้ามเนื้อต้นขา + ยาทา Topical NSAIDs (ปลอดภัยสุดในข้อเข่า/มือ) หรือ Paracetamol',
          drugs: [
            { id: 'msk-topical', name: 'Topical Diclofenac / Piroxicam Gel', role: '1st line ข้อเข่า/มือ (ปลอดภัยสุด)' },
            { id: 'cns-pcm', name: 'Paracetamol', role: 'ลดปวดพื้นฐาน' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'หากยาทาไม่พอ ให้ Oral NSAIDs ขนาดต่ำสุดระยะสั้น (ถ้าเสี่ยง GI bleed เลือก COX-2 inhibitor หรือบวก PPI)',
          drugs: [
            { id: 'msk-nsaid-nonsel', name: 'Naproxen / Ibuprofen', role: 'Oral NSAID ระยะสั้น' },
            { id: 'msk-cox2', name: 'Celecoxib / Etoricoxib', role: 'ลดเสี่ยงแผลกระเพาะ' },
            { id: 'gi-ppi', name: 'Omeprazole (PPI)', role: 'คู่กับ NSAIDs ในผู้เสี่ยงสูง' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'ฉีดสเตียรอยด์เข้าข้อเมื่อปวดบวมกำเริบ · ปวดเรื้อรังใช้ Duloxetine · ข้อเสื่อมรุนแรงผ่าตัดเปลี่ยนข้อ (TKA/THA)',
          drugs: [
            { id: 'endo-steroids', name: 'Intra-articular Steroid', role: 'ลดปวดกำเริบชั่วคราว' },
            { id: 'cns-ssri', name: 'Duloxetine (SNRI)', role: 'ปวด OA เรื้อรังหลายข้อ' }
          ]
        }
      ]
    },

    'msk-as': {
      patho: 'Seronegative spondyloarthritis ที่สัมพันธ์แน่นกับ HLA-B27 เกิดการอักเสบที่จุดเกาะเอ็น (Enthesitis) และข้อกระเบนเหน็บ (Sacroiliitis) ตามด้วยการสร้างกระดูกใหม่เชื่อมกระดูกสันหลัง (Syndesmophytes → Bamboo spine) ปวดหลังแบบ Inflammatory (ดีขึ้นเมื่อขยับ)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'กายภาพยืดเหยียดกระดูกสันหลัง + Oral NSAIDs ต่อเนื่อง (ตอบสนองดีมากเป็นเอกลักษณ์ของ Axial SpA)',
          drugs: [
            { id: 'msk-nsaid-nonsel', name: 'Naproxen / Diclofenac', role: '1st line คุมปวดและตึงหลัง' },
            { id: 'msk-cox2', name: 'Celecoxib / Etoricoxib', role: 'ทางเลือกเมื่อกินระยะยาว' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'ถ้ายังมี Axial active disease หลังลอง NSAIDs ≥ 2 ตัว ให้ข้ามไปใช้ TNF-α inhibitor ทันที (csDMARD ไม่ได้ผลใน Axial disease)',
          drugs: [
            { id: 'msk-biologics', name: 'TNF-i (Adalimumab / Etanercept / Infliximab)', role: '1st Biologic ใน Axial SpA' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'ถ้ามีข้อส่วนปลายอักเสบร่วม (Peripheral arthritis) ใช้ Sulfasalazine · ดื้อ TNF-i เปลี่ยนเป็น IL-17i (Secukinumab)',
          drugs: [
            { id: 'msk-ssz-lef', name: 'Sulfasalazine (SSZ)', role: 'เฉพาะ Peripheral arthritis ร่วม' },
            { name: 'IL-17 Inhibitor (Secukinumab)', role: 'กรณีดื้อ TNF-i' }
          ]
        }
      ]
    },

    'msk-psa': {
      patho: 'กลุ่ม Spondyloarthritis (HLA-B27+): Psoriatic arthritis เกิดจากภูมิคุ้มกัน (IL-17/23, TNF-α) ทำลายทั้งผิวหนัง/เล็บและข้อ (Dactylitis นิ้วไส้กรอก, DIP, Pencil-in-cup) · Reactive arthritis เกิดหลังติดเชื้อทางเดินอาหาร/Chlamydia (ข้ออักเสบ + ตาแดง + ท่อปัสสาวะอักเสบ)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'อาการน้อย/Reactive arthritis เริ่ม NSAIDs + รักษาเชื้อต้นเหตุ (เช่น Azithromycin/Doxycycline ถ้าติด Chlamydia) · ผื่นสะเก็ดเงินใช้ยาทาสเตียรอยด์',
          drugs: [
            { id: 'msk-nsaid-nonsel', name: 'Naproxen / Ibuprofen', role: '1st line ลดปวดข้อ & Enthesitis' },
            { id: 'derm-steroid', name: 'Topical Corticosteroids', role: 'คุมผื่น Psoriasis' },
            { id: 'macro', name: 'Azithromycin / Doxycycline', role: 'เฉพาะ Reactive จาก Chlamydia' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'PsA ที่มีข้ออักเสบหลายข้อ/กัดกร่อน หรือ Reactive เรื้อรัง (>6 เดือน) ให้เริ่ม csDMARD',
          drugs: [
            { id: 'msk-mtx', name: 'Methotrexate (MTX)', role: 'ได้ผลทั้งผิวหนังและข้อใน PsA' },
            { id: 'msk-ssz-lef', name: 'Sulfasalazine / Leflunomide', role: 'ทางเลือก csDMARD' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'PsA รุนแรง, Dactylitis/Axial เด่น หรือดื้อ csDMARD ให้เปลี่ยนเป็น Biologics (TNF-i / IL-17i)',
          drugs: [
            { id: 'msk-biologics', name: 'TNF-i (Adalimumab / Etanercept)', role: 'คุมทั้งข้อ ผิวหนัง และกระดูกสันหลัง' }
          ]
        }
      ]
    },

    'msk-sle': {
      patho: 'Systemic autoimmune disease (Type III Immune complex deposition + Type II Ab) สร้าง Autoantibodies ต่อนิวเคลียส (ANA, Anti-dsDNA, Anti-Sm) ตกตะกอนกระตุ้น Complement (C3/C4 ต่ำ) ทำลายหลายระบบ ทั้งผิวหนัง (Malar rash), ข้อ, ไต (Lupus nephritis), เลือด และสมอง',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'Hydroxychloroquine เป็นยาพื้นฐานที่ผู้ป่วย SLE ทุกรายต้องได้รับ (ลดกำเริบ/ลดตาย · ตรวจตาประจำปี) + กันแดด + NSAIDs/Steroid ขนาดต่ำ',
          drugs: [
            { id: 'msk-hcq', name: 'Hydroxychloroquine (HCQ)', role: 'Mandatory ใน SLE ทุกราย' },
            { id: 'endo-steroids', name: 'Prednisolone / IV Methylpred', role: 'คุม Flare ตามความรุนแรง' },
            { id: 'derm-steroid', name: 'Topical Steroid', role: 'คุมผื่นผิวหนัง (Malar/Discoid)' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'Organ-threatening (เช่น Lupus Nephritis Class III/IV): Induction ด้วย High-dose Steroid + MMF หรือ Cyclophosphamide · ระยะคุมโรคใช้ MMF/AZA',
          drugs: [
            { id: 'msk-mmf-aza', name: 'Mycophenolate Mofetil (MMF)', role: '1st line Lupus Nephritis (Induction/Maint)' },
            { id: 'msk-mmf-aza', name: 'Azathioprine (AZA)', role: 'Steroid-sparing & ปลอดภัยในตั้งครรภ์' },
            { id: 'msk-mtx', name: 'Methotrexate', role: 'กรณีเด่นข้ออักเสบ/ผิวหนัง' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'Refractory SLE / Nephritis ดื้อยา พิจารณา Calcineurin inhibitor (Tacrolimus), Rituximab หรือ Belimumab',
          drugs: [
            { id: 'msk-cni', name: 'Tacrolimus / Cyclosporine', role: 'เสริมใน Refractory Lupus Nephritis' },
            { id: 'msk-biologics', name: 'Rituximab', role: 'Refractory SLE / Heme / CNS' }
          ]
        }
      ]
    },

    'msk-ssc': {
      patho: 'ความผิดปกติของหลอดเลือดฝอย (Vasculopathy) + Autoimmunity (Anti-Scl-70 ใน Diffuse, Anti-centromere ใน Limited/CREST) กระตุ้น Fibroblast สร้างคอลลาเจนสะสมเกินจนผิวหนังแข็งตึง (Sclerodactyly) และเกิดพังผืดในปอด (ILD), หลอดอาหาร และไต (Scleroderma renal crisis)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'รักษาตามอวัยวะเด่น: Raynaud ใช้ CCB · GERD/หลอดอาหารใช้ PPI · Scleroderma Renal Crisis ต้องให้ ACEi ทันที (ห้ามให้ High-dose Steroid)',
          drugs: [
            { id: 'repro-tocolytic', name: 'Nifedipine (DHP-CCB)', role: '1st line Raynaud phenomenon' },
            { id: 'gi-ppi', name: 'Omeprazole (PPI)', role: 'คุม GERD & ป้องกันหลอดอาหารตีบ' },
            { name: 'Captopril / Enalapril (ACEi)', role: 'Life-saving ใน Renal Crisis' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'กรณีปอดเป็นพังผืด (SSc-ILD) หรือผิวหนังแข็งลุกลามเร็ว ให้ยากดภูมิคุ้มกัน MMF หรือ Methotrexate',
          drugs: [
            { id: 'msk-mmf-aza', name: 'Mycophenolate Mofetil (MMF)', role: '1st line SSc-ILD & ผิวหนังลุกลาม' },
            { id: 'msk-mtx', name: 'Methotrexate (MTX)', role: 'Early diffuse cutaneous SSc' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'กรณี ILD ลุกลามดื้อยาใช้ Rituximab / Nintedanib · Pulmonary arterial HTN (PAH) ใช้ PDE-5i / Endothelin blocker',
          drugs: [
            { id: 'msk-biologics', name: 'Rituximab', role: 'Refractory SSc-ILD / Skin' },
            { name: 'Sildenafil / Bosentan', role: 'Severe Raynaud / PAH' }
          ]
        }
      ]
    },

    'msk-dmpm': {
      patho: 'Idiopathic inflammatory myopathy: Dermatomyositis (CD4+/Complement ทำลายเส้นเลือดฝอยกล้ามเนื้อ+ผิวหนัง เกิด Gottron papules, Heliotrope rash, เสี่ยงมะเร็งซ่อนเร้น) · Polymyositis (CD8+ T-cell ทำลายกล้ามเนื้อโดยตรง) ทำให้อ่อนแรงกล้ามเนื้อต้นแขน-ต้นขาและ CK พุ่งสูง',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'High-dose Oral Corticosteroid เป็นยาหลัก (คู่กับตรวจคัดกรองมะเร็งตามอายุใน Dermatomyositis เสมอ)',
          drugs: [
            { id: 'endo-steroids', name: 'Prednisolone (1 mg/kg/day)', role: '1st line ลดกล้ามเนื้ออักเสบ' },
            { id: 'derm-steroid', name: 'Topical Steroid + กันแดด', role: 'คุมผื่น Dermatomyositis' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'เริ่ม Steroid-sparing agent ตั้งแต่ต้นหรือเมื่อลดสเตียรอยด์ไม่ได้ (MTX หรือ Azathioprine; ผื่นเด่นเสริม HCQ)',
          drugs: [
            { id: 'msk-mtx', name: 'Methotrexate (MTX)', role: 'Steroid-sparing หลัก' },
            { id: 'msk-mmf-aza', name: 'Azathioprine / MMF', role: 'Steroid-sparing (MMF เด่นถ้ามี ILD)' },
            { id: 'msk-hcq', name: 'Hydroxychloroquine', role: 'คุมผื่นผิวหนังดื้อยา' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'กรณีกลืนลำบาก/หายใจอ่อนแรง หรือดื้อยา ให้ IVIG, Rituximab หรือ Calcineurin inhibitor',
          drugs: [
            { name: 'IVIG', role: 'Refractory / กลืนลำบากรุนแรง' },
            { id: 'msk-biologics', name: 'Rituximab', role: 'Refractory myositis' },
            { id: 'msk-cni', name: 'Tacrolimus', role: 'Myositis + ILD (Anti-synthetase)' }
          ]
        }
      ]
    },

    'msk-gca': {
      patho: 'Large-vessel granulomatous vasculitis (มี Giant cells อักเสบผนังหลอดเลือดแดงใหญ่): GCA พบในอายุ >50 ปี ปวดขมับ กรามล้า เสี่ยงตาบอดถาวรจาก Anterior ischemic optic neuropathy · Takayasu พบในหญิงเอเชีย <40 ปี ชีพจรแขนหาย/ความดันสองข้างต่างกัน',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'สงสัย GCA ให้ High-dose Steroid ทันทีห้ามรอผล Biopsy! (ถ้ามีอาการทางตาให้ IV Pulse Methylprednisolone ทันทีเพื่อกู้สายตา)',
          drugs: [
            { id: 'endo-steroids', name: 'Prednisolone / IV Methylprednisolone', role: 'ให้ทันทีห้ามรอ Temporal biopsy' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'Steroid-sparing ลดการกลับเป็นซ้ำ (Tocilizumab ใน GCA · MTX/AZA/MMF ใน Takayasu)',
          drugs: [
            { name: 'Tocilizumab (Anti-IL-6)', role: 'Steroid-sparing ดีที่สุดใน GCA' },
            { id: 'msk-mtx', name: 'Methotrexate (MTX)', role: 'Steroid-sparing ใน Takayasu / GCA' },
            { id: 'msk-mmf-aza', name: 'Azathioprine / MMF', role: 'ทางเลือกใน Takayasu' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'ป้องกันภาวะแทรกซ้อนจากสเตียรอยด์ระยะยาว (กระดูกพรุน) และพิจารณา TNF-i ใน Takayasu ดื้อยา',
          drugs: [
            { id: 'msk-biologics', name: 'TNF-i (Infliximab / Adalimumab)', role: 'Refractory Takayasu arteritis' },
            { id: 'msk-bisphos', name: 'Alendronate (Bisphosphonate)', role: 'ป้องกันกระดูกพรุนจากสเตียรอยด์' }
          ]
        }
      ]
    },

    'msk-anca': {
      patho: 'Small-vessel vasculitis: ANCA-associated (GPA/c-ANCA, MPA/p-ANCA, EGPA) ทำลายผนังหลอดเลือดฝอยโดยไม่มี Immune complex (Pauci-immune) เกิดไตอักเสบ RPGN และเลือดออกในปอด · IgA Vasculitis (HSP) เกิดจาก IgA ตกตะกอนในผิวหนัง (Palpable purpura ที่ขา) ข้อ ลำไส้ และไต',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'ANCA รุนแรง: Induction ด้วย High-dose Steroid + Rituximab (หรือ Cyclophosphamide) · HSP ส่วนใหญ่หายเอง รักษาประคับประคอง/NSAIDs',
          drugs: [
            { id: 'endo-steroids', name: 'IV Methylprednisolone → Prednisolone', role: 'ANCA induction & HSP ปวดท้องรุนแรง' },
            { id: 'msk-biologics', name: 'Rituximab', role: '1st line Induction & Maint ใน ANCA' },
            { id: 'msk-nsaid-nonsel', name: 'Ibuprofen / Naproxen', role: 'คุมปวดข้อใน HSP (ถ้าไตปกติ)' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'ระยะคุมโรค (Maintenance) ใน ANCA เพื่อป้องกันกำเริบ + ให้ TMP-SMX ป้องกันปอดอักเสบ PCP ระหว่างกดภูมิสูง',
          drugs: [
            { id: 'msk-mmf-aza', name: 'Azathioprine / MMF', role: 'Maintenance ใน ANCA' },
            { id: 'msk-mtx', name: 'Methotrexate', role: 'Non-severe ANCA (ถ้าไตปกติ)' },
            { id: 'tmpsmx', name: 'TMP-SMX', role: 'ป้องกัน PJP ระหว่าง Induction' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'กรณี ANCA มีเลือดออกในปอดรุนแรง/ไตวายวิกฤต (Cr > 5.7) พิจารณา Plasmapheresis หรือ Cyclophosphamide',
          drugs: [
            { name: 'Cyclophosphamide + PLEX', role: 'Life-threatening RPGN / DAH' }
          ]
        }
      ]
    },

    'msk-osteo': {
      patho: 'ความไม่สมดุลระหว่างการสลายกระดูก (Osteoclasts > Osteoblasts) จากภาวะขาด Estrogen หลังหมดประจำเดือน, อายุมาก หรือใช้ Steroid ทำให้มวลกระดูกลดลง (T-score ≤ -2.5) โครงสร้างกระดูกพรุนและหักง่าย (สะโพก หลัง ข้อมือ)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'Oral Bisphosphonates เป็นยาหลัก (กินตอนเช้าท้องว่าง + ดื่มน้ำมาก ๆ + นั่งตัวตรง ≥30 นาที) คู่กับ Calcium + Vitamin D + ออกกำลังลงน้ำหนัก',
          drugs: [
            { id: 'msk-bisphos', name: 'Alendronate / Risedronate', role: '1st line ยับยั้ง Osteoclast' },
            { name: 'Calcium + Vitamin D', role: 'พื้นฐานในผู้ป่วยทุกราย' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'กรณีมีแผลหลอดอาหาร/กินยาลำบาก เปลี่ยนเป็น IV Zoledronic acid (ปีละ 1 ครั้ง) หรือ Denosumab (SC ทุก 6 เดือน — ใช้ได้ใน CKD)',
          drugs: [
            { id: 'msk-bisphos', name: 'IV Zoledronic Acid', role: 'ฉีดปีละครั้งเมื่อทนยากินไม่ได้' },
            { name: 'Denosumab (RANKL Ab)', role: 'ใช้ได้ใน CKD eGFR < 35' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'กระดูกพรุนรุนแรงมาก (หักหลายตำแหน่ง/T-score < -3.0): ใช้ยากระตุ้นสร้างกระดูก (Anabolic) หรือ SERM (Raloxifene)',
          drugs: [
            { name: 'Teriparatide / Romosozumab', role: 'Anabolic สร้างกระดูกใหม่' },
            { name: 'Raloxifene (SERM)', role: 'ลดเสี่ยงกระดูกสันหลังหัก + มะเร็งเต้านม' }
          ]
        }
      ]
    },

    'msk-rickets': {
      patho: 'Osteomalacia/Rickets: ขาด Vitamin D หรือฟอสเฟต ทำให้การเกาะแคลเซียมใน Osteoid ล้มเหลว กระดูกนิ่ม โก่งงอ (ขาโก่ง, Rachitic rosary, Looser zones) · Paget disease: Osteoclast ทำงานคลั่งตามด้วย Osteoblast สร้างกระดูกผิดรูปหนาและเปราะ (ALP สูงเดี่ยว Ca/PO4 ปกติ)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'Rickets/Osteomalacia: ให้ Vitamin D + Calcium ทดแทน · Paget disease ที่มีอาการ/ALP สูง: ให้ Bisphosphonate (Zoledronic acid ดีสุด)',
          drugs: [
            { name: 'Cholecalciferol (Vit D3) / Ergocalciferol', role: '1st line Rickets / Osteomalacia' },
            { id: 'msk-bisphos', name: 'IV Zoledronic Acid / Alendronate', role: '1st line Paget disease' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'กรณีเป็น CKD หรือขาด 1α-hydroxylase (Vitamin D-dependent rickets) ต้องให้ Active Vitamin D (Calcitriol)',
          drugs: [
            { name: 'Calcitriol (Active Vit D)', role: 'CKD / 1α-hydroxylase deficiency' },
            { id: 'msk-nsaid-nonsel', name: 'NSAIDs / Paracetamol', role: 'ลดปวดกระดูกใน Paget' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'กรณี Paget ที่ใช้ Bisphosphonate ไม่ได้ให้ Calcitonin · ขาโก่งรุนแรงมากในเด็กหลังแก้ Vit D พิจารณาผ่าตัดจัดแนวกระดูก',
          drugs: [
            { name: 'Calcitonin', role: 'ทางเลือก Paget เมื่อห้าม Bisphosphonate' }
          ]
        }
      ]
    },

    'msk-compartment': {
      patho: 'ความดันภายในโพรงกล้ามเนื้อ (Fascial compartment) พุ่งสูง (หลังกระดูกหัก/บาดเจ็บ/เข้าเฝือกแน่น) จนเกิน Capillary perfusion pressure (ΔP < 30 mmHg) ทำให้กล้ามเนื้อและเส้นประสาทขาดเลือดตาย เกิด Pain out of proportion และปวดมากเมื่อยืดนิ้ว (Passive stretch)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'ตัดเฝือก/ผ้าพันออกทุกชั้นทันที + วางแขนขาระดับหัวใจ (ห้ามยกสูง/ห้ามประคบเย็น) + ส่งผ่าตัด Emergent Fasciotomy ทันที!',
          drugs: [
            { name: 'Emergent Fasciotomy', role: 'Definitive Tx ทันที (ห้ามรอ Pulse หาย)' },
            { id: 'cns-opioids', name: 'IV Morphine / Fentanyl', role: 'คุมปวดระหว่างเตรียมผ่าตัด' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'ให้สารน้ำ IV เพียงพอเพื่อป้องกัน Acute Kidney Injury จาก Rhabdomyolysis (Myoglobinuria)',
          drugs: [
            { name: 'Aggressive IV Crystalloid (NSS)', role: 'ป้องกันไตวายจาก Rhabdomyolysis' },
            { id: 'er-ca-bicarb', name: 'Sodium Bicarbonate', role: 'Alkalinize urine เมื่อ Rhabdo รุนแรง' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'ให้ยาปฏิชีวนะป้องกันการติดเชื้อรอบการผ่าตัดเปิดแผล (Open wound) และปิดแผลระยะหลัง (Delayed primary closure)',
          drugs: [
            { id: 'ceph1', name: 'IV Cefazolin', role: 'Prophylaxis รอบการผ่าตัด' }
          ]
        }
      ]
    },

    'msk-hnp': {
      patho: 'หมอนรองกระดูกสันหลังเคลื่อน (Herniated nucleus pulposus — พบบ่อยสุดที่ L4-L5, L5-S1) กดทับรากประสาททำให้ปวดร้าวลงขา (Sciatica), SLR positive, ชาและอ่อนแรงตาม Dermatome/Myotome · ต้องคัดกรอง Red flags (Cauda equina, มะเร็ง, ติดเชื้อ) เสมอ',
      tx: [
        {
          line: 1, title: '1st Line',
          note: '80–90% ดีขึ้นเองใน 4–6 สัปดาห์: ให้ทำกิจกรรมเบา ๆ (ห้ามนอนติดเตียงนาน) + NSAIDs + Muscle relaxant ระยะสั้น',
          drugs: [
            { id: 'msk-nsaid-nonsel', name: 'Naproxen / Ibuprofen', role: '1st line ลดปวดและอักเสบรากประสาท' },
            { id: 'msk-relax', name: 'Orphenadrine / Tolperisone / Tizanidine', role: 'คลายกล้ามเนื้อหลังเกร็งระยะสั้น' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'หากมีอาการปวดร้าวแบบเส้นประสาทเด่น (Neuropathic pain) เสริม Gabapentinoids หรือทำกายภาพบำบัด',
          drugs: [
            { id: 'msk-neuropathic', name: 'Gabapentin / Pregabalin', role: 'ลดปวดร้าวลงขา (Sciatica)' },
            { id: 'msk-cox2', name: 'Celecoxib / Etoricoxib', role: 'ทางเลือกเมื่อเสี่ยง GI bleed' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'ปวดไม่ดีขึ้นหลัง 6 wk หรือมีกล้ามเนื้ออ่อนแรงลุกลาม/Cauda equina → ฉีด Epidural steroid หรือผ่าตัด Discectomy',
          drugs: [
            { id: 'endo-steroids', name: 'Epidural Steroid Injection', role: 'ลดอักเสบรากประสาทเฉพาะจุด' },
            { name: 'Microdiscectomy', role: 'ผ่าตัดเมื่อมี Red flags / ดื้อยา' }
          ]
        }
      ]
    },

    'msk-necfasc': {
      patho: 'Necrotizing Fasciitis: การติดเชื้อแบคทีเรียลุกลามเร็วตามชั้น Fascia (Type I Polymicrobial / Type II GAS) หลั่งสารพิษทำลายหลอดเลือดจนเนื้อตาย ปวดรุนแรงเกินรอยโรค (Pain out of proportion), ตุ่มพองสีม่วง, กดมีเสียงกรอบแกรบ · Osteomyelitis: เชื้อเข้ากระดูกเกิดเนื้อตาย (Sequestrum)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'Necrotizing Fasciitis: ผ่าตัดเปิดตัดเนื้อตายฉุกเฉินทันที + IV Broad-spectrum (Vancomycin + Meropenem/Pip-Tazo) + Clindamycin ยับยั้งสารพิษ!',
          drugs: [
            { id: 'vanco', name: 'IV Vancomycin', role: 'ครอบคลุม MRSA' },
            { id: 'mero-imi', name: 'IV Meropenem', role: 'ครอบคลุม Gram-neg & Anaerobe' },
            { id: 'clinda', name: 'IV Clindamycin', role: 'ยับยั้ง Exotoxin (Antitoxin effect!)' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'Osteomyelitis (ให้ยานาน 4–6 wk): ครอบคลุม S. aureus (Cloxacillin/Cefazolin ถ้า MSSA, Vancomycin ถ้า MRSA) · แผลเบาหวานเพิ่ม Ceftriaxone/FQ',
          drugs: [
            { id: 'cloxa', name: 'IV Cloxacillin / Cefazolin', role: 'MSSA Osteomyelitis (4–6 wk)' },
            { id: 'ceph3', name: 'IV Ceftriaxone / Cefepime', role: 'Diabetic foot / Gram-neg OM' },
            { id: 'fq', name: 'Ciprofloxacin / Levofloxacin', role: 'ยากินต่อใน Gram-neg OM' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'กรณี GAS Toxic Shock Syndrome เสริม IVIG · ดื้อ Vancomycin เปลี่ยนเป็น Linezolid + ผ่าตัด Debridement ซ้ำ',
          drugs: [
            { id: 'linezolid', name: 'Linezolid', role: 'MRSA + ยับยั้ง Toxin เมื่อแพ้/ดื้อ Vanco' },
            { name: 'IVIG + Serial Surgical Debridement', role: 'GAS Toxic Shock / Necrotizing' }
          ]
        }
      ]
    },

    /* ======================== 4. HEME & ID (10) ======================== */
    'heme-ida-thal': {
      patho: 'IDA: ขาดธาตุเหล็ก (เสียเลือดเรื้อรังในทางเดินอาหาร/ประจำเดือน หรือรับไม่พอ) ทำให้สร้าง Heme ไม่ได้ เกิด Microcytic hypochromic anemia + RDW สูง + Ferritin ต่ำ · Thalassemia: กลายพันธุ์ยีน Globin chain (α/β) ทำให้สายโกลบินไม่สมดุล เม็ดเลือดแดงแตกง่าย เกิด Extramedullary hematopoiesis (หน้าตาธาลัสซีเมีย ตับม้ามโต) + เหล็กเกิน',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'IDA: กินธาตุเหล็ก (Ferrous sulfate/fumarate) ต่อเนื่อง 3–6 เดือนหลัง Hb ปกติเพื่อเติม Ferritin + หาสาเหตุเสียเลือด · Thalassemia: Folic acid + เติมเลือดเมื่อซีดตามเกณฑ์',
          drugs: [
            { id: 'heme-iron', name: 'Ferrous Sulfate / Ferrous Fumarate', role: '1st line IDA (กินคู่ Vit C ดูดซึมดี)' },
            { id: 'heme-folate-b12', name: 'Folic Acid', role: '1st line เสริมใน Thalassemia ทุกราย' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'IDA ที่ทนยากินไม่ได้/ดูดซึมไม่ได้ (เช่น IBD, CKD) ให้ IV Iron · Thalassemia ที่เติมเลือดบ่อย (Ferritin >1,000) ต้องให้ยาขับเหล็ก',
          drugs: [
            { id: 'heme-iron', name: 'IV Iron (Iron Sucrose / Ferric Carboxymaltose)', role: 'เมื่อกินไม่ได้หรือดูดซึมไม่ดี' },
            { name: 'Deferasirox / Deferiprone / Deferoxamine', role: 'Iron chelator ใน Thalassemia' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'IDA ซีดวิกฤต/หัวใจล้มเหลวเติม PRC · Thalassemia รุนแรงพิจารณา Splenectomy (ฉีดวัคซีนก่อน) หรือปลูกถ่ายไขกระดูก (HSCT)',
          drugs: [
            { name: 'PRC Transfusion / HSCT', role: 'ซีดรุนแรงมาก / รักษาหายขาดใน Thal major' }
          ]
        }
      ]
    },

    'heme-megaloblastic': {
      patho: 'ขาด Vitamin B12 (จาก Pernicious anemia, ตัดกระเพาะ, กินมังสวิรัติเคร่งครัด, Metformin) หรือ Folate ทำให้การสังเคราะห์ DNA ช้าลง (Nuclear-cytoplasmic asynchrony) เกิดเม็ดเลือดแดงตัวโต (MCV >100) และ Hypersegmented neutrophils · ขาด B12 ทำให้ Methylmalonic acid คั่ง ทำลายไขสันหลัง (Subacute combined degeneration)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'ให้ Vitamin B12 ทดแทน (ฉีด IM ถ้ามีอาการทางระบบประสาทหรือดูดซึมไม่ได้) + Folic acid (ห้ามให้ Folate เดี่ยวโดยไม่เช็ก B12 เพราะจะบังอาการซีดแต่ระบบประสาทพังต่อ!)',
          drugs: [
            { id: 'heme-folate-b12', name: 'Vitamin B12 (Cyanocobalamin IM/PO)', role: '1st line B12 deficiency' },
            { id: 'heme-folate-b12', name: 'Folic Acid (1–5 mg/day)', role: '1st line Folate deficiency' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'ติดตามภาวะ Hypokalemia ในช่วง 48 ชม.แรกหลังเติม B12 (เพราะไขกระดูกสร้างเม็ดเลือดใหม่เร็วดึง K⁺ เข้าเซลล์)',
          drugs: [
            { name: 'Oral / IV Potassium (KCl)', role: 'แก้ Hypokalemia ช่วงเริ่มรักษา' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'กรณีซีดรุนแรงจนมีอาการหัวใจขาดเลือด/หัวใจล้มเหลว ค่อย ๆ เติม PRC ช้า ๆ (ระวัง Volume overload)',
          drugs: [
            { name: 'Slow PRC Transfusion', role: 'เฉพาะซีดรุนแรงมี Hemodynamic compromise' }
          ]
        }
      ]
    },

    'heme-hemolytic': {
      patho: 'เม็ดเลือดแดงแตกอายุสั้นลง (Reticulocyte ↑, LDH ↑, Indirect bilirubin ↑, Haptoglobin ↓): Warm AIHA เกิดจาก IgG จับ RBC ถูกม้ามทำลาย (Extravascular) · G6PD deficiency ขาด NADPH ทำให้ RBC ทน Oxidative stress (ยา/ถั่วปากอ้า/ติดเชื้อ) ไม่ได้ เกิด Heinz bodies และ Intravascular hemolysis (ปัสสาวะสีโค้ก)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'Warm AIHA: High-dose Steroid + Folic acid · G6PD: หยุดยา/สิ่งกระตุ้นทันที (เลี่ยง TMP-SMX, Dapsone, Primaquine, Nitrofurantoin) + Hydration',
          drugs: [
            { id: 'endo-steroids', name: 'Prednisolone (1 mg/kg/day)', role: '1st line Warm AIHA' },
            { id: 'heme-folate-b12', name: 'Folic Acid', role: 'รองรับไขกระดูกสร้าง RBC เพิ่ม' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'Warm AIHA ดื้อสเตียรอยด์ หรือ Cold AIHA: ให้ Rituximab · หรือพิจารณา Splenectomy ใน Warm AIHA',
          drugs: [
            { id: 'msk-biologics', name: 'Rituximab', role: '2nd line Warm AIHA / 1st line Cold AIHA' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'AIHA ดื้อยามากใช้ยากดภูมิคุ้มกัน (Azathioprine / MMF / Cyclosporine) หรือ IVIG ชั่วคราวเมื่อซีดวิกฤต',
          drugs: [
            { id: 'msk-mmf-aza', name: 'Azathioprine / MMF', role: 'Refractory AIHA' },
            { id: 'msk-cni', name: 'Cyclosporine', role: 'Refractory AIHA' }
          ]
        }
      ]
    },

    'heme-itp': {
      patho: 'ITP: Autoantibody (Anti-GPIIb/IIIa) จับเกล็ดเลือดและถูกม้ามทำลาย (Isolated thrombocytopenia, PT/aPTT ปกติ) · DIC: กระตุ้นระบบแข็งตัวของเลือดทั่วร่างกาย (จาก Sepsis/OB/มะเร็ง) เกิด Microthrombi อุดตันอวัยวะจนใช้เกล็ดเลือดและ Clotting factors หมด (PT/aPTT ยืด, Fibrinogen ต่ำ, D-dimer สูง, เลือดออกทั่วตัว)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'ITP (เกล็ดเลือด <30,000 หรือเลือดออก): Corticosteroid (ถ้าเลือดออกรุนแรง/ฉุกเฉินบวก IVIG) · DIC: รักษาโรคต้นเหตุ (เช่น Sepsis) ทันที!',
          drugs: [
            { id: 'endo-steroids', name: 'Dexamethasone / Prednisolone', role: '1st line ITP' },
            { name: 'IVIG', role: 'ITP เลือดออกรุนแรง (เพิ่มเกล็ดเลือดเร็ว)' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'ITP เรื้อรัง/ดื้อสเตียรอยด์: TPO receptor agonist (Eltrombopag/Romiplostim) หรือ Rituximab · DIC เลือดออก: เติม FFP / Cryoprecipitate / Platelet',
          drugs: [
            { id: 'msk-biologics', name: 'Rituximab', role: '2nd line Persistent/Chronic ITP' },
            { name: 'Eltrombopag / Romiplostim', role: 'TPO-RA กระตุ้นสร้างเกล็ดเลือด' },
            { name: 'FFP / Cryoprecipitate / Platelet', role: 'เติมส่วนประกอบเลือดใน DIC ที่เลือดออก' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'ITP ดื้อยาทุกตัวพิจารณาตัดม้าม (Splenectomy หลัง >1 ปี) หรือยากดภูมิ Azathioprine / MMF',
          drugs: [
            { id: 'msk-mmf-aza', name: 'Azathioprine / MMF', role: '3rd line Refractory ITP' },
            { name: 'Splenectomy', role: 'Chronic refractory ITP' }
          ]
        }
      ]
    },

    'heme-leukemia-fn': {
      patho: 'Acute Leukemia: เซลล์ต้นกำเนิดเม็ดเลือดกลายพันธุ์แบ่งตัวไม่หยุดเป็น Blasts (≥20% ในไขกระดูก) เบียดบังเม็ดเลือดปกติเกิดซีด ติดเชื้อ เลือดออก · Febrile Neutropenia (ANC < 500 + ไข้ ≥38.3°C): ภาวะฉุกเฉินที่เสี่ยงติดเชื้อ Gram-negative/Pseudomonas ลุกลามเสียชีวิตในไม่กี่ชั่วโมง',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'Febrile Neutropenia: เจาะ Hemoculture แล้วให้ IV Antipseudomonal Beta-lactam ภายใน 1 ชั่วโมง! (Cefepime หรือ Meropenem หรือ Pip-Tazo)',
          drugs: [
            { id: 'ceph45', name: 'IV Cefepime', role: '1st line Empirical Febrile Neutropenia' },
            { id: 'mero-imi', name: 'IV Meropenem / Imipenem', role: '1st line โดยเฉพาะถ้า Septic shock' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'เพิ่ม Vancomycin เมื่อสงสัย MRSA (สายสวนติดเชื้อ/ปอดอักเสบ/ช็อก/ผิวหนังอักเสบ) + พิจารณา G-CSF ในกลุ่มเสี่ยงสูง',
          drugs: [
            { id: 'vanco', name: 'IV Vancomycin', role: 'เพิ่มเมื่อสงสัย MRSA / Line infection' },
            { id: 'heme-gcsf', name: 'Filgrastim (G-CSF)', role: 'กระตุ้น Neutrophil ในกลุ่ม High-risk' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'ไข้ไม่ลงหลัง 4–7 วันให้ยาฆ่าเชื้อราครอบคลุม Mold (Voriconazole / Caspofungin / Liposomal Ampho B) + กัน Tumor Lysis Syndrome ด้วย Allopurinol',
          drugs: [
            { id: 'echino', name: 'Caspofungin / Micafungin', role: 'Empirical Antifungal ในไข้ดื้อ Abx' },
            { id: 'azole', name: 'Voriconazole', role: 'ครอบคลุม Invasive Aspergillosis' },
            { id: 'msk-xoi', name: 'Allopurinol', role: 'ป้องกัน Tumor Lysis Syndrome (TLS)' }
          ]
        }
      ]
    },

    'id-sepsis': {
      patho: 'การตอบสนองของร่างกายต่อการติดเชื้อที่เสียสมดุล (Dysregulated host response) หลั่ง Cytokine storm ทำให้หลอดเลือดขยายตัวและรั่ว (Vasodilation & Capillary leak) เกิดความดันตก อวัยวะขาดเลือด (SOFA ≥ 2, Lactate สูง) และ Septic shock ที่ต้องใช้ Vasopressor',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'Hour-1 Bundle: เจาะ Lactate + Hemoculture → ให้ Broad-spectrum IV Abx ทันที + IV Crystalloid 30 mL/kg → ถ้า MAP < 65 เริ่ม Norepinephrine',
          drugs: [
            { id: 'mero-imi', name: 'IV Meropenem / Cefepime', role: 'Empirical Broad-spectrum Gram-neg' },
            { id: 'vanco', name: 'IV Vancomycin', role: 'ครอบคลุม MRSA ใน Septic shock' },
            { id: 'er-pressor', name: 'Norepinephrine', role: '1st line Vasopressor (เป้า MAP ≥65)' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'ถ้า MAP ยังไม่ถึง 65 แม้ Norepinephrine สูง ให้เสริม Vasopressin (ตัวที่ 2) และ IV Hydrocortisone (Refractory shock)',
          drugs: [
            { id: 'er-pressor', name: 'Vasopressin', role: '2nd line Vasopressor เสริม NE' },
            { id: 'endo-steroids', name: 'IV Hydrocortisone (200 mg/day)', role: 'Refractory septic shock' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'กรณีเชื้อดื้อยาหลายขนาน (CRE/MDR-AB) ใช้ Colistin / Ceftazidime-Avibactam · ถ้าหัวใจบีบตัวไม่ดีเสริม Dobutamine / Epinephrine',
          drugs: [
            { id: 'er-pressor', name: 'Epinephrine / Dobutamine', role: '3rd line / Septic cardiomyopathy' },
            { id: 'caz-avi', name: 'Ceftazidime-Avibactam / Colistin', role: 'MDR Gram-negative sepsis' }
          ]
        }
      ]
    },

    'id-dengue': {
      patho: 'ติดเชื้อ Dengue virus (มียุงลายเป็นพาหะ) ในการติดเชื้อซ้ำต่างซีโรไทป์เกิด Antibody-Dependent Enhancement (ADE) กระตุ้น Cytokine ทำลาย Endothelial glycocalyx ทำให้พลาสมารั่วออกนอกหลอดเลือดในช่วงไข้ลง (Critical phase: Hct พุ่ง เกล็ดเลือดตก น้ำในช่องปอด/ท้อง → Dengue Shock Syndrome)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'ไม่มียาต้านไวรัสเฉพาะ: รักษาประคับประคองด้วย ORS / สารน้ำ IV Crystalloid (NSS/RLS) ปรับตาม Hct และ Urine output + ลดไข้ด้วย Paracetamol เท่านั้น!',
          drugs: [
            { id: 'gi-ors-loperamide', name: 'ORS (Oral Rehydration Salts)', role: '1st line ในระยะไข้ที่ยังกินได้' },
            { id: 'cns-pcm', name: 'Paracetamol', role: 'ลดไข้ตัวเดียวที่ปลอดภัย (ห้าม NSAIDs/ASA!)' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'Dengue Shock Syndrome (DSS) ที่ช็อกไม่ตอบสนองต่อ Crystalloid: ให้ Colloid (Dextran-40 / 5% Albumin) ชั่วคราวและลดน้ำทันทีเมื่อเข้า Recovery phase',
          drugs: [
            { name: 'IV Crystalloid (NSS / RLS) → Colloid', role: 'กู้ช็อกใน Critical phase (ติดตาม Hct ถี่)' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'กรณีมีเลือดออกรุนแรง (Hct ตกแต่ยังช็อก) ให้เติมเลือด (PRC/FWB) · หยุดคลื่นไส้อาเจียนด้วย Ondansetron ได้',
          drugs: [
            { name: 'PRC / Whole Blood Transfusion', role: 'เฉพาะ Significant bleeding (Hct ตก)' },
            { id: 'gi-ondansetron', name: 'Ondansetron', role: 'ลดอาเจียนเมื่อกินน้ำไม่ได้' }
          ]
        }
      ]
    },

    'id-tb': {
      patho: 'สูดดมเชื้อ Mycobacterium tuberculosis (Acid-fast bacillus) เข้าปอด เชื้อทนการย่อยใน Macrophage จนเกิด Caseating granuloma (Ghon complex) ในระยะ Reactivation มักทำลายยอดปอด (Upper lobe cavity) ทำให้ไอเรื้อรัง ไอเป็นเลือด ไข้ต่ำตอนเย็น และน้ำหนักลด',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'สูตรมาตรฐาน 6 เดือน: 2HRZE (Intensive 2 เดือน) ตามด้วย 4HR (Continuation 4 เดือน) + ให้ Vitamin B6 ป้องกันปลายประสาทอักเสบจาก INH',
          drugs: [
            { id: 'tb-inh', name: 'Isoniazid (INH)', role: 'ฆ่าเชื้อหลัก (ระวังตับ/ปลายประสาท)' },
            { id: 'tb-rif', name: 'Rifampicin (RIF)', role: 'Sterilizing หลัก (CYP Inducer แรง)' },
            { id: 'tb-pza', name: 'Pyrazinamide (PZA)', role: '2 เดือนแรก (ระวังตับ/ยูริกสูง)' },
            { id: 'tb-emb', name: 'Ethambutol (EMB)', role: '2 เดือนแรก (ระวัง Optic neuritis)' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'กรณีตับอักเสบจากยา (DILI) ให้หยุดยาตับเป็นพิษแล้วใช้สูตรปลอดภัยชั่วคราว (เช่น Ethambutol + Levofloxacin + Amikacin) ก่อนค่อย ๆ Rechallenge',
          drugs: [
            { id: 'fq', name: 'Levofloxacin / Moxifloxacin', role: 'ทดแทนช่วง DILI & แกนหลัก MDR-TB' },
            { id: 'ag', name: 'Amikacin', role: 'สูตรสำรองเมื่อตับอักเสบรุนแรง' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'กรณีวัณโรคดื้อยาหลายขนาน (MDR-TB: ดื้อ INH + RIF) ใช้สูตร BPaLM / All-oral MDR regimen',
          drugs: [
            { id: 'beda', name: 'Bedaquiline', role: 'แกนหลัก MDR-TB (ระวัง QT ยาว)' },
            { id: 'linezolid', name: 'Linezolid', role: 'สูตร BPaLM (ระวังกดไขกระดูก)' },
            { id: 'clofa', name: 'Clofazimine', role: 'สูตร MDR-TB (ผิวสีคล้ำแดง)' }
          ]
        }
      ]
    },

    'id-hiv': {
      patho: 'Retrovirus HIV ทำลาย CD4+ T-lymphocytes อย่างต่อเนื่อง ทำให้ภูมิคุ้มกันชนิดพึ่งเซลล์ (CMI) บกพร่อง เมื่อ CD4 < 200 เสี่ยงติดเชื้อฉวยโอกาส (PJP, TB), CD4 < 100 (Toxo, Crypto), CD4 < 50 (CMV retinitis, MAC)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'เริ่มยาต้านไวรัส (ART) ทันทีในผู้ติดเชื้อทุกรายไม่ว่า CD4 เท่าไร: สูตรหลัก 2 NRTIs + 1 INSTI (TDF + 3TC/FTC + Dolutegravir)',
          drugs: [
            { id: 'hiv-art', name: 'TDF/TAF + 3TC/FTC + Dolutegravir (DTG)', role: '1st line ART มาตรฐานโลก' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'ป้องกัน/รักษาเชื้อฉวยโอกาสตามระดับ CD4: CD4 <200 ให้ TMP-SMX (กัน PJP & Toxo) · PJP รุนแรง (PaO₂ <70) บวก Prednisolone',
          drugs: [
            { id: 'tmpsmx', name: 'TMP-SMX', role: '1st line รักษา/ป้องกัน PJP & Toxo' },
            { id: 'endo-steroids', name: 'Prednisolone', role: 'เสริมใน PJP รุนแรง (PaO₂ <70)' },
            { id: 'azole', name: 'Fluconazole', role: 'รักษา Oral/Esophageal Candidiasis' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'เชื้อฉวยโอกาสเฉพาะทาง: Toxoplasmosis ใช้ Pyrimethamine + Sulfadiazine · CMV Retinitis ใช้ Valganciclovir · MAC ใช้ Azithromycin + Ethambutol',
          drugs: [
            { id: 'pcp-toxo', name: 'Pyrimethamine / Pentamidine', role: 'Toxo encephalitis / PJP แพ้ Sulfa' },
            { id: 'ganci', name: 'Ganciclovir / Valganciclovir', role: 'CMV Retinitis / Colitis' },
            { id: 'macro', name: 'Azithromycin', role: 'รักษา MAC (CD4 < 50)' }
          ]
        }
      ]
    },

    'id-tropical': {
      patho: 'ไข้เขตร้อนที่ออกสอบบ่อยในไทย: Scrub typhus (Orientia tsutsugamushi จากไรอ่อน → แผล Eschar คล้ายบุหรี่จี้), Leptospirosis (ฉี่หนู → ตาแดงไม่เป็นหนอง ปวดน่อง ไตวาย/ดีซ่าน Weil syndrome), Malaria (ยุงก้นปล่อง → ไข้หนาวสั่นเป็นรอบ RBC แตก, P. falciparum อุดเส้นเลือดสมอง)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'Scrub typhus & Mild Lepto: Doxycycline (ครอบคลุมคู่!) · Severe Lepto: IV Ceftriaxone/Pen G · Severe Malaria (P. falciparum): IV Artesunate ทันที!',
          drugs: [
            { id: 'tetra', name: 'Doxycycline', role: '1st line Scrub typhus & Mild Lepto' },
            { id: 'ceph3', name: 'IV Ceftriaxone', role: '1st line Severe Leptospirosis' },
            { id: 'artemisinin', name: 'IV Artesunate / ACT', role: '1st line Malaria (P. falciparum)' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'หญิงตั้งครรภ์หรือเด็ก <8 ปีที่เป็น Scrub typhus เปลี่ยนเป็น Azithromycin · P. vivax/ovale ต้องให้ Primaquine กำจัดเชื้อแฝงในตับ (ตรวจ G6PD ก่อน!)',
          drugs: [
            { id: 'macro', name: 'Azithromycin', role: 'Scrub typhus ในหญิงตั้งครรภ์/เด็ก' },
            { id: 'pen-gv', name: 'IV Penicillin G', role: 'Severe Leptospirosis ทางเลือก' },
            { id: 'artemisinin', name: 'Primaquine', role: 'กำจัด Hypnozoite (P. vivax/ovale)' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'กรณีแพ้ยา/ดื้อยาใน Scrub typhus ใช้ Chloramphenicol หรือ Rifampicin · Severe malaria ดูแลภาวะน้ำตาลต่ำและไตวายร่วม',
          drugs: [
            { id: 'chloram', name: 'Chloramphenicol', role: 'ทางเลือก Scrub typhus ดื้อยา' },
            { id: 'tb-rif', name: 'Rifampicin', role: 'Scrub typhus ดื้อ Doxycycline' }
          ]
        }
      ]
    },

    /* ======================== 5. CARDIO & RESP (12) ======================== */
    'cv-htn': {
      patho: 'ความดันโลหิตสูงเรื้อรัง (≥140/90) จากแรงต้านหลอดเลือดส่วนปลายเพิ่มและระบบ RAAS/Sympathetic ทำงานเกิน ทำลาย Endothelium เกิด LVH, Stroke, CKD · Hypertensive Emergency (≥180/120 + End-organ damage) ต้องลด MAP ไม่เกิน 25% ใน ชม.แรก (ยกเว้น Aortic dissection ลดทันที)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'HTN ทั่วไปเลือกจาก 4 กลุ่มหลัก (A-B-C-D: ACEi/ARB, CCB, Thiazide; มี DM/CKD เด่นเลือก ACEi/ARB) · HTN Emergency ใช้ IV Nicardipine / Labetalol',
          drugs: [
            { name: 'ACEi / ARB (Enalapril / Losartan)', role: '1st line เด่นใน DM / CKD / HF' },
            { id: 'repro-tocolytic', name: 'DHP-CCB (Amlodipine / Nifedipine)', role: '1st line เด่นในผู้สูงอายุ' },
            { name: 'Thiazide (HCTZ / Indapamide)', role: '1st line ลด Volume' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'ถ้าคุมไม่ได้ให้จับคู่ 2–3 ตัว (ACEi/ARB + CCB + Thiazide) · กรณี HTN Emergency ให้ IV Nicardipine / Labetalol / Nitroglycerin (ถ้าปอดบวมน้ำ)',
          drugs: [
            { name: 'IV Nicardipine / Labetalol', role: '1st line Hypertensive Emergency' },
            { name: 'Beta-blocker (Bisoprolol / Carvedilol)', role: 'เสริมเมื่อมี CAD / AF / HF' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'Resistant HTN (ใช้ 3 ตัวรวมยาขับปัสสาวะแล้วยังคุมไม่ได้): ตัวที่ 4 ที่ดีที่สุดคือ Spironolactone',
          drugs: [
            { name: 'Spironolactone (MRA)', role: 'Drug of choice ใน Resistant HTN' },
            { name: 'Doxazosin / Hydralazine', role: 'ตัวเสริมใน Resistant HTN' }
          ]
        }
      ]
    },

    'cv-acs': {
      patho: 'คราบไขมันในหลอดเลือดหัวใจแตก (Plaque rupture) กระตุ้นเกล็ดเลือดและลิ่มเลือดอุดตัน: STEMI อุดตัน 100% เกิด Transmural ischemia (ST elevation → ต้องเปิดหลอดเลือดทันที) · NSTEMI/UA อุดตันบางส่วน เกิด Subendocardial ischemia (ST depression / T inversion + Troponin สูง)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'ให้ Dual Antiplatelet (Aspirin + P2Y12i) + Anticoagulant + High-intensity Statin ทันที · STEMI รีบทำ Primary PCI (≤90 นาที) หรือให้ Fibrinolytic (≤30 นาที)',
          drugs: [
            { name: 'Aspirin (300 mg เคี้ยว) + Ticagrelor / Clopidogrel', role: 'DAPT ทันทีทุกราย' },
            { name: 'Enoxaparin / UFH', role: 'Anticoagulant ป้องกันลิ่มเลือดโต' },
            { name: 'Primary PCI / Tenecteplase', role: 'Reperfusion ใน STEMI' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'ลดอาการเจ็บหน้าอกและลดงานหัวใจด้วย Nitrate (ห้ามให้ใน RV infarct หรือกิน Sildenafil!) + Beta-blocker + High-intensity Statin',
          drugs: [
            { name: 'Nitroglycerin (SL/IV) + Atorvastatin 80mg', role: 'ลดเจ็บอก & คงสภาพ Plaque' },
            { id: 'cns-opioids', name: 'IV Morphine', role: 'เฉพาะเจ็บอกรุนแรงไม่หายด้วย Nitrate' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'ป้องกันหัวใจล้มเหลวและเสียชีวิตระยะยาว (Secondary prevention): ACEi/ARB, Beta-blocker และ Spironolactone (ถ้า EF ≤ 40%)',
          drugs: [
            { name: 'ACEi/ARB + Beta-blocker', role: 'ลด Remodeling & Mortality' },
            { id: 'gi-ppi', name: 'Omeprazole / Pantoprazole', role: 'ป้องกัน GI bleed ขณะกิน DAPT' }
          ]
        }
      ]
    },

    'cv-hf': {
      patho: 'หัวใจสูบฉีดเลือดไม่พอ (HFrEF: EF ≤40% บีบตัวอ่อน) หรือคลายตัวไม่ดี (HFpEF: EF ≥50% ผนังแข็ง) ทำให้เลือดคั่งในปอด (Pulmonary edema, Orthopnea, PND) และร่างกาย (ขาบวม JVP โป่ง) พร้อมกระตุ้นระบบ RAAS & Sympathetic ที่ยิ่งทำร้ายหัวใจในระยะยาว',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'Acute Pulmonary Edema: นั่งหัวสูง + O₂/NIV + IV Furosemide + IV Nitroglycerin · Chronic HFrEF: 4 เสาหลัก (GDMT) ที่ลดอัตราตายทุกราย!',
          drugs: [
            { name: 'ARNI (Sacubitril/Valsartan) หรือ ACEi/ARB', role: 'เสาหลักที่ 1 (ลด Mortality)' },
            { name: 'Beta-blocker (Carvedilol / Bisoprolol / Metoprolol)', role: 'เสาหลักที่ 2 (เริ่มเมื่อน้ำไม่เกิน)' },
            { id: 'endo-dm', name: 'SGLT2i (Dapagliflozin / Empagliflozin)', role: 'เสาหลักที่ 3 (ได้ผลทั้ง HFrEF & HFpEF!)' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'เติมเสาหลักที่ 4 (MRA: Spironolactone) + Loop diuretic (Furosemide) เพื่อขับน้ำลดบวมเหนื่อย',
          drugs: [
            { name: 'Spironolactone / Eplerenone (MRA)', role: 'เสาหลักที่ 4 (ลด Mortality)' },
            { name: 'Furosemide (Loop Diuretic)', role: 'ขับน้ำลดหอบ/ขาบวม (คุมอาการ)' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'กรณี Cardiogenic shock ให้ Inotrope/Vasopressor · กรณี HFrEF ที่ยังเหนื่อย/EF ≤35% พิจารณา Ivabradine, Hydralazine+ISDN, Digoxin หรือ ICD/CRT',
          drugs: [
            { id: 'er-pressor', name: 'Dobutamine / Norepinephrine', role: 'Cardiogenic shock (Wet & Cold)' },
            { name: 'Digoxin / Ivabradine / ICD-CRT', role: 'Add-on ใน HFrEF ดื้อยา' }
          ]
        }
      ]
    },

    'cv-af': {
      patho: 'สัญญาณไฟฟ้าผิดปกติหลายจุดจาก Pulmonary veins กระตุ้นหัวใจห้องบนสั่นพริ้ว (ไม่มี P wave, Irregularly irregular) ทำให้เลือดหมุนวนคั่งใน Left atrial appendage เกิดลิ่มเลือดหลุดไปอุดสมอง (Cardioembolic stroke) และอาจทำให้หัวใจเต้นเร็วมากจนหัวใจล้มเหลว',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'Unstable (ความดันตก/เจ็บอก/น้ำท่วมปอด): Synchronized Cardioversion ทันที! · Stable: Rate control (BB / Non-DHP CCB) + ประเมิน CHA₂DS₂-VASc ให้ยาละลายลิ่มเลือด',
          drugs: [
            { name: 'Beta-blocker (Metoprolol) / Diltiazem', role: '1st line Rate control (เลี่ยง CCB ใน HFrEF)' },
            { name: 'DOAC (Apixaban / Rivaroxaban / Dabigatran)', role: '1st line กัน Stroke ใน Non-valvular AF' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'Valvular AF (Moderate-Severe MS หรือลิ้นหัวใจเทียมโลหะ) ต้องใช้ Warfarin เท่านั้น! · Rate control เสริมหรือคุมจังหวะ (Rhythm control) ใช้ Amiodarone / Digoxin',
          drugs: [
            { name: 'Warfarin (เป้า INR 2–3)', role: 'Mandatory ใน Valvular AF / Mechanical valve' },
            { name: 'Amiodarone / Flecainide', role: 'Rhythm control (Amiodarone ปลอดภัยใน HF)' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'กรณีคุมอาการไม่ได้หรือ Young symptomatic AF พิจารณา Catheter Ablation (Pulmonary vein isolation) หรือ Digoxin เสริมในคนไข้ไม่ค่อยขยับตัว',
          drugs: [
            { name: 'Digoxin / Catheter Ablation', role: 'Rate control เสริม / รักษาที่ต้นเหตุ' }
          ]
        }
      ]
    },

    'cv-lipid': {
      patho: 'ระดับ LDL-C สูง (สะสมในผนังหลอดเลือดแดงเกิด Atherosclerotic plaque), Triglyceride สูง (เสี่ยง Acute pancreatitis เมื่อ >500–1,000) และ HDL ต่ำ ร่วมกับภาวะดื้ออินซูลินใน Metabolic syndrome เพิ่มความเสี่ยงโรคหลอดเลือดหัวใจและสมอง',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'ปรับอาหาร/ออกกำลัง + Statin เป็นยาหลักตัวแรกทุกราย (High-intensity: Atorvastatin 40–80 / Rosuvastatin 20–40 ใน ASCVD, LDL ≥190, DM เสี่ยงสูง)',
          drugs: [
            { name: 'Atorvastatin / Rosuvastatin (Statin)', role: '1st line ลด LDL & ลด ASCVD event' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'ถ้ากิน Statin สูงสุดแล้ว LDL ยังไม่ถึงเป้าให้บวก Ezetimibe · ถ้า Triglyceride ≥ 500 mg/dL ให้ Fenofibrate กันตับอ่อนอักเสบ',
          drugs: [
            { name: 'Ezetimibe', role: '2nd line ลดดูดซึมคอเลสเตอรอลที่ลำไส้' },
            { name: 'Fenofibrate / Omega-3 (Icosapent)', role: 'ลด Triglyceride สูง (≥500)' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'Very high-risk ASCVD หรือ Familial hypercholesterolemia ที่ยังคุม LDL ไม่ได้ เสริมยาฉีด PCSK9 inhibitor (หรือ Cholestyramine ในหญิงตั้งครรภ์)',
          drugs: [
            { name: 'Evolocumab / Alirocumab (PCSK9i)', role: 'ลด LDL แรงมาก (ฉีดทุก 2–4 wk)' },
            { id: 'gi-bile', name: 'Cholestyramine', role: 'Bile acid resin (ปลอดภัยในตั้งครรภ์)' }
          ]
        }
      ]
    },

    'cv-ie': {
      patho: 'แบคทีเรียในกระแสเลือด (S. aureus ใน Acute/IVDU, Viridans streptococci ใน Subacute/ฟันผุ, Enterococcus) เกาะบนลิ้นหัวใจที่เสียหายเกิดก้อน Vegetation ทำให้ลิ้นหัวใจรั่วเฉียบพลันและหลุดไปอุดตัน (Septic emboli → Janeway, Osler, Roth spots, Splinter hemorrhage)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'เจาะ Hemoculture 3 ชุดต่างตำแหน่งก่อนให้ยา! Empirical Native valve: IV Vancomycin + Ceftriaxone (นาน 4–6 wk ตามเชื้อ)',
          drugs: [
            { id: 'vanco', name: 'IV Vancomycin', role: 'ครอบคลุม MRSA & Streptococci' },
            { id: 'ceph3', name: 'IV Ceftriaxone', role: 'ครอบคลุม Viridans Strep & HACEK' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'ปรับตามผลเพาะเชื้อ: MSSA ใช้ Cloxacillin/Cefazolin · Viridans strep ใช้ Pen G/Ceftriaxone · Enterococcus ใช้ Ampicillin + Gentamicin/Ceftriaxone',
          drugs: [
            { id: 'cloxa', name: 'IV Cloxacillin / Cefazolin', role: 'Definitive Tx สำหรับ MSSA IE' },
            { id: 'amoxi', name: 'IV Ampicillin + Gentamicin', role: 'Enterococcal IE (Synergistic)' },
            { id: 'ag', name: 'IV Gentamicin', role: 'เสริมใน Enterococcus / Prosthetic valve' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'Prosthetic valve IE (PVE): เพิ่ม Rifampicin ฆ่าเชื้อใน Biofilm · ส่งผ่าตัดเปลี่ยนลิ้นหัวใจหากหัวใจวาย/ฝีที่ลิ้น/Vegetation >10 มม. + Emboli ซ้ำ',
          drugs: [
            { id: 'tb-rif', name: 'Rifampicin', role: 'เพิ่มใน Prosthetic Valve IE (Biofilm)' },
            { name: 'Valve Surgery', role: 'HF / Abscess / Fungal IE / Recurrent emboli' }
          ]
        }
      ]
    },

    'rs-asthma': {
      patho: 'การอักเสบเรื้อรังของหลอดลม (Type 2 Eosinophilic inflammation, IgE, Mast cell) ร่วมกับภาวะหลอดลมไวเกิน (Airway hyperresponsiveness) ทำให้กล้ามเนื้อเรียบหดเกร็ง บวม และเสมหะมาก เกิดเสียง Wheezing แน่นหน้าอก และหลอดลมตีบแบบ Reversible (FEV₁ เพิ่ม ≥12% และ ≥200 mL หลังพ่นยา)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'GINA ใหม่: ใช้ ICS-Formoterol (MART) เป็นทั้ง Controller & Reliever (ห้ามใช้ SABA เดี่ยวระยะยาว!) · Acute Exacerbation: พ่น SABA + SAMA + Systemic Steroid',
          drugs: [
            { id: 'resp-ics', name: 'ICS (Budesonide / Fluticasone)', role: 'แกนหลักลดการอักเสบหลอดลม' },
            { id: 'resp-beta2', name: 'Formoterol / Salbutamol (LABA/SABA)', role: 'ขยายหลอดลม (คู่ ICS / พ่นฉุกเฉิน)' },
            { id: 'endo-steroids', name: 'Prednisolone / IV Hydrocortisone', role: 'Acute asthma exacerbation' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'เพิ่มขนาด ICS-LABA หรือเสริม LTRA (Montelukast — เด่นใน Exercise/Aspirin-induced) หรือ LAMA (Tiotropium) · Acute รุนแรงเพิ่ม IV MgSO₄',
          drugs: [
            { id: 'resp-montelukast', name: 'Montelukast (LTRA)', role: 'เสริมใน Allergic / Aspirin-induced asthma' },
            { id: 'resp-antimuscarinic', name: 'Ipratropium / Tiotropium', role: 'พ่นคู่ SABA ใน Acute / เสริมใน Severe' },
            { id: 'repro-mgso4', name: 'IV Magnesium Sulfate', role: 'Life-threatening acute asthma' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'Severe refractory asthma: พิจารณา Biologics (Omalizumab / Dupilumab) · Theophylline ใช้เป็นตัวเลือกท้ายสุดเพราะพิษสูง',
          drugs: [
            { id: 'resp-theophylline', name: 'Theophylline / Aminophylline', role: 'ตัวเลือกท้ายสุด (Narrow therapeutic index)' },
            { name: 'Biologics (Omalizumab / Dupilumab)', role: 'Severe allergic / Eosinophilic asthma' }
          ]
        }
      ]
    },

    'rs-copd': {
      patho: 'การอักเสบเรื้อรังจากควันบุหรี่ทำให้หลอดลมเล็กตีบและถุงลมถูกทำลาย (Emphysema สูญเสีย Elastic recoil + Chronic bronchitis เสมหะอุดกั้น) เกิด Persistent airflow limitation (Post-BD FEV₁/FVC < 0.70) อากาศค้างในปอด (Air trapping) และ CO₂ คั่ง',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'เลิกบุหรี่ (สำคัญสุด!) + พ่นยาขยายหลอดลมออกฤทธิ์ยาว LAMA หรือ LABA+LAMA · Acute Exacerbation: พ่น SABA+SAMA + Oral Steroid 5 วัน + O₂ เป้า SpO₂ 88–92%',
          drugs: [
            { id: 'resp-antimuscarinic', name: 'Tiotropium (LAMA) / Ipratropium (SAMA)', role: '1st line COPD (ลด Exacerbation)' },
            { id: 'resp-beta2', name: 'LABA / Salbutamol (SABA)', role: 'ขยายหลอดลม (คู่ LAMA / Acute)' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'ถ้ากำเริบบ่อยและ Blood eosinophils ≥ 300 ให้ Triple therapy (LABA + LAMA + ICS) · Acute Exacerbation ที่เสมหะเหลืองเขียวมากให้ Antibiotics (5 วัน)',
          drugs: [
            { id: 'resp-ics', name: 'ICS (Triple Therapy)', role: 'เพิ่มเมื่อกำเริบบ่อย + Eos ≥ 300' },
            { id: 'endo-steroids', name: 'Prednisolone (5 วัน)', role: 'Acute COPD exacerbation' },
            { id: 'amoxi', name: 'Amoxicillin-Clavulanate / Azithromycin', role: 'Abx ใน Acute exacerbation (เสมหะหนอง)' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'Severe COPD ที่ PaO₂ ≤ 55 mmHg ให้ Long-term O₂ (≥15 ชม./วัน ลดอัตราตาย!) · พ่น NIV (BiPAP) เมื่อ CO₂ คั่ง pH < 7.35 · เสริม Azithromycin/Roflumilast ในรายกำเริบบ่อย',
          drugs: [
            { id: 'macro', name: 'Azithromycin (Prophylaxis)', role: 'ลด Exacerbation ในรายรุนแรง' },
            { name: 'Long-term O₂ / BiPAP (NIV)', role: 'ลดอัตราตายเมื่อ Hypoxemia / Hypercapnia' }
          ]
        }
      ]
    },

    'rs-cap': {
      patho: 'การติดเชื้อในเนื้อปอดนอกโรงพยาบาล (พบบ่อยสุด S. pneumoniae, ตามด้วย Atypical: Mycoplasma, Chlamydophila, Legionella; และ H. influenzae) ทำให้ถุงลมเต็มไปด้วย Exudate เกิดไข้ ไอมีเสมหะ หอบ เสียง Crepitation และ Consolidation บน CXR',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'OPD แข็งแรงดี: Amoxicillin หรือ Doxycycline หรือ Macrolide · IPD (CURB-65 ≥ 2): IV Ceftriaxone + Azithromycin (ครอบคลุมทั้ง Typical + Atypical)',
          drugs: [
            { id: 'amoxi', name: 'Amoxicillin / Amoxi-Clav', role: '1st line OPD CAP' },
            { id: 'ceph3', name: 'IV Ceftriaxone', role: '1st line IPD CAP (คู่ Macrolide)' },
            { id: 'macro', name: 'Azithromycin / Clarithromycin', role: 'ครอบคลุม Atypical (Mycoplasma/Legionella)' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'กรณีแพ้ Beta-lactam หรือมีโรคร่วม: ใช้ Respiratory Fluoroquinolone เดี่ยว (Levofloxacin / Moxifloxacin) หรือ Beta-lactam + Doxycycline',
          drugs: [
            { id: 'fq', name: 'Levofloxacin / Moxifloxacin', role: 'Monotherapy ครอบคลุมครบ (OPD มีโรคร่วม/IPD)' },
            { id: 'tetra', name: 'Doxycycline', role: 'ครอบคลุม Atypical แทน Macrolide' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'Severe CAP (ICU) ที่เสี่ยง Pseudomonas ให้ Cefepime/Meropenem · เสี่ยง MRSA เพิ่ม Vancomycin/Linezolid · สงสัย Aspiration/ฝีปอดเพิ่ม Clindamycin',
          drugs: [
            { id: 'ceph45', name: 'IV Cefepime / Meropenem', role: 'สงสัย Pseudomonas (เช่น Bronchiectasis)' },
            { id: 'vanco', name: 'IV Vancomycin / Linezolid', role: 'สงสัย MRSA Pneumonia (หลังไข้หวัดใหญ่)' },
            { id: 'clinda', name: 'Clindamycin', role: 'Aspiration pneumonia / Lung abscess' }
          ]
        }
      ]
    },

    'rs-effusion': {
      patho: 'น้ำคั่งในช่องเยื่อหุ้มปอด แยกด้วย Light’s criteria: Transudate (แรงดัน Hydrostatic สูง/Oncotic ต่ำ เช่น HF, Cirrhosis, Nephrotic — เยื่อหุ้มปอดปกติ) vs Exudate (การอักเสบ/หลอดเลือดรั่ว เช่น Parapneumonic/Empyema, TB pleuritis, มะเร็ง)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'รักษาตามต้นเหตุ: Transudate (HF/Cirrhosis) ขับปัสสาวะด้วย Furosemide · Parapneumonic/Empyema ให้ IV Abx ครอบคลุม Anaerobe + ใส่ ICD ระบายหนอง (ถ้า pH < 7.2 / Glu < 60)',
          drugs: [
            { name: 'Furosemide (Diuretic)', role: '1st line Transudate (HF / Overload)' },
            { id: 'ceph3', name: 'IV Ceftriaxone + Metronidazole', role: 'Parapneumonic / Empyema' },
            { id: 'metro', name: 'Metronidazole / Clindamycin', role: 'ครอบคลุม Anaerobe ใน Empyema' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'TB Pleural Effusion (Lymphocyte เด่น, ADA > 40): รักษาสูตรวัณโรค 2HRZE/4HR · Empyema ในโรงพยาบาลใช้ Meropenem/Pip-Tazo + Vancomycin',
          drugs: [
            { id: 'tb-inh', name: '2HRZE / 4HR (Anti-TB)', role: 'TB Pleuritis (Lymphocyte + ADA ↑)' },
            { id: 'mero-imi', name: 'IV Meropenem + Vancomycin', role: 'Hospital-acquired Empyema' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'Malignant effusion ซ้ำบ่อยทำ Pleurodesis / Indwelling catheter · Empyema มีพังผืดหลายช่องให้ Intrapleural tPA+DNase หรือผ่าตัด VATS',
          drugs: [
            { name: 'ICD / VATS / Talc Pleurodesis', role: 'Empyema ดื้อยา / Malignant effusion' }
          ]
        }
      ]
    },

    'rs-pe': {
      patho: 'ลิ่มเลือดจากหลอดเลือดดำลึกที่ขา (DVT — Virchow’s triad: Stasis, Endothelial injury, Hypercoagulability) หลุดไปอุดหลอดเลือดแดงปอด เกิด Dead space ventilation (V/Q mismatch → Hypoxemia) และเพิ่มแรงต้านปอดเฉียบพลันจนหัวใจห้องขวาล้มเหลว (Obstructive shock)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'Hemodynamically stable: เริ่ม Anticoagulant ทันที (DOAC เป็น 1st line หรือ LMWH → Warfarin; ในมะเร็ง/ตั้งครรภ์ใช้ LMWH) · Massive PE (ความดันตก): ให้ IV Thrombolysis ทันที!',
          drugs: [
            { name: 'DOAC (Rivaroxaban / Apixaban)', role: '1st line Stable PE / DVT (≥3 เดือน)' },
            { name: 'LMWH (Enoxaparin) / UFH', role: '1st line ในตั้งครรภ์ / มะเร็ง / CKD รุนแรง' },
            { name: 'IV Alteplase (rt-PA)', role: 'Life-saving ใน Massive PE (ช็อก)' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'กรณีห้ามใช้ DOAC (เช่น Antiphospholipid syndrome, eGFR <15–30) ใช้ Warfarin (Bridge ด้วย Heparin จน INR 2–3)',
          drugs: [
            { name: 'Warfarin (INR 2–3)', role: 'APS / Severe CKD' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'หากห้ามให้ยาละลายลิ่มเลือด (Active bleeding) ให้ใส่ IVC Filter · กรณี Massive PE ที่ห้าม Thrombolysis ทำ Catheter/Surgical embolectomy + Norepinephrine พยุงความดัน',
          drugs: [
            { id: 'er-pressor', name: 'Norepinephrine', role: 'พยุงความดันใน Massive PE (ระวังให้สารน้ำเกิน)' },
            { name: 'IVC Filter / Embolectomy', role: 'เมื่อมีข้อห้าม Anticoagulant / Thrombolysis' }
          ]
        }
      ]
    },

    'rs-ptx-ards': {
      patho: 'Pneumothorax: อากาศรั่วเข้าช่องเยื่อหุ้มปอดจนปอดแฟบ (Tension PTX กด Mediastinum จนเลือดไหลกลับหัวใจไม่ได้ → Obstructive shock ต้องเจาะลมทันที!) · ARDS: การอักเสบรุนแรงทำลาย Alveolar-capillary membrane เกิด Non-cardiogenic pulmonary edema และ Shunt (PaO₂/FiO₂ ≤ 300)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'Tension PTX: Needle Decompression ทันที (ห้ามรอ CXR!) ตามด้วยใส่ ICD · ARDS: Low tidal volume ventilation (6 mL/kg IBW) + PEEP + รักษาต้นเหตุ (เช่น Sepsis)',
          drugs: [
            { name: 'Needle Decompression → Chest Tube (ICD)', role: 'Life-saving ใน Tension / Large PTX' },
            { name: 'Lung-Protective Ventilation (6 mL/kg) + PEEP', role: '1st line ARDS (ลด Mortality)' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'Moderate–Severe ARDS (P/F < 150): นอนคว่ำ (Prone positioning ≥16 ชม./วัน) + Conservative fluid + ใช้ยาคลายกล้ามเนื้อระยะสั้นถ้าต้านเครื่อง',
          drugs: [
            { id: 'anes-nmba', name: 'Cisatracurium / Rocuronium', role: 'NMBA ระยะสั้นใน Severe ARDS' },
            { id: 'anes-general', name: 'Propofol + Fentanyl', role: 'Sedation ระหว่างใส่ท่อช่วยหายใจ' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'Severe ARDS (เช่น จาก COVID-19/CAP รุนแรง) พิจารณา Dexamethasone · Refractory hypoxemia พิจารณา VV-ECMO · PTX ซ้ำบ่อยทำ VATS pleurodesis',
          drugs: [
            { id: 'endo-steroids', name: 'IV Dexamethasone', role: 'Severe COVID/CAP-associated ARDS' },
            { name: 'VV-ECMO / VATS Pleurodesis', role: 'Refractory ARDS / Recurrent PTX' }
          ]
        }
      ]
    },

    /* ======================== 6. GI & RENAL (11) ======================== */
    'gi-ugib': {
      patho: 'เลือดออกทางเดินอาหารส่วนต้น (เหนือ Ligament of Treitz → อาเจียนเป็นเลือด/ถ่ายดำ Melena): Non-variceal พบบ่อยสุดจาก Peptic ulcer (H. pylori / NSAIDs ทำลายเยื่อบุกระเพาะ) · Variceal เกิดจาก Portal hypertension ในตับแข็งทำให้หลอดเลือดดำหลอดอาหารโป่งพองแตก (เลือดออกพุ่งรุนแรง)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'Resuscitation (IV fluid + PRC เป้า Hb ≥7) + ให้ High-dose IV PPI ทันที · ถ้าสงสัย Variceal (ตับแข็ง) บวก IV Octreotide/Terlipressin + IV Ceftriaxone ทันที แล้วส่องกล้อง EGD ใน 12–24 ชม.',
          drugs: [
            { id: 'gi-ppi', name: 'IV Omeprazole / Pantoprazole', role: '1st line Non-variceal UGIB' },
            { id: 'gi-variceal', name: 'IV Octreotide / Terlipressin', role: '1st line ลด Portal pressure ใน Variceal' },
            { id: 'ceph3', name: 'IV Ceftriaxone', role: 'Antibiotic prophylaxis ใน Variceal bleed' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'Endoscopic therapy (EVL รัดหลอดเลือด / Clip-Thermal ในแผลกระเพาะ) · ถ้าเป็นแผลจาก H. pylori ให้สูตรกำจัดเชื้อ · ถ้าเป็น Varices กิน Propranolol/Carvedilol ป้องกันซ้ำ',
          drugs: [
            { id: 'amoxi', name: 'PPI + Amoxicillin + Clarithromycin (หรือ Bismuth Quad)', role: 'กำจัด H. pylori ป้องกันแผลซ้ำ' },
            { name: 'Carvedilol / Propranolol (NSBB)', role: 'Secondary prophylaxis Variceal bleed' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'เลือดออกไม่หยุดหลังส่องกล้อง: Non-variceal ทำ TAE/ผ่าตัด · Variceal ใส่ Balloon tamponade (Sengstaken-Blakemore) ชั่วคราวแล้วทำ TIPS',
          drugs: [
            { id: 'gi-mucosal', name: 'Sucralfate', role: 'เคลือบแผลกระเพาะเสริม' },
            { name: 'TIPS / Embolization', role: 'Rescue ใน Refractory bleeding' }
          ]
        }
      ]
    },

    'gi-cirrhosis': {
      patho: 'พังผืดและตุ่มเนื้อใหม่ (Regenerative nodules) แทนที่เนื้อตับปกติ (จากสุรา, HBV/HCV, MASH) ทำให้แรงดันในหลอดเลือดดำพอร์ทัลสูง (Portal HTN → ท้องมาน, ม้ามโต, Varices) และตับสร้าง Albumin/Clotting factor กับกำจัดแอมโมเนียไม่ได้ (Hepatic encephalopathy) · น้ำในท้องเสี่ยงติดเชื้อ (SBP: PMN ≥250)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'Ascites: ลดเค็ม + Spironolactone + Furosemide (อัตราส่วน 100:40 mg) · SBP (PMN ≥250): IV Ceftriaxone + IV Albumin · Hepatic Encephalopathy: Lactulose (เป้าถ่ายนิ่ม 2–3 ครั้ง/วัน)',
          drugs: [
            { name: 'Spironolactone + Furosemide', role: '1st line ลดท้องมาน (100:40 mg)' },
            { id: 'ceph3', name: 'IV Ceftriaxone / Cefotaxime', role: '1st line รักษา SBP (5 วัน)' },
            { id: 'gi-he-lactulose', name: 'Lactulose', role: '1st line Hepatic Encephalopathy' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'HE เป็นซ้ำ/ดื้อ Lactulose บวก Rifaximin · ป้องกัน SBP ซ้ำ (Secondary prophylaxis) ให้ Oral Fluoroquinolone หรือ TMP-SMX · คันจากน้ำดีคั่งให้ UDCA/Cholestyramine',
          drugs: [
            { id: 'gi-he-lactulose', name: 'Rifaximin', role: '2nd line เสริมป้องกัน HE กำเริบ' },
            { id: 'fq', name: 'Norfloxacin / Ciprofloxacin', role: 'SBP Prophylaxis ระยะยาว' },
            { id: 'gi-bile', name: 'UDCA / Cholestyramine', role: 'Cholestatic cirrhosis (PBC) / อาการคัน' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'Refractory ascites เจาะระบายน้ำท้อง (Large-volume paracentesis + Albumin) หรือทำ TIPS · รักษาหายขาดคือปลูกถ่ายตับ (Liver transplant)',
          drugs: [
            { id: 'gi-variceal', name: 'Terlipressin + IV Albumin', role: 'Hepatorenal Syndrome (HRS-AKI)' },
            { name: 'TIPS / Liver Transplant', role: 'Refractory ascites / End-stage liver' }
          ]
        }
      ]
    },

    'gi-hepatitis': {
      patho: 'Acute Hepatitis: การอักเสบทำลายเซลล์ตับโดยตรง (ไวรัส HAV/HBV/HCV, ยา Paracetamol/Anti-TB, สุรา) ทำให้ AST/ALT พุ่งสูง >10 เท่า · Obstructive Jaundice: การอุดกั้นทางเดินน้ำดี (นิ่ว CBD, มะเร็งหัวตับอ่อน/ท่อน้ำดี) ทำให้ Direct bilirubin & ALP สูงเด่น อุจจาระสีซีด เสี่ยงท่อน้ำดีอักเสบ (Charcot triad)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'Paracetamol overdose: ให้ N-Acetylcysteine (NAC) ทันที! · Acute Cholangitis (Charcot triad): IV Broad-spectrum Abx (Ceftriaxone+Metro หรือ Meropenem) + รีบทำ ERCP ระบายน้ำดี',
          drugs: [
            { id: 'er-nac', name: 'N-Acetylcysteine (NAC)', role: 'Antidote 1st line Paracetamol toxicity' },
            { id: 'ceph3', name: 'IV Ceftriaxone + Metronidazole', role: '1st line Acute Cholangitis' },
            { id: 'metro', name: 'Metronidazole', role: 'ครอบคลุม Anaerobe ในทางเดินน้ำดี' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'Severe Alcoholic Hepatitis (Maddrey DF ≥ 32): พิจารณา Prednisolone · Severe Cholangitis/Hospital-acquired ใช้ Meropenem/Pip-Tazo · HBV เรื้อรังใช้ Tenofovir/Entecavir',
          drugs: [
            { id: 'endo-steroids', name: 'Prednisolone', role: 'Severe Alcoholic Hepatitis (DF ≥ 32)' },
            { id: 'mero-imi', name: 'IV Meropenem / Cefepime', role: 'Severe / Septic Acute Cholangitis' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'บรรเทาอาการคันจาก Obstructive jaundice ด้วย Cholestyramine / UDCA · และผ่าตัด/ส่องกล้อง ERCP เอานิ่วหรือใส่ Stent',
          drugs: [
            { id: 'gi-bile', name: 'UDCA / Cholestyramine', role: 'ลดอาการคันและขับน้ำดี' },
            { name: 'ERCP / Biliary Stent / Cholecystectomy', role: 'แก้การอุดกั้นที่ต้นเหตุ' }
          ]
        }
      ]
    },

    'gi-pancreatitis': {
      patho: 'เอนไซม์ตับอ่อน (Trypsinogen) ถูกกระตุ้นก่อนเวลาภายในเนื้อตับอ่อนเอง (Autodigestion — 2 สาเหตุหลักคือ นิ่วอุดท่อน้ำดี และ สุรา) เกิดการอักเสบรุนแรง สารน้ำรั่วเข้าช่องท้อง (Third-space loss → ช็อก/ไตวาย) ปวดลิ้นปี่ร้าวทะลุหลัง และ Lipase > 3 เท่า',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'ให้สารน้ำ IV Crystalloid (Lactated Ringer ดีสุด!) + ลดปวดด้วย IV Opioid + งดน้ำ/อาหารช่วงแรกแล้วรีบเริ่มกินทางปากเมื่อปวดลดลง (ห้ามให้ Prophylactic Abx!)',
          drugs: [
            { name: 'IV Lactated Ringer (Goal-directed)', role: '1st line กู้ Third-space loss' },
            { id: 'cns-opioids', name: 'IV Fentanyl / Morphine', role: '1st line คุมปวดตับอ่อนอักเสบ' },
            { id: 'gi-ondansetron', name: 'IV Ondansetron', role: 'คุมคลื่นไส้อาเจียน' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'รักษาตามต้นเหตุ: Gallstone pancreatitis + Cholangitis รีบทำ ERCP ใน 24 ชม. · Hypertriglyceridemia (>1,000) ให้ IV Insulin drip',
          drugs: [
            { id: 'endo-dm', name: 'IV Regular Insulin', role: 'ลด Triglyceride (>1,000 mg/dL)' },
            { name: 'Urgent ERCP / Cholecystectomy', role: 'Gallstone pancreatitis + Cholangitis' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'ให้ยาปฏิชีวนะเฉพาะเมื่อยืนยัน Infected Pancreatic Necrosis (ใช้ยาที่ซึมเข้าเนื้อตับอ่อนได้ดี: Carbapenem หรือ FQ + Metronidazole)',
          drugs: [
            { id: 'mero-imi', name: 'IV Meropenem / Imipenem', role: 'Infected pancreatic necrosis (ผ่านเนื้อตับอ่อนดี)' },
            { id: 'fq', name: 'Ciprofloxacin + Metronidazole', role: 'ทางเลือก Infected necrosis' }
          ]
        }
      ]
    },

    'gi-appendicitis': {
      patho: 'Appendicitis: รูไส้ติ่งอุดตัน (Fecalith/Lymphoid hyperplasia) ทำให้แรงดันเพิ่ม ขาดเลือด และเชื้อลำไส้ (E. coli, Bacteroides) ลุกลาม ปวดรอบสะดือแล้วย้ายมา RLQ · Cholecystitis: นิ่วอุด Cystic duct ทำให้ถุงน้ำดีบวมอักเสบ ปวด RUQ หลังกินมันและ Murphy’s sign positive',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'NPO + IV Fluid + IV Antibiotics ครอบคลุม Gram-negative & Anaerobe (Ceftriaxone + Metronidazole) + ผ่าตัด Appendectomy / Laparoscopic Cholecystectomy',
          drugs: [
            { id: 'ceph3', name: 'IV Ceftriaxone', role: 'ครอบคลุม E. coli / Enterobacterales' },
            { id: 'metro', name: 'IV Metronidazole', role: 'ครอบคลุม Bacteroides (Anaerobe)' },
            { name: 'Appendectomy / Lap. Cholecystectomy', role: 'Definitive Tx' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'กรณีแพ้ Beta-lactam ใช้ Ciprofloxacin + Metronidazole · กรณีไส้ติ่งแตก/Peritonitis รุนแรงหรือติดเชื้อในโรงพยาบาลใช้ Meropenem / Cefepime + Metro',
          drugs: [
            { id: 'fq', name: 'Ciprofloxacin + Metronidazole', role: 'ทางเลือกเมื่อแพ้ Beta-lactam' },
            { id: 'mero-imi', name: 'IV Meropenem / Ertapenem', role: 'Perforated / High-risk intra-abdominal infection' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'ลดปวดท้องระหว่างรอผ่าตัด (ให้ Opioid/NSAIDs ได้ ไม่บังการตรวจ) · กรณี Cholecystitis ที่ผู้ป่วยวิกฤตผ่าไม่ได้ให้ใส่ Percutaneous Cholecystostomy',
          drugs: [
            { id: 'cns-opioids', name: 'IV Morphine / Fentanyl', role: 'ลดปวดท้องเฉียบพลัน' },
            { id: 'gi-antispasmodic', name: 'Hyoscine (Buscopan)', role: 'ลดปวดบีบ Biliary colic' }
          ]
        }
      ]
    },

    'gi-ibd': {
      patho: 'การอักเสบเรื้อรังของทางเดินอาหารจากภูมิคุ้มกันตอบสนองผิดปกติต่อเชื้อประจำถิ่น: Ulcerative Colitis (UC) อักเสบเฉพาะชั้น Mucosa ต่อเนื่องเริ่มจาก Rectum (ถ่ายเป็นมูกเลือด) · Crohn’s disease อักเสบทะลุผนัง (Transmural) เป็นหย่อม ๆ (Skip lesions) ได้ตั้งแต่ปากถึงก้น เกิดแผลชอนทะลุ (Fistula) และลำไส้ตีบ',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'Mild–Moderate UC: 5-ASA (Mesalamine กิน/เหน็บ) เป็นแกนหลักทั้ง Induction & Maintenance · Acute Flare (UC/Crohn): Systemic Steroid หรือ Oral Budesonide',
          drugs: [
            { id: 'gi-ibd', name: 'Mesalamine (5-ASA) / Oral Budesonide', role: '1st line Mild-Mod UC / Ileal Crohn' },
            { id: 'endo-steroids', name: 'Prednisolone / IV Hydrocortisone', role: '1st line คุม Moderate–Severe Flare' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'ระยะคุมโรค (Steroid-sparing maintenance) ใน Moderate–Severe IBD หรือดื้อ 5-ASA: ใช้ Immunomodulators (Azathioprine / MTX)',
          drugs: [
            { id: 'msk-mmf-aza', name: 'Azathioprine (AZA)', role: 'Maintenance ป้องกันกำเริบ' },
            { id: 'msk-mtx', name: 'Methotrexate (MTX)', role: 'Maintenance ใน Crohn’s disease' },
            { id: 'msk-ssz-lef', name: 'Sulfasalazine (SSZ)', role: 'ทางเลือก UC (โดยเฉพาะถ้ามีปวดข้อร่วม)' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'Moderate–Severe / Fistulizing Crohn หรือ Steroid-refractory UC: ใช้ Biologics (TNF-i: Infliximab / Adalimumab) · Perianal abscess บวก Metronidazole/Cipro',
          drugs: [
            { id: 'msk-biologics', name: 'TNF-i (Infliximab / Adalimumab)', role: 'ดีที่สุดใน Severe / Fistulizing IBD' },
            { id: 'metro', name: 'Metronidazole + Ciprofloxacin', role: 'Perianal fistula / Abscess ใน Crohn' }
          ]
        }
      ]
    },

    'ren-aki': {
      patho: 'การทำงานของไตลดลงเฉียบพลัน (Cr เพิ่ม ≥0.3 ใน 48 ชม. หรือปัสสาวะ <0.5 mL/kg/hr ≥6 ชม.): Prerenal (เลือดไปไตน้อย FENa <1%), Intrinsic (ATN จากขาดเลือด/ยาพิษไต — Muddy brown casts, FENa >2%; AIN แพ้ยา; GN), Postrenal (อุดกั้นทางเดินปัสสาวะ)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'แก้ตามสาเหตุทันที: Prerenal เติม IV Crystalloid · Postrenal ใส่สายสวน Foley ระบายปัสสาวะ · Intrinsic หยุดยาพิษไตทั้งหมด (NSAIDs, Aminoglycoside, ACEi/ARB, Contrast)',
          drugs: [
            { name: 'IV Crystalloid (NSS / Balanced)', role: '1st line Prerenal AKI' },
            { id: 'er-pressor', name: 'Norepinephrine', role: 'พยุง MAP ≥65 ใน Septic AKI' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'จัดการภาวะแทรกซ้อนฉุกเฉิน: น้ำเกินให้ IV Furosemide · Hyperkalemia ให้ IV Calcium gluconate + Insulin/Glucose · Acidosis รุนแรงให้ NaHCO₃',
          drugs: [
            { id: 'er-ca-bicarb', name: 'Calcium Gluconate 10% & NaHCO₃', role: 'กันหัวใจหยุดเต้นจาก HyperK / Severe acidosis' },
            { name: 'IV Furosemide', role: 'เฉพาะกรณี Volume overload (ไม่ช่วยป้องกัน AKI)' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'หากมีข้อบ่งชี้ AEIOU (Acidosis, Electrolytes/HyperK, Intoxication, Overload, Uremia) ให้รีบฟอกเลือดฉุกเฉิน (Hemodialysis) · ถ้าเป็น AIN จากยาไม่ดีขึ้นให้ Steroid',
          drugs: [
            { name: 'Emergent Hemodialysis (AEIOU)', role: 'Rescue เมื่อดื้อการรักษาด้วยยา' },
            { id: 'endo-steroids', name: 'Prednisolone', role: 'เฉพาะ Drug-induced AIN ที่ไม่ดีขึ้น' }
          ]
        }
      ]
    },

    'ren-ckd': {
      patho: 'ไตเสื่อมเรื้อรัง ≥ 3 เดือน (eGFR < 60 หรือมี Albuminuria พบบ่อยสุดจาก DM & HTN) ทำให้สูญเสียการขับของเสีย (Uremia), เกิดภาวะซีด (ขาด EPO), กระดูกพรุน/PTH สูง (ขาด Active Vit D + ฟอสเฟตคั่ง), Hyperkalemia และ Metabolic acidosis',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'ชะลอไตเสื่อม (Renoprotection): คุม BP <130/80 ด้วย ACEi/ARB (ลดแรงดันใน Glomerulus) + SGLT2 inhibitor (ได้ผลทั้งมีและไม่มีเบาหวาน!)',
          drugs: [
            { name: 'ACEi / ARB (Enalapril / Losartan)', role: '1st line ลด Proteinuria & ชะลอ CKD' },
            { id: 'endo-dm', name: 'SGLT2i (Dapagliflozin / Empagliflozin)', role: '1st line ชะลอไตเสื่อม (แม้ไม่เป็น DM)' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'รักษาภาวะแทรกซ้อน CKD: ซีด (Hb <10) ให้ธาตุเหล็ก + EPO · เลือดเป็นกรด (HCO₃⁻ <22) ให้ Oral NaHCO₃ · ฟอสเฟตสูงให้ Phosphate binder',
          drugs: [
            { id: 'heme-epo', name: 'Epoetin / Darbepoetin Alfa (ESA)', role: 'แก้ซีดจาก CKD (เป้า Hb 10–11.5)' },
            { id: 'heme-iron', name: 'Oral / IV Iron', role: 'เติมเหล็กก่อน/คู่กับ EPO เสมอ' },
            { id: 'er-ca-bicarb', name: 'Sodium Bicarbonate (PO)', role: 'แก้ Metabolic acidosis ชะลอไตเสื่อม' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'CKD-MBD ให้ Calcitriol + Calcium carbonate · น้ำเกินให้ Loop diuretic · ไตวายระยะสุดท้าย (eGFR <15 มีอาการ) เข้าสู่การบำบัดทดแทนไต (HD/PD/KT)',
          drugs: [
            { id: 'gi-antacid', name: 'Calcium Carbonate (Phosphate Binder)', role: 'จับฟอสเฟตพร้อมอาหาร' },
            { name: 'Calcitriol + Hemodialysis / KT', role: 'Secondary HyperPTH / ESKD' }
          ]
        }
      ]
    },

    'ren-nephrotic': {
      patho: 'ความเสียหายของ Podocyte / Glomerular filtration barrier (เด็ก: Minimal change disease; ผู้ใหญ่: FSGS, Membranous, Diabetic nephropathy) ทำให้โปรตีนรั่วในปัสสาวะมาก (>3.5 g/day) เกิด Hypoalbuminemia (บวมทั้งตัว Anasarca), ไขมันสูง (ตับสร้างชดเชย), เสี่ยงติดเชื้อและลิ่มเลือดอุดตัน (เสีย Antithrombin III)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'ลดบวม & ลดโปรตีนรั่วทุกราย: จำกัดเกลือ + Loop diuretic + ACEi/ARB + Statin · ในเด็ก (Minimal Change Disease): ให้ Oral Prednisolone ทันที (ตอบสนองดีมาก >90%!)',
          drugs: [
            { id: 'endo-steroids', name: 'Prednisolone', role: '1st line Minimal Change Disease / Primary NS' },
            { name: 'ACEi / ARB + Furosemide', role: 'ลด Proteinuria & ขับน้ำลดบวม' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'กรณี Steroid-resistant / Steroid-dependent NS หรือ Membranous / FSGS: ใช้ Calcineurin inhibitor (Tacrolimus / Cyclosporine) หรือ MMF',
          drugs: [
            { id: 'msk-cni', name: 'Tacrolimus / Cyclosporine (CNI)', role: '2nd line Steroid-resistant / FSGS / MN' },
            { id: 'msk-mmf-aza', name: 'Mycophenolate Mofetil (MMF)', role: 'Steroid-sparing ใน Nephrotic' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'Membranous nephropathy เสี่ยงสูงหรือ Frequent relapse ใช้ Rituximab · ถ้า Albumin < 2.0–2.5 เสี่ยงลิ่มเลือดอุดตันพิจารณา Anticoagulant',
          drugs: [
            { id: 'msk-biologics', name: 'Rituximab', role: 'Membranous nephropathy / Refractory MCD' },
            { name: 'Anticoagulant + Statin', role: 'ป้องกัน Renal vein thrombosis & ไขมันสูง' }
          ]
        }
      ]
    },

    'ren-agn': {
      patho: 'การอักเสบของ Glomerulus (พบบ่อยสุดในเด็กคือ PSGN หลังติดเชื้อ GAS คอ/ผิวหนัง 1–3 สัปดาห์ จาก Immune complex ตกตะกอนกระตุ้น Complement จน C3 ต่ำ) ทำให้ RBC รั่วเป็นปัสสาวะสีน้ำล้างเนื้อ (Dysmorphic RBC / RBC cast), บวมรอบตา และความดันสูงจากเกลือ/น้ำคั่ง',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'PSGN หายเองได้เป็นส่วนใหญ่: รักษาประคับประคองเป็นหลัก จำกัดน้ำ/เกลือ + ขับปัสสาวะลดบวม/ลดความดันด้วย Loop diuretic (Furosemide)',
          drugs: [
            { name: 'Furosemide (Loop Diuretic)', role: '1st line ลดบวมและความดันใน AGN' },
            { id: 'pen-gv', name: 'Penicillin V / Amoxicillin', role: 'กำจัดเชื้อ GAS หากยังมีเชื้อหลงเหลือ' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'หากความดันยังสูงมากหลังขับปัสสาวะ ให้ยาลดความดัน CCB (Nifedipine/Amlodipine) หรือ Hydralazine (ระวัง ACEi ในช่วงไตวายเฉียบพลัน/HyperK)',
          drugs: [
            { id: 'repro-tocolytic', name: 'Nifedipine / Amlodipine', role: 'คุมความดันสูงใน AGN' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'ถ้าไตเสื่อมเร็วมาก (RPGN / Crescentic GN) หรือเป็น Lupus/ANCA GN ให้รีบ Pulse IV Methylprednisolone ± Rituximab/Cyclophosphamide',
          drugs: [
            { id: 'endo-steroids', name: 'IV Pulse Methylprednisolone', role: 'เฉพาะ RPGN / Crescentic GN' },
            { id: 'msk-biologics', name: 'Rituximab', role: 'ANCA / Refractory RPGN' }
          ]
        }
      ]
    },

    'ren-electrolyte': {
      patho: 'ภาวะเกลือแร่ฉุกเฉิน: Hyperkalemia (K⁺ >5.5 → Peaked T, QRS กว้าง → VF arrest), Severe Hyponatremia (Na⁺ <120 → สมองบวมชัก; ห้ามแก้เกิน 8–10 mEq/L ใน 24 ชม. กัน ODS), Severe Hypocalcemia (Chvostek/Trousseau, QT ยาว), และ Metabolic acidosis (คำนวณ Anion gap แยก MUDPILES vs เสีย HCO₃⁻)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'HyperK มีคลื่นไฟฟ้าหัวใจเปลี่ยน: ฉีด IV Calcium Gluconate 10% ป้องกันหัวใจหยุดเต้นเป็นอันดับแรก! แล้วดึง K⁺ เข้าเซลล์ด้วย IV Regular Insulin + Glucose + พ่น Salbutamol',
          drugs: [
            { id: 'er-ca-bicarb', name: 'IV Calcium Gluconate 10%', role: '1st line Stabilize หัวใจ (HyperK / HypoCa)' },
            { id: 'endo-dm', name: 'IV Regular Insulin + 50% Glucose', role: 'ดึง K⁺ เข้าเซลล์เร็วที่สุด' },
            { id: 'resp-beta2', name: 'Nebulized Salbutamol', role: 'ช่วยดึง K⁺ เข้าเซลล์เสริม' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'ขับ K⁺ ออกจากร่างกาย (Furosemide / Potassium binder / NaHCO₃ ถ้ามี Acidosis) · Severe Hyponatremia มีอาการชัก/ซึม ให้ 3% Hypertonic Saline bolus ทันที',
          drugs: [
            { id: 'er-ca-bicarb', name: 'Sodium Bicarbonate (NaHCO₃)', role: 'แก้ Severe Metabolic Acidosis / ช่วยลด K⁺' },
            { name: '3% Hypertonic Saline', role: '1st line Symptomatic Severe Hyponatremia' },
            { name: 'Furosemide / Sodium Zirconium Cyclosilicate', role: 'ขับ K⁺ ออกจากร่างกายจริง' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'Hyperkalemia หรือ Severe Acidosis ที่ดื้อต่อยา (โดยเฉพาะในผู้ป่วยไตวายปัสสาวะไม่ออก) ให้ฟอกเลือดฉุกเฉิน (Emergent Hemodialysis)',
          drugs: [
            { name: 'Emergent Hemodialysis', role: 'Definitive removal ใน Refractory HyperK/Acidosis' }
          ]
        }
      ]
    },

    /* ======================== 7. PEDIATRICS (10) ======================== */
    'ped-hydro': {
      patho: 'น้ำไขสันหลัง (CSF) คั่งในโพรงสมองมากเกินไปจากการอุดกั้นทางเดิน (Non-communicating เช่น Aqueductal stenosis, เนื้องอก) หรือการดูดซึมเสีย (Communicating หลังเยื่อหุ้มสมองอักเสบ/เลือดออก) ทำให้ศีรษะเด็กโตเร็ว กระหม่อมหน้าโป่งตึง หลอดเลือดหนังศีรษะชัด และตาเหล่ลงล่าง (Sunset eyes)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'รักษาหลักคือการผ่าตัดระบายน้ำในโพรงสมอง: ใส่ Ventriculoperitoneal (VP) Shunt หรือทำ Endoscopic Third Ventriculostomy (ETV) ใน Obstructive hydrocephalus',
          drugs: [
            { name: 'VP Shunt / Endoscopic Third Ventriculostomy (ETV)', role: 'Definitive surgical treatment' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'ลดการสร้าง CSF ชั่วคราวระหว่างรอผ่าตัด (หรือใน Post-hemorrhagic hydrocephalus บางราย) ด้วย Acetazolamide หรือ Furosemide',
          drugs: [
            { id: 'eye-glaucoma', name: 'Acetazolamide', role: 'Carbonic anhydrase inhibitor ลดสร้าง CSF ชั่วคราว' },
            { name: 'Furosemide', role: 'เสริมลด CSF ชั่วคราวก่อนผ่าตัด' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'กรณี VP Shunt ติดเชื้อ (Shunt infection — มักจาก S. epidermidis / S. aureus / Gram-neg): ถอดสาย + ใส่ EVD + ให้ IV Vancomycin + Cefepime/Ceftazidime',
          drugs: [
            { id: 'vanco', name: 'IV Vancomycin', role: 'ครอบคลุม CoNS / MRSA ใน Shunt infection' },
            { id: 'ceph45', name: 'IV Cefepime', role: 'ครอบคลุม Gram-neg / Pseudomonas' }
          ]
        }
      ]
    },

    'ped-malnutrition': {
      patho: 'ภาวะขาดสารอาหารรุนแรง (SAM): Marasmus ขาดพลังงานและโปรตีนรวม (ผอมหนังหุ้มกระดูก ไม่บวม หน้าเหมือนคนแก่) · Kwashiorkor ขาดโปรตีนเด่นกว่าพลังงาน (Albumin ต่ำ → บวมทั้งตัว ตับโตไขมันพอก ผิวลอก Flaky paint ผมสีจาง Flag sign) · ระวัง Refeeding syndrome (ฟอสเฟต/K⁺/Mg²⁺ ตกฮวบ!)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'WHO 10-Step: ระยะ Stabilization (วันที่ 1–7) แก้น้ำตาลต่ำ/ตัวเย็น/ขาดน้ำ (ReSoMal) + ให้ Empirical Abx ทุกราย + เริ่มนม F-75 ช้า ๆ (ห้ามให้เหล็กและห้ามให้โปรตีนสูงทันที!)',
          drugs: [
            { id: 'amoxi', name: 'Amoxicillin (หรือ Ampicillin + Gentamicin)', role: 'Empirical Abx ใน SAM ทุกราย (แม้ไม่มีไข้)' },
            { id: 'ag', name: 'Gentamicin', role: 'คู่ Ampicillin ใน SAM ที่มีภาวะแทรกซ้อน' },
            { id: 'gi-ors-loperamide', name: 'ReSoMal (Low-Na ORS)', role: 'แก้ขาดน้ำอย่างระมัดระวัง' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'เสริมวิตามินและเกลือแร่ทันทีตั้งแต่ระยะแรก: Vitamin A (ป้องกันตาบอด) + Folic acid + Zinc + Potassium/Magnesium',
          drugs: [
            { id: 'heme-folate-b12', name: 'Folic Acid + Vitamin A + Zinc', role: 'Micronutrients ระยะ Stabilization' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'ระยะ Rehabilitation (หลังวันที่ 7 เมื่อเด็กอยากอาหาร/ติดเชื้อคุมได้): เปลี่ยนเป็นนมพลังงานสูง F-100 / RUTF และจึงค่อยเริ่มให้ธาตุเหล็ก (Iron)',
          drugs: [
            { id: 'heme-iron', name: 'Oral Iron (เริ่มเฉพาะระยะ Rehabilitation)', role: 'ห้ามให้ช่วงแรกเพราะเชื้อแบคทีเรียชอบเหล็ก' },
            { name: 'F-100 / RUTF Catch-up Feeding', role: 'ฟื้นฟูน้ำหนักและกล้ามเนื้อ' }
          ]
        }
      ]
    },

    'ped-shortstat': {
      patho: 'ส่วนสูงต่ำกว่าเกณฑ์ (<3rd percentile): แยกปกติ (Familial short stature: Bone age = Chronological age; CDGP: Bone age ช้ากว่าอายุจริงแต่โตทัน) ออกจากโรค (GH deficiency, Hypothyroidism, Turner syndrome, Chronic disease — Growth velocity ช้าผิดปกติ <4–5 ซม./ปี)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'Familial / CDGP: ไม่ต้องให้ยา อธิบายให้ความมั่นใจและติดตามความเร็วการโต · ถ้าเกิดจาก Hypothyroidism ให้ Levothyroxine · ถ้าเป็น GH Deficiency / Turner ให้ฉีด rGH',
          drugs: [
            { name: 'Recombinant Human Growth Hormone (Somatropin)', role: '1st line ใน GHD / Turner / SGA / CKD' },
            { id: 'endo-t4', name: 'Levothyroxine (L-T4)', role: '1st line หากสาเหตุคือ Hypothyroidism' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'เด็กชาย CDGP อายุ ≥14 ปีที่กังวลมาก พิจารณา Low-dose Testosterone ระยะสั้น 3–6 เดือนเพื่อกระตุ้นเข้าสู่วัยหนุ่ม (Turner ใช้ Estrogen ช่วงวัยรุ่น)',
          drugs: [
            { name: 'Low-dose Testosterone / Estrogen', role: 'กระตุ้นวัยรุ่นใน CDGP / Turner' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'กรณี Precocious puberty ที่ทำให้กระดูกปิดเร็วจนเตี้ย ให้ GnRH analog ชะลอการปิดของกระดูก',
          drugs: [
            { id: 'repro-gonadotropin', name: 'GnRH Analog (Leuprolide)', role: 'ชะลอวัยหนุ่มสาวก่อนวัยเพื่อรักษาความสูง' }
          ]
        }
      ]
    },

    'ped-scurvy': {
      patho: 'ขาด Vitamin C (Ascorbic acid) ในเด็กที่กินแต่นม UHT/ไม่กินผักผลไม้ ทำให้เอนไซม์ Hydroxylation ของคอลลาเจนเสีย ผนังหลอดเลือดฝอยเปราะแตกง่าย เกิดเลือดออกใต้เยื่อหุ้มกระดูก (ปวดขาจนไม่ยอมเดิน นอนท่ากบ Frog-leg), เหงือกบวมเลือดออก, ขนคุด (Corkscrew hair) และฟันผุรุนแรง',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'ให้ Vitamin C (Ascorbic acid) ทดแทนทันที (100–300 mg/day นาน 2–4 สัปดาห์) — อาการปวดขาและเลือดออกจะดีขึ้นอย่างมหัศจรรย์ภายใน 48–72 ชั่วโมง!',
          drugs: [
            { name: 'Oral Vitamin C (Ascorbic Acid 100–300 mg/day)', role: 'Drug of choice หายไวใน 2–3 วัน' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'ให้ยาลดปวดระยะสั้นช่วง 2–3 วันแรกที่เด็กปวดขามาก + ปรับโภชนาการเพิ่มผักผลไม้สด (ส้ม ฝรั่ง มะเขือเทศ)',
          drugs: [
            { id: 'cns-pcm', name: 'Paracetamol', role: 'ลดปวดกระดูกช่วงรอ Vit C ออกฤทธิ์' },
            { id: 'cns-nsaids', name: 'Ibuprofen', role: 'ลดปวดทางเลือก (หากไม่มีเลือดออกมาก)' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'ตรวจคัดกรองภาวะขาดสารอาหารร่วม (มักขาดธาตุเหล็กและโฟเลตคู่กัน) และส่งทันตแพทย์ดูแลฟันผุรุนแรง (ECC)',
          drugs: [
            { id: 'heme-iron', name: 'Oral Iron + Folate', role: 'แก้ภาวะซีดที่มักพบร่วม' }
          ]
        }
      ]
    },

    'ped-kawasaki': {
      patho: 'Medium-vessel vasculitis เฉียบพลันในเด็ก < 5 ปี (ไม่ทราบสาเหตุแน่ชัด คาดว่ากระตุ้นภูมิหลังติดเชื้อ) เกิดไข้สูง ≥ 5 วัน + CRASH (ตาแดง, ลิ้นสตรอว์เบอร์รี/ปากแดงแตก, มือเท้าบวมแดงลอก, ผื่น, ต่อมน้ำเหลืองคอโต) ภาวะแทรกซ้อนอันตรายที่สุดคือ Coronary artery aneurysm',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'ให้ High-dose IVIG ภายใน 10 วันแรกของไข้ (ลดเสี่ยง Coronary aneurysm จาก 25% เหลือ <5%!) คู่กับ Aspirin (High-dose ลดอักเสบ → Low-dose ต้านเกล็ดเลือด)',
          drugs: [
            { name: 'IVIG (2 g/kg Single Infusion)', role: '1st line ภายใน 10 วัน ลด Coronary aneurysm' },
            { name: 'Aspirin (High → Low dose 3–5 mg/kg)', role: '1st line ต้านอักเสบ & ต้านเกล็ดเลือด' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'IVIG-resistant Kawasaki (ไข้ยังไม่ลงหลังให้ IVIG 36 ชม.): ให้ IVIG โดสที่ 2 หรือเสริม Systemic Corticosteroid',
          drugs: [
            { name: '2nd-dose IVIG', role: 'IVIG-resistant Kawasaki' },
            { id: 'endo-steroids', name: 'IV Methylprednisolone / Prednisolone', role: 'ลดอักเสบในรายดื้อ IVIG / เสี่ยงสูง' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'Refractory Kawasaki ใช้ TNF-α inhibitor (Infliximab) หรือ Cyclosporine · หากมี Giant coronary aneurysm (≥8 มม.) ต้องเพิ่ม Anticoagulant',
          drugs: [
            { id: 'msk-biologics', name: 'Infliximab (TNF-i)', role: '3rd line Refractory Kawasaki' },
            { id: 'msk-cni', name: 'Cyclosporine', role: 'ทางเลือก Refractory Kawasaki' }
          ]
        }
      ]
    },

    'ped-exanthem': {
      patho: 'ไข้ออกผื่นในเด็ก: Measles (Paramyxovirus → 3Cs ไอ/น้ำมูก/ตาแดง + Koplik spots ผื่นแดงลามหัวจรดเท้า เสี่ยงปอดอักเสบ/SSPE), Rubella (ต่อมน้ำเหลืองหลังหู/ท้ายทอยโต, เสี่ยงพิการแต่กำเนิด CRS), Scarlet fever (GAS สร้าง Erythrogenic toxin → ผื่นสากเหมือนกระดาษทราย + ลิ้นสตรอว์เบอร์รี)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'Measles: รักษาประคับประคอง + ให้ High-dose Vitamin A 2 วันทุกราย (ลดอัตราตายและตาบอด!) · Scarlet fever (GAS): Oral Amoxicillin / Penicillin V นาน 10 วัน (กัน Rheumatic fever!)',
          drugs: [
            { id: 'amoxi', name: 'Amoxicillin / Penicillin V (10 วัน)', role: '1st line Scarlet Fever (GAS)' },
            { name: 'High-dose Vitamin A (2 วัน)', role: '1st line ลดอัตราตายใน Measles' },
            { id: 'cns-pcm', name: 'Paracetamol', role: 'ลดไข้ใน Measles / Rubella' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'Scarlet fever ที่แพ้ Penicillin: ใช้ Cephalexin (ถ้าแพ้ไม่รุนแรง) หรือ Azithromycin / Clindamycin',
          drugs: [
            { id: 'ceph1', name: 'Cephalexin', role: 'Scarlet fever แพ้ Penicillin ชนิดไม่รุนแรง' },
            { id: 'macro', name: 'Azithromycin / Clindamycin', role: 'Scarlet fever แพ้ Penicillin รุนแรง' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'Measles ที่ติดเชื้อแบคทีเรียแทรกซ้อน (ปอดอักเสบ/หูชั้นกลางอักเสบ) ให้ยาปฏิชีวนะตามเชื้อ + ป้องกันผู้สัมผัสด้วยวัคซีน MMR ภายใน 72 ชม. หรือ IG ภายใน 6 วัน',
          drugs: [
            { name: 'MMR Vaccine / Immunoglobulin (PEP)', role: 'ป้องกันหลังสัมผัสโรค' }
          ]
        }
      ]
    },

    'ped-neojaund': {
      patho: 'ทารกแรกเกิดมี Indirect bilirubin สูง (RBC อายุสั้น + ตับ UGT1A1 ยังทำงานไม่เต็มที่) · Pathologic jaundice (เหลืองใน 24 ชม.แรก, เพิ่ม >5/วัน, หรือ Direct >20% จาก Biliary atresia): หาก Indirect bilirubin สูงมากจะข้าม BBB ไปจับ Basal ganglia เกิด Kernicterus (สมองพิการถาวร)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'ส่องไฟรักษา (Phototherapy — แสงสีฟ้าเปลี่ยน Unconjugated bilirubin เป็น Lumirubin ที่ละลายน้ำขับทางปัสสาวะ/น้ำดีได้) + กระตุ้นกินนมแม่ให้เพียงพอ',
          drugs: [
            { name: 'Intensive Phototherapy (แสงสีฟ้า 460–490 nm)', role: '1st line ลด Indirect bilirubin' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'กรณี Isoimmune hemolytic disease (ABO / Rh incompatibility) ที่ค่าเหลืองพุ่งใกล้เกณฑ์เปลี่ยนถ่ายเลือด: ให้ IVIG ลดการแตกของเม็ดเลือดแดง',
          drugs: [
            { name: 'IVIG (0.5–1 g/kg)', role: 'Isoimmune Hemolysis (ABO/Rh)' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'ค่าเหลืองถึงเกณฑ์วิกฤตหรือมีอาการ Acute Bilirubin Encephalopathy: ทำ Exchange Transfusion ทันที! · ถ้าเป็น Biliary atresia (Direct hyperbili) ทำ Kasai procedure ก่อน 60 วัน',
          drugs: [
            { name: 'Exchange Transfusion / Kasai Procedure', role: 'ป้องกัน Kernicterus / แก้ Biliary atresia' },
            { id: 'gi-bile', name: 'UDCA', role: 'เสริมขับน้ำดีใน Cholestatic jaundice' }
          ]
        }
      ]
    },

    'ped-airway': {
      patho: 'Croup (Parainfluenza): บวมใต้สายเสียง (Subglottic → Steeple sign) ไอเสียงก้องคล้ายหมาเห่า + Stridor · Epiglottitis (H. influenzae type b): ฝาปิดกล่องเสียงบวมมาก (Thumbprint sign) น้ำลายไหลยืด นั่งโน้มตัว (Tripod) ห้ามอ้าปากตรวจคอ! · AOM (S. pneumo/H. flu): แก้วหูโป่งแดงปวดหู',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'Croup ทุกระดับ: Single-dose Dexamethasone (0.6 mg/kg) · Epiglottitis: รีบเปิดทางเดินหายใจ (Intubation ใน OR) + IV Ceftriaxone · AOM: High-dose Amoxicillin',
          drugs: [
            { id: 'endo-steroids', name: 'Dexamethasone (Single dose)', role: '1st line Croup ทุกระดับความรุนแรง' },
            { id: 'ceph3', name: 'IV Ceftriaxone', role: '1st line Acute Epiglottitis (+ ใส่ท่อช่วยหายใจ)' },
            { id: 'amoxi', name: 'High-dose Amoxicillin', role: '1st line Acute Otitis Media (AOM)' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'Moderate–Severe Croup (Stridor ขณะพัก): พ่น Nebulized Epinephrine ทันที (สังเกตอาการ ≥2–4 ชม. กัน Rebound!) · AOM ไม่ดีขึ้นใน 48–72 ชม. เปลี่ยนเป็น Amoxi-Clav',
          drugs: [
            { id: 'resp-epinephrine', name: 'Nebulized Epinephrine (Adrenaline)', role: 'ลดบวมหลอดลมเร็วใน Moderate–Severe Croup' },
            { id: 'amoxi', name: 'Amoxicillin-Clavulanate', role: '2nd line AOM (ดื้อ/ซ้ำใน 30 วัน)' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'Epiglottitis ที่สงสัย MRSA บวก Vancomycin · AOM ที่แพ้ Penicillin ใช้ Cefuroxime / Ceftriaxone IM หรือ Azithromycin',
          drugs: [
            { id: 'vanco', name: 'IV Vancomycin', role: 'เสริมใน Epiglottitis สงสัย MRSA' },
            { id: 'ceph2', name: 'Cefuroxime / Azithromycin', role: 'AOM ที่แพ้ Penicillin' }
          ]
        }
      ]
    },

    'ped-diarrhea': {
      patho: 'ท้องเสียเฉียบพลันในเด็กส่วนใหญ่จากไวรัส (Rotavirus, Norovirus) ทำลายเยื่อบุลำไส้จนดูดซึมน้ำ/เกลือแร่ไม่ได้ เกิดภาวะขาดน้ำ (Dehydration — ประเมินตาโหล ปากแห้ง Skin turgor ซึม) และ Metabolic acidosis · ถ้าถ่ายเป็นมูกเลือดไข้สูงสงสัยแบคทีเรีย (Shigella, Salmonella, Campylobacter)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'หัวใจสำคัญคือ Rehydration! Mild–Moderate ใช้ Low-osmolarity ORS จิบบ่อย ๆ + เสริม Zinc (10–20 mg × 10–14 วัน ลดระยะเวลาท้องเสีย) · ห้ามให้ยาหยุดถ่าย (Loperamide) ในเด็ก!',
          drugs: [
            { id: 'gi-ors-loperamide', name: 'ORS (Oral Rehydration Salts)', role: '1st line ทดแทนน้ำและเกลือแร่' },
            { name: 'Oral Zinc Sulfate (10–14 วัน)', role: 'ลดความรุนแรงและระยะเวลาท้องเสีย' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'หากเด็กอาเจียนมากจนจิบ ORS ไม่ได้ให้ Single-dose Ondansetron · ถ้า Severe dehydration/ช็อก ให้ IV Crystalloid (NSS/RLS 20 mL/kg bolus)',
          drugs: [
            { id: 'gi-ondansetron', name: 'Ondansetron (Single dose)', role: 'ลดอาเจียนเพื่อให้จิบ ORS ได้' },
            { name: 'IV Crystalloid (NSS / RLS)', role: 'Severe dehydration / Hypovolemic shock' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'ให้ Antibiotics เฉพาะกรณีถ่ายเป็นมูกเลือด (Dysentery/Shigella), อหิวาต์, หรือทารก <3 เดือน/ภูมิคุ้มกันบกพร่อง: ใช้ Azithromycin หรือ Ceftriaxone',
          drugs: [
            { id: 'macro', name: 'Azithromycin', role: '1st line Dysentery (Shigella / Campylobacter)' },
            { id: 'ceph3', name: 'IV Ceftriaxone', role: 'Invasive bacterial diarrhea อาการรุนแรง' }
          ]
        }
      ]
    },

    'ped-uti': {
      patho: 'Pediatric UTI: เชื้อจากลำไส้ (E. coli >80%) ย้อนขึ้นทางเดินปัสสาวะ (มักพบร่วมกับ VUR ในเด็กเล็ก เสี่ยงไตเป็นแผลเป็น) · Intussusception: ลำไส้กลืนกัน (พบบ่อยสุด Ileocolic ในเด็ก 6–36 เดือน) ทำให้ปวดท้องบีบเป็นพัก ๆ ร้องงอขา คลำได้ก้อน Sausage-shaped และถ่ายเป็นมูกเลือดสีเยลลี่ (Currant jelly)',
      tx: [
        {
          line: 1, title: '1st Line',
          note: 'Febrile UTI (Pyelonephritis): เด็กกินได้ให้ Oral Cefixime/Amoxi-Clav · ทารก <3 เดือน/อาการหนักให้ IV Ceftriaxone (หรือ Ampi+Genta) · Intussusception: ทำ Air/Hydrostatic Enema reduction ทันที!',
          drugs: [
            { id: 'ceph3', name: 'IV Ceftriaxone / Oral Cefixime', role: '1st line Febrile Pediatric UTI' },
            { id: 'amoxi', name: 'Amoxicillin-Clavulanate / Cephalexin', role: '1st line Uncomplicated / Lower UTI' },
            { name: 'Pneumatic (Air) / Hydrostatic Enema', role: '1st line รักษา Intussusception (ไม่แตก)' }
          ]
        },
        {
          line: 2, title: '2nd Line',
          note: 'ทารกแรกเกิด (<1–2 เดือน) ใช้ Ampicillin + Gentamicin (ห้าม Ceftriaxone ในทารกเหลือง!) · Cystitis เด็กโตใช้ TMP-SMX หรือ Cefuroxime',
          drugs: [
            { id: 'amoxi', name: 'IV Ampicillin + Gentamicin', role: 'Neonatal UTI (<28 วัน)' },
            { id: 'ag', name: 'IV Gentamicin', role: 'คู่ Ampicillin ในทารกแรกเกิด' },
            { id: 'tmpsmx', name: 'TMP-SMX', role: 'Lower UTI / Prophylaxis ใน VUR เกรดสูง' }
          ]
        },
        {
          line: 3, title: '3rd Line',
          note: 'Intussusception ที่มี Peritonitis / ลำไส้แตก / ดื้อต่อ Enema → ผ่าตัดฉุกเฉิน + ให้ IV Abx (Ceftriaxone + Metronidazole)',
          drugs: [
            { id: 'metro', name: 'IV Ceftriaxone + Metronidazole', role: 'ก่อนผ่าตัดเมื่อสงสัยลำไส้ขาดเลือด/แตก' },
            { name: 'Emergent Surgical Reduction', role: 'Peritonitis / Perforation / Enema ล้มเหลว' }
          ]
        }
      ]
    }
  };

  window.DOCTOR_ENRICH_DATA = ENRICH;
})();
