// E:\mcnh\kubejs\startup_scripts\special_poops.js
// 注册特殊粪便物品：钻石粪、绿宝石粪、紫水晶粪、龙尘粪、觉醒龙尘粪

StartupEvents.registry('item', event => {
  event.create('poopsky:diamond_poop').displayName('钻石粪便');
  event.create('poopsky:emerald_poop').displayName('绿宝石粪便');
  event.create('poopsky:amethyst_poop').displayName('紫水晶粪便');
  event.create('poopsky:draconium_poop').displayName('龙尘粪便');
  event.create('poopsky:awakened_draconium_poop').displayName('觉醒龙尘粪便');
  event.create('poopsky:netherite_poop').displayName('下界合金粪便');
});

StartupEvents.registry('block', event => {
  event.create('poopsky:diamond_poop_block').displayName('钻石粪便块').hardness(0.5);
  event.create('poopsky:emerald_poop_block').displayName('绿宝石粪便块').hardness(0.5);
  event.create('poopsky:amethyst_poop_block').displayName('紫水晶粪便块').hardness(0.5);
  event.create('poopsky:draconium_poop_block').displayName('龙尘粪便块').hardness(0.5);
  event.create('poopsky:awakened_draconium_poop_block').displayName('觉醒龙尘粪便块').hardness(0.5);
  event.create('poopsky:netherite_poop_block').displayName('下界合金粪便块').hardness(0.5);
});
