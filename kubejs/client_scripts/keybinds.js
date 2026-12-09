/*
    This script is used to modify, hide or remove keybinds for the client.
    This currently uses KeybindJS addon, however it would be possible to do so without, this method is simply easier to maintain to begin with
    In the future, likely will be changed to the non addon method
*/

KeyBindJSEvents.modify(event => {
    event.modifyCategory('chloride.zoom', 'key.categories.gameplay') // move the zoom keybind to the gameplay category

    // remove iris keybinds that can be accidentally clicked and cause reloads
    event.remove('iris.keybind.reload')
    event.remove('iris.keybind.toggleShaders')

    // hide the inventory sort key and set its default
    event.modifyKey('key.inventorytweak.sort_inventory_key', GLFW.GLFW_MOUSE_BUTTON_MIDDLE)
    event.addHideKey('key.inventorytweak.sort_inventory_key')

    // default options of hand to R
    // should be used for doing things with currently held item
    event.modifyKey('create.keyinfo.rotate_menu', GLFW.GLFW_KEY_R)
    event.modifyKey('key.constructionstick.open_gui', GLFW.GLFW_KEY_R)

    // other default keybinds
    event.modifyKey('key.voice_chat', GLFW.GLFW_KEY_P)

    // hide keybinds that are useful but aren't necessary to change
    event.addHideKey('key.ponder.ponder')

    // remove keybinds that go against the immersion
    event.remove('key.fieldguide.open')
    event.remove('key.fieldguide.scan')

    // remove keybinds that aren't necessary for playing
    event.remove('key.modernfix.config')
    event.remove('placebo.toggleTrails')
    event.remove('placebo.toggleWings')
    event.remove('key.ftbfiltersystem.get_or_filter_hotbar')
    event.remove('key.ftbfiltersystem.get_or_filter_inv')
    event.remove('key.kubejs.kubedex')
    event.remove('iris.keybind.wireframe')
    event.remove('framedblocks.key.update_cull')
    event.remove('framedblocks.key.wipe_cache')
    event.remove('key.socialInteractions')
    event.remove('key.saveToolbarActivator')
    event.remove('key.loadToolbarActivator')
    event.remove('key.entityculling.toggle')

    // although theyre not all unnecessary, these keybinds are hidden to decrease clutter in the keybinds menu

    // ftb quests
    event.addHideKey('key.ftbquests.quest')
    event.addHideKey('key.ftbquests.cycle_pinned_tracker')
    event.addHideKey('key.ftbquests.gui.zoom_in')
    event.addHideKey('key.ftbquests.gui.zoom_out')
    event.addHideKey('key.ftbquests.gui.zoom_reset')
    event.addHideKey('key.ftbquests.gui.next_chapter')
    event.addHideKey('key.ftbquests.gui.prev_chapter')
    event.addHideKey('key.ftbquests.gui.recenter')
    event.addHideKey('key.ftbquests.gui.search')
    event.addHideKey('key.ftbquests.gui.extended_info')
    event.addHideKey('key.ftbquests.gui.move_up')
    event.addHideKey('key.ftbquests.gui.move_down')
    event.addHideKey('key.ftbquests.gui.move_left')
    event.addHideKey('key.ftbquests.gui.move_right')
    event.addHideKey('key.ftbquests.gui.player_prefs')
    event.addHideKey('key.ftbquests.gui_editor.undo')
    event.addHideKey('key.ftbquests.gui_editor.redo')
    event.addHideKey('key.ftbquests.gui_editor.select_all')
    event.addHideKey('key.ftbquests.gui_editor.select_none')
    event.addHideKey('key.ftbquests.gui_editor.delete')
    event.addHideKey('key.ftbquests.gui_editor.force_delete')
    event.addHideKey('key.ftbquests.gui_editor.toggle_crosshairs')
    event.addHideKey('key.ftbquests.gui_editor.copy')
    event.addHideKey('key.ftbquests.gui_editor.paste')
    event.addHideKey('key.ftbquests.gui_editor.reward_tables')
    event.addHideKey('key.ftbquests.gui_editor.complete_object')
    event.addHideKey('key.ftbquests.gui_editor.reset_object')
    event.addHideKey('key.ftbquests.gui_editor.save')
    event.addHideKey('key.ftbquests.gui_editor.reload_theme')
    event.addHideKey('key.ftbquests.gui_quest_panel.edit_title')
    event.addHideKey('key.ftbquests.gui_quest_panel.edit_subtitle')
    event.addHideKey('key.ftbquests.gui_quest_panel.edit_desc')
    event.addHideKey('key.ftbquests.gui_quest_panel.add_page_break')
    event.addHideKey('key.ftbquests.gui_quest_panel.add_line')
    event.addHideKey('key.ftbquests.gui_quest_panel.add_image')
    event.addHideKey('key.ftbquests.gui_quest_panel.edit_quest_props')

    // jei
    event.addHideKey('key.jei.toggleOverlay')
    event.addHideKey('key.jei.focusSearch')
    event.addHideKey('key.jei.previousPage')
    event.addHideKey('key.jei.nextPage')
    event.addHideKey('key.jei.toggleBookmarkOverlay')
    event.addHideKey('key.jei.bookmark')
    event.addHideKey('key.jei.showRecipe')
    event.addHideKey('key.jei.showRecipe2')
    event.addHideKey('key.jei.showUses')
    event.addHideKey('key.jei.showUses2')
    event.addHideKey('key.jei.transferRecipeBookmark')
    event.addHideKey('key.jei.maxTransferRecipeBookmark')
    event.addHideKey('key.jei.transferRecipeGui')
    event.addHideKey('key.jei.maxTransferRecipeGui')
    event.addHideKey('key.jei.quickMove')
    event.addHideKey('key.jei.shareToChat')
    event.addHideKey('key.jei.clearSearchBar')
    event.addHideKey('key.jei.previousSearch')
    event.addHideKey('key.jei.nextSearch')
    event.addHideKey('key.jei.toggleCheatMode')
    event.addHideKey('key.jei.cheatOneItem')
    event.addHideKey('key.jei.cheatOneItem2')
    event.addHideKey('key.jei.cheatItemStack')
    event.addHideKey('key.jei.cheatItemStack2')
    event.addHideKey('key.jei.toggleCheatModeConfigButton')
    event.addHideKey('key.jei.toggleEditMode')
    event.addHideKey('key.jei.toggleHideIngredient')
    event.addHideKey('key.jei.toggleWildcardHideIngredient')
    event.addHideKey('key.jei.recipeBack')
    event.addHideKey('key.jei.recipeForward')
    event.addHideKey('key.jei.previousRecipePage')
    event.addHideKey('key.jei.nextRecipePage')
    event.addHideKey('key.jei.pauseRecipeCycling')
    event.addHideKey('key.jei.previousCategory')
    event.addHideKey('key.jei.nextCategory')
    event.addHideKey('key.jei.closeRecipeGui')
    event.addHideKey('key.jei.copy.recipe.id')
})