// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.recipes.gtceu.electric_blast_furnace('gregification:appflux/electric_blast_furnace/2x_sky_harden_insulating_resin_blasting')
        .itemInputs([
            'appflux:redstone_crystal',
            'ae2:sky_stone_block',
            'appflux:harden_insulating_resin'
        ])
        .inputFluids('minecraft:lava 1000')
        .itemOutputs('2x appflux:sky_harden_insulating_resin')
        .blastFurnaceTemp(3600)
        .duration(400)
        .EUt(HV);

    allthemods.recipes.gtceu.forming_press('gregification:appflux/forming_press/printed_energy_circuit')
        .notConsumable('appflux:energy_processor_press')
        .itemInputs('appflux:charged_redstone')
        .itemOutputs('appflux:printed_energy_processor')
        .duration(120)
        .EUt(EV);

    allthemods.recipes.gtceu.forming_press('gregification:appflux/forming_press/universal/printed_energy_circuit')
        .notConsumable('kubejs:universal_addon_press')
        .itemInputs('appflux:charged_redstone')
        .itemOutputs('appflux:printed_energy_processor')
        .duration(120)
        .EUt(EV);

    allthemods.recipes.gtceu.forming_press('gregification:appflux/forming_press/ultimate_universal/printed_energy_circuit')
        .notConsumable('kubejs:ultimate_universal_press')
        .itemInputs('appflux:charged_redstone')
        .itemOutputs('appflux:printed_energy_processor')
        .duration(120)
        .EUt(EV);

    allthemods.recipes.gtceu.forming_press('gregification:appflux/forming_press/energy_circuit')
        .itemInputs([
            'appflux:printed_energy_processor',
            'minecraft:redstone',
            'ae2:printed_silicon'
        ])
        .itemOutputs('appflux:energy_processor')
        .duration(120)
        .EUt(EV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:appflux/circuit_assembler/4x_energy_processor')
        .itemInputs([
            'gtceu:soc',
            'appflux:printed_energy_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('4x appflux:energy_processor')
        .duration(120)
        .EUt(EV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:appflux/16k_core')
        .itemInputs([
            '#gtceu:wires/double/mercury_barium_calcium_cuprate',
            '3x appflux:core_4k',
            'ae2:calculation_processor',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('appflux:core_16k')
        .duration(120)
        .EUt(HV);

    allthemods.recipes.gtceu.canner('gregification:appflux/16k_fe_cell_assemble')
        .itemInputs([
            'appflux:fe_cell_housing',
            'appflux:core_16k'
        ])
        .itemOutputs('appflux:fe_16k_cell')
        .duration(100)
        .EUt(HV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:appflux/1k_core')
        .itemInputs([
            '#gtceu:wires/double/manganese_phosphide',
            '2x appflux:redstone_crystal',
            'ae2:logic_processor',
            '#gtceu:circuits/mv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('appflux:core_1k')
        .duration(120)
        .EUt(MV);

    allthemods.recipes.gtceu.canner('gregification:appflux/1k_fe_cell_assemble')
        .itemInputs([
            'appflux:fe_cell_housing',
            'appflux:core_1k'
        ])
        .itemOutputs('appflux:fe_1k_cell')
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:appflux/256k_core')
        .itemInputs([
            '#gtceu:wires/double/indium_tin_barium_titanium_cuprate',
            '2x #forge:plates/vibrant_alloy',
            '3x appflux:core_64k',
            'appflux:energy_processor',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('appflux:core_256k')
        .duration(120)
        .EUt(IV);

    allthemods.recipes.gtceu.canner('gregification:appflux/256k_fe_cell_assemble')
        .itemInputs([
            'appflux:fe_cell_housing',
            'appflux:core_256k'
        ])
        .itemOutputs('appflux:fe_256k_cell')
        .duration(100)
        .EUt(IV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:appflux/4k_core')
        .itemInputs([
            '#gtceu:wires/double/magnesium_diboride',
            '3x appflux:core_1k',
            'ae2:calculation_processor',
            'ae2:quartz_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('appflux:core_4k')
        .duration(120)
        .EUt(MV);

    allthemods.recipes.gtceu.canner('gregification:appflux/4k_fe_cell_assemble')
        .itemInputs([
            'appflux:fe_cell_housing',
            'appflux:core_4k'
        ])
        .itemOutputs('appflux:fe_4k_cell')
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:appflux/64k_core')
        .itemInputs([
            '#gtceu:wires/double/uranium_triplatinum',
            '3x appflux:core_16k',
            'appflux:energy_processor',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('appflux:core_64k')
        .duration(120)
        .EUt(EV);

    allthemods.recipes.gtceu.canner('gregification:appflux/64k_fe_cell_assemble')
        .itemInputs([
            'appflux:fe_cell_housing',
            'appflux:core_64k'
        ])
        .itemOutputs('appflux:fe_64k_cell')
        .duration(100)
        .EUt(EV);

    allthemods.recipes.gtceu.electric_blast_furnace('gregification:appflux/blasting/harden_resin')
        .itemInputs('appflux:insulating_resin')
        .itemOutputs('appflux:harden_insulating_resin')
        .blastFurnaceTemp(2700)
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.polarizer('gregification:appflux/charger/charge_redstone')
        .itemInputs('appflux:redstone_crystal')
        .itemOutputs('appflux:charged_redstone')
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.laser_engraver('gregification:appflux/charger/energy_press')
        .notConsumable('#forge:lenses/red')
        .itemInputs('#forge:storage_blocks/steel')
        .itemOutputs('appflux:energy_processor_press')
        .duration(400)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:appflux/fe_housing')
        .itemInputs([
            '2x ae2:quartz_glass',
            '3x #forge:ingots/insulating_resin',
            '2x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('appflux:fe_cell_housing')
        .duration(200)
        .EUt(MV);

    allthemods.shaped('appflux:flux_accessor', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/vibrant_alloy',
        T: 'gtceu:ev_emitter',
        S: 'appflux:energy_processor',
        N: 'ae2:energy_acceptor',
        B: 'gtceu:ev_sensor'
    }).id('gregification:appflux/flux_accessor')

    allthemods.recipes.gtceu.assembler('gregification:appflux/induction_card')
        .itemInputs([
            'appflux:flux_accessor',
            'ae2:basic_card',
            'appflux:energy_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('appflux:induction_card')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.forming_press('gregification:appflux/inscriber/energy_press')
        .notConsumable('appflux:energy_processor_press')
        .itemInputs('4x #forge:plates/steel')
        .itemOutputs('appflux:energy_processor_press')
        .duration(400)
        .EUt(HV);

    allthemods.recipes.gtceu.mixer('gregification:appflux/insulating_resin')
        .itemInputs([
            '2x minecraft:cactus',
            'minecraft:bone_meal',
            '#forge:silicon',
            'minecraft:slime_ball',
            '#forge:dusts/glowstone'
        ])
        .inputFluids('minecraft:water 1000')
        .itemOutputs('appflux:insulating_resin')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:appflux/mega/16m_core')
        .itemInputs([
            '#gtceu:wires/double/ruthenium_trinium_americium_neutronate',
            '2x #forge:plates/darmstadtium',
            '3x appflux:core_4m',
            'appflux:energy_processor',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('appflux:core_16m')
        .duration(120)
        .EUt(UV);

    allthemods.recipes.gtceu.canner('gregification:appflux/mega/16m_fe_cell_assemble')
        .itemInputs([
            'appflux:mega_fe_cell_housing',
            'appflux:core_16m'
        ])
        .itemOutputs('appflux:fe_16m_cell')
        .duration(100)
        .EUt(UV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:appflux/mega/1m_core')
        .itemInputs([
            '#gtceu:wires/double/uranium_rhodium_dinaquadide',
            '2x #forge:plates/rhodium_plated_palladium',
            '3x appflux:core_256k',
            'appflux:energy_processor',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('appflux:core_1m')
        .duration(120)
        .EUt(LuV);

    allthemods.recipes.gtceu.canner('gregification:appflux/mega/1m_fe_cell_assemble')
        .itemInputs([
            'appflux:mega_fe_cell_housing',
            'appflux:core_1m'
        ])
        .itemOutputs('appflux:fe_1m_cell')
        .duration(100)
        .EUt(LuV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:appflux/mega/256m_core')
        .itemInputs([
            '#gtceu:wires/double/nihonium_bismuth_alloy',
            '2x #forge:plates/corrosive_etrium_alloy',
            '3x appflux:core_64m',
            'appflux:energy_processor',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('appflux:core_256m')
        .duration(120)
        .EUt(UEV);

    allthemods.recipes.gtceu.canner('gregification:appflux/mega/256m_fe_cell_assemble')
        .itemInputs([
            'appflux:mega_fe_cell_housing',
            'appflux:core_256m'
        ])
        .itemOutputs('appflux:fe_256m_cell')
        .duration(100)
        .EUt(UEV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:appflux/mega/4m_core')
        .itemInputs([
            '#gtceu:wires/double/enriched_naquadah_trinium_europium_duranide',
            '2x #forge:plates/naquadah_alloy',
            '3x appflux:core_1m',
            'appflux:energy_processor',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('appflux:core_4m')
        .duration(120)
        .EUt(ZPM);

    allthemods.recipes.gtceu.canner('gregification:appflux/mega/4m_fe_cell_assemble')
        .itemInputs([
            'appflux:mega_fe_cell_housing',
            'appflux:core_4m'
        ])
        .itemOutputs('appflux:fe_4m_cell')
        .duration(100)
        .EUt(ZPM);

    allthemods.recipes.gtceu.circuit_assembler('gregification:appflux/mega/64m_core')
        .itemInputs([
            '#gtceu:wires/double/copernicium_dysprosium_alloy',
            '2x #forge:plates/neutronium',
            '3x appflux:core_16m',
            'appflux:energy_processor',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('appflux:core_64m')
        .duration(120)
        .EUt(UHV);

    allthemods.recipes.gtceu.canner('gregification:appflux/mega/64m_fe_cell_assemble')
        .itemInputs([
            'appflux:mega_fe_cell_housing',
            'appflux:core_64m'
        ])
        .itemOutputs('appflux:fe_64m_cell')
        .duration(100)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:appflux/mega/fe_housing')
        .itemInputs([
            '2x ae2:quartz_vibrant_glass',
            '3x #forge:ingots/sky_insulating_resin',
            '4x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('appflux:mega_fe_cell_housing')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:appflux/tools/fe_16k_portable_cell')
        .itemInputs([
            'ae2:chest',
            'appflux:core_16k',
            'ae2:energy_cell',
            'appflux:fe_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('appflux:fe_16k_portable_cell')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:appflux/tools/fe_16m_portable_cell')
        .itemInputs([
            'ae2:chest',
            'appflux:core_16m',
            'ae2:dense_energy_cell',
            'appflux:mega_fe_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('appflux:fe_16m_portable_cell')
        .duration(200)
        .EUt(UV);

    allthemods.recipes.gtceu.assembler('gregification:appflux/tools/fe_1k_portable_cell')
        .itemInputs([
            'ae2:chest',
            'appflux:core_1k',
            'ae2:energy_cell',
            'appflux:fe_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('appflux:fe_1k_portable_cell')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:appflux/tools/fe_1m_portable_cell')
        .itemInputs([
            'ae2:chest',
            'appflux:core_1m',
            'ae2:dense_energy_cell',
            'appflux:mega_fe_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('appflux:fe_1m_portable_cell')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:appflux/tools/fe_256k_portable_cell')
        .itemInputs([
            'ae2:chest',
            'appflux:core_256k',
            'ae2:energy_cell',
            'appflux:fe_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('appflux:fe_256k_portable_cell')
        .duration(200)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:appflux/tools/fe_256m_portable_cell')
        .itemInputs([
            'ae2:chest',
            'appflux:core_256m',
            'ae2:dense_energy_cell',
            'appflux:mega_fe_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('appflux:fe_256m_portable_cell')
        .duration(200)
        .EUt(UEV);

    allthemods.recipes.gtceu.assembler('gregification:appflux/tools/fe_4k_portable_cell')
        .itemInputs([
            'ae2:chest',
            'appflux:core_4k',
            'ae2:energy_cell',
            'appflux:fe_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('appflux:fe_4k_portable_cell')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:appflux/tools/fe_4m_portable_cell')
        .itemInputs([
            'ae2:chest',
            'appflux:core_4m',
            'ae2:dense_energy_cell',
            'appflux:mega_fe_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('appflux:fe_4m_portable_cell')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:appflux/tools/fe_64k_portable_cell')
        .itemInputs([
            'ae2:chest',
            'appflux:core_64k',
            'ae2:energy_cell',
            'appflux:fe_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('appflux:fe_64k_portable_cell')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:appflux/tools/fe_64m_portable_cell')
        .itemInputs([
            'ae2:chest',
            'appflux:core_64m',
            'ae2:dense_energy_cell',
            'appflux:mega_fe_cell_housing'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('appflux:fe_64m_portable_cell')
        .duration(200)
        .EUt(UHV);

    allthemods.recipes.gtceu.autoclave('gregification:appflux/transform/redstone_crystal')
        .itemInputs([
            '#forge:storage_blocks/redstone',
            '#forge:dusts/fluix'
        ])
        .inputFluids('#forge:distilled_water 250')
        .itemOutputs('appflux:redstone_crystal')
        .duration(200)
        .EUt(MV);
})
