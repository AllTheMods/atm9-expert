// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const liningDuration = 200;

    allthemods.recipes.gtceu.assembler('gregification:casings/steel_basin_lining')
        .itemInputs(
            'gtceu:solid_machine_casing',
            '2x #forge:double_plates/steel',
            '#gtceu:circuits/lv',
            '4x #forge:foils/mica_insulator'
        )
        .itemOutputs('gtceu:steel_basin_lining')
        .duration(liningDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:casings/aluminium_basin_lining')
        .itemInputs(
            'gtceu:steel_basin_lining',
            '4x #forge:double_plates/aluminium',
            '2x #gtceu:circuits/mv',
            '8x #forge:foils/mica_insulator',
            'gtceu:mv_electric_pump'
        )
        .itemOutputs('gtceu:aluminium_basin_lining')
        .duration(liningDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:casings/stainless_steel_basin_lining')
        .itemInputs(
            'gtceu:aluminium_basin_lining',
            '4x #forge:double_plates/stainless_steel',
            '2x #gtceu:circuits/hv',
            '12x #forge:foils/mica_insulator',
            'gtceu:hv_electric_pump'
        )
        .itemOutputs('gtceu:stainless_steel_basin_lining')
        .duration(liningDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:casings/titanium_basin_lining')
        .itemInputs(
            'gtceu:stainless_steel_basin_lining',
            '4x #forge:double_plates/titanium',
            '2x #gtceu:circuits/ev',
            '16x #forge:foils/mica_insulator',
            'gtceu:ev_electric_pump'
        )
        .itemOutputs('gtceu:titanium_basin_lining')
        .duration(liningDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:casings/tungsten_steel_basin_lining')
        .itemInputs(
            'gtceu:titanium_basin_lining',
            '4x #forge:double_plates/tungsten_steel',
            '2x #gtceu:circuits/iv',
            '24x #forge:foils/mica_insulator',
            'gtceu:iv_electric_pump'
        )
        .itemOutputs('gtceu:tungsten_steel_basin_lining')
        .duration(liningDuration)
        .EUt(IV);
});
