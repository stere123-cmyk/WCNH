// E:\mcnh\kubejs\startup_scripts\custom_machines.js
// 4 台机器改用 CustomMachinery 重做（Mek 风格 GUI）
// 机器定义 JSON 在 data/poopsky/machine/*.json

StartupEvents.registry('block', event => {
  event.create('poopsky:press', 'custommachinery:custom_machine').machine('poopsky:press');
  event.create('poopsky:fecal_cauldron', 'custommachinery:custom_machine').machine('poopsky:fecal_cauldron');
  event.create('poopsky:imprinter', 'custommachinery:custom_machine').machine('poopsky:imprinter');
  event.create('poopsky:reactor_core', 'custommachinery:custom_machine').machine('poopsky:reactor_core');
  event.create('poopsky:auto_sieve', 'custommachinery:custom_machine').machine('poopsky:auto_sieve');
  // 通用商店：投入通用兑换币，交换各种物品（配方在 shop_recipes.js）
  event.create('poopsky:exchange_machine', 'custommachinery:custom_machine').machine('poopsky:exchange_machine');
});
