// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const mvDuration = 300
    const hvDuration = 400
    const evDuration = 600
    const ivDuration = 600

    allthemods.recipes.gtceu.assembler('gregification:id/squeezer')
        .itemInputs('gtceu:hv_machine_hull', '2x gtceu:hv_electric_pump', '2x gtceu:hv_electric_piston', '4x #forge:rods/signalum', '6x #forge:foils/polyimide')
        .inputFluids('#forge:soldering_alloy 2000')
        .itemOutputs('integrateddynamics:squeezer')
        .duration(800)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:id/mechanical_squeezer')
        .itemInputs('integrateddynamics:squeezer', '4x #forge:plates/lumium', '2x integrateddynamics:energy_battery', '2x #gtceu:circuits/hv')
        .inputFluids('#forge:soldering_alloy 2000')
        .itemOutputs('integrateddynamics:mechanical_squeezer')
        .duration(800)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:id/energy_battery')
        .itemInputs('4x integrateddynamics:crystalized_menril_block', 'gtceu:hv_machine_hull','2x #gtceu:circuits/hv', '8x #forge:plates/dark_steel')
        .inputFluids('#forge:soldering_alloy 2000')
        .itemOutputs('integrateddynamics:energy_battery')
        .duration(800)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/variable')
        .itemInputs([
            '4x #forge:plates/menril',
            'immersiveengineering:circuit_board',
            '4x #forge:foils/polyethylene'
        ])
        .inputFluids('#forge:menril_resin 288')
        .itemOutputs('24x integrateddynamics:variable')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/variable_transformer_input')
        .itemInputs([
            '4x integrateddynamics:variable',
            '2x #forge:plates/menril',
            'gtceu:mv_sensor',
            '#gtceu:circuits/mv',
            '2x #forge:plates/aluminum'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('4x integrateddynamics:variable_transformer_input')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/variable_transformer_output')
        .itemInputs([
            '4x integrateddynamics:variable',
            '2x #forge:plates/menril',
            'gtceu:mv_emitter',
            '#gtceu:circuits/mv',
            '2x #forge:plates/aluminum'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('4x integrateddynamics:variable_transformer_output')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/wrench')
        .itemInputs([
            'create:wrench',
            '3x #forge:plates/menril',
            '#forge:plates/red_alloy'
        ])
        .inputFluids('#forge:menril_resin 288')
        .itemOutputs('integrateddynamics:wrench')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/labeller')
        .itemInputs([
            'create:clipboard',
            '3x #forge:plates/menril',
            '4x #forge:fine_wires/copper'
        ])
        .inputFluids('#forge:menril_resin 288')
        .itemOutputs('integrateddynamics:labeller')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/facade')
        .itemInputs([
            '2x #forge:plates/menril',
            '4x #forge:slimeballs',
            '4x #forge:foils/polyethylene'
        ])
        .inputFluids('#forge:menril_resin 288')
        .itemOutputs('32x integrateddynamics:facade')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/part_static_light_panel')
        .itemInputs([
            'integrateddynamics:variable_transformer_output',
            'create:rose_quartz_lamp',
            '4x integrateddynamics:menril_berries',
            '2x gtceu:tempered_glass'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('integrateddynamics:part_static_light_panel')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/part_dynamic_light_panel')
        .itemInputs([
            'integrateddynamics:part_static_light_panel',
            'minecraft:comparator',
            '2x #forge:plates/red_alloy'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('integrateddynamics:part_dynamic_light_panel')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/part_audio_reader')
        .itemInputs([
            'integrateddynamics:variable_transformer_input',
            '2x minecraft:note_block',
            'create:steam_whistle'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('integrateddynamics:part_audio_reader')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/part_block_reader')
        .itemInputs([
            'integrateddynamics:variable_transformer_input',
            '2x minecraft:observer',
            '#forge:lenses/glass'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('integrateddynamics:part_block_reader')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/part_entity_reader')
        .itemInputs([
            'integrateddynamics:variable_transformer_input',
            'gtceu:mv_sensor',
            '4x minecraft:spider_eye'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('integrateddynamics:part_entity_reader')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/part_extradimensional_reader')
        .itemInputs([
            'integrateddynamics:variable_transformer_input',
            '4x #forge:plates/ender_pearl',
            '2x #forge:plates/obsidian'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('integrateddynamics:part_extradimensional_reader')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/part_fluid_reader')
        .itemInputs([
            'integrateddynamics:variable_transformer_input',
            'gtceu:fluid_detector_cover',
            '2x gtceu:tempered_glass'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('integrateddynamics:part_fluid_reader')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/part_inventory_reader')
        .itemInputs([
            'integrateddynamics:variable_transformer_input',
            'gtceu:item_detector_cover',
            'create:item_vault'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('integrateddynamics:part_inventory_reader')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/part_machine_reader')
        .itemInputs([
            'integrateddynamics:variable_transformer_input',
            'gtceu:activity_detector_cover',
            'gtceu:mv_machine_casing'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('integrateddynamics:part_machine_reader')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/part_network_reader')
        .itemInputs([
            'integrateddynamics:variable_transformer_input',
            '4x integrateddynamics:cable',
            'railcraft:signal_circuit'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('integrateddynamics:part_network_reader')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/part_redstone_reader')
        .itemInputs([
            'integrateddynamics:variable_transformer_input',
            '2x minecraft:comparator',
            '2x #forge:plates/red_alloy'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('integrateddynamics:part_redstone_reader')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/part_world_reader')
        .itemInputs([
            'integrateddynamics:variable_transformer_input',
            'minecraft:clock',
            'minecraft:compass',
            'minecraft:daylight_detector'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('integrateddynamics:part_world_reader')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/part_audio_writer')
        .itemInputs([
            'integrateddynamics:variable_transformer_output',
            '2x minecraft:note_block',
            'minecraft:jukebox'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('integrateddynamics:part_audio_writer')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/part_effect_writer')
        .itemInputs([
            'integrateddynamics:variable_transformer_output',
            '2x minecraft:fire_charge',
            'minecraft:brewing_stand'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('integrateddynamics:part_effect_writer')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/part_entity_writer')
        .itemInputs([
            'integrateddynamics:variable_transformer_output',
            'gtceu:mv_emitter',
            '2x minecraft:lead'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('integrateddynamics:part_entity_writer')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/part_inventory_writer')
        .itemInputs([
            'integrateddynamics:variable_transformer_output',
            'gtceu:mv_conveyor_module',
            'create:item_vault'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('integrateddynamics:part_inventory_writer')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/part_machine_writer')
        .itemInputs([
            'integrateddynamics:variable_transformer_output',
            'gtceu:machine_controller_cover',
            'gtceu:mv_machine_casing'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('integrateddynamics:part_machine_writer')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/part_redstone_writer')
        .itemInputs([
            'integrateddynamics:variable_transformer_output',
            'create:redstone_link',
            '2x #forge:plates/red_alloy'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('integrateddynamics:part_redstone_writer')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integratedtunnels/part_interface_item')
        .itemInputs([
            '4x #forge:plates/menril',
            '2x integrateddynamics:cable',
            'create:item_vault',
            'gtceu:mv_conveyor_module'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('4x integratedtunnels:part_interface_item')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integratedtunnels/part_interface_fluid')
        .itemInputs([
            '4x #forge:plates/menril',
            '2x integrateddynamics:cable',
            'create:fluid_tank',
            'gtceu:mv_electric_pump'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('4x integratedtunnels:part_interface_fluid')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integratedtunnels/part_interface_filter_item')
        .itemInputs([
            '2x integratedtunnels:part_interface_item',
            'gtceu:item_filter'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('integratedtunnels:part_interface_filter_item')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integratedtunnels/part_interface_filter_fluid')
        .itemInputs([
            '2x integratedtunnels:part_interface_fluid',
            'gtceu:fluid_filter'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('integratedtunnels:part_interface_filter_fluid')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integratedtunnels/part_importer_item')
        .itemInputs([
            'integratedtunnels:part_interface_item',
            'integrateddynamics:variable_transformer_input',
            'create:smart_chute'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('integratedtunnels:part_importer_item')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integratedtunnels/part_exporter_item')
        .itemInputs([
            'integratedtunnels:part_interface_item',
            'integrateddynamics:variable_transformer_output',
            'create:brass_funnel'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('integratedtunnels:part_exporter_item')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integratedtunnels/part_importer_fluid')
        .itemInputs([
            'integratedtunnels:part_interface_fluid',
            'integrateddynamics:variable_transformer_input',
            'create:smart_fluid_pipe'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('integratedtunnels:part_importer_fluid')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integratedtunnels/part_exporter_fluid')
        .itemInputs([
            'integratedtunnels:part_interface_fluid',
            'integrateddynamics:variable_transformer_output',
            'create:fluid_valve'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('integratedtunnels:part_exporter_fluid')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integratedtunnels/part_interface_energy')
        .itemInputs([
            '4x #forge:plates/menril',
            '2x integrateddynamics:cable',
            'integrateddynamics:energy_battery',
            '4x #gtceu:wires/double/gold',
            '2x #forge:plates/dark_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('4x integratedtunnels:part_interface_energy')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:integratedtunnels/part_interface_filter_energy')
        .itemInputs([
            '2x integratedtunnels:part_interface_energy',
            'gtceu:energy_detector_cover',
            '#gtceu:circuits/hv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('integratedtunnels:part_interface_filter_energy')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:integratedtunnels/part_importer_energy')
        .itemInputs([
            'integratedtunnels:part_interface_energy',
            'integrateddynamics:variable_transformer_input',
            '#gtceu:circuits/hv',
            '2x #gtceu:wires/double/gold'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('integratedtunnels:part_importer_energy')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:integratedtunnels/part_exporter_energy')
        .itemInputs([
            'integratedtunnels:part_interface_energy',
            'integrateddynamics:variable_transformer_output',
            '#gtceu:circuits/hv',
            '2x #gtceu:wires/double/gold'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('integratedtunnels:part_exporter_energy')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/delay')
        .itemInputs([
            '4x integrateddynamics:variable',
            'integrateddynamics:variablestore',
            'create:cuckoo_clock',
            '#gtceu:circuits/hv',
            '2x #forge:plates/dark_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('integrateddynamics:delay')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/proxy')
        .itemInputs([
            '4x integrateddynamics:variable',
            'integrateddynamics:variablestore',
            'gtceu:hv_emitter',
            'gtceu:hv_sensor',
            '#gtceu:circuits/hv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('integrateddynamics:proxy')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/materializer')
        .itemInputs([
            '2x integrateddynamics:variable',
            '4x #forge:plates/menril',
            'gtceu:data_stick',
            'laserio:logic_chip',
            '#gtceu:circuits/hv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('integrateddynamics:materializer')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/enhancement_offset')
        .itemInputs([
            '2x integrateddynamics:variable_transformer_input',
            '2x integrateddynamics:variable_transformer_output',
            'gtceu:hv_electric_piston',
            '#forge:gears/diamond',
            '2x #forge:plates/menril'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('integrateddynamics:enhancement_offset')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/logic_director')
        .itemInputs([
            '4x integrateddynamics:crystalized_chorus_chunk',
            '4x #forge:plates/menril',
            'laserio:logic_chip',
            '2x #forge:plates/diamond'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('4x integrateddynamics:logic_director')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:integratedtunnels/part_importer_world_item')
        .itemInputs([
            'integratedtunnels:part_importer_item',
            'integrateddynamics:logic_director',
            'projectred_expansion:transposer'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('integratedtunnels:part_importer_world_item')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:integratedtunnels/part_exporter_world_item')
        .itemInputs([
            'integratedtunnels:part_exporter_item',
            'integrateddynamics:logic_director',
            'minecraft:dropper',
            'gtceu:hv_electric_piston'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('integratedtunnels:part_exporter_world_item')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:integratedtunnels/part_importer_world_fluid')
        .itemInputs([
            'integratedtunnels:part_importer_fluid',
            'integrateddynamics:logic_director',
            'create:hose_pulley'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('integratedtunnels:part_importer_world_fluid')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:integratedtunnels/part_exporter_world_fluid')
        .itemInputs([
            'integratedtunnels:part_exporter_fluid',
            'integrateddynamics:logic_director',
            'create:spout'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('integratedtunnels:part_exporter_world_fluid')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:integratedtunnels/part_importer_world_block')
        .itemInputs([
            'integratedtunnels:part_importer_item',
            'integrateddynamics:logic_director',
            'projectred_expansion:block_breaker'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('integratedtunnels:part_importer_world_block')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:integratedtunnels/part_exporter_world_block')
        .itemInputs([
            'integratedtunnels:part_exporter_item',
            'integrateddynamics:logic_director',
            'projectred_expansion:deployer'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('integratedtunnels:part_exporter_world_block')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:integratedtunnels/part_importer_world_energy')
        .itemInputs([
            'integratedtunnels:part_importer_energy',
            'integrateddynamics:logic_director',
            'gtceu:hv_sensor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('integratedtunnels:part_importer_world_energy')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:integratedtunnels/part_exporter_world_energy')
        .itemInputs([
            'integratedtunnels:part_exporter_energy',
            'integrateddynamics:logic_director',
            'gtceu:hv_emitter'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('integratedtunnels:part_exporter_world_energy')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:integratedcrafting/part_crafting_writer')
        .itemInputs([
            'integrateddynamics:variable_transformer_output',
            '2x create:mechanical_crafter',
            'gtceu:hv_emitter',
            '#gtceu:circuits/hv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('integratedcrafting:part_crafting_writer')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:integratedcrafting/part_interface_crafting')
        .itemInputs([
            'integrateddynamics:variable_transformer_input',
            'integrateddynamics:variable_transformer_output',
            '4x #forge:plates/menril',
            '2x create:mechanical_crafter',
            'gtceu:hv_robot_arm',
            '#gtceu:circuits/hv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('integratedcrafting:part_interface_crafting')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:integratedcrafting/part_interface_crafting_attuned')
        .itemInputs([
            'integratedcrafting:part_interface_crafting',
            '2x integrateddynamics:crystalized_chorus_block',
            '2x #forge:plates/emerald',
            'gtceu:ev_robot_arm',
            '#gtceu:circuits/ev'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('integratedcrafting:part_interface_crafting_attuned')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:integratedterminals/part_terminal_storage')
        .itemInputs([
            'gtceu:computer_monitor_cover',
            'integrateddynamics:variable_transformer_input',
            'integrateddynamics:variable_transformer_output',
            '2x integratedterminals:menril_glass',
            '2x #gtceu:circuits/mv',
            '4x #forge:plates/aluminum'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('integratedterminals:part_terminal_storage')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:integratedterminals/part_terminal_crafting_job')
        .itemInputs([
            'integrateddynamics:part_display_panel',
            'integratedcrafting:part_crafting_writer',
            '2x integratedterminals:menril_glass',
            '#gtceu:circuits/ev',
            '4x #forge:plates/titanium'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('integratedterminals:part_terminal_crafting_job')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:integratedterminals/terminal_storage_portable')
        .itemInputs([
            'integratedterminals:part_terminal_storage',
            'gtceu:hv_emitter',
            'gtceu:hv_sensor',
            '2x #forge:plates/menril'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('integratedterminals:terminal_storage_portable')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:integratedtunnels/part_player_simulator')
        .itemInputs([
            'integratedtunnels:part_importer_world_item',
            'integratedtunnels:part_exporter_world_item',
            'integratedtunnels:part_importer_world_block',
            'integratedtunnels:part_exporter_world_block',
            'gtceu:ev_robot_arm',
            '2x #gtceu:circuits/ev',
            '2x #forge:plates/emerald'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('integratedtunnels:part_player_simulator')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/part_connector_mono_directional')
        .itemInputs([
            '4x integrateddynamics:cable',
            'integrateddynamics:variable_transformer_input',
            'integrateddynamics:variable_transformer_output',
            'gtceu:ev_emitter',
            'gtceu:ev_sensor',
            '2x #forge:plates/ender_pearl',
            '#gtceu:circuits/ev'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('integrateddynamics:part_connector_mono_directional')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/part_connector_omni_directional')
        .itemInputs([
            'integrateddynamics:part_connector_mono_directional',
            'gtceu:router_casing',
            '2x integrateddynamics:logic_director',
            '2x gtceu:quantum_eye',
            '4x #forge:plates/enderium',
            'gtceu:iv_emitter',
            'gtceu:iv_sensor',
            '2x #gtceu:circuits/iv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('integrateddynamics:part_connector_omni_directional')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.fluid_solidifier('gregification:integrateddynamics/crystalized_chorus_block')
        .notConsumable('gtceu:block_casting_mold')
        .inputFluids('#forge:liquid_chorus 1000')
        .itemOutputs('integrateddynamics:crystalized_chorus_block')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.chemical_bath('gregification:integrateddynamics/chorus_glass')
        .itemInputs('#forge:glass/colorless')
        .inputFluids('#forge:liquid_chorus 1000')
        .itemOutputs('integratedterminals:chorus_glass')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.custom({
        type: 'integrateddynamics:squeezer',
        item: 'integrateddynamics:menril_log',
        result: {
            fluid: { fluid: 'integrateddynamics:menril_resin', amount: 576 }
        }
    }).id('gregification:integrateddynamics/squeezer/menril_log')

    allthemods.custom({
        type: 'integrateddynamics:squeezer',
        item: 'integrateddynamics:menril_planks',
        result: {
            fluid: { fluid: 'integrateddynamics:menril_resin', amount: 144 }
        }
    }).id('gregification:integrateddynamics/squeezer/menril_planks')

    allthemods.recipes.gtceu.alloy_smelter('gregification:integrateddynamics/menril_glass')
        .itemInputs([
            'gtceu:tempered_glass',
            '2x #forge:plates/menril'
        ])
        .itemOutputs('integratedterminals:menril_glass')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.centrifuge('gregification:integrateddynamics/menril_log_separation')
        .itemInputs('integrateddynamics:menril_log')
        .itemOutputs('2x integrateddynamics:crystalized_menril_chunk')
        .chancedOutput('integrateddynamics:crystalized_menril_chunk', 6400, 0)
        .chancedOutput('gtceu:plant_ball', 4000, 0)
        .chancedOutput('gtceu:carbon_dust', 3000, 0)
        .chancedOutput('gtceu:wood_dust', 3000, 0)
        .outputFluids('gtceu:methane 60')
        .duration(200)
        .EUt(MV)

    allthemods.custom({
        type: 'integrateddynamics:mechanical_squeezer',
        item: 'integrateddynamics:menril_log',
        result: {
            fluid: { fluid: 'integrateddynamics:menril_resin', amount: 576 },
            items: [
                { item: { item: 'integrateddynamics:crystalized_menril_chunk', count: 2 } },
                { item: 'integrateddynamics:crystalized_menril_chunk', chance: 0.5 },
                { item: 'integrateddynamics:crystalized_menril_chunk', chance: 0.5 }
            ]
        },
        duration: 15
    }).id('gregification:integrateddynamics/mechanical_squeezer/menril_log')

    allthemods.custom({
        type: 'integrateddynamics:mechanical_squeezer',
        item: 'integrateddynamics:menril_planks',
        result: {
            fluid: { fluid: 'integrateddynamics:menril_resin', amount: 144 },
            items: [
                { item: 'integrateddynamics:crystalized_menril_chunk' }
            ]
        },
        duration: 15
    }).id('gregification:integrateddynamics/mechanical_squeezer/menril_planks')
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
