// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.shaped('merequester:requester', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/vibrant_alloy',
        T: 'gtceu:ev_robot_arm',
        S: '#ae2:interface',
        N: 'gtceu:network_casing',
        B: 'gtceu:ev_sensor'
    }).id('gregification:merequester/requester')

    allthemods.recipes.gtceu.assembler('gregification:merequester/requester_terminal')
        .itemInputs([
            '#ae2:illuminated_panel',
            'merequester:requester',
            'gtceu:ev_sensor',
            'ae2:logic_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('merequester:requester_terminal')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:betterp2p/advanced_memory_card')
        .itemInputs([
            'ae2:memory_card',
            'ae2:network_tool',
            'gtceu:hv_emitter'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('betterp2p:advanced_memory_card')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:ae2insertexportcard/export_card')
        .itemInputs([
            'ae2:advanced_card',
            'ae2:export_bus',
            'gtceu:zpm_conveyor_module',
            'gtceu:betavoltaic_microcell',
            'ae2:calculation_processor',
            'ae2:engineering_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2insertexportcard:export_card')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:ae2insertexportcard/insert_card')
        .itemInputs([
            'ae2:advanced_card',
            'ae2:import_bus',
            'gtceu:zpm_conveyor_module',
            'gtceu:betavoltaic_microcell',
            'ae2:calculation_processor',
            'ae2:engineering_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2insertexportcard:insert_card')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:aeinfinitybooster/dimension_card')
        .itemInputs([
            '4x aeinfinitybooster:infinity_card',
            'gtceu:uv_emitter',
            '4x gtceu:betavoltaic_microcell',
            'gtceu:dimensional_casing',
            '4x #forge:plates/nether_star'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('aeinfinitybooster:dimension_card')
        .duration(600)
        .EUt(UV);

    allthemods.recipes.gtceu.assembler('gregification:aeinfinitybooster/infinity_card')
        .itemInputs([
            '8x ae2:wireless_booster',
            'gtceu:zpm_emitter',
            'gtceu:betavoltaic_microcell',
            '2x #forge:plates/netherite',
            '2x #forge:plates/enderium',
            '#forge:ingots/unobtainium'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('aeinfinitybooster:infinity_card')
        .duration(400)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:spatialtoolscmp/crafting_buffer')
        .itemInputs([
            '#ae2:pattern_provider',
            'ae2:cell_component_64k',
            'gtceu:ev_robot_arm',
            'ae2:crafting_card',
            'ae2:capacity_card',
            'ae2:speed_card'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('spatialtoolscmp:crafting_buffer')
        .duration(400)
        .EUt(EV);
})
