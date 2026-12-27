// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    // --- Helper Function ---
    const bendPlate = (input, output, customID) => {
        let id = customID ? `gregification:mechanical_press/${customID}` : `gregification:mechanical_press/${output.split(':')[1]}_plate`;
        allthemods.custom({
            type: 'create:pressing',
            ingredients: [
                { tag: input } // Input
            ],
            results: [
                { item: output } // Output
            ]
        }).id(id)
    }

    allthemods.shaped('create:copper_valve_handle', [
        'PRP',
        'SBS'
    ], {
        P: '#forge:plates/copper',
        R: '#forge:rings/steel',
        S: '#forge:screws/brass',
        B: '#forge:rods/brass'
    }).id('gregification:create/copper_valve_handle')

    bendPlate('forge:ingots/tin_alloy', 'gtceu:tin_alloy_plate')
    bendPlate('forge:ingots/wrought_iron', 'gtceu:wrought_iron_plate')


    const crushDust = (input, output, customID) => {
        const id = customID
            ? `gregification:crushing/${customID}`
            : `gregification:crushing/${output.split(':')[1]}`;
        allthemods.custom({
            type: 'create:crushing',
            ingredients: [{ tag: input }],
            processingTime: 250,
            results: [
                { item: output }
            ]
        }).id(id);
    };

    allthemods.custom({
        type: 'create:mixing',
        ingredients: [
            { tag: 'forge:dusts/andesite' },
            { tag: 'forge:dusts/andesite' },
            { tag: 'forge:dusts/andesite' },
            { tag: 'forge:dusts/andesite' },
            { tag: 'forge:dusts/iron' },
            { tag: 'forge:dusts/iron' },
            { tag: 'forge:dusts/iron' },
            { tag: 'forge:dusts/iron' }
        ],
        results: [
            { item: 'gtceu:andesite_alloy_dust', count: 4 }
        ]
    }).id('gregification:mixing/andesite_alloy_dust_iron')

    allthemods.custom({
        type: 'create:mixing',
        ingredients: [
            { tag: 'forge:dusts/andesite' },
            { tag: 'forge:dusts/andesite' },
            { tag: 'forge:dusts/andesite' },
            { tag: 'forge:dusts/andesite' },
            { tag: 'forge:dusts/zinc' },
            { tag: 'forge:dusts/zinc' },
            { tag: 'forge:dusts/zinc' },
            { tag: 'forge:dusts/zinc' }
        ],
        results: [
            { item: 'gtceu:andesite_alloy_dust', count: 4 }
        ]
    }).id('gregification:mixing/andesite_alloy_dust_zinc')



    const baseMetals = [
        { dust: 'alltheores:iron_dust', ingot: 'forge:ingots/iron' },
        { dust: 'alltheores:gold_dust', ingot: 'forge:ingots/gold' },
        { dust: 'alltheores:copper_dust', ingot: 'forge:ingots/copper' },
        { dust: 'alltheores:tin_dust', ingot: 'forge:ingots/tin' },
        { dust: 'alltheores:lead_dust', ingot: 'forge:ingots/lead' },
        { dust: 'alltheores:silver_dust', ingot: 'forge:ingots/silver' },
        { dust: 'alltheores:nickel_dust', ingot: 'forge:ingots/nickel' },
        { dust: 'alltheores:aluminum_dust', ingot: 'forge:ingots/aluminum' },
        { dust: 'alltheores:zinc_dust', ingot: 'forge:ingots/zinc' },
        { dust: 'alltheores:bronze_dust', ingot: 'forge:ingots/bronze' },
        { dust: 'alltheores:brass_dust', ingot: 'forge:ingots/brass' },
        { dust: 'alltheores:invar_dust', ingot: 'forge:ingots/invar' },
        { dust: 'alltheores:electrum_dust', ingot: 'forge:ingots/electrum' },
        { dust: 'alltheores:constantan_dust', ingot: 'forge:ingots/constantan' },
        { dust: 'alltheores:steel_dust', ingot: 'forge:ingots/steel' },
        { dust: 'alltheores:lumium_dust', ingot: 'forge:ingots/lumium' },
        { dust: 'alltheores:signalum_dust', ingot: 'forge:ingots/signalum' },
        { dust: 'alltheores:enderium_dust', ingot: 'forge:ingots/enderium' },
        { dust: 'alltheores:uranium_dust', ingot: 'forge:ingots/uranium' }
    ];

    baseMetals.forEach(metal => {
        crushDust(metal.ingot, metal.dust);
    });



    //without this recipe, you have to use steam age gt to get to andesite alloy, not sure if I should add it or not
    /*allthemods.shapeless('gtceu:andesite_dust', ['#forge:tools/mortars', 'minecraft:andesite'])
        .damageIngredient('#forge:tools/mortars')
        .id('gregification:andesite_dust_from_mortar')*/


    allthemods.recipes.gtceu.assembler('gregification:crafting/steam_engine')
        .itemInputs('gtceu:mv_machine_hull', 'gtceu:mv_electric_pump', '2x #gtceu:circuits/mv', 'create:copper_casing', '4x forbidden_arcanus:spawner_scrap')
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('create:steam_engine')
        .duration(600)
        .EUt(MV);

    allthemods.shaped('create:empty_blaze_burner',
        [
            'sps',
            'pSp',
            'sns'
        ],
        {
            s: '#forge:screws/steel',
            p: '#forge:double_plates/steel',
            S: '#gtceu:tools/crafting_screwdrivers',
            n: 'minecraft:netherrack'
        }
    ).id('gregification:create/empty_blaze_burner')

    allthemods.shapeless('2x gtceu:andesite_alloy_dust', ['4x #forge:dusts/andesite', '4x #forge:dusts/zinc']).id('gregification:andesite_alloy_dust');

    allthemods.shaped('create:mechanical_drill',
        [
            'PCP',
            'PHP',
            'PDP'
        ],
        {
            H: 'gtceu:mv_machine_hull',
            P: '#forge:plates/aluminum',
            C: 'create:andesite_casing',
            D: 'gtceu:vanadium_steel_drill_head'
        }
    ).id('gregification:create/mechanical_drill');

    allthemods.custom({
        type: 'create:mixing',
        ingredients: [
            { tag: 'forge:dusts/charcoal' },
            { tag: 'forge:dusts/gunpowder' },
            { tag: 'forge:dusts/niter' },
            { item: 'minecraft:glass_bottle' }
        ],
        results: [
            { item: 'minecraft:fire_charge', count: 1 }
        ]
    }).id('gregification:mixing/fire_charge');

    allthemods.custom({
        type: 'create:mixing',
        ingredients: [
            { tag: 'forge:dusts/magma_cream' },
            { fluid: 'minecraft:lava', amount: 1000 }
        ],
        results: [
            { item: 'minecraft:magma_cream' }
        ]
    }).id('gregification:mixing/magma_cream');

    allthemods.custom({
        type: 'create:mixing',
        ingredients: [
            { tag: 'forge:dusts/flour' },
            { tag: 'forge:dusts/flour' },
            { tag: 'forge:dusts/ash' },
            { tag: 'forge:dusts/sulfur' },
            { tag: 'forge:dusts/redstone' }
        ],
        results: [{ item: 'create:cinder_flour', count: 2 }]
    }).id('gregification:create/cinder_flour_from_flour');

    allthemods.recipes.gtceu.mixer('gregification:create/cinder_flour_from_flour')
        .itemInputs([
            '2x #forge:dusts/flour',
            '#forge:dusts/ash',
            '#forge:dusts/sulfur',
            '#forge:dusts/redstone'
        ])
        .itemOutputs('2x create:cinder_flour')
        .circuit(1)
        .duration(200)
        .EUt(LV)

    allthemods.recipes.gtceu.mixer('gregification:create/blaze_cake_base')
        .itemInputs([
            '#forge:eggs',
            'minecraft:sugar',
            'create:cinder_flour'
        ])
        .itemOutputs('create:blaze_cake_base')
        .circuit(2)
        .duration(200)
        .EUt(LV)

    allthemods.recipes.gtceu.canner('gregification:create/blaze_cake')
        .itemInputs('create:blaze_cake_base')
        .inputFluids('#forge:lava 250')
        .itemOutputs('create:blaze_cake')
        .duration(100)
        .EUt(LV)

    allthemods.custom({
        type: 'create:milling',
        ingredients: [{ item: 'minecraft:rotten_flesh' }],
        processingTime: 250,
        results: [{ item: 'gtceu:rotten_flesh_dust' }]
    }).id('gregification:milling/rotten_flesh_dust');

    allthemods.custom({
        type: 'create:mixing',
        ingredients: [
            { item: 'minecraft:sand' },
            { tag: 'forge:dusts/rotten_flesh' },
            { item: 'minecraft:bone_meal' },
            { fluid: 'minecraft:water', amount: 1000 }
        ],
        results: [{ item: 'minecraft:soul_sand' }]
    }).id('gregification:mixing/soul_sand');
    //create:belt_connector
    allthemods.shaped('create:belt_connector',
        [
            '   ',
            'RRR',
            'RRR'
        ],
        {
            R: 'gtceu:rubber_plate'
        }
    ).id('gregification:create/belt_rubber');

    allthemods.shaped('2x create:belt_connector',
        [
            '   ',
            'RRR',
            'RRR'
        ],
        {
            R: 'gtceu:silicone_rubber_plate'
        }
    ).id('gregification:create/belt_silicone_rubber');

    allthemods.shaped('4x create:belt_connector',
        [
            '   ',
            'RRR',
            'RRR'
        ],
        {
            R: 'gtceu:styrene_butadiene_rubber_plate'
        }
    ).id('gregification:create/belt_styrene_butadiene_rubber');

    allthemods.smelting('alltheores:platinum_ingot', 'create:crushed_raw_platinum').xp(0.1).id('create:smelting/platinum_ingot_from_crushed');

    allthemods.blasting('alltheores:platinum_ingot', 'create:crushed_raw_platinum').xp(0.1).id('create:blasting/platinum_ingot_from_crushed');

    allthemods.custom({
        type: 'create:splashing',
        ingredients: [
            { item: 'create:crushed_raw_platinum' }
        ],
        results: [
            { item: 'alltheores:platinum_nugget', count: 9 }
        ]
    }).id('create:splashing/crushed_raw_platinum');

    allthemods.shaped('8x create:shaft', [
        ' A ',
        'SIS',
        ' A '
    ], {
        A: 'create:andesite_alloy',
        S: '#forge:rods/wooden',
        I: '#forge:plates/iron'
    }).id('gregification:create/shaft')

    allthemods.shapeless('create:cogwheel', [
        'create:shaft',
        'gtceu:wood_gear'
    ]).id('gregification:create/cogwheel')

    allthemods.shaped('create:large_cogwheel', [
        'PGP',
        'PCP'
    ], {
        P: '#minecraft:planks',
        G: 'gtceu:wood_gear',
        C: 'create:cogwheel'
    }).id('gregification:create/large_cogwheel')

    allthemods.shapeless('create:clutch', [
        'create:andesite_casing',
        'create:shaft',
        '#forge:dusts/redstone',
        'minecraft:leather'
    ]).id('gregification:create/clutch')

    allthemods.shapeless('create:gearshift', [
        'create:andesite_casing',
        'create:cogwheel',
        '#forge:dusts/redstone',
        '#forge:rods/wooden'
    ]).id('gregification:create/gearshift')

    allthemods.shapeless('create:encased_chain_drive', [
        'create:andesite_casing',
        '3x minecraft:chain'
    ]).id('gregification:create/encased_chain_drive')

    allthemods.custom({
        type: 'create:pressing',
        ingredients: [
            { tag: 'minecraft:planks' }
        ],
        results: [
            { item: 'gtceu:wood_plate' }
        ]
    }).id('gregification:mechanical_press/wood_plate')
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
