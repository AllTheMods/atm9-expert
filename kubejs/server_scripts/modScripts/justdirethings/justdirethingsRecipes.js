// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const hvDuration = 200;
    const evDuration = 300;
    const ivDuration = 400;
    const luvDuration = 600;
    const fuelDuration = 100;

    allthemods.shaped('justdirethings:blockbreakert1', [
        'PXP',
        'CHC',
        'IYG'
    ], {
        P: '#forge:plates/ferricore',
        X: 'gtceu:hv_electric_piston',
        C: '#gtceu:circuits/hv',
        H: 'gtceu:hv_machine_hull',
        Y: 'gtceu:hv_electric_motor',
        I: 'immersiveengineering:drillhead_steel',
        G: '#forge:gears/dark_steel'
    }).id('gregification:justdirethings/blockbreakert1');

    allthemods.shaped('justdirethings:blockplacert1', [
        'PXP',
        'CHC',
        'IYG'
    ], {
        P: '#forge:plates/ferricore',
        X: 'gtceu:hv_robot_arm',
        C: '#gtceu:circuits/hv',
        H: 'gtceu:hv_machine_hull',
        Y: 'gtceu:hv_conveyor_module',
        I: 'pneumaticcraft:dispenser_upgrade',
        G: '#forge:gears/soularium'
    }).id('gregification:justdirethings/blockplacert1');

    allthemods.shaped('justdirethings:clickert1', [
        'PXP',
        'CHC',
        'IYG'
    ], {
        P: '#forge:plates/ferricore',
        X: 'gtceu:hv_robot_arm',
        C: '#gtceu:circuits/hv',
        H: 'gtceu:hv_machine_hull',
        Y: 'gtceu:hv_electric_piston',
        I: 'pneumaticcraft:pneumatic_cylinder',
        G: '#forge:springs/dark_steel'
    }).id('gregification:justdirethings/clickert1');

    allthemods.shaped('justdirethings:droppert1', [
        'PXP',
        'CHC',
        'IYG'
    ], {
        P: '#forge:plates/ferricore',
        X: 'gtceu:hv_conveyor_module',
        C: '#gtceu:circuits/hv',
        H: 'gtceu:hv_machine_hull',
        Y: 'gtceu:hv_electric_motor',
        I: 'immersiveengineering:conveyor_basic',
        G: '#forge:rings/soularium'
    }).id('gregification:justdirethings/droppert1');

    allthemods.shaped('justdirethings:sensort1', [
        'PXP',
        'CHC',
        'IYG'
    ], {
        P: '#forge:plates/ferricore',
        X: 'gtceu:hv_sensor',
        C: '#gtceu:circuits/hv',
        H: 'gtceu:hv_machine_hull',
        Y: 'gtceu:hv_emitter',
        I: 'pneumaticcraft:entity_tracker_upgrade',
        G: '#forge:foils/lumium'
    }).id('gregification:justdirethings/sensort1');

    allthemods.shaped('justdirethings:fluidplacert1', [
        'PXP',
        'CHC',
        'IYG'
    ], {
        P: '#forge:plates/ferricore',
        X: 'gtceu:hv_electric_pump',
        C: '#gtceu:circuits/hv',
        H: 'gtceu:hv_machine_hull',
        Y: 'gtceu:hv_robot_arm',
        I: 'immersiveengineering:fluid_placer',
        G: '#forge:rotors/signalum'
    }).id('gregification:justdirethings/fluidplacert1');

    allthemods.shaped('justdirethings:fluidcollectort1', [
        'PXP',
        'CHC',
        'IYG'
    ], {
        P: '#forge:plates/ferricore',
        X: 'gtceu:hv_electric_pump',
        C: '#gtceu:circuits/hv',
        H: 'gtceu:hv_machine_hull',
        Y: 'gtceu:hv_electric_motor',
        I: 'immersiveengineering:fluid_pump',
        G: '#forge:rotors/signalum'
    }).id('gregification:justdirethings/fluidcollectort1');

    allthemods.shaped('justdirethings:itemcollector', [
        'PXP',
        'CHC',
        'IYG'
    ], {
        P: '#forge:plates/ferricore',
        X: 'gtceu:hv_sensor',
        C: '#gtceu:circuits/hv',
        H: 'gtceu:hv_machine_hull',
        Y: 'gtceu:hv_conveyor_module',
        I: 'bloodmagic:reagentmagnetism',
        G: '#forge:rings/pulsating_alloy'
    }).id('gregification:justdirethings/itemcollector');

    allthemods.shaped('justdirethings:generatort1', [
        'PXP',
        'CHC',
        'IYG'
    ], {
        P: '#forge:plates/ferricore',
        X: '#forge:gears/ferricore',
        C: '#gtceu:circuits/hv',
        H: 'gtceu:hv_machine_hull',
        Y: 'gtceu:hv_electric_motor',
        I: 'immersiveengineering:dynamo',
        G: '#forge:rotors/energetic_alloy'
    }).id('gregification:justdirethings/generatort1');

    allthemods.shaped('justdirethings:blockswappert1', [
        'PXP',
        'CHC',
        'IYG'
    ], {
        P: '#forge:plates/blazegold',
        X: 'gtceu:ev_robot_arm',
        C: '#gtceu:circuits/ev',
        H: 'gtceu:ev_machine_hull',
        Y: 'gtceu:ev_sensor',
        I: 'pneumaticcraft:coordinate_tracker_upgrade',
        G: '#forge:gears/enderium'
    }).id('gregification:justdirethings/blockswappert1');

    allthemods.shaped('justdirethings:generatorfluidt1', [
        'PXP',
        'CHC',
        'IYG'
    ], {
        P: '#forge:plates/blazegold',
        X: 'gtceu:ev_electric_pump',
        C: '#gtceu:circuits/ev',
        H: 'gtceu:ev_machine_hull',
        Y: 'gtceu:ev_electric_motor',
        I: 'immersiveengineering:generator',
        G: '#forge:rotors/lumium'
    }).id('gregification:justdirethings/generatorfluidt1');

    allthemods.shaped('justdirethings:energytransmitter', [
        'PXP',
        'CHC',
        'IYG'
    ], {
        P: '#forge:plates/blazegold',
        X: 'gtceu:ev_emitter',
        C: '#gtceu:circuits/ev',
        H: 'gtceu:ev_machine_hull',
        Y: '#gtceu:batteries/ev',
        I: 'immersiveengineering:tesla_coil',
        G: '#forge:springs/vibrant_alloy'
    }).id('gregification:justdirethings/energytransmitter');

    allthemods.shaped('justdirethings:experienceholder', [
        'PXP',
        'CHC',
        'IYG'
    ], {
        P: '#forge:plates/blazegold',
        X: 'gtceu:ev_electric_pump',
        C: '#gtceu:circuits/ev',
        H: 'gtceu:ev_machine_hull',
        Y: 'gtceu:ev_sensor',
        I: 'enderio:experience_rod',
        G: '#forge:rings/enderium'
    }).id('gregification:justdirethings/experienceholder');

    allthemods.shaped('justdirethings:inventoryholder', [
        'PXP',
        'CHC',
        'IYG'
    ], {
        P: '#forge:plates/blazegold',
        X: 'gtceu:ev_robot_arm',
        C: '#gtceu:circuits/ev',
        H: 'gtceu:ev_machine_hull',
        Y: 'gtceu:ev_conveyor_module',
        I: 'pneumaticcraft:inventory_upgrade',
        G: '#forge:gears/end_steel'
    }).id('gregification:justdirethings/inventoryholder');

    allthemods.shaped('justdirethings:playeraccessor', [
        'PXP',
        'CHC',
        'IYG'
    ], {
        P: '#forge:plates/blazegold',
        X: 'gtceu:ev_sensor',
        C: '#gtceu:circuits/ev',
        H: 'gtceu:ev_machine_hull',
        Y: 'gtceu:ev_conveyor_module',
        I: 'enderio:empty_soul_vial',
        G: '#forge:foils/enderium'
    }).id('gregification:justdirethings/playeraccessor');

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/blockbreakert2')
        .itemInputs([
            'justdirethings:blockbreakert1',
            '2x #gtceu:circuits/iv',
            '2x #forge:exquisite_gems/celestigem',
            '2x #forge:plates/celestigem',
            '2x gtceu:iv_electric_piston',
            'gtceu:iv_electric_motor',
            'ae2:annihilation_core',
            '2x #forge:gears/enderium'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:blockbreakert2')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/blockplacert2')
        .itemInputs([
            'justdirethings:blockplacert1',
            '2x #gtceu:circuits/iv',
            '2x #forge:exquisite_gems/celestigem',
            '2x #forge:plates/celestigem',
            '2x gtceu:iv_robot_arm',
            'gtceu:iv_conveyor_module',
            'ae2:formation_core',
            '2x #forge:gears/enderium'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:blockplacert2')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/clickert2')
        .itemInputs([
            'justdirethings:clickert1',
            '2x #gtceu:circuits/iv',
            '2x #forge:exquisite_gems/celestigem',
            '2x #forge:plates/celestigem',
            '2x gtceu:iv_robot_arm',
            'gtceu:iv_electric_piston',
            'enderio:octadic_capacitor',
            '2x #forge:springs/vibrant_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:clickert2')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/droppert2')
        .itemInputs([
            'justdirethings:droppert1',
            '2x #gtceu:circuits/iv',
            '2x #forge:exquisite_gems/celestigem',
            '2x #forge:plates/celestigem',
            '2x gtceu:iv_conveyor_module',
            'gtceu:iv_electric_motor',
            'ae2:speed_card',
            '2x #forge:rings/enderium'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:droppert2')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/sensort2')
        .itemInputs([
            'justdirethings:sensort1',
            '2x #gtceu:circuits/iv',
            '2x #forge:exquisite_gems/celestigem',
            '2x #forge:plates/celestigem',
            '2x gtceu:iv_sensor',
            'gtceu:iv_emitter',
            'ae2:logic_processor',
            '4x #forge:foils/lumium'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:sensort2')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/fluidplacert2')
        .itemInputs([
            'justdirethings:fluidplacert1',
            '2x #gtceu:circuits/iv',
            '2x #forge:exquisite_gems/celestigem',
            '2x #forge:plates/celestigem',
            '2x gtceu:iv_electric_pump',
            'gtceu:iv_robot_arm',
            'ae2:formation_core',
            '#forge:rotors/lumium'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:fluidplacert2')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/fluidcollectort2')
        .itemInputs([
            'justdirethings:fluidcollectort1',
            '2x #gtceu:circuits/iv',
            '2x #forge:exquisite_gems/celestigem',
            '2x #forge:plates/celestigem',
            '2x gtceu:iv_electric_pump',
            'gtceu:iv_electric_motor',
            'ae2:annihilation_core',
            '#forge:rotors/lumium'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:fluidcollectort2')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/blockswappert2')
        .itemInputs([
            'justdirethings:blockswappert1',
            '2x #gtceu:circuits/luv',
            '4x #forge:plates/eclipsealloy',
            '2x gtceu:luv_robot_arm',
            'gtceu:luv_sensor',
            'mekanism:teleportation_core'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('justdirethings:blockswappert2')
        .duration(luvDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/ferricore_helmet')
        .itemInputs([
            '5x #forge:plates/ferricore',
            '#gtceu:circuits/hv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(11)
        .itemOutputs('justdirethings:ferricore_helmet')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/ferricore_chestplate')
        .itemInputs([
            '8x #forge:plates/ferricore',
            '#gtceu:circuits/hv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(12)
        .itemOutputs('justdirethings:ferricore_chestplate')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/ferricore_leggings')
        .itemInputs([
            '7x #forge:plates/ferricore',
            '#gtceu:circuits/hv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(13)
        .itemOutputs('justdirethings:ferricore_leggings')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/ferricore_boots')
        .itemInputs([
            '4x #forge:plates/ferricore',
            '#gtceu:circuits/hv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(14)
        .itemOutputs('justdirethings:ferricore_boots')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/blazegold_helmet')
        .itemInputs([
            '5x #forge:plates/blazegold',
            '#gtceu:circuits/ev'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .circuit(11)
        .itemOutputs('justdirethings:blazegold_helmet')
        .duration(evDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/blazegold_chestplate')
        .itemInputs([
            '8x #forge:plates/blazegold',
            '#gtceu:circuits/ev'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .circuit(12)
        .itemOutputs('justdirethings:blazegold_chestplate')
        .duration(evDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/blazegold_leggings')
        .itemInputs([
            '7x #forge:plates/blazegold',
            '#gtceu:circuits/ev'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .circuit(13)
        .itemOutputs('justdirethings:blazegold_leggings')
        .duration(evDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/blazegold_boots')
        .itemInputs([
            '4x #forge:plates/blazegold',
            '#gtceu:circuits/ev'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .circuit(14)
        .itemOutputs('justdirethings:blazegold_boots')
        .duration(evDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/celestigem_helmet')
        .itemInputs([
            '5x #forge:plates/celestigem',
            '#forge:exquisite_gems/celestigem',
            '#gtceu:circuits/iv',
            '#gtceu:batteries/iv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .circuit(11)
        .itemOutputs('justdirethings:celestigem_helmet')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/celestigem_chestplate')
        .itemInputs([
            '8x #forge:plates/celestigem',
            '#forge:exquisite_gems/celestigem',
            '#gtceu:circuits/iv',
            '#gtceu:batteries/iv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .circuit(12)
        .itemOutputs('justdirethings:celestigem_chestplate')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/celestigem_leggings')
        .itemInputs([
            '7x #forge:plates/celestigem',
            '#forge:exquisite_gems/celestigem',
            '#gtceu:circuits/iv',
            '#gtceu:batteries/iv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .circuit(13)
        .itemOutputs('justdirethings:celestigem_leggings')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/celestigem_boots')
        .itemInputs([
            '4x #forge:plates/celestigem',
            '#forge:exquisite_gems/celestigem',
            '#gtceu:circuits/iv',
            '#gtceu:batteries/iv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .circuit(14)
        .itemOutputs('justdirethings:celestigem_boots')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/eclipsealloy_helmet')
        .itemInputs([
            '5x #forge:plates/eclipsealloy',
            '#gtceu:circuits/luv',
            '#gtceu:batteries/luv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .circuit(11)
        .itemOutputs('justdirethings:eclipsealloy_helmet')
        .duration(luvDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/eclipsealloy_chestplate')
        .itemInputs([
            '8x #forge:plates/eclipsealloy',
            '#gtceu:circuits/luv',
            '#gtceu:batteries/luv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .circuit(12)
        .itemOutputs('justdirethings:eclipsealloy_chestplate')
        .duration(luvDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/eclipsealloy_leggings')
        .itemInputs([
            '7x #forge:plates/eclipsealloy',
            '#gtceu:circuits/luv',
            '#gtceu:batteries/luv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .circuit(13)
        .itemOutputs('justdirethings:eclipsealloy_leggings')
        .duration(luvDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/eclipsealloy_boots')
        .itemInputs([
            '4x #forge:plates/eclipsealloy',
            '#gtceu:circuits/luv',
            '#gtceu:batteries/luv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .circuit(14)
        .itemOutputs('justdirethings:eclipsealloy_boots')
        .duration(luvDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/ferricore_sword')
        .itemInputs([
            '2x #forge:plates/ferricore',
            '#forge:rods/long/ferricore',
            '#gtceu:circuits/hv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(1)
        .itemOutputs('justdirethings:ferricore_sword')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/ferricore_pickaxe')
        .itemInputs([
            '3x #forge:plates/ferricore',
            '#forge:rods/long/ferricore',
            '#gtceu:circuits/hv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(2)
        .itemOutputs('justdirethings:ferricore_pickaxe')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/ferricore_axe')
        .itemInputs([
            '3x #forge:plates/ferricore',
            '#forge:rods/long/ferricore',
            '#gtceu:circuits/hv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(3)
        .itemOutputs('justdirethings:ferricore_axe')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/ferricore_shovel')
        .itemInputs([
            '#forge:plates/ferricore',
            '#forge:rods/long/ferricore',
            '#gtceu:circuits/hv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(4)
        .itemOutputs('justdirethings:ferricore_shovel')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/ferricore_hoe')
        .itemInputs([
            '2x #forge:plates/ferricore',
            '#forge:rods/long/ferricore',
            '#gtceu:circuits/hv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(5)
        .itemOutputs('justdirethings:ferricore_hoe')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/bow_ferricore')
        .itemInputs([
            '2x #forge:rods/long/ferricore',
            '3x minecraft:string',
            '#gtceu:circuits/hv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(6)
        .itemOutputs('justdirethings:bow_ferricore')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/blazegold_sword')
        .itemInputs([
            '2x #forge:plates/blazegold',
            '#forge:rods/long/blazegold',
            '#gtceu:circuits/ev'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .circuit(1)
        .itemOutputs('justdirethings:blazegold_sword')
        .duration(evDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/blazegold_pickaxe')
        .itemInputs([
            '3x #forge:plates/blazegold',
            '#forge:rods/long/blazegold',
            '#gtceu:circuits/ev'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .circuit(2)
        .itemOutputs('justdirethings:blazegold_pickaxe')
        .duration(evDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/blazegold_axe')
        .itemInputs([
            '3x #forge:plates/blazegold',
            '#forge:rods/long/blazegold',
            '#gtceu:circuits/ev'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .circuit(3)
        .itemOutputs('justdirethings:blazegold_axe')
        .duration(evDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/blazegold_shovel')
        .itemInputs([
            '#forge:plates/blazegold',
            '#forge:rods/long/blazegold',
            '#gtceu:circuits/ev'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .circuit(4)
        .itemOutputs('justdirethings:blazegold_shovel')
        .duration(evDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/blazegold_hoe')
        .itemInputs([
            '2x #forge:plates/blazegold',
            '#forge:rods/long/blazegold',
            '#gtceu:circuits/ev'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .circuit(5)
        .itemOutputs('justdirethings:blazegold_hoe')
        .duration(evDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/bow_blazegold')
        .itemInputs([
            '2x #forge:rods/long/blazegold',
            '3x minecraft:string',
            '#gtceu:circuits/ev'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .circuit(6)
        .itemOutputs('justdirethings:bow_blazegold')
        .duration(evDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/celestigem_sword')
        .itemInputs([
            '2x #forge:plates/celestigem',
            '#forge:exquisite_gems/celestigem',
            '#forge:rods/long/celestigem',
            'gtceu:iv_electric_motor',
            '#gtceu:circuits/iv',
            '#gtceu:batteries/iv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .circuit(1)
        .itemOutputs('justdirethings:celestigem_sword')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/celestigem_pickaxe')
        .itemInputs([
            '3x #forge:plates/celestigem',
            '#forge:exquisite_gems/celestigem',
            '#forge:rods/long/celestigem',
            'gtceu:iv_electric_motor',
            '#gtceu:circuits/iv',
            '#gtceu:batteries/iv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .circuit(2)
        .itemOutputs('justdirethings:celestigem_pickaxe')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/celestigem_axe')
        .itemInputs([
            '3x #forge:plates/celestigem',
            '#forge:exquisite_gems/celestigem',
            '#forge:rods/long/celestigem',
            'gtceu:iv_electric_motor',
            '#gtceu:circuits/iv',
            '#gtceu:batteries/iv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .circuit(3)
        .itemOutputs('justdirethings:celestigem_axe')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/celestigem_shovel')
        .itemInputs([
            '#forge:plates/celestigem',
            '#forge:exquisite_gems/celestigem',
            '#forge:rods/long/celestigem',
            'gtceu:iv_electric_motor',
            '#gtceu:circuits/iv',
            '#gtceu:batteries/iv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .circuit(4)
        .itemOutputs('justdirethings:celestigem_shovel')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/celestigem_hoe')
        .itemInputs([
            '2x #forge:plates/celestigem',
            '#forge:exquisite_gems/celestigem',
            '#forge:rods/long/celestigem',
            'gtceu:iv_electric_motor',
            '#gtceu:circuits/iv',
            '#gtceu:batteries/iv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .circuit(5)
        .itemOutputs('justdirethings:celestigem_hoe')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/bow_celestigem')
        .itemInputs([
            '2x #forge:rods/long/celestigem',
            '#forge:exquisite_gems/celestigem',
            '3x minecraft:string',
            '#gtceu:circuits/iv',
            '#gtceu:batteries/iv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .circuit(6)
        .itemOutputs('justdirethings:bow_celestigem')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/eclipsealloy_sword')
        .itemInputs([
            '2x #forge:plates/eclipsealloy',
            '#forge:rods/long/eclipsealloy',
            'gtceu:luv_electric_motor',
            '#gtceu:circuits/luv',
            '#gtceu:batteries/luv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .circuit(1)
        .itemOutputs('justdirethings:eclipsealloy_sword')
        .duration(luvDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/eclipsealloy_pickaxe')
        .itemInputs([
            '3x #forge:plates/eclipsealloy',
            '#forge:rods/long/eclipsealloy',
            'gtceu:luv_electric_motor',
            '#gtceu:circuits/luv',
            '#gtceu:batteries/luv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .circuit(2)
        .itemOutputs('justdirethings:eclipsealloy_pickaxe')
        .duration(luvDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/eclipsealloy_axe')
        .itemInputs([
            '3x #forge:plates/eclipsealloy',
            '#forge:rods/long/eclipsealloy',
            'gtceu:luv_electric_motor',
            '#gtceu:circuits/luv',
            '#gtceu:batteries/luv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .circuit(3)
        .itemOutputs('justdirethings:eclipsealloy_axe')
        .duration(luvDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/eclipsealloy_shovel')
        .itemInputs([
            '#forge:plates/eclipsealloy',
            '#forge:rods/long/eclipsealloy',
            'gtceu:luv_electric_motor',
            '#gtceu:circuits/luv',
            '#gtceu:batteries/luv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .circuit(4)
        .itemOutputs('justdirethings:eclipsealloy_shovel')
        .duration(luvDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/eclipsealloy_hoe')
        .itemInputs([
            '2x #forge:plates/eclipsealloy',
            '#forge:rods/long/eclipsealloy',
            'gtceu:luv_electric_motor',
            '#gtceu:circuits/luv',
            '#gtceu:batteries/luv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .circuit(5)
        .itemOutputs('justdirethings:eclipsealloy_hoe')
        .duration(luvDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/bow_eclipsealloy')
        .itemInputs([
            '2x #forge:rods/long/eclipsealloy',
            '3x minecraft:string',
            '#gtceu:circuits/luv',
            '#gtceu:batteries/luv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .circuit(6)
        .itemOutputs('justdirethings:bow_eclipsealloy')
        .duration(luvDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/celestigem_paxel')
        .itemInputs([
            'justdirethings:celestigem_pickaxe',
            'justdirethings:celestigem_axe',
            'justdirethings:celestigem_shovel',
            '2x #forge:rods/long/celestigem',
            '2x #gtceu:circuits/iv',
            '#gtceu:batteries/iv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:celestigem_paxel')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/eclipsealloy_paxel')
        .itemInputs([
            'justdirethings:eclipsealloy_pickaxe',
            'justdirethings:eclipsealloy_axe',
            'justdirethings:eclipsealloy_shovel',
            '2x #forge:rods/long/eclipsealloy',
            '2x #gtceu:circuits/luv',
            '#gtceu:batteries/luv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('justdirethings:eclipsealloy_paxel')
        .duration(luvDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_blank')
        .itemInputs([
            '4x #forge:plates/ferricore',
            '#gtceu:circuits/hv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(20)
        .itemOutputs('justdirethings:upgrade_blank')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/template_ferricore')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '4x #forge:plates/ferricore',
            '#gtceu:circuits/hv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(21)
        .itemOutputs('justdirethings:template_ferricore')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/template_blazegold')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '4x #forge:plates/blazegold',
            '#gtceu:circuits/ev'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .circuit(21)
        .itemOutputs('justdirethings:template_blazegold')
        .duration(evDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/template_celestigem')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '4x #forge:plates/celestigem',
            '#forge:exquisite_gems/celestigem',
            '#gtceu:circuits/iv',
            '#gtceu:batteries/iv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .circuit(21)
        .itemOutputs('justdirethings:template_celestigem')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/template_eclipsealloy')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '4x #forge:plates/eclipsealloy',
            '#gtceu:circuits/luv',
            '#gtceu:batteries/luv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .circuit(21)
        .itemOutputs('justdirethings:template_eclipsealloy')
        .duration(luvDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_invulnerability')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/hv',
            '2x #forge:plates/ferricore',
            'gtceu:hv_field_generator',
            'pneumaticcraft:armor_upgrade'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('justdirethings:upgrade_invulnerability')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_jumpboost')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/hv',
            '2x #forge:plates/ferricore',
            '2x gtceu:hv_electric_piston',
            'mysticalagriculture:jump_boost_i_augment'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('justdirethings:upgrade_jumpboost')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_lawnmower')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/hv',
            '2x #forge:plates/ferricore',
            'gtceu:hv_electric_motor',
            'thermal:saw_blade'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('justdirethings:upgrade_lawnmower')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_leafbreaker')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/hv',
            '2x #forge:plates/ferricore',
            'gtceu:hv_electric_motor',
            'forestry:grafter'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('justdirethings:upgrade_leafbreaker')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_mindfog')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/hv',
            '2x #forge:plates/ferricore',
            'gtceu:hv_emitter',
            'naturesaura:token_fear'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('justdirethings:upgrade_mindfog')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_mobscanner')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/hv',
            '2x #forge:plates/ferricore',
            'gtceu:hv_sensor',
            'integrateddynamics:part_entity_reader'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('justdirethings:upgrade_mobscanner')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_oreminer')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/hv',
            '2x #forge:plates/ferricore',
            '2x gtceu:hv_electric_motor',
            'bloodmagic:reagentfastminer'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('justdirethings:upgrade_oreminer')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_orescanner')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/hv',
            '2x #forge:plates/ferricore',
            'gtceu:hv_sensor',
            'gtceu:hv_emitter',
            'occultism:divination_rod'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('justdirethings:upgrade_orescanner')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_potionarrow')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/hv',
            '2x #forge:plates/ferricore',
            'gtceu:hv_electric_pump',
            'create:spout',
            '4x minecraft:nether_wart'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(2)
        .itemOutputs('justdirethings:upgrade_potionarrow')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_runspeed')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/hv',
            '2x #forge:plates/ferricore',
            '2x gtceu:hv_electric_motor',
            'pneumaticcraft:speed_upgrade'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('justdirethings:upgrade_runspeed')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_skysweeper')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/hv',
            '2x #forge:plates/ferricore',
            'gtceu:hv_conveyor_module',
            'create:encased_fan'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('justdirethings:upgrade_skysweeper')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_stepheight')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/hv',
            '2x #forge:plates/ferricore',
            'gtceu:hv_electric_piston',
            'create:mechanical_piston'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('justdirethings:upgrade_stepheight')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_treefeller')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/hv',
            '2x #forge:plates/ferricore',
            '2x gtceu:hv_electric_motor',
            'immersiveengineering:sawblade'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('justdirethings:upgrade_treefeller')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_walkspeed')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/hv',
            '2x #forge:plates/ferricore',
            'gtceu:hv_electric_motor',
            'botania:travel_belt'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('justdirethings:upgrade_walkspeed')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_cauterizewounds')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/ev',
            '2x #forge:plates/blazegold',
            'gtceu:ev_emitter',
            '2x minecraft:golden_apple',
            'reliquary:molten_core'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:upgrade_cauterizewounds')
        .duration(evDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_extinguish')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/ev',
            '2x #forge:plates/blazegold',
            'gtceu:ev_electric_pump',
            'reliquary:frozen_core'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:upgrade_extinguish')
        .duration(evDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_groundstomp')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/ev',
            '2x #forge:plates/blazegold',
            '2x gtceu:ev_electric_piston',
            'pneumaticcraft:stomp_upgrade'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:upgrade_groundstomp')
        .duration(evDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_hammer')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/ev',
            '2x #forge:plates/blazegold',
            '2x gtceu:ev_electric_piston',
            'mininggadgets:upgrade_size_1'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:upgrade_hammer')
        .duration(evDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_smelter')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/ev',
            '2x #forge:plates/blazegold',
            'gtceu:ev_emitter',
            'minecraft:blast_furnace',
            'immersiveengineering:furnace_heater'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:upgrade_smelter')
        .duration(evDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_smoker')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/ev',
            '2x #forge:plates/blazegold',
            'gtceu:ev_emitter',
            'minecraft:smoker',
            'ars_nouveau:fire_essence'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:upgrade_smoker')
        .duration(evDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_splash')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/ev',
            '2x #forge:plates/blazegold',
            'gtceu:ev_electric_pump',
            '4x minecraft:glass_bottle',
            'bloodmagic:reagentwater'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:upgrade_splash')
        .duration(evDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_stupefy')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/ev',
            '2x #forge:plates/blazegold',
            'gtceu:ev_emitter',
            'powah:charged_snowball',
            '4x minecraft:fermented_spider_eye'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:upgrade_stupefy')
        .duration(evDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_swimspeed')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/ev',
            '2x #forge:plates/blazegold',
            '2x gtceu:ev_electric_motor',
            'pneumaticcraft:flippers_upgrade'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:upgrade_swimspeed')
        .duration(evDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_decoy')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/iv',
            '#forge:exquisite_gems/celestigem',
            'gtceu:iv_emitter',
            'minecraft:armor_stand',
            'enderio:empty_soul_vial'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:upgrade_decoy')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_dropteleport')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/iv',
            '#forge:exquisite_gems/celestigem',
            'gtceu:iv_conveyor_module',
            'minecraft:ender_chest',
            'enderio:travel_anchor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:upgrade_dropteleport')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_elytra')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/iv',
            '#forge:exquisite_gems/celestigem',
            '2x gtceu:iv_electric_motor',
            'minecraft:elytra',
            'ars_nouveau:belt_of_levitation'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:upgrade_elytra')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_homing')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/iv',
            '#forge:exquisite_gems/celestigem',
            '2x gtceu:iv_sensor',
            'immersiveengineering:toolupgrade_railgun_scope'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:upgrade_homing')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_lingering')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/iv',
            '#forge:exquisite_gems/celestigem',
            'gtceu:iv_electric_pump',
            '4x minecraft:dragon_breath',
            'ars_nouveau:conjuration_essence'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:upgrade_lingering')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_negatefalldamage')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/iv',
            '#forge:exquisite_gems/celestigem',
            '2x gtceu:iv_electric_piston',
            'botania:cloud_pendant'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:upgrade_negatefalldamage')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_nightvision')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/iv',
            '#forge:exquisite_gems/celestigem',
            'gtceu:iv_sensor',
            'occultism:otherworld_goggles'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:upgrade_nightvision')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_waterbreathing')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/iv',
            '#forge:exquisite_gems/celestigem',
            'gtceu:iv_electric_pump',
            'mekanism:scuba_mask',
            '8x minecraft:prismarine_shard'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:upgrade_waterbreathing')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_deathprotection')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/luv',
            '2x #forge:plates/eclipsealloy',
            'gtceu:luv_field_generator',
            'minecraft:totem_of_undying',
            '4x justdirethings:time_crystal',
            'draconicevolution:draconium_core'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('justdirethings:upgrade_deathprotection')
        .duration(luvDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_debuffremover')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/luv',
            '2x #forge:plates/eclipsealloy',
            'gtceu:luv_electric_pump',
            '2x minecraft:golden_apple',
            'mysticalagriculture:poison_resistance_augment'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('justdirethings:upgrade_debuffremover')
        .duration(luvDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_earthquake')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/luv',
            '2x #forge:plates/eclipsealloy',
            '2x gtceu:luv_electric_piston',
            'forbidden_arcanus:terrastomp_prism'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('justdirethings:upgrade_earthquake')
        .duration(luvDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_epicarrow')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/luv',
            '2x #forge:plates/eclipsealloy',
            'gtceu:luv_emitter',
            'minecraft:nether_star',
            'draconicevolution:wyvern_core'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('justdirethings:upgrade_epicarrow')
        .duration(luvDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_flight')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/luv',
            '2x #forge:plates/eclipsealloy',
            'gtceu:luv_field_generator',
            '4x minecraft:end_crystal',
            'mysticalagriculture:flight_augment'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('justdirethings:upgrade_flight')
        .duration(luvDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_glowing')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/luv',
            '2x #forge:plates/eclipsealloy',
            'gtceu:luv_emitter',
            'minecraft:sculk_shrieker',
            '2x #forge:plates/refined_glowstone'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('justdirethings:upgrade_glowing')
        .duration(luvDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_instabreak')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/luv',
            '2x #forge:plates/eclipsealloy',
            '2x gtceu:luv_electric_motor',
            'mekanism:laser',
            '4x justdirethings:time_crystal'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('justdirethings:upgrade_instabreak')
        .duration(luvDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_lavaimmunity')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/luv',
            '2x #forge:plates/eclipsealloy',
            'gtceu:luv_electric_pump',
            '4x minecraft:netherite_scrap',
            'botania:lava_pendant'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('justdirethings:upgrade_lavaimmunity')
        .duration(luvDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_noai')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/luv',
            '2x #forge:plates/eclipsealloy',
            'gtceu:luv_emitter',
            'enderio:aversion_obelisk',
            '4x justdirethings:time_crystal'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('justdirethings:upgrade_noai')
        .duration(luvDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_orexray')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/luv',
            '2x #forge:plates/eclipsealloy',
            'gtceu:luv_sensor',
            'gtceu:luv_emitter',
            'botania:third_eye'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('justdirethings:upgrade_orexray')
        .duration(luvDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_phase')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/luv',
            '2x #forge:plates/eclipsealloy',
            'gtceu:luv_field_generator',
            '2x minecraft:shulker_shell',
            'mekanism:teleportation_core'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('justdirethings:upgrade_phase')
        .duration(luvDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/upgrade_time_protection')
        .itemInputs([
            'justdirethings:upgrade_blank',
            '#gtceu:circuits/luv',
            '2x #forge:plates/eclipsealloy',
            'gtceu:luv_sensor',
            'ae2:singularity',
            '4x justdirethings:time_crystal'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('justdirethings:upgrade_time_protection')
        .duration(luvDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/ferricore_wrench')
        .itemInputs([
            '2x #forge:plates/ferricore',
            '#forge:rods/long/ferricore'
        ])
        .circuit(22)
        .itemOutputs('justdirethings:ferricore_wrench')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/fluid_canister')
        .itemInputs([
            '4x #forge:plates/ferricore',
            'gtceu:hv_electric_pump',
            '#forge:glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('justdirethings:fluid_canister')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/fuel_canister')
        .itemInputs([
            '4x #forge:plates/ferricore',
            '#gtceu:circuits/hv',
            '#forge:storage_blocks/coal'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('justdirethings:fuel_canister')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/potion_canister')
        .itemInputs([
            '4x #forge:plates/ferricore',
            'gtceu:hv_electric_pump',
            'minecraft:glass_bottle'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(1)
        .itemOutputs('justdirethings:potion_canister')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/pocket_generator')
        .itemInputs([
            '4x #forge:plates/ferricore',
            'gtceu:hv_electric_motor',
            '#gtceu:batteries/hv',
            '2x #gtceu:circuits/hv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('justdirethings:pocket_generator')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/machine_settings_copier')
        .itemInputs([
            '2x #forge:plates/ferricore',
            'gtceu:data_stick',
            '#gtceu:circuits/hv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('justdirethings:machine_settings_copier')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.chemical_reactor('gregification:justdirethings/polymorphic_catalyst')
        .itemInputs('#forge:dusts/blazegold', 'minecraft:nether_wart')
        .inputFluids('#forge:blaze 144')
        .itemOutputs('4x justdirethings:polymorphic_catalyst')
        .duration(evDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/blazejet_wand')
        .itemInputs([
            '2x #forge:rods/long/blazegold',
            '2x #forge:plates/blazegold',
            'gtceu:ev_electric_motor',
            '#gtceu:batteries/ev',
            '#gtceu:circuits/ev'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:blazejet_wand')
        .duration(evDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/polymorphic_wand')
        .itemInputs([
            'justdirethings:fluid_canister',
            '2x justdirethings:polymorphic_catalyst',
            '#forge:rods/long/blazegold',
            'gtceu:ev_electric_pump',
            '#gtceu:circuits/ev'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:polymorphic_wand')
        .duration(evDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/portal_gun')
        .itemInputs([
            'justdirethings:fluid_canister',
            '2x justdirethings:polymorphic_catalyst',
            '4x #forge:plates/blazegold',
            'gtceu:ev_emitter',
            '#gtceu:batteries/ev',
            '#gtceu:circuits/ev'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:portal_gun')
        .duration(evDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/totem_of_death_recall')
        .itemInputs([
            '4x #forge:plates/blazegold',
            'gtceu:ev_sensor',
            '2x #forge:gems/ender_pearl',
            '#forge:exquisite_gems/diamond',
            '#gtceu:circuits/ev'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:totem_of_death_recall')
        .duration(evDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/voidshift_wand')
        .itemInputs([
            'justdirethings:blazejet_wand',
            '#forge:exquisite_gems/celestigem',
            'gtceu:iv_emitter',
            '4x #forge:gems/ender_pearl',
            '#gtceu:circuits/iv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:voidshift_wand')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/polymorphic_wand_v2')
        .itemInputs([
            'justdirethings:polymorphic_wand',
            '2x #forge:exquisite_gems/celestigem',
            'gtceu:iv_electric_pump',
            '#gtceu:circuits/iv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:polymorphic_wand_v2')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.chemical_reactor('gregification:justdirethings/portal_fluid_catalyst')
        .itemInputs('#forge:exquisite_gems/celestigem', '4x minecraft:chorus_fruit')
        .inputFluids('#forge:ender 1000')
        .itemOutputs('justdirethings:portal_fluid_catalyst')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/portal_gun_v2')
        .itemInputs([
            'justdirethings:portal_gun',
            'justdirethings:portal_fluid_catalyst',
            '2x #forge:exquisite_gems/celestigem',
            'gtceu:iv_field_generator',
            '#gtceu:circuits/iv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('justdirethings:portal_gun_v2')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:justdirethings/eclipsegate_wand')
        .itemInputs([
            'justdirethings:voidshift_wand',
            '4x #forge:plates/eclipsealloy',
            'gtceu:luv_field_generator',
            '#gtceu:circuits/luv'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('justdirethings:eclipsegate_wand')
        .duration(luvDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.chemical_reactor('gregification:justdirethings/polymorphic_fluid')
        .itemInputs('justdirethings:polymorphic_catalyst')
        .inputFluids('#forge:distilled_water 1000')
        .outputFluids('justdirethings:polymorphic_fluid 1000')
        .duration(fuelDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.chemical_reactor('gregification:justdirethings/unrefined_t2_fluid')
        .itemInputs('justdirethings:coal_t2', '#forge:small_dusts/molybdenum')
        .inputFluids('#forge:fluids/polymorphic_fluid 1000', '#forge:hydrogen 1000')
        .outputFluids('justdirethings:unrefined_t2_fluid_source 1000')
        .duration(fuelDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.chemical_reactor('gregification:justdirethings/unrefined_t3_fluid')
        .itemInputs('justdirethings:coal_t3', '#forge:small_dusts/tungsten')
        .inputFluids('#forge:fluids/refined_t2_fuel 1000', '#forge:hydrogen 2000')
        .outputFluids('justdirethings:unrefined_t3_fluid_source 1000')
        .duration(fuelDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.chemical_reactor('gregification:justdirethings/unrefined_t4_fluid')
        .itemInputs('justdirethings:coal_t4', '#forge:small_dusts/ruthenium')
        .inputFluids('#forge:fluids/refined_t3_fuel 1000', '#forge:hydrogen 4000')
        .outputFluids('justdirethings:unrefined_t4_fluid_source 1000')
        .duration(fuelDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.chemical_reactor('gregification:justdirethings/unstable_portal_fluid')
        .itemInputs('justdirethings:portal_fluid_catalyst')
        .inputFluids('#forge:fluids/polymorphic_fluid 1000', '#forge:liquid_ender_air 1000')
        .outputFluids('justdirethings:unstable_portal_fluid 1000')
        .duration(ivDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.chemical_reactor('gregification:justdirethings/time_fluid')
        .itemInputs('justdirethings:time_crystal')
        .inputFluids('#forge:fluids/polymorphic_fluid 1000', '#forge:liquid_helium 1000')
        .outputFluids('justdirethings:time_fluid 1000')
        .duration(luvDuration)
        .EUt(LuV);

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_blazegold' },
        base: { item: 'justdirethings:ferricore_axe' },
        addition: { tag: 'forge:plates/blazegold' },
        result: { item: 'justdirethings:blazegold_axe' }
    }).id('gregification:justdirethings/blazegold_axe_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_blazegold' },
        base: { item: 'justdirethings:ferricore_boots' },
        addition: { tag: 'forge:plates/blazegold' },
        result: { item: 'justdirethings:blazegold_boots' }
    }).id('gregification:justdirethings/blazegold_boots_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_blazegold' },
        base: { item: 'justdirethings:ferricore_chestplate' },
        addition: { tag: 'forge:plates/blazegold' },
        result: { item: 'justdirethings:blazegold_chestplate' }
    }).id('gregification:justdirethings/blazegold_chestplate_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_blazegold' },
        base: { item: 'justdirethings:ferricore_helmet' },
        addition: { tag: 'forge:plates/blazegold' },
        result: { item: 'justdirethings:blazegold_helmet' }
    }).id('gregification:justdirethings/blazegold_helmet_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_blazegold' },
        base: { item: 'justdirethings:ferricore_hoe' },
        addition: { tag: 'forge:plates/blazegold' },
        result: { item: 'justdirethings:blazegold_hoe' }
    }).id('gregification:justdirethings/blazegold_hoe_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_blazegold' },
        base: { item: 'justdirethings:ferricore_leggings' },
        addition: { tag: 'forge:plates/blazegold' },
        result: { item: 'justdirethings:blazegold_leggings' }
    }).id('gregification:justdirethings/blazegold_leggings_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_blazegold' },
        base: { item: 'justdirethings:ferricore_pickaxe' },
        addition: { tag: 'forge:plates/blazegold' },
        result: { item: 'justdirethings:blazegold_pickaxe' }
    }).id('gregification:justdirethings/blazegold_pickaxe_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_blazegold' },
        base: { item: 'justdirethings:ferricore_shovel' },
        addition: { tag: 'forge:plates/blazegold' },
        result: { item: 'justdirethings:blazegold_shovel' }
    }).id('gregification:justdirethings/blazegold_shovel_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_blazegold' },
        base: { item: 'justdirethings:ferricore_sword' },
        addition: { tag: 'forge:plates/blazegold' },
        result: { item: 'justdirethings:blazegold_sword' }
    }).id('gregification:justdirethings/blazegold_sword_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_blazegold' },
        base: { item: 'justdirethings:bow_ferricore' },
        addition: { tag: 'forge:plates/blazegold' },
        result: { item: 'justdirethings:bow_blazegold' }
    }).id('gregification:justdirethings/bow_blazegold_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_celestigem' },
        base: { item: 'justdirethings:bow_blazegold' },
        addition: { tag: 'forge:exquisite_gems/celestigem' },
        result: { item: 'justdirethings:bow_celestigem' }
    }).id('gregification:justdirethings/bow_celestigem_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_eclipsealloy' },
        base: { item: 'justdirethings:bow_celestigem' },
        addition: { tag: 'forge:plates/eclipsealloy' },
        result: { item: 'justdirethings:bow_eclipsealloy' }
    }).id('gregification:justdirethings/bow_eclipsealloy_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_celestigem' },
        base: { item: 'justdirethings:blazegold_axe' },
        addition: { tag: 'forge:exquisite_gems/celestigem' },
        result: { item: 'justdirethings:celestigem_axe' }
    }).id('gregification:justdirethings/celestigem_axe_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_celestigem' },
        base: { item: 'justdirethings:blazegold_boots' },
        addition: { tag: 'forge:exquisite_gems/celestigem' },
        result: { item: 'justdirethings:celestigem_boots' }
    }).id('gregification:justdirethings/celestigem_boots_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_celestigem' },
        base: { item: 'justdirethings:blazegold_chestplate' },
        addition: { tag: 'forge:exquisite_gems/celestigem' },
        result: { item: 'justdirethings:celestigem_chestplate' }
    }).id('gregification:justdirethings/celestigem_chestplate_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_celestigem' },
        base: { item: 'justdirethings:blazegold_helmet' },
        addition: { tag: 'forge:exquisite_gems/celestigem' },
        result: { item: 'justdirethings:celestigem_helmet' }
    }).id('gregification:justdirethings/celestigem_helmet_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_celestigem' },
        base: { item: 'justdirethings:blazegold_hoe' },
        addition: { tag: 'forge:exquisite_gems/celestigem' },
        result: { item: 'justdirethings:celestigem_hoe' }
    }).id('gregification:justdirethings/celestigem_hoe_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_celestigem' },
        base: { item: 'justdirethings:blazegold_leggings' },
        addition: { tag: 'forge:exquisite_gems/celestigem' },
        result: { item: 'justdirethings:celestigem_leggings' }
    }).id('gregification:justdirethings/celestigem_leggings_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_celestigem' },
        base: { item: 'justdirethings:blazegold_pickaxe' },
        addition: { tag: 'forge:exquisite_gems/celestigem' },
        result: { item: 'justdirethings:celestigem_pickaxe' }
    }).id('gregification:justdirethings/celestigem_pickaxe_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_celestigem' },
        base: { item: 'justdirethings:blazegold_shovel' },
        addition: { tag: 'forge:exquisite_gems/celestigem' },
        result: { item: 'justdirethings:celestigem_shovel' }
    }).id('gregification:justdirethings/celestigem_shovel_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_celestigem' },
        base: { item: 'justdirethings:blazegold_sword' },
        addition: { tag: 'forge:exquisite_gems/celestigem' },
        result: { item: 'justdirethings:celestigem_sword' }
    }).id('gregification:justdirethings/celestigem_sword_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_eclipsealloy' },
        base: { item: 'justdirethings:celestigem_axe' },
        addition: { tag: 'forge:plates/eclipsealloy' },
        result: { item: 'justdirethings:eclipsealloy_axe' }
    }).id('gregification:justdirethings/eclipsealloy_axe_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_eclipsealloy' },
        base: { item: 'justdirethings:celestigem_boots' },
        addition: { tag: 'forge:plates/eclipsealloy' },
        result: { item: 'justdirethings:eclipsealloy_boots' }
    }).id('gregification:justdirethings/eclipsealloy_boots_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_eclipsealloy' },
        base: { item: 'justdirethings:celestigem_chestplate' },
        addition: { tag: 'forge:plates/eclipsealloy' },
        result: { item: 'justdirethings:eclipsealloy_chestplate' }
    }).id('gregification:justdirethings/eclipsealloy_chestplate_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_eclipsealloy' },
        base: { item: 'justdirethings:celestigem_helmet' },
        addition: { tag: 'forge:plates/eclipsealloy' },
        result: { item: 'justdirethings:eclipsealloy_helmet' }
    }).id('gregification:justdirethings/eclipsealloy_helmet_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_eclipsealloy' },
        base: { item: 'justdirethings:celestigem_hoe' },
        addition: { tag: 'forge:plates/eclipsealloy' },
        result: { item: 'justdirethings:eclipsealloy_hoe' }
    }).id('gregification:justdirethings/eclipsealloy_hoe_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_eclipsealloy' },
        base: { item: 'justdirethings:celestigem_leggings' },
        addition: { tag: 'forge:plates/eclipsealloy' },
        result: { item: 'justdirethings:eclipsealloy_leggings' }
    }).id('gregification:justdirethings/eclipsealloy_leggings_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_eclipsealloy' },
        base: { item: 'justdirethings:celestigem_paxel' },
        addition: { tag: 'forge:plates/eclipsealloy' },
        result: { item: 'justdirethings:eclipsealloy_paxel' }
    }).id('gregification:justdirethings/eclipsealloy_paxel_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_eclipsealloy' },
        base: { item: 'justdirethings:celestigem_pickaxe' },
        addition: { tag: 'forge:plates/eclipsealloy' },
        result: { item: 'justdirethings:eclipsealloy_pickaxe' }
    }).id('gregification:justdirethings/eclipsealloy_pickaxe_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_eclipsealloy' },
        base: { item: 'justdirethings:celestigem_shovel' },
        addition: { tag: 'forge:plates/eclipsealloy' },
        result: { item: 'justdirethings:eclipsealloy_shovel' }
    }).id('gregification:justdirethings/eclipsealloy_shovel_upgrade');

    allthemods.custom({
        type: 'justdirethings:tier_upgrade',
        template: { item: 'justdirethings:template_eclipsealloy' },
        base: { item: 'justdirethings:celestigem_sword' },
        addition: { tag: 'forge:plates/eclipsealloy' },
        result: { item: 'justdirethings:eclipsealloy_sword' }
    }).id('gregification:justdirethings/eclipsealloy_sword_upgrade');
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
