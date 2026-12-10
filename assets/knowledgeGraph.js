/* NLE Textbook — Unified Medical Knowledge Graph (Layer 1: Cross-World Index + Layer 2: Deep-Dive Bar) */
(function () {
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  const WORLDS = [
    { kind: 'pokedrug', label: 'Pokedrug (304 ยา)',       href: '#/pokedrug',  badge: '💊', kw: 'pokedrug pharmamon ยา pharmacology โปเกม่อน cyp' },
    { kind: 'doctor',   label: 'Doctor Mode (82 โรค)',     href: '#/doctor',    badge: '🩺', kw: 'doctor mode คนไข้ diagnosis cutpoint tx patho' },
    { kind: 'raydie',   label: 'Raydie (198 ฟิล์ม)',       href: '#/raydie',    badge: '🩻', kw: 'raydie xray ct mri ultrasound imaging รังสี ฟิล์ม' },
    { kind: 'single',   label: 'Single (หัวใจ CVS)',       href: '#/single',    badge: '❤️', kw: 'single heart cvs ecg mi murmur chd หัวใจ หลอดเลือด' },
    { kind: 'alveole',  label: 'Alveole (ปอด RS)',         href: '#/alveole',   badge: '🫁', kw: 'alveole lung resp pft abg asthma copd ปอด หายใจ' },
    { kind: 'ten',      label: 'TEN Brain (สมอง Neuro)',   href: '#/ten',       badge: '🧠', kw: 'ten brain neuro stroke cranial nerve cord สมอง ประสาท' },
    { kind: 'kissnie',  label: 'Kissnie (ไต Nephron)',     href: '#/kissnie',   badge: '💧', kw: 'kissnie renal kidney nephron raas diuretic ไต ปัสสาวะ' },
    { kind: 'binge',    label: 'Binge (GI & ตับ)',         href: '#/binge',     badge: '🍽️', kw: 'binge gi liver hbv lft cirrhosis ibd ทางเดินอาหาร ตับ' },
    { kind: 'babie',    label: 'Babie (Repro & Embryo)',   href: '#/babie',     badge: '🌸', kw: 'babie repro embryo obgyn pregnancy สืบพันธุ์ ท้อง' },
    { kind: 'thebone',  label: 'The Bone (กระดูก MSK)',    href: '#/bone',      badge: '🦴', kw: 'bone msk ortho fracture tumor กระดูก ข้อ กล้ามเนื้อ' },
    { kind: 'ariel',    label: 'Ariel (ปรสิต Parasit)',    href: '#/ariel',     badge: '🦠', kw: 'ariel parasite malaria worm helminth ปรสิต พยาธิ' },
    { kind: 'defizuzy', label: 'Defizuzy (วิตามิน/แร่ธาตุ)',href: '#/defizuzy',  badge: '🍓', kw: 'defizuzy vitamin mineral nutrition วิตามิน แร่ธาตุ ขาดสารอาหาร' },
    { kind: 'survival', label: 'Survival (กับดักก่อนสอบ)', href: '#/survival',  badge: '⚡', kw: 'survival trap high yield กับดัก ก่อนสอบ' },
    { kind: 'meq',      label: '12 — Search × Approach',   href: '#/12',        badge: '🔎', kw: '12 meq trail pubmed search approach สืบค้น' }
  ];

  // Unified Medical Concepts linking Textbook Chapters, Doctor Mode, Pokedrug (304 drugs), Raydie, Atlases & Survival
  const CONCEPTS = [
    // --- CVS (B7) ---
    { id: 'htn', title: 'Hypertension (HTN)', th: 'ความดันโลหิตสูง', ch: 'b7', doctor: ['cv-htn'],
      drugs: ['cvs-enalapril','cvs-losartan','cvs-amlodipine','renal-hctz','renal-indapamide','cvs-labetalol','cvs-nifedipine','cvs-methyldopa','cvs-hydralazine','cvs-prazosin','cvs-nitroprusside'],
      raydie: 'cvs', atlas: { kind: 'single', label: 'Single (CVS)' }, survival: 'b7', aliases: 'ความดันสูง bp crisis preeclampsia' },
    { id: 'hf', title: 'Heart Failure (HFrEF / Pulmonary Edema)', th: 'หัวใจล้มเหลว / น้ำท่วมปอด', ch: 'b7', doctor: ['cv-hf'],
      drugs: ['cvs-arni','cvs-enalapril','cvs-valsartan','cvs-metoprolol','cvs-bisoprolol','cvs-carvedilol','renal-spironolactone','renal-eplerenone','sglt2i','renal-furosemide','renal-torsemide','cvs-digoxin','cvs-ivabradine','cvs-ntg','dobutamine'],
      raydie: 'cvs', atlas: { kind: 'single', label: 'Single (CVS)' }, survival: 'b7', aliases: 'chf hfref gdmt น้ำท่วมปอด' },
    { id: 'acs', title: 'ACS / Myocardial Infarction (STEMI / NSTEMI)', th: 'กล้ามเนื้อหัวใจขาดเลือดเฉียบพลัน', ch: 'b7', doctor: ['cv-acs'],
      drugs: ['cvs-aspirin','cvs-clopidogrel','cvs-ticagrelor','cvs-ufh','cvs-enoxaparin','cvs-ntg','cvs-metoprolol','cvs-statins','cvs-enalapril','morphine'],
      raydie: 'cvs', atlas: { kind: 'single', label: 'Single (CVS)' }, survival: 'b7', aliases: 'mi stemi nstemi angina เจ็บหน้าอก ecg' },
    { id: 'af', title: 'Atrial Fibrillation & Arrhythmias (AF / SVT / VT)', th: 'หัวใจเต้นผิดจังหวะ', ch: 'b7', doctor: ['cv-af'],
      drugs: ['cvs-metoprolol','cvs-diltiazem','cvs-verapamil','cvs-digoxin','cvs-amiodarone','cvs-adenosine','cvs-flecainide','cvs-warfarin','cvs-doacs','cvs-dabigatran'],
      raydie: 'cvs', atlas: { kind: 'single', label: 'Single (CVS)' }, survival: 'b7', aliases: 'afib psvt svt vt vf arrhythmia' },
    { id: 'dyslipidemia', title: 'Dyslipidemia & Atherosclerosis', th: 'ไขมันในเลือดสูง', ch: 'b7', doctor: ['cv-lipid'],
      drugs: ['cvs-statins','cvs-ezetimibe','cvs-fenofibrate'],
      raydie: 'cvs', atlas: { kind: 'single', label: 'Single (CVS)' }, survival: 'b7', aliases: 'ldl triglyceride statin ไขมันสูง' },
    { id: 'ie', title: 'Infective Endocarditis (IE)', th: 'เยื่อบุหัวใจอักเสบติดเชื้อ', ch: 'b7', doctor: ['cv-ie'],
      drugs: ['pen-g','cloxacillin','cefazolin','vanco','gentamicin','ceftriaxone'],
      raydie: 'cvs', atlas: { kind: 'single', label: 'Single (CVS)' }, survival: 'b7', aliases: 'endocarditis mssa mrsa strep viridans' },

    // --- RESPIRATORY (B6 / KT-RS) ---
    { id: 'asthma', title: 'Asthma', th: 'โรคหอบหืด', ch: 'b6', doctor: ['rs-asthma'],
      drugs: ['salbutamol','terbutaline','formoterol','salmeterol','budesonide','fluticasone','beclomethasone','resp-montelukast','theophylline','prednisolone','resp-epinephrine'],
      raydie: 'chest', atlas: { kind: 'alveole', label: 'Alveole (ปอด)' }, survival: 'b6', aliases: 'หอบหืด mart ics saba laba' },
    { id: 'copd', title: 'COPD', th: 'โรคปอดอุดกั้นเรื้อรัง', ch: 'b6', doctor: ['rs-copd'],
      drugs: ['ipratropium','tiotropium','salbutamol','formoterol','budesonide','azithromycin','prednisolone'],
      raydie: 'chest', atlas: { kind: 'alveole', label: 'Alveole (ปอด)' }, survival: 'b6', aliases: 'ถุงลมโป่งพอง lama sama pft' },
    { id: 'cap', title: 'Pneumonia (CAP / HAP / VAP)', th: 'ปอดอักเสบติดเชื้อ', ch: 'b6', doctor: ['rs-cap'],
      drugs: ['amoxicillin','ceftriaxone','azithromycin','clarithromycin','doxycycline','levofloxacin','moxifloxacin','cefepime','meropenem','vanco','linezolid','oseltamivir','paxlovid'],
      raydie: 'chest', atlas: { kind: 'alveole', label: 'Alveole (ปอด)' }, survival: 'b6', aliases: 'ปอดบวม ปอดอักเสบ atypical' },
    { id: 'pe', title: 'Pulmonary Embolism & DVT (VTE)', th: 'ลิ่มเลือดอุดตันปอด / ขา', ch: 'b6', doctor: ['rs-pe'],
      drugs: ['cvs-ufh','cvs-enoxaparin','cvs-doacs','cvs-dabigatran','cvs-warfarin'],
      raydie: 'chest', atlas: { kind: 'alveole', label: 'Alveole (ปอด)' }, survival: 'b6', aliases: 'vte dvt pe ลิ่มเลือดอุดปอด' },
    { id: 'ptx-ards', title: 'Pneumothorax / Pleural Effusion / ARDS', th: 'ลมรั่วเยื่อหุ้มปอด / น้ำในเยื่อหุ้มปอด', ch: 'b6', doctor: ['rs-ptx-ards','rs-effusion'],
      drugs: ['renal-furosemide','dexamethasone','remdesivir'],
      raydie: 'chest', atlas: { kind: 'alveole', label: 'Alveole (ปอด)' }, survival: 'b6', aliases: 'pneumothorax effusion ards light criteria' },

    // --- NEURO & PSYCH (B3) ---
    { id: 'stroke', title: 'Stroke (AIS / ICH / SAH / EDH / SDH)', th: 'โรคหลอดเลือดสมอง / เลือดออกในสมอง', ch: 'b3', doctor: ['neuro-ais','neuro-ich','neuro-sah','neuro-edhsdh'],
      drugs: ['cvs-aspirin','cvs-clopidogrel','cvs-statins','cvs-labetalol','renal-mannitol'],
      raydie: 'neuro', atlas: { kind: 'ten', label: 'TEN Brain (สมอง)' }, survival: 'b3', aliases: 'ais ich sah edh sdh อัมพฤกษ์ เส้นเลือดสมอง' },
    { id: 'meningitis', title: 'CNS Infections (Bacterial / Viral / TB / Crypto Meningitis)', th: 'เยื่อหุ้มสมองอักเสบ', ch: 'b3', doctor: ['neuro-bacmen','neuro-viralmen','neuro-tbmen','neuro-crypto'],
      drugs: ['ceftriaxone','vanco','ampicillin','dexamethasone','acyclovir','tb-inh','tb-rif','tb-pza','tb-emb','ampho-b','flucyto','fluconazole'],
      raydie: 'neuro', atlas: { kind: 'ten', label: 'TEN Brain (สมอง)' }, survival: 'b3', aliases: 'เยื่อหุ้มสมอง listeria cryptococcus hsv' },
    { id: 'seizure', title: 'Seizure & Status Epilepticus', th: 'โรคลมชัก / ชักต่อเนื่อง', ch: 'b3', doctor: ['neuro-status','neuro-febrile'],
      drugs: ['diazepam','lorazepam','midazolam','cns-phenytoin','cns-valproate','cns-lev','cns-cbz','cns-lamo','cns-phenobarb'],
      raydie: 'neuro', atlas: { kind: 'ten', label: 'TEN Brain (สมอง)' }, survival: 'b3', aliases: 'epilepsy aed ชัก กันชัก' },
    { id: 'parkinson', title: 'Parkinson Disease & Movement Disorders', th: 'โรคพาร์กินสัน', ch: 'b3', doctor: ['neuro-parkinson'],
      drugs: ['levodopa','carbidopa','quetiapine','cvs-propranolol'],
      raydie: 'neuro', atlas: { kind: 'ten', label: 'TEN Brain (สมอง)' }, survival: 'b3', aliases: 'พาร์กินสัน มือสั่น dopamine' },
    { id: 'psych', title: 'Depression · Bipolar · Schizophrenia · Anxiety', th: 'โรคจิตเวช (ซึมเศร้า ไบโพลาร์ จิตเภท)', ch: 'b3', doctor: ['neuro-dementia'],
      drugs: ['fluoxetine','sertraline','escitalopram','venlafaxine','duloxetine','cns-lithium','cns-valproate','cns-lamo','haloperidol','risperidone','olanzapine','quetiapine','clozapine','alprazolam','diazepam'],
      raydie: 'neuro', atlas: { kind: 'ten', label: 'TEN Brain (สมอง)' }, survival: 'b3', aliases: 'mdd bipolar schizophrenia ssri antipsychotic' },
    { id: 'mg-gbs', title: 'Myasthenia Gravis / GBS / Spinal Cord', th: 'กล้ามเนื้ออ่อนแรง MG / GBS / ไขสันหลัง', ch: 'b3', doctor: ['neuro-mg','neuro-gbs','neuro-cord','neuro-bells'],
      drugs: ['prednisolone','azathioprine','mmf'],
      raydie: 'spine', atlas: { kind: 'ten', label: 'TEN Brain (สมอง)' }, survival: 'b3', aliases: 'mg gbs cord bells palsy ไขสันหลัง' },

    // --- RENAL & ELECTROLYTES (B9) ---
    { id: 'aki-ckd', title: 'AKI / CKD / Dialysis / CKD-MBD', th: 'ไตวายเฉียบพลัน & ไตเสื่อมเรื้อรัง', ch: 'b9', doctor: ['ren-aki','ren-ckd'],
      drugs: ['renal-furosemide','renal-sevelamer','renal-calcitriol','epoetin','darbepoetin','sglt2i','cvs-enalapril','cvs-losartan'],
      raydie: 'uro', atlas: { kind: 'kissnie', label: 'Kissnie (ไต)' }, survival: 'b9', aliases: 'ไตวาย ckd aki ckd-mbd anemia' },
    { id: 'electrolytes', title: 'Hyperkalemia · Hyponatremia (SIADH) · Acid-Base', th: 'เกลือแร่ผิดปกติ (K⁺ สูง / Na⁺ ต่ำ)', ch: 'b9', doctor: ['ren-electrolyte'],
      drugs: ['ca-gluconate','insulin','salbutamol','nahco3','renal-furosemide','renal-kayexalate','renal-tolvaptan','renal-hctz','renal-spironolactone','renal-amiloride'],
      raydie: 'uro', atlas: { kind: 'kissnie', label: 'Kissnie (ไต)' }, survival: 'b9', aliases: 'hyperkalemia hyponatremia siadh ods k+ na+' },
    { id: 'gn-nephrotic', title: 'Nephrotic & Nephritic Syndrome (AGN)', th: 'ไตอักเสบ & ไตโปรตีนรั่ว', ch: 'b9', doctor: ['ren-nephrotic','ren-agn'],
      drugs: ['prednisolone','tacrolimus','cyclosporine','mmf','renal-furosemide','cvs-enalapril'],
      raydie: 'uro', atlas: { kind: 'kissnie', label: 'Kissnie (ไต)' }, survival: 'b9', aliases: 'nephrotic agn gn บวม ไข่ขาวรั่ว' },
    { id: 'uti', title: 'UTI & Pyelonephritis', th: 'ทางเดินปัสสาวะอักเสบ / กรวยไตอักเสบ', ch: 'b9', doctor: ['ped-uti'],
      drugs: ['fosfo','tmpsmx','ciprofloxacin','levofloxacin','ceftriaxone','amoxicillin','ertapenem'],
      raydie: 'uro', atlas: { kind: 'kissnie', label: 'Kissnie (ไต)' }, survival: 'b9', aliases: 'uti cystitis pyelonephritis กระเพาะปัสสาวะอักเสบ' },

    // --- GI & HEPATOBILIARY (B8) ---
    { id: 'pud-ugib', title: 'GERD / Peptic Ulcer / UGIB / H. pylori', th: 'กรดไหลย้อน / แผลกระเพาะ / เลือดออกทางเดินอาหาร', ch: 'b8', doctor: ['gi-ugib'],
      drugs: ['omeprazole','esomeprazole','pantoprazole','lansoprazole','famotidine','cimetidine','al-oh','mg-oh','ca-co3','sucralfate','bismuth','gi-misoprostol','amoxicillin','clarithromycin','metro'],
      raydie: 'gi', atlas: { kind: 'binge', label: 'Binge (GI & ตับ)' }, survival: 'b8', aliases: 'pud ugib gerd h.pylori แผลกระเพาะ อาเจียนเป็นเลือด' },
    { id: 'cirrhosis', title: 'Cirrhosis · Ascites · Varices · Hepatic Encephalopathy', th: 'ตับแข็ง / ท้องมาน / เส้นเลือดขอดหลอดอาหาร / ซึมจากตับ', ch: 'b8', doctor: ['gi-cirrhosis'],
      drugs: ['lactulose','rifaximin','octreotide','terlipressin','cvs-carvedilol','cvs-propranolol','renal-spironolactone','renal-furosemide','ceftriaxone'],
      raydie: 'gi', atlas: { kind: 'binge', label: 'Binge (GI & ตับ)' }, survival: 'b8', aliases: 'ตับแข็ง ascites variceal he sbp' },
    { id: 'hepatitis', title: 'Hepatitis & Drug-Induced Liver Injury (Paracetamol)', th: 'ตับอักเสบ & พิษตับจากพาราเซตามอล', ch: 'b8', doctor: ['gi-hepatitis'],
      drugs: ['cns-pcm','er-nac','udca','cholestyramine'],
      raydie: 'gi', atlas: { kind: 'binge', label: 'Binge (GI & ตับ)' }, survival: 'b8', aliases: 'hbv hcv hepatitis ตับอักเสบ พารา nac' },
    { id: 'ibd-diarrhea', title: 'IBD (UC / Crohn) & Acute Diarrhea', th: 'ลำไส้อักเสบเรื้อรัง & ท้องเสียเฉียบพลัน', ch: 'b8', doctor: ['gi-ibd','ped-diarrhea'],
      drugs: ['mesalamine','oral-budesonide','sulfasalazine','azathioprine','tnf-i','ors','loperamide','ondansetron','metoclopramide','domperidone','hyoscine','peg'],
      raydie: 'gi', atlas: { kind: 'binge', label: 'Binge (GI & ตับ)' }, survival: 'b8', aliases: 'ibd uc crohn diarrhea ท้องเสีย ท้องผูก' },
    { id: 'pancreatitis-append', title: 'Acute Pancreatitis & Appendicitis', th: 'ตับอ่อนอักเสบ & ไส้ติ่งอักเสบ', ch: 'b8', doctor: ['gi-pancreatitis','gi-appendicitis'],
      drugs: ['morphine','ceftriaxone','metro','cefoxitin','erta'],
      raydie: 'gi', atlas: { kind: 'binge', label: 'Binge (GI & ตับ)' }, survival: 'b8', aliases: 'pancreatitis appendicitis ไส้ติ่ง ตับอ่อน' },

    // --- ENDOCRINE & REPRO (B10 / KT-REPRO) ---
    { id: 'diabetes', title: 'Diabetes Mellitus & DKA / HHS', th: 'เบาหวาน & ภาวะเลือดเป็นกรด DKA', ch: 'b10', doctor: ['diabetes-dka'],
      drugs: ['insulin','metformin','sulfonylurea','sglt2i','glp1ra','gabapentinoids'],
      raydie: 'gi', atlas: { kind: 'defizuzy', label: 'Defizuzy (Metabolic)' }, survival: 'b10', aliases: 'dm dka hhs เบาหวาน น้ำตาลสูง' },
    { id: 'thyroid', title: 'Hyperthyroidism (Graves/Storm) & Hypothyroidism', th: 'ไทรอยด์เป็นพิษ & ไทรอยด์ต่ำ', ch: 'b10', doctor: ['hyperthyroidism-graves','hypothyroidism'],
      drugs: ['methimazole','ptu','cvs-propranolol','endo-t4','hydrocortisone'],
      raydie: 'hn', atlas: { kind: 'defizuzy', label: 'Defizuzy' }, survival: 'b10', aliases: 'thyroid graves storm hypothyroid ไทรอยด์' },
    { id: 'adrenal', title: 'Cushing Syndrome & Adrenal Insufficiency', th: 'คุชชิง & ต่อมหมวกไตล้มเหลว', ch: 'b10', doctor: ['cushings-syndrome'],
      drugs: ['hydrocortisone','prednisolone','dexamethasone'],
      raydie: 'gi', atlas: { kind: 'defizuzy', label: 'Defizuzy' }, survival: 'b10', aliases: 'cushing addison steroid ต่อมหมวกไต' },
    { id: 'obgyn', title: 'Preeclampsia · PPH · Contraception · PCOS · Preterm', th: 'ครรภ์เป็นพิษ · ตกเลือดหลังคลอด · ยาคุม · PCOS', ch: 'kt-repro', doctor: ['preeclampsia','pcos'],
      drugs: ['repro-mgso4','cvs-labetalol','cvs-nifedipine','cvs-hydralazine','cvs-methyldopa','oxytocin','methylergonovine','repro-cocs','pop-implant','dmpa','ec-pill','clomiphene','letrozole','toc-nifedipine','toc-atosiban','renal-spironolactone'],
      raydie: 'uro', atlas: { kind: 'babie', label: 'Babie (Repro)' }, survival: 'kt-repro', aliases: 'preeclampsia eclampsia pph pcos cocs ท้อง สูติ' },

    // --- MSK, IMMUNO & ORTHO (B5 / KT-MSK) ---
    { id: 'gout', title: 'Gout & CPPD', th: 'โรคเกาต์ & เกาต์เทียม', ch: 'b5', doctor: ['msk-gout','msk-cppd'],
      drugs: ['msk-colchicine','allopurinol','febuxostat','probenecid','benzbromarone','msk-indomethacin','msk-naproxen','msk-etoricoxib','prednisolone','cvs-losartan'],
      raydie: 'limb', atlas: { kind: 'thebone', label: 'The Bone (กระดูก)' }, survival: 'b5', aliases: 'gout cppd uric เกาต์ ยูริก' },
    { id: 'ra-sle', title: 'RA · SLE · Vasculitis · Ankylosing Spondylitis', th: 'รูมาตอยด์ / SLE / โรคแพ้ภูมิตัวเอง', ch: 'b5', doctor: ['msk-ra','msk-sle','msk-as','msk-psa','msk-gca','msk-anca','msk-ssc','msk-dmpm'],
      drugs: ['msk-mtx','msk-hcq','sulfasalazine','leflunomide','tnf-i','rituximab','mmf','azathioprine','tacrolimus','cyclosporine','prednisolone','msk-celecoxib'],
      raydie: 'limb', atlas: { kind: 'thebone', label: 'The Bone (กระดูก)' }, survival: 'b5', aliases: 'ra sle lupus vasculitis dmard ภูมิแพ้ตัวเอง' },
    { id: 'osteo-oa', title: 'Osteoporosis · Rickets · Osteoarthritis · HNP', th: 'กระดูกพรุน / ข้อเสื่อม / หมอนรองกระดูกทับเส้น', ch: 'b5', doctor: ['msk-osteo','msk-rickets','msk-oa','msk-hnp'],
      drugs: ['alendronate','zoledronic','renal-calcitriol','msk-ibuprofen','msk-celecoxib','top-diclofenac','gabapentinoids','amitriptyline','orphenadrine','baclofen'],
      raydie: 'spine', atlas: { kind: 'thebone', label: 'The Bone (กระดูก)' }, survival: 'b5', aliases: 'osteoporosis oa hnp rickets กระดูกพรุน ปวดหลัง' },
    { id: 'septic-necfasc', title: 'Septic Arthritis & Necrotizing Fasciitis', th: 'ข้ออักเสบติดเชื้อ & เนื้อเน่ากินเนื้อ', ch: 'b5', doctor: ['msk-septic','msk-necfasc','msk-compartment'],
      drugs: ['vanco','cloxacillin','cefazolin','ceftriaxone','clinda','linezolid','meropenem'],
      raydie: 'limb', atlas: { kind: 'thebone', label: 'The Bone (กระดูก)' }, survival: 'b5', aliases: 'septic arthritis necrotizing fasciitis mrsa' },

    // --- HEME & ID (B4 / KT-PARASIT) ---
    { id: 'anemia', title: 'Anemia (IDA · Thalassemia · Megaloblastic · Hemolytic)', th: 'ภาวะโลหิตจาง', ch: 'b7', doctor: ['heme-ida-thal','heme-megaloblastic','heme-hemolytic','heme-itp'],
      drugs: ['oral-iron','iv-iron','folic-acid','vit-b12','epoetin','prednisolone'],
      raydie: 'limb', atlas: { kind: 'defizuzy', label: 'Defizuzy (วิตามิน/ธาตุเหล็ก)' }, survival: 'b7', aliases: 'anemia ida b12 folate ซีด โลหิตจาง' },
    { id: 'sepsis-fn', title: 'Sepsis · Septic Shock · Febrile Neutropenia', th: 'ติดเชื้อในกระแสเลือด & เม็ดเลือดขาวต่ำมีไข้', ch: 'b7', doctor: ['id-sepsis','heme-leukemia-fn'],
      drugs: ['norepinephrine','vasopressin','cefepime','meropenem','vanco','ctol-tazo','caz-avi','sul-durlo','colistin-e','filgrastim','pegfilgrastim','caspofungin'],
      raydie: 'chest', atlas: { kind: 'single', label: 'Single (Shock)' }, survival: 'b7', aliases: 'sepsis shock fn febrile neutropenia cre crab' },
    { id: 'tb-hiv', title: 'Tuberculosis (TB) & HIV / Opportunistic Infections', th: 'วัณโรค & เอชไอวี', ch: 'b6', doctor: ['id-tb','id-hiv'],
      drugs: ['tb-inh','tb-rif','tb-pza','tb-emb','beda','tdf-taf','abacavir','efavirenz','dolutegravir','tmpsmx','pyrimethamine','ganciclovir','ampho-b','fluconazole'],
      raydie: 'chest', atlas: { kind: 'alveole', label: 'Alveole (TB ปอด)' }, survival: 'b6', aliases: 'tb hiv aids pcp toxo cmv วัณโรค' },
    { id: 'tropical-parasit', title: 'Malaria · Dengue · Helminths (Tropical & Parasites)', th: 'มาลาเรีย · ไข้เลือดออก · พยาธิ', ch: 'kt-parasit', doctor: ['id-tropical','id-dengue'],
      drugs: ['artesunate','primaquine','albendazole','ivermectin','praziquantel','doxycycline','cns-pcm'],
      raydie: 'gi', atlas: { kind: 'ariel', label: 'Ariel (ปรสิต)' }, survival: 'kt-parasit', aliases: 'malaria dengue parasite worm มาลาเรีย พยาธิ ไข้เลือดออก' },
    { id: 'derm-eye', title: 'Dermatology (Acne/Eczema) & Glaucoma / Eye', th: 'ผิวหนัง & ต้อหิน/จักษุ', ch: 'b4', doctor: [],
      drugs: ['clobetasol','betamethasone','top-hydrocortisone','top-retinoid','isotretinoin','top-cni','bpo','latanoprost','timolol','brimonidine','acetazolamide','pilocarpine','tropicamide'],
      raydie: 'hn', atlas: { kind: 'defizuzy', label: 'Defizuzy (ผิวหนัง/วิตามิน A)' }, survival: 'b4', aliases: 'acne eczema glaucoma สิว ผื่น ต้อหิน ตา' },
    { id: 'er-tox', title: 'ER Antidotes · Anaphylaxis · Anesthesia', th: 'ยาต้านพิษฉุกเฉิน · แพ้รุนแรง · วิสัญญี', ch: 'b3', doctor: ['ped-airway'],
      drugs: ['resp-epinephrine','er-nac','atropine-op','pralidoxime','naloxone','flumazenil','ca-gluconate','nahco3','lidocaine','bupivacaine','propofol','ketamine','sevoflurane','succinylcholine','rocuronium'],
      raydie: 'chest', atlas: { kind: 'alveole', label: 'Alveole (Airway)' }, survival: 'b3', aliases: 'antidote anaphylaxis overdose anesthesia ยาชา ดมยา ต้านพิษ' },
    { id: 'nutrition', title: 'Vitamin & Mineral Deficiencies (Scurvy / Malnutrition)', th: 'ขาดวิตามินและแร่ธาตุ', ch: 'b8', doctor: ['ped-scurvy','ped-malnutrition','ped-kawasaki'],
      drugs: ['folic-acid','vit-b12','oral-iron','renal-calcitriol','cvs-aspirin'],
      raydie: 'limb', atlas: { kind: 'defizuzy', label: 'Defizuzy (22 วิตามิน/แร่ธาตุ)' }, survival: 'b8', aliases: 'scurvy beriberi pellagra vitamin deficiency ขาดวิตามิน' }
  ];

  // Build O(1) bidirectional lookup tables
  const BY_DRUG = {};
  const BY_DOCTOR = {};
  const BY_CHAPTER = {};
  CONCEPTS.forEach(c => {
    (c.drugs || []).forEach(d => { (BY_DRUG[d] = BY_DRUG[d] || []).push(c); });
    (c.doctor || []).forEach(doc => { (BY_DOCTOR[doc] = BY_DOCTOR[doc] || []).push(c); });
    if (c.ch) (BY_CHAPTER[c.ch] = BY_CHAPTER[c.ch] || []).push(c);
  });

  function mergeLinks(concepts, exclude) {
    const ex = exclude || {};
    const doctors = new Set(), drugs = new Set(), raydies = new Set(), atlases = new Map(), chs = new Set(), survs = new Set();
    (concepts || []).forEach(c => {
      if (c.ch && ex.ch !== c.ch) chs.add(c.ch);
      if (c.survival && ex.survival !== c.survival) survs.add(c.survival);
      if (c.raydie && ex.raydie !== c.raydie) raydies.add(c.raydie);
      if (c.atlas && ex.atlas !== c.atlas.kind) atlases.set(c.atlas.kind, c.atlas.label);
      (c.doctor || []).forEach(id => { if (ex.doctor !== id) doctors.add(id); });
      (c.drugs || []).forEach(id => { if (ex.drug !== id) drugs.add(id); });
    });
    return {
      concepts: concepts || [],
      doctors: Array.from(doctors),
      drugs: Array.from(drugs),
      raydies: Array.from(raydies),
      atlases: Array.from(atlases.entries()).map(([kind, label]) => ({ kind, label })),
      chapters: Array.from(chs),
      survivals: Array.from(survs)
    };
  }

  function forDrug(drugId) { return mergeLinks(BY_DRUG[drugId] || [], { drug: drugId }); }
  function forDoctor(docId) { return mergeLinks(BY_DOCTOR[docId] || [], { doctor: docId }); }
  function forChapter(chId) { return mergeLinks(BY_CHAPTER[chId] || [], { ch: chId }); }

  // Layer 2: Unified Deep-Dive Link Bar HTML (1-click cross-world chips)
  function renderDeepDiveBar(links, opts) {
    if (!links) return '';
    const o = opts || {};
    const chips = [];
    if (!o.hideDoctor && links.doctors.length) {
      chips.push(`<button type="button" class="kg-chip is-doc" data-kg-open="doctor:${esc(links.doctors[0])}" title="เปิดการ์ดคนไข้ Doctor Mode">🩺 Doctor Mode (${links.doctors.length})</button>`);
    }
    if (!o.hideDrugs && links.drugs.length) {
      chips.push(`<button type="button" class="kg-chip is-drug" data-kg-open="pokedrug:${esc(links.drugs[0])}" title="เปิดการ์ดยา Pokedrug">💊 Pokedrug (${links.drugs.length} ยา)</button>`);
    }
    if (!o.hideRaydie && links.raydies.length) {
      chips.push(`<button type="button" class="kg-chip is-ray" data-kg-open="raydie:${esc(links.raydies[0])}" title="ดูภาพฟิล์มใน Raydie">🩻 ฟิล์ม Raydie</button>`);
    }
    if (!o.hideAtlas && links.atlases.length) {
      links.atlases.slice(0, 2).forEach(a => {
        chips.push(`<button type="button" class="kg-chip is-atlas" data-kg-open="${esc(a.kind)}:" title="เปิดแผนที่อวัยวะ">🗺️ ${esc(a.label)}</button>`);
      });
    }
    if (!o.hideChapter && links.chapters.length) {
      chips.push(`<button type="button" class="kg-chip is-ch" data-kg-open="ch:${esc(links.chapters[0])}" title="เปิดตำราบทที่เกี่ยวข้อง">📖 ตำรา ${esc(links.chapters[0].toUpperCase())}</button>`);
    }
    if (!o.hideSurvival && links.survivals.length) {
      chips.push(`<button type="button" class="kg-chip is-surv" data-kg-open="survival:${esc(links.survivals[0])}" title="ดูกับดักข้อสอบใน Survival">⚡ กับดัก Survival</button>`);
    }
    if (!chips.length) return '';
    return `<div class="kg-bar"><span class="kg-lbl">เชื่อมข้ามโลก:</span>${chips.join('')}</div>`;
  }

  // Layer 3: Fast multi-world search for Global Omnisearch (⌘K)
  function search(rawQ) {
    const q = String(rawQ || '').trim().toLowerCase();
    const toks = q ? q.split(/\s+/).filter(Boolean) : [];
    const match = txt => !toks.length || toks.every(t => txt.includes(t));

    const worlds = WORLDS.filter(w => match((w.label + ' ' + w.kw).toLowerCase()));
    const concepts = CONCEPTS.filter(c => {
      const hay = [c.title, c.th, c.aliases || '', c.ch || '', (c.drugs || []).join(' '), (c.doctor || []).join(' ')].join(' ').toLowerCase();
      return match(hay);
    }).slice(0, 14);

    // If Pokedrug split data is already loaded in memory, also search all 304 individual drugs!
    let drugs = [];
    if (q && window.PHARMAMON_DATA) {
      const D = (window._pokedrugSplitActive && window.POKEDRUG_SPLIT)
        ? window.POKEDRUG_SPLIT.buildSplitData(window.PHARMAMON_DATA)
        : window.PHARMAMON_DATA;
      drugs = (D.PHARMAMONS || []).filter(p => {
        const hay = [p.name, p.shortName || '', p.pkmRef || '', p.pkmDex ? ('#' + p.pkmDex) : '', p.mech || '', (p.aliases || []).join(' '), p.pearls || ''].join(' ').toLowerCase();
        return match(hay);
      }).slice(0, 12);
    }

    return { worlds: worlds.slice(0, 8), concepts, drugs };
  }

  window.NLE_KG = {
    WORLDS,
    CONCEPTS,
    forDrug,
    forDoctor,
    forChapter,
    renderDeepDiveBar,
    search
  };
})();
