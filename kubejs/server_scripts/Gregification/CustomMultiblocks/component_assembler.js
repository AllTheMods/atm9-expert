// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const [ ULV, LV, MV, HV, EV, IV, LuV, ZPM, UV, UHV, UEV, UIV, UXV, OpV, MAX ] = GTValues.VA;

    const casingEut = UV;
    const hullDuration = 100;
    const opticsDuration = 150;
    const excimerDuration = 200;
    const controllerDuration = 400;

    allthemods.recipes.gtceu.assembler('gregification:craft_lithography_hull_casing')
        .itemInputs(
            'gtceu:uv_machine_casing',
            '#forge:plates/invar',
            '#forge:plates/desh',
            '#forge:plates/ostrum',
            '#forge:plates/calorite',
            '#forge:rods/magnetic_samarium'
        )
        .inputFluids('#forge:helium 1000')
        .itemOutputs('gtceu:lithography_hull_casing')
        .circuit(1)
        .duration(hullDuration)
        .EUt(casingEut);

    allthemods.recipes.gtceu.assembler('gregification:craft_optics_barrel_casing')
        .itemInputs(
            'gtceu:uv_machine_casing',
            '2x #forge:plates/naquadria',
            '4x #forge:foils/molybdenum',
            '4x #forge:foils/silicon',
            '2x #forge:plates/fluorozirconic_composite',
            '#forge:lenses/eternal'
        )
        .inputFluids('#forge:hydrogen 1000')
        .itemOutputs('gtceu:optics_barrel_casing')
        .circuit(2)
        .duration(opticsDuration)
        .EUt(casingEut);

    allthemods.recipes.gtceu.assembler('gregification:craft_excimer_laser_casing')
        .itemInputs(
            'gtceu:uv_machine_casing',
            'gtceu:uv_emitter',
            '2x #forge:plates/divinium',
            '2x #forge:plates/tin',
            '#forge:dusts/calcium_fluoride'
        )
        .inputFluids('#forge:krypton 1000')
        .itemOutputs('gtceu:excimer_laser_casing')
        .circuit(3)
        .duration(excimerDuration)
        .EUt(casingEut);

    allthemods.recipes.gtceu.assembler('gregification:craft_component_assembler')
        .itemInputs(
            'gtceu:uv_machine_hull',
            '2x #gtceu:circuits/uv',
            '2x gtceu:uv_robot_arm',
            'gtceu:uv_emitter',
            'gtceu:uv_sensor',
            'gtceu:uv_field_generator',
            'gtceu:lithography_hull_casing',
            'gtceu:optics_barrel_casing',
            'gtceu:excimer_laser_casing'
        )
        .inputFluids('#forge:soldering_alloy 1440')
        .itemOutputs('gtceu:component_assembler')
        .duration(controllerDuration)
        .EUt(casingEut);
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
