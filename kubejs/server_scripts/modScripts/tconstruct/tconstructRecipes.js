// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const mvDuration = 300
    const mvTemp = 1700
    const hvDuration = 400
    const hvTemp = 2600

    allthemods.custom({
        type: 'create:mixing',
        ingredients: [
            { tag: 'minecraft:sand' },
            { tag: 'minecraft:sand' },
            { tag: 'minecraft:sand' },
            { tag: 'forge:gravel' },
            { tag: 'forge:gravel' },
            { tag: 'forge:gravel' },
            { item: 'minecraft:clay' },
            { tag: 'forge:dusts/brick' }
        ],
        results: [
            { item: 'tconstruct:grout', count: 8 }
        ]
    }).id('gregification:tinkers/grout')

    allthemods.custom({
        type: 'create:deploying',
        ingredients: [
            { item: 'tconstruct:seared_bricks' },
            { tag: 'forge:glass/colorless' }
        ],
        results: [
            { item: 'tconstruct:seared_fuel_tank' }
        ]
    }).id('gregification:tinkers/seared_fuel_tank')

    allthemods.custom({
        type: 'create:deploying',
        ingredients: [
            { item: 'tconstruct:seared_bricks' },
            { item: 'create:fluid_pipe' }
        ],
        results: [
            { item: 'tconstruct:seared_drain' }
        ]
    }).id('gregification:tinkers/seared_drain')

    allthemods.custom({
        type: 'create:deploying',
        ingredients: [
            { item: 'tconstruct:seared_bricks' },
            { tag: 'forge:plates/gold' }
        ],
        results: [
            { item: 'tconstruct:seared_duct' }
        ]
    }).id('gregification:tinkers/seared_duct')

    allthemods.custom({
        type: 'create:deploying',
        ingredients: [
            { item: 'tconstruct:seared_bricks' },
            { item: 'create:chute' }
        ],
        results: [
            { item: 'tconstruct:seared_chute' }
        ]
    }).id('gregification:tinkers/seared_chute')

    allthemods.custom({
        type: 'create:deploying',
        ingredients: [
            { item: 'tconstruct:seared_bricks' },
            { item: 'minecraft:furnace' }
        ],
        results: [
            { item: 'tconstruct:seared_heater' }
        ]
    }).id('gregification:tinkers/seared_heater')

    allthemods.custom({
        type: 'create:cutting',
        processingTime: 100,
        ingredients: [
            { item: 'tconstruct:seared_bricks' }
        ],
        results: [
            { item: 'tconstruct:seared_table' }
        ]
    }).id('gregification:tinkers/seared_table')

    allthemods.custom({
        type: 'create:cutting',
        processingTime: 100,
        ingredients: [
            { item: 'tconstruct:seared_bricks' }
        ],
        results: [
            { item: 'tconstruct:seared_basin' }
        ]
    }).id('gregification:tinkers/seared_basin')

    allthemods.custom({
        type: 'create:cutting',
        processingTime: 100,
        ingredients: [
            { item: 'tconstruct:seared_bricks' }
        ],
        results: [
            { item: 'tconstruct:seared_faucet', count: 4 }
        ]
    }).id('gregification:tinkers/seared_faucet')

    allthemods.custom({
        type: 'create:cutting',
        processingTime: 100,
        ingredients: [
            { item: 'tconstruct:seared_bricks' }
        ],
        results: [
            { item: 'tconstruct:seared_channel', count: 4 }
        ]
    }).id('gregification:tinkers/seared_channel')

    allthemods.custom({
        type: 'create:cutting',
        processingTime: 100,
        ingredients: [
            { item: 'tconstruct:seared_fuel_tank' }
        ],
        results: [
            { item: 'tconstruct:seared_ingot_tank' }
        ]
    }).id('gregification:tinkers/seared_ingot_tank')

    allthemods.custom({
        type: 'create:cutting',
        processingTime: 100,
        ingredients: [
            { item: 'tconstruct:seared_fuel_tank' }
        ],
        results: [
            { item: 'tconstruct:seared_fuel_gauge' }
        ]
    }).id('gregification:tinkers/seared_fuel_gauge')

    allthemods.custom({
        type: 'create:cutting',
        processingTime: 100,
        ingredients: [
            { item: 'tconstruct:seared_fuel_tank' }
        ],
        results: [
            { item: 'tconstruct:seared_ingot_gauge' }
        ]
    }).id('gregification:tinkers/seared_ingot_gauge')

    allthemods.custom({
        type: 'create:sequenced_assembly',
        ingredient: { item: 'tconstruct:seared_bricks' },
        transitionalItem: { item: 'tconstruct:seared_brick' },
        sequence: [
            {
                type: 'create:deploying',
                ingredients: [{ item: 'tconstruct:seared_brick' }, { item: 'tconstruct:seared_fuel_tank' }],
                results: [{ item: 'tconstruct:seared_brick' }]
            },
            {
                type: 'create:deploying',
                ingredients: [{ item: 'tconstruct:seared_brick' }, { tag: 'forge:plates/copper' }],
                results: [{ item: 'tconstruct:seared_brick' }]
            },
            {
                type: 'create:pressing',
                ingredients: [{ item: 'tconstruct:seared_brick' }],
                results: [{ item: 'tconstruct:seared_brick' }]
            }
        ],
        results: [
            { item: 'tconstruct:seared_melter' }
        ],
        loops: 1
    }).id('gregification:tinkers/seared_melter')

    allthemods.custom({
        type: 'create:sequenced_assembly',
        ingredient: { item: 'tconstruct:seared_bricks' },
        transitionalItem: { item: 'tconstruct:seared_brick' },
        sequence: [
            {
                type: 'create:filling',
                ingredients: [{ item: 'tconstruct:seared_brick' }, { fluidTag: 'forge:molten_copper', amount: 288 }],
                results: [{ item: 'tconstruct:seared_brick' }]
            },
            {
                type: 'create:deploying',
                ingredients: [{ item: 'tconstruct:seared_brick' }, { item: 'tconstruct:seared_fuel_tank' }],
                results: [{ item: 'tconstruct:seared_brick' }]
            },
            {
                type: 'create:deploying',
                ingredients: [{ item: 'tconstruct:seared_brick' }, { tag: 'forge:plates/copper' }],
                results: [{ item: 'tconstruct:seared_brick' }]
            },
            {
                type: 'create:pressing',
                ingredients: [{ item: 'tconstruct:seared_brick' }],
                results: [{ item: 'tconstruct:seared_brick' }]
            }
        ],
        results: [
            { item: 'tconstruct:smeltery_controller' }
        ],
        loops: 1
    }).id('gregification:tinkers/smeltery_controller')

    allthemods.custom({
        type: 'create:mixing',
        heatRequirement: 'heated',
        ingredients: [
            { fluidTag: 'forge:blood', amount: 250 },
            { item: 'minecraft:blaze_powder' },
            { item: 'minecraft:blaze_powder' },
            { item: 'minecraft:blaze_powder' },
            { item: 'minecraft:blaze_powder' },
            { item: 'create:cinder_flour' }
        ],
        results: [
            { fluid: 'tconstruct:blazing_blood', amount: 200 }
        ]
    }).id('gregification:tinkers/blazing_blood')

    allthemods.custom({
        type: 'tconstruct:melting',
        ingredient: { tag: 'forge:slimeball/ichor' },
        result: { fluid: 'tconstruct:ichor', amount: 200 },
        temperature: 1500,
        time: 80
    }).id('gregification:tinkers/ichor_from_ball')

    allthemods.custom({
        type: 'tconstruct:melting',
        ingredient: { item: 'tconstruct:ichor_congealed_slime' },
        result: { fluid: 'tconstruct:ichor', amount: 800 },
        temperature: 1500,
        time: 160
    }).id('gregification:tinkers/ichor_from_congealed')

    allthemods.custom({
        type: 'tconstruct:melting',
        ingredient: { item: 'tconstruct:ichor_slime' },
        result: { fluid: 'tconstruct:ichor', amount: 1800 },
        temperature: 1500,
        time: 241
    }).id('gregification:tinkers/ichor_from_block')

    allthemods.custom({
        type: 'tconstruct:melting',
        ingredient: { item: 'tconstruct:ichor_slime_crystal' },
        result: { fluid: 'tconstruct:ichor', amount: 200 },
        temperature: 1500,
        time: 80
    }).id('gregification:tinkers/ichor_from_crystal')

    allthemods.custom({
        type: 'tconstruct:melting',
        ingredient: { item: 'tconstruct:ichor_slime_crystal_block' },
        result: { fluid: 'tconstruct:ichor', amount: 800 },
        temperature: 1500,
        time: 160
    }).id('gregification:tinkers/ichor_from_crystal_block')

    allthemods.custom({
        type: 'create:cutting',
        ingredients: [
            { tag: 'forge:plates/wood' }
        ],
        processingTime: 50,
        results: [
            { item: 'tconstruct:pattern', count: 2 }
        ]
    }).id('gregification:tinkers/pattern')

    allthemods.custom({
        type: 'create:deploying',
        ingredients: [
            { tag: 'forge:workbenches' },
            { item: 'tconstruct:pattern' }
        ],
        results: [
            { item: 'tconstruct:crafting_station' }
        ]
    }).id('gregification:tinkers/crafting_station')

    allthemods.custom({
        type: 'create:sequenced_assembly',
        ingredient: { item: 'gtceu:treated_wood_planks' },
        transitionalItem: { item: 'gtceu:wood_plate' },
        sequence: [
            {
                type: 'create:deploying',
                ingredients: [{ item: 'gtceu:wood_plate' }, { item: 'tconstruct:pattern' }],
                results: [{ item: 'gtceu:wood_plate' }]
            },
            {
                type: 'create:deploying',
                ingredients: [{ item: 'gtceu:wood_plate' }, { tag: 'forge:plates/wrought_iron' }],
                results: [{ item: 'gtceu:wood_plate' }]
            },
            {
                type: 'create:deploying',
                ingredients: [{ item: 'gtceu:wood_plate' }, { tag: 'forge:screws/iron' }],
                results: [{ item: 'gtceu:wood_plate' }]
            },
            {
                type: 'create:pressing',
                ingredients: [{ item: 'gtceu:wood_plate' }],
                results: [{ item: 'gtceu:wood_plate' }]
            }
        ],
        results: [
            { item: 'tconstruct:part_builder' }
        ],
        loops: 1
    }).id('gregification:tinkers/part_builder')

    allthemods.custom({
        type: 'create:sequenced_assembly',
        ingredient: { item: 'tconstruct:crafting_station' },
        transitionalItem: { item: 'gtceu:wood_plate' },
        sequence: [
            {
                type: 'create:deploying',
                ingredients: [{ item: 'gtceu:wood_plate' }, { tag: 'forge:plates/steel' }],
                results: [{ item: 'gtceu:wood_plate' }]
            },
            {
                type: 'create:deploying',
                ingredients: [{ item: 'gtceu:wood_plate' }, { tag: 'forge:plates/bronze' }],
                results: [{ item: 'gtceu:wood_plate' }]
            },
            {
                type: 'create:deploying',
                ingredients: [{ item: 'gtceu:wood_plate' }, { tag: 'forge:screws/iron' }],
                results: [{ item: 'gtceu:wood_plate' }]
            },
            {
                type: 'create:pressing',
                ingredients: [{ item: 'gtceu:wood_plate' }],
                results: [{ item: 'gtceu:wood_plate' }]
            }
        ],
        results: [
            { item: 'tconstruct:tinker_station' }
        ],
        loops: 1
    }).id('gregification:tinkers/tinker_station')

    allthemods.custom({
        type: 'create:sequenced_assembly',
        ingredient: { tag: 'forge:storage_blocks/bronze' },
        transitionalItem: { item: 'gtceu:bronze_plate' },
        sequence: [
            {
                type: 'create:deploying',
                ingredients: [{ item: 'gtceu:bronze_plate' }, { tag: 'forge:storage_blocks/bronze' }],
                results: [{ item: 'gtceu:bronze_plate' }]
            },
            {
                type: 'create:deploying',
                ingredients: [{ item: 'gtceu:bronze_plate' }, { tag: 'forge:storage_blocks/bronze' }],
                results: [{ item: 'gtceu:bronze_plate' }]
            },
            {
                type: 'create:deploying',
                ingredients: [{ item: 'gtceu:bronze_plate' }, { item: 'tconstruct:tinker_station' }],
                results: [{ item: 'gtceu:bronze_plate' }]
            },
            {
                type: 'create:deploying',
                ingredients: [{ item: 'gtceu:bronze_plate' }, { item: 'tconstruct:seared_bricks' }],
                results: [{ item: 'gtceu:bronze_plate' }]
            },
            {
                type: 'create:deploying',
                ingredients: [{ item: 'gtceu:bronze_plate' }, { tag: 'forge:screws/bronze' }],
                results: [{ item: 'gtceu:bronze_plate' }]
            },
            {
                type: 'create:pressing',
                ingredients: [{ item: 'gtceu:bronze_plate' }],
                results: [{ item: 'gtceu:bronze_plate' }]
            }
        ],
        results: [
            { item: 'tconstruct:tinkers_anvil', nbt: '{texture:"alltheores:bronze_block"}' }
        ],
        loops: 1
    }).id('gregification:tinkers/tinkers_anvil')

    allthemods.custom({
        type: 'create:sequenced_assembly',
        ingredient: { item: 'tconstruct:seared_bricks' },
        transitionalItem: { item: 'tconstruct:seared_brick' },
        sequence: [
            {
                type: 'create:deploying',
                ingredients: [{ item: 'tconstruct:seared_brick' }, { item: 'tconstruct:pattern' }],
                results: [{ item: 'tconstruct:seared_brick' }]
            },
            {
                type: 'create:deploying',
                ingredients: [{ item: 'tconstruct:seared_brick' }, { tag: 'forge:plates/steel' }],
                results: [{ item: 'tconstruct:seared_brick' }]
            },
            {
                type: 'create:deploying',
                ingredients: [{ item: 'tconstruct:seared_brick' }, { tag: 'forge:screws/steel' }],
                results: [{ item: 'tconstruct:seared_brick' }]
            },
            {
                type: 'create:pressing',
                ingredients: [{ item: 'tconstruct:seared_brick' }],
                results: [{ item: 'tconstruct:seared_brick' }]
            }
        ],
        results: [
            { item: 'tconstruct:modifier_worktable' }
        ],
        loops: 1
    }).id('gregification:tinkers/modifier_worktable')

    allthemods.custom({
        type: 'create:deploying',
        ingredients: [
            { tag: 'forge:chests/wooden' },
            { tag: 'forge:plates/bronze' }
        ],
        results: [
            { item: 'tconstruct:tinkers_chest' }
        ]
    }).id('gregification:tinkers/tinkers_chest')

    allthemods.custom({
        type: 'create:deploying',
        ingredients: [
            { tag: 'forge:chests/wooden' },
            { item: 'tconstruct:pattern' }
        ],
        results: [
            { item: 'tconstruct:part_chest' }
        ]
    }).id('gregification:tinkers/part_chest')

    allthemods.custom({
        type: 'create:deploying',
        ingredients: [
            { tag: 'forge:chests/wooden' },
            { item: 'tconstruct:seared_bricks' }
        ],
        results: [
            { item: 'tconstruct:cast_chest' }
        ]
    }).id('gregification:tinkers/cast_chest')

    allthemods.recipes.gtceu.electric_blast_furnace('gregification:tinkers/pig_iron')
        .itemInputs('#forge:ingots/iron', 'minecraft:porkchop')
        .inputFluids('#forge:honey 250')
        .circuit(1)
        .itemOutputs('2x tconstruct:pig_iron_ingot')
        .blastFurnaceTemp(mvTemp)
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.electric_blast_furnace('gregification:tinkers/slimesteel')
        .itemInputs('#forge:ingots/iron', '#forge:slimeball/sky', 'tconstruct:seared_brick')
        .circuit(2)
        .itemOutputs('2x tconstruct:slimesteel_ingot')
        .blastFurnaceTemp(mvTemp)
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.electric_blast_furnace('gregification:tinkers/cinderslime')
        .itemInputs('#forge:ingots/gold', '#forge:slimeball/ichor', 'tconstruct:seared_brick')
        .circuit(3)
        .itemOutputs('2x tconstruct:cinderslime_ingot')
        .blastFurnaceTemp(hvTemp)
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.electric_blast_furnace('gregification:tinkers/queens_slime')
        .itemInputs('#forge:ingots/cobalt', '#forge:ingots/gold', 'minecraft:magma_cream')
        .circuit(4)
        .itemOutputs('2x tconstruct:queens_slime_ingot')
        .blastFurnaceTemp(hvTemp)
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.electric_blast_furnace('gregification:tinkers/knightslime')
        .itemInputs('#forge:ingots/cobalt', '#forge:slimeball/ender', '#forge:dusts/obsidian')
        .circuit(5)
        .itemOutputs('2x tconstruct:knightslime_ingot')
        .blastFurnaceTemp(hvTemp)
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.alloy_smelter('gregification:tinkers/pewter')
        .itemInputs('#forge:ingots/iron', '#forge:ingots/lead')
        .itemOutputs('2x eidolon:pewter_ingot')
        .duration(200)
        .EUt(LV)

    allthemods.recipes.gtceu.mixer('gregification:tinkers/nicrosil')
        .itemInputs('5x #forge:dusts/nichrome', '#forge:dusts/silicon')
        .circuit(4)
        .itemOutputs('6x gtceu:nicrosil_dust')
        .duration(hvDuration)
        .EUt(HV)

    const sharedMetals = /molten_(signalum|lumium|enderium|knightmetal|steeleaf|hepatizon|amethyst_bronze|manyullyn|constantan|pewter|nicrosil|refined_obsidian|refined_glowstone)$/
    const matchGregTechIngot = (recipe, key) => {
        let fluid = JSON.parse(recipe.json)[key]
        if (!fluid || !sharedMetals.test(String(fluid.tag || fluid.fluid))) return
        fluid.amount = Math.round(fluid.amount * 1.6)
        if (fluid.unit_size) fluid.unit_size = Math.round(fluid.unit_size * 1.6)
        let change = {}
        change[key] = fluid
        recipe.merge(change)
    }

    allthemods.forEachRecipe({ id: /^tconstruct:/, type: 'tconstruct:casting_table' }, recipe => matchGregTechIngot(recipe, 'fluid'))
    allthemods.forEachRecipe({ id: /^tconstruct:/, type: 'tconstruct:casting_basin' }, recipe => matchGregTechIngot(recipe, 'fluid'))
    allthemods.forEachRecipe({ id: /^tconstruct:/, type: 'tconstruct:material_fluid' }, recipe => matchGregTechIngot(recipe, 'fluid'))
    allthemods.forEachRecipe({ id: /^tconstruct:/, type: 'tconstruct:material_melting' }, recipe => matchGregTechIngot(recipe, 'result'))
    allthemods.forEachRecipe({ id: /^tconstruct:/, type: 'tconstruct:melting' }, recipe => matchGregTechIngot(recipe, 'result'))
    allthemods.forEachRecipe({ id: /^tconstruct:/, type: 'tconstruct:damagable_melting' }, recipe => matchGregTechIngot(recipe, 'result'))
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
