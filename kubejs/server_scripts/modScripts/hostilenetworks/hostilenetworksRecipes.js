// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const matrixDuration = 200;
    const machineDuration = 600;
    const nodeDuration = 1200;

    allthemods.recipes.gtceu.assembler('gregification:hostilenetworks/prediction_matrix')
        .itemInputs([
            '2x #forge:plates/soularium',
            '2x gtceu:tempered_glass',
            '4x #forge:fine_wires/gold',
            '#gtceu:circuits/lv',
            '2x #forge:plates/menril',
            'bloodmagic:blankslate'
        ])
        .inputFluids('#forge:experience 1000')
        .itemOutputs('64x hostilenetworks:prediction_matrix')
        .duration(matrixDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:hostilenetworks/blank_data_model')
        .itemInputs([
            '4x #forge:plates/conductive_alloy',
            '3x #forge:fine_wires/gold',
            '#gtceu:circuits/mv',
            'integrateddynamics:variable'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('hostilenetworks:blank_data_model')
        .duration(matrixDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:hostilenetworks/xenomorphic_data_frame')
        .itemInputs([
            'gtceu:hv_machine_casing',
            '4x #forge:plates/dark_steel',
            '2x #forge:rods/soularium',
            '4x #forge:screws/manasteel',
            'gtceu:data_stick',
            '#forge:frames/compressed_iron'
        ])
        .inputFluids('#forge:blood 1000')
        .itemOutputs('gtceu:xenomorphic_data_frame')
        .duration(machineDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:hostilenetworks/deep_learner')
        .itemInputs([
            'gtceu:apex_matrix',
            '2x #gtceu:wires/double/bismuth_strontium_calcium_copper_oxide',
            'gtceu:betavoltaic_microcell',
            'gtceu:zpm_sensor',
            '#gtceu:circuits/zpm',
            'gtceu:computer_monitor_cover',
            '4x #forge:plates/dark_steel',
            '4x #forge:foils/cadmium_selenide'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('hostilenetworks:deep_learner')
        .duration(machineDuration)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:hostilenetworks/sim_chamber')
        .itemInputs([
            'gtceu:xenomorphic_data_frame',
            'gtceu:cortex_matrix',
            '4x #gtceu:wires/octal/bismuth_strontium_calcium_copper_oxide',
            '#gtceu:circuits/zpm',
            '4x #forge:plates/naquadah_alloy',
            '4x #forge:plates/elementium',
            '8x #forge:screws/soularium',
            '#forge:frames/hellforged'
        ])
        .inputFluids('#forge:polybenzimidazole 144')
        .itemOutputs('2x hostilenetworks:sim_chamber')
        .duration(machineDuration)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:hostilenetworks/loot_fabricator')
        .itemInputs([
            'gtceu:xenomorphic_data_frame',
            'gtceu:apex_matrix',
            '4x #gtceu:wires/quadruple/bismuth_strontium_calcium_copper_oxide',
            '2x gtceu:zpm_robot_arm',
            '2x #gtceu:circuits/zpm',
            '4x #forge:plates/eclipsealloy',
            '8x #forge:screws/compressed_iron',
            '#forge:frames/iesnium'
        ])
        .inputFluids('#forge:polybenzimidazole 288')
        .itemOutputs('hostilenetworks:loot_fabricator')
        .duration(machineDuration)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:hostilenetworks/neural_node')
        .itemInputs([
            'gtceu:zpm_machine_hull',
            '4x gtceu:zpm_field_generator',
            '4x #gtceu:wires/hex/bismuth_strontium_calcium_copper_oxide',
            '4x gtceu:apex_matrix',
            '4x #gtceu:circuits/zpm'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('gtceu:neural_node')
        .duration(nodeDuration)
        .EUt(ZPM);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
