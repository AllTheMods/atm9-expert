// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const railcraftRemovals = [
        'railcraft:advanced_item_loader',
        'railcraft:advanced_item_unloader',
        'railcraft:blast_furnace_bricks',
        'railcraft:crusher',
        'railcraft:force_track_emitter',
        'railcraft:goggles',
        'railcraft:manual_rolling_machine',
        'railcraft:personal_world_spike',
        'railcraft:powered_rolling_machine',
        'railcraft:steam_turbine',
        'railcraft:steel_anvil',
        'railcraft:steel_axe',
        'railcraft:steel_boots',
        'railcraft:steel_chestplate',
        'railcraft:steel_helmet',
        'railcraft:steel_hoe',
        'railcraft:steel_leggings',
        'railcraft:steel_pickaxe',
        'railcraft:steel_shears',
        'railcraft:steel_shovel',
        'railcraft:steel_sword',
        'railcraft:strengthened_glass_brass',
        'railcraft:strengthened_glass_invar',
        'railcraft:strengthened_glass_iron',
        'railcraft:strengthened_glass_nickel',
        'railcraft:strengthened_glass_tin',
        'railcraft:turbine_disk',
        'railcraft:turbine_rotor',
        'railcraft:water_tank_siding',
        'railcraft:world_spike',
        'railcraft:world_spike_minecart',
        'railcraft:worldspike_minecart_disassembly'
    ]

    allthemods.remove(railcraftRemovals.map(recipeId => ({ id: recipeId })))
    allthemods.remove({ type: 'railcraft:rolling' })
    allthemods.remove({ type: 'railcraft:crusher' })
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
