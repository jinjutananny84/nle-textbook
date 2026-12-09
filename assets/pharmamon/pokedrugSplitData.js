/* Pokedrug Split Dataset Builder — 1 Drug = 1 Unique National Pokédex Pokémon + 1 Card (Owner Draft: pokedrug-split) */
(function () {
  const SINGLE_DEX = {
  "erta": {
    "dex": 143,
    "pkmRef": "Snorlax",
    "pkmJa": "カビゴン"
  },
  "vanco": {
    "dex": 68,
    "pkmRef": "Machamp",
    "pkmJa": "カイリキー"
  },
  "clinda": {
    "dex": 94,
    "pkmRef": "Gengar",
    "pkmJa": "ゲンガー"
  },
  "linezolid": {
    "dex": 54,
    "pkmRef": "Psyduck",
    "pkmJa": "コダック"
  },
  "metro": {
    "dex": 1,
    "pkmRef": "Bulbasaur",
    "pkmJa": "フシギダネ"
  },
  "tmpsmx": {
    "dex": 25,
    "pkmRef": "Pikachu & Raichu",
    "pkmJa": "ピカチュウ"
  },
  "tb-inh": {
    "dex": 7,
    "pkmRef": "Squirtle Squad #1",
    "pkmJa": "ゼニガメ"
  },
  "tb-rif": {
    "dex": 7,
    "pkmRef": "Squirtle Squad #2",
    "pkmJa": "ゼニガメ"
  },
  "tb-pza": {
    "dex": 7,
    "pkmRef": "Squirtle Squad #3",
    "pkmJa": "ゼニガメ"
  },
  "tb-emb": {
    "dex": 7,
    "pkmRef": "Squirtle Squad #4",
    "pkmJa": "ゼニガメ"
  },
  "teico": {
    "dex": 107,
    "pkmRef": "Hitmonchan",
    "pkmJa": "エビワラー"
  },
  "fosfo": {
    "dex": 28,
    "pkmRef": "Sandslash",
    "pkmJa": "サンドパン"
  },
  "chloram": {
    "dex": 93,
    "pkmRef": "Haunter",
    "pkmJa": "ゴースト"
  },
  "tige": {
    "dex": 471,
    "pkmRef": "Glaceon",
    "pkmJa": "グレイシア"
  },
  "ctol-tazo": {
    "dex": 254,
    "pkmRef": "Sceptile",
    "pkmJa": "ジュカイン"
  },
  "caz-avi": {
    "dex": 65,
    "pkmRef": "Alakazam",
    "pkmJa": "フーディン"
  },
  "sul-durlo": {
    "dex": 375,
    "pkmRef": "Metang",
    "pkmJa": "メタング"
  },
  "beda": {
    "dex": 181,
    "pkmRef": "Ampharos",
    "pkmJa": "デンリュウ"
  },
  "clofa": {
    "dex": 197,
    "pkmRef": "Umbreon",
    "pkmJa": "ブラッキー"
  },
  "dapsone": {
    "dex": 81,
    "pkmRef": "Magnemite",
    "pkmJa": "コイル"
  },
  "ampho-b": {
    "dex": 131,
    "pkmRef": "Lapras",
    "pkmJa": "ラプラス"
  },
  "flucyto": {
    "dex": 132,
    "pkmRef": "Ditto",
    "pkmJa": "メタモン"
  },
  "cns-pcm": {
    "dex": 113,
    "pkmRef": "Chansey",
    "pkmJa": "ラッキー"
  },
  "cns-phenytoin": {
    "dex": 101,
    "pkmRef": "Electrode",
    "pkmJa": "マルマイン"
  },
  "cns-cbz": {
    "dex": 59,
    "pkmRef": "Arcanine",
    "pkmJa": "ウインディ"
  },
  "cns-valproate": {
    "dex": 491,
    "pkmRef": "Darkrai",
    "pkmJa": "ダークライ"
  },
  "cns-lev": {
    "dex": 417,
    "pkmRef": "Pachirisu",
    "pkmJa": "パチリス"
  },
  "cns-lamo": {
    "dex": 35,
    "pkmRef": "Clefairy",
    "pkmJa": "ピッピ"
  },
  "cns-lithium": {
    "dex": 462,
    "pkmRef": "Magnezone",
    "pkmJa": "ジバコイル"
  },
  "gi-misoprostol": {
    "dex": 653,
    "pkmRef": "Fennekin",
    "pkmJa": "フォッコ"
  },
  "msk-colchicine": {
    "dex": 104,
    "pkmRef": "Cubone",
    "pkmJa": "カラカラ"
  },
  "msk-mtx": {
    "dex": 34,
    "pkmRef": "Nidoking",
    "pkmJa": "ニドキング"
  },
  "msk-hcq": {
    "dex": 55,
    "pkmRef": "Golduck",
    "pkmJa": "ゴルダック"
  },
  "repro-cocs": {
    "dex": 350,
    "pkmRef": "Milotic",
    "pkmJa": "ミロカロス"
  },
  "repro-mgso4": {
    "dex": 95,
    "pkmRef": "Onix",
    "pkmJa": "イワーク"
  },
  "endo-t4": {
    "dex": 38,
    "pkmRef": "Ninetales",
    "pkmJa": "キュウコン"
  },
  "resp-montelukast": {
    "dex": 97,
    "pkmRef": "Hypno",
    "pkmJa": "スリーパー"
  },
  "resp-epinephrine": {
    "dex": 145,
    "pkmRef": "Zapdos",
    "pkmJa": "サンダー"
  },
  "er-nac": {
    "dex": 594,
    "pkmRef": "Alomomola",
    "pkmJa": "ママンボウ"
  },
  "cns-phenobarb": {
    "dex": 198,
    "pkmRef": "Murkrow",
    "pkmJa": "ヤミカラス"
  }
};
  const SPLIT_SPECS = {
  "pen-g": {
    "parent": "pen-gv",
    "dex": 133,
    "pkmRef": "Eevee",
    "pkmJa": "イーブイ",
    "evoLabel": "Natural IV/IM",
    "accent": "#e2a97e",
    "secondary": "#f7e2c4"
  },
  "pen-v": {
    "parent": "pen-gv",
    "dex": 135,
    "pkmRef": "Jolteon",
    "pkmJa": "サンダース",
    "evoLabel": "Natural PO",
    "accent": "#facc15",
    "secondary": "#fef9c3"
  },
  "cloxacillin": {
    "parent": "cloxa",
    "dex": 136,
    "pkmRef": "Flareon",
    "pkmJa": "ブースター",
    "evoLabel": "Anti-Staph IV",
    "accent": "#f97316",
    "secondary": "#fde68a"
  },
  "dicloxacillin": {
    "parent": "cloxa",
    "dex": 228,
    "pkmRef": "Houndour",
    "pkmJa": "デルビル",
    "evoLabel": "Anti-Staph PO",
    "accent": "#ea580c",
    "secondary": "#fed7aa"
  },
  "amoxicillin": {
    "parent": "amoxi",
    "dex": 134,
    "pkmRef": "Vaporeon",
    "pkmJa": "シャワーズ",
    "evoLabel": "Aminopen PO",
    "accent": "#38bdf8",
    "secondary": "#bae6fd"
  },
  "ampicillin": {
    "parent": "amoxi",
    "dex": 700,
    "pkmRef": "Sylveon",
    "pkmJa": "ニンフィア",
    "evoLabel": "Aminopen IV",
    "accent": "#f472b6",
    "secondary": "#fce7f3"
  },
  "cefazolin": {
    "parent": "ceph1",
    "dex": 4,
    "pkmRef": "Charmander",
    "pkmJa": "ヒトカゲ",
    "evoLabel": "Gen 1 IV",
    "accent": "#fb923c",
    "secondary": "#fef08a"
  },
  "cephalexin": {
    "parent": "ceph1",
    "dex": 155,
    "pkmRef": "Cyndaquil",
    "pkmJa": "ヒノアラシ",
    "evoLabel": "Gen 1 PO",
    "accent": "#f59e0b",
    "secondary": "#fef3c7"
  },
  "cefuroxime": {
    "parent": "ceph2",
    "dex": 5,
    "pkmRef": "Charmeleon",
    "pkmJa": "リザード",
    "evoLabel": "Gen 2 Resp",
    "accent": "#ef4444",
    "secondary": "#fed7aa"
  },
  "cefoxitin": {
    "parent": "ceph2",
    "dex": 156,
    "pkmRef": "Quilava",
    "pkmJa": "マグマラシ",
    "evoLabel": "Gen 2 Anaerobe",
    "accent": "#dc2626",
    "secondary": "#fde68a"
  },
  "ceftriaxone": {
    "parent": "ceph3",
    "dex": 6,
    "pkmRef": "Charizard",
    "pkmJa": "リザードン",
    "evoLabel": "Gen 3 Broad",
    "accent": "#f97316",
    "secondary": "#2dd4bf"
  },
  "cefotaxime": {
    "parent": "ceph3",
    "dex": 157,
    "pkmRef": "Typhlosion",
    "pkmJa": "バクフーン",
    "evoLabel": "Gen 3 Neonate",
    "accent": "#ea580c",
    "secondary": "#fef08a"
  },
  "ceftazidime": {
    "parent": "ceph3",
    "dex": 330,
    "pkmRef": "Flygon",
    "pkmJa": "フライゴン",
    "evoLabel": "Gen 3 Anti-PA",
    "accent": "#22c55e",
    "secondary": "#bbf7d0"
  },
  "cefepime": {
    "parent": "ceph45",
    "dex": 373,
    "pkmRef": "Salamence",
    "pkmJa": "ボーマンダ",
    "evoLabel": "Gen 4 Anti-PA",
    "accent": "#3b82f6",
    "secondary": "#f43f5e"
  },
  "ceftaroline": {
    "parent": "ceph45",
    "dex": 887,
    "pkmRef": "Dragapult",
    "pkmJa": "ドラパルト",
    "evoLabel": "Gen 5 Anti-MRSA",
    "accent": "#14b8a6",
    "secondary": "#f43f5e"
  },
  "meropenem": {
    "parent": "mero-imi",
    "dex": 448,
    "pkmRef": "Lucario",
    "pkmJa": "ルカリオ",
    "evoLabel": "Broadest IV",
    "accent": "#2563eb",
    "secondary": "#fef08a"
  },
  "imipenem": {
    "parent": "mero-imi",
    "dex": 447,
    "pkmRef": "Riolu",
    "pkmJa": "リオル",
    "evoLabel": "+ Cilastatin",
    "accent": "#3b82f6",
    "secondary": "#93c5fd"
  },
  "amikacin": {
    "parent": "ag",
    "dex": 125,
    "pkmRef": "Electabuzz",
    "pkmJa": "エレブー",
    "evoLabel": "Low Resistance",
    "accent": "#facc15",
    "secondary": "#1e293b"
  },
  "gentamicin": {
    "parent": "ag",
    "dex": 466,
    "pkmRef": "Electivire",
    "pkmJa": "エレキブル",
    "evoLabel": "Gram+ Synergy",
    "accent": "#eab308",
    "secondary": "#334155"
  },
  "doxycycline": {
    "parent": "tetra",
    "dex": 37,
    "pkmRef": "Vulpix",
    "pkmJa": "ロコン",
    "evoLabel": "30S Broad",
    "accent": "#f97316",
    "secondary": "#fdba74"
  },
  "azithromycin": {
    "parent": "macro",
    "dex": 39,
    "pkmRef": "Jigglypuff",
    "pkmJa": "プリン",
    "evoLabel": "OD · No CYP",
    "accent": "#f472b6",
    "secondary": "#fbcfe8"
  },
  "clarithromycin": {
    "parent": "macro",
    "dex": 174,
    "pkmRef": "Igglybuff",
    "pkmJa": "ププリン",
    "evoLabel": "H. pylori · CYP",
    "accent": "#ec4899",
    "secondary": "#fce7f3"
  },
  "ciprofloxacin": {
    "parent": "fq",
    "dex": 658,
    "pkmRef": "Greninja",
    "pkmJa": "ゲッコウガ",
    "evoLabel": "Anti-PA / UTI",
    "accent": "#1d4ed8",
    "secondary": "#f472b6"
  },
  "levofloxacin": {
    "parent": "fq",
    "dex": 657,
    "pkmRef": "Frogadier",
    "pkmJa": "ゲコガシラ",
    "evoLabel": "Resp FQ",
    "accent": "#2563eb",
    "secondary": "#e0f2fe"
  },
  "moxifloxacin": {
    "parent": "fq",
    "dex": 656,
    "pkmRef": "Froakie",
    "pkmJa": "ケロマツ",
    "evoLabel": "Anaerobe/No UTI",
    "accent": "#38bdf8",
    "secondary": "#f8fafc"
  },
  "colistin-e": {
    "parent": "colistin",
    "dex": 150,
    "pkmRef": "Mewtwo",
    "pkmJa": "ミュウツー",
    "evoLabel": "Last Resort IV",
    "accent": "#a855f7",
    "secondary": "#e9d5ff"
  },
  "polymyxin-b": {
    "parent": "colistin",
    "dex": 151,
    "pkmRef": "Mew",
    "pkmJa": "ミュウ",
    "evoLabel": "No Renal Adj",
    "accent": "#f9a8d4",
    "secondary": "#fce7f3"
  },
  "fluconazole": {
    "parent": "azole",
    "dex": 196,
    "pkmRef": "Espeon",
    "pkmJa": "エーフィ",
    "evoLabel": "Candida/Crypto",
    "accent": "#c084fc",
    "secondary": "#f3e8ff"
  },
  "itraconazole": {
    "parent": "azole",
    "dex": 678,
    "pkmRef": "Meowstic",
    "pkmJa": "ニャオニクス",
    "evoLabel": "Dimorphic Fungi",
    "accent": "#3b82f6",
    "secondary": "#e0f2fe"
  },
  "voriconazole": {
    "parent": "azole",
    "dex": 655,
    "pkmRef": "Delphox",
    "pkmJa": "マフォクシー",
    "evoLabel": "Aspergillus DOC",
    "accent": "#a855f7",
    "secondary": "#fb923c"
  },
  "posaconazole": {
    "parent": "azole",
    "dex": 719,
    "pkmRef": "Diancie",
    "pkmJa": "ディアンシー",
    "evoLabel": "Mucor / Proph",
    "accent": "#f472b6",
    "secondary": "#e2e8f0"
  },
  "caspofungin": {
    "parent": "echino",
    "dex": 242,
    "pkmRef": "Blissey",
    "pkmJa": "ハピナス",
    "evoLabel": "Candidemia IV",
    "accent": "#f9a8d4",
    "secondary": "#ffffff"
  },
  "micafungin": {
    "parent": "echino",
    "dex": 531,
    "pkmRef": "Audino",
    "pkmJa": "タブンネ",
    "evoLabel": "No Hepatic Adj",
    "accent": "#fbcfe8",
    "secondary": "#fef9c3"
  },
  "acyclovir": {
    "parent": "acyl",
    "dex": 8,
    "pkmRef": "Wartortle",
    "pkmJa": "カメール",
    "evoLabel": "HSV/VZV IV/PO",
    "accent": "#3b82f6",
    "secondary": "#e0f2fe"
  },
  "valacyclovir": {
    "parent": "acyl",
    "dex": 502,
    "pkmRef": "Dewott",
    "pkmJa": "フタチマル",
    "evoLabel": "Prodrug High PO",
    "accent": "#0ea5e9",
    "secondary": "#bae6fd"
  },
  "ganciclovir": {
    "parent": "ganci",
    "dex": 355,
    "pkmRef": "Duskull",
    "pkmJa": "ヨマワル",
    "evoLabel": "CMV IV",
    "accent": "#6366f1",
    "secondary": "#e2e8f0"
  },
  "valganciclovir": {
    "parent": "ganci",
    "dex": 356,
    "pkmRef": "Dusclops",
    "pkmJa": "サマヨール",
    "evoLabel": "CMV Prodrug PO",
    "accent": "#4f46e5",
    "secondary": "#cbd5e1"
  },
  "foscarnet-drug": {
    "parent": "foscarnet",
    "dex": 137,
    "pkmRef": "Porygon",
    "pkmJa": "ポリゴン",
    "evoLabel": "TK-Indep IV",
    "accent": "#f43f5e",
    "secondary": "#38bdf8"
  },
  "cidofovir": {
    "parent": "foscarnet",
    "dex": 233,
    "pkmRef": "Porygon2",
    "pkmJa": "ポリゴン2",
    "evoLabel": "Long t½ IV",
    "accent": "#ec4899",
    "secondary": "#2dd4bf"
  },
  "tdf-taf": {
    "parent": "hiv-art",
    "dex": 378,
    "pkmRef": "Regice",
    "pkmJa": "レジアイス",
    "evoLabel": "NRTI Backbone",
    "accent": "#38bdf8",
    "secondary": "#e0f2fe"
  },
  "abacavir": {
    "parent": "hiv-art",
    "dex": 377,
    "pkmRef": "Regirock",
    "pkmJa": "レジロック",
    "evoLabel": "HLA-B*5701",
    "accent": "#d97706",
    "secondary": "#fde68a"
  },
  "efavirenz": {
    "parent": "hiv-art",
    "dex": 379,
    "pkmRef": "Registeel",
    "pkmJa": "レジスチル",
    "evoLabel": "NNRTI · CNS",
    "accent": "#64748b",
    "secondary": "#cbd5e1"
  },
  "dolutegravir": {
    "parent": "hiv-art",
    "dex": 894,
    "pkmRef": "Regieleki",
    "pkmJa": "レジエレキ",
    "evoLabel": "INSTI 1st-Line",
    "accent": "#facc15",
    "secondary": "#38bdf8"
  },
  "oseltamivir": {
    "parent": "flu",
    "dex": 17,
    "pkmRef": "Pidgeotto",
    "pkmJa": "ピジョン",
    "evoLabel": "NA Inhibitor",
    "accent": "#d97706",
    "secondary": "#fca5a5"
  },
  "baloxavir": {
    "parent": "flu",
    "dex": 18,
    "pkmRef": "Pidgeot",
    "pkmJa": "ピジョット",
    "evoLabel": "Single-Dose PO",
    "accent": "#b45309",
    "secondary": "#fef08a"
  },
  "paxlovid": {
    "parent": "covid",
    "dex": 479,
    "pkmRef": "Rotom",
    "pkmJa": "ロトム",
    "evoLabel": "3CLpro + CYP↓",
    "accent": "#fb923c",
    "secondary": "#38bdf8"
  },
  "remdesivir": {
    "parent": "covid",
    "dex": 474,
    "pkmRef": "Porygon-Z",
    "pkmJa": "ポリゴンZ",
    "evoLabel": "RdRp IV",
    "accent": "#ec4899",
    "secondary": "#38bdf8"
  },
  "artesunate": {
    "parent": "artemisinin",
    "dex": 338,
    "pkmRef": "Solrock",
    "pkmJa": "ソルロック",
    "evoLabel": "Severe Malaria",
    "accent": "#f97316",
    "secondary": "#fde047"
  },
  "primaquine": {
    "parent": "artemisinin",
    "dex": 337,
    "pkmRef": "Lunatone",
    "pkmJa": "ルナトーン",
    "evoLabel": "Hypnozoite/G6PD",
    "accent": "#eab308",
    "secondary": "#fef3c7"
  },
  "albendazole": {
    "parent": "helminth",
    "dex": 10,
    "pkmRef": "Caterpie",
    "pkmJa": "キャタピー",
    "evoLabel": "Nematodes/Cyst",
    "accent": "#22c55e",
    "secondary": "#fde047"
  },
  "ivermectin": {
    "parent": "helminth",
    "dex": 11,
    "pkmRef": "Metapod",
    "pkmJa": "トランセル",
    "evoLabel": "Strongyloides",
    "accent": "#16a34a",
    "secondary": "#86efac"
  },
  "praziquantel": {
    "parent": "helminth",
    "dex": 267,
    "pkmRef": "Beautifly",
    "pkmJa": "アゲハント",
    "evoLabel": "Flukes/Tapeworm",
    "accent": "#eab308",
    "secondary": "#38bdf8"
  },
  "pyrimethamine": {
    "parent": "pcp-toxo",
    "dex": 64,
    "pkmRef": "Kadabra",
    "pkmJa": "ユンゲラー",
    "evoLabel": "Toxo + Folate",
    "accent": "#eab308",
    "secondary": "#92400e"
  },
  "pentamidine": {
    "parent": "pcp-toxo",
    "dex": 63,
    "pkmRef": "Abra",
    "pkmJa": "ケーシィ",
    "evoLabel": "PCP Alt · Glu",
    "accent": "#facc15",
    "secondary": "#78350f"
  },
  "salbutamol": {
    "parent": "resp-beta2",
    "dex": 149,
    "pkmRef": "Dragonite",
    "pkmJa": "カイリュー",
    "evoLabel": "SABA Reliever",
    "accent": "#fb923c",
    "secondary": "#2dd4bf"
  },
  "terbutaline": {
    "parent": "resp-beta2",
    "dex": 147,
    "pkmRef": "Dratini",
    "pkmJa": "ミニリュウ",
    "evoLabel": "SABA SC/PO",
    "accent": "#60a5fa",
    "secondary": "#e0f2fe"
  },
  "formoterol": {
    "parent": "resp-beta2",
    "dex": 148,
    "pkmRef": "Dragonair",
    "pkmJa": "ハクリュー",
    "evoLabel": "Fast LABA/MART",
    "accent": "#38bdf8",
    "secondary": "#bae6fd"
  },
  "salmeterol": {
    "parent": "resp-beta2",
    "dex": 334,
    "pkmRef": "Altaria",
    "pkmJa": "チルタリス",
    "evoLabel": "Slow LABA",
    "accent": "#7dd3fc",
    "secondary": "#ffffff"
  },
  "ipratropium": {
    "parent": "resp-antimuscarinic",
    "dex": 109,
    "pkmRef": "Koffing",
    "pkmJa": "ドガース",
    "evoLabel": "SAMA Acute",
    "accent": "#a855f7",
    "secondary": "#fef08a"
  },
  "tiotropium": {
    "parent": "resp-antimuscarinic",
    "dex": 110,
    "pkmRef": "Weezing",
    "pkmJa": "マタドガス",
    "evoLabel": "LAMA COPD",
    "accent": "#7c3aed",
    "secondary": "#fde047"
  },
  "budesonide": {
    "parent": "resp-ics",
    "dex": 12,
    "pkmRef": "Butterfree",
    "pkmJa": "バタフリー",
    "evoLabel": "MART ICS",
    "accent": "#a78bfa",
    "secondary": "#f8fafc"
  },
  "fluticasone": {
    "parent": "resp-ics",
    "dex": 666,
    "pkmRef": "Vivillon",
    "pkmJa": "ビビヨン",
    "evoLabel": "Potent ICS",
    "accent": "#ec4899",
    "secondary": "#fbcfe8"
  },
  "beclomethasone": {
    "parent": "resp-ics",
    "dex": 269,
    "pkmRef": "Dustox",
    "pkmJa": "ドクケイル",
    "evoLabel": "Classic ICS",
    "accent": "#84cc16",
    "secondary": "#fde047"
  },
  "theophylline": {
    "parent": "resp-theophylline",
    "dex": 310,
    "pkmRef": "Manectric",
    "pkmJa": "ライボルト",
    "evoLabel": "Narrow TI PO",
    "accent": "#38bdf8",
    "secondary": "#fde047"
  },
  "aminophylline": {
    "parent": "resp-theophylline",
    "dex": 309,
    "pkmRef": "Electrike",
    "pkmJa": "ラクライ",
    "evoLabel": "IV Rescue",
    "accent": "#22c55e",
    "secondary": "#fde047"
  },
  "ah-gen1": {
    "parent": "resp-antihistamine",
    "dex": 79,
    "pkmRef": "Slowpoke",
    "pkmJa": "ヤドン",
    "evoLabel": "Gen 1 Sedating",
    "accent": "#f9a8d4",
    "secondary": "#fef3c7"
  },
  "ah-gen2": {
    "parent": "resp-antihistamine",
    "dex": 282,
    "pkmRef": "Gardevoir",
    "pkmJa": "サーナイト",
    "evoLabel": "Gen 2 Non-Sed",
    "accent": "#22c55e",
    "secondary": "#f8fafc"
  },
  "oxymetazoline": {
    "parent": "resp-decongestant",
    "dex": 333,
    "pkmRef": "Swablu",
    "pkmJa": "チルット",
    "evoLabel": "Topical Spray",
    "accent": "#7dd3fc",
    "secondary": "#f8fafc"
  },
  "pseudoephedrine": {
    "parent": "resp-decongestant",
    "dex": 278,
    "pkmRef": "Wingull",
    "pkmJa": "キャモメ",
    "evoLabel": "Oral Sympatho",
    "accent": "#38bdf8",
    "secondary": "#ffffff"
  },
  "dxm": {
    "parent": "resp-decongestant",
    "dex": 276,
    "pkmRef": "Taillow",
    "pkmJa": "スバメ",
    "evoLabel": "Antitussive",
    "accent": "#1d4ed8",
    "secondary": "#ef4444"
  },
  "bromhexine": {
    "parent": "resp-decongestant",
    "dex": 396,
    "pkmRef": "Starly",
    "pkmJa": "ムックル",
    "evoLabel": "Mucolytic",
    "accent": "#64748b",
    "secondary": "#f8fafc"
  },
  "morphine": {
    "parent": "cns-opioids",
    "dex": 289,
    "pkmRef": "Slaking",
    "pkmJa": "ケッキング",
    "evoLabel": "Classic Strong",
    "accent": "#818cf8",
    "secondary": "#fef3c7"
  },
  "fentanyl": {
    "parent": "cns-opioids",
    "dex": 288,
    "pkmRef": "Vigoroth",
    "pkmJa": "ヤルキモノ",
    "evoLabel": "100x Potent",
    "accent": "#f8fafc",
    "secondary": "#ef4444"
  },
  "tramadol": {
    "parent": "cns-opioids",
    "dex": 287,
    "pkmRef": "Slakoth",
    "pkmJa": "ナマケロ",
    "evoLabel": "Weak + SNRI",
    "accent": "#d97706",
    "secondary": "#fde68a"
  },
  "fluoxetine": {
    "parent": "cns-ssri",
    "dex": 468,
    "pkmRef": "Togekiss",
    "pkmJa": "トゲキッス",
    "evoLabel": "Long t½ · CYP↓",
    "accent": "#f8fafc",
    "secondary": "#38bdf8"
  },
  "sertraline": {
    "parent": "cns-ssri",
    "dex": 176,
    "pkmRef": "Togetic",
    "pkmJa": "トゲチック",
    "evoLabel": "Safe Post-MI",
    "accent": "#f8fafc",
    "secondary": "#f43f5e"
  },
  "escitalopram": {
    "parent": "cns-ssri",
    "dex": 743,
    "pkmRef": "Ribombee",
    "pkmJa": "アブリボン",
    "evoLabel": "Cleanest SSRI",
    "accent": "#fde047",
    "secondary": "#92400e"
  },
  "venlafaxine": {
    "parent": "cns-ssri",
    "dex": 671,
    "pkmRef": "Florges",
    "pkmJa": "フラージェス",
    "evoLabel": "SNRI · HTN",
    "accent": "#ec4899",
    "secondary": "#22c55e"
  },
  "duloxetine": {
    "parent": "cns-ssri",
    "dex": 730,
    "pkmRef": "Primarina",
    "pkmJa": "アシレーヌ",
    "evoLabel": "SNRI + Pain",
    "accent": "#38bdf8",
    "secondary": "#f472b6"
  },
  "diazepam": {
    "parent": "cns-bzd",
    "dex": 40,
    "pkmRef": "Wigglytuff",
    "pkmJa": "プクリン",
    "evoLabel": "Long-Acting",
    "accent": "#f9a8d4",
    "secondary": "#ffffff"
  },
  "lorazepam": {
    "parent": "cns-bzd",
    "dex": 446,
    "pkmRef": "Munchlax",
    "pkmJa": "ゴンベ",
    "evoLabel": "LOT · Safe Liver",
    "accent": "#0284c7",
    "secondary": "#fef3c7"
  },
  "midazolam": {
    "parent": "cns-bzd",
    "dex": 518,
    "pkmRef": "Musharna",
    "pkmJa": "ムシャーナ",
    "evoLabel": "Ultra-Fast IV",
    "accent": "#f472b6",
    "secondary": "#c084fc"
  },
  "alprazolam": {
    "parent": "cns-bzd",
    "dex": 96,
    "pkmRef": "Drowzee",
    "pkmJa": "スリープ",
    "evoLabel": "Panic · High Dep",
    "accent": "#facc15",
    "secondary": "#78350f"
  },
  "haloperidol": {
    "parent": "cns-ap",
    "dex": 475,
    "pkmRef": "Gallade",
    "pkmJa": "エルレイド",
    "evoLabel": "Typical · High EPS",
    "accent": "#22c55e",
    "secondary": "#f8fafc"
  },
  "risperidone": {
    "parent": "cns-ap",
    "dex": 576,
    "pkmRef": "Gothitelle",
    "pkmJa": "ゴチルゼル",
    "evoLabel": "High Prolactin",
    "accent": "#1e293b",
    "secondary": "#c084fc"
  },
  "olanzapine": {
    "parent": "cns-ap",
    "dex": 858,
    "pkmRef": "Hatterene",
    "pkmJa": "ブリムオン",
    "evoLabel": "High Metabolic",
    "accent": "#f9a8d4",
    "secondary": "#7dd3fc"
  },
  "quetiapine": {
    "parent": "cns-ap",
    "dex": 480,
    "pkmRef": "Uxie",
    "pkmJa": "ユクシー",
    "evoLabel": "Sedating/Parkinson",
    "accent": "#facc15",
    "secondary": "#cbd5e1"
  },
  "clozapine": {
    "parent": "cns-ap",
    "dex": 481,
    "pkmRef": "Mesprit",
    "pkmJa": "エムリット",
    "evoLabel": "Refractory/ANC",
    "accent": "#f472b6",
    "secondary": "#cbd5e1"
  },
  "levodopa": {
    "parent": "cns-ldopa",
    "dex": 66,
    "pkmRef": "Machop",
    "pkmJa": "ワンリキー",
    "evoLabel": "Dopamine Precursor",
    "accent": "#94a3b8",
    "secondary": "#fde047"
  },
  "carbidopa": {
    "parent": "cns-ldopa",
    "dex": 67,
    "pkmRef": "Machoke",
    "pkmJa": "ゴーリキー",
    "evoLabel": "Peripheral DDCi",
    "accent": "#818cf8",
    "secondary": "#ef4444"
  },
  "pop-implant": {
    "parent": "repro-progestin",
    "dex": 470,
    "pkmRef": "Leafeon",
    "pkmJa": "リーフィア",
    "evoLabel": "POP / Implant",
    "accent": "#22c55e",
    "secondary": "#fef3c7"
  },
  "dmpa": {
    "parent": "repro-progestin",
    "dex": 152,
    "pkmRef": "Chikorita",
    "pkmJa": "チコリータ",
    "evoLabel": "IM q3mo · Bone",
    "accent": "#86efac",
    "secondary": "#16a34a"
  },
  "ec-pill": {
    "parent": "repro-progestin",
    "dex": 153,
    "pkmRef": "Bayleef",
    "pkmJa": "ベイリーフ",
    "evoLabel": "Emergency Pill",
    "accent": "#fde047",
    "secondary": "#22c55e"
  },
  "oxytocin": {
    "parent": "repro-uterotonics",
    "dex": 115,
    "pkmRef": "Kangaskhan",
    "pkmJa": "ガルーラ",
    "evoLabel": "PPH 1st-Line",
    "accent": "#d97706",
    "secondary": "#fde68a"
  },
  "methylergonovine": {
    "parent": "repro-uterotonics",
    "dex": 241,
    "pkmRef": "Miltank",
    "pkmJa": "ミルタンク",
    "evoLabel": "No HTN!",
    "accent": "#f9a8d4",
    "secondary": "#1e293b"
  },
  "clomiphene": {
    "parent": "repro-ovulation",
    "dex": 175,
    "pkmRef": "Togepi",
    "pkmJa": "トゲピー",
    "evoLabel": "SERM · Twins",
    "accent": "#fef08a",
    "secondary": "#f43f5e"
  },
  "letrozole": {
    "parent": "repro-ovulation",
    "dex": 102,
    "pkmRef": "Exeggcute",
    "pkmJa": "タマタマ",
    "evoLabel": "Aromatase DOC",
    "accent": "#fbcfe8",
    "secondary": "#fde047"
  },
  "methimazole": {
    "parent": "endo-antithyroid",
    "dex": 429,
    "pkmRef": "Mismagius",
    "pkmJa": "ムウマージ",
    "evoLabel": "1st-Line (2nd/3rd T)",
    "accent": "#7c3aed",
    "secondary": "#f43f5e"
  },
  "ptu": {
    "parent": "endo-antithyroid",
    "dex": 200,
    "pkmRef": "Misdreavus",
    "pkmJa": "ムウマ",
    "evoLabel": "1st Tri & Storm",
    "accent": "#4f46e5",
    "secondary": "#ec4899"
  },
  "hydrocortisone": {
    "parent": "endo-steroids",
    "dex": 667,
    "pkmRef": "Litleo",
    "pkmJa": "シシコ",
    "evoLabel": "Short + Mineralo",
    "accent": "#fb923c",
    "secondary": "#78350f"
  },
  "prednisolone": {
    "parent": "endo-steroids",
    "dex": 244,
    "pkmRef": "Entei",
    "pkmJa": "エンテイ",
    "evoLabel": "Intermediate",
    "accent": "#b45309",
    "secondary": "#fbbf24"
  },
  "dexamethasone": {
    "parent": "endo-steroids",
    "dex": 668,
    "pkmRef": "Pyroar",
    "pkmJa": "カエンジシ",
    "evoLabel": "Long · Zero Na⁺",
    "accent": "#ea580c",
    "secondary": "#fde047"
  },
  "insulin": {
    "parent": "endo-dm",
    "dex": 493,
    "pkmRef": "Arceus",
    "pkmJa": "アルセウス",
    "evoLabel": "DKA/T1DM Master",
    "accent": "#f8fafc",
    "secondary": "#fbbf24"
  },
  "metformin": {
    "parent": "endo-dm",
    "dex": 142,
    "pkmRef": "Aerodactyl",
    "pkmJa": "プテラ",
    "evoLabel": "1st-Line T2DM",
    "accent": "#94a3b8",
    "secondary": "#a855f7"
  },
  "sulfonylurea": {
    "parent": "endo-dm",
    "dex": 217,
    "pkmRef": "Ursaring",
    "pkmJa": "リングマ",
    "evoLabel": "Hypoglycemia!",
    "accent": "#92400e",
    "secondary": "#fde047"
  },
  "sglt2i": {
    "parent": "endo-dm",
    "dex": 160,
    "pkmRef": "Feraligatr",
    "pkmJa": "オーダイル",
    "evoLabel": "Cardio-Renal",
    "accent": "#0284c7",
    "secondary": "#ef4444"
  },
  "glp1ra": {
    "parent": "endo-dm",
    "dex": 384,
    "pkmRef": "Rayquaza",
    "pkmJa": "レックウザ",
    "evoLabel": "Weight + CV",
    "accent": "#16a34a",
    "secondary": "#fde047"
  },
  "toc-nifedipine": {
    "parent": "repro-tocolytic",
    "dex": 213,
    "pkmRef": "Shuckle",
    "pkmJa": "ツボツボ",
    "evoLabel": "1st-Line CCB",
    "accent": "#ef4444",
    "secondary": "#fde047"
  },
  "toc-terbutaline": {
    "parent": "repro-tocolytic",
    "dex": 324,
    "pkmRef": "Torkoal",
    "pkmJa": "コータス",
    "evoLabel": "β2 Tocolytic",
    "accent": "#ea580c",
    "secondary": "#64748b"
  },
  "toc-indomethacin": {
    "parent": "repro-tocolytic",
    "dex": 387,
    "pkmRef": "Turtwig",
    "pkmJa": "ナエトル",
    "evoLabel": "<32w · PDA!",
    "accent": "#84cc16",
    "secondary": "#92400e"
  },
  "toc-atosiban": {
    "parent": "repro-tocolytic",
    "dex": 422,
    "pkmRef": "Shellos",
    "pkmJa": "カラナクシ",
    "evoLabel": "Oxytocin Antag",
    "accent": "#f472b6",
    "secondary": "#38bdf8"
  },
  "gonadotropins": {
    "parent": "repro-gonadotropin",
    "dex": 415,
    "pkmRef": "Combee",
    "pkmJa": "ミツハニー",
    "evoLabel": "FSH/LH/hCG",
    "accent": "#facc15",
    "secondary": "#fb923c"
  },
  "gnrh-analog": {
    "parent": "repro-gonadotropin",
    "dex": 416,
    "pkmRef": "Vespiquen",
    "pkmJa": "ビークイン",
    "evoLabel": "Continuous Down",
    "accent": "#eab308",
    "secondary": "#1e293b"
  },
  "allopurinol": {
    "parent": "msk-xoi",
    "dex": 58,
    "pkmRef": "Growlithe",
    "pkmJa": "ガーディ",
    "evoLabel": "HLA-B*5801",
    "accent": "#fb923c",
    "secondary": "#fef3c7"
  },
  "febuxostat": {
    "parent": "msk-xoi",
    "dex": 126,
    "pkmRef": "Magmar",
    "pkmJa": "ブーバー",
    "evoLabel": "Non-Purine XOI",
    "accent": "#ef4444",
    "secondary": "#fde047"
  },
  "probenecid": {
    "parent": "msk-uricosuric",
    "dex": 9,
    "pkmRef": "Blastoise",
    "pkmJa": "カメックス",
    "evoLabel": "URAT1 Blocker",
    "accent": "#2563eb",
    "secondary": "#fef3c7"
  },
  "benzbromarone": {
    "parent": "msk-uricosuric",
    "dex": 565,
    "pkmRef": "Carracosta",
    "pkmJa": "アバゴーラ",
    "evoLabel": "Potent/Liver",
    "accent": "#0284c7",
    "secondary": "#475569"
  },
  "alendronate": {
    "parent": "msk-bisphos",
    "dex": 105,
    "pkmRef": "Marowak",
    "pkmJa": "ガラガラ",
    "evoLabel": "PO · Upright 30m",
    "accent": "#a16207",
    "secondary": "#f8fafc"
  },
  "zoledronic": {
    "parent": "msk-bisphos",
    "dex": 229,
    "pkmRef": "Houndoom",
    "pkmJa": "ヘルガー",
    "evoLabel": "IV Yearly · ONJ",
    "accent": "#1e293b",
    "secondary": "#ef4444"
  },
  "sulfasalazine": {
    "parent": "msk-ssz-lef",
    "dex": 77,
    "pkmRef": "Ponyta",
    "pkmJa": "ポニータ",
    "evoLabel": "Safe Pregnancy",
    "accent": "#fb923c",
    "secondary": "#fef3c7"
  },
  "leflunomide": {
    "parent": "msk-ssz-lef",
    "dex": 78,
    "pkmRef": "Rapidash",
    "pkmJa": "ギャロップ",
    "evoLabel": "Teratogenic!",
    "accent": "#ef4444",
    "secondary": "#fde047"
  },
  "orphenadrine": {
    "parent": "msk-relax",
    "dex": 775,
    "pkmRef": "Komala",
    "pkmJa": "ネッコアラ",
    "evoLabel": "Anticholinergic",
    "accent": "#94a3b8",
    "secondary": "#78350f"
  },
  "tolperisone": {
    "parent": "msk-relax",
    "dex": 216,
    "pkmRef": "Teddiursa",
    "pkmJa": "ヒメグマ",
    "evoLabel": "Non-Sedating",
    "accent": "#d97706",
    "secondary": "#fef3c7"
  },
  "baclofen": {
    "parent": "msk-relax",
    "dex": 327,
    "pkmRef": "Spinda",
    "pkmJa": "パッチール",
    "evoLabel": "GABA-B Spastic",
    "accent": "#fef3c7",
    "secondary": "#ef4444"
  },
  "tizanidine": {
    "parent": "msk-relax",
    "dex": 760,
    "pkmRef": "Bewear",
    "pkmJa": "キテルグマ",
    "evoLabel": "α2 Agonist",
    "accent": "#f472b6",
    "secondary": "#1e293b"
  },
  "tacrolimus": {
    "parent": "msk-cni",
    "dex": 376,
    "pkmRef": "Metagross",
    "pkmJa": "メタグロス",
    "evoLabel": "FKBP12 · DM",
    "accent": "#38bdf8",
    "secondary": "#f8fafc"
  },
  "cyclosporine": {
    "parent": "msk-cni",
    "dex": 374,
    "pkmRef": "Beldum",
    "pkmJa": "ダンバル",
    "evoLabel": "Cyclophilin/Gum",
    "accent": "#0284c7",
    "secondary": "#cbd5e1"
  },
  "mmf": {
    "parent": "msk-mmf-aza",
    "dex": 778,
    "pkmRef": "Mimikyu",
    "pkmJa": "ミミッキュ",
    "evoLabel": "IMPDH · Terato",
    "accent": "#fef08a",
    "secondary": "#1e293b"
  },
  "azathioprine": {
    "parent": "msk-mmf-aza",
    "dex": 354,
    "pkmRef": "Banette",
    "pkmJa": "ジュペッタ",
    "evoLabel": "TPMT / No Allo",
    "accent": "#475569",
    "secondary": "#fde047"
  },
  "tnf-i": {
    "parent": "msk-biologics",
    "dex": 212,
    "pkmRef": "Scizor",
    "pkmJa": "ハッサム",
    "evoLabel": "Screen TB/HBV!",
    "accent": "#ef4444",
    "secondary": "#e2e8f0"
  },
  "rituximab": {
    "parent": "msk-biologics",
    "dex": 123,
    "pkmRef": "Scyther",
    "pkmJa": "ストライク",
    "evoLabel": "Anti-CD20",
    "accent": "#22c55e",
    "secondary": "#fef3c7"
  },
  "oral-iron": {
    "parent": "heme-iron",
    "dex": 208,
    "pkmRef": "Steelix",
    "pkmJa": "ハガネール",
    "evoLabel": "PO Empty Stomach",
    "accent": "#94a3b8",
    "secondary": "#cbd5e1"
  },
  "iv-iron": {
    "parent": "heme-iron",
    "dex": 306,
    "pkmRef": "Aggron",
    "pkmJa": "ボスゴドラ",
    "evoLabel": "IV Fast Replete",
    "accent": "#64748b",
    "secondary": "#e2e8f0"
  },
  "folic-acid": {
    "parent": "heme-folate-b12",
    "dex": 440,
    "pkmRef": "Happiny",
    "pkmJa": "ピンプク",
    "evoLabel": "NTD / Check B12",
    "accent": "#fbcfe8",
    "secondary": "#ffffff"
  },
  "vit-b12": {
    "parent": "heme-folate-b12",
    "dex": 488,
    "pkmRef": "Cresselia",
    "pkmJa": "クレセリア",
    "evoLabel": "Neuro · Schill",
    "accent": "#fde047",
    "secondary": "#f9a8d4"
  },
  "epoetin": {
    "parent": "heme-epo",
    "dex": 243,
    "pkmRef": "Raikou",
    "pkmJa": "ライコウ",
    "evoLabel": "Short ESA · HTN",
    "accent": "#facc15",
    "secondary": "#38bdf8"
  },
  "darbepoetin": {
    "parent": "heme-epo",
    "dex": 404,
    "pkmRef": "Luxio",
    "pkmJa": "ルクシオ",
    "evoLabel": "Long ESA q1-2w",
    "accent": "#3b82f6",
    "secondary": "#fde047"
  },
  "filgrastim": {
    "parent": "heme-gcsf",
    "dex": 106,
    "pkmRef": "Hitmonlee",
    "pkmJa": "サワムラー",
    "evoLabel": "Daily G-CSF",
    "accent": "#d97706",
    "secondary": "#1e293b"
  },
  "pegfilgrastim": {
    "parent": "heme-gcsf",
    "dex": 237,
    "pkmRef": "Hitmontop",
    "pkmJa": "カポエラー",
    "evoLabel": "Single-Dose PEG",
    "accent": "#38bdf8",
    "secondary": "#d97706"
  },
  "msk-ibuprofen": {
    "parent": "msk-nsaid-nonsel",
    "dex": 76,
    "pkmRef": "Golem",
    "pkmJa": "ゴローニャ",
    "evoLabel": "OTC Non-Sel",
    "accent": "#f59e0b",
    "secondary": "#94a3b8"
  },
  "msk-naproxen": {
    "parent": "msk-nsaid-nonsel",
    "dex": 75,
    "pkmRef": "Graveler",
    "pkmJa": "ゴローン",
    "evoLabel": "CV-Friendliest",
    "accent": "#78716c",
    "secondary": "#a8a29e"
  },
  "msk-diclofenac": {
    "parent": "msk-nsaid-nonsel",
    "dex": 525,
    "pkmRef": "Boldore",
    "pkmJa": "ガントル",
    "evoLabel": "High CV Risk",
    "accent": "#1e3a8a",
    "secondary": "#fb923c"
  },
  "msk-mefenamic": {
    "parent": "msk-nsaid-nonsel",
    "dex": 526,
    "pkmRef": "Gigalith",
    "pkmJa": "ギガイアス",
    "evoLabel": "Dysmenorrhea",
    "accent": "#1e40af",
    "secondary": "#ef4444"
  },
  "msk-ketorolac": {
    "parent": "msk-nsaid-potent",
    "dex": 248,
    "pkmRef": "Tyranitar",
    "pkmJa": "バンギラス",
    "evoLabel": "IV/IM ≤5 Days",
    "accent": "#15803d",
    "secondary": "#38bdf8"
  },
  "msk-indomethacin": {
    "parent": "msk-nsaid-potent",
    "dex": 247,
    "pkmRef": "Pupitar",
    "pkmJa": "サナギラス",
    "evoLabel": "Acute Gout/PDA",
    "accent": "#38bdf8",
    "secondary": "#1e293b"
  },
  "msk-celecoxib": {
    "parent": "msk-cox2",
    "dex": 112,
    "pkmRef": "Rhydon",
    "pkmJa": "サイドン",
    "evoLabel": "COX-2 · Sulfa",
    "accent": "#94a3b8",
    "secondary": "#e2e8f0"
  },
  "msk-etoricoxib": {
    "parent": "msk-cox2",
    "dex": 464,
    "pkmRef": "Rhyperior",
    "pkmJa": "ドサイドン",
    "evoLabel": "COX-2 OD · BP",
    "accent": "#ea580c",
    "secondary": "#475569"
  },
  "msk-meloxicam": {
    "parent": "msk-cox2",
    "dex": 111,
    "pkmRef": "Rhyhorn",
    "pkmJa": "サイホーン",
    "evoLabel": "Preferential",
    "accent": "#64748b",
    "secondary": "#cbd5e1"
  },
  "top-diclofenac": {
    "parent": "msk-topical",
    "dex": 27,
    "pkmRef": "Sandshrew",
    "pkmJa": "サンド",
    "evoLabel": "OA Hand/Knee",
    "accent": "#fde047",
    "secondary": "#fef9c3"
  },
  "top-piroxicam": {
    "parent": "msk-topical",
    "dex": 50,
    "pkmRef": "Diglett",
    "pkmJa": "ディグダ",
    "evoLabel": "Local Gel",
    "accent": "#b45309",
    "secondary": "#f472b6"
  },
  "gabapentinoids": {
    "parent": "msk-neuropathic",
    "dex": 82,
    "pkmRef": "Magneton",
    "pkmJa": "レアコイル",
    "evoLabel": "α2δ Ca²⁺ Channel",
    "accent": "#cbd5e1",
    "secondary": "#94a3b8"
  },
  "amitriptyline": {
    "parent": "msk-neuropathic",
    "dex": 100,
    "pkmRef": "Voltorb",
    "pkmJa": "ビリリダマ",
    "evoLabel": "TCA · Antichol",
    "accent": "#ef4444",
    "secondary": "#f8fafc"
  },
  "omeprazole": {
    "parent": "gi-ppi",
    "dex": 245,
    "pkmRef": "Suicune",
    "pkmJa": "スイクン",
    "evoLabel": "Classic · CYP2C19",
    "accent": "#38bdf8",
    "secondary": "#a855f7"
  },
  "esomeprazole": {
    "parent": "gi-ppi",
    "dex": 490,
    "pkmRef": "Manaphy",
    "pkmJa": "マナフィ",
    "evoLabel": "S-Isomer Potent",
    "accent": "#38bdf8",
    "secondary": "#fde047"
  },
  "pantoprazole": {
    "parent": "gi-ppi",
    "dex": 647,
    "pkmRef": "Keldeo",
    "pkmJa": "ケルディオ",
    "evoLabel": "Safe w/ Clopido",
    "accent": "#2dd4bf",
    "secondary": "#ef4444"
  },
  "lansoprazole": {
    "parent": "gi-ppi",
    "dex": 489,
    "pkmRef": "Phione",
    "pkmJa": "フィオネ",
    "evoLabel": "ODT / GERD",
    "accent": "#60a5fa",
    "secondary": "#e0f2fe"
  },
  "famotidine": {
    "parent": "gi-h2",
    "dex": 393,
    "pkmRef": "Piplup",
    "pkmJa": "ポッチャマ",
    "evoLabel": "Clean · No CYP",
    "accent": "#38bdf8",
    "secondary": "#e0f2fe"
  },
  "cimetidine": {
    "parent": "gi-h2",
    "dex": 394,
    "pkmRef": "Prinplup",
    "pkmJa": "ポッタイシ",
    "evoLabel": "CYP↓ & Anti-Andr",
    "accent": "#0284c7",
    "secondary": "#fde047"
  },
  "al-oh": {
    "parent": "gi-antacid",
    "dex": 74,
    "pkmRef": "Geodude",
    "pkmJa": "イシツブテ",
    "evoLabel": "Constipation!",
    "accent": "#94a3b8",
    "secondary": "#cbd5e1"
  },
  "mg-oh": {
    "parent": "gi-antacid",
    "dex": 524,
    "pkmRef": "Roggenrola",
    "pkmJa": "ダンゴロ",
    "evoLabel": "Diarrhea!",
    "accent": "#1e3a8a",
    "secondary": "#fb923c"
  },
  "ca-co3": {
    "parent": "gi-antacid",
    "dex": 299,
    "pkmRef": "Nosepass",
    "pkmJa": "ノズパス",
    "evoLabel": "Milk-Alkali",
    "accent": "#3b82f6",
    "secondary": "#ef4444"
  },
  "sucralfate": {
    "parent": "gi-mucosal",
    "dex": 108,
    "pkmRef": "Lickitung",
    "pkmJa": "ベロリンガ",
    "evoLabel": "Coats Ulcer",
    "accent": "#f9a8d4",
    "secondary": "#f43f5e"
  },
  "bismuth": {
    "parent": "gi-mucosal",
    "dex": 463,
    "pkmRef": "Lickilicky",
    "pkmJa": "ベロベルト",
    "evoLabel": "Black Stool!",
    "accent": "#ec4899",
    "secondary": "#fef08a"
  },
  "ondansetron": {
    "parent": "gi-ondansetron",
    "dex": 251,
    "pkmRef": "Celebi",
    "pkmJa": "セレビィ",
    "evoLabel": "CINV · QT!",
    "accent": "#4ade80",
    "secondary": "#e0f2fe"
  },
  "granisetron": {
    "parent": "gi-ondansetron",
    "dex": 385,
    "pkmRef": "Jirachi",
    "pkmJa": "ジラーチ",
    "evoLabel": "Longer 5-HT3",
    "accent": "#fde047",
    "secondary": "#38bdf8"
  },
  "metoclopramide": {
    "parent": "gi-prokinetic",
    "dex": 60,
    "pkmRef": "Poliwag",
    "pkmJa": "ニョロモ",
    "evoLabel": "Crosses BBB/EPS",
    "accent": "#3b82f6",
    "secondary": "#ffffff"
  },
  "domperidone": {
    "parent": "gi-prokinetic",
    "dex": 61,
    "pkmRef": "Poliwhirl",
    "pkmJa": "ニョロゾ",
    "evoLabel": "No EPS · QT!",
    "accent": "#2563eb",
    "secondary": "#e0f2fe"
  },
  "hyoscine": {
    "parent": "gi-antispasmodic",
    "dex": 23,
    "pkmRef": "Ekans",
    "pkmJa": "アーボ",
    "evoLabel": "Buscopan · No BBB",
    "accent": "#a855f7",
    "secondary": "#fde047"
  },
  "dicyclomine": {
    "parent": "gi-antispasmodic",
    "dex": 24,
    "pkmRef": "Arbok",
    "pkmJa": "アーボック",
    "evoLabel": "IBS · Cross BBB",
    "accent": "#7c3aed",
    "secondary": "#ef4444"
  },
  "peg": {
    "parent": "gi-laxative",
    "dex": 172,
    "pkmRef": "Pichu",
    "pkmJa": "ピチュー",
    "evoLabel": "Osmotic Safe",
    "accent": "#fef08a",
    "secondary": "#f472b6"
  },
  "senna-bisacodyl": {
    "parent": "gi-laxative",
    "dex": 587,
    "pkmRef": "Emolga",
    "pkmJa": "エモンガ",
    "evoLabel": "Stimulant",
    "accent": "#f8fafc",
    "secondary": "#fde047"
  },
  "psyllium": {
    "parent": "gi-laxative",
    "dex": 702,
    "pkmRef": "Dedenne",
    "pkmJa": "デデンネ",
    "evoLabel": "Bulk Fiber",
    "accent": "#fb923c",
    "secondary": "#fde047"
  },
  "docusate": {
    "parent": "gi-laxative",
    "dex": 877,
    "pkmRef": "Morpeko",
    "pkmJa": "モルペコ",
    "evoLabel": "Stool Softener",
    "accent": "#fde047",
    "secondary": "#78350f"
  },
  "ors": {
    "parent": "gi-ors-loperamide",
    "dex": 194,
    "pkmRef": "Wooper",
    "pkmJa": "ウパー",
    "evoLabel": "SGLT1 Rehydrate",
    "accent": "#7dd3fc",
    "secondary": "#f472b6"
  },
  "loperamide": {
    "parent": "gi-ors-loperamide",
    "dex": 195,
    "pkmRef": "Quagsire",
    "pkmJa": "ヌオー",
    "evoLabel": "μ-Opioid Gut",
    "accent": "#38bdf8",
    "secondary": "#6366f1"
  },
  "lactulose": {
    "parent": "gi-he-lactulose",
    "dex": 302,
    "pkmRef": "Sableye",
    "pkmJa": "ヤミラミ",
    "evoLabel": "Traps NH₄⁺",
    "accent": "#7c3aed",
    "secondary": "#f43f5e"
  },
  "rifaximin": {
    "parent": "gi-he-lactulose",
    "dex": 303,
    "pkmRef": "Mawile",
    "pkmJa": "クチート",
    "evoLabel": "Non-Absorb Abx",
    "accent": "#1e293b",
    "secondary": "#fde047"
  },
  "octreotide": {
    "parent": "gi-variceal",
    "dex": 681,
    "pkmRef": "Aegislash",
    "pkmJa": "ギルガルド",
    "evoLabel": "Somatostatin",
    "accent": "#eab308",
    "secondary": "#a855f7"
  },
  "terlipressin": {
    "parent": "gi-variceal",
    "dex": 680,
    "pkmRef": "Doublade",
    "pkmJa": "ニダンギル",
    "evoLabel": "V1 · HRS!",
    "accent": "#f472b6",
    "secondary": "#cbd5e1"
  },
  "udca": {
    "parent": "gi-bile",
    "dex": 831,
    "pkmRef": "Wooloo",
    "pkmJa": "ウールー",
    "evoLabel": "PBC / Gallstone",
    "accent": "#f8fafc",
    "secondary": "#475569"
  },
  "cholestyramine": {
    "parent": "gi-bile",
    "dex": 832,
    "pkmRef": "Dubwool",
    "pkmJa": "バイウールー",
    "evoLabel": "Binds Bile/Drugs",
    "accent": "#e2e8f0",
    "secondary": "#1e293b"
  },
  "mesalamine": {
    "parent": "gi-ibd",
    "dex": 255,
    "pkmRef": "Torchic",
    "pkmJa": "アチャモ",
    "evoLabel": "5-ASA UC",
    "accent": "#fb923c",
    "secondary": "#fde047"
  },
  "oral-budesonide": {
    "parent": "gi-ibd",
    "dex": 256,
    "pkmRef": "Combusken",
    "pkmJa": "ワカシャモ",
    "evoLabel": "High First-Pass",
    "accent": "#f97316",
    "secondary": "#facc15"
  },
  "clobetasol": {
    "parent": "derm-steroid",
    "dex": 235,
    "pkmRef": "Smeargle",
    "pkmJa": "ドーブル",
    "evoLabel": "Superpotent I",
    "accent": "#f8fafc",
    "secondary": "#22c55e"
  },
  "betamethasone": {
    "parent": "derm-steroid",
    "dex": 945,
    "pkmRef": "Grafaiai",
    "pkmJa": "タギングル",
    "evoLabel": "Mid-High Potent",
    "accent": "#64748b",
    "secondary": "#a3e635"
  },
  "top-hydrocortisone": {
    "parent": "derm-steroid",
    "dex": 944,
    "pkmRef": "Shroodle",
    "pkmJa": "シルシュルー",
    "evoLabel": "Mild · Face OK",
    "accent": "#94a3b8",
    "secondary": "#fde047"
  },
  "top-retinoid": {
    "parent": "derm-retinoid",
    "dex": 390,
    "pkmRef": "Chimchar",
    "pkmJa": "ヒコザル",
    "evoLabel": "Topical Acne",
    "accent": "#fb923c",
    "secondary": "#fef08a"
  },
  "isotretinoin": {
    "parent": "derm-retinoid",
    "dex": 391,
    "pkmRef": "Monferno",
    "pkmJa": "モウカザル",
    "evoLabel": "Oral Teratogen!",
    "accent": "#ef4444",
    "secondary": "#38bdf8"
  },
  "top-cni": {
    "parent": "derm-cni-bpo",
    "dex": 764,
    "pkmRef": "Comfey",
    "pkmJa": "キュワワー",
    "evoLabel": "Steroid-Sparing",
    "accent": "#4ade80",
    "secondary": "#f472b6"
  },
  "bpo": {
    "parent": "derm-cni-bpo",
    "dex": 669,
    "pkmRef": "Flabebe",
    "pkmJa": "フラベベ",
    "evoLabel": "Kills C. acnes",
    "accent": "#f8fafc",
    "secondary": "#ef4444"
  },
  "latanoprost": {
    "parent": "eye-glaucoma",
    "dex": 121,
    "pkmRef": "Starmie",
    "pkmJa": "スターミー",
    "evoLabel": "PGF2α 1st-Line",
    "accent": "#a855f7",
    "secondary": "#ef4444"
  },
  "timolol": {
    "parent": "eye-glaucoma",
    "dex": 120,
    "pkmRef": "Staryu",
    "pkmJa": "ヒトデマン",
    "evoLabel": "β-Blocker Eye",
    "accent": "#d97706",
    "secondary": "#ef4444"
  },
  "brimonidine": {
    "parent": "eye-glaucoma",
    "dex": 201,
    "pkmRef": "Unown",
    "pkmJa": "アンノーン",
    "evoLabel": "α2 · No Infant",
    "accent": "#1e293b",
    "secondary": "#f8fafc"
  },
  "acetazolamide": {
    "parent": "eye-glaucoma",
    "dex": 561,
    "pkmRef": "Sigilyph",
    "pkmJa": "シンボラー",
    "evoLabel": "CAI · AACG",
    "accent": "#38bdf8",
    "secondary": "#facc15"
  },
  "pilocarpine": {
    "parent": "eye-glaucoma",
    "dex": 436,
    "pkmRef": "Bronzor",
    "pkmJa": "ドーミラー",
    "evoLabel": "M3 Miosis",
    "accent": "#0ea5e9",
    "secondary": "#fde047"
  },
  "tropicamide": {
    "parent": "eye-mydriatic",
    "dex": 177,
    "pkmRef": "Natu",
    "pkmJa": "ネイティ",
    "evoLabel": "Short Mydriatic",
    "accent": "#22c55e",
    "secondary": "#fde047"
  },
  "atropine-eye": {
    "parent": "eye-mydriatic",
    "dex": 178,
    "pkmRef": "Xatu",
    "pkmJa": "ネイティオ",
    "evoLabel": "Long Cyclopleg",
    "accent": "#16a34a",
    "secondary": "#ef4444"
  },
  "eye-steroid": {
    "parent": "eye-mydriatic",
    "dex": 163,
    "pkmRef": "Hoothoot",
    "pkmJa": "ホーホー",
    "evoLabel": "No HSV Ulcer!",
    "accent": "#92400e",
    "secondary": "#fde047"
  },
  "atropine-op": {
    "parent": "er-op-antidote",
    "dex": 311,
    "pkmRef": "Plusle",
    "pkmJa": "プラスル",
    "evoLabel": "Dry Secretions",
    "accent": "#ef4444",
    "secondary": "#fef9c3"
  },
  "pralidoxime": {
    "parent": "er-op-antidote",
    "dex": 312,
    "pkmRef": "Minun",
    "pkmJa": "マイナン",
    "evoLabel": "Regen AChE",
    "accent": "#3b82f6",
    "secondary": "#fef9c3"
  },
  "naloxone": {
    "parent": "er-reversal",
    "dex": 358,
    "pkmRef": "Chimecho",
    "pkmJa": "チリーン",
    "evoLabel": "Opioid Antag",
    "accent": "#bae6fd",
    "secondary": "#ef4444"
  },
  "flumazenil": {
    "parent": "er-reversal",
    "dex": 433,
    "pkmRef": "Chingling",
    "pkmJa": "リーシャン",
    "evoLabel": "BZD Antag/Seiz",
    "accent": "#facc15",
    "secondary": "#ef4444"
  },
  "ca-gluconate": {
    "parent": "er-ca-bicarb",
    "dex": 304,
    "pkmRef": "Aron",
    "pkmJa": "ココドラ",
    "evoLabel": "Stabilize Heart",
    "accent": "#cbd5e1",
    "secondary": "#38bdf8"
  },
  "nahco3": {
    "parent": "er-ca-bicarb",
    "dex": 305,
    "pkmRef": "Lairon",
    "pkmJa": "コドラ",
    "evoLabel": "TCA/Acidosis",
    "accent": "#94a3b8",
    "secondary": "#38bdf8"
  },
  "norepinephrine": {
    "parent": "er-pressor",
    "dex": 405,
    "pkmRef": "Luxray",
    "pkmJa": "レントラー",
    "evoLabel": "Septic Shock #1",
    "accent": "#3b82f6",
    "secondary": "#fde047"
  },
  "dopamine": {
    "parent": "er-pressor",
    "dex": 403,
    "pkmRef": "Shinx",
    "pkmJa": "コリンク",
    "evoLabel": "Dose-Dependent",
    "accent": "#60a5fa",
    "secondary": "#fde047"
  },
  "dobutamine": {
    "parent": "er-pressor",
    "dex": 807,
    "pkmRef": "Zeraora",
    "pkmJa": "ゼラオラ",
    "evoLabel": "β1 Inotrope",
    "accent": "#facc15",
    "secondary": "#38bdf8"
  },
  "vasopressin": {
    "parent": "er-pressor",
    "dex": 523,
    "pkmRef": "Zebstrika",
    "pkmJa": "ゼブライカ",
    "evoLabel": "2nd-Line V1",
    "accent": "#1e293b",
    "secondary": "#f8fafc"
  },
  "lidocaine": {
    "parent": "anes-local",
    "dex": 43,
    "pkmRef": "Oddish",
    "pkmJa": "ナゾノクサ",
    "evoLabel": "Amide · Fast",
    "accent": "#3b82f6",
    "secondary": "#22c55e"
  },
  "bupivacaine": {
    "parent": "anes-local",
    "dex": 44,
    "pkmRef": "Gloom",
    "pkmJa": "クサイハナ",
    "evoLabel": "Long · Cardiotox",
    "accent": "#1d4ed8",
    "secondary": "#ef4444"
  },
  "esters-la": {
    "parent": "anes-local",
    "dex": 45,
    "pkmRef": "Vileplume",
    "pkmJa": "ラフレシア",
    "evoLabel": "Ester · PABA",
    "accent": "#ef4444",
    "secondary": "#3b82f6"
  },
  "propofol": {
    "parent": "anes-general",
    "dex": 517,
    "pkmRef": "Munna",
    "pkmJa": "ムンナ",
    "evoLabel": "Milk of Amnesia",
    "accent": "#f9a8d4",
    "secondary": "#f472b6"
  },
  "ketamine": {
    "parent": "anes-general",
    "dex": 425,
    "pkmRef": "Drifloon",
    "pkmJa": "フワンテ",
    "evoLabel": "Dissoc · ↑BP",
    "accent": "#a855f7",
    "secondary": "#fde047"
  },
  "etomidate": {
    "parent": "anes-general",
    "dex": 92,
    "pkmRef": "Gastly",
    "pkmJa": "ゴース",
    "evoLabel": "Hemodyn Stable",
    "accent": "#4c1d95",
    "secondary": "#a855f7"
  },
  "sevoflurane": {
    "parent": "anes-general",
    "dex": 442,
    "pkmRef": "Spiritomb",
    "pkmJa": "ミカルゲ",
    "evoLabel": "Volatile · MH!",
    "accent": "#7c3aed",
    "secondary": "#22c55e"
  },
  "succinylcholine": {
    "parent": "anes-nmba",
    "dex": 297,
    "pkmRef": "Hariyama",
    "pkmJa": "ハリテヤマ",
    "evoLabel": "Depol · HyperK+",
    "accent": "#fb923c",
    "secondary": "#1e3a8a"
  },
  "rocuronium": {
    "parent": "anes-nmba",
    "dex": 296,
    "pkmRef": "Makuhita",
    "pkmJa": "マクノシタ",
    "evoLabel": "Sugammadex Rev",
    "accent": "#facc15",
    "secondary": "#ef4444"
  },
  "cisatracurium": {
    "parent": "anes-nmba",
    "dex": 534,
    "pkmRef": "Conkeldurr",
    "pkmJa": "ローブシン",
    "evoLabel": "Hofmann Elim",
    "accent": "#d97706",
    "secondary": "#f472b6"
  }
};
  const DEDUP_LEGACY_MAP = {"cns-nsaids": ["msk-ibuprofen", "msk-naproxen", "msk-ketorolac", "msk-celecoxib"]};

  // Accurate per-drug CYP overrides (so e.g. Clarithromycin is CYP↓ while Azithromycin is not!)
  const SPLIT_CYP_OVERRIDES = {
    'clarithromycin': { role: 'inh', iso: 'CYP3A4', note: 'ยับยั้ง CYP3A4 แรง → เสี่ยง Simvastatin กล้ามเนื้อสลาย / Warfarin เลือดออก / QT ยาว', safeAlt: 'Azithromycin (ไม่ยับยั้ง CYP3A4)' },
    'cimetidine':     { role: 'inh', iso: 'CYP1A2/2C19/2D6/3A4', note: 'ยับยั้ง CYP หลายตัว + ต้านแอนโดรเจน (เต้านมโต)', safeAlt: 'Famotidine (ไม่กวน CYP)' },
    'omeprazole':     { role: 'inh', iso: 'CYP2C19', note: 'ยับยั้ง CYP2C19 ลดการปลุก Clopidogrel (Prodrug)', safeAlt: 'Pantoprazole (กวน CYP2C19 น้อยสุด)' },
    'esomeprazole':   { role: 'inh', iso: 'CYP2C19', note: 'ยับยั้ง CYP2C19 คล้าย Omeprazole ควรเลี่ยงคู่ Clopidogrel', safeAlt: 'Pantoprazole' },
    'fluconazole':    { role: 'inh', iso: 'CYP2C9/2C19/3A4', note: 'เพิ่มระดับ Warfarin, Phenytoin, Sulfonylureas, Statins', safeAlt: 'ติดตาม INR / พิจารณา Echinocandin' },
    'itraconazole':   { role: 'inh', iso: 'CYP3A4', note: 'ยับยั้ง CYP3A4 แรงมาก (ระวัง Digoxin, Statins, CCB)', safeAlt: 'ตรวจสอบ Drug interaction ทุกครั้ง' },
    'voriconazole':   { role: 'inh', iso: 'CYP2C19/2C9/3A4', note: 'ยับยั้ง CYP แรงมาก + พิษตา/ตับ', safeAlt: 'ทำ TDM และปรับโดสยาคู่' },
    'posaconazole':   { role: 'inh', iso: 'CYP3A4', note: 'ยับยั้ง CYP3A4 แรง', safeAlt: 'ปรับโดส Tacrolimus/Cyclosporine' },
    'paxlovid':       { role: 'inh', iso: 'CYP3A4 (Ritonavir)', note: 'Ritonavir ยับยั้ง CYP3A4 แรงระดับสุดยอด! ห้ามใช้คู่ Statins/DOACs/Tacrolimus หลายตัว', safeAlt: 'Remdesivir IV หาก Drug interaction แก้ไม่ได้' },
    'ciprofloxacin':  { role: 'inh', iso: 'CYP1A2', note: 'ยับยั้ง CYP1A2 → เพิ่มระดับ Theophylline, Warfarin, Tizanidine', safeAlt: 'Levofloxacin (กวน CYP1A2 น้อยกว่า)' },
    'fluoxetine':     { role: 'inh', iso: 'CYP2D6', note: 'ยับยั้ง CYP2D6 แรง (ลดฤทธิ์ Tamoxifen / Codeine)', safeAlt: 'Sertraline หรือ Escitalopram' },
    'efavirenz':      { role: 'ind', iso: 'CYP3A4/2B6', note: 'เร่ง CYP ลดระดับยาคุมกำเนิด, Warfarin, ยาต้านรา Azoles', safeAlt: 'Dolutegravir (INSTI — drug interaction น้อยมาก)' },
    'diazepam':       { role: 'sub', iso: 'CYP2C19/3A4', note: 'เมตาบอลิซึมผ่าน CYP เป็น active metabolite สะสมในตับเสื่อม/ผู้สูงอายุ', safeAlt: 'Lorazepam (LOT — ผ่าน Glucuronidation)' }
  };

  const EXTRA_CVS_RENAL_CARDS = [
  {
    "id": "cvs-enalapril",
    "name": "Enalapril / Lisinopril (ACEi)",
    "shortName": "Enalapril",
    "aliases": [
      "acei",
      "enalapril",
      "lisinopril",
      "ramipril",
      "captopril"
    ],
    "nickname": "บล็อก ACE ลด Afterload (ไอแห้ง · K⁺ สูง · ห้ามคนท้อง!)",
    "pkmRef": "Snivy",
    "pkmDex": 495,
    "pkmJa": "ツタージャ",
    "group": "cvs",
    "mech": "ACE Inhibitor (RAAS Blocker)",
    "mechBrief": "ยับยั้ง ACE → ลด Angiotensin II (ขยาย Efferent arteriole) และเพิ่ม Bradykinin",
    "evoChain": "cvs_raas",
    "evoStage": 1,
    "evoLabel": "ACEi",
    "accent": "#22c55e",
    "secondary": "#fde047",
    "partner": "ติดตาม Cr & K⁺ หลังเริ่มยา 1–2 สัปดาห์ (Cr ขึ้นได้ ≤30%)",
    "emblems": [
      {
        "type": "lungs",
        "title": "Dry Cough / Angioedema (Bradykinin)",
        "desc": "ไอแห้งจาก Bradykinin คั่ง (เปลี่ยนเป็น ARB) · หากปาก/ลิ้นบวม Angioedema หยุดทันทีและห้ามใช้ซ้ำ!"
      },
      {
        "type": "potassium",
        "title": "Hyperkalemia & AKI (Bilateral RAS)",
        "desc": "ลด Aldosterone ทำให้ K⁺ สูง และห้ามใช้ใน Bilateral renal artery stenosis!"
      },
      {
        "type": "preg",
        "title": "Teratogenic (ห้ามหญิงตั้งครรภ์!)",
        "desc": "ทำให้ไตทารกไม่พัฒนา (Potter sequence / Oligohydramnios)"
      }
    ],
    "kills": [
      "Hypertension (1st-line โดยเฉพาะ DM + Albuminuria)",
      "HFrEF (ลดอัตราตาย!)",
      "Post-MI & Diabetic Nephropathy"
    ],
    "traps": [
      "ห้ามใช้ในหญิงตั้งครรภ์และ Bilateral RAS",
      "ห้ามใช้ร่วมกับ ARB หรือ Aliskiren (เสี่ยง AKI + HyperK⁺)"
    ],
    "pk": "Lisinopril ออกฤทธิ์ตรงไม่ต้องผ่านตับ · ขับทางไต",
    "pearls": "จำ CAPTOPRIL: Cough, Angioedema, Potassium↑, Teratogen, Creatinine↑ (Bilateral RAS)!"
  },
  {
    "id": "cvs-losartan",
    "name": "Losartan (ARB)",
    "shortName": "Losartan",
    "aliases": [
      "arb",
      "losartan"
    ],
    "nickname": "บล็อก AT1 ไม่ไอแห้ง + ช่วยขับกรดยูริกในเกาต์!",
    "pkmRef": "Servine",
    "pkmDex": 496,
    "pkmJa": "ジャノビー",
    "group": "cvs",
    "mech": "ARB (AT1 Receptor Blocker)",
    "mechBrief": "บล็อกตัวรับ AT1 โดยตรง → ไม่ยุ่งกับ Bradykinin จึงไม่ไอแห้ง",
    "evoChain": "cvs_raas",
    "evoStage": 2,
    "evoLabel": "ARB · Uricosuric",
    "accent": "#16a34a",
    "secondary": "#fef08a",
    "partner": "ตัวเลือกเด่นในคนไข้ HTN ที่มีโรคเกาต์ร่วม (Uricosuric effect)",
    "emblems": [
      {
        "type": "potassium",
        "title": "Hyperkalemia & Bilateral RAS",
        "desc": "เหมือน ACEi: ระวัง K⁺ สูงและห้ามใช้ใน Bilateral RAS"
      },
      {
        "type": "preg",
        "title": "Teratogenic (ห้ามคนท้อง)",
        "desc": "ห้ามใช้ในหญิงตั้งครรภ์ทุกไตรมาสเหมือน ACEi"
      }
    ],
    "kills": [
      "Hypertension (แทน ACEi เมื่อไอแห้ง)",
      "HTN + Gout (ลดกรดยูริกได้!)",
      "Diabetic Nephropathy"
    ],
    "traps": [
      "ห้ามใช้ในคนท้องและ Bilateral RAS เหมือน ACEi",
      "ห้ามจับคู่ ACEi + ARB"
    ],
    "pk": "PO OD · เปลี่ยนเป็น Active metabolite ที่ตับ",
    "pearls": "Losartan = ARB ตัวเดียวที่ขับกรดยูริก (Uricosuric) → ออกสอบบ่อยในเคส HTN + Gout!"
  },
  {
    "id": "cvs-valsartan",
    "name": "Valsartan (ARB)",
    "shortName": "Valsartan",
    "aliases": [
      "valsartan",
      "candesartan",
      "telmisartan"
    ],
    "nickname": "ARB สาย HFrEF & Post-MI (คู่หูตั้งต้นของ ARNI)",
    "pkmRef": "Serperior",
    "pkmDex": 497,
    "pkmJa": "ジャローダ",
    "group": "cvs",
    "mech": "ARB (AT1 Receptor Blocker)",
    "mechBrief": "บล็อก AT1 ลด Remodeling ของหัวใจและลดความดันโลหิต",
    "evoChain": "cvs_raas",
    "evoStage": 3,
    "evoLabel": "ARB · HFrEF",
    "accent": "#15803d",
    "secondary": "#facc15",
    "partner": "จับคู่ Sacubitril กลายเป็น ARNI ใน HFrEF",
    "emblems": [
      {
        "type": "potassium",
        "title": "Hyperkalemia / Hypotension",
        "desc": "ระวังความดันตกและ K⁺ สูงเมื่อใช้ร่วมกับ MRA"
      },
      {
        "type": "preg",
        "title": "ห้ามหญิงตั้งครรภ์",
        "desc": "พิษต่อไตทารกในครรภ์"
      }
    ],
    "kills": [
      "HFrEF (ลดอัตราตายเมื่อทน ACEi ไม่ได้)",
      "Post-MI LV dysfunction",
      "Hypertension"
    ],
    "traps": [
      "อย่าใช้คู่กับ ACEi ซ้ำซ้อน"
    ],
    "pk": "PO OD/BID · ขับทางน้ำดีเป็นหลัก",
    "pearls": "Valsartan & Candesartan มีหลักฐานลดอัตราตายใน HFrEF ชัดเจน"
  },
  {
    "id": "cvs-arni",
    "name": "Sacubitril-Valsartan (ARNI)",
    "shortName": "ARNI",
    "aliases": [
      "arni",
      "sacubitril",
      "entresto"
    ],
    "nickname": "เกราะคู่ Neprilysin + ARB (เว้น 36 ชม. หลัง ACEi!)",
    "pkmRef": "Chesnaught",
    "pkmDex": 652,
    "pkmJa": "ブリガロン",
    "group": "cvs",
    "mech": "ARNI (Neprilysin Inh + ARB)",
    "mechBrief": "Sacubitril กันไม่ให้ ANP/BNP ถูกทำลาย (ขับเกลือ/ขยายหลอดเลือด) + Valsartan บล็อก AT1",
    "evoChain": "cvs_raas",
    "evoStage": 4,
    "evoLabel": "HFrEF Pillar #1",
    "accent": "#0d9488",
    "secondary": "#f8fafc",
    "partner": "1 ใน 4 เสาหลัก HFrEF GDMT (ARNI + BB + MRA + SGLT2i)",
    "emblems": [
      {
        "type": "allergy",
        "title": "Angioedema (ต้อง Washout 36 ชม.!)",
        "desc": "ห้ามเริ่มภายใน 36 ชม. หลังหยุด ACEi เพราะ Bradykinin จะพุ่งจน Angioedema ถึงตาย!"
      },
      {
        "type": "gauge",
        "title": "Hypotension & BNP ปลอมสูง",
        "desc": "ความดันตกง่ายกว่า ACEi · และค่า BNP จะสูงขึ้นเองจากยา ต้องติดตามด้วย NT-proBNP แทน!"
      }
    ],
    "kills": [
      "HFrEF (NYHA II–IV — ลดอัตราตายเหนือกว่า Enalapril!)"
    ],
    "traps": [
      "กับดักข้อสอบ: ต้องเว้น 36 ชม. หลังหยุด ACEi ก่อนเริ่ม ARNI",
      "ห้ามดู BNP ติดตามอาการ (ให้ดู NT-proBNP แทน!)"
    ],
    "pk": "PO BID · ระวังความดันตกและ K⁺ สูง",
    "pearls": "จำ 2 จุดออกสอบ ARNI: Washout 36 ชม. หลัง ACEi + ติดตามด้วย NT-proBNP (ไม่ใช่ BNP)!"
  },
  {
    "id": "cvs-amlodipine",
    "name": "Amlodipine (DHP CCB)",
    "shortName": "Amlodipine",
    "aliases": [
      "amlodipine",
      "dhp",
      "ccb"
    ],
    "nickname": "โล่ขยายหลอดเลือดแดง (ข้อเท้าบวม · ปลอดภัยในหืด/คนท้อง)",
    "pkmRef": "Shieldon",
    "pkmDex": 410,
    "pkmJa": "タテトプス",
    "group": "cvs",
    "mech": "Dihydropyridine CCB (L-type Ca²⁺)",
    "mechBrief": "บล็อกช่อง Ca²⁺ ที่หลอดเลือดแดงส่วนปลายเป็นหลัก → หลอดเลือดคลายตัว ลด BP",
    "evoChain": "cvs_ccb",
    "evoStage": 1,
    "evoLabel": "DHP CCB (Long)",
    "accent": "#f59e0b",
    "secondary": "#475569",
    "partner": "จับคู่ ACEi/ARB ช่วยลดอาการข้อเท้าบวมได้ดีมาก!",
    "emblems": [
      {
        "type": "gauge",
        "title": "Peripheral Ankle Edema & Flushing",
        "desc": "ขยายหลอดเลือดขาเข้ามากกว่าขาออก → ข้อเท้าบวม (ไม่ตอบสนองต่อยาขับปัสสาวะ แต่ลดได้เมื่อเสริม ACEi/ARB)"
      },
      {
        "type": "tooth",
        "title": "Gingival Hyperplasia",
        "desc": "เหงือกบวมหนาได้เหมือน Phenytoin และ Cyclosporine"
      }
    ],
    "kills": [
      "Hypertension (1st-line เด่นในผู้สูงอายุ)",
      "Stable Angina / Vasospastic Angina"
    ],
    "traps": [
      "ข้อเท้าบวมจาก Amlodipine ไม่ใช่ภาวะน้ำเกิน (อย่าเพิ่งอัด Furosemide!)"
    ],
    "pk": "t½ ยาวมาก (30–50 ชม.) กิน OD ไม่ค่อยเกิด Reflex tachycardia",
    "pearls": "Amlodipine ข้อเท้าบวม → แก้ด้วยการลดโดสหรือเสริม ACEi/ARB (ช่วยขยาย Venule ระบายน้ำ)!"
  },
  {
    "id": "cvs-nifedipine",
    "name": "Nifedipine (DHP CCB)",
    "shortName": "Nifedipine",
    "aliases": [
      "nifedipine"
    ],
    "nickname": "โล่เหล็กขยายหลอดเลือดแรง (HTN คนท้อง & Raynaud)",
    "pkmRef": "Bastiodon",
    "pkmDex": 411,
    "pkmJa": "トリデプス",
    "group": "cvs",
    "mech": "Dihydropyridine CCB",
    "mechBrief": "ขยายหลอดเลือดแดงแรงมาก ลดความต้านทานหลอดเลือด (SVR)",
    "evoChain": "cvs_ccb",
    "evoStage": 2,
    "evoLabel": "DHP · Preg/Raynaud",
    "accent": "#d97706",
    "secondary": "#334155",
    "partner": "ใช้แบบ Extended-Release (ER) เพื่อลด Reflex tachycardia",
    "emblems": [
      {
        "type": "heart",
        "title": "Reflex Tachycardia",
        "desc": "ความดันตกเร็วกระตุ้น Sympathetic → หัวใจเต้นเร็ว (ห้ามใช้แบบอมใต้ลิ้นใน HTN crisis!)"
      },
      {
        "type": "gauge",
        "title": "Flushing / Headache / Ankle Edema",
        "desc": "หน้าแดง ปวดหัว และข้อเท้าบวม"
      }
    ],
    "kills": [
      "Hypertension in Pregnancy (1st-line ร่วมกับ Labetalol/Methyldopa)",
      "Raynaud Phenomenon (DOC!)",
      "Tocolysis"
    ],
    "traps": [
      "ห้ามอม Nifedipine immediate-release ใต้ลิ้น (ความดันตกวูบจน Stroke/MI!)"
    ],
    "pk": "PO Extended-Release · Metabolize ผ่าน CYP3A4",
    "pearls": "Nifedipine ER = 1 ใน 3 ยาหลักความดันสูงในคนท้อง + DOC ของ Raynaud phenomenon!"
  },
  {
    "id": "cvs-diltiazem",
    "name": "Diltiazem (Non-DHP CCB)",
    "shortName": "Diltiazem",
    "aliases": [
      "diltiazem"
    ],
    "nickname": "เบรก AV Node คุมชีพจร AF (ห้ามใช้ใน HFrEF!)",
    "pkmRef": "Cranidos",
    "pkmDex": 408,
    "pkmJa": "ズガイドス",
    "group": "cvs",
    "mech": "Non-DHP CCB (Benzothiazepine)",
    "mechBrief": "บล็อกช่อง Ca²⁺ ทั้งที่หัวใจ (SA/AV node) และหลอดเลือด → ลด HR และ BP",
    "evoChain": "cvs_ccb",
    "evoStage": 3,
    "evoLabel": "Non-DHP · Rate",
    "accent": "#38bdf8",
    "secondary": "#64748b",
    "partner": "เหมาะคุม Rate AF ในคนไข้ที่มีโรคหอบหืด (ใช้ β-blocker ไม่ได้)",
    "emblems": [
      {
        "type": "heart",
        "title": "AV Block / Bradycardia / แย่ลงใน HFrEF",
        "desc": "กดแรงบีบหัวใจ (Negative inotrope) → ห้ามใช้ใน HFrEF และห้ามคู่ β-blocker เสี่ยง AV block!"
      },
      {
        "type": "cyp",
        "title": "CYP3A4 Inhibitor",
        "desc": "ยับยั้ง CYP3A4 เพิ่มระดับ Statins/CNI/DOACs"
      }
    ],
    "kills": [
      "Rate Control ใน Atrial Fibrillation / Flutter (EF ปกติ)",
      "Stable / Vasospastic Angina",
      "HTN"
    ],
    "traps": [
      "ห้ามใช้ใน HFrEF (EF ≤40%) และ WPW with AF!",
      "ระวังใช้คู่ β-blocker เกิด Complete Heart Block"
    ],
    "pk": "IV (คุม Rate AF ฉุกเฉิน) / PO · CYP3A4 Inhibitor",
    "pearls": "Diltiazem/Verapamil ห้ามใช้ใน HFrEF (กดแรงบีบหัวใจ) แต่ดีมากในคนไข้ AF + Asthma!"
  },
  {
    "id": "cvs-verapamil",
    "name": "Verapamil (Non-DHP CCB)",
    "shortName": "Verapamil",
    "aliases": [
      "verapamil"
    ],
    "nickname": "จอมเบรกหัวใจสุดแกร่ง (ท้องผูกเด่น + ป้องกัน Cluster Headache)",
    "pkmRef": "Rampardos",
    "pkmDex": 409,
    "pkmJa": "ラムパルド",
    "group": "cvs",
    "mech": "Non-DHP CCB (Phenylalkylamine)",
    "mechBrief": "ออกฤทธิ์กด SA/AV node และกล้ามเนื้อหัวใจแรงที่สุดในกลุ่ม CCB",
    "evoChain": "cvs_ccb",
    "evoStage": 4,
    "evoLabel": "Non-DHP · Cardiac",
    "accent": "#1d4ed8",
    "secondary": "#475569",
    "partner": "ห้ามใช้คู่ Digoxin โดยไม่ลดโดส (Verapamil บล็อก P-gp ทำ Digoxin พุ่งเป็นพิษ!)",
    "emblems": [
      {
        "type": "gut",
        "title": "Constipation (เด่นมาก!)",
        "desc": "บล็อกช่อง Ca²⁺ ที่กล้ามเนื้อเรียบลำไส้ → ท้องผูกเป็นผลข้างเคียงคลาสสิก"
      },
      {
        "type": "heart",
        "title": "AV Block / HFrEF Contraindication",
        "desc": "กดแรงบีบหัวใจและ AV conduction แรงมาก ห้ามใช้ใน HFrEF"
      },
      {
        "type": "cyp",
        "title": "CYP3A4 & P-gp Inhibitor",
        "desc": "ดันระดับ Digoxin พุ่ง + ทำให้ Prolactin สูงได้"
      }
    ],
    "kills": [
      "Cluster Headache Prophylaxis (DOC!)",
      "SVT / AF Rate Control",
      "Hypertrophic Cardiomyopathy (HCM)"
    ],
    "traps": [
      "ท้องผูก (Constipation) + Hyperprolactinemia + ดัน Digoxin เป็นพิษ!"
    ],
    "pk": "PO/IV · High first-pass hepatic metabolism",
    "pearls": "จำ Verapamil 3 คำ: ท้องผูก (Constipation) + Cluster headache prophylaxis + ดัน Digoxin พุ่ง!"
  },
  {
    "id": "cvs-propranolol",
    "name": "Propranolol (Non-Sel β-Blocker)",
    "shortName": "Propranolol",
    "aliases": [
      "propranolol",
      "beta blocker"
    ],
    "nickname": "จิ้งจอกดำบล็อก β1+β2 (ไทรอยด์ · มือสั่น · Varices · ห้ามหืด!)",
    "pkmRef": "Zorua",
    "pkmDex": 570,
    "pkmJa": "ゾロア",
    "group": "cvs",
    "mech": "Non-Selective β1/β2 Blocker (Lipophilic)",
    "mechBrief": "บล็อกทั้ง β1 (ลด HR/BP) และ β2 (หดหลอดลม/ลดสั่น) + ยับยั้งเปลี่ยน T4→T3",
    "evoChain": "cvs_bb",
    "evoStage": 1,
    "evoLabel": "Non-Selective",
    "accent": "#475569",
    "secondary": "#f43f5e",
    "partner": "ยาหลักใน Thyroid Storm (คุมใจสั่น + ลด T4→T3)",
    "emblems": [
      {
        "type": "lungs",
        "title": "Bronchospasm (ห้ามใน Asthma!)",
        "desc": "บล็อก β2 ที่หลอดลม → หอบหืดกำเริบรุนแรง ห้ามใช้ใน Asthma/COPD!"
      },
      {
        "type": "heart",
        "title": "Bradycardia & Mask Hypoglycemia",
        "desc": "ซ่อนอาการใจสั่นจากน้ำตาลต่ำในคนไข้ DM (เหลือแต่เหงื่อออก!)"
      }
    ],
    "kills": [
      "Thyroid Storm (ลด HR + ยับยั้ง T4→T3)",
      "Essential Tremor (DOC!)",
      "Portal HTN / Variceal Bleeding Prophylaxis",
      "Migraine & Performance Anxiety"
    ],
    "traps": [
      "ห้ามใช้ใน Asthma (บล็อก β2)",
      "ซ่อนอาการ Hypoglycemia ใน DM (แต่ไม่ซ่อนเหงื่อออกเพราะเหงื่อเป็น Cholinergic M3!)"
    ],
    "pk": "ละลายในไขมันสูง (เข้า CNS ดี → ฝันร้าย/ซึมเศร้าได้)",
    "pearls": "Propranolol ออกสอบ 4 เรื่อง: Thyroid storm + Essential tremor + Varices + ห้ามใน Asthma!"
  },
  {
    "id": "cvs-metoprolol",
    "name": "Metoprolol (β1-Selective)",
    "shortName": "Metoprolol",
    "aliases": [
      "metoprolol",
      "atenolol"
    ],
    "nickname": "จิ้งจอกเงาบล็อก β1 (HFrEF · Post-MI · คุม Rate AF)",
    "pkmRef": "Zoroark",
    "pkmDex": 571,
    "pkmJa": "ゾロアーク",
    "group": "cvs",
    "mech": "Cardioselective β1-Blocker",
    "mechBrief": "เลือกบล็อก β1 ที่หัวใจและไต (ลด HR, ลดแรงบีบ, ลด Renin) กวน β2 ปอดน้อยกว่า",
    "evoChain": "cvs_bb",
    "evoStage": 2,
    "evoLabel": "β1-Selective",
    "accent": "#dc2626",
    "secondary": "#1e293b",
    "partner": "Metoprolol Succinate (ER) เป็น 1 ใน 3 β-blocker ที่ลดอัตราตายใน HFrEF!",
    "emblems": [
      {
        "type": "heart",
        "title": "Bradycardia / AV Block / Acute Decomp HF",
        "desc": "ห้ามเริ่มตอนน้ำท่วมปอดเฉียบพลัน (รอให้แห้งก่อนค่อยเริ่มโดสต่ำ!)"
      },
      {
        "type": "neuropsych",
        "title": "Fatigue / Erectile Dysfunction",
        "desc": "อ่อนเพลีย และห้ามหยุดยากะทันหัน (Rebound tachycardia/angina)"
      }
    ],
    "kills": [
      "HFrEF (Metoprolol succinate)",
      "Post-MI / ACS (ลดอัตราตาย)",
      "AF Rate Control & Stable Angina"
    ],
    "traps": [
      "ห้ามเริ่ม β-blocker ตอน Acute Decompensated HF ที่ยังมีน้ำท่วมปอด/ช็อก!"
    ],
    "pk": "Metabolize ผ่าน CYP2D6 · ห้ามหยุดกะทันหัน",
    "pearls": "จำ 3 β-blocker ลดตายใน HFrEF: Metoprolol succinate · Bisoprolol · Carvedilol (MBC)!"
  },
  {
    "id": "cvs-bisoprolol",
    "name": "Bisoprolol (High β1-Selective)",
    "shortName": "Bisoprolol",
    "aliases": [
      "bisoprolol"
    ],
    "nickname": "หมาป่าหิน β1 แม่นยำสุด (เสาหลัก HFrEF · ปลอดภัยใน COPD)",
    "pkmRef": "Rockruff",
    "pkmDex": 744,
    "pkmJa": "イワンコ",
    "group": "cvs",
    "mech": "Highly Selective β1-Blocker",
    "mechBrief": "จับตัวรับ β1 จำเพาะสูงมาก กวนหลอดลม β2 น้อยที่สุด",
    "evoChain": "cvs_bb",
    "evoStage": 3,
    "evoLabel": "High β1 · HFrEF",
    "accent": "#d97706",
    "secondary": "#fef3c7",
    "partner": "1 ใน 3 β-blocker ลดอัตราตายใน HFrEF (MBC)",
    "emblems": [
      {
        "type": "heart",
        "title": "Bradycardia / Hypotension",
        "desc": "ค่อย ๆ ไต่โดสช้า ๆ ในคนไข้ HFrEF"
      },
      {
        "type": "kidney",
        "title": "ขับ 50% ไต / 50% ตับ",
        "desc": "สมดุล 2 ทาง ปรับโดสเมื่อไตหรือตับเสื่อมรุนแรง"
      }
    ],
    "kills": [
      "HFrEF (GDMT ลดอัตราตาย)",
      "Stable Angina",
      "AF Rate Control (ปลอดภัยใน COPD)"
    ],
    "traps": [
      "แม้จะเลือก β1 สูง แต่ถ้าโดสสูงมากก็ยังจับ β2 ได้ (ระวังใน Asthma รุนแรง)"
    ],
    "pk": "PO OD · Half-life ยาว 10–12 ชม.",
    "pearls": "Bisoprolol = β1-selective สูงสุด ใช้ในคนไข้ HFrEF/AF ที่มี COPD ร่วมได้ดีมาก"
  },
  {
    "id": "cvs-carvedilol",
    "name": "Carvedilol (α1 + β1/β2 Blocker)",
    "shortName": "Carvedilol",
    "aliases": [
      "carvedilol"
    ],
    "nickname": "หมาป่าสองคม α1+β (HFrEF + ลดความดันพอร์ทัลตับแข็ง!)",
    "pkmRef": "Lycanroc",
    "pkmDex": 745,
    "pkmJa": "ルガルガン",
    "group": "cvs",
    "mech": "Non-Selective β + α1-Blocker",
    "mechBrief": "บล็อก β1/β2 ลด HR และบล็อก α1 ช่วยขยายหลอดเลือดลด Afterload + ลดความดันพอร์ทัล",
    "evoChain": "cvs_bb",
    "evoStage": 4,
    "evoLabel": "α1 + β · HFrEF",
    "accent": "#ea580c",
    "secondary": "#fef3c7",
    "partner": "ตัวเลือกอันดับ 1 ใน Portal HTN (ลด HVPG ดีกว่า Propranolol) และ HFrEF!",
    "emblems": [
      {
        "type": "gauge",
        "title": "Orthostatic Hypotension",
        "desc": "ฤทธิ์บล็อก α1 ทำให้หน้ามืดเวลาลุกยืน (ควรกินพร้อมอาหาร)"
      },
      {
        "type": "lungs",
        "title": "Bronchospasm (บล็อก β2)",
        "desc": "เลี่ยงใน Asthma"
      }
    ],
    "kills": [
      "HFrEF (ลดอัตราตายในกลุ่ม MBC)",
      "Portal Hypertension / Variceal Prophylaxis (เหนือกว่า Propranolol!)"
    ],
    "traps": [
      "กินพร้อมอาหารเพื่อชะลอการดูดซึมและลดหน้ามืดจาก α1 block"
    ],
    "pk": "PO BID พร้อมอาหาร · ขับทางตับ",
    "pearls": "Carvedilol = α1 + β blocker เด่น 2 งานใหญ่: HFrEF และ Portal HTN ในคนไข้ตับแข็ง!"
  },
  {
    "id": "cvs-labetalol",
    "name": "Labetalol (α1 + β Blocker IV/PO)",
    "shortName": "Labetalol",
    "aliases": [
      "labetalol"
    ],
    "nickname": "ผู้พิทักษ์ความดันสูงในคนท้อง & Aortic Dissection!",
    "pkmRef": "Poochyena",
    "pkmDex": 261,
    "pkmJa": "ポチエナ",
    "group": "cvs",
    "mech": "Combined α1 + β1/β2 Blocker",
    "mechBrief": "ลดทั้งความดันโลหิต (α1) และอัตราการเต้นหัวใจ (β1) โดยไม่ลดเลือดไปเลี้ยงรก",
    "evoChain": "cvs_bb",
    "evoStage": 5,
    "evoLabel": "Preg HTN / Dissection",
    "accent": "#64748b",
    "secondary": "#1e293b",
    "partner": "1st-line ใน Preeclampsia ความดันวิกฤต (คู่ Hydralazine/Nifedipine)",
    "emblems": [
      {
        "type": "heart",
        "title": "Bradycardia / Hypotension",
        "desc": "ระวัง HR ต่ำและห้ามใช้ใน Asthma / Decompensated HF"
      },
      {
        "type": "liver",
        "title": "Hepatotoxicity (พบน้อย)",
        "desc": "ระวังตับอักเสบในคนไข้ที่ใช้ระยะยาว"
      }
    ],
    "kills": [
      "Severe HTN in Pregnancy / Preeclampsia (IV/PO DOC!)",
      "Acute Aortic Dissection (ลด Shear stress & HR!)"
    ],
    "traps": [
      "ห้ามใช้ในคนไข้ Asthma (มีฤทธิ์บล็อก β2 → เปลี่ยนเป็น Nicardipine/Hydralazine)"
    ],
    "pk": "IV Bolus/Infusion หรือ PO · ออกฤทธิ์เร็ว",
    "pearls": "จำ Labetalol 2 เคสฉุกเฉิน: Preeclampsia BP ≥160/110 + Acute Aortic Dissection!"
  },
  {
    "id": "cvs-hydralazine",
    "name": "Hydralazine (Arteriolar Vasodilator)",
    "shortName": "Hydralazine",
    "aliases": [
      "hydralazine"
    ],
    "nickname": "ขยายหลอดเลือดแดง (คนท้องปลอดภัย · ระวัง Drug-Induced Lupus!)",
    "pkmRef": "Mightyena",
    "pkmDex": 262,
    "pkmJa": "グラエナ",
    "group": "cvs",
    "mech": "Direct Arteriolar Vasodilator",
    "mechBrief": "เพิ่ม cGMP ในกล้ามเนื้อเรียบหลอดเลือดแดง → ขยายหลอดเลือดแดงลด Afterload",
    "evoChain": "cvs_vaso",
    "evoStage": 1,
    "evoLabel": "Direct Arteriolar",
    "accent": "#334155",
    "secondary": "#ef4444",
    "partner": "จับคู่ Isosorbide dinitrate (ISDN) ลดอัตราตายใน HFrEF เมื่อใช้ ACEi/ARB ไม่ได้",
    "emblems": [
      {
        "type": "allergy",
        "title": "Drug-Induced Lupus (Anti-histone Ab!)",
        "desc": "ปวดข้อ ผื่น ไข้ เยื่อหุ้มปอดอักเสบ ตรวจเจอ Anti-histone antibody (พบใน Slow acetylator)"
      },
      {
        "type": "heart",
        "title": "Reflex Tachycardia / Angina",
        "desc": "ความดันตกกระตุ้นหัวใจเต้นเร็ว (มักให้คู่ β-blocker)"
      }
    ],
    "kills": [
      "Severe HTN in Pregnancy / Preeclampsia (IV)",
      "HFrEF (คู่กับ ISDN กรณีทน ACEi/ARB ไม่ได้หรือไตวาย)"
    ],
    "traps": [
      "ข้อสอบชอบออก: ยาที่ทำให้เกิด Drug-induced Lupus (HIP: Hydralazine, INH, Procainamide)"
    ],
    "pk": "Acetylation ที่ตับ (Slow acetylator เสี่ยง Lupus สูง)",
    "pearls": "Hydralazine = ขยาย Arterioles เด่น → ปลอดภัยในคนท้อง แต่จำ Anti-histone Ab (Drug-induced Lupus)!"
  },
  {
    "id": "cvs-methyldopa",
    "name": "Methyldopa (Central α2 Agonist)",
    "shortName": "Methyldopa",
    "aliases": [
      "methyldopa",
      "clonidine"
    ],
    "nickname": "ผู้คุมสมองลด Sympathetic (ปลอดภัยสุดในคนท้อง · ระวัง Coombs+)",
    "pkmRef": "Absol",
    "pkmDex": 359,
    "pkmJa": "アブソル",
    "group": "cvs",
    "mech": "Central α2-Adrenergic Agonist",
    "mechBrief": "เปลี่ยนเป็น α-methylnorepinephrine กระตุ้น α2 ในก้านสมอง → ลด Sympathetic outflow",
    "evoChain": "cvs_vaso",
    "evoStage": 2,
    "evoLabel": "Central α2",
    "accent": "#f8fafc",
    "secondary": "#1e293b",
    "partner": "ยาคลาสสิกสำหรับ Chronic Hypertension in Pregnancy",
    "emblems": [
      {
        "type": "blood",
        "title": "Direct Coombs+ Hemolytic Anemia",
        "desc": "กระตุ้นสร้างแอนติบอดีต่อเม็ดเลือดแดง (Warm AIHA · Coombs test positive!)"
      },
      {
        "type": "sedation",
        "title": "Sedation & Hepatotoxicity",
        "desc": "ง่วงซึม ปากแห้ง และอาจทำให้ตับอักเสบ"
      }
    ],
    "kills": [
      "Hypertension in Pregnancy (ปลอดภัยต่อทารกสูงมาก)"
    ],
    "traps": [
      "Direct Coombs+ Hemolytic anemia เป็นกับดักคลาสสิกของ Methyldopa!"
    ],
    "pk": "PO BID-TID · Prodrug ที่ต้องเข้าสมองไปเปลี่ยนรูป",
    "pearls": "จำคนท้องความดันสูง: \"Hypertensive Moms Love Nifedipine\" (Hydralazine, Methyldopa, Labetalol, Nifedipine)!"
  },
  {
    "id": "cvs-prazosin",
    "name": "Prazosin / Doxazosin (α1 Blocker)",
    "shortName": "Prazosin",
    "aliases": [
      "prazosin",
      "doxazosin",
      "terazosin",
      "tamsulosin"
    ],
    "nickname": "คลายหลอดเลือด & ต่อมลูกหมาก (กินก่อนนอนกันหน้ามืดโดสแรก!)",
    "pkmRef": "Nidorino",
    "pkmDex": 33,
    "pkmJa": "ニドリーノ",
    "group": "cvs",
    "mech": "Selective α1-Adrenergic Blocker",
    "mechBrief": "บล็อก α1 ที่หลอดเลือด (ลด BP) และกล้ามเนื้อเรียบต่อมลูกหมาก/คอปัสสาวะ (ฉี่คล่องขึ้น)",
    "evoChain": "cvs_vaso",
    "evoStage": 3,
    "evoLabel": "α1 Blocker",
    "accent": "#a855f7",
    "secondary": "#e9d5ff",
    "partner": "Tamsulosin เลือก α1A ที่ต่อมลูกหมากโดยเฉพาะ → ความดันไม่ตก!",
    "emblems": [
      {
        "type": "gauge",
        "title": "First-Dose Orthostatic Hypotension",
        "desc": "หน้ามืดเป็นลมตอนลุกยืนหลังกินเม็ดแรก → ต้องให้กินก่อนนอน (HS) เสมอ!"
      },
      {
        "type": "sedation",
        "title": "Dizziness / Headache",
        "desc": "เวียนศีรษะ อ่อนเพลีย"
      }
    ],
    "kills": [
      "BPH + Hypertension (ยิงปืนนัดเดียวได้นกสองตัว)",
      "PTSD Nightmares (Prazosin!)"
    ],
    "traps": [
      "ห้ามให้กินตอนเช้าเม็ดแรก (เสี่ยงเป็นลมล้มฟาด!) · ถ้าเป็น BPH อย่างเดียวเลือก Tamsulosin"
    ],
    "pk": "PO ก่อนนอน (Bedtime) · ขับทางตับ",
    "pearls": "Prazosin = First-dose syncope (กินก่อนนอน!) + ออกสอบจิตเวชเรื่องรักษาฝันร้าย PTSD!"
  },
  {
    "id": "cvs-ntg",
    "name": "Nitroglycerin / ISDN (Nitrates)",
    "shortName": "Nitroglycerin",
    "aliases": [
      "ntg",
      "nitroglycerin",
      "isdn",
      "isosorbide"
    ],
    "nickname": "หมูเพลิงขยายหลอดเลือดดำ (ห้ามคู่ Sildenafil! · ต้องมีช่วงพักยา)",
    "pkmRef": "Tepig",
    "pkmDex": 498,
    "pkmJa": "ポカブ",
    "group": "cvs",
    "mech": "Organic Nitrate (NO Donor → ↑cGMP)",
    "mechBrief": "ปล่อย Nitric Oxide → เพิ่ม cGMP → ขยายหลอดเลือดดำ (Venodilation เด่น ลด Preload/O₂ demand)",
    "evoChain": "cvs_vaso",
    "evoStage": 4,
    "evoLabel": "Venodilator",
    "accent": "#f97316",
    "secondary": "#fde047",
    "partner": "ต้องเว้น Nitrate-free interval 8–12 ชม./วัน เพื่อป้องกันยาด้าน (Tolerance)",
    "emblems": [
      {
        "type": "gauge",
        "title": "Severe Hypotension (ห้ามคู่ Sildenafil!)",
        "desc": "ใช้คู่ PDE-5 inhibitor (Sildenafil/Tadalafil) → cGMP พุ่งจนช็อกถึงตาย! และห้ามใน RV Infarction!"
      },
      {
        "type": "lightning",
        "title": "Throbbing Headache & Reflex Tachycardia",
        "desc": "ปวดหัวตุบ ๆ หน้าแดง และหัวใจเต้นเร็ว (มักใช้คู่ β-blocker)"
      }
    ],
    "kills": [
      "Acute Angina (NTG อมใต้ลิ้น)",
      "ACS / Acute Pulmonary Edema (NTG IV)",
      "HFrEF (ISDN + Hydralazine)"
    ],
    "traps": [
      "ห้ามเด็ดขาดใน 2 กรณี: ① กิน Sildenafil/PDE-5i ภายใน 24–48 ชม. ② Inferior MI ที่ลามเข้า RV Infarction!"
    ],
    "pk": "SL ออกฤทธิ์ใน 1–3 นาที · High first-pass (จึงต้องอมใต้ลิ้น/แปะ/IV)",
    "pearls": "NTG ลด Preload เด่นสุด — จำข้อห้ามตายตัว: PDE-5i (Sildenafil) และ RV Infarction!"
  },
  {
    "id": "cvs-nitroprusside",
    "name": "Sodium Nitroprusside (IV Crisis)",
    "shortName": "Nitroprusside",
    "aliases": [
      "nitroprusside"
    ],
    "nickname": "หมูป่าเพลิงลดความดันวิกฤต (ระวังพิษ Cyanide!)",
    "pkmRef": "Emboar",
    "pkmDex": 500,
    "pkmJa": "エンブオー",
    "group": "cvs",
    "mech": "Direct NO Donor (Arterial + Venous)",
    "mechBrief": "ขยายทั้งหลอดเลือดแดงและดำทันทีผ่าน NO → ลดทั้ง Preload & Afterload ภายในวินาที",
    "evoChain": "cvs_vaso",
    "evoStage": 5,
    "evoLabel": "HTN Emergency",
    "accent": "#dc2626",
    "secondary": "#fbbf24",
    "partner": "ป้องกัน/แก้พิษ Cyanide ด้วย Hydroxocobalamin หรือ Sodium thiosulfate",
    "emblems": [
      {
        "type": "blood",
        "title": "Cyanide Toxicity (Lactic Acidosis!)",
        "desc": "ใช้โดสสูง/นานเกิน 24–48 ชม. หรือไตวาย → ปล่อย Cyanide ทำลาย ETC เกิด Lactic acidosis & สับสน!"
      },
      {
        "type": "gauge",
        "title": "Severe Hypotension (ต้องห่อฟอยล์กันแสง)",
        "desc": "ไวต่อแสง (สลายตัว) และต้องวัด Arterial line ใกล้ชิด"
      }
    ],
    "kills": [
      "Hypertensive Emergency (ลด BP ทันทีทุกวินาที)",
      "Acute Aortic Dissection (ต้องให้ β-blocker ก่อน!)"
    ],
    "traps": [
      "พิษ Cyanide เมื่อให้ต่อเนื่องนาน/โดสสูง · ห้ามให้ก่อน β-blocker ใน Aortic dissection (Reflex tachy ทำให้ผนังฉีกเพิ่ม!)"
    ],
    "pk": "IV infusion ออกฤทธิ์ทันที หมดฤทธิ์ใน 1–2 นาทีหลังหยุด",
    "pearls": "Nitroprusside = ปล่อย NO + Cyanide! เจอ Lactic acidosis ระหว่างหยดยา → พิษ Cyanide!"
  },
  {
    "id": "cvs-amiodarone",
    "name": "Amiodarone (Class III Antiarrhythmic)",
    "shortName": "Amiodarone",
    "aliases": [
      "amiodarone",
      "class 3"
    ],
    "nickname": "ผีเสื้อเพลิงคุมหัวใจเต้นผิดจังหวะ (พิษรอบตัว: ปอด-ไทรอยด์-ตับ-ตา!)",
    "pkmRef": "Volcarona",
    "pkmDex": 637,
    "pkmJa": "ウルガモス",
    "group": "cvs",
    "mech": "Class III (K⁺ Channel Blocker · มีฤทธิ์ครบ I–IV)",
    "mechBrief": "ยืด Action Potential & QT interval (แต่เสี่ยง Torsades ต่ำกว่า Class III ตัวอื่น!)",
    "evoChain": "cvs_arr",
    "evoStage": 1,
    "evoLabel": "Class III Master",
    "accent": "#f97316",
    "secondary": "#38bdf8",
    "partner": "ตรวจ PFT + TFT + LFT ก่อนเริ่มยาและติดตามสม่ำเสมอ",
    "emblems": [
      {
        "type": "lungs",
        "title": "Pulmonary Fibrosis (อันตรายถึงตายสุด!)",
        "desc": "พังผืดในปอด (Restrictive lung) เป็นพิษที่รุนแรงที่สุดของ Amiodarone"
      },
      {
        "type": "thermo",
        "title": "Hypo / Hyperthyroidism (40% Iodine!)",
        "desc": "มีไอโอดีนสูงมาก ทำให้เกิดได้ทั้ง Hypothyroid (Wolff-Chaikoff) และ Hyperthyroid (Jod-Basedow)"
      },
      {
        "type": "eye",
        "title": "Corneal Microdeposits & Blue-Gray Skin",
        "desc": "ตะกอนกระจกตา ผิวสีเทา-น้ำเงินเมื่อโดนแดด และตับอักเสบ + ยับยั้ง CYP/P-gp (ลดโดส Warfarin/Digoxin!)"
      }
    ],
    "kills": [
      "VT / VF (ACLS Cardiac Arrest)",
      "Atrial Fibrillation Rhythm Control (ใช้ได้แม้ใน HFrEF!)"
    ],
    "traps": [
      "กับดักข้อสอบ: ยืด QT แต่เกิด Torsades น้อยมาก! และห้ามลืมลดโดส Warfarin/Digoxin 30–50%"
    ],
    "pk": "ละลายไขมันสูงมาก · t½ ยาว 40–60 วัน! · CYP & P-gp Inhibitor",
    "pearls": "Amiodarone = \"Check PFT, LFT, TFT!\" · ปอดพังอันตรายสุด + มีไอโอดีนทำไทรอยด์พังได้ทั้งต่ำและสูง!"
  },
  {
    "id": "cvs-adenosine",
    "name": "Adenosine (AV Node Reset)",
    "shortName": "Adenosine",
    "aliases": [
      "adenosine",
      "svt",
      "psvt"
    ],
    "nickname": "นินจาความเร็วแสงหยุด PSVT ใน 10 วินาที!",
    "pkmRef": "Ninjask",
    "pkmDex": 291,
    "pkmJa": "テッカニン",
    "group": "cvs",
    "mech": "Purinergic A1 Agonist (↑K⁺ efflux → Hyperpolarize AV node)",
    "mechBrief": "เปิดช่อง K⁺ และปิดช่อง Ca²⁺ ที่ AV node → หยุดการนำไฟฟ้าชั่วคราว (รีเซ็ตวงจร Reentry)",
    "evoChain": "cvs_arr",
    "evoStage": 2,
    "evoLabel": "SVT 1st-Line",
    "accent": "#facc15",
    "secondary": "#1e293b",
    "partner": "ฉีด IV Push เร็วที่สุด + ตามด้วย NSS Flush ทันที (t½ < 10 วินาที!)",
    "emblems": [
      {
        "type": "heart",
        "title": "Transient Asystole & Sense of Impending Doom",
        "desc": "หัวใจหยุดเต้น 2–5 วินาที หน้าแดง แน่นหน้าอก รู้สึกเหมือนจะตาย (แต่หายในไม่กี่วินาที)"
      },
      {
        "type": "lungs",
        "title": "Bronchospasm (ระวังใน Asthma)",
        "desc": "กระตุ้นหลอดลมหดเกร็งได้ · และ Theophylline/Caffeine บล็อกฤทธิ์ Adenosine!"
      }
    ],
    "kills": [
      "PSVT / AVNRT / AVRT (1st-line หลัง Vagal maneuver ไม่ได้ผล!)"
    ],
    "traps": [
      "Caffeine และ Theophylline ต้านฤทธิ์ Adenosine! · ห้ามใช้ใน Irregular wide-complex (WPW + AF)"
    ],
    "pk": "t½ < 10 วินาที (ถูกเม็ดเลือดแดงเก็บกลับทันที) → ต้องฉีด Rapid IV push + Flush!",
    "pearls": "Adenosine 6 mg → 12 mg Rapid IV push: รีเซ็ต PSVT ใน 10 วิ · โดน Theophylline/Caffeine บล็อกได้!"
  },
  {
    "id": "cvs-digoxin",
    "name": "Digoxin (Cardiac Glycoside)",
    "shortName": "Digoxin",
    "aliases": [
      "digoxin",
      "digitalis"
    ],
    "nickname": "มังกรสมุทรบีบหัวใจ (ตาเห็นวงเหลือง · พิษพุ่งเมื่อ K⁺ ต่ำ!)",
    "pkmRef": "Gyarados",
    "pkmDex": 130,
    "pkmJa": "ギャラドス",
    "group": "cvs",
    "mech": "Na⁺/K⁺-ATPase Inhibitor (+ ↑Vagal Tone)",
    "mechBrief": "ยับยั้ง Na⁺/K⁺ pump → Na⁺ ในเซลล์สูง → NCX ขับ Ca²⁺ ออกน้อยลง → หัวใจบีบแรงขึ้น + กด AV node",
    "evoChain": "cvs_arr",
    "evoStage": 3,
    "evoLabel": "Inotrope / Rate",
    "accent": "#0284c7",
    "secondary": "#fef08a",
    "partner": "แก้พิษ Digoxin รุนแรงด้วย Digoxin Immune Fab (แอนติบอดีจับยา) + แก้ K⁺/Mg²⁺",
    "emblems": [
      {
        "type": "eye",
        "title": "Xanthopsia (เห็นภาพสีเหลือง-เขียว)",
        "desc": "อาการคลาสสิกของ Digoxin toxicity ร่วมกับคลื่นไส้ อาเจียน เบื่ออาหาร สับสน"
      },
      {
        "type": "potassium",
        "title": "Hypokalemia ทำให้พิษพุ่ง! (แย่งจับที่เดียวกัน)",
        "desc": "Digoxin แย่งจับตำแหน่ง K⁺ บน Na⁺/K⁺ pump → ถ้า K⁺ ต่ำ (เช่น กิน Furosemide) ยาจะจับแน่นจนเป็นพิษ!"
      },
      {
        "type": "heart",
        "title": "Arrhythmias (Atrial Tachy w/ Block · Bidirectional VT)",
        "desc": "Scooped ST = แค่กินยาอยู่ (ไม่ใช่พิษ) แต่หัวใจเต้นผิดจังหวะ + HyperK⁺ = พิษรุนแรง!"
      }
    ],
    "kills": [
      "AF Rate Control (โดยเฉพาะใน HFrEF)",
      "Symptomatic HFrEF (ลดนอน รพ. แต่ไม่ลดอัตราตาย)"
    ],
    "traps": [
      "Hypokalemia, ไตเสื่อม, Verapamil, Amiodarone ทำให้ Digoxin เป็นพิษ! · ห้ามลืม Antidote = Digoxin Fab"
    ],
    "pk": "ขับทางไตเป็นหลัก · Narrow Therapeutic Index · จับ P-gp",
    "pearls": "Digoxin = เห็นภาพเหลือง (Xanthopsia) + แย่งที่ K⁺ (HypoK⁺ = พิษพุ่ง!) + แก้ด้วย Digoxin Fab!"
  },
  {
    "id": "cvs-flecainide",
    "name": "Flecainide (Class IC Antiarrhythmic)",
    "shortName": "Flecainide",
    "aliases": [
      "flecainide",
      "propafenone",
      "class 1c"
    ],
    "nickname": "แมลงปอความเร็วสูงคุม AF (ห้ามเด็ดขาดในหัวใจขาดเลือด/มีแผลเป็น!)",
    "pkmRef": "Yanmega",
    "pkmDex": 469,
    "pkmJa": "メガヤンマ",
    "group": "cvs",
    "mech": "Class IC (Strong Na⁺ Channel Blocker)",
    "mechBrief": "บล็อกช่อง Na⁺ ช้าสุด (Slow dissociation) → ชะลอ Phase 0 & ขยาย QRS เด่น (Use-dependence)",
    "evoChain": "cvs_arr",
    "evoStage": 4,
    "evoLabel": "Class IC · No CAD",
    "accent": "#15803d",
    "secondary": "#ef4444",
    "partner": "Pill-in-the-pocket สำหรับ AF ในคนไข้ที่โครงสร้างหัวใจปกติ 100%",
    "emblems": [
      {
        "type": "heart",
        "title": "Proarrhythmia (ห้ามใน Post-MI / Structural HD!)",
        "desc": "CAST trial พิสูจน์ว่าเพิ่มอัตราตายเฉียบพลันในคนไข้หลังกล้ามเนื้อหัวใจตาย/หัวใจโต!"
      },
      {
        "type": "lightning",
        "title": "Use-Dependence (หัวใจยิ่งเต้นเร็ว ยิ่งบล็อกแรง)",
        "desc": "QRS กว้างขึ้นมากตอน HR เร็ว"
      }
    ],
    "kills": [
      "Paroxysmal AF Rhythm Control (\"Pill-in-the-pocket\" เฉพาะหัวใจปกติเท่านั้น!)"
    ],
    "traps": [
      "ข้อสอบชอบหลอก: ห้ามใช้ Class IC (Flecainide/Propafenone) ในคนไข้มีประวัติ MI หรือ Structural heart disease!"
    ],
    "pk": "PO · ขับทางตับและไต",
    "pearls": "Flecainide (Class IC) = \"Last resort / Normal heart ONLY\" — ห้ามใช้ใน Post-MI เด็ดขาด!"
  },
  {
    "id": "cvs-ivabradine",
    "name": "Ivabradine (If Funny Channel Blocker)",
    "shortName": "Ivabradine",
    "aliases": [
      "ivabradine"
    ],
    "nickname": "เกราะวิญญาณลดชีพจร SA Node (ไม่ลดความดัน · เห็นแสงแวบ)",
    "pkmRef": "Shedinja",
    "pkmDex": 292,
    "pkmJa": "ヌケニン",
    "group": "cvs",
    "mech": "If (Funny) Current Blocker at SA Node",
    "mechBrief": "บล็อกช่อง Na⁺/K⁺ (If) ที่ SA node เท่านั้น → ลด HR โดยไม่ลดแรงบีบและไม่ลด BP",
    "evoChain": "cvs_arr",
    "evoStage": 5,
    "evoLabel": "SA Node Only",
    "accent": "#d97706",
    "secondary": "#fef08a",
    "partner": "ใช้เสริมใน HFrEF ที่ยัง Sinus rhythm และ HR ≥70 แม้ได้ β-blocker เต็มโดสแล้ว",
    "emblems": [
      {
        "type": "eye",
        "title": "Luminous Phenomena (Phosphenes)",
        "desc": "เห็นแสงสว่างวาบชั่วคราว (เพราะบล็อกช่อง Ih ที่จอประสาทตาด้วย!)"
      },
      {
        "type": "heart",
        "title": "Bradycardia / AF (ใช้ได้เฉพาะ Sinus Rhythm!)",
        "desc": "ไม่ลด HR ในคนไข้ AF เพราะออกฤทธิ์เฉพาะที่ SA node"
      }
    ],
    "kills": [
      "HFrEF ที่ยังเป็น Sinus rhythm และ HR ≥70 bpm ทั้งที่ได้ β-blocker สูงสุดแล้ว",
      "Chronic Stable Angina"
    ],
    "traps": [
      "ใช้ไม่ได้ผลใน Atrial Fibrillation (ต้องเป็น Sinus rhythm เท่านั้น!)"
    ],
    "pk": "PO BID พร้อมอาหาร · Metabolize ผ่าน CYP3A4",
    "pearls": "Ivabradine = บล็อก If channel → ลด HR อย่างเดียวไม่ลด BP + จุดจำคือเห็นแสงวาบ (Phosphenes)!"
  },
  {
    "id": "cvs-warfarin",
    "name": "Warfarin (Vitamin K Antagonist)",
    "shortName": "Warfarin",
    "aliases": [
      "warfarin",
      "coumadin",
      "vka"
    ],
    "nickname": "จอมดาบเหล็กคุม INR (II·VII·IX·X·C·S · ห้ามคนท้อง · ยาตีกันเพียบ!)",
    "pkmRef": "Bisharp",
    "pkmDex": 625,
    "pkmJa": "キリキザン",
    "group": "cvs",
    "mech": "VKORC1 Inhibitor (ลด Factor II, VII, IX, X, Protein C, S)",
    "mechBrief": "ยับยั้งการรีไซเคิล Vitamin K → สร้าง Clotting factors 2, 7, 9, 10 และ Protein C/S ไม่ได้",
    "evoChain": "cvs_anticoag",
    "evoStage": 1,
    "evoLabel": "VKA · INR 2–3",
    "accent": "#ef4444",
    "secondary": "#1e293b",
    "partner": "แก้พิษเลือดออก: Vitamin K (ช้า) + 4-Factor PCC / FFP (เร็วทันที!)",
    "emblems": [
      {
        "type": "blood",
        "title": "Bleeding & Skin Necrosis (Protein C หมดก่อน!)",
        "desc": "ช่วง 1–2 วันแรก Protein C ลดเร็วกว่า Factor II/X → เกิดลิ่มเลือดอุดผิวหนัง (ต้อง Bridge ด้วย Heparin!)"
      },
      {
        "type": "preg",
        "title": "Teratogen (ผ่านรก → ห้ามคนท้อง!)",
        "desc": "ทำให้ทารกจมูกแฟบ กระดูกผิดรูป (Fetal warfarin syndrome) → คนท้องใช้ Heparin/LMWH!"
      },
      {
        "type": "cyp",
        "title": "CYP2C9 Drug & Food Interactions",
        "desc": "ผักใบเขียว (Vit K) ลดฤทธิ์ · CYP Inh (Metro, TMP-SMX, Fluconazole) ดัน INR พุ่ง!"
      }
    ],
    "kills": [
      "Mechanical Heart Valve (DOC! ห้ามใช้ DOACs)",
      "Moderate–Severe Mitral Stenosis with AF",
      "DVT / PE / Antiphospholipid Syndrome"
    ],
    "traps": [
      "ห้ามใช้ในคนท้อง (ใช้ LMWH/UFH แทน) · จำ Bridge Heparin กัน Warfarin-induced skin necrosis!"
    ],
    "pk": "ติดตาม PT/INR (เป้า 2–3 · ลิ้นหัวใจเทียม Mitral 2.5–3.5) · ขับผ่าน CYP2C9",
    "pearls": "Warfarin = 1972 (10, 9, 7, 2) + Protein C/S · Mechanical valve ต้อง Warfarin เท่านั้น · แก้ฉุกเฉินด้วย PCC + Vit K!"
  },
  {
    "id": "cvs-ufh",
    "name": "Unfractionated Heparin (UFH)",
    "shortName": "Heparin (UFH)",
    "aliases": [
      "heparin",
      "ufh"
    ],
    "nickname": "ใบมีดเงินปลุก Antithrombin (ปลอดภัยในไตวาย/คนท้อง · ระวัง HIT!)",
    "pkmRef": "Pawniard",
    "pkmDex": 624,
    "pkmJa": "コマタナ",
    "group": "cvs",
    "mech": "Activates Antithrombin III (ยับยั้ง IIa & Xa)",
    "mechBrief": "จับ Antithrombin III เร่งการทำลาย Thrombin (IIa) และ Factor Xa เร็วขึ้น 1,000 เท่า",
    "evoChain": "cvs_anticoag",
    "evoStage": 2,
    "evoLabel": "IV · aPTT",
    "accent": "#64748b",
    "secondary": "#ef4444",
    "partner": "Antidote: Protamine Sulfate (ประจุบวกจับ Heparin ประจุลบ 100%)",
    "emblems": [
      {
        "type": "blood",
        "title": "HIT (Heparin-Induced Thrombocytopenia)",
        "desc": "แอนติบอดีต่อ PF4-Heparin กระตุ้นเกล็ดเลือด → เกล็ดเลือดตก >50% + เกิดลิ่มเลือดอุดตัน! หยุด Heparin ทันทีแล้วเปลี่ยนเป็น Argatroban/Fondaparinux!"
      },
      {
        "type": "shield",
        "title": "Antidote: Protamine Sulfate · ปลอดภัยใน CKD & คนท้อง",
        "desc": "โมเลกุลใหญ่ไม่ผ่านรก และไม่ขับทางไต (ใช้ได้ใน eGFR <30!)"
      }
    ],
    "kills": [
      "Acute DVT / PE / ACS (ออกฤทธิ์ทันที)",
      "Anticoagulation ในผู้ป่วยไตวาย (CKD stage 4–5) และหญิงตั้งครรภ์"
    ],
    "traps": [
      "เจอ HIT ห้ามเปลี่ยนเป็น LMWH และห้ามให้ Warfarin ทันที (ให้ Direct Thrombin Inh เช่น Argatroban ก่อน!)"
    ],
    "pk": "IV/SC · ติดตาม aPTT · ไม่ผ่านรก · แก้ด้วย Protamine sulfate",
    "pearls": "UFH = ติดตาม aPTT + ปลอดภัยในไตวาย/คนท้อง + แก้ด้วย Protamine + ระวัง HIT (PF4 Ab)!"
  },
  {
    "id": "cvs-enoxaparin",
    "name": "Enoxaparin (LMWH)",
    "shortName": "Enoxaparin",
    "aliases": [
      "enoxaparin",
      "lmwh",
      "clexane"
    ],
    "nickname": "ขุนพลดาบ Anti-Xa (ฉีด SC ง่าย · HIT น้อยกว่า · ห้ามไตวายหนัก!)",
    "pkmRef": "Kingambit",
    "pkmDex": 983,
    "pkmJa": "ドドゲザン",
    "group": "cvs",
    "mech": "Low-Molecular-Weight Heparin (Anti-Xa เด่น)",
    "mechBrief": "จับ Antithrombin III ยับยั้ง Factor Xa เป็นหลัก ออกฤทธิ์สม่ำเสมอไม่ต้องเจาะ aPTT",
    "evoChain": "cvs_anticoag",
    "evoStage": 3,
    "evoLabel": "LMWH · Anti-Xa",
    "accent": "#1e293b",
    "secondary": "#facc15",
    "partner": "ปลอดภัยในคนท้อง (DOC สำหรับ DVT/PE ในหญิงตั้งครรภ์!)",
    "emblems": [
      {
        "type": "kidney",
        "title": "Renal Cleared (ห้ามใช้ถ้า CrCl <30!)",
        "desc": "ขับออกทางไตเป็นหลัก ถ้าไตวายรุนแรงยาจะสะสมจนเลือดออก → เปลี่ยนเป็น UFH!"
      },
      {
        "type": "blood",
        "title": "Bleeding (Protamine แก้ได้แค่บางส่วน)",
        "desc": "Protamine sulfate แก้ LMWH ได้เพียง ~60% · เสี่ยง HIT น้อยกว่า UFH แต่ยังมีได้"
      }
    ],
    "kills": [
      "DVT / PE Treatment & Prophylaxis (โดยเฉพาะในคนท้องและผู้ป่วยมะเร็ง)",
      "ACS (NSTEMI / STEMI)"
    ],
    "traps": [
      "ไตวาย CrCl <30 mL/min → เลี่ยง Enoxaparin ไปใช้ UFH แทน!"
    ],
    "pk": "SC q12h/q24h · ไม่ต้องติดตาม aPTT (วัด Anti-Xa ในคนอ้วน/ท้อง/ไตเสื่อม)",
    "pearls": "LMWH = ฉีด SC ไม่ต้องเจาะ aPTT + DOC ในคนท้อง · แต่ขับทางไต (CrCl <30 เปลี่ยนเป็น UFH)!"
  },
  {
    "id": "cvs-doacs",
    "name": "Apixaban / Rivaroxaban (DOACs)",
    "shortName": "Apixaban / Riva",
    "aliases": [
      "doac",
      "noac",
      "apixaban",
      "rivaroxaban",
      "edoxaban"
    ],
    "nickname": "ดาบคู่ต้าน Factor Xa โดยตรง (ไม่ต้องเจาะ INR · ห้ามลิ้นหัวใจเทียม!)",
    "pkmRef": "Honedge",
    "pkmDex": 679,
    "pkmJa": "ヒトツキ",
    "group": "cvs",
    "mech": "Direct Factor Xa Inhibitor",
    "mechBrief": "จับและยับยั้ง Factor Xa โดยตรงไม่ต้องพึ่ง Antithrombin",
    "evoChain": "cvs_anticoag",
    "evoStage": 4,
    "evoLabel": "Direct Xa Inh",
    "accent": "#3b82f6",
    "secondary": "#eab308",
    "partner": "Antidote: Andexanet alfa (หรือ 4-Factor PCC)",
    "emblems": [
      {
        "type": "blood",
        "title": "Bleeding (เลือดออกในสมองน้อยกว่า Warfarin)",
        "desc": "ปลอดภัยกว่า Warfarin เรื่อง ICH แต่ยังเสี่ยง GI bleeding · แก้ด้วย Andexanet alfa"
      },
      {
        "type": "heart",
        "title": "ห้ามใช้ใน Mechanical Valve & Severe MS!",
        "desc": "ลิ้นหัวใจเทียมโลหะ / Mitral stenosis รุนแรง / APS ต้องใช้ Warfarin เท่านั้น!"
      }
    ],
    "kills": [
      "Non-valvular Atrial Fibrillation (1st-line แทน Warfarin!)",
      "DVT / PE Treatment & Prophylaxis"
    ],
    "traps": [
      "ห้ามใช้ใน Mechanical heart valve, Severe MS, และหญิงตั้งครรภ์!"
    ],
    "pk": "PO ไม่ต้องเจาะ INR · Apixaban ขับทางไตน้องสุดในกลุ่ม DOACs (ใช้ได้ดีใน CKD)",
    "pearls": "จำชื่อลงท้าย \"-Xa-ban\" (ApiXaban, RivaroXaban) = บล็อก Factor Xa · ห้ามใน Mechanical valve!"
  },
  {
    "id": "cvs-dabigatran",
    "name": "Dabigatran (Direct Thrombin Inh)",
    "shortName": "Dabigatran",
    "aliases": [
      "dabigatran",
      "pradaxa"
    ],
    "nickname": "หมาป่าดาบต้าน Thrombin IIa (แก้พิษด้วย Idarucizumab!)",
    "pkmRef": "Zacian",
    "pkmDex": 888,
    "pkmJa": "ザシアン",
    "group": "cvs",
    "mech": "Direct Thrombin (Factor IIa) Inhibitor",
    "mechBrief": "จับและยับยั้ง Thrombin (Factor IIa) โดยตรงทั้งตัวอิสระและที่เกาะลิ่มเลือด",
    "evoChain": "cvs_anticoag",
    "evoStage": 5,
    "evoLabel": "Direct IIa Inh",
    "accent": "#0ea5e9",
    "secondary": "#f43f5e",
    "partner": "Antidote จำเพาะ: Idarucizumab (Praxbind — จับ Dabigatran ทันที!)",
    "emblems": [
      {
        "type": "shield",
        "title": "Antidote: Idarucizumab (Monoclonal Ab)",
        "desc": "แอนติบอดีจำเพาะสำหรับล้างพิษ Dabigatran ภายในไม่กี่นาที!"
      },
      {
        "type": "kidney",
        "title": "ขับทางไต 80% & Dyspepsia",
        "desc": "ต้องระวังมากในคนไตเสื่อม (CrCl <30 ห้ามใช้) และทำให้ปวดแสบท้อง/GI bleed ได้"
      }
    ],
    "kills": [
      "Non-valvular AF",
      "DVT / PE"
    ],
    "traps": [
      "ห้ามแกะแคปซูลออกมากินเดี่ยว ๆ (ดูดซึมพุ่งจนเลือดออก!) · ห้ามใน Mechanical valve"
    ],
    "pk": "PO BID · ขับทางไต 80% · ระวัง P-gp inhibitor",
    "pearls": "Dabigatran = Direct IIa (Thrombin) inhibitor ตัวเดียวใน DOACs · Antidote = Idarucizumab!"
  },
  {
    "id": "cvs-aspirin",
    "name": "Aspirin (ASA — Antiplatelet)",
    "shortName": "Aspirin",
    "aliases": [
      "aspirin",
      "asa"
    ],
    "nickname": "โล่เหล็กต้านเกล็ดเลือดถาวร (ระวัง Reye ในเด็ก · หูอื้อ/กรด-ด่างผสม!)",
    "pkmRef": "Zamazenta",
    "pkmDex": 889,
    "pkmJa": "ザマゼンタ",
    "group": "cvs",
    "mech": "Irreversible COX-1 / COX-2 Inhibitor (↓TXA2)",
    "mechBrief": "เติมหมู่ Acetyl ยับยั้ง COX-1 ในเกล็ดเลือดถาวรตลอดอายุขัย 7–10 วัน → ลด TXA2 เกล็ดเลือดไม่เกาะกลุ่ม",
    "evoChain": "cvs_anticoag",
    "evoStage": 6,
    "evoLabel": "COX-1 Antiplatelet",
    "accent": "#ef4444",
    "secondary": "#facc15",
    "partner": "จับคู่ P2Y12 Inhibitor (DAPT) หลังทำบอลลูนใส่ขดลวดหัวใจ (PCI)",
    "emblems": [
      {
        "type": "gut",
        "title": "GI Bleeding / Peptic Ulcer & AERD",
        "desc": "กัดกระเพาะ + กระตุ้นหอบหืดในคนไข้ Aspirin-Exacerbated Respiratory Disease (Samter triad)"
      },
      {
        "type": "liver",
        "title": "Reye Syndrome (ห้ามเด็กเป็นไข้หวัด/อีสุกอีใส!)",
        "desc": "ตับวายไขมันพอก + สมองบวมในเด็กที่ติดเชื้อไวรัส (ยกเว้น Kawasaki disease!)"
      },
      {
        "type": "ear",
        "title": "Salicylate Overdose: หูอื้อ + Mixed Resp Alk / Met Acid",
        "desc": "เกินขนาด → Tinnitus + หายใจเร็ว (Resp alkalosis) ตามด้วย High Anion Gap Metabolic Acidosis!"
      }
    ],
    "kills": [
      "ACS / Post-MI / Ischemic Stroke (Secondary prevention DOC!)",
      "Kawasaki Disease (ข้อยกเว้นเดียวที่ใช้ในเด็ก!)"
    ],
    "traps": [
      "ห้ามให้ลดไข้เด็ก (Reye syndrome) ยกเว้น Kawasaki · Overdose = Mixed Resp Alkalosis + HAGMA!"
    ],
    "pk": "Low dose 81 mg ต้านเกล็ดเลือด · High dose ต้านอักเสบ · แก้ Overdose ด้วย NaHCO₃ (Alkalinize urine!)",
    "pearls": "Aspirin = Irreversible COX-1 (หยุดก่อนผ่าตัด 7 วัน) · Overdose หูอื้อ + Mixed acid-base → แก้ด้วย NaHCO₃!"
  },
  {
    "id": "cvs-clopidogrel",
    "name": "Clopidogrel (P2Y12 Prodrug)",
    "shortName": "Clopidogrel",
    "aliases": [
      "clopidogrel",
      "plavix"
    ],
    "nickname": "แมลงเกราะ Prodrug ปลุกด้วย CYP2C19 (ห้ามคู่ Omeprazole!)",
    "pkmRef": "Karrablast",
    "pkmDex": 588,
    "pkmJa": "カブルモ",
    "group": "cvs",
    "mech": "Irreversible P2Y12 (ADP) Receptor Blocker",
    "mechBrief": "Prodrug ถูกปลุกด้วย CYP2C19 → บล็อกตัวรับ ADP (P2Y12) บนเกล็ดเลือดถาวร",
    "evoChain": "cvs_anticoag",
    "evoStage": 7,
    "evoLabel": "P2Y12 Prodrug",
    "accent": "#2563eb",
    "secondary": "#fde047",
    "partner": "จับคู่ Aspirin = DAPT หลังใส่ Stent · ถ้าต้องกินยาลดกรดให้เลือก Pantoprazole!",
    "emblems": [
      {
        "type": "cyp",
        "title": "ต้องปลุกด้วย CYP2C19 (ห้ามคู่ Omeprazole!)",
        "desc": "Omeprazole/Esomeprazole เบรก CYP2C19 → Clopidogrel ไม่ออกฤทธิ์ → ลิ่มเลือดอุด Stent! (เปลี่ยนเป็น Pantoprazole!)"
      },
      {
        "type": "blood",
        "title": "Bleeding & TTP (พบน้อย)",
        "desc": "เสี่ยงเลือดออกเมื่อใช้คู่ Aspirin"
      }
    ],
    "kills": [
      "ACS / Post-PCI Stent (DAPT คู่ Aspirin)",
      "Secondary Prevention Stroke / PAD (แทน Aspirin เมื่อแพ้)"
    ],
    "traps": [
      "กับดักข้อสอบสุดฮิต: Clopidogrel + Omeprazole → Stent thrombosis! ต้องเปลี่ยนเป็น Pantoprazole"
    ],
    "pk": "PO OD (Loading 300–600 mg) · Prodrug ผ่าน CYP2C19",
    "pearls": "Clopidogrel = Prodrug ผ่าน CYP2C19 → ห้ามคู่ Omeprazole ให้ใช้ Pantoprazole แทนเสมอ!"
  },
  {
    "id": "cvs-ticagrelor",
    "name": "Ticagrelor (Reversible P2Y12)",
    "shortName": "Ticagrelor",
    "aliases": [
      "ticagrelor",
      "brilinta"
    ],
    "nickname": "อัศวินหอกคู่ P2Y12 ออกฤทธิ์ตรง (ไม่ต้องง้อ CYP2C19 · ระวังเหนื่อยหอบ!)",
    "pkmRef": "Escavalier",
    "pkmDex": 589,
    "pkmJa": "シュバルゴ",
    "group": "cvs",
    "mech": "Reversible Direct P2Y12 Blocker",
    "mechBrief": "บล็อกตัวรับ P2Y12 โดยตรงแบบผันกลับได้ ออกฤทธิ์เร็วและแรงกว่า Clopidogrel โดยไม่พึ่ง CYP2C19",
    "evoChain": "cvs_anticoag",
    "evoStage": 8,
    "evoLabel": "Direct P2Y12",
    "accent": "#94a3b8",
    "secondary": "#ef4444",
    "partner": "ใช้คู่ Low-dose Aspirin ≤100 mg/day เท่านั้น (Aspirin โดสสูงลดฤทธิ์ Ticagrelor!)",
    "emblems": [
      {
        "type": "lungs",
        "title": "Dyspnea (หอบเหนื่อยจาก Adenosine คั่ง!)",
        "desc": "Ticagrelor ยับยั้งการเก็บกลับ Adenosine → ผู้ป่วยรู้สึกหายใจไม่อิ่มและอาจมีหัวใจเต้นช้า"
      },
      {
        "type": "blood",
        "title": "Bleeding Risk สูงกว่า Clopidogrel",
        "desc": "ฤทธิ์ต้านเกล็ดเลือดแรงกว่า ต้องระวังเลือดออก"
      }
    ],
    "kills": [
      "ACS (STEMI / NSTEMI — 1st-line คู่ Aspirin เหนือกว่า Clopidogrel!)"
    ],
    "traps": [
      "SE เฉพาะตัวของ Ticagrelor: Dyspnea + Bradycardia (จากการคั่งของ Adenosine)!"
    ],
    "pk": "PO BID · ไม่ใช่ Prodrug (ไม่ต้องพึ่ง CYP2C19)",
    "pearls": "Ticagrelor = Direct Reversible P2Y12 แรงกว่า Clopidogrel · จำ SE คลาสสิก: Dyspnea + ต้องใช้คู่ ASA ≤100 mg!"
  },
  {
    "id": "cvs-statins",
    "name": "Atorvastatin / Rosuvastatin (Statins)",
    "shortName": "Statins",
    "aliases": [
      "statin",
      "atorvastatin",
      "rosuvastatin",
      "simvastatin"
    ],
    "nickname": "ฉลามบกพิฆาต LDL อันดับ 1 (ระวังกล้ามเนื้อสลาย CK↑ · ตับ↑ · ห้ามคนท้อง!)",
    "pkmRef": "Garchomp",
    "pkmDex": 445,
    "pkmJa": "ガブリアス",
    "group": "cvs",
    "mech": "HMG-CoA Reductase Inhibitor",
    "mechBrief": "ยับยั้งการสร้างคอเลสเตอรอลในตับ → ตับเร่งสร้าง LDL receptor มาเก็บ LDL จากเลือดลงฮวบ!",
    "evoChain": "cvs_lipid",
    "evoStage": 3,
    "evoLabel": "High-Intensity LDL↓",
    "accent": "#1d4ed8",
    "secondary": "#ef4444",
    "partner": "Atorvastatin & Rosuvastatin กินเวลาไหนก็ได้ · Simvastatin ต้องกินก่อนนอนและชน CYP3A4 แรง!",
    "emblems": [
      {
        "type": "muscle",
        "title": "Myopathy / Rhabdomyolysis (ตรวจ CK!)",
        "desc": "ปวดกล้ามเนื้อ อ่อนแรง ปัสสาวะสีโค้ก! เสี่ยงพุ่งเมื่อ Simva/Atorva เจอ CYP3A4 inh (Clarithro, Azoles, Gemfibrozil)"
      },
      {
        "type": "liver",
        "title": "Hepatotoxicity (↑AST/ALT)",
        "desc": "ตรวจ LFT ตั้งต้น · หากเอนไซม์ตับพุ่ง >3 เท่าพิจารณาปรับ/หยุดยา"
      },
      {
        "type": "preg",
        "title": "ห้ามหญิงตั้งครรภ์",
        "desc": "คอเลสเตอรอลจำเป็นต่อการสร้างเยื่อหุ้มเซลล์และฮอร์โมนทารก"
      }
    ],
    "kills": [
      "ลด LDL แรงที่สุด (40–60%)",
      "ASCVD Secondary & Primary Prevention (ลด MI / Stroke / Mortality!)"
    ],
    "traps": [
      "ห้าม Simvastatin + Clarithromycin / Gemfibrozil (Rhabdomyolysis!) · Rosuvastatin/Pravastatin ชน CYP3A4 น้อยสุด"
    ],
    "pk": "Rosuvastatin & Atorvastatin t½ ยาว (High-intensity) · Simvastatin t½ สั้นต้องกินกลางคืน",
    "pearls": "Statins = ยาลด LDL อันดับ 1 (เพิ่ม LDL receptor ในตับ) · จำ SE: ปวดกล้ามเนื้อ/Rhabdo + ตับ↑ + ห้ามคนท้อง!"
  },
  {
    "id": "cvs-ezetimibe",
    "name": "Ezetimibe (Cholesterol Absorption Inh)",
    "shortName": "Ezetimibe",
    "aliases": [
      "ezetimibe"
    ],
    "nickname": "ด่านกั้นดูดซึมคอเลสเตอรอลที่ลำไส้ (ตัวเสริม Statin สุดเนียน)",
    "pkmRef": "Gabite",
    "pkmDex": 444,
    "pkmJa": "ガバイト",
    "group": "cvs",
    "mech": "NPC1L1 Transporter Blocker (Brush Border)",
    "mechBrief": "บล็อกตัวขนส่ง NPC1L1 ที่เยื่อบุลำไส้เล็ก → กั้นไม่ให้ดูดซึมคอเลสเตอรอลเข้าเลือด",
    "evoChain": "cvs_lipid",
    "evoStage": 2,
    "evoLabel": "Add-on LDL↓",
    "accent": "#2563eb",
    "secondary": "#ef4444",
    "partner": "ใช้เสริม Statin เมื่อ LDL ยังไม่ถึงเป้า (ลด LDL เพิ่มได้อีก ~18–20%)",
    "emblems": [
      {
        "type": "gut",
        "title": "Diarrhea / GI Mild",
        "desc": "ผลข้างเคียงน้อยมาก ส่วนใหญ่มีแค่ท้องเสียเล็กน้อยหรือ ↑LFT เล็กน้อยเมื่อคู่ Statin"
      }
    ],
    "kills": [
      "Add-on to Statin เมื่อ LDL ยังเกินเป้าใน ASCVD ความเสี่ยงสูงมาก",
      "Statin Intolerance"
    ],
    "traps": [
      "ไม่ได้ออกฤทธิ์ที่ตับโดยตรง แต่ออกฤทธิ์ที่ Brush border ของลำไส้เล็ก (NPC1L1)!"
    ],
    "pk": "PO OD · Enterohepatic recirculation",
    "pearls": "Ezetimibe = บล็อก NPC1L1 ที่ลำไส้เล็ก → ตัวเสริมอันดับแรกหลัง Statin โดสเต็ม!"
  },
  {
    "id": "cvs-fenofibrate",
    "name": "Fenofibrate (Fibrate — PPAR-α)",
    "shortName": "Fenofibrate",
    "aliases": [
      "fenofibrate",
      "gemfibrozil",
      "fibrate"
    ],
    "nickname": "ฉลามน้อยพิฆาต Triglyceride (กันตับอ่อนอักเสบ · ระวังนิ่วถุงน้ำดี!)",
    "pkmRef": "Gible",
    "pkmDex": 443,
    "pkmJa": "フカマル",
    "group": "cvs",
    "mech": "PPAR-α Agonist (↑LPL → สลาย VLDL/TG)",
    "mechBrief": "กระตุ้น PPAR-α เพิ่มเอนไซม์ Lipoprotein Lipase (LPL) → สลาย Triglyceride ลดฮวบ + เพิ่ม HDL",
    "evoChain": "cvs_lipid",
    "evoStage": 1,
    "evoLabel": "TG↓ Master",
    "accent": "#3b82f6",
    "secondary": "#f43f5e",
    "partner": "ปลอดภัยกว่า Gemfibrozil เมื่อจำเป็นต้องใช้คู่ Statin!",
    "emblems": [
      {
        "type": "liver",
        "title": "Cholesterol Gallstones (นิ่วถุงน้ำดี!)",
        "desc": "เร่งขับคอเลสเตอรอลออกทางน้ำดี → เสี่ยงนิ่วถุงน้ำดี"
      },
      {
        "type": "muscle",
        "title": "Myopathy (ห้าม Gemfibrozil + Statin!)",
        "desc": "Gemfibrozil ยับยั้งการกำจัด Statin → กล้ามเนื้อสลาย (ถ้าต้องใช้คู่ Statin ให้เลือก Fenofibrate!)"
      }
    ],
    "kills": [
      "Severe Hypertriglyceridemia (TG ≥500 mg/dL → ป้องกัน Acute Pancreatitis!)"
    ],
    "traps": [
      "Gemfibrozil + Statin = Rhabdomyolysis! · Fibrates เพิ่มความเสี่ยงนิ่วถุงน้ำดี (Cholesterol gallstones)"
    ],
    "pk": "PO OD · ปรับโดสตามไต (ทำ Cr สูงขึ้นเล็กน้อยแบบผันกลับได้)",
    "pearls": "Fibrates (PPAR-α → ↑LPL) = ลด TG แรงสุดกันตับอ่อนอักเสบ · จำ SE: นิ่วถุงน้ำดี + ห้าม Gemfibrozil คู่ Statin!"
  },
  {
    "id": "renal-furosemide",
    "name": "Furosemide (Loop Diuretic)",
    "shortName": "Furosemide",
    "aliases": [
      "furosemide",
      "lasix",
      "loop diuretic"
    ],
    "nickname": "ขุนพลขับน้ำแรงสุด (TAL NKCC2 · \"Loops Lose Ca²⁺\" · พิษหู!)",
    "pkmRef": "Swampert",
    "pkmDex": 260,
    "pkmJa": "ラグラージ",
    "group": "renal",
    "mech": "Loop Diuretic (NKCC2 Blocker at Thick Ascending Limb)",
    "mechBrief": "บล็อก NKCC2 ที่ TAL → ล้างความเข้มข้น Medulla ขับน้ำ+Na⁺+K⁺+Mg²⁺+Ca²⁺ ออกมหาศาล",
    "evoChain": "renal_diuretic",
    "evoStage": 1,
    "evoLabel": "Loop · TAL (NKCC2)",
    "accent": "#0284c7",
    "secondary": "#f97316",
    "partner": "คู่หู K⁺ supplement หรือ MRA (Spironolactone) เพื่อป้องกัน HypoK⁺",
    "emblems": [
      {
        "type": "potassium",
        "title": "HypoK⁺ · HypoMg²⁺ · HypoCa²⁺ · Metabolic Alkalosis",
        "desc": "\"Loops Lose Calcium!\" (ต่างจาก Thiazide ที่เก็บ Ca²⁺) + Contraction alkalosis + ยูริกสูง (Gout)"
      },
      {
        "type": "ear",
        "title": "Ototoxicity (หูหนวก/หูอื้อ!)",
        "desc": "พิษต่อหูเมื่อฉีด IV เร็ว/โดสสูง หรือใช้คู่ Aminoglycosides!"
      },
      {
        "type": "allergy",
        "title": "Sulfa Allergy (ยกเว้น Ethacrynic acid)",
        "desc": "มีโครงสร้าง Sulfa → ถ้าแพ้ Sulfa รุนแรงเปลี่ยนเป็น Ethacrynic acid (แต่พิษหูแรงกว่า)"
      }
    ],
    "kills": [
      "Acute Pulmonary Edema / Decompensated HF (1st-line ขับน้ำ!)",
      "Edema จาก Cirrhosis / Nephrotic / CKD",
      "Severe Hypercalcemia"
    ],
    "traps": [
      "Loops Lose Ca²⁺ vs Thiazide เก็บ Ca²⁺! · ระวัง Ototoxicity เมื่อใช้คู่ Aminoglycoside!"
    ],
    "pk": "IV ออกฤทธิ์ใน 5 นาที / PO ดูดซึมแปรปรวน (50%) · ต้องหลั่งผ่าน OAT ที่ PCT",
    "pearls": "จำ OH DANG! ของ Loop: Ototoxicity, Hypokalemia, Dehydration, Allergy (Sulfa), Nephritis (AIN), Gout!"
  },
  {
    "id": "renal-torsemide",
    "name": "Torsemide / Bumetanide (Potent Loop)",
    "shortName": "Torsemide",
    "aliases": [
      "torsemide",
      "bumetanide"
    ],
    "nickname": "ขุนพลขับน้ำดูดซึม PO เสถียร (ใช้เมื่อลำไส้บวมดื้อ Furosemide!)",
    "pkmRef": "Marshtomp",
    "pkmDex": 259,
    "pkmJa": "ヌマクロー",
    "group": "renal",
    "mech": "Loop Diuretic (NKCC2 Blocker — High Oral Bioavailability)",
    "mechBrief": "กลไกเดียวกับ Furosemide แต่ดูดซึมทางปาก >80% สม่ำเสมอแม้อยู่ในภาวะลำไส้บวมจากหัวใจวาย",
    "evoChain": "renal_diuretic",
    "evoStage": 2,
    "evoLabel": "Loop · High PO",
    "accent": "#38bdf8",
    "secondary": "#fb923c",
    "partner": "Bumetanide 1 mg ≈ Furosemide 40 mg (แรงกว่า 40 เท่า!)",
    "emblems": [
      {
        "type": "potassium",
        "title": "HypoK⁺ / HypoMg²⁺ / Gout",
        "desc": "เกลือแร่ต่ำและกรดยูริกสูงเหมือน Furosemide"
      },
      {
        "type": "ear",
        "title": "Ototoxicity (น้อยกว่า Furosemide เล็กน้อย)",
        "desc": "ยังต้องระวังเมื่อให้โดสสูง"
      }
    ],
    "kills": [
      "Refractory HF Edema ที่ดื้อต่อ Furosemide PO (ลำไส้บวมดูดซึมไม่ดี)"
    ],
    "traps": [
      "ยังคงมีโครงสร้าง Sulfa เหมือน Furosemide"
    ],
    "pk": "Oral bioavailability >80% · Torsemide ออกฤทธิ์ยาวกว่า Furosemide",
    "pearls": "คนไข้ HF ลำไส้บวมกิน Furosemide แล้วไม่ฉี่ → เปลี่ยนเป็น Torsemide หรือ Bumetanide PO!"
  },
  {
    "id": "renal-hctz",
    "name": "Hydrochlorothiazide (HCTZ — DCT)",
    "shortName": "HCTZ",
    "aliases": [
      "hctz",
      "hydrochlorothiazide",
      "thiazide"
    ],
    "nickname": "ซามูไรเก็บแคลเซียม (DCT NCC · จำ HyperGLUC · กันนิ่วแคลเซียม!)",
    "pkmRef": "Samurott",
    "pkmDex": 503,
    "pkmJa": "ダイケンキ",
    "group": "renal",
    "mech": "Thiazide Diuretic (NCC Blocker at Early DCT)",
    "mechBrief": "บล็อก Na⁺/Cl⁻ cotransporter ที่ DCT → ขับ Na⁺/น้ำ แต่กระตุ้นดูดกลับ Ca²⁺ มากขึ้น!",
    "evoChain": "renal_diuretic",
    "evoStage": 3,
    "evoLabel": "Thiazide · DCT",
    "accent": "#1d4ed8",
    "secondary": "#fef08a",
    "partner": "ใช้ป้องกัน Calcium Kidney Stones และช่วยลดกระดูกพรุน (เก็บ Ca²⁺!)",
    "emblems": [
      {
        "type": "sodium",
        "title": "Hyponatremia & Hypokalemia (Metabolic Alkalosis)",
        "desc": "ทำให้ Na⁺ ต่ำได้บ่อยกว่า Loop (เพราะไม่ทำลาย Medullary gradient จึงยังหลั่ง ADH ได้เต็มที่!)"
      },
      {
        "type": "blood",
        "title": "HyperGLUC (Glycemia · Lipids · Uric acid · Calcium)",
        "desc": "น้ำตาล↑ · ไขมัน↑ · ยูริก↑ (เกาต์กำเริบ!) · แคลเซียม↑ (ดีต่อกระดูก/นิ่ว!)"
      },
      {
        "type": "allergy",
        "title": "Sulfa Allergy & ไม่ค่อยได้ผลเมื่อ eGFR <30",
        "desc": "มีโครงสร้าง Sulfa และประสิทธิภาพลดลงเมื่อไตเสื่อมมาก"
      }
    ],
    "kills": [
      "Hypertension (1st-line!)",
      "Idiopathic Hypercalciuria / Calcium Kidney Stones (DOC!)",
      "Nephrogenic Diabetes Insipidus (Paradoxical effect!)"
    ],
    "traps": [
      "ข้อสอบสุดคลาสสิก: HyperGLUC + กันนิ่ว Ca²⁺ + รักษา Nephrogenic DI!"
    ],
    "pk": "PO OD · ไม่ค่อยได้ผลเมื่อ eGFR <30 (ยกเว้น Metolazone/Chlorthalidone)",
    "pearls": "HCTZ = บล็อก NCC ที่ DCT · จำ \"HyperGLUC\" (น้ำตาล-ไขมัน-ยูริก-แคลเซียมพุ่ง) + กันนิ่ว Ca²⁺!"
  },
  {
    "id": "renal-indapamide",
    "name": "Indapamide / Chlorthalidone (Thiazide-like)",
    "shortName": "Chlorthalidone",
    "aliases": [
      "indapamide",
      "chlorthalidone",
      "metolazone"
    ],
    "nickname": "นากน้อยออกฤทธิ์ยาวคุมความดันนิ่ง 24 ชม.",
    "pkmRef": "Oshawott",
    "pkmDex": 501,
    "pkmJa": "ミジュマル",
    "group": "renal",
    "mech": "Thiazide-like Diuretic (Long-Acting NCC Blocker)",
    "mechBrief": "บล็อก NCC ที่ DCT เหมือน HCTZ แต่ t½ ยาวกว่ามาก คุมความดันตลอด 24 ชม. ดีกว่า",
    "evoChain": "renal_diuretic",
    "evoStage": 4,
    "evoLabel": "Thiazide-like",
    "accent": "#7dd3fc",
    "secondary": "#fef08a",
    "partner": "Metolazone ใช้จับคู่ Loop (Sequential nephron blockade) ในภาวะบวมดื้อยา!",
    "emblems": [
      {
        "type": "potassium",
        "title": "HypoK⁺ / HypoNa⁺ (แรงกว่า HCTZ!)",
        "desc": "ออกฤทธิ์ยาวจึงเสี่ยง K⁺ และ Na⁺ ต่ำมากกว่า HCTZ ต้องติดตามเกลือแร่"
      }
    ],
    "kills": [
      "Hypertension (มีหลักฐานลด CV event เหนือกว่า HCTZ)",
      "Metolazone + Loop สำหรับ Refractory Edema"
    ],
    "traps": [
      "Chlorthalidone ทำ HypoK⁺/HypoNa⁺ บ่อยกว่า HCTZ"
    ],
    "pk": "t½ ยาวมาก (Chlorthalidone 40–60 ชม.) · ใช้ได้แม้ eGFR <30 (Chlorthalidone/Metolazone)",
    "pearls": "Chlorthalidone/Indapamide = Thiazide-like ออกฤทธิ์ยาวกว่า HCTZ · Metolazone คู่ Loop ทะลวงบวมดื้อยา!"
  },
  {
    "id": "renal-spironolactone",
    "name": "Spironolactone (Aldosterone Antagonist)",
    "shortName": "Spironolactone",
    "aliases": [
      "spironolactone",
      "mra",
      "aldactone"
    ],
    "nickname": "มังกรทะเลเก็บ K⁺ (HFrEF · ท้องมานตับแข็ง · ระวังเต้านมโต!)",
    "pkmRef": "Kingdra",
    "pkmDex": 230,
    "pkmJa": "キングドラ",
    "group": "renal",
    "mech": "K⁺-Sparing Diuretic (Aldosterone Receptor Antagonist — CD)",
    "mechBrief": "บล็อกตัวรับ Aldosterone ใน Collecting duct → ลด ENaC & Na⁺/K⁺ pump → ขับ Na⁺ แต่เก็บ K⁺ & H⁺",
    "evoChain": "renal_diuretic",
    "evoStage": 5,
    "evoLabel": "MRA · K⁺-Sparing",
    "accent": "#0ea5e9",
    "secondary": "#fef08a",
    "partner": "1 ใน 4 เสาหลัก HFrEF GDMT + ยาหลักอันดับ 1 ของ Cirrhotic Ascites!",
    "emblems": [
      {
        "type": "potassium",
        "title": "Hyperkalemia & Metabolic Acidosis!",
        "desc": "เก็บ K⁺ และ H⁺ (ตรงข้าม Loop/Thiazide!) ระวังมากเมื่อใช้คู่ ACEi/ARB หรือ CKD"
      },
      {
        "type": "preg",
        "title": "Anti-Androgen: Gynecomastia (เต้านมโตในชาย!)",
        "desc": "บล็อกตัวรับ Androgen → ชายเต้านมโต (เปลี่ยนเป็น Eplerenone) แต่ใช้รักษาสิว/ขนดกใน PCOS ได้!"
      }
    ],
    "kills": [
      "HFrEF (ลดอัตราตาย!)",
      "Cirrhotic Ascites (DOC!)",
      "Primary Hyperaldosteronism (Conn syndrome)",
      "PCOS (ลดขนดก/สิว)"
    ],
    "traps": [
      "ข้อสอบชอบออก: Gynecomastia → เปลี่ยนเป็น Eplerenone! · ทำ HyperK⁺ + Non-AG Metabolic Acidosis"
    ],
    "pk": "PO OD · ออกฤทธิ์ช้า 2–3 วัน",
    "pearls": "Spironolactone = เก็บ K⁺ + HFrEF/Ascites/Conn/PCOS · เจอ Gynecomastia เปลี่ยนเป็น Eplerenone!"
  },
  {
    "id": "renal-eplerenone",
    "name": "Eplerenone (Selective MRA)",
    "shortName": "Eplerenone",
    "aliases": [
      "eplerenone"
    ],
    "nickname": "ม้าน้ำจำเพาะ Aldosterone (เก็บ K⁺ แต่ไม่ทำให้เต้านมโต!)",
    "pkmRef": "Seadra",
    "pkmDex": 117,
    "pkmJa": "シードラ",
    "group": "renal",
    "mech": "Selective Mineralocorticoid Receptor Antagonist",
    "mechBrief": "จับเฉพาะตัวรับ Aldosterone ไม่ยุ่งกับตัวรับ Androgen/Progesterone จึงไม่เกิด Gynecomastia",
    "evoChain": "renal_diuretic",
    "evoStage": 6,
    "evoLabel": "Selective MRA",
    "accent": "#38bdf8",
    "secondary": "#fde047",
    "partner": "ทางเลือกแทน Spironolactone เมื่อผู้ชายเกิด Gynecomastia",
    "emblems": [
      {
        "type": "potassium",
        "title": "Hyperkalemia (เหมือน Spironolactone)",
        "desc": "ยังต้องเฝ้าระวัง K⁺ สูงและห้ามใช้เมื่อ K⁺ >5.5 หรือ CrCl <30"
      }
    ],
    "kills": [
      "HFrEF / Post-MI LV Dysfunction (กรณีทน Gynecomastia จาก Spironolactone ไม่ได้)",
      "Primary Hyperaldosteronism"
    ],
    "traps": [
      "ไม่เกิด Gynecomastia แต่ยังคงทำให้ Hyperkalemia ได้เท่ากัน!"
    ],
    "pk": "PO · Metabolize ผ่าน CYP3A4",
    "pearls": "Eplerenone = Spironolactone เวอร์ชันไม่มี Gynecomastia (เลือกเฉพาะ MR ไม่กวน Androgen)!"
  },
  {
    "id": "renal-amiloride",
    "name": "Amiloride (ENaC Blocker)",
    "shortName": "Amiloride",
    "aliases": [
      "amiloride",
      "triamterene"
    ],
    "nickname": "ม้าน้ำจิ๋วอุดช่อง ENaC (ยาหลักแก้ไตไม่ตอบสนอง ADH จาก Lithium!)",
    "pkmRef": "Horsea",
    "pkmDex": 116,
    "pkmJa": "タッツー",
    "group": "renal",
    "mech": "Direct ENaC Channel Blocker (Collecting Duct)",
    "mechBrief": "อุดช่อง Na⁺ (ENaC) โดยตรงที่ Collecting duct → ลดการขับ K⁺ และกันไม่ให้ Lithium เข้าเซลล์ท่อไต!",
    "evoChain": "renal_diuretic",
    "evoStage": 7,
    "evoLabel": "ENaC · Li⁺ NDI",
    "accent": "#7dd3fc",
    "secondary": "#e0f2fe",
    "partner": "DOC สำหรับ Lithium-induced Nephrogenic Diabetes Insipidus & Liddle Syndrome!",
    "emblems": [
      {
        "type": "potassium",
        "title": "Hyperkalemia (ไม่มี Gynecomastia)",
        "desc": "เก็บ K⁺ โดยไม่อาศัย Aldosterone และไม่มีฤทธิ์ต้านฮอร์โมนเพศ"
      }
    ],
    "kills": [
      "Lithium-induced Nephrogenic DI (DOC! บล็อก ENaC กัน Lithium เข้าเซลล์)",
      "Liddle Syndrome (Gain-of-function ENaC!)"
    ],
    "traps": [
      "Liddle syndrome ต้องใช้ Amiloride/Triamterene (Spironolactone ไม่ได้ผลเพราะ ENaC เปิดเองไม่พึ่ง Aldosterone!)"
    ],
    "pk": "PO OD · ขับทางไต",
    "pearls": "Amiloride ออกสอบ 2 โรคเป๊ะ ๆ: ① Lithium-induced NDI ② Liddle syndrome (Spironolactone ใช้ไม่ได้ใน Liddle)!"
  },
  {
    "id": "renal-mannitol",
    "name": "Mannitol (Osmotic Diuretic)",
    "shortName": "Mannitol",
    "aliases": [
      "mannitol"
    ],
    "nickname": "วาฬดึงน้ำออกจากสมอง-ตา (ลด ICP/IOP · ห้ามเด็ดขาดในน้ำท่วมปอด CHF!)",
    "pkmRef": "Wailmer",
    "pkmDex": 320,
    "pkmJa": "ホエルコ",
    "group": "renal",
    "mech": "Osmotic Diuretic (Proximal Tubule & Thin Descending Limb)",
    "mechBrief": "เพิ่ม Osmolality ในเลือดและท่อไต → ดูดน้ำออกจากเนื้อสมอง/ลูกตา และดึงน้ำทิ้งทางปัสสาวะ",
    "evoChain": "renal_diuretic",
    "evoStage": 8,
    "evoLabel": "Osmotic · ICP",
    "accent": "#2563eb",
    "secondary": "#fef3c7",
    "partner": "ติดตาม Serum Osmolality (ห้ามเกิน 320 mOsm/kg) และ Na⁺",
    "emblems": [
      {
        "type": "lungs",
        "title": "Pulmonary Edema (ห้ามใน CHF / Anuria!)",
        "desc": "ดึงน้ำจากเซลล์เข้าหลอดเลือดก่อนขับออก → ปริมาตรเลือดพุ่งจนน้ำท่วมปอดเฉียบพลันในคนไข้ CHF!"
      },
      {
        "type": "sodium",
        "title": "Hyponatremia → Hypernatremia / Dehydration",
        "desc": "ช่วงแรกดึงน้ำเข้าเลือด (Dilutional hypoNa⁺) ต่อมาขับน้ำฟรีออกจนขาดน้ำ/HyperNa⁺"
      }
    ],
    "kills": [
      "Increased Intracranial Pressure (ICP สูง / สมองบวม)",
      "Acute Angle-Closure Glaucoma (ลดความดันตาฉุกเฉิน)"
    ],
    "traps": [
      "ห้ามใช้เด็ดขาดใน Pulmonary edema / CHF และ Anuria (ไตไม่ขับน้ำออก น้ำจะคั่งท่วมปอด!)"
    ],
    "pk": "IV เท่านั้น (กินไม่ดูดซึม) · ไม่ถูกดูดกลับที่ท่อไต",
    "pearls": "Mannitol = ลด ICP/IOP ทันที แต่จำข้อห้ามตายตัว: ห้ามใช้ใน CHF/น้ำท่วมปอด และ Anuria!"
  },
  {
    "id": "renal-tolvaptan",
    "name": "Tolvaptan (V2 Receptor Antagonist)",
    "shortName": "Tolvaptan",
    "aliases": [
      "tolvaptan",
      "vaptan",
      "conivaptan"
    ],
    "nickname": "วาฬยักษ์บล็อก ADH (ขับน้ำเปล่าล้วนใน SIADH & ADPKD · ระวัง ODS!)",
    "pkmRef": "Wailord",
    "pkmDex": 321,
    "pkmJa": "ホエルオー",
    "group": "renal",
    "mech": "Selective Vasopressin V2 Receptor Antagonist (CD)",
    "mechBrief": "บล็อกตัวรับ ADH (V2) ที่ Collecting duct → ไม่ใส่ Aquaporin-2 → ขับน้ำเปล่าออก (Aquaresis) โดยไม่เสีย Na⁺!",
    "evoChain": "renal_diuretic",
    "evoStage": 9,
    "evoLabel": "V2 Antag · SIADH",
    "accent": "#1d4ed8",
    "secondary": "#e0f2fe",
    "partner": "ห้ามแก้ Na⁺ ขึ้นเร็วเกิน 8–10 mEq/L ใน 24 ชม. (เสี่ยง Osmotic Demyelination Syndrome!)",
    "emblems": [
      {
        "type": "sodium",
        "title": "Overcorrection → Osmotic Demyelination (ODS)!",
        "desc": "ถ้า Na⁺ พุ่งเร็วเกินไป เซลล์ก้านสมอง (Pons) จะลอกปลอกไมอีลินจนอัมพาต Locked-in syndrome!"
      },
      {
        "type": "liver",
        "title": "Hepatotoxicity & Hypernatremia",
        "desc": "เสี่ยงตับอักเสบเมื่อใช้ระยะยาวใน ADPKD"
      }
    ],
    "kills": [
      "Refractory SIADH (Euvolemic Hyponatremia)",
      "ADPKD (ชะลอการโตของถุงน้ำในไต!)"
    ],
    "traps": [
      "ห้ามใช้ใน Hypovolemic hyponatremia · ระวังแก้ Na⁺ เร็วเกินจนเกิด ODS!"
    ],
    "pk": "PO · Metabolize ผ่าน CYP3A4",
    "pearls": "Tolvaptan (V2 blocker) = ขับแต่น้ำเปล่า (Aquaresis) ใช้ใน SIADH & ADPKD · ระวังแก้ Na⁺ เร็วเกิน → ODS!"
  },
  {
    "id": "renal-kayexalate",
    "name": "Patiromer / SZC / SPS (K⁺ Binders)",
    "shortName": "K⁺ Binders",
    "aliases": [
      "kayexalate",
      "sps",
      "patiromer",
      "szc",
      "lokelma"
    ],
    "nickname": "จระเข้น้อยจับ K⁺ ทิ้งทางอุจจาระ (SPS ระวังลำไส้เน่า!)",
    "pkmRef": "Totodile",
    "pkmDex": 158,
    "pkmJa": "ワニノコ",
    "group": "renal",
    "mech": "GI Potassium-Exchange Resin / Binder",
    "mechBrief": "จับ K⁺ ในลำไส้แลกกับ Na⁺ หรือ Ca²⁺ เพื่อขับ K⁺ ออกจากร่างกายจริงทางอุจจาระ",
    "evoChain": "renal_ckd",
    "evoStage": 1,
    "evoLabel": "HyperK⁺ Removal",
    "accent": "#38bdf8",
    "secondary": "#ef4444",
    "partner": "ใช้หลังให้ Ca Gluconate (กันหัวใจ) + Insulin/D50W (ดัน K⁺ เข้าเซลล์) ใน HyperK⁺",
    "emblems": [
      {
        "type": "gut",
        "title": "Colonic Necrosis (เด่นใน SPS/Kayexalate!)",
        "desc": "SPS + Sorbitol เสี่ยงลำไส้ใหญ่ขาดเลือดเน่า (ปัจจุบันนิยม Patiromer หรือ SZC มากกว่า)"
      },
      {
        "type": "potassium",
        "title": "ออกฤทธิ์ช้า (ใช้ขับทิ้งจริง ไม่ใช่กู้ชีพนาทีแรก)",
        "desc": "นาทีแรกของ HyperK⁺ + ECG change ต้องให้ Calcium gluconate ก่อนเสมอ!"
      }
    ],
    "kills": [
      "Hyperkalemia (ขับ K⁺ ออกจากร่างกายจริงทาง GI)",
      "Chronic HyperK⁺ ใน CKD ที่ต้องกิน ACEi/ARB"
    ],
    "traps": [
      "กับดัก: SPS/Patiromer ไม่ออกฤทธิ์ทันที (ต้อง stabilize หัวใจด้วย Ca Gluconate ก่อนถ้าคลื่นหัวใจเปลี่ยน!)"
    ],
    "pk": "PO/Rectal · ไม่ถูกดูดซึมเข้าเลือด",
    "pearls": "จำลำดับ HyperK⁺: ① Ca Gluconate (กันหัวใจ) ② Insulin+D50W / Salbutamol (ซ่อน K⁺) ③ Loop / K⁺ Binder / Dialysis (ขับทิ้งจริง)!"
  },
  {
    "id": "renal-sevelamer",
    "name": "Sevelamer (Phosphate Binder)",
    "shortName": "Sevelamer",
    "aliases": [
      "sevelamer",
      "phosphate binder"
    ],
    "nickname": "จระเข้ดักฟอสเฟตใน CKD (ไร้แคลเซียม · กันหลอดเลือดแข็ง!)",
    "pkmRef": "Croconaw",
    "pkmDex": 159,
    "pkmJa": "アリゲイツ",
    "group": "renal",
    "mech": "Non-Calcium Phosphate Binder (Anion-Exchange Polymer)",
    "mechBrief": "จับฟอสเฟต (PO₄³⁻) จากอาหารในลำไส้ให้ขับออกทางอุจจาระโดยไม่เพิ่มภาระแคลเซียม",
    "evoChain": "renal_ckd",
    "evoStage": 2,
    "evoLabel": "CKD PO₄³⁻ Binder",
    "accent": "#0284c7",
    "secondary": "#fef08a",
    "partner": "ต้องกินพร้อมอาหารทุกมื้อ (เพื่อให้จับฟอสเฟตในมื้ออาหารได้ทันที!)",
    "emblems": [
      {
        "type": "gut",
        "title": "GI Upset / Constipation & ห้ามกินตอนท้องว่าง",
        "desc": "ถ้าไม่กินพร้อมอาหารจะจับฟอสเฟตไม่ได้ผล · และอาจลดการดูดซึมวิตามินละลายในไขมัน/ยาอื่น"
      }
    ],
    "kills": [
      "Hyperphosphatemia ใน CKD / Dialysis (ลด Secondary Hyperparathyroidism & Vascular calcification)"
    ],
    "traps": [
      "ต้องกินพร้อมมื้ออาหารเสมอ! · ข้อดีเหนือ Calcium carbonate คือไม่ทำให้ Hypercalcemia/หลอดเลือดแข็ง"
    ],
    "pk": "PO พร้อมอาหาร · ไม่ถูกดูดซึมเข้ากระแสเลือด",
    "pearls": "Sevelamer = ตัวจับฟอสเฟตไร้แคลเซียมใน CKD-MBD (กินพร้อมอาหารทุกมื้อ)!"
  },
  {
    "id": "renal-calcitriol",
    "name": "Calcitriol (Active Vitamin D)",
    "shortName": "Calcitriol",
    "aliases": [
      "calcitriol",
      "vitamin d",
      "1,25-oh2-d3"
    ],
    "nickname": "ปะการังวิตามินดีพร้อมใช้ (ข้ามไตที่พัง · กด PTH ใน CKD!)",
    "pkmRef": "Corsola",
    "pkmDex": 222,
    "pkmJa": "サニーゴ",
    "group": "renal",
    "mech": "Active 1,25-(OH)₂ Vitamin D₃ (ไม่ต้องพึ่ง 1α-Hydroxylase ที่ไต)",
    "mechBrief": "ออกฤทธิ์ทันทีที่ลำไส้ (ดูดซึม Ca²⁺/PO₄³⁻) และกดต่อมพาราไทรอยด์ลด PTH ใน CKD",
    "evoChain": "renal_ckd",
    "evoStage": 3,
    "evoLabel": "Active Vit D · CKD",
    "accent": "#f472b6",
    "secondary": "#ffffff",
    "partner": "ใช้ใน CKD เพราะไตสร้าง 1α-hydroxylase ไม่ได้ (กิน Vit D ธรรมดาจึงเปลี่ยนเป็น Active form ไม่ได้!)",
    "emblems": [
      {
        "type": "blood",
        "title": "Hypercalcemia & Hyperphosphatemia",
        "desc": "เพิ่มการดูดซึมทั้ง Ca²⁺ และ PO₄³⁻ → ต้องติดตามระดับ Ca/PO₄ เพื่อกันนิ่วและหลอดเลือดแข็ง"
      }
    ],
    "kills": [
      "Secondary Hyperparathyroidism ใน CKD (ไตขาด 1α-hydroxylase!)",
      "Hypoparathyroidism (PTH ต่ำจึงปลุก Vit D เองไม่ได้!)"
    ],
    "traps": [
      "คนไข้ CKD/Hypoparathyroidism ให้ Ergocalciferol/Cholecalciferol ธรรมดาไม่พอ ต้องให้ Calcitriol!"
    ],
    "pk": "PO/IV · ออกฤทธิ์ทันทีไม่ต้องผ่านไต",
    "pearls": "Calcitriol = 1,25-(OH)₂D₃ สำเร็จรูป ข้ามขั้นตอน 1α-hydroxylase ที่ไต → ใช้ใน CKD & Hypoparathyroidism!"
  }
];
  const EXTRA_CVS_RENAL_CHAINS = [
  {
    "id": "cvs_raas",
    "title": "สาย RAAS Blockers (ACEi → ARB → ARNI)",
    "members": [
      "cvs-enalapril",
      "cvs-losartan",
      "cvs-valsartan",
      "cvs-arni"
    ]
  },
  {
    "id": "cvs_ccb",
    "title": "สาย Calcium Channel Blockers (DHP → Non-DHP)",
    "members": [
      "cvs-amlodipine",
      "cvs-nifedipine",
      "cvs-diltiazem",
      "cvs-verapamil"
    ]
  },
  {
    "id": "cvs_bb",
    "title": "สาย Beta-Blockers (Non-Sel → β1 → α1+β)",
    "members": [
      "cvs-propranolol",
      "cvs-metoprolol",
      "cvs-bisoprolol",
      "cvs-carvedilol",
      "cvs-labetalol"
    ]
  },
  {
    "id": "cvs_vaso",
    "title": "สาย Vasodilators & ยาลดความดันพิเศษ",
    "members": [
      "cvs-hydralazine",
      "cvs-methyldopa",
      "cvs-prazosin",
      "cvs-ntg",
      "cvs-nitroprusside"
    ]
  },
  {
    "id": "cvs_arr",
    "title": "สาย Antiarrhythmics & Heart Failure",
    "members": [
      "cvs-amiodarone",
      "cvs-adenosine",
      "cvs-digoxin",
      "cvs-flecainide",
      "cvs-ivabradine"
    ]
  },
  {
    "id": "cvs_anticoag",
    "title": "สาย Anticoagulants & Antiplatelets (Warfarin/Heparin/DOAC/DAPT)",
    "members": [
      "cvs-warfarin",
      "cvs-ufh",
      "cvs-enoxaparin",
      "cvs-doacs",
      "cvs-dabigatran",
      "cvs-aspirin",
      "cvs-clopidogrel",
      "cvs-ticagrelor"
    ]
  },
  {
    "id": "cvs_lipid",
    "title": "สายยาลดไขมัน (Statins · Ezetimibe · Fibrates)",
    "members": [
      "cvs-statins",
      "cvs-ezetimibe",
      "cvs-fenofibrate"
    ]
  },
  {
    "id": "renal_diuretic",
    "title": "สายยาขับปัสสาวะตามท่อไต (Loop → Thiazide → K⁺-Sparing → Osmotic/V2)",
    "members": [
      "renal-furosemide",
      "renal-torsemide",
      "renal-hctz",
      "renal-indapamide",
      "renal-spironolactone",
      "renal-eplerenone",
      "renal-amiloride",
      "renal-mannitol",
      "renal-tolvaptan"
    ]
  },
  {
    "id": "renal_ckd",
    "title": "สายผู้พิทักษ์ CKD & เกลือแร่ (K⁺ Binder · PO₄³⁻ · Active Vit D)",
    "members": [
      "renal-kayexalate",
      "renal-sevelamer",
      "renal-calcitriol"
    ]
  }
];
  Object.assign(SPLIT_CYP_OVERRIDES, {
  "cvs-diltiazem": {
    "role": "inh",
    "iso": "CYP3A4",
    "note": "ยับยั้ง CYP3A4 → เพิ่มระดับ Statins, CNI, DOACs",
    "safeAlt": "Amlodipine (ไม่กวน CYP3A4 เด่น)"
  },
  "cvs-verapamil": {
    "role": "inh",
    "iso": "CYP3A4 · P-gp",
    "note": "ยับยั้ง CYP3A4 & P-gp → ดันระดับ Digoxin และ Statins พุ่งเป็นพิษ!",
    "safeAlt": "ลดโดส Digoxin 50% หรือเลี่ยงคู่กัน"
  },
  "cvs-amiodarone": {
    "role": "inh",
    "iso": "CYP2C9 · 2D6 · 3A4 · P-gp",
    "note": "ยับยั้ง CYP หลายตัว + P-gp → ดัน Warfarin (INR พุ่ง) และ Digoxin พิษ!",
    "safeAlt": "ลดโดส Warfarin & Digoxin 30–50% ทันทีเมื่อเริ่ม Amiodarone"
  }
});

  let _cachedSplitData = null;

  function buildSplitData(baseD) {
    if (_cachedSplitData) return _cachedSplitData;
    if (!baseD || !Array.isArray(baseD.PHARMAMONS)) return baseD;

    const newList = [];
    const legacyToSplit = Object.assign({}, DEDUP_LEGACY_MAP);
    const splitToLegacy = {};
    let seq = 1;

    baseD.PHARMAMONS.forEach(p => {
      // Skip deduplicated CNS NSAIDs parent (cards live under MSK NSAIDs & cross-link cleanly)
      if (p.id === 'cns-nsaids') {
        return;
      }

      const forms = Array.isArray(p.forms) && p.forms.length ? p.forms : null;
      if (!forms) {
        const sMeta = SINGLE_DEX[p.id] || {};
        const card = Object.assign({}, p, {
          num: String(seq++).padStart(3, '0'),
          pkmDex: sMeta.dex || null,
          pkmRef: sMeta.pkmRef || p.pkmRef,
          pkmJa: sMeta.pkmJa || p.pkmJa,
          legacyId: p.id,
          forms: null
        });
        newList.push(card);
        legacyToSplit[p.id] = [p.id];
        splitToLegacy[p.id] = p.id;
        return;
      }

      const childIds = [];
      forms.forEach((f, idx) => {
        const spec = SPLIT_SPECS[f.id];
        if (!spec) return; // e.g., deduplicated tigecycline inside tetra

        const kills = [];
        if (f.use) kills.push(f.use);
        (p.kills || []).forEach(k => {
          if (!kills.includes(k)) kills.push(k);
        });

        const emblems = (Array.isArray(f.emblems) && f.emblems.length)
          ? f.emblems
          : (p.emblems || []);

        const doctorCards = (Array.isArray(f.doctorCards) && f.doctorCards.length)
          ? f.doctorCards
          : (p.doctorCards || []);

        const card = {
          id: f.id,
          num: String(seq++).padStart(3, '0'),
          name: f.name,
          shortName: f.short || f.name,
          aliases: f.aliases || [],
          nickname: (f.short ? f.short + ' · ' : '') + (p.nickname || p.mech || ''),
          pkmRef: spec.pkmRef,
          pkmDex: spec.dex,
          pkmJa: spec.pkmJa,
          group: p.group,
          mech: p.mech,
          mechBrief: f.mechBrief || p.mechBrief || '',
          evoChain: p.evoChain,
          evoStage: (p.evoStage || 1),
          evoLabel: spec.evoLabel || p.evoLabel || '',
          accent: f.haloColor || spec.accent || p.accent,
          secondary: spec.secondary || p.secondary,
          partner: p.partner,
          emblems: emblems,
          kills: kills.slice(0, 5),
          traps: p.traps || [],
          pk: p.pk || '',
          pearls: f.pearls || p.pearls || '',
          tagTeams: p.tagTeams || [],
          rivals: p.rivals || [],
          doctorCards: doctorCards,
          legacyId: p.id,
          familyGroup: p.name,
          forms: null
        };

        newList.push(card);
        childIds.push(f.id);
        splitToLegacy[f.id] = p.id;
      });

      if (childIds.length) {
        legacyToSplit[p.id] = childIds;
      }
    });

    // Append S8 CVS & S9 Renal individual drug cards
    EXTRA_CVS_RENAL_CARDS.forEach(ec => {
      const card = Object.assign({}, ec, {
        num: String(seq++).padStart(3, '0'),
        legacyId: ec.id,
        tagTeams: ec.tagTeams || [],
        rivals: ec.rivals || [],
        doctorCards: ec.doctorCards || [],
        forms: null
      });
      newList.push(card);
      legacyToSplit[ec.id] = [ec.id];
      splitToLegacy[ec.id] = ec.id;
    });

    const byId = Object.fromEntries(newList.map(p => [p.id, p]));

    // Expand EVO_CHAINS so every member legacyId expands to all its split individual drug cards!
    const newEvoChains = (baseD.EVO_CHAINS || []).map(ch => {
      const expanded = [];
      (ch.members || []).forEach(mid => {
        const kids = legacyToSplit[mid];
        if (kids && kids.length) {
          kids.forEach(kid => {
            if (byId[kid] && !expanded.includes(kid)) expanded.push(kid);
          });
        } else if (byId[mid] && !expanded.includes(mid)) {
          expanded.push(mid);
        }
      });
      return Object.assign({}, ch, { members: expanded });
    }).filter(ch => ch.members.length > 0);
    EXTRA_CVS_RENAL_CHAINS.forEach(ch => newEvoChains.push(ch));

    // Expand TAG_TEAMS & RIVALS drug IDs to primary split card IDs
    const mapId = id => {
      if (byId[id]) return id;
      const kids = legacyToSplit[id];
      return (kids && kids[0]) || id;
    };

    const newTagTeams = (baseD.TAG_TEAMS || []).map(tt => Object.assign({}, tt, {
      drugs: (tt.drugs || []).map(mapId)
    }));

    const newRivals = (baseD.RIVALS || []).map(rv => Object.assign({}, rv, {
      drug: rv.drug ? mapId(rv.drug) : rv.drug,
      drugs: rv.drugs ? rv.drugs.map(mapId) : rv.drugs
    }));

    // Update DRUG_GROUPS 'all' label count
    const newGroups = (baseD.DRUG_GROUPS || []).map(g =>
      g.id === 'all' ? Object.assign({}, g, { label: 'ทั้งหมด (' + newList.length + ')' }) : g
    );
    if (!newGroups.some(g => g.id === 'cvs')) newGroups.push({ id: 'cvs', label: 'CVS (หัวใจ/หลอดเลือด)', color: '#fb7185' });
    if (!newGroups.some(g => g.id === 'renal')) newGroups.push({ id: 'renal', label: 'Renal (ไต/ขับปัสสาวะ)', color: '#38bdf8' });

    _cachedSplitData = Object.assign({}, baseD, {
      PHARMAMONS: newList,
      byId: byId,
      EVO_CHAINS: newEvoChains,
      TAG_TEAMS: newTagTeams,
      RIVALS: newRivals,
      DRUG_GROUPS: newGroups,
      isSplitMode: true,
      legacyToSplit: legacyToSplit,
      splitToLegacy: splitToLegacy,
      SPLIT_CYP_OVERRIDES: SPLIT_CYP_OVERRIDES,
      resolveId: mapId
    });

    return _cachedSplitData;
  }

  // Non-destructively migrate mastered & starred status from legacy card IDs to split individual cards
  function migrateProgress(state, splitD) {
    if (!state || !splitD || !splitD.legacyToSplit) return false;
    state.pharmamon = state.pharmamon || {};
    const pm = state.pharmamon;
    let changed = false;
    Object.keys(splitD.legacyToSplit).forEach(legId => {
      const entry = pm[legId];
      if (!entry || (!entry.done && !entry.star)) return;
      const kids = splitD.legacyToSplit[legId];
      if (!Array.isArray(kids)) return;
      kids.forEach(kid => {
        if (kid === legId) return;
        if (!pm[kid]) {
          pm[kid] = {
            done: !!entry.done,
            star: !!entry.star,
            updated: entry.updated || Date.now(),
            migratedFrom: legId
          };
          changed = true;
        }
      });
    });
    return changed;
  }

  window.POKEDRUG_SPLIT = {
    buildSplitData,
    migrateProgress,
    SPLIT_CYP_OVERRIDES
  };
})();
