// E:\mcnh\kubejs\client_scripts\jei_multiblock.js
// JEI 信息页：粪化加工中心多方块结构 + 刻印机 + 矿物簇系列物品简介（含产出）
// 注意：JEI 信息页为浅色背景，文字一律用深色系(§0黑/§4深红/§2深绿/§1深蓝/§6金)，禁用纯白§f

const MINERALS = ['diamond', 'emerald', 'amethyst', 'draconium', 'awakened_draconium', 'netherite', 'sculk'];
const BUD_SIZES = [['small', '小'], ['medium', '中'], ['large', '大']];
const MINERAL_NAMES = {
  diamond: '钻石', emerald: '绿宝石', amethyst: '紫水晶',
  draconium: '龙尘', awakened_draconium: '觉醒龙尘', netherite: '下界合金', sculk: '幽匿'
};
const PRODUCT_NAMES = {
  diamond: '钻石', emerald: '绿宝石', amethyst: '紫水晶碎片',
  draconium: '龙尘锭', awakened_draconium: '觉醒龙尘锭', netherite: '下界合金碎片', sculk: '回声碎片'
};

RecipeViewerEvents.addInformation('item', event => {
  // ===== 矿物簇体系系列物品 =====
  for (const m of MINERALS) {
    const n = MINERAL_NAMES[m];
    const p = PRODUCT_NAMES[m];

    // 母岩 5 级
    for (let lv = 0; lv <= 4; lv++) {
      event.add(Item.of(`poopsky:fecal_${m}_budding_${lv}`), [
        `§4${n}粪化母岩 §6(${lv + 1}/5级)`,
        `§2产出：§0随机tick长出${n}小芽，会继续长大成簇`,
        `§4风险：§0随机tick可能降级，0级再退化会失活`,
        `§2挖掉：§0掉落失活母岩`
      ]);
    }

    // 芽
    for (const [s, sname] of BUD_SIZES) {
      event.add(Item.of(`poopsky:fecal_${m}_${s}_bud`), [
        `§4${n}${sname}芽`,
        `§2产出：§0随机tick升级，链条：§6小→中→大→${n}矿物簇`,
        `§2挖掉：§0掉落芽本体`
      ]);
    }

    // 簇方块
    event.add(Item.of(`poopsky:fecal_${m}_cluster`), [
      `§4${n}矿物簇方块`,
      `§2产出：§0挖掉掉落 §6${n}矿物簇 x1`
    ]);

    // 物品簇
    event.add(Item.of(`poopsky:fecal_${m}_cluster_item`), [
      `§4${n}矿物簇`,
      `§2产出：§0熔炉/高炉烧炼 -> §6${p} x1`,
      `§2来源：§0${n}矿物簇方块挖掉 60% 掉落`
    ]);

    // 损坏簇
    event.add(Item.of(`poopsky:fecal_${m}_cracked_cluster`), [
      `§4损坏的${n}矿物簇`,
      `§2产出：§0熔炉/高炉烧炼 -> §6${n}粉 x1（烧不出矿）`,
      `§2来源：§0${n}矿物簇方块挖掉 30% 掉落`
    ]);

    // 过度损坏簇
    event.add(Item.of(`poopsky:fecal_${m}_damaged_cluster`), [
      `§4过度损坏的${n}矿物簇`,
      `§4废料：§0烧不出任何东西，只能扔掉`,
      `§2来源：§0${n}矿物簇方块挖掉 10% 掉落`
    ]);

    // 矿物粉
    event.add(Item.of(`poopsky:fecal_${m}_dust`), [
      `§4${n}粉`,
      `§2产出：§0熔炉/高炉烧炼 -> §6${p} x1`,
      `§2来源：§0损坏的${n}矿物簇烧炼`
    ]);

    // 矿粒
    event.add(Item.of(`poopsky:fecal_${m}_grit`), [
      `§4${n}矿粒`,
      `§2产出：§0熔炉/高炉烧炼 -> §6${p} x1`,
      `§2来源：§0加工中心筛矿模式（碎石x8+${n}粪便块）`
    ]);
  }

  // ===== 失活母岩 =====
  event.add(Item.of('poopsky:fecal_budding_deactivated'), [
    '§4失活的粪化母岩',
    '§2复活：§0手持对应矿系的特殊粪便右击',
    '§2挖掉：§0掉落自身（可回收）'
  ]);

  // ===== 粪便水晶 =====
  event.add(Item.of('poopsky:fecal_crystal'), [
    '§4粪便水晶',
    '§2产出：§0敲掉掉落 §6粪便 1-3个',
    '§2来源：§0粪化母岩随机tick概率长出'
  ]);

  // ===== 功能卡 =====
  event.add(Item.of('poopsky:blank_card'), [
    '§4空白功能卡',
    '§2合成：§0纸 + 粪便 + 纸'
  ]);
  event.add(Item.of('poopsky:fly_card'), [
    '§4苍蝇卡（加工中心模式卡）',
    '§2效果：§0苍蝇x8 -> 肌肉3+角质层2+丝线1 (尿100mb)'
  ]);
  event.add(Item.of('poopsky:sieve_card'), [
    '§4筛矿卡（加工中心模式卡）',
    '§2效果：§0碎石x8+粪便块M -> 矿粒M x4 (尿200mb)'
  ]);
  event.add(Item.of('poopsky:crystal_card'), [
    '§4结晶卡（加工中心模式卡）',
    '§2效果：§0矿物块M+粪便块M -> 1级母岩+矿物簇 (尿500mb)'
  ]);
  event.add(Item.of('poopsky:upgrade_card'), [
    '§4升级卡（加工中心模式卡）',
    '§2效果：§0母岩+升级卡 -> 母岩+1级 (尿500mb, 卡不消耗)'
  ]);

  // ===== 粪化加工中心核心（单方块机器）=====
  event.add(
    Item.of('poopsky:reactor_core'),
    [
      '§4[粪化加工中心]（单方块机器）',
      '§0放入模式卡切换模式，消耗尿液加工矿物。',
      '',
      '§4槽位:',
      '§0[卡] 模式卡  [A] 主输入  [B] 次输入',
      '§0[出1/出2/出3] 右侧产物槽',
      '§0液槽: 尿液（尿桶放入左侧液槽自动倒入）',
      '',
      '§4四种模式:',
      '§2苍蝇卡§0: 苍蝇x8 -> 肌肉3+角质层2+丝线1 (尿100mb)',
      '§2筛矿卡§0: 碎石x8+粪便块M -> 矿粒M x4 (尿200mb)',
      '§2结晶卡§0: 矿物块M+粪便块M -> 1级母岩+矿物簇 (尿500mb)',
      '§2升级卡§0: 母岩+升级卡 -> 母岩+1级 (尿500mb, 卡不消耗)'
    ]
  )

  // ===== 模式卡刻印机 =====
  event.add(
    Item.of('poopsky:imprinter'),
    [
      '§4[模式卡刻印机]',
      '§0放入: §6空白功能卡§0 + 材料 + §6粪便x8§0，',
      '§0并输入 §6尿液 500mb§0 -> 产出对应模式卡。',
      '§0（尿桶放入左侧液槽自动倒入，加工约10秒）',
      '',
      '§4刻印材料:',
      '§2苍蝇卡§0 = 苍蝇角质层 x2',
      '§2筛矿卡§0 = 铁粒 x2',
      '§2结晶卡§0 = 紫水晶碎片 x2',
      '§2升级卡§0 = 下界合金碎片 x2'
    ]
  )

  // ===== 被粪包裹的碎石 =====
  event.add(Item.of('poopsky:fecal_wrapped_cobble'), [
    '§4被粪包裹的碎石',
    '§2来源：§0石头/圆石丢进粪水吸收物质',
    '§2用途：§0放到鼓风机前方吹 -> §6随机矿物 + 粪便'
  ]);

  // ===== 鼓风机 =====
  event.add(Item.of('poopsky:blower'), [
    '§4鼓风机',
    '§2用法：§0面朝外放置，把被粪包裹的碎石丢前方',
    '§2效果：§0吹出随机矿物 + 粪便（粪壳被吹掉）'
  ]);

  // ===== 粪土（生态地基）=====
  event.add(Item.of('poopsky:fecal_soil'), [
    '§4粪土（新）',
    '§2来源：§0粪便块放在泥土旁，随机tick把泥土肥化成粪土',
    '§2成熟：§0粪土随时间腐熟 -> §6熟粪土§0 -> §6腐殖土§0',
    '§2作用：§0长粪花/蘑菇/腐苔；腐熟后才会长氮磷结晶'
  ]);

  // ===== 生态植物 =====
  event.add(Item.of('poopsky:fecal_flower_yellow'), ['§4黄色粪花', '§2生态产物：§0粪土上长出', '§2用途：§0染料/炼粪锅材料']);
  event.add(Item.of('poopsky:fecal_flower_purple'), ['§4紫色粪花', '§2生态产物：§0粪土上长出', '§2用途：§0清香药水主料']);
  event.add(Item.of('poopsky:fecal_flower_red'), ['§4红色粪花', '§2生态产物：§0粪土上长出', '§2用途：§0腐臭材料']);
  event.add(Item.of('poopsky:fecal_mushroom'), [
    '§4粪蘑菇',
    '§2生态产物：§0粪土上长出',
    '§2用途：§0可食用（小概率中毒），销魂香主料'
  ]);
  event.add(Item.of('poopsky:glow_rot_moss'), [
    '§4发光腐苔',
    '§2生态产物：§0粪土上长出',
    '§2用途：§0照明块，可烧成粪碳当燃料'
  ]);
  event.add(Item.of('poopsky:nitrogen_crystal'), [
    '§4氮磷结晶（稀有）',
    '§2生态产物：§0只在 §6熟粪土/腐殖土§0 上长出',
    '§2用途：§0磷粉/火药原料，腐臭弹材料'
  ]);

  // ===== 炼粪锅（完整配方）=====
  event.add(Item.of('poopsky:fecal_cauldron'), [
    '§4炼粪锅（GUI 机器）',
    '§0槽位：§6[1][2]材料  [燃]粪碳燃料  [出]产物',
    '§0另需粪水 500mb（粪水桶放入液槽自动倒入）',
    '',
    '§4基础配方（2材料）:',
    '§2粪蘑菇+腐肉 -> §6恶臭瓶',
    '§2紫粪花+蜂蜜瓶 -> §6清香瓶',
    '§2红粪花+氮磷结晶 -> §6腐臭弹',
    '§2粪蘑菇+金粒 -> §6销魂香',
    '',
    '§4强化（基础药水当材料+）:',
    '§2+红石 -> 延长   +萤石 -> 强化   +火药 -> 飞溅'
  ]);

  // ===== 粪土成熟度 =====
  event.add(Item.of('poopsky:fecal_soil_ripe'), [
    '§4熟粪土',
    '§2来源：§0粪土随时间腐熟升级',
    '§2作用：§0长出氮磷结晶；继续腐熟 -> 腐殖土'
  ]);
  event.add(Item.of('poopsky:fecal_soil_humus'), [
    '§4腐殖土（顶级粪土）',
    '§2来源：§0熟粪土继续腐熟',
    '§2作用：§0长出氮磷结晶概率最高',
    '§2喂母岩：§0合成里直接当肥料，母岩+1级'
  ]);

  // ===== 磷矿 =====
  event.add(Item.of('poopsky:phosphorite_ore'), [
    '§4磷矿石',
    '§2来源：§0粪土正下方随机沉积',
    '§2产出：§0挖掉掉落 磷粉'
  ]);
  event.add(Item.of('poopsky:phosphorus_powder'), [
    '§4磷粉',
    '§2来源：§0磷矿石掉落',
    '§2用途：§0磷粉x2+氮磷结晶 -> 火药'
  ]);

  // ===== 粪碳 =====
  event.add(Item.of('poopsky:fecal_coal'), [
    '§4粪碳',
    '§2来源：§0发光腐苔烧炼',
    '§2用途：§0高压机原料（->煤->钻石）/ 炼粪锅燃料'
  ]);

  // ===== 高压机 =====
  event.add(Item.of('poopsky:press'), [
    '§4高压机（GUI 机器）',
    '§0槽位：§6[入]原料  [出]产物',
    '§2链：§0粪碳 -> 煤 -> 钻石（约5-40秒，生态喂矿物链闭环）'
  ]);

  // ===== 炼粪术药水 =====
  event.add(Item.of('poopsky:stink_potion'), ['§4恶臭瓶', '§2效果：§0右键饮用，周围5格生物虚弱', '§2来源：§0炼粪锅 粪蘑菇+腐肉']);
  event.add(Item.of('poopsky:stink_potion_long'), ['§4恶臭瓶·延长', '§2效果：§0虚弱持续更久', '§2来源：§0恶臭瓶+红石']);
  event.add(Item.of('poopsky:stink_potion_strong'), ['§4恶臭瓶·强化', '§2效果：§0虚弱等级II', '§2来源：§0恶臭瓶+萤石']);
  event.add(Item.of('poopsky:stink_potion_splash'), ['§4恶臭瓶·飞溅', '§2效果：§0范围扩大到8格', '§2来源：§0恶臭瓶+火药']);
  event.add(Item.of('poopsky:fragrance_potion'), ['§4清香瓶', '§2效果：§0饮用获得幸运II', '§2来源：§0炼粪锅 紫粪花+蜂蜜瓶']);
  event.add(Item.of('poopsky:fragrance_potion_long'), ['§4清香瓶·延长', '§2效果：§0幸运持续更久', '§2来源：§0清香瓶+红石']);
  event.add(Item.of('poopsky:fragrance_potion_strong'), ['§4清香瓶·强化', '§2效果：§0幸运等级III', '§2来源：§0清香瓶+萤石']);
  event.add(Item.of('poopsky:fragrance_potion_splash'), ['§4清香瓶·飞溅', '§2效果：§0范围给周围幸运', '§2来源：§0清香瓶+火药']);
  event.add(Item.of('poopsky:rot_bomb'), ['§4腐臭弹', '§2效果：§0右键饮用，周围6格中毒', '§2来源：§0炼粪锅 红粪花+氮磷结晶']);
  event.add(Item.of('poopsky:allure_incense'), ['§4销魂香', '§2效果：§0周围8格生物被迷住（缓慢）', '§2来源：§0炼粪锅 粪蘑菇+金粒']);
})

// ===== 粪水（粪坑）=====
RecipeViewerEvents.addInformation('fluid', event => {
  event.add(Fluid.of('poopsky:fecal_water'), [
    '§4粪水（粪坑）',
    '§2沉淀：§0把东西丢进去慢慢沉淀：',
    '§6粪便§0 -> 随机矿物',
    '§6矿物簇§0 -> 对应矿物',
    '§6损坏簇§0 -> 修复成完整簇',
    '§6过度损坏簇§0 -> 修复成损坏簇',
    '§2浸泡：§0石头/圆石 -> 被粪包裹的碎石',
    '§0用桶装出，可倒出一池粪坑'
  ]);
})
