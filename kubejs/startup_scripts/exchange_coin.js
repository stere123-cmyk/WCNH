// E:\mcnh\kubejs\startup_scripts\exchange_coin.js
// 多币种代币体系（代币不互通，分阶段防跳）
//   - 基础币 coin_basic  ：第1~2章任务奖励（poopsky基础 / 苍蝇大全）
//   - 科技币 coin_tech   ：第3~6章 + 粪化科技任务奖励
//   - 龙币   coin_dragon ：龙之研究终点任务奖励（龙尘苍蝇 / 觉醒龙苍蝇）
// 商店按币种收费：基础物资收基础币，中高级收科技币，龙物只收龙币。

StartupEvents.registry('item', event => {
  event.create('poopsky:coin_basic')
    .displayName('基础币')
    .texture('poopsky:item/coin_basic')
    .maxStackSize(64);

  event.create('poopsky:coin_tech')
    .displayName('科技币')
    .texture('poopsky:item/coin_tech')
    .maxStackSize(64);

  event.create('poopsky:coin_dragon')
    .displayName('龙币')
    .texture('poopsky:item/coin_dragon')
    .maxStackSize(64);
});
