// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

GTCEuStartupEvents.registry('gtceu:recipe_type', allthemods => {
    allthemods.create('industrial_energizer')
        .category('fabricator')
        .setEUIO('in') // Machine takes power IN
        .setMaxIOSize(12, 4, 0, 0) // Item In, Item Out, Fluid In, Fluid Out
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.CHEMICAL)	
})

// Coil temperature check and coil EU discount for a recipe that OC_PERFECT has already overclocked.
// With 4A/16A energy hatches, OC_PERFECT overclocks to the hatches' total power, which can put a
// low-parallel recipe above the machine's voltage tier. The stock ebfOverclock then re-checks the
// tier on that overclocked recipe and cancels it ("Voltage Tier Too Low").
// Keep the stock result whenever stock accepts the recipe. When stock cancels and the coils are hot
// enough, apply only the coil EU discount. OC_PERFECT still checks the base recipe's tier first.
const industrialEnergizerCoilModifier = (machine, recipe) => {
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

GTCEuStartupEvents.registry('gtceu:machine', allthemods => {
    allthemods.create('industrial_energizer', 'multiblock')
        .rotationState(RotationState.NON_Y_AXIS)
        .recipeType('industrial_energizer') 
        .machine((holder) => new CoilWorkableElectricMultiblockMachine(holder))
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_PERFECT, industrialEnergizerCoilModifier])
        .pattern(definition => FactoryBlockPattern.start()            
			.aisle('CCCCCCC', 'CGGGGGC', 'CGGGGGC', 'CGGGGGC', 'CGGGGGC', 'CGGGGGC', 'CCCCCCC')
			.aisle('CCCCCCC', 'G     G', 'G     G', 'G     G', 'G     G', 'GAAAAAG', 'CCCCCCC')
			.aisle('CCCCCCC', 'G     G', 'G     G', 'G     G', 'G     G', 'GAAAAAG', 'CCCCCCC')
			.aisle('CCCCCCC', 'G  P  G', 'G  P  G', 'G  W  G', 'G     G', 'GAAAAAG', 'CCCCCCC')
			.aisle('CCCCCCC', 'G     G', 'G     G', 'G     G', 'G     G', 'GAAAAAG', 'CCCCCCC')
			.aisle('CCCCCCC', 'G     G', 'G     G', 'G     G', 'G     G', 'GAAAAAG', 'CCCCCCC')
			.aisle('CCCKCCC', 'CGGGGGC', 'CGGGGGC', 'CGGGGGC', 'CGGGGGC', 'CGGGGGC', 'CCCCCCC')
            .where('A', Predicates.heatingCoils())           
			.where('W', Predicates.blocks('powah:energizing_orb'))			            
            .where('P', Predicates.blocks('gtceu:ptfe_pipe_casing'))
            .where('K', Predicates.controller(Predicates.blocks(definition.get())))
            .where('G', Predicates.blocks('gtceu:cleanroom_glass'))
            .where('C', Predicates.blocks('gtceu:inert_machine_casing')
				.or(Predicates.autoAbilities(definition.getRecipeTypes()))	
				.or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1))				
			)
            .where(' ', Predicates.any()) 
            .build()
        )
		.workableCasingModel(
            'gtceu:block/casings/solid/machine_casing_inert_ptfe',
            'gtceu:block/multiblock/large_chemical_reactor'
        )		
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
