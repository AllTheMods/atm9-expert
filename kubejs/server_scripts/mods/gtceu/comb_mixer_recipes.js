// priority: -50

ServerEvents.recipes(allthemods => {
    const FLUID_TAGS = {
        'forge:honey': 'productivebees:honey',
        'forge:life': 'bloodmagic:life_essence_fluid',
        'forge:glowstone': 'gtceu:glowstone',
        'forge:experience': 'mob_grinding_utils:fluid_xp',
        'forge:crude_oil': 'thermal:crude_oil',
        'forge:chocolate': 'create:chocolate',
        'forge:ender': 'thermal:ender',
        'forge:pink_slime': 'industrialforegoing:pink_slime',
        'forge:redstone': 'gtceu:redstone'
    }

    const combKey = ingredient => {
        if (!ingredient || !ingredient.item) return null
        if (!ingredient.nbt) return ingredient.item
        if (typeof (ingredient.nbt) == 'string') {
            let found = ingredient.nbt.match(/type:\s*"([^"]+)"/)
            return found ? ingredient.item + '|' + found[1] : null
        }
        return ingredient.nbt.EntityTag ? ingredient.item + '|' + ingredient.nbt.EntityTag.type : null
    }

    const itemFromTag = (tag, preferred) => {
        if (tag == 'forge:wax') return 'productivebees:wax'
        let first = null
        let gt = null
        let kept = null
        Ingredient.of('#' + tag).getItemIds().forEach(entry => {
            let id = String(entry)
            if (id == 'minecraft:barrier' || id == 'minecraft:air') return
            if (first == null) first = id
            if (gt == null && id.startsWith('gtceu:')) gt = id
            if (kept == null && preferred.indexOf(id) != -1) kept = id
        })
        return kept || gt || first
    }

    let centrifuged = {}
    allthemods.forEachRecipe({ type: 'productivebees:centrifuge' }, recipe => {
        if (recipe.getId() == 'productivebees:centrifuge/honeycomb_ender_integrateddynamics') return
        let json = JSON.parse(recipe.json)
        let comb = combKey(json.ingredient)
        if (comb && !centrifuged[comb]) centrifuged[comb] = json.outputs
    })

    let replaced = []
    let mixed = {}
    allthemods.forEachRecipe({ type: 'create:mixing' }, recipe => {
        let json = JSON.parse(recipe.json)
        if (!json.ingredients || json.ingredients.length != 1) return
        let comb = combKey(json.ingredients[0])
        let outputs = comb ? centrifuged[comb] : null
        if (!outputs) return

        let preferred = json.results.filter(result => result.item).map(result => result.item)
        let results = []
        outputs.forEach(output => {
            let chance = output.chance ? output.chance / 100 : 1
            if (output.fluid) {
                let fluid = output.fluid.fluid || FLUID_TAGS[output.fluid.tag]
                if (fluid && output.amount > 0) results.push({ fluid: fluid, amount: output.amount })
                return
            }
            let item = output.item.item || itemFromTag(output.item.tag, preferred)
            if (!item) return
            let min = output.min || 1
            let max = output.max || min
            results.push({ item: item, count: min, chance: chance })
            if (max > min) results.push({ item: item, count: max - min, chance: chance / 2 })
        })
        if (results.length == 0) return

        replaced.push(String(recipe.getId()))
        if (mixed[comb]) return
        mixed[comb] = { type: 'create:mixing', ingredients: json.ingredients, results: results }
        if (json.heatRequirement) mixed[comb].heatRequirement = json.heatRequirement
        if (json.processingTime) mixed[comb].processingTime = json.processingTime
    })

    replaced.forEach(id => allthemods.remove({ id: id }))
    Object.keys(mixed).forEach(comb => {
        allthemods.custom(mixed[comb]).id('gregification:comb_mixing/' + comb.replace('productivebees:configurable_honeycomb|', '').replace(/[^a-z0-9_]/g, '_'))
    })
})
