// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const [ ULV, LV, MV, HV, EV, IV, LuV, ZPM, UV, UHV, UEV, UIV, UXV, OpV, MAX ] = GTValues.VA;

    const colonyIn = (nbt, n) => Item.of('gtceu:bacteria_colony_dust', `{bacteriaSpecies:"${nbt}"}`).weakNBT().withCount(n || 1);
    const lunarCaseousColony = colonyIn('LunarCaseous');

    const galalithDuration = 200;
    const galalithEut = LuV;

    allthemods.recipes.gtceu.assembler('gregification:craft_galalith_panel_casing')
        .itemInputs(
            '4x #forge:plates/rhodium_plated_palladium',
            '2x #forge:plates/lunarium',
            '8x ad_astra:cheese',
            lunarCaseousColony
        )
        .inputFluids('#forge:formaldehyde 1000')
        .itemOutputs('4x gtceu:galalith_panel_casing')
        .circuit(1)
        .duration(galalithDuration)
        .EUt(galalithEut);

    const gantryDuration = 200;
    const gantryEut = LuV;

    allthemods.recipes.gtceu.assembler('gregification:craft_gantry_control_casing')
        .itemInputs(
            '4x #forge:plates/rhodium_plated_palladium',
            '2x #forge:plates/lunarium',
            '2x #gtceu:circuits/luv',
            'gtceu:luv_robot_arm',
            'gtceu:luv_sensor'
        )
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('2x gtceu:gantry_control_casing')
        .circuit(2)
        .duration(gantryDuration)
        .EUt(gantryEut);

    const controllerDuration = 400;
    const controllerEut = LuV;

    allthemods.recipes.gtceu.assembler('gregification:craft_pcb_factory')
        .itemInputs(
            'gtceu:luv_machine_hull',
            '2x #gtceu:circuits/luv',
            '2x gtceu:luv_robot_arm',
            '2x gtceu:luv_conveyor_module',
            '4x gtceu:galalith_panel_casing',
            '2x gtceu:gantry_control_casing',
            '4x #forge:plates/lunarium'
        )
        .inputFluids('#forge:soldering_alloy 1000')
        .itemOutputs('gtceu:pcb_factory')
        .duration(controllerDuration)
        .EUt(controllerEut);

    const phenolicDuration = 200;
    const phenolicEut = LV;

    allthemods.recipes.gtceu.pcb_factory('gregification:pcb_factory/phenolic_printed_circuit_board_sodium_persulfate')
        .itemInputs(
            '8x #forge:dusts/wood',
            '32x #forge:foils/silver'
        )
        .inputFluids('#forge:glue 400', '#forge:sodium_persulfate 1600')
        .itemOutputs('8x gtceu:phenolic_printed_circuit_board')
        .circuit(1)
        .duration(phenolicDuration)
        .EUt(phenolicEut);

    allthemods.recipes.gtceu.pcb_factory('gregification:pcb_factory/phenolic_printed_circuit_board_iron_iii_chloride')
        .itemInputs(
            '8x #forge:dusts/wood',
            '32x #forge:foils/silver'
        )
        .inputFluids('#forge:glue 400', '#forge:iron_iii_chloride 800')
        .itemOutputs('8x gtceu:phenolic_printed_circuit_board')
        .circuit(2)
        .duration(phenolicDuration)
        .EUt(phenolicEut);

    const plasticDuration = 300;
    const plasticEut = MV;

    allthemods.recipes.gtceu.pcb_factory('gregification:pcb_factory/plastic_printed_circuit_board_sodium_persulfate')
        .itemInputs(
            '4x #forge:plates/polyvinyl_chloride',
            '64x #forge:foils/copper'
        )
        .inputFluids('#forge:sulfuric_acid 1000', '#forge:sodium_persulfate 4000')
        .itemOutputs('8x gtceu:plastic_printed_circuit_board')
        .circuit(1)
        .duration(plasticDuration)
        .EUt(plasticEut);

    allthemods.recipes.gtceu.pcb_factory('gregification:pcb_factory/plastic_printed_circuit_board_iron_iii_chloride')
        .itemInputs(
            '4x #forge:plates/polyvinyl_chloride',
            '64x #forge:foils/copper'
        )
        .inputFluids('#forge:sulfuric_acid 1000', '#forge:iron_iii_chloride 2000')
        .itemOutputs('8x gtceu:plastic_printed_circuit_board')
        .circuit(2)
        .duration(plasticDuration)
        .EUt(plasticEut);

    const epoxyDuration = 400;
    const epoxyEut = HV;

    allthemods.recipes.gtceu.pcb_factory('gregification:pcb_factory/epoxy_printed_circuit_board_sodium_persulfate')
        .itemInputs(
            '8x #forge:plates/epoxy',
            '64x #forge:foils/gold',
            '64x #forge:foils/electrum'
        )
        .inputFluids('#forge:sulfuric_acid 4000', '#forge:sodium_persulfate 8000')
        .itemOutputs('8x gtceu:epoxy_printed_circuit_board')
        .circuit(1)
        .duration(epoxyDuration)
        .EUt(epoxyEut);

    allthemods.recipes.gtceu.pcb_factory('gregification:pcb_factory/epoxy_printed_circuit_board_iron_iii_chloride')
        .itemInputs(
            '8x #forge:plates/epoxy',
            '64x #forge:foils/gold',
            '64x #forge:foils/electrum'
        )
        .inputFluids('#forge:sulfuric_acid 4000', '#forge:iron_iii_chloride 4000')
        .itemOutputs('8x gtceu:epoxy_printed_circuit_board')
        .circuit(2)
        .duration(epoxyDuration)
        .EUt(epoxyEut);


    
    const fiberDuration = 500;
    const fiberEut = EV;

    allthemods.recipes.gtceu.pcb_factory('gregification:pcb_factory/fiber_reinforced_printed_circuit_board_sodium_persulfate')
        .itemInputs(
            '4x #forge:plates/reinforced_epoxy_resin',
            '64x #forge:foils/annealed_copper',
            '16x #forge:foils/annealed_copper'
        )
        .inputFluids('#forge:sulfuric_acid 500', '#forge:sodium_persulfate 8000')
        .itemOutputs('4x gtceu:fiber_reinforced_printed_circuit_board')
        .circuit(1)
        .duration(fiberDuration)
        .EUt(fiberEut);

    allthemods.recipes.gtceu.pcb_factory('gregification:pcb_factory/fiber_reinforced_printed_circuit_board_iron_iii_chloride')
        .itemInputs(
            '4x #forge:plates/reinforced_epoxy_resin',
            '64x #forge:foils/annealed_copper',
            '16x #forge:foils/annealed_copper'
        )
        .inputFluids('#forge:sulfuric_acid 500', '#forge:iron_iii_chloride 4000')
        .itemOutputs('4x gtceu:fiber_reinforced_printed_circuit_board')
        .circuit(2)
        .duration(fiberDuration)
        .EUt(fiberEut);

    const multilayerDuration = 600;
    const multilayerEut = IV;

    allthemods.recipes.gtceu.pcb_factory('gregification:pcb_factory/multilayer_fiber_reinforced_printed_circuit_board_sodium_persulfate')
        .itemInputs(
            '8x #forge:plates/reinforced_epoxy_resin',
            '64x #forge:foils/annealed_copper',
            '32x #forge:foils/palladium',
            '32x #forge:foils/platinum'
        )
        .inputFluids('#forge:sulfuric_acid 3000', '#forge:sodium_persulfate 16000')
        .itemOutputs('4x gtceu:multilayer_fiber_reinforced_printed_circuit_board')
        .circuit(3)
        .duration(multilayerDuration)
        .EUt(multilayerEut);

    allthemods.recipes.gtceu.pcb_factory('gregification:pcb_factory/multilayer_fiber_reinforced_printed_circuit_board_iron_iii_chloride')
        .itemInputs(
            '8x #forge:plates/reinforced_epoxy_resin',
            '64x #forge:foils/annealed_copper',
            '32x #forge:foils/palladium',
            '32x #forge:foils/platinum'
        )
        .inputFluids('#forge:sulfuric_acid 3000', '#forge:iron_iii_chloride 8000')
        .itemOutputs('4x gtceu:multilayer_fiber_reinforced_printed_circuit_board')
        .circuit(4)
        .duration(multilayerDuration)
        .EUt(multilayerEut);

    const wetwareDuration = 1800;
    const wetwareEut = HV;

    allthemods.recipes.gtceu.pcb_factory('gregification:pcb_factory/wetware_printed_circuit_board_sodium_persulfate')
        .itemInputs(
            'gtceu:wetware_circuit_board',
            '32x #forge:foils/niobium_titanium'
        )
        .inputFluids('#forge:sodium_persulfate 10000')
        .itemOutputs('gtceu:wetware_printed_circuit_board')
        .circuit(1)
        .duration(wetwareDuration)
        .EUt(wetwareEut);

    allthemods.recipes.gtceu.pcb_factory('gregification:pcb_factory/wetware_printed_circuit_board_iron_iii_chloride')
        .itemInputs(
            'gtceu:wetware_circuit_board',
            '32x #forge:foils/niobium_titanium'
        )
        .inputFluids('#forge:iron_iii_chloride 5000')
        .itemOutputs('gtceu:wetware_printed_circuit_board')
        .circuit(2)
        .duration(wetwareDuration)
        .EUt(wetwareEut);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.