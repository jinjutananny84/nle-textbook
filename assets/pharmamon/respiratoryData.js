/* Pharmamon / Pokedrug — Set 1: Respiratory & Allergy Drugs (7 Cards + 2 Bosses + Tag-Team + Rivals + Evolution Chains) */
(function () {
  const D = window.PHARMAMON_DATA;
  if (!D) return;

  // Additional SE / PK Emblems for Respiratory & Allergy
  Object.assign(D.SE_EMBLEMS, {
    tremor:     { id: 'tremor',     label: 'มือสั่น / ใจสั่น (Tremor)',     organ: 'ระบบประสาท/กล้ามเนื้อ', color: '#38bdf8', short: 'Tremor' },
    potassium:  { id: 'potassium',  label: 'โพแทสเซียมต่ำ (Hypokalemia)',  organ: 'เลือด/เกลือแร่',        color: '#fbbf24', short: 'K⁺ ต่ำ' },
    drymouth:   { id: 'drymouth',   label: 'ปากแห้ง (Anticholinergic)',     organ: 'ช่องปาก/คอ',            color: '#a78bfa', short: 'Dry Mouth' },
    bladder:    { id: 'bladder',    label: 'ปัสสาวะคั่ง (Urinary Retention)', organ: 'ทางเดินปัสสาวะ',      color: '#60a5fa', short: 'Retention' },
    thrush:     { id: 'thrush',     label: 'เชื้อราในช่องปาก (ต้องบ้วนปาก)', organ: 'ช่องปาก/คอ',          color: '#f9a8d4', short: 'Oral Thrush' },
    voice:      { id: 'voice',      label: 'เสียงแหบ (Dysphonia)',          organ: 'ช่องปาก/คอ',            color: '#5eead4', short: 'Dysphonia' },
    neuropsych: { id: 'neuropsych', label: 'ฝันร้าย / อารมณ์แปรปรวน',       organ: 'สมอง',                  color: '#c084fc', short: 'Neuropsych' },
    oralpill:   { id: 'oralpill',   label: 'ยากินคุมอาการ (ไม่ใช้แก้หอบ)',  organ: 'วิธีใช้ยา/PK',          color: '#93c5fd', short: 'PO Only' },
    narrowti:   { id: 'narrowti',   label: 'Therapeutic Index แคบ (ชัก/Arrhythmia)', organ: 'หัวใจ/สมอง',   color: '#f43f5e', short: 'Narrow TI' },
    sedation:   { id: 'sedation',   label: 'ง่วงซึมข้าม BBB (Sedation)',    organ: 'สมอง',                  color: '#818cf8', short: 'Sedation' },
    imthigh:    { id: 'imthigh',    label: 'ฉีด IM ต้นขาด้านนอกทันที',       organ: 'วิธีใช้ยา/PK',          color: '#fde047', short: 'IM Thigh' }
  });

  // Add Respiratory & Allergy group to DRUG_GROUPS and update "All" label
  D.DRUG_GROUPS.push({
    id: 'respiratory',
    label: 'Respiratory & Allergy (ทางเดินหายใจ)',
    color: '#2dd4bf'
  });

  const RESPIRATORY_CARDS = [
    {
      id: 'resp-beta2', num: '47', name: 'Salbutamol / Terbutaline / Formoterol / Salmeterol',
      nickname: 'ปีกสายลมขยายหลอดลม (SABA → LABA)',
      pkmRef: 'Pidgeotto → Pidgeot', pkmJa: 'ピジョット', group: 'respiratory', mech: 'Beta-2 Agonist (SABA / LABA)',
      evoChain: 'resp_broncho', evoStage: 1, evoLabel: 'SABA → LABA',
      accent: '#38bdf8', secondary: '#fde68a',
      partner: 'Inhaled Corticosteroids (ICS) — ใช้คู่ LABA ใน Asthma เสมอ',
      emblems: [
        { type: 'tremor', x: 144, y: 46, title: 'มือสั่น / ใจสั่น (Tremor & Tachycardia)', desc: 'กระตุ้น β2 ที่กล้ามเนื้อลายทำให้มือสั่น และกระตุ้น β1/β2 ที่หัวใจทำให้ใจสั่น ชีพจรเร็ว (Tachycardia / Palpitations)' },
        { type: 'potassium', x: 36, y: 54, title: 'โพแทสเซียมต่ำ (Hypokalemia)', desc: 'กระตุ้น Na⁺/K⁺-ATPase ดึง K⁺ เข้าเซลล์ ทำให้ K⁺ ในเลือดลดลง (ใช้พ่นช่วยลด K⁺ ในภาวะ Hyperkalemia ได้ด้วย!) และอาจเพิ่มน้ำตาลในเลือด' }
      ],
      kills: [
        'SABA (Salbutamol, Terbutaline): บรรเทาอาการหอบเฉียบพลัน (Reliever) ใน Asthma / COPD',
        'LABA (Formoterol, Salmeterol): ควบคุมอาการระยะยาว (Controller) ใช้ร่วมกับ ICS ใน Asthma',
        'Formoterol ออกฤทธิ์เร็วและนาน ใช้คู่ ICS เป็นทั้ง Controller + Reliever (MART) ได้'
      ],
      traps: [
        'ห้ามใช้ LABA เดี่ยว (Monotherapy) ใน Asthma! เพิ่มความเสี่ยงหอบกำเริบรุนแรงและเสียชีวิต',
        'ระวัง Non-selective Beta-blockers (เช่น Propranolol) ต้านฤทธิ์ขยายหลอดลม'
      ],
      pk: 'ยาพ่นสูด (MDI/DPI/Nebulizer) ออกฤทธิ์เฉพาะที่ · SABA ออกฤทธิ์ใน 5 นาที นาน 4–6 ชม. · LABA นาน ≥12 ชม.',
      pearls: 'Pidgeotto (SABA สั้น/เร็ว) → Pidgeot (LABA ยาว/คุม) — จำแม่น 3 กิมมิค: มือสั่น + ใจสั่น + K⁺ ลด และห้ามใช้ LABA เดี่ยวใน Asthma!',
      tagTeams: ['asthma-mart', 'acute-exac-duo'], rivals: ['laba-mono-bb']
    },
    {
      id: 'resp-antimuscarinic', num: '48', name: 'Ipratropium (SAMA) / Tiotropium (LAMA)',
      nickname: 'กลุ่มควันบล็อก M3 ลดเสมหะ',
      pkmRef: 'Koffing → Weezing', pkmJa: 'マタドガス', group: 'respiratory', mech: 'Muscarinic Antagonist (M3)',
      evoChain: 'resp_broncho', evoStage: 2, evoLabel: 'SAMA → LAMA',
      accent: '#a855f7', secondary: '#5eead4',
      partner: 'SABA (ใน acute severe exacerbation) / LABA (ใน COPD ระยะยาว)',
      emblems: [
        { type: 'drymouth', x: 144, y: 46, title: 'ปากแห้ง (Dry Mouth)', desc: 'ฤทธิ์ Anticholinergic พบบ่อยที่สุดคือปากแห้ง คอแห้ง รสขมในปาก (เหมือน Koffing/Weezing ต้องพกขวดน้ำ)' },
        { type: 'eye', x: 36, y: 48, title: 'ตาพร่า / ระวังต้อหินมุมปิด', desc: 'หากละอองพ่นเข้าตาจะทำให้ม่านตาขยาย ตาพร่า และกระตุ้นต้อหินมุมปิดเฉียบพลัน (Acute angle-closure glaucoma)!' },
        { type: 'bladder', x: 142, y: 100, title: 'ปัสสาวะคั่ง (Urinary Retention)', desc: 'ระวังในผู้ชายสูงอายุที่มีต่อมลูกหมากโต (BPH) เพราะฤทธิ์ต้าน muscarinic อาจทำให้ปัสสาวะไม่ออก' }
      ],
      kills: [
        'Ipratropium (SAMA): ใช้ร่วมกับ SABA ในภาวะหอบหืดหรือ COPD กำเริบเฉียบพลันรุนแรง',
        'Tiotropium (LAMA): ยาหลักในการควบคุมอาการระยะยาวของ COPD (ลดกำเริบและขยายหลอดลมเด่น)'
      ],
      traps: [
        'ออกฤทธิ์ช้ากว่า SABA ไม่ใช้เดี่ยวแก้หอบเฉียบพลันใน Asthma',
        'ระวังละอองยาพ่น Nebulizer เข้าตาในผู้ป่วยต้อหินมุมปิด'
      ],
      pk: 'เป็น Quaternary ammonium compound ดูดซึมเข้ากระแสเลือดและผ่าน BBB น้อยมาก จึงแทบไม่มีผลข้างเคียงต่อสมอง (CNS)',
      pearls: 'Koffing (SAMA) → Weezing (LAMA เด่นใน COPD) — บล็อก M3 ลดหลอดลมตีบ+ลดมูก · กิมมิค: ปากแห้ง + ตาพร่า(ต้อหิน) + ฉี่คั่ง(BPH)',
      tagTeams: ['acute-exac-duo'], rivals: []
    },
    {
      id: 'resp-ics', num: '49', name: 'Budesonide / Fluticasone / Beclomethasone',
      nickname: 'ผีเสื้อดับไฟอักเสบหลอดลม (ICS)',
      pkmRef: 'Butterfree', pkmJa: 'バタフリー', group: 'respiratory', mech: 'Inhaled Corticosteroid (ICS)',
      evoChain: 'resp_broncho', evoStage: 3, evoLabel: '1st-Line Controller',
      accent: '#14b8a6', secondary: '#e9d5ff',
      partner: 'LABA (Formoterol / Salmeterol) — สูตรหลักใน Asthma',
      emblems: [
        { type: 'thrush', x: 144, y: 48, title: 'เชื้อราในช่องปาก (Oral Candidiasis)', desc: 'ยาตกค้างในช่องปากกดภูมิเฉพาะที่ทำให้เกิดฝ้าขาว (Thrush) — แก้โดยบ้วนปากและกลั้วคอทิ้งหลังพ่นทุกครั้ง หรือใช้ Spacer!' },
        { type: 'voice', x: 36, y: 54, title: 'เสียงแหบ (Dysphonia / Hoarseness)', desc: 'เกิดจาก Steroid myopathy ของกล้ามเนื้อสายเสียงและการระคายเคืองคอเมื่อพ่นต่อเนื่อง' }
      ],
      kills: [
        'First-line controller สำหรับ Persistent Asthma ทุกความรุนแรง (ลดการอักเสบและ Airway hyperresponsiveness)',
        'ใช้ร่วมกับ LABA ใน COPD ที่มีประวัติกำเริบบ่อย หรือ Blood eosinophils สูง'
      ],
      traps: [
        'ไม่ใช้บรรเทาอาการหอบเฉียบพลันเพียงลำพัง (ออกฤทธิ์ลดอักเสบใช้เวลา)',
        'ระวัง Ritonavir / Strong CYP3A4 inhibitors เพิ่มระดับ Fluticasone/Budesonide จนเสี่ยง Cushing syndrome!'
      ],
      pk: 'พ่นสูดเข้าปอดโดยตรง (ลด Systemic SE) · พ่นเสร็จต้องบ้วนปากทุกครั้ง · ขนาดสูงระยะยาวอาจกดแกน HPA หรือชะลอส่วนสูงเด็กเล็กน้อย',
      pearls: 'Butterfree หัวใจหลักของ Asthma Controller — พ่นเสร็จต้อง "บ้วนปากกันเชื้อรา" (Thrush) และระวัง "เสียงแหบ" (Dysphonia)!',
      tagTeams: ['asthma-mart'], rivals: ['paxlovid-cyp']
    },
    {
      id: 'resp-montelukast', num: '50', name: 'Montelukast',
      nickname: 'ผู้สะกดลิวโคไตรอีน (ยากินตอนเย็น)',
      pkmRef: 'Hypno', pkmJa: 'スリーパー', group: 'respiratory', mech: 'Leukotriene Antagonist (CysLT1)',
      evoChain: 'resp_broncho', evoStage: 4, evoLabel: 'Oral Controller',
      accent: '#eab308', secondary: '#c084fc',
      partner: 'ICS (ใช้เป็นยาเสริมเมื่อคุมอาการยังไม่สนิท)',
      emblems: [
        { type: 'neuropsych', x: 144, y: 44, title: 'ฝันร้าย / อารมณ์แปรปรวน (Neuropsychiatric)', desc: 'FDA Boxed Warning! อาจทำให้ฝันร้าย นอนไม่หลับ วิตกกังวล ซึมเศร้า พฤติกรรมเปลี่ยน หรือความคิดทำร้ายตัวเอง ต้องเฝ้าระวัง' },
        { type: 'oralpill', x: 36, y: 54, title: 'ยากิน PO วันละครั้งตอนเย็น', desc: 'เป็นยาเม็ดกินสำหรับควบคุมอาการระยะยาว ห้ามใช้แทน SABA เวลาหอบกำเริบเฉียบพลัน!' }
      ],
      kills: [
        'ทางเลือก/ยาเสริมควบคุม Asthma โดยเฉพาะผู้ป่วยที่มี Allergic rhinitis ร่วมด้วย',
        'เด่นมากใน Aspirin-Exacerbated Respiratory Disease (AERD / Samter triad)',
        'ป้องกัน Exercise-induced bronchospasm (EIB)'
      ],
      traps: [
        'ห้ามใช้แก้หอบเฉียบพลันแทน SABA!',
        'ประสิทธิภาพลดการอักเสบโดยรวมน้อยกว่า ICS (จึงไม่ใช่ 1st-line แทน ICS)'
      ],
      pk: 'รับประทาน PO วันละ 1 ครั้งช่วงเย็น · ยับยั้ง CysLT1 receptor ลดหลอดลมตีบ บวม และมูก',
      pearls: 'Hypno ถือลูกตุ้มเมฆฝันร้าย — จำแม่น 3 อย่าง: ยากินตอนเย็น + เด่นใน Aspirin-induced asthma/ภูมิแพ้จมูก + FDA Boxed Warning ฝันร้าย/อารมณ์แปรปรวน!',
      tagTeams: [], rivals: ['montelukast-acute']
    },
    {
      id: 'resp-theophylline', num: '51', name: 'Theophylline / Aminophylline',
      nickname: 'สายฟ้าเกจแคบ CYP สูง',
      pkmRef: 'Jolteon', pkmJa: 'サンダース', group: 'respiratory', mech: 'Methylxanthine (PDE Inh / Adenosine Block)',
      evoChain: 'resp_allergy', evoStage: 1, evoLabel: '2nd-Line Bronchodilator',
      accent: '#facc15', secondary: '#ef4444',
      partner: null,
      emblems: [
        { type: 'narrowti', x: 144, y: 46, title: 'Narrow Therapeutic Index (ชัก / Arrhythmia)', desc: 'ช่วงระดับยาปลอดภัยแคบมาก ต้องเจาะวัดระดับยาในเลือด (TDM) หากเกินขนาดเสี่ยงหัวใจเต้นผิดจังหวะ (Arrhythmia), ชัก (Seizure), มือสั่น, คลื่นไส้อาเจียน' },
        { type: 'cyp', x: 36, y: 54, title: 'CYP1A2 / CYP3A4 Interaction สูง', desc: 'Ciprofloxacin, Macrolides, Cimetidine ยับยั้ง CYP → พิษพุ่ง! ส่วนการสูบบุหรี่ / Rifampicin เร่ง CYP1A2 → ระดับยาตก!' }
      ],
      kills: [
        'ยาขยายหลอดลมทางเลือกลำดับรอง (Add-on) ใน Asthma หรือ COPD ที่คุมอาการยาก',
        'กลไก: ยับยั้ง Phosphodiesterase (เพิ่ม cAMP) และต้าน Adenosine receptors'
      ],
      traps: [
        'Drug interaction เยอะมาก! ให้ Ciprofloxacin หรือ Erythromycin/Clarithromycin คู่กันเสี่ยง Theophylline toxicity ทันที',
        'คนไข้หยุดสูบบุหรี่กะทันหัน → CYP1A2 ลดลง → ระดับ Theophylline พุ่งจนเป็นพิษได้!'
      ],
      pk: 'Narrow therapeutic index (เป้าหมาย ~5–15 mcg/mL) · Metabolize ผ่านตับ (CYP1A2/CYP3A4) ต้องทำ TDM',
      pearls: 'Jolteon สายฟ้าช็อตเกจแดง — จำ Narrow TI (ชัก + Arrhythmia) + เฟือง CYP1A2 (Cipro/Macrolide เพิ่มพิษ, บุหรี่ลดระดับยา)!',
      tagTeams: [], rivals: ['theo-cyp']
    },
    {
      id: 'resp-antihistamine', num: '52', name: 'Antihistamines (Gen 1 vs Gen 2)',
      nickname: 'คู่หูสลับขั้ว: ง่วงหลับลึก vs ตาใส',
      pkmRef: 'Snorlax (G1) & Espeon (G2)', pkmJa: 'カビゴン & エーフィ', group: 'respiratory', mech: 'H1-Receptor Antagonist',
      evoChain: 'resp_allergy', evoStage: 2, evoLabel: 'Gen 1 vs Gen 2',
      accent: '#8b5cf6', secondary: '#99f6e4',
      partner: 'Intranasal corticosteroids (ใน Allergic rhinitis) / Epinephrine (ใน Anaphylaxis)',
      emblems: [
        { type: 'sedation', x: 36, y: 48, title: 'Gen 1 (Snorlax): ง่วงข้าม BBB + ปากแห้ง', desc: 'Chlorpheniramine, Hydroxyzine, Diphenhydramine ผ่าน BBB ได้ดีทำให้ง่วงซึมมาก และมีฤทธิ์ Anticholinergic (ปากแห้ง ตาพร่า ฉี่คั่ง)' },
        { type: 'eye', x: 144, y: 48, title: 'Gen 2 (Espeon): ตาใสไม่ข้าม BBB', desc: 'Cetirizine, Loratadine, Fexofenadine ผ่าน BBB น้อยมาก จึงง่วงน้อย (Cetirizine อาจง่วงเล็กน้อยในบางราย, Fexofenadine ง่วงน้อยสุด)' }
      ],
      kills: [
        'Allergic rhinitis, Urticaria (ผื่นลมพิษ), อาการคัน จาม น้ำมูกใส',
        'Gen 1 บางตัวใช้ลดอาการเมารถเมาเรือ (Motion sickness) หรือช่วยให้นอนหลับ'
      ],
      traps: [
        'ไม่ใช่ยาหลักใน Anaphylaxis! (เป็นเพียงยาเสริมหลังให้ Epinephrine IM เท่านั้น)',
        'Gen 1 ห้ามใช้คู่แอลกอฮอล์ / ยานอนหลับ / Opioids เพราะเสริมฤทธิ์กดประสาทรุนแรง และเลี่ยงในผู้สูงอายุ (Beers Criteria)'
      ],
      pk: 'Inverse agonist / antagonist ต่อ H1 receptor · Gen 1 ละลายในไขมันดีข้าม BBB · Gen 2 มีประจุ/เป็น substrate ของ P-gp จึงไม่เข้าสมอง',
      pearls: 'Snorlax (Gen 1: CPM/Hydroxyzine = หลับลึก+ปากแห้ง) vs Espeon (Gen 2: Cetirizine/Loratadine/Fexofenadine = ตาใสไม่ค่อยง่วง)!',
      tagTeams: ['anaphylaxis-rescue'], rivals: ['g1-alcohol', 'epi-delay']
    },
    {
      id: 'resp-epinephrine', num: '53', name: 'Epinephrine (Adrenaline)',
      nickname: 'สายฟ้ากู้ชีวิต Anaphylaxis 1st-Line',
      pkmRef: 'Pikachu', pkmJa: 'ピカチュウ', group: 'respiratory', mech: 'Non-selective α & β Agonist',
      evoChain: 'resp_allergy', evoStage: 3, evoLabel: 'Anaphylaxis 1st-Line',
      accent: '#facc15', secondary: '#f43f5e',
      partner: 'IV Fluid + Oxygen · Antihistamines & Steroids (ยาเสริมทีหลัง)',
      emblems: [
        { type: 'imthigh', x: 144, y: 46, title: 'ฉีด IM ต้นขาด้านนอกทันที!', desc: 'ฉีดเข้ากล้ามเนื้อบริเวณต้นขาด้านนอก (IM mid-anterolateral thigh) 0.01 mg/kg (สูงสุด 0.5 mg ในผู้ใหญ่) ซ้ำได้ทุก 5–15 นาที!' },
        { type: 'heart', x: 36, y: 54, title: 'α1 ดันความดัน · β1 บีบหัวใจ · β2 เปิดหลอดลม', desc: 'α1 หดหลอดเลือดลดบวม/ดัน BP, β1 เพิ่ม HR/Contractility, β2 ขยายหลอดลมและยับยั้ง Mast cell degranulation · SE: ใจสั่น ความดันพุ่ง มือสั่น Arrhythmia' }
      ],
      kills: [
        'First-line Drug of Choice สำหรับ Anaphylaxis ทุกสาเหตุ! (ให้ทันทีเมื่อสงสัย ห้ามรอ!)',
        'ครอบคลุมครบทุกกลไก: ดันความดัน + ลดบวมทางเดินหายใจ + ขยายหลอดลม + หยุด Mast cell'
      ],
      traps: [
        'ห้ามมัวรอให้ Antihistamine หรือ Steroid ก่อน Epinephrine ใน Anaphylaxis!',
        'ไม่ฉีด SC (ดูดซึมช้ากว่า IM ที่ต้นขา) และไม่ฉีด IV bolus มั่ว (เสี่ยง Arrhythmia/HTN crisis เว้นแต่ Shock รุนแรงแบบ dilute drip)'
      ],
      pk: 'IM mid-anterolateral thigh (ความเข้มข้น 1:1,000 = 1 mg/mL) 0.3–0.5 mg ในผู้ใหญ่ · ซ้ำทุก 5–15 นาทีหากไม่ดีขึ้น',
      pearls: 'Pikachu ตัวเอกกู้ชีวิต Anaphylaxis — จำเข็มสายฟ้าปัก "IM ต้นขาด้านนอกทันที" (0.01 mg/kg max 0.5 mg) ห้ามรอ CPM/Steroid!',
      tagTeams: ['anaphylaxis-rescue'], rivals: ['epi-delay']
    }
  ];

  const RESPIRATORY_BOSSES = [
    {
      id: 'b-asthma-copd', name: 'Status Asthmaticus & COPD Storm', bug: 'Acute Severe Bronchospasm',
      villain: 'Maleficent Wind', accent: '#0ea5e9',
      scenario: 'ผู้ป่วย Asthma/COPD หอบเหนื่อยเฉียบพลัน หายใจมีเสียง Wheezing ทั่วปอด แน่นหน้าอก และต้องวางแผนคุมอาการระยะยาวไม่ให้กำเริบซ้ำ!',
      counters: ['resp-beta2', 'resp-antimuscarinic', 'resp-ics'],
      counterLabel: 'SABA + SAMA (เฉียบพลัน) → ICS + LABA / LAMA (คุมระยะยาว)',
      trapIds: ['resp-montelukast'],
      trapReason: 'Montelukast เป็นยากินคุมอาการ ไม่ใช้แก้หอบเฉียบพลัน และห้ามใช้ LABA เดี่ยวโดยไม่มี ICS ใน Asthma!'
    },
    {
      id: 'b-anaphylaxis', name: 'Anaphylaxis Shock', bug: 'Systemic Mast Cell Degranulation',
      villain: 'Hades Shock', accent: '#f43f5e',
      scenario: 'หลังฉีดยาหรือกินอาหารทะเล ผู้ป่วยมีผื่นลมพิษทั่วตัว ปากบวม เสียงแหบ Stridor ความดันตก 78/46 mmHg — ต้องให้ยาตัวแรกคืออะไรทันที?!',
      counters: ['resp-epinephrine'],
      counterLabel: 'Epinephrine IM ต้นขาด้านนอกทันที (0.01 mg/kg max 0.5 mg)',
      trapIds: ['resp-antihistamine', 'resp-ics'],
      trapReason: 'กับดักข้อสอบยอดฮิต! ห้ามมัวให้ Antihistamine หรือ Steroid เป็นตัวแรกใน Anaphylaxis เพราะไม่ช่วยดัน BP หรือเปิดหลอดลมทันเวลา — ต้องให้ Epinephrine IM ก่อนเสมอ!'
    }
  ];

  const RESPIRATORY_TAG_TEAMS = [
    {
      id: 'asthma-mart',
      title: 'สูตรหลักคุมหืดระยะยาว (Asthma Controller / MART)',
      drugs: ['resp-ics', 'resp-beta2'],
      drugNames: 'ICS (Budesonide/Fluticasone) + LABA (Formoterol/Salmeterol)',
      bossId: 'b-asthma-copd',
      why: 'ICS ลดการอักเสบของหลอดลม + LABA ขยายหลอดลมยาวนาน (Formoterol + ICS ใช้เป็น MART ทั้งคุมและแก้หอบได้) — ห้ามใช้ LABA เดี่ยวใน Asthma!'
    },
    {
      id: 'acute-exac-duo',
      title: 'คู่หูขยายหลอดลม 2 กลไก (Acute Exacerbation / COPD)',
      drugs: ['resp-beta2', 'resp-antimuscarinic'],
      drugNames: 'SABA + SAMA (ฉุกเฉิน) / LABA + LAMA (COPD ระยะยาว)',
      bossId: 'b-asthma-copd',
      why: 'กระตุ้น β2 (เพิ่ม cAMP) ผสานกับบล็อก M3 (ลด Vagal tone & มูก) ช่วยขยายหลอดลมแรงขึ้นในหอบกำเริบรุนแรงและ COPD'
    },
    {
      id: 'anaphylaxis-rescue',
      title: 'กู้ชีพ Anaphylaxis (1st-Line + Adjunct)',
      drugs: ['resp-epinephrine', 'resp-antihistamine'],
      drugNames: 'Epinephrine IM (1st-line) → Antihistamine / Steroid (เสริมทีหลัง)',
      bossId: 'b-anaphylaxis',
      why: 'ต้องฉีด Epinephrine IM ต้นขาด้านนอกก่อนเสมอเพื่อกู้ BP และหลอดลม จากนั้นค่อยให้ Antihistamine/Steroid ช่วยลดผื่นคันเป็นยาเสริม'
    }
  ];

  const RESPIRATORY_RIVALS = [
    {
      id: 'laba-mono-bb',
      drugId: 'resp-beta2',
      leftLabel: 'SABA / LABA (β2-Agonists)',
      rightLabel: 'Non-selective β-Blocker / LABA เดี่ยวใน Asthma',
      type: 'Antagonism & Black-Box Trap',
      danger: 'หลอดลมตีบกำเริบ / เสียชีวิต!',
      why: 'Non-selective Beta-blocker (เช่น Propranolol) บล็อก β2 ต้านฤทธิ์ขยายหลอดลม และห้ามใช้ LABA เดี่ยวโดยไม่มี ICS ใน Asthma!'
    },
    {
      id: 'montelukast-acute',
      drugId: 'resp-montelukast',
      leftLabel: 'Montelukast (LTRA)',
      rightLabel: 'อาการหอบเฉียบพลัน (Acute Attack)',
      type: 'Wrong Indication Trap',
      danger: 'ไม่ทันการ! ไม่ใช้แก้หอบเฉียบพลัน',
      why: 'Montelukast เป็นยากินคุมอาการระยะยาว (เด่นใน AERD/Allergic rhinitis) ไม่สามารถขยายหลอดลมฉับพลันแทน SABA ได้ และระวังอาการฝันร้าย/ซึมเศร้า'
    },
    {
      id: 'theo-cyp',
      drugId: 'resp-theophylline',
      leftLabel: 'Theophylline (Narrow TI)',
      rightLabel: 'Cipro / Macrolides (เพิ่มพิษ) · บุหรี่ (ลดยา)',
      type: 'CYP1A2 Drug Interaction',
      danger: 'ชัก / หัวใจเต้นผิดจังหวะ (Toxicity)!',
      why: 'Ciprofloxacin, Erythromycin/Clarithromycin, Cimetidine ยับยั้ง CYP1A2 ทำให้ Theophylline พุ่งจนชัก/Arrhythmia ส่วนบุหรี่เร่ง CYP1A2 ลดระดับยา'
    },
    {
      id: 'g1-alcohol',
      drugId: 'resp-antihistamine',
      leftLabel: 'Gen 1 Antihistamines (Snorlax)',
      rightLabel: 'แอลกอฮอล์ / ยานอนหลับ / Opioids',
      type: 'Additive CNS Depression',
      danger: 'ง่วงซึมกดประสาทหนัก + Anticholinergic',
      why: 'Gen 1 (CPM, Hydroxyzine) ข้าม BBB ได้ดี เมื่อใช้ร่วมกับแอลกอฮอล์หรือยากดประสาทจะเสริมฤทธิ์ง่วงซึมรุนแรงและเสี่ยงหกล้ม/สับสนในผู้สูงอายุ'
    },
    {
      id: 'epi-delay',
      drugId: 'resp-epinephrine',
      leftLabel: 'Anaphylaxis (Epinephrine 1st-Line)',
      rightLabel: 'มัวรอ Antihistamine / Steroid ก่อนฉีด',
      type: 'Life-Threatening Delay',
      danger: 'ช็อก / ทางเดินหายใจอุดกั้นถึงชีวิต!',
      why: 'ใน Anaphylaxis ต้องฉีด Epinephrine IM ที่ต้นขาด้านนอกทันที ห้ามเสียเวลารอให้ CPM หรือ Steroid ก่อนเด็ดขาด!'
    }
  ];

  const RESPIRATORY_EVO_CHAINS = [
    {
      id: 'resp_broncho',
      title: 'สายขยายหลอดลม & คุมหืด/COPD (Respiratory Controllers)',
      desc: 'SABA/LABA (β2) → SAMA/LAMA (M3) → ICS (ดับอักเสบ) → Montelukast (LTRA)',
      moa: 'คลายกล้ามเนื้อเรียบหลอดลม (β2 เพิ่ม cAMP / M3 ลด vagal tone) ควบคู่การลดการอักเสบเรื้อรังของทางเดินหายใจ (ICS กด cytokines / Montelukast บล็อก CysLT1)',
      keyPoints: [
        'Asthma 1st-line controller = ICS (พ่นเสร็จต้องบ้วนปากกันเชื้อรา Thrush & ระวังเสียงแหบ) · ห้ามใช้ LABA เดี่ยวใน Asthma!',
        'SABA (Salbutamol) = แก้หอบเฉียบพลัน · Formoterol + ICS ใช้เป็น MART ได้ · ระวังมือสั่น ใจสั่น K⁺ ต่ำ',
        'LAMA (Tiotropium) = ยาหลักคุม COPD · ระวังปากแห้ง ละอองเข้าตา(ต้อหินมุมปิด) และปัสสาวะคั่ง(BPH)',
        'Montelukast = ยากินตอนเย็น เด่นใน AERD/ภูมิแพ้จมูก แต่ไม่ใช้แก้หอบเฉียบพลัน และมี FDA Boxed Warning เรื่องฝันร้าย/อารมณ์แปรปรวน'
      ],
      members: ['resp-beta2', 'resp-antimuscarinic', 'resp-ics', 'resp-montelukast']
    },
    {
      id: 'resp_allergy',
      title: 'สาย Methylxanthine · Antihistamines (G1/G2) · Epinephrine',
      desc: 'Theophylline (CYP/Narrow TI) · Snorlax vs Espeon (H1) · Pikachu (Anaphylaxis 1st-Line)',
      moa: 'Theophylline ยับยั้ง PDE/ต้าน Adenosine · Antihistamines ต้าน H1 receptor (Gen 1 ข้าม BBB vs Gen 2 ไม่ข้าม) · Epinephrine กระตุ้น α1/β1/β2 กู้ชีพ Anaphylaxis',
      keyPoints: [
        'Theophylline: Therapeutic index แคบมาก (ชัก + Arrhythmia) + CYP1A2 สูง (Cipro/Macrolide เพิ่มพิษ, บุหรี่ลดระดับยา)',
        'Antihistamines: Gen 1 (CPM/Hydroxyzine) ง่วง+ปากแห้ง ข้าม BBB vs Gen 2 (Cetirizine/Loratadine/Fexofenadine) ตาใสไม่ค่อยง่วง',
        'Anaphylaxis = Epinephrine IM ต้นขาด้านนอกทันที (0.01 mg/kg max 0.5 mg ซ้ำทุก 5–15 นาที) — ห้ามมัวรอ CPM หรือ Steroid!'
      ],
      members: ['resp-theophylline', 'resp-antihistamine', 'resp-epinephrine']
    }
  ];

  // Merge into window.PHARMAMON_DATA
  D.PHARMAMONS.push(...RESPIRATORY_CARDS);
  D.BOSSES.push(...RESPIRATORY_BOSSES);
  D.TAG_TEAMS.push(...RESPIRATORY_TAG_TEAMS);
  D.RIVALS.push(...RESPIRATORY_RIVALS);
  D.EVO_CHAINS.push(...RESPIRATORY_EVO_CHAINS);

  RESPIRATORY_CARDS.forEach(p => { D.byId[p.id] = p; });
  RESPIRATORY_BOSSES.forEach(b => { D.bossById[b.id] = b; });

  // Keep "All" chip count accurate
  const allGrp = D.DRUG_GROUPS.find(g => g.id === 'all');
  if (allGrp) allGrp.label = `ทั้งหมด (${D.PHARMAMONS.length})`;
})();
