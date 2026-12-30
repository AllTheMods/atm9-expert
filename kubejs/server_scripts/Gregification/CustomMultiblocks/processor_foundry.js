// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/16x_logic_processor')
        .itemInputs([
            'gtceu:advanced_soc',
            '2x #forge:ingots/gold',
            '2x #forge:silicon',
            '2x #forge:dusts/redstone'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('16x ae2:logic_processor')
        .duration(400)
        .EUt(LuV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/16x_calculation_processor')
        .itemInputs([
            'gtceu:advanced_soc',
            '2x #forge:gems/certus_quartz',
            '2x #forge:silicon',
            '2x #forge:dusts/redstone'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('16x ae2:calculation_processor')
        .duration(400)
        .EUt(LuV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/16x_engineering_processor')
        .itemInputs([
            'gtceu:advanced_soc',
            '2x #forge:gems/diamond',
            '2x #forge:silicon',
            '2x #forge:dusts/redstone'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('16x ae2:engineering_processor')
        .duration(400)
        .EUt(LuV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/16x_energy_processor')
        .itemInputs([
            'gtceu:advanced_soc',
            '2x appflux:charged_redstone',
            '2x #forge:silicon',
            '2x #forge:dusts/redstone'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('16x appflux:energy_processor')
        .duration(400)
        .EUt(LuV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/32x_logic_processor')
        .itemInputs([
            'gtceu:crystal_soc',
            '4x #forge:ingots/gold',
            '4x #forge:silicon',
            '4x #forge:dusts/redstone'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('32x ae2:logic_processor')
        .duration(160)
        .EUt(ZPM);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/32x_calculation_processor')
        .itemInputs([
            'gtceu:crystal_soc',
            '4x #forge:gems/certus_quartz',
            '4x #forge:silicon',
            '4x #forge:dusts/redstone'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('32x ae2:calculation_processor')
        .duration(160)
        .EUt(ZPM);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/32x_engineering_processor')
        .itemInputs([
            'gtceu:crystal_soc',
            '4x #forge:gems/diamond',
            '4x #forge:silicon',
            '4x #forge:dusts/redstone'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('32x ae2:engineering_processor')
        .duration(160)
        .EUt(ZPM);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/32x_energy_processor')
        .itemInputs([
            'gtceu:crystal_soc',
            '4x appflux:charged_redstone',
            '4x #forge:silicon',
            '4x #forge:dusts/redstone'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('32x appflux:energy_processor')
        .duration(160)
        .EUt(ZPM);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/64x_logic_processor')
        .itemInputs([
            'gtceu:highly_advanced_soc',
            '8x #forge:ingots/gold',
            '8x #forge:silicon',
            '8x #forge:dusts/redstone'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('64x ae2:logic_processor')
        .duration(60)
        .EUt(UV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/64x_calculation_processor')
        .itemInputs([
            'gtceu:highly_advanced_soc',
            '8x #forge:gems/certus_quartz',
            '8x #forge:silicon',
            '8x #forge:dusts/redstone'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('64x ae2:calculation_processor')
        .duration(60)
        .EUt(UV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/64x_engineering_processor')
        .itemInputs([
            'gtceu:highly_advanced_soc',
            '8x #forge:gems/diamond',
            '8x #forge:silicon',
            '8x #forge:dusts/redstone'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('64x ae2:engineering_processor')
        .duration(60)
        .EUt(UV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/64x_energy_processor')
        .itemInputs([
            'gtceu:highly_advanced_soc',
            '8x appflux:charged_redstone',
            '8x #forge:silicon',
            '8x #forge:dusts/redstone'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('64x appflux:energy_processor')
        .duration(60)
        .EUt(UV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/4x_accumulation_processor')
        .itemInputs([
            'gtceu:advanced_soc',
            '#forge:ingots/sky_steel',
            '#forge:silicon',
            '#forge:dusts/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('4x megacells:accumulation_processor')
        .duration(400)
        .EUt(LuV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/8x_accumulation_processor')
        .itemInputs([
            'gtceu:crystal_soc',
            '#forge:ingots/sky_steel',
            '#forge:silicon',
            '#forge:dusts/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('8x megacells:accumulation_processor')
        .duration(160)
        .EUt(ZPM);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/12x_accumulation_processor')
        .itemInputs([
            'gtceu:highly_advanced_soc',
            '#forge:ingots/sky_steel',
            '#forge:silicon',
            '#forge:dusts/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('12x megacells:accumulation_processor')
        .duration(60)
        .EUt(UV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/4x_quantum_processor')
        .itemInputs([
            'gtceu:highly_advanced_soc',
            'advanced_ae:quantum_alloy',
            '#forge:silicon',
            '#forge:dusts/redstone'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('4x advanced_ae:quantum_processor')
        .duration(400)
        .EUt(UHV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/8x_quantum_processor')
        .itemInputs([
            'gtceu:photonic_soc',
            'advanced_ae:quantum_alloy',
            '#forge:silicon',
            '#forge:dusts/redstone'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('8x advanced_ae:quantum_processor')
        .duration(10)
        .EUt(UXV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/12x_quantum_processor')
        .itemInputs([
            'gtceu:bioengineered_soc',
            'advanced_ae:quantum_alloy',
            '#forge:silicon',
            '#forge:dusts/redstone'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('12x advanced_ae:quantum_processor')
        .duration(3)
        .EUt(OpV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/advanced_ae/quantum_storage_component')
        .itemInputs([
            '3x #gtceu:wires/double/copernicium_dysprosium_alloy',
            '12x megacells:cell_component_16m',
            '6x advanced_ae:quantum_processor',
            '4x ae2:spatial_cell_component_2',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x advanced_ae:quantum_storage_component')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/ae2/cell_component_1k')
        .itemInputs([
            '3x #gtceu:wires/double/manganese_phosphide',
            '6x #forge:plates/certus_quartz',
            '3x ae2:logic_processor',
            '3x #gtceu:circuits/lv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('4x ae2:cell_component_1k')
        .duration(120)
        .EUt(LV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/ae2/cell_component_4k')
        .itemInputs([
            '3x #gtceu:wires/double/magnesium_diboride',
            '12x ae2:cell_component_1k',
            '3x ae2:calculation_processor',
            '4x ae2:quartz_glass'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('4x ae2:cell_component_4k')
        .duration(120)
        .EUt(MV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/ae2/cell_component_16k')
        .itemInputs([
            '3x #gtceu:wires/double/mercury_barium_calcium_cuprate',
            '12x ae2:cell_component_4k',
            '3x ae2:calculation_processor',
            '4x ae2:quartz_glass'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('4x ae2:cell_component_16k')
        .duration(120)
        .EUt(HV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/ae2/cell_component_64k')
        .itemInputs([
            '3x #gtceu:wires/double/uranium_triplatinum',
            '12x ae2:cell_component_16k',
            '3x ae2:calculation_processor',
            '4x ae2:quartz_glass'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('4x ae2:cell_component_64k')
        .duration(120)
        .EUt(EV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/ae2/cell_component_256k')
        .itemInputs([
            '3x #gtceu:wires/double/indium_tin_barium_titanium_cuprate',
            '6x #forge:plates/vibrant_alloy',
            '12x ae2:cell_component_64k',
            '3x ae2:calculation_processor',
            '4x ae2:quartz_glass'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('4x ae2:cell_component_256k')
        .duration(120)
        .EUt(IV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/ae2/network/cells/spatial_components')
        .itemInputs([
            '8x ae2:fluix_pearl',
            '3x ae2:engineering_processor',
            '3x gtceu:ev_field_generator',
            '3x #gtceu:circuits/ev',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:spatial_cell_component_2')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/ae2/network/cells/spatial_components_0')
        .itemInputs([
            '12x ae2:spatial_cell_component_2',
            '3x ae2:engineering_processor',
            '3x gtceu:iv_field_generator',
            '3x #gtceu:circuits/iv',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:spatial_cell_component_16')
        .duration(200)
        .EUt(IV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/ae2/network/cells/spatial_components_1')
        .itemInputs([
            '12x ae2:spatial_cell_component_16',
            '3x ae2:engineering_processor',
            '3x gtceu:luv_field_generator',
            '3x #gtceu:circuits/luv',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:spatial_cell_component_128')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/ae2additions/components/super/1024k')
        .itemInputs([
            '28x megacells:cell_component_1m',
            '6x #forge:plates/diamond',
            '3x megacells:accumulation_processor',
            '3x #gtceu:circuits/luv',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2additions:super_cell_component_1024k')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/ae2additions/components/super/1024k_upgrade')
        .itemInputs([
            '12x ae2additions:super_cell_component_256k',
            '18x #forge:plates/diamond',
            '3x megacells:accumulation_processor',
            '3x #gtceu:circuits/luv',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2additions:super_cell_component_1024k')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/ae2additions/components/super/16k')
        .itemInputs([
            '28x ae2:cell_component_16k',
            '6x #forge:plates/diamond',
            '3x ae2:calculation_processor',
            '3x #gtceu:circuits/hv',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2additions:super_cell_component_16k')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/ae2additions/components/super/16k_upgrade')
        .itemInputs([
            '12x ae2additions:super_cell_component_4k',
            '18x #forge:plates/diamond',
            '3x ae2:calculation_processor',
            '3x #gtceu:circuits/hv',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2additions:super_cell_component_16k')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/ae2additions/components/super/16m')
        .itemInputs([
            '28x megacells:cell_component_16m',
            '6x #forge:plates/diamond',
            '3x megacells:accumulation_processor',
            '3x #gtceu:circuits/uv',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2additions:super_cell_component_16m')
        .duration(200)
        .EUt(UV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/ae2additions/components/super/16m_upgrade')
        .itemInputs([
            '12x ae2additions:super_cell_component_4096k',
            '18x #forge:plates/diamond',
            '3x megacells:accumulation_processor',
            '3x #gtceu:circuits/uv',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2additions:super_cell_component_16m')
        .duration(200)
        .EUt(UV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/ae2additions/components/super/1k')
        .itemInputs([
            '28x ae2:cell_component_1k',
            '6x #forge:plates/diamond',
            '3x ae2:calculation_processor',
            '3x #gtceu:circuits/hv',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2additions:super_cell_component_1k')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/ae2additions/components/super/256k')
        .itemInputs([
            '28x ae2:cell_component_256k',
            '6x #forge:plates/diamond',
            '3x ae2:calculation_processor',
            '3x #gtceu:circuits/iv',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2additions:super_cell_component_256k')
        .duration(200)
        .EUt(IV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/ae2additions/components/super/256k_upgrade')
        .itemInputs([
            '12x ae2additions:super_cell_component_64k',
            '18x #forge:plates/diamond',
            '3x ae2:calculation_processor',
            '3x #gtceu:circuits/iv',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2additions:super_cell_component_256k')
        .duration(200)
        .EUt(IV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/ae2additions/components/super/4096k')
        .itemInputs([
            '28x megacells:cell_component_4m',
            '6x #forge:plates/diamond',
            '3x megacells:accumulation_processor',
            '3x #gtceu:circuits/zpm',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2additions:super_cell_component_4096k')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/ae2additions/components/super/4096k_upgrade')
        .itemInputs([
            '12x ae2additions:super_cell_component_1024k',
            '18x #forge:plates/diamond',
            '3x megacells:accumulation_processor',
            '3x #gtceu:circuits/zpm',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2additions:super_cell_component_4096k')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/ae2additions/components/super/4k')
        .itemInputs([
            '28x ae2:cell_component_4k',
            '6x #forge:plates/diamond',
            '3x ae2:calculation_processor',
            '3x #gtceu:circuits/hv',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2additions:super_cell_component_4k')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/ae2additions/components/super/4k_upgrade')
        .itemInputs([
            '12x ae2additions:super_cell_component_1k',
            '18x #forge:plates/diamond',
            '3x ae2:calculation_processor',
            '3x #gtceu:circuits/hv',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2additions:super_cell_component_4k')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/ae2additions/components/super/64k')
        .itemInputs([
            '28x ae2:cell_component_64k',
            '6x #forge:plates/diamond',
            '3x ae2:calculation_processor',
            '3x #gtceu:circuits/ev',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2additions:super_cell_component_64k')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/ae2additions/components/super/64k_upgrade')
        .itemInputs([
            '12x ae2additions:super_cell_component_16k',
            '18x #forge:plates/diamond',
            '3x ae2:calculation_processor',
            '3x #gtceu:circuits/ev',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2additions:super_cell_component_64k')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/ae2additions/components/super/65m')
        .itemInputs([
            '28x megacells:cell_component_64m',
            '6x #forge:plates/diamond',
            '3x megacells:accumulation_processor',
            '3x #gtceu:circuits/uhv',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2additions:super_cell_component_65m')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/ae2additions/components/super/65m_upgrade')
        .itemInputs([
            '12x ae2additions:super_cell_component_16m',
            '18x #forge:plates/diamond',
            '3x megacells:accumulation_processor',
            '3x #gtceu:circuits/uhv',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2additions:super_cell_component_65m')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/appflux/16k_core')
        .itemInputs([
            '3x #gtceu:wires/double/mercury_barium_calcium_cuprate',
            '12x appflux:core_4k',
            '3x ae2:calculation_processor',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x appflux:core_16k')
        .duration(120)
        .EUt(HV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/appflux/1k_core')
        .itemInputs([
            '3x #gtceu:wires/double/manganese_phosphide',
            '8x appflux:redstone_crystal',
            '3x ae2:logic_processor',
            '3x #gtceu:circuits/mv'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x appflux:core_1k')
        .duration(120)
        .EUt(MV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/appflux/256k_core')
        .itemInputs([
            '3x #gtceu:wires/double/indium_tin_barium_titanium_cuprate',
            '6x #forge:plates/vibrant_alloy',
            '12x appflux:core_64k',
            '3x appflux:energy_processor',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x appflux:core_256k')
        .duration(120)
        .EUt(IV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/appflux/4k_core')
        .itemInputs([
            '3x #gtceu:wires/double/magnesium_diboride',
            '12x appflux:core_1k',
            '3x ae2:calculation_processor',
            '4x ae2:quartz_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x appflux:core_4k')
        .duration(120)
        .EUt(MV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/appflux/64k_core')
        .itemInputs([
            '3x #gtceu:wires/double/uranium_triplatinum',
            '12x appflux:core_16k',
            '3x appflux:energy_processor',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x appflux:core_64k')
        .duration(120)
        .EUt(EV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/appflux/mega/16m_core')
        .itemInputs([
            '3x #gtceu:wires/double/ruthenium_trinium_americium_neutronate',
            '6x #forge:plates/darmstadtium',
            '12x appflux:core_4m',
            '3x appflux:energy_processor',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x appflux:core_16m')
        .duration(120)
        .EUt(UV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/appflux/mega/1m_core')
        .itemInputs([
            '3x #gtceu:wires/double/uranium_rhodium_dinaquadide',
            '6x #forge:plates/rhodium_plated_palladium',
            '12x appflux:core_256k',
            '3x appflux:energy_processor',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x appflux:core_1m')
        .duration(120)
        .EUt(LuV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/appflux/mega/256m_core')
        .itemInputs([
            '3x #gtceu:wires/double/nihonium_bismuth_alloy',
            '6x #forge:plates/corrosive_etrium_alloy',
            '12x appflux:core_64m',
            '3x appflux:energy_processor',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x appflux:core_256m')
        .duration(120)
        .EUt(UEV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/appflux/mega/4m_core')
        .itemInputs([
            '3x #gtceu:wires/double/enriched_naquadah_trinium_europium_duranide',
            '6x #forge:plates/naquadah_alloy',
            '12x appflux:core_1m',
            '3x appflux:energy_processor',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x appflux:core_4m')
        .duration(120)
        .EUt(ZPM);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/appflux/mega/64m_core')
        .itemInputs([
            '3x #gtceu:wires/double/copernicium_dysprosium_alloy',
            '6x #forge:plates/neutronium',
            '12x appflux:core_16m',
            '3x appflux:energy_processor',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x appflux:core_64m')
        .duration(120)
        .EUt(UHV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/megacells/radioactive_cell_component')
        .itemInputs([
            '16x ae2:sky_dust',
            '3x megacells:accumulation_processor',
            '4x ae2:cell_component_256k',
            '4x ae2:quartz_vibrant_glass',
            '12x #forge:dense_plates/rheni_zirconium_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 1728')
        .itemOutputs('4x megacells:radioactive_cell_component')
        .duration(600)
        .EUt(UV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/megacells/cells/cell_component_16m')
        .itemInputs([
            '3x #gtceu:wires/double/ruthenium_trinium_americium_neutronate',
            '6x #forge:plates/darmstadtium',
            '12x megacells:cell_component_4m',
            '3x megacells:accumulation_processor',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x megacells:cell_component_16m')
        .duration(120)
        .EUt(UV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/megacells/cells/cell_component_1m')
        .itemInputs([
            '3x #gtceu:wires/double/uranium_rhodium_dinaquadide',
            '6x #forge:plates/rhodium_plated_palladium',
            '12x ae2:cell_component_256k',
            '3x megacells:accumulation_processor',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x megacells:cell_component_1m')
        .duration(120)
        .EUt(LuV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/megacells/cells/cell_component_256m')
        .itemInputs([
            '3x #gtceu:wires/double/nihonium_bismuth_alloy',
            '6x #forge:plates/corrosive_etrium_alloy',
            '12x megacells:cell_component_64m',
            '3x megacells:accumulation_processor',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x megacells:cell_component_256m')
        .duration(120)
        .EUt(UEV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/megacells/cells/cell_component_4m')
        .itemInputs([
            '3x #gtceu:wires/double/enriched_naquadah_trinium_europium_duranide',
            '6x #forge:plates/naquadah_alloy',
            '12x megacells:cell_component_1m',
            '3x megacells:accumulation_processor',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x megacells:cell_component_4m')
        .duration(120)
        .EUt(ZPM);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/megacells/cells/cell_component_64m')
        .itemInputs([
            '3x #gtceu:wires/double/copernicium_dysprosium_alloy',
            '6x #forge:plates/neutronium',
            '12x megacells:cell_component_16m',
            '3x megacells:accumulation_processor',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x megacells:cell_component_64m')
        .duration(120)
        .EUt(UHV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/bmaddon/cells/life_essence_cell_component_1m')
        .itemInputs([
            '3x #gtceu:wires/double/uranium_rhodium_dinaquadide',
            '6x #forge:plates/rhodium_plated_palladium',
            '12x ae2:cell_component_256k',
            '16x bloodmagic:infusedslate',
            '3x megacells:accumulation_processor',
            '4x ae2:quartz_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x bmaddon:life_essence_cell_component_1m')
        .duration(120)
        .EUt(LuV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/bmaddon/cells/life_essence_cell_component_4m')
        .itemInputs([
            '3x #gtceu:wires/double/enriched_naquadah_trinium_europium_duranide',
            '6x #forge:plates/naquadah_alloy',
            '12x bmaddon:life_essence_cell_component_1m',
            '16x bloodmagic:infusedslate',
            '3x megacells:accumulation_processor',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x bmaddon:life_essence_cell_component_4m')
        .duration(120)
        .EUt(ZPM);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/bmaddon/cells/life_essence_cell_component_16m')
        .itemInputs([
            '3x #gtceu:wires/double/ruthenium_trinium_americium_neutronate',
            '6x #forge:plates/darmstadtium',
            '12x bmaddon:life_essence_cell_component_4m',
            '16x bloodmagic:demonslate',
            '3x megacells:accumulation_processor',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x bmaddon:life_essence_cell_component_16m')
        .duration(120)
        .EUt(UV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/bmaddon/cells/life_essence_cell_component_64m')
        .itemInputs([
            '3x #gtceu:wires/double/copernicium_dysprosium_alloy',
            '6x #forge:plates/neutronium',
            '12x bmaddon:life_essence_cell_component_16m',
            '16x bloodmagic:demonslate',
            '3x megacells:accumulation_processor',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x bmaddon:life_essence_cell_component_64m')
        .duration(120)
        .EUt(UHV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/bmaddon/cells/life_essence_cell_component_128m')
        .itemInputs([
            '3x #gtceu:wires/double/copernicium_dysprosium_alloy',
            '6x #forge:plates/neutronium',
            '8x bmaddon:life_essence_cell_component_64m',
            '24x bloodmagic:etherealslate',
            '3x megacells:accumulation_processor',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x bmaddon:life_essence_cell_component_128m')
        .duration(120)
        .EUt(UHV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/bmaddon/cells/life_essence_cell_component_256m')
        .itemInputs([
            '3x #gtceu:wires/double/nihonium_bismuth_alloy',
            '6x #forge:plates/corrosive_etrium_alloy',
            '8x bmaddon:life_essence_cell_component_128m',
            '24x bloodmagic:etherealslate',
            '3x megacells:accumulation_processor',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x bmaddon:life_essence_cell_component_256m')
        .duration(120)
        .EUt(UEV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/bmaddon/cells/life_essence_cell_component_1024m')
        .itemInputs([
            '3x #gtceu:wires/double/flerovium_terbium_alloy',
            '6x #forge:plates/destructive_scandozirconium',
            '12x bmaddon:life_essence_cell_component_256m',
            '16x bloodmagic:etherealslate',
            '3x megacells:accumulation_processor',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x bmaddon:life_essence_cell_component_1024m')
        .duration(120)
        .EUt(UIV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/bmaddon/cells/life_essence_cell_component_2048m')
        .itemInputs([
            '3x #gtceu:wires/double/flerovium_terbium_alloy',
            '6x #forge:plates/destructive_scandozirconium',
            '8x bmaddon:life_essence_cell_component_1024m',
            '24x bloodmagic:etherealslate',
            '3x megacells:accumulation_processor',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x bmaddon:life_essence_cell_component_2048m')
        .duration(120)
        .EUt(UIV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/components/megacells/crafting/bulk_cell_component')
        .itemInputs([
            '4x ae2:spatial_cell_component_2',
            '4x megacells:cell_component_1m',
            '6x megacells:accumulation_processor',
            '3x gtceu:luv_field_generator',
            '4x ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x megacells:bulk_cell_component')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/cards/basic_card')
        .itemInputs([
            '9x #forge:plates/gold',
            '9x ae2:calculation_processor',
            '6x #forge:fine_wires/compressed_iron',
            '3x #gtceu:circuits/mv'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:basic_card')
        .circuit(1)
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/cards/advanced_card')
        .itemInputs([
            '9x #forge:plates/diamond',
            '6x #forge:plates/aluminum',
            '6x #forge:fine_wires/compressed_iron',
            '3x #gtceu:circuits/mv',
            '3x ae2:logic_processor'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:advanced_card')
        .circuit(2)
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/cards/speed_card')
        .itemInputs([
            '6x #forge:plates/diamond',
            '9x #forge:plates/energetic_alloy',
            '6x gtceu:lumium_single_wire',
            '4x pneumaticcraft:glycerol',
            '3x #gtceu:circuits/mv'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:speed_card')
        .circuit(3)
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/cards/capacity_card')
        .itemInputs([
            '9x #forge:plates/gold',
            '9x ae2:calculation_processor',
            '6x #forge:fine_wires/compressed_iron',
            '3x #gtceu:circuits/mv',
            '6x #forge:plates/certus_quartz',
            '3x ae2:logic_processor'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:capacity_card')
        .circuit(4)
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/cards/crafting_card')
        .itemInputs([
            '9x #forge:plates/gold',
            '9x ae2:calculation_processor',
            '6x #forge:fine_wires/compressed_iron',
            '3x #gtceu:circuits/mv',
            '3x gtceu:mv_robot_arm',
            '4x minecraft:crafting_table'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:crafting_card')
        .circuit(5)
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/cards/redstone_card')
        .itemInputs([
            '9x #forge:plates/gold',
            '9x ae2:calculation_processor',
            '6x #forge:fine_wires/compressed_iron',
            '3x #gtceu:circuits/mv',
            '3x gtceu:mv_sensor',
            '4x minecraft:redstone_torch'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:redstone_card')
        .circuit(6)
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/cards/void_card')
        .itemInputs([
            '9x #forge:plates/gold',
            '12x ae2:calculation_processor',
            '6x #forge:fine_wires/compressed_iron',
            '3x #gtceu:circuits/mv',
            '4x gtceu:item_voiding_cover'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:void_card')
        .circuit(7)
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/cards/equal_distribution_card')
        .itemInputs([
            '9x #forge:plates/diamond',
            '6x #forge:plates/aluminum',
            '6x #forge:fine_wires/compressed_iron',
            '3x #gtceu:circuits/mv',
            '3x ae2:logic_processor',
            '6x gtceu:mv_conveyor_module',
            '3x ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:equal_distribution_card')
        .circuit(8)
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/cards/fuzzy_card')
        .itemInputs([
            '9x #forge:plates/diamond',
            '6x #forge:plates/aluminum',
            '6x #forge:fine_wires/compressed_iron',
            '3x #gtceu:circuits/mv',
            '3x ae2:logic_processor',
            '4x gtceu:item_filter',
            '3x ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:fuzzy_card')
        .circuit(9)
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/cards/inverter_card')
        .itemInputs([
            '9x #forge:plates/diamond',
            '6x #forge:plates/aluminum',
            '6x #forge:fine_wires/compressed_iron',
            '3x #gtceu:circuits/mv',
            '6x ae2:logic_processor',
            '4x minecraft:redstone_torch'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:inverter_card')
        .circuit(10)
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/cards/energy_card')
        .itemInputs([
            '9x #forge:plates/diamond',
            '6x #forge:plates/aluminum',
            '6x #forge:fine_wires/compressed_iron',
            '3x #gtceu:circuits/mv',
            '3x ae2:logic_processor',
            '4x ae2:dense_energy_cell',
            '6x #forge:plates/energetic_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x ae2:energy_card')
        .circuit(11)
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/cards/induction_card')
        .itemInputs([
            '4x appflux:flux_accessor',
            '9x #forge:plates/gold',
            '9x ae2:calculation_processor',
            '6x #forge:fine_wires/compressed_iron',
            '3x #gtceu:circuits/mv',
            '3x appflux:energy_processor'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x appflux:induction_card')
        .circuit(12)
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/cards/auto_complete_card')
        .itemInputs([
            '9x #forge:plates/diamond',
            '6x #forge:plates/aluminum',
            '6x #forge:fine_wires/compressed_iron',
            '3x #gtceu:circuits/mv',
            '3x ae2:logic_processor',
            '4x ae2:crafting_card',
            '3x gtceu:iv_robot_arm'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x expandedae:auto_complete_card')
        .circuit(13)
        .duration(200)
        .EUt(IV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/cards/pattern_refiller_card')
        .itemInputs([
            '9x #forge:plates/diamond',
            '6x #forge:plates/aluminum',
            '6x #forge:fine_wires/compressed_iron',
            '3x #gtceu:circuits/mv',
            '3x ae2:logic_processor',
            '8x ae2:blank_pattern',
            '3x gtceu:iv_robot_arm',
            '3x ae2:engineering_processor'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x expandedae:pattern_refiller_card')
        .circuit(14)
        .duration(200)
        .EUt(IV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/cards/greater_accel_card')
        .itemInputs([
            '12x ae2:speed_card',
            '3x gtceu:iv_electric_motor',
            '3x ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 432')
        .itemOutputs('4x expandedae:greater_accel_card')
        .circuit(15)
        .duration(200)
        .EUt(IV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/cards/compression_card')
        .itemInputs([
            '9x #forge:plates/diamond',
            '6x #forge:plates/aluminum',
            '6x #forge:fine_wires/compressed_iron',
            '3x #gtceu:circuits/mv',
            '3x ae2:logic_processor',
            '16x ae2:matter_ball',
            '3x gtceu:luv_electric_piston'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x megacells:compression_card')
        .circuit(16)
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.processor_foundry('gregification:processor_foundry/cards/greater_energy_card')
        .itemInputs([
            '9x #forge:plates/diamond',
            '6x #forge:plates/aluminum',
            '6x #forge:fine_wires/compressed_iron',
            '3x #gtceu:circuits/mv',
            '3x ae2:logic_processor',
            '4x megacells:mega_energy_cell'
        ])
        .inputFluids('#forge:soldering_alloy 864')
        .itemOutputs('4x megacells:greater_energy_card')
        .circuit(17)
        .duration(200)
        .EUt(LuV);
})
