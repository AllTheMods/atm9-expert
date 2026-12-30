// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const addMA = (itemsIn, fluidIn, itemsOut, eu, duration, rID) => {
        const outputID = rID || itemsOut.replace(/[^a-z0-9]/gi, '_');
        let recipe = allthemods.recipes.gtceu.awakening_altar(`allthemods:assembler/${outputID}`)
            .itemInputs(itemsIn)
            .itemOutputs(itemsOut)
            .duration(duration)
            .EUt(eu);
        if (fluidIn) {
            recipe.inputFluids(fluidIn);
        }
    };

    const essences = ['fire', 'water', 'air', 'earth']
    /*
    essences.forEach(essence => {
        let recipe = allthemods.recipes.gtceu.extractor(`gregification:extracting_essence/${essence}`)
            .itemInputs(`#forge:gems/${essence}_essence`)
            .outputFluids(`gtceu:${essence}_essence 10`)
            .duration(300)
            .EUt(MV);        
    });*/


    //const supremiumBee = Item.of('productivebees:spawn_egg_configurable_bee', '{EntityTag:{type:"productivebees:supremium"}}').strongNBT();
    //const awakenedSupremiumBee = Item.of('productivebees:spawn_egg_configurable_bee', '{EntityTag:{type:"productivebees:awakened_supremium"}}').strongNBT();
    const sItems = ['scythe', 'axe', 'boots', 'chestplate', 'bow', 'furnace', 'sword', 'shovel', 'sickle', 'leggings', 'hoe', 'shears', 'fishing_rod', 'crossbow', 'helmet', 'pickaxe', 'upgrade', 'watering_can'];


    let quantity = 32000;
    let quantity2 = 128000;
    sItems.forEach(item => {
        addMA(
            [
                `2x mysticalagriculture:awakened_supremium_gemstone`,
                `2x mysticalagriculture:awakened_supremium_ingot`,
                `mysticalagriculture:supremium_${item}`
            ],
            [
                `#forge:fire_essence ${quantity}`,
                `#forge:water_essence ${quantity}`,
                `#forge:air_essence ${quantity}`,
                `#forge:earth_essence ${quantity}`
            ],
            `mysticalagriculture:awakened_supremium_${item}`,
            IV,
            200
        )
    });

    addMA(
        [
            `4x mysticalagriculture:supremium_essence`,
            `mysticalagriculture:supremium_gemstone`
        ],
        [
            `#forge:fire_essence ${quantity2}`,
            `#forge:water_essence ${quantity2}`,
            `#forge:air_essence ${quantity2}`,
            `#forge:earth_essence ${quantity2}`
        ],
        `mysticalagriculture:awakened_supremium_gemstone`,
        LuV,
        800
    );

    addMA(
        [
            `4x mysticalagriculture:supremium_essence`,
            `mysticalagriculture:supremium_ingot`
        ],
        [
            `#forge:fire_essence ${quantity2}`,
            `#forge:water_essence ${quantity2}`,
            `#forge:air_essence ${quantity2}`,
            `#forge:earth_essence ${quantity2}`
        ],
        `mysticalagriculture:awakened_supremium_ingot`,
        LuV,
        800
    );

    addMA(
        [
            `2x mysticalagriculture:awakened_supremium_gemstone`,
            `2x mysticalagriculture:awakened_supremium_ingot`,
            `mysticalagradditions:supremium_paxel`
        ],
        [
            `#forge:fire_essence ${quantity}`,
            `#forge:water_essence ${quantity}`,
            `#forge:air_essence ${quantity}`,
            `#forge:earth_essence ${quantity}`
        ],
        `mysticalagradditions:awakened_supremium_paxel`,
        IV,
        200
    );

    /*
    addMA(
        [
            supremiumBee,
        ],
        [
            `#forge:fire_essence ${quantity2}`,
            `#forge:water_essence ${quantity2}`,
            `#forge:air_essence ${quantity2}`,
            `#forge:earth_essence ${quantity2}`
        ],
        awakenedSupremiumBee,
        IV,
        200,
        'awakened_supremeium_bee'
    );*/

    addMA(
        [
            '4x mysticalagriculture:cognizant_dust',
            '#forge:storage_blocks/supremium_essence'
        ],
        [
            `#forge:fire_essence ${quantity2}`,
            `#forge:water_essence ${quantity2}`,
            `#forge:air_essence ${quantity2}`,
            `#forge:earth_essence ${quantity2}`
        ],
        'mysticalagriculture:awakened_supremium_block',
        IV,
        200
    );

    addMA(
        [
            '4x mysticalexpansion:divinium_essence',
            '4x #forge:gems/awakened_supremium',
            '16x farmingforblockheads:red_fertilizer',
            '4x #forge:dusts/picolinic_acid',
            '#forge:singularities/source',
            '#forge:singularities/mana_essence',
            '8x #forge:frames/swift_alloy',
            '64x botanypots:terracotta_botany_pot',
            'occultism:cruelty_essence'

        ],
        [
            '#forge:fire_essence 28800',
            '#forge:water_essence 28800',
            '#forge:air_essence 28800',
            '#forge:earth_essence 28800'
        ],
        'mysticalagradditions:creative_essence',
        ZPM,
        2000
    );

    const awakenedBlock = Item.of('allthemodium:unobtainium_vibranium_alloy_block', "{HideFlags:1,display:{Name:'[{\"translate\":\"item.atm9e.awakened_unobtainium_vibranium_alloy_block\",\"italic\":false}]'}}").enchant('unbreaking', 1).toJson()
    addMA(
        [
            '2x #forge:storage_blocks/vibranium',
            '2x #forge:storage_blocks/unobtainium',
            'allthemodium:unobtainium_vibranium_alloy_block'
        ],
        [
            `#forge:fire_essence ${quantity2}`,
            `#forge:water_essence ${quantity2}`,
            `#forge:air_essence ${quantity2}`,
            `#forge:earth_essence ${quantity2}`
        ],
        awakenedBlock,
        IV,
        200,
        'awakened_unobtainium_vibranium_alloy_block'
    );

    addMA(
        [
            '#forge:singularities/fiery',
            '#forge:singularities/steeleaf',
            '#forge:singularities/carminite',
            '#forge:singularities/knightmetal',
        ],
        [
            `#forge:fire_essence ${quantity2}`,
            `#forge:water_essence ${quantity2}`,
            `#forge:air_essence ${quantity2}`,
            `#forge:earth_essence ${quantity2}`
        ],
        'twilightforest:twilight_portal_miniature_structure',
        IV,
        200
    );

    allthemods.shaped(
        'gtceu:seed_fabricator',
        [
            'CPC',
            'PHV',
            'CPC'
        ],
        {
            C: '#gtceu:circuits/hv',
            H: 'gtceu:hv_machine_hull',
            P: '#forge:plates/stainless_steel',
            V: 'mysticalagriculture:infusion_altar'
        }
    )

    allthemods.shaped(
        'gtceu:awakening_altar',
        [
            'IVI',
            'CHC',
            'IPI'
        ],
        {
            C: '#gtceu:circuits/luv',
            H: 'gtceu:luv_machine_hull',
            P: 'gtceu:luv_electric_pump',
            I: '#forge:plates/iridium',
            V: 'mysticalagriculture:awakening_altar'
        }
    )

    let Clostridium = colonyIn('Clostridium');

    allthemods.recipes.gtceu.mixer(`allthemods:gregification/assembler/red_fertilizer_x4`)
        .itemInputs(Clostridium, '#forge:dusts/phosphorus_pentoxide', '#forge:dusts/calcium_nitrate', '#forge:dusts/thallium_sulfate', '#forge:dusts/potassium_carbonate')
        .itemOutputs('4x farmingforblockheads:red_fertilizer')
        .inputFluids('#forge:liquid_fertilizer 1000')
        .duration(120)
        .circuit(1)
        .EUt(HV);

    // better recipe
    allthemods.recipes.gtceu.mixer(`allthemods:gregification/assembler/red_fertilizer_16x`)
        .itemInputs(Clostridium, '#forge:dusts/phosphorus_pentoxide', '#forge:dusts/calcium_nitrate', '#forge:dusts/thallium_sulfate', '#forge:dusts/potash', '#forge:dusts/iron_hydroxide')
        .itemOutputs('16x farmingforblockheads:red_fertilizer')
        .inputFluids('#forge:liquid_fertilizer 1000')
        .duration(120)
        .circuit(2)
        .EUt(EV);

    allthemods.recipes.gtceu.mixer(`allthemods:gregification/assembler/green_fertilizer_x4`)
        .itemInputs(Clostridium, '#forge:dusts/phosphorus_pentoxide', '#forge:dusts/calcium_nitrate', '#forge:dusts/thallium_sulfate', '#forge:dusts/potassium_carbonate')
        .itemOutputs('4x farmingforblockheads:green_fertilizer')
        .inputFluids('#forge:liquid_fertilizer 1000')
        .duration(120)
        .circuit(3)
        .EUt(HV);

    // better recipe
    allthemods.recipes.gtceu.mixer(`allthemods:gregification/assembler/green_fertilizer_16x`)
        .itemInputs(Clostridium, '#forge:dusts/phosphorus_pentoxide', '#forge:dusts/calcium_nitrate', '#forge:dusts/thallium_sulfate', '#forge:dusts/potash', '#forge:dusts/iron_hydroxide')
        .itemOutputs('16x farmingforblockheads:green_fertilizer')
        .inputFluids('#forge:liquid_fertilizer 1000')
        .duration(120)
        .circuit(4)
        .EUt(EV);

    //esences
    essences.forEach(essence => {
        allthemods.recipes.gtceu.macerator(`gregification:${essence}_shard_to_shard`)
            .itemInputs(`#elementalcraft:shards/${essence}`)
            .itemOutputs(`mysticalagriculture:${essence}_essence`)
            .duration(120)
            .EUt(LV);
    });


    allthemods.recipes.gtceu.electric_blast_furnace('gregification:prosperity_ingot_smelting')
        .itemInputs('#forge:ingots/umbral_steel')
        .inputFluids('#forge:prosperity 576')
        .itemOutputs('mysticalagriculture:prosperity_ingot')
        .duration(800)
        .EUt(LV)
        .blastFurnaceTemp(COIL_TEMPS.CUPRONICKEL);

    allthemods.recipes.gtceu.electric_blast_furnace('gregification:soulium_ingot_smelting')
        .itemInputs('#forge:ingots/soularium')
        .inputFluids('#forge:soulium 576')
        .itemOutputs('mysticalagriculture:soulium_ingot')
        .duration(800)
        .EUt(LV)
        .blastFurnaceTemp(COIL_TEMPS.CUPRONICKEL);

    const baseGemDuration = 800;
    const baseGemEut = HV;

    const implosionExplosives = [
        { id: 'tnt', input: '4x minecraft:tnt' },
        { id: 'dynamite', input: '2x gtceu:dynamite' },
        { id: 'industrial_tnt', input: '1x gtceu:industrial_tnt' },
        { id: 'powderbarrel', input: '8x gtceu:powderbarrel' }
    ];

    implosionExplosives.forEach(explosive => {
        allthemods.recipes.gtceu.implosion_compressor(`gregification:prosperity_gemstone_implosion_${explosive.id}`)
            .itemInputs('4x mysticalagriculture:prosperity_shard', '#forge:gems/mana_diamond', explosive.input)
            .itemOutputs('mysticalagriculture:prosperity_gemstone')
            .duration(baseGemDuration)
            .EUt(baseGemEut);

        allthemods.recipes.gtceu.implosion_compressor(`gregification:soulium_gemstone_implosion_${explosive.id}`)
            .itemInputs('mysticalagriculture:prosperity_gemstone', '2x #forge:dusts/soulium', explosive.input)
            .itemOutputs('mysticalagriculture:soulium_gemstone')
            .duration(baseGemDuration)
            .EUt(baseGemEut);
    });

    const ladderDuration = 1200;
    const ladderSouliumDuration = 800;
    const ladderEssenceCount = 4;
    const ladderSouliumFluid = 288;

    const mysticalLadder = [
        { name: 'inferium',   tier: MV,  coil: COIL_TEMPS.CUPRONICKEL, essence: 'mysticalagriculture:inferium_essence',   ingot: 'mysticalagriculture:inferium_ingot',   gem: 'mysticalagriculture:inferium_gemstone',   coal: 'mysticalagradditions:inferium_coal' },
        { name: 'prudentium', tier: HV,  coil: COIL_TEMPS.KANTHAL,     essence: 'mysticalagriculture:prudentium_essence', ingot: 'mysticalagriculture:prudentium_ingot', gem: 'mysticalagriculture:prudentium_gemstone', coal: 'mysticalagradditions:prudentium_coal' },
        { name: 'tertium',    tier: EV,  coil: COIL_TEMPS.NICHROME,    essence: 'mysticalagriculture:tertium_essence',    ingot: 'mysticalagriculture:tertium_ingot',    gem: 'mysticalagriculture:tertium_gemstone',    coal: 'mysticalagradditions:tertium_coal' },
        { name: 'imperium',   tier: IV,  coil: COIL_TEMPS.RTM,         essence: 'mysticalagriculture:imperium_essence',   ingot: 'mysticalagriculture:imperium_ingot',   gem: 'mysticalagriculture:imperium_gemstone',   coal: 'mysticalagradditions:imperium_coal' },
        { name: 'supremium',  tier: LuV, coil: COIL_TEMPS.HSS_G,       essence: 'mysticalagriculture:supremium_essence',  ingot: 'mysticalagriculture:supremium_ingot',  gem: 'mysticalagriculture:supremium_gemstone',  coal: 'mysticalagradditions:supremium_coal' },
        { name: 'insanium',   tier: ZPM, coil: COIL_TEMPS.NAQUADAH,    essence: 'mysticalagradditions:insanium_essence',  ingot: 'mysticalagradditions:insanium_ingot',  gem: 'mysticalagradditions:insanium_gemstone',  coal: 'mysticalagradditions:insanium_coal' },
        { name: 'divinium',   tier: UV,  coil: COIL_TEMPS.TRINIUM,     essence: 'mysticalexpansion:divinium_essence',     ingot: 'mysticalexpansion:divinium_ingot',     gem: 'mysticalexpansion:divinium_gemstone',     coal: 'mysticalexpansion:divinium_coal' },
        { name: 'etherium',   tier: UHV, coil: COIL_TEMPS.TRITANIUM,   essence: 'mysticalexpansion:etherium_essence',     ingot: 'mysticalexpansion:etherium_ingot',     gem: 'mysticalexpansion:etherium_gemstone',     coal: 'mysticalexpansion:etherium_coal' },
        { name: 'extremium',  tier: UEV, coil: COIL_TEMPS.DRACONIUM,   essence: 'mysticalexpansion:extremium_essence',    ingot: 'mysticalexpansion:extremium_ingot',    gem: 'mysticalexpansion:extremium_gemstone',    coal: 'mysticalexpansion:extremium_coal' }
    ];

    mysticalLadder.forEach((entry, index) => {
        let essence = `${ladderEssenceCount}x ${entry.essence}`;
        let baseGem = index === 0 ? 'mysticalagriculture:prosperity_gemstone' : mysticalLadder[index - 1].gem;
        let baseIngot = index === 0 ? 'mysticalagriculture:prosperity_ingot' : mysticalLadder[index - 1].ingot;

        allthemods.recipes.gtceu.electric_blast_furnace(`gregification:mystical_ladder/${entry.name}_ingot`)
            .itemInputs(baseIngot, essence)
            .itemOutputs(entry.ingot)
            .duration(ladderDuration)
            .EUt(entry.tier)
            .circuit(1)
            .blastFurnaceTemp(entry.coil);

        allthemods.recipes.gtceu.electric_blast_furnace(`gregification:mystical_ladder/${entry.name}_ingot_soulium`)
            .itemInputs(baseIngot, essence)
            .inputFluids(`#forge:soulium ${ladderSouliumFluid}`)
            .itemOutputs(entry.ingot)
            .duration(ladderSouliumDuration)
            .EUt(entry.tier)
            .circuit(2)
            .blastFurnaceTemp(entry.coil);

        implosionExplosives.forEach(explosive => {
            allthemods.recipes.gtceu.implosion_compressor(`gregification:mystical_ladder/${entry.name}_gemstone_${explosive.id}`)
                .itemInputs(baseGem, essence, explosive.input)
                .itemOutputs(entry.gem)
                .duration(ladderDuration)
                .EUt(entry.tier);
        });

    });

    const seedBaseDuration = 200;
    const seedBaseEut = MV;

    allthemods.recipes.gtceu.chemical_reactor('gregification:prosperity_seed_base_reaction')
        .itemInputs('#forge:seeds', '4x gtceu:fertilizer')
        .inputFluids('#forge:prosperity 576')
        .itemOutputs('mysticalagriculture:prosperity_seed_base')
        .duration(seedBaseDuration)
        .EUt(seedBaseEut);

    allthemods.recipes.gtceu.chemical_reactor('gregification:soulium_seed_base_reaction')
        .itemInputs('#forge:seeds', '4x gtceu:fertilizer')
        .inputFluids('#forge:soulium 576')
        .itemOutputs('mysticalagriculture:soulium_seed_base')
        .duration(seedBaseDuration)
        .EUt(seedBaseEut);

    allthemods.shaped('mysticalagriculture:infusion_altar', [
        'GCG',
        ' S ',
        'SSS'
    ], {
        S: '#forge:plates/manasteel',
        C: 'minecraft:red_wool',
        G: '#forge:plates/gold'
    }).id('gregification:mysticalagriculture/infusion_altar');

    allthemods.shaped('mysticalagriculture:infusion_pedestal', [
        'GCG',
        ' S ',
        ' S '
    ], {
        S: '#forge:plates/manasteel',
        C: 'minecraft:red_wool',
        G: '#forge:plates/gold'
    }).id('gregification:mysticalagriculture/infusion_pedestal');

    allthemods.shaped('mysticalagriculture:awakening_altar', [
        'GCG',
        ' S ',
        'SSS'
    ], {
        S: '#forge:plates/hellforged',
        C: 'minecraft:orange_wool',
        G: '#forge:plates/gold'
    }).id('gregification:mysticalagriculture/awakening_altar');

    allthemods.shaped('mysticalagriculture:awakening_pedestal', [
        'GCG',
        ' S ',
        ' S '
    ], {
        S: '#forge:plates/hellforged',
        C: 'minecraft:orange_wool',
        G: '#forge:plates/gold'
    }).id('gregification:mysticalagriculture/awakening_pedestal');

    allthemods.shaped('mysticalagriculture:machine_frame', [
        'IRI',
        'RSR',
        'IRI'
    ], {
        I: '#forge:plates/steel',
        R: '#forge:plates/redstone',
        S: 'gtceu:lv_machine_casing'
    }).id('gregification:mysticalagriculture/machine_frame');

    allthemods.shaped('mysticalagriculture:harvester', [
        'ISI',
        'HBH',
        'ISI'
    ], {
        I: '#forge:plates/aluminum',
        S: '#forge:plates/soulium',
        H: '#mysticalagriculture:diamond_scythes',
        B: 'mysticalagriculture:machine_frame'
    }).id('gregification:mysticalagriculture/harvester');

    allthemods.shaped('mysticalagriculture:soulium_spawner', [
        'ISI',
        'WBW',
        'ISI'
    ], {
        I: '#forge:plates/aluminum',
        S: '#forge:plates/soulium',
        W: 'minecraft:wither_skeleton_skull',
        B: 'mysticalagriculture:machine_frame'
    }).id('gregification:mysticalagriculture/soulium_spawner');

    allthemods.shaped('mysticalagriculture:seed_reprocessor', [
        'ISI',
        'HBH',
        'ISI'
    ], {
        I: '#forge:plates/aluminum',
        S: '#forge:plates/soulium',
        H: 'gtceu:diamond_grinding_head',
        B: 'mysticalagriculture:machine_frame'
    }).id('gregification:mysticalagriculture/seed_reprocessor');

    allthemods.shaped('mysticalagriculture:enchanter', [
        ' E ',
        ' I ',
        'SSS'
    ], {
        E: 'minecraft:enchanting_table',
        S: '#forge:plates/soularium',
        I: '#forge:plates/soulium'
    }).id('gregification:mysticalagriculture/enchanter');

    allthemods.shaped('3x mysticalagriculture:inferium_growth_accelerator', [
        'ESE',
        'SDS',
        'ESE'
    ], {
        E: 'mysticalagriculture:inferium_essence',
        S: '#forge:plates/aluminum',
        D: 'mysticalagriculture:inferium_gemstone'
    }).id('gregification:mysticalagriculture/inferium_growth_accelerator');

    allthemods.shaped('3x mysticalagriculture:prudentium_growth_accelerator', [
        'ESE',
        'SDS',
        'ESE'
    ], {
        E: 'mysticalagriculture:prudentium_essence',
        S: '#forge:plates/stainless_steel',
        D: 'mysticalagriculture:prudentium_gemstone'
    }).id('gregification:mysticalagriculture/prudentium_growth_accelerator');

    allthemods.shaped('3x mysticalagriculture:tertium_growth_accelerator', [
        'ESE',
        'SDS',
        'ESE'
    ], {
        E: 'mysticalagriculture:tertium_essence',
        S: '#forge:plates/titanium',
        D: 'mysticalagriculture:tertium_gemstone'
    }).id('gregification:mysticalagriculture/tertium_growth_accelerator');

    allthemods.shaped('3x mysticalagriculture:imperium_growth_accelerator', [
        'ESE',
        'SDS',
        'ESE'
    ], {
        E: 'mysticalagriculture:imperium_essence',
        S: '#forge:plates/tungsten_steel',
        D: 'mysticalagriculture:imperium_gemstone'
    }).id('gregification:mysticalagriculture/imperium_growth_accelerator');

    allthemods.shaped('3x mysticalagriculture:supremium_growth_accelerator', [
        'ESE',
        'SDS',
        'ESE'
    ], {
        E: 'mysticalagriculture:supremium_essence',
        S: '#forge:plates/rhodium_plated_palladium',
        D: 'mysticalagriculture:supremium_gemstone'
    }).id('gregification:mysticalagriculture/supremium_growth_accelerator');
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.