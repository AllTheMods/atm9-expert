// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const redstoneArsenalRemovals = [
        'redstone_arsenal:flux_axe',
        'redstone_arsenal:flux_boots',
        'redstone_arsenal:flux_bow',
        'redstone_arsenal:flux_chestplate',
        'redstone_arsenal:flux_controller',
        'redstone_arsenal:flux_crossbow',
        'redstone_arsenal:flux_elytra',
        'redstone_arsenal:flux_excavator',
        'redstone_arsenal:flux_fishing_rod',
        'redstone_arsenal:flux_hammer',
        'redstone_arsenal:flux_helmet',
        'redstone_arsenal:flux_leggings',
        'redstone_arsenal:flux_pickaxe',
        'redstone_arsenal:flux_quiver',
        'redstone_arsenal:flux_shield',
        'redstone_arsenal:flux_shovel',
        'redstone_arsenal:flux_sickle',
        'redstone_arsenal:flux_sword',
        'redstone_arsenal:flux_trident',
        'redstone_arsenal:flux_wrench',
        'redstone_arsenal:materials/flux_dust',
        'redstone_arsenal:materials/flux_gear',
        'redstone_arsenal:materials/flux_gem',
        'redstone_arsenal:materials/flux_ingot_fire_charge',
        'redstone_arsenal:materials/flux_ingot_fire_charge_from_dust',
        'redstone_arsenal:materials/flux_obsidian_rod',
        'redstone_arsenal:materials/flux_plating',
        'redstone_arsenal:materials/obsidian_rod',
        'redstone_arsenal:smelting/flux_ingot_from_dust_blasting',
        'redstone_arsenal:smelting/flux_ingot_from_dust_smelting'
    ]

    allthemods.remove(redstoneArsenalRemovals.map(recipeId => ({ id: recipeId })))
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
