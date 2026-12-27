// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const mysticalagricultureRemovals = [
        'mysticalagradditions:insanium_gemstone',
        'mysticalagradditions:insanium_ingot',
        'mysticalagriculture:awakened_supremium_gemstone',
        'mysticalagriculture:awakened_supremium_ingot',
        'mysticalagriculture:imperium_gemstone',
        'mysticalagriculture:imperium_ingot',
        'mysticalagriculture:inferium_gemstone',
        'mysticalagriculture:inferium_ingot',
        'mysticalagriculture:prosperity_gemstone',
        'mysticalagriculture:prosperity_ingot',
        'mysticalagriculture:prosperity_seed_base',
        'mysticalagriculture:prudentium_gemstone',
        'mysticalagriculture:prudentium_ingot',
        'mysticalagriculture:soulium_gemstone',
        'mysticalagriculture:soulium_ingot',
        'mysticalagriculture:soulium_seed_base',
        'mysticalagriculture:supremium_gemstone',
        'mysticalagriculture:supremium_ingot',
        'mysticalagriculture:tertium_gemstone',
        'mysticalagriculture:tertium_ingot',
        'mysticalexpansion:divinium_gemstone_recipe',
        'mysticalexpansion:divinium_ingot_recipe',
        'mysticalexpansion:etherium_gemstone_recipe',
        'mysticalexpansion:etherium_ingot_recipe',
        'mysticalexpansion:extremium_gemstone_recipe',
        'mysticalexpansion:extremium_ingot_recipe'
    ];

    allthemods.remove(mysticalagricultureRemovals.map(recipeId => ({ id: recipeId })));
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
