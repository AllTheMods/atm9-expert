// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

GTCEuStartupEvents.registry('gtceu:recipe_type', allthemods => {
    allthemods.create('component_assembler')
        .category('multiblock')
        .setEUIO('in')
        .setMaxIOSize(15, 9, 3, 0)
        .setHasResearchSlot(true)
        .setProgressBar(GuiTextures.PROGRESS_BAR_CIRCUIT, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.ASSEMBLER)
})

GTCEuStartupEvents.registry('gtceu:machine', allthemods => {
    allthemods.create('component_assembler', 'multiblock')
        .rotationState(RotationState.NON_Y_AXIS)
        .recipeTypes('component_assembler', 'circuit_assembler')
        .appearanceBlock(() => Block.getBlock('gtceu:lithography_hull_casing'))
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_PERFECT])
        .tooltips(
            Component.literal('§7A lithography scanner that prints circuit components in bulk.'),
            Component.literal('§7Also runs circuit assembler recipes. Use a screwdriver to switch recipe type.'),
            Component.literal('§7Accepts any energy hatch, the recipe decides the voltage it needs.'),
            Component.literal('§7Overclocks perfectly: each tier is four times faster for four times the power.'),
            Component.literal('§7Recipes need a sterile cleanroom: fit a sterile cleaning maintenance hatch.'),
            Component.literal('§7Computer and mainframe circuits need research: fit a data access hatch.')
        )
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('          CCCCC ', '          CCCCC ', '          CCCCC ', '          CCCCC ', '          CCCCC ', '                ', '                ', '                ', '                ', '                ', '                ', '                ', '                ')
            .aisle('CCCCCC   CCCCCCC', 'CCCCCC   CC###CC', '         CC###CC', '         CC###CC', '         CCCCCCC', '          C   C ', '          C   C ', '          C   C ', '          G   G ', '                ', '                ', '                ', '                ')
            .aisle('CCCCCCCCCCCCCCCC', ' CCC CC CC#####C', ' CCC  C CC#####C', ' CCC  C CC#####C', ' CCC  CCCCCCCCCC', ' OOO  OCO       ', ' SSS  OGO       ', ' SGS  OCO       ', ' SGS  CCC       ', ' SSS            ', ' SSS            ', '                ', '                ')
            .aisle('CCCCCCCCCCCCCCCC', 'CC#CCC   C#####C', 'CC#CC    G#####G', 'CC#CC C CC#####C', 'CC#CC CCCCCCCCCC', 'OO#OOOO#OOOOOO  ', 'SS#SOOO#OOOOOO  ', 'SS#SOOO#OOOOOO  ', 'SS#SS CCC  OOO  ', 'SS#SS      OOO  ', 'SSSSS      OOO  ', ' SSS            ', '                ')
            .aisle('CCCCCCCCCCCCCCCC', 'C###CC   C#####C', 'C###C    G#####G', 'C###C C CC#####C', 'C###C CCCCCC#CCC', 'O###OOO#OOOO#O  ', 'S############O  ', 'G###OOO#OOOO#O  ', 'G###G CCC  O#O  ', 'S###S      O#O  ', 'SSSSS      OGO  ', ' SSS        O   ', '  G             ')
            .aisle('CCCCCCCCCCCCCCCC', 'CC#CCC   C#####C', 'CC#CC    G#####G', 'CC#CC C CC#####C', 'CC#CC CCCCCCCCCC', 'OO#OOOO#OOOOOO  ', 'SS#SOOO#OOOOOO  ', 'SS#SOOO#OOOOOO  ', 'SS#SS CCC  OOO  ', 'SS#SS      OOO  ', 'SSSSS      OOO  ', ' SSS            ', '                ')
            .aisle('CCCCCCCCCCCCCCCC', ' CCC CC CC#####C', ' CCC  C CC#####C', ' CCC  C CC#####C', ' CCC  CCCCCCCCCC', ' OOO  OCO       ', ' SSS  OGO       ', ' SGS  OCO       ', ' SGS  CCC       ', ' SSS            ', ' SSS            ', '                ', '                ')
            .aisle('CCCCCC   CCCCCCC', 'CCCCCC   CC###CC', '         CC###CC', '         CC###CC', '         CCCCCCC', '          C   C ', '          C   C ', '                ', '                ', '                ', '                ', '                ', '                ')
            .aisle('          CCCCC ', '          CCCCC ', '          CCKCC ', '          CCCCC ', '          CCCCC ', '                ', '                ', '                ', '                ', '                ', '                ', '                ', '                ')
            .where('K', Predicates.controller(Predicates.blocks(definition.get())))
            .where('#', Predicates.air())
            .where('C', Predicates.blocks('gtceu:lithography_hull_casing').setMinGlobalLimited(382)
                .or(Predicates.autoAbilities(definition.getRecipeTypes()))
                .or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.DATA_ACCESS, PartAbility.OPTICAL_DATA_RECEPTION).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1))
                .or(Predicates.abilities(PartAbility.SUBSTATION_INPUT_ENERGY).setMaxGlobalLimited(1))
                .or(Predicates.abilities(PartAbility.INPUT_LASER).setMaxGlobalLimited(1)))
            .where('O', Predicates.blocks('gtceu:optics_barrel_casing'))
            .where('S', Predicates.blocks('gtceu:excimer_laser_casing'))
            .where('G', Predicates.blocks('gtceu:laminated_glass'))
            .build())
        .workableCasingModel(
            'gtceu:block/casings/lithography_hull_casing/lithography_hull_casing',
            'gtceu:block/multiblock/component_assembler')
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
