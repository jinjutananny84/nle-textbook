/* Pharmamon / Pokedrug — Set 6: Gastrointestinal & Hepatobiliary Drugs (14 Cards #96–#109, 100% Unique Pokémon) */
(function () {
  const D = window.PHARMAMON_DATA;
  if (!D) return;

  D.DRUG_GROUPS.push({
    id: 'gi_hepato',
    label: 'GI & Hepatobiliary (ทางเดินอาหาร/ตับ)',
    color: '#38bdf8'
  });

  const GI_CARDS = [
    {
      id: 'gi-ppi', num: '96', name: 'Omeprazole / Esomeprazole / Pantoprazole / Lansoprazole',
      nickname: 'เจ้าแห่งการปิดปั๊มกรด (กินก่อนเช้า 30–60 นาที · Pantoprazole คู่ Clopidogrel)',
      pkmRef: 'Suicune', pkmJa: 'スイクン', group: 'gi_hepato', mech: 'Proton Pump Inhibitors (Irreversible H⁺/K⁺-ATPase)',
      evoChain: 'gi_acid', evoStage: 1, evoLabel: 'PPI (Strongest)',
      accent: '#7dd3fc', secondary: '#4338ca',
      partner: 'Antibiotics (H. pylori eradication) · NSAIDs ในกลุ่มเสี่ยงเลือดออก GI',
      emblems: [
        { type: 'hourglass', x: 148, y: 86, title: 'กินก่อนอาหารเช้า 30–60 นาที', desc: 'จับเฉพาะ Proton pump ที่ถูกกระตุ้นให้เปิดทำงาน · หากใช้คู่ Clopidogrel ให้เลือก Pantoprazole (เลี่ยง Omeprazole/Esomeprazole ที่ยับยั้ง CYP2C19!)' },
        { type: 'marrow', x: 72, y: 126, title: 'ผลระยะยาว: กระดูกบาง / Mg²⁺ / B12 ต่ำ', desc: 'ลดการดูดซึม Ca²⁺, Vitamin B12, เหล็ก → เสี่ยง Osteoporosis, Hypomagnesemia และ Acute interstitial nephritis (AIN)' },
        { type: 'gut', x: 146, y: 138, title: 'เสี่ยง C. difficile & Pneumonia', desc: 'ลดกรดกระเพาะมากเกินไปเพิ่มความเสี่ยง Clostridioides difficile infection และ CAP' }
      ],
      kills: ['GERD, Peptic ulcer disease (PUD), Upper GI bleeding (IV bolus + infusion/intermittent)', 'H. pylori eradication & Zollinger-Ellison syndrome', 'ป้องกันแผลกระเพาะในกลุ่มเสี่ยงที่ใช้ NSAIDs / DAPT'],
      traps: ['ห้ามใช้ Omeprazole / Esomeprazole คู่ Clopidogrel (ยับยั้ง CYP2C19 ลดฤทธิ์ต้านเกล็ดเลือด → ใช้ Pantoprazole แทน!)', 'ลดการดูดซึม Ketoconazole, Itraconazole, Iron, Atazanavir (ยาที่ต้องอาศัยกรด)'],
      pk: 'Irreversible inhibition ของ H⁺/K⁺-ATPase · ต้องกินก่อนอาหาร 30–60 นาที',
      pearls: 'Suicune ปิดปั๊มกรดแรงสุด — จำ 3 จุด: กินก่อนอาหารเช้า 30–60 นาที + คู่ Clopidogrel เลือก Pantoprazole + ใช้นานระวัง C. diff, กระดูกบาง, Mg²⁺/B12 ต่ำ!',
      tagTeams: ['gi-hpylori-quad'], rivals: ['gi-ome-clopidogrel']
    },
    {
      id: 'gi-h2', num: '97', name: 'Famotidine & Cimetidine',
      nickname: 'โล่ลดกรดระดับกลาง (มี Tachyphylaxis · Cimetidine ยับยั้ง CYP แรง!)',
      pkmRef: 'Piplup', pkmJa: 'ポッチャマ', group: 'gi_hepato', mech: 'H2-Receptor Antagonists (Reversible)',
      evoChain: 'gi_acid', evoStage: 2, evoLabel: 'H2 Blocker',
      accent: '#38bdf8', secondary: '#0f766e',
      partner: 'H1-antihistamine (เสริมในผื่นลมพิษเรื้อรังบางกรณี)',
      emblems: [
        { type: 'cyp', x: 148, y: 88, title: 'Cimetidine: CYP Inhibitor แรง + เต้านมโต + สับสน', desc: 'ยับยั้ง CYP450 แรง + Anti-androgenic (Gynecomastia/Impotence) + ข้าม BBB ทำสับสนในผู้สูงอายุ (เปลี่ยนเป็น Famotidine ปลอดภัยกว่า!)' },
        { type: 'kidney', x: 74, y: 130, title: 'ปรับโดสตามค่าไต & Tachyphylaxis', desc: 'ขับออกทางไตเป็นหลัก ต้องปรับลดขนาดยาใน CKD · เกิดภาวะดื้อยา (Tachyphylaxis) เมื่อใช้ต่อเนื่อง' }
      ],
      kills: ['Mild GERD / Dyspepsia', 'Peptic ulcer disease (ประสิทธิภาพรองจาก PPI)', 'Stress ulcer prophylaxis'],
      traps: ['Cimetidine ชน Warfarin, Phenytoin, Theophylline, Carbamazepine (ระดับยาคู่กรณีพุ่ง!)', 'ลืมปรับขนาดยาตามค่าไตใน CKD'],
      pk: 'Reversible H2 receptor blockade · ขับทางไต · Famotidine แทบไม่ตีกับ CYP',
      pearls: 'Piplup ลดกรดรองจาก PPI — จำตัวป่วน Cimetidine: ยับยั้ง CYP แรง + เต้านมโต (Gynecomastia) + สับสนในคนแก่ (เลือก Famotidine แทน)!',
      tagTeams: [], rivals: ['gi-cimetidine-cyp']
    },
    {
      id: 'gi-antacid', num: '98', name: 'Aluminum Hydroxide, Magnesium Hydroxide & Calcium Carbonate',
      nickname: 'หิน 3 แร่สะเทินกรด (Al ท้องผูก · Mg ท้องเสีย · Ca นิ่ว/Milk-Alkali)',
      pkmRef: 'Geodude', pkmJa: 'イシツブテ', group: 'gi_hepato', mech: 'Antacids (Direct HCl Neutralization)',
      evoChain: 'gi_acid', evoStage: 3, evoLabel: 'Antacid',
      accent: '#d6d3d1', secondary: '#78716c',
      partner: 'สูตรผสม Al(OH)₃ + Mg(OH)₂ หักล้างท้องผูกและท้องเสียกันเอง',
      emblems: [
        { type: 'gut', x: 74, y: 126, title: 'Al ท้องผูก / Mg ท้องเสีย / Ca Milk-Alkali', desc: 'Al(OH)₃ ทำท้องผูก/PO₄³⁻ ต่ำ · Mg(OH)₂ ทำท้องเสีย · CaCO₃ เสี่ยง Milk-alkali & Rebound acid · ไตวายเลี่ยง Mg/Al!' },
        { type: 'nomilk', x: 148, y: 90, title: 'Chelation ขวางการดูดซึมยาอื่น', desc: 'ห้ามกินพร้อม Fluoroquinolones, Tetracyclines, Iron, Levothyroxine, Bisphosphonates (เว้นห่าง ≥2–4 ชม.!)' }
      ],
      kills: ['บรรเทาอาการแสบร้อนกลางอก / กรดไหลย้อน / อาหารไม่ย่อยเฉพาะหน้า (ออกฤทธิ์ไวแต่สั้น)'],
      traps: ['กินพร้อมยาฆ่าเชื้อ FQ/Tetra, Iron, Levothyroxine → ดูดซึมตกฮวบ!', 'ใช้ Mg/Al ขนาดสูงในผู้ป่วยไตวายรุนแรง (เสี่ยง Hypermagnesemia / Aluminum toxicity)'],
      pk: 'สะเทินกรด HCl โดยตรง เพิ่ม pH ทันทีแต่ระยะเวลาสั้น',
      pearls: 'Geodude หิน 3 ก้อน — Al ท้องผูก, Mg ท้องเสีย, Ca Milk-alkali/Rebound acid + เว้นห่าง FQ/Tetra/Iron/T4 ≥2–4 ชม.!',
      tagTeams: [], rivals: ['gi-antacid-chel']
    },
    {
      id: 'gi-mucosal', num: '99', name: 'Sucralfate & Bismuth Subsalicylate',
      nickname: 'เกราะชมพูเคลือบแผล (Sucralfate พึ่งกรด · Bismuth ลิ้นดำ-อึดำ)',
      pkmRef: 'Lickitung', pkmJa: 'ベロリンガ', group: 'gi_hepato', mech: 'Mucosal Protectants & Anti-H. pylori',
      evoChain: 'gi_acid', evoStage: 4, evoLabel: 'Mucosal Barrier',
      accent: '#f9a8d4', secondary: '#be185d',
      partner: 'PPI + Tetracycline + Metronidazole (Bismuth Quadruple Therapy)',
      emblems: [
        { type: 'shield', x: 74, y: 128, title: 'Sucralfate: ต้องพึ่งกรดถึงจะเคลือบ!', desc: 'แตกตัวเป็นเจลเหนียวในสภาวะกรด (pH < 4) จึงห้ามกินพร้อม Antacids/PPI (เว้น ≥2 ชม.) · ปลอดภัยในหญิงตั้งครรภ์' },
        { type: 'redskin', x: 148, y: 92, title: 'Bismuth: ลิ้นดำ-อึดำ & Reye Syndrome', desc: 'ทำลิ้นและอุจจาระสีดำ (แยกจาก Melena!) · มี Salicylate จึงห้ามในเด็ก/วัยรุ่นติดเชื้อไวรัส (Reye syndrome!)' }
      ],
      kills: ['Sucralfate: PUD, Stress ulcer prophylaxis (ปลอดภัยในหญิงตั้งครรภ์)', 'Bismuth: Bismuth quadruple therapy (H. pylori), Traveler\'s diarrhea, Dyspepsia'],
      traps: ['กิน Sucralfate พร้อม Antacids / PPI / Levothyroxine / FQ / Phenytoin', 'ให้ Bismuth ในเด็กที่สงสัยติดเชื้อไวรัส (Reye syndrome) หรือผู้แพ้ Aspirin/Salicylate'],
      pk: 'Sucralfate มี Al³⁺ (ระวังในไตวาย & ท้องผูก) · Bismuth แจ้งคนไข้เรื่องลิ้นดำ-อึดำล่วงหน้า',
      pearls: 'Lickitung เคลือบแผลกระเพาะ — Sucralfate "ต้องมีกรด" ห้ามกินพร้อม Antacid/PPI · Bismuth "ลิ้นดำ-อึดำ + ระวัง Reye syndrome"!',
      tagTeams: ['gi-hpylori-quad'], rivals: ['gi-sucralfate-acid']
    },
    {
      id: 'gi-misoprostol', num: '100', name: 'Misoprostol',
      nickname: 'เมือกป้องกันแผล NSAIDs (ห้ามหญิงตั้งครรภ์เด็ดขาด!)',
      pkmRef: 'Fennekin', pkmJa: 'フォッコ', group: 'gi_hepato', mech: 'Prostaglandin E1 (PGE1) Analog',
      evoChain: 'gi_acid', evoStage: 5, evoLabel: 'PGE1 Analog',
      accent: '#fdba74', secondary: '#b45309',
      partner: 'Mifepristone (ในข้อบ่งใช้ทางสูติกรรมตามแนวทาง)',
      emblems: [
        { type: 'preg', x: 148, y: 86, title: 'ห้ามหญิงตั้งครรภ์เด็ดขาด (GI)!', desc: 'กระตุ้นมดลูกบีบตัว (Abortifacient / Teratogen) — ห้ามใช้ป้องกันแผลกระเพาะในหญิงตั้งครรภ์เด็ดขาด!' },
        { type: 'gut', x: 74, y: 130, title: 'โล่เมือกกระเพาะ & ท้องเสียบ่อย', desc: 'เพิ่มเมือกและ Bicarbonate ป้องกันแผล NSAIDs แต่เกิดปวดบิดท้องและท้องเสียบ่อยมาก' }
      ],
      kills: ['ป้องกันแผลกระเพาะอาหารจาก NSAIDs', 'สูติ-นรีเวช: Cervical ripening, Labor induction, PPH, Medical termination of pregnancy'],
      traps: ['ห้ามใช้ในหญิงตั้งครรภ์สำหรับข้อบ่งชี้ทาง GI!'],
      pk: 'ในทาง GI ปัจจุบันนิยมใช้ PPI มากกว่าเพราะทนยาดีกว่า (Misoprostol ท้องเสียบ่อย)',
      pearls: 'Fennekin เติมเมือก PGE1 — จุดออกสอบตลอดคือ "ป้องกันแผล NSAIDs แต่ห้ามหญิงตั้งครรภ์เด็ดขาด (มดลูกบีบตัว)"!',
      tagTeams: [], rivals: ['gi-miso-preg']
    },
    {
      id: 'gi-ondansetron', num: '101', name: 'Ondansetron & Granisetron',
      nickname: 'คลื่นสงบหยุดอาเจียน 5-HT3 (ไม่เกิด EPS · ระวัง QT ยืด)',
      pkmRef: 'Celebi', pkmJa: 'セレビィ', group: 'gi_hepato', mech: '5-HT3 Receptor Antagonists',
      evoChain: 'gi_motility', evoStage: 1, evoLabel: 'Antiemetic',
      accent: '#6ee7b7', secondary: '#0d9488',
      partner: 'Dexamethasone (+/- NK1 antagonist เช่น Aprepitant ใน CINV)',
      emblems: [
        { type: 'nerve', x: 74, y: 106, title: 'บล็อก 5-HT3 ที่ CTZ & Vagus', desc: 'หยุดอาเจียนจากเคมีบำบัด (CINV), หลังผ่าตัด (PONV) และ AGE ได้แรงโดยไม่เกิดอาการเกร็ง EPS!' },
        { type: 'heart', x: 148, y: 106, title: 'QT Prolongation & ปวดหัว/ท้องผูก', desc: 'ระวังในผู้ป่วยโรคหัวใจ, K⁺/Mg²⁺ ต่ำ หรือใช้คู่ยาที่ยืด QT (และระวัง Serotonin syndrome)' }
      ],
      kills: ['Chemotherapy-induced nausea/vomiting (CINV)', 'Postoperative nausea/vomiting (PONV)', 'อาเจียนรุนแรงใน Acute gastroenteritis'],
      traps: ['ใช้ร่วมกับยาที่ยืด QT (Amiodarone, Haloperidol, Macrolides, FQ)', 'ห้ามใช้คู่ Apomorphine (ความดันตกหมดสติ!)'],
      pk: 'มีทั้งเม็ดธรรมดา เม็ดละลายในปาก (ODT) และ IV · ไม่มีฤทธิ์ต้าน Dopamine จึงไม่เกิด EPS',
      pearls: 'Celebi หยุดอาเจียนตัวท็อป — ไม่เกิด EPS เหมือน Metoclopramide แต่ต้องระวังคลื่นหัวใจ QT ยืด + ปวดหัว + ท้องผูก!',
      tagTeams: ['gi-cinv-duo'], rivals: []
    },
    {
      id: 'gi-prokinetic', num: '102', name: 'Metoclopramide & Domperidone',
      nickname: 'ลายวนเร่งกระเพาะ D2 (Metoclopramide ข้ามสมอง EPS · Domperidone ไม่ข้ามแต่ QT)',
      pkmRef: 'Poliwag', pkmJa: 'ニョロモ', group: 'gi_hepato', mech: 'Dopamine D2 Antagonists (Prokinetics)',
      evoChain: 'gi_motility', evoStage: 2, evoLabel: 'Prokinetic',
      accent: '#93c5fd', secondary: '#1d4ed8',
      partner: 'Diphenhydramine / Benztropine (แก้ Acute dystonia จาก Metoclopramide)',
      emblems: [
        { type: 'nerve', x: 74, y: 106, title: 'Metoclopramide: ข้าม BBB → EPS / น้ำนมพุ่ง', desc: 'เกิด Acute dystonia / Tardive dyskinesia ได้บ่อย (ห้ามใช้ต่อเนื่อง >12 สัปดาห์) และห้ามในผู้ป่วย Parkinson!' },
        { type: 'heart', x: 148, y: 106, title: 'Domperidone: ไม่ข้าม BBB แต่ QT ยืด!', desc: 'แทบไม่เกิด EPS แต่เสี่ยง QT prolongation / Sudden cardiac death (จำกัด ≤30 mg/d ระยะสั้น · ห้ามคู่ Strong CYP3A4 inh)' }
      ],
      kills: ['Diabetic gastroparesis / Delayed gastric emptying', 'Nausea / vomiting, GERD เสริมบางกรณี'],
      traps: ['ห้ามใช้ใน Mechanical GI obstruction / perforation / GI bleeding!', 'ห้ามให้ Metoclopramide ในโรค Parkinson (ต้านฤทธิ์ Levodopa) · ห้าม Domperidone คู่ Ketoconazole/Clarithromycin'],
      pk: 'บล็อก D2 ที่ CTZ + เพิ่ม ACh ในลำไส้ (เพิ่ม LES tone & Gastric emptying)',
      pearls: 'Poliwag ลายวนที่ท้องเร่งการบีบตัว — แยกคู่ D2 แม่น: Metoclopramide = ข้าม BBB (EPS/ห้าม Parkinson) vs Domperidone = ไม่ข้าม BBB (QT ยืด)!',
      tagTeams: [], rivals: ['gi-prok-obstruct']
    },
    {
      id: 'gi-antispasmodic', num: '103', name: 'Hyoscine Butylbromide (Buscopan) & Dicyclomine',
      nickname: 'งูคลายบิดเกร็ง M3 (ปากแห้ง ตาพร่า ฉี่คั่ง · ห้ามต้อหิน/BPH/อุดตัน)',
      pkmRef: 'Ekans', pkmJa: 'アーボ', group: 'gi_hepato', mech: 'Anticholinergic Antispasmodics (M3 Block)',
      evoChain: 'gi_motility', evoStage: 3, evoLabel: 'Antispasmodic',
      accent: '#d8b4fe', secondary: '#581c87',
      partner: 'Paracetamol หรือ NSAIDs (ตามสาเหตุอาการปวด)',
      emblems: [
        { type: 'gut', x: 74, y: 126, title: 'บล็อก M3 คลายปวดท้องบิดเกร็ง', desc: 'Hyoscine butylbromide ผ่าน BBB น้อย จึงง่วง/สับสนน้อยกว่าชนิด hydrobromide (Scopolamine)' },
        { type: 'eye', x: 148, y: 92, title: 'ปากแห้ง · ตาพร่า · ปัสสาวะคั่ง · ใจสั่น', desc: 'ห้ามใน Narrow-angle glaucoma, BPH ที่มีปัสสาวะคั่ง, Myasthenia gravis, Paralytic ileus, Toxic megacolon!' }
      ],
      kills: ['Colicky abdominal pain (ปวดท้องบิดเกร็ง)', 'Irritable bowel syndrome (IBS)', 'Biliary / Renal colic (บรรเทาเสริม)'],
      traps: ['ห้ามในต้อหินมุมปิด, ต่อมลูกหมากโต (BPH) ปัสสาวะคั่ง, Myasthenia gravis, ลำไส้อุดตัน/Toxic megacolon'],
      pk: 'Quaternary ammonium (Butylbromide) ดูดซึมเข้าเลือดและผ่าน BBB น้อย',
      pearls: 'Ekans คลายตัวขด — บล็อก M3 ลดปวดบิดเกร็ง แต่ห้ามในต้อหินมุมปิด + BPH + MG + ลำไส้อุดตัน!',
      tagTeams: [], rivals: []
    },
    {
      id: 'gi-laxative', num: '104', name: 'PEG, Senna, Bisacodyl, Psyllium & Docusate',
      nickname: 'ปลุกลำไส้ขับถ่าย (PEG 1st-Line · Senna ทำลำไส้ดำ Melanosis Coli)',
      pkmRef: 'Pichu', pkmJa: 'ピチュー', group: 'gi_hepato', mech: 'Laxatives (Osmotic / Stimulant / Bulk / Softener)',
      evoChain: 'gi_motility', evoStage: 4, evoLabel: 'Laxatives',
      accent: '#fef08a', secondary: '#ca8a04',
      partner: 'Opioids (ใช้ Senna/PEG ป้องกันท้องผูกจากมอร์ฟีนต่อเนื่อง)',
      emblems: [
        { type: 'drop', x: 148, y: 90, title: 'PEG (1st-Line) & Psyllium (ต้องดื่มน้ำเยอะ)', desc: 'PEG = Osmotic 1st-line ท้องผูกเรื้อรัง/เตรียมส่องกล้อง · Psyllium (Bulk-forming) ต้องดื่มน้ำตามมาก ๆ กันลำไส้อุดตัน!' },
        { type: 'gut', x: 74, y: 130, title: 'Senna / Bisacodyl: Melanosis Coli', desc: 'ใช้ Senna เรื้อรังทำผนังลำไส้ใหญ่สีน้ำตาล-ดำ (Melanosis coli — ไม่อันตราย หายได้เมื่อหยุดยา) และใช้ป้องกันท้องผูกจาก Opioid' }
      ],
      kills: ['PEG: 1st-line Chronic constipation & Bowel prep', 'Senna / Bisacodyl: Opioid-induced constipation & ท้องผูกเฉียบพลัน', 'Psyllium: ท้องผูกเรื้อรังใยอาหารน้อย'],
      traps: ['ห้ามใช้ในผู้ที่สงสัยลำไส้อุดตัน (Intestinal obstruction) หรือปวดท้องเฉียบพลันไม่ทราบสาเหตุ', 'ใช้ Stimulant เกินขนาดเสี่ยงเสียน้ำและเกลือแร่ (Hypokalemia)'],
      pk: 'Osmotic (PEG/Lactulose), Stimulant (Senna/Bisacodyl), Bulk (Psyllium), Softener (Docusate)',
      pearls: 'Pichu ปลุกการขับถ่าย — PEG คือ 1st-line ท้องผูกเรื้อรัง, Senna ทำ Melanosis coli (ลำไส้ดำไม่ร้ายแรง), Psyllium ต้องดื่มน้ำมาก!',
      tagTeams: [], rivals: []
    },
    {
      id: 'gi-ors-loperamide', num: '105', name: 'Oral Rehydration Salts (ORS) & Loperamide',
      nickname: 'เกลือแร่ SGLT1 & ชะลอลำไส้ (ห้าม Loperamide ในถ่ายมีเลือด/ไข้สูง!)',
      pkmRef: 'Wooper', pkmJa: 'ウパー', group: 'gi_hepato', mech: 'SGLT1 Rehydration & Peripheral μ-Opioid Agonist',
      evoChain: 'gi_motility', evoStage: 5, evoLabel: 'Antidiarrheal',
      accent: '#7dd3fc', secondary: '#0369a1',
      partner: 'Zinc supplement (ในเด็กท้องเสียเฉียบพลันตามแนวทาง WHO)',
      emblems: [
        { type: 'drymouth', x: 74, y: 110, title: 'ORS: อาศัย SGLT1 (Na⁺ + กลูโคส)', desc: 'First-line ของอาการท้องเสียเฉียบพลันทุกราย ช่วยดึงน้ำเข้าสู่ร่างกายแม้ลำไส้กำลังหลั่งน้ำ' },
        { type: 'blood', x: 148, y: 110, title: 'Loperamide: ห้ามในถ่ายเป็นเลือด/ไข้สูง!', desc: 'ไม่ข้าม BBB ในขนาดปกติ · ห้ามให้ใน Dysentery / C. diff / ไข้สูง (เสี่ยง Toxic megacolon!) และห้ามในเด็ก < 2 ปี!' }
      ],
      kills: ['ORS: First-line รักษาและป้องกันภาวะขาดน้ำในท้องเสียเฉียบพลันทุกราย', 'Loperamide: Mild watery non-infectious diarrhea / Traveler\'s diarrhea ที่ไม่มีไข้-ไม่มีเลือด'],
      traps: ['ห้ามให้ Loperamide ใน Invasive/Bloody diarrhea (Shigella, Salmonella, EHEC, C. diff) หรือเด็กอายุ < 2 ปี!', 'Loperamide กินเกินขนาดมาก ๆ เสี่ยง QT prolongation / Torsades de pointes'],
      pk: 'ORS ใช้ SGLT1 (Na⁺-glucose cotransporter) · Loperamide ถูก P-gp ปั๊มออกจึงไม่เข้าสมองในขนาดปกติ',
      pearls: 'Wooper คู่กู้ท้องเสีย — ORS คือ 1st-line ทุกราย ส่วน Loperamide "ห้ามใช้เด็ดขาดในถ่ายเป็นเลือด/ไข้สูง/C. diff" (เสี่ยง Toxic megacolon)!',
      tagTeams: [], rivals: ['gi-loperamide-blood']
    },
    {
      id: 'gi-he-lactulose', num: '106', name: 'Lactulose & Rifaximin',
      nickname: 'กรงดักก๊าซ NH₃ กู้สมองตับวาย (เป้าถ่ายนิ่ม 2–3 ครั้ง/วัน)',
      pkmRef: 'Sableye', pkmJa: 'ヤミラミ', group: 'gi_hepato', mech: 'Ammonia-Lowering (pH Trap & Non-Absorbed Abx)',
      evoChain: 'gi_hepato_ibd', evoStage: 1, evoLabel: 'Hepatic Enceph',
      accent: '#c084fc', secondary: '#1e1b4b',
      partner: 'Lactulose + Rifaximin (สูตรมาตรฐานป้องกัน HE กำเริบซ้ำ)',
      emblems: [
        { type: 'liver', x: 74, y: 106, title: 'ดัก NH₃ → NH₄⁺ (เป้าถ่ายนิ่ม 2–3 ครั้ง/วัน)', desc: 'แบคทีเรียย่อย Lactulose เป็นกรด เปลี่ยน NH₃ เป็น NH₄⁺ ขับออก · อย่าให้เกินจนขาดน้ำ/Hypernatremia!' },
        { type: 'shield', x: 148, y: 106, title: 'Rifaximin: ฆ่าเชื้อไม่ดูดซึม (< 1%)', desc: 'เสริมคู่ Lactulose ลดแบคทีเรียสร้างแอมโมเนียในลำไส้ ป้องกัน Hepatic encephalopathy กำเริบซ้ำ' }
      ],
      kills: ['Lactulose: 1st-line รักษาและป้องกัน Hepatic encephalopathy (HE)', 'Rifaximin: เสริมคู่ Lactulose ป้องกัน HE กำเริบซ้ำ (& Traveler\'s diarrhea / IBS-D)'],
      traps: ['ให้ Lactulose เกินขนาดจนถ่ายเหลวรุนแรง → Dehydration / Hypernatremia ยิ่งทำให้ HE แย่ลง!'],
      pk: 'Titrate Lactulose ให้ถ่ายนิ่ม 2–3 ครั้ง/วัน · Rifaximin ดูดซึมเข้าเลือด < 1%',
      pearls: 'Sableye กรงดักก๊าซพิษตับ — Lactulose เปลี่ยน NH₃ → NH₄⁺ (ตั้งเป้าถ่ายนิ่ม 2–3 ครั้ง/วัน) + Rifaximin ฆ่าเชื้อไม่ดูดซึม!',
      tagTeams: ['gi-he-duo'], rivals: []
    },
    {
      id: 'gi-variceal', num: '107', name: 'Octreotide & Terlipressin',
      nickname: 'ดาบโล่บีบเส้นเลือดพอร์ทัล (Variceal Bleed & กู้ไต HRS)',
      pkmRef: 'Aegislash', pkmJa: 'ギルガルド', group: 'gi_hepato', mech: 'Splanchnic Vasoconstrictors (Somatostatin / V1)',
      evoChain: 'gi_hepato_ibd', evoStage: 2, evoLabel: 'Variceal & HRS',
      accent: '#fde047', secondary: '#334155',
      partner: 'Ceftriaxone IV + Endoscopic band ligation (Variceal) · IV Albumin (HRS)',
      emblems: [
        { type: 'blood', x: 74, y: 106, title: 'ลด Portal Pressure (Variceal Bleed & HRS)', desc: 'เริ่มฉีด IV ทันทีที่สงสัย Variceal bleed คู่ Ceftriaxone + ส่องกล้องรัดเส้นเลือด · Terlipressin (+Albumin) = 1st-line HRS-AKI!' },
        { type: 'heart', x: 148, y: 106, title: 'นิ่วถุงน้ำดี (Octreotide) · ขาดเลือด (Terlipressin)', desc: 'Octreotide ลดบีบตัวถุงน้ำดีเกิด Gallstones/น้ำตาลแกว่ง · Terlipressin ระวัง MI/นิ้วม่วง/Na⁺ ต่ำ/หายใจล้มเหลวใน ACLF!' }
      ],
      kills: ['Acute esophageal/gastric variceal bleeding (ให้ทันที 2–5 วัน)', 'Terlipressin + Albumin: 1st-line Hepatorenal syndrome (HRS-AKI)', 'Octreotide: Carcinoid, VIPoma, Acromegaly'],
      traps: ['ห้าม/ระวัง Terlipressin ในผู้ป่วย CAD, PVD รุนแรง หรือ SpO₂ < 90% ใน ACLF grade 3'],
      pk: 'Octreotide (Somatostatin analog) · Terlipressin (V1 receptor agonist)',
      pearls: 'Aegislash บีบเส้นเลือดพอร์ทัล — จำคู่ Variceal bleed: Octreotide/Terlipressin + Ceftriaxone IV + EBL และ Terlipressin + Albumin กู้ไต HRS!',
      tagTeams: ['gi-variceal-team'], rivals: []
    },
    {
      id: 'gi-bile', num: '108', name: 'Ursodeoxycholic Acid (UDCA) & Cholestyramine',
      nickname: 'แกะฟองน้ำท่อน้ำดี (UDCA รักษา PBC · Cholestyramine ดัก Vit A-D-E-K & ยา)',
      pkmRef: 'Wooloo', pkmJa: 'ウールー', group: 'gi_hepato', mech: 'Hydrophilic Bile Acid & Bile Acid Sequestrant',
      evoChain: 'gi_hepato_ibd', evoStage: 3, evoLabel: 'Cholestasis / Bile',
      accent: '#fef3c7', secondary: '#78350f',
      partner: 'วิตามินละลายไขมัน (A, D, E, K) เมื่อใช้ Cholestyramine ระยะยาว',
      emblems: [
        { type: 'liver', x: 74, y: 110, title: 'UDCA: 1st-Line PBC / ICP & ละลายนิ่ว', desc: 'น้ำดีชอบน้ำแทนที่น้ำดีพิษ ปกป้องเซลล์ท่อน้ำดีใน PBC/ตั้งครรภ์ (ICP) และละลายนิ่วคอเลสเตอรอลขนาดเล็ก' },
        { type: 'nomilk', x: 148, y: 110, title: 'Cholestyramine: ดัก Vit A-D-E-K & ยาอื่น!', desc: 'ฟองน้ำจับน้ำดีลดอาการคัน/ล้างยา Leflunomide แต่ดักวิตามิน A-D-E-K, Warfarin, Levothyroxine, Digoxin (เว้น ≥1 ชม. ก่อน หรือ 4–6 ชม. หลัง!)' }
      ],
      kills: ['UDCA: Primary biliary cholangitis (PBC 1st-line), Intrahepatic cholestasis of pregnancy (ICP), นิ่วคอเลสเตอรอล', 'Cholestyramine: Cholestatic pruritus, Bile acid diarrhea, ล้างยา Leflunomide'],
      traps: ['กิน Cholestyramine พร้อม Warfarin, Levothyroxine, Digoxin, Thiazides หรือ UDCA เอง!'],
      pk: 'Cholestyramine ไม่ดูดซึมเข้าเลือด จึงเกิด Drug interaction ในลำไส้สูงมาก (ต้องแยกเวลา ≥1 ชม. ก่อน / 4–6 ชม. หลัง)',
      pearls: 'Wooloo ขนฟองน้ำ — UDCA ปกป้องตับ PBC/ละลายนิ่ว · Cholestyramine ลดคัน/ล้าง LEF แต่ดัก Vit A-D-E-K & Warfarin/T4/Digoxin!',
      tagTeams: [], rivals: ['gi-cholest-bind']
    },
    {
      id: 'gi-ibd', num: '109', name: 'Mesalamine (5-ASA) & Oral Budesonide',
      nickname: 'ไก่ไฟดับลำไส้ใหญ่ IBD (Mesalamine เช็คไต · Budesonide ตับกรอง 90%)',
      pkmRef: 'Torchic', pkmJa: 'アチャモ', group: 'gi_hepato', mech: 'Aminosalicylate & High First-Pass Steroid',
      evoChain: 'gi_hepato_ibd', evoStage: 4, evoLabel: 'IBD Therapy',
      accent: '#fde047', secondary: '#991b1b',
      partner: 'Topical 5-ASA (Suppository/Enema) + Oral 5-ASA ใน Ulcerative Colitis',
      emblems: [
        { type: 'kidney', x: 74, y: 126, title: 'Mesalamine (5-ASA): 1st-Line UC & เช็คไต', desc: 'ไม่มีหมู่ Sulfapyridine เหมือน Sulfasalazine จึงทนดีกว่า · ต้องติดตาม Creatinine/UA กัน Interstitial nephritis!' },
        { type: 'liver', x: 148, y: 92, title: 'Budesonide: High First-Pass Metabolism 90%', desc: 'คุม Ileocecal Crohn โดยตับกรองทิ้ง ~90% ลดพิษ Steroid ทั่วร่างกาย (ระวัง Strong CYP3A4 inh ทำ Cushing!)' }
      ],
      kills: ['Mesalamine (PO/Enema/Supp): 1st-line ทั้ง Induction & Maintenance ใน Mild-moderate Ulcerative Colitis (UC)', 'Oral Budesonide: Mild-moderate Ileocecal Crohn disease & Microscopic colitis'],
      traps: ['ผู้แพ้ Salicylate รุนแรง · ลืมตรวจค่าไตในผู้ใช้ 5-ASA ระยะยาว', 'Strong CYP3A4 inhibitors คู่ Budesonide ทำให้ตับกรองไม่ได้จนเกิด Cushingoid!'],
      pk: 'Mesalamine ออกฤทธิ์เฉพาะที่เยื่อบุลำไส้ · Budesonide ถูก CYP3A4 ในตับทำลาย ~90% ในด่านแรก',
      pearls: 'Torchic ดับไฟ IBD — แยก 2 ตัวหลัก: Mesalamine = 1st-line UC (ไม่มี Sulfa แต่เช็คไต!) · Oral Budesonide = Crohn แบบตับกรอง 90%!',
      tagTeams: [], rivals: []
    }
  ];

  const GI_BOSSES = [
    {
      id: 'b-gi-ulcer-bleed', name: 'Upper GI Bleed & H. pylori Vortex', bug: 'PUD · H. pylori · CINV / Dysentery',
      villain: 'Acid Hydra', accent: '#38bdf8',
      scenario: 'ผู้ป่วยกิน Clopidogrel ร่วมกับปวดแผลกระเพาะติดเชื้อ H. pylori + อีกเคสมีไข้สูงถ่ายเป็นมูกเลือด! จะเลือก PPI ตัวไหน สูตรฆ่าเชื้ออะไร และห้ามให้ยาหยุดถ่ายตัวใด?!',
      counters: ['gi-ppi', 'gi-mucosal', 'gi-ors-loperamide'],
      counterLabel: 'คู่ Clopidogrel = Pantoprazole · H. pylori = Bismuth Quadruple · ถ่ายมีเลือด = ให้ ORS เท่านั้น (ห้าม Loperamide!)',
      trapIds: ['gi-misoprostol'],
      trapReason: 'กับดักข้อสอบ GI: ห้าม Omeprazole คู่ Clopidogrel (CYP2C19) · ห้าม Loperamide ในถ่ายมีเลือด/ไข้สูง (Toxic megacolon) · ห้าม Misoprostol ในหญิงตั้งครรภ์!'
    },
    {
      id: 'b-cirrhosis-portal', name: 'Decompensated Cirrhosis Crisis', bug: 'Variceal Bleed · Hepatic Encephalopathy · HRS',
      villain: 'Portal Phantom', accent: '#c084fc',
      scenario: 'ผู้ป่วยตับแข็งอาเจียนเป็นเลือด (Variceal bleed) ร่วมกับซึมสับสนจากแอมโมเนียคั่ง (HE) และค่าไตพุ่ง (HRS) — ต้องใช้ทีมยาชุดไหนกู้ชีวิต?!',
      counters: ['gi-variceal', 'gi-he-lactulose', 'gi-bile'],
      counterLabel: 'Variceal = Octreotide/Terlipressin + Ceftriaxone + EBL · HE = Lactulose (2–3 ครั้ง/วัน) + Rifaximin · HRS = Terlipressin + Albumin!',
      trapIds: ['gi-antispasmodic'],
      trapReason: 'อย่าให้ Lactulose เกินขนาดจนขาดน้ำ/Na⁺ สูง (HE ยิ่งแย่!) และระวัง Terlipressin ในคนไข้ขาดเลือด (CAD/PVD) หรือออกซิเจนต่ำ!'
    }
  ];

  const GI_TAG_TEAMS = [
    {
      id: 'gi-hpylori-quad',
      title: 'สูตรฆ่าเชื้อ H. pylori (Bismuth Quadruple)',
      drugs: ['gi-ppi', 'gi-mucosal'],
      drugNames: 'PPI + Bismuth Subsalicylate + Tetracycline + Metronidazole',
      bossId: 'b-gi-ulcer-bleed',
      why: 'สูตรมาตรฐานฆ่า H. pylori (แจ้งคนไข้เรื่องลิ้นดำ-อึดำจาก Bismuth และห้ามกินแอลกอฮอล์คู่ Metronidazole)'
    },
    {
      id: 'gi-cinv-duo',
      title: 'สูตรกันอาเจียนจากเคมีบำบัด (CINV)',
      drugs: ['gi-ondansetron', 'gi-prokinetic'],
      drugNames: 'Ondansetron (5-HT3 Block) + Dexamethasone (+/- Aprepitant)',
      bossId: 'b-gi-ulcer-bleed',
      why: 'Ondansetron บล็อก 5-HT3 ที่ CTZ/Vagus โดยไม่เกิด EPS (ระวัง QT ยืด) เสริมกับ Dexamethasone ได้ผลดีเยี่ยม'
    },
    {
      id: 'gi-he-duo',
      title: 'สูตรกู้สมองจากตับวาย (Hepatic Encephalopathy)',
      drugs: ['gi-he-lactulose', 'gi-bile'],
      drugNames: 'Lactulose (เป้าถ่ายนิ่ม 2–3 ครั้ง/วัน) + Rifaximin',
      bossId: 'b-cirrhosis-portal',
      why: 'Lactulose ดัก NH₃ เป็น NH₄⁺ ส่วน Rifaximin ฆ่าเชื้อสร้างแอมโมเนียในลำไส้แบบไม่ดูดซึม ป้องกัน HE กำเริบซ้ำ'
    },
    {
      id: 'gi-variceal-team',
      title: 'กู้ชีพเลือดออกหลอดอาหาร Variceal & ไต HRS',
      drugs: ['gi-variceal', 'gi-he-lactulose'],
      drugNames: 'Octreotide / Terlipressin + Ceftriaxone IV + EBL (+ Albumin ใน HRS)',
      bossId: 'b-cirrhosis-portal',
      why: 'ลดความดันพอร์ทัลทันที + Ceftriaxone ป้องกันการติดเชื้อ/SBP + ส่องกล้องรัดเส้นเลือด (และ Terlipressin+Albumin เป็น 1st-line HRS)'
    }
  ];

  const GI_RIVALS = [
    {
      id: 'gi-ome-clopidogrel',
      drugId: 'gi-ppi',
      leftLabel: 'Omeprazole / Esomeprazole',
      rightLabel: 'Clopidogrel (Antiplatelet)',
      type: 'CYP2C19 Bioactivation Block',
      danger: 'ฤทธิ์ต้านเกล็ดเลือดลดลง (เสี่ยง Stent Thrombosis)!',
      why: 'Omeprazole/Esomeprazole ยับยั้ง CYP2C19 ทำให้ Clopidogrel ไม่เปลี่ยนเป็น active form — ให้เปลี่ยน PPI เป็น Pantoprazole!'
    },
    {
      id: 'gi-cimetidine-cyp',
      drugId: 'gi-h2',
      leftLabel: 'Cimetidine (H2 Blocker)',
      rightLabel: 'Warfarin / Phenytoin / Theophylline',
      type: 'Potent CYP450 Inhibition',
      danger: 'ระดับยาคู่กรณีพุ่ง + เต้านมโต/สับสน!',
      why: 'Cimetidine ยับยั้ง CYP หลายตัวและมีฤทธิ์ Anti-androgenic (เปลี่ยนเป็น Famotidine แทนเพื่อความปลอดภัย)'
    },
    {
      id: 'gi-antacid-chel',
      drugId: 'gi-antacid',
      leftLabel: 'Antacids (Al / Mg / Ca)',
      rightLabel: 'FQ / Tetracyclines / Iron / Levothyroxine',
      type: 'Chelation & pH Interference',
      danger: 'ยาไม่ดูดซึมทั้งสองฝั่ง!',
      why: 'แร่ธาตุ 2+/3+ จับกับยาฆ่าเชื้อ เหล็ก และไทรอยด์ ต้องเว้นระยะห่าง ≥2–4 ชม.'
    },
    {
      id: 'gi-sucralfate-acid',
      drugId: 'gi-mucosal',
      leftLabel: 'Sucralfate (ต้องพึ่งกรด)',
      rightLabel: 'Antacids / PPIs (กินพร้อมกัน) · Bismuth ในเด็กติดไวรัส',
      type: 'Activation Block & Reye Trap',
      danger: 'Sucralfate ไม่เคลือบแผล / เสี่ยง Reye Syndrome!',
      why: 'Sucralfate ต้องอาศัยสภาวะกรดในการสร้างเจลเคลือบ (เว้นจากยาลดกรด ≥2 ชม.) · Bismuth มี Salicylate เสี่ยง Reye ในเด็ก'
    },
    {
      id: 'gi-miso-preg',
      drugId: 'gi-misoprostol',
      leftLabel: 'Misoprostol (PGE1 Analog)',
      rightLabel: 'หญิงตั้งครรภ์ (ข้อบ่งชี้โรคกระเพาะ)',
      type: 'Teratogen / Abortifacient',
      danger: 'กระตุ้นมดลูกบีบตัว / แท้งบุตร!',
      why: 'ห้ามใช้ Misoprostol ป้องกันแผล NSAIDs ในหญิงตั้งครรภ์เด็ดขาด (ใช้ PPI แทน!)'
    },
    {
      id: 'gi-prok-obstruct',
      drugId: 'gi-prokinetic',
      leftLabel: 'Metoclopramide / Domperidone',
      rightLabel: 'ลำไส้อุดตัน / ทะลุ · Parkinson (Metoclopramide)',
      type: 'Mechanical & Extrapyramidal Trap',
      danger: 'ลำไส้ทะลุ / อาการพาร์กินสันกำเริบหนัก!',
      why: 'ห้ามใช้ยาเร่งการบีบตัวเมื่อสงสัยลำไส้อุดตัน และ Metoclopramide ข้ามสมองบล็อก D2 จนพาร์กินสันแย่ลง (Domperidone ระวัง QT/CYP3A4)'
    },
    {
      id: 'gi-loperamide-blood',
      drugId: 'gi-ors-loperamide',
      leftLabel: 'Loperamide (Antimotility)',
      rightLabel: 'ท้องเสียมีเลือดปน / ไข้สูง / C. diff · เด็ก < 2 ปี',
      type: 'Invasive Diarrhea Contraindication',
      danger: 'Toxic Megacolon / กักเชื้อและพิษไว้ในลำไส้!',
      why: 'การหยุดลำไส้ในภาวะติดเชื้อรุกราน (Shigella, Salmonella, EHEC, C. diff) ทำให้เชื้อและ toxin ค้างจนเกิด Toxic megacolon!'
    },
    {
      id: 'gi-cholest-bind',
      drugId: 'gi-bile',
      leftLabel: 'Cholestyramine (Bile Sequestrant)',
      rightLabel: 'Warfarin / Levothyroxine / Digoxin / Vit A-D-E-K',
      type: 'Intestinal Sequestration',
      danger: 'ดักจับยาและวิตามินละลายไขมันจนขาด!',
      why: 'Cholestyramine จับยาและวิตามิน A-D-E-K ในลำไส้ ต้องกินยาอื่นห่าง ≥1 ชม. ก่อน หรือ 4–6 ชม. หลัง!'
    }
  ];

  const GI_EVO_CHAINS = [
    {
      id: 'gi_acid',
      title: 'สายลดกรด & เคลือบแผลกระเพาะ (Acid & Mucosal)',
      desc: 'PPIs → H2 Blockers → Antacids → Sucralfate/Bismuth → Misoprostol',
      moa: 'ยับยั้งการหลั่งกรดถาวรที่ H⁺/K⁺-ATPase (PPI) หรือผันกลับที่ H2 (Famotidine/Cimetidine), สะเทินกรดตรง (Antacids) และเสริมเกราะเยื่อบุกระเพาะ (Sucralfate, Bismuth, PGE1)',
      keyPoints: [
        'PPI: กินก่อนอาหารเช้า 30–60 นาที · คู่ Clopidogrel เลือก Pantoprazole · ระยะยาวระวัง C. diff, กระดูกบาง, Mg²⁺/B12 ต่ำ',
        'H2 Blockers: ปรับตามไต & มี Tachyphylaxis · Cimetidine ยับยั้ง CYP แรง + เต้านมโต + สับสน',
        'Antacids: Al ท้องผูก / Mg ท้องเสีย / Ca Milk-alkali + เว้นห่าง FQ/Tetra/Iron/T4 ≥2–4 ชม.',
        'Sucralfate ต้องพึ่งกรด · Bismuth ทำลิ้นดำ-อึดำ & ระวัง Reye ในเด็ก · Misoprostol ห้ามหญิงตั้งครรภ์เด็ดขาด!'
      ],
      members: ['gi-ppi', 'gi-h2', 'gi-antacid', 'gi-mucosal', 'gi-misoprostol']
    },
    {
      id: 'gi_motility',
      title: 'สายอาเจียน เกร็ง & การขับถ่าย (Motility, ORS, Laxatives)',
      desc: 'Ondansetron → Prokinetics (D2) → Antispasmodics (M3) → Laxatives → ORS & Loperamide',
      moa: 'ปรับการบีบตัวและสมดุลน้ำ-เกลือแร่ของทางเดินอาหารผ่าน 5-HT3 (CTZ), D2 (Prokinetics), M3 (Antispasmodics), Osmotic/Stimulant laxatives และ SGLT1/Peripheral μ-opioid',
      keyPoints: [
        'Ondansetron: ไม่เกิด EPS แต่ระวัง QT prolongation · ห้ามคู่ Apomorphine',
        'Metoclopramide ข้าม BBB (EPS / ห้าม Parkinson) vs Domperidone ไม่ข้าม BBB (QT ยืด · ห้ามคู่ CYP3A4 inh)',
        'Hyoscine: ปากแห้ง ตาพร่า ฉี่คั่ง (ห้ามต้อหินมุมปิด/BPH/MG/ลำไส้อุดตัน)',
        'PEG = 1st-line ท้องผูกเรื้อรัง (Senna ทำ Melanosis coli) · ORS = 1st-line ท้องเสียทุกราย · Loperamide ห้ามในถ่ายมีเลือด/ไข้สูง/C. diff!'
      ],
      members: ['gi-ondansetron', 'gi-prokinetic', 'gi-antispasmodic', 'gi-laxative', 'gi-ors-loperamide']
    },
    {
      id: 'gi_hepato_ibd',
      title: 'สายตับ ท่อน้ำดี & ลำไส้อักเสบ (Hepato-Biliary & IBD)',
      desc: 'Lactulose & Rifaximin → Octreotide & Terlipressin → UDCA & Cholestyramine → 5-ASA & Budesonide',
      moa: 'ลดแอมโมเนียใน HE (pH trap + ฆ่าเชื้อไม่ดูดซึม), ลด Portal hypertension (V1/Somatostatin), ปกป้องท่อน้ำดี/ดักกรดน้ำดี และต้านอักเสบเฉพาะที่เยื่อบุลำไส้ (5-ASA/First-pass Budesonide)',
      keyPoints: [
        'HE: Lactulose ปรับให้ถ่ายนิ่ม 2–3 ครั้ง/วัน (ระวังขาดน้ำ/Na⁺ สูง) + Rifaximin',
        'Variceal bleed: Octreotide/Terlipressin + Ceftriaxone IV + EBL · HRS-AKI = Terlipressin + IV Albumin!',
        'UDCA = 1st-line PBC/ICP & ละลายนิ่ว · Cholestyramine ลดคัน/ล้าง LEF แต่ดัก Vit A-D-E-K และยาอื่น!',
        'IBD: Mesalamine = 1st-line UC (ไม่มี Sulfa แต่เช็คค่าไต) · Oral Budesonide = Crohn แบบตับกรอง 90%'
      ],
      members: ['gi-he-lactulose', 'gi-variceal', 'gi-bile', 'gi-ibd']
    }
  ];

  D.PHARMAMONS.push(...GI_CARDS);
  D.BOSSES.push(...GI_BOSSES);
  D.TAG_TEAMS.push(...GI_TAG_TEAMS);
  D.RIVALS.push(...GI_RIVALS);
  D.EVO_CHAINS.push(...GI_EVO_CHAINS);

  GI_CARDS.forEach(p => { D.byId[p.id] = p; });
  GI_BOSSES.forEach(b => { D.bossById[b.id] = b; });

  const allGrp = D.DRUG_GROUPS.find(g => g.id === 'all');
  if (allGrp) allGrp.label = `ทั้งหมด (${D.PHARMAMONS.length})`;
})();
