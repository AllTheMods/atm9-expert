// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.recipes.gtceu.assembler('gregification:appbot/fluix_mana_pool')
        .itemInputs([
            '#ae2:interface',
            'botania:fabulous_pool',
            'gtceu:hv_electric_pump',
            '2x #forge:plates/manasteel',
            'botania:rune_mana'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('appbot:fluix_mana_pool')
        .duration(400)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:appbot/mana_cell_housing')
        .itemInputs([
            '2x ae2:quartz_glass',
            '3x #forge:plates/manasteel',
            '2x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('appbot:mana_cell_housing')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.canner('gregification:appbot/mana_storage_cell_16k')
        .itemInputs([
            'appbot:mana_cell_housing',
            'ae2:cell_component_16k'
        ])
        .itemOutputs('appbot:mana_storage_cell_16k')
        .duration(100)
        .EUt(HV);

    allthemods.recipes.gtceu.canner('gregification:appbot/mana_storage_cell_1k')
        .itemInputs([
            'appbot:mana_cell_housing',
            'ae2:cell_component_1k'
        ])
        .itemOutputs('appbot:mana_storage_cell_1k')
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.canner('gregification:appbot/mana_storage_cell_256k')
        .itemInputs([
            'appbot:mana_cell_housing',
            'ae2:cell_component_256k'
        ])
        .itemOutputs('appbot:mana_storage_cell_256k')
        .duration(100)
        .EUt(IV);

    allthemods.recipes.gtceu.canner('gregification:appbot/mana_storage_cell_4k')
        .itemInputs([
            'appbot:mana_cell_housing',
            'ae2:cell_component_4k'
        ])
        .itemOutputs('appbot:mana_storage_cell_4k')
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.canner('gregification:appbot/mana_storage_cell_64k')
        .itemInputs([
            'appbot:mana_cell_housing',
            'ae2:cell_component_64k'
        ])
        .itemOutputs('appbot:mana_storage_cell_64k')
        .duration(100)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:appbot/portable_mana_storage_cell_16k')
        .itemInputs([
            'ae2:chest',
            'ae2:cell_component_16k',
            'ae2:energy_cell',
            'appbot:mana_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('appbot:portable_mana_storage_cell_16k')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:appbot/portable_mana_storage_cell_1k')
        .itemInputs([
            'ae2:chest',
            'ae2:cell_component_1k',
            'ae2:energy_cell',
            'appbot:mana_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('appbot:portable_mana_storage_cell_1k')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:appbot/portable_mana_storage_cell_256k')
        .itemInputs([
            'ae2:chest',
            'ae2:cell_component_256k',
            'ae2:energy_cell',
            'appbot:mana_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('appbot:portable_mana_storage_cell_256k')
        .duration(200)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:appbot/portable_mana_storage_cell_4k')
        .itemInputs([
            'ae2:chest',
            'ae2:cell_component_4k',
            'ae2:energy_cell',
            'appbot:mana_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('appbot:portable_mana_storage_cell_4k')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:appbot/portable_mana_storage_cell_64k')
        .itemInputs([
            'ae2:chest',
            'ae2:cell_component_64k',
            'ae2:energy_cell',
            'appbot:mana_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('appbot:portable_mana_storage_cell_64k')
        .duration(200)
        .EUt(EV);
})
