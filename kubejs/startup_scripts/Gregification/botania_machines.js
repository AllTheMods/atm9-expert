// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

StartupEvents.registry('block', allthemods => {
    allthemods.create('gtceu:overgrown_plating_casing')
        .displayName('Overgrown Plating Casing')
        .hardness(1.0)
        .resistance(10.0)
        .soundType('metal')
        .tagBlock('gtceu:casings');
    allthemods.create('gtceu:reactor_core_casing')
        .displayName('Reactor Core Casing')
        .hardness(1.0)
        .resistance(10.0)
        .soundType('metal')
        .tagBlock('gtceu:casings');
    allthemods.create('gtceu:overgrown_conduit_casing')
        .displayName('Overgrown Conduit Casing')
        .hardness(1.0)
        .resistance(10.0)
        .soundType('metal')
        .tagBlock('gtceu:casings');
});

GTCEuStartupEvents.registry('gtceu:recipe_type', allthemods => {

    allthemods.create('pure_daisy')
        .category('pure_daisy')
        .setEUIO('in')
        .setMaxIOSize(1, 1, 0, 0)
        .setSound(GTSoundEntries.COOLING)
        .setSlotOverlay(false, false, GuiTextures.FURNACE_OVERLAY_1)
        .setProgressBar(GuiTextures.PROGRESS_BAR_EXTRACT, FillDirection.LEFT_TO_RIGHT)

    allthemods.create('botanical_brewery')
        .setEUIO('in')
        .category('botanical_brewery')
        .setMaxIOSize(7, 1, 1, 0)
        .setSound(GTSoundEntries.CHEMICAL)
        .setSlotOverlay(false, false, GuiTextures.BREWER_OVERLAY)
        .setSlotOverlay(false, true, GuiTextures.FLUID_TANK_OVERLAY)
    
    allthemods.create('orechid_grove')
        .setEUIO('in')
        .category('orechid_grove')
        .setMaxIOSize(9, 15, 1, 0)
        .setSound(GTSoundEntries.COOLING)
        .setSlotOverlay(false, false, GuiTextures.FURNACE_OVERLAY_1)
        .setProgressBar(GuiTextures.PROGRESS_BAR_EXTRACT, FillDirection.LEFT_TO_RIGHT);

    allthemods.create ('elven_forge')
        .category('elven_forge')
        .setEUIO('in')
        .setMaxIOSize(12, 3, 3, 0)
        .setSound(GTSoundEntries.FURNACE)
        .setSlotOverlay(false, false, GuiTextures.FURNACE_OVERLAY_1)
        .setSlotOverlay(false, true, GuiTextures.FLUID_TANK_OVERLAY)
        .setSlotOverlay(true, false, GuiTextures.BREWER_OVERLAY)
        .setProgressBar(GuiTextures.PROGRESS_BAR_EXTRACT, FillDirection.LEFT_TO_RIGHT);
    
    allthemods.create('mana_burner')
        .category('mana_burner')        
        .setMaxIOSize(2, 0, 2, 1)
        .setSound(GTSoundEntries.FURNACE)
        .setSlotOverlay(false, false, GuiTextures.BATTERY_OVERLAY)
        .setSlotOverlay(false, true, GuiTextures.FLUID_TANK_OVERLAY)
        .setSlotOverlay(true, true, GuiTextures.BREWER_OVERLAY)
        .setProgressBar(GuiTextures.PROGRESS_BAR_EXTRACT, FillDirection.LEFT_TO_RIGHT);
    
    allthemods.create('large_mana_burner')
        .category('mana_burner')        
        .setMaxIOSize(4, 0, 4, 1) // Item In, Item Out, Fluid In, Fluid Out
        .setSound(GTSoundEntries.FURNACE)
        .setProgressBar(GuiTextures.COMPRESSOR_OVERLAY, FillDirection.LEFT_TO_RIGHT)
        
    
    allthemods.create('mana_converter')
        .category('mana_converter')
        .setEUIO('in')
        .setMaxIOSize(1, 0, 1, 1)
        .setSound(GTSoundEntries.BOILER)                
        .setSlotOverlay(false, true, GuiTextures.FLUID_TANK_OVERLAY)
        .setSlotOverlay(true, true, GuiTextures.BREWER_OVERLAY)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ASSEMBLER, FillDirection.LEFT_TO_RIGHT)

    allthemods.create('large_mana_converter')
        .category('mana_converter')
        .setEUIO('in')
        .setMaxIOSize(0, 0, 1, 1)
        .setSound(GTSoundEntries.BOILER)                        
        .setProgressBar(GuiTextures.PROGRESS_BAR_ASSEMBLER, FillDirection.LEFT_TO_RIGHT)
    
    allthemods.create('petal_apothecary')
        .category('petal_apothecary')
        .setEUIO('in')
        .setMaxIOSize(12, 3, 3, 3)
        .setSound(GTSoundEntries.COOLING)
        .setSlotOverlay(false, true, GuiTextures.FLUID_TANK_OVERLAY)        
        .setProgressBar(GuiTextures.PROGRESS_BAR_ASSEMBLER, FillDirection.LEFT_TO_RIGHT)
    
    allthemods.create('runic_altar')
        .category('runic_altar')
        .setEUIO('in')
        .setMaxIOSize(12, 6, 3, 3)
        .setSound(GTSoundEntries.ASSEMBLER)
        .setSlotOverlay(false, true, GuiTextures.FLUID_TANK_OVERLAY)        
        .setProgressBar(GuiTextures.PROGRESS_BAR_ASSEMBLER, FillDirection.LEFT_TO_RIGHT)
    
    allthemods.create('mana_infuser')
        .category('mana_infuser')
        .setEUIO('in')
        .setMaxIOSize(9, 6, 1, 0)
        .setSound(GTSoundEntries.ASSEMBLER)
        .setSlotOverlay(false, true, GuiTextures.FLUID_TANK_OVERLAY)        
        .setProgressBar(GuiTextures.PROGRESS_BAR_ASSEMBLER, FillDirection.LEFT_TO_RIGHT)

    allthemods.create('mana_pool')
        .category('mana_pool')
        .setEUIO('in')
        .setMaxIOSize(3, 3, 3, 3)
        .setSound(GTSoundEntries.ASSEMBLER)
        .setSlotOverlay(false, true, GuiTextures.FLUID_TANK_OVERLAY)        
        .setProgressBar(GuiTextures.PROGRESS_BAR_ASSEMBLER, FillDirection.LEFT_TO_RIGHT)
    
    allthemods.create('alfheim_trader')
        .category('alfheim_trader')
        .setEUIO('in')
        .setMaxIOSize(3, 3, 3, 3)
        .setSound(GTSoundEntries.ASSEMBLER)
        .setSlotOverlay(false, true, GuiTextures.FLUID_TANK_OVERLAY)        
        .setProgressBar(GuiTextures.PROGRESS_BAR_ASSEMBLER, FillDirection.LEFT_TO_RIGHT)

})
 

GTCEuStartupEvents.registry("gtceu:machine", allthemods => {

     allthemods.create('pure_daisy', 'simple')
        .tiers(GTValues.LV, GTValues.MV, GTValues.HV, GTValues.EV, GTValues.IV, GTValues.LuV, GTValues.ZPM, GTValues.UV)
        .definition((tier, builder) =>
            builder
                .rotationState(RotationState.NON_Y_AXIS)
                .recipeType('pure_daisy')
                .workableTieredHullModel('gtceu:block/machines/extractor')
        )

     allthemods.create('elven_forge', 'multiblock')
        .rotationState(RotationState.NON_Y_AXIS)
        .recipeTypes('elven_forge')
        .appearanceBlock(() => Block.getBlock('gtceu:overgrown_plating_casing'))
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_NON_PERFECT])
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('    CCCCC    ', '             ', '             ', '             ', '             ', '             ', '             ', '             ')
            .aisle('   CCCCCCC   ', '    CCCCC    ', '      N      ', '      C      ', '      C      ', '      C      ', '      N      ', '    CCECC    ')
            .aisle('  CCCCCCCCC  ', '   CCCCCCC   ', '   N     N   ', '   C     C   ', '   C     C   ', '   C     C   ', '   N     N   ', '   EC   CE   ')
            .aisle(' CCCCCCCCCCC ', '  CC     CC  ', '             ', '             ', '             ', '             ', '             ', '  C       C  ')
            .aisle('CCCCCCCCCCCCC', ' CC       CC ', '             ', '             ', '             ', '             ', '             ', ' CC       CC ')
            .aisle('CCCCCCCCCCCCC', ' CC  CNC  CC ', '             ', '             ', '             ', '             ', '             ', ' C         C ')
            .aisle('CCCCCCCCCCCCC', ' CC  NCN  CC ', ' N    R    N ', ' C         C ', ' C         C ', ' C         C ', ' N         N ', ' E         E ')
            .aisle('CCCCCCCCCCCCC', ' CC  CNC  CC ', '             ', '             ', '             ', '             ', '             ', ' C         C ')
            .aisle('CCCCCCCCCCCCC', ' CC       CC ', '             ', '             ', '             ', '             ', '             ', ' CC       CC ')
            .aisle(' CCCCCCCCCCC ', '  CC     CC  ', '             ', '             ', '             ', '             ', '             ', '  C       C  ')
            .aisle('  CCCCCCCCC  ', '   CCCCCCC   ', '   N     N   ', '   C     C   ', '   C     C   ', '   C     C   ', '   N     N   ', '   EC   CE   ')
            .aisle('   CCCCCCC   ', '    CCCCC    ', '             ', '             ', '             ', '             ', '             ', '    CCCCC    ')
            .aisle('    CCKCC    ', '             ', '             ', '             ', '             ', '             ', '             ', '             ')
            .where('K', Predicates.controller(Predicates.blocks(definition.get())))
            .where('R', Predicates.blocks('irons_spellbooks:arcane_anvil'))
            .where('N', Predicates.blocks('gtceu:overgrown_conduit_casing'))
            .where('E', Predicates.blocks('gtceu:reactor_core_casing'))
            .where('C', Predicates.blocks('gtceu:overgrown_plating_casing').setMinGlobalLimited(220)
                .or(Predicates.autoAbilities(definition.getRecipeTypes()))
                .or(Predicates.abilities(GTX.MANA_INPUT).setMaxGlobalLimited(1))
                .or(Predicates.abilities(GTX.MANA_OUTPUT).setMaxGlobalLimited(1))
                .or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1))
            )
            .where(' ', Predicates.any())
            .build()
        )
        .workableCasingModel(
            'gtceu:block/casings/overgrown_plating_casing/overgrown_plating_casing',
            'gtceu:block/multiblock/elven_forge'
        )

    allthemods.create('botanical_factory', 'multiblock')              
        .rotationState(RotationState.ALL)
        .recipeTypes('petal_apothecary', 'runic_altar', 'mana_infuser', 'mana_pool', 'alfheim_trader', 'botanical_brewery', 'pure_daisy')
        .appearanceBlock(() => Block.getBlock('gtceu:overgrown_plating_casing'))
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_NON_PERFECT])
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('CCCECCC', 'NGGGGGN', 'NGGGGGN', 'NGGGGGN', 'CCCECCC')
            .aisle('CCCCCCC', 'GP R PG', 'G     G', 'G     G', 'CGGGGGC')
            .aisle('CCCCCCC', 'G     G', 'G     G', 'G     G', 'CGGGGGC')
            .aisle('ECCCCCE', 'GR M RG', 'G     G', 'G     G', 'EGGGGGE')
            .aisle('CCCCCCC', 'G     G', 'G     G', 'G     G', 'CGGGGGC')
            .aisle('CCCCCCC', 'GP R PG', 'G     G', 'G     G', 'CGGGGGC')
            .aisle('CCCKCCC', 'NGGGGGN', 'NGGGGGN', 'NGGGGGN', 'CCCECCC')
            .where('K', Predicates.controller(Predicates.blocks(definition.get())))
            .where('G', Predicates.blocks('botania:bifrost_perm'))
            .where('M', Predicates.blocks('botania:mana_pool'))
            .where('R', Predicates.blocks('botania:runic_altar'))
            .where('P', Predicates.blocks('botania:apothecary_default'))
            .where('N', Predicates.blocks('gtceu:overgrown_conduit_casing'))
            .where('E', Predicates.blocks('gtceu:reactor_core_casing'))
            .where('C', Predicates.blocks('gtceu:overgrown_plating_casing').setMinGlobalLimited(50)
                .or(Predicates.autoAbilities(definition.getRecipeTypes()))
                .or(Predicates.abilities(GTX.MANA_INPUT).setMaxGlobalLimited(1))
                .or(Predicates.abilities(GTX.MANA_OUTPUT).setMaxGlobalLimited(1))
                .or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1))
            )
            .where(' ', Predicates.any())
            .build()
        )
        .workableCasingModel(
            'gtceu:block/casings/overgrown_plating_casing/overgrown_plating_casing',
            'gtceu:block/multiblock/botanical_factory'
        )
    allthemods.create('large_mana_burner', 'multiblock')
        .rotationState(RotationState.ALL)
        .recipeType('mana_burner')
        .appearanceBlock(() => Block.getBlock('gtceu:overgrown_plating_casing'))
        .machine((holder) => new CoilWorkableElectricMultiblockMachine(holder))
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, ((machine, recipe) => GTRecipeModifiers.ebfOverclock(machine, recipe))])
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('  C       C  ', '             ', '             ', '             ', 'GE        CCE', 'GE        CCE', 'GE        CCE', '             ', '             ')
            .aisle('  C       C  ', '  C       C  ', '  C       C  ', 'GEC       CCE', ' NCCN   NCC  ', ' NCCN   NCCN ', ' NCCN   NCC  ', 'GE        CCE', '             ')
            .aisle('  CCCCCCCCC  ', '  C       C  ', 'GE        CCE', ' NCCN   NCC  ', '     CLC     ', '     CLC   N ', '     CLC     ', ' NCCN   NCC  ', 'GE        CCE')
            .aisle('  CCCCCCCCC  ', '  C  CCC  C  ', 'GEC  CNC  CCE', ' NCCN N NCCN ', '     CLC   N ', '   NNNNNNNNNN', '     CLC   N ', ' NCCN   NCCN ', 'GE        CCE')
            .aisle('  CCCCCCCCC  ', '  C  CCC  C  ', 'GE        CCE', ' NCCN   NCC  ', '     CLC     ', '     CLC   N ', '     CLC     ', ' NCCN   NCC  ', 'GE        CCE')
            .aisle('  C  CCC  C  ', '  C  CKC  C  ', '  C       C  ', 'GEC       CCE', ' NCCN   NCC  ', ' NCCN   NCCN ', ' NCCN   NCC  ', 'GE        CCE', '             ')
            .aisle('  C  CCC  C  ', '             ', '             ', '             ', 'GE        CCE', 'GE        CCE', 'GE        CCE', '             ', '             ')
            .where('K', Predicates.controller(Predicates.blocks(definition.get())))
            .where('L', Predicates.heatingCoils())
            .where('E', Predicates.blocks('gtceu:reactor_core_casing'))
            .where('N', Predicates.blocks('gtceu:overgrown_conduit_casing'))
            .where('G', Predicates.blocks('botania:elf_glass'))
            .where('C', Predicates.blocks('gtceu:overgrown_plating_casing').setMinGlobalLimited(149)
                .or(Predicates.autoAbilities(definition.getRecipeTypes()))
                .or(Predicates.abilities(GTX.MANA_INPUT).setMaxGlobalLimited(1))
                .or(Predicates.abilities(GTX.MANA_OUTPUT).setMaxGlobalLimited(1))
                .or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1))
            )
            .where(' ', Predicates.any())
            .build()
        )
        .workableCasingModel(
            'gtceu:block/casings/overgrown_plating_casing/overgrown_plating_casing',
            'gtceu:block/multiblock/large_mana_burner'
        )

    allthemods.create('large_mana_converter', 'multiblock')
    .rotationState(RotationState.ALL)
    .recipeType('mana_converter')
    .appearanceBlock(() => Block.getBlock('gtceu:overgrown_plating_casing'))
    .machine((holder) => new CoilWorkableElectricMultiblockMachine(holder))
    //.recipeModifier((machine, recipe) => GTRecipeModifiers.ebfOverclock(machine, recipe))
    .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_PERFECT, RecipeModifier])
    .pattern(definition => FactoryBlockPattern.start()
        .aisle('CCCCCCC', 'C CCC C', 'C GGG C', 'C GGG C', 'C     C', 'E     E', 'C     C', 'C     C', 'C     C', 'C GGG C', 'E GGG E', 'C CCC C', 'CCCCCCC', 'N     N')
        .aisle('CCCCCCC', ' CNNNC ', ' G   G ', ' G   G ', '  GGG  ', '       ', '       ', '       ', '  GGG  ', ' G   G ', ' G   G ', ' CNNNC ', 'CCCCCCC', '       ')
        .aisle('CCCCCCC', 'CNNNNNC', 'G     G', 'G     G', ' G   G ', '  CCC  ', '  LLL  ', '  CCC  ', ' G   G ', 'G     G', 'G     G', 'CNNNNNC', 'CCCCCCC', '       ')
        .aisle('CCCCCCC', 'CNNNNNC', 'G     G', 'G     G', ' G   G ', '  C C  ', '  L L  ', '  C C  ', ' G   G ', 'G     G', 'G     G', 'CNNNNNC', 'CCCCCCC', '       ')
        .aisle('CCCCCCC', 'CNNNNNC', 'G     G', 'G     G', ' G   G ', '  CCC  ', '  LLL  ', '  CCC  ', ' G   G ', 'G     G', 'G     G', 'CNNNNNC', 'CCCCCCC', '       ')
        .aisle('CCCCCCC', ' CNNNC ', ' G   G ', ' G   G ', '  GGG  ', '       ', '       ', '       ', '  GGG  ', ' G   G ', ' G   G ', ' CNNNC ', 'CCCCCCC', '       ')
        .aisle('CCCCCCC', 'C CCC C', 'C GGG C', 'C GGG C', 'C     C', 'E     E', 'C     C', 'C     C', 'C     C', 'C GGG C', 'E GGG E', 'C CCC C', 'CCCCCCC', 'N     N')
        .aisle('  CCC  ', '  CKC  ', '       ', '       ', '       ', '       ', '       ', '       ', '       ', '       ', '       ', '       ', '       ', '       ')
        .where('K', Predicates.controller(Predicates.blocks(definition.get())))
        .where('L', Predicates.heatingCoils())
        .where('N', Predicates.blocks('gtceu:overgrown_conduit_casing'))
        .where('E', Predicates.blocks('gtceu:reactor_core_casing'))
        .where('G', Predicates.blocks('botania:elf_glass'))
        .where('C', Predicates.blocks('gtceu:overgrown_plating_casing').setMinGlobalLimited(172)
            .or(Predicates.abilities(PartAbility.IMPORT_ITEMS))
            .or(Predicates.abilities(PartAbility.IMPORT_FLUIDS))
            .or(Predicates.abilities(PartAbility.EXPORT_FLUIDS))
            .or(Predicates.abilities(PartAbility.INPUT_ENERGY).setMinGlobalLimited(1).setMaxGlobalLimited(2))
            .or(Predicates.abilities(GTX.MANA_INPUT).setMaxGlobalLimited(1))
            .or(Predicates.abilities(GTX.MANA_OUTPUT).setMaxGlobalLimited(1))
            .or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
            .or(Predicates.abilities(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1))
        )
        .where(' ', Predicates.any())
        .build()
    )
    .workableCasingModel(
        'gtceu:block/casings/overgrown_plating_casing/overgrown_plating_casing',
        'gtceu:block/multiblock/large_mana_converter'
    )

    allthemods.create("mana_burner", "simple")
        .tiers(GTValues.HV, GTValues.EV, GTValues.IV, GTValues.LuV, GTValues.ZPM, GTValues.UV)
        .definition((tier, builder) =>
            builder
                .rotationState(RotationState.NON_Y_AXIS)
                .recipeType("mana_burner")                
                .workableTieredHullModel("gtceu:block/machines/electric_furnace")                
        );

    allthemods.create("mana_converter", "simple")
        .tiers(GTValues.HV, GTValues.EV, GTValues.IV, GTValues.LuV, GTValues.ZPM, GTValues.UV)
        .definition((tier, builder) =>
            builder
                .rotationState(RotationState.NON_Y_AXIS)
                .recipeType("mana_converter")                
                .workableTieredHullModel("gtceu:block/machines/centrifuge")
        );   

    allthemods.create("petal_apothecary", "simple")
        .tiers(GTValues.HV, GTValues.EV, GTValues.IV, GTValues.LuV, GTValues.ZPM, GTValues.UV)
        .definition((tier, builder) =>
            builder
                .rotationState(RotationState.NON_Y_AXIS)
                .recipeType("petal_apothecary")                
                .workableTieredHullModel("gtceu:block/machines/mixer")
        );   
    
    allthemods.create("runic_altar", "simple")
        .tiers(GTValues.HV, GTValues.EV, GTValues.IV, GTValues.LuV, GTValues.ZPM, GTValues.UV)
        .definition((tier, builder) =>
            builder
                .rotationState(RotationState.NON_Y_AXIS)
                .recipeType("runic_altar")                
                .workableTieredHullModel("gtceu:block/machines/assembler")
        );   

    allthemods.create('mana_infuser', 'multiblock')
        .rotationState(RotationState.ALL)
        .recipeType('mana_infuser')
        .appearanceBlock(() => Block.getBlock('gtceu:overgrown_plating_casing'))
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_NON_PERFECT])
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('         ', '         ', '         ', '         ', '         ', '         ', '         ', '         ', '         ', '         ', '         ')
            .aisle('  CCCCC  ', '   CCC   ', '    C    ', '  CCN    ', ' CC N    ', '    NCC  ', '    N CC ', '    N    ', '    C    ', '         ', '         ')
            .aisle(' CCCCCCC ', '         ', '         ', '         ', '         ', '         ', '         ', '         ', '    N    ', '    C    ', '         ')
            .aisle('CCCRRRCCC', ' N     N ', '         ', '         ', '         ', '         ', '         ', '  R   R  ', '   RGR   ', '    N    ', '    C    ')
            .aisle('CCRRLRRCC', '         ', '         ', '         ', '         ', '         ', '         ', '         ', '  R E R  ', '   CCC   ', '    C    ')
            .aisle('CCRLRLRCC', '    P    ', '         ', '         ', '         ', '         ', 'R       R', ' R     R ', '  GE EG  ', '   CEC   ', '    C    ')
            .aisle('CCRRLRRCC', '         ', '         ', '         ', '         ', '         ', '         ', '         ', '  R E R  ', '   CCC   ', '         ')
            .aisle('CCCRRRCCC', ' N     N ', '         ', '         ', '         ', '         ', '         ', '  R   R  ', '   RGR   ', '         ', '         ')
            .aisle(' CCCCCCC ', '         ', '         ', '         ', '         ', '         ', ' R     R ', '    R    ', '         ', '         ', '         ')
            .aisle('  CCKCC  ', '         ', '         ', '         ', '         ', '         ', '    R    ', '         ', '         ', '         ', '         ')
            .where('G', Predicates.blocks('botania:bifrost_perm'))
            .where('R', Predicates.blocks('botania:livingrock'))
            .where('L', Predicates.blocks('minecraft:lapis_block'))
            .where('P', Predicates.blocks('botania:terra_plate'))
            .where('N', Predicates.blocks('gtceu:overgrown_conduit_casing'))
            .where('E', Predicates.blocks('gtceu:reactor_core_casing'))
            .where('K', Predicates.controller(Predicates.blocks(definition.get())))
            .where('C', Predicates.blocks('gtceu:overgrown_plating_casing').setMinGlobalLimited(41)
                .or(Predicates.autoAbilities(definition.getRecipeTypes()))
                .or(Predicates.abilities(GTX.MANA_INPUT).setMaxGlobalLimited(1))
                .or(Predicates.abilities(GTX.MANA_OUTPUT).setMaxGlobalLimited(1))
                .or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1))
            )
            .where(' ', Predicates.any())
            .build()
        )
        .workableCasingModel(
            'gtceu:block/casings/overgrown_plating_casing/overgrown_plating_casing',
            'gtceu:block/multiblock/mana_infuser'
        )

    allthemods.create("mana_pool", "simple")
        .tiers(GTValues.HV, GTValues.EV, GTValues.IV, GTValues.LuV, GTValues.ZPM, GTValues.UV)
        .definition((tier, builder) =>
            builder
                .rotationState(RotationState.NON_Y_AXIS)
                .recipeType("mana_pool")
                .workableTieredHullModel("gtceu:block/machines/assembler")
        );

    allthemods.create("alfheim_trader", "simple")
        .tiers(GTValues.HV, GTValues.EV, GTValues.IV, GTValues.LuV, GTValues.ZPM, GTValues.UV)
        .definition((tier, builder) =>
            builder
                .rotationState(RotationState.NON_Y_AXIS)
                .recipeType("alfheim_trader")
                .workableTieredHullModel("gtceu:block/machines/assembler")
        );   

    allthemods.create("botanical_brewery", "simple")
        .tiers(GTValues.HV, GTValues.EV, GTValues.IV, GTValues.LuV, GTValues.ZPM, GTValues.UV)
        .definition((tier, builder) =>
            builder
                .rotationState(RotationState.NON_Y_AXIS)
                .recipeType("botanical_brewery")
                .workableTieredHullModel("gtceu:block/machines/brewery")
        );

    allthemods.create('orechid_grove', 'multiblock')
        .rotationState(RotationState.NON_Y_AXIS)
        .recipeTypes('orechid_grove')
        .appearanceBlock(() => Block.getBlock('gtceu:overgrown_plating_casing'))
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_NON_PERFECT])
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('NCCCCCN', 'NLLLLLN', 'NLLLLLN', 'NLLLLLN', 'NLLLLLN', 'CCCECCC')
            .aisle('CCCCCCC', 'LDDDDDL', 'LOOOOOL', 'LAAAAAL', 'LGGGGGL', 'CCCCCCC')
            .aisle('CCCCCCC', 'LDDDDDL', 'LOOOOOL', 'LAAAAAL', 'LGGGGGL', 'CCCCCCC')
            .aisle('CCCCCCC', 'LDDDDDL', 'LOOOOOL', 'LAAAAAL', 'LGGGGGL', 'CCCECCC')
            .aisle('CCCCCCC', 'LDDDDDL', 'LOOOOOL', 'LAAAAAL', 'LGGGGGL', 'CCCCCCC')
            .aisle('CCCCCCC', 'LDDDDDL', 'LOOOOOL', 'LAAAAAL', 'LGGGGGL', 'CCCCCCC')
            .aisle('NCCKCCN', 'NLLLLLN', 'NLLLLLN', 'NLLLLLN', 'NLLLLLN', 'CCCCCCC')
            .where('K', Predicates.controller(Predicates.blocks(definition.get())))
            .where('D', Predicates.blocks('minecraft:dirt')
                .or(Predicates.blocks('minecraft:grass_block'))
                .or(Predicates.blocks('minecraft:coarse_dirt'))
                .or(Predicates.blocks('minecraft:podzol'))
                .or(Predicates.blocks('minecraft:rooted_dirt')))
            .where('O', Predicates.blocks('botania:orechid'))
            .where('A', Predicates.air())
            .where('G', Predicates.blocks('minecraft:glowstone'))
            .where('N', Predicates.blocks('gtceu:overgrown_conduit_casing'))
            .where('L', Predicates.blocks('botania:elf_glass'))
            .where('E', Predicates.blocks('gtceu:reactor_core_casing'))
            .where('C', Predicates.blocks('gtceu:overgrown_plating_casing').setMinGlobalLimited(76)
                .or(Predicates.autoAbilities(definition.getRecipeTypes()))
                .or(Predicates.abilities(GTX.MANA_INPUT).setMaxGlobalLimited(1))
                .or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1))
            )
            .build()
        )
        .workableCasingModel(
            'gtceu:block/casings/overgrown_plating_casing/overgrown_plating_casing',
            'gtceu:block/multiblock/botanical_factory'
        );
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
