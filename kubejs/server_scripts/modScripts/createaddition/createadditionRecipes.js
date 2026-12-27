// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const createAdditionDuration = 200
    const createAdditionEut = MV

    allthemods.recipes.gtceu.assembler('gregification:createaddition/alternator')
        .itemInputs([
            'gtceu:mv_machine_hull',
            'gtceu:mv_electric_motor',
            '4x #forge:plates/iron',
            '4x #gtceu:wires/single/copper',
            '2x #gtceu:capacitors',
            '#gtceu:circuits/mv',
            'immersiveengineering:coil_mv',
            '4x #forge:fine_wires/energetic_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('createaddition:alternator')
        .duration(createAdditionDuration)
        .EUt(createAdditionEut)

    allthemods.recipes.gtceu.assembler('gregification:createaddition/electric_motor')
        .itemInputs([
            'gtceu:mv_machine_hull',
            'gtceu:mv_electric_motor',
            '4x #forge:plates/brass',
            '4x #gtceu:wires/single/copper',
            '2x #gtceu:capacitors',
            '#gtceu:circuits/mv',
            'create:rotation_speed_controller',
            '2x #forge:gears/red_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('createaddition:electric_motor')
        .duration(createAdditionDuration)
        .EUt(createAdditionEut)

    allthemods.recipes.gtceu.assembler('gregification:createaddition/portable_energy_interface')
        .itemInputs([
            'create:brass_casing',
            'create:chute',
            '4x #gtceu:wires/single/copper',
            '2x #gtceu:capacitors',
            'ae2:energy_acceptor',
            '2x #forge:springs/signalum'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('createaddition:portable_energy_interface')
        .duration(createAdditionDuration)
        .EUt(createAdditionEut)

    allthemods.recipes.gtceu.assembler('gregification:createaddition/modular_accumulator')
        .itemInputs([
            'create:brass_casing',
            '#gtceu:batteries/mv',
            '2x #gtceu:wires/single/gold',
            '2x #gtceu:capacitors',
            '#gtceu:circuits/mv',
            'enderio:basic_capacitor',
            '4x #forge:foils/conductive_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('createaddition:modular_accumulator')
        .duration(createAdditionDuration)
        .EUt(createAdditionEut)
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
