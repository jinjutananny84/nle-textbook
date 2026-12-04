# Notes & Implementation Decisions — MEQ Symptom Trail & Case Quest (`v220`)

บันทึกการตัดสินใจระหว่างพัฒนาฟีเจอร์ **ตามรอยอาการ (`#/trail`)** และ **MEQ Case Quest (`#/meq`)** ตาม `data/meq/MEQ-BRIEF.md`:

## 1. การรวมเป็นฟีเจอร์เดียวชื่อ "12" (`v221`)
- รวมปุ่มบน Topbar, Sidebar, Study Side Panel และ `DRAFT_REGISTRY` (`meqTrail`) เป็นฟีเจอร์เดียวชื่อ **12** (ไอคอนน้องหัวใจ B7 ชายวัยกลางคน กรอบสีรุ้งสไตล์ TEN)
- ด้านบนของหน้ามีแท็บสลับทันทีระหว่าง **ตามรอยอาการ (6 ด่าน)** และ **Mock Test MEQ (สอบจับเวลา 4 Parts)** และยังคงรองรับทั้งลิงก์ `#/trail`, `#/meq`, และ `#/12`
- ซ่อนไว้เฉพาะบัญชีเจ้าของ (`jinjuta.nanny84@docchula.com`) และ `localhost` ตามกฎใน `AGENTS.md`

## 2. สูตรคำนวณคะแนนตรวจเอง (Self-Grading Checklist ใน `#/meq`)
- ในบางข้อจำนวนรายการใน `answerKey[]` มากกว่าคะแนนเต็ม `points` (เช่น `points: 6` แต่มี 7 ประเด็นเพราะโจทย์ถาม "อย่างน้อย 6 ข้อ") และบางข้อมีรายการน้อยกว่าคะแนนเต็ม
- ใช้สูตรที่โปร่งใสและไม่เกินคะแนนเต็ม:
  - ถ้า `answerKey.length >= points`: ติ๊ก 1 ข้อ = 1 คะแนน และจำกัดสูงสุดที่ `points`
  - ถ้า `answerKey.length < points`: คำนวณตามสัดส่วน `(checked / answerKey.length) * points` ปัดทีละ `0.5` และจำกัดสูงสุดที่ `points`
- บันทึกผลลง `S.meq.attempts` (สูงสุด 80 ครั้งล่าสุด) พร้อมเพิ่ม smart merge ใน `assets/sync.js` (รวมตาม `id` ไม่ทับกันเวลาฝึกบน iPad กับคอมพิวเตอร์)

## 3. การรองรับระบบอื่น (B2–B10) อัตโนมัติเมื่อ Claude เพิ่มข้อมูลภายหลัง
- ทั้ง `#/trail` และ `#/meq` โหลดรายชื่อระบบจาก `data/meq/index.json` โดยตรง
- `assets/meq/meqArt.js` วาดตัวละคร Bauhaus Lineless เฉพาะตัวครบ 3 อาการของ B7 (`b7-chest-pain`, `b7-dyspnea-edema`, `b7-palpitation-syncope`) และมีตัวสร้างตัวละคร Bauhaus Lineless + ไอคอนกรอบเรขาคณิต 3B (64×64) อัตโนมัติตามชื่อโรคและพาเลตต์สีของแต่ละระบบ (B2–B10) เพื่อให้ระบบใหม่ที่เพิ่มเข้ามาในอนาคตแสดงผลสวยงามทันทีโดยไม่ต้องแก้โค้ดเพิ่ม

## 4. รายละเอียดความปลอดภัยของ UI & Bug Fix จากการทดสอบ
- ใช้ attribute `data-meq-reveal` แทน `data-reveal` สำหรับโหมดซ่อนเฉลยใน `#/trail` เพื่อไม่ให้ชนกับ click handler กลาง `[data-reveal]` ของตำราใน `assets/app.js`
- กำหนด `font-size: 16px` ให้ `textarea` ใน `#/meq` เพื่อกัน iPadOS/iOS Safari ซูมหน้าจออัตโนมัติตอนพิมพ์คำตอบ และใช้ `flex-wrap: wrap` ในห่วงโซ่ Pathophysiology (Stop 6) บน Desktop + เรียงบนลงล่างบนมือถือเพื่อไม่ให้เนื้อหาล้นขอบ

## 5. อัปเดตแนวสอบใหม่ "Search × Approach" (`v222`)
- **4 แท็บในฟีเจอร์ `12`:** รวม **ตามรอยอาการ (`#/trail`)**, **Mock Test 3 ด่าน (`#/meq`)**, **สรุปการสืบค้น (`#/meq/guide`)**, และ **Drill สืบค้น (`#/meq/drill`)** ไว้ในหัวหน้าเว็บเดียว
- **Mock Test 3 ด่าน (`search3`):** 8 เคสที่มี `stations[]` (B3–B10) รันแบบ 3 ด่านจับเวลา 3/3/9 นาที (Station 2 แสดงตาราง Lab พร้อม Flag สี `H`/`L`, Station 3 แสดง Paper Abstract แบ่งหัวข้อ Background/Methods/Results/Conclusions + ลิงก์ DOI อ่านง่ายบน iPad) และเก็บโหมด 4 Parts เดิมไว้ในแท็บย่อย "Approach Practice 4 Parts"
- **Gemini ตรวจคำตอบ (`assets/meq/meqGemini.js`):** เก็บ API Key เฉพาะใน `localStorage['nle.geminiKey']` (ตั้งค่าได้ในหน้า `#/owner` เฉพาะเจ้าของ ไม่ซิงค์ขึ้น Cloud / Firebase) และส่งเฉพาะคำถาม + answerKey + points + คำตอบของนิสิตไปตรวจ โดยติ๊ก `hits` ให้อัตโนมัติและให้ผู้ใช้ปรับแก้เองได้
