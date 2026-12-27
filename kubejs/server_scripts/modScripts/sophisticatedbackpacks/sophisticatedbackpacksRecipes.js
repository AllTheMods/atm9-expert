// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const baseDuration = 100
    const stackDuration = 200
    const upgradeDuration = 200

    allthemods.custom({
        type: 'sophisticatedbackpacks:backpack_upgrade',
        pattern: [
            'PCP',
            'RBR',
            'PCP'
        ],
        key: {
            P: { tag: 'forge:plates/copper' },
            C: { item: 'botania:manaweave_cloth' },
            R: { tag: 'forge:rings/copper_alloy' },
            B: { item: 'sophisticatedbackpacks:backpack' }
        },
        result: { item: 'sophisticatedbackpacks:copper_backpack' }
    }).id('gregification:sophisticatedbackpacks/copper_backpack')

    allthemods.custom({
        type: 'sophisticatedbackpacks:backpack_upgrade',
        pattern: [
            'PCP',
            'RBR',
            'PCP'
        ],
        key: {
            P: { tag: 'forge:plates/iron' },
            C: { item: 'immersiveengineering:hemp_fabric' },
            R: { tag: 'forge:rings/steel' },
            B: { item: 'sophisticatedbackpacks:copper_backpack' }
        },
        result: { item: 'sophisticatedbackpacks:iron_backpack' }
    }).id('gregification:sophisticatedbackpacks/iron_backpack')

    allthemods.custom({
        type: 'sophisticatedbackpacks:backpack_upgrade',
        pattern: [
            'PCP',
            'RBR',
            'PCP'
        ],
        key: {
            P: { tag: 'forge:plates/gold' },
            C: { item: 'naturesaura:gold_fiber' },
            R: { tag: 'forge:rings/energetic_alloy' },
            B: { item: 'sophisticatedbackpacks:iron_backpack' }
        },
        result: { item: 'sophisticatedbackpacks:gold_backpack' }
    }).id('gregification:sophisticatedbackpacks/gold_backpack')

    allthemods.custom({
        type: 'sophisticatedbackpacks:backpack_upgrade',
        pattern: [
            'PCP',
            'RBR',
            'PCP'
        ],
        key: {
            P: { tag: 'forge:plates/diamond' },
            C: { item: 'ars_nouveau:magebloom_fiber' },
            R: { tag: 'forge:rings/dark_steel' },
            B: { item: 'sophisticatedbackpacks:gold_backpack' }
        },
        result: { item: 'sophisticatedbackpacks:diamond_backpack' }
    }).id('gregification:sophisticatedbackpacks/diamond_backpack')

    allthemods.custom({
        type: 'sophisticatedbackpacks:backpack_upgrade',
        pattern: [
            'PCP',
            'RBR',
            'PCP'
        ],
        key: {
            P: { tag: 'forge:plates/netherite' },
            C: { item: 'thermal:hazmat_fabric' },
            R: { tag: 'forge:rings/enderium' },
            B: { item: 'sophisticatedbackpacks:diamond_backpack' }
        },
        result: { item: 'sophisticatedbackpacks:netherite_backpack' }
    }).id('gregification:sophisticatedbackpacks/netherite_backpack')

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/upgrade_base')
        .itemInputs([
            '2x #forge:double_plates/iron',
            'immersiveengineering:hemp_fabric',
            '4x #forge:leather',
            '4x #forge:string'
        ])
        .itemOutputs('sophisticatedbackpacks:upgrade_base')
        .duration(baseDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/stack_upgrade_starter_tier')
        .itemInputs([
            'sophisticatedbackpacks:upgrade_base',
            '4x #forge:double_plates/steel',
            '2x #forge:gears/steel',
            'create:item_vault'
        ])
        .itemOutputs('sophisticatedbackpacks:stack_upgrade_starter_tier')
        .duration(stackDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/stack_upgrade_tier_1')
        .itemInputs([
            'sophisticatedbackpacks:stack_upgrade_starter_tier',
            '4x #forge:double_plates/aluminium',
            '2x #forge:gears/aluminium',
            '2x gtceu:lv_field_generator',
            'reliquary:void_tear'
        ])
        .itemOutputs('sophisticatedbackpacks:stack_upgrade_tier_1')
        .duration(stackDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/stack_upgrade_tier_2')
        .itemInputs([
            'sophisticatedbackpacks:stack_upgrade_tier_1',
            '4x #forge:double_plates/stainless_steel',
            '2x #forge:gears/stainless_steel',
            '2x gtceu:mv_field_generator',
            'ae2:cell_component_16k'
        ])
        .itemOutputs('sophisticatedbackpacks:stack_upgrade_tier_2')
        .duration(stackDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/stack_upgrade_tier_3')
        .itemInputs([
            'sophisticatedbackpacks:stack_upgrade_tier_2',
            '4x #forge:double_plates/titanium',
            '2x #forge:gears/titanium',
            '2x gtceu:hv_field_generator',
            'occultism:dimensional_matrix'
        ])
        .itemOutputs('sophisticatedbackpacks:stack_upgrade_tier_3')
        .duration(stackDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/stack_upgrade_tier_4')
        .itemInputs([
            'sophisticatedbackpacks:stack_upgrade_tier_3',
            '4x #forge:double_plates/tungsten_steel',
            '2x #forge:gears/tungsten_steel',
            '2x gtceu:ev_field_generator',
            'ae2:spatial_cell_component_16'
        ])
        .itemOutputs('sophisticatedbackpacks:stack_upgrade_tier_4')
        .duration(stackDuration)
        .EUt(IV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/pickup_upgrade')
        .itemInputs([
            'sophisticatedbackpacks:upgrade_base',
            'gtceu:lv_robot_arm',
            'create:brass_funnel',
            '2x #forge:gears/steel'
        ])
        .itemOutputs('sophisticatedbackpacks:pickup_upgrade')
        .duration(upgradeDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/filter_upgrade')
        .itemInputs([
            'sophisticatedbackpacks:upgrade_base',
            'gtceu:item_filter',
            'enderio:basic_item_filter',
            '4x #forge:screws/steel'
        ])
        .itemOutputs('sophisticatedbackpacks:filter_upgrade')
        .duration(upgradeDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/void_upgrade')
        .itemInputs([
            'sophisticatedbackpacks:upgrade_base',
            'trashcans:item_trash_can',
            'bloodmagic:reagentvoid',
            '2x #forge:plates/obsidian'
        ])
        .itemOutputs('sophisticatedbackpacks:void_upgrade')
        .duration(upgradeDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/compacting_upgrade')
        .itemInputs([
            'sophisticatedbackpacks:upgrade_base',
            'gtceu:lv_electric_piston',
            'create:mechanical_press',
            '2x #forge:springs/compressed_iron'
        ])
        .itemOutputs('sophisticatedbackpacks:compacting_upgrade')
        .duration(upgradeDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/deposit_upgrade')
        .itemInputs([
            'sophisticatedbackpacks:upgrade_base',
            'gtceu:lv_conveyor_module',
            'create:brass_tunnel',
            '2x #forge:gears/copper_alloy'
        ])
        .itemOutputs('sophisticatedbackpacks:deposit_upgrade')
        .duration(upgradeDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/restock_upgrade')
        .itemInputs([
            'sophisticatedbackpacks:upgrade_base',
            'gtceu:lv_conveyor_module',
            'pneumaticcraft:omnidirectional_hopper',
            '2x #forge:gears/invar'
        ])
        .itemOutputs('sophisticatedbackpacks:restock_upgrade')
        .duration(upgradeDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/refill_upgrade')
        .itemInputs([
            'sophisticatedbackpacks:upgrade_base',
            'gtceu:lv_robot_arm',
            'pneumaticcraft:transfer_gadget',
            '2x #forge:rings/manasteel'
        ])
        .itemOutputs('sophisticatedbackpacks:refill_upgrade')
        .duration(upgradeDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/tool_swapper_upgrade')
        .itemInputs([
            'sophisticatedbackpacks:upgrade_base',
            'gtceu:lv_robot_arm',
            'create:deployer',
            '2x #forge:gears/invar'
        ])
        .itemOutputs('sophisticatedbackpacks:tool_swapper_upgrade')
        .duration(upgradeDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/crafting_upgrade')
        .itemInputs([
            'sophisticatedbackpacks:upgrade_base',
            'minecraft:crafting_table',
            'create:mechanical_crafter',
            '4x #forge:screws/steel'
        ])
        .itemOutputs('sophisticatedbackpacks:crafting_upgrade')
        .duration(upgradeDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/stonecutter_upgrade')
        .itemInputs([
            'sophisticatedbackpacks:upgrade_base',
            'minecraft:stonecutter',
            'create:mechanical_saw',
            '4x #forge:screws/steel'
        ])
        .itemOutputs('sophisticatedbackpacks:stonecutter_upgrade')
        .duration(upgradeDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/smelting_upgrade')
        .itemInputs([
            'sophisticatedbackpacks:upgrade_base',
            'minecraft:furnace',
            'immersiveengineering:furnace_heater',
            '2x #forge:springs/copper_alloy'
        ])
        .itemOutputs('sophisticatedbackpacks:smelting_upgrade')
        .duration(upgradeDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/smoking_upgrade')
        .itemInputs([
            'sophisticatedbackpacks:upgrade_base',
            'minecraft:smoker',
            'farmersdelight:skillet',
            '2x #forge:springs/copper_alloy'
        ])
        .itemOutputs('sophisticatedbackpacks:smoking_upgrade')
        .duration(upgradeDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/blasting_upgrade')
        .itemInputs([
            'sophisticatedbackpacks:upgrade_base',
            'minecraft:blast_furnace',
            'create:empty_blaze_burner',
            '2x #forge:springs/copper_alloy'
        ])
        .itemOutputs('sophisticatedbackpacks:blasting_upgrade')
        .duration(upgradeDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/tank_upgrade')
        .itemInputs([
            'sophisticatedbackpacks:upgrade_base',
            'create:fluid_tank',
            '4x gtceu:tempered_glass',
            '2x #forge:rings/copper_alloy'
        ])
        .itemOutputs('sophisticatedbackpacks:tank_upgrade')
        .duration(upgradeDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/battery_upgrade')
        .itemInputs([
            'sophisticatedbackpacks:upgrade_base',
            '#gtceu:batteries/lv',
            'powah:battery_basic',
            '2x #forge:foils/electrum'
        ])
        .itemOutputs('sophisticatedbackpacks:battery_upgrade')
        .duration(upgradeDuration)
        .EUt(LV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/pump_upgrade')
        .itemInputs([
            'sophisticatedbackpacks:upgrade_base',
            'gtceu:mv_electric_pump',
            'create:mechanical_pump',
            '2x #forge:rings/signalum'
        ])
        .itemOutputs('sophisticatedbackpacks:pump_upgrade')
        .duration(upgradeDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/feeding_upgrade')
        .itemInputs([
            'sophisticatedbackpacks:upgrade_base',
            'gtceu:mv_robot_arm',
            'minecraft:golden_apple',
            'botania:rune_gluttony',
            '2x #forge:foils/soularium'
        ])
        .itemOutputs('sophisticatedbackpacks:feeding_upgrade')
        .duration(upgradeDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/alchemy_upgrade')
        .itemInputs([
            'sophisticatedbackpacks:upgrade_base',
            'gtceu:mv_electric_pump',
            'botania:brewery',
            'ars_nouveau:potion_jar',
            '2x #forge:foils/signalum'
        ])
        .itemOutputs('sophisticatedbackpacks:alchemy_upgrade')
        .duration(upgradeDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/anvil_upgrade')
        .itemInputs([
            'sophisticatedbackpacks:upgrade_base',
            'gtceu:mv_electric_piston',
            'railcraft:steel_anvil',
            '4x #forge:screws/red_steel'
        ])
        .itemOutputs('sophisticatedbackpacks:anvil_upgrade')
        .duration(upgradeDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/smithing_upgrade')
        .itemInputs([
            'sophisticatedbackpacks:upgrade_base',
            'gtceu:mv_robot_arm',
            'minecraft:smithing_table',
            '4x #forge:screws/red_steel'
        ])
        .itemOutputs('sophisticatedbackpacks:smithing_upgrade')
        .duration(upgradeDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/mob_catcher_upgrade')
        .itemInputs([
            'sophisticatedbackpacks:upgrade_base',
            'occultism:soul_gem',
            'minecraft:lead',
            '2x #forge:foils/soularium'
        ])
        .itemOutputs('sophisticatedbackpacks:mob_catcher_upgrade')
        .duration(upgradeDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/everlasting_upgrade')
        .itemInputs([
            'sophisticatedbackpacks:upgrade_base',
            'minecraft:nether_star',
            'minecraft:end_crystal',
            'enderio:weather_crystal',
            '2x #forge:rings/enderium'
        ])
        .itemOutputs('sophisticatedbackpacks:everlasting_upgrade')
        .duration(upgradeDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:sophisticatedbackpacks/inception_upgrade')
        .itemInputs([
            'sophisticatedbackpacks:upgrade_base',
            'minecraft:nether_star',
            'occultism:dimensional_matrix',
            '2x #forge:gears/enderium'
        ])
        .itemOutputs('sophisticatedbackpacks:inception_upgrade')
        .duration(upgradeDuration)
        .EUt(EV)

    allthemods.custom({
        type: 'sophisticatedcore:upgrade_next_tier',
        pattern: [
            ' T ',
            'GUG',
            ' C '
        ],
        key: {
            T: { item: 'botania:magnet_ring' },
            G: { tag: 'forge:gears/signalum' },
            U: { item: 'sophisticatedbackpacks:pickup_upgrade' },
            C: { tag: 'gtceu:circuits/mv' }
        },
        result: { item: 'sophisticatedbackpacks:magnet_upgrade' }
    }).id('gregification:sophisticatedbackpacks/magnet_upgrade')

    allthemods.custom({
        type: 'sophisticatedcore:upgrade_next_tier',
        pattern: [
            ' T ',
            'GUG',
            ' C '
        ],
        key: {
            T: { item: 'gtceu:item_tag_filter' },
            G: { tag: 'forge:gears/signalum' },
            U: { item: 'sophisticatedbackpacks:pickup_upgrade' },
            C: { tag: 'gtceu:circuits/mv' }
        },
        result: { item: 'sophisticatedbackpacks:advanced_pickup_upgrade' }
    }).id('gregification:sophisticatedbackpacks/advanced_pickup_upgrade')

    allthemods.custom({
        type: 'sophisticatedcore:upgrade_next_tier',
        pattern: [
            ' T ',
            'GUG',
            ' C '
        ],
        key: {
            T: { item: 'gtceu:item_tag_filter' },
            G: { tag: 'forge:gears/signalum' },
            U: { item: 'sophisticatedbackpacks:filter_upgrade' },
            C: { tag: 'gtceu:circuits/mv' }
        },
        result: { item: 'sophisticatedbackpacks:advanced_filter_upgrade' }
    }).id('gregification:sophisticatedbackpacks/advanced_filter_upgrade')

    allthemods.custom({
        type: 'sophisticatedcore:upgrade_next_tier',
        pattern: [
            ' T ',
            'GUG',
            ' C '
        ],
        key: {
            T: { item: 'gtceu:item_tag_filter' },
            G: { tag: 'forge:gears/signalum' },
            U: { item: 'sophisticatedbackpacks:magnet_upgrade' },
            C: { tag: 'gtceu:circuits/mv' }
        },
        result: { item: 'sophisticatedbackpacks:advanced_magnet_upgrade' }
    }).id('gregification:sophisticatedbackpacks/advanced_magnet_upgrade')

    allthemods.custom({
        type: 'sophisticatedcore:upgrade_next_tier',
        pattern: [
            ' T ',
            'GUG',
            ' C '
        ],
        key: {
            T: { item: 'gtceu:item_tag_filter' },
            G: { tag: 'forge:gears/signalum' },
            U: { item: 'sophisticatedbackpacks:void_upgrade' },
            C: { tag: 'gtceu:circuits/mv' }
        },
        result: { item: 'sophisticatedbackpacks:advanced_void_upgrade' }
    }).id('gregification:sophisticatedbackpacks/advanced_void_upgrade')

    allthemods.custom({
        type: 'sophisticatedcore:upgrade_next_tier',
        pattern: [
            ' T ',
            'GUG',
            ' C '
        ],
        key: {
            T: { item: 'gtceu:item_tag_filter' },
            G: { tag: 'forge:gears/signalum' },
            U: { item: 'sophisticatedbackpacks:compacting_upgrade' },
            C: { tag: 'gtceu:circuits/mv' }
        },
        result: { item: 'sophisticatedbackpacks:advanced_compacting_upgrade' }
    }).id('gregification:sophisticatedbackpacks/advanced_compacting_upgrade')

    allthemods.custom({
        type: 'sophisticatedcore:upgrade_next_tier',
        pattern: [
            ' T ',
            'GUG',
            ' C '
        ],
        key: {
            T: { item: 'gtceu:item_tag_filter' },
            G: { tag: 'forge:gears/signalum' },
            U: { item: 'sophisticatedbackpacks:deposit_upgrade' },
            C: { tag: 'gtceu:circuits/mv' }
        },
        result: { item: 'sophisticatedbackpacks:advanced_deposit_upgrade' }
    }).id('gregification:sophisticatedbackpacks/advanced_deposit_upgrade')

    allthemods.custom({
        type: 'sophisticatedcore:upgrade_next_tier',
        pattern: [
            ' T ',
            'GUG',
            ' C '
        ],
        key: {
            T: { item: 'gtceu:item_tag_filter' },
            G: { tag: 'forge:gears/signalum' },
            U: { item: 'sophisticatedbackpacks:restock_upgrade' },
            C: { tag: 'gtceu:circuits/mv' }
        },
        result: { item: 'sophisticatedbackpacks:advanced_restock_upgrade' }
    }).id('gregification:sophisticatedbackpacks/advanced_restock_upgrade')

    allthemods.custom({
        type: 'sophisticatedcore:upgrade_next_tier',
        pattern: [
            ' T ',
            'GUG',
            ' C '
        ],
        key: {
            T: { item: 'gtceu:item_tag_filter' },
            G: { tag: 'forge:gears/signalum' },
            U: { item: 'sophisticatedbackpacks:refill_upgrade' },
            C: { tag: 'gtceu:circuits/mv' }
        },
        result: { item: 'sophisticatedbackpacks:advanced_refill_upgrade' }
    }).id('gregification:sophisticatedbackpacks/advanced_refill_upgrade')

    allthemods.custom({
        type: 'sophisticatedcore:upgrade_next_tier',
        pattern: [
            ' T ',
            'GUG',
            ' C '
        ],
        key: {
            T: { item: 'gtceu:item_tag_filter' },
            G: { tag: 'forge:gears/signalum' },
            U: { item: 'sophisticatedbackpacks:tool_swapper_upgrade' },
            C: { tag: 'gtceu:circuits/mv' }
        },
        result: { item: 'sophisticatedbackpacks:advanced_tool_swapper_upgrade' }
    }).id('gregification:sophisticatedbackpacks/advanced_tool_swapper_upgrade')

    allthemods.custom({
        type: 'sophisticatedcore:upgrade_next_tier',
        pattern: [
            ' T ',
            'GUG',
            ' C '
        ],
        key: {
            T: { item: 'gtceu:item_tag_filter' },
            G: { tag: 'forge:gears/signalum' },
            U: { item: 'sophisticatedbackpacks:pump_upgrade' },
            C: { tag: 'gtceu:circuits/mv' }
        },
        result: { item: 'sophisticatedbackpacks:advanced_pump_upgrade' }
    }).id('gregification:sophisticatedbackpacks/advanced_pump_upgrade')

    allthemods.custom({
        type: 'sophisticatedcore:upgrade_next_tier',
        pattern: [
            ' T ',
            'GUG',
            ' C '
        ],
        key: {
            T: { item: 'gtceu:item_tag_filter' },
            G: { tag: 'forge:gears/signalum' },
            U: { item: 'sophisticatedbackpacks:feeding_upgrade' },
            C: { tag: 'gtceu:circuits/mv' }
        },
        result: { item: 'sophisticatedbackpacks:advanced_feeding_upgrade' }
    }).id('gregification:sophisticatedbackpacks/advanced_feeding_upgrade')

    allthemods.custom({
        type: 'sophisticatedcore:upgrade_next_tier',
        pattern: [
            ' T ',
            'GUG',
            ' C '
        ],
        key: {
            T: { item: 'gtceu:item_tag_filter' },
            G: { tag: 'forge:gears/signalum' },
            U: { item: 'sophisticatedbackpacks:alchemy_upgrade' },
            C: { tag: 'gtceu:circuits/mv' }
        },
        result: { item: 'sophisticatedbackpacks:advanced_alchemy_upgrade' }
    }).id('gregification:sophisticatedbackpacks/advanced_alchemy_upgrade')

    allthemods.custom({
        type: 'sophisticatedcore:upgrade_next_tier',
        pattern: [
            ' T ',
            'GUG',
            ' C '
        ],
        key: {
            T: { item: 'gtceu:mv_conveyor_module' },
            G: { tag: 'forge:gears/signalum' },
            U: { item: 'sophisticatedbackpacks:smelting_upgrade' },
            C: { tag: 'gtceu:circuits/mv' }
        },
        result: { item: 'sophisticatedbackpacks:auto_smelting_upgrade' }
    }).id('gregification:sophisticatedbackpacks/auto_smelting_upgrade')

    allthemods.custom({
        type: 'sophisticatedcore:upgrade_next_tier',
        pattern: [
            ' T ',
            'GUG',
            ' C '
        ],
        key: {
            T: { item: 'gtceu:mv_conveyor_module' },
            G: { tag: 'forge:gears/signalum' },
            U: { item: 'sophisticatedbackpacks:smoking_upgrade' },
            C: { tag: 'gtceu:circuits/mv' }
        },
        result: { item: 'sophisticatedbackpacks:auto_smoking_upgrade' }
    }).id('gregification:sophisticatedbackpacks/auto_smoking_upgrade')

    allthemods.custom({
        type: 'sophisticatedcore:upgrade_next_tier',
        pattern: [
            ' T ',
            'GUG',
            ' C '
        ],
        key: {
            T: { item: 'gtceu:mv_conveyor_module' },
            G: { tag: 'forge:gears/signalum' },
            U: { item: 'sophisticatedbackpacks:blasting_upgrade' },
            C: { tag: 'gtceu:circuits/mv' }
        },
        result: { item: 'sophisticatedbackpacks:auto_blasting_upgrade' }
    }).id('gregification:sophisticatedbackpacks/auto_blasting_upgrade')

    allthemods.custom({
        type: 'sophisticatedcore:upgrade_next_tier',
        pattern: [
            ' T ',
            'GUG',
            ' C '
        ],
        key: {
            T: { item: 'enderio:empty_soul_vial' },
            G: { tag: 'forge:gears/dark_steel' },
            U: { item: 'sophisticatedbackpacks:mob_catcher_upgrade' },
            C: { tag: 'gtceu:circuits/hv' }
        },
        result: { item: 'sophisticatedbackpacks:advanced_mob_catcher_upgrade' }
    }).id('gregification:sophisticatedbackpacks/advanced_mob_catcher_upgrade')

    allthemods.custom({
        type: 'sophisticatedcore:upgrade_next_tier',
        pattern: [
            ' T ',
            'GUG',
            ' C '
        ],
        key: {
            T: { item: 'enderio:experience_rod' },
            G: { tag: 'forge:gears/lumium' },
            U: { item: 'sophisticatedbackpacks:advanced_pump_upgrade' },
            C: { tag: 'gtceu:circuits/hv' }
        },
        result: { item: 'sophisticatedbackpacks:xp_pump_upgrade' }
    }).id('gregification:sophisticatedbackpacks/xp_pump_upgrade')
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
