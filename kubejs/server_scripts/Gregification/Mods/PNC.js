// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

//@ts-check
ServerEvents.recipes(allthemods => {
    const [ ULV, LV, MV, HV, EV, IV, LuV, ZPM, UV, UHV, UEV, UIV, UXV, OpV, MAX ] = GTValues.VA
    
    allthemods.shaped('gtceu:pneumatic_assembler', [
        'TPT',
        'CHC',
        'TPT'
    ], {
        H: 'gtceu:lv_machine_hull',
        C: '#gtceu:circuits/lv',
        T: '#forge:plates/steel',
        P: 'gtceu:lv_electric_piston'
    }).id('gregification:pnc/pneumatic_assembler')

    allthemods.shaped('gtceu:industrial_pressure_chamber', [
        'PCP',
        'CHC',
        'PTP'
    ], {
        H: 'gtceu:lv_machine_hull',
        C: '#gtceu:circuits/lv',
        T: '#gtceu:wires/octal/cadmium_copper',
        P: 'gtceu:lv_electric_piston'
    }).id('gregification:pnc/pressure_chamber')

    

});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
