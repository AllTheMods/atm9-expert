// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.shaped('ae2additions:me_wireless_transceiver', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/naquadah_alloy',
        T: 'gtceu:zpm_emitter',
        S: 'gtceu:betavoltaic_microcell',
        N: 'gtceu:dimensional_casing',
        B: 'ae2:wireless_receiver'
    }).id('gregification:ae2additions/blocks/wireless_transceiver')

    allthemods.recipes.gtceu.canner('gregification:ae2additions/cells/super/1024k-housing')
        .itemInputs([
            'ae2additions:super_cell_housing',
            'ae2additions:super_cell_component_1024k'
        ])
        .itemOutputs('ae2additions:super_cell_1024k')
        .duration(100)
        .EUt(LuV);

    allthemods.recipes.gtceu.canner('gregification:ae2additions/cells/super/16k-housing')
        .itemInputs([
            'ae2additions:super_cell_housing',
            'ae2additions:super_cell_component_16k'
        ])
        .itemOutputs('ae2additions:super_cell_16k')
        .duration(100)
        .EUt(HV);

    allthemods.recipes.gtceu.canner('gregification:ae2additions/cells/super/16m-housing')
        .itemInputs([
            'ae2additions:super_cell_housing',
            'ae2additions:super_cell_component_16m'
        ])
        .itemOutputs('ae2additions:super_cell_16m')
        .duration(100)
        .EUt(UV);

    allthemods.recipes.gtceu.canner('gregification:ae2additions/cells/super/1k-housing')
        .itemInputs([
            'ae2additions:super_cell_housing',
            'ae2additions:super_cell_component_1k'
        ])
        .itemOutputs('ae2additions:super_cell_1k')
        .duration(100)
        .EUt(HV);

    allthemods.recipes.gtceu.canner('gregification:ae2additions/cells/super/256k-housing')
        .itemInputs([
            'ae2additions:super_cell_housing',
            'ae2additions:super_cell_component_256k'
        ])
        .itemOutputs('ae2additions:super_cell_256k')
        .duration(100)
        .EUt(IV);

    allthemods.recipes.gtceu.canner('gregification:ae2additions/cells/super/4096k-housing')
        .itemInputs([
            'ae2additions:super_cell_housing',
            'ae2additions:super_cell_component_4096k'
        ])
        .itemOutputs('ae2additions:super_cell_4096k')
        .duration(100)
        .EUt(ZPM);

    allthemods.recipes.gtceu.canner('gregification:ae2additions/cells/super/4k-housing')
        .itemInputs([
            'ae2additions:super_cell_housing',
            'ae2additions:super_cell_component_4k'
        ])
        .itemOutputs('ae2additions:super_cell_4k')
        .duration(100)
        .EUt(HV);

    allthemods.recipes.gtceu.canner('gregification:ae2additions/cells/super/64k-housing')
        .itemInputs([
            'ae2additions:super_cell_housing',
            'ae2additions:super_cell_component_64k'
        ])
        .itemOutputs('ae2additions:super_cell_64k')
        .duration(100)
        .EUt(EV);

    allthemods.recipes.gtceu.canner('gregification:ae2additions/cells/super/65m-housing')
        .itemInputs([
            'ae2additions:super_cell_housing',
            'ae2additions:super_cell_component_65m'
        ])
        .itemOutputs('ae2additions:super_cell_65m')
        .duration(100)
        .EUt(UHV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2additions/components/super/1024k')
        .itemInputs([
            '7x megacells:cell_component_1m',
            '2x #forge:plates/diamond',
            'megacells:accumulation_processor',
            '#gtceu:circuits/luv',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2additions:super_cell_component_1024k')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2additions/components/super/1024k_upgrade')
        .itemInputs([
            '3x ae2additions:super_cell_component_256k',
            '6x #forge:plates/diamond',
            'megacells:accumulation_processor',
            '#gtceu:circuits/luv',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2additions:super_cell_component_1024k')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2additions/components/super/16k')
        .itemInputs([
            '7x ae2:cell_component_16k',
            '2x #forge:plates/diamond',
            'ae2:calculation_processor',
            '#gtceu:circuits/hv',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2additions:super_cell_component_16k')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2additions/components/super/16k_upgrade')
        .itemInputs([
            '3x ae2additions:super_cell_component_4k',
            '6x #forge:plates/diamond',
            'ae2:calculation_processor',
            '#gtceu:circuits/hv',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2additions:super_cell_component_16k')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2additions/components/super/16m')
        .itemInputs([
            '7x megacells:cell_component_16m',
            '2x #forge:plates/diamond',
            'megacells:accumulation_processor',
            '#gtceu:circuits/uv',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2additions:super_cell_component_16m')
        .duration(200)
        .EUt(UV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2additions/components/super/16m_upgrade')
        .itemInputs([
            '3x ae2additions:super_cell_component_4096k',
            '6x #forge:plates/diamond',
            'megacells:accumulation_processor',
            '#gtceu:circuits/uv',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2additions:super_cell_component_16m')
        .duration(200)
        .EUt(UV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2additions/components/super/1k')
        .itemInputs([
            '7x ae2:cell_component_1k',
            '2x #forge:plates/diamond',
            'ae2:calculation_processor',
            '#gtceu:circuits/hv',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2additions:super_cell_component_1k')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2additions/components/super/256k')
        .itemInputs([
            '7x ae2:cell_component_256k',
            '2x #forge:plates/diamond',
            'ae2:calculation_processor',
            '#gtceu:circuits/iv',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2additions:super_cell_component_256k')
        .duration(200)
        .EUt(IV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2additions/components/super/256k_upgrade')
        .itemInputs([
            '3x ae2additions:super_cell_component_64k',
            '6x #forge:plates/diamond',
            'ae2:calculation_processor',
            '#gtceu:circuits/iv',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2additions:super_cell_component_256k')
        .duration(200)
        .EUt(IV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2additions/components/super/4096k')
        .itemInputs([
            '7x megacells:cell_component_4m',
            '2x #forge:plates/diamond',
            'megacells:accumulation_processor',
            '#gtceu:circuits/zpm',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2additions:super_cell_component_4096k')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2additions/components/super/4096k_upgrade')
        .itemInputs([
            '3x ae2additions:super_cell_component_1024k',
            '6x #forge:plates/diamond',
            'megacells:accumulation_processor',
            '#gtceu:circuits/zpm',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2additions:super_cell_component_4096k')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2additions/components/super/4k')
        .itemInputs([
            '7x ae2:cell_component_4k',
            '2x #forge:plates/diamond',
            'ae2:calculation_processor',
            '#gtceu:circuits/hv',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2additions:super_cell_component_4k')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2additions/components/super/4k_upgrade')
        .itemInputs([
            '3x ae2additions:super_cell_component_1k',
            '6x #forge:plates/diamond',
            'ae2:calculation_processor',
            '#gtceu:circuits/hv',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2additions:super_cell_component_4k')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2additions/components/super/64k')
        .itemInputs([
            '7x ae2:cell_component_64k',
            '2x #forge:plates/diamond',
            'ae2:calculation_processor',
            '#gtceu:circuits/ev',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2additions:super_cell_component_64k')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2additions/components/super/64k_upgrade')
        .itemInputs([
            '3x ae2additions:super_cell_component_16k',
            '6x #forge:plates/diamond',
            'ae2:calculation_processor',
            '#gtceu:circuits/ev',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2additions:super_cell_component_64k')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2additions/components/super/65m')
        .itemInputs([
            '7x megacells:cell_component_64m',
            '2x #forge:plates/diamond',
            'megacells:accumulation_processor',
            '#gtceu:circuits/uhv',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2additions:super_cell_component_65m')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2additions/components/super/65m_upgrade')
        .itemInputs([
            '3x ae2additions:super_cell_component_16m',
            '6x #forge:plates/diamond',
            'megacells:accumulation_processor',
            '#gtceu:circuits/uhv',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2additions:super_cell_component_65m')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:ae2additions/super_cell_housing')
        .itemInputs([
            '2x ae2:quartz_vibrant_glass',
            '3x #forge:plates/diamond',
            '2x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2additions:super_cell_housing')
        .duration(200)
        .EUt(HV);
})
