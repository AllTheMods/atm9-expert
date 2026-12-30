// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const machineDuration = 1800;
    const chestDuration = 400;
    const bandDuration = 200;

    allthemods.recipes.gtceu.assembler('gregification:projecte/alchemical_chest')
        .itemInputs([
            'gtceu:tungsten_steel_crate',
            '#forge:dusts/low_covalence',
            '#forge:dusts/medium_covalence',
            '#forge:dusts/high_covalence',
            '4x #forge:plates/terrasteel',
            '2x bloodmagic:demonslate',
            '#forge:exquisite_gems/diamond'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('projecte:alchemical_chest')
        .duration(chestDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:projecte/iron_band')
        .itemInputs([
            '4x #forge:rings/iron',
            '2x #forge:plates/compressed_iron'
        ])
        .inputFluids('#forge:lava 1000')
        .itemOutputs('projecte:iron_band')
        .duration(bandDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:projecte/collector_mk1')
        .itemInputs([
            'gtceu:luv_machine_hull',
            'gtceu:luv_field_generator',
            '4x gtceu:perovskite_photovoltaic_cell',
            '6x #forge:plates/refined_glowstone',
            'ironfurnaces:netherite_furnace'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 576')
        .itemOutputs('projecte:collector_mk1')
        .duration(machineDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:projecte/collector_mk2')
        .itemInputs([
            'projecte:collector_mk1',
            'gtceu:zpm_field_generator',
            'solarflux:sp_de.wyvern',
            '6x #forge:plates/sunnarium'
        ])
        .inputFluids('#forge:polybenzimidazole 576')
        .itemOutputs('projecte:collector_mk2')
        .duration(machineDuration)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:projecte/collector_mk3')
        .itemInputs([
            'projecte:collector_mk2',
            'gtceu:uv_field_generator',
            'solarflux:sp_de.draconic',
            '4x #forge:plates/dark_matter'
        ])
        .inputFluids('#forge:polybenzimidazole 576')
        .itemOutputs('projecte:collector_mk3')
        .duration(machineDuration)
        .EUt(UV);

    allthemods.recipes.gtceu.assembler('gregification:projecte/relay_mk1')
        .itemInputs([
            'gtceu:luv_machine_hull',
            '2x gtceu:luv_emitter',
            'gtceu:luv_sensor',
            '4x #forge:plates/eclipsealloy',
            '2x powah:capacitor_spirited'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 576')
        .itemOutputs('projecte:relay_mk1')
        .duration(machineDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:projecte/relay_mk2')
        .itemInputs([
            'projecte:relay_mk1',
            '2x gtceu:zpm_emitter',
            '4x #forge:plates/lunarium',
            'draconicevolution:wyvern_core',
            '2x powah:capacitor_nitro'
        ])
        .inputFluids('#forge:polybenzimidazole 576')
        .itemOutputs('projecte:relay_mk2')
        .duration(machineDuration)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:projecte/relay_mk3')
        .itemInputs([
            'projecte:relay_mk2',
            '2x gtceu:uv_emitter',
            '4x #forge:plates/dark_matter',
            'draconicevolution:awakened_core'
        ])
        .inputFluids('#forge:polybenzimidazole 576')
        .itemOutputs('projecte:relay_mk3')
        .duration(machineDuration)
        .EUt(UV);

    allthemods.recipes.gtceu.assembler('gregification:projecte/condenser_mk1')
        .itemInputs([
            'gtceu:luv_machine_hull',
            'gtceu:luv_field_generator',
            'projecte:alchemical_chest',
            '4x #forge:plates/refined_obsidian',
            '4x #forge:double_plates/stabilized_clathrate',
            '8x #forge:plates/enderium'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 576')
        .itemOutputs('projecte:condenser_mk1')
        .duration(machineDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:projecte/condenser_mk2')
        .itemInputs([
            'projecte:condenser_mk1',
            '4x #forge:plates/dark_matter',
            'gtceu:uv_field_generator'
        ])
        .inputFluids('#forge:polybenzimidazole 576')
        .itemOutputs('projecte:condenser_mk2')
        .duration(machineDuration)
        .EUt(UV);

    allthemods.recipes.gtceu.mega_chemical_reactor('gregification:dark_matter')
        .itemInputs('gtceu:neutrino')
        .inputFluids('#forge:naquadria_awakened 144')
        .itemOutputs('projecte:dark_matter')
        .duration(2600)
        .EUt(UV);

    allthemods.recipes.gtceu.mega_chemical_reactor('gregification:red_matter')
        .itemInputs('projecte:dark_matter')
        .inputFluids('#forge:purest_water 1000')
        .itemOutputs('projecte:red_matter')
        .duration(2600)
        .EUt(UV);
    
    ['white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray', 'light_gray', 'cyan', 'purple', 'blue', 'brown', 'green', 'red', 'black'].forEach(function(color) {
        allthemods.recipes.gtceu.assembler('gregification:' + color + '_alchemical_bag')
            .itemInputs('projecte:alchemical_chest', `5x #forge:wool/${color}`, '4x #forge:dusts/high_covalence')
            .itemOutputs(`projecte:${color}_alchemical_bag`)
            .duration(300)
            .EUt(HV);
    });

    allthemods.shapeless('projecte:transmutation_table', ['projecte:transmutation_tablet']).id('gregification:transmutation_tablet_to_table');

    allthemods.shapeless('projecte:transmutation_tablet', ['projecte:transmutation_table']).id('gregification:transmutation_table_to_tablet');

    allthemods.shapeless('projecte:gem_leggings', [
        'projecte:rm_leggings',
        'projecte:black_hole_band',
        'projecte:zero_ring',
        Item.of('projecte:klein_star_omega', '{StoredEMC:51200000L}').weakNBT()
    ]).consumeIngredient('projecte:zero_ring').id('gregification:projecte/gem_leggings');
});


// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
