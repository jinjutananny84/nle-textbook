/* Pharmamon / Pokedrug — Set 7A/7B (Final): Topical · Derm · Eye · Antidotes · ER/ICU · Anesthesia (13 Cards #110–#122)
   + Gap-Fill Bonus (4 Cards #123–#126 → Repro/Endo, CNS, Respiratory) — 100% Unique Pokémon */
(function () {
  const D = window.PHARMAMON_DATA;
  if (!D) return;

  // New SE / PK emblems for this set
  Object.assign(D.SE_EMBLEMS, {
    thermo: { id: 'thermo', label: 'ไข้พุ่ง / Malignant Hyperthermia', organ: 'ระบบทั่วไป', color: '#f97316', short: 'MH / Fever' },
    gauge:  { id: 'gauge',  label: 'ความดันขึ้น-ลง (BP / MAP)',       organ: 'หัวใจ',       color: '#f43f5e', short: 'BP Swing' }
  });

  D.DRUG_GROUPS.push(
    { id: 'derm_eye', label: 'Topical Derm & Eye (ผิวหนัง/ตา)', color: '#a3e635' },
    { id: 'er_anes',  label: 'Antidotes · ER/ICU · Anesthesia', color: '#f97316' }
  );

  const SET7_CARDS = [
    // ================= 7A: TOPICAL, DERMATOLOGY & OPHTHALMOLOGY =================
    {
      id: 'derm-steroid', num: '110', name: 'Topical Corticosteroids (Clobetasol · Betamethasone · Triamcinolone · Hydrocortisone)',
      nickname: 'จิตรกรครีม 4 ระดับความแรง (หน้า/ขาหนีบ/เด็ก = Low potency เสมอ)',
      pkmRef: 'Smeargle', pkmJa: 'ドーブル', group: 'derm_eye', mech: 'Topical Glucocorticoids (Class I–VII Potency)',
      evoChain: 'derm_eye', evoStage: 1, evoLabel: 'Potency Ladder',
      accent: '#a3e635', secondary: '#65a30d',
      partner: 'Moisturizers / Emollients (ทาคู่เป็นประจำใน Eczema)',
      emblems: [
        { type: 'skin', x: 74, y: 128, title: 'ผิวบางใส · รอยแตกลาย · เส้นเลือดฝอย', desc: 'Skin atrophy, Striae, Telangiectasia + Perioral dermatitis, Steroid acne, Hypopigmentation · ทาพื้นที่กว้างนาน ๆ กดแกน HPA ได้' },
        { type: 'shield', x: 148, y: 88, title: 'หน้า/ซอกพับ/ขาหนีบ/เด็กเล็ก = Low potency', desc: 'ผิวบางดูดซึมสูง ใช้ Hydrocortisone 1% · ฝ่ามือ-ฝ่าเท้า/Psoriasis plaque หนาใช้ High/Super-potent (Clobetasol) ระยะสั้น · Ointment แรง/ชุ่มชื้นสุด > Cream > Lotion' },
        { type: 'allergy', x: 146, y: 138, title: 'ห้ามทาเดี่ยวบนเชื้อรา (Tinea incognito)', desc: 'สเตียรอยด์กดการอักเสบจนผื่นกลากลุกลามผิดรูป วินิจฉัยยาก — ต้องตัดเชื้อรา (KOH) ก่อนเสมอ' }
      ],
      kills: ['Atopic dermatitis, Contact dermatitis, Psoriasis, Lichen simplex chronicus', 'เลือกความแรงตามตำแหน่ง + ชนิดเนื้อยา (Ointment > Cream > Lotion/Solution สำหรับหนังศีรษะ)'],
      traps: ['ทา High-potency บนใบหน้า เปลือกตา ขาหนีบ หรือเด็กเล็ก', 'ทาเดี่ยวบนผื่นเชื้อรา/ไวรัสโดยไม่มียาต้านเชื้อ (Tinea incognito)'],
      pk: 'ดูดซึมตามความบางของผิว: เปลือกตา/ถุงอัณฑะ > ใบหน้า > ซอกพับ > ลำตัว > ฝ่ามือ-ฝ่าเท้า',
      pearls: 'Smeargle ทาครีม 4 เฉดความแรง — จำ 3 จุด: ผิวบาง-ลาย-เส้นเลือดฝอย · หน้า/ขาหนีบ/เด็กใช้ Low potency · ห้ามทาเดี่ยวบนกลาก (Tinea incognito)!',
      tagTeams: [], rivals: ['set7-steroid-tinea']
    },
    {
      id: 'derm-retinoid', num: '111', name: 'Topical Tretinoin · Adapalene & Oral Isotretinoin',
      nickname: 'ไฟเผาสิวตัวจบ (Teratogen รุนแรง · ปากแห้งแตก · ห้ามชน Tetracyclines)',
      pkmRef: 'Cyndaquil', pkmJa: 'ヒノアラシ', group: 'derm_eye', mech: 'Vitamin A Derivatives (RAR/RXR Retinoids)',
      evoChain: 'derm_eye', evoStage: 2, evoLabel: 'Acne Retinoid',
      accent: '#fb923c', secondary: '#1e3a8a',
      partner: 'Benzoyl peroxide (คู่ Topical retinoid ในสิวอักเสบ) + กันแดด/ลิปบาล์ม',
      emblems: [
        { type: 'preg', x: 148, y: 86, title: 'Teratogen รุนแรงมาก (Isotretinoin)', desc: 'Craniofacial, cardiac, CNS defects — ตรวจครรภ์ + คุมกำเนิด 2 วิธี ก่อน/ระหว่าง/หลังหยุดยา ≥1 เดือน · Topical retinoid ก็เลี่ยงในหญิงตั้งครรภ์' },
        { type: 'sun', x: 74, y: 130, title: 'ปากแห้งแตก + แพ้แดด', desc: 'Cheilitis, ตาแห้ง, ผิวลอก, Photosensitivity · Topical ทาก่อนนอน (Adapalene เสถียรต่อแสง/ระคายน้อยกว่า Tretinoin)' },
        { type: 'liver', x: 146, y: 140, title: 'เจาะ LFT + Triglycerides', desc: 'Isotretinoin ทำ TG สูง (เสี่ยง Pancreatitis), ตับอักเสบ, ปวดกล้ามเนื้อ, อารมณ์เปลี่ยน — ติดตามเลือดเป็นระยะ' }
      ],
      kills: ['Topical (Adapalene, Tretinoin): 1st-line สิวอุดตัน (Comedonal acne) และสิวทั่วไป', 'Oral Isotretinoin: Severe nodulocystic acne / สิวดื้อยาที่เริ่มมีแผลเป็น'],
      traps: ['Isotretinoin + Tetracyclines (Doxy/Minocycline) → Pseudotumor cerebri (IIH)', 'หญิงตั้งครรภ์/ให้นมบุตร · Vitamin A เสริมขนาดสูง (Hypervitaminosis A)'],
      pk: 'Oral Isotretinoin ลดขนาดและการสร้างไขมันของต่อมไขมันอย่างมาก · Topical ปรับการผลัดเซลล์ (comedolytic)',
      pearls: 'Cyndaquil เผาสิวจนเกลี้ยง — จำ 3 จุด: Teratogen (คุมกำเนิด 2 วิธี) · ปากแห้งแตก/แพ้แดด · เจาะ LFT + TG และห้ามคู่ Tetracycline (IIH)!',
      tagTeams: ['set7-acne-duo'], rivals: ['set7-iso-tetra']
    },
    {
      id: 'derm-cni-bpo', num: '112', name: 'Topical Tacrolimus · Pimecrolimus & Benzoyl Peroxide (BPO)',
      nickname: 'ดอกไม้ทาหน้า-เปลือกตาไม่ทำผิวบาง + BPO ฟอกผ้าสีตก',
      pkmRef: 'Comfey', pkmJa: 'キュワワー', group: 'derm_eye', mech: 'Topical Calcineurin Inhibitors & Keratolytic/Antibacterial',
      evoChain: 'derm_eye', evoStage: 3, evoLabel: 'Steroid-Sparing',
      accent: '#86efac', secondary: '#f472b6',
      partner: 'Topical Clindamycin หรือ Adapalene (คู่กับ BPO ในสิวอักเสบ)',
      emblems: [
        { type: 'shield', x: 148, y: 88, title: 'Steroid-sparing: ไม่ทำผิวบาง', desc: 'Topical CNI ยับยั้ง calcineurin ลด IL-2 ของ T-cell · ใช้บริเวณผิวบาง (หน้า เปลือกตา ซอกพับ) ใน Atopic dermatitis · แสบร้อนชั่วคราวช่วงแรก · ใช้ได้ตั้งแต่อายุ ≥2 ปี' },
        { type: 'redskin', x: 74, y: 130, title: 'BPO ฟอกสีผ้า + กันเชื้อสิวดื้อยา', desc: 'BPO ปล่อย oxygen radical ฆ่า C. acnes ไม่ทำให้ดื้อยา · ผิวแห้งลอก ฟอกเสื้อผ้า/ปลอกหมอนด่างขาว · ห้ามใช้ Topical antibiotic เดี่ยวในสิว ต้องคู่ BPO' }
      ],
      kills: ['Tacrolimus / Pimecrolimus: Atopic dermatitis บริเวณผิวบาง (เลี่ยงสเตียรอยด์)', 'BPO: Acne vulgaris (คู่ Topical Clindamycin เพื่อกันเชื้อดื้อยา)'],
      traps: ['ทา Topical CNI บนผิวติดเชื้อไวรัส/แบคทีเรีย (เช่น HSV — Eczema herpeticum) หรือเด็ก < 2 ปี', 'ทา Tretinoin พร้อม BPO เวลาเดียวกัน (BPO ออกซิไดซ์ Tretinoin) — แต่คู่ Adapalene ได้'],
      pk: 'Topical CNI ไม่ทำ skin atrophy (ต่างจาก topical steroid) · มีคำเตือนเรื่องมะเร็งผิว/lymphoma จึงใช้ระยะสั้นและเลี่ยงแดด',
      pearls: 'Comfey ดอกไม้ปลอบผิว — Tacrolimus/Pimecrolimus ทาหน้า-เปลือกตาได้ไม่ทำผิวบาง · BPO ฆ่าเชื้อสิวไม่ดื้อยาแต่ฟอกผ้าด่าง!',
      tagTeams: ['set7-acne-duo'], rivals: []
    },
    {
      id: 'eye-glaucoma', num: '113', name: 'Latanoprost · Timolol · Brimonidine · Acetazolamide/Dorzolamide · Pilocarpine',
      nickname: 'ดาวทะเลลดความดันลูกตา (Latanoprost ขนตายาว · Timolol ห้ามหอบ · Pilocarpine ม่านตาหด)',
      pkmRef: 'Starmie', pkmJa: 'スターミー', group: 'derm_eye', mech: 'Antiglaucoma / IOP-Lowering Agents',
      evoChain: 'derm_eye', evoStage: 4, evoLabel: 'Glaucoma Drops',
      accent: '#818cf8', secondary: '#f43f5e',
      partner: 'Nasolacrimal occlusion หลังหยอด · Laser peripheral iridotomy (Acute angle-closure)',
      emblems: [
        { type: 'eye', x: 74, y: 106, title: 'Latanoprost: ขนตายาว + ม่านตาสีเข้มถาวร', desc: 'PGF2α analog เพิ่ม uveoscleral outflow (1st-line Open-angle) · Iris hyperpigmentation, Eyelash growth, ตาแดง, เบ้าตาลึก' },
        { type: 'lungs', x: 148, y: 92, title: 'Timolol: หยอดตาก็ดูดซึมได้', desc: 'β-blocker ลดการสร้าง aqueous → Bronchospasm, Bradycardia, AV block · ห้ามใน Asthma/COPD รุนแรง/Brady · กดหัวตา 1–2 นาทีลดดูดซึม' },
        { type: 'nerve', x: 146, y: 140, title: 'Pilocarpine: ม่านตาหดเล็ก', desc: 'Cholinergic หด ciliary muscle เปิด trabecular meshwork (Acute angle-closure หลัง IOP เริ่มลด) · Miosis มองกลางคืนไม่ชัด ปวดคิ้ว · Brimonidine ห้ามเด็ก < 2 ปี (กดหายใจ) · Acetazolamide: แพ้ Sulfa, Metabolic acidosis, K⁺ ต่ำ, นิ่ว' }
      ],
      kills: ['Open-angle glaucoma: Latanoprost 1st-line → Timolol / Brimonidine / Dorzolamide', 'Acute angle-closure (ฉุกเฉิน): Acetazolamide IV/PO + Timolol + Brimonidine + Pilocarpine (เมื่อ IOP เริ่มลด) → Laser iridotomy'],
      traps: ['Timolol ใน Asthma, COPD รุนแรง, Sinus bradycardia, AV block ระดับ 2–3', 'Brimonidine ในเด็ก < 2 ปี · Acetazolamide ในผู้แพ้ Sulfonamide รุนแรง'],
      pk: 'Latanoprost เพิ่ม outflow · Timolol/Brimonidine/CAI ลดการสร้าง aqueous humor · Pilocarpine เพิ่ม trabecular outflow',
      pearls: 'Starmie แกนตาเรืองแสง — Latanoprost ขนตายาว/ตาสีเข้ม · Timolol ห้ามหอบหืด-หัวใจช้า · Pilocarpine ม่านตาหด · Brimonidine ห้ามเด็ก < 2 ปี!',
      tagTeams: ['set7-aacg-team'], rivals: ['set7-timolol-asthma']
    },
    {
      id: 'eye-mydriatic', num: '114', name: 'Tropicamide · Atropine Eye Drops & Ophthalmic Steroids (Prednisolone Acetate)',
      nickname: 'นกตาโตขยายม่านตา (ห้ามหยอดสเตียรอยด์ในแผลกระจกตาเริม!)',
      pkmRef: 'Natu', pkmJa: 'ネイティ', group: 'derm_eye', mech: 'Mydriatics / Cycloplegics & Topical Ocular Corticosteroids',
      evoChain: 'derm_eye', evoStage: 5, evoLabel: 'Dilate & Calm',
      accent: '#4ade80', secondary: '#dc2626',
      partner: 'Fluorescein staining (คัดกรองแผลกระจกตาก่อนสั่งสเตียรอยด์)',
      emblems: [
        { type: 'eye', x: 148, y: 88, title: 'ม่านตาขยาย ตาพร่า สู้แสงไม่ได้', desc: 'Tropicamide (สั้น ใช้ตรวจจอตา) / Atropine, Cyclopentolate (ยาว ใช้ใน Anterior uveitis กัน synechiae) · ระวังกระตุ้น Acute angle-closure ในมุมตาแคบ' },
        { type: 'allergy', x: 74, y: 130, title: 'ห้ามสเตียรอยด์ใน HSV dendritic ulcer', desc: 'Ophthalmic steroid ทำแผลเริม/เชื้อราลุกลามจนกระจกตาทะลุ · ใช้นานทำ Steroid-induced glaucoma และ Posterior subcapsular cataract' }
      ],
      kills: ['Tropicamide: หยอดขยายม่านตาเพื่อตรวจจอประสาทตา', 'Atropine / Cyclopentolate + Steroid eye drops: Anterior uveitis (ลดปวด + กันม่านตาติดเลนส์)'],
      traps: ['Ophthalmic steroids ใน Herpes simplex epithelial keratitis (Dendritic ulcer) หรือ Fungal keratitis', 'Mydriatics ในผู้ป่วย Narrow-angle glaucoma'],
      pk: 'ต้องย้อม Fluorescein ตัดแผลติดเชื้อก่อนสั่งยาหยอดสเตียรอยด์เสมอ',
      pearls: 'Natu ตาโตจ้องแสง — Mydriatics ห้ามในมุมตาแคบ · Steroid eye drops ห้ามใน HSV dendritic ulcer (ทะลุ!) + ใช้นานเกิดต้อหิน/ต้อกระจก!',
      tagTeams: [], rivals: ['set7-eye-steroid-hsv']
    },

    // ================= 7B: ANTIDOTES, ER/ICU & PERIOPERATIVE =================
    {
      id: 'er-nac', num: '115', name: 'N-Acetylcysteine (NAC)',
      nickname: 'ปลาหมอเติม Glutathione กู้ตับจาก Paracetamol (ยิ่งให้ใน 8 ชม. ยิ่งดี)',
      pkmRef: 'Alomomola', pkmJa: 'ママンボウ', group: 'er_anes', mech: 'Antidote (Glutathione Precursor) / Mucolytic',
      evoChain: 'er_antidote', evoStage: 1, evoLabel: 'Paracetamol Antidote',
      accent: '#f9a8d4', secondary: '#0ea5e9',
      partner: 'Rumack-Matthew nomogram (ระดับยาที่ 4 ชม.) · Activated charcoal (ภายใน 1 ชม.)',
      emblems: [
        { type: 'liver', x: 74, y: 106, title: 'เติม Glutathione ล้าง NAPQI', desc: 'ให้ Cysteine สร้าง Glutathione จับ NAPQI (toxic metabolite ของ Paracetamol) · แบบกิน/พ่นตัด disulfide bond ทำเสมหะเหลว' },
        { type: 'hourglass', x: 148, y: 92, title: 'ได้ผลสูงสุดเมื่อเริ่มใน 8 ชม.', desc: 'มาช้าหรือมีตับอักเสบแล้วก็ยังให้ต่อ · กินขนาดสูงมาก/ไม่ทราบเวลากิน เริ่ม NAC ได้เลยไม่ต้องรอผลระดับยา' },
        { type: 'allergy', x: 146, y: 140, title: 'Anaphylactoid ช่วง IV loading', desc: 'ผื่นลมพิษ หน้าแดง หลอดลมตีบ (ไม่ใช่ IgE) → หยุดชั่วคราว ให้ antihistamine แล้วเริ่มต่อช้าลง · PO กลิ่นไข่เน่า คลื่นไส้อาเจียน' }
      ],
      kills: ['Paracetamol overdose (plot ระดับยาที่ ≥4 ชม. บน Rumack-Matthew nomogram)', 'Non-acetaminophen acute liver failure (บางกรณี) · Mucolytic'],
      traps: ['รอผลระดับยาจนเลย 8 ชม. ในผู้ป่วยที่มาช้าหรือกินขนาดสูงมาก', 'หยุด NAC ถาวรเมื่อเกิด anaphylactoid (จริง ๆ แค่หยุดชั่วคราวแล้วให้ต่อ)'],
      pk: 'IV (มาตรฐานใน ER/ผู้ป่วยอาเจียน) หรือ PO · Activated charcoal ภายใน 1 ชม. (ยืดได้ถึง ~4 ชม. ในกรณีกินขนาดสูง)',
      pearls: 'Alomomola หมอปลาเติม Glutathione — Paracetamol overdose ให้ NAC ใน 8 ชม. · มาช้ามีตับอักเสบก็ยังให้ · ผื่นช่วง loading = anaphylactoid หยุดชั่วคราวแล้วต่อ!',
      tagTeams: [], rivals: []
    },
    {
      id: 'er-op-antidote', num: '116', name: 'Atropine & Pralidoxime (2-PAM)',
      nickname: 'คู่หูไฟฟ้ากู้พิษยาฆ่าแมลง OP (Atropine ปอดแห้ง · 2-PAM ก่อน Aging)',
      pkmRef: 'Plusle & Minun', pkmJa: 'プラスル & マイナン', group: 'er_anes', mech: 'Antimuscarinic + Cholinesterase Reactivator',
      evoChain: 'er_antidote', evoStage: 2, evoLabel: 'OP Antidote Duo',
      accent: '#fde047', secondary: '#ef4444',
      partner: 'Decontamination (ถอดเสื้อผ้า ล้างตัว) + Benzodiazepines (คุมชัก) + Airway',
      emblems: [
        { type: 'lungs', x: 74, y: 106, title: 'Atropine: เป้าหมายคือปอดแห้ง', desc: 'บล็อก Muscarinic แก้ DUMBELS (เสมหะท่วมปอด, Bradycardia) · titrate จน "ปอดแห้ง + HR/BP คงที่" ไม่ใช่ดูม่านตาขยาย · เกินขนาด = ร้อน แดง แห้ง สับสน ฉี่คั่ง' },
        { type: 'muscle', x: 148, y: 106, title: '2-PAM: กู้กล้ามเนื้อก่อน Aging', desc: 'ดึงหมู่ฟอสเฟตออกจาก AChE แก้ Nicotinic (อ่อนแรง/fasciculation) ต้องให้เร็วก่อน OP-AChE "aging" · ฉีดเร็วเกิน BP สูง/ตาพร่า · Carbamate มักไม่จำเป็น' }
      ],
      kills: ['Organophosphate & Nerve agent poisoning (Atropine + 2-PAM)', 'Carbamate poisoning (Atropine เป็นหลัก)', 'Atropine เดี่ยว: Symptomatic bradycardia (ACLS)'],
      traps: ['ให้ Succinylcholine ในพิษ OP (pseudocholinesterase ถูกยับยั้ง → หยุดหายใจนาน)', 'หยุด Atropine เร็วเกิน หรือใช้ม่านตาเป็น endpoint'],
      pk: 'Atropine bolus เพิ่มเท่าตัวทุก 5 นาทีจนปอดแห้ง แล้วหยดต่อ · 2-PAM ให้เร็วที่สุด',
      pearls: 'Plusle & Minun คู่หูบวก-ลบ — Atropine แก้ Muscarinic (endpoint = ปอดแห้ง) · 2-PAM แก้ Nicotinic ต้องให้ก่อน Aging · ห้าม Succinylcholine ในพิษ OP!',
      tagTeams: [], rivals: ['set7-op-sux']
    },
    {
      id: 'er-reversal', num: '117', name: 'Naloxone & Flumazenil',
      nickname: 'ระฆังปลุกหายใจ (Naloxone ฤทธิ์สั้นเฝ้าหลับซ้ำ · Flumazenil ระวังชัก)',
      pkmRef: 'Chimecho', pkmJa: 'チリーン', group: 'er_anes', mech: 'Opioid & Benzodiazepine Receptor Antagonists',
      evoChain: 'er_antidote', evoStage: 3, evoLabel: 'Sedation Reversal',
      accent: '#93c5fd', secondary: '#facc15',
      partner: 'Airway & Bag-valve-mask ventilation (ทำก่อนเสมอ)',
      emblems: [
        { type: 'hourglass', x: 148, y: 88, title: 'Naloxone ฤทธิ์สั้น → Re-sedation', desc: 'แย่งจับ μ-receptor · half-life ~30–90 นาที สั้นกว่า Morphine/Methadone ต้องเฝ้าและให้ซ้ำ/หยด · เป้าคือหายใจเองพอ ไม่ต้องปลุกจนถอนยา (Acute withdrawal)' },
        { type: 'lightning', x: 74, y: 130, title: 'Flumazenil กระตุ้นชักถึงตาย', desc: 'ห้ามในผู้ติด BZD เรื้อรัง, ลมชัก, สงสัยกิน TCA ร่วม (QRS กว้าง) → ชักดื้อยา/หัวใจเต้นผิดจังหวะ · ใช้ใน iatrogenic oversedation (เช่น หลังส่องกล้อง)' }
      ],
      kills: ['Naloxone (IV/IM/Intranasal): Opioid overdose ที่กดการหายใจ (RR ต่ำ, Pinpoint pupils)', 'Flumazenil: Iatrogenic benzodiazepine oversedation ในคนไม่ติดยา'],
      traps: ['Flumazenil ในผู้ใช้ BZD เรื้อรัง ลมชัก หรือ TCA co-ingestion', 'ให้ Naloxone ครั้งเดียวแล้วปล่อยกลับบ้าน (หลับซ้ำจาก long-acting opioid)'],
      pk: 'Naloxone onset IV 1–2 นาที · ให้ทาง IN/IM ได้ถ้าเปิดเส้นไม่ได้',
      pearls: 'Chimecho ระฆังปลุก — Naloxone ปลุกหายใจแต่ฤทธิ์สั้นต้องเฝ้า · Flumazenil ห้ามในคนติด BZD/กิน TCA (ชัก!) · Airway มาก่อนยาเสมอ!',
      tagTeams: [], rivals: ['set7-flumazenil-tca']
    },
    {
      id: 'er-ca-bicarb', num: '118', name: 'Calcium Gluconate 10% & Sodium Bicarbonate (NaHCO₃)',
      nickname: 'เกราะเหล็กหุ้มหัวใจ (Ca²⁺ ไม่ลด K⁺!) + แท่งด่างบีบ QRS จาก TCA',
      pkmRef: 'Aron', pkmJa: 'ココドラ', group: 'er_anes', mech: 'Membrane Stabilizer & Alkalinizing Agent',
      evoChain: 'er_antidote', evoStage: 4, evoLabel: 'ER Electrolytes',
      accent: '#cbd5e1', secondary: '#475569',
      partner: 'Insulin + Dextrose + Salbutamol (ดึง K⁺ เข้าเซลล์หลังให้ Calcium)',
      emblems: [
        { type: 'heart', x: 74, y: 106, title: 'Calcium: Stabilize myocardium (ไม่ลด K⁺)', desc: 'Hyperkalemia ที่มี EKG ผิดปกติ, Mg toxicity, CCB overdose, Severe hypocalcemia · ฉีดเร็ว → Bradycardia · ระวังในพิษ Digoxin · Gluconate ให้ทาง peripheral ได้ (CaCl₂ แคลเซียม 3 เท่าแต่กัดเส้น ใช้ central line)' },
        { type: 'sodium', x: 148, y: 106, title: 'NaHCO₃: บีบ QRS กว้างจาก TCA', desc: 'TCA overdose (QRS > 100 ms) · Urine alkalinization ใน Salicylate/Phenobarbital · ผลเสีย: น้ำเกิน, Na⁺ สูง, K⁺ ต่ำ, Metabolic alkalosis' }
      ],
      kills: ['Calcium gluconate: Hyperkalemia + EKG change, MgSO₄ toxicity, CCB overdose, Severe hypocalcemia', 'Sodium bicarbonate: TCA overdose (QRS > 100 ms), Salicylate / Phenobarbital (urine alkalinization), Severe metabolic acidosis'],
      traps: ['ผสม Calcium กับ NaHCO₃ หรือ Ceftriaxone ในสาย IV เดียวกัน (ตกตะกอน)', 'คิดว่า Calcium ลดระดับ K⁺ (ต้องตามด้วย Insulin+Glucose และยาขับ K⁺)'],
      pk: 'Calcium ออกฤทธิ์ใน 1–3 นาที อยู่ 30–60 นาที ให้ซ้ำได้ถ้า EKG ยังผิดปกติ',
      pearls: 'Aron เกราะเหล็ก — Calcium หุ้มหัวใจใน K⁺ สูง/Mg เกิน (ไม่ลด K⁺!) · NaHCO₃ บีบ QRS กว้างจาก TCA + ล้าง Salicylate · ห้ามผสมสายเดียวกัน!',
      tagTeams: ['set7-hyperk-team'], rivals: ['set7-ca-precip']
    },
    {
      id: 'er-pressor', num: '119', name: 'Norepinephrine · Dopamine · Dobutamine · Vasopressin',
      nickname: 'สิงโตสายฟ้าดันความดันกู้ช็อก (NE = 1st-line Septic shock)',
      pkmRef: 'Luxray', pkmJa: 'レントラー', group: 'er_anes', mech: 'Vasopressors & Inotropes (α1 · β1 · V1 · D1)',
      evoChain: 'er_antidote', evoStage: 5, evoLabel: 'Shock Rescue',
      accent: '#60a5fa', secondary: '#facc15',
      partner: 'IV Crystalloids (Fluid resuscitation) · Hydrocortisone IV (Refractory septic shock)',
      emblems: [
        { type: 'gauge', x: 148, y: 88, title: 'Norepinephrine 1st-line (MAP ≥ 65)', desc: 'α1 เด่น + β1 · Vasopressin (V1) เสริมใน refractory · Dobutamine β1 inotrope ใน Cardiogenic shock (อาจ BP ตกเล็กน้อยจาก β2) · Dopamine ตามขนาด D1→β1→α1 แต่ arrhythmia สูงกว่า NE' },
        { type: 'redskin', x: 74, y: 130, title: 'ปลายนิ้วม่วง + Extravasation', desc: 'Digital/mesenteric ischemia · รั่วนอกเส้นผิวซีด-เนื้อตาย → ฉีด Phentolamine เฉพาะที่ · ให้ผ่าน central line เมื่อทำได้' },
        { type: 'heart', x: 146, y: 140, title: 'Tachyarrhythmia', desc: 'เด่นใน Dopamine และ Dobutamine มากกว่า Norepinephrine' }
      ],
      kills: ['Norepinephrine: 1st-line Septic / Distributive shock (เป้า MAP ≥ 65 mmHg)', 'Vasopressin: 2nd-line เสริม NE ใน Refractory septic shock', 'Dobutamine: Cardiogenic shock / ADHF ที่ cardiac output ต่ำ'],
      traps: ['ให้ Vasopressor โดยไม่แก้ Hypovolemia ก่อน/ควบคู่', 'Dopamine เป็น 1st-line ใน Septic shock (arrhythmia และตายสูงกว่า NE)'],
      pk: 'หยดต่อเนื่อง titrate ตาม MAP · ระยะสั้นให้ผ่านเส้นใหญ่ส่วนปลายได้ชั่วคราว แต่ต้องเฝ้ารั่ว',
      pearls: 'Luxray สายฟ้าบีบหลอดเลือด — NE 1st-line Septic shock (MAP ≥ 65) · ให้น้ำก่อน/ควบคู่ · ปลายนิ้วม่วง/รั่วนอกเส้นแก้ด้วย Phentolamine!',
      tagTeams: [], rivals: ['set7-dopa-sepsis']
    },
    {
      id: 'anes-local', num: '120', name: 'Lidocaine · Bupivacaine (Amides) & Procaine · Tetracaine (Esters)',
      nickname: 'ดอกหญ้าพ่นผงชา (Amide มี i 2 ตัว · LAST แก้ด้วย Intralipid 20%)',
      pkmRef: 'Oddish', pkmJa: 'ナゾノクサ', group: 'er_anes', mech: 'Local Anesthetics (Voltage-gated Na⁺ Channel Blockers)',
      evoChain: 'anes_periop', evoStage: 1, evoLabel: 'Regional Block',
      accent: '#4ade80', secondary: '#1e3a8a',
      partner: 'Epinephrine (ยืดฤทธิ์/ลดเลือดออก) · 20% Lipid emulsion (กู้ชีพ LAST)',
      emblems: [
        { type: 'nerve', x: 148, y: 88, title: 'LAST: ลิ้นชา หูอื้อ → ชัก → หัวใจหยุด', desc: 'อาการ CNS นำ (ชารอบปาก รสโลหะ หูอื้อ ชัก) แล้วตามด้วย cardiac arrest · Bupivacaine cardiotoxic ที่สุด ปั๊มคืนยาก · ห้ามฉีดเข้าหลอดเลือด (ดูดเช็กก่อนฉีด)' },
        { type: 'shield', x: 74, y: 130, title: 'Intralipid 20% = Antidote ของ LAST', desc: 'Lipid emulsion IV ดึงยาชาออกจากหัวใจ · Max dose Lidocaine 4.5 mg/kg (7 mg/kg เมื่อผสม Epi) · Benzocaine/Prilocaine → Methemoglobinemia (Methylene blue)' }
      ],
      kills: ['Local infiltration, Nerve block, Epidural / Spinal anesthesia (Bupivacaine ฤทธิ์ยาว)', 'Lidocaine IV: Class IB antiarrhythmic (Ventricular arrhythmia)'],
      traps: ['ฉีด Bupivacaine เข้าหลอดเลือดโดยไม่ตั้งใจ', 'ใช้เกิน Max dose · ผสม Epinephrine ในบริเวณเสี่ยงขาดเลือดบางกรณี'],
      pk: 'Amide ("i" 2 ตัว: LIdocaIne, BupIvacaIne) ทำลายที่ตับ แพ้น้อย · Ester ("i" ตัวเดียว) ทำลายโดย plasma cholinesterase ได้ PABA แพ้ง่ายกว่า · เนื้อเยื่ออักเสบเป็นกรดทำให้ชาไม่ค่อยติด',
      pearls: 'Oddish พ่นผงชา — Amide มี i 2 ตัว · LAST: ลิ้นชา-หูอื้อ-ชัก-หัวใจหยุด (Bupivacaine แรงสุด) แก้ด้วย Intralipid 20%!',
      tagTeams: [], rivals: ['set7-bupi-iv']
    },
    {
      id: 'anes-general', num: '121', name: 'Propofol · Ketamine · Etomidate & Volatile Anesthetics (Sevoflurane)',
      nickname: 'ช้างน้อยกินฝันพาหลับ (Propofol BP ตก · Ketamine ฝันหลอน · ก๊าซสลบระวัง MH)',
      pkmRef: 'Munna', pkmJa: 'ムンナ', group: 'er_anes', mech: 'IV & Inhaled General Anesthetics (GABA-A · NMDA)',
      evoChain: 'anes_periop', evoStage: 2, evoLabel: 'Induction & Maintenance',
      accent: '#f9a8d4', secondary: '#7c3aed',
      partner: 'Dantrolene IV (Antidote ของ MH) · Benzodiazepine (ลด emergence reaction จาก Ketamine)',
      emblems: [
        { type: 'gauge', x: 148, y: 86, title: 'Propofol: ความดันตก + PRIS', desc: 'GABA-A · Hypotension, กดหายใจ, ปวดแสบเส้นตอนฉีด · PRIS (acidosis, rhabdo, TG สูง) เมื่อหยดขนาดสูงนาน · Etomidate คง BP แต่กด 11β-hydroxylase (Adrenal suppression)' },
        { type: 'neuropsych', x: 74, y: 128, title: 'Ketamine: ฝันหลอน แต่ดัน BP/ขยายหลอดลม', desc: 'NMDA antagonist (Dissociative) · เหมาะช็อก/หอบหืดรุนแรง · Emergence reaction, BP/HR สูง, น้ำลายมาก' },
        { type: 'thermo', x: 146, y: 140, title: 'Malignant Hyperthermia → Dantrolene', desc: 'Volatile gas ± Succinylcholine ในยีน RYR1: ไข้พุ่ง กล้ามเนื้อแข็ง EtCO₂ พุ่ง Rhabdo · หยุดยาทันที + Dantrolene IV' }
      ],
      kills: ['Propofol: Induction & Maintenance + ICU sedation (ตื่นไว คลื่นไส้น้อย)', 'Ketamine: Induction ในช็อก/หอบหืดรุนแรง · Etomidate: RSI ใน hemodynamic unstable', 'Sevoflurane: ดมสลบ (ไม่ฉุน นิยมในเด็ก)'],
      traps: ['Volatile anesthetics ในผู้มีประวัติตนเอง/ครอบครัวเป็น Malignant Hyperthermia', 'Ketamine ในความดันสูงรุนแรง/จิตเภทคุมไม่ได้ · Etomidate หยดต่อเนื่อง (Adrenal suppression)'],
      pk: 'Propofol lipid emulsion (ระวังแพ้ไข่/ถั่วเหลืองตามฉลาก · เป็นแหล่ง lipid) · Halothane → Hepatotoxicity',
      pearls: 'Munna กินฝันพาหลับ — Propofol ขาวความดันตก/PRIS · Ketamine ฝันหลอนแต่ดัน BP/ขยายหลอดลม · Etomidate กดต่อมหมวกไต · ก๊าซสลบ MH แก้ด้วย Dantrolene!',
      tagTeams: ['set7-mh-team'], rivals: ['set7-volatile-mh']
    },
    {
      id: 'anes-nmba', num: '122', name: 'Succinylcholine (Depolarizing) & Rocuronium · Vecuronium · Cisatracurium',
      nickname: 'นักซูโม่ตบกล้ามเนื้อให้หย่อน (Sux ห้าม Burn/K⁺/MH · Roc แก้ด้วย Sugammadex)',
      pkmRef: 'Hariyama', pkmJa: 'ハリテヤマ', group: 'er_anes', mech: 'Neuromuscular Blocking Agents (Nm Receptor)',
      evoChain: 'anes_periop', evoStage: 3, evoLabel: 'Paralysis & Reversal',
      accent: '#fbbf24', secondary: '#1e3a8a',
      partner: 'Sugammadex หรือ Neostigmine + Atropine/Glycopyrrolate · ยาสลบก่อนเสมอ',
      emblems: [
        { type: 'potassium', x: 148, y: 88, title: 'Succinylcholine: K⁺ พุ่ง + MH', desc: 'Depolarizing → fasciculation, Severe hyperkalemia (Burn > 24–48 ชม., Crush, SCI/อัมพาต, กล้ามเนื้อฝ่อ), MH, IOP/ICP สูงชั่วคราว · สลายโดย pseudocholinesterase (ขาดเอนไซม์ = หยุดหายใจนาน)' },
        { type: 'shield', x: 74, y: 130, title: 'Sugammadex ห่อ Rocuronium', desc: 'Non-depolarizing (-curonium/-curium) แข่งขันที่ Nm · Reversal: Sugammadex (Roc/Vec) หรือ Neostigmine + Atropine · Cisatracurium สลายเอง (Hofmann) ไม่พึ่งตับ/ไต · NMBA ไม่มีฤทธิ์สลบ/แก้ปวด!' }
      ],
      kills: ['Rapid Sequence Intubation (Succinylcholine หรือ High-dose Rocuronium)', 'หย่อนกล้ามเนื้อระหว่างผ่าตัด/ใช้เครื่องช่วยหายใจ (Cisatracurium ในตับ-ไตวาย)'],
      traps: ['Succinylcholine ใน Burn > 24–48 ชม., Crush injury, SCI/อัมพาต, Hyperkalemia, ประวัติ MH', 'ให้ NMBA โดยไม่ให้ยาสลบ (Awareness while paralyzed)'],
      pk: 'Succinylcholine onset < 1 นาที อยู่ 5–10 นาที ไม่มี reversal · Rocuronium 1.2 mg/kg ใช้ RSI แทนได้',
      pearls: 'Hariyama ตบกล้ามเนื้อหย่อน — Sux ไว แต่ห้าม Burn/อัมพาต/K⁺ สูง/MH · Roc แก้ด้วย Sugammadex · NMBA ไม่ทำให้หลับ ต้องให้ยาสลบก่อน!',
      tagTeams: ['set7-mh-team'], rivals: ['set7-sux-burn']
    }
  ];

  // ================= GAP-FILL BONUS (เข้าหมวดเดิม) =================
  const GAP_CARDS = [
    {
      id: 'repro-tocolytic', num: '123', name: 'Nifedipine · Terbutaline · Indomethacin · Atosiban (Tocolytics)',
      nickname: 'หอยทากชะลอคลอด 48 ชม. รอ Steroid ช่วยปอดลูก (Indomethacin ห้าม > 32 wk)',
      pkmRef: 'Shuckle', pkmJa: 'ツボツボ', group: 'repro_endo', mech: 'Tocolytic Agents (CCB · β2 · COX · Oxytocin-R Antagonist)',
      evoChain: 'repro_ob', evoStage: 6, evoLabel: 'Tocolysis',
      accent: '#facc15', secondary: '#dc2626',
      partner: 'Antenatal corticosteroids (Dexamethasone/Betamethasone) + MgSO₄ neuroprotection (< 32 wk)',
      emblems: [
        { type: 'hourglass', x: 148, y: 88, title: 'ชะลอคลอด ~48 ชม. รอ Steroid', desc: 'ใช้ในช่วงอายุครรภ์ ~24–34 สัปดาห์ เพื่อให้ Antenatal steroid ออกฤทธิ์ช่วยปอดลูก/ส่งต่อ รพ. · Nifedipine 1st-line (BP ตก หน้าแดง ปวดหัว) · Atosiban ผลข้างเคียงต่อแม่น้อยสุด' },
        { type: 'heart', x: 74, y: 130, title: 'Terbutaline: ใจสั่น + ปอดบวมน้ำ', desc: 'β2 agonist → Maternal tachycardia, Pulmonary edema, Hyperglycemia, Hypokalemia · ไม่ใช้ต่อเนื่องเกิน 48–72 ชม.' },
        { type: 'preg', x: 146, y: 140, title: 'Indomethacin ห้าม > 32 สัปดาห์', desc: 'ปิด Ductus arteriosus ของทารกก่อนกำหนด + น้ำคร่ำน้อย · ใช้ < 32 wk และ ≤ 48 ชม.' }
      ],
      kills: ['Preterm labor ระยะสั้น ~48 ชม. (อายุครรภ์ ~24–34 สัปดาห์) เพื่อให้ Antenatal corticosteroids ออกฤทธิ์ / ส่งต่อ'],
      traps: ['ยับยั้งคลอดใน Chorioamnionitis, Placental abruption, Severe preeclampsia, Fetal distress/IUFD', 'Indomethacin อายุครรภ์ > 32 สัปดาห์ · Nifedipine คู่ MgSO₄ (BP ตก/กล้ามเนื้ออ่อนแรง)'],
      pk: 'Nifedipine PO · Terbutaline SC · Indomethacin PO/PR · Atosiban IV',
      pearls: 'Shuckle ชะลอทุกอย่าง — Tocolysis แค่ 48 ชม. รอ Steroid ช่วยปอดลูก · Nifedipine 1st-line · Terbutaline ใจสั่น/ปอดบวมน้ำ · Indomethacin ห้าม > 32 wk (ปิด PDA)!',
      tagTeams: [], rivals: ['set7-tocolysis-ci']
    },
    {
      id: 'repro-gonadotropin', num: '124', name: 'Gonadotropins (FSH · LH · hCG) & GnRH Analogs (Leuprolide)',
      nickname: 'ผึ้งนางพญาไข่แฝด (OHSS · ครรภ์แฝด · GnRH ต่อเนื่อง = กดฮอร์โมน)',
      pkmRef: 'Combee', pkmJa: 'ミツハニー', group: 'repro_endo', mech: 'Fertility & Pituitary-Gonadal Axis Hormones',
      evoChain: 'repro_ob', evoStage: 7, evoLabel: 'Fertility / GnRH',
      accent: '#fcd34d', secondary: '#ea580c',
      partner: 'Anti-androgen (Bicalutamide) ช่วงแรกของ Leuprolide ในมะเร็งต่อมลูกหมาก (กัน Flare)',
      emblems: [
        { type: 'kidney', x: 74, y: 126, title: 'OHSS: รังไข่โต ท้องมาน เลือดข้น', desc: 'Gonadotropins/hCG trigger → Ovarian hyperstimulation syndrome (ท้องมาน, hemoconcentration, ลิ่มเลือด, AKI) + Multiple gestation' },
        { type: 'cyp', x: 148, y: 92, title: 'GnRH: Pulsatile กระตุ้น vs Continuous กด', desc: 'ฉีดต่อเนื่อง (Leuprolide) → receptor down-regulation กด FSH/LH (มี Flare 1–2 สัปดาห์แรก) · ใช้ใน Endometriosis, Fibroids, Precocious puberty, Prostate cancer · ผลข้างเคียง hot flash, กระดูกบาง' }
      ],
      kills: ['FSH/LH/hCG: Controlled ovarian stimulation (IVF/IUI), Hypogonadotropic hypogonadism', 'GnRH agonist ต่อเนื่อง: Endometriosis, Uterine fibroids, Central precocious puberty, Prostate cancer'],
      traps: ['hCG trigger ในรอบที่ฟอลลิเคิลมากเกินจนเสี่ยง OHSS รุนแรง', 'ก้อนรังไข่ไม่ทราบสาเหตุ · หญิงตั้งครรภ์ (GnRH analogs)'],
      pk: 'hCG เลียนแบบ LH surge กระตุ้นไข่ตก · GnRH antagonist (Cetrorelix/Degarelix) กดทันทีไม่มี Flare',
      pearls: 'Combee ไข่หลายฟอง — Gonadotropins ระวัง OHSS + ครรภ์แฝด · GnRH Pulsatile = กระตุ้น vs Continuous = กด (มี Flare ช่วงแรก)!',
      tagTeams: [], rivals: []
    },
    {
      id: 'cns-phenobarb', num: '125', name: 'Phenobarbital',
      nickname: 'อีกาดำกันชักรุ่นเก๋า (1st-line Neonatal seizure · CYP inducer · ห้าม Porphyria)',
      pkmRef: 'Murkrow', pkmJa: 'ヤミカラス', group: 'cns', mech: 'Barbiturate AED (↑ Duration of GABA-A Cl⁻ Opening)',
      evoChain: 'cns_aed', evoStage: 6, evoLabel: 'Barbiturate',
      accent: '#6366f1', secondary: '#f43f5e',
      partner: 'NaHCO₃ (Urine alkalinization) + Multi-dose activated charcoal ใน overdose',
      emblems: [
        { type: 'sedation', x: 148, y: 88, title: 'เพิ่ม "ระยะเวลา" เปิด Cl⁻ + กดหายใจแรง', desc: 'ต่างจาก BZD ที่เพิ่ม "ความถี่" · ไม่มี antidote เฉพาะ · เสริมกดหายใจรุนแรงกับ Opioid/BZD/แอลกอฮอล์ · ติดยา/ถอนยา · เด็กซน/สมาธิสั้น' },
        { type: 'cyp', x: 74, y: 130, title: 'Potent CYP inducer + ห้าม Porphyria', desc: 'เหนี่ยวนำ CYP450 & UGT ลดระดับ Warfarin/COCs · เร่ง ALA synthase กระตุ้น Acute intermittent porphyria' }
      ],
      kills: ['Neonatal seizures (1st-line)', 'Established status epilepticus (ยาตัวที่ 2 เมื่อ BZD ไม่ได้ผล)', 'Generalized / focal seizures (ตัวเลือกรองในผู้ใหญ่)'],
      traps: ['Acute intermittent porphyria (ห้ามเด็ดขาด)', 'ใช้คู่ Opioids / BZD / แอลกอฮอล์ · Warfarin / COCs (ระดับยาคู่กรณีลด)'],
      pk: 'Half-life ยาวมาก (~3–4 วัน) · Overdose: ประคับประคอง + urine alkalinization + multi-dose charcoal',
      pearls: 'Murkrow อีการาตรี — Phenobarbital เพิ่ม Duration (BZD เพิ่ม Frequency) · 1st-line Neonatal seizure · CYP inducer แรง · ห้าม Porphyria!',
      tagTeams: [], rivals: ['set7-pheno-porphyria']
    },
    {
      id: 'resp-decongestant', num: '126', name: 'Oxymetazoline · Pseudoephedrine · Dextromethorphan (DXM) · Bromhexine',
      nickname: 'นกปีกเมฆเปิดจมูก (พ่นไม่เกิน 3–5 วัน · BP พุ่ง · DXM ห้ามชน MAOI)',
      pkmRef: 'Swablu', pkmJa: 'チルット', group: 'respiratory', mech: 'Nasal Decongestants, Antitussives & Mucolytics',
      evoChain: 'resp_allergy', evoStage: 4, evoLabel: 'Cold & Cough',
      accent: '#7dd3fc', secondary: '#f8fafc',
      partner: 'Normal saline nasal irrigation (ปลอดภัย ใช้ต่อเนื่องได้)',
      emblems: [
        { type: 'hourglass', x: 148, y: 86, title: 'Oxymetazoline ≤ 3–5 วัน', desc: 'α-agonist (α1/α2) หดหลอดเลือดเยื่อบุจมูก · พ่นนานเกิน → Rebound congestion (Rhinitis medicamentosa)' },
        { type: 'gauge', x: 74, y: 130, title: 'Pseudoephedrine: BP พุ่ง ใจสั่น', desc: 'Sympathomimetic ทางอ้อม (ปล่อย NE) → Hypertension, Tachycardia, Insomnia, ฉี่คั่ง · เลี่ยงใน HT คุมไม่ได้' },
        { type: 'neuropsych', x: 146, y: 140, title: 'DXM: ห้ามคู่ MAOI/SSRI', desc: 'กดศูนย์ไอ + ยับยั้ง serotonin reuptake → Serotonin syndrome · ใช้ผิดวัตถุประสงค์ทำง่วง/หลอน · ไม่ใช้กดไอในไอมีเสมหะมาก · Bromhexine/NAC ลดความหนืดเสมหะ' }
      ],
      kills: ['คัดจมูกจากหวัด/ภูมิแพ้ระยะสั้น (Oxymetazoline, Pseudoephedrine)', 'ไอแห้ง (Dextromethorphan)', 'ไอมีเสมหะเหนียว (Bromhexine / Acetylcysteine)'],
      traps: ['MAOI + Pseudoephedrine (Hypertensive crisis) หรือ + DXM (Serotonin syndrome)', 'พ่น Oxymetazoline ต่อเนื่องเกิน 3–5 วัน · Pseudoephedrine ใน HT คุมไม่ได้'],
      pk: 'Antitussive ไม่เหมาะกับไอมีเสมหะมาก (เสมหะคั่ง)',
      pearls: 'Swablu ปีกเมฆ — Oxymetazoline พ่น ≤ 3–5 วัน (คัดซ้ำ) · Pseudoephedrine BP พุ่ง · DXM + MAOI/SSRI = Serotonin syndrome!',
      tagTeams: [], rivals: ['set7-maoi-cold']
    }
  ];

  const SET7_BOSSES = [
    {
      id: 'b-derm-eye', name: 'Red Eye & Rash Clinic', bug: 'Tinea incognito · HSV Keratitis · Acute Angle-Closure',
      villain: 'Mirage Medusa', accent: '#a3e635',
      scenario: 'คลินิกเดียว 3 เคส: ผื่นวงขาหนีบที่ทาสเตียรอยด์แรงแล้วลามผิดรูป, ตาแดงปวดที่ย้อม Fluorescein เห็นแผลกิ่งไม้ และหญิงสูงอายุตาแดงปวดหัวอาเจียนหลังหยอดยาขยายม่านตา — จะสั่งยาตัวไหน และห้ามยาตัวใด?!',
      counters: ['eye-glaucoma', 'derm-cni-bpo', 'derm-steroid'],
      counterLabel: 'AACG = Acetazolamide + Timolol + Brimonidine + Pilocarpine → Laser · ผิวบาง/หน้า = Low potency หรือ Tacrolimus · ตัดเชื้อราก่อนทาสเตียรอยด์!',
      trapIds: ['eye-mydriatic'],
      trapReason: 'กับดัก: ห้ามสเตียรอยด์หยอดตาใน HSV dendritic ulcer และยาขยายม่านตาคือตัวจุดชนวน AACG!'
    },
    {
      id: 'b-toxidrome-er', name: 'ER Toxidrome Storm', bug: 'Paracetamol · Organophosphate · Opioid/TCA · Hyperkalemia',
      villain: 'Poison Chimera', accent: '#2dd4bf',
      scenario: 'ห้องฉุกเฉินคืนเดียว 4 เคส: วัยรุ่นกิน Paracetamol 60 เม็ดเมื่อ 6 ชม.ก่อน, ชาวนาเหงื่อแตกน้ำลายฟูมเสมหะท่วมปอด, ชายม่านตาจุดหายใจ 6 ครั้ง/นาที และผู้ป่วยไตวาย K⁺ 7.5 กับ peaked T — จะหยิบ Antidote ตัวไหน?!',
      counters: ['er-nac', 'er-op-antidote', 'er-reversal', 'er-ca-bicarb'],
      counterLabel: 'Paracetamol = NAC (< 8 ชม.) · OP = Atropine จนปอดแห้ง + 2-PAM · Opioid = Naloxone (เฝ้าหลับซ้ำ) · K⁺ สูง + EKG = Calcium gluconate ก่อน!',
      trapIds: ['anes-nmba'],
      trapReason: 'กับดัก: ห้าม Succinylcholine ใส่ท่อในพิษ OP/K⁺ สูง · ห้าม Flumazenil ถ้าสงสัย TCA/ติด BZD · Calcium ไม่ได้ลด K⁺!'
    },
    {
      id: 'b-or-crisis', name: 'Operating Room Crisis', bug: 'Malignant Hyperthermia · LAST · Septic Shock',
      villain: 'Fever Golem', accent: '#f97316',
      scenario: 'ระหว่างผ่าตัดใต้ Sevoflurane + Succinylcholine EtCO₂ พุ่ง กล้ามเนื้อกรามแข็ง ไข้ 40°C · อีกห้องฉีด Bupivacaine block แล้วผู้ป่วยบ่นลิ้นชาหูอื้อก่อนชัก · ICU มีผู้ป่วย Septic shock MAP 55 หลังให้น้ำ 30 mL/kg!',
      counters: ['anes-general', 'anes-local', 'er-pressor'],
      counterLabel: 'MH = หยุดก๊าซ/Sux + Dantrolene IV · LAST = Airway + BZD คุมชัก + Intralipid 20% · Septic shock = Norepinephrine (MAP ≥ 65)!',
      trapIds: ['anes-nmba'],
      trapReason: 'Succinylcholine คือตัวจุดชนวน MH และ K⁺ พุ่ง · Dopamine ไม่ใช่ 1st-line ใน Septic shock!'
    }
  ];

  const SET7_TAG_TEAMS = [
    {
      id: 'set7-acne-duo', title: 'สูตรสิวอักเสบ (Retinoid + BPO)',
      drugs: ['derm-retinoid', 'derm-cni-bpo'],
      drugNames: 'Adapalene + Benzoyl peroxide (± Topical Clindamycin)',
      bossId: 'b-derm-eye',
      why: 'Retinoid ลดการอุดตัน + BPO ฆ่าเชื้อและกันดื้อยา (Adapalene ทาพร้อม BPO ได้ แต่ Tretinoin ถูก BPO ออกซิไดซ์)'
    },
    {
      id: 'set7-aacg-team', title: 'กู้ตาต้อหินมุมปิดเฉียบพลัน (AACG)',
      drugs: ['eye-glaucoma', 'eye-mydriatic'],
      drugNames: 'Acetazolamide + Timolol + Brimonidine + Pilocarpine → Laser iridotomy (ห้าม Mydriatics!)',
      bossId: 'b-derm-eye',
      why: 'ลดการสร้าง aqueous ทันทีแล้วหดม่านตาเปิดมุม · Mydriatics อยู่ฝั่งตรงข้ามเพราะเป็นตัวกระตุ้น AACG'
    },
    {
      id: 'set7-hyperk-team', title: 'ลำดับรักษา Hyperkalemia ฉุกเฉิน',
      drugs: ['er-ca-bicarb', 'resp-beta2'],
      drugNames: 'Calcium gluconate → Insulin + Dextrose + Salbutamol neb → ยาขับ K⁺/ฟอกไต',
      bossId: 'b-toxidrome-er',
      why: 'Calcium หุ้มหัวใจก่อน (ไม่ลด K⁺) แล้วดึง K⁺ เข้าเซลล์ด้วย Insulin และ β2-agonist จากนั้นขับออก'
    },
    {
      id: 'set7-mh-team', title: 'Malignant Hyperthermia Protocol',
      drugs: ['anes-general', 'anes-nmba'],
      drugNames: 'หยุด Volatile + Succinylcholine → Dantrolene IV + Cooling + แก้ K⁺/Acidosis',
      bossId: 'b-or-crisis',
      why: 'MH จาก RYR1 ถูกกระตุ้นด้วยก๊าซสลบและ Succinylcholine — Dantrolene ยับยั้งการปล่อย Ca²⁺ จาก SR'
    }
  ];

  const SET7_RIVALS = [
    { id: 'set7-steroid-tinea', drugId: 'derm-steroid', leftLabel: 'Topical Steroid (เดี่ยว)', rightLabel: 'ผื่นกลาก/เกลื้อน · หน้า/ขาหนีบ (High potency)', type: 'Masked Infection & Atrophy', danger: 'Tinea incognito / ผิวบางถาวร!', why: 'สเตียรอยด์กดอาการอักเสบจนเชื้อราลุกลามผิดรูป และผิวบางดูดซึมสูงเกิด atrophy/striae' },
    { id: 'set7-iso-tetra', drugId: 'derm-retinoid', leftLabel: 'Oral Isotretinoin', rightLabel: 'Tetracyclines · หญิงตั้งครรภ์', type: 'Additive Intracranial Hypertension & Teratogen', danger: 'Pseudotumor cerebri / ทารกพิการ!', why: 'ทั้งคู่เพิ่มความดันในกะโหลก (IIH) · Isotretinoin เป็น teratogen รุนแรงต้องคุมกำเนิดเข้มงวด' },
    { id: 'set7-timolol-asthma', drugId: 'eye-glaucoma', leftLabel: 'Timolol eye drops', rightLabel: 'Asthma / COPD / Bradycardia / AV block', type: 'Systemic β-blockade', danger: 'หลอดลมตีบ / หัวใจช้า!', why: 'ยาหยอดตาดูดซึมผ่านท่อน้ำตาเข้ากระแสเลือดได้ — กดหัวตา 1–2 นาทีหลังหยอด' },
    { id: 'set7-eye-steroid-hsv', drugId: 'eye-mydriatic', leftLabel: 'Steroid eye drops · Mydriatics', rightLabel: 'HSV dendritic keratitis · มุมตาแคบ', type: 'Corneal Melt & Angle Closure', danger: 'กระจกตาทะลุ / ต้อหินเฉียบพลัน!', why: 'สเตียรอยด์ทำแผลเริมลุกลาม · ยาขยายม่านตาปิดมุมตาในคนมุมแคบ' },
    { id: 'set7-op-sux', drugId: 'er-op-antidote', leftLabel: 'Organophosphate poisoning', rightLabel: 'Succinylcholine (RSI)', type: 'Pseudocholinesterase Inhibition', danger: 'อัมพาต/หยุดหายใจนาน!', why: 'OP ยับยั้ง cholinesterase ทำให้ Succinylcholine สลายช้ามาก — ใช้ Rocuronium แทน' },
    { id: 'set7-flumazenil-tca', drugId: 'er-reversal', leftLabel: 'Flumazenil', rightLabel: 'ผู้ติด BZD เรื้อรัง / TCA co-ingestion', type: 'Seizure Unmasking', danger: 'ชักดื้อยา / Arrhythmia ถึงตาย!', why: 'ถอด BZD ที่กดชักไว้ทันที ในคนติด BZD หรือกิน TCA (ซึ่งลด seizure threshold) จะชักรุนแรง' },
    { id: 'set7-ca-precip', drugId: 'er-ca-bicarb', leftLabel: 'Calcium (IV)', rightLabel: 'NaHCO₃ / Ceftriaxone ในสายเดียวกัน · พิษ Digoxin', type: 'Precipitation & Cardiac Risk', danger: 'ตะกอนอุดสาย / หัวใจเต้นผิดจังหวะ!', why: 'Ca²⁺ ตกตะกอนกับ bicarbonate และ ceftriaxone · ระวังให้ Ca ในผู้ป่วยพิษ Digoxin' },
    { id: 'set7-dopa-sepsis', drugId: 'er-pressor', leftLabel: 'Dopamine (1st-line)', rightLabel: 'Septic shock', type: 'Wrong First Choice', danger: 'Arrhythmia + ตายสูงกว่า NE!', why: 'Norepinephrine คือ 1st-line ใน Septic shock — และต้องให้สารน้ำพอก่อน/ควบคู่' },
    { id: 'set7-bupi-iv', drugId: 'anes-local', leftLabel: 'Bupivacaine', rightLabel: 'ฉีดเข้าหลอดเลือด (ไม่ได้ดูดเช็ก) / เกิน Max dose', type: 'Local Anesthetic Systemic Toxicity', danger: 'ชัก → หัวใจหยุด ปั๊มคืนยาก!', why: 'Bupivacaine จับ Na⁺ channel หัวใจแน่นที่สุด — เตรียม Intralipid 20% ทุกครั้งที่ทำ block' },
    { id: 'set7-volatile-mh', drugId: 'anes-general', leftLabel: 'Volatile anesthetics (+ Succinylcholine)', rightLabel: 'ประวัติ MH ในตนเอง/ครอบครัว (RYR1)', type: 'Malignant Hyperthermia Trigger', danger: 'ไข้พุ่ง กล้ามเนื้อแข็ง Rhabdo!', why: 'ใช้ TIVA (Propofol) + Non-depolarizing แทน และเตรียม Dantrolene' },
    { id: 'set7-sux-burn', drugId: 'anes-nmba', leftLabel: 'Succinylcholine', rightLabel: 'Burn > 24–48 ชม. · Crush · อัมพาต · K⁺ สูง', type: 'Extrajunctional Receptor Upregulation', danger: 'K⁺ พุ่งจนหัวใจหยุด!', why: 'receptor นอก NMJ เพิ่มขึ้นทำให้ปล่อย K⁺ มหาศาล — ใช้ Rocuronium แทน' },
    { id: 'set7-tocolysis-ci', drugId: 'repro-tocolytic', leftLabel: 'Tocolytics', rightLabel: 'Chorioamnionitis · Abruption · Severe PE · Fetal distress', type: 'Contraindicated Tocolysis', danger: 'แม่และลูกอันตราย!', why: 'ภาวะเหล่านี้ต้องให้คลอด ห้ามยับยั้ง · Indomethacin ห้าม > 32 wk (ปิด PDA)' },
    { id: 'set7-pheno-porphyria', drugId: 'cns-phenobarb', leftLabel: 'Phenobarbital', rightLabel: 'Acute intermittent porphyria · Opioid/Alcohol', type: 'ALA Synthase Induction & CNS Depression', danger: 'Porphyria crisis / หยุดหายใจ!', why: 'Barbiturate เหนี่ยวนำ ALA synthase และกดหายใจเสริมกับ CNS depressant อื่น' },
    { id: 'set7-maoi-cold', drugId: 'resp-decongestant', leftLabel: 'Pseudoephedrine / Dextromethorphan', rightLabel: 'MAOIs (± SSRIs)', type: 'Hypertensive Crisis & Serotonin Syndrome', danger: 'BP พุ่ง / Serotonin syndrome!', why: 'MAOI ยับยั้งการทำลาย NE (Pseudoephedrine) และ serotonin (DXM) — เว้น MAOI ≥ 14 วัน' }
  ];

  const SET7_EVO_CHAINS = [
    {
      id: 'derm_eye',
      title: 'สายผิวหนัง & ตา (Topical Derm & Ophthalmic)',
      desc: 'Topical Steroids → Retinoids → Calcineurin Inh/BPO → Glaucoma Drops → Mydriatics & Eye Steroids',
      moa: 'ต้านอักเสบผิว (GR), ปรับการผลัดเซลล์ (RAR/RXR), กด T-cell เฉพาะที่ (Calcineurin), ลดความดันลูกตา (เพิ่ม outflow/ลดการสร้าง aqueous) และขยายม่านตา (M3 block)',
      keyPoints: [
        'Topical steroid: หน้า/ขาหนีบ/เด็ก = Low potency · ห้ามทาเดี่ยวบนกลาก (Tinea incognito)',
        'Isotretinoin: Teratogen + ปากแห้ง/แพ้แดด + LFT/TG · ห้ามคู่ Tetracycline (IIH) · Tretinoin ห้ามทาพร้อม BPO',
        'Glaucoma: Latanoprost 1st-line (ขนตายาว/ตาสีเข้ม) · Timolol ห้ามหอบ/หัวใจช้า · Brimonidine ห้าม < 2 ปี',
        'ห้าม Steroid eye drops ใน HSV dendritic ulcer · ห้าม Mydriatics ในมุมตาแคบ'
      ],
      members: ['derm-steroid', 'derm-retinoid', 'derm-cni-bpo', 'eye-glaucoma', 'eye-mydriatic']
    },
    {
      id: 'er_antidote',
      title: 'สายยาต้านพิษ & กู้ชีพ ER/ICU (Antidotes & Resuscitation)',
      desc: 'NAC → Atropine + 2-PAM → Naloxone/Flumazenil → Calcium/NaHCO₃ → Vasopressors',
      moa: 'เติม Glutathione (NAC), บล็อก Muscarinic + ปลุก AChE (OP), แย่งจับ μ/BZD receptor, ทำให้เยื่อหุ้มหัวใจคงตัวและแก้กรด/QRS กว้าง, และหดหลอดเลือด/เพิ่มแรงบีบหัวใจ',
      keyPoints: [
        'NAC: ได้ผลสุดใน 8 ชม. · Anaphylactoid ช่วง loading หยุดชั่วคราวแล้วต่อ',
        'OP: Atropine จนปอดแห้ง (ไม่ใช่ม่านตา) + 2-PAM ก่อน Aging · ห้าม Succinylcholine',
        'Naloxone ฤทธิ์สั้นเฝ้า Re-sedation · Flumazenil ห้ามติด BZD/TCA',
        'Calcium ไม่ลด K⁺ · NaHCO₃ สำหรับ TCA QRS > 100 ms · NE 1st-line Septic shock (MAP ≥ 65)'
      ],
      members: ['er-nac', 'er-op-antidote', 'er-reversal', 'er-ca-bicarb', 'er-pressor']
    },
    {
      id: 'anes_periop',
      title: 'สายวิสัญญี (Local → General → Neuromuscular Block)',
      desc: 'Local Anesthetics → General Anesthetics → NMBAs & Reversal',
      moa: 'บล็อก Na⁺ channel เฉพาะที่ (LA), เสริม GABA-A/บล็อก NMDA ให้หมดสติ (GA) และบล็อก Nm receptor ให้กล้ามเนื้อหย่อน (NMBA)',
      keyPoints: [
        'Amide มี i 2 ตัว · LAST: CNS → Cardiac arrest · Bupivacaine แรงสุด → Intralipid 20%',
        'Propofol BP ตก/PRIS · Ketamine ดัน BP/ขยายหลอดลม · Etomidate กดต่อมหมวกไต',
        'MH: Volatile ± Succinylcholine → Dantrolene',
        'Succinylcholine ห้าม Burn/อัมพาต/K⁺ สูง/MH · Rocuronium แก้ด้วย Sugammadex · NMBA ไม่ทำให้หลับ'
      ],
      members: ['anes-local', 'anes-general', 'anes-nmba']
    }
  ];

  const ALL = SET7_CARDS.concat(GAP_CARDS);
  D.PHARMAMONS.push(...ALL);
  D.BOSSES.push(...SET7_BOSSES);
  D.TAG_TEAMS.push(...SET7_TAG_TEAMS);
  D.RIVALS.push(...SET7_RIVALS);
  D.EVO_CHAINS.push(...SET7_EVO_CHAINS);

  // Gap-Fill: append to existing evolution chains of their original systems
  GAP_CARDS.forEach(p => {
    const ch = D.EVO_CHAINS.find(c => c.id === p.evoChain);
    if (ch && !ch.members.includes(p.id)) ch.members.push(p.id);
  });

  ALL.forEach(p => { D.byId[p.id] = p; });
  SET7_BOSSES.forEach(b => { D.bossById[b.id] = b; });

  const allGrp = D.DRUG_GROUPS.find(g => g.id === 'all');
  if (allGrp) allGrp.label = `ทั้งหมด (${D.PHARMAMONS.length})`;
})();
