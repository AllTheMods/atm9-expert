// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const ae2wtlibRemovals = [
        'ae2wtlib:magnet_card',
        'ae2wtlib:pattern_access/wireless_pattern_access_terminal',
        'ae2wtlib:pattern_encoding/upgrade_wireless_pattern_encoding_terminal',
        'ae2wtlib:pattern_encoding/wireless_pattern_encoding_terminal',
        'ae2wtlib:quantum_bridge_card'
    ];

    const removalObjects = ae2wtlibRemovals.map(recipeId => ({ id: recipeId }));
    allthemods.remove(removalObjects);
})
