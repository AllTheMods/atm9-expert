// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const partDuration = 100
    const lvDuration = 200
    const mvDuration = 300

    allthemods.recipes.gtceu.assembler('gregification:projectred/plate')
        .itemInputs([
            '8x minecraft:smooth_stone',
            'pneumaticcraft:reinforced_stone',
            '2x #forge:foils/rubber'
        ])
        .itemOutputs('16x projectred_core:plate')
        .duration(partDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/conductive_plate')
        .itemInputs([
            '8x projectred_core:plate',
            'immersiveengineering:wirecoil_redstone',
            '4x #forge:fine_wires/red_alloy'
        ])
        .itemOutputs('8x projectred_core:conductive_plate')
        .duration(partDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/anode')
        .itemInputs([
            '6x projectred_core:plate',
            'immersiveengineering:electron_tube',
            '4x #forge:foils/copper'
        ])
        .itemOutputs('6x projectred_core:anode')
        .duration(partDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/cathode')
        .itemInputs([
            '6x projectred_core:plate',
            'create:electron_tube',
            '4x #forge:foils/tin'
        ])
        .itemOutputs('6x projectred_core:cathode')
        .duration(partDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/platformed_plate')
        .itemInputs([
            '8x projectred_core:plate',
            '4x projectred_core:conductive_plate',
            '4x #forge:rods/treated_wood',
            '4x #forge:screws/bronze'
        ])
        .itemOutputs('4x projectred_core:platformed_plate')
        .duration(partDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/pointer')
        .itemInputs([
            '4x projectred_core:plate',
            '4x minecraft:redstone_torch',
            'create:cogwheel',
            '#forge:rods/steel'
        ])
        .itemOutputs('4x projectred_core:pointer')
        .duration(partDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/copper_coil')
        .itemInputs([
            'createaddition:copper_spool',
            '#forge:rods/iron',
            '2x #forge:fine_wires/copper'
        ])
        .itemOutputs('projectred_core:copper_coil')
        .duration(partDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/iron_coil')
        .itemInputs([
            'createaddition:spool',
            '#forge:rods/iron',
            '4x #forge:fine_wires/steel'
        ])
        .itemOutputs('projectred_core:iron_coil')
        .duration(partDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/motor')
        .itemInputs([
            'gtceu:lv_electric_motor',
            'projectred_core:copper_coil',
            'railcraft:bushing_gear',
            '2x #forge:screws/steel'
        ])
        .itemOutputs('projectred_core:motor')
        .duration(partDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.alloy_smelter('gregification:projectred/electrotine_ingot')
        .itemInputs([
            '#forge:ingots/iron',
            '4x #forge:dusts/electrotine'
        ])
        .itemOutputs('projectred_core:electrotine_ingot')
        .duration(partDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.cutter('gregification:projectred/silicon')
        .itemInputs([
            'gtceu:silicon_wafer'
        ])
        .inputFluids('#forge:lubricant 10')
        .itemOutputs('4x projectred_core:silicon')
        .duration(partDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.alloy_smelter('gregification:projectred/infused_silicon')
        .itemInputs([
            'projectred_core:silicon',
            '4x #forge:dusts/redstone'
        ])
        .itemOutputs('projectred_core:infused_silicon')
        .duration(partDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.alloy_smelter('gregification:projectred/energized_silicon')
        .itemInputs([
            'projectred_core:silicon',
            '4x #forge:dusts/glowstone'
        ])
        .itemOutputs('projectred_core:energized_silicon')
        .duration(partDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/silicon_chip')
        .itemInputs([
            '2x projectred_core:plate',
            'projectred_core:infused_silicon',
            'immersiveengineering:component_electronic',
            '2x #forge:fine_wires/electrum'
        ])
        .itemOutputs('2x projectred_core:silicon_chip')
        .duration(partDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/energized_silicon_chip')
        .itemInputs([
            '2x projectred_core:plate',
            'projectred_core:energized_silicon',
            'powah:capacitor_basic_tiny',
            '2x #forge:fine_wires/gold'
        ])
        .itemOutputs('2x projectred_core:energized_silicon_chip')
        .duration(partDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.chemical_bath('gregification:projectred/rough_silicon_wafer')
        .itemInputs([
            'gtceu:silicon_wafer'
        ])
        .inputFluids('#forge:hydrofluoric_acid 100')
        .itemOutputs('projectred_fabrication:rough_silicon_wafer')
        .duration(partDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/blank_photomask')
        .itemInputs([
            '4x #forge:glass_panes',
            '2x enderio:fused_quartz',
            '#forge:foils/silver'
        ])
        .itemOutputs('4x projectred_fabrication:blank_photomask')
        .duration(partDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/block_breaker')
        .itemInputs([
            'gtceu:mv_machine_hull',
            'create:mechanical_drill',
            'gtceu:mv_electric_piston',
            '2x #forge:gears/steel'
        ])
        .itemOutputs('projectred_expansion:block_breaker')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/deployer')
        .itemInputs([
            'gtceu:lv_machine_hull',
            'create:brass_hand',
            'minecraft:dispenser',
            'gtceu:lv_electric_piston',
            '2x #forge:plates/cobalt_brass'
        ])
        .itemOutputs('projectred_expansion:deployer')
        .duration(lvDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/transposer')
        .itemInputs([
            'gtceu:lv_machine_hull',
            'pneumaticcraft:omnidirectional_hopper',
            'gtceu:lv_conveyor_module',
            '2x #forge:plates/deorum'
        ])
        .itemOutputs('projectred_expansion:transposer')
        .duration(lvDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/fire_starter')
        .itemInputs([
            'gtceu:lv_machine_hull',
            'create:empty_blaze_burner',
            'minecraft:flint_and_steel',
            '2x #forge:rings/wrought_iron'
        ])
        .itemOutputs('projectred_expansion:fire_starter')
        .duration(lvDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/project_bench')
        .itemInputs([
            'immersiveengineering:craftingtable',
            '#forge:chests/wooden',
            '2x #forge:plates/steel'
        ])
        .itemOutputs('projectred_expansion:project_bench')
        .duration(lvDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/auto_crafter')
        .itemInputs([
            'gtceu:lv_machine_hull',
            'create:mechanical_crafter',
            'botania:crafty_crate',
            'gtceu:lv_robot_arm',
            '2x #gtceu:circuits/lv',
            '2x #forge:ingots/electrotine_alloy'
        ])
        .itemOutputs('projectred_expansion:auto_crafter')
        .duration(lvDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/battery')
        .itemInputs([
            'gtceu:lv_battery_hull',
            'powah:dielectric_rod',
            '4x #forge:dusts/electrotine',
            '2x #forge:foils/tin'
        ])
        .itemOutputs('projectred_expansion:battery')
        .duration(lvDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/battery_box')
        .itemInputs([
            'gtceu:lv_machine_hull',
            '4x projectred_expansion:battery',
            'powah:capacitor_basic',
            '2x #forge:ingots/electrotine_alloy'
        ])
        .itemOutputs('projectred_expansion:battery_box')
        .duration(lvDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/charging_bench')
        .itemInputs([
            'gtceu:lv_machine_hull',
            'pneumaticcraft:charging_station',
            '2x projectred_expansion:battery',
            'projectred_core:copper_coil',
            '2x #forge:ingots/electrotine_alloy'
        ])
        .itemOutputs('projectred_expansion:charging_bench')
        .duration(lvDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/electrotine_generator')
        .itemInputs([
            'gtceu:lv_machine_hull',
            'immersiveengineering:dynamo',
            '2x immersiveengineering:coil_lv',
            '#forge:rotors/bronze',
            '2x #forge:ingots/electrotine_alloy'
        ])
        .itemOutputs('projectred_core:electrotine_generator')
        .duration(lvDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/electric_screwdriver')
        .itemInputs([
            'projectred_expansion:battery',
            'gtceu:lv_electric_motor',
            '#forge:gems/sapphire',
            '2x #forge:screws/steel'
        ])
        .itemOutputs('projectred_expansion:electric_screwdriver')
        .duration(lvDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/pneumatic_tube')
        .itemInputs([
            '2x pneumaticcraft:pressure_tube',
            '2x gtceu:glass_tube',
            '2x #forge:plates/brass'
        ])
        .itemOutputs('8x projectred_expansion:pneumatic_tube')
        .duration(lvDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/frame')
        .itemInputs([
            'create:linear_chassis',
            '2x #forge:frames/bronze',
            '4x #forge:rods/treated_wood'
        ])
        .itemOutputs('8x projectred_expansion:frame')
        .duration(lvDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/frame_motor')
        .itemInputs([
            'gtceu:mv_machine_hull',
            'projectred_core:motor',
            'create:mechanical_bearing',
            '2x #forge:gears/blue_steel',
            '#gtceu:circuits/mv',
            '2x #forge:ingots/electrotine_alloy'
        ])
        .itemOutputs('projectred_expansion:frame_motor')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/frame_actuator')
        .itemInputs([
            'gtceu:mv_machine_hull',
            'create:gantry_carriage',
            'gtceu:mv_electric_piston',
            '2x projectred_core:copper_coil',
            '2x #forge:plates/red_steel',
            '2x #forge:ingots/electrotine_alloy'
        ])
        .itemOutputs('projectred_expansion:frame_actuator')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/ic_workbench')
        .itemInputs([
            'gtceu:mv_machine_hull',
            'immersiveengineering:circuit_table',
            'projectred_fabrication:ic_blueprint',
            'ae2:blank_pattern',
            '2x #gtceu:circuits/mv',
            '2x #forge:plates/aluminum'
        ])
        .itemOutputs('projectred_fabrication:ic_workbench')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/plotting_table')
        .itemInputs([
            'gtceu:mv_machine_hull',
            'pneumaticcraft:uv_light_box',
            'gtceu:mv_emitter',
            'projectred_fabrication:blank_photomask',
            'occultism:spirit_attuned_gem',
            '2x #forge:plates/energetic_alloy',
            '2x #forge:ingots/electrotine_alloy'
        ])
        .itemOutputs('projectred_fabrication:plotting_table')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/lithography_table')
        .itemInputs([
            'gtceu:mv_laser_engraver',
            'pneumaticcraft:etching_tank',
            'ars_nouveau:source_gem',
            '2x #forge:plates/signalum',
            '2x #forge:ingots/electrotine_alloy'
        ])
        .itemOutputs('projectred_fabrication:lithography_table')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:projectred/packaging_table')
        .itemInputs([
            'gtceu:mv_machine_hull',
            'gtceu:mv_robot_arm',
            'create:mechanical_press',
            '2x #forge:plates/conductive_alloy',
            '2x #forge:ingots/electrotine_alloy'
        ])
        .itemOutputs('projectred_fabrication:packaging_table')
        .duration(mvDuration)
        .EUt(MV)
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
