ServerEvents.recipes(event => {

    event.custom({
        type: 'ae2lt:crystal_catalyzer',
        catalyst: { item: 'data_energistics:data_crystal_block' },
        catalystCount: 1,
        output: { id: 'data_energistics:data_crystal', count: 1 },
        energyPerCycle: 100000,
        lightningCost: 1,
        lightningTier: 'high_voltage'
    })  // 普通模式：块→晶体

    event.custom({
        type: 'ae2lt:crystal_catalyzer',
        mode: 'dust',
        ingredients: [],
        catalyst: { item: 'data_energistics:data_crystal_block' },
        catalystCount: 1,
        output: { id: 'data_energistics:data_dust', count: 1 },
        energyPerCycle: 100000,
        lightningCost: 1,
        lightningTier: 'high_voltage'
    })  // 粉尘模式：块→粉，通过添加空 ingredients 数组规避 KubeJS 验证
    event.custom({
        type: 'ae2lt:overload_processing', // 过载处理工厂

        // 物品输入列表
        inputs: [
            { ingredient: { item: 'data_energistics:data_crystal_block' }, count: 9 },
            { ingredient: { item: 'ae2:quantum_entangled_singularity' }, count: 36 },
            { ingredient: { tag: 'c:storage_blocks/silicon' }, count: 4 }
        ],
        // 配方产出
        results: [
            { id: 'data_energistics:data_processor', count: 36 }
        ],
        // 需要的总能量
        totalEnergy: 400000,
        // 闪电消耗量与电压等级
        lightningCost: 1,
        lightningTier: "high_voltage"
    });
    event.custom({
        type: 'ae2lt:overload_processing', // 过载处理工厂

        // 物品输入列表
        inputs: [
            { ingredient: { item: 'data_energistics:data_crystal_block' }, count: 9 },
            { ingredient: { item: 'ae2omnicells:singularity_block' }, count: 8 },
            { ingredient: { tag: 'c:storage_blocks/silicon' }, count: 4 }
        ],
        // 配方产出d
        results: [
            { id: 'data_energistics:data_processor', count: 36 }
        ],
        // 需要的总能量
        totalEnergy: 400000,
        // 闪电消耗量与电压等级
        lightningCost: 1,
        lightningTier: "high_voltage"
    });

    event.custom({type: 'ae2lt:overload_processing', // 过载工厂
        inputs: [{ingredient: { item: 'data_energistics:data_crystal' },count: 64},  ], //物品输入
        inputFluid: {id: 'minecraft:water',amount: 5120},  //流体输入
        resultFluid: {id: 'data_energistics:data_corrosion_liquid',amount: 512}, //流体输出
        totalEnergy: 128000000, //能量消耗
        lightningCost: 1, //电压数量
        lightningTier: 'high_voltage' //电压等级 高压，high_voltage ；极高压,extreme_high_voltage
    });

    event.custom({type: 'ae2lt:overload_processing',         // 配方类型
        // 物品输入列表
        inputs: [
            { ingredient: { item: 'mekanism:dust_obsidian' }, count: 64 },],
        // 配方产出
        results: [{ id: 'data_energistics:solidified_obsidian', count: 64 }],
        // 需要的总能量
        totalEnergy: 1000000,
        // 闪电消耗量与电压等级
        lightningCost: 1,
        lightningTier: "high_voltage"
    });

    event.custom({type: 'ae2lt:overload_processing', //过载处理工厂
        // 物品输入列表
        inputs: [
            { ingredient: { item: 'data_energistics:data_dust' }, count: 8 },
            { ingredient: { item: 'ae2:sky_dust' }, count: 16 },
            { ingredient: { item: 'data_energistics:solidified_obsidian' }, count: 4 }
        ],
        inputFluid: {id: 'minecraft:lava',amount: 1000},  //流体输入
        // 配方产出
        results: [{ id: 'data_energistics:digisidian_memorize_ingot', count: 4 }],
        totalEnergy: 1000000,  // 需要的总能量
        lightningCost: 1,// 闪电消耗量与电压等级
        lightningTier: "high_voltage"
    });
//陨石
    event.custom({type: 'ae2lt:overload_processing', //过载处理工厂
        // 物品输入列表
        inputs: [
            { ingredient: { item: 'data_energistics:data_crystal' }, count: 4 },
            { ingredient: { item: 'ae2:sky_stone_block' }, count: 4 },
        ],
        inputFluid: {id: 'minecraft:lava',amount: 1000},  //流体输入
        // 配方产出
        results: [{ id: 'data_energistics:data_meteorite_0', count: 4 }],
        totalEnergy: 1000000,  // 需要的总能量
        lightningCost: 1,// 闪电消耗量与电压等级
        lightningTier: "high_voltage"
    });

    event.custom({type: 'ae2lt:overload_processing', //过载处理工厂
        // 物品输入列表
        inputs: [
            { ingredient: { item: 'data_energistics:data_crystal' }, count: 4 },
            { ingredient: { item: 'data_energistics:data_meteorite_0' }, count: 4 },
        ],
        inputFluid: {id: 'minecraft:lava',amount: 1000},  //流体输入
        // 配方产出
        results: [{ id: 'data_energistics:data_meteorite_1', count: 4 }],
        totalEnergy: 1000000,  // 需要的总能量
        lightningCost: 1,// 闪电消耗量与电压等级
        lightningTier: "high_voltage"
    });

    event.custom({type: 'ae2lt:overload_processing', //过载处理工厂
        // 物品输入列表
        inputs: [
            { ingredient: { item: 'data_energistics:data_crystal' }, count: 4 },
            { ingredient: { item: 'data_energistics:data_meteorite_1' }, count: 4 },
        ],
        inputFluid: {id: 'minecraft:lava',amount: 1000},  //流体输入
        // 配方产出
        results: [{ id: 'data_energistics:data_meteorite_2', count: 4 }],
        totalEnergy: 1000000,  // 需要的总能量
        lightningCost: 1,// 闪电消耗量与电压等级
        lightningTier: "high_voltage"
    });
//
    event.custom({type: 'ae2lt:overload_processing', //过载处理工厂
        // 物品输入列表
        inputs: [
            { ingredient: { item: 'neoecoae:energized_crystal' }, count: 32 },
            { ingredient: { item: 'neoecoae:energized_fluix_crystal' }, count: 32 },
            { ingredient: { item: 'ae2lt:perfect_electro_chime_crystal' }, count: 1 },
        ],
        inputFluid: {id: 'minecraft:lava',amount: 64000},  //流体输入
        // 配方产出
        results: [{ id: 'data_energistics:budding_data_crystal_1', count: 1 }], //数据水晶
        totalEnergy: 1000000,  // 需要的总能量
        lightningCost: 1,// 闪电消耗量与电压等级
        lightningTier: "high_voltage"
    });

})