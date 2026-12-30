// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const bloodFuelDuration = 108
    const bloodFuelEU = 128

    allthemods.recipes.gtceu.hemodynamic_generator('gregification:hemodynamic_generator/blood')
        .inputFluids('#forge:blood 10', '#forge:oxygen 10', '#forge:lubricant 1', '#forge:ethylene_glycol 2')
        .chancedFluidOutput('gtceu:protein_growth_medium 1', 1000, 0)
        .duration(bloodFuelDuration)
        .EUt(-bloodFuelEU);
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.