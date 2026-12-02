/* Pokedrug Enrichment Data — Multi-Drug Forms, Brief Mechanisms (all 126 drugs) & Doctor Mode Patient Card Links */
(function () {
  const D = window.PHARMAMON_DATA;
  if (!D || !Array.isArray(D.PHARMAMONS)) return;

  // 1. Brief Mechanism of Action (ต่อท้ายตัวอักษรสีฟ้าด้านบนการ์ดทุกตัว เพื่อให้เข้าใจกลไกคร่าว ๆ ทันที)
  const MECH_BRIEF = {
    'pen-gv': 'จับ PBP ยับยั้งการเชื่อม Peptidoglycan → ผนังเซลล์แตก (Bactericidal)',
    'cloxa': 'โครงสร้างใหญ่กัน Penicillinase จาก S. aureus แล้วยับยั้ง PBP สร้างผนังเซลล์',
    'amoxi': 'ยับยั้ง PBP สร้างผนังเซลล์ และเจาะผ่านรู Porin เข้า Gram- ลบได้ดีกว่า Pen G',
    'ceph1': 'จับ PBP ยับยั้งสร้างผนังเซลล์ เด่น Gram+ (MSSA/Strep) และ Gram- เบื้องต้น',
    'ceph2': 'จับ PBP ยับยั้งสร้างผนังเซลล์ ทน β-lactamase มากขึ้น คลุม Gram- กว้างขึ้น',
    'ceph3': 'จับ PBP ทน β-lactamase สูงและซึมเข้า CSF ดีเยี่ยม เหมาะ Gram- และเยื่อหุ้มสมอง',
    'ceph45': 'จับ PBP แรงขึ้น (Gen 4 ทน AmpC/เข้า PA · Gen 5 จับ PBP2a ฆ่า MRSA ได้)',
    'mero-imi': 'จับ PBP กว้างสุดและทน ESBL/AmpC ไม่ถูกเอนไซม์ส่วนใหญ่ทำลาย',
    'erta': 'จับ PBP คลุม ESBL & Anaerobes เหมือน Carbapenem แต่เจาะเข้า Pseudomonas ไม่ได้',
    'vanco': 'จับปลาย D-Ala-D-Ala ของผนังเซลล์ Gram+ ขวางไม่ให้ต่อสาย Peptidoglycan (ใหญ่เกินเข้า Gram-)',
    'ag': 'จับ 30S Ribosome ทำให้อ่านรหัส mRNA ผิดพลาด (Misreading) → แบคทีเรียตาย (ต้องใช้ออกซิเจนพาเข้าเซลล์)',
    'tetra': 'จับ 30S Ribosome ขวางไม่ให้ tRNA เข้ามาต่อกรดอะมิโน → หยุดสร้างโปรตีน (Bacteriostatic)',
    'macro': 'จับ 50S Ribosome ขวางการเลื่อนสายโปรตีน (Translocation) → หยุดสร้างโปรตีน',
    'clinda': 'จับ 50S Ribosome ขวางการต่อสายเปปไทด์และช่วยกดการสร้าง Exotoxin ของ Staph/Strep',
    'linezolid': 'จับ 50S Ribosome ขวางการประกอบ 70S Initiation complex ตั้งแต่ต้นทาง (ไม่มี Cross-resistance)',
    'fq': 'ยับยั้ง DNA Gyrase (Gram-) และ Topoisomerase IV (Gram+) → คลายเกลียว/จำลอง DNA ไม่ได้',
    'metro': 'เข้าเซลล์เชื้อไร้ออกซิเจนแล้วถูก Reduce เป็นอนุมูลอิสระไปตัดสาย DNA ให้ขาด',
    'tmpsmx': 'SMX ยับยั้ง DHPS + TMP ยับยั้ง DHFR ตัดวงจรสร้างกรดโฟลิก 2 ขั้นตอนติดกัน → สร้าง DNA ไม่ได้',
    'colistin': 'ประจุบวกเกาะ LPS ประจุลบที่เยื่อหุ้มนอก Gram- แล้วเจาะรูทำลายเยื่อหุ้มเซลล์เหมือนผงซักฟอก',
    'tb-inh': 'Prodrug ถูกปลุกด้วย KatG → ยับยั้งการสร้าง Mycolic acid ซึ่งเป็นเกราะผนังเซลล์ของ TB',
    'tb-rif': 'จับ β-subunit ของ DNA-dependent RNA Polymerase → หยุดการถอดรหัส mRNA ของแบคทีเรีย',
    'tb-pza': 'เปลี่ยนเป็น Pyrazinoic acid ในสภาวะกรด (ใน Macrophage) → ทำให้เยื่อหุ้มเซลล์ TB เสียสมดุล',
    'tb-emb': 'ยับยั้งเอนไซม์ Arabinosyl transferase → สร้างชั้น Arabinogalactan ของผนังเซลล์ TB ไม่ได้',
    'teico': 'จับ D-Ala-D-Ala หยุดสร้างผนังเซลล์ Gram+ คล้าย Vancomycin แต่ออกฤทธิ์ยาวและฉีด IM ได้',
    'fosfo': 'ยับยั้งเอนไซม์ MurA ตั้งแต่ก้าวแรกของการสร้างผนังเซลล์ Peptidoglycan (เข้มข้นสูงในปัสสาวะ)',
    'chloram': 'จับ 50S Ribosome ยับยั้ง Peptidyl transferase → หยุดการต่อสายโปรตีน',
    'tige': 'อนุพันธ์ Tetracycline ที่จับ 30S Ribosome แน่นกว่าเดิม หลบกลไกดื้อยา Efflux pump ได้',
    'ctol-tazo': 'Ceftolozane ทนกลไกดื้อยาของ PA + Tazobactam ช่วยยับยั้ง ESBL',
    'caz-avi': 'Ceftazidime ฆ่า Gram- + Avibactam ยับยั้งเอนไซม์ดื้อยา KPC และ OXA-48 (แต่กัน NDM ไม่ได้)',
    'sul-durlo': 'Sulbactam จับ PBP1/3 ของ Acinetobacter โดยตรง + Durlobactam กันเอนไซม์ OXA ทำลาย',
    'beda': 'ยับยั้งเอนไซม์ ATP Synthase ของเชื้อ TB ดื้อยา → เชื้อขาดพลังงานตาย',
    'clofa': 'เกาะ DNA ของเชื้อโรคเรื้อนและสร้างอนุมูลอิสระ (ROS) พร้อมลดการอักเสบ',
    'dapsone': 'ยับยั้งเอนไซม์ DHPS ตัดวงจรสร้างโฟลิกของเชื้อโรคเรื้อน/PCP คล้ายกลุ่ม Sulfa',
    'ampho-b': 'จับ Ergosterol บนเยื่อหุ้มเซลล์เชื้อราแล้วเจาะรูให้ K⁺/Mg²⁺ รั่วไหลจนเชื้อตาย',
    'azole': 'ยับยั้ง 14α-demethylase (CYP เชื้อรา) → สร้าง Ergosterol ซ่อมเยื่อหุ้มเซลล์ไม่ได้',
    'echino': 'ยับยั้ง β-1,3-D-Glucan synthase → สร้างผนังเซลล์เชื้อราไม่ได้ เซลล์แตก',
    'flucyto': 'เชื้อราเปลี่ยนเป็น 5-FU ไปขวางการสร้าง DNA/RNA (ใช้ร่วม Ampho B ป้องกันดื้อยา)',
    'acyl': 'ถูกเติมฟอสเฟตโดย Viral TK ก่อนไปแทรกและตัดจบสาย DNA ของไวรัสกลุ่ม Herpes',
    'ganci': 'ถูกกระตุ้นโดย UL97 kinase ของ CMV แล้วไปยับยั้ง Viral DNA Polymerase',
    'foscarnet': 'ยับยั้ง Viral DNA Polymerase โดยตรงไม่ต้องพึ่งเอนไซม์ปลุกฤทธิ์ (แก้เชื้อดื้อ TK/UL97)',
    'hiv-art': 'ยับยั้งเอนไซม์หลักของ HIV (Reverse Transcriptase หรือ Integrase) เพื่อกดไวรัสไม่ให้แบ่งตัว',
    'flu': 'ขวางการปล่อยไวรัสออกจากเซลล์ (Neuraminidase) หรือหยุดการคัดลอก mRNA (Endonuclease)',
    'covid': 'ยับยั้งเอนไซม์ Main Protease (ตัดโปรตีนไวรัส) หรือ RNA Polymerase ของ SARS-CoV-2',
    'artemisinin': 'แตกตัวสร้างอนุมูลอิสระทำลายเชื้อมาลาเรียในเม็ดเลือดแดงเร็วมาก / ทำลายเชื้อแฝงในตับ',
    'helminth': 'ทำลาย Microtubule ให้พยาธิอดน้ำตาล, เปิดช่อง Cl⁻ ให้พยาธิอัมพาต หรือทำให้ Ca²⁺ พุ่งจนพยาธิหดเกร็ง',
    'pcp-toxo': 'ยับยั้ง DHFR ตัดวงจรโฟลิกของ Toxoplasma หรือรบกวน DNA/โปรตีนของเชื้อ PCP',
    'resp-beta2': 'กระตุ้น β2-receptor บนกล้ามเนื้อเรียบหลอดลม → cAMP เพิ่ม → หลอดลมคลายตัวขยายออก',
    'resp-antimuscarinic': 'บล็อก M3-receptor บนหลอดลม → ลดฤทธิ์ Parasympathetic → หลอดลมขยายและเสมหะลดลง',
    'resp-ics': 'จับตัวรับในนิวเคลียส ลดการสร้าง Cytokine/เม็ดเลือดขาวอักเสบในทางเดินหายใจ',
    'resp-montelukast': 'บล็อกตัวรับ CysLT1 ขวางสาร Leukotriene ไม่ให้หลอดลมตีบและบวมอักเสบ',
    'resp-theophylline': 'ยับยั้ง PDE เพิ่ม cAMP ช่วยขยายหลอดลม และบล็อก Adenosine receptor (จึงกระตุ้นหัวใจ/CNS)',
    'resp-antihistamine': 'บล็อกตัวรับ H1 ป้องกัน Histamine ไม่ให้เกิดคัน จาม น้ำมูก และผื่นลมพิษ',
    'resp-epinephrine': 'กระตุ้น α1 หดหลอดเลือดเพิ่ม BP + β1 เพิ่มแรงบีบหัวใจ + β2 ขยายหลอดลมและหยุด Mast cell หลั่งสารแพ้',
    'cns-pcm': 'ยับยั้ง COX ในสมอง (CNS) ลด Prostaglandin → ลดไข้/ปวด โดยไม่ต้านอักเสบและไม่กัดกระเพาะ',
    'cns-nsaids': 'ยับยั้งเอนไซม์ COX-1/COX-2 ลดการสร้าง Prostaglandin → ลดปวด บวม อักเสบ และลดไข้',
    'cns-opioids': 'กระตุ้น μ-opioid receptor ในสมอง/ไขสันหลัง → ปิดช่อง Ca²⁺/เปิด K⁺ ยับยั้งการส่งสัญญาณปวด',
    'cns-phenytoin': 'บล็อกช่อง Na⁺ ในภาวะ Inactivated state → หยุดการยิงกระแสประสาทซ้ำรัวตอนชัก',
    'cns-cbz': 'บล็อกช่อง Na⁺ ลดการยิงสัญญาณประสาทผิดปกติในโรคลมชักและปวดเส้นประสาทใบหน้า',
    'cns-valproate': 'เพิ่มสารยับยั้ง GABA + บล็อกช่อง Na⁺ และ T-type Ca²⁺ → คุมชักได้กว้างทั้ง Focal & Generalized',
    'cns-lev': 'จับโปรตีน SV2A ที่ถุงสารสื่อประสาท → ปรับลดการหลั่งสารกระตุ้นประสาทส่วนเกิน',
    'cns-lamo': 'บล็อกช่อง Na⁺ และลดการหลั่ง Glutamate → คุมชักและช่วยพยุงอารมณ์ซึมเศร้าในไบโพลาร์',
    'cns-ssri': 'ยับยั้งการเก็บกลับ 5-HT (และ NE ใน SNRI) ที่ปลายประสาท → เพิ่มสารสื่อประสาทในซิแนปส์',
    'cns-bzd': 'จับ GABA-A receptor เพิ่มความถี่การเปิดช่อง Cl⁻ → เซลล์ประสาทสงบลง หยุดชักและคลายกังวล',
    'cns-lithium': 'ยับยั้งวิถี IP3/DAG และ GSK-3β ในสมอง → ปรับสมดุลอารมณ์และลดความเสี่ยงฆ่าตัวตายในไบโพลาร์',
    'cns-ap': 'บล็อก D2 receptor ลดอาการหลงผิด/ประสาทหลอน (รุ่นใหม่บล็อก 5-HT2A ด้วย จึงลด EPS)',
    'cns-ldopa': 'Levodopa ข้าม BBB ไปเปลี่ยนเป็น Dopamine ทดแทนในสมอง + Carbidopa กันไม่ให้ถูกเปลี่ยนนอกสมอง',
    'repro-cocs': 'Estrogen + Progestin กด GnRH/FSH/LH (Negative feedback) → ยับยั้งการตกไข่และทำให้มูกปากมดลูกข้น',
    'repro-progestin': 'ทำให้มูกปากมดลูกข้น เยื่อบุมดลูกบาง และกดการพุ่งของ LH เพื่อยับยั้งการตกไข่',
    'repro-uterotonics': 'กระตุ้นตัวรับกล้ามเนื้อมดลูกให้บีบตัวแรงขึ้น → ช่วยเร่งคลอดและหดรัดหลอดเลือดหยุดตกเลือดหลังคลอด',
    'repro-mgso4': 'ต้าน Ca²⁺ และบล็อก NMDA receptor → ลดการหลั่ง ACh และกดการชักในครรภ์เป็นพิษ',
    'repro-ovulation': 'ลดสัญญาณ Estrogen ที่สมอง (SERM หรือ Aromatase inh) → FSH/LH พุ่งมากระตุ้นไข่ตก',
    'endo-t4': 'ฮอร์โมน T4 สังเคราะห์ เปลี่ยนเป็น T3 ในเนื้อเยื่อเพื่อกระตุ้นการเผาผลาญทดแทนไทรอยด์ที่ขาด',
    'endo-antithyroid': 'ยับยั้งเอนไซม์ TPO ขวางการสร้างฮอร์โมนไทรอยด์ (PTU ยับยั้งการเปลี่ยน T4→T3 ด้วย)',
    'endo-steroids': 'จับ Glucocorticoid receptor ในนิวเคลียส → ยับยั้ง PLA2/NF-κB กดการอักเสบและภูมิคุ้มกันแรง',
    'endo-dm': 'เพิ่มอินซูลิน ลดการสร้างน้ำตาลจากตับ/เพิ่มความไวอินซูลิน ขับน้ำตาลทางไต หรือกระตุ้นฮอร์โมนอิ่ม',
    'msk-colchicine': 'จับ Tubulin ยับยั้งการประกอบ Microtubule → เม็ดเลือดขาว Neutrophil เดินมากินผลึกเก๊าท์ไม่ได้',
    'msk-xoi': 'ยับยั้งเอนไซม์ Xanthine Oxidase → ลดการเปลี่ยนสาร Purine เป็นกรดยูริกตั้งแต่ต้นทาง',
    'msk-uricosuric': 'ยับยั้งตัวขนส่ง URAT1 ที่ท่อไตส่วนต้น → ลดการดูดกลับและขับกรดยูริกทิ้งทางปัสสาวะ',
    'msk-bisphos': 'เกาะผิวกระดูกแล้วเข้าไปกระตุ้นให้เซลล์สลายกระดูก (Osteoclast) ตาย → เพิ่มมวลกระดูก',
    'msk-mtx': 'ยับยั้ง DHFR ลดโฟลิก และเพิ่ม Adenosine → กดการแบ่งตัวของเซลล์ภูมิคุ้มกันและลดข้ออักเสบ',
    'msk-hcq': 'เพิ่มค่า pH ใน Lysosome และยับยั้ง TLR7/9 → ลดการนำเสนอแอนติเจนและกดการอักเสบใน SLE',
    'msk-ssz-lef': 'กด NF-κB ลดการอักเสบในข้อ/ลำไส้ (SSZ) หรือยับยั้ง DHODH หยุดการแบ่งตัวของ T-cell (LEF)',
    'msk-relax': 'กดรีเฟล็กซ์ในไขสันหลัง/สมอง (GABA-B, α2 หรือลดสัญญาณประสาท) → กล้ามเนื้อคลายตัว',
    'msk-cni': 'ยับยั้ง Calcineurin → ขวางการสร้าง IL-2 → กดการกระตุ้น T-lymphocyte กันสลัดอวัยวะ',
    'msk-mmf-aza': 'ยับยั้งการสร้างเบส Purine → หยุดการแบ่งตัวของทั้ง B-cell และ T-cell',
    'msk-biologics': 'แอนติบอดีจำเพาะจับสารอักเสบ TNF-α หรือทำลาย B-cell (CD20) เพื่อหยุดโรคแพ้ภูมิรุนแรง',
    'heme-iron': 'เติมธาตุเหล็กเข้าสู่ไขกระดูกเพื่อนำไปประกอบเป็น Heme และ Hemoglobin สร้างเม็ดเลือดแดง',
    'heme-folate-b12': 'เป็นโคเอนไซม์สำคัญในการสังเคราะห์ DNA สำหรับการแบ่งตัวของเม็ดเลือดแดง (และซ่อมปลอกประสาทใน B12)',
    'heme-epo': 'กระตุ้นตัวรับ EPO บนเซลล์ต้นกำเนิดในไขกระดูก → เร่งการสร้างเม็ดเลือดแดงทดแทนที่ไตสร้างไม่พอ',
    'heme-gcsf': 'กระตุ้นไขกระดูกให้สร้างและปล่อยเม็ดเลือดขาว Neutrophil ออกมาสู้เชื้อเร็วขึ้น',
    'msk-nsaid-nonsel': 'ยับยั้งทั้ง COX-1 และ COX-2 ลด Prostaglandin แก้ปวดข้อ/อักเสบ (จึงลดเยื่อบุป้องกันกระเพาะด้วย)',
    'msk-nsaid-potent': 'ยับยั้ง COX แรงมาก ลดปวดเฉียบพลันและอักเสบข้อรุนแรงได้เร็ว (แต่เสี่ยงพิษไต/กระเพาะสูง)',
    'msk-cox2': 'ยับยั้ง COX-2 ที่จุดอักเสบเป็นหลัก เลี่ยง COX-1 ที่กระเพาะและเกล็ดเลือด',
    'msk-topical': 'ซึมผ่านผิวหนังยับยั้ง COX เฉพาะบริเวณข้อ/กล้ามเนื้อตื้น ลดผลข้างเคียงต่อกระเพาะและไต',
    'msk-neuropathic': 'จับ α2δ ช่อง Ca²⁺ ลดการหลั่งสารสื่อปวด หรือเพิ่ม NE/5-HT ในวิถีกดปวดขาลงของไขสันหลัง',
    'gi-ppi': 'จับยับยั้งปั๊มกรด H⁺/K⁺-ATPase ที่ Parietal cell แบบถาวร → ลดการหลั่งกรดได้แรงสุด',
    'gi-h2': 'บล็อกตัวรับ H2 บน Parietal cell แบบผันกลับได้ → ลดการหลั่งกรดโดยเฉพาะช่วงกลางคืน',
    'gi-antacid': 'เบสอ่อนทำปฏิกิริยาสะเทินกรดเกลือในกระเพาะโดยตรง → บรรเทาอาการแสบท้องทันที',
    'gi-mucosal': 'จับโปรตีนที่ก้นแผลสร้างชั้นเจลเคลือบป้องกันกรด/น้ำย่อย (และ Bismuth ช่วยฆ่า H. pylori)',
    'gi-misoprostol': 'เลียนแบบ PGE1 กระตุ้นสร้างเมือก/ไบคาร์บอเนตปกป้องกระเพาะ และกระตุ้นมดลูกบีบตัว',
    'gi-ondansetron': 'บล็อกตัวรับ 5-HT3 ทั้งในลำไส้และศูนย์อาเจียนในสมอง (CTZ) → หยุดคลื่นไส้อาเจียน',
    'gi-prokinetic': 'บล็อกตัวรับ D2 ที่ศูนย์อาเจียนและลำไส้ → แก้อาเจียนและเร่งการบีบตัวไล่อาหารลงล่าง',
    'gi-antispasmodic': 'บล็อกตัวรับ M3 ที่กล้ามเนื้อเรียบลำไส้ → คลายการบีบเกร็งลดปวดบิดท้อง',
    'gi-laxative': 'ดึงน้ำเข้าลำไส้ กระตุ้นผนังลำไส้บีบตัว เพิ่มกากใย หรือทำให้อุจจาระนิ่มถ่ายง่ายขึ้น',
    'gi-ors-loperamide': 'ORS อาศัยตัวพา SGLT1 ดึง Na⁺+น้ำเข้าลำไส้ / Loperamide กระตุ้น μ-receptor ชะลอการบีบตัวลำไส้',
    'gi-he-lactulose': 'เปลี่ยนลำไส้ให้เป็นกรดเพื่อดักจับ NH₃ เป็น NH₄⁺ ขับทิ้ง + Rifaximin ฆ่าเชื้อสร้างแอมโมเนีย',
    'gi-variceal': 'หดหลอดเลือดแดงในช่องท้อง (Splanchnic) → ลดแรงดันหลอดเลือดดำตับ (Portal pressure) หยุดเลือดออก',
    'gi-bile': 'ลดสัดส่วนน้ำดีพิษ/ละลายนิ่วคอเลสเตอรอล (UDCA) หรือดักจับเกลือน้ำดีขับทิ้งอุจจาระ (Cholestyramine)',
    'gi-ibd': 'ต้านอักเสบเฉพาะที่เยื่อบุลำไส้ (5-ASA) หรือสเตียรอยด์ที่ถูกทำลายที่ตับเกือบหมด (Budesonide)',
    'derm-steroid': 'กดการอักเสบและการแบ่งตัวของเซลล์ผิวหนังเฉพาะจุดผ่าน Glucocorticoid receptor',
    'derm-retinoid': 'จับตัวรับ RAR/RXR เร่งผลัดเซลล์ผิว ลดการอุดตันรูขุมขน และลดขนาดต่อมไขมัน',
    'derm-cni-bpo': 'กด T-cell เฉพาะผิวหนังโดยไม่ทำให้ผิวบาง (CNI) หรือปล่อยออกซิเจนอิสระฆ่าเชื้อสิว C. acnes (BPO)',
    'eye-glaucoma': 'เพิ่มการระบายน้ำในลูกตา (PGF2α/Pilocarpine) หรือลดการสร้างน้ำในลูกตา (β-block/α2/CAI) เพื่อลด IOP',
    'eye-mydriatic': 'บล็อก M3 ที่ม่านตาให้รูม่านตาขยาย/คลายเพ่ง หรือลดการอักเสบภายในลูกตา',
    'er-nac': 'เติมสารตั้งต้น Glutathione ไปล้างพิษ NAPQI จากพาราเซตามอล (และตัดพันธะเสมหะเหนียว)',
    'er-op-antidote': 'Atropine บล็อก Muscarinic แก้เสมหะ/หัวใจช้า + 2-PAM ดึงสารพิษออกจากเอนไซม์ AChE ให้ทำงานต่อได้',
    'er-reversal': 'แย่งจับตัวรับ Opioid (Naloxone) หรือ BZD (Flumazenil) แบบแข่งขันเพื่อแก้ฤทธิ์กดประสาททันที',
    'er-ca-bicarb': 'Ca²⁺ เพิ่ม Threshold ป้องกันหัวใจเต้นผิดจังหวะจาก K⁺ สูง / NaHCO₃ แก้กรดและปลดล็อกช่อง Na⁺ จากพิษ TCA',
    'er-pressor': 'กระตุ้น α1 หดหลอดเลือดเพิ่มความดัน, β1 เพิ่มแรงบีบหัวใจ หรือ V1 หดหลอดเลือดในภาวะช็อก',
    'anes-local': 'บล็อกช่อง Na⁺ จากด้านในเยื่อหุ้มเซลล์ประสาท → หยุดการนำกระแสประสาทความเจ็บปวดเฉพาะที่',
    'anes-general': 'เสริมฤทธิ์ยับยั้ง GABA-A หรือบล็อก NMDA receptor → ทำให้หมดสติและไม่รู้สึกตัวระหว่างผ่าตัด',
    'anes-nmba': 'จับตัวรับ Nicotinic ที่รอยต่อประสาท-กล้ามเนื้อ (NMJ) → กล้ามเนื้อลายหย่อนตัวเพื่อใส่ท่อ/ผ่าตัด',
    'repro-tocolytic': 'ลด Ca²⁺ ในเซลล์, เพิ่ม cAMP, ลด Prostaglandin หรือบล็อกตัวรับ Oxytocin → คลายมดลูกยืดเวลาคลอด',
    'repro-gonadotropin': 'เลียนแบบ FSH/LH/hCG กระตุ้นรังไข่โดยตรง หรือใช้ GnRH ต่อเนื่องเพื่อกด HPG axis',
    'cns-phenobarb': 'จับ GABA-A receptor เพิ่มระยะเวลาเปิดช่อง Cl⁻ (Duration↑) → กดการทำงานสมองหยุดชัก',
    'resp-decongestant': 'หดหลอดเลือดเยื่อบุจมูก (α-agonist), กดศูนย์ไอที่สมอง (DXM) หรือลดความหนืดเสมหะ'
  };

  // 2. Doctor Mode Patient Card Links (validated against real window.DOCTOR_MODE_DATA.CARDS IDs)
  const DOCTOR_LINKS = {
    'pen-gv': ['cv-ie', 'ped-exanthem', 'neuro-bacmen'],
    'cloxa': ['cv-ie', 'msk-septic', 'msk-necfasc'],
    'amoxi': ['rs-cap', 'ped-airway', 'neuro-bacmen'],
    'ceph1': ['msk-septic', 'cv-ie'],
    'ceph2': ['rs-cap', 'gi-appendicitis'],
    'ceph3': ['neuro-bacmen', 'rs-cap', 'gi-cirrhosis', 'ped-uti'],
    'ceph45': ['heme-leukemia-fn', 'id-sepsis', 'rs-cap'],
    'mero-imi': ['id-sepsis', 'heme-leukemia-fn', 'neuro-bacmen'],
    'erta': ['gi-appendicitis', 'ped-uti'],
    'vanco': ['cv-ie', 'neuro-bacmen', 'msk-septic', 'msk-necfasc'],
    'ag': ['cv-ie', 'id-sepsis', 'ped-uti'],
    'tetra': ['id-tropical', 'rs-cap'],
    'macro': ['rs-cap', 'rs-copd'],
    'clinda': ['msk-necfasc', 'rs-cap'],
    'linezolid': ['id-sepsis', 'msk-necfasc'],
    'fq': ['rs-cap', 'ped-uti', 'gi-cirrhosis'],
    'metro': ['gi-appendicitis', 'gi-ibd'],
    'tmpsmx': ['id-hiv', 'ped-uti'],
    'colistin': ['id-sepsis'],
    'tb-inh': ['id-tb', 'neuro-tbmen'],
    'tb-rif': ['id-tb', 'neuro-tbmen'],
    'tb-pza': ['id-tb', 'neuro-tbmen', 'msk-gout'],
    'tb-emb': ['id-tb', 'neuro-tbmen'],
    'teico': ['msk-septic', 'cv-ie'],
    'fosfo': ['ped-uti'],
    'chloram': ['neuro-bacmen'],
    'tige': ['id-sepsis', 'gi-appendicitis'],
    'ctol-tazo': ['id-sepsis'],
    'caz-avi': ['id-sepsis'],
    'sul-durlo': ['id-sepsis'],
    'beda': ['id-tb'],
    'ampho-b': ['neuro-crypto', 'id-hiv'],
    'azole': ['neuro-crypto', 'id-hiv'],
    'echino': ['id-sepsis', 'heme-leukemia-fn'],
    'flucyto': ['neuro-crypto'],
    'acyl': ['neuro-viralmen'],
    'ganci': ['id-hiv'],
    'foscarnet': ['id-hiv'],
    'hiv-art': ['id-hiv'],
    'flu': ['rs-cap'],
    'covid': ['rs-cap', 'rs-ptx-ards'],
    'artemisinin': ['id-tropical', 'heme-hemolytic'],
    'pcp-toxo': ['id-hiv'],
    'resp-beta2': ['rs-asthma', 'rs-copd', 'ren-electrolyte'],
    'resp-antimuscarinic': ['rs-copd', 'rs-asthma'],
    'resp-ics': ['rs-asthma', 'rs-copd'],
    'resp-montelukast': ['rs-asthma'],
    'resp-theophylline': ['rs-asthma', 'rs-copd'],
    'resp-epinephrine': ['ped-airway', 'rs-asthma'],
    'cns-pcm': ['gi-hepatitis', 'id-dengue'],
    'cns-nsaids': ['msk-gout', 'msk-oa', 'msk-as', 'gi-ugib'],
    'cns-opioids': ['cv-acs', 'cv-hf', 'gi-pancreatitis'],
    'cns-phenytoin': ['neuro-status'],
    'cns-cbz': ['neuro-status'],
    'cns-valproate': ['neuro-status'],
    'cns-lev': ['neuro-status'],
    'cns-lamo': ['neuro-status'],
    'cns-bzd': ['neuro-status', 'neuro-febrile'],
    'cns-phenobarb': ['neuro-status', 'neuro-febrile'],
    'repro-cocs': ['pcos', 'rs-pe'],
    'repro-progestin': ['pcos'],
    'repro-mgso4': ['preeclampsia'],
    'repro-ovulation': ['pcos'],
    'endo-t4': ['hypothyroidism'],
    'endo-antithyroid': ['hyperthyroidism-graves'],
    'endo-steroids': ['rs-asthma', 'msk-sle', 'msk-gca', 'cushings-syndrome', 'ped-airway'],
    'endo-dm': ['diabetes-dka', 'cv-hf', 'ren-ckd', 'pcos'],
    'msk-colchicine': ['msk-gout', 'msk-cppd'],
    'msk-xoi': ['msk-gout'],
    'msk-uricosuric': ['msk-gout'],
    'msk-bisphos': ['msk-osteo', 'msk-rickets'],
    'msk-mtx': ['msk-ra', 'msk-psa'],
    'msk-hcq': ['msk-sle', 'msk-ra'],
    'msk-ssz-lef': ['msk-ra', 'msk-as', 'gi-ibd'],
    'msk-relax': ['msk-hnp'],
    'msk-cni': ['msk-sle', 'ren-nephrotic'],
    'msk-mmf-aza': ['msk-sle', 'msk-dmpm', 'gi-ibd'],
    'msk-biologics': ['msk-ra', 'msk-as', 'msk-anca', 'gi-ibd'],
    'heme-iron': ['heme-ida-thal'],
    'heme-folate-b12': ['heme-megaloblastic'],
    'heme-epo': ['ren-ckd'],
    'heme-gcsf': ['heme-leukemia-fn'],
    'msk-nsaid-nonsel': ['msk-oa', 'msk-ra', 'msk-as', 'msk-gout'],
    'msk-nsaid-potent': ['msk-gout', 'msk-cppd'],
    'msk-cox2': ['msk-oa', 'msk-as', 'msk-gout'],
    'msk-topical': ['msk-oa'],
    'msk-neuropathic': ['msk-hnp', 'diabetes-dka'],
    'gi-ppi': ['gi-ugib'],
    'gi-h2': ['gi-ugib'],
    'gi-mucosal': ['gi-ugib'],
    'gi-misoprostol': ['gi-ugib'],
    'gi-ors-loperamide': ['ped-diarrhea'],
    'gi-he-lactulose': ['gi-cirrhosis'],
    'gi-variceal': ['gi-ugib', 'gi-cirrhosis'],
    'gi-bile': ['gi-hepatitis'],
    'gi-ibd': ['gi-ibd'],
    'er-nac': ['gi-hepatitis'],
    'er-ca-bicarb': ['ren-electrolyte'],
    'er-pressor': ['id-sepsis', 'cv-hf', 'cv-acs'],
    'repro-tocolytic': ['preeclampsia']
  };

  // 3. Multi-Drug Forms (อยู่ในการ์ดเดียวเหมือนเดิม แต่สลับดูแต่ละร่างแยกตามยาได้)
  // Each form: { id, name, short, aliases, haloColor, accessory, mechBrief?, use, pearls, emblems, doctorCards? }
  const MULTI_FORMS = {
    'pen-gv': [
      {
        id: 'pen-g', name: 'Penicillin G (IV / Benzathine IM)', short: 'Pen G',
        aliases: ['penicillin g', 'benzathine', 'pgs'],
        haloColor: '#fb923c', accessory: 'shield',
        use: 'Syphilis (Benzathine IM), Neurosyphilis (IV), Actinomyces, Group A Strep, IE (Strep viridans)',
        pearls: 'ไม่ทนกรดกระเพาะ ต้องฉีด IV/IM · Jarisch-Herxheimer reaction หลังฉีดรักษา Syphilis',
        emblems: [
          { type: 'allergy', title: 'Anaphylaxis / Jarisch-Herxheimer', desc: 'แพ้แบบ Type I และอาจมีไข้หนาวสั่นหลังฆ่าเชื้อ Syphilis' },
          { type: 'lightning', title: 'Neurotoxicity (High-dose IV)', desc: 'โดสสูงในคนไตเสื่อมเสี่ยงชักได้' }
        ],
        doctorCards: ['cv-ie', 'neuro-bacmen']
      },
      {
        id: 'pen-v', name: 'Penicillin V (PO)', short: 'Pen V',
        aliases: ['penicillin v'],
        haloColor: '#38bdf8', accessory: 'crown',
        use: 'Strep Pharyngitis (ไข้เจ็บคอ Group A Strep), โรคติดเชื้อช่องปากไม่รุนแรง',
        pearls: 'ทนกรดกระเพาะกินได้ (PO) · ถูกและแคบ ปลอดภัย ป้องกัน Rheumatic fever',
        emblems: [
          { type: 'allergy', title: 'Drug Allergy / Rash', desc: 'ผื่นแพ้ยา Penicillin (ซักประวัติแพ้ยาก่อนเสมอ)' },
          { type: 'gut', title: 'Mild GI Upset', desc: 'คลื่นไส้หรือท้องเสียเล็กน้อยเมื่อกิน' }
        ],
        doctorCards: ['ped-exanthem']
      }
    ],
    'cloxa': [
      {
        id: 'cloxacillin', name: 'Cloxacillin (IV / PO)', short: 'Cloxacillin',
        aliases: ['cloxacillin'],
        haloColor: '#f97316', accessory: 'blade',
        use: 'DOC MSSA Bacteremia, Infective Endocarditis (MSSA), Septic Arthritis, Cellulitis',
        pearls: 'ยาหลักอันดับ 1 สำหรับ MSSA ในรพ. (ดีกว่า Vancomycin มากใน MSSA!)',
        emblems: [
          { type: 'liver', title: 'Cholestatic Hepatitis', desc: 'ตับอักเสบ/ดีซ่านแบบน้ำดีคั่งเมื่อใช้ต่อเนื่อง' },
          { type: 'kidney', title: 'Acute Interstitial Nephritis', desc: 'ไตอักเสบจากแพ้ยา (ผื่น ไข้ Eosinophil สูง)' }
        ],
        doctorCards: ['cv-ie', 'msk-septic', 'msk-necfasc']
      },
      {
        id: 'dicloxacillin', name: 'Dicloxacillin (PO)', short: 'Dicloxacillin',
        aliases: ['dicloxacillin'],
        haloColor: '#facc15', accessory: 'ring',
        use: 'MSSA Skin & Soft Tissue Infection (Impetigo, Cellulitis, ฝีหนองผู้ป่วยนอก)',
        pearls: 'ดูดซึมทางปากดีกว่า Cloxacillin · กินก่อนอาหาร 1 ชม. เพื่อการดูดซึมสูงสุด',
        emblems: [
          { type: 'gut', title: 'GI Irritation / Esophagitis', desc: 'ระคายเคืองกระเพาะ/หลอดอาหาร ดื่มน้ำตามมาก ๆ' },
          { type: 'allergy', title: 'β-lactam Hypersensitivity', desc: 'แพ้ข้ามกลุ่มกับ Penicillin อื่นได้' }
        ],
        doctorCards: ['msk-necfasc']
      }
    ],
    'amoxi': [
      {
        id: 'amoxicillin', name: 'Amoxicillin (± Clavulanate)', short: 'Amoxicillin',
        aliases: ['amoxicillin', 'augmentin', 'amoxi-clav', 'co-amoxiclav'],
        haloColor: '#38bdf8', accessory: 'flask',
        use: 'AOM, Sinusitis, CAP (OPD), H. pylori · (+Clav คลุม MSSA + Animal bite + Anaerobes)',
        pearls: 'ดูดซึม PO ดีกว่า Ampicillin · ผื่นแดงทั้งตัวถ้าเผลอให้ใน Infectious Mononucleosis (EBV)!',
        emblems: [
          { type: 'redskin', title: 'EBV Maculopapular Rash', desc: 'ให้ในคนเป็น EBV จะขึ้นผื่นแดงทั่วตัว (ไม่ใช่แพ้ยาจริง)' },
          { type: 'gut', title: 'Diarrhea (Clavulanate)', desc: 'Amoxi-Clav ทำให้ท้องเสียและตับอักเสบน้ำดีคั่งบ่อย' }
        ],
        doctorCards: ['ped-airway', 'rs-cap']
      },
      {
        id: 'ampicillin', name: 'Ampicillin (± Sulbactam)', short: 'Ampicillin',
        aliases: ['ampicillin', 'unasyn', 'ampi-sulbactam'],
        haloColor: '#10b981', accessory: 'shield',
        use: 'DOC Listeria Meningitis (ทารก/คนแก่/ท้อง), Enterococcus IE · (+Sulbactam คลุม Acinetobacter)',
        pearls: 'ต้องจำให้แม่น: Meningitis ในทารก/คนแก่ ≥50 ปี ต้องบวก Ampicillin คลุม Listeria เสมอ!',
        emblems: [
          { type: 'allergy', title: 'Rash & Hypersensitivity', desc: 'ผื่นแพ้ยาและคลื่นไส้ท้องเสีย' },
          { type: 'gut', title: 'C. diff Risk', desc: 'ใช้ IV นานอาจทำลายเชื้อประจำถิ่นเกิดท้องเสีย' }
        ],
        doctorCards: ['neuro-bacmen', 'cv-ie']
      }
    ],
    'ceph1': [
      {
        id: 'cefazolin', name: 'Cefazolin (IV)', short: 'Cefazolin',
        aliases: ['cefazolin'],
        haloColor: '#fb923c', accessory: 'shield',
        use: 'DOC Surgical Prophylaxis, MSSA Bacteremia/Endocarditis (ทางเลือกแทน Cloxa)',
        pearls: 'IV หลักก่อนผ่าตัด 30–60 นาที · ไม่ซึมเข้า CSF ห้ามใช้รักษา Meningitis!',
        emblems: [
          { type: 'allergy', title: 'Low Cross-Reactivity', desc: 'โซ่ข้างต่างจาก Penicillin แพ้ข้ามกลุ่มต่ำมาก (<2%)' },
          { type: 'kidney', title: 'Adjust in CKD', desc: 'ขับทางไต ต้องปรับระยะห่างในไตเสื่อม' }
        ],
        doctorCards: ['cv-ie', 'msk-septic']
      },
      {
        id: 'cephalexin', name: 'Cephalexin (PO)', short: 'Cephalexin',
        aliases: ['cephalexin'],
        haloColor: '#fde047', accessory: 'leaf',
        use: 'MSSA Cellulitis, Impetigo, Strep Pharyngitis, UTI ไม่ซับซ้อนในหญิงตั้งครรภ์',
        pearls: 'ยากิน Gen 1 ที่ปลอดภัยในหญิงตั้งครรภ์และเด็ก · ไม่คลุม MRSA และ Enterococcus (LAME)',
        emblems: [
          { type: 'gut', title: 'Mild GI Upset', desc: 'ปวดท้องหรือถ่ายเหลวเล็กน้อย' },
          { type: 'allergy', title: 'Skin Rash', desc: 'ผื่นแพ้ยาเป็นครั้งคราว' }
        ],
        doctorCards: ['ped-uti']
      }
    ],
    'ceph2': [
      {
        id: 'cefuroxime', name: 'Cefuroxime', short: 'Cefuroxime',
        aliases: ['cefuroxime'],
        haloColor: '#f59e0b', accessory: 'visor',
        use: 'CAP, Sinusitis, Otitis Media (H. influenzae), UTI, Surgical Prophylaxis',
        pearls: 'คลุม H. flu, Moraxella และ Gram- ดีขึ้นกว่า Gen 1 แต่ไม่คลุม Gut Anaerobes',
        emblems: [
          { type: 'gut', title: 'Diarrhea', desc: 'ถ่ายเหลว/ระคายเคืองทางเดินอาหาร' },
          { type: 'allergy', title: 'Hypersensitivity', desc: 'ผื่นแพ้ยา β-lactam' }
        ],
        doctorCards: ['rs-cap', 'ped-airway']
      },
      {
        id: 'cefoxitin', name: 'Cefoxitin (Cephamycin)', short: 'Cefoxitin',
        aliases: ['cefoxitin'],
        haloColor: '#22c55e', accessory: 'blade',
        use: 'Intra-abdominal Infection (ไส้ติ่งแตก/ถุงน้ำดี), PID, Colorectal Surgical Prophylaxis',
        pearls: 'จุดเด่นออกสอบ: เป็น Gen 2 ที่คลุม Gut Anaerobes (Bacteroides fragilis) ได้!',
        emblems: [
          { type: 'blood', title: 'Coagulopathy / Disulfiram-like', desc: 'อาจรบกวน Vitamin K ถ้าใช้ยาวนานในคนขาดสารอาหาร' },
          { type: 'gut', title: 'C. diff Colitis', desc: 'คลุม Anaerobe กว้างจึงเสี่ยง C. diff' }
        ],
        doctorCards: ['gi-appendicitis']
      }
    ],
    'ceph3': [
      {
        id: 'ceftriaxone', name: 'Ceftriaxone', short: 'Ceftriaxone',
        aliases: ['ceftriaxone'],
        haloColor: '#eab308', accessory: 'crown',
        use: 'DOC Bacterial Meningitis, CAP (IPD), Gonorrhea, SBP, Pyelonephritis, Typhoid',
        pearls: 'ขับทางน้ำดีไม่ต้องปรับไต! แต่ห้ามใช้ในทารกแรกเกิด (แย่ง Bilirubin → Kernicterus) และห้ามผสม Ca²⁺ IV!',
        emblems: [
          { type: 'liver', title: 'Biliary Sludging / Pseudolithiasis', desc: 'ตกตะกอนกับแคลเซียมในถุงน้ำดีเกิดโคลนน้ำดี/นิ่วเทียม' },
          { type: 'preg', title: 'Neonate Kernicterus', desc: 'ห้ามใช้ในทารกตัวเหลือง แย่งจับ Albumin ทำให้ Bilirubin เข้าสมอง!' }
        ],
        doctorCards: ['neuro-bacmen', 'rs-cap', 'gi-cirrhosis', 'ped-neojaund']
      },
      {
        id: 'cefotaxime', name: 'Cefotaxime', short: 'Cefotaxime',
        aliases: ['cefotaxime'],
        haloColor: '#38bdf8', accessory: 'halo',
        use: 'DOC Neonatal Meningitis & Neonatal Sepsis, SBP ในผู้ป่วยตับแข็ง',
        pearls: 'ฝาแฝด Ceftriaxone ที่ขับทางไต → ปลอดภัยในทารกแรกเกิด ไม่ทำให้ Kernicterus หรือโคลนน้ำดี!',
        emblems: [
          { type: 'kidney', title: 'Renal Adjustment', desc: 'ขับทางไตเป็นหลัก ต้องปรับโดสเมื่อไตเสื่อม' },
          { type: 'allergy', title: 'Rash / Eosinophilia', desc: 'ผื่นแพ้ยาคล้าย Cephalosporin อื่น' }
        ],
        doctorCards: ['neuro-bacmen', 'gi-cirrhosis']
      },
      {
        id: 'ceftazidime', name: 'Ceftazidime', short: 'Ceftazidime',
        aliases: ['ceftazidime'],
        haloColor: '#10b981', accessory: 'bolt',
        use: 'Pseudomonas aeruginosa (HAP/VAP, Febrile Neutropenia), DOC Melioidosis (B. pseudomallei)!',
        pearls: 'จุดออกสอบไทย: DOC Melioidosis ระยะเข้มข้น + คลุม Pseudomonas เด่น แต่ Gram+ อ่อนมาก!',
        emblems: [
          { type: 'lightning', title: 'Neurotoxicity (CKD)', desc: 'สะสมในไตเสื่อมอาจทำให้ซึม กระตุก หรือชักได้' },
          { type: 'gut', title: 'C. diff / Induce AmpC', desc: 'กระตุ้นเชื้อดื้อยา AmpC ได้ง่ายกว่า Cefepime' }
        ],
        doctorCards: ['heme-leukemia-fn', 'id-sepsis']
      }
    ],
    'ceph45': [
      {
        id: 'cefepime', name: 'Cefepime (Gen 4)', short: 'Cefepime',
        aliases: ['cefepime'],
        haloColor: '#ef4444', accessory: 'wings',
        use: 'DOC Febrile Neutropenia, Anti-Pseudomonas HAP/VAP, เชื้อดื้อ AmpC (SPACE bugs)',
        pearls: 'คลุมทั้ง Pseudomonas + Gram+ ดี + ทน AmpC · ระวัง Encephalopathy/ชัก ในคนไข้ CKD!',
        emblems: [
          { type: 'lightning', title: 'Cefepime Encephalopathy / Seizure', desc: 'ซึม สับสน Myoclonus หรือชักแบบไม่กระตุก (NCSE) ถ้าไม่ปรับโดสตามไต!' },
          { type: 'kidney', title: 'Strict Renal Dosing', desc: 'ต้องลดโดสทันทีเมื่อ CrCl ลดลง' }
        ],
        doctorCards: ['heme-leukemia-fn', 'id-sepsis']
      },
      {
        id: 'ceftaroline', name: 'Ceftaroline (Gen 5)', short: 'Ceftaroline',
        aliases: ['ceftaroline'],
        haloColor: '#a855f7', accessory: 'blade',
        use: 'MRSA Pneumonia (CAP/HAP) & MRSA Skin/Soft Tissue Infection',
        pearls: 'Cephalosporin ตัวเดียวที่จับ PBP2a ฆ่า MRSA ได้! กับดัก: ไม่คลุม Pseudomonas!',
        emblems: [
          { type: 'blood', title: 'Coombs+ / Neutropenia', desc: 'อาจทำให้ Coombs positive หรือเม็ดเลือดขาวต่ำเมื่อใช้นาน' },
          { type: 'gut', title: 'Diarrhea / Rash', desc: 'ท้องเสียหรือผื่นแพ้ยา' }
        ],
        doctorCards: ['rs-cap', 'msk-necfasc']
      }
    ],
    'mero-imi': [
      {
        id: 'meropenem', name: 'Meropenem', short: 'Meropenem',
        aliases: ['meropenem'],
        haloColor: '#10b981', accessory: 'crown',
        use: 'DOC ESBL Sepsis, Bacterial Meningitis (Nosocomial), Melioidosis รุนแรง, Febrile Neutropenia',
        pearls: 'เสี่ยงชักน้อยกว่า Imipenem มาก จึงใช้รักษา Meningitis ได้ และไม่ต้องคู่ Cilastatin',
        emblems: [
          { type: 'gut', title: 'Diarrhea / C. diff', desc: 'สเปกตรัมกว้างมาก เสี่ยงท้องเสีย C. diff' },
          { type: 'lightning', title: 'Valproate Interaction!', desc: 'กดระดับ Valproate ตกฮวบจนชักซ้ำ ห้ามใช้คู่กัน!' }
        ],
        doctorCards: ['id-sepsis', 'neuro-bacmen', 'heme-leukemia-fn']
      },
      {
        id: 'imipenem', name: 'Imipenem-Cilastatin', short: 'Imipenem',
        aliases: ['imipenem', 'cilastatin'],
        haloColor: '#f43f5e', accessory: 'bolt',
        use: 'Severe Polymicrobial / ESBL / Pseudomonas Infection (นอกระบบประสาท)',
        pearls: 'ต้องคู่ Cilastatin (ยับยั้ง DHP-1 ที่ไต) · เสี่ยงชักสูง ห้ามใช้ใน Meningitis หรือผู้ป่วยลมชัก!',
        emblems: [
          { type: 'lightning', title: 'Seizure Risk (สูงกว่า Mero)', desc: 'ลด seizure threshold ชัดเจน ห้ามใช้ในเยื่อหุ้มสมองอักเสบ!' },
          { type: 'kidney', title: 'Needs Cilastatin', desc: 'หากไม่มี Cilastatin จะถูกไตทำลายเป็นสารพิษต่อท่อไต' }
        ],
        doctorCards: ['id-sepsis']
      }
    ],
    'ag': [
      {
        id: 'gentamicin', name: 'Gentamicin', short: 'Gentamicin',
        aliases: ['gentamicin'],
        haloColor: '#8b5cf6', accessory: 'ring',
        use: 'Synergy ร่วม β-lactam ใน IE (Enterococcus/Strep), Neonatal Sepsis, Pyelonephritis',
        pearls: 'ห้ามใช้เดี่ยวใน Gram+ · พิษต่อระบบทรงตัว (Vestibulotoxicity เดินเซ) เด่นกว่าหูหนวก',
        emblems: [
          { type: 'ear', title: 'Vestibulotoxicity (เวียนหัว/เดินเซ)', desc: 'ทำลายระบบทรงตัวหูชั้นในแบบถาวรได้' },
          { type: 'kidney', title: 'ATN Nephrotoxicity', desc: 'พิษต่อท่อไตส่วนต้น (กลับคืนได้ถ้าหยุดทัน)' },
          { type: 'muscle', title: 'NMJ Blockade (ห้ามใน MG!)', desc: 'กดการหลั่ง ACh ทำให้อาการ Myasthenia Gravis ทรุด!' }
        ],
        doctorCards: ['cv-ie', 'neuro-mg', 'ren-aki']
      },
      {
        id: 'amikacin', name: 'Amikacin', short: 'Amikacin',
        aliases: ['amikacin'],
        haloColor: '#38bdf8', accessory: 'visor',
        use: 'MDR Gram-Negative / Pseudomonas Sepsis, MDR-TB, NTM Infection',
        pearls: 'ทนเอนไซม์ทำลาย AG ได้ดีที่สุด · พิษต่อการได้ยิน (Cochleotoxicity หูหนวกความถี่สูง) เด่นกว่า',
        emblems: [
          { type: 'headphones', title: 'Cochleotoxicity (หูอื้อ/หูหนวก)', desc: 'ทำลายเซลล์ขนรับเสียงแบบถาวร ต้องตรวจระดับยา Trough' },
          { type: 'kidney', title: 'Nephrotoxicity (ATN)', desc: 'ระวังเมื่อใช้คู่ Vancomycin หรือ Loop diuretic' }
        ],
        doctorCards: ['id-sepsis', 'id-tb', 'ren-aki']
      }
    ],
    'tetra': [
      {
        id: 'doxycycline', name: 'Doxycycline', short: 'Doxycycline',
        aliases: ['doxycycline'],
        haloColor: '#f59e0b', accessory: 'sun',
        use: 'DOC Scrub Typhus, Leptospirosis, Chlamydia, Atypical CAP, CA-MRSA ผิวหนัง, สิว',
        pearls: 'ขับทางอุจจาระ ไม่ต้องปรับโดสในไตวาย! · ระวังแผลหลอดอาหาร (ดื่มน้ำเยอะ ห้ามนอนทันที)',
        emblems: [
          { type: 'sun', title: 'Photosensitivity', desc: 'ผื่นไหม้แดดง่าย ต้องเลี่ยงแดด/ทากันแดด' },
          { type: 'tooth', title: 'Tooth Discoloration (เด็ก/ท้อง)', desc: 'เกาะแคลเซียมในฟัน/กระดูก เลี่ยงในหญิงตั้งครรภ์' },
          { type: 'nomilk', title: 'Chelation (ห้ามกินพร้อมนม/เหล็ก)', desc: 'ไอออน Ca²⁺/Fe²⁺/Mg²⁺ จับยาทำให้ไม่ดูดซึม' }
        ],
        doctorCards: ['id-tropical', 'rs-cap']
      },
      {
        id: 'tigecycline', name: 'Tigecycline (Glycylcycline)', short: 'Tigecycline',
        aliases: ['tigecycline'],
        haloColor: '#10b981', accessory: 'crystal',
        use: 'CRAB (Acinetobacter), CRE, VRE, Complicated Intra-abdominal & Skin Infection',
        pearls: 'ไม่คลุม Pseudomonas & Proteus! และระดับยาในเลือดต่ำ ห้ามใช้เดี่ยวใน Bacteremia/Sepsis!',
        emblems: [
          { type: 'gut', title: 'Severe Nausea / Pancreatitis', desc: 'คลื่นไส้อาเจียนเด่นมาก และมีรายงานตับอ่อนอักเสบ' },
          { type: 'liver', title: 'Hepatotoxicity / ↑Mortality', desc: 'ห้ามใช้เดี่ยวใน Septic shock เพราะเพิ่มอัตราตาย' }
        ],
        doctorCards: ['id-sepsis', 'gi-appendicitis']
      }
    ],
    'macro': [
      {
        id: 'azithromycin', name: 'Azithromycin', short: 'Azithromycin',
        aliases: ['azithromycin'],
        haloColor: '#38bdf8', accessory: 'bolt',
        use: 'Atypical CAP (Mycoplasma/Legionella), Chlamydia (1g single dose), Typhoid, MAC',
        pearls: 'ไม่ยับยั้ง CYP450 จึงตีกับยาน้อยกว่า Clarithromycin! กินวันละครั้ง 3–5 วัน',
        emblems: [
          { type: 'heart', title: 'QT Prolongation', desc: 'เสี่ยง Torsades de Pointes โดยเฉพาะถ้า K⁺/Mg²⁺ ต่ำ' },
          { type: 'gut', title: 'GI Cramping / Diarrhea', desc: 'กระตุ้น Motilin receptor ทำให้ปวดบิดท้อง' }
        ],
        doctorCards: ['rs-cap', 'rs-copd']
      },
      {
        id: 'clarithromycin', name: 'Clarithromycin', short: 'Clarithromycin',
        aliases: ['clarithromycin'],
        haloColor: '#ec4899', accessory: 'flame',
        use: 'H. pylori Triple Therapy, Atypical CAP, MAC, Pertussis',
        pearls: 'ยับยั้ง CYP3A4 แรงมาก! ระวังตีกับ Simvastatin (กล้ามเนื้อสลาย), Warfarin, Colchicine',
        emblems: [
          { type: 'cyp', title: 'Potent CYP3A4 Inhibitor', desc: 'ดันระดับ Statin/Warfarin/Colchicine พุ่งเป็นพิษ!' },
          { type: 'heart', title: 'QT Prolongation + ขมปาก', desc: 'ลิ้นรับรสขมโลหะและ QT ยาว' }
        ],
        doctorCards: ['rs-cap', 'gi-ugib']
      }
    ],
    'fq': [
      {
        id: 'ciprofloxacin', name: 'Ciprofloxacin', short: 'Cipro',
        aliases: ['ciprofloxacin', 'cipro'],
        haloColor: '#0ea5e9', accessory: 'bolt',
        use: 'Pseudomonas (ยากินตัวเก่ง!), Complicated UTI/Pyelonephritis, Traveler\'s Diarrhea, Anthrax',
        pearls: 'เด่น Gram- & Pseudomonas แต่ Strep pneumoniae อ่อน (ไม่ใช้เดี่ยวใน CAP!) · CYP1A2 Inhibitor',
        emblems: [
          { type: 'tendon', title: 'Achilles Tendon Rupture', desc: 'เอ็นร้อยหวายอักเสบ/ขาด โดยเฉพาะคนแก่และใช้คู่สเตียรอยด์' },
          { type: 'cyp', title: 'CYP1A2 Inhibitor', desc: 'ดันระดับ Theophylline/Warfarin พุ่ง' }
        ],
        doctorCards: ['ped-uti', 'gi-cirrhosis']
      },
      {
        id: 'levofloxacin', name: 'Levofloxacin (Resp FQ)', short: 'Levo',
        aliases: ['levofloxacin', 'levo'],
        haloColor: '#38bdf8', accessory: 'wings',
        use: 'CAP (ครอบคลุมทั้ง Strep + Atypicals), MDR-TB, Complicated UTI, Pseudomonas',
        pearls: 'Respiratory FQ ที่ใช้ได้ทั้งปอด (CAP) และทางเดินปัสสาวะ (UTI) · ระวังบังเชื้อ TB!',
        emblems: [
          { type: 'heart', title: 'QT Prolongation', desc: 'หัวใจเต้นผิดจังหวะ + น้ำตาลแกว่ง (Dysglycemia)' },
          { type: 'tendon', title: 'Tendinitis / Aortic Aneurysm', desc: 'ระวังเอ็นอักเสบและหลอดเลือดแดงใหญ่โป่งพองแตก' }
        ],
        doctorCards: ['rs-cap', 'id-tb', 'ped-uti']
      },
      {
        id: 'moxifloxacin', name: 'Moxifloxacin', short: 'Moxi',
        aliases: ['moxifloxacin', 'moxi'],
        haloColor: '#a855f7', accessory: 'shield',
        use: 'CAP, Intra-abdominal / Aspiration Pneumonia (คลุม Anaerobes!), MDR-TB',
        pearls: 'กับดักข้อสอบ: ขับทางตับ ไม่ขับทางปัสสาวะ → ห้ามใช้รักษา UTI! และไม่คลุม Pseudomonas!',
        emblems: [
          { type: 'nouti', title: 'ห้ามใช้รักษา UTI!', desc: 'ระดับยาในปัสสาวะต่ำมาก ใช้รักษาทางเดินปัสสาวะไม่ได้' },
          { type: 'heart', title: 'QT Prolongation (แรงสุดในกลุ่ม)', desc: 'เสี่ยง QT ยาวสูงกว่า Cipro/Levo' }
        ],
        doctorCards: ['rs-cap', 'id-tb']
      }
    ],
    'colistin': [
      {
        id: 'colistin-e', name: 'Colistin (Polymyxin E)', short: 'Colistin',
        aliases: ['colistin', 'polymyxin e'],
        haloColor: '#64748b', accessory: 'crystal',
        use: 'Last-resort CRE / CRAB / DTR-Pseudomonas (รวมถึง UTI เพราะเปลี่ยนเป็นตัวออกฤทธิ์ในปัสสาวะ)',
        pearls: 'ให้ในรูป Prodrug (CMS) ต้องให้ Loading dose และปรับตาม CrCl · พิษไตสูงมาก',
        emblems: [
          { type: 'kidney', title: 'Severe Nephrotoxicity (ATN)', desc: 'พิษไตสูงถึง 30–50% ต้องติดตาม Cr ทุกวัน' },
          { type: 'nerve', title: 'Neurotoxicity (ชาปาก/อ่อนแรง)', desc: 'ชารอบปาก ปลายมือปลายเท้า หรือกดการหายใจ' }
        ],
        doctorCards: ['id-sepsis', 'ren-aki']
      },
      {
        id: 'polymyxin-b', name: 'Polymyxin B', short: 'Polymyxin B',
        aliases: ['polymyxin b'],
        haloColor: '#0ea5e9', accessory: 'blade',
        use: 'Systemic CRE / CRAB Bacteremia & Pneumonia (ไม่ใช้ใน UTI)',
        pearls: 'ออกฤทธิ์ทันทีไม่ต้องเปลี่ยนรูปและไม่ต้องปรับโดสตามไตในเลือด (แต่ไม่ขับทางปัสสาวะจึงห้ามใช้ UTI)',
        emblems: [
          { type: 'kidney', title: 'Nephrotoxicity (น้อยกว่า Colistin เล็กน้อย)', desc: 'ยังต้องเฝ้าระวังไตเสื่อมอย่างใกล้ชิด' },
          { type: 'nouti', title: 'ไม่ใช้รักษา UTI', desc: 'ขับออกทางปัสสาวะน้อยมาก' }
        ],
        doctorCards: ['id-sepsis']
      }
    ],
    'azole': [
      {
        id: 'fluconazole', name: 'Fluconazole', short: 'Fluconazole',
        aliases: ['fluconazole'],
        haloColor: '#38bdf8', accessory: 'halo',
        use: 'Candida albicans (ช่องปาก/ช่องคลอด/ในเลือด), Cryptococcal Meningitis (Consolidation/Maintenance)',
        pearls: 'ซึมเข้า CSF และปัสสาวะดีมาก! กับดัก: ไม่คลุม Aspergillus และ C. krusei ดื้อธรรมชาติ!',
        emblems: [
          { type: 'liver', title: 'Hepatotoxicity', desc: 'เอนไซม์ตับขึ้นได้ ตรวจ LFT เมื่อใช้นาน' },
          { type: 'cyp', title: 'CYP2C9 / 3A4 Inhibitor', desc: 'ดันระดับ Warfarin/Phenytoin พุ่ง' }
        ],
        doctorCards: ['neuro-crypto', 'id-hiv']
      },
      {
        id: 'itraconazole', name: 'Itraconazole', short: 'Itraconazole',
        aliases: ['itraconazole'],
        haloColor: '#f59e0b', accessory: 'leaf',
        use: 'Histoplasmosis, Sporotrichosis, Talaromycosis (Penicillium marneffei), เชื้อราเล็บ',
        pearls: 'แคปซูลต้องกินพร้อมอาหาร/กรด (ห้ามกินคู่ PPI) · Negative inotrope ห้ามใช้ใน Heart Failure!',
        emblems: [
          { type: 'heart', title: 'Heart Failure Exacerbation', desc: 'กดแรงบีบหัวใจ ห้ามใช้ในผู้ป่วย HF!' },
          { type: 'liver', title: 'Hepatotoxicity + CYP3A4 Inh', desc: 'พิษตับและตีกับยาหลายตัว' }
        ],
        doctorCards: ['id-hiv', 'cv-hf']
      },
      {
        id: 'voriconazole', name: 'Voriconazole', short: 'Voriconazole',
        aliases: ['voriconazole'],
        haloColor: '#a855f7', accessory: 'glasses',
        use: 'DOC Invasive Aspergillosis (ปอด/สมอง)',
        pearls: 'จุดออกสอบ: ทำตาพร่า เห็นภาพสีเพี้ยน (Photopsia) และประสาทหลอนชั่วคราว! ไม่คลุม Mucorales',
        emblems: [
          { type: 'eye', title: 'Visual Disturbance / Photopsia', desc: 'ตาพร่า เห็นสีฟ้า-เหลืองเพี้ยน หรือประสาทหลอน' },
          { type: 'sun', title: 'Photosensitivity / Liver', desc: 'ไวแสงมากและพิษตับ' }
        ],
        doctorCards: ['heme-leukemia-fn']
      },
      {
        id: 'posaconazole', name: 'Posaconazole', short: 'Posaconazole',
        aliases: ['posaconazole'],
        haloColor: '#10b981', accessory: 'shield',
        use: 'Mucormycosis (Step-down หลัง Ampho B), ป้องกันราใน AML/ปลูกถ่ายไขกระดูก',
        pearls: 'สเปกตรัมกว้างสุดใน Azoles — คลุม Mucorales ได้! (คู่กับ Isavuconazole)',
        emblems: [
          { type: 'heart', title: 'QT Prolongation', desc: 'ระวัง QT ยาวและ K⁺ ต่ำ' },
          { type: 'cyp', title: 'Strong CYP3A4 Inhibitor', desc: 'ดันระดับ Tacrolimus/Cyclosporine พุ่ง!' }
        ],
        doctorCards: ['heme-leukemia-fn']
      }
    ],
    'echino': [
      {
        id: 'caspofungin', name: 'Caspofungin', short: 'Caspofungin',
        aliases: ['caspofungin'],
        haloColor: '#2dd4bf', accessory: 'shield',
        use: '1st-line Candidemia / Invasive Candidiasis (รวม C. glabrata, C. krusei)',
        pearls: 'ปลอดภัยมาก (เซลล์คนไม่มีผนังเซลล์) · กับดัก: ไม่คลุม Cryptococcus! (Crypto ดื้อธรรมชาติ)',
        emblems: [
          { type: 'redflush', title: 'Histamine Infusion Flush', desc: 'หน้าแดงคันตอนหยดยาเร็วเกินไป' },
          { type: 'liver', title: 'Mild ↑LFT', desc: 'เอนไซม์ตับขึ้นเล็กน้อย ปรับโดสในตับแข็ง' }
        ],
        doctorCards: ['id-sepsis', 'heme-leukemia-fn']
      },
      {
        id: 'micafungin', name: 'Micafungin', short: 'Micafungin',
        aliases: ['micafungin'],
        haloColor: '#38bdf8', accessory: 'ring',
        use: 'Candidemia, Esophageal Candidiasis, Prophylaxis ในปลูกถ่ายไขกระดูก',
        pearls: 'ไม่ต้องให้ Loading dose และไม่ต้องปรับในไต/ตับเสื่อมระดับปานกลาง · ไม่ซึม CSF/ปัสสาวะ',
        emblems: [
          { type: 'liver', title: 'Mild Transaminitis', desc: 'ตรวจเอนไซม์ตับเป็นระยะ' },
          { type: 'allergy', title: 'Infusion Reaction', desc: 'ผื่นแดงหรือหนาวสั่นระหว่างหยด' }
        ],
        doctorCards: ['id-sepsis', 'heme-leukemia-fn']
      }
    ],
    'acyl': [
      {
        id: 'acyclovir', name: 'Acyclovir (IV / PO)', short: 'Acyclovir',
        aliases: ['acyclovir'],
        haloColor: '#60a5fa', accessory: 'crystal',
        use: 'DOC HSV Encephalitis (IV!), Disseminated VZV, Herpes Simplex',
        pearls: 'IV โดสสูงต้องให้น้ำเกลือร่วมเสมอ เพื่อป้องกันตกผลึกอุดท่อไต (Crystal Nephropathy)!',
        emblems: [
          { type: 'kidney', title: 'Crystal Nephropathy (IV)', desc: 'ยาตกผลึกอุดตันท่อไต ต้องให้สารน้ำเพียงพอและหยดช้า ๆ' },
          { type: 'lightning', title: 'Neurotoxicity (ในไตเสื่อม)', desc: 'ซึม สับสน ประสาทหลอนถ้าไม่ปรับโดสตามไต' }
        ],
        doctorCards: ['neuro-viralmen']
      },
      {
        id: 'valacyclovir', name: 'Valacyclovir (PO)', short: 'Valacyclovir',
        aliases: ['valacyclovir'],
        haloColor: '#2dd4bf', accessory: 'star',
        use: 'Herpes Zoster (งูสวัด), Genital Herpes (รักษาและกินกดระยะยาว)',
        pearls: 'Prodrug ของ Acyclovir ดูดซึมทางปากดีกว่า 3–5 เท่า กินแค่วันละ 2–3 ครั้งแทน 5 ครั้ง!',
        emblems: [
          { type: 'kidney', title: 'Adjust in CKD', desc: 'ระวังพิษประสาทในคนแก่ไตเสื่อม' },
          { type: 'gut', title: 'Headache / Nausea', desc: 'ปวดหัวหรือคลื่นไส้เล็กน้อย' }
        ],
        doctorCards: ['neuro-viralmen']
      }
    ],
    'ganci': [
      {
        id: 'ganciclovir', name: 'Ganciclovir (IV)', short: 'Ganciclovir',
        aliases: ['ganciclovir'],
        haloColor: '#818cf8', accessory: 'flask',
        use: 'DOC CMV Retinitis, CMV Colitis, CMV Pneumonia ในผู้ป่วย HIV/ปลูกถ่ายอวัยวะ',
        pearls: 'ผลข้างเคียงเด่นออกสอบ: กดไขกระดูก (Neutropenia/Thrombocytopenia) รุนแรงกว่า Acyclovir มาก!',
        emblems: [
          { type: 'marrow', title: 'Severe Myelosuppression', desc: 'เม็ดเลือดขาวและเกล็ดเลือดต่ำเด่นมาก ต้องเจาะ CBC บ่อย ๆ' },
          { type: 'kidney', title: 'Renal Clearance', desc: 'ต้องปรับโดสในไตเสื่อม' }
        ],
        doctorCards: ['id-hiv']
      },
      {
        id: 'valganciclovir', name: 'Valganciclovir (PO)', short: 'Valganciclovir',
        aliases: ['valganciclovir'],
        haloColor: '#38bdf8', accessory: 'ring',
        use: 'CMV Prophylaxis หลังปลูกถ่ายอวัยวะ & Maintenance CMV Retinitis (PO)',
        pearls: 'Prodrug แบบกินของ Ganciclovir ดูดซึมดี 60% ใช้แทนการนอนรพ.ฉีด IV ได้',
        emblems: [
          { type: 'marrow', title: 'Neutropenia / Anemia', desc: 'กดไขกระดูกเหมือน Ganciclovir' },
          { type: 'preg', title: 'Teratogenic', desc: 'ห้ามใช้ในหญิงตั้งครรภ์และระวังการสัมผัสเม็ดยาแตก' }
        ],
        doctorCards: ['id-hiv']
      }
    ],
    'foscarnet': [
      {
        id: 'foscarnet-drug', name: 'Foscarnet', short: 'Foscarnet',
        aliases: ['foscarnet'],
        haloColor: '#f43f5e', accessory: 'bolt',
        use: 'CMV ดื้อ Ganciclovir (กลายพันธุ์ UL97) & HSV ดื้อ Acyclovir (ขาด TK)',
        pearls: 'จับไอออนประจุบวกในเลือด → Ca²⁺ และ Mg²⁺ ตกฮวบจนชัก + พิษไตสูง!',
        emblems: [
          { type: 'kidney', title: 'Nephrotoxicity', desc: 'พิษต่อท่อไต ต้องให้น้ำเกลือร่วม' },
          { type: 'lightning', title: 'Hypocalcemia / Hypomagnesemia → Seizure', desc: 'คีเลตแคลเซียมและแมกนีเซียม ทำให้มือจีบและชักได้!' }
        ],
        doctorCards: ['id-hiv', 'ren-electrolyte']
      },
      {
        id: 'cidofovir', name: 'Cidofovir', short: 'Cidofovir',
        aliases: ['cidofovir'],
        haloColor: '#a855f7', accessory: 'shield',
        use: 'CMV Retinitis ดื้อยา, Adenovirus รุนแรงในผู้ป่วยปลูกถ่ายไขกระดูก',
        pearls: 'พิษต่อท่อไตส่วนต้นรุนแรงมาก → ต้องให้ Probenecid + Saline Hydration ทุกครั้งก่อนหยด!',
        emblems: [
          { type: 'kidney', title: 'Severe Proximal Tubule Toxicity', desc: 'ต้องให้คู่ Probenecid เสมอเพื่อบล็อกการดูดเข้าท่อไต' },
          { type: 'marrow', title: 'Neutropenia / Uveitis', desc: 'เม็ดเลือดขาวต่ำและม่านตาอักเสบได้' }
        ],
        doctorCards: ['id-hiv', 'ren-aki']
      }
    ],
    'hiv-art': [
      {
        id: 'tdf-taf', name: 'TDF / TAF (Tenofovir)', short: 'TDF/TAF',
        aliases: ['tenofovir', 'tdf', 'taf'],
        haloColor: '#38bdf8', accessory: 'shield',
        mechBrief: 'NRTI แทรกสาย DNA ของ HIV (และ HBV) ทำให้สาย DNA ขาดจบ',
        use: 'Backbone หลักของ HIV ART & 1st-line รักษาไวรัสตับอักเสบบี (HBV)',
        pearls: 'TDF เสี่ยง Fanconi syndrome (พิษไต) + กระดูกบาง · TAF ปลอดภัยต่อไตและกระดูกกว่ามาก',
        emblems: [
          { type: 'kidney', title: 'Fanconi Syndrome / AKI (TDF)', desc: 'ฟอสเฟต/น้ำตาลรั่วทางท่อไตส่วนต้น ตรวจ Cr เป็นระยะ' },
          { type: 'marrow', title: 'Decreased Bone Density (TDF)', desc: 'กระดูกบางลง เลี่ยงในคนกระดูกพรุนหรือไตเสื่อม' }
        ],
        doctorCards: ['id-hiv', 'ren-ckd']
      },
      {
        id: 'abacavir', name: 'Abacavir (ABC)', short: 'Abacavir',
        aliases: ['abacavir'],
        haloColor: '#f43f5e', accessory: 'flame',
        mechBrief: 'NRTI กลุ่ม Guanosine analog หยุดการสร้างสาย DNA ของ HIV',
        use: 'ทางเลือก NRTI แทน TDF ในผู้ป่วยโรคไตเสื่อม',
        pearls: 'ต้องตรวจ HLA-B*5701 ก่อนเริ่มยาเสมอ! ถ้าแพ้ห้ามลองให้ซ้ำเด็ดขาด (อันตรายถึงชีวิต!)',
        emblems: [
          { type: 'allergy', title: 'HLA-B*5701 Hypersensitivity!', desc: 'ไข้ ผื่น หอบ อาเจียน ห้าม re-challenge ตลอดชีวิต!' },
          { type: 'heart', title: 'CV Risk', desc: 'ระวังในผู้ป่วยความเสี่ยงโรคหัวใจสูง' }
        ],
        doctorCards: ['id-hiv']
      },
      {
        id: 'efavirenz', name: 'Efavirenz (EFV)', short: 'Efavirenz',
        aliases: ['efavirenz', 'efv'],
        haloColor: '#a855f7', accessory: 'orb',
        mechBrief: 'NNRTI จับเอนไซม์ Reverse Transcriptase นอกจุดออกฤทธิ์โดยตรง',
        use: 'สูตรทางเลือก HIV (โดยเฉพาะเมื่อใช้ร่วมยา TB Rifampicin)',
        pearls: 'กินก่อนนอนตอนท้องว่าง · ฝันร้าย มึนงง เวียนหัวเด่นช่วง 2–4 สัปดาห์แรก',
        emblems: [
          { type: 'neuropsych', title: 'Vivid Dreams / CNS Dizziness', desc: 'ฝันร้าย มึนงง สมาธิสั้น หรือซึมเศร้า' },
          { type: 'cyp', title: 'CYP3A4 Inducer', desc: 'เร่งการทำลายยาอื่นได้' }
        ],
        doctorCards: ['id-hiv']
      },
      {
        id: 'dolutegravir', name: 'Dolutegravir (DTG)', short: 'DTG',
        aliases: ['dolutegravir', 'dtg'],
        haloColor: '#10b981', accessory: 'crown',
        mechBrief: 'INSTI ยับยั้งเอนไซม์ Integrase ขวางไม่ให้ DNA ไวรัสแทรกเข้าโครโมโซมคน',
        use: '1st-line HIV ART ปัจจุบัน (TDF + 3TC + DTG) กดไวรัสไวและดื้อยายากมาก!',
        pearls: 'กดการขับ Creatinine ที่ท่อไตทำให้ Cr ขึ้นหลอก ๆ ~0.1–0.2 (ไม่ได้ไตวายจริง!) · ห้ามกินพร้อมยาลดกรด/เหล็ก',
        emblems: [
          { type: 'neuropsych', title: 'Insomnia / Weight Gain', desc: 'นอนไม่หลับและน้ำหนักตัวขึ้นได้' },
          { type: 'nomilk', title: 'Chelation (แยกจาก Ca/Fe/Mg)', desc: 'ไอออนบวกจับ DTG ทำให้ดูดซึมลดลง' }
        ],
        doctorCards: ['id-hiv']
      }
    ],
    'flu': [
      {
        id: 'oseltamivir', name: 'Oseltamivir', short: 'Oseltamivir',
        aliases: ['oseltamivir', 'tamiflu'],
        haloColor: '#38bdf8', accessory: 'shield',
        mechBrief: 'Neuraminidase Inhibitor ขวางการปล่อยอนุภาคไข้หวัดใหญ่ออกจากเซลล์',
        use: 'Influenza A & B (เริ่มใน 48 ชม. แรก หรือให้เลยในผู้ป่วยหนัก/นอนรพ./ตั้งครรภ์)',
        pearls: 'กินวันละ 2 ครั้ง นาน 5 วัน · ปลอดภัยในหญิงตั้งครรภ์ (ต้องปรับโดสตามไต)',
        emblems: [
          { type: 'gut', title: 'Nausea / Vomiting', desc: 'คลื่นไส้อาเจียน กินพร้อมอาหารช่วยลดอาการ' },
          { type: 'neuropsych', title: 'Rare Delirium (เด็ก/วัยรุ่น)', desc: 'เฝ้าระวังอาการสับสนในเด็กช่วงมีไข้' }
        ],
        doctorCards: ['rs-cap']
      },
      {
        id: 'baloxavir', name: 'Baloxavir Marboxil', short: 'Baloxavir',
        aliases: ['baloxavir'],
        haloColor: '#a855f7', accessory: 'bolt',
        mechBrief: 'Cap-dependent Endonuclease Inhibitor หยุดการสร้าง mRNA ของไวรัสตั้งแต่ต้นทาง',
        use: 'Influenza A & B ผู้ป่วยนอก (เริ่มใน 48 ชม.) — กินเม็ดเดียวจบ!',
        pearls: 'สะดวกมากกินครั้งเดียว · ห้ามกินพร้อมนม/ยาลดกรด/แคลเซียม (Chelation) และเลี่ยงในคนท้อง',
        emblems: [
          { type: 'nomilk', title: 'Avoid Dairy / Antacids', desc: 'แคลเซียม/เหล็ก/แมกนีเซียมลดการดูดซึมยา' },
          { type: 'gut', title: 'Mild Diarrhea', desc: 'ท้องเสียหรือปวดหัวเล็กน้อย' }
        ],
        doctorCards: ['rs-cap']
      }
    ],
    'covid': [
      {
        id: 'paxlovid', name: 'Nirmatrelvir / Ritonavir (Paxlovid)', short: 'Paxlovid',
        aliases: ['nirmatrelvir', 'ritonavir', 'paxlovid'],
        haloColor: '#f59e0b', accessory: 'flame',
        mechBrief: 'Nirmatrelvir ยับยั้ง 3CL-Protease + Ritonavir บล็อก CYP3A4 เพื่อยืดระดับยา',
        use: '1st-line COVID-19 ผู้ป่วยนอกกลุ่มเสี่ยงสูง (เริ่มใน 5 วัน ลดนอนรพ./เสียชีวิต ~89%)',
        pearls: 'Ritonavir ยับยั้ง CYP3A4 แรงที่สุดในโลก! ต้องเช็ก Drug Interaction (Statin/DOAC/Tacrolimus) ทุกครั้ง!',
        emblems: [
          { type: 'cyp', title: 'Extreme CYP3A4 Inhibitor!', desc: 'ห้ามคู่ Simvastatin/Amiodarone/Rifampicin ต้องเช็กยาประจำทุกตัว!' },
          { type: 'drymouth', title: 'Dysgeusia (ขมปาก Paxlovid mouth)', desc: 'ลิ้นรับรสขมโลหะและท้องเสีย' }
        ],
        doctorCards: ['rs-cap']
      },
      {
        id: 'remdesivir', name: 'Remdesivir (IV)', short: 'Remdesivir',
        aliases: ['remdesivir'],
        haloColor: '#38bdf8', accessory: 'crystal',
        mechBrief: 'Adenosine Nucleotide Prodrug ยับยั้ง RNA-dependent RNA Polymerase ของ SARS-CoV-2',
        use: 'COVID-19 ผู้ป่วยในที่ต้องให้ออกซิเจน หรือผู้ป่วยนอกเสี่ยงสูงที่กิน Paxlovid ไม่ได้',
        pearls: 'ฉีด IV 3–5 วัน · ตีกับยาน้อยกว่า Paxlovid มาก แต่ต้องตรวจ LFT (ตับอักเสบ) และชีพจรช้า',
        emblems: [
          { type: 'liver', title: '↑Transaminases (ALT/AST)', desc: 'หยุดยาถ้า ALT > 10 เท่าหรือมีอาการตับอักเสบ' },
          { type: 'heart', title: 'Sinus Bradycardia', desc: 'ชีพจรช้าลงชั่วคราวระหว่างหยดยา' }
        ],
        doctorCards: ['rs-cap', 'rs-ptx-ards']
      }
    ],
    'artemisinin': [
      {
        id: 'artesunate', name: 'Artesunate (IV / ACT)', short: 'Artesunate',
        aliases: ['artesunate', 'artemether'],
        haloColor: '#10b981', accessory: 'blade',
        mechBrief: 'สะพาน Endoperoxide แตกตัวเมื่อเจอเหล็ก Heme ในเชื้อมาลาเรีย → สร้างอนุมูลอิสระฆ่าเชื้อทันที',
        use: 'DOC Severe P. falciparum Malaria (IV) และสูตรผสม ACT สำหรับ Uncomplicated Malaria',
        pearls: 'ลดอัตราตายเหนือกว่า Quinine ชัดเจน · ติดตาม Hb 1–4 สัปดาห์หลังหาย ระวัง Post-artesunate Delayed Hemolysis!',
        emblems: [
          { type: 'blood', title: 'Delayed Hemolytic Anemia', desc: 'เม็ดเลือดแดงแตกช้า 1–3 สัปดาห์หลังฉีด IV ในคนเชื้อหนาแน่นสูง' },
          { type: 'gut', title: 'Mild GI Upset', desc: 'คลื่นไส้เล็กน้อย ปลอดภัยในหญิงตั้งครรภ์ทุกไตรมาส' }
        ],
        doctorCards: ['id-tropical', 'heme-hemolytic']
      },
      {
        id: 'primaquine', name: 'Primaquine (PO)', short: 'Primaquine',
        aliases: ['primaquine'],
        haloColor: '#f43f5e', accessory: 'flame',
        mechBrief: 'สร้างอนุมูลอิสระทำลายเชื้อระยะแฝง Hypnozoite ในตับของ P. vivax และ P. ovale',
        use: 'Radical Cure ป้องกันไข้มาลาเรีย P. vivax / P. ovale กลับเป็นซ้ำ (กิน 14 วัน)',
        pearls: 'ห้ามเด็ดขาดในผู้ป่วยพร่อง G6PD และหญิงตั้งครรภ์! เสี่ยงเม็ดเลือดแดงแตกฉับพลัน + Methemoglobinemia!',
        emblems: [
          { type: 'blood', title: 'G6PD Hemolytic Crisis!', desc: 'ต้องตรวจ G6PD ก่อนให้เสมอ! เม็ดเลือดแดงแตกปัสสาวะสีโค้ก + MetHb' },
          { type: 'preg', title: 'Contraindicated in Pregnancy', desc: 'ห้ามในคนท้องเพราะไม่ทราบสถานะ G6PD ของทารกในครรภ์' }
        ],
        doctorCards: ['id-tropical', 'heme-hemolytic']
      }
    ],
    'helminth': [
      {
        id: 'albendazole', name: 'Albendazole', short: 'Albendazole',
        aliases: ['albendazole', 'mebendazole'],
        haloColor: '#f59e0b', accessory: 'leaf',
        mechBrief: 'จับ β-tubulin ทำลาย Microtubule ของพยาธิ → ดูดซึมน้ำตาลไม่ได้และตาย',
        use: 'พยาธิตัวกลม (ไส้เดือน ปากขอ เส้นด้าย แส้ม้า), พยาธิใบไม้/ตัวตืด, Neurocysticercosis (+Steroid)',
        pearls: 'กินพร้อมอาหารมันช่วยดูดซึม (สำหรับพยาธิเนื้อเยื่อ) · ใช้นานระวังพิษตับ/เม็ดเลือดขาวต่ำ และห้ามในคนท้อง',
        emblems: [
          { type: 'liver', title: 'Hepatotoxicity (ใช้นาน)', desc: 'เอนไซม์ตับขึ้นและกดไขกระดูกเมื่อใช้หลายสัปดาห์' },
          { type: 'preg', title: 'Teratogenic (ไตรมาส 1)', desc: 'เลี่ยงในหญิงตั้งครรภ์ไตรมาสแรก' }
        ]
      },
      {
        id: 'ivermectin', name: 'Ivermectin', short: 'Ivermectin',
        aliases: ['ivermectin'],
        haloColor: '#2dd4bf', accessory: 'bolt',
        mechBrief: 'เปิดช่อง Cl⁻ ที่ควบคุมด้วย Glutamate ในระบบประสาทพยาธิ → พยาธิอัมพาตตาย',
        use: 'DOC Strongyloides stercoralis (สตรองจิลอยด์!), หิด (Scabies), เหา, Onchocerciasis',
        pearls: 'ต้องนึกถึงในคนไข้ที่จะได้สเตียรอยด์/กดภูมิ (ป้องกัน Strongyloides hyperinfection)!',
        emblems: [
          { type: 'allergy', title: 'Mazzotti Reaction', desc: 'ไข้ คัน ผื่น ต่อมน้ำเหลืองโต จากซากพยาธิตายพร้อมกัน' },
          { type: 'nerve', title: 'Dizziness / Mild Neuro', desc: 'มึนงงเล็กน้อย ปลอดภัยในคนเพราะไม่ข้าม BBB' }
        ]
      },
      {
        id: 'praziquantel', name: 'Praziquantel (PZQ)', short: 'PZQ',
        aliases: ['praziquantel', 'pzq'],
        haloColor: '#a855f7', accessory: 'crystal',
        mechBrief: 'เปิดช่อง Ca²⁺ ที่ผิวพยาธิ → แคลเซียมทะลักเข้าเซลล์จนพยาธิหดเกร็งอัมพาตและผิวแตก',
        use: 'DOC พยาธิใบไม้ตับ (Opisthorchis viverrini), พยาธิใบไม้เลือด (Schistosoma), พยาธิตัวตืด (Taenia)',
        pearls: 'ยาขวัญใจข้อสอบไทยสำหรับพยาธิใบไม้ตับ (กินปลาน้ำจืดดิบ → มะเร็งท่อน้ำดี)!',
        emblems: [
          { type: 'gut', title: 'Abdominal Pain / Nausea', desc: 'ปวดท้อง คลื่นไส้ มึนหัวชั่วคราว' },
          { type: 'allergy', title: 'Inflammatory Reaction', desc: 'ห้ามใช้ใน Ocular cysticercosis เพราะการอักเสบทำตาบอดได้' }
        ]
      }
    ],
    'pcp-toxo': [
      {
        id: 'pyrimethamine', name: 'Pyrimethamine (+ Sulfadiazine)', short: 'Pyrimethamine',
        aliases: ['pyrimethamine', 'sulfadiazine'],
        haloColor: '#f59e0b', accessory: 'shield',
        mechBrief: 'ยับยั้ง DHFR ตัดวงจรโฟลิกของเชื้อ Toxoplasma gondii (คู่ Sulfadiazine ยับยั้ง DHPS)',
        use: 'DOC Cerebral Toxoplasmosis ในผู้ป่วย HIV (Ring-enhancing lesion ในสมอง)',
        pearls: 'กดไขกระดูกรุนแรง → ต้องให้ Leucovorin (Folinic acid) คู่กันเสมอเพื่อช่วยเซลล์คน!',
        emblems: [
          { type: 'marrow', title: 'Megaloblastic Anemia / Pancytopenia', desc: 'กดไขกระดูก ต้องเสริม Leucovorin (Folinic acid) ตลอดการรักษา!' },
          { type: 'allergy', title: 'Sulfa Rash (คู่ Sulfadiazine)', desc: 'ผื่นแพ้ยาและนิ่วตกผลึกในไต' }
        ],
        doctorCards: ['id-hiv']
      },
      {
        id: 'pentamidine', name: 'Pentamidine (IV / Nebulized)', short: 'Pentamidine',
        aliases: ['pentamidine'],
        haloColor: '#ec4899', accessory: 'flask',
        mechBrief: 'รบกวนการสร้าง DNA/RNA และโปรตีนของเชื้อ Pneumocystis jirovecii (PCP)',
        use: 'ทางเลือกสำหรับ Severe PCP Pneumonia เมื่อผู้ป่วยแพ้ TMP-SMX รุนแรง',
        pearls: 'ทำลาย β-cell ตับอ่อน → ช่วงแรกอินซูลินทะลัก (น้ำตาลตกฮวบ!) ต่อมาขาดอินซูลิน (เบาหวาน!) + ตับอ่อนอักเสบ!',
        emblems: [
          { type: 'gut', title: 'Acute Pancreatitis & Dysglycemia', desc: 'ตับอ่อนอักเสบ + น้ำตาลตกช่วงแรกแล้วพุ่งสูงภายหลัง!' },
          { type: 'heart', title: 'QT Prolongation / Hypotension', desc: 'ความดันตกและหัวใจเต้นผิดจังหวะ + พิษไต' }
        ],
        doctorCards: ['id-hiv', 'gi-pancreatitis']
      }
    ],
    'resp-beta2': [
      {
        id: 'salbutamol', name: 'Salbutamol (SABA)', short: 'Salbutamol',
        aliases: ['salbutamol', 'albuterol', 'saba'],
        haloColor: '#38bdf8', accessory: 'bolt',
        use: '1st-line พ่นแก้หอบเฉียบพลันใน Asthma / COPD & พ่นช่วยดึง K⁺ เข้าเซลล์ใน Hyperkalemia',
        pearls: 'ออกฤทธิ์ไวใน 5 นาที อยู่นาน 4–6 ชม. · ระวังมือสั่น ใจสั่น และโพแทสเซียมในเลือดต่ำ!',
        emblems: [
          { type: 'tremor', title: 'Fine Tremor & Tachycardia', desc: 'มือสั่น ใจสั่น กระสับกระส่าย (กระตุ้น β2 กล้ามเนื้อลาย + β1)' },
          { type: 'potassium', title: 'Hypokalemia (K⁺ ต่ำ)', desc: 'ดัน K⁺ เข้าเซลล์ผ่าน Na⁺/K⁺-ATPase (นำมาใช้รักษา Hyperkalemia ได้!)' }
        ],
        doctorCards: ['rs-asthma', 'rs-copd', 'ren-electrolyte']
      },
      {
        id: 'terbutaline', name: 'Terbutaline (SABA / Tocolytic)', short: 'Terbutaline',
        aliases: ['terbutaline'],
        haloColor: '#f472b6', accessory: 'ribbon',
        use: 'พ่นขยายหลอดลมหอบหืด และฉีด SC/IV ยับยั้งการหดรัดตัวมดลูก (Tocolytic คลอดก่อนกำหนด)',
        pearls: 'กระตุ้น β2 ทั้งหลอดลมและกล้ามเนื้อมดลูก · ระวังหัวใจเต้นเร็ว น้ำท่วมปอด และน้ำตาลสูงในแม่ท้อง',
        emblems: [
          { type: 'heart', title: 'Tachycardia / Pulmonary Edema', desc: 'ชีพจรพุ่งและเสี่ยงน้ำท่วมปอดหากให้น้ำเยอะในคนท้อง' },
          { type: 'tremor', title: 'Tremor & Hyperglycemia', desc: 'มือสั่นและน้ำตาลในเลือดสูงขึ้น' }
        ],
        doctorCards: ['rs-asthma', 'preeclampsia']
      },
      {
        id: 'formoterol', name: 'Formoterol (Fast-onset LABA)', short: 'Formoterol',
        aliases: ['formoterol', 'laba'],
        haloColor: '#10b981', accessory: 'wings',
        use: 'GINA Track 1 Preferred! ใช้คู่ ICS (ICS-Formoterol) เป็นทั้งยาคุมและยาพ่นฉุกเฉิน (MART)',
        pearls: 'จุดออกสอบ GINA: เป็น LABA ที่ออกฤทธิ์เร็วภายใน 3–5 นาที จึงใช้พ่นแก้หอบได้ (ต้องคู่ ICS เสมอใน Asthma!)',
        emblems: [
          { type: 'lungs', title: 'ห้ามใช้ LABA เดี่ยวใน Asthma!', desc: 'เพิ่มความเสี่ยงหอบรุนแรงเสียชีวิต ต้องคู่ ICS เสมอ' },
          { type: 'tremor', title: 'Mild Tremor / Palpitation', desc: 'ใจสั่นหรือมือสั่นเล็กน้อย' }
        ],
        doctorCards: ['rs-asthma', 'rs-copd']
      },
      {
        id: 'salmeterol', name: 'Salmeterol (Slow-onset LABA)', short: 'Salmeterol',
        aliases: ['salmeterol'],
        haloColor: '#6366f1', accessory: 'hourglass',
        use: 'ยาพ่นคุมอาการระยะยาว (คู่ ICS ใน Asthma หรือใช้ใน COPD)',
        pearls: 'ออกฤทธิ์ช้า (15–30 นาที) → ห้ามใช้พ่นแก้หอบเฉียบพลันเด็ดขาด!',
        emblems: [
          { type: 'hourglass', title: 'Slow Onset (ห้ามใช้ฉุกเฉิน!)', desc: 'ออกฤทธิ์ช้ากว่า Formoterol ใช้พ่นเวลาหอบทันทีไม่ได้' },
          { type: 'heart', title: 'Palpitation / ↓K⁺', desc: 'ใจสั่นและ K⁺ ต่ำหากใช้เกินขนาด' }
        ],
        doctorCards: ['rs-asthma', 'rs-copd']
      }
    ],
    'resp-antimuscarinic': [
      {
        id: 'ipratropium', name: 'Ipratropium (SAMA)', short: 'Ipratropium',
        aliases: ['ipratropium', 'sama'],
        haloColor: '#2dd4bf', accessory: 'flask',
        use: 'พ่นเสริมคู่ SABA ใน Acute Asthma / COPD Exacerbation ที่รุนแรง (ห้องฉุกเฉิน)',
        pearls: 'ออกฤทธิ์สั้น (4–6 ชม.) · ระวังละอองเข้าตาอาจกระตุ้นต้อหินมุมปิด (Angle-closure glaucoma)!',
        emblems: [
          { type: 'drymouth', title: 'Dry Mouth / Bitter Taste', desc: 'ปากแห้ง ขมคอ (ดูดซึมเข้าร่างกายน้อยจึงไม่ค่อยมีพิษระบบอื่น)' },
          { type: 'eye', title: 'Acute Glaucoma (ถ้าเข้าตา)', desc: 'ละอองพ่นเข้าตาทำให้รูม่านตาขยาย ความดันตาพุ่งได้' }
        ],
        doctorCards: ['rs-copd', 'rs-asthma']
      },
      {
        id: 'tiotropium', name: 'Tiotropium (LAMA)', short: 'Tiotropium',
        aliases: ['tiotropium', 'lama'],
        haloColor: '#0ea5e9', accessory: 'crown',
        use: '1st-line พ่นคุมอาการระยะยาวใน COPD (ลดการกำเริบและเพิ่มสมรรถภาพปอด) + เสริมใน Severe Asthma',
        pearls: 'ออกฤทธิ์ยาว 24 ชม. พ่นแค่วันละครั้ง · ระวังปัสสาวะคั่งในผู้ชายต่อมลูกหมากโต (BPH)',
        emblems: [
          { type: 'drymouth', title: 'Dry Mouth', desc: 'ปากแห้งคอแห้งพบบ่อยสุด' },
          { type: 'bladder', title: 'Urinary Retention (BPH)', desc: 'ระวังฉี่ไม่ออกในผู้สูงอายุต่อมลูกหมากโต' }
        ],
        doctorCards: ['rs-copd', 'rs-asthma']
      }
    ],
    'resp-ics': [
      {
        id: 'budesonide', name: 'Budesonide (ICS)', short: 'Budesonide',
        aliases: ['budesonide'],
        haloColor: '#2dd4bf', accessory: 'leaf',
        use: '1st-line คุมหืดระยะยาว (นิยมคู่ Formoterol เป็น MART) · ปลอดภัยที่สุดในหญิงตั้งครรภ์ + พ่นใน Croup',
        pearls: 'ข้อมูลความปลอดภัยในหญิงตั้งครรภ์มากที่สุด · บ้วนปากกลั้วคอหลังพ่นทุกครั้ง!',
        emblems: [
          { type: 'thrush', title: 'Oral Candidiasis (เชื้อราในปาก)', desc: 'บ้วนปากและแปรงฟันหลังพ่นทุกครั้งเพื่อป้องกันฝ้าขาว' },
          { type: 'voice', title: 'Dysphonia (เสียงแหบ)', desc: 'กล้ามเนื้อสายเสียงอ่อนแรงชั่วคราว ใช้ Spacer ช่วยลดได้' }
        ],
        doctorCards: ['rs-asthma', 'ped-airway']
      },
      {
        id: 'fluticasone', name: 'Fluticasone (High-potency ICS)', short: 'Fluticasone',
        aliases: ['fluticasone'],
        haloColor: '#818cf8', accessory: 'shield',
        use: 'คุมหืดระดับปานกลาง–รุนแรง (คู่ Salmeterol/Vilanterol) & COPD ที่มี Eosinophil สูง',
        pearls: 'ฤทธิ์แรงและอยู่ในปอดนาน · เสี่ยง Pneumonia ในผู้ป่วย COPD สูงกว่า Budesonide เล็กน้อย',
        emblems: [
          { type: 'thrush', title: 'Oral Thrush & Hoarseness', desc: 'ฝ้าขาวในปากและเสียงแหบ (ต้องบ้วนปากทุกครั้ง)' },
          { type: 'lungs', title: 'Pneumonia Risk (COPD)', desc: 'เพิ่มความเสี่ยงปอดอักเสบในผู้ป่วย COPD ที่ใช้โดสสูง' }
        ],
        doctorCards: ['rs-asthma', 'rs-copd']
      },
      {
        id: 'beclomethasone', name: 'Beclomethasone (ICS)', short: 'Beclomethasone',
        aliases: ['beclomethasone'],
        haloColor: '#38bdf8', accessory: 'ring',
        use: 'ยาพ่นสเตียรอยด์พื้นฐานคุมอาการ Asthma เรื้อรังในเด็กและผู้ใหญ่',
        pearls: 'ราคาประหยัด ประสิทธิภาพดี · โดสสูงในเด็กติดตามอัตราการเจริญเติบโต (Growth velocity)',
        emblems: [
          { type: 'thrush', title: 'Oral Candidiasis', desc: 'บ้วนปากหลังพ่นและใช้ Spacer ในเด็ก' },
          { type: 'voice', title: 'Hoarseness', desc: 'เสียงแหบจากการเกาะที่สายเสียง' }
        ],
        doctorCards: ['rs-asthma']
      }
    ],
    'resp-theophylline': [
      {
        id: 'theophylline', name: 'Theophylline (PO)', short: 'Theophylline',
        aliases: ['theophylline'],
        haloColor: '#f59e0b', accessory: 'orb',
        use: 'Add-on คุมอาการ COPD / Asthma เรื้อรัง (ปัจจุบันเป็นทางเลือกรองเพราะพิษเยอะ)',
        pearls: 'Narrow Therapeutic Index (5–15 mcg/mL)! ถูกเผาด้วย CYP1A2 → เจอ Cipro/Erythromycin พิษพุ่งทันที!',
        emblems: [
          { type: 'narrowti', title: 'Narrow TI (ชัก/หัวใจเต้นผิดจังหวะ)', desc: 'ระดับยาเกิน 20 เสี่ยงชักรุนแรงและ Arrhythmia!' },
          { type: 'cyp', title: 'CYP1A2 Substrate', desc: 'บุหรี่เร่งทำลายยา (ยาตก) · Cipro/Cimetidine ยับยั้ง (ยาเป็นพิษ!)' }
        ],
        doctorCards: ['rs-copd', 'rs-asthma']
      },
      {
        id: 'aminophylline', name: 'Aminophylline (IV)', short: 'Aminophylline',
        aliases: ['aminophylline'],
        haloColor: '#ef4444', accessory: 'bolt',
        use: 'IV ทางเลือกใน Status Asthmaticus รุนแรงที่ไม่ตอบสนองต่อ SABA/Steroid/MgSO₄',
        pearls: 'คือ Theophylline + Ethylenediamine ให้ละลายน้ำฉีด IV ได้ · ต้องหยดช้า ๆ และคุมระดับยาใกล้ชิด',
        emblems: [
          { type: 'heart', title: 'Tachyarrhythmia / SVT', desc: 'หัวใจเต้นเร็วผิดจังหวะหรือความดันตกถ้าฉีดเร็ว' },
          { type: 'lightning', title: 'Seizure / Vomiting', desc: 'อาเจียนพุ่งและชักเป็นสัญญาณพิษยา' }
        ],
        doctorCards: ['rs-asthma', 'rs-copd']
      }
    ],
    'resp-antihistamine': [
      {
        id: 'ah-gen1', name: 'Gen 1 (CPM / Hydroxyzine / Diphenhydramine)', short: 'Gen 1 (ง่วง)',
        aliases: ['chlorpheniramine', 'cpm', 'hydroxyzine', 'diphenhydramine'],
        haloColor: '#818cf8', accessory: 'orb',
        use: 'ผื่นลมพิษคันมากตอนกลางคืน, อาการเมารถ/เวียนหัว (Dimenhydrinate), เสริมใน Anaphylaxis',
        pearls: 'ผ่าน BBB → ง่วงจัด + ฤทธิ์ Anticholinergic (ปากแห้ง ฉี่คั่ง ตาพร่า สับสนในผู้สูงอายุ — Beers criteria!)',
        emblems: [
          { type: 'sedation', title: 'Marked Sedation (ง่วงมาก)', desc: 'ห้ามขับรถ/ทำงานกับเครื่องจักร และทำผู้สูงอายุซึมสับสน' },
          { type: 'drymouth', title: 'Anticholinergic (ปากแห้ง/ฉี่คั่ง)', desc: 'ระวังในผู้ป่วยต่อมลูกหมากโต (BPH) และต้อหินมุมปิด' }
        ]
      },
      {
        id: 'ah-gen2', name: 'Gen 2 (Cetirizine / Loratadine / Fexofenadine)', short: 'Gen 2 (ไม่ง่วง)',
        aliases: ['cetirizine', 'loratadine', 'fexofenadine', 'desloratadine', 'bilastine'],
        haloColor: '#38bdf8', accessory: 'wings',
        use: '1st-line Allergic Rhinitis (ภูมิแพ้อากาศ) & Chronic Urticaria (ลมพิษเรื้อรัง)',
        pearls: 'ไม่ผ่าน BBB → ไม่ง่วง (Fexofenadine/Bilastine ง่วงน้อยสุด, Cetirizine ง่วงได้เล็กน้อย) กินวันละครั้ง',
        emblems: [
          { type: 'sedation', title: 'Minimal Sedation', desc: 'ปลอดภัยกว่า Gen 1 มาก เหมาะใช้ตอนกลางวัน' },
          { type: 'kidney', title: 'Adjust Cetirizine in CKD', desc: 'Cetirizine ขับทางไต ลดโดสในไตเสื่อม' }
        ]
      }
    ],
    'resp-decongestant': [
      {
        id: 'oxymetazoline', name: 'Oxymetazoline (พ่นจมูก)', short: 'Oxymetazoline',
        aliases: ['oxymetazoline'],
        haloColor: '#38bdf8', accessory: 'flask',
        mechBrief: 'α-agonist พ่นเฉพาะที่หดหลอดเลือดเยื่อบุจมูก ลดบวมทันที',
        use: 'คัดจมูกเฉียบพลันจากหวัด/ไซนัสอักเสบ, ช่วยห้ามเลือดกำเดา',
        pearls: 'ห้ามพ่นติดต่อกันเกิน 3–5 วัน! เสี่ยง Rhinitis Medicamentosa (เยื่อบุจมูกบวมกลับรุนแรงกว่าเดิม!)',
        emblems: [
          { type: 'allergy', title: 'Rhinitis Medicamentosa', desc: 'ใช้เกิน 3–5 วันเกิด Rebound nasal congestion ติดยาพ่นจมูก!' }
        ]
      },
      {
        id: 'pseudoephedrine', name: 'Pseudoephedrine (PO)', short: 'Pseudoephedrine',
        aliases: ['pseudoephedrine'],
        haloColor: '#f97316', accessory: 'bolt',
        mechBrief: 'Sympathomimetic กินเพื่อหดหลอดเลือดเยื่อบุจมูกทั่วระบบ',
        use: 'คัดจมูก/หูอื้อจากหวัดหรือภูมิแพ้ (สูตรผสมแก้หวัด)',
        pearls: 'กระตุ้นหัวใจและหลอดเลือด → ห้ามในความดันสูงคุมไม่ได้ โรคหัวใจ ไทรอยด์เป็นพิษ หรือคู่ MAOI!',
        emblems: [
          { type: 'heart', title: 'Hypertension / Tachycardia', desc: 'ความดันพุ่ง ใจสั่น นอนไม่หลับ ระวังในคนไข้ HT/IHD' }
        ],
        doctorCards: ['cv-htn']
      },
      {
        id: 'dxm', name: 'Dextromethorphan (DXM)', short: 'DXM',
        aliases: ['dextromethorphan', 'dxm'],
        haloColor: '#a855f7', accessory: 'orb',
        mechBrief: 'กดศูนย์ไอที่ Medulla (ต้าน NMDA / ไม่กดหายใจเท่า Codeine) และเพิ่ม Serotonin',
        use: 'แก้ไอแห้งไม่มีเสมหะ (Non-productive cough)',
        pearls: 'จุดออกสอบ: ห้ามใช้คู่ SSRI / MAOI เสี่ยง Serotonin Syndrome! และมีฤทธิ์หลอนเมื่อใช้เกินขนาด',
        emblems: [
          { type: 'neuropsych', title: 'Serotonin Syndrome (คู่ SSRI/MAOI)', desc: 'ไข้ สั่น กระตุก สับสน เมื่อกินคู่ยาต้านเศร้า!' }
        ]
      },
      {
        id: 'bromhexine', name: 'Bromhexine / Ambroxol', short: 'Bromhexine',
        aliases: ['bromhexine', 'ambroxol'],
        haloColor: '#10b981', accessory: 'leaf',
        mechBrief: 'Mucolytic ลดความหนืดเสมหะและกระตุ้นขนกวัด (Cilia) ขับเสมหะออก',
        use: 'ไอมีเสมหะเหนียวข้นในหลอดลมอักเสบ/COPD',
        pearls: 'ปลอดภัยสูง ดื่มน้ำตามมาก ๆ เพื่อช่วยให้เสมหะละลายง่ายขึ้น',
        emblems: [
          { type: 'gut', title: 'Mild GI Upset', desc: 'ระคายเคืองกระเพาะเล็กน้อย ระวังในคนมีแผลกระเพาะ' }
        ]
      }
    ],
    'cns-nsaids': [
      {
        id: 'ibuprofen', name: 'Ibuprofen', short: 'Ibuprofen',
        aliases: ['ibuprofen'],
        haloColor: '#38bdf8', accessory: 'shield',
        use: 'ลดไข้ ปวดศีรษะ ปวดประจำเดือน ปวดข้อทั่วไป, ปิด PDA ในทารกคลอดก่อนกำหนด',
        pearls: 'ออกฤทธิ์สั้น · ห้ามใช้ในไข้เลือดออก (Dengue) และห้ามกินพร้อม Aspirin (จะแย่งจับ COX-1 บังฤทธิ์กันเลือดแข็งของ ASA!)',
        emblems: [
          { type: 'gut', title: 'GI Ulcer / Bleeding', desc: 'กัดกระเพาะ ลดเมือกปกป้อง (ให้คู่ PPI ในกลุ่มเสี่ยง)' },
          { type: 'kidney', title: 'Prerenal AKI', desc: 'หดหลอดเลือดแดงขาเข้าไต (Afferent) เลี่ยงใน CKD/ขาดน้ำ' }
        ],
        doctorCards: ['gi-ugib', 'ren-aki']
      },
      {
        id: 'naproxen', name: 'Naproxen', short: 'Naproxen',
        aliases: ['naproxen'],
        haloColor: '#10b981', accessory: 'crown',
        use: 'Acute Gout, Ankylosing Spondylitis, Osteoarthritis, ไมเกรน',
        pearls: 'ออกฤทธิ์ยาววันละ 2 ครั้ง · ความเสี่ยงโรคหัวใจ (CV risk) ต่ำที่สุดในกลุ่ม NSAIDs!',
        emblems: [
          { type: 'gut', title: 'PUD / UGIB', desc: 'ยังกัดกระเพาะเหมือน NSAID ทั่วไป ต้องป้องกันในผู้สูงอายุ' },
          { type: 'kidney', title: 'Fluid Retention / AKI', desc: 'บวม ความดันขึ้น และไตเสื่อมได้' }
        ],
        doctorCards: ['msk-gout', 'msk-as', 'msk-oa']
      },
      {
        id: 'ketorolac', name: 'Ketorolac (IV / IM)', short: 'Ketorolac',
        aliases: ['ketorolac'],
        haloColor: '#ef4444', accessory: 'blade',
        use: 'ปวดเฉียบพลันรุนแรง (นิ่วไต Renal colic, หลังผ่าตัด) ฤทธิ์แก้ปวดแรงเทียบเท่า Opioid อ่อน',
        pearls: 'ห้ามใช้ติดต่อกันเกิน 5 วันเด็ดขาด! เพราะเสี่ยงเลือดออกทางเดินอาหารและไตวายเฉียบพลันสูงที่สุด!',
        emblems: [
          { type: 'gut', title: 'Severe GI Bleed (>5 วันห้ามใช้!)', desc: 'เสี่ยงแผลทะลุ/เลือดออกสูงมาก จำกัดไม่เกิน 5 วัน' },
          { type: 'kidney', title: 'High AKI Risk', desc: 'ห้ามใช้ในคนไข้ไตเสื่อมหรือขาดน้ำ' }
        ],
        doctorCards: ['gi-ugib', 'ren-aki']
      },
      {
        id: 'celecoxib', name: 'Celecoxib (COX-2)', short: 'Celecoxib',
        aliases: ['celecoxib'],
        haloColor: '#a855f7', accessory: 'crystal',
        use: 'OA, RA, AS ในผู้ป่วยที่เสี่ยงแผลกระเพาะสูง (ไม่กดเกล็ดเลือด!)',
        pearls: 'เซฟกระเพาะดีกว่า Non-selective แต่เพิ่มความเสี่ยงลิ่มเลือดหัวใจ (MI/Stroke) + โครงสร้าง Sulfa',
        emblems: [
          { type: 'heart', title: 'Thrombotic CV Risk (MI/Stroke)', desc: 'ลด PGI2 แต่ไม่ลด TXA2 จึงเลี่ยงในผู้ป่วยโรคหัวใจขาดเลือด' },
          { type: 'allergy', title: 'Sulfonamide Allergy', desc: 'ระวังในผู้ที่แพ้ยาซัลฟารุนแรง' }
        ],
        doctorCards: ['msk-oa', 'msk-as', 'cv-acs']
      }
    ],
    'cns-opioids': [
      {
        id: 'morphine', name: 'Morphine', short: 'Morphine',
        aliases: ['morphine'],
        haloColor: '#818cf8', accessory: 'orb',
        use: 'ปวดรุนแรง (มะเร็ง/หลังผ่าตัด/ตับอ่อนอักเสบ), Acute Pulmonary Edema, Refractory ACS pain',
        pearls: 'เมแทบอไลต์ M6G ขับทางไต → ห้ามใช้ในไตวาย (CKD/AKI) เพราะยาคั่งจนกดการหายใจ! และหลั่ง Histamine ทำให้คัน/BP ตก',
        emblems: [
          { type: 'lungs', title: 'Respiratory Depression + รูม่านตาเท่ารูเข็ม', desc: 'กดหายใจ (แก้ด้วย Naloxone!) + ม่านตาหด Pinpoint + ท้องผูก' },
          { type: 'kidney', title: 'M6G Accumulation in CKD', desc: 'คั่งในไตเสื่อม → ซึมและหยุดหายใจ ให้เปลี่ยนเป็น Fentanyl' }
        ],
        doctorCards: ['cv-hf', 'cv-acs', 'gi-pancreatitis']
      },
      {
        id: 'fentanyl', name: 'Fentanyl', short: 'Fentanyl',
        aliases: ['fentanyl'],
        haloColor: '#38bdf8', accessory: 'bolt',
        use: 'ปวดรุนแรงในผู้ป่วยไตวาย/ช็อก, ดมยาสลบ/ใส่ท่อช่วยหายใจ, แผ่นแปะแก้ปวดมะเร็ง',
        pearls: 'แรงกว่า Morphine ~100 เท่า · ปลอดภัยในโรคไตและไม่หลั่ง Histamine (BP นิ่ง) · ฉีดเร็วเสี่ยงอกแข็ง (Chest wall rigidity)!',
        emblems: [
          { type: 'lungs', title: 'Rapid Apnea / Chest Wall Rigidity', desc: 'กดหายใจเร็วมากและกล้ามเนื้ออกแข็งเกร็งถ้าฉีด IV เร็ว' },
          { type: 'sedation', title: 'Potent CNS Depression', desc: 'ต้องเฝ้าระวัง SpO₂ และเตรียม Naloxone' }
        ],
        doctorCards: ['ren-ckd', 'id-sepsis']
      },
      {
        id: 'tramadol', name: 'Tramadol', short: 'Tramadol',
        aliases: ['tramadol'],
        haloColor: '#f59e0b', accessory: 'flame',
        mechBrief: 'Weak μ-opioid agonist + ยับยั้งการเก็บกลับ 5-HT และ NE (คล้าย SNRI)',
        use: 'ปวดระดับปานกลาง (ปวดหลัง ปวดข้อ หลังผ่าตัดเล็ก)',
        pearls: 'จุดออกสอบ: ลด Seizure threshold (ห้ามในลมชัก!) และห้ามคู่ SSRI/SNRI เสี่ยง Serotonin Syndrome!',
        emblems: [
          { type: 'lightning', title: 'Seizure Risk!', desc: 'กระตุ้นชักได้แม้ในขนาดปกติ ห้ามใช้ในผู้ป่วยโรคลมชัก' },
          { type: 'neuropsych', title: 'Serotonin Syndrome (คู่ SSRI)', desc: 'ไข้ สั่น กระตุก เมื่อกินคู่ยาต้านเศร้า' }
        ],
        doctorCards: ['msk-hnp', 'neuro-status']
      }
    ],
    'cns-ssri': [
      {
        id: 'fluoxetine', name: 'Fluoxetine (SSRI)', short: 'Fluoxetine',
        aliases: ['fluoxetine'],
        haloColor: '#38bdf8', accessory: 'hourglass',
        use: '1st-line MDD (รวมเด็ก/วัยรุ่น), OCD, Bulimia Nervosa, Panic Disorder',
        pearls: 't½ ยาวที่สุดในกลุ่ม (อยู่เป็นสัปดาห์) → อาการถอนยาน้อย แต่ต้องรอ 5 สัปดาห์ก่อนเริ่ม MAOI! · CYP2D6 Inh แรง',
        emblems: [
          { type: 'cyp', title: 'Potent CYP2D6 Inhibitor', desc: 'ลดฤทธิ์ Tamoxifen/Codeine และดันยาอื่นพุ่ง' },
          { type: 'neuropsych', title: 'Insomnia / Serotonin Syndrome', desc: 'กระตุ้นตื่นตัว กินตอนเช้า ระวังเสื่อมสมรรถภาพทางเพศ' }
        ]
      },
      {
        id: 'sertraline', name: 'Sertraline (SSRI)', short: 'Sertraline',
        aliases: ['sertraline'],
        haloColor: '#10b981', accessory: 'heart',
        use: '1st-line MDD ในผู้ป่วยโรคหัวใจ/หลัง MI, หญิงตั้งครรภ์/ให้นม, PTSD, OCD',
        pearls: 'ปลอดภัยต่อหัวใจ (Post-MI) และแม่ให้นมมากที่สุดในกลุ่ม SSRI · ท้องเสียพบบ่อยกว่าตัวอื่นเล็กน้อย',
        emblems: [
          { type: 'gut', title: 'GI Upset / Diarrhea', desc: 'คลื่นไส้หรือถ่ายเหลวช่วงแรก' },
          { type: 'sodium', title: 'SIADH (Na⁺ ต่ำในผู้สูงอายุ)', desc: 'ตรวจโซเดียมหากผู้สูงอายุซึมลงหลังเริ่มยา' }
        ],
        doctorCards: ['cv-acs']
      },
      {
        id: 'escitalopram', name: 'Escitalopram (SSRI)', short: 'Escitalopram',
        aliases: ['escitalopram', 'citalopram'],
        haloColor: '#a855f7', accessory: 'star',
        use: '1st-line MDD & Generalized Anxiety Disorder (GAD) — ตีกับยาน้อยมาก',
        pearls: 'จำเพาะต่อ 5-HT สูงสุด ทนยาได้ดี · ระวัง QT prolongation เมื่อใช้ขนาดสูง (>20 mg/วัน)',
        emblems: [
          { type: 'heart', title: 'Dose-dependent QT Prolongation', desc: 'เลี่ยงโดสสูงในผู้สูงอายุหรือคน QT ยาวอยู่เดิม' },
          { type: 'sodium', title: 'SIADH / Sexual Dysfunction', desc: 'โซเดียมต่ำและลดความต้องการทางเพศ' }
        ]
      },
      {
        id: 'venlafaxine', name: 'Venlafaxine (SNRI)', short: 'Venlafaxine',
        aliases: ['venlafaxine'],
        haloColor: '#f97316', accessory: 'bolt',
        mechBrief: 'ยับยั้งการเก็บกลับ 5-HT (โดสต่ำ) และ NE (โดสสูง) เพิ่มแรงกระตุ้นซิแนปส์',
        use: 'MDD ที่ไม่ตอบสนองต่อ SSRI, GAD, Panic, ปวดปลายประสาท, อาการร้อนวูบวาบวัยทอง',
        pearls: 'โดสสูงเพิ่ม Norepinephrine → ความดันโลหิตสูงขึ้น! และห้ามหยุดกะทันหัน (ถอนยาเวียนหัวคล้ายไฟช็อตแรงมาก)',
        emblems: [
          { type: 'heart', title: 'Hypertension (High Dose)', desc: 'วัดความดันสม่ำเสมอเมื่อปรับโดสสูง' },
          { type: 'neuropsych', title: 'Severe Discontinuation Syndrome', desc: 'ห้ามหยุดทันที ต้องค่อย ๆ ลดโดส' }
        ],
        doctorCards: ['cv-htn']
      },
      {
        id: 'duloxetine', name: 'Duloxetine (SNRI)', short: 'Duloxetine',
        aliases: ['duloxetine'],
        haloColor: '#ec4899', accessory: 'leaf',
        mechBrief: 'ยับยั้งการเก็บกลับทั้ง 5-HT และ NE สมดุลตั้งแต่โดสเริ่มต้น',
        use: '1st-line Diabetic Neuropathy, Fibromyalgia, Chronic MSK Pain + MDD/Anxiety',
        pearls: 'เด่นสุดเวลาคนไข้มีทั้งซึมเศร้าและปวดปลายประสาท/ปวดเรื้อรัง · ห้ามใช้ในผู้ป่วยตับแข็ง/ดื่มเหล้าหนัก!',
        emblems: [
          { type: 'liver', title: 'Hepatotoxicity (ห้ามในตับแข็ง!)', desc: 'เลี่ยงในโรคตับเรื้อรังและผู้ดื่มแอลกอฮอล์หนัก' },
          { type: 'gut', title: 'Nausea / Dry Mouth', desc: 'คลื่นไส้ ปากแห้ง เหงื่อออกง่าย' }
        ],
        doctorCards: ['diabetes-dka', 'msk-hnp']
      }
    ],
    'cns-bzd': [
      {
        id: 'diazepam', name: 'Diazepam (Long-acting)', short: 'Diazepam',
        aliases: ['diazepam'],
        haloColor: '#38bdf8', accessory: 'hourglass',
        use: 'Status Epilepticus (IV/Rectal), Alcohol Withdrawal, คลายกล้ามเนื้อเกร็ง/บาดทะยัก',
        pearls: 'ออกฤทธิ์เข้าสมองไวมากและอยู่นาน (มี Active metabolite) · ห้ามใช้ในคนแก่/ตับแข็งเพราะคั่งจนซึมยาว!',
        emblems: [
          { type: 'sedation', title: 'Prolonged Sedation (ตับแข็ง/คนแก่)', desc: 'สะสมในตับเสื่อมเสี่ยงซึมและล้ม' },
          { type: 'lungs', title: 'Respiratory Depression (IV เร็ว)', desc: 'ฉีด IV ช้า ๆ และเฝ้าระวังการหายใจ' }
        ],
        doctorCards: ['neuro-status', 'neuro-febrile']
      },
      {
        id: 'lorazepam', name: 'Lorazepam (Intermediate · LOT)', short: 'Lorazepam',
        aliases: ['lorazepam'],
        haloColor: '#10b981', accessory: 'shield',
        use: 'DOC Status Epilepticus (IV), Alcohol Withdrawal ในตับแข็ง, คลายกังวล/นอนไม่หลับ',
        pearls: 'กลุ่ม LOT (Lorazepam, Oxazepam, Temazepam) — ผ่าน Glucuronidation ตรง → ปลอดภัยที่สุดในตับแข็ง/ผู้สูงอายุ!',
        emblems: [
          { type: 'sedation', title: 'Sedation / Amnesia', desc: 'ง่วงและหลงลืมชั่วคราว (ปลอดภัยกว่า Diazepam ในโรคตับ)' },
          { type: 'lungs', title: 'Resp Depression (คู่ Opioid)', desc: 'ห้ามใช้ร่วม Opioid/แอลกอฮอล์โดยไม่ระวัง' }
        ],
        doctorCards: ['neuro-status', 'gi-cirrhosis']
      },
      {
        id: 'midazolam', name: 'Midazolam (Ultra-short)', short: 'Midazolam',
        aliases: ['midazolam'],
        haloColor: '#a855f7', accessory: 'bolt',
        use: 'DOC Status Epilepticus แบบฉีด IM (เมื่อยังเปิดเส้นไม่ได้!), Procedural Sedation, นำสลบ',
        pearls: 'ออกฤทธิ์เร็วและหมดฤทธิ์ไวมาก + ทำให้ลืมเหตุการณ์ระหว่างหัตถการ (Anterograde amnesia)',
        emblems: [
          { type: 'lungs', title: 'Apnea / Hypotension', desc: 'กดหายใจเฉียบพลัน ต้องมีอุปกรณ์ช่วยหายใจพร้อม' },
          { type: 'cyp', title: 'CYP3A4 Substrate', desc: 'ซึมนานขึ้นมากหากใช้คู่ CYP3A4 inhibitors' }
        ],
        doctorCards: ['neuro-status']
      },
      {
        id: 'alprazolam', name: 'Alprazolam (Short/High-potency)', short: 'Alprazolam',
        aliases: ['alprazolam'],
        haloColor: '#f43f5e', accessory: 'flame',
        use: 'Panic Attack ฉุกเฉิน, วิตกกังวลรุนแรงระยะสั้น',
        pearls: 'ฤทธิ์แรงและหมดฤทธิ์ไว → เสี่ยงติดยาสูงที่สุดและอาการถอนยา (Rebound anxiety/ชัก) รุนแรงที่สุด!',
        emblems: [
          { type: 'neuropsych', title: 'High Dependence & Rebound Anxiety', desc: 'ติดยาง่ายมาก ห้ามหยุดกะทันหันเสี่ยงชัก!' },
          { type: 'sedation', title: 'Drowsiness / Fall Risk', desc: 'ง่วงซึมและเพิ่มความเสี่ยงหกล้ม' }
        ]
      }
    ],
    'cns-ap': [
      {
        id: 'haloperidol', name: 'Haloperidol (High-potency Typical)', short: 'Haloperidol',
        aliases: ['haloperidol'],
        haloColor: '#ef4444', accessory: 'blade',
        use: 'Acute Agitation / Hyperactive Delirium, Schizophrenia, Tourette Syndrome',
        pearls: 'บล็อก D2 แรงสุด → EPS (คอแข็ง ตาเหลือก กระสับกระส่าย) + NMS + QT ยาว เด่นที่สุด!',
        emblems: [
          { type: 'muscle', title: 'Severe EPS & NMS', desc: 'Acute dystonia (แก้ด้วย Benztropine/Diphenhydramine) · NMS ไข้สูงตัวแข็ง (แก้ด้วย Dantrolene)!' },
          { type: 'heart', title: 'QT Prolongation (IV)', desc: 'ตรวจ EKG ก่อนให้ IV ระวัง Torsades de Pointes' }
        ]
      },
      {
        id: 'risperidone', name: 'Risperidone (Atypical)', short: 'Risperidone',
        aliases: ['risperidone'],
        haloColor: '#f472b6', accessory: 'ribbon',
        use: 'Schizophrenia, Bipolar Mania, พฤติกรรมก้าวร้าวใน Autism/Dementia',
        pearls: 'Atypical ที่บล็อก D2 แรงสุด → ทำ Prolactin พุ่งสูงสุด (น้ำนมไหล ขาดประจำเดือน) และเกิด EPS สูงสุดในกลุ่มใหม่!',
        emblems: [
          { type: 'preg', title: 'Hyperprolactinemia', desc: 'น้ำนมไหล (Galactorrhea) ประจำเดือนขาด กระดูกบาง' },
          { type: 'muscle', title: 'Dose-dependent EPS', desc: 'เกิดอาการสั่น/ตัวแข็งเมื่อใช้โดสสูง' }
        ]
      },
      {
        id: 'olanzapine', name: 'Olanzapine (Atypical)', short: 'Olanzapine',
        aliases: ['olanzapine'],
        haloColor: '#f59e0b', accessory: 'orb',
        use: 'Schizophrenia, Acute Mania, ป้องกันคลื่นไส้จากคีโม',
        pearls: 'ตัวแม่ด้าน Metabolic Syndrome! ทำให้อ้วน น้ำตาลพุ่ง (เบาหวาน) และไขมันสูงเด่นที่สุดในกลุ่ม!',
        emblems: [
          { type: 'gut', title: 'Severe Weight Gain & Diabetes', desc: 'อ้วนลงพุง น้ำตาลและไตรกลีเซอไรด์พุ่งสูง ต้องตรวจ FBS/Lipid!' },
          { type: 'sedation', title: 'Sedation / Anticholinergic', desc: 'ง่วงซึมและปากแห้ง' }
        ],
        doctorCards: ['cv-lipid', 'diabetes-dka']
      },
      {
        id: 'quetiapine', name: 'Quetiapine (Atypical)', short: 'Quetiapine',
        aliases: ['quetiapine'],
        haloColor: '#818cf8', accessory: 'halo',
        use: 'Schizophrenia, Bipolar Depression, Psychosis ในผู้ป่วย Parkinson\'s Disease (EPS ต่ำมาก!)',
        pearls: 'หลุดจาก D2 ไว จึงเกิด EPS น้อยมาก เหมาะในคนไข้พาร์กินสัน · แต่ง่วงมากและหน้ามืดตอนลุกยืน (α1 block)',
        emblems: [
          { type: 'sedation', title: 'Marked Sedation (H1 Block)', desc: 'ง่วงมาก มักให้กินก่อนนอน' },
          { type: 'heart', title: 'Orthostatic Hypotension', desc: 'บล็อก α1 ทำให้ความดันตกหน้ามืดเวลาลุกยืน' }
        ]
      },
      {
        id: 'clozapine', name: 'Clozapine (Treatment-Resistant)', short: 'Clozapine',
        aliases: ['clozapine'],
        haloColor: '#ec4899', accessory: 'crown',
        use: 'DOC Treatment-Resistant Schizophrenia (ดื้อยา 2 ตัวแล้ว) & ลดการฆ่าตัวตายในจิตเภท',
        pearls: 'ประสิทธิภาพสูงสุดแต่พิษแรงสุด: Agranulocytosis (ต้องเจาะ CBC สม่ำเสมอ!) + ชัก + Myocarditis + น้ำลายไหล!',
        emblems: [
          { type: 'marrow', title: 'Agranulocytosis (ANC ต่ำ!)', desc: 'เม็ดเลือดขาวตกอันตรายถึงชีวิต ต้องตรวจ CBC/ANC ตามรอบ!' },
          { type: 'heart', title: 'Myocarditis + Seizure + อ้วน', desc: 'กล้ามเนื้อหัวใจอักเสบช่วงเดือนแรก + ลด seizure threshold + น้ำลายไหล' }
        ],
        doctorCards: ['heme-leukemia-fn']
      }
    ],
    'cns-ldopa': [
      {
        id: 'levodopa', name: 'Levodopa (L-DOPA)', short: 'Levodopa',
        aliases: ['levodopa', 'l-dopa'],
        haloColor: '#38bdf8', accessory: 'wings',
        use: 'ยาหลักที่มีประสิทธิภาพสูงสุดในการรักษา Parkinson\'s Disease (แก้ช้า แข็งเกร็ง สั่น)',
        pearls: 'ใช้นานหลายปีจะเกิด Dyskinesia (ยุกยิก) และ Wearing-off/On-off · ห้ามกินพร้อมอาหารโปรตีนสูง (แย่งดูดซึม)!',
        emblems: [
          { type: 'muscle', title: 'Dyskinesia & Wearing-Off', desc: 'เคลื่อนไหวบิดยุกยิกเมื่อระดับยาสูง และหมดฤทธิ์ก่อนถึงมื้อถัดไป' },
          { type: 'neuropsych', title: 'Hallucinations / Orthostasis', desc: 'ประสาทหลอนเห็นภาพหลอนและความดันตกขณะยืน' }
        ]
      },
      {
        id: 'carbidopa', name: 'Carbidopa (DDC Inhibitor)', short: 'Carbidopa',
        aliases: ['carbidopa', 'benserazide'],
        haloColor: '#10b981', accessory: 'shield',
        mechBrief: 'ยับยั้ง Peripheral DOPA Decarboxylase นอกสมอง (ไม่ข้าม BBB) ให้ Levodopa เข้าสมองได้มากขึ้น',
        use: 'ต้องผสมคู่กับ Levodopa เสมอเพื่อลดผลข้างเคียงนอกสมอง',
        pearls: 'ลดคลื่นไส้อาเจียนและหัวใจเต้นผิดจังหวะจาก Dopamine นอกสมอง ทำให้ลดโดส Levodopa ลงได้ถึง 75%!',
        emblems: [
          { type: 'shield', title: 'Blocks Peripheral Dopamine SE', desc: 'ช่วยกันคลื่นไส้/ความดันตก แต่ไม่สามารถลดอาการประสาทหลอนในสมองได้' }
        ]
      }
    ],
    'repro-progestin': [
      {
        id: 'pop-implant', name: 'POP / Implant (ยาเม็ดเดี่ยว/ยาฝัง)', short: 'POP / Implant',
        aliases: ['pop', 'implant', 'etonogestrel', 'desogestrel'],
        haloColor: '#f472b6', accessory: 'leaf',
        use: 'คุมกำเนิดในแม่ให้นมบุตร, ผู้ป่วยไมเกรนมีออร่า, ประวัติ DVT/PE, สูบบุหรี่ ≥35 ปี (ที่ห้าม Estrogen!)',
        pearls: 'ปลอดภัยไม่มีความเสี่ยงลิ่มเลือด (VTE) จาก Estrogen · ยาฝังมีประสิทธิภาพคุมกำเนิดสูงที่สุด (>99.9%)!',
        emblems: [
          { type: 'blood', title: 'Irregular Spotting', desc: 'เลือดออกกะปริบกะปรอยหรือไม่มาประจำเดือน (ไม่อันตราย)' }
        ],
        doctorCards: ['rs-pe']
      },
      {
        id: 'dmpa', name: 'DMPA (ยาฉีดคุมกำเนิดทุก 3 เดือน)', short: 'DMPA',
        aliases: ['dmpa', 'medroxyprogesterone'],
        haloColor: '#a855f7', accessory: 'hourglass',
        use: 'คุมกำเนิดระยะยาวทุก 12 สัปดาห์, ลดปวดประจำเดือน/Endometriosis',
        pearls: 'ผลข้างเคียงเด่นออกสอบ: น้ำหนักขึ้น + กด Estrogen จนกระดูกบาง (Osteopenia) และกว่าไข่จะกลับมาตกช้าสุด (~9–12 เดือน)!',
        emblems: [
          { type: 'marrow', title: 'Reversible Bone Loss', desc: 'ลดความหนาแน่นกระดูกเมื่อฉีดต่อเนื่องหลายปี' },
          { type: 'hourglass', title: 'Delayed Return to Fertility', desc: 'หยุดฉีดแล้วอาจใช้เวลาเกือบปีกว่าจะตั้งครรภ์ได้' }
        ],
        doctorCards: ['msk-osteo']
      },
      {
        id: 'ec-pill', name: 'Emergency Contraception (LNG / Ulipristal)', short: 'ยาคุมฉุกเฉิน',
        aliases: ['levonorgestrel', 'ulipristal', 'emergency contraception'],
        haloColor: '#f59e0b', accessory: 'bolt',
        use: 'คุมกำเนิดฉุกเฉินหลังมีเพศสัมพันธ์ไม่ป้องกัน (LNG ภายใน 72 ชม. / Ulipristal ภายใน 120 ชม.)',
        pearls: 'ยับยั้ง/เลื่อนการตกไข่ (ไม่ได้ทำแท้ง!) · Ulipristal (SPRM) มีประสิทธิภาพดีกว่าในคนน้ำหนักตัวมาก',
        emblems: [
          { type: 'gut', title: 'Nausea / Cycle Shift', desc: 'คลื่นไส้และรอบเดือนคลาดเคลื่อน' }
        ]
      }
    ],
    'repro-uterotonics': [
      {
        id: 'oxytocin', name: 'Oxytocin', short: 'Oxytocin',
        aliases: ['oxytocin'],
        haloColor: '#38bdf8', accessory: 'crown',
        use: '1st-line ชักนำการคลอด (Induction) & 1st-line ป้องกัน/รักษาตกเลือดหลังคลอด (PPH)',
        pearls: 'โครงสร้างคล้าย ADH → ฉีดโดสสูงร่วมน้ำเปล่าเยอะเสี่ยง Water Intoxication (โซเดียมต่ำ/ชัก) + มดลูกบีบถี่เกิน!',
        emblems: [
          { type: 'sodium', title: 'Hyponatremia (ADH-like)', desc: 'คล้าย ADH ทำให้คั่งน้ำและโซเดียมต่ำถ้าให้ปริมาณมาก' },
          { type: 'heart', title: 'Hypotension (ห้ามฉีด IV Push เร็ว)', desc: 'ฉีดเร็วทำหลอดเลือดขยายความดันตก ต้องหยดช้า ๆ' }
        ],
        doctorCards: ['ren-electrolyte']
      },
      {
        id: 'methylergonovine', name: 'Methylergonovine (Methergin)', short: 'Methergin',
        aliases: ['methylergonovine', 'methergin', 'ergometrine'],
        haloColor: '#ef4444', accessory: 'flame',
        use: '2nd-line รักษาตกเลือดหลังคลอด (PPH) จากมดลูกไม่หดรัดตัว (Uterine atony)',
        pearls: 'หดหลอดเลือดแรงทั่วตัว → ห้ามเด็ดขาดในความดันสูง / Preeclampsia! เสี่ยงความดันวิกฤตและเส้นเลือดสมองแตก!',
        emblems: [
          { type: 'heart', title: 'Severe Hypertension / Vasospasm!', desc: 'ห้ามใช้เด็ดขาดใน Preeclampsia หรือ HT! เสี่ยง Stroke/MI' },
          { type: 'gut', title: 'Nausea / Vomiting', desc: 'คลื่นไส้อาเจียนเด่นหลังฉีด IM' }
        ],
        doctorCards: ['preeclampsia', 'cv-htn']
      }
    ],
    'repro-ovulation': [
      {
        id: 'clomiphene', name: 'Clomiphene Citrate (SERM)', short: 'Clomiphene',
        aliases: ['clomiphene'],
        haloColor: '#f472b6', accessory: 'orb',
        mechBrief: 'SERM บล็อก Estrogen receptor ที่ Hypothalamus → ตัด Negative feedback → FSH/LH พุ่งกระตุ้นไข่ตก',
        use: 'กระตุ้นการตกไข่ในภาวะมีบุตรยาก (ทางเลือกรองจาก Letrozole ใน PCOS)',
        pearls: 'ออกฤทธิ์ต้าน Estrogen ที่เยื่อบุมดลูกทำให้ผนังมดลูกบาง + เสี่ยงครรภ์แฝด (~5–8%) และ OHSS',
        emblems: [
          { type: 'eye', title: 'Visual Blurring / Hot Flashes', desc: 'ร้อนวูบวาบและตาพร่า (หยุดยาทันทีถ้าตามัว)' },
          { type: 'preg', title: 'Multiple Gestation / OHSS', desc: 'เสี่ยงตั้งครรภ์แฝดและรังไข่ถูกกระตุ้นมากเกิน' }
        ],
        doctorCards: ['pcos']
      },
      {
        id: 'letrozole', name: 'Letrozole (Aromatase Inhibitor)', short: 'Letrozole',
        aliases: ['letrozole'],
        haloColor: '#10b981', accessory: 'crown',
        mechBrief: 'ยับยั้งเอนไซม์ Aromatase ลดการสร้าง Estrogen → FSH พุ่งกระตุ้นฟองไข่เดี่ยวโต',
        use: '1st-line กระตุ้นการตกไข่ในผู้ป่วย PCOS! (และรักษามะเร็งเต้านม ER+ วัยหมดประจำเดือน)',
        pearls: 'อัตราการคลอดมีชีพสูงกว่าและเสี่ยงแฝดน้อยกว่า Clomiphene และไม่ทำให้เยื่อบุมดลูกบาง!',
        emblems: [
          { type: 'muscle', title: 'Arthralgia / Hot Flashes', desc: 'ปวดข้อและร้อนวูบวาบ (เมื่อใช้ระยะยาวในมะเร็งเต้านม)' }
        ],
        doctorCards: ['pcos']
      }
    ],
    'endo-antithyroid': [
      {
        id: 'methimazole', name: 'Methimazole (MMI)', short: 'Methimazole',
        aliases: ['methimazole', 'carbimazole'],
        haloColor: '#38bdf8', accessory: 'shield',
        use: '1st-line Hyperthyroidism / Graves\' Disease ทั่วไป และหญิงตั้งครรภ์ไตรมาส 2–3',
        pearls: 'พิษตับน้อยกว่าและกินวันละครั้ง · ห้ามในตั้งครรภ์ไตรมาส 1 (เสี่ยง Aplasia cutis หนังศีรษะทารกแหว่ง)!',
        emblems: [
          { type: 'marrow', title: 'Agranulocytosis (เจ็บคอมีไข้รีบเจาะ CBC!)', desc: 'เม็ดเลือดขาวตกฉับพลัน ต้องหยุดยาทันที!' },
          { type: 'preg', title: 'Aplasia Cutis (ห้ามไตรมาส 1!)', desc: 'ความพิการหนังศีรษะทารก ใช้ PTU แทนในไตรมาสแรก' }
        ],
        doctorCards: ['hyperthyroidism-graves']
      },
      {
        id: 'ptu', name: 'Propylthiouracil (PTU)', short: 'PTU',
        aliases: ['propylthiouracil', 'ptu'],
        haloColor: '#f43f5e', accessory: 'flame',
        mechBrief: 'ยับยั้ง TPO สร้างฮอร์โมนไทรอยด์ + ยับยั้ง 5\'-deiodinase ไม่ให้เปลี่ยน T4 → T3 ที่เนื้อเยื่อ!',
        use: 'DOC หญิงตั้งครรภ์ไตรมาส 1 & DOC Thyroid Storm (วิกฤตไทรอยด์เป็นพิษ!)',
        pearls: 'ออกสอบบ่อยมาก: ใช้เฉพาะไตรมาส 1 และ Thyroid Storm เพราะเสี่ยงตับวายเฉียบพลันรุนแรง (Fulminant hepatotoxicity)!',
        emblems: [
          { type: 'liver', title: 'Severe Hepatotoxicity (ตับวาย!)', desc: 'พิษตับรุนแรงกว่า Methimazole มาก (Black Box Warning)' },
          { type: 'marrow', title: 'Agranulocytosis / ANCA Vasculitis', desc: 'เม็ดเลือดขาวตกและเส้นเลือดอักเสบได้' }
        ],
        doctorCards: ['hyperthyroidism-graves', 'msk-anca']
      }
    ],
    'endo-steroids': [
      {
        id: 'hydrocortisone', name: 'Hydrocortisone (Short · High Salt)', short: 'Hydrocortisone',
        aliases: ['hydrocortisone'],
        haloColor: '#38bdf8', accessory: 'flask',
        use: 'DOC Adrenal Crisis (ต่อมหมวกไตวายเฉียบพลัน), Refractory Septic Shock, Stress-dose steroid',
        pearls: 'มีฤทธิ์ Mineralocorticoid (เก็บเกลือ/น้ำ) สูงสุดใน 3 ตัว จึงทดแทนฮอร์โมนต่อมหมวกไตได้ดีที่สุด!',
        emblems: [
          { type: 'sodium', title: 'Fluid / Na⁺ Retention & ↓K⁺', desc: 'บวมน้ำ ความดันขึ้น และโพแทสเซียมต่ำ' }
        ],
        doctorCards: ['id-sepsis', 'cushings-syndrome']
      },
      {
        id: 'prednisolone', name: 'Prednisolone (Intermediate · PO)', short: 'Prednisolone',
        aliases: ['prednisolone', 'prednisone', 'methylprednisolone'],
        haloColor: '#f59e0b', accessory: 'crown',
        use: 'SLE, RA, Asthma/COPD Flare, GCA, Nephrotic Syndrome, ITP, AIHA',
        pearls: 'ยากินหลักสำหรับโรคแพ้ภูมิ · ใช้นานเกิด Cushingoid (หน้ากลม หนอกคอ ผิวแตกลาย น้ำตาลพุ่ง กระดูกพรุน) ห้ามหยุดทันที!',
        emblems: [
          { type: 'gut', title: 'Cushingoid / Hyperglycemia / PUD', desc: 'น้ำตาลพุ่ง อ้วนลงพุง แผลกระเพาะ และเสี่ยงติดเชื้อ' },
          { type: 'marrow', title: 'Osteoporosis & HPA Suppression', desc: 'กระดูกพรุนและต่อมหมวกไตฝ่อ ต้องค่อย ๆ ลดโดส (Taper)!' }
        ],
        doctorCards: ['msk-sle', 'rs-asthma', 'cushings-syndrome', 'msk-gca', 'msk-osteo']
      },
      {
        id: 'dexamethasone', name: 'Dexamethasone (Long · Zero Salt)', short: 'Dexamethasone',
        aliases: ['dexamethasone'],
        haloColor: '#a855f7', accessory: 'wings',
        use: 'สมองบวมจากเนื้องอก/Meningitis, Croup ในเด็ก, กระตุ้นปอดทารกคลอดก่อนกำหนด, COVID-19 ต้อง O₂',
        pearls: 'ฤทธิ์แรงสุดและยาวสุด (36–72 ชม.) โดยไม่มีฤทธิ์เก็บเกลือเลย (Zero mineralocorticoid) จึงไม่ทำให้สมองบวมเพิ่ม!',
        emblems: [
          { type: 'neuropsych', title: 'Insomnia / Psychosis / Hyperglycemia', desc: 'นอนไม่หลับ อารมณ์แปรปรวน น้ำตาลพุ่งแรง และกดแกน HPA นาน' }
        ],
        doctorCards: ['ped-airway', 'neuro-bacmen', 'cushings-syndrome']
      }
    ],
    'endo-dm': [
      {
        id: 'insulin', name: 'Insulin', short: 'Insulin',
        aliases: ['insulin', 'glargine', 'aspart', 'lispro', 'nph'],
        haloColor: '#38bdf8', accessory: 'bolt',
        mechBrief: 'กระตุ้นตัวรับ Insulin ดึง GLUT4 ขึ้นผิวเซลล์ดูดน้ำตาลและดัน K⁺ เข้าเซลล์',
        use: 'DOC Type 1 DM, DKA / HHS, เบาหวานขณะตั้งครรภ์, T2DM ที่คุมไม่ได้, รักษา Hyperkalemia (+Glucose)',
        pearls: 'ลด HbA1c แรงที่สุดไม่มีเพดาน · ระวังน้ำตาลตก (Hypoglycemia), น้ำหนักขึ้น และ K⁺ ต่ำ!',
        emblems: [
          { type: 'lightning', title: 'Hypoglycemia (เหงื่อแตก ใจสั่น ซึม)', desc: 'ภาวะน้ำตาลต่ำฉุกเฉินเป็น SE ที่อันตรายที่สุด!' },
          { type: 'potassium', title: 'Hypokalemia & Weight Gain', desc: 'ดัน K⁺ เข้าเซลล์ (เช็ก K⁺ ก่อนให้ใน DKA!) และน้ำหนักขึ้น' }
        ],
        doctorCards: ['diabetes-dka', 'ren-electrolyte']
      },
      {
        id: 'metformin', name: 'Metformin (Biguanide)', short: 'Metformin',
        aliases: ['metformin'],
        haloColor: '#10b981', accessory: 'crown',
        mechBrief: 'กระตุ้น AMPK ลดการสร้างน้ำตาลจากตับ (Gluconeogenesis) และเพิ่มความไวอินซูลิน',
        use: '1st-line Type 2 DM ทุกกรณี + รักษาภาวะดื้ออินซูลินใน PCOS',
        pearls: 'ไม่ทำให้น้ำตาลตกและน้ำหนักไม่ขึ้น! · ห้ามใช้ถ้า eGFR < 30 (เสี่ยง Lactic Acidosis) + กินนานขาด Vit B12',
        emblems: [
          { type: 'kidney', title: 'Lactic Acidosis (ห้ามถ้า eGFR <30!)', desc: 'หยุดชั่วคราวตอนขาดน้ำ ติดเชื้อหนัก หรือฉีดสีรังสี' },
          { type: 'gut', title: 'Diarrhea & Vitamin B12 Deficiency', desc: 'ท้องเสียช่วงแรก และกินนานหลายปีทำให้ขาด B12' }
        ],
        doctorCards: ['diabetes-dka', 'pcos', 'heme-megaloblastic']
      },
      {
        id: 'sulfonylurea', name: 'Sulfonylureas (Glipizide / Glibenclamide)', short: 'SU',
        aliases: ['sulfonylurea', 'sulfonylureas', 'glipizide', 'glibenclamide', 'glimepiride'],
        haloColor: '#f97316', accessory: 'flame',
        mechBrief: 'ปิดช่อง K⁺-ATP บน β-cell ตับอ่อน → กระตุ้นหลั่งอินซูลินตลอดเวลาแม้ไม่มีน้ำตาล',
        use: 'Type 2 DM (ราคาย่อมเยา ลดน้ำตาลเร็ว)',
        pearls: 'เสี่ยงน้ำตาลตกยาวนานรุนแรง (โดยเฉพาะ Glibenclamide ในคนแก่/ไตเสื่อม!) + น้ำหนักขึ้น',
        emblems: [
          { type: 'lightning', title: 'Prolonged Hypoglycemia!', desc: 'น้ำตาลตกรุนแรงและกลับมาตกซ้ำ ต้องนอนรพ.ดูอาการ!' },
          { type: 'gut', title: 'Weight Gain', desc: 'อินซูลินสูงทำให้น้ำหนักตัวเพิ่ม' }
        ],
        doctorCards: ['diabetes-dka']
      },
      {
        id: 'sglt2i', name: 'SGLT2 Inhibitors (Empagliflozin / Dapagliflozin)', short: 'SGLT2i',
        aliases: ['sglt2', 'sglt2i', 'empagliflozin', 'dapagliflozin'],
        haloColor: '#2dd4bf', accessory: 'shield',
        mechBrief: 'บล็อกตัวพา SGLT2 ที่ท่อไตส่วนต้น → ขับน้ำตาลและโซเดียมทิ้งทางปัสสาวะ',
        use: 'T2DM + Heart Failure (ทั้ง HFrEF/HFpEF!) + CKD (ลดโปรตีนรั่วและชะลอไตวาย!)',
        pearls: 'พระเอกยุคใหม่! ลดตายจากหัวใจและชะลอไตเสื่อม · กับดักออกสอบ: Euglycemic DKA (เลือดเป็นกรดทั้งที่น้ำตาลไม่สูงมาก!) + เชื้อราช่องคลอด/UTI',
        emblems: [
          { type: 'bladder', title: 'Genital Mycotic Infection / UTI', desc: 'น้ำตาลในปัสสาวะสูงทำให้เชื้อราและ UTI บ่อยขึ้น' },
          { type: 'blood', title: 'Euglycemic DKA!', desc: 'DKA ที่น้ำตาล <250! หยุดยาก่อนผ่าตัดหรือเวลาป่วยกินไม่ได้' }
        ],
        doctorCards: ['diabetes-dka', 'cv-hf', 'ren-ckd']
      },
      {
        id: 'glp1ra', name: 'GLP-1 RA (Liraglutide / Semaglutide)', short: 'GLP-1 RA',
        aliases: ['glp-1', 'glp1', 'liraglutide', 'semaglutide'],
        haloColor: '#ec4899', accessory: 'star',
        mechBrief: 'เลียนแบบฮอร์โมน Incretin กระตุ้นอินซูลินตามมื้ออาหาร ชะลอกระเพาะ และกดศูนย์หิวในสมอง',
        use: 'T2DM ที่มีโรคหัวใจ (ASCVD) หรืออ้วนมาก (ลดน้ำหนักเด่นสุด!)',
        pearls: 'ไม่ทำน้ำตาลตก ลดน้ำหนักและลด MI/Stroke · ห้ามใช้ในประวัติ Medullary Thyroid Cancer / MEN2!',
        emblems: [
          { type: 'gut', title: 'Nausea / Delayed Gastric Emptying', desc: 'คลื่นไส้ อิ่มไว และระวังตับอ่อนอักเสบ' },
          { type: 'allergy', title: 'Contraindicated in MTC / MEN2', desc: 'ห้ามใช้ในคนมีประวัติมะเร็งไทรอยด์ชนิด Medullary' }
        ],
        doctorCards: ['diabetes-dka', 'cv-acs', 'cv-lipid']
      }
    ],
    'msk-xoi': [
      {
        id: 'allopurinol', name: 'Allopurinol', short: 'Allopurinol',
        aliases: ['allopurinol'],
        haloColor: '#fb923c', accessory: 'shield',
        use: '1st-line ลดกรดยูริกใน Chronic Gout (Tophi, กำเริบ ≥2 ครั้ง/ปี, นิ่วไต), ป้องกัน Tumor Lysis Syndrome',
        pearls: 'จุดออกสอบไทย: ตรวจ HLA-B*5801 ก่อนเริ่มยา (กัน SJS/TEN/DRESS!) + ห้ามคู่ Azathioprine (กดไขกระดูกตาย!)',
        emblems: [
          { type: 'redskin', title: 'SJS / TEN / DRESS (HLA-B*5801!)', desc: 'ผื่นแพ้ยารุนแรงถึงชีวิต พบบ่อยในคนเอเชีย/ไทย!' },
          { type: 'marrow', title: 'ห้ามคู่ Azathioprine / 6-MP!', desc: 'ขวางการทำลาย AZA จนกดไขกระดูกรุนแรง' }
        ],
        doctorCards: ['msk-gout']
      },
      {
        id: 'febuxostat', name: 'Febuxostat', short: 'Febuxostat',
        aliases: ['febuxostat'],
        haloColor: '#38bdf8', accessory: 'crystal',
        use: '2nd-line ลดกรดยูริกใน Gout เมื่อแพ้ Allopurinol หรือ HLA-B*5801 บวก (ไม่ต้องปรับใน CKD ปานกลาง)',
        pearls: 'ไม่เป็นโครงสร้าง Purine จึงไม่แพ้ข้ามจาก Allopurinol แต่มีคำเตือนเรื่องความเสี่ยงเสียชีวิตจากโรคหัวใจ (CV death)',
        emblems: [
          { type: 'heart', title: 'CV Mortality Warning', desc: 'ระวังในผู้ป่วยโรคหัวใจขาดเลือด (IHD/HF)' },
          { type: 'liver', title: '↑LFT / Gout Flare', desc: 'เอนไซม์ตับขึ้นและกระตุ้นเก๊าท์กำเริบช่วงแรก (ให้คู่ Colchicine)' }
        ],
        doctorCards: ['msk-gout', 'cv-acs']
      }
    ],
    'msk-uricosuric': [
      {
        id: 'probenecid', name: 'Probenecid', short: 'Probenecid',
        aliases: ['probenecid'],
        haloColor: '#f59e0b', accessory: 'flask',
        use: 'ลดยูริกใน Gout แบบ Underexcretor (ไตต้องดี CrCl >50 และไม่มีนิ่วไต) + ยืดฤทธิ์ Penicillin/Cidofovir',
        pearls: 'ห้ามใช้ในคนมีนิ่วไตหรือไตเสื่อม! ดื่มน้ำเยอะ ๆ เพื่อป้องกันนิ่วยูริกตกผลึก',
        emblems: [
          { type: 'kidney', title: 'Uric Acid Kidney Stones', desc: 'ขับยูริกออกทางปัสสาวะมาก เสี่ยงนิ่วไต ต้องดื่มน้ำมาก ๆ' }
        ],
        doctorCards: ['msk-gout']
      },
      {
        id: 'benzbromarone', name: 'Benzbromarone', short: 'Benzbromarone',
        aliases: ['benzbromarone'],
        haloColor: '#ef4444', accessory: 'flame',
        use: 'ขับกรดยูริกแรงใน Gout ที่ดื้อยาหรือไตเสื่อมเล็กน้อย',
        pearls: 'ขับยูริกแรงกว่า Probenecid แต่มีรายงานพิษตับเฉียบพลันรุนแรง (ต้องตรวจ LFT สม่ำเสมอ!)',
        emblems: [
          { type: 'liver', title: 'Severe Hepatotoxicity', desc: 'ติดตามเอนไซม์ตับอย่างใกล้ชิดและห้ามใช้ในโรคตับ' },
          { type: 'kidney', title: 'Uric Acid Nephrolithiasis', desc: 'เสี่ยงนิ่วกรดยูริก' }
        ],
        doctorCards: ['msk-gout']
      }
    ],
    'msk-bisphos': [
      {
        id: 'alendronate', name: 'Alendronate / Risedronate (PO)', short: 'Alendronate PO',
        aliases: ['alendronate', 'risedronate'],
        haloColor: '#38bdf8', accessory: 'shield',
        use: '1st-line Osteoporosis (กระดูกพรุน) กินสัปดาห์ละ 1 ครั้ง',
        pearls: 'กฎเหล็กออกสอบ: กินตอนเช้าท้องว่างกับน้ำเปล่าเต็มแก้ว แล้วนั่ง/ยืนตัวตรง ≥30 นาที! (กันหลอดอาหารเป็นแผล!)',
        emblems: [
          { type: 'gut', title: 'Pill Esophagitis (หลอดอาหารอักเสบ)', desc: 'ห้ามนอนหลังกินยา 30 นาทีและห้ามกินพร้อมแคลเซียม/อาหาร' },
          { type: 'tooth', title: 'ONJ & Atypical Femur Fx', desc: 'กระดูกขากรรไกรตาย (ถอนฟันก่อนเริ่มยา) และกระดูกต้นขาหักผิดตำแหน่งเมื่อใช้นาน >5 ปี' }
        ],
        doctorCards: ['msk-osteo']
      },
      {
        id: 'zoledronic', name: 'Zoledronic Acid (IV)', short: 'Zoledronic IV',
        aliases: ['zoledronic', 'zoledronate'],
        haloColor: '#a855f7', accessory: 'crystal',
        use: 'Osteoporosis (ฉีด IV ปีละครั้ง!), Hypercalcemia of Malignancy, Paget Disease of Bone',
        pearls: 'แก้ปัญหาคนกินยาไม่ได้/GERD รุนแรง · ระวังไข้ปวดเมื่อยคล้ายหวัดหลังฉีด + ห้ามถ้า CrCl <35 + เช็ก Ca²⁺/Vit D ก่อนฉีด!',
        emblems: [
          { type: 'thermo', title: 'Acute-Phase Flu-like Fever', desc: 'ไข้ ปวดเมื่อย 1–3 วันหลังหยดครั้งแรก' },
          { type: 'kidney', title: 'Nephrotoxicity / Hypocalcemia', desc: 'ห้ามถ้า CrCl <35 และต้องเติมแคลเซียม/วิตามินดีก่อนฉีด' }
        ],
        doctorCards: ['msk-osteo', 'msk-rickets']
      }
    ],
    'msk-ssz-lef': [
      {
        id: 'sulfasalazine', name: 'Sulfasalazine (SSZ)', short: 'Sulfasalazine',
        aliases: ['sulfasalazine', 'ssz'],
        haloColor: '#f59e0b', accessory: 'leaf',
        use: 'RA, Peripheral SpA/AS, Ulcerative Colitis — ปลอดภัยในหญิงตั้งครรภ์! (ต้องเสริม Folic acid)',
        pearls: 'ตัวเลือก DMARD ที่ปลอดภัยในคนท้อง! · ทำปัสสาวะ/คอนแทคเลนส์สีส้ม และลดจำนวนอสุจิชั่วคราวในผู้ชาย',
        emblems: [
          { type: 'orangedrop', title: 'Orange Urine & Oligospermia', desc: 'ปัสสาวะสีส้มเหลืองและอสุจิลดชั่วคราว (หยุดแล้วหาย)' },
          { type: 'allergy', title: 'Sulfa Allergy / Hemolysis (G6PD)', desc: 'แพ้ยาซัลฟาและเม็ดเลือดแดงแตกใน G6PD' }
        ],
        doctorCards: ['msk-ra', 'msk-as', 'gi-ibd']
      },
      {
        id: 'leflunomide', name: 'Leflunomide (LEF)', short: 'Leflunomide',
        aliases: ['leflunomide', 'lef'],
        haloColor: '#ef4444', accessory: 'flame',
        use: 'Rheumatoid Arthritis (RA) & Psoriatic Arthritis (แทน MTX เมื่อทน MTX ไม่ได้)',
        pearls: 'ห้ามตั้งครรภ์เด็ดขาด (Teratogenic รุนแรงและค้างในตัวนานถึง 2 ปี! ต้องล้างยาด้วย Cholestyramine ก่อนท้อง!)',
        emblems: [
          { type: 'preg', title: 'Severe Teratogen (ค้าง 2 ปี!)', desc: 'ต้องล้างยาด้วย Cholestyramine จนระดับยาเป็นศูนย์ก่อนตั้งครรภ์!' },
          { type: 'liver', title: 'Hepatotoxicity / Diarrhea / HTN', desc: 'พิษตับ ท้องเสีย ผมร่วง ความดันขึ้น' }
        ],
        doctorCards: ['msk-ra', 'msk-psa']
      }
    ],
    'msk-relax': [
      {
        id: 'orphenadrine', name: 'Orphenadrine', short: 'Orphenadrine',
        aliases: ['orphenadrine'],
        haloColor: '#f59e0b', accessory: 'orb',
        use: 'ปวดกล้ามเนื้อหลัง/คอเคล็ดเฉียบพลัน (Acute muscle spasm)',
        pearls: 'มีฤทธิ์ Anticholinergic เด่น → ง่วง ปากแห้ง ตาพร่า ฉี่คั่ง เลี่ยงในผู้สูงอายุ!',
        emblems: [
          { type: 'drymouth', title: 'Anticholinergic & Sedation', desc: 'ปากแห้ง ง่วง ตาพร่า ฉี่ไม่ออกใน BPH' }
        ],
        doctorCards: ['msk-hnp']
      },
      {
        id: 'tolperisone', name: 'Tolperisone', short: 'Tolperisone',
        aliases: ['tolperisone'],
        haloColor: '#10b981', accessory: 'wings',
        use: 'ปวดตึงกล้ามเนื้อหลัง/บ่า (นิยมมากในไทยเพราะไม่ง่วง!)',
        pearls: 'จุดเด่น: ไม่กด CNS จึงไม่ง่วง เหมาะสำหรับคนทำงาน/ขับรถ',
        emblems: [
          { type: 'allergy', title: 'Rare Hypersensitivity', desc: 'ผื่นแพ้ยาหรือมึนงงเล็กน้อย' }
        ],
        doctorCards: ['msk-hnp']
      },
      {
        id: 'baclofen', name: 'Baclofen (GABA-B Agonist)', short: 'Baclofen',
        aliases: ['baclofen'],
        haloColor: '#818cf8', accessory: 'shield',
        use: 'กล้ามเนื้อเกร็ง (Spasticity) จากโรคไขสันหลัง/สมอง/MS, ปวดเส้นประสาทใบหน้า',
        pearls: 'ห้ามหยุดกะทันหันเด็ดขาด! เสี่ยง Baclofen Withdrawal (ชัก ไข้สูง เพ้อคลั่งถึงชีวิต!)',
        emblems: [
          { type: 'lightning', title: 'Severe Withdrawal Seizure!', desc: 'ห้ามหยุดทันที ต้องค่อย ๆ ลดโดส!' },
          { type: 'sedation', title: 'Sedation / Weakness', desc: 'ง่วงซึมและกล้ามเนื้ออ่อนแรง' }
        ],
        doctorCards: ['neuro-cord']
      },
      {
        id: 'tizanidine', name: 'Tizanidine (α2-Agonist)', short: 'Tizanidine',
        aliases: ['tizanidine'],
        haloColor: '#ec4899', accessory: 'bolt',
        use: 'กล้ามเนื้อเกร็ง Spasticity และปวดหลังตึงรุนแรง',
        pearls: 'ห้ามใช้คู่ Ciprofloxacin / Fluvoxamine (CYP1A2 inh) → ความดันตกวูบและง่วงสลบ!',
        emblems: [
          { type: 'heart', title: 'Hypotension / Bradycardia', desc: 'ความดันตกหน้ามืด (ฤทธิ์ α2 คล้าย Clonidine)' },
          { type: 'liver', title: 'Hepatotoxicity + CYP1A2', desc: 'เอนไซม์ตับขึ้นและห้ามคู่ Cipro!' }
        ],
        doctorCards: ['msk-hnp']
      }
    ],
    'msk-cni': [
      {
        id: 'tacrolimus', name: 'Tacrolimus (FK506)', short: 'Tacrolimus',
        aliases: ['tacrolimus', 'fk506'],
        haloColor: '#38bdf8', accessory: 'crown',
        use: '1st-line ป้องกันสลัดอวัยวะปลูกถ่าย (ไต/ตับ), Lupus Nephritis',
        pearls: 'แรงกว่า Cyclosporine และไม่ค่อยเหงือกบวม/ขนดก · แต่ทำเบาหวาน (NODAT) + มือสั่น + พิษไต/K⁺ สูง!',
        emblems: [
          { type: 'kidney', title: 'Nephrotoxicity + ↑K⁺ + ↓Mg²⁺', desc: 'หดหลอดเลือดขาเข้าไต เจาะระดับยา Trough สม่ำเสมอ' },
          { type: 'tremor', title: 'Neurotoxicity & Diabetes (NODAT)', desc: 'มือสั่น ปวดหัว และน้ำตาลสูงเป็นเบาหวานหลังปลูกถ่าย!' }
        ],
        doctorCards: ['msk-sle', 'ren-aki']
      },
      {
        id: 'cyclosporine', name: 'Cyclosporine (CsA)', short: 'Cyclosporine',
        aliases: ['cyclosporine', 'ciclosporin'],
        haloColor: '#f59e0b', accessory: 'ring',
        use: 'ปลูกถ่ายอวัยวะ, Severe Psoriasis, Nephrotic Syndrome (MCD/FSGS), Aplastic Anemia',
        pearls: 'เอกลักษณ์ออกสอบ: เหงือกบวม (Gingival hyperplasia) + ขนดก (Hirsutism) + ความดันสูง + พิษไต/ยูริกสูง!',
        emblems: [
          { type: 'tooth', title: 'Gingival Hyperplasia & Hirsutism!', desc: 'เหงือกบวมหนาและขนขึ้นดกทั่วตัว (จุดแยกจาก Tacrolimus!)' },
          { type: 'kidney', title: 'Nephrotoxicity / HTN / Gout', desc: 'พิษไต ความดันสูง และกรดยูริกขึ้น' }
        ],
        doctorCards: ['ren-nephrotic', 'cv-htn', 'msk-gout']
      }
    ],
    'msk-mmf-aza': [
      {
        id: 'mmf', name: 'Mycophenolate Mofetil (MMF)', short: 'MMF',
        aliases: ['mycophenolate', 'mmf'],
        haloColor: '#38bdf8', accessory: 'shield',
        use: '1st-line Lupus Nephritis (Class III/IV/V), ป้องกันสลัดอวัยวะปลูกถ่าย, ILD ในหนังแข็ง',
        pearls: 'ไม่เป็นพิษต่อไต! แต่ท้องเสียเด่น + กดไขกระดูก + ห้ามตั้งครรภ์ (แท้งและพิการหู/ปากแหว่ง — เปลี่ยนเป็น AZA ก่อนท้อง!)',
        emblems: [
          { type: 'gut', title: 'Diarrhea / GI Distress', desc: 'ท้องเสีย ปวดท้องพบบ่อยมาก' },
          { type: 'preg', title: 'Teratogenic (ห้ามตั้งครรภ์!)', desc: 'ต้องเปลี่ยนเป็น Azathioprine หากวางแผนมีบุตร' }
        ],
        doctorCards: ['msk-sle', 'msk-ssc']
      },
      {
        id: 'azathioprine', name: 'Azathioprine (AZA)', short: 'Azathioprine',
        aliases: ['azathioprine', 'aza', '6-mercaptopurine'],
        haloColor: '#f43f5e', accessory: 'blade',
        use: 'SLE ในหญิงตั้งครรภ์ (ปลอดภัยกว่า MMF!), IBD, Autoimmune Hepatitis, Dermatomyositis, MG',
        pearls: 'จุดออกสอบ: ห้ามใช้คู่ Allopurinol เด็ดขาด! (Allopurinol บล็อก XO ทำ AZA คั่งจนกดไขกระดูกตาย!) + ตรวจ TPMT',
        emblems: [
          { type: 'marrow', title: 'Myelosuppression (ห้ามคู่ Allopurinol!)', desc: 'เม็ดเลือดขาวตกหนักถ้าพร่อง TPMT หรือกินคู่ Allopurinol!' },
          { type: 'gut', title: 'Pancreatitis / Hepatotoxicity', desc: 'ตับอ่อนอักเสบและเอนไซม์ตับขึ้นได้' }
        ],
        doctorCards: ['msk-sle', 'gi-ibd', 'msk-dmpm', 'neuro-mg']
      }
    ],
    'msk-biologics': [
      {
        id: 'tnf-i', name: 'TNF-α Inhibitors (Infliximab / Adalimumab / Etanercept)', short: 'TNF-i',
        aliases: ['infliximab', 'adalimumab', 'etanercept', 'tnf'],
        haloColor: '#fb923c', accessory: 'shield',
        use: 'RA, Ankylosing Spondylitis (AS), Psoriatic Arthritis, IBD (Crohn\'s/UC)',
        pearls: 'ต้องคัดกรอง TB (CXR + IGRA/TST) และ HBV ก่อนเริ่มยาทุกครั้ง! เพราะทำให้ Latent TB กำเริบรุนแรง!',
        emblems: [
          { type: 'lungs', title: 'Latent TB Reactivation!', desc: 'คัดกรองวัณโรคก่อนเริ่มยาเสมอ! (TNF-α ใช้คุม Granuloma)' },
          { type: 'heart', title: 'Worsens Heart Failure / Lupus-like', desc: 'ห้ามใน NYHA III-IV HF และอาจเกิดผื่น Drug-induced lupus' }
        ],
        doctorCards: ['msk-ra', 'msk-as', 'msk-psa', 'gi-ibd', 'id-tb']
      },
      {
        id: 'rituximab', name: 'Rituximab (Anti-CD20)', short: 'Rituximab',
        aliases: ['rituximab'],
        haloColor: '#a855f7', accessory: 'crown',
        use: 'ANCA Vasculitis (GPA/MPA), Refractory RA, ITP, B-cell Lymphoma, Membranous Nephropathy',
        pearls: 'ทำลาย B-cell → ต้องคัดกรองไวรัสตับอักเสบบี (HBsAg/Anti-HBc) ก่อนให้เสมอ กัน HBV กำเริบจนตับวาย + เสี่ยง PML!',
        emblems: [
          { type: 'liver', title: 'HBV Reactivation!', desc: 'ต้องตรวจคัดกรองไวรัสตับอักเสบบีก่อนหยดทุกครั้ง!' },
          { type: 'allergy', title: 'Infusion Reaction & Rare PML', desc: 'ไข้หนาวสั่นตอนหยดครั้งแรก (ให้ Pre-med) และเสี่ยง PML (JC virus)' }
        ],
        doctorCards: ['msk-anca', 'msk-ra', 'heme-itp']
      }
    ],
    'heme-iron': [
      {
        id: 'oral-iron', name: 'Oral Iron (Ferrous Sulfate / Fumarate)', short: 'Oral Iron',
        aliases: ['ferrous', 'oral iron'],
        haloColor: '#fb923c', accessory: 'orb',
        use: '1st-line Iron Deficiency Anemia (IDA — เม็ดเลือดแดงเล็ก MCV ต่ำ)',
        pearls: 'กินท้องว่างคู่ Vitamin C ดูดซึมดีสุด (ห้ามพร้อมชา/นม/ยาลดกรด) · อุจจาระสีดำ (แจ้งคนไข้ล่วงหน้า!) + ท้องผูก',
        emblems: [
          { type: 'gut', title: 'Black Stool / Constipation / Nausea', desc: 'อุจจาระดำ ท้องผูก ปวดท้อง (วันเว้นวันช่วยดูดซึมดีและลดปวดท้อง)' }
        ],
        doctorCards: ['heme-ida-thal']
      },
      {
        id: 'iv-iron', name: 'IV Iron (Iron Sucrose / FCM)', short: 'IV Iron',
        aliases: ['iv iron', 'iron sucrose', 'ferric'],
        haloColor: '#ef4444', accessory: 'bolt',
        use: 'IDA ที่ทนยากินไม่ได้, ดูดซึมไม่ได้ (IBD/ตัดกระเพาะ), CKD ที่ฟอกไต, เสียเลือดมากต้องเติมไว',
        pearls: 'เติมธาตุเหล็กเข้าคลังไวกว่ายากินมาก · เฝ้าระวังปฏิกิริยาแพ้ (Anaphylaxis) และภาวะฟอสเฟตต่ำ (ใน FCM)',
        emblems: [
          { type: 'allergy', title: 'Infusion / Anaphylactoid Reaction', desc: 'ผื่น แน่นหน้าอก ความดันตก ต้องสังเกตอาการหลังหยด' }
        ],
        doctorCards: ['heme-ida-thal', 'ren-ckd']
      }
    ],
    'heme-folate-b12': [
      {
        id: 'folic-acid', name: 'Folic Acid (Vitamin B9)', short: 'Folate',
        aliases: ['folic', 'folate'],
        haloColor: '#10b981', accessory: 'leaf',
        use: 'Folate Deficiency Megaloblastic Anemia, หญิงวางแผนตั้งครรภ์ (ป้องกัน Neural Tube Defects), ใช้คู่ MTX/Hemolytic anemia',
        pearls: 'กับดักข้อสอบตลอดกาล: ห้ามให้ Folate เดี่ยวในคนขาด B12! เม็ดเลือดจะดีขึ้นหลอก ๆ แต่เส้นประสาทไขสันหลังจะพังถาวร!',
        emblems: [
          { type: 'nerve', title: 'Masks B12 Deficiency!', desc: 'แก้โลหิตจางได้แต่ไม่แก้เส้นประสาทเสื่อม (Subacute combined degeneration)!' }
        ],
        doctorCards: ['heme-megaloblastic']
      },
      {
        id: 'vit-b12', name: 'Vitamin B12 (Cyanocobalamin)', short: 'Vit B12',
        aliases: ['vitamin b12', 'b12', 'cyanocobalamin', 'cobalamin'],
        haloColor: '#ec4899', accessory: 'star',
        use: 'Vitamin B12 Deficiency / Pernicious Anemia (ขาด Intrinsic factor), มังสวิรัติเคร่งครัด, กิน Metformin/PPI นาน',
        pearls: 'ช่วยซ่อมทั้งเม็ดเลือดแดงและปลอกประสาทไขสันหลัง (แก้อาการชา เดินเซ Vibration sense หาย)!',
        emblems: [
          { type: 'potassium', title: 'Refeeding Hypokalemia (ช่วงเริ่มฉีด)', desc: 'ไขกระดูกสร้างเม็ดเลือดใหม่พุ่งเร็วมากจนดึง K⁺ เข้าเซลล์!' }
        ],
        doctorCards: ['heme-megaloblastic']
      }
    ],
    'heme-epo': [
      {
        id: 'epoetin', name: 'Epoetin Alfa (Short-acting)', short: 'Epoetin',
        aliases: ['epoetin'],
        haloColor: '#ef4444', accessory: 'bolt',
        use: 'Anemia of CKD (ไตวายเรื้อรังขาด EPO), โลหิตจางจากคีโม',
        pearls: 'ฉีด SC/IV 2–3 ครั้ง/สัปดาห์ · ห้ามดัน Hb เกิน 11–12 g/dL (เพิ่มความดัน ลิ่มเลือด และ Stroke!) และต้องเช็กเหล็กให้พอก่อนเสมอ!',
        emblems: [
          { type: 'heart', title: 'Hypertension & Thrombosis', desc: 'เลือดข้นขึ้นทำให้ความดันพุ่งและลิ่มเลือดอุดตัน (คุม Hb 10–11.5)' }
        ],
        doctorCards: ['ren-ckd', 'cv-htn']
      },
      {
        id: 'darbepoetin', name: 'Darbepoetin Alfa (Long-acting)', short: 'Darbepoetin',
        aliases: ['darbepoetin'],
        haloColor: '#a855f7', accessory: 'hourglass',
        use: 'Anemia of CKD (ฉีดห่างขึ้น สัปดาห์ละ 1 ครั้ง หรือทุก 2 สัปดาห์)',
        pearls: 'เติมน้ำตาลเพิ่มครึ่งชีวิตยาวกว่า Epoetin 3 เท่า ฉีดน้อยครั้งกว่า แต่ระวังความดันและลิ่มเลือดเหมือนกัน',
        emblems: [
          { type: 'heart', title: 'HTN / Stroke / DVT Risk', desc: 'ห้ามเร่ง Hb เกินเป้า และระวังในผู้ป่วยมะเร็ง' }
        ],
        doctorCards: ['ren-ckd']
      }
    ],
    'heme-gcsf': [
      {
        id: 'filgrastim', name: 'Filgrastim (G-CSF รายวัน)', short: 'Filgrastim',
        aliases: ['filgrastim'],
        haloColor: '#38bdf8', accessory: 'bolt',
        use: 'ป้องกันและรักษา Febrile Neutropenia หลังคีโม, ระดม Stem cell',
        pearls: 'ฉีด SC ทุกวันจน ANC ฟื้น · ผลข้างเคียงเด่น: ปวดกระดูก (Bone pain จากไขกระดูกขยายตัว แก้ด้วย Paracetamol/Loratadine)',
        emblems: [
          { type: 'marrow', title: 'Bone Pain (ปวดกระดูกเด่น!)', desc: 'ไขกระดูกเร่งสร้างเม็ดเลือดขาวจนปวดกระดูกเชิงกราน/สันหลัง' }
        ],
        doctorCards: ['heme-leukemia-fn']
      },
      {
        id: 'pegfilgrastim', name: 'Pegfilgrastim (Long-acting)', short: 'Pegfilgrastim',
        aliases: ['pegfilgrastim'],
        haloColor: '#2dd4bf', accessory: 'crown',
        use: 'ป้องกัน Febrile Neutropenia (ฉีดครั้งเดียวจบต่อรอบคีโม หลังคีโม ≥24 ชม.)',
        pearls: 'เติม PEG ให้ไตไม่ขับทิ้ง ยาจะสลายไปเองเมื่อ Neutrophil กลับมาสูง! · ระวังปวดกระดูกและม้ามโต (น้อยมาก)',
        emblems: [
          { type: 'marrow', title: 'Bone Pain & Rare Splenic Rupture', desc: 'ปวดกระดูก และแจ้งแพทย์ทันทีหากปวดท้องซ้ายบนรุนแรง' }
        ],
        doctorCards: ['heme-leukemia-fn']
      }
    ],
    'msk-nsaid-nonsel': [
      {
        id: 'msk-ibuprofen', name: 'Ibuprofen', short: 'Ibuprofen',
        aliases: ['ibuprofen'],
        haloColor: '#38bdf8', accessory: 'shield',
        use: 'ปวดข้อ/กล้ามเนื้อทั่วไป, ลดไข้, ปวดประจำเดือน',
        pearls: 'ออกฤทธิ์สั้น · แย่งที่ Aspirin บน COX-1 จึงไม่ควรกินพร้อม ASA ในผู้ป่วยโรคหัวใจ',
        emblems: [
          { type: 'gut', title: 'GI Ulcer', desc: 'ระคายเคืองกระเพาะ กินหลังอาหารทันที' },
          { type: 'kidney', title: 'AKI Risk', desc: 'หดหลอดเลือดไตในคนขาดน้ำ/CKD' }
        ],
        doctorCards: ['msk-oa', 'gi-ugib']
      },
      {
        id: 'msk-naproxen', name: 'Naproxen', short: 'Naproxen',
        aliases: ['naproxen'],
        haloColor: '#10b981', accessory: 'crown',
        use: 'Acute Gout, Ankylosing Spondylitis, OA/RA',
        pearls: 'ปลอดภัยต่อหลอดเลือดหัวใจ (CV risk ต่ำสุด) ในบรรดา NSAIDs!',
        emblems: [
          { type: 'gut', title: 'GI Bleeding', desc: 'ให้คู่ PPI ในผู้สูงอายุหรือมีประวัติแผลกระเพาะ' }
        ],
        doctorCards: ['msk-gout', 'msk-as', 'msk-oa']
      },
      {
        id: 'msk-diclofenac', name: 'Diclofenac', short: 'Diclofenac',
        aliases: ['diclofenac'],
        haloColor: '#f97316', accessory: 'flame',
        use: 'OA, RA, ปวดข้อเฉียบพลัน, Renal colic',
        pearls: 'ลดปวดข้อได้ดีมาก แต่มีความเสี่ยงโรคหัวใจ (CV risk) และเอนไซม์ตับขึ้นสูงกว่า Naproxen/Ibuprofen!',
        emblems: [
          { type: 'heart', title: 'Higher CV Risk (MI/Stroke)', desc: 'เลี่ยงในผู้ป่วยโรคหัวใจขาดเลือด' },
          { type: 'liver', title: '↑Transaminases + GI Ulcer', desc: 'ตรวจตับหากใช้นานและระวังกัดกระเพาะ' }
        ],
        doctorCards: ['msk-oa', 'msk-ra']
      },
      {
        id: 'msk-mefenamic', name: 'Mefenamic Acid', short: 'Mefenamic',
        aliases: ['mefenamic', 'ponstan'],
        haloColor: '#f472b6', accessory: 'ribbon',
        use: 'Primary Dysmenorrhea (ปวดประจำเดือน) & Menorrhagia (ประจำเดือนมามาก)',
        pearls: 'ยับยั้งทั้งการสร้างและตัวรับ Prostaglandin ที่มดลูก · ใช้ระยะสั้นไม่เกิน 7 วัน',
        emblems: [
          { type: 'gut', title: 'GI Upset / Diarrhea', desc: 'ปวดท้อง ท้องเสีย กินหลังอาหารทันที' }
        ]
      }
    ],
    'msk-nsaid-potent': [
      {
        id: 'msk-ketorolac', name: 'Ketorolac (IV / IM)', short: 'Ketorolac',
        aliases: ['ketorolac'],
        haloColor: '#ef4444', accessory: 'blade',
        use: 'ปวดรุนแรงเฉียบพลัน (หลังผ่าตัด, นิ่วไต, ปวดหลังเฉียบพลัน)',
        pearls: 'ห้ามใช้เกิน 5 วันเด็ดขาด! พิษต่อกระเพาะและไตสูงมาก',
        emblems: [
          { type: 'gut', title: 'High GI Bleed (≤5 วันเท่านั้น!)', desc: 'เสี่ยงเลือดออกทางเดินอาหารสูงสุดในกลุ่ม' },
          { type: 'kidney', title: 'Acute Kidney Injury', desc: 'ห้ามใช้ในไตเสื่อมหรือขาดน้ำ' }
        ],
        doctorCards: ['gi-ugib', 'ren-aki']
      },
      {
        id: 'msk-indomethacin', name: 'Indomethacin', short: 'Indomethacin',
        aliases: ['indomethacin'],
        haloColor: '#a855f7', accessory: 'orb',
        use: 'Acute Gout / Pseudogout, Ankylosing Spondylitis, ปิด PDA ในทารกคลอดก่อนกำหนด',
        pearls: 'ต้านอักเสบข้อผลึกแรงมาก แต่ผลข้างเคียงทางสมอง (ปวดหัว มึนงง สับสนในคนแก่) และกัดกระเพาะแรง!',
        emblems: [
          { type: 'neuropsych', title: 'Frontal Headache / Confusion', desc: 'ปวดหัว มึนงง สับสน เลี่ยงในผู้สูงอายุ!' },
          { type: 'gut', title: 'Severe GI Ulcer', desc: 'กัดกระเพาะแรง ต้องกินหลังอาหาร/คู่ PPI' }
        ],
        doctorCards: ['msk-gout', 'msk-cppd']
      }
    ],
    'msk-cox2': [
      {
        id: 'msk-celecoxib', name: 'Celecoxib', short: 'Celecoxib',
        aliases: ['celecoxib'],
        haloColor: '#38bdf8', accessory: 'shield',
        use: 'OA, RA, AS ในผู้ป่วยที่เสี่ยงเลือดออกทางเดินอาหาร',
        pearls: 'ไม่กดเกล็ดเลือดและเซฟกระเพาะ · ระวังแพ้ Sulfa และความเสี่ยงหัวใจ (น้อยกว่า Etoricoxib)',
        emblems: [
          { type: 'heart', title: 'CV Thrombosis Risk', desc: 'เลี่ยงหลังผ่าตัด CABG หรือ MI ใหม่ ๆ' },
          { type: 'allergy', title: 'Sulfa Cross-Allergy', desc: 'ซักประวัติแพ้ยาซัลฟา' }
        ],
        doctorCards: ['msk-oa', 'msk-as']
      },
      {
        id: 'msk-etoricoxib', name: 'Etoricoxib', short: 'Etoricoxib',
        aliases: ['etoricoxib', 'arcoxia'],
        haloColor: '#ef4444', accessory: 'bolt',
        use: 'Acute Gout (120 mg), Ankylosing Spondylitis, OA (กินวันละครั้ง)',
        pearls: 'จำเพาะ COX-2 สูงมาก แก้ปวดเก๊าท์ได้ไว · แต่ดันความดันโลหิตขึ้นและเพิ่มความเสี่ยงหัวใจเด่น!',
        emblems: [
          { type: 'heart', title: 'Hypertension & CV Risk', desc: 'ห้ามในความดันสูงคุมไม่ได้ (>140/90) และโรคหัวใจขาดเลือด!' }
        ],
        doctorCards: ['msk-gout', 'msk-as', 'cv-htn']
      },
      {
        id: 'msk-meloxicam', name: 'Meloxicam (Preferential COX-2)', short: 'Meloxicam',
        aliases: ['meloxicam'],
        haloColor: '#10b981', accessory: 'leaf',
        use: 'Osteoarthritis & Rheumatoid Arthritis ระยะยาว (วันละครั้ง ราคาย่อมเยา)',
        pearls: 'โดสต่ำ (7.5 mg) ค่อนข้างจำเพาะ COX-2 แต่โดสสูง (15 mg) จะเริ่มยับยั้ง COX-1 และกัดกระเพาะได้',
        emblems: [
          { type: 'gut', title: 'Mild GI Risk (เพิ่มขึ้นที่ 15 mg)', desc: 'เซฟกว่า Non-selective แต่ยังต้องระวังในผู้สูงอายุ' }
        ],
        doctorCards: ['msk-oa', 'msk-ra']
      }
    ],
    'msk-topical': [
      {
        id: 'top-diclofenac', name: 'Topical Diclofenac Gel', short: 'Diclofenac Gel',
        aliases: ['diclofenac gel'],
        haloColor: '#10b981', accessory: 'leaf',
        use: '1st-line Osteoarthritis ข้อเข่า/ข้อมือ (โดยเฉพาะผู้สูงอายุ ≥75 ปี หรือคนมีโรคไต/กระเพาะ!)',
        pearls: 'ดูดซึมเข้ากระแสเลือด <10% → ปลอดภัยต่อกระเพาะ ไต และหัวใจมากกว่ายากินหลายเท่า!',
        emblems: [
          { type: 'skin', title: 'Local Skin Dryness / Erythema', desc: 'ผิวแห้งหรือแดงเล็กน้อยตรงที่ทา' }
        ],
        doctorCards: ['msk-oa']
      },
      {
        id: 'top-piroxicam', name: 'Topical Piroxicam Gel', short: 'Piroxicam Gel',
        aliases: ['piroxicam gel', 'piroxicam'],
        haloColor: '#f59e0b', accessory: 'sun',
        use: 'ปวดเมื่อยกล้ามเนื้อ ข้อแพลง เอ็นอักเสบเฉพาะจุด',
        pearls: 'ทาเฉพาะที่ลดปวดตื้น ๆ · ระวังผื่นแพ้แสงแดด (Photodermatitis) บริเวณที่ทา',
        emblems: [
          { type: 'sun', title: 'Contact Photodermatitis', desc: 'ผื่นคันเมื่อโดนแดดตรงบริเวณที่ทายา' }
        ],
        doctorCards: ['msk-oa']
      }
    ],
    'msk-neuropathic': [
      {
        id: 'gabapentinoids', name: 'Gabapentin / Pregabalin', short: 'Gaba/Prega',
        aliases: ['gabapentin', 'pregabalin'],
        haloColor: '#38bdf8', accessory: 'shield',
        mechBrief: 'จับ α2δ subunit ของช่อง Ca²⁺ ที่ปลายประสาท → ลดการหลั่งสารสื่อความเจ็บปวด (ไม่ได้จับตัวรับ GABA!)',
        use: '1st-line ปวดปลายประสาทเบาหวาน, ปวดหลังงูสวัด (PHN), ปวดร้าวลงขาจากหมอนรองกระดูก, เสริมกันชัก',
        pearls: 'ขับทางไต 100% ต้องปรับโดสในไตเสื่อม! · ง่วง มึนงง เดินเซ และขาบวม (Peripheral edema)',
        emblems: [
          { type: 'sedation', title: 'Dizziness / Sedation / Edema', desc: 'ง่วง มึน เดินเซ และขาบวม (เริ่มโดสต่ำก่อนนอน)' },
          { type: 'kidney', title: '100% Renal Excretion', desc: 'ต้องลดโดสใน CKD ไม่งั้นซึมและกระตุก' }
        ],
        doctorCards: ['msk-hnp', 'diabetes-dka']
      },
      {
        id: 'amitriptyline', name: 'Amitriptyline (TCA)', short: 'Amitriptyline',
        aliases: ['amitriptyline', 'nortriptyline', 'tca'],
        haloColor: '#ef4444', accessory: 'flame',
        mechBrief: 'ยับยั้งการเก็บกลับ NE/5-HT ในทางเดินกดปวดขาลงของไขสันหลัง (พร้อมบล็อก H1, M1, α1)',
        use: 'ปวดปลายประสาท, ป้องกันไมเกรน, Tension headache, IBS ปวดท้องเรื้อรัง',
        pearls: 'ห้ามใช้ในผู้สูงอายุ (Beers) เพราะ Anticholinergic แรง! และหากกินเกินขนาด → QRS กว้าง/ชัก (แก้ด้วย NaHCO₃!)',
        emblems: [
          { type: 'drymouth', title: 'Strong Anticholinergic + ง่วง', desc: 'ปากแห้ง ท้องผูก ฉี่คั่ง ตาพร่า สับสนในคนแก่' },
          { type: 'heart', title: 'QRS Widening / Arrhythmia (Overdose)', desc: 'บล็อกช่อง Na⁺ หัวใจ — พิษ TCA แก้ด้วย Sodium Bicarbonate!' }
        ],
        doctorCards: ['msk-hnp', 'ren-electrolyte']
      }
    ],
    'gi-ppi': [
      {
        id: 'omeprazole', name: 'Omeprazole', short: 'Omeprazole',
        aliases: ['omeprazole'],
        haloColor: '#38bdf8', accessory: 'shield',
        use: '1st-line GERD, Peptic Ulcer, H. pylori, ป้องกันแผลจาก NSAIDs, Acute UGIB (IV)',
        pearls: 'กินก่อนอาหาร 30–60 นาที · ยับยั้ง CYP2C19 → ห้ามใช้คู่ Clopidogrel (จะปลุกฤทธิ์ Clopidogrel ไม่ได้ เสี่ยง Stent ตัน!)',
        emblems: [
          { type: 'cyp', title: 'CYP2C19 Inhibitor (ห้ามคู่ Clopidogrel!)', desc: 'ลดการเปลี่ยน Clopidogrel เป็นตัวออกฤทธิ์ ให้เปลี่ยนไปใช้ Pantoprazole!' },
          { type: 'marrow', title: 'Long-term: ↓Mg²⁺ · ↓B12 · Fracture · C. diff', desc: 'ใช้นานเสี่ยงกระดูกหัก แมกนีเซียมต่ำ ขาด B12 และท้องเสีย C. diff' }
        ],
        doctorCards: ['gi-ugib', 'cv-acs']
      },
      {
        id: 'esomeprazole', name: 'Esomeprazole', short: 'Esomeprazole',
        aliases: ['esomeprazole'],
        haloColor: '#a855f7', accessory: 'crystal',
        use: 'Severe Erosive Esophagitis, Acute UGIB (IV), H. pylori',
        pearls: 'S-isomer ของ Omeprazole ถูกทำลายช้ากว่าจึงคุมกรดได้ยาวนานกว่า · ยังยับยั้ง CYP2C19 จึงเลี่ยงคู่ Clopidogrel',
        emblems: [
          { type: 'cyp', title: 'CYP2C19 Inhibitor', desc: 'เลี่ยงใช้ร่วม Clopidogrel เช่นเดียวกับ Omeprazole' },
          { type: 'gut', title: '↓Mg²⁺ / C. diff (ใช้นาน)', desc: 'ลดกรดนานเสี่ยงเชื้อในลำไส้และกระดูกบาง' }
        ],
        doctorCards: ['gi-ugib']
      },
      {
        id: 'pantoprazole', name: 'Pantoprazole', short: 'Pantoprazole',
        aliases: ['pantoprazole'],
        haloColor: '#10b981', accessory: 'crown',
        use: 'DOC PPI ในผู้ป่วยที่กิน Clopidogrel (หลังทำบอลลูนหัวใจ/Stroke!) + Acute UGIB (IV)',
        pearls: 'จุดออกสอบ: รบกวน CYP2C19 น้อยที่สุดในกลุ่ม PPI จึงปลอดภัยที่สุดเมื่อใช้คู่ Clopidogrel!',
        emblems: [
          { type: 'shield', title: 'Safe with Clopidogrel!', desc: 'ไม่ขวางการปลุกฤทธิ์ Clopidogrel — ตัวเลือกอันดับ 1 ในคนไข้หัวใจ' },
          { type: 'kidney', title: 'Rare AIN / ↓Mg²⁺ (ใช้นาน)', desc: 'ไตอักเสบ AIN และแมกนีเซียมต่ำเมื่อใช้หลายปี' }
        ],
        doctorCards: ['gi-ugib', 'cv-acs']
      },
      {
        id: 'lansoprazole', name: 'Lansoprazole', short: 'Lansoprazole',
        aliases: ['lansoprazole'],
        haloColor: '#f59e0b', accessory: 'leaf',
        use: 'GERD, PUD, H. pylori (มีแบบเม็ดละลายในปากสำหรับเด็ก/ผู้กลืนลำบาก)',
        pearls: 'ตีกับ CYP2C19 น้อยกว่า Omeprazole · อาการท้องเสียพบบ่อยกว่า PPI ตัวอื่นเล็กน้อย',
        emblems: [
          { type: 'gut', title: 'Microscopic Colitis / Diarrhea', desc: 'ถ่ายเหลวเป็นน้ำได้ในบางราย' }
        ],
        doctorCards: ['gi-ugib']
      }
    ],
    'gi-h2': [
      {
        id: 'famotidine', name: 'Famotidine', short: 'Famotidine',
        aliases: ['famotidine'],
        haloColor: '#38bdf8', accessory: 'shield',
        use: 'GERD เบา, แสบอกกลางคืน, Stress ulcer prophylaxis, เสริมแก้แพ้/ลมพิษ',
        pearls: 'ปลอดภัยที่สุดในกลุ่ม H2B — ไม่ยับยั้ง CYP450 และไม่ทำให้นมโต! (ปรับโดสใน CKD)',
        emblems: [
          { type: 'kidney', title: 'Adjust in CKD', desc: 'คนแก่ไตเสื่อมอาจซึมสับสนถ้าไม่ลดโดส' }
        ],
        doctorCards: ['gi-ugib']
      },
      {
        id: 'cimetidine', name: 'Cimetidine', short: 'Cimetidine',
        aliases: ['cimetidine'],
        haloColor: '#f43f5e', accessory: 'flame',
        use: 'ลดกรดในกระเพาะ (ปัจจุบันใช้น้อยมาก เพราะผลข้างเคียงและตีกับยาเยอะ แต่ออกสอบบ่อย!)',
        pearls: 'จุดออกสอบ 3 เด้ง: ยับยั้ง CYP450 แรง (ตัว C ใน SICKFACES.COM) + ต้านแอนโดรเจน (นมโต Gynecomastia!) + เพิ่ม Cr หลอก!',
        emblems: [
          { type: 'cyp', title: 'Potent CYP450 Inhibitor!', desc: 'ดันระดับ Warfarin/Phenytoin/Theophylline พุ่งเป็นพิษ!' },
          { type: 'preg', title: 'Anti-androgen (Gynecomastia!)', desc: 'ผู้ชายหน้าอกโต ลดความต้องการทางเพศ และ Prolactin ขึ้น' }
        ],
        doctorCards: ['gi-ugib']
      }
    ],
    'gi-antacid': [
      {
        id: 'al-oh', name: 'Aluminum Hydroxide (Al(OH)₃)', short: 'Al(OH)₃',
        aliases: ['aluminum hydroxide', 'alumina'],
        haloColor: '#f59e0b', accessory: 'shield',
        use: 'ลดกรดบรรเทาแสบท้อง + จับฟอสเฟตในผู้ป่วยไตเสื่อม',
        pearls: 'จำง่าย: "Alu-Minimum" = ท้องผูก (Constipation) + ฟอสเฟตต่ำ! และขัดขวางดูดซึม FQ/Tetracycline',
        emblems: [
          { type: 'gut', title: 'Constipation (ท้องผูก)', desc: 'ทำให้ท้องผูก (จึงมักผสมคู่ Mg(OH)₂ ให้สมดุล)' },
          { type: 'nomilk', title: 'Hypophosphatemia & Chelation', desc: 'จับฟอสเฟตและยาปฏิชีวนะในลำไส้' }
        ]
      },
      {
        id: 'mg-oh', name: 'Magnesium Hydroxide (Mg(OH)₂)', short: 'Mg(OH)₂',
        aliases: ['magnesium hydroxide', 'milk of magnesia', 'mom'],
        haloColor: '#38bdf8', accessory: 'flask',
        use: 'ลดกรดเร็ว + ยาระบาย Osmotic (Milk of Magnesia)',
        pearls: 'จำง่าย: "Mg = Must Go" = ท้องเสีย! · ห้ามใช้ในไตวายเรื้อรัง (CKD) เพราะ Mg²⁺ คั่งจนหัวใจหยุดเต้น/กดหายใจ!',
        emblems: [
          { type: 'gut', title: 'Osmotic Diarrhea (ท้องเสีย)', desc: 'ดึงน้ำเข้าลำไส้ทำให้ถ่ายเหลว' },
          { type: 'kidney', title: 'Hypermagnesemia in CKD!', desc: 'ห้ามใช้ในไตเสื่อม เพราะ Mg²⁺ คั่งจนรีเฟล็กซ์หายและหัวใจช้า!' }
        ],
        doctorCards: ['ren-ckd', 'ren-electrolyte']
      },
      {
        id: 'ca-co3', name: 'Calcium Carbonate (CaCO₃)', short: 'CaCO₃',
        aliases: ['calcium carbonate'],
        haloColor: '#e2e8f0', accessory: 'crystal',
        use: 'ลดกรด, เสริมแคลเซียม (Osteoporosis), จับฟอสเฟตใน CKD',
        pearls: 'กินมากเกินเสี่ยง Milk-Alkali Syndrome (แคลเซียมสูง + เลือดเป็นด่าง + ไตวาย) + ท้องผูก/เรอ!',
        emblems: [
          { type: 'kidney', title: 'Milk-Alkali Syndrome / Stones', desc: 'Ca²⁺ สูง เลือดเป็นด่าง และนิ่วไตหากกินมากเกินไป' },
          { type: 'gut', title: 'Rebound Acid & Constipation', desc: 'กระตุ้น Gastrin ให้หลั่งกรดย้อนกลับและท้องผูก' }
        ],
        doctorCards: ['msk-osteo', 'ren-ckd']
      }
    ],
    'gi-mucosal': [
      {
        id: 'sucralfate', name: 'Sucralfate', short: 'Sucralfate',
        aliases: ['sucralfate'],
        haloColor: '#2dd4bf', accessory: 'shield',
        use: 'เคลือบแผลกระเพาะ/ลำไส้เล็ก, ป้องกันแผลเครียดใน ICU (ไม่เพิ่มความเสี่ยง VAP เท่า PPI)',
        pearls: 'ต้องอาศัยกรดในการแตกตัวเป็นเจล → ห้ามกินพร้อม PPI/Antacid และต้องแยกจากยาอื่น 2 ชม.!',
        emblems: [
          { type: 'nomilk', title: 'Binds Other Drugs (แยก 2 ชม.)', desc: 'เคลือบขวางการดูดซึมยาอื่น ต้องกินท้องว่างแยกเวลา' },
          { type: 'gut', title: 'Constipation (มี Aluminum)', desc: 'ท้องผูกและระวังอะลูมิเนียมสะสมในไตวาย' }
        ],
        doctorCards: ['gi-ugib']
      },
      {
        id: 'bismuth', name: 'Bismuth Subsalicylate', short: 'Bismuth',
        aliases: ['bismuth'],
        haloColor: '#a855f7', accessory: 'flask',
        use: 'H. pylori Quadruple Therapy, Traveler\'s Diarrhea, เคลือบแผลกระเพาะ',
        pearls: 'ทำลิ้นดำและอุจจาระสีดำ (แยกจาก Melena เลือดออก!) · มี Salicylate ห้ามในเด็กเป็นหวัด/อีสุกอีใส (Reye syndrome)!',
        emblems: [
          { type: 'gut', title: 'Black Tongue & Black Stool!', desc: 'ลิ้นดำอุจจาระดำไม่อันตราย แต่ต้องแยกจาก UGIB (Melena)' },
          { type: 'allergy', title: 'Reye Syndrome (เด็กไวรัส)', desc: 'มีส่วนประกอบ Salicylate ห้ามในเด็กติดเชื้อไวรัส' }
        ],
        doctorCards: ['gi-ugib']
      }
    ],
    'gi-ondansetron': [
      {
        id: 'ondansetron', name: 'Ondansetron', short: 'Ondansetron',
        aliases: ['ondansetron'],
        haloColor: '#38bdf8', accessory: 'wings',
        use: '1st-line คลื่นไส้อาเจียนจากคีโม, หลังผ่าตัด, ท้องเสียในเด็ก (ช่วยให้กิน ORS ได้)',
        pearls: 'ไม่ง่วงและไม่เกิด EPS! · ระวัง QT prolongation (โดยเฉพาะ IV โดสสูง) + ปวดหัว + ท้องผูก',
        emblems: [
          { type: 'heart', title: 'QT Prolongation', desc: 'ตรวจ EKG ในคนไข้เสี่ยงหัวใจเต้นผิดจังหวะหรือ K⁺ ต่ำ' },
          { type: 'gut', title: 'Constipation / Headache', desc: 'ท้องผูกและปวดหัว' }
        ],
        doctorCards: ['ped-diarrhea']
      },
      {
        id: 'granisetron', name: 'Granisetron', short: 'Granisetron',
        aliases: ['granisetron'],
        haloColor: '#a855f7', accessory: 'hourglass',
        use: 'ป้องกันคลื่นไส้อาเจียนจากเคมีบำบัด/รังสีรักษา (ออกฤทธิ์ยาวกว่า Ondansetron)',
        pearls: 'จับ 5-HT3 แน่นและครึ่งชีวิตยาวกว่า กิน/ฉีดวันละครั้งได้ · ระวัง QT และท้องผูกเช่นกัน',
        emblems: [
          { type: 'heart', title: 'QT Prolongation', desc: 'เฝ้าระวังคลื่นไฟฟ้าหัวใจในกลุ่มเสี่ยง' },
          { type: 'gut', title: 'Constipation / Headache', desc: 'ท้องผูกและปวดศีรษะ' }
        ]
      }
    ],
    'gi-prokinetic': [
      {
        id: 'metoclopramide', name: 'Metoclopramide', short: 'Metoclopramide',
        aliases: ['metoclopramide', 'plasil'],
        haloColor: '#f43f5e', accessory: 'bolt',
        use: 'Diabetic Gastroparesis (กระเพาะบีบตัวช้า), คลื่นไส้อาเจียน, ไมเกรนคลื่นไส้',
        pearls: 'ข้าม BBB ได้ → เสี่ยง EPS (คอแข็ง/ตาเหลือก/Tardive dyskinesia) ห้ามใช้เกิน 12 สัปดาห์ และห้ามใน Parkinson\'s!',
        emblems: [
          { type: 'muscle', title: 'EPS & Tardive Dyskinesia!', desc: 'ตาเหลือก คอเอียง พาร์กินสันเทียม (ห้ามใช้ในผู้ป่วยพาร์กินสัน!)' },
          { type: 'preg', title: 'Hyperprolactinemia / ห้ามในลำไส้อุดตัน', desc: 'น้ำนมไหล และห้ามใช้หากสงสัยลำไส้อุดตัน/ทะลุ!' }
        ]
      },
      {
        id: 'domperidone', name: 'Domperidone', short: 'Domperidone',
        aliases: ['domperidone', 'motilium'],
        haloColor: '#38bdf8', accessory: 'shield',
        use: 'คลื่นไส้อาเจียน, แน่นท้องอาหารไม่ย่อย, แก้คลื่นไส้ในผู้ป่วย Parkinson\'s (ไม่ข้าม BBB!)',
        pearls: 'ไม่ข้าม BBB จึงไม่เกิด EPS! แต่เพิ่มความเสี่ยง QT Prolongation/หัวใจหยุดเต้น (ห้ามโดสสูงหรือคู่ CYP3A4 inh!)',
        emblems: [
          { type: 'heart', title: 'QT Prolongation / Arrhythmia!', desc: 'ห้ามใช้เกิน 30 mg/วัน หรือใช้คู่ Ketoconazole/Erythromycin!' },
          { type: 'preg', title: 'Hyperprolactinemia', desc: 'กระตุ้นน้ำนม (เพราะ Pituitary อยู่นอก BBB)' }
        ]
      }
    ],
    'gi-antispasmodic': [
      {
        id: 'hyoscine', name: 'Hyoscine Butylbromide (Buscopan)', short: 'Buscopan',
        aliases: ['hyoscine', 'buscopan'],
        haloColor: '#10b981', accessory: 'shield',
        use: 'ปวดบิดท้องจากลำไส้หดเกร็ง, นิ่วถุงน้ำดี/นิ่วไต, ปวดประจำเดือน',
        pearls: 'โครงสร้าง Quaternary amine ไม่ข้าม BBB → ไม่ง่วงและไม่สับสน! แต่ยังระวังหัวใจเต้นเร็ว/ต้อหิน/BPH',
        emblems: [
          { type: 'drymouth', title: 'Dry Mouth / Tachycardia', desc: 'ปากแห้ง ใจสั่น (ห้ามใช้ใน Myasthenia gravis และต้อหินมุมปิด)' }
        ],
        doctorCards: ['neuro-mg']
      },
      {
        id: 'dicyclomine', name: 'Dicyclomine', short: 'Dicyclomine',
        aliases: ['dicyclomine'],
        haloColor: '#a855f7', accessory: 'orb',
        use: 'ปวดบิดท้องใน Irritable Bowel Syndrome (IBS)',
        pearls: 'ข้าม BBB ได้ → ง่วง ตาพร่า สับสนในผู้สูงอายุ และห้ามใช้ในทารก <6 เดือน (เสี่ยงหยุดหายใจ!)',
        emblems: [
          { type: 'sedation', title: 'CNS Sedation / Confusion', desc: 'ง่วง มึน ตาพร่า ปากแห้ง เลี่ยงในคนแก่และทารก' }
        ]
      }
    ],
    'gi-laxative': [
      {
        id: 'peg', name: 'PEG (Polyethylene Glycol)', short: 'PEG',
        aliases: ['peg', 'polyethylene glycol', 'forlax', 'niflec'],
        haloColor: '#38bdf8', accessory: 'crown',
        use: '1st-line ท้องผูกเรื้อรัง (เด็กและผู้ใหญ่) + เตรียมลำไส้ก่อนส่องกล้อง Colonoscopy',
        pearls: 'ปลอดภัยที่สุด ไม่ดูดซึม ไม่ทำให้ติดยา และไม่ทำให้เกลือแร่เสียสมดุล!',
        emblems: [
          { type: 'gut', title: 'Mild Bloating / Loose Stool', desc: 'ท้องอืดเล็กน้อย ปรับปริมาณตามลักษณะอุจจาระ' }
        ]
      },
      {
        id: 'senna-bisacodyl', name: 'Senna / Bisacodyl (Stimulant)', short: 'Senna/Bisacodyl',
        aliases: ['senna', 'bisacodyl'],
        haloColor: '#f97316', accessory: 'bolt',
        use: 'ท้องผูกเฉียบพลัน, ท้องผูกจาก Opioid (Opioid-induced constipation)',
        pearls: 'กระตุ้นลำไส้บีบตัวแรง → ปวดบิดท้อง และกิน Senna นาน ๆ เกิดผนังลำไส้ดำ Melanosis Coli (ไม่อันตราย)!',
        emblems: [
          { type: 'gut', title: 'Abdominal Cramps & Melanosis Coli', desc: 'ปวดบิดท้องและลำไส้ติดสีน้ำตาลดำเมื่อใช้ระยะยาว' }
        ]
      },
      {
        id: 'psyllium', name: 'Psyllium (Bulk-forming Fiber)', short: 'Psyllium',
        aliases: ['psyllium', 'mucilin'],
        haloColor: '#10b981', accessory: 'leaf',
        use: 'ท้องผูกเรื้อรัง, ริดสีดวงทวาร, IBS, ช่วยลดคอเลสเตอรอลเล็กน้อย',
        pearls: 'ต้องดื่มน้ำตามมาก ๆ เสมอ! ถ้าดื่มน้ำน้อยจะพองอุดตันหลอดอาหารหรือลำไส้ได้!',
        emblems: [
          { type: 'gut', title: 'Bloating / Obstruction if Low Water', desc: 'ห้ามใช้ในคนไข้ติดเตียงหรือดื่มน้ำน้อย เสี่ยงลำไส้อุดตัน' }
        ]
      },
      {
        id: 'docusate', name: 'Docusate (Stool Softener)', short: 'Docusate',
        aliases: ['docusate'],
        haloColor: '#a855f7', accessory: 'ring',
        use: 'ช่วยให้อุจจาระนิ่ม ลดการเบ่งในผู้ป่วยหลังผ่าตัด ริดสีดวง หรือหลัง MI',
        pearls: 'ฤทธิ์ระบายอ่อนที่สุด (มักไม่ค่อยได้ผลถ้าใช้เดี่ยวในท้องผูกจาก Opioid)',
        emblems: [
          { type: 'gut', title: 'Very Mild GI Upset', desc: 'ผลข้างเคียงน้อยมาก' }
        ]
      }
    ],
    'gi-ors-loperamide': [
      {
        id: 'ors', name: 'Oral Rehydration Salts (ORS)', short: 'ORS',
        aliases: ['ors', 'oral rehydration'],
        haloColor: '#38bdf8', accessory: 'crown',
        mechBrief: 'น้ำตาลกลูโคส + โซเดียมจับตัวพา SGLT1 ในลำไส้เล็ก → ดึงน้ำกลับเข้ากระแสเลือดได้แม้กำลังท้องเสีย!',
        use: '1st-line รักษาและป้องกันภาวะขาดน้ำจากอุจจาระร่วงเฉียบพลันทุกชนิด (เด็ก & ผู้ใหญ่)',
        pearls: 'หัวใจหลักของการรักษาท้องเสีย! ใช้สูตร Low-osmolarity ORS (245 mOsm/L) จิบบ่อย ๆ',
        emblems: [
          { type: 'shield', title: 'Lifesaving Rehydration', desc: 'ปลอดภัยสูงมาก ชงตามสัดส่วนน้ำที่กำหนดเพื่อไม่ให้โซเดียมเพี้ยน' }
        ],
        doctorCards: ['ped-diarrhea']
      },
      {
        id: 'loperamide', name: 'Loperamide', short: 'Loperamide',
        aliases: ['loperamide', 'imodium'],
        haloColor: '#ef4444', accessory: 'shield',
        mechBrief: 'กระตุ้น μ-opioid receptor ที่ลำไส้ (ไม่ข้าม BBB) → ชะลอการบีบตัวและเพิ่มการดูดน้ำกลับ',
        use: 'ท้องเสียเป็นน้ำเฉียบพลันแบบไม่มีไข้/ไม่มีเลือด (Traveler\'s diarrhea), ท้องเสียเรื้อรัง',
        pearls: 'ห้ามใช้เด็ดขาดในท้องเสียถ่ายเป็นมูกเลือด มีไข้สูง หรือ C. diff! (เสี่ยง Toxic Megacolon!)',
        emblems: [
          { type: 'gut', title: 'Toxic Megacolon (ห้ามในถ่ายเป็นเลือด!)', desc: 'ขังเชื้อร้ายไว้ในลำไส้ ห้ามให้เมื่อมีไข้สูงหรือมูกเลือด!' },
          { type: 'heart', title: 'QT Prolongation (หากใช้เกินขนาด)', desc: 'ใช้เกินขนาดมาก ๆ ทำให้หัวใจเต้นผิดจังหวะได้' }
        ],
        doctorCards: ['ped-diarrhea']
      }
    ],
    'gi-he-lactulose': [
      {
        id: 'lactulose', name: 'Lactulose', short: 'Lactulose',
        aliases: ['lactulose'],
        haloColor: '#f59e0b', accessory: 'crown',
        use: '1st-line Hepatic Encephalopathy (ซึมจากตับแข็ง) + ยาระบาย Osmotic',
        pearls: 'แบคทีเรียลำไส้ย่อยเป็นกรด → จับ NH₃ เป็น NH₄⁺ (Ion trapping) ขับทิ้ง! ปรับโดสให้ถ่ายนิ่ม 2–3 ครั้ง/วัน',
        emblems: [
          { type: 'gut', title: 'Bloating / Diarrhea → Dehydration', desc: 'ถ้าถ่ายเยอะเกินจะขาดน้ำและ K⁺ ต่ำ ซึ่งกลับไปกระตุ้น HE ซ้ำ!' }
        ],
        doctorCards: ['gi-cirrhosis']
      },
      {
        id: 'rifaximin', name: 'Rifaximin', short: 'Rifaximin',
        aliases: ['rifaximin'],
        haloColor: '#10b981', accessory: 'shield',
        mechBrief: 'ยาปฏิชีวนะกลุ่ม Rifamycin ที่ไม่ดูดซึมเข้าเลือด ออกฤทธิ์ฆ่าเชื้อสร้างแอมโมเนียเฉพาะในลำไส้',
        use: 'Add-on คู่ Lactulose เพื่อป้องกัน Hepatic Encephalopathy กำเริบซ้ำ & รักษา IBS-D / Traveler\'s diarrhea',
        pearls: 'ไม่ดูดซึมเข้ากระแสเลือดจึงปลอดภัยมากและไม่เหนี่ยวนำ CYP เหมือน Rifampicin!',
        emblems: [
          { type: 'gut', title: 'Minimal Systemic SE', desc: 'ท้องอืดหรือคลื่นไส้เล็กน้อย (ราคาสูง)' }
        ],
        doctorCards: ['gi-cirrhosis']
      }
    ],
    'gi-variceal': [
      {
        id: 'octreotide', name: 'Octreotide (Somatostatin Analog)', short: 'Octreotide',
        aliases: ['octreotide'],
        haloColor: '#38bdf8', accessory: 'shield',
        use: '1st-line Acute Variceal UGIB (ตับแข็งอาเจียนเป็นเลือด), Acromegaly, Carcinoid syndrome, Sulfonylurea overdose',
        pearls: 'ให้ทันทีที่สงสัย Variceal bleed (ไม่ต้องรอส่องกล้อง!) · ยับยั้งการบีบตัวถุงน้ำดีจึงเสี่ยงนิ่วถุงน้ำดีเมื่อใช้นาน',
        emblems: [
          { type: 'liver', title: 'Gallstones / Steatorrhea', desc: 'ลดการบีบตัวถุงน้ำดี (CCK↓) เสี่ยงนิ่วและถ่ายมันเมื่อใช้นาน' },
          { type: 'heart', title: 'Bradycardia / Dysglycemia', desc: 'ชีพจรช้าและน้ำตาลขึ้นหรือลงได้' }
        ],
        doctorCards: ['gi-ugib', 'gi-cirrhosis']
      },
      {
        id: 'terlipressin', name: 'Terlipressin (V1 Agonist)', short: 'Terlipressin',
        aliases: ['terlipressin'],
        haloColor: '#ef4444', accessory: 'bolt',
        use: 'Acute Variceal UGIB & 1st-line Hepatorenal Syndrome (HRS-AKI คู่ Albumin!)',
        pearls: 'หดหลอดเลือด Splanchnic แรงมาก → เพิ่มเลือดไปเลี้ยงไตใน HRS แต่ห้ามในโรคหัวใจขาดเลือด/หลอดเลือดส่วนปลายตีบ!',
        emblems: [
          { type: 'heart', title: 'Coronary / Mesenteric Ischemia!', desc: 'หดหลอดเลือดทั่วตัว ระวังเจ็บอก MI ลำไส้ขาดเลือด และนิ้วเขียว!' },
          { type: 'sodium', title: 'Hyponatremia & Resp Failure', desc: 'โซเดียมต่ำและเสี่ยงน้ำท่วมปอดเมื่อให้คู่ Albumin' }
        ],
        doctorCards: ['gi-ugib', 'gi-cirrhosis', 'ren-aki']
      }
    ],
    'gi-bile': [
      {
        id: 'udca', name: 'Ursodeoxycholic Acid (UDCA)', short: 'UDCA',
        aliases: ['udca', 'ursodeoxycholic', 'ursodiol'],
        haloColor: '#10b981', accessory: 'leaf',
        use: '1st-line Primary Biliary Cholangitis (PBC), ละลายนิ่วคอเลสเตอรอลขนาดเล็ก, Cholestasis of Pregnancy',
        pearls: 'ลดความเป็นพิษของกรดน้ำดี ชะลอการเกิดตับแข็งใน PBC และปลอดภัยในคนท้องที่มีอาการคันน้ำดีคั่ง!',
        emblems: [
          { type: 'gut', title: 'Mild Diarrhea', desc: 'ถ่ายเหลวเล็กน้อย ทนยาได้ดีมาก' }
        ],
        doctorCards: ['gi-hepatitis']
      },
      {
        id: 'cholestyramine', name: 'Cholestyramine (Bile Acid Resin)', short: 'Cholestyramine',
        aliases: ['cholestyramine'],
        haloColor: '#f59e0b', accessory: 'flask',
        use: 'แก้คันจากน้ำดีคั่ง (Cholestatic pruritus), ล้างยา Leflunomide, ลด LDL (เสริมในคนท้อง)',
        pearls: 'ดักจับน้ำดีและยาอื่นในลำไส้ → ต้องกินแยกจากยาอื่น 1–4 ชม.! + เสี่ยงขาดวิตามิน A, D, E, K และไตรกลีเซอไรด์ขึ้น!',
        emblems: [
          { type: 'nomilk', title: 'Blocks Drug & Vit ADEK Absorption!', desc: 'ขัดขวางดูดซึม Warfarin/T4/Digoxin และวิตามินละลายในไขมัน' },
          { type: 'gut', title: 'Constipation / Bloating', desc: 'ท้องผูก อืดท้อง และ TG สูงขึ้นได้' }
        ],
        doctorCards: ['gi-hepatitis', 'cv-lipid']
      }
    ],
    'gi-ibd': [
      {
        id: 'mesalamine', name: 'Mesalamine (5-ASA)', short: '5-ASA',
        aliases: ['mesalamine', '5-asa', 'mesalazine'],
        haloColor: '#38bdf8', accessory: 'shield',
        use: '1st-line Ulcerative Colitis (UC) ระดับเบา–ปานกลาง (ทั้งเหน็บ/สวนและกิน)',
        pearls: 'ออกฤทธิ์เฉพาะที่เยื่อบุลำไส้ใหญ่โดยไม่มี Sulfa เหมือน Sulfasalazine · ติดตามการทำงานของไต (Interstitial nephritis)',
        emblems: [
          { type: 'kidney', title: 'Interstitial Nephritis', desc: 'ตรวจ Cr เป็นระยะเมื่อใช้ระยะยาว' },
          { type: 'gut', title: 'Paradoxical Diarrhea / Headache', desc: 'ปวดหัวหรือถ่ายเหลวมากขึ้นในบางราย' }
        ],
        doctorCards: ['gi-ibd']
      },
      {
        id: 'oral-budesonide', name: 'Oral Budesonide (Ileal-release)', short: 'Oral Budesonide',
        aliases: ['oral budesonide'],
        haloColor: '#a855f7', accessory: 'leaf',
        use: 'Mild-to-Moderate Crohn\'s Disease (บริเวณ Ileum/ลำไส้ใหญ่ฝั่งขวา)',
        pearls: 'High First-pass metabolism ที่ตับถึง 90% → ลดผลข้างเคียง Cushingoid ของสเตียรอยด์ทั่วร่างกายได้มาก!',
        emblems: [
          { type: 'gut', title: 'Low Systemic Steroid SE', desc: 'ผลข้างเคียงน้อยกว่า Prednisolone มาก แต่ยังระวังเมื่อใช้ยาวนาน' }
        ],
        doctorCards: ['gi-ibd']
      }
    ],
    'derm-steroid': [
      {
        id: 'clobetasol', name: 'Clobetasol (Super-potent · Class I)', short: 'Clobetasol',
        aliases: ['clobetasol'],
        haloColor: '#ef4444', accessory: 'blade',
        use: 'Psoriasis ผื่นหนา, ฝ่ามือฝ่าเท้า, Lichen simplex chronicus (ผิวหนา)',
        pearls: 'แรงที่สุด! ห้ามทาใบหน้า รักแร้ ขาหนีบ หรือเด็กเล็กเด็ดขาด เสี่ยงผิวบางแตกลายและกดต่อมหมวกไต!',
        emblems: [
          { type: 'skin', title: 'Skin Atrophy / Striae / Telangiectasia', desc: 'ผิวบาง แตกลาย เส้นเลือดฝอยขึ้น ห้ามใช้ต่อเนื่อง >2 สัปดาห์!' }
        ]
      },
      {
        id: 'betamethasone', name: 'Betamethasone / Triamcinolone (Mid–High)', short: 'Mid–High',
        aliases: ['betamethasone', 'triamcinolone', 'mometasone'],
        haloColor: '#f59e0b', accessory: 'shield',
        use: 'Eczema / Atopic Dermatitis / Contact Dermatitis บริเวณลำตัวและแขนขา',
        pearls: 'กลุ่มมาตรฐานสำหรับผื่นอักเสบตามตัว · ระวังทาผื่นเชื้อราจะทำให้ผื่นลามและหน้าตาเพี้ยน (Tinea incognito)!',
        emblems: [
          { type: 'skin', title: 'Tinea Incognito / Skin Thinning', desc: 'ห้ามทาบนผื่นเชื้อราและเลี่ยงทาหน้านาน ๆ' }
        ]
      },
      {
        id: 'top-hydrocortisone', name: 'Hydrocortisone 1% (Low-potent)', short: 'Hydrocort 1%',
        aliases: ['hydrocortisone 1%', 'topical hydrocortisone'],
        haloColor: '#10b981', accessory: 'leaf',
        use: 'ผื่นแพ้บริเวณผิวบาง: ใบหน้า เปลือกตา ซอกพับ ขาหนีบ และในเด็กทารก',
        pearls: 'ปลอดภัยที่สุดสำหรับผิวบางและเด็ก ความเสี่ยงผิวบางต่ำมาก',
        emblems: [
          { type: 'skin', title: 'Minimal Atrophy Risk', desc: 'ปลอดภัยสูง แต่ยังไม่ควรทาใกล้ตานานเกินจำเป็น' }
        ]
      }
    ],
    'derm-retinoid': [
      {
        id: 'top-retinoid', name: 'Topical Tretinoin / Adapalene', short: 'Tretinoin/Adapalene',
        aliases: ['tretinoin', 'adapalene'],
        haloColor: '#a3e635', accessory: 'leaf',
        use: '1st-line สิวอุดตัน (Comedonal Acne) และใช้คุมสิวระยะยาว',
        pearls: 'ทาก่อนนอน (Tretinoin สลายเมื่อโดนแสง, Adapalene คงตัวกว่าและระคายเคืองน้อยกว่า) · ช่วง 2–4 สัปดาห์แรกผิวลอกแห้ง',
        emblems: [
          { type: 'sun', title: 'Photosensitivity & Dryness', desc: 'ผิวแห้งลอก แสบแดง และไวต่อแดด ต้องทากันแดดตอนเช้า' },
          { type: 'preg', title: 'Avoid in Pregnancy', desc: 'เลี่ยงใช้ในหญิงตั้งครรภ์' }
        ]
      },
      {
        id: 'isotretinoin', name: 'Oral Isotretinoin', short: 'Isotretinoin',
        aliases: ['isotretinoin', 'roaccutane'],
        haloColor: '#ef4444', accessory: 'flame',
        use: 'สิวหัวช้างรุนแรง (Severe Nodulocystic Acne) หรือสิวที่ดื้อยาปฏิชีวนะ',
        pearls: 'Teratogen รุนแรงที่สุดตัวหนึ่ง! ต้องคุมกำเนิด 2 วิธี + ห้ามบริจาคเลือด · ตรวจ Lipid/LFT + ปากแห้งแตกทุกเคส!',
        emblems: [
          { type: 'preg', title: 'Extreme Teratogenicity!', desc: 'ห้ามตั้งครรภ์เด็ดขาดก่อน ระหว่าง และหลังหยุดยา 1 เดือน!' },
          { type: 'liver', title: '↑Triglycerides / ↑LFT / Cheilitis', desc: 'ปากแห้งแตก ไขมัน TG พุ่ง (เสี่ยงตับอ่อนอักเสบ) และห้ามกินคู่ Tetracycline (Pseudotumor cerebri)!' }
        ]
      }
    ],
    'derm-cni-bpo': [
      {
        id: 'top-cni', name: 'Topical Tacrolimus / Pimecrolimus', short: 'Topical CNI',
        aliases: ['topical tacrolimus', 'pimecrolimus'],
        haloColor: '#38bdf8', accessory: 'shield',
        use: 'Atopic Dermatitis / Seborrheic Dermatitis บริเวณใบหน้า เปลือกตา ซอกพับ (Steroid-sparing)',
        pearls: 'จุดเด่นออกสอบ: ไม่ทำให้ผิวบาง (No skin atrophy)! จึงใช้ทาระยะยาวบริเวณใบหน้าและเปลือกตาได้',
        emblems: [
          { type: 'skin', title: 'Transient Burning / Stinging', desc: 'แสบอุ่นเล็กน้อยช่วง 2–3 วันแรกที่ทา' }
        ]
      },
      {
        id: 'bpo', name: 'Benzoyl Peroxide (BPO)', short: 'BPO',
        aliases: ['benzoyl peroxide', 'bpo'],
        haloColor: '#a3e635', accessory: 'bolt',
        use: 'สิวอักเสบ (Inflammatory Acne) — ต้องใช้คู่ Topical Antibiotic (Clinda/Erythro) เพื่อกันเชื้อดื้อยา!',
        pearls: 'ฆ่า C. acnes โดยไม่ก่อให้เกิดเชื้อดื้อยา! · จุดจำ: ฟอกสีผ้าปูที่นอนและเสื้อผ้าให้ด่างขาว!',
        emblems: [
          { type: 'skin', title: 'Dryness & Bleaches Fabric!', desc: 'ผิวแห้งลอกและกัดสีเสื้อผ้า/ปลอกหมอน' }
        ]
      }
    ],
    'eye-glaucoma': [
      {
        id: 'latanoprost', name: 'Latanoprost (PGF2α Analog)', short: 'Latanoprost',
        aliases: ['latanoprost', 'travoprost', 'bimatoprost'],
        haloColor: '#10b981', accessory: 'crown',
        mechBrief: 'เพิ่มการระบายน้ำในลูกตาผ่านทาง Uveoscleral outflow',
        use: '1st-line Primary Open-Angle Glaucoma (ต้อหินมุมเปิด) — หยอดก่อนนอนวันละ 1 ครั้ง',
        pearls: 'ลดความดันตาแรงสุดและผลข้างเคียงทั่วตัวน้อยสุด · แต่ทำให้ม่านตาคล้ำถาวร + ขนตายาวหนา!',
        emblems: [
          { type: 'eye', title: 'Iris Darkening & Lash Growth!', desc: 'สีม่านตาเข้มขึ้นถาวร ขนตายาวดก และขอบตาคล้ำ' }
        ]
      },
      {
        id: 'timolol', name: 'Timolol (Topical β-Blocker)', short: 'Timolol',
        aliases: ['timolol'],
        haloColor: '#38bdf8', accessory: 'shield',
        mechBrief: 'ลดการสร้างน้ำในลูกตา (Aqueous humor) ที่ Ciliary body',
        use: 'ต้อหินมุมเปิด (2nd-line หรือใช้คู่ Latanoprost)',
        pearls: 'ซึมผ่านท่อน้ำตาเข้าสู่กระแสเลือดได้ → ห้ามใช้ในผู้ป่วย Asthma / COPD / Bradycardia / AV block!',
        emblems: [
          { type: 'lungs', title: 'Bronchospasm (ห้ามใน Asthma/COPD!)', desc: 'กระตุ้นหอบหืดกำเริบและหัวใจเต้นช้า กดหัวตาหลังหยอดช่วยลดซึม' }
        ],
        doctorCards: ['rs-asthma', 'rs-copd']
      },
      {
        id: 'brimonidine', name: 'Brimonidine (α2-Agonist)', short: 'Brimonidine',
        aliases: ['brimonidine'],
        haloColor: '#a855f7', accessory: 'orb',
        mechBrief: 'ลดการสร้างน้ำในลูกตาและเพิ่ม Uveoscleral outflow',
        use: 'ต้อหินมุมเปิด (ใช้เสริมหรือป้องกันความดันตาพุ่งหลังเลเซอร์)',
        pearls: 'จุดออกสอบเด็ก: ห้ามใช้ในเด็กเล็ก <2 ปีเด็ดขาด! เพราะซึมเข้าสมองกด CNS จนซึม ชีพจรช้า และหยุดหายใจ!',
        emblems: [
          { type: 'sedation', title: 'CNS Depression / Apnea (ห้ามในเด็กเล็ก!)', desc: 'ง่วงซึม ปากแห้ง และหยุดหายใจได้ในทารก/เด็กเล็ก' }
        ]
      },
      {
        id: 'acetazolamide', name: 'Acetazolamide / Dorzolamide (CAI)', short: 'CAI',
        aliases: ['acetazolamide', 'dorzolamide'],
        haloColor: '#f59e0b', accessory: 'flask',
        mechBrief: 'ยับยั้ง Carbonic Anhydrase ลดการสร้างน้ำในลูกตา (และขับ HCO₃⁻ ที่ไต)',
        use: 'ลดความดันตาฉุกเฉินใน Acute Angle-Closure Glaucoma (PO/IV), Altitude sickness, Pseudotumor cerebri',
        pearls: 'รูปแบบกินทำให้มือเท้าชา ปัสสาวะบ่อย เลือดเป็นกรด (Non-AG metabolic acidosis) และแพ้ Sulfa!',
        emblems: [
          { type: 'nerve', title: 'Paresthesia / Metabolic Acidosis', desc: 'ชาปลายมือปลายเท้า โพแทสเซียมต่ำ และเลือดเป็นกรด' },
          { type: 'allergy', title: 'Sulfa Allergy / Kidney Stones', desc: 'แพ้ยาซัลฟาและเสี่ยงนิ่วไต' }
        ],
        doctorCards: ['ren-electrolyte']
      },
      {
        id: 'pilocarpine', name: 'Pilocarpine (Cholinergic)', short: 'Pilocarpine',
        aliases: ['pilocarpine'],
        haloColor: '#ec4899', accessory: 'ring',
        mechBrief: 'กระตุ้น M3 หดกล้ามเนื้อม่านตาและ Ciliary → ดึงเปิดมุมระบายน้ำ Trabecular meshwork',
        use: 'Acute Angle-Closure Glaucoma (ต้อหินมุมปิดเฉียบพลัน) หลังลด IOP เบื้องต้น',
        pearls: 'ทำให้รูม่านตาหดเล็ก (Miosis) → มองไม่ชัดในที่มืด ปวดคิ้ว และสายตาสั้นชั่วคราว',
        emblems: [
          { type: 'eye', title: 'Miosis / Brow Ache / Night Blindness', desc: 'ปวดคิ้ว มัวตอนกลางคืน และเสี่ยงจอตาหลุดลอกเล็กน้อย' }
        ]
      }
    ],
    'eye-mydriatic': [
      {
        id: 'tropicamide', name: 'Tropicamide', short: 'Tropicamide',
        aliases: ['tropicamide'],
        haloColor: '#38bdf8', accessory: 'star',
        use: 'หยอดขยายม่านตาระยะสั้น (4–6 ชม.) เพื่อตรวจจอประสาทตา (Fundoscopy)',
        pearls: 'ออกฤทธิ์ไวและหมดฤทธิ์เร็ว เหมาะสำหรับตรวจตาผู้ป่วยนอก (แสบตาและแพ้แสงชั่วคราว)',
        emblems: [
          { type: 'eye', title: 'Photophobia / Blurred Near Vision', desc: 'แพ้แสงและมองใกล้ไม่ชัด 4–6 ชม. ห้ามขับรถทันที' }
        ]
      },
      {
        id: 'atropine-eye', name: 'Atropine Eye Drops', short: 'Atropine Eye',
        aliases: ['atropine eye'],
        haloColor: '#a855f7', accessory: 'hourglass',
        use: 'Anterior Uveitis (ป้องกันม่านตายึดติดเลนส์ + ลดปวด), Amblyopia (ตาขี้เกียจ), ชะลอสายตาสั้นในเด็ก (0.01%)',
        pearls: 'ขยายม่านตายาวนานที่สุด (7–14 วัน!) · ห้ามหยอดในต้อหินมุมปิด และระวังพิษ Anticholinergic ในเด็กเล็ก',
        emblems: [
          { type: 'eye', title: 'Prolonged Mydriasis (7–14 วัน) / Glaucoma', desc: 'กระตุ้นต้อหินมุมปิดเฉียบพลันได้หากมุมตาแคบ' }
        ]
      },
      {
        id: 'eye-steroid', name: 'Ophthalmic Steroids (Prednisolone Acetate)', short: 'Eye Steroid',
        aliases: ['prednisolone acetate', 'ophthalmic steroid'],
        haloColor: '#ef4444', accessory: 'flame',
        use: 'Anterior Uveitis, การอักเสบหลังผ่าตัดต้อกระจก, Severe Allergic Conjunctivitis',
        pearls: 'กฎเหล็กออกสอบ: ห้ามหยอดในแผลกระจกตาจากไวรัส HSV (Dendritic ulcer) เพราะจะทำให้กระจกตาทะลุ! + ใช้ยาวเสี่ยงต้อหิน/ต้อกระจก',
        emblems: [
          { type: 'eye', title: 'Glaucoma / Cataract / Worsens HSV Ulcer!', desc: 'ความดันตาพุ่ง ต้อกระจก และห้ามเด็ดขาดในแผลกระจกตาติดเชื้อ HSV/รา!' }
        ]
      }
    ],
    'er-op-antidote': [
      {
        id: 'atropine-op', name: 'Atropine (IV)', short: 'Atropine',
        aliases: ['atropine'],
        haloColor: '#f97316', accessory: 'shield',
        mechBrief: 'บล็อก Muscarinic receptor (แข่งขันกับ ACh) แห้งเสมหะและเพิ่มชีพจร',
        use: '1st-line พิษยาฆ่าแมลง Organophosphate / Carbamate (แก้ DUMBBELS: เสมหะท่วมปอด ชีพจรช้า) & Symptomatic Bradycardia',
        pearls: 'เป้าหมายในพิษ OP คือ "ปอดแห้ง ไม่มีเสมหะ" (Clear lungs) ไม่ใช่ดูที่รูม่านตา! แต่แก้กล้ามเนื้ออ่อนแรงไม่ได้',
        emblems: [
          { type: 'heart', title: 'Tachycardia / Delirium (หากเกินขนาด)', desc: 'หัวใจเต้นเร็ว ผิวแดงร้อน ปากแห้ง เพ้อ' }
        ]
      },
      {
        id: 'pralidoxime', name: 'Pralidoxime (2-PAM)', short: '2-PAM',
        aliases: ['pralidoxime', '2-pam'],
        haloColor: '#10b981', accessory: 'bolt',
        mechBrief: 'ดึงหมู่ Phosphate ออกจากเอนไซม์ AChE ให้กลับมาสลาย ACh ได้อีกครั้ง (Reactivator)',
        use: 'พิษ Organophosphate ร่วมกับ Atropine เพื่อแก้กล้ามเนื้อลายอ่อนแรง/กระตุก (Nicotinic effects)',
        pearls: 'ต้องรีบให้เร็วที่สุดก่อนเกิด "Aging" ของเอนไซม์! (และไม่จำเป็นในพิษ Carbamate เพราะหลุดเองได้)',
        emblems: [
          { type: 'muscle', title: 'Restores NMJ Strength (ให้ก่อน Aging!)', desc: 'ฉีด IV ช้า ๆ (ฉีดเร็วทำให้ความดันขึ้น กล้ามเนื้อเกร็ง หรือหยุดหายใจ)' }
        ]
      }
    ],
    'er-reversal': [
      {
        id: 'naloxone', name: 'Naloxone', short: 'Naloxone',
        aliases: ['naloxone'],
        haloColor: '#38bdf8', accessory: 'bolt',
        mechBrief: 'Competitive μ-opioid receptor antagonist ผลัก Opioid ออกจากตัวรับทันที',
        use: 'DOC กู้ชีพผู้ป่วย Opioid Overdose (หมดสติ กดหายใจ รูม่านตาเท่ารูเข็ม)',
        pearls: 'ออกฤทธิ์สั้นมาก (30–60 นาที) สั้นกว่า Morphine/Methadone → คนไข้อาจกลับไปหยุดหายใจซ้ำได้ ต้องเฝ้าดูและให้ซ้ำ!',
        emblems: [
          { type: 'hourglass', title: 'Short t½ → Renarcotization!', desc: 'หมดฤทธิ์ไวกว่ามอร์ฟีน ต้องสังเกตอาการและให้ซ้ำ + ระวังถอนยาเฉียบพลัน' }
        ]
      },
      {
        id: 'flumazenil', name: 'Flumazenil', short: 'Flumazenil',
        aliases: ['flumazenil'],
        haloColor: '#ef4444', accessory: 'flame',
        mechBrief: 'Competitive antagonist ที่ตำแหน่ง BZD ของ GABA-A receptor',
        use: 'แก้ฤทธิ์ Benzodiazepine เกินขนาดจากหัตถการ (Iatrogenic sedation) เฉพาะรายที่ปลอดภัย',
        pearls: 'กับดักข้อสอบ ER: ห้ามใช้ในผู้ที่กิน BZD ประจำ หรือกินยาหลายตัวคู่กับ TCA! เพราะจะกระตุ้นชักต่อเนื่อง (Status epilepticus) ที่แก้ยากมาก!',
        emblems: [
          { type: 'lightning', title: 'Intractable Seizure! (ห้ามในคนติด BZD / พิษ TCA)', desc: 'ดึงเบรก GABA ออกกะทันหันทำให้ชักรุนแรงและหัวใจเต้นผิดจังหวะ!' }
        ],
        doctorCards: ['neuro-status']
      }
    ],
    'er-ca-bicarb': [
      {
        id: 'ca-gluconate', name: 'Calcium Gluconate 10% (IV)', short: 'Ca Gluconate',
        aliases: ['calcium gluconate'],
        haloColor: '#10b981', accessory: 'shield',
        mechBrief: 'เพิ่ม Threshold potential ของกล้ามเนื้อหัวใจ → ปกป้องหัวใจจากภาวะ K⁺ สูงทันทีใน 1–3 นาที',
        use: '1st-step ฉุกเฉินใน Hyperkalemia ที่มี EKG change (Peaked T, QRS กว้าง), Hypocalcemia รุนแรง, พิษ MgSO₄ / CCB',
        pearls: 'จำแม่น: ไม่ได้ลดระดับ K⁺ ในเลือด! แค่ยื้อป้องกันหัวใจหยุดเต้น 30–60 นาที ต้องตามด้วย Insulin+Glucose ทันที!',
        emblems: [
          { type: 'heart', title: 'Cardiac Membrane Stabilizer', desc: 'ฉีดช้า ๆ (ระวัง Digoxin toxicity และเนื้อตายหากรั่วนอกเส้น)' }
        ],
        doctorCards: ['ren-electrolyte']
      },
      {
        id: 'nahco3', name: 'Sodium Bicarbonate (NaHCO₃)', short: 'NaHCO₃',
        aliases: ['sodium bicarbonate', 'nahco3', 'bicarbonate'],
        haloColor: '#f59e0b', accessory: 'flask',
        mechBrief: 'เพิ่ม pH เลือด + เติม Na⁺ ปลดล็อกช่อง Na⁺ หัวใจ และทำปัสสาวะเป็นด่างเร่งขับยาที่เป็นกรด',
        use: 'DOC พิษ TCA ที่ QRS กว้าง (>100 ms)!, พิษ Aspirin (Salicylate), Severe Metabolic Acidosis (pH <7.1), เสริมใน Hyperkalemia',
        pearls: 'ในพิษ TCA ตัว Na⁺ ช่วยสู้การบล็อกช่องโซเดียม และ pH ด่างช่วยให้ TCA จับโปรตีนมากขึ้น!',
        emblems: [
          { type: 'sodium', title: 'Hypernatremia / Alkalosis / ↓K⁺', desc: 'โซเดียมสูง น้ำเกิน เลือดเป็นด่าง และแคลเซียมอิสระลดลง' }
        ],
        doctorCards: ['ren-electrolyte']
      }
    ],
    'er-pressor': [
      {
        id: 'norepinephrine', name: 'Norepinephrine (NE)', short: 'NE',
        aliases: ['norepinephrine', 'levophed'],
        haloColor: '#ef4444', accessory: 'crown',
        mechBrief: 'กระตุ้น α1 แรงมาก (หดหลอดเลือดเพิ่ม SVR/MAP) + β1 ปานกลาง (คงแรงบีบหัวใจ)',
        use: '1st-line Vasopressor ใน Septic Shock (และช็อกส่วนใหญ่)',
        pearls: 'ให้ทางเส้นเลือดดำใหญ่ (Central line) ระวังยารั่วออกนอกเส้นทำให้เนื้อตาย (แก้ด้วย Phentolamine)!',
        emblems: [
          { type: 'skin', title: 'Extravasation Necrosis / Digital Ischemia', desc: 'เนื้อตายถ้ารั่วออกนอกเส้น และปลายนิ้วขาดเลือดเมื่อใช้โดสสูง' }
        ],
        doctorCards: ['id-sepsis']
      },
      {
        id: 'dopamine', name: 'Dopamine', short: 'Dopamine',
        aliases: ['dopamine'],
        haloColor: '#f59e0b', accessory: 'gauge',
        mechBrief: 'ออกฤทธิ์ตามขนาดยา: ต่ำ D1 → กลาง β1 (บีบหัวใจ) → สูง α1 (หดหลอดเลือด)',
        use: 'Symptomatic Bradycardia ที่ไม่ตอบสนองต่อ Atropine (ไม่ใช้เป็น 1st-line ใน Septic shock แล้ว!)',
        pearls: 'ทำให้หัวใจเต้นเร็วผิดจังหวะ (Tachyarrhythmia) และเพิ่มอัตราตายมากกว่า Norepinephrine!',
        emblems: [
          { type: 'heart', title: 'High Arrhythmia Risk (AF/VT)', desc: 'หัวใจเต้นผิดจังหวะสูงกว่า NE ชัดเจน' }
        ],
        doctorCards: ['id-sepsis', 'cv-af']
      },
      {
        id: 'dobutamine', name: 'Dobutamine', short: 'Dobutamine',
        aliases: ['dobutamine'],
        haloColor: '#38bdf8', accessory: 'bolt',
        mechBrief: 'กระตุ้น β1 เด่นมาก (เพิ่มแรงบีบหัวใจ Inotrope) + β2 เล็กน้อย (ขยายหลอดเลือดเล็กน้อย)',
        use: 'Cardiogenic Shock / Acute Decompensated Heart Failure ที่มี Low Cardiac Output, Stress Echo',
        pearls: 'เป็น Inotrope ไม่ใช่ Vasopressor! อาจทำให้ความดันตกเล็กน้อย (จาก β2) และหัวใจเต้นเร็ว',
        emblems: [
          { type: 'heart', title: 'Tachycardia / Hypotension / Ischemia', desc: 'เพิ่มการใช้ออกซิเจนของหัวใจและอาจทำ BP ตก' }
        ],
        doctorCards: ['cv-hf', 'cv-acs']
      },
      {
        id: 'vasopressin', name: 'Vasopressin (ADH)', short: 'Vasopressin',
        aliases: ['vasopressin'],
        haloColor: '#a855f7', accessory: 'shield',
        mechBrief: 'กระตุ้นตัวรับ V1 บนกล้ามเนื้อเรียบหลอดเลือด (ไม่ยุ่งกับตัวรับ Adrenergic!)',
        use: '2nd-line Add-on คู่ Norepinephrine ใน Refractory Septic Shock (โดสคงที่ 0.03 U/min)',
        pearls: 'ข้อดีคือไม่กระตุ้นหัวใจเต้นเร็ว (ลด AF) และยังทำงานได้ดีแม้เลือดเป็นกรดรุนแรง!',
        emblems: [
          { type: 'heart', title: 'Digital / Mesenteric Ischemia', desc: 'ระวังปลายนิ้ว/ลำไส้ขาดเลือดและโซเดียมต่ำ' }
        ],
        doctorCards: ['id-sepsis']
      }
    ],
    'anes-local': [
      {
        id: 'lidocaine', name: 'Lidocaine (Amide · กลาง)', short: 'Lidocaine',
        aliases: ['lidocaine', 'xylocaine'],
        haloColor: '#38bdf8', accessory: 'shield',
        use: 'ฉีดชาเย็บแผล/หัตถการ, Antiarrhythmic Class IB (Ventricular arrhythmia)',
        pearls: 'Amide (มีตัว i สองตัว!) แพ้น้อยมาก · พิษเริ่มจาก CNS ก่อน: หูอื้อ ลิ้นชา รสโลหะ → ชัก! (+Adrenaline ยืดฤทธิ์และลดเลือดออก)',
        emblems: [
          { type: 'lightning', title: 'CNS Toxicity (หูอื้อ ลิ้นชา → ชัก)', desc: 'สัญญาณเตือน LAST ก่อนเข้าสู่ภาวะหัวใจหยุดเต้น' }
        ]
      },
      {
        id: 'bupivacaine', name: 'Bupivacaine (Amide · ยาว)', short: 'Bupivacaine',
        aliases: ['bupivacaine', 'marcaine'],
        haloColor: '#ef4444', accessory: 'flame',
        use: 'Spinal / Epidural Anesthesia (บล็อกหลังผ่าคลอด/ผ่าตัดใหญ่), Nerve block ยาวนาน',
        pearls: 'พิษต่อหัวใจ (Cardiotoxicity) รุนแรงที่สุดในกลุ่มยาชา! ถ้าฉีดเข้าหลอดเลือดดำหัวใจหยุดเต้นกู้ยาก → แก้ด้วย 20% Intralipid!',
        emblems: [
          { type: 'heart', title: 'Severe Cardiotoxicity (แก้ด้วย Intralipid!)', desc: 'จับช่อง Na⁺ หัวใจแน่นมาก ทำให้ VF/Asystole กู้ชีพยาก' }
        ]
      },
      {
        id: 'esters-la', name: 'Procaine / Tetracaine (Esters)', short: 'Esters',
        aliases: ['procaine', 'tetracaine', 'benzocaine'],
        haloColor: '#f59e0b', accessory: 'flask',
        use: 'ยาชาหยอดตา (Tetracaine), ยาชาเฉพาะที่ระยะสั้น (Benzocaine)',
        pearls: 'Esters (มีตัว i แค่ตัวเดียว!) ถูกย่อยด้วย Plasma cholinesterase → เกิดสาร PABA ทำให้แพ้ง่ายกว่า Amides! (Benzocaine ระวัง MetHb)',
        emblems: [
          { type: 'allergy', title: 'PABA Allergy (แพ้ง่ายกว่า Amides)', desc: 'สารเมแทบอไลต์ PABA กระตุ้นผื่นแพ้และ Anaphylaxis' },
          { type: 'blood', title: 'Methemoglobinemia (Benzocaine)', desc: 'เลือดสีช็อกโกแลต SpO₂ ค้าง ~85% แก้ด้วย Methylene blue' }
        ]
      }
    ],
    'anes-general': [
      {
        id: 'propofol', name: 'Propofol (IV)', short: 'Propofol',
        aliases: ['propofol'],
        haloColor: '#38bdf8', accessory: 'orb',
        mechBrief: 'เสริมฤทธิ์ GABA-A receptor หลับเร็วตื่นไวและมีฤทธิ์แก้อาเจียน',
        use: '1st-line นำสลบ (Induction), ส่องกล้อง, คุมหลับใน ICU',
        pearls: 'ความดันตก (ขยายหลอดเลือด) + แสบเส้นตอนฉีด + หยดโดสสูงนานใน ICU เสี่ยง PRIS (กรดแลกติก/กล้ามเนื้อสลาย/หัวใจวาย)!',
        emblems: [
          { type: 'heart', title: 'Hypotension & Apnea', desc: 'ลด SVR และกดการหายใจเด่น (เลี่ยงในคนช็อก!)' },
          { type: 'muscle', title: 'Propofol Infusion Syndrome (PRIS)', desc: 'Rhabdomyolysis, กรดเกิน, ไขมันพุ่ง และหัวใจล้มเหลวเมื่อหยดสูงนาน' }
        ]
      },
      {
        id: 'ketamine', name: 'Ketamine (IV / IM)', short: 'Ketamine',
        aliases: ['ketamine'],
        haloColor: '#10b981', accessory: 'bolt',
        mechBrief: 'บล็อก NMDA receptor → Dissociative anesthesia + กระตุ้น Sympathetic และขยายหลอดลม',
        use: 'DOC นำสลบในผู้ป่วยช็อก/ความดันต่ำ, Status Asthmaticus, เด็กทำหัตถการ',
        pearls: 'คงความดันและรีเฟล็กซ์หายใจได้ดีเยี่ยม! แต่ตื่นมาอาจฝันหลอน/เพ้อ (Emergence delirium — ให้คู่ BZD) + น้ำลายเยอะ',
        emblems: [
          { type: 'neuropsych', title: 'Emergence Hallucinations', desc: 'ฝันหลอน เพ้อคลั่งตอนฟื้น (ลดได้ด้วย Midazolam)' },
          { type: 'heart', title: '↑BP / ↑HR / ↑Salivation', desc: 'กระตุ้น Sympathetic จึงเหมาะในภาวะช็อกแต่เลี่ยงใน HT รุนแรง' }
        ],
        doctorCards: ['id-sepsis', 'rs-asthma']
      },
      {
        id: 'etomidate', name: 'Etomidate (IV)', short: 'Etomidate',
        aliases: ['etomidate'],
        haloColor: '#a855f7', accessory: 'shield',
        mechBrief: 'เสริมฤทธิ์ GABA-A receptor โดยไม่กดระบบหัวใจและหลอดเลือดเลย',
        use: 'นำสลบ RSI ในผู้ป่วยโรคหัวใจรุนแรงหรือความดันไม่คงที่',
        pearls: 'Hemodynamically neutral ที่สุด! แต่ยับยั้งเอนไซม์ 11β-hydroxylase → กดการสร้าง Cortisol ชั่วคราว (ไม่ใช้หยดต่อเนื่อง!)',
        emblems: [
          { type: 'kidney', title: 'Adrenal Suppression (↓Cortisol)', desc: 'กดต่อมหมวกไตชั่วคราว + กล้ามเนื้อกระตุก (Myoclonus)' }
        ]
      },
      {
        id: 'sevoflurane', name: 'Sevoflurane (Inhaled Volatile)', short: 'Sevoflurane',
        aliases: ['sevoflurane', 'desflurane', 'isoflurane'],
        haloColor: '#f59e0b', accessory: 'flame',
        mechBrief: 'ยาดมสลบไอระเหยเสริม GABA-A และกดการส่งสัญญาณประสาทในสมองและไขสันหลัง',
        use: 'ดมสลบคุมหลับระหว่างผ่าตัด & นำสลบแบบดมหน้ากากในเด็ก (กลิ่นไม่ฉุน!)',
        pearls: 'จุดออกสอบ: กระตุ้น Malignant Hyperthermia (ไข้พุ่ง ตัวแข็ง ETCO₂ พุ่ง ในคนกลายพันธุ์ RYR1 → แก้ด้วย Dantrolene!)',
        emblems: [
          { type: 'thermo', title: 'Malignant Hyperthermia!', desc: 'ไข้สูงจัด ตัวแข็ง กล้ามเนื้อสลาย K⁺ พุ่ง — รีบให้ IV Dantrolene!' }
        ]
      }
    ],
    'anes-nmba': [
      {
        id: 'succinylcholine', name: 'Succinylcholine (Depolarizing)', short: 'Succinylcholine',
        aliases: ['succinylcholine', 'suxamethonium'],
        haloColor: '#ef4444', accessory: 'bolt',
        mechBrief: 'จับ Nicotinic receptor ทำให้เกิด Depolarization ค้าง (กล้ามเนื้อกระตุกก่อนแล้วอ่อนปวกเปียก)',
        use: 'Rapid Sequence Intubation (RSI) ที่ต้องการใส่ท่อเร็วที่สุด (45–60 วินาที หมดฤทธิ์ไว ~5–10 นาที)',
        pearls: 'ห้ามเด็ดขาดในแผลไฟไหม้ >24 ชม., อัมพาต/บาดเจ็บไขสันหลัง, Crush injury, K⁺ สูง (ทำ K⁺ พุ่งหัวใจหยุดเต้น!) + เสี่ยง Malignant Hyperthermia!',
        emblems: [
          { type: 'potassium', title: 'Life-Threatening Hyperkalemia!', desc: 'ห้ามในไฟไหม้/อัมพาต/ไตวาย K⁺ สูง เพราะปล่อย K⁺ ทะลักจากกล้ามเนื้อ!' },
          { type: 'thermo', title: 'Malignant Hyperthermia!', desc: 'ไข้สูงตัวแข็งในคนกลายพันธุ์ RYR1 แก้ด้วย Dantrolene!' }
        ],
        doctorCards: ['ren-electrolyte']
      },
      {
        id: 'rocuronium', name: 'Rocuronium / Vecuronium (Non-depolarizing)', short: 'Rocuronium',
        aliases: ['rocuronium', 'vecuronium'],
        haloColor: '#38bdf8', accessory: 'shield',
        mechBrief: 'Competitive antagonist บล็อก Nicotinic receptor ที่ NMJ โดยไม่กระตุ้นกล้ามเนื้อก่อน',
        use: 'RSI ปลอดภัย (ไม่ทำ K⁺ พุ่ง!) และหย่อนกล้ามเนื้อระหว่างผ่าตัด',
        pearls: 'แก้ฤทธิ์ได้เร็วมากด้วย Sugammadex (ดักจับ Rocuronium ตรง ๆ!) หรือ Neostigmine + Atropine',
        emblems: [
          { type: 'lungs', title: 'Prolonged Apnea (แก้ด้วย Sugammadex)', desc: 'ต้องช่วยหายใจตลอดและแก้ฤทธิ์ก่อนถอดท่อ' }
        ]
      },
      {
        id: 'cisatracurium', name: 'Cisatracurium (Hofmann)', short: 'Cisatracurium',
        aliases: ['cisatracurium', 'atracurium'],
        haloColor: '#10b981', accessory: 'leaf',
        mechBrief: 'Non-depolarizing NMBA ที่สลายตัวเองอัตโนมัติในเลือดตามอุณหภูมิ/pH (Hofmann elimination)',
        use: 'DOC หย่อนกล้ามเนื้อในผู้ป่วยไตวายและตับวายรุนแรง, Severe ARDS ใน ICU',
        pearls: 'ไม่ต้องพึ่งตับหรือไตในการขับออก และไม่หลั่ง Histamine (ความดันนิ่งมาก!)',
        emblems: [
          { type: 'shield', title: 'Organ-Independent (Safe in Renal/Liver Failure)', desc: 'ปลอดภัยที่สุดในผู้ป่วย ICU ที่ตับและไตล้มเหลว' }
        ],
        doctorCards: ['rs-ptx-ards', 'ren-aki']
      }
    ],
    'repro-tocolytic': [
      {
        id: 'toc-nifedipine', name: 'Nifedipine (CCB)', short: 'Nifedipine',
        aliases: ['nifedipine'],
        haloColor: '#10b981', accessory: 'crown',
        mechBrief: 'บล็อก L-type Ca²⁺ channel บนกล้ามเนื้อมดลูก → ลด Ca²⁺ ในเซลล์ทำให้มดลูกคลายตัว',
        use: '1st-line Tocolytic ยับยั้งการเจ็บครรภ์คลอดก่อนกำหนด (ยืดเวลา 48 ชม. เพื่อให้ Steroid กระตุ้นปอดทารก)',
        pearls: 'ประสิทธิภาพดีและ SE น้อยสุดในกลุ่ม · ห้ามใช้ร่วมกับ MgSO₄ ใกล้ชิดเกินไป (เสี่ยงความดันตกและกดประสาทกล้ามเนื้อ!)',
        emblems: [
          { type: 'heart', title: 'Hypotension / Flushing / Headache', desc: 'ความดันตก หน้าแดง ปวดหัว ระวังเมื่อให้คู่ MgSO₄' }
        ]
      },
      {
        id: 'toc-terbutaline', name: 'Terbutaline (β2-Agonist)', short: 'Terbutaline',
        aliases: ['terbutaline'],
        haloColor: '#f472b6', accessory: 'bolt',
        mechBrief: 'กระตุ้น β2 receptor เพิ่ม cAMP ในกล้ามเนื้อมดลูกทำให้คลายตัว',
        use: 'ยับยั้งการหดรัดตัวมดลูกระยะสั้น (≤48 ชม.) หรือแก้ Uterine tachysystole ฉุกเฉิน',
        pearls: 'ห้ามใช้เกิน 48 ชม.! เสี่ยงน้ำท่วมปอด (Pulmonary edema) ใจสั่น น้ำตาลพุ่ง และ K⁺ ต่ำในแม่!',
        emblems: [
          { type: 'heart', title: 'Tachycardia / Pulmonary Edema!', desc: 'ชีพจรแม่เต้นเร็วและน้ำท่วมปอดได้ ห้ามใช้ในแม่เป็นโรคหัวใจ/ไทรอยด์' },
          { type: 'potassium', title: 'Hyperglycemia & Hypokalemia', desc: 'น้ำตาลพุ่งและโพแทสเซียมต่ำ' }
        ]
      },
      {
        id: 'toc-indomethacin', name: 'Indomethacin (COX Inhibitor)', short: 'Indomethacin',
        aliases: ['indomethacin'],
        haloColor: '#f59e0b', accessory: 'hourglass',
        mechBrief: 'ยับยั้ง COX ลดการสร้าง Prostaglandin ที่กระตุ้นการหดรัดตัวมดลูก',
        use: 'Tocolytic เฉพาะอายุครรภ์ < 32 สัปดาห์ (ระยะสั้น ≤48 ชม.)',
        pearls: 'กฎเหล็กออกสอบ OB: ห้ามใช้เมื่ออายุครรภ์ ≥ 32 สัปดาห์! เพราะทำให้ Ductus Arteriosus ทารกปิดก่อนกำหนด (Premature PDA closure) + น้ำคร่ำน้อย!',
        emblems: [
          { type: 'preg', title: 'Premature PDA Closure (ห้าม ≥32 wk!)', desc: 'ทำเส้นเลือด PDA ปิดในครรภ์และลดน้ำคร่ำ (Oligohydramnios)!' }
        ]
      },
      {
        id: 'toc-atosiban', name: 'Atosiban (Oxytocin Antagonist)', short: 'Atosiban',
        aliases: ['atosiban'],
        haloColor: '#38bdf8', accessory: 'shield',
        mechBrief: 'แย่งจับตัวรับ Oxytocin บนกล้ามเนื้อมดลูกโดยตรง',
        use: 'Tocolytic ทางเลือกในแม่ที่เป็นโรคหัวใจหรือมีข้อห้ามต่อ Nifedipine/Terbutaline',
        pearls: 'จำเพาะต่อมดลูกสูงมาก ผลข้างเคียงต่อหัวใจและแม่น้อยที่สุด (ข้อจำกัดคือราคาสูง)',
        emblems: [
          { type: 'gut', title: 'Mild Nausea / Headache', desc: 'ผลข้างเคียงน้อยมากเมื่อเทียบกับกลุ่มอื่น' }
        ]
      }
    ],
    'repro-gonadotropin': [
      {
        id: 'gonadotropins', name: 'Gonadotropins (FSH / LH / hCG)', short: 'FSH/LH/hCG',
        aliases: ['fsh', 'hcg', 'gonadotropin', 'follitropin'],
        haloColor: '#f472b6', accessory: 'star',
        mechBrief: 'ฮอร์โมนกระตุ้นรังไข่โดยตรงให้ฟองไข่โตหลายใบ (FSH) และตกไข่ (hCG เลียนแบบ LH surge)',
        use: 'กระตุ้นไข่ทำเด็กหลอดแก้ว (IVF/ART) และภาวะมีบุตรยากจาก Hypogonadotropic hypogonadism',
        pearls: 'เสี่ยง Ovarian Hyperstimulation Syndrome (OHSS — ท้องมาน น้ำท่วมปอด เลือดข้น!) และครรภ์แฝดสูง!',
        emblems: [
          { type: 'preg', title: 'OHSS & Multiple Gestation!', desc: 'รังไข่โต บวมน้ำ ท้องมาน เลือดข้นเสี่ยงลิ่มเลือด และครรภ์แฝด' }
        ],
        doctorCards: ['pcos']
      },
      {
        id: 'gnrh-analog', name: 'GnRH Analogs (Leuprolide)', short: 'Leuprolide',
        aliases: ['leuprolide', 'gnrh', 'goserelin'],
        haloColor: '#a855f7', accessory: 'hourglass',
        mechBrief: 'ให้แบบต่อเนื่อง (Continuous) → กดตัวรับ GnRH (Down-regulation) ทำให้ FSH/LH และฮอร์โมนเพศตกฮวบ!',
        use: 'Endometriosis, Uterine Fibroids, มะเร็งต่อมลูกหมาก, วัยแรกรุ่นก่อนวัย (Precocious puberty)',
        pearls: 'จำหลักสำคัญ: ให้เป็นจังหวะ (Pulsatile) = กระตุ้น · ให้ต่อเนื่อง (Continuous) = กด! ช่วง 1–2 สัปดาห์แรกมี "Flare" จึงต้องให้ยาต้านแอนโดรเจนกันก่อนในมะเร็งต่อมลูกหมาก',
        emblems: [
          { type: 'marrow', title: 'Hot Flashes & Osteoporosis', desc: 'อาการวัยทองเทียมและกระดูกบางเมื่อใช้นาน >6 เดือน' }
        ],
        doctorCards: ['msk-osteo']
      }
    ]
  };

  // Merge enrichment into window.PHARMAMON_DATA.PHARMAMONS
  D.PHARMAMONS.forEach(p => {
    if (MECH_BRIEF[p.id]) p.mechBrief = MECH_BRIEF[p.id];
    if (DOCTOR_LINKS[p.id]) p.doctorCards = DOCTOR_LINKS[p.id];
    if (MULTI_FORMS[p.id]) p.forms = MULTI_FORMS[p.id];
  });
})();
