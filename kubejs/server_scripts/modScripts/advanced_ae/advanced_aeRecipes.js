// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const addImplosion = (itemsIn, itemOut, blast, duration, eu, rID) => {
        const explosives = [
            { id: 'industrial_tnt', item: 'gtceu:industrial_tnt', count: 1 },
            { id: 'dynamite', item: 'gtceu:dynamite', count: 2 },
            { id: 'tnt', item: 'minecraft:tnt', count: 4 },
            { id: 'powderbarrel', item: 'gtceu:powderbarrel', count: 8 }
        ];
        explosives.forEach(explosive => {
            allthemods.recipes.gtceu.implosion_compressor(`${rID}_${explosive.id}`)
                .itemInputs(itemsIn.concat([`${explosive.count * blast}x ${explosive.item}`]))
                .itemOutputs(itemOut)
                .duration(duration)
                .EUt(eu);
        });
    };

    allthemods.shaped('advanced_ae:small_adv_pattern_provider', [
        'SHS',
        'LNL',
        'SRS'
    ], {
        S: '#forge:plates/signalum',
        H: 'gtceu:hv_emitter',
        R: 'gtceu:hv_sensor',
        L: '#forge:plates/hellforged',
        N: 'ae2:pattern_provider'
    }).id('gregification:advanced_ae/smalladvpatpro')

    allthemods.shaped('advanced_ae:adv_pattern_provider', [
        'SHS',
        'LNL',
        'SRS'
    ], {
        S: '#forge:plates/signalum',
        H: 'gtceu:hv_emitter',
        R: 'gtceu:hv_sensor',
        L: '#forge:plates/hellforged',
        N: '#expatternprovider:extended_pattern_provider'
    }).id('gregification:advanced_ae/eaeadvpatpro')

    allthemods.recipes.gtceu.macerator('gregification:advanced_ae/macerator/macerate_shattered_singularity')
        .itemInputs('advanced_ae:shattered_singularity')
        .itemOutputs('advanced_ae:quantum_infused_dust')
        .duration(80)
        .EUt(ULV);

    allthemods.recipes.gtceu.forming_press('gregification:advanced_ae/forming_press/printed_quantum_circuit')
        .notConsumable('advanced_ae:quantum_processor_press')
        .itemInputs('advanced_ae:quantum_alloy')
        .itemOutputs('advanced_ae:printed_quantum_processor')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.forming_press('gregification:advanced_ae/forming_press/universal/printed_quantum_circuit')
        .notConsumable('kubejs:universal_addon_press')
        .itemInputs('advanced_ae:quantum_alloy')
        .itemOutputs('advanced_ae:printed_quantum_processor')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.forming_press('gregification:advanced_ae/forming_press/ultimate_universal/printed_quantum_circuit')
        .notConsumable('kubejs:ultimate_universal_press')
        .itemInputs('advanced_ae:quantum_alloy')
        .itemOutputs('advanced_ae:printed_quantum_processor')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.forming_press('gregification:advanced_ae/forming_press/quantum_circuit')
        .itemInputs([
            'advanced_ae:printed_quantum_processor',
            'minecraft:redstone',
            'ae2:printed_silicon'
        ])
        .itemOutputs('advanced_ae:quantum_processor')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:advanced_ae/circuit_assembler/4x_quantum_processor')
        .itemInputs([
            'gtceu:highly_advanced_soc',
            'advanced_ae:printed_quantum_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('4x advanced_ae:quantum_processor')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/advanced_io_bus')
        .itemInputs([
            'advanced_ae:import_export_bus_part',
            'advanced_ae:stock_export_bus_part',
            '4x ae2:speed_card',
            '2x advanced_ae:quantum_processor',
            'gtceu:uhv_conveyor_module'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('advanced_ae:advanced_io_bus_part')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/advpartenc')
        .itemInputs([
            'ae2:engineering_processor',
            'gtceu:hv_emitter',
            '2x #forge:plates/hellforged',
            '2x ae2:charged_certus_quartz_crystal'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('advanced_ae:adv_pattern_encoder')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/attack_speed_card')
        .itemInputs([
            'advanced_ae:quantum_upgrade_base',
            '2x gtceu:uhv_electric_motor',
            '4x ae2:speed_card'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('advanced_ae:attack_speed_card')
        .circuit(1)
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/auto_feed_card')
        .itemInputs([
            'advanced_ae:quantum_upgrade_base',
            'gtceu:uhv_robot_arm',
            'minecraft:enchanted_golden_apple',
            '4x minecraft:golden_carrot',
            '4x minecraft:glistering_melon_slice'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('advanced_ae:auto_feeding_card')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/auto_stock_card')
        .itemInputs([
            'advanced_ae:quantum_upgrade_base',
            'gtceu:uhv_conveyor_module',
            'ae2:wireless_access_point',
            '2x minecraft:shulker_box'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('advanced_ae:auto_stock_card')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/evasion_card')
        .itemInputs([
            'advanced_ae:quantum_upgrade_base',
            'gtceu:uhv_sensor',
            '2x ae2:speed_card',
            '4x minecraft:rabbit_hide'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('advanced_ae:evasion_card')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/flight_card')
        .itemInputs([
            'advanced_ae:quantum_upgrade_base',
            'gtceu:uhv_field_generator',
            'minecraft:elytra',
            '4x minecraft:feather'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('advanced_ae:flight_card')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/flight_drift_card')
        .itemInputs([
            'advanced_ae:quantum_upgrade_base',
            'gtceu:uhv_sensor',
            'minecraft:recovery_compass',
            'minecraft:lodestone'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('advanced_ae:flight_drift_card')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/hp_buffer_card')
        .itemInputs([
            'advanced_ae:quantum_upgrade_base',
            'gtceu:uhv_field_generator',
            'minecraft:totem_of_undying',
            'ae2:portable_item_cell_64k'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('advanced_ae:hp_buffer_card')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/import_export_bus')
        .itemInputs([
            'ae2:import_bus',
            'ae2:export_bus',
            'gtceu:luv_conveyor_module',
            'ae2:logic_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('advanced_ae:import_export_bus_part')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/jump_height_card')
        .itemInputs([
            'advanced_ae:quantum_upgrade_base',
            'gtceu:uhv_electric_piston',
            '4x minecraft:blaze_powder',
            'minecraft:end_crystal'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('advanced_ae:jump_height_card')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/largeappupgrade')
        .itemInputs([
            'expatternprovider:pattern_provider_upgrade',
            '2x #forge:plates/signalum',
            '#forge:plates/hellforged'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('advanced_ae:adv_pattern_provider_capacity_upgrade')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/lava_immunity_card')
        .itemInputs([
            'advanced_ae:quantum_upgrade_base',
            'gtceu:uhv_field_generator',
            'minecraft:totem_of_undying',
            '2x minecraft:lava_bucket'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('advanced_ae:lava_immunity_card')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/luck_card')
        .itemInputs([
            'advanced_ae:quantum_upgrade_base',
            'gtceu:uhv_sensor',
            '4x minecraft:rabbit_foot',
            '#forge:plates/nether_star'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('advanced_ae:luck_card')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/magnet_card')
        .itemInputs([
            'advanced_ae:quantum_upgrade_base',
            'gtceu:uhv_field_generator',
            '2x advanced_ae:quantum_alloy',
            '4x #forge:plates/iron'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('advanced_ae:magnet_card')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/night_vision_card')
        .itemInputs([
            'advanced_ae:quantum_upgrade_base',
            'gtceu:uhv_emitter',
            'minecraft:beacon',
            '2x minecraft:sea_lantern'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('advanced_ae:night_vision_card')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/pick_craft_card')
        .itemInputs([
            'advanced_ae:quantum_upgrade_base',
            'gtceu:uhv_robot_arm',
            'ae2:wireless_access_point',
            'minecraft:crafting_table'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('advanced_ae:pick_craft_card')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/portable_workbench_card')
        .itemInputs([
            'advanced_ae:quantum_upgrade_base',
            'gtceu:uhv_robot_arm',
            'ae2:wireless_access_point',
            'ae2:cell_workbench'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('advanced_ae:portable_workbench_card')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.electric_blast_furnace('gregification:advanced_ae/quantum_alloy')
        .itemInputs([
            '4x #forge:ingots/copper',
            '4x advanced_ae:shattered_singularity',
            '4x ae2:singularity'
        ])
        .inputFluids('advanced_ae:quantum_infusion_source 1000')
        .itemOutputs('advanced_ae:quantum_alloy')
        .blastFurnaceTemp(10800)
        .duration(800)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/quantum_alloy_plate')
        .itemInputs([
            '8x advanced_ae:quantum_alloy',
            '2x #forge:plates/netherite',
            '#forge:plates/nether_star'
        ])
        .inputFluids('advanced_ae:quantum_infusion_source 1000')
        .itemOutputs('advanced_ae:quantum_alloy_plate')
        .duration(600)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/quantum_base_card')
        .itemInputs([
            'advanced_ae:quantum_alloy_plate',
            '4x advanced_ae:quantum_processor',
            '2x #gtceu:circuits/uhv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('advanced_ae:quantum_upgrade_base')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/quantum_boots')
        .itemInputs([
            'minecraft:netherite_boots',
            '2x advanced_ae:quantum_alloy_plate',
            '4x advanced_ae:quantum_processor',
            'advanced_ae:quantum_storage_component',
            'ae2:wireless_access_point',
            'gtceu:uhv_field_generator'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('advanced_ae:quantum_boots')
        .duration(600)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/quantum_chest')
        .itemInputs([
            'minecraft:netherite_chestplate',
            '2x advanced_ae:quantum_alloy_plate',
            '4x advanced_ae:quantum_processor',
            'advanced_ae:quantum_storage_component',
            'ae2:wireless_access_point',
            'gtceu:uhv_field_generator'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('advanced_ae:quantum_chestplate')
        .duration(600)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/quantum_crafter_terminal')
        .itemInputs([
            'ae2:pattern_access_terminal',
            'gtceu:uhv_sensor',
            '2x advanced_ae:quantum_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('advanced_ae:quantum_crafter_terminal')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/quantum_helmet')
        .itemInputs([
            'minecraft:netherite_helmet',
            '2x advanced_ae:quantum_alloy_plate',
            '4x advanced_ae:quantum_processor',
            'advanced_ae:quantum_storage_component',
            'ae2:wireless_access_point',
            'gtceu:uhv_field_generator'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('advanced_ae:quantum_helmet')
        .duration(600)
        .EUt(UHV);

    allthemods.recipes.gtceu.mixer('gregification:advanced_ae/quantum_infusion')
        .itemInputs('advanced_ae:quantum_infused_dust')
        .inputFluids('#forge:distilled_water 4000')
        .outputFluids('advanced_ae:quantum_infusion_source 1000')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.large_chemical_reactor('gregification:advanced_ae/quantum_infusion_superfluid')
        .itemInputs('ae2:singularity', 'gtceu:quantum_star', '4x gtceu:quantum_eye')
        .inputFluids('#forge:liquid_helium 4000')
        .outputFluids('advanced_ae:quantum_infusion_source 1000')
        .duration(400)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/quantum_leggings')
        .itemInputs([
            'minecraft:netherite_leggings',
            '2x advanced_ae:quantum_alloy_plate',
            '4x advanced_ae:quantum_processor',
            'advanced_ae:quantum_storage_component',
            'ae2:wireless_access_point',
            'gtceu:uhv_field_generator'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('advanced_ae:quantum_leggings')
        .duration(600)
        .EUt(UHV);

    allthemods.recipes.gtceu.forming_press('gregification:advanced_ae/quantum_processor_press')
        .itemInputs([
            'ae2:logic_processor_press',
            'advanced_ae:shattered_singularity',
            'ae2:engineering_processor_press'
        ])
        .itemOutputs('advanced_ae:quantum_processor_press')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.forming_press('gregification:advanced_ae/quantum_processor_press_from_iron')
        .notConsumable('advanced_ae:quantum_processor_press')
        .itemInputs('4x #forge:plates/neutronium')
        .itemOutputs('advanced_ae:quantum_processor_press')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:advanced_ae/quantum_storage_component')
        .itemInputs([
            '#gtceu:wires/double/copernicium_dysprosium_alloy',
            '3x megacells:cell_component_16m',
            '2x advanced_ae:quantum_processor',
            'ae2:spatial_cell_component_2',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('advanced_ae:quantum_storage_component')
        .duration(200)
        .EUt(UHV);

    allthemods.shaped('advanced_ae:quantum_accelerator', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/neutronium',
        T: 'gtceu:uhv_electric_motor',
        S: 'advanced_ae:quantum_processor',
        N: 'advanced_ae:quantum_unit',
        B: 'advanced_ae:shattered_singularity'
    }).id('gregification:advanced_ae/quantumaccel')

    allthemods.shaped('advanced_ae:quantum_crafter', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/neutronium',
        T: 'gtceu:uhv_robot_arm',
        S: '#gtceu:circuits/uhv',
        N: 'advanced_ae:quantum_structure',
        B: 'advanced_ae:quantum_unit'
    }).id('gregification:advanced_ae/quantumcrafter')

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/quantumdataentangler')
        .itemInputs([
            '3x advanced_ae:quantum_storage_256',
            '4x #forge:plates/corrosive_etrium_alloy',
            'gtceu:uev_field_generator',
            'advanced_ae:quantum_unit',
            'advanced_ae:quantum_core'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('advanced_ae:data_entangler')
        .duration(600)
        .EUt(UEV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/quantummultithreader')
        .itemInputs([
            '4x advanced_ae:quantum_accelerator',
            '4x #forge:plates/corrosive_etrium_alloy',
            'gtceu:uev_robot_arm',
            'advanced_ae:quantum_unit',
            'advanced_ae:quantum_core'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('advanced_ae:quantum_multi_threader')
        .duration(600)
        .EUt(UEV);

    allthemods.shaped('advanced_ae:quantum_storage_128', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/neutronium',
        T: 'gtceu:uhv_field_generator',
        S: 'advanced_ae:quantum_storage_component',
        N: 'advanced_ae:quantum_unit',
        B: 'advanced_ae:shattered_singularity'
    }).id('gregification:advanced_ae/quantumstorage128')

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/quantumstorage256')
        .itemInputs([
            '2x advanced_ae:quantum_storage_128',
            'advanced_ae:quantum_unit',
            'gtceu:uhv_field_generator',
            '2x advanced_ae:shattered_singularity',
            '2x #gtceu:circuits/uhv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('advanced_ae:quantum_storage_256')
        .duration(600)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/quantumstructure')
        .itemInputs([
            '4x gtceu:network_casing',
            '4x #forge:plates/neutronium',
            '2x #gtceu:circuits/uhv',
            '4x ae2:quartz_vibrant_glass',
            '2x advanced_ae:quantum_processor'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('4x advanced_ae:quantum_structure')
        .duration(600)
        .EUt(UHV);

    allthemods.shaped('advanced_ae:quantum_unit', [
        'PCP',
        'QNQ',
        'LCL'
    ], {
        P: '#forge:plates/neutronium',
        C: 'ae2:singularity',
        Q: 'advanced_ae:quantum_processor',
        N: 'ae2:crafting_unit',
        L: '#gtceu:circuits/uhv'
    }).id('gregification:advanced_ae/quantumunit')

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/reach_card')
        .itemInputs([
            'advanced_ae:quantum_upgrade_base',
            'gtceu:uhv_emitter',
            '2x minecraft:echo_shard',
            '4x minecraft:end_rod'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('advanced_ae:reach_card')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/recharging_card')
        .itemInputs([
            'advanced_ae:quantum_upgrade_base',
            'gtceu:uhv_emitter',
            'ae2:wireless_access_point',
            'ae2:dense_energy_cell',
            '2x ae2:energy_card'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('advanced_ae:recharging_card')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/regeneration_card')
        .itemInputs([
            'advanced_ae:quantum_upgrade_base',
            'gtceu:uhv_electric_pump',
            'minecraft:cake',
            '4x minecraft:cooked_rabbit'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('advanced_ae:regeneration_card')
        .duration(400)
        .EUt(UHV);

    addImplosion(['ae2:singularity', '4x ae2:sky_dust'], '2x advanced_ae:shattered_singularity', 4, 200, UHV, 'gregification:advanced_ae/shatteredsingularity')

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/smallappupgrade')
        .itemInputs([
            '4x #forge:plates/signalum',
            'gtceu:hv_emitter',
            'gtceu:hv_sensor',
            '2x #forge:plates/hellforged'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('advanced_ae:adv_pattern_provider_upgrade')
        .circuit(1)
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/sprint_speed_card')
        .itemInputs([
            'advanced_ae:quantum_upgrade_base',
            '2x gtceu:uhv_electric_motor',
            '2x ae2:speed_card'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('advanced_ae:sprint_speed_card')
        .circuit(2)
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/step_assist_card')
        .itemInputs([
            'advanced_ae:quantum_upgrade_base',
            'gtceu:uhv_electric_piston',
            '4x advanced_ae:quantum_alloy_stairs'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('advanced_ae:step_assist_card')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/stock_export_bus')
        .itemInputs([
            'ae2:export_bus',
            'gtceu:luv_sensor',
            'ae2:calculation_processor',
            'ae2:logic_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('advanced_ae:stock_export_bus_part')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/strength_card')
        .itemInputs([
            'advanced_ae:quantum_upgrade_base',
            'gtceu:uhv_electric_piston',
            'minecraft:netherite_sword',
            'ae2:fluix_sword'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('advanced_ae:strength_card')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/swim_speed_card')
        .itemInputs([
            'advanced_ae:quantum_upgrade_base',
            'gtceu:uhv_electric_pump',
            'minecraft:heart_of_the_sea',
            '2x ae2:speed_card'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('advanced_ae:swim_speed_card')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/throughput_monitor')
        .itemInputs([
            'ae2:storage_monitor',
            'gtceu:ev_sensor',
            'ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('advanced_ae:throughput_monitor')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/throughput_monitor_configurator')
        .itemInputs([
            'ae2:speed_card',
            '2x #forge:rods/stainless_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('advanced_ae:throughput_monitor_configurator')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/walk_speed_card')
        .itemInputs([
            'advanced_ae:quantum_upgrade_base',
            'gtceu:uhv_electric_motor',
            '2x ae2:speed_card'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('advanced_ae:walk_speed_card')
        .circuit(3)
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/water_breathing_card')
        .itemInputs([
            'advanced_ae:quantum_upgrade_base',
            'gtceu:uhv_electric_pump',
            'minecraft:heart_of_the_sea',
            '4x minecraft:pufferfish'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('advanced_ae:water_breathing_card')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:advanced_ae/wireless_quantum_crafter_terminal')
        .itemInputs([
            'advanced_ae:quantum_crafter_terminal',
            'ae2:wireless_receiver',
            '2x gtceu:betavoltaic_microcell',
            '2x #forge:plates/neutronium',
            '#gtceu:circuits/uhv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('advanced_ae:wireless_quantum_crafter_terminal')
        .duration(400)
        .EUt(UHV);
})
