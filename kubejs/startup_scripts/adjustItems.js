const durabilityOverrides = {
    // Make gold have durability between iron and diamond
    'minecraft:golden_sword': 600,
    'minecraft:golden_pickaxe': 600,
    'minecraft:golden_axe': 600,
    'minecraft:golden_shovel': 600,
    'minecraft:golden_hoe': 600,
    'minecraft:golden_spear': 600,

    'minecraft:golden_helmet': 300,
    'minecraft:golden_chestplate': 400,
    'minecraft:golden_leggings': 350,
    'minecraft:golden_boots': 250
}

ItemEvents.modification(event => {
    for (const [item, durability] of Object.entries(durabilityOverrides)) {
        event.modify(item, itemModifier => {
            itemModifier.setMaxDamage(durability)
        })
    }
})