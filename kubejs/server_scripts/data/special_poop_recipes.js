// E:\mcnh\kubejs\server_scripts\data\special_poop_recipes.js
// 特殊粪便配方：钻石/绿宝石/紫水晶/龙尘/觉醒龙尘

ServerEvents.recipes(event => {
  // ============================================================
  // 进阶粪便：粪便 + 8材料 = 特殊粪便
  // ============================================================
  event.shaped('poopsky:diamond_poop', [
    'DDD',
    'DPD',
    'DDD'
  ], { D: 'minecraft:diamond', P: 'poopsky:poop' });

  event.shaped('poopsky:emerald_poop', [
    'EEE',
    'EPE',
    'EEE'
  ], { E: 'minecraft:emerald', P: 'poopsky:poop' });

  event.shaped('poopsky:amethyst_poop', [
    'AAA',
    'APA',
    'AAA'
  ], { A: 'minecraft:amethyst_shard', P: 'poopsky:poop' });

  event.shaped('poopsky:draconium_poop', [
    'DDD',
    'DPD',
    'DDD'
  ], { D: 'draconicevolution:draconium_dust', P: 'poopsky:poop' });

  // ============================================================
  // 高级/终级粪便：特殊粪便 + 8材料 = 更高一级
  // ============================================================
  event.shaped('poopsky:netherite_poop', [
    'NNN',
    'NDN',
    'NNN'
  ], { N: 'minecraft:netherite_scrap', D: 'poopsky:diamond_poop' });

  event.shaped('poopsky:awakened_draconium_poop', [
    'AAA',
    'ADA',
    'AAA'
  ], { A: 'draconicevolution:awakened_draconium_dust', D: 'poopsky:draconium_poop' });

  // ============================================================
  // 粪便块合成/拆解（9个=1块）
  // ============================================================
  const poopTypes = ['diamond', 'emerald', 'amethyst', 'draconium', 'awakened_draconium'];
  for (const type of poopTypes) {
    const poopItem = 'poopsky:' + type + '_poop';
    const blockItem = 'poopsky:' + type + '_poop_block';

    // 9个合成块
    event.shaped(blockItem, [
      'PPP',
      'PPP',
      'PPP'
    ], { P: poopItem });

    // 块拆成9个
    event.shapeless(poopItem, [blockItem]);
  }

});
