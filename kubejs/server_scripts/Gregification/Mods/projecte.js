// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.recipes.gtceu.assembler('gregification:condenser_mk1')
        .itemInputs('gtceu:iv_machine_hull', '4x minecraft:obsidian', '4x #forge:double_plates/stabilized_clathrate', 'projecte:alchemical_chest','8x #forge:plates/enderium', 'gtceu:iv_field_generator')
        .inputFluids('#forge:polytetrafluoroethylene 576')
        .itemOutputs('projecte:condenser_mk1')
        .duration(1800)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:condenser_mk2')
        .itemInputs('projecte:condenser_mk1', '4x #forge:plates/dark_matter', 'gtceu:uv_field_generator')
        .inputFluids('#forge:polybenzimidazole 576')
        .itemOutputs('projecte:condenser_mk2')
        .duration(1800)
        .EUt(UV);

    allthemods.recipes.gtceu.assembler('gregification:collector_mk1')
        .itemInputs('gtceu:iv_machine_hull', '6x #forge:plates/glowstone', 'gtceu:iv_field_generator', 'ironfurnaces:netherite_furnace')
        .inputFluids('#forge:polytetrafluoroethylene 576')
        .itemOutputs('projecte:collector_mk1')
        .duration(1800)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:collector_mk2')
        .itemInputs('projecte:collector_mk1', '6x #forge:plates/refined_glowstone', 'gtceu:luv_field_generator')        
        .inputFluids('#forge:polybenzimidazole 576')
        .itemOutputs('projecte:collector_mk2')
        .duration(1800)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:collector_mk3')
        .itemInputs('projecte:collector_mk2', '6x #forge:plates/refined_glowstone', 'gtceu:zpm_field_generator')        
        .inputFluids('#forge:polybenzimidazole 576')
        .itemOutputs('projecte:collector_mk3')
        .duration(1800)
        .EUt(ZPM);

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
});


// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
