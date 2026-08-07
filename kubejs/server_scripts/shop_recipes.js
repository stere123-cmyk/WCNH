// E:\mcnh\kubejs\server_scripts\shop_recipes.js
// 通用商店配方：多币种收费（代币不互通，防跳阶段）
//   - 基础币 coin_basic  → 基础物资
//   - 科技币 coin_tech   → 中高级物资
//   - 龙币   coin_dragon → 龙之研究物品（只能从龙任务线获得）
// 机器：poopsky:exchange_machine（CustomMachinery）
// 另含各币种的合成配方（任务奖励之外的低保底获取）

ServerEvents.recipes(event => {
  const cm = event.recipes.custommachinery;
  const B = 'poopsky:coin_basic';
  const T = 'poopsky:coin_tech';
  const D = 'poopsky:coin_dragon';

  // ===== 基础物资（基础币）=====
  cm.custom_machine('poopsky:exchange_machine', 20)
    .requireItem(B, 'input')
    .produceItem('4x minecraft:iron_ingot', 'output')
    .id('poopsky:shop/iron');

  cm.custom_machine('poopsky:exchange_machine', 20)
    .requireItem(B, 'input')
    .produceItem('4x minecraft:gold_ingot', 'output')
    .id('poopsky:shop/gold');

  cm.custom_machine('poopsky:exchange_machine', 20)
    .requireItem('2x poopsky:coin_basic', 'input')
    .produceItem('minecraft:diamond', 'output')
    .id('poopsky:shop/diamond');

  cm.custom_machine('poopsky:exchange_machine', 20)
    .requireItem(B, 'input')
    .produceItem('4x minecraft:emerald', 'output')
    .id('poopsky:shop/emerald');

  cm.custom_machine('poopsky:exchange_machine', 20)
    .requireItem('2x poopsky:coin_basic', 'input')
    .produceItem('2x minecraft:ender_pearl', 'output')
    .id('poopsky:shop/ender_pearl');

  cm.custom_machine('poopsky:exchange_machine', 20)
    .requireItem(B, 'input')
    .produceItem('16x minecraft:glowstone_dust', 'output')
    .id('poopsky:shop/glowstone');

  cm.custom_machine('poopsky:exchange_machine', 20)
    .requireItem(B, 'input')
    .produceItem('16x minecraft:redstone', 'output')
    .id('poopsky:shop/redstone');

  cm.custom_machine('poopsky:exchange_machine', 20)
    .requireItem(B, 'input')
    .produceItem('16x poopsky:poop_block', 'output')
    .id('poopsky:shop/poop_block');

  // ===== 中高级物资（科技币）=====
  cm.custom_machine('poopsky:exchange_machine', 20)
    .requireItem('2x poopsky:coin_tech', 'input')
    .produceItem('minecraft:netherite_scrap', 'output')
    .id('poopsky:shop/netherite_scrap');

  cm.custom_machine('poopsky:exchange_machine', 20)
    .requireItem(T, 'input')
    .produceItem('poopsky:blank_card', 'output')
    .id('poopsky:shop/blank_card');

  cm.custom_machine('poopsky:exchange_machine', 20)
    .requireItem('2x poopsky:coin_tech', 'input')
    .produceItem('poopsky:fly_card', 'output')
    .id('poopsky:shop/fly_card');

  cm.custom_machine('poopsky:exchange_machine', 20)
    .requireItem('2x poopsky:coin_tech', 'input')
    .produceItem('poopsky:diamond_poop_block', 'output')
    .id('poopsky:shop/diamond_poop_block');

  // ===== 龙之研究物品（龙币，只能通过龙任务线获得）=====
  cm.custom_machine('poopsky:exchange_machine', 20)
    .requireItem('2x poopsky:coin_dragon', 'input')
    .produceItem('4x draconicevolution:draconium_dust', 'output')
    .id('poopsky:shop/draconium_dust');

  cm.custom_machine('poopsky:exchange_machine', 20)
    .requireItem('4x poopsky:coin_dragon', 'input')
    .produceItem('draconicevolution:awakened_draconium_dust', 'output')
    .id('poopsky:shop/awakened_draconium_dust');

  cm.custom_machine('poopsky:exchange_machine', 20)
    .requireItem('6x poopsky:coin_dragon', 'input')
    .produceItem('poopsky:fly_dragon_dust', 'output')
    .id('poopsky:shop/fly_dragon_dust');

  cm.custom_machine('poopsky:exchange_machine', 20)
    .requireItem('12x poopsky:coin_dragon', 'input')
    .produceItem('poopsky:fly_awakened_dragon', 'output')
    .id('poopsky:shop/fly_awakened_dragon');

  // ===== 币种合成配方（低保底获取，任务奖励为主）=====
  // 基础币：8 金粒 + 1 绿宝石 → 1 基础币
  event.shaped('1x poopsky:coin_basic', [
    'GGG',
    'GEG',
    'GGG'
  ], {
    G: 'minecraft:gold_nugget',
    E: 'minecraft:emerald',
  });

  // 科技币：8 基础币 + 1 下界合金碎片 → 1 科技币（向上合成，不互通向下）
  event.shaped('1x poopsky:coin_tech', [
    'BBB',
    'BNB',
    'BBB'
  ], {
    B: 'poopsky:coin_basic',
    N: 'minecraft:netherite_scrap',
  });

  // 龙币：8 科技币 + 1 龙尘 → 1 龙币
  event.shaped('1x poopsky:coin_dragon', [
    'TTT',
    'TDT',
    'TTT'
  ], {
    T: 'poopsky:coin_tech',
    D: 'draconicevolution:draconium_dust',
  });
});
