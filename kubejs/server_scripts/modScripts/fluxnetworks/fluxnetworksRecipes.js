// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.recipes.gtceu.assembler('gregification:fluxnetworks/flux_core')
        .itemInputs([
            '4x fluxnetworks:flux_dust',
            '2x redstone_arsenal:flux_gem',
            '2x #gtceu:wires/double/bismuth_strontium_calcium_copper_oxide',
            '4x #forge:plates/refined_obsidian',
            'powah:ender_core'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('2x fluxnetworks:flux_core')
        .duration(400)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:fluxnetworks/flux_casing')
        .itemInputs([
            'gtceu:zpm_machine_casing',
            'gtceu:zpm_field_generator',
            '#forge:frames/enderium',
            '4x #forge:plates/draconium_awakened',
            '4x #forge:plates/gadolinium',
            '4x #gtceu:wires/double/bismuth_strontium_calcium_copper_oxide',
            '4x #forge:rods/hop_graphite',
            '4x #forge:screws/end_steel',
            'bloodmagic:etherealslate'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 576')
        .itemOutputs('gtceu:flux_casing')
        .duration(800)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:fluxnetworks/flux_controller')
        .itemInputs([
            'gtceu:flux_casing',
            '4x fluxnetworks:flux_core',
            '2x gtceu:betavoltaic_microcell',
            '4x #gtceu:wires/octal/bismuth_strontium_calcium_copper_oxide',
            '2x #gtceu:circuits/zpm',
            'gtceu:computer_monitor_cover',
            '4x #forge:plates/draconium_awakened',
            '4x #forge:plates/gadolinium',
            '#forge:frames/hop_graphite'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('fluxnetworks:flux_controller')
        .duration(600)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:fluxnetworks/flux_plug')
        .itemInputs([
            'gtceu:flux_casing',
            '2x fluxnetworks:flux_core',
            'gtceu:betavoltaic_microcell',
            '4x #gtceu:wires/quadruple/bismuth_strontium_calcium_copper_oxide',
            'gtceu:zpm_sensor',
            '2x powah:capacitor_nitro',
            '4x #forge:rods/gadolinium',
            '4x #forge:screws/draconium_awakened'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('fluxnetworks:flux_plug')
        .duration(300)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:fluxnetworks/flux_point')
        .itemInputs([
            'gtceu:flux_casing',
            '2x fluxnetworks:flux_core',
            'gtceu:betavoltaic_microcell',
            '4x #gtceu:wires/quadruple/bismuth_strontium_calcium_copper_oxide',
            'gtceu:zpm_emitter',
            '2x powah:capacitor_nitro',
            '4x #forge:rods/gadolinium',
            '4x #forge:screws/draconium_awakened'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('fluxnetworks:flux_point')
        .duration(300)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:fluxnetworks/basic_flux_storage')
        .itemInputs([
            'gtceu:flux_casing',
            '4x fluxnetworks:flux_core',
            'gtceu:betavoltaic_microcell',
            '4x #gtceu:wires/quadruple/bismuth_strontium_calcium_copper_oxide',
            '2x #gtceu:batteries/zpm',
            '4x botania:bifrost_perm'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('fluxnetworks:basic_flux_storage')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:fluxnetworks/flux_configurator')
        .itemInputs([
            'fluxnetworks:flux_core',
            'gtceu:betavoltaic_microcell',
            '2x redstone_arsenal:flux_ingot',
            'gtceu:zpm_sensor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('fluxnetworks:flux_configurator')
        .duration(200)
        .EUt(ZPM);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
