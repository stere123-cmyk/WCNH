// E:\mcnh\kubejs\server_scripts\data\dragon_fruit_recipes.js
// 龙果之王相关配方

ServerEvents.recipes(event => {
    // 龙果之王 -> 烈焰棒 = 龙息
    event.shapeless('minecraft:dragon_breath', [
        'poopsky:king_of_dragon_fruit',
        'poopsky:king_of_dragon_fruit',
        'poopsky:king_of_dragon_fruit',
        'poopsky:king_of_dragon_fruit',
        'poopsky:king_of_dragon_fruit',
        'poopsky:king_of_dragon_fruit',
        'poopsky:king_of_dragon_fruit',
        'poopsky:king_of_dragon_fruit',
        'poopsky:king_of_dragon_fruit',
        'minecraft:blaze_rod'
    ]).id('poopsky:dragon_breath_from_king_of_dragon_fruit');
});
