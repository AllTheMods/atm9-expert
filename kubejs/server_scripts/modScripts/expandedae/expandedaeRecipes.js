// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/auto_complete_card')
        .itemInputs([
            'ae2:advanced_card',
            'ae2:crafting_card',
            'gtceu:iv_robot_arm'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('expandedae:auto_complete_card')
        .duration(200)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/exp_crafting_accelerator_128')
        .itemInputs([
            '2x expandedae:exp_crafting_accelerator_64',
            'gtceu:uv_electric_motor',
            'megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expandedae:exp_crafting_accelerator_128')
        .duration(200)
        .EUt(UV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/exp_crafting_accelerator_128k')
        .itemInputs([
            '2x expandedae:exp_crafting_accelerator_64k',
            'gtceu:uiv_electric_motor',
            'megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expandedae:exp_crafting_accelerator_128k')
        .duration(200)
        .EUt(UIV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/exp_crafting_accelerator_16')
        .itemInputs([
            '2x expandedae:exp_crafting_accelerator_8',
            'gtceu:zpm_electric_motor',
            'megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expandedae:exp_crafting_accelerator_16')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/exp_crafting_accelerator_16k')
        .itemInputs([
            '2x expandedae:exp_crafting_accelerator_8k',
            'gtceu:uev_electric_motor',
            'megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expandedae:exp_crafting_accelerator_16k')
        .duration(200)
        .EUt(UEV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/exp_crafting_accelerator_1k')
        .itemInputs([
            '2x expandedae:exp_crafting_accelerator_512',
            'gtceu:uhv_electric_motor',
            'megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expandedae:exp_crafting_accelerator_1k')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/exp_crafting_accelerator_1m')
        .itemInputs([
            '2x expandedae:exp_crafting_accelerator_512k',
            'gtceu:uiv_electric_motor',
            'megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expandedae:exp_crafting_accelerator_1m')
        .duration(200)
        .EUt(UIV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/exp_crafting_accelerator_2')
        .itemInputs([
            'megacells:mega_crafting_unit',
            '2x ae2:crafting_accelerator',
            'gtceu:luv_electric_motor',
            'megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expandedae:exp_crafting_accelerator_2')
        .circuit(2)
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/exp_crafting_accelerator_256')
        .itemInputs([
            '2x expandedae:exp_crafting_accelerator_128',
            'gtceu:uv_electric_motor',
            'megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expandedae:exp_crafting_accelerator_256')
        .duration(200)
        .EUt(UV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/exp_crafting_accelerator_256k')
        .itemInputs([
            '2x expandedae:exp_crafting_accelerator_128k',
            'gtceu:uiv_electric_motor',
            'megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expandedae:exp_crafting_accelerator_256k')
        .duration(200)
        .EUt(UIV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/exp_crafting_accelerator_2k')
        .itemInputs([
            '2x expandedae:exp_crafting_accelerator_1k',
            'gtceu:uhv_electric_motor',
            'megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expandedae:exp_crafting_accelerator_2k')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/exp_crafting_accelerator_32')
        .itemInputs([
            '2x expandedae:exp_crafting_accelerator_16',
            'gtceu:uv_electric_motor',
            'megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expandedae:exp_crafting_accelerator_32')
        .duration(200)
        .EUt(UV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/exp_crafting_accelerator_32k')
        .itemInputs([
            '2x expandedae:exp_crafting_accelerator_16k',
            'gtceu:uev_electric_motor',
            'megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expandedae:exp_crafting_accelerator_32k')
        .duration(200)
        .EUt(UEV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/exp_crafting_accelerator_4')
        .itemInputs([
            '2x expandedae:exp_crafting_accelerator_2',
            'gtceu:luv_electric_motor',
            'megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expandedae:exp_crafting_accelerator_4')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/exp_crafting_accelerator_4k')
        .itemInputs([
            '2x expandedae:exp_crafting_accelerator_2k',
            'gtceu:uhv_electric_motor',
            'megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expandedae:exp_crafting_accelerator_4k')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/exp_crafting_accelerator_512')
        .itemInputs([
            '2x expandedae:exp_crafting_accelerator_256',
            'gtceu:uhv_electric_motor',
            'megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expandedae:exp_crafting_accelerator_512')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/exp_crafting_accelerator_512k')
        .itemInputs([
            '2x expandedae:exp_crafting_accelerator_256k',
            'gtceu:uiv_electric_motor',
            'megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expandedae:exp_crafting_accelerator_512k')
        .duration(200)
        .EUt(UIV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/exp_crafting_accelerator_64')
        .itemInputs([
            '2x expandedae:exp_crafting_accelerator_32',
            'gtceu:uv_electric_motor',
            'megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expandedae:exp_crafting_accelerator_64')
        .duration(200)
        .EUt(UV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/exp_crafting_accelerator_64k')
        .itemInputs([
            '2x expandedae:exp_crafting_accelerator_32k',
            'gtceu:uev_electric_motor',
            'megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expandedae:exp_crafting_accelerator_64k')
        .duration(200)
        .EUt(UEV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/exp_crafting_accelerator_8')
        .itemInputs([
            'expandedae:exp_crafting_unit',
            '2x expandedae:exp_crafting_accelerator_4',
            'gtceu:zpm_electric_motor',
            'megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expandedae:exp_crafting_accelerator_8')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/exp_crafting_accelerator_8_mega')
        .itemInputs([
            'expandedae:exp_crafting_unit',
            '2x megacells:mega_crafting_accelerator',
            'gtceu:zpm_electric_motor',
            'megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expandedae:exp_crafting_accelerator_8')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/exp_crafting_accelerator_8k')
        .itemInputs([
            '2x expandedae:exp_crafting_accelerator_4k',
            'gtceu:uev_electric_motor',
            'megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expandedae:exp_crafting_accelerator_8k')
        .duration(200)
        .EUt(UEV);

    allthemods.shaped('expandedae:exp_crafting_unit', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/naquadah_alloy',
        T: 'megacells:accumulation_processor',
        S: '#gtceu:circuits/zpm',
        N: 'gtceu:mega_network_casing',
        B: 'megacells:mega_crafting_unit'
    }).id('gregification:expandedae/crafting/exp_crafting_unit_mega')

    allthemods.recipes.gtceu.canner('gregification:expandedae/crafting/exp_dual_storage_cell_dual_storage_cell_16k')
        .itemInputs([
            'expandedae:dual_cell_housing',
            'ae2:cell_component_16k'
        ])
        .itemOutputs('expandedae:dual_storage_cell_16k')
        .duration(100)
        .EUt(HV);

    allthemods.recipes.gtceu.canner('gregification:expandedae/crafting/exp_dual_storage_cell_dual_storage_cell_16m')
        .itemInputs([
            'expandedae:mega_dual_cell_housing',
            'megacells:cell_component_16m'
        ])
        .itemOutputs('expandedae:dual_storage_cell_16m')
        .duration(100)
        .EUt(UV);

    allthemods.recipes.gtceu.canner('gregification:expandedae/crafting/exp_dual_storage_cell_dual_storage_cell_1k')
        .itemInputs([
            'expandedae:dual_cell_housing',
            'ae2:cell_component_1k'
        ])
        .itemOutputs('expandedae:dual_storage_cell_1k')
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.canner('gregification:expandedae/crafting/exp_dual_storage_cell_dual_storage_cell_1m')
        .itemInputs([
            'expandedae:mega_dual_cell_housing',
            'megacells:cell_component_1m'
        ])
        .itemOutputs('expandedae:dual_storage_cell_1m')
        .duration(100)
        .EUt(LuV);

    allthemods.recipes.gtceu.canner('gregification:expandedae/crafting/exp_dual_storage_cell_dual_storage_cell_256k')
        .itemInputs([
            'expandedae:dual_cell_housing',
            'ae2:cell_component_256k'
        ])
        .itemOutputs('expandedae:dual_storage_cell_256k')
        .duration(100)
        .EUt(IV);

    allthemods.recipes.gtceu.canner('gregification:expandedae/crafting/exp_dual_storage_cell_dual_storage_cell_256m')
        .itemInputs([
            'expandedae:mega_dual_cell_housing',
            'megacells:cell_component_256m'
        ])
        .itemOutputs('expandedae:dual_storage_cell_256m')
        .duration(100)
        .EUt(UEV);

    allthemods.recipes.gtceu.canner('gregification:expandedae/crafting/exp_dual_storage_cell_dual_storage_cell_4k')
        .itemInputs([
            'expandedae:dual_cell_housing',
            'ae2:cell_component_4k'
        ])
        .itemOutputs('expandedae:dual_storage_cell_4k')
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.canner('gregification:expandedae/crafting/exp_dual_storage_cell_dual_storage_cell_4m')
        .itemInputs([
            'expandedae:mega_dual_cell_housing',
            'megacells:cell_component_4m'
        ])
        .itemOutputs('expandedae:dual_storage_cell_4m')
        .duration(100)
        .EUt(ZPM);

    allthemods.recipes.gtceu.canner('gregification:expandedae/crafting/exp_dual_storage_cell_dual_storage_cell_64k')
        .itemInputs([
            'expandedae:dual_cell_housing',
            'ae2:cell_component_64k'
        ])
        .itemOutputs('expandedae:dual_storage_cell_64k')
        .duration(100)
        .EUt(EV);

    allthemods.recipes.gtceu.canner('gregification:expandedae/crafting/exp_dual_storage_cell_dual_storage_cell_64m')
        .itemInputs([
            'expandedae:mega_dual_cell_housing',
            'megacells:cell_component_64m'
        ])
        .itemOutputs('expandedae:dual_storage_cell_64m')
        .duration(100)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/exp_dual_storage_cell_housing')
        .itemInputs([
            'ae2:item_cell_housing',
            'ae2:fluid_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('expandedae:dual_cell_housing')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/exp_dual_storage_cell_mega_housing')
        .itemInputs([
            'megacells:mega_item_cell_housing',
            'megacells:mega_fluid_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expandedae:mega_dual_cell_housing')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/exp_energy_cell_mega')
        .itemInputs([
            '4x megacells:mega_energy_cell',
            '2x gtceu:lapotronic_energy_orb_cluster',
            '4x #forge:plates/naquadah_alloy',
            'gtceu:zpm_field_generator',
            'megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('expandedae:exp_energy_cell')
        .duration(400)
        .EUt(ZPM);

    allthemods.shaped('expandedae:exp_io_port', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/rhodium_plated_palladium',
        T: 'gtceu:luv_conveyor_module',
        S: 'expandedae:greater_accel_card',
        N: 'expatternprovider:ex_io_port',
        B: 'gtceu:luv_electric_motor'
    }).id('gregification:expandedae/crafting/exp_io_port_ext')

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/exp_pattern_provider')
        .itemInputs([
            '2x #expatternprovider:extended_pattern_provider',
            '4x #forge:plates/tungsten_steel',
            'gtceu:iv_robot_arm',
            '2x #gtceu:circuits/iv',
            'ae2:capacity_card'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expandedae:exp_pattern_provider')
        .circuit(1)
        .duration(400)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/exp_pattern_provider_upgrade')
        .itemInputs([
            'expatternprovider:pattern_provider_upgrade',
            'expandedae:ext_pattern_provider_upgrade'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('expandedae:exp_pattern_provider_upgrade')
        .duration(200)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/ext_pattern_provider_upgrade')
        .itemInputs([
            '#expatternprovider:extended_pattern_provider',
            '4x #forge:plates/tungsten_steel',
            'gtceu:iv_robot_arm',
            '2x #gtceu:circuits/iv',
            'ae2:capacity_card'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expandedae:ext_pattern_provider_upgrade')
        .circuit(2)
        .duration(400)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/giga_pattern_provider')
        .itemInputs([
            '4x expandedae:exp_pattern_provider',
            '4x #forge:plates/rhodium_plated_palladium',
            'gtceu:luv_robot_arm',
            '2x #gtceu:circuits/luv',
            'ae2:capacity_card'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('expandedae:giga_pattern_provider')
        .circuit(1)
        .duration(400)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/exp2g_pattern_provider_upgrade')
        .itemInputs([
            '3x expandedae:exp_pattern_provider',
            '4x #forge:plates/rhodium_plated_palladium',
            'gtceu:luv_robot_arm',
            '2x #gtceu:circuits/luv',
            'ae2:capacity_card'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('expandedae:exp2g_pattern_provider_upgrade')
        .circuit(2)
        .duration(400)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/ext2g_pattern_provider_upgrade')
        .itemInputs([
            'expandedae:exp2g_pattern_provider_upgrade',
            'expandedae:ext_pattern_provider_upgrade'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('expandedae:ext2g_pattern_provider_upgrade')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/m2g_pattern_provider_upgrade')
        .itemInputs([
            'expandedae:exp2g_pattern_provider_upgrade',
            'expandedae:mega_pattern_provider_upgrade'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('expandedae:m2g_pattern_provider_upgrade')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/p2g_pattern_provider_upgrade')
        .itemInputs([
            'expandedae:exp2g_pattern_provider_upgrade',
            'expandedae:exp_pattern_provider_upgrade'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('expandedae:p2g_pattern_provider_upgrade')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/greater_accel_card')
        .itemInputs([
            '3x ae2:speed_card',
            'gtceu:iv_electric_motor',
            'ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('expandedae:greater_accel_card')
        .duration(200)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/mega_pattern_provider_upgrade')
        .itemInputs([
            '#expatternprovider:extended_pattern_provider',
            '2x #ae2:pattern_provider',
            '4x #forge:plates/tungsten_steel',
            'gtceu:iv_robot_arm',
            'gtceu:ev_robot_arm',
            '2x #gtceu:circuits/iv',
            'ae2:capacity_card'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('expandedae:mega_pattern_provider_upgrade')
        .circuit(3)
        .duration(400)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/pattern_refiller_card')
        .itemInputs([
            'ae2:advanced_card',
            '2x ae2:blank_pattern',
            'gtceu:iv_robot_arm',
            'ae2:engineering_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('expandedae:pattern_refiller_card')
        .duration(200)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:expandedae/crafting/priority_card')
        .itemInputs([
            'ae2:memory_card',
            'ae2:charged_certus_quartz_crystal',
            'gtceu:hv_sensor',
            '2x #forge:plates/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('expandedae:priority_card')
        .duration(200)
        .EUt(HV);
})
