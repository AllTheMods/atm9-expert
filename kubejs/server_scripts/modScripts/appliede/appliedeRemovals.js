// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const appliedeRemovals = [
        'appliede:ae2wtlib/wireless_transmutation_terminal',
        'appliede:emc_export_bus',
        'appliede:emc_import_bus',
        'appliede:emc_interface',
        'appliede:emc_module',
        'appliede:learning_card',
        'appliede:transmutation_terminal'
    ];

    const removalObjects = appliedeRemovals.map(recipeId => ({ id: recipeId }));
    allthemods.remove(removalObjects);
})
