// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

JEIEvents.hideItems(allthemods => {
    allthemods.hide([
        'minecraft:copper_ingot',
        'pneumaticcraft:copper_nugget'
    ])
})

// NOT hidden, still obtainable another way:
// pneumaticcraft:compressed_iron_gear  <- you unticked JEI hide
// pneumaticcraft:gps_tool  <- still an ingredient in 4 recipes (amadron_tablet, coordinate_tracker_upgrade, gps_area_tool, …); still has 1 PneumaticCraft: Repressurized recipe in the planner
// pneumaticcraft:pressure_chamber_glass  <- still an ingredient in 2 recipes (night_vision_upgrade, spawner_core_shell); still has 1 PneumaticCraft: Repressurized recipe in the planner
// pneumaticcraft:pressure_chamber_valve  <- still an ingredient in 1 recipe (assembly_advanced_pressure_tube); still has 1 PneumaticCraft: Repressurized recipe in the planner
