// poopsky 模组 - 苍蝇中文描述
// KubeJS 1.21 使用 RecipeViewerEvents（统一 JEI/EMI/REI），ItemEvents.dynamicTooltips

// ===== 粪化湿件系列（特殊物品描述）=====
RecipeViewerEvents.addInformation('item', event => {
  // 基础粪化湿件
  event.add(
    Item.of('poopsky:fecalized_wet_component'),
    ['§7由任意苍蝇在 MEK 粉碎机中粉碎获得（按稀有度产出 2-10 个）', '§7可熔炉熔炼为 R类，或富集仓富集为 A类']
  )
  // A类粪化湿件
  event.add(
    Item.of('poopsky:fecalized_wet_component_a'),
    ['§7由粪化湿件在 MEK 富集仓中富集获得', '§7用机械动力鼓风机吹尿液批量粪化，可概率获得 AE2 系列处理器（带污染标记）']
  )
  // R类粪化湿件
  event.add(
    Item.of('poopsky:fecalized_wet_component_r'),
    ['§7由粪化湿件在熔炉中熔炼获得', '§7用机械动力鼓风机吹尿液批量粪化，可概率获得 RS 系列处理器（带污染标记）']
  )
})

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
  sulfur: ['硫磺（Sulfur）'],
  naquadah: ['粗硅岩（Raw Naquadah）', '来源：铀苍蝇 + 锇苍蝇 繁殖'],
  charged_certus: ['充能赛特斯石英水晶（Charged Certus Quartz Crystal）', '来源：赛特斯苍蝇 + 陨石粉苍蝇 繁殖'],
  fluix: ['福鲁伊克斯水晶（Fluix Crystal）', '来源：赛特斯苍蝇 + 荧石苍蝇 繁殖'],
  data_crystal: ['数据水晶（Data Crystal）', '来源：赛特斯苍蝇 + 末影苍蝇 繁殖'],
  data_dust: ['数据晶粉（Data Dust）', '来源：陨石粉苍蝇 + 赛特斯苍蝇 繁殖'],
  overload_crystal: ['过载水晶（Overload Crystal）', '来源：荧石苍蝇 + 赛特斯苍蝇 繁殖']
}

// 纯繁殖原料苍蝇（不生产物品，只作为繁殖父代）
const FLY_BREEDING_MATERIALS = {
  ender: '用于繁殖龙尘苍蝇：末影苍蝇 + 火龙果苍蝇'
}

// ===== 批量粪化产出的处理器（带"污染"标签）=====
const POLLUTED_PROCESSORS = [
  'ae2:calculation_processor',
  'ae2:engineering_processor',
  'ae2:logic_processor',
  'refinedstorage:basic_processor',
  'refinedstorage:improved_processor',
  'refinedstorage:advanced_processor',
  'advanced_ae:quantum_processor',
  'extendedae:concurrent_processor',
  'megacells:accumulation_processor',
  'appgen:origination_processor',
  'ae2omnicells:omni_link_processor',
  'ae2omnicells:complex_link_processor',
  'ae2omnicells:multidimensional_expansion_processor',
  'extrastorage:neural_processor',
  'refinedstorage:raw_basic_processor',
  'refinedstorage:raw_improved_processor',
  'refinedstorage:raw_advanced_processor',
  'extrastorage:raw_neural_processor',
  'refinedstorage:processor_binding'
]

// ===== 处理器"污染"标签（tooltip 显示）=====
ItemEvents.modifyTooltips(event => {
  for (const id of POLLUTED_PROCESSORS) {
    event.add(
      Item.of(id),
      [Text.of('§8（污染）')]
    )
  }
})

// ===== JEI 信息描述（在 JEI 物品信息页显示）=====
RecipeViewerEvents.addInformation('item', event => {
  // 生产者苍蝇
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
  // 繁殖原料苍蝇
  for (const [flyType, desc] of Object.entries(FLY_BREEDING_MATERIALS)) {
    event.add(
      Item.of('poopsky:fly[poopsky:fly_type=' + flyType + ']'),
      ['§7' + desc]
    )
  }
})

// ===== 物品 tooltip 描述（鼠标悬停显示）=====
ItemEvents.dynamicTooltips('poopsky:fly', event => {
  // 读取物品的 fly_type 组件
  const flyType = event.item.components.get('poopsky:fly_type')
  // 繁殖原料苍蝇
  if (FLY_BREEDING_MATERIALS[flyType]) {
    event.add([Text.of('§7' + FLY_BREEDING_MATERIALS[flyType])])
    return
  }
  // 生产者苍蝇
  if (FLY_PRODUCTS[flyType]) {
    event.add([Text.of('§7在苍蝇桶中生产：§d' + FLY_PRODUCTS[flyType][0])])
    // 附加额外说明（如龙尘苍蝇的繁殖来源）
    for (let i = 1; i < FLY_PRODUCTS[flyType].length; i++) {
      event.add([Text.of('§7' + FLY_PRODUCTS[flyType][i])])
    }
  }
})
