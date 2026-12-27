// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const addImplosion = (itemsIn, itemOut, blast, duration, eu, rID) => {
        const explosives = [
            { id: 'industrial_tnt', item: 'gtceu:industrial_tnt', count: 1 },
            { id: 'dynamite', item: 'gtceu:dynamite', count: 2 },
            { id: 'tnt', item: 'minecraft:tnt', count: 4 },
            { id: 'powderbarrel', item: 'gtceu:powderbarrel', count: 8 }
        ];
        explosives.forEach(explosive => {
            allthemods.recipes.gtceu.implosion_compressor(`${rID}_${explosive.id}`)
                .itemInputs(itemsIn.concat([`${explosive.count * blast}x ${explosive.item}`]))
                .itemOutputs(itemOut)
                .duration(duration)
                .EUt(eu);
        });
    };

    allthemods.shaped('4x ae2:blank_pattern', [
        'GFG',
        'FCF',
        'AAA'
    ], {
        G: 'ae2:quartz_glass',
        F: '#forge:fine_wires/fluix',
        C: '#gtceu:circuits/mv',
        A: '#forge:plates/aluminum'
    }).id('gregification:ae2/blank_pattern')

    allthemods.recipes.gtceu.assembler('gregification:ae2/assembler/network_casing')
        .itemInputs([
            'gtceu:mv_machine_casing',
            '2x #gtceu:circuits/mv',
            '2x #forge:plates/energetic_alloy',
            'gtceu:lv_emitter',
            'gtceu:lv_sensor',
            '2x gtceu:soularium_quadruple_wire'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('gtceu:network_casing')
        .circuit(8)
        .duration(600)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/assembler/controller')
        .itemInputs([
            'gtceu:network_casing',
            '2x gtceu:fluix_hex_wire',
            '4x ae2:engineering_processor',
            '4x #gtceu:circuits/mv'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('ae2:controller')
        .duration(600)
        .EUt(MV);

    allthemods.shaped('ae2:interface', [
        'PGP',
        'ANF',
        'PGP'
    ], {
        P: '#forge:plates/aluminum',
        A: 'ae2:annihilation_core',
        F: 'ae2:formation_core',
        G: 'gtceu:fluix_quadruple_wire',
        N: 'gtceu:network_casing'
    }).id('gregification:ae2/network/blocks/interfaces_interface')

    allthemods.shaped('ae2:chest', [
        'GTG',
        'CNC',
        'PPP'
    ], {
        G: '#forge:glass',
        T: 'ae2:terminal',
        C: 'ae2:fluix_glass_cable',
        N: 'gtceu:network_casing',
        P: '#forge:plates/aluminum'
    }).id('gregification:ae2/network/blocks/storage_chest')

    allthemods.shaped('ae2:energy_acceptor', [
        'PLP',
        'CNC',
        'PLP'
    ], {
        P: 'gtceu:double_energetic_alloy_plate',
        L: '#gtceu:circuits/mv',
        C: 'ae2:fluix_glass_cable',
        N: 'gtceu:network_casing'
    }).id('gregification:ae2/network/blocks/energy_energy_acceptor')

    allthemods.shaped('ae2:crafting_unit', [
        'PLP',
        'CNC',
        'PLP'
    ], {
        P: '#forge:plates/aluminum',
        L: 'ae2:calculation_processor',
        C: 'ae2:fluix_glass_cable',
        N: 'gtceu:network_casing'
    }).id('gregification:ae2/network/crafting/cpu_crafting_unit')

    allthemods.shaped('ae2:pattern_provider', [
        'SHS',
        'LNL',
        'SRS'
    ], {
        S: '#forge:plates/aluminum',
        H: 'gtceu:hv_emitter',
        R: 'gtceu:hv_sensor',
        L: '#gtceu:circuits/hv',
        N: 'gtceu:network_casing'
    }).id('gregification:ae2/network/blocks/pattern_providers_interface')

    allthemods.shaped('ae2:molecular_assembler', [
        'PQP',
        'ANF',
        'PQP'
    ], {
        P: '#forge:plates/aluminum',
        Q: 'ae2:quartz_glass',
        A: 'ae2:annihilation_core',
        F: 'ae2:formation_core',
        N: 'gtceu:network_casing'
    }).id('gregification:ae2/network/crafting/molecular_assembler')

    allthemods.shaped('ae2:basic_card', [
        'GPW',
        'GLP',
        'GPW'
    ], {
        G: '#forge:plates/gold',
        L: '#gtceu:circuits/mv',
        P: 'ae2:calculation_processor',
        W: '#forge:fine_wires/compressed_iron'
    }).id('gregification:ae2/materials/basiccard')

    allthemods.shaped('ae2:advanced_card', [
        'DPW',
        'DLR',
        'DPW'
    ], {
        D: '#forge:plates/diamond',
        P: '#forge:plates/aluminum',
        L: '#gtceu:circuits/mv',
        R: 'ae2:logic_processor',
        W: '#forge:fine_wires/compressed_iron'
    }).id('gregification:ae2/materials/advancedcard')

    allthemods.shaped('ae2:speed_card', [
        'HPW',
        'GLP',
        'HPW'
    ], {
        H: '#forge:plates/diamond',
        P: '#forge:plates/energetic_alloy',
        G: 'pneumaticcraft:glycerol',
        L: '#gtceu:circuits/mv',
        W: 'gtceu:lumium_single_wire'
    }).id('gregification:ae2/materials/cardspeed')

    allthemods.recipes.gtceu.autoclave('gregification:ae2/autoclave/quartzite_to_certus_conversion')
        .itemInputs('#forge:gems/quartzite')
        .inputFluids('#forge:distilled_water 100')
        .itemOutputs('ae2:certus_quartz_crystal')
        .duration(60)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/assembler/fluix_from_rubber')
        .itemInputs('16x #forge:fine_wires/fluix')
        .inputFluids('#forge:rubber 144')
        .itemOutputs('ae2:fluix_glass_cable')
        .circuit(1)
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/assembler/fluix_from_silicone')
        .itemInputs('16x #forge:fine_wires/fluix')
        .inputFluids('#forge:silicone_rubber 288')
        .itemOutputs('2x ae2:fluix_glass_cable')
        .circuit(1)
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/assembler/fluix_from_rubber_styrene')
        .itemInputs([
            '16x #forge:fine_wires/fluix',
            '2x #forge:foils/polyvinyl_chloride'
        ])
        .inputFluids('#forge:styrene_butadiene_rubber 288')
        .itemOutputs('4x ae2:fluix_glass_cable')
        .circuit(1)
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/assembler/fiber_from_rubber')
        .itemInputs('3x #forge:dusts/certus_quartz')
        .inputFluids('#forge:rubber 144')
        .itemOutputs('3x ae2:quartz_fiber')
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/assembler/fiber_from_silicone')
        .itemInputs('3x #forge:dusts/certus_quartz')
        .inputFluids('#forge:silicone_rubber 72')
        .itemOutputs('3x ae2:quartz_fiber')
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/assembler/fiber_from_styrene')
        .itemInputs('3x #forge:dusts/certus_quartz')
        .inputFluids('#forge:styrene_butadiene_rubber 36')
        .itemOutputs('3x ae2:quartz_fiber')
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/assembler/8x_fluix_covered_cable')
        .itemInputs([
            '8x ae2:fluix_glass_cable',
            '#minecraft:wool'
        ])
        .itemOutputs('8x ae2:fluix_covered_cable')
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/assembler/2x_formation_core')
        .itemInputs([
            'ae2:logic_processor',
            'gtceu:lv_emitter',
            '4x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 72')
        .itemOutputs('2x ae2:formation_core')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/assembler/2x_annihilation_core')
        .itemInputs([
            'ae2:logic_processor',
            'gtceu:lv_sensor',
            '4x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 72')
        .itemOutputs('2x ae2:annihilation_core')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2/circuit_assembler/4x_calculation_processor')
        .itemInputs([
            'gtceu:soc',
            'ae2:printed_calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 72')
        .itemOutputs('4x ae2:calculation_processor')
        .duration(120)
        .EUt(HV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2/circuit_assembler/4x_logic_processor')
        .itemInputs([
            'gtceu:soc',
            'ae2:printed_logic_processor'
        ])
        .inputFluids('#forge:soldering_alloy 72')
        .itemOutputs('4x ae2:logic_processor')
        .duration(120)
        .EUt(HV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2/circuit_assembler/4x_engineering_processor')
        .itemInputs([
            'gtceu:soc',
            'ae2:printed_engineering_processor'
        ])
        .inputFluids('#forge:soldering_alloy 72')
        .itemOutputs('4x ae2:engineering_processor')
        .duration(120)
        .EUt(HV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2/circuit_assembler/cell_component_1k')
        .itemInputs([
            '#gtceu:wires/double/manganese_phosphide',
            '2x #forge:plates/certus_quartz',
            'ae2:logic_processor',
            '#gtceu:circuits/lv'
        ])
        .inputFluids('#forge:soldering_alloy 72')
        .itemOutputs('ae2:cell_component_1k')
        .duration(120)
        .EUt(LV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2/circuit_assembler/cell_component_4k')
        .itemInputs([
            '#gtceu:wires/double/magnesium_diboride',
            '3x ae2:cell_component_1k',
            'ae2:calculation_processor',
            'ae2:quartz_glass'
        ])
        .inputFluids('#forge:soldering_alloy 72')
        .itemOutputs('ae2:cell_component_4k')
        .duration(120)
        .EUt(MV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2/circuit_assembler/cell_component_16k')
        .itemInputs([
            '#gtceu:wires/double/mercury_barium_calcium_cuprate',
            '3x ae2:cell_component_4k',
            'ae2:calculation_processor',
            'ae2:quartz_glass'
        ])
        .inputFluids('#forge:soldering_alloy 72')
        .itemOutputs('ae2:cell_component_16k')
        .duration(120)
        .EUt(HV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2/circuit_assembler/cell_component_64k')
        .itemInputs([
            '#gtceu:wires/double/uranium_triplatinum',
            '3x ae2:cell_component_16k',
            'ae2:calculation_processor',
            'ae2:quartz_glass'
        ])
        .inputFluids('#forge:soldering_alloy 72')
        .itemOutputs('ae2:cell_component_64k')
        .duration(120)
        .EUt(EV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2/circuit_assembler/cell_component_256k')
        .itemInputs([
            '#gtceu:wires/double/indium_tin_barium_titanium_cuprate',
            '2x #forge:plates/vibrant_alloy',
            '3x ae2:cell_component_64k',
            'ae2:calculation_processor',
            'ae2:quartz_glass'
        ])
        .inputFluids('#forge:soldering_alloy 72')
        .itemOutputs('ae2:cell_component_256k')
        .duration(120)
        .EUt(IV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2/circuit_assembler/8x_calculation_processor')
        .itemInputs([
            'gtceu:soc',
            'ae2:printed_calculation_processor',
            '2x #forge:screws/tungsten_carbide'
        ])
        .inputFluids('#forge:polyimide 144')
        .itemOutputs('8x ae2:calculation_processor')
        .duration(120)
        .EUt(IV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2/circuit_assembler/8x_logic_processor')
        .itemInputs([
            'gtceu:soc',
            'ae2:printed_logic_processor',
            '2x #forge:screws/tungsten_carbide'
        ])
        .inputFluids('#forge:polyimide 144')
        .itemOutputs('8x ae2:logic_processor')
        .duration(120)
        .EUt(IV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2/circuit_assembler/8x_engineering_processor')
        .itemInputs([
            'gtceu:soc',
            'ae2:printed_engineering_processor',
            '2x #forge:screws/tungsten_carbide'
        ])
        .inputFluids('#forge:polyimide 144')
        .itemOutputs('8x ae2:engineering_processor')
        .duration(120)
        .EUt(IV);

    allthemods.recipes.gtceu.forming_press('gregification:ae2/forming_press/quartz_glass')
        .itemInputs([
            'gtceu:tempered_glass',
            '#forge:dusts/certus_quartz',
            '#forge:dusts/cadmium'
        ])
        .itemOutputs('ae2:quartz_glass')
        .duration(150)
        .EUt(MV);

    allthemods.recipes.gtceu.macerator('gregification:ae2/macerator/macerate_certus_quartz')
        .itemInputs('#forge:gems/certus_quartz')
        .itemOutputs('ae2:certus_quartz_dust')
        .duration(80)
        .EUt(LV);

    allthemods.recipes.gtceu.gem_polisher('gregification:ae2/gem_polisher/damaged_to_chipped')
        .itemInputs('ae2:damaged_budding_quartz')
        .chancedInput('gtceu:polishing_wheel', 1000, 0)
        .inputFluids('#forge:water_stage_1 288')
        .itemOutputs('ae2:chipped_budding_quartz')
        .duration(150)
        .EUt(EV);

    allthemods.recipes.gtceu.gem_polisher('gregification:ae2/gem_polisher/chipped_to_flawed')
        .itemInputs('ae2:chipped_budding_quartz')
        .chancedInput('gtceu:polishing_wheel', 1000, 0)
        .inputFluids('#forge:water_stage_2 288')
        .itemOutputs('ae2:flawed_budding_quartz')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.gem_polisher('gregification:ae2/gem_polisher/flawed_to_flawless')
        .itemInputs('ae2:flawed_budding_quartz')
        .chancedInput('gtceu:polishing_wheel', 1000, 0)
        .inputFluids('#forge:water_stage_3 288')
        .itemOutputs('ae2:flawless_budding_quartz')
        .duration(250)
        .EUt(EV);

    allthemods.recipes.gtceu.macerator('gregification:ae2/macerator/macerate_sky_stone')
        .itemInputs('ae2:sky_stone_block')
        .itemOutputs('ae2:sky_dust')
        .duration(80)
        .EUt(ULV);

    allthemods.recipes.gtceu.polarizer('gregification:ae2/polarizer/charged_certus')
        .itemInputs('ae2:certus_quartz_crystal')
        .itemOutputs('ae2:charged_certus_quartz_crystal')
        .duration(100)
        .EUt(LV);

    allthemods.recipes.gtceu.forming_press('gregification:ae2/forming_press/printed_logic_circuit')
        .notConsumable('ae2:logic_processor_press')
        .itemInputs('minecraft:gold_ingot')
        .itemOutputs('ae2:printed_logic_processor')
        .duration(80)
        .EUt(LV);

    allthemods.recipes.gtceu.forming_press('gregification:ae2/forming_press/universal/printed_logic_circuit')
        .notConsumable('kubejs:universal_press')
        .itemInputs('minecraft:gold_ingot')
        .itemOutputs('ae2:printed_logic_processor')
        .duration(80)
        .EUt(LV);

    allthemods.recipes.gtceu.forming_press('gregification:ae2/forming_press/ultimate_universal/printed_logic_circuit')
        .notConsumable('kubejs:ultimate_universal_press')
        .itemInputs('minecraft:gold_ingot')
        .itemOutputs('ae2:printed_logic_processor')
        .duration(80)
        .EUt(LV);

    allthemods.recipes.gtceu.forming_press('gregification:ae2/forming_press/printed_silicon_circuit')
        .notConsumable('ae2:silicon_press')
        .itemInputs('ae2:silicon')
        .itemOutputs('ae2:printed_silicon')
        .duration(80)
        .EUt(LV);

    allthemods.recipes.gtceu.forming_press('gregification:ae2/forming_press/universal/printed_silicon_circuit')
        .notConsumable('kubejs:universal_press')
        .itemInputs('ae2:silicon')
        .itemOutputs('ae2:printed_silicon')
        .duration(80)
        .EUt(LV);

    allthemods.recipes.gtceu.forming_press('gregification:ae2/forming_press/ultimate_universal/printed_silicon_circuit')
        .notConsumable('kubejs:ultimate_universal_press')
        .itemInputs('ae2:silicon')
        .itemOutputs('ae2:printed_silicon')
        .duration(80)
        .EUt(LV);

    allthemods.recipes.gtceu.forming_press('gregification:ae2/forming_press/printed_engineering_circuit')
        .notConsumable('ae2:engineering_processor_press')
        .itemInputs('minecraft:diamond')
        .itemOutputs('ae2:printed_engineering_processor')
        .duration(80)
        .EUt(LV);

    allthemods.recipes.gtceu.forming_press('gregification:ae2/forming_press/universal/printed_engineering_circuit')
        .notConsumable('kubejs:universal_press')
        .itemInputs('minecraft:diamond')
        .itemOutputs('ae2:printed_engineering_processor')
        .duration(80)
        .EUt(LV);

    allthemods.recipes.gtceu.forming_press('gregification:ae2/forming_press/ultimate_universal/printed_engineering_circuit')
        .notConsumable('kubejs:ultimate_universal_press')
        .itemInputs('minecraft:diamond')
        .itemOutputs('ae2:printed_engineering_processor')
        .duration(80)
        .EUt(LV);

    allthemods.recipes.gtceu.forming_press('gregification:ae2/forming_press/printed_calculation_circuit')
        .notConsumable('ae2:calculation_processor_press')
        .itemInputs('ae2:certus_quartz_crystal')
        .itemOutputs('ae2:printed_calculation_processor')
        .duration(80)
        .EUt(LV);

    allthemods.recipes.gtceu.forming_press('gregification:ae2/forming_press/universal/printed_calculation_circuit')
        .notConsumable('kubejs:universal_press')
        .itemInputs('ae2:certus_quartz_crystal')
        .itemOutputs('ae2:printed_calculation_processor')
        .duration(80)
        .EUt(LV);

    allthemods.recipes.gtceu.forming_press('gregification:ae2/forming_press/ultimate_universal/printed_calculation_circuit')
        .notConsumable('kubejs:ultimate_universal_press')
        .itemInputs('ae2:certus_quartz_crystal')
        .itemOutputs('ae2:printed_calculation_processor')
        .duration(80)
        .EUt(LV);

    allthemods.recipes.gtceu.forming_press('gregification:ae2/forming_press/logic_circuit')
        .itemInputs([
            'ae2:printed_logic_processor',
            'minecraft:redstone',
            'ae2:printed_silicon'
        ])
        .itemOutputs('ae2:logic_processor')
        .duration(80)
        .EUt(LV);

    allthemods.recipes.gtceu.forming_press('gregification:ae2/forming_press/engineering_circuit')
        .itemInputs([
            'ae2:printed_engineering_processor',
            'minecraft:redstone',
            'ae2:printed_silicon'
        ])
        .itemOutputs('ae2:engineering_processor')
        .duration(80)
        .EUt(LV);

    allthemods.recipes.gtceu.forming_press('gregification:ae2/forming_press/calculation_circuit')
        .itemInputs([
            'ae2:printed_calculation_processor',
            'minecraft:redstone',
            'ae2:printed_silicon'
        ])
        .itemOutputs('ae2:calculation_processor')
        .duration(80)
        .EUt(LV);

    allthemods.shaped('kubejs:universal_press', [
        'FPF',
        'CSL',
        'FEF'
    ], {
        F: '#forge:ingots/sky_steel',
        P: 'ae2:silicon_press',
        C: 'ae2:calculation_processor_press',
        S: 'minecraft:slime_ball',
        L: 'ae2:logic_processor_press',
        E: 'ae2:engineering_processor_press'
    }).id('gregification:ae2/universal_press')

    allthemods.shaped('kubejs:universal_addon_press', [
        'FPF',
        'CSL',
        'FEF'
    ], {
        F: '#forge:storage_blocks/sky_steel',
        P: 'megacells:accumulation_processor_press',
        C: 'appflux:energy_processor_press',
        S: 'appflux:charged_redstone',
        L: 'gtceu:ev_electric_piston',
        E: '#gtceu:circuits/ev'
    }).id('gregification:ae2/universal_addon_press')

    allthemods.shaped('kubejs:ultimate_universal_press', [
        'FPG',
        'CSL',
        'GEF'
    ], {
        F: '#forge:storage_blocks/vibranium_allthemodium_alloy',
        G: '#forge:storage_blocks/unobtainium_vibranium_alloy',
        P: 'kubejs:universal_press',
        C: 'appflux:core_256k',
        S: 'advanced_ae:quantum_core',
        L: 'megacells:bulk_cell_component',
        E: 'kubejs:universal_addon_press'
    }).id('gregification:ae2/ultimate_universal_press')

    allthemods.shapeless('4x ae2:fluix_covered_cable', [
        'ae2:fluix_covered_dense_cable'
    ]).id('gregification:ae2/dense_to_normal')

    allthemods.shapeless('4x ae2:fluix_smart_cable', [
        'ae2:fluix_smart_dense_cable'
    ]).id('gregification:ae2/smart_dense_to_smart_normal')

    allthemods.shaped('16x ae2:sky_dust', [
        'DDD'
    ], {
        D: 'mysticalagriculture:sky_stone_essence'
    }).id('gregification:ae2/skystone_dust')

    allthemods.recipes.gtceu.forming_press('gregification:ae2/forming_press/universal_press_copy')
        .notConsumable('kubejs:universal_press')
        .itemInputs('4x #forge:plates/steel')
        .itemOutputs('kubejs:universal_press')
        .duration(400)
        .EUt(MV);

    allthemods.recipes.gtceu.forming_press('gregification:ae2/forming_press/universal_addon_press_copy')
        .notConsumable('kubejs:universal_addon_press')
        .itemInputs('4x #forge:plates/titanium')
        .itemOutputs('kubejs:universal_addon_press')
        .duration(400)
        .EUt(EV);

    allthemods.recipes.gtceu.forming_press('gregification:ae2/forming_press/ultimate_universal_press_copy')
        .notConsumable('kubejs:ultimate_universal_press')
        .itemInputs('#forge:storage_blocks/vibranium_allthemodium_alloy')
        .itemOutputs('kubejs:ultimate_universal_press')
        .duration(400)
        .EUt(IV);

    allthemods.recipes.gtceu.mixer('gregification:ae2/mixer/fluix_dust')
        .itemInputs([
            'ae2:charged_certus_quartz_crystal',
            '#forge:dusts/redstone',
            '#forge:gems/quartz'
        ])
        .itemOutputs('2x ae2:fluix_dust')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.autoclave('gregification:ae2/autoclave/fluix_crystal')
        .itemInputs('8x #forge:dusts/fluix')
        .inputFluids('#forge:distilled_water 400')
        .itemOutputs('8x ae2:fluix_crystal')
        .circuit(1)
        .duration(600)
        .EUt(MV);

    allthemods.recipes.gtceu.polarizer('gregification:ae2/polarizer/charged_certus_quartz_crystal')
        .itemInputs('gtceu:certus_quartz_gem')
        .itemOutputs('ae2:charged_certus_quartz_crystal')
        .duration(100)
        .EUt(LV);

    allthemods.recipes.gtceu.autoclave('gregification:ae2/autoclave/damaged_budding_quartz')
        .itemInputs([
            'ae2:quartz_block',
            '4x ae2:charged_certus_quartz_crystal'
        ])
        .inputFluids('#forge:distilled_water 1000')
        .itemOutputs('ae2:damaged_budding_quartz')
        .duration(400)
        .EUt(EV);

    addImplosion(['256x #forge:cobblestone'], 'ae2:matter_ball', 1, 100, HV, 'gregification:ae2/implosion_compressor/matter_ball')

    addImplosion(['256x allthecompressed:cobblestone_1x'], '9x ae2:matter_ball', 2, 200, HV, 'gregification:ae2/implosion_compressor/matter_ball_1x')

    addImplosion(['256x allthecompressed:cobblestone_2x'], ['64x ae2:matter_ball', '17x ae2:matter_ball'], 4, 400, EV, 'gregification:ae2/implosion_compressor/matter_ball_2x')

    addImplosion(['1000x ae2:matter_ball'], 'ae2:singularity', 8, 400, EV, 'gregification:ae2/implosion_compressor/singularity')

    addImplosion(['ae2:singularity', '2x gtceu:quantum_star'], '2x ae2:quantum_entangled_singularity', 4, 400, LuV, 'gregification:ae2/implosion_compressor/quantum_entangled_singularity')

    allthemods.recipes.gtceu.electric_blast_furnace('gregification:ae2/blasting/silicon_from_certus_quartz_dust')
        .itemInputs('#forge:dusts/certus_quartz')
        .itemOutputs('ae2:silicon')
        .blastFurnaceTemp(2700)
        .duration(200)
        .EUt(MV);

    allthemods.shapeless('ae2:guide', [
        'minecraft:book',
        '#forge:dusts/certus_quartz'
    ]).id('gregification:ae2/charger/guide')

    allthemods.recipes.gtceu.polarizer('gregification:ae2/charger/meteorite_compass')
        .itemInputs('minecraft:compass')
        .itemOutputs('ae2:meteorite_compass')
        .duration(100)
        .EUt(LV);

    allthemods.recipes.gtceu.forming_press('gregification:ae2/decorative/quartz_vibrant_glass')
        .itemInputs([
            'ae2:quartz_glass',
            '2x #forge:dusts/glowstone',
            '#forge:dusts/lumium'
        ])
        .itemOutputs('ae2:quartz_vibrant_glass')
        .duration(150)
        .EUt(HV);

    allthemods.recipes.gtceu.forming_press('gregification:ae2/inscriber/calculation_processor_press')
        .notConsumable('ae2:calculation_processor_press')
        .itemInputs('4x #forge:plates/steel')
        .itemOutputs('ae2:calculation_processor_press')
        .duration(400)
        .EUt(MV);

    allthemods.recipes.gtceu.forming_press('gregification:ae2/inscriber/engineering_processor_press')
        .notConsumable('ae2:engineering_processor_press')
        .itemInputs('4x #forge:plates/steel')
        .itemOutputs('ae2:engineering_processor_press')
        .duration(400)
        .EUt(MV);

    allthemods.recipes.gtceu.macerator('gregification:ae2/inscriber/fluix_dust')
        .itemInputs('#forge:gems/fluix')
        .itemOutputs('ae2:fluix_dust')
        .duration(80)
        .EUt(LV);

    allthemods.recipes.gtceu.forming_press('gregification:ae2/inscriber/logic_processor_press')
        .notConsumable('ae2:logic_processor_press')
        .itemInputs('4x #forge:plates/steel')
        .itemOutputs('ae2:logic_processor_press')
        .duration(400)
        .EUt(MV);

    allthemods.recipes.gtceu.forming_press('gregification:ae2/inscriber/silicon_press')
        .notConsumable('ae2:silicon_press')
        .itemInputs('4x #forge:plates/steel')
        .itemOutputs('ae2:silicon_press')
        .duration(400)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/materials/cardcapacity')
        .itemInputs([
            'ae2:basic_card',
            '2x #forge:plates/certus_quartz',
            'ae2:logic_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:capacity_card')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/materials/cardcrafting')
        .itemInputs([
            'ae2:basic_card',
            'gtceu:mv_robot_arm',
            'minecraft:crafting_table'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:crafting_card')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/materials/carddistribution')
        .itemInputs([
            'ae2:advanced_card',
            '2x gtceu:mv_conveyor_module',
            'ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:equal_distribution_card')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/materials/cardenergy')
        .itemInputs([
            'ae2:advanced_card',
            'ae2:dense_energy_cell',
            '2x #forge:plates/energetic_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:energy_card')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/materials/cardfuzzy')
        .itemInputs([
            'ae2:advanced_card',
            'gtceu:item_filter',
            'ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:fuzzy_card')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/materials/cardinverter')
        .itemInputs([
            'ae2:advanced_card',
            'minecraft:redstone_torch',
            'ae2:logic_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:inverter_card')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/materials/cardredstone')
        .itemInputs([
            'ae2:basic_card',
            'gtceu:mv_sensor',
            'minecraft:redstone_torch'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:redstone_card')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/materials/cardvoid')
        .itemInputs([
            'ae2:basic_card',
            'gtceu:item_voiding_cover',
            'ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:void_card')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.autoclave('gregification:ae2/misc/fluixpearl')
        .itemInputs([
            '#forge:ender_pearls',
            '4x #forge:dusts/fluix'
        ])
        .inputFluids('#forge:distilled_water 250')
        .itemOutputs('ae2:fluix_pearl')
        .duration(300)
        .EUt(MV);

    allthemods.shaped('ae2:cell_workbench', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/aluminum',
        T: 'gtceu:mv_robot_arm',
        S: '#gtceu:circuits/mv',
        N: 'gtceu:network_casing',
        B: 'ae2:calculation_processor'
    }).id('gregification:ae2/network/blocks/cell_workbench')

    allthemods.shaped('ae2:growth_accelerator', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/aluminum',
        T: 'gtceu:mv_electric_motor',
        S: 'ae2:fluix_glass_cable',
        N: 'gtceu:network_casing',
        B: 'ae2:fluix_block'
    }).id('gregification:ae2/network/blocks/crystal_processing_growth_accelerator')

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/blocks/energy_dense_energy_cell')
        .itemInputs([
            '4x ae2:energy_cell',
            '2x #gtceu:batteries/hv',
            '4x #forge:plates/signalum',
            'gtceu:hv_field_generator',
            'ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:dense_energy_cell')
        .duration(400)
        .EUt(HV);

    allthemods.shaped('ae2:energy_cell', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/aluminum',
        T: '#forge:plates/certus_quartz',
        S: '#gtceu:batteries/mv',
        N: 'gtceu:network_casing',
        B: '#forge:plates/certus_quartz'
    }).id('gregification:ae2/network/blocks/energy_energy_cell')

    allthemods.shaped('ae2:vibration_chamber', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/aluminum',
        T: 'minecraft:blast_furnace',
        S: '#gtceu:circuits/mv',
        N: 'gtceu:network_casing',
        B: 'ae2:energy_acceptor'
    }).id('gregification:ae2/network/blocks/energy_vibration_chamber')

    allthemods.shaped('ae2:io_port', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/aluminum',
        T: 'ae2:drive',
        S: 'gtceu:mv_conveyor_module',
        N: 'gtceu:network_casing',
        B: 'ae2:logic_processor'
    }).id('gregification:ae2/network/blocks/io_port')

    allthemods.shaped('ae2:quantum_link', [
        'PTP',
        'SNS',
        'CBC'
    ], {
        P: '#forge:plates/rhodium_plated_palladium',
        T: 'gtceu:luv_field_generator',
        S: 'ae2:fluix_pearl',
        N: 'gtceu:dimensional_casing',
        C: 'ae2:spatial_pylon',
        B: 'gtceu:betavoltaic_microcell'
    }).id('gregification:ae2/network/blocks/quantum_link')

    allthemods.recipes.gtceu.assembly_line('gregification:ae2/network/blocks/me_pattern_buffer_proxy')
        .itemInputs([
            'gtceu:luv_machine_hull',
            '2x gtceu:luv_sensor',
            '2x gtceu:luv_emitter',
            '2x #gtceu:circuits/luv',
            '2x ae2:interface',
            '4x ae2:fluix_pearl',
            '64x #forge:fine_wires/europium'
        ])
        .inputFluids('#forge:soldering_alloy 576', '#forge:lubricant 500')
        .itemOutputs('gtceu:me_pattern_buffer_proxy')
        .scannerResearch('gtceu:me_pattern_buffer')
        .duration(600)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/blocks/quantum_ring')
        .itemInputs([
            'gtceu:dimensional_casing',
            '4x #forge:plates/rhodium_plated_palladium',
            '2x #gtceu:circuits/luv',
            '2x ae2:engineering_processor',
            '#ae2:smart_dense_cable',
            'ae2:dense_energy_cell',
            'ae2:spatial_pylon',
            '2x ae2:fluix_pearl',
            'gtceu:betavoltaic_microcell'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('4x ae2:quantum_ring')
        .duration(600)
        .EUt(LuV);

    allthemods.shaped('ae2:spatial_anchor', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/vibrant_alloy',
        T: 'ae2:spatial_cell_component_128',
        S: 'gtceu:ev_field_generator',
        N: 'gtceu:dimensional_casing',
        B: 'ae2:engineering_processor'
    }).id('gregification:ae2/network/blocks/spatial_anchor')

    allthemods.shaped('ae2:spatial_io_port', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/vibrant_alloy',
        T: 'gtceu:ev_field_generator',
        S: '#gtceu:circuits/ev',
        N: 'gtceu:dimensional_casing',
        B: 'ae2:io_port'
    }).id('gregification:ae2/network/blocks/spatial_io_port')

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/blocks/spatial_io_pylon')
        .itemInputs([
            'gtceu:dimensional_casing',
            '4x #forge:plates/vibrant_alloy',
            '2x #forge:plates/lumium',
            '2x ae2:quartz_vibrant_glass',
            '2x ae2:fluix_glass_cable'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('4x ae2:spatial_pylon')
        .duration(600)
        .EUt(EV);

    allthemods.shaped('ae2:drive', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/aluminum',
        T: 'gtceu:lv_field_generator',
        S: '#gtceu:circuits/mv',
        N: 'gtceu:network_casing',
        B: 'ae2:fluix_glass_cable'
    }).id('gregification:ae2/network/blocks/storage_drive')

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/cables/dense_covered_fluix')
        .itemInputs('4x ae2:fluix_covered_cable')
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('ae2:fluix_covered_dense_cable')
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/cables/dense_smart_fluix')
        .itemInputs([
            '4x ae2:fluix_covered_dense_cable',
            '4x #forge:dusts/redstone',
            '4x #forge:dusts/glowstone'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('4x ae2:fluix_smart_dense_cable')
        .circuit(5)
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/cables/dense_smart_from_smart')
        .itemInputs('4x ae2:fluix_smart_cable')
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('ae2:fluix_smart_dense_cable')
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/cables/smart_fluix')
        .itemInputs([
            '4x ae2:fluix_covered_cable',
            '2x #forge:dusts/redstone',
            '2x #forge:dusts/glowstone'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('4x ae2:fluix_smart_cable')
        .circuit(3)
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/cells/fluid_cell_housing')
        .itemInputs([
            '2x ae2:quartz_glass',
            '3x #forge:plates/copper',
            '2x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:fluid_cell_housing')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.canner('gregification:ae2/network/cells/fluid_storage_cell_16k_storage')
        .itemInputs([
            'ae2:fluid_cell_housing',
            'ae2:cell_component_16k'
        ])
        .itemOutputs('ae2:fluid_storage_cell_16k')
        .duration(100)
        .EUt(HV);

    allthemods.recipes.gtceu.canner('gregification:ae2/network/cells/fluid_storage_cell_1k_storage')
        .itemInputs([
            'ae2:fluid_cell_housing',
            'ae2:cell_component_1k'
        ])
        .itemOutputs('ae2:fluid_storage_cell_1k')
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.canner('gregification:ae2/network/cells/fluid_storage_cell_256k_storage')
        .itemInputs([
            'ae2:fluid_cell_housing',
            'ae2:cell_component_256k'
        ])
        .itemOutputs('ae2:fluid_storage_cell_256k')
        .duration(100)
        .EUt(IV);

    allthemods.recipes.gtceu.canner('gregification:ae2/network/cells/fluid_storage_cell_4k_storage')
        .itemInputs([
            'ae2:fluid_cell_housing',
            'ae2:cell_component_4k'
        ])
        .itemOutputs('ae2:fluid_storage_cell_4k')
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.canner('gregification:ae2/network/cells/fluid_storage_cell_64k_storage')
        .itemInputs([
            'ae2:fluid_cell_housing',
            'ae2:cell_component_64k'
        ])
        .itemOutputs('ae2:fluid_storage_cell_64k')
        .duration(100)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/cells/item_cell_housing')
        .itemInputs([
            '2x ae2:quartz_glass',
            '3x #forge:plates/aluminum',
            '2x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:item_cell_housing')
        .circuit(1)
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.canner('gregification:ae2/network/cells/item_storage_cell_16k_storage')
        .itemInputs([
            'ae2:item_cell_housing',
            'ae2:cell_component_16k'
        ])
        .itemOutputs('ae2:item_storage_cell_16k')
        .duration(100)
        .EUt(HV);

    allthemods.recipes.gtceu.canner('gregification:ae2/network/cells/item_storage_cell_1k_storage')
        .itemInputs([
            'ae2:item_cell_housing',
            'ae2:cell_component_1k'
        ])
        .itemOutputs('ae2:item_storage_cell_1k')
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.canner('gregification:ae2/network/cells/item_storage_cell_256k_storage')
        .itemInputs([
            'ae2:item_cell_housing',
            'ae2:cell_component_256k'
        ])
        .itemOutputs('ae2:item_storage_cell_256k')
        .duration(100)
        .EUt(IV);

    allthemods.recipes.gtceu.canner('gregification:ae2/network/cells/item_storage_cell_4k_storage')
        .itemInputs([
            'ae2:item_cell_housing',
            'ae2:cell_component_4k'
        ])
        .itemOutputs('ae2:item_storage_cell_4k')
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.canner('gregification:ae2/network/cells/item_storage_cell_64k_storage')
        .itemInputs([
            'ae2:item_cell_housing',
            'ae2:cell_component_64k'
        ])
        .itemOutputs('ae2:item_storage_cell_64k')
        .duration(100)
        .EUt(EV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2/network/cells/spatial_components')
        .itemInputs([
            '2x ae2:fluix_pearl',
            'ae2:engineering_processor',
            'gtceu:ev_field_generator',
            '#gtceu:circuits/ev',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:spatial_cell_component_2')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2/network/cells/spatial_components_0')
        .itemInputs([
            '3x ae2:spatial_cell_component_2',
            'ae2:engineering_processor',
            'gtceu:iv_field_generator',
            '#gtceu:circuits/iv',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:spatial_cell_component_16')
        .duration(200)
        .EUt(IV);

    allthemods.recipes.gtceu.circuit_assembler('gregification:ae2/network/cells/spatial_components_1')
        .itemInputs([
            '3x ae2:spatial_cell_component_16',
            'ae2:engineering_processor',
            'gtceu:luv_field_generator',
            '#gtceu:circuits/luv',
            'ae2:quartz_vibrant_glass'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:spatial_cell_component_128')
        .duration(200)
        .EUt(LuV);

    allthemods.recipes.gtceu.canner('gregification:ae2/network/cells/spatial_storage_cell_128_cubed_storage')
        .itemInputs([
            'ae2:item_cell_housing',
            'ae2:spatial_cell_component_128'
        ])
        .itemOutputs('ae2:spatial_storage_cell_128')
        .duration(100)
        .EUt(LuV);

    allthemods.recipes.gtceu.canner('gregification:ae2/network/cells/spatial_storage_cell_16_cubed_storage')
        .itemInputs([
            'ae2:item_cell_housing',
            'ae2:spatial_cell_component_16'
        ])
        .itemOutputs('ae2:spatial_storage_cell_16')
        .duration(100)
        .EUt(IV);

    allthemods.recipes.gtceu.canner('gregification:ae2/network/cells/spatial_storage_cell_2_cubed_storage')
        .itemInputs([
            'ae2:item_cell_housing',
            'ae2:spatial_cell_component_2'
        ])
        .itemOutputs('ae2:spatial_storage_cell_2')
        .duration(100)
        .EUt(EV);

    allthemods.recipes.gtceu.canner('gregification:ae2/network/cells/view_cell_storage')
        .itemInputs([
            'ae2:item_cell_housing',
            '#ae2:all_certus_quartz'
        ])
        .itemOutputs('ae2:view_cell')
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/crafting/16k_cpu_crafting_storage')
        .itemInputs([
            'ae2:crafting_unit',
            'ae2:cell_component_16k',
            '4x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:16k_crafting_storage')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/crafting/1k_cpu_crafting_storage')
        .itemInputs([
            'ae2:crafting_unit',
            'ae2:cell_component_1k',
            '4x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:1k_crafting_storage')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/crafting/256k_cpu_crafting_storage')
        .itemInputs([
            'ae2:crafting_unit',
            'ae2:cell_component_256k',
            '4x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:256k_crafting_storage')
        .duration(200)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/crafting/4k_cpu_crafting_storage')
        .itemInputs([
            'ae2:crafting_unit',
            'ae2:cell_component_4k',
            '4x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:4k_crafting_storage')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/crafting/64k_cpu_crafting_storage')
        .itemInputs([
            'ae2:crafting_unit',
            'ae2:cell_component_64k',
            '4x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:64k_crafting_storage')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/crafting/cpu_crafting_accelerator')
        .itemInputs([
            'ae2:crafting_unit',
            '2x gtceu:hv_electric_motor',
            'ae2:engineering_processor',
            '4x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:crafting_accelerator')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/crafting/cpu_crafting_monitor')
        .itemInputs([
            'ae2:crafting_unit',
            'gtceu:computer_monitor_cover',
            'ae2:storage_monitor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:crafting_monitor')
        .duration(200)
        .EUt(HV);

    allthemods.shaped('ae2:crystal_resonance_generator', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/aluminum',
        T: 'gtceu:mv_field_generator',
        S: 'ae2:fluix_block',
        N: 'gtceu:network_casing',
        B: 'ae2:charged_certus_quartz_crystal'
    }).id('gregification:ae2/network/crystal_resonance_generator')

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/parts/annihilation_plane_alt')
        .itemInputs([
            'ae2:annihilation_core',
            'gtceu:mv_electric_piston',
            '3x #forge:plates/fluix',
            '2x #forge:plates/aluminum'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:annihilation_plane')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.forming_press('gregification:ae2/network/parts/cable_anchor')
        .notConsumable('#ae2:knife')
        .itemInputs('2x #forge:plates/aluminum')
        .itemOutputs('8x ae2:cable_anchor')
        .duration(100)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/parts/energy_level_emitter')
        .itemInputs([
            'gtceu:energy_detector_cover',
            'ae2:calculation_processor',
            'minecraft:redstone_torch',
            '4x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('2x ae2:energy_level_emitter')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/parts/export_bus')
        .itemInputs([
            'gtceu:network_casing',
            '2x ae2:formation_core',
            '2x gtceu:mv_conveyor_module',
            '4x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('4x ae2:export_bus')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/parts/formation_plane')
        .itemInputs([
            'ae2:formation_core',
            'gtceu:mv_electric_piston',
            '3x #forge:plates/fluix',
            '2x #forge:plates/aluminum'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:formation_plane')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/parts/import_bus')
        .itemInputs([
            'gtceu:network_casing',
            '2x ae2:annihilation_core',
            '2x gtceu:mv_conveyor_module',
            '4x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('4x ae2:import_bus')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/parts/level_emitter')
        .itemInputs([
            'gtceu:item_detector_cover',
            'ae2:calculation_processor',
            'minecraft:redstone_torch',
            '4x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('2x ae2:level_emitter')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/parts/monitors_conversion')
        .itemInputs([
            'ae2:storage_monitor',
            'ae2:formation_core',
            'ae2:annihilation_core',
            '2x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:conversion_monitor')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/parts/monitors_storage')
        .itemInputs([
            'ae2:level_emitter',
            '#ae2:illuminated_panel',
            '2x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:storage_monitor')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/parts/panels_semi_dark_monitor')
        .itemInputs([
            '2x ae2:quartz_glass',
            '2x #forge:dusts/glowstone',
            '#forge:plates/aluminum',
            '4x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('4x ae2:semi_dark_monitor')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/parts/storage_bus')
        .itemInputs([
            '#ae2:interface',
            'gtceu:mv_conveyor_module',
            'gtceu:mv_sensor',
            'ae2:calculation_processor',
            '4x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('2x ae2:storage_bus')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/parts/terminals')
        .itemInputs([
            '#ae2:illuminated_panel',
            'ae2:formation_core',
            'ae2:annihilation_core',
            'ae2:logic_processor',
            '#gtceu:circuits/mv',
            '4x #forge:fine_wires/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:terminal')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/parts/terminals_crafting')
        .itemInputs([
            'ae2:terminal',
            'gtceu:mv_robot_arm',
            'ae2:calculation_processor',
            'minecraft:crafting_table'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:crafting_terminal')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/parts/terminals_pattern_access')
        .itemInputs([
            '#ae2:illuminated_panel',
            '#ae2:pattern_provider',
            'gtceu:hv_sensor',
            'ae2:engineering_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:pattern_access_terminal')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/parts/terminals_pattern_encoding')
        .itemInputs([
            'ae2:crafting_terminal',
            'gtceu:hv_emitter',
            'ae2:engineering_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:pattern_encoding_terminal')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/parts/toggle_bus')
        .itemInputs([
            '2x ae2:fluix_glass_cable',
            '2x #forge:dusts/redstone',
            'minecraft:lever'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('2x ae2:toggle_bus')
        .duration(200)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/parts/tunnels_me')
        .itemInputs([
            'gtceu:network_casing',
            'gtceu:mv_emitter',
            'gtceu:mv_sensor',
            '2x ae2:engineering_processor',
            '4x #forge:plates/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('4x ae2:me_p2p_tunnel')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/upgrade_wireless_crafting_terminal')
        .itemInputs([
            'ae2:wireless_terminal',
            'gtceu:zpm_robot_arm',
            'ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:wireless_crafting_terminal')
        .duration(200)
        .EUt(ZPM);

    allthemods.shaped('ae2:wireless_access_point', [
        'PTP',
        'SNS',
        'PBP'
    ], {
        P: '#forge:plates/naquadah_alloy',
        T: 'ae2:wireless_receiver',
        S: 'gtceu:betavoltaic_microcell',
        N: 'gtceu:dimensional_casing',
        B: 'gtceu:zpm_emitter'
    }).id('gregification:ae2/network/wireless_access_point')

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/wireless_booster')
        .itemInputs([
            'gtceu:zpm_emitter',
            'gtceu:betavoltaic_microcell',
            '2x #forge:dusts/ender_pearl',
            '2x #forge:plates/fluix',
            '2x #forge:plates/naquadah_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('2x ae2:wireless_booster')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/wireless_crafting_terminal')
        .itemInputs([
            'ae2:wireless_receiver',
            'ae2:crafting_terminal',
            '2x gtceu:betavoltaic_microcell',
            '2x #forge:plates/naquadah_alloy',
            '#gtceu:circuits/zpm'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('ae2:wireless_crafting_terminal')
        .duration(400)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/wireless_part')
        .itemInputs([
            '#gtceu:circuits/zpm',
            'gtceu:zpm_emitter',
            'gtceu:zpm_sensor',
            '2x gtceu:betavoltaic_microcell',
            '4x #forge:fine_wires/fluix',
            '2x #forge:foils/cadmium_selenide'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('2x ae2:wireless_receiver')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:ae2/network/wireless_terminal')
        .itemInputs([
            'ae2:wireless_receiver',
            'ae2:terminal',
            '2x gtceu:betavoltaic_microcell',
            '2x #forge:plates/naquadah_alloy',
            '#gtceu:circuits/zpm'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('ae2:wireless_terminal')
        .duration(400)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:ae2/tools/matter_cannon')
        .itemInputs([
            'ae2:formation_core',
            'ae2:cell_component_4k',
            'ae2:energy_cell',
            'gtceu:hv_electric_piston',
            '4x #forge:plates/stainless_steel'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('ae2:matter_cannon')
        .duration(400)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/tools/misctools_charged_staff')
        .itemInputs([
            'ae2:charged_certus_quartz_crystal',
            '2x #forge:rods/stainless_steel',
            '#gtceu:batteries/mv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:charged_staff')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/tools/misctools_entropy_manipulator')
        .itemInputs([
            'ae2:energy_cell',
            'ae2:engineering_processor',
            'gtceu:mv_emitter',
            'gtceu:mv_sensor',
            '2x #forge:rods/stainless_steel',
            '2x #forge:plates/fluix'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('ae2:entropy_manipulator')
        .duration(400)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/tools/network_color_applicator')
        .itemInputs([
            'ae2:formation_core',
            'ae2:cell_component_4k',
            'ae2:energy_cell',
            'gtceu:mv_electric_pump',
            '2x #forge:rods/stainless_steel'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('ae2:color_applicator')
        .duration(400)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/tools/network_memory_card')
        .itemInputs([
            'ae2:calculation_processor',
            'gtceu:data_stick',
            '2x #forge:plates/gold',
            '2x #forge:plates/aluminum'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:memory_card')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/tools/network_tool')
        .itemInputs([
            '#ae2:illuminated_panel',
            '#ae2:quartz_wrench',
            '#forge:chests/wooden',
            '#gtceu:circuits/mv',
            'ae2:calculation_processor'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:network_tool')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/tools/portable_fluid_cell_16k')
        .itemInputs([
            'ae2:chest',
            'ae2:energy_cell',
            'ae2:fluid_cell_housing',
            'ae2:cell_component_16k'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:portable_fluid_cell_16k')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/tools/portable_fluid_cell_1k')
        .itemInputs([
            'ae2:chest',
            'ae2:energy_cell',
            'ae2:fluid_cell_housing',
            'ae2:cell_component_1k'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:portable_fluid_cell_1k')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/tools/portable_fluid_cell_256k')
        .itemInputs([
            'ae2:chest',
            'ae2:energy_cell',
            'ae2:fluid_cell_housing',
            'ae2:cell_component_256k'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:portable_fluid_cell_256k')
        .duration(200)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/tools/portable_fluid_cell_4k')
        .itemInputs([
            'ae2:chest',
            'ae2:energy_cell',
            'ae2:fluid_cell_housing',
            'ae2:cell_component_4k'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:portable_fluid_cell_4k')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/tools/portable_fluid_cell_64k')
        .itemInputs([
            'ae2:chest',
            'ae2:energy_cell',
            'ae2:fluid_cell_housing',
            'ae2:cell_component_64k'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:portable_fluid_cell_64k')
        .duration(200)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/tools/portable_item_cell_16k')
        .itemInputs([
            'ae2:chest',
            'ae2:energy_cell',
            'ae2:item_cell_housing',
            'ae2:cell_component_16k'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:portable_item_cell_16k')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/tools/portable_item_cell_1k')
        .itemInputs([
            'ae2:chest',
            'ae2:energy_cell',
            'ae2:item_cell_housing',
            'ae2:cell_component_1k'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:portable_item_cell_1k')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/tools/portable_item_cell_256k')
        .itemInputs([
            'ae2:chest',
            'ae2:energy_cell',
            'ae2:item_cell_housing',
            'ae2:cell_component_256k'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:portable_item_cell_256k')
        .duration(200)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/tools/portable_item_cell_4k')
        .itemInputs([
            'ae2:chest',
            'ae2:energy_cell',
            'ae2:item_cell_housing',
            'ae2:cell_component_4k'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:portable_item_cell_4k')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:ae2/tools/portable_item_cell_64k')
        .itemInputs([
            'ae2:chest',
            'ae2:energy_cell',
            'ae2:item_cell_housing',
            'ae2:cell_component_64k'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('ae2:portable_item_cell_64k')
        .duration(200)
        .EUt(EV);

    allthemods.shaped('xnet:controller', [
        'PHP',
        'LNL',
        'SRS'
    ], {
        P: '#forge:plates/aluminum',
        H: 'gtceu:mv_emitter',
        R: 'gtceu:mv_sensor',
        L: '#gtceu:circuits/mv',
        N: 'gtceu:network_casing',
        S: 'minecraft:redstone'
    }).id('gregification:xnet/controller')

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/assembler/variablestore')
        .itemInputs([
            'gtceu:network_casing',
            '4x #forge:plates/soularium',
            '4x gtceu:ram_chip',
            '4x #forge:plates/menril'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('integrateddynamics:variablestore')
        .duration(400)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/assembler/logic_programmer')
        .itemInputs([
            'gtceu:network_casing',
            'gtceu:computer_monitor_cover',
            '4x gtceu:ilc_chip',
            '4x #forge:plates/aluminum'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('integrateddynamics:logic_programmer')
        .duration(600)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:integrateddynamics/assembler/cable')
        .itemInputs([
            '3x #gtceu:wires/double/cadmium_copper',
            '2x #forge:foils/polyethylene'
        ])
        .inputFluids('#forge:menril_resin 576')
        .itemOutputs('6x integrateddynamics:cable')
        .duration(600)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedstorage/assembler/controller')
        .itemInputs([
            'gtceu:network_casing',
            '2x #gtceu:circuits/mv',
            '8x #forge:plates/soularium',
            'botania:rune_mana',
            'occultism:research_fragment_dust'
        ])
        .inputFluids('#forge:polyethylene 576')
        .itemOutputs('sophisticatedstorage:controller')
        .duration(600)
        .EUt(MV);
})
