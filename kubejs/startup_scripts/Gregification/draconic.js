// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

const GTExtras = Java.loadClass('com.gtextras.api.GTX')

const infuserCoils = GTExtras.casingTiers('draconic_infuser')
    .tier('draconium', 'gtceu:draconium_casing')
    .tier('wyvern', 'gtceu:wyvern_casing')
    .tier('draconic', 'gtceu:draconic_casing')
    .tier('chaotic', 'gtceu:chaotic_casing')

GTExtras.movedMachines('draconic_infuser', 'draconic_infuser_draconium', 'draconic_infuser_wyvern', 'draconic_infuser_draconic', 'draconic_infuser_chaotic')

GTCEuStartupEvents.registry('gtceu:recipe_type', event => {
    event.create('draconic_infuser')
        .category('draconic_infuser')
        .setEUIO('in')
        .setMaxIOSize(12, 6, 6, 6)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.CHEMICAL)
})

GTCEuStartupEvents.registry('gtceu:machine', event => {
    event.create('draconic_infuser', 'multiblock')
        .machine((holder) => infuserCoils.machine(holder))
        .rotationState(RotationState.ALL)
        .recipeTypes('draconic_infuser')
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_PERFECT])
        .additionalDisplay(infuserCoils.line())
        .appearanceBlock(GTBlocks.CASING_PTFE_INERT)
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('CCCCCCC', 'GGOOOGG', 'GGOOOGG', 'GGOOOGG', 'CCCCCCC')
            .aisle('CCCCCCC', 'G     G', 'G     G', 'G     G', 'CCCCCCC')
            .aisle('CCCCCCC', 'O     O', 'O     O', 'O     O', 'CCCCCCC')
            .aisle('CCCCCCC', 'O     O', 'O  A  O', 'O     O', 'CCCCCCC')
            .aisle('CCCCCCC', 'O     O', 'O     O', 'O     O', 'CCCCCCC')
            .aisle('CCCCCCC', 'G     G', 'G     G', 'G     G', 'CCCCCCC')
            .aisle('CCCKCCC', 'GGOOOGG', 'GGOOOGG', 'GGOOOGG', 'CCCCCCC')
            .where('O', infuserCoils.predicate())
            .where('A', Predicates.blocks('draconicevolution:crafting_core'))
            .where('K', Predicates.controller(Predicates.blocks(definition.get())))
            .where('G', Predicates.blocks('botania:bifrost_perm'))
            .where('C', Predicates.blocks(GTBlocks.CASING_PTFE_INERT.get()).setMinGlobalLimited(82)
                .or(Predicates.autoAbilities(definition.getRecipeTypes()))
                .or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1))
            )
            .where(' ', Predicates.any())
            .build()
        )
        .workableCasingModel(
            'gtceu:block/casings/solid/machine_casing_inert_ptfe',
            'gtceu:block/multiblock/large_chemical_reactor'
        )
})
