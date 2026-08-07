// E:\mcnh\kubejs\server_scripts\data\ecosystem_recipes.js
// 生态/炼粪术配方：腐苔烧粪碳、磷粉配火药、腐殖土喂母岩加速

const MINERALS = ['diamond', 'emerald', 'amethyst', 'draconium', 'awakened_draconium', 'netherite', 'sculk'];

ServerEvents.recipes(event => {
  // ===== 发光腐苔 -> 粪碳（生态喂高压机原料）=====
  event.smelting('poopsky:fecal_coal', 'poopsky:glow_rot_moss').xp(0.4);

  // ===== 磷粉 + 氮磷结晶 -> 火药（磷矿经济线）=====
  event.shapeless('minecraft:gunpowder', ['poopsky:phosphorus_powder', 'poopsky:phosphorus_powder', 'poopsky:nitrogen_crystal']);

  // ===== 腐殖土喂母岩：直接升一级（生态加速矿物链）=====
  for (const m of MINERALS) {
    for (let lvl = 0; lvl <= 3; lvl++) {
      event.shapeless(`poopsky:fecal_${m}_budding_${lvl + 1}`, [
        'poopsky:fecal_soil_humus',
        `poopsky:fecal_${m}_budding_${lvl}`
      ]);
    }
  }
});
