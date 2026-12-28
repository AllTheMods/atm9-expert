// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/cables/glass')
        .itemInputs([
            '32x #forge:fine_wires/fluix',
            '4x #forge:foils/polyvinyl_chloride'
        ])
        .inputFluids('#forge:styrene_butadiene_rubber 576')
        .itemOutputs('16x ae2:fluix_glass_cable')
        .circuit(1)
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/cables/covered')
        .itemInputs([
            '32x #forge:fine_wires/fluix',
            '4x #forge:foils/polyvinyl_chloride',
            '#minecraft:wool'
        ])
        .inputFluids('#forge:styrene_butadiene_rubber 576')
        .itemOutputs('16x ae2:fluix_covered_cable')
        .circuit(2)
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/cables/smart')
        .itemInputs([
            '32x #forge:fine_wires/fluix',
            '4x #forge:foils/polyvinyl_chloride',
            '#minecraft:wool',
            '4x #forge:dusts/redstone',
            '4x #forge:dusts/glowstone'
        ])
        .inputFluids('#forge:styrene_butadiene_rubber 576', '#forge:soldering_alloy 288')
        .itemOutputs('16x ae2:fluix_smart_cable')
        .circuit(3)
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/cables/dense_covered')
        .itemInputs([
            '128x #forge:fine_wires/fluix',
            '16x #forge:foils/polyvinyl_chloride',
            '4x #minecraft:wool'
        ])
        .inputFluids('#forge:styrene_butadiene_rubber 2304', '#forge:polyethylene 1152')
        .itemOutputs('16x ae2:fluix_covered_dense_cable')
        .circuit(4)
        .duration(400)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/cables/dense_smart')
        .itemInputs([
            '128x #forge:fine_wires/fluix',
            '16x #forge:foils/polyvinyl_chloride',
            '4x #minecraft:wool',
            '8x #forge:dusts/redstone',
            '8x #forge:dusts/glowstone'
        ])
        .inputFluids('#forge:styrene_butadiene_rubber 2304', '#forge:polyethylene 1152')
        .itemOutputs('16x ae2:fluix_smart_dense_cable')
        .circuit(5)
        .duration(400)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/advanced_ae/smalladvpatpro')
        .itemInputs([
            '12x #forge:plates/signalum',
            '3x gtceu:hv_emitter',
            '6x #forge:plates/hellforged',
            '4x ae2:pattern_provider',
            '3x gtceu:hv_sensor'
        ])
        .itemOutputs('4x advanced_ae:small_adv_pattern_provider')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/advanced_ae/eaeadvpatpro')
        .itemInputs([
            '12x #forge:plates/signalum',
            '3x gtceu:hv_emitter',
            '6x #forge:plates/hellforged',
            '4x #expatternprovider:extended_pattern_provider',
            '3x gtceu:hv_sensor'
        ])
        .itemOutputs('4x advanced_ae:adv_pattern_provider')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/advanced_ae/advanced_io_bus')
        .itemInputs([
            '4x advanced_ae:import_export_bus_part',
            '4x advanced_ae:stock_export_bus_part',
            '16x ae2:speed_card',
            '6x advanced_ae:quantum_processor',
            '3x gtceu:uhv_conveyor_module'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x advanced_ae:advanced_io_bus_part')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/advanced_ae/import_export_bus')
        .itemInputs([
            '4x ae2:import_bus',
            '4x ae2:export_bus',
            '3x gtceu:luv_conveyor_module',
            '3x ae2:logic_processor'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x advanced_ae:import_export_bus_part')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/advanced_ae/quantumaccel')
        .itemInputs([
            '12x #forge:plates/neutronium',
            '3x gtceu:uhv_electric_motor',
            '6x advanced_ae:quantum_processor',
            '4x advanced_ae:quantum_unit',
            '4x advanced_ae:shattered_singularity'
        ])
        .itemOutputs('4x advanced_ae:quantum_accelerator')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/advanced_ae/quantumstorage128')
        .itemInputs([
            '12x #forge:plates/neutronium',
            '3x gtceu:uhv_field_generator',
            '8x advanced_ae:quantum_storage_component',
            '4x advanced_ae:quantum_unit',
            '4x advanced_ae:shattered_singularity'
        ])
        .itemOutputs('4x advanced_ae:quantum_storage_128')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/advanced_ae/quantumstorage256')
        .itemInputs([
            '8x advanced_ae:quantum_storage_128',
            '4x advanced_ae:quantum_unit',
            '3x gtceu:uhv_field_generator',
            '8x advanced_ae:shattered_singularity',
            '6x #gtceu:circuits/uhv'
        ])
        .inputFluids('#forge:soldering_alloy 1728')
        .itemOutputs('4x advanced_ae:quantum_storage_256')
        .duration(600)
        .EUt(UHV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/advanced_ae/quantumstructure')
        .itemInputs([
            '16x gtceu:network_casing',
            '12x #forge:plates/neutronium',
            '6x #gtceu:circuits/uhv',
            '16x ae2:quartz_vibrant_glass',
            '6x advanced_ae:quantum_processor'
        ])
        .inputFluids('#forge:soldering_alloy 1728')
        .itemOutputs('16x advanced_ae:quantum_structure')
        .duration(600)
        .EUt(UHV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/advanced_ae/quantumunit')
        .itemInputs([
            '6x #forge:plates/neutronium',
            '8x ae2:singularity',
            '6x advanced_ae:quantum_processor',
            '4x ae2:crafting_unit',
            '6x #gtceu:circuits/uhv'
        ])
        .itemOutputs('4x advanced_ae:quantum_unit')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/advanced_ae/stock_export_bus')
        .itemInputs([
            '4x ae2:export_bus',
            '3x gtceu:luv_sensor',
            '3x ae2:calculation_processor',
            '3x ae2:logic_processor'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x advanced_ae:stock_export_bus_part')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/advanced_ae/throughput_monitor')
        .itemInputs([
            '4x ae2:storage_monitor',
            '3x gtceu:ev_sensor',
            '3x ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x advanced_ae:throughput_monitor')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/blank_pattern')
        .itemInputs([
            '8x ae2:quartz_glass',
            '9x #forge:fine_wires/fluix',
            '3x #gtceu:circuits/mv',
            '9x #forge:plates/aluminum'
        ])
        .itemOutputs('16x ae2:blank_pattern')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/network_casing')
        .itemInputs([
            '4x gtceu:mv_machine_casing',
            '6x #gtceu:circuits/mv',
            '6x #forge:plates/energetic_alloy',
            '3x gtceu:lv_emitter',
            '3x gtceu:lv_sensor',
            '6x gtceu:soularium_quadruple_wire'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x gtceu:network_casing')
        .duration(600)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/controller')
        .itemInputs([
            '4x gtceu:network_casing',
            '6x gtceu:fluix_hex_wire',
            '12x ae2:engineering_processor',
            '12x #gtceu:circuits/mv'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x ae2:controller')
        .duration(600)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/interfaces_interface')
        .itemInputs([
            '12x #forge:plates/aluminum',
            '6x gtceu:fluix_quadruple_wire',
            '4x ae2:annihilation_core',
            '4x gtceu:network_casing',
            '4x ae2:formation_core'
        ])
        .itemOutputs('4x ae2:interface')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/storage_chest')
        .itemInputs([
            '8x #forge:glass',
            '4x ae2:terminal',
            '8x ae2:fluix_glass_cable',
            '4x gtceu:network_casing',
            '9x #forge:plates/aluminum'
        ])
        .itemOutputs('4x ae2:chest')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/energy_energy_acceptor')
        .itemInputs([
            '12x gtceu:double_energetic_alloy_plate',
            '6x #gtceu:circuits/mv',
            '8x ae2:fluix_glass_cable',
            '4x gtceu:network_casing'
        ])
        .itemOutputs('4x ae2:energy_acceptor')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/cpu_crafting_unit')
        .itemInputs([
            '12x #forge:plates/aluminum',
            '6x ae2:calculation_processor',
            '8x ae2:fluix_glass_cable',
            '4x gtceu:network_casing'
        ])
        .itemOutputs('4x ae2:crafting_unit')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/pattern_providers_interface')
        .itemInputs([
            '12x #forge:plates/aluminum',
            '3x gtceu:hv_emitter',
            '6x #gtceu:circuits/hv',
            '4x gtceu:network_casing',
            '3x gtceu:hv_sensor'
        ])
        .itemOutputs('4x ae2:pattern_provider')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/molecular_assembler')
        .itemInputs([
            '12x #forge:plates/aluminum',
            '8x ae2:quartz_glass',
            '4x ae2:annihilation_core',
            '4x gtceu:network_casing',
            '4x ae2:formation_core'
        ])
        .itemOutputs('4x ae2:molecular_assembler')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/2x_formation_core')
        .itemInputs([
            '3x ae2:logic_processor',
            '3x gtceu:lv_emitter',
            '12x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('8x ae2:formation_core')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/2x_annihilation_core')
        .itemInputs([
            '3x ae2:logic_processor',
            '3x gtceu:lv_sensor',
            '12x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('8x ae2:annihilation_core')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/crystal_processing_growth_accelerator')
        .itemInputs([
            '12x #forge:plates/aluminum',
            '3x gtceu:mv_electric_motor',
            '8x ae2:fluix_glass_cable',
            '4x gtceu:network_casing',
            '4x ae2:fluix_block'
        ])
        .itemOutputs('4x ae2:growth_accelerator')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/energy_dense_energy_cell')
        .itemInputs([
            '16x ae2:energy_cell',
            '6x #gtceu:batteries/hv',
            '12x #forge:plates/signalum',
            '3x gtceu:hv_field_generator',
            '3x ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:dense_energy_cell')
        .duration(400)
        .EUt(HV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/energy_energy_cell')
        .itemInputs([
            '12x #forge:plates/aluminum',
            '6x #forge:plates/certus_quartz',
            '6x #gtceu:batteries/mv',
            '4x gtceu:network_casing'
        ])
        .itemOutputs('4x ae2:energy_cell')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/io_port')
        .itemInputs([
            '12x #forge:plates/aluminum',
            '4x ae2:drive',
            '6x gtceu:mv_conveyor_module',
            '4x gtceu:network_casing',
            '3x ae2:logic_processor'
        ])
        .itemOutputs('4x ae2:io_port')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/spatial_io_pylon')
        .itemInputs([
            '4x gtceu:dimensional_casing',
            '12x #forge:plates/vibrant_alloy',
            '6x #forge:plates/lumium',
            '8x ae2:quartz_vibrant_glass',
            '8x ae2:fluix_glass_cable'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('16x ae2:spatial_pylon')
        .duration(600)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/storage_drive')
        .itemInputs([
            '12x #forge:plates/aluminum',
            '3x gtceu:lv_field_generator',
            '6x #gtceu:circuits/mv',
            '4x gtceu:network_casing',
            '4x ae2:fluix_glass_cable'
        ])
        .itemOutputs('4x ae2:drive')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/cells/fluid_cell_housing')
        .itemInputs([
            '8x ae2:quartz_glass',
            '9x #forge:plates/copper',
            '6x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:fluid_cell_housing')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/cells/item_cell_housing')
        .itemInputs([
            '8x ae2:quartz_glass',
            '9x #forge:plates/aluminum',
            '6x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:item_cell_housing')
        .circuit(1)
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/16k_cpu_crafting_storage')
        .itemInputs([
            '4x ae2:crafting_unit',
            '4x ae2:cell_component_16k',
            '12x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:16k_crafting_storage')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/1k_cpu_crafting_storage')
        .itemInputs([
            '4x ae2:crafting_unit',
            '4x ae2:cell_component_1k',
            '12x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:1k_crafting_storage')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/256k_cpu_crafting_storage')
        .itemInputs([
            '4x ae2:crafting_unit',
            '4x ae2:cell_component_256k',
            '12x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:256k_crafting_storage')
        .duration(200)
        .EUt(IV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/4k_cpu_crafting_storage')
        .itemInputs([
            '4x ae2:crafting_unit',
            '4x ae2:cell_component_4k',
            '12x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:4k_crafting_storage')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/64k_cpu_crafting_storage')
        .itemInputs([
            '4x ae2:crafting_unit',
            '4x ae2:cell_component_64k',
            '12x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:64k_crafting_storage')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/cpu_crafting_accelerator')
        .itemInputs([
            '4x ae2:crafting_unit',
            '6x gtceu:hv_electric_motor',
            '3x ae2:engineering_processor',
            '12x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:crafting_accelerator')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/cpu_crafting_monitor')
        .itemInputs([
            '4x ae2:crafting_unit',
            '4x gtceu:computer_monitor_cover',
            '4x ae2:storage_monitor'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:crafting_monitor')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/annihilation_plane_alt')
        .itemInputs([
            '4x ae2:annihilation_core',
            '3x gtceu:mv_electric_piston',
            '9x #forge:plates/fluix',
            '6x #forge:plates/aluminum'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:annihilation_plane')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/energy_level_emitter')
        .itemInputs([
            '4x gtceu:energy_detector_cover',
            '3x ae2:calculation_processor',
            '4x minecraft:redstone_torch',
            '12x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('8x ae2:energy_level_emitter')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/export_bus')
        .itemInputs([
            '4x gtceu:network_casing',
            '8x ae2:formation_core',
            '6x gtceu:mv_conveyor_module',
            '12x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('16x ae2:export_bus')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/formation_plane')
        .itemInputs([
            '4x ae2:formation_core',
            '3x gtceu:mv_electric_piston',
            '9x #forge:plates/fluix',
            '6x #forge:plates/aluminum'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:formation_plane')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/import_bus')
        .itemInputs([
            '4x gtceu:network_casing',
            '8x ae2:annihilation_core',
            '6x gtceu:mv_conveyor_module',
            '12x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('16x ae2:import_bus')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/level_emitter')
        .itemInputs([
            '4x gtceu:item_detector_cover',
            '3x ae2:calculation_processor',
            '4x minecraft:redstone_torch',
            '12x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('8x ae2:level_emitter')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/monitors_conversion')
        .itemInputs([
            '4x ae2:storage_monitor',
            '4x ae2:formation_core',
            '4x ae2:annihilation_core',
            '6x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:conversion_monitor')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/monitors_storage')
        .itemInputs([
            '4x ae2:level_emitter',
            '4x #ae2:illuminated_panel',
            '6x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:storage_monitor')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/panels_semi_dark_monitor')
        .itemInputs([
            '8x ae2:quartz_glass',
            '6x #forge:dusts/glowstone',
            '3x #forge:plates/aluminum',
            '12x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('16x ae2:semi_dark_monitor')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/storage_bus')
        .itemInputs([
            '4x #ae2:interface',
            '3x gtceu:mv_conveyor_module',
            '3x gtceu:mv_sensor',
            '3x ae2:calculation_processor',
            '12x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('8x ae2:storage_bus')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/terminals')
        .itemInputs([
            '4x #ae2:illuminated_panel',
            '4x ae2:formation_core',
            '4x ae2:annihilation_core',
            '3x ae2:logic_processor',
            '3x #gtceu:circuits/mv',
            '12x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:terminal')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/terminals_crafting')
        .itemInputs([
            '4x ae2:terminal',
            '3x gtceu:mv_robot_arm',
            '3x ae2:calculation_processor',
            '4x minecraft:crafting_table'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:crafting_terminal')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/terminals_pattern_access')
        .itemInputs([
            '4x #ae2:illuminated_panel',
            '4x #ae2:pattern_provider',
            '3x gtceu:hv_sensor',
            '3x ae2:engineering_processor'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:pattern_access_terminal')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/terminals_pattern_encoding')
        .itemInputs([
            '4x ae2:crafting_terminal',
            '3x gtceu:hv_emitter',
            '3x ae2:engineering_processor'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:pattern_encoding_terminal')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/tunnels_me')
        .itemInputs([
            '4x gtceu:network_casing',
            '3x gtceu:mv_emitter',
            '3x gtceu:mv_sensor',
            '6x ae2:engineering_processor',
            '12x #forge:plates/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('16x ae2:me_p2p_tunnel')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/wireless_access_point')
        .itemInputs([
            '12x #forge:plates/naquadah_alloy',
            '4x ae2:wireless_receiver',
            '6x gtceu:betavoltaic_microcell',
            '4x gtceu:dimensional_casing',
            '3x gtceu:zpm_emitter'
        ])
        .itemOutputs('4x ae2:wireless_access_point')
        .circuit(1)
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/wireless_booster')
        .itemInputs([
            '3x gtceu:zpm_emitter',
            '3x gtceu:betavoltaic_microcell',
            '6x #forge:dusts/ender_pearl',
            '6x #forge:plates/fluix',
            '6x #forge:plates/naquadah_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('8x ae2:wireless_booster')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2/wireless_part')
        .itemInputs([
            '3x #gtceu:circuits/zpm',
            '3x gtceu:zpm_emitter',
            '3x gtceu:zpm_sensor',
            '6x gtceu:betavoltaic_microcell',
            '12x #forge:fine_wires/fluix',
            '6x #forge:foils/cadmium_selenide'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('8x ae2:wireless_receiver')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2additions/wireless_transceiver')
        .itemInputs([
            '12x #forge:plates/naquadah_alloy',
            '3x gtceu:zpm_emitter',
            '6x gtceu:betavoltaic_microcell',
            '4x gtceu:dimensional_casing',
            '4x ae2:wireless_receiver'
        ])
        .itemOutputs('4x ae2additions:me_wireless_transceiver')
        .circuit(2)
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/ae2additions/super_cell_housing')
        .itemInputs([
            '8x ae2:quartz_vibrant_glass',
            '9x #forge:plates/diamond',
            '6x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2additions:super_cell_housing')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/merequester/requester')
        .itemInputs([
            '12x #forge:plates/vibrant_alloy',
            '3x gtceu:ev_robot_arm',
            '8x #ae2:interface',
            '4x gtceu:network_casing',
            '3x gtceu:ev_sensor'
        ])
        .itemOutputs('4x merequester:requester')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/appbot/fluix_mana_pool')
        .itemInputs([
            '4x #ae2:interface',
            '4x botania:fabulous_pool',
            '3x gtceu:hv_electric_pump',
            '6x #forge:plates/manasteel',
            '4x botania:rune_mana'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x appbot:fluix_mana_pool')
        .duration(400)
        .EUt(HV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/appbot/mana_cell_housing')
        .itemInputs([
            '8x ae2:quartz_glass',
            '9x #forge:plates/manasteel',
            '6x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x appbot:mana_cell_housing')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/appflux/fe_housing')
        .itemInputs([
            '8x ae2:quartz_glass',
            '9x #forge:ingots/insulating_resin',
            '6x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x appflux:fe_cell_housing')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/appflux/flux_accessor')
        .itemInputs([
            '12x #forge:plates/vibrant_alloy',
            '3x gtceu:ev_emitter',
            '6x appflux:energy_processor',
            '4x ae2:energy_acceptor',
            '3x gtceu:ev_sensor'
        ])
        .itemOutputs('4x appflux:flux_accessor')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/appflux/mega/fe_housing')
        .itemInputs([
            '8x ae2:quartz_vibrant_glass',
            '9x #forge:ingots/sky_insulating_resin',
            '12x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x appflux:mega_fe_cell_housing')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/appliede/emc_export_bus')
        .itemInputs([
            '4x ae2:export_bus',
            '4x projecte:transmutation_tablet',
            '3x gtceu:uv_emitter',
            '6x #forge:plates/dark_matter'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x appliede:emc_export_bus')
        .duration(400)
        .EUt(UV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/appliede/emc_import_bus')
        .itemInputs([
            '4x ae2:import_bus',
            '4x projecte:transmutation_tablet',
            '3x gtceu:uv_sensor',
            '6x #forge:plates/dark_matter'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x appliede:emc_import_bus')
        .duration(400)
        .EUt(UV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/appliede/emc_interface')
        .itemInputs([
            '12x #forge:plates/dark_matter',
            '3x gtceu:uv_field_generator',
            '8x projecte:transmutation_tablet',
            '4x gtceu:network_casing',
            '4x #ae2:interface'
        ])
        .itemOutputs('4x appliede:emc_interface')
        .duration(200)
        .EUt(UV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/appmek/chemical_cell_housing')
        .itemInputs([
            '8x ae2:quartz_glass',
            '9x #forge:plates/alloy_infused',
            '6x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x appmek:chemical_cell_housing')
        .duration(200)
        .EUt(IV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/arseng/mega_source_cell_housing')
        .itemInputs([
            '8x ae2:quartz_vibrant_glass',
            '6x #forge:ingots/sky_steel',
            '9x #forge:gems/source',
            '12x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x megacells:mega_source_cell_housing')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/arseng/me_source_jar')
        .itemInputs([
            '4x #ae2:interface',
            '4x ars_nouveau:source_jar',
            '3x gtceu:ev_electric_pump',
            '8x ars_nouveau:manipulation_essence'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x arseng:me_source_jar')
        .duration(400)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/arseng/source_acceptor')
        .itemInputs([
            '12x #forge:plates/gold',
            '3x gtceu:hv_electric_pump',
            '8x ars_nouveau:source_gem_block',
            '4x ae2:energy_acceptor',
            '3x gtceu:hv_emitter'
        ])
        .itemOutputs('4x arseng:source_acceptor')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/arseng/source_cell_housing')
        .itemInputs([
            '8x ae2:quartz_glass',
            '9x #forge:gems/source',
            '6x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x arseng:source_cell_housing')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/exp_crafting_accelerator_128')
        .itemInputs([
            '8x expandedae:exp_crafting_accelerator_64',
            '3x gtceu:uv_electric_motor',
            '3x megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expandedae:exp_crafting_accelerator_128')
        .duration(200)
        .EUt(UV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/exp_crafting_accelerator_128k')
        .itemInputs([
            '8x expandedae:exp_crafting_accelerator_64k',
            '3x gtceu:uiv_electric_motor',
            '3x megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expandedae:exp_crafting_accelerator_128k')
        .duration(200)
        .EUt(UIV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/exp_crafting_accelerator_16')
        .itemInputs([
            '8x expandedae:exp_crafting_accelerator_8',
            '3x gtceu:zpm_electric_motor',
            '3x megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expandedae:exp_crafting_accelerator_16')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/exp_crafting_accelerator_16k')
        .itemInputs([
            '8x expandedae:exp_crafting_accelerator_8k',
            '3x gtceu:uev_electric_motor',
            '3x megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expandedae:exp_crafting_accelerator_16k')
        .duration(200)
        .EUt(UEV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/exp_crafting_accelerator_1k')
        .itemInputs([
            '8x expandedae:exp_crafting_accelerator_512',
            '3x gtceu:uhv_electric_motor',
            '3x megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expandedae:exp_crafting_accelerator_1k')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/exp_crafting_accelerator_1m')
        .itemInputs([
            '8x expandedae:exp_crafting_accelerator_512k',
            '3x gtceu:uiv_electric_motor',
            '3x megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expandedae:exp_crafting_accelerator_1m')
        .duration(200)
        .EUt(UIV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/exp_crafting_accelerator_2')
        .itemInputs([
            '4x megacells:mega_crafting_unit',
            '8x ae2:crafting_accelerator',
            '3x gtceu:luv_electric_motor',
            '3x megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expandedae:exp_crafting_accelerator_2')
        .circuit(1)
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/exp_crafting_accelerator_256')
        .itemInputs([
            '8x expandedae:exp_crafting_accelerator_128',
            '3x gtceu:uv_electric_motor',
            '3x megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expandedae:exp_crafting_accelerator_256')
        .duration(200)
        .EUt(UV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/exp_crafting_accelerator_256k')
        .itemInputs([
            '8x expandedae:exp_crafting_accelerator_128k',
            '3x gtceu:uiv_electric_motor',
            '3x megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expandedae:exp_crafting_accelerator_256k')
        .duration(200)
        .EUt(UIV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/exp_crafting_accelerator_2k')
        .itemInputs([
            '8x expandedae:exp_crafting_accelerator_1k',
            '3x gtceu:uhv_electric_motor',
            '3x megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expandedae:exp_crafting_accelerator_2k')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/exp_crafting_accelerator_32')
        .itemInputs([
            '8x expandedae:exp_crafting_accelerator_16',
            '3x gtceu:uv_electric_motor',
            '3x megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expandedae:exp_crafting_accelerator_32')
        .duration(200)
        .EUt(UV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/exp_crafting_accelerator_32k')
        .itemInputs([
            '8x expandedae:exp_crafting_accelerator_16k',
            '3x gtceu:uev_electric_motor',
            '3x megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expandedae:exp_crafting_accelerator_32k')
        .duration(200)
        .EUt(UEV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/exp_crafting_accelerator_4')
        .itemInputs([
            '8x expandedae:exp_crafting_accelerator_2',
            '3x gtceu:luv_electric_motor',
            '3x megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expandedae:exp_crafting_accelerator_4')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/exp_crafting_accelerator_4k')
        .itemInputs([
            '8x expandedae:exp_crafting_accelerator_2k',
            '3x gtceu:uhv_electric_motor',
            '3x megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expandedae:exp_crafting_accelerator_4k')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/exp_crafting_accelerator_512')
        .itemInputs([
            '8x expandedae:exp_crafting_accelerator_256',
            '3x gtceu:uhv_electric_motor',
            '3x megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expandedae:exp_crafting_accelerator_512')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/exp_crafting_accelerator_512k')
        .itemInputs([
            '8x expandedae:exp_crafting_accelerator_256k',
            '3x gtceu:uiv_electric_motor',
            '3x megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expandedae:exp_crafting_accelerator_512k')
        .duration(200)
        .EUt(UIV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/exp_crafting_accelerator_64')
        .itemInputs([
            '8x expandedae:exp_crafting_accelerator_32',
            '3x gtceu:uv_electric_motor',
            '3x megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expandedae:exp_crafting_accelerator_64')
        .duration(200)
        .EUt(UV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/exp_crafting_accelerator_64k')
        .itemInputs([
            '8x expandedae:exp_crafting_accelerator_32k',
            '3x gtceu:uev_electric_motor',
            '3x megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expandedae:exp_crafting_accelerator_64k')
        .duration(200)
        .EUt(UEV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/exp_crafting_accelerator_8')
        .itemInputs([
            '4x expandedae:exp_crafting_unit',
            '8x expandedae:exp_crafting_accelerator_4',
            '3x gtceu:zpm_electric_motor',
            '3x megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expandedae:exp_crafting_accelerator_8')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/exp_crafting_accelerator_8_mega')
        .itemInputs([
            '4x expandedae:exp_crafting_unit',
            '8x megacells:mega_crafting_accelerator',
            '3x gtceu:zpm_electric_motor',
            '3x megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expandedae:exp_crafting_accelerator_8')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/exp_crafting_accelerator_8k')
        .itemInputs([
            '8x expandedae:exp_crafting_accelerator_4k',
            '3x gtceu:uev_electric_motor',
            '3x megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expandedae:exp_crafting_accelerator_8k')
        .duration(200)
        .EUt(UEV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/exp_crafting_unit_mega')
        .itemInputs([
            '12x #forge:plates/naquadah_alloy',
            '3x megacells:accumulation_processor',
            '6x #gtceu:circuits/zpm',
            '4x gtceu:mega_network_casing',
            '4x megacells:mega_crafting_unit'
        ])
        .itemOutputs('4x expandedae:exp_crafting_unit')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/exp_dual_storage_cell_housing')
        .itemInputs([
            '4x ae2:item_cell_housing',
            '4x ae2:fluid_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x expandedae:dual_cell_housing')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/exp_dual_storage_cell_mega_housing')
        .itemInputs([
            '4x megacells:mega_item_cell_housing',
            '4x megacells:mega_fluid_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expandedae:mega_dual_cell_housing')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/exp_energy_cell_mega')
        .itemInputs([
            '16x megacells:mega_energy_cell',
            '6x gtceu:lapotronic_energy_orb_cluster',
            '12x #forge:plates/naquadah_alloy',
            '3x gtceu:zpm_field_generator',
            '3x megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 1728')
        .itemOutputs('4x expandedae:exp_energy_cell')
        .duration(400)
        .EUt(ZPM);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/exp_io_port_ext')
        .itemInputs([
            '12x #forge:plates/rhodium_plated_palladium',
            '3x gtceu:luv_conveyor_module',
            '8x expandedae:greater_accel_card',
            '4x expatternprovider:ex_io_port',
            '3x gtceu:luv_electric_motor'
        ])
        .itemOutputs('4x expandedae:exp_io_port')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/exp_pattern_provider')
        .itemInputs([
            '8x #expatternprovider:extended_pattern_provider',
            '12x #forge:plates/tungsten_steel',
            '3x gtceu:iv_robot_arm',
            '6x #gtceu:circuits/iv',
            '4x ae2:capacity_card'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expandedae:exp_pattern_provider')
        .duration(400)
        .EUt(IV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expandedae/giga_pattern_provider')
        .itemInputs([
            '16x expandedae:exp_pattern_provider',
            '12x #forge:plates/rhodium_plated_palladium',
            '3x gtceu:luv_robot_arm',
            '6x #gtceu:circuits/luv',
            '4x ae2:capacity_card'
        ])
        .inputFluids('#forge:soldering_alloy 1728')
        .itemOutputs('4x expandedae:giga_pattern_provider')
        .duration(400)
        .EUt(LuV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/assembler_matrix_frame')
        .itemInputs([
            '4x gtceu:network_casing',
            '12x #forge:plates/stainless_steel',
            '6x #forge:plates/energetic_alloy',
            '6x ae2:engineering_processor'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x expatternprovider:assembler_matrix_frame')
        .duration(600)
        .EUt(HV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/assembler_matrix_wall')
        .itemInputs([
            '4x gtceu:network_casing',
            '12x #forge:plates/stainless_steel',
            '6x #forge:plates/energetic_alloy',
            '6x ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x expatternprovider:assembler_matrix_wall')
        .duration(600)
        .EUt(HV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/active_formation_plane')
        .itemInputs([
            '4x ae2:formation_plane',
            '4x ae2:export_bus',
            '3x gtceu:ev_electric_piston',
            '3x ae2:engineering_processor'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x expatternprovider:active_formation_plane')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/assembler_matrix_crafter')
        .itemInputs([
            '8x expatternprovider:assembler_matrix_wall',
            '8x expatternprovider:ex_molecular_assembler',
            '6x gtceu:ev_robot_arm',
            '12x #forge:plates/vibrant_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 1728')
        .itemOutputs('8x expatternprovider:assembler_matrix_crafter')
        .duration(600)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/assembler_matrix_glass')
        .itemInputs([
            '4x gtceu:network_casing',
            '16x ae2:quartz_glass',
            '6x #forge:plates/energetic_alloy',
            '6x ae2:logic_processor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('8x expatternprovider:assembler_matrix_glass')
        .duration(600)
        .EUt(HV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/assembler_matrix_pattern')
        .itemInputs([
            '8x expatternprovider:assembler_matrix_wall',
            '8x #expatternprovider:extended_pattern_provider',
            '6x gtceu:ev_emitter',
            '12x #forge:plates/vibrant_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 1728')
        .itemOutputs('8x expatternprovider:assembler_matrix_pattern')
        .duration(600)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/assembler_matrix_speed')
        .itemInputs([
            '8x expatternprovider:assembler_matrix_wall',
            '16x ae2:speed_card',
            '6x gtceu:ev_electric_motor',
            '12x #forge:plates/vibrant_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 1728')
        .itemOutputs('8x expatternprovider:assembler_matrix_speed')
        .duration(600)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/ebus_in')
        .itemInputs([
            '32x ae2:import_bus',
            '8x ae2:speed_card',
            '3x gtceu:ev_conveyor_module',
            '3x ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expatternprovider:ex_import_bus_part')
        .duration(400)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/ebus_out')
        .itemInputs([
            '32x ae2:export_bus',
            '8x ae2:speed_card',
            '3x gtceu:ev_conveyor_module',
            '3x ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expatternprovider:ex_export_bus_part')
        .duration(400)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/ei')
        .itemInputs([
            '16x #ae2:interface',
            '12x #forge:plates/vibrant_alloy',
            '3x gtceu:ev_conveyor_module',
            '6x #gtceu:circuits/ev',
            '4x ae2:capacity_card'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expatternprovider:ex_interface')
        .duration(400)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/epa')
        .itemInputs([
            '4x ae2:pattern_access_terminal',
            '6x ae2:logic_processor',
            '3x gtceu:ev_sensor',
            '4x minecraft:redstone_lamp'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x expatternprovider:ex_pattern_access_part')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/epp')
        .itemInputs([
            '16x #ae2:pattern_provider',
            '12x #forge:plates/vibrant_alloy',
            '3x gtceu:ev_robot_arm',
            '6x #gtceu:circuits/ev',
            '4x ae2:capacity_card'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expatternprovider:ex_pattern_provider')
        .duration(400)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/ex_crafting_terminal')
        .itemInputs([
            '4x ae2:crafting_terminal',
            '3x gtceu:ev_robot_arm',
            '4x minecraft:anvil',
            '4x minecraft:smithing_table',
            '4x minecraft:stonecutter',
            '3x ae2:engineering_processor'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x expatternprovider:ex_crafting_terminal')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/ex_drive')
        .itemInputs([
            '8x ae2:drive',
            '12x #forge:plates/vibrant_alloy',
            '3x gtceu:ev_field_generator',
            '6x #gtceu:circuits/ev',
            '4x ae2:capacity_card'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expatternprovider:ex_drive')
        .duration(400)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/ex_emc_export_bus')
        .itemInputs([
            '4x appliede:emc_export_bus',
            '4x expatternprovider:ex_export_bus_part',
            '3x gtceu:uv_conveyor_module',
            '3x #forge:plates/red_matter'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expatternprovider:ex_emc_export_bus_part')
        .duration(400)
        .EUt(UV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/ex_emc_import_bus')
        .itemInputs([
            '4x appliede:emc_import_bus',
            '4x expatternprovider:ex_import_bus_part',
            '3x gtceu:uv_conveyor_module',
            '3x #forge:plates/red_matter'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expatternprovider:ex_emc_import_bus_part')
        .duration(400)
        .EUt(UV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/ex_emc_interface')
        .itemInputs([
            '12x #forge:plates/darmstadtium',
            '3x gtceu:uv_conveyor_module',
            '6x #forge:plates/red_matter',
            '4x #appliede:emc_interface',
            '4x #expatternprovider:extended_interface'
        ])
        .itemOutputs('4x expatternprovider:ex_emc_interface')
        .duration(200)
        .EUt(UV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/ex_io_port')
        .itemInputs([
            '4x ae2:io_port',
            '16x ae2:speed_card',
            '12x #forge:plates/vibrant_alloy',
            '3x gtceu:ev_conveyor_module',
            '6x #gtceu:circuits/ev',
            '3x ae2:engineering_processor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expatternprovider:ex_io_port')
        .duration(400)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/ex_molecular_assembler')
        .itemInputs([
            '32x ae2:molecular_assembler',
            '12x #forge:plates/vibrant_alloy',
            '3x gtceu:ev_robot_arm',
            '6x #gtceu:circuits/ev',
            '3x ae2:engineering_processor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expatternprovider:ex_molecular_assembler')
        .duration(400)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/ingredient_buffer')
        .itemInputs([
            '12x #forge:plates/vibrant_alloy',
            '3x gtceu:ev_electric_pump',
            '8x ae2:quartz_glass',
            '4x gtceu:network_casing',
            '4x ae2:cell_component_1k'
        ])
        .itemOutputs('4x expatternprovider:ingredient_buffer')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/mod_export_bus')
        .itemInputs([
            '4x ae2:export_bus',
            '4x gtceu:item_filter',
            '3x gtceu:ev_sensor',
            '3x ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x expatternprovider:mod_export_bus')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/mod_storage_bus')
        .itemInputs([
            '4x ae2:storage_bus',
            '4x gtceu:item_filter',
            '3x gtceu:ev_sensor',
            '3x ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x expatternprovider:mod_storage_bus')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/oversize_interface')
        .itemInputs([
            '12x #forge:plates/tungsten_steel',
            '3x gtceu:iv_field_generator',
            '8x expatternprovider:ingredient_buffer',
            '4x #expatternprovider:extended_interface',
            '3x #gtceu:circuits/iv'
        ])
        .itemOutputs('4x expatternprovider:oversize_interface')
        .duration(200)
        .EUt(IV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/pre_bus')
        .itemInputs([
            '4x expatternprovider:ex_export_bus_part',
            '3x gtceu:ev_sensor',
            '6x ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x expatternprovider:precise_export_bus')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/precise_storage_bus')
        .itemInputs([
            '4x ae2:storage_bus',
            '3x gtceu:ev_sensor',
            '6x ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x expatternprovider:precise_storage_bus')
        .circuit(1)
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/tag_export_bus')
        .itemInputs([
            '4x ae2:export_bus',
            '4x gtceu:item_tag_filter',
            '3x gtceu:ev_sensor',
            '3x ae2:logic_processor'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x expatternprovider:tag_export_bus')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/tag_storage_bus')
        .itemInputs([
            '4x ae2:storage_bus',
            '4x gtceu:item_tag_filter',
            '3x gtceu:ev_sensor',
            '3x ae2:logic_processor'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x expatternprovider:tag_storage_bus')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/threshold_export_bus')
        .itemInputs([
            '4x ae2:export_bus',
            '4x ae2:level_emitter',
            '3x gtceu:ev_sensor',
            '3x ae2:logic_processor'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x expatternprovider:threshold_export_bus')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/threshold_level_emitter')
        .itemInputs([
            '4x ae2:level_emitter',
            '3x gtceu:ev_sensor',
            '8x minecraft:redstone_torch',
            '3x ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x expatternprovider:threshold_level_emitter')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/wireless_connector')
        .itemInputs([
            '6x gtceu:zpm_emitter',
            '3x #forge:plates/naquadah_alloy',
            '6x #gtceu:circuits/zpm',
            '4x gtceu:dimensional_casing',
            '6x #forge:plates/lumium',
            '3x gtceu:betavoltaic_microcell'
        ])
        .itemOutputs('8x expatternprovider:wireless_connect')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/expatternprovider/wireless_hub')
        .itemInputs([
            '32x expatternprovider:wireless_connect',
            '12x #forge:plates/naquadah_alloy',
            '3x gtceu:zpm_field_generator',
            '3x gtceu:zpm_sensor',
            '6x gtceu:betavoltaic_microcell'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x expatternprovider:wireless_hub')
        .duration(400)
        .EUt(ZPM);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/megacells/mega_network_casing')
        .itemInputs([
            '4x gtceu:network_casing',
            '12x #forge:ingots/sky_steel',
            '6x megacells:accumulation_processor',
            '6x #gtceu:circuits/luv',
            '3x gtceu:luv_emitter',
            '3x gtceu:luv_sensor',
            '6x #forge:plates/rhodium_plated_palladium'
        ])
        .inputFluids('#forge:soldering_alloy 1728')
        .itemOutputs('4x gtceu:mega_network_casing')
        .duration(600)
        .EUt(LuV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/megacells/cells/mega_chemical_cell_housing')
        .itemInputs([
            '8x ae2:quartz_vibrant_glass',
            '6x #forge:ingots/sky_steel',
            '9x #forge:plates/osmium',
            '12x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x megacells:mega_chemical_cell_housing')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/megacells/cells/mega_fluid_cell_housing')
        .itemInputs([
            '8x ae2:quartz_vibrant_glass',
            '6x #forge:ingots/sky_steel',
            '9x #forge:plates/copper',
            '12x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x megacells:mega_fluid_cell_housing')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/megacells/cells/mega_item_cell_housing')
        .itemInputs([
            '8x ae2:quartz_vibrant_glass',
            '6x #forge:ingots/sky_steel',
            '9x #forge:plates/rhodium_plated_palladium',
            '12x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x megacells:mega_item_cell_housing')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/megacells/cells/mega_mana_cell_housing')
        .itemInputs([
            '8x ae2:quartz_vibrant_glass',
            '6x #forge:ingots/sky_steel',
            '9x #forge:plates/terrasteel',
            '12x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x megacells:mega_mana_cell_housing')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/megacells/16m_crafting_storage')
        .itemInputs([
            '4x megacells:mega_crafting_unit',
            '4x megacells:cell_component_16m',
            '12x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x megacells:16m_crafting_storage')
        .duration(200)
        .EUt(UV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/megacells/1m_crafting_storage')
        .itemInputs([
            '4x megacells:mega_crafting_unit',
            '4x megacells:cell_component_1m',
            '12x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x megacells:1m_crafting_storage')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/megacells/256m_crafting_storage')
        .itemInputs([
            '4x megacells:mega_crafting_unit',
            '4x megacells:cell_component_256m',
            '12x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x megacells:256m_crafting_storage')
        .duration(200)
        .EUt(UEV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/megacells/4m_crafting_storage')
        .itemInputs([
            '4x megacells:mega_crafting_unit',
            '4x megacells:cell_component_4m',
            '12x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x megacells:4m_crafting_storage')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/megacells/64m_crafting_storage')
        .itemInputs([
            '4x megacells:mega_crafting_unit',
            '4x megacells:cell_component_64m',
            '12x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x megacells:64m_crafting_storage')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/megacells/mega_crafting_accelerator')
        .itemInputs([
            '4x megacells:mega_crafting_unit',
            '6x gtceu:luv_electric_motor',
            '16x ae2:crafting_accelerator',
            '3x megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x megacells:mega_crafting_accelerator')
        .circuit(2)
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/megacells/mega_crafting_monitor')
        .itemInputs([
            '4x megacells:mega_crafting_unit',
            '4x gtceu:computer_monitor_cover',
            '4x ae2:storage_monitor'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x megacells:mega_crafting_monitor')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/megacells/mega_crafting_unit')
        .itemInputs([
            '12x #forge:plates/rhodium_plated_palladium',
            '3x megacells:accumulation_processor',
            '6x #gtceu:circuits/luv',
            '4x gtceu:mega_network_casing',
            '4x ae2:crafting_unit'
        ])
        .itemOutputs('4x megacells:mega_crafting_unit')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/megacells/mega_energy_cell')
        .itemInputs([
            '16x ae2:dense_energy_cell',
            '6x gtceu:lapotronic_energy_orb',
            '4x gtceu:mega_network_casing',
            '12x #forge:plates/rhodium_plated_palladium',
            '3x gtceu:luv_field_generator'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x megacells:mega_energy_cell')
        .duration(400)
        .EUt(LuV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/megacells/cell_dock')
        .itemInputs([
            '4x gtceu:mega_network_casing',
            '6x gtceu:luv_conveyor_module',
            '6x megacells:accumulation_processor',
            '16x ae2:fluix_glass_cable'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('16x megacells:cell_dock')
        .duration(400)
        .EUt(LuV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/megacells/mega_emc_interface')
        .itemInputs([
            '12x #forge:plates/darmstadtium',
            '3x gtceu:uv_conveyor_module',
            '6x #forge:plates/red_matter',
            '4x #appliede:emc_interface',
            '4x #megacells:mega_interface'
        ])
        .itemOutputs('4x megacells:mega_emc_interface')
        .duration(200)
        .EUt(UV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/megacells/mega_interface')
        .itemInputs([
            '12x #forge:plates/vibrant_alloy',
            '3x gtceu:ev_conveyor_module',
            '8x #ae2:interface',
            '4x gtceu:network_casing',
            '3x #gtceu:circuits/ev'
        ])
        .itemOutputs('4x megacells:mega_interface')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.me_fabricator('gregification:me_fabricator/megacells/mega_pattern_provider')
        .itemInputs([
            '12x #forge:plates/vibrant_alloy',
            '3x gtceu:ev_robot_arm',
            '8x #ae2:pattern_provider',
            '4x gtceu:network_casing',
            '3x #gtceu:circuits/ev'
        ])
        .itemOutputs('4x megacells:mega_pattern_provider')
        .duration(200)
        .EUt(EV);
})
