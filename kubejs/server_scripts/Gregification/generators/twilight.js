// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.recipes.gtceu.twilight_generator('gregification:generator/twilight')
        .notConsumable('gtceu:twilight_core')
        .dimension('twilightforest:twilight_forest')
        .duration(20)
        .EUt(-HV)

    allthemods.shaped('gtceu:twilight_core', [
        'SDS',
        'DCD',
        'SDS'
    ], {
        D: '#forge:dense_plates/steeleaf',
        C: '#forge:frames/steeleaf',
        S: 'twilightforest:torchberries'
    }).id('gregification:solar_generator/twilight_core')

    allthemods.shaped('gtceu:hv_twilight_generator', [
        'DGD',
        'MHM',
        'DCD'
    ], {
        H: 'gtceu:hv_machine_hull',
        C: '#gtceu:circuits/hv',
        M: '#forge:gears/steeleaf',
        D: '#forge:double_plates/steeleaf',
        G: 'solarflux:photovoltaic_cell_2'
    }).id('gregification:solar_generator/hv_twilight_generator')

    allthemods.shaped('gtceu:ev_twilight_generator', [
        'DGD',
        'MHM',
        'DCD'
    ], {
        H: 'gtceu:ev_machine_hull',
        C: '#gtceu:circuits/ev',
        M: '#forge:gears/steeleaf',
        D: '#forge:double_plates/knightmetal',
        G: 'solarflux:photovoltaic_cell_2'
    }).id('gregification:solar_generator/ev_twilight_generator')

    allthemods.shaped('gtceu:iv_twilight_generator', [
        'DGD',
        'MHM',
        'DCD'
    ], {
        H: 'gtceu:iv_machine_hull',
        C: '#gtceu:circuits/iv',
        M: '#forge:gears/knightmetal',
        D: '#forge:double_plates/fiery',
        G: 'solarflux:photovoltaic_cell_3'
    }).id('gregification:solar_generator/iv_twilight_generator')

    allthemods.shaped('gtceu:luv_twilight_generator', [
        'DGD',
        'MHM',
        'DCD'
    ], {
        H: 'gtceu:luv_machine_hull',
        C: '#gtceu:circuits/luv',
        M: '#forge:gears/fiery',
        D: '#forge:dense_plates/carminite',
        G: 'gtceu:perovskite_photovoltaic_cell'
    }).id('gregification:solar_generator/luv_twilight_generator')
})
