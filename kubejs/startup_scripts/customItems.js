// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

StartupEvents.registry('item', allthemods => {

    /*End Game Items
    42
    stabilized tesseract
    cosmic copendium
    cosmic research
    curse breaker
    greg star


    */

    allthemods.create('gtceu:meteor_catalyst')
        .displayName('Meteor Catalyst')
        .tooltip('A catalyst for calling down meteors.')

    allthemods.create('gtceu:bose_einstein_condensate')
        .displayName('Bose-Einstein Condensate')
        
    allthemods.create('gtceu:tesseract')
        .displayName('Tesseract')

    allthemods.create('gtceu:raw_model_neuron').displayName('Raw Model Neuron')

    allthemods.create('gtceu:cosmic_knowledge_fragment')
        .displayName('Cosmic Knowledge Fragment')

    allthemods.create('gtceu:cosmic_knowledge_compendium')
        .displayName('Cosmic Knowledge Compendium')

    allthemods.create('gtceu:forty_two')
        .displayName('42')

    allthemods.create('gtceu:technomancy_orb', 'blood_orb')
        .displayName('Technomancy Orb')
        .tier(6)
        .capacity(32000000)
        .fillRate(200)
        //.rarity('ie_masterwork')

    allthemods.create('gtceu:orb_of_the_ritual', 'blood_orb')
        .displayName('Orb of the Ritual')
        .tier(7)
        .capacity(120000000)
        .fillRate(750)

    allthemods.create('gtceu:beryllium_sphere')
        .displayName('Beryllium Sphere')
        //.rarity('ie_masterwork')
        
    
    allthemods.create('gtceu:agarwood')
        .displayName('Agarwood')
        //.rarity('ie_masterwork')

    allthemods.create('gtceu:camphor_incense')
        .displayName('Camphor Incense')
        //.rarity('ie_masterwork')
        
    allthemods.create('gtceu:solar_relic')
        .displayName('Solar Relic')
        //.rarity('ie_masterwork')

    allthemods.create('gtceu:perovskite_photovoltaic_cell')
        .displayName('Perovskite Photovoltaic Cell')
        //.rarity('ie_masterwork')

    allthemods.create('gtceu:sunnarium_core')
        .displayName('Sunnarium Core')
        //.rarity('ie_masterwork')

    allthemods.create('gtceu:lunarium_core')
        .displayName('Lunarium Core')
        .rarity('ie_masterwork')

    allthemods.create('gtceu:twilight_core')
        .displayName('Twilight Core')

    allthemods.create('gtceu:atomic_core')        
        .displayName('Atomic Core')
        //.rarity('ie_masterwork')

    allthemods.create('gtceu:stabilized_tesseract')
        .displayName('Stabilized Tesseract')

    allthemods.create('gtceu:curse_breaker')
        .displayName('Curse Breaker')

    allthemods.create('gtceu:blood_coated_blade')        
        .displayName('Blood Coated Blade')
        //.rarity('ie_masterwork')

    allthemods.create('gtceu:thermal_spark')        
        .displayName('Thermal Spark')
        //.rarity('ie_masterwork')

    allthemods.create('quantum_sentient_circuit')
        .texture('layer0', 'pneumaticcraft:item/printed_circuit_board')
        .texture('layer1', 'advanced_ae:item/quantum_storage_component')
        .color(1, 0x00FFFF)
        //.rarity('EPIC')
        .displayName('Quantum Sentient Circuit')
        .tooltip(Text.translate('item.kubejs.quantum_sentient_circuit.tooltip'))
        .glow(true);

    allthemods.create('entropy_manifold')
        .displayName('The Entropy Manifold')
        .glow(true)
        //.rarity('EPIC')
        .tooltip(Text.translate('item.kubejs.entropy_manifold.tooltip'))
        .parentModel('minecraft:item/generated')
        .texture('layer0', 'ironjetpacks:item/capacitor') // Updated ID here
        .color(0, 0xD455FF)
        .texture('layer1', 'evilcraft:item/corrupted_tear')

    /*event.create('mana_essence')
        .texture('minecraft:item/heart_of_the_sea')
        .color(0, 0x0099FF)
        .displayName('Mana Essence')        
        .glow(true)        
        .tooltip('§7A concentrated orb of pure magical energy.');
    */
    allthemods.create('gtceu:blank_slate_casing')
        .displayName('Blank Slate Casing')        

    allthemods.create('gtceu:crystallized_seed')
        .texture('minecraft:item/pumpkin_seeds')
        .color(0, 0xFFFFFF) // White
        .displayName('Crystallized Seed')
        .glow(true)

    allthemods.create('gtceu:empowered_seed')
        .texture('minecraft:item/pumpkin_seeds')
        .color(0, 0xFFA500) // Orange
        .displayName('Empowered Seed')
        .glow(true)

    const quarks = [
        { name: 'up', description: '§cFundamental positive charge constituent.', rarity: 'extra_red' },
        { name: 'down', description: '§9Fundamental negative charge constituent.', rarity: 'extra_blue' },
        { name: 'top', description: '§bMassive, extremely short-lived particle.', rarity: 'extra_dark_aqua' },
        { name: 'bottom', description: '§5Heavy, dense constituent.', rarity: 'COMMON' },
        { name: 'strange', description: '§dExotic particle with high stability decay.', rarity: 'extra_dark_purple' },
        { name: 'charm', description: '§eLuminous second-generation quark.', rarity: 'UNCOMMON' }
    ];

    allthemods.create('gtceu:polonium_beryllium_neutron_source')
        .displayName('Polonium Beryllium Neutron Emitter')
        //.rarity('ie_masterwork')
            
    allthemods.create('gtceu:americium_beryllium_neutron_source')
        .displayName('Americium Beryllium Neutron Emitter')
        //.rarity('ie_masterwork')

    allthemods.create('gtceu:californium_neutron_source')
        .displayName('Californium Neutron Emitter')
        //.rarity('ie_masterwork')

    allthemods.create('gtceu:preon')
        .displayName('Preon')
        //.rarity('ie_masterwork')
        
    allthemods.create('gtceu:betavoltaic_microcell')
        .displayName('Betavoltaic Microcell')
        //.rarity('ie_masterwork');

    allthemods.create('gtceu:dna')
        .displayName('DNA Strand')
        //.rarity('ie_masterwork')

    allthemods.create('gtceu:eldritch_cloth')
        .displayName('Eldritch Cloth')
        //.rarity('ie_masterwork')
        .glow(true);
    
    allthemods.create('gtceu:eldritch_spirit')
        .displayName('Eldritch Spirit')

    allthemods.create('gtceu:tachyon')
        .displayName('Tachyon')
        //.rarity('ie_masterwork')

    allthemods.create('gtceu:neutrino')
        .displayName('Neutrino')
        //.rarity('ie_masterwork')

    allthemods.create('gtceu:plutonic_quark')
        .displayName('Plutonic Quark')
        //.rarity('ie_masterwork')

    allthemods.create('gtceu:electron')
        .displayName('Electron')

    allthemods.create('gtceu:positron')
        .displayName('Positron')

    allthemods.create('gtceu:muon')
        .displayName('Muon')

    allthemods.create('gtceu:tau')
        .displayName('Tau')

    allthemods.create('gtceu:photon')
        .displayName('Photon')

    allthemods.create('gtceu:gluon')
        .displayName('Gluon')

    allthemods.create('gtceu:w_boson')
        .displayName('W Boson')

    allthemods.create('gtceu:z_boson')
        .displayName('Z Boson')

    allthemods.create('gtceu:graviton')
        .displayName('Graviton')

    allthemods.create('gtceu:higgs_boson')
        .displayName('Higgs Boson')

    allthemods.create('gtceu:proton')
        .displayName('Proton')

    allthemods.create('gtceu:neutron')
        .displayName('Neutron')

    allthemods.create('gtceu:stellar_harpoon')
        .displayName('Stellar Harpoon')

    allthemods.create('gtceu:void_sample')
        .displayName('Void Sample')

    allthemods.create('gtceu:bottled_nothing')
        .displayName('Bottled Nothing')

    allthemods.create('gtceu:white_dwarf_crust')
        .displayName('White Dwarf Crust')

    allthemods.create('gtceu:amorphous_nullsteel_ingot')
        .displayName('Amorphous Nullsteel Ingot')

    allthemods.create('gtceu:nether_star_singularity')
        .displayName('Collapsed Nether Star Singularity')

    allthemods.create('gtceu:quark_star_singularity')
        .displayName('Quark Star Singularity')

    allthemods.create('gtceu:superheavy_singularity')
        .displayName('Superheavy Singularity')

    allthemods.create('gtceu:stable_singularity')
        .displayName('Stable Singularity')

    allthemods.create('gtceu:raw_ergolith_slab')
        .displayName('Raw Ergolith Slab')

    allthemods.create('gtceu:fired_ergolith_slab')
        .displayName('Fired Ergolith Slab')

    allthemods.create('gtceu:burning_ergolith_slab')
        .displayName('Burning Ergolith Slab')

    allthemods.create('gtceu:neutron_star_fragment')
        .displayName('Neutron Star Fragment')

    allthemods.create('gtceu:bare_unbinilium_nucleus')
        .displayName('Bare Unbinilium Nucleus')

    allthemods.create('gtceu:bare_unbihexium_nucleus')
        .displayName('Bare Unbihexium Nucleus')

    allthemods.create('gtceu:bare_unhexquadium_nucleus')
        .displayName('Bare Unhexquadium Nucleus')

    allthemods.create('gtceu:foreign_shard')
        .displayName('Foreign Shard')

    allthemods.create('gtceu:muon_neutrino')
        .displayName('Muon Neutrino')

    allthemods.create('gtceu:tau_neutrino')
        .displayName('Tau Neutrino')

    allthemods.create('gtceu:quark_knot')
        .displayName('Quark Knot')

    allthemods.create('gtceu:lepton_knot')
        .displayName('Lepton Knot')

    allthemods.create('gtceu:force_knot')
        .displayName('Force Knot')

    allthemods.create('gtceu:cosmic_seed')
        .displayName('Cosmic Seed')

    allthemods.create('gtceu:newborn_universe')
        .displayName('Newborn Universe')

    allthemods.create('gtceu:everglass_boule')
        .displayName('Everglass Boule')

    allthemods.create('gtceu:dysprosium_titanate_boule')
        .displayName('Dysprosium Titanate Boule')

    allthemods.create('gtceu:monopole_crystal')
        .displayName('Monopole Crystal')

    allthemods.create('gtceu:worn_nanites')
        .displayName('Worn Nanites')

    allthemods.create('gtceu:will_assembly')
        .displayName('Will Assembly')

    allthemods.create('gtceu:ascended_star')
        .displayName('Ascended Star')

    allthemods.create('gtceu:ascended_star_singularity')
        .displayName('Ascended Star Singularity')

    allthemods.create('gtceu:neutron_drip')
        .displayName('Neutron Drip')

    allthemods.create('gtceu:neutron_filament')
        .displayName('Neutron Filament')

    allthemods.create('gtceu:neutron_sheet')
        .displayName('Neutron Sheet')

    allthemods.create('gtceu:strangelet')
        .displayName('Strangelet')

    allthemods.create('gtceu:superheavy_ash')
        .displayName('Superheavy Ash')

    allthemods.create('gtceu:infinity_shard')
        .displayName('Infinity Shard')

    allthemods.create('gtceu:finite_infinity')
        .displayName('Finite Infinity')

    allthemods.create('gtceu:star_gate_assembly')
        .displayName('Star Gate Assembly')

    allthemods.create('gtceu:antiproton')
        .displayName('Antiproton')

    allthemods.create('gtceu:bacteria_gene_sample')
        .displayName('Gene Sample (Bacteria)')
        //.texture('gendustry:item/gene_sample'); // reuse visual only - confirm real path

    quarks.forEach(quark => {
        allthemods.create(`gtceu:${quark.name}_quark`)
            .displayName(`${quark.name.charAt(0).toUpperCase() + quark.name.slice(1)} Quark`)
            //.rarity(quark.rarity)
        //.glow(true)
    })

    const elements = [
        { name: 'fire', description: '§cThe essence of flame and heat.', rarity: 'extra_red' },
        { name: 'water', description: '§9The essence of fluidity and life.', rarity: 'extra_blue' },
        { name: 'earth', description: '§aThe essence of stability and growth.', rarity: 'extra_green' },
        { name: 'air', description: '§fThe essence of freedom and movement.', rarity: 'COMMON' },
        { name: 'blank', description: '§7The essence of nothingness.', rarity: 'ie_masterwork' }
    ]
    elements.forEach(element => {
        allthemods.create(`gtceu:element_${element.name}`)
            .displayName(`${element.name.charAt(0).toUpperCase() + element.name.slice(1)} Element`)
            //.rarity(element.rarity)
        //.glow(true)
    });

    allthemods.create('gtceu:tier_1_rocket_schematic')
        .displayName('Tier 1 Rocket Schematic')
        .texture('minecraft:item/paper')
        .color(0, 0x3FA9A0)
        //.rarity('COMMON')



    allthemods.create('gtceu:tier_2_rocket_schematic')
        .displayName('Tier 2 Rocket Schematic')
        .texture('minecraft:item/paper')
        .color(0, 0xC1502E)
        //.rarity('UNCOMMON')

    allthemods.create('gtceu:tier_3_rocket_schematic')
        .displayName('Tier 3 Rocket Schematic')
        .texture('minecraft:item/paper')
        .color(0, 0x8B2E2E)
        //.rarity('RARE')

    allthemods.create('gtceu:tier_4_rocket_schematic')
        .displayName('Tier 4 Rocket Schematic')
        .texture('minecraft:item/paper')
        .color(0, 0xA8E6C8)
        //.rarity('SUPREME')

    allthemods.create('gtceu:thorium_single')
        .displayName('Single Thorium Fuel Cell')
        //.rarity('RARE')

    allthemods.create('gtceu:thorium_double')
        .displayName('Double Thorium Fuel Cell')
        //.rarity('RARE')

    allthemods.create('gtceu:thorium_quad')
        .displayName('Quad Thorium Fuel Cell')
        //.rarity('RARE')

    allthemods.create('gtceu:thorium_berkelium_single')
        .displayName('Single Thorium Berkelium Fuel Cell')
        //.rarity('RARE')

    allthemods.create('gtceu:thorium_berkelium_double')
        .displayName('Double Thorium Berkelium Fuel Cell')
        .rarity('RARE')

    allthemods.create('gtceu:thorium_berkelium_quad')
        .displayName('Quad Thorium Berkelium Fuel Cell')
        //.rarity('RARE')

    allthemods.create('gtceu:samarium_cobalt_magnetic_rotor')
        .displayName('Samarium Cobalt Magnetic Rotor')

    allthemods.create('gtceu:depleted_single_thorium')
        .displayName('Single Depleted Thorium Fuel Cell')
        //.rarity('RARE')

    allthemods.create('gtceu:depleted_double_thorium')
        .displayName('Double Depleted Thorium Fuel Cell')
        //.rarity('RARE')

    allthemods.create('gtceu:depleted_quad_thorium')
        .displayName('Quad Depleted Thorium Fuel Cell')
        //.rarity('RARE')

     allthemods.create('gtceu:depleted_single_thorium_berkelium')
        .displayName('Single Depleted Thorium Berkelium Fuel Cell')
        //.rarity('RARE')

    allthemods.create('gtceu:depleted_double_thorium_berkelium')
        .displayName('Double Depleted Thorium Berkelium Fuel Cell')
        //.rarity('RARE')

    allthemods.create('gtceu:depleted_quad_thorium_berkelium')
        .displayName('Quad Depleted Thorium Berkelium Fuel Cell')
        //.rarity('RARE')

    allthemods.create('gtceu:mox_fuel_rod')
        .displayName('MOX Fuel Rod')

    allthemods.create('gtceu:depleted_mox_fuel_rod')
        .displayName('Depleted MOX Fuel Rod')

    allthemods.create('gtceu:promethium_mox_fuel_rod')
        .displayName('Promethium MOX Fuel Rod')

    allthemods.create('gtceu:carbon_14_diamond')
        .displayName('Carbon-14 Diamond')

    allthemods.create('gtceu:superalloy_boule')
        .displayName('Single-Crystal Superalloy Boule')

    allthemods.create('gtceu:single_crystal_blade')
        .displayName('Single-Crystal Blade')

    allthemods.create('gtceu:barium_titanate_capacitor')
        .displayName('Barium Titanate Capacitor')

})


ItemEvents.modification(allthemods => {
    
    allthemods.modify('occultism:soul_gem', item => {
        item.maxStackSize = 4;        
    });

    allthemods.modify('forestry:bee_drone_ge', item => {
        item.burnTime = 800
    })
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
