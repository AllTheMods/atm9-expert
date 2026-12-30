// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

const PhaseExchangerGTX = Java.loadClass('com.gtextras.api.GTX');

const phaseExchangerBatch = 1000;

PhaseExchangerGTX.gasExchanger('gtceu:phase_exchanger', phaseExchangerBatch);

GTCEuStartupEvents.registry('gtceu:recipe_type', allthemods => {
    allthemods.create('phase_exchanger')
        .category('phase_exchanger')
        .setEUIO('in')
        .setMaxIOSize(0, 0, 1, 1)
        .setProgressBar(GuiTextures.PROGRESS_BAR_BATH, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.CHEMICAL)
})

GTCEuStartupEvents.registry('gtceu:machine', allthemods => {
    GTRecipeTypes.get('phase_exchanger').setXEIVisible(false)

    allthemods.create('phase_exchanger', 'multiblock')
        .rotationState(RotationState.ALL)
        .recipeType('phase_exchanger')
        .recipeModifiers([PhaseExchangerGTX.fillUp(phaseExchangerBatch), GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_PERFECT_SUBTICK, GTRecipeModifiers.BATCH_MODE])
        .appearanceBlock(() => Block.getBlock('gtceu:clean_machine_casing'))
        .pattern(definition => FactoryBlockPattern.start()
            .aisle(' CCCCCCCCCCC ', ' CCC     CCC ', ' GGG     GGG ', ' GGG     GGG ', ' GGG     GGG ', ' GGG     GGG ', ' GGG     GGG ', ' SSS     SSS ', '             ')
            .aisle('CCCCCCCCCCCCC', 'CCCCCCCCCCCCC', 'G   GCCCG   G', 'G   G   G   G', 'G   G   G   G', 'G   G   G   G', 'G   G   G   G', 'SSSSS   SSSSS', ' CCC     CCC ')
            .aisle('CCCCCCCCCCCCC', 'CCCCCCCCCCCCC', 'G   GCCCG   G', 'G   G B G   G', 'G   G P G   G', 'G   G P G   G', 'G   GGGGG   G', 'SSSSS   SSSSS', ' CCC     CCC ')
            .aisle('CCCCCCCCCCCCC', 'CCCCCCCCCCCCC', 'G   GCCCG   G', 'G   G   G   G', 'G   G   G   G', 'G   G   G   G', 'G   G   G   G', 'SSSSS   SSSSS', ' CCC     CCC ')
            .aisle(' CCCCCCCCCCC ', ' CCC CKC CCC ', ' GGG     GGG ', ' GGG     GGG ', ' GGG     GGG ', ' GGG     GGG ', ' GGG     GGG ', ' SSS     SSS ', '             ')
            .where('K', Predicates.controller(Predicates.blocks(definition.get())))
            .where(' ', Predicates.any())
            .where('C', Predicates.blocks('gtceu:clean_machine_casing').setMinGlobalLimited(126)
                .or(Predicates.abilities(PhaseExchangerGTX.GAS_INPUT, PartAbility.IMPORT_FLUIDS).setExactLimit(1).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.EXPORT_FLUIDS, PhaseExchangerGTX.GAS_OUTPUT).setExactLimit(1).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.INPUT_ENERGY).setMaxGlobalLimited(2))
                .or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1))
            )
            .where('S', Predicates.blocks('gtceu:hv_hermetic_casing'))
            .where('G', Predicates.blocks('gtceu:tempered_glass'))
            .where('P', Predicates.blocks('gtceu:ptfe_pipe_casing'))
            .where('B', Predicates.blocks('gtceu:stainless_steel_gearbox'))
            .build()
        )
        .workableCasingModel('gtceu:block/casings/solid/machine_casing_clean_stainless_steel', 'gtceu:block/multiblock/distillation_tower')
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
