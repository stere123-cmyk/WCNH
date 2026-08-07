// E:\mcnh\kubejs\server_scripts\data\chapter_pass_recipe.js
// 第1章过关物品配方

ServerEvents.recipes(event => {
  // 粪坑芯核：干粪便块 + 粪化湿件 + 赛特斯石英×4
  event.shaped('poopsky:pit_core_chip', [
    ' C ',
    'FDW',
    ' C '
  ], {
    C: 'ae2:certus_quartz_crystal',
    D: 'poopsky:dried_poop_block',
    W: 'poopsky:fecalized_wet_component',
    F: 'poopsky:poop'
  });
});
