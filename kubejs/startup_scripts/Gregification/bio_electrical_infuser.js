// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

StartupEvents.registry('block', allthemods => {
    allthemods.create('gtceu:dark_gem_casing')
        .displayName('Dark Gem Plating Casing')
        .hardness(1.0)
        .resistance(10.0)
        .soundType('metal')
        .tagBlock('gtceu:casings');
    allthemods.create('gtceu:blood_vein_casing')
        .displayName('Blood Vein Casing')
        .hardness(1.0)
        .resistance(10.0)
        .soundType('metal')
        .tagBlock('gtceu:casings');
});

GTCEuStartupEvents.registry('gtceu:recipe_type', allthemods => {
    allthemods.create('bio_electrical_infuser')
        .category('infuser')
        .setEUIO('in')
        .setMaxIOSize(12, 3, 6, 3)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.CHEMICAL)
})

GTCEuStartupEvents.registry('gtceu:machine', allthemods => {
    allthemods.create('bio_electrical_infuser', 'multiblock')
        .rotationState(RotationState.ALL)
        .recipeType('bio_electrical_infuser')
        .appearanceBlock(() => Block.getBlock('gtceu:dark_gem_casing'))
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_NON_PERFECT])
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('   CCC   ', '         ', '         ', '         ', '         ', '         ', '         ', '         ', '         ', '         ')
            .aisle(' CCCCCCC ', '   CCC   ', '   GGG   ', '   GGG   ', '   GGG   ', '   GGG   ', '   GGG   ', '   GGG   ', '   CCC   ', '         ')
            .aisle(' CCCCCCC ', '  CCCCC  ', '  R   R  ', '  R   R  ', '  R   R  ', '  R   R  ', '  R   R  ', '  R   R  ', '  RCCCR  ', '         ')
            .aisle('CCCCCCCCC', ' CCBBBCC ', ' G     G ', ' G     G ', ' G     G ', ' G     G ', ' G     G ', ' G     G ', ' CCCCCCC ', '   CCC   ')
            .aisle('CCCCCCCCC', ' CCBBBCC ', ' G  I  G ', ' G     G ', ' G     G ', ' G     G ', ' G     G ', ' G  R  G ', ' CCCCCCC ', '   CRC   ')
            .aisle('CCCCCCCCC', ' CCBBBCC ', ' G     G ', ' G     G ', ' G     G ', ' G     G ', ' G     G ', ' G     G ', ' CCCCCCC ', '   CCC   ')
            .aisle(' CCCCCCC ', '  CCCCC  ', '  R   R  ', '  R   R  ', '  R   R  ', '  R   R  ', '  R   R  ', '  R   R  ', '  RCCCR  ', '         ')
            .aisle(' CCCCCCC ', '   CCC   ', '   GGG   ', '   GGG   ', '   GGG   ', '   GGG   ', '   GGG   ', '   GGG   ', '   CCC   ', '         ')
            .aisle('   CKC   ', '         ', '         ', '         ', '         ', '         ', '         ', '         ', '         ', '         ')
            .where('B', Predicates.blocks('botania:bifrost_perm'))
            .where('R', Predicates.blocks('gtceu:blood_vein_casing'))
            .where('I', Predicates.blocks('evilcraft:blood_infuser'))
            .where('K', Predicates.controller(Predicates.blocks(definition.get())))
            .where('C', Predicates.blocks('gtceu:dark_gem_casing').setMinGlobalLimited(114)
                .or(Predicates.autoAbilities(definition.getRecipeTypes()))
                .or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1))
            )
            .where(' ', Predicates.any())
            .where('G', Predicates.blocks('gtceu:laminated_glass'))
            .build()
        )
        .workableCasingModel(
            'gtceu:block/casings/dark_gem_casing/dark_gem_casing',
            'gtceu:block/multiblock/bio_electrical_infuser'
        )
})


// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.