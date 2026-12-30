// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const rawNanotubeDuration = 1200
    const rawNanotubeTemp = 10800
    const rawNanotubeEut = UHV

    allthemods.recipes.gtceu.electric_blast_furnace('gregification:electric_blast_furnace/raw_carbon_nanotube')
        .itemInputs('4x #forge:dusts/iron')
        .inputFluids('#forge:methane 48000')
        .itemOutputs('4x gtceu:raw_carbon_nanotube_dust')
        .outputFluids('gtceu:hydrogen 192000')
        .blastFurnaceTemp(rawNanotubeTemp)
        .duration(rawNanotubeDuration)
        .EUt(rawNanotubeEut);

    const nanotubeWashDuration = 600
    const nanotubeWashEut = UHV

    allthemods.recipes.gtceu.chemical_reactor('gregification:chemical_reactor/carbon_nanotube')
        .itemInputs('4x #forge:dusts/raw_carbon_nanotube')
        .inputFluids('#forge:hydrochloric_acid 8000')
        .itemOutputs('48x gtceu:carbon_nanotube_dust')
        .outputFluids('gtceu:iron_ii_chloride 4000', 'gtceu:hydrogen 8000')
        .duration(nanotubeWashDuration)
        .EUt(nanotubeWashEut);

    const ironRecoveryDuration = 200
    const ironRecoveryEut = UV

    allthemods.recipes.gtceu.chemical_reactor('gregification:chemical_reactor/iron_from_iron_ii_chloride')
        .inputFluids('#forge:iron_ii_chloride 1000', '#forge:hydrogen 2000')
        .itemOutputs('gtceu:iron_dust')
        .outputFluids('gtceu:hydrochloric_acid 2000')
        .duration(ironRecoveryDuration)
        .EUt(ironRecoveryEut);

    const nanotubeSortingDuration = 600
    const nanotubeSortingEut = UHV

    allthemods.recipes.gtceu.centrifuge('gregification:centrifuge/carbon_nanotube_sorting')
        .itemInputs('48x #forge:dusts/carbon_nanotube')
        .itemOutputs('16x gtceu:semiconducting_carbon_nanotube_dust', '16x gtceu:metallic_carbon_nanotube_dust', '16x gtceu:broken_carbon_nanotube_dust')
        .duration(nanotubeSortingDuration)
        .EUt(nanotubeSortingEut);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
