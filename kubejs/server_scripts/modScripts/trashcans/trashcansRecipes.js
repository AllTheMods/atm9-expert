// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.shaped(
        'trashcans:item_trash_can',
        [
            'AAA',
            'BCB',
            'BBB'
        ],
        {
            A: '#forge:plates/compressed_iron',
            B: '#forge:plates/iron',
            C: '#forge:chests/wooden'
        }
    ).id('gregification:trashcans/item_trash_can');

    allthemods.shaped(
        'trashcans:liquid_trash_can',
        [
            'AAA',
            'BCB',
            'BBB'
        ],
        {
            A: '#forge:plates/compressed_iron',
            B: '#forge:plates/iron',
            C: 'minecraft:bucket'
        }
    ).id('gregification:trashcans/liquid_trash_can');

    allthemods.shaped(
        'trashcans:energy_trash_can',
        [
            'AAA',
            'BCB',
            'BBB'
        ],
        {
            A: '#forge:plates/compressed_iron',
            B: '#forge:plates/iron',
            C: '#forge:dusts/redstone'
        }
    ).id('gregification:trashcans/energy_trash_can');
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
