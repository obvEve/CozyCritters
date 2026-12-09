/*
    Handles balancing of elytra flight
    Prevent firework rockets from being used while flying with an elytra
*/

ItemEvents.rightClicked('minecraft:firework_rocket', event => {
    if (event.player.isFallFlying() && event.player.getChestArmorItem().item.getId() == 'minecraft:elytra') {
        event.player.displayClientMessage(Text.red("Firework rockets do not work while flying with an elytra."), true) // true makes it go to action bar instead of chat
        event.cancel()
    }
})