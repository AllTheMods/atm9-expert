// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

GTCEuStartupEvents.registry('gtceu:recipe_type', allthemods => {
  /*allthemods.create('superheated_pyrolyzing_oven')
    .category('dim')
    .setEUIO('in')
    .setMaxIOSize(2, 1, 1, 1) 
    .setSlotOverlay(false, false, GuiTextures.SOLIDIFIER_OVERLAY)
    .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
    .setSound(GTSoundEntries.CHEMICAL);*/
});

GTCEuStartupEvents.registry('gtceu:machine', allthemods => {
    allthemods.create("superheated_pyrolyzing_oven", "multiblock")
        .rotationState(RotationState.ALL)
        .machine((holder) => new CoilWorkableElectricMultiblockMachine(holder))
        .recipeTypes('pyrolyse_oven')
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_PERFECT,GTRecipeModifiers.BATCH_MODE, PyrolyseModifier])
        .appearanceBlock(GTBlocks.CASING_STEEL_SOLID)
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('             ', '             ', '             ', '             ', ' CGEEGEEGC   ', ' CHEEHEEHC   ', ' CHEEHEEHC   ', '             ', '             ', '             ', '             ', '             ', '             ')
            .aisle(' CCCCCCCCC   ', ' CC     CC   ', ' C       C   ', ' CGCCGCCGC   ', 'C         C  ', 'C         C  ', 'C         C  ', ' CHCCHCCHC   ', '             ', '             ', '             ', '             ', '             ')
            .aisle(' CCCCCCCCCCCC', ' CCDDDDDCC C ', ' CGCCGCCGC   ', 'C         C  ', 'C         C  ', 'C         C  ', 'C         C  ', 'C         C  ', ' CHCCHCCHC   ', '             ', '             ', '             ', '             ')
            .aisle(' CCCCCCCCCCCC', '   DDDDD  CCC', ' CGCCGCCGC C ', 'C         CC ', 'C         CC ', 'C         CC ', 'C         CC ', 'C         CC ', ' CHCCHCCHC C ', '   F F F   C ', '   FFFFFFFFC ', '           C ', '           M ')
            .aisle(' CCCCCCCCCCCC', ' CCDDDDDCC C ', ' CGCCGCCGC   ', 'C         C  ', 'C         C  ', 'C         C  ', 'C         C  ', 'C         C  ', ' CHCCHCCHC   ', '             ', '             ', '             ', '             ')
            .aisle(' CCCCCCCCC   ', ' CC CIC CC   ', ' C       C   ', ' CGCCGCCGC   ', 'C         C  ', 'C         C  ', 'C         C  ', ' CHCCHCCHC   ', '             ', '             ', '             ', '             ', '             ')
            .aisle('             ', '             ', '             ', '             ', ' CGEEGEEGC   ', ' CHEEHEEHC   ', ' CHEEHEEHC   ', '             ', '             ', '             ', '             ', '             ', '             ')
            .where('C', Predicates.blocks('gtceu:solid_machine_casing').setMinGlobalLimited(190) 
                .or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1))
                .or(Predicates.autoAbilities(definition.getRecipeTypes())))
            .where("D", Predicates.blocks("gtceu:steel_firebox_casing"))
            .where("E", Predicates.blocks("gtceu:laminated_glass"))
            .where("F", Predicates.blocks("gtceu:ptfe_pipe_casing"))
            .where("G", Predicates.heatingCoils())
            .where("H", Predicates.blocks("gtceu:high_temperature_smelting_casing"))
            .where("M", Predicates.abilities(PartAbility.MUFFLER).setExactLimit(1))
            .where('I', Predicates.controller(Predicates.blocks(definition.get())))
            .where(' ', Predicates.any())
            .build())
        .workableCasingModel("gtceu:block/casings/solid/machine_casing_solid_steel",
            "gtceu:block/multiblock/pyrolyse_oven");

})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
