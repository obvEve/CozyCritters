const itemPropertyOverrides = {
    /*
    Gold tools and armor could receive a buff? unsure how to make it fit
    // Making gold tools more viable in durability, but still worse than iron, while keeping their speed and enchantability advantages.
    // The tier increase is handled in the betterharvestlevels config
    'minecraft:golden_sword': {
        durability: 200,
    },
    'minecraft:golden_pickaxe': {
        durability: 200,
    },
    'minecraft:golden_axe': {
        durability: 200,
    },
    'minecraft:golden_shovel': {
        durability: 200,
    },
    'minecraft:golden_hoe': {
        durability: 200,
    },
    'minecraft:golden_spear': {
        durability: 200,
    },

    // unsure on durabilities here
    'minecraft:golden_helmet': {
        durability: 135,
    },
    'minecraft:golden_chestplate': {
        durability: 185,
    },
    'minecraft:golden_leggings': {
        durability: 170,
    },
    'minecraft:golden_boots': {
        durability: 150,
    }
    */
}

ItemEvents.modification(event => {
    for (const [item, properties] of Object.entries(itemPropertyOverrides)) {
        event.modify(item, itemModifier => {
            if (properties.durability !== undefined) {
                itemModifier.setMaxDamage(properties.durability)
            }
        })
    }
})