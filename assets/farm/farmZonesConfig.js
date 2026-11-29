/* Sky Garden Farm — Zone Config, Chapter Mapping & Tier Thresholds */
(function () {
  const FARM_ZONES_CONFIG = [
    {
      id: 'MSK',
      chId: 'kt-msk',
      label: 'MSK',
      zoneName: 'น้ำตกสายรุ้ง & ป่าเมเปิ้ล',
      icon: '🍁',
      badge: { x: 22, y: 16 },
      mask: { cx: 185, cy: 235, rx: 205, ry: 220 },
      fx: { type: 'waterfall', anchorX: 15, anchorY: 22 }
    },
    {
      id: 'Repro',
      chId: 'kt-repro',
      label: 'Repro',
      zoneName: 'เล้าไก่แดง & ลูกเจี๊ยบ',
      icon: '🐔',
      badge: { x: 33, y: 47 },
      mask: { cx: 335, cy: 405, rx: 115, ry: 100 },
      fx: { type: 'barn', anchorX: 33, anchorY: 39 }
    },
    {
      id: 'B10',
      chId: 'b10',
      label: 'B10',
      zoneName: 'ศาลาคริสตัล ทานตะวัน & รังผึ้ง',
      icon: '🐝',
      badge: { x: 52, y: 26 },
      mask: { cx: 520, cy: 175, rx: 155, ry: 145 },
      fx: { type: 'sunflower-bees', anchorX: 54, anchorY: 16 }
    },
    {
      id: 'B5',
      chId: 'b5',
      label: 'B5',
      zoneName: 'ทุ่งแกะ & หมาป่าเนียน',
      icon: '🐑',
      badge: { x: 83, y: 37 },
      mask: { cx: 830, cy: 260, rx: 175, ry: 145 },
      fx: { type: 'meadow', anchorX: 82, anchorY: 25 }
    },
    {
      id: 'B6',
      chId: 'b6',
      label: 'B6',
      zoneName: 'สระเป็ดสะพานไม้ & ดอกบัว',
      icon: '🦆',
      badge: { x: 17, y: 70 },
      mask: { cx: 175, cy: 585, rx: 175, ry: 145 },
      fx: { type: 'duck-pond', anchorX: 19, anchorY: 60 }
    },
    {
      id: 'B4',
      chId: 'b4',
      label: 'B4',
      zoneName: 'ซากุระกลางฟ้า & สะพานพาสเทล',
      icon: '🌸',
      badge: { x: 49, y: 61 },
      mask: { cx: 490, cy: 535, rx: 105, ry: 100 },
      fx: { type: 'sakura', anchorX: 49, anchorY: 52 }
    },
    {
      id: 'RS',
      chId: 'kt-rs',
      label: 'RS',
      zoneName: 'หอคอยชมพูคริสตัล',
      icon: '🏡',
      badge: { x: 69, y: 64 },
      mask: { cx: 690, cy: 540, rx: 100, ry: 130 },
      fx: { type: 'tower', anchorX: 69, anchorY: 52 }
    },
    {
      id: 'B3',
      chId: 'b3',
      label: 'B3',
      zoneName: 'ทุ่งวัวนม & สวนแอปเปิล',
      icon: '🐄',
      badge: { x: 86, y: 63 },
      mask: { cx: 860, cy: 550, rx: 130, ry: 120 },
      fx: { type: 'cow-meadow', anchorX: 85, anchorY: 55 }
    },
    {
      id: 'B7',
      chId: 'b7',
      label: 'B7',
      zoneName: 'คอกหมูชมพู & ทุ่งดอกไม้',
      icon: '🐷',
      badge: { x: 16, y: 93 },
      mask: { cx: 175, cy: 830, rx: 175, ry: 150 },
      fx: { type: 'pig-pen', anchorX: 17, anchorY: 82 }
    },
    {
      id: 'Parasit',
      chId: 'kt-parasit',
      label: 'Parasit',
      zoneName: 'ม้านั่งโคมไฟ & หิ่งห้อย',
      icon: '🦋',
      badge: { x: 36, y: 73 },
      mask: { cx: 365, cy: 655, rx: 95, ry: 95 },
      fx: { type: 'lantern-bench', anchorX: 38, anchorY: 61 }
    },
    {
      id: 'B9',
      chId: 'b9',
      label: 'B9',
      zoneName: 'สระปลาคราฟ & บัวเรืองแสง',
      icon: '🐟',
      badge: { x: 54, y: 93 },
      mask: { cx: 540, cy: 840, rx: 170, ry: 140 },
      fx: { type: 'koi-pond', anchorX: 54, anchorY: 82 }
    },
    {
      id: 'B8',
      chId: 'b8',
      label: 'B8',
      zoneName: 'กังหันลม & แปลงพืชสวน',
      icon: '🥕',
      badge: { x: 82, y: 93 },
      mask: { cx: 820, cy: 810, rx: 165, ry: 150 },
      fx: { type: 'crops', anchorX: 82, anchorY: 80 }
    }
  ];

  const FARM_TIER_THRESHOLDS = {
    tier2Min: 40, // 40% - 79% -> sky-farm-tier2.jpg
    tier3Min: 80  // 80% - 100% -> sky-farm-tier3.jpg
  };

  const FARM_LAYERS = {
    tier1: 'assets/farm/sky-farm-tier1.jpg',
    tier2: 'assets/farm/sky-farm-tier2.jpg',
    tier3: 'assets/farm/sky-farm-tier3.jpg'
  };

  // Mixed preview distribution showcasing all 3 tiers simultaneously across the 12 islands
  const MIXED_PREVIEW_PCT = {
    MSK: 92,
    Repro: 58,
    B10: 88,
    B5: 62,
    B6: 54,
    B4: 85,
    RS: 90,
    B3: 20,
    B7: 95,
    Parasit: 48,
    B9: 86,
    B8: 15
  };

  const PREVIEW_MODES = [
    { key: 'live', label: 'จริง (Live)' },
    { key: '0', label: '0%' },
    { key: '50', label: '50%' },
    { key: '100', label: '100%' },
    { key: 'mixed', label: 'ผสม (Mixed)' }
  ];

  const BY_CH_ID = {};
  const BY_ZONE_ID = {};
  FARM_ZONES_CONFIG.forEach(z => {
    BY_CH_ID[z.chId] = z;
    BY_ZONE_ID[z.id] = z;
  });

  function tierOf(pct) {
    if (pct >= FARM_TIER_THRESHOLDS.tier3Min) return 3;
    if (pct >= FARM_TIER_THRESHOLDS.tier2Min) return 2;
    return 1;
  }

  window.SKY_FARM_CONFIG = {
    FARM_ZONES_CONFIG,
    FARM_TIER_THRESHOLDS,
    FARM_LAYERS,
    MIXED_PREVIEW_PCT,
    PREVIEW_MODES,
    BY_CH_ID,
    BY_ZONE_ID,
    tierOf
  };
})();
