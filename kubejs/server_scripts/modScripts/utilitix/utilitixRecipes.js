// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const utilitixDuration = 200;

    allthemods.recipes.gtceu.assembler('gregification:utilitix/advanced_brewery')
        .itemInputs([
            'gtceu:mv_machine_hull',
            'minecraft:brewing_stand',
            'gtceu:mv_electric_pump',
            '4x #forge:plates/rose_gold',
            '2x #gtceu:circuits/mv'
        ])
        .itemOutputs('utilitix:advanced_brewery')
        .duration(utilitixDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:utilitix/linked_crystal')
        .itemInputs([
            '#forge:plates/emerald',
            '4x #forge:plates/redstone',
            'ae2:fluix_pearl',
            'gtceu:mv_emitter',
            'gtceu:mv_sensor'
        ])
        .itemOutputs('2x utilitix:linked_crystal')
        .duration(utilitixDuration)
        .EUt(MV);

    allthemods.shaped(
        'utilitix:experience_crystal',
        [
            'GEG',
            'ENE',
            'PPP'
        ],
        {
            G: '#forge:glass',
            E: '#forge:gems/emerald',
            N: 'create:experience_nugget',
            P: '#forge:plates/bronze'
        }
    ).id('gregification:utilitix/experience_crystal');

    allthemods.shaped(
        'utilitix:linked_repeater',
        [
            'E T',
            'PPP'
        ],
        {
            E: 'immersiveengineering:component_electronic',
            T: 'minecraft:redstone_torch',
            P: 'projectred_core:plate'
        }
    ).id('gregification:utilitix/linked_repeater');

    allthemods.shaped(
        'utilitix:comparator_redirector_up',
        [
            'PIP',
            'P P',
            'PTP'
        ],
        {
            P: 'projectred_core:plate',
            I: '#forge:plates/iron',
            T: 'minecraft:redstone_torch'
        }
    ).id('gregification:utilitix/comparator_redirector_up');

    allthemods.shaped(
        'utilitix:comparator_redirector_down',
        [
            'PTP',
            'P P',
            'PIP'
        ],
        {
            P: 'projectred_core:plate',
            I: '#forge:plates/iron',
            T: 'minecraft:redstone_torch'
        }
    ).id('gregification:utilitix/comparator_redirector_down');

    allthemods.shaped(
        'utilitix:gilding_crystal',
        [
            ' G ',
            'GMG',
            ' G '
        ],
        {
            G: '#forge:plates/gold',
            M: 'minecraft:phantom_membrane'
        }
    ).id('gregification:utilitix/gilding_crystal');

    allthemods.shaped(
        'utilitix:diamond_shears',
        [
            ' D',
            'D '
        ],
        {
            D: '#forge:plates/diamond'
        }
    ).id('gregification:utilitix/diamond_shears');

    allthemods.shaped(
        'utilitix:minecart_tinkerer',
        [
            ' NM',
            ' RN',
            'R  '
        ],
        {
            N: '#forge:nuggets/iron',
            M: 'minecraft:minecart',
            R: '#forge:rods/iron'
        }
    ).id('gregification:utilitix/minecart_tinkerer');
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.