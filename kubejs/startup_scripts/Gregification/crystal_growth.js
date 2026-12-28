// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

GTCEuStartupEvents.registry('gtceu:recipe_type', allthemods => {
    allthemods.create('crystal_growth_chamber')
        .category('crystal_growth_chamber')
        .setEUIO('in')
        .setMaxIOSize(9, 3, 4, 3)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.CHEMICAL)
})

GTCEuStartupEvents.registry('gtceu:machine', allthemods => {
    allthemods.create('crystal_growth_chamber', 'multiblock')
        .rotationState(RotationState.NON_Y_AXIS)
        .recipeTypes('crystal_growth_chamber')
        .machine((holder) => new CoilWorkableElectricMultiblockMachine(holder))
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_PERFECT, RecipeModifier])
        .appearanceBlock(GTBlocks.CASING_HSSE_STURDY)
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('   CCC   ', '   CCC   ', '   DCD   ', '   DCD   ', '   CCC   ', '         ', '         ', '         ', '         ', '         ', '         ', '         ')
            .aisle(' CCCCCCC ', ' FC   CF ', ' FD   DF ', ' FD   DF ', ' CCCCCCC ', ' F     F ', ' F     F ', ' F     F ', ' F     F ', ' F     F ', ' C     C ', '         ')
            .aisle(' CCCCCCC ', ' C     C ', ' D     D ', ' D     D ', ' CCCCCCC ', '  FLLLF  ', '  FLLLF  ', '  FLLLF  ', '  FLLLF  ', '  FLLLF  ', '  CCCCC  ', '         ')
            .aisle('CCCCCCCCC', 'C  III  C', 'D  III  D', 'D       D', 'CCC   CCC', '  L S L  ', '  L S L  ', '  L S L  ', '  L   L  ', '  L   L  ', '  CCCCC  ', '    G    ')
            .aisle('CCCCCCCCC', 'C  III  C', 'C  IMI  C', 'C   S   C', 'CCC S CCC', '  LSSSL  ', '  LSSSL  ', '  LSSSL  ', '  L S L  ', '  L F L  ', '  CCGCC  ', '   GGG   ')
            .aisle('CCCCCCCCC', 'C  III  C', 'D  III  D', 'D       D', 'CCC   CCC', '  L S L  ', '  L S L  ', '  L S L  ', '  L   L  ', '  L   L  ', '  CCCCC  ', '    G    ')
            .aisle(' CCCCCCC ', ' C     C ', ' D     D ', ' D     D ', ' CCCCCCC ', '  FLLLF  ', '  FLLLF  ', '  FLLLF  ', '  FLLLF  ', '  FLLLF  ', '  CCCCC  ', '         ')
            .aisle(' CCCCCCC ', ' FC   CF ', ' FD   DF ', ' FD   DF ', ' CCCCCCC ', ' F     F ', ' F     F ', ' F     F ', ' F     F ', ' F     F ', ' C     C ', '         ')
            .aisle('   CCC   ', '   CKC   ', '   DCD   ', '   DCD   ', '   CCC   ', '         ', '         ', '         ', '         ', '         ', '         ', '         ')
            .where('K', Predicates.controller(Predicates.blocks(definition.get())))
            .where('C', Predicates.blocks('gtceu:sturdy_machine_casing').setMinGlobalLimited(153)
                .or(Predicates.autoAbilities(definition.getRecipeTypes()))
                .or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1))
            )
            .where('D', Predicates.heatingCoils())
            .where('I', Predicates.blocks('alltheores:iridium_block')
                .or(Predicates.blocks('gtceu:iridium_block')))
            .where('S', Predicates.blocks('alltheores:sapphire_block')
                .or(Predicates.blocks('gtceu:sapphire_block')))
            .where('M', Predicates.blocks('minecraft:glowstone'))
            .where('L', Predicates.blocks('gtceu:laminated_glass'))
            .where('G', Predicates.blocks('gtceu:tungstensteel_gearbox'))
            .where('F', Predicates.frames(GTMaterials.RhodiumPlatedPalladium))
            .where(' ', Predicates.any())
            .build()
        )
        .workableCasingModel(
            'gtceu:block/casings/solid/machine_casing_sturdy_hsse',
            'gtceu:block/multiblock/electric_blast_furnace'
        )
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
