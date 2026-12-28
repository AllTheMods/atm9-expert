// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.recipes.gtceu.assembler('gregification:sanguine_ritual_controller')
        .itemInputs(['bloodmagic:altar', '4x bloodmagic:infusedslate', '2x #gtceu:circuits/hv', 'gtceu:hv_machine_hull',])
        .itemOutputs('gtceu:sanguine_ritual')
        .duration(600)
        .EUt(512);

    allthemods.recipes.gtceu.assembler('gregification:craft_sanguine_synthesizer')
        .itemInputs(
            'gtceu:hv_machine_hull',
            '#gtceu:circuits/hv',
            '2x gtceu:hv_electric_pump',
            '2x gtceu:hv_electric_motor',
            '2x #forge:plates/stainless_steel',
            '2x gtceu:sanguine_vessel_casing',
            '4x bloodmagic:demonslate'
        )
        .inputFluids('#forge:blood 16000')
        .itemOutputs('gtceu:sanguine_synthesizer')
        .duration(300)
        .EUt(HV);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
