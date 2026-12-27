// priority: -10
// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    //////////////// machine controller ////////////////
    allthemods.shaped('gtceu:greenhouse', ['AWA', 'ASA', 'WAW'],
        {
            A: '#gtceu:circuits/mv',
            W: 'gtceu:copper_single_cable',
            S: 'gtceu:solid_machine_casing'
        }).id('gtceu:shaped/greenhouse')

    //////////////// greenhouse recipes ////////////////

    function grow(id, input, output, duration, boostItem, boosted) {
        //console.error (`${id} ${input} ${output} ${duration} ${boostItem}, ${boosted}`)
        if (boosted) {
            allthemods.recipes.gtceu.greenhouse(id)
                .circuit(2)
                .notConsumable(InputItem.of(input))
                .itemInputs(boostItem)
                .inputFluids(Fluid.of('minecraft:water', 1000))
                .itemOutputs(output)
                .duration(duration / 2)
                .EUt(MV)
        } else {
            allthemods.recipes.gtceu.greenhouse(id)
                .circuit(1)
                .notConsumable(InputItem.of(input))
                .inputFluids(Fluid.of('minecraft:water', 1000))
                .itemOutputs(output)
                .duration(duration)
                .EUt(MV)
        }
    }

    const seedDuration = [4800, 4800, 4800, 9600, 9600, 28800, 86400, 86400, 86400, 86400]
    const seedBoost = ['mysticalagriculture:inferium_essence', 'mysticalagriculture:inferium_essence', 'mysticalagriculture:prudentium_essence',
        'mysticalagriculture:tertium_essence', 'mysticalagriculture:imperium_essence', 'mysticalagriculture:supremium_essence', 'mysticalagradditions:insanium_essence']

    function seedCrux(base, tier) {
        let crux = 'mysticalagradditions:' + base + '_crux'
        if (base != 'neutronium' && Item.exists(crux)) return crux
        return tier > 5 ? 'gtceu:magical_soil' : null
    }

    function growSeed(base, tier, eu, fluid) {
        let id = 'kubejs:gtceu/greenhouse/mysticalagriculture/' + base
        let seed = 'mysticalagriculture:' + base + '_seeds'
        let essence = 'mysticalagriculture:' + base + '_essence'
        let crux = seedCrux(base, tier)
        let batch = tier > 3 ? 16 : 1
        let duration = seedDuration[tier] * batch * MV / eu

        let plain = allthemods.recipes.gtceu.greenhouse(id)
            .circuit(1)
            .notConsumable(InputItem.of(seed))
        let boosted = allthemods.recipes.gtceu.greenhouse(id + '_boosted')
            .circuit(2)
            .notConsumable(InputItem.of(seed))

        if (crux) {
            plain.notConsumable(InputItem.of(crux))
            boosted.notConsumable(InputItem.of(crux))
        }

        if (fluid) {
            plain.inputFluids('minecraft:water ' + 1000 * batch, fluid + ' ' + batch)
            boosted.inputFluids('minecraft:water ' + 1000 * batch, fluid + ' ' + 4 * batch)
        } else {
            plain.inputFluids('minecraft:water 1000')
            boosted.inputFluids('minecraft:water 1000')
        }

        plain
            .itemOutputs(Item.of(essence, batch))
            .duration(Math.max(1, Math.round(duration)))
            .EUt(eu)
        boosted
            .itemInputs(Item.of(seedBoost[Math.min(tier, 6)], 4 * batch))
            .itemOutputs(Item.of(essence, 4 * batch))
            .duration(Math.max(1, Math.round(duration / 2)))
            .EUt(eu)
    }

    // copy every botany pot recipe into the greenhouse
    allthemods.forEachRecipe({ type: 'botanypots:crop' }, rawRecipe => {
        let recipe = JSON.parse(rawRecipe.json)
        let duration = recipe.growthTicks
        let drops = recipe.drops // array of objects { chance, output { item }, minRolls, maxRolls }
        let seed = recipe.seed
        if (seed.hasOwnProperty('item')) {
            let input = recipe.seed.item // hope this is always an item
            let affix = input.split(':')            
            if (affix[0].includes('mystical') || affix[0].includes('quark') || input == 'gtceu:rubber_sapling') {
                // do nothing, MA taken care of below
                // console.log("skipping over MA " + input)
            } else {
                if ((rawRecipe.getId().split(':')[0].includes('botanytrees') && input.includes('croptopia')) || rawRecipe.getId().split(':')[0].includes('supplementaries')) {
                    // do nothing because these are duplicate recipes
                    // console.log("skipping over recipe " + rawRecipe.getId())
                } else {
                    var recipeBuilder = allthemods.recipes.gtceu.greenhouse('kubejs:gtceu/greenhouse/' + affix[0] + "/" + affix[1])
                    //console.error(`${affix[0]} and ${affix[1]}`)
                    recipeBuilder.EUt(MV)
                        .notConsumable(InputItem.of(input))
                        .inputFluids(Fluid.of('minecraft:water', 1000))
                        .duration(duration / 4)
                    drops.forEach((drop) => {
                        if (drop.hasOwnProperty('maxRolls')) {
                            recipeBuilder.chancedOutput(Item.of(drop.output.item, drop.maxRolls), drop.chance * 10000, drop.chance * 10000)
                        } else {
                            recipeBuilder.chancedOutput(drop.output.item, drop.chance * 10000, drop.chance * 10000)
                        }
                    })
                }
            }
        } else { // special cases - pitcher plant, chorus, torchflower
            // console.log('seed has no item property for recipe ' + rawRecipe.getId())
            let input = recipe.seed[1].item
            let affix = input.split(':')
            var recipeBuilder = allthemods.recipes.gtceu.greenhouse('kubejs:gtceu/greenhouse/' + affix[0] + "/" + affix[1])
            recipeBuilder.EUt(MV)
                .notConsumable(InputItem.of(input))
                .inputFluids(Fluid.of('minecraft:water', 1000))
                .duration(duration / 4)
            drops.forEach((drop) => {
                if (drop.hasOwnProperty('maxRolls')) {
                    recipeBuilder.chancedOutput(Item.of(drop.output.item, drop.maxRolls), drop.chance * 10000, drop.chance * 10000)
                } else {
                    recipeBuilder.chancedOutput(drop.output.item, drop.chance * 10000, drop.chance * 10000)
                }
            })
        }
    })

    //////////////// MA ////////////////
    growSeed('inferium', 0, MV)
    Object.keys(seedTiers).forEach(base => growSeed(base, seedTiers[base].tier, seedTiers[base].eu, seedTiers[base].fluid))

    //////////////// GT Rubber trees ////////////////
    grow('rubber_sapling', 'gtceu:rubber_sapling', ['32x gtceu:rubber_log', '8x gtceu:sticky_resin', '4x gtceu:rubber_sapling'], 9600.0 / 2, 'minecraft:air', false)
    grow('rubber_sapling_boosted', 'gtceu:rubber_sapling', ['64x gtceu:rubber_log', '16x gtceu:sticky_resin', '4x gtceu:rubber_sapling'], 9600.0 / 2, '4x gtceu:fertilizer', true)
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
