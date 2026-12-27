// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

JEIEvents.hideItems(allthemods => {
    allthemods.hide([
        'tconstruct:chiseled_scorched_bricks',
        'tconstruct:fantastic_foundry',
        'tconstruct:foundry_controller',
        'tconstruct:nether_grout',
        'tconstruct:polished_scorched_stone',
        'tconstruct:scorched_alloyer',
        'tconstruct:scorched_anvil',
        'tconstruct:scorched_basin',
        'tconstruct:scorched_brick',
        'tconstruct:scorched_bricks',
        'tconstruct:scorched_bricks_fence',
        'tconstruct:scorched_bricks_slab',
        'tconstruct:scorched_bricks_stairs',
        'tconstruct:scorched_channel',
        'tconstruct:scorched_chute',
        'tconstruct:scorched_drain',
        'tconstruct:scorched_duct',
        'tconstruct:scorched_faucet',
        'tconstruct:scorched_fluid_cannon',
        'tconstruct:scorched_fuel_gauge',
        'tconstruct:scorched_fuel_tank',
        'tconstruct:scorched_glass',
        'tconstruct:scorched_glass_pane',
        'tconstruct:scorched_ingot_gauge',
        'tconstruct:scorched_ingot_tank',
        'tconstruct:scorched_ladder',
        'tconstruct:scorched_lamp',
        'tconstruct:scorched_lantern',
        'tconstruct:scorched_proxy_tank',
        'tconstruct:scorched_road',
        'tconstruct:scorched_road_slab',
        'tconstruct:scorched_road_stairs',
        'tconstruct:scorched_soul_glass',
        'tconstruct:scorched_soul_glass_pane',
        'tconstruct:scorched_stone',
        'tconstruct:scorched_stone_bucket',
        'tconstruct:scorched_table',
        'tconstruct:scorched_tinted_glass',
        'tconstruct:tinkers_anvil'
    ])
})

JEIEvents.addItems(allthemods => {
    allthemods.add(Item.of('tconstruct:tinkers_anvil', '{texture:"alltheores:bronze_block"}'))
})

JEIEvents.removeCategories(allthemods => {
    allthemods.remove('tconstruct:alloy')
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
