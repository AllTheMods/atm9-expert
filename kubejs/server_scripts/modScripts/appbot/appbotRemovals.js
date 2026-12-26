// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const appbotRemovals = [
        'appbot:fluix_mana_pool',
        'appbot:mana_cell_housing',
        'appbot:mana_storage_cell_16k',
        'appbot:mana_storage_cell_1k',
        'appbot:mana_storage_cell_256k',
        'appbot:mana_storage_cell_4k',
        'appbot:mana_storage_cell_64k',
        'appbot:portable_mana_storage_cell_16k',
        'appbot:portable_mana_storage_cell_1k',
        'appbot:portable_mana_storage_cell_256k',
        'appbot:portable_mana_storage_cell_4k',
        'appbot:portable_mana_storage_cell_64k'
    ];

    const removalObjects = appbotRemovals.map(recipeId => ({ id: recipeId }));
    allthemods.remove(removalObjects);
})
