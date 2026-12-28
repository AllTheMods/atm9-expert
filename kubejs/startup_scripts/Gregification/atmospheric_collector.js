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
        .rotationState(RotationState.NON_Y_AXIS)
        .recipeType('atmospheric_collector')         
        .appearanceBlock(GTBlocks.CASING_TUNGSTENSTEEL_ROBUST)
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_NON_PERFECT])
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('      CCCCCCC      ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ')
            .aisle(' CCCCCCCCCCCCCCCCC ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ')
            .aisle('CCCCCCCCCCCCCCCCCCC', ' CCCCC       CCCCC ', ' LLLLL       LLLLL ', ' IMIMI       IMIMI ', ' LLLLL       LLLLL ', ' MMMMM       MMMMM ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ')
            .aisle('CCCCCCCCCCCCCCCCCCC', 'CCCCCCCCCCCCCCCCCCC', 'L VVV LF   FL VVV L', 'I     IF   FI     I', 'L     LF   FL     L', 'M     MF   FM     M', '       F   F       ', '       F   F       ', '       F   F       ', '       F   F       ', '       F   F       ', '       MMMMM       ', '                   ')
            .aisle('CCCCCCCCCCCCCCCCCCC', 'CCCCCCCCCCCCCCCCCCC', 'LVVVVVLPCCCPLVVVVVL', 'M     MPOOOPM     M', 'L     LPOOOPL     L', 'M     M OOO M     M', '        GGG        ', '        GGG        ', '        GGG        ', '        OOO        ', '        OOO        ', '       MMMMM       ', '        VVV        ')
            .aisle('CCCCCCCCCCCCCCCCCCC', 'CCCCCCCCCCCCCCCCCCC', 'LVVVVVLPCCCPLVVVVVL', 'I     IPOOOPI     I', 'L     LPOOOPL     L', 'M     M OPO M     M', '        G G        ', '        G G        ', '        G G        ', '        OPO        ', '        OOO        ', '       MMMMM       ', '        VVV        ')
            .aisle('CCCCCCCCCCCCCCCCCCC', 'CCCCCCCCCCCCCCCCCCC', 'LVVVVVLPCCCPLVVVVVL', 'M     MPOOOPM     M', 'L     LPOOOPL     L', 'M     M OOO M     M', '        GGG        ', '        GGG        ', '        GGG        ', '        OOO        ', '        OOO        ', '       MMMMM       ', '        VVV        ')
            .aisle('CCCCCCCCCCCCCCCCCCC', 'CCCCCCCCCCCCCCCCCCC', 'L VVV LF   FL VVV L', 'I     IF   FI     I', 'L     LF   FL     L', 'M     MF   FM     M', '       F   F       ', '       F   F       ', '       F   F       ', '       F   F       ', '       F   F       ', '       MMMMM       ', '                   ')
            .aisle('CCCCCCCCCCCCCCCCCCC', ' CCCCC CCCCC CCCCC ', ' LLLLL       LLLLL ', ' IMIMI       IMIMI ', ' LLLLL       LLLLL ', ' MMMMM       MMMMM ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ')
            .aisle(' CCCCCCCCCCCCCCCCC ', '       CCKCC       ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ')
            .aisle('      CCCCCCC      ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ', '                   ')
            .where('K', Predicates.controller(Predicates.blocks(definition.get())))
            .where('L', Predicates.blocks('gtceu:rtm_alloy_coil_block'))
            .where('C', Predicates.blocks('gtceu:robust_machine_casing').setMinGlobalLimited(299)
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
