/* =========================================================================
   ARIEL_DATA — Medical Parasitology Complete Visual Mnemonic Dataset
   34 Parasites from data/kt-parasit.md (Boxes 1–14) + data/b4.md (Box 28)
   Pokemon-style cute minimalist SVG icons (solid round black eyes, no highlight)
   ========================================================================= */
(function () {
  'use strict';

  // Helper: cute solid round black eyes (NO white highlight!)
  const EYES = (lx, rx, y, r) =>
    `<circle cx="${lx}" cy="${y}" r="${r}" fill="#0f172a"/><circle cx="${rx}" cy="${y}" r="${r}" fill="#0f172a"/>`;
  const SMILE = (x, y, w) =>
    `<path d="M${x - w},${y} Q${x},${y + w * 1.1} ${x + w},${y}" fill="none" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round"/>`;

  const ICON_INNER = {
    // === ♥ INTESTINAL NEMATODES (6) ===
    ascaris:
      '<ellipse cx="32" cy="32" rx="18" ry="22" fill="#b45309" stroke="#f59e0b" stroke-width="4.5" stroke-dasharray="4 2.5"/>' +
      '<ellipse cx="32" cy="32" rx="13" ry="17" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
      '<circle cx="32" cy="33" r="9.5" fill="#fbbf24"/>' +
      EYES(28.5, 35.5, 31.5, 2.2) + SMILE(32, 35.5, 2.4),

    capillaria:
      '<path d="M16,28 C16,18 24,18 32,21 C40,18 48,18 48,28 C48,38 40,46 32,43 C24,46 16,38 16,28 Z" fill="#fcd34d" stroke="#b45309" stroke-width="2.2"/>' +
      '<rect x="12" y="25" width="4.5" height="10" rx="2" fill="#fef3c7" stroke="#92400e" stroke-width="1.4"/>' +
      '<rect x="47.5" y="25" width="4.5" height="10" rx="2" fill="#fef3c7" stroke="#92400e" stroke-width="1.4"/>' +
      '<path d="M22,23 L22,40 M28,22 L28,41 M36,22 L36,41 M42,23 L42,40" stroke="#d97706" stroke-width="1" opacity="0.55"/>' +
      EYES(27.5, 36.5, 29.5, 2.3) + SMILE(32, 34, 2.5),

    hookworm:
      '<ellipse cx="32" cy="32" rx="21" ry="15" fill="#e0f2fe" fill-opacity="0.28" stroke="#7dd3fc" stroke-width="2.2"/>' +
      '<circle cx="24" cy="29" r="5.5" fill="#fbcfe8"/><circle cx="32" cy="26" r="5.5" fill="#f9a8d4"/>' +
      '<circle cx="40" cy="29" r="5.5" fill="#fbcfe8"/><circle cx="28" cy="36" r="5.5" fill="#f472b6"/>' +
      '<circle cx="36" cy="36" r="5.5" fill="#f9a8d4"/>' +
      EYES(28, 36, 30.5, 2.3) + SMILE(32, 34.8, 2.3),

    strongyloides:
      '<path d="M16,42 C12,26 24,14 38,16 C50,18 52,32 42,40 C34,46 26,44 22,50" fill="none" stroke="#5eead4" stroke-width="7.5" stroke-linecap="round"/>' +
      '<path d="M22,50 L18,54 M22,50 L26,54" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>' +
      '<ellipse cx="42" cy="32" rx="4.5" ry="3.2" fill="#fde047" stroke="#b45309" stroke-width="1"/>' +
      '<circle cx="20" cy="26" r="6" fill="#99f6e4"/>' +
      EYES(18, 22.8, 25, 1.9) + SMILE(20.4, 28, 1.6),

    trichuris:
      '<ellipse cx="32" cy="32" rx="20" ry="12.5" fill="#c2410c" stroke="#fb923c" stroke-width="2.2"/>' +
      '<ellipse cx="32" cy="32" rx="15" ry="9" fill="#fed7aa"/>' +
      '<circle cx="11.5" cy="32" r="4.5" fill="#fef9c3" stroke="#d97706" stroke-width="1.5"/>' +
      '<circle cx="52.5" cy="32" r="4.5" fill="#fef9c3" stroke="#d97706" stroke-width="1.5"/>' +
      EYES(27.5, 36.5, 31, 2.3) + SMILE(32, 35, 2.5),

    enterobius:
      '<path d="M18,16 L18,48 C38,48 48,40 48,32 C48,24 38,16 18,16 Z" fill="#e0f2fe" fill-opacity="0.88" stroke="#38bdf8" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M25,24 C34,24 38,28 38,32 C38,36 34,40 25,40" fill="none" stroke="#7dd3fc" stroke-width="4" stroke-linecap="round"/>' +
      EYES(27.5, 35.5, 30.5, 2.3) + SMILE(31.5, 34.5, 2.3),

    // === ◆ TISSUE & BLOOD NEMATODES (5) ===
    wuchereria:
      '<path d="M12,42 C18,22 30,18 38,28 C44,36 52,32 54,20" fill="none" stroke="#c084fc" stroke-width="9" stroke-linecap="round" opacity="0.35"/>' +
      '<path d="M14,42 C18,22 30,18 38,28 C44,36 50,32 52,22" fill="none" stroke="#f472b6" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="16" cy="38" r="6" fill="#fbcfe8"/>' +
      EYES(14, 18.5, 37.5, 1.8) + SMILE(16.2, 40.2, 1.5),

    brugia:
      '<path d="M12,42 C18,20 32,16 40,28 C46,37 52,34 54,22" fill="none" stroke="#38bdf8" stroke-width="9" stroke-linecap="round" opacity="0.32"/>' +
      '<path d="M14,42 C18,20 32,16 40,28 C46,37 50,34 52,24" fill="none" stroke="#60a5fa" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="51" cy="24" r="2.6" fill="#fde047"/><circle cx="54" cy="18" r="2.6" fill="#fde047"/>' +
      '<circle cx="16" cy="38" r="6" fill="#bae6fd"/>' +
      EYES(14, 18.5, 37.5, 1.8) + SMILE(16.2, 40.2, 1.5),

    gnathostoma:
      '<path d="M26,28 C20,40 28,52 44,48 C50,46 50,38 42,38" fill="none" stroke="#fb7185" stroke-width="8" stroke-linecap="round"/>' +
      '<ellipse cx="28" cy="22" rx="13" ry="10" fill="#fda4af" stroke="#e11d48" stroke-width="2"/>' +
      '<path d="M17,18 L13,15 M21,14 L19,10 M35,14 L37,10 M39,18 L43,15" stroke="#fde047" stroke-width="2" stroke-linecap="round"/>' +
      EYES(23.5, 32.5, 22, 2.3) + SMILE(28, 26, 2.3),

    trichinella:
      '<ellipse cx="32" cy="32" rx="22" ry="17" fill="#fca5a5" fill-opacity="0.28" stroke="#fb7185" stroke-width="2.4"/>' +
      '<path d="M22,36 C18,24 28,18 38,22 C46,26 44,38 34,40 C26,41 24,33 30,29 C35,26 38,31 35,34" fill="none" stroke="#fde047" stroke-width="4.8" stroke-linecap="round"/>' +
      EYES(27.5, 36.5, 30, 2.2) + SMILE(32, 34, 2.2),

    angiostrongylus:
      '<path d="M16,46 C14,24 28,12 44,18 C54,22 50,38 38,40 C30,41 28,48 36,52" fill="none" stroke="#f8fafc" stroke-width="7.5" stroke-linecap="round"/>' +
      '<path d="M16,46 C14,24 28,12 44,18 C54,22 50,38 38,40" fill="none" stroke="#ef4444" stroke-width="3.2" stroke-dasharray="5 4" stroke-linecap="round"/>' +
      '<circle cx="44" cy="18" r="6.5" fill="#fecaca" stroke="#ef4444" stroke-width="1.5"/>' +
      EYES(41.8, 46.2, 17.5, 1.9) + SMILE(44, 20.4, 1.6),

    // === ★ TREMATODES / FLUKES (4) ===
    ov:
      '<path d="M32,12 C21,16 17,28 19,39 C21,48 26,52 32,52 C38,52 43,48 45,39 C47,28 43,16 32,12 Z" fill="#fcd34d" stroke="#b45309" stroke-width="2.2"/>' +
      '<path d="M23,19 Q32,15 41,19" fill="none" stroke="#92400e" stroke-width="2.4" stroke-linecap="round"/>' +
      '<circle cx="32" cy="53.5" r="2.5" fill="#b45309"/>' +
      EYES(27.5, 36.5, 32, 2.4) + SMILE(32, 36.5, 2.5),

    paragonimus:
      '<ellipse cx="32" cy="33" rx="18" ry="21" fill="#fb923c" stroke="#9a3412" stroke-width="2.4"/>' +
      '<path d="M21,17 Q32,12 43,17" fill="none" stroke="#fef3c7" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M24,51 Q32,56 40,51" fill="none" stroke="#7c2d12" stroke-width="3.5" stroke-linecap="round"/>' +
      EYES(26.5, 37.5, 32, 2.6) + SMILE(32, 37, 2.8),

    fasciola_buski:
      '<path d="M32,10 C20,16 14,28 16,40 C18,50 25,54 32,54 C39,54 46,50 48,40 C50,28 44,16 32,10 Z" fill="#fda4af" stroke="#be123c" stroke-width="2.2"/>' +
      '<circle cx="32" cy="18" r="3.2" fill="#ffe4e6" stroke="#be123c" stroke-width="1.3"/>' +
      '<circle cx="32" cy="27" r="4" fill="#ffe4e6" stroke="#be123c" stroke-width="1.3"/>' +
      EYES(26, 38, 35, 2.5) + SMILE(32, 40, 2.6),

    schistosoma:
      '<ellipse cx="30" cy="32" rx="15" ry="20" fill="#fde047" stroke="#ca8a04" stroke-width="2.2"/>' +
      '<polygon points="44,34 56,37 44,41" fill="#ca8a04"/>' +
      '<polygon points="27,51 30,58 33,51" fill="#ca8a04"/>' +
      EYES(25.5, 34.5, 30, 2.4) + SMILE(30, 35, 2.4),

    // === △ CESTODES / TAPEWORMS (3) ===
    taenia_sag:
      '<rect x="14" y="13" width="36" height="38" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>' +
      '<line x1="32" y1="16" x2="32" y2="48" stroke="#475569" stroke-width="2.4"/>' +
      '<path d="M32,20 L20,18 M32,20 L44,18 M32,26 L19,25 M32,26 L45,25 M32,32 L19,32 M32,32 L45,32 M32,38 L20,39 M32,38 L44,39 M32,44 L22,46 M32,44 L42,46" stroke="#475569" stroke-width="1.6" stroke-linecap="round"/>' +
      EYES(26, 38, 31, 2.5) + SMILE(32, 36, 2.6),

    taenia_sol:
      '<circle cx="32" cy="33" r="19" fill="#38bdf8" fill-opacity="0.28" stroke="#7dd3fc" stroke-width="2.4"/>' +
      '<circle cx="32" cy="35" r="9.5" fill="#fde68a" stroke="#d97706" stroke-width="2"/>' +
      '<path d="M25,22 L28,26 M32,20 L32,25 M39,22 L36,26" stroke="#fb7185" stroke-width="2.2" stroke-linecap="round"/>' +
      EYES(28.5, 35.5, 34.5, 2.1) + SMILE(32, 38.2, 2.2),

    hymenolepis:
      '<circle cx="32" cy="32" r="20" fill="#e2e8f0" fill-opacity="0.26" stroke="#94a3b8" stroke-width="2.2"/>' +
      '<circle cx="32" cy="32" r="12" fill="#d9f99d" stroke="#65a30d" stroke-width="2"/>' +
      '<path d="M20,32 Q14,24 18,18 M44,32 Q50,24 46,18" fill="none" stroke="#bef264" stroke-width="1.8" stroke-linecap="round"/>' +
      EYES(28, 36, 31, 2.3) + SMILE(32, 35.5, 2.3),

    // === □ PROTOZOA (13) ===
    ehistolytica:
      '<path d="M18,22 C12,26 12,38 19,43 C24,48 36,52 44,46 C52,41 54,28 46,21 C40,14 26,15 18,22 Z" fill="#e9d5ff" stroke="#a855f7" stroke-width="2.4"/>' +
      '<circle cx="24" cy="39" r="4.2" fill="#ef4444"/><circle cx="38" cy="40" r="3.8" fill="#dc2626"/>' +
      EYES(26.5, 37.5, 28.5, 2.6) + SMILE(32, 33, 2.6),

    giardia:
      '<path d="M32,12 C19,12 15,24 18,35 C21,44 27,50 32,53 C37,50 43,44 46,35 C49,24 45,12 32,12 Z" fill="#99f6e4" stroke="#0d9488" stroke-width="2.4"/>' +
      '<path d="M18,30 L10,36 M46,30 L54,36 M22,42 L14,50 M42,42 L50,50 M30,52 L28,60 M34,52 L36,60" stroke="#2dd4bf" stroke-width="2" stroke-linecap="round"/>' +
      '<circle cx="25.5" cy="25" r="5" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.3"/>' +
      '<circle cx="38.5" cy="25" r="5" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.3"/>' +
      EYES(25.5, 38.5, 25, 2.5) + '<path d="M25,35 Q32,41 39,35" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>',

    balantidium_blasto:
      '<ellipse cx="32" cy="32" rx="17" ry="20" fill="#bae6fd" stroke="#0284c7" stroke-width="2.4" stroke-dasharray="3 2.2"/>' +
      '<path d="M24,38 C22,32 28,30 34,34 C38,37 36,44 30,44 C26,44 25,41 24,38 Z" fill="#a855f7" opacity="0.65"/>' +
      EYES(26.5, 37.5, 26, 2.5) + SMILE(32, 30.5, 2.5),

    crypto:
      '<circle cx="32" cy="32" r="18" fill="#f43f5e" stroke="#fda4af" stroke-width="2.6"/>' +
      '<circle cx="32" cy="32" r="13.5" fill="#ffe4e6"/>' +
      '<path d="M22,25 Q26,22 29,25 M35,25 Q38,22 42,25 M23,39 Q27,42 30,39 M34,39 Q38,42 41,39" fill="none" stroke="#e11d48" stroke-width="2.4" stroke-linecap="round"/>' +
      EYES(27.5, 36.5, 31.5, 2.4) + SMILE(32, 35.5, 2.4),

    cyclospora:
      '<circle cx="32" cy="32" r="20" fill="#38bdf8" fill-opacity="0.3" stroke="#7dd3fc" stroke-width="3.2"/>' +
      '<circle cx="32" cy="32" r="14" fill="#e0f2fe" stroke="#0ea5e9" stroke-width="2"/>' +
      EYES(27, 37, 30.5, 2.6) + SMILE(32, 35.5, 2.6),

    microsporidia:
      '<ellipse cx="32" cy="32" rx="14" ry="18" fill="#f472b6" stroke="#fbcfe8" stroke-width="2.2"/>' +
      '<rect x="18" y="29" width="28" height="6" rx="2" fill="#fde047" stroke="#ca8a04" stroke-width="1.2"/>' +
      EYES(27.5, 36.5, 24.5, 2.2) + SMILE(32, 39.5, 2.2),

    pfalciparum:
      '<circle cx="32" cy="32" r="20" fill="#fca5a5" stroke="#dc2626" stroke-width="2.4"/>' +
      '<circle cx="24" cy="27" r="5" fill="none" stroke="#4f46e5" stroke-width="2.2"/><circle cx="21" cy="23" r="2" fill="#be123c"/>' +
      '<circle cx="40" cy="27" r="5" fill="none" stroke="#4f46e5" stroke-width="2.2"/><circle cx="43" cy="23" r="2" fill="#be123c"/>' +
      EYES(27, 37, 36, 2.4) + SMILE(32, 40.5, 2.4),

    pvivax:
      '<circle cx="32" cy="32" r="22" fill="#fecdd3" stroke="#f43f5e" stroke-width="2.2"/>' +
      '<path d="M22,22 C28,16 38,18 42,24 C45,30 40,36 32,34 C24,36 19,28 22,22 Z" fill="#a78bfa" fill-opacity="0.6" stroke="#7c3aed" stroke-width="1.6"/>' +
      '<circle cx="48" cy="16" r="6" fill="#fde047" stroke="#b45309" stroke-width="1.5"/>' +
      EYES(27, 37, 32, 2.5) + SMILE(32, 37, 2.6),

    pmalariae:
      '<circle cx="32" cy="32" r="20" fill="#fca5a5" stroke="#e11d48" stroke-width="2.4"/>' +
      '<rect x="13" y="26" width="38" height="12" rx="4" fill="#8b5cf6" stroke="#4c1d95" stroke-width="1.6"/>' +
      EYES(26.5, 37.5, 31.5, 2.5) + '<path d="M29,35 Q32,37.5 35,35" fill="none" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round"/>',

    leishmania:
      '<circle cx="32" cy="32" r="21" fill="#c4b5fd" fill-opacity="0.28" stroke="#a78bfa" stroke-width="2"/>' +
      '<ellipse cx="32" cy="32" rx="12" ry="15" fill="#fde68a" stroke="#d97706" stroke-width="2.2"/>' +
      '<line x1="27" y1="39" x2="37" y2="39" stroke="#7c3aed" stroke-width="3" stroke-linecap="round"/>' +
      EYES(28, 36, 29, 2.3) + SMILE(32, 33.5, 2.2),

    toxoplasma:
      '<path d="M46,16 C28,14 16,26 18,44 C20,49 26,49 30,44 C26,34 32,26 44,24 C48,23 50,17 46,16 Z" fill="#5eead4" stroke="#0d9488" stroke-width="2.4"/>' +
      EYES(25.5, 32.5, 31.5, 2.3) + SMILE(29, 36, 2.1),

    trichomonas:
      '<path d="M32,14 C21,16 17,28 21,40 C24,47 28,50 32,52 C36,50 40,47 43,40 C47,28 43,16 32,14 Z" fill="#a7f3d0" stroke="#059669" stroke-width="2.2"/>' +
      '<path d="M42,18 Q50,24 44,30 Q50,36 43,42" fill="none" stroke="#34d399" stroke-width="2.8" stroke-linecap="round"/>' +
      '<path d="M28,14 L22,8 M32,14 L32,7 M36,14 L42,8 M32,52 L32,59" stroke="#34d399" stroke-width="2" stroke-linecap="round"/>' +
      EYES(27.5, 36.5, 30.5, 2.5) + SMILE(32, 35.5, 2.5),

    amoeba_free:
      '<polygon points="32,10 42,16 52,24 48,38 52,48 38,52 24,52 12,44 16,30 14,18 24,14" fill="#c4b5fd" fill-opacity="0.32" stroke="#c084fc" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<polygon points="32,18 44,26 41,42 23,42 20,26" fill="#fef08a" stroke="#ca8a04" stroke-width="2.2" stroke-linejoin="round"/>' +
      EYES(27.5, 36.5, 30.5, 2.4) + SMILE(32, 35, 2.3),

    // === ⬡ ECTOPARASITES / ARTHROPODS (3) ===
    scabies:
      '<circle cx="32" cy="33" r="15" fill="#fde68a" stroke="#b45309" stroke-width="2.4"/>' +
      '<path d="M18,26 L10,20 M17,33 L9,33 M19,40 L12,46 M46,26 L54,20 M47,33 L55,33 M45,40 L52,46" stroke="#d97706" stroke-width="2.6" stroke-linecap="round"/>' +
      EYES(27, 37, 31, 2.6) + SMILE(32, 36, 2.6),

    lice:
      '<ellipse cx="32" cy="36" rx="15" ry="12" fill="#e2e8f0" stroke="#64748b" stroke-width="2.2"/>' +
      '<circle cx="32" cy="21" r="7" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>' +
      '<path d="M18,30 C10,24 10,16 17,18 M46,30 C54,24 54,16 47,18 M17,38 L10,42 M47,38 L54,42 M20,44 L14,50 M44,44 L50,50" fill="none" stroke="#94a3b8" stroke-width="2.6" stroke-linecap="round"/>' +
      EYES(28.5, 35.5, 21, 2.1) + SMILE(32, 36, 2.5),

    paederus:
      '<ellipse cx="32" cy="20" rx="7" ry="6" fill="#1e293b" stroke="#94a3b8" stroke-width="1.4"/>' +
      '<ellipse cx="32" cy="31" rx="8.5" ry="7.5" fill="#fb923c" stroke="#ea580c" stroke-width="1.6"/>' +
      '<ellipse cx="32" cy="44" rx="7.5" ry="9" fill="#1e293b" stroke="#fb923c" stroke-width="1.8"/>' +
      '<path d="M24,28 L14,24 M40,28 L50,24 M23,36 L13,38 M41,36 L51,38 M25,46 L16,52 M39,46 L48,52" stroke="#fb923c" stroke-width="2" stroke-linecap="round"/>' +
      '<circle cx="29" cy="19" r="2" fill="#fde047"/><circle cx="35" cy="19" r="2" fill="#fde047"/>' +
      EYES(29, 35, 19, 1.3)
  };

  const GROUP_META = {
    nema_gi:  { sym: '♥', label: 'Intestinal Nematodes', short: 'พยาธิตัวกลมลำไส้', color: '#5eead4' },
    nema_tis: { sym: '◆', label: 'Tissue & Blood Nematodes', short: 'ตัวกลมเนื้อเยื่อ/เลือด', color: '#f472b6' },
    trematode:{ sym: '★', label: 'Trematodes (Flukes)', short: 'พยาธิใบไม้', color: '#fbbf24' },
    cestode:  { sym: '△', label: 'Cestodes (Tapeworms)', short: 'พยาธิตัวตืด', color: '#fb923c' },
    protozoa: { sym: '□', label: 'Protozoa', short: 'โปรโตซัว', color: '#a78bfa' },
    ecto:     { sym: '⬡', label: 'Ectoparasites', short: 'แมลง/ไร/เหา/หิด', color: '#38bdf8' }
  };

  // 34 High-Yield Parasites from kt-parasit.md (Boxes 1–14) & b4.md (Box 28)
  const CARDS = [
    // ==================== LEFT WING: HELMINTHS (18) ====================
    // ♥ Intestinal Nematodes (6)
    { id:'ascaris', wing:'left', group:'nema_gi', layer:'gi', organs:['gi','lung'], drugKey:'albendazole', specials:['exam'],
      x:210, y:248, bx:106, by:132, icon:'ascaris', color:'#f59e0b', exam:'Par/1 (MDCU)', ref:'#/kt-parasit/1', refLabel:'kt-parasit กล่อง 1',
      short:'Ascaris lumbricoides', sub:'ไข่ 3 ชั้น · Loeffler · ยาวเป็นฟุต', title:'Ascaris lumbricoides (พยาธิไส้เดือน)',
      stage:'Diagnostic: Fertilized egg (3 ชั้น ติดสีน้ำดี เปลือกขรุขระ) / Larva ใน sputum · Infective: Embryonated egg',
      route:'กิน Embryonated egg จากผักล้างไม่สะอาด / ดินปนเปื้อน (Fecal–oral / STH)',
      organ:'ปอด (Loeffler) · ลำไส้เล็ก (Jejunum/Ileum) · ท่อน้ำดี',
      sign:'ระยะ Larva ไชปอด = Loeffler syndrome (ไข้ ไอแห้ง wheeze + eosinophilia ตรวจ sputum เจอ larva ไม่เจอไข่) · ตัวแก่ยาวเป็นฟุต → ลำไส้อุดตัน, ท่อน้ำดีอุดตัน, pancreatitis',
      trap:'ออกสอบ Par/1! โจทย์มาด้วยอาการปอด + Eosinophilia สูง (เช่น E 13%) อย่าหลงนึกถึงแต่ GI · เก็บ Sputum หา larva!',
      drug:'Albendazole 400 mg ครั้งเดียว (หรือ Mebendazole 100 mg bid 3 วัน)' },

    { id:'capillaria', wing:'left', group:'nema_gi', layer:'gi', organs:['gi'], drugKey:'albendazole', specials:['raw','auto','exam'],
      x:218, y:352, bx:106, by:194, icon:'capillaria', color:'#fbbf24', exam:'Par/2 (MDCU)', ref:'#/kt-parasit/2', refLabel:'kt-parasit กล่อง 2',
      short:'Capillaria philippinensis', sub:'ไข่ถั่วลิสง · ปลาดิบ · PLE', title:'Capillaria philippinensis',
      stage:'Diagnostic: ไข่ Peanut-shaped, flat bipolar plugs (จุกแบน), เปลือกเป็นริ้ว (striated) · Infective: Larva ในปลาน้ำจืด',
      route:'กินปลาน้ำจืดดิบ (Raw freshwater fish)',
      organ:'ลำไส้เล็ก (GI)',
      sign:'ท้องเสียเรื้อรัง น้ำหนักลดเร็ว โปรตีนและ electrolyte ต่ำมาก (Protein-losing enteropathy & Malnutrition) · อาจเจอ Charcot-Leyden crystal',
      trap:'ออกสอบ Par/2! มี Autoinfection → Hyperinfection รุนแรง! · แยกไข่กับ Trichuris: Capillaria = ถั่วลิสง จุกแบน เปลือกเป็นริ้ว · Trichuris = ถังเบียร์ จุกนูน เปลือกเรียบ',
      drug:'Albendazole 400 mg/วัน นาน 10 วัน (ให้ยาหลายวันกว่า STH ทั่วไป!)' },

    { id:'hookworm', wing:'left', group:'nema_gi', layer:'gi', organs:['gi','skin','lung'], drugKey:'albendazole', specials:['skin'],
      x:244, y:360, bx:106, by:256, icon:'hookworm', color:'#38bdf8', exam:'kt-parasit', ref:'#/kt-parasit/3', refLabel:'kt-parasit กล่อง 3 & b4:28',
      short:'Hookworm (ปากขอ)', sub:'L3 ไชเท้า · ซีดขาดเหล็ก · CLM', title:'Hookworm (Necator americanus / Ancylostoma duodenale) & CLM',
      stage:'Diagnostic: ไข่เปลือกบางใสเห็น morula ในอุจจาระ · Infective: Filariform larva (L3) (ห้ามตอบ Rhabditiform!)',
      route:'Skin penetration (เดินเท้าเปล่าเหยียบดินที่มี L3) · ป้องกัน = ใส่รองเท้า',
      organ:'ผิวหนัง (Ground itch/CLM) · ลำไส้เล็ก (ดูดเลือด)',
      sign:'Ground itch ผิวหนัง → ปวดลิ้นปี่ + Hypochromic microcytic anemia (IDA) + Hypoalbuminemia · Necator = cutting plate (30 µl/วัน), Ancylostoma = ฟันแหลม (260 µl/วัน) · CLM (A. braziliense หมา/แมว) = creeping eruption',
      trap:'กับดักข้อสอบ: ถาม Transmission ตอบ Skin penetration · ถาม Infective stage ตอบ Filariform larva (L3) · ถ้าซีดมากต้องให้ธาตุเหล็กร่วมด้วย!',
      drug:'Albendazole 400 mg ครั้งเดียว (+ เสริมธาตุเหล็ก) · CLM: Ivermectin หรือ Albendazole' },

    { id:'strongyloides', wing:'left', group:'nema_gi', layer:'gi', organs:['gi','lung','blood'], drugKey:'ivermectin', specials:['auto','skin','exam'],
      x:206, y:382, bx:106, by:318, icon:'strongyloides', color:'#5eead4', exam:'Par/3, Par/4 (MDCU)', ref:'#/kt-parasit/4', refLabel:'kt-parasit กล่อง 4',
      short:'Strongyloides stercoralis', sub:'Steroid → Sepsis · L1 Genital ใหญ่', title:'Strongyloides stercoralis',
      stage:'Diagnostic: Rhabditiform larva (L1) ในอุจจาระ (Buccal cavity สั้น, Genital primordium ใหญ่) · Infective: Filariform (L3, esophagus 1/2, notched tail)',
      route:'Skin penetration (L3 ไชผิว) + Internal Autoinfection วนซ้ำได้ตลอดชีวิต',
      organ:'ลำไส้เล็ก · ปอด · กระแสเลือด (Disseminated)',
      sign:'คนภูมิต่ำ / กิน Corticosteroid → Hyperinfection / Disseminated strongyloidiasis · Larva ไชทะลุผนังลำไส้พาเชื้อเข้ากระแสเลือดเกิด Gram-negative bacteremia / sepsis · ตรวจเพาะด้วย Agar plate culture / Harada-Mori',
      trap:'ออกสอบ Par/3, Par/4! เคสกิน Steroid + ไอ/ท้องเสีย/Sepsis นึกถึง Strongyloides ทันที · แยก L1 กับ Hookworm: Genital primordium ใหญ่ = Strongyloides!',
      drug:'Ivermectin (DOC) 200 µg/kg/วัน 2 วัน (ทางเลือก Albendazole)' },

    { id:'trichuris', wing:'left', group:'nema_gi', layer:'gi', organs:['gi'], drugKey:'albendazole', specials:['exam'],
      x:256, y:390, bx:106, by:380, icon:'trichuris', color:'#fb923c', exam:'Par/5 (MDCU)', ref:'#/kt-parasit/5', refLabel:'kt-parasit กล่อง 5',
      short:'Trichuris trichiura', sub:'ไข่ถังเบียร์จุกนูน · Rectal prolapse', title:'Trichuris trichiura (พยาธิแส้ม้า / Whipworm)',
      stage:'Diagnostic: ไข่รูปถังเบียร์ (Barrel-shaped) เปลือกเรียบ มี mucous plug นูนเด่น 2 ข้าง · Infective: Embryonated egg',
      route:'กิน Embryonated egg จากดิน/ผักปนเปื้อน (Fecal–oral / STH)',
      organ:'ลำไส้ใหญ่ (Cecum / Rectum)',
      sign:'เด็กถ่ายมูกเลือด (Trichuris dysentery), ซีด, น้ำหนักลด และมี Rectal prolapse (ไส้ตรงปลิ้น)',
      trap:'ออกสอบ Par/5! เจอคำว่า "เด็ก + Rectal prolapse + ถ่ายมูกเลือด" ตอบ Trichuris ทันที · อยู่ลำไส้ใหญ่ (Cecum) ไม่ใช่ลำไส้เล็ก',
      drug:'Albendazole 400 mg/วัน 3 วัน (หรือ Mebendazole 100 mg bid 3 วัน)' },

    { id:'enterobius', wing:'left', group:'nema_gi', layer:'gi', organs:['gi','skin'], drugKey:'albendazole', specials:['auto','exam'],
      x:230, y:418, bx:106, by:442, icon:'enterobius', color:'#7dd3fc', exam:'Par/6 (MDCU)', ref:'#/kt-parasit/5', refLabel:'kt-parasit กล่อง 5',
      short:'Enterobius vermicularis', sub:'ไข่รูปตัว D · คันก้นกลางคืน · Scotch tape', title:'Enterobius vermicularis (พยาธิเข็มหมุด / Pinworm)',
      stage:'Diagnostic: ไข่รูปตัว D (D-shaped ด้านหนึ่งแบน) ติดบน Scotch/Cellophane tape · Infective: Embryonated egg (ติดได้ทันทีไม่ต้องอยู่ในดิน)',
      route:'Fecal–oral / เกาแล้วเข้าปาก (External Autoinfection) · ติดต่อกันง่ายในบ้าน/โรงเรียน',
      organ:'ลำไส้ใหญ่ & รอบทวารหนัก (Perianal)',
      sign:'เด็กคันก้นมากตอนกลางคืน (ตัวเมียคลานมาวางไข่รอบรูทวาร) · ตรวจอุจจาระธรรมดามักไม่เจอ ต้องใช้ Scotch (cellophane) tape technique ตอนเช้าก่อนอาบน้ำ',
      trap:'ออกสอบ Par/6! Keyword ไม่หลุดจาก "คันก้นกลางคืน + ตรวจอุจจาระไม่เจอ → Scotch tape" · ต้องรักษาทุกคนในครอบครัวพร้อมกัน และซ้ำใน 2 สัปดาห์!',
      drug:'Albendazole 400 mg (หรือ Mebendazole / Pyrantel) ครั้งเดียว ซ้ำอีก 2 สัปดาห์ + รักษาทั้งบ้าน' },

    // ◆ Tissue & Blood Nematodes (5)
    { id:'wuchereria', wing:'left', group:'nema_tis', layer:'blood', organs:['blood'], drugKey:'other', specials:['exam'],
      x:192, y:328, bx:106, by:504, icon:'wuchereria', color:'#f472b6', exam:'Par/29 (MDCU)', ref:'#/kt-parasit/12', refLabel:'kt-parasit กล่อง 12',
      short:'Wuchereria bancrofti', sub:'แรงงานพม่า · ไร้ terminal nuclei', title:'Wuchereria bancrofti (พยาธิเท้าช้าง)',
      stage:'Diagnostic: Microfilaria มีปลอก (sheathed), หางเรียว "ไม่มี terminal nuclei" ในเลือดเจาะกลางคืน · Infective: L3 จากยุง',
      route:'ยุงกัด (Vector: ยุงรำคาญ Culex / ยุงลายป่า Aedes)',
      organ:'ท่อน้ำเหลือง (Lymphatics) · อัณฑะ (Hydrocele) · แขนขาบวม',
      sign:'ท่อน้ำเหลืองอักเสบ ต่อมน้ำเหลืองโต ขาบวมเท้าช้าง (Elephantiasis), Hydrocele · พบเด่นในแรงงานพม่า (ชายแดนตะวันตก)',
      trap:'ออกสอบ Par/29! เจอ "แรงงานพม่า" + เจาะเลือดกลางคืน (Nocturnal periodicity) ย้อม Giemsa หา microfilaria ไม่มี terminal nuclei = Wuchereria!',
      drug:'DEC (Diethylcarbamazine) หรือ Ivermectin + Albendazole (MDA)' },

    { id:'brugia', wing:'left', group:'nema_tis', layer:'blood', organs:['blood'], drugKey:'other', specials:[],
      x:268, y:328, bx:106, by:564, icon:'brugia', color:'#60a5fa', exam:'kt-parasit', ref:'#/kt-parasit/12', refLabel:'kt-parasit กล่อง 12',
      short:'Brugia malayi', sub:'ภาคใต้ · 2 terminal nuclei', title:'Brugia malayi (พยาธิเท้าช้างภาคใต้)',
      stage:'Diagnostic: Microfilaria มีปลอก (sheathed) และมี "2 terminal nuclei" ที่ปลายหาง · Infective: L3 จากยุง',
      route:'ยุงกัด (Vector: ยุงลายเสือ Mansonia)',
      organ:'ท่อน้ำเหลือง (แขนขาส่วนล่าง ใต้เข่า/ข้อศอก)',
      sign:'อาการเท้าช้าง/ท่อน้ำเหลืองอักเสบเด่นที่ปลายแขนขา · พบเฉพาะถิ่น 3 จังหวัดชายแดนภาคใต้ของไทย (นราธิวาส/ป่าพรุ)',
      trap:'จำคู่ทองของอาจารย์: ภาคใต้ + 2 terminal nuclei = Brugia malayi · แรงงานพม่า + ไม่มี terminal nuclei = Wuchereria bancrofti · เจาะเลือดกลางคืน!',
      drug:'DEC (Diethylcarbamazine) + Albendazole' },

    { id:'gnathostoma', wing:'left', group:'nema_tis', layer:'skin', organs:['skin','cns'], drugKey:'albendazole', specials:['raw','brain','exam'],
      x:164, y:294, bx:160, by:132, icon:'gnathostoma', color:'#fb7185', exam:'Par/37 (MDCU)', ref:'#/kt-parasit/12', refLabel:'kt-parasit กล่อง 12 & b4:28',
      short:'Gnathostoma spinigerum', sub:'บวมเคลื่อนที่ · ปลาดิบ/กบ/งู', title:'Gnathostoma spinigerum (พยาธิตัวจี๊ด)',
      stage:'Diagnostic: Clinical + Eosinophilia + Serology (ไม่เจอไข่ในอุจจาระคน) · Infective: Advanced L3',
      route:'กินปลาน้ำจืดดิบ / กบ / งู / ไก่ สุก ๆ ดิบ ๆ',
      organ:'ผิวหนัง (Migratory swelling) · สมอง/ตา (Eosinophilic meningitis)',
      sign:'ก้อนบวมแดงเจ็บ/คัน "เคลื่อนที่เปลี่ยนตำแหน่งได้" (Intermittent migratory subcutaneous swelling) + Eosinophilia สูง · ถ้าเข้าสมองทำให้เลือดออกใต้เยื่อหุ้มสมอง/เส้นประสาทอักเสบ',
      trap:'ออกสอบ Par/37! แยกกับ Capillaria (กินปลาน้ำจืดดิบเหมือนกัน): ก้อนบวมเคลื่อนที่ = Gnathostoma · ท้องเสียน้ำหนักลด PLE = Capillaria!',
      drug:'Albendazole 400 mg วันละ 2 ครั้ง นาน 21 วัน หรือ Ivermectin' },

    { id:'trichinella', wing:'left', group:'nema_tis', layer:'skin', organs:['skin'], drugKey:'albendazole', specials:['raw','exam'],
      x:294, y:294, bx:160, by:194, icon:'trichinella', color:'#fde047', exam:'Par/38 (MDCU)', ref:'#/kt-parasit/12', refLabel:'kt-parasit กล่อง 12',
      short:'Trichinella spiralis', sub:'หมูป่าดิบ · ปวดกล้ามเนื้อ · CPK↑', title:'Trichinella spiralis',
      stage:'Diagnostic: Muscle biopsy เจอ Encysted coiled larva ในกล้ามเนื้อลาย (ออกลูกเป็นตัว ไม่มีไข่!) · Infective: Encysted L1 ในเนื้อหมู',
      route:'กินเนื้อหมู / หมูป่าดิบ (Raw wild boar / undercooked pork)',
      organ:'กล้ามเนื้อลาย (Muscle) · รอบตา (Periorbital)',
      sign:'ไข้ + ปวดกล้ามเนื้อรุนแรง (Myalgia) + หนังตาบวม (Periorbital edema) + อ่อนแรง + Eosinophilia + CPK สูงมาก',
      trap:'ออกสอบ Par/38! เจอ "หมูป่าดิบ + ปวดกล้ามเนื้อ + หนังตาบวม + CPK สูง" → ตรวจ Muscle biopsy หา larva (จำไว้ว่า Trichinella ไม่มีไข่!)',
      drug:'Albendazole (หรือ Mebendazole) + Corticosteroid ในรายอาการรุนแรง' },

    { id:'angiostrongylus', wing:'left', group:'nema_tis', layer:'cns', organs:['cns'], drugKey:'other', specials:['raw','brain'],
      x:208, y:142, bx:160, by:256, icon:'angiostrongylus', color:'#ef4444', exam:'kt-parasit', ref:'#/kt-parasit/12', refLabel:'kt-parasit กล่อง 12',
      short:'Angiostrongylus cantonensis', sub:'หอยโข่งดิบ · Eosinophilic meningitis', title:'Angiostrongylus cantonensis (พยาธิหอยโข่ง)',
      stage:'Diagnostic: CSF eosinophilia >10% + ประวัติกินหอยดิบ (คนเป็น dead-end host ไม่เจอไข่ในอุจจาระ) · Infective: L3',
      route:'กินหอยโข่ง / หอยทาก / กุ้งน้ำจืดดิบ (เช่น พล่าหอย) หรือผักปนเปื้อนเมือกหอย',
      organ:'สมอง / เยื่อหุ้มสมอง (CNS)',
      sign:'ปวดหัวรุนแรง คอแข็ง ไข้ต่ำ (Eosinophilic meningitis) · CSF พบ Eosinophil สูงมาก (เป็นสาเหตุหลักของ Eosinophilic meningitis ในไทย)',
      trap:'จำคู่เข้าสมอง: กินหอยโข่งดิบ + CSF Eosinophil สูง = Angiostrongylus · กินปลาดิบ + บวมเคลื่อนที่ = Gnathostoma · กินไข่หมู + MRI hole-with-dot = Neurocysticercosis!',
      drug:'Supportive + Corticosteroid ลดสมองบวม (+ ระบาย CSF ลดปวดหัว; ยาฆ่าพยาธิไม่จำเป็นเสมอไป)' },

    // ★ Trematodes / Flukes (4)
    { id:'ov', wing:'left', group:'trematode', layer:'gi', organs:['liver'], drugKey:'praziquantel', specials:['raw','exam'],
      x:202, y:304, bx:160, by:318, icon:'ov', color:'#fbbf24', exam:'Par/7–10 (MDCU)', ref:'#/kt-parasit/6', refLabel:'kt-parasit กล่อง 6',
      short:'Opisthorchis viverrini (OV)', sub:'อีสาน · ก้อยปลา · มะเร็งท่อน้ำดี', title:'Opisthorchis viverrini (พยาธิใบไม้ตับ)',
      stage:'Diagnostic: ไข่ขนาดเล็ก (15×30 µm) มีฝาปิด (operculum), ไหล่ (shoulder) และปุ่มท้าย (knob) · Infective: Metacercaria ในปลาเกล็ดขาว',
      route:'กินปลาน้ำจืดดิบ (ก้อยปลา, ปลาส้ม, ปลาร้าไม่สุก) · 2nd intermediate host = ปลาน้ำจืด',
      organ:'ตับ & ท่อน้ำดี (Liver / Biliary tract)',
      sign:'คนภาคอีสาน ปวดชายโครงขวา (RUQ) แน่นท้อง ตาเหลืองตัวเหลือง · ติดเรื้อรังก่อให้เกิดมะเร็งท่อน้ำดี (Cholangiocarcinoma)!',
      trap:'ออกสอบ 4 ข้อรวด (Par/7–10)! ถาม Infective = Metacercaria · ถามมะเร็ง = Cholangiocarcinoma · ถามยาหลัก = Praziquantel!',
      drug:'Praziquantel (DOC) 25 mg/kg วันละ 3 ครั้ง 1–2 วัน (หรือ 40 mg/kg ครั้งเดียว)' },

    { id:'paragonimus', wing:'left', group:'trematode', layer:'cns', organs:['lung'], drugKey:'praziquantel', specials:['raw','exam'],
      x:256, y:248, bx:160, by:380, icon:'paragonimus', color:'#fb923c', exam:'Par/24 (MDCU)', ref:'#/kt-parasit/6', refLabel:'kt-parasit กล่อง 6',
      short:'Paragonimus westermani', sub:'ปู/กุ้งน้ำจืดดิบ · เสมหะสีสนิม', title:'Paragonimus westermani (พยาธิใบไม้ปอด)',
      stage:'Diagnostic: ไข่ใหญ่สีทอง (50×90 µm) มี operculum ก้นหนา ใน Sputum หรืออุจจาระ · Infective: Metacercaria ในปู/กุ้ง',
      route:'กินปูน้ำจืด / กุ้งน้ำจืดดิบ (ส้มตำปูนา, ปูน้ำตกดิบ)',
      organ:'ปอด (Lung)',
      sign:'ไอเรื้อรัง เหนื่อย เสมหะสีสนิมเหล็ก (Rusty sputum) หรือไอเป็นเลือด คล้ายวัณโรคปอด (TB) แต่ AFB ลบ!',
      trap:'ออกสอบ Par/24! เจอ "ไอเรื้อรัง + เสมหะสีสนิม + กินปูน้ำจืด" + ไข่ 50×90 µm ในเสมหะ ตอบ Paragonimus ทันที!',
      drug:'Praziquantel (DOC) 25 mg/kg วันละ 3 ครั้ง นาน 2–3 วัน' },

    { id:'fasciola_buski', wing:'left', group:'trematode', layer:'gi', organs:['gi','liver'], drugKey:'praziquantel', specials:['raw'],
      x:246, y:304, bx:160, by:442, icon:'fasciola_buski', color:'#fda4af', exam:'kt-parasit', ref:'#/kt-parasit/6', refLabel:'kt-parasit กล่อง 6',
      short:'F. buski · Fasciola · MIF', sub:'พืชน้ำ (B12↓ / Halzoun) · ปลา', title:'Fasciolopsis buski · Fasciola hepatica · Heterophyids (MIF)',
      stage:'Diagnostic: ไข่ operculated ขนาดใหญ่มาก (F. buski / Fasciola แยกกันยาก) · MIF ไข่เล็กคล้าย OV · Infective: Metacercaria',
      route:'F. buski & Fasciola = กินพืชน้ำดิบ (กระจับ, สายบัว, ผักบุ้ง) · Heterophyids (MIF) = กินปลาน้ำจืดดิบ',
      organ:'ลำไส้ (F. buski, MIF) · ตับ (Fasciola)',
      sign:'F. buski (Giant intestinal fluke): ท้องเสียเป็นมูก ขาด Vitamin B12 · Fasciola: ตับโต ไข้ + Halzoun (พยาธิเกาะคอหอย) · MIF: ไข่หลุดไปอุดหัวใจ/สมอง (Ectopic)',
      trap:'จำตัวแยก: กินพืชน้ำ + B12 ต่ำ = F. buski · กินพืชน้ำ + ตับ/Halzoun = Fasciola (ตัวเดียวใน fluke ที่ใช้ Triclabendazole แทน Praziquantel!)',
      drug:'Praziquantel (F. buski, MIF) · Triclabendazole (Fasciola)' },

    { id:'schistosoma', wing:'left', group:'trematode', layer:'skin', organs:['skin','blood'], drugKey:'praziquantel', specials:['skin'],
      x:184, y:448, bx:160, by:504, icon:'schistosoma', color:'#fde047', exam:'kt-parasit', ref:'#/kt-parasit/6', refLabel:'kt-parasit กล่อง 6',
      short:'Schistosoma spp.', sub:'Cercaria ไชผิว · ผื่นคันลงน้ำ', title:'Schistosoma spp. (พยาธิใบไม้เลือด & Cercarial Dermatitis)',
      stage:'Diagnostic: ไข่มีหนาม (S. mansoni หนามข้าง · S. haematobium หนามท้าย · S. japonicum ปุ่มข้าง) · Infective: Fork-tailed Cercaria',
      route:'Cercaria ในน้ำจืดไชเข้าผิวหนังโดยตรง (Skin penetration) · 1st host = หอยน้ำจืด (ไม่มี 2nd host!)',
      organ:'ผิวหนัง (Swimmer\'s itch) · หลอดเลือดตับ/กระเพาะปัสสาวะ',
      sign:'Cercarial dermatitis (ผื่นคันหลังลงแช่น้ำ/ทำนา จากพยาธิใบไม้เลือดของนก/สัตว์) · เรื้อรัง: Portal HT (mansoni/japonicum), Hematuria/SCC bladder (haematobium)',
      trap:'อาจารย์เน้น: ในข้อสอบ Compre หลักสูตรมักจบที่ "Cercarial dermatitis" · Trematode ตัวเดียวที่แยกเพศและติดจาก Cercaria ไชผิว (ไม่ใช่ Metacercaria)!',
      drug:'Praziquantel (DOC) · Cercarial dermatitis: รักษาตามอาการ (Antihistamine/Topical steroid)' },

    // △ Cestodes / Tapeworms (3)
    { id:'taenia_sag', wing:'left', group:'cestode', layer:'gi', organs:['gi'], drugKey:'praziquantel', specials:['raw','exam'],
      x:230, y:368, bx:160, by:564, icon:'taenia_sag', color:'#fb923c', exam:'Par/11, Par/12 (MDCU)', ref:'#/kt-parasit/7', refLabel:'kt-parasit กล่อง 7',
      short:'Taenia saginata (ตืดวัว)', sub:'ปล้อง >13 แขนง · ย้อม India ink', title:'Taenia saginata (พยาธิตืดวัว)',
      stage:'Diagnostic: Gravid proglottid ย้อม India ink นับแขนงมดลูก >13 ข้าง (15–20+) · ไข่กลมเปลือกลายรัศมี (แยก species จากไข่ไม่ได้!) · Infective: Cysticercus bovis',
      route:'กินเนื้อวัวดิบที่มีเม็ดสาคู (Cysticercus bovis) เช่น ลาบ/ซอยจุ๊วัว',
      organ:'ลำไส้เล็ก (GI)',
      sign:'ปวดท้องเล็กน้อย มีปล้องสีขาวคลานออกทางทวารหนัก (ขยับได้) · Scolex มี 4 suckers ไม่มี hook (unarmed) · ไม่ก่อ cysticercosis ในคน',
      trap:'ออกสอบ Par/11, Par/12! แยกจาก T. solium ไม่ได้ด้วยไข่ ต้องย้อม India ink นับแขนงมดลูก (>13 = saginata) · ยาตืดในลำไส้ = Praziquantel!',
      drug:'Praziquantel 5–10 mg/kg ครั้งเดียว (หรือ Niclosamide)' },

    { id:'taenia_sol', wing:'left', group:'cestode', layer:'cns', organs:['cns','skin','gi'], drugKey:'albendazole', specials:['raw','brain','auto','exam'],
      x:230, y:126, bx:300, by:132, icon:'taenia_sol', color:'#f97316', exam:'Par/13, Par/14 (MDCU)', ref:'#/kt-parasit/7', refLabel:'kt-parasit กล่อง 7',
      short:'T. solium · Cysticercosis', sub:'กินไข่ → ซีสต์สมอง Hole-with-dot', title:'Taenia solium (ตืดหมู) & Neurocysticercosis',
      stage:'Diagnostic: Gravid proglottid <13 แขนง (7–13), Scolex มี hook (armed) · MRI สมองเห็น "Hole-with-dot" (cyst + scolex) · X-ray จุดหินปูนในกล้ามเนื้อ',
      route:'Taeniasis = กินเนื้อหมูดิบ (Cysticercus cellulosae) · Cysticercosis = กิน "ไข่" T. solium (Fecal–oral / Autoinfection)!',
      organ:'สมอง (Neurocysticercosis) · กล้ามเนื้อ · ลำไส้เล็ก',
      sign:'ชักซ้ำ (Adult-onset seizure) ปวดหัว จากถุงน้ำพยาธิในเนื้อสมอง (MRI: viable parenchymal cyst มีจุด scolex = hole-with-dot)',
      trap:'ออกสอบ Par/13, Par/14! กับดักคลาสสิก: Cysticercosis ติดจากการ "กินไข่" ไม่ใช่กินหมูดิบ! · รักษา Neurocysticercosis ที่ยังมีชีวิต = Albendazole + Corticosteroid + ยากันชัก!',
      drug:'Neurocysticercosis: Albendazole + Corticosteroid + Antiseizure · Taeniasis ลำไส้: Praziquantel' },

    { id:'hymenolepis', wing:'left', group:'cestode', layer:'gi', organs:['gi'], drugKey:'praziquantel', specials:['auto'],
      x:246, y:376, bx:300, by:194, icon:'hymenolepis', color:'#bef264', exam:'kt-parasit', ref:'#/kt-parasit/7', refLabel:'kt-parasit กล่อง 7',
      short:'Hymenolepis nana', sub:'ตืดแคระ · ไข่มีสายหนวด · Auto', title:'Hymenolepis nana (พยาธิตืดแคระ / Dwarf Tapeworm)',
      stage:'Diagnostic: ไข่กลมมี 2 ชั้น เห็น Polar filaments (เส้นหนวด) และ 6 hooklets (oncosphere) · Infective: Embryonated egg',
      route:'Fecal–oral (กินไข่ตรง ๆ ไม่ต้องผ่าน intermediate host) + Internal Autoinfection',
      organ:'ลำไส้เล็ก (GI)',
      sign:'มักไม่มีอาการ หรือปวดท้อง ท้องเสียในเด็กเล็กที่มีพยาธิจำนวนมากจาก autoinfection',
      trap:'พยาธิตัวตืดชนิดเดียวที่ติดตรงจากคนสู่คนได้โดยไม่ต้องมี intermediate host และเกิด Internal Autoinfection ได้ (กลุ่ม 4 ตัว Autoinfection: Capillaria, Strongyloides, Enterobius, H. nana, T. solium)!',
      drug:'Praziquantel 25 mg/kg ครั้งเดียว' },

    // ==================== RIGHT WING: PROTOZOA (13) + ECTOPARASITES (3) ====================
    // □ Protozoa (13)
    { id:'ehistolytica', wing:'right', group:'protozoa', layer:'gi', organs:['gi','liver'], drugKey:'metronidazole', specials:['exam'],
      x:252, y:342, bx:300, by:256, icon:'ehistolytica', color:'#c084fc', exam:'Par/18–20 (MDCU)', ref:'#/kt-parasit/8', refLabel:'kt-parasit กล่อง 8',
      short:'Entamoeba histolytica', sub:'มูกเลือด · กิน RBC · Flask ulcer', title:'Entamoeba histolytica (บิดอะมีบา & ฝีตับ)',
      stage:'Diagnostic: Trophozoite ที่มี "Ingested RBC" ในตัว (แยกจาก E. dispar!) / Cyst 4 นิวเคลียส · Infective: Mature quadrinucleated cyst',
      route:'Fecal–oral (กินน้ำ/อาหารปนเปื้อน Cyst)',
      organ:'ลำไส้ใหญ่ (Large intestine) · ตับ (Amoebic liver abscess)',
      sign:'ถ่ายมูกเลือด ปวดเบ่ง (Tenesmus) ลำไส้ใหญ่เป็นแผลก้นกว้างปากแคบ "Flask-shaped ulcer" · ลุกลามไปตับเกิดฝีตับสีช็อกโกแลต (Anchovy paste)',
      trap:'ออกสอบ 3 ข้อ (Par/18–20)! เจอ "ถ่ายมูกเลือด + RBC ในตัว trophozoite / Flask-shaped ulcer" ตอบ E. histolytica ทันที!',
      drug:'Metronidazole (DOC) ตามด้วย Luminal agent (Paromomycin / Iodoquinol)' },

    { id:'giardia', wing:'right', group:'protozoa', layer:'gi', organs:['gi'], drugKey:'metronidazole', specials:['exam'],
      x:230, y:344, bx:300, by:318, icon:'giardia', color:'#2dd4bf', exam:'Par/15, Par/17 (MDCU)', ref:'#/kt-parasit/8', refLabel:'kt-parasit กล่อง 8',
      short:'Giardia duodenalis', sub:'Steatorrhea · Falling leaf · หน้ายิ้ม', title:'Giardia duodenalis (G. lamblia)',
      stage:'Diagnostic: Trophozoite รูปหยดน้ำ/ลูกแพร์ 2 นิวเคลียส มี sucking disc + 4 คู่ flagella (เคลื่อนไหวแบบ Falling leaf) · Infective: Mature cyst',
      route:'ดื่มน้ำไม่ต้มสุก / น้ำลำธารตอนตั้งแคมป์ (Camping water · ทนคลอรีน!)',
      organ:'ลำไส้เล็ก (Duodenum / Jejunum)',
      sign:'ท้องเสียเรื้อรัง ท้องอืด อุจจาระมันลอยน้ำเหม็นมาก (Steatorrhea / Malabsorption) ไม่มีเลือดปน!',
      trap:'ออกสอบ Par/15, Par/17! อาจารย์ย้ำ: เห็น "Steatorrhea" หรือ "Falling leaf" ตอบ Giardia เลย · อย่าสลับกับ Jerky movement (= Trichomonas)!',
      drug:'Metronidazole (หรือ Tinidazole)' },

    { id:'balantidium_blasto', wing:'right', group:'protozoa', layer:'gi', organs:['gi'], drugKey:'metronidazole', specials:['exam'],
      x:212, y:396, bx:300, by:380, icon:'balantidium_blasto', color:'#38bdf8', exam:'Par/16 (MDCU)', ref:'#/kt-parasit/8', refLabel:'kt-parasit กล่อง 8',
      short:'Balantidium · Blastocystis', sub:'Ciliate ในหมู · เพาะ LES culture', title:'Balantidium coli & Blastocystis hominis',
      stage:'Diagnostic: Balantidium = Ciliate ใหญ่ที่สุด มีขน cilia รอบตัว + macronucleus รูปไต · Blastocystis = Vacuolar form (วงแหวนใหญ่) เพาะด้วย LES medium',
      route:'Fecal–oral (Balantidium สัมพันธ์ใกล้ชิดหมู · Blastocystis เจอได้แม้ในคนปกติ)',
      organ:'ลำไส้ใหญ่ (GI)',
      sign:'Balantidium coli: ทำให้เกิดแผล dysentery ในลำไส้ใหญ่แต่ "ไม่ลุกลามไปตับ/นอกลำไส้" · Blastocystis: ส่วนใหญ่ไม่มีอาการหรือท้องเสียเล็กน้อย',
      trap:'ออกสอบ Par/16! ถาม Further investigation ของ Blastocystis ตอบ "LES (Boeck and Drbohlav Locke egg serum) culture"!',
      drug:'Balantidium: Tetracycline หรือ Metronidazole · Blastocystis: Metronidazole (เมื่อมีอาการ)' },

    { id:'crypto', wing:'right', group:'protozoa', layer:'gi', organs:['gi'], drugKey:'other', specials:['auto','exam'],
      x:200, y:366, bx:300, by:442, icon:'crypto', color:'#f43f5e', exam:'Par/23 (MDCU)', ref:'#/kt-parasit/9', refLabel:'kt-parasit กล่อง 9',
      short:'Cryptosporidium spp.', sub:'HIV ท้องเสีย · 5 µm · 4 sporozoites', title:'Cryptosporidium spp. (HIV Coccidia)',
      stage:'Diagnostic: Oocyst กลมเล็ก ~5 µm ติดสีแดง Modified acid-fast (mAFB) เห็น 4 sporozoites ข้างใน · Infective: Thick-walled oocyst',
      route:'ดื่มน้ำปนเปื้อน (ทนคลอรีน) / Fecal–oral + Autoinfection จาก thin-walled oocyst',
      organ:'ลำไส้เล็ก (GI)',
      sign:'ผู้ป่วย HIV/AIDS (CD4 ต่ำ) ท้องเสียเป็นน้ำเรื้อรังรุนแรง (Chronic watery diarrhea) น้ำหนักลด',
      trap:'ออกสอบ Par/23! เรียงขนาดเชื้อ HIV ท้องเสีย: Microsporidia (1–2 µm) < Cryptosporidium (5 µm กลม 4 sporozoites) < Cyclospora (10 µm UV) < Cystoisospora (ใหญ่รี)!',
      drug:'Nitazoxanide + รักษาด้วยยาต้านไวรัส (ART เพิ่ม CD4 สำคัญที่สุด!)' },

    { id:'cyclospora', wing:'right', group:'protozoa', layer:'gi', organs:['gi'], drugKey:'other', specials:['exam'],
      x:260, y:366, bx:300, by:504, icon:'cyclospora', color:'#38bdf8', exam:'Par/21 (MDCU)', ref:'#/kt-parasit/9', refLabel:'kt-parasit กล่อง 9',
      short:'Cyclospora · Cystoisospora', sub:'HIV 10 µm UV เรืองฟ้า · รี 2 sporocyst', title:'Cyclospora cayetanensis & Cystoisospora belli',
      stage:'Diagnostic: Cyclospora = Oocyst กลม ~10 µm "Autofluorescence สีฟ้าเรืองแสงใต้ UV" · Cystoisospora = Oocyst ใหญ่รูปวงรี (20–30 µm) mAFB ติดแดง มี 2 sporocysts',
      route:'กินผักผลไม้/น้ำปนเปื้อน Sporulated oocyst (Fecal–oral)',
      organ:'ลำไส้เล็ก (GI)',
      sign:'ผู้ป่วย HIV/AIDS ท้องเสียเป็นน้ำเรื้อรัง (Watery diarrhea) คลื่นไส้ น้ำหนักลด (Cystoisospora มักมี Eosinophilia ร่วมด้วยได้)',
      trap:'ออกสอบ Par/21! เห็น "10 µm + Autofluorescence ใต้ UV (neon blue)" ตอบ Cyclospora ทันที! · ส่วนตัวใหญ่รี 2 sporocysts = Cystoisospora belli',
      drug:'TMP–SMX (Cotrimoxazole · DOC ทั้งคู่!)' },

    { id:'microsporidia', wing:'right', group:'protozoa', layer:'gi', organs:['gi'], drugKey:'albendazole', specials:['exam'],
      x:230, y:396, bx:300, by:564, icon:'microsporidia', color:'#f472b6', exam:'Par/22 (MDCU)', ref:'#/kt-parasit/9', refLabel:'kt-parasit กล่อง 9',
      short:'Microsporidia (Enterocytozoon)', sub:'HIV 1–2 µm · Belt-like · Chromotrope', title:'Microsporidia (Enterocytozoon bieneusi)',
      stage:'Diagnostic: Spore จิ๋ว 1–2 µm มีแถบคาดกลางตัว "Belt-like" ย้อมสี Modified trichrome / Gram-chromotrope',
      route:'กินหรือสูดดม Spore (Fecal–oral / น้ำปนเปื้อน)',
      organ:'ลำไส้เล็ก (GI) · อาจกระจายตา/ท่อน้ำดีใน AIDS',
      sign:'ผู้ป่วย AIDS ท้องเสียเรื้อรัง + Wasting syndrome (Enterocytozoon bieneusi ออกสอบบ่อยสุด!)',
      trap:'ออกสอบ Par/22! Keyword = "1–2 µm + Belt-like + Gram-chromotrope" และต้องจำชื่อ species "Enterocytozoon bieneusi" ให้ได้!',
      drug:'Albendazole (E. intestinalis) / Fumagillin + ART เพิ่ม CD4' },

    { id:'pfalciparum', wing:'right', group:'protozoa', layer:'blood', organs:['blood','cns'], drugKey:'other', specials:['brain'],
      x:230, y:268, bx:358, by:132, icon:'pfalciparum', color:'#ef4444', exam:'kt-parasit', ref:'#/kt-parasit/10', refLabel:'kt-parasit กล่อง 10',
      short:'Plasmodium falciparum', sub:'Multiple rings · RBC ปกติ · ขึ้นสมอง', title:'Plasmodium falciparum (มาลาเรียชนิดรุนแรง)',
      stage:'Diagnostic: Thin/Thick blood smear เจอ "Ring form จำนวนมาก" (Multiple infection / Appliqué / Headphone) ใน RBC ขนาดปกติ · Banana gametocyte · Infective: Sporozoite',
      route:'ยุงก้นปล่องตัวเมียกัด (Female Anopheles mosquito)',
      organ:'เลือด (RBC) · สมอง (Cerebral malaria) · ไต',
      sign:'ไข้สูงหนาวสั่นรอบไม่แน่นอน, ซีด, เหลือง, น้ำตาลต่ำ, ไตวาย, ชัก/ซึม (Cerebral malaria) · ไม่มี Hypnozoite (ไม่ relapse)',
      trap:'จำหน้าตาสเมียร์: Ring เยอะแน่น + RBC ขนาดปกติ + Gametocyte รูปกล้วยหอม = P. falciparum (Severe malaria ให้ IV Artesunate ทันที!)',
      drug:'Artemisinin-based combination (ACT) · Severe: IV Artesunate' },

    { id:'pvivax', wing:'right', group:'protozoa', layer:'blood', organs:['blood','liver'], drugKey:'other', specials:['exam'],
      x:210, y:286, bx:358, by:194, icon:'pvivax', color:'#fb7185', exam:'Par/28, 30, 32 (MDCU)', ref:'#/kt-parasit/10', refLabel:'kt-parasit กล่อง 10',
      short:'P. vivax / P. ovale', sub:'ไข้ 48 ชม. · Hypnozoite · ตรวจ G6PD', title:'Plasmodium vivax & Plasmodium ovale',
      stage:'Diagnostic: RBC โตกว่าปกติ (vivax) หรือ รีขอบหยัก (ovale) + Amoeboid trophozoite + Schüffner dots · ระยะแฝงในตับ = Hypnozoite',
      route:'ยุงก้นปล่องตัวเมียกัด (Female Anopheles) · มักมีประวัติเข้าป่า',
      organ:'เลือด (RBC) · ตับ (Hypnozoite)',
      sign:'ไข้หนาวสั่นเป็นรอบทุก 48 ชั่วโมง (Benign tertian malaria) · กลับเป็นซ้ำได้หลายเดือนหลังรักษา (Relapse) เพราะมี Hypnozoite แฝงในตับ!',
      trap:'ออกสอบ 3 ข้อ (Par/28, 30, 32)! ไข้ 48 ชม. + Relapse = P. vivax/ovale (Hypnozoite) · ก่อนจ่าย Primaquine ต้องตรวจ "G6PD" เสมอ (เสี่ยง hemolysis)!',
      drug:'Chloroquine (หรือ ACT) + Primaquine 14 วันฆ่า Hypnozoite (ตรวจ G6PD ก่อน!)' },

    { id:'pmalariae', wing:'right', group:'protozoa', layer:'blood', organs:['blood'], drugKey:'other', specials:['exam'],
      x:250, y:286, bx:358, by:256, icon:'pmalariae', color:'#a78bfa', exam:'Par/31 (MDCU)', ref:'#/kt-parasit/10', refLabel:'kt-parasit กล่อง 10',
      short:'P. malariae / P. knowlesi', sub:'ไข้ 72 ชม. Band form · ลิง 24 ชม.', title:'Plasmodium malariae & Plasmodium knowlesi',
      stage:'Diagnostic: P. malariae = "Band form" พาดขวาง RBC + Rosette (daisy-head) schizont 6–12 merozoites · P. knowlesi = คล้าย malariae/falciparum (ตรวจ PCR)',
      route:'ยุงก้นปล่องกัด (P. knowlesi มีลิงแสมเป็นแหล่งรังโรค!)',
      organ:'เลือด (RBC) · ไต (Nephrotic syndrome ใน P. malariae)',
      sign:'P. malariae: ไข้หนาวสั่นทุก 72 ชม. (Quartan malaria), ไม่มี relapse · P. knowlesi: ไข้ทุก 24 ชม. แบ่งตัวเร็วอันตราย มีประวัติเข้าป่า/ใกล้ลิง',
      trap:'ออกสอบ Par/31! เจอ "ไข้ทุก 72 ชม." หรือ "Band form / Rosette schizont" ตอบ P. malariae · เจอ "ลิง" ในโจทย์มาลาเรีย ตอบ P. knowlesi!',
      drug:'Chloroquine (หรือ ACT) · ไม่ต้องให้ Primaquine (ไม่มี Hypnozoite)' },

    { id:'leishmania', wing:'right', group:'protozoa', layer:'blood', organs:['blood'], drugKey:'other', specials:['exam'],
      x:264, y:304, bx:358, by:318, icon:'leishmania', color:'#fcd34d', exam:'Par/33 (MDCU)', ref:'#/kt-parasit/10', refLabel:'kt-parasit กล่อง 10',
      short:'Leishmania spp.', sub:'Amastigote ใน BM · Kinetoplast', title:'Leishmania spp. (Kala-azar / Visceral Leishmaniasis)',
      stage:'Diagnostic: "Amastigote" (LD body) อยู่ใน Macrophage ของ Bone marrow aspirate เห็น Nucleus + Rod-shaped Kinetoplast · Infective: Promastigote ในริ้นฝอยทราย',
      route:'ริ้นฝอยทรายกัด (Sandfly: Phlebotomus / Lutzomyia)',
      organ:'ไขกระดูก · ม้ามโต · ตับโต (RES / Blood)',
      sign:'ไข้เรื้อรัง ตับม้ามโต (Hepatosplenomegaly) ซีด เม็ดเลือดต่ำทุกตัว (Pancytopenia) น้ำหนักลด (Kala-azar)',
      trap:'ออกสอบ Par/33! โจทย์ให้ดู Bone marrow aspirate ย้อม Giemsa อยู่ใน Macrophage → ตอบ "Amastigote" ห้ามเผลอตอบ Promastigote!',
      drug:'Liposomal Amphotericin B (DOC) หรือ Miltefosine' },

    { id:'toxoplasma', wing:'right', group:'protozoa', layer:'cns', organs:['cns'], drugKey:'other', specials:['raw','brain','exam'],
      x:248, y:146, bx:358, by:380, icon:'toxoplasma', color:'#5eead4', exam:'Par/26, Par/27 (MDCU)', ref:'#/kt-parasit/11', refLabel:'kt-parasit กล่อง 11',
      short:'Toxoplasma gondii', sub:'คนท้อง · Tachyzoite · ตา/สมอง', title:'Toxoplasma gondii',
      stage:'Diagnostic: Serology (IgM/IgG + avidity) · ระยะแบ่งตัวทำลายเนื้อเยื่อ = "Tachyzoite" (ระยะแฝงใน cyst = Bradyzoite) · Infective: Oocyst (ขี้แมว) / Tissue cyst (เนื้อดิบ)',
      route:'สัมผัสอุจจาระแมว (Oocyst) / กินเนื้อสัตว์ดิบ (Tissue cyst) / ถ่ายทอดผ่านรกสู่ทารก',
      organ:'ตา (Chorioretinitis) · สมอง (Hydrocephalus / Ring-enhancingใน HIV)',
      sign:'Congenital triad: Chorioretinitis + Hydrocephalus + Diffuse intracranial calcification · ในผู้ใหญ่ตาพร่า floaters (Chorioretinitis) · ใน HIV: ฝีในสมอง',
      trap:'ออกสอบ Par/26, Par/27! คนท้อง IgM บวก IgG ลบ → อย่ารีบยุติครรภ์! ให้ยืนยันผลและตรวจ IgG ซ้ำดู Seroconversion (IgM บวกลวงได้) · ระยะทำลายเนื้อเยื่อ = Tachyzoite!',
      drug:'Pyrimethamine + Sulfadiazine (+ Leucovorin) · หญิงตั้งครรภ์ <18 wk: Spiramycin' },

    { id:'trichomonas', wing:'right', group:'protozoa', layer:'skin', organs:['gu'], drugKey:'metronidazole', specials:['exam'],
      x:230, y:438, bx:358, by:442, icon:'trichomonas', color:'#34d399', exam:'Par/25 (MDCU)', ref:'#/kt-parasit/11', refLabel:'kt-parasit กล่อง 11',
      short:'Trichomonas vaginalis', sub:'ตกขาวคัน · Jerky · ไม่มี Cyst', title:'Trichomonas vaginalis',
      stage:'Diagnostic: Wet smear เจอ Trophozoite รูป Pear-shaped + Undulating membrane เคลื่อนไหวแบบ "Jerky movement" · ไม่มีระยะ Cyst!',
      route:'เพศสัมพันธ์ (STI — ถ่ายทอดด้วย Trophozoite โดยตรง)',
      organ:'อวัยวะเพศ / ช่องคลอด (GU)',
      sign:'ตกขาวสีเหลืองเขียวเป็นฟอง มีกลิ่น คันช่องคลอด ปากมดลูกแดงจุดเลือด (Strawberry cervix) pH > 4.5',
      trap:'ออกสอบ Par/25! Keyword ที่ออกบ่อยมาก: "Jerky movement" = Trichomonas · โจทย์มักถามลักษณะหน้าตา → Pear-shaped + Undulating membrane + ไม่มี cyst!',
      drug:'Metronidazole 2 g กินครั้งเดียว (+ รักษาคู่นอนพร้อมกัน!)' },

    { id:'amoeba_free', wing:'right', group:'protozoa', layer:'cns', organs:['cns'], drugKey:'other', specials:['brain','exam'],
      x:216, y:164, bx:358, by:504, icon:'amoeba_free', color:'#c084fc', exam:'Par/34–36 (MDCU)', ref:'#/kt-parasit/11', refLabel:'kt-parasit กล่อง 11',
      short:'Acanthamoeba · Naegleria', sub:'Contact lens 2 ชั้น / ว่ายน้ำ PAM', title:'Free-Living Amoebae: Acanthamoeba & Naegleria fowleri',
      stage:'Diagnostic: Acanthamoeba = "Double-walled cyst" (ectocyst หยัก + endocyst เหลี่ยม) ใน corneal scraping · Naegleria = Trophozoite เคลื่อนไหวใน CSF (ไม่มี cyst ในเนื้อเยื่อ)',
      route:'Acanthamoeba = ใส่ Contact lens ล้างด้วยน้ำประปา · Naegleria = ว่ายน้ำ/ดำน้ำจืดอุ่น (เข้าทางจมูก → Cribriform plate)',
      organ:'กระจกตา (Acanthamoeba keratitis) · สมอง (Naegleria PAM)',
      sign:'Acanthamoeba: ปวดตาข้างเดียวรุนแรง สู้แสงไม่ได้ Ring infiltrate ที่กระจกตา · Naegleria: คนแข็งแรงปกติว่ายน้ำแล้วเกิด Primary amebic meningoencephalitis (PAM) ไข้ ปวดหัว คอแข็ง ตายเร็วใน 4–5 วัน',
      trap:'ออกสอบ 3 ข้อ (Par/34–36)! Contact lens + Cyst 2 ชั้น = Acanthamoeba · ว่ายน้ำจืดอุ่น + เยื่อหุ้มสมองอักเสบเร็ว 4–5 วันในคนปกติ = Naegleria fowleri!',
      drug:'Acanthamoeba: Polyhexamethylene biguanide (PHMB) · Naegleria: Amphotericin B + Miltefosine' },

    // ⬡ Ectoparasites / Arthropods (3)
    { id:'scabies', wing:'right', group:'ecto', layer:'skin', organs:['skin'], drugKey:'other', specials:['exam'],
      x:148, y:338, bx:358, by:564, icon:'scabies', color:'#fde047', exam:'Par/42 (MDCU)', ref:'#/kt-parasit/13', refLabel:'kt-parasit กล่อง 13 & b4:28',
      short:'Sarcoptes scabiei (หิด)', sub:'Burrow ซอกนิ้ว · คันกลางคืน · Permethrin', title:'Sarcoptes scabiei (Scabies / โรคหิด)',
      stage:'Diagnostic: ขูดผิวตรง Burrow เจอตัวไร ไข่ หรือขี้ใต้กล้อง (ตัวกลมขาสั้น 8 ขา)',
      route:'สัมผัสผิวหนังใกล้ชิด (Skin-to-skin) ติดต่อกันทั้งบ้าน/หอพัก',
      organ:'ผิวหนัง (ซอกนิ้ว ข้อมือ เอว รักแร้ อวัยวะเพศ · ทารกเป็นฝ่ามือ/ศีรษะได้)',
      sign:'คันมากตอนกลางคืน (Type IV hypersensitivity) มีรอยขุดเป็นโพรง (Burrow) ที่ง่ามนิ้ว ข้อมือ เอว · คนในบ้านคันด้วย · ในผู้ภูมิต่ำเป็น Crusted (Norwegian) scabies',
      trap:'ออกสอบ Par/42! ยาหลัก 5% Permethrin ทาคอลงไป 8–14 ชม. และ "ต้องทาซ้ำใน 1 สัปดาห์" (ยาไม่ฆ่าไข่!) + รักษาคนในบ้านพร้อมกัน · Lindane ถอนออกเพราะชัก!',
      drug:'5% Permethrin cream (DOC · ปลอดภัยเด็ก ≥2 เดือน/คนท้อง) · Crusted: Oral Ivermectin' },

    { id:'lice', wing:'right', group:'ecto', layer:'skin', organs:['skin','gu'], drugKey:'other', specials:['exam'],
      x:272, y:122, bx:230, by:52, icon:'lice', color:'#7dd3fc', exam:'Par/39–41 (MDCU)', ref:'#/kt-parasit/13', refLabel:'kt-parasit กล่อง 13 & b4:28',
      short:'Pediculus · Pthirus (เหา/โลน)', sub:'Nit ติดผม / ก้ามปูจุดฟ้า · เพศสัมพันธ์', title:'Pediculus humanus capitis (เหา) & Pthirus pubis (โลน)',
      stage:'Diagnostic: เหาหัว = เจอไข่ขาวเล็ก (Nit) ติดแน่นที่เส้นผมหลังหู/ท้ายทอย · โลน = แมลง "ตัวกว้างเหมือนก้ามปู" เกาะขนหัวหน่าว/ขนตา',
      route:'เหาหัว = สัมผัสศีรษะ/หวีร่วมกัน · โลน (Pthirus pubis) = ติดทางเพศสัมพันธ์ (Sexual contact)! · เหาตัว = ตะเข็บผ้า (พาหะ Epidemic typhus)',
      organ:'หนังศีรษะ/เส้นผม (เหา) · หัวหน่าว/ขนตา (โลน)',
      sign:'Pediculosis capitis: เด็กคันศีรษะหลังหู ท้ายทอย · Pediculosis pubis: คันหัวหน่าว มีจุดสีเทาฟ้าที่ท้อง/ต้นขา (Maculae ceruleae / Blue-gray macules)',
      trap:'ออกสอบ 3 ข้อ (Par/39–41)! จำชื่อ genus-species เป๊ะ: เหาหัว = Pediculus humanus capitis · โลน = Pthirus pubis (ตัวเหมือนก้ามปู + จุดสีเทาฟ้า + ติดทางเพศสัมพันธ์)!',
      drug:'1% Permethrin lotion / shampoo (ซ้ำใน 7–10 วัน)' },

    { id:'paederus', wing:'right', group:'ecto', layer:'skin', organs:['skin'], drugKey:'other', specials:['exam'],
      x:310, y:338, bx:410, by:338, icon:'paederus', color:'#fb923c', exam:'b4 (78/221)', ref:'#/kt-parasit/13', refLabel:'kt-parasit กล่อง 13 & b4:28',
      short:'Paederus (ด้วงก้นกระดก)', sub:'สาร Pederin · ผื่นไหม้ Kissing lesion', title:'Paederus (ด้วงก้นกระดก) & แมลงสำคัญใน b4',
      stage:'Diagnostic: ประวัติตบ/บี้แมลงแล้วเกิดผื่นแดงแสบเป็นทาง (Linear erythematous vesicular plaque) + Kissing lesion ตามข้อพับ',
      route:'สัมผัสสารพิษ Pederin จากตัวด้วงที่ถูกบี้ (ไม่ใช่การกัด!)',
      organ:'ผิวหนัง (Skin)',
      sign:'Paederus: ผื่นไหม้ตุ่มน้ำแสบเป็นทางยาว ข้อพับมี kissing lesion · เสริมจาก b4: Bed bug = รอยกัด 3 จุดเรียง (breakfast-lunch-dinner) · มดคันไฟ = สาร Solenopsin (piperidine alkaloid) เกิดตุ่มหนองปลอดเชื้อ',
      trap:'ออกสอบ 78/221! พิษมดคันไฟ = Piperidine alkaloid (Solenopsin) · ด้วงก้นกระดก = Pederin ทำผื่นแสบไหม้ kissing lesion (อย่าตบ ให้เป่าออกและล้างสบู่ทันที!)',
      drug:'ล้างน้ำสบู่ทันที + Topical corticosteroid + ประคบเย็น' }
  ];

  const ATLAS_INFO = {
    gi:    'ลำไส้เล็ก/ใหญ่ & ตับ/ท่อน้ำดี: Ascaris, Capillaria (ปลาดิบ PLE), Hookworm, Strongyloides, Trichuris, Enterobius · OV (ท่อน้ำดี CCA), Taenia, E. histolytica, Giardia, HIV Coccidia',
    cns:   'สมอง/ตา & ปอด: Loeffler (Ascaris/Strongyloides), Paragonimus (เสมหะสีสนิม), Neurocysticercosis, Angiostrongylus (หอยโข่ง), Toxoplasma, Acanthamoeba (Contact lens), Naegleria (ว่ายน้ำ)',
    blood: 'เลือด & ท่อน้ำเหลือง/ม้าม: P. falciparum / vivax (48 ชม.) / malariae (72 ชม. band) / knowlesi (ลิง), Leishmania (BM amastigote), Wuchereria (พม่า) & Brugia (ภาคใต้ 2 nuclei)',
    skin:  'ผิวหนัง / กล้ามเนื้อ / GU: Hookworm & Schistosoma (ไชผิว), Gnathostoma (บวมเคลื่อนที่), Trichinella (หมูป่า CPK↑), Trichomonas (ตกขาว jerky), หิด (Burrow), เหา/โลน, ด้วงก้นกระดก'
  };

  window.ARIEL_DATA = { ICON_INNER, GROUP_META, CARDS, ATLAS_INFO };
})();
