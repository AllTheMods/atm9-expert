// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const routerDuration = 300;
    const wirelessDuration = 600;

    allthemods.shaped('xnet:controller', [
        'PEP',
        'CRC',
        'LSL'
    ], {
        P: '#forge:plates/titanium',
        E: 'gtceu:ev_emitter',
        S: 'gtceu:ev_sensor',
        C: '#gtceu:circuits/ev',
        R: 'gtceu:router_casing',
        L: 'laserio:logic_chip'
    }).id('gregification:xnet/controller');

    allthemods.shaped('16x xnet:netcable_blue', [
        'WFW',
        'CDC',
        'WFW'
    ], {
        W: '#forge:fine_wires/enderium',
        F: '#forge:foils/polytetrafluoroethylene',
        C: 'integrateddynamics:cable',
        D: '#forge:dyes/blue'
    }).id('gregification:xnet/netcable_blue');

    allthemods.shaped('16x xnet:netcable_green', [
        'WFW',
        'CDC',
        'WFW'
    ], {
        W: '#forge:fine_wires/enderium',
        F: '#forge:foils/polytetrafluoroethylene',
        C: 'integrateddynamics:cable',
        D: '#forge:dyes/green'
    }).id('gregification:xnet/netcable_green');

    allthemods.shaped('16x xnet:netcable_red', [
        'WFW',
        'CDC',
        'WFW'
    ], {
        W: '#forge:fine_wires/enderium',
        F: '#forge:foils/polytetrafluoroethylene',
        C: 'integrateddynamics:cable',
        D: '#forge:dyes/red'
    }).id('gregification:xnet/netcable_red');

    allthemods.shaped('16x xnet:netcable_yellow', [
        'WFW',
        'CDC',
        'WFW'
    ], {
        W: '#forge:fine_wires/enderium',
        F: '#forge:foils/polytetrafluoroethylene',
        C: 'integrateddynamics:cable',
        D: '#forge:dyes/yellow'
    }).id('gregification:xnet/netcable_yellow');

    allthemods.shaped('16x xnet:netcable_routing', [
        'WFW',
        'CDC',
        'WFW'
    ], {
        W: '#forge:fine_wires/niobium_titanium',
        F: '#forge:foils/polytetrafluoroethylene',
        C: 'integrateddynamics:cable',
        D: '#forge:dyes/black'
    }).id('gregification:xnet/netcable_routing');

    allthemods.shaped('2x xnet:connector_blue', [
        'RNR',
        'ICI',
        'P P'
    ], {
        R: '#forge:rings/enderium',
        P: '#forge:plates/titanium',
        I: 'enderio:item_conduit',
        N: 'xnet:netcable_blue',
        C: '#gtceu:circuits/ev'
    }).id('gregification:xnet/connector_blue');

    allthemods.shaped('2x xnet:connector_green', [
        'RNR',
        'ICI',
        'P P'
    ], {
        R: '#forge:rings/enderium',
        P: '#forge:plates/titanium',
        I: 'enderio:item_conduit',
        N: 'xnet:netcable_green',
        C: '#gtceu:circuits/ev'
    }).id('gregification:xnet/connector_green');

    allthemods.shaped('2x xnet:connector_red', [
        'RNR',
        'ICI',
        'P P'
    ], {
        R: '#forge:rings/enderium',
        P: '#forge:plates/titanium',
        I: 'enderio:item_conduit',
        N: 'xnet:netcable_red',
        C: '#gtceu:circuits/ev'
    }).id('gregification:xnet/connector_red');

    allthemods.shaped('2x xnet:connector_yellow', [
        'RNR',
        'ICI',
        'P P'
    ], {
        R: '#forge:rings/enderium',
        P: '#forge:plates/titanium',
        I: 'enderio:item_conduit',
        N: 'xnet:netcable_yellow',
        C: '#gtceu:circuits/ev'
    }).id('gregification:xnet/connector_yellow');

    allthemods.shaped('xnet:connector_routing', [
        'PXP',
        'NCN'
    ], {
        P: '#forge:plates/tungsten_steel',
        N: 'xnet:netcable_routing',
        X: '#xnet:connectors',
        C: '#gtceu:circuits/ev'
    }).id('gregification:xnet/connector_routing');

    allthemods.shaped('xnet:connector_upgrade', [
        'RLR',
        'ECE'
    ], {
        R: '#forge:rings/enderium',
        E: '#forge:plates/ender_pearl',
        L: 'laserio:logic_chip',
        C: '#gtceu:circuits/ev'
    }).id('gregification:xnet/connector_upgrade');

    allthemods.shapeless('xnet:advanced_connector_blue', [
        'xnet:connector_blue',
        'xnet:connector_upgrade'
    ]).id('gregification:xnet/advanced_connector_blue');

    allthemods.shapeless('xnet:advanced_connector_green', [
        'xnet:connector_green',
        'xnet:connector_upgrade'
    ]).id('gregification:xnet/advanced_connector_green');

    allthemods.shapeless('xnet:advanced_connector_red', [
        'xnet:connector_red',
        'xnet:connector_upgrade'
    ]).id('gregification:xnet/advanced_connector_red');

    allthemods.shapeless('xnet:advanced_connector_yellow', [
        'xnet:connector_yellow',
        'xnet:connector_upgrade'
    ]).id('gregification:xnet/advanced_connector_yellow');

    allthemods.shapeless('xnet:advanced_connector_routing', [
        'xnet:connector_routing',
        'xnet:connector_upgrade'
    ]).id('gregification:xnet/advanced_connector_routing');

    allthemods.shaped('xnet:redstone_proxy', [
        ' P ',
        'RNW',
        ' P '
    ], {
        P: '#forge:plates/enderium',
        R: 'integrateddynamics:part_redstone_reader',
        N: 'gtceu:router_casing',
        W: 'integrateddynamics:part_redstone_writer'
    }).id('gregification:xnet/redstone_proxy');

    allthemods.recipes.gtceu.assembler('gregification:xnet/router')
        .itemInputs([
            'gtceu:router_casing',
            'laserio:logic_chip',
            '2x #gtceu:circuits/ev',
            '4x xnet:connector_routing',
            '2x #forge:plates/ender_pearl'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('xnet:router')
        .duration(routerDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:xnet/wireless_router')
        .itemInputs([
            'gtceu:router_casing',
            'ae2:wireless_receiver',
            'gtceu:betavoltaic_microcell',
            'gtceu:luv_emitter',
            '2x #gtceu:circuits/luv',
            '4x #forge:plates/enderium'
        ])
        .inputFluids('#forge:polybenzimidazole 144')
        .itemOutputs('xnet:wireless_router')
        .duration(wirelessDuration)
        .EUt(LuV);

    allthemods.shaped('xnet:antenna_base', [
        'P P',
        ' F ',
        'PCP'
    ], {
        P: '#forge:plates/enderium',
        F: '#forge:frames/rhodium_plated_palladium',
        C: '#gtceu:circuits/luv'
    }).id('gregification:xnet/antenna_base');

    allthemods.shaped('xnet:antenna', [
        'RLR',
        ' S ',
        'RLR'
    ], {
        R: '#forge:rings/enderium',
        L: '#forge:rods/long/rhodium_plated_palladium',
        S: 'gtceu:luv_sensor'
    }).id('gregification:xnet/antenna');

    allthemods.recipes.gtceu.assembler('gregification:xnet/antenna_dish')
        .itemInputs([
            'ae2:wireless_booster',
            'mekanism:teleportation_core',
            'gtceu:luv_field_generator',
            '4x #gtceu:wires/quadruple/niobium_titanium',
            '4x #forge:plates/naquadah_alloy'
        ])
        .inputFluids('#forge:polybenzimidazole 288')
        .itemOutputs('xnet:antenna_dish')
        .duration(wirelessDuration)
        .EUt(LuV);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
