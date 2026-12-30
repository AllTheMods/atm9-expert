// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const GTExtras = Java.loadClass('com.gtextras.api.GTX');

    const exchangeDuration = 2;
    const exchangeEut = HV;

    const packGases = [
        { input: '#forge:saturated_tau', fluid: 'gtceu:saturated_tau', gas: 'kubejs:saturated_tau_gas' },
        { input: '#forge:compressed_air', fluid: 'gtceu:compressed_air', gas: 'kubejs:compressed_air_gas' },
        { input: '#forge:polonium', fluid: 'gtceu:polonium', gas: 'mekanism:polonium' },
        { input: '#forge:plutonium', fluid: 'gtceu:plutonium', gas: 'mekanism:plutonium' },
        { input: '#forge:nuclear_waste', fluid: 'gtceu:nuclear_waste', gas: 'mekanism:nuclear_waste' },
        { input: '#forge:spent_nuclear_waste', fluid: 'gtceu:spent_nuclear_waste', gas: 'mekanism:spent_nuclear_waste' }
    ];

    const gases = packGases.slice();
    const movedRecipes = [];

    allthemods.forEachRecipe({ type: 'mekanism:rotary' }, rawRecipe => {
        let recipeId = String(rawRecipe.getId());
        try {
            let recipe = JSON.parse(rawRecipe.json);
            if (!recipe.gasInput || !recipe.gasOutput || !recipe.fluidInput || !recipe.fluidOutput) return;
            if (recipe.gasInput.amount !== recipe.fluidOutput.amount || recipe.fluidInput.amount !== recipe.gasOutput.amount) return;
            gases.push({
                input: recipe.fluidInput.tag ? '#' + recipe.fluidInput.tag : recipe.fluidInput.fluid,
                fluid: recipe.fluidOutput.fluid,
                gas: recipe.gasOutput.gas
            });
            movedRecipes.push(recipeId);
        } catch (err) {
            console.error(`FAILED recipe ID: ${recipeId} — ${err}`);
        }
    });

    gases.forEach(entry => {
        let gregFluid = 'gtceu:' + entry.input.split(':')[1];
        GTExtras.gasFluid(entry.gas, entry.fluid);
        GTExtras.fluidGas(entry.fluid, entry.gas);
        if (Fluid.exists(gregFluid)) GTExtras.fluidGas(gregFluid, entry.gas);

        allthemods.recipes.gtceu.phase_exchanger('gregification:phase_exchanger/' + entry.gas.split(':')[1])
            .inputFluids(entry.input + ' 1')
            .outputFluids(entry.fluid + ' 1')
            .addDataString('gas', entry.gas)
            .duration(exchangeDuration)
            .EUt(exchangeEut);
    });

    movedRecipes.forEach(recipeId => allthemods.remove({ id: recipeId }));
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
