// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

const [ ULV, LV, MV, HV, EV, IV, LuV, ZPM, UV, UHV, UEV, UIV, UXV, OpV, MAX ] = GTValues.VA
ServerEvents.recipes(allthemods => {
    function starForge(id, duration, eu, output, item, fluid) {
		allthemods.recipes.gtceu.star_forge(id)
			.itemInputs(item)
			.inputFluids(fluid)
			.itemOutputs(output)
			.duration(duration)
			.EUt(eu)
		if(fluid = '') {
			fluid = null
		}
	} 
	// Gregstar Components with fluids
	starForge('robust_star_housing', 4000, UEV, 'kubejs:star_housing', ['allthetweaks:patrick_star', '32x #forge:double_plates/alloy_atomic', '64x #forge:screws/infinity'], ['#forge:oxygen_plasma 2880', '#forge:nitrogen_plasma 2880', '#forge:argon_plasma 2880', '#forge:helium_plasma 2880', '#forge:antimatter_plasma 2880'])
	starForge('absolute_reaction_plating', 4000, UEV, 'kubejs:absolute_reaction_plating', ['16x #forge:dense_plates/red_matter', '16x #forge:dense_plates/rheni_zirconium_alloy', '16x #forge:dense_plates/eternium', '16x #forge:dense_plates/infinity'], ['#forge:uranium_235 2880', '#forge:naquadria_awakened 2880'])
	starForge('superthermal_transference_coil', 4000, UEV, 'kubejs:superthermal_transference_coil', ['16x gtceu:uiv_voltage_coil', '16x gtceu:infinity_coil_block', '16x gtceu:lapotron_singularity'], ['#forge:einsteinium 2880', '#forge:lawrencium 2880', 'gtceu:moscovium 2880'])
	starForge('cable_of_hyperconductivity', 4000, UEV, 'kubejs:cable_of_hyperconductivity', ['8x #gtceu:wires/hex/manganese_phosphide', '8x #gtceu:wires/hex/magnesium_diboride', '8x #gtceu:wires/hex/mercury_barium_calcium_cuprate', '8x #gtceu:wires/hex/uranium_triplatinum', '8x #gtceu:wires/hex/samarium_iron_arsenic_oxide', '8x #gtceu:wires/hex/indium_tin_barium_titanium_cuprate', '8x #gtceu:wires/hex/uranium_rhodium_dinaquadide', '8x #gtceu:wires/hex/enriched_naquadah_trinium_europium_duranide', '8x #gtceu:wires/hex/ruthenium_trinium_americium_neutronate', '8x #gtceu:wires/hex/copernicium_dysprosium_alloy', '8x #gtceu:wires/hex/nihonium_bismuth_alloy'], ['#forge:styrene_butadiene_rubber 64000', 'gtceu:chaos_plastic 64000'])
	
	// star compression module
	allthemods.recipes.gtceu.star_forge('star_compression_module')
		.itemInputs(['allthetweaks:atm_star', '16x gtceu:energy_cluster', '4x gtceu:uv_transformer_16a', '64x gtceu:photonic_processor_mainframe', '16x thermal:rf_coil_creative_augment', 'advanced_ae:quantum_core'])
		.itemOutputs('kubejs:star_compression_module')
		.duration(1000)
		.EUt(ZPM)

	// Micro Universe Catalyst
	starForge('micro_universe_catalyst', 2000, UV, 'kubejs:micro_universe_catalyst', ['16x gtceu:naquadria_plate', '32x gtceu:uv_electric_piston', '8x gtceu:gravi_star'], [Fluid.of('gtceu:neutronium', 144 * 32), Fluid.of('gtceu:star_matter_plasma', 10000)])

	// Gregstar
	starForge('gregstar', 1280000, UXV, 'allthetweaks:greg_star', 
		[
			'kubejs:star_housing',
			'gtceu:nan_certificate',
			'kubejs:absolute_reaction_plating',
			'kubejs:star_compression_module',
			'kubejs:superthermal_transference_coil', 
			'kubejs:cable_of_hyperconductivity', 
			'gtceu:forty_two',
			'gtceu:curse_breaker',
			'gtceu:stabilized_tesseract',
			'gtceu:cosmic_knowledge_compendium'
		], 
		[
			
			'#forge:purest_water 100000',
			'#forge:antimatter 10000'				
			
		]
	)

	// Gregstar shards
	allthemods.recipes.gtceu.macerator('gregstar_shards')
		.itemInputs('allthetweaks:greg_star')
		.itemOutputs('5x kubejs:greg_star_shard')
		.chancedOutput(Item.of('4x kubejs:greg_star_shard'), 5000, 750)
		.chancedOutput(Item.of('3x kubejs:greg_star_shard'), 2500, 500)
		.chancedOutput(Item.of('2x kubejs:greg_star_shard'), 1250, 250)
		.duration(120)
		.EUt(ZPM)

	// Gregstar creative uses


	const starInput = 'allthetweaks:greg_star';
	const creativeFluids = [
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:polonium', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:chlorine', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:sulfuric_acid', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:hydrogen', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:oxygen', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:styrene_butadiene_rubber', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'minecraft:lava', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:lubricant', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:polytetrafluoroethylene', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:polybenzimidazole', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:ethylene', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:air', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:nether_air', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:ender_air', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:fluorine', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:sanguine_concentrate', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:soldering_alloy', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:sodium_persulfate', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:hydrochloric_acid', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:hydrofluoric_acid', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:helium', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:xenon', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:radon', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:krypton', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:neon', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:argon', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:polyethylene', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:rubber', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:silicone_rubber', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:distilled_water', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:water_stage_1', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:water_stage_2', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:water_stage_3', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:water_stage_4', eu: UIV, duration: 10000 },
		//{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:mana_essence', eu: UIV, duration: 10000 },
		//{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:source', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:corrosive', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:vengeful', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:destructive', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:demon', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:steadfast', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:aureal', eu: UIV, duration: 10000 },
		{ catalyst: ['megacells:radioactive_cell_component', 'megacells:cell_component_256m'], output: 'gtceu:oil', eu: UIV, duration: 10000 }
	]

	creativeFluids.forEach(fluid => {
		allthemods.recipes.gtceu.star_forge(`infinite_${fluid.output}`)
			.inputFluids('#forge:'+ fluid.output.split(':').pop() + ' 1024000')
			.itemInputs(fluid.catalyst)
			.itemInputs([starInput])
			.itemOutputs(Item.of('expatternprovider:infinity_cell', `{record: {"#c": "ae2:f", id: "${fluid.output}"}}`))
			.duration(fluid.duration)
			.EUt(fluid.eu)
	})


	// Other Star Forge Recipes
	allthemods.recipes.gtceu.star_forge('atm_star')
		.itemInputs(
			[
				'28x allthemodium:unobtainium_allthemodium_alloy_block',
				Item.of('allthemodium:unobtainium_vibranium_alloy_block', "{HideFlags:1,display:{Name:'[{\"translate\":\"item.atm9e.awakened_unobtainium_vibranium_alloy_block\",\"italic\":false}]'}}").enchant('minecraft:unbreaking', 1).strongNBT(),
				Item.of('allthemodium:unobtainium_vibranium_alloy_block', "{HideFlags:1,display:{Name:'[{\"translate\":\"item.atm9e.awakened_unobtainium_vibranium_alloy_block\",\"italic\":false}]'}}").enchant('minecraft:unbreaking', 1).strongNBT(),
				'allthetweaks:oblivion_shard',
				'allthetweaks:dragon_soul',
				'allthetweaks:withers_compass',
				'allthetweaks:pulsating_black_hole',
				'allthetweaks:nexium_emitter',
				'allthetweaks:patrick_star',
				'allthetweaks:dimensional_seed',
				'allthetweaks:philosophers_fuel',
				'allthetweaks:improbable_probability_device',
				'mysticalagradditions:creative_essence'				
			])
		.inputFluids(Fluid.of('gtceu:nether_star', 1574640))
		.itemOutputs('allthetweaks:atm_star')
		.chancedOutput(Item.of('allthetweaks:atm_star'), 20, 20)
		.duration(432000)
		.EUt(ULV)
	
	/*allthemods.recipes.gtceu.star_forge('atm_star_from_shards')
		.itemInputs(
			[
				'54x allthetweaks:atm_star_shard',
				'allthetweaks:patrick_star'
			])
		.itemOutputs('allthetweaks:atm_star')
		.chancedOutput(Item.of('allthetweaks:atm_star'), 20, 20)
		.duration(108000)
		.EUt(ULV)*/
	
	allthemods.recipes.gtceu.star_forge('greg_star_from_shards')
		.itemInputs(
			[
				'54x kubejs:greg_star_shard',
				'kubejs:star_housing'
			])
		.itemOutputs('allthetweaks:greg_star')
		.chancedOutput(Item.of('allthetweaks:greg_star'), 20, 20)
		.duration(108000)
		.EUt(ULV)
	
	allthemods.recipes.gtceu.star_forge('patrick_star')
		.itemInputs(
			[
				'11x minecraft:pink_concrete',
				'5x minecraft:pink_concrete_powder',
				'13x minecraft:magenta_concrete',
				'8x minecraft:magenta_concrete_powder',
				'2x minecraft:lime_concrete',
				'8x minecraft:green_concrete',
				'8x minecraft:green_concrete_powder'
			])
		.itemOutputs('allthetweaks:patrick_star')
		.chancedOutput(Item.of('allthetweaks:patrick_star'), 20, 20)
		.duration(432000)
		.EUt(ULV)
	
	// Star Forge Controller Block Recipe
	allthemods.recipes.gtceu.assembly_line('star_forge')
		.itemInputs(
			[
				'gtceu:uhv_machine_hull',
                '4x #gtceu:circuits/uhv',
				'4x gtceu:gravi_star',
				'4x gtceu:uv_field_generator',
				'64x gtceu:uhpic_chip',
				'64x gtceu:ruthenium_trinium_americium_neutronate_single_wire'
			])
		.inputFluids(
			[
				Fluid.of('gtceu:europium', 2592),
				Fluid.of('gtceu:soldering_alloy', 1152)
			])
		.itemOutputs('gtceu:star_forge')
        .stationResearch(b => b.researchStack(Item.of('gtceu:uv_field_generator')).CWUt(64).EUt(ZPM))
		.duration(2400)
		.EUt(ZPM)
	
	// Atomic Casing Recipes
	// Assembler Recipe
	allthemods.recipes.gtceu.assembler('atomic_casing')
		.itemInputs(
			[
				'gtceu:naquadah_alloy_frame',
				'6x gtceu:trinaquadalloy_plate'
			])
		.itemOutputs('2x gtceu:atomic_casing')
		.circuit(6)
		.duration(50)
		.EUt(16)
	// Shaped Crafting Grid Recipe
	allthemods.shaped('2x gtceu:atomic_casing', ['ABA', 'ACA', 'ADA'], {
		A: 'gtceu:trinaquadalloy_plate',
		B: '#forge:tools/hammers',
		C: 'gtceu:naquadah_alloy_frame',
		D: '#forge:tools/wrenches',
	  }).id('gtceu:shaped/atomic_casing')
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
