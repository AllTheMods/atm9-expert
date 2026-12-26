// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const arsengRemovals = [
        'arseng:flawed_budding_quartz',
        'arseng:me_source_jar',
        'arseng:mega_source_cell_housing',
        'arseng:portable_source_cell_16k',
        'arseng:portable_source_cell_1k',
        'arseng:portable_source_cell_256k',
        'arseng:portable_source_cell_4k',
        'arseng:portable_source_cell_64k',
        'arseng:source_acceptor',
        'arseng:source_cell_housing',
        'arseng:source_storage_cell_16k',
        'arseng:source_storage_cell_1k',
        'arseng:source_storage_cell_256k',
        'arseng:source_storage_cell_4k',
        'arseng:source_storage_cell_64k'
    ];

    const removalObjects = arsengRemovals.map(recipeId => ({ id: recipeId }));
    allthemods.remove(removalObjects);
})
