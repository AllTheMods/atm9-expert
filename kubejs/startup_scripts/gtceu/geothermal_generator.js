// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

const GeothermalGTX = Java.loadClass('com.gtextras.api.GTX');

const geothermalBasins = GeothermalGTX.basins('geothermal_generator')
    .doubleEvery(100)
    .lining(GTValues.LV, 'gtceu:steel_basin_lining')
    .lining(GTValues.MV, 'gtceu:aluminium_basin_lining')
    .lining(GTValues.HV, 'gtceu:stainless_steel_basin_lining')
    .lining(GTValues.EV, 'gtceu:titanium_basin_lining')
    .lining(GTValues.IV, 'gtceu:tungsten_steel_basin_lining')
    .hot(GTValues.LV, 500, 'minecraft:lava', 'minecraft:magma_block')
    .hot(GTValues.MV, 650, 'botania:blaze_block', 'twilightforest:fiery_block')
    .hot(GTValues.HV, 800, 'powah:blazing_crystal_block', 'powah:uraninite_block')
    .hot(GTValues.EV, 950, 'allthemodium:soul_lava', 'gtceu:plutonium_block')
    .hot(GTValues.IV, 1100, 'gtceu:blazing_pyrotheum_block')
    .cold(GTValues.LV, 0, 'minecraft:water', 'minecraft:snow_block')
    .cold(GTValues.MV, -50, 'minecraft:ice', 'minecraft:powder_snow')
    .cold(GTValues.HV, -100, 'minecraft:packed_ice')
    .cold(GTValues.EV, -150, 'minecraft:blue_ice', 'powah:dry_ice')
    .cold(GTValues.IV, -200, 'gtceu:gelid_cryotheum_block', 'gtceu:thermal_coolant', 'gtceu:super_coolant', 'ad_astra:permafrost');

GTCEuStartupEvents.registry('gtceu:recipe_type', allthemods => {
    allthemods.create('geothermal_generator')
        .category('generator')
        .setEUIO('out')
        .setMaxIOSize(4, 0, 0, 0)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.TURBINE);
})

GTCEuStartupEvents.registry('gtceu:machine', allthemods => {
    GeothermalGTX.basinGenerator(allthemods.create('geothermal_generator', 'multiblock'), geothermalBasins)
        .rotationState(RotationState.NON_Y_AXIS)
        .recipeType('geothermal_generator')
        .appearanceBlock(GTBlocks.CASING_STEEL_SOLID)
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('             ', ' CCC     CCC ', '             ', '             ', '             ', '             ')
            .aisle(' SSS CCC SSS ', 'CHHHCCCCCWWWC', '             ', '     CBC     ', '    CCBCC    ', '     CBC     ')
            .aisle(' SSS CCC SSS ', 'CHHHCCCCCWWWC', '  P   C   P  ', '  P CCBCC P  ', '  PPCCBCCPP  ', '    CCBCC    ')
            .aisle(' SSS CCC SSS ', 'CHHHCCKCCWWWC', '             ', '     CBC     ', '    CCBCC    ', '     CBC     ')
            .aisle('             ', ' CCC     CCC ', '             ', '             ', '             ', '             ')
            .where('K', Predicates.controller(Predicates.blocks(definition.get())))
            .where('C', Predicates.blocks(GTBlocks.CASING_STEEL_SOLID.get()).setMinGlobalLimited(55)
                .or(Predicates.abilities(PartAbility.OUTPUT_ENERGY, GeothermalGTX.FE_OUTPUT).setExactLimit(1).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1)))
            .where('S', geothermalBasins.liningBlock())
            .where('H', geothermalBasins.hotBlock())
            .where('W', geothermalBasins.coldBlock())
            .where('P', Predicates.blocks('gtceu:steel_pipe_casing'))
            .where('B', Predicates.blocks('gtceu:steel_gearbox'))
            .where(' ', Predicates.any())
            .build())
        .workableCasingModel(
            'gtceu:block/casings/solid/machine_casing_solid_steel',
            'gtceu:block/multiblock/generator/large_steel_boiler'
        );
})
