// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const GTExtras = Java.loadClass('com.gtextras.api.GTX')
    const darkDuration = 1000;
    const redDuration = 1200;

    allthemods.recipes.gtceu.draconic_infuser('gregification:projecte/dm_sword')
        .addCondition(GTExtras.casingTier('draconic_infuser', 'draconic'))
        .itemInputs([
            'justdirethings:eclipsealloy_sword',
            'gtceu:naquadah_alloy_buzz_saw_blade',
            '2x #forge:plates/dark_matter',
            '#forge:rods/long/dark_matter',
            'draconicevolution:awakened_core'
        ])
        .inputFluids('#forge:dark_matter 576')
        .itemOutputs('projecte:dm_sword')
        .duration(darkDuration)
        .EUt(UV);

    allthemods.recipes.gtceu.draconic_infuser('gregification:projecte/dm_pick')
        .addCondition(GTExtras.casingTier('draconic_infuser', 'draconic'))
        .itemInputs([
            'justdirethings:eclipsealloy_pickaxe',
            'gtceu:naquadah_alloy_drill_head',
            '3x #forge:plates/dark_matter',
            '#forge:rods/long/dark_matter',
            'draconicevolution:awakened_core'
        ])
        .inputFluids('#forge:dark_matter 576')
        .itemOutputs('projecte:dm_pick')
        .duration(darkDuration)
        .EUt(UV);

    allthemods.recipes.gtceu.draconic_infuser('gregification:projecte/dm_axe')
        .addCondition(GTExtras.casingTier('draconic_infuser', 'draconic'))
        .itemInputs([
            'justdirethings:eclipsealloy_axe',
            'gtceu:naquadah_alloy_chainsaw_head',
            '3x #forge:plates/dark_matter',
            '#forge:rods/long/dark_matter',
            'draconicevolution:awakened_core'
        ])
        .inputFluids('#forge:dark_matter 576')
        .itemOutputs('projecte:dm_axe')
        .duration(darkDuration)
        .EUt(UV);

    allthemods.recipes.gtceu.draconic_infuser('gregification:projecte/dm_shovel')
        .addCondition(GTExtras.casingTier('draconic_infuser', 'draconic'))
        .itemInputs([
            'justdirethings:eclipsealloy_shovel',
            'redstone_arsenal:flux_excavator',
            '#forge:plates/dark_matter',
            '#forge:rods/long/dark_matter',
            'draconicevolution:awakened_core'
        ])
        .inputFluids('#forge:dark_matter 576')
        .itemOutputs('projecte:dm_shovel')
        .duration(darkDuration)
        .EUt(UV);

    allthemods.recipes.gtceu.draconic_infuser('gregification:projecte/dm_hoe')
        .addCondition(GTExtras.casingTier('draconic_infuser', 'draconic'))
        .itemInputs([
            'justdirethings:eclipsealloy_hoe',
            'mysticalagriculture:awakened_supremium_scythe',
            '2x #forge:plates/dark_matter',
            '#forge:rods/long/dark_matter',
            'draconicevolution:awakened_core'
        ])
        .inputFluids('#forge:dark_matter 576')
        .itemOutputs('projecte:dm_hoe')
        .duration(darkDuration)
        .EUt(UV);

    allthemods.recipes.gtceu.draconic_infuser('gregification:projecte/dm_hammer')
        .addCondition(GTExtras.casingTier('draconic_infuser', 'draconic'))
        .itemInputs([
            'justdirethings:eclipsealloy_paxel',
            'redstone_arsenal:flux_hammer',
            '6x #forge:plates/dark_matter',
            '#forge:rods/long/dark_matter',
            'draconicevolution:awakened_core'
        ])
        .inputFluids('#forge:dark_matter 576')
        .itemOutputs('projecte:dm_hammer')
        .duration(darkDuration)
        .EUt(UV);

    allthemods.recipes.gtceu.draconic_infuser('gregification:projecte/dm_shears')
        .addCondition(GTExtras.casingTier('draconic_infuser', 'draconic'))
        .itemInputs([
            'mysticalagriculture:awakened_supremium_shears',
            '2x gtceu:naquadah_alloy_buzz_saw_blade',
            '2x #forge:plates/dark_matter',
            '#forge:rods/long/dark_matter',
            'draconicevolution:awakened_core'
        ])
        .inputFluids('#forge:dark_matter 576')
        .itemOutputs('projecte:dm_shears')
        .duration(darkDuration)
        .EUt(UV);

    allthemods.recipes.gtceu.draconic_infuser('gregification:projecte/dm_helmet')
        .addCondition(GTExtras.casingTier('draconic_infuser', 'draconic'))
        .itemInputs([
            'justdirethings:eclipsealloy_helmet',
            '5x #forge:plates/dark_matter',
            '#forge:rods/long/dark_matter',
            'draconicevolution:awakened_core'
        ])
        .inputFluids('#forge:dark_matter 576')
        .itemOutputs('projecte:dm_helmet')
        .duration(darkDuration)
        .EUt(UV);

    allthemods.recipes.gtceu.draconic_infuser('gregification:projecte/dm_chestplate')
        .addCondition(GTExtras.casingTier('draconic_infuser', 'draconic'))
        .itemInputs([
            'justdirethings:eclipsealloy_chestplate',
            '8x #forge:plates/dark_matter',
            '#forge:rods/long/dark_matter',
            'draconicevolution:awakened_core'
        ])
        .inputFluids('#forge:dark_matter 576')
        .itemOutputs('projecte:dm_chestplate')
        .duration(darkDuration)
        .EUt(UV);

    allthemods.recipes.gtceu.draconic_infuser('gregification:projecte/dm_leggings')
        .addCondition(GTExtras.casingTier('draconic_infuser', 'draconic'))
        .itemInputs([
            'justdirethings:eclipsealloy_leggings',
            '7x #forge:plates/dark_matter',
            '#forge:rods/long/dark_matter',
            'draconicevolution:awakened_core'
        ])
        .inputFluids('#forge:dark_matter 576')
        .itemOutputs('projecte:dm_leggings')
        .duration(darkDuration)
        .EUt(UV);

    allthemods.recipes.gtceu.draconic_infuser('gregification:projecte/dm_boots')
        .addCondition(GTExtras.casingTier('draconic_infuser', 'draconic'))
        .itemInputs([
            'justdirethings:eclipsealloy_boots',
            '4x #forge:plates/dark_matter',
            '#forge:rods/long/dark_matter',
            'draconicevolution:awakened_core'
        ])
        .inputFluids('#forge:dark_matter 576')
        .itemOutputs('projecte:dm_boots')
        .duration(darkDuration)
        .EUt(UV);

    allthemods.recipes.gtceu.draconic_infuser('gregification:projecte/rm_sword')
        .addCondition(GTExtras.casingTier('draconic_infuser', 'chaotic'))
        .notConsumable('gtceu:blueprint_outworld')
        .itemInputs([
            'projecte:dm_sword',
            'gtceu:neutronium_buzz_saw_blade',
            '2x #forge:plates/red_matter',
            '#forge:rods/long/red_matter',
            'draconicevolution:chaotic_core'
        ])
        .inputFluids('#forge:red_matter 576')
        .itemOutputs('projecte:rm_sword')
        .duration(redDuration)
        .EUt(UHV);

    allthemods.recipes.gtceu.draconic_infuser('gregification:projecte/rm_pick')
        .addCondition(GTExtras.casingTier('draconic_infuser', 'chaotic'))
        .notConsumable('gtceu:blueprint_outworld')
        .itemInputs([
            'projecte:dm_pick',
            'gtceu:neutronium_drill_head',
            '3x #forge:plates/red_matter',
            '#forge:rods/long/red_matter',
            'draconicevolution:chaotic_core'
        ])
        .inputFluids('#forge:red_matter 576')
        .itemOutputs('projecte:rm_pick')
        .duration(redDuration)
        .EUt(UHV);

    allthemods.recipes.gtceu.draconic_infuser('gregification:projecte/rm_axe')
        .addCondition(GTExtras.casingTier('draconic_infuser', 'chaotic'))
        .notConsumable('gtceu:blueprint_outworld')
        .itemInputs([
            'projecte:dm_axe',
            'gtceu:neutronium_chainsaw_head',
            '3x #forge:plates/red_matter',
            '#forge:rods/long/red_matter',
            'draconicevolution:chaotic_core'
        ])
        .inputFluids('#forge:red_matter 576')
        .itemOutputs('projecte:rm_axe')
        .duration(redDuration)
        .EUt(UHV);

    allthemods.recipes.gtceu.draconic_infuser('gregification:projecte/rm_shovel')
        .addCondition(GTExtras.casingTier('draconic_infuser', 'chaotic'))
        .notConsumable('gtceu:blueprint_outworld')
        .itemInputs([
            'projecte:dm_shovel',
            'gtceu:neutronium_drill_head',
            '#forge:plates/red_matter',
            '#forge:rods/long/red_matter',
            'draconicevolution:chaotic_core'
        ])
        .inputFluids('#forge:red_matter 576')
        .itemOutputs('projecte:rm_shovel')
        .duration(redDuration)
        .EUt(UHV);

    allthemods.recipes.gtceu.draconic_infuser('gregification:projecte/rm_hoe')
        .addCondition(GTExtras.casingTier('draconic_infuser', 'chaotic'))
        .notConsumable('gtceu:blueprint_outworld')
        .itemInputs([
            'projecte:dm_hoe',
            'gtceu:neutronium_buzz_saw_blade',
            '2x #forge:plates/red_matter',
            '#forge:rods/long/red_matter',
            'draconicevolution:chaotic_core'
        ])
        .inputFluids('#forge:red_matter 576')
        .itemOutputs('projecte:rm_hoe')
        .duration(redDuration)
        .EUt(UHV);

    allthemods.recipes.gtceu.draconic_infuser('gregification:projecte/rm_hammer')
        .addCondition(GTExtras.casingTier('draconic_infuser', 'chaotic'))
        .notConsumable('gtceu:blueprint_outworld')
        .itemInputs([
            'projecte:dm_hammer',
            '2x gtceu:neutronium_drill_head',
            '6x #forge:plates/red_matter',
            '#forge:rods/long/red_matter',
            'draconicevolution:chaotic_core'
        ])
        .inputFluids('#forge:red_matter 576')
        .itemOutputs('projecte:rm_hammer')
        .duration(redDuration)
        .EUt(UHV);

    allthemods.recipes.gtceu.draconic_infuser('gregification:projecte/rm_shears')
        .addCondition(GTExtras.casingTier('draconic_infuser', 'chaotic'))
        .notConsumable('gtceu:blueprint_outworld')
        .itemInputs([
            'projecte:dm_shears',
            '2x gtceu:neutronium_buzz_saw_blade',
            '2x #forge:plates/red_matter',
            '#forge:rods/long/red_matter',
            'draconicevolution:chaotic_core'
        ])
        .inputFluids('#forge:red_matter 576')
        .itemOutputs('projecte:rm_shears')
        .duration(redDuration)
        .EUt(UHV);

    allthemods.recipes.gtceu.draconic_infuser('gregification:projecte/rm_helmet')
        .addCondition(GTExtras.casingTier('draconic_infuser', 'chaotic'))
        .notConsumable('gtceu:blueprint_outworld')
        .itemInputs([
            'projecte:dm_helmet',
            '5x #forge:plates/red_matter',
            '#forge:rods/long/red_matter',
            'draconicevolution:chaotic_core'
        ])
        .inputFluids('#forge:red_matter 576')
        .itemOutputs('projecte:rm_helmet')
        .duration(redDuration)
        .EUt(UHV);

    allthemods.recipes.gtceu.draconic_infuser('gregification:projecte/rm_chestplate')
        .addCondition(GTExtras.casingTier('draconic_infuser', 'chaotic'))
        .notConsumable('gtceu:blueprint_outworld')
        .itemInputs([
            'projecte:dm_chestplate',
            '8x #forge:plates/red_matter',
            '#forge:rods/long/red_matter',
            'draconicevolution:chaotic_core'
        ])
        .inputFluids('#forge:red_matter 576')
        .itemOutputs('projecte:rm_chestplate')
        .duration(redDuration)
        .EUt(UHV);

    allthemods.recipes.gtceu.draconic_infuser('gregification:projecte/rm_leggings')
        .addCondition(GTExtras.casingTier('draconic_infuser', 'chaotic'))
        .notConsumable('gtceu:blueprint_outworld')
        .itemInputs([
            'projecte:dm_leggings',
            '7x #forge:plates/red_matter',
            '#forge:rods/long/red_matter',
            'draconicevolution:chaotic_core'
        ])
        .inputFluids('#forge:red_matter 576')
        .itemOutputs('projecte:rm_leggings')
        .duration(redDuration)
        .EUt(UHV);

    allthemods.recipes.gtceu.draconic_infuser('gregification:projecte/rm_boots')
        .addCondition(GTExtras.casingTier('draconic_infuser', 'chaotic'))
        .notConsumable('gtceu:blueprint_outworld')
        .itemInputs([
            'projecte:dm_boots',
            '4x #forge:plates/red_matter',
            '#forge:rods/long/red_matter',
            'draconicevolution:chaotic_core'
        ])
        .inputFluids('#forge:red_matter 576')
        .itemOutputs('projecte:rm_boots')
        .duration(redDuration)
        .EUt(UHV);

    allthemods.recipes.gtceu.draconic_infuser('gregification:projecte/rm_katar')
        .addCondition(GTExtras.casingTier('draconic_infuser', 'chaotic'))
        .notConsumable('gtceu:blueprint_outworld')
        .itemInputs([
            'projecte:rm_sword',
            'projecte:rm_axe',
            'projecte:rm_hoe',
            'projecte:rm_shears',
            '4x #forge:dense_plates/red_matter',
            '2x draconicevolution:chaotic_core'
        ])
        .inputFluids('#forge:red_matter 576')
        .itemOutputs('projecte:rm_katar')
        .duration(redDuration)
        .EUt(UHV);

    allthemods.recipes.gtceu.draconic_infuser('gregification:projecte/rm_morning_star')
        .addCondition(GTExtras.casingTier('draconic_infuser', 'chaotic'))
        .notConsumable('gtceu:blueprint_outworld')
        .itemInputs([
            'projecte:rm_hammer',
            'projecte:rm_pick',
            'projecte:rm_shovel',
            '4x #forge:dense_plates/red_matter',
            '2x draconicevolution:chaotic_core'
        ])
        .inputFluids('#forge:red_matter 576')
        .itemOutputs('projecte:rm_morning_star')
        .duration(redDuration)
        .EUt(UHV);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
