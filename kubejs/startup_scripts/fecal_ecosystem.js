// E:\mcnh\kubejs\startup_scripts\fecal_ecosystem.js
// 第4章 粪化生态群落 + 炼粪锅
// 生态：粪便块把泥土肥化成粪土，粪土长出粪花/粪蘑菇/发光腐苔/氮磷结晶
// 炼粪锅：GUI 机器，材料+粪水+燃料 -> 药水（配方后续填充）

StartupEvents.registry('block', event => {
  // ===== 粪土（生态地基）=====
  event.create('poopsky:fecal_soil')
    .displayName('粪土')
    .texture('poopsky:block/fecal_soil')
    .hardness(0.6)
    .tagBlock('minecraft:mineable/shovel');

  // ===== 粪花 x3（引用原版花贴图，天然三色）=====
  const FLOWERS = [['yellow', '黄色', 'minecraft:block/dandelion'], ['purple', '紫色', 'minecraft:block/allium'], ['red', '红色', 'minecraft:block/poppy']];
  for (const [c, cn, tex] of FLOWERS) {
    event.create(`poopsky:fecal_flower_${c}`)
      .displayName(`${cn}粪花`)
      .textures({ cross: tex })
      .parentModel('minecraft:block/cross')
      .renderType('cutout')
      .notSolid()
      .noCollision()
      .hardness(0);
  }

  // ===== 粪蘑菇（引用原版红蘑菇贴图）=====
  event.create('poopsky:fecal_mushroom')
    .displayName('粪蘑菇')
    .textures({ cross: 'minecraft:block/red_mushroom' })
    .parentModel('minecraft:block/cross')
    .renderType('cutout')
    .notSolid()
    .noCollision()
    .hardness(0);

  // ===== 发光腐苔（发光照明块）=====
  event.create('poopsky:glow_rot_moss')
    .displayName('发光腐苔')
    .texture('minecraft:block/moss_block')
    .lightLevel(9)
    .hardness(0.4)
    .tagBlock('minecraft:mineable/axe');

  // ===== 氮磷结晶（青色发光晶体，炼磷/肥料原料）=====
  event.create('poopsky:nitrogen_crystal')
    .displayName('氮磷结晶')
    .textures({ cross: 'poopsky:block/nitrogen_crystal' })
    .parentModel('minecraft:block/cross')
    .renderType('cutout')
    .notSolid()
    .noCollision()
    .hardness(0)
    .lightLevel(7);

  // ===== 粪土成熟度：熟粪土 / 腐殖土（深层）=====
  event.create('poopsky:fecal_soil_ripe')
    .displayName('熟粪土')
    .texture('poopsky:block/fecal_soil_ripe')
    .hardness(0.6)
    .tagBlock('minecraft:mineable/shovel');

  event.create('poopsky:fecal_soil_humus')
    .displayName('腐殖土')
    .texture('poopsky:block/fecal_soil_humus')
    .hardness(0.6)
    .tagBlock('minecraft:mineable/shovel');

  // ===== 磷矿沉积（粪土下聚成磷矿层）=====
  event.create('poopsky:phosphorite_ore')
    .displayName('磷矿石')
    .texture('poopsky:block/phosphorite_ore')
    .hardness(2.5)
    .requiresTool()
    .tagBlock('minecraft:mineable/pickaxe');
});

// ===== 生态/炼粪术物品 =====
StartupEvents.registry('item', event => {
  // 粪碳：发光腐苔烧制，高压机原料 / 炼粪锅燃料
  event.create('poopsky:fecal_coal')
    .displayName('粪碳')
    .texture('poopsky:item/fecal_coal');

  // 磷粉：磷矿石产物，火药原料
  event.create('poopsky:phosphorus_powder')
    .displayName('磷粉')
    .texture('poopsky:item/phosphorus_powder');

  // 炼粪术药水（贴原版药水瓶图标，右键即食/区域生效）
  const POTIONS = {
    'poopsky:stink_potion': '恶臭瓶',
    'poopsky:stink_potion_long': '恶臭瓶·延长',
    'poopsky:stink_potion_strong': '恶臭瓶·强化',
    'poopsky:stink_potion_splash': '恶臭瓶·飞溅',
    'poopsky:fragrance_potion': '清香瓶',
    'poopsky:fragrance_potion_long': '清香瓶·延长',
    'poopsky:fragrance_potion_strong': '清香瓶·强化',
    'poopsky:fragrance_potion_splash': '清香瓶·飞溅',
    'poopsky:rot_bomb': '腐臭弹',
    'poopsky:allure_incense': '销魂香',
  };
  for (const [id, name] of Object.entries(POTIONS)) {
    event.create(id)
      .displayName(name)
      .texture('minecraft:item/potion')
      .food(food => {
        food.nutrition(0).saturation(0).alwaysEdible().fastToEat().usingConvertsTo(Item.of('minecraft:glass_bottle'));
      });
  }
});
