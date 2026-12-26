// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const cellDuration = 600;
    const mirrorDuration = 200;
    const upgradeDuration = 400;
    const panelDuration = 1000;

    const addAssembler = (itemsIn, fluidIn, itemsOut, eu, duration, program) => {
        const outputID = itemsOut.replace(/[^a-z0-9]/gi, '_');
        let recipe = allthemods.recipes.gtceu.assembler(`gregification:assembler/${outputID}`)
            .itemInputs(itemsIn)
            .itemOutputs(itemsOut)
            .duration(duration)
            .EUt(eu);
        if (fluidIn) {
            recipe.inputFluids(fluidIn);
        }
        if (program) {
            recipe.circuit(program);
        }
    };

    
    //mirror
    addAssembler(
        [
            '2x gtceu:tempered_glass',
            '2x #forge:plates/silver',
            '#forge:frames/steel'
        ],
        '#forge:soldering_alloy 288',
        '2x solarflux:mirror',
        LV,
        mirrorDuration        
    );

    //emerald
    addAssembler(
        [
            '2x gtceu:laminated_glass',
            '2x #forge:plates/sterling_silver',
            '#forge:frames/dark_steel',
            'solarflux:mirror'
        ],
        '#forge:polytetrafluoroethylene 288',
        '2x solarflux:emerald_glass',
        IV,
        mirrorDuration
    );

    //ender
    addAssembler(
        [
            '2x gtceu:laminated_glass',
            '2x #forge:plates/selenium',
            '#forge:frames/end_steel',
            'solarflux:emerald_glass'
        ],
        '#forge:polybenzimidazole 288',
        '2x solarflux:ender_glass',
        LuV,
        mirrorDuration
    );

    //blazing
    addAssembler(
        [
            '2x gtceu:laminated_glass',
            '2x #forge:plates/scandium',
            '#forge:frames/naquadah_alloy',
            'solarflux:ender_glass',
            'gtceu:quantum_eye'
        ],
        '#forge:polybenzimidazole 288',
        '2x solarflux:blazing_coating',
        ZPM,
        mirrorDuration
    );

    addAssembler(
        [
            '3x solarflux:mirror',
            '2x #gtceu:wires/copper',
            '2x #forge:plates/lapis',
            'gtceu:lv_machine_hull'
        ],
        '#forge:rubber 288',
        'solarflux:photovoltaic_cell_1',
        LV,
        cellDuration,
        1
    );

    addAssembler(
        [
            '2x solarflux:mirror',
            'solarflux:photovoltaic_cell_1',
            '2x #gtceu:wires/electrum',
            '2x #forge:plates/lapis',
            'gtceu:hv_machine_hull'
        ],
        '#forge:polyethylene 288',
        'solarflux:photovoltaic_cell_2',
        HV,
        cellDuration,
        2
    );

    addAssembler(
        [
            '2x solarflux:emerald_glass',
            'solarflux:photovoltaic_cell_2',
            '2x #gtceu:wires/electrum',
            '2x #forge:plates/glowstone',
            'gtceu:iv_machine_hull'
        ],
        '#forge:polytetrafluoroethylene 288',
        'solarflux:photovoltaic_cell_3',
        IV,
        cellDuration,
        3
    );

    addAssembler(
        [
            '2x solarflux:ender_glass',
            'solarflux:photovoltaic_cell_3',
            '2x #gtceu:wires/end_steel',
            '2x #forge:plates/diamond',
            'gtceu:zpm_machine_hull'
        ],
        '#forge:polybenzimidazole 288',
        'solarflux:photovoltaic_cell_4',
        ZPM,
        cellDuration,
        4
    );

    addAssembler(
        [
            '2x solarflux:blazing_coating',
            'solarflux:photovoltaic_cell_4',
            '2x #gtceu:wires/end_steel',
            '4x #forge:plates/diamond',
            'gtceu:uhv_machine_hull'
        ],
        '#forge:polybenzimidazole 576',
        'solarflux:photovoltaic_cell_5',
        UHV,
        cellDuration,
        5
    );

    addAssembler(
        [
            '2x solarflux:blazing_coating',
            'solarflux:photovoltaic_cell_5',
            '2x #gtceu:wires/end_steel',
            '8x #forge:foils/cadmium_telluride',
            'gtceu:uiv_machine_hull'
        ],
        '#forge:polybenzimidazole 1152',
        'solarflux:photovoltaic_cell_6',
        UIV,
        cellDuration,
        6
    );

    addAssembler(
        [
            'solarflux:photovoltaic_cell_1',
            'gtceu:lv_machine_hull',
            '#gtceu:circuits/lv',
            '2x solarflux:mirror',
            '2x #forge:plates/steel'
        ],
        '#forge:soldering_alloy 288',
        'solarflux:sp_1',
        LV,
        panelDuration
    );

    addAssembler(
        [
            'solarflux:photovoltaic_cell_1',
            '2x solarflux:sp_1',
            'gtceu:mv_machine_hull',
            '#gtceu:circuits/mv',
            '2x solarflux:mirror',
            '2x #forge:plates/aluminum'
        ],
        '#forge:soldering_alloy 288',
        'solarflux:sp_2',
        MV,
        panelDuration
    );

    addAssembler(
        [
            'solarflux:photovoltaic_cell_2',
            '2x solarflux:sp_2',
            'gtceu:hv_machine_hull',
            '#gtceu:circuits/hv',
            '2x solarflux:mirror',
            '2x #forge:plates/signalum'
        ],
        '#forge:soldering_alloy 288',
        'solarflux:sp_3',
        HV,
        panelDuration
    );

    addAssembler(
        [
            'solarflux:photovoltaic_cell_2',
            '2x solarflux:sp_3',
            'gtceu:ev_machine_hull',
            '#gtceu:circuits/ev',
            '2x solarflux:mirror',
            '2x #forge:plates/lumium'
        ],
        '#forge:soldering_alloy 288',
        'solarflux:sp_4',
        EV,
        panelDuration
    );

    addAssembler(
        [
            'solarflux:photovoltaic_cell_3',
            '2x solarflux:sp_4',
            'gtceu:iv_machine_hull',
            '#gtceu:circuits/iv',
            '2x solarflux:emerald_glass',
            '2x #forge:plates/enderium'
        ],
        '#forge:soldering_alloy 288',
        'solarflux:sp_5',
        IV,
        panelDuration
    );

    addAssembler(
        [
            'solarflux:photovoltaic_cell_3',
            '2x solarflux:sp_5',
            'gtceu:luv_machine_hull',
            '#gtceu:circuits/luv',
            '2x solarflux:emerald_glass',
            '2x #forge:plates/draconium'
        ],
        '#forge:soldering_alloy 288',
        'solarflux:sp_6',
        LuV,
        panelDuration
    );

    addAssembler(
        [
            'solarflux:photovoltaic_cell_4',
            '2x solarflux:sp_6',
            'gtceu:zpm_machine_hull',
            '#gtceu:circuits/zpm',
            '2x solarflux:ender_glass',
            '8x #forge:foils/cadmium_telluride',
            '2x gtceu:selenium_rectifier'
        ],
        '#forge:soldering_alloy 288',
        'solarflux:sp_7',
        ZPM,
        panelDuration
    );

    addAssembler(
        [
            'solarflux:photovoltaic_cell_4',
            '2x solarflux:sp_7',
            'gtceu:uv_machine_hull',
            '#gtceu:circuits/uv',
            '2x solarflux:ender_glass',
            '16x #forge:foils/cadmium_telluride',
            '4x gtceu:germanium_diode'
        ],
        '#forge:soldering_alloy 288',
        'solarflux:sp_8',
        UV,
        panelDuration
    );

    addAssembler(
        [
            'solarflux:photovoltaic_cell_5',
            '2x solarflux:sp_8',
            'gtceu:uhv_machine_hull',
            '#gtceu:circuits/uhv',
            '2x solarflux:blazing_coating',
            'draconicevolution:wyvern_core',
            '2x draconicevolution:wyvern_energy_core',
            '16x #forge:foils/cadmium_telluride',
            '2x gtceu:selenium_rectifier'
        ],
        '#forge:soldering_alloy 288',
        'solarflux:sp_de.wyvern',
        UHV,
        panelDuration
    );

    addAssembler(
        [
            'solarflux:photovoltaic_cell_5',
            '2x solarflux:sp_de.wyvern',
            'gtceu:uev_machine_hull',
            '#gtceu:circuits/uev',
            '2x solarflux:blazing_coating',
            'draconicevolution:awakened_core',
            '2x draconicevolution:draconic_energy_core',
            '32x #forge:foils/cadmium_telluride',
            '2x gtceu:selenium_rectifier'
        ],
        '#forge:soldering_alloy 288',
        'solarflux:sp_de.draconic',
        UEV,
        panelDuration
    );

    addAssembler(
        [
            'solarflux:photovoltaic_cell_6',
            '2x solarflux:sp_de.draconic',
            'gtceu:uiv_machine_hull',
            '#gtceu:circuits/uiv',
            '2x solarflux:blazing_coating',
            'draconicevolution:chaotic_core',
            '2x draconicevolution:chaotic_energy_core',
            '64x #forge:foils/cadmium_telluride',
            '8x gtceu:germanium_diode'
        ],
        '#forge:soldering_alloy 288',
        'solarflux:sp_de.chaotic',
        UIV,
        panelDuration
    );

    // Blank
    addAssembler(
        [
            '#gtceu:circuits/mv',
            '2x #gtceu:wires/quadruple/fluix',
            '4x #forge:rings/soularium'
        ],
        '#forge:polyethylene 288',
        '2x solarflux:blank_upgrade',
        MV,
        upgradeDuration
    );

    // Efficiency
    addAssembler(
        [
            'solarflux:blank_upgrade',
            '#gtceu:circuits/iv',
            '2x #forge:plates/hafnium',
            '4x #forge:dusts/redstone'
        ],
        '#forge:polytetrafluoroethylene 288',
        'solarflux:efficiency_upgrade',        
        IV,
        upgradeDuration
    );

    // Transfer
    addAssembler(
        [
            'solarflux:blank_upgrade',
            '#gtceu:circuits/hv',
            '2x #forge:plates/electrum',
            '4x #forge:dusts/redstone'
        ],
        '#forge:polyethylene 288',
        'solarflux:transfer_rate_upgrade',
        HV,
        upgradeDuration
    );

    // Capacity
    addAssembler(
        [
            'solarflux:blank_upgrade',
            '#gtceu:circuits/ev',
            '2x #forge:plates/diamond',
            '4x #forge:dusts/redstone'
        ],
        '#forge:polyethylene 288',
        'solarflux:capacity_upgrade',
        EV,
        upgradeDuration
    );

    // Machine Traversal
    addAssembler(
        [
            'solarflux:blank_upgrade',
            '#gtceu:circuits/ev',
            '2x gtceu:ev_field_generator',
            '4x #forge:dusts/ender'
        ],
        '#forge:polyethylene 288',
        'solarflux:traversal_upgrade',
        EV,
        upgradeDuration,
        1
    );

    // Dispersive
    addAssembler(
        [
            'solarflux:blank_upgrade',
            '#gtceu:circuits/ev',
            '2x gtceu:ev_field_generator',
            '4x #forge:dusts/ender'
        ],
        '#forge:polyethylene 288',
        'solarflux:dispersive_upgrade',
        EV,
        upgradeDuration,
        2
    );

    addAssembler(
        [
            'solarflux:blank_upgrade',
            '#gtceu:circuits/ev',
            '2x gtceu:ev_field_generator',
            '4x #forge:dusts/ender'
        ],
        '#forge:polyethylene 288',
        'solarflux:block_charging_upgrade',
        EV,
        upgradeDuration,
        3
    );

    // Furnace
    addAssembler(
        [
            'solarflux:blank_upgrade',
            '#gtceu:circuits/hv',
            '2x gtceu:hv_field_generator',
            '4x #forge:plates/elementium'
        ],
        '#forge:polyethylene 288',
        'solarflux:furnace_upgrade',
        HV,
        upgradeDuration
    );

    // AE2
    addAssembler(
        [
            'solarflux:blank_upgrade',
            '#gtceu:circuits/hv',
            'ae2:energy_acceptor',
            '4x #forge:plates/elementium'
        ],
        '#forge:polyethylene 288',
        'solarflux:ae2/energy_upgrade',
        HV,
        upgradeDuration
    );

    // Twilight
    addAssembler(
        [
            'solarflux:efficiency_upgrade',
            '#gtceu:circuits/iv',
            '2x #forge:gems/carminite',
            '2x #forge:ingots/ironwood'
        ],
        '#forge:polytetrafluoroethylene 288',
        'solarflux:twilightforest/twilight_upgrade',
        IV,
        upgradeDuration,        
    );

    
    allthemods.recipes.gtceu.large_chemical_reactor('gregification:indium/precipitate_hydroxide')
        .itemInputs('4x #forge:dusts/indium', '12x #forge:dusts/sodium_hydroxide')
        .inputFluids('#forge:sulfuric_acid 6000')
        .itemOutputs('4x gtceu:indium_hydroxide_dust', '6x gtceu:sodium_sulfate_dust')
        .outputFluids('gtceu:hydrogen 12000')
        .circuit(11)
        .duration(400)
        .EUt(IV);
        
    allthemods.recipes.gtceu.large_chemical_reactor('gregification:perovskite/caesium_hydroxide')
        .itemInputs('2x #forge:dusts/caesium')
        .inputFluids('minecraft:water 2000')
        .itemOutputs('2x gtceu:caesium_hydroxide_dust')
        .outputFluids('gtceu:hydrogen 2000')
        .duration(400)
        .EUt(IV);

    allthemods.recipes.gtceu.large_chemical_reactor('gregification:perovskite/lead_chloride')
        .itemInputs('2x gtceu:lead_sulfate_cake_dust')
        .inputFluids('#forge:hydrochloric_acid 4000')
        .itemOutputs('2x gtceu:lead_chloride_dust')
        .outputFluids('gtceu:sulfuric_acid 2000')
        .duration(400)
        .EUt(IV);

    allthemods.recipes.gtceu.large_chemical_reactor('gregification:perovskite/caesium_bromide')
        .itemInputs('2x #forge:dusts/caesium_hydroxide')
        .inputFluids('#forge:hydrobromic_acid 2000')
        .itemOutputs('2x gtceu:caesium_bromide_dust')
        .outputFluids('minecraft:water 2000')
        .duration(400)
        .EUt(IV);
            
    allthemods.recipes.gtceu.dissolution_tank('gregification:perovskite/ink')
        .itemInputs('2x #forge:dusts/lead_chloride', '6x #forge:dusts/caesium_bromide')
        .inputFluids('#forge:ethanol 2000')
        .itemOutputs('4x gtceu:caesium_chloride_dust')
        .outputFluids('gtceu:perovskite_ink 2000')
        .addData('ebf_temp', COIL_TEMPS.HSS_G)
        .duration(400)
        .EUt(IV);
        
    allthemods.recipes.gtceu.distillation_tower('gregification:perovskite/crystallize')
        .inputFluids('#forge:perovskite_ink 2000')
        .itemOutputs('2x gtceu:caesium_lead_bromide_dust')
        .outputFluids('gtceu:ethanol 2000')
        .duration(400)
        .EUt(IV);
    
    allthemods.recipes.gtceu.assembler('gregification:perovskite/photovoltaic_cell')
        .itemInputs('solarflux:photovoltaic_cell_3',
            '2x gtceu:tempered_glass',
            '2x #forge:dusts/indium_tin_oxide',
            '2x #forge:dusts/caesium_lead_bromide',
            '4x #forge:foils/silver')
        .inputFluids('#forge:polytetrafluoroethylene 288')
        .itemOutputs('gtceu:perovskite_photovoltaic_cell')
        .cleanroom(CleanroomType.CLEANROOM)
        .duration(600)
        .EUt(LuV);
    
    allthemods.recipes.gtceu.mixer('gregification:perovskite/ito_blend')
        .itemInputs('9x #forge:dusts/indium_iii_oxide', '1x #forge:dusts/cassiterite')
        .itemOutputs('10x gtceu:indium_tin_oxide_dust')
        .duration(200)
        .EUt(EV);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
