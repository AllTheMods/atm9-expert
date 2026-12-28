// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const lvDuration = 100;
    const hvDuration = 200;

    allthemods.recipes.gtceu.assembler('gregification:immersivepetroleum/auto_lubricator')
        .itemInputs([
            'immersiveengineering:fluid_pipe',
            'gtceu:lv_electric_pump',
            '2x #forge:treated_wood',
            '2x #forge:glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersivepetroleum:auto_lubricator')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersivepetroleum/flarestack')
        .itemInputs([
            'immersiveengineering:fluid_placer',
            'immersiveengineering:component_steel',
            '2x immersiveengineering:fluid_pipe',
            '2x #forge:plates/steel',
            'minecraft:flint_and_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersivepetroleum:flarestack')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:immersivepetroleum/gas_generator')
        .itemInputs([
            'immersiveengineering:generator',
            'immersiveengineering:capacitor_lv',
            '4x #forge:plates/steel',
            'gtceu:hv_electric_pump',
            '#gtceu:circuits/hv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersivepetroleum:gas_generator')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:immersivepetroleum/oil_can')
        .itemInputs([
            '2x #forge:plates/iron',
            'minecraft:bucket',
            '#forge:dyes/red'
        ])
        .circuit(2)
        .itemOutputs('immersivepetroleum:oil_can')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersivepetroleum/seismic_survey')
        .itemInputs([
            'immersiveengineering:component_steel',
            '2x immersiveengineering:steel_scaffolding_standard',
            'gtceu:hv_sensor',
            '#gtceu:circuits/hv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersivepetroleum:seismic_survey')
        .duration(hvDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:immersivepetroleum/speedboat')
        .itemInputs([
            'immersiveengineering:light_engineering',
            'immersiveengineering:component_iron',
            '5x #forge:treated_wood',
            'gtceu:lv_electric_motor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('immersivepetroleum:speedboat')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersivepetroleum/upgrade_icebreaker')
        .itemInputs([
            '4x #forge:plates/steel',
            '2x #forge:rods/long/steel'
        ])
        .circuit(10)
        .itemOutputs('immersivepetroleum:upgrade_icebreaker')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersivepetroleum/upgrade_reinforced_hull')
        .itemInputs([
            '6x #forge:plates/steel',
            '2x #forge:frames/steel'
        ])
        .circuit(2)
        .itemOutputs('immersivepetroleum:upgrade_reinforced_hull')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersivepetroleum/upgrade_rudders')
        .itemInputs([
            '4x #forge:plates/iron',
            '2x #forge:rods/iron'
        ])
        .circuit(10)
        .itemOutputs('immersivepetroleum:upgrade_rudders')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:immersivepetroleum/upgrade_tank')
        .itemInputs([
            'immersiveengineering:metal_barrel',
            '4x #forge:plates/iron'
        ])
        .itemOutputs('immersivepetroleum:upgrade_tank')
        .duration(lvDuration)
        .EUt(LV);

    allthemods.custom({
        type: 'immersivepetroleum:distillation',
        byproducts: [
            { chance: '0.07', item: 'immersivepetroleum:bitumen' }
        ],
        energy: 1024,
        input: { amount: 60, tag: 'forge:crude_oil' },
        results: [
            { amount: 15, fluid: 'gtceu:diesel' },
            { amount: 21, fluid: 'pneumaticcraft:kerosene' },
            { amount: 21, fluid: 'gtceu:gasoline' },
            { amount: 15, fluid: 'gtceu:lpg' }
        ],
        time: 1
    }).id('gregification:immersivepetroleum/distillationtower/oil');

    allthemods.custom({
        type: 'immersivepetroleum:distillation',
        energy: 1024,
        input: { amount: 10, tag: 'forge:kerosene' },
        results: [
            { amount: 5, fluid: 'gtceu:benzene' },
            { amount: 5, fluid: 'immersivepetroleum:diesel_sulfur' }
        ],
        time: 1
    }).id('gregification:immersivepetroleum/distillationtower/kerosene');

    allthemods.custom({
        type: 'immersivepetroleum:hydrotreater',
        energy: 192000,
        input: { amount: 1500, tag: 'forge:naphtha' },
        result: { amount: 2000, fluid: 'gtceu:lpg' },
        secondary_input: { amount: 500, tag: 'minecraft:water' },
        time: 300
    }).id('gregification:immersivepetroleum/hydrotreater/naphtha_cracking');

    allthemods.custom({
        type: 'immersivepetroleum:hydrotreater',
        energy: 8000,
        input: { amount: 1000, tag: 'forge:diesel_sulfur' },
        result: { amount: 1000, fluid: 'gtceu:diesel' },
        secondary_input: { amount: 500, tag: 'minecraft:water' },
        secondary_result: {
            chance: '1.0',
            count: 5,
            item: 'immersiveengineering:dust_sulfur'
        },
        time: 100
    }).id('gregification:immersivepetroleum/hydrotreater/sulfur_recovery');

    allthemods.custom({
        type: 'immersiveengineering:refinery',
        catalyst: { item: 'minecraft:redstone' },
        energy: 240,
        input0: { amount: 5, tag: 'forge:benzene' },
        input1: { amount: 5, tag: 'forge:lpg' },
        result: { amount: 10, fluid: 'gtceu:creosote' }
    }).id('gregification:immersivepetroleum/refinery/phenol');

    allthemods.custom({
        type: 'immersiveengineering:refinery',
        catalyst: { tag: 'forge:plates/constantan' },
        energy: 120,
        input0: { amount: 15, tag: 'forge:lpg' },
        result: {
            amount: 15,
            fluid: 'immersiveengineering:acetaldehyde'
        }
    }).id('gregification:immersivepetroleum/refinery/acetaldehyde');
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
