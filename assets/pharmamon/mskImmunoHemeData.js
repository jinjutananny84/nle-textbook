/* Pharmamon / Pokedrug — Set 5: MSK, Immunology & Hematology + NSAIDs Expansion (20 Cards #76–#95, 100% Unique Pokémon) */
(function () {
  const D = window.PHARMAMON_DATA;
  if (!D) return;

  D.DRUG_GROUPS.push({
    id: 'msk_immuno',
    label: 'MSK · ภูมิคุ้มกัน & โลหิต (20)',
    color: '#fb923c'
  });

  const MSK_CARDS = [
    {
      id: 'msk-colchicine', num: '76', name: 'Colchicine',
      nickname: 'ดับเกาต์เฉียบพลัน (ท้องเสียเตือนพิษแรกสุด!)',
      pkmRef: 'Cubone', pkmJa: 'カラカラ', group: 'msk_immuno', mech: 'Anti-gout / Microtubule Inhibitor (Tubulin)',
      evoChain: 'msk_gout_bone', evoStage: 1, evoLabel: 'Acute Gout',
      accent: '#f59e0b', secondary: '#fef3c7',
      partner: 'Allopurinol / Febuxostat (คุมกัน flare 3–6 เดือนแรก) · NSAIDs (Pericarditis)',
      emblems: [
        { type: 'gut', x: 110, y: 134, title: 'GI Toxicity (ท้องเสียคือสัญญาณเตือนพิษแรกสุด)', desc: 'ท้องเสีย คลื่นไส้ อาเจียน ปวดท้อง · สูตรปัจจุบันใช้ขนาดต่ำ 1.2 mg ตามด้วย 0.6 mg ใน 1 ชม. แทนการกินจนท้องเสียแบบเก่า' },
        { type: 'cyp', x: 150, y: 86, title: 'ไต & Strong CYP3A4 / P-gp Inhibitors', desc: 'ลดโดสในไต/ตับเสื่อม และห้ามชน Clarithromycin, Azoles, Cyclosporine, Ritonavir (เสี่ยงไขกระดูกฝ่อ/กล้ามเนื้อสลายถึงชีวิต!)' }
      ],
      kills: ['Acute gout flare (ดีสุดภายใน 24–36 ชม. แรก)', 'Gout flare prophylaxis ช่วงเริ่มยาลดยูริก (3–6 เดือน)', 'Acute/Recurrent pericarditis & FMF'],
      traps: ['ห้ามชน Strong CYP3A4 / P-gp inhibitors (Clarithromycin, Itraconazole, Cyclosporine, Ritonavir)!', 'ไตวาย/ตับวายรุนแรงโดยไม่ลดขนาดยา → เสี่ยง Bone marrow suppression & Rhabdomyolysis'],
      pk: 'Metabolize ผ่าน CYP3A4 และขับผ่าน P-gp + ไต · ลดโดสเมื่อไตเสื่อม',
      pearls: 'Cubone ถือกระดูกดับเกาต์ — จำ 3 จุด: ท้องเสียเตือนพิษแรกสุด + ห้ามชน CYP3A4/P-gp (Clarithromycin/Cyclosporine) + ใช้ใน Pericarditis ด้วย!',
      tagTeams: ['msk-gout-proph'], rivals: ['msk-colch-cyp']
    },
    {
      id: 'msk-xoi', num: '77', name: 'Allopurinol & Febuxostat',
      nickname: 'คู่ไฟลดยูริก (HLA-B*58:01 & ห้ามชน Azathioprine!)',
      pkmRef: 'Growlithe & Typhlosion', pkmJa: 'ガーディ & バクフーン', group: 'msk_immuno', mech: 'Xanthine Oxidase Inhibitors (1st-Line ULT)',
      evoChain: 'msk_gout_bone', evoStage: 2, evoLabel: 'Urate-Lowering',
      accent: '#fb923c', secondary: '#ef4444',
      partner: 'Colchicine หรือ Low-dose NSAIDs (คุมกัน flare ช่วง 3–6 เดือนแรก)',
      emblems: [
        { type: 'redskin', x: 148, y: 86, title: 'SJS/TEN & DRESS · HLA-B*58:01 (Allopurinol)', desc: 'ตรวจคัดกรอง HLA-B*58:01 ก่อนเริ่ม Allopurinol ในคนไทย/เอเชีย และเริ่มโดสต่ำ (≤100 mg/d หรือ 50 mg ใน CKD) ค่อย ๆ ไต่' },
        { type: 'heart', x: 72, y: 126, title: 'CV Risk (Febuxostat) & ห้ามชน Azathioprine!', desc: 'Febuxostat มีคำเตือน CV mortality ในโรคหัวใจ · ทั้งคู่ห้ามชน Azathioprine/6-MP (กดไขกระดูกรุนแรงถึงตาย!)' }
      ],
      kills: ['Chronic gout (1st-line ULT — เป้าหมาย Uric < 6 mg/dL หรือ < 5 ใน tophi)', 'ป้องกัน Tumor lysis syndrome (TLS)'],
      traps: ['ห้ามชน Azathioprine / 6-MP (เสี่ยง Pancytopenia ถึงชีวิต!)', 'ห้ามหยุด Allopurinol/Febuxostat หากเกิด gout flare ระหว่างกินต่อเนื่อง — ให้เพิ่มยาต้านอักเสบมาคุม flare แทน'],
      pk: 'Allopurinol เป็น purine analog (เช็ค HLA-B*58:01) · Febuxostat เป็น non-purine (ใช้ใน CKD ได้แต่ระวัง CV)',
      pearls: 'Growlithe (Allo) & Typhlosion (Febux) — จำแม่น: ตรวจ HLA-B*58:01 กัน SJS + Febuxostat ระวังหัวใจ + ห้ามชน Azathioprine เด็ดขาด!',
      tagTeams: ['msk-gout-proph'], rivals: ['msk-xoi-aza']
    },
    {
      id: 'msk-uricosuric', num: '78', name: 'Probenecid & Benzbromarone',
      nickname: 'ปืนฉีดน้ำขับยูริก (ดื่มน้ำเยอะกันนิ่ว · ห้ามชน Aspirin)',
      pkmRef: 'Blastoise', pkmJa: 'カメックス', group: 'msk_immuno', mech: 'Uricosurics (URAT1 Inhibitors)',
      evoChain: 'msk_gout_bone', evoStage: 3, evoLabel: 'Uricosurics',
      accent: '#38bdf8', secondary: '#fef3c7',
      partner: 'ดื่มน้ำปริมาณมาก (+/- ปัสสาวะเป็นด่าง) · Penicillin (Probenecid ยืดระดับยา)',
      emblems: [
        { type: 'kidney', x: 148, y: 106, title: 'Uric Acid Nephrolithiasis (นิ่วยูริก)', desc: 'ห้ามใช้ในผู้มีประวัตินิ่วยูริกหรือสร้างยูริกเกิน · Probenecid ประสิทธิภาพตกมากเมื่อ CrCl < 50 mL/min' },
        { type: 'liver', x: 72, y: 122, title: 'ดื่มน้ำมาก ๆ · พิษตับ (Benzbromarone)', desc: 'ต้องดื่มน้ำเยอะป้องกันตะกอนนิ่ว · Benzbromarone ระวัง Hepatotoxicity' }
      ],
      kills: ['Chronic gout (ทางเลือกในกลุ่ม Under-excretors ที่ทน XOI ไม่ได้)', 'Probenecid: ยับยั้งการขับ Penicillin ทางไตเพื่อยืดระดับยา'],
      traps: ['ห้ามใช้ในผู้มีประวัตินิ่วยูริก', 'Low-dose Aspirin / Salicylates ต้านฤทธิ์ขับยูริกของ Probenecid!'],
      pk: 'ยับยั้ง URAT1 ที่ Proximal tubule ลดการดูดกลับกรดยูริก',
      pearls: 'Blastoise ยิงน้ำขับยูริก — จำ 3 จุด: ดื่มน้ำเยอะกันนิ่วยูริก + Low-dose Aspirin ต้านฤทธิ์ + Probenecid ใช้ไม่ได้ผลเมื่อ CrCl < 50!',
      tagTeams: [], rivals: []
    },
    {
      id: 'msk-bisphos', num: '79', name: 'Alendronate / Risedronate / Zoledronic Acid',
      nickname: 'เกราะกระดูกพรุน (นั่งตรง 30–60 นาที · ระวัง ONJ & ต้นขาร้าว)',
      pkmRef: 'Marowak', pkmJa: 'ガラガラ', group: 'msk_immuno', mech: 'Bisphosphonates (Osteoclast Apoptosis)',
      evoChain: 'msk_gout_bone', evoStage: 4, evoLabel: 'Anti-Resorptive',
      accent: '#eab308', secondary: '#f8fafc',
      partner: 'Calcium + Vitamin D (กินแยกเวลากับยากิน Bisphosphonate)',
      emblems: [
        { type: 'hourglass', x: 148, y: 86, title: 'กินท้องว่าง + นั่งตัวตรง 30–60 นาที', desc: 'ดูดซึม < 1% ต้องกินตอนตื่นนอนกับน้ำเปล่าเต็มแก้ว แล้วนั่ง/ยืนตัวตรง 30–60 นาที กัน Pill esophagitis!' },
        { type: 'marrow', x: 74, y: 134, title: 'ONJ (กรามผุ) & Atypical Femur Fx', desc: 'ตรวจฟันก่อนเริ่มยา · ใช้ต่อเนื่อง 3–5 ปีประเมิน Drug holiday กันกระดูกต้นขาร้าว · เลี่ยงเมื่อ eGFR < 30–35' }
      ],
      kills: ['Osteoporosis (1st-line ทั้งหลังหมดประจำเดือน ชาย และ Steroid-induced)', 'Paget disease of bone', 'Hypercalcemia of malignancy / Bone metastasis (Zoledronic IV)'],
      traps: ['กินพร้อมอาหาร/นม/แคลเซียม/เหล็ก → แทบไม่ดูดซึม!', 'ห้ามใช้ในผู้มีโรคหลอดอาหาร/นั่งตัวตรงไม่ได้ หรือ eGFR < 30–35 mL/min'],
      pk: 'จับ Hydroxyapatite ยับยั้ง Farnesyl pyrophosphate synthase ใน Osteoclasts · Zoledronic IV ระวัง Flu-like & Hypocalcemia',
      pearls: 'Marowak เสริมกระดูกพรุน — จำ 3 กิมมิค: นั่งตรง 30–60 นาที (Esophagitis) + ขากรรไกรผุ (ONJ) + กระดูกต้นขาร้าว (Atypical Fx)!',
      tagTeams: [], rivals: []
    },
    {
      id: 'msk-mtx', num: '80', name: 'Methotrexate (MTX)',
      nickname: 'ราชาเสาหลัก RA (กินสัปดาห์ละครั้ง + Folic Acid · ห้ามคนท้อง!)',
      pkmRef: 'Nidoking', pkmJa: 'ニドキング', group: 'msk_immuno', mech: 'csDMARD (DHFR / AICAR Inh → Adenosine↑)',
      evoChain: 'msk_dmard', evoStage: 1, evoLabel: 'Anchor DMARD',
      accent: '#c084fc', secondary: '#f43f5e',
      partner: 'Folic acid (เสริมทุกสัปดาห์ลดพิษ) · Leucovorin (Rescue)',
      emblems: [
        { type: 'hourglass', x: 148, y: 84, title: 'Once WEEKLY + Folic Acid', desc: 'ใน RA/Psoriasis กิน "สัปดาห์ละ 1 ครั้ง" เท่านั้น! สั่งผิดเป็นวันละครั้งถึงชีวิต + เสริม Folic acid วันอื่นที่ไม่ตรงวันกิน MTX' },
        { type: 'lungs', x: 72, y: 112, title: 'ปอด ตับ และไขกระดูก', desc: 'Interstitial pneumonitis / Pulmonary fibrosis, Hepatotoxicity, Pancytopenia (เช็ค CBC/LFT/Cr เป็นระยะ)' },
        { type: 'preg', x: 146, y: 140, title: 'Teratogen แรง (ห้ามหญิงตั้งครรภ์)', desc: 'ห้ามเด็ดขาดในหญิงตั้งครรภ์และให้นมบุตร (Abortifacient)' }
      ],
      kills: ['Rheumatoid arthritis (1st-line Anchor DMARD)', 'Psoriasis / Psoriatic arthritis / Vasculitis', 'Ectopic pregnancy & เคมีบำบัดบางชนิด'],
      traps: ['ห้ามชน TMP-SMX (เสริมฤทธิ์ต้านโฟเลต เกิด Pancytopenia รุนแรง!)', 'แอลกอฮอล์เพิ่มพิษตับ · High-dose NSAIDs ลดการขับ MTX ทางไต'],
      pk: 'กินสัปดาห์ละครั้ง (Once weekly) · ขับทางไต · Rescue toxicity ด้วย Leucovorin (Folinic acid)',
      pearls: 'Nidoking เสาหลัก RA — จำแม่น: "สัปดาห์ละ 1 ครั้ง + Folic acid" + พิษปอด/ตับ/ไขกระดูก + ห้ามคนท้อง + ห้ามชน TMP-SMX!',
      tagTeams: ['msk-ra-combo'], rivals: ['msk-mtx-tmpsmx']
    },
    {
      id: 'msk-hcq', num: '81', name: 'Hydroxychloroquine (HCQ)',
      nickname: 'คู่บุญ SLE ปลอดภัยในครรภ์ (ตรวจตา Bull\'s-Eye!)',
      pkmRef: 'Golduck', pkmJa: 'ゴルダック', group: 'msk_immuno', mech: 'Antimalarial / csDMARD (TLR7/9 Inh)',
      evoChain: 'msk_dmard', evoStage: 2, evoLabel: 'SLE Anchor',
      accent: '#38bdf8', secondary: '#5eead4',
      partner: 'ตรวจจอประสาทตา (OCT / Visual Field) · MTX+SSZ (Triple therapy RA)',
      emblems: [
        { type: 'eye', x: 148, y: 84, title: 'Bull\'s-Eye Maculopathy (Retinopathy)', desc: 'คุมโดส ≤5 mg/kg/day (actual BW) และตรวจตา Baseline + ประจำปีหลังใช้ครบ 5 ปี กันตาบอดถาวร!' },
        { type: 'shield', x: 74, y: 132, title: '1st-Line SLE · ปลอดภัยในหญิงตั้งครรภ์', desc: 'แนะนำในผู้ป่วย SLE เกือบทุกรายและควรให้ต่อเนื่องระหว่างตั้งครรภ์' }
      ],
      kills: ['SLE (ลดการกำเริบและอัตราการตาย — ปลอดภัยในครรภ์!)', 'Rheumatoid arthritis (mild / Triple therapy)', 'Malaria (พื้นที่ที่ยังไว)'],
      traps: ['โรคจอประสาทตาเดิมโดยไม่ตรวจติดตาม', 'ระวัง QT prolongation / Cardiomyopathy เมื่อใช้ร่วมกับยาที่ยืด QT'],
      pk: 'เพิ่ม pH ใน Endosome/Lysosome ลดการสร้าง Interferon · สะสมในเนื้อเยื่อจอประสาทตาเมื่อใช้นาน',
      pearls: 'Golduck ตาเรืองแสง — จำ 2 อย่างของ HCQ: ปลอดภัยในคนท้อง (ยาคู่บุญ SLE) + ตรวจจอประสาทตากัน Bull\'s-eye maculopathy!',
      tagTeams: [], rivals: []
    },
    {
      id: 'msk-ssz-lef', num: '82', name: 'Sulfasalazine (SSZ) & Leflunomide (LEF)',
      nickname: 'คู่ไฟ DMARDs (SSZ ฉี่ส้ม · LEF ห้ามท้องต้อง Washout!)',
      pkmRef: 'Ponyta & Rapidash', pkmJa: 'ポニータ & ギャロップ', group: 'msk_immuno', mech: 'csDMARDs (5-ASA / DHODH Inhibitor)',
      evoChain: 'msk_dmard', evoStage: 3, evoLabel: 'Alternative csDMARDs',
      accent: '#fb923c', secondary: '#f43f5e',
      partner: 'Folic acid (คู่ SSZ) · Cholestyramine (Washout สำหรับ LEF ก่อนตั้งครรภ์)',
      emblems: [
        { type: 'orangedrop', x: 72, y: 106, title: 'SSZ: ปัสสาวะสีส้ม + Sulfa / G6PD', desc: 'ทำฉี่/คอนแทคเลนส์สีส้มเหลือง, Oligospermia ชั่วคราวในผู้ชาย, Hemolysis ใน G6PD (ปลอดภัยในหญิงตั้งครรภ์!)' },
        { type: 'preg', x: 148, y: 106, title: 'LEF: ห้ามท้อง + ล้างด้วย Cholestyramine', desc: 'Half-life ยาวมากจาก Enterohepatic circulation — ก่อนตั้งครรภ์ต้องทำ Washout ด้วย Cholestyramine!' }
      ],
      kills: ['Sulfasalazine: RA, Peripheral SpA, Ulcerative colitis (IBD)', 'Leflunomide: RA, Psoriatic arthritis'],
      traps: ['Leflunomide ห้ามในหญิงตั้งครรภ์/โรคตับรุนแรง (ต้อง Washout!)', 'Sulfasalazine ห้ามในผู้แพ้ Sulfa/Salicylate รุนแรง'],
      pk: 'SSZ แตกตัวเป็น 5-ASA + Sulfapyridine · LEF ยับยั้ง DHODH ลด Pyrimidine synthesis',
      pearls: 'Ponyta (SSZ ฉี่ส้ม/G6PD/ปลอดภัยในครรภ์) & Rapidash (LEF ห้ามท้อง/ค้างนาน/ต้องล้างด้วย Cholestyramine)!',
      tagTeams: [], rivals: []
    },
    {
      id: 'msk-relax', num: '83', name: 'Orphenadrine / Tolperisone / Baclofen / Tizanidine',
      nickname: 'โคอาล่าคลายกล้ามเนื้อ (ง่วงทั้งกลุ่ม · ห้ามหยุด Baclofen กะทันหัน!)',
      pkmRef: 'Komala', pkmJa: 'ネッコアラ', group: 'msk_immuno', mech: 'Centrally Acting Skeletal Muscle Relaxants',
      evoChain: 'msk_dmard', evoStage: 4, evoLabel: 'Muscle Relaxants',
      accent: '#a78bfa', secondary: '#cbd5e1',
      partner: 'Paracetamol หรือ NSAIDs ระยะสั้นใน Acute muscle spasm',
      emblems: [
        { type: 'sedation', x: 148, y: 86, title: 'Sedation & Anticholinergic (Orphenadrine)', desc: 'ง่วงซึมทั้งกลุ่ม · Orphenadrine มีฤทธิ์ Anticholinergic สูง (ปากแห้ง สับสน หกล้ม — เลี่ยงในผู้สูงอายุ!)' },
        { type: 'hourglass', x: 74, y: 134, title: 'ห้ามหยุด Baclofen กะทันหัน & Tizanidine × Cipro', desc: 'หยุด Baclofen ทันทีเสี่ยงชัก/ไข้สูง/สับสน · Tizanidine ห้ามชน Ciprofloxacin/Fluvoxamine (ความดันตกหนัก!)' }
      ],
      kills: ['Acute muscle spasm / ปวดคอ-หลังตึง (Orphenadrine, Tolperisone, Tizanidine)', 'Spasticity จาก Stroke/SCI/MS (Baclofen = GABA-B, Tizanidine = α2)'],
      traps: ['ห้ามใช้ Ciprofloxacin หรือ Fluvoxamine คู่ Tizanidine (CYP1A2 inhibition ความดันตกรุนแรง!)', 'แอลกอฮอล์/Opioids/BZD เสริมฤทธิ์กด CNS'],
      pk: 'Baclofen (GABA-B agonist) · Tizanidine (α2 agonist, CYP1A2) · Orphenadrine (Anticholinergic)',
      pearls: 'Komala หลับกอดไม้ — จำ 3 ตัวเด่น: Orphenadrine (ปากแห้ง/เลี่ยงคนแก่) · Baclofen (ห้ามหยุดกะทันหัน) · Tizanidine (ห้ามชน Cipro)!',
      tagTeams: [], rivals: ['msk-tiza-cipro']
    },
    {
      id: 'msk-cni', num: '84', name: 'Tacrolimus & Cyclosporine (CNI)',
      nickname: 'ยักษ์เหล็กกด IL-2 (พิษไต+CYP3A4 · แยกเหงือกบวม vs เบาหวาน)',
      pkmRef: 'Metagross', pkmJa: 'メタグロス', group: 'msk_immuno', mech: 'Calcineurin Inhibitors (IL-2 Block)',
      evoChain: 'msk_immuno_bio', evoStage: 1, evoLabel: 'Calcineurin Inh',
      accent: '#38bdf8', secondary: '#f8fafc',
      partner: 'MMF + Prednisolone (Triple maintenance ใน Transplant)',
      emblems: [
        { type: 'kidney', x: 74, y: 130, title: 'Nephrotoxicity & CYP3A4 (TDM Trough)', desc: 'หด Afferent arteriole ทำให้ไตวาย + ความดันสูง + K⁺ สูง + Mg²⁺ ต่ำ · ต้องเจาะ Trough level เสมอ!' },
        { type: 'cyp', x: 148, y: 92, title: 'Cyclosporine (เหงือก/ขนดก) vs Tacrolimus (เบาหวาน/สั่น)', desc: 'Cyclosporine เด่นเหงือกบวม ขนดก ไขมันสูง · Tacrolimus เด่นเบาหวาน (NODAT) และมือสั่น/ชัก (ไม่เหงือกบวม!)' }
      ],
      kills: ['ป้องกันการปฏิเสธอวัยวะปลูกถ่าย (Solid organ & HSCT)', 'Lupus nephritis, Nephrotic syndrome, Severe psoriasis/AD'],
      traps: ['CYP3A4 inhibitors (Azoles, Macrolides, Diltiazem, Grapefruit) → ระดับยาพุ่งไตวาย!', 'CYP3A4 inducers (Rifampicin, CBZ, Phenytoin) → ระดับยาตกจนปฏิเสธอวัยวะ!'],
      pk: 'Tacrolimus จับ FKBP12 · Cyclosporine จับ Cyclophilin → ยับยั้ง Calcineurin/NFAT → ลด IL-2 · Narrow TI',
      pearls: 'Metagross บล็อก IL-2 — พิษไต+CYP3A4 ทั้งคู่ แต่แยกข้อสอบง่ายมาก: Cyclosporine = เหงือกบวม+ขนดก vs Tacrolimus = เบาหวาน+มือสั่น!',
      tagTeams: ['msk-transplant-trio'], rivals: ['msk-cni-cyp']
    },
    {
      id: 'msk-mmf-aza', num: '85', name: 'Mycophenolate Mofetil (MMF) & Azathioprine (AZA)',
      nickname: 'ผีน้อยกดเม็ดเลือดขาว (MMF ห้ามท้อง · AZA ห้ามชน Allopurinol!)',
      pkmRef: 'Mimikyu', pkmJa: 'ミミッキュ', group: 'msk_immuno', mech: 'Antimetabolite Immunosuppressants',
      evoChain: 'msk_immuno_bio', evoStage: 2, evoLabel: 'Antimetabolites',
      accent: '#c084fc', secondary: '#fef08a',
      partner: 'CNI + Steroid (Transplant) · HCQ + Steroid (Lupus nephritis)',
      emblems: [
        { type: 'marrow', x: 74, y: 126, title: 'Myelosuppression (CBC) & TPMT (AZA)', desc: 'กดไขกระดูก/เม็ดเลือดขาวต่ำทั้งคู่ · AZA ทำลายผ่าน TPMT และ Xanthine oxidase' },
        { type: 'preg', x: 148, y: 92, title: 'MMF ห้ามท้อง/ท้องเสีย · AZA ห้ามชน Allopurinol', desc: 'MMF เป็น Teratogen แรง (วางแผนท้องให้สลับเป็น AZA!) · AZA ห้ามชน Allopurinol/Febuxostat (พังไขกระดูกถึงตาย!)' }
      ],
      kills: ['Transplant rejection prophylaxis', 'Lupus nephritis (MMF 1st-line · สลับเป็น AZA เมื่อตั้งครรภ์)', 'Myasthenia gravis, IBD, Autoimmune hepatitis (AZA)'],
      traps: ['ห้ามใช้ Azathioprine ร่วมกับ Allopurinol/Febuxostat (เสี่ยง Pancytopenia ถึงชีวิต!)', 'ห้ามใช้ MMF ในหญิงตั้งครรภ์ · ยาลดกรด Mg/Al ลดการดูดซึม MMF'],
      pk: 'MMF ยับยั้ง IMP dehydrogenase (จำเพาะ B/T cell) · AZA → 6-MP ยับยั้ง Purine synthesis',
      pearls: 'Mimikyu กดเม็ดเลือดขาว — จำจุดสลับออกสอบ: MMF ห้ามท้อง+ท้องเสีย (ท้องให้เปลี่ยนเป็น AZA) ส่วน AZA ห้ามชน Allopurinol!',
      tagTeams: ['msk-transplant-trio'], rivals: ['msk-xoi-aza']
    },
    {
      id: 'msk-biologics', num: '86', name: 'TNF-i (Infliximab / Adalimumab / Etanercept) & Rituximab',
      nickname: 'นักรบเหล็กชีววัตถุ (คัดกรอง TB & HBV · ห้ามวัคซีนเชื้อเป็น!)',
      pkmRef: 'Scizor', pkmJa: 'ハッサム', group: 'msk_immuno', mech: 'Biologic DMARDs (Anti-TNFα / Anti-CD20)',
      evoChain: 'msk_immuno_bio', evoStage: 3, evoLabel: 'Biologics',
      accent: '#f87171', secondary: '#e2e8f0',
      partner: 'Methotrexate (คู่ TNF-i ใน RA ลดการสร้าง anti-drug antibodies)',
      emblems: [
        { type: 'lungs', x: 74, y: 106, title: 'Latent TB Reactivation (TNF-i)', desc: 'บังคับคัดกรอง Latent TB (IGRA/TST + CXR) ก่อนเริ่ม TNF-i ทุกครั้ง! (ไม่ใช้ Etanercept ใน IBD)' },
        { type: 'liver', x: 148, y: 106, title: 'HBV Reactivation (Rituximab) & ห้าม Live Vaccines', desc: 'Rituximab (Anti-CD20) เสี่ยง HBV กำเริบรุนแรง (เช็ค HBsAg/anti-HBc) และห้ามฉีด Live vaccines ทุกราย!' }
      ],
      kills: ['TNF-i: RA, Ankylosing spondylitis, Psoriatic arthritis, IBD (เฉพาะ mAb ไม่ใช้ Etanercept)', 'Rituximab: B-cell lymphoma, Refractory RA, ANCA vasculitis, ITP/AIHA'],
      traps: ['ห้ามฉีด Live vaccines (MMR, Varicella, BCG)!', 'ห้ามเริ่มโดยไม่คัดกรอง Latent TB และ HBV · TNF-i ห้ามใน Severe CHF (NYHA III–IV)'],
      pk: 'ให้ Premedication (PCM + Antihistamine +/- Steroid) ก่อนฉีด Rituximab กัน Infusion reaction',
      pearls: 'Scizor อาวุธชีววัตถุ — ก่อนฉีดต้องเช็ค 2 โรค (TB ใน TNF-i + HBV ใน Rituximab) และห้ามวัคซีนเชื้อเป็นเด็ดขาด!',
      tagTeams: ['msk-ra-combo'], rivals: ['msk-bio-livevac']
    },
    {
      id: 'heme-iron', num: '87', name: 'Ferrous Sulfate / Ferrous Fumarate & IV Iron',
      nickname: 'งูเหล็กแก้ซีด IDA (คู่ Vit C · อึดำท้องผูก · ห่างนม/ชา/T4)',
      pkmRef: 'Steelix', pkmJa: 'ハガネール', group: 'msk_immuno', mech: 'Hematinics (Heme / Hemoglobin Synthesis)',
      evoChain: 'heme_squad', evoStage: 1, evoLabel: 'Iron Therapy',
      accent: '#94a3b8', secondary: '#fbbf24',
      partner: 'Vitamin C (เพิ่มดูดซึม) · Deferoxamine (Antidote Overdose) · EPO (CKD)',
      emblems: [
        { type: 'gut', x: 74, y: 126, title: 'อึดำ / ท้องผูก + กินคู่ Vitamin C', desc: 'อุจจาระสีดำ (แจ้งคนไข้ล่วงหน้า!) · กินวันเว้นวันหรือคู่ Vit C เพิ่มดูดซึม · Overdose ในเด็กแก้ด้วย Deferoxamine!' },
        { type: 'nomilk', x: 148, y: 92, title: 'ห่างนม ชา กาแฟ FQ / Tetra / T4', desc: 'เกิด Chelation ขวางดูดซึม ต้องเว้นห่าง Tetracyclines, Fluoroquinolones, Levothyroxine, Bisphosphonates ≥2–4 ชม.' }
      ],
      kills: ['Iron deficiency anemia (IDA — ให้ต่อ 3–6 เดือนหลัง Hb ปกติเพื่อเติม Ferritin store)', 'IV Iron: ทนยากินไม่ได้, ดูดซึมผิดปกติ, หรือ CKD ที่ได้ EPO'],
      traps: ['กินพร้อมนม ชา กาแฟ ยาลดกรด/PPI หรือ Tetracycline/FQ/Levothyroxine!', 'Iron poisoning ในเด็ก (เลือดออก GI + Metabolic acidosis + ช็อก) → Antidote = Deferoxamine'],
      pk: 'ดูดซึมดีสุดในสภาวะกรด/ท้องว่าง (หรือกินวันเว้นวันลด GI SE และลด Hepcidin)',
      pearls: 'Steelix เติมเหล็กแก้ซีด — จำ 3 จุด: อึดำท้องผูก + คู่ส้ม Vit C + ห่างนม/ชา/FQ/Tetra/T4 (และ Antidote คือ Deferoxamine)!',
      tagTeams: ['heme-epo-iron'], rivals: ['heme-iron-chel']
    },
    {
      id: 'heme-folate-b12', num: '88', name: 'Folic Acid & Vitamin B12',
      nickname: 'คู่หูแก้ซีดเม็ดโต (ห้าม Folate เดี่ยวบังประสาท B12!)',
      pkmRef: 'Happiny & Cresselia', pkmJa: 'ピンプク & クレセリア', group: 'msk_immuno', mech: 'DNA Synthesis & Myelin Cofactors',
      evoChain: 'heme_squad', evoStage: 2, evoLabel: 'Megaloblastic Anemia',
      accent: '#f472b6', secondary: '#fde047',
      partner: 'เช็ค K⁺ ช่วงแรกที่เริ่มรักษาซีดรุนแรง · Methotrexate (เสริม Folic acid)',
      emblems: [
        { type: 'nerve', x: 148, y: 96, title: 'B12: ประสาทไขสันหลัง (ห้าม Folate บัง!)', desc: 'จุดดักข้อสอบ! ห้ามให้ Folic acid เดี่ยวรักษา Megaloblastic anemia ก่อนตัดขาด B12 เพราะแก้ซีดได้แต่ประสาทยังพังถาวร (SCD)!' },
        { type: 'shield', x: 74, y: 126, title: 'Folate กัน NTD · B12 แก้พิษ Cyanide', desc: 'Folate ป้องกัน Neural tube defect ในครรภ์ · Hydroxocobalamin IV ขนาดสูงเป็น Antidote ของ Cyanide poisoning!' }
      ],
      kills: ['Megaloblastic anemia (Folate & B12 / Pernicious anemia)', 'Folate: ป้องกัน NTD, Thalassemia, คู่ MTX', 'Hydroxocobalamin IV: Cyanide poisoning antidote'],
      traps: ['ให้ Folic acid เดี่ยวโดยไม่เช็ค/ให้ B12 ร่วม → Masking of B12 neuropathy!', 'ช่วงแรกหลังเริ่มรักษาซีดรุนแรงระวัง Hypokalemia (K⁺ ไหลเข้าเซลล์ใหม่เร็ว)'],
      pk: 'B12 ใน Pernicious anemia/ตัดกระเพาะให้ฉีด IM หรือกินขนาดสูง · ยาที่ทำขาด B12/Folate: Metformin, PPI, Phenytoin, MTX, TMP-SMX',
      pearls: 'Happiny (Folate กัน NTD) & Cresselia (B12 คุ้มครองเส้นประสาท) — จำกฎเหล็ก: ห้ามให้ Folate เดี่ยวบังอาการประสาทของ B12!',
      tagTeams: [], rivals: ['heme-folate-b12-trap']
    },
    {
      id: 'heme-epo', num: '89', name: 'Epoetin Alfa & Darbepoetin Alfa (EPO / ESA)',
      nickname: 'เสือสายฟ้าปลุกไขกระดูก (เช็คเหล็กพอ · ระวัง HTN & ลิ่มเลือด)',
      pkmRef: 'Raikou', pkmJa: 'ライコウ', group: 'msk_immuno', mech: 'Erythropoiesis-Stimulating Agents (EPO-R)',
      evoChain: 'heme_squad', evoStage: 3, evoLabel: 'ESA / CKD Anemia',
      accent: '#facc15', secondary: '#38bdf8',
      partner: 'Oral / IV Iron supplements (ต้องมี Iron store พอจึงจะได้ผล!)',
      emblems: [
        { type: 'heart', x: 148, y: 92, title: 'HTN & Thrombosis (อย่าดัน Hb > 12–13)', desc: 'ความดันพุ่งพบบ่อยที่สุด + เสี่ยง Stroke/MI/DVT/AVF thrombosis หากดัน Hb สูงเกินเป้า (CKD คุม ~10–11.5 g/dL)' },
        { type: 'shield', x: 74, y: 132, title: 'ต้องมีธาตุเหล็ก (Iron) เพียงพอ!', desc: 'สาเหตุอันดับ 1 ของการไม่ตอบสนองต่อ EPO คือขาดธาตุเหล็ก (ตรวจ TSAT/Ferritin ก่อนเสมอ)' }
      ],
      kills: ['Anemia of Chronic Kidney Disease (CKD)', 'Chemotherapy-induced anemia (เฉพาะกลุ่มตามข้อบ่งใช้)'],
      traps: ['Uncontrolled hypertension (ห้ามเริ่มจนกว่าจะคุมความดัน!)', 'ดัน Hb สูงเกิน 12–13 g/dL เพิ่มอัตราตายและลิ่มเลือดอุดตัน'],
      pk: 'Darbepoetin ค่าครึ่งชีวิตยาวกว่า Epoetin ฉีดห่างกว่า · ระวัง Pure red cell aplasia (PRCA) จาก anti-EPO Ab (พบน้อย)',
      pearls: 'Raikou ปลุกเม็ดเลือดแดงใน CKD — จำ 3 จุด: เช็ค Iron ให้พอก่อน + คุมความดัน (HTN) + อย่าดัน Hb เกิน 12 กันลิ่มเลือด!',
      tagTeams: ['heme-epo-iron'], rivals: []
    },
    {
      id: 'heme-gcsf', num: '90', name: 'Filgrastim & Pegfilgrastim (G-CSF)',
      nickname: 'นักสู้ปั๊ม Neutrophil (ปวดกระดูก · เว้น 24 ชม. หลังคีโม!)',
      pkmRef: 'Hitmonlee', pkmJa: 'サワムラー', group: 'msk_immuno', mech: 'Granulocyte Colony-Stimulating Factor',
      evoChain: 'heme_squad', evoStage: 4, evoLabel: 'Neutrophil Boost',
      accent: '#fbbf24', secondary: '#b45309',
      partner: 'Paracetamol หรือ Loratadine (บรรเทาอาการปวดกระดูกจาก G-CSF)',
      emblems: [
        { type: 'marrow', x: 74, y: 128, title: 'Bone Pain (ปวดกระดูกพบบ่อยสุด)', desc: 'ปวดกระดูก/เมื่อยกล้ามเนื้อพบบ่อยมาก (แก้ด้วย PCM/Loratadine) + ระวัง Splenic rupture หากปวดท้องซ้ายบนร้าวไหล่ซ้าย!' },
        { type: 'hourglass', x: 148, y: 90, title: 'เว้น ≥ 24 ชม. หลังคีโม!', desc: 'ห้ามฉีดวันเดียวกับยาเคมีบำบัด (เซลล์ที่ถูกกระตุ้นให้แบ่งตัวจะไวต่อคีโมจนเม็ดเลือดขาวตกหนักกว่าเดิม!)' }
      ],
      kills: ['ป้องกันและลดระยะเวลา Febrile Neutropenia (FN) หลังเคมีบำบัด', 'Severe chronic/congenital neutropenia', 'Stem cell mobilization'],
      traps: ['ห้ามฉีดพร้อมวันให้ยาเคมีบำบัด (ต้องเว้นอย่างน้อย 24 ชม. หลังคีโม!)'],
      pk: 'ฉีด SC · Pegfilgrastim ฉีดครั้งเดียวต่อรอบคีโม',
      pearls: 'Hitmonlee ปั๊ม Neutrophil — จำ 3 กิมมิค: ปวดกระดูก (ให้ Loratadine/PCM) + เว้น ≥24 ชม. หลังคีโม + ระวังม้ามแตก (ปวดท้องซ้ายบน)!',
      tagTeams: [], rivals: []
    },
    {
      id: 'msk-nsaid-nonsel', num: '91', name: 'Ibuprofen / Naproxen / Diclofenac / Mefenamic Acid',
      nickname: 'สายหิน Non-Selective NSAIDs (Naproxen เสี่ยงหัวใจต่ำสุด)',
      pkmRef: 'Graveler', pkmJa: 'ゴローン', group: 'msk_immuno', mech: 'Non-selective COX-1 & COX-2 Inhibitors',
      evoChain: 'msk_nsaids_tree', evoStage: 1, evoLabel: 'Non-Selective',
      accent: '#a8a29e', secondary: '#4ade80',
      partner: 'PPI (Omeprazole) ในผู้เสี่ยงเลือดออก GI (อายุ >65, เคยมีแผล, คู่ Steroid/Aspirin)',
      emblems: [
        { type: 'gut', x: 74, y: 126, title: 'แผลกระเพาะ & Triple Whammy AKI', desc: 'บล็อก COX-1 ทำแผลกระเพาะ + หด afferent arteriole ไต · ห้ามไตรมาส 3 (ปิด PDA ก่อนกำหนด!)' },
        { type: 'heart', x: 148, y: 92, title: 'Naproxen เสี่ยง CV ต่ำสุด · Ibuprofen ชน Aspirin', desc: 'Naproxen ปลอดภัยต่อหัวใจที่สุดในกลุ่ม NSAIDs · Ibuprofen แย่งจับ COX-1 ลดฤทธิ์ Low-dose Aspirin!' }
      ],
      kills: ['Acute MSK pain / Sprain / Strain', 'Osteoarthritis, Acute gout, Ankylosing spondylitis (1st-line)', 'Dysmenorrhea (Mefenamic/Ibuprofen/Naproxen)'],
      traps: ['Triple Whammy (ACEi/ARB + Diuretic + NSAID) → ไตวายเฉียบพลัน!', 'ห้ามในหญิงตั้งครรภ์ตั้งแต่ 20 สัปดาห์โดยเฉพาะไตรมาส 3 · ระวังกระตุ้นหอบหืด (AERD)'],
      pk: 'Naproxen CV risk ต่ำสุด · Diclofenac CV risk สูงกว่า · กิน Aspirin ก่อน Ibuprofen ≥30 นาที',
      pearls: 'Graveler ตัวหลักปวดข้อ/กล้ามเนื้อ — จำ Naproxen เสี่ยง CV ต่ำสุด + Ibuprofen แย่งจับ Aspirin + ห้ามไตรมาส 3!',
      tagTeams: [], rivals: []
    },
    {
      id: 'msk-nsaid-potent', num: '92', name: 'Ketorolac & Indomethacin',
      nickname: 'ยักษ์หินสายแรง (Ketorolac ≤5 วัน · Indomethacin ปิด PDA)',
      pkmRef: 'Tyranitar', pkmJa: 'バンギラス', group: 'msk_immuno', mech: 'Potent Non-selective NSAIDs',
      evoChain: 'msk_nsaids_tree', evoStage: 2, evoLabel: 'High-Potency',
      accent: '#4ade80', secondary: '#f43f5e',
      partner: 'Paracetamol หรือ Opioids (Multimodal analgesia ลดปริมาณ Opioid หลังผ่าตัด)',
      emblems: [
        { type: 'hourglass', x: 148, y: 88, title: 'Ketorolac จำกัด ≤ 5 วันเท่านั้น!', desc: 'ระงับปวดแรงระดับใกล้ Opioid (ไม่กดหายใจ) แต่ห้ามใช้รวมฉีด+กินเกิน 5 วันเด็ดขาด เสี่ยงเลือดออก GI/ไตวายสูงมาก!' },
        { type: 'heart', x: 74, y: 128, title: 'Indomethacin: ปิด PDA & CNS SE สูง', desc: 'ใช้ปิด Patent ductus arteriosus ในทารกคลอดก่อนกำหนด & ดับเกาต์ · เลี่ยงในผู้สูงอายุ (ปวดหัว/มึนงง/สับสนสูง)' }
      ],
      kills: ['Ketorolac (IV/IM/PO): ปวดเฉียบพลันรุนแรงระยะสั้น เช่น Renal colic, ปวดหลังผ่าตัด', 'Indomethacin: Acute gout, AS, ปิด PDA ในทารกคลอดก่อนกำหนด'],
      traps: ['ห้ามใช้ Ketorolac เกิน 5 วัน หรือใช้ร่วมกับ NSAIDs ตัวอื่น!', 'Indomethacin เลี่ยงในผู้สูงอายุ (Beers Criteria)'],
      pk: 'Ketorolac max 5 days total · Indomethacin มี Frontal headache / CNS toxicity เด่น',
      pearls: 'Tyranitar สายแรงเฉพาะกิจ — จำแม่น: Ketorolac "ห้ามเกิน 5 วัน" · Indomethacin "ปิด PDA แต่มึนหัวแรง (ห้ามคนแก่)"!',
      tagTeams: [], rivals: []
    },
    {
      id: 'msk-cox2', num: '93', name: 'Celecoxib / Etoricoxib (COX-2) & Meloxicam',
      nickname: 'เกราะถนอมกระเพาะ (แต่เสี่ยงลิ่มเลือดหัวใจ & ไตยังพังเท่าเดิม!)',
      pkmRef: 'Rhydon', pkmJa: 'サイドン', group: 'msk_immuno', mech: 'Selective / Preferential COX-2 Inhibitors',
      evoChain: 'msk_nsaids_tree', evoStage: 3, evoLabel: 'COX-2 Selective',
      accent: '#fb7185', secondary: '#94a3b8',
      partner: 'ทางเลือกในกลุ่มเสี่ยงแผลกระเพาะสูงที่ไม่มีโรคหัวใจ',
      emblems: [
        { type: 'heart', x: 148, y: 88, title: 'CV Risk พุ่ง! (ห้าม CAD/CABG/Stroke)', desc: 'ลด PGI2 โดยไม่ลด TXA2 เสียสมดุลไปทางเกิดลิ่มเลือด MI/Stroke สูงกว่า Non-selective · Etoricoxib ดันความดันเด่น' },
        { type: 'kidney', x: 74, y: 130, title: 'ไตยังพังเท่าเดิม + Sulfa (Celecoxib)', desc: 'จุดดักข้อสอบ: ไตยังคงพึ่ง COX-2 จึงเสี่ยง AKI/HTN เท่ากลุ่มอื่น! และ Celecoxib มีโครงสร้าง Sulfonamide' }
      ],
      kills: ['OA, RA, AS, Acute gout (Etoricoxib)', 'ลดแผลกระเพาะและไม่ต้านเกล็ดเลือด (COX-1 ยังทำงาน)'],
      traps: ['ห้ามในผู้ป่วย CAD / Post-MI / CABG / Stroke / Uncontrolled HTN!', 'ห้ามในผู้แพ้ Sulfa รุนแรง (Celecoxib) และยังเสี่ยง AKI ใน CKD!'],
      pk: 'ไม่ยับยั้งเกล็ดเลือด (ไม่ช่วยป้องกันโรคหัวใจ) · GI-sparing แต่ไม่ Renal-sparing!',
      pearls: 'Rhydon ถนอมกระเพาะได้จริง — แต่จุดดักข้อสอบ 3 จุดคือ: เสี่ยง MI/Stroke + ไตยังพังเท่าเดิม + Celecoxib แพ้ Sulfa!',
      tagTeams: [], rivals: ['msk-cox2-cv']
    },
    {
      id: 'msk-topical', num: '94', name: 'Topical Diclofenac Gel & Piroxicam Gel',
      nickname: 'ยาทาข้อเข่า/มือ (1st-Line OA ผู้สูงอายุ ปลอดภัยกระเพาะ-ไต)',
      pkmRef: 'Sandshrew', pkmJa: 'サンド', group: 'msk_immuno', mech: 'Topical NSAIDs (Local COX Inhibition)',
      evoChain: 'msk_nsaids_tree', evoStage: 4, evoLabel: 'Topical 1st-Line',
      accent: '#fde047', secondary: '#34d399',
      partner: 'กายภาพบำบัด / ลดน้ำหนัก / Paracetamol (ใน Knee OA)',
      emblems: [
        { type: 'shield', x: 148, y: 96, title: '1st-Line Knee/Hand OA (ผู้สูงอายุ)', desc: 'ดูดซึมเข้ากระแสเลือดน้อยมาก ปลอดภัยต่อกระเพาะ ไต และหัวใจ เหมาะมากในผู้สูงอายุ ≥75 ปี!' },
        { type: 'redskin', x: 74, y: 130, title: 'Local Skin Irritation (ข้อตื้นเท่านั้น)', desc: 'ได้ผลดีในข้อตื้น (เข่า/มือ) แต่ไม่ค่อยได้ผลในข้อลึก (สะโพก/หลัง) · ห้ามทาบนแผลเปิด' }
      ],
      kills: ['Osteoarthritis ของข้อตื้น: Knee OA & Hand OA (1st-line!)', 'Acute localized sprains / strains'],
      traps: ['ห้ามทาบนแผลเปิดหรือผิวติดเชื้อ', 'ไม่ค่อยได้ผลใน Hip OA / ปวดหลังลึก และเลี่ยงทาซ้ำกับ Oral NSAIDs เต็มโดส'],
      pk: 'ออกฤทธิ์เฉพาะที่ ระดับยาในพลาสมาต่ำมาก Systemic SE น้อยที่สุด',
      pearls: 'Sandshrew ทาข้อเข่า/มือ — จำเป็น 1st-line สำหรับ Knee/Hand OA โดยเฉพาะผู้สูงอายุ ≥75 ปีหรือกลุ่มเสี่ยง GI/ไต!',
      tagTeams: [], rivals: []
    },
    {
      id: 'msk-neuropathic', num: '95', name: 'Gabapentin / Pregabalin & Amitriptyline',
      nickname: 'คลื่นไฟฟ้าดับปวดร้าวเส้นประสาท (ปรับตามไต/บวมขา · TCA ปากแห้ง)',
      pkmRef: 'Magneton', pkmJa: 'レアコイル', group: 'msk_immuno', mech: 'α2δ Ca²⁺ Ligands & TCA (NE/5-HT Reuptake Inh)',
      evoChain: 'msk_nsaids_tree', evoStage: 5, evoLabel: 'Neuropathic Pain',
      accent: '#60a5fa', secondary: '#fde047',
      partner: 'กายภาพบำบัด / NSAIDs ระยะสั้นใน Acute radiculopathy',
      emblems: [
        { type: 'nerve', x: 148, y: 86, title: 'Gabapentinoids: ปรับตามไต & บวมขา', desc: 'จับ α2δ subunit ลดสัญญาณปวดเส้นประสาท · ขับทางไต 100% ต้องปรับตาม CrCl และระวังง่วง/บวมขา' },
        { type: 'sedation', x: 74, y: 132, title: 'Amitriptyline (TCA): Anticholinergic & QT', desc: 'ปากแห้ง ท้องผูก ปัสสาวะคั่ง สับสน ความดันตกตอนลุก QT ยืด — เลี่ยงในผู้สูงอายุ/โรคหัวใจ/BPH/ต้อหิน!' }
      ],
      kills: ['Radiculopathy (ปวดหลัง/คอร้าวลงแขนขาจากหมอนรองกระดูกทับเส้น)', 'Diabetic neuropathy, Postherpetic neuralgia, Fibromyalgia'],
      traps: ['เสริมฤทธิ์กดการหายใจเมื่อใช้คู่ Opioids / Benzodiazepines / แอลกอฮอล์', 'Amitriptyline ห้าม/เลี่ยงในผู้สูงอายุ (Beers Criteria) และโรคหัวใจ'],
      pk: 'Gabapentin/Pregabalin ขับทางไต 100% (ค่อย ๆ ลดโดสก่อนหยุด) · Amitriptyline กินโดสต่ำก่อนนอน',
      pearls: 'Magneton ดับปวดร้าวเส้นประสาท — แยกแม่น: Gabapentin/Pregabalin (ปรับไต+บวมขา+ง่วง) vs Amitriptyline (Anticholinergic+QT เลี่ยงคนแก่)!',
      tagTeams: [], rivals: []
    }
  ];

  const MSK_BOSSES = [
    {
      id: 'b-gout-dmard', name: 'Gout, Lupus & Transplant Storm', bug: 'Acute Gout · RA/SLE · Organ Rejection',
      villain: 'Iron Bone Lord', accent: '#fb923c',
      scenario: 'ห้องตรวจรับ 3 เคสพร้อมกัน: เกาต์เฉียบพลัน + ผู้ป่วย RA กิน Methotrexate แต่เผลอได้ TMP-SMX + ผู้ป่วยปลูกถ่ายไตที่กิน Cyclosporine คู่ Clarithromycin!',
      counters: ['msk-colchicine', 'msk-xoi', 'msk-mtx', 'msk-cni'],
      counterLabel: 'เกาต์เฉียบพลัน = Colchicine/NSAIDs · คุมยาว = Allopurinol (เช็ค HLA-B*58:01) · RA = MTX สัปดาห์ละครั้ง+Folate',
      trapIds: ['msk-mmf-aza'],
      trapReason: 'ห้ามชน 3 คู่มรณะ: Allopurinol × Azathioprine (ไขกระดูกฝ่อ), MTX × TMP-SMX (Pancytopenia), และ CNI/Colchicine × Strong CYP3A4 inhibitors!'
    },
    {
      id: 'b-heme-anemia', name: 'Anemia & Neutropenia Crisis', bug: 'IDA · Megaloblastic B12 · CKD Anemia · FN',
      villain: 'Crimson Marrow', accent: '#f43f5e',
      scenario: 'ผู้ป่วย Megaloblastic anemia ชาปลายมือเท้า + ผู้ป่วย CKD ซีดได้ EPO แต่ไม่ตอบสนอง + ผู้ป่วยมะเร็งหลังคีโมเม็ดเลือดขาวต่ำ!',
      counters: ['heme-iron', 'heme-folate-b12', 'heme-epo', 'heme-gcsf'],
      counterLabel: 'B12 + Folate (ห้าม Folate เดี่ยวบังประสาท B12!) · EPO ต้องมี Iron พอ · G-CSF ฉีดเว้น ≥24 ชม. หลังคีโม!',
      trapIds: ['msk-cox2'],
      trapReason: 'จุดดักข้อสอบโลหิตวิทยา: ห้ามให้ Folic acid เดี่ยวในขาด B12 · ห้ามดัน Hb > 12–13 ด้วย EPO · ห้ามฉีด Filgrastim วันเดียวกับคีโม!'
    }
  ];

  const MSK_TAG_TEAMS = [
    {
      id: 'msk-gout-proph',
      title: 'สูตรเริ่มยาลดยูริกไม่ให้เกาต์กำเริบ',
      drugs: ['msk-xoi', 'msk-colchicine'],
      drugNames: 'Allopurinol/Febuxostat + Colchicine (3–6 เดือนแรก)',
      bossId: 'b-gout-dmard',
      why: 'ช่วงเริ่มยาลดยูริกจะกระตุ้น Acute gout flare ได้ง่าย จึงให้ Colchicine (หรือ Low-dose NSAID) คุมกัน flare และห้ามหยุด XOI ตอนกำเริบ!'
    },
    {
      id: 'msk-ra-combo',
      title: 'สูตรคุม RA แรงขึ้น (Anchor + Biologic)',
      drugs: ['msk-mtx', 'msk-biologics'],
      drugNames: 'Methotrexate (+ Folic Acid) + TNF-i (คัดกรอง TB/HBV ก่อน!)',
      bossId: 'b-gout-dmard',
      why: 'MTX ช่วยเสริมฤทธิ์ TNF-i และลดการสร้าง anti-drug antibodies (ต้องตรวจ TB & HBV และห้าม Live vaccines)'
    },
    {
      id: 'msk-transplant-trio',
      title: 'สูตร Triple Immunosuppression ปลูกถ่ายอวัยวะ',
      drugs: ['msk-cni', 'msk-mmf-aza'],
      drugNames: 'Tacrolimus/Cyclosporine + MMF (หรือ AZA ถ้าตั้งครรภ์) + Prednisolone',
      bossId: 'b-gout-dmard',
      why: 'บล็อกทั้ง IL-2 (CNI) และการแบ่งตัว B/T cell (MMF/AZA) ต้องเจาะ TDM trough level และระวัง CYP3A4 + พิษไต'
    },
    {
      id: 'heme-epo-iron',
      title: 'คู่หูปลุกเม็ดเลือดแดงใน CKD',
      drugs: ['heme-epo', 'heme-iron'],
      drugNames: 'EPO (Epoetin/Darbepoetin) + Iron Supplements',
      bossId: 'b-heme-anemia',
      why: 'ต้องมี Iron store (TSAT/Ferritin) เพียงพอก่อนฉีด EPO เสมอ มิฉะนั้นจะไม่ตอบสนอง — และคุม Hb ที่ 10–11.5 กันลิ่มเลือด!'
    }
  ];

  const MSK_RIVALS = [
    {
      id: 'msk-xoi-aza',
      drugId: 'msk-xoi',
      leftLabel: 'Allopurinol / Febuxostat',
      rightLabel: 'Azathioprine (AZA) / 6-MP',
      type: 'Fatal Xanthine Oxidase Blockade',
      danger: 'ไขกระดูกฝ่อ (Pancytopenia) ถึงชีวิต!',
      why: 'Allopurinol และ Febuxostat ยับยั้งการสลาย 6-MP ทำให้พิษกดไขกระดูกพุ่งรุนแรงถึงตาย (ห้ามใช้คู่กัน!)'
    },
    {
      id: 'msk-mtx-tmpsmx',
      drugId: 'msk-mtx',
      leftLabel: 'Methotrexate (Once Weekly)',
      rightLabel: 'TMP-SMX / หญิงตั้งครรภ์ / กินทุกวัน',
      type: 'Synergistic Antifolate Toxicity',
      danger: 'Pancytopenia รุนแรง / Teratogen!',
      why: 'TMP-SMX เสริมฤทธิ์ต้านโฟเลตและลดการขับ MTX ทางไตจนไขกระดูกฝ่อ และ MTX ต้องกินสัปดาห์ละ 1 ครั้งเท่านั้น!'
    },
    {
      id: 'msk-colch-cyp',
      drugId: 'msk-colchicine',
      leftLabel: 'Colchicine / Tacrolimus / Cyclosporine',
      rightLabel: 'Clarithromycin / Azoles / Ritonavir',
      type: 'Strong CYP3A4 / P-gp Inhibition',
      danger: 'พิษสะสมถึงชีวิต (ไตวาย/ไขกระดูกฝ่อ)!',
      why: 'ยับยั้ง CYP3A4 และ P-gp ทำให้ระดับ Colchicine และ CNI พุ่งสูงอย่างรวดเร็วเกิดพิษรุนแรง'
    },
    {
      id: 'msk-bio-livevac',
      drugId: 'msk-biologics',
      leftLabel: 'TNF-i & Rituximab',
      rightLabel: 'Live Vaccines · Untreated TB / HBV',
      type: 'Reactivation & Live Vaccine Trap',
      danger: 'วัณโรค / ไวรัสตับ B กำเริบหนัก!',
      why: 'บังคับคัดกรอง Latent TB (TNF-i) และ HBV (Rituximab) ก่อนเริ่มยาทุกครั้ง และห้ามฉีดวัคซีนเชื้อเป็น'
    },
    {
      id: 'heme-folate-b12-trap',
      drugId: 'heme-folate-b12',
      leftLabel: 'Folic Acid เดี่ยว (Megaloblastic)',
      rightLabel: 'ภาวะขาด Vitamin B12 ที่ยังไม่ได้รักษา',
      type: 'Neurologic Masking Trap',
      danger: 'เส้นประสาทไขสันหลังพังถาวร (SCD)!',
      why: 'Folate แก้ภาวะซีดได้แต่ไม่แก้ความเสียหายต่อ Myelin ทำให้ผู้ป่วยขาด B12 เกิด Subacute combined degeneration ถาวร!'
    },
    {
      id: 'msk-cox2-cv',
      drugId: 'msk-cox2',
      leftLabel: 'Selective COX-2 (Celecoxib/Etoricoxib)',
      rightLabel: 'CAD / Post-MI / CABG / Stroke · CKD',
      type: 'Prothrombotic & Renal Trap',
      danger: 'MI / Stroke และไตวายเฉียบพลัน!',
      why: 'แม้ถนอมกระเพาะแต่เพิ่มลิ่มเลือดหัวใจ-สมอง และไตยังคงพึ่ง COX-2 จึงเสี่ยง AKI เท่า NSAIDs ทั่วไป!'
    },
    {
      id: 'msk-tiza-cipro',
      drugId: 'msk-relax',
      leftLabel: 'Tizanidine / Baclofen',
      rightLabel: 'Ciprofloxacin (คู่ Tizanidine) · หยุด Baclofen ทันที',
      type: 'CYP1A2 & Withdrawal Trap',
      danger: 'ความดันตกหนัก / ชักถอนยา!',
      why: 'Ciprofloxacin ยับยั้ง CYP1A2 ทำให้ Tizanidine พุ่งจนความดันตกและง่วงหนัก · ส่วน Baclofen ห้ามหยุดกะทันหัน'
    },
    {
      id: 'heme-iron-chel',
      drugId: 'heme-iron',
      leftLabel: 'Oral Iron Supplements',
      rightLabel: 'นม ชา กาแฟ · FQ / Tetra / Levothyroxine',
      type: 'Chelation & Malabsorption',
      danger: 'ดูดซึมยาตกฮวบทั้งสองฝั่ง!',
      why: 'ธาตุเหล็กจับกับยาฆ่าเชื้อกลุ่ม FQ/Tetra, Levothyroxine และ Bisphosphonates ต้องเว้นระยะห่าง ≥2–4 ชม.'
    }
  ];

  const MSK_EVO_CHAINS = [
    {
      id: 'msk_gout_bone',
      title: 'สายเกาต์ & กระดูกพรุน (Gout & Osteoporosis)',
      desc: 'Colchicine → Allopurinol/Febuxostat → Probenecid/Benzbromarone → Bisphosphonates',
      moa: 'คุมเกาต์ด้วยการยับยั้ง Neutrophil microtubule (Colchicine), ลดการสร้างยูริก (XOI) หรือเร่งขับยูริก (URAT1) และเสริมกระดูกด้วยการกด Osteoclasts (Bisphosphonates)',
      keyPoints: [
        'Colchicine: ท้องเสียเตือนพิษแรกสุด + ห้ามชน CYP3A4/P-gp (Clarithromycin/Cyclosporine)',
        'Allopurinol: ตรวจ HLA-B*58:01 กัน SJS/DRESS · ห้ามชน Azathioprine (ไขกระดูกฝ่อถึงตาย!) · Febuxostat เตือน CV risk',
        'Probenecid: ดื่มน้ำมากกันนิ่ว + Low-dose Aspirin ต้านฤทธิ์ · ใช้ไม่ได้ผลเมื่อ CrCl < 50',
        'Bisphosphonates: กินท้องว่าง+น้ำเปล่า+นั่งตรง 30–60 นาที (Esophagitis) + ระวัง ONJ & Atypical femur Fx · เลี่ยงเมื่อ eGFR < 30–35'
      ],
      members: ['msk-colchicine', 'msk-xoi', 'msk-uricosuric', 'msk-bisphos']
    },
    {
      id: 'msk_dmard',
      title: 'สาย DMARDs & คลายกล้ามเนื้อ (RA / SLE / Spasm)',
      desc: 'Methotrexate → Hydroxychloroquine → Sulfasalazine/Leflunomide → Muscle Relaxants',
      moa: 'ชะลอการทำลายข้อและกดการอักเสบเรื้อรัง (MTX, HCQ, SSZ, LEF) และคลายกล้ามเนื้อส่วนกลาง (Orphenadrine, Baclofen, Tizanidine)',
      keyPoints: [
        'MTX (Anchor RA): กินสัปดาห์ละ 1 ครั้ง + Folic acid · พิษปอด/ตับ/ไขกระดูก · ห้ามคนท้อง · ห้ามชน TMP-SMX!',
        'HCQ (SLE): ปลอดภัยในหญิงตั้งครรภ์ แต่ต้องตรวจตากัน Bull\'s-eye maculopathy!',
        'SSZ ฉี่ส้มปลอดภัยในครรภ์ (ระวัง Sulfa/G6PD) · LEF ห้ามท้องและต้องทำ Washout ด้วย Cholestyramine!',
        'Muscle relaxants: ง่วงทั้งกลุ่ม · Orphenadrine ปากแห้งสับสน · ห้ามหยุด Baclofen กะทันหัน · Tizanidine ห้ามคู่ Ciprofloxacin!'
      ],
      members: ['msk-mtx', 'msk-hcq', 'msk-ssz-lef', 'msk-relax']
    },
    {
      id: 'msk_immuno_bio',
      title: 'สายกดภูมิคุ้มกัน & ชีววัตถุ (Transplant & Biologics)',
      desc: 'Tacrolimus/Cyclosporine (CNI) · MMF/Azathioprine · TNF-i & Rituximab',
      moa: 'กดการทำงานของ T/B lymphocytes อย่างจำเพาะผ่านการบล็อก IL-2 (CNI), ยับยั้ง Purine synthesis (MMF/AZA) หรือจับ TNF-α/CD20 โดยตรง (Biologics)',
      keyPoints: [
        'CNI: พิษไต + CYP3A4 สูงทั้งคู่ (เจาะ TDM) · แยกจุดเด่น: Cyclosporine เหงือกบวมขนดก vs Tacrolimus เบาหวานมือสั่น',
        'MMF ห้ามคนท้อง/ท้องเสีย (วางแผนท้องสลับเป็น AZA) · AZA เช็ค TPMT & ห้ามชน Allopurinol/Febuxostat!',
        'TNF-i & Rituximab: บังคับคัดกรอง Latent TB (TNF-i) & HBV (Rituximab) ก่อนฉีดทุกครั้ง และห้าม Live vaccines!'
      ],
      members: ['msk-cni', 'msk-mmf-aza', 'msk-biologics']
    },
    {
      id: 'heme_squad',
      title: 'สายโลหิตวิทยา (Hematology Squad)',
      desc: 'Iron Supplements · Folic Acid & B12 · EPO (ESA) · Filgrastim (G-CSF)',
      moa: 'เติมสารตั้งต้นการสร้างเม็ดเลือดแดง (Iron, Folate, B12) และกระตุ้นการสร้างเม็ดเลือดจากไขกระดูกโดยตรง (EPO → RBC, G-CSF → Neutrophils)',
      keyPoints: [
        'Iron: อึดำท้องผูก + คู่ Vit C + ห่างนม/ชา/FQ/Tetra/T4 (Overdose แก้ด้วย Deferoxamine)',
        'Folate & B12: ห้ามให้ Folic acid เดี่ยวใน Megaloblastic anemia ก่อนตัดภาวะขาด B12 (บังซีดแต่ประสาทพังถาวร!)',
        'EPO: เช็ค Iron ให้พอก่อนฉีด + ระวัง HTN และลิ่มเลือดถ้าดัน Hb > 12–13 g/dL',
        'Filgrastim (G-CSF): ปวดกระดูกพบบ่อยสุด (แก้ด้วย PCM/Loratadine) + ห้ามฉีดวันเดียวกับคีโม (เว้น ≥24 ชม.) + ระวังม้ามแตก!'
      ],
      members: ['heme-iron', 'heme-folate-b12', 'heme-epo', 'heme-gcsf']
    },
    {
      id: 'msk_nsaids_tree',
      title: 'สายแตกตระกูล NSAIDs & ปวดเส้นประสาท MSK',
      desc: 'Non-Selective → Ketorolac/Indomethacin → COX-2 → Topical Gel → Neuropathic Pain',
      moa: 'เปรียบเทียบระดับความจำเพาะต่อ COX-1/COX-2 (Non-selective vs Selective vs Topical) และการยับยั้งสัญญาณปวดเส้นประสาทผ่าน α2δ Ca²⁺ channel / TCA',
      keyPoints: [
        'Non-selective: Naproxen เสี่ยง CV ต่ำสุด · Ibuprofen แย่งจับ Low-dose Aspirin · ห้ามไตรมาส 3 (ปิด PDA) & ระวัง Triple Whammy AKI',
        'Ketorolac ≤ 5 วันเด็ดขาด · Indomethacin ปิด PDA แต่ปวดหัว/สับสนสูง (เลี่ยงในผู้สูงอายุ)',
        'Selective COX-2 (Celecoxib/Etoricoxib): ถนอมกระเพาะจริง แต่เสี่ยง MI/Stroke พุ่ง และยังทำไตพังเท่าเดิม!',
        'Topical NSAIDs = 1st-line Knee/Hand OA ผู้สูงอายุ · Neuropathic: Gabapentin/Pregabalin ปรับตามไต/บวมขา vs Amitriptyline (Anticholinergic/QT)'
      ],
      members: ['msk-nsaid-nonsel', 'msk-nsaid-potent', 'msk-cox2', 'msk-topical', 'msk-neuropathic']
    }
  ];

  D.PHARMAMONS.push(...MSK_CARDS);
  D.BOSSES.push(...MSK_BOSSES);
  D.TAG_TEAMS.push(...MSK_TAG_TEAMS);
  D.RIVALS.push(...MSK_RIVALS);
  D.EVO_CHAINS.push(...MSK_EVO_CHAINS);

  MSK_CARDS.forEach(p => { D.byId[p.id] = p; });
  MSK_BOSSES.forEach(b => { D.bossById[b.id] = b; });

  const allGrp = D.DRUG_GROUPS.find(g => g.id === 'all');
  if (allGrp) allGrp.label = `ทั้งหมด (${D.PHARMAMONS.length})`;
})();
