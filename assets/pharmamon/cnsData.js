/* Pharmamon / Pokedrug — Set 2: CNS & Psychiatric Drugs (13 Cards #54–#66 + 2 Bosses + Tag-Team + Rivals + 3 Evolution Chains) */
(function () {
  const D = window.PHARMAMON_DATA;
  if (!D) return;

  Object.assign(D.SE_EMBLEMS, {
    lungs:  { id: 'lungs',  label: 'กดการหายใจ (Resp Depression)', organ: 'ทางเดินหายใจ', color: '#fb7185', short: 'Resp Dep' },
    sodium: { id: 'sodium', label: 'โซเดียมต่ำ (Hyponatremia/SIADH)', organ: 'เลือด/เกลือแร่', color: '#38bdf8', short: 'Na⁺ ต่ำ' }
  });

  D.DRUG_GROUPS.push({
    id: 'cns',
    label: 'CNS & Psychiatric (ประสาท/จิตเวช)',
    color: '#c084fc'
  });

  const CNS_CARDS = [
    {
      id: 'cns-pcm', num: '54', name: 'Paracetamol (Acetaminophen)',
      nickname: 'ไข่บำบัดไข้-ปวด (เกินขนาดพังตับ แก้ด้วย NAC)',
      pkmRef: 'Chansey', pkmJa: 'ラッキー', group: 'cns', mech: 'Analgesic / Antipyretic (Central COX)',
      evoChain: 'cns_pain', evoStage: 1, evoLabel: 'Non-Opioid',
      accent: '#f472b6', secondary: '#5eead4',
      partner: 'N-acetylcysteine (NAC) — Antidote สำหรับ Paracetamol Overdose',
      emblems: [
        { type: 'liver', x: 98, y: 134, title: 'Hepatotoxicity (NAPQI)', desc: 'Metabolize ที่ตับเป็นหลัก หากได้รับเกินขนาดจะเกิด NAPQI ทำลายเซลล์ตับ (เสี่ยงสูงขึ้นในผู้ดื่มสุรา/ตับเสื่อม)' },
        { type: 'shield', x: 154, y: 92, title: 'Antidote: NAC (N-acetylcysteine)', desc: 'เติม Glutathione ช่วยล้างพิษ NAPQI ในภาวะ Paracetamol overdose' }
      ],
      kills: ['ลดไข้ (Antipyretic)', 'อาการปวดระดับเล็กน้อยถึงปานกลาง (ไม่มีฤทธิ์ต้านการอักเสบเด่น)'],
      traps: ['กินยาสูตรผสมที่มี Paracetamol ซ้ำซ้อนหลายขนานจนเกินขนาดโดยไม่รู้ตัว', 'ดื่มแอลกอฮอล์หรือมีโรคตับเพิ่มความเสี่ยงพิษต่อตับ'],
      pk: 'รับประทาน PO/IV · Metabolize ที่ตับ (Glucuronidation/Sulfation) ส่วนเกินผ่าน CYP2E1 → NAPQI',
      pearls: 'Chansey แก้ปวดลดไข้ปลอดภัยต่อกระเพาะ/ไต — แต่เกินขนาดตับพังจาก NAPQI ต้องรีบให้ขวดคู่หู NAC!',
      tagTeams: ['cns-antidote-pcm'], rivals: ['cns-pcm-alc']
    },
    {
      id: 'cns-nsaids', num: '55', name: 'Ibuprofen / Naproxen / Ketorolac / Celecoxib',
      nickname: 'เกราะหินต้านอักเสบ (ระวังกระเพาะ-ไต-หัวใจ)',
      pkmRef: 'Golem', pkmJa: 'ゴローニャ', group: 'cns', mech: 'NSAIDs (COX-1 / COX-2 Inhibitors)',
      evoChain: 'cns_pain', evoStage: 2, evoLabel: 'Anti-Inflammatory',
      accent: '#f59e0b', secondary: '#94a3b8',
      partner: 'Proton Pump Inhibitor (PPI เช่น Omeprazole) กันแผลกระเพาะในกลุ่มเสี่ยง',
      emblems: [
        { type: 'gut', x: 110, y: 126, title: 'GI Ulcer / Bleeding', desc: 'ยับยั้ง COX-1 ลด Prostaglandin ที่ปกป้องเยื่อบุกระเพาะ เสี่ยงแผลและเลือดออกทางเดินอาหาร' },
        { type: 'kidney', x: 146, y: 142, title: 'AKI (หด Afferent Arteriole)', desc: 'ลด Prostaglandin ทำให้หลอดเลือดขาเข้าไตหดตัว เสี่ยงไตวายเฉียบพลัน โดยเฉพาะเมื่อขาดน้ำหรือใช้คู่ ACEi/ARB+Diuretic' },
        { type: 'heart', x: 74, y: 94, title: 'CV Risk / ความดันสูง', desc: 'เพิ่มความเสี่ยงลิ่มเลือดหัวใจ-สมอง (เด่นใน COX-2 selective) บวมน้ำ ความดันสูง · Ketorolac จำกัดระยะเวลาใช้สั้น ๆ' }
      ],
      kills: ['ปวดเฉียบพลัน/เรื้อรัง', 'ภาวะอักเสบของกล้ามเนื้อ ข้อ และเนื้อเยื่อ', 'ลดไข้'],
      traps: ['ห้ามใช้ NSAIDs ซ้ำซ้อนหลายตัวพร้อมกัน', 'ใช้คู่ Anticoagulants / Antiplatelets / Steroids เพิ่มเลือดออก GI สูงมาก'],
      pk: 'Ketorolac ใช้แก้ปวดเฉียบพลันระยะสั้น (≤5 วัน) · Celecoxib เลือก COX-2 ลดแผลกระเพาะแต่ยังระวังไตและหัวใจ',
      pearls: 'Golem ต้านอักเสบแรง — จำ 3 พิษหลัก: แผลกระเพาะ (คู่ PPI) + ไตวาย AKI (หด afferent) + ความเสี่ยงหัวใจ/ความดัน!',
      tagTeams: ['cns-nsaid-ppi'], rivals: ['cns-nsaid-triple']
    },
    {
      id: 'cns-opioids', num: '56', name: 'Morphine / Fentanyl / Tramadol',
      nickname: 'จอมหลับลึกระงับปวด (ไตรภาคพิษ: ม่านตาหด-กดหายใจ-ท้องผูก)',
      pkmRef: 'Slaking', pkmJa: 'ケッキング', group: 'cns', mech: 'Opioid Analgesics (μ-Receptor Agonist)',
      evoChain: 'cns_pain', evoStage: 3, evoLabel: 'Strong Analgesic',
      accent: '#818cf8', secondary: '#fef3c7',
      partner: 'Naloxone (Antidote แก้กดการหายใจ) · Laxatives (กันท้องผูกเมื่อใช้ระยะยาว)',
      emblems: [
        { type: 'eye', x: 110, y: 74, title: 'Pinpoint Pupils (Miosis)', desc: 'ม่านตาหดเล็กจิ๋ว เป็นสัญญาณคลาสสิกของ Opioid overdose' },
        { type: 'lungs', x: 150, y: 116, title: 'Respiratory Depression', desc: 'กดศูนย์หายใจอันตรายถึงชีวิต! แก้ฉุกเฉินด้วย Naloxone (Opioid antagonist)' },
        { type: 'gut', x: 110, y: 146, title: 'Constipation (ไม่เกิด Tolerance)', desc: 'ลำไส้เคลื่อนไหวช้า ต้องให้ยาระบายคู่เสมอ · Tramadol ระวังชักและ Serotonin syndrome!' }
      ],
      kills: ['อาการปวดระดับปานกลางถึงรุนแรง', 'ปวดจากมะเร็ง หรือปวดหลังผ่าตัด/หัตถการ'],
      traps: ['ห้ามใช้คู่ Benzodiazepines / แอลกอฮอล์ (เสริมฤทธิ์กดการหายใจรุนแรง!)', 'Tramadol คู่ SSRI/MAOI เสี่ยง Serotonin syndrome และลด seizure threshold'],
      pk: 'Fentanyl แรงและออกฤทธิ์เร็ว · Morphine มี active metabolite สะสมในไตเสื่อม · แก้ Overdose ด้วย Naloxone',
      pearls: 'Slaking ระงับปวดแรงสุด — จำไตรภาคพิษ: ม่านตาหด (Miosis) + กดหายใจ (แก้ด้วย Naloxone) + ท้องผูก (ไม่เกิด tolerance)!',
      tagTeams: ['cns-antidote-opioid'], rivals: ['cns-opioid-bzd']
    },
    {
      id: 'cns-phenytoin', num: '57', name: 'Phenytoin',
      nickname: 'บอลสายฟ้า Zero-Order (เหงือกบวม-ขนดก-ตากระตุก)',
      pkmRef: 'Electrode', pkmJa: 'マルマイン', group: 'cns', mech: 'AED (Voltage-gated Na⁺ Blocker)',
      evoChain: 'cns_aed', evoStage: 1, evoLabel: 'Classic AED',
      accent: '#f87171', secondary: '#f8fafc',
      partner: 'ติดตามระดับยาในเลือด (TDM) และอาการทางระบบประสาท',
      emblems: [
        { type: 'tooth', x: 110, y: 126, title: 'Gingival Hyperplasia & Hirsutism', desc: 'เหงือกบวมหนา ขนดก ใบหน้าหยาบ (Coarse facies) และกระดูกบาง (Osteopenia)' },
        { type: 'eye', x: 152, y: 86, title: 'Nystagmus / Ataxia (Zero-Order PK)', desc: 'Saturable metabolism — เพิ่มโดสนิดเดียวระดับยาพุ่งจนตากระตุก เดินเซ สับสน' },
        { type: 'cyp', x: 68, y: 122, title: 'Potent CYP Inducer', desc: 'เร่ง CYP450 ทำให้ระดับ Warfarin, ยาคุมกำเนิด, DOACs ลดลง' }
      ],
      kills: ['ป้องกันและรักษาอาการชัก (Focal และ Generalized tonic-clonic seizures)'],
      traps: ['Zero-order kinetics ช่วงระดับรักษา: ปรับโดสแรงเกินไประดับยาพุ่งเป็นพิษทันที', 'เป็น CYP inducer ลดประสิทธิภาพยาอื่นหลายชนิด'],
      pk: 'Zero-order / Saturable hepatic metabolism · จับ Albumin สูง (ต้องคำนวณ Corrected phenytoin เมื่อ Albumin ต่ำ)',
      pearls: 'Electrode ระเบิดพิษง่ายเพราะ Zero-order PK — จำกิมมิค: เหงือกบวม + ขนดก + ตากระตุก/เดินเซ + เร่ง CYP!',
      tagTeams: [], rivals: ['cns-aed-cyp']
    },
    {
      id: 'cns-cbz', num: '58', name: 'Carbamazepine',
      nickname: 'หมาป่าเพลิงกันชัก & ปวดหน้า (ระวัง SJS & Na⁺ ต่ำ)',
      pkmRef: 'Arcanine', pkmJa: 'ウインディ', group: 'cns', mech: 'AED (Na⁺ Channel Blocker)',
      evoChain: 'cns_aed', evoStage: 2, evoLabel: 'Focal & Neuralgia',
      accent: '#fb923c', secondary: '#fef3c7',
      partner: 'ตรวจคัดกรองพันธุกรรม HLA-B*1502 ก่อนเริ่มยา',
      emblems: [
        { type: 'redskin', x: 148, y: 88, title: 'SJS / TEN (HLA-B*1502)', desc: 'เสี่ยงผื่นแพ้ยารุนแรงมากในคนไทย/เอเชีย ต้องตรวจ HLA-B*1502 ก่อนเริ่มยาเสมอ!' },
        { type: 'sodium', x: 72, y: 130, title: 'Hyponatremia / SIADH', desc: 'ทำให้โซเดียมในเลือดต่ำ ร่วมกับเดินเซ เห็นภาพซ้อน เม็ดเลือดขาวต่ำ และตับอักเสบ' },
        { type: 'cyp', x: 144, y: 140, title: 'CYP3A4 Auto-Induction', desc: 'เร่งเอนไซม์ตับทำลายทั้งตัวเอง (ต้องปรับโดสหลังเริ่มไม่กี่สัปดาห์) และยาอื่น เช่น Warfarin/COCs' }
      ],
      kills: ['Focal seizures', 'Trigeminal neuralgia (Drug of choice!) และปวดเส้นประสาทบางชนิด'],
      traps: ['ห้ามเริ่มยาในคนไทยโดยไม่เช็ค HLA-B*1502 (เสี่ยง SJS/TEN!)', 'Potent CYP3A4 inducer ลดระดับยาคุม/Warfarin/DOACs'],
      pk: 'เกิด CYP3A4 auto-induction หลังเริ่มยา 2–4 สัปดาห์ · ตรวจ Na⁺ และ CBC เป็นระยะ',
      pearls: 'Arcanine เด่นใน Focal seizure & Trigeminal neuralgia — จำ 3 จุด: ตรวจ HLA-B*1502 (SJS) + โซเดียมต่ำ (SIADH) + Auto-induction!',
      tagTeams: [], rivals: ['cns-aed-cyp']
    },
    {
      id: 'cns-valproate', num: '59', name: 'Valproic Acid (Valproate)',
      nickname: 'เงามืดกันชักกว้าง (ห้ามคนท้อง · ชน Carbapenem!)',
      pkmRef: 'Darkrai', pkmJa: 'ダークライ', group: 'cns', mech: 'Broad-Spectrum AED (GABA↑ + Na⁺/Ca²⁺ Block)',
      evoChain: 'cns_aed', evoStage: 3, evoLabel: 'Broad-Spectrum AED',
      accent: '#a855f7', secondary: '#f43f5e',
      partner: null,
      emblems: [
        { type: 'preg', x: 148, y: 82, title: 'Teratogen (Neural Tube Defect)', desc: 'ห้ามใช้ในหญิงตั้งครรภ์/วัยเจริญพันธุ์ถ้ามีทางเลือกอื่น เพิ่มความเสี่ยง NTD และพัฒนาการล่าช้าชัดเจน!' },
        { type: 'liver', x: 96, y: 134, title: 'Hepatotoxicity / Hyperammonemia', desc: 'ตับอักเสบ แอมโมเนียสูง (ซึม/สับสน) ผมร่วง น้ำหนักขึ้น มือสั่น' },
        { type: 'marrow', x: 146, y: 140, title: 'Thrombocytopenia', desc: 'เกล็ดเลือดต่ำ และยับยั้ง glucuronidation ของ Lamotrigine จนเสี่ยงผื่น SJS!' }
      ],
      kills: ['Generalized และ Focal seizures (สเปกตรัมกว้าง)', 'Bipolar disorder', 'ป้องกันไมเกรน'],
      traps: ['ห้ามใช้ร่วมกับ Carbapenems (Meropenem/Imipenem/Ertapenem ลดระดับ Valproate ฮวบจนชัก!)', 'ห้ามใช้ในหญิงตั้งครรภ์ (Teratogen แรงสุดในกลุ่ม AED)'],
      pk: 'CYP & UGT Inhibitor (ยับยั้งการกำจัด Lamotrigine) · โดน Carbapenem กดระดับยาลง >60–90%!',
      pearls: 'Darkrai กันชักกว้างมากแต่พิษหนัก — จำ 4 อย่าง: ห้ามคนท้อง (NTD) + ตับ/แอมโมเนีย + เกล็ดเลือดต่ำ + ห้ามชน Carbapenem/Lamotrigine!',
      tagTeams: [], rivals: ['cns-valp-carba', 'cns-valp-lamo']
    },
    {
      id: 'cns-lev', num: '60', name: 'Levetiracetam',
      nickname: 'กระรอกสายฟ้ากันชักคลีน (ไม่ตี CYP · ปรับตามไต)',
      pkmRef: 'Pachirisu', pkmJa: 'パチリス', group: 'cns', mech: 'AED (SV2A Synaptic Vesicle Ligand)',
      evoChain: 'cns_aed', evoStage: 4, evoLabel: 'Clean PK AED',
      accent: '#facc15', secondary: '#60a5fa',
      partner: 'ปรับขนาดยาตามค่าไต (CrCl)',
      emblems: [
        { type: 'neuropsych', x: 110, y: 44, title: 'Irritability / Mood Change', desc: 'อาจทำให้อารมณ์แปรปรวน หงุดหงิดง่าย กระสับกระส่าย หรือซึมเศร้า (Keppra rage)' },
        { type: 'kidney', x: 146, y: 138, title: 'ขับทางไต · ไม่มี CYP Interaction', desc: 'ขับออกทางไตเป็นหลัก ไม่ผ่าน CYP450 จึงแทบไม่เกิด Drug interaction (ปรับโดสตาม CrCl)' }
      ],
      kills: ['Focal และ Generalized seizures (เหมาะมากกับผู้ป่วยที่กินยาหลายตัวหรือโรคตับ)'],
      traps: ['ลืมปรับลดขนาดยาในผู้ป่วยไตเสื่อม (CrCl ต่ำ)', 'ไม่เฝ้าระวังอาการหงุดหงิด/อารมณ์เปลี่ยนในผู้ป่วยจิตเวช'],
      pk: 'ขับทางไตเป็นหลัก · ไม่ยับยั้งและไม่เร่ง CYP450 · ปรับโดสตาม CrCl',
      pearls: 'Pachirisu กันชักสายคลีน — ไม่มี CYP interaction ให้ปวดหัว แต่ต้องปรับโดสตามไตและระวังเมฆอารมณ์หงุดหงิด!',
      tagTeams: [], rivals: []
    },
    {
      id: 'cns-lamo', num: '61', name: 'Lamotrigine',
      nickname: 'ภูตชมพูไต่โดสช้า (กันผื่น SJS!)',
      pkmRef: 'Clefairy', pkmJa: 'ピッピ', group: 'cns', mech: 'AED (Na⁺ Channel / Glutamate Modulator)',
      evoChain: 'cns_aed', evoStage: 5, evoLabel: 'Slow-Titration AED',
      accent: '#f472b6', secondary: '#fbbf24',
      partner: 'ตารางไต่โดสช้า ๆ (Slow Titration) เพื่อความปลอดภัย',
      emblems: [
        { type: 'redskin', x: 148, y: 92, title: 'Stevens-Johnson Syndrome (SJS / Rash)', desc: 'เสี่ยงผื่นแพ้รุนแรง SJS/TEN หากเพิ่มโดสเร็วเกินไปหรือใช้คู่ Valproate — ขึ้นผื่นต้องรีบหยุดและประเมินทันที!' },
        { type: 'hourglass', x: 72, y: 134, title: 'Slow Titration (ไต่โดสช้า ๆ)', desc: 'ต้องค่อย ๆ ไต่ขนาดยาตามตารางเสมอ (และถ้าหยุดยาเกิน 5 วันต้องเริ่มไต่ใหม่!)' }
      ],
      kills: ['Focal และ Generalized seizures', 'Bipolar maintenance therapy (เด่นป้องกันซึมเศร้าใน Bipolar)'],
      traps: ['ใช้คู่ Valproate โดยไม่ลดโดสครึ่งหนึ่ง → ระดับ Lamotrigine พุ่งเสี่ยง SJS รุนแรง!'],
      pk: 'กำจัดผ่าน Glucuronidation (UGT1A4) → Valproate ยับยั้งทำให้ระดับยาพุ่ง ส่วน CBZ/Phenytoin เร่งทำให้ระดับยาลด',
      pearls: 'Clefairy จำสั้น ๆ แม่น ๆ: "ไต่โดสช้า ๆ กันผื่น SJS" และระวังชน Valproate (ระดับพุ่ง)!',
      tagTeams: [], rivals: ['cns-valp-lamo']
    },
    {
      id: 'cns-ssri', num: '62', name: 'SSRIs & SNRIs (Fluoxetine, Sertraline, Escitalopram, Venlafaxine, Duloxetine)',
      nickname: 'นกนางฟ้าพลังใจ 5-HT / NE (ระวัง Serotonin Syndrome)',
      pkmRef: 'Togekiss', pkmJa: 'トゲキッス', group: 'cns', mech: 'SSRIs / SNRIs (5-HT & NE Reuptake Inh)',
      evoChain: 'cns_psych', evoStage: 1, evoLabel: '1st-Line Antidepressant',
      accent: '#f472b6', secondary: '#7dd3fc',
      partner: 'Psychotherapy + ค่อย ๆ ลดโดสเมื่อหยุดยา',
      emblems: [
        { type: 'lightning', x: 148, y: 82, title: 'Serotonin Syndrome', desc: 'ไข้สูง สับสน เหงื่อแตก กล้ามเนื้อกระตุก/Clonus เมื่อใช้ร่วมกับ MAOI, Linezolid, Tramadol, Triptans!' },
        { type: 'gut', x: 98, y: 138, title: 'GI Upset & Sexual Dysfunction', desc: 'คลื่นไส้ปวดท้องช่วงแรก + ห้ามหยุดยากะทันหัน (Discontinuation syndrome)' },
        { type: 'heart', x: 70, y: 94, title: 'Hypertension (SNRI)', desc: 'Venlafaxine ขนาดสูงเพิ่ม NE ทำให้ความดันโลหิตสูงขึ้นได้' }
      ],
      kills: ['Major Depressive Disorder (MDD — 1st-line)', 'Anxiety disorders, OCD, PTSD', 'Duloxetine: ปวดปลายประสาทเบาหวาน / Fibromyalgia'],
      traps: ['ห้ามใช้คู่ MAOIs, Linezolid, Tramadol, Triptans (เสี่ยง Serotonin syndrome!)', 'ออกฤทธิ์เต็มที่ด้านอารมณ์ใช้เวลา 4–6 สัปดาห์ (อย่าเพิ่งคิดว่าไม่ได้ผลแล้วหยุดเอง)'],
      pk: 'ออกฤทธิ์เต็มที่หลายสัปดาห์ · ค่อย ๆ Taper เมื่อหยุดยา · ระวังเลือดออกเล็กน้อยเมื่อใช้คู่ NSAIDs/Anticoagulants',
      pearls: 'Togekiss ยาหลักซึมเศร้า/กังวล — จำ Serotonin syndrome (ห้ามคู่ MAOI/Linezolid/Tramadol) + Venlafaxine ความดันพุ่ง + ห้ามหยุดกะทันหัน!',
      tagTeams: [], rivals: ['cns-ssri-sero']
    },
    {
      id: 'cns-bzd', num: '63', name: 'Diazepam / Lorazepam / Midazolam / Alprazolam',
      nickname: 'หมอนคลื่น GABA (แก้ด้วย Flumazenil · ระวังกดหายใจ)',
      pkmRef: 'Wigglytuff', pkmJa: 'プクリン', group: 'cns', mech: 'Benzodiazepines (GABA-A Cl⁻ Frequency↑)',
      evoChain: 'cns_psych', evoStage: 2, evoLabel: 'Sedative / Acute Seizure',
      accent: '#c084fc', secondary: '#fbcfe8',
      partner: 'Flumazenil (Benzodiazepine Antagonist)',
      emblems: [
        { type: 'sedation', x: 148, y: 84, title: 'Sedation / Ataxia / Dependence', desc: 'เพิ่มความถี่การเปิด Cl⁻ channel → ง่วงซึม เดินเซ ดื้อยา พึ่งพายา และอาการถอนยารุนแรง' },
        { type: 'lungs', x: 74, y: 132, title: 'Respiratory Depression (Flumazenil)', desc: 'กดการหายใจเมื่อฉีดเร็วหรือใช้คู่ Opioid/Alcohol — แก้ด้วย Flumazenil (แต่ระวังกระตุ้นชักในคนติด BZD/กิน TCA!)' }
      ],
      kills: ['Status epilepticus / ชักเฉียบพลัน (Lorazepam / Diazepam 1st-line!)', 'Acute anxiety / Agitation', 'Procedural sedation / Insomnia'],
      traps: ['ห้ามใช้คู่ Opioids หรือแอลกอฮอล์ (กดการหายใจรุนแรง!)', 'ให้ Flumazenil ในผู้ป่วยที่ติด BZD เรื้อรังหรือกิน TCA ร่วมด้วย → กระตุ้นชักรุนแรงได้!'],
      pk: 'Lorazepam ไม่มี active metabolite และไม่พึ่ง hepatic oxidation (ปลอดภัยกว่าในโรคตับ/ผู้สูงอายุตามหลัก LOT)',
      pearls: 'Wigglytuff เพิ่มความถี่ Cl⁻ ผ่าน GABA-A — ใช้หยุดชักฉุกเฉิน (Status epilepticus) · แก้เกินขนาดด้วย Flumazenil (ระวังชัก!) · ห้ามคู่ Opioid/เหล้า!',
      tagTeams: ['cns-antidote-bzd'], rivals: ['cns-opioid-bzd']
    },
    {
      id: 'cns-lithium', num: '64', name: 'Lithium',
      nickname: 'แม่เหล็กใหญ่คุมอารมณ์ Bipolar (หิวน้ำ-มือสั่น-ชน NSAIDs)',
      pkmRef: 'Magnezone', pkmJa: 'ジバコイル', group: 'cns', mech: 'Mood Stabilizer (Second Messenger Modulator)',
      evoChain: 'cns_psych', evoStage: 3, evoLabel: 'Bipolar Gold Standard',
      accent: '#38bdf8', secondary: '#ef4444',
      partner: 'เจาะติดตามระดับ Lithium, ค่าไต (Cr) และไทรอยด์ (TSH)',
      emblems: [
        { type: 'drymouth', x: 152, y: 84, title: 'Polydipsia / Nephrogenic DI', desc: 'กระหายน้ำ ปัสสาวะมาก (Nephrogenic diabetes insipidus) และพิษต่อไตระยะยาว' },
        { type: 'tremor', x: 68, y: 86, title: 'Fine Tremor & Narrow Window', desc: 'มือสั่นละเอียด (หากสั่นหยาบ อาเจียน สับสน ชัก = Lithium toxicity!)' },
        { type: 'kidney', x: 110, y: 148, title: 'Hypothyroidism + ชน NSAIDs/ACEi/Thiazide', desc: 'กดไทรอยด์ และระดับ Lithium พุ่งทันทีเมื่อขาดน้ำ/เสียเกลือ หรือได้ NSAIDs, ACEi/ARBs, Thiazides!' }
      ],
      kills: ['Bipolar disorder (Acute mania & Maintenance — เด่นลดความเสี่ยงฆ่าตัวตาย!)'],
      traps: ['ห้ามให้ NSAIDs, ACEi/ARBs, Thiazide diuretics หรือปล่อยให้ขาดน้ำ (ระดับ Lithium พุ่งเป็นพิษทันที!)', 'ระวัง Ebstein anomaly ในหญิงตั้งครรภ์ไตรมาสแรก'],
      pk: 'ขับออกทางไต 100% เหมือน Na⁺ (ขาดน้ำ/Na⁺ ต่ำ → ไตดูด Lithium กลับเพิ่ม) · Narrow therapeutic window ต้องทำ TDM',
      pearls: 'Magnezone แม่เหล็กดูด Na⁺/น้ำ — จำ 4 จุด: หิวน้ำฉี่เยอะ (DI) + มือสั่น + ไทรอยด์/ไต + ห้ามชน NSAIDs/ACEi/Thiazides/ขาดน้ำ!',
      tagTeams: [], rivals: ['cns-lithium-nsaids']
    },
    {
      id: 'cns-ap', num: '65', name: 'Haloperidol / Risperidone / Olanzapine / Quetiapine / Clozapine',
      nickname: 'พลังจิต D2/5-HT2A (แยกพิษ EPS vs Metabolic vs Clozapine)',
      pkmRef: 'Mew', pkmJa: 'ミュウ', group: 'cns', mech: 'Typical & Atypical Antipsychotics',
      evoChain: 'cns_psych', evoStage: 4, evoLabel: 'Antipsychotics',
      accent: '#a78bfa', secondary: '#e9d5ff',
      partner: 'Benztropine / Diphenhydramine (แก้ Acute dystonia)',
      emblems: [
        { type: 'muscle', x: 70, y: 102, title: 'EPS / Dystonia / TD / NMS', desc: 'Haloperidol (Typical D2 แรง) เด่น EPS (แก้ Acute dystonia ด้วย Benztropine/Diphenhydramine) · Risperidone เด่น Prolactin สูง' },
        { type: 'marrow', x: 150, y: 94, title: 'Agranulocytosis (Clozapine)', desc: 'Clozapine ใช้ในเคสดื้อยา แต่ต้องเจาะ CBC สม่ำเสมอเพื่อเฝ้าระวังเม็ดเลือดขาวต่ำ (Agranulocytosis) และ Myocarditis!' },
        { type: 'heart', x: 110, y: 142, title: 'Metabolic Syndrome & QT', desc: 'Olanzapine / Quetiapine เด่นน้ำหนักขึ้น น้ำตาล-ไขมันสูง · ระวัง QT prolongation และ NMS (ไข้สูง เกร็ง CK พุ่ง)' }
      ],
      kills: ['Schizophrenia / Psychosis', 'Acute agitation / Delirium', 'Adjunct ใน Bipolar / Major depression'],
      traps: ['ให้ Clozapine โดยไม่ติดตาม CBC ตามเกณฑ์!', 'ใช้ร่วมกับยาที่ยืด QT อื่น ๆ เพิ่มเสี่ยง Torsades de Pointes'],
      pk: 'แยกจุดเด่นพิษให้แม่น: Haloperidol = EPS · Risperidone = Prolactin · Olanzapine = Metabolic · Clozapine = Agranulocytosis (CBC)',
      pearls: 'Mew แยกจำ 4 ตัวท็อป: Haloperidol (EPS → แก้ด้วย Benztropine) · Risperidone (นมไหล) · Olanzapine (อ้วน/เบาหวาน) · Clozapine (เม็ดเลือดขาวต่ำ เช็ค CBC)!',
      tagTeams: ['cns-ap-benz'], rivals: []
    },
    {
      id: 'cns-ldopa', num: '66', name: 'Levodopa / Carbidopa',
      nickname: 'นักสู้เติมโดปามีน (Carbidopa กันเปลี่ยนก่อนเข้าสมอง)',
      pkmRef: 'Machop', pkmJa: 'ワンリキー', group: 'cns', mech: 'Dopamine Precursor + Peripheral DDC Inhibitor',
      evoChain: 'cns_psych', evoStage: 5, evoLabel: 'Parkinson 1st-Line',
      accent: '#38bdf8', secondary: '#fde047',
      partner: 'Carbidopa (ยับยั้ง Peripheral aromatic L-amino acid decarboxylase)',
      emblems: [
        { type: 'shield', x: 150, y: 96, title: 'คู่หู Carbidopa (ไม่ผ่าน BBB)', desc: 'บล็อกเอนไซม์ DDC รอบนอกไม่ให้เปลี่ยน Levodopa เป็น Dopamine ก่อนเข้าสมอง → ยาเข้าสมองมากขึ้นและลดคลื่นไส้!' },
        { type: 'muscle', x: 74, y: 126, title: 'Dyskinesia & Motor Fluctuation', desc: 'บรรเทา Bradykinesia/Rigidity ดีที่สุด แต่ใช้ระยะยาวอาจเกิดอาการกระตุกเกิน (Dyskinesia) และความดันตกตอนลุก' }
      ],
      kills: ['Parkinson disease (ยาที่มีประสิทธิภาพสูงสุดในการบรรเทา Bradykinesia, Rigidity, Tremor)'],
      traps: ['ห้ามใช้คู่ Non-selective MAO inhibitors (เสี่ยง Hypertensive crisis!)'],
      pk: 'Levodopa ผ่าน BBB ไปเปลี่ยนเป็น Dopamine ในสมอง · Carbidopa ไม่ผ่าน BBB จึงกั้นเฉพาะนอกสมอง',
      pearls: 'Machop ขยับลื่นใน Parkinson — จำคู่หู Carbidopa (กันเปลี่ยนก่อนเข้าสมอง ลดคลื่นไส้) และ SE ระยะยาวคือ Dyskinesia!',
      tagTeams: [], rivals: []
    }
  ];

  const CNS_BOSSES = [
    {
      id: 'b-cns-overdose', name: 'Overdose Trio Crisis', bug: 'Paracetamol · Opioid · BZD Toxicity',
      villain: 'Toxic Mirage', accent: '#f43f5e',
      scenario: 'ห้องฉุกเฉินรับ 3 เคสเกินขนาดพร้อมกัน: ตับอักเสบจาก Paracetamol · ม่านตาหดหยุดหายใจจาก Morphine · หลับลึกจาก Benzodiazepine — ต้องจับคู่ยาและ Antidote ให้ถูก!',
      counters: ['cns-pcm', 'cns-opioids', 'cns-bzd'],
      counterLabel: 'Paracetamol → NAC · Opioids → Naloxone · BZD → Flumazenil',
      trapIds: ['cns-nsaids'],
      trapReason: 'ต้องแยก Antidote ให้แม่น: NAC (Paracetamol), Naloxone (Opioid), Flumazenil (BZD — ระวังกระตุ้นชักในคนพึ่งยา/TCA)!'
    },
    {
      id: 'b-status-epilepticus', name: 'Status Epilepticus & Mood Storm', bug: 'Acute Seizure · Bipolar · Psychosis',
      villain: 'Psychic Vortex', accent: '#a855f7',
      scenario: 'ผู้ป่วยชักต่อเนื่องไม่หยุด (Status epilepticus) และอีกเคสเป็นหญิงตั้งครรภ์ที่ต้องคุมชัก + เคส Bipolar ที่กิน Lithium แล้วได้ NSAIDs จนสั่น/อาเจียน!',
      counters: ['cns-bzd', 'cns-lev', 'cns-lithium'],
      counterLabel: 'ชักฉุกเฉิน = BZD (Lorazepam/Diazepam) · ปลอดภัยกว่าในครรภ์/ไม่ตี CYP = Levetiracetam/Lamotrigine',
      trapIds: ['cns-valproate', 'cns-nsaids'],
      trapReason: 'ห้ามใช้ Valproate ในหญิงตั้งครรภ์ (Neural tube defect) และห้ามให้ NSAIDs ในคนไข้ที่กิน Lithium (ระดับ Lithium พุ่งเป็นพิษทันที)!'
    }
  ];

  const CNS_TAG_TEAMS = [
    {
      id: 'cns-antidote-pcm',
      title: 'กู้ชีพ Paracetamol Overdose',
      drugs: ['cns-pcm', 'cns-nsaids'],
      drugNames: 'Paracetamol Overdose + NAC (N-acetylcysteine)',
      bossId: 'b-cns-overdose',
      why: 'NAC เติม Glutathione ล้างพิษ NAPQI ป้องกันตับวายเฉียบพลัน (ต่างจาก NSAIDs ที่ต้องจับคู่ PPI กันแผลกระเพาะ)'
    },
    {
      id: 'cns-nsaid-ppi',
      title: 'เกราะกันกระเพาะเวลาใช้ NSAIDs',
      drugs: ['cns-nsaids', 'cns-pcm'],
      drugNames: 'NSAIDs + PPI (เช่น Omeprazole) ในกลุ่มเสี่ยงสูง',
      bossId: 'b-cns-overdose',
      why: 'NSAIDs ยับยั้ง COX-1 ทำลายเยื่อบุกระเพาะ — การให้ PPI ร่วมด้วยช่วยลดแผลและเลือดออก GI ได้อย่างมีนัยสำคัญ'
    },
    {
      id: 'cns-antidote-opioid',
      title: 'กู้ชีพ Opioid Overdose (กดการหายใจ)',
      drugs: ['cns-opioids', 'cns-bzd'],
      drugNames: 'Opioids + Naloxone (Antidote) · BZD + Flumazenil',
      bossId: 'b-cns-overdose',
      why: 'เจอ Pinpoint pupils + หยุดหายใจให้ฉีด Naloxone ทันที! ส่วน BZD overdose ใช้ Flumazenil เฉพาะรายที่เหมาะสม (ระวังชัก)'
    },
    {
      id: 'cns-ap-benz',
      title: 'แก้ Acute Dystonia จาก Antipsychotics',
      drugs: ['cns-ap', 'cns-ldopa'],
      drugNames: 'Haloperidol (Acute Dystonia) + Benztropine / Diphenhydramine',
      bossId: 'b-status-epilepticus',
      why: 'D2 blockade แรงทำให้คอบิดตาเหลือก (Acute dystonia) — แก้เร็วด้วย Anticholinergic (Benztropine หรือ Diphenhydramine)'
    }
  ];

  const CNS_RIVALS = [
    {
      id: 'cns-pcm-alc',
      drugId: 'cns-pcm',
      leftLabel: 'Paracetamol (เกินขนาด)',
      rightLabel: 'แอลกอฮอล์ / ยาสูตรผสมซ้ำซ้อน',
      type: 'Hepatotoxicity Trap',
      danger: 'ตับวายเฉียบพลันจาก NAPQI!',
      why: 'แอลกอฮอล์เร่ง CYP2E1 และลด Glutathione ทำให้ NAPQI ทำลายตับง่ายขึ้น — แก้ด้วย NAC'
    },
    {
      id: 'cns-nsaid-triple',
      drugId: 'cns-nsaids',
      leftLabel: 'NSAIDs (หด Afferent)',
      rightLabel: 'ACEi/ARB + Diuretic · Anticoagulants',
      type: 'Triple Whammy & GI Bleeding',
      danger: 'ไตวายเฉียบพลัน (AKI) / เลือดออก GI!',
      why: 'NSAIDs + ACEi/ARB + Diuretic ("Triple Whammy") ทำให้ GFR ตกฮวบเกิด AKI และใช้คู่ Warfarin/Steroid เพิ่มเลือดออกกระเพาะสูง'
    },
    {
      id: 'cns-opioid-bzd',
      drugId: 'cns-opioids',
      leftLabel: 'Opioids (Morphine/Fentanyl)',
      rightLabel: 'Benzodiazepines / แอลกอฮอล์',
      type: 'Synergistic CNS Depression',
      danger: 'กดการหายใจรุนแรงถึงชีวิต!',
      why: 'Opioids และ Benzodiazepines เสริมฤทธิ์กดศูนย์หายใจร่วมกัน (FDA Boxed Warning) เสี่ยงหยุดหายใจและเสียชีวิต'
    },
    {
      id: 'cns-valp-carba',
      drugId: 'cns-valproate',
      leftLabel: 'Valproic Acid (Valproate)',
      rightLabel: 'Carbapenems (Meropenem/Ertapenem)',
      type: 'Critical Drug Interaction',
      danger: 'ระดับ Valproate ตกฮวบจนชัก!',
      why: 'Carbapenems ลดระดับ Valproate ในเลือดลงได้ถึง 60–90% ภายในไม่กี่วัน ทำให้คุมชักไม่อยู่ (ห้ามใช้คู่กัน!)'
    },
    {
      id: 'cns-valp-lamo',
      drugId: 'cns-lamo',
      leftLabel: 'Lamotrigine (เสี่ยง SJS)',
      rightLabel: 'Valproate (ยับยั้ง UGT)',
      type: 'Metabolism Inhibition → SJS',
      danger: 'ระดับ Lamotrigine พุ่งเสี่ยงผื่น SJS!',
      why: 'Valproate ยับยั้ง glucuronidation ของ Lamotrigine ทำให้ครึ่งชีวิตยาวขึ้นเท่าตัว — หากใช้ร่วมกันต้องลดโดสและไต่ช้าเป็นพิเศษ!'
    },
    {
      id: 'cns-ssri-sero',
      drugId: 'cns-ssri',
      leftLabel: 'SSRIs / SNRIs',
      rightLabel: 'MAOIs / Linezolid / Tramadol / Triptans',
      type: 'Serotonergic Toxicity',
      danger: 'Serotonin Syndrome!',
      why: 'กระตุ้น Serotonin เกินขนาดเกิดไข้สูง สับสน กล้ามเนื้อกระตุก/Clonus และ Autonomic instability'
    },
    {
      id: 'cns-lithium-nsaids',
      drugId: 'cns-lithium',
      leftLabel: 'Lithium (Narrow Window)',
      rightLabel: 'NSAIDs / ACEi / Thiazides / ขาดน้ำ',
      type: 'Renal Clearance Reduction',
      danger: 'Lithium Toxicity (สั่นหยาบ/อาเจียน/ชัก)!',
      why: 'NSAIDs, ACEi/ARBs, Thiazide และภาวะขาดน้ำลดการขับ Lithium ทางไต ทำให้ระดับยาพุ่งเป็นพิษอย่างรวดเร็ว'
    },
    {
      id: 'cns-aed-cyp',
      drugId: 'cns-cbz',
      leftLabel: 'Phenytoin / Carbamazepine',
      rightLabel: 'Warfarin / ยาคุมฮอร์โมน / DOACs',
      type: 'Potent CYP450 Induction',
      danger: 'ระดับยาคู่กรณีตกจนรักษาไม่ได้ผล!',
      why: 'ทั้ง Phenytoin และ Carbamazepine เป็น CYP inducer แรง ทำให้ยาคุมพลาดหรือ Warfarin/DOACs ไม่ได้ผล'
    }
  ];

  const CNS_EVO_CHAINS = [
    {
      id: 'cns_pain',
      title: 'สายแก้ปวด & ลดไข้ (Analgesics)',
      desc: 'Paracetamol (ตับ/NAC) → NSAIDs (กระเพาะ/ไต/หัวใจ) → Opioids (ม่านตาหด/กดหายใจ/Naloxone)',
      moa: 'Paracetamol ยับยั้ง COX ใน CNS · NSAIDs ยับยั้ง COX-1/2 ลด Prostaglandin รอบนอก · Opioids กระตุ้น μ-opioid receptor ยับยั้งสัญญาณปวดใน CNS',
      keyPoints: [
        'Paracetamol: เกินขนาดเกิดพิษต่อตับ (NAPQI) → Antidote คือ N-acetylcysteine (NAC)',
        'NSAIDs: แผลกระเพาะ (ให้คู่ PPI ในกลุ่มเสี่ยง) + AKI (หด afferent arteriole โดยเฉพาะ Triple Whammy) + CV risk',
        'Opioids: ไตรภาคพิษ = Pinpoint pupils + Respiratory depression (แก้ด้วย Naloxone) + Constipation · ห้ามคู่ BZD/Alcohol · Tramadol ระวัง Serotonin syndrome'
      ],
      members: ['cns-pcm', 'cns-nsaids', 'cns-opioids']
    },
    {
      id: 'cns_aed',
      title: 'สายยากันชัก (Antiepileptics — AEDs)',
      desc: 'Phenytoin → Carbamazepine → Valproate → Levetiracetam → Lamotrigine',
      moa: 'ลดการยิงสัญญาณไฟฟ้าผิดปกติในสมองผ่านการบล็อก Voltage-gated Na⁺ channels (Phenytoin, CBZ, Lamotrigine), เพิ่ม GABA (Valproate) หรือจับ SV2A (Levetiracetam)',
      keyPoints: [
        'Phenytoin: Zero-order PK + เหงือกบวม (Gingival hyperplasia) + ขนดก + ตากระตุก/เดินเซ + CYP inducer',
        'Carbamazepine (DOC Trigeminal neuralgia): ตรวจ HLA-B*1502 กัน SJS/TEN + โซเดียมต่ำ (SIADH) + CYP auto-induction',
        'Valproate: กันชักกว้างแต่ห้ามหญิงตั้งครรภ์ (Neural tube defect) + ตับ/เกล็ดเลือดต่ำ + ห้ามชน Carbapenem!',
        'Levetiracetam: ไม่มี CYP interaction (ปรับตามไต, ระวังหงุดหงิด) · Lamotrigine: ต้องไต่โดสช้า ๆ กัน SJS (ระวังชน Valproate!)'
      ],
      members: ['cns-phenytoin', 'cns-cbz', 'cns-valproate', 'cns-lev', 'cns-lamo']
    },
    {
      id: 'cns_psych',
      title: 'สายจิตเวช & พาร์กินสัน (Psychiatry & Parkinson)',
      desc: 'SSRIs/SNRIs · Benzodiazepines · Lithium · Antipsychotics · Levodopa/Carbidopa',
      moa: 'ปรับสมดุลสารสื่อประสาทหลักใน CNS: 5-HT/NE (SSRI/SNRI), GABA-A (BZD), Second messenger (Lithium), D2/5-HT2A (Antipsychotics) และเติม Dopamine (Levodopa+Carbidopa)',
      keyPoints: [
        'SSRI/SNRI: 1st-line ซึมเศร้า/กังวล · ระวัง Serotonin syndrome (ห้ามคู่ MAOI/Linezolid/Tramadol) + Venlafaxine ความดันสูง',
        'Benzodiazepines: หยุดชักฉุกเฉิน · แก้ด้วย Flumazenil (ระวังชัก) · ห้ามคู่ Opioid/Alcohol (กดหายใจ)',
        'Lithium: Bipolar คุมอารมณ์ · ระวัง DI (หิวน้ำ/ฉี่เยอะ), มือสั่น, ไทรอยด์/ไต และห้ามชน NSAIDs/ACEi/Thiazides/ขาดน้ำ',
        'Antipsychotics: Haloperidol (EPS → Benztropine) · Risperidone (Prolactin) · Olanzapine (Metabolic) · Clozapine (Agranulocytosis → CBC) · Levodopa+Carbidopa (กันเปลี่ยนนอกสมอง, ระวัง Dyskinesia)'
      ],
      members: ['cns-ssri', 'cns-bzd', 'cns-lithium', 'cns-ap', 'cns-ldopa']
    }
  ];

  // Merge into window.PHARMAMON_DATA
  D.PHARMAMONS.push(...CNS_CARDS);
  D.BOSSES.push(...CNS_BOSSES);
  D.TAG_TEAMS.push(...CNS_TAG_TEAMS);
  D.RIVALS.push(...CNS_RIVALS);
  D.EVO_CHAINS.push(...CNS_EVO_CHAINS);

  CNS_CARDS.forEach(p => { D.byId[p.id] = p; });
  CNS_BOSSES.forEach(b => { D.bossById[b.id] = b; });

  const allGrp = D.DRUG_GROUPS.find(g => g.id === 'all');
  if (allGrp) allGrp.label = `ทั้งหมด (${D.PHARMAMONS.length})`;
})();
