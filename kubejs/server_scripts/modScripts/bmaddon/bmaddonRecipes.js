// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.recipes.gtceu.circuit_assembler('gregification:bmaddon/cells/life_essence_cell_component_1m')
        .itemInputs([
            '#gtceu:wires/double/uranium_rhodium_dinaquadide',
            '2x #forge:plates/rhodium_plated_palladium',
            '3x ae2:cell_component_256k',
            '4x bloodmagic:infusedslate',
            'megacells:accumulation_processor',
            'ae2:quartz_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('bmaddon:life_essence_cell_component_1m')
        .duration(120)
        .EUt(LuV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:bmaddon/cells/life_essence_cell_component_4m')
        .itemInputs([
            '#gtceu:wires/double/enriched_naquadah_trinium_europium_duranide',
            '2x #forge:plates/naquadah_alloy',
            '3x bmaddon:life_essence_cell_component_1m',
            '4x bloodmagic:infusedslate',
            'megacells:accumulation_processor',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('bmaddon:life_essence_cell_component_4m')
        .duration(120)
        .EUt(ZPM);

    allthemods.recipes.gtceu.circuit_assembler('gregification:bmaddon/cells/life_essence_cell_component_16m')
        .itemInputs([
            '#gtceu:wires/double/ruthenium_trinium_americium_neutronate',
            '2x #forge:plates/darmstadtium',
            '3x bmaddon:life_essence_cell_component_4m',
            '4x bloodmagic:demonslate',
            'megacells:accumulation_processor',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('bmaddon:life_essence_cell_component_16m')
        .duration(120)
        .EUt(UV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:bmaddon/cells/life_essence_cell_component_64m')
        .itemInputs([
            '#gtceu:wires/double/copernicium_dysprosium_alloy',
            '2x #forge:plates/neutronium',
            '3x bmaddon:life_essence_cell_component_16m',
            '4x bloodmagic:demonslate',
            'megacells:accumulation_processor',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('bmaddon:life_essence_cell_component_64m')
        .duration(120)
        .EUt(UHV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:bmaddon/cells/life_essence_cell_component_128m')
        .itemInputs([
            '#gtceu:wires/double/copernicium_dysprosium_alloy',
            '2x #forge:plates/neutronium',
            '2x bmaddon:life_essence_cell_component_64m',
            '6x bloodmagic:etherealslate',
            'megacells:accumulation_processor',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('bmaddon:life_essence_cell_component_128m')
        .duration(120)
        .EUt(UHV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:bmaddon/cells/life_essence_cell_component_256m')
        .itemInputs([
            '#gtceu:wires/double/nihonium_bismuth_alloy',
            '2x #forge:plates/corrosive_etrium_alloy',
            '2x bmaddon:life_essence_cell_component_128m',
            '6x bloodmagic:etherealslate',
            'megacells:accumulation_processor',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('bmaddon:life_essence_cell_component_256m')
        .duration(120)
        .EUt(UEV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:bmaddon/cells/life_essence_cell_component_1024m')
        .itemInputs([
            '#gtceu:wires/double/flerovium_terbium_alloy',
            '2x #forge:plates/destructive_scandozirconium',
            '3x bmaddon:life_essence_cell_component_256m',
            '4x bloodmagic:etherealslate',
            'megacells:accumulation_processor',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('bmaddon:life_essence_cell_component_1024m')
        .duration(120)
        .EUt(UIV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:bmaddon/cells/life_essence_cell_component_2048m')
        .itemInputs([
            '#gtceu:wires/double/flerovium_terbium_alloy',
            '2x #forge:plates/destructive_scandozirconium',
            '2x bmaddon:life_essence_cell_component_1024m',
            '6x bloodmagic:etherealslate',
            'megacells:accumulation_processor',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('bmaddon:life_essence_cell_component_2048m')
        .duration(120)
        .EUt(UIV);

    allthemods.recipes.gtceu.canner('gregification:bmaddon/cells/life_essence_storage_cell_1m')
        .itemInputs([
            'megacells:mega_fluid_cell_housing',
            'bmaddon:life_essence_cell_component_1m'
        ])
        .itemOutputs('bmaddon:life_essence_storage_cell_1m')
        .duration(100)
        .EUt(LuV);

    allthemods.recipes.gtceu.canner('gregification:bmaddon/cells/life_essence_storage_cell_4m')
        .itemInputs([
            'megacells:mega_fluid_cell_housing',
            'bmaddon:life_essence_cell_component_4m'
        ])
        .itemOutputs('bmaddon:life_essence_storage_cell_4m')
        .duration(100)
        .EUt(ZPM);

    allthemods.recipes.gtceu.canner('gregification:bmaddon/cells/life_essence_storage_cell_16m')
        .itemInputs([
            'megacells:mega_fluid_cell_housing',
            'bmaddon:life_essence_cell_component_16m'
        ])
        .itemOutputs('bmaddon:life_essence_storage_cell_16m')
        .duration(100)
        .EUt(UV);

    allthemods.recipes.gtceu.canner('gregification:bmaddon/cells/life_essence_storage_cell_64m')
        .itemInputs([
            'megacells:mega_fluid_cell_housing',
            'bmaddon:life_essence_cell_component_64m'
        ])
        .itemOutputs('bmaddon:life_essence_storage_cell_64m')
        .duration(100)
        .EUt(UHV);

    allthemods.recipes.gtceu.canner('gregification:bmaddon/cells/life_essence_storage_cell_128m')
        .itemInputs([
            'megacells:mega_fluid_cell_housing',
            'bmaddon:life_essence_cell_component_128m'
        ])
        .itemOutputs('bmaddon:life_essence_storage_cell_128m')
        .duration(100)
        .EUt(UHV);

    allthemods.recipes.gtceu.canner('gregification:bmaddon/cells/life_essence_storage_cell_256m')
        .itemInputs([
            'megacells:mega_fluid_cell_housing',
            'bmaddon:life_essence_cell_component_256m'
        ])
        .itemOutputs('bmaddon:life_essence_storage_cell_256m')
        .duration(100)
        .EUt(UEV);

    allthemods.recipes.gtceu.canner('gregification:bmaddon/cells/life_essence_storage_cell_1024m')
        .itemInputs([
            'megacells:mega_fluid_cell_housing',
            'bmaddon:life_essence_cell_component_1024m'
        ])
        .itemOutputs('bmaddon:life_essence_storage_cell_1024m')
        .duration(100)
        .EUt(UIV);

    allthemods.recipes.gtceu.canner('gregification:bmaddon/cells/life_essence_storage_cell_2048m')
        .itemInputs([
            'megacells:mega_fluid_cell_housing',
            'bmaddon:life_essence_cell_component_2048m'
        ])
        .itemOutputs('bmaddon:life_essence_storage_cell_2048m')
        .duration(100)
        .EUt(UIV);
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.