// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const dynamoDuration = 200
    const dynamo4aDuration = 300
    const dynamo16aDuration = 400

    const dynamoFlux = '#forge:redstone 576'
    const dynamo4aFlux = '#forge:redstone 1152'
    const dynamo16aFlux = '#forge:redstone 2304'

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/lv')
        .itemInputs(
            'gtceu:lv_energy_output_hatch',
            '2x #gtceu:batteries/lv',
            '2x #gtceu:circuits/lv',
            '2x gtceu:copper_double_cable',
            '2x gtceu:lv_voltage_coil'
        )
        .inputFluids(dynamoFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_lv')
        .duration(dynamoDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/4a_lv')
        .itemInputs(
            '2x gtceu:fe_dynamo_hatch_lv',
            '4x #gtceu:batteries/lv',
            '2x #gtceu:circuits/lv',
            '2x gtceu:copper_quadruple_cable',
            '4x gtceu:lv_voltage_coil'
        )
        .inputFluids(dynamo4aFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_4a_lv')
        .duration(dynamo4aDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/16a_lv')
        .itemInputs(
            '2x gtceu:fe_dynamo_hatch_4a_lv',
            '8x #gtceu:batteries/lv',
            '4x #gtceu:circuits/lv',
            '2x gtceu:copper_hex_cable',
            '8x gtceu:lv_voltage_coil'
        )
        .inputFluids(dynamo16aFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_16a_lv')
        .duration(dynamo16aDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/mv')
        .itemInputs(
            'gtceu:mv_energy_output_hatch',
            '2x powah:capacitor_basic_large',
            '2x #gtceu:circuits/mv',
            '2x gtceu:cupronickel_double_cable',
            '2x gtceu:mv_voltage_coil'
        )
        .inputFluids(dynamoFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_mv')
        .duration(dynamoDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/4a_mv')
        .itemInputs(
            '2x gtceu:fe_dynamo_hatch_mv',
            '4x powah:capacitor_basic_large',
            '2x #gtceu:circuits/mv',
            '2x gtceu:cupronickel_quadruple_cable',
            '4x gtceu:mv_voltage_coil'
        )
        .inputFluids(dynamo4aFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_4a_mv')
        .duration(dynamo4aDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/16a_mv')
        .itemInputs(
            '2x gtceu:fe_dynamo_hatch_4a_mv',
            '8x powah:capacitor_basic_large',
            '4x #gtceu:circuits/mv',
            '2x gtceu:cupronickel_hex_cable',
            '8x gtceu:mv_voltage_coil'
        )
        .inputFluids(dynamo16aFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_16a_mv')
        .duration(dynamo16aDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/hv')
        .itemInputs(
            'gtceu:hv_energy_output_hatch',
            '2x powah:capacitor_hardened',
            '2x #gtceu:circuits/hv',
            '2x gtceu:kanthal_double_cable',
            '2x gtceu:hv_voltage_coil'
        )
        .inputFluids(dynamoFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_hv')
        .duration(dynamoDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/4a_hv')
        .itemInputs(
            '2x gtceu:fe_dynamo_hatch_hv',
            '4x powah:capacitor_hardened',
            '2x #gtceu:circuits/hv',
            '2x gtceu:kanthal_quadruple_cable',
            '4x gtceu:hv_voltage_coil'
        )
        .inputFluids(dynamo4aFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_4a_hv')
        .duration(dynamo4aDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/16a_hv')
        .itemInputs(
            '2x gtceu:fe_dynamo_hatch_4a_hv',
            '8x powah:capacitor_hardened',
            '4x #gtceu:circuits/hv',
            '2x gtceu:kanthal_hex_cable',
            '8x gtceu:hv_voltage_coil'
        )
        .inputFluids(dynamo16aFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_16a_hv')
        .duration(dynamo16aDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/ev')
        .itemInputs(
            'gtceu:ev_energy_output_hatch',
            '2x powah:capacitor_blazing',
            '2x #gtceu:circuits/ev',
            '2x gtceu:nichrome_double_cable',
            '2x gtceu:ev_voltage_coil'
        )
        .inputFluids(dynamoFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_ev')
        .duration(dynamoDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/4a_ev')
        .itemInputs(
            '2x gtceu:fe_dynamo_hatch_ev',
            '4x powah:capacitor_blazing',
            '2x #gtceu:circuits/ev',
            '2x gtceu:nichrome_quadruple_cable',
            '4x gtceu:ev_voltage_coil'
        )
        .inputFluids(dynamo4aFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_4a_ev')
        .duration(dynamo4aDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/16a_ev')
        .itemInputs(
            '2x gtceu:fe_dynamo_hatch_4a_ev',
            '8x powah:capacitor_blazing',
            '4x #gtceu:circuits/ev',
            '2x gtceu:nichrome_hex_cable',
            '8x gtceu:ev_voltage_coil'
        )
        .inputFluids(dynamo16aFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_16a_ev')
        .duration(dynamo16aDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/iv')
        .itemInputs(
            'gtceu:iv_energy_output_hatch',
            '2x powah:capacitor_niotic',
            '2x #gtceu:circuits/iv',
            '2x gtceu:rtm_alloy_double_cable',
            '2x gtceu:iv_voltage_coil'
        )
        .inputFluids(dynamoFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_iv')
        .duration(dynamoDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/4a_iv')
        .itemInputs(
            '2x gtceu:fe_dynamo_hatch_iv',
            '4x powah:capacitor_niotic',
            '2x #gtceu:circuits/iv',
            '2x gtceu:rtm_alloy_quadruple_cable',
            '4x gtceu:iv_voltage_coil'
        )
        .inputFluids(dynamo4aFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_4a_iv')
        .duration(dynamo4aDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/16a_iv')
        .itemInputs(
            '2x gtceu:fe_dynamo_hatch_4a_iv',
            '8x powah:capacitor_niotic',
            '4x #gtceu:circuits/iv',
            '2x gtceu:rtm_alloy_hex_cable',
            '8x gtceu:iv_voltage_coil'
        )
        .inputFluids(dynamo16aFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_16a_iv')
        .duration(dynamo16aDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/luv')
        .itemInputs(
            'gtceu:luv_energy_output_hatch',
            '2x powah:capacitor_spirited',
            '2x #gtceu:circuits/luv',
            '2x gtceu:hssg_double_cable',
            '2x gtceu:luv_voltage_coil'
        )
        .inputFluids(dynamoFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_luv')
        .duration(dynamoDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/4a_luv')
        .itemInputs(
            '2x gtceu:fe_dynamo_hatch_luv',
            '4x powah:capacitor_spirited',
            '2x #gtceu:circuits/luv',
            '2x gtceu:hssg_quadruple_cable',
            '4x gtceu:luv_voltage_coil'
        )
        .inputFluids(dynamo4aFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_4a_luv')
        .duration(dynamo4aDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/16a_luv')
        .itemInputs(
            '2x gtceu:fe_dynamo_hatch_4a_luv',
            '8x powah:capacitor_spirited',
            '4x #gtceu:circuits/luv',
            '2x gtceu:hssg_hex_cable',
            '8x gtceu:luv_voltage_coil'
        )
        .inputFluids(dynamo16aFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_16a_luv')
        .duration(dynamo16aDuration)
        .EUt(LuV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/zpm')
        .itemInputs(
            'gtceu:zpm_energy_output_hatch',
            '2x powah:capacitor_nitro',
            '2x #gtceu:circuits/zpm',
            '2x gtceu:naquadah_double_cable',
            '2x gtceu:zpm_voltage_coil'
        )
        .inputFluids(dynamoFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_zpm')
        .duration(dynamoDuration)
        .EUt(ZPM)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/4a_zpm')
        .itemInputs(
            '2x gtceu:fe_dynamo_hatch_zpm',
            '4x powah:capacitor_nitro',
            '2x #gtceu:circuits/zpm',
            '2x gtceu:naquadah_quadruple_cable',
            '4x gtceu:zpm_voltage_coil'
        )
        .inputFluids(dynamo4aFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_4a_zpm')
        .duration(dynamo4aDuration)
        .EUt(ZPM)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/16a_zpm')
        .itemInputs(
            '2x gtceu:fe_dynamo_hatch_4a_zpm',
            '8x powah:capacitor_nitro',
            '4x #gtceu:circuits/zpm',
            '2x gtceu:naquadah_hex_cable',
            '8x gtceu:zpm_voltage_coil'
        )
        .inputFluids(dynamo16aFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_16a_zpm')
        .duration(dynamo16aDuration)
        .EUt(ZPM)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/uv')
        .itemInputs(
            'gtceu:uv_energy_output_hatch',
            '2x fluxnetworks:flux_core',
            '2x #gtceu:circuits/uv',
            '2x gtceu:naquadah_alloy_double_cable',
            '2x gtceu:uv_voltage_coil'
        )
        .inputFluids(dynamoFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_uv')
        .duration(dynamoDuration)
        .EUt(UV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/4a_uv')
        .itemInputs(
            '2x gtceu:fe_dynamo_hatch_uv',
            '4x fluxnetworks:flux_core',
            '2x #gtceu:circuits/uv',
            '2x gtceu:naquadah_alloy_quadruple_cable',
            '4x gtceu:uv_voltage_coil'
        )
        .inputFluids(dynamo4aFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_4a_uv')
        .duration(dynamo4aDuration)
        .EUt(UV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/16a_uv')
        .itemInputs(
            '2x gtceu:fe_dynamo_hatch_4a_uv',
            '8x fluxnetworks:flux_core',
            '4x #gtceu:circuits/uv',
            '2x gtceu:naquadah_alloy_hex_cable',
            '8x gtceu:uv_voltage_coil'
        )
        .inputFluids(dynamo16aFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_16a_uv')
        .duration(dynamo16aDuration)
        .EUt(UV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/uhv')
        .itemInputs(
            'gtceu:uhv_energy_output_hatch',
            '4x fluxnetworks:flux_core',
            '2x #gtceu:circuits/uhv',
            '2x gtceu:gaia_double_cable',
            '2x gtceu:uhv_voltage_coil'
        )
        .inputFluids(dynamoFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_uhv')
        .duration(dynamoDuration)
        .EUt(UHV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/4a_uhv')
        .itemInputs(
            '2x gtceu:fe_dynamo_hatch_uhv',
            '8x fluxnetworks:flux_core',
            '2x #gtceu:circuits/uhv',
            '2x gtceu:gaia_quadruple_cable',
            '4x gtceu:uhv_voltage_coil'
        )
        .inputFluids(dynamo4aFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_4a_uhv')
        .duration(dynamo4aDuration)
        .EUt(UHV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/16a_uhv')
        .itemInputs(
            '2x gtceu:fe_dynamo_hatch_4a_uhv',
            '16x fluxnetworks:flux_core',
            '4x #gtceu:circuits/uhv',
            '2x gtceu:gaia_hex_cable',
            '8x gtceu:uhv_voltage_coil'
        )
        .inputFluids(dynamo16aFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_16a_uhv')
        .duration(dynamo16aDuration)
        .EUt(UHV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/uev')
        .itemInputs(
            'gtceu:uev_energy_output_hatch',
            '8x fluxnetworks:flux_core',
            '2x #gtceu:circuits/uev',
            '2x gtceu:etrium_double_cable',
            '2x gtceu:uev_voltage_coil'
        )
        .inputFluids(dynamoFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_uev')
        .duration(dynamoDuration)
        .EUt(UEV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/4a_uev')
        .itemInputs(
            '2x gtceu:fe_dynamo_hatch_uev',
            '16x fluxnetworks:flux_core',
            '2x #gtceu:circuits/uev',
            '2x gtceu:etrium_quadruple_cable',
            '4x gtceu:uev_voltage_coil'
        )
        .inputFluids(dynamo4aFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_4a_uev')
        .duration(dynamo4aDuration)
        .EUt(UEV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/16a_uev')
        .itemInputs(
            '2x gtceu:fe_dynamo_hatch_4a_uev',
            '32x fluxnetworks:flux_core',
            '4x #gtceu:circuits/uev',
            '2x gtceu:etrium_hex_cable',
            '8x gtceu:uev_voltage_coil'
        )
        .inputFluids(dynamo16aFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_16a_uev')
        .duration(dynamo16aDuration)
        .EUt(UEV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/uiv')
        .itemInputs(
            'gtceu:uiv_energy_output_hatch',
            '16x fluxnetworks:flux_core',
            '2x #gtceu:circuits/uiv',
            '2x gtceu:tenebrium_double_cable',
            '2x gtceu:uiv_voltage_coil'
        )
        .inputFluids(dynamoFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_uiv')
        .duration(dynamoDuration)
        .EUt(UIV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/4a_uiv')
        .itemInputs(
            '2x gtceu:fe_dynamo_hatch_uiv',
            '32x fluxnetworks:flux_core',
            '2x #gtceu:circuits/uiv',
            '2x gtceu:tenebrium_quadruple_cable',
            '4x gtceu:uiv_voltage_coil'
        )
        .inputFluids(dynamo4aFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_4a_uiv')
        .duration(dynamo4aDuration)
        .EUt(UIV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/16a_uiv')
        .itemInputs(
            '2x gtceu:fe_dynamo_hatch_4a_uiv',
            '64x fluxnetworks:flux_core',
            '4x #gtceu:circuits/uiv',
            '2x gtceu:tenebrium_hex_cable',
            '8x gtceu:uiv_voltage_coil'
        )
        .inputFluids(dynamo16aFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_16a_uiv')
        .duration(dynamo16aDuration)
        .EUt(UIV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/uxv')
        .itemInputs(
            'gtceu:uxv_energy_output_hatch',
            '32x fluxnetworks:flux_core',
            '2x #gtceu:circuits/uxv',
            '2x gtceu:infinity_double_cable',
            '2x gtceu:uxv_voltage_coil'
        )
        .inputFluids(dynamoFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_uxv')
        .duration(dynamoDuration)
        .EUt(UXV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/4a_uxv')
        .itemInputs(
            '2x gtceu:fe_dynamo_hatch_uxv',
            '48x fluxnetworks:flux_core',
            '2x #gtceu:circuits/uxv',
            '2x gtceu:infinity_quadruple_cable',
            '4x gtceu:uxv_voltage_coil'
        )
        .inputFluids(dynamo4aFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_4a_uxv')
        .duration(dynamo4aDuration)
        .EUt(UXV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/16a_uxv')
        .itemInputs(
            '2x gtceu:fe_dynamo_hatch_4a_uxv',
            '64x fluxnetworks:flux_core',
            '4x #gtceu:circuits/uxv',
            '2x gtceu:infinity_hex_cable',
            '8x gtceu:uxv_voltage_coil'
        )
        .inputFluids(dynamo16aFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_16a_uxv')
        .duration(dynamo16aDuration)
        .EUt(UXV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/opv')
        .itemInputs(
            'gtceu:opv_energy_output_hatch',
            '64x fluxnetworks:flux_core',
            '2x #gtceu:circuits/opv',
            '2x gtceu:dark_matter_double_cable',
            '2x gtceu:opv_voltage_coil'
        )
        .inputFluids(dynamoFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_opv')
        .duration(dynamoDuration)
        .EUt(OpV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/4a_opv')
        .itemInputs(
            '2x gtceu:fe_dynamo_hatch_opv',
            '64x fluxnetworks:flux_core',
            '2x #gtceu:circuits/opv',
            '2x gtceu:dark_matter_quadruple_cable',
            '4x gtceu:opv_voltage_coil'
        )
        .inputFluids(dynamo4aFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_4a_opv')
        .duration(dynamo4aDuration)
        .EUt(OpV)

    allthemods.recipes.gtceu.assembler('gregification:fe_dynamo/16a_opv')
        .itemInputs(
            '2x gtceu:fe_dynamo_hatch_4a_opv',
            '64x fluxnetworks:flux_core',
            '4x #gtceu:circuits/opv',
            '2x gtceu:dark_matter_hex_cable',
            '8x gtceu:opv_voltage_coil'
        )
        .inputFluids(dynamo16aFlux)
        .itemOutputs('gtceu:fe_dynamo_hatch_16a_opv')
        .duration(dynamo16aDuration)
        .EUt(OpV)
})
