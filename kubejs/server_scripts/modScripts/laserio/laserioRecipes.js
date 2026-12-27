// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const mvDuration = 200
    const hvDuration = 300

    allthemods.recipes.gtceu.assembler('gregification:laserio/logic_chip_raw')
        .itemInputs([
            '#gtceu:circuits/mv',
            '4x #forge:plates/aluminum',
            '2x #forge:plates/plastic',
            '2x #forge:dusts/redstone',
            'create:polished_rose_quartz',
            '4x #forge:fine_wires/conductive_alloy'
        ])
        .itemOutputs('4x laserio:logic_chip_raw')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:laserio/laser_connector')
        .itemInputs([
            'gtceu:mv_machine_hull',
            'gtceu:mv_emitter',
            'laserio:logic_chip',
            '2x gtceu:tempered_glass',
            '4x #forge:plates/aluminum',
            'botania:lens_normal',
            '2x #forge:rings/energetic_alloy'
        ])
        .itemOutputs('laserio:laser_connector')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:laserio/laser_node')
        .itemInputs([
            'laserio:laser_connector',
            '4x #forge:plates/plastic',
            '4x gtceu:tempered_glass',
            'enderio:item_conduit',
            '4x #forge:screws/soularium'
        ])
        .itemOutputs('laserio:laser_node')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:laserio/laser_connector_advanced')
        .itemInputs([
            'laserio:laser_connector',
            'gtceu:ruby_lens',
            '4x #forge:plates/stainless_steel',
            '3x #forge:foils/stainless_steel',
            'occultism:stable_wormhole',
            '2x #forge:rings/lumium'
        ])
        .itemOutputs('laserio:laser_connector_advanced')
        .duration(hvDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:laserio/card_item')
        .itemInputs([
            'laserio:logic_chip',
            'gtceu:mv_conveyor_module',
            'create:brass_funnel',
            '2x #forge:foils/soularium'
        ])
        .itemOutputs('laserio:card_item')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:laserio/card_fluid')
        .itemInputs([
            'laserio:logic_chip',
            'gtceu:mv_electric_pump',
            'create:smart_fluid_pipe',
            '2x #forge:foils/signalum'
        ])
        .itemOutputs('laserio:card_fluid')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:laserio/card_energy')
        .itemInputs([
            'laserio:logic_chip',
            'gtceu:mv_voltage_coil',
            'enderio:basic_capacitor',
            '4x #forge:fine_wires/energetic_alloy'
        ])
        .itemOutputs('laserio:card_energy')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:laserio/card_chemical')
        .itemInputs([
            'laserio:logic_chip',
            'mekanism:basic_chemical_tank',
            'mekanism:gauge_dropper',
            '2x #forge:foils/compressed_iron'
        ])
        .itemOutputs('laserio:card_chemical')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:laserio/card_redstone')
        .itemInputs([
            'laserio:logic_chip',
            'create:redstone_link',
            'railcraft:signal_circuit',
            '4x #forge:fine_wires/red_alloy'
        ])
        .itemOutputs('laserio:card_redstone')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:laserio/filter_basic')
        .itemInputs([
            'laserio:logic_chip',
            'gtceu:item_filter',
            'immersiveengineering:sorter',
            '4x #forge:screws/compressed_iron'
        ])
        .itemOutputs('4x laserio:filter_basic')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:laserio/overclocker_card')
        .itemInputs([
            'laserio:logic_chip',
            'pneumaticcraft:speed_upgrade',
            'gtceu:mv_electric_motor',
            '2x #forge:gears/signalum'
        ])
        .itemOutputs('laserio:overclocker_card')
        .duration(mvDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:laserio/overclocker_node')
        .itemInputs([
            'laserio:logic_chip',
            'ae2:speed_card',
            'gtceu:hv_electric_motor',
            '2x #forge:gears/lumium'
        ])
        .itemOutputs('laserio:overclocker_node')
        .duration(hvDuration)
        .EUt(HV)
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
