// poopsky 模组 - 所有苍蝇在 MEK 粉碎机中粉碎产出"粪化湿件"
// 按稀有度排名，最低基数 2 个
ServerEvents.recipes(event => {
  const FWC = 'poopsky:fecalized_wet_component'

  // 稀有度分级：苍蝇类型 -> 产出数量（最低基数 2）
  const RARITY = {
    // 基础（2）
    normal: 2, white: 2, black: 2, green: 2, blue: 2, red: 2,
    gray: 2, light_gray: 2, brown: 2, orange: 2, yellow: 2, lime: 2,
    cyan: 2, light_blue: 2, purple: 2, magenta: 2, pink: 2, glowstone: 2,
    // 常见金属（3）
    iron: 3, copper: 3, gold: 3, zinc: 3, tin: 3, lead: 3, osmium: 3,
    // 稀有矿物（4）
    uranium: 4, silver: 4, aluminum: 4, nickel: 4,
    // 珍贵（5）
    diamond: 5, emerald: 5, netherite: 5, ruby: 5, sapphire: 5, peridot: 5,
    // 高级（6）
    platinum: 6, iridium: 6, cinnabar: 6, salt: 6, sulfur: 6, fluorite: 6,
    // 特殊（7）
    certus: 7, sky_dust: 7, charged_certus: 7, fluix: 7,
    // 顶级（8）
    ender: 8, dragon_fruit: 8, naquadah: 8, data_crystal: 8, data_dust: 8, overload_crystal: 8,
    // 传说（10）
    dragon_dust: 10, awakened_dragon: 10
  }

  for (const [flyType, count] of Object.entries(RARITY)) {
    // 注意：MEK 的 ItemStackIngredient 不支持 'itemid[component=value]' 内联组件语法，
    // 必须用 NeoForge 标准的 DataComponentIngredient 格式：type + items + components
    event.custom({
      type: 'mekanism:crushing',
      input: {
        count: 1,
        type: 'neoforge:components',
        items: ['poopsky:fly'],
        components: {
          'poopsky:fly_type': flyType
        }
      },
      output: {
        count: count,
        id: FWC
      }
    })
  }
})
