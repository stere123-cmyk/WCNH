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

    event.custom({type: 'ae2lt:overload_processing', // 过载工厂
        inputs: [{ingredient: { item: 'data_energistics:data_crystal' },count: 64},  ], //物品输入
        inputFluid: {id: 'minecraft:water',amount: 5120},  //流体输入
        resultFluid: {id: 'data_energistics:data_corrosion_liquid',amount: 512}, //流体输出
        totalEnergy: 128000000, //能量消耗
        lightningCost: 1, //电压数量
        lightningTier: 'high_voltage' //电压等级 高压，high_voltage ；极高压,extreme_high_voltage
    });

   event.shaped('data_energistics:data_cell_infinity', [
        'ABA',
        'CDE',
        'ABA'
    ], {
        A: 'data_energistics:data_sanctum',
        B: 'data_energistics:data_ripper',
        C: 'ae2omnicells:creative_ae_cell_biginteger',
        D: 'extendedae_plus:infinity_biginteger_cell',
        E: 'ae2lt:infinite_storage_cell',
    });








})