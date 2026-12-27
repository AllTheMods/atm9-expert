// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const arsenalDuration = 200
    const arsenalEut = HV

    const fluxIngotDuration = 400
    const fluxIngotTemp = 1800

    allthemods.recipes.gtceu.mixer('gregification:redstone_arsenal/flux_dust')
        .itemInputs([
            '#forge:dusts/gold',
            '5x #forge:dusts/redstone'
        ])
        .itemOutputs('redstone_arsenal:flux_dust')
        .circuit(1)
        .duration(arsenalDuration)
        .EUt(arsenalEut)

    allthemods.recipes.gtceu.electric_blast_furnace('gregification:redstone_arsenal/flux_ingot')
        .itemInputs('redstone_arsenal:flux_dust')
        .itemOutputs('redstone_arsenal:flux_ingot')
        .blastFurnaceTemp(fluxIngotTemp)
        .duration(fluxIngotDuration)
        .EUt(arsenalEut)

    allthemods.recipes.gtceu.autoclave('gregification:redstone_arsenal/flux_gem')
        .itemInputs('#forge:gems/diamond')
        .inputFluids('#forge:redstone 720')
        .itemOutputs('redstone_arsenal:flux_gem')
        .duration(arsenalDuration)
        .EUt(arsenalEut)

    allthemods.recipes.gtceu.extruder('gregification:redstone_arsenal/flux_gear')
        .itemInputs('4x redstone_arsenal:flux_ingot')
        .notConsumable('gtceu:gear_extruder_mold')
        .itemOutputs('redstone_arsenal:flux_gear')
        .duration(arsenalDuration)
        .EUt(arsenalEut)

    allthemods.recipes.gtceu.assembler('gregification:redstone_arsenal/obsidian_rod')
        .itemInputs([
            '2x #forge:obsidian',
            '#forge:dusts/blaze'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('redstone_arsenal:obsidian_rod')
        .duration(arsenalDuration)
        .EUt(arsenalEut)

    allthemods.recipes.gtceu.assembler('gregification:redstone_arsenal/flux_obsidian_rod')
        .itemInputs([
            'redstone_arsenal:obsidian_rod',
            '2x redstone_arsenal:flux_gem'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('redstone_arsenal:flux_obsidian_rod')
        .duration(arsenalDuration)
        .EUt(arsenalEut)

    allthemods.recipes.gtceu.assembler('gregification:redstone_arsenal/flux_plating')
        .itemInputs([
            'redstone_arsenal:flux_gem',
            '4x redstone_arsenal:flux_ingot'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('2x redstone_arsenal:flux_plating')
        .circuit(21)
        .duration(arsenalDuration)
        .EUt(arsenalEut)

    allthemods.recipes.gtceu.assembler('gregification:redstone_arsenal/flux_sword')
        .itemInputs([
            'redstone_arsenal:flux_obsidian_rod',
            '2x redstone_arsenal:flux_ingot',
            '#gtceu:batteries/hv',
            '2x #forge:plates/knightmetal'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('redstone_arsenal:flux_sword')
        .circuit(1)
        .duration(arsenalDuration)
        .EUt(arsenalEut)

    allthemods.recipes.gtceu.assembler('gregification:redstone_arsenal/flux_shovel')
        .itemInputs([
            '2x redstone_arsenal:flux_obsidian_rod',
            'redstone_arsenal:flux_ingot',
            '#gtceu:batteries/hv',
            'thermal:drill_head',
            '2x #forge:screws/dark_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('redstone_arsenal:flux_shovel')
        .circuit(2)
        .duration(arsenalDuration)
        .EUt(arsenalEut)

    allthemods.recipes.gtceu.assembler('gregification:redstone_arsenal/flux_pickaxe')
        .itemInputs([
            '2x redstone_arsenal:flux_obsidian_rod',
            '3x redstone_arsenal:flux_ingot',
            '#gtceu:batteries/hv',
            'bloodmagic:reagentfastminer',
            '2x #forge:screws/dark_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('redstone_arsenal:flux_pickaxe')
        .circuit(3)
        .duration(arsenalDuration)
        .EUt(arsenalEut)

    allthemods.recipes.gtceu.assembler('gregification:redstone_arsenal/flux_axe')
        .itemInputs([
            '2x redstone_arsenal:flux_obsidian_rod',
            '3x redstone_arsenal:flux_ingot',
            '#gtceu:batteries/hv',
            'immersiveengineering:sawblade',
            '2x #forge:screws/dark_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('redstone_arsenal:flux_axe')
        .circuit(4)
        .duration(arsenalDuration)
        .EUt(arsenalEut)

    allthemods.recipes.gtceu.assembler('gregification:redstone_arsenal/flux_sickle')
        .itemInputs([
            'redstone_arsenal:flux_obsidian_rod',
            '3x redstone_arsenal:flux_ingot',
            '#gtceu:batteries/hv',
            'thermal:saw_blade',
            '#forge:rings/dark_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('redstone_arsenal:flux_sickle')
        .circuit(5)
        .duration(arsenalDuration)
        .EUt(arsenalEut)

    allthemods.recipes.gtceu.assembler('gregification:redstone_arsenal/flux_hammer')
        .itemInputs([
            '2x redstone_arsenal:flux_obsidian_rod',
            '4x redstone_arsenal:flux_ingot',
            'redstone_arsenal:flux_metal_block',
            '#gtceu:batteries/hv',
            'immersiveengineering:drillhead_steel',
            '2x #forge:gears/dark_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('redstone_arsenal:flux_hammer')
        .circuit(6)
        .duration(arsenalDuration)
        .EUt(arsenalEut)

    allthemods.recipes.gtceu.assembler('gregification:redstone_arsenal/flux_excavator')
        .itemInputs([
            '2x redstone_arsenal:flux_obsidian_rod',
            '2x redstone_arsenal:flux_ingot',
            'redstone_arsenal:flux_metal_block',
            '#gtceu:batteries/hv',
            'create:mechanical_drill',
            '2x #forge:gears/dark_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('redstone_arsenal:flux_excavator')
        .circuit(7)
        .duration(arsenalDuration)
        .EUt(arsenalEut)

    allthemods.recipes.gtceu.assembler('gregification:redstone_arsenal/flux_fishing_rod')
        .itemInputs([
            '2x redstone_arsenal:flux_obsidian_rod',
            'redstone_arsenal:flux_ingot',
            '2x #forge:string',
            '#gtceu:batteries/hv',
            'botania:rune_water',
            '#forge:rings/elementium'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('redstone_arsenal:flux_fishing_rod')
        .circuit(8)
        .duration(arsenalDuration)
        .EUt(arsenalEut)

    allthemods.recipes.gtceu.assembler('gregification:redstone_arsenal/flux_bow')
        .itemInputs([
            'redstone_arsenal:flux_obsidian_rod',
            '2x redstone_arsenal:flux_ingot',
            '3x #forge:string',
            '#gtceu:batteries/hv',
            'pneumaticcraft:range_upgrade',
            '#forge:springs/elementium'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('redstone_arsenal:flux_bow')
        .circuit(9)
        .duration(arsenalDuration)
        .EUt(arsenalEut)

    allthemods.recipes.gtceu.assembler('gregification:redstone_arsenal/flux_crossbow')
        .itemInputs([
            '2x redstone_arsenal:flux_obsidian_rod',
            '3x redstone_arsenal:flux_ingot',
            '2x #forge:string',
            '#gtceu:batteries/hv',
            'immersiveengineering:toolupgrade_railgun_scope',
            '#forge:springs/dark_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('redstone_arsenal:flux_crossbow')
        .circuit(10)
        .duration(arsenalDuration)
        .EUt(arsenalEut)

    allthemods.recipes.gtceu.assembler('gregification:redstone_arsenal/flux_trident')
        .itemInputs([
            'redstone_arsenal:flux_obsidian_rod',
            '3x redstone_arsenal:flux_ingot',
            'minecraft:trident',
            '#gtceu:batteries/hv',
            'bloodmagic:reagentwater',
            '#forge:rings/elementium'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('redstone_arsenal:flux_trident')
        .circuit(11)
        .duration(arsenalDuration)
        .EUt(arsenalEut)

    allthemods.recipes.gtceu.assembler('gregification:redstone_arsenal/flux_quiver')
        .itemInputs([
            'redstone_arsenal:flux_obsidian_rod',
            '2x redstone_arsenal:flux_gem',
            '3x redstone_arsenal:flux_ingot',
            'redstone_arsenal:flux_gear',
            '#forge:string',
            '#gtceu:batteries/hv',
            'occultism:satchel',
            '2x #forge:plates/steeleaf'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('redstone_arsenal:flux_quiver')
        .circuit(12)
        .duration(arsenalDuration)
        .EUt(arsenalEut)

    allthemods.recipes.gtceu.assembler('gregification:redstone_arsenal/flux_shield')
        .itemInputs([
            'redstone_arsenal:flux_obsidian_rod',
            '2x redstone_arsenal:flux_gem',
            '6x redstone_arsenal:flux_ingot',
            '#gtceu:batteries/hv',
            'immersiveengineering:toolupgrade_shield_shock',
            '2x #forge:plates/lumium'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('redstone_arsenal:flux_shield')
        .circuit(13)
        .duration(arsenalDuration)
        .EUt(arsenalEut)

    allthemods.recipes.gtceu.assembler('gregification:redstone_arsenal/flux_wrench')
        .itemInputs([
            'redstone_arsenal:flux_obsidian_rod',
            '2x redstone_arsenal:flux_ingot',
            'redstone_arsenal:flux_gear',
            '#gtceu:batteries/hv',
            'enderio:yeta_wrench',
            '2x #forge:gears/lumium'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('redstone_arsenal:flux_wrench')
        .circuit(14)
        .duration(arsenalDuration)
        .EUt(arsenalEut)

    allthemods.recipes.gtceu.assembler('gregification:redstone_arsenal/flux_controller')
        .itemInputs([
            '2x redstone_arsenal:flux_ingot',
            'minecraft:stone_button',
            '#gtceu:batteries/hv',
            'railcraft:controller_circuit',
            '4x #forge:fine_wires/signalum'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('redstone_arsenal:flux_controller')
        .circuit(15)
        .duration(arsenalDuration)
        .EUt(arsenalEut)

    allthemods.recipes.gtceu.assembler('gregification:redstone_arsenal/flux_helmet')
        .itemInputs([
            'redstone_arsenal:flux_obsidian_rod',
            '2x redstone_arsenal:flux_plating',
            '2x redstone_arsenal:flux_gem',
            '#gtceu:batteries/hv',
            'occultism:otherworld_goggles',
            '2x #forge:plates/lumium'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('redstone_arsenal:flux_helmet')
        .circuit(16)
        .duration(arsenalDuration)
        .EUt(arsenalEut)

    allthemods.recipes.gtceu.assembler('gregification:redstone_arsenal/flux_chestplate')
        .itemInputs([
            '2x redstone_arsenal:flux_obsidian_rod',
            '4x redstone_arsenal:flux_plating',
            '2x redstone_arsenal:flux_gem',
            '#gtceu:batteries/hv',
            'eidolon:warded_mail',
            '2x #forge:plates/lumium'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('redstone_arsenal:flux_chestplate')
        .circuit(17)
        .duration(arsenalDuration)
        .EUt(arsenalEut)

    allthemods.recipes.gtceu.assembler('gregification:redstone_arsenal/flux_leggings')
        .itemInputs([
            '2x redstone_arsenal:flux_obsidian_rod',
            '4x redstone_arsenal:flux_plating',
            'redstone_arsenal:flux_gem',
            '#gtceu:batteries/hv',
            'botania:travel_belt',
            '2x #forge:plates/lumium'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('redstone_arsenal:flux_leggings')
        .circuit(18)
        .duration(arsenalDuration)
        .EUt(arsenalEut)

    allthemods.recipes.gtceu.assembler('gregification:redstone_arsenal/flux_boots')
        .itemInputs([
            'redstone_arsenal:flux_obsidian_rod',
            '4x redstone_arsenal:flux_plating',
            '#gtceu:batteries/hv',
            'mysticalagriculture:jump_boost_i_augment',
            '2x #forge:plates/lumium'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('redstone_arsenal:flux_boots')
        .circuit(19)
        .duration(arsenalDuration)
        .EUt(arsenalEut)

    allthemods.recipes.gtceu.assembler('gregification:redstone_arsenal/flux_elytra')
        .itemInputs([
            'redstone_arsenal:flux_obsidian_rod',
            '4x redstone_arsenal:flux_plating',
            '2x redstone_arsenal:flux_ingot',
            'minecraft:elytra',
            '#gtceu:batteries/hv',
            'ars_nouveau:belt_of_levitation',
            '2x #forge:foils/lumium'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('redstone_arsenal:flux_elytra')
        .circuit(20)
        .duration(arsenalDuration)
        .EUt(arsenalEut)
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
