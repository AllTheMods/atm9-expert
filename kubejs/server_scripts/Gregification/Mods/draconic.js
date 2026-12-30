// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

//@ts-check
ServerEvents.recipes(allthemods => {
    allthemods.shaped('draconicevolution:dislocator_pedestal', [
        'WTW',
        'WSW',
        'SSS'
    ], {
        W: '#forge:ingots/draconium_awakened',
        S: 'ars_nouveau:sourcestone',
        T: 'bloodmagic:etherealslate'
    }).id('gregification:dislocator_pedestal');

    allthemods.shaped('draconicevolution:dislocator', [
        'EDE',
        'DWD',
        'EDE'
    ], {
        W: 'waystones:warp_dust',
        D: '#forge:plates/draconium_awakened',
        E: '#forge:plates/ender_pearl'
    }).id('gregification:dislocator');
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
