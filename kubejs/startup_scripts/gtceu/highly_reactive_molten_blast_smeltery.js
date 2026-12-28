// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.




GTCEuStartupEvents.registry('gtceu:machine', allthemods => {
allthemods.create("highly_reactive_molten_blast_smeltery", "multiblock")
        .machine((holder) => new CoilWorkableElectricMultiblockMachine(holder))
        .rotationState(RotationState.ALL)
        .recipeTypes('alloy_blast_smelter')
        //.recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_PERFECT,GTRecipeModifiers.BATCH_MODE, (machine, recipe) => GTRecipeModifiers.ebfOverclock(machine, recipe)])
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_PERFECT, GTRecipeModifiers.BATCH_MODE, RecipeModifier])
        .appearanceBlock(GCYMBlocks.CASING_HIGH_TEMPERATURE_SMELTING)
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('                ', '                ', '                ', '                ', '                ', '                ', '                ', '                ', '                ', '                ', '                ')
            .aisle('   CCCCC        ', '                ', '                ', '                ', '                ', '                ', '                ', '                ', '                ', '                ', '                ')
            .aisle('  CCCCCCCCCCCCC ', '  CCCCCCC       ', '  HCCECCH       ', '  D     D       ', '  D     D       ', '  D     D       ', '  D     D       ', '   CCCCC        ', '                ', '                ', '                ')
            .aisle(' CCCCCCCCCCCCCCC', '  C     C DCGCD ', '  C     C DWWWD ', '    EEE   DWWWD ', '    FFF   DWWWD ', '    CCC   DCCCD ', '    FFF         ', '  C EEE C       ', '                ', '                ', '                ')
            .aisle(' CCCCCCCCCCCCCCC', '  C     C CHHHC ', '  C     C W   W ', '   E   E  W   W ', '   F   F  W   W ', '   C   C  C   C ', '   F   F   CCC  ', '  CEEEEEC       ', '    CFC         ', '    CCC         ', '                ')
            .aisle(' CCCCCCCCCCCCCCC', '  C     C GHHHG ', '  E     HHW   W ', '   E   E  W   W ', '   F   F  W   W ', '   C   C  C   C ', '   F   F   CCC  ', '  CEE EEC   P   ', '    F F     P   ', '    CCCPPPPPP   ', '     I          ')
            .aisle(' CCCCCCCCCCCCCCC', '  C     C CHHHC ', '  C     C W   W ', '   E   E  W   W ', '   F   F  W   W ', '   C   C  C   C ', '   F   F   CCC  ', '  CEEEEEC       ', '    CFC         ', '    CCC         ', '                ')
            .aisle(' CCCCCCCCCCCCCCC', '  C     C DCGCD ', '  C     C DWWWD ', '    EEE   DWWWD ', '    FFF   DWWWD ', '    CCC   DCCCD ', '    FFF         ', '  C EEE C       ', '                ', '                ', '                ')
            .aisle('  CCCCCCCCCCCCC ', '  CCCJCCC       ', '  HCCECCH       ', '  D     D       ', '  D     D       ', '  D     D       ', '  D     D       ', '   CCCCC        ', '                ', '                ', '                ')
            .aisle('   CCCCC        ', '                ', '                ', '                ', '                ', '                ', '                ', '                ', '                ', '                ', '                ')
            .aisle('                ', '                ', '                ', '                ', '                ', '                ', '                ', '                ', '                ', '                ', '                ')
            .where('C', Predicates.blocks('gtceu:high_temperature_smelting_casing').setMinGlobalLimited(48) 
                .or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1))
                .or(Predicates.autoAbilities(definition.getRecipeTypes())))
            .where("D", Predicates.blocks("gtceu:neutronium_frame"))
            .where("E", Predicates.blocks("gtceu:heat_vent"))
            .where("F", Predicates.heatingCoils())
            .where("G", Predicates.blocks("gtceu:fusion_coil"))
            .where('H', Predicates.blocks('gtceu:robust_machine_casing'))
            .where("I", Predicates.abilities(PartAbility.MUFFLER).setExactLimit(1))
            .where('J', Predicates.controller(Predicates.blocks(definition.get())))
            .where('P', Predicates.blocks('gtceu:tungstensteel_pipe_casing'))
            .where('W', Predicates.blocks('gtceu:fusion_glass'))
            .where(' ', Predicates.any())
            .build())
        .workableCasingModel("gtceu:block/casings/gcym/high_temperature_smelting_casing", 'gtceu:block/multiblock/gcym/blast_alloy_smelter');
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
