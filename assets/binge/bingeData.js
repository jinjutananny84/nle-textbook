/* Binge — Complete B8 Gastrointestinal & Hepatobiliary System Data (32 Visual Mnemonic Cards + 4-Layer Atlas + 3 Grouped Maps) */
(function () {
  'use strict';

  const ICON_INNER = {
    // === ♥ ANATOMY · VESSEL · EMBRYO (7) ===
    retro: '<rect x="10" y="14" width="44" height="36" rx="8" fill="#1e293b" stroke="#5eead4" stroke-width="2.2"/><path d="M12,34 Q32,42 52,34" fill="none" stroke="#fde047" stroke-width="2.4" stroke-dasharray="4 2"/><circle cx="22" cy="42" r="5" fill="#fb7185" fill-opacity="0.55" stroke="#fda4af" stroke-width="1.6"/><circle cx="42" cy="42" r="5" fill="#fb7185" fill-opacity="0.55" stroke="#fda4af" stroke-width="1.6"/><text x="32" y="27" text-anchor="middle" font-size="8.5" fill="#5eead4" font-weight="800">SAD PUCKER</text>',
    vessels: '<path d="M32,10 L32,54" stroke="#ef4444" stroke-width="5.5" stroke-linecap="round"/><path d="M32,20 L16,14 M32,20 L48,14 M32,34 L48,34 M32,46 L16,50" stroke="#fda4af" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="20" r="3.5" fill="#fde047"/><circle cx="32" cy="34" r="3.5" fill="#5eead4"/><circle cx="32" cy="46" r="3.5" fill="#a78bfa"/><text x="12" y="34" font-size="7.5" fill="#fde047" font-weight="800">T12</text>',
    spleen: '<path d="M22,16 C38,14 48,26 44,40 C40,52 24,52 18,40 C14,30 16,20 22,16 Z" fill="#a855f7" fill-opacity="0.45" stroke="#d8b4fe" stroke-width="2.4"/><path d="M24,24 L36,36 M36,22 L28,38" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/><text x="32" y="59" text-anchor="middle" font-size="8.5" fill="#fca5a5" font-weight="800">RIB 9-11</text>',
    portal: '<path d="M16,46 L32,32 L48,46 M32,32 L32,14" fill="none" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="14" r="5" fill="#ef4444" stroke="#fde047" stroke-width="1.6"/><path d="M14,22 Q20,16 26,22 M38,22 Q44,16 50,22" fill="none" stroke="#f472b6" stroke-width="2.2"/><text x="32" y="58" text-anchor="middle" font-size="8.5" fill="#7dd3fc" font-weight="800">SHUNT</text>',
    ischemia: '<path d="M16,46 L16,20 L48,20 L48,44 L36,44" fill="none" stroke="#64748b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="48" cy="20" r="7.5" fill="#ef4444" fill-opacity="0.55" stroke="#fde047" stroke-width="2"/><circle cx="36" cy="44" r="6.5" fill="#ef4444" fill-opacity="0.55" stroke="#fde047" stroke-width="2"/><text x="30" y="58" text-anchor="middle" font-size="8" fill="#fca5a5" font-weight="800">WATERSHED</text>',
    atresia: '<circle cx="24" cy="28" r="11" fill="#38bdf8" fill-opacity="0.28" stroke="#7dd3fc" stroke-width="2.5"/><circle cx="42" cy="30" r="8.5" fill="#38bdf8" fill-opacity="0.28" stroke="#7dd3fc" stroke-width="2.5"/><line x1="16" y1="28" x2="32" y2="28" stroke="#fde047" stroke-width="2"/><line x1="36" y1="30" x2="48" y2="30" stroke="#fde047" stroke-width="2"/><text x="32" y="56" text-anchor="middle" font-size="8.5" fill="#fde047" font-weight="800">2-BUBBLE</text>',
    meckel: '<path d="M10,32 L54,32" fill="none" stroke="#5eead4" stroke-width="8" stroke-linecap="round"/><path d="M32,32 L32,16 C32,11 40,11 40,16 L40,32" fill="#fb7185" fill-opacity="0.4" stroke="#fda4af" stroke-width="2.4"/><text x="32" y="54" text-anchor="middle" font-size="9" fill="#fde047" font-weight="900">RULE OF 2</text>',

    // === ◆ UPPER GI · ACID & PANCREAS (7) ===
    achalasia: '<path d="M18,10 L18,32 C18,40 30,44 32,54 C34,44 46,40 46,32 L46,10" fill="#38bdf8" fill-opacity="0.24" stroke="#7dd3fc" stroke-width="2.6" stroke-linejoin="round"/><path d="M22,22 L42,22" stroke="#fde047" stroke-width="2" stroke-dasharray="3 2"/><text x="32" y="61" text-anchor="middle" font-size="8" fill="#fde047" font-weight="800">BEAK</text>',
    gerd: '<path d="M22,12 L22,34 C16,38 14,50 26,52 L40,52 C48,50 48,38 40,34 L40,12" fill="#1e293b" stroke="#fb923c" stroke-width="2.4"/><path d="M31,44 L31,18 M25,24 L31,17 L37,24" fill="none" stroke="#f43f5e" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="31" cy="46" r="3" fill="#fde047"/>',
    mallory: '<path d="M22,10 L22,52 M42,10 L42,52" stroke="#cbd5e1" stroke-width="2.6" stroke-linecap="round"/><path d="M32,20 L29,28 L35,34 L31,44" fill="none" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="40" r="2.5" fill="#fb7185"/><circle cx="40" cy="42" r="2.5" fill="#fb7185"/>',
    pud: '<path d="M18,16 C14,30 16,48 34,50 C46,50 50,36 44,24 C40,16 32,16 28,22" fill="#fb923c" fill-opacity="0.22" stroke="#fdba74" stroke-width="2.6"/><circle cx="34" cy="36" r="8" fill="#ef4444" fill-opacity="0.45" stroke="#fde047" stroke-width="2"/><path d="M31,33 L37,39 M37,33 L31,39" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',
    gastricca: '<circle cx="32" cy="30" r="16" fill="#f472b6" fill-opacity="0.24" stroke="#f9a8d4" stroke-width="2.6"/><circle cx="32" cy="24" r="10" fill="#0b1122" stroke="#5eead4" stroke-width="1.6"/><ellipse cx="32" cy="41" rx="8" ry="3.2" fill="#fde047"/><text x="32" y="59" text-anchor="middle" font-size="8.2" fill="#fbcfe8" font-weight="800">SIGNET</text>',
    hormones: '<rect x="12" y="14" width="40" height="34" rx="10" fill="#1e293b" stroke="#fde047" stroke-width="2.2"/><text x="32" y="29" text-anchor="middle" font-size="9.5" fill="#fde047" font-weight="900">H+ ↑↑</text><text x="32" y="42" text-anchor="middle" font-size="8" fill="#5eead4" font-weight="800">ZES·CCK</text>',
    pancreatitis: '<path d="M12,34 C16,22 36,20 50,28 C54,32 52,40 44,42 C32,44 16,44 12,34 Z" fill="#fbbf24" fill-opacity="0.32" stroke="#fde047" stroke-width="2.4"/><path d="M24,22 C24,14 30,14 30,22 C33,16 38,16 37,24" fill="#ef4444" stroke="#fca5a5" stroke-width="1.6"/><text x="32" y="57" text-anchor="middle" font-size="8.2" fill="#fca5a5" font-weight="800">LIPASE↑</text>',

    // === ★ LIVER & BILIARY (6) ===
    jaundice: '<circle cx="32" cy="30" r="16" fill="#facc15" fill-opacity="0.35" stroke="#fde047" stroke-width="2.6"/><ellipse cx="26" cy="28" rx="4.5" ry="3" fill="#fef08a" stroke="#ca8a04" stroke-width="1.2"/><ellipse cx="38" cy="28" rx="4.5" ry="3" fill="#fef08a" stroke="#ca8a04" stroke-width="1.2"/><circle cx="26" cy="28" r="1.4" fill="#0f172a"/><circle cx="38" cy="28" r="1.4" fill="#0f172a"/><text x="32" y="58" text-anchor="middle" font-size="8.5" fill="#fde047" font-weight="800">BILI ↑</text>',
    gallstone: '<path d="M26,12 L26,24 C16,28 16,48 32,50 C48,48 48,28 38,24 L38,12" fill="#22c55e" fill-opacity="0.28" stroke="#4ade80" stroke-width="2.4"/><circle cx="27" cy="38" r="4.5" fill="#fde047"/><circle cx="37" cy="40" r="4" fill="#fb923c"/><circle cx="32" cy="32" r="3.5" fill="#f59e0b"/>',
    hbv: '<circle cx="32" cy="30" r="17" fill="#1e293b" stroke="#fb923c" stroke-width="2.6"/><circle cx="32" cy="30" r="9" fill="#ef4444" fill-opacity="0.4" stroke="#fca5a5" stroke-width="1.8"/><circle cx="32" cy="10" r="2.6" fill="#fde047"/><circle cx="52" cy="30" r="2.6" fill="#fde047"/><circle cx="12" cy="30" r="2.6" fill="#fde047"/><text x="32" y="58" text-anchor="middle" font-size="8.5" fill="#fed7aa" font-weight="800">HBsAg</text>',
    cirrhosis: '<path d="M12,38 C12,20 26,14 48,18 C54,20 52,32 42,36 C32,40 22,48 14,44 Z" fill="#b45309" fill-opacity="0.45" stroke="#fbbf24" stroke-width="2.4"/><circle cx="24" cy="28" r="4" fill="#f59e0b" fill-opacity="0.65"/><circle cx="34" cy="25" r="3.5" fill="#f59e0b" fill-opacity="0.65"/><circle cx="29" cy="35" r="3.5" fill="#f59e0b" fill-opacity="0.65"/><text x="32" y="58" text-anchor="middle" font-size="8.2" fill="#5eead4" font-weight="800">SAAG≥1.1</text>',
    wilson: '<circle cx="32" cy="30" r="17" fill="#0f172a" stroke="#d97706" stroke-width="4.5"/><circle cx="32" cy="30" r="11" fill="#38bdf8" fill-opacity="0.45" stroke="#7dd3fc" stroke-width="1.5"/><circle cx="32" cy="30" r="5" fill="#020617"/><text x="32" y="58" text-anchor="middle" font-size="8.2" fill="#fbbf24" font-weight="800">Cu · Fe</text>',
    hcc: '<path d="M12,40 C12,20 28,14 50,18 C54,22 50,34 40,38 C30,42 20,48 12,40 Z" fill="#991b1b" fill-opacity="0.4" stroke="#f87171" stroke-width="2.2"/><circle cx="32" cy="28" r="8" fill="#ef4444" stroke="#fde047" stroke-width="2.2"/><text x="32" y="58" text-anchor="middle" font-size="8.5" fill="#fca5a5" font-weight="800">AFP ↑</text>',

    // === △ LOWER GI · IBD & CANCER (6) ===
    gibleed: '<path d="M32,12 C22,26 18,34 18,40 A14,14 0 0,0 46,40 C46,34 42,26 32,12 Z" fill="#ef4444" fill-opacity="0.55" stroke="#fca5a5" stroke-width="2.4"/><line x1="14" y1="36" x2="50" y2="36" stroke="#fde047" stroke-width="2" stroke-dasharray="3 2"/><text x="32" y="59" text-anchor="middle" font-size="8" fill="#fde047" font-weight="800">TREITZ</text>',
    crohn: '<rect x="12" y="14" width="17" height="15" rx="4" fill="#fb923c" fill-opacity="0.4" stroke="#fdba74" stroke-width="2"/><rect x="35" y="14" width="17" height="15" rx="4" fill="#fb923c" fill-opacity="0.4" stroke="#fdba74" stroke-width="2"/><rect x="12" y="34" width="17" height="15" rx="4" fill="#fb923c" fill-opacity="0.4" stroke="#fdba74" stroke-width="2"/><rect x="35" y="34" width="17" height="15" rx="4" fill="#fb923c" fill-opacity="0.4" stroke="#fdba74" stroke-width="2"/><text x="32" y="60" text-anchor="middle" font-size="8" fill="#fde047" font-weight="800">SKIP</text>',
    uc: '<rect x="18" y="12" width="28" height="38" rx="4" fill="#f43f5e" fill-opacity="0.28" stroke="#fb7185" stroke-width="3"/><line x1="25" y1="14" x2="25" y2="48" stroke="#fda4af" stroke-width="1.8" stroke-dasharray="3 2"/><line x1="39" y1="14" x2="39" y2="48" stroke="#fda4af" stroke-width="1.8" stroke-dasharray="3 2"/><text x="32" y="60" text-anchor="middle" font-size="8" fill="#fecdd3" font-weight="800">LEAD PIPE</text>',
    celiac: '<path d="M16,38 C16,22 24,16 32,16 C40,16 48,22 48,38 L48,46 L16,46 Z" fill="#fbbf24" fill-opacity="0.35" stroke="#fde047" stroke-width="2.4"/><line x1="14" y1="14" x2="50" y2="50" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"/><text x="32" y="59" text-anchor="middle" font-size="8" fill="#5eead4" font-weight="800">GLUTEN</text>',
    crc: '<path d="M22,12 C14,16 14,24 22,28 L22,36 C14,40 14,48 22,52 L42,52 C50,48 50,40 42,36 L42,28 C50,24 50,16 42,12 Z" fill="#a78bfa" fill-opacity="0.32" stroke="#c4b5fd" stroke-width="2.4"/><path d="M32,12 L32,6" stroke="#4ade80" stroke-width="2.8" stroke-linecap="round"/><text x="32" y="35" text-anchor="middle" font-size="8" fill="#fde047" font-weight="800">APPLE</text>',
    motility: '<path d="M10,32 Q18,18 26,32 T42,32 T56,32" fill="none" stroke="#5eead4" stroke-width="3.4" stroke-linecap="round"/><path d="M48,26 L56,32 L48,38" fill="none" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/><text x="32" y="54" text-anchor="middle" font-size="8.5" fill="#99f6e4" font-weight="800">MMC · IBS</text>',

    // === □ GI INFECTION & PHARM (6) ===
    foodpois: '<circle cx="32" cy="30" r="17" fill="#1e293b" stroke="#fbbf24" stroke-width="2.6"/><path d="M32,30 L32,19 M32,30 L41,34" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/><text x="32" y="58" text-anchor="middle" font-size="8.2" fill="#fde047" font-weight="800">1–6h / 10h</text>',
    cdiff: '<rect x="12" y="16" width="40" height="30" rx="8" fill="#1e293b" stroke="#facc15" stroke-width="2.4"/><ellipse cx="24" cy="28" rx="6" ry="4" fill="#fde047" fill-opacity="0.75"/><ellipse cx="40" cy="34" rx="7" ry="4.5" fill="#facc15" fill-opacity="0.75"/><ellipse cx="38" cy="23" rx="4.5" ry="3" fill="#fef08a" fill-opacity="0.8"/><text x="32" y="58" text-anchor="middle" font-size="8" fill="#fde047" font-weight="800">PSEUDO</text>',
    viral: '<circle cx="32" cy="30" r="14" fill="#38bdf8" fill-opacity="0.3" stroke="#7dd3fc" stroke-width="2.4"/><circle cx="32" cy="30" r="6" fill="#0f172a" stroke="#5eead4" stroke-width="2"/><line x1="32" y1="16" x2="32" y2="24" stroke="#7dd3fc" stroke-width="2"/><line x1="32" y1="36" x2="32" y2="44" stroke="#7dd3fc" stroke-width="2"/><line x1="18" y1="30" x2="26" y2="30" stroke="#7dd3fc" stroke-width="2"/><line x1="38" y1="30" x2="46" y2="30" stroke="#7dd3fc" stroke-width="2"/><text x="32" y="58" text-anchor="middle" font-size="8.2" fill="#bae6fd" font-weight="800">ROTA·cAMP</text>',
    protozoa: '<path d="M32,12 C44,12 48,26 42,40 C38,48 34,52 32,54 C30,52 26,48 22,40 C16,26 20,12 32,12 Z" fill="#a78bfa" fill-opacity="0.32" stroke="#c4b5fd" stroke-width="2.4"/><circle cx="26" cy="24" r="3.5" fill="#fde047"/><circle cx="38" cy="24" r="3.5" fill="#fde047"/><circle cx="26" cy="24" r="1.4" fill="#0f172a"/><circle cx="38" cy="24" r="1.4" fill="#0f172a"/><path d="M24,33 Q32,39 40,33" fill="none" stroke="#5eead4" stroke-width="2.2" stroke-linecap="round"/>',
    helminth: '<ellipse cx="32" cy="30" rx="13" ry="18" fill="#fbbf24" fill-opacity="0.32" stroke="#fde047" stroke-width="2.4"/><path d="M24,16 Q32,12 40,16" fill="none" stroke="#fff" stroke-width="2.4"/><circle cx="32" cy="49" r="2.5" fill="#fde047"/><text x="32" y="60" text-anchor="middle" font-size="8" fill="#fed7aa" font-weight="800">OV·EGG</text>',
    gipharm: '<rect x="14" y="22" width="36" height="18" rx="9" fill="#1e293b" stroke="#5eead4" stroke-width="2.4"/><path d="M32,22 L41,22 A9,9 0 0,1 41,40 L32,40 Z" fill="#f472b6" fill-opacity="0.65"/><text x="32" y="56" text-anchor="middle" font-size="8.2" fill="#99f6e4" font-weight="800">PPI·5-HT3</text>',

    // === MAP BANNER ICONS ===
    mapLiver: '<path d="M12,40 C12,20 28,14 50,18 C54,22 50,34 40,38 C30,42 20,48 12,40 Z" fill="#f59e0b" fill-opacity="0.35" stroke="#fde047" stroke-width="2.4"/><circle cx="44" cy="44" r="7" fill="#22c55e" fill-opacity="0.55" stroke="#86efac" stroke-width="1.8"/>',
    mapInfect: '<circle cx="32" cy="30" r="18" fill="#1e293b" stroke="#f472b6" stroke-width="2.4"/><path d="M32,30 L32,18 M32,30 L42,35" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/><circle cx="20" cy="42" r="3" fill="#5eead4"/><circle cx="46" cy="20" r="3" fill="#fb7185"/>',
    mapAnat: '<path d="M16,14 L16,46 L48,46 L48,22 L28,22 L28,36 L40,36" fill="none" stroke="#5eead4" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="14" r="4" fill="#fde047"/><circle cx="48" cy="22" r="4" fill="#fb7185"/>'
  };

  // All 32 High-Yield Gastrointestinal & Hepatobiliary Cards from data/b8.md (36 boxes)
  const CARDS = [
    // === LEFT WING (14): ♥ ANATOMY · VESSEL · EMBRYO (7) + ◆ UPPER GI · ACID & PANCREAS (7) ===
    { id:'retro', wing:'left', group:'anat', cat:'tube', view:'exterior', x:198, y:308, bx:48, by:296, icon:'retro', color:'#5eead4', exam:'75.1/16, 75.1/45, 76/188', ref:'#/b8/1', refLabel:'B8 กล่อง 1',
      short:'Retroperitoneal', sub:'SAD PUCKER · Pararenal', title:'Retroperitoneal vs Intraperitoneal (SAD PUCKER)',
      cause:'SAD PUCKER: Suprarenal · Aorta/IVC · Duodenum D2–D4 · Pancreas (ยกเว้น tail) · Ureter · Colon ascending/descending · Kidney · Esophagus · Rectum ล่าง',
      sign:'อวัยวะ retroperitoneal ทะลุ → อากาศ/เลือดซึมเข้า pararenal space / รอบไต (ไม่ขึ้นเป็น free air ใต้กระบังลม!) · Intraperitoneal ทะลุ → free air ใต้กระบังลม',
      trap:'ออกสอบ 3 รอบ! "air ใน retroperitoneum / pararenal fat" → ตอบ 2nd part duodenum หรือ ascending/descending colon อย่าตอบ 1st part (duodenal cap เป็น intraperitoneal)!' },

    { id:'vessels', wing:'left', group:'anat', cat:'vessel', view:'exterior', x:236, y:278, bx:48, by:232, icon:'vessels', color:'#f87171', exam:'75.2/2, 77/164, 78/7, 79/181', ref:'#/b8/2', refLabel:'B8 กล่อง 2',
      short:'Celiac · SMA · IMA', sub:'GDA · R gastroepiploic', title:'Blood Supply: Celiac (T12) · SMA (L1) · IMA (L3)',
      cause:'Foregut = Celiac (L gastric · splenic · common hepatic → GDA) · Midgut = SMA (หลัง ampulla ถึง 2/3 transverse) · Hindgut = IMA (1/3 transverse ถึง rectum บน)',
      sign:'Greater curvature ขวา (antrum) = R gastroepiploic (GDA) · ซ้าย/fundus = L gastroepiploic + short gastric (splenic) · Posterior DU กัด GDA → เลือดออกหนัก',
      trap:'ออกสอบทุกปี! ผูก splenic a. → fundus/greater curvature ซ้ายขาดเลือด (77/164) · แผล DU posterior = เลือดออก GDA vs anterior = ทะลุ free air (75.2/2)!' },

    { id:'spleen', wing:'left', group:'anat', cat:'hepato', view:'exterior', x:330, y:250, bx:410, by:238, icon:'spleen', color:'#c084fc', exam:'75.2/38, 79/24, 79/53', ref:'#/b8/3', refLabel:'B8 กล่อง 3',
      short:'Spleen Trauma', sub:'ซี่โครงซ้าย 9–11 · Kehr', title:'Splenic Rupture & Kehr Sign',
      cause:'Spleen ใต้ซี่โครงซ้าย 9–11 (intraperitoneal, splenic a. จาก celiac) · กระแทกซี่โครงซ้ายล่างหัก → แตกเลือดออกมากจน hypovolemic shock ไม่ตอบสนองต่อเลือด',
      sign:'ปวดร้าวไหล่ซ้าย (Kehr sign: เลือดระคายกระบังลม → phrenic C3–5) · ตัดม้ามแล้วเสี่ยงเชื้อ encapsulated (S. pneumo, H. flu, N. meningitidis) ต้องฉีดวัคซีน',
      trap:'ออกสอบ 79/24, 79/53! โจทย์ใส่ "ไม่มี free air" เพื่อตัด hollow viscus · "ไม่มี pneumothorax" เพื่อตัดปอด → เหลือ solid organ = spleen (ซ้าย) หรือ liver (ขวา)!' },

    { id:'portal', wing:'left', group:'anat', cat:'vessel', view:'exterior', x:230, y:526, bx:48, by:518, icon:'portal', color:'#38bdf8', exam:'77/165, 79/175, 79/213', ref:'#/b8/4', refLabel:'B8 กล่อง 4',
      short:'Portal & Pectinate', sub:'L gastric v. · Hemorrhoid', title:'Portosystemic Anastomosis & Pectinate Line',
      cause:'Portal v. = SMV + splenic v. (รับ IMV) · 3 จุด shunt: L gastric v.→varices · paraumbilical→caput medusae · superior rectal v.→anorectal varices',
      sign:'เหนือ pectinate (endoderm/visceral) = internal hemorrhoid ไม่เจ็บ, AdenoCA → internal iliac LN · ใต้ pectinate (ectoderm/pudendal) = external เจ็บ, SCC → superficial inguinal LN',
      trap:'ออกสอบ 77/165: Esophageal varices ตอบ left gastric v. (ไม่ใช่ right!) · ริดสีดวงในคนท้อง = intra-abdominal pressure ↑ หายหลังคลอด ไม่ใช่ portal HT (79/213)!' },

    { id:'ischemia', wing:'left', group:'anat', cat:'vessel', view:'exterior', x:312, y:346, bx:412, by:350, icon:'ischemia', color:'#fb923c', exam:'77/166', ref:'#/b8/5', refLabel:'B8 กล่อง 5',
      short:'Ischemic Colitis', sub:'Griffith · Sudeck · AF SMA', title:'Watershed Ischemic Colitis vs Acute Mesenteric Ischemia',
      cause:'Watershed ปลายสาย 2 ระบบ: Splenic flexure (Griffiths: SMA↔IMA) & Rectosigmoid (Sudeck: IMA↔internal iliac) ขาดเลือดเมื่อ low-flow (HF, shock)',
      sign:'Ischemic colitis: ปวดท้องซ้าย ถ่ายเลือด · Thumbprinting · Acute mesenteric ischemia (AF emboli อุด SMA): ปวดรุนแรงทันที pain out of proportion to exam, lactate ↑',
      trap:'ออกสอบ 77/166! HF + exudate patch ที่ splenic flexure & rectosigmoid = ischemic colitis (low-flow) แยกจาก emboli SMA ที่โดนลำไส้เล็ก!' },

    { id:'atresia', wing:'left', group:'anat', cat:'tube', view:'interior', x:212, y:304, bx:48, by:364, icon:'atresia', color:'#7dd3fc', exam:'74.1/49, 76/213, 78/95, 79/6, 79/165', ref:'#/b8/6', refLabel:'B8 กล่อง 6',
      short:'Atresia & Pyloric', sub:'Double/Triple · Olive · TEF', title:'Foregut Embryology: TEF · Pyloric Stenosis · Atresia · Body Wall',
      cause:'Duodenal atresia = failure of recanalization (Down) · Jejunal/ileal atresia = vascular accident in utero · Gastroschisis = lateral body fold ไม่ fuse (ขวา ไม่มี sac)',
      sign:'TEF type C: น้ำลายล้น ปอดแฉะ แก๊สในท้อง · Pyloric stenosis (2–6 wk): projectile non-bilious, olive mass, hypoCl hypoK metabolic alkalosis · Double vs Triple bubble',
      trap:'ออกสอบ 5/6 ปี! Double bubble = duodenum (recanalization) vs Triple bubble = jejunum (ischemia) · Pyloric stenosis = non-bilious (อุดเหนือ ampulla)!' },

    { id:'meckel', wing:'left', group:'anat', cat:'tube', view:'interior', x:180, y:444, bx:48, by:442, icon:'meckel', color:'#2dd4bf', exam:'75.1/82, 76/227, 77/21, 79/168', ref:'#/b8/7', refLabel:'B8 กล่อง 7',
      short:'Meckel & Hirschsprung', sub:'Rule of 2 · RET · Neural crest', title:'Midgut Rotation · Meckel Diverticulum · Hirschsprung',
      cause:'Midgut หมุน 270° ทวนเข็มรอบ SMA · Meckel = vitelline duct ค้าง (true diverticulum ที่ ileum) · Hirschsprung = neural crest ไม่ migrate (RET) ไม่มี ganglion ที่ rectum เสมอ',
      sign:'Meckel: เด็กถ่ายเลือดไม่เจ็บ (ectopic gastric mucosa) ตรวจ Tc-99m pertechnetate · Hirschsprung: ไม่ถ่ายขี้เทา >48 ชม. รูก้นปกติ squirt sign · Urorectal septum ผิด → ขี้เทาออกปัสสาวะ',
      trap:'ออกสอบ 4/6 ปี! ขี้เทาไม่ออก+รูก้นปกติ = Hirschsprung vs ขี้เทาออกปัสสาวะ = urorectal septum fistula · Meckel เป็น true diverticulum ที่ ileum (ไม่ใช่ sigmoid)!' },

    // === ◆ UPPER GI · ACID & PANCREAS (7) ===
    { id:'achalasia', wing:'left', group:'upper', cat:'tube', view:'interior', x:230, y:194, bx:112, by:132, icon:'achalasia', color:'#38bdf8', exam:'75.2/14', ref:'#/b8/8', refLabel:'B8 กล่อง 8',
      short:'Achalasia', sub:'Bird\'s beak · เสีย NO/VIP', title:'Achalasia vs Scleroderma (Dysphagia)',
      cause:'เสีย inhibitory neuron (NO, VIP) ใน myenteric plexus → LES คลายไม่ได้ + aperistalsis (Receptive relaxation ของ LES/fundus อาศัย NO + VIP)',
      sign:'กลืนลำบากทั้ง solid + liquid ตั้งแต่แรก · สำรอกอาหารไม่ย่อย · Barium: Bird\'s beak (smooth tapering) + esophagus โป่ง · ไม่มี heartburn เพราะ LES ปิดตลอด',
      trap:'ออกสอบ 75.2/14! แยก Achalasia (LES ปิดตลอด → ไม่มี heartburn) จาก Scleroderma (fibrosis → LES เปิดค้าง → มี heartburn + ผิวหนังแข็ง)!' },

    { id:'gerd', wing:'left', group:'upper', cat:'tube', view:'interior', x:230, y:214, bx:348, by:132, icon:'gerd', color:'#fb923c', exam:'78/91', ref:'#/b8/8', refLabel:'B8 กล่อง 8',
      short:'GERD & Barrett', sub:'tLESR · Goblet · SCC ไทย', title:'GERD · Barrett Esophagus · Esophageal Cancer',
      cause:'กลไกหลัก GERD = Transient LES relaxation (tLESR) บ่อยขึ้น · กรดกัดเรื้อรัง → Barrett = squamous → columnar (intestinal, มี goblet cell) metaplasia',
      sign:'Heartburn + regurgitation · Barrett เสี่ยง Adenocarcinoma ส่วนล่าง (ฝรั่ง) · ส่วนคนไทย/เอเชียพบ SCC ส่วนบน–กลาง (บุหรี่ เหล้า หมาก ของร้อน) กลืนติด solid→liquid + นน.ลด',
      trap:'ออกสอบ 78/91! Pathophysiology ของ GERD ที่เฉลยเลือก = tLESR · Barrett ต้องเห็น goblet cell (intestinal metaplasia) และเปลี่ยนเป็น adenocarcinoma!' },

    { id:'mallory', wing:'left', group:'upper', cat:'tube', view:'interior', x:234, y:222, bx:394, by:182, icon:'mallory', color:'#f43f5e', exam:'B8', ref:'#/b8/8', refLabel:'B8 กล่อง 8',
      short:'Mallory-Weiss', sub:'อาเจียนหนัก → ฉีก GEJ', title:'Mallory-Weiss Tear vs Boerhaave & Varices',
      cause:'อาเจียนรุนแรงหลายครั้ง (ดื่มเหล้า, แพ้ท้อง) → ความดันพุ่งจนเกิด longitudinal mucosal tear ที่ GE junction (ไม่ทะลุทุกชั้น)',
      sign:'อาเจียนใสก่อนแล้วค่อยตามด้วยเลือดแดงสด (hematemesis) · มักหยุดเองได้ · เทียบ Boerhaave = ทะลุทุกชั้น (transmural) ปวดอกร้าวหลัง subcutaneous emphysema',
      trap:'แยกให้ขาด: อาเจียนหลายครั้งแล้วตามด้วยเลือด = Mallory-Weiss · ถ้ามี stigmata ตับแข็ง (spider nevi, ascites) → คิดถึง Esophageal varices ก่อน!' },

    { id:'pud', wing:'left', group:'upper', cat:'hormone', view:'interior', x:258, y:276, bx:106, by:194, icon:'pud', color:'#fb923c', exam:'74.1/64, 75.1/47, 79/186', ref:'#/b8/12', refLabel:'B8 กล่อง 12',
      short:'PUD & H. pylori', sub:'DU กินดีขึ้น · Urease+', title:'Peptic Ulcer Disease · H. pylori · NSAID',
      cause:'H. pylori (สร้าง urease แตก urea → NH₃ ด่าง · พบบ่อยที่ antrum → DU) · NSAID ยับยั้ง COX-1 → ลด prostaglandin (ลดเมือก/HCO₃⁻/เลือดเลี้ยงเยื่อบุ)',
      sign:'DU: ปวดท้องว่าง 2–3 ชม. หลังกิน, กินแล้วดีขึ้น, นน.เพิ่ม, แทบไม่ใช่มะเร็ง · GU: ปวดมากขึ้นหลังกิน, นน.ลด, ต้อง biopsy ตัดมะเร็งเสมอ!',
      trap:'ออกสอบ 75.1/47! แผล antrum + urease บวก สัมพันธ์ทั้ง Gastric adenocarcinoma และ MALT lymphoma (รักษา H. pylori แล้ว MALToma หายได้)!' },

    { id:'gastricca', wing:'left', group:'upper', cat:'tube', view:'interior', x:286, y:268, bx:360, by:296, icon:'gastricca', color:'#f472b6', exam:'77/177, 79/186', ref:'#/b8/12', refLabel:'B8 กล่อง 12',
      short:'Gastric CA & Gastritis', sub:'Signet ring · Autoimmune', title:'Gastric Adenocarcinoma · Atrophic Gastritis',
      cause:'Intestinal type (H. pylori, อาหารหมัก/nitrosamine → Correa cascade) vs Diffuse type (เสีย E-cadherin → signet ring cell → linitis plastica, Krukenberg ที่รังไข่)',
      sign:'Virchow node (L supraclavicular), Sister Mary Joseph (สะดือ) · Autoimmune atrophic gastritis (anti-parietal/IF ที่ body/fundus): rugae หาย, achlorhydria, ขาด B12',
      trap:'ออกสอบ 77/177! Atrophic gastritis = rugae หาย + ขาด B12 · แยกจาก Ménétrier disease = rugae หนาใหญ่เหมือนสมอง + protein-losing gastropathy!' },

    { id:'hormones', wing:'left', group:'upper', cat:'hormone', view:'interior', x:240, y:294, bx:116, by:258, icon:'hormones', color:'#fde047', exam:'75.1/79, 77/163, 78/89, 79/184', ref:'#/b8/9', refLabel:'B8 กล่อง 9',
      short:'ZES · VIPoma · Hormones', sub:'ECL↑ · Secretin · WDHA', title:'GI Hormones · Zollinger-Ellison (ZES) · VIPoma',
      cause:'Parietal cell: ACh (M3) + Histamine (H2→cAMP) + Gastrin (CCK-B→Ca²⁺) · CCK (I cell, fat) บีบ GB คลาย Oddi · Secretin (S cell, กรด) หลั่ง HCO₃⁻ ยับยั้ง gastrin',
      sign:'ZES (gastrinoma/MEN1): แผลหลายตำแหน่งเลย D1, steatorrhea (กรดทำลาย lipase), ECL cell hyperplasia, Secretin test → gastrin พุ่ง paradox · VIPoma = WDHA (Watery, hypoK, Achlorhydria)',
      trap:'ออกสอบ 5/6 ปี! กินมันปวด RUQ = CCK (78/89) · ถ่ายน้ำ K ต่ำ achlorhydria + flushing = VIPoma ไม่ใช่ ZES (ZES กรดสูง!) (77/163)!' },

    { id:'pancreatitis', wing:'left', group:'upper', cat:'hepato', view:'exterior', x:264, y:312, bx:362, by:354, icon:'pancreatitis', color:'#fbbf24', exam:'76/83, 77/174, 78/32, 79/189', ref:'#/b8/15', refLabel:'B8 กล่อง 15',
      short:'Pancreatitis', sub:'Lipase · Cullen · Fat necrosis', title:'Acute & Chronic Pancreatitis',
      cause:'Acute: Gallstone & Alcohol (พบบ่อยสุด), TG >1,000, ยา, ERCP · Chronic: alcohol เรื้อรัง, autoimmune → fibrosis ทำลายทั้ง exocrine + endocrine',
      sign:'ปวดลิ้นปี่ร้าวทะลุหลัง ดีขึ้นเมื่อโน้มตัว · Lipase specific กว่า amylase · Cullen (ช้ำสะดือ) / Grey-Turner (สีข้าง) · Hypocalcemia (fat necrosis saponification) · รักษาแรก = IV fluid!',
      trap:'ออกสอบ 4/6 ปี! เอนไซม์กำลัง rising = acute (acinar/fat necrosis ไม่ใช่ fibrosis) (76/83) · นิ่วอุด ampulla = เหลือง+pancreatitis · Chronic → polyuria (DM) + steatorrhea (77/174)!' },

    // === RIGHT WING (18): ★ LIVER & BILIARY (6) + △ LOWER GI · IBD & CANCER (6) + □ GI INFECTION & PHARM (6) ===
    { id:'jaundice', wing:'right', group:'liver', cat:'hepato', view:'exterior', x:164, y:236, bx:96, by:168, icon:'jaundice', color:'#facc15', exam:'75.2/116, 76/272, 79/174', ref:'#/b8/25', refLabel:'B8 กล่อง 25',
      short:'Jaundice & Bilirubin', sub:'UGT1A1 · Gilbert · Hemolysis', title:'Bilirubin Metabolism & Approach to Jaundice',
      cause:'Pre-hepatic (hemolysis): indirect ↑, haptoglobin ↓, urobilinogen ↑ · Gilbert: UGT1A1 ลดลง (เหลืองเวลาอดอาหาร/เครียด) · Post-hepatic: direct ↑, ALP/GGT ↑, อุจจาระซีด',
      sign:'Crigler-Najjar type I (ไม่มี UGT → kernicterus) · Dubin-Johnson (MRP2 เสีย → ตับดำ, direct ↑) · Biliary atresia (ทารกเหลือง direct ↑ หลัง 2 wk + อุจจาระสีซีด)',
      trap:'ออกสอบ 3/6 ปี! Indirect เด่น + LFT ปกติ → คิด hemolysis ก่อน (haptoglobin ↓ ไม่ใช่ ↑!) (75.2/116) · Gilbert = UGT1A1 ทำงานลดลง (76/272)!' },

    { id:'gallstone', wing:'right', group:'liver', cat:'hepato', view:'exterior', x:178, y:278, bx:48, by:166, icon:'gallstone', color:'#4ade80', exam:'74.1/68, 76/236, 77/179, 78/64, 79/188', ref:'#/b8/26', refLabel:'B8 กล่อง 26',
      short:'Gallstone & Cholangitis', sub:'Murphy · Charcot triad', title:'Gallstone · Cholecystitis · Ascending Cholangitis',
      cause:'Cholesterol stone (4F: stasis + hypersecretion) · Black pigment (hemolysis) · Brown pigment (ติดเชื้อ/พยาธิ) · Mirizzi (นิ่วกด CHD)',
      sign:'Biliary colic: ปวด RUQ หลังกินมัน <6 ชม. ไม่มีไข้ · Acute cholecystitis (cystic duct): ปวด >6 ชม. + ไข้ + Murphy sign (ไม่เหลือง!) · Cholangitis (CBD): Charcot triad (ไข้+เหลือง+RUQ) → Reynolds pentad',
      trap:'ออกสอบ 5/6 ปี! Murphy + ไข้ "ไม่เหลือง" = cholecystitis · เหลืองชัด+ไข้ = cholangitis · Cholesterol stone กลไก = gallbladder stasis / hypersecretion (79/188, 76/236)!' },

    { id:'hbv', wing:'right', group:'liver', cat:'hepato', view:'exterior', x:196, y:220, bx:154, by:114, icon:'hbv', color:'#fb923c', exam:'76/107, 76/228, 77/168, 79/185', ref:'#/b8/28', refLabel:'B8 กล่อง 28',
      short:'HBV Serology & LFT', sub:'Window · HBeAg · AST:ALT>2', title:'Hepatitis B Serology · Phases & LFT Patterns',
      cause:'HBsAg+ = กำลังติด · Anti-HBs = มีภูมิ · IgM anti-HBc = acute/window · HBeAg = แบ่งตัวสูง · LFT: Alcoholic AST:ALT >2 (Mallory-Denk), Ischemic/Paracetamol (zone 3) AST/ALT หลักพัน + LDH ↑↑',
      sign:'Immune tolerant: HBsAg+, HBeAg+, HBV DNA สูงมาก, ALT ปกติ · Inactive carrier: HBsAg+, HBeAg−, Anti-HBe+, DNA ต่ำ, ALT ปกติ · HEV รุนแรงในหญิงตั้งครรภ์ · HDV ต้องอาศัย HBsAg',
      trap:'ออกสอบ 4 รอบ! HBsAg+ ไม่มีอาการ LFT ปกติ: HBeAg+ = immune tolerant (76/228) vs HBeAg− = inactive carrier (79/185) · Anti-HBs ตัวเดียว = วัคซีน (ไม่มี anti-HBc)!' },

    { id:'cirrhosis', wing:'right', group:'liver', cat:'hepato', view:'exterior', x:150, y:256, bx:52, by:202, icon:'cirrhosis', color:'#f59e0b', exam:'75.2/108, 76/66, 78/10, 78/96, 79/1, 79/205', ref:'#/b8/29', refLabel:'B8 กล่อง 29',
      short:'Cirrhosis & SAAG', sub:'SAAG≥1.1 · F.VIII · Snack', title:'Cirrhosis · Portal HT · Ascites (SAAG) · HE · Coagulopathy',
      cause:'Stellate (Ito) cell สร้าง fibrosis + sinusoid capillarization → portal HT · แยก DIC กับ cirrhosis ด้วย Factor VIII (ตับแข็ง F.VIII ปกติ/สูง เพราะสร้างจาก endothelium!)',
      sign:'SAAG = serum alb − ascitic alb ≥1.1 = portal HT (protein <2.5 = cirrhosis, ≥2.5 = cardiac) · SBP: ascitic PMN ≥250 · HE: lactulose เปลี่ยน NH₃→NH₄⁺ · Late-evening carb snack กัน hypoglycemia',
      trap:'ออกสอบ 5/6 ปี! SAAG ≥1.1 + protein <2.5 → ตอบ cirrhosis แม้โจทย์มีประวัติ HF! · Late-night snack ชดเชย glycogenolysis/glycogen storage (79/1, 78/96) · แยก DIC = F.VIII (76/66)!' },

    { id:'wilson', wing:'right', group:'liver', cat:'hepato', view:'exterior', x:182, y:248, bx:116, by:226, icon:'wilson', color:'#d97706', exam:'74.1/46, 76/170, 77/171, 77/184', ref:'#/b8/30', refLabel:'B8 กล่อง 30',
      short:'Wilson & Hemochrom.', sub:'KF ring (Cu) · Bronze DM (Fe)', title:'Liver Histology · NAFLD · Wilson · Hemochromatosis',
      cause:'Wilson (ATP7B, AR): ขับ copper ไม่ได้ → สะสมตับ/สมอง/กระจกตา (ceruloplasmin ↓) · Hemochromatosis (HFE, AR): ดูด Fe เกิน → ตับแข็ง + เบาหวาน + ผิวคล้ำ (Bronze DM)',
      sign:'Zone 3 (ใกล้ central v.) ไวต่อ ischemia/paracetamol · Organelle กำจัดยา/xenobiotics = SER (CYP450) · Steatosis สะสมไขมันใน hepatocyte · Stellate cell (เก็บ vit A) สร้าง fibrosis',
      trap:'ออกสอบ 4/6 ปี! ตับแข็ง + วงแหวนสีน้ำตาลที่กระจกตา (KF ring) → biopsy พบ copper (77/184) · Xenobiotics = SER (74.1/46) · Fatty liver ไม่ดื่มเหล้าไม่รักษา → cirrhosis (76/170)!' },

    { id:'hcc', wing:'right', group:'liver', cat:'hepato', view:'exterior', x:210, y:236, bx:296, by:114, icon:'hcc', color:'#ef4444', exam:'76/42, 78/25, 79/167, 79/172', ref:'#/b8/31', refLabel:'B8 กล่อง 31',
      short:'HCC · Adenoma · Abscess', sub:'AFP · Washout · OCP · CGD', title:'Liver Tumor (HCC / Adenoma / CCA) & Liver Abscess',
      cause:'HCC: ตับแข็ง + HBV/HCV + aflatoxin B1 · Hepatic adenoma: หญิงใช้ OCP นาน (เสี่ยงแตก!) · Cholangiocarcinoma: Opisthorchis viverrini (CA 19-9) · FNH: central stellate scar',
      sign:'HCC: AFP ↑↑ · CT/MRI multiphase = arterial enhancement + venous washout · Pyogenic liver abscess ซ้ำจากเชื้อ catalase+ (S. aureus) ในเด็ก → Chronic granulomatous disease (CGD)',
      trap:'ออกสอบ 3/6 ปี! หญิงกิน OCP นานมีก้อนตับ = hepatic adenoma (78/25) · Liver abscess ซ้ำ catalase+ = CGD (76/42) · HCC ไม่ต้อง biopsy ถ้า CT เห็น arterial enhancement + washout!' },

    // === △ LOWER GI · IBD & CANCER (6) ===
    { id:'gibleed', wing:'right', group:'lower', cat:'vessel', view:'interior', x:282, y:484, bx:412, by:488, icon:'gibleed', color:'#ef4444', exam:'B8', ref:'#/b8/16', refLabel:'B8 กล่อง 16',
      short:'GI Bleed & Diverticula', sub:'Treitz · False (Sigmoid)', title:'Upper vs Lower GI Bleeding & Diverticular Disease',
      cause:'แบ่งที่ Ligament of Treitz · Upper: PUD (บ่อยสุด), Varices (octreotide/terlipressin + band ligation + NSBB กันซ้ำ), Mallory-Weiss · Lower: Diverticulosis (false, sigmoid), Hemorrhoid, Angiodysplasia',
      sign:'Hematemesis/Melena = upper (ถ่ายดำเหม็นคาว) · Hematochezia = lower (หรือ upper ที่ออกเร็วมาก!) · Diverticulosis = painless bleeding · Diverticulitis = ปวด LLQ + ไข้ (ห้ามส่องกล้องเฉียบพลัน)',
      trap:'แยกให้แม่น! Diverticulosis ผู้สูงอายุ = false diverticulum (เฉพาะ mucosa+submucosa) ที่ sigmoid vs Meckel ในเด็ก = true diverticulum ทุกชั้นที่ ileum!' },

    { id:'crohn', wing:'right', group:'lower', cat:'tube', view:'interior', x:166, y:432, bx:104, by:486, icon:'crohn', color:'#fb923c', exam:'75.2/57, 77/185', ref:'#/b8/22', refLabel:'B8 กล่อง 22',
      short:'Crohn Disease', sub:'Cobblestone · Skip · Ileum', title:'Crohn Disease (Transmural · Skip Lesions)',
      cause:'Autoimmune IBD (Th1/Th17 · ASCA+) เป็นได้ตั้งแต่ปากถึงก้น พบบ่อยสุด terminal ileum (มักเว้น rectum) · สูบบุหรี่ทำให้อาการแย่ลง!',
      sign:'Transmural inflammation → Fistula, Stricture (string sign), Creeping fat, Cobblestone mucosa, Non-caseating granuloma · ปวด RLQ + ถ่ายเหลว (มักไม่เป็นมูกเลือดเด่น) + ขาด B12/นิ่ว oxalate',
      trap:'ออกสอบ! Crohn = skip lesions + transmural + granuloma + fistula + เว้น rectum · ตรงข้ามกับ UC ที่บุหรี่ช่วยลดอาการ!' },

    { id:'uc', wing:'right', group:'lower', cat:'tube', view:'interior', x:296, y:444, bx:362, by:448, icon:'uc', color:'#f43f5e', exam:'79/173', ref:'#/b8/22', refLabel:'B8 กล่อง 22',
      short:'Ulcerative Colitis', sub:'Lead pipe · Continuous · Rectum', title:'Ulcerative Colitis (Mucosal · Continuous)',
      cause:'IBD (p-ANCA+) เริ่มที่ rectum เสมอแล้วลามขึ้นต่อเนื่อง (continuous) เฉพาะ colon · อักเสบตื้นแค่ mucosa & submucosa · สัมพันธ์ PSC (Primary sclerosing cholangitis)!',
      sign:'ถ่ายมูกเลือดปวดเบ่ง (กลไก = colonic inflammation ลดการดูดซึมน้ำ/เกลือแร่) · Crypt abscess + Pseudopolyp · Barium: Lead pipe (haustra หาย) · เสี่ยง Toxic megacolon & CRC สูงกว่า Crohn',
      trap:'ออกสอบ 79/173! UC กลไกท้องเสีย = ดูดซึมน้ำ/เกลือแร่ลดลงจาก colonic inflammation · UC ไม่มี granuloma และเริ่มที่ rectum เสมอ!' },

    { id:'celiac', wing:'right', group:'lower', cat:'hormone', view:'interior', x:230, y:392, bx:112, by:408, icon:'celiac', color:'#fbbf24', exam:'77/172, 77/173, 77/182, 78/39', ref:'#/b8/11', refLabel:'B8 กล่อง 11',
      short:'Celiac & Absorption', sub:'Fe·Folate·B12 · Villous atrophy', title:'Celiac Disease · Lactose Intolerance & Absorption Sites',
      cause:'Celiac: แพ้ gluten (gliadin) → Anti-tTG IgA · จุดดูดซึม: Duodenum = Fe · Jejunum = Folate · Terminal ileum = B12 + Bile salt · Lactase deficiency (Asian ethnicity)',
      sign:'Celiac: Villous atrophy + Crypt hyperplasia + Intraepithelial lymphocytes (IEL) · Steatorrhea, dermatitis herpetiformis · D-xylose test ผิดปกติ (แยกจากตับอ่อนที่ D-xylose ปกติ)',
      trap:'ออกสอบ 3 ข้อรวด (77/172, 173, 182)! ตัด terminal ileum → ขาด B12 + steatorrhea + นิ่ว oxalate/นิ่วถุงน้ำดี (tetany least likely เพราะ Ca ดูดที่ duodenum!) · Lactose intolerance → Asian (78/39)!' },

    { id:'crc', wing:'right', group:'lower', cat:'tube', view:'interior', x:308, y:416, bx:412, by:414, icon:'crc', color:'#a78bfa', exam:'76/216, 76/219, 78/20', ref:'#/b8/22', refLabel:'B8 กล่อง 22',
      short:'Polyps & CRC', sub:'Apple core · FAP · Lynch', title:'Colonic Polyps (FAP / Lynch) & Colorectal Cancer',
      cause:'Adenoma–Carcinoma sequence: APC → KRAS → p53 · FAP (APC, AD): polyp นับร้อย–พัน (มะเร็ง 100%) · Lynch/HNPCC (MMR/MSI, AD): มะเร็ง colon ขวา+endometrium อายุน้อย',
      sign:'Colon ขวา (ใหญ่): ซีด ขาด Fe (iron-deficiency anemia) · Colon ซ้าย (แคบ): อุดตัน ถ่ายเป็นลำเล็ก Apple-core lesion · CEA ใช้ติดตามการกลับเป็นซ้ำ (ไม่ใช้ screen!) · เด็กโต intussusception+purpura = HSP',
      trap:'ออกสอบ 4/6 ปี! "polyp หลายร้อย" = FAP เสมอ · ญาติเป็น CRC อายุน้อยแต่ไม่บอก polyp เยอะ → Lynch (MMR/MSI) · หญิงสูงอายุซีดขาด Fe ต้องนึกถึง right-sided CRC!' },

    { id:'motility', wing:'right', group:'lower', cat:'hormone', view:'interior', x:232, y:506, bx:348, by:534, icon:'motility', color:'#5eead4', exam:'75.2/27, 76/209, 78/88', ref:'#/b8/10', refLabel:'B8 กล่อง 10',
      short:'Motility · MMC · IBS', sub:'MMC ท้องว่าง · Puborectalis', title:'GI Motility · MMC · Defecation & IBS',
      cause:'MMC (Migrating motor complex) = "แม่บ้านกวาดลำไส้" หลั่ง motilin ช่วงท้องว่าง (fasting) · Defecation: puborectalis + IAS/EAS ต้อง "คลาย" (relax) · IBS: ปวดท้องสัมพันธ์การถ่าย ไม่มี alarm signs',
      sign:'Receptive relaxation ของ fundus ใช้ NO + VIP · Gastroparesis (DM/vagotomy): อิ่มเร็ว อาเจียนอาหารค้าง · IBS: ปวดดีขึ้นหลังถ่าย, ปรับอาหาร + hyoscine (antispasmodic)',
      trap:'ออกสอบ 3/6 ปี! ข้อใด "ผิด" เรื่อง defecation → puborectalis contraction (จริงต้องคลาย!) (78/88) · MMC เกิด "ช่วงท้องว่าง" ไม่ใช่หลังอาหาร (76/209)!' },

    // === □ GI INFECTION & PHARM (6) ===
    { id:'foodpois', wing:'right', group:'infect', cat:'tube', view:'interior', x:266, y:248, bx:412, by:296, icon:'foodpois', color:'#fbbf24', exam:'74.1/3, 76/111, 76/122, 79/190', ref:'#/b8/18', refLabel:'B8 กล่อง 18',
      short:'Food Poisoning', sub:'1–6h (S.aur/B.cer) · 8–16h', title:'Food Poisoning: แยกเชื้อจากเวลาฟักตัว',
      cause:'1–6 ชม. (Preformed toxin → อาเจียนเด่น): S. aureus (สลัดไข่/ครีม) · B. cereus emetic (ข้าวผัดค้างคืน) · 8–16 ชม. (ถ่ายเหลว): B. cereus diarrheal · C. perfringens (เนื้ออุ่นซ้ำ)',
      sign:'C. botulinum (หน่อไม้ปี๊บ/อาหารกระป๋อง): descending flaccid paralysis, หนังตาตก, หายใจล้มเหลว · Bongkrekic acid (ซุปข้าวโพดหมัก/แป้งหมัก): ทำลาย mitochondria ตับ/ไตวาย',
      trap:'ออกสอบ 3/6 ปี! สลัดไข่ 1–6 ชม. อาเจียน = S. aureus (74.1/3) · ถ่ายเหลว 10 ชม. หลังสลัด = B. cereus diarrheal (ไม่ใช่ ETEC ที่ >16 ชม.) (76/111) · ข้าวโพดหมัก = bongkrekic acid (76/122)!' },

    { id:'cdiff', wing:'right', group:'infect', cat:'tube', view:'interior', x:154, y:376, bx:106, by:332, icon:'cdiff', color:'#facc15', exam:'75.1/51, 75.1/90, 78/84, 79/177', ref:'#/b8/19', refLabel:'B8 กล่อง 19',
      short:'Invasive & C. diff', sub:'Pseudomembrane · Salmonella', title:'Invasive Bacteria · E. coli (EHEC) & C. difficile',
      cause:'C. difficile (หลังใช้ clinda/ceph/FQ): Toxin A/B → pseudomembranous colitis · Salmonella (black center บน SS, IL-8 · S. Typhi ไข้ 3 wk + HSM) · Campylobacter (seagull, GBS) · EHEC O157:H7 (Shiga toxin → HUS)',
      sign:'C. diff: แผ่นเยื่อเหลือง (pseudomembrane) รักษา oral vancomycin / fidaxomicin · Campylobacter: bloody diarrhea รักษา azithromycin · EHEC: ถ่ายเลือดไม่มีไข้ → "ห้ามให้ยาฆ่าเชื้อ!" (เสี่ยง HUS)',
      trap:'ออกสอบ 4/6 ปี! Black center บน SS = Salmonella (75.1/51) · ถ่ายเลือดหายด้วย macrolide = Campylobacter · EHEC ห้ามให้ antibiotic! · C. diff ต้องกิน oral vancomycin (ห้าม IV)!' },

    { id:'viral', wing:'right', group:'infect', cat:'hormone', view:'interior', x:230, y:368, bx:48, by:330, icon:'viral', color:'#38bdf8', exam:'74.2/64, 75.1/35, 76/263, 78/68, 79/169, 79/170', ref:'#/b8/20', refLabel:'B8 กล่อง 20',
      short:'Rota · Noro · Cholera', sub:'Daycare · cAMP/GM1 · RT-PCR', title:'Viral Diarrhea (Rota/Noro) & Secretory Cholera',
      cause:'Rotavirus (<5 ปี, NSP4 enterotoxin, villi พัง → secondary lactose intolerance) · Norovirus (ระบาดโรงเรียน/เรือ ช่วงหน้าหนาว อาเจียนเด่น 27–40 nm) · V. cholerae (toxin จับ GM1 → Gs → cAMP → CFTR)',
      sign:'Rotavirus: stool pH <5.5, reducing substance+ · Norovirus: ตรวจ RT-PCR · Cholera: น้ำซาวข้าว ขาดน้ำรุนแรง ไม่มี fecal WBC รักษา ORS + doxycycline · ETEC-LT (cAMP) vs ETEC-ST (cGMP)',
      trap:'ออกสอบ 4/6 ปี! เด็ก daycare หลายคน = Rotavirus (79/170) · ระบาด รร. ธ.ค. 27–40 nm = Norovirus → RT-PCR (75.1/35, 74.2/64) · Watery ไม่มีเซลล์ = V. cholerae (GM1→cAMP) (79/169, 76/263)!' },

    { id:'protozoa', wing:'right', group:'infect', cat:'tube', view:'interior', x:204, y:414, bx:112, by:546, icon:'protozoa', color:'#a78bfa', exam:'76/8, 76/143, 77/176, 77/178, 78/8', ref:'#/b8/23', refLabel:'B8 กล่อง 23',
      short:'Giardia & Entamoeba', sub:'Falling leaf · Flask ulcer', title:'GI Protozoa: Giardia lamblia vs Entamoeba histolytica',
      cause:'Giardia: ติดจาก mature cyst (น้ำปนเปื้อน, IgA deficiency) เกาะดูดด้วย ventral disk (ไม่บุกผนัง) · E. histolytica: บุกผนังลำไส้ใหญ่ → flask-shaped ulcer + ลามตับ (anchovy paste abscess)',
      sign:'Giardia: ถ่ายมันเหม็นลอยน้ำ (steatorrhea), trophozoite หน้ายิ้มมีหนวด (falling leaf motility) → ระยะยาวเป็น lactose intolerance · Entamoeba: ถ่ายมูกเลือด, trophozoite กิน RBC (erythrophagocytosis) · รักษา Metronidazole',
      trap:'ออกสอบ 4/6 ปี! Giardia ภาวะแทรกซ้อนระยะยาว = lactose intolerance (78/8) · Entamoeba ไม่มี hydrogenosome (มี mitosome!) — ข้อ 77/176, 77/178 ออกหลอกตรงนี้!' },

    { id:'helminth', wing:'right', group:'infect', cat:'tube', view:'interior', x:256, y:424, bx:360, by:498, icon:'helminth', color:'#fbbf24', exam:'75.1/12, 77/167, 77/169, 77/170, 78/15, 79/180', ref:'#/b8/24', refLabel:'B8 กล่อง 24',
      short:'Helminth & Stool Exam', sub:'Opisthorchis · Capillaria · Iver', title:'Helminth & Stool Exam (ไข่พยาธิ & ยาถ่ายพยาธิ)',
      cause:'ปลาดิบน้ำจืด 2 ตัว: Opisthorchis viverrini (ไข่มี operculum+shoulder+knob → ท่อน้ำดี/CCA · praziquantel) vs Capillaria philippinensis (ไข่รูปถั่วมีปลั๊ก 2 ข้าง → ท้องเสีย protein-losing albumin/K ต่ำ · albendazole)',
      sign:'Strongyloides (rhabditiform larva → hyperinfection ในคนกิน steroid · ivermectin) · Enterobius (คันก้นกลางคืน · scotch tape) · Hookworm (ไข่ใสไม่ติด iodine → ซีดขาด Fe) · Ascaris (เปลือกขรุขระ)',
      trap:'ออกสอบ 5/6 ปี! แยกปลาดิบ: เหลือง/ท่อน้ำดี = Opisthorchis (praziquantel) vs ท้องเสียบวม albumin/K ต่ำ = Capillaria (79/180, 78/15) · Strongyloides = ivermectin (77/170)!' },

    { id:'gipharm', wing:'right', group:'infect', cat:'hormone', view:'interior', x:264, y:294, bx:394, by:546, icon:'gipharm', color:'#5eead4', exam:'76/21, 76/74, 77/175, 78/24, 79/41, 79/166, 79/182', ref:'#/b8/33', refLabel:'B8 กล่อง 33',
      short:'GI Pharm สรุปรวม', sub:'PPI · 5-HT3 · Loperamide', title:'High-Yield GI Pharmacology (กรด · อาเจียน · ท้องเสีย)',
      cause:'ลดกรด: PPI (irreversible H⁺/K⁺-ATPase แรงสุด, วันละครั้ง, กินก่อนอาหาร · SE: ขาด B12/Mg/C. diff) vs H2 blocker (ranitidine competitive) · Misoprostol ห้ามในคนท้อง!',
      sign:'แก้อาเจียน: Ondansetron (5-HT3 antagonist — เคมีบำบัด) · Metoclopramide (D2 antagonist ข้าม BBB → EPS/dystonia!) · Domperidone (ไม่ข้าม BBB) · ท้องเสีย: Loperamide (μ-opioid ห้ามในถ่ายเลือด) · Racecadotril (enkephalinase)',
      trap:'ออกสอบเยอะสุดในบท! เคมีบำบัด = ondansetron (5-HT3 "antagonist" ระวังหลอก agonist!) (79/41) · EPS = metoclopramide (77/175) · ผู้สูงอายุท้องผูกเรื้อรัง = ispaghula husk (78/24)!' }
  ];

  // 4-Layer Dynamic Atlas Strip
  const ATLAS = {
    exterior: {
      tube: 'Retroperitoneal (SAD PUCKER: D2–D4, Asc/Desc colon, Pancreas ยกเว้น tail) ทะลุ→อากาศรอบไต · Intraperitoneal ทะลุ→free air ใต้กระบังลม',
      hepato: 'Liver (75% Portal v., 25% Hepatic a.) · Gallbladder (Murphy/Charcot) · Pancreas (Lipase/Cullen) · Spleen ใต้ซี่โครงซ้าย 9–11 (Kehr sign)',
      hormone: 'CCK (I cell, fat) บีบถุงน้ำดี คลาย Oddi · Secretin (S cell, กรด) หลั่ง HCO₃⁻ · Motilin กระตุ้น MMC ช่วงท้องว่าง',
      vessel: 'Celiac (T12) · SMA (L1) · IMA (L3) · Watershed: Splenic flexure (Griffith) & Rectosigmoid (Sudeck) · Portal shunt: L gastric v. → Varices'
    },
    interior: {
      tube: 'Esophagus (Achalasia bird\'s beak / Barrett goblet) → Stomach (PUD/Signet ring) → Ileum (Meckel/Crohn) → Colon (UC continuous/CRC/Hirschsprung/Pectinate line)',
      hepato: 'Ampulla of Vater (D2) จุดเปิดร่วม CBD + Main pancreatic duct (Wirsung) — นิ่วอุดที่นี่ได้ทั้งเหลือง + Acute pancreatitis!',
      hormone: 'Parietal cell: ACh (M3) + Histamine (H2) + Gastrin (CCK-B) → H⁺/K⁺-ATPase · ดูดซึม: Duodenum = Fe · Jejunum = Folate · Terminal ileum = B12 + Bile salt',
      vessel: 'แบ่ง Upper vs Lower GI bleed ที่ Ligament of Treitz · Posterior DU กัด GDA → เลือดออกหนัก · เหนือ Pectinate = internal hemorrhoid ไม่เจ็บ'
    }
  };

  // === MAP 1: LIVER, JAUNDICE & HBV SEROLOGY ===
  const HBV_PHASES = [
    { id:'acute', name:'Acute HBV', color:'#ef4444', hbsag:'+', antihbs:'−', igm:'+', igg:'−', hbeag:'+', antihbe:'−',
      alt:'↑↑↑ สูงมาก', key:'กำลังติดเชื้อเฉียบพลัน · IgM anti-HBc เป็นตัวชี้ขาด (Acute) · HBeAg+ = แพร่เชื้อสูง' },
    { id:'window', name:'Window Period', color:'#f59e0b', hbsag:'−', antihbs:'−', igm:'+', igg:'−', hbeag:'−', antihbe:'±',
      alt:'เริ่มลดลง', key:'HBsAg หายแล้วแต่ Anti-HBs ยังไม่ขึ้น! ตัวเดียวที่บวกคือ IgM anti-HBc (ออกสอบบ่อยมาก!)' },
    { id:'tolerant', name:'Chronic: Immune Tolerant', color:'#fb923c', hbsag:'+', antihbs:'−', igm:'−', igg:'+', hbeag:'+', antihbe:'−',
      alt:'ปกติ', key:'ออกสอบ 76/228! HBsAg+ >6 เดือน + HBeAg+ + HBV DNA สูงมาก แต่ ALT ปกติ (มักติดจากแม่ตอนคลอด)' },
    { id:'inactive', name:'Chronic: Inactive Carrier', color:'#38bdf8', hbsag:'+', antihbs:'−', igm:'−', igg:'+', hbeag:'−', antihbe:'+',
      alt:'ปกติ', key:'ออกสอบ 79/185! HBsAg+ ไม่มีอาการ LFT ปกติ + HBeAg− / Anti-HBe+ + HBV DNA ต่ำมาก' },
    { id:'resolved', name:'Recovered (เคยติดแล้วหาย)', color:'#22c55e', hbsag:'−', antihbs:'+', igm:'−', igg:'+', hbeag:'−', antihbe:'+',
      alt:'ปกติ', key:'มีทั้ง Anti-HBs+ และ IgG anti-HBc+ (แยกจากวัคซีนตรงที่มี anti-HBc!)' },
    { id:'vaccine', name:'Vaccinated (ฉีดวัคซีน)', color:'#5eead4', hbsag:'−', antihbs:'+', igm:'−', igg:'−', hbeag:'−', antihbe:'−',
      alt:'ปกติ', key:'บวกเฉพาะ Anti-HBs ตัวเดียว! (Anti-HBc ลบเพราะวัคซีนใช้เฉพาะโปรตีนผิว HBsAg)' }
  ];

  const LFT_PATTERNS = [
    { id:'hepato', name:'Hepatocellular (AST/ALT เด่น)', color:'#fb7185',
      detail:'ALT > AST (ไวรัส, NAFLD) · AST:ALT > 2 (Alcoholic + Mallory-Denk) · AST/ALT หลักพัน + LDH ↑↑ ภายใน 1 วัน = Ischemic hepatitis (Zone 3) / Paracetamol (NAC)!' },
    { id:'cholestatic', name:'Cholestatic (ALP/GGT เด่น)', color:'#fbbf24',
      detail:'ALP ขึ้นก่อน bilirubin · ยืนยันว่ามาจากตับด้วย GGT ↑ · ทำ Ultrasound ดูท่อน้ำดีขยาย = Extrahepatic (นิ่ว CBD, CA head pancreas) vs ไม่ขยาย = Intrahepatic (PBC, ยา)' },
    { id:'jaundice', name:'Pre / Intra / Post-hepatic Jaundice', color:'#facc15',
      detail:'Pre-hepatic (Hemolysis/Gilbert): Indirect ↑, haptoglobin ↓, Urobilinogen ↑ · Intra-hepatic: Mixed · Post-hepatic: Direct ↑, อุจจาระซีด, ปัสสาวะเข้ม (ไม่มี urobilinogen)' },
    { id:'saag', name:'Ascites: SAAG ≥ 1.1 vs < 1.1', color:'#5eead4',
      detail:'SAAG ≥ 1.1 (Portal HT): Ascitic protein < 2.5 = Cirrhosis (sinusoid capillarization) · Protein ≥ 2.5 = Cardiac/HF/Budd-Chiari · SAAG < 1.1 = TB peritonitis, Peritoneal carcinomatosis, Pancreatitis' }
  ];

  // === MAP 2: GI INFECTION & DIARRHEA TIMELINE ===
  const FOOD_TIMELINE = [
    { id:'fast', time:'1–6 ชม.', badge:'Preformed Toxin · อาเจียนเด่น', color:'#ef4444',
      bugs:'S. aureus (สลัดไข่, ครีม, แฮม) · B. cereus emetic (ข้าวผัดค้างคืน)',
      key:'ออกสอบ 74.1/3! แบคทีเรียสร้างพิษไว้ในอาหารก่อนกินแล้ว (ทนความร้อน) → อาการไวมาก หายเองใน 24 ชม. ไม่ต้องให้ยาฆ่าเชื้อ' },
    { id:'mid', time:'8–16 ชม.', badge:'Toxin ในลำไส้ · ถ่ายเหลว', color:'#f59e0b',
      bugs:'B. cereus diarrheal (สลัด/ผัก/เนื้อ) · C. perfringens (เนื้ออุ่นซ้ำ)',
      key:'ออกสอบ 76/111! ถ่ายเหลว 10 ชม. หลังกินสลัด = B. cereus diarrheal (ไม่ใช่ ETEC ที่มัก >16–24 ชม.!)' },
    { id:'late', time:'16–72 ชม. (>1 วัน)', badge:'Invasive / Enterotoxin / Virus', color:'#38bdf8',
      bugs:'ETEC (นักเดินทาง) · V. cholerae · Salmonella · Shigella · Campylobacter · EHEC · Rotavirus · Norovirus',
      key:'แยกต่อด้วย "มีไข้/มูกเลือด (Inflammatory)" vs "ถ่ายเป็นน้ำไม่มีเซลล์ (Secretory/Osmotic)"!' }
  ];

  const DIARRHEA_MECH = [
    { id:'secretory', name:'Secretory (น้ำมาก ไม่หยุดเมื่ออดอาหาร)', color:'#38bdf8',
      mech:'Osmotic gap ต่ำ (<50) · ไม่มี fecal WBC · V. cholerae (GM1→Gs→cAMP→CFTR) · ETEC-LT (cAMP) / ST (cGMP) · VIPoma',
      rx:'ORS เป็นหลัก · Cholera ให้ Doxycycline' },
    { id:'osmotic', name:'Osmotic (หยุดเมื่ออดอาหาร)', color:'#fde047',
      mech:'Osmotic gap สูง (>100) · Lactose intolerance (Asian), Rotavirus (villi พัง → stool pH <5.5, reducing+), Giardia (steatorrhea), Laxatives (Mg/Lactulose)',
      rx:'งดนม/ตัวกระตุ้น + ORS · Giardia ให้ Metronidazole' },
    { id:'inflammatory', name:'Inflammatory (ไข้ + มูกเลือด + Fecal WBC)', color:'#f43f5e',
      mech:'ทำลายเยื่อบุ/บุกผนัง: Shigella (Shiga toxin 60S), Salmonella (black center SS, IL-8), Campylobacter (seagull, GBS), EHEC (HUS), C. diff (pseudomembrane), E. histolytica (flask ulcer), UC',
      rx:'Campylobacter → Azithromycin · C. diff → Oral Vancomycin · Entamoeba → Metronidazole · EHEC → ห้ามให้ยาฆ่าเชื้อ!' }
  ];

  const GI_ORGANISMS = [
    { id:'bac', group:'bacteria', name:'V. cholerae · Salmonella · Campylobacter · EHEC · C. diff', color:'#fb7185',
      clue:'น้ำซาวข้าวไม่มีเซลล์ = Cholera (doxy) · Black center SS = Salmonella · Seagull/GBS = Campylobacter (azithro) · เนื้อบด→HUS = EHEC (ห้ามยา!) · หลังยาฆ่าเชื้อ+เยื่อเหลือง = C. diff (oral vanco)' },
    { id:'vir', group:'virus', name:'Rotavirus · Norovirus · Adenovirus 40/41', color:'#38bdf8',
      clue:'Daycare เด็ก <5 ปี + pH <5.5 = Rotavirus (NSP4) · ระบาด รร. หน้าหนาว อาเจียนเด่น 27–40 nm = Norovirus (RT-PCR)' },
    { id:'pro', group:'protozoa', name:'Giardia lamblia · Entamoeba histolytica', color:'#a78bfa',
      clue:'หน้ายิ้ม falling leaf + steatorrhea + lactose intolerance = Giardia (mature cyst, IgA def) · กิน RBC + flask ulcer + anchovy paste = E. histolytica (mitosome ไม่มี hydrogenosome!) → Metronidazole' },
    { id:'hel', group:'helminth', name:'Opisthorchis · Capillaria · Strongyloides · Hookworm · Enterobius', color:'#fbbf24',
      clue:'ปลาดิบ+ท่อน้ำดี/CCA = Opisthorchis (praziquantel) · ปลาดิบ+ท้องเสีย alb/K ต่ำ = Capillaria (albendazole) · กิน steroid+larva = Strongyloides (ivermectin) · คันก้นกลางคืน = Enterobius (scotch tape)' }
  ];

  // === MAP 3: GI ANATOMY, ABSORPTION & IBD COMPARE ===
  const GUT_ZONES = [
    { id:'foregut', name:'Foregut (หลอดอาหาร → D2 เหนือ Ampulla)', color:'#fb7185',
      artery:'Celiac trunk (T12)', pain:'Epigastrium (ลิ้นปี่)',
      absorb:'Duodenum = เหล็ก (Fe²⁺) + Calcium · Stomach = Intrinsic factor (จับ B12)',
      key:'รวม Liver, GB, Pancreas, Spleen · แผล DU posterior กัด GDA · Duodenal atresia = double bubble (recanalization)' },
    { id:'midgut', name:'Midgut (D2 หลัง Ampulla → 2/3 Transverse)', color:'#5eead4',
      artery:'SMA (L1)', pain:'Periumbilical (รอบสะดือ)',
      absorb:'Jejunum = Folate · Terminal Ileum = Vitamin B12 + Bile salt!',
      key:'หมุน 270° ทวนเข็มรอบ SMA · Meckel diverticulum (vitelline duct, ileum) · ตัด ileum → ขาด B12 + steatorrhea + นิ่ว oxalate' },
    { id:'hindgut', name:'Hindgut (1/3 Transverse → Rectum เหนือ Pectinate)', color:'#a78bfa',
      artery:'IMA (L3)', pain:'Hypogastrium (ท้องน้อย)',
      absorb:'Colon = ดูดซึมน้ำ + เกลือแร่ (Na⁺/Cl⁻) · สร้าง Vit K จากแบคทีเรีย',
      key:'Watershed: Splenic flexure (Griffith) & Rectosigmoid (Sudeck) · Hirschsprung (RET) ไม่มี ganglion ที่ rectum เสมอ' }
  ];

  const IBD_COMPARE = [
    { feature:'ตำแหน่ง (Location)', crohn:'ปากถึงก้น (Terminal ileum บ่อยสุด · มักเว้น rectum)', uc:'เริ่มที่ Rectum เสมอ ลามขึ้นเฉพาะ Colon' },
    { feature:'การกระจาย (Pattern)', crohn:'Skip lesions (เป็นหย่อม ๆ เว้นช่วงปกติ)', uc:'Continuous (ต่อเนื่องตลอดแนว)' },
    { feature:'ความลึก (Depth)', crohn:'Transmural (ทะลุทุกชั้น → Fistula, Stricture, Creeping fat)', uc:'Mucosa & Submucosa เท่านั้น (ตื้น)' },
    { feature:'ภาพจำ / พยาธิสภาพ', crohn:'Cobblestone · String sign · Non-caseating granuloma', uc:'Lead pipe (haustra หาย) · Pseudopolyp · Crypt abscess' },
    { feature:'บุหรี่ / Antibody / พิเศษ', crohn:'สูบบุหรี่แย่ลง · ASCA+ · ขาด B12 / นิ่ว oxalate', uc:'สูบบุหรี่ลดอาการ · p-ANCA+ · สัมพันธ์ PSC & CRC สูงกว่า' }
  ];

  const GI_HORMONES_DRUGS = [
    { id:'gastrin', name:'Gastrin (G cell · Antrum)', color:'#fb7185',
      action:'กระตุ้น H⁺ (ผ่าน ECL→histamine และ parietal CCK-B) + trophic ให้ ECL/parietal โต → ZES (Secretin test พุ่ง!)' },
    { id:'cck', name:'CCK (I cell · Duodenum)', color:'#fbbf24',
      action:'กระตุ้นด้วย Fat/AA → บีบ Gallbladder + คลาย Sphincter of Oddi + หลั่ง Pancreatic enzyme + ชะลอ Gastric emptying (กินมันปวด RUQ!)' },
    { id:'secretin', name:'Secretin (S cell · Duodenum)', color:'#5eead4',
      action:'กระตุ้นด้วยกรด (H⁺) → หลั่ง Pancreatic HCO₃⁻ มาสะเทินกรด + ยับยั้ง Gastrin (คนปกติ gastrin ลด, ZES พุ่ง!)' },
    { id:'drugs', name:'ยา High-Yield ที่ออกซ้ำทุกปี', color:'#c084fc',
      action:'ลดกรดแรงสุด = PPI (irreversible H⁺/K⁺-ATPase) · Competitive H2 = Ranitidine · เคมีบำบัด = Ondansetron (5-HT3 antagonist) · EPS = Metoclopramide (D2) · ท้องเสียไม่มีเลือด = Loperamide (μ-opioid) / Racecadotril' }
  ];

  window.BINGE_DATA = {
    ICON_INNER, CARDS, ATLAS,
    HBV_PHASES, LFT_PATTERNS,
    FOOD_TIMELINE, DIARRHEA_MECH, GI_ORGANISMS,
    GUT_ZONES, IBD_COMPARE, GI_HORMONES_DRUGS
  };
})();
