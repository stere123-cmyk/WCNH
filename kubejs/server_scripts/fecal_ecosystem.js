// E:\mcnh\kubejs\server_scripts\fecal_ecosystem.js
// 第4章 粪化生态群落逻辑 + 高压机 + 炼粪锅
// 生态：粪便块把泥土肥化成粪土(新) -> 成熟为熟粪土 -> 腐殖土；粪土长植物/磷矿沉积
// 高压机：粪碳 -> 煤 -> 钻石
// 炼粪锅：材料x2 + 粪水500 + 粪碳燃料 -> 药水；基础药水+红石/萤石/火药 -> 强化

const POOP_BLOCKS = [
  'poopsky:diamond_poop_block', 'poopsky:emerald_poop_block', 'poopsky:amethyst_poop_block',
  'poopsky:draconium_poop_block', 'poopsky:awakened_draconium_poop_block', 'poopsky:netherite_poop_block',
  'poopsky:sculk_poop_block'
];

const SOIL_TARGETS = ['minecraft:dirt', 'minecraft:grass_block', 'minecraft:coarse_dirt', 'minecraft:podzol', 'minecraft:mycelium'];

const FLOWERS = ['poopsky:fecal_flower_yellow', 'poopsky:fecal_flower_purple', 'poopsky:fecal_flower_red'];

// 粪土等级配置：长植物概率区间 + 升级到下一档
const SOIL_LEVELS = {
  'poopsky:fecal_soil':       { flower: 55, mushroom: 80, moss: 90, next: 'poopsky:fecal_soil_ripe', upgrade: 6 },
  'poopsky:fecal_soil_ripe':  { flower: 55, mushroom: 80, moss: 88, next: 'poopsky:fecal_soil_humus', upgrade: 8 },
  'poopsky:fecal_soil_humus': { flower: 50, mushroom: 75, moss: 85, next: null, upgrade: 0 },
};

// 磷矿沉积：粪土正下方的成矿方块
const OREABLE_BELOW = ['minecraft:stone', 'minecraft:deepslate', 'minecraft:cobblestone', 'minecraft:dirt', 'poopsky:fecal_soil', 'poopsky:fecal_soil_ripe', 'poopsky:fecal_soil_humus'];

function growPlant(level, pos, cfg) {
  const above = pos.above();
  if (level.getBlockState(above).getBlock().getId() !== 'minecraft:air') return;
  const roll = level.random.nextInt(100);
  let id;
  if (roll < cfg.flower) id = FLOWERS[level.random.nextInt(3)];
  else if (roll < cfg.mushroom) id = 'poopsky:fecal_mushroom';
  else if (roll < cfg.moss) id = 'poopsky:glow_rot_moss';
  else id = 'poopsky:nitrogen_crystal';
  level.setBlock(above, Block[id].defaultBlockState(), 3);
}

// ===== 粪便块：把相邻/下方泥土肥化成粪土 =====
BlockEvents.randomTick(POOP_BLOCKS, event => {
  if (event.random.nextInt(100) >= 25) return;
  const level = event.level;
  const pos = event.block.getPos();
  const faces = [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1], [0, -1, 0]];
  for (const [dx, dy, dz] of faces) {
    const np = pos.offset(dx, dy, dz);
    const id = level.getBlockState(np).getBlock().getId();
    if (SOIL_TARGETS.includes(id)) {
      level.setBlock(np, Block.poopsky_fecal_soil.defaultBlockState(), 3);
      return;
    }
  }
});

// ===== 粪土：成熟度升级 + 长生态植物 + 磷矿沉积 =====
BlockEvents.randomTick(['poopsky:fecal_soil', 'poopsky:fecal_soil_ripe', 'poopsky:fecal_soil_humus'], event => {
  const level = event.level;
  const pos = event.block.getPos();
  const cfg = SOIL_LEVELS[event.block.getId()];
  if (!cfg) return;

  if (cfg.next && event.random.nextInt(100) < cfg.upgrade) {
    level.setBlock(pos, Block[cfg.next].defaultBlockState(), 3);
    return;
  }

  if (event.random.nextInt(100) < 12) {
    const below = pos.below();
    const bId = level.getBlockState(below).getBlock().getId();
    if (OREABLE_BELOW.includes(bId)) {
      level.setBlock(below, Block.poopsky_phosphorite_ore.defaultBlockState(), 3);
    }
  }

  if (event.random.nextInt(100) < 35) growPlant(level, pos, cfg);
});

// ===== 药水效果（右键食用，区域/自身 buff）=====
const POTION_FX = {
  'poopsky:stink_potion':            { range: 5,  effect: 'minecraft:weakness', dur: 200, amp: 0 },
  'poopsky:stink_potion_long':       { range: 5,  effect: 'minecraft:weakness', dur: 400, amp: 0 },
  'poopsky:stink_potion_strong':     { range: 5,  effect: 'minecraft:weakness', dur: 200, amp: 1 },
  'poopsky:stink_potion_splash':     { range: 8,  effect: 'minecraft:weakness', dur: 200, amp: 0 },
  'poopsky:fragrance_potion':        { self: true,  effect: 'minecraft:luck', dur: 3600, amp: 1 },
  'poopsky:fragrance_potion_long':   { self: true,  effect: 'minecraft:luck', dur: 7200, amp: 1 },
  'poopsky:fragrance_potion_strong': { self: true,  effect: 'minecraft:luck', dur: 3600, amp: 2 },
  'poopsky:fragrance_potion_splash': { range: 8,  effect: 'minecraft:luck', dur: 1200, amp: 1 },
  'poopsky:rot_bomb':                { range: 6,  effect: 'minecraft:poison', dur: 300, amp: 0 },
  'poopsky:allure_incense':          { range: 8,  effect: 'minecraft:slowness', dur: 300, amp: 1 },
};

ItemEvents.foodEaten(e => {
  const fx = POTION_FX[e.item.getId()];
  if (!fx) return;
  const level = e.entity.level;
  const pos = e.entity.blockPosition();

  if (fx.self) {
    e.entity.potionEffects.add(fx.effect, fx.dur, fx.amp);
    return;
  }

  const aabb = AABB.of(pos, fx.range);
  const ents = level.getEntitiesWithin(aabb);
  for (const ent of ents) {
    if (!ent.isLiving() || ent.isPlayer()) continue;
    ent.potionEffects.add(fx.effect, fx.dur, fx.amp);
  }
});
