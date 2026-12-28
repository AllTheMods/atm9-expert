// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.remove({ type: 'tconstruct:alloy' })
    allthemods.remove({ type: 'tconstruct:ore_melting' })

    const tconstructRemovals = [
        /^tconstruct:.*(scorched|foundry|nether_grout)/,
        /^tconstruct:smeltery\/melting\/.*\/(dust|raw|raw_block|raw_nugget|ore|ore_sparse|ore_singular|ore_dense|oreberry)$/,
        /^tconstruct:smeltery\/casting\/metal\/.*\/(plate|gear|rod|wire|coin)_(gold|sand)_cast$/,
        /^tconstruct:smeltery\/entity_melting\/(blaze|drowned|iron_golem|piglin|zombie|villager|illager)$/,
        /^tconstruct:smeltery\/entity_melting\/heads\/(blaze|drowned|piglin|zombie)$/,
        /^tconstruct:smeltery\/melting\/slime\/ichor\//,
        /^allthemodium:smeltery\/melting\/(allthemodium|vibranium|unobtainium)_from_(dust|ore|raw_ore|raw_block)$/,
        /^productivebees:tconstruct\/honeycomb\/(aluminum|amethyst_bronze|brass|cobalt|hepatizon|knightslime|manyullyn|pig_iron|rose_gold|slimesteel|soulsteel)$/,
        /^productivebees:tconstruct\/.*_bee$/,
        'eidolon:pewter_blend',
        'tconstruct:smeltery/casting/blaze/rod_gold_cast',
        'tconstruct:smeltery/casting/blaze/rod_sand_cast',
        'tconstruct:smeltery/casting/seared/brick_composite',
        'tconstruct:smeltery/casting/seared/bricks/block',
        'tconstruct:smeltery/casting/seared/smeltery_controller',
        'tconstruct:smeltery/casting/seared/stone/block_from_clay',
        'tconstruct:smeltery/seared/basin',
        'tconstruct:smeltery/seared/channel',
        'tconstruct:smeltery/seared/chute',
        'tconstruct:smeltery/seared/drain',
        'tconstruct:smeltery/seared/duct',
        'tconstruct:smeltery/seared/faucet',
        'tconstruct:smeltery/seared/fuel_gauge',
        'tconstruct:smeltery/seared/fuel_tank',
        'tconstruct:smeltery/seared/heater',
        'tconstruct:smeltery/seared/ingot_gauge',
        'tconstruct:smeltery/seared/ingot_tank',
        'tconstruct:smeltery/seared/melter',
        'tconstruct:smeltery/seared/table',
        'tconstruct:tables/cast_chest',
        'tconstruct:tables/crafting_station',
        'tconstruct:tables/crafting_station_from_logs',
        'tconstruct:tables/crafting_station_from_tables',
        'tconstruct:tables/modifier_worktable',
        'tconstruct:tables/part_builder',
        'tconstruct:tables/part_chest',
        'tconstruct:tables/pattern',
        'tconstruct:tables/seared_forge_material',
        'tconstruct:tables/tinker_station',
        'tconstruct:tables/tinkers_anvil',
        'tconstruct:tables/tinkers_anvil_material',
        'tconstruct:tables/tinkers_chest',
        'tconstruct:tables/tinkers_forge'
    ]
    allthemods.remove(tconstructRemovals.map(recipeId => ({ id: recipeId })))
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
