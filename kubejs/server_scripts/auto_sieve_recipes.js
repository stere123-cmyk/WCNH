// E:\mcnh\kubejs\server_scripts\auto_sieve_recipes.js
// 自动筛机配方：复刻 poopsky 筛架全部筛网产出（含 7 个特殊粪便块）

ServerEvents.recipes(event => {
  const cm = event.recipes.custommachinery;

  cm.custom_machine("poopsky:auto_sieve", 100)
    .requireItem("minecraft:cactus", "input")
    .produceItem("poopsky:king_of_dragon_fruit", "out1")
    .produceItem("poopsky:king_of_dragon_fruit", "out2").chance(0.5)
    .id("poopsky:auto_sieve/minecraft_cactus");

  cm.custom_machine("poopsky:auto_sieve", 300)
    .requireItem("poopsky:chili_poop_block", "input")
    .produceItem("4x minecraft:quartz", "out1")
    .produceItem("4x minecraft:quartz", "out2").chance(0.5)
    .produceItem("2x minecraft:nether_wart", "out3").chance(0.75)
    .produceItem("minecraft:magma_cream", "out4").chance(0.5)
    .produceItem("minecraft:ghast_tear", "out5").chance(0.1)
    .id("poopsky:auto_sieve/poopsky_chili_poop_block");

  cm.custom_machine("poopsky:auto_sieve", 100)
    .requireItem("minecraft:dirt", "input")
    .produceItem("minecraft:wheat_seeds", "out1")
    .produceItem("minecraft:vine", "out2").chance(0.75)
    .produceItem("minecraft:hanging_roots", "out3").chance(0.5)
    .produceItem("minecraft:glow_lichen", "out4").chance(0.25)
    .id("poopsky:auto_sieve/minecraft_dirt");

  cm.custom_machine("poopsky:auto_sieve", 300)
    .requireItem("poopsky:golden_poop_block", "input")
    .produceItem("8x minecraft:gold_nugget", "out1")
    .produceItem("8x minecraft:gold_nugget", "out2").chance(0.75)
    .produceItem("minecraft:raw_gold", "out3").chance(0.5)
    .id("poopsky:auto_sieve/poopsky_golden_poop_block");

  cm.custom_machine("poopsky:auto_sieve", 100)
    .requireItem("minecraft:gravel", "input")
    .produceItem("minecraft:flint", "out1")
    .produceItem("minecraft:gunpowder", "out2").chance(0.5)
    .produceItem("minecraft:lapis_lazuli", "out3").chance(0.25)
    .produceItem("minecraft:sniffer_egg", "out4").chance(0.01)
    .id("poopsky:auto_sieve/minecraft_gravel");

  cm.custom_machine("poopsky:auto_sieve", 100)
    .requireItem("poopsky:poop_block", "input")
    .produceItem("8x minecraft:iron_nugget", "out1")
    .produceItem("8x create:zinc_nugget", "out2")
    .produceItem("8x minecraft:iron_nugget", "out3").chance(0.5)
    .produceItem("8x create:zinc_nugget", "out4").chance(0.5)
    .produceItem("minecraft:raw_iron", "out5").chance(0.5)
    .produceItem("create:raw_zinc", "out6").chance(0.5)
    .id("poopsky:auto_sieve/poopsky_poop_block");

  cm.custom_machine("poopsky:auto_sieve", 100)
    .requireItem("poopsky:raw_poop_block", "input")
    .produceItem("8x create:copper_nugget", "out1")
    .produceItem("8x create:copper_nugget", "out2").chance(0.75)
    .produceItem("minecraft:raw_copper", "out3").chance(0.5)
    .produceItem("2x minecraft:redstone", "out4").chance(0.75)
    .produceItem("minecraft:redstone", "out5").chance(0.5)
    .produceItem("minecraft:amethyst_shard", "out6").chance(0.25)
    .id("poopsky:auto_sieve/poopsky_raw_poop_block");

  cm.custom_machine("poopsky:auto_sieve", 100)
    .requireItem("poopsky:raw_sapling_poop_block", "input")
    .produceItem("minecraft:sunflower", "out1")
    .produceItem("minecraft:lilac", "out2")
    .produceItem("minecraft:rose_bush", "out3")
    .produceItem("minecraft:peony", "out4")
    .produceItem("minecraft:small_dripleaf", "out5").chance(0.5)
    .id("poopsky:auto_sieve/poopsky_raw_sapling_poop_block");

  cm.custom_machine("poopsky:auto_sieve", 100)
    .requireItem("poopsky:raw_sea_poop_block", "input")
    .produceItem("2x minecraft:seagrass", "out1")
    .produceItem("minecraft:seagrass", "out2").chance(0.75)
    .produceItem("minecraft:lily_pad", "out3")
    .produceItem("minecraft:kelp", "out4").chance(0.5)
    .produceItem("minecraft:nautilus_shell", "out5").chance(0.09)
    .produceItem("minecraft:heart_of_the_sea", "out6").chance(0.01)
    .id("poopsky:auto_sieve/poopsky_raw_sea_poop_block");

  cm.custom_machine("poopsky:auto_sieve", 100)
    .requireItem("poopsky:raw_wither_poop_block", "input")
    .produceItem("minecraft:coal", "out1")
    .produceItem("minecraft:netherite_scrap", "out2").chance(0.1)
    .produceItem("minecraft:wither_skeleton_skull", "out3").chance(0.005)
    .id("poopsky:auto_sieve/poopsky_raw_wither_poop_block");

  cm.custom_machine("poopsky:auto_sieve", 300)
    .requireItem("poopsky:diamond_poop_block", "input")
    .produceItem("minecraft:diamond", "out1")
    .produceItem("minecraft:diamond", "out2").chance(0.5)
    .id("poopsky:auto_sieve/poopsky_diamond_poop_block");

  cm.custom_machine("poopsky:auto_sieve", 300)
    .requireItem("poopsky:emerald_poop_block", "input")
    .produceItem("2x minecraft:emerald", "out1")
    .produceItem("minecraft:emerald", "out2").chance(0.5)
    .id("poopsky:auto_sieve/poopsky_emerald_poop_block");

  cm.custom_machine("poopsky:auto_sieve", 300)
    .requireItem("poopsky:amethyst_poop_block", "input")
    .produceItem("8x minecraft:amethyst_shard", "out1")
    .produceItem("4x minecraft:amethyst_shard", "out2").chance(0.5)
    .id("poopsky:auto_sieve/poopsky_amethyst_poop_block");

  cm.custom_machine("poopsky:auto_sieve", 300)
    .requireItem("poopsky:draconium_poop_block", "input")
    .produceItem("4x draconicevolution:draconium_dust", "out1")
    .produceItem("2x draconicevolution:draconium_dust", "out2").chance(0.5)
    .id("poopsky:auto_sieve/poopsky_draconium_poop_block");

  cm.custom_machine("poopsky:auto_sieve", 300)
    .requireItem("poopsky:awakened_draconium_poop_block", "input")
    .produceItem("2x draconicevolution:awakened_draconium_dust", "out1")
    .produceItem("draconicevolution:awakened_draconium_dust", "out2").chance(0.5)
    .id("poopsky:auto_sieve/poopsky_awakened_draconium_poop_block");

  cm.custom_machine("poopsky:auto_sieve", 300)
    .requireItem("poopsky:netherite_poop_block", "input")
    .produceItem("2x minecraft:netherite_scrap", "out1")
    .produceItem("minecraft:netherite_scrap", "out2").chance(0.5)
    .id("poopsky:auto_sieve/poopsky_netherite_poop_block");

  cm.custom_machine("poopsky:auto_sieve", 300)
    .requireItem("poopsky:sculk_poop_block", "input")
    .produceItem("2x minecraft:echo_shard", "out1")
    .produceItem("4x minecraft:sculk", "out2").chance(0.5)
    .id("poopsky:auto_sieve/poopsky_sculk_poop_block");

  cm.custom_machine("poopsky:auto_sieve", 100)
    .requireItem("#minecraft:sand", "input")
    .produceItem("minecraft:clay", "out1")
    .produceItem("4x minecraft:iron_nugget", "out2").chance(0.5)
    .produceItem("4x minecraft:gold_nugget", "out3").chance(0.25)
    .produceItem("4x minecraft:turtle_egg", "out4").chance(0.01)
    .id("poopsky:auto_sieve/sand");

  cm.custom_machine("poopsky:auto_sieve", 100)
    .requireItem("#minecraft:soul_fire_base_blocks", "input")
    .produceItem("4x minecraft:bone", "out1").chance(0.5)
    .produceItem("minecraft:nether_wart", "out2").chance(0.5)
    .produceItem("minecraft:glowstone_dust", "out3").chance(0.5)
    .produceItem("minecraft:ghast_tear", "out4").chance(0.25)
    .id("poopsky:auto_sieve/soul_blocks");

});