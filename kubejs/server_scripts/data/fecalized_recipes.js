// E:\mcnh\kubejs\server_scripts\data\fecalized_recipes.js
// 粪化湿件升级链配方 LV1-LV4

ServerEvents.recipes(event => {

  // ============================================================
  // LV1: 粪化湿件由 poopsky 内部处理（苍蝇→MEK粉碎机→fecalized_wet_component）
  // ============================================================

  // ============================================================
  // LV1 → LV2: 湿态粪件（LV1）→ 熔炉 → 干态粪件（LV2）
  // ============================================================
  event.smelting('poopsky:fecalized_dried_component', 'poopsky:fecalized_wet_component');

  // ============================================================
  // LV2 脏版: 干净LV2 → Create粉碎 → 不洁LV2（概率产出）
  // ============================================================
  event.custom({
    type: 'create:crushing',
    ingredients: [{ item: 'poopsky:fecalized_dried_component' }],
    processing_time: 100,
    results: [
      { id: 'poopsky:fecalized_dirty_dried_component', amount: 1, chance: 0.4 },
      { id: 'poopsky:fecalized_dirty_dried_component', amount: 1, chance: 0.3 }
    ]
  });

  // ============================================================
  // LV2 → LV3: 干态粪件（LV2）→ MEK富集仓 → 富集粪件（LV3）
  // ============================================================
  event.custom({
    type: 'mekanism:enriching',
    input: { item: 'poopsky:fecalized_dried_component', count: 1 },
    output: { id: 'poopsky:fecalized_enriched_component', count: 1 }
  });

  // ============================================================
  // LV3 脏版: 干净LV3 → Create粉碎 → 不洁LV3（概率产出）
  // ============================================================
  event.custom({
    type: 'create:crushing',
    ingredients: [{ item: 'poopsky:fecalized_enriched_component' }],
    processing_time: 100,
    results: [
      { id: 'poopsky:fecalized_dirty_enriched_component', amount: 1, chance: 0.4 },
      { id: 'poopsky:fecalized_dirty_enriched_component', amount: 1, chance: 0.3 }
    ]
  });

  // ============================================================
  // LV3 → LV4: 富集粪件（LV3）→ Create装配线 → 压缩粪件（LV4）
  //   步骤: 冲压×3 + 机械手给龙尘
  // ============================================================
  event.custom({
    type: 'create:sequenced_assembly',
    ingredient: { item: 'poopsky:fecalized_enriched_component' },
    transitional_item: { id: 'poopsky:fecalized_enriched_component', amount: 1 },
    sequence: [
      { type: 'create:pressing', ingredients: [{ item: 'poopsky:fecalized_enriched_component' }], results: [{ id: 'poopsky:fecalized_enriched_component', amount: 1 }] },
      { type: 'create:pressing', ingredients: [{ item: 'poopsky:fecalized_enriched_component' }], results: [{ id: 'poopsky:fecalized_enriched_component', amount: 1 }] },
      { type: 'create:pressing', ingredients: [{ item: 'poopsky:fecalized_enriched_component' }], results: [{ id: 'poopsky:fecalized_enriched_component', amount: 1 }] },
      { type: 'create:deploying', ingredients: [{ item: 'poopsky:fecalized_enriched_component' }, { item: 'draconicevolution:draconium_dust' }], results: [{ id: 'poopsky:fecalized_enriched_component', amount: 1 }] }
    ],
    results: [
      { id: 'poopsky:fecalized_compressed_component', amount: 1, chance: 0.7 },
      { id: 'poopsky:fecalized_dirty_compressed_component', amount: 1, chance: 0.3 }
    ],
    loops: 1
  });

  // ============================================================
  // 通用: 不洁版本 → Create水洗 → 干净版本
  // ============================================================
  const washMap = {
    'poopsky:fecalized_dirty_wet_component': 'poopsky:fecalized_wet_component',
    'poopsky:fecalized_dirty_dried_component': 'poopsky:fecalized_dried_component',
    'poopsky:fecalized_dirty_enriched_component': 'poopsky:fecalized_enriched_component',
    'poopsky:fecalized_dirty_compressed_component': 'poopsky:fecalized_compressed_component'
  };

  for (const [dirty, clean] of Object.entries(washMap)) {
    event.custom({
      type: 'create:splashing',
      ingredients: [{ item: dirty }],
      results: [{ id: clean, amount: 1 }]
    });
  }

});
