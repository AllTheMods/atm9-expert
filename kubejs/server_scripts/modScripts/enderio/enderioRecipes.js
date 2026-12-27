// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const lvDuration = 100
    const mvDuration = 150
    const hvDuration = 200
    const evDuration = 300

    allthemods.recipes.gtceu.assembler('gregification:enderio/fluid_tank')
        .itemInputs([
            '4x #forge:plates/steel',
            '4x minecraft:iron_bars',
            '#forge:glass'
        ])
        .itemOutputs('enderio:fluid_tank')
        .duration(lvDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/basic_item_filter')
        .itemInputs([
            'minecraft:hopper',
            '4x minecraft:paper',
            '#gtceu:circuits/lv'
        ])
        .itemOutputs('enderio:basic_item_filter')
        .duration(lvDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/basic_fluid_filter')
        .itemInputs([
            'minecraft:bucket',
            '4x minecraft:paper',
            '#gtceu:circuits/lv'
        ])
        .itemOutputs('enderio:basic_fluid_filter')
        .duration(lvDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/yeta_wrench')
        .itemInputs([
            '3x #forge:plates/copper_alloy',
            '#forge:gears/steel'
        ])
        .itemOutputs('enderio:yeta_wrench')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/extraction_speed_upgrade_1')
        .itemInputs([
            '4x #forge:plates/red_alloy',
            '3x #forge:plates/steel',
            'gtceu:mv_electric_piston',
            '#gtceu:circuits/mv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('2x enderio:extraction_speed_upgrade_1')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/extraction_speed_upgrade_2')
        .itemInputs([
            '4x #forge:plates/conductive_alloy',
            '3x #forge:plates/steel',
            'gtceu:mv_electric_piston',
            '#gtceu:circuits/mv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('2x enderio:extraction_speed_upgrade_2')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/extraction_speed_upgrade_2_from_1')
        .itemInputs([
            'enderio:extraction_speed_upgrade_1',
            '2x #forge:plates/conductive_alloy'
        ])
        .itemOutputs('enderio:extraction_speed_upgrade_2')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/extraction_speed_upgrade_3')
        .itemInputs([
            '4x #forge:plates/soularium',
            '3x #forge:plates/dark_steel',
            'gtceu:hv_electric_piston',
            '#gtceu:circuits/hv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('2x enderio:extraction_speed_upgrade_3')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/extraction_speed_upgrade_3_from_2')
        .itemInputs([
            'enderio:extraction_speed_upgrade_2',
            '2x #forge:plates/soularium'
        ])
        .itemOutputs('enderio:extraction_speed_upgrade_3')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/extraction_speed_upgrade_4')
        .itemInputs([
            '4x #forge:plates/energetic_alloy',
            '3x #forge:plates/dark_steel',
            'gtceu:hv_electric_piston',
            '#gtceu:circuits/hv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('2x enderio:extraction_speed_upgrade_4')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/extraction_speed_upgrade_4_from_3')
        .itemInputs([
            'enderio:extraction_speed_upgrade_3',
            '2x #forge:plates/energetic_alloy'
        ])
        .itemOutputs('enderio:extraction_speed_upgrade_4')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/conduit_probe')
        .itemInputs([
            '2x #forge:plates/conductive_alloy',
            'minecraft:comparator',
            'enderio:energy_conduit',
            '2x #forge:glass_panes',
            '3x enderio:redstone_conduit'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('enderio:conduit_probe')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/redstone_filter_base')
        .itemInputs([
            '4x minecraft:paper',
            '#forge:plates/steel',
            '4x #forge:plates/red_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('enderio:redstone_filter_base')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/redstone_and_filter')
        .itemInputs([
            'enderio:redstone_filter_base',
            '2x minecraft:redstone_torch'
        ])
        .itemOutputs('enderio:redstone_and_filter')
        .circuit(1)
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/redstone_or_filter')
        .itemInputs([
            'enderio:redstone_filter_base',
            '2x #forge:plates/red_alloy'
        ])
        .itemOutputs('enderio:redstone_or_filter')
        .circuit(2)
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/redstone_xor_filter')
        .itemInputs([
            'enderio:redstone_filter_base',
            '2x #forge:plates/red_alloy',
            '2x minecraft:redstone_torch'
        ])
        .itemOutputs('enderio:redstone_xor_filter')
        .circuit(3)
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/redstone_not_filter')
        .itemInputs([
            'enderio:redstone_filter_base',
            '#forge:plates/red_alloy',
            'minecraft:redstone_torch'
        ])
        .itemOutputs('enderio:redstone_not_filter')
        .circuit(4)
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/redstone_counting_filter')
        .itemInputs([
            'enderio:redstone_filter_base',
            '4x #forge:plates/red_alloy'
        ])
        .itemOutputs('enderio:redstone_counting_filter')
        .circuit(5)
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/redstone_toggle_filter')
        .itemInputs([
            'enderio:redstone_filter_base',
            '#forge:plates/red_alloy',
            'minecraft:lever'
        ])
        .itemOutputs('enderio:redstone_toggle_filter')
        .circuit(6)
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/redstone_sensor_filter')
        .itemInputs([
            'enderio:redstone_filter_base',
            '#forge:plates/red_alloy',
            'minecraft:comparator'
        ])
        .itemOutputs('enderio:redstone_sensor_filter')
        .circuit(7)
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/redstone_timer_filter')
        .itemInputs([
            'enderio:redstone_filter_base',
            '#forge:plates/red_alloy',
            'minecraft:clock'
        ])
        .itemOutputs('enderio:redstone_timer_filter')
        .circuit(8)
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/pressurized_fluid_tank')
        .itemInputs([
            '4x #forge:plates/dark_steel',
            '4x enderio:dark_steel_bars',
            '#enderio:fused_quartz'
        ])
        .itemOutputs('enderio:pressurized_fluid_tank')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/enchanter')
        .itemInputs([
            '4x #forge:plates/dark_steel',
            '2x #forge:gems/diamond',
            'minecraft:book',
            '#gtceu:circuits/hv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('enderio:enchanter')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/empty_soul_vial')
        .itemInputs([
            '3x #enderio:fused_quartz',
            '#forge:plates/soularium'
        ])
        .itemOutputs('enderio:empty_soul_vial')
        .circuit(1)
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/entity_filter')
        .itemInputs([
            '4x minecraft:paper',
            'enderio:empty_soul_vial'
        ])
        .itemOutputs('enderio:entity_filter')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/experience_rod')
        .itemInputs([
            '#forge:rods/energetic_alloy',
            '2x #forge:plates/soularium'
        ])
        .itemOutputs('enderio:experience_rod')
        .circuit(9)
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/dark_steel_sword')
        .itemInputs([
            '2x #forge:plates/dark_steel',
            '#forge:rods/wooden'
        ])
        .itemOutputs('enderio:dark_steel_sword')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/coordinate_selector')
        .itemInputs([
            '4x #forge:plates/copper_alloy',
            'minecraft:compass',
            '#forge:ender_pearls',
            'gtceu:hv_sensor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('enderio:coordinate_selector')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/glider_wing')
        .itemInputs([
            '3x #forge:plates/dark_steel',
            '3x #forge:leather'
        ])
        .itemOutputs('enderio:glider_wing')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/infinity_rod')
        .itemInputs([
            '2x #forge:dusts/grains_of_infinity',
            '#forge:rods/dark_steel'
        ])
        .itemOutputs('enderio:infinity_rod')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/travel_anchor')
        .itemInputs([
            '4x #forge:plates/titanium',
            '4x enderio:conduit_binder',
            '#forge:gems/pulsating_crystal',
            'gtceu:ev_emitter',
            '#gtceu:circuits/ev',
            'pneumaticcraft:coordinate_tracker_upgrade',
            '4x #forge:fine_wires/enderium'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('enderio:travel_anchor')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/vacuum_chest')
        .itemInputs([
            '7x #forge:plates/titanium',
            '#forge:chests',
            '#forge:gems/pulsating_crystal',
            'gtceu:ev_electric_pump',
            'bloodmagic:reagentmagnetism',
            '2x #forge:rings/enderium'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('enderio:vacuum_chest')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/xp_vacuum')
        .itemInputs([
            '7x #forge:plates/titanium',
            'enderio:experience_rod',
            '#forge:gems/pulsating_crystal',
            'gtceu:ev_electric_pump'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('enderio:xp_vacuum')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/electromagnet')
        .itemInputs([
            '4x #forge:plates/conductive_alloy',
            '2x #forge:plates/copper_alloy',
            '#forge:gems/vibrant_crystal',
            'gtceu:ev_electric_motor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('enderio:electromagnet')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/basic_capacitor')
        .itemInputs([
            '4x #forge:plates/conductive_alloy',
            '2x #gtceu:circuits/mv',
            '#forge:dusts/grains_of_infinity',
            '2x gtceu:ram_chip',
            'powah:capacitor_basic',
            '2x #forge:foils/copper_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('enderio:basic_capacitor')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/double_layer_capacitor')
        .itemInputs([
            '4x #forge:plates/energetic_alloy',
            '2x enderio:basic_capacitor',
            '#forge:dusts/grains_of_infinity',
            '2x gtceu:ram_chip',
            'powah:capacitor_hardened',
            '2x #forge:foils/signalum'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('enderio:double_layer_capacitor')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/octadic_capacitor')
        .itemInputs([
            '4x #forge:plates/vibrant_alloy',
            '2x enderio:double_layer_capacitor',
            '#forge:dusts/grains_of_infinity',
            '2x gtceu:ram_chip',
            'thermal:upgrade_augment_1',
            '4x #forge:foils/enderium'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('enderio:octadic_capacitor')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/void_chassis')
        .itemInputs([
            '4x #forge:plates/steel',
            '2x gtceu:mv_electric_piston',
            '#forge:frames/hellforged',
            '2x #forge:gears/steel',
            'immersiveengineering:light_engineering',
            '4x #forge:screws/conductive_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('enderio:void_chassis')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/ensouled_chassis')
        .itemInputs([
            '4x #forge:plates/dark_steel',
            '2x gtceu:hv_electric_piston',
            '#forge:frames/soularium',
            '2x #forge:gears/terrasteel',
            'immersiveengineering:heavy_engineering',
            '4x #forge:screws/dark_steel'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('enderio:ensouled_chassis')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/crafter')
        .itemInputs([
            'enderio:void_chassis',
            '2x #forge:plates/steel',
            '3x #forge:silicon',
            'minecraft:crafting_table',
            'gtceu:mv_robot_arm',
            '2x #gtceu:circuits/mv',
            'immersiveengineering:rs_engineering',
            '2x #forge:gears/compressed_iron'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('enderio:crafter')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/drain')
        .itemInputs([
            'enderio:void_chassis',
            '4x #forge:plates/copper_alloy',
            '#enderio:clear_glass',
            'gtceu:mv_electric_pump',
            '2x #gtceu:circuits/mv',
            'bloodmagic:reagentwater',
            '#forge:rotors/compressed_iron'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('enderio:drain')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/impulse_hopper')
        .itemInputs([
            'enderio:void_chassis',
            '4x #forge:plates/copper_alloy',
            '#forge:plates/red_alloy',
            'minecraft:hopper',
            'gtceu:mv_conveyor_module',
            '2x #gtceu:circuits/mv',
            'pneumaticcraft:dispenser_upgrade',
            '2x #forge:rings/conductive_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('enderio:impulse_hopper')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/painting_machine')
        .itemInputs([
            'enderio:void_chassis',
            '2x #forge:plates/copper_alloy',
            '#forge:plates/red_alloy',
            '#forge:dyes/red',
            '#forge:dyes/green',
            '#forge:dyes/blue',
            'gtceu:mv_robot_arm',
            '2x #gtceu:circuits/mv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('enderio:painting_machine')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/slice_and_splice')
        .itemInputs([
            'enderio:ensouled_chassis',
            '4x #forge:plates/soularium',
            '2x #forge:gears/energetic_alloy',
            '#forge:heads',
            'gtceu:hv_electric_piston',
            '2x #gtceu:circuits/hv',
            'immersiveengineering:component_electronic_adv',
            '2x #forge:gears/lumium'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('enderio:slice_and_splice')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/soul_binder')
        .itemInputs([
            'enderio:ensouled_chassis',
            '4x #forge:plates/soularium',
            '2x #forge:gears/energetic_alloy',
            'enderio:empty_soul_vial',
            'enderio:z_logic_controller',
            '2x #gtceu:circuits/hv',
            'bloodmagic:reagentbinding',
            '2x #forge:rings/hellforged'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('enderio:soul_binder')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/soul_engine')
        .itemInputs([
            'enderio:ensouled_chassis',
            '4x #forge:plates/soularium',
            '#enderio:fused_quartz',
            'enderio:zombie_electrode',
            'gtceu:hv_electric_pump',
            '2x #gtceu:circuits/hv',
            'bloodmagic:soulgemlesser',
            '#forge:rotors/energetic_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('enderio:soul_engine')
        .circuit(2)
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/xp_obelisk')
        .itemInputs([
            'enderio:ensouled_chassis',
            '3x #forge:plates/soularium',
            'enderio:experience_rod',
            '2x #gtceu:circuits/hv',
            'thermal:xp_crystal',
            '2x #forge:rings/lumium'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('enderio:xp_obelisk')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/aversion_obelisk')
        .itemInputs([
            'enderio:ensouled_chassis',
            '3x #forge:plates/soularium',
            '2x #forge:plates/energetic_alloy',
            'enderio:enderman_head',
            '2x #gtceu:circuits/hv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('enderio:aversion_obelisk')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/advanced_item_filter')
        .itemInputs([
            '4x minecraft:paper',
            '4x #forge:dusts/redstone',
            'enderio:z_logic_controller',
            '#gtceu:circuits/hv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('enderio:advanced_item_filter')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/staff_of_travelling')
        .itemInputs([
            '#forge:gems/ender_crystal',
            '2x #forge:rods/long/dark_steel',
            'gtceu:ev_emitter',
            '#gtceu:circuits/ev'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('enderio:staff_of_travelling')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/staff_of_levity')
        .itemInputs([
            '#forge:gems/prescient_crystal',
            '2x enderio:infinity_rod',
            'gtceu:ev_field_generator',
            '#gtceu:circuits/ev'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('enderio:staff_of_levity')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:enderio/weather_crystal')
        .itemInputs([
            '#forge:gems/ender_crystal',
            '2x #forge:gems/pulsating_crystal',
            '2x #forge:gems/vibrant_crystal'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('enderio:weather_crystal')
        .duration(evDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.autoclave('gregification:autoclave/pulsating_crystal')
        .itemInputs("gtceu:exquisite_diamond_gem")
        .inputFluids("#forge:enderium 1296")
        .itemOutputs('enderio:pulsating_crystal')
        .duration(600)
        .EUt(EV);
        
    allthemods.recipes.gtceu.autoclave('gregification:autoclave/vibrant_crystal')
        .itemInputs("gtceu:exquisite_emerald_gem")
        .inputFluids("#forge:lumium 1296")
        .itemOutputs('enderio:vibrant_crystal')
        .duration(600)
        .EUt(EV);
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
