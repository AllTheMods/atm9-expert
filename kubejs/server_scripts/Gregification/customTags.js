// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.tags('fluid', allthemods => {
	// 0. Adding fluid tags
	allthemods.add('forge:ice', 'forestry:ice');
	allthemods.add('forge:diesel', 'thermal_extra:diesel');
	allthemods.add('forge:light_fuel', 'thermal:light_oil');
	allthemods.add('forge:diesel', 'gtceu:bio_diesel');
	allthemods.add('forge:bio_diesel', 'pneumaticcraft:biodiesel');
	allthemods.add('forge:bio_diesel', 'immersiveengineering:biodiesel');
	
	allthemods.add('forge:liquid_soul', ['tconstruct:liquid_soul', 'gtceu:liquid_soul']);
	allthemods.add('forge:blood', ['evilcraft:blood', 'bloodmagic:life_essence_fluid', 'gtceu:sanguine_concentrate']);
	allthemods.add('forge:meat', 'gtceu:liquid_rotten_flesh');

	allthemods.add('forge:seed_oil', ['pneumaticcraft:vegetable_oil', 'forestry:seed_oil', 'createaddition:seed_oil']);
	allthemods.add('forge:plantoil', ['gtceu:seed_oil', 'forestry:seed_oil', 'createaddition:seed_oil']);
	allthemods.add('forge:cosmic_matter', 'gtceu:primordial_cosmic_soup');

	//allthemods.add('forge:cupronickel', 'tconstruct:molten_constantan')
	allthemods.add('forge:plastic', 'pneumaticcraft:plastic')
	allthemods.add('forge:crude_oil', 'gtceu:oil')
	allthemods.add('forge:mana', 'gtceu:mana_essence');
	allthemods.add('forge:source', 'gtceu:source');
	['corrosive','vengeful','destructive','demon','steadfast'].forEach(tag => {
		allthemods.add('forge:will', `gtceu:${tag}`);
	});		

	allthemods.add('forge:mutation_fluid', ['gendustry:mutagen', 'gtceu:mutagen'])
	allthemods.add('forge:growth_medium', ['gtceu:raw_growth_medium', 'gtceu:protein_growth_medium'])
	allthemods.add('forge:lava', 'minecraft:lava')
	allthemods.add('forge:soul_lava', 'allthemodium:soul_lava')
	allthemods.add('forge:quantum_infusion_source', 'advanced_ae:quantum_infusion_source')
	allthemods.add('forge:poison', 'evilcraft:poison')
	allthemods.add('forge:liquid_dna', 'gendustry:liquid_dna')
	allthemods.add('forge:protein', 'gendustry:protein')
	allthemods.add('forge:ether_gas', 'industrialforegoing:ether_gas')
	allthemods.add('forge:menril_resin', 'integrateddynamics:menril_resin')
	allthemods.add('forge:liquid_chorus', 'integrateddynamics:liquid_chorus')
	allthemods.add('forge:etching_acid', 'pneumaticcraft:etching_acid')
	allthemods.add('forge:yeast_culture', 'pneumaticcraft:yeast_culture')

	Object.keys(global.unifiedFluidTags || {}).forEach(name => {
		allthemods.add(`forge:${name}`, global.unifiedFluidTags[name]);
	});
})

ServerEvents.tags('item', allthemods => {	
	
	['LV', 'MV', 'HV', 'EV', 'IV', 'LuV', 'ZPM', 'UV', 'UHV', 'UEV', 'UIV', 'UXV', 'OpV', 'MAX'].forEach(tier => {
        allthemods.add('gtceu:circuits', `gtceu:${tier.toLowerCase()}_universal_circuit`)
		allthemods.add(`gtceu:circuits/${tier.toLowerCase()}`, `gtceu:${tier.toLowerCase()}_universal_circuit`)
    })

	const mixedGems = [
		'almandine', 'amethyst', 'blue_topaz', 'topaz', 'green_sapphire', 'sapphire',
		'opal', 'lazurite', 'sodalite', 'spessartine', 'pyrope', 'grossular',
		'red_garnet', 'yellow_garnet', 'olivine', 'malachite', 'peridot'
	]
	mixedGems.forEach(gem => {
		['gtceu:' + gem + '_gem', 'alltheores:' + gem, 'thermal:' + gem].forEach(id => {
			if (Item.exists(id)) allthemods.add('forge:mixed_gem_material', id)
		})
	})

	allthemods.add('forge:dusts/coke', 'immersiveengineering:dust_coke')
	allthemods.add('forge:storage_blocks/etrium', 'ad_astra:etrium_block')
	allthemods.add('forge:plates/aluminium', 'alltheores:aluminum_plate')
	allthemods.add('forge:ingots/aluminium', 'alltheores:aluminum_ingot')
	allthemods.add('forge:gems/coke', 'immersiveengineering:coal_coke', 'railcraft:coal_coke')	

	allthemods.add('occultism:miner/foliot', 'occultism:miner_foliot_unspecialized')
	allthemods.add('occultism:miner/djinni', 'occultism:miner_djinni_ores')
	allthemods.add('occultism:miner/afrit', 'occultism:miner_afrit_deeps')
	allthemods.add('occultism:miner/marid', 'occultism:miner_marid_master')
	allthemods.add('occultism:miner/eldritch', 'occultism:miner_ancient_eldritch')
	allthemods.add('occultism:miners/eldritch', 'occultism:miner_ancient_eldritch')
	allthemods.add('occultism:miner/otherworld', 'occultism:miner_otherworld')
	allthemods.add('occultism:miners/otherworld', 'occultism:miner_otherworld')

	allthemods.add('forge:wax', 'forbidden_arcanus:wax')

	allthemods.add('forge:altar_runes',
		'bloodmagic:speedrune',
		'bloodmagic:sacrificerune',
		'bloodmagic:selfsacrificerune',
		'bloodmagic:dislocationrune',
		'bloodmagic:altarcapacityrune',
		'bloodmagic:bettercapacityrune',
		'bloodmagic:orbcapacityrune',
		'bloodmagic:accelerationrune',
		'bloodmagic:chargingrune'
	);

	allthemods.add('gtceu:transistors', 'pneumaticcraft:transistor')
	allthemods.add('gtceu:capacitors', 'pneumaticcraft:capacitor')
	//allthemods.add('forge:ingots/cupronickel', 'alltheores:constantan_ingot')
	//allthemods.add('forge:plates/cupronickel', 'alltheores:constantan_plate')
	//allthemods.add('forge:dusts/cupronickel', 'alltheores:constantan_dust')
	//allthemods.add('forge:nuggets/cupronickel', 'alltheores:constantan_nugget')
	//allthemods.add('forge:storage_blocks/cupronickel', 'alltheores:constantan_block')



	global.circuitFamilies.forEach(family => {
		global.circuitStages.forEach(stage => {
			allthemods.add(
				`gtceu:circuits/${global.circuitTagTier(family, stage)}`,
				`gtceu:${global.circuitItemName(family, stage)}`
			)
		})
	})

	allthemods.add('thermal:crafting/dies', 'thermal:chiller_rod_cast')

	allthemods.add('forge:dusts/flour', 'create:wheat_flour')
	allthemods.add('forge:dusts/flour', 'create:wheat_flour')
	allthemods.add('forge:dusts/flour', 'enderio:flour')
	allthemods.add('forge:dusts/flour', 'gtceu:wheat_dust')

	allthemods.add('minecraft:saplings', 'gtceu:rubber_sapling')
	allthemods.add('forge:saplings', 'gtceu:rubber_sapling')
	allthemods.add('industrialforegoing:plant_sower_allow', 'gtceu:rubber_sapling')
	allthemods.add('industrialforegoing:hydroponic_bed_whitelist', 'gtceu:rubber_sapling')
	allthemods.add('gtceu:phenolic_circuit_board', 'immersiveengineering:plate_duroplast')
	allthemods.add('forge:ingots/red_alloy', 'enderio:redstone_alloy_ingot');
	allthemods.add('forge:ingots/redstone_alloy', 'gtceu:red_alloy_ingot');

	allthemods.add('forge:ingots/alfsteel', 'mythicbotany:alfsteel_ingot');
	allthemods.add('forge:ingots/gaia', 'botania:gaia_ingot');
	allthemods.add('forge:ingots/pink_slime', 'industrialforegoing:pink_slime_ingot');
	allthemods.add('forge:ingots/plastic', 'industrialforegoing:plastic');
	allthemods.add('forge:ferrognetic', 'forbidden_arcanus:ferrognetic_mixture');
	allthemods.add('forge:dusts/ferrognetic', 'forbidden_arcanus:ferrognetic_mixture');

	allthemods.add('forge:ingots/alloy_infused', 'mekanism:alloy_infused');
	allthemods.add('forge:ingots/alloy_reinforced', 'mekanism:alloy_reinforced');
	allthemods.add('forge:ingots/alloy_atomic', 'mekanism:alloy_atomic');

	allthemods.remove('forge:ingots/compressed_iron', 'minecraft:iron_ingot')

	allthemods.add('forge:drones', [
        'pneumaticcraft:drone',
        'pneumaticcraft:collector_drone',
        'pneumaticcraft:guard_drone',
        'pneumaticcraft:harvesting_drone',
        'pneumaticcraft:logistics_drone'
    ]);
	
})


ServerEvents.tags('block', allthemods => {
	allthemods.add('minecraft:saplings', 'gtceu:rubber_sapling')
	allthemods.add('forge:saplings', 'gtceu:rubber_sapling')
	allthemods.add('bloodmagic:crystal_clusters', 'allthemodium:allthemodium_block')
	allthemods.add('bloodmagic:crystal_clusters', 'kubejs:allthemodium_crystal_cluster')
	
	allthemods.add('forge:mineable/wrench', '#gtceu:casings')
	allthemods.add('forge:storage_blocks/etrium', 'ad_astra:etrium_block')
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
