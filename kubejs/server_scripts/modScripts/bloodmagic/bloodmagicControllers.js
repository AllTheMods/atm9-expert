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

    allthemods.recipes.gtceu.assembler('gregification:craft_will_harvester')
        .itemInputs(
            'gtceu:iv_machine_hull',
            '4x #gtceu:circuits/iv',
            '2x gtceu:iv_robot_arm',
            '2x gtceu:iv_electric_pump',
            '4x gtceu:will_assembly',
            '4x gtceu:sanguine_vessel_casing',
            '2x bloodmagic:etherealslate',
            '4x #forge:gears/tungsten_steel'
        )
        .inputFluids('#forge:blood 16000')
        .itemOutputs('gtceu:will_harvester')
        .duration(600)
        .EUt(IV);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
