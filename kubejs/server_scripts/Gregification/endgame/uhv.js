// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const degenerateCarbonDuration = 400
    const degenerateCarbonEut = UV

    allthemods.recipes.gtceu.macerator('gregification:macerator/degenerate_carbon')
        .itemInputs('gtceu:white_dwarf_crust')
        .itemOutputs('4x gtceu:degenerate_carbon_dust', '2x gtceu:diamond_dust')
        .chancedOutput('gtceu:lutetium_dust', 2500, 0)
        .duration(degenerateCarbonDuration)
        .EUt(degenerateCarbonEut);

    const neutrinosDuration = 400
    const neutrinosEut = UHV

    allthemods.recipes.gtceu.baryonic_separator('gregification:baryonic_separator/neutrinos')
        .itemInputs('64x gtceu:neutrino')
        .inputFluids('#forge:purest_water 1000')
        .itemOutputs('16x gtceu:muon_neutrino', '16x gtceu:tau_neutrino')
        .duration(neutrinosDuration)
        .EUt(neutrinosEut);

    const neutronSuperfluidDuration = 400
    const neutronSuperfluidEut = UHV

    allthemods.recipes.gtceu.cryogenic_unit('gregification:cryogenic_unit/neutron_superfluid')
        .inputFluids('#forge:neutronium 1152', '#forge:super_coolant 1000')
        .outputFluids('gtceu:neutron_superfluid 1000')
        .duration(neutronSuperfluidDuration)
        .EUt(neutronSuperfluidEut);

    const darkSuperfluidDuration = 400
    const darkSuperfluidEut = UHV

    allthemods.recipes.gtceu.magnetic_containment_chamber('gregification:magnetic_containment_chamber/dark_superfluid')
        .itemInputs('#forge:dusts/protactinium')
        .inputFluids('#forge:neutron_superfluid 1000', '#forge:tenebrium 1152', '#forge:xenon 4000')
        .outputFluids('gtceu:dark_superfluid 1000', 'gtceu:neutronium 288')
        .duration(darkSuperfluidDuration)
        .EUt(darkSuperfluidEut);
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.