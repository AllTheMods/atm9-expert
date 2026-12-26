// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

GTCEuStartupEvents.registry('gtceu:machine', allthemods => {
    allthemods.create("advanced_cracking_unit", "multiblock")
        .rotationState(RotationState.NON_Y_AXIS)
        .machine((holder) => new CoilWorkableElectricMultiblockMachine(holder))
        .recipeTypes('cracker')
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_PERFECT, GTRecipeModifiers.BATCH_MODE, (machine, recipe) => GTRecipeModifiers.crackerOverclock(machine, recipe)])
        .appearanceBlock(GTBlocks.CASING_STAINLESS_CLEAN)
        .pattern(definition => FactoryBlockPattern.start()
            .aisle(" BBBBBBBBBBB ", "         H   ", "         D   ", "         D   ", "         D   ", "         D   ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ")
            .aisle("BBBBBBBBBBBBB", "  CCC        ", "  BBB        ", "  EEE        ", "  BBB   HHH  ", "  EEE        ", "  BBB        ", "  BBB        ", "        HHH  ", "             ", "             ", "             ", "             ", "             ")
            .aisle("BBBBBBBBBBBBB", " CF FC  BBB  ", " B   B  BBB  ", " E   E  DDD  ", " B   B HBBBH ", " E   E  BBB  ", " B   B  DDD  ", " BBBBB  BBB  ", "  BBB  HBBBH ", "        DDD  ", "        BBB  ", "        BBB  ", "         B   ", "             ")
            .aisle("BBBBBBBBBBBBB", " C D C  BDB D", " B D BDDBDB D", " E D E  DDDDD", " B D B HBDBH ", " E D E  BDB  ", " B D B  DDD  ", " BBBBB  BDB  ", "  BBB  HBDBH ", "   D    DDD  ", "   DDDDDBDB  ", "        BDB  ", "        BBB  ", "         G   ")
            .aisle("BBBBBBBBBBBBB", " CF FHHHBBB  ", " B   B  BBB  ", " E   E  DDD  ", " B   B HBBBH ", " E   E  BBB  ", " B   B  DDD  ", " BBBBB  BBB  ", "  BBB  HBBBH ", "        DDD  ", "        BBB  ", "        BBB  ", "         B   ", "             ")
            .aisle("BBBBBBBBBBBBB", "  CCCHHH     ", "  BBBHHH     ", "  EEE        ", "  BBB   HHH  ", "  EEE        ", "  BBB        ", "  BBB        ", "        HHH  ", "             ", "             ", "             ", "             ", "             ")
            .aisle(" BBBBBBBBBBB ", "     HIH H   ", "         D   ", "         D   ", "         D   ", "         D   ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ")
            .where(" ", Predicates.any())
            .where("B", Predicates.blocks("gtceu:robust_machine_casing"))
            .where("C", Predicates.blocks("gtceu:tungstensteel_firebox_casing"))
            .where("D", Predicates.blocks("gtceu:tungstensteel_pipe_casing"))
            .where("E", Predicates.heatingCoils())
            .where("F", Predicates.blocks("gtceu:hp_steam_solid_boiler"))
            .where("G", Predicates.abilities(PartAbility.MUFFLER).setExactLimit(1))
            .where('H', Predicates.blocks('gtceu:clean_machine_casing').setMinGlobalLimited(22) 
                .or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1))
                .or(Predicates.autoAbilities(definition.getRecipeTypes())))
            .where('I', Predicates.controller(Predicates.blocks(definition.get())))
            .build())
        .workableCasingModel("gtceu:block/casings/solid/machine_casing_clean_stainless_steel",
            "gtceu:block/multiblock/cracking_unit");

})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
