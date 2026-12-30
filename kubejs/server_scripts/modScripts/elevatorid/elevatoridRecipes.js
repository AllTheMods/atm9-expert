// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.recipes.gtceu.assembler('gregification:elevatorid/elevator_white')
        .itemInputs([
            '2x gtceu:mv_electric_piston',
            '2x pneumaticcraft:pneumatic_cylinder',
            'ae2:fluix_pearl',
            '4x #forge:plates/pulsating_alloy',
            '4x #minecraft:wool',
            '2x #gtceu:circuits/mv'
        ])
        .itemOutputs('2x elevatorid:elevator_white')
        .duration(200)
        .EUt(MV);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
