// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

GTCEuStartupEvents.registry('gtceu:recipe_type', allthemods => {
    allthemods.create('sunnarium_generator')
        .category('generator')
        .setEUIO('out')
        .setMaxIOSize(1, 0, 0, 0)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.SCIENCE)

    allthemods.create('lunarium_generator')
        .category('generator')
        .setEUIO('out')
        .setMaxIOSize(1, 0, 0, 0)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.SCIENCE)

    allthemods.create('industrial_leacher')
        .category('industrial_leacher')
        .setEUIO('in')
        .setMaxIOSize(3, 3, 6, 6)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.CHEMICAL)

    allthemods.create('acid_brewing_vat')
        .category('acid_brewing_vat')
        .setEUIO('in')
        .setMaxIOSize(3, 3, 6, 6)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.CHEMICAL)

    allthemods.create('dissolution_tank')
        .category('dissolution_tank')
        .setEUIO('in')
        .setMaxIOSize(6, 6, 6, 6)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.CHEMICAL)

    allthemods.create('subatomic_projectile_launcher')
        .category('subatomic_projectile_launcher')
        .setEUIO('in')
        .setMaxIOSize(2, 1, 0, 0)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.SCIENCE)

    allthemods.create('twilight_layline')
        .category('twilight_layline')
        .setEUIO('in')
        .setMaxIOSize(3, 9, 3, 3)
        .setSound(GTSoundEntries.CHEMICAL)
        .setProgressBar(GuiTextures.PROGRESS_BAR_EXTRACT, FillDirection.LEFT_TO_RIGHT)

})

// Coil temperature check and coil EU discount for a recipe that OC_PERFECT has already overclocked.
// With 4A/16A energy hatches, OC_PERFECT overclocks to the hatches' total power, which can put a
// low-parallel recipe above the machine's voltage tier. The stock ebfOverclock then re-checks the
// tier on that overclocked recipe and cancels it ("Voltage Tier Too Low").
// Keep the stock result whenever stock accepts the recipe. When stock cancels and the coils are hot
// enough, apply only the coil EU discount. OC_PERFECT still checks the base recipe's tier first.
const midTechCoilModifier = (machine, recipe) => {
    let stock = GTRecipeModifiers.ebfOverclock(machine, recipe)
    try {
        if (stock.apply(recipe) != null) return stock
        let furnaceTemp = machine.getCoilType().getCoilTemperature() + 100 * Math.max(0, machine.getTier() - GTValues.MV)
        let recipeTemp = recipe.data.getInt('ebf_temp')
        if (!recipe.data.contains('ebf_temp') || recipeTemp > furnaceTemp) return stock
        let steps = recipeTemp < 900 ? 0 : Math.max(0, Math.floor((furnaceTemp - recipeTemp) / 900))
        return ModifierFunction.builder().eutMultiplier(Math.pow(0.95, steps)).build()
    } catch (e) {
        return stock
    }
}

GTCEuStartupEvents.registry('gtceu:machine', allthemods => {
    allthemods.create("twilight_layline", "simple")
    .tiers(GTValues.IV, GTValues.LuV, GTValues.ZPM, GTValues.UV)
    .definition((tier, builder) =>
        builder
            .rotationState(RotationState.NON_Y_AXIS)
            .recipeType("twilight_layline")
            .workableTieredHullModel("gtceu:block/machines/twilight_layline")
    );    
        
    allthemods.create('subatomic_projectile_launcher', 'multiblock')
        .rotationState(RotationState.NON_Y_AXIS)
        .recipeType('subatomic_projectile_launcher')
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_PERFECT])
        .appearanceBlock(GCYMBlocks.CASING_ATOMIC)
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('CCCCC', 'CTTTC', 'CTTTC', 'CTTTC', 'CCCCC')
            .aisle('FCCCF', 'G   G', 'G   G', 'G   G', 'FCCCF')
            .aisle('FCCCF', 'G   G', 'G   G', 'G   G', 'FCCCF')
            .aisle('FCCCF', 'G   G', 'G   G', 'G   G', 'FCCCF')
            .aisle('OOOOO', 'O   O', 'O   O', 'O   O', 'OOOOO')
            .aisle('FCCCF', 'C   C', 'C   C', 'C   C', 'FCCCF')
            .aisle('OOOOO', 'O   O', 'O   O', 'O   O', 'OOOOO')
            .aisle('FCCCF', 'C   C', 'C   C', 'C   C', 'FCCCF')
            .aisle('OOOOO', 'O   O', 'O   O', 'O   O', 'OOOOO')
            .aisle('FCCCF', 'C   C', 'C   C', 'C   C', 'FCCCF')
            .aisle('OOOOO', 'O   O', 'O   O', 'O   O', 'OOOOO')
            .aisle('FCCCF', 'C   C', 'C   C', 'C   C', 'FCCCF')
            .aisle('CCCCC', 'C   C', 'C   C', 'C   C', 'CCCCC')
            .aisle('FGGGF', 'G   G', 'G   G', 'G   G', 'FGGGF')
            .aisle('CCCCC', 'C   C', 'C   C', 'C   C', 'CCCCC')
            .aisle('FGGGF', 'G   G', 'G   G', 'G   G', 'FGGGF')
            .aisle('CCCCC', 'C   C', 'C   C', 'C   C', 'CCCCC')
            .aisle('FGGGF', 'G   G', 'G   G', 'G   G', 'FGGGF')
            .aisle('FCCCF', 'C   C', 'C   C', 'C   C', 'FCCCF')
            .aisle('FCCCF', 'C   C', 'C   C', 'C   C', 'FCCCF')
            .aisle('FCCCF', 'C   C', 'C   C', 'C   C', 'FCCCF')
            .aisle('CCCCC', 'CDDDC', 'CDDDC', 'CDDDC', 'CCCCC')
            .aisle('CCCCC', 'CCCCC', 'CCKCC', 'CCCCC', 'CCCCC')
            .where('K', Predicates.controller(Predicates.blocks(definition.get())))
            .where('C', Predicates.blocks('gtceu:atomic_casing').setMinGlobalLimited(60)
                .or(Predicates.autoAbilities(definition.getRecipeTypes()))
                .or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
            )
            .where('O', Predicates.blocks(GTBlocks.FUSION_COIL.get()))
            .where('G', Predicates.blocks('gtceu:fusion_glass'))
            .where('F', Predicates.frames(GTMaterials.Tritanium))
            .where('D', Predicates.blocks('minecraft:dispenser'))
            .where('T', Predicates.blocks('minecraft:target'))
            .where(' ', Predicates.any())
            .build()
        )
        .workableCasingModel(
            'gtceu:block/casings/gcym/atomic_casing',
            'gtceu:block/multiblock/fusion_reactor'
        )

    allthemods.create('sunnarium_generator', 'generator')
        .tiers(GTValues.LuV, GTValues.ZPM, GTValues.UV)
        .definition((tier, builder) =>
            builder
                .rotationState(RotationState.NON_Y_AXIS)
                .recipeType('sunnarium_generator')
                .recipeModifier(MachineModifiers.SIMPLE_GENERATOR, true)
                .workableTieredHullModel('gtceu:block/generators/combustion')
        )

    allthemods.create('lunarium_generator', 'generator')
        .tiers(GTValues.LuV, GTValues.ZPM, GTValues.UV)
        .definition((tier, builder) =>
            builder
                .rotationState(RotationState.NON_Y_AXIS)
                .recipeType('lunarium_generator')
                .recipeModifier(MachineModifiers.SIMPLE_GENERATOR, true)
                .workableTieredHullModel('gtceu:block/generators/combustion')
        )

    allthemods.create('acid_brewing_vat', 'multiblock')
        .rotationState(RotationState.NON_Y_AXIS)
        .recipeTypes('acid_brewing_vat')
        .machine((holder) => new CoilWorkableElectricMultiblockMachine(holder))
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_PERFECT, midTechCoilModifier])
        .appearanceBlock(GTBlocks.CASING_TUNGSTENSTEEL_ROBUST)
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('CCCCCCC', 'PDTTTDP', 'PDTTTDP', 'PDTTTDP', 'CCCCCCC')
            .aisle('CCCCCCC', 'D     D', 'D     D', 'D     D', 'CCCCCCC')
            .aisle('CCTTTCC', 'T     T', 'T     T', 'T     T', 'CCTTTCC')
            .aisle('CCTTTCC', 'T     T', 'T     T', 'T     T', 'CCTTTCC')
            .aisle('CCTTTCC', 'T     T', 'T     T', 'T     T', 'CCTTTCC')
            .aisle('CCCCCCC', 'D     D', 'D     D', 'D     D', 'CCCCCCC')
            .aisle('CCCKCCC', 'PDTTTDP', 'PDTTTDP', 'PDTTTDP', 'CCCCCCC')
            .where('D', Predicates.heatingCoils())
            .where('K', Predicates.controller(Predicates.blocks(definition.get())))
            .where('T', Predicates.blocks(GTBlocks.CASING_PTFE_INERT.get()))
            .where('P', Predicates.blocks(GTBlocks.CASING_TUNGSTENSTEEL_PIPE.get()))
            .where('C', Predicates.blocks(GTBlocks.CASING_TUNGSTENSTEEL_ROBUST.get())
                .or(Predicates.autoAbilities(definition.getRecipeTypes()))
                .or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1))
            )
            .where(' ', Predicates.any())
            .build()
        )
        .workableCasingModel(
            'gtceu:block/casings/solid/machine_casing_robust_tungstensteel',
            'gtceu:block/multiblock/large_chemical_reactor'
        )

    allthemods.create('industrial_leacher', 'multiblock')
        .rotationState(RotationState.NON_Y_AXIS)
        .recipeTypes('industrial_leacher')
        .machine((holder) => new CoilWorkableElectricMultiblockMachine(holder))
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_PERFECT, midTechCoilModifier])
        .appearanceBlock(GTBlocks.CASING_TUNGSTENSTEEL_ROBUST)
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('CCCCCCC', 'P     P', 'P     P', 'P     P', 'P     P', 'P     P', 'CCCCCCC')
            .aisle('CCCCCCC', '       ', '       ', '       ', '       ', '       ', 'CCCCCCC')
            .aisle('CCTTTCC', '  DDD  ', '  TTT  ', '  TTT  ', '  TTT  ', '  DDD  ', 'CCTTTCC')
            .aisle('CCTTTCC', '  D D  ', '  T T  ', '  T T  ', '  T T  ', '  D D  ', 'CCTTTCC')
            .aisle('CCTTTCC', '  DDD  ', '  TTT  ', '  TTT  ', '  TTT  ', '  DDD  ', 'CCTTTCC')
            .aisle('CCCCCCC', '       ', '       ', '       ', '       ', '       ', 'CCCCCCC')
            .aisle('CCCKCCC', 'P     P', 'P     P', 'P     P', 'P     P', 'P     P', 'CCCCCCC')
            .where('D', Predicates.heatingCoils())
            .where('K', Predicates.controller(Predicates.blocks(definition.get())))
            .where('T', Predicates.blocks(GTBlocks.CASING_PTFE_INERT.get()))
            .where('P', Predicates.blocks(GTBlocks.CASING_TUNGSTENSTEEL_PIPE.get()))
            .where('C', Predicates.blocks(GTBlocks.CASING_TUNGSTENSTEEL_ROBUST.get())
                .or(Predicates.autoAbilities(definition.getRecipeTypes()))
                .or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1))
            )
            .where(' ', Predicates.any())
            .build()
        )
        .workableCasingModel(
            'gtceu:block/casings/solid/machine_casing_robust_tungstensteel',
            'gtceu:block/multiblock/large_chemical_reactor'
        )

    allthemods.create('dissolution_tank', 'multiblock')
        .rotationState(RotationState.NON_Y_AXIS)
        .recipeTypes('dissolution_tank')
        .machine((holder) => new CoilWorkableElectricMultiblockMachine(holder))
        .recipeModifiers([GTRecipeModifiers.PARALLEL_HATCH, GTRecipeModifiers.OC_PERFECT, midTechCoilModifier])
        .appearanceBlock(GTBlocks.CASING_TUNGSTENSTEEL_ROBUST)
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('CCCCCCC', '       ', '       ', '       ', '       ', 'CCCCCCC')
            .aisle('CCCCCCC', ' TTTTT ', ' DDDDD ', ' DDDDD ', ' TTTTT ', 'CCCCCCC')
            .aisle('CCCCCCC', ' T   T ', ' D   D ', ' D   D ', ' T   T ', 'CCCCCCC')
            .aisle('CCCCCCC', ' T   T ', ' D   D ', ' D   D ', ' T   T ', 'CCCCCCC')
            .aisle('CCCCCCC', ' T   T ', ' D   D ', ' D   D ', ' T   T ', 'CCCCCCC')
            .aisle('CCCCCCC', ' TTTTT ', ' DDDDD ', ' DDDDD ', ' TTTTT ', 'CCCCCCC')
            .aisle('CCCKCCC', '       ', '       ', '       ', '       ', 'CCCCCCC')
            .where('D', Predicates.heatingCoils())
            .where('K', Predicates.controller(Predicates.blocks(definition.get())))
            .where('T', Predicates.blocks(GTBlocks.CASING_PTFE_INERT.get()))
            .where('P', Predicates.blocks(GTBlocks.CASING_TUNGSTENSTEEL_PIPE.get()))
            .where('C', Predicates.blocks(GTBlocks.CASING_TUNGSTENSTEEL_ROBUST.get())
                .or(Predicates.autoAbilities(definition.getRecipeTypes()))
                .or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1))
            )
            .where(' ', Predicates.any())
            .build()
        )
        .workableCasingModel(
            'gtceu:block/casings/solid/machine_casing_robust_tungstensteel',
            'gtceu:block/multiblock/large_chemical_reactor'
        )
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
