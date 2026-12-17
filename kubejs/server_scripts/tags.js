ServerEvents.tags('entity_type', event => {
    event.add(global.packIdentifier + ':overhauled_enderman', /^endermanoverhaul:.*enderman$/)
});

ServerEvents.tags('item', event => {
    event.add(global.packIdentifier + ':macawbridges', '@mcwbridges')
    event.add(global.packIdentifier + ':macawdoors', '@mcwdoors')
    event.add(global.packIdentifier + ':macawfences', '@mcwfences')
    event.add(global.packIdentifier + ':macawfurnitures', '@mcwfurnitures')
    event.add(global.packIdentifier + ':macawlights', '@mcwlights')
    event.add(global.packIdentifier + ':macawpaths', '@mcwpaths')
    event.add(global.packIdentifier + ':macawstairs', '@mcwstairs')
    event.add(global.packIdentifier + ':macawtrapdoors', '@mcwtrpdoors')
    event.add(global.packIdentifier + ':macawwindows', '@mcwwindows')
    event.add(global.packIdentifier + ':macawholidays', '@mcwholidays')

    event.add(global.packIdentifier + ':plushies', getAllPlushies())

    const framedBlocks = Ingredient.of('@framedblocks').itemIds
    const framedTools = ['framedblocks:framing_saw','framedblocks:framed_hammer','framedblocks:framed_wrench','framedblocks:framed_screwdriver','framedblocks:framed_key','framedblocks:framed_axe','framedblocks:framed_blueprint']

    event.add(global.packIdentifier + ':framedblocks/tools', framedTools)
    event.add(global.packIdentifier + ':framedblocks/blocks', framedBlocks.filter(id => !framedTools.includes(id)))

    for (const [toReplace, replacement] of Object.entries(global.disableWithReplacement))
    {
        event.removeAllTagsFrom(toReplace)
    }
})