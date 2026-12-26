// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

GTCEuStartupEvents.registry('gtceu:recipe_type', allthemods => {
    allthemods.create('industrial_pressure_chamber')
        .category('industrial_pressure_chamber')
        .setEUIO('in') // Machine takes power IN
        .setMaxIOSize(12, 4, 4, 1) // 4 Item In, 1 Item Out, 2 Fluid In
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.CHEMICAL)	
		
	allthemods.create('pneumatic_assembler')
        .category('pneumatic_assembler')
        .setEUIO('in') // Machine takes power IN
        .setMaxIOSize(12, 4, 1, 0) // 4 Item In, 1 Item Out, 2 Fluid In
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.CHEMICAL)	

    allthemods.create('air_compressor')
        .category('air_compressor')
        .setEUIO('in')
        .setMaxIOSize(1, 0, 1, 1)
        .setSound(GTSoundEntries.COOLING)
        .setSlotOverlay(false, true, GuiTextures.FLUID_TANK_OVERLAY)        
        .setSlotOverlay(true, true, GuiTextures.FLUID_TANK_OVERLAY)        
        .setProgressBar(GuiTextures.PROGRESS_BAR_COMPRESS, FillDirection.LEFT_TO_RIGHT)
})

GTCEuStartupEvents.registry('gtceu:machine', allthemods => {
    allthemods.create('industrial_pressure_chamber', 'multiblock')
        .rotationState(RotationState.NON_Y_AXIS)
        .recipeType('industrial_pressure_chamber') 
        .appearanceBlock(GTBlocks.CASING_STEEL_SOLID)
        .machine((holder) => new CoilWorkableElectricMultiblockMachine(holder))
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_NON_PERFECT, RecipeModifier])
        .pattern(definition => FactoryBlockPattern.start()
			.aisle(' CCCCC ', '       ', '       ', '       ', '       ', '       ', '       ', ' CYCYC ', '       ')
			.aisle('CCCCCCC', ' RCCCR ', ' RGGGR ', ' ROIOR ', ' RGGGR ', ' RCCCR ', ' R   R ', 'CCCCCCC', '       ')
			.aisle('CCCCCCC', ' CCCCC ', ' G   G ', ' O   O ', ' G   G ', ' CCCCC ', '       ', 'YCCCCCY', '  CCC  ')
			.aisle('CCCCCCC', ' CCCCC ', ' G   G ', ' I   I ', ' G   G ', ' CC CC ', '   P   ', 'CCCPCCC', '  CPC  ')
			.aisle('CCCCCCC', ' CCCCC ', ' G   G ', ' O   O ', ' G   G ', ' CCCCC ', '       ', 'YCCCCCY', '  CCC  ')
			.aisle('CCCCCCC', ' RCKCR ', ' RGGGR ', ' ROIOR ', ' RGGGR ', ' RCCCR ', ' R   R ', 'CCCCCCC', '       ')
			.aisle(' CCCCC ', '       ', '       ', '       ', '       ', '       ', '       ', ' CCCCC ', '       ')
            .where('K', Predicates.controller(Predicates.blocks(definition.get())))
            .where('O', Predicates.heatingCoils())
            .where('I', Predicates.blocks('pneumaticcraft:compressed_iron_block'))
            .where('G', Predicates.blocks('gtceu:tempered_glass'))
            .where('C', Predicates.blocks('gtceu:solid_machine_casing').setMinGlobalLimited(34)
				.or(Predicates.autoAbilities(definition.getRecipeTypes()))	
				.or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1))				
			)
            .where(' ', Predicates.any())
            .where('R', Predicates.blocks('gtceu:steel_pipe_casing'))
            .where('P', Predicates.blocks('gtceu:steel_gearbox'))
            .where('Y', Predicates.blocks('gtceu:high_pressure_hazard_sign_block'))
            .build()
        )
		.workableCasingModel(
            'gtceu:block/casings/solid/machine_casing_solid_steel',
            'gtceu:block/multiblock/large_chemical_reactor'
        )				
		
	allthemods.create('pneumatic_assembler', 'multiblock')
        .rotationState(RotationState.NON_Y_AXIS)
        .recipeType('pneumatic_assembler') 
        .appearanceBlock(GTBlocks.CASING_STEEL_SOLID)
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_NON_PERFECT])
        .pattern(definition => FactoryBlockPattern.start()            
			.aisle('CCCCC', 'GGCGG', 'GGCGG', 'GGCGG', 'CCCCC')            
            .aisle('CCCCC', 'G   G', 'G   G', 'G   G', 'CCCCC')            
            .aisle('CCCCC', 'C   C', 'C   C', 'C   C', 'CCCCC')
            .aisle('CCCCC', 'G   G', 'G   G', 'G   G', 'CCCCC')
            .aisle('CCKCC', 'GGCGG', 'GGCGG', 'GGCGG', 'CCCCC')            
            .where('K', Predicates.controller(Predicates.blocks(definition.get())))
            .where('G', Predicates.blocks('gtceu:tempered_glass'))        
            .where('C', Predicates.blocks('gtceu:solid_machine_casing').setMinGlobalLimited(46)
				.or(Predicates.autoAbilities(definition.getRecipeTypes()))	
				.or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1))				
			)
            .where(' ', Predicates.any()) 
            .build()
        )
		.workableCasingModel(
            'gtceu:block/casings/solid/machine_casing_solid_steel',
            'gtceu:block/multiblock/large_chemical_reactor'
        )			
        
    allthemods.create("air_compressor", "simple")
        .tiers(GTValues.LV, GTValues.MV,GTValues.HV, GTValues.EV, GTValues.IV, GTValues.LuV, GTValues.ZPM, GTValues.UV)
        .definition((tier, builder) =>
            builder
                .rotationState(RotationState.NON_Y_AXIS)
                .recipeType("air_compressor")
                .workableTieredHullModel("gtceu:block/machines/compressor")
        );  
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
