// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const consoleDuration = 200
    const consoleEut = MV

    const voidAnchorDuration = 300
    const voidAnchorEut = IV

    const quantumTunnelDuration = 200
    const quantumTunnelEut = ZPM
    const quantumGlassDuration = 100

    const photomultiplierDuration = 400
    const photomultiplierEut = UV

    allthemods.recipes.gtceu.assembler('gregification:casings/console_screen_casing')
        .itemInputs(
            '2x gtceu:solid_machine_casing',
            '2x #gtceu:circuits/mv',
            '2x #forge:glass_panes',
            '2x #forge:plates/aluminum',
            '4x #forge:screws/steel'
        )
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('4x gtceu:console_screen_casing')
        .duration(consoleDuration)
        .EUt(consoleEut)

    allthemods.recipes.gtceu.assembler('gregification:casings/console_key_casing')
        .itemInputs(
            '2x gtceu:solid_machine_casing',
            '#gtceu:circuits/mv',
            '8x #minecraft:buttons',
            '2x #forge:plates/aluminum',
            '4x #forge:screws/steel'
        )
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('4x gtceu:console_key_casing')
        .duration(consoleDuration)
        .EUt(consoleEut)

    allthemods.recipes.gtceu.assembler('gregification:casings/tape_reel_casing')
        .itemInputs(
            '2x gtceu:solid_machine_casing',
            '#gtceu:circuits/mv',
            '2x gtceu:mv_electric_motor',
            '8x #forge:foils/copper',
            '2x #forge:rings/steel'
        )
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('2x gtceu:tape_reel_casing')
        .duration(consoleDuration)
        .EUt(consoleEut)

    allthemods.recipes.gtceu.assembler('gregification:casings/void_anchor_casing')
        .itemInputs(
            '2x gtceu:robust_machine_casing',
            '2x #gtceu:circuits/iv',
            'gtceu:iv_emitter',
            '4x #forge:plates/tungsten_steel',
            '4x #forge:dusts/ender_pearl',
            '2x minecraft:crying_obsidian'
        )
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('4x gtceu:void_anchor_casing')
        .duration(voidAnchorDuration)
        .EUt(voidAnchorEut)

    allthemods.recipes.gtceu.assembler('gregification:casings/quantum_tunnel_casing')
        .itemInputs(
            'gtceu:star_pipe_casing',
            '2x #gtceu:circuits/zpm',
            'gtceu:zpm_field_generator',
            '4x #forge:plates/naquadah_alloy'
        )
        .inputFluids('advanced_ae:quantum_infusion_source 500')
        .itemOutputs('gtceu:quantum_tunnel_casing')
        .duration(quantumTunnelDuration)
        .EUt(quantumTunnelEut)

    allthemods.recipes.gtceu.assembler('gregification:casings/quantum_tunnel_glass')
        .itemInputs(
            'gtceu:quantum_tunnel_casing',
            'gtceu:fusion_glass'
        )
        .itemOutputs('gtceu:quantum_tunnel_glass')
        .duration(quantumGlassDuration)
        .EUt(quantumTunnelEut)

    allthemods.recipes.gtceu.assembler('gregification:casings/photomultiplier_casing')
        .itemInputs(
            '4x gtceu:gadolinium_casing',
            '#gtceu:circuits/uv',
            'gtceu:uv_sensor',
            '4x gtceu:fusion_glass',
            '8x #forge:foils/gold'
        )
        .inputFluids('#forge:xenon 1000')
        .itemOutputs('8x gtceu:photomultiplier_casing')
        .duration(photomultiplierDuration)
        .EUt(photomultiplierEut)

    allthemods.shaped('gtceu:hydraulic_casing', [
        'PIP',
        'RBR',
        'PIP'
    ], {
        P: '#forge:plates/steel',
        I: 'gtceu:steel_normal_fluid_pipe',
        R: '#forge:rods/steel',
        B: 'gtceu:hydraulic_fluid_bucket'
    }).id('gregification:casings/hydraulic_casing')
})
