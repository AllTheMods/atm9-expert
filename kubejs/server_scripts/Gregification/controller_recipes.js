// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.recipes.gtceu.assembler('gregification:craft_sanguine_feeder')
        .itemInputs(
            'gtceu:mv_machine_hull',
            '#gtceu:circuits/mv',
            '2x gtceu:mv_electric_pump',
            '2x #forge:plates/stainless_steel',
            '4x gtceu:blood_splash_casing',
            '2x bloodmagic:demonslate'
        )
        .inputFluids('#forge:blood 8000')
        .itemOutputs('gtceu:sanguine_feeder')
        .duration(300)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:craft_hemodynamic_generator')
        .itemInputs(
            'gtceu:ev_machine_hull',
            '4x #gtceu:circuits/ev',
            '2x gtceu:ev_electric_pump',
            '2x #forge:gears/titanium',
            '4x gtceu:sanguine_vessel_casing',
            '2x bloodmagic:demonslate',
            'reliquary:zombie_heart'
        )
        .inputFluids('#forge:blood 16000')
        .itemOutputs('gtceu:hemodynamic_generator')
        .duration(600)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:craft_mana_feeder')
        .itemInputs(
            'gtceu:mv_machine_hull',
            '#gtceu:circuits/mv',
            '2x gtceu:mv_electric_pump',
            '2x #forge:plates/stainless_steel',
            '4x gtceu:overgrown_conduit_casing',
            '2x botania:rune_mana'
        )
        .inputFluids('#forge:mana 8000')
        .itemOutputs('gtceu:mana_feeder')
        .duration(300)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:craft_will_feeder')
        .itemInputs(
            'gtceu:mv_machine_hull',
            '#gtceu:circuits/mv',
            '2x gtceu:mv_electric_pump',
            '2x #forge:plates/stainless_steel',
            '4x gtceu:will_orb_casing',
            '2x bloodmagic:demonslate'
        )
        .inputFluids('#forge:will 288')
        .itemOutputs('gtceu:will_feeder')
        .duration(300)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:craft_source_feeder')
        .itemInputs(
            'gtceu:mv_machine_hull',
            '#gtceu:circuits/mv',
            '2x gtceu:mv_electric_pump',
            '2x #forge:plates/stainless_steel',
            '4x gtceu:source_conduit_casing',
            '2x ars_nouveau:source_gem'
        )
        .inputFluids('#forge:source 8000')
        .itemOutputs('gtceu:source_feeder')
        .duration(300)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:craft_water_filtration_plant')
        .itemInputs(
            'gtceu:hv_machine_hull',
            '#gtceu:circuits/hv',
            '2x gtceu:hv_electric_pump',
            '2x gtceu:hv_electric_motor',
            '2x #forge:plates/stainless_steel',
            '4x gtceu:filter_casing',
            '2x gtceu:ptfe_pipe_casing'
        )
        .inputFluids('#forge:soldering_alloy 1000')
        .itemOutputs('gtceu:water_filtration_plant')
        .duration(300)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:craft_hydro_electromagnetic_separator')
        .itemInputs(
            'gtceu:hv_machine_hull',
            '#gtceu:circuits/hv',
            '2x gtceu:hv_electric_pump',
            '2x gtceu:hv_electric_motor',
            '2x #forge:plates/stainless_steel',
            '2x gtceu:tempered_glass',
            '2x #forge:rods/magnetic_steel',
            '2x #forge:storage_blocks/magnetic_steel'
        )
        .inputFluids('#forge:soldering_alloy 1000')
        .itemOutputs('gtceu:hydro_electromagnetic_separator')
        .duration(300)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:craft_fractional_gas_separator')
        .itemInputs(
            'gtceu:hv_machine_hull',
            '#gtceu:circuits/hv',
            '2x gtceu:hv_electric_pump',
            '2x gtceu:hv_electric_motor',
            '2x #forge:plates/stainless_steel',
            '4x #forge:rotors/stainless_steel',
            '4x gtceu:tempered_glass',
            '2x gtceu:frostproof_machine_casing'
        )
        .inputFluids('#forge:soldering_alloy 1000')
        .itemOutputs('gtceu:fractional_gas_separator')
        .duration(300)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:craft_botanical_factory')
        .itemInputs(
            'gtceu:hv_machine_hull',
            '#gtceu:circuits/hv',
            '2x gtceu:hv_electric_pump',
            '2x gtceu:hv_electric_motor',
            '2x #forge:plates/stainless_steel',
            '2x botania:bifrost_perm',
            '4x botania:rune_mana'
        )
        .inputFluids('#forge:mana 16000')
        .itemOutputs('gtceu:botanical_factory')
        .duration(300)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:craft_large_mana_burner')
        .itemInputs(
            'gtceu:hv_machine_hull',
            '#gtceu:circuits/hv',
            '2x gtceu:hv_electric_pump',
            '2x gtceu:hv_electric_motor',
            '2x #forge:plates/stainless_steel',
            '4x #gtceu:wires/quadruple/kanthal',
            '4x botania:rune_mana'
        )
        .inputFluids('#forge:mana 16000')
        .itemOutputs('gtceu:large_mana_burner')
        .duration(300)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:craft_large_mana_converter')
        .itemInputs(
            'gtceu:hv_machine_hull',
            '#gtceu:circuits/hv',
            '2x gtceu:hv_electric_pump',
            '2x gtceu:hv_electric_motor',
            '2x #forge:plates/stainless_steel',
            '4x #forge:gears/terrasteel',
            '2x botania:bifrost_perm'
        )
        .inputFluids('#forge:mana 16000')
        .itemOutputs('gtceu:large_mana_converter')
        .duration(300)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:craft_orechid_grove')
        .itemInputs(
            'gtceu:hv_machine_hull',
            '#gtceu:circuits/hv',
            '2x gtceu:hv_electric_pump',
            '2x gtceu:hv_electric_motor',
            '2x #forge:plates/stainless_steel',
            '4x botania:orechid',
            '4x botania:elf_glass'
        )
        .inputFluids('#forge:mana 16000')
        .itemOutputs('gtceu:orechid_grove')
        .duration(300)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:craft_ozonation_plant')
        .itemInputs(
            'gtceu:ev_machine_hull',
            '#gtceu:circuits/ev',
            '2x gtceu:ev_electric_pump',
            '2x gtceu:ev_electric_motor',
            '2x #forge:plates/titanium',
            '4x gtceu:titanium_normal_fluid_pipe',
            '2x gtceu:titanium_pipe_casing',
            '2x #forge:storage_blocks/tungsten'
        )
        .inputFluids('#forge:polytetrafluoroethylene 1000')
        .itemOutputs('gtceu:ozonation_plant')
        .duration(300)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:craft_flocculation_plant')
        .itemInputs(
            'gtceu:iv_machine_hull',
            '#gtceu:circuits/iv',
            '2x gtceu:iv_electric_pump',
            '2x gtceu:iv_electric_motor',
            '2x #forge:plates/tungsten_steel',
            '4x gtceu:tungsten_steel_normal_fluid_pipe',
            '2x gtceu:tungstensteel_gearbox',
            '4x gtceu:watertight_casing'
        )
        .inputFluids('#forge:polyaluminium_chloride 8000')
        .itemOutputs('gtceu:flocculation_plant')
        .duration(300)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:craft_drone_station')
        .itemInputs(
            'gtceu:iv_machine_hull',
            '#gtceu:circuits/iv',
            '2x gtceu:iv_conveyor_module',
            '2x gtceu:iv_electric_motor',
            '2x #forge:plates/tungsten_steel',
            'gtceu:tungsten_steel_crate',
            '4x #forge:gears/enderium'
        )
        .inputFluids('#forge:lubricant 4000')
        .itemOutputs('gtceu:drone_station')
        .duration(300)
        .EUt(IV);

    allthemods.recipes.gtceu.assembly_line('gregification:craft_industrial_apiary')
        .itemInputs(
            'gtceu:zpm_machine_hull',
            '4x #gtceu:circuits/zpm',
            '16x gtceu:nanites',
            '4x gtceu:zpm_robot_arm',
            '4x gtceu:zpm_electric_pump',
            '8x productivebees:upgrade_productivity_4',
            '8x #forge:frames/naquadah_alloy'
        )
        .inputFluids('#forge:soldering_alloy 2304', '#forge:honey 16000')
        .itemOutputs('gtceu:industrial_apiary')
        .duration(1200)
        .EUt(UV);

    allthemods.recipes.gtceu.assembly_line('gregification:craft_crystal_growth_chamber')
        .itemInputs(
            'gtceu:luv_machine_hull',
            '4x #gtceu:circuits/luv',
            '2x gtceu:luv_electric_piston',
            '2x gtceu:luv_electric_motor',
            '8x #forge:frames/rhodium_plated_palladium',
            '8x #forge:plates/iridium',
            '#forge:exquisite_gems/sapphire',
            '16x gtceu:laminated_glass'
        )
        .inputFluids('#forge:soldering_alloy 1152', '#forge:lubricant 1000')
        .itemOutputs('gtceu:crystal_growth_chamber')
        .duration(600)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembly_line('gregification:craft_microbial_filtration_array')
        .itemInputs(
            'gtceu:luv_machine_hull',
            '2x #gtceu:circuits/luv',
            '2x gtceu:luv_electric_pump',
            '2x gtceu:luv_electric_motor',
            '2x #forge:plates/rhodium_plated_palladium',
            '4x #forge:gears/rhodium_plated_palladium',
            '4x gtceu:cleanroom_glass',
            '4x gtceu:filter_casing',
            '2x gtceu:hexagonal_bio_composite',
            '2x gtceu:magical_bio_composite'
        )
        .inputFluids('#forge:enderium 2880', '#forge:ionized_oxygen 2000')
        .itemOutputs('gtceu:microbial_filtration_array')
        .duration(600)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembly_line('gregification:craft_laser_purification')
        .itemInputs(
            'gtceu:zpm_machine_hull',
            '2x #gtceu:circuits/zpm',
            '2x gtceu:zpm_electric_pump',
            '2x gtceu:zpm_electric_motor',
            '2x #forge:plates/naquadah_alloy',
            '4x gtceu:fusion_glass',
            '4x gtceu:superconducting_coil',
            '4x gtceu:laser_safe_engraving_casing'
        )
        .inputFluids('#forge:soldering_alloy 2000', '#forge:hafnium 2000')
        .itemOutputs('gtceu:laser_purification')
        .duration(600)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembly_line('gregification:craft_oil_processing_plant')
        .itemInputs(
            'gtceu:zpm_machine_hull',
            '2x #gtceu:circuits/zpm',
            '2x gtceu:zpm_electric_pump',
            '2x gtceu:zpm_electric_motor',
            '2x #forge:plates/naquadah_alloy',
            '16x #forge:foils/rubidium',
            '4x gtceu:laminated_glass'
        )
        .inputFluids('#forge:polybenzimidazole 2000', '#forge:selenium 2000')
        .itemOutputs('gtceu:oil_processing_plant')
        .duration(600)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembly_line('gregification:craft_cryogenic_unit')
        .itemInputs(
            'gtceu:uv_machine_hull',
            '2x #gtceu:circuits/uv',
            '2x gtceu:uv_electric_pump',
            '2x gtceu:uv_electric_motor',
            '2x #forge:plates/darmstadtium',
            '2x #forge:rotors/strontium',
            '4x ad_astra:ice_shard',
            '4x #forge:gears/gadolinium',
            '4x gtceu:heat_exchange_casing',
            '4x gtceu:gadolinium_casing'
        )
        .inputFluids('#forge:blue_ice 16000', '#forge:tellurium 2000')
        .itemOutputs('gtceu:cryogenic_unit')
        .duration(600)
        .EUt(UV);
        
    allthemods.recipes.gtceu.assembly_line('gregification:craft_baryonic_separator')
        .itemInputs(
            'gtceu:uv_machine_hull',
            '2x #gtceu:circuits/uv',
            '2x gtceu:uv_conveyor_module',
            '2x gtceu:uv_electric_motor',
            '2x #forge:plates/darmstadtium',
            '4x gtceu:superconducting_coil',
            '4x #forge:plates/rubidium',
            '2x gtceu:fusion_coil',
            '4x gtceu:gadolinium_casing'
        )
        .inputFluids('#forge:naquadria 2000', '#forge:rubidium 2000')
        .itemOutputs('gtceu:baryonic_separator')
        .duration(600)
        .EUt(UV);

    allthemods.recipes.gtceu.assembly_line('gregification:craft_baryonic_stabilizer')
        .itemInputs(
            'gtceu:uhv_machine_hull',
            '2x #gtceu:circuits/uhv',
            '2x gtceu:uv_electric_pump',
            '2x gtceu:uv_electric_motor',
            '2x #forge:plates/neutronium',
            '4x gtceu:fusion_coil',
            '4x #forge:gears/rubidium',
            '2x gtceu:uv_field_generator',
            '4x gtceu:fusion_casing_mk3'
        )
        .inputFluids('#forge:naquadria 2000', '#forge:rubidium 2000')
        .itemOutputs('gtceu:baryonic_stabilizer')
        .duration(600)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembly_line('gregification:craft_magnetic_containment_chamber')
        .itemInputs(
            'gtceu:uv_machine_hull',
            '2x #gtceu:circuits/uv',
            '2x gtceu:uv_electric_pump',
            '2x gtceu:uv_electric_motor',
            '2x #forge:plates/darmstadtium',
            '4x #forge:gears/francium',
            '4x #forge:plates/germanium'
        )
        .inputFluids('#forge:selenium 2000', '#forge:radium 2000')
        .itemOutputs('gtceu:magnetic_containment_chamber')
        .duration(600)
        .EUt(UV);

    allthemods.recipes.gtceu.assembly_line('gregification:craft_water_jet_cutter')
        .itemInputs(
            'gtceu:large_cutter',
            'gtceu:uv_machine_hull',
            '2x #gtceu:circuits/uv',
            '4x gtceu:uv_electric_pump',
            '2x gtceu:uv_electric_motor',
            '2x gtceu:uv_conveyor_module',
            '4x #forge:plates/darmstadtium',
            '4x gtceu:watertight_casing',
            '4x gtceu:shock_proof_cutting_casing',
            '2x gtceu:gadolinium_casing'
        )
        .inputFluids('#forge:soldering_alloy 1152', '#forge:water_stage_6 4000')
        .itemOutputs('gtceu:water_jet_cutter')
        .duration(1200)
        .EUt(UV);

    allthemods.recipes.gtceu.assembly_line('gregification:craft_industrial_boom_machine')
        .itemInputs(
            'gtceu:implosion_compressor',
            'gtceu:uv_machine_hull',
            '2x #gtceu:circuits/uv',
            '4x gtceu:uv_electric_piston',
            '2x gtceu:uv_electric_pump',
            '4x #forge:plates/darmstadtium',
            '4x gtceu:adamantium_casing',
            '4x gtceu:stress_proof_casing',
            '2x ad_astra:calorite_engine',
            '4x botania:mana_bomb'
        )
        .inputFluids('#forge:soldering_alloy 1152')
        .itemOutputs('gtceu:industrial_boom_machine')
        .duration(1200)
        .EUt(UV);

    allthemods.recipes.gtceu.assembly_line('gregification:craft_free_electron_engraver')
        .itemInputs(
            'gtceu:large_engraving_laser',
            'gtceu:uhv_machine_hull',
            '2x #gtceu:circuits/uhv',
            '4x gtceu:uv_emitter',
            '2x gtceu:uv_sensor',
            '2x gtceu:uv_field_generator',
            '4x #forge:plates/neutronium',
            '4x gtceu:optics_barrel_casing',
            '2x gtceu:excimer_laser_casing',
            '4x #forge:storage_blocks/magnetic_samarium'
        )
        .inputFluids('#forge:soldering_alloy 2304', '#forge:purest_water 4000')
        .itemOutputs('gtceu:free_electron_engraver')
        .duration(1200)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembly_line('gregification:craft_annihilation_reactor')
        .itemInputs(
            'gtceu:uv_fusion_reactor',
            'gtceu:uhv_machine_hull',
            '4x #gtceu:circuits/uhv',
            '4x gtceu:uv_field_generator',
            '2x gtceu:uv_emitter',
            '4x #forge:plates/neutronium',
            '4x mekanism:supercharged_coil',
            '4x gtceu:superconducting_coil',
            '4x gtceu:fusion_coil',
            '4x #forge:storage_blocks/magnetic_samarium',
            '#forge:gems/antimatter'
        )
        .inputFluids('#forge:soldering_alloy 2304', '#forge:super_coolant 16000')
        .itemOutputs('gtceu:annihilation_reactor')
        .duration(1200)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembly_line('gregification:craft_mox_reactor')
        .itemInputs(
            'gtceu:uv_machine_hull',
            '4x #gtceu:circuits/uv',
            '8x gtceu:fission_casing',
            '4x bigreactors:reinforced_reactorcontrolrod',
            '4x gtceu:uv_electric_pump',
            '2x gtceu:uv_field_generator',
            '4x gtceu:uv_sensor',
            'gtceu:americium_beryllium_neutron_source'
        )
        .inputFluids('#forge:soldering_alloy 2304', '#forge:polybenzimidazole 2304')
        .itemOutputs('gtceu:mox_reactor')
        .duration(1200)
        .EUt(UV);

    allthemods.recipes.gtceu.assembly_line('gregification:craft_pellet_press')
        .itemInputs(
            'gtceu:uv_machine_hull',
            '4x #gtceu:circuits/uv',
            'gtceu:implosion_compressor',
            '4x gtceu:uv_field_generator',
            '4x gtceu:uv_emitter',
            '2x gtceu:uv_electric_pump',
            '4x #forge:plates/darmstadtium',
            '8x mekanism:supercharged_coil',
            '8x mekanism:sps_casing',
            '16x gtceu:superconducting_coil'
        )
        .inputFluids('#forge:soldering_alloy 2304', '#forge:super_coolant 16000')
        .itemOutputs('gtceu:pellet_press')
        .duration(1200)
        .EUt(UV);

    allthemods.recipes.gtceu.assembly_line('gregification:craft_mirror_sun')
        .itemInputs(
            'gtceu:uhv_machine_hull',
            '4x #gtceu:circuits/uhv',
            'gtceu:magnetic_containment_chamber',
            '4x gtceu:uhv_field_generator',
            '4x gtceu:uhv_emitter',
            '2x gtceu:uhv_sensor',
            '4x #forge:dense_plates/neutronium',
            '16x gtceu:lattice_casing',
            '32x gtceu:superconducting_coil',
            '4x #forge:gems/antimatter'
        )
        .inputFluids('#forge:soldering_alloy 4608', '#forge:super_coolant 16000')
        .itemOutputs('gtceu:mirror_sun')
        .duration(1200)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembly_line('gregification:craft_positronium_laser')
        .itemInputs(
            'gtceu:uev_machine_hull',
            '8x #gtceu:circuits/uev',
            '8x gtceu:uev_emitter',
            '4x gtceu:uev_sensor',
            '8x #forge:dense_plates/corrosive_etrium_alloy',
            '16x gtceu:excimer_laser_casing',
            '16x gtceu:photomultiplier_casing',
            '32x gtceu:superconducting_coil',
            '16x gtceu:nanites',
            '4x #forge:gems/antimatter'
        )
        .inputFluids('#forge:soldering_alloy 9216', '#forge:naquadria 4608')
        .itemOutputs('gtceu:positronium_laser')
        .duration(3000)
        .EUt(UEV);

    allthemods.recipes.gtceu.assembly_line('gregification:craft_pulse_engine')
        .itemInputs(
            'gtceu:uev_machine_hull',
            '8x #gtceu:circuits/uev',
            'gtceu:annihilation_reactor',
            '8x gtceu:uev_field_generator',
            '4x gtceu:uev_electric_pump',
            '8x #forge:dense_plates/neutronium',
            '8x gtceu:energy_cluster',
            '32x gtceu:vacuum_casing',
            '32x gtceu:superconducting_coil',
            '8x #forge:gems/antimatter'
        )
        .inputFluids('#forge:soldering_alloy 9216', '#forge:super_coolant 64000')
        .itemOutputs('gtceu:pulse_engine')
        .duration(3000)
        .EUt(UEV);

    allthemods.recipes.gtceu.assembly_line('gregification:craft_processor_foundry')
        .itemInputs(
            'gtceu:large_circuit_assembler',
            'gtceu:luv_machine_hull',
            '2x #gtceu:circuits/luv',
            '4x gtceu:luv_robot_arm',
            '2x gtceu:luv_emitter',
            '2x gtceu:luv_sensor',
            '4x #forge:plates/rhodium_plated_palladium',
            '4x gtceu:mega_network_casing',
            '4x megacells:accumulation_processor',
            '2x gtceu:advanced_soc'
        )
        .inputFluids('#forge:soldering_alloy 1152', '#forge:polyimide 1152')
        .itemOutputs('gtceu:processor_foundry')
        .duration(1200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembly_line('gregification:craft_me_fabricator')
        .itemInputs(
            'gtceu:large_assembler',
            'gtceu:zpm_machine_hull',
            'ae2:controller',
            '2x #gtceu:circuits/zpm',
            '4x gtceu:zpm_robot_arm',
            '2x gtceu:zpm_conveyor_module',
            '2x gtceu:zpm_field_generator',
            '4x #forge:plates/naquadah_alloy',
            '4x gtceu:mega_network_casing',
            '4x gtceu:dimensional_casing',
            '4x megacells:accumulation_processor'
        )
        .inputFluids('#forge:soldering_alloy 1152', '#forge:polybenzimidazole 1152')
        .itemOutputs('gtceu:me_fabricator')
        .duration(1200)
        .EUt(ZPM);

    allthemods.shaped('gtceu:large_bronze_hydraulic_press', [
        'CTC',
        'GMG',
        'CPC'
    ], {
        C: 'gtceu:steam_machine_casing',
        T: 'gtceu:hydraulic_casing',
        M: 'gtceu:lp_steam_compressor',
        G: '#forge:gears/bronze',
        P: 'gtceu:bronze_small_fluid_pipe'
    }).id('gregification:craft_large_bronze_hydraulic_press');

    allthemods.shaped('gtceu:large_bronze_stamp_mill', [
        'CTC',
        'GMG',
        'CPC'
    ], {
        C: 'gtceu:steam_machine_casing',
        T: 'minecraft:anvil',
        M: 'gtceu:lp_steam_forge_hammer',
        G: '#forge:gears/bronze',
        P: 'gtceu:bronze_small_fluid_pipe'
    }).id('gregification:craft_large_bronze_stamp_mill');

    allthemods.shaped('gtceu:large_bronze_crucible', [
        'CPC',
        'FMF',
        'CGC'
    ], {
        C: 'gtceu:steam_machine_casing',
        F: 'gtceu:bronze_firebox_casing',
        M: 'gtceu:lp_steam_alloy_smelter',
        G: '#forge:gears/bronze',
        P: 'gtceu:bronze_small_fluid_pipe'
    }).id('gregification:craft_large_bronze_crucible');

    allthemods.shaped('gtceu:large_bronze_blender', [
        'CPC',
        'GHG',
        'CRC'
    ], {
        C: 'gtceu:steam_machine_casing',
        R: '#forge:rotors/bronze',
        H: 'gtceu:bronze_machine_casing',
        G: '#forge:gears/bronze',
        P: 'gtceu:bronze_small_fluid_pipe'
    }).id('gregification:craft_large_bronze_blender');

    allthemods.shaped('gtceu:large_bronze_separator', [
        'CRC',
        'PHP',
        'CGC'
    ], {
        C: 'gtceu:steam_machine_casing',
        R: '#forge:rotors/bronze',
        H: 'gtceu:bronze_machine_casing',
        G: '#forge:gears/bronze',
        P: 'gtceu:bronze_small_fluid_pipe'
    }).id('gregification:craft_large_bronze_separator');

    allthemods.shaped('gtceu:large_bronze_sluice', [
        'CRC',
        'GHG',
        'CUC'
    ], {
        C: 'gtceu:steam_machine_casing',
        R: '#forge:rotors/bronze',
        H: 'gtceu:bronze_machine_casing',
        G: '#forge:gears/bronze',
        U: 'minecraft:cauldron'
    }).id('gregification:craft_large_bronze_sluice');

    allthemods.shaped('gtceu:large_bronze_alembic', [
        'CWC',
        'PMP',
        'CGC'
    ], {
        C: 'gtceu:steam_machine_casing',
        W: 'minecraft:glass',
        M: 'gtceu:lp_steam_extractor',
        G: '#forge:gears/bronze',
        P: 'gtceu:bronze_small_fluid_pipe'
    }).id('gregification:craft_large_bronze_alembic');

    allthemods.shaped('gtceu:large_bronze_drawing_bench', [
        'CGC',
        'LHL',
        'CPC'
    ], {
        C: 'gtceu:steam_machine_casing',
        L: '#forge:rods/long/bronze',
        H: 'gtceu:bronze_machine_casing',
        G: '#forge:gears/bronze',
        P: 'gtceu:bronze_small_fluid_pipe'
    }).id('gregification:craft_large_bronze_drawing_bench');

    allthemods.shaped('gtceu:large_bronze_rolling_mill', [
        'CTC',
        'GMG',
        'CTC'
    ], {
        C: 'gtceu:steam_machine_casing',
        T: 'minecraft:piston',
        M: 'gtceu:large_bronze_stamp_mill',
        G: '#forge:gears/bronze'
    }).id('gregification:craft_large_bronze_rolling_mill');

    allthemods.shaped('gtceu:large_bronze_turning_mill', [
        'CPC',
        'LHD',
        'CGC'
    ], {
        C: 'gtceu:steam_machine_casing',
        L: '#forge:rods/long/bronze',
        D: '#forge:gems/diamond',
        H: 'gtceu:bronze_machine_casing',
        G: '#forge:gears/bronze',
        P: 'gtceu:bronze_small_fluid_pipe'
    }).id('gregification:craft_large_bronze_turning_mill');

    allthemods.shaped('gtceu:geothermal_generator', [
        'PCP',
        'GHG',
        'TRT'
    ], {
        P: 'gtceu:lv_electric_pump',
        C: '#gtceu:circuits/lv',
        G: '#forge:gears/steel',
        H: 'gtceu:lv_machine_hull',
        T: 'gtceu:steel_normal_fluid_pipe',
        R: '#forge:rotors/steel'
    }).id('gregification:craft_geothermal_generator');

    allthemods.shaped('gtceu:phase_exchanger', [
        'PRP',
        'CHC',
        'STS'
    ], {
        P: 'gtceu:hv_electric_pump',
        R: 'mekanism:rotary_condensentrator',
        C: '#gtceu:circuits/hv',
        H: 'gtceu:hv_machine_hull',
        S: '#forge:plates/stainless_steel',
        T: 'mekanism:advanced_pressurized_tube'
    }).id('gregification:craft_phase_exchanger');
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
