// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const lvDuration = 100;
    const mvDuration = 150;
    const hvDuration = 200;
    const evDuration = 300;

    allthemods.recipes.gtceu.assembler('gregification:immersivetechnology/technology_engineering')
        .itemInputs([
            'gtceu:ev_machine_casing',
            '2x #forge:sheetmetals/copper',
            '2x immersiveengineering:component_steel',
            '2x #forge:plates/titanium',
            'gtceu:ev_electric_motor',
            '#gtceu:circuits/ev'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('4x immersivetechnology:technology_engineering')
        .duration(evDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:immersivetechnology/reinforced_coke_brick')
        .itemInputs([
            'immersiveengineering:cokebrick',
            '#forge:plates/steel'
        ])
        .itemOutputs('immersivetechnology:reinforced_coke_brick')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersivetechnology/advanced_coke_oven_baseheater')
        .itemInputs([
            'immersiveengineering:furnace_heater',
            '4x #forge:sheetmetals/iron',
            '2x #gtceu:wires/double/cupronickel',
            '#gtceu:circuits/lv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersivetechnology:advanced_coke_oven_baseheater')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersivetechnology/connector_timer')
        .itemInputs([
            'immersiveengineering:connector_redstone',
            'immersiveengineering:component_electronic',
            '#forge:glass_panes',
            '#gtceu:circuits/lv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersivetechnology:connector_timer')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersivetechnology/trash_energy')
        .itemInputs([
            'immersiveengineering:coil_hv',
            '3x #forge:plates/steel',
            '#forge:sheetmetals/iron'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(2)
        .itemOutputs('immersivetechnology:trash_energy')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:immersivetechnology/trash_fluid')
        .itemInputs([
            'immersiveengineering:fluid_pump',
            '3x #forge:plates/iron',
            '#forge:sheetmetals/iron'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersivetechnology:trash_fluid')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersivetechnology/trash_item')
        .itemInputs([
            '#forge:chests/wooden',
            '3x #forge:plates/iron',
            '#forge:sheetmetals/iron'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(1)
        .itemOutputs('immersivetechnology:trash_item')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersivetechnology/valve_fluid')
        .itemInputs([
            'immersiveengineering:circuit_board',
            'immersiveengineering:component_iron',
            'immersiveengineering:connector_redstone',
            'immersiveengineering:fluid_pipe',
            '2x #forge:plates/steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('2x immersivetechnology:valve_fluid')
        .duration(mvDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:immersivetechnology/valve_limiter')
        .itemInputs([
            'immersiveengineering:circuit_board',
            'immersiveengineering:component_iron',
            'immersiveengineering:connector_redstone',
            'immersiveengineering:conveyor_basic',
            '2x #forge:plates/steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('2x immersivetechnology:valve_limiter')
        .duration(mvDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:immersivetechnology/valve_load')
        .itemInputs([
            'immersiveengineering:circuit_board',
            'immersiveengineering:component_iron',
            'immersiveengineering:connector_redstone',
            'immersiveengineering:connector_hv',
            '2x #forge:plates/steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('2x immersivetechnology:valve_load')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.custom({
        type: 'immersivetechnology:steam_turbine',
        input: { tag: 'immersivetechnology:steam', amount: 600 },
        output: {
            fluid: 'immersivetechnology:exhaust_steam',
            amount: 600
        },
        time: 1,
        torque: 0.6667
    }).id('gregification:immersivetechnology/steam_turbine/dense_steam');

    allthemods.custom({
        type: 'immersivetechnology:steam_turbine',
        input: { tag: 'forge:steam', amount: 4096 },
        output: {
            fluid: 'immersivetechnology:exhaust_steam',
            amount: 50
        },
        time: 1,
        torque: 0.6667
    }).id('gregification:immersivetechnology/steam_turbine/steam');

    allthemods.custom({
        type: 'immersivetechnology:gas_turbine',
        input: { tag: 'forge:hydrogen', amount: 1600 },
        output: { fluid: 'immersivetechnology:flue_gas', amount: 1000 },
        time: 10,
        torque: 1.0
    }).id('gregification:immersivetechnology/gas_turbine/hydrogen');

    allthemods.custom({
        type: 'immersivetechnology:electrolytic_crucible_battery',
        energy: 614400,
        input: { amount: 1000, tag: 'immersivetechnology:salt_slurry' },
        result0: { amount: 1000, fluid: 'gtceu:chlorine' },
        result1: { amount: 1000, fluid: 'gtceu:hydrogen' },
        result2: {
            amount: 700,
            fluid: 'immersivetechnology:heated_salt_slurry'
        },
        time: 300
    }).id('gregification:immersivetechnology/electrolytic_crucible_battery/chlorine');
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
