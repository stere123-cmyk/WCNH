// E:\mcnh\kubejs\server_scripts\data\cluster_recipes.js
// 第4章 矿物簇体系 合成配方：空白卡 + 簇/矿粒烧炼产物

ServerEvents.recipes(event => {
  // ===== 空白功能卡：纸 + 粪便 + 纸 =====
  event.shaped('poopsky:blank_card', [
    'A',
    'B',
    'C'
  ], {
    A: 'minecraft:paper',
    B: 'poopsky:poop',
    C: 'minecraft:paper'
  });

  // ===== 7矿系 烧炼产物（簇/矿粒 -> 对应矿物）=====
  // 让 JEI 点击物品能看到"产出"（Recipes 页自动关联）
  const SMELT = {
    diamond: 'minecraft:diamond',
    emerald: 'minecraft:emerald',
    amethyst: 'minecraft:amethyst_shard',
    draconium: 'draconicevolution:draconium_ingot',
    awakened_draconium: 'draconicevolution:awakened_draconium_ingot',
    netherite: 'minecraft:netherite_scrap',
    sculk: 'minecraft:echo_shard'
  };

  for (const m in SMELT) {
    const out = SMELT[m];
    // 完整矿物簇 -> 1 矿物
    event.smelting(`poopsky:fecal_${m}_cluster_item`, out).xp(0.6);
    event.blasting(`poopsky:fecal_${m}_cluster_item`, out).xp(0.6);
    // 矿粒 -> 1 矿物
    event.smelting(`poopsky:fecal_${m}_grit`, out).xp(0.3);
    event.blasting(`poopsky:fecal_${m}_grit`, out).xp(0.3);
    // 损坏矿物簇 -> 矿物粉（烧不出矿，只能出粉）
    event.smelting(`poopsky:fecal_${m}_cracked_cluster`, `poopsky:fecal_${m}_dust`).xp(0.4);
    event.blasting(`poopsky:fecal_${m}_cracked_cluster`, `poopsky:fecal_${m}_dust`).xp(0.4);
    // 矿物粉 -> 1 矿物（粉可进一步烧炼成矿）
    event.smelting(`poopsky:fecal_${m}_dust`, out).xp(0.3);
    event.blasting(`poopsky:fecal_${m}_dust`, out).xp(0.3);
    // 过度损坏矿物簇：无配方，烧不出任何东西（纯垃圾）
  }
});
