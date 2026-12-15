/* Antibiotie — Refined Flat Bauhaus Lineless SVG Art Engine (Phase 1)
 * Pure flat shapes + opacity overlap (zero gradients, zero drop-shadows).
 * Bugs use Option 2: Toggleable Agar Halo Backdrop behind the bug character.
 */
(function () {
  function pedestal(accent, isDark) {
    const t1 = isDark ? '#232946' : '#ebe0da';
    const t2 = isDark ? '#171b31' : '#dccbc2';
    const sh = isDark ? '#090b16' : '#8d7a88';
    return `
      <polygon points="110,164 176,186 110,208 44,186" fill="${t1}"/>
      <polygon points="110,170 158,186 110,202 62,186" fill="${t2}"/>
      <polyline points="44,186 110,208 176,186" fill="none" stroke="${accent}" stroke-width="1.9" stroke-opacity="0.86"/>
      <ellipse cx="110" cy="186" rx="34" ry="8.5" fill="${sh}" opacity="${isDark ? 0.46 : 0.2}"/>
    `;
  }

  function glitter(accent) {
    return `
      <g pointer-events="none">
        <path class="ab-tw1" d="M40,42 L41.6,45.8 L45.5,47.5 L41.6,49.2 L40,53 L38.4,49.2 L34.5,47.5 L38.4,45.8 Z" fill="#fef08a"/>
        <path class="ab-tw2" d="M178,48 L179.2,51 L182.2,52.2 L179.2,53.4 L178,56.4 L176.8,53.4 L173.8,52.2 L176.8,51 Z" fill="#ffffff"/>
        <circle class="ab-tw1" cx="164" cy="148" r="1.8" fill="${accent}"/>
      </g>
    `;
  }

  // Rebuilt Refined Flat Bauhaus Drug Bodies (NO neck segments, pure flat geometry)
  const DRUG_BODIES = {
    pen_g: `
      <polygon points="122,150 154,118 172,134 140,160" fill="#d99b66"/>
      <polygon points="144,128 168,116 172,136 150,142" fill="#fef3c7"/>
      <polygon points="160,118 176,112 170,128" fill="#fffbeb"/>
      <polygon points="94,74 64,28 104,60" fill="#d99b66"/>
      <polygon points="91,68 72,38 99,60" fill="#7c4a24" opacity="0.72"/>
      <polygon points="126,74 156,28 116,60" fill="#b87846"/>
      <polygon points="129,68 148,38 121,60" fill="#5c3417" opacity="0.72"/>
      <polygon points="110,92 76,162 144,162" fill="#d99b66"/>
      <polygon points="110,92 144,162 114,162" fill="#c48652" opacity="0.55"/>
      <circle cx="92" cy="112" r="14" fill="#fef3c7"/>
      <circle cx="128" cy="112" r="14" fill="#fde68a"/>
      <polygon points="110,96 84,118 110,144 136,118" fill="#fef3c7"/>
      <rect x="104" y="114" width="12" height="12" rx="2" fill="none" stroke="#d97706" stroke-width="2" opacity="0.55"/>
      <circle cx="110" cy="80" r="24" fill="#e6ae7a"/>
      <polygon points="104,58 110,46 116,58" fill="#e6ae7a"/>
      <polygon points="111,58 118,49 120,60" fill="#d99b66"/>
      <rect x="92" y="158" width="11" height="22" rx="5.5" fill="#b87846"/>
      <rect x="117" y="158" width="11" height="22" rx="5.5" fill="#d99b66"/>
      <ellipse cx="97.5" cy="179" rx="7" ry="4" fill="#fef3c7"/>
      <ellipse cx="122.5" cy="179" rx="7" ry="4" fill="#fef3c7"/>
      <circle class="ab-wink" cx="101" cy="80" r="3" fill="#2b1e16"/>
      <circle cx="119" cy="80" r="3" fill="#2b1e16"/>
      <polygon points="108,84 112,84 110,86.5" fill="#5c3417"/>
    `,
    cloxacillin: `
      <polygon points="124,148 164,122 174,94 148,116" fill="#f97316"/>
      <polygon points="132,142 162,118 166,98 148,118" fill="#fde047" opacity="0.88"/>
      <polygon points="94,74 64,30 102,60" fill="#fb923c"/>
      <polygon points="91,68 72,40 98,60" fill="#9a3412" opacity="0.72"/>
      <polygon points="126,74 156,30 118,60" fill="#ea580c"/>
      <polygon points="129,68 148,40 122,60" fill="#7c2d12" opacity="0.72"/>
      <polygon points="110,92 74,162 146,162" fill="#f97316"/>
      <polygon points="110,92 146,162 116,162" fill="#ea580c" opacity="0.5"/>
      <circle cx="92" cy="112" r="14" fill="#fef08a"/>
      <circle cx="128" cy="112" r="14" fill="#fde047"/>
      <polygon points="110,94 84,118 110,144 136,118" fill="#fef08a"/>
      <polygon points="110,40 100,60 120,60" fill="#fde047"/>
      <circle cx="110" cy="80" r="23" fill="#fb923c"/>
      <rect x="92" y="158" width="11" height="22" rx="5.5" fill="#c2410c"/>
      <rect x="117" y="158" width="11" height="22" rx="5.5" fill="#f97316"/>
      <circle class="ab-wink" cx="101" cy="80" r="3" fill="#231815"/>
      <circle cx="119" cy="80" r="3" fill="#231815"/>
    `,
    amoxicillin: `
      <path d="M126,152 Q164,154 166,114" fill="none" stroke="#0284c7" stroke-width="13" stroke-linecap="round"/>
      <polygon points="166,114 152,92 182,98 168,120" fill="#7dd3fc"/>
      <polygon points="166,112 160,98 176,101" fill="#e0f2fe" opacity="0.75"/>
      <polygon points="90,76 58,56 92,66" fill="#fde047"/>
      <polygon points="90,76 66,64 92,70" fill="#f59e0b" opacity="0.65"/>
      <polygon points="126,76 158,56 124,66" fill="#fde047"/>
      <polygon points="126,76 150,64 124,70" fill="#f59e0b" opacity="0.65"/>
      <polygon points="108,46 101,62 115,62" fill="#38bdf8"/>
      <polygon points="108,90 74,162 142,162" fill="#38bdf8"/>
      <polygon points="108,90 142,162 114,162" fill="#0284c7" opacity="0.45"/>
      <polygon points="108,94 82,114 96,136 120,136 134,114" fill="#e0f2fe" opacity="0.9"/>
      <circle cx="108" cy="80" r="23" fill="#7dd3fc"/>
      <rect x="91" y="158" width="11" height="22" rx="5.5" fill="#0284c7"/>
      <rect x="115" y="158" width="11" height="22" rx="5.5" fill="#38bdf8"/>
      <circle class="ab-wink" cx="99" cy="80" r="3" fill="#0c2a3a"/>
      <circle cx="117" cy="80" r="3" fill="#0c2a3a"/>
    `,
    amox_clav: `
      <path d="M126,152 Q164,154 166,114" fill="none" stroke="#0284c7" stroke-width="13" stroke-linecap="round"/>
      <polygon points="166,114 152,92 182,98 168,120" fill="#7dd3fc"/>
      <polygon points="90,76 58,56 92,66" fill="#fde047"/>
      <polygon points="126,76 158,56 124,66" fill="#fde047"/>
      <polygon points="108,90 74,162 142,162" fill="#38bdf8"/>
      <polygon points="108,94 82,114 96,136 120,136 134,114" fill="#e0f2fe" opacity="0.9"/>
      <circle cx="108" cy="80" r="23" fill="#7dd3fc"/>
      <rect x="91" y="158" width="11" height="22" rx="5.5" fill="#0284c7"/>
      <rect x="115" y="158" width="11" height="22" rx="5.5" fill="#38bdf8"/>
      <circle class="ab-wink" cx="99" cy="80" r="3" fill="#0c2a3a"/>
      <circle cx="117" cy="80" r="3" fill="#0c2a3a"/>
      <!-- BLI Shield Partner (Clavulanate) -->
      <polygon points="154,104 176,110 171,134 154,144 137,134 132,110" fill="#14b8a6"/>
      <polygon points="154,110 169,114 165,130 154,137 143,130 139,114" fill="#5eead4"/>
      <rect x="151" y="117" width="6" height="12" rx="2" fill="#0f766e"/>
      <rect x="148" y="120" width="12" height="6" rx="2" fill="#0f766e"/>
    `,
    pip_tazo: `
      <polygon points="110,104 26,64 40,126 84,118" fill="#0ea5e9" opacity="0.72"/>
      <polygon points="110,104 194,64 180,126 136,118" fill="#0284c7" opacity="0.78"/>
      <polygon points="110,78 72,162 148,162" fill="#0284c7"/>
      <polygon points="110,78 148,162 114,162" fill="#0369a1" opacity="0.55"/>
      <polygon points="110,96 86,126 98,156 122,156 134,126" fill="#bae6fd" opacity="0.9"/>
      <polygon points="94,64 76,34 104,58" fill="#38bdf8"/>
      <polygon points="126,64 144,34 116,58" fill="#0ea5e9"/>
      <circle cx="110" cy="72" r="22" fill="#38bdf8"/>
      <rect x="91" y="158" width="12" height="22" rx="6" fill="#0369a1"/>
      <rect x="117" y="158" width="12" height="22" rx="6" fill="#0284c7"/>
      <circle class="ab-wink" cx="101" cy="72" r="3" fill="#0f172a"/>
      <circle cx="119" cy="72" r="3" fill="#0f172a"/>
      <!-- Tazobactam Shield -->
      <polygon points="158,108 178,114 174,136 158,146 142,136 138,114" fill="#fbbf24"/>
      <polygon points="158,114 171,118 168,132 158,139 148,132 145,118" fill="#fef08a"/>
    `,
    cefazolin: `
      <path d="M120,148 A38,38 0 0 0 164,108" fill="none" stroke="#ea580c" stroke-width="12" stroke-linecap="round"/>
      <polygon points="165,64 178,94 165,110 152,94" fill="#f97316"/>
      <polygon points="165,78 173,94 165,104 157,94" fill="#fef08a"/>
      <polygon points="104,76 70,162 138,162" fill="#f97316"/>
      <polygon points="104,76 138,162 108,162" fill="#ea580c" opacity="0.45"/>
      <polygon points="104,104 82,132 92,158 116,158 126,132" fill="#fef08a" opacity="0.9"/>
      <polygon points="82,108 64,122 72,129 86,118" fill="#fb923c"/>
      <polygon points="126,108 144,122 136,129 122,118" fill="#ea580c"/>
      <circle cx="104" cy="68" r="24" fill="#fb923c"/>
      <polygon points="94,46 104,36 114,46" fill="#fdba74"/>
      <rect x="86" y="160" width="12" height="20" rx="6" fill="#c2410c"/>
      <rect x="110" y="160" width="12" height="20" rx="6" fill="#fb923c"/>
      <circle class="ab-wink" cx="94" cy="66" r="3.4" fill="#0f2933"/>
      <circle cx="112" cy="66" r="3.4" fill="#0f2933"/>
    `,
    // Ceftriaxone — Rebuilt Flat Bauhaus WITHOUT neck segment (user approved!)
    ceftriaxone: `
      <polygon points="106,106 18,46 38,134 78,120" fill="#0d9488" opacity="0.78"/>
      <polygon points="106,106 24,52 54,116" fill="#2dd4bf" opacity="0.72"/>
      <polygon points="106,106 18,46 58,76" fill="#5eead4" opacity="0.58"/>
      <polygon points="106,106 32,76 22,50" fill="#ea580c"/>
      <polygon points="114,106 202,46 182,134 142,120" fill="#0f766e" opacity="0.82"/>
      <polygon points="114,106 196,52 166,116" fill="#14b8a6" opacity="0.72"/>
      <polygon points="114,106 202,46 162,76" fill="#2dd4bf" opacity="0.55"/>
      <polygon points="114,106 188,76 198,50" fill="#c2410c"/>
      <path d="M126,150 Q164,160 179,130" fill="none" stroke="#ea580c" stroke-width="12" stroke-linecap="round"/>
      <path d="M132,154 Q162,160 176,136" fill="none" stroke="#fef08a" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
      <polygon points="181,96 194,124 181,138 168,124" fill="#f97316"/>
      <polygon points="181,106 189,124 181,134 173,124" fill="#fde047"/>
      <circle cx="181" cy="126" r="4.5" fill="#fffbeb"/>
      <polygon points="110,66 72,162 148,162" fill="#f97316"/>
      <polygon points="110,66 148,162 118,162" fill="#ea580c" opacity="0.55"/>
      <polygon points="110,84 82,126 94,162 126,162 138,126" fill="#fef08a" opacity="0.9"/>
      <rect x="92" y="132" width="36" height="4" rx="2" fill="#f59e0b" opacity="0.35"/>
      <rect x="96" y="144" width="28" height="4" rx="2" fill="#f59e0b" opacity="0.35"/>
      <polygon points="86,104 66,118 76,126 90,114" fill="#fb923c"/>
      <polygon points="134,104 154,118 144,126 130,114" fill="#ea580c"/>
      <polygon points="108,52 130,26 118,56" fill="#fb923c"/>
      <polygon points="116,55 142,38 122,64" fill="#ea580c"/>
      <rect x="75" y="48" width="44" height="21" rx="10" fill="#fb923c"/>
      <polygon points="75,58 92,48 92,69" fill="#fdba74" opacity="0.45"/>
      <circle cx="82" cy="56" r="1.6" fill="#9a3412"/>
      <rect x="89" y="160" width="14" height="20" rx="6" fill="#c2410c"/>
      <rect x="117" y="160" width="14" height="20" rx="6" fill="#f97316"/>
      <polygon points="90,178 86,183 94,182" fill="#fef3c7"/>
      <polygon points="129,178 134,183 126,182" fill="#fef3c7"/>
      <circle class="ab-wink" cx="95" cy="57" r="3.2" fill="#0f2933"/>
    `,
    ceftazidime: `
      <polygon points="106,104 20,52 38,128 78,118" fill="#4ade80" opacity="0.78"/>
      <polygon points="106,104 20,52 58,80" fill="#bbf7d0" opacity="0.6"/>
      <polygon points="114,104 200,52 182,128 142,118" fill="#22c55e" opacity="0.8"/>
      <polygon points="114,104 200,52 162,80" fill="#86efac" opacity="0.55"/>
      <polygon points="110,70 76,162 144,162" fill="#16a34a"/>
      <polygon points="110,70 144,162 114,162" fill="#15803d" opacity="0.5"/>
      <polygon points="110,94 88,130 98,158 122,158 132,130" fill="#dcfce7" opacity="0.9"/>
      <polygon points="96,54 74,28 104,50" fill="#4ade80"/>
      <polygon points="124,54 146,28 116,50" fill="#22c55e"/>
      <circle cx="110" cy="68" r="21" fill="#4ade80"/>
      <rect x="91" y="160" width="12" height="20" rx="6" fill="#15803d"/>
      <rect x="117" y="160" width="12" height="20" rx="6" fill="#22c55e"/>
      <circle class="ab-wink" cx="101" cy="67" r="3.2" fill="#ef4444"/>
      <circle cx="119" cy="67" r="3.2" fill="#ef4444"/>
    `,
    cefepime: `
      <polygon points="106,106 18,46 36,134 78,120" fill="#0284c7" opacity="0.78"/>
      <polygon points="106,106 24,52 54,116" fill="#38bdf8" opacity="0.72"/>
      <polygon points="114,106 202,46 184,134 142,120" fill="#0369a1" opacity="0.82"/>
      <polygon points="114,106 196,52 166,116" fill="#38bdf8" opacity="0.65"/>
      <path d="M126,150 Q164,160 179,130" fill="none" stroke="#312e81" stroke-width="11" stroke-linecap="round"/>
      <polygon points="181,98 193,124 181,138 169,124" fill="#38bdf8"/>
      <polygon points="181,108 188,124 181,133 174,124" fill="#e0f2fe"/>
      <polygon points="110,66 72,162 148,162" fill="#312e81"/>
      <polygon points="110,66 148,162 116,162" fill="#1e1b4b" opacity="0.55"/>
      <polygon points="110,88 86,128 96,160 124,160 134,128" fill="#7dd3fc" opacity="0.82"/>
      <polygon points="108,52 130,26 118,56" fill="#6366f1"/>
      <polygon points="116,55 142,38 122,64" fill="#38bdf8"/>
      <rect x="75" y="48" width="44" height="21" rx="10" fill="#4338ca"/>
      <rect x="89" y="160" width="14" height="20" rx="6" fill="#1e1b4b"/>
      <rect x="117" y="160" width="14" height="20" rx="6" fill="#4338ca"/>
      <circle class="ab-wink" cx="95" cy="57" r="3.2" fill="#38bdf8"/>
    `,
    meropenem: `
      <polygon points="110,92 156,122 140,140 106,110" fill="#38bdf8" opacity="0.38"/>
      <polygon points="110,92 64,122 80,140 114,110" fill="#60a5fa" opacity="0.32"/>
      <polygon points="94,64 78,24 106,56" fill="#3b82f6"/>
      <polygon points="93,58 84,36 101,56" fill="#93c5fd" opacity="0.5"/>
      <polygon points="126,64 142,24 114,56" fill="#1d4ed8"/>
      <polygon points="110,72 74,162 146,162" fill="#2563eb"/>
      <polygon points="110,72 146,162 114,162" fill="#1d4ed8" opacity="0.5"/>
      <polygon points="110,90 88,142 132,142" fill="#fef08a" opacity="0.92"/>
      <polygon points="110,104 102,120 110,136 118,120" fill="#38bdf8"/>
      <circle cx="110" cy="68" r="22" fill="#3b82f6"/>
      <rect x="90" y="61" width="40" height="11" rx="5.5" fill="#0f172a"/>
      <circle class="ab-wink" cx="101" cy="66.5" r="2.8" fill="#f43f5e"/>
      <circle cx="119" cy="66.5" r="2.8" fill="#f43f5e"/>
      <rect x="92" y="160" width="12" height="22" rx="6" fill="#1e293b"/>
      <rect x="116" y="160" width="12" height="22" rx="6" fill="#2563eb"/>
    `,
    vancomycin: `
      <g transform="rotate(-24 67 94)">
        <rect x="44" y="88" width="46" height="13" rx="6" fill="#94a3b8"/>
        <rect x="52" y="87" width="8" height="15" rx="2" fill="#fbbf24"/>
        <circle cx="44" cy="94.5" r="8" fill="#cbd5e1"/>
      </g>
      <g transform="rotate(24 153 94)">
        <rect x="130" y="88" width="46" height="13" rx="6" fill="#64748b"/>
        <rect x="160" y="87" width="8" height="15" rx="2" fill="#d97706"/>
        <circle cx="176" cy="94.5" r="8" fill="#94a3b8"/>
      </g>
      <g transform="rotate(14 69 122)">
        <rect x="48" y="116" width="42" height="12" rx="6" fill="#cbd5e1"/>
        <circle cx="48" cy="122" r="7" fill="#e2e8f0"/>
      </g>
      <g transform="rotate(-14 151 122)">
        <rect x="130" y="116" width="42" height="12" rx="6" fill="#94a3b8"/>
        <circle cx="172" cy="122" r="7" fill="#cbd5e1"/>
      </g>
      <polygon points="82,84 102,76 92,100" fill="#cbd5e1"/>
      <polygon points="138,84 118,76 128,100" fill="#64748b"/>
      <polygon points="110,72 72,162 148,162" fill="#94a3b8"/>
      <polygon points="110,72 148,162 114,162" fill="#64748b" opacity="0.45"/>
      <polygon points="110,74 84,126 136,126" fill="#fb7185" opacity="0.38"/>
      <rect x="78" y="129" width="64" height="12" rx="4" fill="#fbbf24"/>
      <polygon points="110,126 119,135 110,144 101,135" fill="#fef08a"/>
      <circle cx="110" cy="135" r="3" fill="#e11d48"/>
      <polygon points="96,54 100,36 106,52" fill="#fde047"/>
      <polygon points="105,52 110,30 115,52" fill="#fef08a"/>
      <polygon points="114,52 120,36 124,54" fill="#f59e0b"/>
      <circle cx="110" cy="68" r="21" fill="#cbd5e1"/>
      <circle cx="110" cy="70" r="18" fill="#fb7185" opacity="0.3"/>
      <polygon points="95,62 110,66 125,62 110,59" fill="#94a3b8" opacity="0.5"/>
      <circle class="ab-wink" cx="102" cy="68" r="2.9" fill="#e11d48"/>
      <circle cx="118" cy="68" r="2.9" fill="#e11d48"/>
      <rect x="89" y="160" width="14" height="22" rx="6" fill="#64748b"/>
      <rect x="117" y="160" width="14" height="22" rx="6" fill="#94a3b8"/>
      <rect x="87" y="176" width="18" height="6" rx="3" fill="#475569"/>
      <rect x="115" y="176" width="18" height="6" rx="3" fill="#64748b"/>
    `,
    azithromycin: `
      <polygon points="78,78 64,44 98,66" fill="#f472b6"/>
      <polygon points="76,72 68,52 92,66" fill="#be185d" opacity="0.55"/>
      <polygon points="142,78 156,44 122,66" fill="#ec4899"/>
      <polygon points="144,72 152,52 128,66" fill="#9d174d" opacity="0.55"/>
      <circle cx="110" cy="118" r="46" fill="#f9a8d4"/>
      <circle cx="110" cy="126" r="30" fill="#fdf2f8" opacity="0.88"/>
      <circle cx="110" cy="76" r="15" fill="#fbcfe8"/>
      <circle cx="104" cy="72" r="7" fill="#fdf2f8" opacity="0.7"/>
      <ellipse cx="88" cy="166" rx="14" ry="8" fill="#f472b6"/>
      <ellipse cx="132" cy="166" rx="14" ry="8" fill="#ec4899"/>
      <circle class="ab-wink" cx="95" cy="108" r="5.5" fill="#14b8a6"/>
      <circle cx="125" cy="108" r="5.5" fill="#14b8a6"/>
      <circle cx="93" cy="106" r="1.8" fill="#ffffff"/>
      <circle cx="123" cy="106" r="1.8" fill="#ffffff"/>
    `,
    doxycycline: `
      <circle cx="146" cy="104" r="18" fill="#fdba74" opacity="0.68"/>
      <circle cx="162" cy="126" r="16" fill="#fb923c" opacity="0.78"/>
      <circle cx="142" cy="142" r="19" fill="#f97316" opacity="0.88"/>
      <polygon points="82,74 64,42 94,64" fill="#ea580c"/>
      <polygon points="118,74 136,42 106,64" fill="#c2410c"/>
      <polygon points="100,92 68,162 132,162" fill="#ea580c"/>
      <polygon points="100,92 132,162 104,162" fill="#c2410c" opacity="0.5"/>
      <polygon points="100,112 82,138 100,158 118,138" fill="#fed7aa" opacity="0.85"/>
      <circle cx="100" cy="80" r="24" fill="#f97316"/>
      <circle cx="100" cy="56" r="11" fill="#fdba74"/>
      <circle cx="108" cy="58" r="7" fill="#fb923c"/>
      <rect x="82" y="158" width="11" height="22" rx="5.5" fill="#9a3412"/>
      <rect x="108" y="158" width="11" height="22" rx="5.5" fill="#ea580c"/>
      <circle class="ab-wink" cx="91" cy="78" r="3.2" fill="#1e1b2e"/>
      <circle cx="109" cy="78" r="3.2" fill="#1e1b2e"/>
    `,
    clindamycin: `
      <polygon points="74,84 54,40 94,66" fill="#7c3aed"/>
      <polygon points="146,84 166,40 126,66" fill="#6d28d9"/>
      <polygon points="94,66 110,40 126,66" fill="#8b5cf6"/>
      <circle cx="110" cy="116" r="46" fill="#7c3aed"/>
      <circle cx="110" cy="126" r="32" fill="#6d28d9" opacity="0.5"/>
      <polygon class="ab-wink" points="84,102 103,110 88,113" fill="#f43f5e"/>
      <polygon points="136,102 117,110 132,113" fill="#f43f5e"/>
      <path d="M82,124 Q110,142 138,124 Q110,132 82,124 Z" fill="#f8fafc"/>
      <rect x="84" y="156" width="14" height="22" rx="7" fill="#5b21b6"/>
      <rect x="122" y="156" width="14" height="22" rx="7" fill="#6d28d9"/>
    `,
    ciprofloxacin: `
      <polygon points="110,98 46,64 62,118" fill="#38bdf8" opacity="0.72"/>
      <polygon points="110,98 174,64 158,118" fill="#0284c7" opacity="0.75"/>
      <polygon points="110,72 74,162 146,162" fill="#0284c7"/>
      <polygon points="110,92 88,136 110,158 132,136" fill="#e0f2fe" opacity="0.9"/>
      <polygon points="92,58 76,34 102,54" fill="#38bdf8"/>
      <polygon points="128,58 144,34 118,54" fill="#0ea5e9"/>
      <circle cx="110" cy="68" r="22" fill="#38bdf8"/>
      <polygon points="110,72 103,82 117,82" fill="#fbbf24"/>
      <rect x="91" y="160" width="12" height="20" rx="6" fill="#0369a1"/>
      <rect x="117" y="160" width="12" height="20" rx="6" fill="#0284c7"/>
      <circle class="ab-wink" cx="100" cy="66" r="3" fill="#0f172a"/>
      <circle cx="120" cy="66" r="3" fill="#0f172a"/>
    `,
    levofloxacin: `
      <polygon points="110,98 44,60 60,120" fill="#60a5fa" opacity="0.75"/>
      <polygon points="110,98 176,60 160,120" fill="#2563eb" opacity="0.78"/>
      <polygon points="110,74 74,162 146,162" fill="#2563eb"/>
      <polygon points="110,96 86,136 110,158 134,136" fill="#93c5fd" opacity="0.9"/>
      <ellipse cx="110" cy="94" rx="32" ry="11" fill="#f8fafc"/>
      <circle cx="110" cy="68" r="22" fill="#3b82f6"/>
      <rect x="91" y="160" width="12" height="20" rx="6" fill="#1d4ed8"/>
      <rect x="117" y="160" width="12" height="20" rx="6" fill="#3b82f6"/>
      <circle class="ab-wink" cx="101" cy="67" r="3" fill="#fde047"/>
      <circle cx="119" cy="67" r="3" fill="#fde047"/>
    `,
    tmp_smx: `
      <circle cx="86" cy="116" r="32" fill="#38bdf8"/>
      <circle cx="134" cy="116" r="32" fill="#f59e0b"/>
      <circle cx="110" cy="116" r="18" fill="#fef08a" opacity="0.85"/>
      <circle cx="86" cy="116" r="18" fill="#bae6fd" opacity="0.45"/>
      <circle cx="134" cy="116" r="18" fill="#fde68a" opacity="0.45"/>
      <rect x="78" y="146" width="12" height="20" rx="6" fill="#0284c7"/>
      <rect x="130" y="146" width="12" height="20" rx="6" fill="#d97706"/>
      <circle class="ab-wink" cx="80" cy="112" r="3.2" fill="#0f172a"/>
      <circle cx="92" cy="112" r="3.2" fill="#0f172a"/>
      <circle class="ab-wink" cx="128" cy="112" r="3.2" fill="#0f172a"/>
      <circle cx="140" cy="112" r="3.2" fill="#0f172a"/>
    `,
    metronidazole: `
      <polygon points="110,54 72,114 86,162 134,162 148,114" fill="#14b8a6"/>
      <polygon points="110,54 148,114 134,162 110,162" fill="#0d9488" opacity="0.5"/>
      <polygon points="110,72 86,114 110,150 134,114" fill="#5eead4" opacity="0.72"/>
      <polygon points="88,68 72,44 96,60" fill="#fbbf24"/>
      <polygon points="132,68 148,44 124,60" fill="#f59e0b"/>
      <circle class="ab-wink" cx="98" cy="104" r="3.6" fill="#0f172a"/>
      <circle cx="122" cy="104" r="3.6" fill="#0f172a"/>
      <rect x="92" y="160" width="12" height="20" rx="6" fill="#0f766e"/>
      <rect x="116" y="160" width="12" height="20" rx="6" fill="#14b8a6"/>
    `,
    nitrofurantoin: `
      <polygon points="110,52 146,116 110,162 74,116" fill="#f59e0b"/>
      <polygon points="110,68 134,116 110,148 86,116" fill="#fde047" opacity="0.88"/>
      <circle cx="110" cy="114" r="18" fill="#fffbeb" opacity="0.65"/>
      <circle class="ab-wink" cx="101" cy="112" r="3.2" fill="#78350f"/>
      <circle cx="119" cy="112" r="3.2" fill="#78350f"/>
      <rect x="94" y="158" width="10" height="20" rx="5" fill="#b45309"/>
      <rect x="116" y="158" width="10" height="20" rx="5" fill="#d97706"/>
    `
  };

  function fallbackDrugBody(accent) {
    return `
      <polygon points="110,74 74,162 146,162" fill="${accent}"/>
      <circle cx="110" cy="126" r="22" fill="#f8fafc" opacity="0.85"/>
      <circle cx="110" cy="72" r="22" fill="${accent}"/>
      <rect x="92" y="160" width="11" height="20" rx="5.5" fill="${accent}" opacity="0.8"/>
      <rect x="117" y="160" width="11" height="20" rx="5.5" fill="${accent}"/>
      <circle class="ab-wink" cx="101" cy="72" r="3" fill="#0f172a"/>
      <circle cx="119" cy="72" r="3" fill="#0f172a"/>
    `;
  }

  function renderDrugSVG(drugId, opts) {
    opts = opts || {};
    const isDark = opts.isDark !== false;
    const sizeCls = opts.cls || 'ab-svg-md';
    const data = window.ANTIBIOTIE_DATA;
    const drug = data ? data.byId(drugId) : null;
    const targetMeta = data && drug ? data.TARGETS.find(t => t.id === drug.targetGroup) : null;
    const accent = (targetMeta && targetMeta.color) || '#f97316';

    // Use rebuilt flat Bauhaus if available; else try Pokedrug art or fallback
    let body = DRUG_BODIES[drugId];
    if (!body && drug && drug.pokedrugId && window.PHARMAMON_ART && window.PHARMAMON_ART.renderSVG) {
      // If Pokedrug engine is loaded, we can delegate directly for non-rebuilt drugs
      return window.PHARMAMON_ART.renderSVG(drug.pokedrugId, { isDark, interactive: false });
    }
    if (!body) body = fallbackDrugBody(accent);

    return `
      <svg viewBox="0 0 220 220" class="${sizeCls}" aria-hidden="true">
        ${pedestal(accent, isDark)}
        <g class="ab-float">${body}</g>
        ${glitter(accent)}
      </svg>
    `;
  }

  // Option 2: Toggleable Top-Down Agar Halo Backdrops per Bug
  const AGAR_BACKDROPS = {
    strep: `
      <circle cx="110" cy="106" r="72" fill="#475569" opacity="0.72"/>
      <circle cx="110" cy="106" r="66" fill="#991b1b"/>
      <circle cx="110" cy="106" r="46" fill="#4d7c0f" opacity="0.84"/>
      <path d="M62,84 Q88,72 118,80" fill="none" stroke="#a3e635" stroke-width="2.5" stroke-linecap="round" opacity="0.48"/>
      <path d="M68,136 Q104,152 146,134" fill="none" stroke="#a3e635" stroke-width="2.5" stroke-linecap="round" opacity="0.48"/>
      <circle cx="150" cy="74" r="14" fill="#7f1d1d"/>
      <circle cx="150" cy="74" r="7" fill="#f8fafc"/>
      <text x="150" y="77" text-anchor="middle" font-size="8" font-weight="700" fill="#1e293b">P</text>
    `,
    mssa: `
      <circle cx="110" cy="106" r="72" fill="#475569" opacity="0.72"/>
      <circle cx="110" cy="106" r="66" fill="#991b1b"/>
      <circle cx="110" cy="106" r="48" fill="#fef3c7" opacity="0.34"/>
      <circle cx="76" cy="78" r="7" fill="#fbbf24"/>
      <circle cx="144" cy="78" r="8" fill="#f59e0b"/>
      <circle cx="78" cy="138" r="8" fill="#fbbf24"/>
      <circle cx="142" cy="136" r="7" fill="#fde047"/>
    `,
    mrsa: `
      <circle cx="110" cy="106" r="72" fill="#475569" opacity="0.72"/>
      <circle cx="110" cy="106" r="66" fill="#991b1b"/>
      <circle cx="110" cy="106" r="48" fill="#fef3c7" opacity="0.32"/>
      <circle cx="76" cy="78" r="7" fill="#fbbf24"/>
      <circle cx="78" cy="138" r="8" fill="#f59e0b"/>
      <circle cx="152" cy="74" r="7.5" fill="#f8fafc"/>
      <text x="152" y="76.5" text-anchor="middle" font-size="6.5" font-weight="800" fill="#be123c">FOX</text>
    `,
    entero: `
      <circle cx="110" cy="106" r="72" fill="#475569" opacity="0.72"/>
      <circle cx="110" cy="106" r="66" fill="#1e293b"/>
      <circle cx="110" cy="106" r="54" fill="#0f172a" opacity="0.75"/>
      <circle cx="76" cy="80" r="6" fill="#cbd5e1"/>
      <circle cx="142" cy="82" r="5.5" fill="#94a3b8"/>
      <circle cx="80" cy="138" r="6" fill="#cbd5e1"/>
      <circle cx="140" cy="136" r="6.5" fill="#e2e8f0"/>
    `,
    listeria: `
      <circle cx="110" cy="106" r="72" fill="#475569" opacity="0.72"/>
      <circle cx="110" cy="106" r="66" fill="#991b1b"/>
      <circle cx="110" cy="106" r="40" fill="#fecaca" opacity="0.26"/>
      <circle cx="78" cy="82" r="5" fill="#f8fafc"/>
      <circle cx="140" cy="84" r="5" fill="#f8fafc"/>
      <circle cx="82" cy="134" r="5" fill="#e2e8f0"/>
    `,
    gnr: `
      <circle cx="110" cy="106" r="72" fill="#475569" opacity="0.72"/>
      <circle cx="110" cy="106" r="66" fill="#881337"/>
      <circle cx="110" cy="106" r="48" fill="#be185d" opacity="0.55"/>
      <circle cx="74" cy="76" r="8" fill="#f472b6"/>
      <circle cx="94" cy="64" r="6.5" fill="#fbcfe8"/>
      <circle cx="140" cy="72" r="8" fill="#ec4899"/>
      <circle cx="78" cy="140" r="7.5" fill="#f472b6"/>
      <circle cx="136" cy="144" r="9" fill="#fbcfe8"/>
    `,
    hflu: `
      <circle cx="110" cy="106" r="72" fill="#475569" opacity="0.72"/>
      <circle cx="110" cy="106" r="66" fill="#5c2d16"/>
      <circle cx="110" cy="106" r="48" fill="#78350f" opacity="0.6"/>
      <circle cx="78" cy="82" r="6" fill="#fde68a" opacity="0.78"/>
      <circle cx="140" cy="80" r="6.5" fill="#fef3c7" opacity="0.75"/>
      <circle cx="84" cy="138" r="6" fill="#fde68a" opacity="0.75"/>
      <text x="148" y="138" text-anchor="middle" font-size="9" font-weight="700" fill="#fde68a">X+V</text>
    `,
    esbl: `
      <circle cx="110" cy="106" r="72" fill="#475569" opacity="0.72"/>
      <circle cx="110" cy="106" r="66" fill="#881337"/>
      <circle cx="110" cy="106" r="48" fill="#be185d" opacity="0.55"/>
      <circle cx="72" cy="76" r="8" fill="#f472b6"/>
      <circle cx="138" cy="70" r="8" fill="#ec4899"/>
      <circle cx="76" cy="142" r="8" fill="#f472b6"/>
      <circle cx="146" cy="136" r="7" fill="#fbcfe8"/>
    `,
    pseudo: `
      <circle cx="110" cy="106" r="72" fill="#475569" opacity="0.72"/>
      <circle cx="110" cy="106" r="66" fill="#cbd5e1"/>
      <circle cx="110" cy="106" r="54" fill="#14b8a6" opacity="0.72"/>
      <circle cx="110" cy="106" r="36" fill="#0f766e" opacity="0.7"/>
      <polygon points="74,76 80,68 86,76 80,84" fill="#ccfbf1" opacity="0.82"/>
      <polygon points="142,138 147,131 152,138 147,145" fill="#99f6e4" opacity="0.82"/>
    `,
    acineto: `
      <circle cx="110" cy="106" r="72" fill="#475569" opacity="0.72"/>
      <circle cx="110" cy="106" r="66" fill="#881337"/>
      <circle cx="76" cy="80" r="8" fill="#e9d5ff" opacity="0.75"/>
      <circle cx="142" cy="76" r="7" fill="#d8b4fe" opacity="0.75"/>
      <circle cx="80" cy="140" r="8" fill="#f3e8ff" opacity="0.72"/>
      <circle cx="138" cy="142" r="7.5" fill="#e9d5ff" opacity="0.72"/>
    `,
    anaerobe: `
      <circle cx="110" cy="106" r="72" fill="#334155" opacity="0.78"/>
      <circle cx="110" cy="106" r="66" fill="#0f172a"/>
      <circle cx="110" cy="106" r="52" fill="#064e3b" opacity="0.55"/>
      <text x="110" y="60" text-anchor="middle" font-size="9" font-weight="700" fill="#34d399" opacity="0.85">NO O₂</text>
    `,
    atypical: `
      <circle cx="110" cy="106" r="68" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 5" opacity="0.45"/>
      <text x="110" y="54" text-anchor="middle" font-size="8.5" font-weight="700" fill="#7dd3fc" opacity="0.85">NO AGAR GROWTH</text>
    `,
    spiro: `
      <circle cx="110" cy="106" r="68" fill="#0f172a" opacity="0.85"/>
      <circle cx="110" cy="106" r="60" fill="none" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="3 4" opacity="0.45"/>
      <text x="110" y="56" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fde047" opacity="0.85">DARK-FIELD</text>
    `
  };

  // All 13 Flat Bauhaus Bug Characters
  const BUG_BODIES = {
    strep: `
      <ellipse cx="110" cy="108" rx="52" ry="40" fill="#ddd6fe" opacity="0.22"/>
      <ellipse cx="110" cy="108" rx="45" ry="33" fill="none" stroke="#c4b5fd" stroke-width="2" stroke-dasharray="5 4" opacity="0.65"/>
      <circle cx="72" cy="122" r="17" fill="#6d28d9"/>
      <circle cx="148" cy="122" r="17" fill="#7c3aed"/>
      <circle cx="92" cy="106" r="24" fill="#8b5cf6"/>
      <circle cx="128" cy="106" r="24" fill="#a78bfa"/>
      <circle cx="92" cy="106" r="13" fill="#c4b5fd" opacity="0.45"/>
      <circle cx="128" cy="106" r="13" fill="#ede9fe" opacity="0.4"/>
      <circle class="ab-wink" cx="86" cy="105" r="3" fill="#1e1b4b"/>
      <circle cx="98" cy="105" r="3" fill="#1e1b4b"/>
      <circle class="ab-wink" cx="122" cy="105" r="3" fill="#1e1b4b"/>
      <circle cx="134" cy="105" r="3" fill="#1e1b4b"/>
    `,
    mssa: `
      <circle cx="88" cy="126" r="20" fill="#5b21b6"/>
      <circle cx="132" cy="126" r="20" fill="#6d28d9"/>
      <circle cx="110" cy="136" r="22" fill="#7c3aed"/>
      <circle cx="94" cy="96" r="22" fill="#8b5cf6"/>
      <circle cx="126" cy="96" r="22" fill="#7c3aed"/>
      <circle cx="110" cy="106" r="24" fill="#a78bfa"/>
      <polygon points="94,76 98,54 106,68 110,50 114,68 122,54 126,76" fill="#fbbf24"/>
      <rect x="94" y="74" width="32" height="6" rx="2" fill="#f59e0b"/>
      <circle class="ab-wink" cx="101" cy="105" r="3.2" fill="#1e1b4b"/>
      <circle cx="119" cy="105" r="3.2" fill="#1e1b4b"/>
    `,
    mrsa: `
      <circle cx="88" cy="126" r="20" fill="#5b21b6"/>
      <circle cx="132" cy="126" r="20" fill="#6d28d9"/>
      <circle cx="110" cy="136" r="22" fill="#7c3aed"/>
      <circle cx="94" cy="96" r="22" fill="#8b5cf6"/>
      <circle cx="126" cy="96" r="22" fill="#7c3aed"/>
      <circle cx="110" cy="106" r="24" fill="#a78bfa"/>
      <polygon points="94,76 98,54 106,68 110,50 114,68 122,54 126,76" fill="#fbbf24"/>
      <rect x="94" y="74" width="32" height="6" rx="2" fill="#f59e0b"/>
      <polygon points="146,96 172,104 166,134 146,146 126,134 120,104" fill="#f43f5e" opacity="0.94"/>
      <polygon points="146,104 162,109 158,129 146,137 134,129 130,109" fill="#fde047" opacity="0.92"/>
      <rect x="143" y="112" width="6" height="16" rx="2" fill="#be123c"/>
      <polygon class="ab-wink" points="98,100 108,105 99,108" fill="#1e1b4b"/>
      <polygon points="122,100 112,105 121,108" fill="#1e1b4b"/>
    `,
    entero: `
      <circle cx="84" cy="112" r="26" fill="#6366f1"/>
      <circle cx="136" cy="112" r="26" fill="#818cf8"/>
      <circle cx="84" cy="112" r="14" fill="#c7d2fe" opacity="0.45"/>
      <circle cx="136" cy="112" r="14" fill="#e0e7ff" opacity="0.45"/>
      <rect x="74" y="84" width="72" height="8" rx="4" fill="#4338ca"/>
      <circle class="ab-wink" cx="79" cy="112" r="3.2" fill="#1e1b4b"/>
      <circle cx="91" cy="112" r="3.2" fill="#1e1b4b"/>
      <circle class="ab-wink" cx="129" cy="112" r="3.2" fill="#1e1b4b"/>
      <circle cx="141" cy="112" r="3.2" fill="#1e1b4b"/>
    `,
    listeria: `
      <path d="M68,104 Q50,86 42,106" fill="none" stroke="#e9d5ff" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M68,122 Q48,136 40,120" fill="none" stroke="#d8b4fe" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="66" y="88" width="84" height="44" rx="22" fill="#9333ea" transform="rotate(-12 108 110)"/>
      <rect x="76" y="96" width="64" height="28" rx="14" fill="#c084fc" transform="rotate(-12 108 110)"/>
      <circle class="ab-wink" cx="114" cy="105" r="3.2" fill="#1e1b4b"/>
      <circle cx="128" cy="102" r="3.2" fill="#1e1b4b"/>
    `,
    gnr: `
      <path d="M58,108 Q38,96 30,112 T20,122" fill="none" stroke="#fda4af" stroke-width="4" stroke-linecap="round"/>
      <path d="M60,122 Q40,130 30,142" fill="none" stroke="#fb7185" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="56" y="84" width="96" height="50" rx="25" fill="#f43f5e"/>
      <rect x="66" y="92" width="76" height="34" rx="17" fill="#fb7185"/>
      <ellipse cx="94" cy="104" rx="22" ry="9" fill="#fecdd3" opacity="0.4"/>
      <circle class="ab-wink" cx="118" cy="108" r="3.4" fill="#1e293b"/>
      <circle cx="134" cy="108" r="3.4" fill="#1e293b"/>
    `,
    hflu: `
      <rect x="68" y="86" width="84" height="52" rx="26" fill="#ec4899"/>
      <rect x="78" y="94" width="64" height="36" rx="18" fill="#f472b6"/>
      <circle cx="110" cy="112" r="14" fill="#fbcfe8" opacity="0.45"/>
      <circle class="ab-wink" cx="98" cy="110" r="3.4" fill="#1e293b"/>
      <circle cx="122" cy="110" r="3.4" fill="#1e293b"/>
    `,
    esbl: `
      <path d="M58,108 Q38,96 30,112 T20,122" fill="none" stroke="#fda4af" stroke-width="4" stroke-linecap="round"/>
      <path d="M60,122 Q40,130 30,142" fill="none" stroke="#fb7185" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="56" y="84" width="94" height="50" rx="25" fill="#f43f5e"/>
      <rect x="66" y="92" width="74" height="34" rx="17" fill="#fb7185"/>
      <ellipse cx="94" cy="104" rx="22" ry="9" fill="#fecdd3" opacity="0.4"/>
      <polygon points="144,82 182,58 156,94" fill="#fde047"/>
      <polygon points="144,100 182,122 156,90" fill="#f59e0b"/>
      <circle cx="150" cy="91" r="4.8" fill="#1e293b"/>
      <circle class="ab-wink" cx="116" cy="108" r="3.4" fill="#1e293b"/>
      <circle cx="132" cy="108" r="3.4" fill="#1e293b"/>
    `,
    pseudo: `
      <path d="M56,114 Q34,98 24,120" fill="none" stroke="#2dd4bf" stroke-width="5" stroke-linecap="round"/>
      <polygon points="62,88 152,82 168,112 152,142 62,136 48,112" fill="#0d9488"/>
      <rect x="62" y="92" width="88" height="40" rx="20" fill="#f43f5e"/>
      <rect x="70" y="98" width="72" height="28" rx="14" fill="#fb7185"/>
      <polygon points="84,84 92,64 102,84" fill="#5eead4"/>
      <polygon points="112,84 120,62 130,84" fill="#2dd4bf"/>
      <circle cx="92" cy="56" r="4" fill="#99f6e4" opacity="0.72"/>
      <circle cx="120" cy="52" r="5" fill="#5eead4" opacity="0.72"/>
      <polygon class="ab-wink" points="112,106 124,110 114,114" fill="#0f172a"/>
      <polygon points="138,106 126,110 136,114" fill="#0f172a"/>
    `,
    acineto: `
      <polygon points="62,82 158,82 170,114 158,146 62,146 50,114" fill="#be123c"/>
      <rect x="66" y="90" width="88" height="48" rx="22" fill="#e11d48"/>
      <rect x="76" y="98" width="68" height="32" rx="16" fill="#fb7185"/>
      <polygon points="82,82 90,62 98,82" fill="#fda4af"/>
      <polygon points="122,82 130,62 138,82" fill="#fda4af"/>
      <polygon class="ab-wink" points="92,108 106,113 94,118" fill="#0f172a"/>
      <polygon points="128,108 114,113 126,118" fill="#0f172a"/>
    `,
    anaerobe: `
      <ellipse cx="110" cy="120" rx="44" ry="34" fill="#1e293b"/>
      <ellipse cx="110" cy="124" rx="34" ry="24" fill="#334155"/>
      <rect x="74" y="96" width="72" height="24" rx="12" fill="#0f766e"/>
      <circle cx="94" cy="108" r="10" fill="#34d399"/>
      <circle cx="126" cy="108" r="10" fill="#34d399"/>
      <circle class="ab-wink" cx="94" cy="108" r="4.5" fill="#064e3b"/>
      <circle cx="126" cy="108" r="4.5" fill="#064e3b"/>
      <rect x="101" y="120" width="18" height="16" rx="5" fill="#fbbf24"/>
      <line x1="105" y1="126" x2="115" y2="126" stroke="#78350f" stroke-width="2" stroke-linecap="round"/>
      <line x1="105" y1="131" x2="115" y2="131" stroke="#78350f" stroke-width="2" stroke-linecap="round"/>
      <polygon points="72,100 60,90 78,92" fill="#34d399"/>
      <polygon points="148,100 160,90 142,92" fill="#34d399"/>
    `,
    atypical: `
      <path d="M72,110 A38,38 0 1 1 148,110 L148,152 L132,140 L110,156 L88,140 L72,152 Z" fill="#38bdf8" opacity="0.34"/>
      <path d="M82,110 A28,28 0 1 1 138,110 L138,142 L124,133 L110,144 L96,133 L82,142 Z" fill="#bae6fd" opacity="0.54"/>
      <circle cx="110" cy="98" r="18" fill="#e0f2fe" opacity="0.62"/>
      <circle cx="110" cy="110" r="50" fill="none" stroke="#7dd3fc" stroke-width="1.8" stroke-dasharray="3 6" opacity="0.58"/>
      <circle class="ab-wink" cx="100" cy="102" r="3.4" fill="#0369a1"/>
      <circle cx="120" cy="102" r="3.4" fill="#0369a1"/>
      <circle cx="110" cy="112" r="3" fill="#0ea5e9" opacity="0.5"/>
    `,
    spiro: `
      <path d="M54,126 Q70,84 86,126 T118,126 T150,126 T174,104" fill="none" stroke="#fbbf24" stroke-width="14" stroke-linecap="round"/>
      <path d="M54,126 Q70,84 86,126 T118,126 T150,126 T174,104" fill="none" stroke="#fef08a" stroke-width="5" stroke-linecap="round"/>
      <circle cx="164" cy="106" r="16" fill="#f59e0b"/>
      <circle class="ab-wink" cx="160" cy="104" r="3" fill="#1e293b"/>
      <circle cx="170" cy="104" r="3" fill="#1e293b"/>
    `
  };

  function renderBugSVG(bugId, opts) {
    opts = opts || {};
    const isDark = opts.isDark !== false;
    const showAgar = opts.showAgar !== false;
    const sizeCls = opts.cls || 'ab-svg-md';
    const data = window.ANTIBIOTIE_DATA;
    const bug = data ? data.bugById(bugId) : null;
    const accent = (bug && bug.accent) || '#a78bfa';
    const body = BUG_BODIES[bugId] || BUG_BODIES.strep;
    const agar = showAgar ? (AGAR_BACKDROPS[bugId] || '') : '';

    return `
      <svg viewBox="0 0 220 220" class="${sizeCls}" aria-hidden="true">
        ${pedestal(accent, isDark)}
        ${agar}
        <g class="ab-float">${body}</g>
      </svg>
    `;
  }

  function renderBugMiniSVG(bugId) {
    const body = BUG_BODIES[bugId] || BUG_BODIES.strep;
    return `<svg viewBox="30 40 160 130" class="ab-mini-bug" aria-hidden="true">${body}</svg>`;
  }

  // Interactive 5-Target Bacterial Cell Diagram (Flat Bauhaus)
  function renderCellDiagramSVG(activeTarget) {
    const hi = id => activeTarget === id ? 1 : 0.72;
    const sw = id => activeTarget === id ? 3.5 : 1.5;
    return `
      <svg viewBox="0 0 560 300" class="ab-cell-svg" role="img" aria-label="5 เป้าหมายของยา Antibiotics">
        <!-- Outer Cell Wall -->
        <g class="ab-cell-zone ${activeTarget === 'cellwall' ? 'is-active' : ''}" data-target="cellwall" style="cursor:pointer;">
          <rect x="46" y="34" width="468" height="232" rx="116" fill="#f97316" fill-opacity="${activeTarget === 'cellwall' ? 0.3 : 0.16}" stroke="#f97316" stroke-width="${sw('cellwall') * 2.2}"/>
          <rect x="380" y="18" width="142" height="28" rx="14" fill="#f97316"/>
          <text x="451" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">1. Cell Wall</text>
        </g>

        <!-- Inner Cell Membrane -->
        <g class="ab-cell-zone ${activeTarget === 'membrane' ? 'is-active' : ''}" data-target="membrane" style="cursor:pointer;">
          <rect x="70" y="58" width="420" height="184" rx="92" fill="#ec4899" fill-opacity="${activeTarget === 'membrane' ? 0.24 : 0.1}" stroke="#ec4899" stroke-width="${sw('membrane') * 1.6}" stroke-dasharray="10 6"/>
          <rect x="380" y="254" width="152" height="28" rx="14" fill="#ec4899"/>
          <text x="456" y="272" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">5. Cell Membrane</text>
        </g>

        <!-- Cytoplasm base -->
        <rect x="86" y="74" width="388" height="152" rx="76" fill="#171b31" opacity="0.72" pointer-events="none"/>

        <!-- DNA & Folate Pathway -->
        <g class="ab-cell-zone ${activeTarget === 'dna_folate' ? 'is-active' : ''}" data-target="dna_folate" style="cursor:pointer;" opacity="${hi('dna_folate')}">
          <ellipse cx="186" cy="150" rx="76" ry="52" fill="#38bdf8" fill-opacity="${activeTarget === 'dna_folate' ? 0.34 : 0.16}" stroke="#38bdf8" stroke-width="${sw('dna_folate')}"/>
          <path d="M134,148 Q154,122 174,148 T214,148 T242,148" fill="none" stroke="#7dd3fc" stroke-width="5" stroke-linecap="round"/>
          <path d="M134,154 Q154,180 174,154 T214,154 T242,154" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>
          <rect x="114" y="206" width="144" height="26" rx="13" fill="#38bdf8"/>
          <text x="186" y="223" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">4. DNA / Folate</text>
        </g>

        <!-- 30S Ribosome -->
        <g class="ab-cell-zone ${activeTarget === 'protein30s' ? 'is-active' : ''}" data-target="protein30s" style="cursor:pointer;" opacity="${hi('protein30s')}">
          <ellipse cx="356" cy="122" rx="58" ry="26" fill="#facc15" fill-opacity="${activeTarget === 'protein30s' ? 0.95 : 0.72}" stroke="#fef08a" stroke-width="${sw('protein30s')}"/>
          <text x="356" y="126" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">2. 30S Ribosome</text>
        </g>

        <!-- 50S Ribosome -->
        <g class="ab-cell-zone ${activeTarget === 'protein50s' ? 'is-active' : ''}" data-target="protein50s" style="cursor:pointer;" opacity="${hi('protein50s')}">
          <ellipse cx="356" cy="176" rx="68" ry="32" fill="#a78bfa" fill-opacity="${activeTarget === 'protein50s' ? 0.95 : 0.72}" stroke="#ddd6fe" stroke-width="${sw('protein50s')}"/>
          <text x="356" y="180" text-anchor="middle" font-size="13" font-weight="800" fill="#1e1b4b">3. 50S Ribosome</text>
        </g>
      </svg>
    `;
  }

  // Refined Flat Bauhaus Lineless Clinician Characters for Step 5 Ward Round (zero gradients/shadows)
  function renderClinicianSVG(role, mood) {
    const isStaff = role === 'staff';
    const accent = isStaff ? '#f59e0b' : '#2dd4bf';
    const coat = '#f1f5f9';
    const coatShade = '#cbd5e1';
    const shirt = isStaff ? '#1e3a8a' : '#0f766e';
    const hair = isStaff ? '#334155' : '#1e293b';
    const skin = '#fed7aa';
    const skinShade = '#fdba74';
    const mouth = mood === 'happy'
      ? '<path d="M98,86 Q110,96 122,86" fill="none" stroke="#7c2d12" stroke-width="3" stroke-linecap="round"/>'
      : mood === 'thinking'
      ? '<line x1="102" y1="88" x2="118" y2="86" stroke="#7c2d12" stroke-width="2.8" stroke-linecap="round"/>'
      : '<path d="M101,87 Q110,92 119,87" fill="none" stroke="#7c2d12" stroke-width="2.6" stroke-linecap="round"/>';

    const glasses = isStaff
      ? `
        <rect x="86" y="68" width="20" height="13" rx="5" fill="#e0f2fe" fill-opacity="0.35" stroke="#0f172a" stroke-width="2.6"/>
        <rect x="114" y="68" width="20" height="13" rx="5" fill="#e0f2fe" fill-opacity="0.35" stroke="#0f172a" stroke-width="2.6"/>
        <line x1="106" y1="74" x2="114" y2="74" stroke="#0f172a" stroke-width="2.6"/>
      `
      : '';

    const hairShape = isStaff
      ? `
        <path d="M76,68 Q78,34 110,34 Q142,34 144,68 L138,56 Q110,48 82,56 Z" fill="${hair}"/>
        <path d="M84,48 Q110,42 134,50" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
      `
      : `
        <path d="M74,72 Q76,34 110,34 Q144,34 146,72 L140,60 Q116,44 80,60 Z" fill="${hair}"/>
        <polygon points="94,38 106,28 112,38" fill="${hair}"/>
      `;

    return `
      <svg viewBox="0 0 220 220" class="ab-clinician-svg" aria-hidden="true">
        <circle cx="110" cy="110" r="88" fill="${accent}" opacity="0.14"/>
        <circle cx="110" cy="110" r="74" fill="#171b31" opacity="0.82"/>
        <g class="ab-float">
          <!-- Shoulders & White Coat -->
          <path d="M52,188 Q54,116 110,116 Q166,116 168,188 Z" fill="${coat}"/>
          <path d="M110,116 Q166,116 168,188 L110,188 Z" fill="${coatShade}" opacity="0.45"/>
          <!-- Inner Shirt / Scrub -->
          <polygon points="92,116 128,116 110,164" fill="${shirt}"/>
          <!-- Coat Lapels -->
          <polygon points="88,116 98,116 108,158 84,142" fill="#e2e8f0"/>
          <polygon points="132,116 122,116 112,158 136,142" fill="#cbd5e1"/>
          <!-- Stethoscope -->
          <path d="M86,116 Q82,148 102,154 Q118,158 134,142 Q140,132 134,116" fill="none" stroke="#334155" stroke-width="5.5" stroke-linecap="round"/>
          <circle cx="136" cy="146" r="8" fill="#64748b"/>
          <circle cx="136" cy="146" r="4" fill="#e2e8f0"/>
          <!-- ID Badge -->
          <rect x="68" y="146" width="22" height="15" rx="3" fill="${accent}"/>
          <rect x="72" y="150" width="14" height="3" rx="1.5" fill="#0f172a" opacity="0.7"/>
          <rect x="72" y="155" width="9" height="2.5" rx="1" fill="#0f172a" opacity="0.5"/>
          <!-- Head (no neck segment, sits directly on collar) -->
          <circle cx="110" cy="76" r="32" fill="${skin}"/>
          <path d="M110,44 A32,32 0 0,1 110,108 Z" fill="${skinShade}" opacity="0.28"/>
          ${hairShape}
          <!-- Eyes -->
          <circle class="ab-wink" cx="96" cy="75" r="3.4" fill="#0f172a"/>
          <circle cx="124" cy="75" r="3.4" fill="#0f172a"/>
          ${glasses}
          ${mouth}
        </g>
      </svg>
    `;
  }

  window.ANTIBIOTIE_ART = {
    renderDrugSVG,
    renderBugSVG,
    renderBugMiniSVG,
    renderCellDiagramSVG,
    renderClinicianSVG,
    DRUG_BODIES,
    BUG_BODIES,
    AGAR_BACKDROPS
  };
})();
