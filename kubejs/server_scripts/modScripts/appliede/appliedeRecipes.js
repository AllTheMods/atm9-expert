// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.recipes.gtceu.assembler('gregification:appliede/ae2wtlib/wireless_transmutation_terminal')
        .itemInputs([
            'appliede:transmutation_terminal',
            'ae2:wireless_receiver',
            '2x gtceu:betavoltaic_microcell',
            '2x #forge:plates/dark_matter',
            '#gtceu:circuits/uv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('appliede:wireless_transmutation_terminal')
        .duration(400)
        .EUt(UV);

    allthemods.recipes.gtceu.assembler('gregification:appliede/emc_export_bus')
        .itemInputs([
            'ae2:export_bus',
            'projecte:transmutation_tablet',
            'gtceu:uv_emitter',
            '2x #forge:plates/dark_matter'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('appliede:emc_export_bus')
        .duration(400)
        .EUt(UV);

    allthemods.recipes.gtceu.assembler('gregification:appliede/emc_import_bus')
        .itemInputs([
            'ae2:import_bus',
            'projecte:transmutation_tablet',
            'gtceu:uv_sensor',
            '2x #forge:plates/dark_matter'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('appliede:emc_import_bus')
        .duration(400)
        .EUt(UV);

    allthemods.shaped('appliede:emc_interface', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/dark_matter',
        T: 'gtceu:uv_field_generator',
        S: 'projecte:transmutation_tablet',
        N: 'gtceu:network_casing',
        B: '#ae2:interface'
    }).id('gregification:appliede/emc_interface')

    allthemods.shaped('appliede:emc_module', [
        'PFP',
        'SNS',
        'PBP'
    ], {
        P: 'projecte:dark_matter_block',
        F: 'gtceu:uv_field_generator',
        S: 'projecte:red_matter_block',
        N: 'projecte:transmutation_tablet',
        B: 'ae2:singularity'
    }).id('gregification:appliede/emc_module')

    allthemods.recipes.gtceu.assembler('gregification:appliede/learning_card')
        .itemInputs([
            'ae2:advanced_card',
            'projecte:transmutation_tablet',
            'gtceu:uv_sensor',
            '#forge:plates/red_matter'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('appliede:learning_card')
        .duration(200)
        .EUt(UV);

    allthemods.recipes.gtceu.assembler('gregification:appliede/transmutation_terminal')
        .itemInputs([
            'ae2:terminal',
            'projecte:transmutation_tablet',
            'ae2:singularity',
            'projecte:red_matter_block',
            'gtceu:uv_field_generator'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('appliede:transmutation_terminal')
        .duration(400)
        .EUt(UV);
})
