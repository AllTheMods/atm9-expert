// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const [ ULV, LV, MV, HV, EV, IV, LuV, ZPM, UV, UHV, UEV, UIV, UXV, OpV, MAX ] = GTValues.VA;

    const hatcheryControllerDuration = 400;
    const hatcheryControllerEut = EV;

    allthemods.recipes.gtceu.assembler('gregification:craft_bee_hatchery')
        .itemInputs(
            'gtceu:ev_machine_hull',
            '2x #gtceu:circuits/ev',
            '2x gtceu:ev_electric_pump',
            'gtceu:ev_sensor',
            'gtceu:ev_emitter',
            '4x gtceu:clean_machine_casing',
            'productivebees:upgrade_simulator',
            '4x gtceu:tempered_glass'
        )
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('gtceu:bee_hatchery')
        .duration(hatcheryControllerDuration)
        .EUt(hatcheryControllerEut);
})
