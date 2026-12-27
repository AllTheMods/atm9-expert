// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

GTCEuStartupEvents.registry("gtceu:machine", allthemods => {

    allthemods.create("world_data_scanner", "simple")
    .tiers(GTValues.LV, GTValues.MV, GTValues.HV, GTValues.EV, GTValues.IV, GTValues.LuV, GTValues.ZPM, GTValues.UV, GTValues.UHV)
    .definition((tier, builder) =>
        builder 
            .rotationState(RotationState.NON_Y_AXIS)
            .recipeType("world_data_scanner")
            .workableTieredHullModel("gtceu:block/machines/scanner")
        )

    allthemods.create("void_miner", "multiblock")
        .rotationState(RotationState.NON_Y_AXIS)
        .recipeType("void_miner")
        .recipeModifier(GTRecipeModifiers.OC_NON_PERFECT)
        .appearanceBlock(GTBlocks.CASING_TUNGSTENSTEEL_ROBUST)
        .pattern((definition) =>
            FactoryBlockPattern.start()
                .aisle('   XXXXXXX   ', '   XXXXXXX   ', '             ', '             ', '             ', '             ', '             ', '             ', '             ')
                .aisle('  XXXXXXXXX  ', '  X  XXX  X  ', '     XBX     ', '      P      ', '      P      ', '      P      ', '      P      ', '      P      ', '      B      ')
                .aisle(' XXXXXXXXXXX ', ' XXXAAAAAXXX ', '  XA     AX  ', '  AA     AA  ', '  AX     XA  ', '  X       X  ', '  X       X  ', '  F       F  ', '  F   P   F  ')
                .aisle('XXXX     XXXX', 'X XA     AX X', '  X       X  ', '  X       X  ', '  X       X  ', '  X       X  ', '   X     X   ', '   X     X   ', '      P      ')
                .aisle('XXX       XXX', 'X A       A X', '             ', '             ', '             ', '             ', '    F   F    ', '    X F X    ', '      P      ')
                .aisle('XXX       XXX', 'XXA       AXX', ' X         X ', '             ', '             ', '             ', '     PPP     ', '     XXX     ', '      X      ')
                .aisle('XXX       XXX', 'XXA       AXX', ' B         B ', ' P         P ', ' P         P ', ' P    P    P ', ' P   PBP   P ', ' P  FXXXF  P ', ' BPPPXBXPPPB ')
                .aisle('XXX       XXX', 'XXA       AXX', ' X         X ', '             ', '             ', '             ', '     PPP     ', '     XXX     ', '      X      ')
                .aisle('XXX       XXX', 'X A       A X', '             ', '             ', '             ', '             ', '    F   F    ', '    X F X    ', '      P      ')
                .aisle('XXXX     XXXX', 'X XA     AX X', '  X       X  ', '  X       X  ', '  X       X  ', '  X       X  ', '   X     X   ', '   X     X   ', '      P      ')
                .aisle(' XXXXXXXXXXX ', ' XXXAAAAAXXX ', '  XA     AX  ', '  AA     AA  ', '  AX     XA  ', '  X       X  ', '  X       X  ', '  F       F  ', '  F   P   F  ')
                .aisle('  XXXXXXXXX  ', '  X  XXX  X  ', '     XBX     ', '      P      ', '      P      ', '      P      ', '      P      ', '      P      ', '      B      ')
                .aisle('   XXXXXXX   ', '   XXXSXXX   ', '             ', '             ', '             ', '             ', '             ', '             ', '             ')
                .where("S", Predicates.controller(Predicates.blocks(definition.get())))
                .where('X', Predicates.blocks("gtceu:robust_machine_casing").setMinGlobalLimited(209)
                    .or(Predicates.autoAbilities(definition.getRecipeTypes()))
                    .or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1)))
                .where('F', Predicates.blocks('gtceu:tungsten_steel_frame'))
                .where('P', Predicates.blocks('gtceu:tungstensteel_pipe_casing'))
                .where('B', Predicates.blocks('gtceu:tungstensteel_gearbox'))
                .where('A', Predicates.blocks('gtceu:void_anchor_casing'))
                .where(' ', Predicates.any())
                .build()
        )
        .workableCasingModel("gtceu:block/casings/solid/machine_casing_robust_tungstensteel", "gtceu:block/multiblock/large_miner")
    
})

GTCEuStartupEvents.registry("gtceu:recipe_type", allthemods => {

    allthemods.create("void_miner")
        .setEUIO("in")
        .setSlotOverlay(false, false, GuiTextures.SOLIDIFIER_OVERLAY)
        .setMaxIOSize(2, 4, 2, 0)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.SCIENCE)

    allthemods.create("world_data_scanner")
        .setEUIO("in")
        .setSlotOverlay(false, false, GuiTextures.SOLIDIFIER_OVERLAY)
        .setMaxIOSize(2, 1, 2, 0)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.SCIENCE)

})

StartupEvents.registry("item", allthemods => {
    allthemods.create("overworld_data")
        .texture("gtceu:item/data_stick")
    allthemods.create("nether_data")
        .texture("gtceu:item/data_stick")
    allthemods.create("end_data")
        .texture("gtceu:item/data_stick")
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.