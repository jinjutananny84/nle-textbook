/* Antibiotie — Phase 3: Bug Battle, Culture Follow-up 30s Drill & Blind-Spot Puzzle
 * Syncs EXP, Stewardship Avg, drugMastery (→ Pokedrug) & battleMistakes via ANTIBIOTIE_DATA.saveState()
 */
(function () {
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normKey(arr) {
    return (arr || []).slice().sort().join('+');
  }

  /* ===================== 1. BUG BATTLE ENCOUNTERS ===================== */
  const ENCOUNTERS = [
    {
      id: 'enc_gas',
      title: 'Strep Pharyngitis (GAS)',
      tag: 'OPD · Narrow',
      bugs: ['strep'],
      bugLabels: ['S. pyogenes (GAS)'],
      shield: null,
      prompt: 'เจ็บคอ ไข้สูง Centor 4 — ยิงเชื้อให้ตรงจุดที่สุดโดยไม่ Over-broad!',
      allowCombo: false,
      hand: ['amoxicillin', 'pen_v', 'amox_clav', 'ceftriaxone', 'azithromycin', 'ciprofloxacin'],
      optimal: [['amoxicillin'], ['pen_v']],
      overbroad: ['amox_clav', 'ceftriaxone', 'meropenem', 'pip_tazo'],
      betterHint: 'Amoxicillin หรือ Pen V (GAS ยังไว Penicillin 100% — ไม่ต้องใช้ Amox/Clav หรือ Ceftriaxone)',
      missReasons: {
        ciprofloxacin: 'Ciprofloxacin แทบไม่ครอบ Strep! (เน้น G−)',
        azithromycin: 'GAS/Strep ในไทยดื้อ Macrolide สูง — ไม่ใช่ตัวเลือกแรกถ้าไม่แพ้ Penicillin'
      },
      masteryDrugs: ['amoxicillin'],
      src: 'A1'
    },
    {
      id: 'enc_mssa',
      title: 'Non-Purulent Cellulitis (MSSA)',
      tag: 'Ward · Narrow',
      bugs: ['mssa'],
      bugLabels: ['S. aureus (MSSA)'],
      shield: { icon: '🧪', text: 'Penicillinase' },
      prompt: 'ขาบวมแดงร้อน ไม่มีหนอง สงสัย MSSA — ระวังเอนไซม์ Penicillinase และอย่า Over-broad!',
      allowCombo: false,
      hand: ['cloxacillin', 'cefazolin', 'amoxicillin', 'vancomycin', 'meropenem', 'ceftazidime'],
      optimal: [['cloxacillin'], ['cefazolin']],
      overbroad: ['vancomycin', 'meropenem', 'pip_tazo', 'linezolid'],
      betterHint: 'Cloxacillin หรือ Cefazolin (ฆ่า MSSA ดีกว่า Vancomycin และไม่สิ้นเปลือง Carbapenem!)',
      missReasons: {
        amoxicillin: 'โดนเอนไซม์ Penicillinase ของ MSSA ตัดพัง! ต้องใช้ Cloxacillin/Cefazolin',
        ceftazidime: 'Ceftazidime เน้น Pseudomonas/G− แต่ครอบ Gram+ (MSSA) อ่อนมาก!'
      },
      masteryDrugs: ['cloxacillin', 'cefazolin'],
      src: 'A4'
    },
    {
      id: 'enc_mrsa',
      title: 'HA-MRSA Bacteremia',
      tag: 'Shield · PBP2a',
      bugs: ['mrsa'],
      bugLabels: ['MRSA (mecA+)'],
      shield: { icon: '🛡️', text: 'โล่ PBP2a', kind: 'pbp2a' },
      prompt: 'ผลเพาะเชื้อขึ้น MRSA ติดสาย C-line — ยิงให้ทะลุโล่ PBP2a!',
      allowCombo: false,
      hand: ['vancomycin', 'linezolid', 'cloxacillin', 'ceftriaxone', 'meropenem', 'pip_tazo'],
      optimal: [['vancomycin'], ['linezolid']],
      overbroad: [],
      betterHint: 'Vancomycin IV (ตัวหลัก HA-MRSA) หรือ Linezolid',
      missReasons: {
        cloxacillin: 'สะท้อนโล่ PBP2a! MRSA เปลี่ยน PBP ทำให้ดื้อ β-lactam เกือบทุกตัว',
        ceftriaxone: 'สะท้อนโล่ PBP2a! 3rd gen Ceph ไม่ครอบ MRSA',
        meropenem: 'สะท้อนโล่ PBP2a! แม้แต่ Carbapenem ก็ฆ่า MRSA ไม่ได้!',
        pip_tazo: 'สะท้อนโล่ PBP2a! Pip/Tazo ไม่ครอบ MRSA'
      },
      masteryDrugs: ['vancomycin'],
      src: 'A4'
    },
    {
      id: 'enc_esbl',
      title: 'ESBL E. coli Pyelonephritis',
      tag: 'Shield · ESBL',
      bugs: ['esbl'],
      bugLabels: ['E. coli (ESBL+)'],
      shield: { icon: '✂️', text: 'กรรไกร ESBL', kind: 'esbl' },
      prompt: 'กรวยไตอักเสบดื้อยาสร้างเอนไซม์ ESBL — เลือกยาที่ทนกรรไกร ESBL ได้!',
      allowCombo: false,
      hand: ['ertapenem', 'meropenem', 'ceftriaxone', 'cefepime', 'amox_clav', 'vancomycin'],
      optimal: [['ertapenem'], ['meropenem']],
      overbroad: [],
      betterHint: 'Ertapenem (วันละครั้งสำหรับ ESBL UTI ไม่มี Pseudomonas) หรือ Meropenem (ถ้ามี Sepsis)',
      missReasons: {
        ceftriaxone: 'โดนกรรไกร ESBL ตัดขาด! ESBL ทำลาย 3rd gen Cephalosporin',
        cefepime: 'โดนกรรไกร ESBL ตัด! ไม่แนะนำ Cefepime ใน ESBL invasive infection',
        amox_clav: 'ESBL ดื้อต่อ β-lactam/BLI ในภาวะติดเชื้อรุนแรงอย่าง Pyelonephritis',
        vancomycin: 'Vancomycin ครอบเฉพาะ Gram+ เท่านั้น ไม่ฆ่า Gram−!'
      },
      masteryDrugs: ['ertapenem', 'meropenem'],
      src: 'A2'
    },
    {
      id: 'enc_pseudo',
      title: 'Pseudomonas aeruginosa VAP',
      tag: 'Shield · Efflux',
      bugs: ['pseudo'],
      bugLabels: ['P. aeruginosa'],
      shield: { icon: '⚙️', text: 'Efflux Pump', kind: 'efflux' },
      prompt: 'ปอดอักเสบติดเครื่องช่วยหายใจจาก Pseudomonas — ต้องใช้ Anti-Pseudomonal!',
      allowCombo: false,
      hand: ['pip_tazo', 'cefepime', 'ceftazidime', 'ceftriaxone', 'ertapenem', 'amp_sul'],
      optimal: [['pip_tazo'], ['cefepime'], ['ceftazidime']],
      overbroad: [],
      betterHint: 'Pip/Tazo, Cefepime หรือ Ceftazidime (Anti-Pseudomonal β-lactam)',
      missReasons: {
        ceftriaxone: 'ถูกปั๊ม Efflux ขับออก! Ceftriaxone ไม่ครอบ Pseudomonas (ต้อง Ceftazidime/Cefepime)',
        ertapenem: 'กับดักยอดฮิต! Ertapenem เป็น Carbapenem ตัวเดียวที่ไม่ครอบ Pseudomonas!',
        amp_sul: 'Amp/Sul ครอบ Acinetobacter แต่ไม่ครอบ Pseudomonas!'
      },
      masteryDrugs: ['pip_tazo', 'cefepime'],
      src: 'A6'
    },
    {
      id: 'enc_mycoplasma',
      title: 'Walking Pneumonia (Mycoplasma)',
      tag: 'Ghost · Atypical',
      bugs: ['atypical'],
      bugLabels: ['M. pneumoniae'],
      shield: { icon: '👻', text: 'ไร้ผนังเซลล์', kind: 'ghost' },
      prompt: 'วัยรุ่นไอแห้งเรื้อรัง CXR interstitial — ระวัง! เชื้อนี้ไม่มี Cell Wall!',
      allowCombo: false,
      hand: ['doxycycline', 'azithromycin', 'levofloxacin', 'amoxicillin', 'ceftriaxone', 'vancomycin'],
      optimal: [['doxycycline'], ['azithromycin']],
      overbroad: ['levofloxacin'],
      betterHint: 'Doxycycline (ดีมากในไทยที่ MRMP สูง) หรือ Azithromycin (Levofloxacin เก็บไว้สำรอง)',
      missReasons: {
        amoxicillin: 'ทะลุตัวผีไปเฉยเลย! Mycoplasma ไม่มี Cell Wall → β-lactam ใช้ไม่ได้ผล',
        ceftriaxone: 'ทะลุตัวผีไปเฉยเลย! Cephalosporin ออกฤทธิ์ที่ผนังเซลล์ซึ่ง Mycoplasma ไม่มี',
        vancomycin: 'ทะลุตัวผี! Vancomycin ยับยั้งผนังเซลล์จึงฆ่า Mycoplasma ไม่ได้'
      },
      masteryDrugs: ['doxycycline', 'azithromycin'],
      src: 'A1'
    },
    {
      id: 'enc_animal_bite',
      title: 'Animal Bite Pack (แมว/หมากัด)',
      tag: 'Pack · Polymicrobial',
      bugs: ['mssa', 'anaerobe'],
      bugLabels: ['Pasteurella + Staph', 'Oral Anaerobes'],
      shield: null,
      prompt: 'แผลแมวกัดมือ มีทั้ง Pasteurella + Staph + Anaerobe — ยิงให้ครบแบบไม่ Over-broad!',
      allowCombo: true,
      hand: ['amox_clav', 'ceftriaxone', 'metronidazole', 'cloxacillin', 'cephalexin', 'meropenem'],
      optimal: [['amox_clav'], ['ceftriaxone', 'metronidazole']],
      overbroad: ['meropenem'],
      betterHint: 'Amox/Clav ตัวเดียวจบ! ครอบครบทั้ง Pasteurella + MSSA + Strep + Anaerobe',
      missReasons: {
        cloxacillin: 'หลุด Pasteurella และ Anaerobe! แผลสัตว์กัดห้ามใช้ Cloxacillin/Cephalexin เดี่ยว',
        cephalexin: 'หลุด Pasteurella และ Anaerobe! (กับดักข้อสอบ A4)',
        metronidazole: 'Metronidazole ได้แค่ Anaerobe แต่ไม่ครอบ Staph/Pasteurella!',
        ceftriaxone: 'Ceftriaxone ได้ GNR/Pasteurella แต่ขาด Anaerobe (ต้องคู่ Metronidazole หรือใช้ Amox/Clav)'
      },
      masteryDrugs: ['amox_clav'],
      src: 'A4'
    },
    {
      id: 'enc_cap_ipd',
      title: 'CAP ผู้ใหญ่ Admit (Combo Pack)',
      tag: 'Combo · 2 ตัว',
      bugs: ['strep', 'atypical'],
      bugLabels: ['S. pneumoniae', 'Atypical'],
      shield: { icon: '👻', text: 'มี Atypical ร่วม', kind: 'ghost' },
      prompt: 'CAP Admit ต้องคลุมทั้ง Typical (S. pneumoniae) และ Atypical — เลือก Combo 2 ตัว หรือตัวเดียวจบ!',
      allowCombo: true,
      hand: ['ceftriaxone', 'azithromycin', 'doxycycline', 'levofloxacin', 'meropenem', 'vancomycin'],
      optimal: [['ceftriaxone', 'azithromycin'], ['ceftriaxone', 'doxycycline'], ['levofloxacin']],
      overbroad: ['meropenem'],
      betterHint: 'Ceftriaxone + Azithromycin (หรือ Doxycycline) หรือ Levofloxacin เดี่ยว',
      missReasons: {
        ceftriaxone: 'ฆ่า S. pneumoniae ได้ แต่ยิงทะลุ Atypical! ต้องจับคู่ Azithromycin หรือ Doxycycline',
        azithromycin: 'ในไทย S. pneumoniae ดื้อ Macrolide สูง (~47%) จึงไม่ใช้เดี่ยวใน CAP Admit',
        vancomycin: 'ไม่ครอบ Atypical และเกินความจำเป็นใน CA-CAP ทั่วไป'
      },
      masteryDrugs: ['ceftriaxone', 'azithromycin'],
      src: 'A1'
    },
    {
      id: 'enc_liver_abscess',
      title: 'Liver Abscess (GNR + Anaerobe)',
      tag: 'Combo · 2 ตัว',
      bugs: ['gnr', 'anaerobe'],
      bugLabels: ['K. pneumoniae / GNR', 'Bacteroides / Anaerobe'],
      shield: null,
      prompt: 'ฝีในตับ ต้องคลุมทั้ง Enteric GNR และ Anaerobe ใต้กระบังลม — จัด Combo ให้แม่น!',
      allowCombo: true,
      hand: ['ceftriaxone', 'metronidazole', 'pip_tazo', 'meropenem', 'clindamycin', 'vancomycin'],
      optimal: [['ceftriaxone', 'metronidazole']],
      overbroad: ['meropenem', 'pip_tazo'],
      betterHint: 'Ceftriaxone + Metronidazole (ครอบครบ GNR + Anaerobe + E. histolytica โดยไม่เปลือง Carbapenem!)',
      missReasons: {
        ceftriaxone: 'Ceftriaxone ไม่ครอบ Anaerobe ใต้กระบังลม! ต้องจับคู่ Metronidazole',
        metronidazole: 'Metronidazole ไม่ครอบ GNR (E. coli / K. pneumoniae)!',
        clindamycin: 'Clindamycin ไม่ครอบ GNR และ B. fragilis ดื้อ Clinda เพิ่มขึ้น',
        vancomycin: 'ไม่ครอบทั้ง GNR และ Anaerobe!'
      },
      masteryDrugs: ['ceftriaxone', 'metronidazole'],
      src: 'A3'
    },
    {
      id: 'enc_neonatal',
      title: 'Neonatal Meningitis (Listeria!)',
      tag: 'Combo · 2 ตัว',
      bugs: ['listeria', 'gnr'],
      bugLabels: ['L. monocytogenes', 'E. coli / GBS'],
      shield: { icon: '🧱', text: 'ดื้อ Ceph โดยธรรมชาติ' },
      prompt: 'ทารกแรกเกิด 10 วัน ไข้ ซึม — ระวัง Listeria ที่ Cephalosporin ทุกตัวฆ่าไม่ได้!',
      allowCombo: true,
      hand: ['ampicillin', 'gentamicin', 'cefotaxime', 'ceftriaxone', 'vancomycin', 'meropenem'],
      optimal: [['ampicillin', 'gentamicin'], ['ampicillin', 'cefotaxime']],
      overbroad: ['meropenem'],
      betterHint: 'Ampicillin + Gentamicin (หรือ Ampicillin + Cefotaxime) — ห้ามใช้ Ceftriaxone ในทารกแรกเกิด!',
      missReasons: {
        ceftriaxone: 'กับดักสองชั้น! 1) ไม่ครอบ Listeria 2) แย่งจับ Bilirubin เสี่ยง Kernicterus ในทารก <1 เดือน!',
        cefotaxime: 'Cefotaxime ได้ E. coli แต่หลุด Listeria! ต้องจับคู่ Ampicillin เสมอ',
        ampicillin: 'Ampicillin ได้ Listeria/GBS แต่ต้องจับคู่ Gentamicin หรือ Cefotaxime เพื่อคลุม E. coli'
      },
      masteryDrugs: ['ampicillin', 'gentamicin'],
      src: 'A1'
    },
    {
      id: 'enc_entero_uti',
      title: 'Enterococcal Cystitis',
      tag: 'Trap · Ceph Gap',
      bugs: ['entero'],
      bugLabels: ['E. faecalis'],
      shield: { icon: '🚫', text: 'ดื้อ Ceph ทุก Gen' },
      prompt: 'ผลเพาะเชื้อปัสสาวะขึ้น E. faecalis — ระวัง! Cephalosporin ทุก Gen ฆ่าไม่ได้!',
      allowCombo: false,
      hand: ['amoxicillin', 'nitrofurantoin', 'ceftriaxone', 'cefazolin', 'vancomycin', 'meropenem'],
      optimal: [['amoxicillin'], ['nitrofurantoin']],
      overbroad: ['vancomycin', 'meropenem'],
      betterHint: 'Amoxicillin หรือ Nitrofurantoin (E. faecalis ยังไว Ampicillin/Amox และ Nitrofurantoin ดีมาก)',
      missReasons: {
        ceftriaxone: 'Cephalosporin ทุก Gen (1–4) ไม่ครอบ Enterococci โดยธรรมชาติ!',
        cefazolin: 'Cephalosporin ทุก Gen ไม่ครอบ Enterococci!'
      },
      masteryDrugs: ['amoxicillin', 'nitrofurantoin'],
      src: 'A2'
    },
    {
      id: 'enc_tss',
      title: 'Toxic Shock Syndrome (TSS)',
      tag: 'Combo · Anti-Toxin',
      bugs: ['mssa'],
      bugLabels: ['S. aureus + Exotoxin'],
      shield: { icon: '☣️', text: 'Exotoxin Storm' },
      prompt: 'ช็อก ผื่นแดงทั่วตัวจาก Staph TSS — ต้องยิงทั้ง "ฆ่าเชื้อ MSSA" + "ปิดโรงงานสร้าง Toxin"!',
      allowCombo: true,
      hand: ['cloxacillin', 'cefazolin', 'clindamycin', 'vancomycin', 'ceftriaxone', 'metronidazole'],
      optimal: [['cloxacillin', 'clindamycin'], ['cefazolin', 'clindamycin']],
      overbroad: ['vancomycin'],
      betterHint: 'Cloxacillin (หรือ Cefazolin) + Clindamycin (50S inhibitor หยุดการสร้าง Superantigen Toxin!)',
      missReasons: {
        cloxacillin: 'ฆ่า MSSA ได้แต่ยังปล่อย Toxin ต่อ! ต้องจับคู่ Clindamycin เพื่อยับยั้งการสร้าง Toxin',
        cefazolin: 'ต้องจับคู่ Clindamycin เพื่อหยุด Toxin Storm!',
        clindamycin: 'Clindamycin ช่วยลด Toxin แต่ควรคู่ β-lactam (Cloxacillin/Cefazolin) เพื่อฆ่าเชื้อแบบ bactericidal'
      },
      masteryDrugs: ['cloxacillin', 'clindamycin'],
      src: 'A4'
    }
  ];

  /* ===================== 2. CULTURE FOLLOW-UP 30s DRILLS (14 QUESTIONS) ===================== */
  const CULTURE_ACTIONS = [
    { id: 'deescalate', icon: '⬇️', label: 'De-escalate', sub: 'ลดความกว้างยาลงตามผล C/S' },
    { id: 'iv2po', icon: '💊', label: 'IV → PO Switch', sub: 'เปลี่ยนเป็นยากินเมื่ออาการดีขึ้น' },
    { id: 'escalate', icon: '⬆️', label: 'Escalate', sub: 'เปลี่ยน/เพิ่มยาครอบเชื้อดื้อยา' },
    { id: 'imaging', icon: '🔍', label: 'หา Complication', sub: 'ส่ง Imaging / Source Control' },
    { id: 'keep', icon: '👁️', label: 'ให้ยาเดิม + ติดตาม', sub: 'อาการกำลังดีขึ้น/ยาตรงเชื้อแล้ว' }
  ];

  const CULTURE_DRILLS = [
    {
      id: 'cd_01',
      title: 'Pyelonephritis ตอบสนองดี Day 3',
      given: 'Ceftriaxone 2 g IV OD',
      culture: 'U/C: E. coli (Ceftriaxone-S, Cefixime-S, Ciprofloxacin-S, Ampicillin-R)',
      clinical: 'ไข้ลงสนิท 24 ชม. ปวดเอวหายเกือบหมด กินอาหารและน้ำได้ปกติ ไม่คลื่นไส้',
      answer: 'iv2po',
      explain: 'อาการดีขึ้น ไข้ลง กินได้ และผล C/S มียากินที่ไว → รีบ IV→PO Switch (เช่น Cefixime หรือ Ciprofloxacin PO) เพื่อลดวันนอน รพ. และลดสายน้ำเกลือ',
      src: 'A2'
    },
    {
      id: 'cd_02',
      title: 'Pyelo + Sepsis แต่ผลไม่ดื้อยา!',
      given: 'Meropenem 1 g IV q8h (เริ่มเพราะมีประวัติ Sepsis)',
      culture: 'H/C & U/C: E. coli non-ESBL (Ceftriaxone-S, Amox/Clav-S, Meropenem-S)',
      clinical: 'BP ปกติไม่ต้องใช้ยากระตุ้น ไข้เริ่มลง อาการทรงตัวดี',
      answer: 'deescalate',
      explain: 'ผลยืนยันว่าเป็น non-ESBL E. coli ที่ไว Ceftriaxone → ต้องรีบ De-escalate จาก Meropenem ลงเป็น Ceftriaxone เพื่อสงวน Carbapenem และลดเชื้อดื้อยา!',
      src: 'A2'
    },
    {
      id: 'cd_03',
      title: 'Pyelonephritis ไข้พุ่ง + ผล ESBL!',
      given: 'Ceftriaxone 2 g IV OD',
      culture: 'U/C: E. coli ESBL-producing (Ceftriaxone-R, Cipro-R, Ertapenem-S, Meropenem-S)',
      clinical: 'Day 3 ไข้ยังสูง 39.2°C หนาวสั่น ปวดเอวยังมาก HR 116',
      answer: 'escalate',
      explain: 'อาการไม่ดีขึ้นและผลยืนยัน ESBL ดื้อ Ceftriaxone → ต้องรีบ Escalate เป็น Ertapenem (ถ้าไม่มี sepsis) หรือ Meropenem ทันที!',
      src: 'A2'
    },
    {
      id: 'cd_04',
      title: 'เชื้อไวต่อยาดี แต่ไข้ไม่ลง Day 3!',
      given: 'Ceftriaxone 2 g IV OD',
      culture: 'U/C & H/C: E. coli (Ceftriaxone-S, Gentamicin-S)',
      clinical: 'Day 3 ไข้ยังสูง 39.4°C ปวดเอวขวามากขึ้น WBC 21,000',
      answer: 'imaging',
      explain: 'กฎทองคาบ UTI อ.นพดล: ถ้าเชื้อไวต่อยาที่ให้ดีแต่ไข้ไม่ลงใน 72 ชม. → อย่าเพิ่งรีบเปลี่ยนยา ให้ส่ง U/S หรือ CT KUB หา Obstruction / Renal Abscess / Acute Lobar Nephronia!',
      src: 'A2'
    },
    {
      id: 'cd_05',
      title: 'Uncomplicated Cystitis Day 2',
      given: 'Nitrofurantoin 100 mg PO BID (วางแผน 5 วัน)',
      culture: 'U/C: E. coli (Nitrofurantoin-S, Ampicillin-R)',
      clinical: 'ปัสสาวะแสบขัดลดลง 80% ไม่มีไข้ ไม่มีปวดเอว สบายดี',
      answer: 'keep',
      explain: 'ยาแคบตรงเชื้อ อาการดีขึ้นชัดเจน → ให้กิน Nitrofurantoin เดิมต่อจนครบ 5 วันได้เลย',
      src: 'A2'
    },
    {
      id: 'cd_06',
      title: 'กับดัก MSSA ที่ได้ Vancomycin!',
      given: 'Vancomycin IV + Meropenem IV (Empirical Sepsis)',
      culture: 'H/C 2/2: S. aureus (Oxacillin-S, Cefazolin-S, Vancomycin-S)',
      clinical: 'ไข้เริ่มลด BP คงที่ ไม่มีแผลอื่นเพิ่มเติม',
      answer: 'deescalate',
      explain: 'ผลขึ้น MSSA! ต้องรีบ De-escalate จาก Vancomycin → Cloxacillin หรือ Cefazolin ทันที (Anti-staph β-lactam ฆ่า MSSA เร็วและลดอัตราตายดีกว่า Vancomycin ชัดเจน!)',
      src: 'A4'
    },
    {
      id: 'cd_07',
      title: 'CAP IPD อาการดีขึ้น Day 3',
      given: 'Ceftriaxone IV + Azithromycin PO',
      culture: 'H/C: S. pneumoniae (Penicillin-S, Ceftriaxone-S)',
      clinical: 'ไข้ลง >24 ชม. หายใจ 18/min SpO2 98% Room air กินข้าวได้หมดจาน',
      answer: 'iv2po',
      explain: 'เข้าเกณฑ์ Clinical stability ครบและเชื้อไว Penicillin → Switch เป็น Amoxicillin PO (หรือ Amox/Clav) กลับบ้านให้ครบ 5–7 วัน',
      src: 'A1'
    },
    {
      id: 'cd_08',
      title: 'Cellulitis ลาม + ผลหนองขึ้น MRSA',
      given: 'Cloxacillin 1 g IV q6h',
      culture: 'Pus C/S: S. aureus (Cefoxitin-R / MRSA, Vancomycin-S, TMP-SMX-S)',
      clinical: 'Day 3 แผลยังบวมแดงลาม มีไข้ 38.6°C หลังกรีดระบายหนอง',
      answer: 'escalate',
      explain: 'Cefoxitin-R คือ MRSA ซึ่งดื้อ Cloxacillin → ต้อง Escalate เป็น Vancomycin IV (หรือ TMP-SMX/Linezolid ตามความรุนแรง)',
      src: 'A4'
    },
    {
      id: 'cd_09',
      title: 'Liver Abscess เชื้อไวแต่ไข้ไม่ลง',
      given: 'Ceftriaxone 2 g IV OD + Metronidazole 500 mg IV q8h',
      culture: 'H/C: K. pneumoniae (Ceftriaxone-S, Amox/Clav-S)',
      clinical: 'Day 4 ไข้ยัง 39.1°C ปวดชายโครงขวามาก ฝีขนาด 7 ซม. ยังไม่ได้เจาะระบาย',
      answer: 'imaging',
      explain: 'ยาครอบเชื้อดีแล้วแต่ไข้ไม่ลงเพราะขาด Source Control! ต้องทำ U/S หรือ CT เพื่อ Percutaneous Drainage (PCD) ระบายหนอง',
      src: 'A3'
    },
    {
      id: 'cd_10',
      title: 'VAP ที่ได้ Colistin + Meropenem',
      given: 'Meropenem + Colistin (เริ่มเพราะกลัว CRAB ใน ICU)',
      culture: 'Sputum C/S: P. aeruginosa (Ceftazidime-S, Pip/Tazo-S, Meropenem-S)',
      clinical: 'อาการคงที่ ไข้ลง เสมหะลดลง Cr เริ่มขยับขึ้นเล็กน้อย',
      answer: 'deescalate',
      explain: 'ไม่ใช่ CRAB แต่เป็น P. aeruginosa ที่ไว Ceftazidime/Pip-Tazo → รีบหยุด Colistin (ลดพิษไต!) และ De-escalate ลงมาเป็น Ceftazidime หรือ Pip/Tazo',
      src: 'A6'
    },
    {
      id: 'cd_11',
      title: 'CAP IPD เพิ่งได้ยา 24 ชม. แรก',
      given: 'Ceftriaxone IV + Azithromycin PO',
      culture: 'H/C & Sputum C/S: ยังรอผล (Pending)',
      clinical: 'Day 2 ไข้ลดจาก 39.4°C → 38.0°C หอบน้อยลง O2 cannula ลดจาก 4→2 LPM',
      answer: 'keep',
      explain: 'เพิ่งเริ่มยา 24–48 ชม. และแนวโน้มคลินิกดีขึ้นชัดเจน → ให้ยาเดิม + ติดตามใกล้ชิด รอผลเพาะเชื้อ Day 3 อย่าเพิ่งรีบ Escalate โดยไม่จำเป็น',
      src: 'A1'
    },
    {
      id: 'cd_12',
      title: 'High-Risk FN ไข้ไม่ลงเกิน 5 วัน',
      given: 'Cefepime IV (Full dose)',
      culture: 'H/C 2 sets: No growth · ANC 100/µL',
      clinical: 'Day 5 ไข้ยังสูง 38.9°C เริ่มไอแห้ง เจ็บหน้าอกเล็กน้อย',
      answer: 'imaging',
      explain: 'Persistent FN >4–7 วันทั้งที่ได้ Anti-Pseudomonal เต็มที่ → ต้องสงสัย Invasive Fungal Infection! ส่ง HRCT Chest (หา Halo sign) + Serum Galactomannan ทันที',
      src: 'A7'
    },
    {
      id: 'cd_13',
      title: 'Pyelonephritis เจอ Enterococcus!',
      given: 'Ceftriaxone 2 g IV OD',
      culture: 'U/C: Enterococcus faecalis (Ampicillin-S, Vancomycin-S)',
      clinical: 'Day 3 ไข้ยัง 38.7°C ปัสสาวะยังขุ่น ไม่ดีขึ้นเลย',
      answer: 'escalate',
      explain: 'Ceftriaxone ไม่ครอบ Enterococcus โดยธรรมชาติ! ต้องเปลี่ยนยาเป็น Ampicillin IV (หรือ Amoxicillin PO เมื่ออาการดีขึ้น) ตามผล C/S ทันที',
      src: 'A2'
    },
    {
      id: 'cd_14',
      title: 'Cellulitis ตอบสนองดีหลัง 48 ชม.',
      given: 'Cefazolin 1 g IV q8h',
      culture: 'H/C: No growth',
      clinical: 'Day 3 ขอบแดงหดลงชัดเจน ไข้ลงแล้ว เดินได้ กินยาเม็ดได้ปกติ',
      answer: 'iv2po',
      explain: 'Cellulitis ตอบสนองดีใน 48–72 ชม. ไม่มี bacteremia → Switch IV Cefazolin เป็น Cephalexin (หรือ Dicloxacillin) PO กลับบ้านให้ครบ 5–7 วัน',
      src: 'A4'
    }
  ];

  /* ===================== 3. BLIND-SPOT & SPECTRUM PUZZLES ===================== */
  const BLIND_PUZZLES = [
    {
      id: 'bp_ceftriaxone',
      drugId: 'ceftriaxone',
      prompt: 'Ceftriaxone เป็นยาสามัญประจำวอร์ด — ข้อใดคือ "ช่องโหว่ (Blind Spot)" ที่ Ceftriaxone ไม่ครอบ?',
      choices: [
        { bugId: 'strep', label: 'S. pneumoniae', isBlind: false },
        { bugId: 'gnr', label: 'E. coli (non-ESBL)', isBlind: false },
        { bugId: 'hflu', label: 'H. influenzae', isBlind: false },
        { bugId: 'pseudo', label: 'Pseudomonas aeruginosa', isBlind: true }
      ],
      explain: 'ช่องโหว่ทองของ Ceftriaxone = "LAME + P": Listeria, Atypical, MRSA, Enterococci, Pseudomonas (+ ESBL, Anaerobe)!',
      src: 'B2'
    },
    {
      id: 'bp_ertapenem',
      drugId: 'ertapenem',
      prompt: 'Ertapenem เป็น Carbapenem ที่ฉีดวันละครั้ง — ช่องโหว่สำคัญที่ต่างจาก Meropenem คือ?',
      choices: [
        { bugId: 'esbl', label: 'ESBL E. coli', isBlind: false },
        { bugId: 'anaerobe', label: 'Anaerobes (B. fragilis)', isBlind: false },
        { bugId: 'pseudo', label: 'Pseudomonas aeruginosa', isBlind: true },
        { bugId: 'gnr', label: 'Klebsiella pneumoniae', isBlind: false }
      ],
      explain: 'จำง่ายๆ: Ertapenem = "ไม่ครอบ P-A-M" (Pseudomonas, Acinetobacter, MRSA) แต่เก่งมากใน ESBL UTI และ Intra-abd!',
      src: 'A2'
    },
    {
      id: 'bp_cefazolin',
      drugId: 'cefazolin',
      prompt: 'Cefazolin (1st gen Ceph) เด่น MSSA & Surgical Prophylaxis — เชื้อใดต่อไปนี้ที่ Cefazolin ไม่ครอบ?',
      choices: [
        { bugId: 'mssa', label: 'MSSA', isBlind: false },
        { bugId: 'strep', label: 'GAS / Streptococci', isBlind: false },
        { bugId: 'entero', label: 'Enterococci (E. faecalis)', isBlind: true },
        { bugId: 'gnr', label: 'E. coli (บางสายพันธุ์)', isBlind: false }
      ],
      explain: 'Cephalosporin ทุก Gen (1–4) ไม่ครอบ Enterococci และ Listeria โดยธรรมชาติ!',
      src: 'B2'
    },
    {
      id: 'bp_vancomycin',
      drugId: 'vancomycin',
      prompt: 'Vancomycin เป็นอาวุธหนักฆ่า HA-MRSA — ข้อใดคือจุดบอดของ Vancomycin?',
      choices: [
        { bugId: 'mrsa', label: 'MRSA', isBlind: false },
        { bugId: 'strep', label: 'PRSP (S. pneumoniae)', isBlind: false },
        { bugId: 'entero', label: 'Enterococcus (non-VRE)', isBlind: false },
        { bugId: 'gnr', label: 'Enteric GNR (E. coli)', isBlind: true }
      ],
      explain: 'Vancomycin โมเลกุลใหญ่ผ่าน Outer membrane ของ Gram− ไม่ได้ → ครอบเฉพาะ Gram+ เท่านั้น (G− = 0)!',
      src: 'B2'
    },
    {
      id: 'bp_metronidazole',
      drugId: 'metronidazole',
      prompt: 'Metronidazole เก่ง Anaerobe ใต้กระบังลม & Protozoa — ข้อใดที่ Metronidazole ฆ่าไม่ได้เลย?',
      choices: [
        { bugId: 'anaerobe', label: 'Bacteroides fragilis', isBlind: false },
        { bugId: 'mssa', label: 'Staphylococcus aureus (Aerobic G+)', isBlind: true }
      ],
      extraChoices: [
        { bugId: 'gnr', label: 'E. coli (Aerobic G−)', isBlind: false, skip: true }
      ],
      customChoices: [
        { id: 'anaerobe', bugId: 'anaerobe', label: 'Bacteroides fragilis (Anaerobe)', isBlind: false },
        { id: 'c_diff', bugId: 'anaerobe', label: 'Clostridioides difficile', isBlind: false },
        { id: 'entamoeba', bugId: 'anaerobe', label: 'Entamoeba histolytica (Amebic)', isBlind: false },
        { id: 'mssa', bugId: 'mssa', label: 'Staphylococcus / Aerobic Bacteria', isBlind: true }
      ],
      explain: 'Metronidazole ต้องอาศัยสภาวะไร้ O₂ เพื่อรีดิวซ์ยาเป็นพิษทำลาย DNA → จึงไม่ครอบเชื้อที่ใช้ออกซิเจน (Aerobes) เลย!',
      src: 'A3'
    },
    {
      id: 'bp_meropenem',
      drugId: 'meropenem',
      prompt: 'Meropenem กว้างเกือบสุดในตาราง — แต่ยังมีช่องโหว่สำคัญที่ห้ามลืมคือเชื้อใด?',
      choices: [
        { bugId: 'esbl', label: 'ESBL Enterobacterales', isBlind: false },
        { bugId: 'pseudo', label: 'Pseudomonas aeruginosa', isBlind: false },
        { bugId: 'anaerobe', label: 'Bacteroides fragilis', isBlind: false },
        { bugId: 'mrsa', label: 'MRSA (โล่ PBP2a)', isBlind: true }
      ],
      explain: 'แม้แต่ Meropenem ก็ไม่ครอบ MRSA (ต้องเพิ่ม Vancomycin/Linezolid), Atypical และ Stenotrophomonas!',
      src: 'A6'
    },
    {
      id: 'bp_cipro',
      drugId: 'ciprofloxacin',
      prompt: 'Ciprofloxacin เด่น G− และ Pseudomonas แบบกิน — แต่มีจุดอ่อนสำคัญ (ช่องโหว่) ที่เชื้อใด?',
      choices: [
        { bugId: 'gnr', label: 'E. coli / Salmonella', isBlind: false },
        { bugId: 'pseudo', label: 'Pseudomonas aeruginosa', isBlind: false },
        { bugId: 'hflu', label: 'H. influenzae', isBlind: false },
        { bugId: 'strep', label: 'S. pneumoniae (CAP)', isBlind: true }
      ],
      explain: 'Ciprofloxacin ไม่ครอบ S. pneumoniae! (ห้ามใช้รักษา CAP — ถ้าจะใช้ FQ ใน CAP ต้องเป็น Respiratory FQ อย่าง Levofloxacin)',
      src: 'A1'
    },
    {
      id: 'bp_pip_tazo',
      drugId: 'pip_tazo',
      prompt: 'Pip/Tazo ครอบกว้างมากใน High-risk FN — แต่ถ้าคนไข้มี C-line ติดเชื้อ ต้องระวังช่องโหว่ใด?',
      choices: [
        { bugId: 'pseudo', label: 'Pseudomonas aeruginosa', isBlind: false },
        { bugId: 'anaerobe', label: 'Anaerobes', isBlind: false },
        { bugId: 'mssa', label: 'MSSA', isBlind: false },
        { bugId: 'mrsa', label: 'MRSA', isBlind: true }
      ],
      explain: 'Pip/Tazo ไม่ครอบ MRSA และ Atypical — ใน FN ที่มี C-line infection/Cellulitis/Pneumonia ต้องเพิ่ม Vancomycin!',
      src: 'A6'
    },
    {
      id: 'bp_amox_clav',
      drugId: 'amox_clav',
      prompt: 'Amox/Clav ครอบดีทั้ง MSSA, H.flu, Anaerobe — แต่ช่องโหว่สำคัญที่ Amox/Clav ฆ่าไม่ได้คือ?',
      choices: [
        { bugId: 'mssa', label: 'MSSA', isBlind: false },
        { bugId: 'hflu', label: 'H. influenzae (β-lactamase+)', isBlind: false },
        { bugId: 'anaerobe', label: 'Oral Anaerobes', isBlind: false },
        { bugId: 'atypical', label: 'Mycoplasma pneumoniae', isBlind: true }
      ],
      explain: 'Amox/Clav เป็น β-lactam จึงไม่ครอบ Atypical (ไม่มีผนังเซลล์), MRSA, ESBL และ Pseudomonas!',
      src: 'A1'
    },
    {
      id: 'bp_ceftriaxone_listeria',
      drugId: 'ceftriaxone',
      prompt: 'ผู้สูงอายุ 72 ปี เป็น Bacterial Meningitis ได้ Ceftriaxone เดี่ยว — ยังขาดการคลุมเชื้อใด?',
      choices: [
        { bugId: 'strep', label: 'S. pneumoniae', isBlind: false },
        { bugId: 'hflu', label: 'H. influenzae', isBlind: false },
        { bugId: 'listeria', label: 'Listeria monocytogenes', isBlind: true },
        { bugId: 'gnr', label: 'N. meningitidis / GNR', isBlind: false }
      ],
      explain: 'ผู้ป่วยอายุ >50 ปี, ทารก <1 เดือน, หญิงตั้งครรภ์ หรือภูมิต่ำที่เป็น Meningitis ต้องเพิ่ม Ampicillin เพื่อคลุม Listeria!',
      src: 'A6'
    },
    {
      id: 'bp_clindamycin',
      drugId: 'clindamycin',
      prompt: 'Clindamycin เด่น Gram+, Anaerobe เหนือกระบังลม และลด Toxin — แต่ไม่ครอบเชื้อใดเลย?',
      choices: [
        { bugId: 'mssa', label: 'MSSA', isBlind: false },
        { bugId: 'strep', label: 'GAS (ลด Toxin ใน TSS)', isBlind: false },
        { bugId: 'anaerobe', label: 'Oral Anaerobes', isBlind: false },
        { bugId: 'gnr', label: 'Enteric GNR (E. coli)', isBlind: true }
      ],
      explain: 'Clindamycin ไม่ครอบ Aerobic Gram-negative (GNR) และ Enterococci เลย!',
      src: 'A4'
    },
    {
      id: 'bp_colistin',
      drugId: 'colistin',
      prompt: 'Colistin เป็น Last-resort สำหรับ CRAB/CRE — แต่มีจุดบอดที่เชื้อกลุ่มใด?',
      choices: [
        { bugId: 'acineto', label: 'CRAB (A. baumannii)', isBlind: false },
        { bugId: 'pseudo', label: 'DTR Pseudomonas', isBlind: false },
        { bugId: 'esbl', label: 'MDR Enterobacterales', isBlind: false },
        { bugId: 'mrsa', label: 'Gram-positive ทุกตัว (MRSA/Strep)', isBlind: true }
      ],
      explain: 'Colistin จับ LPS บนเยื่อหุ้มชั้นนอกของ Gram− เท่านั้น → ไม่ครอบ Gram+ (และ Proteus/Serratia/Burkholderia ดื้อโดยธรรมชาติ)!',
      src: 'A6'
    }
  ];

  function createBattleController(ctx) {
    // ctx: { DATA, ART, getShowAgar, toggleAgar, openDrugInDrawer, openBugInDrawer, rerender }
    const bState = {
      submode: 'battle', // 'battle' | 'culture' | 'puzzle'

      // Submode 1: Bug Battle
      encIdx: 0,
      selectedDrugs: [],
      battleResult: null, // { status: 'hit'|'overkill'|'miss', msg, expGain, stewDelta, betterHint, mastered }
      battleStreak: 0,

      // Submode 2: Culture 30s Drill
      drillIdx: 0,
      drillOrder: CULTURE_DRILLS.map((_, i) => i),
      drillChosen: null,
      drillTimeLeft: 30,
      drillPaused: false,
      drillTimerId: null,
      drillCorrectCount: 0,
      drillTotalAnswered: 0,

      // Submode 3: Blind-Spot Puzzle
      puzzleIdx: 0,
      puzzleWeakOnly: false,
      puzzleChosen: null,
      puzzleScore: 0,
      puzzleAnswered: 0
    };

    function stopTimer() {
      if (bState.drillTimerId) {
        clearInterval(bState.drillTimerId);
        bState.drillTimerId = null;
      }
    }

    function startDrillTimer() {
      stopTimer();
      if (bState.submode !== 'culture' || bState.drillChosen !== null || bState.drillPaused) return;
      bState.drillTimerId = setInterval(() => {
        if (bState.submode !== 'culture' || bState.drillChosen !== null || bState.drillPaused) {
          stopTimer();
          return;
        }
        bState.drillTimeLeft = Math.max(0, bState.drillTimeLeft - 1);
        const timerEl = document.getElementById('abDrillTimerNum');
        const barEl = document.getElementById('abDrillTimerBar');
        if (timerEl) timerEl.textContent = bState.drillTimeLeft + 's';
        if (barEl) {
          barEl.style.width = ((bState.drillTimeLeft / 30) * 100) + '%';
          barEl.classList.toggle('is-urgent', bState.drillTimeLeft <= 8);
        }
        if (bState.drillTimeLeft <= 0) {
          stopTimer();
          bState.drillChosen = '__timeout__';
          bState.drillTotalAnswered++;
          ctx.rerender();
        }
      }, 1000);
    }

    function recordProgress({ expGain, stewSample, masteryDrugs, addMistake, clearMistakeDrugId }) {
      const st = ctx.DATA.loadState();
      if (!st.drugMastery) st.drugMastery = {};
      if (!st.battleStats) st.battleStats = { wins: 0, drills: 0, puzzles: 0 };
      if (!Array.isArray(st.battleMistakes)) st.battleMistakes = [];

      if (expGain > 0) st.exp = (st.exp || 0) + expGain;
      if (typeof stewSample === 'number') {
        const prevAvg = typeof st.stewardshipAvg === 'number' ? st.stewardshipAvg : 100;
        const n = Object.keys(st.completedCases || {}).length + (st.battleStats.wins || 0) + (st.battleStats.drills || 0);
        st.stewardshipAvg = Math.round((prevAvg * Math.max(1, n) + stewSample) / (Math.max(1, n) + 1));
      }
      if (masteryDrugs && masteryDrugs.length) {
        masteryDrugs.forEach(did => {
          st.drugMastery[did] = (st.drugMastery[did] || 0) + 1;
        });
      }
      if (addMistake) {
        const exists = st.battleMistakes.some(m => m.drugId === addMistake.drugId && m.bugId === addMistake.bugId);
        if (!exists) {
          st.battleMistakes.unshift(addMistake);
          if (st.battleMistakes.length > 15) st.battleMistakes.pop();
        }
      }
      if (clearMistakeDrugId) {
        st.battleMistakes = st.battleMistakes.filter(m => m.drugId !== clearMistakeDrugId);
      }
      ctx.DATA.saveState(st);
    }

    function evaluateBattle() {
      const enc = ENCOUNTERS[bState.encIdx];
      if (!enc || bState.selectedDrugs.length === 0) return;

      const pickedKey = normKey(bState.selectedDrugs);
      const isOptimal = enc.optimal.some(opt => normKey(opt) === pickedKey);
      const isOverbroad = !isOptimal && bState.selectedDrugs.some(d => (enc.overbroad || []).includes(d));

      // Check if picked drugs actually cover all bugs in encounter (for unlisted valid combos)
      const coversAllBugs = enc.bugs.every(bid =>
        bState.selectedDrugs.some(did => {
          const d = ctx.DATA.byId(did);
          return d && d.coverage && d.coverage[bid] === 2;
        })
      );

      if (isOptimal) {
        bState.battleStreak++;
        const expGain = 35;
        const st = ctx.DATA.loadState();
        if (!st.battleStats) st.battleStats = { wins: 0, drills: 0, puzzles: 0 };
        st.battleStats.wins = (st.battleStats.wins || 0) + 1;
        ctx.DATA.saveState(st);
        recordProgress({ expGain, stewSample: 100, masteryDrugs: enc.masteryDrugs });
        bState.battleResult = {
          status: 'hit',
          msg: `ยิงเข้าเป้าตรงสเปก! ครอบครบและแคบพอดี (Stewardship เต็ม ★★★)`,
          expGain,
          betterHint: enc.betterHint,
          mastered: enc.masteryDrugs
        };
      } else if (isOverbroad || (coversAllBugs && !enc.shield)) {
        bState.battleStreak = 0;
        const expGain = 15;
        recordProgress({ expGain, stewSample: 60 });
        bState.battleResult = {
          status: 'overkill',
          msg: `Over-broad! เชื้อตายก็จริง แต่ยิงกว้างเกินจำเป็น — เสีย Stewardship!`,
          expGain,
          betterHint: enc.betterHint,
          mastered: []
        };
      } else {
        bState.battleStreak = 0;
        const firstDrug = bState.selectedDrugs[0];
        const customReason = (enc.missReasons && enc.missReasons[firstDrug])
          || (enc.shield && enc.shield.kind === 'pbp2a' ? 'สะท้อนโล่ PBP2a! ยาไม่สามารถจับเป้าหมายได้'
            : enc.shield && enc.shield.kind === 'esbl' ? 'โดนกรรไกร ESBL ตัดโครงสร้าง β-lactam ขาด!'
            : enc.shield && enc.shield.kind === 'ghost' ? 'ยิงทะลุตัวผี Mycoplasma! เชื้อนี้ไม่มีผนังเซลล์'
            : 'ยิงไม่ครอบเชื้อทั้งหมดในสนาม! ลองเช็ก Coverage หรือจับคู่ Combo 2 ตัว');
        recordProgress({
          expGain: 0,
          stewSample: 45,
          addMistake: { drugId: firstDrug, bugId: enc.bugs[0], encTitle: enc.title }
        });
        bState.battleResult = {
          status: 'miss',
          msg: customReason,
          expGain: 0,
          betterHint: enc.betterHint,
          mastered: []
        };
      }
      ctx.rerender();
    }

    function getActivePuzzleList() {
      const saved = ctx.DATA.loadState();
      const mistakes = Array.isArray(saved.battleMistakes) ? saved.battleMistakes : [];
      if (!bState.puzzleWeakOnly || mistakes.length === 0) return BLIND_PUZZLES;
      const weakDrugIds = new Set(mistakes.map(m => m.drugId));
      const matched = BLIND_PUZZLES.filter(p => weakDrugIds.has(p.drugId));
      return matched.length ? matched : BLIND_PUZZLES;
    }

    /* ===================== RENDERERS ===================== */
    function renderBugBattle() {
      const enc = ENCOUNTERS[bState.encIdx] || ENCOUNTERS[0];
      const showAgar = ctx.getShowAgar();
      const res = bState.battleResult;
      const hpPct = res ? (res.status === 'miss' ? 100 : 0) : 100;
      const animCls = res
        ? (res.status === 'hit' ? 'is-anim-hit' : res.status === 'overkill' ? 'is-anim-overkill' : 'is-anim-blocked')
        : '';
      const srcObj = ctx.DATA.SOURCES[enc.src];

      return `
        <div class="ab-battle-top">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="ab-pill ab-pill-src">${esc(enc.tag)}</span>
            <span class="ab-pill" style="color:#fde047;">🔥 Streak: ${bState.battleStreak}</span>
            ${srcObj ? `<a class="ab-pill ab-pill-src" href="${esc(srcObj.url)}" target="_blank" rel="noopener">📄 ${esc(srcObj.code)}</a>` : ''}
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <button type="button" class="ab-agar-inline ${showAgar ? 'is-on' : ''}" id="abBattleAgar">
              🧫 Agar: ${showAgar ? 'ON' : 'OFF'}
            </button>
            <button type="button" class="ab-chip" id="abBattleRandom">🎲 สุ่มด่านใหม่</button>
          </div>
        </div>

        <div class="ab-enc-strip">
          ${ENCOUNTERS.map((e, i) => `
            <button type="button" class="ab-chip ${i === bState.encIdx ? 'is-active' : ''}" data-enc-idx="${i}">
              ${esc(e.title.split(' (')[0])}
            </button>
          `).join('')}
        </div>

        <div class="ab-arena ${animCls}">
          <div class="ab-arena-head">
            <div>
              <h3 style="margin:0;font-size:16px;font-weight:800;">${esc(enc.title)}</h3>
              <div style="font-size:12.5px;color:var(--ab-muted);margin-top:2px;">${esc(enc.prompt)}</div>
            </div>
            ${enc.shield ? `<span class="ab-shield-badge">${enc.shield.icon} ${esc(enc.shield.text)}</span>` : ''}
          </div>

          <div class="ab-arena-stage">
            ${enc.bugs.map((bid, idx) => {
              const b = ctx.DATA.bugById(bid);
              return `
                <div class="ab-arena-bug" data-open-bug="${bid}" title="คลิกเพื่อดูการ์ดเชื้อในแถบขวา">
                  ${ctx.ART.renderBugSVG(bid, { isDark: true, showAgar, cls: 'ab-battle-bug-svg' })}
                  <div class="ab-arena-bug-name">${esc(enc.bugLabels[idx] || (b ? b.name : bid))}</div>
                  <div class="ab-hp-track"><div class="ab-hp-fill" style="width:${hpPct}%;"></div></div>
                </div>
              `;
            }).join('')}
          </div>

          ${res ? `
            <div class="ab-battle-fx ${res.status === 'hit' ? 'is-hit' : res.status === 'overkill' ? 'is-overkill' : 'is-miss'}">
              <div style="font-weight:800;font-size:14px;margin-bottom:4px;">
                ${res.status === 'hit' ? '🎯 HIT! Stewardship ★★★ (+' + res.expGain + ' EXP)'
                  : res.status === 'overkill' ? '⚠️ OVERKILL — Over-broad! เสีย Stewardship (+' + res.expGain + ' EXP)'
                  : '🛡️ BLOCKED / MISS!'}
              </div>
              <div style="font-size:12.5px;line-height:1.45;">${esc(res.msg)}</div>
              <div style="font-size:12px;margin-top:6px;opacity:0.92;">
                <b>💡 ตัวเลือกที่เหมาะสมที่สุด:</b> ${esc(res.betterHint)}
              </div>
              ${res.mastered && res.mastered.length ? `
                <div style="font-size:11.5px;color:#fde047;margin-top:5px;">
                  ⭐ สะสม Mastery Star +1 (ซิงก์ไป Pokedrug แล้ว): ${res.mastered.map(id => esc((ctx.DATA.byId(id) || {}).name || id)).join(', ')}
                </div>
              ` : ''}
            </div>
          ` : ''}
        </div>

        <div class="ab-hand-head">
          <span style="font-size:12.5px;font-weight:700;">
            🃏 การ์ดยาในมือ (${enc.allowCombo ? 'เลือกได้ 1 ตัว หรือ Combo 2 ตัว' : 'เลือก 1 ตัวที่ตรงที่สุด'})
          </span>
          <span style="font-size:11.5px;color:var(--ab-muted);">
            เลือกแล้ว: ${bState.selectedDrugs.length ? bState.selectedDrugs.map(id => esc((ctx.DATA.byId(id) || {}).name || id)).join(' + ') : 'ยังไม่เลือก'}
          </span>
        </div>

        <div class="ab-drug-picker-grid">
          ${enc.hand.map(did => {
            const d = ctx.DATA.byId(did);
            if (!d) return '';
            const picked = bState.selectedDrugs.includes(did);
            return `
              <div class="ab-drug-pick ${picked ? 'is-picked' : ''}" data-bpick="${did}">
                ${ctx.ART.renderDrugSVG(did, { isDark: true, cls: 'ab-svg-xs' })}
                <div style="font-size:12px;font-weight:800;margin-top:4px;">${esc(d.name)}</div>
                <div style="font-size:10px;color:var(--ab-muted);">${esc(d.subclass || d.class_)}</div>
                <button type="button" class="ab-inspect-mini" data-binspect="${did}">ดูการ์ด</button>
              </div>
            `;
          }).join('')}
        </div>

        <div class="ab-battle-actions">
          ${res
            ? `<button type="button" class="ab-chip" id="abBattleRetry">↺ ลองยิงด่านนี้ใหม่</button>
               <button type="button" class="ab-next-btn" id="abBattleNext">ด่านถัดไป →</button>`
            : `<button type="button" class="ab-next-btn" id="abBattleFire" ${bState.selectedDrugs.length === 0 ? 'disabled' : ''}>
                 🎯 ยิงยา${bState.selectedDrugs.length === 2 ? ' (Combo 2 ตัว)' : ''}!
               </button>`
          }
        </div>
      `;
    }

    function renderCultureDrill() {
      const idx = bState.drillOrder[bState.drillIdx % bState.drillOrder.length];
      const q = CULTURE_DRILLS[idx];
      const answered = bState.drillChosen !== null;
      const isRight = bState.drillChosen === q.answer;
      const srcObj = ctx.DATA.SOURCES[q.src];

      return `
        <div class="ab-battle-top">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="ab-pill ab-pill-src">ข้อที่ ${(bState.drillIdx % CULTURE_DRILLS.length) + 1} / ${CULTURE_DRILLS.length}</span>
            <span class="ab-pill" style="color:#6ee7b7;">✓ ถูก ${bState.drillCorrectCount}/${bState.drillTotalAnswered}</span>
            ${srcObj ? `<a class="ab-pill ab-pill-src" href="${esc(srcObj.url)}" target="_blank" rel="noopener">📄 ${esc(srcObj.code)}</a>` : ''}
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="ab-timer-pill ${bState.drillTimeLeft <= 8 && !answered ? 'is-urgent' : ''}">
              ⏱ <b id="abDrillTimerNum">${bState.drillTimeLeft}s</b>
            </span>
            ${!answered ? `<button type="button" class="ab-chip" id="abDrillPause">${bState.drillPaused ? '▶ ต่อเวลา' : '⏸ พักเวลา'}</button>` : ''}
            <button type="button" class="ab-chip" id="abDrillShuffle">🔀 สลับโจทย์</button>
          </div>
        </div>

        <div class="ab-timer-track">
          <div class="ab-timer-bar ${bState.drillTimeLeft <= 8 && !answered ? 'is-urgent' : ''}" id="abDrillTimerBar" style="width:${(bState.drillTimeLeft / 30) * 100}%;"></div>
        </div>

        <div class="ab-drill-card">
          <h3 style="margin:0 0 10px;font-size:16px;font-weight:800;">🧫 ${esc(q.title)}</h3>
          <div class="ab-drill-facts">
            <div class="ab-drill-fact">
              <div class="ab-drill-fact-lbl">💊 ยาที่ให้ไป</div>
              <div>${esc(q.given)}</div>
            </div>
            <div class="ab-drill-fact is-lab">
              <div class="ab-drill-fact-lbl">🧫 ผล Culture / Sensitivity</div>
              <div>${esc(q.culture)}</div>
            </div>
            <div class="ab-drill-fact is-clin">
              <div class="ab-drill-fact-lbl">🩺 อาการคนไข้</div>
              <div>${esc(q.clinical)}</div>
            </div>
          </div>

          <div style="font-size:12.5px;font-weight:700;margin:12px 0 8px;">ผลกลับมาแบบนี้ — ตัดสินใจทำอย่างไรต่อ?</div>
          <div class="ab-action-grid">
            ${CULTURE_ACTIONS.map(act => {
              let cls = '';
              if (answered) {
                if (act.id === q.answer) cls = 'is-correct';
                else if (act.id === bState.drillChosen) cls = 'is-wrong';
              }
              return `
                <button type="button" class="ab-action-btn ${cls}" data-cact="${act.id}" ${answered ? 'disabled' : ''}>
                  <span style="font-size:18px;">${act.icon}</span>
                  <div>
                    <div style="font-weight:800;font-size:12.5px;">${esc(act.label)}</div>
                    <div style="font-size:11px;color:var(--ab-muted);">${esc(act.sub)}</div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>

          ${answered ? `
            <div class="ab-fb-box ${isRight ? 'is-ok' : 'is-bad'}">
              <div style="font-weight:800;margin-bottom:4px;">
                ${isRight ? '✅ ถูกต้อง! (+20 EXP · Stewardship ดีเยี่ยม)'
                  : bState.drillChosen === '__timeout__' ? '⏰ หมดเวลา 30 วินาที!'
                  : '❌ ยังไม่ใช่คำตอบที่ดีที่สุด'}
              </div>
              <div>${esc(q.explain)}</div>
            </div>
            <div class="ab-step-actions">
              <button type="button" class="ab-next-btn" id="abDrillNext">ข้อถัดไป →</button>
            </div>
          ` : ''}
        </div>
      `;
    }

    function renderBlindSpotPuzzle() {
      const saved = ctx.DATA.loadState();
      const mistakes = Array.isArray(saved.battleMistakes) ? saved.battleMistakes : [];
      const list = getActivePuzzleList();
      const p = list[bState.puzzleIdx % list.length];
      const d = ctx.DATA.byId(p.drugId);
      const choices = p.customChoices || p.choices;
      const answered = bState.puzzleChosen !== null;
      const pickedObj = answered ? choices[bState.puzzleChosen] : null;
      const isRight = !!(pickedObj && pickedObj.isBlind);
      const srcObj = ctx.DATA.SOURCES[p.src];

      return `
        <div class="ab-battle-top">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="ab-pill ab-pill-src">ข้อที่ ${(bState.puzzleIdx % list.length) + 1} / ${list.length}</span>
            <span class="ab-pill" style="color:#6ee7b7;">✓ ถูก ${bState.puzzleScore}/${bState.puzzleAnswered}</span>
            ${srcObj ? `<a class="ab-pill ab-pill-src" href="${esc(srcObj.url)}" target="_blank" rel="noopener">📄 ${esc(srcObj.code)}</a>` : ''}
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            ${mistakes.length ? `
              <button type="button" class="ab-chip ${bState.puzzleWeakOnly ? 'is-active' : ''}" id="abPuzzleWeakToggle">
                🔁 ซ้อมจุดที่เคยพลาด (${mistakes.length})
              </button>
            ` : `<span style="font-size:11.5px;color:var(--ab-muted);">ยังไม่มีจุดพลาดค้างซ้อม</span>`}
          </div>
        </div>

        <div class="ab-puzzle-card">
          <div class="ab-puzzle-drug">
            ${ctx.ART.renderDrugSVG(p.drugId, { isDark: true, cls: 'ab-svg-sm' })}
            <div>
              <div style="font-size:11px;color:var(--ab-accent);font-weight:800;">BLIND-SPOT CHALLENGE</div>
              <h3 style="margin:2px 0;font-size:17px;font-weight:800;">${esc(d ? d.fullName || d.name : p.drugId)}</h3>
              <div style="font-size:12px;color:var(--ab-muted);">${esc(d ? (d.subclass || d.class_) + ' · ' + d.route : '')}</div>
              <button type="button" class="ab-inspect-mini" data-open-drug="${p.drugId}" style="margin-top:6px;">เปิด Pokedrug Card ↗</button>
            </div>
          </div>

          <div style="font-size:13.5px;font-weight:700;margin:12px 0 10px;">${esc(p.prompt)}</div>

          <div class="ab-puzzle-grid">
            ${choices.map((ch, idx) => {
              let cls = '';
              if (answered) {
                if (ch.isBlind) cls = 'is-correct';
                else if (idx === bState.puzzleChosen) cls = 'is-wrong';
              }
              return `
                <button type="button" class="ab-puzzle-opt ${cls}" data-popt="${idx}" ${answered ? 'disabled' : ''}>
                  ${ctx.ART.renderBugMiniSVG(ch.bugId)}
                  <span>${esc(ch.label)}</span>
                </button>
              `;
            }).join('')}
          </div>

          ${answered ? `
            <div class="ab-fb-box ${isRight ? 'is-ok' : 'is-bad'}">
              <div style="font-weight:800;margin-bottom:4px;">
                ${isRight ? '🎯 แม่นมาก! จำช่องโหว่ได้แม่น (+15 EXP)' : '💡 จุดนี้คือกับดักที่ออกสอบบ่อย!'}
              </div>
              <div>${esc(p.explain)}</div>
            </div>
            <div class="ab-step-actions">
              <button type="button" class="ab-next-btn" id="abPuzzleNext">ข้อถัดไป →</button>
            </div>
          ` : ''}
        </div>
      `;
    }

    function render() {
      if (bState.submode !== 'culture') stopTimer();
      return `
        <div class="ab-subtabs">
          <div class="ab-subtab-group">
            <button type="button" class="ab-subtab ${bState.submode === 'battle' ? 'is-active' : ''}" data-bsub="battle">⚔️ Bug Battle (ยิงเชื้อ)</button>
            <button type="button" class="ab-subtab ${bState.submode === 'culture' ? 'is-active' : ''}" data-bsub="culture">🧫 Culture กลับมาแล้ว (30s)</button>
            <button type="button" class="ab-subtab ${bState.submode === 'puzzle' ? 'is-active' : ''}" data-bsub="puzzle">🧩 Blind-Spot Puzzle</button>
          </div>
        </div>
        ${bState.submode === 'battle' ? renderBugBattle()
          : bState.submode === 'culture' ? renderCultureDrill()
          : renderBlindSpotPuzzle()}
      `;
    }

    function bind(container) {
      container.querySelectorAll('[data-bsub]').forEach(btn => {
        btn.onclick = () => {
          stopTimer();
          bState.submode = btn.dataset.bsub;
          if (bState.submode === 'culture' && bState.drillChosen === null) {
            bState.drillTimeLeft = 30;
            bState.drillPaused = false;
          }
          ctx.rerender();
        };
      });

      if (bState.submode === 'battle') {
        const agarBtn = container.querySelector('#abBattleAgar');
        if (agarBtn) agarBtn.onclick = () => ctx.toggleAgar();

        const randBtn = container.querySelector('#abBattleRandom');
        if (randBtn) {
          randBtn.onclick = () => {
            let next = Math.floor(Math.random() * ENCOUNTERS.length);
            if (next === bState.encIdx) next = (next + 1) % ENCOUNTERS.length;
            bState.encIdx = next;
            bState.selectedDrugs = [];
            bState.battleResult = null;
            ctx.rerender();
          };
        }

        container.querySelectorAll('[data-enc-idx]').forEach(btn => {
          btn.onclick = () => {
            bState.encIdx = Number(btn.dataset.encIdx);
            bState.selectedDrugs = [];
            bState.battleResult = null;
            ctx.rerender();
          };
        });

        container.querySelectorAll('[data-bpick]').forEach(card => {
          card.onclick = e => {
            if (e.target && e.target.closest('[data-binspect]')) return;
            if (bState.battleResult) return;
            const did = card.dataset.bpick;
            const enc = ENCOUNTERS[bState.encIdx];
            const idx = bState.selectedDrugs.indexOf(did);
            if (idx >= 0) {
              bState.selectedDrugs.splice(idx, 1);
            } else {
              if (!enc.allowCombo) bState.selectedDrugs = [did];
              else {
                if (bState.selectedDrugs.length >= 2) bState.selectedDrugs.shift();
                bState.selectedDrugs.push(did);
              }
            }
            ctx.rerender();
          };
        });

        container.querySelectorAll('[data-binspect]').forEach(btn => {
          btn.onclick = e => {
            e.stopPropagation();
            ctx.openDrugInDrawer(btn.dataset.binspect);
          };
        });

        const fireBtn = container.querySelector('#abBattleFire');
        if (fireBtn) fireBtn.onclick = evaluateBattle;

        const retryBtn = container.querySelector('#abBattleRetry');
        if (retryBtn) {
          retryBtn.onclick = () => {
            bState.selectedDrugs = [];
            bState.battleResult = null;
            ctx.rerender();
          };
        }

        const nextBtn = container.querySelector('#abBattleNext');
        if (nextBtn) {
          nextBtn.onclick = () => {
            bState.encIdx = (bState.encIdx + 1) % ENCOUNTERS.length;
            bState.selectedDrugs = [];
            bState.battleResult = null;
            ctx.rerender();
          };
        }
      } else if (bState.submode === 'culture') {
        startDrillTimer();

        const pauseBtn = container.querySelector('#abDrillPause');
        if (pauseBtn) {
          pauseBtn.onclick = () => {
            bState.drillPaused = !bState.drillPaused;
            if (bState.drillPaused) stopTimer();
            else startDrillTimer();
            ctx.rerender();
          };
        }

        const shufBtn = container.querySelector('#abDrillShuffle');
        if (shufBtn) {
          shufBtn.onclick = () => {
            stopTimer();
            bState.drillOrder = CULTURE_DRILLS.map((_, i) => i).sort(() => Math.random() - 0.5);
            bState.drillIdx = 0;
            bState.drillChosen = null;
            bState.drillTimeLeft = 30;
            bState.drillPaused = false;
            ctx.rerender();
          };
        }

        container.querySelectorAll('[data-cact]').forEach(btn => {
          btn.onclick = () => {
            if (bState.drillChosen !== null) return;
            stopTimer();
            const actId = btn.dataset.cact;
            const q = CULTURE_DRILLS[bState.drillOrder[bState.drillIdx % bState.drillOrder.length]];
            bState.drillChosen = actId;
            bState.drillTotalAnswered++;
            if (actId === q.answer) {
              bState.drillCorrectCount++;
              const st = ctx.DATA.loadState();
              if (!st.battleStats) st.battleStats = { wins: 0, drills: 0, puzzles: 0 };
              st.battleStats.drills = (st.battleStats.drills || 0) + 1;
              ctx.DATA.saveState(st);
              recordProgress({ expGain: 20, stewSample: 100 });
            } else {
              recordProgress({ expGain: 0, stewSample: 60 });
            }
            ctx.rerender();
          };
        });

        const nextBtn = container.querySelector('#abDrillNext');
        if (nextBtn) {
          nextBtn.onclick = () => {
            bState.drillIdx = (bState.drillIdx + 1) % bState.drillOrder.length;
            bState.drillChosen = null;
            bState.drillTimeLeft = 30;
            bState.drillPaused = false;
            ctx.rerender();
          };
        }
      } else {
        const weakBtn = container.querySelector('#abPuzzleWeakToggle');
        if (weakBtn) {
          weakBtn.onclick = () => {
            bState.puzzleWeakOnly = !bState.puzzleWeakOnly;
            bState.puzzleIdx = 0;
            bState.puzzleChosen = null;
            ctx.rerender();
          };
        }

        container.querySelectorAll('[data-popt]').forEach(btn => {
          btn.onclick = () => {
            if (bState.puzzleChosen !== null) return;
            const list = getActivePuzzleList();
            const p = list[bState.puzzleIdx % list.length];
            const choices = p.customChoices || p.choices;
            const idx = Number(btn.dataset.popt);
            bState.puzzleChosen = idx;
            bState.puzzleAnswered++;
            if (choices[idx] && choices[idx].isBlind) {
              bState.puzzleScore++;
              recordProgress({ expGain: 15, masteryDrugs: [p.drugId], clearMistakeDrugId: p.drugId });
            } else {
              const blind = choices.find(c => c.isBlind);
              recordProgress({
                expGain: 0,
                addMistake: { drugId: p.drugId, bugId: blind ? blind.bugId : 'gnr', encTitle: p.drugId }
              });
            }
            ctx.rerender();
          };
        });

        const nextBtn = container.querySelector('#abPuzzleNext');
        if (nextBtn) {
          nextBtn.onclick = () => {
            bState.puzzleIdx++;
            bState.puzzleChosen = null;
            ctx.rerender();
          };
        }
      }
    }

    return {
      render,
      bind,
      destroy: stopTimer
    };
  }

  window.ANTIBIOTIE_BATTLE = {
    createBattleController,
    ENCOUNTERS,
    CULTURE_DRILLS,
    BLIND_PUZZLES
  };
})();
