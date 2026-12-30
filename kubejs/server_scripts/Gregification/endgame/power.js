// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const squeezedLightFuelDuration = 1200
    const squeezedLightFuelAmps = 1

    allthemods.recipes.gtceu.negative_energy_generator('gregification:negative_energy_generator/squeezed_light')
        .inputFluids('#forge:squeezed_light 100')
        .outputFluids('gtceu:negative_energy 60')
        .circuit(1)
        .duration(squeezedLightFuelDuration)
        .EUt(-GTValues.V[GTValues.UEV], squeezedLightFuelAmps);

    const liquidLightFuelDuration = 1200
    const liquidLightFuelAmps = 4

    allthemods.recipes.gtceu.negative_energy_generator('gregification:negative_energy_generator/liquid_light')
        .inputFluids('#forge:liquid_light 100')
        .outputFluids('gtceu:negative_energy 240')
        .circuit(2)
        .duration(liquidLightFuelDuration)
        .EUt(-GTValues.V[GTValues.UEV], liquidLightFuelAmps);

    const boseEinsteinCondensateFuelDuration = 1200
    const boseEinsteinCondensateFuelAmps = 16

    allthemods.recipes.gtceu.negative_energy_generator('gregification:negative_energy_generator/bose_einstein_condensate')
        .itemInputs('gtceu:bose_einstein_condensate')
        .chancedInput('#forge:plates/nullsteel', 100, 0)
        .outputFluids('gtceu:negative_energy 960')
        .chancedOutput('gtceu:void_sample', 500, 0)
        .circuit(3)
        .duration(boseEinsteinCondensateFuelDuration)
        .EUt(-GTValues.V[GTValues.UEV], boseEinsteinCondensateFuelAmps);

    const oganessonPlasmaFuelDuration = 1200
    const oganessonPlasmaFuelAmps = 1

    allthemods.recipes.gtceu.hawking_reactor('gregification:hawking_reactor/oganesson_plasma')
        .notConsumable('gtceu:stable_singularity')
        .inputFluids('#forge:oganesson_plasma 288')
        .itemOutputs('4x gtceu:neutrino')
        .chancedOutput('gtceu:photon', 5000, 0)
        .circuit(1)
        .duration(oganessonPlasmaFuelDuration)
        .EUt(-GTValues.V[GTValues.UIV], oganessonPlasmaFuelAmps);

    const neutronSheetFuelDuration = 1200
    const neutronSheetFuelAmps = 4

    allthemods.recipes.gtceu.hawking_reactor('gregification:hawking_reactor/neutron_sheet')
        .itemInputs('gtceu:neutron_sheet')
        .chancedInput('gtceu:stable_singularity', 1, 0)
        .inputFluids('#forge:negative_energy 240')
        .itemOutputs('2x gtceu:muon_neutrino', '2x gtceu:tau_neutrino', '8x gtceu:electron')
        .chancedOutput('gtceu:muon', 5000, 0)
        .circuit(2)
        .duration(neutronSheetFuelDuration)
        .EUt(-GTValues.V[GTValues.UIV], neutronSheetFuelAmps);

    const strangeletFuelDuration = 1200
    const strangeletFuelAmps = 16

    allthemods.recipes.gtceu.hawking_reactor('gregification:hawking_reactor/strangelet')
        .itemInputs('gtceu:strangelet')
        .chancedInput('gtceu:stable_singularity', 5, 0)
        .inputFluids('#forge:negative_energy 960')
        .chancedOutput('gtceu:tau', 5000, 0)
        .chancedOutput('gtceu:w_boson', 2500, 0)
        .chancedOutput('gtceu:z_boson', 2500, 0)
        .chancedOutput('gtceu:graviton', 100, 0)
        .outputFluids('gtceu:molten_spacetime 144')
        .circuit(3)
        .duration(strangeletFuelDuration)
        .EUt(-GTValues.V[GTValues.UIV], strangeletFuelAmps);

    const unbiniliumFuelDuration = 1200
    const unbiniliumFuelAmps = 1

    allthemods.recipes.gtceu.wormhole_engine('gregification:wormhole_engine/unbinilium')
        .notConsumable('2x gtceu:stable_singularity')
        .itemInputs('#forge:dusts/unbinilium')
        .inputFluids('#forge:negative_energy 240')
        .itemOutputs('gtceu:superheavy_ash', 'gtceu:tachyon')
        .circuit(1)
        .duration(unbiniliumFuelDuration)
        .EUt(-GTValues.V[GTValues.UXV], unbiniliumFuelAmps);

    const unbihexiumFuelDuration = 1200
    const unbihexiumFuelAmps = 4

    allthemods.recipes.gtceu.wormhole_engine('gregification:wormhole_engine/unbihexium')
        .notConsumable('2x gtceu:stable_singularity')
        .itemInputs('#forge:dusts/unbihexium')
        .inputFluids('#forge:negative_energy 480')
        .itemOutputs('gtceu:superheavy_ash', '2x gtceu:tachyon')
        .circuit(2)
        .duration(unbihexiumFuelDuration)
        .EUt(-GTValues.V[GTValues.UXV], unbihexiumFuelAmps);

    const unhexquadiumFuelDuration = 1200
    const unhexquadiumFuelAmps = 16

    allthemods.recipes.gtceu.wormhole_engine('gregification:wormhole_engine/unhexquadium')
        .notConsumable('2x gtceu:stable_singularity')
        .itemInputs('#forge:dusts/unhexquadium')
        .chancedInput('#forge:plates/everglass', 100, 0)
        .inputFluids('#forge:negative_energy 960')
        .itemOutputs('2x gtceu:superheavy_ash', '8x gtceu:tachyon')
        .chancedOutput('gtceu:foreign_shard', 500, 0)
        .circuit(3)
        .duration(unhexquadiumFuelDuration)
        .EUt(-GTValues.V[GTValues.UXV], unhexquadiumFuelAmps);
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.