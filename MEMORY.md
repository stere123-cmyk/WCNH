# 通用厕所 (WCNH) 整合包 - 记忆文件

## 项目概述
Minecraft NeoForge 1.21.1 整合包 "通用厕所" 的 KubeJS 配方和 FTB 任务开发。

## 项目路径
- 开发路径: `E:\mcnh`
- 游戏路径: `I:\mc1\.minecraft\versions\通用厕所`
- GitHub: `https://github.com/stere123-cmyk/WCNH`

## 核心 Mod
- **poopsky** (通用厕所) - 苍蝇繁殖、粪便系统
- **Draconic Evolution** (龙之研究) - 龙尘/觉醒龙尘
- **Create** (机械动力) - 加工处理 (splashing/fan washing)
- **data_energistics** (水晶科技) - 数据水晶、AE2 扩展
- **AE2 / AE2LT / Advanced AE** - 应用能源系列

## 已有 KubeJS 文件结构
```
E:\mcnh\kubejs\
├── assets\poopsky\
│   ├── lang\zh_cn.json           # 中文语言文件 (fly_type 名称)
│   ├── models\item\              # 苍蝇物品模型 JSON
│   │   ├── fly_dragon_dust.json
│   │   ├── fly_awakened_dragon.json
│   │   └── fly_aluminum/silver/... .json
│   └── textures\item\            # 苍蝇贴图 PNG
│       ├── fly_dragon_dust.png
│       ├── fly_awakened_dragon.png
│       └── fly_aluminum/silver/... .png
├── data\poopsky\
│   ├── poopsky_data\fly_types.json  # 注册苍蝇类型
│   └── recipe\
│       ├── fly_barrel\              # 苍蝇桶产出配方
│       │   ├── dragon_dust.json     # → draconium_dust
│       │   ├── awakened_dragon.json # → awakened_draconium_dust
│       │   └── aluminum/iridium/... .json
│       └── breeding_chest\          # 繁育箱繁殖配方
│           ├── ender_plus_dragon_fruit.json  # ender+dragon_fruit→dragon_dust (20%)
│           ├── dragon_dust_plus_netherite.json # dragon_dust+netherite→awakened_dragon (10%)
│           └── copper_plus_iron/... .json
├── client_scripts\
│   └── poopsky_fly_descriptions.js  # JEI 信息描述
├── startup_scripts\
│   └── poopsky_flies.js            # 注册自定义苍蝇物品
└── server_scripts\data\
    ├── jinti.js                    # advanced_ae:reaction 配方
    ├── data_energistics.js         # ae2lt 水晶催化/过载处理
    └── data_mimetic_field.js       # 数据重组器/合成配方
```

## FTB 任务文件
```
E:\mcnh\ftb_quests\chapters\
├── welcome.snbt           # 第1章：欢迎
└── poopsky_basics.snbt    # 第2章：poopsky基础 (8个任务)
游戏路径: I:\mc1\.minecraft\versions\通用厕所\config\ftbquests\quests\chapters\
```

## 苍蝇系统完整信息

### 苍蝇桶产出 (fly_barrel) - 原版已有
| 苍蝇类型 | 产出物品 | Mod |
|---------|---------|-----|
| normal | maggots_seeds | poopsky |
| iron | raw_iron | minecraft |
| gold | raw_gold | minecraft |
| diamond | diamond | minecraft |
| ender | ender_pearl | minecraft |
| copper | raw_copper | minecraft |
| tin | raw_tin | mekanism |
| lead | raw_lead | mekanism |
| osmium | raw_osmium | mekanism |
| zinc | raw_zinc | create |
| certus | certus_quartz_crystal | ae2 |
| sky_dust | sky_dust | ae2 |
| fluorite | fluorite_gem | mekanism |
| uranium | raw_uranium | mekanism |
| glowstone | glowstone_dust | minecraft |
| emerald | emerald | minecraft |
| dragon_fruit | gunpowder | minecraft |
| netherite | netherite_scrap | minecraft |
| light_gray | quartz | minecraft |

### 新增苍蝇桶产出 (KubeJS)
| 苍蝇类型 | 产出物品 | Mod 条件 |
|---------|---------|----------|
| dragon_dust | draconicevolution:draconium_dust | draconicevolution |
| awakened_dragon | draconicevolution:awakened_draconium_dust | draconicevolution |
| aluminum | alltheores:raw_aluminum | alltheores |
| iridium | alltheores:raw_iridium | alltheores |
| nickel | alltheores:raw_nickel | alltheores |
| platinum | alltheores:raw_platinum | alltheores |
| silver | alltheores:raw_silver | alltheores |
| ruby | alltheores:ruby | alltheores |
| sapphire | alltheores:sapphire | alltheores |
| peridot | alltheores:peridot | alltheores |
| cinnabar | alltheores:cinnabar | alltheores |
| salt | alltheores:salt | alltheores |
| sulfur | alltheores:sulfur | alltheores |

### 繁育箱繁殖配方 (KubeJS)
| 父母1 | 父母2 | 结果 | 成功率 |
|-------|-------|------|--------|
| ender | dragon_fruit | dragon_dust | 20% |
| dragon_dust | netherite | awakened_dragon | 10% |
| copper | iron | nickel | 20% |
| iron | lead | platinum | 20% |
| silver | gold | ruby | 20% |
| red | diamond | sapphire | 20% |
| red | lead | cinnabar | 20% |
| blue | diamond | peridot | 20% |
| lime | emerald | salt | 20% |
| white | light_gray | sulfur | 20% |
| yellow | glowstone | aluminum | 20% |
| light_gray | zinc | silver | 20% |
| platinum | uranium | iridium | 20% |

### 苍蝇中文名 (zh_cn.json)
- dragon_dust: 龙尘苍蝇
- awakened_dragon: 觉醒龙苍蝇
- aluminum: 铝苍蝇
- iridium: 铱苍蝇
- nickel: 镍苍蝇
- platinum: 铂苍蝇
- silver: 银苍蝇
- ruby: 红宝石苍蝇
- sapphire: 蓝宝石苍蝇
- peridot: 橄榄石苍蝇
- cinnabar: 朱砂苍蝇
- salt: 盐苍蝇
- sulfur: 硫磺苍蝇

## poopsky 基础机制
1. **马桶** (flush_toilet): 石英块 + 粪便合成，玩家右键产生粪便
2. **堆粪桶** (compooper): 苔石台阶×6 合成
3. **装有粪的堆粪桶**: 堆粪桶右键马桶/粪块舀取
4. **蛆** (maggots_seeds): 从装有粪的堆粪桶产出
5. **捕蝇网** (fly_catcher): 蛔虫 + 棍子合成
6. **普通苍蝇**: 捕蝇网捕获
7. **繁育箱** (breeding_chest): 切制粪便块×4 + 粪便 + 桶合成
8. **苍蝇繁殖**: 繁育箱放2种苍蝇，消耗粪便，概率变异

## 已有机器配方类型
- `advanced_ae:reaction` - 晶体反应 (输入物品+流体+能量→输出)
- `ae2lt:overload_processing` - 过载处理工厂 (物品输入+能量+闪电→产出)
- `ae2lt:crystal_catalyzer` - 晶体催化 (催化剂→晶体/粉)
- `data_energistics:data_reassembler` - 数据重组器 (物品输入+流体+能量→输出)
- `poopsky:fly_barrel` - 苍蝇桶 (苍蝇类型→产出)
- `poopsky:breeding_chest` - 繁育箱 (2种苍蝇×粪便→新苍蝇)
- `poopsky:sieve` - 筛架 (输入→多产出)

## 待完成
- [x] 第1章：欢迎 (已完成，已验证)
- [x] 第2章：poopsky 基础 (待添加详细材料配方)
- [ ] 第3章：苍蝇繁殖链 (未开始)
- [ ] 第4章：觉醒龙尘/龙尘进阶 (未开始)

## 更新日志
- 2026-08-05: 首次建立项目，完成kubejs苍蝇配方、FTB欢迎章节、GitHub仓库初始化
