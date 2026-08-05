ServerEvents.recipes(event => {

//反应仓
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

})