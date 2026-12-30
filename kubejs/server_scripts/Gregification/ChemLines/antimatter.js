// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const liquidAntimatterDuration = 400
    const liquidAntimatterEut = UV

    const antihydrogenDuration = 400
    const antihydrogenEut = UV

    const pelletDuration = 240
    const pelletEut = UV

    const mirrorSunDuration = 1500
    const mirrorSunEut = UHV

    const anticarbonDuration = 1500
    const anticarbonEut = UEV

    const mirrorDiamondDuration = 1200
    const mirrorDiamondEut = UIV

    const photonDuration = 800
    const photonEut = UEV
    const photonAmps = 4

    const fusionPulseDuration = 2200
    const fusionPulseAmps = 4

    const stellarPulseDuration = 900
    const stellarPulseAmps = 16

    const antimatterAlloyDuration = 500
    const antimatterAlloyEut = UIV

    allthemods.recipes.gtceu.magnetic_containment_chamber('gregification:magnetic_containment_chamber/liquid_antimatter')
        .inputFluids('#forge:antihydrogen 1000', '#forge:liquid_helium 1000')
        .outputFluids('gtceu:antimatter 144', 'gtceu:helium 1000')
        .circuit(1)
        .duration(liquidAntimatterDuration)
        .EUt(liquidAntimatterEut);

    allthemods.recipes.gtceu.magnetic_containment_chamber('gregification:magnetic_containment_chamber/antihydrogen')
        .inputFluids('#forge:antimatter 144')
        .outputFluids('gtceu:antihydrogen 1000')
        .circuit(2)
        .duration(antihydrogenDuration)
        .EUt(antihydrogenEut);

    allthemods.recipes.gtceu.pellet_press('gregification:pellet_press/antimatter_pellet')
        .inputFluids('#forge:antimatter 144')
        .itemOutputs('mekanism:pellet_antimatter')
        .duration(pelletDuration)
        .EUt(pelletEut);

    allthemods.recipes.gtceu.mirror_sun('gregification:mirror_sun/antihelium')
        .inputFluids('#forge:antihydrogen 400')
        .outputFluids('gtceu:antihelium 100')
        .itemOutputs('2x gtceu:electron', '2x gtceu:positron', '2x gtceu:neutrino', '2x gtceu:photon')
        .duration(mirrorSunDuration)
        .EUt(mirrorSunEut);

    allthemods.recipes.gtceu.mirror_sun('gregification:mirror_sun/anticarbon')
        .inputFluids('#forge:antihelium 3000')
        .itemOutputs('gtceu:anticarbon_dust', '2x gtceu:photon')
        .duration(anticarbonDuration)
        .EUt(anticarbonEut);

    allthemods.recipes.gtceu.gravity_press('gregification:gravity_press/mirror_diamond')
        .itemInputs('#forge:dusts/anticarbon')
        .inputFluids('#forge:dark_superfluid 250')
        .itemOutputs('gtceu:mirror_diamond_gem')
        .circuit(6)
        .duration(mirrorDiamondDuration)
        .EUt(mirrorDiamondEut);

    allthemods.recipes.gtceu.positronium_laser('gregification:positronium_laser/photon')
        .itemInputs('4x gtceu:electron', '4x gtceu:positron')
        .itemOutputs('8x gtceu:photon')
        .duration(photonDuration)
        .EUt(photonEut, photonAmps);

    allthemods.recipes.gtceu.pulse_engine('gregification:pulse_engine/helium_3')
        .itemInputs('#forge:gems/antimatter')
        .inputFluids('#forge:deuterium 16000', '#forge:helium_3 16000')
        .outputFluids('gtceu:helium 16000', 'gtceu:hydrogen 16000')
        .circuit(1)
        .duration(fusionPulseDuration)
        .EUt(-GTValues.V[GTValues.UEV], fusionPulseAmps);

    allthemods.recipes.gtceu.pulse_engine('gregification:pulse_engine/stellar_core')
        .itemInputs('#forge:gems/antimatter', '4x gtceu:muon', '#forge:dusts/uranium')
        .inputFluids('#forge:antihelium 100', '#forge:stellar_core_plasma 1000')
        .outputFluids('gtceu:stellar_corona_plasma 2000', 'gtceu:stellar_mantle_plasma 1000')
        .chancedOutput('gtceu:einsteinium_dust', 1000, 0)
        .chancedOutput('gtceu:fermium_dust', 500, 0)
        .circuit(2)
        .duration(stellarPulseDuration)
        .EUt(-GTValues.V[GTValues.UEV], stellarPulseAmps);

    allthemods.recipes.gtceu.mixer('gregification:mixer/demonic_antimatter_alloy')
        .itemInputs(
            '4x #forge:dusts/antimatter',
            '3x #forge:dusts/dubnium',
            '2x #forge:dusts/demon',
            '#forge:dusts/fermium'
        )
        .inputFluids('#forge:antihelium 250')
        .itemOutputs('10x gtceu:demonic_antimatter_alloy_dust')
        .duration(antimatterAlloyDuration)
        .EUt(antimatterAlloyEut);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
