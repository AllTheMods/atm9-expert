// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const mvDuration = 200
    const hvDuration = 300
    const sawDuration = 1200
    const bioCompositeDuration = 600

    allthemods.recipes.gtceu.assembler('gregification:mob_grinding_utils/fan')
        .itemInputs([
            'gtceu:mv_machine_hull',
            '#forge:rotors/steel',
            '4x #forge:plates/steel',
            '#gtceu:circuits/mv',
            '2x #gtceu:wires/double/cadmium_copper'
        ])
        .itemOutputs('mob_grinding_utils:fan')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:mob_grinding_utils/fan_upgrade_width')
        .itemInputs([
            '#forge:rotors/steel',
            '4x #forge:plates/aluminum',
            '2x #gtceu:wires/double/cadmium_copper'
        ])
        .circuit(1)
        .itemOutputs('mob_grinding_utils:fan_upgrade_width')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:mob_grinding_utils/fan_upgrade_height')
        .itemInputs([
            '#forge:rotors/steel',
            '4x #forge:plates/aluminum',
            '2x #gtceu:wires/double/cadmium_copper'
        ])
        .circuit(2)
        .itemOutputs('mob_grinding_utils:fan_upgrade_height')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:mob_grinding_utils/fan_upgrade_speed')
        .itemInputs([
            '#forge:rotors/steel',
            '4x #forge:plates/aluminum',
            '2x #gtceu:wires/double/cadmium_copper'
        ])
        .circuit(3)
        .itemOutputs('mob_grinding_utils:fan_upgrade_speed')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:mob_grinding_utils/absorption_upgrade')
        .itemInputs([
            'pneumaticcraft:range_upgrade',
            '2x bloodmagic:reagentmagnetism',
            'minecraft:hopper',
            '4x #forge:plates/aluminum'
        ])
        .itemOutputs('mob_grinding_utils:absorption_upgrade')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:mob_grinding_utils/xp_solidifier_upgrade')
        .itemInputs([
            'ae2:speed_card',
            'gtceu:hv_electric_motor',
            '4x #forge:plates/stainless_steel'
        ])
        .inputFluids('#forge:experience 1000')
        .itemOutputs('mob_grinding_utils:xp_solidifier_upgrade')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:mob_grinding_utils/spawner_upgrade_width')
        .itemInputs([
            'enderio:empty_soul_vial',
            'pneumaticcraft:range_upgrade',
            '#gtceu:circuits/hv',
            '4x #forge:plates/stainless_steel'
        ])
        .inputFluids('#forge:experience 1000')
        .circuit(1)
        .itemOutputs('mob_grinding_utils:spawner_upgrade_width')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:mob_grinding_utils/spawner_upgrade_height')
        .itemInputs([
            'enderio:empty_soul_vial',
            'pneumaticcraft:range_upgrade',
            '#gtceu:circuits/hv',
            '4x #forge:plates/stainless_steel'
        ])
        .inputFluids('#forge:experience 1000')
        .circuit(2)
        .itemOutputs('mob_grinding_utils:spawner_upgrade_height')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.shaped('mob_grinding_utils:saw_upgrade_smite', [
        'GLG',
        'LRL',
        'GLG'
    ], {
        G: '#forge:plates/sterling_silver',
        L: '#forge:plates/polybenzimidazole',
        R: [
            Item.of('minecraft:enchanted_book').enchant('minecraft:smite', 1).strongNBT(),
            Item.of('minecraft:enchanted_book').enchant('minecraft:smite', 2).strongNBT(),
            Item.of('minecraft:enchanted_book').enchant('minecraft:smite', 3).strongNBT(),
            Item.of('minecraft:enchanted_book').enchant('minecraft:smite', 4).strongNBT(),
            Item.of('minecraft:enchanted_book').enchant('minecraft:smite', 5).strongNBT(),
            Item.of('minecraft:enchanted_book').enchant('minecraft:smite', 6).strongNBT(),
            Item.of('minecraft:enchanted_book').enchant('minecraft:smite', 7).strongNBT(),
            Item.of('minecraft:enchanted_book').enchant('minecraft:smite', 8).strongNBT()
        ]
    }).id('gregification:mob_grinding_utils/saw_upgrade_smite')

    allthemods.shaped('mob_grinding_utils:saw_upgrade_arthropod', [
        'GLG',
        'LRL',
        'GLG'
    ], {
        G: '#forge:plates/blue_steel',
        L: '#forge:plates/polybenzimidazole',
        R: [
            Item.of('minecraft:enchanted_book').enchant('minecraft:bane_of_arthropods', 1).strongNBT(),
            Item.of('minecraft:enchanted_book').enchant('minecraft:bane_of_arthropods', 2).strongNBT(),
            Item.of('minecraft:enchanted_book').enchant('minecraft:bane_of_arthropods', 3).strongNBT(),
            Item.of('minecraft:enchanted_book').enchant('minecraft:bane_of_arthropods', 4).strongNBT(),
            Item.of('minecraft:enchanted_book').enchant('minecraft:bane_of_arthropods', 5).strongNBT(),
            Item.of('minecraft:enchanted_book').enchant('minecraft:bane_of_arthropods', 6).strongNBT(),
            Item.of('minecraft:enchanted_book').enchant('minecraft:bane_of_arthropods', 7).strongNBT(),
            Item.of('minecraft:enchanted_book').enchant('minecraft:bane_of_arthropods', 8).strongNBT()
        ]
    }).id('gregification:mob_grinding_utils/saw_upgrade_arthropod')

    allthemods.shaped('mob_grinding_utils:saw_upgrade_fire', [
        'GLG',
        'LRL',
        'GLG'
    ], {
        G: '#forge:plates/red_steel',
        L: '#forge:plates/polybenzimidazole',
        R: [
            Item.of('minecraft:enchanted_book').enchant('minecraft:fire_aspect', 1).strongNBT(),
            Item.of('minecraft:enchanted_book').enchant('minecraft:fire_aspect', 2).strongNBT(),
            Item.of('minecraft:enchanted_book').enchant('minecraft:fire_aspect', 3).strongNBT(),
            Item.of('minecraft:enchanted_book').enchant('minecraft:fire_aspect', 4).strongNBT(),
            Item.of('minecraft:enchanted_book').enchant('minecraft:fire_aspect', 5).strongNBT(),
            Item.of('minecraft:enchanted_book').enchant('minecraft:fire_aspect', 6).strongNBT(),
            Item.of('minecraft:enchanted_book').enchant('minecraft:fire_aspect', 7).strongNBT(),
            Item.of('minecraft:enchanted_book').enchant('minecraft:fire_aspect', 8).strongNBT()
        ]
    }).id('gregification:mob_grinding_utils/saw_upgrade_fire')

    allthemods.recipes.gtceu.assembler('gregification:mob_grinding_utils/absorption_hopper')
        .itemInputs([
            'gtceu:mv_machine_hull',
            'pneumaticcraft:omnidirectional_hopper',
            'botania:magnet_ring',
            '#gtceu:circuits/mv',
            '4x #forge:plates/blue_steel',
            '2x #forge:rings/signalum'
        ])
        .itemOutputs('mob_grinding_utils:absorption_hopper')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:mob_grinding_utils/tank_sink')
        .itemInputs([
            'mob_grinding_utils:tank',
            'create:item_drain',
            'gtceu:mv_electric_pump',
            '4x #forge:screws/red_steel'
        ])
        .itemOutputs('mob_grinding_utils:tank_sink')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:mob_grinding_utils/ender_inhibitor')
        .itemInputs([
            'reliquary:nebulous_heart',
            'botania:ender_eye_block',
            'gtceu:mv_emitter',
            '#gtceu:circuits/mv',
            '4x #forge:foils/soularium'
        ])
        .itemOutputs('mob_grinding_utils:ender_inhibitor_on')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:mob_grinding_utils/xpsolidifier')
        .itemInputs([
            'gtceu:hv_machine_hull',
            'mob_grinding_utils:tank',
            'mob_grinding_utils:entity_conveyor',
            'thermal:xp_crystal',
            'gtceu:hv_electric_piston',
            '#gtceu:circuits/hv',
            '2x #forge:gears/lumium'
        ])
        .itemOutputs('mob_grinding_utils:xpsolidifier')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:mob_grinding_utils/entity_spawner')
        .itemInputs([
            'gtceu:hv_machine_hull',
            'mob_grinding_utils:solid_xp_block',
            'enderio:empty_soul_vial',
            'gtceu:hv_emitter',
            '2x #gtceu:circuits/hv',
            '4x #forge:plates/dark_steel',
            '2x #forge:rings/soularium'
        ])
        .itemOutputs('mob_grinding_utils:entity_spawner')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('allthemods:assembler/mob_grinding_utils_saw')
        .itemInputs([
            'gtceu:magical_bio_composite',
            '4x gtceu:blood_coated_blade',
            '4x gtceu:iv_electric_motor',
            '2x #gtceu:circuits/iv'
        ])
        .inputFluids('#forge:lubricant 1000')
        .itemOutputs('mob_grinding_utils:saw')
        .duration(sawDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('allthemods:assembler/mob_grinding_utils_entity_conveyor')
        .itemInputs([
            'gtceu:mv_conveyor_module',
            'gtceu:mv_machine_hull',
            '4x #forge:plates/iron'
        ])
        .inputFluids('#forge:lubricant 100')
        .itemOutputs('mob_grinding_utils:entity_conveyor')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('allthemods:assembler/gtceu_magical_bio_composite')
        .itemInputs([
            'gtceu:mv_machine_casing',
            '4x #forge:plates/manasteel',
            'botania:rune_mana',
            'occultism:spirit_attuned_gem',
            'ars_nouveau:source_gem',
            'bloodmagic:reinforcedslate',
            '#forge:ingots/deorum'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('gtceu:magical_bio_composite')
        .duration(bioCompositeDuration)
        .EUt(MV)

    allthemods.shaped('mob_grinding_utils:saw_upgrade_beheading', [
        "GLG",
        "LRL",
        "GLG"
      ], {
      G: '#forge:plates/dark_steel',
      L: '#forge:plates/polybenzimidazole',
      R: 'gtceu:tungsten_grinding_head'
    }).id('gregification:mob_grinding_utils/saw_upgrade_beheading')

    allthemods.shaped('mob_grinding_utils:saw_upgrade_looting', [
        "GLG",
        "LRL",
        "GLG"
      ], {
      G: '#forge:plates/allthemodium',
      L: '#forge:plates/polybenzimidazole',
      R: [Item.of('minecraft:enchanted_book').enchant('minecraft:looting', 1).strongNBT(),Item.of('minecraft:enchanted_book').enchant('minecraft:looting', 2).strongNBT(),Item.of('minecraft:enchanted_book').enchant('minecraft:looting', 3).strongNBT(),Item.of('minecraft:enchanted_book').enchant('minecraft:looting', 4).strongNBT(),Item.of('minecraft:enchanted_book').enchant('minecraft:looting', 5).strongNBT(),Item.of('minecraft:enchanted_book').enchant('minecraft:looting', 6).strongNBT(),Item.of('minecraft:enchanted_book').enchant('minecraft:looting', 7).strongNBT(),Item.of('minecraft:enchanted_book').enchant('minecraft:looting', 8).strongNBT()]
    }).id('gregification:mob_grinding_utils/saw_upgrade_looting')

    allthemods.shaped('mob_grinding_utils:saw_upgrade_sharpness', [
        "GLG",
        "LRL",
        "GLG"
      ], {
      G: '#forge:plates/tungsten_carbide',
      L: '#forge:plates/polybenzimidazole',
      R: [Item.of('minecraft:enchanted_book').enchant('minecraft:sharpness', 1).strongNBT(),Item.of('minecraft:enchanted_book').enchant('minecraft:sharpness', 2).strongNBT(),Item.of('minecraft:enchanted_book').enchant('minecraft:sharpness', 3).strongNBT(),Item.of('minecraft:enchanted_book').enchant('minecraft:sharpness', 4).strongNBT(),Item.of('minecraft:enchanted_book').enchant('minecraft:sharpness', 5).strongNBT(),Item.of('minecraft:enchanted_book').enchant('minecraft:sharpness', 6).strongNBT(),Item.of('minecraft:enchanted_book').enchant('minecraft:sharpness', 7).strongNBT(),Item.of('minecraft:enchanted_book').enchant('minecraft:sharpness', 8).strongNBT()]
    }).id('gregification:mob_grinding_utils/saw_upgrade_sharpness')

    allthemods.recipes.gtceu.assembler('gregification:mob_grinding_utils/nutritious_chicken_feed')
        .itemInputs([
            '4x #forge:seeds',
            'botania:rune_gluttony',
            'botania:rune_lust',
            'botania:rune_sloth',
            'botania:rune_greed',
            'bloodmagic:infusedslate',
            'naturesaura:token_euphoria',
            'eidolon:warped_sprouts',
            'ars_nouveau:source_jar'
        ])
        .inputFluids('#forge:experience 1000')
        .itemOutputs('mob_grinding_utils:nutritious_chicken_feed')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:mob_grinding_utils/gm_chicken_feed_cursed')
        .itemInputs([
            '4x #forge:seeds',
            'botania:rune_wrath',
            'botania:rune_envy',
            'botania:rune_pride',
            'bloodmagic:demonslate',
            'naturesaura:token_terror',
            'eidolon:death_essence',
            'evilcraft:hardened_blood_shard',
            'enderio:empty_soul_vial'
        ])
        .inputFluids('#forge:experience 1000')
        .itemOutputs('mob_grinding_utils:gm_chicken_feed_cursed')
        .duration(hvDuration)
        .EUt(HV)
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
