/* Sky Garden Farm — Zone Config, Chapter Mapping & Tier Thresholds (v3 Monument Valley Minimal) */
(function () {
  const FARM_ZONES_CONFIG = [
    {
      id: 'MSK',
      chId: 'kt-msk',
      label: 'MSK',
      zoneName: 'น้ำตกสายรุ้ง & ป่าเมเปิ้ล',
      icon: '🍁',
      badge: { x: 21, y: 20 },
      mask: { cx: 185, cy: 230, rx: 165, ry: 170 }
    },
    {
      id: 'Repro',
      chId: 'kt-repro',
      label: 'Repro',
      zoneName: 'โรงนาแดง & ลูกเจี๊ยบ',
      icon: '🐔',
      badge: { x: 33, y: 47 },
      mask: { cx: 335, cy: 415, rx: 95, ry: 85 }
    },
    {
      id: 'B10',
      chId: 'b10',
      label: 'B10',
      zoneName: 'ศาลาโดมทานตะวัน & ผึ้ง',
      icon: '🐝',
      badge: { x: 52, y: 26 },
      mask: { cx: 530, cy: 195, rx: 135, ry: 120 }
    },
    {
      id: 'B5',
      chId: 'b5',
      label: 'B5',
      zoneName: 'ลานแกะ & หมาป่าเนียน',
      icon: '🐑',
      badge: { x: 82, y: 36 },
      mask: { cx: 820, cy: 275, rx: 145, ry: 125 }
    },
    {
      id: 'B6',
      chId: 'b6',
      label: 'B6',
      zoneName: 'สระเป็ดสะพานไม้ & ดอกบัว',
      icon: '🦆',
      badge: { x: 18, y: 69 },
      mask: { cx: 185, cy: 600, rx: 145, ry: 105 }
    },
    {
      id: 'B4',
      chId: 'b4',
      label: 'B4',
      zoneName: 'ลานซากุระกลางฟ้า',
      icon: '🌸',
      badge: { x: 49, y: 61 },
      mask: { cx: 495, cy: 525, rx: 85, ry: 85 }
    },
    {
      id: 'RS',
      chId: 'kt-rs',
      label: 'RS',
      zoneName: 'หอคอยชมพูคริสตัล',
      icon: '🏡',
      badge: { x: 69, y: 63 },
      mask: { cx: 690, cy: 520, rx: 85, ry: 115 }
    },
    {
      id: 'B3',
      chId: 'b3',
      label: 'B3',
      zoneName: 'ทุ่งวัวนม & สวนผลไม้',
      icon: '🐄',
      badge: { x: 86, y: 62 },
      mask: { cx: 845, cy: 565, rx: 115, ry: 95 }
    },
    {
      id: 'B7',
      chId: 'b7',
      label: 'B7',
      zoneName: 'คอกหมูชมพู & ทุ่งดอกไม้',
      icon: '🐷',
      badge: { x: 17, y: 92 },
      mask: { cx: 190, cy: 820, rx: 135, ry: 105 }
    },
    {
      id: 'Parasit',
      chId: 'kt-parasit',
      label: 'Parasit',
      zoneName: 'บันไดโคมไฟ & หิ่งห้อย',
      icon: '🦋',
      badge: { x: 36, y: 73 },
      mask: { cx: 372, cy: 655, rx: 85, ry: 85 }
    },
    {
      id: 'B9',
      chId: 'b9',
      label: 'B9',
      zoneName: 'สระปลาคราฟ & บัวเรืองแสง',
      icon: '🐟',
      badge: { x: 54, y: 93 },
      mask: { cx: 545, cy: 824, rx: 140, ry: 100 }
    },
    {
      id: 'B8',
      chId: 'b8',
      label: 'B8',
      zoneName: 'กังหันลม & แปลงพืชสวน',
      icon: '🥕',
      badge: { x: 82, y: 92 },
      mask: { cx: 812, cy: 810, rx: 135, ry: 105 }
    }
  ];

  const FARM_TIER_THRESHOLDS = {
    tier2Min: 40, // 40% - 79% -> Tier 2 (Flourishing)
    tier3Min: 80  // 80% - 100% -> Tier 3 (Celestial Sanctuary)
  };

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
    MIXED_PREVIEW_PCT,
    PREVIEW_MODES,
    BY_CH_ID,
    BY_ZONE_ID,
    tierOf
  };
})();
