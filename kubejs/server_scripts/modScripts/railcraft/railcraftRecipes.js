// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const railcraftDuration = 200
    const railcraftEut = LV

    const turbineDuration = 300
    const turbineEut = MV

    const firestoneDuration = 100
    const firestoneEut = LV

    allthemods.shaped(
        '3x railcraft:blast_furnace_bricks',
        [
            'aba',
            'cdc',
            'aba'
        ],
        {
            a: 'minecraft:nether_brick',
            b: 'minecraft:magma_block',
            c: 'minecraft:nether_bricks',
            d: 'gtceu:concrete_bucket'
        }
    )

    allthemods.shaped(
        'railcraft:advanced_item_loader',
        [
            'aba',
            'bcb',
            'ada'
        ],
        {
            a: '#forge:ingots/steel',
            b: 'minecraft:redstone',
            c: 'railcraft:item_loader',
            d: 'immersiveengineering:shovel_steel'
        }
    ).id('gregification:railcraft/advanced_item_loader')

    allthemods.shaped(
        'railcraft:advanced_item_unloader',
        [
            'aba',
            'bcb',
            'ada'
        ],
        {
            a: '#forge:ingots/steel',
            b: 'minecraft:redstone',
            c: 'railcraft:item_unloader',
            d: 'immersiveengineering:shovel_steel'
        }
    ).id('gregification:railcraft/advanced_item_unloader')

    allthemods.shaped(
        'railcraft:force_track_emitter',
        [
            'aba',
            'cdc',
            'aba'
        ],
        {
            a: '#forge:plates/tin',
            b: '#forge:dusts/ender_pearl',
            c: 'railcraft:charge_coil',
            d: '#forge:storage_blocks/diamond'
        }
    ).id('gregification:railcraft/force_track_emitter')

    allthemods.shaped(
        '6x railcraft:water_tank_siding',
        [
            'aaa',
            'bcb',
            'aaa'
        ],
        {
            a: '#minecraft:planks',
            b: '#forge:plates/iron',
            c: 'minecraft:slime_ball'
        }
    ).id('gregification:railcraft/water_tank_siding')

    allthemods.shaped(
        'railcraft:goggles',
        [
            'aba',
            'c c',
            'ddd'
        ],
        {
            a: '#forge:glass_panes',
            b: 'railcraft:receiver_circuit',
            c: '#forge:plates/steel',
            d: '#forge:leather'
        }
    ).id('gregification:railcraft/goggles')

    allthemods.recipes.gtceu.assembler('gregification:railcraft/standard_rail')
        .itemInputs('6x #forge:ingots/iron')
        .itemOutputs('8x railcraft:standard_rail')
        .circuit(30)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/bronze_rail')
        .itemInputs('6x #forge:ingots/bronze')
        .itemOutputs('8x railcraft:standard_rail')
        .circuit(30)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/invar_rail')
        .itemInputs('6x #forge:ingots/invar')
        .itemOutputs('12x railcraft:standard_rail')
        .circuit(30)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/steel_rail')
        .itemInputs('6x #forge:ingots/steel')
        .itemOutputs('16x railcraft:standard_rail')
        .circuit(30)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/advanced_rail')
        .itemInputs([
            '3x #forge:dusts/redstone',
            '3x #forge:ingots/gold'
        ])
        .itemOutputs('8x railcraft:advanced_rail')
        .circuit(16)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/electric_rail')
        .itemInputs([
            '6x #forge:ingots/steel',
            '3x #forge:ingots/copper'
        ])
        .itemOutputs('12x railcraft:electric_rail')
        .circuit(17)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/copper_electric_rail')
        .itemInputs('6x #forge:ingots/copper')
        .itemOutputs('6x railcraft:electric_rail')
        .circuit(18)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/standard_high_speed_rail')
        .itemInputs([
            '3x #forge:ingots/steel',
            '3x minecraft:blaze_powder',
            '3x #forge:ingots/gold'
        ])
        .itemOutputs('8x railcraft:high_speed_rail')
        .circuit(19)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/steel_reinforced_rail')
        .itemInputs([
            '6x #forge:ingots/steel',
            '3x #forge:dusts/obsidian'
        ])
        .itemOutputs('8x railcraft:reinforced_rail')
        .circuit(24)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/invar_reinforced_rail')
        .itemInputs([
            '6x #forge:ingots/invar',
            '3x #forge:dusts/obsidian'
        ])
        .itemOutputs('4x railcraft:reinforced_rail')
        .circuit(24)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/rebar_iron')
        .itemInputs('3x #forge:ingots/iron')
        .itemOutputs('4x railcraft:rebar')
        .circuit(25)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/rebar_bronze')
        .itemInputs('3x #forge:ingots/bronze')
        .itemOutputs('4x railcraft:rebar')
        .circuit(25)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/rebar_invar')
        .itemInputs('3x #forge:ingots/invar')
        .itemOutputs('6x railcraft:rebar')
        .circuit(25)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/rebar_steel')
        .itemInputs('3x #forge:ingots/steel')
        .itemOutputs('8x railcraft:rebar')
        .circuit(25)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/nickel_turbine_blade')
        .itemInputs('3x #forge:plates/nickel')
        .itemOutputs('railcraft:turbine_blade')
        .circuit(26)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/steel_turbine_blade')
        .itemInputs('3x #forge:plates/steel')
        .itemOutputs('railcraft:turbine_blade')
        .circuit(26)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/carbon_electrode')
        .itemInputs('3x minecraft:coal')
        .itemOutputs('railcraft:carbon_electrode')
        .circuit(27)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/carbon_electrode_charcoal')
        .itemInputs('3x minecraft:charcoal')
        .itemOutputs('railcraft:carbon_electrode')
        .circuit(27)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/iron_electrode')
        .itemInputs('3x #forge:plates/iron')
        .itemOutputs('railcraft:iron_electrode')
        .circuit(27)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/nickel_electrode')
        .itemInputs('3x #forge:plates/nickel')
        .itemOutputs('railcraft:nickel_electrode')
        .circuit(27)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/silver_electrode')
        .itemInputs('3x #forge:plates/silver')
        .itemOutputs('railcraft:silver_electrode')
        .circuit(27)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/zinc_electrode')
        .itemInputs('3x #forge:plates/zinc')
        .itemOutputs('railcraft:zinc_electrode')
        .circuit(27)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/charge_spool_large')
        .itemInputs('#forge:storage_blocks/copper')
        .itemOutputs('railcraft:charge_spool_large')
        .circuit(28)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/charge_spool_small')
        .itemInputs('#forge:ingots/copper')
        .itemOutputs('railcraft:charge_spool_small')
        .circuit(31)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/track_parts_iron_nugget')
        .itemInputs('2x #forge:nuggets/iron')
        .itemOutputs('railcraft:track_parts')
        .circuit(29)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/track_parts_bronze_nugget')
        .itemInputs('3x #forge:nuggets/bronze')
        .itemOutputs('railcraft:track_parts')
        .circuit(29)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/track_parts_steel_nugget')
        .itemInputs('#forge:nuggets/steel')
        .itemOutputs('railcraft:track_parts')
        .circuit(29)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/steel_anvil')
        .itemInputs([
            '3x #forge:storage_blocks/steel',
            '4x #forge:plates/steel'
        ])
        .itemOutputs('railcraft:steel_anvil')
        .circuit(1)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/strengthened_glass_iron')
        .itemInputs([
            '6x #forge:glass',
            '#forge:plates/iron',
            '#forge:dusts/saltpeter'
        ])
        .inputFluids('minecraft:water 1000')
        .itemOutputs('6x railcraft:white_strengthened_glass')
        .circuit(8)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/strengthened_glass_brass')
        .itemInputs([
            '6x #forge:glass',
            '#forge:plates/brass',
            '#forge:dusts/saltpeter'
        ])
        .inputFluids('minecraft:water 1000')
        .itemOutputs('6x railcraft:white_strengthened_glass')
        .circuit(2)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/strengthened_glass_invar')
        .itemInputs([
            '6x #forge:glass',
            '#forge:plates/invar',
            '#forge:dusts/saltpeter'
        ])
        .inputFluids('minecraft:water 1000')
        .itemOutputs('6x railcraft:white_strengthened_glass')
        .circuit(2)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/strengthened_glass_nickel')
        .itemInputs([
            '6x #forge:glass',
            '#forge:plates/nickel',
            '#forge:dusts/saltpeter'
        ])
        .inputFluids('minecraft:water 1000')
        .itemOutputs('6x railcraft:white_strengthened_glass')
        .circuit(2)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/strengthened_glass_tin')
        .itemInputs([
            '6x #forge:glass',
            '#forge:plates/tin',
            '#forge:dusts/saltpeter'
        ])
        .inputFluids('minecraft:water 1000')
        .itemOutputs('6x railcraft:white_strengthened_glass')
        .circuit(2)
        .duration(railcraftDuration)
        .EUt(railcraftEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/turbine_disk')
        .itemInputs([
            '8x railcraft:turbine_blade',
            '#forge:plates/steel',
            'create:flywheel',
            '4x #forge:screws/red_steel'
        ])
        .itemOutputs('railcraft:turbine_disk')
        .duration(turbineDuration)
        .EUt(turbineEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/turbine_rotor')
        .itemInputs([
            '3x railcraft:turbine_disk',
            'pneumaticcraft:turbine_rotor',
            '2x #forge:rings/signalum'
        ])
        .itemOutputs('railcraft:turbine_rotor')
        .duration(turbineDuration)
        .EUt(turbineEut)

    allthemods.recipes.gtceu.assembler('gregification:railcraft/steam_turbine')
        .itemInputs([
            '4x #forge:storage_blocks/steel',
            '4x #forge:plates/steel',
            'railcraft:charge_motor',
            'immersiveengineering:dynamo',
            '2x #forge:gears/blue_steel'
        ])
        .itemOutputs('railcraft:steam_turbine')
        .circuit(2)
        .duration(turbineDuration)
        .EUt(turbineEut)

    allthemods.recipes.gtceu.macerator('gregification:railcraft/raw_firestone')
        .itemInputs('railcraft:firestone_ore')
        .itemOutputs('railcraft:raw_firestone')
        .duration(firestoneDuration)
        .EUt(firestoneEut)
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
