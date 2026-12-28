// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

GTCEuStartupEvents.registry('gtceu:recipe_type', allthemods => {
    allthemods.create('empowerer')
        .category('empowerer')
        .setEUIO('in') // Machine takes power IN
        .setMaxIOSize(16, 16, 1, 1) // Item In, Item Out, Fluid In, Fluid Out
        .setProgressBar(GuiTextures.COMPRESSOR_OVERLAY, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.COMPRESSOR)
})

GTCEuStartupEvents.registry('gtceu:machine', allthemods => {    
    allthemods.create('empowerer', 'multiblock')        
        .rotationState(RotationState.NON_Y_AXIS)
        .recipeTypes('empowerer', 'reconstructor')
        .appearanceBlock(GTBlocks.CASING_PTFE_INERT)
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_NON_PERFECT])
        .pattern(definition => FactoryBlockPattern.start()                                
            .aisle('    CCCCC    ', '             ', '             ', '             ', '             ', '             ', '             ', '             ', '             ')
            .aisle('   CSSSSSC   ', '             ', '             ', '             ', '             ', '    CCCCC    ', '             ', '             ', '             ')
            .aisle('  CSSSSSSSC  ', '   C     C   ', '   R     P   ', '   R     P   ', '   R     P   ', '   CC   CC   ', '             ', '             ', '             ')
            .aisle(' CSSSSSSSSSC ', '      Q      ', '             ', '             ', '             ', '  C       C  ', '    F   F    ', '             ', '             ')
            .aisle('CSSSSSSSSSSSC', '             ', '             ', '             ', '             ', ' CC       CC ', '    F   F    ', '    FF FF    ', '             ')
            .aisle('CSSSSSSSSSSSC', '     SSS     ', '             ', '             ', '             ', ' C         C ', '             ', '     CCC     ', '             ')
            .aisle('CSSSSSSSSSSSC', ' C Q SSS Q C ', ' N    Q    D ', ' N         D ', ' N         D ', ' C    L    C ', '  FF  G  FF  ', '   FFCCCFF   ', '      L      ')
            .aisle('CSSSSSSSSSSSC', '     SSS     ', '             ', '             ', '             ', ' C         C ', '             ', '     CCC     ', '             ')
            .aisle('CSSSSSSSSSSSC', '             ', '             ', '             ', '             ', ' CC       CC ', '    F   F    ', '    FF FF    ', '             ')
            .aisle(' CSSSSSSSSSC ', '      Q      ', '             ', '             ', '             ', '  C       C  ', '    F   F    ', '             ', '             ')
            .aisle('  CSSSSSSSC  ', '   C     C   ', '   E     V   ', '   E     V   ', '   E     V   ', '   CC   CC   ', '             ', '             ', '             ')
            .aisle('   CSSSSSC   ', '             ', '             ', '             ', '             ', '    CCCCC    ', '             ', '             ', '             ')
            .aisle('    CCCCC    ', '     CKC     ', '             ', '             ', '             ', '             ', '             ', '             ', '             ')
            .where('K', Predicates.controller(Predicates.blocks(definition.get())))                                                                        
            .where('C', Predicates.blocks('gtceu:inert_machine_casing').setMinGlobalLimited(70)
				.or(Predicates.autoAbilities(definition.getRecipeTypes()))	
				.or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1))				
			)
            .where('S', Predicates.blocks('forbidden_arcanus:polished_darkstone'))
            .where('Q', Predicates.blocks('forbidden_arcanus:darkstone_pedestal'))
            .where('L', Predicates.blocks('gtceu:laminated_glass'))
            .where('G', Predicates.blocks('gtceu:tungstensteel_gearbox'))
            .where('F', Predicates.frames(GTMaterials.TungstenSteel))
            .where('R', Predicates.blocks('gtceu:restonia_block'))
            .where('P', Predicates.blocks('gtceu:palis_block'))
            .where('D', Predicates.blocks('gtceu:diamatine_block'))
            .where('V', Predicates.blocks('gtceu:void_crystal_block'))
            .where('E', Predicates.blocks('gtceu:emeradic_block'))
            .where('N', Predicates.blocks('gtceu:enori_block'))
            .where(' ', Predicates.any()) 
            .build()
        )
		.workableCasingModel(
            'gtceu:block/casings/solid/machine_casing_inert_ptfe',            
            'gtceu:block/multiblock/fusion_reactor'
        )		
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
