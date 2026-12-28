// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const hvDuration = 200
    const evDuration = 300
    const ivDuration = 400
    const luvDuration = 600
    const kitDuration = 200

    const oilSandDuration = 1200
    const oilSandEut = MV

    allthemods.recipes.gtceu.assembler('gregification:thermal/machine_furnace')
        .itemInputs([
            'thermal:machine_frame',
            'thermal:rf_coil',
            '2x #forge:gears/rhodium_plated_palladium',
            'immersiveengineering:furnace_heater',
            '2x gtceu:luv_voltage_coil',
            '2x #gtceu:circuits/luv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('thermal:machine_furnace')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/machine_sawmill')
        .itemInputs([
            'thermal:machine_frame',
            'thermal:rf_coil',
            '2x #forge:gears/rhodium_plated_palladium',
            'thermal:saw_blade',
            '2x gtceu:luv_electric_motor',
            '2x #gtceu:circuits/luv',
            'create:mechanical_saw'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('thermal:machine_sawmill')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/machine_pulverizer')
        .itemInputs([
            'thermal:machine_frame',
            'thermal:rf_coil',
            '2x #forge:gears/rhodium_plated_palladium',
            'gtceu:tungsten_grinding_head',
            '2x gtceu:luv_electric_piston',
            '2x #gtceu:circuits/luv',
            'create:crushing_wheel'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('thermal:machine_pulverizer')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/machine_smelter')
        .itemInputs([
            'thermal:machine_frame',
            'thermal:rf_coil',
            '4x #forge:plates/osmiridium',
            'forbidden_arcanus:smelter_prism',
            '2x gtceu:luv_voltage_coil',
            '2x #gtceu:circuits/luv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('thermal:machine_smelter')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/machine_insolator')
        .itemInputs([
            'thermal:machine_frame',
            'thermal:rf_coil',
            '2x #forge:gears/lumium',
            'immersiveengineering:cloche',
            '2x gtceu:luv_electric_pump',
            '2x #gtceu:circuits/luv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('thermal:machine_insolator')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/machine_centrifuge')
        .itemInputs([
            'thermal:machine_frame',
            'thermal:rf_coil',
            '4x #forge:plates/ferrognetic',
            'create:mechanical_bearing',
            '2x gtceu:luv_electric_motor',
            '2x #gtceu:circuits/luv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('thermal:machine_centrifuge')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/machine_press')
        .itemInputs([
            'thermal:machine_frame',
            'thermal:rf_coil',
            '4x #forge:plates/ferrognetic',
            'create:mechanical_press',
            '2x gtceu:luv_electric_piston',
            '2x #gtceu:circuits/luv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('thermal:machine_press')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/machine_crucible')
        .itemInputs([
            'thermal:machine_frame',
            'thermal:rf_coil',
            '4x #forge:plates/osmiridium',
            'reliquary:molten_core',
            '2x gtceu:luv_voltage_coil',
            '2x #gtceu:circuits/luv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('thermal:machine_crucible')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/machine_chiller')
        .itemInputs([
            'thermal:machine_frame',
            'thermal:rf_coil',
            '4x #forge:plates/osmiridium',
            'reliquary:frozen_core',
            '2x gtceu:luv_electric_pump',
            '2x #gtceu:circuits/luv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('thermal:machine_chiller')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/machine_refinery')
        .itemInputs([
            'thermal:machine_frame',
            'thermal:rf_coil',
            '4x #forge:plates/osmiridium',
            'enderio:pressurized_fluid_tank',
            '2x gtceu:luv_electric_pump',
            '2x #gtceu:circuits/luv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('thermal:machine_refinery')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/machine_pyrolyzer')
        .itemInputs([
            'thermal:machine_frame',
            'thermal:rf_coil',
            '4x #forge:plates/ferrognetic',
            'powah:capacitor_blazing',
            '2x gtceu:luv_voltage_coil',
            '2x #gtceu:circuits/luv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('thermal:machine_pyrolyzer')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/machine_bottler')
        .itemInputs([
            'thermal:machine_frame',
            'thermal:rf_coil',
            '2x #forge:gears/rhodium_plated_palladium',
            'create:spout',
            '2x gtceu:luv_electric_pump',
            '2x #gtceu:circuits/luv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('thermal:machine_bottler')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/machine_brewer')
        .itemInputs([
            'thermal:machine_frame',
            'thermal:rf_coil',
            '4x #forge:plates/ferrognetic',
            'botania:brewery',
            '2x gtceu:luv_electric_pump',
            '2x #gtceu:circuits/luv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('thermal:machine_brewer')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/machine_crystallizer')
        .itemInputs([
            'thermal:machine_frame',
            'thermal:rf_coil',
            '4x #forge:plates/ferrognetic',
            '2x #forge:plates/signalum',
            '2x gtceu:luv_electric_pump',
            '2x #gtceu:circuits/luv',
            'ae2:growth_accelerator'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('thermal:machine_crystallizer')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/machine_crafter')
        .itemInputs([
            'thermal:machine_frame',
            'thermal:rf_coil',
            '2x #forge:gears/rhodium_plated_palladium',
            'enderio:crafter',
            '2x gtceu:luv_robot_arm',
            '2x #gtceu:circuits/luv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('thermal:machine_crafter')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/advanced_refinery')
        .itemInputs([
            'thermal:machine_frame',
            'thermal:rf_coil',
            '4x #forge:plates/ferrognetic',
            '2x #forge:plates/twinite',
            '2x thermal_extra:paraffin_wax',
            '2x gtceu:luv_electric_pump',
            '2x #gtceu:circuits/luv',
            'pneumaticcraft:refinery'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('thermal_extra:advanced_refinery')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/component_assembly')
        .itemInputs([
            'thermal:machine_frame',
            'thermal:rf_coil',
            '2x #forge:gears/enderium',
            'thermal_extra:polyolefin_plate',
            '2x gtceu:luv_robot_arm',
            '2x #gtceu:circuits/luv',
            'ae2:molecular_assembler'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('thermal_extra:component_assembly')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/endothermic_dehydrator')
        .itemInputs([
            'thermal:machine_frame',
            'thermal:rf_coil',
            '2x #forge:plates/twinite',
            '2x thermal_extra:paraffin_wax',
            '2x gtceu:luv_voltage_coil',
            '2x #gtceu:circuits/luv',
            'pneumaticcraft:vortex_tube'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('thermal_extra:endothermic_dehydrator')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/fluid_mixer')
        .itemInputs([
            'thermal:machine_frame',
            'thermal:rf_coil',
            '4x #forge:plates/ferrognetic',
            '2x #forge:plates/soul_infused',
            '2x gtceu:luv_electric_motor',
            '2x #gtceu:circuits/luv',
            'create:mechanical_mixer'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('thermal_extra:fluid_mixer')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/nitratic_igniter')
        .itemInputs([
            'thermal:machine_frame',
            'thermal:rf_coil',
            '2x #forge:gears/signalum',
            '#forge:rods/twinite',
            '2x thermal_extra:polyolefin_plate',
            '2x gtceu:luv_electric_piston',
            '2x #gtceu:circuits/luv',
            'ars_nouveau:fire_essence'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('thermal_extra:nitratic_igniter')
        .duration(luvDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/device_collector')
        .itemInputs([
            'thermal:redstone_servo',
            '4x #forge:plates/enderium',
            'enderio:vacuum_chest',
            '#forge:ender_pearls',
            '2x #forge:glass',
            '#gtceu:circuits/iv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:device_collector')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/device_composter')
        .itemInputs([
            'thermal:redstone_servo',
            '4x #minecraft:planks',
            'bloodmagic:reagentgrowth',
            '#forge:gears/ferrognetic',
            '2x #forge:glass',
            '#gtceu:circuits/iv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:device_composter')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/device_fisher')
        .itemInputs([
            'thermal:redstone_servo',
            '4x #minecraft:planks',
            'botania:rune_water',
            '#forge:gears/iesnium',
            '2x #forge:glass',
            '#gtceu:circuits/iv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:device_fisher')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/device_hive_extractor')
        .itemInputs([
            'thermal:redstone_servo',
            '4x #minecraft:planks',
            'forestry:scoop',
            '#forge:gears/ferrognetic',
            '2x #forge:glass',
            '#gtceu:circuits/iv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:device_hive_extractor')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/device_nullifier')
        .itemInputs([
            'thermal:redstone_servo',
            '4x #forge:plates/enderium',
            'bloodmagic:reagentvoid',
            '#forge:dusts/redstone',
            '2x #forge:glass',
            '#gtceu:circuits/iv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:device_nullifier')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/device_potion_diffuser')
        .itemInputs([
            'thermal:redstone_servo',
            '6x #forge:plates/lumium',
            'ars_nouveau:alchemical_sourcelink',
            '2x #forge:glass',
            '#gtceu:circuits/iv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:device_potion_diffuser')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/device_rock_gen')
        .itemInputs([
            'thermal:redstone_servo',
            '6x #forge:plates/lumium',
            'create:mechanical_drill',
            '2x #forge:glass',
            '#gtceu:circuits/iv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:device_rock_gen')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/device_soil_infuser')
        .itemInputs([
            'thermal:rf_coil',
            '4x #minecraft:planks',
            'thermal:phytogro',
            '#forge:gears/lumium',
            '2x #forge:glass',
            '#gtceu:circuits/iv',
            'mysticalagriculture:prudentium_growth_accelerator'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:device_soil_infuser')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/device_tree_extractor')
        .itemInputs([
            'thermal:redstone_servo',
            '4x #minecraft:planks',
            'create:deployer',
            '#forge:gears/ferrognetic',
            '2x #forge:glass',
            '#gtceu:circuits/iv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:device_tree_extractor')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/device_water_gen')
        .itemInputs([
            'thermal:redstone_servo',
            '4x #forge:plates/iesnium',
            'create:hose_pulley',
            '#forge:plates/ferrognetic',
            '2x #forge:glass',
            '#gtceu:circuits/iv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:device_water_gen')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/device_xp_condenser')
        .itemInputs([
            'thermal:redstone_servo',
            '4x #forge:plates/lumium',
            'thermal:xp_crystal',
            '2x #forge:plates/lapis',
            '2x #forge:glass',
            '#gtceu:circuits/iv',
            'enderio:experience_rod'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:device_xp_condenser')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/device_harvester')
        .itemInputs([
            'thermal:redstone_servo',
            '3x #minecraft:planks',
            'create:mechanical_harvester',
            '2x #forge:gears/ferrognetic',
            '2x #forge:storage_blocks/iesnium',
            '#gtceu:circuits/iv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal_extra:device_harvester')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/device_lava_gen')
        .itemInputs([
            'thermal:redstone_servo',
            '4x #forge:rods/soul_infused',
            '2x minecraft:warped_wart_block',
            'ars_nouveau:volcanic_sourcelink',
            '#forge:plates/ferrognetic',
            '#gtceu:circuits/iv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal_extra:device_lava_gen')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/energy_cell')
        .itemInputs([
            'thermal:energy_cell_frame',
            'thermal:rf_coil',
            '2x #forge:plates/ferrognetic',
            '4x #forge:plates/rubber',
            '#forge:storage_blocks/redstone',
            '#gtceu:circuits/iv',
            'ae2:energy_cell'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:energy_cell')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/fluid_cell')
        .itemInputs([
            'thermal:fluid_cell_frame',
            'thermal:redstone_servo',
            '2x #forge:plates/ferrognetic',
            '4x #forge:plates/rubber',
            '#thermal:glass/hardened',
            '#gtceu:circuits/iv',
            'pneumaticcraft:volume_upgrade'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:fluid_cell')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/charge_bench')
        .itemInputs([
            '3x thermal:rf_coil',
            '2x #forge:plates/lumium',
            '3x #forge:plates/electrum',
            '#forge:storage_blocks/redstone',
            '#gtceu:circuits/iv',
            'immersiveengineering:charging_station'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:charge_bench')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/tinker_bench')
        .itemInputs([
            'thermal:rf_coil',
            '3x #forge:plates/ferrognetic',
            '2x #minecraft:planks',
            'create:mechanical_arm',
            '2x #forge:glass',
            '#gtceu:circuits/iv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:tinker_bench')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/fluid_reservoir')
        .itemInputs([
            'thermal:redstone_servo',
            '2x #forge:plates/iesnium',
            '#forge:plates/rubber',
            'create:portable_fluid_interface',
            '2x #forge:glass',
            '#gtceu:circuits/iv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:fluid_reservoir')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/flux_capacitor')
        .itemInputs([
            'thermal:rf_coil',
            '3x #forge:plates/lumium',
            '3x #forge:dusts/redstone',
            '#gtceu:batteries/hv',
            '#gtceu:circuits/iv',
            'powah:capacitor_niotic'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:flux_capacitor')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/flux_drill')
        .itemInputs([
            'thermal:rf_coil',
            '2x #forge:plates/ferrognetic',
            '#forge:gears/gold',
            '2x #forge:gears/enderium',
            'thermal:drill_head',
            '#gtceu:circuits/iv',
            'immersiveengineering:drillhead_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:flux_drill')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/flux_saw')
        .itemInputs([
            'thermal:rf_coil',
            '2x #forge:plates/ferrognetic',
            '#forge:gears/gold',
            '2x #forge:gears/enderium',
            'thermal:saw_blade',
            '#gtceu:circuits/iv',
            'immersiveengineering:sawblade'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:flux_saw')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/flux_magnet')
        .itemInputs([
            'thermal:rf_coil',
            '3x #forge:plates/ferrognetic',
            '2x #forge:plates/lumium',
            '#forge:dusts/redstone',
            '#gtceu:circuits/iv',
            'botania:magnet_ring'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:flux_magnet')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/area_radius_augment')
        .itemInputs([
            'thermal:redstone_servo',
            '2x #forge:gears/ferrognetic',
            '2x #forge:plates/enderium',
            '#gtceu:circuits/iv',
            'pneumaticcraft:range_upgrade'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:area_radius_augment')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/machine_catalyst_augment')
        .itemInputs([
            'thermal:redstone_servo',
            '6x #forge:plates/lumium',
            '#gtceu:circuits/iv',
            'pneumaticcraft:item_life_upgrade'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:machine_catalyst_augment')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/machine_cycle_augment')
        .itemInputs([
            'thermal:redstone_servo',
            '6x #forge:plates/lumium',
            '2x #forge:gears/signalum',
            '#gtceu:circuits/iv',
            'create:cuckoo_clock'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:machine_cycle_augment')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/machine_output_augment')
        .itemInputs([
            'thermal:redstone_servo',
            '2x #forge:gears/bronze',
            '2x #forge:plates/lumium',
            '#gtceu:circuits/iv',
            'immersiveengineering:sorter'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:machine_output_augment')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/machine_efficiency_augment')
        .itemInputs([
            'thermal:rf_coil',
            '2x #forge:gears/lumium',
            '2x #forge:plates/lumium',
            '#gtceu:circuits/iv',
            'powah:capacitor_spirited'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:machine_efficiency_augment')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/machine_speed_augment')
        .itemInputs([
            'thermal:rf_coil',
            '2x #forge:gears/lumium',
            '2x #forge:plates/electrum',
            '#gtceu:circuits/iv',
            'ae2:speed_card'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:machine_speed_augment')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/rf_coil_augment')
        .itemInputs([
            'thermal:rf_coil',
            '2x #forge:plates/gold',
            '2x #forge:plates/lumium',
            '#gtceu:circuits/iv',
            'railcraft:charge_coil'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:rf_coil_augment')
        .circuit(21)
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/rf_coil_storage_augment')
        .itemInputs([
            'thermal:rf_coil',
            '3x #forge:plates/gold',
            '#forge:plates/lumium',
            '#gtceu:circuits/iv',
            'ae2:capacity_card'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:rf_coil_storage_augment')
        .circuit(22)
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/rf_coil_xfer_augment')
        .itemInputs([
            'thermal:rf_coil',
            '#forge:plates/gold',
            '3x #forge:plates/lumium',
            '#gtceu:circuits/iv',
            'immersiveengineering:capacitor_hv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:rf_coil_xfer_augment')
        .circuit(23)
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/augment_smithing_upgrade')
        .itemInputs([
            'thermal:rf_coil',
            '4x #forge:plates/invar',
            '#gtceu:circuits/iv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal_extra:augment_smithing_upgrade')
        .duration(ivDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/dynamo_fuel_augment')
        .itemInputs([
            '2x #forge:gears/lead',
            '2x #forge:plates/lumium',
            '#thermal:glass/hardened',
            '#gtceu:circuits/ev',
            'pneumaticcraft:speed_upgrade'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:dynamo_fuel_augment')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/potion_duration_augment')
        .itemInputs([
            '2x #forge:gears/lumium',
            '2x #forge:plates/copper',
            '#thermal:glass/hardened',
            '#gtceu:circuits/ev',
            'ars_nouveau:vitalic_sourcelink'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:potion_duration_augment')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/potion_amplifier_augment')
        .itemInputs([
            '2x #forge:gears/signalum',
            '2x #forge:plates/copper',
            '#thermal:glass/hardened',
            '#gtceu:circuits/hv',
            'evilcraft:potentia_sphere'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:potion_amplifier_augment')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/fluid_filter_augment')
        .itemInputs([
            '#forge:plates/signalum',
            '4x #forge:screws/copper',
            'gtceu:fluid_filter',
            '#gtceu:circuits/hv',
            'enderio:basic_fluid_filter'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:fluid_filter_augment')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/item_filter_augment')
        .itemInputs([
            '#forge:plates/signalum',
            '4x #forge:screws/copper',
            'gtceu:item_filter',
            '#gtceu:circuits/hv',
            'enderio:advanced_item_filter'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:item_filter_augment')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/item_buffer')
        .itemInputs([
            '#forge:plates/signalum',
            '4x #forge:plates/tin',
            '2x #minecraft:planks',
            '2x #forge:gems/quartz',
            '#gtceu:circuits/hv',
            'immersiveengineering:item_batcher'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('thermal:item_buffer')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/upgrade_augment_1')
        .itemInputs([
            '2x gtceu:ev_electric_motor',
            '4x #forge:gears/signalum',
            '4x #forge:plates/invar',
            'gtceu:tempered_glass',
            '4x #forge:plates/blazing_crystal',
            '2x #gtceu:circuits/ev'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('thermal:upgrade_augment_1')
        .duration(kitDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/upgrade_augment_2')
        .itemInputs([
            '2x gtceu:iv_electric_motor',
            '4x #forge:gears/lumium',
            '4x #forge:plates/electrum',
            'gtceu:laminated_glass',
            '4x #forge:plates/niotic_crystal',
            '2x #gtceu:circuits/iv',
            'thermal:upgrade_augment_1'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('thermal:upgrade_augment_2')
        .duration(kitDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/upgrade_augment_3')
        .itemInputs([
            '2x gtceu:luv_electric_motor',
            '4x #forge:gears/enderium',
            '4x #forge:plates/osmiridium',
            'gtceu:fusion_glass',
            '4x #forge:plates/spirited_crystal',
            '2x #gtceu:circuits/luv',
            'thermal:upgrade_augment_2'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('thermal:upgrade_augment_3')
        .duration(kitDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:thermal_extra/upgrade_augment')
        .itemInputs([
            '2x gtceu:zpm_electric_motor',
            '4x #forge:gears/dragonsteel',
            '4x thermal_extra:ancient_dust',
            'gtceu:fusion_glass',
            '4x #forge:plates/nitro_crystal',
            '2x #gtceu:circuits/zpm',
            'thermal:upgrade_augment_3'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('thermal_extra:upgrade_augment')
        .duration(kitDuration)
        .EUt(ZPM)

    allthemods.recipes.gtceu.assembler('gregification:thermal_extra/abyssal_upgrade_augment')
        .itemInputs([
            '2x gtceu:zpm_electric_motor',
            '4x #forge:gears/abyssal',
            '4x thermal_extra:ancient_dust',
            'gtceu:fusion_glass',
            '4x #forge:plates/nitro_crystal',
            '2x #gtceu:circuits/zpm',
            'thermal_extra:upgrade_augment',
            'gtceu:thermal_spark'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('thermal_extra:abyssal_upgrade_augment')
        .duration(kitDuration)
        .EUt(ZPM)

    allthemods.recipes.gtceu.centrifuge('gregification:thermal/oil_sand_processing')
        .itemInputs('4x #forge:oil_sands')
        .chancedOutput('minecraft:sand', 8500, 0)
        .chancedOutput('gtceu:sulfur_dust', 2500, 1500)
        .chancedOutput('minecraft:gunpowder', 1000, 1500)
        .chancedOutput('thermal:bitumen', 5000, 2500)
        .chancedOutput('gtceu:carbon_dust', 2000, 1000)
        .outputFluids('gtceu:oil 1000')
        .duration(oilSandDuration)
        .EUt(oilSandEut)
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
