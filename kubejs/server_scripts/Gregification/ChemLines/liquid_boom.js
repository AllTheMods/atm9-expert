// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const volatileDuration = 200;
    const primedDuration = 300;
    const boomDuration = 200;
    const boomLineEut = EV;

    allthemods.recipes.gtceu.mixer('gregification:liquid_boom/volatile_slurry')
        .itemInputs('2x #forge:dusts/blazing_pyrotheum', '2x #forge:dusts/zephyrean_aerotheum')
        .inputFluids('#forge:rocket_fuel 1000')
        .outputFluids('gtceu:volatile_slurry 1000')
        .duration(volatileDuration)
        .EUt(boomLineEut);

    allthemods.recipes.gtceu.chemical_reactor('gregification:liquid_boom/primed_slurry')
        .itemInputs('2x #forge:dusts/tectonic_petrotheum', 'gtceu:industrial_tnt')
        .inputFluids('#forge:volatile_slurry 1000')
        .outputFluids('gtceu:primed_slurry 2000')
        .duration(primedDuration)
        .EUt(boomLineEut);

    allthemods.recipes.gtceu.vacuum_freezer('gregification:liquid_boom/liquid_boom')
        .itemInputs('#forge:dusts/gelid_cryotheum')
        .inputFluids('#forge:primed_slurry 1000')
        .outputFluids('gtceu:liquid_boom 1000')
        .duration(boomDuration)
        .EUt(boomLineEut);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.