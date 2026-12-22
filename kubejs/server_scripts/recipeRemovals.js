// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
// priority: -1000
//@ts-check
//search:removal
ServerEvents.tags('block', event => {
    event.get('mekanism:cardboard_blacklist')
        .add('#forge:mod_id/waystones');
});

ServerEvents.tags('block_entity_type', event => {
    event.get('mekanism:cardboard_blacklist')
        .add('#forge:mod_id/waystones');
});

ServerEvents.recipes(allthemods => {

    allthemods.remove({ id: /^productivebees:bee_produce\/chemlib\/.*/ })
    allthemods.remove({ id: /^productivebees:bee_breeding\/chemlib\/.*/ })
    allthemods.remove({ id: /^productivebees:bee_conversion\/chemlib\/.*/ })
    allthemods.remove({ id: 'productivebees:bee_conversion/gtceu/realgar_bee' })
    allthemods.remove({ id: 'productivebees:bee_conversion/gtceu/neutronium_bee' })
    allthemods.remove({ id: 'productivebees:bee_conversion/reactors/graphite_bee' })
    allthemods.remove({ id: 'productivebees:bee_conversion/gems/lepidolite_bee' })
    allthemods.remove({ id: 'productivebees:bee_conversion/create_enchantment_industry/hyper_experience_bee' })
    allthemods.remove({ id: 'productivebees:bee_produce/create_enchantment_industry/hyper_experience_bee' })
    allthemods.remove({ id: /^gcteu:.*_bee$/ })
    allthemods.remove({ type: 'productivebees:bee_breeding', not: { id: /^productivebees:bee_breeding\/(cupid|dye|farmer|lumber|quarry|rancher)_bee$/ } })
    allthemods.remove({ type: 'productivebees:bee_conversion', not: { id: /^productivebees:bee_conversion\/(collector|creeper|hoarder)_bee$/ } })
    allthemods.remove({ id: /^productivebees:item_conversion\/reactors\/.*_bee$/ })
    allthemods.remove({ id: /^productivebees:powah\/.*_bee$/ })
    allthemods.remove({ id: /^productivebees:item_conversion\/(ad_astra\/cheese|fluxnetworks\/flux|enderio\/infinity)_bee$/ })
    allthemods.remove({ id: 'gtceu:elements/bee_combine_neodymium' })
    allthemods.remove({ id: 'gtceu:elements/bee_dissolve_astatine' })


    /*allthemods.forEachRecipe({ type: 'productivebees:centrifuge' }, recipe => {        
        console.error(recipe.json);
        console.error(String(recipe.id));    
    });*/

    allthemods.remove({ output: /^ironjetpacks:.*/ })


    let removeSmelting = [];
    let smeltMaterials = ['soul_infused', 'shellite', 'twinite', 'dragonsteel', 'abyssal']
    smeltMaterials.forEach(function (mat) {
        removeSmelting.push(`thermal_extra:smelting/${mat}_ingot_from_dust_smelting`);
        removeSmelting.push(`thermal_extra:smelting/${mat}_ingot_from_dust_blasting`);
        removeSmelting.push(`enderio:smelting/thermal_extra/smelting/${mat}_ingot_from_dust_smelting`);
        removeSmelting.push(`thermal_extra:machine/smelter/${mat}_ingot_from_dust`);
    });
    const smeltingRemovals = removeSmelting.map(recipeId => ({ id: recipeId }));
    allthemods.remove(smeltingRemovals);

    let beeRemoves = [];
    let removeColored = [];

    let beeMaterials = [];/*
        'arsenic', 'gallium', 'hafnium', 'chromium', 'samarium', 'lanthanum', 'lutetium',
        'iodine', 'magnesium', 'manganese', 'mercury', 'niobium', 'protactinium',
        'nitrogen', 'scandium', 'tantalum', 'tellurium', 'thallium', 'titanium',
        'redstone', 'francium', 'astatine', 'gadolinium'
    ];*/


    let gemMaterials = [
        'diamond', 'emerald', 'lapis', 'coal', 'crystalline',
        'amethyst', 'apatite', 'fluorine', 'green_sapphire', 'malachite',
        'opal', 'ruby', 'sapphire', 'cinnabar'
    ];

    let otherMaterials = [
        'fossilised'
    ];

    beeMaterials.forEach(function (mat) {
        beeRemoves.push('productivebees:centrifuge/chemlib/honeycomb_' + mat);
        beeRemoves.push('productivebees:centrifuge/chemlib/honeycomb_' + mat + '_block');
    });

    gemMaterials.forEach(function (mat) {
        beeRemoves.push('productivebees:centrifuge/gem/honeycomb_' + mat);
        beeRemoves.push('productivebees:centrifuge/gem/honeycomb_' + mat + '_block');
    });

    otherMaterials.forEach(function (mat) {
        beeRemoves.push('productivebees:centrifuge/honeycomb_' + mat);
        beeRemoves.push('productivebees:centrifuge/honeycomb_' + mat + '_block');
    });

    const mekTiers = ['basic', 'advanced', 'elite', 'ultimate'];
    mekTiers.forEach(function (tier) {
        beeRemoves.push(`mekanism:transmitter/universal_cable/${tier}`);
        beeRemoves.push(`mekanism:transmitter/mechanical_pipe/${tier}`);
        beeRemoves.push(`mekanism:transmitter/logistical_transporter/${tier}`);
        beeRemoves.push(`mekanism:transmitter/pressurized_tube/${tier}`);
        beeRemoves.push(`mekanism:transmitter/thermodynamic_conductor/${tier}`);
    });
    const beeRemovals = beeRemoves.map(recipeId => ({ id: recipeId }));
    allthemods.remove(beeRemovals);

    const metalRods = ['aluminum', 'iridium', 'lead', 'nickel', 'osmium', 'platinum', 'silver', 'tin', 'uranium', 'zinc', 'steel', 'invar', 'electrum', 'bronze', 'iron', 'gold', 'diamond', 'copper', 'enderium', 'lumium', 'signalum', 'constantan', 'brass', 'allthemodium', 'vibranium', 'unobtainium']
    let rodRemoval = [];
    metalRods.forEach(function (mat) {
        rodRemoval.push(`thermal_extra:crafting/${mat}_rod`);
        rodRemoval.push(`immersiveengineering:crafting/stick_${mat}`);
        rodRemoval.push(`ad_astra:${mat}_rod`);
    });
    allthemods.remove(rodRemoval);


    let tinkerRemovals = [];
    let tinkerMats = ['allthemodium', 'vibranium', 'unobtainium'];
    let tinkerItem = ['pick', 'axe', 'shovel', 'hoe', 'sword', 'helmet', 'chestplate', 'leggings', 'boots'];
    tinkerMats.forEach(function (mat) {
        tinkerItem.forEach(function (item) {
            tinkerRemovals.push(`allthemodium:smeltery/melting/salvage/${mat}/${mat}_from_${item}`);
        });
    });
    allthemods.remove(tinkerRemovals);
    
    

    const colors = ['white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray', 'light_gray', 'cyan', 'purple', 'blue', 'brown', 'green', 'red', 'black'];
    colors.forEach(function (color) {
        removeColored.push(`botanypots:botanypots/crafting/${color}_terracotta_botany_pot`);
        removeColored.push(`botanypots:botanypots/crafting/${color}_terracotta_compact_hopper_botany_pot`);
        removeColored.push(`botanypots:botanypots/crafting/${color}_terracotta_hopper_botany_pot`);
        removeColored.push(`botanypots:botanypots/crafting/${color}_concrete_botany_pot`);
        removeColored.push(`botanypots:botanypots/crafting/${color}_concrete_compact_hopper_botany_pot`);
        removeColored.push(`botanypots:botanypots/crafting/${color}_concrete_hopper_botany_pot`);
        removeColored.push(`botanypots:botanypots/crafting/${color}_glazed_terracotta_botany_pot`);
        removeColored.push(`botanypots:botanypots/crafting/${color}_glazed_terracotta_compact_hopper_botany_pot`);
        removeColored.push(`botanypots:botanypots/crafting/${color}_glazed_terracotta_hopper_botany_pot`);
    });
    removeColored.push('botanypots:botanypots/crafting/terracotta_botany_pot');
    removeColored.push('botanypots:botanypots/crafting/terracotta_compact_hopper_botany_pot');
    removeColored.push('botanypots:botanypots/crafting/terracotta_hopper_botany_pot');

    const solidified = ['ingot', 'block', 'nugget', 'plate', 'gear'];
    const solidifierRemovals = [];

    ['bohrium', 'rutherfordium', 'dubnium', 'seaborgium', 'hassium', 'meitnerium', 'lawrencium', 'flerovium',
        'curium', 'technetium', 'californium', 'berkelium'].forEach(el => {
            solidified.forEach(form => {
                solidifierRemovals.push({ type: 'gtceu:fluid_solidifier', output: `gtceu:${el}_${form}` });
            });
            solidifierRemovals.push({ type: 'gtceu:fluid_solidifier', output: `gtceu:small_${el}_gear` });
        });
    allthemods.remove(solidifierRemovals);

    allthemods.remove({ mod: 'terralith' });
    allthemods.remove({ id: /^sophisticatedstorage:(oak|spruce|birch|jungle|acacia|dark_oak|mangrove|cherry|bamboo|crimson|warped|generic)_(chest|barrel|limited_barrel_[1-4])(_from_.*)?$/ });


    allthemods.remove({ type: 'forestry:fabricator' })
    allthemods.remove({ type: 'forestry:fabricator_smelting' })
    
    const mysticalIngotRemovals = [
        'mysticalagriculture:inferium_ingot',
        'mysticalagriculture:prosperity_ingot',
        'mysticalagriculture:tertium_ingot',
        'mysticalagriculture:imperium_ingot',
        'mysticalagriculture:prudentium_ingot',
        'mysticalagriculture:soulium_ingot',
        'mysticalagriculture:supremium_ingot',        
        'mysticalagradditions:insanium_ingot',
        'mysticalexpansion:divinium_ingot_recipe',
        'mysticalexpansion:etherium_ingot_recipe',
        'mysticalexpansion:extremium_ingot_recipe',
        'mysticalagriculture:inferium_gemstone',
        'mysticalagriculture:prudentium_gemstone',
        'mysticalagriculture:tertium_gemstone',
        'mysticalagriculture:imperium_gemstone',
        'mysticalagriculture:supremium_gemstone',
        'mysticalagradditions:insanium_gemstone',
        'mysticalexpansion:divinium_gemstone_recipe',
        'mysticalexpansion:etherium_gemstone_recipe',
        'mysticalexpansion:extremium_gemstone_recipe',
        'mysticalagriculture:prosperity_gemstone',
        'mysticalagriculture:soulium_gemstone',
        'mysticalagriculture:prosperity_seed_base',
        'mysticalagriculture:soulium_seed_base',
        'gtceu:extractor/extract_soulium_dust',
        'mysticalagriculture:awakened_supremium_ingot',
        'mysticalagriculture:awakened_supremium_gemstone',
    ]

    allthemods.remove(mysticalIngotRemovals.map(recipeId => ({ id: recipeId })));


    const forestryRemovals=[
        'forestry:moistener', 'forestry:bottler', 'forestry:burn_barrel', 'forestry:rainmaker',
        'forestry:squeezer/mulch', 'forestry:squeezer/fruit/papaya', 'forestry:squeezer/fruit/lemon',
        'forestry:squeezer/fruit/dates', 'forestry:squeezer/fruit/cherry', 'forestry:squeezer/fruit/feijoa',
        'forestry:squeezer/fruit/plum', 'forestry:squeezer/fruit/pear', 'forestry:squeezer/fruit/orange',
        'forestry:fermenter/potato', 'forestry:fermenter/potato_honey', 'forestry:fermenter/potato_juice',
        'forestry:fermenter/wheat', 'forestry:fermenter/wheat_honey',  'forestry:fermenter/wheat_juice',
        'forestry:fermenter/cactus', 'forestry:fermenter/cactus_honey', 'forestry:fermenter/cactus_juice',
        'forestry:fermenter/mushroom', 'forestry:fermenter/mushroom_honey',  'forestry:fermenter/mushroom_juice',
        'forestry:fermenter/sapling', 'forestry:fermenter/sapling_honey',  'forestry:fermenter/sapling_juice',
        'forestry:fermenter/sugar_cane', 'forestry:fermenter/sugar_cane_honey', 'forestry:fermenter/sugar_cane_juice',
        'forestry:still/ethanol', 'forestry:fabricator', 'forestry:carpenter', 'forestry:fermenter', 'forestry:still',
        'gendustry:mutagen/glowstone_dust','gendustry:mutagen/redstone_block','gendustry:mutagen/redstone','gendustry:mutagen/glowstone',
        'forestry:bog_earth_bucket', 'forestry:bog_earth_refractory', 'forestry:bog_earth_wax_capsule',
        'forestry:bog_earth_can', 'forestry:carpenter/bog_earth', 'forestry:bituminous_peat', 'forestry:carpenter/impregnated_casing',
        'forestry:sturdy_machine', 'forestry:centrifuge', 'forestry:carpenter/circuits/basic',
        'forestry:alveary_swarmer', 'forestry:alveary_fan', 'forestry:alveary_heater', 'forestry:alveary_plain',
        'forestry:alveary_hygro', 'forestry:alveary_stabiliser', 'forestry:alveary_sieve',
        'forestry:carpenter/circuits/enhanced', 'forestry:carpenter/circuits/refined', 'forestry:carpenter/circuits/intricate',

        'productivebees:mysticalagriculture/inferium_bee',
        'productivebees:mysticalagriculture/prudentium_bee',
        'productivebees:mysticalagriculture/tertium_bee',
        'productivebees:mysticalagriculture/imperium_bee',
        'productivebees:mysticalagriculture/supremium_bee',
        'productivebees:mysticalagriculture/awakened_supremium_bee',
        'productivebees:mysticalagriculture/insanium_bee',

        'mobees:osmium_from_bits_mekanism', 'mobees:zinc_from_bits_create', 'mobees:certus_from_bits_ae2',
        'mobees:cobalt_from_bits_tconstruct', 'mobees:apatite_from_bits', 'mobees:tin_from_bits',
        'mobees:netherite_scrap_from_bits', 'mobees:gold_ingot_from_bits', 'mobees:aluminum_from_bits_immersiveengineering',
        'mobees:lead_from_bits_gtceu', 'mobees:silver_from_bits_immersiveengineering', 'mobees:coal_from_bits',
        'mobees:nickel_from_bits_gtceu', 'mobees:yellorium_from_bits_bigreactors', 'mobees:copper_ingot_from_bits',
        'mobees:iron_ingot_from_bits', 'mobees:alveary_mutator', 'mobees:lead_from_bits_mekanism',
        'forestry:farm_plain_stone_brick', 'forestry:farm_plain_mossy_stone_brick', 'forestry:farm_plain_cracked_stone_brick',
        'forestry:farm_plain_brick', 'forestry:farm_plain_cut_sandstone', 'forestry:farm_plain_sandstone_chiseled',
        'forestry:farm_plain_brick_nether', 'forestry:farm_plain_brick_chiseled', 'forestry:farm_plain_quartz',
        'forestry:farm_plain_quartz_chiseled', 'forestry:farm_plain_quartz_lines',

        'forestry:farm_gearbox_stone_brick', 'forestry:farm_gearbox_mossy_stone_brick', 'forestry:farm_gearbox_cracked_stone_brick',
        'forestry:farm_gearbox_brick', 'forestry:farm_gearbox_cut_sandstone', 'forestry:farm_gearbox_sandstone_chiseled',
        'forestry:farm_gearbox_brick_nether', 'forestry:farm_gearbox_brick_chiseled', 'forestry:farm_gearbox_quartz',
        'forestry:farm_gearbox_quartz_chiseled', 'forestry:farm_gearbox_quartz_lines',

        'forestry:farm_hatch_stone_brick', 'forestry:farm_hatch_mossy_stone_brick', 'forestry:farm_hatch_cracked_stone_brick',
        'forestry:farm_hatch_brick', 'forestry:farm_hatch_cut_sandstone', 'forestry:farm_hatch_sandstone_chiseled',
        'forestry:farm_hatch_brick_nether', 'forestry:farm_hatch_brick_chiseled', 'forestry:farm_hatch_quartz',
        'forestry:farm_hatch_quartz_chiseled', 'forestry:farm_hatch_quartz_lines',

        'forestry:farm_valve_stone_brick', 'forestry:farm_valve_mossy_stone_brick', 'forestry:farm_valve_cracked_stone_brick',
        'forestry:farm_valve_brick', 'forestry:farm_valve_cut_sandstone', 'forestry:farm_valve_sandstone_chiseled',
        'forestry:farm_valve_brick_nether', 'forestry:farm_valve_brick_chiseled', 'forestry:farm_valve_quartz',
        'forestry:farm_valve_quartz_chiseled', 'forestry:farm_valve_quartz_lines',

        'forestry:farm_control_stone_brick', 'forestry:farm_control_mossy_stone_brick', 'forestry:farm_control_cracked_stone_brick',
        'forestry:farm_control_brick', 'forestry:farm_control_cut_sandstone', 'forestry:farm_control_sandstone_chiseled',
        'forestry:farm_control_brick_nether', 'forestry:farm_control_brick_chiseled', 'forestry:farm_control_quartz',
        'forestry:farm_control_quartz_chiseled', 'forestry:farm_control_quartz_lines',
        'forestry:apiary', 'forestry:bee_house', 'forestry:carpenter/portable_analyzer', 'forestry:carpenter/soldering_iron',

        'gendustry:mutatron', 'gendustry:advanced_mutatron', 'gendustry:industrial_apiary',
        'gendustry:imprinter', 'gendustry:replicator', 'gendustry:sampler',
        'gendustry:protein_liquefier', 'gendustry:mutagen_producer', 'gendustry:genetic_transposer',
        'gendustry:dna_extractor',
        'gendustry:power_module', 'gendustry:genetics_processor', 'gendustry:environmental_processor', 'gendustry:climate_control_module', 
        'gendustry:receptacle', 'gendustry:labware', 'gendustry:upgrade_frame', 'gendustry:elite_upgrade_frame', 'gendustry:blank_gene_sample', 
        'gendustry:blank_genetic_template', 'gendustry:pollen_kit', 'gendustry:automation_upgrade', 'gendustry:cooler_upgrade', 
        'gendustry:dryer_upgrade', 'gendustry:heater_upgrade', 'gendustry:humidifier_upgrade', 'gendustry:immutable_upgrade', 
        'gendustry:lifespan_upgrade', 'gendustry:lighting_upgrade', 'gendustry:nether_upgrade', 'gendustry:pollination_upgrade', 
        'gendustry:productivity_upgrade', 'gendustry:scrubber_upgrade', 'gendustry:sieve_upgrade', 'gendustry:sky_upgrade', 
        'gendustry:stabilizer_upgrade', 'gendustry:territory_upgrade', 'gendustry:weatherproof_upgrade',
        'gendustry:activity_simulator_elite_upgrade', 'gendustry:fertility_elite_upgrade', 'gendustry:mutation_elite_upgrade', 
        'gendustry:productivity_elite_upgrade', 'gendustry:territory_elite_upgrade', 'gendustry:youth_elite_upgrade'
    ]

    const moreRemovals = [
        'create:splashing/mekanism/crushed_raw_osmium',
        
        'gtceu:fluid_solidifier/solidify_soulium_small_gear',
        'gtceu:fluid_solidifier/solidify_soulium_gear',
        'gtceu:fluid_solidifier/solidify_soulium_to_ingot',
        'gtceu:fluid_solidifier/solidify_soulium_to_plate',
        'gtceu:fluid_solidifier/solidify_soulium_to_nugget',

        'gtceu:fluid_solidifier/solidify_prosperity_to_plate',
        'gtceu:fluid_solidifier/solidify_prosperity_gear',
        'gtceu:fluid_solidifier/solidify_prosperity_small_gear',
        'gtceu:fluid_solidifier/solidify_prosperity_to_ingot',
        'gtceu:fluid_solidifier/solidify_prosperity_to_nugget',
        'create:crushing/netherrack', 'gtceu:extractor/ink_dye', 'justdirethings:time_wand', 'gtceu:chemical_reactor/sodium_bisulfate_from_hydroxide',
        'gtceu:electrolyzer/water_electrolysis', 'gtceu:electrolyzer/decomposition_electrolyzing_zinc_sulfate', 'gtceu:electrolyzer/decomposition_electrolyzing_sodium_sulfate',
        'forestry:amber', 'forestry:resource_storage_amber', 'megacells:crafting/radioactive_cell_component',
        'gtceu:assembly_line/energy_hatch_uhv',
        'mekanism:processing/osmium/ingot/from_ore_smelting',
        'mekanism:processing/osmium/ingot/from_raw_smelting',
        'create:smelting/ingot_osmium_compat_mekanism',

        'create:blasting/ingot_osmium_compat_mekanism',
        'mekanism:processing/osmium/ingot/from_dust_blasting',
        'mekanism:processing/osmium/ingot/from_raw_blasting',
        'alltheores:osmium_ingot_from_ore_blasting',

        'enderio:smelting/mekanism/processing/osmium/ingot/from_ore_smelting',
        'enderio:smelting/mekanism/processing/osmium/ingot/from_raw_smelting',
        'enderio:smelting/create/smelting/ingot_osmium_compat_mekanism',

        'alltheores:mek_processing/iridium/ingot/from_dust_blasting',
        'alltheores:iridium_ingot_from_ore_blasting',
        'alltheores:iridium_ingot_from_raw_blasting',

        'alltheores:iridium_ingot_from_raw',
        'alltheores:iridium_ingot_from_dust',
        'alltheores:iridium_ingot_from_ore',

        'enderio:smelting/alltheores/iridium_ingot_from_raw',
        'enderio:smelting/alltheores/iridium_ingot_from_ore',
        'enderio:smelting/alltheores/iridium_ingot_from_dust',

        'tombstone:book_of_recycling',
        'mekanism:antiprotonic_nucleosynthesizer', 'mekanism:pigment_extractor', 'mekanism:resistive_heater', 'mekanism:control_circuit/basic',        
        'mekanism:processing/refined_obsidian/dust/from_obsidian_dust', 'mekanism:control_circuit/advanced', 'mekanism:control_circuit/elite', 'mekanism:control_circuit/ultimate',
        'mekanism:metallurgic_infusing/alloy/infused', 'mekanism:metallurgic_infusing/alloy/reinforced', 'mekanism:metallurgic_infusing/alloy/atomic',
        'mekanism:infusion_conversion/redstone/from_block', 'mekanism:infusion_conversion/redstone/from_enriched', 'mekanism:infusion_conversion/redstone/from_dust', 'mekanism:enriching/enriched/redstone',
        'mekanism:infusion_conversion/diamond/from_dust', 'mekanism:infusion_conversion/diamond/from_enriched', 'mekanism:enriching/enriched/diamond',
        'mekanism:infusion_conversion/refined_obsidian/from_dust', 'mekanism:infusion_conversion/refined_obsidian/from_enriched', 'mekanism:enriching/enriched/refined_obsidian',
        'irons_spellbooks:alchemist_cauldron/brew_uncommon_ink', 'productivebees:honey_treat_from_block',
        'irons_spellbooks:alchemist_cauldron/brew_rare_ink', 'productivebees:honey_treat',
        'irons_spellbooks:alchemist_cauldron/brew_epic_ink', 'gtceu:extractor/extract_germanium_dust',
        'irons_spellbooks:alchemist_cauldron/brew_legendary_ink', 
        'gtceu:fluid_solidifier/solidify_pink_slime_to_ingot', 'productivebees:bottler/honey_treat',
        'allthemodium:smeltery/melting/allthemodium_from_ore', 'allthemodium:smeltery/melting/vibranium_from_ore', 'allthemodium:smeltery/melting/unobtainium_from_ore',
        'tconstruct:common/glass/vanilla/beacon', 'mekanism:storage_blocks/salt', 'thermal:compat/mekanism/press_mek_salt_packing',
        'advanced_ae:quartzcrystal', 'immersiveengineering:crafting/treated_wood_horizontal',
        'alltheores:aluminum_ingot_from_ore_blasting', 'immersiveengineering:blueprint/component_iron', 'immersiveengineering:blueprint/component_steel',
        'immersiveengineering:smelting/ingot_aluminum_from_blasting3',  'immersiveengineering:smelting/ingot_aluminum3',  'immersiveengineering:smelting/ingot_aluminum',
        'create:blasting/aluminum_ingot_from_crushed', 'create:smelting/aluminum_ingot_from_crushed',        
        'create:smelting/ingot_aluminum_compat_immersiveengineering', 'create:blasting/ingot_aluminum_compat_immersiveengineering', 'create:splashing/immersiveengineering/crushed_raw_aluminum',
        'enderio:smelting/create/smelting/ingot_aluminum_compat_immersiveengineering', 'enderio:smelting/immersiveengineering/smelting/ingot_aluminum', 'enderio:smelting/immersiveengineering/smelting/ingot_aluminum3',        
        'tconstruct:smeltery/casting/metal/aluminum/ingot_gold_cast', 'tconstruct:smeltery/melting/metal/aluminum/ore_singular',              
        'tconstruct:smeltery/melting/metal/aluminum/raw', 'tconstruct:smeltery/melting/metal/aluminum/raw_block',
        


        'tconstruct:smeltery/casting/ender/eye', 'productivebees:nests/beehive', 'sophisticatedstorage:basic_tier_upgrade', 'bloodmagic:blood_altar',
        'projecte:red_alchemical_bag', 'projecte:low_covalence_dust', 'projecte:medium_covalence_dust', 'projecte:high_covalence_dust',
        'alltheores:mek_processing/aluminum/ingot/from_dust_blasting', 'tconstruct:smeltery/melting/metal/aluminum/dust',
        'alltheores:smelting_dust/aluminum_ingot', 'enderio:smelting/alltheores/smelting_dust/aluminum_ingot',
        'thermal:energy_duct_4', 'thermal:fluid_duct_4', 'thermal:fluid_duct_windowed_4',
        'thermal:energy_limiter_attachment_2', 'thermal:filter_attachment_2', 'thermal:servo_attachment_2', 'thermal:turbo_servo_attachment_2',
        'minecraft:white_carpet', 'minecraft:orange_carpet', 'minecraft:magenta_carpet', 'minecraft:light_blue_carpet',
        'minecraft:yellow_carpet', 'minecraft:lime_carpet', 'minecraft:pink_carpet', 'minecraft:gray_carpet',
        'minecraft:light_gray_carpet', 'minecraft:cyan_carpet', 'minecraft:purple_carpet', 'minecraft:blue_carpet',
        'minecraft:brown_carpet', 'minecraft:green_carpet', 'minecraft:red_carpet', 'minecraft:black_carpet',
        'ironfurnaces:furnaces/iron_furnace', 'ironfurnaces:furnaces/iron_furnace2', 'ironfurnaces:furnaces/gold_furnace', 'ironfurnaces:furnaces/gold_furnace2',
        'ironfurnaces:furnaces/diamond_furnace', 'ironfurnaces:furnaces/emerald_furnace', 'ironfurnaces:furnaces/obsidian_furnace',
        'ironfurnaces:furnaces/obsidian_furnace2', 'ironfurnaces:furnaces/crystal_furnace', 'ironfurnaces:furnaces/netherite_furnace',
        'ironfurnaces:furnaces/copper_furnace', 'ironfurnaces:furnaces/silver_furnace', 'ironfurnaces:furnaces/silver_furnace2',
        'ironfurnaces:furnaces/allthemodium_furnace', 'ironfurnaces:furnaces/vibranium_furnace', 'ironfurnaces:furnaces/unobtainium_furnace',
        'ironfurnaces:upgrades/upgrade_iron', 'ironfurnaces:upgrades/upgrade_gold', 'ironfurnaces:upgrades/upgrade_diamond',
        'ironfurnaces:upgrades/upgrade_emerald', 'ironfurnaces:upgrades/upgrade_obsidian', 'ironfurnaces:upgrades/upgrade_crystal',
        'ironfurnaces:upgrades/upgrade_netherite', 'ironfurnaces:upgrades/upgrade_copper', 'ironfurnaces:upgrades/upgrade_silver',
        'ironfurnaces:upgrades/upgrade_obsidian2', 'ironfurnaces:upgrades/upgrade_iron2', 'ironfurnaces:upgrades/upgrade_gold2',
        'ironfurnaces:upgrades/upgrade_silver2', 'ironfurnaces:upgrades/upgrade_allthemodium', 'ironfurnaces:upgrades/upgrade_vibranium',
        'ironfurnaces:upgrades/upgrade_unobtainium', 'ironfurnaces:augments/augment_factory', 'ironfurnaces:augments/augment_generator',
        'ironfurnaces:augments/augment_speed', 'ironfurnaces:augments/augment_fuel', 'ars_nouveau:novice_spell_book', 'ars_nouveau:apprentice_spell_book_upgrade',
        'ars_nouveau:archmage_spell_book_upgrade',

        'gtceu:extractor/extract_atm_star_shard', 'gtceu:bender/bend_mica_insulator_ingot_to_foil',
        'tconstruct:smeltery/casting/scorched/foundry_controller', 'terralith:piston_alt',
        'artifacts:eternal_steak_furnace', 'artifacts:eternal_steak_smoker', 'artifacts:eternal_steak_campfire', 'enderio:smelting/artifacts/eternal_steak_furnace',
        'cookingforblockheads:sink', 'evilcraft:crafting/eternal_water', 'tconstruct:common/basalt_blast_furnace',
        'tconstruct:smeltery/melting/metal/iron/chain_boots',
        'tconstruct:smeltery/melting/metal/iron/chain_chestplate',
        'tconstruct:smeltery/melting/metal/iron/chain_leggings',
        'tconstruct:smeltery/melting/metal/iron/chain_helmet',
        'mekanism:processing/bronze/ingot/from_nuggets', 'bloodmagic:sacrificial_dagger',
        'projecte:alchemical_coal', 'projecte:conversions/mobius_fuel_to_alchemical_coal',
        'projecte:mobius_fuel', 'projecte:conversions/aeternalis_fuel_to_mobius_fuel',
        'projecte:aeternalis_fuel', 'projecte:conversions/mobius_fuel_to_alchemical_coal',

        'silentgear:blueprint_paper', 'mekanism:atmstarshard/atm_star_shard', 'imersiveengineering:atmstarshard/atm_star_shard',
        'silentgear:template_board', 'forbidden_arcanus:dark_nether_star',
        'alltheores:aluminum_gear', 'alltheores:iridium_gear', 'thermal:parts/lead_gear', 'railcraft:lead_gear',
        'thermal:parts/nickel_gear', 'railcraft:nickel_gear', 'alltheores:osmium_gear', 'alltheores:platinum_gear', 'thermal:parts/silver_gear',
        'railcraft:silver_gear', 'railcraft:tin_gear', 'forestry:gear_tin', 'alltheores:uranium_gear', 'railcraft:zinc_gear', 'alltheores:zinc_gear',
        'railcraft:steel_gear', 'thermal:parts/steel_gear',
        'thermal:parts/invar_gear', 'railcraft:invar_gear', 'thermal:parts/electrum_gear', 'railcraft:bronze_gear', 'forestry:gear_bronze',
        'railcraft:iron_gear', 'forestry:gear_iron', 'industrialforegoing:iron_gear', 'enderio:iron_gear', 'industrialforegoing:gold_gear',
        'thermal:parts/gold_gear', 'railcraft:gold_gear', 'thermal:parts/diamond_gear', 'industrialforegoing:diamond_gear',
        'railcraft:copper_gear', 'forestry:gear_copper', 'thermal:parts/enderium_gear', 'thermal:parts/lumium_gear', 'thermal:parts/signalum_gear', 'thermal:parts/constantan_gear',
        'railcraft:brass_gear', 'alltheores:brass_gear', 'allthemodium:allthemodium_gear', 'allthemodium:vibranium_gear', 'allthemodium:unobtainium_gear',
        'sophisticatedbackpacks:backpack', 'create:crafting/kinetics/mechanical_drill',
        'productivetrees:sawmill', 'ae2:network/crafting/patterns_blank',
        'create:mixing/andesite_alloy', 'create:mixing/andesite_alloy_from_zinc',
        'tconstruct:compat/create/andesite_alloy_iron', 'tconstruct:compat/create/andesite_alloy_zinc',
        'itemcollectors:basic_collector', 'itemcollectors:advanced_collector',
        'mekanism:cardboard_box', 'buildinggadgets2:gadget_building', 'buildinggadgets2:gadget_exchanging',

        'buildinggadgets2:gadget_copy_paste', 'buildinggadgets2:gadget_cut_paste', 'buildinggadgets2:gadget_destruction',
        'mininggadgets:mininggadget_simple', 'mininggadgets:mininggadget_fancy', 'mininggadgets:mininggadget',
        'spatialtoolscmp:portable_spatial_storage', 'spatialtoolscmp:portable_spatial_cloner', 'spatialtoolscmp:portable_spatial_replacer', 'spatialtoolscmp:portable_spatial_piper', 'spatialtoolscmp:spatial_io_port'

    ];



    const powahRemoves = [
        'allthemodium:allthemodium_rod', 'allthemodium:vibranium_rod', 'allthemodium:unobtainium_rod',
        'forestry:resource_storage_silicon',
        'mekanism:processing/lategame/plutonium_pellet/from_reaction', 'mekanism:processing/lategame/polonium_pellet/from_reaction',
        'mekanism:processing/lategame/plutonium', 'mekanism:processing/lategame/polonium', 'mekanism:processing/uranium/reprocessing/from_plutonium',
        'create:crafting/materials/andesite_alloy', 'create:crafting/materials/andesite_alloy_from_zinc',
        'create:crafting/kinetics/steam_engine', 'create:crafting/kinetics/empty_blaze_burner',
        'ars_nouveau:source_gem_block', 'ars_nouveau:source_gem_block_2',
        'mekanism:laser_amplifier', 'mekanism:laser', 'sophisticatedstorage:controller',
        'sophisticatedstorage:stack_upgrade_omega_tier', 'sophisticatedbackpacks:stack_upgrade_omega_tier',
        'gtceu:lathe/lathe_neodymium_doped_yttrium_aluminium_garnet_plate_to_lens', 'gtceu:lathe/lathe_praseodymium_doped_yttrium_aluminium_garnet_plate_to_lens',
        'thermal_extra:machine/crystallizer/ancient_dust',
        'thermal_extra:soul_infused_dust', 'thermal_extra:shellite_dust', 'thermal_extra:twinite_dust', 'thermal_extra:dragonsteel_dust', 'thermal_extra:abyssal_dust',
        'powah:crafting/energy_cell_starter', 'powah:crafting/energy_cell_basic', 'powah:crafting/energy_cell_hardened',
        'powah:crafting/energy_cell_blazing', 'powah:crafting/energy_cell_niotic', 'powah:crafting/energy_cell_spirited',
        'powah:crafting/energy_cell_nitro', 'powah:crafting/energy_cell_basic_2',

        'powah:crafting/ender_cell_starter', 'powah:crafting/ender_cell_basic', 'powah:crafting/ender_cell_hardened',
        'powah:crafting/ender_cell_blazing', 'powah:crafting/ender_cell_niotic', 'powah:crafting/ender_cell_spirited',
        'powah:crafting/ender_cell_nitro',

        'powah:crafting/ender_gate_starter', 'powah:crafting/ender_gate_basic', 'powah:crafting/ender_gate_hardened',
        'powah:crafting/ender_gate_blazing', 'powah:crafting/ender_gate_niotic', 'powah:crafting/ender_gate_spirited',
        'powah:crafting/ender_gate_nitro',

        'powah:crafting/cable_starter', 'powah:crafting/cable_basic', 'powah:crafting/cable_hardened',
        'powah:crafting/cable_blazing', 'powah:crafting/cable_niotic', 'powah:crafting/cable_spirited',
        'powah:crafting/cable_nitro', 'powah:crafting/cable_basic_2', 'powah:crafting/cable_hardened_2',
        'powah:crafting/cable_blazing_2', 'powah:crafting/cable_niotic_2', 'powah:crafting/cable_spirited_2',
        'powah:crafting/cable_nitro_2',

        'powah:crafting/energizing_rod_starter', 'powah:crafting/energizing_rod_basic', 'powah:crafting/energizing_rod_hardened',
        'powah:crafting/energizing_rod_blazing', 'powah:crafting/energizing_rod_niotic', 'powah:crafting/energizing_rod_spirited',
        'powah:crafting/energizing_rod_nitro',

        'powah:crafting/furnator_starter', 'powah:crafting/furnator_basic', 'powah:crafting/furnator_hardened',
        'powah:crafting/furnator_blazing', 'powah:crafting/furnator_niotic', 'powah:crafting/furnator_spirited',
        'powah:crafting/furnator_nitro',

        'powah:crafting/magmator_starter', 'powah:crafting/magmator_basic', 'powah:crafting/magmator_hardened',
        'powah:crafting/magmator_blazing', 'powah:crafting/magmator_niotic', 'powah:crafting/magmator_spirited',
        'powah:crafting/magmator_nitro',

        'powah:crafting/thermo_generator_starter', 'powah:crafting/thermo_generator_basic', 'powah:crafting/thermo_generator_hardened',
        'powah:crafting/thermo_generator_blazing', 'powah:crafting/thermo_generator_niotic', 'powah:crafting/thermo_generator_spirited',
        'powah:crafting/thermo_generator_nitro',


        'powah:crafting/solar_panel_starter', 'powah:crafting/solar_panel_basic', 'powah:crafting/solar_panel_hardened',
        'powah:crafting/solar_panel_blazing', 'powah:crafting/solar_panel_niotic', 'powah:crafting/solar_panel_spirited',
        'powah:crafting/solar_panel_nitro',

        'powah:crafting/reactor_starter', 'powah:crafting/reactor_basic', 'powah:crafting/reactor_hardened',
        'powah:crafting/reactor_blazing', 'powah:crafting/reactor_niotic', 'powah:crafting/reactor_spirited',
        'powah:crafting/reactor_nitro',

        'powah:crafting/player_tranmitter_starter', 'powah:crafting/player_tranmitter_basic', 'powah:crafting/player_tranmitter_hardened',
        'powah:crafting/player_tranmitter_blazing', 'powah:crafting/player_tranmitter_niotic', 'powah:crafting/player_tranmitter_spirited',
        'powah:crafting/player_tranmitter_nitro',

        'powah:crafting/energy_hopper_starter', 'powah:crafting/energy_hopper_basic', 'powah:crafting/energy_hopper_hardened',
        'powah:crafting/energy_hopper_blazing', 'powah:crafting/energy_hopper_niotic', 'powah:crafting/energy_hopper_spirited',
        'powah:crafting/energy_hopper_nitro',

        'powah:crafting/energy_discharger_starter', 'powah:crafting/energy_discharger_basic', 'powah:crafting/energy_discharger_hardened',
        'powah:crafting/energy_discharger_blazing', 'powah:crafting/energy_discharger_niotic', 'powah:crafting/energy_discharger_spirited',
        'powah:crafting/energy_discharger_nitro',

        'alltheores:smelting_dust/osmium_ingot',
        'enderio:smelting/alltheores/smelting_dust/osmium_ingot',
        'tconstruct:smeltery/melting/metal/osmium/dust',

        'projecte:dark_matter', 'projecte:red_matter', 'projecte:red_matter_alt'


    ]
    const globalRemoves3 = [
        'projecte:relay_mk1', 'mob_grinding_utils:recipe_entity_conveyor', 'mekanism:geiger_counter', 'mekanism:module_geiger_unit',
        'projecte:collector_mk1', 'projecte:collector_mk2', 'projecte:collector_mk3',
        'integrateddynamics:special/part_connector_omni_directional_copy', 'integrateddynamics:special/part_connector_omni_directional', 'integrateddynamics:crafting/part_connector_mono_directional',
        'draconicevolution:dislocator_pedestal', 'draconicevolution:tools/dislocator',
        'ae2:decorative/quartz_glass', 'ars_nouveau:mob_jar',
        'projecte:condenser_mk1', 'projecte:condenser_mk2', 'ars_nouveau:magebloom_fiber',
        'ars_nouveau:arcane_pedestal', 'ars_nouveau:sourcestone', 'ars_nouveau:enchanting_apparatus', 'ars_nouveau:imbuement_chamber', 'ars_nouveau:source_jar',
        'tconstruct:smeltery/seared/grout_multiple', 'tconstruct:smeltery/seared/grout',
        'integrateddynamics:crafting/squeezer', 'integrateddynamics:crafting/mechanical_squeezer', 'integrateddynamics:crafting/energy_battery',
        'integrateddynamics:crafting/cable', 'integrateddynamics:crafting/cable_rotated',
        'integrateddynamics:crafting/variablestore', 'integrateddynamics:crafting/logic_programmer',

        'simplemagnets:basic_demagnetization_coil', 'simplemagnets:advanced_demagnetization_coil', 'simplemagnets:basicmagnet', 'simplemagnets:advancedmagnet',
        // --- Mob Grinding Utils ---
        'mob_grinding_utils:recipe_fan', 'mob_grinding_utils:recipe_saw_upgrade_looting', 'mob_grinding_utils:recipe_saw_upgrade_sharpness',
        'mob_grinding_utils:recipe_fan_upgrade_height', 'mob_grinding_utils:recipe_fan_upgrade_width', 'mob_grinding_utils:recipe_fan_upgrade_speed',
        'mob_grinding_utils:recipe_saw_upgrade_beheading',

        // --- Misc Utilities & Villagers ---
        'enderchests:ender_pouch', 'enderchests:ender_bag', 'enderchests:ender_chest', 'minecraft:ender_chest',
        'endertanks:bucket', 'endertanks:tank', 'entangled:block', 'entangled:item',
        'easy_villagers:trader', 'easy_villagers:auto_trader', 'easy_villagers:farmer', 'easy_villagers:breeder',
        'easy_villagers:converter', 'easy_villagers:iron_farm', 'easy_villagers:incubator',
        'allthemodium:teleport_pad', 'farmingforblockheads:market', 'blue_skies:enchanting_table_compat',

        //'minecraft:flint_and_steel', 'gtceu:assembler/enchanting_table', 'gtceu:assembler/cauldron','gtceu:assembler/brewing_stand', 'minecraft:cauldron', 'minecraft:brewing_stand', 'minecraft:enchanting_table',

        'thermal:augments/upgrade_augment_1', 'thermal:augments/upgrade_augment_2', 'thermal:augments/upgrade_augment_3',
        'thermal_extra:crafting/abyssal_integral_component', 'thermal_extra:crafting/dragonsteel_integral_component',
        'thermal:rf_coil', 'thermal:redstone_servo',
        'productivebees:centrifuge/gems/honeycomb_ruby', 'productivebees:centrifuge/gems/honeycomb_ruby_block',
        'sanguine_networks:virtual_sacrificer', 'industrialforegoingsouls:soul_laser_base', 'industrialforegoingsouls:soul_surge',
        'industrialforegoingsouls:soul_network_pipe', 'ad_astra:launch_pad', 'ad_astra:oxygen_loader', 'ad_astra:fuel_refinery',
        'justdirethings:gooblock_tier1', 'justdirethings:gooblock_tier2', 'justdirethings:gooblock_tier3', 'justdirethings:gooblock_tier4',
        'justdirethings:paradoxmachine',

        'wirelesschargers:basic_wireless_player_charger', 'wirelesschargers:advanced_wireless_player_charger',
        'wirelesschargers:basic_wireless_block_charger', 'wirelesschargers:advanced_wireless_block_charger',
        'gtceu:smelting/smelt_dust_germanium_to_ingot', 'farmingforblockheads:red_fertilizer', 'farmingforblockheads:green_fertilizer', 'mekanism:structural_glass', 'mekanismgenerators:reactor/glass',
        'productivebees:upgrades/time',
        'powah:crafting/capacitor_basic', 'powah:crafting/capacitor_hardened', 'powah:crafting/capacitor_blazing',
        'powah:crafting/capacitor_niotic', 'powah:crafting/capacitor_spirited', 'powah:crafting/capacitor_nitro',

        // --- Ad Astra ---        
        'ad_astra:rocket_fin', 'ad_astra:rocket_nose_cone', 'ad_astra:engine_frame',
        'ad_astra:steel_engine', 'ad_astra:desh_engine', 'ad_astra:ostrum_engine', 'ad_astra:calorite_engine',
        'ad_astra:steel_tank', 'ad_astra:desh_tank', 'ad_astra:ostrum_tank', 'ad_astra:calorite_tank',

        'enderio:smelting/gtceu/smelting/smelt_dust_germanium_to_ingot',
        'bloodmagic:blood_rune_blank', 'rftoolsutility:screen_controller', 'integrateddynamics:crafting/part_display_panel',

        'industrialforegoing:fluid_extractor', 'industrialforegoing:hydroponic_simulation_processor',
        'industrialforegoing:latex_processing_unit', 'industrialforegoing:dissolution_chamber', 'industrialforegoing:plant_gatherer',
        'industrialforegoing:sewer', 'industrialforegoing:sewage_composter', 'industrialforegoing:plant_sower',
        'industrialforegoing:mob_slaughter_factory', 'industrialforegoing:animal_rancher', 'industrialforegoing:animal_feeder',
        'industrialforegoing:animal_baby_separator', 'industrialforegoing:resourceful_furnace', 'industrialforegoing:sludge_refiner',
        'industrialforegoing:water_condensator', 'industrialforegoing:block_placer', 'industrialforegoing:block_breaker',
        'industrialforegoing:fluid_collector', 'industrialforegoing:fluid_placer', 'industrialforegoing:dye_mixer',
        'industrialforegoing:spores_recreator', 'industrialforegoing:bioreactor', 'industrialforegoing:biofuel_generator',

        'industrialforegoing:plant_fertilizer', 'industrialforegoing:hydroponic_bed', 'industrialforegoing:simulated_hydroponic_bed', 'industrialforegoing:marine_fisher',
        'industrialforegoing:laser_drill', 'industrialforegoing:fermentation_station', 'industrialforegoing:mob_detector',

        'industrialforegoing:mob_crusher', 'industrialforegoing:mob_duplicator',
        'industrialforegoing:material_stonework_factory', 'industrialforegoing:potion_brewer', 'industrialforegoing:ore_laser_base', 'industrialforegoing:fluid_laser_base',
        'industrialforegoing:washing_factory', 'industrialforegoing:fluid_sieving_machine', 'industrialforegoing:stasis_chamber', 'industrialforegoing:enchantment_sorter',
        'industrialforegoing:enchantment_applicator', 'industrialforegoing:enchantment_extractor', 'industrialforegoing:enchantment_factory', 'industrialforegoing:infinity_charger',

        'industrialforegoing:wither_builder', 'industrialforegoing:black_hole_controller',
        'fluxnetworks:flux_dust', 'mob_grinding_utils:recipe_mob_swab',
        'waystones:warp_stone', 'waystones:sharestone', 'advanced_ae:quantumcore', 'waystones:warp_dust'

    ];

    const globalRemoves2 = [

        // --- Mekanism ---
        'mekanism:factory/basic/smelting', 'mekanism:factory/advanced/smelting', 'mekanism:factory/elite/smelting', 'mekanism:factory/ultimate/smelting',
        'mekanism:factory/basic/enriching', 'mekanism:factory/advanced/enriching', 'mekanism:factory/elite/enriching', 'mekanism:factory/ultimate/enriching',
        'mekanism:factory/basic/crushing', 'mekanism:factory/advanced/crushing', 'mekanism:factory/elite/crushing', 'mekanism:factory/ultimate/crushing',
        'mekanism:factory/basic/compressing', 'mekanism:factory/advanced/compressing', 'mekanism:factory/elite/compressing', 'mekanism:factory/ultimate/compressing',
        'mekanism:factory/basic/combining', 'mekanism:factory/advanced/combining', 'mekanism:factory/elite/combining', 'mekanism:factory/ultimate/combining',
        'mekanism:factory/basic/purifying', 'mekanism:factory/advanced/purifying', 'mekanism:factory/elite/purifying', 'mekanism:factory/ultimate/purifying',
        'mekanism:factory/basic/injecting', 'mekanism:factory/advanced/injecting', 'mekanism:factory/elite/injecting', 'mekanism:factory/ultimate/injecting',
        'mekanism:factory/basic/infusing', 'mekanism:factory/advanced/infusing', 'mekanism:factory/elite/infusing', 'mekanism:factory/ultimate/infusing',
        'mekanism:factory/basic/sawing', 'mekanism:factory/advanced/sawing', 'mekanism:factory/elite/sawing', 'mekanism:factory/ultimate/sawing',

        'mekanism:electric_pump', 'mekanism:logistical_sorter', 'mekanism:teleporter', 'mekanism:teleportation_core', 'mekanism:digital_miner',
        'mekanism:energy_cube/basic', 'mekanism:energy_cube/advanced', 'mekanism:energy_cube/elite', 'mekanism:energy_cube/ultimate',
        'mekanism:pigment_mixer', 'mekanism:rotary_condensentrator', 'mekanism:chemical_oxidizer', 'mekanism:chemical_infuser',
        'mekanism:electrolytic_separator', 'mekanism:chemical_dissolution_chamber', 'mekanism:chemical_washer',
        'mekanism:chemical_crystallizer', 'mekanism:pressurized_reaction_chamber', 'mekanism:isotopic_centrifuge', 'mekanism:teleporter_frame',



        // --- Occultism ---
        'occultism:ritual/craft_dimensional_mineshaft', 'occultism:ritual/craft_miner_foliot_unspecialized',
        'occultism:ritual/craft_miner_djinni_ores', 'occultism:ritual/craft_miner_afrit_deeps',
        'occultism:ritual/craft_miner_marid_master', 'occultism:crafting/chalk_white_impure',
        'occultism:crafting/chalk_red_impure', 'occultism:crafting/chalk_gold_impure',
        'occultism:crafting/chalk_purple_impure', 'draconicevolution:machines/crafting_core',
        'draconicevolution:machines/basic_crafting_injector', 'draconicevolution:machines/awakened_crafting_injector',
        'draconicevolution:chaotic_crafting_injector', 'draconicevolution:wyvern_crafting_injector',
        'draconicevolution:components/wyvern_core', 'draconicevolution:components/draconium_core',



        // --- EnderIO ---
        "enderio:energy_conduit", "enderio:fluid_conduit",
        "enderio:pressurized_fluid_conduit", "enderio:pressurized_fluid_conduit_upgrade", "enderio:ender_fluid_conduit_upgrade", "enderio:ender_fluid_conduit",
        "enderio:redstone_conduit", "enderio:item_conduit", "enderio:ae_covered_dense_cable", "enderio:ae_glass_cable",
        "enderio:ae_covered_cable", "enderio:mek_basic_pressurized_tube", "enderio:mek_advanced_pressurized_tube",
        "enderio:mek_advanced_pressurized_tube_upgrade", "enderio:mek_elite_pressurized_tube", "enderio:mek_elite_pressurized_tube_upgrade",
        "enderio:mek_advanced_thermodynamic_conductor", "enderio:conductive_conduit", "enderio:energetic_conduit",
        "enderio:endsteel_conduit", "enderio:lumium_conduit", "enderio:signalum_conduit", "enderio:vibrant_conduit", "enderio:enderium_conduit",


        "gtceu:macerator/macerate_wheat", 'megacells:transform/sky_steel_ingot', 'appflux:mega/sky_resin',
        'draconicevolution:components/draconium_ingot_from_ore', 'elementalcraft:pure_ore/draconicevolution/components/draconium_ingot_from_ore',
        'enderio:smelting/draconicevolution/components/draconium_ingot_from_ore'

    ]
    const globalRemoves = [
        // --- Thermal ---
        "thermal:machine_frame", "thermal_extra:machine/component_assembly/redstone_servo", "thermal_extra:crafting/dynamo_frost",
        "thermal:dynamo_stirling", "thermal:dynamo_compression", "thermal:dynamo_magmatic", "thermal:dynamo_numismatic",
        "thermal:dynamo_lapidary", "thermal:dynamo_disenchantment", "thermal:dynamo_gourmand", 'thermal:rf_coil', 'thermal:redstone_servo',

        // --- Functional Storage (Drawers & Fluids) ---
        'functionalstorage:framed_1', 'functionalstorage:framed_2', 'functionalstorage:framed_4',
        'functionalstorage:oak_1', 'functionalstorage:oak_2', 'functionalstorage:oak_4',
        'functionalstorage:spruce_1', 'functionalstorage:spruce_2', 'functionalstorage:spruce_4',
        'functionalstorage:birch_1', 'functionalstorage:birch_2', 'functionalstorage:birch_4',
        'functionalstorage:jungle_1', 'functionalstorage:jungle_2', 'functionalstorage:jungle_4',
        'functionalstorage:acacia_1', 'functionalstorage:acacia_2', 'functionalstorage:acacia_4',
        'functionalstorage:dark_oak_1', 'functionalstorage:dark_oak_2', 'functionalstorage:dark_oak_4',
        'functionalstorage:crimson_1', 'functionalstorage:crimson_2', 'functionalstorage:crimson_4',
        'functionalstorage:warped_1', 'functionalstorage:warped_2', 'functionalstorage:warped_4',
        'functionalstorage:mangrove_1', 'functionalstorage:mangrove_2', 'functionalstorage:mangrove_4',
        'functionalstorage:cherry_1', 'functionalstorage:cherry_2', 'functionalstorage:cherry_4',
        'functionalstorage:fluid_1', 'functionalstorage:fluid_2', 'functionalstorage:fluid_4',
        'functionalstorage:compacting_drawer', 'functionalstorage:armory_cabinet',
        'functionalstorage:framed_simple_compacting_drawer', 'functionalstorage:compacting_framed_drawer', 'functionalstorage:framed_simple_compacting_drawer',
        'functionalstorage:storage_controller', 'functionalstorage:controller_extension',
        'functionalstorage:framed_storage_controller', 'functionalstorage:framed_controller_extension',

        // --- Functional Storage Upgrades ---
        'functionalstorage:pusher_upgrade', 'functionalstorage:puller_upgrade', 'functionalstorage:collector_upgrade',
        'functionalstorage:iron_downgrade', 'functionalstorage:copper_upgrade', 'functionalstorage:gold_upgrade',
        'functionalstorage:diamond_upgrade', 'functionalstorage:netherite_upgrade',

        // --- Apotheosis Tables ---
        'apotheosis:salvaging_table', 'apotheosis:gem_cutting_table', 'apotheosis:simple_reforging_table',
        'apotheosis:reforging_table', 'apotheosis:augmenting_table',

        //quarry plus
        "quarryplus:mining_well", "quarryplus:mini_quarry", "quarryplus:solid_fuel_quarry", "quarryplus:quarry",
        "quarryplus:adv_quarry", "quarryplus:pump_plus", "quarryplus:adv_pump", "quarryplus:exp_pump",
        "quarryplus:fuel_module_normal", "quarryplus:filter_module", "quarryplus:flex_marker", "quarryplus:marker_workbench",
        "quarryplus:flex_marker_workbench", "quarryplus:placer_plus", "quarryplus:status_checker", "quarryplus:y_setter",
        "quarryplus:filler", "quarryplus:mover", "quarryplus:book_mover",

        // --- Powah & Pylon ---
        'powah:crafting/dielectric_paste', 'powah:crafting/dielectric_paste_2', 'powah:crafting/dielectric_rod',
        'powah:crafting/dielectric_casing', 'powah:crafting/dielectric_rod_h', 'powah:crafting/energizing_orb',
        'pylons:harvester_pylon', 'pylons:expulsion_pylon', 'pylons:infusion_pylon', 'pylons:interdiction_pylon',

        // --- PNC ---
        'gtceu:fluid_solidifier/solidify_plastic_to_plate',

        // --- Pipez & LaserIO ---
        'pipez:item_pipe', 'pipez:fluid_pipe', 'pipez:gas_pipe', 'pipez:energy_pipe', 'pipez:universal_pipe',
        'pipez:basic_upgrade', 'pipez:improved_upgrade', 'pipez:advanced_upgrade', 'pipez:ultimate_upgrade',
        'laserio:laser_connector', 'laserio:laser_node', 'laserio:logic_chip_raw', 'laserio:laser_connector_advanced',

        // --- Project E ---
        'projecte:philosophers_stone', 'projecte:philosophers_stone_alt',

        // --- Ender IO Alloys ---
        'enderio:alloy_smelting/vibrant_alloy_ingot', 'enderio:alloy_smelting/copper_alloy_ingot',
        'enderio:alloy_smelting/energetic_alloy_ingot', 'enderio:alloy_smelting/redstone_alloy_ingot',
        'enderio:alloy_smelting/conductive_alloy_ingot', 'enderio:alloy_smelting/pulsating_alloy_ingot',
        'enderio:alloy_smelting/dark_steel_ingot', 'enderio:alloy_smelting/end_steel_ingot',
        'enderio:alloy_smelting/soularium_ingot', 'enderio:pulsating_crystal', 'enderio:vibrant_crystal',
        'enderio:stick',

        // --- Extreme Reactors (BigReactors) ---
        'minecraft:kjs/bigreactors_basic_reactorcasing', 'minecraft:kjs/bigreactors_reinforced_reactorcasing',
        'bigreactors:fluidizer/casing', 'bigreactors:fluidizer/solidinjector', 'bigreactors:fluidizer/fluidinjector',
        'bigreactors:fluidizer/outputport', 'bigreactors:fluidizer/powerport', 'bigreactors:fluidizer/controller',
        'bigreactors:reprocessor/casing', 'bigreactors:reprocessor/collector', 'bigreactors:reprocessor/wasteinjector',
        'bigreactors:reprocessor/fluidinjector', 'bigreactors:reprocessor/outputport', 'bigreactors:reprocessor/powerport',
        'bigreactors:reprocessor/controller', 'bigreactors:energizer/casing', 'bigreactors:energizer/powerport_fe',
        'bigreactors:energizer/powerport_fe_active', 'bigreactors:energizer/chargingport_fe', 'bigreactors:energizer/computerport',
        'bigreactors:energizer/controller', 'bigreactors:reactor/basic/casing', 'bigreactors:reactor/basic/controller_ingots_yellorium',
        'bigreactors:reactor/basic/controller_ingots_uranium', 'bigreactors:reactor/basic/solidaccessport', 'bigreactors:reactor/basic/chargingfe',
        'bigreactors:reactor/basic/activetap_fe', 'bigreactors:reactor/basic/passivetap_fe', 'bigreactors:reactor/basic/redstoneport',
        'bigreactors:reactor/basic/fuelrod_ingots_uranium', 'bigreactors:reactor/basic/fuelrod_ingots_yellorium', 'bigreactors:reactor/basic/controlrod',
        'bigreactors:reactor/reinforced/casing', 'bigreactors:reactor/reinforced/casing_upgrade', 'bigreactors:reactor/reinforced/controller_ingots_yellorium',
        'bigreactors:reactor/reinforced/controller_ingots_uranium', 'bigreactors:reactor/reinforced/solidaccessport', 'bigreactors:reactor/reinforced/fluidaccessport',
        'bigreactors:reactor/reinforced/passivetap_fe', 'bigreactors:reactor/reinforced/activetap_fe', 'bigreactors:reactor/reinforced/chargingfe',
        'bigreactors:reactor/reinforced/redstoneport', 'bigreactors:reactor/reinforced/computerport', 'bigreactors:reactor/reinforced/activefluidport_forge',
        'bigreactors:reactor/reinforced/passivefluidport_forge', 'bigreactors:reactor/reinforced/passivefluidport_mekanism', 'bigreactors:reactor/reinforced/fuelrod_ingots_uranium',
        'bigreactors:reactor/reinforced/fuelrod_ingots_yellorium', 'bigreactors:reactor/reinforced/controlrod', 'bigreactors:turbine/basic/casing',
        'bigreactors:turbine/basic/controller', 'bigreactors:turbine/basic/bearing', 'bigreactors:turbine/basic/shaft', 'bigreactors:turbine/basic/blade',
        'bigreactors:turbine/basic/activetap_fe', 'bigreactors:turbine/basic/passivetap_fe', 'bigreactors:turbine/basic/chargingfe',
        'bigreactors:turbine/basic/redstoneport', 'bigreactors:turbine/basic/activefluidport_forge', 'bigreactors:turbine/basic/passivefluidport_forge',
        'bigreactors:turbine/reinforced/casing', 'bigreactors:turbine/reinforced/casing_upgrade', 'bigreactors:turbine/reinforced/controller',
        'bigreactors:turbine/reinforced/bearing', 'bigreactors:turbine/reinforced/shaft', 'bigreactors:turbine/reinforced/blade',
        'bigreactors:turbine/reinforced/activetap_fe', 'bigreactors:turbine/reinforced/passivetap_fe', 'bigreactors:turbine/reinforced/chargingfe',
        'bigreactors:turbine/reinforced/redstoneport', 'bigreactors:turbine/reinforced/computerport', 'bigreactors:turbine/reinforced/activefluidport_forge',
        'bigreactors:turbine/reinforced/passivefluidport_forge', 'bigreactors:crafting/yellorium_component_to_storage', 'bigreactors:crafting/yellorium_ingot_to_nugget',
        'bigreactors:blasting/graphite_from_charcoal', 'bigreactors:blasting/graphite_from_coal', 'bigreactors:smelting/graphite_from_dust',
        'bigreactors:blasting/graphite_from_dust', 'bigreactors:smelting/graphite_from_coal', 'bigreactors:smelting/graphite_from_charcoal',

        // --- EvilCraft ---
        'evilcraft:crafting/blood_infuser', 'evilcraft:crafting/purifier', 'evilcraft:crafting/sanguinary_pedestal_0',
        'evilcraft:crafting/sanguinary_pedestal_1', 'evilcraft:crafting/sanguinary_environmental_accumulator',

        // --- Flux Networks ---
        'fluxnetworks:fluxcontroller', 'fluxnetworks:fluxplug', 'fluxnetworks:fluxpoint', 'fluxnetworks:basicfluxstorage',

        // --- Forbidden & Arcanus ---
        'forbidden_arcanus:deorum_ingot', 'forbidden_arcanus:mundabitur_dust',

        // --- Hostile Neural Networks ---
        'hostilenetworks:sim_chamber', 'hostilenetworks:loot_fabricator', 'hostilenetworks:prediction_matrix',
        'hostilenetworks:framework', 'hostilenetworks:deep_learner',

        // --- Industrial Foregoing ---
        'industrialforegoing:machine_frame_pity', 'industrialforegoing:supreme_black_hole_unit', 'industrialforegoing:supreme_black_hole_tank',
        'industrialforegoing:advanced_black_hole_unit', 'industrialforegoing:advanced_black_hole_tank', 'industrialforegoing:simple_black_hole_unit',
        'industrialforegoing:simple_black_hole_tank', 'industrialforegoing:pity_black_hole_unit', 'industrialforegoing:pity_black_hole_tank',
        'industrialforegoing:common_black_hole_unit', 'industrialforegoing:common_black_hole_tank',

        // --- Mob Grinding Utils & Modular Routers ---
        'mob_grinding_utils:recipe_saw', 'modularrouters:modular_router',

        // --- Blood Magic ---
        'bloodmagic:ritual_stone_blank', 'bloodmagic:altar/slate',

        // --- Tinkers Construct & Thermal ---
        'tconstruct:smeltery/casting/obsidian/chest', 'tconstruct:smeltery/melting/metal/enderium/dust', 'tconstruct:smeltery/alloys/molten_enderium',
        'tconstruct:smeltery/melting/metal/signalum/dust', 'tconstruct:smeltery/alloys/molten_signalum', 'tconstruct:smeltery/melting/metal/lumium/dust',
        'tconstruct:smeltery/alloys/molten_lumium', 'thermal:machines/smelter/smelter_alloy_enderium', 'thermal:machines/smelter/smelter_enderium_dust',
        'thermal:machines/smelter/smelter_alloy_signalum', 'thermal:machines/smelter/smelter_signalum_dust', 'thermal:machines/smelter/smelter_alloy_lumium',
        'thermal:machines/smelter/smelter_lumium_dust', 'thermal:fire_charge/signalum_ingot_4', 'thermal:fire_charge/lumium_ingot_4',
        'thermal:signalum_dust_4', 'thermal:lumium_dust_4', 'thermal:enderium_dust_2',

        // --- Mekanism ---
        'mekanism:nucleosynthesizing/ender_chest', 'mekanism:steel_casing', 'mekanism:energized_smelter', 'mekanism:enrichment_chamber',
        'mekanism:crusher', 'mekanism:osmium_compressor', 'mekanism:combiner', 'mekanism:purification_chamber', 'mekanism:chemical_injection_chamber',
        'mekanism:precision_sawmill', 'mekanism:metallurgic_infuser', 'mekanism:sps_casing', 'mekanism:sps_port', 'mekanism:energy_tablet',
        'mekanism:mekasuit_helmet', 'mekanism:mekasuit_bodyarmor', 'mekanism:mekasuit_pants', 'mekanism:mekasuit_boots', 'mekanism:tier_installer/basic',
        'mekanism:tier_installer/advanced', 'mekanism:tier_installer/elite', 'mekanism:tier_installer/ultimate', 'mekanism:upgrade/speed', 'mekanism:upgrade/muffling',
        'mekanism:upgrade/energy', 'mekanism:upgrade/filter', 'mekanism:upgrade/gas', 'mekanism:module_base',
        'mekanismgenerators:reactor/controller', 'mekanismgenerators:reactor/frame', 'mekanismgenerators:reactor/port',
        'mekanismgenerators:fission_reactor/casing', 'mekanismgenerators:fission_reactor/port', 'mekanismgenerators:fission_reactor/fuel_assembly',

        // --- GTCEu Specific ---
        'gtceu:assembler/ender_chest', 'gtceu:shaped/block_compress_nether_star', 'gtceu:shaped/block_compress_ender_pearl',
        'gtceu:shaped/block_compress_flint', 'gtceu:shaped/block_compress_certus_quartz', 'gtceu:shapeless/dust_bronze',
        'gtceu:shapeless/dust_brass', 'gtceu:smelting/smelt_raw_uraninite_ore_to_ingot', 'gtceu:blasting/smelt_raw_uraninite_ore_to_ingot',
        'gtceu:shaped/compress_uraninite_to_ore_block', 'gtceu:smelting/smelt_dust_draconium_awakened_to_ingot',

        // --- Refined Storage & Extra Storage ---
        'rebornstorage:disks/small_item_disk', 'rebornstorage:disks/small_item_storage_disk_from_storage_housing', 'rebornstorage:parts/small_item_disk_part',
        'rebornstorage:disks/medium_item_disk', 'rebornstorage:disks/medium_item_storage_disk_from_storage_housing', 'rebornstorage:parts/medium_item_disk_part',
        'rebornstorage:disks/large_item_disk', 'rebornstorage:disks/large_item_storage_disk_from_storage_housing', 'rebornstorage:parts/large_item_disk_part',
        'rebornstorage:disks/larger_item_disk', 'rebornstorage:disks/larger_item_storage_disk_from_storage_housing', 'rebornstorage:parts/larger_item_disk_part',
        'rebornstorage:disks/small_fluid_disk', 'rebornstorage:disks/small_fluid_storage_disk_from_storage_housing', 'rebornstorage:parts/small_fluid_disk_part',
        'rebornstorage:disks/medium_fluid_disk', 'rebornstorage:disks/medium_fluid_storage_disk_from_storage_housing', 'rebornstorage:parts/medium_fluid_disk_part',
        'rebornstorage:disks/large_fluid_disk', 'rebornstorage:disks/large_fluid_storage_disk_from_storage_housing', 'rebornstorage:parts/large_fluid_disk_part',
        'rebornstorage:disks/larger_fluid_disk', 'rebornstorage:disks/larger_fluid_storage_disk_from_storage_housing', 'rebornstorage:parts/larger_fluid_disk_part',
        'extrastorage:advanced_importer', 'extrastorage:advanced_exporter', 'extrastorage:storage_block/block_256k', 'extrastorage:storage_block/block_1024k',
        'extrastorage:storage_block/block_4096k', 'extrastorage:storage_block/block_16384k', 'extrastorage:storage_block/block_16384k_fluid',
        'extrastorage:storage_block/block_65536k_fluid', 'extrastorage:storage_block/block_262144k_fluid', 'extrastorage:storage_block/block_1048576k_fluid',
        'extrastorage:disk/shapeless/disk_256k', 'extrastorage:disk/shaped/disk_256k', 'extrastorage:disk/shapeless/disk_1024k', 'extrastorage:disk/shaped/disk_1024k',
        'extrastorage:disk/shapeless/disk_4096k', 'extrastorage:disk/shaped/disk_4096k', 'extrastorage:disk/shapeless/disk_16384k', 'extrastorage:disk/shaped/disk_16384k',
        'extrastorage:disk/shapeless/disk_16384k_fluid', 'extrastorage:disk/shaped/disk_16384k_fluid', 'extrastorage:disk/shapeless/disk_65536k_fluid',
        'extrastorage:disk/shaped/disk_65536k_fluid', 'extrastorage:disk/shapeless/disk_262144k_fluid', 'extrastorage:disk/shaped/disk_262144k_fluid',
        'extrastorage:disk/shapeless/disk_1048576k_fluid', 'extrastorage:disk/shaped/disk_1048576k_fluid', 'extrastorage:part/storagepart_256k',
        'extrastorage:part/storagepart_1024k', 'extrastorage:part/storagepart_4096k', 'extrastorage:part/storagepart_16384k',
        'extrastorage:part/storagepart_16384k_fluid', 'extrastorage:part/storagepart_65536k_fluid', 'extrastorage:part/storagepart_262144k_fluid',
        'extrastorage:part/storagepart_1048576k_fluid',

        // --- Applied Energistics 2 & Addons ---        
        'ae2:network/blocks/pattern_providers_interface',
        'ae2:network/blocks/controller', 'ae2:network/blocks/interfaces_interface', 'ae2:network/blocks/storage_chest',
        'ae2:network/blocks/storage_drive', 'ae2:network/blocks/io_condenser', 'ae2:network/blocks/energy_energy_acceptor',
        'ae2:network/crafting/cpu_crafting_unit', 'ae2:network/crafting/molecular_assembler', 'ae2:network/blocks/inscribers',
        'ae2:materials/basiccard', 'ae2:materials/advancedcard', 'ae2:materials/cardspeed', 'ae2:network/cells/item_storage_components_cell_1k_part',
        'ae2:network/cells/item_storage_components_cell_4k_part', 'ae2:network/cells/item_storage_components_cell_16k_part',
        'ae2:network/cells/item_storage_components_cell_64k_part', 'ae2:network/cells/item_storage_components_cell_256k_part',
        'ae2:network/cables/glass_fluix', 'ae2:network/parts/quartz_fiber_part', 'ae2:network/cables/covered_fluix', 'ae2:network/wireless_part',
        'ae2:materials/formationcore', 'ae2:materials/annihilationcore',
        'advanced_ae:quantumunit', 'advanced_ae:quantumstructure', 'advanced_ae:smalladvpatpro', 'advanced_ae:eaeadvpatpro',
        'advanced_ae:reactionchamber', 'advanced_ae:quantumcrafter', 'expatternprovider:wireless_connector',
        'expatternprovider:circuit_cutter', 'expatternprovider:assembler_matrix_frame', 'expatternprovider:assembler_matrix_wall',


        'xnet:controller',


        // --- Productive Bees ---
        'productivebees:centrifuge', 'productivebees:centrifuge_cauldron', 'productivebees:powered_centrifuge/thermal', 'productivebees:powered_centrifuge/mekanism',
        'productivebees:heated_centrifuge', 'productivebees:bottler', 'productivebees:breeding_chamber', 'productivebees:incubator',
        'productivebees:catcher', 'productivebees:gene_indexer', 'productivebees:upgrade_time', 'productivebees:upgrades/base',
        'productivebees:upgrades/productivity', 'productivebees:upgrades/productivity_2', 'productivebees:upgrades/anti_teleport',
        'productivebees:upgrades/simulator', 'productivebees:upgrades/productivity_3', 'productivebees:upgrades/comb_block', 'productivebees:upgrades/productivity_4',

        // --- Draconic Evolution & Allthemodium (Smelting/Processing) ---        
        'draconicevolution:machines/crafting_core', 'draconicevolution:components/draconium_ingot_from_dust', 'draconicevolution:components/draconium_ingot_from_ore',
        'draconicevolution:components/awakened_draconium_ingot_from_dust',
        'enderio:smelting/draconicevolution/components/draconium_ingot_from_dust', 'enderio:smelting/draconicevolution/components/awakened_draconium_ingot_from_dust',
        'enderio:smelting/gtceu/smelting/smelt_dust_draconium_awakened_to_ingot',
        'enderio:smelting/allthemodium/vibranium_ingot_from_dust_smelting', 'enderio:smelting/allthemodium/allthemodium_ingot_from_dust_smelting',
        'enderio:smelting/allthemodium/unobtainium_ingot_from_dust_smelting', 'enderio:smelting/allthemodium/vibranium_ingot_from_raw_smelting',
        'enderio:smelting/allthemodium/allthemodium_ingot_from_raw_smelting', 'enderio:smelting/allthemodium/unobtainium_ingot_from_raw_smelting',
        'allthemodium:smeltery/melting/vibranium_from_dust', 'allthemodium:smeltery/melting/allthemodium_from_dust', 'allthemodium:smeltery/melting/unobtainium_from_dust',
        'allthemodium:smeltery/melting/vibranium_from_raw_ore', 'allthemodium:smeltery/melting/allthemodium_from_raw_ore', 'allthemodium:smeltery/melting/unobtainium_from_raw_ore',
        'allthemodium:smeltery/melting/vibranium_from_raw_block', 'allthemodium:smeltery/melting/allthemodium_from_raw_block', 'allthemodium:smeltery/melting/unobtainium_from_raw_block',
        'allthemodium:smeltery/casting/allthemodium_block', 'allthemodium:smeltery/casting/allthemodium_ingot', 'allthemodium:smeltery/casting/allthemodium_nugget',
        'allthemodium:smeltery/casting/vibranium_block', 'allthemodium:smeltery/casting/vibranium_ingot', 'allthemodium:smeltery/casting/vibranium_nugget',
        'allthemodium:smeltery/casting/unobtainium_block', 'allthemodium:smeltery/casting/unobtainium_ingot', 'allthemodium:smeltery/casting/unobtainium_nugget',
        'allthemodium:allthemodium_ingot_from_raw_blasting', 'allthemodium:allthemodium_ingot_from_raw_smelting', 'allthemodium:vibranium_ingot_from_raw_blasting',
        'allthemodium:vibranium_ingot_from_raw_smelting', 'allthemodium:unobtainium_ingot_from_raw_blasting', 'allthemodium:unobtainium_ingot_from_raw_smelting',
        'allthemodium:allthemodium_ingot_from_dust_blasting', 'allthemodium:allthemodium_ingot_from_dust_smelting', 'allthemodium:vibranium_ingot_from_dust_blasting',
        'allthemodium:vibranium_ingot_from_dust_smelting', 'allthemodium:unobtainium_ingot_from_dust_blasting', 'allthemodium:unobtainium_ingot_from_dust_smelting',

        // --- Ender IO Smelting Overrides ---
        'enderio:smelting/alltheores/signalum_ingot_from_dust', 'enderio:smelting/alltheores/lumium_ingot_from_dust', 'enderio:smelting/alltheores/enderium_ingot_from_dust',
        'enderio:smelting/bigreactors/smelting/graphite_from_dust', 'enderio:smelting/bigreactors/smelting/graphite_from_coal', 'enderio:smelting/bigreactors/smelting/graphite_from_charcoal',

        // --- Alltheores Smelting Overrides ---
        'alltheores:enderium_ingot_from_dust', 'alltheores:enderium_ingot_from_dust_blasting', 'alltheores:signalum_ingot_from_dust',
        'alltheores:signalum_ingot_from_dust_blasting', 'alltheores:lumium_ingot_from_dust', 'alltheores:lumium_ingot_from_dust_blasting',
        'alltheores:signalum_dust_from_alloy_blending', 'alltheores:lumium_dust_from_alloy_blending',

        // --- Deeper Darker ---
        'deeperdarker:raw_iron_from_blasting_gloomslate_iron_ore', 'deeperdarker:raw_gold_from_blasting_gloomslate_gold_ore',
        'deeperdarker:raw_copper_from_blasting_gloomslate_copper_ore', 'deeperdarker:raw_iron_from_smelting_gloomslate_iron_ore',
        'deeperdarker:raw_gold_from_smelting_gloomslate_gold_ore', 'deeperdarker:raw_copper_from_smelting_gloomslate_copper_ore',

        // --- RFTools & Waystones ---
        'rftoolsbuilder:shape_card_quarry', 'rftoolsbuilder:shape_card_quarry_silk', 'rftoolsbuilder:shape_card_quarry_fortune',
        'rftoolsbase:machine_frame', 'rftoolsbuilder:builder',
        'waystones:mossy_waystone', 'waystones:sandy_waystone', 'waystones:deepslate_waystone', 'waystones:blackstone_waystone',
        'waystones:end_stone_waystone', 'waystones:portstone', 'waystones:waystone',

        // --- Misc Mods & Conflicts ---
        'constructionwand:stone_wand', 'constructionwand:iron_wand', 'minecraft:cake', 'minecraft:beehive',
        'functionalstorage:oak_drawer_alternate_x1', 'functionalstorage:oak_drawer_alternate_x2', 'functionalstorage:oak_drawer_alternate_x4',
        'additional_lights:fire_for_standing_torch_s'
    ];

    /*globalRemoves.forEach(recipeId => {
        try {
            allthemods.remove({ id: recipeId });
        } catch (e) {
            // This will tell you exactly which ID is causing the issue in your logs
            console.error("Failed to remove recipe ID: " + recipeId);
        }
    });*/
    let removalObjects = removeColored.map(recipeId => ({ id: recipeId }));
    allthemods.remove(removalObjects);

    removalObjects = globalRemoves.map(recipeId => ({ id: recipeId }));
    allthemods.remove(removalObjects);

    removalObjects = globalRemoves2.map(recipeId => ({ id: recipeId }));
    allthemods.remove(removalObjects);

    removalObjects = globalRemoves3.map(recipeId => ({ id: recipeId }));
    allthemods.remove(removalObjects);

    removalObjects = powahRemoves.map(recipeId => ({ id: recipeId }));
    allthemods.remove(removalObjects);

    removalObjects = moreRemovals.map(recipeId => ({ id: recipeId }));
    allthemods.remove(removalObjects);

    removalObjects = forestryRemovals.map(recipeId => ({ id: recipeId }));
    allthemods.remove(removalObjects);

    // Blast Materials (Dusts and Raw)
    const blastMaterials = [
        'soularium', 'vibrant_alloy', 'energetic_alloy', 'conductive_alloy', 'dark_steel',
        'end_steel', 'signalum', 'lumium', 'enderium'
    ];
    let blastInputs = [];
    blastMaterials.forEach(mat => {
        blastInputs.push(`allthemodium:${mat}_dust`);
        blastInputs.push(`allthemodium:raw_${mat}_dust`);
    });
    // Ensure we are passing valid ingredient objects to the remove call
    const blastInputIngredients = blastInputs.map(input => Ingredient.of(input));

    allthemods.remove({ type: 'minecraft:smelting', input: blastInputIngredients });
    allthemods.remove({ type: 'minecraft:blasting', input: blastInputIngredients });

    // Base Metals (Protecting Mystical Ag)
    const metals = ['bronze', 'brass', 'invar', 'electrum', 'constantan', 'enderium'];
    metals.forEach(metal => {
        allthemods.remove({
            output: `#forge:ingots/${metal}`,
            not: [
                { type: 'mysticalagriculture:crafting' },
                { input: `#forge:nuggets/${metal}` },
                { input: `#forge:storage_blocks/${metal}` }
            ],
            or: [
                { type: 'minecraft:crafting_shaped' },
                { type: 'minecraft:crafting_shapeless' }
            ]
        });
    });

    // 3. --- TYPE & INPUT-BASED REMOVALS ---

    // Type Removals
    allthemods.remove({ type: 'industrialforegoing:dissolution_chamber' });
    allthemods.remove({ type: 'occultism:spirit_fire' });
    allthemods.remove({ type: 'ad_astra:nasa_workbench' });
    allthemods.remove({ type: 'ad_astra:compressing' });
    allthemods.remove({ type: 'draconicevolution:fusion_crafting' });
    allthemods.remove({ type: 'mysticalagriculture:soul_extraction' });
    allthemods.remove({ type: 'powah:energizing' });
    allthemods.remove({ type: 'elementalcraft:crystallization' });
    allthemods.remove({ type: 'mysticalagriculture:awakening' });
    allthemods.remove({ type: 'evilcraft:blood_infuser' });
    allthemods.remove({ type: 'pneumaticcraft:pressure_chamber' });
    allthemods.remove({ id: /^utilitarian:utility\// });


    // Input Removals
    allthemods.remove({ input: '#alltheores:ore_hammers' });
    allthemods.remove({ output: '#alltheores:ore_hammers' });
    allthemods.remove({
        input: 'immersiveengineering:hammer',
        not: [
            { id: 'immersiveengineering:crafting/gunpart_barrel' },
            { id: 'immersiveengineering:crafting/survey_tools' }
        ]
    });
    // add inside ServerEvents.recipes(allthemods => { ... }) in recipeRemovals.js
    const envirotechRemovals = [
        'envirocore:items/boules/_1litherite',
        'envirocore:items/wafers/_1litherite',
        'envirocore:blocks/frames/ct_litherite',
        'envirocore:envirocore/assembler/io/fe_in/_1litherite',
        'envirocore:envirocore/assembler/io/fe_out/_1litherite',
        'envirocore:envirocore/assembler/parts/ic/_1litherite',
        'envirocore:items/boules/_2erodium',
        'envirocore:items/wafers/_2erodium',
        'envirocore:blocks/frames/ct_erodium',
        'envirocore:envirocore/assembler/io/fe_in/_2erodium',
        'envirocore:envirocore/assembler/io/fe_out/_2erodium',
        'envirocore:envirocore/assembler/parts/ic/_2erodium',
        'envirocore:items/boules/_3kyronite',
        'envirocore:items/wafers/_3kyronite',
        'envirocore:blocks/frames/ct_kyronite',
        'envirocore:envirocore/assembler/io/fe_in/_3kyronite',
        'envirocore:envirocore/assembler/io/fe_out/_3kyronite',
        'envirocore:envirocore/assembler/parts/ic/_3kyronite',
        'envirocore:items/boules/_4pladium',
        'envirocore:items/wafers/_4pladium',
        'envirocore:blocks/frames/ct_pladium',
        'envirocore:envirocore/assembler/io/fe_in/_4pladium',
        'envirocore:envirocore/assembler/io/fe_out/_4pladium',
        'envirocore:envirocore/assembler/parts/ic/_4pladium',
        'envirocore:items/boules/_5ionite',
        'envirocore:items/wafers/_5ionite',
        'envirocore:blocks/frames/ct_ionite',
        'envirocore:envirocore/assembler/io/fe_in/_5ionite',
        'envirocore:envirocore/assembler/io/fe_out/_5ionite',
        'envirocore:envirocore/assembler/parts/ic/_5ionite',
        'envirocore:items/boules/_6aethium',
        'envirocore:items/wafers/_6aethium',
        'envirocore:blocks/frames/ct_aethium',
        'envirocore:envirocore/assembler/io/fe_in/_6aethium',
        'envirocore:envirocore/assembler/io/fe_out/_6aethium',
        'envirocore:envirocore/assembler/parts/ic/_6aethium',
        'envirocore:items/boules/_7nanorite',
        'envirocore:items/wafers/_7nanorite',
        'envirocore:blocks/frames/ct_nanorite',
        'envirocore:envirocore/assembler/io/fe_in/_7nanorite',
        'envirocore:envirocore/assembler/io/fe_out/_7nanorite',
        'envirocore:envirocore/assembler/parts/ic/_7nanorite',
        'envirocore:items/boules/_8xerothium',
        'envirocore:items/wafers/_8xerothium',
        'envirocore:blocks/frames/ct_xerothium',
        'envirocore:envirocore/assembler/io/fe_in/_8xerothium',
        'envirocore:envirocore/assembler/io/fe_out/_8xerothium',
        'envirocore:envirocore/assembler/parts/ic/_8xerothium',
        'envirocore:items/ct_cpu',
        'envirocore:items/ct_diode',
        'envirocore:items/ct_flash_memory',
        'envirocore:items/ct_rgb_controller',
        'envirocore:items/ct_volatile_memory',
        'envirocore:items/obsidian_plate',
        'envirocore:envirocore/assembler/parts/redstone_obsidian_plate',
        'envirocore:items/ct_litherite2',
        'envirocore:items/ct_litherite4',
        'envirocore:items/ct_litherite6',
        'envirocore:items/ct_litherite8',
        'envirocore:blocks/components/laser_core',
        'envirocore:blocks/components/laser_lens_holder',
        'envirocore:blocks/components/structure_panel',
        'envirocore:blocks/components/clear_structure_panel',
        'envirocore:blocks/machines/assembler',
        'envirocore:blocks/machines/memory_programmer',
        'envirocore:blocks/modifier/null_modifier',
        'envirocore:blocks/io/null_io',
        'envirocore:blocks/io/item_output',
        'envirocore:envirocore/assembler/amplification/_1litherite',
        'envirocore:envirocore/assembler/amplification/_1litherite_downgrade',
        'envirocore:envirocore/assembler/amplification/_2erodium',
        'envirocore:envirocore/assembler/amplification/_3kyronite',
        'envirocore:envirocore/assembler/amplification/_4pladium',
        'envirocore:envirocore/assembler/amplification/_5ionite',
        'envirocore:envirocore/assembler/amplification/_6aethium',
        'envirocore:envirocore/assembler/amplification/_7nanorite',
        'envirocore:envirocore/assembler/amplification/_8xerothium',
        'envirocore:envirocore/assembler/frequency/_1litherite',
        'envirocore:envirocore/assembler/frequency/_1litherite_downgrade',
        'envirocore:envirocore/assembler/frequency/_2erodium',
        'envirocore:envirocore/assembler/frequency/_3kyronite',
        'envirocore:envirocore/assembler/frequency/_4pladium',
        'envirocore:envirocore/assembler/frequency/_5ionite',
        'envirocore:envirocore/assembler/frequency/_6aethium',
        'envirocore:envirocore/assembler/frequency/_7nanorite',
        'envirocore:envirocore/assembler/frequency/_8xerothium',
        'envirocore:envirocore/assembler/piezo/_1litherite',
        'envirocore:envirocore/assembler/piezo/_1litherite_downgrade',
        'envirocore:envirocore/assembler/piezo/_2erodium',
        'envirocore:envirocore/assembler/piezo/_3kyronite',
        'envirocore:envirocore/assembler/piezo/_4pladium',
        'envirocore:envirocore/assembler/piezo/_5ionite',
        'envirocore:envirocore/assembler/piezo/_6aethium',
        'envirocore:envirocore/assembler/piezo/_7nanorite',
        'envirocore:envirocore/assembler/piezo/_8xerothium',
        'envirocore:envirocore/assembler/radiant/_1litherite',
        'envirocore:envirocore/assembler/radiant/_1litherite_downgrade',
        'envirocore:envirocore/assembler/radiant/_2erodium',
        'envirocore:envirocore/assembler/radiant/_3kyronite',
        'envirocore:envirocore/assembler/radiant/_4pladium',
        'envirocore:envirocore/assembler/radiant/_5ionite',
        'envirocore:envirocore/assembler/radiant/_6aethium',
        'envirocore:envirocore/assembler/radiant/_7nanorite',
        'envirocore:envirocore/assembler/radiant/_8xerothium',
        'envirocore:envirocore/assembler/bandwidth/_5ionite',
        'envirocore:envirocore/assembler/bandwidth/_5ionite_downgrade',
        'envirocore:envirocore/assembler/bandwidth/_6aethium',
        'envirocore:envirocore/assembler/bandwidth/_7nanorite',
        'envirocore:envirocore/assembler/bandwidth/_8xerothium',
        'envirocore:envirocore/assembler/electrostatic/_5ionite',
        'envirocore:envirocore/assembler/electrostatic/_5ionite_downgrade',
        'envirocore:envirocore/assembler/electrostatic/_6aethium',
        'envirocore:envirocore/assembler/electrostatic/_7nanorite',
        'envirocore:envirocore/assembler/electrostatic/_8xerothium',
        'envirocore:envirocore/assembler/dimensional/dimensional',
        'envirocore:envirocore/assembler/dimensional/interdimensional',
        'envirotech:block/ct_lens',
        'envirotech:block/ct_lens_grinder',
        'envirotech:block/void_miner/ct_litherite',
        'envirotech:block/void_miner/ct_erodium',
        'envirotech:block/void_miner/ct_kyronite',
        'envirotech:block/void_miner/ct_pladium',
        'envirotech:block/void_miner/ct_ionite',
        'envirotech:block/void_miner/ct_aethium',
        'envirotech:block/void_miner/ct_nanorite',
        'envirotech:block/void_miner/ct_xerothium'
    ]
    envirotechRemovals.forEach(id => allthemods.remove({ id: id }))

});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
