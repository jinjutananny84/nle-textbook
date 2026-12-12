/* Nukie Case Lab + Order Guide dataset
 * เคสคนไข้แบบ step-by-step: อาการ → เลือกส่งตรวจ → อ่านภาพ → Management
 * และตัวช่วย "ส่งตรวจอะไรดี?" ตามคำถามทางคลินิก
 * อ้างอิงหลัก: Frank JW. Nuclear Medicine for Medical Students and Junior Doctors (2009) — ระบุหน้า (p) ไว้ในแต่ละเคส
 * เนื้อหาที่ไม่ได้มาจากหนังสือเล่มนี้จะติดป้าย supplement: true
 */
(function () {
  'use strict';

  /* step: { kind: 'order' | 'read' | 'manage', q, opts: [{ t, ok, fb }] } */
  const CASES = [
    /* ---------------- BONE ---------------- */
    {
      id: 'c_bone_mets', sys: 'bone', level: 1, ref: 'p19–23',
      title: 'ชาย 68 ปี มะเร็งต่อมลูกหมาก ปวดหลัง',
      vignette: 'ชายไทย 68 ปี เพิ่งวินิจฉัย Prostate adenocarcinoma (Gleason 8) PSA 86 ng/mL มีปวดหลังส่วนล่างเรื้อรัง 1 เดือน ตรวจระบบประสาทขาปกติ',
      facts: ['PSA 86 ng/mL', 'ALP สูงเล็กน้อย', 'Neuro exam: ปกติ'],
      view: 'bone.wb.antpost', lesion: 'bone_mets',
      steps: [
        { kind: 'order', q: 'ต้องการ staging ว่ามีกระจายไปกระดูกหรือไม่ ควรส่งตรวจอะไรก่อน?', opts: [
          { t: '99mTc-MDP Whole-body bone scan', ok: true, fb: 'ถูกต้อง: ดูได้ทั้งตัวในการฉีดครั้งเดียว และไวกว่า X-ray มาก (X-ray ต้องเสียแคลเซียม 30–50% ก่อนจึงเห็น)' },
          { t: 'Plain X-ray ทั้งตัว (Skeletal survey)', ok: false, fb: 'X-ray ไม่ไวพอในระยะแรก ใช้ดูเฉพาะจุดหลังจาก bone scan เจอแล้ว' },
          { t: '99mTc-DMSA', ok: false, fb: 'DMSA จับเปลือกไต ใช้ดู renal scar ไม่ใช่กระดูก' },
          { t: '18F-FDG PET/CT', ok: false, fb: 'Prostate CA ส่วนใหญ่โตช้า จับ FDG ไม่ดี จึงไม่ใช่ตัวเลือกแรกสำหรับ bone staging' }
        ] },
        { kind: 'read', q: 'ภาพแสดงจุด Hot spot หลายจุดกระจายไม่เป็นระเบียบตามกระดูกสันหลัง ซี่โครง เชิงกราน แปลผลอย่างไร?', opts: [
          { t: 'Multiple bone metastases', ok: true, fb: 'Random hot spots ตาม axial skeleton คือ pattern ของ mets' },
          { t: 'Rib fractures จากอุบัติเหตุ', ok: false, fb: 'Fracture มักเรียงเป็นแนวตรงบนซี่โครงติดกัน ไม่กระจายทั่ว axial skeleton' },
          { t: 'ภาพปกติ (กระเพาะปัสสาวะเข้มเป็นปกติ)', ok: false, fb: 'กระเพาะปัสสาวะเข้มปกติจริง แต่จุดที่กระดูกสันหลังและเชิงกรานไม่ปกติ' },
          { t: 'Superscan จาก hyperparathyroidism', ok: false, fb: 'Superscan จะสว่างทั่วทั้งโครงกระดูกและไม่เห็นไต ไม่ใช่จุดกระจาย' }
        ] },
        { kind: 'manage', q: 'สองเดือนต่อมามีปวดหลังมากขึ้น ขาอ่อนแรงและชาระดับอก ควรทำอะไรต่อทันที?', opts: [
          { t: 'Dexamethasone + MRI whole spine ด่วน แล้วปรึกษา RT/ศัลย์', ok: true, fb: 'สงสัย Metastatic cord compression เป็น emergency ต้อง MRI ด่วน' },
          { t: 'นัดทำ bone scan ซ้ำอีก 3 เดือน', ok: false, fb: 'ช้าเกินไป อาการทางระบบประสาทต้องรีบ MRI' },
          { t: 'ให้ 89Sr ลดปวดทันที', ok: false, fb: 'Radionuclide therapy ช่วยปวดกระดูกได้แต่ไม่แก้ cord compression' },
          { t: 'ให้ยาแก้ปวดแล้วนัด OPD', ok: false, fb: 'พลาด emergency ที่อาจทำให้อัมพาตถาวร' }
        ] }
      ],
      takeaway: 'Bone scan = staging กระดูกทั้งตัว · Random axial hot spots = mets · ปวดกระดูกหลายจุดที่ดื้อยา พิจารณา 89Sr/153Sm/223Ra (ต้องมี bone scan บวกก่อน)',
      tell: 'ฉีดยาเข้าเส้นแล้วรอ 2–4 ชม. ระหว่างรอดื่มน้ำเยอะ ๆ และปัสสาวะก่อนถ่ายภาพ ไม่ต้องงดอาหาร'
    },
    {
      id: 'c_osteo', sys: 'bone', level: 2, ref: 'p24–27',
      title: 'เบาหวาน แผลเท้า บวมแดง',
      vignette: 'หญิง 58 ปี เบาหวานคุมไม่ดี มีแผลที่ใต้หัวกระดูก metatarsal ที่ 1 ข้างขวา 3 สัปดาห์ เท้าบวมแดงร้อน ไข้ต่ำ ๆ X-ray เท้าปกติ',
      facts: ['WBC 13,800', 'ESR 85', 'X-ray foot: ไม่มี bone destruction'],
      view: 'bone.3phase', lesion: 'osteomyelitis',
      steps: [
        { kind: 'order', q: 'อยากแยก Osteomyelitis ออกจาก Cellulitis ในเวชศาสตร์นิวเคลียร์ควรส่งอะไร?', opts: [
          { t: '3-phase bone scan (99mTc-MDP)', ok: true, fb: 'ถูกต้อง: เทียบ flow, blood pool และ delayed phase' },
          { t: 'Single delayed bone scan เท่านั้น', ok: false, fb: 'ไม่มีเฟส flow/blood pool จะแยกจาก soft tissue inflammation ได้ยาก' },
          { t: '99mTc-MAA', ok: false, fb: 'MAA ใช้ทำ perfusion lung scan' },
          { t: 'ทำ X-ray ซ้ำทันที', ok: false, fb: 'X-ray มักปกติใน 2 สัปดาห์แรกของ osteomyelitis' }
        ] },
        { kind: 'read', q: 'Flow ↑ · Blood pool ↑ · Delayed 3 ชม. ↑ เฉพาะที่กระดูก แปลผลอย่างไร?', opts: [
          { t: 'Acute osteomyelitis (ร้อนทั้ง 3 เฟส)', ok: true, fb: 'Hyperemia + osteoblastic activity ที่กระดูกจริง' },
          { t: 'Cellulitis', ok: false, fb: 'Cellulitis ร้อนเฟส 1–2 แต่เฟส 3 จางลง ไม่จับที่กระดูก' },
          { t: 'Stress fracture', ok: false, fb: 'ประวัติและแผลเปิดเข้าได้กับการติดเชื้อมากกว่า' },
          { t: 'ภาพปกติ', ok: false, fb: 'มี uptake เพิ่มทั้ง 3 เฟส ไม่ปกติ' }
        ] },
        { kind: 'manage', q: 'ขั้นตอนต่อไปที่เหมาะสมที่สุด?', opts: [
          { t: 'Bone biopsy/culture แล้วให้ IV antibiotics ระยะยาว (≥6 สัปดาห์) + ดูแลแผล', ok: true, fb: 'ต้องรู้เชื้อก่อนให้ยายาว ร่วมกับ off-loading และคุมน้ำตาล' },
          { t: 'ให้ยาฆ่าเชื้อกิน 7 วันแล้วนัดดู', ok: false, fb: 'สั้นไปสำหรับ osteomyelitis' },
          { t: 'ตัดขาทันที', ok: false, fb: 'ยังไม่จำเป็นถ้าไม่มี gangrene/sepsis ที่คุมไม่ได้' },
          { t: 'ส่ง WBC scan ก่อนทุกครั้ง', ok: false, fb: 'ใช้เมื่อผลไม่ชัด เช่น มี Charcot joint หรือข้อเทียม' }
        ] }
      ],
      takeaway: 'Osteomyelitis = ร้อนทั้ง 3 เฟส · Cellulitis = ร้อนเฟส 1–2 แล้วจาง · MRI เป็นทางเลือกที่ดีมาก',
      tell: 'ถ่ายภาพทันทีตอนฉีด (flow) ต่อเนื่องอีกไม่กี่นาที แล้วกลับมาถ่ายอีกครั้งที่ 3 ชม.'
    },
    {
      id: 'c_pji', sys: 'bone', level: 3, ref: 'p27–30',
      title: 'ปวดสะโพกหลังเปลี่ยนข้อ 2 ปี',
      vignette: 'ชาย 70 ปี ผ่าตัด Total hip replacement ข้างซ้ายเมื่อ 2 ปีก่อน 3 เดือนนี้ปวดสะโพกมากขึ้นเวลาลงน้ำหนัก ไม่มีไข้ชัดเจน CRP 28',
      facts: ['CRP 28 mg/L', 'X-ray: lucency รอบ stem เล็กน้อย'],
      view: 'bone.wbc.marrow', lesion: 'pji_vs_loosen',
      steps: [
        { kind: 'order', q: 'อยากแยก Infection กับ Aseptic loosening ควรทำอะไร?', opts: [
          { t: '99mTc-HMPAO labelled WBC scan + Bone marrow (colloid) scan', ok: true, fb: 'เทียบ WBC กับ marrow: mismatch = infection' },
          { t: 'Bone scan เพียงอย่างเดียว', ok: false, fb: 'ข้อเทียมทำให้ bone scan ร้อนได้นานทั้งจาก loosening และ infection จึงแยกไม่ได้' },
          { t: 'CT hip ไม่ต้องทำ NM', ok: false, fb: 'โลหะทำให้ artefact มาก และแยก infection ไม่ได้' },
          { t: '99mTc-DMSA', ok: false, fb: 'ไม่เกี่ยวกับข้อ' }
        ] },
        { kind: 'read', q: 'WBC จับรอบข้อเทียม แต่ marrow scan ตำแหน่งเดียวกันไม่จับ หมายถึงอะไร?', opts: [
          { t: 'Mismatch → Prosthetic joint infection', ok: true, fb: 'WBC สะสมตรงที่ไม่มีไขกระดูกปกติ = อักเสบติดเชื้อ' },
          { t: 'Congruent → Normal marrow', ok: false, fb: 'Congruent คือจับทั้งคู่ตรงกัน แต่ภาพนี้ไม่ตรงกัน' },
          { t: 'Aseptic loosening', ok: false, fb: 'Loosening จะไม่มี WBC สะสม' },
          { t: 'ภาพแปลผลไม่ได้', ok: false, fb: 'Mismatch แปลผลได้ชัด' }
        ] },
        { kind: 'manage', q: 'Management ต่อไป?', opts: [
          { t: 'Joint aspiration/culture แล้ว revision (มักทำ 2 stages) + antibiotics', ok: true, fb: 'PJI ต้องรู้เชื้อและมักต้องถอดข้อเทียม' },
          { t: 'Revision ข้อเดียวไม่ต้องให้ยา', ok: false, fb: 'Infection จะกลับมา' },
          { t: 'กายภาพบำบัดอย่างเดียว', ok: false, fb: 'ไม่แก้การติดเชื้อ' },
          { t: 'ติดตาม CRP อีก 6 เดือน', ok: false, fb: 'ช้าเกินไป เสี่ยงกระดูกถูกทำลาย' }
        ] }
      ],
      takeaway: 'ข้อเทียมปวด: WBC + marrow · Mismatch = infection · Congruent = ไม่ติดเชื้อ',
      tell: 'ต้องเจาะเลือดตัวเองไปติดฉลากเม็ดเลือดขาวก่อน (ใช้เวลา 2–3 ชม.) แล้วฉีดกลับ ถ่ายที่ 1 และ 3 ชม.'
    },

    /* ---------------- ENDOCRINE ---------------- */
    {
      id: 'c_thyroiditis', sys: 'endo', level: 2, ref: 'p48–51',
      title: 'ใจสั่น คอเจ็บ หลังเป็นหวัด',
      vignette: 'หญิง 34 ปี ใจสั่น น้ำหนักลด 2 สัปดาห์ ก่อนหน้านี้เป็นไข้หวัด คลำต่อมไทรอยด์เจ็บ ไม่มีตาโปน',
      facts: ['TSH < 0.01', 'FT4 สูง', 'ESR 90', 'ต่อมไทรอยด์กดเจ็บ'],
      view: 'endo.thyroid.tc', lesion: 'thyroiditis',
      steps: [
        { kind: 'order', q: 'ผู้ป่วย thyrotoxicosis ต้องการแยกสาเหตุ ควรส่งตรวจอะไร?', opts: [
          { t: '99mTc-pertechnetate (หรือ 123I) thyroid scan', ok: true, fb: 'แยก Graves / toxic nodule / thyroiditis ได้จาก pattern การจับ' },
          { t: 'CT neck with contrast', ok: false, fb: 'Iodine contrast จะบล็อกการจับของไทรอยด์นานและทำให้ scan/ RAI ใช้ไม่ได้' },
          { t: '18F-FDG PET', ok: false, fb: 'ไม่ใช่การตรวจหาสาเหตุ thyrotoxicosis' },
          { t: 'ไม่ต้องตรวจ เริ่ม methimazole เลย', ok: false, fb: 'ถ้าเป็น thyroiditis ยาต้านไทรอยด์ไม่ช่วยเลย' }
        ] },
        { kind: 'read', q: 'ภาพแทบไม่เห็นต่อมไทรอยด์เลย ทั้งที่ผู้ป่วย toxic แปลผลอย่างไร?', opts: [
          { t: 'Subacute (viral) thyroiditis', ok: true, fb: 'Hormone ที่สะสมรั่วออกมา แต่ต่อมที่อักเสบไม่จับ tracer' },
          { t: 'Graves disease', ok: false, fb: 'Graves จับเข้มสม่ำเสมอทั้งต่อม background จาง' },
          { t: 'Toxic autonomous nodule', ok: false, fb: 'จะเห็นก้อนร้อนกดเนื้อที่เหลือ' },
          { t: 'เทคนิคฉีดผิดพลาด', ok: false, fb: 'เข้ากับประวัติไวรัส + ต่อมกดเจ็บ + ESR สูงมาก' }
        ] },
        { kind: 'manage', q: 'การรักษาที่เหมาะสม?', opts: [
          { t: 'Beta-blocker ลดอาการ + NSAIDs (หรือ steroid ถ้าปวดมาก) แล้วติดตาม TFT', ok: true, fb: 'โรคหายเองได้ อาจผ่านช่วง hypothyroid ชั่วคราว' },
          { t: 'Methimazole', ok: false, fb: 'ไม่มีการสร้างฮอร์โมนเพิ่ม ยาต้านไทรอยด์ไม่ได้ผล' },
          { t: '131I 550 MBq', ok: false, fb: 'ต่อมไม่จับไอโอดีน RAI ไม่ได้ผลและไม่จำเป็น' },
          { t: 'Total thyroidectomy', ok: false, fb: 'เกินจำเป็น' }
        ] }
      ],
      takeaway: 'Toxic แต่ต่อมไม่จับ = thyroiditis (หรือได้ iodine/ฮอร์โมนจากภายนอก) · ห้ามให้ยาต้านไทรอยด์หรือ RAI',
      tell: '99mTcO4⁻ ไม่ต้องหยุดยาไทรอยด์ ฉีดแล้วถ่ายภาพที่ 20 นาที ใช้เวลาไม่นาน'
    },
    {
      id: 'c_graves', sys: 'endo', level: 1, ref: 'p48–51, p142–145',
      title: 'Graves ที่อยากรักษาให้หายขาด',
      vignette: 'หญิง 29 ปี Graves disease กินยา methimazole มา 2 ปี หยุดยาแล้วกลับเป็นซ้ำ ต้องการรักษาแบบถาวร ยังไม่ได้วางแผนมีบุตรในปีนี้',
      facts: ['TRAb บวก', 'ต่อมโตสม่ำเสมอ ไม่เจ็บ', 'ไม่มี active orbitopathy รุนแรง'],
      view: 'endo.thyroid.tc', lesion: 'graves',
      steps: [
        { kind: 'order', q: 'ก่อนวางแผน RAI ควรทำ scan อะไรเพื่อยืนยัน pattern?', opts: [
          { t: 'Thyroid scan 99mTcO4⁻', ok: true, fb: 'ยืนยัน diffuse uptake และดูว่ามี nodule ร่วมหรือไม่' },
          { t: 'Bone scan', ok: false, fb: 'ไม่เกี่ยว' },
          { t: 'MIBG scan', ok: false, fb: 'ใช้กับ pheochromocytoma / NET' },
          { t: 'Parathyroid sestaMIBI', ok: false, fb: 'ใช้หา parathyroid adenoma' }
        ] },
        { kind: 'read', q: 'ต่อมจับเข้มสม่ำเสมอทั้งสองกลีบ background และต่อมน้ำลายจาง แปลผล?', opts: [
          { t: 'Graves disease (diffuse toxic goitre)', ok: true, fb: 'ทั้งต่อมทำงานเกินจาก TSH receptor antibody' },
          { t: 'Toxic MNG', ok: false, fb: 'MNG จะจับเป็นหย่อม ๆ ไม่สม่ำเสมอ' },
          { t: 'Cold nodule', ok: false, fb: 'ไม่เห็นจุดเย็น' },
          { t: 'Lingual thyroid', ok: false, fb: 'ต่อมอยู่ตำแหน่งปกติ' }
        ] },
        { kind: 'manage', q: 'ข้อใดถูกต้องเกี่ยวกับการให้ 131I ในผู้ป่วยรายนี้?', opts: [
          { t: 'ตรวจ pregnancy ก่อนกลืนแร่ คุมกำเนิด ≥6 เดือน และติดตาม TFT เพราะส่วนใหญ่จะ hypothyroid ใน 1 ปี', ok: true, fb: 'ตรงตามหลักการ 131I therapy' },
          { t: 'ให้นมบุตรต่อได้ตามปกติ', ok: false, fb: '131I ขับออกทางน้ำนม ต้องหยุดให้นม' },
          { t: 'หลังกลืนแร่ไม่ต้องติดตามผลเลือด', ok: false, fb: 'ต้องติดตาม TFT เพื่อเริ่ม thyroxine เมื่อ hypothyroid' },
          { t: 'อุ้มเด็กเล็กได้ทันทีหลังกลืนแร่', ok: false, fb: 'ต้องหลีกเลี่ยงการใกล้ชิดเด็กเล็กและหญิงตั้งครรภ์ช่วงหนึ่ง' }
        ] }
      ],
      takeaway: 'Graves = diffuse ↑ · RAI 400–550 MBq · ห้ามตั้งครรภ์ คุมกำเนิด 6 เดือน · hypothyroid เป็นผลที่คาดไว้ ต้องให้ thyroxine',
      tell: 'กลืนแร่เป็นแคปซูลหรือน้ำ ช่วงแรกงดใกล้ชิดเด็กและคนท้อง ดื่มน้ำมาก กดชักโครก 2 ครั้ง ล้างมือบ่อย'
    },
    {
      id: 'c_parathyroid', sys: 'endo', level: 2, ref: 'p52–55',
      title: 'Hypercalcaemia กับนิ่วไตซ้ำ',
      vignette: 'หญิง 55 ปี นิ่วไตเป็นซ้ำ 2 ครั้ง ปวดกระดูก ท้องผูก ตรวจพบแคลเซียมสูงและ PTH สูง',
      facts: ['Ca 11.8 mg/dL', 'PTH 210 pg/mL', 'Phosphate ต่ำ'],
      view: 'endo.parathyroid.mibi', lesion: 'pt_adenoma',
      steps: [
        { kind: 'order', q: 'Biochemistry ยืนยัน primary hyperparathyroidism แล้ว ควรทำ imaging ใดเพื่อหาตำแหน่ง?', opts: [
          { t: 'Dual-phase 99mTc-sestaMIBI (ร่วมกับ US)', ok: true, fb: 'Adenoma ค้าง tracer ในภาพ delayed ขณะที่ไทรอยด์ washout' },
          { t: 'Thyroid scan 99mTcO4⁻ อย่างเดียว', ok: false, fb: 'ไม่แสดง parathyroid' },
          { t: 'Bone scan', ok: false, fb: 'อาจเห็น metabolic bone change แต่ไม่บอกตำแหน่ง adenoma' },
          { t: 'ไม่ต้อง imaging ใช้ biochemistry อย่างเดียว', ok: false, fb: 'Imaging จำเป็นเพื่อวางแผนผ่าตัดแบบ minimally invasive' }
        ] },
        { kind: 'read', q: 'ภาพ 10 นาทีเห็นทั้งไทรอยด์ ภาพ 2–4 ชม. ไทรอยด์จางหมด เหลือจุดเข้มใต้กลีบซ้ายล่าง แปลผล?', opts: [
          { t: 'Left inferior parathyroid adenoma', ok: true, fb: 'Retention ใน delayed phase คือ adenoma' },
          { t: 'Thyroid cancer', ok: false, fb: 'Pattern ของ dual-phase นี้เข้าได้กับ parathyroid adenoma' },
          { t: 'Normal thyroid', ok: false, fb: 'มีจุดค้างผิดปกติ' },
          { t: 'Ectopic mediastinal adenoma', ok: false, fb: 'จุดอยู่ที่คอใต้กลีบล่าง ไม่ใช่ใน mediastinum' }
        ] },
        { kind: 'manage', q: 'Management?', opts: [
          { t: 'ส่งศัลยแพทย์ทำ focused (minimally invasive) parathyroidectomy', ok: true, fb: 'Localised adenoma ผ่าตัดเฉพาะจุดได้' },
          { t: 'ให้ 131I', ok: false, fb: 'ไม่ใช้รักษา parathyroid' },
          { t: 'Bisphosphonate ตลอดชีวิตอย่างเดียว', ok: false, fb: 'มี indication ผ่าตัด (นิ่ว, แคลเซียมสูง)' },
          { t: 'ติดตามอย่างเดียว', ok: false, fb: 'มีอาการและภาวะแทรกซ้อนแล้ว' }
        ] }
      ],
      takeaway: 'SestaMIBI: ไทรอยด์ washout เร็ว · adenoma ค้าง · ภาพ early ต้องคลุมทรวงอกเพื่อหา ectopic (AP window)',
      tell: 'ไม่ต้องเตรียมตัว ฉีดยาครั้งเดียว ถ่ายภาพ 2 รอบห่างกัน 2–4 ชม.'
    },
    {
      id: 'c_pheo', sys: 'endo', level: 3, ref: 'p57–63',
      title: 'ความดันสูงเป็นพัก ๆ ใจสั่น เหงื่อแตก',
      vignette: 'ชาย 42 ปี ปวดศีรษะ ใจสั่น เหงื่อออกเป็นพัก ๆ ความดันขึ้นถึง 220/120 ช่วงมีอาการ CT พบก้อนต่อมหมวกไตขวา 4 ซม.',
      facts: ['Plasma metanephrines สูงมาก', 'CT: right adrenal mass 4 cm'],
      view: 'endo.adrenal.mibg', lesion: 'pheo_mibg',
      steps: [
        { kind: 'order', q: 'ควรทำ functional imaging ใด และต้องเตรียมอะไร?', opts: [
          { t: '123I-MIBG โดยให้ KI/ potassium iodate บล็อกไทรอยด์ก่อน', ok: true, fb: 'MIBG จับใน adrenal medulla และต้องกันไทรอยด์จับ iodine อิสระ' },
          { t: '131I-iodocholesterol', ok: false, fb: 'ใช้กับโรคของ adrenal cortex เช่น Conn’s' },
          { t: '99mTc-MDP', ok: false, fb: 'ไม่จำเพาะต่อ pheochromocytoma' },
          { t: '123I-MIBG โดยไม่ต้องบล็อกไทรอยด์', ok: false, fb: 'ไทรอยด์จะได้รังสีโดยไม่จำเป็น' }
        ] },
        { kind: 'read', q: 'MIBG จับเข้มที่ก้อนต่อมหมวกไตขวา ไม่เห็นจุดอื่น แปลผล?', opts: [
          { t: 'Solitary pheochromocytoma ไม่มีการกระจาย', ok: true, fb: 'ยืนยันทั้ง function และดูทั้งตัวว่ามี extra-adrenal/mets หรือไม่' },
          { t: 'Conn’s adenoma', ok: false, fb: 'Conn’s ไม่จับ MIBG' },
          { t: 'Adrenal incidentaloma ไม่ทำงาน', ok: false, fb: 'Metanephrines สูงและ MIBG บวก' },
          { t: 'Metastatic pheo', ok: false, fb: 'ไม่พบจุดอื่น' }
        ] },
        { kind: 'manage', q: 'ก่อนผ่าตัดต้องทำอะไร?', opts: [
          { t: 'Alpha-blocker (phenoxybenzamine/doxazosin) ก่อน 10–14 วัน แล้วค่อยเพิ่ม beta-blocker จากนั้น adrenalectomy', ok: true, fb: 'กัน hypertensive crisis ระหว่างผ่าตัด' },
          { t: 'Beta-blocker ก่อน alpha-blocker', ok: false, fb: 'Unopposed alpha ทำให้ความดันพุ่ง' },
          { t: 'ผ่าตัดทันทีโดยไม่ต้องเตรียมยา', ok: false, fb: 'เสี่ยง crisis ระหว่างผ่าตัด' },
          { t: '131I-MIBG therapy เป็นอันดับแรก', ok: false, fb: 'ใช้ในรายที่กระจายและผ่าไม่ได้' }
        ] }
      ],
      takeaway: 'Medulla → MIBG (บล็อกไทรอยด์) · Cortex/Conn’s → iodocholesterol · NET → DOTATATE/Octreotide · Alpha ก่อน Beta',
      tell: 'ต้องกินยาบล็อกไทรอยด์ก่อนฉีดและอีก 1–2 วันหลังฉีด ถ่ายภาพวันรุ่งขึ้น (24 ชม.)'
    },

    /* ---------------- CARDIAC ---------------- */
    {
      id: 'c_mpi', sys: 'cardiac', level: 2, ref: 'p40–46',
      title: 'เจ็บอกเวลาเดินไกล แต่วิ่งสายพานไม่ได้',
      vignette: 'ชาย 63 ปี เบาหวาน ความดัน เจ็บแน่นอกเวลาเดินขึ้นบันได 2 ชั้น หายเมื่อพัก มีข้อเข่าเสื่อมรุนแรง เดินสายพานไม่ไหว ECG พักปกติ',
      facts: ['ECG resting: ปกติ', 'Troponin: ปกติ', 'Severe knee OA'],
      view: 'cardiac.mpi.slices', lesion: 'rev_ischemia',
      steps: [
        { kind: 'order', q: 'ควรส่งตรวจอะไรเพื่อหา myocardial ischemia?', opts: [
          { t: 'Pharmacological stress (adenosine/dipyridamole/dobutamine) + rest 99mTc-sestaMIBI MPI', ok: true, fb: 'ใช้ยาแทนการออกกำลังกาย แล้วเทียบ stress กับ rest' },
          { t: 'MUGA scan', ok: false, fb: 'MUGA วัด LVEF ไม่ใช่ perfusion' },
          { t: 'Rest MPI อย่างเดียว', ok: false, fb: 'ต้องมี stress จึงเห็น ischemia' },
          { t: 'V/Q scan', ok: false, fb: 'ใช้หา PE' }
        ] },
        { kind: 'read', q: 'ผนัง anterior/septal แหว่งตอน stress แต่เต็มกลับมาตอน rest แปลผล?', opts: [
          { t: 'Reversible ischemia (LAD territory)', ok: true, fb: 'Defect เฉพาะตอน stress = ischemia ที่ยังมีชีวิต' },
          { t: 'Fixed infarct', ok: false, fb: 'Infarct จะแหว่งทั้ง stress และ rest' },
          { t: 'Normal study', ok: false, fb: 'มี defect ตอน stress' },
          { t: 'Dilated cardiomyopathy', ok: false, fb: 'DCM เห็น LV โตและ uptake ลดทั่ว ๆ' }
        ] },
        { kind: 'manage', q: 'ขั้นต่อไป?', opts: [
          { t: 'Optimal medical therapy และส่ง coronary angiography พิจารณา revascularisation', ok: true, fb: 'Ischemia ขนาดปานกลาง–ใหญ่ได้ประโยชน์จากการประเมินหลอดเลือด' },
          { t: 'บอกคนไข้ว่าหัวใจปกติ', ok: false, fb: 'มี ischemia ชัดเจน' },
          { t: 'ทำ MUGA ทุกเดือน', ok: false, fb: 'ไม่ได้ตอบคำถามเรื่อง ischemia' },
          { t: 'Thrombolysis ทันที', ok: false, fb: 'ไม่ใช่ acute MI' }
        ] }
      ],
      takeaway: 'Stress defect + rest normal = reversible ischemia → CAG · Fixed = infarct (หรือ hibernating ถ้า FDG PET mismatch)',
      tell: 'งดกาแฟ ชา ช็อกโกแลต (คาเฟอีน) ≥12–24 ชม. ก่อนใช้ adenosine/dipyridamole เพราะบล็อกฤทธิ์ยา'
    },
    {
      id: 'c_muga', sys: 'cardiac', level: 1, ref: 'p44–46',
      title: 'มะเร็งเต้านมกำลังได้ Herceptin',
      vignette: 'หญิง 47 ปี HER2-positive breast cancer ได้ trastuzumab (Herceptin) หลังจาก doxorubicin ตอนนี้เหนื่อยง่ายขึ้นเล็กน้อย',
      facts: ['LVEF baseline 64%', 'ไม่มีขาบวม'],
      view: 'cardiac.muga', lesion: 'cardiotox_muga',
      steps: [
        { kind: 'order', q: 'ต้องการวัด LVEF อย่างแม่นยำและทำซ้ำได้เพื่อติดตาม cardiotoxicity ใช้การตรวจใด?', opts: [
          { t: 'MUGA (99mTc-RBC gated blood pool)', ok: true, fb: 'Reproducible สูง เหมาะสำหรับติดตามซ้ำ (echo ก็ใช้ได้)' },
          { t: 'MPI stress test', ok: false, fb: 'ดู perfusion ไม่ได้ติดตาม EF โดยตรง' },
          { t: '18F-FDG PET', ok: false, fb: 'ไม่ใช่ตัวมาตรฐานติดตาม EF' },
          { t: 'Bone scan', ok: false, fb: 'ไม่เกี่ยว' }
        ] },
        { kind: 'read', q: 'LVEF ลดลงจาก 64% เหลือ 45% แปลผล?', opts: [
          { t: 'Cardiotoxicity จากยา (EF ลดลง >10 หน่วย และต่ำกว่า 50%)', ok: true, fb: 'เข้าเกณฑ์ cancer therapy related cardiac dysfunction' },
          { t: 'ปกติ', ok: false, fb: 'ค่าปกติ >50–55%' },
          { t: 'ผลจากการตรวจคลาดเคลื่อนแน่นอน', ok: false, fb: 'MUGA reproducible สูง' },
          { t: 'Reversible ischemia', ok: false, fb: 'MUGA ไม่ได้ดู ischemia' }
        ] },
        { kind: 'manage', q: 'Management?', opts: [
          { t: 'พักยา trastuzumab ปรึกษา cardio-oncology เริ่ม ACEI/beta-blocker แล้ววัด EF ซ้ำ', ok: true, fb: 'Trastuzumab toxicity มัก reversible เมื่อหยุดยา' },
          { t: 'ให้ยาต่อเต็มขนาดโดยไม่ติดตาม', ok: false, fb: 'เสี่ยง heart failure' },
          { t: 'หยุดการรักษามะเร็งทั้งหมดถาวร', ok: false, fb: 'ตัดสินใจร่วมกับ oncologist หลายรายกลับมาให้ยาได้' },
          { t: 'ส่ง CAG ด่วน', ok: false, fb: 'ไม่ใช่ coronary disease' }
        ] }
      ],
      takeaway: 'MUGA = LVEF แม่นและซ้ำได้ (ปกติ >55%) · ติดตาม doxorubicin/Herceptin',
      tell: 'เจาะเลือดติดฉลากเม็ดเลือดแดงแล้วฉีดกลับ นอนถ่ายภาพหัวใจราว 30 นาที ติด ECG ตลอด'
    },

    /* ---------------- LUNG ---------------- */
    {
      id: 'c_pe_preg', sys: 'lung', level: 2, ref: 'p98–108',
      title: 'คนท้อง 30 สัปดาห์ เหนื่อยเฉียบพลัน',
      vignette: 'หญิงตั้งครรภ์ 30 สัปดาห์ หอบเหนื่อยทันที เจ็บอกเวลาหายใจ HR 118 SpO₂ 93% ขาซ้ายบวมเล็กน้อย CXR ปกติ',
      facts: ['CXR ปกติ', 'D-dimer สูง (แปลผลยากในครรภ์)', 'Doppler ขา: ไม่ชัดเจน'],
      view: 'lung.vq', lesion: 'pe_vq',
      steps: [
        { kind: 'order', q: 'CXR ปกติ สงสัย PE ในหญิงตั้งครรภ์ ตัวเลือกที่เหมาะสม?', opts: [
          { t: 'V/Q scan (มักทำ perfusion ก่อนด้วย dose ลดลง)', ok: true, fb: 'CXR ปกติ V/Q แปลผลได้ดี รังสีที่เต้านมแม่น้อยกว่า CTPA และทำได้ในคนท้อง' },
          { t: 'ห้ามทำ NM ทุกชนิดในคนท้อง', ok: false, fb: 'V/Q เป็นข้อยกเว้นที่ทำได้เพราะประโยชน์มากกว่าความเสี่ยง' },
          { t: '18F-FDG PET/CT', ok: false, fb: 'ไม่ใช้วินิจฉัย PE' },
          { t: 'รอคลอดก่อนแล้วค่อยตรวจ', ok: false, fb: 'PE อันตรายถึงชีวิต ต้องวินิจฉัยทันที' }
        ] },
        { kind: 'read', q: 'Perfusion มี wedge-shaped defect หลายตำแหน่งแต่ ventilation ปกติ แปลผล?', opts: [
          { t: 'Unmatched (mismatched) defects → high probability PE', ok: true, fb: 'เลือดไม่ไปแต่ลมเข้าได้ คือ PE' },
          { t: 'Matched defects → COPD', ok: false, fb: 'COPD defect จะตรงกันทั้ง V และ Q' },
          { t: 'Normal scan', ok: false, fb: 'มี perfusion defect' },
          { t: 'Right-to-left shunt', ok: false, fb: 'Shunt จะเห็น MAA ที่สมองและไต' }
        ] },
        { kind: 'manage', q: 'การรักษาที่ถูกต้อง?', opts: [
          { t: 'Therapeutic LMWH ตลอดการตั้งครรภ์และหลังคลอด', ok: true, fb: 'LMWH ไม่ผ่านรก ปลอดภัย' },
          { t: 'Warfarin', ok: false, fb: 'Warfarin teratogenic' },
          { t: 'DOAC', ok: false, fb: 'ไม่แนะนำในครรภ์' },
          { t: 'ไม่ต้องรักษาเพราะใกล้คลอด', ok: false, fb: 'PE ต้องรักษาทันที' }
        ] }
      ],
      takeaway: 'PE = mismatched wedge perfusion defect · V/Q ทำได้ในคนท้อง · ฉีด MAA เข้าเส้นใหม่ ห้ามผ่านสาย IV เดิม',
      tell: 'ฉีดยาเข้าเส้นและสูดก๊าซ ใช้เวลาราว 30 นาที ปริมาณรังสีต่อทารกต่ำมาก'
    },
    {
      id: 'c_lung_stage', sys: 'lung', level: 3, ref: 'p108–112, p161',
      title: 'ก้อนปอดเดี่ยวในคนสูบบุหรี่',
      vignette: 'ชาย 61 ปี สูบบุหรี่ 40 pack-years CT พบก้อนขอบไม่เรียบ 2.5 ซม. ที่ right upper lobe biopsy ได้ adenocarcinoma ต้องการ staging ก่อนผ่าตัด',
      facts: ['CT: RUL mass 2.5 cm', 'ต่อมน้ำเหลือง mediastinum ขนาดก้ำกึ่ง 1 ซม.'],
      view: 'lung.pet.ct', lesion: 'lung_staging',
      steps: [
        { kind: 'order', q: 'ตรวจอะไรต่อเพื่อดูว่าผ่าตัดได้หรือไม่?', opts: [
          { t: '18F-FDG PET/CT', ok: true, fb: 'ดูทั้ง nodal และ distant metastasis ในครั้งเดียว' },
          { t: 'V/Q scan', ok: false, fb: 'ใช้ประเมิน split lung function ก่อน pneumonectomy ได้ แต่ไม่ใช่ staging' },
          { t: 'Bone scan อย่างเดียว', ok: false, fb: 'ไม่ครอบคลุม mediastinum' },
          { t: 'ไม่ต้อง staging ผ่าตัดเลย', ok: false, fb: 'ถ้ามี N2/N3 หรือ distant mets การผ่าตัดไม่ช่วย' }
        ] },
        { kind: 'read', q: 'ก้อนจับ FDG สูง และมี uptake ที่ต่อมน้ำเหลือง subcarinal/paratracheal ข้างเดียวกัน แปลผล?', opts: [
          { t: 'สงสัย N2 disease → ต้องยืนยันด้วย EBUS/mediastinoscopy', ok: true, fb: 'PET บวกต้องยืนยันชิ้นเนื้อเพราะ false positive จาก inflammation/TB ได้' },
          { t: 'Stage I ผ่าตัดได้เลย', ok: false, fb: 'มี mediastinal uptake ต้องประเมินก่อน' },
          { t: 'เป็น TB แน่นอน', ok: false, fb: 'FDG ไม่จำเพาะ ต้องพิสูจน์ชิ้นเนื้อ' },
          { t: 'Brown fat pitfall', ok: false, fb: 'Brown fat อยู่ที่คอ/supraclavicular ไม่ใช่ subcarinal node' }
        ] },
        { kind: 'manage', q: 'EBUS ยืนยัน N2 positive ทางเลือกการรักษา?', opts: [
          { t: 'ส่ง MDT: ส่วนใหญ่เป็น concurrent chemoradiation ± immunotherapy แทนการผ่าตัดทันที', ok: true, fb: 'N2 (stage III) โดยทั่วไปไม่ใช่ upfront surgery' },
          { t: 'Lobectomy ทันที', ok: false, fb: 'ไม่ใช่การรักษามาตรฐานสำหรับ N2 ส่วนใหญ่' },
          { t: 'ไม่รักษา', ok: false, fb: 'ยังรักษาเพื่อหวังหายได้' },
          { t: '131I therapy', ok: false, fb: 'ไม่ใช้กับมะเร็งปอด' }
        ] }
      ],
      takeaway: 'PET/CT ใช้ staging NSCLC · PET บวกที่ mediastinum ต้องยืนยันชิ้นเนื้อ · PET/CT ส่งต่อให้ RT planning ได้',
      tell: 'งดอาหาร 6 ชม. คุมน้ำตาล ฉีดแล้วนอนพักนิ่ง ๆ เงียบ ๆ 60 นาทีก่อนสแกน'
    },

    /* ---------------- RENAL ---------------- */
    {
      id: 'c_dmsa', sys: 'renal', level: 1, ref: 'p123–127',
      title: 'เด็ก 3 ขวบ ไข้สูงจาก UTI',
      vignette: 'เด็กหญิง 3 ปี ไข้ 39.5°C ปวดท้อง ปัสสาวะขุ่น ได้รับการรักษา febrile UTI จนหายแล้ว เป็นครั้งที่ 2 ในรอบปี',
      facts: ['Urine culture: E. coli', 'US kidney: ปกติ'],
      view: 'renal.dmsa', lesion: 'cortical_scar',
      steps: [
        { kind: 'order', q: 'ต้องการดูว่ามี renal scar หรือไม่ ควรทำอะไร และเมื่อไร?', opts: [
          { t: '99mTc-DMSA static scan ราว 6 เดือนหลังติดเชื้อ (ระหว่างนั้นให้ยาป้องกัน)', ok: true, fb: 'ทำเร็วเกินไปจะแยก acute pyelonephritis จาก permanent scar ไม่ได้' },
          { t: 'DMSA ทันทีขณะยังมีไข้เพื่อดู scar', ok: false, fb: 'ช่วง acute จะเห็น defect จากการอักเสบ ไม่ใช่ scar' },
          { t: 'MAG3 renogram', ok: false, fb: 'MAG3 ดู drainage/obstruction เป็นหลัก' },
          { t: 'Bone scan', ok: false, fb: 'ไม่เกี่ยว' }
        ] },
        { kind: 'read', q: 'ไตขวามีรอยแหว่งที่ upper pole split function ขวา 38% ซ้าย 62% แปลผล?', opts: [
          { t: 'Cortical scar ไตขวา พร้อม split function ลดลง', ok: true, fb: 'ปกติ split function 45–55%' },
          { t: 'Normal DMSA', ok: false, fb: 'มี defect และ function ไม่สมดุล' },
          { t: 'Horseshoe kidney', ok: false, fb: 'ไตไม่ได้เชื่อมกันที่ lower pole' },
          { t: 'PUJ obstruction', ok: false, fb: 'ต้องใช้ MAG3 + Lasix ประเมิน' }
        ] },
        { kind: 'manage', q: 'สิ่งที่ควรทำต่อ?', opts: [
          { t: 'ประเมิน VUR (MCUG หรือ indirect radionuclide cystography) พิจารณา prophylaxis และติดตาม BP/ไต', ok: true, fb: 'Scar + UTI ซ้ำ มักสัมพันธ์กับ reflux' },
          { t: 'Nephrectomy ทันที', ok: false, fb: 'Function 38% ยังมีประโยชน์ (พิจารณาตัดเมื่อ <10–15% และมีปัญหา)' },
          { t: 'ไม่ต้องติดตาม', ok: false, fb: 'Scar เสี่ยงความดันสูงและ CKD ในอนาคต' },
          { t: 'ทำ DMSA ซ้ำทุกเดือน', ok: false, fb: 'ไม่จำเป็นและเพิ่มรังสี' }
        ] }
      ],
      takeaway: 'DMSA = cortex/scar/split function · ทำ ~6 เดือนหลัง UTI · ทาครีมชาก่อนแทงเส้นในเด็ก',
      tell: 'ฉีดยาแล้วรอ 2–3 ชม. ค่อยถ่าย เด็กไม่ต้องดมยาสลบ ทายาชาก่อนแทงเข็มได้'
    },
    {
      id: 'c_mag3', sys: 'renal', level: 2, ref: 'p128–135',
      title: 'ทารก Hydronephrosis ตั้งแต่ในครรภ์',
      vignette: 'ทารกชาย 2 เดือน US ในครรภ์พบไตซ้ายบวมน้ำ หลังคลอด US ยังพบ renal pelvis ซ้ายขยาย 25 มม. ไม่มีท่อไตขยาย ไม่มี UTI',
      facts: ['APD 25 mm ซ้าย', 'Ureter ไม่ขยาย', 'Creatinine ปกติ'],
      view: 'renal.mag3', lesion: 'puj_obstruct',
      steps: [
        { kind: 'order', q: 'ต้องการแยก true obstruction จาก dilatation ที่ไม่อุดตัน?', opts: [
          { t: 'Dynamic 99mTc-MAG3 renogram + furosemide', ok: true, fb: 'ดู drainage curve หลังให้ Lasix และ split function' },
          { t: 'DMSA static', ok: false, fb: 'ไม่ดู drainage' },
          { t: 'IVP', ok: false, fb: 'ไตทารกยังทำงานไม่เต็มที่และใช้ contrast/รังสีโดยไม่จำเป็น' },
          { t: 'Thyroid scan', ok: false, fb: 'ไม่เกี่ยว' }
        ] },
        { kind: 'read', q: 'กราฟไตซ้ายขึ้นค้างเป็น plateau ไม่ลดลงแม้ให้ Lasix split function ซ้าย 35% แปลผล?', opts: [
          { t: 'True PUJ obstruction พร้อม function ลดลง', ok: true, fb: 'ไม่ washout หลัง Lasix = อุดตันจริง' },
          { t: 'Saggy extrarenal pelvis', ok: false, fb: 'แบบนั้นกราฟจะดิ่งลงเร็วหลัง Lasix' },
          { t: 'Normal renogram', ok: false, fb: 'ปกติพีค 3–5 นาทีแล้ว washout เร็ว' },
          { t: 'Acute pyelonephritis', ok: false, fb: 'ไม่มีไข้หรือ UTI' }
        ] },
        { kind: 'manage', q: 'Management?', opts: [
          { t: 'ปรึกษา paediatric urologist เพื่อ pyeloplasty', ok: true, fb: 'Obstruction + split function ลดลง (<40%) เป็นข้อบ่งชี้ผ่าตัด' },
          { t: 'ติดตาม US อย่างเดียวจนอายุ 5 ปี', ok: false, fb: 'ปล่อยไว้ไตจะเสื่อมลงเรื่อย ๆ' },
          { t: 'Nephrectomy', ok: false, fb: 'Function 35% ยังกู้ได้' },
          { t: 'ให้ยาขับปัสสาวะทุกวัน', ok: false, fb: 'ไม่แก้การตีบที่ PUJ' }
        ] }
      ],
      takeaway: 'MAG3 + Lasix: plateau = obstruction → pyeloplasty · ลงเร็ว = saggy pelvis ไม่ต้องผ่า',
      tell: 'ให้ดื่มนม/น้ำให้พอก่อนตรวจ ระหว่างตรวจจะฉีดยาขับปัสสาวะ ใช้เวลาราว 30–40 นาที'
    },

    /* ---------------- BRAIN ---------------- */
    {
      id: 'c_dlb', sys: 'brain', level: 2, ref: 'p89–94',
      title: 'หลงลืมขึ้นลง เห็นภาพหลอน',
      vignette: 'ชาย 74 ปี ความจำแย่ลงขึ้น ๆ ลง ๆ มา 1 ปี เห็นภาพคนแปลกหน้าในบ้าน เดินช้าลง แข็งเกร็งเล็กน้อย ไม่มี tremor ชัด',
      facts: ['MMSE 21/30', 'MRI brain: atrophy เล็กน้อย ไม่มี infarct'],
      view: 'brain.datscan', lesion: 'parkinson_dlb',
      steps: [
        { kind: 'order', q: 'อยากแยก DLB จาก Alzheimer ควรส่งตรวจอะไร?', opts: [
          { t: '123I-FP-CIT (DaTscan)', ok: true, fb: 'DLB จะ dopamine transporter ลดลง ส่วน Alzheimer ปกติ' },
          { t: '99mTc-DMSA', ok: false, fb: 'ไม่เกี่ยว' },
          { t: 'CT brain ซ้ำ', ok: false, fb: 'ไม่แยกสองโรคนี้' },
          { t: 'Bone scan', ok: false, fb: 'ไม่เกี่ยว' }
        ] },
        { kind: 'read', q: 'Striatum สองข้างเหลือเป็นจุดกลม (dot) แทนรูปลูกน้ำ (comma) แปลผล?', opts: [
          { t: 'Abnormal DaTscan (putamen loss) เข้าได้กับ DLB', ok: true, fb: 'เมื่อประกอบภาพคลินิก hallucination + fluctuation' },
          { t: 'Normal DaTscan → Alzheimer', ok: false, fb: 'Normal จะเห็นรูปลูกน้ำสมมาตร' },
          { t: 'Essential tremor', ok: false, fb: 'Essential tremor DaTscan ปกติ' },
          { t: 'Drug-induced parkinsonism', ok: false, fb: 'Drug-induced DaTscan ปกติ' }
        ] },
        { kind: 'manage', q: 'ข้อควรระวังสำคัญในการดูแลผู้ป่วย DLB?', opts: [
          { t: 'หลีกเลี่ยง antipsychotic โดยเฉพาะ haloperidol (neuroleptic sensitivity รุนแรง)', ok: true, fb: 'อาจทำให้แข็งเกร็งรุนแรงจนเสียชีวิต' },
          { t: 'ให้ haloperidol คุมภาพหลอน', ok: false, fb: 'อันตรายมากใน DLB' },
          { t: 'ไม่ต้องรักษาอะไร', ok: false, fb: 'ยังมี cholinesterase inhibitor และการดูแลแบบ supportive' },
          { t: 'ส่งผ่าตัด DBS ทันที', ok: false, fb: 'ไม่ใช่การรักษาหลักของ DLB' }
        ] }
      ],
      takeaway: 'DaTscan: comma = ปกติ · dot = Parkinson/DLB · Alzheimer DaT ปกติแต่ temporo-parietal hypoperfusion · การวินิจฉัยถูกเปลี่ยนการเลือกยา',
      tell: 'กินยาบล็อกไทรอยด์ก่อน ฉีดยาแล้วรอ 3–6 ชม. ค่อยสแกน แจ้งยาที่กินทั้งหมดเพราะบางตัวรบกวนผล'
    },
    {
      id: 'c_epilepsy', sys: 'brain', level: 3, ref: 'p95–97',
      title: 'ลมชักดื้อยา อยากผ่าตัด',
      vignette: 'หญิง 24 ปี complex partial seizure ตั้งแต่อายุ 12 ปี ใช้ยากันชัก 3 ชนิดแล้วยังชักทุกสัปดาห์ MRI ก้ำกึ่งว่ามี hippocampal sclerosis ซ้าย',
      facts: ['EEG: left temporal spikes', 'MRI: equivocal'],
      view: 'brain.fdg.spect', lesion: 'epilepsy_focus',
      steps: [
        { kind: 'order', q: 'เพื่อหา epileptogenic focus ก่อนผ่าตัด ควรทำอะไร?', opts: [
          { t: 'Interictal 18F-FDG PET (± ictal 99mTc-HMPAO SPECT) แล้ว fusion กับ MRI', ok: true, fb: 'Focus จะ hypometabolic ช่วงไม่ชัก และ hyperperfused ขณะชัก' },
          { t: 'DaTscan', ok: false, fb: 'ใช้กับ movement disorder' },
          { t: 'CT brain', ok: false, fb: 'ไวน้อยกว่า MRI' },
          { t: 'Cisternography', ok: false, fb: 'ใช้ดู CSF flow' }
        ] },
        { kind: 'read', q: 'FDG ช่วงไม่ชักลดลงที่ left temporal lobe แปลผล?', opts: [
          { t: 'Left temporal epileptogenic focus (interictal hypometabolism)', ok: true, fb: 'สอดคล้องกับ EEG' },
          { t: 'Left temporal tumour (hot)', ok: false, fb: 'ภาพนี้เป็น cold ไม่ใช่ hot' },
          { t: 'Normal', ok: false, fb: 'Asymmetry ชัดเจน' },
          { t: 'Alzheimer', ok: false, fb: 'Alzheimer เป็น bilateral temporo-parietal ในผู้สูงอายุ' }
        ] },
        { kind: 'manage', q: 'ต่อไป?', opts: [
          { t: 'ส่ง epilepsy surgery MDT พิจารณา anterior temporal lobectomy', ok: true, fb: 'ข้อมูลตรงกันหลายด้าน โอกาสหายชักสูง' },
          { t: 'เพิ่มยากันชักตัวที่ 4 ไปเรื่อย ๆ', ok: false, fb: 'ดื้อยา 2 ตัวขึ้นไปแล้ว ควรประเมินผ่าตัด' },
          { t: 'ให้ 131I', ok: false, fb: 'ไม่เกี่ยว' },
          { t: 'ไม่ต้องทำอะไร', ok: false, fb: 'ชักบ่อยมีผลต่อชีวิตมาก' }
        ] }
      ],
      takeaway: 'Interictal = cold · Ictal = hot · Fusion กับ MRI ช่วยวางแผนผ่าตัด',
      tell: 'Ictal SPECT ต้องนอนโรงพยาบาลเฝ้า EEG แล้วฉีดยาทันทีเมื่อเริ่มชัก'
    },
    {
      id: 'c_brain_death', sys: 'brain', level: 3, ref: 'p94 (CBF) · supplement', supplement: true,
      title: 'ICU บาดเจ็บสมอง ทดสอบ apnoea ไม่ได้',
      vignette: 'ชาย 35 ปี อุบัติเหตุมอเตอร์ไซค์ GCS 3 รูม่านตาขยายไม่ตอบสนอง ได้ยา thiopental ขนาดสูงเพื่อคุม ICP และมี lung contusion รุนแรง ทำ apnoea test ไม่ได้ ญาติต้องการทราบผล',
      facts: ['Barbiturate level สูง', 'Severe hypoxia เมื่อหยุดเครื่อง'],
      view: 'brain.cbf', lesion: 'brain_death',
      steps: [
        { kind: 'order', q: 'Clinical exam เชื่อถือไม่ได้เพราะยา ควรใช้ ancillary test ใด?', opts: [
          { t: '99mTc-HMPAO cerebral perfusion scan', ok: true, fb: 'ยากล่อมประสาทไม่รบกวนการไหลเวียนเลือด จึงใช้ยืนยันได้' },
          { t: 'EEG', ok: false, fb: 'Barbiturate ทำให้ EEG flat ได้เอง' },
          { t: 'MRI brain', ok: false, fb: 'ไม่ใช่ ancillary test ยืนยัน brain death มาตรฐาน' },
          { t: '18F-FDG PET', ok: false, fb: 'ไม่ใช้ในบริบทนี้' }
        ] },
        { kind: 'read', q: 'ไม่มี uptake ในสมองเลย (empty skull) แต่ scalp และจมูกเข้ม (hot nose) แปลผล?', opts: [
          { t: 'No intracranial perfusion → สนับสนุน brain death', ok: true, fb: 'เลือดถูกเบี่ยงไป external carotid จึงเห็น hot nose' },
          { t: 'Normal perfusion', ok: false, fb: 'ปกติต้องเห็นเนื้อสมองจับ HMPAO' },
          { t: 'Acute stroke ซีกเดียว', ok: false, fb: 'ภาพนี้ไม่มี perfusion ทั้งสองซีก' },
          { t: 'ภาพเทคนิคไม่ดี', ok: false, fb: 'Scalp เข้มยืนยันว่าฉีดยาเข้าเส้นได้ดี' }
        ] },
        { kind: 'manage', q: 'ขั้นต่อไป?', opts: [
          { t: 'แพทย์ผู้ประเมินประกาศ brain death ตามเกณฑ์ของประเทศ แจ้งญาติ และพิจารณาการบริจาคอวัยวะ', ok: true, fb: 'ทำตามแนวทางของแพทยสภา/สภากาชาด' },
          { t: 'ทำ CBF ซ้ำทุกวัน', ok: false, fb: 'ผลชัดเจนแล้ว' },
          { t: 'หยุดยา barbiturate แล้วรอ 1 เดือน', ok: false, fb: 'ไม่จำเป็นเมื่อ ancillary test ยืนยันแล้ว' },
          { t: 'ส่งผ่าตัดลด ICP', ok: false, fb: 'ไม่มีประโยชน์เมื่อไม่มีเลือดเลี้ยงสมอง' }
        ] }
      ],
      takeaway: 'CBF scan (HMPAO): empty skull + hot nose = no intracranial perfusion · ไม่ถูกรบกวนจากยากล่อมประสาท (เนื้อหานี้เสริมจากนอกหนังสือ)',
      tell: 'ฉีดยาเข้าเส้นที่ ICU แล้วนำไปถ่ายภาพที่เครื่อง ใช้เวลาไม่นาน'
    },

    /* ---------------- GI ---------------- */
    {
      id: 'c_hida', sys: 'gi', level: 1, ref: 'p75–81',
      title: 'ปวดท้องขวาบน ไข้ US ไม่ชัด',
      vignette: 'หญิง 46 ปี ปวดท้องขวาบนต่อเนื่อง 24 ชม. ไข้ 38.3 Murphy sign บวก US พบนิ่วในถุงน้ำดีแต่ผนังไม่หนาชัด',
      facts: ['WBC 14,000', 'LFT ปกติ', 'US: gallstones, equivocal cholecystitis'],
      view: 'gi.hida', lesion: 'acute_chole',
      steps: [
        { kind: 'order', q: 'US ไม่ชัด ควรทำตรวจใดเพื่อยืนยัน acute cholecystitis?', opts: [
          { t: '99mTc-HIDA (IDA) hepatobiliary scan', ok: true, fb: 'ดูว่า cystic duct อุดตันหรือไม่' },
          { t: 'Meckel’s scan', ok: false, fb: 'ใช้หา ectopic gastric mucosa' },
          { t: 'Bone scan', ok: false, fb: 'ไม่เกี่ยว' },
          { t: 'Gastric emptying', ok: false, fb: 'ไม่เกี่ยว' }
        ] },
        { kind: 'read', q: 'เห็นตับและลำไส้ แต่ไม่เห็นถุงน้ำดีภายใน 60 นาที (และหลังให้ morphine) แปลผล?', opts: [
          { t: 'Acute cholecystitis (cystic duct obstruction)', ok: true, fb: 'Tracer ผ่านไปลำไส้ได้แต่เข้าถุงน้ำดีไม่ได้' },
          { t: 'Normal HIDA', ok: false, fb: 'ปกติต้องเห็นถุงน้ำดีภายใน 60 นาที' },
          { t: 'CBD obstruction', ok: false, fb: 'ถ้า CBD อุดจะไม่เห็นลำไส้' },
          { t: 'Bile leak', ok: false, fb: 'Bile leak จะเห็น tracer รั่วนอกทางเดินน้ำดี' }
        ] },
        { kind: 'manage', q: 'Management?', opts: [
          { t: 'NPO, IV fluid, antibiotics และ early laparoscopic cholecystectomy', ok: true, fb: 'มาตรฐานของ acute calculous cholecystitis' },
          { t: 'ERCP เป็นอันดับแรก', ok: false, fb: 'ไม่มี CBD stone/cholangitis' },
          { t: 'กลับบ้าน ให้ยาแก้ปวด', ok: false, fb: 'มีการอักเสบติดเชื้อ' },
          { t: 'Ursodeoxycholic acid', ok: false, fb: 'ไม่ใช่ acute management' }
        ] }
      ],
      takeaway: 'HIDA: ไม่เห็น GB ใน 60 นาที (หรือหลัง morphine) = acute cholecystitis · ไม่เห็นลำไส้ = CBD obstruction',
      tell: 'งดอาหาร 4–6 ชม. (แต่ไม่เกิน 24 ชม.) ถ่ายภาพต่อเนื่องราว 1 ชม. อาจนานถึง 4 ชม.'
    },
    {
      id: 'c_meckel', sys: 'gi', level: 1, ref: 'p74',
      title: 'เด็ก 2 ขวบ ถ่ายเป็นเลือดไม่ปวด',
      vignette: 'เด็กชาย 2 ปี ถ่ายเป็นเลือดแดงคล้ำปริมาณมาก ไม่ปวดท้อง Hb ลดจาก 12 เหลือ 8 g/dL ส่องกล้องส่วนบนปกติ',
      facts: ['Hb 8 g/dL', 'Painless rectal bleeding', 'Upper endoscopy: ปกติ'],
      view: 'gi.meckel', lesion: 'meckel_div',
      steps: [
        { kind: 'order', q: 'สงสัย Meckel’s diverticulum ควรทำอะไร?', opts: [
          { t: '99mTc-pertechnetate Meckel’s scan (เตรียมด้วย H2 blocker)', ok: true, fb: 'Pertechnetate จับ ectopic gastric mucosa' },
          { t: '99mTc-HIDA', ok: false, fb: 'ใช้ดูทางเดินน้ำดี' },
          { t: 'Barium follow-through', ok: false, fb: 'มักมองไม่เห็น diverticulum' },
          { t: '99mTc-DMSA', ok: false, fb: 'ไม่เกี่ยว' }
        ] },
        { kind: 'read', q: 'มีจุดร้อนที่ RLQ ขึ้นพร้อมกับกระเพาะอาหาร และเข้มขึ้นตามเวลา แปลผล?', opts: [
          { t: 'Meckel’s diverticulum ที่มี ectopic gastric mucosa', ok: true, fb: 'ขึ้นพร้อมกระเพาะคือ gastric mucosa' },
          { t: 'Normal bladder', ok: false, fb: 'Bladder อยู่กลางล่าง และจุดนี้ขึ้นพร้อมกระเพาะ' },
          { t: 'Intussusception', ok: false, fb: 'ใช้ US วินิจฉัย ไม่ใช่ pattern นี้' },
          { t: 'Crohn’s disease', ok: false, fb: 'ต้องใช้ WBC scan' }
        ] },
        { kind: 'manage', q: 'Management?', opts: [
          { t: 'Resuscitate + ส่งศัลย์เด็กผ่าตัด (diverticulectomy/segmental resection)', ok: true, fb: 'เลือดออกมากต้องผ่าตัด' },
          { t: 'ให้ PPI อย่างเดียว', ok: false, fb: 'ไม่แก้สาเหตุ' },
          { t: 'Colonoscopy ซ้ำ', ok: false, fb: 'มองไม่เห็นตำแหน่ง ileum ส่วนนั้น' },
          { t: 'ติดตามอาการ', ok: false, fb: 'มีโอกาสเลือดออกซ้ำรุนแรง' }
        ] }
      ],
      takeaway: 'Meckel’s scan = 99mTcO4⁻ จับ gastric mucosa · H2 blocker ช่วยเพิ่มความไว · เด็กถ่ายเลือดไม่ปวด',
      tell: 'งดอาหาร 4–6 ชม. อาจให้ยาลดกรดก่อน ถ่ายภาพท้องต่อเนื่องราว 1 ชม.'
    },
    {
      id: 'c_gi_bleed', sys: 'gi', level: 2, ref: 'p73',
      title: 'ถ่ายเป็นเลือดเป็นพัก ๆ ส่องกล้องไม่เจอ',
      vignette: 'ชาย 72 ปี ถ่ายเป็นเลือดแดงเป็นพัก ๆ 3 ครั้งใน 2 สัปดาห์ ต้องให้เลือด 4 ยูนิต gastroscopy และ colonoscopy ไม่พบจุดเลือดออก',
      facts: ['Hb ลดซ้ำ', 'Hemodynamics: stable ขณะนี้'],
      view: 'gi.bleed.empty', lesion: 'gi_bleed',
      steps: [
        { kind: 'order', q: 'ต้องการหาตำแหน่งเลือดออกที่ออกช้าและเป็นพัก ๆ?', opts: [
          { t: '99mTc-labelled RBC scan (ถ่ายต่อเนื่อง และถ่ายซ้ำได้ถึง 24 ชม.)', ok: true, fb: 'ไวต่อเลือดออก ~0.1 mL/min และตามดูได้นานกว่า CTA' },
          { t: 'CTA เท่านั้น', ok: false, fb: 'CTA ต้องการเลือดออก ≥0.5 mL/min ขณะสแกนพอดี' },
          { t: 'Gastric emptying', ok: false, fb: 'ไม่เกี่ยว' },
          { t: 'Bone scan', ok: false, fb: 'ไม่เกี่ยว' }
        ] },
        { kind: 'read', q: 'มี tracer ออกนอกหลอดเลือดที่ descending colon แล้วเคลื่อนไปตามลำไส้ แปลผล?', opts: [
          { t: 'Active bleeding ที่ left colon', ok: true, fb: 'Tracer ที่เคลื่อนตาม peristalsis คือเลือดในลำไส้' },
          { t: 'Normal blood pool', ok: false, fb: 'Blood pool จะอยู่นิ่งตามหลอดเลือด' },
          { t: 'Free pertechnetate ในกระเพาะ', ok: false, fb: 'ถ้า labelling ไม่ดีจะเห็นกระเพาะ/ไทรอยด์ ไม่ใช่ colon' },
          { t: 'Crohn’s', ok: false, fb: 'ต้องใช้ WBC scan' }
        ] },
        { kind: 'manage', q: 'ต่อไป?', opts: [
          { t: 'Targeted mesenteric angiography + embolisation (หรือ colonoscopy/ผ่าตัดเฉพาะส่วน)', ok: true, fb: 'RBC scan บอกตำแหน่งให้หัตถการตรงจุด' },
          { t: 'Total colectomy แบบไม่รู้ตำแหน่ง', ok: false, fb: 'ทำเมื่อหาตำแหน่งไม่ได้และเลือดออกรุนแรงเท่านั้น' },
          { t: 'ให้ PPI', ok: false, fb: 'ไม่ใช่ upper GI bleed' },
          { t: 'ให้เลือดอย่างเดียว', ok: false, fb: 'ต้องหยุดต้นเหตุ' }
        ] }
      ],
      takeaway: 'RBC scan ไวต่อเลือดออกช้าและเป็นพัก ๆ (0.1 mL/min) · ใช้นำทาง angiography',
      tell: 'เจาะเลือดติดฉลากแล้วฉีดกลับ ถ่ายต่อเนื่อง 60–90 นาที อาจเรียกกลับมาถ่ายซ้ำถ้ามีอาการเลือดออกอีก'
    },

    /* ---------------- ONCO / LYMPH ---------------- */
    {
      id: 'c_slnb', sys: 'onco', level: 1, ref: 'p32–38',
      title: 'มะเร็งเต้านมระยะแรก คลำรักแร้ไม่เจอ',
      vignette: 'หญิง 52 ปี ก้อนเต้านมซ้าย 1.8 ซม. biopsy เป็น invasive ductal carcinoma คลำต่อมน้ำเหลืองรักแร้ไม่ได้ US axilla ปกติ',
      facts: ['T1c', 'Clinically N0'],
      view: 'onco.slnb', lesion: 'slnb_breast',
      steps: [
        { kind: 'order', q: 'เพื่อ staging axilla โดยไม่ต้องเลาะต่อมน้ำเหลืองทั้งหมด ควรทำอะไร?', opts: [
          { t: '99mTc-nanocolloid lymphoscintigraphy + gamma probe ในห้องผ่าตัด (± blue dye)', ok: true, fb: 'หา sentinel node ด่านแรกเพื่อตัดตรวจ' },
          { t: '99mTc-sestaMIBI scintimammography', ok: false, fb: 'ใช้กรณี mammogram แปลผลยาก ไม่ใช่ staging axilla' },
          { t: 'Axillary lymph node dissection ทุกราย', ok: false, fb: 'เสี่ยงแขนบวม (lymphoedema) โดยไม่จำเป็น' },
          { t: 'Bone scan', ok: false, fb: 'ไม่ใช่ staging axilla และไม่จำเป็นในระยะแรก' }
        ] },
        { kind: 'read', q: 'จากจุดฉีด มีเส้นทางน้ำเหลืองไปถึงต่อมแรกที่รักแร้ซ้าย แปลผล?', opts: [
          { t: 'ต่อมแรกที่เห็นคือ sentinel node ทำเครื่องหมายบนผิวหนัง', ok: true, fb: 'Node แรกบนเส้นทางคือด่านแรก' },
          { t: 'เป็น metastasis แน่นอน', ok: false, fb: 'Lymphoscintigraphy บอกเส้นทาง ไม่ได้บอกว่ามีมะเร็ง' },
          { t: 'Lymphoedema', ok: false, fb: 'ไม่ใช่' },
          { t: 'Injection site extravasation', ok: false, fb: 'จุดฉีดถูกบังไว้ ต่อมที่เห็นอยู่ไกลออกไป' }
        ] },
        { kind: 'manage', q: 'Sentinel node ไม่มีมะเร็ง ต่อไป?', opts: [
          { t: 'ไม่ต้องเลาะรักแร้เพิ่ม (no ALND)', ok: true, fb: 'ลดภาวะแขนบวมได้มาก' },
          { t: 'ALND ทุกราย', ok: false, fb: 'ไม่จำเป็นเมื่อ SLN negative' },
          { t: 'ทำ SLNB ซ้ำ', ok: false, fb: 'ไม่จำเป็น' },
          { t: 'ให้ 131I', ok: false, fb: 'ไม่เกี่ยว' }
        ] }
      ],
      takeaway: 'SLNB: nanocolloid 20 MBq (เช้าวันผ่า) หรือ 40 MBq (วันก่อน) · SLN negative → no ALND',
      tell: 'ฉีดยาเข้าผิวหนังเหนือก้อน อาจเจ็บแสบเล็กน้อย ถ่ายภาพและทำเครื่องหมายบนผิว'
    },
    {
      id: 'c_lymphoma', sys: 'onco', level: 2, ref: 'p84–85',
      title: 'Hodgkin lymphoma หลังให้เคมี',
      vignette: 'ชาย 23 ปี Hodgkin lymphoma stage IIA bulky mediastinal mass ได้เคมีบำบัดครบ CT ยังเห็นก้อนเหลือ 3 ซม. ใน mediastinum',
      facts: ['Baseline PET: FDG avid', 'CT: residual mass 3 cm'],
      view: 'onco.lymphoma', lesion: 'lymphoma_resp',
      steps: [
        { kind: 'order', q: 'อยากรู้ว่าก้อนที่เหลือเป็น active disease หรือ fibrosis?', opts: [
          { t: '18F-FDG PET/CT', ok: true, fb: 'แยก viable tumour จาก fibrosis ได้ ซึ่ง CT ทำไม่ได้' },
          { t: 'CT ซ้ำอีก 1 เดือน', ok: false, fb: 'Fibrosis อาจค้างนานแม้หายแล้ว' },
          { t: '67Ga', ok: false, fb: 'ปัจจุบันแทนที่ด้วย FDG PET' },
          { t: 'Bone scan', ok: false, fb: 'ไม่เกี่ยว' }
        ] },
        { kind: 'read', q: 'ก้อนเหลือ uptake ต่ำกว่า liver (Deauville 1–3) แปลผล?', opts: [
          { t: 'Complete metabolic response (residual = fibrosis)', ok: true, fb: 'ใช้ liver/mediastinal blood pool เป็นตัวอ้างอิง' },
          { t: 'Active residual lymphoma', ok: false, fb: 'Uptake ต่ำกว่า liver ถือว่าตอบสนอง' },
          { t: 'Progressive disease', ok: false, fb: 'ไม่มีรอยโรคใหม่และ uptake ลดลง' },
          { t: 'Brown fat', ok: false, fb: 'ไม่ใช่ตำแหน่ง brown fat' }
        ] },
        { kind: 'manage', q: 'Management?', opts: [
          { t: 'ติดตามตามแผน โดยอาจไม่ต้องฉายรังสีเพิ่มตามโปรโตคอล PET-adapted', ok: true, fb: 'ลดพิษระยะยาวจาก RT ในคนหนุ่มสาว' },
          { t: 'Salvage chemo + stem cell transplant', ok: false, fb: 'สำหรับ refractory disease' },
          { t: 'ผ่าตัดก้อนออก', ok: false, fb: 'Fibrosis ไม่ต้องผ่า' },
          { t: 'Biopsy ทุกราย', ok: false, fb: 'ไม่จำเป็นเมื่อ CMR' }
        ] }
      ],
      takeaway: 'FDG PET แยก fibrosis จาก active lymphoma · Deauville เทียบ mediastinum/liver',
      tell: 'งดอาหาร 6 ชม. ห้ามออกกำลังหนัก 24 ชม. ก่อนตรวจ นอนพักเงียบ ๆ อุ่น ๆ 60 นาที (กัน brown fat)'
    },

    /* ---------------- HEAD & NECK / VASCULAR (new) ---------------- */
    {
      id: 'c_unknown_primary', sys: 'hn', level: 2, ref: 'p82–83',
      title: 'ก้อนที่คอ หาต้นตอไม่เจอ',
      vignette: 'ชาย 57 ปี สูบบุหรี่และดื่มสุรา คลำได้ก้อนที่คอขวาระดับ II แข็ง 3 ซม. FNA เป็น squamous cell carcinoma ส่องกล้อง ENT ไม่เห็น primary ชัดเจน',
      facts: ['FNA: SCC', 'Nasoendoscopy: ไม่เห็นรอยโรค'],
      view: 'hn.pet', lesion: 'neck_unknown_primary',
      steps: [
        { kind: 'order', q: 'ต้องการหา primary tumour และ staging ควรทำอะไร?', opts: [
          { t: '18F-FDG PET/CT ก่อน panendoscopy/biopsy', ok: true, fb: 'PET หา primary ที่ซ่อนอยู่ได้ดี และใช้วางแผน RT ต่อได้' },
          { t: 'Thyroid scan', ok: false, fb: 'SCC ไม่ได้มาจากไทรอยด์' },
          { t: 'Bone scan', ok: false, fb: 'ไม่ตอบคำถาม' },
          { t: 'ผ่าตัดเลาะคอทันที', ok: false, fb: 'ต้องรู้ primary และ stage ก่อน' }
        ] },
        { kind: 'read', q: 'นอกจากต่อมน้ำเหลืองที่คอ ยังพบ uptake ที่โคนลิ้นขวา แปลผล?', opts: [
          { t: 'Primary ที่ base of tongue', ok: true, fb: 'ชี้เป้าให้ biopsy ตรงจุด' },
          { t: 'Physiological lingual tonsil เสมอ', ok: false, fb: 'ต้อง biopsy ยืนยัน แม้ lymphoid tissue ปกติก็จับได้บ้าง' },
          { t: 'Vocal cord pitfall', ok: false, fb: 'ตำแหน่งต่างกัน' },
          { t: 'Brown fat', ok: false, fb: 'Brown fat สมมาตรสองข้างที่ supraclavicular' }
        ] },
        { kind: 'manage', q: 'ต่อไป?', opts: [
          { t: 'Targeted biopsy แล้วรักษาตาม MDT (chemoradiation/ผ่าตัด) ใช้ PET/CT วางแผน RT', ok: true, fb: 'PET/CT data ส่งเข้า RT simulator ได้' },
          { t: 'ให้ 131I', ok: false, fb: 'ไม่ใช่ thyroid cancer' },
          { t: 'ติดตามอาการ', ok: false, fb: 'มะเร็งต้องรักษา' },
          { t: 'ให้ยาฆ่าเชื้อ', ok: false, fb: 'ไม่ใช่การติดเชื้อ' }
        ] }
      ],
      takeaway: 'Neck node SCC + unknown primary → FDG PET/CT ก่อน panendoscopy · ระวัง pitfall: พูดระหว่างรอ = vocal cord ร้อน',
      tell: 'งดอาหาร 6 ชม. ระหว่างรอ 60 นาทีหลังฉีด ห้ามพูดคุยหรือเคี้ยว เพื่อไม่ให้กล้ามเนื้อจับยา'
    },
    {
      id: 'c_epiphora', sys: 'hn', level: 1, ref: 'p86–87',
      title: 'น้ำตาไหลตลอดเวลา',
      vignette: 'หญิง 68 ปี น้ำตาไหลล้นตาขวามา 6 เดือน ไม่มีตาแดง ไม่มีหนอง ตรวจตาเบื้องต้นปกติ',
      facts: ['ไม่มี conjunctivitis', 'เปลือกตาปกติ'],
      view: 'hn.dacryo', lesion: 'epiphora_block',
      steps: [
        { kind: 'order', q: 'อยากทราบว่าท่อน้ำตาตันหรือไม่ แบบ physiological และไม่ต้องอัดสารทึบรังสี?', opts: [
          { t: 'Lacrimal drainage scintigraphy (99mTcO4⁻ หยอดตา 1 หยด)', ok: true, fb: 'Physiological กว่า dacryocystography ที่อัดสารด้วยแรงดันจนท่อดูเหมือนเปิด' },
          { t: 'Thyroid scan', ok: false, fb: 'ใช้ pertechnetate เหมือนกันแต่คนละการตรวจ' },
          { t: 'CT brain', ok: false, fb: 'ไม่ประเมินการไหลของน้ำตา' },
          { t: 'Bone scan', ok: false, fb: 'ไม่เกี่ยว' }
        ] },
        { kind: 'read', q: 'ตาซ้ายเห็น tracer ไหลลง nasolacrimal duct เข้าโพรงจมูกใน 10 นาที ตาขวาค้างที่ lacrimal sac ไม่ลง แปลผล?', opts: [
          { t: 'Right nasolacrimal duct obstruction', ok: true, fb: 'Tracer ค้างไม่ลงโพรงจมูก' },
          { t: 'ปกติทั้งสองข้าง', ok: false, fb: 'ตาขวาไม่ไหลลง' },
          { t: 'Left obstruction', ok: false, fb: 'ข้างซ้ายไหลปกติ' },
          { t: 'Dry eye', ok: false, fb: 'ผู้ป่วยมีน้ำตาล้น ไม่ใช่ตาแห้ง' }
        ] },
        { kind: 'manage', q: 'Management?', opts: [
          { t: 'ส่ง oculoplastic surgeon พิจารณา dacryocystorhinostomy (DCR)', ok: true, fb: 'แก้ทางระบายน้ำตาที่ตัน' },
          { t: 'หยอดยาปฏิชีวนะตลอดชีวิต', ok: false, fb: 'ไม่แก้การอุดตัน' },
          { t: '131I', ok: false, fb: 'ไม่เกี่ยว' },
          { t: 'ไม่ต้องทำอะไร', ok: false, fb: 'มีอาการรบกวนและเสี่ยง dacryocystitis' }
        ] }
      ],
      takeaway: 'Epiphora → dacryoscintigraphy: 4 MBq pertechnetate หยอดตา ถ่ายด้วย pinhole collimator · ค้าง = ตัน',
      tell: 'หยอดยาเข้าตาข้างละ 1 หยด ไม่เจ็บ นั่งหน้ากล้องราว 20 นาที ไม่ต้องเตรียมตัว'
    },
    {
      id: 'c_graft', sys: 'hn', level: 3, ref: 'p139–141',
      title: 'ไข้หลังผ่าตัดใส่ graft หลอดเลือดแดงใหญ่',
      vignette: 'ชาย 69 ปี 4 เดือนหลังผ่าตัด aortic graft จาก AAA มีไข้ต่ำ ๆ น้ำหนักลด CT พบ soft tissue รอบ graft ไม่ชัดว่าเป็น fibrosis หรือ infection',
      facts: ['CRP 96', 'Blood culture: ไม่ขึ้นเชื้อ', 'CT: ill-defined peri-graft collection'],
      view: 'hn.vascular', lesion: 'graft_infection',
      steps: [
        { kind: 'order', q: 'CT/US ให้ anatomy แต่แยก fibrosis จาก infection ไม่ได้ ควรทำอะไร?', opts: [
          { t: '18F-FDG PET/CT หรือ 99mTc-HMPAO labelled WBC scan', ok: true, fb: 'ตามหนังสือ: HMPAO หรือ PET/CT ในรายที่สงสัย' },
          { t: 'Aortogram ซ้ำ', ok: false, fb: 'ดู lumen ไม่ได้ดูการอักเสบรอบ graft' },
          { t: 'V/Q scan', ok: false, fb: 'ไม่เกี่ยว' },
          { t: 'DMSA', ok: false, fb: 'ไม่เกี่ยว' }
        ] },
        { kind: 'read', q: 'FDG จับเข้มเฉพาะที่รอบ graft ตำแหน่งเดียวกับ collection บน CT แปลผล?', opts: [
          { t: 'Active graft infection', ok: true, fb: 'Focal intense uptake สอดคล้องกับการติดเชื้อ' },
          { t: 'Post-op fibrosis ปกติ', ok: false, fb: 'Fibrosis จะจับต่ำและกระจาย ไม่เข้มเฉพาะที่' },
          { t: 'Physiological bowel', ok: false, fb: 'ตำแหน่งตรงกับ graft บน CT fusion' },
          { t: 'Lymphoma', ok: false, fb: 'บริบทหลังผ่าตัด graft เข้าได้กับ infection มากกว่า' }
        ] },
        { kind: 'manage', q: 'Management?', opts: [
          { t: 'Prolonged IV antibiotics + ปรึกษา vascular surgeon (มักต้องเอา graft ออกและ revascularise)', ok: true, fb: 'Graft infection อัตราตายสูง ต้องรักษาเต็มที่' },
          { t: 'ยาฆ่าเชื้อกิน 1 สัปดาห์', ok: false, fb: 'ไม่พอสำหรับ prosthetic infection' },
          { t: 'ติดตามด้วย CT อย่างเดียว', ok: false, fb: 'เสี่ยง aorto-enteric fistula / rupture' },
          { t: 'ให้ steroid', ok: false, fb: 'ทำให้การติดเชื้อแย่ลง' }
        ] }
      ],
      takeaway: 'Vascular graft infection: Arteriography → CT/US → HMPAO WBC หรือ PET/CT ในรายสงสัย',
      tell: 'PET/CT งดอาหาร 6 ชม. · WBC scan ต้องเจาะเลือดไปติดฉลากก่อน ถ่ายที่ 1 และ 3 ชม.'
    }
  ];

  /* ORDER GUIDE: clinical question → best nuclear medicine test */
  const ORDER_GUIDE = [
    { sys: 'bone', q: 'มะเร็ง (prostate/breast/lung) สงสัยกระจายไปกระดูก', test: 'Whole-body bone scan', tracer: '99mTc-MDP/HDP 600 MBq', first: 'Bone scan ไวกว่า X-ray · X-ray/MRI เฉพาะจุดเพื่อยืนยัน', prep: 'ไม่ต้องงดอาหาร ดื่มน้ำมาก ถ่ายที่ 2–4 ชม.', go: 'bone_mets' },
    { sys: 'bone', q: 'ปวดกระดูก X-ray ปกติ สงสัย stress / occult fracture', test: 'Bone scan (หรือ MRI)', tracer: '99mTc-MDP', first: 'MRI ถ้ามี · bone scan บวกภายใน 24–72 ชม.', prep: 'ไม่ต้องเตรียม', go: 'stress_fx' },
    { sys: 'bone', q: 'แยก osteomyelitis กับ cellulitis', test: '3-phase bone scan', tracer: '99mTc-MDP', first: 'MRI เป็นทางเลือกหลัก', prep: 'ไม่ต้องเตรียม ถ่าย flow ทันทีที่ฉีด', go: 'osteomyelitis' },
    { sys: 'bone', q: 'ข้อเทียมปวด: ติดเชื้อหรือหลวม?', test: 'Labelled WBC + marrow scan', tracer: '99mTc-HMPAO WBC 200 MBq', first: 'Aspiration + culture', prep: 'เจาะเลือดติดฉลากก่อน', go: 'pji_vs_loosen' },
    { sys: 'endo', q: 'Thyrotoxicosis: Graves / toxic nodule / thyroiditis?', test: 'Thyroid scan', tracer: '99mTcO4⁻ 80 MBq (หรือ 123I 20 MBq)', first: 'TFT + TRAb', prep: '99mTc ไม่ต้องหยุดยา · 123I ต้องหยุดยาต้านไทรอยด์ · ห้ามได้ iodine contrast ก่อน', go: 'thyroiditis' },
    { sys: 'endo', q: 'ก้อนไทรอยด์เดี่ยว', test: 'US + FNA เป็นหลัก (scan เมื่อ TSH ต่ำ)', tracer: '99mTcO4⁻', first: 'US + FNA · cold nodule โอกาสมะเร็ง ~5%', prep: 'ไม่ต้องเตรียม', go: 'cold_nodule' },
    { sys: 'endo', q: 'Hypercalcaemia + PTH สูง หาตำแหน่ง adenoma', test: 'Dual-phase sestaMIBI', tracer: '99mTc-sestaMIBI', first: 'Biochemistry ยืนยันก่อน แล้ว MIBI + US', prep: 'ไม่ต้องเตรียม · ภาพ early คลุมทรวงอก', go: 'pt_adenoma' },
    { sys: 'endo', q: 'สงสัย pheochromocytoma', test: '123I-MIBG', tracer: '123I-MIBG + KI block', first: 'Metanephrines → CT/MRI', prep: 'กินยาบล็อกไทรอยด์ หยุดยาที่รบกวน (เช่น labetalol, TCA)', go: 'pheo_mibg' },
    { sys: 'endo', q: 'สงสัย Conn’s (adrenal cortex)', test: 'Adrenal cortical scan', tracer: '131I-iodocholesterol', first: 'Aldosterone/renin → CT', prep: 'บล็อกไทรอยด์ ถ่ายหลายวัน', go: 'conns_adrenal' },
    { sys: 'endo', q: 'Carcinoid / neuroendocrine tumour', test: 'Somatostatin receptor imaging', tracer: '68Ga-DOTATATE PET หรือ 111In-octreotide', first: 'Biochemistry (5-HIAA, chromogranin)', prep: 'อาจหยุด somatostatin analogue ก่อน', go: 'net_dotatate' },
    { sys: 'endo', q: 'Pituitary, pancreas, ovary, testis', test: 'ไม่ใช้ NM เป็นหลัก', tracer: '—', first: 'MRI / US / CT ตามอวัยวะ (หนังสือ: "no place for NM")', prep: '—', go: null },
    { sys: 'cardiac', q: 'เจ็บอก สงสัย CAD ออกกำลังไม่ได้', test: 'Pharmacological stress/rest MPI', tracer: '99mTc-sestaMIBI/tetrofosmin 800 MBq', first: 'Exercise ECG ถ้าทำได้', prep: 'งดคาเฟอีน 12–24 ชม. ก่อน adenosine/dipyridamole', go: 'rev_ischemia' },
    { sys: 'cardiac', q: 'Fixed defect: ยังมีกล้ามเนื้อรอดไหม (ก่อน revascularise)', test: 'Viability PET', tracer: '18F-FDG + perfusion', first: 'MPI แสดง fixed defect', prep: 'Glucose loading/คุมน้ำตาล', go: 'hibernating' },
    { sys: 'cardiac', q: 'ติดตาม LVEF ระหว่างได้ doxorubicin/Herceptin', test: 'MUGA', tracer: '99mTc-RBC', first: 'Echo ก็ใช้ได้', prep: 'ไม่ต้องเตรียม', go: 'cardiotox_muga' },
    { sys: 'lung', q: 'สงสัย PE (โดยเฉพาะ CXR ปกติ / ตั้งครรภ์ / แพ้ contrast / ไตเสื่อม)', test: 'V/Q scan', tracer: '99mTc-MAA + 81mKr (หรือ Technegas)', first: 'Wells + D-dimer · CTPA ถ้า CXR ผิดปกติ', prep: 'CXR ภายใน 24 ชม. · ฉีดเส้นใหม่', go: 'pe_vq' },
    { sys: 'lung', q: 'ก่อน pneumonectomy: ปอดที่เหลือพอไหม', test: 'Quantitative perfusion scan', tracer: '99mTc-MAA', first: 'Spirometry', prep: 'ไม่ต้องเตรียม', go: 'preop_split' },
    { sys: 'lung', q: 'Staging NSCLC / SPN', test: 'FDG PET/CT', tracer: '18F-FDG 350 MBq', first: 'CT chest', prep: 'งดอาหาร 6 ชม. คุมน้ำตาล พักเงียบ 60 นาที', go: 'lung_staging' },
    { sys: 'renal', q: 'หลัง febrile UTI ในเด็ก ดู renal scar', test: 'DMSA static', tracer: '99mTc-DMSA', first: 'US kidney', prep: 'ทำ ~6 เดือนหลังติดเชื้อ', go: 'cortical_scar' },
    { sys: 'renal', q: 'Hydronephrosis: อุดตันจริงไหม', test: 'MAG3 + furosemide', tracer: '99mTc-MAG3', first: 'US', prep: 'ดื่มน้ำให้พอ', go: 'puj_obstruct' },
    { sys: 'renal', q: 'เด็กโตที่ควบคุมปัสสาวะได้ ดู VUR โดยไม่ใส่สายสวน', test: 'Indirect radionuclide cystography', tracer: '99mTc-MAG3 (ต่อท้าย renogram)', first: 'MCUG ในเด็กเล็ก', prep: 'เด็กต้องให้ความร่วมมือปัสสาวะหน้ากล้อง', go: 'vur_reflux' },
    { sys: 'brain', q: 'Parkinsonism vs essential tremor / DLB vs Alzheimer', test: 'DaTscan', tracer: '123I-FP-CIT', first: 'Clinical + MRI', prep: 'บล็อกไทรอยด์ หยุดยาที่รบกวน DAT', go: 'parkinson_dlb' },
    { sys: 'brain', q: 'Dementia: แยก Alzheimer', test: 'Cerebral perfusion SPECT / FDG PET', tracer: '99mTc-HMPAO 500 MBq / 18F-FDG', first: 'MRI แยก multi-infarct', prep: 'ฉีดในห้องเงียบ หลับตา', go: 'alzheimer' },
    { sys: 'brain', q: 'ลมชักดื้อยาก่อนผ่าตัด', test: 'Interictal FDG PET ± ictal SPECT', tracer: '18F-FDG / 99mTc-HMPAO', first: 'MRI + video EEG', prep: 'Ictal: เฝ้า EEG ฉีดทันทีที่ชัก', go: 'epilepsy_focus' },
    { sys: 'brain', q: 'Ring-enhancing lesion ใน HIV+', test: 'FDG PET', tracer: '18F-FDG', first: 'MRI + toxoplasma serology', prep: 'งดอาหาร 6 ชม.', go: 'hiv_cns' },
    { sys: 'brain', q: 'ยืนยัน brain death เมื่อ clinical test เชื่อไม่ได้ (supplement)', test: 'Cerebral perfusion scan', tracer: '99mTc-HMPAO', first: 'Clinical brain death criteria', prep: '—', go: 'brain_death' },
    { sys: 'gi', q: 'สงสัย acute cholecystitis (US ไม่ชัด)', test: 'HIDA scan', tracer: '99mTc-IDA', first: 'US', prep: 'งดอาหาร 4–6 ชม.', go: 'acute_chole' },
    { sys: 'gi', q: 'Bile leak หลังผ่าตัดถุงน้ำดี', test: 'HIDA scan', tracer: '99mTc-IDA', first: 'US/CT ดู collection', prep: '—', go: 'bile_leak' },
    { sys: 'gi', q: 'เด็กถ่ายเลือดไม่ปวด', test: 'Meckel’s scan', tracer: '99mTcO4⁻', first: '—', prep: 'งดอาหาร · H2 blocker', go: 'meckel_div' },
    { sys: 'gi', q: 'Lower GI bleed เป็นพัก ๆ ส่องกล้องไม่เจอ', test: 'Labelled RBC scan', tracer: '99mTc-RBC 400 MBq', first: 'Endoscopy · CTA ถ้าออกเร็ว', prep: '—', go: 'gi_bleed' },
    { sys: 'gi', q: 'เบาหวาน คลื่นไส้อิ่มเร็ว สงสัย gastroparesis', test: 'Gastric emptying', tracer: '99mTc-colloid (solid) + 111In-DTPA (liquid) 12 MBq', first: 'Endoscopy แยก obstruction', prep: 'งดอาหาร 6 ชม. หยุดยาที่มีผลต่อลำไส้', go: 'gastroparesis' },
    { sys: 'gi', q: 'กลืนลำบาก ดู oesophageal transit', test: 'Oesophageal transit study', tracer: '99mTc-DTPA 12 MBq (กลืน)', first: 'Endoscopy / barium swallow', prep: 'งดอาหาร', go: null },
    { sys: 'gi', q: 'Crohn’s: active ไหม / ตำแหน่งไหน', test: 'Labelled WBC scan', tracer: '99mTc-HMPAO WBC', first: 'Colonoscopy / MR enterography', prep: '—', go: 'crohn_wbc' },
    { sys: 'onco', q: 'Breast CA/melanoma clinically N0', test: 'Sentinel node lymphoscintigraphy', tracer: '99mTc-nanocolloid 20–40 MBq', first: 'US axilla', prep: 'ไม่ต้องเตรียม', go: 'slnb_breast' },
    { sys: 'onco', q: 'Mammogram แปลผลยาก (หลังผ่าตัด/ฉายแสง, เต้านมแน่น)', test: 'Scintimammography', tracer: '99mTc-sestaMIBI 900 MBq (ฉีดที่เท้า)', first: 'Mammogram + US + biopsy', prep: 'ไม่ต้องเตรียม', go: 'scintimammo' },
    { sys: 'onco', q: 'ขาบวม: lymphoedema หรือ venous?', test: 'Lymphoscintigraphy', tracer: '99mTc-nanocolloid (ฉีดซอกนิ้วเท้า)', first: 'Doppler US', prep: '—', go: 'lymphedema' },
    { sys: 'onco', q: 'Lymphoma staging / ประเมินหลังเคมี', test: 'FDG PET/CT', tracer: '18F-FDG', first: 'CT + biopsy', prep: 'งดอาหาร 6 ชม. อุ่นร่างกาย', go: 'lymphoma_resp' },
    { sys: 'hn', q: 'ก้อนที่คอ SCC หา primary ไม่เจอ', test: 'FDG PET/CT', tracer: '18F-FDG 350 MBq', first: 'ENT exam + FNA', prep: 'งดอาหาร 6 ชม. ห้ามพูดระหว่างรอ', go: 'neck_unknown_primary' },
    { sys: 'hn', q: 'เสียงแหบ พบ vocal cord ผิดปกติ ต้อง staging', test: 'FDG PET/CT', tracer: '18F-FDG', first: 'Laryngoscopy + biopsy', prep: 'ห้ามพูดระหว่างรอ', go: 'vocal_cord_ca' },
    { sys: 'hn', q: 'น้ำตาไหลล้น (epiphora)', test: 'Lacrimal drainage scintigraphy', tracer: '99mTcO4⁻ 4 MBq หยอดตา', first: 'ตรวจตา', prep: 'ไม่ต้องเตรียม', go: 'epiphora_block' },
    { sys: 'hn', q: 'ไข้หลังใส่ vascular graft', test: 'WBC scan หรือ FDG PET/CT', tracer: '99mTc-HMPAO WBC 200 MBq / 18F-FDG', first: 'CT / US', prep: 'PET: งดอาหาร 6 ชม.', go: 'graft_infection' }
  ];

  /* Quick-reference: what to tell the patient (book p153–155) */
  const PATIENT_TALK = [
    'การเตรียมตัวต่างกันในแต่ละการตรวจ ให้ทำตามใบนัด',
    'สารรังสีส่วนใหญ่ฉีดเข้าเส้น บางครั้งให้กินหรือสูด แทบไม่เจ็บ',
    'มักต้องรอระยะหนึ่งให้สารไปสะสมที่อวัยวะก่อนถ่ายภาพ บางการตรวจต้องมาหลายวัน',
    'ใช้ปริมาณรังสีต่ำที่สุดที่ได้ภาพดี (ALARA) สารส่วนใหญ่หมดจากร่างกายใน 24 ชม.',
    'แจ้งเจ้าหน้าที่ถ้าตั้งครรภ์ หรือสงสัย หรือให้นมบุตร',
    'ไม่ควรพาเด็กเล็กมาด้วยถ้าเด็กไม่ใช่ผู้ป่วย'
  ];

  /* REAL FILM: ภาพสแกนจริงที่เจ้าของอัปเอง (teaching file ที่ได้รับอนุญาต / CC license)
   * วางไฟล์ไว้ที่ assets/nukie/real/ แล้วเพิ่มรายการ: lesionId: [{ src, credit, note }]
   * ตัวอย่าง: bone_mets: [{ src: 'assets/nukie/real/bone_mets_1.jpg', credit: 'ภาพจาก ... (CC BY 4.0)', note: 'Ant/Post WB' }]
   * ห้ามใช้ภาพจากหนังสือ Frank (หนังสือห้ามนำภาพไปใช้ในงานอื่น) */
  const REAL = {};

  window.NUKIE_CASES = { CASES, ORDER_GUIDE, PATIENT_TALK, REAL };
})();
