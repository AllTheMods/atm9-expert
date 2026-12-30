// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const lvDuration = 100
    const hvDuration = 200
    const evDuration = 300
    const ivDuration = 400
    const luvDuration = 600
    const uvDuration = 800

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/gas_tank')
        .itemInputs([
            '4x #forge:plates/iron',
            '#forge:rods/iron',
            '2x #forge:rings/rubber'
        ])
        .itemOutputs('ad_astra:gas_tank')
        .circuit(5)
        .duration(lvDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/fan')
        .itemInputs([
            '4x #forge:plates/steel',
            '#forge:rotors/steel',
            'gtceu:lv_electric_motor',
            'create:propeller',
            '#forge:rotors/compressed_iron'
        ])
        .itemOutputs('ad_astra:fan')
        .duration(lvDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/wheel')
        .itemInputs([
            '#forge:plates/steel',
            '4x #forge:plates/rubber',
            '#forge:rings/steel'
        ])
        .itemOutputs('ad_astra:wheel')
        .duration(lvDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/wrench')
        .itemInputs([
            '2x #forge:plates/iron',
            '2x #forge:rods/iron'
        ])
        .itemOutputs('ad_astra:wrench')
        .circuit(8)
        .duration(lvDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/radio')
        .itemInputs([
            '6x #forge:plates/steel',
            '#forge:rods/steel',
            'gtceu:lv_emitter',
            '#gtceu:circuits/lv',
            'immersiveengineering:component_electronic',
            '4x #forge:fine_wires/copper_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ad_astra:radio')
        .circuit(4)
        .duration(lvDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/large_gas_tank')
        .itemInputs([
            '2x ad_astra:gas_tank',
            '4x #forge:plates/stainless_steel',
            '#forge:rods/stainless_steel',
            'gtceu:hv_electric_pump',
            'enderio:pressurized_fluid_tank',
            '2x #forge:rings/signalum'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ad_astra:large_gas_tank')
        .circuit(1)
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/oxygen_gear')
        .itemInputs([
            '4x #forge:plates/stainless_steel',
            '3x #forge:rods/stainless_steel',
            'gtceu:hv_electric_pump',
            'ad_astra:fan',
            '#gtceu:circuits/hv',
            'mekanism:scuba_tank',
            '2x #forge:rings/dark_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ad_astra:oxygen_gear')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/airlock')
        .itemInputs([
            '7x #forge:plates/stainless_steel',
            '2x #forge:storage_blocks/steel',
            'gtceu:hv_electric_piston',
            '2x #forge:rings/rubber',
            '#gtceu:circuits/hv',
            'pneumaticcraft:pneumatic_cylinder',
            '2x #forge:screws/dark_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ad_astra:airlock')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/vent')
        .itemInputs([
            '2x #forge:plates/stainless_steel',
            '6x #forge:rods/stainless_steel'
        ])
        .itemOutputs('4x ad_astra:vent')
        .circuit(5)
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/ti_69')
        .itemInputs([
            '5x #forge:plates/stainless_steel',
            '3x #forge:glass_panes',
            'gtceu:hv_sensor',
            '#gtceu:circuits/hv',
            'pneumaticcraft:gps_tool',
            '4x #forge:fine_wires/lumium'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ad_astra:ti_69')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/zip_gun')
        .itemInputs([
            'ad_astra:large_gas_tank',
            '2x #forge:plates/stainless_steel',
            '#forge:rods/stainless_steel',
            'gtceu:hv_electric_pump',
            'pneumaticcraft:air_canister',
            '2x #forge:springs/dark_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ad_astra:zip_gun')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/space_helmet')
        .itemInputs([
            '5x #forge:plates/titanium',
            '#forge:glass_panes',
            '4x #forge:foils/polytetrafluoroethylene',
            '#gtceu:circuits/ev',
            'thermal:diving_helmet',
            '2x #forge:rings/enderium'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 288')
        .itemOutputs('ad_astra:space_helmet')
        .circuit(1)
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/space_suit')
        .itemInputs([
            '4x #forge:plates/titanium',
            'ad_astra:oxygen_gear',
            '2x ad_astra:gas_tank',
            '#minecraft:wool',
            '4x #forge:foils/polytetrafluoroethylene',
            '#gtceu:circuits/ev',
            'thermal:hazmat_chestplate',
            '2x #forge:plates/end_steel'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 576')
        .itemOutputs('ad_astra:space_suit')
        .circuit(2)
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/space_pants')
        .itemInputs([
            '5x #forge:plates/titanium',
            '2x #minecraft:wool',
            '4x #forge:foils/polytetrafluoroethylene',
            '2x twilightforest:arctic_fur',
            '2x #forge:foils/end_steel'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 288')
        .itemOutputs('ad_astra:space_pants')
        .circuit(3)
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/space_boots')
        .itemInputs([
            '2x #forge:plates/titanium',
            '2x #minecraft:wool',
            '4x #forge:foils/polytetrafluoroethylene',
            'pneumaticcraft:jet_boots_upgrade_1',
            '2x #forge:springs/enderium'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 288')
        .itemOutputs('ad_astra:space_boots')
        .circuit(4)
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/oxygen_can')
        .itemInputs([
            '4x #forge:plates/titanium',
            '#forge:rods/titanium',
            'ad_astra:gas_tank'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ad_astra_giselle_addon:oxygen_can')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/oxygen_distributor')
        .itemInputs([
            'gtceu:iv_machine_hull',
            '4x #forge:plates/desh',
            '4x ad_astra:fan',
            'ad_astra:large_gas_tank',
            'ad_astra:oxygen_loader',
            'ad_astra:oxygen_gear',
            '2x #gtceu:circuits/iv',
            'ars_nouveau:air_essence',
            '#forge:rotors/enderium'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('ad_astra:oxygen_distributor')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/gravity_normalizer')
        .itemInputs([
            'gtceu:iv_machine_hull',
            '4x #forge:plates/desh',
            'gtceu:iv_field_generator',
            '#gtceu:batteries/iv',
            '2x #gtceu:circuits/iv',
            'enderio:staff_of_levity',
            '2x #forge:gears/hsss'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('ad_astra:gravity_normalizer')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/personal_gravity_normalizer')
        .itemInputs([
            'gtceu:iv_machine_hull',
            '4x #forge:plates/tungsten_steel',
            'gtceu:iv_field_generator',
            'ad_astra:space_boots',
            '2x #gtceu:circuits/iv',
            'eidolon:gravity_belt',
            '2x #forge:rings/hsss'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('ad_astra_giselle_addon:gravity_normalizer')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/fuel_loader')
        .itemInputs([
            'gtceu:iv_machine_hull',
            '4x #forge:plates/tungsten_steel',
            '2x gtceu:iv_electric_pump',
            '2x #gtceu:circuits/iv',
            'immersiveengineering:fluid_pump',
            '2x #forge:rings/enderium'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('ad_astra_giselle_addon:fuel_loader')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/rocket_sensor')
        .itemInputs([
            'gtceu:iv_machine_hull',
            '4x #forge:plates/tungsten_steel',
            'gtceu:iv_sensor',
            'minecraft:observer',
            '2x #gtceu:circuits/iv',
            'pneumaticcraft:block_tracker_upgrade',
            '4x #forge:foils/enderium'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('ad_astra_giselle_addon:rocket_sensor')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/cable_duct')
        .itemInputs([
            '4x #forge:plates/tungsten_steel',
            '4x #gtceu:cables/single/platinum'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('2x ad_astra:cable_duct')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/fluid_pipe_duct')
        .itemInputs([
            '4x #forge:plates/desh',
            '2x gtceu:tungsten_steel_normal_fluid_pipe'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('2x ad_astra:fluid_pipe_duct')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/netherite_space_helmet')
        .itemInputs([
            '4x #forge:plates/ostrum',
            '2x #forge:plates/rhodium_plated_palladium',
            'minecraft:netherite_helmet',
            '#forge:glass_panes',
            '#gtceu:circuits/luv',
            'mysticalagriculture:water_breathing_augment',
            '2x #forge:rings/osmiridium'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 576')
        .itemOutputs('ad_astra:netherite_space_helmet')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/netherite_space_suit')
        .itemInputs([
            '4x #forge:plates/ostrum',
            '2x #forge:plates/rhodium_plated_palladium',
            'minecraft:netherite_chestplate',
            'ad_astra:oxygen_gear',
            '2x ad_astra:large_gas_tank',
            '#gtceu:circuits/luv'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 1152')
        .itemOutputs('ad_astra:netherite_space_suit')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/netherite_space_pants')
        .itemInputs([
            '4x #forge:plates/ostrum',
            '2x #forge:plates/desh',
            '2x #forge:plates/rhodium_plated_palladium',
            'minecraft:netherite_leggings'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 576')
        .itemOutputs('ad_astra:netherite_space_pants')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/netherite_space_boots')
        .itemInputs([
            '2x #forge:plates/ostrum',
            '2x #forge:plates/desh',
            '2x #forge:plates/rhodium_plated_palladium',
            'minecraft:netherite_boots',
            'forbidden_arcanus:whirlwind_prism',
            '2x #forge:gears/swift_alloy'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 576')
        .itemOutputs('ad_astra:netherite_space_boots')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/netherite_oxygen_can')
        .itemInputs([
            '5x #forge:plates/ostrum',
            '#forge:plates/netherite',
            'ad_astra_giselle_addon:oxygen_can'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('ad_astra_giselle_addon:netherite_oxygen_can')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/oxygen_sensor')
        .itemInputs([
            '7x #forge:plates/ostrum',
            'ad_astra:fan',
            'gtceu:luv_sensor',
            '#gtceu:circuits/luv',
            'integrateddynamics:part_extradimensional_reader',
            '4x #forge:fine_wires/hafnium'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('ad_astra:oxygen_sensor')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/tier_1_rover')
        .itemInputs([
            'ad_astra:desh_engine',
            '#forge:storage_blocks/desh',
            '4x #forge:plates/desh',
            '#forge:rods/rhodium_plated_palladium',
            'ad_astra:large_gas_tank',
            'ad_astra:radio',
            '4x ad_astra:wheel',
            '2x gtceu:luv_electric_motor',
            '2x #gtceu:circuits/luv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('ad_astra:tier_1_rover')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/jet_suit_helmet')
        .itemInputs([
            '4x #forge:plates/calorite',
            '2x #forge:plates/darmstadtium',
            'minecraft:tinted_glass',
            'ad_astra:netherite_space_helmet',
            '#gtceu:circuits/uv',
            'draconicevolution:module_core',
            '4x #forge:foils/draconium_awakened'
        ])
        .inputFluids('#forge:polybenzimidazole 576')
        .itemOutputs('ad_astra:jet_suit_helmet')
        .duration(uvDuration)
        .EUt(UV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/jet_suit')
        .itemInputs([
            '2x #forge:plates/calorite',
            '4x #forge:plates/darmstadtium',
            '#gtceu:batteries/uv',
            'ad_astra:calorite_engine',
            '2x ad_astra:calorite_tank',
            'ad_astra:netherite_space_suit',
            '2x #gtceu:circuits/uv',
            'mekanism:module_jetpack_unit',
            '2x #forge:rings/draconium_awakened'
        ])
        .inputFluids('#forge:polybenzimidazole 1152')
        .itemOutputs('ad_astra:jet_suit')
        .duration(uvDuration)
        .EUt(UV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/jet_suit_pants')
        .itemInputs([
            '4x #forge:plates/calorite',
            '2x #forge:storage_blocks/calorite',
            '2x #forge:plates/darmstadtium',
            'ad_astra:netherite_space_pants'
        ])
        .inputFluids('#forge:polybenzimidazole 576')
        .itemOutputs('ad_astra:jet_suit_pants')
        .duration(uvDuration)
        .EUt(UV)

    allthemods.recipes.gtceu.assembler('gregification:ad_astra/jet_suit_boots')
        .itemInputs([
            '2x #forge:plates/calorite',
            '2x #forge:storage_blocks/calorite',
            '2x #forge:plates/darmstadtium',
            'ad_astra:netherite_space_boots',
            'mekanism:module_gravitational_modulating_unit',
            '2x #forge:springs/draconium_awakened'
        ])
        .inputFluids('#forge:polybenzimidazole 576')
        .itemOutputs('ad_astra:jet_suit_boots')
        .duration(uvDuration)
        .EUt(UV)
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
