// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const generatorDuration = 400;

    allthemods.recipes.gtceu.assembler('gregification:industrialforegoing/mycelial_culinary')
        .itemInputs([
            'industrialforegoing:machine_frame_simple',
            '2x #gtceu:circuits/ev',
            'gtceu:ev_field_generator',
            '4x #forge:plates/titanium',
            '4x minecraft:cooked_beef',
            '4x minecraft:golden_carrot'
        ])
        .inputFluids('#forge:polyvinyl_chloride 288')
        .itemOutputs('industrialforegoing:mycelial_culinary')
        .duration(generatorDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:industrialforegoing/mycelial_frosty')
        .itemInputs([
            'industrialforegoing:machine_frame_simple',
            '2x #gtceu:circuits/ev',
            'gtceu:ev_field_generator',
            '4x #forge:plates/titanium',
            '16x minecraft:snowball',
            '4x minecraft:packed_ice'
        ])
        .inputFluids('#forge:polyvinyl_chloride 288')
        .itemOutputs('industrialforegoing:mycelial_frosty')
        .duration(generatorDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:industrialforegoing/mycelial_furnace')
        .itemInputs([
            'industrialforegoing:machine_frame_simple',
            '2x #gtceu:circuits/ev',
            'gtceu:ev_field_generator',
            '4x #forge:plates/titanium',
            '2x minecraft:blast_furnace',
            '4x #forge:storage_blocks/coal'
        ])
        .inputFluids('#forge:polyvinyl_chloride 288')
        .itemOutputs('industrialforegoing:mycelial_furnace')
        .duration(generatorDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:industrialforegoing/mycelial_pink')
        .itemInputs([
            'industrialforegoing:machine_frame_simple',
            '2x #gtceu:circuits/ev',
            'gtceu:ev_field_generator',
            '4x #forge:plates/titanium',
            '8x #forge:dyes/pink',
            '4x industrialforegoing:pink_slime'
        ])
        .inputFluids('#forge:polyvinyl_chloride 288')
        .itemOutputs('industrialforegoing:mycelial_pink')
        .duration(generatorDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:industrialforegoing/mycelial_crimed')
        .itemInputs([
            'industrialforegoing:machine_frame_advanced',
            '2x #gtceu:circuits/iv',
            'gtceu:iv_field_generator',
            '4x #forge:plates/tungsten_steel',
            '4x minecraft:crimson_fungus',
            '8x minecraft:nether_wart_block'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 288')
        .itemOutputs('industrialforegoing:mycelial_crimed')
        .duration(generatorDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:industrialforegoing/mycelial_death')
        .itemInputs([
            'industrialforegoing:machine_frame_advanced',
            '2x #gtceu:circuits/iv',
            'gtceu:iv_field_generator',
            '4x #forge:plates/tungsten_steel',
            '16x minecraft:rotten_flesh',
            '8x minecraft:bone'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 288')
        .itemOutputs('industrialforegoing:mycelial_death')
        .duration(generatorDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:industrialforegoing/mycelial_disenchantment')
        .itemInputs([
            'industrialforegoing:machine_frame_advanced',
            '2x #gtceu:circuits/iv',
            'gtceu:iv_field_generator',
            '4x #forge:plates/tungsten_steel',
            '8x minecraft:book',
            'minecraft:grindstone'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 288')
        .itemOutputs('industrialforegoing:mycelial_disenchantment')
        .duration(generatorDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:industrialforegoing/mycelial_ender')
        .itemInputs([
            'industrialforegoing:machine_frame_advanced',
            '2x #gtceu:circuits/iv',
            'gtceu:iv_field_generator',
            '4x #forge:plates/tungsten_steel',
            '8x #forge:plates/ender_pearl',
            '2x minecraft:ender_eye'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 288')
        .itemOutputs('industrialforegoing:mycelial_ender')
        .duration(generatorDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:industrialforegoing/mycelial_explosive')
        .itemInputs([
            'industrialforegoing:machine_frame_advanced',
            '2x #gtceu:circuits/iv',
            'gtceu:iv_field_generator',
            '4x #forge:plates/tungsten_steel',
            '8x minecraft:tnt'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 288')
        .itemOutputs('industrialforegoing:mycelial_explosive')
        .duration(generatorDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:industrialforegoing/mycelial_magma')
        .itemInputs([
            'industrialforegoing:machine_frame_advanced',
            '2x #gtceu:circuits/iv',
            'gtceu:iv_field_generator',
            '4x #forge:plates/tungsten_steel',
            '4x minecraft:magma_cream',
            '8x #forge:plates/redstone'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 288')
        .itemOutputs('industrialforegoing:mycelial_magma')
        .duration(generatorDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:industrialforegoing/mycelial_potion')
        .itemInputs([
            'industrialforegoing:machine_frame_advanced',
            '2x #gtceu:circuits/iv',
            'gtceu:iv_field_generator',
            '4x #forge:plates/tungsten_steel',
            'minecraft:brewing_stand',
            '8x minecraft:nether_wart'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 288')
        .itemOutputs('industrialforegoing:mycelial_potion')
        .duration(generatorDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:industrialforegoing/mycelial_rocket')
        .itemInputs([
            'industrialforegoing:machine_frame_advanced',
            '2x #gtceu:circuits/iv',
            'gtceu:iv_field_generator',
            '4x #forge:plates/tungsten_steel',
            '16x #forge:gunpowder',
            '8x minecraft:paper'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 288')
        .itemOutputs('industrialforegoing:mycelial_rocket')
        .duration(generatorDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:industrialforegoing/mycelial_slimey')
        .itemInputs([
            'industrialforegoing:machine_frame_advanced',
            '2x #gtceu:circuits/iv',
            'gtceu:iv_field_generator',
            '4x #forge:plates/tungsten_steel',
            '16x #forge:slimeballs'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 288')
        .itemOutputs('industrialforegoing:mycelial_slimey')
        .duration(generatorDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:industrialforegoing/mycelial_halitosis')
        .itemInputs([
            'industrialforegoing:machine_frame_supreme',
            '2x #gtceu:circuits/luv',
            'gtceu:luv_field_generator',
            '4x #forge:plates/rhodium_plated_palladium',
            '4x minecraft:dragon_breath',
            '4x minecraft:end_rod'
        ])
        .inputFluids('#forge:polybenzimidazole 288')
        .itemOutputs('industrialforegoing:mycelial_halitosis')
        .duration(generatorDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:industrialforegoing/mycelial_meatallurgic')
        .itemInputs([
            'industrialforegoing:machine_frame_supreme',
            '2x #gtceu:circuits/luv',
            'gtceu:luv_field_generator',
            '4x #forge:plates/rhodium_plated_palladium',
            'industrialforegoing:meat_feeder',
            '4x #forge:gears/pink_slime'
        ])
        .inputFluids('#forge:polybenzimidazole 288')
        .itemOutputs('industrialforegoing:mycelial_meatallurgic')
        .duration(generatorDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:industrialforegoing/mycelial_netherstar')
        .itemInputs([
            'industrialforegoing:machine_frame_supreme',
            '2x #gtceu:circuits/luv',
            'gtceu:luv_field_generator',
            '4x #forge:plates/rhodium_plated_palladium',
            'minecraft:nether_star',
            '4x minecraft:wither_skeleton_skull'
        ])
        .inputFluids('#forge:polybenzimidazole 288')
        .itemOutputs('industrialforegoing:mycelial_netherstar')
        .duration(generatorDuration)
        .EUt(LuV);

    allthemods.shaped('6x industrialforegoing:conveyor', [
        'PPP',
        'IMI',
        'PPP'
    ], {
        P: '#forge:plastic',
        I: '#forge:plates/compressed_iron',
        M: 'gtceu:lv_conveyor_module'
    }).id('gregification:industrialforegoing/conveyor');

    allthemods.shaped('industrialforegoing:meat_feeder', [
        'PAP',
        'SAS',
        ' A '
    ], {
        P: '#forge:plastic',
        A: '#forge:plates/aluminum',
        S: 'industrialforegoing:straw'
    }).id('gregification:industrialforegoing/meat_feeder');

    allthemods.shaped('industrialforegoing:conveyor_blinking_upgrade', [
        'I I',
        'XEX',
        'ICI'
    ], {
        I: '#forge:plates/compressed_iron',
        X: '#forge:plates/ender_pearl',
        E: 'gtceu:lv_electric_piston',
        C: 'industrialforegoing:conveyor'
    }).id('gregification:industrialforegoing/conveyor_blinking_upgrade');

    allthemods.shaped('industrialforegoing:conveyor_bouncing_upgrade', [
        'I I',
        'XEX',
        'ICI'
    ], {
        I: '#forge:plates/compressed_iron',
        X: 'industrialforegoing:pink_slime',
        E: 'gtceu:lv_electric_piston',
        C: 'industrialforegoing:conveyor'
    }).id('gregification:industrialforegoing/conveyor_bouncing_upgrade');

    allthemods.shaped('industrialforegoing:conveyor_detection_upgrade', [
        'IXI',
        ' E ',
        'ICI'
    ], {
        I: '#forge:plates/compressed_iron',
        X: 'create:content_observer',
        E: 'gtceu:lv_electric_piston',
        C: 'industrialforegoing:conveyor'
    }).id('gregification:industrialforegoing/conveyor_detection_upgrade');

    allthemods.shaped('industrialforegoing:conveyor_dropping_upgrade', [
        'IXI',
        ' E ',
        'ICI'
    ], {
        I: '#forge:plates/compressed_iron',
        X: 'create:smart_chute',
        E: 'gtceu:lv_electric_piston',
        C: 'industrialforegoing:conveyor'
    }).id('gregification:industrialforegoing/conveyor_dropping_upgrade');

    allthemods.shaped('industrialforegoing:conveyor_extraction_upgrade', [
        'IXI',
        ' E ',
        'ICI'
    ], {
        I: '#forge:plates/compressed_iron',
        X: 'functionalstorage:puller_upgrade',
        E: 'gtceu:lv_electric_piston',
        C: 'industrialforegoing:conveyor'
    }).id('gregification:industrialforegoing/conveyor_extraction_upgrade');

    allthemods.shaped('industrialforegoing:conveyor_insertion_upgrade', [
        'IXI',
        ' E ',
        'ICI'
    ], {
        I: '#forge:plates/compressed_iron',
        X: 'functionalstorage:pusher_upgrade',
        E: 'gtceu:lv_electric_piston',
        C: 'industrialforegoing:conveyor'
    }).id('gregification:industrialforegoing/conveyor_insertion_upgrade');

    allthemods.shaped('industrialforegoing:conveyor_splitting_upgrade', [
        'IXI',
        ' E ',
        'ICI'
    ], {
        I: '#forge:plates/compressed_iron',
        X: 'create:brass_tunnel',
        E: 'gtceu:lv_electric_piston',
        C: 'industrialforegoing:conveyor'
    }).id('gregification:industrialforegoing/conveyor_splitting_upgrade');

    allthemods.shaped('2x industrialforegoing:item_transporter_type', [
        'RAR',
        'EFE',
        'RBR'
    ], {
        R: '#forge:plates/redstone',
        E: '#forge:plates/ender_pearl',
        F: 'industrialforegoing:machine_frame_pity',
        A: 'laserio:card_item',
        B: 'gtceu:mv_electric_piston'
    }).id('gregification:industrialforegoing/item_transporter_type');

    allthemods.shaped('2x industrialforegoing:fluid_transporter_type', [
        'RAR',
        'EFE',
        'RBR'
    ], {
        R: '#forge:plates/redstone',
        E: '#forge:plates/ender_pearl',
        F: 'industrialforegoing:machine_frame_pity',
        A: 'laserio:card_fluid',
        B: 'gtceu:mv_electric_pump'
    }).id('gregification:industrialforegoing/fluid_transporter_type');

    allthemods.shaped('2x industrialforegoing:world_transporter_type', [
        'RAR',
        'EFE',
        'RBR'
    ], {
        R: '#forge:plates/redstone',
        E: '#forge:plates/ender_pearl',
        F: 'industrialforegoing:machine_frame_pity',
        A: 'ae2:formation_core',
        B: 'ae2:annihilation_core'
    }).id('gregification:industrialforegoing/world_transporter_type');
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
