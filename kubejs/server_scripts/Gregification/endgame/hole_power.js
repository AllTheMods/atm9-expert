// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const GTX = Java.loadClass('com.gtextras.api.GTX');

    const holeFeedDuration = 1200
    const holePowerDuration = 1200
    const holeVoltage = GTValues.V[GTValues.OpV]

    allthemods.recipes.gtceu.black_hole('gregification:black_hole/red_matter_fuel')
        .itemInputs('8x projecte:red_matter')
        .output(GTX.BRIDGE, 'einstein_rosen item projecte:red_matter 8')
        .circuit(5)
        .duration(holeFeedDuration);

    allthemods.recipes.gtceu.white_hole('gregification:white_hole/red_matter_power')
        .input(GTX.BRIDGE, 'einstein_rosen item projecte:red_matter 8')
        .circuit(5)
        .duration(holePowerDuration)
        .EUt(-holeVoltage, 1);

    allthemods.recipes.gtceu.black_hole('gregification:black_hole/dead_universe_fuel')
        .itemInputs('2x #forge:dusts/dead_universe')
        .output(GTX.BRIDGE, 'einstein_rosen item gtceu:dead_universe_dust 2')
        .circuit(6)
        .duration(holeFeedDuration);

    allthemods.recipes.gtceu.white_hole('gregification:white_hole/dead_universe_power')
        .input(GTX.BRIDGE, 'einstein_rosen item gtceu:dead_universe_dust 2')
        .circuit(6)
        .duration(holePowerDuration)
        .EUt(-holeVoltage, 4);

    allthemods.recipes.gtceu.black_hole('gregification:black_hole/cosmic_seed_fuel')
        .itemInputs('gtceu:cosmic_seed')
        .output(GTX.BRIDGE, 'einstein_rosen item gtceu:cosmic_seed 1')
        .circuit(7)
        .duration(holeFeedDuration);

    allthemods.recipes.gtceu.white_hole('gregification:white_hole/cosmic_seed_power')
        .input(GTX.BRIDGE, 'einstein_rosen item gtceu:cosmic_seed 1')
        .chancedInput('#forge:plates/everglass', 100, 0)
        .itemOutputs('gtceu:dead_universe_dust')
        .circuit(7)
        .duration(holePowerDuration)
        .EUt(-holeVoltage, 16);

    allthemods.recipes.gtceu.black_hole('gregification:black_hole/crude_infinity_fuel')
        .inputFluids('#forge:crude_infinity 1000')
        .output(GTX.BRIDGE, 'einstein_rosen fluid gtceu:crude_infinity 1000')
        .circuit(9)
        .duration(holeFeedDuration);

    allthemods.recipes.gtceu.white_hole('gregification:white_hole/crude_infinity_power')
        .input(GTX.BRIDGE, 'einstein_rosen fluid gtceu:crude_infinity 1000')
        .outputFluids('gtceu:infinite_residue 250')
        .circuit(9)
        .duration(holePowerDuration)
        .EUt(-holeVoltage, 1);

    allthemods.recipes.gtceu.black_hole('gregification:black_hole/finite_infinity_fuel')
        .itemInputs('gtceu:finite_infinity')
        .output(GTX.BRIDGE, 'einstein_rosen item gtceu:finite_infinity 1')
        .circuit(8)
        .duration(holeFeedDuration);

    allthemods.recipes.gtceu.white_hole('gregification:white_hole/finite_infinity_power')
        .input(GTX.BRIDGE, 'einstein_rosen item gtceu:finite_infinity 1')
        .chancedOutput('gtceu:infinity_shard', 2500, 0)
        .circuit(8)
        .duration(holePowerDuration)
        .EUt(-holeVoltage, 4);
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.