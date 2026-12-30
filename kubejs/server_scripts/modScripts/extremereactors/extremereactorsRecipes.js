// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const partDuration = 200;
    const portDuration = 100;
    const controllerDuration = 400;
    const energizerDuration = 1200;
    const benitoiteDuration = 600;
    const benitoiteTemp = 3600;

    // --- BASIC REACTOR ---

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/basic_reactor_casing')
        .itemInputs([
            '#forge:frames/end_steel',
            '4x #forge:double_plates/graphite',
            '8x #forge:plates/titanium',
            '8x #forge:plates/lead',
            '4x pneumaticcraft:reinforced_stone'
        ])
        .inputFluids('#forge:polyethylene 288')
        .itemOutputs('4x bigreactors:basic_reactorcasing')
        .duration(partDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/basic_reactor_controller')
        .itemInputs([
            'gtceu:ev_machine_hull',
            '4x bigreactors:basic_reactorcasing',
            '4x #gtceu:circuits/ev',
            '2x gtceu:ev_field_generator',
            '4x #forge:gears/lumium'
        ])
        .inputFluids('#forge:polyethylene 576')
        .itemOutputs('bigreactors:basic_reactorcontroller')
        .duration(controllerDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/basic_control_rod')
        .itemInputs([
            'bigreactors:basic_reactorcasing',
            '#gtceu:circuits/ev',
            '4x #forge:rods/cadmium',
            '4x #forge:rods/graphite',
            '4x #forge:plates/lead'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('bigreactors:basic_reactorcontrolrod')
        .duration(partDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/basic_fuel_rod')
        .itemInputs([
            '#forge:frames/end_steel',
            '8x #forge:rods/graphite',
            '4x #forge:ingots/uranium',
            '4x #forge:plates/titanium',
            '4x #forge:rings/lumium'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('4x bigreactors:basic_reactorfuelrod')
        .duration(partDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/basic_reactor_solid_port')
        .itemInputs([
            'bigreactors:basic_reactorcasing',
            '2x gtceu:ev_conveyor_module',
            'gtceu:ev_robot_arm',
            'gtceu:item_detector_cover'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('bigreactors:basic_reactorsolidaccessport')
        .duration(portDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/basic_reactor_redstone_port')
        .itemInputs([
            'bigreactors:basic_reactorcasing',
            '#gtceu:circuits/ev',
            'gtceu:activity_detector_cover'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('bigreactors:basic_reactorredstoneport')
        .duration(portDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/basic_reactor_power_tap_passive')
        .itemInputs([
            'bigreactors:basic_reactorcasing',
            '2x gtceu:mpic_chip',
            '2x gtceu:ev_voltage_coil',
            'gtceu:energy_detector_cover'
        ])
        .inputFluids('#forge:polyethylene 144')
        .circuit(1)
        .itemOutputs('bigreactors:basic_reactorpowertapfe_passive')
        .duration(portDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/basic_reactor_power_tap_active')
        .itemInputs([
            'bigreactors:basic_reactorcasing',
            '2x gtceu:mpic_chip',
            '2x gtceu:ev_voltage_coil',
            'gtceu:energy_detector_cover'
        ])
        .inputFluids('#forge:polyethylene 144')
        .circuit(2)
        .itemOutputs('bigreactors:basic_reactorpowertapfe_active')
        .duration(portDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/basic_reactor_charging_port')
        .itemInputs([
            'bigreactors:basic_reactorcasing',
            'gtceu:mpic_chip',
            'gtceu:ev_voltage_coil',
            'gtceu:energy_detector_cover'
        ])
        .inputFluids('#forge:polyethylene 144')
        .circuit(3)
        .itemOutputs('bigreactors:basic_reactorchargingportfe')
        .duration(portDuration)
        .EUt(EV);

    // --- BASIC TURBINE ---

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/basic_turbine_casing')
        .itemInputs([
            '#forge:frames/end_steel',
            '4x #forge:double_plates/graphite',
            '8x #forge:plates/titanium',
            '8x #forge:plates/polyethylene',
            '4x pneumaticcraft:reinforced_stone'
        ])
        .inputFluids('#forge:polyethylene 288')
        .itemOutputs('4x bigreactors:basic_turbinecasing')
        .duration(partDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/basic_turbine_controller')
        .itemInputs([
            'gtceu:ev_machine_hull',
            '4x bigreactors:basic_turbinecasing',
            '4x #gtceu:circuits/ev',
            '2x gtceu:ev_field_generator',
            '4x #forge:gears/lumium'
        ])
        .inputFluids('#forge:polyethylene 576')
        .itemOutputs('bigreactors:basic_turbinecontroller')
        .duration(controllerDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/basic_turbine_bearing')
        .itemInputs([
            'bigreactors:basic_turbinecasing',
            '2x gtceu:ev_electric_motor',
            '2x #forge:gears/graphite',
            '4x #forge:rings/lumium'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('bigreactors:basic_turbinerotorbearing')
        .duration(partDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/basic_turbine_shaft')
        .itemInputs([
            '4x #forge:rods/long/titanium',
            '2x #forge:rods/long/graphite',
            '2x #forge:plates/end_steel',
            '4x #forge:screws/titanium'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('4x bigreactors:basic_turbinerotorshaft')
        .duration(partDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/basic_turbine_blade')
        .itemInputs([
            '2x #forge:rods/end_steel',
            '4x #forge:plates/end_steel',
            '4x #forge:plates/titanium',
            '2x #forge:plates/graphite',
            '4x #forge:screws/titanium'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('4x bigreactors:basic_turbinerotorblade')
        .duration(partDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/basic_turbine_redstone_port')
        .itemInputs([
            'bigreactors:basic_turbinecasing',
            '#gtceu:circuits/ev',
            'gtceu:activity_detector_cover'
        ])
        .inputFluids('#forge:polyethylene 144')
        .itemOutputs('bigreactors:basic_turbineredstoneport')
        .duration(portDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/basic_turbine_power_tap_passive')
        .itemInputs([
            'bigreactors:basic_turbinecasing',
            '2x gtceu:mpic_chip',
            '2x gtceu:ev_voltage_coil',
            'gtceu:energy_detector_cover'
        ])
        .inputFluids('#forge:polyethylene 144')
        .circuit(1)
        .itemOutputs('bigreactors:basic_turbinepowertapfe_passive')
        .duration(portDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/basic_turbine_power_tap_active')
        .itemInputs([
            'bigreactors:basic_turbinecasing',
            '2x gtceu:mpic_chip',
            '2x gtceu:ev_voltage_coil',
            'gtceu:energy_detector_cover'
        ])
        .inputFluids('#forge:polyethylene 144')
        .circuit(2)
        .itemOutputs('bigreactors:basic_turbinepowertapfe_active')
        .duration(portDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/basic_turbine_charging_port')
        .itemInputs([
            'bigreactors:basic_turbinecasing',
            'gtceu:mpic_chip',
            'gtceu:ev_voltage_coil',
            'gtceu:energy_detector_cover'
        ])
        .inputFluids('#forge:polyethylene 144')
        .circuit(3)
        .itemOutputs('bigreactors:basic_turbinechargingportfe')
        .duration(portDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/basic_turbine_fluid_port_passive')
        .itemInputs([
            'bigreactors:basic_turbinecasing',
            'gtceu:ev_electric_pump',
            'gtceu:fluid_detector_cover'
        ])
        .inputFluids('#forge:polyethylene 144')
        .circuit(1)
        .itemOutputs('bigreactors:basic_turbinefluidport_forge_passive')
        .duration(portDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/basic_turbine_fluid_port_active')
        .itemInputs([
            'bigreactors:basic_turbinecasing',
            'gtceu:ev_electric_pump',
            'gtceu:fluid_detector_cover'
        ])
        .inputFluids('#forge:polyethylene 144')
        .circuit(2)
        .itemOutputs('bigreactors:basic_turbinefluidport_forge_active')
        .duration(portDuration)
        .EUt(EV);

    // --- REINFORCED REACTOR ---

    allthemods.recipes.gtceu.assembly_line('gregification:extremereactors/reinforced_reactor_casing')
        .itemInputs([
            '4x bigreactors:basic_reactorcasing',
            '#forge:frames/enderium',
            '4x #forge:double_plates/hop_graphite',
            '4x #forge:rods/long/graphite',
            '8x #forge:double_plates/lead',
            '4x #forge:plates/hafnium'
        ])
        .inputFluids(['#forge:polyimide 576', '#forge:lubricant 576', '#forge:soldering_alloy 576'])
        .itemOutputs('4x bigreactors:reinforced_reactorcasing')
        .scannerResearch('bigreactors:basic_reactorcasing')
        .duration(partDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembly_line('gregification:extremereactors/reinforced_reactor_controller')
        .itemInputs([
            'bigreactors:basic_reactorcontroller',
            'gtceu:luv_machine_hull',
            '4x bigreactors:reinforced_reactorcasing',
            '4x #gtceu:circuits/luv',
            'gtceu:luv_field_generator',
            '4x #forge:plates/alloy_infused',
            '4x #forge:gears/enderium'
        ])
        .inputFluids(['#forge:polyimide 576', '#forge:lubricant 576', '#forge:soldering_alloy 576'])
        .itemOutputs('bigreactors:reinforced_reactorcontroller')
        .scannerResearch('bigreactors:basic_reactorcontroller')
        .duration(controllerDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembly_line('gregification:extremereactors/reinforced_control_rod')
        .itemInputs([
            'bigreactors:basic_reactorcontrolrod',
            'bigreactors:reinforced_reactorcasing',
            '#gtceu:circuits/luv',
            '4x #forge:plates/alloy_infused',
            '4x #forge:rods/hafnium',
            '4x #forge:rods/hop_graphite'
        ])
        .inputFluids(['#forge:polyimide 576', '#forge:lubricant 576', '#forge:soldering_alloy 576'])
        .itemOutputs('bigreactors:reinforced_reactorcontrolrod')
        .scannerResearch('bigreactors:basic_reactorcontrolrod')
        .duration(partDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembly_line('gregification:extremereactors/reinforced_fuel_rod')
        .itemInputs([
            '4x bigreactors:basic_reactorfuelrod',
            '#forge:frames/enderium',
            '8x #forge:plates/zirconium',
            '4x #forge:plates/alloy_infused',
            '4x #forge:plates/lead',
            '8x #forge:rods/hop_graphite'
        ])
        .inputFluids(['#forge:polyimide 576', '#forge:lubricant 576', '#forge:soldering_alloy 576'])
        .itemOutputs('4x bigreactors:reinforced_reactorfuelrod')
        .scannerResearch('bigreactors:basic_reactorfuelrod')
        .duration(partDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/reinforced_reactor_solid_port')
        .itemInputs([
            'bigreactors:reinforced_reactorcasing',
            '2x gtceu:iv_conveyor_module',
            'gtceu:iv_robot_arm',
            'gtceu:advanced_item_detector_cover'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('bigreactors:reinforced_reactorsolidaccessport')
        .duration(portDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/reinforced_reactor_redstone_port')
        .itemInputs([
            'bigreactors:reinforced_reactorcasing',
            '#gtceu:circuits/luv',
            'gtceu:advanced_activity_detector_cover'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('bigreactors:reinforced_reactorredstoneport')
        .duration(portDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/reinforced_reactor_computer_port')
        .itemInputs([
            'bigreactors:reinforced_reactorcasing',
            '#gtceu:circuits/luv',
            'gtceu:cpu_chip',
            'gtceu:computer_monitor_cover'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('bigreactors:reinforced_reactorcomputerport')
        .duration(portDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/reinforced_reactor_power_tap_passive')
        .itemInputs([
            'bigreactors:reinforced_reactorcasing',
            '2x gtceu:hpic_chip',
            '2x gtceu:iv_voltage_coil',
            'gtceu:advanced_energy_detector_cover'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .circuit(1)
        .itemOutputs('bigreactors:reinforced_reactorpowertapfe_passive')
        .duration(portDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/reinforced_reactor_power_tap_active')
        .itemInputs([
            'bigreactors:reinforced_reactorcasing',
            '2x gtceu:hpic_chip',
            '2x gtceu:iv_voltage_coil',
            'gtceu:advanced_energy_detector_cover'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .circuit(2)
        .itemOutputs('bigreactors:reinforced_reactorpowertapfe_active')
        .duration(portDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/reinforced_reactor_charging_port')
        .itemInputs([
            'bigreactors:reinforced_reactorcasing',
            'gtceu:hpic_chip',
            'gtceu:iv_voltage_coil',
            'gtceu:advanced_energy_detector_cover'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .circuit(3)
        .itemOutputs('bigreactors:reinforced_reactorchargingportfe')
        .duration(portDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/reinforced_reactor_fluid_port_passive')
        .itemInputs([
            'bigreactors:reinforced_reactorcasing',
            'gtceu:iv_electric_pump',
            'gtceu:advanced_fluid_detector_cover'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .circuit(1)
        .itemOutputs('bigreactors:reinforced_reactorfluidport_forge_passive')
        .duration(portDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/reinforced_reactor_fluid_port_active')
        .itemInputs([
            'bigreactors:reinforced_reactorcasing',
            'gtceu:iv_electric_pump',
            'gtceu:advanced_fluid_detector_cover'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .circuit(2)
        .itemOutputs('bigreactors:reinforced_reactorfluidport_forge_active')
        .duration(portDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/reinforced_reactor_fluid_access_port')
        .itemInputs([
            'bigreactors:reinforced_reactorcasing',
            'gtceu:iv_electric_pump',
            'gtceu:advanced_fluid_detector_cover'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .circuit(3)
        .itemOutputs('bigreactors:reinforced_reactorfluidaccessport')
        .duration(portDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/reinforced_reactor_fluid_port_mekanism')
        .itemInputs([
            'bigreactors:reinforced_reactorcasing',
            '2x mekanism:ultimate_pressurized_tube',
            'gtceu:advanced_fluid_detector_cover'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('bigreactors:reinforced_reactorfluidport_mekanism_passive')
        .duration(portDuration)
        .EUt(LuV);

    // --- REINFORCED TURBINE ---

    allthemods.recipes.gtceu.assembly_line('gregification:extremereactors/reinforced_turbine_casing')
        .itemInputs([
            '4x bigreactors:basic_turbinecasing',
            '#forge:frames/enderium',
            '4x #forge:double_plates/hop_graphite',
            '8x #forge:plates/polyimide',
            '8x #forge:plates/tungsten_steel',
            '4x #forge:plates/hafnium'
        ])
        .inputFluids(['#forge:polyimide 576', '#forge:lubricant 576', '#forge:soldering_alloy 576'])
        .itemOutputs('4x bigreactors:reinforced_turbinecasing')
        .scannerResearch('bigreactors:basic_turbinecasing')
        .duration(partDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembly_line('gregification:extremereactors/reinforced_turbine_controller')
        .itemInputs([
            'bigreactors:basic_turbinecontroller',
            'gtceu:luv_machine_hull',
            '4x bigreactors:reinforced_turbinecasing',
            '4x #gtceu:circuits/luv',
            'gtceu:luv_field_generator',
            '4x #forge:plates/alloy_infused',
            '4x #forge:gears/enderium'
        ])
        .inputFluids(['#forge:polyimide 576', '#forge:lubricant 576', '#forge:soldering_alloy 576'])
        .itemOutputs('bigreactors:reinforced_turbinecontroller')
        .scannerResearch('bigreactors:basic_turbinecontroller')
        .duration(controllerDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembly_line('gregification:extremereactors/reinforced_turbine_bearing')
        .itemInputs([
            'bigreactors:basic_turbinerotorbearing',
            'bigreactors:reinforced_turbinecasing',
            '2x gtceu:luv_electric_motor',
            '4x #forge:plates/alloy_infused',
            '2x #forge:gears/hop_graphite',
            '4x #forge:rings/enderium'
        ])
        .inputFluids(['#forge:polyimide 576', '#forge:lubricant 576', '#forge:soldering_alloy 576'])
        .itemOutputs('bigreactors:reinforced_turbinerotorbearing')
        .scannerResearch('bigreactors:basic_turbinerotorbearing')
        .duration(partDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembly_line('gregification:extremereactors/reinforced_turbine_shaft')
        .itemInputs([
            '4x bigreactors:basic_turbinerotorshaft',
            '4x #forge:rods/long/tungsten_steel',
            '2x #forge:rods/long/hop_graphite',
            '2x #forge:plates/hafnium',
            '4x #forge:screws/enderium'
        ])
        .inputFluids(['#forge:polyimide 576', '#forge:lubricant 576', '#forge:soldering_alloy 576'])
        .itemOutputs('4x bigreactors:reinforced_turbinerotorshaft')
        .scannerResearch('bigreactors:basic_turbinerotorshaft')
        .duration(partDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembly_line('gregification:extremereactors/reinforced_turbine_blade')
        .itemInputs([
            '4x bigreactors:basic_turbinerotorblade',
            '4x #forge:plates/enderium',
            '4x #forge:plates/tungsten_steel',
            '2x #forge:plates/hop_graphite',
            '4x #forge:screws/hafnium'
        ])
        .inputFluids(['#forge:polyimide 576', '#forge:lubricant 576', '#forge:soldering_alloy 576'])
        .itemOutputs('4x bigreactors:reinforced_turbinerotorblade')
        .scannerResearch('bigreactors:basic_turbinerotorblade')
        .duration(partDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/reinforced_turbine_redstone_port')
        .itemInputs([
            'bigreactors:reinforced_turbinecasing',
            '#gtceu:circuits/luv',
            'gtceu:advanced_activity_detector_cover'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('bigreactors:reinforced_turbineredstoneport')
        .duration(portDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/reinforced_turbine_computer_port')
        .itemInputs([
            'bigreactors:reinforced_turbinecasing',
            '#gtceu:circuits/luv',
            'gtceu:cpu_chip',
            'gtceu:computer_monitor_cover'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('bigreactors:reinforced_turbinecomputerport')
        .duration(portDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/reinforced_turbine_power_tap_passive')
        .itemInputs([
            'bigreactors:reinforced_turbinecasing',
            '2x gtceu:hpic_chip',
            '2x gtceu:iv_voltage_coil',
            'gtceu:advanced_energy_detector_cover'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .circuit(1)
        .itemOutputs('bigreactors:reinforced_turbinepowertapfe_passive')
        .duration(portDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/reinforced_turbine_power_tap_active')
        .itemInputs([
            'bigreactors:reinforced_turbinecasing',
            '2x gtceu:hpic_chip',
            '2x gtceu:iv_voltage_coil',
            'gtceu:advanced_energy_detector_cover'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .circuit(2)
        .itemOutputs('bigreactors:reinforced_turbinepowertapfe_active')
        .duration(portDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/reinforced_turbine_charging_port')
        .itemInputs([
            'bigreactors:reinforced_turbinecasing',
            'gtceu:hpic_chip',
            'gtceu:iv_voltage_coil',
            'gtceu:advanced_energy_detector_cover'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .circuit(3)
        .itemOutputs('bigreactors:reinforced_turbinechargingportfe')
        .duration(portDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/reinforced_turbine_fluid_port_passive')
        .itemInputs([
            'bigreactors:reinforced_turbinecasing',
            'gtceu:iv_electric_pump',
            'gtceu:advanced_fluid_detector_cover'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .circuit(1)
        .itemOutputs('bigreactors:reinforced_turbinefluidport_forge_passive')
        .duration(portDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/reinforced_turbine_fluid_port_active')
        .itemInputs([
            'bigreactors:reinforced_turbinecasing',
            'gtceu:iv_electric_pump',
            'gtceu:advanced_fluid_detector_cover'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .circuit(2)
        .itemOutputs('bigreactors:reinforced_turbinefluidport_forge_active')
        .duration(portDuration)
        .EUt(LuV);

    // --- REPROCESSOR ---

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/reprocessor_casing')
        .itemInputs([
            '#forge:frames/enderium',
            '4x #forge:double_plates/graphite',
            '8x #forge:plates/tungsten_steel',
            '4x #forge:plates/hafnium',
            '4x pneumaticcraft:reinforced_stone'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 288')
        .circuit(1)
        .itemOutputs('4x bigreactors:reprocessorcasing')
        .duration(partDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/reprocessor_controller')
        .itemInputs([
            'gtceu:iv_machine_hull',
            '4x bigreactors:reprocessorcasing',
            '4x #gtceu:circuits/iv',
            '2x gtceu:iv_field_generator',
            '4x #forge:gears/enderium'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 576')
        .itemOutputs('bigreactors:reprocessorcontroller')
        .duration(controllerDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/reprocessor_collector')
        .itemInputs([
            'bigreactors:reprocessorcasing',
            '2x gtceu:iv_field_generator',
            '4x #forge:gears/graphite',
            '4x #forge:rods/hop_graphite',
            '4x #forge:plates/hafnium'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('bigreactors:reprocessorcollector')
        .duration(partDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/reprocessor_waste_injector')
        .itemInputs([
            'bigreactors:reprocessorcasing',
            '2x gtceu:iv_conveyor_module',
            'gtceu:iv_robot_arm',
            'gtceu:advanced_item_detector_cover'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .circuit(1)
        .itemOutputs('bigreactors:reprocessorwasteinjector')
        .duration(portDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/reprocessor_output_port')
        .itemInputs([
            'bigreactors:reprocessorcasing',
            '2x gtceu:iv_conveyor_module',
            'gtceu:iv_robot_arm',
            'gtceu:advanced_item_detector_cover'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .circuit(2)
        .itemOutputs('bigreactors:reprocessoroutputport')
        .duration(portDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/reprocessor_fluid_injector')
        .itemInputs([
            'bigreactors:reprocessorcasing',
            'gtceu:iv_electric_pump',
            'gtceu:advanced_fluid_detector_cover'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('bigreactors:reprocessorfluidinjector')
        .duration(portDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/reprocessor_power_port')
        .itemInputs([
            'bigreactors:reprocessorcasing',
            '2x gtceu:hpic_chip',
            '2x gtceu:iv_voltage_coil',
            'gtceu:advanced_energy_detector_cover'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('bigreactors:reprocessorpowerport')
        .duration(portDuration)
        .EUt(IV);

    // --- FLUIDIZER ---

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/fluidizer_casing')
        .itemInputs([
            '#forge:frames/enderium',
            '4x #forge:double_plates/graphite',
            '8x #forge:plates/tungsten_steel',
            '4x #forge:plates/hafnium',
            '4x pneumaticcraft:reinforced_stone'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 288')
        .circuit(2)
        .itemOutputs('4x bigreactors:fluidizercasing')
        .duration(partDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/fluidizer_controller')
        .itemInputs([
            'gtceu:iv_machine_hull',
            '4x bigreactors:fluidizercasing',
            '4x #gtceu:circuits/iv',
            '2x gtceu:iv_field_generator',
            '4x #forge:gears/enderium'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 576')
        .itemOutputs('bigreactors:fluidizercontroller')
        .duration(controllerDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/fluidizer_solid_injector')
        .itemInputs([
            'bigreactors:fluidizercasing',
            '2x gtceu:iv_conveyor_module',
            'gtceu:iv_robot_arm',
            'gtceu:advanced_item_detector_cover'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('bigreactors:fluidizersolidinjector')
        .duration(portDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/fluidizer_fluid_injector')
        .itemInputs([
            'bigreactors:fluidizercasing',
            'gtceu:iv_electric_pump',
            'gtceu:advanced_fluid_detector_cover'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .circuit(1)
        .itemOutputs('bigreactors:fluidizerfluidinjector')
        .duration(portDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/fluidizer_output_port')
        .itemInputs([
            'bigreactors:fluidizercasing',
            'gtceu:iv_electric_pump',
            'gtceu:advanced_fluid_detector_cover'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .circuit(2)
        .itemOutputs('bigreactors:fluidizeroutputport')
        .duration(portDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/fluidizer_power_port')
        .itemInputs([
            'bigreactors:fluidizercasing',
            '2x gtceu:hpic_chip',
            '2x gtceu:iv_voltage_coil',
            'gtceu:advanced_energy_detector_cover'
        ])
        .inputFluids('#forge:polytetrafluoroethylene 144')
        .itemOutputs('bigreactors:fluidizerpowerport')
        .duration(portDuration)
        .EUt(IV);

    // --- ENERGIZER ---

    allthemods.recipes.gtceu.electric_blast_furnace('gregification:extremereactors/benitoite_decomposition')
        .itemInputs('14x bigreactors:benitoite_crystal')
        .itemOutputs('5x gtceu:barium_titanate_dust', '9x gtceu:silicon_dioxide_dust')
        .blastFurnaceTemp(benitoiteTemp)
        .duration(benitoiteDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/barium_titanate_capacitor')
        .itemInputs([
            '4x #forge:dusts/barium_titanate',
            '4x #forge:foils/palladium',
            '2x #forge:foils/ruthenium'
        ])
        .inputFluids('#forge:polybenzimidazole 144')
        .itemOutputs('4x gtceu:barium_titanate_capacitor')
        .duration(partDuration)
        .EUt(UV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/energizer_casing')
        .itemInputs([
            '#forge:frames/neutronium',
            '4x #forge:double_plates/darmstadtium',
            '4x #forge:plates/draconium_awakened',
            '4x #forge:plates/adamantium'
        ])
        .inputFluids('#forge:polybenzimidazole 576')
        .itemOutputs('4x bigreactors:energizercasing')
        .duration(partDuration)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembly_line('gregification:extremereactors/energizer_controller')
        .itemInputs([
            'gtceu:uhv_machine_hull',
            '4x bigreactors:energizercasing',
            '4x #gtceu:circuits/uhv',
            '2x gtceu:uhv_field_generator',
            '2x gtceu:uhv_sensor',
            '4x #forge:gears/darmstadtium'
        ])
        .inputFluids(['#forge:soldering_alloy 2304', '#forge:polybenzimidazole 2304'])
        .itemOutputs('bigreactors:energizercontroller')
        .duration(energizerDuration)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/energizer_power_port_passive')
        .itemInputs([
            'bigreactors:energizercasing',
            '2x gtceu:uhv_pic_chip',
            '2x gtceu:uhv_voltage_coil',
            'gtceu:advanced_energy_detector_cover'
        ])
        .inputFluids('#forge:polybenzimidazole 144')
        .circuit(1)
        .itemOutputs('bigreactors:energizerpowerport_fe')
        .duration(portDuration)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/energizer_power_port_active')
        .itemInputs([
            'bigreactors:energizercasing',
            '2x gtceu:uhv_pic_chip',
            '2x gtceu:uhv_voltage_coil',
            'gtceu:advanced_energy_detector_cover'
        ])
        .inputFluids('#forge:polybenzimidazole 144')
        .circuit(2)
        .itemOutputs('bigreactors:energizerpowerport_fe_active')
        .duration(portDuration)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/energizer_charging_port')
        .itemInputs([
            'bigreactors:energizercasing',
            'gtceu:uhv_pic_chip',
            'gtceu:uhv_voltage_coil',
            'gtceu:advanced_energy_detector_cover'
        ])
        .inputFluids('#forge:polybenzimidazole 144')
        .circuit(3)
        .itemOutputs('bigreactors:energizerchargingport_fe')
        .duration(portDuration)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembler('gregification:extremereactors/energizer_computer_port')
        .itemInputs([
            'bigreactors:energizercasing',
            '#gtceu:circuits/uhv',
            'gtceu:highly_advanced_soc',
            'gtceu:computer_monitor_cover'
        ])
        .inputFluids('#forge:polybenzimidazole 144')
        .itemOutputs('bigreactors:energizercomputerport')
        .duration(portDuration)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembly_line('gregification:extremereactors/energy_core')
        .itemInputs([
            '4x #forge:double_plates/americium',
            '8x gtceu:barium_titanate_capacitor',
            '2x gtceu:lapotronic_energy_orb_cluster',
            'gtceu:uhv_field_generator',
            '2x #gtceu:circuits/uhv'
        ])
        .inputFluids(['#forge:soldering_alloy 2304', '#forge:super_coolant 8000'])
        .itemOutputs('bigreactors:energycore')
        .duration(energizerDuration)
        .EUt(UHV);

    allthemods.recipes.gtceu.assembly_line('gregification:extremereactors/energizer_cell')
        .itemInputs([
            'bigreactors:energycore',
            '16x gtceu:barium_titanate_capacitor',
            '4x #forge:double_plates/neutronium',
            '8x gtceu:lead_glass'
        ])
        .inputFluids(['#forge:soldering_alloy 2304', '#forge:polybenzimidazole 2304'])
        .itemOutputs('bigreactors:energizercell')
        .duration(energizerDuration)
        .EUt(UHV);

    allthemods.custom({
        type: 'bigreactors:reprocessor',
        waste: { count: 2, ingredient: { tag: 'forge:dusts/plutonium' } },
        fluid: { fluid: { fluid: 'minecraft:water', count: 1000 } },
        result: { item: 'gtceu:neptunium_dust' }
    }).id('gregification:extremereactors/reprocessor/neptunium');

    allthemods.custom({
        type: 'bigreactors:reprocessor',
        waste: { count: 2, ingredient: { tag: 'forge:dusts/americium' } },
        fluid: { tag: 'forge:nuclear_waste', count: 1000 },
        result: { item: 'gtceu:curium_dust' }
    }).id('gregification:extremereactors/reprocessor/curium');

    allthemods.custom({
        type: 'bigreactors:reprocessor',
        waste: { count: 1, ingredient: { tag: 'forge:dusts/curium' } },
        fluid: { tag: 'forge:digested_transuranics', count: 250 },
        result: { item: 'gtceu:berkelium_dust' }
    }).id('gregification:extremereactors/reprocessor/berkelium');

    allthemods.custom({
        type: 'bigreactors:reprocessor',
        waste: { count: 1, ingredient: { tag: 'forge:dusts/berkelium' } },
        fluid: { tag: 'forge:digested_transuranics', count: 250 },
        result: { item: 'gtceu:irradiated_californium_target_dust' }
    }).id('gregification:extremereactors/reprocessor/irradiated_californium_target');

    allthemods.custom({
        type: 'bigreactors:reprocessor',
        waste: { count: 1, ingredient: { tag: 'forge:dusts/californium' } },
        fluid: { tag: 'forge:digested_transuranics', count: 250 },
        result: { item: 'gtceu:irradiated_einsteinium_target_dust' }
    }).id('gregification:extremereactors/reprocessor/irradiated_einsteinium_target');

    allthemods.shapeless('gtceu:plutonium_dust', [['bigreactors:cyanite_ingot', 'bigreactors:cyanite_dust']]).id('gregification:extremereactors/cyanite_to_plutonium');

    allthemods.shapeless('gtceu:neptunium_dust', [['bigreactors:blutonium_ingot', 'bigreactors:blutonium_dust']]).id('gregification:extremereactors/blutonium_to_neptunium');

    allthemods.shapeless('gtceu:americium_dust', [['bigreactors:magentite_ingot', 'bigreactors:magentite_dust']]).id('gregification:extremereactors/magentite_to_americium');

    allthemods.shapeless('gtceu:curium_dust', [['bigreactors:ludicrite_ingot', 'bigreactors:ludicrite_dust']]).id('gregification:extremereactors/ludicrite_to_curium');

    allthemods.shapeless('gtceu:berkelium_dust', [['bigreactors:ridiculite_ingot', 'bigreactors:ridiculite_dust']]).id('gregification:extremereactors/ridiculite_to_berkelium');

    allthemods.shapeless('gtceu:californium_dust', [['bigreactors:inanite_ingot', 'bigreactors:inanite_dust']]).id('gregification:extremereactors/inanite_to_californium');

    allthemods.shapeless('gtceu:einsteinium_dust', [['bigreactors:insanite_ingot', 'bigreactors:insanite_dust']]).id('gregification:extremereactors/insanite_to_einsteinium');

    allthemods.shapeless('9x gtceu:curium_dust', ['bigreactors:ludicrite_block']).id('gregification:extremereactors/ludicrite_block_to_curium');

    allthemods.shapeless('9x gtceu:berkelium_dust', ['bigreactors:ridiculite_block']).id('gregification:extremereactors/ridiculite_block_to_berkelium');

    allthemods.shapeless('9x gtceu:californium_dust', ['bigreactors:inanite_block']).id('gregification:extremereactors/inanite_block_to_californium');

    allthemods.shapeless('9x gtceu:einsteinium_dust', ['bigreactors:insanite_block']).id('gregification:extremereactors/insanite_block_to_einsteinium');
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
