// E:\mcnh\kubejs\startup_scripts\fecalized_components.js
// 注册粪化湿件升级链物品

StartupEvents.registry('item', event => {
  // LV1 不洁版
  event.create('poopsky:fecalized_dirty_wet_component')
    .texture('poopsky:item/fecalized_dirty_wet_component')
    .displayName('不洁湿态粪件（1级 LV1）');

  // LV2 干净版
  event.create('poopsky:fecalized_dried_component')
    .texture('poopsky:item/fecalized_dried_component')
    .displayName('干态粪件（2级 LV2）');

  // LV2 不洁版
  event.create('poopsky:fecalized_dirty_dried_component')
    .texture('poopsky:item/fecalized_dirty_dried_component')
    .displayName('不洁干态粪件（2级 LV2）');

  // LV3 干净版
  event.create('poopsky:fecalized_enriched_component')
    .texture('poopsky:item/fecalized_enriched_component')
    .displayName('富集粪件（3级 LV3）');

  // LV3 不洁版
  event.create('poopsky:fecalized_dirty_enriched_component')
    .texture('poopsky:item/fecalized_dirty_enriched_component')
    .displayName('不洁富集粪件（3级 LV3）');

  // LV4 干净版
  event.create('poopsky:fecalized_compressed_component')
    .texture('poopsky:item/fecalized_compressed_component')
    .displayName('压缩粪件（4级 LV4）');

  // LV4 不洁版
  event.create('poopsky:fecalized_dirty_compressed_component')
    .texture('poopsky:item/fecalized_dirty_compressed_component')
    .displayName('不洁压缩粪件（4级 LV4）');
});
