// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.shaped(
        '3x tinyredstone:redstone_panel',
        [
            'RRR',
            'SSS',
            'PPP'
        ],
        {
            R: '#forge:tiny_dusts/redstone',
            S: '#forge:tiny_dusts/silicon',
            P: 'projectred_core:plate'
        }
    ).id('gregification:tinyredstone/redstone_panel');

    allthemods.shaped(
        'tinyredstone:block_chopper',
        [
            ' S ',
            'SCS',
            'PRP'
        ],
        {
            S: '#forge:tiny_dusts/silicon',
            C: 'minecraft:stonecutter',
            P: 'projectred_core:plate',
            R: '#forge:tiny_dusts/redstone'
        }
    ).id('gregification:tinyredstone/block_chopper');

    allthemods.shaped(
        'tinyredstone:redstone_wrench',
        [
            '  R',
            ' I ',
            'I  '
        ],
        {
            R: '#forge:tiny_dusts/redstone',
            I: '#forge:rods/iron'
        }
    ).id('gregification:tinyredstone/redstone_wrench');

    allthemods.shaped(
        '3x tinyredstone:dark_panel_cover',
        [
            ' P ',
            'P P'
        ],
        {
            P: 'projectred_core:plate'
        }
    ).id('gregification:tinyredstone/dark_panel_cover');

    allthemods.shaped(
        '3x tinyredstone:light_panel_cover',
        [
            ' G ',
            'P P'
        ],
        {
            G: 'minecraft:glass',
            P: 'projectred_core:plate'
        }
    ).id('gregification:tinyredstone/light_panel_cover');

    allthemods.shaped(
        '3x tinyredstone:trim_panel_cover',
        [
            ' S ',
            'P P'
        ],
        {
            S: '#forge:screws/iron',
            P: 'projectred_core:plate'
        }
    ).id('gregification:tinyredstone/trim_panel_cover');

    allthemods.shapeless('8x tinyredstone:tiny_redstone', [
        'projectred_core:conductive_plate',
        '#forge:tiny_dusts/silicon',
        '#forge:tiny_dusts/redstone',
        '#forge:tiny_dusts/redstone',
        '#forge:tiny_dusts/redstone',
        '#forge:tiny_dusts/redstone'
    ]).id('gregification:tinyredstone/tiny_redstone');

    allthemods.shapeless('8x tinyredstone:tiny_redstone_bridge', [
        'projectred_core:conductive_plate',
        '#forge:tiny_dusts/silicon',
        '#forge:tiny_dusts/silicon',
        '#forge:tiny_dusts/redstone',
        '#forge:tiny_dusts/redstone',
        '#forge:tiny_dusts/redstone',
        '#forge:tiny_dusts/redstone'
    ]).id('gregification:tinyredstone/tiny_redstone_bridge');

    allthemods.shapeless('8x tinyredstone:tiny_redstone_block', [
        'minecraft:redstone_block',
        'projectred_core:conductive_plate',
        '#forge:tiny_dusts/silicon',
        '#forge:tiny_dusts/redstone'
    ]).id('gregification:tinyredstone/tiny_redstone_block');

    allthemods.shapeless('8x tinyredstone:tiny_redstone_lamp', [
        'minecraft:redstone_lamp',
        'projectred_core:conductive_plate',
        '#forge:tiny_dusts/silicon',
        '#forge:tiny_dusts/redstone'
    ]).id('gregification:tinyredstone/tiny_redstone_lamp');

    allthemods.shapeless('8x tinyredstone:tiny_redstone_torch', [
        'minecraft:redstone_torch',
        'projectred_core:cathode',
        '#forge:tiny_dusts/silicon',
        '#forge:tiny_dusts/redstone'
    ]).id('gregification:tinyredstone/tiny_redstone_torch');

    allthemods.shapeless('8x tinyredstone:tiny_comparator', [
        'minecraft:comparator',
        'projectred_core:cathode',
        '#forge:tiny_dusts/silicon',
        '#forge:tiny_dusts/redstone'
    ]).id('gregification:tinyredstone/tiny_comparator');

    allthemods.shapeless('8x tinyredstone:tiny_repeater', [
        'minecraft:repeater',
        'projectred_core:anode',
        '#forge:tiny_dusts/silicon',
        '#forge:tiny_dusts/redstone'
    ]).id('gregification:tinyredstone/tiny_repeater');

    allthemods.shapeless('8x tinyredstone:tiny_observer', [
        'minecraft:observer',
        'projectred_core:anode',
        '#forge:tiny_dusts/silicon',
        '#forge:tiny_dusts/redstone'
    ]).id('gregification:tinyredstone/tiny_observer');

    allthemods.shapeless('8x tinyredstone:tiny_super_repeater', [
        'minecraft:repeater',
        'projectred_core:pointer',
        '#forge:tiny_dusts/silicon',
        '#forge:tiny_dusts/redstone'
    ]).id('gregification:tinyredstone/tiny_super_repeater');

    allthemods.shapeless('8x tinyredstone:tiny_piston', [
        'minecraft:piston',
        'projectred_core:plate',
        '#forge:tiny_dusts/silicon',
        '#forge:tiny_dusts/redstone'
    ]).id('gregification:tinyredstone/tiny_piston');

    allthemods.shapeless('8x tinyredstone:tiny_sticky_piston', [
        'minecraft:sticky_piston',
        'projectred_core:plate',
        '#forge:tiny_dusts/silicon',
        '#forge:tiny_dusts/redstone'
    ]).id('gregification:tinyredstone/tiny_sticky_piston');

    allthemods.shapeless('8x tinyredstone:tiny_button', [
        'minecraft:oak_button',
        'projectred_core:plate',
        '#forge:tiny_dusts/silicon',
        '#forge:tiny_dusts/redstone'
    ]).id('gregification:tinyredstone/tiny_button');

    allthemods.shapeless('8x tinyredstone:tiny_stone_button', [
        'minecraft:stone_button',
        'projectred_core:plate',
        '#forge:tiny_dusts/silicon',
        '#forge:tiny_dusts/redstone'
    ]).id('gregification:tinyredstone/tiny_stone_button');

    allthemods.shapeless('8x tinyredstone:tiny_lever', [
        'minecraft:lever',
        'projectred_core:plate',
        '#forge:tiny_dusts/silicon',
        '#forge:tiny_dusts/redstone'
    ]).id('gregification:tinyredstone/tiny_lever');

    allthemods.shapeless('8x tinyredstone:tiny_note_block', [
        'minecraft:note_block',
        'projectred_core:plate',
        '#forge:tiny_dusts/silicon',
        '#forge:tiny_dusts/redstone'
    ]).id('gregification:tinyredstone/tiny_note_block');

    allthemods.shapeless('8x tinyredstone:tiny_solid_block', [
        'minecraft:white_wool',
        'projectred_core:plate',
        '#forge:tiny_dusts/silicon',
        '#forge:tiny_dusts/redstone'
    ]).id('gregification:tinyredstone/tiny_solid_block');

    allthemods.shapeless('8x tinyredstone:tiny_transparent_block', [
        'minecraft:glass',
        'projectred_core:plate',
        '#forge:tiny_dusts/silicon',
        '#forge:tiny_dusts/redstone'
    ]).id('gregification:tinyredstone/tiny_transparent_block');
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.