// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const collisionDuration = 200
    const collisionEut = UEV
    const rareEut = UIV

    const colliderDuration = 6000
    const colliderEut = UEV
    const colliderCwut = 160

    allthemods.recipes.gtceu.large_hadron_collider('gregification:large_hadron_collider/proton_source')
        .inputFluids('#forge:hydrogen 16000', '#forge:liquid_helium 100')
        .itemOutputs('16x gtceu:proton', '16x gtceu:electron')
        .circuit(1)
        .duration(collisionDuration)
        .EUt(collisionEut);

    allthemods.recipes.gtceu.large_hadron_collider('gregification:large_hadron_collider/proton_collision')
        .itemInputs('2x gtceu:proton')
        .inputFluids('#forge:liquid_helium 100')
        .itemOutputs('4x gtceu:up_quark', '2x gtceu:down_quark', '4x gtceu:gluon')
        .chancedOutput('gtceu:photon', 5000, 0)
        .circuit(2)
        .duration(collisionDuration)
        .EUt(collisionEut);

    allthemods.recipes.gtceu.large_hadron_collider('gregification:large_hadron_collider/lepton_pairs')
        .itemInputs('2x gtceu:proton')
        .inputFluids('#forge:liquid_helium 100')
        .itemOutputs('gtceu:electron', 'gtceu:positron')
        .chancedOutput('2x gtceu:muon', 2500, 0)
        .chancedOutput('2x gtceu:tau', 1000, 0)
        .circuit(3)
        .duration(collisionDuration)
        .EUt(collisionEut);

    allthemods.recipes.gtceu.large_hadron_collider('gregification:large_hadron_collider/heavy_quarks')
        .itemInputs('2x gtceu:proton')
        .inputFluids('#forge:liquid_helium 100')
        .chancedOutput('gtceu:strange_quark', 5000, 0)
        .chancedOutput('gtceu:charm_quark', 4000, 0)
        .chancedOutput('gtceu:bottom_quark', 2500, 0)
        .chancedOutput('gtceu:top_quark', 1000, 0)
        .circuit(4)
        .duration(collisionDuration)
        .EUt(collisionEut);

    allthemods.recipes.gtceu.large_hadron_collider('gregification:large_hadron_collider/antiproton')
        .itemInputs('8x gtceu:proton')
        .chancedInput('#forge:rods/iridium', 500, 0)
        .inputFluids('#forge:liquid_helium 100')
        .chancedOutput('gtceu:antiproton', 2500, 0)
        .circuit(5)
        .duration(collisionDuration)
        .EUt(collisionEut);

    allthemods.recipes.gtceu.large_hadron_collider('gregification:large_hadron_collider/lead_collision')
        .itemInputs('#forge:dusts/lead')
        .inputFluids('#forge:liquid_helium 100')
        .itemOutputs('64x gtceu:neutron', '62x gtceu:neutron', '64x gtceu:proton', '18x gtceu:proton', '8x gtceu:gluon')
        .circuit(6)
        .duration(collisionDuration)
        .EUt(rareEut);

    allthemods.recipes.gtceu.large_hadron_collider('gregification:large_hadron_collider/w_and_z_bosons')
        .itemInputs('4x gtceu:proton')
        .inputFluids('#forge:liquid_helium 100')
        .chancedOutput('gtceu:w_boson', 2000, 0)
        .chancedOutput('gtceu:z_boson', 1000, 0)
        .circuit(7)
        .duration(collisionDuration)
        .EUt(rareEut);

    allthemods.recipes.gtceu.large_hadron_collider('gregification:large_hadron_collider/higgs_boson')
        .itemInputs('8x gtceu:proton')
        .inputFluids('#forge:liquid_helium 100')
        .itemOutputs('2x gtceu:photon')
        .chancedOutput('gtceu:higgs_boson', 100, 0)
        .circuit(8)
        .duration(collisionDuration)
        .EUt(rareEut);

    allthemods.recipes.gtceu.large_hadron_collider('gregification:large_hadron_collider/graviton')
        .itemInputs('16x gtceu:proton')
        .inputFluids('#forge:liquid_helium 100', '#forge:concentrated_dark_matter 10')
        .chancedOutput('gtceu:graviton', 50, 0)
        .circuit(9)
        .duration(collisionDuration)
        .EUt(rareEut);

    allthemods.recipes.gtceu.assembly_line('gregification:craft_large_hadron_collider')
        .itemInputs(
            'gtceu:uev_machine_hull',
            '4x gtceu:baryonic_separator',
            '4x gtceu:neutrino_collector',
            '16x #gtceu:circuits/uev',
            '16x gtceu:uev_field_generator',
            '16x gtceu:uev_sensor',
            '8x gtceu:uev_emitter',
            '8x gtceu:uev_electric_pump',
            '64x gtceu:superconducting_coil',
            '64x gtceu:fusion_coil',
            '32x gtceu:photomultiplier_casing',
            '32x gtceu:frostproof_machine_casing',
            '64x gtceu:nanites',
            '32x #forge:dense_plates/gadolinium',
            '32x #forge:dense_plates/neutronium',
            '16x #gtceu:wires/hex/etrium'
        )
        .inputFluids('#forge:soldering_alloy 9216', '#forge:naquadria 9216', '#forge:super_coolant 64000', '#forge:liquid_helium 64000')
        .itemOutputs('gtceu:large_hadron_collider')
        .stationResearch(b => b.researchStack('gtceu:baryonic_separator').EUt(colliderEut / 4).CWUt(colliderCwut))
        .duration(colliderDuration)
        .EUt(colliderEut);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
