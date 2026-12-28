// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const appmekRemovals = [
        'appmek:chemical_cell_housing',
        'appmek:chemical_storage_cell_16k',
        'appmek:chemical_storage_cell_1k',
        'appmek:chemical_storage_cell_256k',
        'appmek:chemical_storage_cell_4k',
        'appmek:chemical_storage_cell_64k',
        'appmek:portable_chemical_storage_cell_16k',
        'appmek:portable_chemical_storage_cell_1k',
        'appmek:portable_chemical_storage_cell_256k',
        'appmek:portable_chemical_storage_cell_4k',
        'appmek:portable_chemical_storage_cell_64k'
    ];

    const removalObjects = appmekRemovals.map(recipeId => ({ id: recipeId }));
    allthemods.remove(removalObjects);
})
