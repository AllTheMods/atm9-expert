// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const dynamoDuration = 1200

    allthemods.recipes.gtceu.assembler('gregification:thermal/dynamo_stirling')
        .itemInputs([
            'gtceu:mv_machine_hull',
            '2x #forge:gears/steel',
            '#gtceu:circuits/mv',
            '2x #forge:rods/long/steel',
            '4x #forge:plates/redstone',
            'immersiveengineering:dynamo'
        ])
        .inputFluids('#forge:lubricant 1000')
        .itemOutputs('thermal:dynamo_stirling')
        .circuit(1)
        .duration(dynamoDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/dynamo_compression')
        .itemInputs([
            'gtceu:mv_machine_hull',
            '2x #forge:gears/compressed_iron',
            '#gtceu:circuits/mv',
            '2x #forge:rods/long/steel',
            '4x #forge:plates/redstone',
            'pneumaticcraft:turbine_rotor'
        ])
        .inputFluids('#forge:lubricant 1000')
        .itemOutputs('thermal:dynamo_compression')
        .circuit(2)
        .duration(dynamoDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/dynamo_disenchantment')
        .itemInputs([
            'gtceu:mv_machine_hull',
            '2x #forge:gears/gold',
            '#gtceu:circuits/mv',
            '2x #forge:rods/long/steel',
            '4x #forge:plates/redstone',
            'ars_nouveau:source_jar'
        ])
        .inputFluids('#forge:lubricant 1000')
        .itemOutputs('thermal:dynamo_disenchantment')
        .circuit(3)
        .duration(dynamoDuration)
        .EUt(MV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/dynamo_magmatic')
        .itemInputs([
            'gtceu:hv_machine_hull',
            '2x #forge:gears/dark_steel',
            '#gtceu:circuits/hv',
            '2x #forge:rods/long/stainless_steel',
            '4x #forge:plates/redstone',
            'reliquary:molten_core'
        ])
        .inputFluids('#forge:lubricant 1000')
        .itemOutputs('thermal:dynamo_magmatic')
        .circuit(4)
        .duration(dynamoDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/dynamo_lapidary')
        .itemInputs([
            'gtceu:hv_machine_hull',
            '2x #forge:gears/elementium',
            '#gtceu:circuits/hv',
            '2x #forge:rods/long/stainless_steel',
            '4x #forge:plates/redstone',
            'occultism:spirit_attuned_crystal'
        ])
        .inputFluids('#forge:lubricant 1000')
        .itemOutputs('thermal:dynamo_lapidary')
        .circuit(6)
        .duration(dynamoDuration)
        .EUt(HV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/dynamo_gourmand')
        .itemInputs([
            'gtceu:ev_machine_hull',
            '2x #forge:gears/end_steel',
            '#gtceu:circuits/ev',
            '2x #forge:rods/long/titanium',
            '4x #forge:plates/redstone',
            'botania:rune_gluttony'
        ])
        .inputFluids('#forge:lubricant 1000')
        .itemOutputs('thermal:dynamo_gourmand')
        .circuit(7)
        .duration(dynamoDuration)
        .EUt(EV)

    allthemods.recipes.gtceu.assembler('gregification:thermal/dynamo_frost')
        .itemInputs([
            'gtceu:iv_machine_hull',
            '2x #forge:gears/enderium',
            '#gtceu:circuits/iv',
            '2x #forge:rods/long/tungsten_steel',
            '4x #forge:plates/redstone',
            'reliquary:frozen_core'
        ])
        .inputFluids('#forge:lubricant 1000')
        .itemOutputs('thermal_extra:dynamo_frost')
        .circuit(8)
        .duration(dynamoDuration)
        .EUt(IV)
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
