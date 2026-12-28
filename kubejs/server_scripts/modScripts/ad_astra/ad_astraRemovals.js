// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const adAstraRemovals = [
        'ad_astra:airlock',
        'ad_astra:cable_duct',
        'ad_astra:coal_generator',
        'ad_astra:cryo_freezer',
        'ad_astra:desh_cable',
        'ad_astra:desh_fluid_pipe',
        'ad_astra:energizer',
        'ad_astra:etrionic_capacitor',
        'ad_astra:fan',
        'ad_astra:fluid_pipe_duct',
        'ad_astra:gas_tank',
        'ad_astra:gravity_normalizer',
        'ad_astra:jet_suit',
        'ad_astra:jet_suit_boots',
        'ad_astra:jet_suit_helmet',
        'ad_astra:jet_suit_pants',
        'ad_astra:large_gas_tank',
        'ad_astra:nasa_workbench',
        'ad_astra:netherite_space_boots',
        'ad_astra:netherite_space_helmet',
        'ad_astra:netherite_space_pants',
        'ad_astra:netherite_space_suit',
        'ad_astra:ostrum_fluid_pipe',
        'ad_astra:oxygen_distributor',
        'ad_astra:oxygen_gear',
        'ad_astra:oxygen_sensor',
        'ad_astra:photovoltaic_etrium_cell',
        'ad_astra:radio',
        'ad_astra:solar_panel',
        'ad_astra:space_boots',
        'ad_astra:space_helmet',
        'ad_astra:space_pants',
        'ad_astra:space_suit',
        'ad_astra:steel_cable',
        'ad_astra:ti_69',
        'ad_astra:tier_1_rover',
        'ad_astra:vent',
        'ad_astra:water_pump',
        'ad_astra:wheel',
        'ad_astra:wrench',
        'ad_astra:zip_gun',
        'ad_astra_giselle_addon:crafting/automation_nasa_workbench',
        'ad_astra_giselle_addon:crafting/fuel_loader',
        'ad_astra_giselle_addon:crafting/gravity_normalizer',
        'ad_astra_giselle_addon:crafting/netherite_oxygen_can',
        'ad_astra_giselle_addon:crafting/oxygen_can',
        'ad_astra_giselle_addon:crafting/rocket_sensor'
    ]

    allthemods.remove(adAstraRemovals.map(recipeId => ({ id: recipeId })))
    allthemods.remove({ type: 'ad_astra:cryo_freezing' })
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
