ServerEvents.recipes(event => {

  event.remove({output:'data_energistics:data_mimetic_field'})
  
  event.custom({
    type: 'data_energistics:data_reassembler',
    item_inputs: [
      { ingredient: { item: 'data_energistics:digisidian_memorize_ingot' }, count: 64 },
      { ingredient: { item: 'data_energistics:data_framework' }, count: 64 },
      { ingredient: { item: 'ae2:drive' }, count: 64 },
      { ingredient: { item: 'mekanism_extras:infinite_planting_factory' }, count: 1 },
      { ingredient: { item: 'ae2lt:advanced_wireless_overloaded_controller' }, count: 8 },
    ],
    fluid_inputs: [
      { '#': 4200, '#t': 'ae2:f', id: 'data_energistics:data_corrosion_liquid' }],
    item_outputs: [{ id: 'data_energistics:data_mimetic_field', count: 1 }], //输出
    key_input: { '#t': 'data_energistics:data_flow', '#': 45000 }
  });

  event.custom({
    type: 'data_energistics:data_reassembler',
    item_inputs: [
      { ingredient: { item: 'ae2:singularity' }, count: 8 },
      { ingredient: { item:'minecraft:echo_shard' }, count: 4 },
      { ingredient: { item: 'minecraft:clock' }, count: 1 },
      { ingredient: { item: 'minecraft:heavy_core' }, count: 1 },
    ],
    fluid_inputs: [
    { '#': 64000, '#t': 'ae2:f', id: 'justdirethings:time_fluid_source' }],
    item_outputs: [{ id: 'data_energistics:time_core', count: 1 }], //输出
  });

    event.shaped('cell4:infinity_item_cell[custom_data={cell4item:["data_energistics:data_crystal_block"],cell4name:"无限数据水晶块元件"}]', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'ae2lt:mysterious_cell[custom_data={CellType:2b}]',
        B: 'data_energistics:data_ripper',
        C: 'data_energistics:budding_data_crystal_3',
    });






});