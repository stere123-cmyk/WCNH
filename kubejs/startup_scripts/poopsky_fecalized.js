// poopsky 模组 - 注册"粪化湿件"系列物品
// 通过 KubeJS 注册独立物品 ID 和贴图
StartupEvents.registry('item', event => {
  // 基础粪化湿件
  event.create('poopsky:fecalized_wet_component')
    .texture('poopsky:item/fecalized_wet_component')
    .maxStackSize(64)
  // A类粪化湿件（衍生自基础湿件，用于 AE2 系处理器）
  event.create('poopsky:fecalized_wet_component_a')
    .texture('poopsky:item/fecalized_wet_component_a')
    .maxStackSize(64)
  // R类粪化湿件（衍生自基础湿件，用于 RS 系处理器）
  event.create('poopsky:fecalized_wet_component_r')
    .texture('poopsky:item/fecalized_wet_component_r')
    .maxStackSize(64)
})
