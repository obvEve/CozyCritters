ItemEvents.modifyTooltips(event => {
    const itemToToolTip = {
        'framedblocks:framed_hammer': Text.info('Can be used to remove the camo from Framed Blocks.'),
        'framedblocks:framed_wrench': Text.info('Can be used to rotate the Framed Block.'),
        'framedblocks:framed_screwdriver': Text.info('Can be used to cycle through different states of the camo block'),
        'framedblocks:framed_key': Text.info('Allows locking certain Framed Blocks in their current shape to suppress neighbor updates. '),
    }

    for (const [item, tooltip] of Object.entries(itemToToolTip)) {
        event.add(item, tooltip)
    }

    global.disabledOutputRecipes.forEach(recipe => { event.add(recipe, Text.red("This item is disabled!")) })

    global.foundVanillaBackportBatch.forEach(backportItem => {
        event.add(Item.of(backportItem), Text.blue("Vanilla Backport").italic())
    })

    // disabled within config/botanypots.json
    event.add(Ingredient.of('@botanypots').itemIds.filter(item => item.includes('hopper')), Text.red("This item is disabled!"))
})