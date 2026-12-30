// priority: 1000

const [ ULV, LV, MV, HV, EV, IV, LuV, ZPM, UV, UHV, UEV, UIV, UXV, OpV, MAX ] = GTValues.VA

global.COIL_TEMPS = {
    CUPRONICKEL: 1800,
    KANTHAL: 2700,
    NICHROME: 3600,
    RTM: 4500,
    HSS_G: 5400,
    NAQUADAH: 7200,
    TRINIUM: 9000,
    TRITANIUM: 10800,
    DRACONIUM: 11200,
    DRACONIUM_AWAKENED: 12800,
    ETRIUM: 13500,
    INFINITY: 15000
}
const COIL_TEMPS = global.COIL_TEMPS

global.COIL_DISCOUNT = {
    perTier: 0.02
}
const COIL_DISCOUNT = global.COIL_DISCOUNT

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

const CrackerModifier = (machine, recipe) => {
    let stock = GTRecipeModifiers.crackerOverclock(machine, recipe)
    try {
        if (stock.apply(recipe) != null) return stock
        return ModifierFunction.builder().eutMultiplier(1 - machine.getCoilTier() * 0.1).build()
    } catch (e) {
        return stock
    }
}

const PyrolyseModifier = (machine, recipe) => {
    let stock = GTRecipeModifiers.pyrolyseOvenOverclock(machine, recipe)
    try {
        if (stock.apply(recipe) != null) return stock
        let tier = machine.getCoilTier()
        return ModifierFunction.builder().durationMultiplier(tier == 0 ? 4 / 3 : 2 / (tier + 1)).build()
    } catch (e) {
        return stock
    }
}
