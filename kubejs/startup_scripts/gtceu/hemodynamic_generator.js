// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

const HemodynamicGTX = Java.loadClass('com.gtextras.api.GTX');

const hemodynamicBaseEU = 5120;

GTCEuStartupEvents.registry('gtceu:recipe_type', allthemods => {
    allthemods.create('hemodynamic_generator')
        .category('generator')
        .setEUIO('out')
        .setMaxIOSize(0, 0, 4, 1)
        .setProgressBar(GuiTextures.PROGRESS_BAR_GAS_COLLECTOR, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.TURBINE)
})

GTCEuStartupEvents.registry('gtceu:machine', allthemods => {
    HemodynamicGTX.rotorGenerator(allthemods.create('hemodynamic_generator', 'multiblock'), GTValues.EV, hemodynamicBaseEU)
        .rotationState(RotationState.ALL)
        .recipeType('hemodynamic_generator')
        .appearanceBlock(() => Block.getBlock('gtceu:dark_gem_casing'))
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('  CCCCCCCCCCC  ', '               ', '               ', '               ', '               ', '               ', '               ', '               ', '               ', '               ')
            .aisle(' CCCCCCCCCCCCC ', '  CCC     CCC  ', '  GGG    CTTTC ', '  GGG   CTTTTTC', '  GGG   CTTTTTC', '  GGG   CTTTTTC', '  GGG    CTTTC ', '  GGG     CCC  ', '  CCC          ', '               ')
            .aisle('CCCCCCCCCCCCCCC', ' CVVVC    TTT  ', ' R   R   T   T ', ' R   R  T     T', ' R   R  T  X  T', ' R   R  T     T', ' R   R   T   T ', ' R   R    TTT  ', ' CVVVC         ', '               ')
            .aisle('CCCCCCCCCCCCCCC', 'CVVBVVCPP TTT  ', 'G     G  T   T ', 'G     G T     T', 'G     G T  X  T', 'G     G T     T', 'G     G  T   T ', 'G     G   TTT  ', 'CVVVVVC    R   ', '   RGGGGGGGR   ')
            .aisle('CCCCCCCCCCCCCCC', 'CVBBBVCPP TTT  ', 'G     G  T   T ', 'G     G T     T', 'G     G T  X  T', 'G     G T     T', 'G     G  T   T ', 'G  R  G   TTT  ', 'CVVVVVC        ', '               ')
            .aisle('CCCCCCCCCCCCCCC', 'CVVBVVCPP TTT  ', 'G     G  T   T ', 'G     G T     T', 'G     G T  X  T', 'G     G T     T', 'G     G  T   T ', 'G     G   TTT  ', 'CVVVVVC    R   ', '   RGGGGGGGR   ')
            .aisle('CCCCCCCCCCCCCCC', ' CVVVC    TTT  ', ' G   G   TTTTT ', ' G   G  TTTTTTT', ' G   G  TTTHTTT', ' G   G  TTTTTTT', ' G   G   TTTTT ', ' G   G    TTT  ', ' CVVVC         ', '               ')
            .aisle(' CCCCCCCCCCCCC ', '  CCC CCC CCC  ', '  GGG  C C###C ', '  GGG   C#####C', '  GGG   C#####C', '  GGG   C#####C', '  GGG    C###C ', '  GGG     CCC  ', '  CCC          ', '               ')
            .aisle('  CCCCCCCCCCC  ', '      CKC      ', '       C       ', '               ', '               ', '               ', '               ', '               ', '               ', '               ')
            .where('K', Predicates.controller(Predicates.blocks(definition.get())))
            .where(' ', Predicates.any())
            .where('#', Predicates.air())
            .where('C', Predicates.blocks('gtceu:dark_gem_casing').setMinGlobalLimited(179)
                .or(Predicates.abilities(PartAbility.IMPORT_FLUIDS).setMaxGlobalLimited(4))
                .or(Predicates.abilities(PartAbility.EXPORT_FLUIDS).setMaxGlobalLimited(1))
                .or(Predicates.abilities(PartAbility.OUTPUT_ENERGY).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
            )
            .where('H', HemodynamicGTX.rotorHolder(GTValues.EV))
            .where('T', Predicates.blocks('gtceu:titanium_turbine_casing'))
            .where('X', Predicates.blocks('gtceu:titanium_gearbox'))
            .where('P', Predicates.blocks('gtceu:titanium_pipe_casing'))
            .where('V', Predicates.blocks('gtceu:sanguine_vessel_casing'))
            .where('R', Predicates.blocks('gtceu:blood_vein_casing'))
            .where('B', Predicates.blocks('gtceu:blood_splash_casing'))
            .where('G', Predicates.blocks('gtceu:laminated_glass'))
            .build()
        )
        .workableCasingModel('gtceu:block/casings/dark_gem_casing/dark_gem_casing', 'gtceu:block/multiblock/generator/large_gas_turbine')
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.