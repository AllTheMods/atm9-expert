// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const [ ULV, LV, MV, HV, EV, IV, LuV, ZPM, UV, UHV, UEV, UIV, UXV, OpV, MAX ] = GTValues.VA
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

    const essences = ['fire','water','air', 'earth']
    /*
    essences.forEach(essence => {
        let recipe = allthemods.recipes.gtceu.extractor(`gregification:extracting_essence/${essence}`)
            .itemInputs(`#forge:gems/${essence}_essence`)
            .outputFluids(`gtceu:${essence}_essence 10`)
            .duration(300)
            .EUt(MV);        
    });*/
    

    const supremiumBee = Item.of('productivebees:spawn_egg_configurable_bee', '{EntityTag:{type:"productivebees:supremium"}}').strongNBT();
    const awakenedSupremiumBee = Item.of('productivebees:spawn_egg_configurable_bee', '{EntityTag:{type:"productivebees:awakened_supremium"}}').strongNBT();
    const sItems = ['scythe', 'axe', 'boots', 'chestplate', 'bow', 'furnace', 'sword', 'shovel', 'sickle', 'leggings', 'hoe', 'shears', 'fishing_rod', 'crossbow', 'helmet', 'pickaxe', 'upgrade'];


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
    );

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
        LuV,
        2000
    );

    const awakenedBlock = Item.of('allthemodium:unobtainium_vibranium_alloy_block', "{HideFlags:1,display:{Name:'[{\"text\":\"Awakened Unobtainium-Vibranium Alloy Block\",\"italic\":false}]'}}").enchant('unbreaking', 1).toJson()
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

    const colonyIn = (nbt, n) => Item.of('gtceu:bacteria_colony_dust', `{bacteriaSpecies:"${nbt}"}`).weakNBT().withCount(n || 1);
    let  Clostridium = colonyIn('Clostridium');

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
    
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.