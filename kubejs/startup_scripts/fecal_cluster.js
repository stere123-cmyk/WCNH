// E:\mcnh\kubejs\startup_scripts\fecal_cluster.js
// 粪便矿物簇体系 - 母岩/芽/簇方块 + 物品簇 + 功能卡 + 矿粒 注册
// 机器 BE：模式卡刻印机(imprinter) + 粪化加工中心核心(reactor_core)

const MINERALS = [
  ['diamond', '钻石'],
  ['emerald', '绿宝石'],
  ['amethyst', '紫水晶'],
  ['draconium', '龙尘'],
  ['awakened_draconium', '觉醒龙尘'],
  ['netherite', '下界合金'],
  ['sculk', '幽匿'],
];

const BUD_SIZES = [
  ['small', '小'],
  ['medium', '中'],
  ['large', '大'],
];

const BlockDrops = Java.loadClass('dev.latvian.mods.kubejs.block.drop.BlockDrops');

StartupEvents.registry('block', event => {
  // ===== 母岩 5级 x 7矿（普通方块，随机tick生长）=====
  for (const [m, name] of MINERALS) {
    for (let lv = 0; lv <= 4; lv++) {
      event.create(`poopsky:fecal_${m}_budding_${lv}`)
        .displayName(`${name}粪化母岩（${lv + 1}级）`)
        .texture(`poopsky:block/fecal_${m}_budding_${lv}`)
        .hardness(1.5)
        .tagBlock('minecraft:mineable/pickaxe')
        .drops(() => BlockDrops.createDefault(Item.of('poopsky:fecal_budding_deactivated')));
    }
  }

  // ===== 芽 3级 x 7矿（cross模型，cutout渲染）=====
  for (const [m, name] of MINERALS) {
    for (const [s, sname] of BUD_SIZES) {
      event.create(`poopsky:fecal_${m}_${s}_bud`)
        .displayName(`${name}${sname}芽`)
        .textures({ cross: `poopsky:block/fecal_${m}_${s}_bud` })
        .parentModel('minecraft:block/cross')
        .renderType('cutout')
        .notSolid()
        .noCollision()
        .hardness(0.2);
    }
  }

  // ===== 簇方块 x 7矿（概率掉落 普通/损坏/过度损坏簇，由 loot table JSON 控制）=====
  // 不设 .drops()，避免 KubeJS 生成固定掉落覆盖 datapack 的 loot table
  for (const [m, name] of MINERALS) {
    event.create(`poopsky:fecal_${m}_cluster`)
      .displayName(`${name}矿物簇（方块）`)
      .textures({ cross: `poopsky:block/fecal_${m}_cluster` })
      .parentModel('minecraft:block/cross')
      .renderType('cutout')
      .notSolid()
      .noCollision()
      .hardness(0.2);
  }

  // ===== 粪便水晶（母岩概率长出，敲掉掉 1-3 粪便，loot table JSON 控制）=====
  event.create('poopsky:fecal_crystal')
    .displayName('粪便水晶')
    .textures({ cross: 'poopsky:block/fecal_crystal' })
    .parentModel('minecraft:block/cross')
    .renderType('cutout')
    .notSolid()
    .noCollision()
    .hardness(0.2);

  // ===== 失活母岩（通用，尿复活回1级）=====
  event.create('poopsky:fecal_budding_deactivated')
    .displayName('失活的粪化母岩')
    .texture('poopsky:block/fecal_budding_deactivated')
    .hardness(1.5)
    .tagBlock('minecraft:mineable/pickaxe');

});

StartupEvents.registry('item', event => {
  // ===== 物品簇 x 7矿 =====
  for (const [m, name] of MINERALS) {
    event.create(`poopsky:fecal_${m}_cluster_item`)
      .displayName(`${name}矿物簇`)
      .texture(`poopsky:item/fecal_${m}_cluster`);
  }

  // ===== 矿粒 x 7矿（筛矿模式产出）=====
  for (const [m, name] of MINERALS) {
    event.create(`poopsky:fecal_${m}_grit`)
      .displayName(`${name}矿粒`)
      .texture(`poopsky:item/fecal_${m}_grit`);
  }

  // ===== 损坏/过度损坏矿物簇 x 7矿（簇方块概率掉落）=====
  for (const [m, name] of MINERALS) {
    event.create(`poopsky:fecal_${m}_cracked_cluster`)
      .displayName(`损坏的${name}矿物簇`)
      .texture(`poopsky:item/fecal_${m}_cracked_cluster`);
    event.create(`poopsky:fecal_${m}_damaged_cluster`)
      .displayName(`过度损坏的${name}矿物簇`)
      .texture(`poopsky:item/fecal_${m}_damaged_cluster`);
  }

  // ===== 矿物粉 x 7矿（损坏簇烧炼产物，粉可再烧炼成矿物）=====
  for (const [m, name] of MINERALS) {
    event.create(`poopsky:fecal_${m}_dust`)
      .displayName(`${name}粉`)
      .texture(`poopsky:item/fecal_${m}_dust`);
  }

  // ===== 功能卡 5张 =====
  event.create('poopsky:blank_card').displayName('空白功能卡').texture('poopsky:item/blank_card');
  event.create('poopsky:fly_card').displayName('苍蝇卡').texture('poopsky:item/fly_card');
  event.create('poopsky:sieve_card').displayName('筛矿卡').texture('poopsky:item/sieve_card');
  event.create('poopsky:crystal_card').displayName('结晶卡').texture('poopsky:item/crystal_card');
  event.create('poopsky:upgrade_card').displayName('升级卡').texture('poopsky:item/upgrade_card');
});
