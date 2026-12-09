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
