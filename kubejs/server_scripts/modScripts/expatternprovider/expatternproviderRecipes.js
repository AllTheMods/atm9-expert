// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/assembler/assembler_matrix_frame')
        .itemInputs([
            'gtceu:network_casing',
            '4x #forge:plates/stainless_steel',
            '2x #forge:plates/energetic_alloy',
            '2x ae2:engineering_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('expatternprovider:assembler_matrix_frame')
        .duration(600)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/assembler/assembler_matrix_wall')
        .itemInputs([
            'gtceu:network_casing',
            '4x #forge:plates/stainless_steel',
            '2x #forge:plates/energetic_alloy',
            '2x ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('expatternprovider:assembler_matrix_wall')
        .duration(600)
        .EUt(HV);

    allthemods.recipes.gtceu.compressor('gregification:expatternprovider/compressor/silicon_block')
        .itemInputs('9x #forge:dusts/silicon')
        .itemOutputs('expatternprovider:silicon_block')
        .duration(200)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/active_formation_plane')
        .itemInputs([
            'ae2:formation_plane',
            'ae2:export_bus',
            'gtceu:ev_electric_piston',
            'ae2:engineering_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('expatternprovider:active_formation_plane')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/assembler_matrix_crafter')
        .itemInputs([
            '2x expatternprovider:assembler_matrix_wall',
            '2x expatternprovider:ex_molecular_assembler',
            '2x gtceu:ev_robot_arm',
            '4x #forge:plates/vibrant_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('2x expatternprovider:assembler_matrix_crafter')
        .duration(600)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/assembler_matrix_glass')
        .itemInputs([
            'gtceu:network_casing',
            '4x ae2:quartz_glass',
            '2x #forge:plates/energetic_alloy',
            '2x ae2:logic_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('2x expatternprovider:assembler_matrix_glass')
        .duration(600)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/assembler_matrix_pattern')
        .itemInputs([
            '2x expatternprovider:assembler_matrix_wall',
            '2x #expatternprovider:extended_pattern_provider',
            '2x gtceu:ev_emitter',
            '4x #forge:plates/vibrant_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('2x expatternprovider:assembler_matrix_pattern')
        .duration(600)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/assembler_matrix_speed')
        .itemInputs([
            '2x expatternprovider:assembler_matrix_wall',
            '4x ae2:speed_card',
            '2x gtceu:ev_electric_motor',
            '4x #forge:plates/vibrant_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('2x expatternprovider:assembler_matrix_speed')
        .duration(600)
        .EUt(EV);

    allthemods.shaped('expatternprovider:caner', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/vibrant_alloy',
        T: 'gtceu:ev_electric_pump',
        S: 'expatternprovider:ingredient_buffer',
        N: 'gtceu:network_casing',
        B: 'ae2:calculation_processor'
    }).id('gregification:expatternprovider/caner')

    allthemods.shaped(Item.of('expatternprovider:infinity_cell', '{record:{"#c":"ae2:i",id:"minecraft:cobblestone"}}'), [
        'PFP',
        'SNS',
        'PCP'
    ], {
        P: '#forge:plates/tungsten_steel',
        F: 'gtceu:iv_field_generator',
        S: 'allthecompressed:cobblestone_3x',
        N: 'gtceu:network_casing',
        C: 'ae2:cell_component_256k'
    }).id('gregification:expatternprovider/cobblestone_cell')

    allthemods.shaped('expatternprovider:crystal_fixer', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/vibrant_alloy',
        T: 'gtceu:ev_emitter',
        S: '#gtceu:circuits/ev',
        N: 'gtceu:network_casing',
        B: 'ae2:fluix_block'
    }).id('gregification:expatternprovider/crystal_fixer')

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/ebus_in')
        .itemInputs([
            '8x ae2:import_bus',
            '2x ae2:speed_card',
            'gtceu:ev_conveyor_module',
            'ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expatternprovider:ex_import_bus_part')
        .duration(400)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/ebus_out')
        .itemInputs([
            '8x ae2:export_bus',
            '2x ae2:speed_card',
            'gtceu:ev_conveyor_module',
            'ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expatternprovider:ex_export_bus_part')
        .duration(400)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/ebus_upgrade')
        .itemInputs([
            '2x gtceu:network_casing',
            '2x ae2:annihilation_core',
            '2x ae2:formation_core',
            '4x gtceu:mv_conveyor_module',
            '2x ae2:speed_card',
            'gtceu:ev_conveyor_module',
            'ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expatternprovider:io_bus_upgrade')
        .duration(400)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/ei')
        .itemInputs([
            '4x #ae2:interface',
            '4x #forge:plates/vibrant_alloy',
            'gtceu:ev_conveyor_module',
            '2x #gtceu:circuits/ev',
            'ae2:capacity_card'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expatternprovider:ex_interface')
        .circuit(1)
        .duration(400)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/ei_upgrade')
        .itemInputs([
            '3x #ae2:interface',
            '4x #forge:plates/vibrant_alloy',
            'gtceu:ev_conveyor_module',
            '2x #gtceu:circuits/ev',
            'ae2:capacity_card'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expatternprovider:interface_upgrade')
        .circuit(2)
        .duration(400)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/epa')
        .itemInputs([
            'ae2:pattern_access_terminal',
            '2x ae2:logic_processor',
            'gtceu:ev_sensor',
            'minecraft:redstone_lamp'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('expatternprovider:ex_pattern_access_part')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/epa_upgrade')
        .itemInputs([
            '2x ae2:logic_processor',
            'gtceu:ev_sensor',
            'minecraft:redstone_lamp'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('expatternprovider:pattern_terminal_upgrade')
        .circuit(1)
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/epp')
        .itemInputs([
            '4x #ae2:pattern_provider',
            '4x #forge:plates/vibrant_alloy',
            'gtceu:ev_robot_arm',
            '2x #gtceu:circuits/ev',
            'ae2:capacity_card'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expatternprovider:ex_pattern_provider')
        .circuit(1)
        .duration(400)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/epp_upgrade')
        .itemInputs([
            '3x #ae2:pattern_provider',
            '4x #forge:plates/vibrant_alloy',
            'gtceu:ev_robot_arm',
            '2x #gtceu:circuits/ev',
            'ae2:capacity_card'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expatternprovider:pattern_provider_upgrade')
        .circuit(2)
        .duration(400)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/ex_crafting_terminal')
        .itemInputs([
            'ae2:crafting_terminal',
            'gtceu:ev_robot_arm',
            'minecraft:anvil',
            'minecraft:smithing_table',
            'minecraft:stonecutter',
            'ae2:engineering_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('expatternprovider:ex_crafting_terminal')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/ex_drive')
        .itemInputs([
            '2x ae2:drive',
            '4x #forge:plates/vibrant_alloy',
            'gtceu:ev_field_generator',
            '2x #gtceu:circuits/ev',
            'ae2:capacity_card'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expatternprovider:ex_drive')
        .circuit(1)
        .duration(400)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/ex_drive_upgrade')
        .itemInputs([
            'ae2:drive',
            '4x #forge:plates/vibrant_alloy',
            'gtceu:ev_field_generator',
            '2x #gtceu:circuits/ev',
            'ae2:capacity_card'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expatternprovider:drive_upgrade')
        .circuit(2)
        .duration(400)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/ex_emc_export_bus')
        .itemInputs([
            'appliede:emc_export_bus',
            'expatternprovider:ex_export_bus_part',
            'gtceu:uv_conveyor_module',
            '#forge:plates/red_matter'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expatternprovider:ex_emc_export_bus_part')
        .duration(400)
        .EUt(UV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/ex_emc_import_bus')
        .itemInputs([
            'appliede:emc_import_bus',
            'expatternprovider:ex_import_bus_part',
            'gtceu:uv_conveyor_module',
            '#forge:plates/red_matter'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expatternprovider:ex_emc_import_bus_part')
        .duration(400)
        .EUt(UV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/ex_emc_import_bus_upgrade')
        .itemInputs([
            'expatternprovider:io_bus_upgrade',
            'gtceu:uv_conveyor_module',
            '#forge:plates/red_matter'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expatternprovider:emc_io_bus_upgrade')
        .duration(400)
        .EUt(UV);

    allthemods.shaped('expatternprovider:ex_emc_interface', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/darmstadtium',
        T: 'gtceu:uv_conveyor_module',
        S: '#forge:plates/red_matter',
        N: '#appliede:emc_interface',
        B: '#expatternprovider:extended_interface'
    }).id('gregification:expatternprovider/ex_emc_interface')

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/ex_emc_interface_upgrade')
        .itemInputs([
            'expatternprovider:interface_upgrade',
            '4x #forge:plates/darmstadtium',
            'gtceu:uv_conveyor_module',
            '2x #forge:plates/red_matter'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expatternprovider:emc_interface_upgrade')
        .duration(400)
        .EUt(UV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/ex_io_port')
        .itemInputs([
            'ae2:io_port',
            '4x ae2:speed_card',
            '4x #forge:plates/vibrant_alloy',
            'gtceu:ev_conveyor_module',
            '2x #gtceu:circuits/ev',
            'ae2:engineering_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expatternprovider:ex_io_port')
        .duration(400)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/ex_molecular_assembler')
        .itemInputs([
            '8x ae2:molecular_assembler',
            '4x #forge:plates/vibrant_alloy',
            'gtceu:ev_robot_arm',
            '2x #gtceu:circuits/ev',
            'ae2:engineering_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expatternprovider:ex_molecular_assembler')
        .duration(400)
        .EUt(EV);

    allthemods.shaped('expatternprovider:ingredient_buffer', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/vibrant_alloy',
        T: 'gtceu:ev_electric_pump',
        S: 'ae2:quartz_glass',
        N: 'gtceu:network_casing',
        B: 'ae2:cell_component_1k'
    }).id('gregification:expatternprovider/ingredient_buffer')

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/mod_export_bus')
        .itemInputs([
            'ae2:export_bus',
            'gtceu:item_filter',
            'gtceu:ev_sensor',
            'ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('expatternprovider:mod_export_bus')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/mod_storage_bus')
        .itemInputs([
            'ae2:storage_bus',
            'gtceu:item_filter',
            'gtceu:ev_sensor',
            'ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('expatternprovider:mod_storage_bus')
        .duration(200)
        .EUt(EV);

    allthemods.shaped('expatternprovider:oversize_interface', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/tungsten_steel',
        T: 'gtceu:iv_field_generator',
        S: 'expatternprovider:ingredient_buffer',
        N: '#expatternprovider:extended_interface',
        B: '#gtceu:circuits/iv'
    }).id('gregification:expatternprovider/oversize_interface')

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/pattern_modifier')
        .itemInputs([
            '2x ae2:blank_pattern',
            'gtceu:ev_robot_arm',
            'ae2:logic_processor',
            '#forge:dyes/green'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('expatternprovider:pattern_modifier')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/pre_bus')
        .itemInputs([
            'expatternprovider:ex_export_bus_part',
            'gtceu:ev_sensor',
            '2x ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('expatternprovider:precise_export_bus')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/precise_storage_bus')
        .itemInputs([
            'ae2:storage_bus',
            'gtceu:ev_sensor',
            '2x ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('expatternprovider:precise_storage_bus')
        .circuit(1)
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/tag_export_bus')
        .itemInputs([
            'ae2:export_bus',
            'gtceu:item_tag_filter',
            'gtceu:ev_sensor',
            'ae2:logic_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('expatternprovider:tag_export_bus')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/tag_storage_bus')
        .itemInputs([
            'ae2:storage_bus',
            'gtceu:item_tag_filter',
            'gtceu:ev_sensor',
            'ae2:logic_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('expatternprovider:tag_storage_bus')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/tape')
        .itemInputs([
            'minecraft:paper',
            '2x #forge:dusts/fluix',
            '2x minecraft:slime_ball',
            '#forge:plates/aluminum'
        ])
        .itemOutputs('expatternprovider:me_packing_tape')
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/threshold_export_bus')
        .itemInputs([
            'ae2:export_bus',
            'ae2:level_emitter',
            'gtceu:ev_sensor',
            'ae2:logic_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('expatternprovider:threshold_export_bus')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/threshold_level_emitter')
        .itemInputs([
            'ae2:level_emitter',
            'gtceu:ev_sensor',
            '2x minecraft:redstone_torch',
            'ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('expatternprovider:threshold_level_emitter')
        .duration(200)
        .EUt(EV);

    allthemods.shaped(Item.of('expatternprovider:infinity_cell', '{record:{"#c":"ae2:f",id:"minecraft:water"}}'), [
        'PFP',
        'SNS',
        'PCP'
    ], {
        P: '#forge:plates/tungsten_steel',
        F: 'gtceu:iv_field_generator',
        S: 'gtceu:infinite_water_cover',
        N: 'gtceu:network_casing',
        C: 'ae2:cell_component_256k'
    }).id('gregification:expatternprovider/water_cell')

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/wireless_advanced_tool')
        .itemInputs([
            'expatternprovider:wireless_tool',
            'gtceu:uv_emitter',
            '2x gtceu:betavoltaic_microcell',
            '#forge:plates/nether_star',
            '2x #forge:plates/darmstadtium'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expatternprovider:wireless_advanced_tool')
        .duration(200)
        .EUt(UV);

    allthemods.shaped('2x expatternprovider:wireless_connect', [
        'EPE',
        'LNL',
        'SRS'
    ], {
        E: 'gtceu:zpm_emitter',
        P: '#forge:plates/naquadah_alloy',
        L: '#gtceu:circuits/zpm',
        N: 'gtceu:dimensional_casing',
        S: '#forge:plates/lumium',
        R: 'gtceu:betavoltaic_microcell'
    }).id('gregification:expatternprovider/wireless_connector')

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/wireless_ex_ct')
        .itemInputs([
            'ae2:wireless_receiver',
            'expatternprovider:ex_crafting_terminal',
            '2x gtceu:betavoltaic_microcell',
            '2x #forge:plates/naquadah_alloy',
            '#gtceu:circuits/zpm'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expatternprovider:wireless_ex_ct')
        .duration(400)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/wireless_ex_pat')
        .itemInputs([
            'ae2:wireless_receiver',
            'expatternprovider:ex_pattern_access_part',
            '2x gtceu:betavoltaic_microcell',
            '2x #forge:plates/naquadah_alloy',
            '#gtceu:circuits/zpm'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expatternprovider:wireless_ex_pat')
        .duration(400)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/wireless_hub')
        .itemInputs([
            '8x expatternprovider:wireless_connect',
            '4x #forge:plates/naquadah_alloy',
            'gtceu:zpm_field_generator',
            'gtceu:zpm_sensor',
            '2x gtceu:betavoltaic_microcell'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expatternprovider:wireless_hub')
        .duration(400)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:expatternprovider/wireless_tool')
        .itemInputs([
            'ae2:wireless_receiver',
            'ae2:calculation_processor',
            'gtceu:betavoltaic_microcell',
            '2x #forge:plates/naquadah_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('expatternprovider:wireless_tool')
        .duration(200)
        .EUt(ZPM);
})
