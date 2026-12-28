// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const evDuration = 300
    const ivDuration = 400
    const luvDuration = 600

	const addAssembler = (itemsIn, fluidIn, itemsOut, eu, duration) => {		
		
		const outputID = itemsOut.replace(/[^a-z0-9]/gi, '_');		
		let recipe = allthemods.recipes.gtceu.assembler(`allthemods:assembler/${outputID}`)
			.itemInputs(itemsIn)
			.itemOutputs(itemsOut)
			.duration(duration)
			.EUt(eu);		
		if (fluidIn) { 
			recipe.inputFluids(fluidIn); 
		}
	};
	
	//router casing
	addAssembler(
    [
        '#forge:frames/beryllium_copper',
        '4x #forge:plates/enderium',
        'gtceu:ev_emitter',
        'gtceu:ev_sensor',
        'integrateddynamics:logic_director',
        'occultism:stable_wormhole',
        '4x #forge:springs/vibrant_alloy',
        '8x #forge:screws/iesnium',
        '2x #forge:rods/hellforged'
    ],
    '#forge:polytetrafluoroethylene 144',     
    'gtceu:router_casing',
    EV,                                    
    600
	);
	
	//modular router	
	addAssembler(
		[
			'gtceu:router_casing',
			'gtceu:luv_machine_casing',           
			'4x #forge:plates/rhodium_plated_palladium',
			'2x gtceu:luv_electric_motor',
			'gtceu:iv_field_generator',
			'gtceu:betavoltaic_microcell',
			'2x pneumaticcraft:upgrade_matrix',
			'#gtceu:circuits/luv'
		],
		'#forge:polytetrafluoroethylene 144',     
		'modularrouters:modular_router',
		LuV,                                    
		600
	);

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/blank_module')
        .itemInputs([
            'gtceu:plastic_printed_circuit_board',
            'laserio:logic_chip',
            '#gtceu:circuits/ev',
            '2x #forge:plates/pulsating_alloy'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('6x modularrouters:blank_module')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/blank_upgrade')
        .itemInputs([
            'gtceu:plastic_printed_circuit_board',
            'ae2:calculation_processor',
            '#gtceu:circuits/ev',
            '2x #forge:plates/end_steel',
            '2x pneumaticcraft:upgrade_matrix'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('4x modularrouters:blank_upgrade')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/augment_core')
        .itemInputs([
            'modularrouters:blank_module',
            'modularrouters:blank_upgrade',
            'enderio:pulsating_crystal'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('4x modularrouters:augment_core')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/activator_module')
        .itemInputs([
            'modularrouters:blank_module',
            'create:deployer',
            'gtceu:ev_robot_arm'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('modularrouters:activator_module')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/detector_module')
        .itemInputs([
            'modularrouters:blank_module',
            'gtceu:advanced_item_detector_cover',
            'create:redstone_link'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('modularrouters:detector_module')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/dropper_module')
        .itemInputs([
            'modularrouters:blank_module',
            'minecraft:dropper',
            'create:smart_chute'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('modularrouters:dropper_module')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/flinger_module')
        .itemInputs([
            'modularrouters:dropper_module',
            'gtceu:ev_electric_piston',
            '4x minecraft:gunpowder'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('modularrouters:flinger_module')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/placer_module')
        .itemInputs([
            'modularrouters:blank_module',
            'projectred_expansion:deployer',
            'gtceu:ev_electric_piston'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('modularrouters:placer_module')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/void_module')
        .itemInputs([
            'modularrouters:blank_module',
            'trashcans:item_trash_can',
            '2x #forge:plates/obsidian'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('modularrouters:void_module')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/sender_module_1')
        .itemInputs([
            'modularrouters:blank_module',
            'gtceu:ev_conveyor_module',
            'create:brass_tunnel'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('modularrouters:sender_module_1')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/puller_module_1')
        .itemInputs([
            'modularrouters:blank_module',
            'gtceu:ev_conveyor_module',
            'minecraft:sticky_piston'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('modularrouters:puller_module_1')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/extruder_module_2')
        .itemInputs([
            'modularrouters:blank_module',
            'gtceu:titanium_crate',
            'create:mechanical_piston'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('modularrouters:extruder_module_2')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/bulk_item_filter')
        .itemInputs([
            'modularrouters:blank_module',
            '2x gtceu:item_filter',
            '2x #forge:plates/diamond'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('modularrouters:bulk_item_filter')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/mod_filter')
        .itemInputs([
            'modularrouters:bulk_item_filter',
            'ae2:logic_processor'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('modularrouters:mod_filter')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/tag_filter')
        .itemInputs([
            'modularrouters:bulk_item_filter',
            'gtceu:item_tag_filter'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('modularrouters:tag_filter')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/regex_filter')
        .itemInputs([
            'modularrouters:bulk_item_filter',
            'ae2:engineering_processor'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('modularrouters:regex_filter')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/inspection_filter')
        .itemInputs([
            'modularrouters:bulk_item_filter',
            'create:content_observer',
            '#forge:lenses/glass'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('modularrouters:inspection_filter')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/camouflage_upgrade')
        .itemInputs([
            'modularrouters:blank_upgrade',
            '2x create:copycat_panel',
            '#forge:dyes/red',
            '#forge:dyes/green',
            '#forge:dyes/blue'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('modularrouters:camouflage_upgrade')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/muffler_upgrade')
        .itemInputs([
            'modularrouters:blank_upgrade',
            '4x #minecraft:wool',
            '2x #forge:plates/rubber'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('4x modularrouters:muffler_upgrade')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/sync_upgrade')
        .itemInputs([
            'modularrouters:blank_upgrade',
            'minecraft:clock',
            '2x minecraft:comparator'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('16x modularrouters:sync_upgrade')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/blast_upgrade')
        .itemInputs([
            'modularrouters:blank_upgrade',
            '4x thermal:obsidian_glass',
            '4x minecraft:iron_bars'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('modularrouters:blast_upgrade')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/fluid_upgrade')
        .itemInputs([
            'modularrouters:blank_upgrade',
            'gtceu:ev_electric_pump',
            'create:fluid_tank'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('3x modularrouters:fluid_upgrade')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/security_upgrade')
        .itemInputs([
            'modularrouters:blank_upgrade',
            'gtceu:ev_sensor',
            '2x #forge:plates/titanium'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('modularrouters:security_upgrade')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/fast_pickup_augment')
        .itemInputs([
            'modularrouters:augment_core',
            'gtceu:ev_electric_motor',
            'create:propeller'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('modularrouters:fast_pickup_augment')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/pickup_delay_augment')
        .itemInputs([
            'modularrouters:augment_core',
            'create:cuckoo_clock'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('modularrouters:pickup_delay_augment')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/filter_round_robin_augment')
        .itemInputs([
            'modularrouters:augment_core',
            'create:sequenced_gearshift'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('modularrouters:filter_round_robin_augment')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/mimic_augment')
        .itemInputs([
            'modularrouters:augment_core',
            '2x create:copycat_panel',
            '2x #forge:plates/obsidian'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('modularrouters:mimic_augment')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/pushing_augment')
        .itemInputs([
            'modularrouters:augment_core',
            '2x create:mechanical_piston'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('modularrouters:pushing_augment')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/range_up_augment')
        .itemInputs([
            'modularrouters:augment_core',
            'gtceu:ev_emitter'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('4x modularrouters:range_up_augment')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/range_down_augment')
        .itemInputs([
            'modularrouters:augment_core',
            'gtceu:ev_sensor'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('4x modularrouters:range_down_augment')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/redstone_augment')
        .itemInputs([
            'modularrouters:augment_core',
            'create:redstone_link'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('modularrouters:redstone_augment')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/regulator_augment')
        .itemInputs([
            'modularrouters:augment_core',
            'gtceu:ev_fluid_regulator'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('modularrouters:regulator_augment')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/xp_vacuum_augment')
        .itemInputs([
            'modularrouters:augment_core',
            'mob_grinding_utils:tank',
            '2x minecraft:soul_sand'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('modularrouters:xp_vacuum_augment')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/sender_module_2')
        .itemInputs([
            'modularrouters:sender_module_1',
            'gtceu:iv_emitter',
            '2x #forge:plates/ender_pearl'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('modularrouters:sender_module_2')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/puller_module_2')
        .itemInputs([
            'modularrouters:puller_module_1',
            'gtceu:iv_sensor',
            '2x #forge:plates/ender_pearl'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('modularrouters:puller_module_2')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/distributor_module')
        .itemInputs([
            'modularrouters:blank_module',
            '3x modularrouters:sender_module_2',
            'gtceu:iv_robot_arm'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('modularrouters:distributor_module')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/fluid_module')
        .itemInputs([
            'modularrouters:blank_module',
            'gtceu:iv_electric_pump',
            'gtceu:fluid_filter'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('modularrouters:fluid_module')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/fluid_module_2')
        .itemInputs([
            'modularrouters:fluid_module',
            'gtceu:iv_sensor',
            '2x #forge:plates/ender_pearl'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('modularrouters:fluid_module_2')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/energy_output_module')
        .itemInputs([
            'modularrouters:blank_module',
            'gtceu:advanced_energy_detector_cover',
            '4x #gtceu:wires/double/platinum',
            '#gtceu:circuits/iv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('modularrouters:energy_output_module')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/energy_distributor_module')
        .itemInputs([
            'modularrouters:energy_output_module',
            'modularrouters:distributor_module',
            '#gtceu:circuits/iv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('modularrouters:energy_distributor_module')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/vacuum_module')
        .itemInputs([
            'modularrouters:blank_module',
            'itemcollectors:basic_collector',
            'gtceu:quantum_eye',
            '#gtceu:circuits/iv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('modularrouters:vacuum_module')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/energy_upgrade')
        .itemInputs([
            'modularrouters:blank_upgrade',
            'enderio:vibrant_crystal',
            '4x #gtceu:wires/double/platinum',
            '#gtceu:circuits/iv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('modularrouters:energy_upgrade')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/speed_upgrade')
        .itemInputs([
            'modularrouters:blank_upgrade',
            'gtceu:iv_electric_motor',
            'create:rotation_speed_controller',
            '#gtceu:circuits/iv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('3x modularrouters:speed_upgrade')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/stack_upgrade')
        .itemInputs([
            'modularrouters:blank_upgrade',
            'gtceu:iv_conveyor_module',
            'create:item_vault'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('modularrouters:stack_upgrade')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/stack_augment')
        .itemInputs([
            'modularrouters:augment_core',
            'modularrouters:stack_upgrade'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('modularrouters:stack_augment')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/sender_module_3')
        .itemInputs([
            'modularrouters:sender_module_2',
            'minecraft:ender_chest',
            'gtceu:luv_emitter',
            '#gtceu:circuits/luv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('modularrouters:sender_module_3')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:modularrouters/player_module')
        .itemInputs([
            'modularrouters:sender_module_3',
            'modularrouters:puller_module_2',
            'minecraft:wither_skeleton_skull',
            'gtceu:luv_sensor',
            '#gtceu:circuits/luv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('modularrouters:player_module')
        .duration(luvDuration)
        .EUt(LuV)
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
