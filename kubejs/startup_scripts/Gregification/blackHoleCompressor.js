// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

GTCEuStartupEvents.registry('gtceu:recipe_type', allthemods => {
    allthemods.create('black_hole_compressor')
        .category('black_hole_compressor')
        .setEUIO('in') // Machine takes power IN
        .setMaxIOSize(12, 3, 3, 3) // Item In, Item Out, Fluid In, Fluid Out
        .setProgressBar(GuiTextures.COMPRESSOR_OVERLAY, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.COMPRESSOR)	
})

GTCEuStartupEvents.registry('gtceu:machine', allthemods => {    
    allthemods.create('black_hole_compressor', 'multiblock')        
        .rotationState(RotationState.NON_Y_AXIS)
        .recipeTypes('black_hole_compressor', 'compressor')
        .appearanceBlock(GTBlocks.CASING_PTFE_INERT)
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_PERFECT])
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('    CCCCC    ', '    GGCGG    ', '    GGCGG    ', '   CCCCCCC   ', '   GGGCGGG   ', '      C      ', '             ', '             ', '             ')
            .aisle('   CCLLLCC   ', '   GG   GG   ', '   GG   GG   ', '  CCCCCCCCC  ', '  GG     GG  ', '    GGCGG    ', '      C      ', '             ', '             ')
            .aisle('  CCCCCCCCC  ', '  GG     GG  ', '  GG     GG  ', ' CCCCCCCCCCC ', ' GG       GG ', '   GG   GG   ', '     GCG     ', '      C      ', '             ')
            .aisle(' CC       CC ', ' GG       GG ', ' GG  GGG  GG ', 'CCCCCCCCCCCCC', 'GG   GGG   GG', '  GG     GG  ', '    GG GG    ', '      C      ', '      C      ')
            .aisle('CCC       CCC', 'GG   GGG   GG', 'GG  G   G  GG', 'CCCCC   CCCCC', 'GG  G   G  GG', ' GG  GGG  GG ', '   GG   GG   ', '     G G     ', '     CCC     ')
            .aisle('CLC  CCC  CLC', 'GG  G   G  GG', 'GG G     G GG', 'CCCC     CCCC', 'G  G     G  G', ' G  G   G  G ', '  GG CCC GG  ', '    GLLLG    ', '    CACAC    ')
            .aisle('CLC  CCC  CLC', 'C   G   G   C', 'C  G     G  C', 'CCCC     CCCC', 'C  G     G  C', 'CC  G   G  CC', ' CC  CCC  CC ', '  CC LCL CC  ', '   CCCCCCC   ')
            .aisle('CLC  CCC  CLC', 'GG  G   G  GG', 'GG G     G GG', 'CCCC     CCCC', 'G  G     G  G', ' G  G   G  G ', '  GG CCC GG  ', '    GLLLG    ', '    CACAC    ')
            .aisle('CCC       CCC', 'GG   GGG   GG', 'GG  G   G  GG', 'CCCCC   CCCCC', 'GG  G   G  GG', ' GG  GGG  GG ', '   GG   GG   ', '     G G     ', '     CCC     ')
            .aisle(' CC       CC ', ' GG       GG ', ' GG  GGG  GG ', 'CCCCCCCCCCCCC', 'GG   GGG   GG', '  GG     GG  ', '    GG GG    ', '      C      ', '      C      ')
            .aisle('  CCCCCCCCC  ', '  GG     GG  ', '  GG     GG  ', ' CCCCCCCCCCC ', ' GG       GG ', '   GG   GG   ', '     GCG     ', '      C      ', '             ')
            .aisle('   CCLLLCC   ', '   GG   GG   ', '   GG   GG   ', '  CCCCCCCCC  ', '  GG     GG  ', '    GGCGG    ', '      C      ', '             ', '             ')
            .aisle('    CCCCC    ', '    GGCGG    ', '    GGCGG    ', '   CCCKCCC   ', '   GGGCGGG   ', '      C      ', '             ', '             ', '             ')
            .where('K', Predicates.controller(Predicates.blocks(definition.get())))
            .where('O', Predicates.heatingCoils())
            .where('L', Predicates.blocks('gtceu:superconducting_coil'))
            .where('G', Predicates.blocks('gtceu:fusion_glass'))
            .where('C', Predicates.blocks('gtceu:inert_machine_casing').setMinGlobalLimited(245)
				.or(Predicates.autoAbilities(definition.getRecipeTypes()))	
				.or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1))				
			)
            .where(' ', Predicates.any())
            .where('A', Predicates.blocks('draconicevolution:awakened_draconium_block'))
            .build()
        )
		.workableCasingModel(
            'gtceu:block/casings/solid/machine_casing_inert_ptfe',            
            'gtceu:block/multiblock/fusion_reactor'
        )		
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
