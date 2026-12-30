// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const cellDuration = 400;
    const mirrorDuration = 200;
    const upgradeDuration = 400;
    const panelDuration = 600;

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
        '#forge:soldering_alloy 144',
        '2x solarflux:mirror',
        LV,
        mirrorDuration
    );

    //emerald
    addAssembler(
        [
            '2x gtceu:tempered_glass',
            '2x #forge:plates/sterling_silver',
            '#forge:frames/dark_steel',
            'solarflux:mirror'
        ],
        '#forge:polyethylene 144',
        '2x solarflux:emerald_glass',
        HV,
        mirrorDuration
    );

    //ender
    addAssembler(
        [
            '2x gtceu:laminated_glass',
            '2x #forge:plates/lumium',
            '#forge:frames/end_steel',
            'solarflux:emerald_glass'
        ],
        '#forge:polytetrafluoroethylene 144',
        '2x solarflux:ender_glass',
        EV,
        mirrorDuration
    );

    //blazing
    addAssembler(
        [
            '2x gtceu:laminated_glass',
            '2x #forge:plates/draconium',
            '#forge:frames/naquadah_alloy',
            'solarflux:ender_glass',
            'gtceu:quantum_eye'
        ],
        '#forge:polybenzimidazole 144',
        '2x solarflux:blazing_coating',
        ZPM,
        mirrorDuration
    );

    addAssembler(
        [
            '2x solarflux:mirror',
            '2x #gtceu:wires/copper',
            '2x #forge:plates/lapis'
        ],
        '#forge:soldering_alloy 144',
        '2x solarflux:photovoltaic_cell_1',
        LV,
        cellDuration,
        1
    );

    addAssembler(
        [
            '2x solarflux:mirror',
            'solarflux:photovoltaic_cell_1',
            '2x #gtceu:wires/electrum',
            '2x #forge:plates/lapis'
        ],
        '#forge:polyethylene 144',
        '2x solarflux:photovoltaic_cell_2',
        MV,
        cellDuration,
        2
    );

    addAssembler(
        [
            '2x solarflux:emerald_glass',
            'solarflux:photovoltaic_cell_2',
            '2x #gtceu:wires/electrum',
            '2x #forge:plates/glowstone'
        ],
        '#forge:polyethylene 144',
        '2x solarflux:photovoltaic_cell_3',
        HV,
        cellDuration,
        3
    );

    addAssembler(
        [
            '2x solarflux:ender_glass',
            'solarflux:photovoltaic_cell_3',
            '2x #gtceu:wires/end_steel',
            '2x #forge:plates/diamond'
        ],
        '#forge:polytetrafluoroethylene 144',
        '2x solarflux:photovoltaic_cell_4',
        EV,
        cellDuration,
        4
    );

    addAssembler(
        [
            '2x solarflux:ender_glass',
            'solarflux:photovoltaic_cell_4',
            '2x #gtceu:wires/end_steel',
            '2x #forge:plates/fiery',
            '2x #forge:plates/steeleaf',
            '2x #forge:plates/knightmetal'
        ],
        '#forge:polytetrafluoroethylene 144',
        '2x solarflux:twilightforest/twilight_cell_1',
        IV,
        cellDuration,
        7
    );

    addAssembler(
        [
            '2x solarflux:ender_glass',
            'solarflux:twilightforest/twilight_cell_1',
            '2x #gtceu:wires/end_steel',
            '2x #forge:plates/carminite',
            '2x #forge:plates/knightmetal'
        ],
        '#forge:polytetrafluoroethylene 144',
        '2x solarflux:twilightforest/twilight_cell_2',
        IV,
        cellDuration,
        8
    );

    addAssembler(
        [
            '2x solarflux:ender_glass',
            'solarflux:twilightforest/twilight_cell_2',
            '2x #gtceu:wires/double/yttrium_barium_cuprate',
            '4x #forge:plates/diamond',
            '2x #forge:plates/draconium'
        ],
        '#forge:polybenzimidazole 144',
        '2x solarflux:photovoltaic_cell_5',
        LuV,
        cellDuration,
        5
    );

    addAssembler(
        [
            '2x solarflux:blazing_coating',
            'solarflux:photovoltaic_cell_5',
            '2x #gtceu:wires/double/bismuth_strontium_calcium_copper_oxide',
            '8x #forge:foils/cadmium_telluride'
        ],
        '#forge:polybenzimidazole 144',
        '2x solarflux:photovoltaic_cell_6',
        UV,
        cellDuration,
        6
    );

    addAssembler(
        [
            'solarflux:photovoltaic_cell_1',
            'gtceu:lv_machine_hull',
            '#gtceu:circuits/lv',
            'solarflux:mirror',
            '2x #forge:plates/steel'
        ],
        '#forge:soldering_alloy 144',
        'solarflux:sp_1',
        LV,
        panelDuration
    );

    addAssembler(
        [
            'solarflux:photovoltaic_cell_1',
            'solarflux:sp_1',
            '#gtceu:circuits/lv',
            '2x solarflux:mirror',
            '4x #forge:plates/steel'
        ],
        '#forge:soldering_alloy 144',
        'solarflux:sp_2',
        LV,
        panelDuration
    );

    addAssembler(
        [
            'solarflux:photovoltaic_cell_2',
            '2x solarflux:sp_2',
            'gtceu:mv_machine_hull',
            '#gtceu:circuits/mv',
            'solarflux:mirror',
            '2x #forge:plates/aluminum'
        ],
        '#forge:soldering_alloy 144',
        'solarflux:sp_3',
        MV,
        panelDuration
    );

    addAssembler(
        [
            'solarflux:photovoltaic_cell_2',
            'solarflux:sp_3',
            '#gtceu:circuits/mv',
            '2x solarflux:mirror',
            '4x #forge:plates/aluminum'
        ],
        '#forge:soldering_alloy 144',
        'solarflux:sp_4',
        MV,
        panelDuration
    );

    addAssembler(
        [
            'solarflux:photovoltaic_cell_3',
            '2x solarflux:sp_4',
            'gtceu:hv_machine_hull',
            '#gtceu:circuits/hv',
            'solarflux:emerald_glass',
            '2x #forge:plates/signalum'
        ],
        '#forge:soldering_alloy 144',
        'solarflux:sp_5',
        HV,
        panelDuration
    );

    addAssembler(
        [
            'solarflux:photovoltaic_cell_3',
            'solarflux:sp_5',
            '#gtceu:circuits/hv',
            '2x solarflux:emerald_glass',
            '4x #forge:plates/signalum'
        ],
        '#forge:soldering_alloy 144',
        'solarflux:sp_6',
        HV,
        panelDuration
    );

    addAssembler(
        [
            'solarflux:photovoltaic_cell_4',
            '2x solarflux:sp_6',
            'gtceu:ev_machine_hull',
            '#gtceu:circuits/ev',
            'solarflux:ender_glass',
            '2x #forge:plates/lumium'
        ],
        '#forge:soldering_alloy 144',
        'solarflux:sp_7',
        EV,
        panelDuration
    );

    addAssembler(
        [
            'solarflux:photovoltaic_cell_4',
            'solarflux:sp_7',
            '#gtceu:circuits/ev',
            '2x solarflux:ender_glass',
            '4x #forge:plates/lumium'
        ],
        '#forge:soldering_alloy 144',
        'solarflux:sp_8',
        EV,
        panelDuration
    );

    addAssembler(
        [
            'solarflux:twilightforest/twilight_cell_1',
            '2x solarflux:sp_8',
            'gtceu:iv_machine_hull',
            '#gtceu:circuits/iv',
            'solarflux:ender_glass',
            '2x #forge:plates/enderium',
            '#forge:dense_plates/fiery',
            '4x twilightforest:torchberries'
        ],
        '#forge:soldering_alloy 144',
        'solarflux:sp_tf.fiery',
        IV,
        panelDuration
    );

    addAssembler(
        [
            'solarflux:twilightforest/twilight_cell_2',
            'solarflux:sp_tf.fiery',
            '#gtceu:circuits/iv',
            '2x solarflux:ender_glass',
            '4x #forge:plates/enderium',
            '#forge:dense_plates/carminite',
            '8x twilightforest:torchberries'
        ],
        '#forge:soldering_alloy 144',
        'solarflux:sp_tf.carminite',
        IV,
        panelDuration
    );

    addAssembler(
        [
            'solarflux:photovoltaic_cell_5',
            '2x solarflux:sp_tf.carminite',
            'gtceu:luv_machine_hull',
            '#gtceu:circuits/luv',
            'solarflux:ender_glass',
            '2x #forge:plates/draconium',
            '8x #forge:foils/cadmium_telluride'
        ],
        '#forge:soldering_alloy 144',
        'solarflux:sp_custom_cadmium_pannel',
        LuV,
        panelDuration
    );

    addAssembler(
        [
            'gtceu:perovskite_photovoltaic_cell',
            'solarflux:sp_custom_cadmium_pannel',
            '#gtceu:circuits/luv',
            '2x solarflux:ender_glass',
            '4x #forge:plates/draconium',
            '8x #forge:foils/silver'
        ],
        '#forge:soldering_alloy 144',
        'solarflux:sp_custom_perovskite_panel',
        LuV,
        panelDuration
    );

    addAssembler(
        [
            'solarflux:photovoltaic_cell_5',
            '2x solarflux:sp_custom_perovskite_panel',
            'gtceu:zpm_machine_hull',
            '#gtceu:circuits/zpm',
            '2x solarflux:blazing_coating',
            'draconicevolution:wyvern_core',
            'draconicevolution:wyvern_energy_core',
            '16x #forge:foils/cadmium_telluride',
            '4x #gtceu:wires/quadruple/bismuth_strontium_calcium_copper_oxide'
        ],
        '#forge:soldering_alloy 144',
        'solarflux:sp_de.wyvern',
        ZPM,
        panelDuration
    );

    addAssembler(
        [
            'solarflux:photovoltaic_cell_6',
            '2x solarflux:sp_de.wyvern',
            'gtceu:uv_machine_hull',
            '#gtceu:circuits/uv',
            '2x solarflux:blazing_coating',
            'draconicevolution:awakened_core',
            'draconicevolution:draconic_energy_core',
            '32x #forge:foils/cadmium_telluride',
            '4x #gtceu:wires/quadruple/enriched_naquadah_trinium_europium_duranide'
        ],
        '#forge:soldering_alloy 144',
        'solarflux:sp_de.draconic',
        UV,
        panelDuration
    );

    addAssembler(
        [
            'solarflux:photovoltaic_cell_6',
            '2x solarflux:sp_de.draconic',
            'gtceu:uhv_machine_hull',
            '#gtceu:circuits/uhv',
            '2x solarflux:blazing_coating',
            'draconicevolution:chaotic_core',
            'draconicevolution:chaotic_energy_core',
            '64x #forge:foils/cadmium_telluride',
            '4x #gtceu:wires/quadruple/ruthenium_trinium_americium_neutronate'
        ],
        '#forge:soldering_alloy 144',
        'solarflux:sp_de.chaotic',
        UHV,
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
            '4x solarflux:blank_upgrade',
            'solarflux:photovoltaic_cell_6',
            'gtceu:perovskite_photovoltaic_cell',
            'draconicevolution:medium_chaos_frag',
            '#gtceu:circuits/uv',
            '4x #gtceu:wires/quadruple/bismuth_strontium_calcium_copper_oxide',
            '4x #forge:plates/draconium_awakened',
            '8x #forge:foils/cadmium_telluride'
        ],
        '#forge:polybenzimidazole 288',
        '4x solarflux:efficiency_upgrade',
        UV,
        upgradeDuration
    );

    // Transfer
    addAssembler(
        [
            'solarflux:blank_upgrade',
            '#gtceu:circuits/hv',
            '2x #forge:plates/electrum',
            '4x #forge:plates/redstone'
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
            '4x #forge:plates/redstone'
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
            '4x #forge:plates/ender_pearl'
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
            '4x #forge:plates/ender_pearl'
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
            '4x #forge:plates/ender_pearl'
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
            'solarflux:blank_upgrade',
            '#gtceu:circuits/iv',
            '2x #forge:plates/carminite',
            '2x #forge:plates/knightmetal'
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
