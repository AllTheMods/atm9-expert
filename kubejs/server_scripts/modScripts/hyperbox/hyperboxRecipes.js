// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.recipes.gtceu.assembler('gregification:hyperbox/hyperbox')
        .itemInputs([
            'gtceu:hv_machine_hull',
            'gtceu:hv_field_generator',
            'occultism:dimensional_matrix',
            '4x ae2:fluix_pearl',
            '4x ae2:quartz_vibrant_glass',
            '6x #forge:plates/lumium',
            '8x #forge:plates/refined_obsidian',
            '2x #gtceu:circuits/hv'
        ])
        .inputFluids('#forge:ender 1000')
        .itemOutputs('hyperbox:hyperbox')
        .duration(400)
        .EUt(HV);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
