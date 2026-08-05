ServerEvents.recipes(event => {
  event.custom({
    type: 'advanced_ae:reaction',
    input_energy: 1000,
    input_fluid: {amount: 1000,ingredient: { fluid: 'minecraft:water' }},
    input_items: [
    { amount: 8, ingredient: { item: 'data_energistics:data_crystal' } },
    { amount: 8, ingredient: { item: 'data_energistics:data_dust' } }
],
    output: {"#": 8,"#t": "ae2:i","id": 'data_energistics:budding_data_crystal_0'}
  })

  event.custom({
    type: 'advanced_ae:reaction',
    input_energy: 1000,
    input_fluid: {amount: 1000,ingredient: { fluid: 'minecraft:water' }},
    input_items: [
    { amount: 8, ingredient: { item: 'data_energistics:data_crystal_block' } },
    { amount: 8, ingredient: { item: 'data_energistics:data_dust' } }
],
    output: {"#": 8,"#t": "ae2:i","id": 'data_energistics:budding_data_crystal_1'}
  })

  event.custom({
    type: 'advanced_ae:reaction',
    input_energy: 1000,
    input_fluid: {amount: 1000,ingredient: { fluid: 'minecraft:water' }},
    input_items: [
    { amount: 8, ingredient: { item: 'data_energistics:budding_data_crystal_1' } },
    { amount: 8, ingredient: { item: 'data_energistics:data_crystal' } }
],
    output: {"#": 8,"#t": "ae2:i","id": 'data_energistics:budding_data_crystal_2'}
  })

  event.custom({
    type: 'advanced_ae:reaction',
    input_energy: 1000,
    input_fluid: {amount: 1000,ingredient: { fluid: 'minecraft:water' }},
    input_items: [
    { amount: 8, ingredient: { item: 'data_energistics:budding_data_crystal_2' } },
    { amount: 8, ingredient: { item: 'data_energistics:data_crystal_block' } }
],
    output: {"#": 8,"#t": "ae2:i","id": 'data_energistics:budding_data_crystal_3'}
  })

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