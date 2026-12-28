// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

/*
  farming for blockheads custom market additions
  authored by EnigmaQuip
  for use in ATM8
  Ported to ATM9 by Mitchell52
*/

const FFBAPI = Java.loadClass('net.blay09.mods.farmingforblockheads.api.FarmingForBlockheadsAPI')

const marketSaplings = [
    'croptopia:cherry_sapling',
    'croptopia:fig_sapling',
    'croptopia:orange_sapling',
    'croptopia:nectarine_sapling',
    'croptopia:nutmeg_sapling',
    'croptopia:persimmon_sapling',
    'croptopia:apple_sapling',
    'croptopia:walnut_sapling',
    'croptopia:cashew_sapling',
    'croptopia:dragonfruit_sapling',
    'croptopia:date_sapling',
    'croptopia:almond_sapling',
    'croptopia:pear_sapling',
    'croptopia:cinnamon_sapling',
    'croptopia:peach_sapling',
    'croptopia:grapefruit_sapling',
    'croptopia:lime_sapling',
    'croptopia:apricot_sapling',
    'croptopia:kumquat_sapling',
    'croptopia:pecan_sapling',
    'croptopia:starfruit_sapling',
    'croptopia:avocado_sapling',
    'croptopia:lemon_sapling',
    'croptopia:coconut_sapling',
    'croptopia:banana_sapling',
    'croptopia:mango_sapling',
    'croptopia:plum_sapling',
    'ars_nouveau:red_archwood_sapling',
    'ars_nouveau:blue_archwood_sapling',
    'ars_nouveau:purple_archwood_sapling',
    'ars_nouveau:green_archwood_sapling',
    'minecraft:oak_sapling',
    'minecraft:mangrove_propagule',
    'minecraft:spruce_sapling',
    'minecraft:acacia_sapling',
    'minecraft:birch_sapling',
    'minecraft:jungle_sapling',
    'minecraft:dark_oak_sapling',
    'minecraft:azalea',
    'minecraft:flowering_azalea',
    'minecraft:cherry_sapling',
    'silentgear:netherwood_sapling',
    'twilightforest:canopy_sapling',
    'twilightforest:mangrove_sapling',
    'twilightforest:darkwood_sapling',
    'twilightforest:hollow_oak_sapling',
    'twilightforest:twilight_oak_sapling',
    'twilightforest:rainbow_oak_sapling',
    'integrateddynamics:menril_sapling',
    'deeperdarker:echo_sapling',
    'forbidden_arcanus:aurum_sapling',
    'gtceu:rubber_sapling',
    'evilcraft:undead_sapling'
]

const marketSeeds = [
    'farmersdelight:rice',
    'farmersdelight:tomato_seeds',
    'farmersdelight:cabbage_seeds',
    'croptopia:peanut_seed',
    'croptopia:pepper_seed',
    'croptopia:yam_seed',
    'croptopia:strawberry_seed',
    'croptopia:saguaro_seed',
    'croptopia:hops_seed',
    'croptopia:basil_seed',
    'croptopia:blackbean_seed',
    'croptopia:vanilla_seeds',
    'croptopia:ginger_seed',
    'croptopia:eggplant_seed',
    'croptopia:coffee_seed',
    'croptopia:grape_seed',
    'croptopia:asparagus_seed',
    'croptopia:turnip_seed',
    'croptopia:kale_seed',
    'croptopia:zucchini_seed',
    'croptopia:mustard_seed',
    'croptopia:rutabaga_seed',
    'croptopia:garlic_seed',
    'croptopia:currant_seed',
    'croptopia:spinach_seed',
    'croptopia:rice_seed',
    'croptopia:turmeric_seed',
    'croptopia:cranberry_seed',
    'croptopia:kiwi_seed',
    'croptopia:cantaloupe_seed',
    'croptopia:cauliflower_seed',
    'croptopia:artichoke_seed',
    'croptopia:elderberry_seed',
    'croptopia:oat_seed',
    'croptopia:rhubarb_seed',
    'croptopia:lettuce_seed',
    'croptopia:cucumber_seed',
    'croptopia:greenbean_seed',
    'croptopia:celery_seed',
    'croptopia:onion_seed',
    'croptopia:sweetpotato_seed',
    'croptopia:raspberry_seed',
    'croptopia:honeydew_seed',
    'croptopia:blackberry_seed',
    'croptopia:greenonion_seed',
    'croptopia:bellpepper_seed',
    'croptopia:soybean_seed',
    'croptopia:tea_seed',
    'croptopia:olive_seed',
    'croptopia:squash_seed',
    'croptopia:blueberry_seed',
    'croptopia:broccoli_seed',
    'croptopia:tomato_seed',
    'croptopia:corn_seed',
    'croptopia:pineapple_seed',
    'croptopia:barley_seed',
    'croptopia:leek_seed',
    'croptopia:radish_seed',
    'croptopia:cabbage_seed',
    'croptopia:tomatillo_seed',
    'croptopia:chile_pepper_seed',
    'minecraft:wheat_seeds',
    'minecraft:pumpkin_seeds',
    'minecraft:melon_seeds',
    'minecraft:beetroot_seeds',
    'supplementaries:flax_seeds',
    'occultism:datura_seeds',
    'silentgear:flax_seeds',
    'silentgear:fluffy_seeds',
    'forbidden_arcanus:golden_orchid_seeds'
]

const marketFlowers = [
    'minecraft:sunflower',
    'minecraft:oxeye_daisy',
    'minecraft:dandelion',
    'minecraft:pink_petals',
    'minecraft:cornflower',
    'minecraft:allium',
    'minecraft:pitcher_plant',
    'minecraft:rose_bush',
    'minecraft:lilac',
    'minecraft:orange_tulip',
    'minecraft:white_tulip',
    'minecraft:cherry_leaves',
    'minecraft:lily_of_the_valley',
    'minecraft:blue_orchid',
    'minecraft:pink_tulip',
    'minecraft:torchflower',
    'minecraft:peony',
    'minecraft:red_tulip',
    'minecraft:poppy',
    'minecraft:wither_rose',
    'minecraft:flowering_azalea_leaves',
    'minecraft:azure_bluet',
    'twilightforest:thorn_rose',
    'farmersdelight:wild_rice',
    'farmersdelight:wild_beetroots',
    'farmersdelight:wild_potatoes',
    'farmersdelight:wild_tomatoes',
    'farmersdelight:wild_onions',
    'farmersdelight:wild_carrots',
    'farmersdelight:wild_cabbages',
    'forbidden_arcanus:yellow_orchid',
    'forbidden_arcanus:growing_edelwood',
    'supplementaries:wild_flax'
]

ForgeEvents.onEvent('net.blay09.mods.farmingforblockheads.api.MarketRegistryReloadEvent$Post', allthemods => {
    global.MarketRegistry(allthemods)
})

global.MarketRegistry = (allthemods) => {
    const addMarketItems = (items, category) => {
        items.forEach(item => {
            if (!FFBAPI.getMarketEntry(item)) {
                FFBAPI.registerMarketEntry(item, 'minecraft:emerald', category)
            }
        })
    }

    addMarketItems(marketSaplings, FFBAPI.getMarketCategorySaplings())
    addMarketItems(marketSeeds, FFBAPI.getMarketCategorySeeds())
    addMarketItems(marketFlowers, FFBAPI.getMarketCategoryFlowers())
}

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
