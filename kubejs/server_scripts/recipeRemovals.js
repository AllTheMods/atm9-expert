// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
// priority: -1000
//@ts-check
//search:removal

ServerEvents.tags('block', event => {
    event.get('mekanism:cardboard_blacklist').add('#forge:mod_id/waystones')
})

ServerEvents.tags('block_entity_type', event => {
    event.get('mekanism:cardboard_blacklist').add('#forge:mod_id/waystones')
})

ServerEvents.recipes(allthemods => {

    const removedTypes = [
        'integrateddynamics:drying_basin',
        'integrateddynamics:mechanical_drying_basin',
        'ad_astra:alloying',
        'ad_astra:compressing',
        'ad_astra:nasa_workbench',
        'advanced_ae:reaction',
        'ae2:charger',
        'ae2:inscriber',
        'draconicevolution:fusion_crafting',
        'elementalcraft:crystallization',
        'evilcraft:blood_infuser',
        'expatternprovider:circuit_cutter',
        'forestry:fabricator',
        'forestry:fabricator_smelting',
        'industrialforegoing:dissolution_chamber',
        'mysticalagriculture:awakening',
        'mysticalagriculture:soul_extraction',
        'occultism:spirit_fire',
        'pneumaticcraft:pressure_chamber',
        'powah:energizing'
    ]
    removedTypes.forEach(type => allthemods.remove({ type: type }))

    const removedPatterns = [
        /^terralith:/,
        /^ironjetpacks:/,
        /^gcteu:.*_bee$/,
        /^gtceu:shaped\/.*_world_accelerator$/,
        /^utilitarian:utility\//,
        /^productivebees:(bee_produce|bee_breeding|bee_conversion)\/chemlib\//,
        /^productivebees:item_conversion\/reactors\/.*_bee$/,
        /^productivebees:item_conversion\/(ad_astra\/cheese|fluxnetworks\/flux|enderio\/infinity)_bee$/,
        /^productivebees:powah\/.*_bee$/,
        /^sophisticatedstorage:(oak|spruce|birch|jungle|acacia|dark_oak|mangrove|cherry|bamboo|crimson|warped|generic)_(chest|barrel|limited_barrel_[1-4])(_from_.*)?$/
    ]
    allthemods.remove(removedPatterns.map(pattern => ({ id: pattern })))

    allthemods.remove({ type: 'mekanism:combining', id: /ore/ })

    allthemods.remove({
        type: 'productivebees:bee_breeding',
        not: { id: /^productivebees:bee_breeding\/(cupid|dye|farmer|lumber|quarry|rancher)_bee$/ }
    })
    allthemods.remove({
        type: 'productivebees:bee_conversion',
        not: { id: /^productivebees:bee_conversion\/(collector|creeper|hoarder)_bee$/ }
    })

    const solidifiedElements = [
        'bohrium', 'rutherfordium', 'dubnium', 'seaborgium', 'hassium', 'meitnerium',
        'lawrencium', 'flerovium', 'curium', 'technetium', 'californium', 'berkelium'
    ]
    let solidifierOutputs = []
    solidifiedElements.forEach(element => {
        solidifierOutputs.push(`gtceu:${element}_ingot`)
        solidifierOutputs.push(`gtceu:${element}_block`)
        solidifierOutputs.push(`gtceu:${element}_nugget`)
        solidifierOutputs.push(`gtceu:${element}_plate`)
        solidifierOutputs.push(`gtceu:${element}_gear`)
        solidifierOutputs.push(`gtceu:small_${element}_gear`)
    })
    allthemods.remove({ type: 'gtceu:fluid_solidifier', output: solidifierOutputs })

    const alloyIngots = ['bronze', 'brass', 'invar', 'electrum', 'constantan', 'enderium']
    allthemods.remove(alloyIngots.map(metal => ({
        or: [
            { type: 'minecraft:crafting_shaped', output: `#forge:ingots/${metal}` },
            { type: 'minecraft:crafting_shapeless', output: `#forge:ingots/${metal}` }
        ],
        not: [
            { input: `#forge:nuggets/${metal}` },
            { input: `#forge:storage_blocks/${metal}` }
        ]
    })))

    allthemods.remove([
        { mod: 'alltheores', output: '#alltheores:ore_hammers' },
        { input: '#alltheores:ore_hammers' },
        {
            input: 'immersiveengineering:hammer',
            not: [
                { id: 'immersiveengineering:crafting/gunpart_barrel' },
                { id: 'immersiveengineering:crafting/survey_tools' }
            ]
        }
    ])

    const smeltingIds = [
        'alltheores:enderium_ingot_from_dust',
        'alltheores:iridium_ingot_from_dust',
        'alltheores:iridium_ingot_from_ore',
        'alltheores:iridium_ingot_from_raw',
        'alltheores:lumium_ingot_from_dust',
        'alltheores:signalum_ingot_from_dust',
        'bigreactors:smelting/graphite_from_charcoal',
        'bigreactors:smelting/graphite_from_coal',
        'bigreactors:smelting/graphite_from_dust',
        'create:smelting/aluminum_ingot_from_crushed',
        'create:smelting/ingot_aluminum_compat_immersiveengineering',
        'create:smelting/ingot_osmium_compat_mekanism',
        'deeperdarker:raw_copper_from_smelting_gloomslate_copper_ore',
        'deeperdarker:raw_gold_from_smelting_gloomslate_gold_ore',
        'deeperdarker:raw_iron_from_smelting_gloomslate_iron_ore',
        'gtceu:smelting/smelt_raw_uraninite_ore_to_ingot',
        'mekanism:processing/osmium/ingot/from_ore_smelting',
        'mekanism:processing/osmium/ingot/from_raw_smelting'
    ]

    const groupedIds = []

    const colors = ['white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray', 'light_gray', 'cyan', 'purple', 'blue', 'brown', 'green', 'red', 'black']
    const potMaterials = ['terracotta', 'concrete', 'glazed_terracotta']
    const potTypes = ['botany_pot', 'hopper_botany_pot', 'compact_hopper_botany_pot']
    potTypes.forEach(pot => groupedIds.push(`botanypots:botanypots/crafting/terracotta_${pot}`))
    colors.forEach(color => {
        groupedIds.push(`minecraft:${color}_carpet`)
        potMaterials.forEach(material => {
            potTypes.forEach(pot => groupedIds.push(`botanypots:botanypots/crafting/${color}_${material}_${pot}`))
        })
    })

    const drawerWoods = ['oak', 'spruce', 'birch', 'jungle', 'acacia', 'dark_oak', 'mangrove', 'cherry', 'crimson', 'warped', 'framed']
    drawerWoods.forEach(wood => {
        [1, 2, 4].forEach(slots => groupedIds.push(`functionalstorage:${wood}_${slots}`))
    })

    const farmParts = ['plain', 'gearbox', 'hatch', 'valve', 'control']
    const farmBricks = [
        'stone_brick', 'mossy_stone_brick', 'cracked_stone_brick', 'brick', 'cut_sandstone', 'sandstone_chiseled',
        'brick_nether', 'brick_chiseled', 'quartz', 'quartz_chiseled', 'quartz_lines'
    ]
    farmParts.forEach(part => {
        farmBricks.forEach(brick => groupedIds.push(`forestry:farm_${part}_${brick}`))
    })

    const mekTiers = ['basic', 'advanced', 'elite', 'ultimate']
    const mekTransmitters = ['universal_cable', 'mechanical_pipe', 'logistical_transporter', 'pressurized_tube', 'thermodynamic_conductor']
    const mekFactories = ['smelting', 'enriching', 'crushing', 'compressing', 'combining', 'purifying', 'injecting', 'infusing', 'sawing']
    mekTiers.forEach(tier => {
        groupedIds.push(`mekanism:control_circuit/${tier}`)
        groupedIds.push(`mekanism:energy_cube/${tier}`)
        groupedIds.push(`mekanism:tier_installer/${tier}`)
        mekTransmitters.forEach(transmitter => groupedIds.push(`mekanism:transmitter/${transmitter}/${tier}`))
        mekFactories.forEach(factory => groupedIds.push(`mekanism:factory/${tier}/${factory}`))
    })

    const powahTiers = ['starter', 'basic', 'hardened', 'blazing', 'niotic', 'spirited', 'nitro']
    const powahBlocks = [
        'energy_cell', 'ender_cell', 'ender_gate', 'cable', 'energizing_rod', 'furnator', 'magmator',
        'thermo_generator', 'solar_panel', 'reactor', 'player_tranmitter', 'energy_hopper', 'energy_discharger'
    ]
    powahTiers.forEach(tier => {
        powahBlocks.forEach(block => groupedIds.push(`powah:crafting/${block}_${tier}`))
        if (tier != 'starter') {
            groupedIds.push(`powah:crafting/cable_${tier}_2`)
            groupedIds.push(`powah:crafting/capacitor_${tier}`)
        }
    })

    const enviroTiers = ['litherite', 'erodium', 'kyronite', 'pladium', 'ionite', 'aethium', 'nanorite', 'xerothium']
    const enviroModifiers = ['amplification', 'frequency', 'piezo', 'radiant']
    enviroTiers.forEach((name, index) => {
        let tier = `_${index + 1}${name}`
        groupedIds.push(`envirocore:items/boules/${tier}`)
        groupedIds.push(`envirocore:items/wafers/${tier}`)
        groupedIds.push(`envirocore:blocks/frames/ct_${name}`)
        groupedIds.push(`envirocore:envirocore/assembler/io/fe_in/${tier}`)
        groupedIds.push(`envirocore:envirocore/assembler/io/fe_out/${tier}`)
        groupedIds.push(`envirocore:envirocore/assembler/parts/ic/${tier}`)
        groupedIds.push(`envirotech:block/void_miner/ct_${name}`)
        enviroModifiers.forEach(modifier => groupedIds.push(`envirocore:envirocore/assembler/${modifier}/${tier}`))
    })

    const combGems = [
        'diamond', 'emerald', 'lapis', 'coal', 'crystalline', 'amethyst', 'apatite',
        'fluorine', 'green_sapphire', 'malachite', 'opal', 'ruby', 'sapphire', 'cinnabar'
    ]
    combGems.forEach(gem => {
        groupedIds.push(`productivebees:centrifuge/gem/honeycomb_${gem}`)
        groupedIds.push(`productivebees:centrifuge/gem/honeycomb_${gem}_block`)
    })

    const rodMetals = [
        'aluminum', 'iridium', 'lead', 'nickel', 'osmium', 'platinum', 'silver', 'tin', 'uranium', 'zinc', 'steel', 'invar', 'electrum',
        'bronze', 'iron', 'gold', 'diamond', 'copper', 'enderium', 'lumium', 'signalum', 'constantan', 'brass', 'allthemodium', 'vibranium', 'unobtainium'
    ]
    rodMetals.forEach(metal => {
        groupedIds.push(`thermal_extra:crafting/${metal}_rod`)
        groupedIds.push(`immersiveengineering:crafting/stick_${metal}`)
        groupedIds.push(`ad_astra:${metal}_rod`)
    })

    const thermalExtraMetals = ['soul_infused', 'shellite', 'twinite', 'dragonsteel', 'abyssal']
    thermalExtraMetals.forEach(metal => {
        groupedIds.push(`thermal_extra:${metal}_dust`)
        smeltingIds.push(`thermal_extra:smelting/${metal}_ingot_from_dust_smelting`)
        groupedIds.push(`thermal_extra:machine/smelter/${metal}_ingot_from_dust`)
    })

    const atmMetals = ['allthemodium', 'vibranium', 'unobtainium']
    const atmGear = ['pick', 'axe', 'shovel', 'hoe', 'sword', 'helmet', 'chestplate', 'leggings', 'boots']
    atmMetals.forEach(metal => {
        smeltingIds.push(`allthemodium:${metal}_ingot_from_dust_smelting`)
        smeltingIds.push(`allthemodium:${metal}_ingot_from_raw_smelting`)
        atmGear.forEach(gear => groupedIds.push(`allthemodium:smeltery/melting/salvage/${metal}/${metal}_from_${gear}`))
    })

    const removedIds = {
        ad_astra: [
            'ad_astra:calorite_engine',
            'ad_astra:calorite_tank',
            'ad_astra:compressor',
            'ad_astra:desh_engine',
            'ad_astra:desh_tank',
            'ad_astra:engine_frame',
            'ad_astra:etrionic_blast_furnace',
            'ad_astra:fuel_refinery',
            'ad_astra:launch_pad',
            'ad_astra:ostrum_engine',
            'ad_astra:ostrum_tank',
            'ad_astra:oxygen_loader',
            'ad_astra:rocket_fin',
            'ad_astra:rocket_nose_cone',
            'ad_astra:steel_engine',
            'ad_astra:steel_tank'
        ],
        additional_lights: [
            'additional_lights:fire_for_standing_torch_s'
        ],
        allthemodium: [
            'allthemodium:allthemodium_gear',
            'allthemodium:allthemodium_rod',
            'allthemodium:smeltery/casting/allthemodium_block',
            'allthemodium:smeltery/casting/allthemodium_ingot',
            'allthemodium:smeltery/casting/allthemodium_nugget',
            'allthemodium:smeltery/casting/unobtainium_block',
            'allthemodium:smeltery/casting/unobtainium_ingot',
            'allthemodium:smeltery/casting/unobtainium_nugget',
            'allthemodium:smeltery/casting/vibranium_block',
            'allthemodium:smeltery/casting/vibranium_ingot',
            'allthemodium:smeltery/casting/vibranium_nugget',
            'allthemodium:smeltery/melting/allthemodium_from_dust',
            'allthemodium:smeltery/melting/allthemodium_from_ore',
            'allthemodium:smeltery/melting/allthemodium_from_raw_block',
            'allthemodium:smeltery/melting/allthemodium_from_raw_ore',
            'allthemodium:smeltery/melting/unobtainium_from_dust',
            'allthemodium:smeltery/melting/unobtainium_from_ore',
            'allthemodium:smeltery/melting/unobtainium_from_raw_block',
            'allthemodium:smeltery/melting/unobtainium_from_raw_ore',
            'allthemodium:smeltery/melting/vibranium_from_dust',
            'allthemodium:smeltery/melting/vibranium_from_ore',
            'allthemodium:smeltery/melting/vibranium_from_raw_block',
            'allthemodium:smeltery/melting/vibranium_from_raw_ore',
            'allthemodium:teleport_pad',
            'allthemodium:unobtainium_gear',
            'allthemodium:unobtainium_rod',
            'allthemodium:vibranium_gear',
            'allthemodium:vibranium_rod'
        ],
        alltheores: [
            'alltheores:aluminum_gear',
            'alltheores:aluminum_ingot_from_ore_blasting',
            'alltheores:brass_gear',
            'alltheores:iridium_gear',
            'alltheores:lumium_dust_from_alloy_blending',
            'alltheores:mek_processing/aluminum/ingot/from_dust_blasting',
            'alltheores:mek_processing/iridium/ingot/from_dust_blasting',
            'alltheores:osmium_gear',
            'alltheores:osmium_ingot_from_ore_blasting',
            'alltheores:platinum_gear',
            'alltheores:signalum_dust_from_alloy_blending',
            'alltheores:smelting_dust/aluminum_ingot',
            'alltheores:smelting_dust/osmium_ingot',
            'alltheores:uranium_gear',
            'alltheores:zinc_gear'
        ],
        apotheosis: [
            'apotheosis:augmenting_table',
            'apotheosis:gem_cutting_table',
            'apotheosis:reforging_table',
            'apotheosis:salvaging_table',
            'apotheosis:simple_reforging_table'
        ],
        ars_nouveau: [
            'ars_nouveau:apprentice_spell_book_upgrade',
            'ars_nouveau:arcane_pedestal',
            'ars_nouveau:archmage_spell_book_upgrade',
            'ars_nouveau:enchanting_apparatus',
            'ars_nouveau:glyph_animate_block',
            'ars_nouveau:imbuement_chamber',
            'ars_nouveau:magebloom_fiber',
            'ars_nouveau:mob_jar',
            'ars_nouveau:novice_spell_book',
            'ars_nouveau:source_gem_block',
            'ars_nouveau:source_gem_block_2',
            'ars_nouveau:source_jar',
            'ars_nouveau:sourcestone'
        ],
        artifacts: [
            'artifacts:eternal_steak_campfire',
            'artifacts:eternal_steak_furnace',
            'artifacts:eternal_steak_smoker'
        ],
        blue_skies: [
            'blue_skies:enchanting_table_compat'
        ],
        buildinggadgets2: [
            'buildinggadgets2:gadget_building',
            'buildinggadgets2:gadget_copy_paste',
            'buildinggadgets2:gadget_cut_paste',
            'buildinggadgets2:gadget_destruction',
            'buildinggadgets2:gadget_exchanging'
        ],
        constructionwand: [
            'constructionwand:iron_wand',
            'constructionwand:stone_wand'
        ],
        cookingforblockheads: [
            'cookingforblockheads:sink'
        ],
        create: [
            'create:crafting/kinetics/clutch',
            'create:crafting/kinetics/cogwheel',
            'create:crafting/kinetics/copper_valve_handle',
            'create:crafting/kinetics/empty_blaze_burner',
            'create:crafting/kinetics/encased_chain_drive',
            'create:crafting/kinetics/encased_chain_drive_from_zinc',
            'create:crafting/kinetics/gearshift',
            'create:crafting/kinetics/large_cogwheel',
            'create:crafting/kinetics/large_cogwheel_from_little',
            'create:crafting/kinetics/mechanical_drill',
            'create:crafting/kinetics/shaft',
            'create:crafting/kinetics/steam_engine',
            'create:crafting/materials/andesite_alloy',
            'create:crafting/materials/andesite_alloy_from_zinc',
            'create:crushing/netherrack',
            'create:mixing/andesite_alloy',
            'create:mixing/andesite_alloy_from_zinc',
            'create:splashing/immersiveengineering/crushed_raw_aluminum',
            'create:splashing/mekanism/crushed_raw_osmium'
        ],
        croptopia: [
            'croptopia:documentation'
        ],
        deepresonance: [
            'deepresonance:crystallizer',
            'deepresonance:dense_glass',
            'deepresonance:dense_obsidian',
            'deepresonance:energy_collector',
            'deepresonance:filter_material',
            'deepresonance:generator_controller',
            'deepresonance:generator_part',
            'deepresonance:laser',
            'deepresonance:lens',
            'deepresonance:machine_frame',
            'deepresonance:pedestal',
            'deepresonance:purifier',
            'deepresonance:radiation_monitor',
            'deepresonance:radiation_suit_boots',
            'deepresonance:radiation_suit_chestplate',
            'deepresonance:radiation_suit_helmet',
            'deepresonance:radiation_suit_leggings',
            'deepresonance:resonating_plate',
            'deepresonance:smelter',
            'deepresonance:tank',
            'deepresonance:valve'
        ],
        draconicevolution: [
            'draconicevolution:chaotic_crafting_injector',
            'draconicevolution:components/awakened_draconium_ingot_from_dust',
            'draconicevolution:components/draconium_core',
            'draconicevolution:components/draconium_ingot_from_dust',
            'draconicevolution:components/draconium_ingot_from_ore',
            'draconicevolution:components/wyvern_core',
            'draconicevolution:dislocator_pedestal',
            'draconicevolution:machines/awakened_crafting_injector',
            'draconicevolution:machines/basic_crafting_injector',
            'draconicevolution:machines/crafting_core',
            'draconicevolution:tools/dislocator',
            'draconicevolution:wyvern_crafting_injector'
        ],
        easy_villagers: [
            'easy_villagers:auto_trader',
            'easy_villagers:breeder',
            'easy_villagers:converter',
            'easy_villagers:farmer',
            'easy_villagers:incubator',
            'easy_villagers:iron_farm',
            'easy_villagers:trader'
        ],
        elementalcraft: [
            'elementalcraft:pure_ore/draconicevolution/components/draconium_ingot_from_ore'
        ],
        enderchests: [
            'enderchests:ender_bag',
            'enderchests:ender_chest',
            'enderchests:ender_pouch'
        ],
        enderio: [
            'enderio:ae_covered_cable',
            'enderio:ae_covered_dense_cable',
            'enderio:ae_glass_cable',
            'enderio:alloy_smelting/conductive_alloy_ingot',
            'enderio:alloy_smelting/copper_alloy_ingot',
            'enderio:alloy_smelting/dark_steel_ingot',
            'enderio:alloy_smelting/end_steel_ingot',
            'enderio:alloy_smelting/energetic_alloy_ingot',
            'enderio:alloy_smelting/pulsating_alloy_ingot',
            'enderio:alloy_smelting/redstone_alloy_ingot',
            'enderio:alloy_smelting/soularium_ingot',
            'enderio:alloy_smelting/vibrant_alloy_ingot',
            'enderio:conductive_conduit',
            'enderio:ender_fluid_conduit',
            'enderio:ender_fluid_conduit_upgrade',
            'enderio:enderium_conduit',
            'enderio:endsteel_conduit',
            'enderio:energetic_conduit',
            'enderio:energy_conduit',
            'enderio:fluid_conduit',
            'enderio:iron_gear',
            'enderio:item_conduit',
            'enderio:lumium_conduit',
            'enderio:mek_advanced_pressurized_tube',
            'enderio:mek_advanced_pressurized_tube_upgrade',
            'enderio:mek_advanced_thermodynamic_conductor',
            'enderio:mek_basic_pressurized_tube',
            'enderio:mek_elite_pressurized_tube',
            'enderio:mek_elite_pressurized_tube_upgrade',
            'enderio:pressurized_fluid_conduit',
            'enderio:pressurized_fluid_conduit_upgrade',
            'enderio:pulsating_crystal',
            'enderio:redstone_conduit',
            'enderio:signalum_conduit',
            'enderio:stick',
            'enderio:vibrant_conduit',
            'enderio:vibrant_crystal'
        ],
        endertanks: [
            'endertanks:bucket',
            'endertanks:tank'
        ],
        entangled: [
            'entangled:block',
            'entangled:item'
        ],
        envirocore: [
            'envirocore:blocks/components/clear_structure_panel',
            'envirocore:blocks/components/laser_core',
            'envirocore:blocks/components/laser_lens_holder',
            'envirocore:blocks/components/structure_panel',
            'envirocore:blocks/io/item_output',
            'envirocore:blocks/io/null_io',
            'envirocore:blocks/machines/assembler',
            'envirocore:blocks/machines/memory_programmer',
            'envirocore:blocks/modifier/null_modifier',
            'envirocore:envirocore/assembler/amplification/_1litherite_downgrade',
            'envirocore:envirocore/assembler/bandwidth/_5ionite',
            'envirocore:envirocore/assembler/bandwidth/_5ionite_downgrade',
            'envirocore:envirocore/assembler/bandwidth/_6aethium',
            'envirocore:envirocore/assembler/bandwidth/_7nanorite',
            'envirocore:envirocore/assembler/bandwidth/_8xerothium',
            'envirocore:envirocore/assembler/dimensional/dimensional',
            'envirocore:envirocore/assembler/dimensional/interdimensional',
            'envirocore:envirocore/assembler/electrostatic/_5ionite',
            'envirocore:envirocore/assembler/electrostatic/_5ionite_downgrade',
            'envirocore:envirocore/assembler/electrostatic/_6aethium',
            'envirocore:envirocore/assembler/electrostatic/_7nanorite',
            'envirocore:envirocore/assembler/electrostatic/_8xerothium',
            'envirocore:envirocore/assembler/frequency/_1litherite_downgrade',
            'envirocore:envirocore/assembler/parts/redstone_obsidian_plate',
            'envirocore:envirocore/assembler/piezo/_1litherite_downgrade',
            'envirocore:envirocore/assembler/radiant/_1litherite_downgrade',
            'envirocore:items/ct_cpu',
            'envirocore:items/ct_diode',
            'envirocore:items/ct_flash_memory',
            'envirocore:items/ct_litherite2',
            'envirocore:items/ct_litherite4',
            'envirocore:items/ct_litherite6',
            'envirocore:items/ct_litherite8',
            'envirocore:items/ct_rgb_controller',
            'envirocore:items/ct_volatile_memory',
            'envirocore:items/obsidian_plate'
        ],
        envirotech: [
            'envirotech:block/ct_lens',
            'envirotech:block/ct_lens_grinder'
        ],
        evilcraft: [
            'evilcraft:crafting/blood_infuser',
            'evilcraft:crafting/eternal_water',
            'evilcraft:crafting/purifier',
            'evilcraft:crafting/sanguinary_environmental_accumulator',
            'evilcraft:crafting/sanguinary_pedestal_0',
            'evilcraft:crafting/sanguinary_pedestal_1'
        ],
        extrastorage: [
            'extrastorage:advanced_exporter',
            'extrastorage:advanced_importer',
            'extrastorage:disk/shaped/disk_1024k',
            'extrastorage:disk/shaped/disk_1048576k_fluid',
            'extrastorage:disk/shaped/disk_16384k',
            'extrastorage:disk/shaped/disk_16384k_fluid',
            'extrastorage:disk/shaped/disk_256k',
            'extrastorage:disk/shaped/disk_262144k_fluid',
            'extrastorage:disk/shaped/disk_4096k',
            'extrastorage:disk/shaped/disk_65536k_fluid',
            'extrastorage:disk/shapeless/disk_1024k',
            'extrastorage:disk/shapeless/disk_1048576k_fluid',
            'extrastorage:disk/shapeless/disk_16384k',
            'extrastorage:disk/shapeless/disk_16384k_fluid',
            'extrastorage:disk/shapeless/disk_256k',
            'extrastorage:disk/shapeless/disk_262144k_fluid',
            'extrastorage:disk/shapeless/disk_4096k',
            'extrastorage:disk/shapeless/disk_65536k_fluid',
            'extrastorage:part/storagepart_1024k',
            'extrastorage:part/storagepart_1048576k_fluid',
            'extrastorage:part/storagepart_16384k',
            'extrastorage:part/storagepart_16384k_fluid',
            'extrastorage:part/storagepart_256k',
            'extrastorage:part/storagepart_262144k_fluid',
            'extrastorage:part/storagepart_4096k',
            'extrastorage:part/storagepart_65536k_fluid',
            'extrastorage:storage_block/block_1024k',
            'extrastorage:storage_block/block_1048576k_fluid',
            'extrastorage:storage_block/block_16384k',
            'extrastorage:storage_block/block_16384k_fluid',
            'extrastorage:storage_block/block_256k',
            'extrastorage:storage_block/block_262144k_fluid',
            'extrastorage:storage_block/block_4096k',
            'extrastorage:storage_block/block_65536k_fluid'
        ],
        farmingforblockheads: [
            'farmingforblockheads:green_fertilizer',
            'farmingforblockheads:market',
            'farmingforblockheads:red_fertilizer'
        ],
        fluxnetworks: [
            'fluxnetworks:basicfluxstorage',
            'fluxnetworks:flux_dust',
            'fluxnetworks:fluxcontroller',
            'fluxnetworks:fluxplug',
            'fluxnetworks:fluxpoint'
        ],
        forbidden_arcanus: [
            'forbidden_arcanus:dark_nether_star',
            'forbidden_arcanus:deorum_ingot',
            'forbidden_arcanus:mundabitur_dust'
        ],
        forestry: [
            'forestry:alveary_fan',
            'forestry:alveary_heater',
            'forestry:alveary_hygro',
            'forestry:alveary_plain',
            'forestry:alveary_sieve',
            'forestry:alveary_stabiliser',
            'forestry:alveary_swarmer',
            'forestry:amber',
            'forestry:apiary',
            'forestry:bee_house',
            'forestry:bituminous_peat',
            'forestry:bog_earth_bucket',
            'forestry:bog_earth_can',
            'forestry:bog_earth_refractory',
            'forestry:bog_earth_wax_capsule',
            'forestry:bottler',
            'forestry:burn_barrel',
            'forestry:carpenter',
            'forestry:carpenter/bog_earth',
            'forestry:carpenter/circuits/basic',
            'forestry:carpenter/circuits/enhanced',
            'forestry:carpenter/circuits/intricate',
            'forestry:carpenter/circuits/refined',
            'forestry:carpenter/impregnated_casing',
            'forestry:carpenter/portable_analyzer',
            'forestry:carpenter/soldering_iron',
            'forestry:centrifuge',
            'forestry:fabricator',
            'forestry:fermenter',
            'forestry:fermenter/cactus',
            'forestry:fermenter/cactus_honey',
            'forestry:fermenter/cactus_juice',
            'forestry:fermenter/mushroom',
            'forestry:fermenter/mushroom_honey',
            'forestry:fermenter/mushroom_juice',
            'forestry:fermenter/potato',
            'forestry:fermenter/potato_honey',
            'forestry:fermenter/potato_juice',
            'forestry:fermenter/sapling',
            'forestry:fermenter/sapling_honey',
            'forestry:fermenter/sapling_juice',
            'forestry:fermenter/sugar_cane',
            'forestry:fermenter/sugar_cane_honey',
            'forestry:fermenter/sugar_cane_juice',
            'forestry:fermenter/wheat',
            'forestry:fermenter/wheat_honey',
            'forestry:fermenter/wheat_juice',
            'forestry:gear_bronze',
            'forestry:gear_copper',
            'forestry:gear_iron',
            'forestry:gear_tin',
            'forestry:mailbox',
            'forestry:moistener',
            'forestry:rainmaker',
            'forestry:resource_storage_amber',
            'forestry:resource_storage_silicon',
            'forestry:squeezer/fruit/cherry',
            'forestry:squeezer/fruit/dates',
            'forestry:squeezer/fruit/feijoa',
            'forestry:squeezer/fruit/lemon',
            'forestry:squeezer/fruit/orange',
            'forestry:squeezer/fruit/papaya',
            'forestry:squeezer/fruit/pear',
            'forestry:squeezer/fruit/plum',
            'forestry:squeezer/mulch',
            'forestry:still',
            'forestry:still/ethanol',
            'forestry:sturdy_machine',
            'forestry:trade_station'
        ],
        functionalstorage: [
            'functionalstorage:armory_cabinet',
            'functionalstorage:collector_upgrade',
            'functionalstorage:compacting_drawer',
            'functionalstorage:compacting_framed_drawer',
            'functionalstorage:controller_extension',
            'functionalstorage:copper_upgrade',
            'functionalstorage:diamond_upgrade',
            'functionalstorage:fluid_1',
            'functionalstorage:fluid_2',
            'functionalstorage:fluid_4',
            'functionalstorage:framed_controller_extension',
            'functionalstorage:framed_simple_compacting_drawer',
            'functionalstorage:framed_storage_controller',
            'functionalstorage:gold_upgrade',
            'functionalstorage:iron_downgrade',
            'functionalstorage:netherite_upgrade',
            'functionalstorage:oak_drawer_alternate_x1',
            'functionalstorage:oak_drawer_alternate_x2',
            'functionalstorage:oak_drawer_alternate_x4',
            'functionalstorage:puller_upgrade',
            'functionalstorage:pusher_upgrade',
            'functionalstorage:storage_controller'
        ],
        gendustry: [
            'gendustry:activity_simulator_elite_upgrade',
            'gendustry:advanced_mutatron',
            'gendustry:automation_upgrade',
            'gendustry:blank_gene_sample',
            'gendustry:blank_genetic_template',
            'gendustry:climate_control_module',
            'gendustry:cooler_upgrade',
            'gendustry:dna_extractor',
            'gendustry:dryer_upgrade',
            'gendustry:elite_upgrade_frame',
            'gendustry:environmental_processor',
            'gendustry:fertility_elite_upgrade',
            'gendustry:genetic_transposer',
            'gendustry:genetics_processor',
            'gendustry:heater_upgrade',
            'gendustry:humidifier_upgrade',
            'gendustry:immutable_upgrade',
            'gendustry:imprinter',
            'gendustry:industrial_apiary',
            'gendustry:labware',
            'gendustry:lifespan_upgrade',
            'gendustry:lighting_upgrade',
            'gendustry:mutagen/glowstone',
            'gendustry:mutagen/glowstone_dust',
            'gendustry:mutagen/redstone',
            'gendustry:mutagen/redstone_block',
            'gendustry:mutagen_producer',
            'gendustry:mutation_elite_upgrade',
            'gendustry:mutatron',
            'gendustry:nether_upgrade',
            'gendustry:pollen_kit',
            'gendustry:pollination_upgrade',
            'gendustry:power_module',
            'gendustry:productivity_elite_upgrade',
            'gendustry:productivity_upgrade',
            'gendustry:protein_liquefier',
            'gendustry:receptacle',
            'gendustry:replicator',
            'gendustry:sampler',
            'gendustry:scrubber_upgrade',
            'gendustry:sieve_upgrade',
            'gendustry:sky_upgrade',
            'gendustry:stabilizer_upgrade',
            'gendustry:territory_elite_upgrade',
            'gendustry:territory_upgrade',
            'gendustry:upgrade_frame',
            'gendustry:weatherproof_upgrade',
            'gendustry:youth_elite_upgrade'
        ],
        gtceu: [
            'gtceu:alloy_smelter/alloy_smelt_bedrockium_dust_to_block',
            'gtceu:assembler/ender_chest',
            'gtceu:assembler/redstone_lamp',
            'gtceu:assembly_line/energy_hatch_uhv',
            'gtceu:assembly_line/me_pattern_buffer_proxy',
            'gtceu:research_station/1x_gtceu_me_pattern_buffer',
            'gtceu:bender/bend_mica_insulator_ingot_to_foil',
            'gtceu:chemical_reactor/ethenone',
            'gtceu:chemical_reactor/sodium_bisulfate_from_hydroxide',
            'gtceu:chemical_reactor/sulfur_trioxide',
            'gtceu:chemical_reactor/formic_acid',
            'gtceu:large_chemical_reactor/ethenone',
            'gtceu:large_chemical_reactor/sodium_bisulfate_from_hydroxide',
            'gtceu:large_chemical_reactor/sulfur_trioxide',
            'gtceu:large_chemical_reactor/formic_acid',
            'gtceu:mega_chemical_reactor/ethenone',
            'gtceu:mega_chemical_reactor/formic_acid',
            'gtceu:mega_chemical_reactor/sodium_bisulfate_from_hydroxide',
            'gtceu:mega_chemical_reactor/sulfur_trioxide',
            'gtceu:electrolyzer/decomposition_electrolyzing_sodium_sulfate',
            'gtceu:electrolyzer/decomposition_electrolyzing_zinc_sulfate',
            'gtceu:electrolyzer/water_electrolysis',
            'gtceu:elements/bee_combine_neodymium',
            'gtceu:elements/bee_dissolve_astatine',
            'gtceu:extractor/extract_atm_star_shard',
            'gtceu:extractor/extract_germanium_dust',
            'gtceu:extractor/extract_soulium_dust',
            'gtceu:extractor/ink_dye',
            'gtceu:fluid_solidifier/solidify_pink_slime_to_ingot',
            'gtceu:fluid_solidifier/solidify_plastic_to_plate',
            'gtceu:fluid_solidifier/solidify_prosperity_gear',
            'gtceu:fluid_solidifier/solidify_prosperity_small_gear',
            'gtceu:fluid_solidifier/solidify_prosperity_to_ingot',
            'gtceu:fluid_solidifier/solidify_prosperity_to_nugget',
            'gtceu:fluid_solidifier/solidify_prosperity_to_plate',
            'gtceu:fluid_solidifier/solidify_soulium_gear',
            'gtceu:fluid_solidifier/solidify_soulium_small_gear',
            'gtceu:fluid_solidifier/solidify_soulium_to_ingot',
            'gtceu:fluid_solidifier/solidify_soulium_to_nugget',
            'gtceu:fluid_solidifier/solidify_soulium_to_plate',
            'gtceu:lathe/lathe_neodymium_doped_yttrium_aluminium_garnet_plate_to_lens',
            'gtceu:lathe/lathe_praseodymium_doped_yttrium_aluminium_garnet_plate_to_lens',
            'gtceu:macerator/macerate_wheat',
            'gtceu:shaped/block_compress_certus_quartz',
            'gtceu:shaped/block_compress_ender_pearl',
            'gtceu:shaped/block_compress_flint',
            'gtceu:shaped/block_compress_nether_star',
            'gtceu:shaped/compress_uraninite_to_ore_block',
            'gtceu:shapeless/dust_brass',
            'gtceu:shapeless/dust_bronze',
            'gtceu:smelting/smelt_dust_draconium_awakened_to_ingot',
            'gtceu:smelting/smelt_dust_germanium_to_ingot'
        ],
        hostilenetworks: [
            'hostilenetworks:deep_learner',
            'hostilenetworks:framework',
            'hostilenetworks:loot_fabricator',
            'hostilenetworks:prediction_matrix',
            'hostilenetworks:sim_chamber'
        ],
        imersiveengineering: [
            'imersiveengineering:atmstarshard/atm_star_shard'
        ],
        industrialforegoing: [
            'industrialforegoing:advanced_black_hole_tank',
            'industrialforegoing:advanced_black_hole_unit',
            'industrialforegoing:animal_baby_separator',
            'industrialforegoing:animal_feeder',
            'industrialforegoing:animal_rancher',
            'industrialforegoing:biofuel_generator',
            'industrialforegoing:bioreactor',
            'industrialforegoing:black_hole_controller',
            'industrialforegoing:block_breaker',
            'industrialforegoing:block_placer',
            'industrialforegoing:common_black_hole_tank',
            'industrialforegoing:common_black_hole_unit',
            'industrialforegoing:diamond_gear',
            'industrialforegoing:dissolution_chamber',
            'industrialforegoing:dye_mixer',
            'industrialforegoing:enchantment_applicator',
            'industrialforegoing:enchantment_extractor',
            'industrialforegoing:enchantment_factory',
            'industrialforegoing:enchantment_sorter',
            'industrialforegoing:fermentation_station',
            'industrialforegoing:fluid_collector',
            'industrialforegoing:fluid_extractor',
            'industrialforegoing:fluid_laser_base',
            'industrialforegoing:fluid_placer',
            'industrialforegoing:fluid_sieving_machine',
            'industrialforegoing:gold_gear',
            'industrialforegoing:hydroponic_bed',
            'industrialforegoing:hydroponic_simulation_processor',
            'industrialforegoing:infinity_charger',
            'industrialforegoing:iron_gear',
            'industrialforegoing:laser_drill',
            'industrialforegoing:latex_processing_unit',
            'industrialforegoing:machine_frame_pity',
            'industrialforegoing:marine_fisher',
            'industrialforegoing:material_stonework_factory',
            'industrialforegoing:mob_crusher',
            'industrialforegoing:mob_detector',
            'industrialforegoing:mob_duplicator',
            'industrialforegoing:mob_imprisonment_tool',
            'industrialforegoing:mob_slaughter_factory',
            'industrialforegoing:ore_laser_base',
            'industrialforegoing:pity_black_hole_tank',
            'industrialforegoing:pity_black_hole_unit',
            'industrialforegoing:plant_fertilizer',
            'industrialforegoing:plant_gatherer',
            'industrialforegoing:plant_sower',
            'industrialforegoing:potion_brewer',
            'industrialforegoing:resourceful_furnace',
            'industrialforegoing:sewage_composter',
            'industrialforegoing:sewer',
            'industrialforegoing:simple_black_hole_tank',
            'industrialforegoing:simple_black_hole_unit',
            'industrialforegoing:simulated_hydroponic_bed',
            'industrialforegoing:sludge_refiner',
            'industrialforegoing:spores_recreator',
            'industrialforegoing:stasis_chamber',
            'industrialforegoing:supreme_black_hole_tank',
            'industrialforegoing:supreme_black_hole_unit',
            'industrialforegoing:washing_factory',
            'industrialforegoing:water_condensator',
            'industrialforegoing:wither_builder'
        ],
        industrialforegoingsouls: [
            'industrialforegoingsouls:soul_laser_base',
            'industrialforegoingsouls:soul_network_pipe',
            'industrialforegoingsouls:soul_surge'
        ],
        integratedcrafting: [
            'integratedcrafting:crafting/part_crafting_writer',
            'integratedcrafting:crafting/part_interface_crafting',
            'integratedcrafting:crafting/part_interface_crafting_attuned'
        ],
        integrateddynamics: [
            'integrateddynamics:crafting/cable',
            'integrateddynamics:crafting/cable_rotated',
            'integrateddynamics:crafting/coal_generator',
            'integrateddynamics:crafting/delay',
            'integrateddynamics:crafting/drying_basin',
            'integrateddynamics:crafting/energy_battery',
            'integrateddynamics:crafting/enhancement_offset',
            'integrateddynamics:crafting/facade',
            'integrateddynamics:crafting/labeller',
            'integrateddynamics:crafting/logic_director',
            'integrateddynamics:crafting/logic_programmer',
            'integrateddynamics:crafting/materializer',
            'integrateddynamics:crafting/mechanical_drying_basin',
            'integrateddynamics:crafting/mechanical_squeezer',
            'integrateddynamics:crafting/part_audio_reader',
            'integrateddynamics:crafting/part_audio_writer',
            'integrateddynamics:crafting/part_block_reader',
            'integrateddynamics:crafting/part_connector_mono_directional',
            'integrateddynamics:crafting/part_display_panel',
            'integrateddynamics:crafting/part_dynamic_light_panel',
            'integrateddynamics:crafting/part_effect_writer',
            'integrateddynamics:crafting/part_entity_reader',
            'integrateddynamics:crafting/part_entity_writer',
            'integrateddynamics:crafting/part_extradimensional_reader',
            'integrateddynamics:crafting/part_fluid_reader',
            'integrateddynamics:crafting/part_inventory_reader',
            'integrateddynamics:crafting/part_inventory_writer',
            'integrateddynamics:crafting/part_machine_reader',
            'integrateddynamics:crafting/part_machine_writer',
            'integrateddynamics:crafting/part_network_reader',
            'integrateddynamics:crafting/part_redstone_reader',
            'integrateddynamics:crafting/part_redstone_writer',
            'integrateddynamics:crafting/part_static_light_panel',
            'integrateddynamics:crafting/part_world_reader',
            'integrateddynamics:crafting/proxy',
            'integrateddynamics:crafting/squeezer',
            'integrateddynamics:crafting/variable',
            'integrateddynamics:crafting/variable_transformer_input',
            'integrateddynamics:crafting/variable_transformer_output',
            'integrateddynamics:crafting/variablestore',
            'integrateddynamics:crafting/wrench',
            'integrateddynamics:mechanical_squeezer/base/menril_resin_logs',
            'integrateddynamics:mechanical_squeezer/base/menril_resin_planks',
            'integrateddynamics:special/part_connector_omni_directional',
            'integrateddynamics:special/part_connector_omni_directional_copy',
            'integrateddynamics:squeezer/base/menril_resin_logs',
            'integrateddynamics:squeezer/base/menril_resin_planks'
        ],
        integratedterminals: [
            'integratedterminals:crafting/part_terminal_crafting_job',
            'integratedterminals:crafting/part_terminal_storage',
            'integratedterminals:crafting/terminal_storage_portable'
        ],
        integratedtunnels: [
            'integratedtunnels:crafting/part_exporter_energy',
            'integratedtunnels:crafting/part_exporter_fluid',
            'integratedtunnels:crafting/part_exporter_item',
            'integratedtunnels:crafting/part_exporter_world_block',
            'integratedtunnels:crafting/part_exporter_world_energy',
            'integratedtunnels:crafting/part_exporter_world_fluid',
            'integratedtunnels:crafting/part_exporter_world_item',
            'integratedtunnels:crafting/part_importer_energy',
            'integratedtunnels:crafting/part_importer_fluid',
            'integratedtunnels:crafting/part_importer_item',
            'integratedtunnels:crafting/part_importer_world_block',
            'integratedtunnels:crafting/part_importer_world_energy',
            'integratedtunnels:crafting/part_importer_world_fluid',
            'integratedtunnels:crafting/part_importer_world_item',
            'integratedtunnels:crafting/part_interface_energy',
            'integratedtunnels:crafting/part_interface_filter_energy',
            'integratedtunnels:crafting/part_interface_filter_fluid',
            'integratedtunnels:crafting/part_interface_filter_item',
            'integratedtunnels:crafting/part_interface_fluid',
            'integratedtunnels:crafting/part_interface_item',
            'integratedtunnels:crafting/part_player_simulator'
        ],
        ironfurnaces: [
            'ironfurnaces:augments/augment_factory',
            'ironfurnaces:augments/augment_fuel',
            'ironfurnaces:augments/augment_generator',
            'ironfurnaces:augments/augment_speed',
            'ironfurnaces:furnaces/allthemodium_furnace',
            'ironfurnaces:furnaces/copper_furnace',
            'ironfurnaces:furnaces/crystal_furnace',
            'ironfurnaces:furnaces/diamond_furnace',
            'ironfurnaces:furnaces/emerald_furnace',
            'ironfurnaces:furnaces/gold_furnace',
            'ironfurnaces:furnaces/gold_furnace2',
            'ironfurnaces:furnaces/iron_furnace',
            'ironfurnaces:furnaces/iron_furnace2',
            'ironfurnaces:furnaces/netherite_furnace',
            'ironfurnaces:furnaces/obsidian_furnace',
            'ironfurnaces:furnaces/obsidian_furnace2',
            'ironfurnaces:furnaces/silver_furnace',
            'ironfurnaces:furnaces/silver_furnace2',
            'ironfurnaces:furnaces/unobtainium_furnace',
            'ironfurnaces:furnaces/vibranium_furnace',
            'ironfurnaces:upgrades/upgrade_allthemodium',
            'ironfurnaces:upgrades/upgrade_copper',
            'ironfurnaces:upgrades/upgrade_crystal',
            'ironfurnaces:upgrades/upgrade_diamond',
            'ironfurnaces:upgrades/upgrade_emerald',
            'ironfurnaces:upgrades/upgrade_gold',
            'ironfurnaces:upgrades/upgrade_gold2',
            'ironfurnaces:upgrades/upgrade_iron',
            'ironfurnaces:upgrades/upgrade_iron2',
            'ironfurnaces:upgrades/upgrade_netherite',
            'ironfurnaces:upgrades/upgrade_obsidian',
            'ironfurnaces:upgrades/upgrade_obsidian2',
            'ironfurnaces:upgrades/upgrade_silver',
            'ironfurnaces:upgrades/upgrade_silver2',
            'ironfurnaces:upgrades/upgrade_unobtainium',
            'ironfurnaces:upgrades/upgrade_vibranium'
        ],
        irons_spellbooks: [
            'irons_spellbooks:alchemist_cauldron/brew_epic_ink',
            'irons_spellbooks:alchemist_cauldron/brew_legendary_ink',
            'irons_spellbooks:alchemist_cauldron/brew_rare_ink',
            'irons_spellbooks:alchemist_cauldron/brew_uncommon_ink'
        ],
        itemcollectors: [
            'itemcollectors:advanced_collector',
            'itemcollectors:basic_collector'
        ],
        laserio: [
            'laserio:laser_connector',
            'laserio:laser_connector_advanced',
            'laserio:laser_node',
            'laserio:logic_chip_raw',
            'laserio:card_item',
            'laserio:card_fluid',
            'laserio:card_energy',
            'laserio:card_chemical',
            'laserio:card_redstone',
            'laserio:filter_basic',
            'laserio:overclocker_card',
            'laserio:overclocker_node'
        ],
        mekanism: [
            'mekanism:antiprotonic_nucleosynthesizer',
            'mekanism:atmstarshard/atm_star_shard',
            'mekanism:cardboard_box',
            'mekanism:chemical_crystallizer',
            'mekanism:chemical_dissolution_chamber',
            'mekanism:chemical_infuser',
            'mekanism:chemical_injection_chamber',
            'mekanism:chemical_oxidizer',
            'mekanism:chemical_washer',
            'mekanism:combiner',
            'mekanism:crusher',
            'mekanism:digital_miner',
            'mekanism:electric_pump',
            'mekanism:electrolytic_separator',
            'mekanism:energized_smelter',
            'mekanism:energy_tablet',
            'mekanism:enriching/enriched/diamond',
            'mekanism:enriching/enriched/redstone',
            'mekanism:enriching/enriched/refined_obsidian',
            'mekanism:enrichment_chamber',
            'mekanism:geiger_counter',
            'mekanism:infusion_conversion/diamond/from_dust',
            'mekanism:infusion_conversion/diamond/from_enriched',
            'mekanism:infusion_conversion/redstone/from_block',
            'mekanism:infusion_conversion/redstone/from_dust',
            'mekanism:infusion_conversion/redstone/from_enriched',
            'mekanism:infusion_conversion/refined_obsidian/from_dust',
            'mekanism:infusion_conversion/refined_obsidian/from_enriched',
            'mekanism:isotopic_centrifuge',
            'mekanism:laser',
            'mekanism:laser_amplifier',
            'mekanism:logistical_sorter',
            'mekanism:mekasuit_bodyarmor',
            'mekanism:mekasuit_boots',
            'mekanism:mekasuit_helmet',
            'mekanism:mekasuit_pants',
            'mekanism:metallurgic_infuser',
            'mekanism:metallurgic_infusing/alloy/atomic',
            'mekanism:metallurgic_infusing/alloy/infused',
            'mekanism:metallurgic_infusing/alloy/reinforced',
            'mekanism:module_base',
            'mekanism:module_geiger_unit',
            'mekanism:nucleosynthesizing/ender_chest',
            'mekanism:osmium_compressor',
            'mekanism:pigment_extractor',
            'mekanism:pigment_mixer',
            'mekanism:precision_sawmill',
            'mekanism:pressurized_reaction_chamber',
            'mekanism:processing/bronze/ingot/from_nuggets',
            'mekanism:processing/lategame/plutonium',
            'mekanism:processing/lategame/plutonium_pellet/from_reaction',
            'mekanism:processing/lategame/polonium',
            'mekanism:processing/lategame/polonium_pellet/from_reaction',
            'mekanism:processing/osmium/ingot/from_dust_blasting',
            'mekanism:processing/refined_obsidian/dust/from_obsidian_dust',
            'mekanism:processing/uranium/reprocessing/from_plutonium',
            'mekanism:purification_chamber',
            'mekanism:resistive_heater',
            'mekanism:rotary_condensentrator',
            'mekanism:sps_casing',
            'mekanism:sps_port',
            'mekanism:steel_casing',
            'mekanism:storage_blocks/salt',
            'mekanism:structural_glass',
            'mekanism:teleportation_core',
            'mekanism:teleporter',
            'mekanism:teleporter_frame',
            'mekanism:upgrade/energy',
            'mekanism:upgrade/filter',
            'mekanism:upgrade/gas',
            'mekanism:upgrade/muffling',
            'mekanism:upgrade/speed'
        ],
        mekanismgenerators: [
            'mekanismgenerators:fission_reactor/casing',
            'mekanismgenerators:fission_reactor/fuel_assembly',
            'mekanismgenerators:fission_reactor/port',
            'mekanismgenerators:reactor/controller',
            'mekanismgenerators:reactor/frame',
            'mekanismgenerators:reactor/glass',
            'mekanismgenerators:reactor/port'
        ],
        minecraft: [
            'minecraft:beehive',
            'minecraft:cake',
            'minecraft:ender_chest',
            'minecraft:kjs/bigreactors_basic_reactorcasing',
            'minecraft:kjs/bigreactors_reinforced_reactorcasing'
        ],
        mininggadgets: [
            'mininggadgets:mininggadget',
            'mininggadgets:mininggadget_fancy',
            'mininggadgets:mininggadget_simple',
            'mininggadgets:modificationtable',
            'mininggadgets:upgrade_battery_1',
            'mininggadgets:upgrade_battery_2',
            'mininggadgets:upgrade_battery_3',
            'mininggadgets:upgrade_efficiency_1',
            'mininggadgets:upgrade_efficiency_2',
            'mininggadgets:upgrade_efficiency_3',
            'mininggadgets:upgrade_efficiency_4',
            'mininggadgets:upgrade_efficiency_5',
            'mininggadgets:upgrade_empty',
            'mininggadgets:upgrade_fortune_1',
            'mininggadgets:upgrade_fortune_2',
            'mininggadgets:upgrade_fortune_3',
            'mininggadgets:upgrade_freezing',
            'mininggadgets:upgrade_light_placer',
            'mininggadgets:upgrade_magnet',
            'mininggadgets:upgrade_range_1',
            'mininggadgets:upgrade_range_2',
            'mininggadgets:upgrade_range_3',
            'mininggadgets:upgrade_silk',
            'mininggadgets:upgrade_size_1',
            'mininggadgets:upgrade_size_2',
            'mininggadgets:upgrade_size_3',
            'mininggadgets:upgrade_void_junk'
        ],
        mob_grinding_utils: [
            'mob_grinding_utils:recipe_entity_conveyor',
            'mob_grinding_utils:recipe_fan',
            'mob_grinding_utils:recipe_fan_upgrade_height',
            'mob_grinding_utils:recipe_fan_upgrade_speed',
            'mob_grinding_utils:recipe_fan_upgrade_width',
            'mob_grinding_utils:recipe_mob_swab',
            'mob_grinding_utils:recipe_saw',
            'mob_grinding_utils:recipe_saw_upgrade_beheading',
            'mob_grinding_utils:recipe_saw_upgrade_looting',
            'mob_grinding_utils:recipe_saw_upgrade_sharpness',
            'mob_grinding_utils:recipe_saw_upgrade_smite',
            'mob_grinding_utils:recipe_saw_upgrade_arthropod',
            'mob_grinding_utils:recipe_saw_upgrade_fire',
            'mob_grinding_utils:recipe_absorbtion_upgrade',
            'mob_grinding_utils:recipe_xpsolidifier_upgrade',
            'mob_grinding_utils:recipe_spawner_upgrade_width',
            'mob_grinding_utils:recipe_spawner_upgrade_height',
            'mob_grinding_utils:recipe_absorbtion_hopper',
            'mob_grinding_utils:recipe_tank_sink',
            'mob_grinding_utils:recipe_ender_inhibitor',
            'mob_grinding_utils:recipe_solidifier',
            'mob_grinding_utils:recipe_entity_spawner',
            'mob_grinding_utils:recipe_nutritious_feed',
            'mob_grinding_utils:recipe_cursed_feed'
        ],
        mobees: [
            'mobees:aluminum_from_bits_immersiveengineering',
            'mobees:alveary_mutator',
            'mobees:apatite_from_bits',
            'mobees:certus_from_bits_ae2',
            'mobees:coal_from_bits',
            'mobees:cobalt_from_bits_tconstruct',
            'mobees:copper_ingot_from_bits',
            'mobees:gold_ingot_from_bits',
            'mobees:iron_ingot_from_bits',
            'mobees:lead_from_bits_alltheores',
            'mobees:lead_from_bits_gtceu',
            'mobees:lead_from_bits_immersiveengineering',
            'mobees:lead_from_bits_mekanism',
            'mobees:lead_from_bits_railcraft',
            'mobees:lead_from_bits_thermal',
            'mobees:netherite_scrap_from_bits',
            'mobees:nickel_from_bits_gtceu',
            'mobees:osmium_from_bits_mekanism',
            'mobees:silver_from_bits_immersiveengineering',
            'mobees:tin_from_bits',
            'mobees:yellorium_from_bits_bigreactors',
            'mobees:zinc_from_bits_create'
        ],
        modularrouters: [
            'modularrouters:activator_module',
            'modularrouters:augment_core',
            'modularrouters:blank_module',
            'modularrouters:blank_upgrade',
            'modularrouters:blast_upgrade',
            'modularrouters:bulk_item_filter',
            'modularrouters:camouflage_upgrade',
            'modularrouters:detector_module',
            'modularrouters:distributor_module',
            'modularrouters:dropper_module',
            'modularrouters:energy_distributor_module',
            'modularrouters:energy_output_module',
            'modularrouters:energy_upgrade',
            'modularrouters:extruder_module_2',
            'modularrouters:fast_pickup_augment',
            'modularrouters:filter_round_robin_augment',
            'modularrouters:flinger_module',
            'modularrouters:fluid_module',
            'modularrouters:fluid_module_2',
            'modularrouters:fluid_module_2_x4',
            'modularrouters:fluid_upgrade',
            'modularrouters:inspection_filter',
            'modularrouters:mimic_augment',
            'modularrouters:mod_filter',
            'modularrouters:modular_router',
            'modularrouters:muffler_upgrade',
            'modularrouters:pickup_delay_augment',
            'modularrouters:placer_module',
            'modularrouters:player_module',
            'modularrouters:puller_module_1',
            'modularrouters:puller_module_2',
            'modularrouters:puller_module_2_x4',
            'modularrouters:pushing_augment',
            'modularrouters:range_down_augment',
            'modularrouters:range_up_augment',
            'modularrouters:redstone_augment',
            'modularrouters:regex_filter',
            'modularrouters:regulator_augment',
            'modularrouters:security_upgrade',
            'modularrouters:sender_module_1',
            'modularrouters:sender_module_1_alt',
            'modularrouters:sender_module_2',
            'modularrouters:sender_module_2_x4',
            'modularrouters:sender_module_3',
            'modularrouters:speed_upgrade',
            'modularrouters:stack_augment',
            'modularrouters:stack_upgrade',
            'modularrouters:sync_upgrade',
            'modularrouters:tag_filter',
            'modularrouters:vacuum_module',
            'modularrouters:void_module',
            'modularrouters:xp_vacuum_augment'
        ],
        occultism: [
            'occultism:crafting/chalk_gold_impure',
            'occultism:crafting/chalk_purple_impure',
            'occultism:crafting/chalk_red_impure',
            'occultism:crafting/chalk_white_impure',
            'occultism:ritual/craft_dimensional_mineshaft',
            'occultism:ritual/craft_miner_afrit_deeps',
            'occultism:ritual/craft_miner_djinni_ores',
            'occultism:ritual/craft_miner_foliot_unspecialized',
            'occultism:ritual/craft_miner_marid_master'
        ],
        pipez: [
            'pipez:advanced_upgrade',
            'pipez:basic_upgrade',
            'pipez:energy_pipe',
            'pipez:fluid_pipe',
            'pipez:gas_pipe',
            'pipez:improved_upgrade',
            'pipez:item_pipe',
            'pipez:ultimate_upgrade',
            'pipez:universal_pipe'
        ],
        powah: [
            'powah:crafting/dielectric_casing',
            'powah:crafting/dielectric_paste',
            'powah:crafting/dielectric_paste_2',
            'powah:crafting/dielectric_rod',
            'powah:crafting/dielectric_rod_h',
            'powah:crafting/energizing_orb',
            'powah:crafting/energy_cell_basic_2'
        ],
        productivebees: [
            'productivebees:bee_conversion/create_enchantment_industry/hyper_experience_bee',
            'productivebees:bee_conversion/gems/lepidolite_bee',
            'productivebees:bee_conversion/gtceu/neutronium_bee',
            'productivebees:bee_conversion/gtceu/realgar_bee',
            'productivebees:bee_conversion/reactors/graphite_bee',
            'productivebees:bee_produce/create_enchantment_industry/hyper_experience_bee',
            'productivebees:bottler',
            'productivebees:bottler/honey_treat',
            'productivebees:breeding_chamber',
            'productivebees:catcher',
            'productivebees:centrifuge',
            'productivebees:centrifuge/gems/honeycomb_ruby',
            'productivebees:centrifuge/gems/honeycomb_ruby_block',
            'productivebees:centrifuge/honeycomb_fossilised',
            'productivebees:centrifuge/honeycomb_fossilised_block',
            'productivebees:centrifuge_cauldron',
            'productivebees:gene_indexer',
            'productivebees:heated_centrifuge',
            'productivebees:honey_treat',
            'productivebees:honey_treat_from_block',
            'productivebees:incubator',
            'productivebees:mysticalagriculture/awakened_supremium_bee',
            'productivebees:mysticalagriculture/imperium_bee',
            'productivebees:mysticalagriculture/inferium_bee',
            'productivebees:mysticalagriculture/insanium_bee',
            'productivebees:mysticalagriculture/prudentium_bee',
            'productivebees:mysticalagriculture/supremium_bee',
            'productivebees:mysticalagriculture/tertium_bee',
            'productivebees:nests/beehive',
            'productivebees:powered_centrifuge/mekanism',
            'productivebees:powered_centrifuge/thermal',
            'productivebees:upgrade_time',
            'productivebees:upgrades/anti_teleport',
            'productivebees:upgrades/base',
            'productivebees:upgrades/comb_block',
            'productivebees:upgrades/productivity',
            'productivebees:upgrades/productivity_2',
            'productivebees:upgrades/productivity_3',
            'productivebees:upgrades/productivity_4',
            'productivebees:upgrades/simulator',
            'productivebees:upgrades/time'
        ],
        productivetrees: [
            'productivetrees:sawmill'
        ],
        projecte: [
            'projecte:aeternalis_fuel',
            'projecte:alchemical_coal',
            'projecte:collector_mk1',
            'projecte:collector_mk2',
            'projecte:collector_mk3',
            'projecte:condenser_mk1',
            'projecte:condenser_mk2',
            'projecte:conversions/aeternalis_fuel_to_mobius_fuel',
            'projecte:conversions/mobius_fuel_to_alchemical_coal',
            'projecte:dark_matter',
            'projecte:high_covalence_dust',
            'projecte:low_covalence_dust',
            'projecte:medium_covalence_dust',
            'projecte:mobius_fuel',
            'projecte:philosophers_stone',
            'projecte:philosophers_stone_alt',
            'projecte:red_alchemical_bag',
            'projecte:red_matter',
            'projecte:red_matter_alt',
            'projecte:relay_mk1',
            'projecte:transmutation_table',
            'projecte:transmutation_tablet'
        ],
        projectred: [
            'projectred_core:anode',
            'projectred_core:boule',
            'projectred_core:cathode',
            'projectred_core:conductive_plate',
            'projectred_core:copper_coil',
            'projectred_core:draw_plate',
            'projectred_core:electrotine_generator',
            'projectred_core:electrotine_ingot',
            'projectred_core:electrotine_iron_comp',
            'projectred_core:electrotine_silicon',
            'projectred_core:electrotine_silicon_comp',
            'projectred_core:energized_silicon',
            'projectred_core:energized_silicon_chip',
            'projectred_core:glow_silicon_comp',
            'projectred_core:gold_coil',
            'projectred_core:infused_silicon',
            'projectred_core:iron_coil',
            'projectred_core:motor',
            'projectred_core:plate',
            'projectred_core:platformed_plate',
            'projectred_core:pointer',
            'projectred_core:red_ingot',
            'projectred_core:red_iron_comp',
            'projectred_core:red_silicon_comp',
            'projectred_core:sand_coal_comp',
            'projectred_core:silicon',
            'projectred_core:silicon_chip',
            'projectred_expansion:auto_crafter',
            'projectred_expansion:battery',
            'projectred_expansion:battery_box',
            'projectred_expansion:block_breaker',
            'projectred_expansion:charging_bench',
            'projectred_expansion:deployer',
            'projectred_expansion:electric_screwdriver',
            'projectred_expansion:fire_starter',
            'projectred_expansion:frame',
            'projectred_expansion:frame_actuator',
            'projectred_expansion:frame_motor',
            'projectred_expansion:pneumatic_tube',
            'projectred_expansion:project_bench',
            'projectred_expansion:transposer',
            'projectred_exploration:backpack_dye',
            'projectred_exploration:black_backpack',
            'projectred_exploration:blue_backpack',
            'projectred_exploration:brown_backpack',
            'projectred_exploration:cyan_backpack',
            'projectred_exploration:gray_backpack',
            'projectred_exploration:green_backpack',
            'projectred_exploration:light_blue_backpack',
            'projectred_exploration:light_gray_backpack',
            'projectred_exploration:lime_backpack',
            'projectred_exploration:magenta_backpack',
            'projectred_exploration:orange_backpack',
            'projectred_exploration:peridot_axe',
            'projectred_exploration:peridot_boots',
            'projectred_exploration:peridot_chestplate',
            'projectred_exploration:peridot_helmet',
            'projectred_exploration:peridot_hoe',
            'projectred_exploration:peridot_leggings',
            'projectred_exploration:peridot_pickaxe',
            'projectred_exploration:peridot_saw',
            'projectred_exploration:peridot_shovel',
            'projectred_exploration:peridot_sickle',
            'projectred_exploration:peridot_sword',
            'projectred_exploration:pink_backpack',
            'projectred_exploration:purple_backpack',
            'projectred_exploration:red_backpack',
            'projectred_exploration:ruby_axe',
            'projectred_exploration:ruby_boots',
            'projectred_exploration:ruby_chestplate',
            'projectred_exploration:ruby_helmet',
            'projectred_exploration:ruby_hoe',
            'projectred_exploration:ruby_leggings',
            'projectred_exploration:ruby_pickaxe',
            'projectred_exploration:ruby_saw',
            'projectred_exploration:ruby_shovel',
            'projectred_exploration:ruby_sickle',
            'projectred_exploration:ruby_sword',
            'projectred_exploration:sapphire_axe',
            'projectred_exploration:sapphire_boots',
            'projectred_exploration:sapphire_chestplate',
            'projectred_exploration:sapphire_helmet',
            'projectred_exploration:sapphire_hoe',
            'projectred_exploration:sapphire_leggings',
            'projectred_exploration:sapphire_pickaxe',
            'projectred_exploration:sapphire_saw',
            'projectred_exploration:sapphire_shovel',
            'projectred_exploration:sapphire_sickle',
            'projectred_exploration:sapphire_sword',
            'projectred_exploration:white_backpack',
            'projectred_exploration:yellow_backpack',
            'projectred_fabrication:blank_photomask',
            'projectred_fabrication:ic_workbench',
            'projectred_fabrication:lithography_table',
            'projectred_fabrication:packaging_table',
            'projectred_fabrication:plotting_table',
            'projectred_fabrication:rough_silicon_wafer'
        ],
        pylons: [
            'pylons:expulsion_pylon',
            'pylons:harvester_pylon',
            'pylons:infusion_pylon',
            'pylons:interdiction_pylon'
        ],
        quarryplus: [
            'quarryplus:adv_pump',
            'quarryplus:adv_quarry',
            'quarryplus:book_mover',
            'quarryplus:exp_pump',
            'quarryplus:filler',
            'quarryplus:filter_module',
            'quarryplus:flex_marker',
            'quarryplus:flex_marker_workbench',
            'quarryplus:fuel_module_normal',
            'quarryplus:marker_workbench',
            'quarryplus:mini_quarry',
            'quarryplus:mining_well',
            'quarryplus:mover',
            'quarryplus:placer_plus',
            'quarryplus:pump_plus',
            'quarryplus:quarry',
            'quarryplus:solid_fuel_quarry',
            'quarryplus:status_checker',
            'quarryplus:y_setter'
        ],
        railcraft: [
            'railcraft:brass_gear',
            'railcraft:bronze_gear',
            'railcraft:copper_gear',
            'railcraft:gold_gear',
            'railcraft:invar_gear',
            'railcraft:iron_gear',
            'railcraft:lead_gear',
            'railcraft:nickel_gear',
            'railcraft:silver_gear',
            'railcraft:steel_gear',
            'railcraft:tin_gear',
            'railcraft:zinc_gear'
        ],
        rebornstorage: [
            'rebornstorage:disks/large_fluid_disk',
            'rebornstorage:disks/large_fluid_storage_disk_from_storage_housing',
            'rebornstorage:disks/large_item_disk',
            'rebornstorage:disks/large_item_storage_disk_from_storage_housing',
            'rebornstorage:disks/larger_fluid_disk',
            'rebornstorage:disks/larger_fluid_storage_disk_from_storage_housing',
            'rebornstorage:disks/larger_item_disk',
            'rebornstorage:disks/larger_item_storage_disk_from_storage_housing',
            'rebornstorage:disks/medium_fluid_disk',
            'rebornstorage:disks/medium_fluid_storage_disk_from_storage_housing',
            'rebornstorage:disks/medium_item_disk',
            'rebornstorage:disks/medium_item_storage_disk_from_storage_housing',
            'rebornstorage:disks/small_fluid_disk',
            'rebornstorage:disks/small_fluid_storage_disk_from_storage_housing',
            'rebornstorage:disks/small_item_disk',
            'rebornstorage:disks/small_item_storage_disk_from_storage_housing',
            'rebornstorage:parts/large_fluid_disk_part',
            'rebornstorage:parts/large_item_disk_part',
            'rebornstorage:parts/larger_fluid_disk_part',
            'rebornstorage:parts/larger_item_disk_part',
            'rebornstorage:parts/medium_fluid_disk_part',
            'rebornstorage:parts/medium_item_disk_part',
            'rebornstorage:parts/small_fluid_disk_part',
            'rebornstorage:parts/small_item_disk_part'
        ],
        reliquary: [
            'reliquary:rod_of_lyssa',
            'reliquary:twilight_cloak'
        ],
        rftoolsbase: [
            'rftoolsbase:machine_frame'
        ],
        rftoolsbuilder: [
            'rftoolsbuilder:builder',
            'rftoolsbuilder:shape_card_quarry',
            'rftoolsbuilder:shape_card_quarry_fortune',
            'rftoolsbuilder:shape_card_quarry_silk'
        ],
        rftoolsutility: [
            'rftoolsutility:screen_controller'
        ],
        sanguine_networks: [
            'sanguine_networks:virtual_sacrificer'
        ],
        silentgear: [
            'silentgear:blueprint_paper',
            'silentgear:bronze_ingot',
            'silentgear:salvager',
            'silentgear:template_board'
        ],
        simplemagnets: [
            'simplemagnets:advanced_demagnetization_coil',
            'simplemagnets:advancedmagnet',
            'simplemagnets:basic_demagnetization_coil',
            'simplemagnets:basicmagnet'
        ],
        sophisticatedbackpacks: [
            'sophisticatedbackpacks:backpack',
            'sophisticatedbackpacks:stack_upgrade_omega_tier',
            'sophisticatedbackpacks:copper_backpack',
            'sophisticatedbackpacks:iron_backpack',
            'sophisticatedbackpacks:iron_backpack_from_copper',
            'sophisticatedbackpacks:gold_backpack',
            'sophisticatedbackpacks:diamond_backpack',
            'sophisticatedbackpacks:netherite_backpack',
            'sophisticatedbackpacks:upgrade_base',
            'sophisticatedbackpacks:stack_upgrade_starter_tier',
            'sophisticatedbackpacks:stack_upgrade_tier_1',
            'sophisticatedbackpacks:stack_upgrade_tier_1_from_starter',
            'sophisticatedbackpacks:stack_upgrade_tier_2',
            'sophisticatedbackpacks:stack_upgrade_tier_3',
            'sophisticatedbackpacks:stack_upgrade_tier_4',
            'sophisticatedbackpacks:stack_upgrade_starter_tier_to_tier_1_conversion',
            'sophisticatedbackpacks:stack_upgrade_starter_tier_to_tier_2_conversion',
            'sophisticatedbackpacks:stack_upgrade_starter_tier_to_tier_3_conversion',
            'sophisticatedbackpacks:stack_upgrade_starter_tier_to_tier_4_conversion',
            'sophisticatedbackpacks:stack_upgrade_tier_1_to_tier_2_conversion',
            'sophisticatedbackpacks:stack_upgrade_tier_1_to_tier_3_conversion',
            'sophisticatedbackpacks:stack_upgrade_tier_1_to_tier_4_conversion',
            'sophisticatedbackpacks:stack_upgrade_tier_2_to_tier_3_conversion',
            'sophisticatedbackpacks:stack_upgrade_tier_2_to_tier_4_conversion',
            'sophisticatedbackpacks:stack_upgrade_tier_3_to_tier_4_conversion',
            'sophisticatedbackpacks:pickup_upgrade',
            'sophisticatedbackpacks:filter_upgrade',
            'sophisticatedbackpacks:void_upgrade',
            'sophisticatedbackpacks:compacting_upgrade',
            'sophisticatedbackpacks:deposit_upgrade',
            'sophisticatedbackpacks:restock_upgrade',
            'sophisticatedbackpacks:refill_upgrade',
            'sophisticatedbackpacks:tool_swapper_upgrade',
            'sophisticatedbackpacks:crafting_upgrade',
            'sophisticatedbackpacks:stonecutter_upgrade',
            'sophisticatedbackpacks:smelting_upgrade',
            'sophisticatedbackpacks:smoking_upgrade',
            'sophisticatedbackpacks:blasting_upgrade',
            'sophisticatedbackpacks:tank_upgrade',
            'sophisticatedbackpacks:battery_upgrade',
            'sophisticatedbackpacks:pump_upgrade',
            'sophisticatedbackpacks:feeding_upgrade',
            'sophisticatedbackpacks:alchemy_upgrade',
            'sophisticatedbackpacks:anvil_upgrade',
            'sophisticatedbackpacks:smithing_upgrade',
            'sophisticatedbackpacks:mob_catcher_upgrade',
            'sophisticatedbackpacks:everlasting_upgrade',
            'sophisticatedbackpacks:inception_upgrade',
            'sophisticatedbackpacks:magnet_upgrade',
            'sophisticatedbackpacks:advanced_pickup_upgrade',
            'sophisticatedbackpacks:advanced_filter_upgrade',
            'sophisticatedbackpacks:advanced_magnet_upgrade',
            'sophisticatedbackpacks:advanced_void_upgrade',
            'sophisticatedbackpacks:advanced_compacting_upgrade',
            'sophisticatedbackpacks:advanced_deposit_upgrade',
            'sophisticatedbackpacks:advanced_restock_upgrade',
            'sophisticatedbackpacks:advanced_refill_upgrade',
            'sophisticatedbackpacks:advanced_tool_swapper_upgrade',
            'sophisticatedbackpacks:advanced_pump_upgrade',
            'sophisticatedbackpacks:advanced_feeding_upgrade',
            'sophisticatedbackpacks:advanced_alchemy_upgrade',
            'sophisticatedbackpacks:auto_smelting_upgrade',
            'sophisticatedbackpacks:auto_smoking_upgrade',
            'sophisticatedbackpacks:auto_blasting_upgrade',
            'sophisticatedbackpacks:advanced_mob_catcher_upgrade',
            'sophisticatedbackpacks:xp_pump_upgrade',
            'sophisticatedbackpacks:advanced_magnet_upgrade_from_basic',
            'sophisticatedbackpacks:smoking_upgrade_from_smelting_upgrade',
            'sophisticatedbackpacks:blasting_upgrade_from_smelting_upgrade',
            'sophisticatedbackpacks:auto_smoking_upgrade_from_auto_smelting_upgrade',
            'sophisticatedbackpacks:auto_blasting_upgrade_from_auto_smelting_upgrade'
        ],
        sophisticatedstorage: [
            'sophisticatedstorage:basic_tier_upgrade',
            'sophisticatedstorage:controller',
            'sophisticatedstorage:stack_upgrade_omega_tier'
        ],
        structurecompass: [
            'structurecompass:structure_compass'
        ],
        tconstruct: [
            'tconstruct:common/basalt_blast_furnace',
            'tconstruct:common/glass/vanilla/beacon',
            'tconstruct:compat/create/andesite_alloy_iron',
            'tconstruct:compat/create/andesite_alloy_zinc',
            'tconstruct:smeltery/alloys/molten_enderium',
            'tconstruct:smeltery/alloys/molten_lumium',
            'tconstruct:smeltery/alloys/molten_signalum',
            'tconstruct:smeltery/casting/ender/eye',
            'tconstruct:smeltery/casting/metal/aluminum/ingot_gold_cast',
            'tconstruct:smeltery/casting/obsidian/chest',
            'tconstruct:smeltery/casting/scorched/foundry_controller',
            'tconstruct:smeltery/melting/metal/aluminum/dust',
            'tconstruct:smeltery/melting/metal/aluminum/ore_singular',
            'tconstruct:smeltery/melting/metal/aluminum/raw',
            'tconstruct:smeltery/melting/metal/aluminum/raw_block',
            'tconstruct:smeltery/melting/metal/enderium/dust',
            'tconstruct:smeltery/melting/metal/iron/chain_boots',
            'tconstruct:smeltery/melting/metal/iron/chain_chestplate',
            'tconstruct:smeltery/melting/metal/iron/chain_helmet',
            'tconstruct:smeltery/melting/metal/iron/chain_leggings',
            'tconstruct:smeltery/melting/metal/lumium/dust',
            'tconstruct:smeltery/melting/metal/osmium/dust',
            'tconstruct:smeltery/melting/metal/signalum/dust',
            'tconstruct:smeltery/seared/grout',
            'tconstruct:smeltery/seared/grout_multiple'
        ],
        terralith: [
            'terralith:piston_alt'
        ],
        thermal: [
            'thermal:augments/upgrade_augment_1',
            'thermal:augments/upgrade_augment_2',
            'thermal:augments/upgrade_augment_3',
            'thermal:compat/mekanism/press_mek_salt_packing',
            'thermal:dynamo_compression',
            'thermal:dynamo_disenchantment',
            'thermal:dynamo_gourmand',
            'thermal:dynamo_lapidary',
            'thermal:dynamo_magmatic',
            'thermal:dynamo_numismatic',
            'thermal:dynamo_stirling',
            'thermal:enderium_dust_2',
            'thermal:energy_duct_4',
            'thermal:energy_limiter_attachment_2',
            'thermal:filter_attachment_2',
            'thermal:fire_charge/lumium_ingot_4',
            'thermal:fire_charge/signalum_ingot_4',
            'thermal:fluid_duct_4',
            'thermal:fluid_duct_windowed_4',
            'thermal:lumium_dust_4',
            'thermal:machine_frame',
            'thermal:machines/smelter/smelter_alloy_enderium',
            'thermal:machines/smelter/smelter_alloy_lumium',
            'thermal:machines/smelter/smelter_alloy_signalum',
            'thermal:machines/smelter/smelter_enderium_dust',
            'thermal:machines/smelter/smelter_lumium_dust',
            'thermal:machines/smelter/smelter_signalum_dust',
            'thermal:parts/constantan_gear',
            'thermal:parts/diamond_gear',
            'thermal:parts/electrum_gear',
            'thermal:parts/enderium_gear',
            'thermal:parts/gold_gear',
            'thermal:parts/invar_gear',
            'thermal:parts/lead_gear',
            'thermal:parts/lumium_gear',
            'thermal:parts/nickel_gear',
            'thermal:parts/signalum_gear',
            'thermal:parts/silver_gear',
            'thermal:parts/steel_gear',
            'thermal:redstone_servo',
            'thermal:rf_coil',
            'thermal:servo_attachment_2',
            'thermal:signalum_dust_4',
            'thermal:turbo_servo_attachment_2'
        ],
        thermal_extra: [
            'thermal_extra:crafting/abyssal_integral_component',
            'thermal_extra:crafting/dragonsteel_integral_component',
            'thermal_extra:crafting/dynamo_frost',
            'thermal_extra:machine/component_assembly/redstone_servo',
            'thermal_extra:machine/crystallizer/ancient_dust'
        ],
        tiab: [
            'tiab:time_in_a_bottle'
        ],
        tombstone: [
            'tombstone:book_of_recycling'
        ],
        waystones: [
            'waystones:blackstone_waystone',
            'waystones:deepslate_waystone',
            'waystones:end_stone_waystone',
            'waystones:mossy_waystone',
            'waystones:portstone',
            'waystones:sandy_waystone',
            'waystones:sharestone',
            'waystones:warp_dust',
            'waystones:warp_stone',
            'waystones:waystone'
        ],
        wirelesschargers: [
            'wirelesschargers:advanced_wireless_block_charger',
            'wirelesschargers:advanced_wireless_player_charger',
            'wirelesschargers:basic_wireless_block_charger',
            'wirelesschargers:basic_wireless_player_charger'
        ],
        xnet: [
            'xnet:controller'
        ]
    }
    Object.keys(removedIds).forEach(mod => {
        removedIds[mod].forEach(id => groupedIds.push(id))
    })

    smeltingIds.forEach(id => {
        let end = id.lastIndexOf('smelting')
        groupedIds.push(id)
        groupedIds.push(end < 0 ? `${id}_blasting` : `${id.substring(0, end)}blasting${id.substring(end + 8)}`)
    })

    let idFilters = []
    groupedIds.forEach(id => {
        idFilters.push({ id: id })
        idFilters.push({ id: `enderio:smelting/${id.replace(':', '/')}` })
    })
    allthemods.remove(idFilters)
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
