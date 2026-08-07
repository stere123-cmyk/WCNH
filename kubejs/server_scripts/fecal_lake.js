// E:\mcnh\kubejs\server_scripts\fecal_lake.js
// 第4章 粪坑系统逻辑：
//  - 粪水(粪坑) randomTick 沉淀：粪便->随机矿物，损坏簇->完整簇，过度损坏->损坏，完整簇->矿物，石头/圆石->粪包裹物
//  - 鼓风机吹粪包裹物 -> 随机矿物 + 粪便

const MINERALS = ['diamond', 'emerald', 'amethyst', 'draconium', 'awakened_draconium', 'netherite', 'sculk'];
const HORIZONTAL_FACING = Java.loadClass('net.minecraft.world.level.block.state.properties.BlockStateProperties').HORIZONTAL_FACING;
const PRODUCTS = {
  diamond: 'minecraft:diamond',
  emerald: 'minecraft:emerald',
  amethyst: 'minecraft:amethyst_shard',
  draconium: 'draconicevolution:draconium_ingot',
  awakened_draconium: 'draconicevolution:awakened_draconium_ingot',
  netherite: 'minecraft:netherite_scrap',
  sculk: 'minecraft:echo_shard'
};

const ItemEntity = Java.loadClass('net.minecraft.world.entity.item.ItemEntity');
const AABB = Java.loadClass('net.minecraft.world.phys.AABB');

function spawnItem(level, x, y, z, stack) {
  level.minecraftLevel.addFreshEntity(new ItemEntity(level.minecraftLevel, x, y, z, stack));
}

// ===== 粪坑沉淀：粪水随机tick处理液面物品 =====
BlockEvents.randomTick(['poopsky:fecal_water'], event => {
  const level = event.level;
  const pos = event.block.getPos();
  const x = pos.getX(), y = pos.getY(), z = pos.getZ();
  const box = new AABB(x - 0.5, y - 0.5, z - 0.5, x + 1.5, y + 1.5, z + 1.5);
  const items = level.minecraftLevel.getEntitiesOfClass(ItemEntity, box);
  if (items.isEmpty()) return;

  for (const it of items) {
    const id = it.getItem().getId();
    let result = null;

    if (id === 'poopsky:poop') {
      const m = MINERALS[event.random.nextInt(MINERALS.length)];
      result = PRODUCTS[m];
    } else {
      const fm = id.match(/^poopsky:fecal_(\w+)_cluster_item$/);
      const cm = id.match(/^poopsky:fecal_(\w+)_cracked_cluster$/);
      const dm = id.match(/^poopsky:fecal_(\w+)_damaged_cluster$/);
      if (fm) result = PRODUCTS[fm[1]];
      else if (cm) result = `poopsky:fecal_${cm[1]}_cluster_item`;
      else if (dm) result = `poopsky:fecal_${dm[1]}_cracked_cluster`;
      else if (id === 'minecraft:cobblestone' || id === 'minecraft:stone') result = 'poopsky:fecal_wrapped_cobble';
    }

    if (result) {
      it.discard();
      spawnItem(level, x + 0.5, y + 1, z + 0.5, Item.of(result));
      return;
    }
  }
});

// ===== 鼓风机：吹前方的粪包裹物 -> 随机矿物 + 粪便 =====
BlockEvents.blockEntityTick('poopsky:blower', event => {
  const be = event.block.getEntity();
  if (!be) return;
  const level = event.level;
  const pos = be.block.getPos();
  const state = be.block.getBlockState();
  const FACING = Java.loadClass('net.minecraft.world.level.block.state.properties.BlockStateProperties').HORIZONTAL_FACING;
  if (!state.hasProperty(FACING)) return;

  const dir = state.getValue(FACING);
  const ox = dir.getStepX(), oy = dir.getStepY(), oz = dir.getStepZ();
  const x = pos.getX(), y = pos.getY(), z = pos.getZ();

  let box;
  if (ox !== 0) box = new AABB(Math.min(x + ox, x + ox * 3) - 0.5, y - 0.5, z - 0.5, Math.max(x + ox, x + ox * 3) + 1.5, y + 1.5, z + 1.5);
  else if (oz !== 0) box = new AABB(x - 0.5, y - 0.5, Math.min(z + oz, z + oz * 3) - 0.5, x + 1.5, y + 1.5, Math.max(z + oz, z + oz * 3) + 1.5);
  else return;

  const items = level.minecraftLevel.getEntitiesOfClass(ItemEntity, box);
  if (items.isEmpty()) return;

  for (const it of items) {
    if (it.getItem().getId() === 'poopsky:fecal_wrapped_cobble') {
      it.discard();
      const m = MINERALS[event.block.getLevel().random.nextInt(MINERALS.length)];
      const px = x + 0.5 + ox, pz = z + 0.5 + oz;
      spawnItem(level, px, y + 0.5, pz, Item.of(PRODUCTS[m]));
      spawnItem(level, px, y + 0.5, pz, Item.of('poopsky:poop'));
      return;
    }
  }
});

// ===== 鼓风机放置：朝向玩家面向（属性默认NORTH，需手动设）=====
BlockEvents.placed('poopsky:blower', event => {
  const player = event.player;
  if (!player) return;
  const state = event.block.getBlockState();
  event.level.setBlock(event.block.getPos(), state.setValue(HORIZONTAL_FACING, player.getDirection()), 3);
});
