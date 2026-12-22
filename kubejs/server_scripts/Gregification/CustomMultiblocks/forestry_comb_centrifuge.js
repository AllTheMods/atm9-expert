ServerEvents.recipes(allthemods => {
    const [ ULV, LV, MV, HV, EV, IV, LuV, ZPM, UV, UHV, UEV, UIV, UXV, OpV, MAX ] = GTValues.VA;

    const combDurationPerTime = 16;
    const maxCombOutputs = 9;
    const combEut = MV;
    const controllerDuration = 300;
    const controllerEut = EV;

    allthemods.forEachRecipe({ type: 'forestry:centrifuge' }, rawRecipe => {
        let recipeId = rawRecipe.getId()
        if (recipeId.indexOf('gregification:') == 0) return
        let recipe = JSON.parse(rawRecipe.json)
        let inputObj = recipe.input
        let input
        if (inputObj.hasOwnProperty('item')) {
            input = inputObj.item
        } else if (inputObj.hasOwnProperty('tag')) {
            input = '#' + inputObj.tag
        } else {
            return
        }
        if (input.indexOf('comb') == -1) return
        let products = recipe.products
        if (products.length > maxCombOutputs) return
        let hasNbt = false
        products.forEach(product => {
            if (product.hasOwnProperty('tag')) hasNbt = true
        })
        if (hasNbt) return

        let id = 'gregification:comb_centrifuge/auto/' + recipeId.replace(':', '_').replace(/\//g, '_')
        let builder = allthemods.recipes.gtceu.comb_centrifuge(id)
            .itemInputs(input)
            .duration(recipe.time * combDurationPerTime)
            .EUt(combEut)

        products.forEach(product => {
            let count = product.hasOwnProperty('count') ? product.count : 1
            let chance = product.hasOwnProperty('chance') ? product.chance : 1
            let stack = (count > 1 ? count + 'x ' : '') + product.item
            if (chance >= 1) {
                builder.itemOutputs(stack)
            } else {
                builder.chancedOutput(stack, Math.round(chance * 10000), 0)
            }
        })
    })

    allthemods.recipes.gtceu.assembler('gregification:craft_comb_centrifuge')
        .itemInputs(
            'gtceu:ev_machine_hull',
            'forestry:centrifuge',
            '2x gtceu:ev_electric_motor',
            '2x gtceu:ev_conveyor_module',
            '2x #forge:gears/titanium',
            '4x #forge:plates/titanium',
            '2x #gtceu:circuits/ev'
        )
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('gtceu:comb_centrifuge')
        .duration(controllerDuration)
        .EUt(controllerEut);
})
