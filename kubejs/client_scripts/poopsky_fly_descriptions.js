// poopsky 模组 - 苍蝇中文描述
// KubeJS 1.21 使用 RecipeViewerEvents（统一 JEI/EMI/REI），ItemEvents.dynamicTooltips

// 苍蝇类型 -> 生产物品描述（用于 JEI 信息 + tooltip）
// 附加说明：来源（繁殖配方等）
const FLY_PRODUCTS = {
  dragon_dust: ['龙尘（Draconium Dust）', '来源：末影苍蝇 + 火龙果苍蝇 繁殖'],
  awakened_dragon: ['觉醒龙尘（Awakened Draconium Dust）', '来源：龙尘苍蝇 + 下界合金苍蝇 繁殖'],
  aluminum: ['粗铝（Raw Aluminum）'],
  iridium: ['粗铱（Raw Iridium）'],
  nickel: ['粗镍（Raw Nickel）'],
  platinum: ['粗铂（Raw Platinum）'],
  silver: ['粗银（Raw Silver）'],
  ruby: ['红宝石（Ruby）'],
  sapphire: ['蓝宝石（Sapphire）'],
  peridot: ['橄榄石（Peridot）'],
  cinnabar: ['朱砂（Cinnabar）'],
  salt: ['盐（Salt）'],
  sulfur: ['硫磺（Sulfur）']
}

// ===== JEI 信息描述（在 JEI 物品信息页显示）=====
RecipeViewerEvents.addInformation('item', event => {
  for (const [flyType, products] of Object.entries(FLY_PRODUCTS)) {
    const lines = ['§7在苍蝇桶中生产：']
    for (const p of products) {
      lines.push('§d' + p)
    }
    event.add(
      Item.of('poopsky:fly[poopsky:fly_type=' + flyType + ']'),
      lines
    )
  }
})
