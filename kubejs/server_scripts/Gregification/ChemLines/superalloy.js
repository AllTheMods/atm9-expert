// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const superalloyMixDuration = 500
    const superalloyMixEut = ZPM

    allthemods.recipes.gtceu.mixer('gregification:mixer/rhenium_superalloy')
        .itemInputs('2x #forge:dusts/rhenium', '#forge:dusts/ruthenium', '#forge:dusts/hafnium')
        .inputFluids('#forge:nickel 1152')
        .itemOutputs('12x gtceu:rhenium_superalloy_dust')
        .duration(superalloyMixDuration)
        .EUt(superalloyMixEut);

    const superalloyBouleDuration = 800
    const superalloyBouleTemp = 9000
    const superalloyBouleEut = ZPM

    allthemods.recipes.gtceu.crystal_growth_chamber('gregification:crystal_growth/superalloy_boule')
        .inputFluids('#forge:rhenium_superalloy 2304', '#forge:argon 4000')
        .stage(90, null, true, null)
        .stage(75, 'gtceu:superalloy_boule', false, '16x gtceu:rhenium_superalloy_dust')
        .addData('ebf_temp', superalloyBouleTemp)
        .duration(superalloyBouleDuration)
        .EUt(superalloyBouleEut);

    const superalloyBladeDuration = 600
    const superalloyBladeEut = ZPM

    allthemods.recipes.gtceu.cutter('gregification:cutter/single_crystal_blade')
        .itemInputs('gtceu:superalloy_boule')
        .inputFluids('#forge:lubricant 1000')
        .itemOutputs('8x gtceu:single_crystal_blade')
        .duration(superalloyBladeDuration)
        .EUt(superalloyBladeEut);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
