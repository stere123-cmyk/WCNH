// E:\mcnh\kubejs\startup_scripts\sculk_poop.js
// 幽匿粪便块

StartupEvents.registry('item', event => {
  event.create('poopsky:sculk_poop').displayName('幽匿粪便');
});

StartupEvents.registry('block', event => {
  event.create('poopsky:sculk_poop_block').displayName('幽匿粪便块').hardness(0.5);
});
