// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(event => {
    event.forEachRecipe({ id: 'minecraft:stone', type: 'minecraft:smelting' }, recipe => {
        let json = recipe.json
        event.recipes.gtceu.electric_furnace('kubejs:show_recipes_button')
            .itemInputs(Ingredient.of(json.get('ingredient')))
            .itemOutputs(Item.of(json.get('result').getAsString()))
            .duration(json.get('cookingtime').getAsInt())
            .EUt(4)
    })
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
