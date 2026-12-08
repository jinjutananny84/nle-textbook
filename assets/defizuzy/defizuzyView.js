/* Defizuzy — Vitamin, Mineral & Nutrient Deficiency / Toxicity Visual Map (Owner-Only Draft, v192) */
(function () {
  'use strict';

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  // 1. Organ coordinates on TAN X-Ray SVG (280x480)
  const ORGANS = {
    brain:   { name: 'สมอง / CNS',            x: 140, y: 72,  color: '#a855f7' },
    eye:     { name: 'ดวงตา',                 x: 140, y: 81,  color: '#0284c7' },
    mouth:   { name: 'ปาก / ลิ้น / เหงือก',    x: 140, y: 94,  color: '#e11d48' },
    thyroid: { name: 'ไทรอยด์',               x: 140, y: 141, color: '#eab308' },
    heart:   { name: 'หัวใจ',                 x: 152, y: 194, color: '#e11d48' },
    liver:   { name: 'ตับ / Clotting',        x: 120, y: 242, color: '#ea580c' },
    blood:   { name: 'เลือด / ม้าม / ไขกระดูก', x: 174, y: 246, color: '#dc2626' },
    kidney:  { name: 'ไต (Kissnie)',          x: 165, y: 282, color: '#fb7185' },
    gut:     { name: 'ลำไส้ / ตับอ่อน',       x: 140, y: 312, color: '#a855f7' },
    nerve:   { name: 'ไขสันหลัง / ประสาท',     x: 140, y: 224, color: '#eab308' },
    skin:    { name: 'ผิวหนัง / ผม / เล็บ',     x: 64,  y: 262, color: '#db2777' },
    bone:    { name: 'กระดูก',                x: 127, y: 398, color: '#14b8a6' }
  };

  // 2. High-detail Bauhaus Overlap Lineless SVG Pokémon Art (Gen 6 Kalos #0650-#0674)
  const POKE_ART = {
    froakie: `<ellipse cx="26" cy="74" rx="14" ry="8" fill="#0284c7" transform="rotate(-14 26 74)"/><ellipse cx="74" cy="74" rx="14" ry="8" fill="#0284c7" transform="rotate(14 74 74)"/><ellipse cx="50" cy="68" rx="22" ry="18" fill="#38bdf8"/><ellipse cx="50" cy="71" rx="14" ry="11" fill="#bae6fd"/><circle cx="30" cy="54" r="11" fill="#f8fafc"/><circle cx="70" cy="54" r="11" fill="#f8fafc"/><circle cx="42" cy="59" r="11" fill="#ffffff"/><circle cx="58" cy="59" r="11" fill="#ffffff"/><circle cx="50" cy="55" r="12" fill="#f1f5f9"/><ellipse cx="50" cy="40" rx="22" ry="17" fill="#0ea5e9"/><ellipse cx="50" cy="45" rx="18" ry="10" fill="#7dd3fc"/><circle cx="38" cy="24" r="11.5" fill="#fde047"/><circle cx="62" cy="24" r="11.5" fill="#fde047"/><ellipse cx="39" cy="24" rx="4.2" ry="6.2" fill="#0f172a"/><ellipse cx="61" cy="24" rx="4.2" ry="6.2" fill="#0f172a"/><circle cx="37.5" cy="21.5" r="1.8" fill="#ffffff"/><circle cx="59.5" cy="21.5" r="1.8" fill="#ffffff"/><path d="M40,46 Q50,51 60,46" fill="none" stroke="#0369a1" stroke-width="2" stroke-linecap="round"/><circle cx="24" cy="80" r="3.5" fill="#7dd3fc"/><circle cx="76" cy="80" r="3.5" fill="#7dd3fc"/>`,
    litleo: `<path d="M72,62 Q88,52 84,38" fill="none" stroke="#57534e" stroke-width="6" stroke-linecap="round"/><polygon points="84,30 78,42 90,42" fill="#f97316"/><ellipse cx="52" cy="68" rx="24" ry="15" fill="#57534e"/><ellipse cx="32" cy="78" rx="9" ry="6" fill="#e7c69e"/><ellipse cx="68" cy="78" rx="9" ry="6" fill="#e7c69e"/><circle cx="28" cy="30" r="13" fill="#78716c"/><circle cx="28" cy="30" r="8" fill="#fde68a"/><circle cx="72" cy="30" r="13" fill="#78716c"/><circle cx="72" cy="30" r="8" fill="#fde68a"/><circle cx="50" cy="46" r="22" fill="#57534e"/><polygon points="50,8 39,34 61,34" fill="#ef4444"/><polygon points="50,14 44,32 56,32" fill="#fb923c"/><polygon points="40,22 33,34 45,34" fill="#f97316"/><ellipse cx="50" cy="54" rx="15" ry="11" fill="#fef3c7"/><polygon points="50,47 44,53 56,53" fill="#dc2626"/><circle cx="40" cy="43" r="4.5" fill="#ffffff"/><circle cx="60" cy="43" r="4.5" fill="#ffffff"/><circle cx="40" cy="43" r="2.8" fill="#0f172a"/><circle cx="60" cy="43" r="2.8" fill="#0f172a"/>`,
    skiddo: `<rect x="36" y="68" width="7" height="17" rx="3.5" fill="#78350f"/><rect x="36" y="80" width="7" height="5" rx="2" fill="#f97316"/><rect x="64" y="68" width="7" height="17" rx="3.5" fill="#78350f"/><rect x="64" y="80" width="7" height="5" rx="2" fill="#f97316"/><ellipse cx="56" cy="62" rx="24" ry="15" fill="#92400e"/><ellipse cx="58" cy="54" rx="18" ry="11" fill="#16a34a"/><circle cx="42" cy="54" r="14" fill="#15803d"/><circle cx="54" cy="58" r="12" fill="#22c55e"/><path d="M35,28 Q22,16 30,8" fill="none" stroke="#475569" stroke-width="6" stroke-linecap="round"/><path d="M52,26 Q64,14 56,6" fill="none" stroke="#475569" stroke-width="6" stroke-linecap="round"/><ellipse cx="22" cy="40" rx="8" ry="4.5" fill="#92400e" transform="rotate(-20 22 40)"/><circle cx="40" cy="42" r="17" fill="#fef3c7"/><path d="M23,40 A17,17 0 0 1 56,34 L42,45 Z" fill="#78350f"/><circle cx="35" cy="44" r="3.6" fill="#0f172a"/><circle cx="34" cy="42.8" r="1.2" fill="#ffffff"/>`,
    vivillon: `<polygon points="48,48 8,16 14,58 46,56" fill="#1e293b"/><polygon points="48,48 12,21 17,55 46,54" fill="#ec4899"/><polygon points="52,48 92,16 86,58 54,56" fill="#1e293b"/><polygon points="52,48 88,21 83,55 54,54" fill="#ec4899"/><polygon points="48,56 18,60 26,86 48,70" fill="#1e293b"/><polygon points="48,56 22,62 28,82 47,68" fill="#f472b6"/><polygon points="52,56 82,60 74,86 52,70" fill="#1e293b"/><polygon points="52,56 78,62 72,82 53,68" fill="#f472b6"/><rect x="20" y="30" width="9" height="9" rx="1.5" fill="#fbcfe8"/><rect x="71" y="30" width="9" height="9" rx="1.5" fill="#fbcfe8"/><rect x="28" y="42" width="7" height="7" rx="1" fill="#38bdf8"/><rect x="65" y="42" width="7" height="7" rx="1" fill="#38bdf8"/><rect x="30" y="64" width="7" height="7" rx="1" fill="#ffffff"/><rect x="63" y="64" width="7" height="7" rx="1" fill="#ffffff"/><path d="M46,26 Q42,14 36,14 M54,26 Q58,14 64,14" fill="none" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="50" cy="58" rx="8" ry="19" fill="#1e293b"/><circle cx="50" cy="35" r="10.5" fill="#334155"/><circle cx="46" cy="34" r="3" fill="#ffffff"/><circle cx="54" cy="34" r="3" fill="#ffffff"/><circle cx="46" cy="34" r="1.4" fill="#0f172a"/><circle cx="54" cy="34" r="1.4" fill="#0f172a"/>`,
    chespin: `<polygon points="50,6 40,28 60,28" fill="#22c55e"/><polygon points="24,18 40,34 29,43" fill="#16a34a"/><polygon points="76,18 60,34 71,43" fill="#16a34a"/><polygon points="50,6 45,16 55,16" fill="#f97316"/><ellipse cx="36" cy="84" rx="8" ry="5" fill="#fef3c7"/><ellipse cx="64" cy="84" rx="8" ry="5" fill="#fef3c7"/><ellipse cx="50" cy="68" rx="18" ry="17" fill="#92400e"/><ellipse cx="50" cy="70" rx="12" ry="12" fill="#fef3c7"/><circle cx="50" cy="44" r="22" fill="#22c55e"/><ellipse cx="50" cy="49" rx="17" ry="14" fill="#fef3c7"/><polygon points="50,47 45,53 55,53" fill="#f97316"/><circle cx="41" cy="44" r="3.4" fill="#0f172a"/><circle cx="59" cy="44" r="3.4" fill="#0f172a"/><circle cx="40" cy="42.8" r="1.2" fill="#ffffff"/><circle cx="58" cy="42.8" r="1.2" fill="#ffffff"/><path d="M43,56 Q50,61 57,56" fill="none" stroke="#92400e" stroke-width="2" stroke-linecap="round"/>`,
    pyroar: `<polygon points="50,6 38,34 62,34" fill="#ef4444"/><polygon points="14,30 42,42 28,62" fill="#ef4444"/><polygon points="86,30 58,42 72,62" fill="#ef4444"/><circle cx="50" cy="46" r="28" fill="#dc2626"/><polygon points="50,12 42,36 58,36" fill="#facc15"/><polygon points="22,40 42,46 32,64" fill="#fde047"/><polygon points="78,40 58,46 68,64" fill="#fde047"/><polygon points="50,74 38,54 62,54" fill="#f97316"/><ellipse cx="50" cy="76" rx="18" ry="14" fill="#78716c"/><circle cx="50" cy="46" r="16" fill="#e7c69e"/><polygon points="50,49 45,55 55,55" fill="#991b1b"/><circle cx="43" cy="44" r="3.2" fill="#0f172a"/><circle cx="57" cy="44" r="3.2" fill="#0f172a"/><circle cx="42" cy="43" r="1.1" fill="#ffffff"/><circle cx="56" cy="43" r="1.1" fill="#ffffff"/>`,
    florges: `<circle cx="24" cy="36" r="16" fill="#e11d48"/><circle cx="76" cy="36" r="16" fill="#e11d48"/><circle cx="50" cy="22" r="17" fill="#f43f5e"/><circle cx="34" cy="26" r="13" fill="#fb7185"/><circle cx="66" cy="26" r="13" fill="#fb7185"/><circle cx="36" cy="22" r="3.5" fill="#fde047"/><circle cx="64" cy="22" r="3.5" fill="#fde047"/><circle cx="50" cy="16" r="3.5" fill="#fde047"/><path d="M34,54 Q50,94 66,54 Z" fill="#10b981"/><path d="M18,74 Q32,58 46,68" fill="none" stroke="#059669" stroke-width="7" stroke-linecap="round"/><path d="M82,74 Q68,58 54,68" fill="none" stroke="#059669" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="46" r="14" fill="#ffffff"/><circle cx="45" cy="45" r="2.6" fill="#0f172a"/><circle cx="55" cy="45" r="2.6" fill="#0f172a"/><ellipse cx="42" cy="49" rx="2.5" ry="1.4" fill="#fda4af"/><ellipse cx="58" cy="49" rx="2.5" ry="1.4" fill="#fda4af"/>`,
    floette: `<circle cx="66" cy="30" r="19" fill="#ef4444"/><circle cx="66" cy="30" r="7.5" fill="#fde047"/><path d="M66,48 Q54,68 44,86" fill="none" stroke="#10b981" stroke-width="6" stroke-linecap="round"/><ellipse cx="38" cy="66" rx="10" ry="12" fill="#a7f3d0"/><circle cx="38" cy="46" r="14" fill="#ffffff"/><circle cx="33" cy="45" r="2.6" fill="#0f172a"/><circle cx="43" cy="45" r="2.6" fill="#0f172a"/><ellipse cx="38" cy="34" rx="10" ry="5" fill="#fde047"/>`,
    flabebe: `<ellipse cx="50" cy="64" rx="34" ry="15" fill="#f43f5e"/><ellipse cx="50" cy="64" rx="15" ry="7" fill="#fde047"/><ellipse cx="30" cy="38" rx="9" ry="5" fill="#ffffff" transform="rotate(-18 30 38)"/><ellipse cx="70" cy="38" rx="9" ry="5" fill="#ffffff" transform="rotate(18 70 38)"/><circle cx="50" cy="40" r="14" fill="#ffffff"/><circle cx="38" cy="33" r="6" fill="#fde047"/><circle cx="62" cy="33" r="6" fill="#fde047"/><circle cx="45" cy="40" r="2.6" fill="#0f172a"/><circle cx="55" cy="40" r="2.6" fill="#0f172a"/>`,
    pancham: `<circle cx="29" cy="24" r="11" fill="#1e293b"/><circle cx="71" cy="24" r="11" fill="#1e293b"/><ellipse cx="50" cy="72" rx="21" ry="17" fill="#334155"/><ellipse cx="32" cy="84" rx="8" ry="6" fill="#1e293b"/><ellipse cx="68" cy="84" rx="8" ry="6" fill="#1e293b"/><circle cx="50" cy="44" r="24" fill="#f8fafc"/><ellipse cx="38" cy="44" rx="7.5" ry="9" fill="#1e293b" transform="rotate(-14 38 44)"/><ellipse cx="62" cy="44" rx="7.5" ry="9" fill="#1e293b" transform="rotate(14 62 44)"/><circle cx="39" cy="43" r="2.5" fill="#ffffff"/><circle cx="61" cy="43" r="2.5" fill="#ffffff"/><polygon points="50,49 46,53 54,53" fill="#0f172a"/><path d="M52,56 Q72,56 80,46" fill="none" stroke="#16a34a" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="80" cy="45" rx="7" ry="4" fill="#22c55e" transform="rotate(-24 80 45)"/>`,
    braixen: `<polygon points="32,34 10,12 42,24" fill="#f97316"/><polygon points="30,30 16,17 38,25" fill="#ef4444"/><polygon points="68,34 90,12 58,24" fill="#f97316"/><polygon points="70,30 84,17 62,25" fill="#ef4444"/><path d="M64,64 Q90,52 88,76 Q74,86 58,76 Z" fill="#fde047"/><line x1="74" y1="66" x2="92" y2="42" stroke="#78350f" stroke-width="4.5" stroke-linecap="round"/><circle cx="91" cy="41" r="5" fill="#ef4444"/><polygon points="50,50 26,86 74,86" fill="#facc15"/><polygon points="50,52 38,68 62,68" fill="#ffffff"/><circle cx="50" cy="40" r="18" fill="#fef08a"/><circle cx="43" cy="40" r="3.4" fill="#dc2626"/><circle cx="57" cy="40" r="3.4" fill="#dc2626"/><circle cx="42" cy="38.8" r="1.2" fill="#ffffff"/><circle cx="56" cy="38.8" r="1.2" fill="#ffffff"/><polygon points="50,45 47,48 53,48" fill="#0f172a"/>`,
    fennekin: `<polygon points="34,36 8,10 44,26" fill="#ef4444"/><polygon points="32,32 16,16 40,26" fill="#f97316"/><polygon points="66,36 92,10 56,26" fill="#ef4444"/><polygon points="68,32 84,16 60,26" fill="#f97316"/><ellipse cx="72" cy="70" rx="16" ry="10" fill="#fde047" transform="rotate(-18 72 70)"/><ellipse cx="48" cy="70" rx="16" ry="14" fill="#facc15"/><circle cx="50" cy="46" r="18" fill="#fef08a"/><circle cx="43" cy="46" r="3.2" fill="#ea580c"/><circle cx="57" cy="46" r="3.2" fill="#ea580c"/><polygon points="50,51 47,54 53,54" fill="#0f172a"/>`,
    delphox: `<polygon points="34,32 10,8 44,22" fill="#dc2626"/><polygon points="66,32 90,8 56,22" fill="#dc2626"/><polygon points="50,44 20,90 80,90" fill="#b91c1c"/><polygon points="50,48 34,90 66,90" fill="#f97316"/><polygon points="50,52 41,72 59,72" fill="#fef08a"/><line x1="20" y1="74" x2="10" y2="42" stroke="#78350f" stroke-width="4" stroke-linecap="round"/><circle cx="10" cy="39" r="6" fill="#f97316"/><circle cx="50" cy="36" r="16" fill="#fef08a"/><circle cx="44" cy="36" r="3" fill="#dc2626"/><circle cx="56" cy="36" r="3" fill="#dc2626"/>`,
    bunnelby: `<ellipse cx="34" cy="24" rx="11" ry="22" fill="#cbd5e1" transform="rotate(-14 34 24)"/><ellipse cx="32" cy="14" rx="9" ry="11" fill="#78350f" transform="rotate(-14 32 14)"/><ellipse cx="66" cy="24" rx="11" ry="22" fill="#cbd5e1" transform="rotate(14 66 24)"/><ellipse cx="68" cy="14" rx="9" ry="11" fill="#78350f" transform="rotate(14 68 14)"/><ellipse cx="50" cy="72" rx="20" ry="17" fill="#94a3b8"/><ellipse cx="50" cy="74" rx="12" ry="10" fill="#f8fafc"/><circle cx="50" cy="48" r="20" fill="#cbd5e1"/><ellipse cx="50" cy="54" rx="14" ry="9" fill="#f8fafc"/><circle cx="42" cy="46" r="3.4" fill="#0f172a"/><circle cx="58" cy="46" r="3.4" fill="#0f172a"/><rect x="46" y="57" width="8" height="5" rx="1.5" fill="#ffffff" stroke="#94a3b8" stroke-width="1"/>`,
    spewpa: `<polygon points="50,34 14,82 86,82" fill="#f8fafc"/><circle cx="50" cy="66" r="23" fill="#f1f5f9"/><circle cx="50" cy="36" r="19" fill="#475569"/><path d="M36,24 Q50,16 64,24" fill="none" stroke="#facc15" stroke-width="3" stroke-linecap="round"/><circle cx="42" cy="37" r="5" fill="#fef08a"/><circle cx="58" cy="37" r="5" fill="#fef08a"/><circle cx="42" cy="37" r="2.2" fill="#0f172a"/><circle cx="58" cy="37" r="2.2" fill="#0f172a"/><rect x="66" y="54" width="8" height="8" fill="#ef4444" transform="rotate(20 70 58)"/><rect x="30" y="64" width="8" height="8" fill="#1e293b" transform="rotate(45 34 68)"/><rect x="76" y="38" width="5" height="5" fill="#facc15" transform="rotate(15 78 40)"/>`,
    gogoat: `<path d="M36,24 Q16,6 14,32" fill="none" stroke="#475569" stroke-width="6.5" stroke-linecap="round"/><path d="M56,22 Q76,4 82,28" fill="none" stroke="#475569" stroke-width="6.5" stroke-linecap="round"/><rect x="34" y="72" width="7" height="16" rx="3" fill="#57534e"/><rect x="66" y="72" width="7" height="16" rx="3" fill="#57534e"/><ellipse cx="56" cy="66" rx="25" ry="16" fill="#d6b38c"/><circle cx="40" cy="54" r="17" fill="#15803d"/><circle cx="54" cy="52" r="15" fill="#16a34a"/><circle cx="64" cy="56" r="11" fill="#22c55e"/><circle cx="38" cy="38" r="17" fill="#92400e"/><ellipse cx="30" cy="44" rx="10" ry="7" fill="#e7c69e"/><circle cx="34" cy="37" r="3.2" fill="#ef4444"/>`,
    chesnaught: `<ellipse cx="50" cy="58" rx="33" ry="27" fill="#15803d"/><ellipse cx="50" cy="60" rx="25" ry="22" fill="#fef3c7"/><polygon points="22,42 6,26 28,34" fill="#b45309"/><polygon points="78,42 94,26 72,34" fill="#b45309"/><polygon points="22,68 10,78 28,76" fill="#16a34a"/><polygon points="78,68 90,78 72,76" fill="#16a34a"/><circle cx="50" cy="34" r="16" fill="#f8fafc"/><path d="M34,34 Q50,20 66,34" fill="#b45309"/><circle cx="44" cy="35" r="3" fill="#0f172a"/><circle cx="56" cy="35" r="3" fill="#0f172a"/>`,
    fletchling: `<polygon points="62,64 92,80 76,56" fill="#1e293b"/><polygon points="72,70 86,77 78,65" fill="#f8fafc"/><ellipse cx="50" cy="64" rx="24" ry="16" fill="#cbd5e1"/><ellipse cx="44" cy="68" rx="16" ry="11" fill="#f8fafc"/><ellipse cx="62" cy="58" rx="14" ry="9" fill="#475569" transform="rotate(-14 62 58)"/><circle cx="38" cy="40" r="18" fill="#ea580c"/><polygon points="28,24 22,12 38,24" fill="#f97316"/><polygon points="18,42 26,38 26,46" fill="#facc15"/><circle cx="32" cy="39" r="3.2" fill="#0f172a"/><circle cx="31" cy="37.8" r="1.1" fill="#ffffff"/>`,
    furfrou: `<rect x="34" y="70" width="7" height="17" rx="3.5" fill="#1e293b"/><rect x="62" y="70" width="7" height="17" rx="3.5" fill="#1e293b"/><ellipse cx="52" cy="64" rx="22" ry="14" fill="#f8fafc"/><circle cx="76" cy="54" r="9" fill="#ffffff"/><circle cx="38" cy="44" r="15" fill="#ffffff"/><circle cx="48" cy="34" r="14" fill="#f1f5f9"/><circle cx="32" cy="32" r="12" fill="#ffffff"/><ellipse cx="26" cy="46" rx="10" ry="7" fill="#334155"/><circle cx="31" cy="44" r="2.8" fill="#ef4444"/><circle cx="17" cy="46" r="2.6" fill="#0f172a"/>`,
    espurr: `<polygon points="32,32 18,12 44,24" fill="#cbd5e1"/><polygon points="68,32 82,12 56,24" fill="#cbd5e1"/><ellipse cx="50" cy="70" rx="17" ry="16" fill="#cbd5e1"/><ellipse cx="50" cy="72" rx="10" ry="10" fill="#f8fafc"/><circle cx="50" cy="44" r="21" fill="#e2e8f0"/><circle cx="41" cy="45" r="7" fill="#a855f7"/><circle cx="59" cy="45" r="7" fill="#a855f7"/><circle cx="41" cy="45" r="3.2" fill="#0f172a"/><circle cx="59" cy="45" r="3.2" fill="#0f172a"/><circle cx="40" cy="43" r="1.4" fill="#ffffff"/><circle cx="58" cy="43" r="1.4" fill="#ffffff"/>`,
    meowstic: `<polygon points="34,30 16,8 44,22" fill="#1d4ed8"/><polygon points="66,30 84,8 56,22" fill="#1d4ed8"/><path d="M68,66 Q88,56 84,38" fill="none" stroke="#1e40af" stroke-width="6" stroke-linecap="round"/><path d="M66,72 Q90,74 88,58" fill="none" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/><polygon points="50,52 30,86 70,86" fill="#1d4ed8"/><polygon points="50,52 40,68 60,68" fill="#f8fafc"/><circle cx="50" cy="40" r="18" fill="#2563eb"/><circle cx="43" cy="41" r="4.2" fill="#2dd4bf"/><circle cx="57" cy="41" r="4.2" fill="#2dd4bf"/><circle cx="43" cy="41" r="2" fill="#0f172a"/><circle cx="57" cy="41" r="2" fill="#0f172a"/>`,
    spritzee: `<ellipse cx="26" cy="56" rx="14" ry="9" fill="#f472b6" transform="rotate(-18 26 56)"/><ellipse cx="74" cy="56" rx="14" ry="9" fill="#f472b6" transform="rotate(18 74 56)"/><circle cx="50" cy="54" r="24" fill="#f9a8d4"/><circle cx="50" cy="42" r="19" fill="#f472b6"/><polygon points="50,48 41,54 50,62 59,54" fill="#ffffff"/><circle cx="41" cy="44" r="4.2" fill="#be123c"/><circle cx="59" cy="44" r="4.2" fill="#be123c"/><circle cx="40" cy="43" r="1.4" fill="#ffffff"/><circle cx="58" cy="43" r="1.4" fill="#ffffff"/>`,
    swirlix: `<circle cx="32" cy="52" r="18" fill="#fbcfe8"/><circle cx="68" cy="52" r="18" fill="#fbcfe8"/><circle cx="50" cy="34" r="18" fill="#f9a8d4"/><circle cx="50" cy="64" r="20" fill="#fce7f3"/><circle cx="50" cy="50" r="18" fill="#ffffff"/><circle cx="42" cy="48" r="3.4" fill="#0f172a"/><circle cx="58" cy="48" r="3.4" fill="#0f172a"/><ellipse cx="50" cy="58" rx="6" ry="5" fill="#fb7185"/>`,
    amaura: `<ellipse cx="54" cy="68" rx="22" ry="15" fill="#7dd3fc"/><rect x="38" y="76" width="7" height="12" rx="3" fill="#38bdf8"/><rect x="64" y="76" width="7" height="12" rx="3" fill="#38bdf8"/><rect x="34" y="36" width="12" height="34" rx="6" fill="#7dd3fc"/><path d="M24,26 Q14,16 26,18 M50,24 Q62,14 54,28" fill="none" stroke="#f472b6" stroke-width="5" stroke-linecap="round"/><circle cx="38" cy="34" r="15" fill="#bae6fd"/><circle cx="33" cy="34" r="3.2" fill="#0284c7"/><polygon points="54,66 60,60 66,66 60,72" fill="#38bdf8" stroke="#ffffff" stroke-width="1.2"/>`,
    dedenne: `<circle cx="24" cy="30" r="14" fill="#1e293b"/><circle cx="76" cy="30" r="14" fill="#1e293b"/><circle cx="24" cy="30" r="8" fill="#fb923c"/><circle cx="76" cy="30" r="8" fill="#fb923c"/><ellipse cx="50" cy="68" rx="20" ry="18" fill="#f97316"/><ellipse cx="50" cy="70" rx="12" ry="12" fill="#fef3c7"/><circle cx="50" cy="46" r="20" fill="#fb923c"/><circle cx="33" cy="52" r="6" fill="#ef4444"/><circle cx="67" cy="52" r="6" fill="#ef4444"/><circle cx="42" cy="44" r="3.2" fill="#0f172a"/><circle cx="58" cy="44" r="3.2" fill="#0f172a"/>`,
    carbink: `<ellipse cx="50" cy="66" rx="26" ry="20" fill="#64748b"/><polygon points="34,76 42,60 50,78" fill="#38bdf8"/><polygon points="54,78 62,62 70,76" fill="#0ea5e9"/><ellipse cx="50" cy="48" rx="24" ry="12" fill="#f8fafc"/><polygon points="32,36 16,16 42,28" fill="#94a3b8"/><polygon points="68,36 84,16 58,28" fill="#94a3b8"/><circle cx="50" cy="40" r="15" fill="#475569"/><ellipse cx="43" cy="40" rx="3.4" ry="2.2" fill="#38bdf8"/><ellipse cx="57" cy="40" rx="3.4" ry="2.2" fill="#38bdf8"/>`,
    goomy: `<path d="M40,28 Q34,12 42,10 M60,28 Q66,12 58,10" fill="none" stroke="#c084fc" stroke-width="5" stroke-linecap="round"/><ellipse cx="50" cy="62" rx="28" ry="22" fill="#d8b4fe"/><ellipse cx="50" cy="72" rx="24" ry="12" fill="#a855f7"/><circle cx="34" cy="62" r="6" fill="#4ade80"/><circle cx="66" cy="62" r="6" fill="#4ade80"/><circle cx="42" cy="52" r="3.2" fill="#0f172a"/><circle cx="58" cy="52" r="3.2" fill="#0f172a"/><path d="M45,58 Q50,62 55,58" fill="none" stroke="#581c87" stroke-width="2" stroke-linecap="round"/>`
  };

  let _auraUid = 0;
  function framedPokeSVG(artKey, cat, size) {
    const sz = size || 72;
    const inner = POKE_ART[artKey] || POKE_ART.froakie;
    const uid = ++_auraUid;

    if (cat === 'fat') {
      const heartFrame = `
        <circle cx="50" cy="51" r="28" fill="#ef4444" fill-opacity="0.14"/>
        <path d="M50,93 C50,93 7,67 7,36 C7,17 21,8 35,8 C44,8 50,15 50,19 C50,15 56,8 65,8 C79,8 93,17 93,36 C93,67 50,93 50,93 Z" fill="none" stroke="#ef4444" stroke-width="4.8" stroke-linejoin="round"/>
        <path d="M50,84 C50,84 16,62 16,37 C16,22 26,15 37,15 C44,15 50,21 50,24 C50,21 56,15 63,15 C74,15 84,22 84,37 C84,62 50,84 50,84 Z" fill="none" stroke="#ef4444" stroke-opacity="0.32" stroke-width="1.2" stroke-linejoin="round"/>
      `;
      return `<svg viewBox="0 0 100 100" width="${sz}" height="${sz}" style="flex-shrink:0" aria-hidden="true">${heartFrame}<g transform="translate(11, 11) scale(0.78)">${inner}</g></svg>`;
    }

    const palettes = {
      water: {
        c1: '#38bdf8', c2: '#0284c7', w1: '#e0f2fe',
        frame: `<polygon points="50,4 63,32 95,35 71,57 78,90 50,74 22,90 29,57 5,35 37,32" fill="none" stroke="#38bdf8" stroke-opacity="0.40" stroke-width="4.8" stroke-linejoin="round"/>`
      },
      mineral: {
        c1: '#fbbf24', c2: '#d97706', w1: '#fef3c7',
        frame: `<polygon points="50,5 90,27 90,73 50,95 10,73 10,27" fill="none" stroke="#f59e0b" stroke-opacity="0.40" stroke-width="4.8" stroke-linejoin="round"/>`
      },
      macro: {
        c1: '#c084fc', c2: '#7c3aed', w1: '#f3e8ff',
        frame: `<polygon points="50,5 95,50 50,95 5,50" fill="none" stroke="#a855f7" stroke-opacity="0.40" stroke-width="4.8" stroke-linejoin="round"/>`
      }
    };
    const p = palettes[cat] || palettes.water;

    return `<svg viewBox="0 0 100 100" width="${sz}" height="${sz}" style="flex-shrink:0;overflow:visible" aria-hidden="true">
      <defs>
        <radialGradient id="dzAura-${uid}" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${p.c1}" stop-opacity="0.62"/>
          <stop offset="52%" stop-color="${p.c2}" stop-opacity="0.25"/>
          <stop offset="100%" stop-color="${p.c2}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle class="dz-aura" cx="50" cy="50" r="46" fill="url(#dzAura-${uid})"/>
      ${p.frame}
      <g>
        <path class="dz-wink" d="M18,22 l1.4,3.6 l3.6,1.4 l-3.6,1.4 l-1.4,3.6 l-1.4,-3.6 l-3.6,-1.4 l3.6,-1.4 Z" fill="${p.w1}" style="animation-delay:0s"/>
        <path class="dz-wink" d="M83,76 l1.3,3.2 l3.2,1.3 l-3.2,1.3 l-1.3,3.2 l-1.3,-3.2 l-3.2,-1.3 l3.2,-1.3 Z" fill="${p.w1}" style="animation-delay:2.4s"/>
        <circle class="dz-wink" cx="82" cy="22" r="1.8" fill="${p.w1}" style="animation-delay:1.2s"/>
      </g>
      <g transform="translate(10, 10) scale(0.80)">${inner}</g>
    </svg>`;
  }

  function patientSignSVG(id, mode) {
    const baseIda = `
      <rect width="180" height="170" rx="12" fill="var(--dz-sub)"/>
      <polygon points="90,10 104,32 76,32" fill="${mode === 'tox' ? '#fda4af' : '#5eead4'}"/>
      <polygon points="90,62 126,150 54,150" fill="${mode === 'tox' ? '#fecdd3' : '#a7f3d0'}" fill-opacity="0.55"/>
      <circle cx="90" cy="46" r="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
      <circle cx="84.5" cy="46" r="2" fill="#1e293b"/>
      <circle cx="95.5" cy="46" r="2" fill="#1e293b"/>
    `;
    let overlay = '';
    if (mode === 'tox') {
      if (id === 'iron') overlay = `<polygon points="90,62 126,150 54,150" fill="#b45309" fill-opacity="0.45"/><text x="90" y="164" text-anchor="middle" font-size="8.2" font-weight="700" fill="var(--dz-fg)">Bronze Diabetes · ตับแข็ง · หัวใจโต</text>`;
      else if (id === 'vita') overlay = `<circle cx="90" cy="46" r="21" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="3 2"/><text x="90" y="164" text-anchor="middle" font-size="8.2" font-weight="700" fill="var(--dz-fg)">Pseudotumor cerebri · Teratogen</text>`;
      else if (id === 'vitd') overlay = `<circle cx="76" cy="116" r="6" fill="#f59e0b" fill-opacity="0.8"/><circle cx="104" cy="116" r="6" fill="#f59e0b" fill-opacity="0.8"/><text x="90" y="164" text-anchor="middle" font-size="8.2" font-weight="700" fill="var(--dz-fg)">Hypercalcemia · นิ่วไต</text>`;
      else if (id === 'copper') overlay = `<circle cx="84.5" cy="46" r="5" fill="none" stroke="#b45309" stroke-width="1.8"/><circle cx="95.5" cy="46" r="5" fill="none" stroke="#b45309" stroke-width="1.8"/><text x="90" y="164" text-anchor="middle" font-size="8.2" font-weight="700" fill="var(--dz-fg)">Wilson: Kayser-Fleischer Ring</text>`;
      else if (id === 'b3') overlay = `<circle cx="90" cy="46" r="15" fill="#ef4444" fill-opacity="0.35"/><text x="90" y="164" text-anchor="middle" font-size="8.2" font-weight="700" fill="var(--dz-fg)">หน้าแดงร้อน (PG) · เก๊าท์</text>`;
      else if (id === 'b6') overlay = `<path d="M54,112 L42,126 M126,112 L138,126" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/><text x="90" y="164" text-anchor="middle" font-size="8.2" font-weight="700" fill="var(--dz-fg)">Sensory Neuropathy · Ataxia</text>`;
      else if (id === 'vite') overlay = `<ellipse cx="70" cy="116" rx="10" ry="7" fill="#dc2626" fill-opacity="0.45"/><text x="90" y="164" text-anchor="middle" font-size="8.2" font-weight="700" fill="var(--dz-fg)">เสริมฤทธิ์ Warfarin · เลือดออกง่าย</text>`;
      else if (id === 'fluoride') overlay = `<rect x="78" y="54" width="24" height="6" rx="2" fill="#ffffff" stroke="#b45309" stroke-width="1"/><text x="90" y="164" text-anchor="middle" font-size="8.2" font-weight="700" fill="var(--dz-fg)">ฟันตกกระ (Dental Fluorosis)</text>`;
      else if (id === 'vitc') overlay = `<polygon points="78,118 84,110 90,118 84,126" fill="#fbbf24" stroke="#b45309" stroke-width="1"/><text x="90" y="164" text-anchor="middle" font-size="8.2" font-weight="700" fill="var(--dz-fg)">นิ่วไต Ca-Oxalate · ท้องเสีย</text>`;
      else overlay = `<text x="90" y="164" text-anchor="middle" font-size="8.2" font-weight="700" fill="var(--dz-fg)">ดูรายละเอียดภาวะเกินด้านล่าง</text>`;
    } else {
      if (id === 'iron') overlay = `<g transform="translate(120, 74)"><circle cx="24" cy="24" r="21" fill="var(--dz-card)" stroke="#dc2626" stroke-width="1.6"/><path d="M12,26 Q24,36 36,26" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round"/><text x="24" y="16" text-anchor="middle" font-size="7" font-weight="700" fill="#dc2626">เล็บช้อน</text></g><text x="90" y="164" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--dz-fg)">ซีด · ปากนกกระจอก · Koilonychia</text>`;
      else if (id === 'vitd') overlay = `<path d="M78,128 Q66,144 76,156" fill="none" stroke="#ca8a04" stroke-width="4.5" stroke-linecap="round"/><path d="M102,128 Q114,144 104,156" fill="none" stroke="#ca8a04" stroke-width="4.5" stroke-linecap="round"/><text x="90" y="165" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--dz-fg)">ขาโก่ง (Genu varum) · Rachitic rosary</text>`;
      else if (id === 'b12') overlay = `<line x1="90" y1="68" x2="90" y2="142" stroke="#ec4899" stroke-width="3.2" stroke-dasharray="4 2"/><text x="90" y="164" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--dz-fg)">ลิ้นแดงเลี่ยน + ชาถุงมือถุงเท้า (SCD)</text>`;
      else if (id === 'b1') overlay = `<path d="M92,90 C89,82 78,84 80,94 C82,104 91,111 94,114 C99,109 107,101 105,92 C103,83 95,82 92,90 Z" fill="#ef4444" fill-opacity="0.72"/><text x="90" y="164" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--dz-fg)">Wernicke (ตาเข/เซ) · Wet Beriberi</text>`;
      else if (id === 'b2') overlay = `<circle cx="80" cy="54" r="3" fill="#e11d48"/><circle cx="100" cy="54" r="3" fill="#e11d48"/><text x="90" y="164" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--dz-fg)">2Cs: ปากนกกระจอก + เส้นเลือดกระจกตา</text>`;
      else if (id === 'b3') overlay = `<path d="M74,66 Q90,82 106,66 L110,78 Q90,94 70,78 Z" fill="#ea580c" fill-opacity="0.68"/><text x="90" y="164" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--dz-fg)">Casal Necklace (ผื่นรอบคอ 3Ds)</text>`;
      else if (id === 'b5') overlay = `<circle cx="76" cy="146" r="6" fill="#f97316" fill-opacity="0.6"/><circle cx="104" cy="146" r="6" fill="#f97316" fill-opacity="0.6"/><text x="90" y="164" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--dz-fg)">Burning Feet · ผมร่วง · ลำไส้อักเสบ</text>`;
      else if (id === 'b6') overlay = `<circle cx="90" cy="108" r="14" fill="none" stroke="#3b82f6" stroke-width="2.5" stroke-dasharray="3 2"/><text x="90" y="164" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--dz-fg)">Sideroblastic · ชาปลายมือ (INH) · ชัก</text>`;
      else if (id === 'b7') overlay = `<path d="M74,34 Q90,26 106,34" fill="none" stroke="#f472b6" stroke-width="2.2" stroke-dasharray="3 2"/><text x="90" y="164" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--dz-fg)">ผมร่วง · ผื่นแดง (กินไข่ขาวดิบ Avidin)</text>`;
      else if (id === 'vite') overlay = `<line x1="90" y1="68" x2="90" y2="142" stroke="#f43f5e" stroke-width="3" stroke-dasharray="4 2"/><text x="90" y="164" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--dz-fg)">Hemolytic Anemia + Ataxia (MMA ปกติ)</text>`;
      else if (id === 'calcium') overlay = `<path d="M52,110 L44,102 L48,96" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/><text x="90" y="164" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--dz-fg)">Tetany (Chvostek / Trousseau) · QT ยาว</text>`;
      else if (id === 'selenium') overlay = `<path d="M92,90 C89,82 78,84 80,94 C82,104 91,111 94,114 C99,109 107,101 105,92 C103,83 95,82 92,90 Z" fill="#f97316" fill-opacity="0.72"/><text x="90" y="164" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--dz-fg)">Keshan Disease (หัวใจโต DCM)</text>`;
      else if (id === 'fluoride') overlay = `<rect x="82" y="54" width="16" height="6" rx="2" fill="#ffffff" stroke="#64748b" stroke-width="1.2"/><text x="90" y="164" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--dz-fg)">ฟันผุ (Dental Caries)</text>`;
      else if (id === 'efa') overlay = `<circle cx="64" cy="118" r="7" fill="#c084fc" fill-opacity="0.4"/><circle cx="116" cy="118" r="7" fill="#c084fc" fill-opacity="0.4"/><text x="90" y="164" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--dz-fg)">ผิวแห้งตกสะเก็ด · ผมร่วง (TPN)</text>`;
      else if (id === 'vitc') overlay = `<circle cx="68" cy="116" r="2.2" fill="#dc2626"/><circle cx="74" cy="124" r="2.2" fill="#dc2626"/><circle cx="112" cy="116" r="2.2" fill="#dc2626"/><text x="90" y="164" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--dz-fg)">เหงือกเลือดออก · ขนคุด Corkscrew</text>`;
      else if (id === 'vita') overlay = `<g transform="translate(118, 22)"><circle cx="25" cy="25" r="21" fill="var(--dz-card)" stroke="#f97316" stroke-width="1.6"/><ellipse cx="25" cy="25" rx="14" ry="8" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/><circle cx="25" cy="25" r="4.5" fill="#0f172a"/><polygon points="33,22 38,25 33,28" fill="#cbd5e1"/></g><text x="90" y="164" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--dz-fg)">ตาบอดกลางคืน · ตาแห้ง Bitot spot</text>`;
      else if (id === 'vitk') overlay = `<ellipse cx="70" cy="116" rx="10" ry="7" fill="#7c3aed" fill-opacity="0.45"/><ellipse cx="112" cy="128" rx="9" ry="6" fill="#9333ea" fill-opacity="0.45"/><text x="90" y="164" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--dz-fg)">จ้ำเลือดง่าย · PT/INR ยืด</text>`;
      else if (id === 'zinc') overlay = `<circle cx="90" cy="54" r="5" fill="#f43f5e" fill-opacity="0.5"/><circle cx="58" cy="136" r="5" fill="#f43f5e" fill-opacity="0.5"/><text x="90" y="164" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--dz-fg)">ผื่นรอบปาก/ปลายนิ้ว · แผลหายช้า</text>`;
      else if (id === 'iodine') overlay = `<ellipse cx="90" cy="66" rx="14" ry="8" fill="#facc15" fill-opacity="0.85"/><text x="90" y="164" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--dz-fg)">คอพอก (Goiter) · Cretinism</text>`;
      else if (id === 'copper') overlay = `<path d="M74,36 Q78,30 82,36 Q86,30 90,36 Q94,30 98,36 Q102,30 106,36" fill="none" stroke="#b45309" stroke-width="2.2"/><text x="90" y="164" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--dz-fg)">Menkes ผมหยิกเปราะ + Ataxia</text>`;
      else if (id === 'pem') overlay = `<ellipse cx="90" cy="116" rx="22" ry="18" fill="#a855f7" fill-opacity="0.32"/><text x="90" y="164" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--dz-fg)">Kwashiorkor (บวม) vs Marasmus</text>`;
      else overlay = `<circle cx="90" cy="108" r="14" fill="#22c55e" fill-opacity="0.28"/><text x="90" y="164" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--dz-fg)">Megaloblastic (ไม่มีชา) · NTD</text>`;
    }
    return `<svg viewBox="0 0 180 172" style="width:100%;max-width:195px;margin:0 auto;display:block" aria-hidden="true">${baseIda}${overlay}</svg>`;
  }

  // 3. 13-Nutrient Pilot Dataset (Vitamins + Minerals + PEM, Deficiency + Toxicity)
  const NUTRIENTS = [
    {
      id: 'iron', side: 'right', cat: 'mineral', catLabel: 'แร่ธาตุ · หกเหลี่ยมทอง',
      name: 'Iron (Fe²⁺)', thName: 'ธาตุเหล็ก', poke: 'Braixen', num: '#0654', art: 'braixen', color: '#f59e0b',
      organs: ['blood', 'mouth', 'skin'],
      disease: 'Iron Deficiency Anemia (IDA)',
      activeNote: 'Fe²⁺ (Ferrous) คือรูปออกฤทธิ์และดูดซึมที่ Duodenum ได้ดีที่สุด (Vit C ช่วยเปลี่ยน Fe³⁺ → Fe²⁺)',
      evolutions: [
        { stage: 'ACTIVE', label: 'Fe²⁺ (Ferrous)', poke: 'Braixen', num: '#0654', art: 'braixen', desc: 'รูปออกฤทธิ์! ดูดซึมผ่าน DMT1 ที่ Duodenum และจับ O₂ ใน Heme' },
        { stage: 'DIET',   label: 'Fe³⁺ (Ferric)',  poke: 'Fennekin', num: '#0653', art: 'fennekin', desc: 'รูปในพืช ต้องใช้ Dcytb + Vit C รีดิวซ์เป็น Fe²⁺ ก่อนดูดซึม' },
        { stage: 'STORE',  label: 'Ferritin',       poke: 'Delphox', num: '#0655', art: 'delphox', desc: 'รูปสะสมในร่างกาย — เจาะ Serum Ferritin < 30 ยืนยัน IDA!' }
      ],
      symptoms: ['Microcytic hypochromic anemia (MCV < 80, RDW สูง)', 'Koilonychia (เล็บช้อน), Angular cheilitis, Pica', 'Plummer-Vinson syndrome (IDA + dysphagia + esophageal web)'],
      labs: 'Ferritin ↓ (< 30) · TIBC ↑ · TSAT < 20% · Mentzer > 13',
      toxicity: {
        highYield: true,
        organs: ['liver', 'heart', 'gut', 'skin'],
        disease: 'Hemochromatosis / Acute Iron Poisoning',
        symptoms: [
          'Hemochromatosis (เรื้อรัง — HFE gene / เติมเลือดซ้ำ): Triad "Bronze Diabetes" (ตับแข็ง + เบาหวาน + ผิวสีคล้ำทองแดง)',
          'สะสมที่หัวใจ → Cardiomyopathy · ข้ออักเสบ (Pseudogout) · เสี่ยง HCC และติดเชื้อ Vibrio vulnificus',
          'Acute overdose (เด็กกินยาบำรุงเลือด): อาเจียนเป็นเลือด, HAGMA → ยาต้านพิษ: Deferoxamine!'
        ],
        labs: 'Ferritin ↑↑↑ (> 1,000) · TSAT > 45% · TIBC ↓ · Prussian blue (+)'
      },
      doctorCard: { id: 'heme-ida-thal', code: 'NLE-HEME-001', title: 'Iron Deficiency Anemia vs Thalassemia' },
      exams: [{ source: 'NL1 / Heme', stem: 'หญิง 32 ปี อ่อนเพลีย เล็บแบนเป็นรูปช้อน CBC: Hb 9.2, MCV 68, RDW 18.5%, Mentzer = 16 ค่าแล็บใดยืนยันได้ดีที่สุด?', choices: { A: 'Hb typing', B: 'Serum ferritin', C: 'Serum B12', D: 'Reticulocyte count', E: 'Direct Coombs' }, ans: 'B', why: 'Koilonychia + Microcytic + RDW สูง + Mentzer > 13 = IDA ยืนยันด้วย Serum ferritin < 30 ng/mL' }]
    },
    {
      id: 'vita', side: 'right', cat: 'fat', catLabel: 'ละลายไขมัน · หัวใจแดง',
      name: 'Vitamin A', thName: 'เรตินอล (Retinol)', poke: 'Pyroar', num: '#0668', art: 'pyroar', color: '#ef4444',
      organs: ['eye', 'skin'],
      disease: 'Nyctalopia & Xerophthalmia',
      activeNote: 'Retinal ใช้สร้าง Rhodopsin ใน Rod cells · Retinoic acid (ATRA) ใช้รักษา APL (M3 leukemia)!',
      evolutions: null,
      symptoms: ['Nyctalopia (ตาบอดกลางคืน — อาการแรกสุด!)', 'Xerophthalmia (ตาแห้ง), Bitot spots (คราบฟองสีขาวที่เยื่อบุตา)', 'ผิวแห้งสาก (Follicular hyperkeratosis) + ติดเชื้อง่าย'],
      labs: 'Serum Retinol ↓',
      toxicity: {
        highYield: true,
        organs: ['brain', 'liver', 'skin', 'bone'],
        disease: 'Hypervitaminosis A (Pseudotumor Cerebri & Teratogen)',
        symptoms: [
          'Pseudotumor cerebri (ความดันในกะโหลกสูง: ปวดหัว + Papilledema แต่ CT สมองปกติ!)',
          'Teratogenicity รุนแรง → ห้ามหญิงตั้งครรภ์กิน Isotretinoin (ต้องคุมกำเนิด 2 วิธี!)',
          'ตับโต/ตับแข็ง, ผิวแห้งลอก, ผมร่วง, ปวดข้อ'
        ],
        labs: 'Serum Retinol ↑↑ · LFT สูง · ตรวจการตั้งครรภ์ก่อนจ่าย Isotretinoin เสมอ!'
      },
      doctorCard: null,
      exams: [{ source: 'NL1 / Eye & OB', stem: 'หญิงวัยรุ่นกินยารักษาสิว (Isotretinoin) มาด้วยปวดศีรษะและตามัว ตรวจตาพบ Papilledema แต่ CT brain ปกติ เกิดจากวิตามินใดเกิน?', choices: { A: 'Vitamin A', B: 'Vitamin B1', C: 'Vitamin C', D: 'Vitamin D', E: 'Vitamin K' }, ans: 'A', why: 'Isotretinoin เป็นอนุพันธ์ Vitamin A ที่ทำให้เกิด Pseudotumor cerebri และเป็น Teratogen รุนแรง' }]
    },
    {
      id: 'vitd', side: 'right', cat: 'fat', catLabel: 'ละลายไขมัน · หัวใจแดง',
      name: 'Vitamin D', thName: 'วิตามินดี (Calcitriol)', poke: 'Florges', num: '#0671', art: 'florges', color: '#ef4444',
      organs: ['bone', 'kidney', 'liver'],
      disease: 'Rickets / Osteomalacia',
      activeNote: '1,25-(OH)₂D₃ (Calcitriol) คือรูปออกฤทธิ์ สร้างที่ไตโดย 1α-hydroxylase (เชื่อมกับ Kissnie!)',
      kissnieLink: true,
      evolutions: [
        { stage: 'ACTIVE', label: '1,25-(OH)₂D₃', poke: 'Florges', num: '#0671', art: 'florges', desc: 'รูปออกฤทธิ์ (Calcitriol) สร้างที่ PCT ของไตโดย 1α-hydroxylase' },
        { stage: 'LAB',    label: '25-(OH)D',     poke: 'Floette', num: '#0670', art: 'floette', desc: 'รูปสะสมจากตับ (Calcidiol) — ใช้เจาะเลือดเช็คภาวะขาด (< 20)' },
        { stage: 'SKIN',   label: 'Vit D₃',       poke: 'Flabébé', num: '#0669', art: 'flabebe', desc: 'Cholecalciferol สร้างที่ผิวหนังเมื่อโดนแสงแดด UVB' }
      ],
      symptoms: ['เด็ก (Rickets): ขาโก่ง (Genu varum), ข้อมือหนา, Rachitic rosary', 'ผู้ใหญ่ (Osteomalacia): ปวดกระดูกทั่วตัว, กล้ามเนื้ออ่อนแรง', 'CKD ขาด 1α-hydroxylase ที่ไต → Secondary hyperparathyroidism'],
      labs: '25(OH)D < 20 · Ca²⁺ ↓ · PO₄³⁻ ↓ · ALP ↑ · PTH ↑',
      toxicity: {
        highYield: true,
        organs: ['kidney', 'brain', 'gut', 'bone'],
        disease: 'Hypervitaminosis D (Hypercalcemia)',
        symptoms: [
          'Hypercalcemia ("Stones, Bones, Groans, Psychiatric overtones"): นิ่วไต, ปัสสาวะบ่อย, ท้องผูก, สับสน',
          'พบได้ในคนกินอาหารเสริมเกิน หรือ Granulomatous disease (Sarcoidosis / TB — Macrophage สร้าง 1α-hydroxylase เอง!)'
        ],
        labs: 'Serum Ca²⁺ ↑↑ · 25(OH)D หรือ 1,25(OH)₂D₃ ↑ · PTH ↓↓ (ถูกกด!)'
      },
      doctorCard: { id: 'msk-rickets', code: 'NLE-MSK-014', title: 'Osteomalacia / Rickets & Paget Disease' },
      exams: [{ source: 'b10-exams (NL1 จริง)', stem: 'เด็ก 2 ขวบ กินนมแม่เป็นหลัก อยู่แต่ในบ้าน มีขาโก่ง ข้อมือหนา การรักษาที่ตรงสาเหตุที่สุดคือข้อใด?', choices: { A: 'เสริม Iodine', B: 'ให้ Calcium อย่างเดียว', C: 'เสริม Vitamin D', D: 'ให้ Phosphate', E: 'ฉีด PTH' }, ans: 'C', why: 'Nutritional Rickets จากการขาดวิตามินดี ต้องเสริม Vitamin D' }]
    },
    {
      id: 'vitk', side: 'left', cat: 'fat', catLabel: 'ละลายไขมัน · หัวใจแดง',
      name: 'Vitamin K', thName: 'วิตามินเค', poke: 'Pancham', num: '#0674', art: 'pancham', color: '#ef4444',
      organs: ['liver', 'blood'],
      disease: 'Coagulopathy / HDN',
      activeNote: 'γ-carboxylation ของ Factors II, VII, IX, X และ Protein C, S ที่ตับ',
      evolutions: null,
      symptoms: ['เลือดออกง่าย จ้ำเลือด, Hemorrhagic Disease of Newborn (HDN)', 'พบบ่อยในทารกแรกเกิด, ยาปฏิชีวนะนาน, Fat malabsorption'],
      labs: 'PT / INR ↑ (นำมาก่อน) · aPTT ↑ · Bleeding time ปกติ!',
      toxicity: {
        highYield: true,
        organs: ['blood', 'liver', 'brain'],
        disease: 'Hemolytic Anemia & Kernicterus (ในทารก)',
        symptoms: ['ให้ Vitamin K สังเคราะห์ขนาดสูงในทารก → Hemolysis, ตัวเหลือง, Kernicterus', 'ต้านฤทธิ์ยา Warfarin (ทำให้ INR ตก)'],
        labs: 'Indirect Bilirubin ↑ · Reticulocyte ↑ · INR ↓'
      },
      doctorCard: null,
      exams: [{ source: 'NL1 / Heme', stem: 'ทารกคลอดที่บ้านอายุ 5 วัน เลือดออกที่สายสะดือและจ้ำเลือดตามตัว ผลแล็บใดผิดปกติชัดเจน?', choices: { A: 'Platelet ต่ำมาก', B: 'Bleeding time ยาว', C: 'PT/INR ยาวขึ้น (และ aPTT ยาว)', D: 'vWF ต่ำ', E: 'Fibrinogen ต่ำ' }, ans: 'C', why: 'HDN จากการขาด Vitamin K ทำให้ PT/INR และ aPTT ยาว โดย Platelet และ Bleeding time ปกติ' }]
    },
    {
      id: 'copper', side: 'right', cat: 'mineral', catLabel: 'แร่ธาตุ · หกเหลี่ยมทอง',
      name: 'Copper (Cu²⁺)', thName: 'ทองแดง', poke: 'Gogoat', num: '#0673', art: 'gogoat', color: '#f59e0b',
      organs: ['skin', 'blood', 'nerve'],
      disease: 'Menkes Disease / Acquired Cu Deficiency',
      activeNote: 'Cofactor ของ Lysyl oxidase — กิน Zinc เกินขนาดจะแย่งดูดซึมจนขาด Copper ได้!',
      evolutions: null,
      symptoms: ['Menkes (X-linked ATP7A): ผมหยิกเปราะสีซีดเหมือนลวด (Kinky hair), ชัก', 'ผู้ใหญ่ขาด Copper: ซีด + Neutropenia + Ataxia คล้าย B12 แต่ B12 ปกติ!'],
      labs: 'Serum Copper ↓ · Ceruloplasmin ↓',
      toxicity: {
        highYield: true,
        organs: ['liver', 'eye', 'brain'],
        disease: 'Wilson Disease (ATP7B Mutation)',
        symptoms: [
          'ขับ Copper ออกทางน้ำดีไม่ได้ → สะสมที่ตับ (ตับแข็ง), สมอง (Parkinsonism, Asterixis)',
          'Kayser-Fleischer ring (วงแหวนสีน้ำตาลทองรอบกระจกตา!) · Coombs-negative hemolytic anemia',
          'รักษาด้วย Penicillamine / Trientine หรือ Oral Zinc'
        ],
        labs: 'Ceruloplasmin ↓↓ · 24-hr Urinary Copper ↑↑'
      },
      doctorCard: null,
      exams: [{ source: 'NL1 / GI & Neuro', stem: 'ชาย 22 ปี มีตับแข็ง ตัวสั่นแบบ Parkinsonism และตรวจตาพบ Kayser-Fleischer ring เกิดจากการคั่งของแร่ธาตุใด?', choices: { A: 'Iron', B: 'Copper', C: 'Zinc', D: 'Lead', E: 'Calcium' }, ans: 'B', why: 'Wilson disease (AR, ATP7B) เกิดจากการคั่งของ Copper ในตับ สมอง และกระจกตา' }]
    },
    {
      id: 'zinc', side: 'right', cat: 'mineral', catLabel: 'แร่ธาตุ · หกเหลี่ยมทอง',
      name: 'Zinc (Zn²⁺)', thName: 'สังกะสี', poke: 'Bunnelby', num: '#0659', art: 'bunnelby', color: '#f59e0b',
      organs: ['skin', 'mouth', 'gut'],
      disease: 'Acrodermatitis Enteropathica',
      activeNote: 'Cofactor ของ Zinc-finger & Collagenase — จำเป็นต่อการซ่อมแผลและภูมิคุ้มกัน',
      evolutions: null,
      symptoms: ['ผื่นแดงลอกรอบปาก รอบก้น และปลายมือเท้า', 'แผลหายช้า, ผมร่วง, ไม่รู้รส (Dysgeusia), ท้องเสียเรื้อรัง'],
      labs: 'Serum Zinc ↓ · ALP ↓',
      toxicity: {
        highYield: true,
        organs: ['blood', 'nerve', 'gut'],
        disease: 'Secondary Copper Deficiency (แย่งดูดซึม!)',
        symptoms: ['กิน Zinc เกินขนาด → กระตุ้น Metallothionein ดักจับ Copper ทิ้ง → ขาด Copper (ซีด + Neutropenia + Ataxia)', 'คลื่นไส้ อาเจียน ปวดท้อง และลด HDL'],
        labs: 'Serum Copper ↓ · Ceruloplasmin ↓'
      },
      doctorCard: null,
      exams: [{ source: 'NL1 / Peds', stem: 'ทารกหย่านมแม่มีผื่นแดงเปียกรอบปาก รอบก้น ปลายนิ้ว ร่วมกับท้องเสียและผมร่วง ขาดสารอาหารใด?', choices: { A: 'Iron', B: 'Zinc', C: 'Copper', D: 'Vitamin K', E: 'Selenium' }, ans: 'B', why: 'Triad ของ Acrodermatitis enteropathica จากการขาด Zinc' }]
    },
    {
      id: 'iodine', side: 'right', cat: 'mineral', catLabel: 'แร่ธาตุ · หกเหลี่ยมทอง',
      name: 'Iodine (I⁻)', thName: 'ไอโอดีน', poke: 'Spewpa', num: '#0665', art: 'spewpa', color: '#f59e0b',
      organs: ['thyroid', 'brain'],
      disease: 'Endemic Goiter & Cretinism',
      activeNote: 'จำเป็นต่อการสร้าง T₃/T₄ — ขาดตอนตั้งครรภ์ทำลูกปัญญาอ่อน!',
      evolutions: null,
      symptoms: ['คอพอก (Endemic goiter)', 'Cretinism: ปัญญาอ่อน, ตัวเตี้ย, ลิ้นจุกปาก, สะดือจุ่น'],
      labs: 'TSH ↑↑ · Free T₄ ↓',
      toxicity: {
        highYield: true,
        organs: ['thyroid'],
        disease: 'Wolff-Chaikoff Effect & Jod-Basedow Phenomenon',
        symptoms: ['Wolff-Chaikoff: ได้ Iodine เยอะเฉียบพลัน → กดการสร้าง T₃/T₄ ชั่วคราว', 'Jod-Basedow: คนมีคอพอกเดิมได้ Iodine เยอะ (เช่น CT contrast) → ไทรอยด์เป็นพิษ!'],
        labs: 'TSH ↓ / Free T₄ ↑ (Jod-Basedow) หรือ TSH ↑ (Wolff-Chaikoff)'
      },
      doctorCard: null,
      exams: [{ source: 'NL1 / Endo', stem: 'ทารกแรกเกิดตัวเหลืองนาน ลิ้นใหญ่จุกปาก สะดือจุ่น และพัฒนาการช้า เกิดจากการขาดแร่ธาตุใดของมารดา?', choices: { A: 'Iron', B: 'Zinc', C: 'Iodine', D: 'Fluoride', E: 'Calcium' }, ans: 'C', why: 'Cretinism จากการขาด Iodine' }]
    },
    {
      id: 'pem', side: 'right', cat: 'macro', catLabel: 'สารอาหารหลัก · เพชรม่วง',
      name: 'Protein / Energy', thName: 'โปรตีน-พลังงาน (PEM)', poke: 'Chesnaught', num: '#0652', art: 'chesnaught', color: '#a855f7',
      organs: ['liver', 'skin', 'gut'],
      disease: 'Kwashiorkor vs Marasmus',
      activeNote: 'Kwashiorkor = ขาดโปรตีนเด่น (บวม + พุงป่อง) · Marasmus = ขาดพลังงานรวม (ผอม ไม่บวม)',
      evolutions: null,
      symptoms: ['Kwashiorkor (MEAL): Malnutrition, Edema, Anemia, Fatty Liver + Flaky paint', 'Marasmus: Muscle wasting, ผอมแห้ง, ไม่บวม'],
      labs: 'Kwashiorkor: Albumin ↓↓',
      toxicity: {
        highYield: false,
        organs: ['kidney', 'liver'],
        disease: 'Refeeding Syndrome (เร่งให้อาหารเร็วเกิน!)',
        symptoms: ['รีบให้อาหารพลังงานสูงในคนไข้ขาดสารอาหารรุนแรง → อินซูลินพุ่ง ดึง PO₄³⁻, K⁺, Mg²⁺ เข้าเซลล์ทันที!', 'เกิด Severe Hypophosphatemia (หัวใจล้มเหลว, ชัก, หายใจล้มเหลว)'],
        labs: 'Serum PO₄³⁻ ↓↓↓ (Hallmark!) · K⁺ ↓ · Mg²⁺ ↓'
      },
      doctorCard: null,
      exams: [{ source: 'NL1 / Peds', stem: 'เด็ก 3 ขวบกินแต่ข้าวต้ม มีท้องป่อง ตับโต ขาบวมกดบุ๋ม ผิวลอกเป็นแผ่น และผมสีซีด วินิจฉัยใด?', choices: { A: 'Marasmus', B: 'Kwashiorkor', C: 'Scurvy', D: 'Rickets', E: 'Pellagra' }, ans: 'B', why: 'ขาดโปรตีนเด่น + บวม + Fatty liver = Kwashiorkor' }]
    },
    {
      id: 'b3', side: 'left', cat: 'water', catLabel: 'ละลายน้ำ · ดาวฟ้า',
      name: 'Vitamin B3', thName: 'ไนอะซิน (NAD⁺)', poke: 'Litleo', num: '#0667', art: 'litleo', color: '#38bdf8',
      organs: ['skin', 'gut', 'brain'],
      disease: 'Pellagra (3Ds)',
      activeNote: 'สร้างจาก Tryptophan (ต้องใช้ B6)',
      evolutions: null,
      symptoms: ['3Ds: Dermatitis (Casal necklace), Diarrhea, Dementia'],
      labs: 'Clinical diagnosis',
      toxicity: {
        highYield: true,
        organs: ['skin', 'liver', 'bone'],
        disease: 'Niacin Toxicity (Flushing · Gout · Hyperglycemia)',
        symptoms: ['Facial flushing & คันร้อน (Prostaglandin → กิน Aspirin ดักก่อนช่วยได้!)', 'Hyperuricemia / กระตุ้น Gout · Hyperglycemia · ตับอักเสบ'],
        labs: 'Uric acid ↑ · Fasting glucose ↑ · LFT ↑'
      },
      doctorCard: null,
      exams: [{ source: 'NL1 / Biochem', stem: 'ผื่นสีน้ำตาลแดงรอบคอเมื่อโดนแดด (Casal necklace) ร่วมกับท้องเสียและสับสน สารตั้งต้นกรดอะมิโนใดใช้สร้างวิตามินนี้?', choices: { A: 'Tyrosine', B: 'Tryptophan', C: 'Glycine', D: 'Lysine', E: 'Methionine' }, ans: 'B', why: 'Pellagra ขาด B3 ซึ่งสร้างจาก Tryptophan' }]
    },
    {
      id: 'vitc', side: 'left', cat: 'water', catLabel: 'ละลายน้ำ · ดาวฟ้า',
      name: 'Vitamin C', thName: 'แอสคอร์บิก', poke: 'Chespin', num: '#0650', art: 'chespin', color: '#38bdf8',
      organs: ['mouth', 'skin'],
      disease: 'Scurvy (ลักปิดลักเปิด)',
      activeNote: 'Hydroxylation ของ Proline & Lysine + ช่วยรีดิวซ์ Fe³⁺ → Fe²⁺',
      evolutions: null,
      symptoms: ['เหงือกบวม เลือดออกตามไรฟัน', 'Perifollicular hemorrhage + Corkscrew hair', 'แผลหายช้า'],
      labs: 'PT/PTT ปกติ!',
      toxicity: {
        highYield: true,
        organs: ['kidney', 'gut'],
        disease: 'Calcium Oxalate Kidney Stones & Iron Overload',
        symptoms: ['กินขนาดสูงมาก (> 2 g/วัน) → นิ่วไตชนิด Calcium oxalate!', 'คลื่นไส้ ท้องเสีย · เพิ่มการดูดซึมเหล็ก (อันตรายใน Hemochromatosis)'],
        labs: 'Urinary oxalate ↑ · Calcium oxalate crystals'
      },
      doctorCard: null,
      exams: [{ source: 'NL1 / Biochem', stem: 'เลือดออกตามไรฟันและขนม้วนเป็นเกลียว (corkscrew hair) ขั้นตอนใดของคอลลาเจนที่บกพร่อง?', choices: { A: 'Cross-linking', B: 'Hydroxylation ของ Proline และ Lysine', C: 'Glycosylation', D: 'ตัด Propeptide', E: 'Disulfide bond' }, ans: 'B', why: 'Scurvy ขาด Vit C ซึ่งเป็น cofactor ของ prolyl/lysyl hydroxylase' }]
    },
    {
      id: 'b12', side: 'left', cat: 'water', catLabel: 'ละลายน้ำ · ดาวฟ้า',
      name: 'Vitamin B12', thName: 'โคบาลามิน', poke: 'Vivillon', num: '#0666', art: 'vivillon', color: '#38bdf8',
      organs: ['blood', 'nerve', 'mouth'],
      disease: 'Megaloblastic Anemia + SCD',
      activeNote: 'Cofactor ของ Methylmalonyl-CoA mutase — ขาดแล้ว MMA ↑ ทำลาย Myelin!',
      evolutions: null,
      symptoms: ['Megaloblastic anemia (MCV > 100 + Hypersegmented PMN)', 'SCD: ชาถุงมือถุงเท้า, เสีย Vibration/Proprioception + อ่อนแรง', 'Beefy red glossitis'],
      labs: 'B12 < 200 · MMA ↑↑ (จำเพาะ!) · Homocysteine ↑',
      toxicity: {
        highYield: false,
        organs: ['kidney'],
        disease: 'แทบไม่เกิดพิษ (ละลายน้ำ ขับออกทางปัสสาวะ)',
        symptoms: ['วิตามิน B12 ละลายน้ำและปลอดภัยสูง ส่วนเกินขับออกทางไต'],
        labs: 'ไม่มีเกณฑ์พิษทางคลินิกชัดเจน'
      },
      doctorCard: { id: 'heme-megaloblastic', code: 'NLE-HEME-002', title: 'Megaloblastic Anemia (Vit B12 / Folate)' },
      exams: [{ source: 'b3-exams (NL1 จริง)', stem: 'ผู้ป่วยมี polyneuropathy ร่วมกับ megaloblastic anemia สารใดที่สูงขึ้นอย่างจำเพาะ?', choices: { A: 'Homocysteine', B: 'Methylmalonic acid (MMA)', C: 'Pyruvate', D: 'Lactate', E: 'Phenylalanine' }, ans: 'B', why: 'MMA สูงจำเพาะกับขาด B12' }]
    },
    {
      id: 'b9', side: 'left', cat: 'water', catLabel: 'ละลายน้ำ · ดาวฟ้า',
      name: 'Folate (B9)', thName: 'โฟเลต (THF)', poke: 'Skiddo', num: '#0672', art: 'skiddo', color: '#38bdf8',
      organs: ['blood', 'mouth'],
      disease: 'Megaloblastic & NTD',
      activeNote: 'สร้าง DNA (Thymidylate) — ไม่มีอาการทางประสาท!',
      evolutions: null,
      symptoms: ['Megaloblastic anemia เหมือน B12 แต่ ไม่มีอาการชา/SCD', 'หญิงตั้งครรภ์ขาด → Neural Tube Defects'],
      labs: 'Folate ↓ · Homocysteine ↑ · MMA ปกติ!',
      toxicity: {
        highYield: false,
        organs: ['nerve'],
        disease: 'Masking B12 Deficiency! (ข้อควรระวังสอบ)',
        symptoms: ['ถ้าให้ Folate เดี่ยวในคนไข้ที่ขาด B12 จะทำให้ค่าเลือดดีขึ้นหลอกๆ แต่ อาการทางประสาท (SCD) จะแย่ลงถาวร!'],
        labs: 'ต้องเช็ค B12 ก่อนให้ Folate เสมอ!'
      },
      doctorCard: { id: 'heme-megaloblastic', code: 'NLE-HEME-002', title: 'Megaloblastic Anemia (Vit B12 / Folate)' },
      exams: [{ source: 'b3-exams (NL1 จริง)', stem: 'การให้ Folate เสริมในหญิงตั้งครรภ์ช่วยป้องกันความผิดปกติใด?', choices: { A: 'Neural tube defect', B: 'Cleft lip', C: 'Congenital heart disease', D: 'Down syndrome', E: 'Hirschsprung' }, ans: 'A', why: 'Folate จำเป็นช่วง neural tube ปิด (สัปดาห์ 3–4)' }]
    },
    {
      id: 'b1', side: 'left', cat: 'water', catLabel: 'ละลายน้ำ · ดาวฟ้า',
      name: 'Vitamin B1', thName: 'ไทอามีน (TPP)', poke: 'Froakie', num: '#0656', art: 'froakie', color: '#38bdf8',
      organs: ['brain', 'eye', 'heart', 'nerve'],
      disease: 'Wernicke-Korsakoff & Beriberi',
      activeNote: 'ให้ Thiamine ก่อน Glucose เสมอในคนไข้ติดเหล้า!',
      evolutions: null,
      symptoms: ['Wernicke (Confusion + Ophthalmoplegia + Ataxia)', 'Wet Beriberi (High-output HF) · Dry Beriberi (Neuropathy)'],
      labs: 'RBC Transketolase ↓',
      toxicity: {
        highYield: false,
        organs: ['kidney'],
        disease: 'แทบไม่เกิดพิษ (ละลายน้ำ ขับออกทางปัสสาวะ)',
        symptoms: ['ปลอดภัยสูงมาก จึงสามารถให้ IV Thiamine ดักก่อนให้ Dextrose ในคนไข้ติดเหล้าได้ทันที'],
        labs: 'ไม่มีภาวะพิษเด่นทางคลินิก'
      },
      doctorCard: null,
      exams: [{ source: 'b3-exams (NL1 จริง)', stem: 'ผู้ป่วยดื่มสุราเรื้อรัง มี ophthalmoplegia และความจำเสื่อม วินิจฉัย Wernicke ตำแหน่งใดได้รับผลกระทบเด่น?', choices: { A: 'Dorsomedial nucleus of thalamus & Mammillary body', B: 'Centromedial nucleus', C: 'Preoptic nucleus', D: 'Suprachiasmatic nucleus', E: 'Substantia nigra' }, ans: 'A', why: 'ขาด B1 เกิดรอยโรคเด่นที่ Mammillary body และ Dorsomedial nucleus ของ thalamus' }]
    },
    {
      id: 'b2', side: 'left', cat: 'water', catLabel: 'ละลายน้ำ · ดาวฟ้า',
      name: 'Vitamin B2', thName: 'ไรโบฟลาวิน (FAD/FMN)', poke: 'Fletchling', num: '#0661', art: 'fletchling', color: '#38bdf8',
      organs: ['mouth', 'eye', 'skin'],
      disease: 'Ariboflavinosis (2Cs: Cheilosis & Corneal Vascularization)',
      activeNote: 'Cofactor ของปฏิกิริยา Oxidation-Reduction (FAD, FMN — Succinate DH, Glutathione reductase)',
      evolutions: null,
      symptoms: [
        '2Cs: Cheilosis / Angular stomatitis (ปากนกกระจอก มุมปากแตก) + Corneal vascularization (เส้นเลือดงอกเข้ากระจกตา ตาแพ้แสง)',
        'ลิ้นอักเสบสีม่วงแดง (Magenta glossitis) · Seborrheic dermatitis รอบจมูก/ถุงอัณฑะ'
      ],
      labs: 'RBC Glutathione reductase activity ↓ (EGRAC ↑)',
      toxicity: {
        highYield: false,
        organs: ['kidney'],
        disease: 'ไม่เป็นพิษ (ปัสสาวะสีเหลืองนีออนสดใส!)',
        symptoms: ['ส่วนเกินขับออกทางปัสสาวะ ทำให้ปัสสาวะเป็นสีเหลืองสะท้อนแสง (Flavin) ซึ่งเป็นปกติและไม่อันตราย'],
        labs: 'ไม่มีภาวะพิษทางคลินิก'
      },
      doctorCard: null,
      exams: [{ source: 'NL1 / Biochem', stem: 'ผู้ป่วยมีมุมปากแตกอักเสบ (cheilosis) ลิ้นสีม่วงแดง และตรวจตาพบเส้นเลือดฝอยงอกเข้ากระจกตา (corneal vascularization) ขาดวิตามินใด?', choices: { A: 'Vitamin B1', B: 'Vitamin B2 (Riboflavin)', C: 'Vitamin B5', D: 'Vitamin B7', E: 'Vitamin E' }, ans: 'B', why: '2Cs (Cheilosis + Corneal vascularization) + Magenta tongue เป็นลักษณะจำเพาะของการขาด Vitamin B2 (Riboflavin)' }]
    },
    {
      id: 'b5', side: 'left', cat: 'water', catLabel: 'ละลายน้ำ · ดาวฟ้า',
      name: 'Vitamin B5', thName: 'กรดแพนโทเทนิก (CoA)', poke: 'Furfrou', num: '#0676', art: 'furfrou', color: '#38bdf8',
      organs: ['nerve', 'skin', 'gut', 'kidney'],
      disease: 'Burning Feet Syndrome & Adrenal Insufficiency',
      activeNote: 'องค์ประกอบหลักของ Coenzyme A (CoA) และ Fatty acid synthase (พบในอาหารแทบทุกชนิดจึงขาดยาก)',
      evolutions: null,
      symptoms: [
        'Burning feet syndrome (แสบร้อนฝ่าเท้า ปลายประสาทเสื่อม)',
        'Dermatitis, Enteritis (ปวดท้อง คลื่นไส้), Alopecia (ผมร่วง), Adrenal insufficiency'
      ],
      labs: 'Whole blood / Urinary pantothenate ↓',
      toxicity: {
        highYield: false,
        organs: ['gut'],
        disease: 'แทบไม่เกิดพิษ (ขนาดสูงมากอาจท้องเสียเล็กน้อย)',
        symptoms: ['ละลายน้ำและปลอดภัยสูง ขนาด > 10 g/วัน อาจทำให้ถ่ายเหลวเล็กน้อย'],
        labs: 'ไม่มีภาวะพิษเด่นทางคลินิก'
      },
      doctorCard: null,
      exams: [{ source: 'NL1 / Biochem', stem: 'วิตามินใดเป็นองค์ประกอบสำคัญของ Coenzyme A (CoA) และ Fatty acid synthase เมื่อขาดทำให้เกิดอาการแสบร้อนฝ่าเท้า (burning feet)?', choices: { A: 'Thiamine (B1)', B: 'Riboflavin (B2)', C: 'Pantothenic acid (B5)', D: 'Biotin (B7)', E: 'Folate (B9)' }, ans: 'C', why: 'Vitamin B5 (Pantothenic acid) เป็นส่วนประกอบหลักของ CoA และ Fatty acid synthase ขาดแล้วเกิด Burning feet, Dermatitis, Enteritis, Alopecia' }]
    },
    {
      id: 'b6', side: 'left', cat: 'water', catLabel: 'ละลายน้ำ · ดาวฟ้า',
      name: 'Vitamin B6 (PLP)', thName: 'ไพริดอกซีน (Pyridoxine)', poke: 'Meowstic', num: '#0678', art: 'meowstic', color: '#38bdf8',
      organs: ['nerve', 'blood', 'brain', 'mouth'],
      disease: 'Sideroblastic Anemia · Neuropathy · Convulsions',
      activeNote: 'Active Form คือ PLP — Cofactor ของ ALA synthase (สร้าง Heme), Transamination (AST/ALT), สังเคราะห์ GABA/Serotonin/Dopamine และเปลี่ยน Tryptophan → Niacin!',
      evolutions: [
        { stage: 'ACTIVE', label: 'PLP (Pyridoxal-P)', poke: 'Meowstic', num: '#0678', art: 'meowstic', desc: 'รูปออกฤทธิ์! จำเป็นต่อ ALA synthase (สร้าง Heme), สร้าง GABA และ Transamination (AST/ALT)' },
        { stage: 'DIET',   label: 'Pyridoxine (B6)',   poke: 'Espurr',   num: '#0677', art: 'espurr',   desc: 'รูปที่กินจากอาหาร/ยาเม็ด (ให้คู่กับ Isoniazid ป้องกันปลายประสาทอักเสบ!)' }
      ],
      symptoms: [
        'Drug-induced เด่นสุด: Isoniazid (INH) และ Oral Contraceptives (OCP) → ชาปลายมือปลายเท้า (Peripheral neuropathy)',
        'Sideroblastic anemia (Microcytic anemia + Ringed sideroblasts ในไขกระดูก + Ferritin สูง!)',
        'ทารกขาด B6 → ชักดื้อยากันชัก (ขาด GABA) · Hyperirritability · Glossitis / Cheilosis'
      ],
      labs: 'MCV < 80 · Ferritin ↑ · Bone marrow: Ringed sideroblasts (Prussian blue)',
      toxicity: {
        highYield: true,
        organs: ['nerve', 'skin'],
        disease: 'Severe Sensory Neuropathy & Ataxia (วิตามินละลายน้ำที่เกิดพิษได้!)',
        symptoms: [
          'กิน B6 ขนาดสูงเรื้อรัง (> 500 mg/วัน) → ทำลาย Dorsal root ganglia เกิด ชาปลายมือเท้า เดินเซ (Sensory ataxia) เสีย Proprioception!',
          'ผื่นไวแสง (Photosensitive dermatoses)'
        ],
        labs: 'Plasma PLP ↑↑ (อาการชาจะคล้ายตอนขาด B6 ต้องซักประวัติอาหารเสริม!)'
      },
      doctorCard: null,
      exams: [{ source: 'NL1 / Pharm & Heme', stem: 'ผู้ป่วยวัณโรคกินยา Isoniazid (INH) มา 2 เดือน มีอาการชาปลายมือปลายเท้าและซีด (MCV 72, Ferritin สูง, พบ Ringed sideroblasts) ต้องให้วิตามินใดเสริม?', choices: { A: 'Vitamin B1', B: 'Vitamin B2', C: 'Vitamin B6 (Pyridoxine)', D: 'Vitamin B12', E: 'Folate' }, ans: 'C', why: 'INH จับกับ Vitamin B6 (PLP) ทำให้ขาด B6 ส่งผลให้เกิด Peripheral neuropathy และ Sideroblastic anemia (เพราะ ALA synthase ต้องใช้ PLP)' }]
    },
    {
      id: 'b7', side: 'left', cat: 'water', catLabel: 'ละลายน้ำ · ดาวฟ้า',
      name: 'Vitamin B7 (Biotin)', thName: 'ไบโอติน (Biotin)', poke: 'Spritzee', num: '#0682', art: 'spritzee', color: '#38bdf8',
      organs: ['skin', 'gut', 'brain'],
      disease: 'Dermatitis · Alopecia · Enteritis (Avidin!)',
      activeNote: 'Cofactor ของ Carboxylases ทุกตัว (จำ ABC = ATP, Biotin, CO₂: Pyruvate / Acetyl-CoA / Propionyl-CoA carboxylase)',
      evolutions: null,
      symptoms: [
        'Classic NLE Clue: กินไข่ขาวดิบปริมาณมาก (Raw egg whites มีโปรตีน Avidin จับ Biotin แน่น!) หรือกินยาปฏิชีวนะนาน',
        'ผมร่วง (Alopecia), ผื่นแดงลอกรอบตา/จมูก/ปาก (Dermatitis), ลำไส้อักเสบ (Enteritis), กล้ามเนื้ออ่อนแรง'
      ],
      labs: 'Urinary 3-hydroxyisovaleric acid ↑ · Lactic acidosis · (ระวัง: กิน Biotin สูงรบกวนผลตรวจ TFT/Troponin ได้!)',
      toxicity: {
        highYield: true,
        organs: ['thyroid', 'heart'],
        disease: 'Lab Assay Interference! (หลอกผลแล็บไทรอยด์ & Troponin)',
        symptoms: [
          'ตัว Biotin ไม่เป็นพิษต่ออวัยวะ แต่ กินอาหารเสริม Biotin ขนาดสูงจะไปกวน Biotin-streptavidin assay!',
          'ทำให้ผล TFT หลอกว่า ไทรอยด์เป็นพิษ (TSH ต่ำหลอก, FT4 สูงหลอก) และ Troponin ต่ำหลอกในคนไข้ MI!'
        ],
        labs: 'ควรหยุด Biotin 48–72 ชม. ก่อนเจาะ TFT / Troponin'
      },
      doctorCard: null,
      exams: [{ source: 'NL1 / Biochem', stem: 'นักเพาะกายชอบกินไข่ขาวดิบวันละ 10 ฟอง ต่อมามีผมร่วง ผื่นแดงรอบปากและตา อ่อนเพลีย เอนไซม์กลุ่มใดที่ทำงานบกพร่อง?', choices: { A: 'Transaminases', B: 'Carboxylases (Biotin-dependent)', C: 'Hydroxylases', D: 'Dehydrogenases', E: 'Decarboxylases' }, ans: 'B', why: 'ไข่ขาวดิบมี Avidin ซึ่งจับกับ Biotin (B7) ไม่ให้ดูดซึม ทำให้เอนไซม์กลุ่ม Carboxylase (Pyruvate/Acetyl-CoA/Propionyl-CoA carboxylase) ทำงานไม่ได้' }]
    },
    {
      id: 'vite', side: 'left', cat: 'fat', catLabel: 'ละลายไขมัน · หัวใจแดง',
      name: 'Vitamin E', thName: 'โทโคฟีรอล (Tocopherol)', poke: 'Swirlix', num: '#0684', art: 'swirlix', color: '#ef4444',
      organs: ['blood', 'nerve', 'eye'],
      disease: 'Hemolytic Anemia + Spinocerebellar Ataxia',
      activeNote: 'Antioxidant ป้องกัน Free radical lipid peroxidation ของเยื่อหุ้ม RBC และ Myelin (พบขาดใน Abetalipoproteinemia / Cystic fibrosis)',
      evolutions: null,
      symptoms: [
        'Hemolytic anemia (RBC เปราะแตกง่าย พบ Acanthocytes ใน Abetalipoproteinemia)',
        'Posterior column & Spinocerebellar demyelination: เดินเซ (Ataxia), เสีย Proprioception/Vibration, Areflexia — คล้าย B12 แต่ ไม่มี Megaloblastic anemia & MMA ปกติ!'
      ],
      labs: 'Serum α-tocopherol ↓ · Reticulocyte ↑ · MCV ปกติ · MMA ปกติ!',
      toxicity: {
        highYield: true,
        organs: ['blood', 'liver', 'gut'],
        disease: 'Bleeding Risk (เสริมฤทธิ์ Warfarin!) & NEC ในทารก',
        symptoms: [
          'Vit E ขนาดสูงไปขัดขวางการเมตาบอไลซ์ Vitamin K → เสริมฤทธิ์ Warfarin ทำให้เลือดออกง่าย (PT/INR ยืด)',
          'ในทารกคลอดก่อนกำหนดเพิ่มความเสี่ยง Necrotizing enterocolitis (NEC)'
        ],
        labs: 'PT / INR ↑ (โดยเฉพาะเมื่อกินคู่ Warfarin)'
      },
      doctorCard: null,
      exams: [{ source: 'NL1 / Heme & Neuro', stem: 'เด็กเป็น Cystic fibrosis มีอาการเดินเซ เสียความรู้สึกตำแหน่งข้อ (proprioception) และซีดจากเม็ดเลือดแดงแตก (hemolytic anemia) แต่ MCV และ MMA ปกติ ขาดวิตามินใด?', choices: { A: 'Vitamin B12', B: 'Vitamin E', C: 'Vitamin B1', D: 'Vitamin K', E: 'Folate' }, ans: 'B', why: 'อาการทางไขสันหลังคล้าย B12 แต่มี Hemolytic anemia และไม่มี Megaloblastic/MMA ปกติ ในคนไข้ Fat malabsorption = ขาด Vitamin E!' }]
    },
    {
      id: 'calcium', side: 'right', cat: 'mineral', catLabel: 'แร่ธาตุ · หกเหลี่ยมทอง',
      name: 'Calcium (Ca²⁺)', thName: 'แคลเซียม', poke: 'Amaura', num: '#0698', art: 'amaura', color: '#f59e0b',
      organs: ['bone', 'nerve', 'heart'],
      disease: 'Tetany (Hypocalcemia) & Osteoporosis',
      activeNote: 'คุมโดย PTH + Calcitriol (Active Vit D) + Calcitonin — อย่าลืมแก้ค่า Ca ตาม Albumin (Corrected Ca) หรือเจาะ Ionized Ca²⁺!',
      kissnieLink: true,
      evolutions: null,
      symptoms: [
        'Hypocalcemia → Neuromuscular excitability: ชาปาก/นิ้ว, มือจีบเกร็ง (Carpopedal spasm), Chvostek sign (+), Trousseau sign (+), ชัก',
        'EKG: Prolonged QT interval (เสี่ยง Torsades de pointes!) · ขาดเรื้อรัง → กระดูกพรุน (Osteoporosis)'
      ],
      labs: 'Ionized Ca²⁺ ↓ · Corrected Ca < 8.5 mg/dL · EKG: QT ยาว · เช็ค Mg²⁺ ด้วยเสมอ!',
      toxicity: {
        highYield: true,
        organs: ['kidney', 'brain', 'heart', 'gut'],
        disease: 'Hypercalcemia (Stones, Bones, Groans, Psychiatric Overtones)',
        symptoms: [
          'นิ่วไต (Nephrolithiasis), ปัสสาวะบ่อย (Nephrogenic DI), ปวดกระดูก, ท้องผูก/ตับอ่อนอักเสบ, ซึมสับสน',
          'EKG: Shortened QT interval! · สาเหตุ 90%: Primary hyperparathyroidism & Malignancy'
        ],
        labs: 'Corrected Ca > 10.5 · เจาะ PTH แยก (PTH ↑ = HyperPTH · PTH ↓ = Malignancy / Vit D tox)'
      },
      doctorCard: null,
      exams: [{ source: 'NL1 / Endo & Cardio', stem: 'ผู้ป่วยหลังผ่าตัดไทรอยด์มีอาการชาบริเวณรอบปาก มือจีบเกร็งเมื่อบีบ cuff วัดความดัน (Trousseau sign +) คลื่นไฟฟ้าหัวใจจะพบความผิดปกติใด?', choices: { A: 'Shortened QT interval', B: 'Prolonged QT interval', C: 'Peaked T wave', D: 'Delta wave', E: 'Sawtooth flutter wave' }, ans: 'B', why: 'Post-thyroidectomy hypoparathyroidism ทำให้เกิด Hypocalcemia ซึ่งมี Chvostek/Trousseau (+) และ EKG พบ Prolonged QT interval' }]
    },
    {
      id: 'selenium', side: 'right', cat: 'mineral', catLabel: 'แร่ธาตุ · หกเหลี่ยมทอง',
      name: 'Selenium (Se)', thName: 'ซีลีเนียม', poke: 'Dedenne', num: '#0702', art: 'dedenne', color: '#f59e0b',
      organs: ['heart', 'thyroid', 'bone'],
      disease: 'Keshan Disease (Dilated Cardiomyopathy)',
      activeNote: 'Cofactor ของ Glutathione peroxidase (ต้านอนุมูลอิสระ) และ 5\'-Deiodinase (เปลี่ยน T₄ → T₃!)',
      evolutions: null,
      symptoms: [
        'Keshan disease: Dilated cardiomyopathy (หัวใจโต บีบตัวอ่อน หัวใจล้มเหลว) พบในพื้นที่ดินขาด Se หรือคนไข้ TPN นาน',
        'Kashin-Beck disease (ข้อเสื่อมผิดรูป) · ปวดกล้ามเนื้อ (Myositis)'
      ],
      labs: 'Plasma Selenium ↓ · RBC Glutathione peroxidase ↓',
      toxicity: {
        highYield: true,
        organs: ['skin', 'mouth', 'nerve'],
        disease: 'Selenosis (กลิ่นกระเทียม · ผมร่วง · เล็บเปราะ)',
        symptoms: ['ลมหายใจมีกลิ่นกระเทียม (Garlic breath), ผมร่วง, เล็บเปราะหลุด, ผื่นผิวหนัง, ปลายประสาทอักเสบ'],
        labs: 'Serum / Urinary Selenium ↑↑'
      },
      doctorCard: null,
      exams: [{ source: 'NL1 / Cardio & Nutrition', stem: 'ผู้ป่วยได้รับสารอาหารทางหลอดเลือดดำ (TPN) นานหลายเดือน ต่อมาเกิดหัวใจโตและบีบตัวลดลง (dilated cardiomyopathy) เอนไซม์ Glutathione peroxidase ทำงานลดลง ขาดจุลธาตุใด?', choices: { A: 'Zinc', B: 'Copper', C: 'Selenium', D: 'Fluoride', E: 'Iodine' }, ans: 'C', why: 'Selenium เป็น cofactor ของ Glutathione peroxidase การขาดทำให้เกิด Keshan disease (Dilated cardiomyopathy)' }]
    },
    {
      id: 'fluoride', side: 'right', cat: 'mineral', catLabel: 'แร่ธาตุ · หกเหลี่ยมทอง',
      name: 'Fluoride (F⁻)', thName: 'ฟลูออไรด์', poke: 'Carbink', num: '#0703', art: 'carbink', color: '#f59e0b',
      organs: ['mouth', 'bone'],
      disease: 'Dental Caries (ฟันผุ)',
      activeNote: 'เปลี่ยน Hydroxyapatite เป็น Fluoroapatite ที่เคลือบฟัน ทำให้ทนกรดและป้องกันฟันผุ',
      evolutions: null,
      symptoms: ['เคลือบฟันอ่อนแอ ฟันผุง่าย (Dental caries)'],
      labs: 'Clinical dental exam',
      toxicity: {
        highYield: true,
        organs: ['mouth', 'bone'],
        disease: 'Dental Fluorosis (ฟันตกกระ) & Skeletal Fluorosis',
        symptoms: [
          'เด็กได้รับ Fluoride เกิน (กลืนยาสีฟัน/น้ำบาดาลที่มี F⁻ สูง) → ฟันตกกระเป็นจุดขาวขุ่นหรือน้ำตาล (Mottled enamel)',
          'เรื้อรังปริมาณสูงมาก → กระดูกแข็งเปราะ ปวดข้อ (Skeletal fluorosis)'
        ],
        labs: 'Clinical enamel mottling · Urinary fluoride ↑'
      },
      doctorCard: null,
      exams: [{ source: 'NL1 / Peds & Dental', stem: 'เด็ก 8 ขวบดื่มน้ำบาดาลเป็นประจำ ฟันแท้ที่ขึ้นใหม่มีรอยด่างสีขาวขุ่นและสีน้ำตาลทั่วผิวเคลือบฟัน (mottled enamel) เกิดจากการได้รับสารใดเกินขนาด?', choices: { A: 'Calcium', B: 'Fluoride', C: 'Vitamin D', D: 'Iron', E: 'Zinc' }, ans: 'B', why: 'การได้รับ Fluoride เกินขนาดในช่วงสร้างฟันแท้ทำให้เกิด Dental fluorosis (Mottled enamel)' }]
    },
    {
      id: 'efa', side: 'right', cat: 'macro', catLabel: 'สารอาหารหลัก · เพชรม่วง',
      name: 'Essential Fatty Acids', thName: 'กรดไขมันจำเป็น (ω-3 / ω-6)', poke: 'Goomy', num: '#0704', art: 'goomy', color: '#a855f7',
      organs: ['skin', 'eye', 'brain'],
      disease: 'Scaly Dermatitis · Alopecia (TPN ไร้ไขมัน)',
      activeNote: 'Linoleic acid (ω-6 → Arachidonic acid) และ α-Linolenic acid (ω-3 → EPA/DHA) ร่างกายสร้างเองไม่ได้!',
      evolutions: null,
      symptoms: [
        'พบในคนไข้ TPN ที่ไม่ได้เติม Lipid emulsion หรือ Fat malabsorption รุนแรง',
        'ผิวแห้งลอกตกสะเก็ด (Scaly dermatitis), ผมร่วง (Alopecia), แผลหายช้า, เกล็ดเลือดต่ำ, พัฒนาการสมองและจอตาช้าในทารก'
      ],
      labs: 'Triene : Tetraene ratio (Mead acid : Arachidonic acid) > 0.4!',
      toxicity: {
        highYield: false,
        organs: ['blood'],
        disease: 'ω-3 ขนาดสูงมากอาจเพิ่มความเสี่ยงเลือดออกเล็กน้อย',
        symptoms: ['Omega-3 ขนาดสูงมาก (> 3–4 g/วัน) มีฤทธิ์ต้านเกล็ดเลือดอ่อนๆ และอาจเพิ่มความเสี่ยง Atrial fibrillation ในบางราย'],
        labs: 'ไม่มีเกณฑ์พิษเฉียบพลันชัดเจน'
      },
      doctorCard: null,
      exams: [{ source: 'NL1 / Biochem & Surgery', stem: 'ผู้ป่วยได้รับ TPN แบบไม่มี Lipid นาน 4 สัปดาห์ เกิดผื่นผิวหนังแห้งลอกตกสะเก็ด ผมร่วง และแผลหายช้า ผลแล็บพบ Triene:Tetraene ratio > 0.4 ขาดสารอาหารใด?', choices: { A: 'Vitamin B12', B: 'Essential Fatty Acids (Linoleic / α-Linolenic)', C: 'Vitamin K', D: 'Selenium', E: 'Iodine' }, ans: 'B', why: 'Triene:Tetraene ratio > 0.4 + Scaly dermatitis ในคนไข้ TPN ที่ไม่ได้รับไขมัน = Essential Fatty Acid Deficiency' }]
    }
  ];

  // 4. Differential Pairs (6 High-Yield NLE Exam Pairs)
  const DIFF_PAIRS = [
    {
      id: 'b12-folate', title: 'B12 vs Folate', badge: 'Megaloblastic Anemia (MCV > 100)',
      left: { name: 'Vitamin B12', poke: '#0666 Vivillon', art: 'vivillon', cat: 'water', accent: '#0284c7' },
      right: { name: 'Folate (B9)', poke: '#0672 Skiddo', art: 'skiddo', cat: 'water', accent: '#16a34a' },
      rows: [
        { label: 'อาการทางประสาท (SCD)', l: 'มี! ชาถุงมือถุงเท้า, เสีย Vibration/Proprioception', r: 'ไม่มีอาการทางระบบประสาทเลย!' },
        { label: 'Methylmalonic Acid (MMA)', l: 'สูงขึ้น (↑↑) — จำเพาะมาก!', r: 'ปกติ (Normal)' },
        { label: 'Homocysteine', l: 'สูงขึ้น (↑)', r: 'สูงขึ้น (↑) (แยก 2 ตัวนี้ไม่ได้)' },
        { label: 'สาเหตุพบบ่อย', l: 'Vegan, Pernicious anemia (anti-IF), ตัด Terminal ileum, Metformin', r: 'ดื่มสุราเรื้อรัง, ตั้งครรภ์ (NTD), MTX / Phenytoin / TMP-SMX' },
        { label: 'ระยะเวลาสะสมในตับ', l: 'นานมาก (3–5 ปี)', r: 'สั้นมาก (3–4 เดือน ขาดเร็วกว่า!)' }
      ],
      trap: 'ห้ามให้ Folate เดี่ยวในคนไข้ที่ยังไม่แยก B12! เพราะค่าเลือดจะดีขึ้นหลอกๆ แต่ไขสันหลัง (SCD) จะเสื่อมถาวร!'
    },
    {
      id: 'ida-thal', title: 'IDA vs Thalassemia Trait', badge: 'Microcytic Anemia (MCV < 80)',
      left: { name: 'Iron Deficiency (IDA)', poke: '#0654 Braixen', art: 'braixen', cat: 'mineral', accent: '#d97706' },
      right: { name: 'Thalassemia Trait', poke: 'Genetic Globin', art: 'delphox', cat: 'mineral', accent: '#6366f1' },
      rows: [
        { label: 'RDW', l: 'สูง (↑) — เม็ดเลือดแดงขนาดไม่เท่ากัน', r: 'ปกติ — เม็ดเล็กเท่าๆ กันหมด' },
        { label: 'Mentzer Index (MCV ÷ RBC)', l: '> 13 (RBC น้อยเพราะขาดเหล็กสร้าง)', r: '< 13 (RBC เยอะแต่ตัวเล็ก)' },
        { label: 'Ferritin / TIBC', l: 'Ferritin ↓ (< 30) · TIBC ↑ · TSAT < 20%', r: 'Ferritin ปกติ/สูง · TIBC ปกติ' },
        { label: 'การตรวจยืนยัน', l: 'Serum Ferritin (และหาจุดเสียเลือด GI!)', r: 'Hb typing (β-thal: HbA₂ > 3.5%) / PCR (α-thal)' }
      ],
      trap: 'ชายหรือหญิงวัยหมดประจำเดือนที่เป็น IDA ต้องส่องกล้อง GI (Colonoscopy) หา Colon cancer เสมอ!'
    },
    {
      id: 'vitk-vitc', title: 'Vit K vs Vit C (Scurvy)', badge: 'เลือดออกง่าย (Bleeding)',
      left: { name: 'Vitamin K Deficiency', poke: '#0674 Pancham', art: 'pancham', cat: 'fat', accent: '#ef4444' },
      right: { name: 'Vitamin C (Scurvy)', poke: '#0650 Chespin', art: 'chespin', cat: 'water', accent: '#0284c7' },
      rows: [
        { label: 'กลไกการเลือดออก', l: 'ขาด Clotting Factors II, VII, IX, X', r: 'ผนังหลอดเลือดเปราะจากขาด Collagen' },
        { label: 'PT / INR และ aPTT', l: 'PT/INR ยืดเด่น + aPTT ยืด', r: 'PT, aPTT, Platelet ปกติทั้งหมด!' },
        { label: 'ลักษณะเลือดออกเด่น', l: 'จ้ำเลือดใหญ่, เลือดออกสายสะดือ/สมองในทารก (HDN)', r: 'เหงือกเลือดออก, จุดเลือดรอบรูขุมขน + ขน Corkscrew' }
      ],
      trap: 'ถ้าโจทย์ให้เลือดออกตามไรฟัน + ขน Corkscrew แต่ PT/aPTT/Plt ปกติ → ตอบ Scurvy (Vit C) ทันที อย่าหลงตอบ Vit K!'
    },
    {
      id: 'kwash-maras', title: 'Kwashiorkor vs Marasmus', badge: 'Protein-Energy Malnutrition',
      left: { name: 'Kwashiorkor', poke: '#0652 Chesnaught', art: 'chesnaught', cat: 'macro', accent: '#a855f7' },
      right: { name: 'Marasmus', poke: 'Total Caloric Def', art: 'skiddo', cat: 'macro', accent: '#64748b' },
      rows: [
        { label: 'สารที่ขาดเด่น', l: 'ขาดโปรตีนเด่น (ยังได้คาร์โบไฮเดรตบ้าง)', r: 'ขาดทั้งพลังงานและโปรตีนทั้งหมด' },
        { label: 'อาการบวมน้ำ (Edema)', l: 'บวมชัดเจน! (Albumin ต่ำ)', r: 'ไม่บวม (No edema)' },
        { label: 'ตับ & ท้อง', l: 'พุงป่อง + ตับโตจาก Fatty liver', r: 'ผอมหนังหุ้มกระดูก กล้ามเนื้อลีบ' },
        { label: 'ผิวหนัง & ผม', l: 'ผิวลอก Flaky paint · ผมสีซีดแดง (Flag sign)', r: 'ผิวแห้งเหี่ยว หน้าแก่' }
      ],
      trap: 'ตอนเริ่มรักษาทั้งคู่ห้ามรีบอัดอาหารเร็วเกินไป เพราะจะเกิด Refeeding syndrome → Hypophosphatemia รุนแรง!'
    },
    {
      id: 'menkes-wilson', title: 'Menkes (ขาด Cu) vs Wilson (เกิน Cu)', badge: 'Copper Metabolism',
      left: { name: 'Menkes (ขาด Copper)', poke: '#0673 Gogoat', art: 'gogoat', cat: 'mineral', accent: '#d97706' },
      right: { name: 'Wilson (เกิน Copper)', poke: '#0673 Gogoat (Tox)', art: 'gogoat', cat: 'mineral', accent: '#dc2626' },
      rows: [
        { label: 'ยีนและการถ่ายทอด', l: 'X-linked recessive (ATP7A — ดูดซึมไม่ได้)', r: 'Autosomal recessive (ATP7B — ขับน้ำดีไม่ได้)' },
        { label: 'อาการเด่น', l: 'ผมหยิกเปราะเหมือนลวด (Kinky hair), ชัก', r: 'Kayser-Fleischer ring + ตับแข็ง + Parkinsonism' },
        { label: 'Ceruloplasmin', l: 'ต่ำ (↓)', r: 'ต่ำ (↓) เหมือนกัน!' },
        { label: '24-hr Urinary Copper', l: 'ต่ำ (↓)', r: 'สูงมาก (↑↑) — ตัวช่วยแยกชัด!' }
      ],
      trap: 'ทั้ง Menkes และ Wilson มี Serum Ceruloplasmin ต่ำทั้งคู่! แต่ Wilson จะมี Urinary Copper สูง + Kayser-Fleischer ring'
    },
    {
      id: 'vita-def-tox', title: 'Vit A ขาด vs Vit A เกิน', badge: 'Fat-Soluble Classic Pair',
      left: { name: 'Vitamin A ขาด', poke: '#0668 Pyroar (Def)', art: 'pyroar', cat: 'fat', accent: '#0284c7' },
      right: { name: 'Vitamin A เกิน', poke: '#0668 Pyroar (Tox)', art: 'pyroar', cat: 'fat', accent: '#dc2626' },
      rows: [
        { label: 'อาการทางตา & สมอง', l: 'ตาบอดกลางคืน (Nyctalopia), ตาแห้ง, Bitot spot', r: 'Pseudotumor cerebri (ปวดหัว + Papilledema, CT ปกติ)' },
        { label: 'ผิวหนัง & ตับ', l: 'ผิวแห้งเป็นตุ่มสาก (Follicular hyperkeratosis)', r: 'ผิวแห้งลอก, ผมร่วง, ตับอักเสบ/ตับแข็ง' },
        { label: 'การตั้งครรภ์ & ยา', l: 'ให้ Vit A ลดอัตราตายในเด็กเป็นโรคหัด (Measles)!', r: 'Teratogen รุนแรง! (Isotretinoin ห้ามคนท้องเด็ดขาด)' }
      ],
      trap: 'เจอเด็กเป็นโรคหัด (Measles) ในข้อสอบ NLE → ให้เสริม Vitamin A ลดอัตราการเสียชีวิต!'
    },
    {
      id: 'b12-vite', title: 'Vit B12 vs Vit E', badge: 'Posterior Column / Ataxia (เดินเซ-เสีย Proprioception)',
      left: { name: 'Vitamin B12 Deficiency', poke: '#0666 Vivillon', art: 'vivillon', cat: 'water', accent: '#0284c7' },
      right: { name: 'Vitamin E Deficiency', poke: '#0684 Swirlix', art: 'swirlix', cat: 'fat', accent: '#ef4444' },
      rows: [
        { label: 'อาการทางประสาท (เหมือนกัน!)', l: 'SCD: เดินเซ เสีย Vibration/Proprioception', r: 'Spinocerebellar/Posterior column: เดินเซ เสีย Vibration/Proprioception' },
        { label: 'ลักษณะเลือดจาง (จุดตัด!)', l: 'Megaloblastic anemia (MCV > 100 + Hyperseg PMN)', r: 'Hemolytic anemia (MCV ปกติ + Acanthocytes)' },
        { label: 'Methylmalonic Acid (MMA)', l: 'สูงมาก (↑↑)', r: 'ปกติ (Normal)' },
        { label: 'สาเหตุพบบ่อย', l: 'Vegan, Pernicious anemia, ตัด Terminal ileum', r: 'Abetalipoproteinemia, Cystic fibrosis, Fat malabsorption' }
      ],
      trap: 'ข้อสอบชอบหลอกให้ตอบ B12 เมื่อเห็น Posterior column + Ataxia แต่ถ้ามี Hemolytic anemia และ MCV/MMA ปกติ → ตอบ Vitamin E ทันที!'
    },
    {
      id: 'b6-iron', title: 'Vit B6 (Sideroblastic) vs Iron (IDA)', badge: 'Microcytic Anemia (MCV < 80)',
      left: { name: 'Vitamin B6 Deficiency', poke: '#0678 Meowstic', art: 'meowstic', cat: 'water', accent: '#2563eb' },
      right: { name: 'Iron Deficiency (IDA)', poke: '#0654 Braixen', art: 'braixen', cat: 'mineral', accent: '#d97706' },
      rows: [
        { label: 'กลไกการซีด', l: 'ขาด PLP → ALA synthase พัง (สร้าง Protoporphyrin ไม่ได้)', r: 'ขาดเหล็ก → ไม่มี Fe²⁺ ใส่ใน Heme' },
        { label: 'Serum Ferritin / Iron', l: 'Ferritin สูง (↑) · Serum Iron สูง · TIBC ต่ำ', r: 'Ferritin ต่ำ (↓) · Serum Iron ต่ำ · TIBC สูง' },
        { label: 'ไขกระดูก (Bone Marrow)', l: 'พบ Ringed sideroblasts (เหล็กคั่งรอบนิวเคลียส)', r: 'ไม่พบเหล็กสะสม (Absent marrow iron)' },
        { label: 'ประวัติเด่นในโจทย์', l: 'กินยาต้านวัณโรค Isoniazid (INH) + ชาปลายมือเท้า', r: 'เสียเลือดเรื้อรัง (GI / ประจำเดือน) + เล็บช้อน Koilonychia' }
      ],
      trap: 'เจอ Microcytic anemia แต่ Ferritin สูง + กินยา INH → ห้ามให้เหล็กเพิ่ม! ต้องให้ Vitamin B6 (Pyridoxine)!'
    },
    {
      id: 'b2-b3-b7', title: 'B2 vs B3 vs B7 (ผิว/ปาก/ผม)', badge: 'Water-Soluble Derm & Mouth Clues',
      left: { name: 'B2 (2Cs) & B7 (Avidin)', poke: '#0661 Fletchling · #0682 Spritzee', art: 'fletchling', cat: 'water', accent: '#0284c7' },
      right: { name: 'B3 Pellagra (3Ds)', poke: '#0667 Litleo', art: 'litleo', cat: 'water', accent: '#ea580c' },
      rows: [
        { label: 'คีย์เวิร์ดจำแม่น', l: 'B2 = 2Cs (Cheilosis + Corneal vasc) · B7 = ไข่ขาวดิบ (Avidin) + ผมร่วง', r: 'B3 = 3Ds (Dermatitis Casal necklace, Diarrhea, Dementia)' },
        { label: 'Coenzyme สำคัญ', l: 'B2 = FAD/FMN · B7 = Carboxylases (ABC)', r: 'B3 = NAD⁺ / NADP⁺ (สร้างจาก Tryptophan โดยใช้ B6)' },
        { label: 'ภาวะเกิน (Toxicity)', l: 'B2 ปัสสาวะเหลืองนีออน · B7 หลอกผลแล็บ TFT/Troponin!', r: 'B3 เกินทำ Facial flushing (PG) + เก๊าท์ + น้ำตาลสูง' }
      ],
      trap: 'ถ้าโจทย์บอกว่ากิน "ไข่ขาวดิบ" → ตอบ Biotin (B7) · ถ้าบอก "ผื่นรอบคอไหม้แดด + ท้องเสีย + สับสน" → ตอบ Niacin (B3)!'
    }
  ];

  const state = {
    view: 'map',
    mode: 'def',
    catFilter: 'all',
    organFilter: null,
    selectedId: 'iron',
    selectedEvoIdx: 0,
    detailTab: 'overview',
    selectedDiffId: 'b12-folate',
    answered: {}
  };

  function getActiveOrgans(n) {
    return state.mode === 'tox' ? (n.toxicity ? n.toxicity.organs : []) : n.organs;
  }

  function getFilteredNutrients() {
    return NUTRIENTS.filter(n => {
      if (state.catFilter !== 'all' && n.cat !== state.catFilter) return false;
      if (state.organFilter && !getActiveOrgans(n).includes(state.organFilter)) return false;
      return true;
    });
  }

  function idaXraySVG() {
    return `
      <svg class="dz-ida-svg" id="dzIdaSvg" viewBox="0 0 280 480" aria-label="TAN X-Ray Anatomy Map">
        <defs>
          <filter id="dzGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="4.5" result="b"/>
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="dzHeadGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3" result="b"/>
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <linearGradient id="dzXrayBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0f172a" stop-opacity="0.92"/>
            <stop offset="100%" stop-color="#1e293b" stop-opacity="0.88"/>
          </linearGradient>
        </defs>
        <g opacity="0.65">
          <path d="M44,102 l1.8,4.6 l4.6,1.8 l-4.6,1.8 l-1.8,4.6 l-1.8,-4.6 l-4.6,-1.8 l4.6,-1.8 Z" fill="#fbbf24"/>
          <path d="M236,120 l2,5 l5,2 l-5,2 l-2,5 l-2,-5 l-5,-2 l5,-2 Z" fill="#5eead4"/>
          <path d="M52,326 l1.4,3.6 l3.6,1.4 l-3.6,1.4 l-1.4,3.6 l-1.4,-3.6 l-3.6,-1.4 l3.6,-1.4 Z" fill="#5eead4"/>
        </g>
        <g>
          <polygon points="140,432 204,452 140,472 76,452" fill="#5eead4" fill-opacity="0.72"/>
          <polygon points="140,437 190,452 140,467 90,452" fill="#0f766e" fill-opacity="0.65"/>
          <polygon points="140,441 174,452 140,463 106,452" fill="#334155" fill-opacity="0.8"/>
          <polygon points="140,432 140,472 76,452" fill="#99f6e4" fill-opacity="0.25"/>
        </g>
        <g id="dzBeams"></g>
        <g class="dz-float">
          <g class="dz-organ" data-organ="bone">
            <rect x="122" y="368" width="9" height="62" rx="4.5" fill="#94a3b8" fill-opacity="0.28"/>
            <line x1="126.5" y1="370" x2="126.5" y2="424" stroke="#f8fafc" stroke-width="3.6" stroke-linecap="round"/>
            <circle cx="126.5" cy="372" r="3.4" fill="#e2e8f0"/>
            <circle cx="126.5" cy="398" r="2.8" fill="#cbd5e1"/>
            <circle cx="126.5" cy="425" r="3.2" fill="#f8fafc"/>
            <rect x="149" y="368" width="8.5" height="60" rx="4.2" fill="#94a3b8" fill-opacity="0.78"/>
            <title>กระดูกและ Growth Plate</title>
          </g>
          <g class="dz-organ" data-organ="skin">
            <path d="M135,148 Q112,146 92,158" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
            <circle cx="92" cy="158" r="4.5" fill="#94a3b8"/>
            <line x1="92" y1="158" x2="76" y2="210" stroke="#94a3b8" stroke-width="3.2" stroke-linecap="round"/>
            <circle cx="76" cy="210" r="3.4" fill="#cbd5e1"/>
            <line x1="74" y1="212" x2="62" y2="256" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
            <line x1="78" y1="213" x2="66" y2="257" stroke="#64748b" stroke-width="1.8" stroke-linecap="round"/>
            <circle cx="62" cy="264" r="5" fill="#f472b6" fill-opacity="0.65" stroke="#fbcfe8" stroke-width="1.2"/>
            <title>ผิวหนัง ผม เล็บ</title>
          </g>
          <polygon points="140,118 222,370 58,370" fill="#a7f3d0"/>
          <polygon points="140,118 222,370 140,370" fill="#5eead4" fill-opacity="0.72"/>
          <polygon points="140,124 206,248 140,360 74,248" fill="url(#dzXrayBg)" stroke="#2dd4bf" stroke-width="2.2" stroke-linejoin="round"/>
          <polygon points="140,129 201,248 140,355 79,248" fill="none" stroke="#5eead4" stroke-opacity="0.35" stroke-width="1"/>
          <g class="dz-organ" data-organ="nerve">
            <line x1="140" y1="112" x2="140" y2="314" stroke="#cbd5e1" stroke-width="3.2" stroke-dasharray="5 3" stroke-linecap="round"/>
            <line x1="140" y1="138" x2="140" y2="296" stroke="#fde047" stroke-opacity="0.5" stroke-width="1.4"/>
            <title>ไขสันหลังและเส้นประสาท</title>
          </g>
          <g stroke="#cbd5e1" stroke-opacity="0.45" stroke-width="2.4" stroke-linecap="round" fill="none">
            <path d="M104,174 Q140,180 176,174"/><path d="M98,186 Q140,192 182,186"/><path d="M94,198 Q140,204 186,198"/><path d="M96,210 Q140,216 184,210"/><path d="M102,222 Q140,227 178,222"/>
          </g>
          <g class="dz-organ" data-organ="thyroid">
            <path d="M139,138 C134,132 128,136 129,143 C130,148 136,147 139,144 L141,144 C144,147 150,148 151,143 C152,136 146,132 141,138 Z" fill="#facc15" fill-opacity="0.88" stroke="#fef08a" stroke-width="1"/>
            <title>ต่อมไทรอยด์</title>
          </g>
          <g opacity="0.62">
            <path d="M136,166 C116,166 102,184 102,216 C102,226 120,226 136,218 Z" fill="#9f5f72"/>
            <path d="M144,166 C164,166 178,184 178,216 C178,226 160,226 144,218 Z" fill="#9f5f72"/>
          </g>
          <g class="dz-organ" data-organ="heart">
            <path d="M146,174 C146,163 159,163 159,174" fill="none" stroke="#f43f5e" stroke-width="4.2" stroke-linecap="round"/>
            <path d="M148,184 C146,176 134,177 136,190 C138,204 148,212 154,215 C162,210 170,198 168,186 C166,176 153,176 148,184 Z" fill="#e1536e" stroke="#fda4af" stroke-width="1.2"/>
            <title>หัวใจ</title>
          </g>
          <g class="dz-organ" data-organ="liver">
            <path d="M98,232 Q120,222 146,232 Q138,252 124,256 Q102,258 98,244 Z" fill="#a16236" fill-opacity="0.88" stroke="#d97706" stroke-opacity="0.55" stroke-width="1"/>
            <ellipse cx="118" cy="257" rx="5.5" ry="3.5" fill="#10b981"/>
            <title>ตับ & การแข็งตัวของเลือด</title>
          </g>
          <g class="dz-organ" data-organ="blood">
            <path d="M146,232 C164,228 172,248 164,262 C156,272 138,266 138,254 C138,246 142,242 146,232 Z" fill="#b89f7d" fill-opacity="0.72"/>
            <ellipse cx="177" cy="246" rx="7.5" ry="11.5" fill="#7c63a6" fill-opacity="0.88" stroke="#c4b5fd" stroke-width="1"/>
            <circle cx="177" cy="244" r="3" fill="#fb7185"/>
            <circle cx="174" cy="250" r="2.2" fill="#fda4af"/>
            <title>เลือด ม้าม & ไขกระดูก</title>
          </g>
          <g class="dz-organ" data-organ="kidney">
            <path d="M108,267 Q115,260 122,267 Z" fill="#fef08a"/>
            <path d="M158,267 Q165,260 172,267 Z" fill="#fef08a"/>
            <ellipse cx="115" cy="282" rx="9" ry="13.5" transform="rotate(-10 115 282)" fill="#fb7185" stroke="#fecdd3" stroke-width="1"/>
            <ellipse cx="165" cy="282" rx="9" ry="13.5" transform="rotate(10 165 282)" fill="#fb7185" stroke="#fecdd3" stroke-width="1"/>
            <line x1="120" y1="292" x2="136" y2="334" stroke="#fbcfe8" stroke-width="2" stroke-linecap="round"/>
            <line x1="160" y1="292" x2="144" y2="334" stroke="#fbcfe8" stroke-width="2" stroke-linecap="round"/>
            <path d="M130,334 Q140,326 150,334 Q148,348 140,350 Q132,348 130,334 Z" fill="#a855f7" fill-opacity="0.72"/>
            <title>ไต (Kissnie)</title>
          </g>
          <g class="dz-organ" data-organ="gut" opacity="0.78">
            <path d="M114,298 C108,312 120,324 140,322 C160,324 172,312 166,298 C156,304 146,300 140,305 C134,300 124,304 114,298 Z" fill="#9d749a" fill-opacity="0.65" stroke="#d8b4fe" stroke-opacity="0.45" stroke-width="1"/>
            <title>ลำไส้ / ตับอ่อน</title>
          </g>
          <circle cx="140" cy="78" r="29" fill="#ffffff" filter="url(#dzHeadGlow)" stroke="#e2e8f0" stroke-width="1.2"/>
          <g class="dz-organ" data-organ="brain">
            <path d="M121,76 C119,58 135,54 140,60 C145,54 161,58 159,76 C158,84 149,86 140,83 C131,86 122,84 121,76 Z" fill="#e9d5ff" fill-opacity="0.88"/>
            <path d="M126,69 Q133,66 140,69 Q147,66 154,69" fill="none" stroke="#d8b4fe" stroke-width="1.4" stroke-linecap="round"/>
            <ellipse cx="149" cy="87" rx="7.5" ry="5.5" fill="#e9d5ff" fill-opacity="0.85"/>
            <title>สมอง / CNS</title>
          </g>
          <g class="dz-organ" data-organ="eye">
            <circle cx="131" cy="81" r="2.6" fill="#1e293b"/>
            <circle cx="149" cy="81" r="2.6" fill="#1e293b"/>
            <title>ดวงตา</title>
          </g>
          <g class="dz-organ" data-organ="mouth">
            <circle cx="140" cy="94" r="6" fill="#fb7185" fill-opacity="0.16"/>
            <title>ปาก ลิ้น เหงือก</title>
          </g>
          <polygon points="140,12 164,53 116,53" fill="#5eead4"/>
          <polygon points="140,12 164,53 140,53" fill="#2dd4bf"/>
        </g>
      </svg>
    `;
  }

  function renderDefizuzyPage(container, ctx) {
    const opts = ctx || {};

    // owner draft spKeepState: จำสถานะล่าสุด (โหมด/ตัวกรอง/ควิซ) ข้ามการรีเฟรช เมื่อเปิดในแผงซ้าย
    const _pk = opts && opts.persistKey;
    if (_pk) {
      try {
        const sv = JSON.parse(localStorage.getItem(_pk) || 'null');
        if (sv && typeof sv === 'object') Object.keys(state).forEach(k => {
          if (k === 'hoveredId' || k === 'layers' || k === 'quizMode' || !(k in sv)) return;
          const a = state[k], b = sv[k];
          if (a !== null && typeof a === 'object' && !Array.isArray(a)) { if (b && typeof b === 'object') state[k] = Object.assign({}, a, b); }
          else if (a === null || b === null || typeof a === typeof b) state[k] = b;
        });
      } catch (_) {}
      // ปุ่มมุมมอง/เลเยอร์/ซ่อนเฉลย ต้องกดซ้ำหลังวาดเสร็จ เพื่อให้ปุ่มและภาพตรงกับสถานะที่จำไว้
      setTimeout(() => {
        try {
          const sv = JSON.parse(localStorage.getItem(_pk) || 'null');
          if (!sv || !container.isConnected) return;
          if (typeof sv.view === 'string') { const vb = container.querySelector('[data-view="' + sv.view + '"]'); if (vb && !vb.matches('[class*="is-on"], .active, .is-active')) vb.click(); }
          if (sv.layers && state.layers) Object.keys(sv.layers).forEach(k => { if (sv.layers[k] !== state.layers[k]) { const lb = container.querySelector('[data-layer="' + k + '"]'); if (lb) lb.click(); } });
          if (sv.quizMode === true && state.quizMode === false) { const qb = Array.from(container.querySelectorAll('button')).find(b => /ซ่อนเฉลย/.test(b.textContent)); if (qb) qb.click(); }
        } catch (_) {}
      }, 0);
      const _pkSave = () => { try { const o = Object.assign({}, state); delete o.hoveredId; localStorage.setItem(_pk, JSON.stringify(o)); } catch (_) {} };
      ['click', 'change', 'input', 'keyup'].forEach(ev => container.addEventListener(ev, () => setTimeout(_pkSave, 0), true));
    }
    if (opts.focusId && NUTRIENTS.some(n => n.id === opts.focusId)) {
      state.selectedId = opts.focusId;
    }

    function render() {
      const filtered = getFilteredNutrients();
      const filteredIds = new Set(filtered.map(n => n.id));
      const activeN = NUTRIENTS.find(n => n.id === state.selectedId) || NUTRIENTS[0];
      const isTox = state.mode === 'tox';

      const curEvo = activeN.evolutions ? activeN.evolutions[state.selectedEvoIdx] || activeN.evolutions[0] : null;
      const displayArt = curEvo ? curEvo.art : activeN.art;
      const displayPoke = curEvo ? `${curEvo.num} ${curEvo.poke}` : `${activeN.num} ${activeN.poke}`;
      const displayLabel = curEvo ? curEvo.label : activeN.name;
      const curDisease = isTox ? activeN.toxicity.disease : activeN.disease;
      const curSymptoms = isTox ? activeN.toxicity.symptoms : activeN.symptoms;
      const curLabs = isTox ? activeN.toxicity.labs : activeN.labs;
      const curOrgans = getActiveOrgans(activeN);

      const pokeBtnHTML = n => {
        const isMatch = filteredIds.has(n.id);
        const isSel = state.selectedId === n.id;
        const isToxLow = isTox && n.toxicity && !n.toxicity.highYield;
        const badge = isTox
          ? (n.toxicity && n.toxicity.highYield ? `<span class="dz-mini-tag is-tox">TOX!</span>` : '')
          : (n.evolutions ? `<span class="dz-mini-tag">EVO</span>` : '');
        return `<button type="button" class="dz-poke-node${isSel ? ' is-active' : ''}${(!isMatch || isToxLow) ? ' is-dim' : ''}" data-pick-n="${esc(n.id)}">
          ${framedPokeSVG(n.art, n.cat, 62)}
          <div class="dz-poke-name">${esc(n.name)}</div>
          <div class="dz-poke-meta"><span class="dz-mono">${esc(n.num)}</span>${badge}</div>
        </button>`;
      };

      const leftPokes = NUTRIENTS.filter(n => n.side === 'left').map(pokeBtnHTML).join('');
      const rightPokes = NUTRIENTS.filter(n => n.side === 'right').map(pokeBtnHTML).join('');

      let evoHTML = '';
      if (activeN.evolutions && !isTox) {
        evoHTML = `<div class="dz-panel-block">
          <div class="dz-block-title">สายวิวัฒนาการฟอร์มสาร (Active Form อยู่ตัวแรกเสมอ)</div>
          <div class="dz-evo-grid">
            ${activeN.evolutions.map((ev, idx) => `
              <button type="button" class="dz-evo-btn${idx === state.selectedEvoIdx ? ' is-active' : ''}" data-evo="${idx}">
                <span class="dz-stage-badge${idx === 0 ? ' is-primary' : ''}">${esc(ev.stage)}</span>
                ${framedPokeSVG(ev.art, activeN.cat, 60)}
                <div style="font-size:11px;font-weight:700">${esc(ev.label)}</div>
                <div class="dz-mono">${esc(ev.num)} ${esc(ev.poke)}</div>
              </button>
            `).join('')}
          </div>
          <div class="dz-note-foot"><strong>${esc(curEvo.label)}:</strong> ${esc(curEvo.desc)}</div>
        </div>`;
      }

      let detailBody = '';
      if (state.detailTab === 'overview') {
        detailBody = `
          ${evoHTML}
          <div class="dz-split-2">
            <div class="dz-panel-block" style="margin-bottom:0">
              <div class="dz-block-title" style="text-align:center;color:var(--dz-muted)">${isTox ? 'ภาพผู้ป่วยเมื่อเกิน (Toxicity)' : 'ภาพผู้ป่วยเมื่อขาด (TAN)'}</div>
              ${patientSignSVG(activeN.id, state.mode)}
            </div>
            <div>
              <div class="dz-panel-block">
                <div class="dz-block-title" style="color:var(--dz-muted)">${isTox ? 'อวัยวะที่ได้รับพิษ' : 'อวัยวะที่ถูกโจมตีเมื่อขาด'}</div>
                <div style="display:flex;flex-wrap:wrap;gap:4px">
                  ${curOrgans.map(o => `<span class="dz-pill">${esc(ORGANS[o].name)}</span>`).join('')}
                </div>
              </div>
              <div class="dz-panel-block" style="margin-bottom:0">
                <div class="dz-block-title">Key Labs</div>
                <div style="font-size:12px;color:var(--dz-muted)">${esc(curLabs)}</div>
              </div>
            </div>
          </div>

          <div class="dz-panel-block${isTox ? ' is-tox' : ''}">
            <div class="dz-block-title">${isTox ? 'อาการพิษเมื่อเกิน' : 'อาการเด่นเมื่อขาด'} (${esc(curDisease)})</div>
            <ul class="dz-ul">${curSymptoms.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
            ${!isTox ? `<div class="dz-note-foot">${esc(activeN.activeNote)}</div>` : ''}
          </div>

          <div class="dz-panel-block dz-link-row" style="margin-bottom:0">
            <div style="font-size:12px">
              <div style="font-weight:700">เชื่อมโยงระบบอื่นในเว็บ</div>
              <div style="color:var(--dz-muted)">${activeN.doctorCard ? `${esc(activeN.doctorCard.code)} · ${esc(activeN.doctorCard.title)}` : (activeN.kissnieLink ? 'เชื่อมกับไต 1α-hydroxylase ใน Kissnie' : 'สามารถเพิ่มการ์ดใน Doctor Mode ได้')}</div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              ${activeN.kissnieLink ? `<button type="button" class="dz-btn" data-go-kissnie="1">เปิด Kissnie (ไต)</button>` : ''}
              ${activeN.doctorCard ? `<button type="button" class="dz-btn is-active" data-open-doc="${esc(activeN.doctorCard.id)}">เปิดการ์ด Doctor</button>` : ''}
            </div>
          </div>
        `;
      } else {
        const ex = activeN.exams[0];
        const chosen = state.answered[activeN.id];
        detailBody = `
          <div class="dz-panel-block" style="margin-bottom:0">
            <div class="dz-link-row" style="margin-bottom:8px">
              <span style="font-size:12px;font-weight:800;color:var(--dz-accent)">ข้อสอบที่เคยออก (Past NLE)</span>
              <span class="dz-pill">${esc(ex.source)}</span>
            </div>
            <p style="margin:0 0 10px;font-size:13px;font-weight:600">${esc(ex.stem)}</p>
            ${Object.entries(ex.choices).map(([k, v]) => {
              let cls = '';
              if (chosen) {
                if (k === ex.ans) cls = ' is-ok';
                else if (k === chosen && chosen !== ex.ans) cls = ' is-bad';
              }
              return `<button type="button" class="dz-choice${cls}" data-ans="${esc(k)}"><span style="font-family:ui-monospace,monospace;font-weight:800">${esc(k)}.</span><span>${esc(v)}</span></button>`;
            }).join('')}
            ${chosen ? `<div class="dz-why${chosen === ex.ans ? '' : ' is-bad'}"><strong>${chosen === ex.ans ? 'ถูกต้อง!' : `เฉลย: ${esc(ex.ans)}`}</strong><div style="margin-top:4px">${esc(ex.why)}</div></div>` : `<div style="font-size:12px;color:var(--dz-muted);margin-top:6px">กดเลือกคำตอบเพื่อดูเฉลยและคำอธิบาย</div>`}
          </div>
        `;
      }

      const curDiff = DIFF_PAIRS.find(p => p.id === state.selectedDiffId) || DIFF_PAIRS[0];

      const totalN = NUTRIENTS.length;
      const cntWater = NUTRIENTS.filter(n => n.cat === 'water').length;
      const cntFat = NUTRIENTS.filter(n => n.cat === 'fat').length;
      const cntMin = NUTRIENTS.filter(n => n.cat === 'mineral').length;
      const cntMacro = NUTRIENTS.filter(n => n.cat === 'macro').length;

      container.innerHTML = `
        <div class="dz-wrap">
          <header class="dz-card dz-head">
            <div class="dz-head-left">
              <div class="dz-logo" style="padding:2px">
                ${framedPokeSVG('florges', 'fat', 34)}
              </div>
              <div>
                <div class="dz-title-row">
                  <h1 class="dz-title">Defizuzy</h1>
                  <span class="dz-pill">Owner Draft · ครบ ${totalN} ตัว (วิตามินครบ 13/13 · Gen 6 Kalos)</span>
                </div>
                <p class="dz-subtxt">แผนที่การขาดและภาวะเกินของวิตามินครบทุกตัว แร่ธาตุ และสารอาหาร — กดโปเกม่อนหรืออวัยวะบนตัว TAN เพื่อสำรวจ</p>
              </div>
            </div>
            <div class="dz-tabs">
              <button type="button" class="dz-btn${state.view === 'map' ? ' is-active' : ''}" data-view="map">
                <svg class="dz-ic" viewBox="0 0 24 24"><circle cx="12" cy="5.5" r="2.5"/><path d="M12 8.5v7M8 11.5l4-1 4 1M9.5 21l2.5-5.5L14.5 21"/></svg>
                Body Attack Map
              </button>
              <button type="button" class="dz-btn${state.view === 'diff' ? ' is-active' : ''}" data-view="diff">
                <svg class="dz-ic" viewBox="0 0 24 24"><line x1="12" y1="3" x2="12" y2="21"/><path d="M5 7h14"/><path d="M5 7l-2.5 6h5L5 7Z"/><path d="M19 7l-2.5 6h5L19 7Z"/></svg>
                คู่เทียบแยกโรค (${DIFF_PAIRS.length} คู่)
              </button>
              <button type="button" class="dz-btn${state.view === 'dex' ? ' is-active' : ''}" data-view="dex">
                <svg class="dz-ic" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
                Defizuzy Dex
              </button>
            </div>
          </header>

          ${state.view !== 'diff' ? `
            <section class="dz-card dz-controls">
              <div class="dz-mode-switch">
                <button type="button" class="dz-mode-btn is-def${!isTox ? ' is-active' : ''}" data-mode="def">ขาด (Deficiency)</button>
                <button type="button" class="dz-mode-btn is-tox${isTox ? ' is-active' : ''}" data-mode="tox">เกิน (Toxicity)</button>
              </div>
              <div class="dz-filters">
                <button type="button" class="dz-chip${state.catFilter === 'all' ? ' is-active' : ''}" data-cat="all">ทั้งหมด (${totalN})</button>
                <button type="button" class="dz-chip${state.catFilter === 'water' ? ' is-active' : ''}" data-cat="water">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.3" stroke-linejoin="round"><polygon points="12 2.5 14.9 8.5 21.5 9.4 16.7 14 17.9 20.6 12 17.4 6.1 20.6 7.3 14 2.5 9.4 9.1 8.5 12 2.5"/></svg>
                  ละลายน้ำ (${cntWater})
                </button>
                <button type="button" class="dz-chip${state.catFilter === 'fat' ? ' is-active' : ''}" data-cat="fat">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2.3" stroke-linejoin="round"><path d="M12 20.5s-7.5-4.8-9-9.5A5.2 5.2 0 0 1 12 6a5.2 5.2 0 0 1 9 5c-1.5 4.7-9 9.5-9 9.5Z"/></svg>
                  ละลายไขมัน (${cntFat})
                </button>
                <button type="button" class="dz-chip${state.catFilter === 'mineral' ? ' is-active' : ''}" data-cat="mineral">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2.3" stroke-linejoin="round"><polygon points="12 2.5 20.5 7.3 20.5 16.7 12 21.5 3.5 16.7 3.5 7.3"/></svg>
                  แร่ธาตุ (${cntMin})
                </button>
                <button type="button" class="dz-chip${state.catFilter === 'macro' ? ' is-active' : ''}" data-cat="macro">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2.3" stroke-linejoin="round"><polygon points="12 2.5 21.5 12 12 21.5 2.5 12"/></svg>
                  สารอาหารหลัก (${cntMacro})
                </button>
              </div>
              ${state.organFilter ? `<div class="dz-organ-badge"><span>กรองอวัยวะ:</span><strong>${esc(ORGANS[state.organFilter].name)}</strong><button type="button" data-clear-organ="1">✕</button></div>` : ''}
            </section>
          ` : ''}

          ${state.view === 'map' ? `
            <main class="dz-main">
              <div class="dz-card dz-map-box">
                <div class="dz-map-top">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                    <span class="dz-sec-label">TAN X-Ray Attack Map</span>
                    <span class="dz-mode-tag ${isTox ? 'is-tox' : 'is-def'}">${isTox ? 'โหมด: เกิน (Toxicity — ตัวมีป้าย TOX! ออกสอบบ่อย)' : 'โหมด: ขาด (Deficiency)'}</span>
                  </div>
                  <button type="button" class="dz-link-btn" data-reset-map="1">รีเซ็ตมุมมอง</button>
                </div>
                <div class="dz-stage">
                  <div class="dz-poke-col">${leftPokes}</div>
                  <div class="dz-ida-col">
                    ${idaXraySVG()}
                    <div class="dz-organ-pills">
                      ${Object.entries(ORGANS).map(([k, o]) => {
                        const cls = state.organFilter === k ? ' is-picked' : (!state.organFilter && curOrgans.includes(k) ? ' is-hit' : '');
                        return `<button type="button" class="dz-org-pill${cls}" data-organ-pill="${esc(k)}">${esc(o.name)}</button>`;
                      }).join('')}
                    </div>
                  </div>
                  <div class="dz-poke-col">${rightPokes}</div>
                </div>
              </div>

              <div class="dz-card dz-detail-box">
                <div class="dz-det-head">
                  ${framedPokeSVG(displayArt, activeN.cat, 90)}
                  <div style="min-width:0;flex:1">
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                      <span class="dz-mono" style="font-size:11px">${esc(displayPoke)}</span>
                      <span class="dz-mode-tag ${isTox ? 'is-tox' : 'is-def'}">${isTox ? 'Toxicity (เกิน)' : 'Deficiency (ขาด)'}</span>
                    </div>
                    <h2 class="dz-det-title">${esc(displayLabel)} <span class="dz-det-sub">· ${esc(activeN.thName)}</span></h2>
                    <div class="dz-det-dis${isTox ? ' is-tox' : ''}">${esc(curDisease)}</div>
                  </div>
                </div>
                <div class="dz-subtabs">
                  <button type="button" class="dz-btn${state.detailTab === 'overview' ? ' is-active' : ''}" data-dtab="overview">${isTox ? 'อาการพิษ & แล็บ' : 'อาการขาด & ภาพคนไข้'}</button>
                  <button type="button" class="dz-btn${state.detailTab === 'exam' ? ' is-active' : ''}" data-dtab="exam">ข้อสอบที่เคยออก (${activeN.exams.length})</button>
                </div>
                ${detailBody}
              </div>
            </main>
          ` : ''}

          ${state.view === 'diff' ? `
            <section class="dz-card dz-diff-wrap">
              <div style="margin-bottom:10px">
                <h2 style="margin:0 0 2px;font-size:15px;font-weight:800">โซนคู่เทียบแยกโรค (High-Yield Differential Pairs)</h2>
                <p class="dz-subtxt">กดเลือกคู่ที่ข้อสอบ NL1/NL2 ออกเทียบกันซ้ำตลอด เพื่อดูจุดตัดและกับดักข้อสอบ</p>
              </div>
              <div class="dz-filters" style="margin-bottom:12px">
                ${DIFF_PAIRS.map(p => `<button type="button" class="dz-chip${state.selectedDiffId === p.id ? ' is-active' : ''}" data-diff="${esc(p.id)}">${esc(p.title)}</button>`).join('')}
              </div>
              <div class="dz-diff-head-grid">
                <div class="dz-card dz-diff-actor" style="border-left-color:${curDiff.left.accent}">
                  ${framedPokeSVG(curDiff.left.art, curDiff.left.cat, 76)}
                  <div>
                    <div class="dz-mono">${esc(curDiff.left.poke)}</div>
                    <div style="font-size:14px;font-weight:800">${esc(curDiff.left.name)}</div>
                  </div>
                </div>
                <div class="dz-card dz-diff-actor" style="border-left-color:${curDiff.right.accent}">
                  ${framedPokeSVG(curDiff.right.art, curDiff.right.cat, 76)}
                  <div>
                    <div class="dz-mono">${esc(curDiff.right.poke)}</div>
                    <div style="font-size:14px;font-weight:800">${esc(curDiff.right.name)}</div>
                  </div>
                </div>
              </div>
              <div class="dz-table-wrap">
                <table class="dz-table">
                  <thead>
                    <tr>
                      <th style="width:24%">จุดเทียบ (${esc(curDiff.badge)})</th>
                      <th style="width:38%;color:${curDiff.left.accent}">${esc(curDiff.left.name)}</th>
                      <th style="width:38%;color:${curDiff.right.accent}">${esc(curDiff.right.name)}</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${curDiff.rows.map(r => `<tr><td style="font-weight:700;color:var(--dz-muted)">${esc(r.label)}</td><td>${esc(r.l)}</td><td>${esc(r.r)}</td></tr>`).join('')}
                  </tbody>
                </table>
              </div>
              <div class="dz-trap"><strong style="color:#d97706">จุดหลอกข้อสอบ:</strong> ${esc(curDiff.trap)}</div>
            </section>
          ` : ''}

          ${state.view === 'dex' ? `
            <section class="dz-card dz-diff-wrap">
              <div style="margin-bottom:12px">
                <h2 style="margin:0 0 2px;font-size:15px;font-weight:800">Defizuzy National Dex (${totalN} ตัว · วิตามินครบ 13/13)</h2>
                <p class="dz-subtxt">กดการ์ดเพื่อกลับไปดูจุดโจมตีบนตัว TAN X-Ray</p>
              </div>
              <div class="dz-dex-grid">
                ${filtered.map(n => `
                  <button type="button" class="dz-card dz-dex-card" data-dex-pick="${esc(n.id)}">
                    ${framedPokeSVG(n.art, n.cat, 86)}
                    <div class="dz-mono">${esc(n.num)} ${esc(n.poke)}</div>
                    <div style="font-size:13px;font-weight:800">${esc(n.name)}</div>
                    <div style="font-size:11.5px;font-weight:600;color:${isTox ? '#e11d48' : 'var(--dz-accent)'}">${esc(isTox ? n.toxicity.disease : n.disease)}</div>
                    <span class="dz-pill">${esc(n.catLabel)}</span>
                  </button>
                `).join('')}
              </div>
            </section>
          ` : ''}
        </div>
      `;

      // Highlight organs & draw animated beams on TAN SVG
      const idaSvg = container.querySelector('#dzIdaSvg');
      if (idaSvg) {
        const hlSet = state.organFilter ? new Set([state.organFilter]) : new Set(curOrgans);
        idaSvg.querySelectorAll('.dz-organ').forEach(el => {
          const k = el.getAttribute('data-organ');
          if (hlSet.has(k)) {
            el.setAttribute('filter', 'url(#dzGlow)');
            el.classList.add('dz-pulse');
            el.style.opacity = '1';
          } else {
            el.removeAttribute('filter');
            el.classList.remove('dz-pulse');
            el.style.opacity = '0.35';
          }
          el.onclick = () => {
            state.organFilter = (state.organFilter === k) ? null : k;
            render();
          };
        });

        const beams = idaSvg.querySelector('#dzBeams');
        if (beams && !state.organFilter && activeN) {
          const startX = activeN.side === 'left' ? 4 : 276;
          const startY = activeN.side === 'left' ? 210 : 220;
          const beamColor = isTox ? '#ef4444' : activeN.color;
          let bHtml = '';
          curOrgans.forEach(orgKey => {
            const o = ORGANS[orgKey];
            if (!o) return;
            const cx = activeN.side === 'left' ? (o.x - 56) : (o.x + 56);
            const cy = (startY + o.y) / 2 - 18;
            bHtml += `<path d="M ${startX},${startY} Q ${cx},${cy} ${o.x},${o.y}" fill="none" stroke="${beamColor}" stroke-width="2.4" stroke-linecap="round" opacity="0.88" class="dz-beam"/>`;
            bHtml += `<circle cx="${o.x}" cy="${o.y}" r="10" fill="none" stroke="${beamColor}" stroke-width="1.8" class="dz-pulse"/>`;
          });
          beams.innerHTML = bHtml;
        }
      }

      // Bind all events
      container.querySelectorAll('[data-view]').forEach(b => {
        b.onclick = () => { state.view = b.getAttribute('data-view'); render(); };
      });
      container.querySelectorAll('[data-mode]').forEach(b => {
        b.onclick = () => { state.mode = b.getAttribute('data-mode'); state.organFilter = null; render(); };
      });
      container.querySelectorAll('[data-cat]').forEach(b => {
        b.onclick = () => { state.catFilter = b.getAttribute('data-cat'); render(); };
      });
      container.querySelectorAll('[data-pick-n]').forEach(b => {
        b.onclick = () => {
          state.selectedId = b.getAttribute('data-pick-n');
          state.selectedEvoIdx = 0;
          state.organFilter = null;
          render();
        };
      });
      container.querySelectorAll('[data-dex-pick]').forEach(b => {
        b.onclick = () => {
          state.selectedId = b.getAttribute('data-dex-pick');
          state.selectedEvoIdx = 0;
          state.view = 'map';
          render();
        };
      });
      container.querySelectorAll('[data-organ-pill]').forEach(b => {
        b.onclick = () => {
          const k = b.getAttribute('data-organ-pill');
          state.organFilter = (state.organFilter === k) ? null : k;
          render();
        };
      });
      const clrOrg = container.querySelector('[data-clear-organ]');
      if (clrOrg) clrOrg.onclick = () => { state.organFilter = null; render(); };
      const rstMap = container.querySelector('[data-reset-map]');
      if (rstMap) rstMap.onclick = () => { state.catFilter = 'all'; state.organFilter = null; render(); };

      container.querySelectorAll('[data-dtab]').forEach(b => {
        b.onclick = () => { state.detailTab = b.getAttribute('data-dtab'); render(); };
      });
      container.querySelectorAll('[data-evo]').forEach(b => {
        b.onclick = () => { state.selectedEvoIdx = Number(b.getAttribute('data-evo')); render(); };
      });
      container.querySelectorAll('[data-ans]').forEach(b => {
        b.onclick = () => { state.answered[activeN.id] = b.getAttribute('data-ans'); render(); };
      });
      container.querySelectorAll('[data-diff]').forEach(b => {
        b.onclick = () => { state.selectedDiffId = b.getAttribute('data-diff'); render(); };
      });
      const docBtn = container.querySelector('[data-open-doc]');
      if (docBtn) {
        docBtn.onclick = () => {
          const cid = docBtn.getAttribute('data-open-doc');
          if (opts.onOpenPatient) opts.onOpenPatient(cid);
          else location.hash = '#/doctor';
        };
      }
      const knBtn = container.querySelector('[data-go-kissnie]');
      if (knBtn) {
        knBtn.onclick = () => { location.hash = '#/kissnie'; };
      }
    }

    /* owner draft: dzHoverCard — เลื่อนเมาส์แตะวิตามิน/แร่ธาตุ ขึ้นหน้าต่างเล็กสรุปทันที (แบบ The Bone / Single / TEN) */
    if (opts.hoverCard && !container.__dzHoverBound) {
      container.__dzHoverBound = true;
      let hc = document.getElementById('dzHoverCardGlobal');
      if (!hc) {
        hc = document.createElement('div');
        hc.id = 'dzHoverCardGlobal';
        hc.className = 'dz-hover-card';
        hc.setAttribute('aria-hidden', 'true');
        document.body.appendChild(hc);
      }
      let hovId = null;
      const hide = () => { hovId = null; hc.classList.remove('show'); };
      const show = (n) => {
        const isTox = state.mode === 'tox' && !!n.toxicity;
        const disease = isTox ? n.toxicity.disease : n.disease;
        const sym = (isTox ? n.toxicity.symptoms : n.symptoms) || [];
        const labs = isTox ? n.toxicity.labs : n.labs;
        const organs = ((isTox ? n.toxicity.organs : n.organs) || []).map(k => ORGANS[k] ? ORGANS[k].name : k);
        hc.style.borderColor = isTox ? 'rgba(248,113,113,0.8)' : (n.color || '#5eead4');
        hc.innerHTML = `
          <div class="dz-hc-head">
            <div class="dz-hc-ic">${framedPokeSVG(n.art, n.cat, 40)}</div>
            <div style="min-width:0;flex:1;">
              <div class="dz-hc-tags">
                <span class="dz-hc-tag">${esc(n.catLabel || n.cat)}</span>
                <span class="dz-hc-tag ${isTox ? 'is-tox' : 'is-def'}">${isTox ? 'เป็นพิษ (เกิน)' : 'ขาด'}</span>
              </div>
              <div class="dz-hc-title">${esc(n.name)}${n.thName ? ` <span>· ${esc(n.thName)}</span>` : ''}</div>
            </div>
          </div>
          <div class="dz-hc-sec dis"><div class="dz-hc-lbl" style="color:${isTox ? '#fca5a5' : '#7dd3fc'};">${isTox ? 'ภาวะเป็นพิษ' : 'โรคจากการขาด'}</div><div>${esc(disease)}</div>${organs.length ? `<div class="dz-hc-org">อวัยวะ: ${esc(organs.join(' · '))}</div>` : ''}</div>
          ${sym.length ? `<div class="dz-hc-sec sym"><div class="dz-hc-lbl" style="color:#5eead4;">อาการเด่น</div><ul>${sym.slice(0, 3).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
          ${labs ? `<div class="dz-hc-sec lab"><div class="dz-hc-lbl" style="color:#fcd34d;">Lab</div><div>${esc(labs)}</div></div>` : ''}
          ${!isTox && n.activeNote ? `<div class="dz-hc-sec act"><div class="dz-hc-lbl" style="color:#c4b5fd;">รูปออกฤทธิ์ / จุดจำ</div><div>${esc(n.activeNote)}</div></div>` : ''}
          <div class="dz-hc-foot"><span>${esc(n.poke || '')} ${esc(n.num || '')}</span><span>คลิกเพื่อเปิดรายละเอียดเต็ม</span></div>`;
        hc.classList.add('show');
      };
      container.addEventListener('mouseover', (e) => {
        if (e.pointerType === 'touch') return;
        const elx = e.target.closest('[data-pick-n], [data-dex-pick]');
        const id = elx ? (elx.getAttribute('data-pick-n') || elx.getAttribute('data-dex-pick')) : null;
        if (id === hovId) return;
        if (!id) { hide(); return; }
        const n = NUTRIENTS.find(x => x.id === id);
        if (!n) { hide(); return; }
        hovId = id;
        show(n);
      });
      container.addEventListener('mouseleave', hide);
      container.addEventListener('click', hide, true);
      container.addEventListener('scroll', hide, { passive: true, capture: true });
    }

    render();
  }

  window.DEFIZUZY_VIEW = { renderDefizuzyPage };
})();
