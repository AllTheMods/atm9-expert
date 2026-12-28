// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const uhvVoltage = GTValues.V[GTValues.UHV];

    const hydrogenDuration = 100;
    const hydrogenAmps = 4;

    const neutroniumDuration = 60;
    const neutroniumAmps = 8;

    const darkMatterDuration = 60;
    const darkMatterAmps = 16;

    allthemods.recipes.gtceu.annihilation_reactor('gregification:annihilation_reactor/hydrogen')
        .inputFluids('#forge:antimatter_plasma 1', '#forge:hydrogen 10')
        .duration(hydrogenDuration)
        .EUt(-uhvVoltage, hydrogenAmps);

    allthemods.recipes.gtceu.annihilation_reactor('gregification:annihilation_reactor/neutronium')
        .inputFluids('#forge:antimatter_plasma 1', '#forge:neutronium 1')
        .duration(neutroniumDuration)
        .EUt(-uhvVoltage, neutroniumAmps);

    allthemods.recipes.gtceu.annihilation_reactor('gregification:annihilation_reactor/concentrated_dark_matter')
        .inputFluids('#forge:antimatter_plasma 1', '#forge:concentrated_dark_matter 1')
        .duration(darkMatterDuration)
        .EUt(-uhvVoltage, darkMatterAmps);
});
