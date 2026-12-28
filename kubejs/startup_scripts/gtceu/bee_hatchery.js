// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

GTCEuStartupEvents.registry('gtceu:recipe_type', allthemods => {
    allthemods.create('bee_hatchery')
        .category('multiblock')
        .setEUIO('in')
        .setMaxIOSize(9, 2, 3, 1)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.ASSEMBLER)
})

GTCEuStartupEvents.registry('gtceu:machine', allthemods => {
    allthemods.create('bee_hatchery', 'multiblock')
        .rotationState(RotationState.NON_Y_AXIS)
        .recipeTypes('bee_hatchery')
        .appearanceBlock(() => Block.getBlock('forestry:alveary_plain'))
        .recipeModifiers([GTRecipeModifiers.OC_NON_PERFECT, GTRecipeModifiers.PARALLEL_HATCH])
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('    CCCCC    ', '    CCCCC    ', '    CCCCC    ', '      C      ', '             ', '             ', '             ', '             ', '             ', '             ', '             ', '             ')
            .aisle('   CCCCCCC   ', '   C#####C   ', '   C#####C   ', '   CCCCCCC   ', '   CGCGCGC   ', '    GCGCG    ', '      C      ', '             ', '             ', '             ', '             ', '             ')
            .aisle('  CCCCCCCCC  ', '  C#######C  ', '  C#######C  ', '  CC#####CC  ', '  CG#####GC  ', '   GG###GG   ', '   CCCCCCC   ', '     CCC     ', '             ', '             ', '             ', '             ')
            .aisle(' CCCCCCCCCCC ', ' C##H###H##C ', ' C##H###H##C ', ' CC#H###H#CC ', ' CG#A###A#GC ', '  G#######G  ', '  CC#####CC  ', '   CC###CC   ', '    CCCCC    ', '             ', '             ', '             ')
            .aisle('CCCCCCCCCCCCC', 'C###########C', 'C###########C', ' C#########C ', ' G#########G ', ' GG#######GG ', '  C#######C  ', '   C#####C   ', '   CC###CC   ', '    CCCCC    ', '      C      ', '             ')
            .aisle('CCCCCCCCCCCCC', 'C####GGG####C', 'C####GGG####C', ' C###GGG###C ', ' C###GGG###C ', ' C###GGG###C ', '  C##GGG##C  ', '  C##GGG##C  ', '   C#####C   ', '    CCCCC    ', '     CCC     ', '      C      ')
            .aisle('CCCCCCCCCCCCC', 'C##H#GHG#H##C', 'C##H#GHG#H##C', 'CC#H#GHG#H#CC', ' G#A#GHG#A#G ', ' G###GHG###G ', ' CC##GHG##CC ', '  C##GHG##C  ', '   C##A##C   ', '    CCCCC    ', '    CCCCC    ', '     CCC     ')
            .aisle('CCCCCCCCCCCCC', 'C####GGG####C', 'C####GGG####C', ' C###GGG###C ', ' C###GGG###C ', ' C###GGG###C ', '  C##GGG##C  ', '  C##GGG##C  ', '   C#####C   ', '    CCCCC    ', '     CCC     ', '      C      ')
            .aisle('CCCCCCCCCCCCC', 'C###########C', 'C###########C', ' C#########C ', ' G#########G ', ' GG#######GG ', '  C#######C  ', '   C#####C   ', '   CC###CC   ', '    CCCCC    ', '      C      ', '             ')
            .aisle(' CCCCCCCCCCC ', ' C##H###H##C ', ' C##H###H##C ', ' CC#H###H#CC ', ' CG#A###A#GC ', '  G#######G  ', '  CC#####CC  ', '   CC###CC   ', '    CCCCC    ', '             ', '             ', '             ')
            .aisle('  CCCCCCCCC  ', '  C#######C  ', '  C#######C  ', '  CC#####CC  ', '  CG#####GC  ', '   GG###GG   ', '   CCCCCCC   ', '     CCC     ', '             ', '             ', '             ', '             ')
            .aisle('   CCCCCCC   ', '   C#####C   ', '   C#####C   ', '   CCCCCCC   ', '   CGCGCGC   ', '    GCGCG    ', '      C      ', '             ', '             ', '             ', '             ', '             ')
            .aisle('    CCCCC    ', '    CCKCC    ', '    CCCCC    ', '      C      ', '             ', '             ', '             ', '             ', '             ', '             ', '             ', '             ')
            .where('K', Predicates.controller(Predicates.blocks(definition.get())))
            .where('#', Predicates.air())
            .where('C', Predicates.blocks('forestry:alveary_plain').setMinGlobalLimited(366)
                .or(Predicates.autoAbilities(definition.getRecipeTypes()))
                .or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1)))
                        .where('G', Predicates.blocks('gtceu:tempered_glass'))
            .where('H', Predicates.blocks('minecraft:honey_block'))
            .where('A', Predicates.blocks('minecraft:glowstone'))
            .build())
        .workableCasingModel(
            'forestry:block/apiculture/alveary.plain',
            'gtceu:block/multiblock/implosion_compressor')
})

