// E:\mcnh\kubejs\server_scripts\fecal_crystal.js
// 粪化母岩生长系统：母岩放芽/芽升级/母岩退化/失活复活
// 生长链: 母岩(活性) -> 小芽 -> 中芽 -> 大芽 -> 簇方块
// 退化链: 母岩 概率降级, 0级再退化 -> 失活母岩
// 复活: 右击失活母岩 + 对应矿物特殊粪便 -> 变该系1级母岩
//
// 驱动方式: serverTicking 统一节奏（每 GROWTH_INTERVAL tick 一轮），
// 替代原 randomTick 随机刻（randomTick 平均 20-30 分钟才判定一次，太慢）。
// 目标方块通过周期全量扫描 + 处理时校验维护注册表。

const MINERALS = ['diamond', 'emerald', 'amethyst', 'draconium', 'awakened_draconium', 'netherite', 'sculk'];

// 特殊粪便物品 -> 矿系
const POOP_TO_MINERAL = {
  'poopsky:diamond_poop': 'diamond',
  'poopsky:emerald_poop': 'emerald',
  'poopsky:amethyst_poop': 'amethyst',
  'poopsky:draconium_poop': 'draconium',
  'poopsky:awakened_draconium_poop': 'awakened_draconium',
  'poopsky:netherite_poop': 'netherite',
  'poopsky:sculk_poop': 'sculk',
};

const FACES = [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]];

const TICK_TARGET_IDS = [];
for (const m of MINERALS) {
  for (let lv = 0; lv <= 4; lv++) TICK_TARGET_IDS.push(`poopsky:fecal_${m}_budding_${lv}`);
  for (const s of ['small', 'medium', 'large']) TICK_TARGET_IDS.push(`poopsky:fecal_${m}_${s}_bud`);
  TICK_TARGET_IDS.push(`poopsky:fecal_${m}_cluster`);
}

const TARGET_BLOCK_SET = new Set();
for (const id of TICK_TARGET_IDS) TARGET_BLOCK_SET.add(Block[id]);

// ===== 节奏 / 概率参数 =====
const GROWTH_INTERVAL = 100;   // 每 100 tick (5s) 处理一轮
const RESCAN_INTERVAL = 1200;  // 每 1200 tick (1min) 全量重扫同步注册表
const GROWTH_CHANCE = 8;       // 母岩每轮生长概率 %
const DEGRADE_CHANCE = 2;      // 母岩每轮退化概率 %
const CRYSTAL_CHANCE = 2;      // 母岩每轮长粪水晶概率 %
const BUD_CHANCE = 10;         // 芽每轮升级概率 %
const CLUSTER_CHANCE = 40;     // 大芽转簇概率 %

// 注册表: dimKey(String) -> Map<"x,y,z", true>
const registry = new Map();

let initialized = false;

function dimKey(level) {
  return level.getDimension().location().toString();
}

function blockId(level, pos) {
  return level.getBlockState(pos).getBlock().getId();
}

function setBlockId(level, pos, id) {
  const b = Block[id];
  if (b) level.setBlock(pos, b.defaultBlockState(), 3);
}

function posKey(x, y, z) {
  return `${x},${y},${z}`;
}

function scanAllLoaded(server) {
  for (const level of server.allLevels) {
    const dk = dimKey(level);
    let reg = registry.get(dk);
    if (!reg) {
      reg = new Map();
      registry.set(dk, reg);
    }
    const it = level.getChunkSource().getLoadedChunks().iterator();
    while (it.hasNext()) {
      const chunk = it.next();
      const cx = chunk.getPos().getMinBlockX();
      const cz = chunk.getPos().getMinBlockZ();
      const sections = chunk.getSections();
      for (let s = 0; s < sections.length; s++) {
        const section = sections[s];
        if (section.hasOnlyAir()) continue;
        const baseY = section.bottomBlockY();
        for (let x = 0; x < 16; x++) {
          for (let z = 0; z < 16; z++) {
            for (let y = 0; y < 16; y++) {
              if (TARGET_BLOCK_SET.has(section.getBlockState(x, y, z).getBlock())) {
                reg.set(posKey(cx + x, baseY + y, cz + z), true);
              }
            }
          }
        }
      }
    }
  }
}

function processBlock(level, reg, keyStr) {
  const parts = keyStr.split(',');
  const x = parseInt(parts[0]);
  const y = parseInt(parts[1]);
  const z = parseInt(parts[2]);
  const cx = Math.floor(x / 16);
  const cz = Math.floor(z / 16);
  if (level.getChunkIfLoaded(cx, cz) == null) {
    reg.delete(keyStr);
    return;
  }

  const blk = level.getBlock(x, y, z);
  const pos = blk.getPos();
  const bid = blk.getBlock().getId();
  if (!TICK_TARGET_IDS.includes(bid)) {
    reg.delete(keyStr);
    return;
  }

  // ===== 母岩 =====
  const m = bid.match(/^poopsky:fecal_(\w+)_budding_(\d)$/);
  if (m) {
    const min = m[1];
    const lv = parseInt(m[2]);
    const roll = level.random.nextInt(100);

    if (roll < GROWTH_CHANCE) {
      // 生长：优先在相邻空气放小芽
      for (const [dx, dy, dz] of FACES) {
        const np = pos.offset(dx, dy, dz);
        if (blockId(level, np) === 'minecraft:air') {
          setBlockId(level, np, `poopsky:fecal_${min}_small_bud`);
          return;
        }
      }
      // 无空气则升级相邻同系芽
      for (const [dx, dy, dz] of FACES) {
        const np = pos.offset(dx, dy, dz);
        const nid = blockId(level, np);
        const rel = nid.replace(`poopsky:fecal_${min}_`, '');
        const next = { 'small_bud': 'medium_bud', 'medium_bud': 'large_bud' }[rel];
        if (next) {
          setBlockId(level, np, `poopsky:fecal_${min}_${next}`);
          return;
        }
      }
    } else if (roll < GROWTH_CHANCE + DEGRADE_CHANCE) {
      // 退化：lv>0 降一级, lv=0 失活
      if (lv > 0) setBlockId(level, pos, `poopsky:fecal_${min}_budding_${lv - 1}`);
      else setBlockId(level, pos, 'poopsky:fecal_budding_deactivated');
    } else if (roll < GROWTH_CHANCE + DEGRADE_CHANCE + CRYSTAL_CHANCE) {
      // 长粪便水晶：在相邻空气长出
      for (const [dx, dy, dz] of FACES) {
        const np = pos.offset(dx, dy, dz);
        if (blockId(level, np) === 'minecraft:air') {
          setBlockId(level, np, 'poopsky:fecal_crystal');
          return;
        }
      }
    }
    return;
  }

  // ===== 芽 =====
  const bud = bid.match(/^poopsky:fecal_(\w+)_(small|medium|large)_bud$/);
  if (bud) {
    const min = bud[1];
    const size = bud[2];
    if (level.random.nextInt(100) >= BUD_CHANCE) return;

    const next = { small: 'medium', medium: 'large' }[size];
    if (next) {
      setBlockId(level, pos, `poopsky:fecal_${min}_${next}_bud`);
    } else if (level.random.nextInt(100) < CLUSTER_CHANCE) {
      setBlockId(level, pos, `poopsky:fecal_${min}_cluster`);
    }
    return;
  }
}

function processLevel(level) {
  const reg = registry.get(dimKey(level));
  if (!reg) return;
  for (const [k] of [...reg]) processBlock(level, reg, k);
}

ServerEvents.tick(event => {
  const server = event.server;
  if (!initialized) {
    initialized = true;
    scanAllLoaded(server);
  }
  const t = server.getTickCount();
  if (t % RESCAN_INTERVAL === 0) scanAllLoaded(server);
  if (t % GROWTH_INTERVAL !== 0) return;
  for (const level of server.allLevels) processLevel(level);
});

// ===== 失活母岩复活：右击 + 对应矿物特殊粪便 -> 该系1级母岩 =====
BlockEvents.rightClicked('poopsky:fecal_budding_deactivated', event => {
  const min = POOP_TO_MINERAL[event.item.getId()];
  if (!min) return;
  setBlockId(event.block.getLevel(), event.block.getPos(), `poopsky:fecal_${min}_budding_0`);
  event.item.shrink(1);
  event.server.runCommandSilent('playsound minecraft:block.amethyst_block.chime block @p ~ ~ ~ 1 1');
});

// 供其他脚本调用：即时注册一个母岩坐标到生长注册表（如加工中心成型时），免等重扫
global.fecalCrystalRegister = (level, x, y, z) => {
  const dk = dimKey(level);
  let reg = registry.get(dk);
  if (!reg) {
    reg = new Map();
    registry.set(dk, reg);
  }
  reg.set(posKey(x, y, z), true);
};
