// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.recipes.gtceu.assembler('gregification:arseng/mega_source_cell_housing')
        .itemInputs([
            '2x ae2:quartz_vibrant_glass',
            '2x #forge:ingots/sky_steel',
            '3x #forge:gems/source',
            '4x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:mega_source_cell_housing')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:arseng/me_source_jar')
        .itemInputs([
            '#ae2:interface',
            'ars_nouveau:source_jar',
            'gtceu:ev_electric_pump',
            '2x ars_nouveau:manipulation_essence'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('arseng:me_source_jar')
        .duration(400)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:arseng/portable_source_cell_16k')
        .itemInputs([
            'ae2:chest',
            'ae2:cell_component_16k',
            'ae2:energy_cell',
            'arseng:source_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('arseng:portable_source_cell_16k')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:arseng/portable_source_cell_1k')
        .itemInputs([
            'ae2:chest',
            'ae2:cell_component_1k',
            'ae2:energy_cell',
            'arseng:source_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('arseng:portable_source_cell_1k')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:arseng/portable_source_cell_256k')
        .itemInputs([
            'ae2:chest',
            'ae2:cell_component_256k',
            'ae2:energy_cell',
            'arseng:source_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('arseng:portable_source_cell_256k')
        .duration(200)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:arseng/portable_source_cell_4k')
        .itemInputs([
            'ae2:chest',
            'ae2:cell_component_4k',
            'ae2:energy_cell',
            'arseng:source_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('arseng:portable_source_cell_4k')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:arseng/portable_source_cell_64k')
        .itemInputs([
            'ae2:chest',
            'ae2:cell_component_64k',
            'ae2:energy_cell',
            'arseng:source_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('arseng:portable_source_cell_64k')
        .duration(200)
        .EUt(EV);

    allthemods.shaped('arseng:source_acceptor', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/gold',
        T: 'gtceu:hv_electric_pump',
        S: 'ars_nouveau:source_gem_block',
        N: 'ae2:energy_acceptor',
        B: 'gtceu:hv_emitter'
    }).id('gregification:arseng/source_acceptor')

    allthemods.recipes.gtceu.assembler('gregification:arseng/source_cell_housing')
        .itemInputs([
            '2x ae2:quartz_glass',
            '3x #forge:gems/source',
            '2x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('arseng:source_cell_housing')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.canner('gregification:arseng/source_storage_cell_16k')
        .itemInputs([
            'arseng:source_cell_housing',
            'ae2:cell_component_16k'
        ])
        .itemOutputs('arseng:source_storage_cell_16k')
        .duration(100)
        .EUt(HV);

    allthemods.recipes.gtceu.canner('gregification:arseng/source_storage_cell_1k')
        .itemInputs([
            'arseng:source_cell_housing',
            'ae2:cell_component_1k'
        ])
        .itemOutputs('arseng:source_storage_cell_1k')
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.canner('gregification:arseng/source_storage_cell_256k')
        .itemInputs([
            'arseng:source_cell_housing',
            'ae2:cell_component_256k'
        ])
        .itemOutputs('arseng:source_storage_cell_256k')
        .duration(100)
        .EUt(IV);

    allthemods.recipes.gtceu.canner('gregification:arseng/source_storage_cell_4k')
        .itemInputs([
            'arseng:source_cell_housing',
            'ae2:cell_component_4k'
        ])
        .itemOutputs('arseng:source_storage_cell_4k')
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.canner('gregification:arseng/source_storage_cell_64k')
        .itemInputs([
            'arseng:source_cell_housing',
            'ae2:cell_component_64k'
        ])
        .itemOutputs('arseng:source_storage_cell_64k')
        .duration(100)
        .EUt(EV);
})
