// E:\mcnh\kubejs\startup_scripts\poopsky_flies.js
// 注册 poopsky 苍蝇物品

StartupEvents.registry('item', event => {
  // 龙尘系列苍蝇
  event.create('poopsky:fly_dragon_dust').texture('poopsky:item/fly_dragon_dust');
  event.create('poopsky:fly_awakened_dragon').texture('poopsky:item/fly_awakened_dragon');

  // 矿物苍蝇
  event.create('poopsky:fly_aluminum').texture('poopsky:item/fly_aluminum');
  event.create('poopsky:fly_iridium').texture('poopsky:item/fly_iridium');
  event.create('poopsky:fly_nickel').texture('poopsky:item/fly_nickel');
  event.create('poopsky:fly_platinum').texture('poopsky:item/fly_platinum');
  event.create('poopsky:fly_silver').texture('poopsky:item/fly_silver');
  event.create('poopsky:fly_ruby').texture('poopsky:item/fly_ruby');
  event.create('poopsky:fly_sapphire').texture('poopsky:item/fly_sapphire');
  event.create('poopsky:fly_peridot').texture('poopsky:item/fly_peridot');
  event.create('poopsky:fly_cinnabar').texture('poopsky:item/fly_cinnabar');
  event.create('poopsky:fly_salt').texture('poopsky:item/fly_salt');
  event.create('poopsky:fly_sulfur').texture('poopsky:item/fly_sulfur');
});
