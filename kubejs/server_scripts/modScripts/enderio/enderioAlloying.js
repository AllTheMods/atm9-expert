// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const alloyDuration = 100
    const alloyEut = LV

    const mixerDuration = 100
    const mixerEut = LV

    allthemods.smelting('enderio:clear_glass', '#forge:glass/colorless').id('gregification:enderio/clear_glass')

    allthemods.smelting('minecraft:dead_bush', '#minecraft:saplings').id('gregification:enderio/dead_bush')

    allthemods.recipes.gtceu.alloy_smelter('gregification:enderio/fused_quartz')
        .itemInputs('4x #forge:gems/quartz')
        .notConsumable('gtceu:block_casting_mold')
        .itemOutputs('enderio:fused_quartz')
        .duration(alloyDuration)
        .EUt(alloyEut)

    allthemods.recipes.gtceu.alloy_smelter('gregification:enderio/clear_glass_d')
        .itemInputs([
            'enderio:clear_glass',
            '4x #forge:gems/amethyst'
        ])
        .itemOutputs('enderio:clear_glass_d')
        .duration(alloyDuration)
        .EUt(alloyEut)

    allthemods.recipes.gtceu.alloy_smelter('gregification:enderio/clear_glass_e')
        .itemInputs([
            'enderio:clear_glass',
            '4x #forge:dusts/glowstone'
        ])
        .itemOutputs('enderio:clear_glass_e')
        .duration(alloyDuration)
        .EUt(alloyEut)

    allthemods.recipes.gtceu.alloy_smelter('gregification:enderio/fused_quartz_d')
        .itemInputs([
            'enderio:fused_quartz',
            '4x #forge:gems/amethyst'
        ])
        .itemOutputs('enderio:fused_quartz_d')
        .duration(alloyDuration)
        .EUt(alloyEut)

    allthemods.recipes.gtceu.alloy_smelter('gregification:enderio/fused_quartz_e')
        .itemInputs([
            'enderio:fused_quartz',
            '4x #forge:dusts/glowstone'
        ])
        .itemOutputs('enderio:fused_quartz_e')
        .duration(alloyDuration)
        .EUt(alloyEut)

    allthemods.recipes.gtceu.alloy_smelter('gregification:enderio/clayed_glowstone')
        .itemInputs([
            '#forge:dusts/glowstone',
            'minecraft:clay_ball'
        ])
        .itemOutputs('2x enderio:clayed_glowstone')
        .duration(alloyDuration)
        .EUt(alloyEut)

    allthemods.recipes.gtceu.alloy_smelter('gregification:enderio/cake_base')
        .itemInputs([
            '3x #forge:dusts/wheat',
            'minecraft:egg'
        ])
        .itemOutputs('2x enderio:cake_base')
        .duration(alloyDuration)
        .EUt(alloyEut)

    allthemods.recipes.gtceu.alloy_smelter('gregification:enderio/cookie')
        .itemInputs([
            '#forge:dusts/wheat',
            'minecraft:cocoa_beans'
        ])
        .itemOutputs('8x minecraft:cookie')
        .duration(alloyDuration)
        .EUt(alloyEut)

    allthemods.recipes.gtceu.mixer('gregification:enderio/industrial_insulation_block')
        .itemInputs([
            '#forge:dusts/lapis',
            '#minecraft:wool',
            '#enderio:insulation_metals'
        ])
        .itemOutputs('enderio:industrial_insulation_block')
        .duration(mixerDuration)
        .EUt(mixerEut)

    allthemods.recipes.gtceu.mixer('gregification:enderio/nethercotta')
        .itemInputs([
            '#forge:ingots/nether_brick',
            '4x minecraft:nether_wart',
            '6x minecraft:clay_ball'
        ])
        .itemOutputs('enderio:nethercotta')
        .duration(mixerDuration)
        .EUt(mixerEut)

    allthemods.recipes.gtceu.mixer('gregification:enderio/red_dye')
        .itemInputs([
            'minecraft:beetroot',
            '3x minecraft:clay_ball',
            '6x minecraft:egg'
        ])
        .itemOutputs('12x minecraft:red_dye')
        .duration(mixerDuration)
        .EUt(mixerEut)

    allthemods.recipes.gtceu.macerator('gregification:enderio/withering_powder')
        .itemInputs('minecraft:wither_skeleton_skull')
        .itemOutputs('2x enderio:withering_powder')
        .duration(mixerDuration)
        .EUt(mixerEut)

    allthemods.recipes.gtceu.macerator('gregification:enderio/withering_powder_from_rose')
        .itemInputs('minecraft:wither_rose')
        .itemOutputs('enderio:withering_powder')
        .duration(mixerDuration)
        .EUt(mixerEut)
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
