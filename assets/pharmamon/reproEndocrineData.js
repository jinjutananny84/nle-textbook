/* Pharmamon / Pokedrug — Set 3: Reproductive & Endocrine/Hormonal Drugs (9 Cards #67–#75, 100% Unique Pokémon) */
(function () {
  const D = window.PHARMAMON_DATA;
  if (!D) return;

  D.DRUG_GROUPS.push({
    id: 'repro_endo',
    label: 'Repro & Endocrine (ฮอร์โมน/สูติฯ)',
    color: '#f472b6'
  });

  const REPRO_CARDS = [
    {
      id: 'repro-cocs', num: '67', name: 'Combined Oral Contraceptives (COCs)',
      nickname: 'สายน้ำฮอร์โมนรวม (ระวังลิ่มเลือด VTE & CYP3A4)',
      pkmRef: 'Milotic', pkmJa: 'ミロカロス', group: 'repro_endo', mech: 'Estrogen + Progestin (ยับยั้ง FSH/LH)',
      evoChain: 'repro_ob', evoStage: 1, evoLabel: 'Combined Contraceptive',
      accent: '#f472b6', secondary: '#38bdf8',
      partner: 'แนะนำวิธีคุมกำเนิดสำรองหากใช้คู่ยาเร่ง CYP3A4',
      emblems: [
        { type: 'heart', x: 148, y: 88, title: 'VTE / Thromboembolism & HTN', desc: 'Estrogen เพิ่มเสี่ยง DVT/PE/Stroke/MI โดยเฉพาะในผู้สูบบุหรี่อายุ ≥35 ปี, มีประวัติลิ่มเลือด หรือไมเกรนมี aura' },
        { type: 'cyp', x: 72, y: 130, title: 'CYP3A4 Inducers ลดฤทธิ์คุมกำเนิด', desc: 'Rifampicin, Carbamazepine, Phenytoin เร่งทำลายฮอร์โมนทำให้คุมกำเนิดพลาดได้' }
      ],
      kills: ['คุมกำเนิดประสิทธิภาพสูง', 'ลดปวดประจำเดือน ประจำเดือนมามาก สิว/ภาวะฮอร์โมนเกิน'],
      traps: ['ห้ามในผู้สูบบุหรี่อายุ ≥35 ปี, ประวัติ VTE, ไมเกรนชนิดมี aura!', 'Rifampicin / Carbamazepine / Phenytoin ทำให้ยาคุมพลาด'],
      pk: 'ยับยั้ง FSH/LH ป้องกันตกไข่ + มูกปากมดลูกเหนียวข้น + เยื่อบุโพรงมดลูกบาง',
      pearls: 'Milotic สวยสง่าแต่ระวังลิ่มเลือด! จำข้อห้าม COCs: สูบบุหรี่อายุ ≥35 ปี + ไมเกรนมี aura + ลิ่มเลือด + ยาเร่ง CYP3A4!',
      tagTeams: [], rivals: ['repro-coc-vte']
    },
    {
      id: 'repro-progestin', num: '68', name: 'Progestin-only (POP, Implant, DMPA) & Emergency Contraception',
      nickname: 'สายธรรมชาติไร้ Estrogen (DMPA ระวังกระดูกบาง)',
      pkmRef: 'Leafeon', pkmJa: 'リーフィア', group: 'repro_endo', mech: 'Progestins & EC (Levonorgestrel / Ulipristal)',
      evoChain: 'repro_ob', evoStage: 2, evoLabel: 'Progestin-Only / EC',
      accent: '#34d399', secondary: '#fef3c7',
      partner: 'Calcium + Vitamin D เมื่อใช้ DMPA ระยะยาว',
      emblems: [
        { type: 'marrow', x: 148, y: 96, title: 'Bone Mineral Density ลดลง (DMPA)', desc: 'DMPA ฉีดทุก 3 เดือน หากใช้ต่อเนื่องนานระวังมวลกระดูกลดลง (ควรเสริม Ca²⁺/Vit D)' },
        { type: 'blood', x: 74, y: 134, title: 'Irregular Bleeding / Amenorrhea', desc: 'พบเลือดออกกะปริบกะปรอยหรือขาดประจำเดือนได้บ่อย · คุมกำเนิดฉุกเฉินใช้ Levonorgestrel / Ulipristal' }
      ],
      kills: ['คุมกำเนิดในผู้ที่ต้องเลี่ยง Estrogen (เช่น ให้นมบุตร, มีความเสี่ยง VTE, ไมเกรนมี aura)', 'คุมกำเนิดฉุกเฉินหลังมีเพศสัมพันธ์ไม่ได้ป้องกัน'],
      traps: ['CYP3A4 inducers ลดประสิทธิภาพการคุมกำเนิดชนิดฮอร์โมน', 'DMPA ใช้ยาวนานโดยไม่ดูแลมวลกระดูก'],
      pk: 'มูกปากมดลูกข้น + ยับยั้งตกไข่ (DMPA/Implant) · ปลอดภัยในกลุ่มเสี่ยงลิ่มเลือดมากกว่า COCs',
      pearls: 'Leafeon ทางเลือกคุมกำเนิดไร้ Estrogen — จำ DMPA ฉีดทุก 3 เดือนระวังกระดูกบาง (BMD↓) + เลือดออกกะปริบกะปรอย!',
      tagTeams: ['repro-dmpa-ca'], rivals: ['repro-coc-vte']
    },
    {
      id: 'repro-uterotonics', num: '69', name: 'Oxytocin & Methylergonovine',
      nickname: 'แม่ลูกอ่อนบีบมดลูก PPH (Oxytocin น้ำคั่ง · Methylergonovine ห้าม HTN)',
      pkmRef: 'Kangaskhan', pkmJa: 'ガルーラ', group: 'repro_endo', mech: 'Uterotonics (Oxytocin-R / α-Adrenergic)',
      evoChain: 'repro_ob', evoStage: 3, evoLabel: 'Uterotonics (PPH)',
      accent: '#fbbf24', secondary: '#f472b6',
      partner: 'Active management of 3rd stage of labor (ป้องกัน/รักษา PPH)',
      emblems: [
        { type: 'sodium', x: 72, y: 102, title: 'Oxytocin: Water Intoxication / Na⁺ ต่ำ', desc: 'โครงสร้างคล้าย ADH — ให้ขนาดสูง/นานเสี่ยงน้ำคั่ง Hyponatremia และมดลูกบีบแรงเกิน (Uterine hyperstimulation)' },
        { type: 'heart', x: 150, y: 102, title: 'Methylergonovine: ห้ามใน HTN/Preeclampsia', desc: 'หดหลอดเลือดดันความดันพุ่งสูง ห้ามใช้ในผู้ป่วยความดันโลหิตสูงหรือ Preeclampsia เด็ดขาด!' }
      ],
      kills: ['ป้องกันและรักษาภาวะตกเลือดหลังคลอด (Postpartum Hemorrhage — PPH)', 'ชักนำ/เร่งการคลอดตามข้อบ่งชี้ (Oxytocin)'],
      traps: ['ห้ามให้ Methylergonovine ในผู้ป่วย Hypertension หรือ Preeclampsia/Eclampsia!'],
      pk: 'Oxytocin IV drip/IM · Methylergonovine IM (หดหลอดเลือดแรง)',
      pearls: 'Kangaskhan คู่แม่ลูกสูติกรรม — แยกแม่น: Oxytocin = น้ำคั่ง/Na⁺ ต่ำ (คล้าย ADH) · Methylergonovine = ห้ามในความดันสูง/Preeclampsia!',
      tagTeams: ['repro-pph-team'], rivals: ['repro-ergo-htn']
    },
    {
      id: 'repro-mgso4', num: '70', name: 'Magnesium Sulfate (Preeclampsia / Eclampsia)',
      nickname: 'ยักษ์หินกันชักครรภ์เป็นพิษ (เช็ค Reflex/RR/Urine + พก Ca Gluconate)',
      pkmRef: 'Onix', pkmJa: 'イワーク', group: 'repro_endo', mech: 'Anticonvulsant / Neuromuscular Stabilizer',
      evoChain: 'repro_ob', evoStage: 4, evoLabel: 'Eclampsia 1st-Line',
      accent: '#94a3b8', secondary: '#38bdf8',
      partner: 'Calcium gluconate (Antidote แก้ Mg Toxicity)',
      emblems: [
        { type: 'muscle', x: 74, y: 134, title: 'Loss of Patellar Reflex (DTR หาย)', desc: 'สัญญาณเตือนแรกสุดของ Mg toxicity คือ Deep tendon reflex ลดลงหรือหายไป!' },
        { type: 'lungs', x: 148, y: 92, title: 'Respiratory Depression & Oliguria', desc: 'ขับทางไตเป็นหลัก ต้องติดตาม RR (≥12–16/min) และ Urine output (≥30 mL/hr) เสมอ' },
        { type: 'shield', x: 148, y: 144, title: 'Antidote: Calcium Gluconate', desc: 'เตรียม Calcium gluconate IV ข้างเตียงเสมอสำหรับแก้ภาวะ Mg เกินขนาด!' }
      ],
      kills: ['ป้องกันและรักษาอาการชักใน Severe Preeclampsia และ Eclampsia (Drug of choice!)'],
      traps: ['ให้ยาต่อโดยไม่เช็ค DTR, RR, Urine output โดยเฉพาะในผู้ป่วยที่ไตเสื่อม/ปัสสาวะออกน้อย'],
      pk: 'ขับออกทางไตเป็นหลัก · เฝ้าระวัง 3 ค่าหลัก: Patellar reflex + Respiratory rate + Urine output',
      pearls: 'Onix กันชัก Preeclampsia/Eclampsia — จำ 3 ค่าต้องเช็ค (Reflex, RR, Urine) และ Antidote ข้างเตียงคือ Calcium gluconate!',
      tagTeams: ['repro-mg-ca'], rivals: []
    },
    {
      id: 'repro-ovulation', num: '71', name: 'Clomiphene Citrate & Letrozole',
      nickname: 'ไข่ฟักตัวกระตุ้นตกไข่ (ระวังครรภ์แฝด & OHSS)',
      pkmRef: 'Togepi', pkmJa: 'トゲピー', group: 'repro_endo', mech: 'SERM (Clomiphene) & Aromatase Inh (Letrozole)',
      evoChain: 'repro_ob', evoStage: 5, evoLabel: 'Ovulation Induction',
      accent: '#fde047', secondary: '#f472b6',
      partner: 'ติดตาม Ultrasound / ฮอร์โมน + hCG ตามโปรโตคอล',
      emblems: [
        { type: 'allergy', x: 150, y: 88, title: 'Multiple Gestation & OHSS', desc: 'กระตุ้น FSH/LH ทำให้ไข่ตกหลายใบ → เสี่ยงตั้งครรภ์แฝดและ Ovarian hyperstimulation syndrome' },
        { type: 'sun', x: 72, y: 126, title: 'Hot Flashes & Visual Symptoms', desc: 'ร้อนวูบวาบ อารมณ์แปรปรวน และอาการทางตา (เด่นใน Clomiphene)' }
      ],
      kills: ['กระตุ้นการตกไข่ในภาวะมีบุตรยากจากการไม่ตกไข่ (เช่น PCOS — Letrozole เป็น 1st-line แพร่หลาย)'],
      traps: ['ห้ามใช้ในหญิงตั้งครรภ์ หรือมีก้อน/ซีสต์รังไข่หรือเลือดออกผิดปกติที่ยังไม่วินิจฉัย'],
      pk: 'Clomiphene = SERM ลด negative feedback ที่ Hypothalamus · Letrozole = Aromatase inhibitor ลด Estrogen',
      pearls: 'Togepi ไข่กระตุ้นตกไข่ใน PCOS — จำ 2 SE เด่น: ครรภ์แฝด (Multiple gestation) + OHSS และร้อนวูบวาบ/ตาพร่า!',
      tagTeams: [], rivals: []
    },
    {
      id: 'endo-t4', num: '72', name: 'Levothyroxine (L-T4)',
      nickname: 'จิ้งจอกเก้าหางไฟสว่าง (กินท้องว่าง ห่าง Ca/Fe/Antacid)',
      pkmRef: 'Ninetales', pkmJa: 'キュウコン', group: 'repro_endo', mech: 'Thyroid Hormone Replacement (T4 → T3)',
      evoChain: 'endo_metab', evoStage: 1, evoLabel: 'Thyroid Replacement',
      accent: '#fb923c', secondary: '#fef08a',
      partner: 'เจาะติดตาม TSH & Free T4 ปรับขนาดยา',
      emblems: [
        { type: 'heart', x: 148, y: 92, title: 'Tachycardia / Hyperthyroid Symptoms', desc: 'เกินโดสทำให้ใจสั่น มือสั่น นอนไม่หลับ น้ำหนักลด เสี่ยง Angina/Arrhythmia ในผู้สูงอายุ/โรคหัวใจ' },
        { type: 'nomilk', x: 72, y: 134, title: 'กินท้องว่างก่อนเช้า · ห่าง Ca²⁺/Fe²⁺/PPI', desc: 'กินก่อนอาหารเช้า 30–60 นาที และเว้นระยะห่างจากแคลเซียม ธาตุเหล็ก ยาลดกรด PPI Cholestyramine' }
      ],
      kills: ['Hypothyroidism (Drug of choice)', 'TSH suppression ในมะเร็งไทรอยด์บางชนิด'],
      traps: ['กินพร้อม Calcium, Iron, Antacids, PPIs, Sucralfate, Cholestyramine → ดูดซึมตกฮวบ!'],
      pk: 'ครึ่งชีวิตยาว (~7 วัน) กินวันละครั้งตอนท้องว่าง · เริ่มโดสต่ำในผู้สูงอายุ/โรคหัวใจ ("Start low, go slow")',
      pearls: 'Ninetales ฮอร์โมน T4 — จำแม่น: กินท้องว่างก่อนอาหารเช้า ห่างจาก Ca²⁺/Fe²⁺/Antacid และระวังใจสั่นเมื่อเกินโดส!',
      tagTeams: [], rivals: ['endo-t4-minerals']
    },
    {
      id: 'endo-antithyroid', num: '73', name: 'Methimazole & Propylthiouracil (PTU)',
      nickname: 'แม่มดต้านไทรอยด์ (ไข้เจ็บคอเช็ค CBC · PTU ตับ/ไตรมาส 1)',
      pkmRef: 'Mismagius', pkmJa: 'ムウマージ', group: 'repro_endo', mech: 'Thioamides (Thyroid Peroxidase Inhibitors)',
      evoChain: 'endo_metab', evoStage: 2, evoLabel: 'Antithyroid',
      accent: '#c084fc', secondary: '#f43f5e',
      partner: 'Beta-blocker (Propranolol) ช่วงแรกคุมอาการใจสั่น/มือสั่น',
      emblems: [
        { type: 'marrow', x: 148, y: 88, title: 'Agranulocytosis (ไข้สูงเจ็บคอ!)', desc: 'หากมีไข้สูง เจ็บคอ แผลในปาก ต้องหยุดยาและเจาะ CBC ทันทีเพื่อคัดกรองเม็ดเลือดขาวนิวโทรฟิลต่ำมาก!' },
        { type: 'liver', x: 94, y: 138, title: 'Hepatotoxicity (เด่นใน PTU) & ไตรมาส 1', desc: 'PTU เสี่ยงตับอักเสบรุนแรง แต่เลือกใช้ในไตรมาส 1 ของการตั้งครรภ์และ Thyroid storm (PTU บล็อก T4→T3 ด้วย)' }
      ],
      kills: ['Hyperthyroidism (Graves disease — Methimazole 1st-line ทั่วไป)', 'PTU: ไตรมาส 1 การตั้งครรภ์ & Thyroid storm'],
      traps: ['ห้ามกินยาต่อเมื่อมีไข้เจ็บคอโดยไม่ตรวจ CBC!', 'Methimazole เลี่ยงไตรมาส 1 (Aplasia cutis) → ใช้ PTU ไตรมาส 1 แล้วสลับเป็น Methimazole ไตรมาส 2–3'],
      pk: 'ยับยั้ง Thyroid peroxidase (PTU ยับยั้ง peripheral 5′-deiodinase ด้วย)',
      pearls: 'Mismagius ต้านไทรอยด์ — จำ 2 จุดตัดออกสอบ: "ไข้เจ็บคอ = เช็ค CBC (Agranulocytosis)" และ "PTU = ไตรมาส 1 / Thyroid storm แต่ระวังพิษตับ"!',
      tagTeams: ['endo-thyroid-bb'], rivals: []
    },
    {
      id: 'endo-steroids', num: '74', name: 'Hydrocortisone / Prednisolone / Dexamethasone',
      nickname: 'สิงโตไฟกดอักเสบแรง (ห้ามหยุดกะทันหัน · ต้อง Taper!)',
      pkmRef: 'Entei', pkmJa: 'エンテイ', group: 'repro_endo', mech: 'Systemic Glucocorticoids',
      evoChain: 'endo_metab', evoStage: 3, evoLabel: 'Systemic Steroids',
      accent: '#f97316', secondary: '#fbbf24',
      partner: 'Calcium + Vit D / Bisphosphonate (ระยะยาว) · PPI ในกลุ่มเสี่ยงแผลกระเพาะ',
      emblems: [
        { type: 'allergy', x: 148, y: 86, title: 'Cushingoid / น้ำตาลขึ้น / กระดูกพรุน / ติดเชื้อ', desc: 'หน้ากลม ไขมันสะสม น้ำตาลสูง ความดันขึ้น กระดูกบาง แผลกระเพาะ และติดเชื้อง่าย (คัดกรอง Strongyloides!)' },
        { type: 'hourglass', x: 72, y: 134, title: 'ห้ามหยุดกะทันหัน (Taper กัน Adrenal Crisis)', desc: 'ใช้ต่อเนื่องกดแกน HPA — หยุดทันทีเสี่ยง Adrenal crisis (ความดันตก ช็อก Na⁺ ต่ำ น้ำตาลต่ำ)!' }
      ],
      kills: ['ภาวะอักเสบ/ภูมิคุ้มกันทำลายตนเอง/แพ้รุนแรง', 'Adrenal insufficiency (Hydrocortisone)', 'Dexamethasone: ต้านอักเสบแรง นาน Mineralocorticoid ต่ำ'],
      traps: ['ห้ามหยุดยาเองกะทันหันหลังใช้ต่อเนื่อง!', 'ห้ามให้ Live vaccines ในผู้ที่ได้รับยากดภูมิขนาดสูง และระวัง Strongyloides hyperinfection'],
      pk: 'Hydrocortisone (สั้น, มี mineralocorticoid) · Prednisolone (กลาง) · Dexamethasone (ยาว, แรง, ไม่คั่งเกลือ)',
      pearls: 'Entei กดอักเสบแรงสุด — จำกิมมิค: Cushing/น้ำตาล/กระดูกบาง + "ต้อง Taper ห้ามหยุดกะทันหัน" + ระวัง Live vaccines & Strongyloides!',
      tagTeams: ['endo-steroid-bone'], rivals: ['endo-steroid-stop']
    },
    {
      id: 'endo-dm', num: '75', name: 'Insulin · Metformin · Sulfonylureas · SGLT2i · GLP-1 RA',
      nickname: 'พยาบาลเบาหวาน (Hypoglycemia · Metformin ไต · SGLT2i รา/DKA)',
      pkmRef: 'Audino', pkmJa: 'タブンネ', group: 'repro_endo', mech: 'Antidiabetic Agents (Multi-Mechanism)',
      evoChain: 'endo_metab', evoStage: 4, evoLabel: 'Diabetes Care',
      accent: '#38bdf8', secondary: '#f9a8d4',
      partner: 'ติดตาม SMBG / HbA1c และปรับโดสตามค่าไต/โภชนาการ',
      emblems: [
        { type: 'lightning', x: 72, y: 96, title: 'Hypoglycemia (Insulin / Sulfonylureas)', desc: 'น้ำตาลตก ใจสั่น เหงื่อแตก ซึมชัก เด่นใน Insulin และ Sulfonylureas (แอลกอฮอล์ยิ่งเสริม!)' },
        { type: 'kidney', x: 148, y: 96, title: 'Metformin: ไตเสื่อม & Lactic Acidosis', desc: 'ป่วน GI ช่วงแรก · ขับทางไต ระวัง Lactic acidosis เมื่อ eGFR <30, ภาวะช็อก/ขาดออกซิเจน หรือฉีด Contrast' },
        { type: 'bladder', x: 110, y: 148, title: 'SGLT2i: ติดเชื้อรา & Euglycemic DKA', desc: 'ขับกลูโคสทางปัสสาวะ (ดีต่อหัวใจ/ไต) แต่ระวัง Genital mycotic infection, ขาดน้ำ และ Euglycemic DKA' }
      ],
      kills: ['Type 1 DM (Insulin)', 'Type 2 DM (Metformin 1st-line · SGLT2i/GLP-1 RA เด่นป้องกันหัวใจและไต!)'],
      traps: ['แอลกอฮอล์เพิ่มความเสี่ยงทั้ง Hypoglycemia และ Lactic acidosis', 'ห้ามใช้ Metformin ในภาวะไตเสื่อมรุนแรงหรือ Acute hypoxia/shock'],
      pk: 'Insulin/SU = ระวังน้ำตาลตก · Metformin = 1st-line เช็ค eGFR · SGLT2i = เชื้อรา/DKA · GLP-1 RA = ลดน้ำหนัก/คลื่นไส้',
      pearls: 'Audino คุมเบาหวานครบทีม — แยกพิษเด่น 3 จุด: Insulin/SU (น้ำตาลตก) · Metformin (GI/Lactic acidosis ไตเสื่อม) · SGLT2i (เชื้อรา/Euglycemic DKA)!',
      tagTeams: [], rivals: ['endo-dm-alc']
    }
  ];

  const REPRO_BOSSES = [
    {
      id: 'b-preeclampsia-pph', name: 'Preeclampsia & PPH Crisis', bug: 'Eclampsia Seizure · Postpartum Hemorrhage',
      villain: 'Crimson Tide', accent: '#f472b6',
      scenario: 'คุณแม่ตั้งครรภ์ความดัน 170/110 โปรตีนรั่วในปัสสาวะเสี่ยงชัก Eclampsia และหลังคลอดมดลูกไม่หดตัวตกเลือด (PPH) — เลือกยาและตัวแก้พิษให้ถูก!',
      counters: ['repro-mgso4', 'repro-uterotonics'],
      counterLabel: 'กันชัก = MgSO4 (พก Calcium gluconate) · PPH ในคนไข้ HTN = Oxytocin (ห้าม Methylergonovine!)',
      trapIds: ['repro-cocs'],
      trapReason: 'ห้ามให้ Methylergonovine ในผู้ป่วยความดันสูง/Preeclampsia และขณะให้ MgSO4 ต้องเช็ค Patellar reflex, RR และ Urine output เสมอ!'
    },
    {
      id: 'b-thyroid-dka', name: 'Thyroid Storm & Metabolic Crisis', bug: 'Thyrotoxicosis · Adrenal Crisis · Lactic Acidosis',
      villain: 'Solar Flare', accent: '#f97316',
      scenario: 'เคสไทรอยด์เป็นพิษตั้งครรภ์ไตรมาส 1 + เคสกิน Steroid นานแล้วหยุดเองจนความดันตก + เคสเบาหวานไตวาย eGFR 20 กิน Metformin!',
      counters: ['endo-antithyroid', 'endo-steroids', 'endo-dm'],
      counterLabel: 'ไตรมาส 1/Thyroid storm = PTU + Propranolol · Adrenal crisis = Hydrocortisone IV · ไตวาย = หยุด Metformin เปลี่ยนเป็น Insulin',
      trapIds: ['endo-t4'],
      trapReason: 'Methimazole/PTU มีไข้เจ็บคอต้องเช็ค CBC ทันที · ห้ามหยุด Steroid กะทันหัน · ห้ามใช้ Metformin เมื่อ eGFR ต่ำมาก/ช็อก!'
    }
  ];

  const REPRO_TAG_TEAMS = [
    {
      id: 'repro-mg-ca',
      title: 'คู่หูกันชัก Preeclampsia + ตัวแก้พิษ',
      drugs: ['repro-mgso4', 'repro-uterotonics'],
      drugNames: 'Magnesium Sulfate + Calcium Gluconate (Antidote)',
      bossId: 'b-preeclampsia-pph',
      why: 'MgSO4 ป้องกันชักใน Preeclampsia/Eclampsia แต่ต้องเตรียม Calcium gluconate ข้างเตียงเผื่อ DTR หายหรือ RR ตก'
    },
    {
      id: 'repro-pph-team',
      title: 'กู้ชีพตกเลือดหลังคลอด (PPH)',
      drugs: ['repro-uterotonics', 'repro-mgso4'],
      drugNames: 'Oxytocin (1st-line PPH) + ตรวจความดันก่อนให้ Methylergonovine',
      bossId: 'b-preeclampsia-pph',
      why: 'Oxytocin เป็น 1st-line ใน PPH (ระวังน้ำคั่งถ้าให้นาน) ส่วน Methylergonovine ใช้ได้เฉพาะเมื่อไม่มี HTN/Preeclampsia'
    },
    {
      id: 'endo-thyroid-bb',
      title: 'คุมไทรอยด์เป็นพิษครบคู่',
      drugs: ['endo-antithyroid', 'endo-t4'],
      drugNames: 'Methimazole / PTU + Beta-Blocker (Propranolol)',
      bossId: 'b-thyroid-dka',
      why: 'Thioamides ยับยั้งการสร้างฮอร์โมนใหม่ ส่วน Propranolol ช่วยคุมอาการใจสั่น มือสั่น และลดการเปลี่ยน T4 → T3 ช่วงแรก'
    },
    {
      id: 'endo-steroid-bone',
      title: 'ป้องกันพิษ Steroid ระยะยาว',
      drugs: ['endo-steroids', 'endo-dm'],
      drugNames: 'Systemic Steroids + Calcium/Vit D (และ PPI ในกลุ่มเสี่ยง)',
      bossId: 'b-thyroid-dka',
      why: 'Steroid ระยะยาวทำให้กระดูกพรุนและน้ำตาลขึ้น จึงควรเสริม Ca/Vit D (หรือ Bisphosphonate) และค่อย ๆ Taper เมื่อหยุดยา'
    }
  ];

  const REPRO_RIVALS = [
    {
      id: 'repro-coc-vte',
      drugId: 'repro-cocs',
      leftLabel: 'COCs (Estrogen + Progestin)',
      rightLabel: 'สูบบุหรี่อายุ ≥35 ปี / ไมเกรนมี Aura / CYP3A4 Inducers',
      type: 'VTE & Contraceptive Failure',
      danger: 'ลิ่มเลือดอุดตัน (DVT/PE/Stroke) หรือยาคุมพลาด!',
      why: 'ห้ามใช้ COCs ในผู้สูบบุหรี่อายุ ≥35 ปีหรือไมเกรนมี aura (เสี่ยง VTE/Stroke สูง) และ Rifampicin/CBZ/Phenytoin ลดฤทธิ์คุมกำเนิด'
    },
    {
      id: 'repro-ergo-htn',
      drugId: 'repro-uterotonics',
      leftLabel: 'Methylergonovine',
      rightLabel: 'Hypertension / Preeclampsia',
      type: 'Severe Vasoconstriction',
      danger: 'ความดันพุ่งวิกฤต / Stroke!',
      why: 'Methylergonovine กระตุ้น α-adrenergic หดหลอดเลือดแรง ห้ามใช้ในผู้ป่วยความดันสูงหรือ Preeclampsia เด็ดขาด!'
    },
    {
      id: 'endo-t4-minerals',
      drugId: 'endo-t4',
      leftLabel: 'Levothyroxine (L-T4)',
      rightLabel: 'Calcium / Iron / Antacids / PPIs',
      type: 'Absorption Blockade',
      danger: 'ยาไม่ดูดซึม · คุม Hypothyroid ไม่ได้!',
      why: 'แร่ธาตุ 2+, 3+ และยาลดกรดจับกับ Levothyroxine ในทางเดินอาหาร ต้องกิน T4 ตอนท้องว่างก่อนเช้าและเว้นห่าง ≥4 ชม.'
    },
    {
      id: 'endo-steroid-stop',
      drugId: 'endo-steroids',
      leftLabel: 'Systemic Steroids (ใช้ต่อเนื่อง)',
      rightLabel: 'หยุดยากะทันหัน / Live Vaccines',
      type: 'HPA Axis Suppression',
      danger: 'Adrenal Crisis (ช็อก) / ติดเชื้อจากวัคซีน!',
      why: 'หยุด Steroid ทันทีหลังกดแกน HPA ทำให้เกิด Adrenal crisis และห้ามฉีด Live vaccines เมื่อได้รับขนาดกดภูมิสูง'
    },
    {
      id: 'endo-dm-alc',
      drugId: 'endo-dm',
      leftLabel: 'Insulin / SU / Metformin',
      rightLabel: 'แอลกอฮอล์ · ไตเสื่อมรุนแรง / Hypoxia',
      type: 'Metabolic Toxicity',
      danger: 'Hypoglycemia รุนแรง & Lactic Acidosis!',
      why: 'แอลกอฮอล์ยับยั้งการสร้างน้ำตาลที่ตับ (เสี่ยง Hypoglycemia) และร่วมกับ Metformin ในไตเสื่อม/ช็อกเพิ่มเสี่ยง Lactic acidosis!'
    }
  ];

  const REPRO_EVO_CHAINS = [
    {
      id: 'repro_ob',
      title: 'สายสืบพันธุ์ & สูติกรรม (Reproductive & OB)',
      desc: 'COCs (VTE) · Progestin/DMPA · Oxytocin/Methylergonovine · MgSO4 · Clomiphene/Letrozole',
      moa: 'ปรับสมดุลแกน HPO ด้วย Estrogen/Progestin (คุมกำเนิด) หรือ SERM/AI (กระตุ้นตกไข่) และควบคุมมดลูก/ระบบประสาทในสูติกรรม (Uterotonics & MgSO4)',
      keyPoints: [
        'COCs: ห้ามในผู้สูบบุหรี่อายุ ≥35 ปี, ประวัติ VTE, ไมเกรนมี aura · ระวัง Rifampicin/CBZ/Phenytoin ลดฤทธิ์คุมกำเนิด',
        'Progestin-only (DMPA): ไม่มี Estrogen แต่ใช้ยาวระวังกระดูกบาง (BMD↓) + เลือดออกกะปริบกะปรอย',
        'Uterotonics: Oxytocin ระวังน้ำคั่ง/Na⁺ ต่ำ · Methylergonovine ห้ามในความดันสูง/Preeclampsia!',
        'MgSO4 (Preeclampsia/Eclampsia): เช็ค Reflex, RR, Urine output เสมอ + พก Calcium gluconate เป็น Antidote!'
      ],
      members: ['repro-cocs', 'repro-progestin', 'repro-uterotonics', 'repro-mgso4', 'repro-ovulation']
    },
    {
      id: 'endo_metab',
      title: 'สายต่อมไร้ท่อ & เมตาบอลิซึม (Endocrine & DM)',
      desc: 'Levothyroxine (T4) · Methimazole/PTU · Systemic Steroids · Insulin & Antidiabetics',
      moa: 'ทดแทน/ยับยั้งฮอร์โมนไทรอยด์ (T4 / Thioamides), กดการอักเสบผ่าน Glucocorticoid receptor และควบคุมระดับกลูโคสผ่าน Insulin/Metformin/SGLT2i/GLP-1 RA',
      keyPoints: [
        'Levothyroxine: กินตอนท้องว่างก่อนอาหารเช้า เว้นระยะจาก Ca²⁺/Fe²⁺/Antacids/PPIs · เกินโดสระวังใจสั่น',
        'Methimazole/PTU: ไข้สูงเจ็บคอให้หยุดยาและเจาะ CBC ทันที (Agranulocytosis!) · PTU ใช้ไตรมาส 1 & Thyroid storm แต่ระวังพิษตับ',
        'Systemic Steroids: ห้ามหยุดกะทันหัน (Taper กัน Adrenal crisis!) ระวัง Cushing, น้ำตาลขึ้น, กระดูกพรุน, Strongyloides',
        'DM Drugs: Insulin/SU ระวัง Hypoglycemia · Metformin ระวัง Lactic acidosis เมื่อไตเสื่อม/ช็อก · SGLT2i ระวังเชื้อรา & Euglycemic DKA'
      ],
      members: ['endo-t4', 'endo-antithyroid', 'endo-steroids', 'endo-dm']
    }
  ];

  D.PHARMAMONS.push(...REPRO_CARDS);
  D.BOSSES.push(...REPRO_BOSSES);
  D.TAG_TEAMS.push(...REPRO_TAG_TEAMS);
  D.RIVALS.push(...REPRO_RIVALS);
  D.EVO_CHAINS.push(...REPRO_EVO_CHAINS);

  REPRO_CARDS.forEach(p => { D.byId[p.id] = p; });
  REPRO_BOSSES.forEach(b => { D.bossById[b.id] = b; });

  const allGrp = D.DRUG_GROUPS.find(g => g.id === 'all');
  if (allGrp) allGrp.label = `ทั้งหมด (${D.PHARMAMONS.length})`;
})();
