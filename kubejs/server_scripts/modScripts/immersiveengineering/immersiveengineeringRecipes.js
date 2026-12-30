// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const lvDuration = 100;
    const mvDuration = 150;
    const hvDuration = 200;

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/component_iron')
        .itemInputs([
            '2x #forge:plates/iron',
            '#forge:small_gears/iron',
            'gtceu:lv_electric_motor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('2x immersiveengineering:component_iron')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/component_steel')
        .itemInputs([
            '2x #forge:plates/steel',
            '#forge:small_gears/stainless_steel',
            'gtceu:hv_electric_motor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('2x immersiveengineering:component_steel')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/electron_tube')
        .itemInputs([
            'gtceu:glass_tube',
            '2x #forge:fine_wires/copper',
            '#forge:plates/nickel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('3x immersiveengineering:electron_tube')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/light_bulb')
        .itemInputs([
            'gtceu:glass_tube',
            '2x #forge:fine_wires/tin'
        ])
        .circuit(1)
        .itemOutputs('3x immersiveengineering:light_bulb')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/component_electronic')
        .itemInputs([
            '#gtceu:circuits/lv',
            '4x #forge:fine_wires/copper',
            '#forge:treated_wood_slab'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:component_electronic')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/circuit_board')
        .itemInputs([
            '#gtceu:phenolic_circuit_board',
            '4x #forge:foils/copper'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:circuit_board')
        .duration(mvDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/component_electronic_adv')
        .itemInputs([
            '#gtceu:circuits/hv',
            '2x immersiveengineering:electron_tube',
            '4x #forge:fine_wires/electrum',
            '#forge:plates/polyethylene'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:component_electronic_adv')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/rs_engineering')
        .itemInputs([
            'gtceu:lv_machine_casing',
            '2x #forge:sheetmetals/iron',
            '2x #forge:plates/red_alloy',
            'gtceu:lv_sensor',
            '#gtceu:circuits/lv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('4x immersiveengineering:rs_engineering')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/light_engineering')
        .itemInputs([
            'gtceu:lv_machine_casing',
            '2x #forge:sheetmetals/iron',
            '2x immersiveengineering:component_iron',
            'gtceu:lv_electric_motor',
            '#gtceu:circuits/lv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('4x immersiveengineering:light_engineering')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/heavy_engineering')
        .itemInputs([
            'gtceu:hv_machine_casing',
            '2x #forge:sheetmetals/steel',
            '2x immersiveengineering:component_steel',
            'gtceu:hv_electric_piston',
            '#gtceu:circuits/hv',
            '2x #forge:gears/dark_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('4x immersiveengineering:heavy_engineering')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/radiator')
        .itemInputs([
            '2x #forge:sheetmetals/steel',
            '4x #forge:plates/constantan',
            'gtceu:hv_electric_pump',
            'pneumaticcraft:heat_sink',
            '2x #forge:plates/copper_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('4x immersiveengineering:radiator')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/generator')
        .itemInputs([
            'gtceu:hv_machine_casing',
            '2x immersiveengineering:coil_mv',
            '2x #forge:sheetmetals/steel',
            'immersiveengineering:component_steel',
            'gtceu:hv_electric_motor',
            'pneumaticcraft:turbine_rotor',
            '2x #forge:rings/signalum'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('4x immersiveengineering:generator')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/sheetmetal_iron')
        .itemInputs([
            '4x #forge:plates/iron',
            '4x #forge:screws/iron'
        ])
        .circuit(10)
        .itemOutputs('4x immersiveengineering:sheetmetal_iron')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/sheetmetal_steel')
        .itemInputs([
            '4x #forge:plates/steel',
            '4x #forge:screws/steel'
        ])
        .itemOutputs('4x immersiveengineering:sheetmetal_steel')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/sheetmetal_copper')
        .itemInputs([
            '4x #forge:plates/copper',
            '4x #forge:screws/copper'
        ])
        .itemOutputs('4x immersiveengineering:sheetmetal_copper')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/sheetmetal_silver')
        .itemInputs([
            '4x #forge:plates/silver',
            '4x #forge:screws/silver'
        ])
        .itemOutputs('4x immersiveengineering:sheetmetal_silver')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/sheetmetal_aluminum')
        .itemInputs([
            '4x #forge:plates/aluminum',
            '4x #forge:screws/aluminium'
        ])
        .itemOutputs('4x immersiveengineering:sheetmetal_aluminum')
        .duration(mvDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.wiremill('gregification:immersiveengineering/wire_copper')
        .itemInputs([
            '#forge:plates/copper'
        ])
        .circuit(1)
        .itemOutputs('2x immersiveengineering:wire_copper')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.wiremill('gregification:immersiveengineering/wire_lead')
        .itemInputs([
            '#forge:plates/lead'
        ])
        .circuit(1)
        .itemOutputs('2x immersiveengineering:wire_lead')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.wiremill('gregification:immersiveengineering/wire_electrum')
        .itemInputs([
            '#forge:plates/electrum'
        ])
        .circuit(1)
        .itemOutputs('2x immersiveengineering:wire_electrum')
        .duration(mvDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.wiremill('gregification:immersiveengineering/wire_aluminum')
        .itemInputs([
            '#forge:plates/aluminum'
        ])
        .circuit(1)
        .itemOutputs('2x immersiveengineering:wire_aluminum')
        .duration(mvDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.wiremill('gregification:immersiveengineering/wire_steel')
        .itemInputs([
            '#forge:plates/steel'
        ])
        .circuit(1)
        .itemOutputs('2x immersiveengineering:wire_steel')
        .duration(mvDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/wirecoil_copper')
        .itemInputs([
            '4x #forge:wires/copper',
            '#forge:rods/wooden'
        ])
        .itemOutputs('4x immersiveengineering:wirecoil_copper')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/wirecoil_electrum')
        .itemInputs([
            '4x #forge:wires/electrum',
            '#forge:rods/wooden'
        ])
        .itemOutputs('4x immersiveengineering:wirecoil_electrum')
        .duration(mvDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/wirecoil_steel')
        .itemInputs([
            '4x #forge:wires/steel',
            '2x #forge:wires/aluminum',
            '#forge:rods/wooden'
        ])
        .itemOutputs('4x immersiveengineering:wirecoil_steel')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/wirecoil_redstone')
        .itemInputs([
            '4x #forge:fine_wires/red_alloy',
            '#forge:rods/wooden'
        ])
        .itemOutputs('4x immersiveengineering:wirecoil_redstone')
        .circuit(1)
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/wirecoil_structure_steel')
        .itemInputs([
            '4x #forge:wires/steel',
            '#forge:rods/steel'
        ])
        .itemOutputs('4x immersiveengineering:wirecoil_structure_steel')
        .duration(mvDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/wirecoil_copper_ins')
        .itemInputs([
            '4x immersiveengineering:wirecoil_copper'
        ])
        .inputFluids('#forge:rubber 288')
        .itemOutputs('4x immersiveengineering:wirecoil_copper_ins')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/wirecoil_electrum_ins')
        .itemInputs([
            '4x immersiveengineering:wirecoil_electrum'
        ])
        .inputFluids('#forge:rubber 288')
        .itemOutputs('4x immersiveengineering:wirecoil_electrum_ins')
        .duration(mvDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/coil_lv')
        .itemInputs([
            '4x immersiveengineering:wirecoil_copper',
            '#forge:rods/magnetic_iron',
            '2x #forge:plates/iron'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:coil_lv')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/coil_mv')
        .itemInputs([
            '4x immersiveengineering:wirecoil_electrum',
            '#forge:rods/magnetic_steel',
            '2x #forge:plates/steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:coil_mv')
        .duration(mvDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/coil_hv')
        .itemInputs([
            '4x immersiveengineering:wirecoil_steel',
            '#forge:rods/magnetic_neodymium',
            '2x #forge:plates/stainless_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:coil_hv')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/connector_lv')
        .itemInputs([
            '2x #immersiveengineering:connector_insulator',
            '2x #forge:plates/copper',
            '2x #gtceu:cables/single/tin'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(1)
        .itemOutputs('4x immersiveengineering:connector_lv')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/connector_lv_relay')
        .itemInputs([
            '2x #immersiveengineering:connector_insulator',
            '#forge:plates/copper',
            '2x #gtceu:cables/single/tin'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(2)
        .itemOutputs('8x immersiveengineering:connector_lv_relay')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/connector_mv')
        .itemInputs([
            '2x #immersiveengineering:connector_insulator',
            '2x #forge:plates/electrum',
            '2x #gtceu:cables/single/copper'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(1)
        .itemOutputs('4x immersiveengineering:connector_mv')
        .duration(mvDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/connector_mv_relay')
        .itemInputs([
            '2x #immersiveengineering:connector_insulator',
            '#forge:plates/electrum',
            '2x #gtceu:cables/single/copper'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(2)
        .itemOutputs('8x immersiveengineering:connector_mv_relay')
        .duration(mvDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/connector_hv')
        .itemInputs([
            '4x #immersiveengineering:connector_insulator',
            '2x #forge:plates/aluminum',
            '2x #gtceu:cables/single/gold'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(1)
        .itemOutputs('4x immersiveengineering:connector_hv')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/connector_hv_relay')
        .itemInputs([
            '4x immersiveengineering:insulating_glass',
            '#forge:plates/aluminum',
            '2x #gtceu:cables/single/gold'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(2)
        .itemOutputs('8x immersiveengineering:connector_hv_relay')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/connector_redstone')
        .itemInputs([
            '#immersiveengineering:connector_insulator',
            '2x #forge:plates/red_alloy',
            '2x #forge:fine_wires/copper'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('4x immersiveengineering:connector_redstone')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/connector_bundled')
        .itemInputs([
            '4x immersiveengineering:connector_redstone',
            '#forge:wires/aluminum',
            '#gtceu:circuits/mv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:connector_bundled')
        .duration(mvDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/connector_probe')
        .itemInputs([
            'immersiveengineering:connector_redstone',
            'immersiveengineering:component_electronic',
            '#forge:glass_panes',
            'gtceu:lv_sensor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:connector_probe')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/connector_structural')
        .itemInputs([
            '4x #forge:plates/steel',
            '2x #forge:rods/steel'
        ])
        .circuit(2)
        .itemOutputs('8x immersiveengineering:connector_structural')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/transformer')
        .itemInputs([
            'gtceu:mv_machine_casing',
            'immersiveengineering:connector_lv',
            'immersiveengineering:connector_mv',
            'immersiveengineering:coil_mv',
            'immersiveengineering:component_electronic',
            '2x #forge:plates/steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:transformer')
        .duration(mvDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/transformer_hv')
        .itemInputs([
            'gtceu:hv_machine_casing',
            'immersiveengineering:connector_mv',
            'immersiveengineering:connector_hv',
            'immersiveengineering:coil_hv',
            'immersiveengineering:component_electronic_adv',
            '2x #forge:plates/stainless_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:transformer_hv')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/breaker_switch')
        .itemInputs([
            '#immersiveengineering:connector_insulator',
            '2x #forge:plates/copper',
            'minecraft:lever'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:breaker_switch')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/redstone_breaker')
        .itemInputs([
            '2x immersiveengineering:connector_hv',
            '2x immersiveengineering:component_electronic',
            '2x #forge:plates/steel',
            'minecraft:repeater'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:redstone_breaker')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/current_transformer')
        .itemInputs([
            '#immersiveengineering:connector_insulator',
            'immersiveengineering:voltmeter',
            'immersiveengineering:component_electronic',
            '2x #forge:plates/iron'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:current_transformer')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/capacitor_lv')
        .itemInputs([
            'gtceu:lv_machine_casing',
            '2x #forge:plates/lead',
            '#gtceu:batteries/lv',
            '#gtceu:circuits/lv',
            'powah:capacitor_basic',
            '2x #forge:foils/copper_alloy'
        ])
        .inputFluids('#forge:redstone_acid 1000')
        .itemOutputs('immersiveengineering:capacitor_lv')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/capacitor_mv')
        .itemInputs([
            'gtceu:mv_machine_casing',
            'immersiveengineering:capacitor_lv',
            '2x #forge:plates/nickel',
            '#gtceu:batteries/mv',
            '#gtceu:circuits/mv',
            '4x #forge:foils/energetic_alloy'
        ])
        .inputFluids('#forge:redstone_acid 2000')
        .itemOutputs('immersiveengineering:capacitor_mv')
        .duration(mvDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/capacitor_hv')
        .itemInputs([
            'gtceu:hv_machine_casing',
            'immersiveengineering:capacitor_mv',
            '2x #forge:plates/aluminum',
            '#forge:ingots/hop_graphite',
            '#gtceu:batteries/hv',
            '#gtceu:circuits/hv',
            'powah:capacitor_hardened',
            '4x #forge:foils/lumium'
        ])
        .inputFluids('#forge:redstone_acid 4000')
        .itemOutputs('immersiveengineering:capacitor_hv')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/conveyor_basic')
        .itemInputs([
            'gtceu:lv_conveyor_module',
            '2x #forge:plates/rubber',
            '2x #forge:plates/iron'
        ])
        .itemOutputs('8x immersiveengineering:conveyor_basic')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/conveyor_splitter')
        .itemInputs([
            '3x immersiveengineering:conveyor_basic',
            '2x #forge:plates/iron'
        ])
        .circuit(1)
        .itemOutputs('3x immersiveengineering:conveyor_splitter')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/conveyor_vertical')
        .itemInputs([
            '3x immersiveengineering:conveyor_basic',
            '3x #forge:plates/iron'
        ])
        .circuit(8)
        .itemOutputs('3x immersiveengineering:conveyor_vertical')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/conveyor_extract')
        .itemInputs([
            'immersiveengineering:conveyor_basic',
            'immersiveengineering:strip_curtain',
            'immersiveengineering:component_iron',
            'gtceu:lv_robot_arm'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:conveyor_extract')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/fluid_pipe')
        .itemInputs([
            '4x #forge:plates/iron',
            '2x #forge:rings/rubber'
        ])
        .circuit(1)
        .itemOutputs('8x immersiveengineering:fluid_pipe')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/fluid_pump')
        .itemInputs([
            '2x immersiveengineering:fluid_pipe',
            'immersiveengineering:component_iron',
            '2x #forge:plates/steel',
            'gtceu:lv_electric_pump',
            'pneumaticcraft:pressure_tube',
            '#forge:rotors/compressed_iron'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:fluid_pump')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/fluid_placer')
        .itemInputs([
            '2x #forge:plates/iron',
            '4x minecraft:iron_bars',
            'gtceu:lv_electric_pump'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:fluid_placer')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/fluid_sorter')
        .itemInputs([
            'immersiveengineering:fluid_pipe',
            'immersiveengineering:component_iron',
            '#gtceu:circuits/lv',
            '2x #forge:treated_wood',
            'gtceu:lv_electric_pump'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:fluid_sorter')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/sorter')
        .itemInputs([
            'immersiveengineering:conveyor_basic',
            'immersiveengineering:component_iron',
            '#gtceu:circuits/lv',
            '2x #forge:treated_wood'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:sorter')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/item_batcher')
        .itemInputs([
            'immersiveengineering:component_electronic',
            'immersiveengineering:component_iron',
            '#gtceu:circuits/lv',
            '2x #forge:treated_wood',
            'gtceu:lv_robot_arm'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:item_batcher')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/metal_barrel')
        .itemInputs([
            '5x #forge:sheetmetals/iron',
            '2x #forge:plates/steel'
        ])
        .circuit(1)
        .itemOutputs('immersiveengineering:metal_barrel')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/furnace_heater')
        .itemInputs([
            '2x #forge:sheetmetals/iron',
            '4x #gtceu:wires/double/cupronickel',
            '2x #forge:plates/copper',
            '#gtceu:circuits/lv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:furnace_heater')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/blastfurnace_preheater')
        .itemInputs([
            'immersiveengineering:furnace_heater',
            '2x immersiveengineering:fluid_pipe',
            '4x #forge:sheetmetals/iron',
            'gtceu:lv_electric_motor',
            'pneumaticcraft:heat_pipe',
            '2x #forge:plates/copper_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:blastfurnace_preheater')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/cloche')
        .itemInputs([
            'forestry:sturdy_machine',
            'immersiveengineering:light_bulb',
            'immersiveengineering:component_iron',
            'gtceu:lv_electric_pump',
            '#gtceu:circuits/lv',
            '4x #forge:glass',
            '2x #forge:rings/manasteel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:cloche')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/charging_station')
        .itemInputs([
            'gtceu:lv_machine_casing',
            'immersiveengineering:coil_lv',
            '3x immersiveengineering:electron_tube',
            '#gtceu:circuits/lv',
            '#forge:glass',
            'ae2:charged_certus_quartz_crystal',
            '4x #forge:fine_wires/copper_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:charging_station')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/dynamo')
        .itemInputs([
            'gtceu:lv_machine_casing',
            'immersiveengineering:coil_lv',
            'immersiveengineering:component_iron',
            'gtceu:lv_electric_motor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:dynamo')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/thermoelectric_generator')
        .itemInputs([
            'gtceu:mv_machine_casing',
            '2x immersiveengineering:coil_lv',
            '4x #forge:plates/constantan',
            '2x #forge:plates/aluminum',
            '#gtceu:circuits/mv',
            'pneumaticcraft:heat_sink',
            '2x #forge:plates/signalum'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:thermoelectric_generator')
        .duration(mvDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/floodlight')
        .itemInputs([
            'immersiveengineering:light_bulb',
            'immersiveengineering:component_iron',
            '2x #forge:plates/silver',
            '2x #forge:glass_panes',
            '#gtceu:circuits/lv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(2)
        .itemOutputs('immersiveengineering:floodlight')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/electromagnet')
        .itemInputs([
            '2x immersiveengineering:wirecoil_copper',
            'immersiveengineering:component_electronic',
            '2x #forge:rods/steel',
            '#forge:rods/magnetic_iron',
            '#gtceu:circuits/lv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:electromagnet')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/turntable')
        .itemInputs([
            'immersiveengineering:coil_lv',
            'gtceu:lv_electric_motor',
            '2x #forge:plates/iron',
            '2x #forge:treated_wood',
            '#gtceu:circuits/lv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:turntable')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/sample_drill')
        .itemInputs([
            '2x immersiveengineering:light_engineering',
            '2x immersiveengineering:steel_scaffolding_standard',
            '2x immersiveengineering:steel_fence',
            'gtceu:lv_electric_motor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:sample_drill')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/tesla_coil')
        .itemInputs([
            'immersiveengineering:capacitor_hv',
            '2x immersiveengineering:coil_mv',
            'immersiveengineering:component_electronic_adv',
            '4x #forge:plates/aluminum',
            'gtceu:hv_emitter',
            '4x #forge:plates/energized_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:tesla_coil')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/logic_unit')
        .itemInputs([
            'immersiveengineering:circuit_board',
            '4x immersiveengineering:electron_tube',
            '#gtceu:circuits/mv',
            '2x #forge:treated_wood',
            'railcraft:signal_circuit',
            '4x #forge:fine_wires/signalum'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:logic_unit')
        .duration(mvDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/circuit_table')
        .itemInputs([
            'immersiveengineering:light_engineering',
            'immersiveengineering:craftingtable',
            'immersiveengineering:screwdriver',
            '3x #forge:treated_wood_slab'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:circuit_table')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/workbench')
        .itemInputs([
            'immersiveengineering:craftingtable',
            '3x #forge:treated_wood_slab',
            '2x #forge:plates/iron'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:workbench')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/turret_gun')
        .itemInputs([
            'immersiveengineering:rs_engineering',
            'immersiveengineering:turntable',
            'immersiveengineering:revolver',
            'immersiveengineering:component_electronic_adv',
            'immersiveengineering:toolupgrade_railgun_scope',
            'immersiveengineering:toolupgrade_revolver_magazine',
            'gtceu:hv_sensor',
            'pneumaticcraft:entity_tracker_upgrade',
            '2x #forge:plates/dark_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:turret_gun')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/turret_chem')
        .itemInputs([
            'immersiveengineering:rs_engineering',
            'immersiveengineering:turntable',
            'immersiveengineering:chemthrower',
            'immersiveengineering:component_electronic_adv',
            'immersiveengineering:toolupgrade_railgun_scope',
            'immersiveengineering:metal_barrel',
            'gtceu:hv_sensor',
            'pneumaticcraft:entity_tracker_upgrade',
            '2x #forge:plates/dark_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:turret_chem')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/drill')
        .itemInputs([
            'immersiveengineering:heavy_engineering',
            'immersiveengineering:wooden_grip',
            '2x immersiveengineering:component_iron',
            'gtceu:hv_electric_motor',
            'pneumaticcraft:pneumatic_cylinder',
            '#forge:gears/dark_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:drill')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/buzzsaw')
        .itemInputs([
            'immersiveengineering:heavy_engineering',
            'immersiveengineering:wooden_grip',
            '2x #forge:rods/long/steel',
            'gtceu:hv_electric_motor',
            '#forge:gears/dark_steel',
            '4x #forge:screws/dark_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:buzzsaw')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/chemthrower')
        .itemInputs([
            'immersiveengineering:heavy_engineering',
            'immersiveengineering:wooden_grip',
            '2x immersiveengineering:fluid_pipe',
            'gtceu:hv_electric_pump',
            'pneumaticcraft:air_canister',
            '2x #forge:rings/compressed_iron'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:chemthrower')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/railgun')
        .itemInputs([
            'immersiveengineering:capacitor_hv',
            '2x immersiveengineering:coil_mv',
            'immersiveengineering:wooden_grip',
            'immersiveengineering:component_electronic_adv',
            '2x #forge:plates/stainless_steel',
            'gtceu:hv_emitter',
            'enderio:double_layer_capacitor',
            '2x #forge:rods/long/lumium'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:railgun')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/drillhead_iron')
        .itemInputs([
            '4x #forge:plates/iron',
            '#forge:gears/iron'
        ])
        .itemOutputs('immersiveengineering:drillhead_iron')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/drillhead_steel')
        .itemInputs([
            '4x #forge:plates/steel',
            '#forge:gears/steel'
        ])
        .circuit(10)
        .itemOutputs('immersiveengineering:drillhead_steel')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/sawblade')
        .itemInputs([
            '4x #forge:plates/steel',
            '4x #forge:rods/steel'
        ])
        .circuit(3)
        .itemOutputs('immersiveengineering:sawblade')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/rockcutter')
        .itemInputs([
            '4x #forge:plates/steel',
            '4x #forge:gems/diamond'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:rockcutter')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/skyhook')
        .itemInputs([
            'immersiveengineering:component_iron',
            '2x immersiveengineering:wooden_grip',
            '2x #forge:plates/steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:skyhook')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/powerpack')
        .itemInputs([
            'immersiveengineering:connector_lv',
            'immersiveengineering:capacitor_lv',
            '2x immersiveengineering:wirecoil_copper_ins',
            '2x #forge:leather',
            '#gtceu:circuits/lv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:powerpack')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/shield')
        .itemInputs([
            'minecraft:shield',
            '4x #forge:plates/steel',
            '2x #forge:treated_wood'
        ])
        .itemOutputs('immersiveengineering:shield')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/jerrycan')
        .itemInputs([
            '4x #forge:plates/iron',
            'minecraft:bucket'
        ])
        .circuit(1)
        .itemOutputs('immersiveengineering:jerrycan')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/toolbox')
        .itemInputs([
            '4x #forge:plates/aluminum',
            'immersiveengineering:crate',
            '#forge:dyes/red'
        ])
        .itemOutputs('immersiveengineering:toolbox')
        .duration(mvDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/armor_steel_helmet')
        .itemInputs([
            '5x #forge:plates/steel',
            '2x #forge:leather'
        ])
        .circuit(11)
        .itemOutputs('immersiveengineering:armor_steel_helmet')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/armor_steel_chestplate')
        .itemInputs([
            '8x #forge:plates/steel',
            '2x #forge:leather'
        ])
        .circuit(12)
        .itemOutputs('immersiveengineering:armor_steel_chestplate')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/armor_steel_leggings')
        .itemInputs([
            '7x #forge:plates/steel',
            '2x #forge:leather'
        ])
        .circuit(13)
        .itemOutputs('immersiveengineering:armor_steel_leggings')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/armor_steel_boots')
        .itemInputs([
            '4x #forge:plates/steel',
            '2x #forge:leather'
        ])
        .circuit(14)
        .itemOutputs('immersiveengineering:armor_steel_boots')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/armor_faraday_helmet')
        .itemInputs([
            '5x #forge:plates/aluminum',
            '2x #forge:fine_wires/copper'
        ])
        .circuit(11)
        .itemOutputs('immersiveengineering:armor_faraday_helmet')
        .duration(mvDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/armor_faraday_chestplate')
        .itemInputs([
            '8x #forge:plates/aluminum',
            '2x #forge:fine_wires/copper'
        ])
        .circuit(12)
        .itemOutputs('immersiveengineering:armor_faraday_chestplate')
        .duration(mvDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/armor_faraday_leggings')
        .itemInputs([
            '7x #forge:plates/aluminum',
            '2x #forge:fine_wires/copper'
        ])
        .circuit(13)
        .itemOutputs('immersiveengineering:armor_faraday_leggings')
        .duration(mvDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/armor_faraday_boots')
        .itemInputs([
            '4x #forge:plates/aluminum',
            '2x #forge:fine_wires/copper'
        ])
        .circuit(14)
        .itemOutputs('immersiveengineering:armor_faraday_boots')
        .duration(mvDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/sword_steel')
        .itemInputs([
            '2x #forge:plates/steel',
            '2x #forge:rods/treated_wood'
        ])
        .circuit(1)
        .itemOutputs('immersiveengineering:sword_steel')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/pickaxe_steel')
        .itemInputs([
            '3x #forge:plates/steel',
            '2x #forge:rods/treated_wood'
        ])
        .circuit(2)
        .itemOutputs('immersiveengineering:pickaxe_steel')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/axe_steel')
        .itemInputs([
            '3x #forge:plates/steel',
            '2x #forge:rods/treated_wood'
        ])
        .circuit(3)
        .itemOutputs('immersiveengineering:axe_steel')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/shovel_steel')
        .itemInputs([
            '#forge:plates/steel',
            '2x #forge:rods/treated_wood'
        ])
        .circuit(4)
        .itemOutputs('immersiveengineering:shovel_steel')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/hoe_steel')
        .itemInputs([
            '2x #forge:plates/steel',
            '2x #forge:rods/treated_wood'
        ])
        .circuit(5)
        .itemOutputs('immersiveengineering:hoe_steel')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/toolupgrade_drill_waterproof')
        .itemInputs([
            '2x #forge:plates/iron',
            'immersiveengineering:fluid_pipe',
            '#forge:dyes/blue',
            '2x #forge:rings/rubber'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(8)
        .itemOutputs('immersiveengineering:toolupgrade_drill_waterproof')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/toolupgrade_drill_lube')
        .itemInputs([
            '2x #forge:plates/iron',
            'immersiveengineering:fluid_pipe',
            'gtceu:lv_electric_pump'
        ])
        .inputFluids('#forge:lubricant 1000')
        .itemOutputs('immersiveengineering:toolupgrade_drill_lube')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/toolupgrade_drill_damage')
        .itemInputs([
            'immersiveengineering:component_iron',
            '3x #forge:plates/steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(6)
        .itemOutputs('immersiveengineering:toolupgrade_drill_damage')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/toolupgrade_drill_fortune')
        .itemInputs([
            'immersiveengineering:component_steel',
            '2x #forge:plates/steel',
            'immersiveengineering:fluid_pipe',
            'gtceu:hv_emitter'
        ])
        .inputFluids('#forge:redstone_acid 1000')
        .itemOutputs('immersiveengineering:toolupgrade_drill_fortune')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/toolupgrade_drill_capacity')
        .itemInputs([
            '2x #forge:plates/steel',
            'immersiveengineering:fluid_pipe',
            '2x #forge:dyes/red'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:toolupgrade_drill_capacity')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/toolupgrade_buzzsaw_spareblades')
        .itemInputs([
            '2x #forge:rods/iron',
            '2x #forge:treated_wood',
            '#forge:fiber_hemp'
        ])
        .itemOutputs('immersiveengineering:toolupgrade_buzzsaw_spareblades')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/toolupgrade_chemthrower_focus')
        .itemInputs([
            'immersiveengineering:component_iron',
            '2x #forge:plates/steel',
            'immersiveengineering:fluid_pipe'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(7)
        .itemOutputs('immersiveengineering:toolupgrade_chemthrower_focus')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/toolupgrade_chemthrower_multitank')
        .itemInputs([
            '2x immersiveengineering:toolupgrade_drill_capacity',
            'immersiveengineering:component_iron',
            'immersiveengineering:fluid_pipe'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:toolupgrade_chemthrower_multitank')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/toolupgrade_shield_flash')
        .itemInputs([
            'immersiveengineering:light_bulb',
            '3x #forge:plates/silver'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(1)
        .itemOutputs('immersiveengineering:toolupgrade_shield_flash')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/toolupgrade_shield_shock')
        .itemInputs([
            '4x immersiveengineering:connector_lv',
            '2x #forge:rods/iron',
            '#gtceu:circuits/lv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:toolupgrade_shield_shock')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/toolupgrade_shield_magnet')
        .itemInputs([
            'immersiveengineering:coil_lv',
            '#forge:rods/magnetic_iron',
            '2x #forge:leather'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:toolupgrade_shield_magnet')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/toolupgrade_railgun_capacitors')
        .itemInputs([
            '2x immersiveengineering:capacitor_mv',
            '2x #forge:plates/constantan'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:toolupgrade_railgun_capacitors')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/toolupgrade_railgun_scope')
        .itemInputs([
            'minecraft:spyglass',
            '2x #forge:glass_panes',
            '2x #forge:rods/steel'
        ])
        .itemOutputs('immersiveengineering:toolupgrade_railgun_scope')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/toolupgrade_revolver_bayonet')
        .itemInputs([
            'immersiveengineering:sword_steel',
            '2x #forge:plates/steel',
            '2x #forge:wires/copper'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:toolupgrade_revolver_bayonet')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/toolupgrade_revolver_magazine')
        .itemInputs([
            'immersiveengineering:component_iron',
            '3x #forge:plates/steel',
            '2x #forge:wires/copper'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:toolupgrade_revolver_magazine')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/toolupgrade_revolver_electro')
        .itemInputs([
            '3x immersiveengineering:electron_tube',
            '2x #forge:rods/steel',
            '2x #forge:wires/copper'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:toolupgrade_revolver_electro')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/toolupgrade_powerpack_antenna')
        .itemInputs([
            'immersiveengineering:connector_lv',
            '2x #forge:rods/aluminum',
            '3x #forge:wires/aluminum'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:toolupgrade_powerpack_antenna')
        .duration(mvDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/toolupgrade_powerpack_induction')
        .itemInputs([
            '3x immersiveengineering:electron_tube',
            'immersiveengineering:component_electronic',
            '2x immersiveengineering:wirecoil_electrum_ins'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:toolupgrade_powerpack_induction')
        .duration(mvDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/toolupgrade_powerpack_magnet')
        .itemInputs([
            'immersiveengineering:component_electronic_adv',
            '3x immersiveengineering:wirecoil_copper',
            '#forge:rods/magnetic_neodymium',
            '2x #forge:rods/steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:toolupgrade_powerpack_magnet')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:immersiveengineering/toolupgrade_powerpack_tesla')
        .itemInputs([
            'immersiveengineering:component_electronic_adv',
            '3x immersiveengineering:wirecoil_electrum',
            '3x #forge:plates/aluminum',
            'immersiveengineering:treated_fence'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersiveengineering:toolupgrade_powerpack_tesla')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.custom({
        type: 'immersiveengineering:squeezer',
        energy: 19200,
        input: {
            base_ingredient: { tag: 'forge:dusts/coke' },
            count: 8
        },
        result: { tag: 'forge:dusts/hop_graphite' }
    }).id('gregification:immersiveengineering/squeezer/graphite_dust_gt_coke');
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
