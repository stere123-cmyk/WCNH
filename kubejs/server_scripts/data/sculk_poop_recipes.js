// E:\mcnh\kubejs\server_scripts\data\sculk_poop_recipes.js
// 幽匿粪便 + 更新粪坑芯核配方

ServerEvents.recipes(event => {

  // ============================================================
  // 幽匿粪便：粪便 + 回响碎片 + 幽匿脉络 + 幽匿催生体
  // ============================================================
  event.shaped('poopsky:sculk_poop', [
    'SVS',
    'EPE',
    'SCS'
  ], {
    S: 'minecraft:sculk_vein',
    V: 'minecraft:sculk',
    E: 'minecraft:echo_shard',
    P: 'poopsky:poop',
    C: 'minecraft:sculk_catalyst'
  });

  // 幽匿粪便块 9合1/1拆9
  event.shaped('poopsky:sculk_poop_block', [
    'SSS',
    'SSS',
    'SSS'
  ], { S: 'poopsky:sculk_poop' });

  event.shapeless('poopsky:sculk_poop', ['poopsky:sculk_poop_block']);

  // ============================================================
  // 粪坑芯核（7材料版）
  // 赛特斯石英 + 钻石粪块 + 绿宝石粪块 + 紫水晶粪块 + 龙尘粪块 + 干粪便块 + 粪化湿件
  // ============================================================
  event.shapeless('poopsky:pit_core_chip', [
    'ae2:certus_quartz_crystal',
    'poopsky:diamond_poop_block',
    'poopsky:emerald_poop_block',
    'poopsky:amethyst_poop_block',
    'poopsky:draconium_poop_block',
    'poopsky:dried_poop_block',
    'poopsky:fecalized_wet_component'
  ]);

});
