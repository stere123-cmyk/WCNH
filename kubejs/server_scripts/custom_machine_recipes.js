// E:\mcnh\kubejs\server_scripts\custom_machine_recipes.js
// CustomMachinery 4 台机器配方（Mek 风格机器）

const CM_MINERALS = ['diamond', 'emerald', 'amethyst', 'draconium', 'awakened_draconium', 'netherite', 'sculk'];

const CM_POOP_BLOCKS = {
  diamond: 'poopsky:diamond_poop_block',
  emerald: 'poopsky:emerald_poop_block',
  amethyst: 'poopsky:amethyst_poop_block',
  draconium: 'poopsky:draconium_poop_block',
  awakened_draconium: 'poopsky:awakened_draconium_poop_block',
  netherite: 'poopsky:netherite_poop_block',
  sculk: 'poopsky:sculk_poop_block',
};

const CM_MINERAL_BLOCKS = {
  diamond: 'minecraft:diamond_block',
  emerald: 'minecraft:emerald_block',
  amethyst: 'minecraft:amethyst_block',
  draconium: 'draconicevolution:draconium_block',
  awakened_draconium: 'draconicevolution:awakened_draconium_block',
  netherite: 'minecraft:netherite_block',
  sculk: 'minecraft:sculk',
};

// 粪化加工中心多方块：机器贴前层中心，其余 26 格全是母岩
const REACTOR_PATTERN = [
  ['aaa', 'aaa', 'aaa'],
  ['aaa', 'aaa', 'ama'],
  ['aaa', 'aaa', 'aaa'],
];

function reactorIsBudding(id) {
  return id === 'poopsky:fecal_budding_deactivated' || /^poopsky:fecal_\w+_budding_[0-4]$/.test(id);
}

ServerEvents.recipes(event => {
  const cm = event.recipes.custommachinery;

  // ===== 高压机：粪碳 -> 煤 -> 钻石 =====
  cm.custom_machine('poopsky:press', 100)
    .requireItem('poopsky:fecal_coal', 'input')
    .produceItem('minecraft:coal', 'output')
    .id('poopsky:press/coal');

  cm.custom_machine('poopsky:press', 800)
    .requireItem('minecraft:coal', 'input')
    .produceItem('minecraft:diamond', 'output')
    .id('poopsky:press/diamond');

  // ===== 炼粪锅：材料x2 + 粪水500 + 粪碳 -> 药水 =====
  const CAULDRON_RECIPES = [
    ['poopsky:fecal_mushroom', 'minecraft:rotten_flesh', 'poopsky:stink_potion'],
    ['poopsky:fecal_flower_purple', 'minecraft:honey_bottle', 'poopsky:fragrance_potion'],
    ['poopsky:fecal_flower_red', 'poopsky:nitrogen_crystal', 'poopsky:rot_bomb'],
    ['poopsky:fecal_mushroom', 'minecraft:gold_nugget', 'poopsky:allure_incense'],
    ['poopsky:stink_potion', 'minecraft:redstone', 'poopsky:stink_potion_long'],
    ['poopsky:stink_potion', 'minecraft:glowstone_dust', 'poopsky:stink_potion_strong'],
    ['poopsky:stink_potion', 'minecraft:gunpowder', 'poopsky:stink_potion_splash'],
    ['poopsky:fragrance_potion', 'minecraft:redstone', 'poopsky:fragrance_potion_long'],
    ['poopsky:fragrance_potion', 'minecraft:glowstone_dust', 'poopsky:fragrance_potion_strong'],
    ['poopsky:fragrance_potion', 'minecraft:gunpowder', 'poopsky:fragrance_potion_splash'],
  ];
  for (const [a, b, out] of CAULDRON_RECIPES) {
    cm.custom_machine('poopsky:fecal_cauldron', 400)
      .requireItem(a, 'input1')
      .requireItem(b, 'input2')
      .requireFluid('500x poopsky:fecal_water', 'fecal_water')
      .requireItem('poopsky:fecal_coal', 'fuel')
      .produceItem(out, 'output')
      .id(`poopsky:cauldron/${out.replace('poopsky:', '')}`);
  }

  // ===== 模式卡刻印机：空白卡 + 材料x2 + 粪便x8 + 尿500 -> 功能卡 =====
  const IMPRINT_RECIPES = [
    ['poopsky:fly_cuticle', 'poopsky:fly_card'],
    ['minecraft:iron_nugget', 'poopsky:sieve_card'],
    ['minecraft:amethyst_shard', 'poopsky:crystal_card'],
    ['minecraft:netherite_scrap', 'poopsky:upgrade_card'],
  ];
  for (const [mat, card] of IMPRINT_RECIPES) {
    cm.custom_machine('poopsky:imprinter', 200)
      .requireItem('poopsky:blank_card', 'card_in')
      .requireItem(`2x ${mat}`, 'material')
      .requireItem('8x poopsky:poop', 'poop')
      .requireFluid('500x poopsky:urine', 'urine')
      .produceItem(card, 'output')
      .id(`poopsky:imprinter/${card.replace('poopsky:', '')}`);
  }

  // ===== 粪化加工中心（卡槽切模式）=====

  // 苍蝇模式：苍蝇x8 + 尿100 -> 肌肉3+角质2+丝线1
  cm.custom_machine('poopsky:reactor_core', 100)
    .requireItemFilter('poopsky:fly_card', 'card_slot')
    .requireItem('8x poopsky:fly', 'input_a')
    .requireFluid('100x poopsky:urine', 'urine')
    .requireStructure(REACTOR_PATTERN, { a: '#poopsky:budding' })
    .requireFunctionToStart('reactor_structure_check')
    .requireFunctionEachTick('reactor_structure_check')
    .produceItem('3x poopsky:fly_muscle', 'output')
    .produceItem('2x poopsky:fly_cuticle', 'output2')
    .produceItem('poopsky:fly_silk', 'output3')
    .id('poopsky:reactor/fly');

  // 筛矿模式：碎石x8 + 粪便块M + 尿200 -> 矿粒x4
  for (const m of CM_MINERALS) {
    cm.custom_machine('poopsky:reactor_core', 300)
      .requireItemFilter('poopsky:sieve_card', 'card_slot')
      .requireItem('8x minecraft:gravel', 'input_a')
      .requireItem(CM_POOP_BLOCKS[m], 'input_b')
      .requireFluid('200x poopsky:urine', 'urine')
      .requireStructure(REACTOR_PATTERN, { a: '#poopsky:budding' })
      .requireFunctionToStart('reactor_structure_check')
      .requireFunctionEachTick('reactor_structure_check')
      .produceItem(`4x poopsky:fecal_${m}_grit`, 'output')
      .id(`poopsky:reactor/sieve_${m}`);
  }

  // 结晶模式：矿物块M + 粪便块M + 尿500 -> 1级母岩 + 物品簇
  for (const m of CM_MINERALS) {
    cm.custom_machine('poopsky:reactor_core', 400)
      .requireItemFilter('poopsky:crystal_card', 'card_slot')
      .requireItem(CM_MINERAL_BLOCKS[m], 'input_a')
      .requireItem(CM_POOP_BLOCKS[m], 'input_b')
      .requireFluid('500x poopsky:urine', 'urine')
      .requireStructure(REACTOR_PATTERN, { a: '#poopsky:budding' })
      .requireFunctionToStart('reactor_structure_check')
      .requireFunctionEachTick('reactor_structure_check')
      .produceItem(`poopsky:fecal_${m}_budding_0`, 'output')
      .produceItem(`poopsky:fecal_${m}_cluster_item`, 'output2')
      .id(`poopsky:reactor/crystal_${m}`);
  }

  // 升级模式：母岩(lv<4) + 尿500 -> 母岩(lv+1)，升级卡不消耗
  for (const m of CM_MINERALS) {
    for (let lv = 0; lv <= 3; lv++) {
      cm.custom_machine('poopsky:reactor_core', 200)
        .requireItemFilter('poopsky:upgrade_card', 'card_slot')
        .requireItem(`poopsky:fecal_${m}_budding_${lv}`, 'input_a')
        .requireFluid('500x poopsky:urine', 'urine')
        .requireStructure(REACTOR_PATTERN, { a: '#poopsky:budding' })
        .requireFunctionToStart('reactor_structure_check')
        .requireFunctionEachTick('reactor_structure_check')
        .produceItem(`poopsky:fecal_${m}_budding_${lv + 1}`, 'output')
        .id(`poopsky:reactor/upgrade_${m}_${lv}`);
    }
  }
});

// 每 tick 检查加工中心多方块成型状态，写入 machine data 供 GUI 状态灯显示
CustomMachineryEvents.recipeFunction('reactor_structure_check', event => {
  const machine = event.machine;
  const level = machine.getLevel();
  const pos = machine.getBlockPos();
  let formed = true;
  outer:
  for (let dx = -1; dx <= 1; dx++) {
    for (let dy = -1; dy <= 1; dy++) {
      for (let dz = 0; dz <= 2; dz++) {
        if (dx === 0 && dy === 0 && dz === 0) continue;
        const id = level.getBlockState(pos.offset(dx, dy, dz)).getBlock().id.toString();
        if (!reactorIsBudding(id)) {
          formed = false;
          break outer;
        }
      }
    }
  }
  machine.data.structure = formed ? 1 : 0;
  if (formed && global.fecalCrystalRegister) {
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        for (let dz = 0; dz <= 2; dz++) {
          if (dx === 0 && dy === 0 && dz === 0) continue;
          const bp = pos.offset(dx, dy, dz);
          global.fecalCrystalRegister(level, bp.getX(), bp.getY(), bp.getZ());
        }
      }
    }
  }
  event.success();
});
