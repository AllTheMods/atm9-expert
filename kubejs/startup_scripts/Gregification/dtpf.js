// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

StartupEvents.registry('item', allthemods => {
    allthemods.create('gtceu:megaseed')
        .displayName('Megaseed')

    allthemods.create('gtceu:hyper_intelligent_neuron')
        .displayName('Hyper Intelligent Neuron')

    allthemods.create('gtceu:dimensional_anchor')
        .displayName('Dimensional Anchor')
        .modelJson({
            parent: 'minecraft:item/generated',
            textures: { layer0: 'gtceu:item/dimensional_anchor' },
            overrides: [
                { predicate: { custom_model_data: 1 }, model: 'gtceu:item/dimensional_anchor_35c' },
                { predicate: { custom_model_data: 2 }, model: 'gtceu:item/dimensional_anchor_hohenheim' },
                { predicate: { custom_model_data: 3 }, model: 'gtceu:item/dimensional_anchor_gtnh' }
            ]
        })

    allthemods.create('gtceu:nanites')
        .displayName('Nanites')
});

StartupEvents.registry('block', allthemods => {
    allthemods.create('gtceu:hyperneural_casing')
        .displayName('Hyperneural Casing')
        .hardness(1.0)
        .resistance(10.0)
        .soundType('metal')
        .tagBlock('gtceu:casings');

    allthemods.create('gtceu:neural_pillar_core')
        .displayName('Neural Pillar Core')
        .hardness(1.0)
        .resistance(10.0)
        .soundType('metal')
        .tagBlock('gtceu:casings');
});

GTCEuStartupEvents.registry('gtceu:recipe_type', allthemods => {
    allthemods.create('dimensionally_transcendent_trader')
        .category('dimensionally_transcendent_trader')
        .setEUIO('in')
        .setMaxIOSize(6, 1, 3, 1)
        .setSound(GTSoundEntries.ASSEMBLER)
        .setSlotOverlay(false, true, GuiTextures.FLUID_TANK_OVERLAY)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ASSEMBLER, FillDirection.LEFT_TO_RIGHT)

    allthemods.create('dimensional_scanner')
        .category('dimensional_scanner')
        .setEUIO('in')
        .setMaxIOSize(2, 2, 1, 0)
        .setSound(GTSoundEntries.SCIENCE)
        .setSlotOverlay(false, true, GuiTextures.FLUID_TANK_OVERLAY)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)

    allthemods.create('hyper_neuron_cultivator')
        .category('hyper_neuron_cultivator')
        .setEUIO('in')
        .setMaxIOSize(3, 1, 2, 0)
        .setSound(GTSoundEntries.CHEMICAL)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
});

GTCEuStartupEvents.registry('gtceu:machine', allthemods => {
    allthemods.create('dimensionally_transcendent_trader', 'simple')
        .tiers(GTValues.LuV, GTValues.UV)
        .definition((tier, builder) =>
            builder
                .rotationState(RotationState.NON_Y_AXIS)
                .recipeType('dimensionally_transcendent_trader')
                .workableTieredHullModel('gtceu:block/machines/assembler')
        );

    allthemods.create('dimensional_scanner', 'simple')
        .tiers(GTValues.LuV, GTValues.ZPM, GTValues.UV)
        .definition((tier, builder) =>
            builder
                .rotationState(RotationState.NON_Y_AXIS)
                .recipeType('dimensional_scanner')
                .workableTieredHullModel('gtceu:block/machines/scanner')
        );

    allthemods.create('hyper_neuron_cultivator', 'multiblock')
        .rotationState(RotationState.NON_Y_AXIS)
        .recipeType('hyper_neuron_cultivator')
        .appearanceBlock(() => Block.getBlock('gtceu:hyperneural_casing'))
        .recipeModifiers([GTRecipeModifiers.OC_NON_PERFECT])
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('               ', '               ', '               ', '               ', '               ', '               ', '               ', '       P       ', '               ', '               ', '               ', '               ', '               ', '  P         P  ', '               ')
            .aisle('               ', '               ', '               ', '               ', '               ', '               ', '               ', '       C       ', '               ', '               ', '               ', '               ', '  C         C  ', '               ', '               ')
            .aisle('    CCCCCCC    ', '               ', '               ', '               ', '               ', '               ', '               ', '               ', '       C       ', '               ', '               ', '               ', '  C         C  ', '  C         C  ', ' P           P ')
            .aisle('   CCCCCCCCC   ', '               ', '               ', '               ', '               ', '               ', '               ', '               ', '       C       ', '               ', '               ', 'PCCC       CCCP', '               ', '               ', '               ')
            .aisle('  CCCCCCCCCCC  ', '     CCCCC     ', '               ', '               ', '               ', '               ', '               ', '               ', '      CGC      ', '      GCG      ', '    C GGG C    ', '               ', '               ', '               ', '               ')
            .aisle('  CCCCCCCCCCC  ', '    C     C    ', '               ', '               ', '               ', '               ', '               ', '      GGG      ', '     CG GC     ', '     C   C     ', '     CG GC     ', '      GGG      ', '               ', '               ', '               ')
            .aisle('  CCCCCCCCCCC  ', '    C     C    ', '       C       ', '       C       ', '               ', '       C       ', '      CCC      ', '     GC CG     ', '    CG   GC    ', '    G     G    ', '    GG   GG    ', '     GC CG     ', '      CCC      ', '               ', '               ')
            .aisle('  CCCCCCCCCCC  ', '    C  P  C    ', '      CPC      ', '      CPC      ', '       P       ', '      CPC      ', '      CCC      ', 'PC   G   G   CP', '  CCG     GCC  ', '    C  P  C    ', '    G     G    ', '     G   G     ', '      CCC      ', '               ', '               ')
            .aisle('  CCCCCCCCCCC  ', '    C     C    ', '       C       ', '       C       ', '               ', '       C       ', '      CCC      ', '     GC CG     ', '    CG   GC    ', '    G     G    ', '    GG   GG    ', '     GC CG     ', '      CCC      ', '               ', '               ')
            .aisle('  CCCCCCCCCCC  ', '    C     C    ', '               ', '               ', '               ', '               ', '               ', '      GGG      ', '     CG GC     ', '     C   C     ', '     CG GC     ', '      GGG      ', '               ', '               ', '               ')
            .aisle('  CCCCCCCCCCC  ', '     CCKCC     ', '               ', '               ', '               ', '               ', '               ', '               ', '      CGC      ', '      GCG      ', '    C GGG C    ', '               ', '               ', '               ', '               ')
            .aisle('   CCCCCCCCC   ', '               ', '               ', '               ', '               ', '               ', '               ', '               ', '       C       ', '               ', '               ', 'PCCC       CCCP', '               ', '               ', '               ')
            .aisle('    CCCCCCC    ', '               ', '               ', '               ', '               ', '               ', '               ', '               ', '       C       ', '               ', '               ', '               ', '  C         C  ', '  C         C  ', ' P           P ')
            .aisle('               ', '               ', '               ', '               ', '               ', '               ', '               ', '       C       ', '               ', '               ', '               ', '               ', '  C         C  ', '               ', '               ')
            .aisle('               ', '               ', '               ', '               ', '               ', '               ', '               ', '       P       ', '               ', '               ', '               ', '               ', '               ', '  P         P  ', '               ')
            .where('K', Predicates.controller(Predicates.blocks(definition.get())))
            .where('P', Predicates.blocks('gtceu:neural_pillar_core'))
            .where('C', Predicates.blocks('gtceu:hyperneural_casing').setMinGlobalLimited(210)
                .or(Predicates.autoAbilities(definition.getRecipeTypes()))
                .or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
            )
            .where(' ', Predicates.any())
            .where('G', Predicates.blocks('gtceu:tempered_glass'))
            .build()
        )
        .workableCasingModel(
            'gtceu:block/casings/hyperneural_casing/hyperneural_casing',
            'gtceu:block/multiblock/hyper_neuron_cultivator'
        )
});
// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
