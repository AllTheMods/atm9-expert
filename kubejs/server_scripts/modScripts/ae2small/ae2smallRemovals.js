// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const ae2smallRemovals = [
        'ae2insertexportcard:export_card',
        'ae2insertexportcard:insert_card',
        'aeinfinitybooster:dimension_card',
        'aeinfinitybooster:infinity_card',
        'betterp2p:advanced_memory_card',
        'merequester:requester',
        'merequester:requester_terminal',
        'spatialtoolscmp:crafting_buffer',
        'spatialtoolscmp:portable_spatial_cloner',
        'spatialtoolscmp:portable_spatial_piper',
        'spatialtoolscmp:portable_spatial_replacer',
        'spatialtoolscmp:portable_spatial_storage',
        'spatialtoolscmp:spatial_io_port'
    ];

    const removalObjects = ae2smallRemovals.map(recipeId => ({ id: recipeId }));
    allthemods.remove(removalObjects);
})
