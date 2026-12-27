// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const immersivetechnologyRemovals = [
        'immersivetechnology:crafting/advanced_coke_oven_baseheater',
        'immersivetechnology:crafting/connector_timer',
        'immersivetechnology:crafting/reinforced_coke_brick',
        'immersivetechnology:crafting/technology_engineering',
        'immersivetechnology:crafting/trash_energy',
        'immersivetechnology:crafting/trash_fluid',
        'immersivetechnology:crafting/trash_item',
        'immersivetechnology:crafting/valve_fluid',
        'immersivetechnology:crafting/valve_limiter',
        'immersivetechnology:crafting/valve_load',
        'immersivetechnology:electrolytic_crucible_battery/hydrogen',
        'immersivetechnology:gas_turbine/hydrogen',
        'immersivetechnology:steam_turbine/steam',
        'immersivetechnology:steam_turbine/steam_forge'
    ];

    allthemods.remove(immersivetechnologyRemovals.map(recipeId => ({ id: recipeId })));
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
