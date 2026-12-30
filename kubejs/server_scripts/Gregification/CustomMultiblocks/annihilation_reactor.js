// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const bedrockiumFuelDuration = 400
    const bedrockiumFuelAmps = 1

    allthemods.recipes.gtceu.annihilation_reactor('gregification:annihilation_reactor/bedrockium')
        .inputFluids('#forge:antimatter_plasma 1', '#forge:bedrockium 10')
        .chancedOutput('gtceu:photon', 200, 0)
        .chancedOutput('gtceu:muon', 200, 0)
        .circuit(1)
        .duration(bedrockiumFuelDuration)
        .EUt(-GTValues.V[GTValues.UHV], bedrockiumFuelAmps);

    const neutronSuperfluidFuelDuration = 200
    const neutronSuperfluidFuelAmps = 4

    allthemods.recipes.gtceu.annihilation_reactor('gregification:annihilation_reactor/neutron_superfluid')
        .inputFluids('#forge:antimatter_plasma 1', '#forge:neutron_superfluid 10')
        .chancedOutput('gtceu:photon', 500, 0)
        .chancedOutput('gtceu:muon', 500, 0)
        .circuit(2)
        .duration(neutronSuperfluidFuelDuration)
        .EUt(-GTValues.V[GTValues.UHV], neutronSuperfluidFuelAmps);

    const darkSuperfluidFuelDuration = 160
    const darkSuperfluidFuelAmps = 16

    allthemods.recipes.gtceu.annihilation_reactor('gregification:annihilation_reactor/dark_superfluid')
        .inputFluids('#forge:antimatter_plasma 1', '#forge:dark_superfluid 10')
        .chancedOutput('gtceu:photon', 1000, 0)
        .chancedOutput('gtceu:muon', 1000, 0)
        .circuit(3)
        .duration(darkSuperfluidFuelDuration)
        .EUt(-GTValues.V[GTValues.UHV], darkSuperfluidFuelAmps);
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.