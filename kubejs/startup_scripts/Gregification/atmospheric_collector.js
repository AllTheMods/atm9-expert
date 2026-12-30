// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

GTCEuStartupEvents.registry('gtceu:recipe_type', allthemods => {
    allthemods.create('atmospheric_collector')
        .category('atmospheric_collector')
        .setEUIO('in') // Machine takes power IN
        .setMaxIOSize(1, 0, 0, 1) // Item In, Item Out, Fluid In, Fluid Out
        .setProgressBar(GuiTextures.COMPRESSOR_OVERLAY, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.COMPRESSOR)
})

GTCEuStartupEvents.registry('gtceu:machine', allthemods => {    
    allthemods.create('atmospheric_collector', 'multiblock')        
        .rotationState(RotationState.ALL)
        .recipeType('atmospheric_collector')         
        .appearanceBlock(GTBlocks.CASING_TUNGSTENSTEEL_ROBUST)
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_NON_PERFECT, Java.loadClass('com.gtextras.api.GTX').coilBonus(COIL_DISCOUNT.perTier, 3)])
        .additionalDisplay(Java.loadClass('com.gtextras.api.GTX').coilBonusLine(COIL_DISCOUNT.perTier, 3))
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('      CCCCCCC      ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ')
            .aisle(' CCCCCCCCCCCCCCCCC ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ')
            .aisle('CCCCCCCCCCCCCCCCCCC', ' CCCCC       CCCCC ', ' LLLLL OOOOO LLLLL ', ' IMIMI FGGGF IMIMI ', ' LLLLL FGGGF LLLLL ', ' MMMMM FGGGF MMMMM ', '       MMMMM       ', '                   ')
            .aisle('CCCCCCCCCCCCCCCCCCC', 'CCCCCCCCCCCCCCCCCCC', 'L VVV LOOOOOL VVV L', 'I     I     I     I', 'L     L     L     L', 'M     M     M     M', '       MOOOM       ', '                   ')
            .aisle('CCCCCCCCCCCCCCCCCCC', 'CCCCCCCCCCCCCCCCCCC', 'LVVVVVLOOOOOLVVVVVL', 'M     M     M     M', 'L     L     L     L', 'M     M     M     M', '       MOVOM       ', '        PPP        ')
            .aisle('CCCCCCCCCCCCCCCCCCC', 'CCCCCCCCCCCCCCCCCCC', 'LVVVVVLOOOOOLVVVVVL', 'I     P     P     I', 'L     L     L     L', 'M     M     M     M', '       MOVOM       ', '        PVP        ')
            .aisle('CCCCCCCCCCCCCCCCCCC', 'CCCCCCCCCCCCCCCCCCC', 'LVVVVVLOOOOOLVVVVVL', 'M     M     M     M', 'L     L     L     L', 'M     M     M     M', '       MOVOM       ', '        PPP        ')
            .aisle('CCCCCCCCCCCCCCCCCCC', 'CCCCCCCCCCCCCCCCCCC', 'L VVV LOOOOOL VVV L', 'I     I     I     I', 'L     L     L     L', 'M     M     M     M', '       MOOOM       ', '                   ')
            .aisle('CCCCCCCCCCCCCCCCCCC', ' CCCCC CCCCC CCCCC ', ' LLLLL OOOOO LLLLL ', ' IMIMI FGGGF IMIMI ', ' LLLLL FGGGF LLLLL ', ' MMMMM FGGGF MMMMM ', '       MMMMM       ', '                   ')
            .aisle(' CCCCCCCCCCCCCCCCC ', '       CCKCC       ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ')
            .aisle('      CCCCCCC      ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ')
            .where('K', Predicates.controller(Predicates.blocks(definition.get())))
            .where('L', Java.loadClass('com.gtextras.api.GTX').heatingCoils(3))
            .where('C', Predicates.blocks('gtceu:robust_machine_casing').setMinGlobalLimited(290)
                .or(Predicates.autoAbilities(definition.getRecipeTypes()))
                .or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1)))
            .where(' ', Predicates.any())
            .where('M', Predicates.blocks('gtceu:luv_machine_casing'))
            .where('I', Predicates.blocks('gtceu:extreme_engine_intake_casing'))
            .where('V', Predicates.blocks('gtceu:heat_vent'))
            .where('P', Predicates.blocks('gtceu:tungstensteel_pipe_casing'))
            .where('O', Predicates.blocks('gtceu:frostproof_machine_casing'))
            .where('G', Predicates.blocks('gtceu:laminated_glass'))
            .where('F', Predicates.blocks('gtceu:rhodium_plated_palladium_frame'))
            .build()
        )
		.workableCasingModel(
            'gtceu:block/casings/solid/machine_casing_robust_tungstensteel',            
            'gtceu:block/multiblock/fusion_reactor'
        )		
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
