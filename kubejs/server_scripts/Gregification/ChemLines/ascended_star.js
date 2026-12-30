// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const starMetal = 147456
    const starDuration = 1200
    const starTemp = 10800
    const starEut = UV

    const singularityDuration = 1200
    const singularityEut = OpV

    allthemods.recipes.gtceu.crystal_growth_chamber('gregification:crystal_growth/ascended_star')
        .itemInputs('allthetweaks:atm_star', 'kubejs:micro_universe_catalyst')
        .inputFluids(
            '#forge:molten_piglich_heart ' + starMetal,
            '#forge:allthemodium ' + starMetal,
            '#forge:vibranium ' + starMetal,
            '#forge:unobtainium ' + starMetal
        )
        .stage(95, null, true, null)
        .stage(90, null, true, null)
        .stage(85, null, true, null)
        .stage(80, null, true, null)
        .stage(75, 'gtceu:ascended_star', true, null)
        .addData('ebf_temp', starTemp)
        .duration(starDuration)
        .EUt(starEut);

    allthemods.recipes.gtceu.black_hole_compressor('gregification:black_hole_compressor/ascended_star_singularity')
        .itemInputs('#forge:singularities/core', '1024x gtceu:ascended_star')
        .itemOutputs('gtceu:ascended_star_singularity')
        .duration(singularityDuration)
        .EUt(singularityEut);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
