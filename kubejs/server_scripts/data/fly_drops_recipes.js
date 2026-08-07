// E:\mcnh\kubejs\server_scripts\data\fly_drops_recipes.js
// 苍蝇→Create粉碎轮→肌肉/角质层/丝线

ServerEvents.recipes(event => {
  event.custom({
    type: 'create:crushing',
    ingredients: [{ item: 'poopsky:fly' }],
    processing_time: 120,
    results: [
      { chance: 0.85, id: 'poopsky:fly_muscle' },
      { chance: 0.55, id: 'poopsky:fly_cuticle' },
      { chance: 0.30, id: 'poopsky:fly_silk' }
    ]
  });
});
