/* Doctor Mode — ห้องแยกโรคด่วน (Rapid Differential Room · 6 Disease Families, 32 Diseases, v177) */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  const FAMILIES = [
    // 1. BONE TUMORS (B5 Box 8.1)
    {
      id: 'bone-tumors',
      label: '8.1 เนื้องอกกระดูก (8)',
      title: 'Family 1 · เนื้องอกกระดูก (B5 กล่อง 8.1)',
      pearl: 'สูตรแยก 3 ขั้น: อายุ + ตำแหน่ง (Epiphysis / Metaphysis / Diaphysis) + X-ray · Malignant พบบ่อยสุด = Metastasis > Myeloma · Primary malignant #1 = Osteosarcoma · Benign #1 = Osteochondroma',
      filterGroups: [
        { key: 'nature', label: 'ชนิด:', options: [{ id: 'all', label: 'ทั้งหมด (8)' }, { id: 'benign', label: 'Benign (4)' }, { id: 'aggressive', label: 'Locally Aggressive (1)' }, { id: 'malignant', label: 'Malignant (3)' }] },
        { key: 'zone', label: 'ตำแหน่ง:', options: [{ id: 'all', label: 'ทุกตำแหน่ง' }, { id: 'epiphysis', label: 'Epiphysis (2)' }, { id: 'metaphysis', label: 'Metaphysis (2)' }, { id: 'diaphysis', label: 'Diaphysis/Cortex (2)' }, { id: 'hand', label: 'มือ/เท้า (1)' }, { id: 'pelvis', label: 'Pelvis/Shoulder (2)' }] },
        { key: 'age', label: 'อายุ:', options: [{ id: 'all', label: 'ทุกอายุ' }, { id: 'young', label: '5–20 ปี' }, { id: 'adult', label: '20–40 ปี' }, { id: 'older', label: '40–70+ ปี' }] }
      ],
      diseases: [
        {
          id: 'osteochondroma', name: 'Osteochondroma', th: 'เนื้องอกกระดูก+กระดูกอ่อน (Benign #1)',
          cardId: null, bookRef: 'B5 · กล่อง 8', bookHash: '#/b5/8',
          nature: 'benign', natureLabel: 'Benign #1', zones: ['metaphysis'], ages: ['young', 'adult'],
          ageText: '10–30 ปี', locText: 'Metaphysis ชี้หนีข้อ (รอบเข่า)',
          xray: 'Cortex + Medulla ต่อเนื่องกับกระดูกเดิม',
          patho: 'Hyaline cartilage cap · หลายก้อน = EXT1/2 (AD) · cap > 2 cm สงสัย Chondrosarcoma',
          tx: 'สังเกตอาการ (ผ่าตัดเมื่อกดเบียดเส้นประสาท/ปวด หรือ cap > 2 cm)',
          cue: 'ก้อนยื่นชี้หนีข้อ + หมวกกระดูกอ่อน',
          trap: 'ถ้า cartilage cap หนา > 2 cm ในผู้ใหญ่ → ระวังกลายเป็น Chondrosarcoma!',
          accent: '#2dd4bf', vis: 'osteochondroma'
        },
        {
          id: 'enchondroma', name: 'Enchondroma', th: 'เนื้องอกกระดูกอ่อนในไขกระดูก',
          cardId: null, bookRef: 'B5 · กล่อง 8', bookHash: '#/b5/8',
          nature: 'benign', natureLabel: 'Benign', zones: ['hand'], ages: ['adult', 'older'],
          ageText: '20–50 ปี', locText: 'Medulla กระดูกมือ/เท้า',
          xray: 'Lytic lesion มี calcification (rings & arcs)',
          patho: 'Ollier disease (หลายก้อน) · Maffucci syndrome (+ hemangioma ผิวหนัง)',
          tx: 'เฝ้าติดตาม · ขูดออก (curettage) หากเสี่ยงกระดูกหักพยาธิสภาพ',
          cue: 'ก้อนในไขกระดูกนิ้วมือ/เท้า',
          trap: 'Ollier = หลายก้อนอย่างเดียว · Maffucci = + hemangioma (เสี่ยงมะเร็งสูงกว่า)',
          accent: '#38bdf8', vis: 'enchondroma'
        },
        {
          id: 'osteoid-osteoma', name: 'Osteoid osteoma', th: 'เนื้องอกกระดูกปวดกลางคืน',
          cardId: null, bookRef: 'B5 · กล่อง 8', bookHash: '#/b5/8',
          nature: 'benign', natureLabel: 'Benign', zones: ['diaphysis'], ages: ['young'],
          ageText: '10–20 ปี', locText: 'Cortex (กระดูกต้นขา/หน้าแข้ง)',
          xray: 'Radiolucent nidus < 2 cm + ขอบ sclerosis หนา',
          patho: 'Osteoblast สร้าง PGE2 → ปวดกระดูกกลางคืนรุนแรง หายขาดด้วย Aspirin/NSAID',
          tx: 'NSAID / Aspirin · Radiofrequency ablation (RFA) เพื่อจี้ nidus',
          cue: 'ปวดกลางคืน หายด้วย NSAID',
          trap: 'ถ้า nidus > 2 cm และไม่หายด้วย NSAID = Osteoblastoma (มักเป็นที่กระดูกสันหลัง)',
          accent: '#fbbf24', vis: 'osteoid'
        },
        {
          id: 'osteosarcoma', name: 'Osteosarcoma', th: 'มะเร็งกระดูกปฐมภูมิอันดับ 1',
          cardId: null, bookRef: 'B5 · กล่อง 8', bookHash: '#/b5/8',
          nature: 'malignant', natureLabel: 'Malignant #1', zones: ['metaphysis'], ages: ['young', 'older'],
          ageText: '10–20 (+ >65 Paget)', locText: 'Metaphysis รอบข้อเข่า',
          xray: 'Codman triangle + Sunburst appearance',
          patho: 'Malignant cell สร้าง Osteoid · RB1, TP53 (Li-Fraumeni), Paget, รังสี · ไปปอด',
          tx: 'Neoadjuvant Chemotherapy + ผ่าตัดวงกว้าง (Limb-salvage) + Adjuvant Chemo',
          cue: 'Sunburst รอบเข่า + ไปปอด',
          trap: 'Bimodal age! วัยรุ่น 10–20 ปี และผู้สูงอายุ >65 ปีที่มี Paget disease หรือเคยฉายรังสี',
          accent: '#ef4444', vis: 'osteosarcoma'
        },
        {
          id: 'ewing', name: 'Ewing sarcoma', th: 'มะเร็งกระดูกแกนกลางเด็กชาย',
          cardId: null, bookRef: 'B5 · กล่อง 8', bookHash: '#/b5/8',
          nature: 'malignant', natureLabel: 'Malignant', zones: ['diaphysis', 'pelvis'], ages: ['young'],
          ageText: '5–20 ปี (ชาย)', locText: 'Diaphysis / Pelvis',
          xray: 'Moth-eaten + Onion-skin periosteal reaction',
          patho: 'Small round blue cell · t(11;22) EWSR1–FLI1 · CD99+ · ไข้ + ESR สูง',
          tx: 'Chemotherapy (ไวต่อเคมีและรังสี) + ผ่าตัด / ฉายรังสี',
          cue: 'Onion-skin + ไข้คล้ายติดเชื้อ',
          trap: 'เด็กมีไข้ + ปวดกระดูก + ESR สูง ข้อสอบชอบหลอกให้ตอบ Osteomyelitis!',
          accent: '#f97316', vis: 'ewing'
        },
        {
          id: 'gct', name: 'Giant cell tumor', th: 'เนื้องอกเซลล์ยักษ์ปลายข้อ',
          cardId: null, bookRef: 'B5 · กล่อง 8', bookHash: '#/b5/8',
          nature: 'aggressive', natureLabel: 'Locally Aggressive', zones: ['epiphysis'], ages: ['adult'],
          ageText: '20–40 (plate ปิด)', locText: 'Epiphysis รอบเข่า',
          xray: 'Soap-bubble (ฟองสบู่) ไม่มีขอบ sclerotic',
          patho: 'Osteoclast-like giant cell · Stromal cell สร้าง RANKL (ตัวมะเร็งจริงคือ stromal cell!)',
          tx: 'ขูดออก + อุด bone cement · ใช้ Denosumab (anti-RANKL) หากผ่าตัดไม่ได้',
          cue: 'Soap-bubble ปลายข้อเข่า',
          trap: 'plate ต้องปิดแล้ว (20–40 ปี) และจำกลไก Denosumab ยับยั้ง RANKL จาก stromal cell!',
          accent: '#c084fc', vis: 'gct'
        },
        {
          id: 'chondroblastoma', name: 'Chondroblastoma', th: 'เนื้องอกกระดูกอ่อนปลายข้อวัยรุ่น',
          cardId: null, bookRef: 'B5 · กล่อง 8', bookHash: '#/b5/8',
          nature: 'benign', natureLabel: 'Benign', zones: ['epiphysis'], ages: ['young'],
          ageText: '10–20 ปี', locText: 'Epiphysis (ปลายกระดูก)',
          xray: 'Lytic lesion ขอบ Sclerotic ชัด',
          patho: 'Chondroblast ล้อมรอบด้วย Chicken-wire calcification (หินปูนตาข่ายกรงไก่)',
          tx: 'Curettage + Bone grafting',
          cue: 'Epiphysis วัยรุ่น + Chicken-wire',
          trap: 'Epiphysis มี 2 ตัวหลัก: 10–20 = Chondroblastoma · 20–40 plate ปิด = Giant cell tumor',
          accent: '#60a5fa', vis: 'chondroblastoma'
        },
        {
          id: 'chondrosarcoma', name: 'Chondrosarcoma', th: 'มะเร็งกระดูกอ่อนผู้ใหญ่',
          cardId: null, bookRef: 'B5 · กล่อง 8', bookHash: '#/b5/8',
          nature: 'malignant', natureLabel: 'Malignant', zones: ['pelvis'], ages: ['older'],
          ageText: '40–70 ปี', locText: 'Pelvis, Proximal femur, Shoulder',
          xray: 'Endosteal scalloping + Popcorn calcification',
          patho: 'ก้อน lobulated สีขาวฟ้ามันวาว (glistening blue-white) · IDH1/2 mutation',
          tx: 'ผ่าตัดเอาออกให้หมด (Wide surgical excision) — ดื้อเคมีบำบัดและรังสีรักษา!',
          cue: 'Popcorn เชิงกราน · ดื้อเคมี/รังสี',
          trap: 'ดื้อ Chemo/RT! ถ้าข้อสอบถามการรักษา Chondrosarcoma ต้องตอบผ่าตัดเท่านั้น',
          accent: '#ec4899', vis: 'chondrosarcoma'
        }
      ],
      blitz: [
        { q: 'เด็กชาย 11 ปี ปวดกลางกระดูกต้นขา มีไข้ ESR สูง X-ray เห็น onion-skin · t(11;22) CD99+', ans: 'ewing' },
        { q: 'หญิง 28 ปี ปวดเข่า X-ray พบเงาฟองสบู่ (soap-bubble) ที่ Epiphysis กระดูก plate ปิดแล้ว · ยา Denosumab', ans: 'gct' },
        { q: 'วัยรุ่น 16 ปี ปวดต้นขากลางคืน กิน Aspirin แล้วหายทันที X-ray เห็น nidus < 2 cm ที่ cortex', ans: 'osteoid-osteoma' },
        { q: 'ชาย 15 ปี ปวดบวมรอบเข่า X-ray เห็น Codman triangle + sunburst ที่ metaphysis · เสี่ยงกระจายไปปอด', ans: 'osteosarcoma' },
        { q: 'ชาย 58 ปี ปวดเชิงกราน X-ray เห็น popcorn calcification + endosteal scalloping · ดื้อเคมีและรังสี', ans: 'chondrosarcoma' }
      ]
    },

    // 2. ARTHRITIS & CRYSTALS
    {
      id: 'arthritis',
      label: 'โรคข้ออักเสบ (6)',
      title: 'Family 2 · ห้องแยกโรคข้ออักเสบ (B5 MSK)',
      pearl: 'แยกด้วย 3 แกน: เฉียบพลันข้อเดียว (Septic / Gout / CPPD) vs เรื้อรังหลายข้อ (RA / OA / AS) · เจาะน้ำไขข้อดู WBC + ผลึก!',
      filterGroups: [
        { key: 'nature', label: 'รูปแบบ:', options: [{ id: 'all', label: 'ทั้งหมด (6)' }, { id: 'acute', label: 'เฉียบพลัน Mono (3)' }, { id: 'chronic', label: 'เรื้อรัง Poly/Axial (3)' }] },
        { key: 'zone', label: 'ข้อเด่น:', options: [{ id: 'all', label: 'ทุกข้อ' }, { id: 'knee', label: 'เข่า (3)' }, { id: 'toe', label: 'นิ้วโป้งเท้า (1)' }, { id: 'hand', label: 'มือ (2)' }, { id: 'spine', label: 'สันหลัง (1)' }] }
      ],
      diseases: [
        {
          id: 'septic', name: 'Septic Arthritis', th: 'ข้ออักเสบติดเชื้อ (ฉุกเฉิน)',
          cardId: 'msk-septic', bookRef: 'B5', bookHash: '#/b5',
          nature: 'acute', natureLabel: 'Emergency', zones: ['knee'],
          ageText: 'ทุกอายุ', locText: 'ข้อเข่าข้อเดียว บวมแดงร้อน + ไข้สูง',
          xray: 'น้ำไขข้อ WBC > 50,000 (PMN > 90%)',
          patho: 'S. aureus (#1) · วัยรุ่นเพศสัมพันธ์ = N. gonorrhoeae (มักมีตุ่มหนองผิวหนัง + tenosynovitis)',
          tx: 'เจาะข้อส่ง Gram stain/culture → รีบให้ IV Vancomycin/Ceftriaxone + ระบายหนองทันที',
          cue: 'ข้อเข่าบวมร้อน + ไข้ · WBC > 50k',
          trap: 'ห้ามฉีดสเตียรอยด์เข้าข้อเด็ดขาด! และห้ามรอผลเพาะเชื้อก่อนให้ IV antibiotics',
          accent: '#ef4444', vis: 'septic'
        },
        {
          id: 'gout', name: 'Acute Gout', th: 'เกาต์เฉียบพลัน',
          cardId: 'msk-gout', bookRef: 'B5', bookHash: '#/b5',
          nature: 'acute', natureLabel: 'Crystal', zones: ['toe'],
          ageText: 'ชายกลางคน / ดื่มแอลกอฮอล์', locText: '1st MTP (โคนนิ้วโป้งเท้า · Podagra)',
          xray: 'Needle-shaped · Negatively birefringent (เหลืองขนาน)',
          patho: 'ผลึก Monosodium urate (MSU) · กระตุ้นด้วยเบียร์ เนื้อแดง ยาขับปัสสาวะ Thiazide/Loop',
          tx: 'เฉียบพลัน: NSAID / Colchicine / Steroid · ระยะยาวลดกรดยูริก: Allopurinol (เป้า < 6)',
          cue: 'โคนนิ้วโป้งเท้าแดง + ผลึกเข็มลบ',
          trap: 'Serum uric acid อาจปกติตอนกำลังปวด! ห้ามเริ่มหรือหยุด Allopurinol กะทันหันตอนกำเริบ',
          accent: '#f97316', vis: 'gout'
        },
        {
          id: 'cppd', name: 'Pseudogout (CPPD)', th: 'เกาต์เทียม',
          cardId: 'msk-cppd', bookRef: 'B5', bookHash: '#/b5',
          nature: 'acute', natureLabel: 'Crystal', zones: ['knee'],
          ageText: 'ผู้สูงอายุ > 60 ปี', locText: 'ข้อเข่า / ข้อมือ',
          xray: 'Rhomboid · Positively birefringent + Chondrocalcinosis',
          patho: 'ผลึก Calcium pyrophosphate · สัมพันธ์กับ Hemochromatosis, Hyperparathyroidism',
          tx: 'NSAID / Colchicine / ฉีด Steroid เข้าข้อ (ไม่มียาลดผลึกเฉพาะเหมือน Gout)',
          cue: 'เข่าผู้สูงอายุ + ผลึกขนมเปียกปูนบวก',
          trap: 'จำคู่ตรงข้าม Gout: เข็มลบ (Gout) vs ขนมเปียกปูนบวก (CPPD) + เห็นเส้นขาวในข้อเข่า',
          accent: '#38bdf8', vis: 'cppd'
        },
        {
          id: 'ra', name: 'Rheumatoid Arthritis', th: 'รูมาตอยด์',
          cardId: 'msk-ra', bookRef: 'B5', bookHash: '#/b5',
          nature: 'chronic', natureLabel: 'Autoimmune', zones: ['hand'],
          ageText: 'หญิง 30–50 ปี', locText: 'MCP + PIP สมมาตร 2 ข้าง (เว้น DIP!)',
          xray: 'Periarticular osteopenia + Marginal erosion',
          patho: 'Pannus ทำลายกระดูกอ่อน · Anti-CCP จำเพาะสุด · ข้อฝืดตอนเช้า > 1 ชม.',
          tx: '1st-line DMARD = Methotrexate (+ Folic acid) · Bridge ด้วย Steroid ระยะสั้น',
          cue: 'ข้อนิ้วมือ 2 ข้างสมมาตร (เว้น DIP)',
          trap: 'ต้องคัดกรอง TB + HBV ก่อนเริ่ม Anti-TNF! และระวัง Atlantoaxial subluxation ก่อนใส่ท่อช่วยหายใจ',
          accent: '#f472b6', vis: 'ra'
        },
        {
          id: 'oa', name: 'Osteoarthritis', th: 'ข้อเสื่อม',
          cardId: 'msk-oa', bookRef: 'B5', bookHash: '#/b5',
          nature: 'chronic', natureLabel: 'Degenerative', zones: ['knee', 'hand'],
          ageText: 'ผู้สูงอายุ > 55 ปี / อ้วน', locText: 'เข่า, สะโพก, DIP (Heberden), PIP (Bouchard)',
          xray: 'LOSS: Loss of joint space, Osteophyte, Subchondral sclerosis & cysts',
          patho: 'สึกหรอของกระดูกอ่อน · ปวดมากตอนเย็นหลังใช้งาน · ข้อฝืดเช้า < 30 นาที',
          tx: 'ลดน้ำหนัก + ออกกำลังกาย · Topical/Oral NSAID · เปลี่ยนข้อเข่าเมื่อรุนแรง',
          cue: 'DIP/เข่าเสื่อม · ข้อฝืด < 30 นาที',
          trap: 'OA โดน DIP + ข้อฝืด < 30 นาที + ปวดตอนเย็น (ตรงข้าม RA ที่เว้น DIP + ฝืด > 1 ชม.)',
          accent: '#2dd4bf', vis: 'oa'
        },
        {
          id: 'as', name: 'Ankylosing Spondylitis', th: 'ข้อสันหลังยึดติด',
          cardId: 'msk-as', bookRef: 'B5', bookHash: '#/b5',
          nature: 'chronic', natureLabel: 'SpA · HLA-B27', zones: ['spine'],
          ageText: 'ชาย < 40 ปี', locText: 'กระดูกสันหลัง + ข้อกระเบนเหน็บ (SI joint)',
          xray: 'Bamboo spine + Sacroiliitis',
          patho: 'Inflammatory back pain (ดีขึ้นเมื่อออกกำลังกาย!) · HLA-B27+ · Anterior uveitis',
          tx: '1st-line = NSAID + กายภาพบำบัด · ไม่ดีขึ้น → Anti-TNF (TNF-α inhibitor)',
          cue: 'Bamboo spine · ขยับแล้วดีขึ้น',
          trap: 'ปวดหลังตอนเช้า/ตอนนอนพัก แต่เดินแล้วดีขึ้น + Schober test ผิดปกติ + ตาแดง (uveitis)',
          accent: '#a78bfa', vis: 'as'
        }
      ],
      blitz: [
        { q: 'ชาย 48 ปี ปวดบวมแดงโคนนิ้วโป้งเท้าหลังดื่มเบียร์ เจาะข้อพบผลึกรูปเข็ม negatively birefringent', ans: 'gout' },
        { q: 'หญิง 38 ปี ปวดบวมข้อ MCP และ PIP สมมาตร 2 ข้าง ข้อฝืดเช้านาน 90 นาที Anti-CCP บวก', ans: 'ra' },
        { q: 'ชาย 26 ปี ปวดหลังเรื้อรัง ดีขึ้นเวลาออกกำลังกาย ตาแดง Anterior uveitis X-ray เห็น Bamboo spine', ans: 'as' },
        { q: 'หญิง 65 ปี ปวดเข่าตอนเย็น มีปุ่มแข็งที่ข้อปลายนิ้ว (Heberden nodes) ข้อฝืดเช้า 15 นาที', ans: 'oa' }
      ]
    },

    // 3. MENINGITIS & CSF
    {
      id: 'meningitis',
      label: 'เยื่อหุ้มสมองอักเสบ (4)',
      title: 'Family 3 · ห้องแยกน้ำไขสันหลัง CSF & Meningitis (B3 Neuro)',
      pearl: 'ดูตาราง CSF 3 ช่อง: เซลล์เด่น (PMN vs Lymph) + น้ำตาล (ต่ำมาก vs ปกติ) + โปรตีน + สีย้อมจำเพาะ!',
      filterGroups: [
        { key: 'nature', label: 'เซลล์เด่น CSF:', options: [{ id: 'all', label: 'ทั้งหมด (4)' }, { id: 'pmn', label: 'PMN เด่น (1)' }, { id: 'lymph', label: 'Lymphocyte เด่น (3)' }] },
        { key: 'zone', label: 'น้ำตาล CSF:', options: [{ id: 'all', label: 'ทั้งหมด' }, { id: 'lowglu', label: 'น้ำตาลต่ำ (3)' }, { id: 'normglu', label: 'น้ำตาลปกติ (1)' }] }
      ],
      diseases: [
        {
          id: 'bacmen', name: 'Bacterial Meningitis', th: 'เยื่อหุ้มสมองอักเสบแบคทีเรีย',
          cardId: 'neuro-bacmen', bookRef: 'B3', bookHash: '#/b3',
          nature: 'pmn', natureLabel: 'PMN · น้ำตาลต่ำมาก', zones: ['lowglu'],
          ageText: 'เฉียบพลัน (< 24 ชม.)', locText: 'ไข้สูง ปวดหัว คอแข็ง ซึม ± จ้ำเลือด (Meningococcemia)',
          xray: 'CSF: PMN เด่น (>1,000) · Glucose ต่ำมาก (<40) · Protein สูงมาก',
          patho: 'ผู้ใหญ่ = S. pneumoniae > N. meningitidis · >50 ปี/ตั้งครรภ์ = เพิ่ม Listeria (+Ampicillin)',
          tx: 'Dexamethasone + Ceftriaxone + Vancomycin (+ Ampicillin ถ้า >50 ปี/ภูมิต่ำ) ทันที!',
          cue: 'PMN พุ่ง · น้ำตาลฮวบ · คอแข็งเฉียบพลัน',
          trap: 'ห้ามชะลอการให้ยาเพื่อรอทำ CT/LP! ให้ Dexamethasone ก่อนหรือพร้อม ATB โดสแรก',
          accent: '#ef4444', vis: 'bacmen'
        },
        {
          id: 'viralmen', name: 'Viral Meningitis', th: 'เยื่อหุ้มสมองอักเสบไวรัส',
          cardId: 'neuro-viralmen', bookRef: 'B3', bookHash: '#/b3',
          nature: 'lymph', natureLabel: 'Lymph · น้ำตาลปกติ', zones: ['normglu'],
          ageText: 'เฉียบพลัน อาการไม่รุนแรง', locText: 'ไข้ ปวดหัว คอแข็ง แต่สติยังดี (ถ้าซึม/ชัก = Encephalitis)',
          xray: 'CSF: Lymphocyte เด่น · Glucose ปกติ! · Protein ปกติหรือสูงเล็กน้อย',
          patho: 'Enterovirus พบบ่อยสุด · HSV-2 (Mollaret) · ถ้า HSV-1 จะเป็น Temporal lobe encephalitis',
          tx: 'ประคับประคอง (Supportive) · ถ้าสงสัย HSV encephalitis ให้ IV Acyclovir ทันที',
          cue: 'Lymph เด่น · น้ำตาลปกติ · สติยังดี',
          trap: 'น้ำตาล CSF ปกติ = คีย์เวิร์ดแยก Viral ออกจาก Bacterial/TB/Fungal!',
          accent: '#38bdf8', vis: 'viralmen'
        },
        {
          id: 'tbmen', name: 'TB Meningitis', th: 'เยื่อหุ้มสมองอักเสบวัณโรค',
          cardId: 'neuro-tbmen', bookRef: 'B3', bookHash: '#/b3',
          nature: 'lymph', natureLabel: 'Lymph · โปรตีนสูงมาก', zones: ['lowglu'],
          ageText: 'กึ่งเฉียบพลัน (> 1–2 สัปดาห์)', locText: 'ไข้เรื้อรัง น้ำหนักลด ตาเหล่ (CN VI/III palsy จาก Basal meningitis)',
          xray: 'CSF: Lymph เด่น · Glucose ต่ำ · Protein สูงมาก (>100–500) · Cobweb clot',
          patho: 'Basal cistern exudate → อุดตันน้ำสมอง (Hydrocephalus) + เส้นประสาทสมองอัมพาต',
          tx: '2IRZE / 7–10IR + Dexamethasone (ช่วยลดอัตราตายและภาวะแทรกซ้อนทางระบบประสาท)',
          cue: 'คอแข็งเรื้อรัง + CN palsy + โปรตีนพุ่ง',
          trap: 'มีอาการค่อยเป็นค่อยไป > 1 สัปดาห์ + ตาเข/เห็นภาพซ้อน (CN VI) + น้ำตาลต่ำ + โปรตีนสูงมาก',
          accent: '#10b981', vis: 'tbmen'
        },
        {
          id: 'crypto', name: 'Cryptococcal Meningitis', th: 'เยื่อหุ้มสมองอักเสบเชื้อรา (HIV)',
          cardId: 'neuro-crypto', bookRef: 'B3', bookHash: '#/b3',
          nature: 'lymph', natureLabel: 'HIV CD4 < 100', zones: ['lowglu'],
          ageText: 'ผู้ป่วย HIV (CD4 < 100)', locText: 'ปวดหัวรุนแรงจากความดันกะโหลกสูงมาก ± ตุ่มบุ๋มกลาง (Umbilicated papules)',
          xray: 'Opening pressure สูงมาก (>25) · India ink เห็นแคปซูลใส · CrAg+ ไวสุด',
          patho: 'Cryptococcus neoformans (มูลนกพิราบ) · ก้อนแคปซูลอุดตัน arachnoid villi',
          tx: 'Amphotericin B + Flucytosine (2 สัปดาห์) → Fluconazole · เจาะหลังระบายลดความดันซ้ำ!',
          cue: 'HIV CD4<100 · ความดันพุ่ง · India ink',
          trap: 'ความดัน CSF สูงมากต้องทำ Therapeutic LP ระบายน้ำออก! และชะลอเริ่ม ARV 4–6 สัปดาห์กัน IRIS',
          accent: '#c084fc', vis: 'crypto'
        }
      ],
      blitz: [
        { q: 'ผู้ป่วย HIV CD4 45 ปวดหัวหนัก ความดัน CSF 34 cmH2O ย้อม India ink เห็นเชื้อมีแคปซูลใส', ans: 'crypto' },
        { q: 'ชาย 35 ปี ไข้เรื้อรัง 3 สัปดาห์ ปวดหัว เห็นภาพซ้อน (CN VI palsy) CSF: Lymph 240, Glucose 28, Protein 320', ans: 'tbmen' },
        { q: 'หญิง 22 ปี ไข้ ปวดหัว คอแข็ง สติรู้เรื่องดี CSF: Lymph 120, Glucose 68 (ปกติ), Protein 45', ans: 'viralmen' },
        { q: 'ชาย 62 ปี ไข้สูง ซึม คอแข็งใน 12 ชม. CSF: PMN 2,400, Glucose 18, Protein 280', ans: 'bacmen' }
      ]
    },

    // 4. STROKE & INTRACRANIAL BLEED
    {
      id: 'stroke',
      label: 'หลอดเลือดสมอง & เลือดออก (4)',
      title: 'Family 4 · ห้องแยกโรคสมองเฉียบพลัน (Stroke & Bleed · B3)',
      pearl: 'สิ่งแรกสุดทุกเคส = Non-contrast CT brain! เพื่อแยก "เลือดออก (ขาว)" ออกจาก "ตีบ (ปกติ/ดำ)" ก่อนให้ยาละลายลิ่มเลือด!',
      filterGroups: [
        { key: 'nature', label: 'CT Brain:', options: [{ id: 'all', label: 'ทั้งหมด (4)' }, { id: 'ischemic', label: 'ตีบ / ไม่เห็นเลือด (1)' }, { id: 'bleed', label: 'เลือดออกสีขาว (3)' }] },
        { key: 'zone', label: 'สาเหตุเด่น:', options: [{ id: 'all', label: 'ทั้งหมด' }, { id: 'htn', label: 'HTN / AF (2)' }, { id: 'aneurysm', label: 'Aneurysm (1)' }, { id: 'trauma', label: 'อุบัติเหตุ (1)' }] }
      ],
      diseases: [
        {
          id: 'ais', name: 'Acute Ischemic Stroke', th: 'หลอดเลือดสมองตีบ/อุดตัน',
          cardId: 'neuro-ais', bookRef: 'B3', bookHash: '#/b3',
          nature: 'ischemic', natureLabel: 'Ischemic', zones: ['htn'],
          ageText: 'ผู้ใหญ่ / AF / DM / HTN', locText: 'อ่อนแรงครึ่งซีก ปากเบี้ยว พูดไม่ชัดเฉียบพลัน (FAST)',
          xray: 'NCCT แรกมักปกติ (ไว้ตัดเลือดออก) · rt-PA ใน ≤ 4.5 ชม. · Thrombectomy ≤ 24 ชม.',
          patho: 'MCA พบบ่อยสุด (แขนหน้าอ่อนแรงกว่าขา + Aphasia ข้างเด่น) · ACA = ขาอ่อนแรงกว่าแขน',
          tx: 'IV rt-PA (Alteplase) ถ้า ≤ 4.5 ชม. (คุม BP < 185/110) · ไม่ให้ rt-PA ปล่อย BP < 220/120!',
          cue: 'ปากเบี้ยวอ่อนแรงครึ่งซีก · rt-PA ≤ 4.5 ชม.',
          trap: 'กับดัก BP! ถ้าไม่ได้ให้ rt-PA ห้ามรีบลดความดันจนกว่า BP ≥ 220/120 (กลัวสมองขาดเลือดเพิ่ม)',
          accent: '#38bdf8', vis: 'ais'
        },
        {
          id: 'ich', name: 'Intracerebral Hemorrhage', th: 'เลือดออกในเนื้อสมอง',
          cardId: 'neuro-ich', bookRef: 'B3', bookHash: '#/b3',
          nature: 'bleed', natureLabel: 'Hemorrhage', zones: ['htn'],
          ageText: 'ผู้ป่วย HTN คุมไม่ดี', locText: 'ปวดหัว อาเจียน อ่อนแรงครึ่งซีกและซึมลงเร็ว + BP พุ่งสูงมาก',
          xray: 'NCCT: ก้อนสีขาวในเนื้อสมอง (Putamen/Basal ganglia พบบ่อยสุดจาก HTN)',
          patho: 'Charcot-Bouchard microaneurysm แตก (HTN) · ถ้าผู้สูงอายุเลือดออก Lobar = Amyloid angiopathy',
          tx: 'ลด SBP ลงมา ~140 mmHg (Nicardipine) · แก้ Warfarin ด้วย 4-factor PCC + Vit K',
          cue: 'HTN พุ่ง + ซึมเร็ว · ก้อนเลือดใน Basal ganglia',
          trap: 'แยกจาก AIS ที่อาการซึม/ปวดหัวอาเจียนเด่นกว่า และลด SBP เหลือ 140 ได้เลย!',
          accent: '#ef4444', vis: 'ich'
        },
        {
          id: 'sah', name: 'Subarachnoid Hemorrhage', th: 'เลือดออกใต้เยื่อหุ้มสมอง',
          cardId: 'neuro-sah', bookRef: 'B3', bookHash: '#/b3',
          nature: 'bleed', natureLabel: 'Thunderclap', zones: ['aneurysm'],
          ageText: '40–60 ปี / สูบบุหรี่ / ADPKD', locText: 'ปวดหัวรุนแรงสุดในชีวิตฉับพลัน (Thunderclap) + คอแข็ง ไม่มีอ่อนแรงชัดเจน',
          xray: 'NCCT: เลือดสีขาวรูปดาวใน Basal cistern · ถ้า CT ปกติ → LP ดู Xanthochromia',
          patho: 'Berry (saccular) aneurysm แตก (AComA พบบ่อยสุด) · ภาวะแทรกซ้อนวันที่ 4–14 = Vasospasm',
          tx: 'Nimodipine (กัน vasospasm) + Endovascular coiling / Surgical clipping',
          cue: 'ปวดหัวสุดในชีวิต + คอแข็ง · Nimodipine',
          trap: 'วันที่ 4–14 หลังเลือดออกแล้วอ่อนแรงใหม่ = Vasospasm (ป้องกันด้วย Nimodipine ทุกเคส!)',
          accent: '#f43f5e', vis: 'sah'
        },
        {
          id: 'edhsdh', name: 'EDH vs SDH', th: 'เลือดออกเหนือ/ใต้เยื่อดูรา (Trauma)',
          cardId: 'neuro-edhsdh', bookRef: 'B3', bookHash: '#/b3',
          nature: 'bleed', natureLabel: 'Trauma Bleed', zones: ['trauma'],
          ageText: 'อุบัติเหตุศีรษะ / ผู้สูงอายุล้ม', locText: 'EDH: โดนตีขมับ + Lucid interval · SDH: ผู้สูงอายุ/ติดเหล้า ซึมลงช้า ๆ',
          xray: 'EDH = เลนส์นูน (Biconvex, ไม่ข้าม suture) · SDH = พระจันทร์เสี้ยว (Crescent, ข้าม suture)',
          patho: 'EDH = Middle meningeal artery (แตกเร็ว) · SDH = Bridging veins (ฉีกขาดช้า ๆ)',
          tx: 'ผ่าตัดเปิดกะโหลกระบายเลือดด่วนเมื่อ Midline shift > 5 mm หรือ GCS ลดลง',
          cue: 'เลนส์นูน (EDH) vs พระจันทร์เสี้ยว (SDH)',
          trap: 'EDH ชนขมับ (pterion) มีช่วงตื่นดี (Lucid interval) แล้วทรุดฮวบ + รูม่านตาขยายข้างเดียว (Uncal herniation)',
          accent: '#a855f7', vis: 'edhsdh'
        }
      ],
      blitz: [
        { q: 'หญิง 52 ปี ปวดหัวรุนแรงสุดในชีวิตทันทีขณะออกกำลังกาย คอแข็ง ไม่มีอ่อนแรง CT เห็นเลือดรูปดาวใน basal cistern', ans: 'sah' },
        { q: 'ชาย 24 ปี โดนลูกเบสบอลกระแทกขมับ สลบไป 2 นาทีแล้วตื่นคุยรู้เรื่อง อีก 1 ชม. ซึมลง CT เห็นเงาเลนส์นูนไม่ข้าม suture', ans: 'edhsdh' },
        { q: 'ชาย 64 ปี เป็น AF ไม่กินยา พูดไม่ชัด ปากเบี้ยว แขนขวาอ่อนแรงเมื่อ 2 ชม. ก่อน CT ไม่เห็นเลือดออก', ans: 'ais' },
        { q: 'ชาย 68 ปี HTN ขาดยา BP 210/115 ปวดหัว อาเจียน อ่อนแรงซีกซ้ายและซึมลงเร็ว CT เห็นก้อนเลือดใน putamen', ans: 'ich' }
      ]
    },

    // 5. ENDOCRINE HABITUS
    {
      id: 'endocrine',
      label: 'ต่อมไร้ท่อหน้าตาเด่น (5)',
      title: 'Family 5 · ห้องแยกรูปร่าง & ใบหน้าต่อมไร้ท่อ (B10 Endo)',
      pearl: 'ดูรูปร่าง (ผอม vs อ้วนกลางลำตัว vs บวมฉุ vs มือคางใหญ่) + แลปคัดกรองตัวแรก (TSH / 1mg DST / IGF-1 / FPG)',
      filterGroups: [
        { key: 'nature', label: 'รูปร่าง (Habitus):', options: [{ id: 'all', label: 'ทั้งหมด (5)' }, { id: 'thin', label: 'ผอม/น้ำหนักลด (2)' }, { id: 'gain', label: 'อ้วน/บวม/ตัวใหญ่ (3)' }] }
      ],
      diseases: [
        {
          id: 'graves', name: "Graves' Disease", th: 'ไทรอยด์เป็นพิษ',
          cardId: 'hyperthyroidism-graves', bookRef: 'B10 · กล่อง 11', bookHash: '#/b10/11',
          nature: 'thin', natureLabel: 'Hyperthyroid', zones: ['all'],
          ageText: 'หญิง 20–40 ปี', locText: 'ผอม กินจุ ขี้ร้อน ใจสั่น มือสั่น + ตาโปน + คอโต + ผื่นหน้าแข้ง',
          xray: 'TSH ต่ำ (<0.4) + FT4/FT3 สูง · TRAb+ · RAIU สูงกระจายทั่วต่อม',
          patho: 'IgG กระตุ้น TSH receptor · Pretibial myxedema + Exophthalmos จำเพาะต่อ Graves',
          tx: 'Methimazole (1st-line; ตั้งครรภ์ไตรมาส 1 ใช้ PTU!) + Propranolol คุมใจสั่น',
          cue: 'ตาโปน + คอโต + ผอมมือสั่น',
          trap: 'Thyroid storm ต้องให้ PTU/MMI ก่อน Iodide อย่างน้อย ≥ 1 ชม. (กัน Jod-Basedow)!',
          accent: '#fb7185', vis: 'graves'
        },
        {
          id: 'hypo', name: 'Hypothyroidism', th: 'ภาวะไทรอยด์ต่ำ',
          cardId: 'hypothyroidism', bookRef: 'B10', bookHash: '#/b10',
          nature: 'gain', natureLabel: 'Hypothyroid', zones: ['all'],
          ageText: 'หญิงวัยกลางคน', locText: 'หน้าบวมฉุ ขี้หนาว ท้องผูก ผิวแห้ง ขนคิ้วหางร่วง ชีพจรช้า',
          xray: 'TSH สูง (>4.0) + FT4 ต่ำ · Anti-TPO+ (Hashimoto พบบ่อยสุด)',
          patho: 'Hashimoto thyroiditis (ทำลายต่อมด้วย autoimmune) · Delayed relaxation ankle reflex',
          tx: 'Levothyroxine (T4) กินตอนท้องว่าง · ตรวจ TSH ซ้ำใน 6–8 สัปดาห์',
          cue: 'หน้าบวมฉุ + ขี้หนาว + รีเฟลกซ์ช้า',
          trap: 'ในผู้สูงอายุ/โรคหัวใจ ให้เริ่ม Levothyroxine ขนาดต่ำ ๆ ก่อน (Start low, go slow)!',
          accent: '#60a5fa', vis: 'hypo'
        },
        {
          id: 'cushing', name: "Cushing's Syndrome", th: 'คอร์ติซอลเกิน',
          cardId: 'cushings-syndrome', bookRef: 'B10', bookHash: '#/b10',
          nature: 'gain', natureLabel: 'Hypercortisol', zones: ['all'],
          ageText: 'กินยาสเตียรอยด์ / เนื้องอก', locText: 'หน้ากลมพระจันทร์ (Moon face) หนอกหลังคอ อ้วนลงพุง แขนขาลีบ รอยแตกสีม่วง',
          xray: 'คัดกรอง: 1mg overnight DST (>1.8) / 24h UFC / Late-night salivary cortisol',
          patho: 'สาเหตุพบบ่อยสุด = Exogenous steroid (ACTH ต่ำ) · Endogenous พบบ่อยสุด = Cushing disease (Pituitary)',
          tx: 'ค่อย ๆ ลดสเตียรอยด์ (ห้ามหยุดทันที!) · ผ่าตัดเนื้องอกต่อมใต้สมอง/ต่อมหมวกไต',
          cue: 'หน้าพระจันทร์ + พุงลายม่วง + แขนขาลีบ',
          trap: 'ขั้นตอนวินิจฉัย: ยืนยัน Cortisol สูงก่อน → ค่อยเจาะ ACTH แยก ACTH-dependent vs independent!',
          accent: '#c084fc', vis: 'cushing'
        },
        {
          id: 'dm', name: 'Diabetes / DKA', th: 'เบาหวาน & ภาวะเลือดเป็นกรด',
          cardId: 'diabetes-dka', bookRef: 'B10', bookHash: '#/b10',
          nature: 'thin', natureLabel: 'Hyperglycemia', zones: ['all'],
          ageText: 'Type 1 (ผอม) / Type 2 (ปื้นดำคอ)', locText: 'หิวน้ำบ่อย ปัสสาวะบ่อย น้ำหนักลด · DKA = หายใจหอบลึก (Kussmaul) กลิ่นผลไม้',
          xray: 'FPG ≥ 126 · HbA1c ≥ 6.5% · DKA = High anion gap metabolic acidosis + Ketone+',
          patho: 'ขาด Insulin → สลายไขมันสร้าง Ketone · ปื้นดำหลังคอ (Acanthosis nigricans) = ดื้ออินซูลิน',
          tx: 'DKA: IV NSS ก่อน → เช็ก K+ ก่อนให้ IV Insulin! (ถ้า K+ < 3.3 ห้ามเพิ่งให้อินซูลิน)',
          cue: 'น้ำตาลพุ่ง · หอบ Kussmaul · เช็ก K+ ก่อน Insulin',
          trap: 'กับดัก DKA! ถึงแม้ K+ ในเลือดดูปกติ/สูง แต่ K+ รวมในร่างกายต่ำมาก → ต้องเช็ก K+ ก่อนให้อินซูลินเสมอ',
          accent: '#fbbf24', vis: 'dm'
        },
        {
          id: 'acromegaly', name: 'Acromegaly', th: 'ฮอร์โมนเจริญเติบโตเกินในผู้ใหญ่',
          cardId: null, bookRef: 'B10 · Pituitary', bookHash: '#/b10',
          nature: 'gain', natureLabel: 'GH Excess', zones: ['all'],
          ageText: 'ผู้ใหญ่ (plate ปิดแล้ว)', locText: 'คางยื่น หน้าผากโหนก จมูกโต มือเท้าใหญ่ (แหวน/รองเท้าคับ) เสียงทุ้ม',
          xray: 'คัดกรองตัวแรก = Serum IGF-1 (ไม่ใช่ GH เดี่ยว!) · ยืนยัน = OGTT ไม่กด GH',
          patho: 'Pituitary somatotroph adenoma · ตายบ่อยสุดจากโรคหัวใจ (Cardiomyopathy/HTN)',
          tx: 'Transsphenoidal surgery · ยา = Octreotide (Somatostatin analog) / Pegvisomant',
          cue: 'คางยื่น + มือเท้าโต · คัดกรองด้วย IGF-1',
          trap: 'ห้ามเจาะ Random GH เป็นตัวคัดกรองเพราะ GH หลั่งเป็นจังหวะ → ต้องเจาะ IGF-1 ก่อนเสมอ!',
          accent: '#2dd4bf', vis: 'acromegaly'
        }
      ],
      blitz: [
        { q: 'หญิง 30 ปี ผอมลง ใจสั่น ตาโปน คอโต มีผื่นหนาที่หน้าแข้ง TSH < 0.01', ans: 'graves' },
        { q: 'หญิง 42 ปี หน้ากลมเป็นพระจันทร์ อ้วนลงพุงแต่แขนขาลีบ มีรอยแตกสีม่วงกว้างที่ท้อง 1mg DST ไม่ถูกกด', ans: 'cushing' },
        { q: 'ชาย 46 ปี ใส่แหวนและรองเท้าเบอร์เดิมไม่ได้ คางยื่น ฟันห่าง ควรส่งแลปคัดกรองตัวแรกคือ IGF-1', ans: 'acromegaly' },
        { q: 'ชาย 19 ปี ปวดท้อง หอบลึกกลิ่นผลไม้ น้ำตาล 480 pH 7.18 ต้องเช็ก K+ ก่อนเริ่ม IV Insulin', ans: 'dm' }
      ]
    },

    // 6. AUTOIMMUNE & VASCULITIS
    {
      id: 'autoimmune',
      label: 'แพ้ภูมิ & เส้นเลือดอักเสบ (5)',
      title: 'Family 6 · ห้องแยกโรคแพ้ภูมิ & Vasculitis (B5 Rheum)',
      pearl: 'แยกด้วย ผื่นเด่น (Malar / Gottron / Skin tight) + แอนติบอดีจำเพาะ (anti-dsDNA / Scl-70 / Jo-1 / c-ANCA) + ขนาดเส้นเลือด!',
      filterGroups: [
        { key: 'nature', label: 'กลุ่ม:', options: [{ id: 'all', label: 'ทั้งหมด (5)' }, { id: 'ctd', label: 'Connective Tissue (3)' }, { id: 'vasc', label: 'Vasculitis (2)' }] }
      ],
      diseases: [
        {
          id: 'sle', name: 'SLE', th: 'โรคพุ่มพวง',
          cardId: 'msk-sle', bookRef: 'B5', bookHash: '#/b5',
          nature: 'ctd', natureLabel: 'ANA · dsDNA', zones: ['all'],
          ageText: 'หญิงวัยเจริญพันธุ์', locText: 'ผื่นผีเสื้อที่แก้ม (เว้นร่องแก้ม!) + ปวดข้อ + แพ้แดด + ไตอักเสบ',
          xray: 'คัดกรอง: ANA (ไวสุด) · ยืนยัน: Anti-dsDNA (ตามโรคไต/กำเริบ) & Anti-Smith (จำเพาะสุด)',
          patho: 'Type III hypersensitivity (Immune complex) · C3/C4 ต่ำตอนกำเริบ',
          tx: 'Hydroxychloroquine ทุกเคส + กันแดด · กำเริบรุนแรง/ไตอักเสบ = Steroid + MMF/Cyclophosphamide',
          cue: 'ผื่นผีเสื้อเว้นร่องแก้ม + Anti-dsDNA',
          trap: 'Drug-induced lupus (Hydralazine, Procainamide, Isoniazid) จะเป็น Anti-histone+ และไม่ค่อยโดนไต!',
          accent: '#f472b6', vis: 'sle'
        },
        {
          id: 'ssc', name: 'Systemic Sclerosis', th: 'โรคหนังแข็ง',
          cardId: 'msk-ssc', bookRef: 'B5', bookHash: '#/b5',
          nature: 'ctd', natureLabel: 'Scl-70 / Centromere', zones: ['all'],
          ageText: 'หญิง 30–50 ปี', locText: 'ผิวหนังตึงแข็ง ปากจีบ นิ้วซีดม่วงเมื่อโดนเย็น (Raynaud) กลืนลำบาก',
          xray: 'Diffuse = Anti-Scl-70 (ปอดพัง ILD/ไตวิกฤต) · Limited (CREST) = Anti-centromere (PAH)',
          patho: 'Fibrosis สะสมคอลลาเจนทั่วผิวหนังและอวัยวะภายใน · Scleroderma renal crisis',
          tx: 'Raynaud = CCB (Nifedipine) · Scleroderma renal crisis = ACEi (Captopril) ทันที!',
          cue: 'หนังตึง + นิ้วซีด Raynaud · CREST',
          trap: 'ห้ามให้ Steroid ขนาดสูงใน Diffuse SSc เพราะกระตุ้น Scleroderma renal crisis (รักษาด้วย ACEi)!',
          accent: '#38bdf8', vis: 'ssc'
        },
        {
          id: 'dmpm', name: 'Dermatomyositis', th: 'กล้ามเนื้ออักเสบพร้อมผื่น',
          cardId: 'msk-dmpm', bookRef: 'B5', bookHash: '#/b5',
          nature: 'ctd', natureLabel: 'CK ↑ · Anti-Jo1', zones: ['all'],
          ageText: 'ผู้ใหญ่ (คัดกรองมะเร็ง!)', locText: 'กล้ามเนื้อต้นแขนต้นขาอ่อนแรง (ลุกจากเก้าอี้ลำบาก) + ผื่นม่วงเปลือกตา (Heliotrope) + Gottron papules',
          xray: 'CK พุ่งสูงมาก · Anti-Jo-1 (ปอด ILD) · Anti-Mi-2 · ยืนยัน = Muscle biopsy',
          patho: 'CD4+ T-cell + Perifascicular atrophy · สัมพันธ์กับมะเร็งซ่อนเร้น (Occult malignancy)',
          tx: 'High-dose Corticosteroid (Prednisolone) + คัดกรองมะเร็งตามอายุทุกเคส!',
          cue: 'เปลือกตาม่วง + ตุ่มหลังข้อนิ้ว + ลุกไม่ขึ้น',
          trap: 'เจอ Dermatomyositis ในผู้ใหญ่ต้อง "คัดกรองมะเร็ง" เสมอ (ปอด ลำไส้ รังไข่ เต้านม)!',
          accent: '#a855f7', vis: 'dmpm'
        },
        {
          id: 'gca', name: 'Giant Cell Arteritis', th: 'หลอดเลือดขมับอักเสบ',
          cardId: 'msk-gca', bookRef: 'B5', bookHash: '#/b5',
          nature: 'vasc', natureLabel: 'Large Vessel · >50y', zones: ['all'],
          ageText: 'ผู้สูงอายุ > 50 ปี', locText: 'ปวดขมับข้างเดียว + ปวดกรามเวลาเคี้ยว (Jaw claudication) + ตามัวฉับพลัน!',
          xray: 'ESR พุ่งสูงมาก (>50–100) · ยืนยัน = Temporal artery biopsy (Skip lesions)',
          patho: 'Granulomatous inflammation ของหลอดเลือดแดงใหญ่ · พบร่วมกับ Polymyalgia rheumatica',
          tx: 'ให้ High-dose Steroid ทันทีห้ามรอผล Biopsy! (ป้องกันตาบอดถาวรจาก AION)',
          cue: '>50 ปี ปวดขมับ + เคี้ยวปวดกราม · ให้ Steroid ทันที',
          trap: 'ห้ามรอผล Temporal artery biopsy ก่อนเริ่มสเตียรอยด์เด็ดขาด เพราะคนไข้อาจตาบอดถาวรในไม่กี่ชม.!',
          accent: '#f59e0b', vis: 'gca'
        },
        {
          id: 'anca', name: 'ANCA Vasculitis (GPA)', th: 'เส้นเลือดเล็กอักเสบ (ไซนัส-ปอด-ไต)',
          cardId: 'msk-anca', bookRef: 'B5', bookHash: '#/b5',
          nature: 'vasc', natureLabel: 'Small Vessel · ANCA', zones: ['all'],
          ageText: 'ผู้ใหญ่', locText: 'ไซนัสอักเสบเรื้อรัง/จมูกยุบ (Saddle nose) + ไอเป็นเลือด + ปัสสาวะเป็นเลือด (RPGN)',
          xray: 'GPA = c-ANCA (PR3) · MPA / EGPA (หอบหืด+Eos) = p-ANCA (MPO)',
          patho: 'Pauci-immune crescentic glomerulonephritis (ไม่ติดสี IF)',
          tx: 'High-dose Steroid + Cyclophosphamide หรือ Rituximab',
          cue: 'Triad: จมูกยุบ + ปอดเป็นโพรง + ไตวายเร็ว',
          trap: 'แยก GPA (c-ANCA, มีจมูก/ไซนัส+granuloma) vs MPA (p-ANCA, ไม่มีจมูก/granuloma) vs EGPA (p-ANCA + หอบหืด + Eos)',
          accent: '#ef4444', vis: 'anca'
        }
      ],
      blitz: [
        { q: 'หญิง 68 ปี ปวดขมับขวา ปวดกรามเวลาเคี้ยวข้าว ESR 96 ต้องรีบให้ High-dose Steroid ทันทีก่อนทำ Biopsy', ans: 'gca' },
        { q: 'หญิง 26 ปี ผื่นแดงรูปผีเสื้อที่แก้มเว้นร่องแก้ม ปวดข้อ Anti-dsDNA บวก C3/C4 ต่ำ', ans: 'sle' },
        { q: 'ชาย 50 ปี ไซนัสอักเสบเรื้อรังดั้งจมูกยุบ ไอเป็นเลือด ปัสสาวะเป็นเลือด c-ANCA (PR3) บวก', ans: 'anca' },
        { q: 'หญิง 54 ปี ลุกจากเก้าอี้ไม่ไหว เปลือกตาม่วง (Heliotrope rash) มีตุ่มหลังข้อนิ้ว (Gottron) CK 4,200', ans: 'dmpm' }
      ]
    }
  ];

  function renderPatientSVG(d, dark) {
    const glassL = dark ? 'rgba(207,250,254,0.18)' : 'rgba(255,255,255,0.88)';
    const glassR = dark ? 'rgba(125,211,252,0.1)' : 'rgba(203,213,225,0.52)';
    const stroke = dark ? '#7dd3fc' : '#64748b';
    const bone = dark ? 'rgba(226,232,240,0.42)' : 'rgba(71,85,105,0.36)';
    const ac = d.accent;
    const v = d.vis;

    let torso = `<polygon points="50,40 67,91 33,91" fill="${glassL}" stroke="${stroke}" stroke-opacity="0.5" stroke-width="1"/>
                 <polygon points="50,40 67,91 50,91" fill="${glassR}"/>`;
    if (v === 'cushing' || v === 'hypo') {
      torso = `<ellipse cx="50" cy="67" rx="20" ry="25" fill="${glassL}" stroke="${stroke}" stroke-opacity="0.5" stroke-width="1"/>
               <path d="M50,42 A20,25 0 0 1 50,92 Z" fill="${glassR}"/>`;
    } else if (v === 'graves' || v === 'dm' || v === 'tbmen') {
      torso = `<polygon points="50,40 63,91 37,91" fill="${glassL}" stroke="${stroke}" stroke-opacity="0.5" stroke-width="1"/>
               <polygon points="50,40 63,91 50,91" fill="${glassR}"/>`;
    }

    let pat = '';
    if (v === 'osteochondroma') {
      pat = `<g class="dmr-organ" color="${ac}"><path d="M56,104 L69,94" stroke="${ac}" stroke-width="4.5" stroke-linecap="round"/><path d="M65,90 Q74,88 73,98" fill="none" stroke="#a7f3d0" stroke-width="3.2" stroke-linecap="round"/></g>`;
    } else if (v === 'enchondroma') {
      pat = `<g class="dmr-organ" color="${ac}"><circle cx="22" cy="84" r="7" fill="${ac}" opacity="0.38"/><circle cx="78" cy="84" r="7" fill="${ac}" opacity="0.38"/><circle cx="44" cy="144" r="3.8" fill="${ac}"/><circle cx="56" cy="144" r="3.8" fill="${ac}"/></g>`;
    } else if (v === 'osteoid') {
      pat = `<g class="dmr-organ" color="${ac}"><circle cx="58" cy="112" r="6" fill="none" stroke="${ac}" stroke-width="2.2"/><circle cx="58" cy="112" r="2.4" fill="#ef4444"/></g><path d="M80,14 A8,8 0 1,1 74,27 A6,6 0 1,0 80,14 Z" fill="#fde047"/><rect x="70" y="106" width="13" height="5.5" rx="2.7" fill="#34d399" stroke="#fff" stroke-width="0.7"/>`;
    } else if (v === 'osteosarcoma') {
      pat = `<g class="dmr-organ" color="${ac}"><circle cx="56" cy="108" r="7.5" fill="${ac}" opacity="0.55"/><g stroke="#fef08a" stroke-width="1.4" stroke-linecap="round"><line x1="56" y1="96" x2="56" y2="90"/><line x1="65" y1="100" x2="71" y2="96"/><line x1="67" y1="108" x2="74" y2="108"/><line x1="65" y1="116" x2="71" y2="120"/></g><polygon points="58,97 65,103 58,103" fill="#fde047"/><circle cx="44" cy="57" r="2.2" fill="${ac}"/><circle cx="56" cy="60" r="2.2" fill="${ac}"/></g>`;
    } else if (v === 'ewing') {
      pat = `<g class="dmr-organ" color="${ac}"><ellipse cx="56" cy="103" rx="9" ry="13" fill="none" stroke="${ac}" stroke-width="1.5"/><ellipse cx="56" cy="103" rx="6" ry="9.5" fill="none" stroke="#fde047" stroke-width="1.3"/><ellipse cx="56" cy="103" rx="3" ry="6" fill="${ac}" opacity="0.65"/><ellipse cx="50" cy="84" rx="11" ry="4" fill="${ac}" opacity="0.35"/></g><path d="M70,18 Q73,22 70,26 M75,16 Q78,21 75,26" fill="none" stroke="#f87171" stroke-width="1.6" stroke-linecap="round"/>`;
    } else if (v === 'gct') {
      pat = `<g class="dmr-organ" color="${ac}"><circle cx="54" cy="117" r="5" fill="${ac}" fill-opacity="0.35" stroke="#e9d5ff" stroke-width="1.3"/><circle cx="60" cy="114" r="4" fill="${ac}" fill-opacity="0.35" stroke="#e9d5ff" stroke-width="1.2"/><circle cx="59" cy="120" r="3.6" fill="${ac}" fill-opacity="0.35" stroke="#e9d5ff" stroke-width="1.2"/></g>`;
    } else if (v === 'chondroblastoma') {
      pat = `<g class="dmr-organ" color="${ac}"><circle cx="56" cy="118" r="7.5" fill="${ac}" fill-opacity="0.3" stroke="#ffffff" stroke-width="2"/><path d="M51,115 L61,121 M51,121 L61,115 M56,111 L56,125" stroke="#bae6fd" stroke-width="1"/></g>`;
    } else if (v === 'chondrosarcoma') {
      pat = `<g class="dmr-organ" color="${ac}"><ellipse cx="50" cy="84" rx="15" ry="7" fill="${ac}" opacity="0.38"/><circle cx="43" cy="83" r="2.3" fill="#fef08a"/><circle cx="50" cy="86" r="2.5" fill="#fbcfe8"/><circle cx="57" cy="83" r="2.4" fill="#fef08a"/><circle cx="64" cy="50" r="4.5" fill="${ac}" opacity="0.55"/></g>`;
    } else if (v === 'septic') {
      pat = `<g class="dmr-organ" color="${ac}"><circle cx="56" cy="117" r="10" fill="${ac}" opacity="0.55"/><circle cx="56" cy="117" r="4.5" fill="#fef08a"/></g><path d="M70,18 Q73,22 70,26 M75,16 Q78,21 75,26" fill="none" stroke="#f87171" stroke-width="1.6" stroke-linecap="round"/>`;
    } else if (v === 'gout') {
      pat = `<g class="dmr-organ" color="${ac}"><circle cx="59" cy="144" r="8" fill="${ac}" opacity="0.58"/><line x1="69" y1="138" x2="82" y2="144" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/></g>`;
    } else if (v === 'cppd') {
      pat = `<g class="dmr-organ" color="${ac}"><circle cx="56" cy="117" r="8.5" fill="${ac}" opacity="0.35"/><path d="M49,117 Q56,114 63,117" fill="none" stroke="#ffffff" stroke-width="2"/><polygon points="75,112 81,117 75,122 69,117" fill="#38bdf8" stroke="#fff" stroke-width="1"/></g>`;
    } else if (v === 'ra') {
      pat = `<g class="dmr-organ" color="${ac}"><circle cx="22" cy="84" r="7.5" fill="${ac}" opacity="0.58"/><circle cx="78" cy="84" r="7.5" fill="${ac}" opacity="0.58"/></g>`;
    } else if (v === 'oa') {
      pat = `<g class="dmr-organ" color="${ac}"><circle cx="44" cy="117" r="6.5" fill="${ac}" opacity="0.45"/><circle cx="56" cy="117" r="6.5" fill="${ac}" opacity="0.45"/><circle cx="20" cy="86" r="3" fill="#fde047"/><circle cx="80" cy="86" r="3" fill="#fde047"/></g>`;
    } else if (v === 'as') {
      pat = `<g class="dmr-organ" color="${ac}"><line x1="50" y1="45" x2="50" y2="88" stroke="${ac}" stroke-width="5" stroke-linecap="round"/><line x1="46" y1="54" x2="54" y2="54" stroke="#fff" stroke-width="1.3"/><line x1="46" y1="64" x2="54" y2="64" stroke="#fff" stroke-width="1.3"/><line x1="46" y1="74" x2="54" y2="74" stroke="#fff" stroke-width="1.3"/></g>`;
    } else if (v === 'bacmen' || v === 'viralmen' || v === 'tbmen' || v === 'crypto') {
      pat = `<g class="dmr-organ" color="${ac}">
        <path d="M40,26 A10,10 0 0 1 60,26" fill="none" stroke="${ac}" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="44" y1="38" x2="44" y2="45" stroke="${ac}" stroke-width="2.2"/><line x1="56" y1="38" x2="56" y2="45" stroke="${ac}" stroke-width="2.2"/>
        ${v === 'bacmen' ? '<circle cx="38" cy="64" r="2" fill="#ef4444"/><circle cx="60" cy="70" r="2" fill="#ef4444"/><circle cx="47" cy="78" r="2" fill="#ef4444"/>' : ''}
        ${v === 'crypto' ? '<circle cx="74" cy="24" r="6" fill="none" stroke="#e9d5ff" stroke-width="1.6" stroke-dasharray="2 1.5"/><circle cx="74" cy="24" r="2.5" fill="#c084fc"/>' : ''}
        ${v === 'tbmen' ? '<line x1="45" y1="28" x2="55" y2="28" stroke="#fde047" stroke-width="1.4"/>' : ''}
      </g>`;
    } else if (v === 'ais' || v === 'ich' || v === 'sah' || v === 'edhsdh') {
      pat = `<g class="dmr-organ" color="${ac}">
        ${v === 'ais' ? '<path d="M50,19 A9,9 0 0 1 59,28 L50,28 Z" fill="#38bdf8" opacity="0.85"/><line x1="36" y1="52" x2="23" y2="83" stroke="#38bdf8" stroke-width="3" stroke-dasharray="3 2"/>' : ''}
        ${v === 'ich' ? '<circle cx="53" cy="24" r="4.5" fill="#ef4444"/><circle cx="53" cy="24" r="2" fill="#fef08a"/>' : ''}
        ${v === 'sah' ? '<polygon points="50,16 53,22 59,23 54,27 56,33 50,29 44,33 46,27 41,23 47,22" fill="#f43f5e" opacity="0.85"/>' : ''}
        ${v === 'edhsdh' ? '<path d="M42,20 Q38,26 42,32 Q46,26 42,20 Z" fill="#fde047"/><path d="M58,19 Q63,26 58,33 Q60,26 58,19 Z" fill="#a855f7"/>' : ''}
      </g>`;
    } else if (v === 'graves') {
      pat = `<g class="dmr-organ" color="${ac}"><path d="M44,41 Q47,38 50,42 Q53,38 56,41 Q56,45 50,44 Q44,45 44,41 Z" fill="${ac}"/><circle cx="46.5" cy="28.5" r="2.3" fill="#fff" stroke="#0f172a" stroke-width="0.9"/><circle cx="53.5" cy="28.5" r="2.3" fill="#fff" stroke="#0f172a" stroke-width="0.9"/><ellipse cx="44" cy="130" rx="2.8" ry="4.5" fill="${ac}" opacity="0.7"/><ellipse cx="56" cy="130" rx="2.8" ry="4.5" fill="${ac}" opacity="0.7"/></g>`;
    } else if (v === 'hypo') {
      pat = `<g class="dmr-organ" color="${ac}"><path d="M45,42 Q50,45 55,42" fill="none" stroke="${ac}" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="28" r="10.5" fill="${ac}" opacity="0.22"/></g>`;
    } else if (v === 'cushing') {
      pat = `<g class="dmr-organ" color="${ac}"><path d="M41,68 Q40,76 42,83 M47,67 Q46,76 48,84 M53,67 Q54,76 52,84 M59,68 Q60,76 58,83" stroke="#a855f7" stroke-width="1.8" stroke-linecap="round"/></g>`;
    } else if (v === 'dm') {
      pat = `<g class="dmr-organ" color="${ac}"><rect x="43" y="66" width="14" height="5" rx="2.5" fill="${ac}"/><circle cx="43" cy="144" r="3" fill="#ef4444"/></g>`;
    } else if (v === 'acromegaly') {
      pat = `<g class="dmr-organ" color="${ac}"><ellipse cx="50" cy="35" rx="6.5" ry="4" fill="${ac}" opacity="0.65"/><circle cx="22" cy="85" r="6" fill="${ac}" opacity="0.55"/><circle cx="78" cy="85" r="6" fill="${ac}" opacity="0.55"/><ellipse cx="43" cy="145" rx="5.5" ry="3" fill="${ac}" opacity="0.6"/><ellipse cx="57" cy="145" rx="5.5" ry="3" fill="${ac}" opacity="0.6"/></g>`;
    } else if (v === 'sle') {
      pat = `<g class="dmr-organ" color="${ac}"><path d="M43,29 Q47,26 50,29 Q53,26 57,29 Q54,32 50,30 Q46,32 43,29 Z" fill="${ac}"/><ellipse cx="44" cy="72" rx="3" ry="4.5" fill="${ac}" opacity="0.75"/><ellipse cx="56" cy="72" rx="3" ry="4.5" fill="${ac}" opacity="0.75"/></g>`;
    } else if (v === 'ssc') {
      pat = `<g class="dmr-organ" color="${ac}"><circle cx="22" cy="84" r="6" fill="#38bdf8" opacity="0.75"/><circle cx="78" cy="84" r="6" fill="#a855f7" opacity="0.75"/><ellipse cx="45" cy="57" rx="4" ry="7" fill="${ac}" opacity="0.45"/><ellipse cx="55" cy="57" rx="4" ry="7" fill="${ac}" opacity="0.45"/></g>`;
    } else if (v === 'dmpm') {
      pat = `<g class="dmr-organ" color="${ac}"><ellipse cx="46.5" cy="26.5" rx="3" ry="1.8" fill="#a855f7"/><ellipse cx="53.5" cy="26.5" rx="3" ry="1.8" fill="#a855f7"/><rect x="40" y="92" width="7" height="16" rx="3.5" fill="${ac}" opacity="0.5"/><rect x="53" y="92" width="7" height="16" rx="3.5" fill="${ac}" opacity="0.5"/></g>`;
    } else if (v === 'gca') {
      pat = `<g class="dmr-organ" color="${ac}"><path d="M41,22 Q39,26 41,30" fill="none" stroke="${ac}" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="25" r="5" fill="${ac}" opacity="0.38"/></g>`;
    } else if (v === 'anca') {
      pat = `<g class="dmr-organ" color="${ac}"><circle cx="50" cy="29" r="3" fill="${ac}"/><ellipse cx="45" cy="57" rx="4" ry="6.5" fill="${ac}" opacity="0.6"/><ellipse cx="55" cy="57" rx="4" ry="6.5" fill="${ac}" opacity="0.6"/><ellipse cx="44" cy="73" rx="3" ry="4.5" fill="${ac}" opacity="0.75"/><ellipse cx="56" cy="73" rx="3" ry="4.5" fill="${ac}" opacity="0.75"/></g>`;
    }

    const headRx = (v === 'cushing' || v === 'hypo') ? 11 : 9;
    const isOlder = ['chondrosarcoma', 'cppd', 'oa', 'gca'].includes(v);
    const hairCol = isOlder ? '#cbd5e1' : (dark ? '#38bdf8' : '#334155');

    return `
      <svg viewBox="0 0 100 156" class="dmr-svg" aria-hidden="true">
        <ellipse cx="50" cy="149" rx="22" ry="4" fill="${dark ? '#020617' : '#94a3b8'}" opacity="0.45"/>
        <g stroke="${bone}" stroke-width="3.2" stroke-linecap="round">
          <line x1="44" y1="90" x2="44" y2="142"/><line x1="56" y1="90" x2="56" y2="142"/>
          <line x1="36" y1="52" x2="23" y2="83"/><line x1="64" y1="52" x2="77" y2="83"/>
        </g>
        <circle cx="44" cy="117" r="2.4" fill="none" stroke="${bone}" stroke-width="0.9"/>
        <circle cx="56" cy="117" r="2.4" fill="none" stroke="${bone}" stroke-width="0.9"/>
        ${torso}
        <ellipse cx="50" cy="28" rx="${headRx}" ry="9.5" fill="${dark ? '#f8fafc' : '#fce5d4'}" stroke="${stroke}" stroke-opacity="0.45" stroke-width="0.9"/>
        <path d="M${50 - headRx},26 C${50 - headRx},17 ${50 + headRx},17 ${50 + headRx},26 C55,22 45,22 ${50 - headRx},26 Z" fill="${hairCol}" fill-opacity="${dark ? 0.65 : 0.88}"/>
        <circle cx="46.8" cy="28.5" r="1.2" fill="#0f172a"/>
        <circle cx="53.2" cy="28.5" r="1.2" fill="#0f172a"/>
        ${pat}
      </svg>`;
  }

  function renderDiffRoom(host, opts) {
    if (!host) return;
    const o = opts || {};
    const dark = !!o.dark;
    const cards = o.cards || [];
    const cardSet = new Set(cards.map(c => c.id));
    const rs = o.roomState || {
      famIdx: 0,
      blind: false,
      filters: { nature: 'all', zone: 'all', age: 'all' },
      selectedId: FAMILIES[0].diseases[3].id,
      vsIds: [],
      vsOpen: false,
      blitzActive: false,
      blitzQIdx: 0,
      blitzScore: 0
    };
    let blitzLocked = false;

    function curFam() { return FAMILIES[rs.famIdx] || FAMILIES[0]; }
    function matchesFilters(d) {
      if (rs.filters.nature !== 'all' && d.nature !== rs.filters.nature) return false;
      if (rs.filters.zone !== 'all' && !(d.zones || []).includes(rs.filters.zone)) return false;
      if (rs.filters.age !== 'all' && !(d.ages || []).includes(rs.filters.age)) return false;
      return true;
    }

    function draw() {
      const fam = curFam();
      const anyFilter = rs.filters.nature !== 'all' || rs.filters.zone !== 'all' || rs.filters.age !== 'all';
      const matchCount = fam.diseases.filter(matchesFilters).length;
      const hideNames = rs.blind || rs.blitzActive;
      const curD = fam.diseases.find(x => x.id === rs.selectedId) || fam.diseases[0];
      const q = fam.blitz[rs.blitzQIdx % fam.blitz.length];

      const tabsHtml = FAMILIES.map((f, idx) => `
        <button type="button" class="dmr-fam-tab${idx === rs.famIdx ? ' on' : ''}" data-dmr-fam="${idx}">${esc(f.label)}</button>
      `).join('');

      const filtersHtml = !rs.blitzActive ? `
        <div class="dmr-filters">
          ${fam.filterGroups.map(fg => `
            <div class="dmr-frow">
              <span class="dmr-flbl">${esc(fg.label)}</span>
              ${fg.options.map(opt => `
                <button type="button" class="dmr-fchip${rs.filters[fg.key] === opt.id ? ' on' : ''}" data-dmr-fk="${esc(fg.key)}" data-dmr-fv="${esc(opt.id)}">${esc(opt.label)}</button>
              `).join('')}
            </div>
          `).join('')}
        </div>` : '';

      const blitzHtml = rs.blitzActive ? `
        <div class="dmr-blitz">
          <div class="dmr-blitz-top">
            <div class="dmr-blitz-meta">
              <span class="dmr-blitz-tag">TRIAGE BLITZ</span>
              <span>ข้อ ${(rs.blitzQIdx % fam.blitz.length) + 1} / ${fam.blitz.length}</span>
              <b class="dmr-blitz-sc">คะแนน: ${rs.blitzScore}</b>
            </div>
            <div class="dmr-blitz-acts">
              <button type="button" class="dmr-btn" data-dmr-bskip>ข้ามข้อ →</button>
              <button type="button" class="dmr-btn" data-dmr-bexit>✕ ออกจากโหมดสอบ</button>
            </div>
          </div>
          <div class="dmr-blitz-q">โจทย์: "${esc(q.q)}"</div>
          <div class="dmr-blitz-fb" data-dmr-bfb></div>
        </div>` : '';

      const lineupHtml = fam.diseases.map(d => {
        const isMatch = rs.blitzActive ? true : matchesFilters(d);
        const isSel = !rs.blitzActive && rs.selectedId === d.id;
        const isVs = rs.vsIds.includes(d.id);
        const hasMain = !!(d.cardId && cardSet.has(d.cardId));
        return `
          <div class="dmr-slot${anyFilter && !rs.blitzActive ? (isMatch ? ' is-match' : ' is-dim') : ''}${isSel ? ' is-selected' : ''}"
               style="--dmr-ac:${esc(d.accent)}" data-dmr-pick="${esc(d.id)}">
            <div class="dmr-beam"></div>
            ${!rs.blitzActive ? `<button type="button" class="dmr-vs-pill${isVs ? ' on' : ''}" data-dmr-vs="${esc(d.id)}">${isVs ? '✓ VS' : '+VS'}</button>` : ''}
            <div class="dmr-fig">${renderPatientSVG(d, dark)}</div>
            <div class="dmr-plate">
              <i style="background:${esc(d.accent)}"></i>
              <span>${hideNames ? '???' : esc(d.name)}</span>
              ${(!hideNames && hasMain) ? '<b class="dmr-has-card" title="มีการ์ดคนไข้หลัก">ID</b>' : ''}
            </div>
          </div>`;
      }).join('');

      let bottomHtml = '';
      if (!rs.blitzActive) {
        if (rs.vsOpen && rs.vsIds.length >= 2) {
          const list = rs.vsIds.map(id => fam.diseases.find(x => x.id === id)).filter(Boolean);
          bottomHtml = `
            <section class="dmr-detail">
              <div class="dmr-det-hd">
                <div><span class="dmr-vs-badge">VS COMPARE</span> <b>${esc(list.map(x => x.name).join(' vs '))}</b></div>
                <button type="button" class="dmr-btn" data-dmr-vs-close>✕ กลับดูรายโรค</button>
              </div>
              <div class="dmr-vs-grid" style="--dmr-cols:${list.length}">
                ${list.map(d => {
                  const hasMain = !!(d.cardId && cardSet.has(d.cardId));
                  return `
                    <div class="dmr-vs-col" style="border-top:3px solid ${esc(d.accent)}">
                      <div class="dmr-vs-col-h">
                        <div><b>${esc(d.name)}</b><small>${esc(d.th)}</small></div>
                        ${hasMain ? `<button type="button" class="dmr-go-sm" data-dmr-go="${esc(d.cardId)}" style="background:${esc(d.accent)}">การ์ดหลัก ↗</button>` : `<a class="dmr-book-sm" href="${esc(d.bookHash || '#/b5')}">${esc(d.bookRef)} ↗</a>`}
                      </div>
                      <div class="dmr-vs-rows">
                        <div><span>อายุ/อาการ:</span> <b>${esc(d.ageText)}</b> · ${esc(d.locText)}</div>
                        <div><span>X-ray/Lab:</span> <b style="color:${esc(d.accent)}">${esc(d.xray)}</b></div>
                        <div><span>พยาธิ/กลไก:</span> ${esc(d.patho)}</div>
                        <div><span>การรักษาหลัก:</span> <b>${esc(d.tx)}</b></div>
                        <div class="dmr-trap-box"><b>กับดักข้อสอบ:</b> ${esc(d.trap)}</div>
                      </div>
                    </div>`;
                }).join('')}
              </div>
            </section>`;
        } else if (curD) {
          const hasMain = !!(curD.cardId && cardSet.has(curD.cardId));
          const actionBtn = hasMain
            ? `<button type="button" class="dmr-go-main" data-dmr-go="${esc(curD.cardId)}" style="background:${esc(curD.accent)}">เปิดการ์ดคนไข้หลัก ↗</button>`
            : `<a class="dmr-book-btn" href="${esc(curD.bookHash || '#/b5')}">อ่านตำรา ${esc(curD.bookRef)} ↗</a>`;

          bottomHtml = `
            <section class="dmr-detail">
              <div class="dmr-det-hd">
                <div class="dmr-det-title-wrap">
                  <div class="dmr-det-title-row">
                    <i style="background:${esc(curD.accent)}"></i>
                    <h3>${esc(curD.name)}</h3>
                    <span class="dmr-det-th">· ${esc(curD.th)}</span>
                    <span class="dmr-nat-pill" style="background:${esc(curD.accent)}24;color:${esc(curD.accent)}">${esc(curD.natureLabel)}</span>
                    ${hasMain ? '<span class="dmr-linked-pill">เชื่อมการ์ดหลักแล้ว</span>' : ''}
                  </div>
                  <p class="dmr-pearl"><b>สูตรจำทั้ง Family:</b> ${esc(fam.pearl)}</p>
                </div>
                ${actionBtn}
              </div>
              <div class="dmr-det-grid">
                <div class="dmr-det-box">
                  <div class="dmr-det-k">1. อายุ &amp; อาการนำ</div>
                  <b>${esc(curD.ageText)}</b>
                  <p>${esc(curD.locText)}</p>
                </div>
                <div class="dmr-det-box">
                  <div class="dmr-det-k">2. X-ray / Lab เด่น</div>
                  <b style="color:${esc(curD.accent)}">${esc(curD.xray)}</b>
                </div>
                <div class="dmr-det-box">
                  <div class="dmr-det-k">3. พยาธิ / พันธุกรรม</div>
                  <p>${esc(curD.patho)}</p>
                </div>
                <div class="dmr-det-box is-tx">
                  <div class="dmr-det-k">4. การรักษาหลัก (1st-line)</div>
                  <p>${esc(curD.tx)}</p>
                </div>
                <div class="dmr-det-box is-trap">
                  <div class="dmr-det-k">5. กับดักข้อสอบ</div>
                  <p>${esc(curD.trap)}</p>
                </div>
              </div>
            </section>`;
        }
      }

      host.innerHTML = `
        <div class="dmr-wrap ${dark ? 'is-dark' : 'is-light'}">
          <div class="dmr-topbar">
            <div class="dmr-fam-tabs">${tabsHtml}</div>
            <div class="dmr-actions">
              ${rs.vsIds.length >= 2 ? `<button type="button" class="dmr-btn is-amber" data-dmr-vs-open>${rs.vsOpen ? `✕ ปิดเทียบ (${rs.vsIds.length})` : `เทียบชิดกัน (${rs.vsIds.length})`}</button>` : ''}
              <button type="button" class="dmr-btn is-blitz${rs.blitzActive ? ' on' : ''}" data-dmr-blitz>${rs.blitzActive ? '✕ จบโหมดสอบ' : 'สอบแยกโรคด่วน (Blitz)'}</button>
              <button type="button" class="dmr-btn${rs.blind ? ' on' : ''}" data-dmr-blind>${rs.blind ? 'แสดงชื่อโรค' : 'ซ่อนชื่อโรค'}</button>
            </div>
          </div>

          ${blitzHtml}
          ${filtersHtml}

          <section class="dmr-hall ${dark ? 'is-dark' : 'is-light'}" data-dmr-hall>
            <div class="dmr-hall-hd">
              <div>
                <i class="dmr-hall-dot"></i>
                <b>${esc(fam.title)}</b>
                <small>${rs.blitzActive ? '· กดเลือกคนไข้ที่ตรงกับโจทย์ด้านบน!' : '· ลากเมาส์ชี้ดูจุดต่าง · คลิกดูรายละเอียดลึกด้านล่าง · กด +VS เทียบคู่'}</small>
              </div>
              <span class="dmr-hall-cnt">${anyFilter && !rs.blitzActive ? `ไฟส่อง ${matchCount}/${fam.diseases.length}` : `${fam.diseases.length} โรคยืนเรียงพร้อมกัน`}</span>
            </div>
            <div class="dmr-stage">
              <div class="dmr-scale"><span>180 cm</span><span>150 cm</span><span>120 cm</span><span>90 cm</span></div>
              <div class="dmr-floor"></div>
              <div class="dmr-row">${lineupHtml}</div>
            </div>
            <div class="dmr-tip" data-dmr-tip hidden></div>
          </section>

          ${bottomHtml}
        </div>`;

      bind();
    }

    function bind() {
      const fam = curFam();
      const hall = host.querySelector('[data-dmr-hall]');
      const tip = host.querySelector('[data-dmr-tip]');

      const hideTip = () => { if (tip) tip.hidden = true; };
      const showTip = (d, slotEl) => {
        if (rs.blitzActive || !hall || !tip) return;
        const hRect = hall.getBoundingClientRect();
        const sRect = slotEl.getBoundingClientRect();
        const cx = sRect.left - hRect.left + sRect.width / 2;
        const clampedX = Math.max(138, Math.min(hRect.width - 138, cx));
        const topSpace = sRect.top - hRect.top;
        tip.style.left = clampedX + 'px';
        tip.style.top = (topSpace > 145 ? topSpace - 136 : sRect.bottom - hRect.top + 8) + 'px';
        const hasMain = !!(d.cardId && cardSet.has(d.cardId));
        tip.innerHTML = `
          <div class="dmr-tip-h">
            <b>${rs.blind ? '??? (ซ่อนชื่อ)' : esc(d.name)}</b>
            <span style="background:${esc(d.accent)}28;color:${esc(d.accent)}">${esc(d.natureLabel)}</span>
          </div>
          <div class="dmr-tip-sub">${esc(d.ageText)} · ${esc(d.locText)}</div>
          <div class="dmr-tip-xr" style="color:${esc(d.accent)}">${esc(d.xray)}</div>
          <div class="dmr-tip-ft"><span>${esc(d.cue)}</span><span>${hasMain ? 'ID การ์ดหลัก' : esc(d.bookRef)}</span></div>`;
        tip.hidden = false;
      };

      host.querySelectorAll('[data-dmr-fam]').forEach(b => {
        b.onclick = () => {
          rs.famIdx = +b.dataset.dmrFam;
          rs.filters = { nature: 'all', zone: 'all', age: 'all' };
          rs.selectedId = FAMILIES[rs.famIdx].diseases[0].id;
          rs.vsIds = [];
          rs.vsOpen = false;
          rs.blitzActive = false;
          draw();
        };
      });

      host.querySelectorAll('[data-dmr-fk]').forEach(b => {
        b.onclick = () => { rs.filters[b.dataset.dmrFk] = b.dataset.dmrFv; draw(); };
      });

      host.querySelectorAll('[data-dmr-vs]').forEach(b => {
        b.onclick = e => {
          e.stopPropagation();
          const id = b.dataset.dmrVs;
          if (rs.vsIds.includes(id)) rs.vsIds = rs.vsIds.filter(x => x !== id);
          else if (rs.vsIds.length < 3) rs.vsIds.push(id);
          else { rs.vsIds.shift(); rs.vsIds.push(id); }
          if (rs.vsIds.length >= 2) rs.vsOpen = true;
          draw();
        };
      });

      const vsOpenBtn = host.querySelector('[data-dmr-vs-open]');
      if (vsOpenBtn) vsOpenBtn.onclick = () => { rs.vsOpen = !rs.vsOpen; draw(); };
      const vsCloseBtn = host.querySelector('[data-dmr-vs-close]');
      if (vsCloseBtn) vsCloseBtn.onclick = () => { rs.vsOpen = false; draw(); };

      const blindBtn = host.querySelector('[data-dmr-blind]');
      if (blindBtn) blindBtn.onclick = () => { rs.blind = !rs.blind; draw(); };

      const blitzBtn = host.querySelector('[data-dmr-blitz]');
      if (blitzBtn) blitzBtn.onclick = () => {
        rs.blitzActive = !rs.blitzActive;
        rs.blitzQIdx = 0;
        rs.blitzScore = 0;
        blitzLocked = false;
        draw();
      };
      const bSkip = host.querySelector('[data-dmr-bskip]');
      if (bSkip) bSkip.onclick = () => { rs.blitzQIdx += 1; draw(); };
      const bExit = host.querySelector('[data-dmr-bexit]');
      if (bExit) bExit.onclick = () => { rs.blitzActive = false; draw(); };

      host.querySelectorAll('[data-dmr-go]').forEach(b => {
        b.onclick = () => {
          if (o.onPickCard) o.onPickCard(b.dataset.dmrGo);
          else location.hash = '#/doctor?card=' + encodeURIComponent(b.dataset.dmrGo);
        };
      });

      host.querySelectorAll('[data-dmr-pick]').forEach(el => {
        const d = fam.diseases.find(x => x.id === el.dataset.dmrPick);
        if (!d) return;
        el.onmouseenter = () => showTip(d, el);
        el.onmouseleave = () => hideTip();
        el.onclick = () => {
          if (rs.blitzActive) {
            if (blitzLocked) return;
            const q = fam.blitz[rs.blitzQIdx % fam.blitz.length];
            const fb = host.querySelector('[data-dmr-bfb]');
            if (d.id === q.ans) {
              blitzLocked = true;
              rs.blitzScore += 1;
              el.classList.add('is-correct');
              if (fb) fb.innerHTML = `<span class="dmr-ok">✓ ถูกต้อง! ${esc(d.name)} (${esc(d.th)}) — ${esc(d.xray)}</span>`;
              setTimeout(() => { blitzLocked = false; rs.blitzQIdx += 1; draw(); }, 1150);
            } else {
              el.classList.add('is-shake');
              if (fb) fb.innerHTML = `<span class="dmr-err">✗ ยังไม่ใช่! ตัวที่กดคือ ${esc(d.name)} (${esc(d.cue)}) — ลองดูอวัยวะที่เรืองแสงอีกทีครับ</span>`;
              setTimeout(() => el.classList.remove('is-shake'), 360);
            }
            return;
          }
          rs.selectedId = d.id;
          rs.vsOpen = false;
          draw();
        };
      });
    }

    draw();
  }

  window.DOCTOR_DIFF_ROOM = {
    FAMILIES,
    renderDiffRoom
  };
})();
