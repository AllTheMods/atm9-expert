// priority: 1000

const CoilWorkableElectricMultiblockMachine = Java.loadClass("com.gregtechceu.gtceu.api.machine.multiblock.CoilWorkableElectricMultiblockMachine")

const RecipeModifier = (machine, recipe) => {
    let stock = GTRecipeModifiers.ebfOverclock(machine, recipe)
    try {
        if (stock.apply(recipe) != null) return stock
        let furnaceTemp = machine.getCoilType().getCoilTemperature() + 100 * Math.max(0, machine.getTier() - GTValues.MV)
        let recipeTemp = recipe.data.getInt('ebf_temp')
        if (!recipe.data.contains('ebf_temp') || recipeTemp > furnaceTemp) return stock
        let steps = recipeTemp < 900 ? 0 : Math.max(0, Math.floor((furnaceTemp - recipeTemp) / 900))
        return ModifierFunction.builder().eutMultiplier(Math.pow(0.95, steps)).build()
    } catch (e) {
        return stock
    }
}