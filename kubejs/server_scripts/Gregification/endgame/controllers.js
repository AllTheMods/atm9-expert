// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const starHarpoonDuration = 6000
    const starHarpoonEut = UEV

    allthemods.recipes.gtceu.assembly_line('gregification:craft_star_harpoon')
        .itemInputs(
            'gtceu:uev_machine_hull',
            '16x #gtceu:circuits/uev',
            '16x gtceu:uev_field_generator',
            '16x gtceu:uhv_robot_arm',
            '16x gtceu:uhv_electric_piston',
            '16x gtceu:stellar_harpoon',
            '64x gtceu:deep_space_casing',
            '64x gtceu:stellar_shell_casing',
            '32x #forge:dense_plates/neutronium',
            '64x gtceu:superconducting_coil',
            '4x allthetweaks:atm_star',
            '4x draconicevolution:chaotic_core',
            '64x gtceu:nanites'
        )
        .inputFluids('#forge:soldering_alloy 9216', '#forge:naquadria 9216', '#forge:super_coolant 64000', '#forge:neutron_superfluid 8000')
        .itemOutputs('gtceu:star_harpoon')
        .stationResearch(b => b.researchStack('gtceu:large_hadron_collider').EUt(starHarpoonEut / 4).CWUt(160))
        .duration(starHarpoonDuration)
        .EUt(starHarpoonEut);

    const gravityPressDuration = 3000
    const gravityPressEut = UEV

    allthemods.recipes.gtceu.assembly_line('gregification:craft_gravity_press')
        .itemInputs(
            'gtceu:uev_machine_hull',
            '4x #gtceu:circuits/uev',
            'gtceu:black_hole_compressor',
            '8x gtceu:uev_electric_piston',
            '4x gtceu:uev_field_generator',
            '16x #forge:dense_plates/neutronium',
            '4x gtceu:core_singularity',
            'projecte:gem_of_eternal_density',
            '32x gtceu:deep_space_casing'
        )
        .inputFluids('#forge:soldering_alloy 4608', '#forge:stellar_core_plasma 4000')
        .itemOutputs('gtceu:gravity_press')
        .duration(gravityPressDuration)
        .EUt(gravityPressEut);

    const kleinBottleDuration = 6000
    const kleinBottleEut = UEV

    allthemods.recipes.gtceu.assembly_line('gregification:craft_klein_bottle')
        .itemInputs(
            'gtceu:uev_machine_hull',
            '16x #gtceu:circuits/uev',
            '4x gtceu:nether_star_singularity',
            Item.of('projecte:klein_star_omega', '{StoredEMC:51200000L}').weakNBT(),
            '64x gtceu:klein_glass',
            '16x #forge:ingots/cosmic_neutronium',
            '16x gtceu:uev_field_generator',
            '8x gtceu:uev_electric_pump',
            '8x gtceu:uev_sensor',
            '16x #forge:dense_plates/red_matter',
            '16x #forge:dense_plates/etrium',
            '16x gtceu:tachyon',
            '4x occultism:mining_dim_core',
            '64x gtceu:nanites'
        )
        .inputFluids('#forge:soldering_alloy 9216', '#forge:naquadria 9216', '#forge:stellar_core_plasma 8000', '#forge:neutron_superfluid 8000')
        .itemOutputs('gtceu:klein_bottle')
        .duration(kleinBottleDuration)
        .EUt(kleinBottleEut);

    const philosophersCrucibleDuration = 3000
    const philosophersCrucibleEut = UEV

    allthemods.recipes.gtceu.assembly_line('gregification:craft_philosophers_crucible')
        .itemInputs(
            'gtceu:uev_machine_hull',
            '4x #gtceu:circuits/uev',
            'projecte:philosophers_stone',
            '4x projecte:dm_furnace',
            '4x projecte:rm_furnace',
            '2x projecte:relay_mk3',
            '4x gtceu:uev_emitter',
            '8x #forge:ingots/cosmic_neutronium',
            '4x bloodmagic:mastercore',
            '32x gtceu:deep_space_casing'
        )
        .inputFluids('#forge:soldering_alloy 4608', '#forge:red_matter 4608')
        .itemOutputs('gtceu:philosophers_crucible')
        .duration(philosophersCrucibleDuration)
        .EUt(philosophersCrucibleEut);

    const dropTowerDuration = 6000
    const dropTowerEut = UEV

    allthemods.recipes.gtceu.assembly_line('gregification:craft_drop_tower')
        .itemInputs(
            'gtceu:uev_machine_hull',
            '16x #gtceu:circuits/uev',
            '4x gtceu:bottled_nothing',
            'gtceu:cryogenic_unit',
            '8x gtceu:uev_field_generator',
            '16x gtceu:uev_electric_pump',
            '32x #forge:ingots/cosmic_neutronium',
            '64x gtceu:deep_space_casing',
            '64x gtceu:frostproof_machine_casing',
            '32x gtceu:superconducting_coil',
            '32x #forge:rods/long/neutronium',
            '64x gtceu:nanites'
        )
        .inputFluids('#forge:soldering_alloy 9216', '#forge:super_coolant 64000', '#forge:neutron_superfluid 8000')
        .itemOutputs('gtceu:drop_tower')
        .duration(dropTowerDuration)
        .EUt(dropTowerEut);

    const lightSqueezerDuration = 6000
    const lightSqueezerEut = UEV

    allthemods.recipes.gtceu.assembly_line('gregification:craft_light_squeezer')
        .itemInputs(
            'gtceu:uev_machine_hull',
            '16x #gtceu:circuits/uev',
            'gtceu:laser_purification',
            '64x gtceu:vacuum_casing',
            '32x #forge:dense_plates/corrosive_etrium_alloy',
            '32x gtceu:uev_electric_piston',
            '32x gtceu:uev_emitter',
            '16x gtceu:uev_sensor',
            '16x #forge:lenses/nether_star',
            '16x #forge:lenses/neodymium_doped_yttrium_aluminium_garnet',
            '64x gtceu:photon',
            '64x gtceu:superconducting_coil',
            '64x gtceu:nanites'
        )
        .inputFluids('#forge:soldering_alloy 9216', '#forge:prima_materia 16000', '#forge:neutron_superfluid 8000')
        .itemOutputs('gtceu:light_squeezer')
        .duration(lightSqueezerDuration)
        .EUt(lightSqueezerEut);

    const negativeEnergyGeneratorDuration = 6000
    const negativeEnergyGeneratorEut = UEV

    allthemods.recipes.gtceu.assembly_line('gregification:craft_negative_energy_generator')
        .itemInputs(
            'gtceu:uev_machine_hull',
            '16x #gtceu:circuits/uev',
            'gtceu:annihilation_reactor',
            '64x gtceu:vacuum_casing',
            '16x gtceu:bottled_nothing',
            '32x #forge:dense_plates/corrosive_etrium_alloy',
            '32x gtceu:uev_field_generator',
            '16x gtceu:uev_emitter',
            '16x #gtceu:wires/hex/etrium',
            '64x gtceu:superconducting_coil',
            '16x ae2:quantum_entangled_singularity',
            '4x gtceu:antiproton',
            '64x gtceu:nanites'
        )
        .inputFluids('#forge:soldering_alloy 9216', '#forge:squeezed_light 4000', '#forge:super_coolant 64000')
        .itemOutputs('gtceu:negative_energy_generator')
        .duration(negativeEnergyGeneratorDuration)
        .EUt(negativeEnergyGeneratorEut);

    const riftCutterDuration = 3000
    const riftCutterEut = UIV

    allthemods.recipes.gtceu.assembly_line('gregification:craft_rift_cutter')
        .itemInputs(
            'gtceu:uiv_machine_hull',
            '4x #gtceu:circuits/uiv',
            '32x gtceu:vacuum_casing',
            '4x gtceu:uiv_field_generator',
            '4x gtceu:uiv_emitter',
            '32x #forge:plates/nullsteel',
            '4x draconicevolution:chaotic_core',
            '8x ae2:quantum_entangled_singularity',
            '8x occultism:stable_wormhole'
        )
        .inputFluids('#forge:soldering_alloy 4608', '#forge:negative_energy 8000')
        .itemOutputs('gtceu:rift_cutter')
        .duration(riftCutterDuration)
        .EUt(riftCutterEut);

    const primordialFurnaceDuration = 3000
    const primordialFurnaceEut = UIV

    allthemods.recipes.gtceu.assembly_line('gregification:craft_primordial_furnace')
        .itemInputs(
            'gtceu:uiv_machine_hull',
            '4x #gtceu:circuits/uiv',
            '32x gtceu:vacuum_casing',
            '32x #forge:plates/nullsteel',
            '4x gtceu:uiv_field_generator',
            '4x gtceu:uiv_electric_pump',
            '8x gtceu:etrium_coil_block',
            'gtceu:mega_fusion_reactor'
        )
        .inputFluids('#forge:soldering_alloy 4608', '#forge:stellar_core_plasma 8000')
        .itemOutputs('gtceu:primordial_furnace')
        .duration(primordialFurnaceDuration)
        .EUt(primordialFurnaceEut);

    const naniteFoundryDuration = 6000
    const naniteFoundryEut = UIV

    allthemods.recipes.gtceu.assembly_line('gregification:craft_nanite_foundry')
        .itemInputs(
            'gtceu:uiv_machine_hull',
            '16x #gtceu:circuits/uiv',
            '64x gtceu:event_horizon_casing',
            '64x gtceu:vacuum_casing',
            '32x gtceu:superconducting_coil_mk2',
            '32x gtceu:fusion_glass_mk2',
            '32x #forge:dense_plates/destructive_scandozirconium',
            '16x gtceu:uiv_robot_arm',
            '16x gtceu:uiv_field_generator',
            '16x #forge:exquisite_gems/destructive',
            '16x gtceu:monopole_crystal',
            '64x gtceu:nanites'
        )
        .inputFluids('#forge:soldering_alloy 9216', '#forge:tenebrium 9216', '#forge:dark_superfluid 8000')
        .itemOutputs('gtceu:nanite_foundry')
        .duration(naniteFoundryDuration)
        .EUt(naniteFoundryEut);

    const eonKilnDuration = 6000
    const eonKilnEut = UIV

    allthemods.recipes.gtceu.assembly_line('gregification:craft_eon_kiln')
        .itemInputs(
            'gtceu:uiv_machine_hull',
            '16x #gtceu:circuits/uiv',
            '64x gtceu:vacuum_casing',
            '64x #forge:plates/nullsteel',
            '16x gtceu:uiv_field_generator',
            '12x gtceu:uiv_sensor',
            '64x justdirethings:time_crystal',
            '32x gtceu:etrium_coil_block',
            '64x gtceu:heat_vent',
            '12x allthetweaks:atm_star',
            '64x gtceu:nanites'
        )
        .inputFluids('#forge:soldering_alloy 9216', '#forge:negative_energy 16000', '#forge:stellar_mantle_plasma 16000')
        .itemOutputs('gtceu:eon_kiln')
        .duration(eonKilnDuration)
        .EUt(eonKilnEut);

    const stellarCrucibleDuration = 6000
    const stellarCrucibleEut = UIV

    allthemods.recipes.gtceu.assembly_line('gregification:craft_stellar_crucible')
        .itemInputs(
            'gtceu:uiv_machine_hull',
            '16x #gtceu:circuits/uiv',
            '64x gtceu:event_horizon_casing',
            'gtceu:star_forge',
            '32x #forge:dense_plates/destructive_scandozirconium',
            '32x gtceu:uiv_field_generator',
            '16x gtceu:uiv_emitter',
            '64x #forge:plates/ergolith',
            '64x gtceu:fusion_coil',
            '32x gtceu:etrium_coil_block',
            '16x allthetweaks:atm_star',
            '64x gtceu:nanites'
        )
        .inputFluids('#forge:soldering_alloy 9216', '#forge:raw_star_plasma 64000', '#forge:liquid_light 1000')
        .itemOutputs('gtceu:stellar_crucible')
        .duration(stellarCrucibleDuration)
        .EUt(stellarCrucibleEut);

    const hawkingReactorDuration = 6000
    const hawkingReactorEut = UIV

    allthemods.recipes.gtceu.assembly_line('gregification:craft_hawking_reactor')
        .itemInputs(
            'gtceu:uiv_machine_hull',
            '16x #gtceu:circuits/uiv',
            '64x gtceu:event_horizon_casing',
            'gtceu:negative_energy_generator',
            '32x #forge:dense_plates/destructive_scandozirconium',
            '32x gtceu:uiv_field_generator',
            '32x gtceu:uiv_sensor',
            '64x #forge:plates/ergolith',
            '32x #gtceu:wires/hex/tenebrium',
            '64x gtceu:void_anchor_casing',
            '64x gtceu:superconducting_coil',
            '16x gtceu:antiproton',
            '64x gtceu:nanites'
        )
        .inputFluids('#forge:soldering_alloy 9216', '#forge:molten_spacetime 9216', '#forge:negative_energy 32000')
        .itemOutputs('gtceu:hawking_reactor')
        .duration(hawkingReactorDuration)
        .EUt(hawkingReactorEut);

    const nucleusForgeDuration = 6000
    const nucleusForgeEut = UIV

    allthemods.recipes.gtceu.assembly_line('gregification:craft_nucleus_forge')
        .itemInputs(
            'gtceu:uiv_machine_hull',
            '16x #gtceu:circuits/uiv',
            '64x gtceu:event_horizon_casing',
            'gtceu:large_hadron_collider',
            '32x #forge:dense_plates/destructive_scandozirconium',
            '32x gtceu:uiv_electric_piston',
            '16x gtceu:uiv_field_generator',
            '64x #forge:plates/ergolith',
            '64x #forge:ingots/cosmic_neutronium',
            '64x gtceu:gluon',
            '64x gtceu:superconducting_coil',
            '64x gtceu:nanites'
        )
        .inputFluids('#forge:soldering_alloy 9216', '#forge:primordial_plasma 16000', '#forge:tenebrium 9216')
        .itemOutputs('gtceu:nucleus_forge')
        .duration(nucleusForgeDuration)
        .EUt(nucleusForgeEut);

    const orbitalWeaverDuration = 6000
    const orbitalWeaverEut = UXV

    allthemods.recipes.gtceu.assembly_line('gregification:craft_orbital_weaver')
        .itemInputs(
            'gtceu:uxv_machine_hull',
            '16x #gtceu:circuits/uxv',
            '64x gtceu:exotic_matter_casing',
            '32x #forge:dense_plates/vengeful_gadomeitnerium_alloy',
            '16x gtceu:uxv_field_generator',
            '32x gtceu:uxv_emitter',
            '16x gtceu:uxv_robot_arm',
            '64x #forge:plates/everglass',
            '64x gtceu:tachyon',
            '64x gtceu:photon',
            '64x gtceu:superconducting_coil',
            '64x gtceu:nanites'
        )
        .inputFluids('#forge:soldering_alloy 9216', '#forge:liquid_light 4000', '#forge:squeezed_light 16000')
        .itemOutputs('gtceu:orbital_weaver')
        .duration(orbitalWeaverDuration)
        .EUt(orbitalWeaverEut);

    const universeNurseryDuration = 3000
    const universeNurseryEut = UXV

    allthemods.recipes.gtceu.assembly_line('gregification:craft_universe_nursery')
        .itemInputs(
            'gtceu:uxv_machine_hull',
            '4x #gtceu:circuits/uxv',
            '32x gtceu:event_horizon_casing',
            '32x #forge:plates/ergolith',
            '4x gtceu:uxv_field_generator',
            '64x gtceu:klein_glass',
            'gtceu:stable_singularity',
            'allthetweaks:dimensional_seed'
        )
        .inputFluids('#forge:soldering_alloy 4608', '#forge:molten_spacetime 9216')
        .itemOutputs('gtceu:universe_nursery')
        .duration(universeNurseryDuration)
        .EUt(universeNurseryEut);

    const resonanceTwinsDuration = 6000
    const resonanceTwinsEut = UXV

    allthemods.recipes.gtceu.assembly_line('gregification:craft_resonance_twins')
        .itemInputs(
            'gtceu:uxv_machine_hull',
            '16x #gtceu:circuits/uxv',
            '64x gtceu:event_horizon_casing',
            '64x #forge:plates/ergolith',
            '32x #forge:dense_plates/vengeful_gadomeitnerium_alloy',
            '32x gtceu:uxv_field_generator',
            '16x gtceu:uxv_electric_piston',
            '2x gtceu:stable_singularity',
            '64x ae2:quantum_entangled_singularity',
            '16x gtceu:neutron_star_fragment',
            '64x gtceu:superconducting_coil',
            '64x gtceu:nanites'
        )
        .inputFluids('#forge:soldering_alloy 9216', '#forge:molten_spacetime 18432', '#forge:negative_energy 64000')
        .itemOutputs('gtceu:resonance_twins')
        .duration(resonanceTwinsDuration)
        .EUt(resonanceTwinsEut);

    const wormholeEngineDuration = 6000
    const wormholeEngineEut = UXV

    allthemods.recipes.gtceu.assembly_line('gregification:craft_wormhole_engine')
        .itemInputs(
            'gtceu:uxv_machine_hull',
            '16x #gtceu:circuits/uxv',
            '64x gtceu:exotic_matter_casing',
            'gtceu:hawking_reactor',
            '32x #forge:dense_plates/vengeful_gadomeitnerium_alloy',
            '32x gtceu:uxv_field_generator',
            '16x gtceu:uxv_sensor',
            '64x #forge:plates/everglass',
            '16x #forge:dusts/unbinilium',
            '16x #forge:dusts/unbihexium',
            '64x ae2:quantum_entangled_singularity',
            '64x gtceu:superconducting_coil',
            '64x gtceu:nanites'
        )
        .inputFluids('#forge:soldering_alloy 9216', '#forge:molten_spacetime 36864', '#forge:negative_energy 64000')
        .itemOutputs('gtceu:wormhole_engine')
        .duration(wormholeEngineDuration)
        .EUt(wormholeEngineEut);

    const materializerDuration = 12000
    const materializerEut = OpV

    allthemods.recipes.gtceu.assembly_line('gregification:craft_materializer')
        .itemInputs(
            'gtceu:opv_machine_hull',
            '16x #gtceu:circuits/opv',
            '64x gtceu:vacuum_casing',
            '64x gtceu:event_horizon_casing',
            '64x gtceu:exotic_matter_casing',
            'gtceu:black_hole',
            'gtceu:white_hole',
            'gtceu:wormhole_engine',
            'gtceu:orbital_weaver',
            '9x allthetweaks:greg_star_block',
            '42x gtceu:forty_two',
            '9x gtceu:true_infinity',
            '9x gtceu:true_nan',
            '9x gtceu:stabilized_tesseract',
            '9x #forge:dusts/unhexquadium',
            '64x gtceu:nanites'
        )
        .inputFluids('#forge:soldering_alloy 9216', '#forge:molten_spacetime 36864', '#forge:primordial_plasma 64000', '#forge:liquid_light 4000')
        .itemOutputs('gtceu:materializer')
        .duration(materializerDuration)
        .EUt(materializerEut);
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.