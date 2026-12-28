// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const stage1 = '#forge:water_stage_1'
    const stage2 = '#forge:water_stage_2'
    const stage3 = '#forge:water_stage_3'
    const stage4 = '#forge:water_stage_4'

    const stages = [
        { water: stage1, n: 1 },
        { water: stage2, n: 2 },
        { water: stage3, n: 3 },
        { water: stage4, n: 4 }
    ];

    const CATALYST_ITEM_IDS = {
        'botania:alchemy_catalyst': 'botania:alchemy_catalyst',
        'botania:conjuration_catalyst': 'botania:conjuration_catalyst'
    };

    stages.forEach(s => {
        allthemods.recipes.gtceu.mana_converter(`eu_to_source_${s.n}`)
            .inputFluids(`${s.water} 200`)
            .outputFluids(`gtceu:source ${200 * s.n}`)
            .addData('ebf_temp', 3600)
            .circuit(2)
            .duration(100)
            .EUt(MV);

        allthemods.recipes.gtceu.mana_converter(`eu_to_liquid_mana_${s.n}`)
            .inputFluids(`${s.water} 1280`)
            .outputFluids(`gtceu:mana_essence ${1280 * s.n}`)
            .addData('ebf_temp', 3600)
            .circuit(1)
            .duration(100)
            .EUt(MV);

        allthemods.recipes.gtceu.mana_burner(`lava_to_liquid_mana_${s.n}`)
            .inputFluids('#forge:lava 1000')
            .inputFluids(`${s.water} 320`)
            .outputFluids(`gtceu:mana_essence ${320 * s.n}`)
            .addData('ebf_temp', 3600)
            .circuit(1)
            .duration(400);

        allthemods.recipes.gtceu.mana_burner(`lava_to_source_${s.n}`)
            .inputFluids('#forge:lava 1000')
            .inputFluids(`${s.water} 50`)
            .outputFluids(`gtceu:source ${50 * s.n}`)
            .addData('ebf_temp', 3600)
            .circuit(2)
            .duration(400);

        allthemods.recipes.gtceu.mana_burner(`coal_to_liquid_mana_${s.n}`)
            .itemInputs('#minecraft:coals')
            .inputFluids(`${s.water} 1200`)
            .outputFluids(`gtceu:mana_essence ${1200 * s.n}`)
            .addData('ebf_temp', 3600)
            .circuit(1)
            .duration(1600);

        allthemods.recipes.gtceu.mana_burner(`coal_to_source_${s.n}`)
            .itemInputs('#minecraft:coals')
            .inputFluids(`${s.water} 200`)
            .outputFluids(`gtceu:source ${200 * s.n}`)
            .addData('ebf_temp', 3600)
            .circuit(2)
            .duration(1600);

        allthemods.recipes.gtceu.mana_burner(`cake_to_liquid_mana_${s.n}`)
            .itemInputs('minecraft:cake')
            .inputFluids(`${s.water} 10800`)
            .outputFluids(`gtceu:mana_essence ${10800 * s.n}`)
            .addData('ebf_temp', 3600)
            .circuit(1)
            .duration(14400);

        allthemods.recipes.gtceu.mana_burner(`cake_to_source_${s.n}`)
            .itemInputs('minecraft:cake')
            .inputFluids(`${s.water} 1800`)
            .outputFluids(`gtceu:source ${1800 * s.n}`)
            .addData('ebf_temp', 3600)
            .circuit(2)
            .duration(14400);
    });




    allthemods.recipes.gtceu.mana_converter('mana_to_portal_fluid')
        .inputFluids('#forge:mana 1000')
        .outputFluids('gtceu:alfheim_portal_fluid 1000')
        .addData('ebf_temp', 3600)
        .duration(100)
        .EUt(MV);

    const petalDuration = 300;
    const runicDuration = 600;
    const infusionDuration = 1200;

    const petalVoltage = MV;
    const runicVoltage = EV;
    const infusionVoltage = IV;

    const readStack = obj => {
        if (!obj) return 'minecraft:air';
        let id = obj.item || obj;
        let count = obj.count || 1;
        if (obj.nbt) {
            let nbtString = typeof obj.nbt === 'string' ? obj.nbt : JSON.stringify(obj.nbt);
            return Item.of(id, count, nbtString).strongNBT();
        }
        return count > 1 ? `${count}x ${id}` : id;
    };

    const readIngredient = ing => {
        let actual = ing.ingredient || ing;
        if (actual.tag) return '#' + actual.tag;
        if (actual.item && actual.nbt) {
            let nbtString = typeof actual.nbt === 'string' ? actual.nbt : JSON.stringify(actual.nbt);
            return Item.of(actual.item, nbtString).strongNBT();
        }
        if (actual.item) return actual.item;
        return null;
    };

    //petal apothecary
    /*allthemods.forEachRecipe({ type: 'botania:petal_apothecary' }, rawRecipe => {
        let recipe = JSON.parse(rawRecipe.json);

        let inputItems = recipe.ingredients.map(ingredient => {
            if (ingredient.item) {
                return ingredient.item;
            } else if (ingredient.tag) {
                return '#' + ingredient.tag;
            }
            return null;
        }).filter(item => item != null);

        let outputItem = recipe.output.item;

        let hasBee = inputItems.some(input => {
            let cleanInput = input.startsWith('#') ? input.substring(1) : input;
            return cleanInput.includes('bee');
        }) || outputItem.includes('bee');

        if (hasBee) return;

        inputItems.push('#forge:seeds');

        let safeID = rawRecipe.getId().toString().replace(/[^a-z0-9]/gi, '_');
        allthemods.recipes.gtceu.petal_apothecary(safeID)
            .itemInputs(inputItems)
            .itemOutputs(outputItem)
            .inputFluids(`${stage1} 1000`)
            .duration(petalDuration)
            .EUt(petalVoltage);
    });*/

    allthemods.forEachRecipe({ type: 'botania:petal_apothecary' }, rawRecipe => {
        let recipe = JSON.parse(rawRecipe.json);
        let inputItems = recipe.ingredients.map(readIngredient).filter(item => item != null);
        let reagent = recipe.reagent ? readIngredient(recipe.reagent) : null;
        if (!reagent || reagent === '#botania:seed_apothecary_reagent') reagent = '#forge:seeds';
        inputItems.push(reagent);        
        let safeID = rawRecipe.getId().toString().replace(/[^a-z0-9]/gi, '_');
        let petalRecipe = allthemods.recipes.gtceu.petal_apothecary(safeID)
            .itemInputs(inputItems)
            .itemOutputs(readStack(recipe.output))
            .inputFluids(`${stage1} 1000`)
            .duration(petalDuration)
            .EUt(petalVoltage);
        if (rawRecipe.getId().toString() == 'botania:petal_apothecary/hydroangeas') petalRecipe.circuit(1);
    });

    //runic altar
    /*
    allthemods.forEachRecipe({ type: 'botania:runic_altar' }, rawRecipe => {
        let recipe = JSON.parse(rawRecipe.json);

        let inputItems = (recipe.ingredients || []).map(ingredient => {
            let actualIng = ingredient.ingredient || ingredient;
            if (actualIng.item) {
                return actualIng.item;
            } else if (actualIng.tag) {
                return '#' + actualIng.tag;
            }
            return null;
        }).filter(item => item != null);
        inputItems.push('botania:livingrock');

        // Properly parse output item and its count whether it uses 'output' or 'result'
        let outObj = recipe.output || recipe.result;
        let outputItem;
        if (outObj) {
            let count = outObj.count || 1;
            let itemName = outObj.item || outObj;
            outputItem = count > 1 ? `${count}x ${itemName}` : itemName;
        } else {
            outputItem = 'minecraft:air';
        }

        let outputItems = [outputItem];

        inputItems.forEach(input => {
            let cleanInput = input.startsWith('#') ? input.substring(1) : input;
            if (cleanInput.includes('rune')) {
                outputItems.push(input);
            }
        });
        let hasBee = inputItems.some(input => {
            let cleanInput = input.startsWith('#') ? input.substring(1) : input;
            return cleanInput.includes('bee');
        }) || outputItem.includes('bee');

        if (hasBee) return;

        let manaCost = recipe.mana ?? 5000;
        let safeID = rawRecipe.getId().toString().replace(/[^a-z0-9]/gi, '_');

        allthemods.recipes.gtceu.runic_altar(safeID)
            .itemInputs(inputItems)
            .itemOutputs(outputItems)
            .inputFluids(`#forge:mana ${manaCost}`)
            .duration(runicDuration)
            .EUt(HV);
    });
    
    //mana infuser
    allthemods.forEachRecipe({ type: 'botania:terra_plate' }, rawRecipe => {
        let recipe = JSON.parse(rawRecipe.json);

        let inputItems = (recipe.ingredients || []).map(ingredient => {
            let actualIng = ingredient.ingredient || ingredient;
            if (actualIng.item) {
                return actualIng.item;
            } else if (actualIng.tag) {
                return '#' + actualIng.tag;
            }
            return null;
        }).filter(item => item != null);


        // Safely parse output item and handle stack counts properly
        let outObj = recipe.result || recipe.output;
        let outputItem;
        if (outObj) {
            let count = outObj.count || 1;
            let itemName = outObj.item || outObj;
            outputItem = count > 1 ? `${count}x ${itemName}` : itemName;
        } else {
            outputItem = 'minecraft:air';
        }

        let hasBee = inputItems.some(input => {
            let cleanInput = input.startsWith('#') ? input.substring(1) : input;
            return cleanInput.includes('bee');
        }) || outputItem.includes('bee');

        if (hasBee) return;
        let safeID = rawRecipe.getId().toString().replace(/[^a-z0-9]/gi, '_');
        let manaCost = recipe.mana ?? 5000;

        allthemods.recipes.gtceu.mana_infuser(safeID)
            .itemInputs(inputItems)
            .itemOutputs(outputItem)
            .inputFluids(`#forge:mana ${manaCost}`)
            .duration(infusionDuration)
            .EUt(infusionVoltage);
    });

    allthemods.forEachRecipe({ type: 'botania:mana_infusion' }, rawRecipe => {
        let baseSafeID = rawRecipe.getId().toString().replace(/[^a-z0-9]/gi, '_');
        try {
            let recipe = JSON.parse(rawRecipe.json);

            if ((recipe.input && recipe.input.type === 'forge:nbt') ||
                (recipe.output && recipe.output.type === 'forge:nbt')) {
                return;
            }

            let outObj = recipe.output;
            let outputItem = 'minecraft:air';
            if (outObj && outObj.item) {
                let count = outObj.count || 1;
                outputItem = count > 1 ? `${count}x ${outObj.item}` : outObj.item;
            }

            let manaCost = recipe.mana || 0;

            let rawInput = recipe.input;
            let inputEntries = Array.isArray(rawInput) ? rawInput : [rawInput];

            inputEntries.forEach(function (inputEntry, index) {
                let inputItem = null;
                if (inputEntry) {
                    if (inputEntry.item) {
                        inputItem = inputEntry.item;
                    } else if (inputEntry.tag) {
                        inputItem = '#' + inputEntry.tag;
                    }
                }
                if (!inputItem) return;

                let safeID = inputEntries.length > 1 ? `${baseSafeID}_alt${index}` : baseSafeID;

                let builder = allthemods.recipes.gtceu.mana_pool(safeID)
                    .itemInputs([inputItem])
                    .itemOutputs(outputItem)
                    .inputFluids(`#forge:mana ${manaCost}`)
                    .duration(10)
                    .EUt(HV);

                if (recipe.catalyst && recipe.catalyst.block) {
                    let catalystItem = CATALYST_ITEM_IDS[recipe.catalyst.block];
                    if (catalystItem) {
                        try {
                            builder.notConsumable(catalystItem);
                        } catch (err) {
                            console.error(`notConsumable FAILED for ${safeID}: ${err}`);
                        }
                    }
                }
            });

        } catch (err) {
            console.error(`FAILED recipe ID: ${baseSafeID} — ${err}`);
        }
    });
    */

    const plainInfusions = [
        'botania:mana_infusion/grass_seeds',
        'botania:mana_infusion/podzol_seeds',
        'botania:mana_infusion/mana_powder_dust',
        'botania:mana_infusion/mana_quartz',
        'botania:mana_infusion/tiny_potato'
    ];

    allthemods.forEachRecipe({ type: 'botania:mana_infusion' }, rawRecipe => {
        let baseSafeID = rawRecipe.getId().toString().replace(/[^a-z0-9]/gi, '_');
        try {
            let recipe = JSON.parse(rawRecipe.json);

            let outputItem = readStack(recipe.output);
            let manaCost = recipe.mana || 0;

            let rawInput = recipe.input;
            let inputEntries = Array.isArray(rawInput) ? rawInput : [rawInput];

            inputEntries.forEach(function (inputEntry, index) {
                let inputItem = inputEntry ? readIngredient(inputEntry) : null;
                if (!inputItem) return;

                let safeID = inputEntries.length > 1 ? `${baseSafeID}_alt${index}` : baseSafeID;

                let builder = allthemods.recipes.gtceu.mana_pool(safeID)
                    .itemInputs([inputItem])
                    .itemOutputs(outputItem)
                    .inputFluids(`#forge:mana ${manaCost}`)
                    .duration(10)
                    .EUt(HV);

                if (plainInfusions.indexOf(rawRecipe.getId().toString()) >= 0) builder.circuit(1);

                if (recipe.catalyst && recipe.catalyst.block) {
                    let catalystItem = CATALYST_ITEM_IDS[recipe.catalyst.block];
                    if (catalystItem) {
                        try {
                            builder.notConsumable(catalystItem);
                        } catch (err) {
                            console.error(`notConsumable FAILED for ${safeID}: ${err}`);
                        }
                    }
                }
            });

        } catch (err) {
            console.error(`FAILED recipe ID: ${baseSafeID} — ${err}`);
        }
    });

    allthemods.forEachRecipe({ type: 'botania:runic_altar' }, rawRecipe => {
        let recipe = JSON.parse(rawRecipe.json);

        let inputItems = (recipe.ingredients || []).map(readIngredient).filter(item => item != null);
        inputItems.push('botania:livingrock');

        let outputItems = [readStack(recipe.output || recipe.result)];
        inputItems.forEach(input => {
            if (typeof input === 'string' && input.includes('rune')) {
                outputItems.push(input);
            }
        });

        let manaCost = recipe.mana ?? 5000;
        let safeID = rawRecipe.getId().toString().replace(/[^a-z0-9]/gi, '_');

        allthemods.recipes.gtceu.runic_altar(safeID)
            .itemInputs(inputItems)
            .itemOutputs(outputItems)
            .inputFluids(`#forge:mana ${manaCost}`)
            .duration(runicDuration)
            .EUt(HV);
    });

    allthemods.forEachRecipe({ type: 'botania:terra_plate' }, rawRecipe => {
        let recipe = JSON.parse(rawRecipe.json);

        let inputItems = (recipe.ingredients || []).map(readIngredient).filter(item => item != null);
        let safeID = rawRecipe.getId().toString().replace(/[^a-z0-9]/gi, '_');
        let manaCost = recipe.mana ?? 5000;

        allthemods.recipes.gtceu.mana_infuser(safeID)
            .itemInputs(inputItems)
            .itemOutputs(readStack(recipe.result || recipe.output))
            .inputFluids(`#forge:mana ${manaCost}`)
            .duration(infusionDuration)
            .EUt(infusionVoltage);
    });


    /*
    moved to pure daisy
    allthemods.recipes.gtceu.petal_apothecary('gregification:livingrock')
        .itemInputs('8x #forge:stone')
        .itemOutputs('8x botania:livingrock')
        .inputFluids('#forge:mana 1000')
        .duration(infusionDuration)
        .EUt(petalVoltage);

    allthemods.recipes.gtceu.petal_apothecary('gregification:livingwood')
        .itemInputs('8x #minecraft:logs')
        .itemOutputs('8x botania:livingwood_log')
        .inputFluids('#forge:mana 1000')
        .duration(infusionDuration)
        .EUt(petalVoltage);
        */

    allthemods.recipes.gtceu.petal_apothecary('gregification:orechid')
        .itemInputs(
            '2x #botania:petals/gray',
            '#botania:petals/yellow',
            '#botania:petals/green',
            '#botania:petals/red',
            'botania:rune_pride',
            'botania:rune_greed',
            'botania:redstone_root',
            'botania:pixie_dust',
            '#forge:seeds'
        )
        .itemOutputs('botania:orechid')
        .inputFluids(`${stage1} 1000`)
        .duration(petalDuration)
        .EUt(petalVoltage);

    //const pureBee = Item.of('productivebees:spawn_egg_configurable_bee', '{EntityTag:{type:"productivebees:pure"}}').strongNBT();
    //const terraBee = Item.of('productivebees:spawn_egg_configurable_bee', '{EntityTag:{type:"productivebees:terrasteel"}}').strongNBT();
    //const manaBee = Item.of('productivebees:spawn_egg_configurable_bee', '{EntityTag:{type:"productivebees:mana"}}').strongNBT();
    const elementiumBee = Item.of('productivebees:spawn_egg_configurable_bee', '{EntityTag:{type:"productivebees:elementium"}}').strongNBT();
    const alfBee = Item.of('productivebees:spawn_egg_configurable_bee', '{EntityTag:{type:"productivebees:alfsteel"}}').strongNBT();
    const manaSteel = Item.of('productivebees:spawn_egg_configurable_bee', '{EntityTag:{type:"productivebees:manasteel"}}').strongNBT();
    const ironBee = Item.of('productivebees:spawn_egg_configurable_bee', '{EntityTag:{type:"productivebees:iron"}}').strongNBT();

    /*
    allthemods.recipes.gtceu.petal_apothecary('pure_bee')
        .itemInputs(['minecraft:bee_spawn_egg', '3x #botania:petals/white', 'productivebees:honey_treat'])
        .itemOutputs(pureBee)
        .inputFluids(`${stage3} 10000`)
        .duration(petalDuration)
        .EUt(petalVoltage);
    allthemods.recipes.gtceu.runic_altar('mana_bee')
        .itemInputs([pureBee, '4x botania:rune_mana', 'botania:livingrock'])
        .itemOutputs(manaBee)
        .inputFluids('#forge:mana 1000000')
        .duration(petalDuration)
        .EUt(runicVoltage);
    allthemods.recipes.gtceu.mana_infuser('terra_bee')
        .itemInputs([manaSteel, 'botania:mana_pearl', 'botania:mana_diamond'])
        .itemOutputs(terraBee)
        .inputFluids('#forge:mana 500000')
        .duration(infusionDuration)
        .EUt(infusionVoltage);
    */
    //allthemods.recipes.gtceu.mana_infuser('alf_bee')
        //.itemInputs([elementiumBee, 'botania:pixie_dust', 'botania:dragonstone'])
        //.itemOutputs(alfBee)
        //.inputFluids('#forge:mana 500000')
        //.duration(infusionDuration)
        //.EUt(infusionVoltage);


    allthemods.recipes.gtceu.mana_infuser('unobtainium_allthemodium_alloy_block')
        .itemInputs(['#forge:storage_blocks/unobtainium', '#forge:storage_blocks/allthemodium', 'allthemodium:piglich_heart_block'])
        .itemOutputs('allthemodium:unobtainium_allthemodium_alloy_block')
        .inputFluids('#forge:mana 8100000')
        .duration(infusionDuration)
        .EUt(infusionVoltage);

    allthemods.recipes.gtceu.mana_infuser('unobtainium_vibranium_alloy_block')
        .itemInputs(['#forge:storage_blocks/unobtainium', '#forge:storage_blocks/vibranium', 'allthemodium:piglich_heart_block'])
        .itemOutputs('allthemodium:unobtainium_vibranium_alloy_block')
        .inputFluids('#forge:mana 8100000')
        .duration(infusionDuration)
        .EUt(infusionVoltage);

    allthemods.recipes.gtceu.mana_infuser('vibranium_allthemodium_alloy_block')
        .itemInputs(['#forge:storage_blocks/allthemodium', '#forge:storage_blocks/vibranium', 'allthemodium:piglich_heart_block'])
        .itemOutputs('allthemodium:vibranium_allthemodium_alloy_block')
        .inputFluids('#forge:mana 8100000')
        .duration(infusionDuration)
        .EUt(infusionVoltage);

    allthemods.recipes.gtceu.mana_infuser('unobtainium_vibranium_alloy_ingot')
        .itemInputs(['#forge:ingots/unobtainium', '#forge:ingots/vibranium', 'allthemodium:piglich_heart'])
        .itemOutputs('allthemodium:unobtainium_vibranium_alloy_ingot')
        .inputFluids('#forge:mana 1000000')
        .duration(infusionDuration)
        .EUt(infusionVoltage);

    allthemods.recipes.gtceu.mana_infuser('vibranium_allthemodium_alloy_ingot')
        .itemInputs(['#forge:ingots/vibranium', '#forge:ingots/allthemodium', 'allthemodium:piglich_heart'])
        .itemOutputs('allthemodium:vibranium_allthemodium_alloy_ingot')
        .inputFluids('#forge:mana 1000000')
        .duration(infusionDuration)
        .EUt(infusionVoltage);

    allthemods.recipes.gtceu.mana_infuser('unobtainium_allthemodium_alloy_ingot')
        .itemInputs(['#forge:ingots/unobtainium', '#forge:ingots/allthemodium', 'allthemodium:piglich_heart'])
        .itemOutputs('allthemodium:unobtainium_allthemodium_alloy_ingot')
        .inputFluids('#forge:mana 1000000')
        .duration(infusionDuration)
        .EUt(infusionVoltage);

    allthemods.recipes.gtceu.mana_infuser('mythicbotany:alfsteel_ingot')
        .itemInputs(['botania:elementium_ingot', 'botania:pixie_dust', 'botania:mana_pearl'])
        .itemOutputs('mythicbotany:alfsteel_ingot')
        .inputFluids('#forge:mana 1000000')
        .duration(infusionDuration)
        .EUt(infusionVoltage);

    //allthemods.recipes.gtceu.mana_pool('bacteria_mana_pool_manasteel_bee')
        //.itemInputs(ironBee)
        //.itemOutputs(manaSteel)
        //.inputFluids('#forge:mana 10000')
        //.duration(10)
        //.EUt(HV);


    let alfheimRecipes =
        [
            { id: 'elementium_ingot', input: '2x #forge:ingots/manasteel', output: 'botania:elementium_ingot', cost: 100 },
            { id: 'elementium_block', input: '2x #forge:storage_blocks/manasteel', output: 'gtceu:elementium_block', cost: 900 },
            { id: 'dragonstone', input: '#forge:gems/mana_diamond', output: 'botania:dragonstone', cost: 100 },
            { id: 'dragonstone_block', input: '#forge:storage_blocks/mana_diamond', output: 'botania:dragonstone_block', cost: 900 },
            { id: 'pixie_dust', input: 'botania:mana_pearl', output: 'botania:pixie_dust', cost: 100 },
            { id: 'quartz_elven', input: '#forge:gems/quartz', output: 'botania:quartz_elven', cost: 100 },
            { id: 'elf_glass', input: 'botania:mana_glass', output: 'botania:elf_glass', cost: 100 },
            { id: 'livingwood_log', input: 'botania:livingwood_log', output: 'botania:dreamwood_log', cost: 100 },
            { id: 'livingwood', input: 'botania:livingwood', output: 'botania:dreamwood', cost: 100 },
            { id: 'dreamwood_leaves', input: '#minecraft:leaves', output: 'mythicbotany:dreamwood_leaves', cost: 100 },
            //{ id: 'elementium_bee', input: manaSteel, output: elementiumBee, cost: 10000 },
        ];

    alfheimRecipes.forEach(recipe => {
        allthemods.recipes.gtceu.alfheim_trader('gregification/' + recipe.id)
            .itemInputs(recipe.input)
            .itemOutputs(recipe.output)
            .inputFluids('#forge:alfheim_portal_fluid 1000')
            .duration(10)
            .EUt(IV);
    });

    allthemods.recipes.gtceu.alfheim_trader('gregification:crescent_moon')
        .itemInputs('#forge:singularities/tattered')
        .itemOutputs('forbidden_arcanus:crescent_moon')
        .inputFluids('#forge:alfheim_portal_fluid 1000')
        .duration(10)
        .EUt(IV);

    allthemods.recipes.gtceu.alfheim_trader('gregification:solar_relic')
        .itemInputs('#forge:singularities/wraith_heart')
        .itemOutputs('gtceu:solar_relic')
        .inputFluids('#forge:alfheim_portal_fluid 1000')
        .duration(10)
        .EUt(IV);

    allthemods.recipes.gtceu.alfheim_trader('gregification:undeath_singularity')
        .itemInputs('#forge:singularities/undeath')
        .itemOutputs('forbidden_arcanus:crimson_stone')
        .inputFluids('#forge:alfheim_portal_fluid 1000')
        .duration(10)
        .EUt(IV);


    allthemods.recipes.gtceu.mana_infuser('gregification:cresent_infusion/terrasteel')
        .notConsumable('forbidden_arcanus:crescent_moon')
        .itemInputs('#forge:gems/mana_diamond', 'botania:mana_pearl', '#forge:ingots/manasteel')
        .itemOutputs('botania:terrasteel_ingot')
        .duration(infusionDuration)
        .EUt(infusionVoltage);

    allthemods.recipes.gtceu.assembler('gregification/mana_infuser')
        .itemInputs('gtceu:iv_machine_hull', '2x gtceu:iv_electric_pump', '2x gtceu:iv_electric_piston', '2x #gtceu:circuits/iv', '8x #forge:plates/semi_stable_clathrate')
        .itemOutputs('gtceu:mana_infuser')
        .inputFluids('#forge:mana 9200')
        .duration(600)
        .EUt(IV);

    allthemods.recipes.gtceu.elven_forge('gregification/elven_forge/mithril_ingot')
        .notConsumable('forbidden_arcanus:crimson_stone')
        .itemInputs('#forge:dusts/mithril', '64x irons_spellbooks:arcane_essence')
        .itemOutputs('irons_spellbooks:mithril_ingot')
        .inputFluids('#forge:soul_lava 1000')
        .duration(1000)
        .EUt(LuV);

    allthemods.recipes.gtceu.elven_forge('gregification/elven_forge/adamantium_dust')
        .notConsumable('forbidden_arcanus:crimson_stone')
        .itemInputs('#forge:dusts/adamantite', '64x #forge:dusts/tungsten_carbide', '64x #forge:dusts/netherite', '16x #forge:dusts/bedrockium', '16x #forge:dusts/mithril')
        .itemOutputs('gtceu:adamantium_dust')
        .inputFluids('#forge:soul_lava 1000')
        .duration(1000)
        .EUt(ZPM);

    allthemods.recipes.gtceu.elven_forge('gregification/elven_forge/improbable_probability_device')
        .itemInputs(
            '32x #forge:exquisite_gems/nitro_crystal',            
            'gtceu:tachyon',
            '32x #forge:frames/alfsteel',
            '4x gtceu:samarium_cobalt_magnetic_rotor',
            '#forge:plates/adamantium',
            'industrialforegoing:machine_frame_supreme',
            'enderio:sentient_ender',
            '8x gtceu:selenium_rectifier',
            '#forge:plates/tenebrium'
        )
        .itemOutputs('allthetweaks:improbable_probability_device')
        .inputFluids('#forge:soul_lava 10000', '#forge:hafnium 7200', '#forge:elementium 7200')
        .duration(4000)
        .EUt(ZPM);

    allthemods.recipes.gtceu.electric_blast_furnace(`gregification:blasting_adamantium_dust`)
        .itemInputs('#forge:dusts/adamantium')
        .itemOutputs('gtceu:hot_adamantium_ingot')
        .inputFluids('#forge:bromine 2000')
        .blastFurnaceTemp(7200)
        .duration(1200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.vacuum_freezer(`gregification:freezing_adamantium_ingot`)
        .itemInputs('#forge:hot_ingots/adamantium')
        .itemOutputs('gtceu:adamantium_ingot')
        .inputFluids('#forge:thermal_coolant 1000')
        .duration(1200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:craft_overgrown_plating_casing')
        .itemInputs(
            '#forge:frames/aluminium',
            '6x #forge:plates/manasteel',
            '2x botania:livingrock',
            '2x botania:rune_mana'
        )
        .inputFluids('#forge:mana 5000')
        .itemOutputs('2x gtceu:overgrown_plating_casing')
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:craft_overgrown_conduit_casing')
        .itemInputs(
            '#forge:frames/aluminium',
            '8x #forge:plates/elementium',
            '4x botania:livingwood'
        )
        .inputFluids('#forge:mana 10000')
        .itemOutputs('2x gtceu:overgrown_conduit_casing')
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:craft_reactor_core_casing')
        .itemInputs(
            '#forge:frames/terrasteel',
            '8x #forge:plates/stainless_steel',
            '8x #forge:plates/umbral_steel',
            '4x botania:mana_diamond'
        )
        .inputFluids('#forge:mana 2000')
        .itemOutputs('2x gtceu:reactor_core_casing')
        .duration(100)
        .EUt(MV);

    const oreMana = 100000;
    const oreDuration = 400;
    const oreEut = HV;
 
    const chemMana = 150000;
    const chemDuration = 500;
    const chemEut = HV;
 
    const metalMana = 200000;
    const metalDuration = 600;
    const metalEut = HV;
 
    allthemods.recipes.gtceu.orechid_grove('gregification:orechid_grove')
        .itemInputs('64x minecraft:stone', '16x minecraft:netherrack')
        .input(GTX.MANA, oreMana)
        .chancedOutput('8x gtceu:raw_coal', 9000, 0)
        .chancedOutput('8x minecraft:raw_iron', 8000, 0)
        .chancedOutput('8x gtceu:raw_nether_quartz', 7000, 0)
        .chancedOutput('8x gtceu:raw_redstone', 5000, 0)
        .chancedOutput('8x minecraft:raw_copper', 5000, 0)
        .chancedOutput('8x minecraft:raw_gold', 3000, 0)
        .chancedOutput('8x gtceu:raw_emerald', 2000, 0)
        .chancedOutput('8x gtceu:raw_lapis', 2000, 0)
        .chancedOutput('8x gtceu:raw_diamond', 1500, 0)
        .chancedOutput('8x minecraft:ancient_debris', 500, 0)
        .chancedOutput('8x occultism:raw_iesnium', 100, 0)
        .chancedOutput('8x bloodmagic:rawdemonite', 100, 0)
        .duration(oreDuration)
        .circuit(1)
        .EUt(oreEut);
 
    allthemods.recipes.gtceu.orechid_grove('gregification:orechid_grove_chemical')
        .itemInputs('64x minecraft:stone', '16x minecraft:netherrack')
        .input(GTX.MANA, chemMana)
        .chancedOutput('32x gtceu:raw_sulfur', 9000, 0)
        .chancedOutput('32x gtceu:raw_fluorite', 7000, 0)
        .chancedOutput('32x gtceu:raw_dark_gem', 7000, 0)        
        .chancedOutput('32x gtceu:raw_rock_salt', 7000, 0)
        .chancedOutput('32x gtceu:raw_apatite', 6000, 0)
        .chancedOutput('32x gtceu:raw_cinnabar', 5000, 0)
        .chancedOutput('32x gtceu:raw_barite', 4000, 0)
        .chancedOutput('32x gtceu:raw_lepidolite', 3000, 0)
        .duration(chemDuration)
        .circuit(2)
        .EUt(chemEut);
 
    allthemods.recipes.gtceu.orechid_grove('gregification:orechid_grove_metallurgical')
        .itemInputs('64x minecraft:stone', '16x minecraft:netherrack', '16x minecraft:end_stone')
        .input(GTX.MANA, metalMana)
        .chancedOutput('32x gtceu:raw_stibnite', 7000, 0)
        .chancedOutput('32x gtceu:raw_chromite', 6000, 0)
        .chancedOutput('32x gtceu:raw_pyrolusite', 6000, 0)
        .chancedOutput('32x gtceu:raw_pentlandite', 6000, 0)
        .chancedOutput('32x gtceu:raw_sphalerite', 5000, 0)
        .chancedOutput('32x gtceu:raw_scheelite', 1500, 0)        
        .circuit(3)
        .duration(metalDuration)
        .EUt(metalEut);

    allthemods.recipes.gtceu.orechid_grove('gregification:orechid_grove_metallurgical_2')
        .itemInputs('64x minecraft:stone', '16x minecraft:netherrack', '16x minecraft:end_stone')
        .input(GTX.MANA, metalMana)
        //.chancedOutput('32x gtceu:thorn_rose_dust', 7500, 0)  
        .chancedOutput('32x gtceu:raw_quartzite', 5000, 0)        
        .chancedOutput('32x gtceu:raw_talc', 2000, 0)  
        .chancedOutput('32x gtceu:raw_soapstone', 2000, 0)  
        .chancedOutput('32x gtceu:raw_electrotine', 1000, 0)          
        .chancedOutput('32x gtceu:raw_drenched_iron', 500, 0)  
        .chancedOutput('32x thermal:bitumen', 3500, 0)  
        .circuit(4)
        .duration(metalDuration)
        .EUt(metalEut);
        
    const brewMana = 4000;
    const brewDuration = 200;
    const brewVoltage = HV;

    allthemods.forEachRecipe({ type: 'botania:brew' }, rawRecipe => {
        let recipe = JSON.parse(rawRecipe.json);

        let inputItems = recipe.ingredients.map(ingredient => {
            if (ingredient.item) {
                return ingredient.item;
            } else if (ingredient.tag) {
                return '#' + ingredient.tag;
            }
            return null;
        }).filter(item => item != null);
        inputItems.push('botania:vial');

        let outputItem = Item.of('botania:brew_vial', ('{brewKey:"' + recipe.brew + '"}').toString()).strongNBT();        
        let safeID = rawRecipe.getId().toString().replace(/[^a-z0-9]/gi, '_');

        let brewRecipe = allthemods.recipes.gtceu.botanical_brewery(safeID)
            .itemInputs(inputItems)
            .itemOutputs(outputItem)
            .inputFluids(`#forge:mana ${brewMana}`)
            .duration(brewDuration)
            .EUt(brewVoltage);
        if (recipe.brew == 'botania:strength') brewRecipe.circuit(1);
    });

    const livingrockDuration = 1200
    const livingrockEut = LV

    allthemods.recipes.gtceu.pure_daisy('livingrock')
        .itemInputs('8x #forge:stone')
        .itemOutputs('8x botania:livingrock')
        .duration(livingrockDuration)
        .EUt(livingrockEut)

    const livingwoodDuration = 1200
    const livingwoodEut = LV

    allthemods.recipes.gtceu.pure_daisy('livingwood_log')
        .itemInputs('8x #minecraft:logs')
        .itemOutputs('8x botania:livingwood_log')
        .duration(livingwoodDuration)
        .EUt(livingwoodEut)
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
