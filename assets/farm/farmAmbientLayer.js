/* Sky Garden Farm — Pure Monument Valley Geometric SVG Artwork (Light & Dark + Rich 0% Base + T2/T3 Evolutions + Winking Ida) */
(function () {
  const PAL = {
    light: {
      skyTop: '#b7e5e6', skyMid1: '#dff2f2', skyMid2: '#f7e5ec', skyBot: '#fde2cf',
      cloudHi: '#ffffff', cloudMid: '#f6ecf4', cloudSh: '#d7e8f0',
      spire1: '#9ec9c9', spire2: '#c5d9df',
      pinkTop: '#fff5e6', pinkL: '#f7b5c0', pinkR: '#dd8899',
      peachTop: '#fff3dc', peachL: '#f8c6a9', peachR: '#e19c81',
      mintTop: '#e7f9f5', mintL: '#97d6cc', mintR: '#64ada3',
      stoneTop: '#faf4ef', stoneL: '#e5d4ca', stoneR: '#c6afa8',
      grassTop: '#bce5a8', grassL: '#8ec980', grassR: '#6ca667',
      fence: '#f9e3e8',
      water1: '#7cd5e3', water2: '#b6edf4', wf: '#f0fdff',
      domeBlue: '#8abce8', domeBlueS: '#6195c9',
      domeMint: '#79c2b7', domeMintS: '#4f968c',
      domePink: '#f29ab0', domePinkS: '#cc6f87',
      domeGold: '#f7c959', domeGoldS: '#d49a30',
      win: '#5d3d52', lantern: '#ffe89c', glow: '#fff2b8',
      bridgeGlow: '#4fd1be', ringStroke: '#2b7a78',
      idaOutline: '#9db5c4', idaEye: '#2b394a', idaBlush: '#f5a3b7',
      cubeTop: '#fff3e2', cubeL: '#f6a092', cubeR: '#d86e7c'
    },
    dark: {
      skyTop: '#0b1024', skyMid1: '#1a2046', skyMid2: '#39285a', skyBot: '#5c366b',
      cloudHi: '#333b6b', cloudMid: '#252950', cloudSh: '#171c3a',
      spire1: '#232852', spire2: '#312c5c',
      pinkTop: '#d3c1f2', pinkL: '#7a4f88', pinkR: '#4b2d5e',
      peachTop: '#a4b9e6', peachL: '#4c568a', peachR: '#2b325c',
      mintTop: '#85ede0', mintL: '#2e727e', mintR: '#194857',
      stoneTop: '#96acd6', stoneL: '#424d7a', stoneR: '#242b4d',
      grassTop: '#367173', grassL: '#214d56', grassR: '#163542',
      fence: '#9fb4e0',
      water1: '#1a6e8a', water2: '#38adc4', wf: '#85f8e9',
      domeBlue: '#6392db', domeBlueS: '#395fa1',
      domeMint: '#5eead4', domeMintS: '#279e96',
      domePink: '#eb83b0', domePinkS: '#b04e7d',
      domeGold: '#ffdd82', domeGoldS: '#d69b3b',
      win: '#ffe28a', lantern: '#ffe89c', glow: '#ffe28a',
      bridgeGlow: '#5eead4', ringStroke: '#5eead4',
      idaOutline: '#5eead4', idaEye: '#182238', idaBlush: '#f284b6',
      cubeTop: '#ffd9c4', cubeL: '#ff9484', cubeR: '#d95868'
    }
  };

  function isoBox(cx, cy, rx, ry, h, topC, leftC, rightC) {
    return `
      <polygon points="${cx},${cy - ry} ${cx + rx},${cy} ${cx},${cy + ry} ${cx - rx},${cy}" fill="${topC}"/>
      <polygon points="${cx - rx},${cy} ${cx},${cy + ry} ${cx},${cy + ry + h} ${cx - rx},${cy + h}" fill="${leftC}"/>
      <polygon points="${cx + rx},${cy} ${cx},${cy + ry} ${cx},${cy + ry + h} ${cx + rx},${cy + h}" fill="${rightC}"/>
    `;
  }

  function cloudBank(cx, cy, s, P, op) {
    return `<g transform="translate(${cx},${cy}) scale(${s})" opacity="${op == null ? 0.85 : op}">
      <ellipse cx="0" cy="12" rx="68" ry="22" fill="${P.cloudSh}" opacity="0.55"/>
      <circle cx="-36" cy="4" r="24" fill="${P.cloudMid}"/>
      <circle cx="34" cy="6" r="22" fill="${P.cloudMid}"/>
      <circle cx="-12" cy="-6" r="30" fill="${P.cloudHi}"/>
      <circle cx="18" cy="-2" r="25" fill="${P.cloudHi}"/>
      <ellipse cx="0" cy="10" rx="54" ry="15" fill="${P.cloudHi}" opacity="0.88"/>
    </g>`;
  }

  function onionDome(cx, cy, r, c1, c2, spireC) {
    return `
      <path d="M${cx - r},${cy} Q${cx - r},${cy - r * 1.18} ${cx},${cy - r * 1.78} Q${cx + r},${cy - r * 1.18} ${cx + r},${cy} Z" fill="${c1}"/>
      <path d="M${cx},${cy - r * 1.78} Q${cx + r},${cy - r * 1.18} ${cx + r},${cy} L${cx},${cy} Z" fill="${c2}"/>
      <path d="M${cx - r * 0.45},${cy - r * 0.35} Q${cx - r * 0.5},${cy - r * 1.0} ${cx - r * 0.1},${cy - r * 1.45}" fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2" stroke-linecap="round"/>
      <line x1="${cx}" y1="${cy - r * 1.78}" x2="${cx}" y2="${cy - r * 2.4}" stroke="${spireC}" stroke-width="1.9" stroke-linecap="round"/>
      <circle cx="${cx}" cy="${cy - r * 2.48}" r="2.7" fill="${spireC}"/>
    `;
  }

  function isoStairs(x1, y1, x2, y2, steps, w, topC, sideC) {
    let out = '';
    const dx = (x2 - x1) / steps, dy = (y2 - y1) / steps;
    for (let i = 0; i < steps; i++) {
      const sx = x1 + dx * i, sy = y1 + dy * i;
      out += `<polygon points="${sx},${sy} ${sx + w},${sy + w * 0.5} ${sx + w + dx},${sy + w * 0.5 + dy} ${sx + dx},${sy + dy}" fill="${topC}"/>`;
      out += `<polygon points="${sx},${sy} ${sx + dx},${sy + dy} ${sx + dx},${sy + dy + 9} ${sx},${sy + 9}" fill="${sideC}"/>`;
    }
    return out;
  }

  function pineTree(cx, cy, s, c1, c2, trunkC) {
    return `<g transform="translate(${cx},${cy}) scale(${s})">
      <ellipse cx="0" cy="4" rx="11" ry="4" fill="#0f172a" opacity="0.16"/>
      <rect x="-2.2" y="-5" width="4.4" height="10" fill="${trunkC}"/>
      <polygon points="0,-24 -13,-4 0,0" fill="${c1}"/><polygon points="0,-24 13,-4 0,0" fill="${c2}"/>
      <polygon points="0,-36 -10,-15 0,-11" fill="${c1}"/><polygon points="0,-36 10,-15 0,-11" fill="${c2}"/>
    </g>`;
  }

  function canopyTree(cx, cy, s, c1, c2, c3, trunkC) {
    return `<g transform="translate(${cx},${cy}) scale(${s})">
      <ellipse cx="0" cy="4" rx="13" ry="4.5" fill="#0f172a" opacity="0.16"/>
      <rect x="-2.5" y="-12" width="5" height="16" fill="${trunkC}"/>
      <circle cx="-9" cy="-18" r="10" fill="${c1}"/>
      <circle cx="9" cy="-17" r="9.5" fill="${c2}"/>
      <circle cx="0" cy="-25" r="12" fill="${c3}"/>
    </g>`;
  }

  function geoDuck(x, y, s, dir, variant) {
    const body = variant === 'mallard' ? '#4f968c' : variant === 'cream' ? '#fffbeb' : '#ffffff';
    const wing = variant === 'mallard' ? '#2b7a78' : variant === 'cream' ? '#fde68a' : '#dbeafe';
    const head = variant === 'mallard' ? '#1e6b5c' : body;
    return `<g transform="translate(${x},${y}) scale(${s * dir},${s})">
      <g class="${dir > 0 ? 'sf-swim' : 'sf-swim-r'}">
        <ellipse cx="0" cy="5.5" rx="11" ry="3.2" fill="#e0f7ff" opacity="0.58"/>
        <ellipse cx="0" cy="0" rx="9" ry="5.2" fill="${body}"/>
        <path d="M-5,-1 Q1,-4 6,1 Q0,3.5 -5,-1 Z" fill="${wing}"/>
        <polygon points="-8,-1 -12,-4 -9,2" fill="${body}"/>
        <circle cx="7.5" cy="-5" r="4.4" fill="${head}"/>
        <ellipse cx="12" cy="-4.3" rx="3.4" ry="1.6" fill="#f59e0b"/>
        <circle cx="8.8" cy="-6" r="1" fill="#1e293b"/>
      </g>
    </g>`;
  }

  function geoDuckling(x, y, s, dir) {
    return `<g transform="translate(${x},${y}) scale(${s * dir},${s})">
      <g class="${dir > 0 ? 'sf-swim' : 'sf-swim-r'}">
        <ellipse cx="0" cy="3.5" rx="6" ry="2" fill="#e0f7ff" opacity="0.55"/>
        <ellipse cx="0" cy="0" rx="5" ry="3.4" fill="#fde047"/>
        <circle cx="4.5" cy="-3.2" r="3" fill="#fef08a"/>
        <polygon points="7,-3.5 9.8,-2.8 7,-2" fill="#f97316"/>
        <circle cx="5.4" cy="-3.8" r="0.75" fill="#1e293b"/>
      </g>
    </g>`;
  }

  function geoKoi(x, y, s, rot, kind) {
    const body = kind === 'gold' ? '#facc15' : kind === 'white' ? '#ffffff' : kind === 'coral' ? '#fb7185' : '#fb923c';
    const spot = kind === 'gold' ? '#f59e0b' : kind === 'white' ? '#ef4444' : kind === 'coral' ? '#fff1f2' : '#fff7ed';
    const fin  = kind === 'gold' ? '#fde047' : kind === 'white' ? '#e2e8f0' : kind === 'coral' ? '#fda4af' : '#fdba74';
    return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">
      <g class="sf-swim">
        <polygon points="-9,0 -17,-5.5 -14.5,0 -17,5.5" fill="${fin}" opacity="0.92"/>
        <ellipse cx="1" cy="-5.2" rx="4.2" ry="1.8" fill="${fin}" transform="rotate(-24 1 -5.2)"/>
        <ellipse cx="1" cy="5.2" rx="4.2" ry="1.8" fill="${fin}" transform="rotate(24 1 5.2)"/>
        <ellipse cx="0" cy="0" rx="10.5" ry="4.2" fill="${body}"/>
        <ellipse cx="2.5" cy="-0.4" rx="3.8" ry="2.2" fill="${spot}"/>
        <circle cx="-3.5" cy="0.6" r="1.8" fill="${spot}"/>
        <circle cx="7.4" cy="-1.5" r="0.95" fill="#0f172a"/>
        <circle cx="7.4" cy="1.5" r="0.95" fill="#0f172a"/>
      </g>
    </g>`;
  }

  function geoSheep(x, y, s, dir, cream) {
    const wool = cream ? '#fffbeb' : '#ffffff';
    const woolSh = cream ? '#fef3c7' : '#e2e8f0';
    return `<g transform="translate(${x},${y}) scale(${s * dir},${s})">
      <ellipse cx="0" cy="8.5" rx="11.5" ry="3.8" fill="#0f172a" opacity="0.18"/>
      <rect x="-6.5" y="2.5" width="2.4" height="6" rx="1.1" fill="#475569"/>
      <rect x="-2" y="3" width="2.4" height="5.8" rx="1.1" fill="#334155"/>
      <rect x="3.5" y="2.5" width="2.4" height="6" rx="1.1" fill="#475569"/>
      <circle cx="-6" cy="-1.5" r="5.6" fill="${woolSh}"/>
      <circle cx="0" cy="-4.5" r="6.5" fill="${wool}"/>
      <circle cx="5.5" cy="-1" r="5.5" fill="${woolSh}"/>
      <circle cx="-1.5" cy="0.5" r="5.8" fill="${wool}"/>
      <circle cx="2.5" cy="-2" r="5.2" fill="${wool}"/>
      <ellipse cx="10.5" cy="-2.8" rx="4.4" ry="3.6" fill="#475569"/>
      <ellipse cx="8.2" cy="-5.2" rx="2.6" ry="1.4" fill="#334155" transform="rotate(-25 8.2 -5.2)"/>
      <circle cx="11.8" cy="-3.5" r="0.95" fill="#ffffff"/>
      <circle cx="12" cy="-3.5" r="0.45" fill="#0f172a"/>
    </g>`;
  }

  function geoWolf(x, y, s, dir) {
    return `<g transform="translate(${x},${y}) scale(${s * dir},${s})">
      <ellipse cx="0" cy="9" rx="12" ry="4" fill="#0f172a" opacity="0.22"/>
      <path d="M-9,-1 Q-17,-6 -15,-12 Q-9,-9 -6,-3 Z" fill="#64748b"/>
      <rect x="-6.5" y="2.5" width="2.5" height="6.5" rx="1.2" fill="#334155"/>
      <rect x="3.5" y="2.5" width="2.5" height="6.5" rx="1.2" fill="#334155"/>
      <ellipse cx="0" cy="-2" rx="10.5" ry="6" fill="#475569"/>
      <circle cx="1.5" cy="-4.5" r="4.4" fill="#f8fafc" opacity="0.9"/>
      <circle cx="-3" cy="-3.8" r="3.8" fill="#e2e8f0" opacity="0.88"/>
      <polygon points="5,-7.5 7.5,-15 10.5,-8" fill="#475569"/>
      <polygon points="9.5,-8 12.5,-14.5 14,-7" fill="#334155"/>
      <ellipse cx="11" cy="-4" rx="5.5" ry="4.2" fill="#475569"/>
      <ellipse cx="15.2" cy="-3" rx="3.2" ry="2" fill="#cbd5e1"/>
      <circle cx="17.8" cy="-3.4" r="1.2" fill="#0f172a"/>
      <circle cx="12.2" cy="-5.2" r="1.4" fill="#ffd97d"/>
      <circle cx="12.5" cy="-5.2" r="0.6" fill="#0f172a"/>
    </g>`;
  }

  function geoPig(x, y, s, dir, flowerCrown) {
    return `<g transform="translate(${x},${y}) scale(${s * dir},${s})">
      <ellipse cx="0" cy="8" rx="11" ry="3.8" fill="#0f172a" opacity="0.18"/>
      <path d="M-10,-2 Q-14,-5 -12,-7 Q-10,-8 -11,-4" fill="none" stroke="#ec4899" stroke-width="1.4" stroke-linecap="round"/>
      <rect x="-6.5" y="2.5" width="2.6" height="5.5" rx="1.2" fill="#ec4899"/>
      <rect x="-1.5" y="3" width="2.6" height="5.2" rx="1.2" fill="#db2777"/>
      <rect x="3.8" y="2.5" width="2.6" height="5.5" rx="1.2" fill="#ec4899"/>
      <ellipse cx="0" cy="-2" rx="10.5" ry="6.8" fill="#f9a8d4"/>
      <ellipse cx="-1" cy="-3.5" rx="7.5" ry="4.2" fill="#fbcfe8" opacity="0.65"/>
      <polygon points="5.5,-7.5 7.8,-12 10.2,-7.8" fill="#f472b6"/>
      <polygon points="9.2,-7.8 11.8,-11.5 13,-7" fill="#ec4899"/>
      <circle cx="9.2" cy="-4" r="5.4" fill="#fbcfe8"/>
      <circle cx="10" cy="-5.4" r="1" fill="#1e293b"/>
      <circle cx="8.2" cy="-2.8" r="1.4" fill="#f472b6" opacity="0.55"/>
      <ellipse cx="13.8" cy="-3" rx="3" ry="2.3" fill="#f472b6"/>
      <circle cx="13" cy="-3.2" r="0.6" fill="#831843"/>
      <circle cx="14.7" cy="-3.2" r="0.6" fill="#831843"/>
      ${flowerCrown ? '<circle cx="8.5" cy="-9.5" r="2" fill="#ffd97d"/><circle cx="11.2" cy="-9.2" r="1.8" fill="#5eead4"/>' : ''}
    </g>`;
  }

  function geoCow(x, y, s, dir) {
    return `<g transform="translate(${x},${y}) scale(${s * dir},${s})">
      <ellipse cx="0" cy="8.5" rx="12" ry="4" fill="#0f172a" opacity="0.18"/>
      <rect x="-8" y="2.5" width="2.6" height="6" rx="1.1" fill="#334155"/>
      <rect x="-1.5" y="2.8" width="2.6" height="5.8" rx="1.1" fill="#1e293b"/>
      <rect x="4.5" y="2.5" width="2.6" height="6" rx="1.1" fill="#334155"/>
      <ellipse cx="0" cy="-2" rx="11.5" ry="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.6"/>
      <ellipse cx="-3.5" cy="-4" rx="4.4" ry="3" fill="#1e293b"/>
      <ellipse cx="4.2" cy="0.5" rx="3.2" ry="2.2" fill="#1e293b"/>
      <polygon points="7.5,-8.5 8.8,-12 10.5,-8.8" fill="#cbd5e1"/>
      <circle cx="10.5" cy="-5" r="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.6"/>
      <ellipse cx="14.2" cy="-3.4" rx="3.2" ry="2.4" fill="#fda4af"/>
      <circle cx="11.6" cy="-6" r="1" fill="#0f172a"/>
    </g>`;
  }

  function geoFox(x, y, s) {
    return `<g transform="translate(${x},${y}) scale(${s})">
      <ellipse cx="0" cy="6" rx="10" ry="3.2" fill="#0f172a" opacity="0.2"/>
      <ellipse cx="7" cy="2" rx="5.5" ry="3" fill="#f97316"/>
      <ellipse cx="10.5" cy="1.8" rx="2.8" ry="1.8" fill="#fff7ed"/>
      <ellipse cx="-1" cy="1" rx="7.5" ry="4.5" fill="#ea580c"/>
      <circle cx="-6" cy="-2" r="4.2" fill="#f97316"/>
      <polygon points="-8.5,-5 -7.5,-10 -4.5,-5.5" fill="#ea580c"/>
      <polygon points="-5,-5.5 -3.2,-9.8 -2,-5" fill="#ea580c"/>
      <circle cx="-7.5" cy="-2.4" r="0.85" fill="#0f172a"/>
    </g>`;
  }

  function floatingCube(cx, cy, s, P, delay) {
    return `<g transform="translate(${cx},${cy}) scale(${s})">
      <g class="sf-cube" style="animation-delay:${delay || 0}s">
        <polygon points="0,-11 11,-5 0,1 -11,-5" fill="${P.cubeTop}"/>
        <polygon points="-11,-5 0,1 0,12 -11,6" fill="${P.cubeL}"/>
        <polygon points="11,-5 0,1 0,12 11,6" fill="${P.cubeR}"/>
      </g>
    </g>`;
  }

  function fairyGarland(x1, y1, x2, y2, count, isDark) {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + 12;
    let bulbs = '';
    for (let i = 1; i < count; i++) {
      const t = i / count;
      const bx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
      const by = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2;
      const col = i % 2 ? '#ffe28a' : (isDark ? '#5eead4' : '#f9a8d4');
      bulbs += `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="5" fill="${col}" opacity="${isDark ? 0.38 : 0.28}"/>`;
      bulbs += `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="2.2" fill="${col}"/>`;
    }
    return `<g>
      <path d="M${x1},${y1} Q${mx},${my} ${x2},${y2}" fill="none" stroke="${isDark ? '#9bb0de' : '#b894a8'}" stroke-width="1" opacity="0.65"/>
      ${bulbs}
    </g>`;
  }

  function sacredCrystal(cx, cy, glowC, dark, celestial) {
    return `<g class="sf-crystal" transform="translate(${cx},${cy})">
      <circle cx="0" cy="0" r="${celestial ? 36 : 26}" fill="${glowC}" opacity="${dark ? 0.32 : 0.42}"/>
      <ellipse cx="0" cy="0" rx="26" ry="8" fill="none" stroke="${dark ? '#5eead4' : '#ffffff'}" stroke-width="1.5" opacity="0.88"/>
      ${celestial ? `<g class="sf-halo" stroke="#ffd97d" fill="none" stroke-width="1.2" opacity="0.82"><circle cx="0" cy="0" r="24" stroke-dasharray="4 5"/><polygon points="0,-24 21,12 -21,12" stroke-opacity="0.5"/></g>` : ''}
      <polygon points="0,-18 10,0 0,18 -10,0" fill="${dark ? '#eef2ff' : '#ffffff'}"/>
      <polygon points="0,-18 10,0 0,18" fill="${dark ? '#5eead4' : '#f5b3be'}" opacity="0.72"/>
      <circle cx="-18" cy="-12" r="2" fill="#ffd97d"/>
      <circle cx="19" cy="-8" r="1.8" fill="#fbcfe8"/>
    </g>`;
  }

  function geoFlowers(pts, dark) {
    const cols = dark ? ['#f284b6', '#5eead4', '#ffd97d', '#ffffff'] : ['#f284b6', '#ffffff', '#ffd97d', '#79c2b7'];
    return pts.map(([x, y], i) =>
      `<g transform="translate(${x},${y})"><circle cx="0" cy="0" r="${i % 2 ? 3.5 : 2.8}" fill="${cols[i % 4]}"/><circle cx="0" cy="0" r="1.1" fill="#fffbeb"/></g>`
    ).join('');
  }

  function princessIda(cx, cy, P, isDark, isMastered) {
    return `<g class="sf-ida-body" transform="translate(${cx},${cy})">
      <circle cx="0" cy="-18" r="24" fill="${isDark ? '#5eead4' : '#ffffff'}" opacity="${isDark ? 0.24 : 0.42}"/>
      <g class="sf-tier-layer" data-sf-center-t3 style="opacity:${isMastered ? 1 : 0}">
        <circle cx="0" cy="-18" r="32" fill="#ffd97d" opacity="${isDark ? 0.24 : 0.34}"/>
        <ellipse cx="0" cy="-50" rx="9" ry="3" fill="none" stroke="#ffd97d" stroke-width="1.8"/>
        <g transform="translate(22,4)">
          <rect x="-5.5" y="-26" width="11" height="26" rx="1.5" fill="#f5c44e" stroke="#d49a30" stroke-width="0.8"/>
          <line x1="-5.5" y1="-17" x2="5.5" y2="-17" stroke="#d49a30" stroke-width="0.8"/>
          <line x1="-5.5" y1="-8" x2="5.5" y2="-8" stroke="#d49a30" stroke-width="0.8"/>
          <circle cx="0" cy="-21.5" r="2.2" fill="#1b2736"/><circle cx="0" cy="-21.5" r="0.9" fill="#ffffff"/>
        </g>
      </g>
      <ellipse cx="0" cy="4" rx="9" ry="3.2" fill="#0f172a" opacity="0.22"/>
      <line x1="-2.5" y1="-2" x2="-2.5" y2="4" stroke="#2d3748" stroke-width="1.8" stroke-linecap="round"/>
      <line x1="2.5" y1="-2" x2="2.5" y2="4" stroke="#2d3748" stroke-width="1.8" stroke-linecap="round"/>
      <polygon points="0,-24 -10,-1 10,-1" fill="#ffffff" stroke="${P.idaOutline}" stroke-width="0.8"/>
      <polygon points="0,-24 10,-1 2,-1" fill="#e6eef5" opacity="0.55"/>
      <circle cx="0" cy="-24" r="6.8" fill="#fff8f2" stroke="${P.idaOutline}" stroke-width="0.7"/>
      <circle cx="-3.8" cy="-22.6" r="1.3" fill="${P.idaBlush}" opacity="0.75"/>
      <circle cx="3.8" cy="-22.6" r="1.3" fill="${P.idaBlush}" opacity="0.75"/>
      <circle cx="-2.3" cy="-24.3" r="1.15" fill="${P.idaEye}"/>
      <circle class="sf-ida-eye-open" cx="2.3" cy="-24.3" r="1.15" fill="${P.idaEye}"/>
      <path class="sf-ida-eye-wink" d="M1.1,-24.2 Q2.4,-25.6 3.7,-24.2" fill="none" stroke="${P.idaEye}" stroke-width="1.35" stroke-linecap="round"/>
      <path d="M-1.3,-21.8 Q0,-20.6 1.3,-21.8" fill="none" stroke="${P.idaEye}" stroke-width="0.9" stroke-linecap="round"/>
      <polygon points="0,-46 -7.6,-28.5 7.6,-28.5" fill="#ffffff" stroke="${P.idaOutline}" stroke-width="0.8"/>
      <polygon points="0,-46 7.6,-28.5 1.5,-28.5" fill="#dbe7f0" opacity="0.5"/>
      <path class="sf-ida-spark" d="M12,-31 L13.4,-27.4 L17,-26 L13.4,-24.6 L12,-21 L10.6,-24.6 L7,-26 L10.6,-27.4 Z" fill="#ffd97d"/>
    </g>`;
  }

  function renderSkyFarmSVG(zonePctMap, opts) {
    const cfg = window.SKY_FARM_CONFIG;
    const isDark = !!(opts && opts.dark);
    const uid = (opts && opts.uid) || 'sf0';
    const P = isDark ? PAL.dark : PAL.light;
    const tOf = id => cfg.tierOf((zonePctMap && zonePctMap[id]) || 0);

    const tMSK = tOf('MSK'), tRepro = tOf('Repro'), tB10 = tOf('B10'), tB5 = tOf('B5');
    const tB6 = tOf('B6'), tB4 = tOf('B4'), tRS = tOf('RS'), tB3 = tOf('B3');
    const tB7 = tOf('B7'), tPar = tOf('Parasit'), tB9 = tOf('B9'), tB8 = tOf('B8');
    const anyTopT3 = (tMSK >= 3 || tB10 >= 3 || tB5 >= 3);
    const centerT3 = (tB4 >= 3 || tB10 >= 3);

    const nightSkyExtras = isDark ? `<g>
      <circle cx="332" cy="96" r="36" fill="url(#sfMoon_${uid})"/>
      <path d="M335,74 a18,18 0 1,0 21,25 a14.5,14.5 0 1,1 -21,-25z" fill="#ffe89c"/>
      <g fill="#e8efff" opacity="0.78">
        <circle cx="78" cy="76" r="1.4"/><circle cx="248" cy="54" r="1.2"/><circle cx="408" cy="48" r="1.5"/>
        <circle cx="645" cy="64" r="1.3"/><circle cx="785" cy="88" r="1.2"/><circle cx="912" cy="142" r="1.5"/>
        <circle cx="68" cy="368" r="1.1"/><circle cx="932" cy="410" r="1.2"/><circle cx="56" cy="665" r="1.3"/>
        <circle cx="935" cy="705" r="1.2"/><circle cx="318" cy="935" r="1.2"/><circle cx="715" cy="942" r="1.4"/>
      </g>
      <g fill="#ffe89c" opacity="0.72">
        <path d="M408,42 l1.2,4.5 4.5,1.2 -4.5,1.2 -1.2,4.5 -1.2,-4.5 -4.5,-1.2 4.5,-1.2z"/>
        <path d="M785,82 l1,4 4,1 -4,1 -1,4 -1,-4 -4,-1 4,-1z"/>
      </g>
    </g>` : `<g><circle cx="335" cy="96" r="72" fill="#fff7da" opacity="0.58"/></g>`;

    return `<svg class="sf-layers-svg" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Monument Valley Floating Sky Garden Farm">
      <defs>
        <linearGradient id="sfSky_${uid}" x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0%" stop-color="${P.skyTop}"/>
          <stop offset="38%" stop-color="${P.skyMid1}"/>
          <stop offset="72%" stop-color="${P.skyMid2}"/>
          <stop offset="100%" stop-color="${P.skyBot}"/>
        </linearGradient>
        <linearGradient id="sfAurora_${uid}" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stop-color="#5eead4" stop-opacity="0"/>
          <stop offset="28%" stop-color="#5eead4" stop-opacity="${isDark ? 0.34 : 0.28}"/>
          <stop offset="55%" stop-color="#f284b6" stop-opacity="${isDark ? 0.36 : 0.28}"/>
          <stop offset="82%" stop-color="#ffd97d" stop-opacity="${isDark ? 0.32 : 0.26}"/>
          <stop offset="100%" stop-color="#ffd97d" stop-opacity="0"/>
        </linearGradient>
        <radialGradient id="sfMoon_${uid}" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffe799" stop-opacity="0.52"/>
          <stop offset="100%" stop-color="#ffe799" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="sfLantern_${uid}" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${P.lantern}" stop-opacity="${isDark ? 0.88 : 0.62}"/>
          <stop offset="55%" stop-color="${P.lantern}" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="${P.lantern}" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="sfRainbow_${uid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f284b6" stop-opacity="0.76"/>
          <stop offset="33%" stop-color="#ffd97d" stop-opacity="0.76"/>
          <stop offset="66%" stop-color="#5eead4" stop-opacity="0.76"/>
          <stop offset="100%" stop-color="#93c5fd" stop-opacity="0.76"/>
        </linearGradient>
        <filter id="sfMist_${uid}" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="12"/>
        </filter>
      </defs>

      <rect width="1000" height="1000" fill="url(#sfSky_${uid})"/>
      ${nightSkyExtras}

      <!-- Tier 3 Celestial Aurora Sky Ribbon -->
      <g class="sf-tier-layer" data-sf-aurora style="opacity:${anyTopT3 ? 1 : 0}" filter="url(#sfMist_${uid})">
        <path d="M40,180 Q290,50 540,150 T960,110" fill="none" stroke="url(#sfAurora_${uid})" stroke-width="58" stroke-linecap="round"/>
      </g>

      <!-- Sacred Geometry Halo Rings -->
      <g fill="none" stroke="${P.ringStroke}" stroke-opacity="${isDark ? 0.16 : 0.12}" stroke-width="1.2">
        <circle cx="525" cy="245" r="115"/>
        <circle cx="525" cy="245" r="158" stroke-dasharray="4 6"/>
        <circle cx="525" cy="245" r="205" stroke-opacity="0.08"/>
      </g>

      <!-- Distant Misty Onion-Dome Spires -->
      <g fill="${P.spire2}" opacity="${isDark ? 0.38 : 0.34}">
        <path d="M55,440 V250 q0,-22 22,-36 q22,14 22,36 V440 Z"/>
        <path d="M398,310 V140 q0,-20 20,-34 q20,14 20,34 V310 Z"/>
        <path d="M895,435 V240 q0,-22 22,-36 q22,14 22,36 V435 Z"/>
      </g>
      <g fill="${P.spire1}" opacity="${isDark ? 0.44 : 0.38}">
        <path d="M615,390 V245 q0,-18 18,-30 q18,12 18,30 V390 Z"/>
        <path d="M250,760 V635 q0,-18 18,-30 q18,12 18,30 V760 Z"/>
        <path d="M740,730 V605 q0,-18 18,-30 q18,12 18,30 V730 Z"/>
      </g>

      <!-- Back Billowing Cloud Banks -->
      <g class="sf-cloud-1">
        ${cloudBank(250, 92, 1.35, P, 0.78)}
        ${cloudBank(760, 108, 1.45, P, 0.76)}
        ${cloudBank(495, 395, 1.55, P, 0.68)}
      </g>
      <g class="sf-cloud-2">
        ${cloudBank(118, 490, 1.3, P, 0.74)}
        ${cloudBank(895, 485, 1.35, P, 0.72)}
        ${cloudBank(520, 925, 2.0, P, 0.78)}
      </g>

      <!-- 1. MSK -->
      <g>
        <path d="M130,96 A120,120 0 0,1 292,178" fill="none" stroke="url(#sfRainbow_${uid})" stroke-width="18" stroke-linecap="round"/>
        <polygon points="135,44 236,146 158,192 78,144" fill="${P.stoneL}"/>
        <polygon points="135,44 236,146 196,170 135,96" fill="${P.stoneR}"/>
        <polygon points="135,44 78,144 118,162" fill="${P.stoneTop}"/>
        <path d="M118,136 V108 a18,18 0 0,1 36,0 V136 Z" fill="${isDark ? '#121830' : '#5e5364'}"/>
        <polygon points="124,124 148,124 156,214 120,214" fill="${P.water1}"/>
        <line x1="136" y1="126" x2="136" y2="210" stroke="${P.wf}" stroke-width="4.5" stroke-linecap="round" class="sf-wf-stream"/>
        <ellipse cx="148" cy="214" rx="46" ry="20" fill="${P.water2}"/>
        ${isoBox(182, 232, 92, 46, 108, P.mintTop, P.mintL, P.mintR)}
        <polygon points="154,220 210,192 254,214 198,242" fill="${P.water1}" opacity="0.88"/>
        <path d="M196,336 V282 a14,14 0 0,1 28,0 V336 Z" fill="${P.skyMid1}" opacity="0.72"/>
        <path d="M234,318 V268 a13,13 0 0,1 26,0 V318 Z" fill="${P.skyMid1}" opacity="0.72"/>
        <polygon points="146,254 172,267 172,412 146,399" fill="${P.water1}"/>
        <line x1="159" y1="262" x2="159" y2="404" stroke="${P.wf}" stroke-width="4.5" stroke-linecap="round" class="sf-wf-stream"/>
        <polygon points="188,348 208,358 208,478 188,468" fill="${P.water1}"/>
        <line x1="198" y1="354" x2="198" y2="470" stroke="${P.wf}" stroke-width="3.8" stroke-linecap="round" class="sf-wf-stream"/>
        <ellipse cx="160" cy="410" rx="22" ry="8" fill="#ffffff" opacity="0.52" class="sf-pulse"/>
        ${canopyTree(86, 224, 1.12, '#e87a7c', '#c95360', '#f7a08c', '#6e4c44')}
        ${canopyTree(286, 212, 0.96, '#f59e0b', '#d97706', '#fde047', '#6e4c44')}
        ${geoFlowers([[92, 240], [108, 250], [218, 244], [254, 224]], isDark)}
        <g class="sf-tier-layer" data-sf-t2="MSK" style="opacity:${tMSK >= 2 ? 1 : 0}">
          ${geoFox(258, 228, 1.05)}
          ${fairyGarland(186, 252, 268, 222, 5, isDark)}
          ${geoFlowers([[118, 220], [198, 252], [238, 236]], isDark)}
        </g>
        <g class="sf-tier-layer" data-sf-t3="MSK" style="opacity:${tMSK >= 3 ? 1 : 0}">
          <path d="M112,72 A145,145 0 0,1 312,172" fill="none" stroke="url(#sfRainbow_${uid})" stroke-width="8" stroke-linecap="round" opacity="0.65"/>
          ${floatingCube(232, 92, 0.95, P, 0)}
          ${floatingCube(268, 128, 0.72, P, -1.4)}
        </g>
      </g>

      <!-- 2. B10 -->
      <g>
        ${isoStairs(366, 308, 444, 218, 10, 26, P.peachTop, P.pinkR)}
        <polygon points="444,218 530,178 686,256 686,408 530,330 444,376" fill="${P.pinkL}"/>
        <polygon points="530,178 686,256 686,408 530,330" fill="${P.pinkR}"/>
        <polygon points="444,218 530,178 686,256 600,296" fill="${P.pinkTop}"/>
        <path d="M474,386 V278 a44,44 0 0,1 88,0 V386 Z" fill="${P.skyMid1}" opacity="0.9"/>
        <path d="M582,396 V302 a28,28 0 0,1 56,0 V396 Z" fill="${P.skyMid1}" opacity="0.86"/>
        ${isoBox(530, 184, 38, 19, 46, P.peachTop, P.peachL, P.peachR)}
        <path d="M516,224 V196 a14,14 0 0,1 28,0 V224 Z" fill="${P.skyMid1}"/>
        ${onionDome(530, 168, 32, P.domePink, P.domePinkS, P.domeGold)}
        ${canopyTree(442, 196, 1.0, '#a855f7', '#ec4899', '#c084fc', '#5d3d52')}
        <g>
          <rect x="470" y="192" width="2.5" height="16" fill="#4f968c"/><circle cx="471" cy="189" r="8" fill="#ffd97d"/><circle cx="471" cy="189" r="3.5" fill="#7c4a21"/>
          <rect x="486" y="198" width="2.5" height="14" fill="#4f968c"/><circle cx="487" cy="196" r="7" fill="#ffd97d"/><circle cx="487" cy="196" r="3" fill="#7c4a21"/>
        </g>
        <g transform="translate(580,188)">
          <ellipse cx="0" cy="4" rx="11" ry="12" fill="#f5c44e"/>
          <line x1="-9" y1="0" x2="9" y2="0" stroke="#d49a30" stroke-width="1.6"/>
          <line x1="-10" y1="6" x2="10" y2="6" stroke="#d49a30" stroke-width="1.6"/>
          <circle cx="0" cy="8" r="2.6" fill="#5d3d52"/>
        </g>
        <g transform="translate(550,152)">
          <circle class="sf-bee" cx="0" cy="0" r="3" fill="#fde047"/>
          <circle class="sf-bee" cx="12" cy="8" r="2.5" fill="#fbbf24" style="animation-delay:-2.2s"/>
          <circle class="sf-bee" cx="-10" cy="12" r="2.3" fill="#fef08a" style="animation-delay:-3.8s"/>
        </g>
        ${geoFlowers([[464, 212], [496, 216], [566, 214], [596, 218], [528, 224]], isDark)}
        ${sacredCrystal(530, 86, P.glow, isDark, false)}
        <g class="sf-tier-layer" data-sf-t2="B10" style="opacity:${tB10 >= 2 ? 1 : 0}">
          ${fairyGarland(448, 220, 526, 218, 6, isDark)}
          ${fairyGarland(536, 218, 646, 252, 6, isDark)}
          <circle cx="456" cy="204" r="7" fill="#ffd97d"/><circle cx="456" cy="204" r="3" fill="#7c4a21"/>
          ${geoFlowers([[476, 240], [492, 232], [562, 234], [584, 242], [612, 248]], isDark)}
        </g>
        <g class="sf-tier-layer" data-sf-t3="B10" style="opacity:${tB10 >= 3 ? 1 : 0}">
          <polygon points="512,24 548,24 562,216 498,216" fill="${P.glow}" opacity="${isDark ? 0.14 : 0.22}"/>
          ${sacredCrystal(530, 86, P.glow, isDark, true)}
          ${floatingCube(474, 114, 0.85, P, -0.8)}
          ${floatingCube(592, 108, 0.8, P, -2.1)}
        </g>
      </g>

      <!-- 3. B5 -->
      <g>
        ${isoBox(690, 206, 24, 12, 98, P.peachTop, P.peachL, P.peachR)}
        ${onionDome(690, 196, 22, P.domeMint, P.domeMintS, P.domeGold)}
        <path d="M685,244 V226 a5,5 0 0,1 10,0 V244 Z" fill="${P.win}"/>
        ${isoBox(822, 274, 118, 59, 140, P.grassTop, P.peachL, P.peachR)}
        <path d="M840,408 V358 a16,16 0 0,1 32,0 V408 Z" fill="${P.skyMid1}" opacity="0.68"/>
        <path d="M884,390 V342 a15,15 0 0,1 30,0 V390 Z" fill="${P.skyMid1}" opacity="0.68"/>
        <polyline points="720,274 822,223 926,275" fill="none" stroke="${P.fence}" stroke-width="3.5" stroke-linecap="round"/>
        <polyline points="720,274 822,325 926,275" fill="none" stroke="${P.fence}" stroke-width="3.5" stroke-linecap="round"/>
        ${pineTree(792, 236, 1.05, '#79c2b7', '#4f968c', '#5d4a44')}
        ${pineTree(824, 226, 1.15, '#8ec980', '#5e9c63', '#5d4a44')}
        ${pineTree(896, 250, 1.1, '#79c2b7', '#4f968c', '#5d4a44')}
        ${geoSheep(768, 274, 1.0, 1, false)}
        ${geoWolf(824, 258, 1.02, 1)}
        ${geoSheep(862, 286, 0.96, -1, true)}
        ${geoSheep(810, 298, 0.88, 1, false)}
        ${geoFlowers([[752, 280], [802, 294], [872, 282], [842, 254], [742, 268]], isDark)}
        <g class="sf-tier-layer" data-sf-t2="B5" style="opacity:${tB5 >= 2 ? 1 : 0}">
          ${geoSheep(794, 278, 0.68, 1, true)}
          ${fairyGarland(722, 272, 822, 322, 6, isDark)}
          ${fairyGarland(822, 322, 924, 274, 6, isDark)}
          ${geoFlowers([[764, 258], [848, 304], [892, 276]], isDark)}
        </g>
        <g class="sf-tier-layer" data-sf-t3="B5" style="opacity:${tB5 >= 3 ? 1 : 0}">
          ${sacredCrystal(690, 134, P.glow, isDark, false)}
          ${floatingCube(876, 190, 0.8, P, -1.2)}
          <circle cx="822" cy="274" r="66" fill="${P.glow}" opacity="0.14"/>
        </g>
      </g>

      <!-- Central Monument Valley Mint Bridge + Winking Ida -->
      <g>
        <polygon points="432,442 560,366 694,433 670,448 560,392 456,456" fill="${P.mintTop}"/>
        <polygon points="432,442 560,366 560,384 432,460" fill="${P.mintL}"/>
        <polygon points="560,366 694,433 694,451 560,384" fill="${P.mintR}"/>
        <polyline points="444,448 560,378 682,438" fill="none" stroke="${P.bridgeGlow}" stroke-width="2.2" opacity="0.5"/>
        <polyline points="444,448 560,378 682,438" fill="none" stroke="${P.bridgeGlow}" stroke-width="4.5" stroke-linecap="round" class="sf-bridge-glow"/>
        ${princessIda(556, 384, P, isDark, centerT3)}
      </g>

      <!-- 4. Repro -->
      <g>
        ${isoBox(335, 422, 78, 39, 76, P.grassTop, P.peachL, P.peachR)}
        <polyline points="282,432 335,458 388,432" fill="none" stroke="${P.fence}" stroke-width="3" stroke-linecap="round"/>
        ${isoBox(330, 396, 28, 14, 26, '#f28482', '#d95b66', '#b54252')}
        <polygon points="300,396 330,372 360,396 330,410" fill="#e05a65"/>
        <polyline points="300,396 330,372 360,396" fill="none" stroke="#fff5e6" stroke-width="2"/>
        <rect x="313" y="405" width="11" height="14" fill="${P.win}" stroke="#fff5e6" stroke-width="1"/>
        <g transform="translate(366,420)"><ellipse cx="0" cy="0" rx="6.5" ry="4.5" fill="#ffffff"/><circle cx="5.2" cy="-3.6" r="3.2" fill="#ffffff"/><circle cx="5.2" cy="-6.8" r="1.4" fill="#ef4444"/><polygon points="8,-3.8 10.5,-3 8,-2.2" fill="#f59e0b"/></g>
        <circle cx="344" cy="434" r="3.8" fill="#ffd97d"/><circle cx="358" cy="437" r="3.6" fill="#ffd97d"/><circle cx="372" cy="432" r="3.5" fill="#fef08a"/>
        ${geoFlowers([[296, 424], [386, 418], [310, 438], [344, 446]], isDark)}
        <g class="sf-tier-layer" data-sf-t2="Repro" style="opacity:${tRepro >= 2 ? 1 : 0}">
          <circle cx="330" cy="390" r="5" fill="none" stroke="#8ec980" stroke-width="2.2"/><circle cx="330" cy="386" r="1.8" fill="#ffd97d"/>
          ${fairyGarland(284, 430, 386, 430, 5, isDark)}
          <g transform="translate(302,428) scale(-0.9,0.9)"><ellipse cx="0" cy="0" rx="6" ry="4" fill="#fffbeb"/><circle cx="5" cy="-3.2" r="2.8" fill="#fffbeb"/><circle cx="5" cy="-6" r="1.2" fill="#ef4444"/></g>
        </g>
        <g class="sf-tier-layer" data-sf-t3="Repro" style="opacity:${tRepro >= 3 ? 1 : 0}">
          ${floatingCube(330, 344, 0.72, P, -0.5)}
          <circle cx="335" cy="412" r="46" fill="${P.glow}" opacity="0.16"/>
        </g>
      </g>

      <!-- 5. B4 -->
      <g>
        ${isoBox(495, 562, 52, 26, 62, P.peachTop, P.pinkL, P.pinkR)}
        <path d="M491,558 Q493,536 495,518 Q498,536 501,558 Z" fill="${isDark ? '#4b2d5e' : '#7b5446'}"/>
        <circle cx="476" cy="510" r="24" fill="${isDark ? '#d96fa0' : '#f7b2ca'}"/>
        <circle cx="514" cy="508" r="23" fill="${isDark ? '#f284b6' : '#fbcfe8'}"/>
        <circle cx="495" cy="492" r="28" fill="${isDark ? '#f9a8d4' : '#ffe6f2'}"/>
        <circle cx="495" cy="490" r="18" fill="#ffffff" opacity="${isDark ? 0.25 : 0.55}"/>
        <g fill="#f9a8d4">
          <ellipse class="sf-petal" cx="482" cy="514" rx="4.2" ry="2.2"/>
          <ellipse class="sf-petal" cx="510" cy="504" rx="3.8" ry="2" style="animation-delay:-2.1s"/>
          <ellipse class="sf-petal" cx="496" cy="524" rx="3.8" ry="2" style="animation-delay:-4s"/>
        </g>
        <circle cx="495" cy="498" r="46" fill="${P.glow}" opacity="0.16"/>
        <g class="sf-tier-layer" data-sf-t2="B4" style="opacity:${tB4 >= 2 ? 1 : 0}">
          <circle cx="468" cy="526" r="3.5" fill="#ffe28a" class="sf-pulse"/>
          <circle cx="522" cy="524" r="3.5" fill="#ffe28a" class="sf-pulse" style="animation-delay:-1.4s"/>
          ${geoFlowers([[464, 558], [482, 566], [516, 562], [532, 556]], isDark)}
        </g>
        <g class="sf-tier-layer" data-sf-t3="B4" style="opacity:${tB4 >= 3 ? 1 : 0}">
          <g class="sf-halo" transform="translate(495,500)" fill="none" stroke="#ffd97d" stroke-width="1.3" opacity="0.72">
            <circle cx="0" cy="0" r="44" stroke-dasharray="5 6"/>
            <circle cx="0" cy="0" r="54" stroke-opacity="0.4"/>
          </g>
          <circle cx="495" cy="498" r="58" fill="${P.glow}" opacity="0.22"/>
        </g>
      </g>

      <!-- 6. RS -->
      <g>
        ${isoBox(690, 565, 66, 33, 82, P.grassTop, P.pinkL, P.pinkR)}
        ${isoBox(690, 492, 30, 15, 78, P.pinkTop, P.pinkL, P.pinkR)}
        ${onionDome(690, 480, 26, P.domeGold, P.domeGoldS, P.domePink)}
        <path d="M683,530 V513 a7,7 0 0,1 14,0 V530 Z" fill="${P.win}"/>
        <rect x="670" y="544" width="6" height="13" rx="3" fill="${P.win}"/>
        <rect x="704" y="544" width="6" height="13" rx="3" fill="${P.win}"/>
        ${geoFlowers([[664, 528], [672, 560], [712, 534], [716, 564]], isDark)}
        ${sacredCrystal(690, 412, P.glow, isDark, false)}
        <g class="sf-tier-layer" data-sf-t2="RS" style="opacity:${tRS >= 2 ? 1 : 0}">
          <path d="M666,560 Q676,526 690,496 Q708,528 714,562" fill="none" stroke="#64ada3" stroke-width="2.4" opacity="0.85"/>
          ${geoFlowers([[674, 512], [696, 504], [706, 520], [668, 544], [690, 568]], isDark)}
        </g>
        <g class="sf-tier-layer" data-sf-t3="RS" style="opacity:${tRS >= 3 ? 1 : 0}">
          ${sacredCrystal(690, 412, P.glow, isDark, true)}
          ${floatingCube(644, 450, 0.75, P, -1.6)}
          ${floatingCube(736, 444, 0.72, P, -0.4)}
        </g>
      </g>

      <!-- 7. B3 -->
      <g>
        ${isoBox(845, 568, 92, 46, 78, P.grassTop, P.peachL, P.peachR)}
        <polyline points="776,568 845,534 914,568" fill="none" stroke="${P.fence}" stroke-width="3" stroke-linecap="round"/>
        ${canopyTree(796, 542, 0.9, '#64ada3', '#4f968c', '#8ec980', '#5d4a44')}
        ${canopyTree(872, 526, 0.95, '#64ada3', '#4f968c', '#8ec980', '#5d4a44')}
        ${geoCow(834, 562, 0.94, 1)}
        ${geoCow(884, 574, 0.88, -1)}
        ${geoCow(812, 584, 0.8, 1)}
        ${geoFlowers([[808, 578], [882, 580], [834, 594]], isDark)}
        <g class="sf-tier-layer" data-sf-t2="B3" style="opacity:${tB3 >= 2 ? 1 : 0}">
          <ellipse cx="904" cy="560" rx="11" ry="7" fill="#f5c44e" stroke="#d49a30" stroke-width="1"/>
          ${geoCow(856, 584, 0.64, -1)}
          <circle cx="792" cy="524" r="3" fill="#fb7185"/><circle cx="802" cy="528" r="3" fill="#fb7185"/>
          <circle cx="868" cy="508" r="3" fill="#fb7185"/><circle cx="878" cy="512" r="3" fill="#fb7185"/>
        </g>
        <g class="sf-tier-layer" data-sf-t3="B3" style="opacity:${tB3 >= 3 ? 1 : 0}">
          ${floatingCube(896, 492, 0.74, P, -2.0)}
          <circle cx="845" cy="568" r="56" fill="${P.glow}" opacity="0.16"/>
        </g>
      </g>

      <!-- 8. B6 -->
      <g>
        <ellipse cx="185" cy="616" rx="118" ry="66" fill="${P.peachR}"/>
        <ellipse cx="185" cy="600" rx="118" ry="66" fill="${P.grassTop}"/>
        <ellipse cx="185" cy="600" rx="94" ry="49" fill="${P.water1}"/>
        <ellipse cx="185" cy="600" rx="38" ry="20" fill="none" stroke="${P.wf}" stroke-width="1.6" class="sf-ripple"/>
        ${canopyTree(96, 558, 1.05, '#a855f7', '#ec4899', '#f472b6', '#5d3d52')}
        <polygon points="142,586 228,608 220,620 134,598" fill="${isDark ? '#705048' : '#c6936c'}"/>
        <circle cx="152" cy="624" r="7" fill="#f284b6"/><circle cx="152" cy="624" r="2.6" fill="#ffd97d"/>
        <circle cx="232" cy="622" r="6.5" fill="#fbcfe8"/><circle cx="232" cy="622" r="2.4" fill="#ffd97d"/>
        ${geoDuck(224, 582, 0.92, -1, 'white')}
        ${geoDuck(146, 578, 0.88, 1, 'mallard')}
        ${geoDuck(192, 628, 0.92, 1, 'cream')}
        ${geoDuck(126, 610, 0.86, 1, 'white')}
        <polygon points="280,626 296,634 296,720 280,712" fill="${P.water1}"/>
        <line x1="288" y1="632" x2="288" y2="714" stroke="${P.wf}" stroke-width="3.2" stroke-linecap="round" class="sf-wf-stream"/>
        <g class="sf-tier-layer" data-sf-t2="B6" style="opacity:${tB6 >= 2 ? 1 : 0}">
          ${geoDuckling(246, 588, 0.95, -1)}
          ${geoDuckling(258, 594, 0.88, -1)}
          ${geoDuckling(172, 632, 0.92, 1)}
          <circle cx="186" cy="568" r="6.5" fill="#f284b6"/><circle cx="186" cy="568" r="2.4" fill="#ffd97d"/>
        </g>
        <g class="sf-tier-layer" data-sf-t3="B6" style="opacity:${tB6 >= 3 ? 1 : 0}">
          <ellipse cx="185" cy="600" rx="84" ry="42" fill="${P.glow}" opacity="0.2"/>
          ${floatingCube(118, 514, 0.74, P, -0.9)}
        </g>
      </g>

      <!-- 9. Parasit -->
      <g>
        ${isoStairs(396, 624, 458, 578, 7, 24, P.peachTop, P.pinkR)}
        ${isoBox(372, 662, 58, 29, 78, P.peachTop, P.peachL, P.peachR)}
        ${isoStairs(276, 748, 344, 688, 7, 24, P.peachTop, P.pinkR)}
        <circle cx="388" cy="612" r="36" fill="url(#sfLantern_${uid})" class="sf-pulse"/>
        <rect x="386" y="614" width="4" height="38" fill="${isDark ? '#9bb0de' : '#4a5568'}"/>
        <circle cx="388" cy="612" r="6" fill="${P.lantern}"/>
        <polygon points="338,658 368,643 379,648 349,663" fill="${isDark ? '#8b5e54' : '#c68b59'}"/>
        <circle cx="364" cy="624" r="2.6" fill="${P.lantern}" class="sf-pulse"/>
        <circle cx="410" cy="626" r="2.4" fill="${P.lantern}" class="sf-pulse" style="animation-delay:-1.3s"/>
        <polygon points="374,690 398,702 398,872 374,860" fill="${P.water1}"/>
        <line x1="386" y1="698" x2="386" y2="864" stroke="${P.wf}" stroke-width="4.2" stroke-linecap="round" class="sf-wf-stream"/>
        <g class="sf-tier-layer" data-sf-t2="Parasit" style="opacity:${tPar >= 2 ? 1 : 0}">
          <g class="sf-bee" transform="translate(362,636)"><polygon points="0,0 -6,-4 -5,3" fill="#f9a8d4"/><polygon points="0,0 6,-4 5,3" fill="#5eead4"/></g>
          ${geoFlowers([[332, 664], [344, 672], [404, 660], [414, 668]], isDark)}
        </g>
        <g class="sf-tier-layer" data-sf-t3="Parasit" style="opacity:${tPar >= 3 ? 1 : 0}">
          <circle cx="352" cy="596" r="18" fill="url(#sfLantern_${uid})" class="sf-pulse"/>
          <circle cx="352" cy="596" r="4" fill="#ffd97d"/>
          <circle cx="418" cy="602" r="2.8" fill="#5eead4" class="sf-pulse"/>
        </g>
      </g>

      <!-- 10. B7 -->
      <g>
        ${isoBox(190, 822, 108, 54, 70, P.grassTop, P.peachL, P.peachR)}
        <polyline points="104,822 190,779 276,822 190,865 104,822" fill="none" stroke="${P.fence}" stroke-width="3.5" stroke-linejoin="round"/>
        ${canopyTree(82, 766, 0.95, '#64ada3', '#4f968c', '#8ec980', '#7b5446')}
        ${geoPig(148, 814, 0.95, 1, false)}
        ${geoPig(196, 798, 0.92, 1, false)}
        ${geoPig(228, 826, 0.95, -1, false)}
        ${geoPig(178, 840, 0.88, 1, false)}
        ${geoFlowers([[138, 824], [176, 852], [234, 814], [248, 832], [148, 800]], isDark)}
        <g class="sf-tier-layer" data-sf-t2="B7" style="opacity:${tB7 >= 2 ? 1 : 0}">
          ${geoPig(194, 822, 0.68, -1, true)}
          ${fairyGarland(106, 822, 190, 864, 5, isDark)}
          ${fairyGarland(190, 864, 274, 822, 5, isDark)}
          ${geoFlowers([[124, 818], [162, 834], [212, 846], [254, 820], [186, 788]], isDark)}
        </g>
        <g class="sf-tier-layer" data-sf-t3="B7" style="opacity:${tB7 >= 3 ? 1 : 0}">
          ${floatingCube(124, 748, 0.78, P, -1.7)}
          <circle cx="190" cy="822" r="64" fill="${P.glow}" opacity="0.16"/>
        </g>
      </g>

      <!-- 11. B9 -->
      <g>
        <ellipse cx="545" cy="846" rx="122" ry="70" fill="${P.pinkR}"/>
        <ellipse cx="545" cy="824" rx="122" ry="70" fill="${P.pinkTop}"/>
        <ellipse cx="545" cy="824" rx="106" ry="57" fill="${P.water1}"/>
        <ellipse cx="545" cy="824" rx="50" ry="26" fill="none" stroke="${P.wf}" stroke-width="1.6" class="sf-ripple"/>
        <g transform="translate(468,808)">
          <rect x="-8" y="-2" width="16" height="12" fill="#e2e8f0"/>
          <polygon points="-13,-2 0,-14 13,-2" fill="${P.domeBlue}"/>
        </g>
        <ellipse cx="508" cy="796" rx="11" ry="6" fill="#4ade80" opacity="0.8"/>
        <ellipse cx="604" cy="818" rx="12" ry="6.5" fill="#4ade80" opacity="0.8"/>
        <circle cx="548" cy="796" r="10" fill="#f284b6"/><circle cx="548" cy="796" r="3.8" fill="#ffd97d"/>
        <circle cx="602" cy="816" r="8.5" fill="#fbcfe8"/><circle cx="602" cy="816" r="3" fill="#ffd97d"/>
        <circle cx="496" cy="840" r="8.5" fill="#ffd97d"/><circle cx="496" cy="840" r="3" fill="#ffffff"/>
        ${geoKoi(518, 818, 1.0, -16, 'orange')}
        ${geoKoi(578, 838, 1.0, 165, 'white')}
        ${geoKoi(570, 804, 0.94, -32, 'gold')}
        ${geoKoi(536, 852, 0.94, 12, 'coral')}
        <g class="sf-tier-layer" data-sf-t2="B9" style="opacity:${tB9 >= 2 ? 1 : 0}">
          ${geoKoi(494, 822, 0.85, 22, 'gold')}
          ${geoKoi(612, 836, 0.85, -150, 'orange')}
          <circle cx="545" cy="824" r="64" fill="${P.glow}" opacity="0.16"/>
        </g>
        <g class="sf-tier-layer" data-sf-t3="B9" style="opacity:${tB9 >= 3 ? 1 : 0}">
          <ellipse cx="545" cy="824" rx="114" ry="62" fill="none" stroke="#ffd97d" stroke-width="2" stroke-dasharray="6 6" opacity="0.85"/>
          <circle cx="545" cy="824" r="82" fill="${P.glow}" opacity="0.24"/>
          ${floatingCube(636, 766, 0.74, P, -0.7)}
        </g>
      </g>

      <!-- 12. B8 -->
      <g>
        ${isoBox(812, 812, 104, 52, 68, P.grassTop, P.peachL, P.peachR)}
        <polygon points="736,810 780,788 810,803 766,825" fill="${isDark ? '#4a5568' : '#d9b99b'}"/>
        <polygon points="776,830 820,808 850,823 806,845" fill="${isDark ? '#5eead4' : '#f5c758'}" opacity="0.88"/>
        ${isoBox(834, 766, 20, 10, 48, P.pinkTop, P.pinkL, P.pinkR)}
        <g transform="translate(834,768)">
          <g class="sf-spin" stroke="${P.pinkTop}" stroke-width="3.6" stroke-linecap="round">
            <line x1="-24" y1="-16" x2="24" y2="16"/>
            <line x1="16" y1="-24" x2="-16" y2="24"/>
          </g>
          <circle cx="0" cy="0" r="4" fill="${P.domeGold}"/>
        </g>
        ${geoFlowers([[756, 800], [858, 810], [836, 830]], isDark)}
        <g class="sf-tier-layer" data-sf-t2="B8" style="opacity:${tB8 >= 2 ? 1 : 0}">
          ${isoBox(878, 788, 13, 6.5, 30, P.mintTop, P.mintL, P.mintR)}
          <g transform="translate(878,790)">
            <g class="sf-spin" style="animation-duration:10s" stroke="${P.mintTop}" stroke-width="2.6" stroke-linecap="round">
              <line x1="-16" y1="-10" x2="16" y2="10"/><line x1="10" y1="-16" x2="-10" y2="16"/>
            </g>
          </g>
          <circle cx="766" cy="814" r="5" fill="#f97316"/><circle cx="778" cy="808" r="4.5" fill="#fb923c"/>
        </g>
        <g class="sf-tier-layer" data-sf-t3="B8" style="opacity:${tB8 >= 3 ? 1 : 0}">
          ${floatingCube(872, 728, 0.76, P, -1.5)}
          <circle cx="812" cy="812" r="58" fill="${P.glow}" opacity="0.16"/>
        </g>
      </g>

      <!-- Foreground Soft Mist Clouds -->
      <g filter="url(#sfMist_${uid})" opacity="${isDark ? 0.52 : 0.72}" pointer-events="none">
        ${cloudBank(85, 965, 1.35, P, 0.85)}
        ${cloudBank(915, 960, 1.4, P, 0.85)}
        ${cloudBank(365, 978, 1.2, P, 0.72)}
        ${cloudBank(685, 982, 1.2, P, 0.72)}
      </g>
    </svg>`;
  }

  window.SKY_FARM_AMBIENT = {
    renderSkyFarmSVG
  };
})();
