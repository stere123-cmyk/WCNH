// E:\mcnh\kubejs\startup_scripts\fecal_lake.js
// 第4章 粪坑系统：粪水流体(粪坑) + 被粪包裹的碎石 + 鼓风机
// 玩法：粪便/矿物簇丢粪坑沉淀变矿物；石头泡粪水变粪包裹物；鼓风机吹粪包裹物出矿物

const HORIZONTAL_FACING = Java.loadClass('net.minecraft.world.level.block.state.properties.BlockStateProperties').HORIZONTAL_FACING;

StartupEvents.registry('fluid', event => {
  // ===== 粪水（粪坑流体，棕色浑浊）=====
  event.create('poopsky:fecal_water')
    .displayName('粪水')
    .type(type => type
      .stillTexture('minecraft:block/water_still')
      .flowingTexture('minecraft:block/water_flow')
      .tint(Color.rgba(92, 58, 30, 255))
      .density(1200)
      .temperature(305)
      .viscosity(3000)
      .motionScale(0.01)
      .canSwim(false)
      .canDrown(true)
    )
    .tint(Color.rgba(92, 58, 30, 255))
    .slopeFindDistance(2)
    .levelDecreasePerBlock(2)
    .tickRate(30);
});

StartupEvents.registry('block', event => {
  // ===== 鼓风机（单方块，面向朝前吹，cardinalDirection 4朝向）=====
  event.create('poopsky:blower')
    .displayName('鼓风机')
    .texture('poopsky:block/blower')
    .hardness(2.0)
    .tagBlock('minecraft:mineable/pickaxe')
    .property(HORIZONTAL_FACING)
    .blockEntity(be => {
      be.serverTicking();
      be.tickFrequency(10);
      be.tickOffset(0);
    });
});

StartupEvents.registry('item', event => {
  // ===== 被粪包裹的碎石（石头泡粪水吸收物质生成，鼓风机吹出矿物）=====
  event.create('poopsky:fecal_wrapped_cobble')
    .displayName('被粪包裹的碎石')
    .texture('poopsky:item/fecal_wrapped_cobble');
});
