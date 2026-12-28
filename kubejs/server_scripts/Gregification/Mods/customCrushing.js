// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.custom({
        type: 'create:crushing',
        ingredients: [
            { item: 'draconicevolution:draconium_ingot' }
        ],
        results: [
            { item: 'draconicevolution:draconium_dust' }
        ],
        processingTime: 300
    }).id('allthemods:create/crushing/draconium_dust');

    allthemods.custom({
        type: 'thermal:pulverizer',
        ingredient: { item: 'draconicevolution:draconium_ingot' },
        result: [
            { item: 'draconicevolution:draconium_dust' }
        ],
        experience: 0.1
    }).id('allthemods:thermal/pulverizing/draconium_dust');

    allthemods.custom({
        type: 'occultism:crushing',
        ingredient: { item: 'draconicevolution:draconium_ingot' },
        result: { item: 'draconicevolution:draconium_dust' },
        crushing_time: 200,
        ignore_crushing_multiplier: true
    }).id('allthemods:occultism/crushing/draconium_dust');

    allthemods.custom({
        type: 'immersiveengineering:crusher',
        energy: 3200,
        input: { item: 'draconicevolution:draconium_ingot' },
        result: { item: 'draconicevolution:draconium_dust', count: 1 },
        secondaries: []
    }).id('allthemods:immersive/crushing/draconium_dust');

    allthemods.custom({
        type: 'mekanism:crushing',
        input: {
            ingredient: { item: 'draconicevolution:draconium_ingot' }
        },
        output: { item: 'draconicevolution:draconium_dust' }
    }).id('allthemods:mekanism/crushing/draconium_dust');

    allthemods.custom({
        type: 'create:crushing',
        ingredients: [
            { item: 'draconicevolution:awakened_draconium_ingot' }
        ],
        results: [
            { item: 'draconicevolution:awakened_draconium_dust' }
        ],
        processingTime: 300
    }).id('allthemods:create/crushing/awakened_draconium_dust');

    allthemods.custom({
        type: 'thermal:pulverizer',
        ingredient: { item: 'draconicevolution:awakened_draconium_ingot' },
        result: [
            { item: 'draconicevolution:awakened_draconium_dust' }
        ],
        experience: 0.1
    }).id('allthemods:thermal/pulverizing/awakened_draconium_dust');

    allthemods.custom({
        type: 'occultism:crushing',
        ingredient: { item: 'draconicevolution:awakened_draconium_ingot' },
        result: { item: 'draconicevolution:awakened_draconium_dust' },
        crushing_time: 200,
        ignore_crushing_multiplier: true
    }).id('allthemods:occultism/crushing/awakened_draconium_dust');

    allthemods.custom({
        type: 'immersiveengineering:crusher',
        energy: 3200,
        input: { item: 'draconicevolution:awakened_draconium_ingot' },
        result: { item: 'draconicevolution:awakened_draconium_dust', count: 1 },
        secondaries: []
    }).id('allthemods:immersive/crushing/awakened_draconium_dust');

    allthemods.custom({
        type: 'mekanism:crushing',
        input: {
            ingredient: { item: 'draconicevolution:awakened_draconium_ingot' }
        },
        output: { item: 'draconicevolution:awakened_draconium_dust' }
    }).id('allthemods:mekanism/crushing/awakened_draconium_dust');

    allthemods.custom({
        type: 'create:crushing',
        ingredients: [
            { item: 'evilcraft:dark_gem' }
        ],
        results: [
            { item: 'evilcraft:dark_gem_crushed' }
        ],
        processingTime: 100
    }).id('allthemods:create/evilcraft_dark_gem_crushed');

    allthemods.custom({
        type: 'thermal:pulverizer',
        ingredient: { item: 'evilcraft:dark_gem' },
        result: [
            { item: 'evilcraft:dark_gem_crushed' }
        ],
        experience: 0.1
    }).id('allthemods:thermal/evilcraft_dark_gem_crushed');

    allthemods.custom({
        type: 'occultism:crushing',
        ingredient: { item: 'evilcraft:dark_gem' },
        result: { item: 'evilcraft:dark_gem_crushed' },
        crushing_time: 100,
        ignore_crushing_multiplier: true
    }).id('allthemods:occultcrushing/dark_gem_crushed');

    allthemods.custom({
        type: 'immersiveengineering:crusher',
        energy: 3200,
        input: { item: 'evilcraft:dark_gem' },
        result: { item: 'evilcraft:dark_gem_crushed', count: 1 },
        secondaries: []
    }).id('allthemods:immersiveengineering/evilcraft_dark_gem_crushed');

    allthemods.custom({
        type: 'mekanism:crushing',
        input: {
            ingredient: { item: 'evilcraft:dark_gem' }
        },
        output: { item: 'evilcraft:dark_gem_crushed' }
    }).id('allthemods:mekanism/evilcraft_dark_gem_crushed');
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
