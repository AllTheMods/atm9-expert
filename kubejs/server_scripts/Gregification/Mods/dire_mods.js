// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

//@ts-check
ServerEvents.recipes(allthemods => {
    /*
    allthemods.shaped('', [
        '',
        '',
        ''
    ], {
        :         
    }).id('gregification:');
    */
    const circuit = '#gtceu:circuits/iv'
    const plate = '#forge:plates/tungsten_steel'
    const field = 'gtceu:iv_field_generator'
    const battery = '#gtceu:batteries/iv'

    const lvCircuit = '#gtceu:circuits/lv'
    const lvPlate = '#forge:plates/steel'
    const lvField = 'gtceu:lv_field_generator'
    const lvBattery = '#gtceu:batteries/lv'
    const lvEmitter = 'gtceu:lv_emitter'
    const lvSensor = 'gtceu:lv_sensor'

    allthemods.shaped('spatialtoolscmp:portable_spatial_storage', [
        'PCP',
        'EBS',
        'PPP'
    ], {
        P: lvPlate,        
        B: lvBattery,
        C: lvCircuit,
        E: lvEmitter,
        S: lvSensor
    }).id('gregification:spatial_storage');

    allthemods.shaped('spatialtoolscmp:portable_spatial_cloner', [
        'PCP',
        'EBS',
        'PFP'
    ], {
        P: lvPlate,
        F: lvField,
        B: lvBattery,
        C: lvCircuit,
        E: lvEmitter,
        S: lvSensor
    }).id('gregification:spatial_cloner');

    allthemods.shaped('spatialtoolscmp:portable_spatial_replacer', [
        'PPP',
        'SBE',
        'PCP'
    ], {
        P: lvPlate,        
        B: lvBattery,
        C: lvCircuit,
        E: lvEmitter,
        S: lvSensor
    }).id('gregification:spatial_replacer');

    allthemods.shaped('spatialtoolscmp:portable_spatial_piper', [
        'SFE',
        'PBP',
        'PCP'
    ], {
        P: lvPlate,        
        B: lvBattery,
        C: lvCircuit,
        E: lvEmitter,
        S: lvSensor,
        F: lvField
    }).id('gregification:spatial_piper');

    
    allthemods.shaped('buildinggadgets2:gadget_building', [
        'PFP',
        'PBP',
        'PCP'
    ], {
        P: lvPlate,
        F: lvField,
        B: lvBattery,
        C: lvCircuit
    }).id('gregification:gadget_building');

    allthemods.shaped('buildinggadgets2:gadget_exchanging', [
        'PFP',
        'EBE',
        'PCP'
    ], {
        P: lvPlate,
        F: lvField,
        B: lvBattery,
        C: lvCircuit,
        E: '#forge:gems/ender_pearl'
    }).id('gregification:gadget_exchanging');

    allthemods.shaped('buildinggadgets2:gadget_copy_paste', [
        'PCP',
        'FBE',
        'PCP'
    ], {
        P: lvPlate,
        F: lvField,
        B: lvBattery,
        C: lvCircuit,
        E: '#forge:gems/ender_pearl'
    }).id('gregification:gadget_copy_paste');

    allthemods.shaped('buildinggadgets2:gadget_cut_paste', [
        'PFP',
        'EBC',
        'PCP'
    ], {
        P: lvPlate,
        F: lvField,
        B: lvBattery,
        C: lvCircuit,
        E: '#forge:gems/ender_pearl'
    }).id('gregification:gadget_cut_paste');

    allthemods.shaped('buildinggadgets2:gadget_destruction', [
        'PFP',
        'CBC',
        'PFP'
    ], {
        P: plate,
        F: field,
        B: battery,
        C: circuit,        
    }).id('gregification:gadget_destruction');

    allthemods.shaped('justdirethings:creaturecatcher', [
        'PCP',
        'BFB',
        'PMP'
    ], {
        P: plate,
        F: field,
        B: '#forge:double_plates/blazegold',
        C: circuit,
        M: 'industrialforegoing:mob_imprisonment_tool'
    }).id('gregification:creature_catcher');

    allthemods.shaped('mininggadgets:mininggadget_simple', [
        'LFP',
        'CBP',
        'CBP'
    ], {
        P: '#forge:plates/stainless_steel',
        F: 'gtceu:hv_field_generator',
        B: '#gtceu:batteries/hv',
        C: '#gtceu:circuits/hv',        
        L: '#forge:lenses/diamond'
    }).id('gregification:mininggadget_simple');

    allthemods.shapeless('mininggadgets:mininggadget_fancy', ['mininggadgets:mininggadget_simple'])
    allthemods.shapeless('mininggadgets:mininggadget', ['mininggadgets:mininggadget_fancy'])
    allthemods.shapeless('mininggadgets:mininggadget_simple', ['mininggadgets:mininggadget'])
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
