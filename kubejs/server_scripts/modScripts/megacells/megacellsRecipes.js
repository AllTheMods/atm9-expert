// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.recipes.gtceu.assembler('gregification:megacells/assembler/radioactive_cell_component')
        .itemInputs([
            '4x ae2:sky_dust',
            'megacells:accumulation_processor',
            'ae2:cell_component_256k',
            'ae2:quartz_vibrant_glass',
            '4x #forge:dense_plates/rheni_zirconium_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('megacells:radioactive_cell_component')
        .duration(600)
        .EUt(UV);

    allthemods.recipes.gtceu.electric_blast_furnace('gregification:megacells/electric_blast_furnace/2x_sky_steel_ingot_blasting')
        .itemInputs([
            '#forge:ingots/iron',
            'ae2:sky_stone_block',
            'ae2:charged_certus_quartz_crystal'
        ])
        .inputFluids('industrialforegoing:ether_gas 1000')
        .itemOutputs('2x megacells:sky_steel_ingot')
        .blastFurnaceTemp(3600)
        .duration(400)
        .EUt(HV);

    allthemods.recipes.gtceu.forming_press('gregification:megacells/forming_press/printed_accumulation_circuit')
        .notConsumable('megacells:accumulation_processor_press')
        .itemInputs('megacells:sky_steel_ingot')
        .itemOutputs('megacells:printed_accumulation_processor')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.forming_press('gregification:megacells/forming_press/universal/printed_accumulation_circuit')
        .notConsumable('kubejs:universal_addon_press')
        .itemInputs('megacells:sky_steel_ingot')
        .itemOutputs('megacells:printed_accumulation_processor')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.forming_press('gregification:megacells/forming_press/ultimate_universal/printed_accumulation_circuit')
        .notConsumable('kubejs:ultimate_universal_press')
        .itemInputs('megacells:sky_steel_ingot')
        .itemOutputs('megacells:printed_accumulation_processor')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.forming_press('gregification:megacells/forming_press/accumulation_circuit')
        .itemInputs([
            'megacells:printed_accumulation_processor',
            'ae2:fluix_dust',
            'ae2:printed_silicon'
        ])
        .itemOutputs('megacells:accumulation_processor')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:megacells/circuit_assembler/4x_accumulation_processor')
        .itemInputs([
            'gtceu:advanced_soc',
            'megacells:printed_accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('4x megacells:accumulation_processor')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/assembler/mega_network_casing')
        .itemInputs([
            'gtceu:network_casing',
            '4x #forge:ingots/sky_steel',
            '2x megacells:accumulation_processor',
            '2x #gtceu:circuits/luv',
            'gtceu:luv_emitter',
            'gtceu:luv_sensor',
            '2x #forge:plates/rhodium_plated_palladium'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('gtceu:mega_network_casing')
        .duration(600)
        .EUt(LuV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:megacells/cells/cell_component_16m')
        .itemInputs([
            '#gtceu:wires/double/ruthenium_trinium_americium_neutronate',
            '2x #forge:plates/darmstadtium',
            '3x megacells:cell_component_4m',
            'megacells:accumulation_processor',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('megacells:cell_component_16m')
        .duration(120)
        .EUt(UV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:megacells/cells/cell_component_1m')
        .itemInputs([
            '#gtceu:wires/double/uranium_rhodium_dinaquadide',
            '2x #forge:plates/rhodium_plated_palladium',
            '3x ae2:cell_component_256k',
            'megacells:accumulation_processor',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('megacells:cell_component_1m')
        .duration(120)
        .EUt(LuV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:megacells/cells/cell_component_256m')
        .itemInputs([
            '#gtceu:wires/double/nihonium_bismuth_alloy',
            '2x #forge:plates/corrosive_etrium_alloy',
            '3x megacells:cell_component_64m',
            'megacells:accumulation_processor',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('megacells:cell_component_256m')
        .duration(120)
        .EUt(UEV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:megacells/cells/cell_component_4m')
        .itemInputs([
            '#gtceu:wires/double/enriched_naquadah_trinium_europium_duranide',
            '2x #forge:plates/naquadah_alloy',
            '3x megacells:cell_component_1m',
            'megacells:accumulation_processor',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('megacells:cell_component_4m')
        .duration(120)
        .EUt(ZPM);

    allthemods.recipes.gtceu.circuit_assembler('gregification:megacells/cells/cell_component_64m')
        .itemInputs([
            '#gtceu:wires/double/copernicium_dysprosium_alloy',
            '2x #forge:plates/neutronium',
            '3x megacells:cell_component_16m',
            'megacells:accumulation_processor',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('megacells:cell_component_64m')
        .duration(120)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/mega_chemical_cell_housing')
        .itemInputs([
            '2x ae2:quartz_vibrant_glass',
            '2x #forge:ingots/sky_steel',
            '3x #forge:plates/osmium',
            '4x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:mega_chemical_cell_housing')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/mega_fluid_cell_housing')
        .itemInputs([
            '2x ae2:quartz_vibrant_glass',
            '2x #forge:ingots/sky_steel',
            '3x #forge:plates/copper',
            '4x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:mega_fluid_cell_housing')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/mega_item_cell_housing')
        .itemInputs([
            '2x ae2:quartz_vibrant_glass',
            '2x #forge:ingots/sky_steel',
            '3x #forge:plates/rhodium_plated_palladium',
            '4x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:mega_item_cell_housing')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/mega_mana_cell_housing')
        .itemInputs([
            '2x ae2:quartz_vibrant_glass',
            '2x #forge:ingots/sky_steel',
            '3x #forge:plates/terrasteel',
            '4x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:mega_mana_cell_housing')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/portable/portable_chemical_cell_16m')
        .itemInputs([
            'ae2:chest',
            'megacells:cell_component_16m',
            'ae2:dense_energy_cell',
            'megacells:mega_chemical_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:portable_chemical_cell_16m')
        .duration(200)
        .EUt(UV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/portable/portable_chemical_cell_1m')
        .itemInputs([
            'ae2:chest',
            'megacells:cell_component_1m',
            'ae2:dense_energy_cell',
            'megacells:mega_chemical_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:portable_chemical_cell_1m')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/portable/portable_chemical_cell_256m')
        .itemInputs([
            'ae2:chest',
            'megacells:cell_component_256m',
            'ae2:dense_energy_cell',
            'megacells:mega_chemical_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:portable_chemical_cell_256m')
        .duration(200)
        .EUt(UEV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/portable/portable_chemical_cell_4m')
        .itemInputs([
            'ae2:chest',
            'megacells:cell_component_4m',
            'ae2:dense_energy_cell',
            'megacells:mega_chemical_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:portable_chemical_cell_4m')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/portable/portable_chemical_cell_64m')
        .itemInputs([
            'ae2:chest',
            'megacells:cell_component_64m',
            'ae2:dense_energy_cell',
            'megacells:mega_chemical_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:portable_chemical_cell_64m')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/portable/portable_fluid_cell_16m')
        .itemInputs([
            'ae2:chest',
            'megacells:cell_component_16m',
            'ae2:dense_energy_cell',
            'megacells:mega_fluid_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:portable_fluid_cell_16m')
        .duration(200)
        .EUt(UV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/portable/portable_fluid_cell_1m')
        .itemInputs([
            'ae2:chest',
            'megacells:cell_component_1m',
            'ae2:dense_energy_cell',
            'megacells:mega_fluid_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:portable_fluid_cell_1m')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/portable/portable_fluid_cell_256m')
        .itemInputs([
            'ae2:chest',
            'megacells:cell_component_256m',
            'ae2:dense_energy_cell',
            'megacells:mega_fluid_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:portable_fluid_cell_256m')
        .duration(200)
        .EUt(UEV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/portable/portable_fluid_cell_4m')
        .itemInputs([
            'ae2:chest',
            'megacells:cell_component_4m',
            'ae2:dense_energy_cell',
            'megacells:mega_fluid_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:portable_fluid_cell_4m')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/portable/portable_fluid_cell_64m')
        .itemInputs([
            'ae2:chest',
            'megacells:cell_component_64m',
            'ae2:dense_energy_cell',
            'megacells:mega_fluid_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:portable_fluid_cell_64m')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/portable/portable_item_cell_16m')
        .itemInputs([
            'ae2:chest',
            'megacells:cell_component_16m',
            'ae2:dense_energy_cell',
            'megacells:mega_item_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:portable_item_cell_16m')
        .duration(200)
        .EUt(UV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/portable/portable_item_cell_1m')
        .itemInputs([
            'ae2:chest',
            'megacells:cell_component_1m',
            'ae2:dense_energy_cell',
            'megacells:mega_item_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:portable_item_cell_1m')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/portable/portable_item_cell_256m')
        .itemInputs([
            'ae2:chest',
            'megacells:cell_component_256m',
            'ae2:dense_energy_cell',
            'megacells:mega_item_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:portable_item_cell_256m')
        .duration(200)
        .EUt(UEV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/portable/portable_item_cell_4m')
        .itemInputs([
            'ae2:chest',
            'megacells:cell_component_4m',
            'ae2:dense_energy_cell',
            'megacells:mega_item_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:portable_item_cell_4m')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/portable/portable_item_cell_64m')
        .itemInputs([
            'ae2:chest',
            'megacells:cell_component_64m',
            'ae2:dense_energy_cell',
            'megacells:mega_item_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:portable_item_cell_64m')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/portable/portable_mana_cell_16m')
        .itemInputs([
            'ae2:chest',
            'megacells:cell_component_16m',
            'ae2:dense_energy_cell',
            'megacells:mega_mana_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:portable_mana_cell_16m')
        .duration(200)
        .EUt(UV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/portable/portable_mana_cell_1m')
        .itemInputs([
            'ae2:chest',
            'megacells:cell_component_1m',
            'ae2:dense_energy_cell',
            'megacells:mega_mana_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:portable_mana_cell_1m')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/portable/portable_mana_cell_256m')
        .itemInputs([
            'ae2:chest',
            'megacells:cell_component_256m',
            'ae2:dense_energy_cell',
            'megacells:mega_mana_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:portable_mana_cell_256m')
        .duration(200)
        .EUt(UEV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/portable/portable_mana_cell_4m')
        .itemInputs([
            'ae2:chest',
            'megacells:cell_component_4m',
            'ae2:dense_energy_cell',
            'megacells:mega_mana_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:portable_mana_cell_4m')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/portable/portable_mana_cell_64m')
        .itemInputs([
            'ae2:chest',
            'megacells:cell_component_64m',
            'ae2:dense_energy_cell',
            'megacells:mega_mana_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:portable_mana_cell_64m')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/portable/portable_source_cell_16m')
        .itemInputs([
            'ae2:chest',
            'megacells:cell_component_16m',
            'ae2:dense_energy_cell',
            'megacells:mega_source_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:portable_source_cell_16m')
        .duration(200)
        .EUt(UV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/portable/portable_source_cell_1m')
        .itemInputs([
            'ae2:chest',
            'megacells:cell_component_1m',
            'ae2:dense_energy_cell',
            'megacells:mega_source_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:portable_source_cell_1m')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/portable/portable_source_cell_256m')
        .itemInputs([
            'ae2:chest',
            'megacells:cell_component_256m',
            'ae2:dense_energy_cell',
            'megacells:mega_source_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:portable_source_cell_256m')
        .duration(200)
        .EUt(UEV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/portable/portable_source_cell_4m')
        .itemInputs([
            'ae2:chest',
            'megacells:cell_component_4m',
            'ae2:dense_energy_cell',
            'megacells:mega_source_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:portable_source_cell_4m')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:megacells/cells/portable/portable_source_cell_64m')
        .itemInputs([
            'ae2:chest',
            'megacells:cell_component_64m',
            'ae2:dense_energy_cell',
            'megacells:mega_source_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:portable_source_cell_64m')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.canner('gregification:megacells/cells/standard/bulk_item_cell')
        .itemInputs([
            'megacells:mega_item_cell_housing',
            'megacells:bulk_cell_component'
        ])
        .itemOutputs('megacells:bulk_item_cell')
        .duration(100)
        .EUt(LuV);

    allthemods.recipes.gtceu.canner('gregification:megacells/cells/standard/chemical_storage_cell_16m_with_housing')
        .itemInputs([
            'megacells:mega_chemical_cell_housing',
            'megacells:cell_component_16m'
        ])
        .itemOutputs('megacells:chemical_storage_cell_16m')
        .duration(100)
        .EUt(UV);

    allthemods.recipes.gtceu.canner('gregification:megacells/cells/standard/chemical_storage_cell_1m_with_housing')
        .itemInputs([
            'megacells:mega_chemical_cell_housing',
            'megacells:cell_component_1m'
        ])
        .itemOutputs('megacells:chemical_storage_cell_1m')
        .duration(100)
        .EUt(LuV);

    allthemods.recipes.gtceu.canner('gregification:megacells/cells/standard/chemical_storage_cell_256m_with_housing')
        .itemInputs([
            'megacells:mega_chemical_cell_housing',
            'megacells:cell_component_256m'
        ])
        .itemOutputs('megacells:chemical_storage_cell_256m')
        .duration(100)
        .EUt(UEV);

    allthemods.recipes.gtceu.canner('gregification:megacells/cells/standard/chemical_storage_cell_4m_with_housing')
        .itemInputs([
            'megacells:mega_chemical_cell_housing',
            'megacells:cell_component_4m'
        ])
        .itemOutputs('megacells:chemical_storage_cell_4m')
        .duration(100)
        .EUt(ZPM);

    allthemods.recipes.gtceu.canner('gregification:megacells/cells/standard/chemical_storage_cell_64m_with_housing')
        .itemInputs([
            'megacells:mega_chemical_cell_housing',
            'megacells:cell_component_64m'
        ])
        .itemOutputs('megacells:chemical_storage_cell_64m')
        .duration(100)
        .EUt(UHV);

    allthemods.recipes.gtceu.canner('gregification:megacells/cells/standard/fluid_storage_cell_16m_with_housing')
        .itemInputs([
            'megacells:mega_fluid_cell_housing',
            'megacells:cell_component_16m'
        ])
        .itemOutputs('megacells:fluid_storage_cell_16m')
        .duration(100)
        .EUt(UV);

    allthemods.recipes.gtceu.canner('gregification:megacells/cells/standard/fluid_storage_cell_1m_with_housing')
        .itemInputs([
            'megacells:mega_fluid_cell_housing',
            'megacells:cell_component_1m'
        ])
        .itemOutputs('megacells:fluid_storage_cell_1m')
        .duration(100)
        .EUt(LuV);

    allthemods.recipes.gtceu.canner('gregification:megacells/cells/standard/fluid_storage_cell_256m_with_housing')
        .itemInputs([
            'megacells:mega_fluid_cell_housing',
            'megacells:cell_component_256m'
        ])
        .itemOutputs('megacells:fluid_storage_cell_256m')
        .duration(100)
        .EUt(UEV);

    allthemods.recipes.gtceu.canner('gregification:megacells/cells/standard/fluid_storage_cell_4m_with_housing')
        .itemInputs([
            'megacells:mega_fluid_cell_housing',
            'megacells:cell_component_4m'
        ])
        .itemOutputs('megacells:fluid_storage_cell_4m')
        .duration(100)
        .EUt(ZPM);

    allthemods.recipes.gtceu.canner('gregification:megacells/cells/standard/fluid_storage_cell_64m_with_housing')
        .itemInputs([
            'megacells:mega_fluid_cell_housing',
            'megacells:cell_component_64m'
        ])
        .itemOutputs('megacells:fluid_storage_cell_64m')
        .duration(100)
        .EUt(UHV);

    allthemods.recipes.gtceu.canner('gregification:megacells/cells/standard/item_storage_cell_16m_with_housing')
        .itemInputs([
            'megacells:mega_item_cell_housing',
            'megacells:cell_component_16m'
        ])
        .itemOutputs('megacells:item_storage_cell_16m')
        .duration(100)
        .EUt(UV);

    allthemods.recipes.gtceu.canner('gregification:megacells/cells/standard/item_storage_cell_1m_with_housing')
        .itemInputs([
            'megacells:mega_item_cell_housing',
            'megacells:cell_component_1m'
        ])
        .itemOutputs('megacells:item_storage_cell_1m')
        .duration(100)
        .EUt(LuV);

    allthemods.recipes.gtceu.canner('gregification:megacells/cells/standard/item_storage_cell_256m_with_housing')
        .itemInputs([
            'megacells:mega_item_cell_housing',
            'megacells:cell_component_256m'
        ])
        .itemOutputs('megacells:item_storage_cell_256m')
        .duration(100)
        .EUt(UEV);

    allthemods.recipes.gtceu.canner('gregification:megacells/cells/standard/item_storage_cell_4m_with_housing')
        .itemInputs([
            'megacells:mega_item_cell_housing',
            'megacells:cell_component_4m'
        ])
        .itemOutputs('megacells:item_storage_cell_4m')
        .duration(100)
        .EUt(ZPM);

    allthemods.recipes.gtceu.canner('gregification:megacells/cells/standard/item_storage_cell_64m_with_housing')
        .itemInputs([
            'megacells:mega_item_cell_housing',
            'megacells:cell_component_64m'
        ])
        .itemOutputs('megacells:item_storage_cell_64m')
        .duration(100)
        .EUt(UHV);

    allthemods.recipes.gtceu.canner('gregification:megacells/cells/standard/mana_storage_cell_16m_with_housing')
        .itemInputs([
            'megacells:mega_mana_cell_housing',
            'megacells:cell_component_16m'
        ])
        .itemOutputs('megacells:mana_storage_cell_16m')
        .duration(100)
        .EUt(UV);

    allthemods.recipes.gtceu.canner('gregification:megacells/cells/standard/mana_storage_cell_1m_with_housing')
        .itemInputs([
            'megacells:mega_mana_cell_housing',
            'megacells:cell_component_1m'
        ])
        .itemOutputs('megacells:mana_storage_cell_1m')
        .duration(100)
        .EUt(LuV);

    allthemods.recipes.gtceu.canner('gregification:megacells/cells/standard/mana_storage_cell_256m_with_housing')
        .itemInputs([
            'megacells:mega_mana_cell_housing',
            'megacells:cell_component_256m'
        ])
        .itemOutputs('megacells:mana_storage_cell_256m')
        .duration(100)
        .EUt(UEV);

    allthemods.recipes.gtceu.canner('gregification:megacells/cells/standard/mana_storage_cell_4m_with_housing')
        .itemInputs([
            'megacells:mega_mana_cell_housing',
            'megacells:cell_component_4m'
        ])
        .itemOutputs('megacells:mana_storage_cell_4m')
        .duration(100)
        .EUt(ZPM);

    allthemods.recipes.gtceu.canner('gregification:megacells/cells/standard/mana_storage_cell_64m_with_housing')
        .itemInputs([
            'megacells:mega_mana_cell_housing',
            'megacells:cell_component_64m'
        ])
        .itemOutputs('megacells:mana_storage_cell_64m')
        .duration(100)
        .EUt(UHV);

    allthemods.recipes.gtceu.canner('gregification:megacells/cells/standard/radioactive_chemical_cell')
        .itemInputs([
            'megacells:mega_chemical_cell_housing',
            'megacells:radioactive_cell_component'
        ])
        .itemOutputs('megacells:radioactive_chemical_cell')
        .duration(100)
        .EUt(UV);

    allthemods.recipes.gtceu.canner('gregification:megacells/cells/standard/source_storage_cell_16m')
        .itemInputs([
            'megacells:mega_source_cell_housing',
            'megacells:cell_component_16m'
        ])
        .itemOutputs('megacells:source_storage_cell_16m')
        .duration(100)
        .EUt(UV);

    allthemods.recipes.gtceu.canner('gregification:megacells/cells/standard/source_storage_cell_1m')
        .itemInputs([
            'megacells:mega_source_cell_housing',
            'megacells:cell_component_1m'
        ])
        .itemOutputs('megacells:source_storage_cell_1m')
        .duration(100)
        .EUt(LuV);

    allthemods.recipes.gtceu.canner('gregification:megacells/cells/standard/source_storage_cell_256m')
        .itemInputs([
            'megacells:mega_source_cell_housing',
            'megacells:cell_component_256m'
        ])
        .itemOutputs('megacells:source_storage_cell_256m')
        .duration(100)
        .EUt(UEV);

    allthemods.recipes.gtceu.canner('gregification:megacells/cells/standard/source_storage_cell_4m')
        .itemInputs([
            'megacells:mega_source_cell_housing',
            'megacells:cell_component_4m'
        ])
        .itemOutputs('megacells:source_storage_cell_4m')
        .duration(100)
        .EUt(ZPM);

    allthemods.recipes.gtceu.canner('gregification:megacells/cells/standard/source_storage_cell_64m')
        .itemInputs([
            'megacells:mega_source_cell_housing',
            'megacells:cell_component_64m'
        ])
        .itemOutputs('megacells:source_storage_cell_64m')
        .duration(100)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/crafting/16m_crafting_storage')
        .itemInputs([
            'megacells:mega_crafting_unit',
            'megacells:cell_component_16m',
            '4x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:16m_crafting_storage')
        .duration(200)
        .EUt(UV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/crafting/1m_crafting_storage')
        .itemInputs([
            'megacells:mega_crafting_unit',
            'megacells:cell_component_1m',
            '4x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:1m_crafting_storage')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/crafting/256m_crafting_storage')
        .itemInputs([
            'megacells:mega_crafting_unit',
            'megacells:cell_component_256m',
            '4x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:256m_crafting_storage')
        .duration(200)
        .EUt(UEV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/crafting/4m_crafting_storage')
        .itemInputs([
            'megacells:mega_crafting_unit',
            'megacells:cell_component_4m',
            '4x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:4m_crafting_storage')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:megacells/crafting/64m_crafting_storage')
        .itemInputs([
            'megacells:mega_crafting_unit',
            'megacells:cell_component_64m',
            '4x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:64m_crafting_storage')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:megacells/crafting/bulk_cell_component')
        .itemInputs([
            'ae2:spatial_cell_component_2',
            'megacells:cell_component_1m',
            '2x megacells:accumulation_processor',
            'gtceu:luv_field_generator',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('megacells:bulk_cell_component')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/crafting/compression_card')
        .itemInputs([
            'ae2:advanced_card',
            '4x ae2:matter_ball',
            'gtceu:luv_electric_piston'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:compression_card')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/crafting/decompression_module')
        .itemInputs([
            'megacells:compression_card',
            'gtceu:luv_robot_arm',
            'megacells:accumulation_processor',
            'ae2:calculation_processor',
            'ae2:engineering_processor',
            'ae2:logic_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:decompression_module')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/crafting/greater_energy_card')
        .itemInputs([
            'ae2:advanced_card',
            'megacells:mega_energy_cell'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:greater_energy_card')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/crafting/greater_energy_card_upgraded')
        .itemInputs([
            'ae2:energy_card',
            'megacells:mega_energy_cell'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:greater_energy_card')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/crafting/mega_crafting_accelerator')
        .itemInputs([
            'megacells:mega_crafting_unit',
            '2x gtceu:luv_electric_motor',
            '4x ae2:crafting_accelerator',
            'megacells:accumulation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:mega_crafting_accelerator')
        .circuit(1)
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/crafting/mega_crafting_monitor')
        .itemInputs([
            'megacells:mega_crafting_unit',
            'gtceu:computer_monitor_cover',
            'ae2:storage_monitor'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:mega_crafting_monitor')
        .duration(200)
        .EUt(LuV);

    allthemods.shaped('megacells:mega_crafting_unit', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/rhodium_plated_palladium',
        T: 'megacells:accumulation_processor',
        S: '#gtceu:circuits/luv',
        N: 'gtceu:mega_network_casing',
        B: 'ae2:crafting_unit'
    }).id('gregification:megacells/crafting/mega_crafting_unit')

    allthemods.recipes.gtceu.assembler('gregification:megacells/crafting/mega_energy_cell')
        .itemInputs([
            '4x ae2:dense_energy_cell',
            '2x gtceu:lapotronic_energy_orb',
            'gtceu:mega_network_casing',
            '4x #forge:plates/rhodium_plated_palladium',
            'gtceu:luv_field_generator'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('megacells:mega_energy_cell')
        .duration(400)
        .EUt(LuV);

    allthemods.recipes.gtceu.forming_press('gregification:megacells/inscriber/accumulation_processor_press')
        .itemInputs([
            'ae2:engineering_processor_press',
            'ae2:singularity',
            'ae2:calculation_processor_press'
        ])
        .itemOutputs('megacells:accumulation_processor_press')
        .duration(400)
        .EUt(EV);

    allthemods.recipes.gtceu.forming_press('gregification:megacells/inscriber/accumulation_processor_press_extra')
        .notConsumable('megacells:accumulation_processor_press')
        .itemInputs('4x #forge:plates/titanium')
        .itemOutputs('megacells:accumulation_processor_press')
        .duration(400)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:megacells/network/cell_dock')
        .itemInputs([
            'gtceu:mega_network_casing',
            '2x gtceu:luv_conveyor_module',
            '2x megacells:accumulation_processor',
            '4x ae2:fluix_glass_cable'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('4x megacells:cell_dock')
        .duration(400)
        .EUt(LuV);

    allthemods.shaped('megacells:mega_emc_interface', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/darmstadtium',
        T: 'gtceu:uv_conveyor_module',
        S: '#forge:plates/red_matter',
        N: '#appliede:emc_interface',
        B: '#megacells:mega_interface'
    }).id('gregification:megacells/network/mega_emc_interface')

    allthemods.shaped('megacells:mega_interface', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/vibrant_alloy',
        T: 'gtceu:ev_conveyor_module',
        S: '#ae2:interface',
        N: 'gtceu:network_casing',
        B: '#gtceu:circuits/ev'
    }).id('gregification:megacells/network/mega_interface')

    allthemods.shaped('megacells:mega_pattern_provider', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/vibrant_alloy',
        T: 'gtceu:ev_robot_arm',
        S: '#ae2:pattern_provider',
        N: 'gtceu:network_casing',
        B: '#gtceu:circuits/ev'
    }).id('gregification:megacells/network/mega_pattern_provider')
})
