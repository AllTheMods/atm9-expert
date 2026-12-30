// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

GTCEuStartupEvents.registry('gtceu:recipe_type', allthemods => {
    allthemods.create('will_harvester')
        .category('will_harvester')
        .setEUIO('in')
        .setMaxIOSize(2, 4, 1, 0)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.BATH)
});

GTCEuStartupEvents.registry('gtceu:machine', allthemods => {
    allthemods.create('will_harvester', 'multiblock')
        .rotationState(RotationState.NON_Y_AXIS)
        .recipeType('will_harvester')
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_PERFECT_SUBTICK, GTRecipeModifiers.BATCH_MODE])
        .appearanceBlock(() => Block.getBlock('gtceu:crystallized_will_casing'))
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('ECFFFCE', 'EDCCCDE', 'C     C', 'C     C', 'O     O', '       ')
            .aisle('CCCFCCC', 'DCCCCCD', ' CD DC ', '   D   ', '       ', '       ')
            .aisle('FCCFCCF', 'CCACACC', ' D D D ', '  BFB  ', '   1   ', '       ')
            .aisle('FFFCFFF', 'CCCVCCC', '  DVD  ', ' DAVED ', '  4Z2  ', '   0   ')
            .aisle('FCCFCCF', 'CCACACC', ' D D D ', '  BWB  ', '   3   ', '       ')
            .aisle('CCCFCCC', 'DCCCCCD', ' CD DC ', '   D   ', '       ', '       ')
            .aisle('ECFFFCE', 'EDCKCDE', 'C     C', 'C     C', 'O     O', '       ')
            .where('K', Predicates.controller(Predicates.blocks(definition.get())))
            .where(' ', Predicates.any())
            .where('C', Predicates.blocks('gtceu:crystallized_will_casing').setMinGlobalLimited(53)
                .or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.INPUT_ENERGY).setMaxGlobalLimited(2))
                .or(Predicates.abilities(PartAbility.IMPORT_ITEMS).setMaxGlobalLimited(2))
                .or(Predicates.abilities(PartAbility.EXPORT_ITEMS).setMaxGlobalLimited(2))
                .or(Predicates.abilities(PartAbility.IMPORT_FLUIDS).setMaxGlobalLimited(1))
                .or(Predicates.abilities(GTX.BLOOD_INPUT).setMaxGlobalLimited(1))
                .or(Predicates.abilities(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1))
            )
            .where('A', Predicates.blocks('bloodmagic:airritualstone'))
            .where('D', Predicates.blocks('bloodmagic:duskritualstone'))
            .where('F', Predicates.blocks('bloodmagic:fireritualstone'))
            .where('E', Predicates.blocks('bloodmagic:earthritualstone'))
            .where('W', Predicates.blocks('bloodmagic:waterritualstone'))
            .where('B', Predicates.blocks('bloodmagic:ritualstone'))
            .where('Z', Predicates.blocks('bloodmagic:demoncrystallizer'))
            .where('O', Predicates.blocks('gtceu:will_orb_casing'))
            .where('V', Predicates.blocks('gtceu:sanguine_vessel_casing'))
            .where('0', Predicates.blocks('bloodmagic:rawdemoncrystal'))
            .where('1', Predicates.blocks('bloodmagic:vengefuldemoncrystal'))
            .where('2', Predicates.blocks('bloodmagic:corrosivedemoncrystal'))
            .where('3', Predicates.blocks('bloodmagic:steadfastdemoncrystal'))
            .where('4', Predicates.blocks('bloodmagic:destructivedemoncrystal'))
            .build()
        )
        .workableCasingModel('gtceu:block/casings/crystallized_will_casing/crystallized_will_casing', 'gtceu:block/multiblock/sanguine_synthesizer');
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
