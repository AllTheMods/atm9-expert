// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.recipes.gtceu.assembler('gregification:ae2wtlib/magnet_card')
        .itemInputs([
            'ae2:advanced_card',
            'ae2:annihilation_plane',
            'gtceu:zpm_field_generator',
            'gtceu:betavoltaic_microcell'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2wtlib:magnet_card')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:ae2wtlib/pattern_access/wireless_pattern_access_terminal')
        .itemInputs([
            'ae2:wireless_receiver',
            'ae2:pattern_access_terminal',
            '2x gtceu:betavoltaic_microcell',
            '2x #forge:plates/naquadah_alloy',
            '#gtceu:circuits/zpm'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('ae2wtlib:wireless_pattern_access_terminal')
        .duration(400)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:ae2wtlib/pattern_encoding/upgrade_wireless_pattern_encoding_terminal')
        .itemInputs([
            'ae2:wireless_crafting_terminal',
            'gtceu:zpm_emitter',
            'ae2:engineering_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2wtlib:wireless_pattern_encoding_terminal')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:ae2wtlib/pattern_encoding/wireless_pattern_encoding_terminal')
        .itemInputs([
            'ae2:wireless_receiver',
            'ae2:pattern_encoding_terminal',
            '2x gtceu:betavoltaic_microcell',
            '2x #forge:plates/naquadah_alloy',
            '#gtceu:circuits/zpm'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('ae2wtlib:wireless_pattern_encoding_terminal')
        .duration(400)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:ae2wtlib/quantum_bridge_card')
        .itemInputs([
            'ae2:advanced_card',
            '2x ae2:fluix_pearl',
            'ae2:formation_core',
            'ae2:annihilation_core',
            '2x megacells:accumulation_processor',
            'gtceu:luv_field_generator'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('ae2wtlib:quantum_bridge_card')
        .duration(200)
        .EUt(LuV);
})
