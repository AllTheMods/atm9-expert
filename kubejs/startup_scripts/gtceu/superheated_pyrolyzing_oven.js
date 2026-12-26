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
        .rotationState(RotationState.NON_Y_AXIS)
        .machine((holder) => new CoilWorkableElectricMultiblockMachine(holder))
        .recipeTypes('pyrolyse_oven')
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_PERFECT,GTRecipeModifiers.BATCH_MODE, (machine, recipe) => GTRecipeModifiers.pyrolyseOvenOverclock(machine, recipe)])
        .appearanceBlock(GTBlocks.CASING_STEEL_SOLID)
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('           ', '           ', '           ', '           ', '           ', '           ', '           ', '           ', '           ', '           ', '           ')
            .aisle(' CCCCCCC   ', '           ', '           ', ' CGEGEGC   ', ' CGEGEGC   ', ' CHEHEHC   ', '           ', '           ', '           ', '           ', '           ')
            .aisle(' CCCCCCCCCC', ' CDDDDDC   ', ' CGHGHGC   ', 'HC     C   ', 'HC     C   ', 'HC     C   ', ' CHEHEHC   ', '           ', '           ', '           ', '           ')
            .aisle(' CCCCCCCCCC', ' CDDDDDC C ', ' CGHGHGC C ', 'HC     C C ', 'HC     CFC ', 'HC     C C ', ' CHEHEHC C ', '  F F F  C ', '  FFFFFFFC ', '         C ', '         M ')
            .aisle(' CCCCCCCCCC', ' CDDDDDC   ', ' CGHGHGC   ', 'HC     C   ', 'HC     C   ', 'HC     C   ', ' CHEHEHC   ', '           ', '           ', '           ', '           ')
            .aisle(' CCCCCCC   ', '   CIC     ', '           ', ' CGEGEGC   ', ' CGEGEGC   ', ' CHEHEHC   ', '           ', '           ', '           ', '           ', '           ')
            .aisle('           ', '           ', '           ', '           ', '           ', '           ', '           ', '           ', '           ', '           ', '           ')
            .where('C', Predicates.blocks('gtceu:solid_machine_casing').setMinGlobalLimited(66) 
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
