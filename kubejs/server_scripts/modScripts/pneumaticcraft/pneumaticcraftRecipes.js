// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.shaped('pneumaticcraft:aerial_interface', [
        'SAS',
        'EHE',
        'PTP'
    ], {
        S: '#forge:plates/nether_star',
        A: 'pneumaticcraft:omnidirectional_hopper',
        E: '#forge:plates/ender_pearl',
        H: 'gtceu:mv_machine_hull',
        P: '#forge:plates/aluminum',
        T: 'pneumaticcraft:advanced_pressure_tube'
    }).id('gregification:pneumaticcraft/aerial_interface')

    allthemods.shaped('pneumaticcraft:air_canister', [
        ' V ',
        'ITI',
        'IRI'
    ], {
        V: '#create:valve_handles',
        I: '#forge:plates/compressed_iron',
        T: 'pneumaticcraft:pressure_tube',
        R: '#forge:dusts/redstone'
    }).id('gregification:pneumaticcraft/air_canister')

    allthemods.shaped('pneumaticcraft:air_compressor', [
        'SSS',
        'SHT',
        'SFS'
    ], {
        S: '#forge:plates/steel',
        H: 'gtceu:lv_machine_hull',
        T: 'pneumaticcraft:pressure_tube',
        F: 'minecraft:furnace'
    }).id('gregification:pneumaticcraft/air_compressor')

    allthemods.shaped('pneumaticcraft:air_grate_module', [
        'SBS',
        'BTB',
        'SBS'
    ], {
        S: '#forge:plates/steel',
        B: 'minecraft:iron_bars',
        T: 'pneumaticcraft:pressure_tube'
    }).id('gregification:pneumaticcraft/air_grate_module')

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/armor_upgrade')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            '#forge:plates/compressed_iron',
            'botania:rune_earth',
            '2x #forge:plates/blue_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(2)
        .itemOutputs('pneumaticcraft:armor_upgrade')
        .duration(200)
        .EUt(MV);

    allthemods.shaped('pneumaticcraft:assembly_controller', [
        'PBP',
        'TBB',
        'III'
    ], {
        P: '#forge:plastic',
        B: 'pneumaticcraft:printed_circuit_board',
        T: 'pneumaticcraft:pressure_tube',
        I: '#forge:plates/compressed_iron'
    }).id('gregification:pneumaticcraft/assembly_controller')

    allthemods.shaped('pneumaticcraft:assembly_drill', [
        'DCC',
        '  C',
        'IBI'
    ], {
        D: '#forge:exquisite_gems/diamond',
        C: 'pneumaticcraft:pneumatic_cylinder',
        I: '#forge:plates/compressed_iron',
        B: 'pneumaticcraft:printed_circuit_board'
    }).id('gregification:pneumaticcraft/assembly_drill')

    allthemods.shaped('pneumaticcraft:assembly_laser', [
        'DCC',
        '  C',
        'IBI'
    ], {
        D: '#forge:exquisite_gems/ruby',
        C: 'pneumaticcraft:pneumatic_cylinder',
        I: '#forge:plates/compressed_iron',
        B: 'pneumaticcraft:printed_circuit_board'
    }).id('gregification:pneumaticcraft/assembly_laser')

    allthemods.shaped('pneumaticcraft:assembly_platform', [
        'C C',
        'PPP',
        'IBI'
    ], {
        C: 'pneumaticcraft:pneumatic_cylinder',
        P: '#forge:plastic',
        I: '#forge:plates/compressed_iron',
        B: 'pneumaticcraft:printed_circuit_board'
    }).id('gregification:pneumaticcraft/assembly_platform')

    allthemods.shaped('pneumaticcraft:bandage', [
        'G',
        'C'
    ], {
        G: 'pneumaticcraft:glycerol',
        C: 'botania:manaweave_cloth'
    }).id('gregification:pneumaticcraft/bandage')

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/block_tracker_upgrade')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            'occultism:divination_rod',
            '4x pneumaticcraft:pressure_chamber_wall',
            '4x #forge:fine_wires/conductive_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:block_tracker_upgrade')
        .duration(200)
        .EUt(MV);

    allthemods.shaped('pneumaticcraft:charging_station', [
        '  T',
        'PPP',
        'SSS'
    ], {
        T: 'pneumaticcraft:pressure_tube',
        P: '#forge:plates/steel',
        S: 'pneumaticcraft:reinforced_stone_slab'
    }).id('gregification:pneumaticcraft/charging_station')

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/charging_upgrade')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            'pneumaticcraft:charging_module',
            '4x pneumaticcraft:pressure_tube',
            'powah:capacitor_basic',
            '2x #forge:foils/copper_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:charging_upgrade')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/chunkloader_upgrade')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            '4x pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            'botania:mana_pearl',
            '2x #forge:rings/manasteel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(1)
        .itemOutputs('pneumaticcraft:chunkloader_upgrade')
        .duration(200)
        .EUt(MV);

    allthemods.shapeless('pneumaticcraft:classify_filter', [
        'pneumaticcraft:logistics_core',
        '#forge:plastic'
    ]).id('gregification:pneumaticcraft/classify_filter')

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/collector_drone')
        .itemInputs([
            '4x pneumaticcraft:turbine_rotor',
            '#forge:frames/plastic',
            '2x #gtceu:circuits/ev',
            'gtceu:titanium_crate',
            '4x #forge:gears/plastic',
            '#gtceu:batteries/ev',
            'botania:magnet_ring',
            '2x #forge:rings/enderium'
        ])
        .inputFluids('#forge:lubricant 1000')
        .itemOutputs('pneumaticcraft:collector_drone')
        .circuit(2)
        .duration(600)
        .EUt(IV);

    allthemods.shaped('pneumaticcraft:compressed_iron_boots', [
        'ILI',
        'I I'
    ], {
        I: '#forge:plates/compressed_iron',
        L: 'minecraft:leather_boots'
    }).id('gregification:pneumaticcraft/compressed_iron_boots')

    allthemods.shaped('pneumaticcraft:compressed_iron_chestplate', [
        'ILI',
        'III',
        'III'
    ], {
        I: '#forge:plates/compressed_iron',
        L: 'minecraft:leather_chestplate'
    }).id('gregification:pneumaticcraft/compressed_iron_chestplate')

    allthemods.shaped('pneumaticcraft:compressed_iron_helmet', [
        'III',
        'ILI'
    ], {
        I: '#forge:plates/compressed_iron',
        L: 'minecraft:leather_helmet'
    }).id('gregification:pneumaticcraft/compressed_iron_helmet')

    allthemods.shaped('pneumaticcraft:compressed_iron_leggings', [
        'III',
        'ILI',
        'I I'
    ], {
        I: '#forge:plates/compressed_iron',
        L: 'minecraft:leather_leggings'
    }).id('gregification:pneumaticcraft/compressed_iron_leggings')

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/coordinate_tracker_upgrade')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            'pneumaticcraft:gps_tool',
            'railcraft:receiver_circuit',
            '4x #forge:fine_wires/copper_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:coordinate_tracker_upgrade')
        .duration(200)
        .EUt(MV);

    allthemods.shaped('pneumaticcraft:crop_support', [
        'I I',
        'I I'
    ], {
        I: '#forge:rods/compressed_iron'
    }).id('gregification:pneumaticcraft/crop_support')

    allthemods.shaped('pneumaticcraft:diagnostic_subroutine', [
        'EEE',
        'EHE',
        'ECE'
    ], {
        E: '#forge:plastic',
        H: '#gtceu:transistors',
        C: '#gtceu:circuits/lv'
    }).id('gregification:pneumaticcraft/diagnostic_subroutine')

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/dispenser_upgrade')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            'create:smart_chute',
            '4x #forge:gems/quartz',
            '2x #forge:rings/copper_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:dispenser_upgrade')
        .duration(200)
        .EUt(MV);

    allthemods.shaped('pneumaticcraft:display_table', [
        'SSS',
        'I I'
    ], {
        S: 'pneumaticcraft:reinforced_stone_slab',
        I: '#forge:plates/compressed_iron'
    }).id('gregification:pneumaticcraft/display_table')

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/drone')
        .itemInputs([
            '4x pneumaticcraft:turbine_rotor',
            '#forge:frames/plastic',
            '2x #gtceu:circuits/ev',
            'gtceu:titanium_crate',
            '4x #forge:gears/plastic',
            '#gtceu:batteries/ev',
            'ae2:logic_processor',
            '2x #forge:gears/enderium'
        ])
        .inputFluids('#forge:lubricant 1000')
        .itemOutputs('pneumaticcraft:drone')
        .circuit(1)
        .duration(600)
        .EUt(IV);

    allthemods.shaped('pneumaticcraft:electrostatic_compressor', [
        'BPB',
        'PRP',
        'MCM'
    ], {
        B: '#forge:rods/iron',
        P: '#forge:plastic',
        R: 'pneumaticcraft:turbine_rotor',
        M: 'gtceu:lv_electric_motor',
        C: 'pneumaticcraft:advanced_air_compressor'
    }).id('gregification:pneumaticcraft/electrostatic_compressor')

    allthemods.shaped('pneumaticcraft:elevator_base', [
        'CP',
        'PC'
    ], {
        C: 'pneumaticcraft:pneumatic_cylinder',
        P: '#forge:plastic'
    }).id('gregification:pneumaticcraft/elevator_base_1')

    allthemods.shaped('pneumaticcraft:elevator_base', [
        'PC',
        'CP'
    ], {
        P: '#forge:plastic',
        C: 'pneumaticcraft:pneumatic_cylinder'
    }).id('gregification:pneumaticcraft/elevator_base_2')

    allthemods.shaped('pneumaticcraft:elevator_caller', [
        'BPB',
        'PRP',
        'BPB'
    ], {
        B: 'minecraft:stone_button',
        P: '#forge:plastic',
        R: '#forge:frames/compressed_iron'
    }).id('gregification:pneumaticcraft/elevator_caller')

    allthemods.shaped('4x pneumaticcraft:elevator_frame', [
        'I I',
        'I I',
        'I I'
    ], {
        I: '#forge:plates/compressed_iron'
    }).id('gregification:pneumaticcraft/elevator_frame')

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/elytra_upgrade')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            'minecraft:elytra',
            'ars_nouveau:air_essence',
            '2x #forge:foils/energetic_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(1)
        .itemOutputs('pneumaticcraft:elytra_upgrade')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/ender_visor_upgrade')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            'minecraft:carved_pumpkin',
            'reliquary:nebulous_heart',
            '2x #forge:rings/hellforged'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:ender_visor_upgrade')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/entity_tracker_upgrade')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            'ars_nouveau:dowsing_rod',
            '4x #forge:bones',
            '4x #forge:fine_wires/signalum'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:entity_tracker_upgrade')
        .duration(200)
        .EUt(MV);

    allthemods.shaped('pneumaticcraft:etching_tank', [
        'OSO',
        'GTG',
        'SSS'
    ], {
        O: '#forge:plates/obsidian',
        S: '#forge:plates/steel',
        G: '#forge:glass_panes',
        T: 'pneumaticcraft:small_tank'
    }).id('gregification:pneumaticcraft/etching_tank')

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/flippers_upgrade')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            'thermal:diving_fabric',
            '4x #forge:plastic',
            '2x #forge:screws/compressed_iron'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:flippers_upgrade')
        .duration(200)
        .EUt(MV);

    allthemods.shaped('pneumaticcraft:fluid_mixer', [
        'STS',
        'SRS',
        'TPT'
    ], {
        S: '#forge:plates/steel',
        T: 'pneumaticcraft:small_tank',
        R: 'pneumaticcraft:turbine_rotor',
        P: 'pneumaticcraft:pressure_tube'
    }).id('gregification:pneumaticcraft/fluid_mixer')

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/flux_compressor')
        .itemInputs([
            'gtceu:mv_machine_hull',
            'pneumaticcraft:printed_circuit_board',
            '#gtceu:circuits/mv',
            '2x #forge:gears/compressed_iron',
            '2x #forge:gears/plastic',
            'ironfurnaces:silver_furnace',
            'pneumaticcraft:turbine_rotor',
            'pneumaticcraft:advanced_pressure_tube'
        ])
        .itemOutputs('pneumaticcraft:flux_compressor')
        .duration(2400)
        .EUt(MV);

    allthemods.shaped('pneumaticcraft:gas_lift', [
        ' T ',
        'TGT',
        'SSS'
    ], {
        T: 'pneumaticcraft:pressure_tube',
        G: 'pneumaticcraft:small_tank',
        S: 'pneumaticcraft:reinforced_stone_slab'
    }).id('gregification:pneumaticcraft/gas_lift')

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/gilded_upgrade')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            'minecraft:gilded_blackstone',
            '4x #forge:plates/gold',
            'eidolon:gold_inlay',
            '2x #forge:rings/deorum'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:gilded_upgrade')
        .duration(200)
        .EUt(MV);

    allthemods.shapeless('pneumaticcraft:gps_area_tool', [
        'pneumaticcraft:gps_tool',
        'gtceu:lv_emitter'
    ]).id('gregification:pneumaticcraft/gps_area_tool')

    allthemods.shaped('pneumaticcraft:gps_tool', [
        ' R ',
        'PGP',
        'PCP'
    ], {
        R: 'gtceu:lv_sensor',
        P: '#forge:plastic',
        G: 'gtceu:tempered_glass',
        C: 'pneumaticcraft:printed_circuit_board'
    }).id('gregification:pneumaticcraft/gps_tool')

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/guard_drone')
        .itemInputs([
            '4x pneumaticcraft:turbine_rotor',
            '#forge:frames/plastic',
            '2x #gtceu:circuits/ev',
            'gtceu:titanium_crate',
            '4x #forge:gears/plastic',
            '#gtceu:batteries/ev',
            'immersiveengineering:turret_gun',
            '2x #forge:screws/ferrognetic'
        ])
        .inputFluids('#forge:lubricant 1000')
        .itemOutputs('pneumaticcraft:guard_drone')
        .circuit(3)
        .duration(600)
        .EUt(IV);

    allthemods.shapeless('pneumaticcraft:gun_ammo', [
        '#forge:gunpowder',
        '#forge:plates/compressed_iron',
        '#forge:plates/copper'
    ]).id('gregification:pneumaticcraft/gun_ammo')

    allthemods.shaped('pneumaticcraft:gun_ammo_ap', [
        ' A ',
        'C1C',
        'C2C'
    ], {
        '1': '#forge:gems/diamond',
        '2': '#forge:gems/diamond',
        A: 'pneumaticcraft:gun_ammo',
        C: '#forge:plates/compressed_iron'
    }).id('gregification:pneumaticcraft/gun_ammo_ap')

    allthemods.shaped('pneumaticcraft:gun_ammo_explosive', [
        ' A ',
        'C1C',
        'C2C'
    ], {
        '1': 'minecraft:tnt',
        '2': 'minecraft:tnt',
        A: 'pneumaticcraft:gun_ammo',
        C: '#forge:plates/compressed_iron'
    }).id('gregification:pneumaticcraft/gun_ammo_explosive')

    allthemods.shaped('pneumaticcraft:gun_ammo_freezing', [
        ' A ',
        'C1C',
        'C2C'
    ], {
        '1': 'minecraft:ice',
        '2': 'minecraft:ice',
        A: 'pneumaticcraft:gun_ammo',
        C: '#forge:plates/compressed_iron'
    }).id('gregification:pneumaticcraft/gun_ammo_freezing')

    allthemods.shaped('pneumaticcraft:gun_ammo_incendiary', [
        ' A ',
        'C1C',
        'C2C'
    ], {
        '1': '#forge:rods/blaze',
        '2': '#forge:rods/blaze',
        A: 'pneumaticcraft:gun_ammo',
        C: '#forge:plates/compressed_iron'
    }).id('gregification:pneumaticcraft/gun_ammo_incendiary')

    allthemods.shaped('pneumaticcraft:gun_ammo_weighted', [
        ' A ',
        'C1C',
        'C2C'
    ], {
        '1': '#forge:storage_blocks/gold',
        '2': '#forge:obsidian',
        A: 'pneumaticcraft:gun_ammo',
        C: '#forge:plates/compressed_iron'
    }).id('gregification:pneumaticcraft/gun_ammo_weighted')

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/harvesting_drone')
        .itemInputs([
            '4x pneumaticcraft:turbine_rotor',
            '#forge:frames/plastic',
            '2x #gtceu:circuits/ev',
            'gtceu:titanium_crate',
            '4x #forge:gears/plastic',
            '#gtceu:batteries/ev',
            'create:mechanical_harvester',
            '#forge:rotors/enderium'
        ])
        .inputFluids('#forge:lubricant 1000')
        .itemOutputs('pneumaticcraft:harvesting_drone')
        .circuit(4)
        .duration(600)
        .EUt(IV);

    allthemods.shaped('pneumaticcraft:heat_frame', [
        'MIM',
        'IFI',
        'MIM'
    ], {
        M: '#forge:foils/mica_insulator',
        I: '#forge:rods/compressed_iron',
        F: 'pneumaticcraft:heat_pipe'
    }).id('gregification:pneumaticcraft/heat_frame')

    allthemods.shaped('3x pneumaticcraft:heat_pipe', [
        'WWW',
        'BBB',
        'WWW'
    ], {
        W: 'pneumaticcraft:thermal_lagging',
        B: '#forge:plates/compressed_iron'
    }).id('gregification:pneumaticcraft/heat_pipe')

    allthemods.shaped('pneumaticcraft:heat_sink', [
        'BBB',
        'IGI',
        'CCC'
    ], {
        B: '#forge:plates/steel',
        I: '#forge:plates/compressed_iron',
        G: '#forge:frames/steel',
        C: '#forge:plates/copper'
    }).id('gregification:pneumaticcraft/heat_sink')

    allthemods.shaped('pneumaticcraft:huge_tank', [
        'PTP',
        'NRN',
        'PTP'
    ], {
        P: '#forge:plastic',
        T: 'pneumaticcraft:large_tank',
        N: '#forge:plates/netherite',
        R: 'pneumaticcraft:reinforced_air_canister'
    }).id('gregification:pneumaticcraft/huge_tank')

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/inventory_upgrade')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            'create:item_vault',
            '4x #minecraft:planks',
            '2x #forge:plates/steeleaf'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:inventory_upgrade')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/item_life_upgrade')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            'create:cuckoo_clock',
            '4x minecraft:apple',
            '2x #forge:springs/compressed_iron'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:item_life_upgrade')
        .duration(200)
        .EUt(MV);

    allthemods.shaped('pneumaticcraft:jackhammer', [
        'PBP',
        'ITI',
        'DCD'
    ], {
        P: '#forge:plastic',
        B: '#forge:storage_blocks/compressed_iron',
        I: '#forge:plates/compressed_iron',
        T: 'pneumaticcraft:pressure_tube',
        D: '#forge:plates/diamond',
        C: 'pneumaticcraft:pneumatic_cylinder'
    }).id('gregification:pneumaticcraft/jackhammer')

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/jet_boots_upgrade_1')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            'pneumaticcraft:advanced_air_compressor',
            '2x pneumaticcraft:advanced_pressure_tube',
            '2x pneumaticcraft:vortex_cannon',
            'bloodmagic:reagentair',
            '2x #forge:rings/compressed_iron'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:jet_boots_upgrade_1')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/jet_boots_upgrade_2')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            '2x pneumaticcraft:pneumatic_cylinder',
            'botania:cloud_pendant',
            'pneumaticcraft:jet_boots_upgrade_1',
            '2x pneumaticcraft:vortex_cannon',
            '2x #forge:rings/soularium'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:jet_boots_upgrade_2')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/jet_boots_upgrade_3')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            '2x minecraft:blaze_rod',
            'reliquary:molten_core',
            'pneumaticcraft:jet_boots_upgrade_2',
            '2x pneumaticcraft:vortex_cannon',
            '2x #forge:gears/signalum'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:jet_boots_upgrade_3')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/jet_boots_upgrade_4')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            'eidolon:gravity_belt',
            'minecraft:nether_star',
            'pneumaticcraft:jet_boots_upgrade_3',
            '2x pneumaticcraft:vortex_cannon',
            '2x #forge:rings/energetic_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:jet_boots_upgrade_4')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/jet_boots_upgrade_5')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            'minecraft:dragon_breath',
            'minecraft:elytra',
            '4x minecraft:end_rod',
            'pneumaticcraft:jet_boots_upgrade_4',
            '2x pneumaticcraft:vortex_cannon'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(2)
        .itemOutputs('pneumaticcraft:jet_boots_upgrade_5')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/jumping_upgrade_1')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            'pneumaticcraft:pneumatic_cylinder',
            'create:mechanical_piston',
            'pneumaticcraft:pressure_tube',
            '2x pneumaticcraft:vortex_cannon',
            '#forge:springs/compressed_iron'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:jumping_upgrade_1')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/jumping_upgrade_2')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            'pneumaticcraft:pneumatic_cylinder',
            '2x minecraft:piston',
            'reliquary:slime_pearl',
            'pneumaticcraft:jumping_upgrade_1',
            '#forge:springs/soularium'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:jumping_upgrade_2')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/jumping_upgrade_3')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            'pneumaticcraft:pneumatic_cylinder',
            'botania:rune_spring',
            '2x minecraft:piston',
            'pneumaticcraft:jumping_upgrade_2',
            '#forge:springs/signalum'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:jumping_upgrade_3')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/jumping_upgrade_4')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            'pneumaticcraft:pneumatic_cylinder',
            'mysticalagriculture:jump_boost_i_augment',
            '2x minecraft:piston',
            'pneumaticcraft:jumping_upgrade_3',
            '#forge:springs/energetic_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:jumping_upgrade_4')
        .duration(200)
        .EUt(MV);

    allthemods.shaped('pneumaticcraft:kerosene_lamp', [
        ' I ',
        'G G',
        'IBI'
    ], {
        I: '#forge:plates/compressed_iron',
        G: '#forge:glass_panes',
        B: 'pneumaticcraft:small_tank'
    }).id('gregification:pneumaticcraft/kerosene_lamp')

    allthemods.shaped('pneumaticcraft:large_tank', [
        'PMP',
        'DTD',
        'PMP'
    ], {
        P: '#forge:plastic',
        M: 'pneumaticcraft:medium_tank',
        D: '#forge:plates/diamond',
        T: 'pneumaticcraft:advanced_pressure_tube'
    }).id('gregification:pneumaticcraft/large_tank')

    allthemods.shaped('pneumaticcraft:liquid_compressor', [
        'IGI',
        'IUI',
        'PCP'
    ], {
        I: '#forge:plates/compressed_iron',
        G: 'gtceu:steel_drum',
        U: 'gtceu:lv_machine_hull',
        P: 'pneumaticcraft:pressure_tube',
        C: 'pneumaticcraft:air_compressor'
    }).id('gregification:pneumaticcraft/liquid_compressor')

    allthemods.shaped('pneumaticcraft:liquid_hopper', [
        'CTC',
        'CHC',
        ' C '
    ], {
        C: '#forge:plates/compressed_iron',
        T: 'pneumaticcraft:small_tank',
        H: 'minecraft:hopper'
    }).id('gregification:pneumaticcraft/liquid_hopper')

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/logistics_core')
        .itemInputs([
            'ae2:logic_processor',
            '#gtceu:circuits/lv',
            '2x gtceu:cadmium_copper_double_wire'
        ])
        .itemOutputs('pneumaticcraft:logistics_core')
        .circuit(4)
        .duration(200)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/logistics_drone')
        .itemInputs([
            '4x pneumaticcraft:turbine_rotor',
            '#forge:frames/plastic',
            '2x #gtceu:circuits/ev',
            'gtceu:titanium_crate',
            '4x #forge:gears/plastic',
            '#gtceu:batteries/ev',
            'ae2:formation_core',
            '4x #forge:fine_wires/ferrognetic'
        ])
        .inputFluids('#forge:lubricant 1000')
        .itemOutputs('pneumaticcraft:logistics_drone')
        .circuit(5)
        .duration(600)
        .EUt(IV);

    allthemods.shaped('pneumaticcraft:logistics_frame_active_provider', [
        'PPP',
        'PDP',
        'PCP'
    ], {
        P: '#forge:plates/compressed_iron',
        D: '#forge:frames/compressed_iron',
        C: 'pneumaticcraft:logistics_core'
    }).id('gregification:pneumaticcraft/logistics_frame_active_provider')

    allthemods.shaped('pneumaticcraft:logistics_frame_default_storage', [
        'PPP',
        'PDP',
        'PCP'
    ], {
        P: '#forge:plates/steel',
        D: '#forge:frames/steel',
        C: 'pneumaticcraft:logistics_core'
    }).id('gregification:pneumaticcraft/logistics_frame_default_storage')

    allthemods.shaped('pneumaticcraft:logistics_frame_passive_provider', [
        'PPP',
        'PDP',
        'PCP'
    ], {
        P: '#forge:plates/copper_alloy',
        D: '#forge:frames/copper_alloy',
        C: 'pneumaticcraft:logistics_core'
    }).id('gregification:pneumaticcraft/logistics_frame_passive_provider')

    allthemods.shaped('pneumaticcraft:logistics_frame_requester', [
        'PPP',
        'PDP',
        'PCP'
    ], {
        P: '#forge:plates/manasteel',
        D: '#forge:frames/manasteel',
        C: 'pneumaticcraft:logistics_core'
    }).id('gregification:pneumaticcraft/logistics_frame_requester')

    allthemods.shaped('pneumaticcraft:logistics_frame_storage', [
        'PPP',
        'PDP',
        'PCP'
    ], {
        P: '#forge:plates/umbral_steel',
        D: '#forge:frames/umbral_steel',
        C: 'pneumaticcraft:logistics_core'
    }).id('gregification:pneumaticcraft/logistics_frame_storage')

    allthemods.shaped('pneumaticcraft:logistics_module', [
        ' R ',
        'RCR',
        'TRT'
    ], {
        R: '#forge:plates/redstone',
        C: 'pneumaticcraft:logistics_core',
        T: 'pneumaticcraft:pressure_tube'
    }).id('gregification:pneumaticcraft/logistics_module')

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/magnet_upgrade')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            '#forge:plastic',
            '4x #forge:plates/compressed_iron',
            'bloodmagic:reagentmagnetism',
            '2x #forge:rings/soularium'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(1)
        .itemOutputs('pneumaticcraft:magnet_upgrade')
        .duration(200)
        .EUt(MV);

    allthemods.shaped('pneumaticcraft:manual_compressor', [
        'RIR',
        'THC',
        'GBG'
    ], {
        R: 'minecraft:red_dye',
        I: '#forge:plates/compressed_iron',
        T: 'pneumaticcraft:pressure_tube',
        H: 'gtceu:ulv_machine_hull',
        C: 'create:hand_crank',
        G: '#forge:gears/compressed_iron',
        B: 'pneumaticcraft:stone_base'
    }).id('gregification:pneumaticcraft/manual_compressor')

    allthemods.shaped('pneumaticcraft:medium_tank', [
        'PSP',
        'ITI',
        'PSP'
    ], {
        P: '#forge:plastic',
        S: 'pneumaticcraft:small_tank',
        I: '#forge:plates/gold',
        T: 'pneumaticcraft:pressure_tube'
    }).id('gregification:pneumaticcraft/medium_tank')

    allthemods.shaped('pneumaticcraft:memory_stick', [
        'GPG',
        'PSP',
        'RGR'
    ], {
        G: '#forge:plates/gold',
        P: '#forge:plastic',
        S: '#gtceu:circuits/mv',
        R: 'gtceu:ram_chip'
    }).id('gregification:pneumaticcraft/memory_stick')

    allthemods.shaped('pneumaticcraft:micromissiles', [
        ' T ',
        'WPW',
        'WFW'
    ], {
        F: 'minecraft:fire_charge',
        P: 'pneumaticcraft:printed_circuit_board',
        T: 'minecraft:tnt',
        W: '#forge:plastic'
    }).id('gregification:pneumaticcraft/micromissiles')

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/minigun_upgrade')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            'pneumaticcraft:minigun',
            '4x #forge:gunpowder'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:minigun_upgrade')
        .duration(200)
        .EUt(MV);

    allthemods.shaped('4x pneumaticcraft:module_expansion_card', [
        'RPR',
        'PCP',
        'RPR'
    ], {
        R: '#forge:dusts/redstone',
        P: '#forge:plastic',
        C: 'pneumaticcraft:printed_circuit_board'
    }).id('gregification:pneumaticcraft/module_expansion_card')

    allthemods.shaped('pneumaticcraft:network_api', [
        'EEE',
        'EHE',
        'ECE'
    ], {
        E: '#forge:plastic',
        H: '#gtceu:capacitors',
        C: '#gtceu:circuits/lv'
    }).id('gregification:pneumaticcraft/network_api')

    allthemods.shaped('pneumaticcraft:network_data_storage', [
        'EEE',
        'EHE',
        'ECE'
    ], {
        E: '#forge:plastic',
        H: '#gtceu:resistors',
        C: '#gtceu:circuits/lv'
    }).id('gregification:pneumaticcraft/network_data_storage')

    allthemods.shaped('pneumaticcraft:network_io_port', [
        'EEE',
        'EHE',
        'ECE'
    ], {
        E: '#forge:plastic',
        H: '#gtceu:diodes',
        C: '#gtceu:circuits/lv'
    }).id('gregification:pneumaticcraft/network_io_port')

    allthemods.shaped('16x pneumaticcraft:network_node', [
        'EEE',
        'EHE',
        'ECE'
    ], {
        E: '#forge:plastic',
        H: '#gtceu:inductors',
        C: '#gtceu:circuits/lv'
    }).id('gregification:pneumaticcraft/network_node')

    allthemods.shaped('pneumaticcraft:network_registry', [
        'EEE',
        'EHE',
        'ECE'
    ], {
        E: '#forge:plastic',
        H: 'gtceu:ram_chip',
        C: '#gtceu:circuits/lv'
    }).id('gregification:pneumaticcraft/network_registry')

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/night_vision_upgrade')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            '2x pneumaticcraft:pressure_chamber_glass',
            'ars_nouveau:jar_of_light',
            '2x #forge:foils/energetic_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:night_vision_upgrade')
        .duration(200)
        .EUt(MV);

    allthemods.shaped('pneumaticcraft:omnidirectional_hopper', [
        'I I',
        'ICI',
        ' I '
    ], {
        I: '#forge:plates/compressed_iron',
        C: '#forge:chests/wooden'
    }).id('gregification:pneumaticcraft/omnidirectional_hopper')

    allthemods.shaped('8x pneumaticcraft:plastic_brick_black', [
        'PPP',
        'PDP',
        'PPP'
    ], {
        D: '#forge:dyes/black',
        P: '#forge:plastic'
    }).id('gregification:pneumaticcraft/plastic_brick_black')

    allthemods.shaped('8x pneumaticcraft:plastic_brick_blue', [
        'PPP',
        'PDP',
        'PPP'
    ], {
        D: '#forge:dyes/blue',
        P: '#forge:plastic'
    }).id('gregification:pneumaticcraft/plastic_brick_blue')

    allthemods.shaped('8x pneumaticcraft:plastic_brick_brown', [
        'PPP',
        'PDP',
        'PPP'
    ], {
        D: '#forge:dyes/brown',
        P: '#forge:plastic'
    }).id('gregification:pneumaticcraft/plastic_brick_brown')

    allthemods.shaped('8x pneumaticcraft:plastic_brick_cyan', [
        'PPP',
        'PDP',
        'PPP'
    ], {
        D: '#forge:dyes/cyan',
        P: '#forge:plastic'
    }).id('gregification:pneumaticcraft/plastic_brick_cyan')

    allthemods.shaped('8x pneumaticcraft:plastic_brick_gray', [
        'PPP',
        'PDP',
        'PPP'
    ], {
        D: '#forge:dyes/gray',
        P: '#forge:plastic'
    }).id('gregification:pneumaticcraft/plastic_brick_gray')

    allthemods.shaped('8x pneumaticcraft:plastic_brick_green', [
        'PPP',
        'PDP',
        'PPP'
    ], {
        D: '#forge:dyes/green',
        P: '#forge:plastic'
    }).id('gregification:pneumaticcraft/plastic_brick_green')

    allthemods.shaped('8x pneumaticcraft:plastic_brick_light_blue', [
        'PPP',
        'PDP',
        'PPP'
    ], {
        D: '#forge:dyes/light_blue',
        P: '#forge:plastic'
    }).id('gregification:pneumaticcraft/plastic_brick_light_blue')

    allthemods.shaped('8x pneumaticcraft:plastic_brick_light_gray', [
        'PPP',
        'PDP',
        'PPP'
    ], {
        D: '#forge:dyes/light_gray',
        P: '#forge:plastic'
    }).id('gregification:pneumaticcraft/plastic_brick_light_gray')

    allthemods.shaped('8x pneumaticcraft:plastic_brick_lime', [
        'PPP',
        'PDP',
        'PPP'
    ], {
        D: '#forge:dyes/lime',
        P: '#forge:plastic'
    }).id('gregification:pneumaticcraft/plastic_brick_lime')

    allthemods.shaped('8x pneumaticcraft:plastic_brick_magenta', [
        'PPP',
        'PDP',
        'PPP'
    ], {
        D: '#forge:dyes/magenta',
        P: '#forge:plastic'
    }).id('gregification:pneumaticcraft/plastic_brick_magenta')

    allthemods.shaped('8x pneumaticcraft:plastic_brick_orange', [
        'PPP',
        'PDP',
        'PPP'
    ], {
        D: '#forge:dyes/orange',
        P: '#forge:plastic'
    }).id('gregification:pneumaticcraft/plastic_brick_orange')

    allthemods.shaped('8x pneumaticcraft:plastic_brick_pink', [
        'PPP',
        'PDP',
        'PPP'
    ], {
        D: '#forge:dyes/pink',
        P: '#forge:plastic'
    }).id('gregification:pneumaticcraft/plastic_brick_pink')

    allthemods.shaped('8x pneumaticcraft:plastic_brick_purple', [
        'PPP',
        'PDP',
        'PPP'
    ], {
        D: '#forge:dyes/purple',
        P: '#forge:plastic'
    }).id('gregification:pneumaticcraft/plastic_brick_purple')

    allthemods.shaped('8x pneumaticcraft:plastic_brick_red', [
        'PPP',
        'PDP',
        'PPP'
    ], {
        D: '#forge:dyes/red',
        P: '#forge:plastic'
    }).id('gregification:pneumaticcraft/plastic_brick_red')

    allthemods.shaped('8x pneumaticcraft:plastic_brick_white', [
        'PPP',
        'PDP',
        'PPP'
    ], {
        D: '#forge:dyes/white',
        P: '#forge:plastic'
    }).id('gregification:pneumaticcraft/plastic_brick_white')

    allthemods.shaped('8x pneumaticcraft:plastic_brick_yellow', [
        'PPP',
        'PDP',
        'PPP'
    ], {
        D: '#forge:dyes/yellow',
        P: '#forge:plastic'
    }).id('gregification:pneumaticcraft/plastic_brick_yellow')

    allthemods.shaped('2x pneumaticcraft:pneumatic_cylinder', [
        'PIP',
        'PIP',
        'PBP'
    ], {
        P: '#forge:plastic',
        I: '#forge:plates/compressed_iron',
        B: 'pneumaticcraft:cannon_barrel'
    }).id('gregification:pneumaticcraft/pneumatic_cylinder')

    allthemods.shaped('pneumaticcraft:pneumatic_door', [
        'IBH',
        'IRS',
        'IID'
    ], {
        I: '#forge:plates/compressed_iron',
        B: 'minecraft:iron_bars',
        H: '#forge:tools/hammers',
        R: '#forge:rings/compressed_iron',
        S: '#forge:screws/compressed_iron',
        D: '#forge:tools/screwdrivers'
    })
        .damageIngredient('#forge:tools/hammers')
        .damageIngredient('#forge:tools/screwdrivers')
        .id('gregification:pneumaticcraft/pneumatic_door')

    allthemods.shaped('pneumaticcraft:pneumatic_door_base', [
        ' CI',
        'IIT',
        'III'
    ], {
        C: 'pneumaticcraft:pneumatic_cylinder',
        I: '#forge:plates/compressed_iron',
        T: 'pneumaticcraft:pressure_tube'
    }).id('gregification:pneumaticcraft/pneumatic_door_base')

    allthemods.shaped('pneumaticcraft:pneumatic_dynamo', [
        'LTL',
        'GCG',
        'IPI'
    ], {
        L: 'gtceu:lpic_chip',
        T: 'pneumaticcraft:advanced_pressure_tube',
        G: '#forge:gears/compressed_iron',
        C: '#gtceu:circuits/mv',
        I: '#forge:plates/compressed_iron',
        P: 'pneumaticcraft:printed_circuit_board'
    }).id('gregification:pneumaticcraft/pneumatic_dynamo')

    allthemods.recipes.gtceu.industrial_pressure_chamber('gregification:pneumaticcraft/pressure_chamber/blue_ice')
        .itemInputs([
            '16x minecraft:packed_ice'
        ])
        .inputFluids('#forge:compressed_air 30000')
        .itemOutputs('4x minecraft:blue_ice')
        .duration(1200)
        .addData('ebf_temp', 3600)
        .EUt(HV);

    allthemods.recipes.gtceu.industrial_pressure_chamber('gregification:pneumaticcraft/pressure_chamber/capacitor')
        .itemInputs([
            '8x #forge:plates/plastic',
            '8x #forge:fine_wires/gold',
            '2x #forge:dusts/redstone',
            '2x #forge:plates/silicon'
        ])
        .inputFluids('#forge:compressed_air 10000')
        .itemOutputs('8x pneumaticcraft:capacitor')
        .duration(400)
        .addData('ebf_temp', 1800)
        .EUt(LV);

    allthemods.recipes.gtceu.industrial_pressure_chamber('gregification:pneumaticcraft/pressure_chamber/coal_to_diamond')
        .itemInputs([
            '8x #forge:storage_blocks/coal'
        ])
        .inputFluids('#forge:compressed_air 30000')
        .itemOutputs('minecraft:diamond')
        .duration(1200)
        .addData('ebf_temp', 3600)
        .EUt(HV);

    allthemods.recipes.gtceu.industrial_pressure_chamber('gregification:pneumaticcraft/pressure_chamber/compressed_iron_block')
        .itemInputs([
            '4x #forge:storage_blocks/iron'
        ])
        .inputFluids('#forge:compressed_air 20000')
        .itemOutputs('4x pneumaticcraft:compressed_iron_block')
        .circuit(1)
        .duration(800)
        .addData('ebf_temp', 2700)
        .EUt(MV);

    allthemods.recipes.gtceu.industrial_pressure_chamber('gregification:pneumaticcraft/pressure_chamber/compressed_iron_ingot')
        .itemInputs([
            '36x #forge:ingots/iron'
        ])
        .inputFluids('#forge:compressed_air 10000')
        .itemOutputs('36x pneumaticcraft:ingot_iron_compressed')
        .circuit(1)
        .duration(400)
        .addData('ebf_temp', 1800)
        .EUt(LV);

    allthemods.recipes.gtceu.industrial_pressure_chamber('gregification:pneumaticcraft/pressure_chamber/compressed_stone')
        .itemInputs([
            '32x #forge:stone'
        ])
        .inputFluids('#forge:compressed_air 20000')
        .itemOutputs('32x pneumaticcraft:compressed_stone')
        .duration(800)
        .addData('ebf_temp', 2700)
        .EUt(MV);

    allthemods.recipes.gtceu.industrial_pressure_chamber('gregification:pneumaticcraft/pressure_chamber/empty_pcb')
        .itemInputs([
            '8x #forge:plates/plastic',
            '32x #forge:fine_wires/platinum',
            '32x #forge:fine_wires/copper'
        ])
        .inputFluids('#forge:compressed_air 20000')
        .itemOutputs('8x pneumaticcraft:empty_pcb')
        .duration(800)
        .addData('ebf_temp', 2700)
        .EUt(MV);

    allthemods.recipes.gtceu.industrial_pressure_chamber('gregification:pneumaticcraft/pressure_chamber/etching_acid')
        .itemInputs([
            '#forge:dusts/gunpowder'
        ])
        .inputFluids(['#forge:compressed_air 20000', '#forge:iron_iii_chloride 1000', '#forge:plastic 2000', '#forge:hydrochloric_acid 2000'])
        .outputFluids('pneumaticcraft:etching_acid 1000')
        .duration(800)
        .addData('ebf_temp', 2700)
        .EUt(MV);

    allthemods.recipes.gtceu.industrial_pressure_chamber('gregification:pneumaticcraft/pressure_chamber/ice')
        .itemInputs([
            '64x minecraft:snow_block'
        ])
        .inputFluids('#forge:compressed_air 20000')
        .itemOutputs('16x minecraft:ice')
        .duration(800)
        .addData('ebf_temp', 2700)
        .EUt(MV);

    allthemods.recipes.gtceu.industrial_pressure_chamber('gregification:pneumaticcraft/pressure_chamber/milk_to_slime_balls')
        .itemInputs([
            '4x #forge:dyes/green'
        ])
        .inputFluids(['#forge:compressed_air 20000', '#forge:milk 100'])
        .itemOutputs('4x minecraft:slime_ball')
        .duration(800)
        .addData('ebf_temp', 2700)
        .EUt(MV);

    allthemods.recipes.gtceu.industrial_pressure_chamber('gregification:pneumaticcraft/pressure_chamber/packed_ice')
        .itemInputs([
            '64x minecraft:ice'
        ])
        .inputFluids('#forge:compressed_air 20000')
        .itemOutputs('16x minecraft:packed_ice')
        .duration(800)
        .addData('ebf_temp', 2700)
        .EUt(MV);

    allthemods.recipes.gtceu.industrial_pressure_chamber('gregification:pneumaticcraft/pressure_chamber/solar_wafer')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            '#gtceu:circuits/lv'
        ])
        .inputFluids('#forge:compressed_air 20000')
        .itemOutputs('pneumaticcraft:solar_wafer')
        .duration(800)
        .addData('ebf_temp', 2700)
        .EUt(MV);

    allthemods.recipes.gtceu.industrial_pressure_chamber('gregification:pneumaticcraft/pressure_chamber/transistor')
        .itemInputs([
            '8x #forge:plates/plastic',
            '8x #forge:fine_wires/tin',
            '2x #forge:dusts/redstone',
            '2x #forge:foils/aluminium'
        ])
        .inputFluids('#forge:compressed_air 10000')
        .itemOutputs('8x pneumaticcraft:transistor')
        .duration(400)
        .addData('ebf_temp', 1800)
        .EUt(LV);

    allthemods.recipes.gtceu.industrial_pressure_chamber('gregification:pneumaticcraft/pressure_chamber/turbine_blade')
        .itemInputs([
            '#forge:plates/gold',
            '2x #forge:plates/redstone',
            '#forge:rods/steel'
        ])
        .inputFluids('#forge:compressed_air 20000')
        .itemOutputs('pneumaticcraft:turbine_blade')
        .duration(800)
        .addData('ebf_temp', 2700)
        .EUt(MV);

    allthemods.recipes.gtceu.industrial_pressure_chamber('gregification:pneumaticcraft/pressure_chamber/wheat_flour')
        .itemInputs([
            '8x #forge:grain/wheat'
        ])
        .inputFluids('#forge:compressed_air 10000')
        .itemOutputs('24x pneumaticcraft:wheat_flour')
        .circuit(1)
        .duration(400)
        .addData('ebf_temp', 1800)
        .EUt(LV);

    allthemods.shapeless('pneumaticcraft:pressure_chamber_glass', [
        'gtceu:tempered_glass',
        'pneumaticcraft:reinforced_bricks'
    ]).id('gregification:pneumaticcraft/pressure_chamber_glass_x1')

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/pressure_chamber_interface')
        .itemInputs([
            '#gtceu:pipes/medium',
            'pneumaticcraft:pressure_chamber_wall',
            '2x #forge:plates/compressed_iron'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:pressure_chamber_interface')
        .duration(200)
        .EUt(LV);

    allthemods.shaped('pneumaticcraft:pressure_chamber_valve', [
        ' V ',
        'ITI',
        ' I '
    ], {
        V: '#create:valve_handles',
        I: '#forge:plates/compressed_iron',
        T: 'pneumaticcraft:pressure_tube'
    }).id('gregification:pneumaticcraft/pressure_chamber_valve')

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/pressure_chamber_wall')
        .itemInputs([
            'gtceu:lv_machine_hull',
            'pneumaticcraft:reinforced_bricks',
            '4x #forge:plates/compressed_iron'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:pressure_chamber_wall')
        .duration(200)
        .EUt(LV);

    allthemods.shaped('pneumaticcraft:pressure_gauge', [
        'TCT',
        'CPC',
        'TST'
    ], {
        C: '#forge:plates/brass',
        S: '#forge:small_springs/steel',
        T: '#forge:plates/steel',
        P: 'pneumaticcraft:printed_circuit_board'
    }).id('gregification:pneumaticcraft/pressure_gauge')

    allthemods.shaped('16x pneumaticcraft:pressure_tube', [
        'MSM',
        'I I',
        'MSM'
    ], {
        M: '#forge:foils/mica_insulator',
        S: '#forge:plates/steel',
        I: '#forge:plates/compressed_iron'
    }).id('gregification:pneumaticcraft/pressure_tube')

    allthemods.shaped('pneumaticcraft:pressurized_spawner', [
        'ITI',
        'TET',
        'ITI'
    ], {
        I: '#forge:plates/compressed_iron',
        T: 'pneumaticcraft:advanced_pressure_tube',
        E: 'pneumaticcraft:empty_spawner'
    }).id('gregification:pneumaticcraft/pressurized_spawner')

    allthemods.shaped('pneumaticcraft:printed_circuit_board', [
        ' C ',
        'TPT',
        ' C '
    ], {
        C: '#gtceu:transistors',
        T: '#gtceu:capacitors',
        P: 'pneumaticcraft:unassembled_pcb'
    }).id('gregification:pneumaticcraft/printed_circuit_board')

    allthemods.shaped('pneumaticcraft:programmable_controller', [
        'IRI',
        'CDP',
        'INI'
    ], {
        I: '#forge:plates/compressed_iron',
        R: 'pneumaticcraft:remote',
        C: 'pneumaticcraft:printed_circuit_board',
        D: 'pneumaticcraft:drone',
        P: 'pneumaticcraft:advanced_pressure_tube',
        N: 'pneumaticcraft:network_registry'
    }).id('gregification:pneumaticcraft/programmable_controller')

    allthemods.shaped('pneumaticcraft:programmer', [
        'RGR',
        'TBT',
        'P P'
    ], {
        R: '#forge:plates/redstone',
        G: 'gtceu:tempered_glass',
        T: 'pneumaticcraft:turbine_rotor',
        B: 'pneumaticcraft:printed_circuit_board',
        P: '#forge:plastic'
    }).id('gregification:pneumaticcraft/programmer')

    allthemods.shaped('8x pneumaticcraft:programming_puzzle', [
        'PPP',
        'PCP',
        'PPP'
    ], {
        P: '#forge:plastic',
        C: 'pneumaticcraft:printed_circuit_board'
    }).id('gregification:pneumaticcraft/programming_puzzle')

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/range_upgrade')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            'botania:livingwood_bow',
            '4x #minecraft:arrows',
            '#forge:springs/signalum'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:range_upgrade')
        .duration(200)
        .EUt(MV);

    allthemods.shaped('pneumaticcraft:redstone_module', [
        ' R ',
        'TDT'
    ], {
        R: '#forge:plates/redstone',
        T: 'pneumaticcraft:pressure_tube',
        D: 'minecraft:repeater'
    }).id('gregification:pneumaticcraft/redstone_module')

    allthemods.shaped('pneumaticcraft:refinery', [
        'SSS',
        'UHU',
        'STS'
    ], {
        S: '#forge:plates/steel',
        U: 'pneumaticcraft:heat_pipe',
        H: 'gtceu:lv_machine_hull',
        T: 'pneumaticcraft:small_tank'
    }).id('gregification:pneumaticcraft/refinery')

    allthemods.shaped('pneumaticcraft:refinery_output', [
        'SSS',
        'GHG',
        'STS'
    ], {
        S: '#forge:plates/steel',
        G: 'gtceu:tempered_glass',
        H: 'gtceu:lv_machine_hull',
        T: 'pneumaticcraft:small_tank'
    }).id('gregification:pneumaticcraft/refinery_output')

    allthemods.shapeless('pneumaticcraft:regulator_tube_module', [
        'pneumaticcraft:safety_tube_module',
        'pneumaticcraft:pressure_tube'
    ]).id('gregification:pneumaticcraft/regulator_tube_module')

    allthemods.shaped('pneumaticcraft:reinforced_air_canister', [
        ' T ',
        'ICI',
        'III'
    ], {
        T: 'pneumaticcraft:advanced_pressure_tube',
        I: '#forge:plates/compressed_iron',
        C: 'pneumaticcraft:air_canister'
    }).id('gregification:pneumaticcraft/reinforced_air_canister')

    allthemods.shaped('pneumaticcraft:reinforced_chest', [
        'IGI',
        'WCW',
        'IOI'
    ], {
        I: '#forge:plates/compressed_iron',
        G: '#forge:plates/gold',
        W: 'pneumaticcraft:reinforced_brick_wall',
        C: '#forge:chests/wooden',
        O: '#forge:plates/obsidian'
    }).id('gregification:pneumaticcraft/reinforced_chest')

    allthemods.shapeless('pneumaticcraft:reinforced_chest_kit', [
        'pneumaticcraft:reinforced_chest',
        '#forge:paper'
    ]).id('gregification:pneumaticcraft/reinforced_chest_kit')

    allthemods.shaped('8x pneumaticcraft:reinforced_stone', [
        'BBB',
        'BIB',
        'BBB'
    ], {
        B: 'minecraft:stone',
        I: '#forge:plates/compressed_iron'
    }).id('gregification:pneumaticcraft/reinforced_stone')

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/safety_tube_module')
        .itemInputs([
            'pneumaticcraft:pressure_tube',
            'pneumaticcraft:pressure_gauge',
            '#create:valve_handles',
            '#forge:small_springs/steel',
            '#forge:rings/rubber',
            '2x #forge:screws/steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:safety_tube_module')
        .duration(200)
        .EUt(LV);

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/scuba_upgrade')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            '3x #forge:plastic',
            'pneumaticcraft:regulator_tube_module',
            'pneumaticcraft:advanced_pressure_tube',
            'mekanism:scuba_tank',
            '2x #forge:rings/compressed_iron'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:scuba_upgrade')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/search_upgrade')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            'occultism:infused_lenses',
            '4x minecraft:ender_eye',
            '2x #forge:foils/conductive_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(2)
        .itemOutputs('pneumaticcraft:search_upgrade')
        .duration(200)
        .EUt(MV);

    allthemods.shaped('pneumaticcraft:security_station', [
        'GBG',
        'TPT',
        'GHG'
    ], {
        G: '#forge:plastic',
        B: 'gtceu:tempered_glass',
        T: 'pneumaticcraft:turbine_rotor',
        P: 'pneumaticcraft:printed_circuit_board',
        H: 'gtceu:lv_machine_hull'
    }).id('gregification:pneumaticcraft/security_station')

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/security_upgrade')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            'pneumaticcraft:safety_tube_module',
            'supplementaries:key',
            '2x #forge:screws/blue_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:security_upgrade')
        .duration(200)
        .EUt(MV);

    allthemods.shaped('pneumaticcraft:seismic_sensor', [
        'PTP',
        'GRG',
        'PCP'
    ], {
        P: '#forge:plastic',
        T: 'gtceu:lv_sensor',
        G: 'gtceu:tempered_glass',
        R: '#forge:plates/redstone',
        C: 'pneumaticcraft:printed_circuit_board'
    }).id('gregification:pneumaticcraft/seismic_sensor')

    allthemods.shaped('pneumaticcraft:sentry_turret', [
        ' M ',
        'PIP',
        'I I'
    ], {
        I: '#forge:plates/compressed_iron',
        M: 'pneumaticcraft:minigun',
        P: '#forge:plastic'
    }).id('gregification:pneumaticcraft/sentry_turret')

    allthemods.shaped('pneumaticcraft:small_tank', [
        'BIB',
        'IGI',
        'BIB'
    ], {
        B: '#forge:plates/iron',
        I: '#forge:plates/compressed_iron',
        G: '#forge:glass'
    }).id('gregification:pneumaticcraft/small_tank')

    allthemods.shaped('pneumaticcraft:smart_chest', [
        'DPD',
        'CHC'
    ], {
        D: '#forge:plates/diamond',
        P: 'pneumaticcraft:printed_circuit_board',
        C: 'pneumaticcraft:reinforced_chest',
        H: 'pneumaticcraft:omnidirectional_hopper'
    }).id('gregification:pneumaticcraft/smart_chest')

    allthemods.shapeless('pneumaticcraft:smart_chest_kit', [
        'pneumaticcraft:smart_chest',
        '#forge:paper'
    ]).id('gregification:pneumaticcraft/smart_chest_kit')

    allthemods.shaped('pneumaticcraft:solar_compressor', [
        'GWG',
        'BHT',
        'SCS'
    ], {
        G: 'gtceu:tempered_glass',
        W: 'pneumaticcraft:solar_cell',
        B: '#forge:gears/compressed_iron',
        H: 'gtceu:lv_machine_hull',
        T: 'pneumaticcraft:advanced_pressure_tube',
        S: '#forge:plates/steel',
        C: 'pneumaticcraft:printed_circuit_board'
    }).id('gregification:pneumaticcraft/solar_compressor')

    allthemods.shaped('pneumaticcraft:spawner_agitator', [
        'AIA',
        'IHI',
        'AIA'
    ], {
        A: 'minecraft:ghast_tear',
        I: '#forge:plates/compressed_iron',
        H: 'gtceu:mv_machine_hull'
    }).id('gregification:pneumaticcraft/spawner_agitator')

    allthemods.shaped('pneumaticcraft:spawner_core_shell', [
        'IGI',
        'GEG',
        'IGI'
    ], {
        I: '#forge:plates/compressed_iron',
        G: 'pneumaticcraft:pressure_chamber_glass',
        E: '#forge:exquisite_gems/emerald'
    }).id('gregification:pneumaticcraft/spawner_core_shell')

    allthemods.shaped('pneumaticcraft:spawner_extractor', [
        'ITI',
        'WAW',
        'OPO'
    ], {
        I: '#forge:plates/compressed_iron',
        T: 'pneumaticcraft:pressure_tube',
        W: 'pneumaticcraft:pressure_chamber_wall',
        A: 'pneumaticcraft:spawner_agitator',
        O: '#forge:plates/obsidian',
        P: 'pneumaticcraft:drill_pipe'
    }).id('gregification:pneumaticcraft/spawner_extractor')

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/speed_upgrade')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            'create:sequenced_gearshift',
            '2x #forge:gears/signalum'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:speed_upgrade')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/speed_upgrade_from_glycerol')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            '4x pneumaticcraft:glycerol'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('2x pneumaticcraft:speed_upgrade')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/standby_upgrade')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            'botania:rune_sloth',
            '4x minecraft:redstone_torch',
            '2x #forge:springs/soularium'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:standby_upgrade')
        .duration(200)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/stomp_upgrade')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            'minecraft:tnt',
            'create:mechanical_press',
            '2x #forge:springs/energetic_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('pneumaticcraft:stomp_upgrade')
        .duration(200)
        .EUt(MV);

    allthemods.shaped('pneumaticcraft:thermal_compressor', [
        'PTP',
        'PHP',
        'STS'
    ], {
        P: 'minecraft:heavy_weighted_pressure_plate',
        T: 'pneumaticcraft:pressure_tube',
        H: 'gtceu:mv_machine_hull',
        S: 'gtceu:lv_sensor'
    }).id('gregification:pneumaticcraft/thermal_compressor')

    allthemods.shaped('pneumaticcraft:thermal_lagging', [
        'SGS',
        'M M',
        'SGS'
    ], {
        S: '#forge:string',
        G: '#forge:dusts/glass',
        M: '#forge:foils/mica_insulator'
    }).id('gregification:pneumaticcraft/thermal_lagging')

    allthemods.shaped('pneumaticcraft:thermopneumatic_processing_plant', [
        'SGS',
        'SHS',
        'TPT'
    ], {
        S: '#forge:plates/steel',
        G: 'gtceu:tempered_glass',
        H: 'gtceu:lv_machine_hull',
        T: 'pneumaticcraft:small_tank',
        P: 'pneumaticcraft:pressure_tube'
    }).id('gregification:pneumaticcraft/thermopneumatic_processing_plant')

    allthemods.shapeless('pneumaticcraft:transfer_gadget', [
        'minecraft:hopper',
        '#forge:plates/compressed_iron'
    ]).id('gregification:pneumaticcraft/transfer_gadget')

    allthemods.shaped('pneumaticcraft:tube_junction', [
        'IPI',
        'P P',
        'IPI'
    ], {
        I: '#forge:plates/steel',
        P: 'pneumaticcraft:pressure_tube'
    }).id('gregification:pneumaticcraft/tube_junction')

    allthemods.shaped('pneumaticcraft:turbine_rotor', [
        ' B ',
        ' I ',
        'B B'
    ], {
        B: 'pneumaticcraft:turbine_blade',
        I: '#forge:rings/compressed_iron'
    }).id('gregification:pneumaticcraft/turbine_rotor')

    allthemods.shaped('pneumaticcraft:universal_sensor', [
        ' S ',
        'PHP',
        'PCP'
    ], {
        S: 'pneumaticcraft:seismic_sensor',
        P: '#forge:plastic',
        H: 'gtceu:mv_machine_hull',
        C: 'pneumaticcraft:pressure_tube'
    }).id('gregification:pneumaticcraft/universal_sensor')

    allthemods.shaped('pneumaticcraft:uv_light_box', [
        'LLL',
        'IHT',
        'IBI'
    ], {
        L: 'minecraft:redstone_lamp',
        I: '#forge:plates/compressed_iron',
        H: 'gtceu:lv_machine_hull',
        T: 'pneumaticcraft:pressure_tube',
        B: 'pneumaticcraft:pcb_blueprint'
    }).id('gregification:pneumaticcraft/uv_light_box')

    allthemods.shapeless('pneumaticcraft:vacuum_module', [
        'pneumaticcraft:pressure_tube',
        'pneumaticcraft:vacuum_pump'
    ]).id('gregification:pneumaticcraft/vacuum_module')

    allthemods.shaped('pneumaticcraft:vacuum_pump', [
        'GRG',
        'TRT',
        'SHS'
    ], {
        G: 'pneumaticcraft:pressure_gauge',
        R: 'pneumaticcraft:turbine_rotor',
        T: 'pneumaticcraft:pressure_tube',
        S: '#forge:plates/steel',
        H: 'gtceu:lv_machine_hull'
    }).id('gregification:pneumaticcraft/vacuum_pump')

    allthemods.shaped('pneumaticcraft:vacuum_trap', [
        'ITI',
        'SES',
        'SHS'
    ], {
        I: '#forge:plates/compressed_iron',
        T: 'minecraft:iron_trapdoor',
        S: '#forge:plates/steel',
        E: '#forge:dusts/ender_pearl',
        H: 'gtceu:lv_machine_hull'
    }).id('gregification:pneumaticcraft/vacuum_trap')

    allthemods.recipes.gtceu.assembler('gregification:pneumaticcraft/volume_upgrade')
        .itemInputs([
            'pneumaticcraft:upgrade_matrix',
            'pneumaticcraft:printed_circuit_board',
            '2x #forge:plastic',
            'pneumaticcraft:air_canister',
            '4x #forge:plates/compressed_iron',
            'create:fluid_tank',
            '2x #forge:rings/conductive_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .circuit(3)
        .itemOutputs('pneumaticcraft:volume_upgrade')
        .duration(200)
        .EUt(MV);

    allthemods.shaped('pneumaticcraft:vortex_tube', [
        'ITI',
        'GTG',
        'III'
    ], {
        I: '#forge:plates/compressed_iron',
        T: 'pneumaticcraft:pressure_tube',
        G: '#forge:plates/copper'
    }).id('gregification:pneumaticcraft/vortex_tube')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_black', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/black',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: '#forge:dusts/redstone'
    }).id('gregification:pneumaticcraft/wall_lamp_black')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_blue', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/blue',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: '#forge:dusts/redstone'
    }).id('gregification:pneumaticcraft/wall_lamp_blue')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_brown', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/brown',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: '#forge:dusts/redstone'
    }).id('gregification:pneumaticcraft/wall_lamp_brown')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_cyan', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/cyan',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: '#forge:dusts/redstone'
    }).id('gregification:pneumaticcraft/wall_lamp_cyan')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_gray', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/gray',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: '#forge:dusts/redstone'
    }).id('gregification:pneumaticcraft/wall_lamp_gray')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_green', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/green',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: '#forge:dusts/redstone'
    }).id('gregification:pneumaticcraft/wall_lamp_green')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_inverted_black', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/black',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: 'minecraft:redstone_torch'
    }).id('gregification:pneumaticcraft/wall_lamp_inverted_black')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_inverted_blue', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/blue',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: 'minecraft:redstone_torch'
    }).id('gregification:pneumaticcraft/wall_lamp_inverted_blue')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_inverted_brown', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/brown',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: 'minecraft:redstone_torch'
    }).id('gregification:pneumaticcraft/wall_lamp_inverted_brown')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_inverted_cyan', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/cyan',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: 'minecraft:redstone_torch'
    }).id('gregification:pneumaticcraft/wall_lamp_inverted_cyan')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_inverted_gray', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/gray',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: 'minecraft:redstone_torch'
    }).id('gregification:pneumaticcraft/wall_lamp_inverted_gray')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_inverted_green', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/green',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: 'minecraft:redstone_torch'
    }).id('gregification:pneumaticcraft/wall_lamp_inverted_green')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_inverted_light_blue', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/light_blue',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: 'minecraft:redstone_torch'
    }).id('gregification:pneumaticcraft/wall_lamp_inverted_light_blue')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_inverted_light_gray', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/light_gray',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: 'minecraft:redstone_torch'
    }).id('gregification:pneumaticcraft/wall_lamp_inverted_light_gray')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_inverted_lime', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/lime',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: 'minecraft:redstone_torch'
    }).id('gregification:pneumaticcraft/wall_lamp_inverted_lime')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_inverted_magenta', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/magenta',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: 'minecraft:redstone_torch'
    }).id('gregification:pneumaticcraft/wall_lamp_inverted_magenta')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_inverted_orange', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/orange',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: 'minecraft:redstone_torch'
    }).id('gregification:pneumaticcraft/wall_lamp_inverted_orange')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_inverted_pink', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/pink',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: 'minecraft:redstone_torch'
    }).id('gregification:pneumaticcraft/wall_lamp_inverted_pink')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_inverted_purple', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/purple',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: 'minecraft:redstone_torch'
    }).id('gregification:pneumaticcraft/wall_lamp_inverted_purple')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_inverted_red', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/red',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: 'minecraft:redstone_torch'
    }).id('gregification:pneumaticcraft/wall_lamp_inverted_red')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_inverted_white', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/white',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: 'minecraft:redstone_torch'
    }).id('gregification:pneumaticcraft/wall_lamp_inverted_white')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_inverted_yellow', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/yellow',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: 'minecraft:redstone_torch'
    }).id('gregification:pneumaticcraft/wall_lamp_inverted_yellow')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_light_blue', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/light_blue',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: '#forge:dusts/redstone'
    }).id('gregification:pneumaticcraft/wall_lamp_light_blue')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_light_gray', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/light_gray',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: '#forge:dusts/redstone'
    }).id('gregification:pneumaticcraft/wall_lamp_light_gray')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_lime', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/lime',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: '#forge:dusts/redstone'
    }).id('gregification:pneumaticcraft/wall_lamp_lime')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_magenta', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/magenta',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: '#forge:dusts/redstone'
    }).id('gregification:pneumaticcraft/wall_lamp_magenta')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_orange', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/orange',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: '#forge:dusts/redstone'
    }).id('gregification:pneumaticcraft/wall_lamp_orange')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_pink', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/pink',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: '#forge:dusts/redstone'
    }).id('gregification:pneumaticcraft/wall_lamp_pink')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_purple', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/purple',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: '#forge:dusts/redstone'
    }).id('gregification:pneumaticcraft/wall_lamp_purple')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_red', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/red',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: '#forge:dusts/redstone'
    }).id('gregification:pneumaticcraft/wall_lamp_red')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_white', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/white',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: '#forge:dusts/redstone'
    }).id('gregification:pneumaticcraft/wall_lamp_white')

    allthemods.shaped('4x pneumaticcraft:wall_lamp_yellow', [
        ' R ',
        'IGI',
        ' D '
    ], {
        D: '#forge:dyes/yellow',
        G: 'minecraft:glowstone',
        I: '#forge:plates/compressed_iron',
        R: '#forge:dusts/redstone'
    }).id('gregification:pneumaticcraft/wall_lamp_yellow')

    allthemods.custom({
        "type": "forge:conditional",
        "recipes": [
            {
                "conditions": [
                    {
                        "type": "forge:mod_loaded",
                        "modid": "mekanism"
                    }
                ],
                "recipe": {
                    "type": "minecraft:crafting_shaped",
                    "category": "misc",
                    "key": {
                        "I": {
                            "tag": "forge:plates/compressed_iron"
                        },
                        "L": {
                            "tag": "pneumaticcraft:upgrade_components"
                        },
                        "R": {
                            "item": "mekanism:module_radiation_shielding_unit"
                        }
                    },
                    "pattern": [
                        "LIL",
                        "IRI",
                        "LIL"
                    ],
                    "result": {
                        "item": "pneumaticcraft:radiation_shielding_upgrade"
                    },
                    "show_notification": true
                }
            }
        ]
    }).id('gregification:pneumaticcraft/radiation_shield_mekanism')

    allthemods.custom({
        "type": "pneumaticcraft:refinery",
        "input": {
            "type": "pneumaticcraft:fluid",
            "amount": 10,
            "tag": "forge:crude_oil"
        },
        "results": [
            {
                "amount": 2,
                "fluid": "gtceu:diesel"
            },
            {
                "amount": 3,
                "fluid": "pneumaticcraft:kerosene"
            },
            {
                "amount": 3,
                "fluid": "gtceu:gasoline"
            },
            {
                "amount": 2,
                "fluid": "gtceu:lpg"
            }
        ],
        "temperature": {
            "min_temp": 373
        }
    }).id('gregification:pneumaticcraft/refinery/oil_4')

    const pneumaticcraftCompressorUpgradeCrafting = [
        { CItem: 'pneumaticcraft:air_compressor', resultItem: 'pneumaticcraft:advanced_air_compressor' },
        { CItem: 'pneumaticcraft:liquid_compressor', resultItem: 'pneumaticcraft:advanced_liquid_compressor' }
    ];
    pneumaticcraftCompressorUpgradeCrafting.forEach(function (entry) {
        allthemods.custom({
            type: 'pneumaticcraft:compressor_upgrade_crafting',
            category: 'misc',
            key: {
                C: {
                    item: entry.CItem
                },
                I: {
                    tag: 'forge:plates/compressed_iron'
                },
                T: {
                    item: 'pneumaticcraft:advanced_pressure_tube'
                },
                H: {
                    item: 'gtceu:mv_machine_hull'
                }
            },
            pattern: ['III', 'IHT', 'ICI'],
            result: {
                item: entry.resultItem
            },
            show_notification: true
        }).id('gregification:pneumaticcraft/compressor_upgrade_crafting/' + entry.resultItem.split(':')[1]);
    });

    const pneumaticcraftAmadron = [
        { idId: 'pneumaticcraft:amadron/assembly_program_drill', inputAmount: 8, outputId: 'pneumaticcraft:assembly_program_drill' },
        { idId: 'pneumaticcraft:amadron/assembly_program_drill_laser', inputAmount: 14, outputId: 'pneumaticcraft:assembly_program_drill_laser' },
        { idId: 'pneumaticcraft:amadron/assembly_program_laser', inputAmount: 8, outputId: 'pneumaticcraft:assembly_program_laser' }
    ];
    pneumaticcraftAmadron.forEach(function (entry) {
        allthemods.custom({
            type: 'pneumaticcraft:amadron',
            id: entry.idId,
            input: {
                type: 'ITEM',
                amount: entry.inputAmount,
                id: 'gtceu:exquisite_emerald_gem'
            },
            level: 0,
            output: {
                type: 'ITEM',
                amount: 1,
                id: entry.outputId
            },
            static: true
        }).id('gregification:pneumaticcraft/amadron/' + entry.outputId.split(':')[1]);
    });

    const pneumaticcraftCraftingShapedPressurizable = [
        { pattern: ['PPP', 'PGP', 'PCP'], resultItem: 'pneumaticcraft:amadron_tablet', key: { C: { item: 'pneumaticcraft:air_canister' }, G: { item: 'pneumaticcraft:gps_tool' }, P: { tag: 'forge:plastic' } } },
        { pattern: ['IDI', 'C  ', 'ILI'], resultItem: 'pneumaticcraft:camo_applicator', key: { C: { item: 'pneumaticcraft:air_canister' }, D: { tag: 'forge:plates/lapis' }, I: { tag: 'forge:plates/compressed_iron' }, L: { item: 'minecraft:lever' } } },
        { pattern: ['IDI', 'CUC', 'ILI'], resultItem: 'pneumaticcraft:logistics_configurator', key: { C: { item: 'pneumaticcraft:air_canister' }, D: { item: 'gtceu:lv_emitter' }, I: { tag: 'forge:plates/compressed_iron' }, L: { tag: 'gtceu:circuits/lv' }, U: { item: 'mekanism:configurator' } } },
        { pattern: ['A  ', 'CIB', 'GL '], resultItem: 'pneumaticcraft:minigun', key: { A: { item: 'pneumaticcraft:air_canister' }, B: { item: 'pneumaticcraft:cannon_barrel' }, C: { tag: 'forge:chests/wooden' }, G: { tag: 'forge:plates/copper' }, I: { tag: 'forge:plates/compressed_iron' }, L: { item: 'minecraft:lever' } } },
        { pattern: ['CPC', 'CAC', 'I I'], resultItem: 'pneumaticcraft:pneumatic_leggings', key: { A: { item: 'pneumaticcraft:compressed_iron_leggings' }, C: { item: 'pneumaticcraft:air_canister' }, I: { tag: 'forge:plates/compressed_iron' }, P: { item: 'pneumaticcraft:printed_circuit_board' } } },
        { pattern: ['IDI', 'C  ', 'ILI'], resultItem: 'pneumaticcraft:pneumatic_wrench', key: { C: { item: 'pneumaticcraft:air_canister' }, D: { tag: 'forge:dyes/orange' }, I: { tag: 'forge:plates/compressed_iron' }, L: { item: 'minecraft:lever' } } },
        { pattern: ['IDI', 'C  ', 'ILI'], resultItem: 'pneumaticcraft:vortex_cannon', key: { C: { item: 'pneumaticcraft:air_canister' }, D: { tag: 'forge:dyes/yellow' }, I: { tag: 'forge:plates/compressed_iron' }, L: { item: 'minecraft:lever' } } }
    ];
    pneumaticcraftCraftingShapedPressurizable.forEach(function (entry) {
        allthemods.custom({
            type: 'pneumaticcraft:crafting_shaped_pressurizable',
            category: 'misc',
            key: entry.key,
            pattern: entry.pattern,
            result: {
                item: entry.resultItem
            },
            show_notification: true
        }).id('gregification:pneumaticcraft/crafting_shaped_pressurizable/' + entry.resultItem.split(':')[1]);
    });

    const pneumaticcraftCraftingShapedNoMirror = [
        { pattern: ['CCH', 'C  ', 'IBI'], resultItem: 'pneumaticcraft:assembly_io_unit_export' },
        { pattern: ['HCC', '  C', 'IBI'], resultItem: 'pneumaticcraft:assembly_io_unit_import' }
    ];
    pneumaticcraftCraftingShapedNoMirror.forEach(function (entry) {
        allthemods.custom({
            type: 'pneumaticcraft:crafting_shaped_no_mirror',
            category: 'misc',
            key: {
                B: {
                    item: 'pneumaticcraft:printed_circuit_board'
                },
                C: {
                    item: 'pneumaticcraft:pneumatic_cylinder'
                },
                H: {
                    item: 'gtceu:lv_robot_arm'
                },
                I: {
                    tag: 'forge:plates/compressed_iron'
                }
            },
            pattern: entry.pattern,
            result: {
                item: entry.resultItem
            },
            show_notification: true
        }).id('gregification:pneumaticcraft/crafting_shaped_no_mirror/' + entry.resultItem.split(':')[1]);
    });

    const pneumaticcraftThermoPlant = [
        { id: 'gregification:pneumaticcraft/thermo_plant/compressed_iron_drill_bit', exothermic: false, fluid_inputAmount: 4000, fluid_inputTag: 'forge:lubricant', item_inputTag: 'forge:plates/compressed_iron', air_use_multiplier: 5, item_output: { item: 'pneumaticcraft:drill_bit_compressed_iron' }, pressure: 4, speed: 0.25, temperature: { min_temp: 573 } },
        { id: 'gregification:pneumaticcraft/thermo_plant/ethanol_from_apple', exothermic: true, fluid_inputAmount: 100, fluid_inputTag: 'pneumaticcraft:yeast_culture', item_inputTag: 'forge:fruits', speed: 0.25, temperature: { max_temp: 333, min_temp: 303 }, fluid_output: { amount: 150, fluid: 'gtceu:ethanol' } },
        { id: 'gregification:pneumaticcraft/thermo_plant/ethanol_from_potato', exothermic: true, fluid_inputAmount: 100, fluid_inputTag: 'pneumaticcraft:yeast_culture', item_inputTag: 'forge:crops', speed: 0.25, temperature: { max_temp: 333, min_temp: 303 }, fluid_output: { amount: 100, fluid: 'gtceu:ethanol' } },
        { id: 'gregification:pneumaticcraft/thermo_plant/ethanol_from_sugar', exothermic: true, fluid_inputAmount: 100, fluid_inputTag: 'pneumaticcraft:yeast_culture', item_inputTag: 'forge:seeds', speed: 0.5, temperature: { max_temp: 333, min_temp: 303 }, fluid_output: { amount: 50, fluid: 'gtceu:ethanol' } },
        { id: 'gregification:pneumaticcraft/thermo_plant/lubricant_from_biodiesel', exothermic: false, fluid_inputAmount: 1000, fluid_inputTag: 'forge:creosote', item_inputTag: 'forge:dusts/soapstone', temperature: { min_temp: 373 }, fluid_output: { amount: 1000, fluid: 'gtceu:lubricant' } },
        { id: 'gregification:pneumaticcraft/thermo_plant/lubricant_from_diesel', exothermic: false, fluid_inputAmount: 1000, fluid_inputTag: 'forge:creosote', item_inputTag: 'forge:dusts/talc', temperature: { min_temp: 373 }, fluid_output: { amount: 1000, fluid: 'gtceu:lubricant' } },
        { id: 'gregification:pneumaticcraft/thermo_plant/plastic_from_lpg', exothermic: false, fluid_inputAmount: 100, fluid_inputTag: 'forge:gt_cracked_lpg', item_inputTag: 'forge:dusts/chromium_trioxide', temperature: { min_temp: 373 }, fluid_output: { amount: 1296, fluid: 'gtceu:plastic' } },
        { id: 'gregification:pneumaticcraft/thermo_plant/upgrade_matrix', exothermic: false, fluid_inputAmount: 1000, fluid_inputTag: 'forge:lubricant', item_inputTag: 'forge:plates/lapis', item_output: { count: 1, item: 'pneumaticcraft:upgrade_matrix' }, pressure: 2, temperature: { min_temp: 273 } }
    ];
    pneumaticcraftThermoPlant.forEach(function (entry) {
        const recipe = {
            type: 'pneumaticcraft:thermo_plant',
            exothermic: entry.exothermic,
            fluid_input: {
                type: 'pneumaticcraft:fluid',
                amount: entry.fluid_inputAmount,
                tag: entry.fluid_inputTag
            },
            item_input: {
                tag: entry.item_inputTag
            },
            temperature: entry.temperature
        };
        if (entry.air_use_multiplier !== undefined) {
            recipe.air_use_multiplier = entry.air_use_multiplier;
        }
        if (entry.item_output !== undefined) {
            recipe.item_output = entry.item_output;
        }
        if (entry.pressure !== undefined) {
            recipe.pressure = entry.pressure;
        }
        if (entry.speed !== undefined) {
            recipe.speed = entry.speed;
        }
        if (entry.fluid_output !== undefined) {
            recipe.fluid_output = entry.fluid_output;
        }
        allthemods.custom(recipe).id(entry.id);
    });
})
