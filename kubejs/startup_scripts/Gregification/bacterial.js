// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
    
GTCEuStartupEvents.registry('gtceu:recipe_type', allthemods => {
    allthemods.create('bacterial_growth_chamber')
        .category('bacterial_growth_chamber')
        .setEUIO('in') // Machine takes power IN
        .setMaxIOSize(6, 3, 3, 3) // 12 Item In, 6 Item Out, 6 Fluid In, 6 Fluids Out
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.CHEMICAL)	

    allthemods.create('bacterial_vat')
        .category('bacterial_vat')
        .setEUIO('in') // Machine takes power IN
        .setMaxIOSize(6, 3, 3, 3) // 12 Item In, 6 Item Out, 6 Fluid In, 6 Fluids Out
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.CHEMICAL)	

    allthemods.create('crystal_growth_chamber')
        .category('crystal_growth_chamber')
        .setEUIO('in') // Machine takes power IN
        .setMaxIOSize(6, 3, 3, 3) // 12 Item In, 6 Item Out, 6 Fluid In, 6 Fluids Out
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.CHEMICAL)	
})

// Coil temperature check and coil EU discount for a recipe that OC_PERFECT has already overclocked.
// With 4A/16A energy hatches, OC_PERFECT overclocks to the hatches' total power, which can put a
// low-parallel recipe above the machine's voltage tier. The stock ebfOverclock then re-checks the
// tier on that overclocked recipe and cancels it ("Voltage Tier Too Low").
// Keep the stock result whenever stock accepts the recipe. When stock cancels and the coils are hot
// enough, apply only the coil EU discount. OC_PERFECT still checks the base recipe's tier first.
const bacterialVatCoilModifier = (machine, recipe) => {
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
    allthemods.create('bacterial_vat', 'multiblock')        
        .rotationState(RotationState.NON_Y_AXIS)
        .recipeTypes('bacterial_vat', 'bacterial_growth_chamber', 'crystal_growth_chamber')        
        .machine((holder) => new CoilWorkableElectricMultiblockMachine(holder))
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_PERFECT, bacterialVatCoilModifier])
        .appearanceBlock(GTBlocks.CASING_PTFE_INERT)
        .pattern(definition => FactoryBlockPattern.start()                        
            .aisle('CCCCCCC', 'GGGGGGG', 'GGGGGGG', 'GGGGGGG', 'CCCCCCC')
            .aisle('CCCCCCC', 'G     G', 'G     G', 'G     G', 'CCCCCCC')
            .aisle('CCDDDCC', 'G     G', 'G     G', 'G     G', 'CCDDDCC')
            .aisle('CCDDDCC', 'G     G', 'G     G', 'G     G', 'CCDDDCC')
            .aisle('CCDDDCC', 'G     G', 'G     G', 'G     G', 'CCDDDCC')
			.aisle('CCCCCCC', 'G     G', 'G     G', 'G     G', 'CCCCCCC')
            .aisle('CCCKCCC', 'GGGGGGG', 'GGGGGGG', 'GGGGGGG', 'CCCCCCC')            
            //.where('D', Predicates.blocks('gtceu:rtm_alloy_coil_block'))	                        
            .where('D', Predicates.heatingCoils())
            .where('K', Predicates.controller(Predicates.blocks(definition.get())))
            .where('G', Predicates.blocks('gtceu:cleanroom_glass'))
            .where('C', Predicates.blocks(GTBlocks.CASING_PTFE_INERT.get())
				.or(Predicates.autoAbilities(definition.getRecipeTypes()))	
				.or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1))				
			)
            .where(' ', Predicates.any()) 
            .build()
        )
		.workableCasingModel(
            "gtceu:block/casings/solid/machine_casing_inert_ptfe",
            "gtceu:block/multiblock/large_chemical_reactor"
        )
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
