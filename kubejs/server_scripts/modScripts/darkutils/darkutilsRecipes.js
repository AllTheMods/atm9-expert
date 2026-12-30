// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const plateDuration = 100;
    const filterDuration = 100;
    const charmDuration = 200;

    allthemods.recipes.gtceu.assembler('gregification:darkutils/blank_plate')
        .itemInputs([
            '#forge:plates/umbral_steel',
            '2x #forge:plates/rubber'
        ])
        .itemOutputs('4x darkutils:blank_plate')
        .duration(plateDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/vector_plate')
        .itemInputs([
            '4x darkutils:blank_plate',
            '2x immersiveengineering:conveyor_basic',
            '#forge:slimeballs'
        ])
        .itemOutputs('4x darkutils:vector_plate')
        .duration(plateDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/vector_plate_fast')
        .itemInputs([
            '4x darkutils:vector_plate',
            '2x immersiveengineering:conveyor_basic',
            'gtceu:mv_conveyor_module'
        ])
        .itemOutputs('4x darkutils:vector_plate_fast')
        .duration(plateDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/vector_plate_extreme')
        .itemInputs([
            '4x darkutils:vector_plate_fast',
            '2x immersiveengineering:conveyor_basic',
            'gtceu:hv_conveyor_module'
        ])
        .itemOutputs('4x darkutils:vector_plate_extreme')
        .duration(plateDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/vector_plate_ultra')
        .itemInputs([
            '4x darkutils:vector_plate_extreme',
            '2x immersiveengineering:conveyor_basic',
            'gtceu:ev_conveyor_module'
        ])
        .itemOutputs('4x darkutils:vector_plate_ultra')
        .duration(plateDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/slowness_plate')
        .itemInputs([
            '3x darkutils:blank_plate',
            Item.of('minecraft:potion', '{Potion:"minecraft:slowness"}').weakNBT()
        ])
        .circuit(1)
        .itemOutputs('3x darkutils:slowness_plate')
        .duration(plateDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/weakness_plate')
        .itemInputs([
            '3x darkutils:blank_plate',
            Item.of('minecraft:potion', '{Potion:"minecraft:weakness"}').weakNBT()
        ])
        .circuit(2)
        .itemOutputs('3x darkutils:weakness_plate')
        .duration(plateDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/poison_plate')
        .itemInputs([
            '3x darkutils:blank_plate',
            Item.of('minecraft:potion', '{Potion:"minecraft:poison"}').weakNBT()
        ])
        .circuit(3)
        .itemOutputs('3x darkutils:poison_plate')
        .duration(plateDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/slowfall_plate')
        .itemInputs([
            '3x darkutils:blank_plate',
            Item.of('minecraft:potion', '{Potion:"minecraft:slow_falling"}').weakNBT()
        ])
        .circuit(4)
        .itemOutputs('3x darkutils:slowfall_plate')
        .duration(plateDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/damage_plate')
        .itemInputs([
            '3x darkutils:blank_plate',
            Item.of('minecraft:potion', '{Potion:"minecraft:harming"}').weakNBT()
        ])
        .circuit(5)
        .itemOutputs('3x darkutils:damage_plate')
        .duration(plateDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/damage_plate_maim')
        .itemInputs([
            '3x darkutils:blank_plate',
            Item.of('minecraft:potion', '{Potion:"minecraft:harming"}').weakNBT(),
            '#forge:plates/iron'
        ])
        .circuit(8)
        .itemOutputs('3x darkutils:damage_plate_maim')
        .duration(plateDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/fatigue_plate')
        .itemInputs([
            '3x darkutils:blank_plate',
            Item.of('minecraft:potion', '{Potion:"apotheosis:fatigue"}').weakNBT()
        ])
        .circuit(7)
        .itemOutputs('3x darkutils:fatigue_plate')
        .duration(plateDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/wither_plate')
        .itemInputs([
            '3x darkutils:blank_plate',
            Item.of('minecraft:potion', '{Potion:"apotheosis:wither"}').weakNBT()
        ])
        .circuit(8)
        .itemOutputs('3x darkutils:wither_plate')
        .duration(plateDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/levitation_plate')
        .itemInputs([
            '3x darkutils:blank_plate',
            Item.of('minecraft:potion', '{Potion:"apotheosis:levitation"}').weakNBT()
        ])
        .circuit(9)
        .itemOutputs('3x darkutils:levitation_plate')
        .duration(plateDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/frost_plate')
        .itemInputs([
            '3x darkutils:blank_plate',
            Item.of('minecraft:potion', '{Potion:"ars_nouveau:freezing_potion"}').weakNBT()
        ])
        .circuit(10)
        .itemOutputs('3x darkutils:frost_plate')
        .duration(plateDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/darkness_plate')
        .itemInputs([
            '3x darkutils:blank_plate',
            Item.of('minecraft:potion', '{Potion:"tombstone:darkness"}').weakNBT()
        ])
        .circuit(11)
        .itemOutputs('3x darkutils:darkness_plate')
        .duration(plateDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/misfortune_plate')
        .itemInputs([
            '3x darkutils:blank_plate',
            Item.of('minecraft:potion', '{Potion:"minecraft:luck"}').weakNBT(),
            'minecraft:fermented_spider_eye'
        ])
        .circuit(12)
        .itemOutputs('3x darkutils:misfortune_plate')
        .duration(plateDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/hunger_plate')
        .itemInputs([
            '3x darkutils:blank_plate',
            'botania:rune_gluttony'
        ])
        .circuit(13)
        .itemOutputs('3x darkutils:hunger_plate')
        .duration(plateDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/flame_plate')
        .itemInputs([
            '3x darkutils:blank_plate',
            '2x minecraft:blaze_powder',
            'minecraft:fire_charge'
        ])
        .circuit(14)
        .itemOutputs('3x darkutils:flame_plate')
        .duration(plateDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/alert_plate')
        .itemInputs([
            '3x darkutils:blank_plate',
            'minecraft:spectral_arrow',
            'minecraft:glow_ink_sac'
        ])
        .circuit(15)
        .itemOutputs('3x darkutils:alert_plate')
        .duration(plateDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/omen_plate')
        .itemInputs([
            '3x darkutils:blank_plate',
            'minecraft:totem_of_undying'
        ])
        .circuit(16)
        .itemOutputs('3x darkutils:omen_plate')
        .duration(plateDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/damage_plate_player')
        .itemInputs([
            '3x darkutils:damage_plate',
            Item.of('minecraft:potion', '{Potion:"minecraft:harming"}').weakNBT(),
            Item.of('minecraft:potion', '{Potion:"minecraft:harming"}').weakNBT(),
            'gtceu:hv_sensor',
            'immersiveengineering:sawblade'
        ])
        .itemOutputs('3x darkutils:damage_plate_player')
        .duration(plateDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/filter_undead')
        .itemInputs([
            '4x immersiveengineering:steel_fence',
            'gtceu:lv_sensor',
            'minecraft:bone'
        ])
        .itemOutputs('4x darkutils:filter_undead')
        .duration(filterDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/filter_animal')
        .itemInputs([
            '4x immersiveengineering:steel_fence',
            'gtceu:lv_sensor',
            'minecraft:hay_block'
        ])
        .itemOutputs('4x darkutils:filter_animal')
        .duration(filterDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/filter_arthropod')
        .itemInputs([
            '4x immersiveengineering:steel_fence',
            'gtceu:lv_sensor',
            'minecraft:spider_eye'
        ])
        .itemOutputs('4x darkutils:filter_arthropod')
        .duration(filterDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/filter_player')
        .itemInputs([
            '4x immersiveengineering:steel_fence',
            'gtceu:lv_sensor',
            'minecraft:golden_pickaxe'
        ])
        .itemOutputs('4x darkutils:filter_player')
        .duration(filterDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/filter_slime')
        .itemInputs([
            '4x immersiveengineering:steel_fence',
            'gtceu:lv_sensor',
            '#forge:slimeballs'
        ])
        .itemOutputs('4x darkutils:filter_slime')
        .duration(filterDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/filter_hostile')
        .itemInputs([
            '4x immersiveengineering:steel_fence',
            'gtceu:lv_sensor',
            'minecraft:rotten_flesh'
        ])
        .itemOutputs('4x darkutils:filter_hostile')
        .duration(filterDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/filter_villager')
        .itemInputs([
            '4x immersiveengineering:steel_fence',
            'gtceu:lv_sensor',
            'minecraft:emerald'
        ])
        .itemOutputs('4x darkutils:filter_villager')
        .duration(filterDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/filter_fire_immune')
        .itemInputs([
            '4x immersiveengineering:steel_fence',
            'gtceu:lv_sensor',
            'minecraft:blaze_powder'
        ])
        .itemOutputs('4x darkutils:filter_fire_immune')
        .duration(filterDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/filter_child')
        .itemInputs([
            '4x immersiveengineering:steel_fence',
            'gtceu:lv_sensor',
            'minecraft:egg'
        ])
        .itemOutputs('4x darkutils:filter_child')
        .duration(filterDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/filter_golem')
        .itemInputs([
            '4x immersiveengineering:steel_fence',
            'gtceu:lv_sensor',
            'minecraft:carved_pumpkin'
        ])
        .itemOutputs('4x darkutils:filter_golem')
        .duration(filterDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/filter_pet')
        .itemInputs([
            '4x immersiveengineering:steel_fence',
            'gtceu:lv_sensor',
            'minecraft:milk_bucket'
        ])
        .itemOutputs('4x darkutils:filter_pet')
        .duration(filterDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/filter_water')
        .itemInputs([
            '4x immersiveengineering:steel_fence',
            'gtceu:lv_sensor',
            'minecraft:water_bucket'
        ])
        .itemOutputs('4x darkutils:filter_water')
        .duration(filterDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/filter_named')
        .itemInputs([
            '4x immersiveengineering:steel_fence',
            'gtceu:lv_sensor',
            'minecraft:name_tag'
        ])
        .itemOutputs('4x darkutils:filter_named')
        .duration(filterDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/filter_raider')
        .itemInputs([
            '4x immersiveengineering:steel_fence',
            'gtceu:lv_sensor',
            'minecraft:bell'
        ])
        .itemOutputs('4x darkutils:filter_raider')
        .duration(filterDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/filter_illager')
        .itemInputs([
            '4x immersiveengineering:steel_fence',
            'gtceu:lv_sensor',
            'minecraft:crossbow'
        ])
        .itemOutputs('4x darkutils:filter_illager')
        .duration(filterDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/filter_freeze_immune')
        .itemInputs([
            '4x immersiveengineering:steel_fence',
            'gtceu:lv_sensor',
            'minecraft:powder_snow_bucket'
        ])
        .itemOutputs('4x darkutils:filter_freeze_immune')
        .duration(filterDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/filter_equipment')
        .itemInputs([
            '4x immersiveengineering:steel_fence',
            'gtceu:lv_sensor',
            'minecraft:golden_chestplate'
        ])
        .itemOutputs('4x darkutils:filter_equipment')
        .duration(filterDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/filter_passenger')
        .itemInputs([
            '4x immersiveengineering:steel_fence',
            'gtceu:lv_sensor',
            'minecraft:minecart'
        ])
        .itemOutputs('4x darkutils:filter_passenger')
        .duration(filterDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/charm_sleep')
        .itemInputs([
            '4x #forge:plates/electrum',
            '4x #minecraft:wool',
            '#minecraft:beds'
        ])
        .itemOutputs('darkutils:charm_sleep')
        .duration(charmDuration)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/charm_portal')
        .itemInputs([
            '3x #forge:plates/refined_obsidian',
            'minecraft:ender_eye',
            '3x #forge:string'
        ])
        .itemOutputs('darkutils:charm_portal')
        .duration(charmDuration)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:darkutils/charm_warding')
        .itemInputs([
            'minecraft:nether_star',
            'minecraft:totem_of_undying',
            '4x #forge:plates/vibrant_alloy',
            '3x #forge:string'
        ])
        .itemOutputs('darkutils:charm_warding')
        .duration(charmDuration)
        .EUt(HV);

    allthemods.shaped(
        'darkutils:redstone_randomizer',
        [
            'AAA',
            'BCD',
            'AAA'
        ],
        {
            A: '#forge:plates/lead',
            B: 'minecraft:quartz',
            C: 'minecraft:ender_pearl',
            D: '#forge:plates/red_alloy'
        }
    ).id('gregification:darkutils/redstone_randomizer');

    allthemods.shaped(
        'darkutils:shielded_redstone',
        [
            'AAA',
            'ABC',
            'AAA'
        ],
        {
            A: '#forge:plates/lead',
            B: '#forge:glass',
            C: '#forge:plates/red_alloy'
        }
    ).id('gregification:darkutils/shielded_redstone');
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
