// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.shaped('8x thermal:energy_duct', [
        'PPP',
        'CFC',
        'PPP'
    ], {
        P: '#forge:plates/darmstadtium',
        C: 'gtceu:uv_voltage_coil',
        F: 'fluxnetworks:flux_core'
    }).id('gregification:thermal/energy_duct')

    allthemods.shaped('16x thermal:fluid_duct', [
        'PPP',
        'M M',
        'PPP'
    ], {
        P: '#forge:plates/bronze',
        M: 'gtceu:lv_electric_pump'
    }).id('gregification:thermal/fluid_duct')

    allthemods.shaped('16x thermal:fluid_duct_windowed', [
        'PPP',
        'MGM',
        'PPP'
    ], {
        P: '#forge:plates/bronze',
        M: 'gtceu:lv_electric_pump',
        G: '#forge:glass'
    }).id('gregification:thermal/fluid_duct_windowed')

    allthemods.shaped('2x thermal:servo_attachment', [
        'SGS',
        'PMP'
    ], {
        S: '#forge:screws/iron',
        G: '#forge:glass',
        P: '#forge:plates/iron',
        M: 'gtceu:lv_electric_pump'
    }).id('gregification:thermal/servo_attachment')

    allthemods.shaped('2x thermal:filter_attachment', [
        'SGS',
        'PFP'
    ], {
        S: '#forge:screws/iron',
        G: '#forge:glass',
        P: '#forge:plates/iron',
        F: 'gtceu:fluid_filter'
    }).id('gregification:thermal/filter_attachment')

    allthemods.shaped('2x thermal:energy_limiter_attachment', [
        'SGS',
        'PCP'
    ], {
        S: '#forge:screws/iron',
        G: '#forge:glass',
        P: '#forge:plates/electrum',
        C: '#gtceu:circuits/lv'
    }).id('gregification:thermal/energy_limiter_attachment')

    allthemods.shaped('2x thermal:turbo_servo_attachment', [
        'SGS',
        'PMP'
    ], {
        S: '#forge:screws/iron',
        G: '#forge:glass',
        P: '#forge:plates/invar',
        M: 'gtceu:mv_electric_pump'
    }).id('gregification:thermal/turbo_servo_attachment')
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
