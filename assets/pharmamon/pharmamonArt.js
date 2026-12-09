/* Pharmamon / Drug-Mon — Bauhaus Overlap Lineless SVG Engine (v137: On-Body White Line-Art SE, Glowing Bosses, TAN Wink & Glitter) */
(function () {
  // Minimal White Line-Art SVG Icons for SE Organs (matching Monument Valley theme, zero raw emojis)
  const LINE_ICON_PATHS = {
    eye:        '<path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.6"/>',
    tooth:      '<path d="M7 5c0-1.5 2-2 5-1 3-1 5-.5 5 1 .5 4-1 10-2.5 14-.8 1-1.5-2-2.5-4-1 2-1.7 5-2.5 4C8 15 6.5 9 7 5Z"/><path d="M7.5 10h9"/>',
    kidney:     '<path d="M10 4c5 0 8 3.5 7 8.5-.8 4.5-3.5 7.5-7 7.5-3 0-4.5-3-2-5.5 1.5-1.5 1.5-3 0-4.5C5.5 7.5 7 4 10 4Z"/>',
    ear:        '<path d="M8 9a5 5 0 0 1 9 2c0 4-3 6-4 8a2.5 2.5 0 0 1-4-1"/><path d="M11 10a2.5 2.5 0 0 1 2 3"/>',
    headphones: '<path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="3.5" height="6" rx="1.5"/><rect x="17.5" y="13" width="3.5" height="6" rx="1.5"/>',
    heart:      '<path d="M12 20s-7-4.5-8.5-9A5 5 0 0 1 12 6a5 5 0 0 1 8.5 5c-1.5 4.5-8.5 9-8.5 9Z"/><path d="M7 12h2l1.5-3 2 5 1.5-2h3"/>',
    liver:      '<path d="M4 10c0-4 7-5 15-2 1 5-3 10-9 10-4 0-6-3.5-6-8Z"/><path d="M11 6.5 12.5 17"/>',
    gut:        '<path d="M6 7h9a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h8"/>',
    marrow:     '<path d="M7 17 17 7"/><circle cx="6" cy="15.5" r="2"/><circle cx="8.5" cy="18" r="2"/><circle cx="15.5" cy="6" r="2"/><circle cx="18" cy="8.5" r="2"/>',
    lightning:  '<polygon points="13,2 5,13 11,13 10,22 19,11 13,11"/>',
    tendon:     '<path d="M9 4v12l8 2"/><circle cx="9" cy="16" r="2.5"/>',
    nerve:      '<circle cx="12" cy="12" r="2.5"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8"/>',
    redskin:    '<path d="M9 18c-2-3 1-5 0-9M15 18c-2-3 1-5 0-9M12 19c-2-3 1-6 0-11"/>',
    redflush:   '<path d="M9 18c-2-3 1-5 0-9M15 18c-2-3 1-5 0-9M12 19c-2-3 1-6 0-11"/>',
    orangedrop: '<path d="M12 3c4.5 6 6 10 6 12a6 6 0 0 1-12 0c0-2 1.5-6 6-12Z"/>',
    muscle:     '<ellipse cx="12" cy="12" rx="8" ry="4.5" transform="rotate(-22 12 12)"/><path d="M8 13.5 16 10.5"/>',
    blood:      '<path d="M12 3c4.5 6 6 10 6 12a6 6 0 0 1-12 0c0-2 1.5-6 6-12Z"/><path d="M12 11v5M9.5 13.5h5"/>',
    hourglass:  '<path d="M7 4h10M7 20h10M8 4v3l4 5-4 5v3M16 4v3l-4 5 4 5v3"/>',
    shield:     '<path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z"/>',
    sun:        '<path d="M4 12a8 8 0 0 1 16 0Z"/><path d="M12 12v8a2 2 0 0 1-3 0"/>',
    parasol:    '<path d="M4 12a8 8 0 0 1 16 0Z"/><path d="M12 12v8a2 2 0 0 1-3 0"/>',
    vitb6:      '<rect x="8" y="4" width="8" height="16" rx="4" transform="rotate(20 12 12)"/><path d="M8.5 11.5 15.5 12.5"/>',
    nomilk:     '<rect x="7" y="5" width="10" height="14" rx="2"/><path d="M4 4 20 20"/>',
    noalc:      '<path d="M7 4h10l-5 7v8M9 19h6"/><path d="M4 4 20 20"/>',
    allergy:    '<path d="M12 3 14.5 9.5 21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z"/>',
    chill:      '<path d="M12 3v18M4.5 7.5l15 9M19.5 7.5l-15 9"/>',
    nouti:      '<path d="M12 4c4 5 5.5 8.5 5.5 11a5.5 5.5 0 0 1-11 0c0-2.5 1.5-6 5.5-11Z"/><path d="M4 4 20 20"/>',
    skin:       '<circle cx="12" cy="12" r="7"/><path d="M12 5v14M12 12h7"/>',
    cyp:        '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.2 2.2M16.9 16.9l2.2 2.2"/>',
    preg:       '<circle cx="12" cy="7" r="3"/><path d="M8 20v-6a4 4 0 0 1 8 0v6"/><path d="M4 4 20 20"/>',
    tremor:     '<path d="M4 8c1.5-2 1.5 2 3 0M17 8c1.5-2 1.5 2 3 0M4 16c1.5-2 1.5 2 3 0M17 16c1.5-2 1.5 2 3 0"/><circle cx="12" cy="12" r="3.5"/>',
    potassium:  '<path d="M6 6v12M12 6l-5 6 5 6M17 6v12M14.5 15l2.5 3 2.5-3"/>',
    drymouth:   '<path d="M9 3h6v3l2 3v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9l2-3Z"/><path d="M9 13h6"/>',
    bladder:    '<path d="M7 9a5 5 0 0 1 10 0c0 4-2.5 6.5-5 8-2.5-1.5-5-4-5-8Z"/><path d="M12 17v4"/>',
    thrush:     '<path d="M4 13c2.5 4.5 13.5 4.5 16 0-2.5-4.5-13.5-4.5-16 0Z"/><circle cx="9.5" cy="13" r="1.2"/><circle cx="14.5" cy="13" r="1.2"/>',
    voice:      '<circle cx="9" cy="12" r="3.5"/><path d="M15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"/>',
    neuropsych: '<path d="M6 16a4 4 0 0 1 .5-7.9A5 5 0 0 1 16 7a3.8 3.8 0 0 1 2 7.2H6Z"/><path d="M10 19l1-2 2 2 1-2"/>',
    oralpill:   '<rect x="7" y="4" width="10" height="16" rx="5" transform="rotate(28 12 12)"/><path d="M7.5 10.5 16.5 13.5"/>',
    narrowti:   '<path d="M4 17a8 8 0 0 1 16 0"/><path d="M12 17 15.5 10"/><path d="M9.5 9.5h5"/>',
    sedation:   '<path d="M16 14.5A6.5 6.5 0 0 1 9.5 8c0-.9.2-1.8.5-2.5A7 7 0 1 0 18.5 14c-.7.3-1.6.5-2.5.5Z"/><path d="M15 5h4l-4 4h4"/>',
    imthigh:    '<path d="M18 4 20 6M15 7l2 2M7 15l8-8 2 2-8 8-3 1 1-3Z"/><path d="M11 9l4 4"/>',
    lungs:      '<path d="M12 4v10M12 9c-3 0-6 2.5-6 7 0 2 1.5 3 3.5 3 1.5 0 2.5-1 2.5-2.5M12 9c3 0 6 2.5 6 7 0 2-1.5 3-3.5 3-1.5 0-2.5-1-2.5-2.5"/>',
    sodium:     '<path d="M12 3c4.5 6 6 10 6 12a6 6 0 0 1-12 0c0-2 1.5-6 6-12Z"/><path d="M9.5 15h5"/>',
    thermo:     '<path d="M10 4a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0Z"/><path d="M12 9v7"/>',
    gauge:      '<path d="M4 16a8 8 0 0 1 16 0"/><path d="M12 16 16 9"/><path d="M6.5 16h11"/>'
  };

  function lineIconSVG(type, cls) {
    const p = LINE_ICON_PATHS[type] || LINE_ICON_PATHS.allergy;
    return `<svg class="${cls || 'pm-line-ic'}" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  }

  // On-body anatomical coordinates per drug (220x220 canvas)
  const ON_BODY_COORDS = {
    'pen-gv':    [{ x: 110, y: 118 }],
    'cloxa':     [{ x: 110, y: 122 }, { x: 96, y: 144 }],
    'amoxi':     [{ x: 60, y: 146 }, { x: 108, y: 120 }],
    'ceph1':     [{ x: 104, y: 132 }, { x: 126, y: 146 }],
    'ceph2':     [{ x: 106, y: 138 }],
    'ceph3':     [{ x: 96, y: 46 }, { x: 156, y: 106 }, { x: 98, y: 138 }],
    'ceph45':    [{ x: 96, y: 46 }, { x: 110, y: 134 }],
    'mero-imi':  [{ x: 168, y: 92 }, { x: 110, y: 42 }, { x: 126, y: 140 }],
    'erta':      [{ x: 110, y: 126 }, { x: 142, y: 138 }],
    'vanco':     [{ x: 74, y: 74 }, { x: 110, y: 68, mode: 'headphones' }, { x: 128, y: 142 }],
    'ag':        [{ x: 136, y: 70 }, { x: 128, y: 136 }, { x: 78, y: 120 }],
    'tetra':     [{ x: 86, y: 92 }, { x: 132, y: 46, mode: 'parasol' }, { x: 100, y: 142 }],
    'macro':     [{ x: 110, y: 126 }, { x: 110, y: 150 }, { x: 86, y: 140 }],
    'clinda':    [{ x: 110, y: 140 }],
    'linezolid': [{ x: 158, y: 72 }, { x: 110, y: 132 }, { x: 110, y: 36 }],
    'fq':        [{ x: 126, y: 170 }, { x: 110, y: 124 }, { x: 110, y: 148 }],
    'metro':     [{ x: 130, y: 132 }, { x: 76, y: 164 }],
    'tmpsmx':    [{ x: 136, y: 108 }, { x: 92, y: 132 }],
    'colistin':  [{ x: 122, y: 136 }, { x: 86, y: 108 }],
    'tb-inh':    [{ x: 56, y: 128 }, { x: 96, y: 136 }],
    'tb-rif':    [{ x: 92, y: 90 }, { x: 96, y: 136 }],
    'tb-pza':    [{ x: 122, y: 170 }, { x: 96, y: 136 }],
    'tb-emb':    [{ x: 156, y: 74 }, { x: 126, y: 140 }],
    'teico':     [{ x: 126, y: 140 }],
    'fosfo':     [{ x: 110, y: 122 }],
    'chloram':   [{ x: 110, y: 120 }, { x: 158, y: 80 }],
    'tige':      [{ x: 110, y: 132 }, { x: 130, y: 146 }],
    'ctol-tazo': [{ x: 110, y: 124 }],
    'caz-avi':   [{ x: 110, y: 124 }],
    'sul-durlo': [{ x: 110, y: 116 }],
    'beda':      [{ x: 110, y: 126 }],
    'clofa':     [{ x: 110, y: 122 }],
    'dapsone':   [{ x: 110, y: 118 }],
    'ampho-b':   [{ x: 78, y: 74 }, { x: 126, y: 138 }],
    'azole':     [{ x: 152, y: 74 }, { x: 100, y: 140 }],
    'echino':    [{ x: 110, y: 126 }, { x: 156, y: 92 }],
    'flucyto':   [{ x: 110, y: 126 }],
    'acyl':      [{ x: 126, y: 138 }],
    'ganci':     [{ x: 110, y: 126 }],
    'foscarnet': [{ x: 128, y: 136 }],
    'hiv-art':   [{ x: 128, y: 140 }, { x: 110, y: 42 }],
    'flu':       [{ x: 110, y: 124 }],
    'covid':     [{ x: 110, y: 120 }],
    'artemisinin':[{ x: 96, y: 120 }, { x: 146, y: 84 }],
    'helminth':  [{ x: 110, y: 126 }, { x: 152, y: 82 }],
    'pcp-toxo':  [{ x: 110, y: 126 }, { x: 152, y: 118 }],
    'resp-beta2':         [{ x: 162, y: 102 }, { x: 64, y: 132 }],
    'resp-antimuscarinic':[{ x: 152, y: 84 }, { x: 76, y: 76 }, { x: 116, y: 148 }],
    'resp-ics':           [{ x: 110, y: 98 }, { x: 110, y: 136 }],
    'resp-montelukast':   [{ x: 110, y: 40 }, { x: 156, y: 124 }],
    'resp-theophylline':  [{ x: 154, y: 88 }, { x: 68, y: 128 }],
    'resp-antihistamine': [{ x: 74, y: 66 }, { x: 150, y: 64 }],
    'resp-epinephrine':   [{ x: 146, y: 152 }, { x: 110, y: 122 }],
    'cns-pcm':            [{ x: 98, y: 134 }, { x: 154, y: 92 }],
    'cns-nsaids':         [{ x: 110, y: 126 }, { x: 146, y: 142 }, { x: 74, y: 94 }],
    'cns-opioids':        [{ x: 110, y: 74 }, { x: 150, y: 116 }, { x: 110, y: 146 }],
    'cns-phenytoin':      [{ x: 110, y: 126 }, { x: 152, y: 86 }, { x: 68, y: 122 }],
    'cns-cbz':            [{ x: 148, y: 88 }, { x: 72, y: 130 }, { x: 144, y: 140 }],
    'cns-valproate':      [{ x: 148, y: 82 }, { x: 96, y: 134 }, { x: 146, y: 140 }],
    'cns-lev':            [{ x: 110, y: 44 }, { x: 146, y: 138 }],
    'cns-lamo':           [{ x: 148, y: 92 }, { x: 72, y: 134 }],
    'cns-ssri':           [{ x: 148, y: 82 }, { x: 98, y: 138 }, { x: 70, y: 94 }],
    'cns-bzd':            [{ x: 148, y: 84 }, { x: 74, y: 132 }],
    'cns-lithium':        [{ x: 152, y: 84 }, { x: 68, y: 86 }, { x: 110, y: 148 }],
    'cns-ap':             [{ x: 70, y: 102 }, { x: 150, y: 94 }, { x: 110, y: 142 }],
    'cns-ldopa':          [{ x: 150, y: 96 }, { x: 74, y: 126 }],
    'repro-cocs':         [{ x: 148, y: 88 }, { x: 72, y: 130 }],
    'repro-progestin':    [{ x: 148, y: 96 }, { x: 74, y: 134 }],
    'repro-uterotonics':  [{ x: 72, y: 102 }, { x: 150, y: 102 }],
    'repro-mgso4':        [{ x: 74, y: 134 }, { x: 148, y: 92 }, { x: 148, y: 144 }],
    'repro-ovulation':    [{ x: 150, y: 88 }, { x: 72, y: 126 }],
    'endo-t4':            [{ x: 148, y: 92 }, { x: 72, y: 134 }],
    'endo-antithyroid':   [{ x: 148, y: 88 }, { x: 94, y: 138 }],
    'endo-steroids':      [{ x: 148, y: 86 }, { x: 72, y: 134 }],
    'endo-dm':            [{ x: 72, y: 96 }, { x: 148, y: 96 }, { x: 110, y: 148 }],
    'msk-colchicine':     [{ x: 110, y: 134 }, { x: 150, y: 86 }],
    'msk-xoi':            [{ x: 148, y: 86 }, { x: 72, y: 126 }],
    'msk-uricosuric':     [{ x: 148, y: 106 }, { x: 72, y: 122 }],
    'msk-bisphos':        [{ x: 148, y: 86 }, { x: 74, y: 134 }],
    'msk-mtx':            [{ x: 148, y: 84 }, { x: 72, y: 112 }, { x: 146, y: 140 }],
    'msk-hcq':            [{ x: 148, y: 84 }, { x: 74, y: 132 }],
    'msk-ssz-lef':        [{ x: 72, y: 106 }, { x: 148, y: 106 }],
    'msk-relax':          [{ x: 148, y: 86 }, { x: 74, y: 134 }],
    'msk-cni':            [{ x: 74, y: 130 }, { x: 148, y: 92 }],
    'msk-mmf-aza':        [{ x: 74, y: 126 }, { x: 148, y: 92 }],
    'msk-biologics':      [{ x: 74, y: 106 }, { x: 148, y: 106 }],
    'heme-iron':          [{ x: 74, y: 126 }, { x: 148, y: 92 }],
    'heme-folate-b12':    [{ x: 148, y: 96 }, { x: 74, y: 126 }],
    'heme-epo':           [{ x: 148, y: 92 }, { x: 74, y: 132 }],
    'heme-gcsf':          [{ x: 74, y: 128 }, { x: 148, y: 90 }],
    'msk-nsaid-nonsel':   [{ x: 74, y: 126 }, { x: 148, y: 92 }],
    'msk-nsaid-potent':   [{ x: 148, y: 88 }, { x: 74, y: 128 }],
    'msk-cox2':           [{ x: 148, y: 88 }, { x: 74, y: 130 }],
    'msk-topical':        [{ x: 148, y: 96 }, { x: 74, y: 130 }],
    'msk-neuropathic':    [{ x: 148, y: 86 }, { x: 74, y: 132 }],
    'gi-ppi':             [{ x: 148, y: 86 }, { x: 72, y: 126 }, { x: 146, y: 138 }],
    'gi-h2':              [{ x: 148, y: 88 }, { x: 74, y: 130 }],
    'gi-antacid':         [{ x: 74, y: 126 }, { x: 148, y: 90 }],
    'gi-mucosal':         [{ x: 74, y: 128 }, { x: 148, y: 92 }],
    'gi-misoprostol':     [{ x: 148, y: 86 }, { x: 74, y: 130 }],
    'gi-ondansetron':     [{ x: 74, y: 106 }, { x: 148, y: 106 }],
    'gi-prokinetic':      [{ x: 74, y: 106 }, { x: 148, y: 106 }],
    'gi-antispasmodic':   [{ x: 74, y: 126 }, { x: 148, y: 92 }],
    'gi-laxative':        [{ x: 148, y: 90 }, { x: 74, y: 130 }],
    'gi-ors-loperamide':  [{ x: 74, y: 110 }, { x: 148, y: 110 }],
    'gi-he-lactulose':    [{ x: 74, y: 106 }, { x: 148, y: 106 }],
    'gi-variceal':        [{ x: 74, y: 106 }, { x: 148, y: 106 }],
    'gi-bile':            [{ x: 74, y: 110 }, { x: 148, y: 110 }],
    'gi-ibd':             [{ x: 74, y: 126 }, { x: 148, y: 92 }],
    'derm-steroid':       [{ x: 74, y: 128 }, { x: 148, y: 88 }, { x: 146, y: 140 }],
    'derm-retinoid':      [{ x: 148, y: 86 }, { x: 74, y: 130 }, { x: 146, y: 140 }],
    'derm-cni-bpo':       [{ x: 148, y: 92 }, { x: 74, y: 130 }],
    'eye-glaucoma':       [{ x: 74, y: 104 }, { x: 148, y: 92 }, { x: 146, y: 142 }],
    'eye-mydriatic':      [{ x: 152, y: 84 }, { x: 74, y: 132 }],
    'er-nac':             [{ x: 74, y: 106 }, { x: 150, y: 92 }, { x: 146, y: 140 }],
    'er-op-antidote':     [{ x: 70, y: 138 }, { x: 150, y: 138 }],
    'er-reversal':        [{ x: 150, y: 86 }, { x: 74, y: 128 }],
    'er-ca-bicarb':       [{ x: 70, y: 140 }, { x: 150, y: 140 }],
    'er-pressor':         [{ x: 150, y: 86 }, { x: 72, y: 128 }, { x: 146, y: 142 }],
    'anes-local':         [{ x: 150, y: 92 }, { x: 72, y: 132 }],
    'anes-general':       [{ x: 150, y: 86 }, { x: 70, y: 124 }, { x: 146, y: 142 }],
    'anes-nmba':          [{ x: 150, y: 88 }, { x: 72, y: 130 }],
    'repro-tocolytic':    [{ x: 150, y: 88 }, { x: 72, y: 130 }, { x: 146, y: 142 }],
    'repro-gonadotropin': [{ x: 72, y: 128 }, { x: 150, y: 92 }],
    'cns-phenobarb':      [{ x: 150, y: 88 }, { x: 72, y: 130 }],
    'resp-decongestant':  [{ x: 150, y: 86 }, { x: 70, y: 128 }, { x: 146, y: 142 }]
  };

  // Soft complementary translucent halos ONLY for same-color cards
  const CONTRAST_HALO = {
    'pen-gv': '#7dd3fc', 'cloxa': '#7dd3fc', 'ceph1': '#7dd3fc', 'ceph2': '#7dd3fc', 'ceph3': '#7dd3fc',
    'clinda': '#5eead4', 'fq': '#fef08a',
    'tb-inh': '#fef08a', 'tb-rif': '#fef08a', 'tb-pza': '#fef08a', 'tb-emb': '#fef08a',
    'teico': '#7dd3fc', 'fosfo': '#7dd3fc', 'ampho-b': '#fef08a', 'azole': '#5eead4',
    'acyl': '#fef08a', 'foscarnet': '#fef08a', 'artemisinin': '#7dd3fc', 'helminth': '#7dd3fc', 'pcp-toxo': '#7dd3fc',
    'resp-beta2': '#fef08a', 'resp-ics': '#fde68a', 'resp-antihistamine': '#fef08a',
    'cns-valproate': '#5eead4', 'cns-bzd': '#fef08a', 'cns-ap': '#5eead4', 'cns-lamo': '#7dd3fc',
    'repro-cocs': '#7dd3fc', 'repro-ovulation': '#5eead4', 'endo-antithyroid': '#fef08a', 'endo-dm': '#fef08a',
    'msk-colchicine': '#7dd3fc', 'msk-xoi': '#7dd3fc', 'msk-ssz-lef': '#7dd3fc', 'heme-gcsf': '#7dd3fc',
    'gi-ppi': '#fef08a', 'gi-h2': '#fde68a', 'gi-mucosal': '#7dd3fc', 'gi-ondansetron': '#fef08a', 'gi-prokinetic': '#fef08a', 'gi-he-lactulose': '#5eead4',
    'derm-steroid': '#7dd3fc', 'er-pressor': '#fef08a', 'anes-local': '#c4b5fd', 'repro-tocolytic': '#7dd3fc', 'repro-gonadotropin': '#7dd3fc', 'resp-decongestant': '#fde68a'
  };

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

  function idaGlitter(accent) {
    return `
      <g pointer-events="none">
        <path class="pm-glit-1" d="M44,44 L45.8,48.2 L50,50 L45.8,51.8 L44,56 L42.2,51.8 L38,50 L42.2,48.2 Z" fill="#fef08a"/>
        <path class="pm-glit-2" d="M174,52 L175.4,55.4 L178.8,56.8 L175.4,58.2 L174,61.6 L172.6,58.2 L169.2,56.8 L172.6,55.4 Z" fill="#ffffff"/>
        <path class="pm-glit-3" d="M164,148 L165.2,150.8 L168,152 L165.2,153.2 L164,156 L162.8,153.2 L160,152 L162.8,150.8 Z" fill="${accent}"/>
        <circle class="pm-glit-2" cx="52" cy="146" r="1.8" fill="#ffffff"/>
        <circle class="pm-glit-1" cx="156" cy="34" r="1.5" fill="#fef08a"/>
      </g>
    `;
  }

  function renderEmblem(emb, idx, interactive, coordOverride) {
    const meta = (window.PHARMAMON_DATA && window.PHARMAMON_DATA.SE_EMBLEMS[emb.type]) || { color: '#5eead4' };
    const c = meta.color;
    const x = coordOverride ? coordOverride.x : Math.round((emb.x || 140) * 1.2);
    const y = coordOverride ? coordOverride.y : Math.round((emb.y || 50) * 1.2);
    const mode = coordOverride && coordOverride.mode;
    const cls = interactive ? 'pm-emblem pm-emblem-btn' : 'pm-emblem';

    if (mode === 'headphones') {
      return `
        <g class="${cls}" data-emblem-idx="${idx}" transform="translate(${x},${y})">
          <circle r="27" fill="${c}" opacity="0.24" class="pm-emblem-halo pm-pulse"/>
          <path d="M-23,-2 A23,23 0 0 1 23,-2" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-opacity="0.9"/>
          <rect x="-26.5" y="-6.5" width="7" height="14" rx="3.5" fill="none" stroke="#ffffff" stroke-width="2"/>
          <rect x="19.5" y="-6.5" width="7" height="14" rx="3.5" fill="none" stroke="#ffffff" stroke-width="2"/>
          <polyline points="21,-2.5 24,0 21,2.5 24,4.5" fill="none" stroke="#fde047" stroke-width="1.3"/>
        </g>`;
    }
    if (mode === 'parasol') {
      return `
        <g class="${cls}" data-emblem-idx="${idx}" transform="translate(${x},${y})">
          <circle r="22" fill="${c}" opacity="0.22" class="pm-emblem-halo pm-pulse"/>
          <g transform="rotate(14)">
            <line x1="0" y1="0" x2="0" y2="28" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>
            <path d="M-21,5 A21,15 0 0 1 21,5 Z" fill="#5eead4" fill-opacity="0.45" stroke="#ffffff" stroke-width="1.6"/>
          </g>
        </g>`;
    }

    const path = LINE_ICON_PATHS[emb.type] || LINE_ICON_PATHS.allergy;
    return `
      <g class="${cls}" data-emblem-idx="${idx}" transform="translate(${x},${y})">
        <circle r="15" fill="${c}" opacity="0.34" class="pm-emblem-halo pm-pulse"/>
        <circle r="10.5" fill="#0f172a" opacity="0.24"/>
        <g transform="translate(-9.5,-9.5) scale(0.79)" stroke="#ffffff" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          ${path}
        </g>
      </g>`;
  }

  function squirtleBody(bandColor, redRightEye) {
    return `
      <circle cx="150" cy="140" r="17" fill="#7dd3fc" opacity="0.86"/>
      <ellipse cx="118" cy="128" rx="32" ry="36" fill="#b45309" opacity="0.88"/>
      <ellipse cx="105" cy="130" rx="29" ry="34" fill="#38bdf8" opacity="0.96"/>
      <ellipse cx="98" cy="132" rx="18" ry="24" fill="#fef3c7" opacity="0.92"/>
      <circle cx="103" cy="72" r="25" fill="#7dd3fc"/>
      <path d="M81,61 Q103,55 125,61 L126,67 Q103,61 80,67 Z" fill="${bandColor}" opacity="0.94"/>
      <polygon points="124,62 142,57 136,68 125,67" fill="${bandColor}" opacity="0.85"/>
      <circle class="pm-wink" cx="93" cy="74" r="3.4" fill="#1e293b"/>
      ${redRightEye
        ? `<circle cx="113" cy="74" r="7.5" fill="#ef4444" opacity="0.34" class="pm-pulse"/><circle cx="113" cy="74" r="3.6" fill="#ef4444"/>`
        : `<circle cx="113" cy="74" r="3.4" fill="#1e293b"/>`
      }
      <rect x="86" y="160" width="12" height="20" rx="6" fill="#0284c7"/>
      <rect x="114" y="160" width="12" height="20" rx="6" fill="#38bdf8"/>
    `;
  }

  // 23 Antibiotics Bauhaus Overlap Bodies (220x220 canvas, ida-wink on eyes)
  function drugBody(id) {
    const SA = window.POKEDRUG_SPLIT_ART;
    if (SA) {
      if (SA.CUSTOM_BODIES && SA.CUSTOM_BODIES[id]) return SA.CUSTOM_BODIES[id];
      if (SA.REUSE_ART && SA.REUSE_ART[id]) id = SA.REUSE_ART[id];
    }
    switch (id) {
      case 'pen-gv':
        return `<ellipse cx="144" cy="144" rx="22" ry="12" fill="#d99b66" opacity="0.88" transform="rotate(-28 144 144)"/><circle cx="158" cy="132" r="10" fill="#fef3c7"/><polygon points="110,94 78,162 142,162" fill="#d99b66"/><circle cx="110" cy="116" r="24" fill="#fef3c7" opacity="0.9"/><polygon points="94,74 68,34 100,62" fill="#d99b66"/><polygon points="126,74 152,34 120,62" fill="#b87846"/><circle cx="110" cy="80" r="24" fill="#e6ae7a"/><rect x="93" y="160" width="10" height="20" rx="5" fill="#b87846"/><rect x="117" y="160" width="10" height="20" rx="5" fill="#d99b66"/><circle class="pm-wink" cx="101" cy="80" r="3" fill="#2b1e16"/>`;
      case 'cloxa':
        return `<path d="M128,144 C160,146 176,118 160,94 C146,104 144,126 128,132 Z" fill="#fde047" opacity="0.82"/><polygon points="110,94 76,162 144,162" fill="#f97316"/><circle cx="110" cy="114" r="25" fill="#fef08a" opacity="0.85"/><polygon points="94,72 68,34 100,62" fill="#fb923c"/><polygon points="126,72 152,34 120,62" fill="#ea580c"/><circle cx="110" cy="80" r="23" fill="#fb923c"/><polygon points="110,44 102,60 118,60" fill="#fef08a"/><rect x="93" y="160" width="10" height="20" rx="5" fill="#c2410c"/><rect x="117" y="160" width="10" height="20" rx="5" fill="#f97316"/><circle class="pm-wink" cx="101" cy="80" r="3" fill="#231815"/>`;
      case 'amoxi':
        return `<path d="M126,152 Q164,154 166,116" fill="none" stroke="#0284c7" stroke-width="13" stroke-linecap="round"/><polygon points="166,116 156,96 178,102" fill="#7dd3fc"/><polygon points="108,92 76,162 140,162" fill="#38bdf8"/><circle cx="108" cy="114" r="23" fill="#e0f2fe" opacity="0.86"/><polygon points="90,76 62,60 92,68" fill="#fde047"/><polygon points="126,76 154,60 124,68" fill="#fde047"/><circle cx="108" cy="80" r="23" fill="#7dd3fc"/><rect x="91" y="160" width="10" height="20" rx="5" fill="#0284c7"/><rect x="115" y="160" width="10" height="20" rx="5" fill="#38bdf8"/><circle class="pm-wink" cx="99" cy="80" r="3" fill="#0c2a3a"/>`;
      case 'ceph1':
        return `<path d="M120,148 A38,38 0 0 0 162,110" fill="none" stroke="#ea580c" stroke-width="12" stroke-linecap="round"/><path d="M164,66 C178,86 176,106 164,110 C152,106 150,86 164,66 Z" fill="#f97316" opacity="0.75"/><circle cx="164" cy="96" r="8.5" fill="#fef08a"/><polygon points="104,78 72,162 136,162" fill="#f97316"/><circle cx="104" cy="136" r="22" fill="#fef08a" opacity="0.85"/><circle cx="104" cy="68" r="25" fill="#fb923c"/><rect x="87" y="160" width="11" height="20" rx="5.5" fill="#c2410c"/><rect x="110" y="160" width="11" height="20" rx="5.5" fill="#fb923c"/><circle class="pm-wink" cx="94" cy="66" r="3.4" fill="#0f2933"/>`;
      case 'ceph2':
        return `<path d="M122,148 A38,38 0 0 0 164,108" fill="none" stroke="#dc2626" stroke-width="12" stroke-linecap="round"/><path d="M166,64 C180,84 178,104 166,108 C154,104 152,84 166,64 Z" fill="#f97316" opacity="0.8"/><circle cx="166" cy="94" r="8.5" fill="#fef08a"/><polygon points="106,74 72,162 140,162" fill="#ef4444"/><circle cx="106" cy="136" r="22" fill="#fde68a" opacity="0.85"/><polygon points="108,52 134,32 118,64" fill="#dc2626"/><circle cx="104" cy="64" r="24" fill="#f87171"/><rect x="89" y="160" width="11" height="20" rx="5.5" fill="#b91c1c"/><rect x="112" y="160" width="11" height="20" rx="5.5" fill="#ef4444"/><circle class="pm-wink" cx="94" cy="62" r="3.2" fill="#1e1b2e"/>`;
      case 'ceph3':
        return `<polygon points="110,108 22,56 34,132" fill="#2dd4bf" opacity="0.65"/><polygon points="110,108 198,56 186,132" fill="#0d9488" opacity="0.72"/><path d="M124,152 Q164,160 178,132" fill="none" stroke="#ea580c" stroke-width="11" stroke-linecap="round"/><path d="M180,104 C190,118 190,132 180,136 C170,132 170,118 180,104 Z" fill="#f97316" opacity="0.8"/><circle cx="180" cy="126" r="6" fill="#fef08a"/><polygon points="110,66 74,164 146,164" fill="#f97316"/><circle cx="110" cy="138" r="24" fill="#fef08a" opacity="0.85"/><polygon points="108,52 128,30 118,56" fill="#fb923c"/><polygon points="115,56 138,40 122,64" fill="#ea580c"/><rect x="78" y="49" width="40" height="20" rx="10" fill="#fb923c"/><rect x="91" y="162" width="12" height="19" rx="6" fill="#c2410c"/><rect x="117" y="162" width="12" height="19" rx="6" fill="#fb923c"/><circle class="pm-wink" cx="94" cy="58" r="3" fill="#0f2933"/>`;
      case 'ceph45':
        return `<polygon points="110,108 20,52 32,132" fill="#38bdf8" opacity="0.66"/><polygon points="110,108 200,52 188,132" fill="#0284c7" opacity="0.72"/><path d="M124,152 Q164,160 178,132" fill="none" stroke="#312e81" stroke-width="11" stroke-linecap="round"/><path d="M180,102 C190,118 190,132 180,136 C170,132 170,118 180,102 Z" fill="#38bdf8" opacity="0.85"/><polygon points="110,66 74,164 146,164" fill="#312e81"/><circle cx="110" cy="138" r="24" fill="#7dd3fc" opacity="0.76"/><polygon points="108,52 130,28 118,56" fill="#6366f1"/><polygon points="115,56 140,38 122,64" fill="#38bdf8"/><rect x="78" y="49" width="40" height="20" rx="10" fill="#4338ca"/><rect x="91" y="162" width="12" height="19" rx="6" fill="#1e1b4b"/><rect x="117" y="162" width="12" height="19" rx="6" fill="#4338ca"/><circle class="pm-wink" cx="94" cy="58" r="3" fill="#38bdf8"/>`;
      case 'mero-imi':
        return `<polygon points="110,92 148,122 134,136 106,108" fill="#38bdf8" opacity="0.32"/><polygon points="96,64 84,30 105,58" fill="#3b82f6"/><polygon points="124,64 136,30 115,58" fill="#1d4ed8"/><polygon points="110,74 78,162 142,162" fill="#2563eb"/><polygon points="110,92 92,140 128,140" fill="#fef08a" opacity="0.9"/><circle cx="110" cy="68" r="21" fill="#3b82f6"/><rect x="92" y="62" width="36" height="10" rx="5" fill="#172038"/><circle class="pm-wink" cx="101" cy="67" r="2.6" fill="#f43f5e"/><circle cx="119" cy="67" r="2.6" fill="#f43f5e"/><rect x="93" y="160" width="11" height="22" rx="5.5" fill="#1e293b"/><rect x="116" y="160" width="11" height="22" rx="5.5" fill="#2563eb"/>`;
      case 'erta':
        return `<polygon points="76,76 66,54 90,68" fill="#334155"/><polygon points="144,76 154,54 130,68" fill="#334155"/><circle cx="110" cy="122" r="52" fill="#3b6e78"/><circle cx="110" cy="132" r="36" fill="#fef3c7" opacity="0.92"/><circle cx="110" cy="78" r="26" fill="#3b6e78"/><circle cx="110" cy="82" r="18" fill="#fef3c7" opacity="0.92"/><ellipse cx="78" cy="168" rx="15" ry="10" fill="#fef3c7"/><ellipse cx="142" cy="168" rx="15" ry="10" fill="#fef3c7"/><line x1="98" y1="79" x2="105" y2="79" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/><line x1="115" y1="79" x2="122" y2="79" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/>`;
      case 'vanco':
        return `<rect x="44" y="88" width="46" height="13" rx="6.5" fill="#94a3b8" transform="rotate(-24 67 94)"/><rect x="130" y="88" width="46" height="13" rx="6.5" fill="#64748b" transform="rotate(24 153 94)"/><rect x="48" y="116" width="42" height="13" rx="6.5" fill="#cbd5e1" transform="rotate(14 69 122)"/><rect x="130" y="116" width="42" height="13" rx="6.5" fill="#94a3b8" transform="rotate(-14 151 122)"/><polygon points="110,72 74,162 146,162" fill="#94a3b8"/><polygon points="110,72 84,126 136,126" fill="#fb7185" opacity="0.36"/><rect x="82" y="130" width="56" height="11" rx="5" fill="#fbbf24"/><polygon points="100,52 105,34 110,52" fill="#fde047"/><polygon points="110,52 115,34 120,52" fill="#fbbf24"/><circle cx="110" cy="68" r="21" fill="#cbd5e1"/><circle cx="110" cy="70" r="18" fill="#fb7185" opacity="0.28"/><circle class="pm-wink" cx="102" cy="67" r="2.8" fill="#e11d48"/><circle cx="118" cy="67" r="2.8" fill="#e11d48"/><rect x="91" y="160" width="13" height="22" rx="6" fill="#64748b"/><rect x="116" y="160" width="13" height="22" rx="6" fill="#94a3b8"/>`;
      case 'ag':
        return `<line x1="100" y1="52" x2="90" y2="32" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/><circle cx="90" cy="32" r="5" fill="#facc15"/><line x1="120" y1="52" x2="130" y2="32" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/><circle cx="130" cy="32" r="5" fill="#facc15"/><circle cx="110" cy="122" r="38" fill="#facc15"/><polygon points="80,112 140,112 132,122 88,122" fill="#1e293b" opacity="0.82"/><polygon points="88,134 132,134 124,142 96,142" fill="#1e293b" opacity="0.82"/><circle cx="110" cy="72" r="24" fill="#fde047"/><rect x="88" y="156" width="12" height="22" rx="6" fill="#eab308"/><rect x="120" y="156" width="12" height="22" rx="6" fill="#facc15"/><circle class="pm-wink" cx="101" cy="70" r="3" fill="#1e293b"/><circle cx="119" cy="70" r="3" fill="#1e293b"/>`;
      case 'tetra':
        return `<circle cx="148" cy="110" r="18" fill="#fdba74" opacity="0.68"/><circle cx="160" cy="130" r="16" fill="#fb923c" opacity="0.76"/><circle cx="140" cy="142" r="18" fill="#f97316" opacity="0.84"/><polygon points="100,96 70,162 130,162" fill="#ea580c"/><polygon points="84,74 68,46 94,66" fill="#ea580c"/><polygon points="116,74 132,46 106,66" fill="#c2410c"/><circle cx="100" cy="82" r="24" fill="#f97316"/><circle cx="100" cy="58" r="10" fill="#fdba74"/><rect x="83" y="160" width="10" height="20" rx="5" fill="#9a3412"/><rect x="108" y="160" width="10" height="20" rx="5" fill="#ea580c"/><circle class="pm-wink" cx="91" cy="78" r="3" fill="#1e1b2e"/>`;
      case 'macro':
        return `<polygon points="78,80 68,50 96,68" fill="#f472b6"/><polygon points="142,80 152,50 124,68" fill="#ec4899"/><circle cx="110" cy="118" r="46" fill="#f9a8d4"/><circle cx="110" cy="78" r="14" fill="#fbcfe8"/><ellipse cx="90" cy="166" rx="13" ry="7" fill="#f472b6"/><ellipse cx="130" cy="166" rx="13" ry="7" fill="#ec4899"/><circle class="pm-wink" cx="96" cy="108" r="5.5" fill="#14b8a6"/><circle cx="124" cy="108" r="5.5" fill="#14b8a6"/>`;
      case 'clinda':
        return `<polygon points="74,84 58,44 92,68" fill="#7c3aed"/><polygon points="146,84 162,44 128,68" fill="#6d28d9"/><polygon points="96,68 110,46 124,68" fill="#8b5cf6"/><circle cx="110" cy="116" r="46" fill="#7c3aed"/><polygon class="pm-wink" points="86,102 102,110 88,112" fill="#f43f5e"/><polygon points="134,102 118,110 132,112" fill="#f43f5e"/><path d="M84,124 Q110,138 136,124 Q110,131 84,124 Z" fill="#f8fafc"/><rect x="84" y="156" width="14" height="20" rx="7" fill="#5b21b6"/><rect x="122" y="156" width="14" height="20" rx="7" fill="#6d28d9"/>`;
      case 'linezolid':
        return `<line x1="110" y1="52" x2="103" y2="38" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/><line x1="110" y1="52" x2="110" y2="35" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/><line x1="110" y1="52" x2="117" y2="38" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="110" cy="132" rx="36" ry="34" fill="#facc15"/><circle cx="110" cy="76" r="26" fill="#fde047"/><ellipse cx="102" cy="87" rx="17" ry="9" fill="#fef3c7"/><circle class="pm-wink" cx="98" cy="72" r="3.4" fill="#1e293b"/><circle cx="120" cy="72" r="8.5" fill="#ef4444" opacity="0.34" class="pm-pulse"/><circle cx="120" cy="72" r="3.8" fill="#ef4444"/><ellipse cx="90" cy="168" rx="13" ry="6.5" fill="#f59e0b"/><ellipse cx="130" cy="168" rx="13" ry="6.5" fill="#f59e0b"/>`;
      case 'fq':
        return `<polygon points="90,68 54,54 90,54" fill="#3b82f6"/><polygon points="130,68 166,54 130,54" fill="#1d4ed8"/><polygon points="110,76 74,162 146,162" fill="#1d4ed8"/><polygon points="76,90 154,84 148,104 78,106" fill="#f472b6"/><polygon points="142,90 178,100 146,106" fill="#ec4899"/><circle cx="110" cy="66" r="21" fill="#2563eb"/><rect x="91" y="160" width="11" height="22" rx="5.5" fill="#1e3a8a"/><rect x="118" y="160" width="11" height="22" rx="5.5" fill="#2563eb"/><polygon class="pm-wink" points="96,64 105,66 96,68" fill="#fef08a"/><polygon points="124,64 115,66 124,68" fill="#fef08a"/>`;
      case 'metro':
        return `<path d="M132,46 C104,70 104,112 132,124 C160,112 160,70 132,46 Z" fill="#2f9e5b"/><path d="M132,46 C146,68 146,108 132,124 C156,112 158,72 132,46 Z" fill="#1b6e41" opacity="0.55"/><path d="M74,154 A48,44 0 0 1 170,154 Z" fill="#4aa892"/><rect x="66" y="148" width="16" height="26" rx="8" fill="#6ed3ba"/><rect x="108" y="148" width="16" height="26" rx="8" fill="#4aa892"/><rect x="142" y="148" width="15" height="24" rx="7.5" fill="#2d7a6e"/><circle cx="84" cy="118" r="30" fill="#1f6359" opacity="0.35"/><polygon points="62,92 56,72 76,86" fill="#8ae3cb"/><polygon points="90,90 102,72 104,96" fill="#5ec2aa"/><circle cx="80" cy="116" r="28" fill="#92e8d0"/><circle cx="86" cy="98" r="5" fill="#1e6b62" opacity="0.72"/><circle class="pm-wink" cx="70" cy="115" r="4.6" fill="#d93850"/>`;
      case 'tmpsmx':
        return `<polygon points="130,76 158,54 142,88" fill="#f97316" opacity="0.88"/><polygon points="134,90 108,162 162,162" fill="#fb923c" opacity="0.88"/><circle cx="134" cy="84" r="21" fill="#fb923c"/><polygon points="76,76 62,34 88,68" fill="#facc15"/><polygon points="66,48 62,34 74,46" fill="#1e293b"/><polygon points="104,76 118,34 94,68" fill="#eab308"/><polygon points="114,48 118,34 106,46" fill="#1e293b"/><polygon points="90,90 64,162 118,162" fill="#fde047"/><circle cx="90" cy="84" r="23" fill="#fde047"/><circle cx="77" cy="89" r="5" fill="#f43f5e" opacity="0.85"/><circle cx="103" cy="89" r="5" fill="#f43f5e" opacity="0.85"/><circle class="pm-wink" cx="83" cy="80" r="2.8" fill="#1e293b"/><circle cx="97" cy="80" r="2.8" fill="#1e293b"/>`;
      case 'colistin':
        return `<path d="M120,150 Q168,158 164,100" fill="none" stroke="#a855f7" stroke-width="13" stroke-linecap="round"/><polygon points="100,52 93,32 108,50" fill="#d8b4fe"/><polygon points="120,52 127,32 112,50" fill="#c084fc"/><polygon points="110,68 78,162 142,162" fill="#e9d5ff"/><ellipse cx="110" cy="138" rx="22" ry="26" fill="#a855f7" opacity="0.8"/><circle cx="110" cy="64" r="21" fill="#e9d5ff"/><rect x="91" y="160" width="11" height="21" rx="5.5" fill="#c084fc"/><rect x="118" y="160" width="11" height="21" rx="5.5" fill="#d8b4fe"/><polygon class="pm-wink" points="98,62 106,64 98,66" fill="#7e22ce"/><polygon points="122,62 114,64 122,66" fill="#7e22ce"/>`;
      case 'tb-inh': return squirtleBody('#fde047', false);
      case 'tb-rif': return squirtleBody('#f97316', false);
      case 'tb-pza': return squirtleBody('#fb7185', false);
      case 'tb-emb': return squirtleBody('#2dd4bf', true);
      case 'teico':
        return `<circle cx="62" cy="112" r="15" fill="#dc2626"/><circle cx="158" cy="112" r="15" fill="#b91c1c"/><polygon points="110,74 78,162 142,162" fill="#e9d5c0"/><polygon points="94,54 102,36 110,54" fill="#d6b494"/><polygon points="110,54 118,36 126,54" fill="#c49a74"/><circle cx="110" cy="68" r="20" fill="#d6b494"/><rect x="92" y="160" width="11" height="20" rx="5" fill="#b45309"/><rect x="117" y="160" width="11" height="20" rx="5" fill="#d97706"/><circle class="pm-wink" cx="102" cy="68" r="2.6" fill="#1e1b2e"/><circle cx="118" cy="68" r="2.6" fill="#1e1b2e"/>`;
      case 'fosfo':
        return `<polygon points="110,60 64,124 156,124" fill="#b45309"/><polygon points="94,74 72,48 104,76" fill="#92400e"/><polygon points="126,74 148,48 116,76" fill="#92400e"/><circle cx="110" cy="120" r="34" fill="#fde047"/><circle cx="110" cy="128" r="22" fill="#fef9c3"/><circle cx="110" cy="76" r="21" fill="#facc15"/><rect x="90" y="156" width="11" height="22" rx="5" fill="#ca8a04"/><rect x="119" y="156" width="11" height="22" rx="5" fill="#eab308"/><circle class="pm-wink" cx="102" cy="75" r="2.8" fill="#1e293b"/><circle cx="118" cy="75" r="2.8" fill="#1e293b"/>`;
      case 'chloram':
        return `<polygon points="74,80 50,48 88,68" fill="#7c3aed"/><polygon points="146,80 170,48 132,68" fill="#6d28d9"/><path d="M72,96 A38,38 0 1 1 148,96 L136,144 L120,126 L110,148 L100,126 L84,144 Z" fill="#8b5cf6" opacity="0.88"/><circle cx="62" cy="134" r="10" fill="#7c3aed" opacity="0.72"/><circle cx="158" cy="134" r="10" fill="#6d28d9" opacity="0.72"/><polygon class="pm-wink" points="88,92 104,100 90,104" fill="#fef08a"/><polygon points="132,92 116,100 130,104" fill="#fef08a"/>`;
      case 'tige':
        return `<polygon points="94,70 72,32 102,60" fill="#38bdf8"/><polygon points="126,70 148,32 118,60" fill="#0284c7"/><polygon points="110,92 78,162 142,162" fill="#7dd3fc"/><polygon points="110,74 96,102 124,102" fill="#0284c7" opacity="0.8"/><circle cx="110" cy="78" r="22" fill="#bae6fd"/><rect x="92" y="160" width="10" height="20" rx="5" fill="#0284c7"/><rect x="118" y="160" width="10" height="20" rx="5" fill="#38bdf8"/><circle class="pm-wink" cx="101" cy="78" r="2.8" fill="#0c2a3a"/>`;
      case 'ctol-tazo':
        return `<polygon points="124,132 178,94 166,144" fill="#16a34a" opacity="0.88"/><polygon points="110,74 78,162 142,162" fill="#4ade80"/><polygon points="110,96 92,144 128,144" fill="#f43f5e" opacity="0.82"/><circle cx="110" cy="68" r="21" fill="#4ade80"/><polygon points="110,50 138,34 122,64" fill="#16a34a"/><rect x="92" y="160" width="10" height="20" rx="5" fill="#15803d"/><rect x="118" y="160" width="10" height="20" rx="5" fill="#22c55e"/><circle class="pm-wink" cx="102" cy="68" r="2.8" fill="#1e293b"/>`;
      case 'caz-avi':
        return `<polygon points="94,58 76,26 104,54" fill="#eab308"/><polygon points="126,58 144,26 116,54" fill="#ca8a04"/><polygon points="110,74 78,162 142,162" fill="#facc15"/><polygon points="110,96 86,126 134,126" fill="#92400e" opacity="0.82"/><polygon points="110,48 88,80 132,80" fill="#fde047"/><polygon points="88,78 66,86 88,86" fill="#fef08a"/><polygon points="132,78 154,86 132,86" fill="#fef08a"/><rect x="92" y="160" width="10" height="20" rx="5" fill="#ca8a04"/><rect x="118" y="160" width="10" height="20" rx="5" fill="#eab308"/><circle class="pm-wink" cx="103" cy="68" r="2.5" fill="#1e293b"/><circle cx="117" cy="68" r="2.5" fill="#1e293b"/>`;
      case 'sul-durlo':
        return `<rect x="46" y="102" width="38" height="16" rx="8" fill="#3b82f6" transform="rotate(-18 65 110)"/><rect x="136" y="102" width="38" height="16" rx="8" fill="#2563eb" transform="rotate(18 155 110)"/><circle cx="110" cy="112" r="36" fill="#60a5fa"/><polygon points="104,80 116,80 110,144" fill="#cbd5e1" opacity="0.88"/><circle class="pm-wink" cx="96" cy="106" r="4" fill="#ef4444"/><circle cx="124" cy="106" r="4" fill="#ef4444"/>`;
      case 'beda':
        return `<circle cx="152" cy="134" r="9" fill="#ef4444"/><polygon points="110,72 80,162 140,162" fill="#facc15"/><ellipse cx="110" cy="126" rx="18" ry="26" fill="#fef9c3"/><circle cx="110" cy="64" r="20" fill="#fde047"/><circle cx="110" cy="48" r="5" fill="#ef4444"/><rect x="92" y="160" width="10" height="20" rx="5" fill="#ca8a04"/><rect x="118" y="160" width="10" height="20" rx="5" fill="#eab308"/><circle class="pm-wink" cx="102" cy="64" r="2.6" fill="#1e293b"/><circle cx="118" cy="64" r="2.6" fill="#1e293b"/>`;
      case 'clofa':
        return `<polygon points="94,68 74,28 102,58" fill="#1e293b"/><polygon points="126,68 146,28 118,58" fill="#0f172a"/><polygon points="110,90 78,162 142,162" fill="#1e293b"/><circle cx="110" cy="76" r="22" fill="#334155"/><circle cx="110" cy="65" r="5" fill="none" stroke="#fde047" stroke-width="2.5"/><rect x="92" y="160" width="10" height="20" rx="5" fill="#0f172a"/><rect x="118" y="160" width="10" height="20" rx="5" fill="#1e293b"/><circle class="pm-wink" cx="101" cy="76" r="2.8" fill="#ef4444"/>`;
      case 'dapsone':
        return `<path d="M56,94 A18,18 0 0 0 56,126" fill="none" stroke="#ef4444" stroke-width="8" stroke-linecap="round"/><path d="M164,94 A18,18 0 0 1 164,126" fill="none" stroke="#3b82f6" stroke-width="8" stroke-linecap="round"/><circle cx="110" cy="110" r="32" fill="#cbd5e1"/><circle cx="110" cy="110" r="14" fill="#ffffff"/><circle class="pm-wink" cx="110" cy="110" r="5" fill="#1e293b"/>`;
      case 'ampho-b':
        return `<ellipse cx="122" cy="132" rx="44" ry="26" fill="#94a3b8"/><ellipse cx="110" cy="144" rx="48" ry="22" fill="#38bdf8"/><rect x="74" y="64" width="18" height="72" rx="9" fill="#38bdf8"/><circle cx="82" cy="64" r="18" fill="#7dd3fc"/><circle class="pm-wink" cx="76" cy="63" r="2.8" fill="#1e293b"/>`;
      case 'azole':
        return `<polygon points="94,70 68,36 102,62" fill="#c084fc"/><polygon points="126,70 152,36 118,62" fill="#a855f7"/><polygon points="110,92 80,162 140,162" fill="#d8b4fe"/><circle cx="110" cy="78" r="22" fill="#e9d5ff"/><circle cx="110" cy="68" r="4.5" fill="#f43f5e"/><rect x="92" y="160" width="10" height="20" rx="5" fill="#a855f7"/><rect x="118" y="160" width="10" height="20" rx="5" fill="#c084fc"/><circle class="pm-wink" cx="101" cy="78" r="2.8" fill="#3b0764"/>`;
      case 'echino':
        return `<circle cx="110" cy="118" r="46" fill="#f9a8d4"/><ellipse cx="110" cy="132" rx="22" ry="18" fill="#ffffff" opacity="0.92"/><circle cx="72" cy="84" r="14" fill="#fbcfe8"/><circle cx="148" cy="84" r="14" fill="#fbcfe8"/><circle class="pm-wink" cx="96" cy="96" r="3.4" fill="#1e293b"/><circle cx="124" cy="96" r="3.4" fill="#1e293b"/>`;
      case 'flucyto':
        return `<path d="M62,144 C56,110 74,78 96,86 C110,72 132,76 140,94 C162,96 164,132 152,154 C132,166 84,166 62,144 Z" fill="#c084fc" opacity="0.9"/><circle class="pm-wink" cx="96" cy="108" r="2.8" fill="#1e1b4b"/><circle cx="124" cy="108" r="2.8" fill="#1e1b4b"/><path d="M98,120 Q110,126 122,120" fill="none" stroke="#1e1b4b" stroke-width="2" stroke-linecap="round"/>`;
      case 'acyl':
        return `<circle cx="152" cy="134" r="20" fill="#e0f2fe" opacity="0.88"/><ellipse cx="116" cy="128" rx="30" ry="34" fill="#92400e"/><ellipse cx="104" cy="130" rx="28" ry="32" fill="#3b82f6"/><ellipse cx="98" cy="132" rx="18" ry="22" fill="#fef3c7"/><polygon points="82,64 60,44 86,54" fill="#e0f2fe"/><polygon points="124,64 146,44 120,54" fill="#e0f2fe"/><circle cx="103" cy="72" r="24" fill="#60a5fa"/><circle class="pm-wink" cx="93" cy="72" r="3.2" fill="#1e293b"/><circle cx="113" cy="72" r="3.2" fill="#1e293b"/>`;
      case 'ganci':
        return `<polygon points="110,66 70,162 150,162" fill="#312e81"/><circle cx="110" cy="72" r="26" fill="#1e1b4b"/><circle cx="110" cy="74" r="17" fill="#e2e8f0" opacity="0.9"/><circle cx="110" cy="74" r="7" fill="#ef4444" opacity="0.35" class="pm-pulse"/><circle class="pm-wink" cx="110" cy="74" r="3.5" fill="#ef4444"/>`;
      case 'foscarnet':
        return `<polygon points="110,74 68,128 110,154 152,128" fill="#38bdf8"/><polygon points="110,74 68,128 110,128" fill="#f472b6" opacity="0.9"/><polygon points="78,76 110,50 132,76 110,94" fill="#f472b6"/><polygon points="62,76 80,70 80,84" fill="#38bdf8"/><circle class="pm-wink" cx="98" cy="72" r="3" fill="#0f172a"/>`;
      case 'hiv-art':
        return `<polygon points="92,70 68,30 102,60" fill="#f9a8d4"/><polygon points="128,70 152,30 118,60" fill="#f472b6"/><polygon points="110,92 78,162 142,162" fill="#ffffff"/><polygon points="110,94 94,132 126,132" fill="#f472b6" opacity="0.72"/><circle cx="110" cy="78" r="22" fill="#ffffff"/><circle cx="94" cy="94" r="7" fill="#38bdf8" opacity="0.85"/><circle cx="126" cy="94" r="7" fill="#38bdf8" opacity="0.85"/><circle class="pm-wink" cx="101" cy="78" r="2.8" fill="#2563eb"/>`;
      case 'flu':
        return `<polygon points="110,94 40,68 62,126" fill="#d97706" opacity="0.85"/><polygon points="110,94 180,68 158,126" fill="#b45309" opacity="0.85"/><polygon points="110,74 82,158 138,158" fill="#fef3c7"/><circle cx="110" cy="68" r="20" fill="#d97706"/><polygon points="110,50 128,32 118,60" fill="#f43f5e"/><circle class="pm-wink" cx="102" cy="68" r="2.8" fill="#1e293b"/>`;
      case 'covid':
        return `<polygon points="74,98 44,80 62,126" fill="#38bdf8" opacity="0.72"/><polygon points="146,98 176,80 158,126" fill="#38bdf8" opacity="0.72"/><circle cx="110" cy="108" r="32" fill="#f97316"/><polygon points="110,48 102,78 118,78" fill="#fb923c"/><circle class="pm-wink" cx="99" cy="104" r="4.5" fill="#fef08a"/><circle cx="121" cy="104" r="4.5" fill="#fef08a"/>`;
      case 'artemisinin':
        return `<circle cx="138" cy="96" r="24" fill="#fde68a" opacity="0.88"/><circle cx="146" cy="92" r="18" fill="#1e293b" opacity="0.4"/><polygon points="94,54 102,82 86,82" fill="#fbbf24"/><polygon points="94,158 102,130 86,130" fill="#fbbf24"/><polygon points="46,106 74,98 74,114" fill="#fbbf24"/><circle cx="94" cy="106" r="28" fill="#f97316"/><circle class="pm-wink" cx="86" cy="104" r="3" fill="#1e293b"/><circle cx="102" cy="104" r="3" fill="#1e293b"/>`;
      case 'helminth':
        return `<circle cx="134" cy="138" r="18" fill="#4ade80"/><circle cx="112" cy="128" r="22" fill="#22c55e"/><circle cx="88" cy="108" r="24" fill="#4ade80"/><polygon points="88,84 72,62 88,74 104,62" fill="#ef4444"/><circle class="pm-wink" cx="78" cy="104" r="4" fill="#1e293b"/><circle cx="96" cy="104" r="4" fill="#1e293b"/>`;
      case 'pcp-toxo':
        return `<polygon points="94,64 76,34 104,58" fill="#eab308"/><polygon points="126,64 144,34 116,58" fill="#ca8a04"/><polygon points="110,78 80,162 140,162" fill="#facc15"/><polygon points="110,96 90,126 130,126" fill="#92400e" opacity="0.82"/><polygon points="110,54 88,84 132,84" fill="#fde047"/><circle cx="110" cy="64" r="3" fill="#ef4444"/><circle class="pm-wink" cx="102" cy="72" r="2.6" fill="#1e293b"/><circle cx="118" cy="72" r="2.6" fill="#1e293b"/>`;
      // ================= RESPIRATORY & ALLERGY (SET 1) =================
      case 'resp-beta2': // Dragonite (Unique Wind Dragon)
        return `<polygon points="94,104 28,64 46,130 88,126" fill="#0d9488" opacity="0.82"/><polygon points="126,104 192,64 174,130 132,126" fill="#0f766e" opacity="0.82"/><path d="M126,154 Q170,158 176,126" fill="none" stroke="#f59e0b" stroke-width="12" stroke-linecap="round"/><ellipse cx="110" cy="128" rx="34" ry="38" fill="#fb923c"/><ellipse cx="110" cy="134" rx="22" ry="26" fill="#fef3c7" opacity="0.9"/><circle cx="110" cy="74" r="22" fill="#fb923c"/><path d="M98,54 Q84,32 76,42" fill="none" stroke="#fde047" stroke-width="3.2" stroke-linecap="round"/><path d="M122,54 Q136,32 144,42" fill="none" stroke="#fde047" stroke-width="3.2" stroke-linecap="round"/><circle class="pm-wink" cx="101" cy="74" r="3" fill="#1e293b"/><circle cx="119" cy="74" r="3" fill="#1e293b"/>`;
      case 'resp-antimuscarinic': // Koffing -> Weezing (Twin Violet Spheres + Pastel Mist)
        return `<circle cx="62" cy="78" r="14" fill="#5eead4" opacity="0.42"/><circle cx="164" cy="84" r="16" fill="#a7f3d0" opacity="0.38"/><circle cx="116" cy="52" r="12" fill="#99f6e4" opacity="0.45"/><rect x="112" y="108" width="32" height="12" rx="6" fill="#7c3aed" transform="rotate(-12 128 114)"/><circle cx="148" cy="116" r="28" fill="#7c3aed"/><circle cx="148" cy="116" r="22" fill="#9333ea" opacity="0.7"/><circle cx="88" cy="112" r="40" fill="#a855f7"/><circle cx="88" cy="112" r="32" fill="#c084fc" opacity="0.55"/><circle cx="62" cy="96" r="7" fill="#7c3aed"/><circle cx="112" cy="84" r="7" fill="#7c3aed"/><circle cx="72" cy="144" r="7" fill="#7c3aed"/><circle class="pm-wink" cx="76" cy="106" r="3.6" fill="#fef9c3"/><circle cx="100" cy="106" r="3.6" fill="#fef9c3"/><circle class="pm-wink" cx="142" cy="112" r="2.8" fill="#fef9c3"/><circle cx="158" cy="112" r="2.8" fill="#fef9c3"/><path d="M78,124 Q88,131 98,124" fill="none" stroke="#1e1b4b" stroke-width="2.4" stroke-linecap="round"/>`;
      case 'resp-ics': // Butterfree (Luminous White-Teal Veined Wings + Indigo Body)
        return `<ellipse cx="66" cy="92" rx="38" ry="30" transform="rotate(-22 66 92)" fill="#f8fafc" opacity="0.94"/><ellipse cx="154" cy="92" rx="38" ry="30" transform="rotate(22 154 92)" fill="#e2e8f0" opacity="0.92"/><ellipse cx="74" cy="134" rx="26" ry="20" transform="rotate(18 74 134)" fill="#cffafe" opacity="0.88"/><ellipse cx="146" cy="134" rx="26" ry="20" transform="rotate(-18 146 134)" fill="#bae6fd" opacity="0.86"/><path d="M48,88 L86,102 M56,74 L84,96 M172,88 L134,102 M164,74 L136,96" stroke="#6366f1" stroke-width="2.2" stroke-opacity="0.45" stroke-linecap="round"/><line x1="100" y1="62" x2="88" y2="38" stroke="#c4b5fd" stroke-width="2.6" stroke-linecap="round"/><line x1="120" y1="62" x2="132" y2="38" stroke="#c4b5fd" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="110" cy="128" rx="22" ry="30" fill="#4338ca"/><circle cx="110" cy="82" r="24" fill="#4f46e5"/><ellipse cx="99" cy="82" rx="7" ry="9" fill="#fb7185"/><ellipse cx="121" cy="82" rx="7" ry="9" fill="#f43f5e"/><circle class="pm-wink" cx="98" cy="80" r="2.2" fill="#ffffff"/><circle cx="120" cy="80" r="2.2" fill="#ffffff"/><ellipse cx="96" cy="158" rx="10" ry="6" fill="#7dd3fc"/><ellipse cx="124" cy="158" rx="10" ry="6" fill="#38bdf8"/>`;
      case 'resp-montelukast': // Hypno (Golden Body + Fluffy White Ruff + Swinging Pendulum)
        return `<line x1="156" y1="104" x2="174" y2="144" stroke="#e2e8f0" stroke-width="2.2"/><circle cx="174" cy="148" r="9" fill="#f8fafc"/><circle cx="174" cy="148" r="4" fill="#c084fc"/><polygon points="92,56 76,28 104,52" fill="#eab308"/><polygon points="128,56 144,28 116,52" fill="#ca8a04"/><polygon points="110,84 76,162 144,162" fill="#facc15"/><ellipse cx="110" cy="96" rx="34" ry="15" fill="#f8fafc" opacity="0.95"/><circle cx="110" cy="70" r="23" fill="#fde047"/><ellipse cx="106" cy="80" rx="10" ry="6" fill="#eab308"/><rect x="92" y="160" width="11" height="20" rx="5.5" fill="#ca8a04"/><rect x="117" y="160" width="11" height="20" rx="5.5" fill="#eab308"/><line x1="96" y1="67" x2="105" y2="69" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/><line x1="124" y1="67" x2="115" y2="69" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/>`;
      case 'resp-theophylline': // Jolteon (Electric Yellow Spiky Fox + White Collar Mane)
        return `<polygon points="134,132 178,108 158,136 176,144 134,152" fill="#fde047"/><polygon points="92,68 68,28 102,58" fill="#facc15"/><polygon points="128,68 152,28 118,58" fill="#eab308"/><polygon points="110,92 78,162 142,162" fill="#facc15"/><polygon points="110,84 74,104 92,114 110,126 128,114 146,104" fill="#ffffff" opacity="0.95"/><circle cx="110" cy="74" r="22" fill="#fde047"/><polygon points="110,44 102,58 118,58" fill="#facc15"/><rect x="92" y="160" width="10" height="20" rx="5" fill="#ca8a04"/><rect x="118" y="160" width="10" height="20" rx="5" fill="#eab308"/><circle class="pm-wink" cx="101" cy="74" r="3" fill="#1e293b"/><circle cx="119" cy="74" r="3" fill="#1e293b"/>`;
      case 'resp-antihistamine': // Slowpoke (G1) & Gardevoir (G2) Duo
        return `<circle cx="76" cy="134" r="32" fill="#f9a8d4"/><ellipse cx="76" cy="144" rx="20" ry="14" fill="#fef3c7" opacity="0.9"/><circle cx="74" cy="102" r="20" fill="#f9a8d4"/><ellipse cx="74" cy="110" rx="14" ry="8" fill="#fef3c7"/><circle cx="66" cy="100" r="2.2" fill="#1e293b"/><circle cx="82" cy="100" r="2.2" fill="#1e293b"/><polygon points="148,92 122,164 174,164" fill="#f8fafc"/><polygon points="148,92 134,134 162,134" fill="#4ade80" opacity="0.85"/><polygon points="148,96 142,114 154,114" fill="#f43f5e"/><circle cx="148" cy="78" r="18" fill="#ffffff"/><path d="M130,78 Q148,54 166,78 Z" fill="#22c55e"/><circle class="pm-wink" cx="143" cy="80" r="2.4" fill="#e11d48"/><circle cx="153" cy="80" r="2.4" fill="#e11d48"/>`;
      case 'resp-epinephrine': // Zapdos (Unique Legendary Electric Bird)
        return `<polygon points="106,104 20,66 56,96 28,116 68,126 52,144 96,128" fill="#facc15"/><polygon points="114,104 200,66 164,96 192,116 152,126 168,144 124,128" fill="#eab308"/><polygon points="94,108 42,92 64,120" fill="#1e293b" opacity="0.72"/><polygon points="126,108 178,92 156,120" fill="#1e293b" opacity="0.72"/><polygon points="110,72 84,154 136,154" fill="#fde047"/><polygon points="110,34 94,68 126,68" fill="#facc15"/><polygon points="94,50 76,34 96,62" fill="#facc15"/><polygon points="126,50 144,34 124,62" fill="#eab308"/><circle cx="110" cy="74" r="19" fill="#fde047"/><polygon points="110,78 96,94 110,90" fill="#f97316"/><circle class="pm-wink" cx="103" cy="72" r="2.8" fill="#1e293b"/><circle cx="117" cy="72" r="2.8" fill="#1e293b"/>`;
      // ================= CNS & PSYCHIATRIC (SET 2) =================
      case 'cns-pcm': // Chansey
        return `<ellipse cx="64" cy="112" rx="18" ry="10" transform="rotate(-24 64 112)" fill="#f9a8d4"/><ellipse cx="156" cy="112" rx="18" ry="10" transform="rotate(24 156 112)" fill="#f472b6"/><ellipse cx="64" cy="86" rx="16" ry="7" transform="rotate(-38 64 86)" fill="#fbcfe8"/><ellipse cx="156" cy="86" rx="16" ry="7" transform="rotate(38 156 86)" fill="#f9a8d4"/><circle cx="110" cy="116" r="46" fill="#fbcfe8"/><path d="M84,126 Q110,156 136,126 Z" fill="#f472b6" opacity="0.82"/><ellipse cx="110" cy="126" rx="13" ry="16" fill="#ffffff"/><circle class="pm-wink" cx="96" cy="96" r="3.2" fill="#1e293b"/><circle cx="124" cy="96" r="3.2" fill="#1e293b"/><ellipse cx="88" cy="164" rx="14" ry="7" fill="#db2777"/><ellipse cx="132" cy="164" rx="14" ry="7" fill="#be185d"/>`;
      case 'cns-nsaids': // Golem
        return `<polygon points="110,56 154,76 164,122 138,160 82,160 56,122 66,76" fill="#64748b"/><polygon points="110,56 154,76 110,110" fill="#94a3b8" opacity="0.72"/><polygon points="56,122 110,110 82,160" fill="#475569" opacity="0.8"/><rect x="44" y="106" width="26" height="14" rx="7" fill="#d6b494" transform="rotate(-18 57 113)"/><rect x="150" y="106" width="26" height="14" rx="7" fill="#c49a74" transform="rotate(18 163 113)"/><circle cx="110" cy="76" r="20" fill="#e2c2a4"/><circle class="pm-wink" cx="102" cy="74" r="3" fill="#dc2626"/><circle cx="118" cy="74" r="3" fill="#dc2626"/><rect x="86" y="156" width="14" height="18" rx="6" fill="#b88b64"/><rect x="120" y="156" width="14" height="18" rx="6" fill="#c49a74"/>`;
      case 'cns-opioids': // Slaking
        return `<ellipse cx="110" cy="134" rx="52" ry="34" fill="#a8a29e"/><ellipse cx="110" cy="138" rx="34" ry="22" fill="#e7e5e4"/><circle cx="88" cy="96" r="24" fill="#d6d3d1"/><ellipse cx="88" cy="100" rx="16" ry="12" fill="#fca5a5" opacity="0.7"/><polygon points="74,78 90,64 106,78" fill="#f8fafc"/><line x1="80" y1="96" x2="86" y2="96" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/><line x1="92" y1="96" x2="98" y2="96" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>`;
      case 'cns-phenytoin': // Electrode
        return `<circle cx="110" cy="112" r="46" fill="#ef4444"/><path d="M64,112 A46,46 0 0 1 156,112 Z" fill="#f8fafc"/><polygon class="pm-wink" points="88,98 104,104 90,108" fill="#1e293b"/><polygon points="132,98 116,104 130,108" fill="#1e293b"/><path d="M84,124 Q110,138 136,124 Q110,132 84,124 Z" fill="#ffffff"/>`;
      case 'cns-cbz': // Arcanine
        return `<circle cx="154" cy="118" r="22" fill="#fef3c7" opacity="0.9"/><polygon points="110,88 76,162 144,162" fill="#f97316"/><polygon points="86,122 104,128 84,136" fill="#1e293b" opacity="0.75"/><polygon points="134,122 116,128 136,136" fill="#1e293b" opacity="0.75"/><circle cx="110" cy="96" r="28" fill="#fef3c7" opacity="0.95"/><polygon points="90,66 72,34 102,58" fill="#ea580c"/><polygon points="130,66 148,34 118,58" fill="#c2410c"/><circle cx="110" cy="74" r="22" fill="#fb923c"/><circle class="pm-wink" cx="102" cy="74" r="3" fill="#1e293b"/><circle cx="118" cy="74" r="3" fill="#1e293b"/><rect x="92" y="160" width="11" height="19" rx="5" fill="#c2410c"/><rect x="117" y="160" width="11" height="19" rx="5" fill="#f97316"/>`;
      case 'cns-valproate': // Darkrai
        return `<polygon points="110,66 60,164 160,164" fill="#1e1b4b"/><polygon points="110,82 74,164 146,164" fill="#0f172a"/><path d="M84,96 Q110,114 136,96 L130,116 Q110,126 90,116 Z" fill="#e11d48"/><polygon points="94,54 112,24 144,58 118,64" fill="#f8fafc" opacity="0.95"/><circle cx="110" cy="76" r="20" fill="#1e1b4b"/><circle class="pm-wink" cx="104" cy="76" r="4.5" fill="#38bdf8"/>`;
      case 'cns-lev': // Pachirisu
        return `<path d="M128,144 C174,148 186,88 152,72 C132,76 138,116 124,132 Z" fill="#f8fafc"/><path d="M144,132 C170,130 174,94 152,82" fill="none" stroke="#38bdf8" stroke-width="8" stroke-linecap="round"/><polygon points="92,68 74,34 102,60" fill="#38bdf8"/><polygon points="118,68 136,34 108,60" fill="#0284c7"/><ellipse cx="104" cy="128" rx="28" ry="32" fill="#ffffff"/><circle cx="104" cy="80" r="24" fill="#ffffff"/><circle cx="90" cy="86" r="5" fill="#fde047"/><circle cx="118" cy="86" r="5" fill="#fde047"/><circle class="pm-wink" cx="96" cy="78" r="3" fill="#1e293b"/><circle cx="112" cy="78" r="3" fill="#1e293b"/>`;
      case 'cns-lamo': // Clefairy
        return `<ellipse cx="64" cy="112" rx="18" ry="12" fill="#fbcfe8" opacity="0.8"/><ellipse cx="156" cy="112" rx="18" ry="12" fill="#f9a8d4" opacity="0.8"/><polygon points="82,76 66,44 96,68" fill="#f9a8d4"/><polygon points="72,56 66,44 79,52" fill="#7c2d12"/><polygon points="138,76 154,44 124,68" fill="#f472b6"/><polygon points="148,56 154,44 141,52" fill="#7c2d12"/><circle cx="110" cy="116" r="42" fill="#fbcfe8"/><circle cx="110" cy="72" r="14" fill="#f9a8d4"/><circle class="pm-wink" cx="97" cy="108" r="3.4" fill="#1e293b"/><circle cx="123" cy="108" r="3.4" fill="#1e293b"/><circle cx="88" cy="116" r="4.5" fill="#f43f5e" opacity="0.5"/><circle cx="132" cy="116" r="4.5" fill="#f43f5e" opacity="0.5"/>`;
      case 'cns-ssri': // Togekiss
        return `<polygon points="110,104 26,82 54,136 96,126" fill="#ffffff"/><polygon points="110,104 194,82 166,136 124,126" fill="#f1f5f9"/><ellipse cx="110" cy="116" rx="36" ry="30" fill="#ffffff"/><polygon points="94,116 104,106 108,122" fill="#f43f5e"/><polygon points="126,116 116,106 112,122" fill="#3b82f6"/><polygon points="94,84 86,62 104,80" fill="#f43f5e"/><polygon points="110,82 110,58 118,82" fill="#ffffff"/><polygon points="126,84 134,62 116,80" fill="#3b82f6"/><circle class="pm-wink" cx="99" cy="102" r="2.8" fill="#1e293b"/><circle cx="121" cy="102" r="2.8" fill="#1e293b"/>`;
      case 'cns-bzd': // Wigglytuff
        return `<ellipse cx="90" cy="54" rx="11" ry="28" transform="rotate(-14 90 54)" fill="#f9a8d4"/><ellipse cx="130" cy="54" rx="11" ry="28" transform="rotate(14 130 54)" fill="#f472b6"/><ellipse cx="110" cy="120" rx="40" ry="44" fill="#fbcfe8"/><ellipse cx="110" cy="134" rx="26" ry="28" fill="#ffffff" opacity="0.92"/><circle cx="110" cy="84" r="12" fill="#f9a8d4"/><circle class="pm-wink" cx="96" cy="106" r="5.5" fill="#14b8a6"/><circle cx="124" cy="106" r="5.5" fill="#14b8a6"/>`;
      case 'cns-lithium': // Magnezone
        return `<ellipse cx="110" cy="112" rx="58" ry="26" fill="#94a3b8"/><ellipse cx="110" cy="106" rx="44" ry="22" fill="#cbd5e1"/><rect x="104" y="54" width="12" height="24" rx="4" fill="#fde047"/><circle cx="110" cy="106" r="14" fill="#ef4444"/><circle class="pm-wink" cx="110" cy="106" r="6" fill="#fef08a"/><circle cx="72" cy="114" r="9" fill="#ffffff"/><circle cx="72" cy="114" r="3.5" fill="#1e293b"/><circle cx="148" cy="114" r="9" fill="#ffffff"/><circle cx="148" cy="114" r="3.5" fill="#1e293b"/>`;
      case 'cns-ap': // Mew
        return `<path d="M126,144 C172,152 178,76 146,66 C134,74 148,96 156,88" fill="none" stroke="#f9a8d4" stroke-width="6" stroke-linecap="round"/><ellipse cx="106" cy="126" rx="22" ry="30" fill="#fbcfe8"/><polygon points="90,68 74,44 100,62" fill="#f9a8d4"/><polygon points="122,68 138,44 112,62" fill="#f472b6"/><circle cx="106" cy="78" r="22" fill="#fbcfe8"/><circle class="pm-wink" cx="98" cy="78" r="4" fill="#38bdf8"/><circle cx="114" cy="78" r="4" fill="#38bdf8"/><ellipse cx="94" cy="158" rx="9" ry="14" fill="#f9a8d4"/><ellipse cx="118" cy="158" rx="9" ry="14" fill="#f472b6"/>`;
      case 'cns-ldopa': // Machop
        return `<rect x="52" y="100" width="34" height="13" rx="6.5" fill="#94a3b8" transform="rotate(-18 69 106)"/><rect x="134" y="100" width="34" height="13" rx="6.5" fill="#64748b" transform="rotate(18 151 106)"/><polygon points="110,74 78,162 142,162" fill="#94a3b8"/><polygon points="98,52 103,36 108,52" fill="#fde047"/><polygon points="106,50 110,33 114,50" fill="#fbbf24"/><polygon points="112,52 117,36 122,52" fill="#f59e0b"/><circle cx="110" cy="70" r="21" fill="#cbd5e1"/><circle class="pm-wink" cx="102" cy="69" r="3" fill="#e11d48"/><circle cx="118" cy="69" r="3" fill="#e11d48"/><rect x="92" y="160" width="12" height="19" rx="6" fill="#64748b"/><rect x="116" y="160" width="12" height="19" rx="6" fill="#94a3b8"/>`;
      // ================= REPRODUCTIVE & ENDOCRINE (SET 3) =================
      case 'repro-cocs': // Milotic
        return `<path d="M84,158 C56,144 64,104 104,108 C142,112 152,148 132,162" fill="none" stroke="#fef3c7" stroke-width="20" stroke-linecap="round"/><polygon points="134,154 176,126 172,166" fill="#38bdf8" opacity="0.88"/><polygon points="134,154 166,140 162,162" fill="#f472b6" opacity="0.72"/><circle cx="96" cy="78" r="18" fill="#fef3c7"/><path d="M82,74 Q58,92 66,118" fill="none" stroke="#f43f5e" stroke-width="7" stroke-linecap="round"/><path d="M110,74 Q134,92 126,118" fill="none" stroke="#f43f5e" stroke-width="7" stroke-linecap="round"/><circle class="pm-wink" cx="91" cy="76" r="2.6" fill="#e11d48"/>`;
      case 'repro-progestin': // Leafeon
        return `<polygon points="132,142 174,102 162,144" fill="#22c55e"/><polygon points="92,68 68,26 102,58" fill="#22c55e"/><polygon points="128,68 152,26 118,58" fill="#16a34a"/><polygon points="110,92 78,162 142,162" fill="#fef3c7"/><circle cx="110" cy="78" r="22" fill="#fef9c3"/><polygon points="110,48 104,64 116,64" fill="#22c55e"/><rect x="92" y="160" width="10" height="19" rx="5" fill="#92400e"/><rect x="118" y="160" width="10" height="19" rx="5" fill="#b45309"/><circle class="pm-wink" cx="101" cy="78" r="3" fill="#78350f"/><circle cx="119" cy="78" r="3" fill="#78350f"/>`;
      case 'repro-uterotonics': // Kangaskhan
        return `<ellipse cx="110" cy="124" rx="42" ry="44" fill="#b45309"/><ellipse cx="110" cy="134" rx="28" ry="26" fill="#fde68a"/><circle cx="110" cy="126" r="14" fill="#a855f7"/><circle cx="106" cy="124" r="2" fill="#1e293b"/><circle cx="114" cy="124" r="2" fill="#1e293b"/><polygon points="88,68 72,44 98,62" fill="#92400e"/><polygon points="132,68 148,44 122,62" fill="#78350f"/><circle cx="110" cy="74" r="23" fill="#d97706"/><circle class="pm-wink" cx="101" cy="72" r="3" fill="#1e293b"/><circle cx="119" cy="72" r="3" fill="#1e293b"/>`;
      case 'repro-mgso4': // Onix
        return `<circle cx="150" cy="146" r="16" fill="#475569"/><circle cx="132" cy="132" r="20" fill="#64748b"/><circle cx="106" cy="138" r="24" fill="#94a3b8"/><circle cx="80" cy="116" r="26" fill="#64748b"/><polygon points="94,44 106,68 84,68" fill="#cbd5e1"/><polygon points="72,66 122,66 116,102 78,102" fill="#94a3b8"/><circle class="pm-wink" cx="88" cy="82" r="3.2" fill="#1e293b"/><circle cx="108" cy="82" r="3.2" fill="#1e293b"/>`;
      case 'repro-ovulation': // Togepi
        return `<ellipse cx="110" cy="128" rx="34" ry="36" fill="#ffffff"/><polygon points="86,120 96,112 98,126" fill="#f43f5e"/><polygon points="124,132 134,124 134,138" fill="#3b82f6"/><circle cx="110" cy="88" r="24" fill="#fef08a"/><polygon points="92,68 84,48 102,64" fill="#fef08a"/><polygon points="110,64 110,44 118,64" fill="#fde047"/><polygon points="128,68 136,48 118,64" fill="#fef08a"/><circle class="pm-wink" cx="101" cy="88" r="3" fill="#1e293b"/><circle cx="119" cy="88" r="3" fill="#1e293b"/>`;
      case 'endo-t4': // Ninetales
        return `<circle cx="152" cy="96" r="20" fill="#fef3c7" opacity="0.88"/><circle cx="164" cy="118" r="18" fill="#fde68a" opacity="0.85"/><circle cx="146" cy="136" r="20" fill="#fef08a" opacity="0.88"/><circle cx="160" cy="84" r="6" fill="#fb923c"/><circle cx="172" cy="116" r="6" fill="#fb923c"/><polygon points="100,92 72,162 128,162" fill="#fef9c3"/><polygon points="86,70 68,36 96,62" fill="#fde68a"/><polygon points="114,70 132,36 104,62" fill="#fcd34d"/><circle cx="100" cy="78" r="21" fill="#fef9c3"/><circle class="pm-wink" cx="93" cy="77" r="3" fill="#dc2626"/>`;
      case 'endo-antithyroid': // Mismagius
        return `<polygon points="110,80 68,162 152,162" fill="#6d28d9"/><polygon points="56,74 110,24 164,74 132,82 88,82" fill="#4c1d95"/><circle cx="110" cy="88" r="22" fill="#7c3aed"/><circle cx="96" cy="114" r="6" fill="#f43f5e"/><circle cx="110" cy="118" r="6" fill="#f43f5e"/><circle cx="124" cy="114" r="6" fill="#f43f5e"/><circle class="pm-wink" cx="102" cy="86" r="3.4" fill="#fde047"/><circle cx="118" cy="86" r="3.4" fill="#fde047"/>`;
      case 'endo-steroids': // Entei
        return `<circle cx="150" cy="116" r="26" fill="#cbd5e1" opacity="0.82"/><polygon points="110,88 74,162 146,162" fill="#b45309"/><circle cx="110" cy="96" r="30" fill="#92400e"/><polygon points="90,54 110,32 130,54 122,68 98,68" fill="#fbbf24"/><circle cx="110" cy="78" r="21" fill="#f8fafc"/><polygon points="88,84 110,96 132,84 124,96 96,96" fill="#dc2626"/><circle class="pm-wink" cx="102" cy="76" r="3" fill="#1e293b"/><circle cx="118" cy="76" r="3" fill="#1e293b"/>`;
      case 'endo-dm': // Audino
        return `<ellipse cx="74" cy="92" rx="14" ry="22" transform="rotate(-24 74 92)" fill="#f9a8d4"/><ellipse cx="146" cy="92" rx="14" ry="22" transform="rotate(24 146 92)" fill="#f472b6"/><ellipse cx="110" cy="126" rx="34" ry="38" fill="#fbcfe8"/><ellipse cx="110" cy="134" rx="22" ry="26" fill="#fef9c3"/><circle cx="110" cy="78" r="24" fill="#fbcfe8"/><ellipse cx="110" cy="84" rx="16" ry="12" fill="#fef9c3"/><circle class="pm-wink" cx="101" cy="78" r="3.4" fill="#0284c7"/><circle cx="119" cy="78" r="3.4" fill="#0284c7"/>`;
      // ================= MSK, IMMUNOLOGY & HEMATOLOGY + NSAIDS (SET 5) =================
      case 'msk-colchicine': // Cubone
        return `<polygon points="110,92 80,162 140,162" fill="#b45309"/><ellipse cx="110" cy="134" rx="20" ry="22" fill="#fef3c7" opacity="0.9"/><rect x="136" y="104" width="10" height="44" rx="5" fill="#f8fafc" transform="rotate(24 141 126)"/><circle cx="110" cy="76" r="24" fill="#f8fafc"/><polygon points="88,60 76,38 98,56" fill="#e2e8f0"/><polygon points="132,60 144,38 122,56" fill="#cbd5e1"/><polygon class="pm-wink" points="94,76 105,80 96,84" fill="#1e293b"/><polygon points="126,76 115,80 124,84" fill="#1e293b"/>`;
      case 'msk-xoi': // Growlithe & Typhlosion
        return `<circle cx="76" cy="134" r="26" fill="#fb923c"/><circle cx="76" cy="96" r="18" fill="#fb923c"/><circle cx="76" cy="108" r="12" fill="#fef3c7"/><circle class="pm-wink" cx="70" cy="94" r="2.4" fill="#1e293b"/><polygon points="146,56 122,94 170,94" fill="#ef4444"/><polygon points="146,66 130,94 162,94" fill="#fde047"/><polygon points="146,84 122,162 170,162" fill="#1e3a8a"/><ellipse cx="146" cy="130" rx="16" ry="26" fill="#fef3c7"/><circle cx="146" cy="84" r="17" fill="#1e3a8a"/><circle cx="141" cy="82" r="2.4" fill="#ef4444"/>`;
      case 'msk-uricosuric': // Blastoise
        return `<rect x="74" y="42" width="14" height="32" rx="4" fill="#cbd5e1" transform="rotate(-18 81 58)"/><rect x="132" y="42" width="14" height="32" rx="4" fill="#94a3b8" transform="rotate(18 139 58)"/><circle cx="110" cy="124" r="46" fill="#92400e"/><circle cx="110" cy="126" r="38" fill="#2563eb"/><ellipse cx="110" cy="132" rx="26" ry="30" fill="#fef3c7"/><circle cx="110" cy="76" r="24" fill="#3b82f6"/><circle class="pm-wink" cx="100" cy="75" r="3" fill="#1e293b"/><circle cx="120" cy="75" r="3" fill="#1e293b"/>`;
      case 'msk-bisphos': // Marowak
        return `<rect x="138" y="88" width="10" height="62" rx="5" fill="#f8fafc" transform="rotate(18 143 119)"/><polygon points="110,88 76,162 144,162" fill="#a16207"/><ellipse cx="110" cy="132" rx="22" ry="24" fill="#fef3c7" opacity="0.9"/><polygon points="86,62 72,34 100,56" fill="#f8fafc"/><polygon points="134,62 148,34 120,56" fill="#e2e8f0"/><polygon points="84,78 110,54 136,78 124,96 96,96" fill="#f8fafc"/><polygon class="pm-wink" points="94,76 104,80 96,83" fill="#dc2626"/><polygon points="126,76 116,80 124,83" fill="#dc2626"/>`;
      case 'msk-mtx': // Nidoking
        return `<polygon points="110,72 72,162 148,162" fill="#7c3aed"/><ellipse cx="110" cy="134" rx="24" ry="26" fill="#e2e8f0" opacity="0.88"/><polygon points="92,62 72,30 104,56" fill="#6d28d9"/><polygon points="128,62 148,30 116,56" fill="#5b21b6"/><polygon points="110,36 102,62 118,62" fill="#f8fafc"/><circle cx="110" cy="74" r="22" fill="#8b5cf6"/><polygon class="pm-wink" points="96,72 106,76 98,79" fill="#f43f5e"/><polygon points="124,72 114,76 122,79" fill="#f43f5e"/>`;
      case 'msk-hcq': // Golduck
        return `<polygon points="110,78 78,162 142,162" fill="#0284c7"/><polygon points="98,52 90,30 106,50" fill="#0369a1"/><polygon points="110,50 110,26 116,50" fill="#0284c7"/><polygon points="122,52 130,30 114,50" fill="#0369a1"/><circle cx="110" cy="72" r="22" fill="#38bdf8"/><circle cx="110" cy="60" r="5" fill="#f43f5e"/><polygon points="100,80 110,94 120,80" fill="#bae6fd"/><circle class="pm-wink" cx="101" cy="72" r="3" fill="#f43f5e"/><circle cx="119" cy="72" r="3" fill="#f43f5e"/>`;
      case 'msk-ssz-lef': // Ponyta & Rapidash
        return `<polygon points="74,64 56,96 92,96" fill="#f97316"/><polygon points="74,92 56,158 92,158" fill="#fef3c7"/><circle cx="74" cy="96" r="16" fill="#fef9c3"/><circle class="pm-wink" cx="69" cy="95" r="2.2" fill="#1e293b"/><polygon points="144,44 124,86 164,86" fill="#ef4444"/><polygon points="144,54 132,86 156,86" fill="#fde047"/><polygon points="144,82 122,162 166,162" fill="#fef9c3"/><polygon points="144,46 140,68 148,68" fill="#cbd5e1"/><circle cx="144" cy="84" r="18" fill="#fef3c7"/><circle cx="139" cy="83" r="2.4" fill="#dc2626"/>`;
      case 'msk-relax': // Komala
        return `<circle cx="74" cy="84" r="18" fill="#94a3b8"/><circle cx="146" cy="84" r="18" fill="#94a3b8"/><circle cx="74" cy="84" r="10" fill="#f8fafc"/><circle cx="146" cy="84" r="10" fill="#f8fafc"/><rect x="74" y="136" width="72" height="22" rx="11" fill="#78350f"/><circle cx="110" cy="110" r="34" fill="#cbd5e1"/><ellipse cx="110" cy="112" rx="10" ry="14" fill="#334155"/><line x1="94" y1="104" x2="101" y2="104" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/><line x1="119" y1="104" x2="126" y2="104" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>`;
      case 'msk-cni': // Metagross
        return `<rect x="48" y="122" width="32" height="16" rx="8" fill="#475569" transform="rotate(-24 64 130)"/><rect x="140" y="122" width="32" height="16" rx="8" fill="#334155" transform="rotate(24 156 130)"/><ellipse cx="110" cy="114" rx="46" ry="34" fill="#38bdf8"/><path d="M84,96 L136,132 M136,96 L84,132" stroke="#f8fafc" stroke-width="9" stroke-linecap="round"/><circle class="pm-wink" cx="94" cy="114" r="4" fill="#ef4444"/><circle cx="126" cy="114" r="4" fill="#ef4444"/>`;
      case 'msk-mmf-aza': // Mimikyu
        return `<polygon points="94,76 68,32 104,64" fill="#fef08a"/><polygon points="74,43 68,32 82,42" fill="#1e293b"/><polygon points="126,76 154,48 118,68" fill="#fde047"/><polygon points="145,56 154,48 139,58" fill="#1e293b"/><polygon points="110,88 76,162 144,162" fill="#fef3c7"/><circle cx="110" cy="84" r="26" fill="#fef9c3"/><circle cx="101" cy="124" r="3.5" fill="#fde047"/><circle cx="119" cy="124" r="3.5" fill="#fde047"/><circle class="pm-wink" cx="98" cy="82" r="3" fill="#1e293b"/><circle cx="122" cy="82" r="3" fill="#1e293b"/><circle cx="90" cy="90" r="4" fill="#f97316" opacity="0.7"/><circle cx="130" cy="90" r="4" fill="#f97316" opacity="0.7"/>`;
      case 'msk-biologics': // Scizor
        return `<polygon points="98,96 42,66 56,120" fill="#e2e8f0" opacity="0.65"/><polygon points="122,96 178,66 164,120" fill="#cbd5e1" opacity="0.65"/><circle cx="58" cy="118" r="16" fill="#dc2626"/><circle cx="162" cy="118" r="16" fill="#b91c1c"/><polygon points="110,74 80,162 140,162" fill="#ef4444"/><polygon points="96,58 84,32 106,54" fill="#dc2626"/><polygon points="124,58 136,32 114,54" fill="#b91c1c"/><circle cx="110" cy="70" r="20" fill="#ef4444"/><polygon class="pm-wink" points="98,68 107,72 99,74" fill="#fde047"/><polygon points="122,68 113,72 121,74" fill="#fde047"/>`;
      case 'heme-iron': // Steelix
        return `<circle cx="154" cy="144" r="16" fill="#475569"/><circle cx="132" cy="132" r="22" fill="#64748b"/><circle cx="100" cy="138" r="24" fill="#94a3b8"/><polygon points="74,64 134,64 126,108 82,108" fill="#cbd5e1"/><rect x="86" y="96" width="36" height="10" rx="3" fill="#f8fafc"/><polygon class="pm-wink" points="88,76 100,82 90,85" fill="#ef4444"/><polygon points="120,76 108,82 118,85" fill="#ef4444"/>`;
      case 'heme-folate-b12': // Happiny & Cresselia
        return `<circle cx="74" cy="128" r="28" fill="#fbcfe8"/><ellipse cx="74" cy="136" rx="14" ry="12" fill="#ffffff"/><circle cx="74" cy="96" r="10" fill="#f472b6"/><circle class="pm-wink" cx="67" cy="122" r="2.4" fill="#1e293b"/><circle cx="81" cy="122" r="2.4" fill="#1e293b"/><path d="M126,74 A28,28 0 1 1 164,104 A20,20 0 1 0 126,74 Z" fill="#fde047"/><ellipse cx="146" cy="124" rx="22" ry="34" fill="#f9a8d4"/><ellipse cx="146" cy="126" rx="14" ry="24" fill="#7dd3fc" opacity="0.85"/><circle cx="142" cy="92" r="2.4" fill="#1e293b"/>`;
      case 'heme-epo': // Raikou
        return `<circle cx="110" cy="88" r="32" fill="#7c3aed" opacity="0.72"/><polygon points="110,92 74,162 146,162" fill="#facc15"/><polygon points="84,122 104,128 84,134" fill="#1e293b" opacity="0.78"/><polygon points="136,122 116,128 136,134" fill="#1e293b" opacity="0.78"/><polygon points="88,68 110,48 132,68 124,90 96,90" fill="#38bdf8"/><circle cx="110" cy="78" r="20" fill="#fde047"/><circle class="pm-wink" cx="101" cy="76" r="3" fill="#dc2626"/><circle cx="119" cy="76" r="3" fill="#dc2626"/>`;
      case 'heme-gcsf': // Hitmonlee
        return `<rect x="86" y="148" width="14" height="30" rx="7" fill="#b45309"/><rect x="120" y="148" width="14" height="30" rx="7" fill="#d97706"/><ellipse cx="110" cy="110" rx="34" ry="44" fill="#d97706"/><polygon points="86,96 110,104 134,96 128,110 92,110" fill="#1e293b"/><circle class="pm-wink" cx="99" cy="103" r="3" fill="#f8fafc"/><circle cx="121" cy="103" r="3" fill="#f8fafc"/>`;
      case 'msk-nsaid-nonsel': // Graveler
        return `<circle cx="110" cy="112" r="44" fill="#78716c"/><polygon points="76,94 110,74 144,94 110,116" fill="#a8a29e" opacity="0.72"/><rect x="46" y="96" width="24" height="12" rx="6" fill="#78716c"/><rect x="150" y="96" width="24" height="12" rx="6" fill="#57534e"/><circle class="pm-wink" cx="98" cy="102" r="3.4" fill="#1e293b"/><circle cx="122" cy="102" r="3.4" fill="#1e293b"/>`;
      case 'msk-nsaid-potent': // Tyranitar
        return `<polygon points="110,66 68,162 152,162" fill="#15803d"/><polygon points="110,94 90,144 130,144" fill="#38bdf8" opacity="0.82"/><polygon points="94,52 102,28 110,50" fill="#16a34a"/><polygon points="110,50 118,28 126,52" fill="#15803d"/><circle cx="110" cy="70" r="22" fill="#22c55e"/><polygon class="pm-wink" points="98,68 107,72 99,74" fill="#1e293b"/><polygon points="122,68 113,72 121,74" fill="#1e293b"/>`;
      case 'msk-cox2': // Rhydon
        return `<polygon points="110,68 72,162 148,162" fill="#94a3b8"/><ellipse cx="110" cy="134" rx="24" ry="26" fill="#e2e8f0" opacity="0.85"/><polygon points="110,30 100,66 120,66" fill="#f8fafc"/><circle cx="110" cy="76" r="22" fill="#cbd5e1"/><circle class="pm-wink" cx="101" cy="76" r="3" fill="#dc2626"/><circle cx="119" cy="76" r="3" fill="#dc2626"/>`;
      case 'msk-topical': // Sandshrew
        return `<ellipse cx="110" cy="126" rx="36" ry="38" fill="#fde047"/><ellipse cx="110" cy="136" rx="22" ry="24" fill="#fef9c3"/><circle cx="110" cy="82" r="24" fill="#facc15"/><path d="M88,108 L132,108 M84,124 L136,124" stroke="#ca8a04" stroke-width="2" stroke-opacity="0.45"/><circle class="pm-wink" cx="100" cy="80" r="3.2" fill="#1e293b"/><circle cx="120" cy="80" r="3.2" fill="#1e293b"/>`;
      case 'msk-neuropathic': // Magneton
        return `<circle cx="110" cy="74" r="22" fill="#cbd5e1"/><circle cx="80" cy="124" r="22" fill="#94a3b8"/><circle cx="140" cy="124" r="22" fill="#cbd5e1"/><circle cx="110" cy="74" r="9" fill="#ffffff"/><circle class="pm-wink" cx="110" cy="74" r="3.2" fill="#1e293b"/><circle cx="80" cy="124" r="9" fill="#ffffff"/><circle cx="80" cy="124" r="3.2" fill="#1e293b"/><circle cx="140" cy="124" r="9" fill="#ffffff"/><circle cx="140" cy="124" r="3.2" fill="#1e293b"/>`;
      // ================= GASTROINTESTINAL & HEPATOBILIARY (SET 6) =================
      case 'gi-ppi': // Suicune
        return `<polygon points="110,42 94,76 126,76" fill="#38bdf8"/><polygon points="104,48 110,28 116,48" fill="#e0f2fe"/><path d="M84,94 Q48,116 62,150" fill="none" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/><path d="M136,94 Q172,116 158,150" fill="none" stroke="#f8fafc" stroke-width="8" stroke-linecap="round"/><polygon points="110,82 76,162 144,162" fill="#38bdf8"/><polygon points="110,98 90,148 130,148" fill="#e0f2fe" opacity="0.9"/><circle cx="110" cy="76" r="20" fill="#7dd3fc"/><polygon points="94,70 72,56 96,60" fill="#a855f7"/><polygon points="126,70 148,56 124,60" fill="#9333ea"/><circle class="pm-wink" cx="101" cy="76" r="3" fill="#dc2626"/><circle cx="119" cy="76" r="3" fill="#dc2626"/>`;
      case 'gi-h2': // Piplup
        return `<ellipse cx="110" cy="128" rx="34" ry="36" fill="#0284c7"/><ellipse cx="110" cy="134" rx="22" ry="24" fill="#e0f2fe"/><circle cx="98" cy="118" r="5.5" fill="#f8fafc"/><circle cx="122" cy="118" r="5.5" fill="#f8fafc"/><circle cx="110" cy="78" r="24" fill="#38bdf8"/><path d="M90,78 Q110,64 130,78 L124,96 Q110,104 96,96 Z" fill="#f8fafc"/><polygon points="110,80 103,88 117,88" fill="#fbbf24"/><circle class="pm-wink" cx="99" cy="79" r="3" fill="#0f172a"/><circle cx="121" cy="79" r="3" fill="#0f172a"/>`;
      case 'gi-antacid': // Geodude
        return `<circle cx="110" cy="112" r="32" fill="#94a3b8"/><polygon points="88,92 110,80 132,92 122,126 98,126" fill="#cbd5e1" opacity="0.55"/><rect x="44" y="96" width="32" height="12" rx="6" fill="#78716c" transform="rotate(-14 60 102)"/><rect x="144" y="96" width="32" height="12" rx="6" fill="#64748b" transform="rotate(14 160 102)"/><polygon class="pm-wink" points="94,104 106,108 96,111" fill="#1e293b"/><polygon points="126,104 114,108 124,111" fill="#1e293b"/><circle cx="52" cy="138" r="10" fill="#cbd5e1" opacity="0.8"/><circle cx="168" cy="138" r="10" fill="#a8a29e" opacity="0.8"/>`;
      case 'gi-mucosal': // Lickitung
        return `<ellipse cx="110" cy="116" rx="44" ry="44" fill="#f9a8d4"/><ellipse cx="110" cy="126" rx="28" ry="22" fill="#fef3c7" opacity="0.88"/><path d="M100,118 Q110,162 122,118 Z" fill="#f43f5e"/><circle class="pm-wink" cx="94" cy="86" r="4" fill="#1e293b"/><circle cx="126" cy="86" r="4" fill="#1e293b"/><ellipse cx="64" cy="114" rx="14" ry="9" fill="#f472b6"/><ellipse cx="156" cy="114" rx="14" ry="9" fill="#f472b6"/>`;
      case 'gi-misoprostol': // Fennekin
        return `<polygon points="86,68 48,30 96,56" fill="#ef4444"/><polygon points="74,56 54,36 86,52" fill="#fb923c"/><polygon points="134,68 172,30 124,56" fill="#dc2626"/><polygon points="146,56 166,36 134,52" fill="#f97316"/><polygon points="110,94 82,162 138,162" fill="#fef3c7"/><circle cx="110" cy="78" r="24" fill="#fef9c3"/><ellipse cx="110" cy="86" rx="14" ry="10" fill="#ffffff"/><circle class="pm-wink" cx="100" cy="76" r="3" fill="#dc2626"/><circle cx="120" cy="76" r="3" fill="#dc2626"/>`;
      case 'gi-ondansetron': // Celebi
        return `<ellipse cx="70" cy="108" rx="20" ry="12" transform="rotate(-24 70 108)" fill="#e0f2fe" opacity="0.85"/><ellipse cx="150" cy="108" rx="20" ry="12" transform="rotate(24 150 108)" fill="#bae6fd" opacity="0.85"/><polygon points="110,92 84,162 136,162" fill="#4ade80"/><polygon points="110,36 92,70 128,70" fill="#86efac"/><circle cx="110" cy="78" r="22" fill="#bbf7d0"/><circle class="pm-wink" cx="101" cy="78" r="4" fill="#0284c7"/><circle cx="119" cy="78" r="4" fill="#0284c7"/>`;
      case 'gi-prokinetic': // Poliwag
        return `<circle cx="110" cy="118" r="42" fill="#3b82f6"/><circle cx="110" cy="126" r="24" fill="#ffffff"/><path d="M110,126 m-12,0 a12,12 0 1,0 24,0 a8,8 0 1,0 -16,0" fill="none" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/><circle cx="96" cy="86" r="8" fill="#ffffff"/><circle cx="124" cy="86" r="8" fill="#ffffff"/><circle class="pm-wink" cx="96" cy="86" r="3.5" fill="#1e293b"/><circle cx="124" cy="86" r="3.5" fill="#1e293b"/><ellipse cx="110" cy="104" rx="10" ry="6" fill="#f9a8d4"/>`;
      case 'gi-antispasmodic': // Ekans
        return `<ellipse cx="110" cy="144" rx="46" ry="18" fill="#7c3aed"/><ellipse cx="110" cy="126" rx="36" ry="16" fill="#a855f7"/><ellipse cx="110" cy="108" rx="26" ry="14" fill="#c084fc"/><rect x="94" y="88" width="32" height="10" rx="5" fill="#fde047"/><circle cx="110" cy="76" r="22" fill="#a855f7"/><circle class="pm-wink" cx="101" cy="74" r="3.2" fill="#fde047"/><circle cx="119" cy="74" r="3.2" fill="#fde047"/>`;
      case 'gi-laxative': // Pichu
        return `<polygon points="88,72 60,30 100,62" fill="#1e293b"/><polygon points="82,62 66,38 92,58" fill="#fde047"/><polygon points="132,72 160,30 120,62" fill="#0f172a"/><polygon points="138,62 154,38 128,58" fill="#facc15"/><polygon points="110,94 82,162 138,162" fill="#fef08a"/><polygon points="94,96 110,112 126,96" fill="#1e293b"/><circle cx="110" cy="80" r="24" fill="#fef08a"/><circle cx="92" cy="86" r="5" fill="#f472b6"/><circle cx="128" cy="86" r="5" fill="#f472b6"/><circle class="pm-wink" cx="101" cy="78" r="3" fill="#1e293b"/><circle cx="119" cy="78" r="3" fill="#1e293b"/>`;
      case 'gi-ors-loperamide': // Wooper
        return `<path d="M54,82 L78,90 M54,96 L78,96 M166,82 L142,90 M166,96 L142,96" stroke="#f472b6" stroke-width="5" stroke-linecap="round"/><ellipse cx="110" cy="134" rx="28" ry="30" fill="#7dd3fc"/><path d="M96,126 L124,126 M98,138 L122,138" stroke="#1e3a8a" stroke-width="3.5" stroke-linecap="round"/><circle cx="110" cy="88" r="28" fill="#7dd3fc"/><circle class="pm-wink" cx="98" cy="86" r="3" fill="#0f172a"/><circle cx="122" cy="86" r="3" fill="#0f172a"/>`;
      case 'gi-he-lactulose': // Sableye
        return `<polygon points="84,74 52,52 80,92" fill="#7c3aed"/><polygon points="136,74 168,52 140,92" fill="#6d28d9"/><polygon points="110,88 76,162 144,162" fill="#5b21b6"/><polygon points="110,112 100,124 110,136 120,124" fill="#f43f5e"/><circle cx="110" cy="78" r="26" fill="#7c3aed"/><polygon class="pm-wink" points="94,76 104,70 104,84" fill="#bae6fd"/><polygon points="126,76 116,70 116,84" fill="#bae6fd"/>`;
      case 'gi-variceal': // Aegislash
        return `<polygon points="110,36 126,74 110,164 94,74" fill="#cbd5e1"/><polygon points="110,72 150,104 134,154 86,154 70,104" fill="#eab308"/><polygon points="110,86 134,108 124,142 96,142 86,108" fill="#1e293b"/><circle cx="110" cy="112" r="9" fill="#a855f7"/><circle class="pm-wink" cx="110" cy="112" r="4" fill="#fde047"/>`;
      case 'gi-bile': // Wooloo
        return `<circle cx="88" cy="108" r="26" fill="#f8fafc"/><circle cx="132" cy="108" r="26" fill="#f1f5f9"/><circle cx="110" cy="92" r="26" fill="#ffffff"/><circle cx="110" cy="130" r="28" fill="#f8fafc"/><circle cx="110" cy="112" r="20" fill="#334155"/><circle cx="78" cy="102" r="9" fill="#e2e8f0"/><circle cx="142" cy="102" r="9" fill="#cbd5e1"/><circle class="pm-wink" cx="102" cy="110" r="3" fill="#fde047"/><circle cx="118" cy="110" r="3" fill="#fde047"/>`;
      case 'gi-ibd': // Torchic
        return `<polygon points="110,34 100,60 112,56 122,38 118,62" fill="#fde047"/><ellipse cx="110" cy="128" rx="30" ry="32" fill="#f97316"/><ellipse cx="110" cy="112" rx="34" ry="14" fill="#fde047"/><circle cx="110" cy="78" r="24" fill="#fb923c"/><polygon points="110,82 104,90 116,90" fill="#fde047"/><circle class="pm-wink" cx="100" cy="76" r="3" fill="#1e293b"/><circle cx="120" cy="76" r="3" fill="#1e293b"/>`;
      // ================= SET 7A: TOPICAL DERM & EYE =================
      case 'derm-steroid': // Smeargle — painter, 4-tone potency brush tail
        return `<path d="M136,150 Q176,148 178,104" fill="none" stroke="#e7e5e4" stroke-width="9" stroke-linecap="round"/><circle cx="178" cy="98" r="12" fill="#14532d"/><circle cx="178" cy="98" r="9" fill="#16a34a" opacity="0.85"/><circle cx="178" cy="98" r="6" fill="#4ade80" opacity="0.85"/><circle cx="178" cy="98" r="3" fill="#bbf7d0"/><polygon points="110,92 78,164 142,164" fill="#f5f5f4"/><ellipse cx="110" cy="132" rx="20" ry="22" fill="#a8a29e" opacity="0.35"/><ellipse cx="84" cy="88" rx="9" ry="20" fill="#d6d3d1" transform="rotate(18 84 88)"/><ellipse cx="136" cy="88" rx="9" ry="20" fill="#e7e5e4" transform="rotate(-18 136 88)"/><circle cx="110" cy="78" r="24" fill="#fafaf9"/><path d="M86,70 Q110,46 134,70 Z" fill="#a3e635" opacity="0.9"/><circle class="pm-wink" cx="101" cy="80" r="3" fill="#1e293b"/><circle cx="119" cy="80" r="3" fill="#1e293b"/><rect x="93" y="160" width="10" height="20" rx="5" fill="#a8a29e"/><rect x="117" y="160" width="10" height="20" rx="5" fill="#d6d3d1"/>`;
      case 'derm-retinoid': // Cyndaquil — flame back, navy top
        return `<circle cx="80" cy="92" r="16" fill="#ef4444" opacity="0.8"/><circle cx="110" cy="80" r="18" fill="#f97316" opacity="0.8"/><circle cx="140" cy="92" r="16" fill="#fbbf24" opacity="0.85"/><ellipse cx="110" cy="130" rx="40" ry="32" fill="#1e3a8a"/><ellipse cx="110" cy="142" rx="30" ry="20" fill="#fef3c7"/><ellipse cx="110" cy="104" rx="30" ry="22" fill="#1e40af"/><ellipse cx="110" cy="112" rx="20" ry="11" fill="#fef3c7"/><circle class="pm-wink" cx="100" cy="102" r="3" fill="#0f172a"/><circle cx="120" cy="102" r="3" fill="#0f172a"/><ellipse cx="90" cy="166" rx="12" ry="7" fill="#fde68a"/><ellipse cx="130" cy="166" rx="12" ry="7" fill="#fde68a"/>`;
      case 'derm-cni-bpo': // Comfey — flower lei ring
        return `<circle cx="110" cy="70" r="13" fill="#f9a8d4"/><circle cx="142" cy="82" r="13" fill="#fde047"/><circle cx="154" cy="112" r="13" fill="#c4b5fd"/><circle cx="66" cy="112" r="13" fill="#fde047"/><circle cx="78" cy="82" r="13" fill="#7dd3fc"/><circle cx="110" cy="70" r="5" fill="#fef9c3"/><circle cx="142" cy="82" r="5" fill="#fef9c3"/><circle cx="78" cy="82" r="5" fill="#fef9c3"/><circle cx="110" cy="108" r="30" fill="#86efac" opacity="0.45"/><polygon points="110,112 92,164 128,164" fill="#22c55e"/><circle cx="110" cy="110" r="20" fill="#4ade80"/><circle class="pm-wink" cx="103" cy="108" r="2.8" fill="#14532d"/><circle cx="117" cy="108" r="2.8" fill="#14532d"/><ellipse cx="100" cy="118" rx="4" ry="2.5" fill="#f9a8d4"/><ellipse cx="120" cy="118" rx="4" ry="2.5" fill="#f9a8d4"/>`;
      case 'eye-glaucoma': // Starmie — double star with gem eye core
        return `<polygon points="110,42 124,86 170,86 133,112 147,156 110,130 73,156 87,112 50,86 96,86" fill="#7c3aed" opacity="0.9"/><polygon points="110,166 96,122 50,122 87,96 73,52 110,78 147,52 133,96 170,122 124,122" fill="#a78bfa" opacity="0.55"/><circle cx="110" cy="104" r="24" fill="#fde047"/><circle cx="110" cy="104" r="17" fill="#f43f5e" opacity="0.9" class="pm-pulse"/><circle class="pm-wink" cx="110" cy="104" r="8" fill="#ffffff" opacity="0.9"/><circle cx="110" cy="104" r="3.5" fill="#be123c"/>`;
      case 'eye-mydriatic': // Natu — big eyes, one pupil dilated & reddened
        return `<polygon points="98,52 110,30 122,52" fill="#dc2626"/><polygon points="110,52 124,36 126,58" fill="#fde047"/><ellipse cx="110" cy="132" rx="32" ry="30" fill="#4ade80"/><ellipse cx="78" cy="130" rx="12" ry="18" fill="#16a34a" transform="rotate(22 78 130)"/><ellipse cx="142" cy="130" rx="12" ry="18" fill="#22c55e" transform="rotate(-22 142 130)"/><circle cx="110" cy="88" r="30" fill="#86efac"/><circle cx="98" cy="86" r="11" fill="#ffffff"/><circle class="pm-wink" cx="98" cy="86" r="4" fill="#0f172a"/><circle cx="123" cy="86" r="13" fill="#ffffff"/><circle cx="123" cy="86" r="10" fill="#ef4444" opacity="0.3" class="pm-pulse"/><circle cx="123" cy="86" r="7.5" fill="#0f172a"/><polygon points="110,98 103,108 117,108" fill="#fde047"/><rect x="96" y="158" width="9" height="18" rx="4.5" fill="#f97316"/><rect x="115" y="158" width="9" height="18" rx="4.5" fill="#fb923c"/>`;
      // ================= SET 7B: ANTIDOTES, ER/ICU & ANESTHESIA =================
      case 'er-nac': // Alomomola — healer fish
        return `<polygon points="110,36 92,70 128,70" fill="#f472b6"/><polygon points="110,184 94,150 126,150" fill="#ec4899"/><polygon points="58,118 82,96 82,140" fill="#f9a8d4"/><polygon points="162,118 138,96 138,140" fill="#f9a8d4"/><ellipse cx="110" cy="112" rx="40" ry="46" fill="#f9a8d4"/><ellipse cx="110" cy="128" rx="24" ry="22" fill="#fdf2f8" opacity="0.9"/><path d="M98,124 Q110,140 122,124 Q110,130 98,124 Z" fill="#0ea5e9" opacity="0.75"/><circle class="pm-wink" cx="98" cy="98" r="3.2" fill="#1e293b"/><circle cx="122" cy="98" r="3.2" fill="#1e293b"/>`;
      case 'er-op-antidote': // Plusle & Minun duo
        return `<polygon points="66,82 56,52 78,72" fill="#ef4444"/><polygon points="88,82 98,52 78,72" fill="#ef4444"/><circle cx="76" cy="132" r="26" fill="#fef3c7"/><circle cx="76" cy="96" r="22" fill="#fef9c3"/><rect x="70" y="93" width="12" height="4" rx="2" fill="#ef4444"/><rect x="74" y="89" width="4" height="12" rx="2" fill="#ef4444"/><circle class="pm-wink" cx="68" cy="88" r="2.8" fill="#1e293b"/><circle cx="84" cy="88" r="2.8" fill="#1e293b"/><circle cx="62" cy="100" r="4" fill="#fca5a5"/><circle cx="90" cy="100" r="4" fill="#fca5a5"/><polygon points="132,82 122,52 144,72" fill="#3b82f6"/><polygon points="154,82 164,52 144,72" fill="#3b82f6"/><circle cx="144" cy="132" r="26" fill="#fef3c7" opacity="0.92"/><circle cx="144" cy="96" r="22" fill="#fef9c3"/><rect x="138" y="93" width="12" height="4" rx="2" fill="#3b82f6"/><circle cx="136" cy="88" r="2.8" fill="#1e293b"/><circle cx="152" cy="88" r="2.8" fill="#1e293b"/><circle cx="130" cy="100" r="4" fill="#93c5fd"/><circle cx="158" cy="100" r="4" fill="#93c5fd"/>`;
      case 'er-reversal': // Chimecho — wake bell
        return `<path d="M110,118 Q86,150 104,174 Q118,160 100,140" fill="none" stroke="#93c5fd" stroke-width="10" stroke-linecap="round"/><ellipse cx="88" cy="128" rx="7" ry="16" fill="#facc15" transform="rotate(30 88 128)"/><ellipse cx="132" cy="128" rx="7" ry="16" fill="#facc15" transform="rotate(-30 132 128)"/><circle cx="110" cy="54" r="10" fill="#dc2626"/><path d="M80,108 Q80,62 110,62 Q140,62 140,108 Z" fill="#dbeafe"/><rect x="80" y="104" width="60" height="10" rx="5" fill="#facc15"/><ellipse cx="110" cy="112" rx="14" ry="8" fill="#1e3a8a" opacity="0.75"/><circle class="pm-wink" cx="100" cy="88" r="3" fill="#1e293b"/><circle cx="120" cy="88" r="3" fill="#1e293b"/>`;
      case 'er-ca-bicarb': // Aron — steel armor shell
        return `<ellipse cx="110" cy="140" rx="40" ry="24" fill="#334155"/><ellipse cx="76" cy="160" rx="12" ry="8" fill="#64748b"/><ellipse cx="144" cy="160" rx="12" ry="8" fill="#475569"/><polygon points="66,124 72,82 110,66 148,82 154,124 110,136" fill="#cbd5e1"/><polygon points="80,96 110,82 140,96 132,118 88,118" fill="#e2e8f0" opacity="0.8"/><ellipse cx="92" cy="104" rx="9" ry="6" fill="#0f172a"/><ellipse cx="128" cy="104" rx="9" ry="6" fill="#0f172a"/><circle class="pm-wink" cx="92" cy="104" r="3" fill="#38bdf8"/><circle cx="128" cy="104" r="3" fill="#38bdf8"/><polygon points="76,82 68,62 88,76" fill="#94a3b8"/><polygon points="144,82 152,62 132,76" fill="#94a3b8"/>`;
      case 'er-pressor': // Luxray — lightning lion
        return `<polygon points="150,126 184,104 172,128 188,124 160,148" fill="#facc15"/><ellipse cx="116" cy="136" rx="38" ry="26" fill="#1e3a8a"/><ellipse cx="112" cy="146" rx="26" ry="12" fill="#0f172a"/><polygon points="110,52 70,86 76,120 110,108 144,120 150,86" fill="#0f172a"/><circle cx="110" cy="92" r="24" fill="#2563eb"/><polygon points="88,70 80,48 100,64" fill="#1e40af"/><polygon points="132,70 140,48 120,64" fill="#1e40af"/><ellipse cx="100" cy="92" rx="6" ry="4.5" fill="#fde047"/><ellipse cx="120" cy="92" rx="6" ry="4.5" fill="#fde047"/><circle class="pm-wink" cx="100" cy="92" r="2.6" fill="#dc2626"/><circle cx="120" cy="92" r="2.6" fill="#dc2626"/><rect x="90" y="156" width="11" height="22" rx="5.5" fill="#0f172a"/><rect x="122" y="156" width="11" height="22" rx="5.5" fill="#1e3a8a"/>`;
      case 'anes-local': // Oddish — leaf fan, numbing powder
        return `<ellipse cx="88" cy="62" rx="12" ry="28" fill="#16a34a" transform="rotate(-30 88 62)"/><ellipse cx="132" cy="62" rx="12" ry="28" fill="#16a34a" transform="rotate(30 132 62)"/><ellipse cx="110" cy="54" rx="12" ry="30" fill="#22c55e"/><ellipse cx="74" cy="84" rx="10" ry="22" fill="#4ade80" transform="rotate(-58 74 84)"/><ellipse cx="146" cy="84" rx="10" ry="22" fill="#4ade80" transform="rotate(58 146 84)"/><circle cx="110" cy="124" r="36" fill="#1e40af"/><circle cx="110" cy="132" r="24" fill="#3b82f6" opacity="0.55"/><circle class="pm-wink" cx="98" cy="122" r="4" fill="#ef4444"/><circle cx="122" cy="122" r="4" fill="#ef4444"/><ellipse cx="94" cy="164" rx="10" ry="7" fill="#1e3a8a"/><ellipse cx="126" cy="164" rx="10" ry="7" fill="#1e3a8a"/><circle cx="62" cy="58" r="3" fill="#fef9c3" opacity="0.85"/><circle cx="160" cy="52" r="2.5" fill="#fef9c3" opacity="0.85"/>`;
      case 'anes-general': // Munna — dream eater
        return `<ellipse cx="110" cy="124" rx="48" ry="38" fill="#fbcfe8"/><circle cx="84" cy="114" r="10" fill="#c084fc" opacity="0.7"/><circle cx="138" cy="114" r="10" fill="#c084fc" opacity="0.7"/><circle cx="110" cy="144" r="12" fill="#a855f7" opacity="0.6"/><ellipse cx="152" cy="104" rx="20" ry="11" fill="#f9a8d4" transform="rotate(-18 152 104)"/><circle cx="96" cy="100" r="16" fill="#fce7f3"/><path class="pm-wink" d="M88,100 Q96,106 104,100" fill="none" stroke="#7c3aed" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="88" cy="164" rx="10" ry="6" fill="#f472b6"/><ellipse cx="132" cy="164" rx="10" ry="6" fill="#f472b6"/><circle cx="70" cy="62" r="9" fill="#e9d5ff" opacity="0.8"/><circle cx="84" cy="56" r="11" fill="#f3e8ff" opacity="0.8"/>`;
      case 'anes-nmba': // Hariyama — sumo slap palms
        return `<ellipse cx="50" cy="104" rx="18" ry="22" fill="#fde68a"/><ellipse cx="170" cy="104" rx="18" ry="22" fill="#fde68a"/><rect x="56" y="104" width="30" height="14" rx="7" fill="#fbbf24"/><rect x="134" y="104" width="30" height="14" rx="7" fill="#fbbf24"/><ellipse cx="110" cy="126" rx="44" ry="42" fill="#fcd34d"/><rect x="66" y="138" width="88" height="14" rx="6" fill="#1e3a8a"/><circle cx="110" cy="78" r="24" fill="#fde68a"/><circle cx="110" cy="52" r="9" fill="#1e293b"/><circle class="pm-wink" cx="101" cy="80" r="3" fill="#1e293b"/><circle cx="119" cy="80" r="3" fill="#1e293b"/><rect x="88" y="160" width="14" height="18" rx="7" fill="#1e3a8a"/><rect x="118" y="160" width="14" height="18" rx="7" fill="#1e40af"/>`;
      // ================= GAP-FILL =================
      case 'repro-tocolytic': // Shuckle — slow shell
        return `<ellipse cx="110" cy="122" rx="46" ry="38" fill="#dc2626"/><circle cx="92" cy="106" r="8" fill="#fde047"/><circle cx="118" cy="98" r="7" fill="#fde047"/><circle cx="132" cy="122" r="8" fill="#fde047"/><circle cx="100" cy="136" r="7" fill="#fde047"/><circle cx="76" cy="152" r="18" fill="#fef08a"/><circle class="pm-wink" cx="71" cy="150" r="2.8" fill="#1e293b"/><circle cx="82" cy="150" r="2.8" fill="#1e293b"/><ellipse cx="104" cy="164" rx="10" ry="6" fill="#fde047"/><ellipse cx="136" cy="160" rx="10" ry="6" fill="#facc15"/>`;
      case 'repro-gonadotropin': // Combee — triple honeycomb
        return `<ellipse cx="76" cy="122" rx="16" ry="9" fill="#e0f2fe" opacity="0.85"/><ellipse cx="144" cy="122" rx="16" ry="9" fill="#e0f2fe" opacity="0.85"/><polygon points="88,62 102,54 116,62 116,78 102,86 88,78" fill="#fbbf24"/><polygon points="104,62 118,54 132,62 132,78 118,86 104,78" fill="#f59e0b" opacity="0.92"/><polygon points="96,90 110,82 124,90 124,108 110,116 96,108" fill="#fcd34d"/><polygon points="72,94 86,86 100,94 100,110 86,118 72,110" fill="#f59e0b" opacity="0.88"/><polygon points="120,94 134,86 148,94 148,110 134,118 120,110" fill="#fbbf24" opacity="0.88"/><circle class="pm-wink" cx="105" cy="98" r="2.6" fill="#1e293b"/><circle cx="115" cy="98" r="2.6" fill="#1e293b"/><circle cx="82" cy="102" r="2.4" fill="#1e293b"/><circle cx="91" cy="102" r="2.4" fill="#1e293b"/><circle cx="129" cy="102" r="2.4" fill="#1e293b"/><circle cx="138" cy="102" r="2.4" fill="#1e293b"/><rect x="92" y="108" width="36" height="8" rx="4" fill="#ea580c" opacity="0.8"/><polygon points="110,122 100,150 120,150" fill="#ea580c" opacity="0.65"/>`;
      case 'cns-phenobarb': // Murkrow — night crow
        return `<polygon points="110,96 70,164 150,164" fill="#1e1b4b"/><polygon points="78,110 40,150 92,140" fill="#312e81"/><polygon points="142,110 180,150 128,140" fill="#312e81"/><circle cx="110" cy="84" r="24" fill="#1e1b4b"/><polygon points="86,70 110,40 140,64 112,62" fill="#4338ca"/><polygon points="110,88 130,96 110,102" fill="#facc15"/><circle cx="100" cy="82" r="5" fill="#fde047"/><circle class="pm-wink" cx="100" cy="82" r="2.4" fill="#dc2626"/><circle cx="120" cy="82" r="5" fill="#fde047"/><circle cx="120" cy="82" r="2.4" fill="#dc2626"/><polygon points="100,164 96,178 104,178" fill="#facc15"/><polygon points="120,164 116,178 124,178" fill="#facc15"/>`;
      case 'resp-decongestant': // Swablu — cotton-cloud wings
        return `<circle cx="60" cy="118" r="14" fill="#f8fafc"/><circle cx="72" cy="104" r="14" fill="#ffffff"/><circle cx="72" cy="132" r="13" fill="#f1f5f9"/><circle cx="160" cy="118" r="14" fill="#f8fafc"/><circle cx="148" cy="104" r="14" fill="#ffffff"/><circle cx="148" cy="132" r="13" fill="#f1f5f9"/><circle cx="110" cy="112" r="32" fill="#38bdf8"/><polygon points="106,78 114,58 120,80" fill="#0ea5e9"/><polygon points="110,116 126,120 110,124" fill="#fde047"/><circle class="pm-wink" cx="100" cy="108" r="3" fill="#0f172a"/><circle cx="120" cy="108" r="3" fill="#0f172a"/><polygon points="96,144 90,166 104,160" fill="#0ea5e9"/><polygon points="124,144 130,166 116,160" fill="#0ea5e9"/>`;
      default: return `<circle cx="110" cy="110" r="36" fill="#5eead4"/>`;
    }
  }

  // 5 Glowing Disney-Villain Bosses (220x220 canvas)
  function bossBody(id) {
    switch (id) {
      case 'maleficent':
        return `<circle cx="110" cy="96" r="64" fill="#4ade80" opacity="0.28" class="pm-boss-aura"/><polygon points="110,68 56,164 164,164" fill="#1e1b4b"/><polygon points="110,80 78,164 142,164" fill="#6d28d9" opacity="0.7"/><path d="M102,64 C78,56 68,26 88,22 C82,38 92,50 108,56 Z" fill="#0f172a"/><path d="M118,64 C142,56 152,26 132,22 C138,38 128,50 112,56 Z" fill="#0f172a"/><circle cx="110" cy="64" r="17" fill="#a7f3d0"/><circle cx="104" cy="64" r="5" fill="#4ade80" opacity="0.55" class="pm-pulse"/><circle class="pm-wink" cx="104" cy="64" r="2.6" fill="#0f172a"/><circle cx="116" cy="64" r="5" fill="#4ade80" opacity="0.55" class="pm-pulse"/><circle cx="116" cy="64" r="2.6" fill="#0f172a"/>`;
      case 'ursula':
        return `<circle cx="110" cy="108" r="64" fill="#c084fc" opacity="0.3" class="pm-boss-aura"/><path d="M76,144 Q50,162 40,142" fill="none" stroke="#312e81" stroke-width="12" stroke-linecap="round"/><path d="M144,144 Q170,162 180,142" fill="none" stroke="#312e81" stroke-width="12" stroke-linecap="round"/><polygon points="110,76 68,162 152,162" fill="#1e1b4b"/><polygon points="110,24 84,64 136,64" fill="#f8fafc"/><circle cx="110" cy="70" r="20" fill="#d8b4fe"/><circle cx="103" cy="69" r="5.5" fill="#5eead4" opacity="0.55" class="pm-pulse"/><circle class="pm-wink" cx="103" cy="69" r="2.6" fill="#1e1b4b"/><circle cx="117" cy="69" r="5.5" fill="#5eead4" opacity="0.55" class="pm-pulse"/><circle cx="117" cy="69" r="2.6" fill="#1e1b4b"/>`;
      case 'evilqueen':
        return `<circle cx="110" cy="100" r="64" fill="#f43f5e" opacity="0.28" class="pm-boss-aura"/><polygon points="110,74 66,164 154,164" fill="#1e1b4b"/><polygon points="110,88 86,164 134,164" fill="#be123c" opacity="0.84"/><polygon points="110,74 74,50 90,86" fill="#f8fafc" opacity="0.9"/><polygon points="110,74 146,50 130,86" fill="#f8fafc" opacity="0.9"/><polygon points="90,48 98,28 110,40 122,28 130,48" fill="#fbbf24"/><circle cx="110" cy="64" r="17" fill="#fef3c7"/><circle cx="104" cy="64" r="5" fill="#fb7185" opacity="0.5" class="pm-pulse"/><circle class="pm-wink" cx="104" cy="64" r="2.4" fill="#1e1b4b"/><circle cx="116" cy="64" r="5" fill="#fb7185" opacity="0.5" class="pm-pulse"/><circle cx="116" cy="64" r="2.4" fill="#1e1b4b"/>`;
      case 'hades':
        return `<circle cx="110" cy="92" r="68" fill="#38bdf8" opacity="0.32" class="pm-boss-aura"/><path d="M110,14 C138,38 136,68 110,78 C84,68 82,38 110,14 Z" fill="#38bdf8" opacity="0.9"/><path d="M110,26 C128,44 126,64 110,70 C94,64 92,44 110,26 Z" fill="#e0f2fe" opacity="0.7"/><polygon points="110,74 68,164 152,164" fill="#334155"/><circle cx="110" cy="70" r="19" fill="#94a3b8"/><circle cx="103" cy="70" r="6" fill="#fde047" opacity="0.65" class="pm-pulse"/><circle class="pm-wink" cx="103" cy="70" r="2.8" fill="#fde047"/><circle cx="117" cy="70" r="6" fill="#fde047" opacity="0.65" class="pm-pulse"/><circle cx="117" cy="70" r="2.8" fill="#fde047"/>`;
      case 'facilier':
        return `<circle cx="110" cy="100" r="64" fill="#f43f5e" opacity="0.28" class="pm-boss-aura"/><polygon points="110,76 72,164 148,164" fill="#1e1b4b"/><polygon points="110,90 94,164 126,164" fill="#9f1239" opacity="0.88"/><rect x="90" y="20" width="40" height="34" rx="4" fill="#0f172a"/><rect x="90" y="45" width="40" height="7" fill="#e11d48"/><rect x="78" y="51" width="64" height="6" rx="3" fill="#0f172a"/><circle cx="110" cy="70" r="17" fill="#4c1d95"/><circle cx="104" cy="69" r="6" fill="#fde047" opacity="0.6" class="pm-pulse"/><circle class="pm-wink" cx="104" cy="69" r="2.8" fill="#fde047"/><circle cx="116" cy="69" r="6" fill="#fde047" opacity="0.6" class="pm-pulse"/><circle cx="116" cy="69" r="2.8" fill="#fde047"/>`;
      case 'cruella':
        return `<circle cx="110" cy="96" r="64" fill="#5eead4" opacity="0.28" class="pm-boss-aura"/><polygon points="110,76 62,164 158,164" fill="#f8fafc"/><polygon points="110,92 84,164 136,164" fill="#1e293b"/><ellipse cx="110" cy="86" rx="30" ry="12" fill="#e11d48"/><path d="M110,44 A24,24 0 0 0 86,68 L110,68 Z" fill="#ffffff"/><path d="M110,44 A24,24 0 0 1 134,68 L110,68 Z" fill="#0f172a"/><circle cx="110" cy="68" r="16" fill="#fef3c7"/><circle class="pm-wink" cx="104" cy="68" r="2.6" fill="#0f172a"/><circle cx="116" cy="68" r="2.6" fill="#0f172a"/>`;
      case 'scar':
        return `<circle cx="110" cy="96" r="64" fill="#f59e0b" opacity="0.28" class="pm-boss-aura"/><polygon points="110,42 66,102 154,102" fill="#1c1917"/><polygon points="110,82 74,164 146,164" fill="#b45309"/><circle cx="110" cy="72" r="20" fill="#d97706"/><line x1="99" y1="62" x2="105" y2="78" stroke="#f43f5e" stroke-width="2.4" stroke-linecap="round"/><circle cx="102" cy="70" r="5" fill="#4ade80" opacity="0.55" class="pm-pulse"/><circle class="pm-wink" cx="102" cy="70" r="2.8" fill="#4ade80"/><circle cx="118" cy="70" r="5" fill="#4ade80" opacity="0.55" class="pm-pulse"/><circle cx="118" cy="70" r="2.8" fill="#4ade80"/>`;
      case 'jafar':
        return `<circle cx="110" cy="94" r="64" fill="#ef4444" opacity="0.28" class="pm-boss-aura"/><polygon points="110,72 64,164 156,164" fill="#0f172a"/><polygon points="110,72 88,164 132,164" fill="#991b1b"/><ellipse cx="110" cy="48" rx="22" ry="18" fill="#0f172a"/><polygon points="110,36 116,46 110,56 104,46" fill="#ef4444"/><circle cx="110" cy="72" r="16" fill="#e2b49a"/><circle cx="104" cy="71" r="5" fill="#fde047" opacity="0.55" class="pm-pulse"/><circle class="pm-wink" cx="104" cy="71" r="2.5" fill="#fde047"/><circle cx="116" cy="71" r="5" fill="#fde047" opacity="0.55" class="pm-pulse"/><circle cx="116" cy="71" r="2.5" fill="#fde047"/>`;
      case 'hook':
        return `<circle cx="110" cy="96" r="64" fill="#f97316" opacity="0.28" class="pm-boss-aura"/><polygon points="110,74 68,164 152,164" fill="#991b1b"/><path d="M62,56 Q110,24 158,56 Z" fill="#7f1d1d"/><path d="M138,44 Q168,26 164,54" fill="none" stroke="#f8fafc" stroke-width="6" stroke-linecap="round"/><circle cx="110" cy="70" r="16" fill="#fde68a"/><path d="M150,126 A12,12 0 1 1 162,138" fill="none" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/><circle class="pm-wink" cx="104" cy="69" r="2.5" fill="#1e293b"/><circle cx="116" cy="69" r="2.5" fill="#1e293b"/>`;
      case 'b-asthma-copd':
        return `<circle cx="110" cy="96" r="66" fill="#0ea5e9" opacity="0.28" class="pm-boss-aura"/><path d="M56,120 Q110,92 164,120 Q138,158 110,166 Q82,158 56,120 Z" fill="#1e293b"/><ellipse cx="110" cy="84" rx="44" ry="26" fill="#334155"/><ellipse cx="110" cy="66" rx="30" ry="18" fill="#475569"/><circle cx="98" cy="82" r="6" fill="#38bdf8" opacity="0.6" class="pm-pulse"/><circle class="pm-wink" cx="98" cy="82" r="2.8" fill="#e0f2fe"/><circle cx="122" cy="82" r="6" fill="#38bdf8" opacity="0.6" class="pm-pulse"/><circle cx="122" cy="82" r="2.8" fill="#e0f2fe"/>`;
      case 'b-anaphylaxis':
        return `<circle cx="110" cy="96" r="66" fill="#f43f5e" opacity="0.32" class="pm-boss-aura"/><polygon points="110,26 132,68 172,78 136,104 146,158 110,130 74,158 84,104 48,78 88,68" fill="#881337"/><circle cx="110" cy="88" r="24" fill="#be123c"/><circle cx="101" cy="86" r="6" fill="#fde047" opacity="0.65" class="pm-pulse"/><circle class="pm-wink" cx="101" cy="86" r="2.8" fill="#fde047"/><circle cx="119" cy="86" r="6" fill="#fde047" opacity="0.65" class="pm-pulse"/><circle cx="119" cy="86" r="2.8" fill="#fde047"/>`;
      case 'b-cns-overdose':
        return `<circle cx="110" cy="96" r="66" fill="#f43f5e" opacity="0.28" class="pm-boss-aura"/><polygon points="110,64 62,162 158,162" fill="#312e81"/><polygon points="110,82 84,162 136,162" fill="#be123c" opacity="0.85"/><circle cx="110" cy="70" r="22" fill="#1e1b4b"/><circle cx="101" cy="69" r="5.5" fill="#5eead4" opacity="0.6" class="pm-pulse"/><circle class="pm-wink" cx="101" cy="69" r="2.4" fill="#5eead4"/><circle cx="119" cy="69" r="5.5" fill="#5eead4" opacity="0.6" class="pm-pulse"/><circle cx="119" cy="69" r="2.4" fill="#5eead4"/>`;
      case 'b-status-epilepticus':
        return `<circle cx="110" cy="96" r="66" fill="#a855f7" opacity="0.3" class="pm-boss-aura"/><polygon points="110,32 148,76 128,162 92,162 72,76" fill="#4c1d95"/><polygon points="110,48 134,82 110,148 86,82" fill="#7c3aed" opacity="0.85"/><circle cx="110" cy="78" r="20" fill="#c084fc"/><circle cx="102" cy="77" r="6" fill="#fde047" opacity="0.65" class="pm-pulse"/><circle class="pm-wink" cx="102" cy="77" r="2.6" fill="#fde047"/><circle cx="118" cy="77" r="6" fill="#fde047" opacity="0.65" class="pm-pulse"/><circle cx="118" cy="77" r="2.6" fill="#fde047"/>`;
      case 'b-preeclampsia-pph':
        return `<circle cx="110" cy="96" r="66" fill="#f472b6" opacity="0.3" class="pm-boss-aura"/><polygon points="110,56 64,162 156,162" fill="#831843"/><polygon points="110,74 84,162 136,162" fill="#db2777" opacity="0.82"/><circle cx="110" cy="72" r="22" fill="#9d174d"/><circle cx="102" cy="72" r="5.5" fill="#38bdf8" opacity="0.6" class="pm-pulse"/><circle class="pm-wink" cx="102" cy="72" r="2.5" fill="#e0f2fe"/><circle cx="118" cy="72" r="5.5" fill="#38bdf8" opacity="0.6" class="pm-pulse"/><circle cx="118" cy="72" r="2.5" fill="#e0f2fe"/>`;
      case 'b-thyroid-dka':
        return `<circle cx="110" cy="96" r="66" fill="#f97316" opacity="0.32" class="pm-boss-aura"/><polygon points="110,28 138,74 166,86 132,114 142,160 110,136 78,160 88,114 54,86 82,74" fill="#7c2d12"/><circle cx="110" cy="86" r="22" fill="#c2410c"/><circle cx="102" cy="84" r="6" fill="#fef08a" opacity="0.65" class="pm-pulse"/><circle class="pm-wink" cx="102" cy="84" r="2.6" fill="#fef08a"/><circle cx="118" cy="84" r="6" fill="#fef08a" opacity="0.65" class="pm-pulse"/><circle cx="118" cy="84" r="2.6" fill="#fef08a"/>`;
      case 'b-gout-dmard':
        return `<circle cx="110" cy="96" r="66" fill="#fb923c" opacity="0.3" class="pm-boss-aura"/><polygon points="110,48 64,162 156,162" fill="#451a03"/><polygon points="110,72 84,162 136,162" fill="#b45309" opacity="0.85"/><circle cx="110" cy="74" r="22" fill="#78350f"/><circle cx="101" cy="73" r="5.5" fill="#fde047" opacity="0.65" class="pm-pulse"/><circle class="pm-wink" cx="101" cy="73" r="2.6" fill="#fde047"/><circle cx="119" cy="73" r="5.5" fill="#fde047" opacity="0.65" class="pm-pulse"/><circle cx="119" cy="73" r="2.6" fill="#fde047"/>`;
      case 'b-heme-anemia':
        return `<circle cx="110" cy="96" r="66" fill="#f43f5e" opacity="0.32" class="pm-boss-aura"/><polygon points="110,42 150,92 134,162 86,162 70,92" fill="#881337"/><circle cx="110" cy="82" r="22" fill="#be123c"/><circle cx="101" cy="80" r="6" fill="#5eead4" opacity="0.65" class="pm-pulse"/><circle class="pm-wink" cx="101" cy="80" r="2.6" fill="#e0f2fe"/><circle cx="119" cy="80" r="6" fill="#5eead4" opacity="0.65" class="pm-pulse"/><circle cx="119" cy="80" r="2.6" fill="#e0f2fe"/>`;
      case 'b-gi-ulcer-bleed':
        return `<circle cx="110" cy="96" r="66" fill="#38bdf8" opacity="0.3" class="pm-boss-aura"/><polygon points="110,36 154,84 136,162 84,162 66,84" fill="#0c4a6e"/><polygon points="110,58 136,92 110,152 84,92" fill="#0284c7" opacity="0.85"/><circle cx="110" cy="76" r="22" fill="#0369a1"/><circle cx="101" cy="75" r="5.5" fill="#fde047" opacity="0.65" class="pm-pulse"/><circle class="pm-wink" cx="101" cy="75" r="2.6" fill="#fde047"/><circle cx="119" cy="75" r="5.5" fill="#fde047" opacity="0.65" class="pm-pulse"/><circle cx="119" cy="75" r="2.6" fill="#fde047"/>`;
      case 'b-cirrhosis-portal':
        return `<circle cx="110" cy="96" r="66" fill="#c084fc" opacity="0.32" class="pm-boss-aura"/><polygon points="110,44 60,162 160,162" fill="#3b0764"/><polygon points="110,66 82,162 138,162" fill="#6b21a8" opacity="0.88"/><circle cx="110" cy="74" r="22" fill="#4c1d95"/><circle cx="101" cy="73" r="6" fill="#f43f5e" opacity="0.65" class="pm-pulse"/><circle class="pm-wink" cx="101" cy="73" r="2.6" fill="#fda4af"/><circle cx="119" cy="73" r="6" fill="#f43f5e" opacity="0.65" class="pm-pulse"/><circle cx="119" cy="73" r="2.6" fill="#fda4af"/>`;
      case 'b-derm-eye':
        return `<circle cx="110" cy="96" r="66" fill="#a3e635" opacity="0.28" class="pm-boss-aura"/><polygon points="110,38 152,92 136,162 84,162 68,92" fill="#365314"/><polygon points="110,60 136,96 110,150 84,96" fill="#65a30d" opacity="0.85"/><circle cx="110" cy="78" r="22" fill="#3f6212"/><circle cx="101" cy="77" r="5.5" fill="#f43f5e" opacity="0.7" class="pm-pulse"/><circle class="pm-wink" cx="101" cy="77" r="2.6" fill="#fecdd3"/><circle cx="119" cy="77" r="5.5" fill="#fde047" opacity="0.65" class="pm-pulse"/><circle cx="119" cy="77" r="2.6" fill="#fde047"/>`;
      case 'b-toxidrome-er':
        return `<circle cx="110" cy="96" r="66" fill="#2dd4bf" opacity="0.3" class="pm-boss-aura"/><polygon points="110,40 58,162 162,162" fill="#134e4a"/><polygon points="110,64 80,162 140,162" fill="#0f766e" opacity="0.88"/><polygon points="80,80 56,52 92,70" fill="#115e59"/><polygon points="140,80 164,52 128,70" fill="#115e59"/><circle cx="110" cy="78" r="22" fill="#134e4a"/><circle cx="101" cy="77" r="6" fill="#a3e635" opacity="0.65" class="pm-pulse"/><circle class="pm-wink" cx="101" cy="77" r="2.6" fill="#ecfccb"/><circle cx="119" cy="77" r="6" fill="#a3e635" opacity="0.65" class="pm-pulse"/><circle cx="119" cy="77" r="2.6" fill="#ecfccb"/>`;
      case 'b-or-crisis':
        return `<circle cx="110" cy="96" r="66" fill="#f97316" opacity="0.3" class="pm-boss-aura"/><rect x="72" y="88" width="76" height="74" rx="10" fill="#7c2d12"/><polygon points="110,98 132,126 110,154 88,126" fill="#ea580c" opacity="0.85"/><circle cx="110" cy="72" r="24" fill="#9a3412"/><polygon points="98,50 110,30 122,50" fill="#fb923c"/><circle cx="101" cy="72" r="6" fill="#fde047" opacity="0.65" class="pm-pulse"/><circle class="pm-wink" cx="101" cy="72" r="2.6" fill="#fef9c3"/><circle cx="119" cy="72" r="6" fill="#fde047" opacity="0.65" class="pm-pulse"/><circle cx="119" cy="72" r="2.6" fill="#fef9c3"/>`;
      default:
        return `<circle cx="110" cy="110" r="36" fill="#a855f7"/>`;
    }
  }

  const FORM_DEFAULT_COORDS = [
    { x: 68, y: 84 },
    { x: 152, y: 90 },
    { x: 112, y: 146 },
    { x: 74, y: 140 }
  ];

  function renderFormAccessory(kind, col) {
    if (!kind) return '';
    const c = col || '#38bdf8';
    let body = '';
    switch (kind) {
      case 'crown':
        body = `<g transform="translate(110,34)"><polygon points="-14,6 -16,-7 -6,-1 0,-11 6,-1 16,-7 14,6" fill="${c}" stroke="#ffffff" stroke-width="1.3" stroke-linejoin="round"/><circle cx="0" cy="-11" r="2.2" fill="#fef08a"/><circle cx="-16" cy="-7" r="1.7" fill="#ffffff"/><circle cx="16" cy="-7" r="1.7" fill="#ffffff"/></g>`;
        break;
      case 'halo':
        body = `<g transform="translate(110,30)"><ellipse cx="0" cy="0" rx="22" ry="5.5" fill="none" stroke="${c}" stroke-width="3.2" opacity="0.95"/><ellipse cx="0" cy="0" rx="22" ry="5.5" fill="none" stroke="#ffffff" stroke-width="1.2" opacity="0.85"/></g>`;
        break;
      case 'shield':
        body = `<g transform="translate(52,134)"><path d="M0,-14 L12,-9 L12,3 C12,11 6,16 0,19 C-6,16 -12,11 -12,3 L-12,-9 Z" fill="${c}" fill-opacity="0.9" stroke="#ffffff" stroke-width="1.5"/><path d="M0,-7 L0,10 M-6,1 L6,1" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/></g>`;
        break;
      case 'blade':
        body = `<g transform="translate(166,126) rotate(22)"><polygon points="0,-24 5,-6 0,0 -5,-6" fill="#f8fafc" stroke="${c}" stroke-width="1.4"/><rect x="-7" y="-2" width="14" height="3.6" rx="1.6" fill="${c}"/><rect x="-2" y="1.5" width="4" height="9" rx="1.5" fill="#fef08a"/></g>`;
        break;
      case 'bolt':
        body = `<g transform="translate(162,62)"><polygon points="3,-14 -8,2 0,2 -4,15 9,-1 1,-1" fill="${c}" stroke="#ffffff" stroke-width="1.3" stroke-linejoin="round"/></g>`;
        break;
      case 'wings':
        body = `<g opacity="0.92"><path d="M62,102 C38,84 28,96 36,112 C28,118 36,130 56,122 Z" fill="${c}" stroke="#ffffff" stroke-width="1.2"/><path d="M158,102 C182,84 192,96 184,112 C192,118 184,130 164,122 Z" fill="${c}" stroke="#ffffff" stroke-width="1.2"/></g>`;
        break;
      case 'flame':
        body = `<g transform="translate(160,64)"><path d="M0,-15 C7,-5 10,2 7,10 C5,14 -5,14 -7,10 C-10,3 -4,-4 0,-15 Z" fill="${c}" stroke="#fef08a" stroke-width="1.3"/><path d="M0,-5 C3,0 4,5 2,9 C0,10 -2,10 -3,8 C-4,5 -2,0 0,-5 Z" fill="#fef08a"/></g>`;
        break;
      case 'flask':
        body = `<g transform="translate(162,134)"><path d="M-4,-12 L4,-12 L4,-5 L10,8 C11,11 9,13 6,13 L-6,13 C-9,13 -11,11 -10,8 L-4,-5 Z" fill="${c}" fill-opacity="0.88" stroke="#ffffff" stroke-width="1.4"/><line x1="-6" y1="-12" x2="6" y2="-12" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/><circle cx="2" cy="5" r="2" fill="#ffffff" opacity="0.8"/></g>`;
        break;
      case 'leaf':
        body = `<g transform="translate(132,38) rotate(18)"><path d="M0,10 C-12,4 -10,-12 4,-14 C12,-4 10,8 0,10 Z" fill="${c}" stroke="#ffffff" stroke-width="1.3"/><path d="M0,10 Q2,-2 4,-12" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-linecap="round"/></g>`;
        break;
      case 'crystal':
        body = `<g transform="translate(162,64)"><polygon points="0,-15 10,-2 0,15 -10,-2" fill="${c}" fill-opacity="0.9" stroke="#ffffff" stroke-width="1.4"/><polygon points="0,-15 4,-2 0,15 -4,-2" fill="#ffffff" opacity="0.35"/></g>`;
        break;
      case 'star':
        body = `<g transform="translate(158,56)"><polygon points="0,-13 3.5,-4 13,-4 5.5,2 8.2,11 0,5.5 -8.2,11 -5.5,2 -13,-4 -3.5,-4" fill="${c}" stroke="#ffffff" stroke-width="1.3" stroke-linejoin="round"/></g>`;
        break;
      case 'sun':
        body = `<g transform="translate(160,54)"><circle cx="0" cy="0" r="7.5" fill="${c}" stroke="#fef08a" stroke-width="1.4"/><g stroke="#fef08a" stroke-width="1.5" stroke-linecap="round"><line x1="0" y1="-13" x2="0" y2="-10"/><line x1="0" y1="10" x2="0" y2="13"/><line x1="-13" y1="0" x2="-10" y2="0"/><line x1="10" y1="0" x2="13" y2="0"/><line x1="-9" y1="-9" x2="-7" y2="-7"/><line x1="7" y1="7" x2="9" y2="9"/><line x1="9" y1="-9" x2="7" y2="-7"/><line x1="-7" y1="7" x2="-9" y2="9"/></g></g>`;
        break;
      case 'ribbon':
        body = `<g transform="translate(132,44) rotate(14)"><path d="M0,0 C-10,-8 -14,2 -10,8 C-6,12 0,4 0,0 Z" fill="${c}" stroke="#ffffff" stroke-width="1.2"/><path d="M0,0 C10,-8 14,2 10,8 C6,12 0,4 0,0 Z" fill="${c}" stroke="#ffffff" stroke-width="1.2"/><circle cx="0" cy="1" r="3" fill="#ffffff"/></g>`;
        break;
      case 'ring':
        body = `<g transform="translate(110,162)"><ellipse cx="0" cy="0" rx="46" ry="9" fill="none" stroke="${c}" stroke-width="2.6" stroke-dasharray="10 5" opacity="0.88"/></g>`;
        break;
      case 'orb':
        body = `<g transform="translate(160,64)"><circle cx="0" cy="0" r="10" fill="${c}" fill-opacity="0.88" stroke="#ffffff" stroke-width="1.4"/><circle cx="-3" cy="-3" r="3" fill="#ffffff" opacity="0.65"/></g>`;
        break;
      case 'visor':
        body = `<g transform="translate(110,40)"><path d="M-20,2 Q0,-9 20,2 L16,9 Q0,2 -16,9 Z" fill="${c}" fill-opacity="0.86" stroke="#ffffff" stroke-width="1.3"/></g>`;
        break;
      case 'glasses':
        body = `<g transform="translate(158,56)"><circle cx="-6" cy="0" r="5.2" fill="${c}" fill-opacity="0.55" stroke="#ffffff" stroke-width="1.5"/><circle cx="6" cy="0" r="5.2" fill="${c}" fill-opacity="0.55" stroke="#ffffff" stroke-width="1.5"/><line x1="-0.8" y1="0" x2="0.8" y2="0" stroke="#ffffff" stroke-width="1.5"/></g>`;
        break;
      case 'hourglass':
        body = `<g transform="translate(162,62)"><path d="M-7,-11 L7,-11 L2,0 L7,11 L-7,11 L-2,0 Z" fill="${c}" fill-opacity="0.85" stroke="#ffffff" stroke-width="1.4" stroke-linejoin="round"/><line x1="-9" y1="-11" x2="9" y2="-11" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/><line x1="-9" y1="11" x2="9" y2="11" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/></g>`;
        break;
      case 'heart':
        body = `<g transform="translate(160,58)"><path d="M0,10 C-10,3 -12,-5 -7,-9 C-3,-12 0,-7 0,-5 C0,-7 3,-12 7,-9 C12,-5 10,3 0,10 Z" fill="${c}" stroke="#ffffff" stroke-width="1.3"/></g>`;
        break;
      case 'gauge':
        body = `<g transform="translate(160,62)"><path d="M-11,4 A11,11 0 0 1 11,4 Z" fill="${c}" fill-opacity="0.82" stroke="#ffffff" stroke-width="1.4"/><line x1="0" y1="4" x2="5" y2="-4" stroke="#fef08a" stroke-width="2" stroke-linecap="round"/><circle cx="0" cy="4" r="2" fill="#ffffff"/></g>`;
        break;
    }
    return body ? `<g class="pm-form-acc" pointer-events="none">${body}</g>` : '';
  }

  function renderPharmamonSVG(drug, opts) {
    const o = opts || {};
    const form = o.form || null;
    const isDark = o.isDark != null ? o.isDark : (document.documentElement.dataset.theme === 'dark');
    const showEmblems = o.showEmblems !== false;
    const interactive = !!o.interactive;
    const showHalo = o.showHalo !== false;
    const SA = window.POKEDRUG_SPLIT_ART;
    const artKey = (SA && SA.REUSE_ART && SA.REUSE_ART[drug.id]) || drug.id;
    const coords = ON_BODY_COORDS[drug.id] || ON_BODY_COORDS[artKey] || [];
    const accentColor = (form && form.haloColor) || drug.accent;
    const haloColor = (form && form.haloColor) || CONTRAST_HALO[drug.id] || CONTRAST_HALO[artKey] || drug.accent;
    const fillOp = form ? (interactive ? 0.24 : 0.26) : (CONTRAST_HALO[drug.id] ? (interactive ? 0.14 : 0.18) : (isDark ? 0.16 : 0.12));
    const ringOp = form ? 0.52 : (CONTRAST_HALO[drug.id] ? 0.28 : 0.24);

    const activeEmblems = (form && Array.isArray(form.emblems) && form.emblems.length) ? form.emblems : drug.emblems;
    const emblemsHtml = showEmblems && activeEmblems
      ? activeEmblems.map((e, i) => renderEmblem(e, i, interactive, coords[i] || FORM_DEFAULT_COORDS[i % FORM_DEFAULT_COORDS.length])).join('')
      : '';
    const accHtml = form && form.accessory ? renderFormAccessory(form.accessory, accentColor) : '';

    return `
      <svg class="pm-svg" viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${form ? form.name : drug.name}">
        ${showHalo ? `<circle cx="110" cy="108" r="74" fill="${haloColor}" opacity="${fillOp}"/>
        <circle cx="110" cy="108" r="66" fill="none" stroke="${haloColor}" stroke-opacity="${ringOp}" stroke-width="${form ? '1.8' : '1.1'}"${form ? ' stroke-dasharray="6 4"' : ''}/>
        ${idaGlitter(accentColor)}` : (form ? `<circle cx="110" cy="108" r="68" fill="${haloColor}" opacity="0.24"/>` : '')}
        ${pedestal(accentColor, isDark)}
        <g class="pm-char pm-float">${drugBody(drug.id)}${accHtml}${emblemsHtml}</g>
      </svg>
    `;
  }

  function renderBossSVG(boss, opts) {
    const o = opts || {};
    const isDark = o.isDark != null ? o.isDark : (document.documentElement.dataset.theme === 'dark');
    return `
      <svg class="pm-svg" viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${boss.name}">
        <circle cx="110" cy="108" r="72" fill="${boss.accent}" opacity="0.24" class="pm-boss-aura"/>
        <circle cx="110" cy="108" r="65" fill="none" stroke="${boss.accent}" stroke-opacity="0.5" stroke-width="1.5" stroke-dasharray="4 5"/>
        ${idaGlitter(boss.accent)}
        ${pedestal(boss.accent, isDark)}
        <g class="pm-char pm-float">${bossBody(boss.id)}</g>
      </svg>
    `;
  }

  // Translucent Monument Valley Architectural Portal Backdrop for Evolution Boxes (matches MV Coral-Teal Ref!)
  let _mvBgSeq = 0;
  function renderMeadowBackdropSVG(isDark) {
    const dark = isDark != null ? isDark : (document.documentElement.dataset.theme === 'dark');
    const u = 'mvb' + (++_mvBgSeq);
    const p = dark ? {
      bg1: '#0c1c2c', bg2: '#132c40', bg3: '#193b4f',
      stoneL: '#4e919e', stoneR: '#2e6375', stoneTop: '#9bd3d9', stoneDeep: '#1a4254',
      coral: '#f46d86', coralDark: '#b83f5e', coralHi: '#ff9ab0',
      gold: '#fbbf24', goldHi: '#fde68a', goldSh: '#ea580c',
      water: '#1e5068', archOp: 0.38
    } : {
      bg1: '#d9f0ee', bg2: '#e7f6f4', bg3: '#f2faf8',
      stoneL: '#6fb3be', stoneR: '#4b8e9c', stoneTop: '#c4eae8', stoneDeep: '#366f7d',
      coral: '#f2788f', coralDark: '#c9506d', coralHi: '#ffb3c2',
      gold: '#f59e0b', goldHi: '#fde68a', goldSh: '#d97706',
      water: '#8dd0d8', archOp: 0.34
    };

    return `
      <svg class="pm-meadow-svg" viewBox="0 0 1000 320" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${u}Bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${p.bg1}"/>
            <stop offset="55%" stop-color="${p.bg2}"/>
            <stop offset="100%" stop-color="${p.bg3}"/>
          </linearGradient>
          <linearGradient id="${u}Refl" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${p.water}" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="${p.bg3}" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <rect width="1000" height="320" fill="url(#${u}Bg)"/>

        <!-- Translucent Monument Valley Isometric Architectural Portal (Ref: Teal-Slate + Coral Bridges + Gold Cross-Cube) -->
        <g opacity="${p.archOp}">
          <!-- Left Tall Monument Valley Pier + Oculi + Stairs -->
          <polygon points="88,48 250,0 250,36 122,74" fill="${p.stoneTop}"/>
          <polygon points="88,48 122,74 122,294 88,274" fill="${p.stoneL}"/>
          <polygon points="122,74 166,56 166,274 122,294" fill="${p.stoneR}"/>
          <!-- Circular oculus window on upper-left arch -->
          <ellipse cx="144" cy="78" rx="14" ry="18" transform="rotate(-18 144 78)" fill="${p.stoneDeep}"/>
          <ellipse cx="148" cy="76" rx="9" ry="13" transform="rotate(-18 148 76)" fill="${p.stoneL}" opacity="0.65"/>
          <!-- Bottom-left arch & water reflection -->
          <path d="M100,286 A22,22 0 0 1 144,286 L144,320 L100,320 Z" fill="${p.stoneDeep}"/>

          <!-- Upper Isometric Bridge & Stepped Stairs -->
          <polygon points="166,56 380,18 424,38 210,78" fill="${p.stoneTop}"/>
          <polygon points="166,56 210,78 210,104 166,82" fill="${p.stoneR}"/>
          <polygon points="380,18 680,18 640,42 424,38" fill="${p.stoneTop}"/>

          <!-- Upper & Lower Coral-Rose Diagonal Bridges (Signature MV Ref!) -->
          <polygon points="166,132 456,64 484,78 194,146" fill="${p.coralHi}"/>
          <polygon points="166,132 194,146 194,166 166,152" fill="${p.coralDark}"/>
          <polygon points="194,146 484,78 484,96 194,166" fill="${p.coral}"/>

          <polygon points="210,276 544,206 574,220 240,290" fill="${p.coralHi}"/>
          <polygon points="240,290 574,220 574,240 240,310" fill="${p.coral}"/>

          <!-- Twin Slender Coral Arch Pillars flanking the Center Rotary Mechanism -->
          <g transform="translate(332,96)">
            <rect x="0" y="0" width="38" height="46" fill="${p.coralDark}"/>
            <path d="M7,46 L7,14 A5,5 0 0 1 17,14 L17,46 Z" fill="${p.bg2}"/>
            <path d="M21,46 L21,14 A5,5 0 0 1 31,14 L31,46 Z" fill="${p.bg2}"/>
            <polygon points="0,46 19,58 38,46" fill="${p.coral}"/>
          </g>
          <g transform="translate(332,190)">
            <polygon points="0,12 19,0 38,12" fill="${p.coralHi}"/>
            <rect x="0" y="12" width="38" height="46" fill="${p.coralDark}"/>
            <path d="M7,58 L7,24 A5,5 0 0 1 17,24 L17,58 Z" fill="${p.bg2}"/>
            <path d="M21,58 L21,24 A5,5 0 0 1 31,24 L31,58 Z" fill="${p.bg2}"/>
          </g>

          <!-- Floating Golden Geometric Cross-Cube Mechanism (Centerpiece!) -->
          <g transform="translate(351,168)">
            <rect x="-26" y="-5" width="52" height="10" rx="3" fill="${p.goldSh}"/>
            <rect x="-5" y="-22" width="10" height="44" rx="3" fill="${p.goldSh}"/>
            <polygon points="0,-13 13,-6 13,8 0,15 -13,8 -13,-6" fill="${p.gold}"/>
            <polygon points="0,-13 13,-6 0,1 -13,-6" fill="${p.goldHi}"/>
            <circle cx="-26" cy="0" r="6" fill="${p.gold}"/>
            <circle cx="26" cy="0" r="6" fill="${p.gold}"/>
            <circle cx="0" cy="-20" r="5" fill="${p.goldHi}"/>
            <circle cx="0" cy="20" r="5" fill="${p.gold}"/>
          </g>

          <!-- Right Monument Valley Fluted Column, Grand Staircase & Coral Pressure Pads -->
          <polygon points="620,24 892,82 856,104 584,46" fill="${p.stoneTop}"/>
          <polygon points="856,104 892,82 892,286 856,304" fill="${p.stoneR}"/>
          <polygon points="814,88 856,104 856,304 814,286" fill="${p.stoneL}"/>
          <!-- Right circular oculus -->
          <ellipse cx="770" cy="64" rx="14" ry="18" transform="rotate(18 770 64)" fill="${p.stoneDeep}"/>
          <ellipse cx="766" cy="62" rx="9" ry="13" transform="rotate(18 766 62)" fill="${p.stoneL}" opacity="0.65"/>
          <!-- Coral vertical stripe on right column -->
          <rect x="862" y="106" width="16" height="92" fill="${p.coral}" opacity="0.88"/>
          <circle cx="870" cy="144" r="3.5" fill="${p.coralHi}"/><circle cx="870" cy="160" r="3.5" fill="${p.coralHi}"/>

          <!-- Stepped Isometric Staircase (Bottom-Right) -->
          <polygon points="560,186 646,186 732,262 646,262" fill="${p.stoneTop}"/>
          <g stroke="${p.stoneR}" stroke-width="2.2">
            <line x1="572" y1="196" x2="652" y2="196"/><line x1="584" y1="206" x2="664" y2="206"/>
            <line x1="596" y1="216" x2="676" y2="216"/><line x1="608" y1="226" x2="688" y2="226"/>
            <line x1="620" y1="236" x2="700" y2="236"/><line x1="632" y1="246" x2="712" y2="246"/>
          </g>
          <!-- Glowing Coral Floor Pressure Pads -->
          <ellipse cx="598" cy="178" rx="14" ry="7" fill="${p.coral}"/><ellipse cx="598" cy="178" rx="8" ry="3.8" fill="${p.coralHi}"/>
          <ellipse cx="642" cy="126" rx="12" ry="6" fill="${p.coral}"/><ellipse cx="642" cy="126" rx="6.5" ry="3" fill="${p.coralHi}"/>

          <!-- Soft Water Reflection Band at Bottom -->
          <rect x="0" y="282" width="1000" height="38" fill="url(#${u}Refl)"/>
        </g>
      </svg>`;
  }

  // Sunlit Light-Mode Grass Meadow SVG for the Bottom-Left 4-Pokedrug Sidebar Strip!
  function renderDockGrassSVG() {
    return `
      <svg class="pm-dock-grass-svg" viewBox="0 0 300 58" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="pmDockSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#c9f0ff"/>
            <stop offset="48%" stop-color="#e5f9ef"/>
            <stop offset="100%" stop-color="#a8e88c"/>
          </linearGradient>
        </defs>
        <rect width="300" height="58" fill="url(#pmDockSky)"/>
        <!-- Soft sunlit clouds -->
        <g fill="#ffffff" opacity="0.82">
          <circle cx="48" cy="13" r="10"/><circle cx="60" cy="11" r="13"/><circle cx="72" cy="14" r="9"/>
          <circle cx="222" cy="12" r="11"/><circle cx="236" cy="10" r="14"/><circle cx="250" cy="13" r="9"/>
        </g>
        <!-- Rolling sunlit meadow hills -->
        <path d="M0,34 Q68,20 148,32 T300,26 L300,58 L0,58 Z" fill="#82dc6a"/>
        <path d="M0,42 Q96,30 198,42 T300,36 L300,58 L0,58 Z" fill="#5cc458"/>
        <path d="M0,50 Q120,44 240,51 T300,48 L300,58 L0,58 Z" fill="#46ae49"/>
        <!-- Tiny grass tufts & meadow wildflowers -->
        <g stroke="#368f3c" stroke-width="1.3" stroke-linecap="round" opacity="0.65">
          <path d="M22,56 L19,49 M25,56 L28,50 M112,56 L109,50 M116,56 L119,50 M214,56 L211,49 M280,56 L277,50"/>
        </g>
        <g>
          <circle cx="42" cy="46" r="1.9" fill="#fef08a"/><circle cx="146" cy="44" r="1.7" fill="#ffffff"/>
          <circle cx="188" cy="49" r="1.8" fill="#fbcfe8"/><circle cx="264" cy="45" r="1.9" fill="#fef08a"/>
        </g>
      </svg>`;
  }

  // Circular Microbiology Lab Graphics for Villains (Microscope Gram Stain + Agar Culture Plates!)
  function renderLabCircleSVG(item) {
    if (item.kind === 'scope') {
      let microbes = '';
      switch (item.pattern) {
        case 'gn-coccobacilli': // Short plump pink-red coccobacilli (Acinetobacter)
          microbes = `
            <g fill="#f43f5e" opacity="0.9">
              <rect x="24" y="28" width="9" height="5.5" rx="2.7" transform="rotate(24 28 30)"/>
              <rect x="36" y="34" width="9" height="5.5" rx="2.7" transform="rotate(-18 40 36)"/>
              <rect x="48" y="25" width="9" height="5.5" rx="2.7" transform="rotate(42 52 27)"/>
              <rect x="26" y="46" width="9" height="5.5" rx="2.7" transform="rotate(-30 30 48)"/>
              <rect x="44" y="48" width="9" height="5.5" rx="2.7" transform="rotate(15 48 50)"/>
              <rect x="55" y="40" width="8.5" height="5.5" rx="2.7" transform="rotate(-48 59 42)"/>
              <rect x="35" y="55" width="8.5" height="5.5" rx="2.7" transform="rotate(10 39 57)"/>
            </g>`;
          break;
        case 'gn-rods': // Slender pink-red bacilli (Pseudomonas / Enterobacterales)
          microbes = `
            <g fill="#f43f5e" opacity="0.9">
              <rect x="20" y="28" width="15" height="4" rx="2" transform="rotate(28 27 30)"/>
              <rect x="42" y="24" width="16" height="4" rx="2" transform="rotate(-22 50 26)"/>
              <rect x="32" y="40" width="16" height="4" rx="2" transform="rotate(12 40 42)"/>
              <rect x="22" y="50" width="14" height="4" rx="2" transform="rotate(-35 29 52)"/>
              <rect x="46" y="50" width="15" height="4" rx="2" transform="rotate(34 53 52)"/>
              <rect x="52" y="36" width="13" height="4" rx="2" transform="rotate(-62 58 38)"/>
            </g>`;
          break;
        case 'gp-clusters': // Deep violet-purple cocci in grape-like clusters (MRSA)
          microbes = `
            <g fill="#6d28d9">
              <circle cx="32" cy="30" r="3.4"/><circle cx="38" cy="28" r="3.4"/><circle cx="35" cy="35" r="3.4"/>
              <circle cx="29" cy="36" r="3.4"/><circle cx="41" cy="34" r="3.4"/><circle cx="36" cy="40" r="3.4"/>
              <circle cx="52" cy="42" r="3.4"/><circle cx="57" cy="45" r="3.4"/><circle cx="50" cy="48" r="3.4"/>
              <circle cx="55" cy="51" r="3.4"/><circle cx="46" cy="44" r="3.4"/><circle cx="52" cy="55" r="3.4"/>
              <circle cx="27" cy="51" r="3.2"/><circle cx="32" cy="54" r="3.2"/><circle cx="29" cy="57" r="3.2"/>
            </g>`;
          break;
        case 'gp-branching': // Deep purple thin branching filamentous rods (Actinomyces)
          microbes = `
            <g stroke="#6d28d9" stroke-width="2.4" stroke-linecap="round" fill="none">
              <path d="M22,52 L36,38 L52,26"/><path d="M36,38 L46,48"/><path d="M30,44 L24,30"/>
              <path d="M44,32 L58,36"/><path d="M38,56 L48,44 L58,52"/>
            </g>`;
          break;
        case 'india-ink': // Cryptococcus encapsulated yeast on black India Ink background
          return `
            <svg class="pm-lab-svg" viewBox="0 0 84 84" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${item.label}">
              <circle cx="42" cy="42" r="39" fill="#0f172a" stroke="#94a3b8" stroke-width="2.2"/>
              <circle cx="42" cy="42" r="33" fill="#111827"/>
              <circle cx="34" cy="36" r="11" fill="#ffffff" opacity="0.9"/><circle cx="34" cy="36" r="5" fill="#94a3b8"/>
              <circle cx="54" cy="48" r="9" fill="#ffffff" opacity="0.88"/><circle cx="54" cy="48" r="4" fill="#94a3b8"/>
              <circle cx="44" cy="24" r="6" fill="#ffffff" opacity="0.85"/><circle cx="44" cy="24" r="2.8" fill="#94a3b8"/>
              <path d="M20,24 A28,28 0 0 1 56,16" fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="3" stroke-linecap="round"/>
            </svg>`;
        case 'hyphae-45': // Aspergillus 45-degree acute-angle septate hyphae
          microbes = `
            <g stroke="#0d9488" stroke-width="2.6" stroke-linecap="round" fill="none">
              <path d="M20,58 L42,36 L58,20"/><path d="M42,36 L60,36"/>
              <path d="M32,46 L32,26"/><path d="M48,30 L56,50"/>
            </g>`;
          break;
        case 'mngc-owl': // Tzanck multinucleated giant cell (HSV) & Owl's eye inclusion (CMV)
          microbes = `
            <g>
              <circle cx="42" cy="42" r="18" fill="#e9d5ff" stroke="#7c3aed" stroke-width="1.6"/>
              <circle cx="36" cy="38" r="5" fill="#7c3aed"/><circle cx="48" cy="38" r="5" fill="#7c3aed"/>
              <circle cx="42" cy="48" r="5" fill="#7c3aed"/>
              <circle cx="36" cy="38" r="2" fill="#f43f5e"/><circle cx="48" cy="38" r="2" fill="#f43f5e"/>
            </g>`;
          break;
        case 'malaria-ring': // P. falciparum ring form in RBC + banana gametocyte
          microbes = `
            <g>
              <circle cx="33" cy="36" r="11" fill="#fecdd3" stroke="#fb7185" stroke-width="1.2"/>
              <circle cx="33" cy="36" r="4.5" fill="none" stroke="#4f46e5" stroke-width="1.5"/>
              <circle cx="36" cy="32.5" r="1.6" fill="#e11d48"/>
              <circle cx="54" cy="48" r="10" fill="#fecdd3" stroke="#fb7185" stroke-width="1.2"/>
              <path d="M48,50 Q54,42 60,50 Q54,48 48,50 Z" fill="#4f46e5"/>
            </g>`;
          break;
      }
      return `
        <svg class="pm-lab-svg" viewBox="0 0 84 84" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${item.label}">
          <!-- Microscope eyepiece ring -->
          <circle cx="42" cy="42" r="39" fill="#0f172a" stroke="#94a3b8" stroke-width="2.2"/>
          <circle cx="42" cy="42" r="33" fill="#f8fafc"/>
          <!-- Subtle microscope crosshair & scale ticks -->
          <line x1="12" y1="42" x2="72" y2="42" stroke="#cbd5e1" stroke-width="0.7" stroke-dasharray="2 3"/>
          <line x1="42" y1="12" x2="42" y2="72" stroke="#cbd5e1" stroke-width="0.7" stroke-dasharray="2 3"/>
          ${microbes}
          <!-- Glass lens sheen -->
          <path d="M20,24 A28,28 0 0 1 56,16" fill="none" stroke="#ffffff" stroke-opacity="0.7" stroke-width="3" stroke-linecap="round"/>
        </svg>`;
    }

    // Agar Culture Plates (Petri Dish circles)
    let agarFill = '#e2a3b8', colonies = '';
    switch (item.agar) {
      case 'mac-nlf': // MacConkey pink-mauve agar with colorless/pale NLF colonies
        agarFill = '#d88ca4';
        colonies = `
          <g fill="#fdf2f8" fill-opacity="0.78" stroke="#ffffff" stroke-opacity="0.55" stroke-width="0.8">
            <circle cx="30" cy="30" r="3.4"/><circle cx="40" cy="27" r="3.8"/><circle cx="51" cy="32" r="3.2"/>
            <circle cx="34" cy="41" r="4"/><circle cx="46" cy="44" r="3.6"/><circle cx="56" cy="46" r="3"/>
            <circle cx="28" cy="52" r="3.5"/><circle cx="42" cy="56" r="3.4"/>
          </g>`;
        break;
      case 'mac-lf': // MacConkey agar with hot-pink mucoid LF colonies (E. coli / Klebsiella)
        agarFill = '#d88ca4';
        colonies = `
          <g fill="#db2777" stroke="#fbcfe8" stroke-opacity="0.6" stroke-width="0.8">
            <circle cx="30" cy="30" r="4.2"/><circle cx="41" cy="28" r="4.6"/><circle cx="53" cy="33" r="4"/>
            <circle cx="34" cy="43" r="4.8"/><circle cx="47" cy="44" r="4.4"/><circle cx="56" cy="49" r="3.6"/>
            <circle cx="29" cy="54" r="4"/><circle cx="43" cy="57" r="4.2"/>
          </g>`;
        break;
      case 'pseudo-green': // Pyocyanin blue-green metallic sheen agar (Pseudomonas)
        agarFill = '#34d399';
        colonies = `
          <circle cx="42" cy="42" r="28" fill="#0d9488" opacity="0.45"/>
          <g fill="#99f6e4" stroke="#065f46" stroke-opacity="0.45" stroke-width="0.8">
            <circle cx="29" cy="32" r="4"/><circle cx="42" cy="29" r="4.4"/><circle cx="54" cy="35" r="3.8"/>
            <circle cx="35" cy="44" r="4.6"/><circle cx="49" cy="46" r="4.2"/><circle cx="33" cy="56" r="3.8"/>
          </g>`;
        break;
      case 'blood-beta-gold': // Red Blood Agar with clear β-hemolytic halos around golden colonies (MRSA)
        agarFill = '#b91c1c';
        colonies = `
          <g fill="#fde68a" opacity="0.45">
            <circle cx="30" cy="31" r="7.5"/><circle cx="46" cy="29" r="7.5"/><circle cx="55" cy="44" r="7"/>
            <circle cx="34" cy="47" r="8"/><circle cx="46" cy="56" r="7"/>
          </g>
          <g fill="#facc15">
            <circle cx="30" cy="31" r="3.6"/><circle cx="46" cy="29" r="3.8"/><circle cx="55" cy="44" r="3.4"/>
            <circle cx="34" cy="47" r="4"/><circle cx="46" cy="56" r="3.5"/>
          </g>`;
        break;
      case 'msa-yellow': // Mannitol Salt Agar turning bright yellow (S. aureus)
        agarFill = '#f43f5e';
        colonies = `
          <circle cx="42" cy="42" r="24" fill="#fde047" opacity="0.85"/>
          <g fill="#eab308">
            <circle cx="34" cy="34" r="3.6"/><circle cx="47" cy="33" r="3.8"/>
            <circle cx="38" cy="46" r="4"/><circle cx="50" cy="48" r="3.5"/>
          </g>`;
        break;
      case 'emb-sheen': // Dark purple EMB Agar with iridescent green metallic sheen (E. coli)
        agarFill = '#4c1d95';
        colonies = `
          <g fill="#10b981" stroke="#a7f3d0" stroke-width="0.9">
            <circle cx="30" cy="31" r="4"/><circle cx="42" cy="28" r="4.4"/><circle cx="54" cy="34" r="3.8"/>
            <circle cx="35" cy="43" r="4.6"/><circle cx="48" cy="46" r="4.2"/><circle cx="34" cy="55" r="4"/>
          </g>`;
        break;
      case 'blood-sulfur': // Red Blood Agar with yellow sulfur granules / molar-tooth colonies (Actinomyces)
        agarFill = '#991b1b';
        colonies = `
          <g fill="#fef08a" stroke="#ca8a04" stroke-width="0.9">
            <polygon points="31,28 35,30 34,35 29,34"/><polygon points="48,29 53,31 51,36 46,34"/>
            <polygon points="36,44 41,45 40,51 34,49"/><polygon points="52,48 56,50 55,55 50,54"/>
          </g>`;
        break;
      case 'sda-cream': // Sabouraud Dextrose Agar with creamy mucoid Cryptococcus colonies
        agarFill = '#fde68a';
        colonies = `
          <g fill="#fffbeb" stroke="#d97706" stroke-width="0.8">
            <circle cx="32" cy="34" r="6"/><circle cx="48" cy="32" r="5.5"/>
            <circle cx="40" cy="48" r="6.5"/><circle cx="54" cy="48" r="5"/>
          </g>`;
        break;
      case 'sda-mold': // Sabouraud Dextrose Agar with blue-green velvety Aspergillus mold
        agarFill = '#fde68a';
        colonies = `
          <g>
            <circle cx="42" cy="42" r="20" fill="#ffffff"/>
            <circle cx="42" cy="42" r="15" fill="#0d9488"/>
            <circle cx="42" cy="42" r="8" fill="#115e59"/>
          </g>`;
        break;
      case 'stool-larva': // Stool wet mount showing Strongyloides rhabditiform larva
        agarFill = '#78350f';
        colonies = `<path d="M24,48 Q36,30 48,44 T64,34" fill="none" stroke="#fde68a" stroke-width="3.2" stroke-linecap="round"/>`;
        break;
    }

    return `
      <svg class="pm-lab-svg" viewBox="0 0 84 84" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${item.label}">
        <!-- Translucent Petri dish rim -->
        <circle cx="42" cy="42" r="39" fill="none" stroke="#cbd5e1" stroke-opacity="0.65" stroke-width="2.4"/>
        <circle cx="42" cy="42" r="35" fill="${agarFill}"/>
        <!-- Subtle streak lines on agar -->
        <path d="M22,28 Q42,20 62,30 M20,42 Q42,36 64,44 M24,56 Q42,50 60,56" fill="none" stroke="#ffffff" stroke-opacity="0.16" stroke-width="1.2"/>
        ${colonies}
        <!-- Plastic dish reflection -->
        <path d="M18,26 A30,30 0 0 1 58,16" fill="none" stroke="#ffffff" stroke-opacity="0.45" stroke-width="2.6" stroke-linecap="round"/>
      </svg>`;
  }

  window.PHARMAMON_ART = {
    renderPharmamonSVG,
    renderBossSVG,
    renderEmblem,
    lineIconSVG,
    renderMeadowBackdropSVG,
    renderDockGrassSVG,
    renderLabCircleSVG
  };
})();
