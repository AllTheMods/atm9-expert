// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const machineDuration = 300
    const materialDuration = 200
    const glassDuration = 400

    allthemods.recipes.gtceu.assembler('gregification:deepresonance/machine_frame')
        .itemInputs([
            'gtceu:mv_machine_hull',
            'immersiveengineering:light_engineering',
            '4x #forge:plates/resonating',
            '4x #forge:screws/aluminium'
        ])
        .itemOutputs('deepresonance:machine_frame')
        .duration(machineDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:deepresonance/generator_part')
        .itemInputs([
            'deepresonance:machine_frame',
            '2x immersiveengineering:coil_mv',
            'powah:capacitor_basic_large',
            '2x #forge:plates/resonating',
            '2x #forge:rings/energetic_alloy'
        ])
        .itemOutputs('deepresonance:generator_part')
        .duration(machineDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:deepresonance/generator_controller')
        .itemInputs([
            'deepresonance:machine_frame',
            'immersiveengineering:logic_unit',
            'gtceu:mv_sensor',
            '2x #gtceu:circuits/mv',
            '2x #forge:plates/blue_steel'
        ])
        .itemOutputs('deepresonance:generator_controller')
        .duration(machineDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:deepresonance/energy_collector')
        .itemInputs([
            'deepresonance:machine_frame',
            'gtceu:mv_emitter',
            'botania:prism',
            'occultism:spirit_attuned_gem',
            '2x #forge:plates/resonating',
            '2x #forge:plates/rose_gold'
        ])
        .itemOutputs('deepresonance:energy_collector')
        .duration(machineDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:deepresonance/smelter')
        .itemInputs([
            'deepresonance:machine_frame',
            'create:blaze_burner',
            '4x deepresonance:filter_material',
            '2x #forge:plates/invar'
        ])
        .itemOutputs('deepresonance:smelter')
        .duration(machineDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:deepresonance/tank')
        .itemInputs([
            'pneumaticcraft:large_tank',
            '2x thermal:signalum_glass',
            '2x #forge:plates/resonating',
            '2x #forge:screws/red_steel'
        ])
        .itemOutputs('deepresonance:tank')
        .duration(machineDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:deepresonance/valve')
        .itemInputs([
            'deepresonance:machine_frame',
            'gtceu:mv_fluid_regulator',
            'pneumaticcraft:regulator_tube_module',
            '2x deepresonance:filter_material',
            '2x #forge:plates/aluminum'
        ])
        .itemOutputs('deepresonance:valve')
        .duration(machineDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:deepresonance/purifier')
        .itemInputs([
            'deepresonance:machine_frame',
            'gtceu:mv_electric_pump',
            'enderio:energized_gear',
            '4x deepresonance:filter_material',
            '2x #forge:plates/conductive_alloy'
        ])
        .itemOutputs('deepresonance:purifier')
        .duration(machineDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:deepresonance/crystallizer')
        .itemInputs([
            'deepresonance:machine_frame',
            'ae2:growth_accelerator',
            'ars_nouveau:source_gem_block',
            'enderio:basic_capacitor',
            '2x #forge:plates/soularium'
        ])
        .itemOutputs('deepresonance:crystallizer')
        .duration(machineDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:deepresonance/pedestal')
        .itemInputs([
            'deepresonance:machine_frame',
            'ars_nouveau:arcane_pedestal',
            'gtceu:mv_robot_arm',
            '2x #forge:plates/energetic_alloy'
        ])
        .itemOutputs('deepresonance:pedestal')
        .duration(machineDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:deepresonance/laser')
        .itemInputs([
            'deepresonance:machine_frame',
            'gtceu:mv_emitter',
            'laserio:laser_connector',
            'ae2:energy_cell',
            '2x #forge:plates/signalum'
        ])
        .itemOutputs('deepresonance:laser')
        .duration(machineDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:deepresonance/lens')
        .itemInputs([
            'botania:lens_redirect',
            '4x #forge:plates/resonating',
            '2x thermal:signalum_glass',
            '2x #forge:rings/signalum'
        ])
        .itemOutputs('deepresonance:lens')
        .duration(machineDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:deepresonance/radiation_monitor')
        .itemInputs([
            'mekanism:dosimeter',
            'gtceu:mv_sensor',
            'minecraft:clock',
            '2x #forge:plates/signalum'
        ])
        .itemOutputs('deepresonance:radiation_monitor')
        .duration(machineDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:deepresonance/radiation_suit_helmet')
        .itemInputs([
            'thermal:hazmat_helmet',
            '4x #forge:plates/resonating',
            '4x #forge:plates/lead'
        ])
        .itemOutputs('deepresonance:radiation_suit_helmet')
        .duration(machineDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:deepresonance/radiation_suit_chestplate')
        .itemInputs([
            'thermal:hazmat_chestplate',
            '4x #forge:plates/resonating',
            '4x #forge:plates/lead'
        ])
        .itemOutputs('deepresonance:radiation_suit_chestplate')
        .duration(machineDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:deepresonance/radiation_suit_leggings')
        .itemInputs([
            'thermal:hazmat_leggings',
            '4x #forge:plates/resonating',
            '4x #forge:plates/lead'
        ])
        .itemOutputs('deepresonance:radiation_suit_leggings')
        .duration(machineDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:deepresonance/radiation_suit_boots')
        .itemInputs([
            'thermal:hazmat_boots',
            '4x #forge:plates/resonating',
            '4x #forge:plates/lead'
        ])
        .itemOutputs('deepresonance:radiation_suit_boots')
        .duration(machineDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:deepresonance/filter_material')
        .itemInputs([
            '4x #forge:dusts/zeolite',
            '2x #forge:dusts/diatomite',
            '2x #forge:dusts/activated_carbon',
            '2x immersiveengineering:hemp_fabric'
        ])
        .inputFluids('#forge:glue 288')
        .itemOutputs('8x deepresonance:filter_material')
        .duration(materialDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:deepresonance/dense_obsidian')
        .itemInputs([
            '4x deepresonance:spent_filter_material',
            '4x minecraft:obsidian',
            '4x #forge:dusts/barite'
        ])
        .inputFluids('#forge:concrete 576')
        .itemOutputs('4x deepresonance:dense_obsidian')
        .duration(materialDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.electric_blast_furnace('gregification:deepresonance/dense_glass')
        .itemInputs([
            '4x deepresonance:spent_filter_material',
            '4x #forge:dusts/borosilicate_glass',
            '4x #forge:dusts/massicot'
        ])
        .itemOutputs('4x deepresonance:dense_glass')
        .blastFurnaceTemp(1500)
        .duration(glassDuration)
        .EUt(MV)
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
