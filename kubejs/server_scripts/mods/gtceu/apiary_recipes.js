// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const beeData = Java.loadClass('cy.jdkdigital.productivebees.setup.BeeReloadListener').INSTANCE
    const conditionHelper = Java.loadClass('net.minecraftforge.common.crafting.CraftingHelper')
    const entityRegistry = Java.loadClass('net.minecraft.core.registries.Registries').ENTITY_TYPE
    const TagKey = Java.loadClass('net.minecraft.tags.TagKey')

    const apiaryDuration = 600
    const apiaryEut = ZPM
    const apiaryAmount = 50
    const apiaryRolls = [7500, 5000, 2500]
    const apiaryBoost = 500
    const apiarySlots = 15

    const entityBeeAnimals = {
        'productivebees:rancher_bee': 'productivebees:ranchables'
    }
    const entityBeeFeed = {
        'minecraft:bee': '#minecraft:flowers',
        'productivebees:creeper_bee': '#productivebees:flowers/powdery'
    }

    const readBee = (type, path) => {
        let bee = null
        const copies = [beeData.getCondition('productivebees:' + path), beeData.getCondition(type)]
        copies.forEach(data => {
            if (!bee && data && conditionHelper.processConditions(data, 'conditions', beeData.context)) bee = JSON.parse(String(data))
        })
        return bee
    }

    const readAnimals = (type, bee) => {
        if (!bee) return entityBeeAnimals[type]
        return bee.flowerType == 'entity_types' ? bee.flowerTag : null
    }

    const caughtAnimals = tag => {
        const caught = []
        beeData.context.getTag(TagKey.create(entityRegistry, tag)).forEach(animal => {
            const id = String(animal.unwrapKey().get().location())
            caught.push(Item.of('justdirethings:creaturecatcher', '{entityType:"' + id + '"}').weakNBT())
        })
        return caught
    }

    const readFeed = (type, bee) => {
        if (!bee) return entityBeeFeed[type]
        if (bee.flowerTag) return '#' + bee.flowerTag
        if (bee.flowerItem) return bee.flowerItem
        if (bee.flowerBlock) return Item.exists(bee.flowerBlock) ? bee.flowerBlock : String(Block.getBlock(bee.flowerBlock).asItem().id)
        return null
    }

    const feedExists = feed => {
        if (!feed) return false
        if (feed.charAt(0) != '#') return Item.exists(feed) && feed != 'minecraft:air'
        const ids = Ingredient.of(feed).getItemIds()
        return !ids.isEmpty() && !ids.contains('minecraft:barrier')
    }

    const apiaryRecipe = (id, type, bee) => {
        const nbt = bee ? '{entity:"productivebees:configurable_bee",type:"' + type + '"}' : '{entity:"' + type + '"}'
        return allthemods.recipes.gtceu.industrial_apiary('gregification:industrial_apiary/' + id)
            .notConsumable(Item.of('productivebees:bee_cage', nbt).weakNBT().withCount(5))
            .notConsumable('5x productivebees:upgrade_productivity_4')
            .duration(apiaryDuration)
            .EUt(apiaryEut)
    }

    const beeRecipe = (type, path) => {
        const name = type.substring(type.indexOf(':') + 1)
        const bee = readBee(type, path)
        if (!bee && !entityBeeFeed[type] && !entityBeeAnimals[type]) return null
        if (bee && bee.flowerFluid) {
            return apiaryRecipe(name, type, bee).notConsumableFluid(bee.flowerFluid + ' 1000')
        }
        const animals = readAnimals(type, bee)
        if (animals) {
            const caught = caughtAnimals(animals)
            if (caught.length > 0) return apiaryRecipe(name, type, bee).notConsumable(Ingredient.of(caught))
            console.warn('[industrial_apiary] ' + type + ' skipped, no animals in ' + animals)
            return null
        }
        const feed = readFeed(type, bee)
        if (!feedExists(feed)) {
            console.warn('[industrial_apiary] ' + type + ' skipped, nothing to feed it: ' + feed)
            return null
        }
        return apiaryRecipe(name, type, bee).notConsumable(feed)
    }

    const firstOf = tag => {
        const first = String(Ingredient.of('#' + tag).getFirst().id)
        return first == 'minecraft:air' || first == 'minecraft:barrier' ? tag : first
    }

    const combBlocks = (type, amount) => Item.of('productivebees:configurable_comb', amount, '{EntityTag:{type:"' + type + '"}}')

    const readProducts = (type, results) => {
        const products = []
        results.forEach(result => {
            const raw = result.item || result.comb_produce
            if (!raw || raw.tag == 'forge:pollen') return
            const id = raw.tag ? firstOf(raw.tag) : raw.item
            const min = result.min === undefined ? 1 : result.min
            const max = result.max === undefined ? 1 : result.max
            const chance = result.chance === undefined ? 100 : result.chance
            const amount = Math.max(1, Math.round(apiaryAmount * chance / 100 * (min + max) / 2))

            if (id == 'productivebees:configurable_honeycomb') {
                products.push(times => combBlocks(type, amount * times))
                return
            }
            const block = id == 'minecraft:honeycomb' ? 'minecraft:honeycomb_block' : id.replace(':honeycomb_', ':comb_')
            const output = Item.exists(block) ? block : id
            if (Item.exists(output)) products.push(times => (amount * times) + 'x ' + output)
        })
        return products
    }

    const addOutputs = (recipe, products) => {
        recipe.itemOutputs(products.map(product => product(1)))
        if (products.length * (apiaryRolls.length + 1) > apiarySlots) {
            products.forEach(product => recipe.chancedOutput(product(apiaryRolls.length), 5000, apiaryBoost))
            return
        }
        products.forEach(product => {
            apiaryRolls.forEach(chance => recipe.chancedOutput(product(1), chance, apiaryBoost))
        })
    }

    const done = {}
    allthemods.forEachRecipe({ type: 'productivebees:advanced_beehive' }, rawRecipe => {
        const json = JSON.parse(rawRecipe.json)
        const type = String(json.ingredient)
        if (done[type]) return
        const products = readProducts(type, json.results)
        if (products.length == 0) return
        const recipe = beeRecipe(type, String(rawRecipe.getId()).replace('productivebees:bee_produce/', '').replace(/_bee$/, ''))
        if (!recipe) return
        done[type] = true
        addOutputs(recipe, products)
    })

    console.info('[industrial_apiary] ' + Object.keys(done).length + ' Productive Bees read')
})

ServerEvents.highPriorityData(event => {
    const forestryCycle = 550
    const queenDuration = 600
    const queenEut = GTValues.VA[GTValues.ZPM]
    const queenFrame = 'forestry:frame_proven'
    const overclockBoost = 500

    const forestry = Java.loadClass('forestry.api.IForestryApi').INSTANCE
    const speedGene = Java.loadClass('forestry.api.genetics.alleles.BeeChromosomes').SPEED

    const frameStack = Item.of(queenFrame)
    const frameBonus = frameStack.item.getBeeModifier(frameStack)
    const kept = ingredient => ({
        content: { type: 'gtceu:sized', count: 1, ingredient: ingredient },
        chance: 0, maxChance: 10000, tierChanceBoost: 0
    })

    const readQueen = (species, id) => {
        const genome = species.getDefaultGenome()
        const speed = frameBonus.modifyProductionSpeed(genome, genome.getActiveAllele(speedGene).value())
        const products = {}
        let primary = null
        let primaryChance = 0
        const collect = (product, secondary) => {
            const stack = product.createStack()
            if (stack.isEmpty()) return
            const tag = stack.nbt ? String(stack.nbt) : ''
            const key = String(stack.id) + '|' + tag
            const chance = product.chance() * speed
            if (!products[key]) products[key] = { item: String(stack.id), nbt: tag, amount: 0 }
            if (chance > primaryChance) {
                primary = key
                primaryChance = chance
            }
            products[key].amount += (Math.min(1, chance) + (secondary ? Math.min(1, chance / 2) : 0)) * stack.count
        }
        species.getProducts().forEach(product => collect(product, true))
        species.getSpecialties().forEach(product => collect(product, false))

        const outputs = []
        Object.keys(products).forEach(key => {
            const product = products[key]
            const content = amount => ({
                type: 'gtceu:sized',
                count: amount,
                ingredient: product.nbt == '' ? { item: product.item } : { type: 'forge:nbt', item: product.item, count: 1, nbt: product.nbt }
            })
            const total = product.amount * queenDuration / forestryCycle + (key == primary ? 1 : 0)
            const sure = Math.floor(total + 0.00005)
            const chance = Math.round((total - sure) * 10000)
            if (sure > 0) outputs.push({ content: content(sure), chance: 10000, maxChance: 10000, tierChanceBoost: 0 })
            if (chance > 0) outputs.push({ content: content(1), chance: chance, maxChance: 10000, tierChanceBoost: overclockBoost })
        })
        if (outputs.length == 0) return false

        event.addJson('gregification:recipes/industrial_apiary/' + id.replace(':', '/'), {
            type: 'gtceu:industrial_apiary',
            duration: queenDuration,
            inputs: {
                item: [
                    kept({ type: 'gtceu:forestry_individual', species: id, stage: 'queen' }),
                    kept({ item: queenFrame })
                ]
            },
            tickInputs: { eu: [{ content: queenEut, chance: 10000, maxChance: 10000, tierChanceBoost: 0 }] },
            outputs: { item: outputs }
        })
        return true
    }

    let count = 0
    forestry.getGeneticManager().getSpeciesType('forestry:bee_species').getAllSpecies().forEach(species => {
        const id = String(species.id())
        try {
            if (readQueen(species, id)) count++
        } catch (e) {
            console.error('[industrial_apiary] ' + id + ': ' + e)
        }
    })
    console.info('[industrial_apiary] ' + count + ' Forestry queens read')
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
