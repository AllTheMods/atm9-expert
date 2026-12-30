// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const etriliniumDustDuration = 300
    const etriliniumDustEut = UHV

    const etriliniumRodDuration = 150
    const etriliniumRodEut = UHV

    const titanateDuration = 600
    const titanateEut = UHV

    const bouleDuration = 400
    const bouleTemp = 12800
    const bouleEut = UEV

    const monopoleDuration = 1200
    const monopoleEut = UIV

    allthemods.recipes.gtceu.mixer('gregification:mixing/etrilinium')
        .itemInputs('2x #forge:dusts/etrium', '#forge:dusts/gadolinium')
        .itemOutputs('3x gtceu:etrilinium_dust')
        .duration(etriliniumDustDuration)
        .EUt(etriliniumDustEut);

    allthemods.recipes.gtceu.polarizer('gregification:polarize/etrilinium_rod')
        .itemInputs('#forge:rods/etrilinium')
        .itemOutputs('gtceu:magnetic_etrilinium_rod')
        .duration(etriliniumRodDuration)
        .EUt(etriliniumRodEut);

    allthemods.recipes.gtceu.chemical_reactor('gregification:chemical_reactor/dysprosium_titanate')
        .itemInputs('2x #forge:dusts/dysprosium', '2x #forge:dusts/titanium_dioxide')
        .inputFluids('#forge:oxygen 3000')
        .itemOutputs('gtceu:dysprosium_titanate_dust')
        .duration(titanateDuration)
        .EUt(titanateEut);

    allthemods.recipes.gtceu.crystal_growth_chamber('gregification:dysprosium_titanate_boule')
        .itemInputs('8x #forge:dusts/dysprosium_titanate')
        .inputFluids('#forge:argon 4000')
        .stage(90, null, true, null)
        .stage(80, null, true, null)
        .stage(70, 'gtceu:dysprosium_titanate_boule', true, null)
        .addData('ebf_temp', bouleTemp)
        .duration(bouleDuration)
        .EUt(bouleEut);

    allthemods.recipes.gtceu.magnetic_containment_chamber('gregification:magnetic_containment_chamber/monopole_crystal')
        .itemInputs('gtceu:dysprosium_titanate_boule', '#forge:rods/magnetic_etrilinium')
        .inputFluids('#forge:dark_superfluid 1000')
        .itemOutputs('16x gtceu:monopole_crystal', 'gtceu:etrilinium_rod')
        .duration(monopoleDuration)
        .EUt(monopoleEut);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
