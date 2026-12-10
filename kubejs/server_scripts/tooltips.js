ItemEvents.modifyTooltips(event => {
    global.disabledOutputRecipes.forEach(recipe => { event.add(recipe, Text.red("This item is disabled!")) })

    global.foundVanillaBackportBatch.forEach(backportItem => {
        event.add(Item.of(backportItem), Text.blue("Vanilla Backport").italic())
    })

    // disabled within config/botanypots.json
    event.add(Ingredient.of('@botanypots').itemIds.filter(item => item.includes('hopper')), Text.red("This item is disabled!"))
})