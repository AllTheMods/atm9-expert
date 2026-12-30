// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const bmaddonRemovals = [
        'bmaddon:cells/life_essence_cell_component_1024m',
        'bmaddon:cells/life_essence_cell_component_128m',
        'bmaddon:cells/life_essence_cell_component_16m',
        'bmaddon:cells/life_essence_cell_component_1m',
        'bmaddon:cells/life_essence_cell_component_2048m',
        'bmaddon:cells/life_essence_cell_component_256m',
        'bmaddon:cells/life_essence_cell_component_4m',
        'bmaddon:cells/life_essence_cell_component_64m',
        'bmaddon:cells/life_essence_storage_cell_1024m',
        'bmaddon:cells/life_essence_storage_cell_128m',
        'bmaddon:cells/life_essence_storage_cell_16m',
        'bmaddon:cells/life_essence_storage_cell_1m',
        'bmaddon:cells/life_essence_storage_cell_2048m',
        'bmaddon:cells/life_essence_storage_cell_256m',
        'bmaddon:cells/life_essence_storage_cell_4m',
        'bmaddon:cells/life_essence_storage_cell_64m'
    ];

    allthemods.remove(bmaddonRemovals.map(recipeId => ({ id: recipeId })));
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.