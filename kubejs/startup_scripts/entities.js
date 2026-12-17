EntityJSEvents.modifyEntity(event => {
    const zombieEntitiesWithBaby = ['minecraft:zombie', 'minecraft:zombie_villager', 'minecrat:drowned', 'variantsandventures:thicket', 'variantsandventures:gelid']

    for (const zombieVariantBaby of zombieEntitiesWithBaby)
    {
        event.modify(zombieVariantBaby, modifier => {
            modifier.onAddedToWorld(worldAdded => {
                if (worldAdded.baby)
                    worldAdded.getAttribute('minecraft:generic.movement_speed').setBaseValue(0.23 / 1.5)
            })
        })
    }
})