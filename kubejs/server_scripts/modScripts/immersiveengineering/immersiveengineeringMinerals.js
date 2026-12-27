// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:overworld'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 0.4, output: { item: 'gtceu:raw_goethite' } },
            { chance: 0.3, output: { item: 'gtceu:raw_hematite' } },
            {
                chance: 0.2,
                output: { item: 'gtceu:raw_yellow_limonite' }
            },
            { chance: 0.1, output: { item: 'gtceu:raw_malachite' } }
        ],
        spoils: [
            {
                chance: 0.5,
                output: { item: 'minecraft:cobblestone' }
            },
            { chance: 0.3, output: { item: 'minecraft:gravel' } },
            {
                chance: 0.2,
                output: { item: 'minecraft:cobbled_deepslate' }
            }
        ]
    }).id('gregification:immersiveengineering/mineral/iron');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:overworld'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 0.5, output: { item: 'minecraft:raw_iron' } },
            { chance: 0.3, output: { item: 'minecraft:raw_copper' } },
            { chance: 0.2, output: { item: 'gtceu:raw_pyrite' } }
        ],
        spoils: [
            {
                chance: 0.5,
                output: { item: 'minecraft:cobblestone' }
            },
            { chance: 0.3, output: { item: 'minecraft:gravel' } },
            {
                chance: 0.2,
                output: { item: 'minecraft:cobbled_deepslate' }
            }
        ]
    }).id('gregification:immersiveengineering/mineral/copper');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:overworld'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 0.5, output: { item: 'gtceu:raw_magnetite' } },
            {
                chance: 0.3,
                output: { item: 'gtceu:raw_vanadium_magnetite' }
            },
            { chance: 0.2, output: { item: 'minecraft:raw_gold' } }
        ],
        spoils: [
            {
                chance: 0.5,
                output: { item: 'minecraft:cobblestone' }
            },
            { chance: 0.3, output: { item: 'minecraft:gravel' } },
            {
                chance: 0.2,
                output: { item: 'minecraft:cobbled_deepslate' }
            }
        ]
    }).id('gregification:immersiveengineering/mineral/magnetite');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:overworld'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            {
                chance: 0.6,
                output: { item: 'gtceu:raw_cassiterite' }
            },
            { chance: 0.4, output: { item: 'alltheores:raw_tin' } }
        ],
        spoils: [
            {
                chance: 0.5,
                output: { item: 'minecraft:cobblestone' }
            },
            { chance: 0.3, output: { item: 'minecraft:gravel' } },
            {
                chance: 0.2,
                output: { item: 'minecraft:cobbled_deepslate' }
            }
        ]
    }).id('gregification:immersiveengineering/mineral/cassiterite');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:overworld'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            {
                chance: 0.4,
                output: { item: 'gtceu:raw_cassiterite_sand' }
            },
            {
                chance: 0.3,
                output: { item: 'gtceu:raw_garnet_sand' }
            },
            { chance: 0.2, output: { item: 'gtceu:raw_diatomite' } },
            { chance: 0.1, output: { item: 'gtceu:raw_asbestos' } }
        ],
        spoils: [
            {
                chance: 0.5,
                output: { item: 'minecraft:cobblestone' }
            },
            { chance: 0.3, output: { item: 'minecraft:gravel' } },
            {
                chance: 0.2,
                output: { item: 'minecraft:cobbled_deepslate' }
            }
        ]
    }).id('gregification:immersiveengineering/mineral/garnet_and_tin');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:overworld'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            {
                chance: 0.5,
                output: { item: 'gtceu:raw_chalcopyrite' }
            },
            { chance: 0.3, output: { item: 'gtceu:raw_zeolite' } },
            { chance: 0.2, output: { item: 'gtceu:raw_realgar' } }
        ],
        spoils: [
            {
                chance: 0.5,
                output: { item: 'minecraft:cobblestone' }
            },
            { chance: 0.3, output: { item: 'minecraft:gravel' } },
            {
                chance: 0.2,
                output: { item: 'minecraft:cobbled_deepslate' }
            }
        ]
    }).id('gregification:immersiveengineering/mineral/copper_and_tin');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:overworld'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 0.5, output: { item: 'gtceu:raw_galena' } },
            { chance: 0.3, output: { item: 'alltheores:raw_lead' } },
            {
                chance: 0.2,
                output: { item: 'alltheores:raw_silver' }
            }
        ],
        spoils: [
            {
                chance: 0.5,
                output: { item: 'minecraft:cobblestone' }
            },
            { chance: 0.3, output: { item: 'minecraft:gravel' } },
            {
                chance: 0.2,
                output: { item: 'minecraft:cobbled_deepslate' }
            }
        ]
    }).id('gregification:immersiveengineering/mineral/galena');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:overworld'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 0.5, output: { item: 'gtceu:raw_cobaltite' } },
            { chance: 0.3, output: { item: 'gtceu:raw_garnierite' } },
            {
                chance: 0.2,
                output: { item: 'alltheores:raw_nickel' }
            }
        ],
        spoils: [
            {
                chance: 0.5,
                output: { item: 'minecraft:cobblestone' }
            },
            { chance: 0.3, output: { item: 'minecraft:gravel' } },
            {
                chance: 0.2,
                output: { item: 'minecraft:cobbled_deepslate' }
            }
        ]
    }).id('gregification:immersiveengineering/mineral/nickel');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:overworld'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            {
                chance: 0.4,
                output: { item: 'gtceu:raw_pentlandite' }
            },
            {
                chance: 0.3,
                output: { item: 'gtceu:raw_glauconite_sand' }
            },
            { chance: 0.2, output: { item: 'gtceu:raw_soapstone' } },
            { chance: 0.1, output: { item: 'gtceu:raw_talc' } }
        ],
        spoils: [
            {
                chance: 0.5,
                output: { item: 'minecraft:cobblestone' }
            },
            { chance: 0.3, output: { item: 'minecraft:gravel' } },
            {
                chance: 0.2,
                output: { item: 'minecraft:cobbled_deepslate' }
            }
        ]
    }).id('gregification:immersiveengineering/mineral/lubricant');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:overworld'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 0.4, output: { item: 'gtceu:raw_amethyst' } },
            { chance: 0.3, output: { item: 'gtceu:raw_opal' } },
            { chance: 0.2, output: { item: 'gtceu:raw_red_garnet' } },
            {
                chance: 0.1,
                output: { item: 'gtceu:raw_yellow_garnet' }
            }
        ],
        spoils: [
            {
                chance: 0.5,
                output: { item: 'minecraft:cobblestone' }
            },
            { chance: 0.3, output: { item: 'minecraft:gravel' } },
            {
                chance: 0.2,
                output: { item: 'minecraft:cobbled_deepslate' }
            }
        ]
    }).id('gregification:immersiveengineering/mineral/garnet');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:overworld'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            {
                chance: 0.4,
                output: { item: 'gtceu:raw_green_sapphire' }
            },
            { chance: 0.3, output: { item: 'gtceu:raw_sapphire' } },
            { chance: 0.2, output: { item: 'gtceu:raw_almandine' } },
            { chance: 0.1, output: { item: 'gtceu:raw_pyrope' } }
        ],
        spoils: [
            {
                chance: 0.5,
                output: { item: 'minecraft:cobblestone' }
            },
            { chance: 0.3, output: { item: 'minecraft:gravel' } },
            {
                chance: 0.2,
                output: { item: 'minecraft:cobbled_deepslate' }
            }
        ]
    }).id('gregification:immersiveengineering/mineral/sapphire');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:overworld'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 0.6, output: { item: 'gtceu:raw_ruby' } },
            { chance: 0.4, output: { item: 'gtceu:raw_cinnabar' } }
        ],
        spoils: [
            {
                chance: 0.5,
                output: { item: 'minecraft:cobblestone' }
            },
            { chance: 0.3, output: { item: 'minecraft:gravel' } },
            {
                chance: 0.2,
                output: { item: 'minecraft:cobbled_deepslate' }
            }
        ]
    }).id('gregification:immersiveengineering/mineral/ruby_and_cinnabar');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:overworld'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 0.4, output: { item: 'gtceu:raw_grossular' } },
            {
                chance: 0.3,
                output: { item: 'gtceu:raw_spessartine' }
            },
            { chance: 0.2, output: { item: 'gtceu:raw_pyrolusite' } },
            { chance: 0.1, output: { item: 'gtceu:raw_tantalite' } }
        ],
        spoils: [
            {
                chance: 0.5,
                output: { item: 'minecraft:cobblestone' }
            },
            { chance: 0.3, output: { item: 'minecraft:gravel' } },
            {
                chance: 0.2,
                output: { item: 'minecraft:cobbled_deepslate' }
            }
        ]
    }).id('gregification:immersiveengineering/mineral/manganese');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:overworld'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            {
                chance: 0.4,
                output: { item: 'gtceu:raw_basaltic_mineral_sand' }
            },
            {
                chance: 0.3,
                output: { item: 'gtceu:raw_fullers_earth' }
            },
            {
                chance: 0.2,
                output: { item: 'gtceu:raw_granitic_mineral_sand' }
            },
            { chance: 0.1, output: { item: 'gtceu:raw_gypsum' } }
        ],
        spoils: [
            {
                chance: 0.5,
                output: { item: 'minecraft:cobblestone' }
            },
            { chance: 0.3, output: { item: 'minecraft:gravel' } },
            {
                chance: 0.2,
                output: { item: 'minecraft:cobbled_deepslate' }
            }
        ]
    }).id('gregification:immersiveengineering/mineral/mineral_sand');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:overworld'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 0.5, output: { item: 'gtceu:raw_bentonite' } },
            { chance: 0.3, output: { item: 'gtceu:raw_magnesite' } },
            { chance: 0.2, output: { item: 'gtceu:raw_olivine' } }
        ],
        spoils: [
            {
                chance: 0.5,
                output: { item: 'minecraft:cobblestone' }
            },
            { chance: 0.3, output: { item: 'minecraft:gravel' } },
            {
                chance: 0.2,
                output: { item: 'minecraft:cobbled_deepslate' }
            }
        ]
    }).id('gregification:immersiveengineering/mineral/olivine');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:overworld'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 0.4, output: { item: 'gtceu:raw_kyanite' } },
            { chance: 0.3, output: { item: 'gtceu:raw_mica' } },
            { chance: 0.2, output: { item: 'gtceu:raw_pollucite' } },
            { chance: 0.1, output: { item: 'gtceu:raw_bauxite' } }
        ],
        spoils: [
            {
                chance: 0.5,
                output: { item: 'minecraft:cobblestone' }
            },
            { chance: 0.3, output: { item: 'minecraft:gravel' } },
            {
                chance: 0.2,
                output: { item: 'minecraft:cobbled_deepslate' }
            }
        ]
    }).id('gregification:immersiveengineering/mineral/mica');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:overworld'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 0.4, output: { item: 'gtceu:raw_lepidolite' } },
            { chance: 0.3, output: { item: 'gtceu:raw_spodumene' } },
            { chance: 0.2, output: { item: 'gtceu:raw_rock_salt' } },
            { chance: 0.1, output: { item: 'gtceu:raw_salt' } }
        ],
        spoils: [
            {
                chance: 0.5,
                output: { item: 'minecraft:cobblestone' }
            },
            { chance: 0.3, output: { item: 'minecraft:gravel' } },
            {
                chance: 0.2,
                output: { item: 'minecraft:cobbled_deepslate' }
            }
        ]
    }).id('gregification:immersiveengineering/mineral/salts');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:overworld'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 0.5, output: { item: 'gtceu:raw_apatite' } },
            {
                chance: 0.3,
                output: { item: 'gtceu:raw_tricalcium_phosphate' }
            },
            { chance: 0.2, output: { item: 'gtceu:raw_pyrochlore' } }
        ],
        spoils: [
            {
                chance: 0.5,
                output: { item: 'minecraft:cobblestone' }
            },
            { chance: 0.3, output: { item: 'minecraft:gravel' } },
            {
                chance: 0.2,
                output: { item: 'minecraft:cobbled_deepslate' }
            }
        ]
    }).id('gregification:immersiveengineering/mineral/apatite');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:overworld'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 0.5, output: { item: 'gtceu:raw_calcite' } },
            { chance: 0.3, output: { item: 'gtceu:raw_lazurite' } },
            { chance: 0.2, output: { item: 'gtceu:raw_sodalite' } }
        ],
        spoils: [
            {
                chance: 0.5,
                output: { item: 'minecraft:cobblestone' }
            },
            { chance: 0.3, output: { item: 'minecraft:gravel' } },
            {
                chance: 0.2,
                output: { item: 'minecraft:cobbled_deepslate' }
            }
        ]
    }).id('gregification:immersiveengineering/mineral/lazurite');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:overworld'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 1.0, output: { item: 'gtceu:raw_coal' } }
        ],
        spoils: [
            {
                chance: 0.5,
                output: { item: 'minecraft:cobblestone' }
            },
            { chance: 0.3, output: { item: 'minecraft:gravel' } },
            {
                chance: 0.2,
                output: { item: 'minecraft:cobbled_deepslate' }
            }
        ]
    }).id('gregification:immersiveengineering/mineral/coal');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:overworld'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 1.0, output: { item: 'gtceu:raw_graphite' } }
        ],
        spoils: [
            {
                chance: 0.5,
                output: { item: 'minecraft:cobblestone' }
            },
            { chance: 0.3, output: { item: 'minecraft:gravel' } },
            {
                chance: 0.2,
                output: { item: 'minecraft:cobbled_deepslate' }
            }
        ]
    }).id('gregification:immersiveengineering/mineral/graphite');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:overworld'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 1.0, output: { item: 'gtceu:raw_oilsands' } }
        ],
        spoils: [
            {
                chance: 0.5,
                output: { item: 'minecraft:cobblestone' }
            },
            { chance: 0.3, output: { item: 'minecraft:gravel' } },
            {
                chance: 0.2,
                output: { item: 'minecraft:cobbled_deepslate' }
            }
        ]
    }).id('gregification:immersiveengineering/mineral/oilsands');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:overworld'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 0.5, output: { item: 'thermal:niter' } },
            { chance: 0.3, output: { item: 'gtceu:raw_sulfur' } },
            {
                chance: 0.2,
                output: { item: 'alltheores:raw_uranium' }
            }
        ],
        spoils: [
            {
                chance: 0.5,
                output: { item: 'minecraft:cobblestone' }
            },
            { chance: 0.3, output: { item: 'minecraft:gravel' } },
            {
                chance: 0.2,
                output: { item: 'minecraft:cobbled_deepslate' }
            }
        ]
    }).id('gregification:immersiveengineering/mineral/niter_and_uranium');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:overworld'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 1.0, output: { item: 'alltheores:raw_zinc' } }
        ],
        spoils: [
            {
                chance: 0.5,
                output: { item: 'minecraft:cobblestone' }
            },
            { chance: 0.3, output: { item: 'minecraft:gravel' } },
            {
                chance: 0.2,
                output: { item: 'minecraft:cobbled_deepslate' }
            }
        ]
    }).id('gregification:immersiveengineering/mineral/zinc');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:overworld'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 0.6, output: { item: 'gtceu:raw_dolomite' } },
            { chance: 0.4, output: { item: 'gtceu:raw_fluorite' } }
        ],
        spoils: [
            {
                chance: 0.5,
                output: { item: 'minecraft:cobblestone' }
            },
            { chance: 0.3, output: { item: 'minecraft:gravel' } },
            {
                chance: 0.2,
                output: { item: 'minecraft:cobbled_deepslate' }
            }
        ]
    }).id('gregification:immersiveengineering/mineral/dolomite_and_fluorite');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:overworld'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 1.0, output: { item: 'gtceu:raw_trona' } }
        ],
        spoils: [
            {
                chance: 0.5,
                output: { item: 'minecraft:cobblestone' }
            },
            { chance: 0.3, output: { item: 'minecraft:gravel' } },
            {
                chance: 0.2,
                output: { item: 'minecraft:cobbled_deepslate' }
            }
        ]
    }).id('gregification:immersiveengineering/mineral/trona');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:the_nether'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 0.4, output: { item: 'gtceu:raw_bornite' } },
            { chance: 0.3, output: { item: 'gtceu:raw_chalcocite' } },
            { chance: 0.2, output: { item: 'gtceu:raw_blue_topaz' } },
            { chance: 0.1, output: { item: 'gtceu:raw_topaz' } }
        ],
        spoils: [
            { chance: 0.5, output: { item: 'minecraft:netherrack' } },
            { chance: 0.3, output: { item: 'minecraft:blackstone' } },
            { chance: 0.2, output: { item: 'minecraft:basalt' } }
        ]
    }).id('gregification:immersiveengineering/mineral/topaz');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:the_nether'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 1.0, output: { item: 'gtceu:raw_sphalerite' } }
        ],
        spoils: [
            { chance: 0.5, output: { item: 'minecraft:netherrack' } },
            { chance: 0.3, output: { item: 'minecraft:blackstone' } },
            { chance: 0.2, output: { item: 'minecraft:basalt' } }
        ]
    }).id('gregification:immersiveengineering/mineral/sulfur');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:the_nether'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 0.6, output: { item: 'gtceu:raw_stibnite' } },
            {
                chance: 0.4,
                output: { item: 'gtceu:raw_tetrahedrite' }
            }
        ],
        spoils: [
            { chance: 0.5, output: { item: 'minecraft:netherrack' } },
            { chance: 0.3, output: { item: 'minecraft:blackstone' } },
            { chance: 0.2, output: { item: 'minecraft:basalt' } }
        ]
    }).id('gregification:immersiveengineering/mineral/tetrahedrite');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:the_nether'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            {
                chance: 0.4,
                output: { item: 'gtceu:raw_molybdenite' }
            },
            { chance: 0.3, output: { item: 'gtceu:raw_molybdenum' } },
            { chance: 0.2, output: { item: 'gtceu:raw_powellite' } },
            { chance: 0.1, output: { item: 'gtceu:raw_wulfenite' } }
        ],
        spoils: [
            { chance: 0.5, output: { item: 'minecraft:netherrack' } },
            { chance: 0.3, output: { item: 'minecraft:blackstone' } },
            { chance: 0.2, output: { item: 'minecraft:basalt' } }
        ]
    }).id('gregification:immersiveengineering/mineral/molybdenum');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:the_nether'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 0.6, output: { item: 'gtceu:raw_alunite' } },
            {
                chance: 0.4,
                output: { item: 'gtceu:raw_electrotine' }
            }
        ],
        spoils: [
            { chance: 0.5, output: { item: 'minecraft:netherrack' } },
            { chance: 0.3, output: { item: 'minecraft:blackstone' } },
            { chance: 0.2, output: { item: 'minecraft:basalt' } }
        ]
    }).id('gregification:immersiveengineering/mineral/saltpeter');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:the_nether'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 0.5, output: { item: 'gtceu:raw_barite' } },
            {
                chance: 0.3,
                output: { item: 'gtceu:raw_certus_quartz' }
            },
            { chance: 0.2, output: { item: 'gtceu:raw_quartzite' } }
        ],
        spoils: [
            { chance: 0.5, output: { item: 'minecraft:netherrack' } },
            { chance: 0.3, output: { item: 'minecraft:blackstone' } },
            { chance: 0.2, output: { item: 'minecraft:basalt' } }
        ]
    }).id('gregification:immersiveengineering/mineral/certus_quartz');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:the_nether'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 0.6, output: { item: 'gtceu:raw_beryllium' } },
            { chance: 0.4, output: { item: 'gtceu:raw_thorium' } }
        ],
        spoils: [
            { chance: 0.5, output: { item: 'minecraft:netherrack' } },
            { chance: 0.3, output: { item: 'minecraft:blackstone' } },
            { chance: 0.2, output: { item: 'minecraft:basalt' } }
        ]
    }).id('gregification:immersiveengineering/mineral/beryllium');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:the_nether'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 1.0, output: { item: 'gtceu:raw_neodymium' } }
        ],
        spoils: [
            { chance: 0.5, output: { item: 'minecraft:netherrack' } },
            { chance: 0.3, output: { item: 'minecraft:blackstone' } },
            { chance: 0.2, output: { item: 'minecraft:basalt' } }
        ]
    }).id('gregification:immersiveengineering/mineral/neodymium');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:the_nether'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            {
                chance: 1.0,
                output: { item: 'gtceu:raw_nether_quartz' }
            }
        ],
        spoils: [
            { chance: 0.5, output: { item: 'minecraft:netherrack' } },
            { chance: 0.3, output: { item: 'minecraft:blackstone' } },
            { chance: 0.2, output: { item: 'minecraft:basalt' } }
        ]
    }).id('gregification:immersiveengineering/mineral/nether_quartz');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:the_nether'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 1.0, output: { item: 'gtceu:raw_lapis' } }
        ],
        spoils: [
            { chance: 0.5, output: { item: 'minecraft:netherrack' } },
            { chance: 0.3, output: { item: 'minecraft:blackstone' } },
            { chance: 0.2, output: { item: 'minecraft:basalt' } }
        ]
    }).id('gregification:immersiveengineering/mineral/lapis');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:the_nether'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 1.0, output: { item: 'gtceu:raw_redstone' } }
        ],
        spoils: [
            { chance: 0.5, output: { item: 'minecraft:netherrack' } },
            { chance: 0.3, output: { item: 'minecraft:blackstone' } },
            { chance: 0.2, output: { item: 'minecraft:basalt' } }
        ]
    }).id('gregification:immersiveengineering/mineral/redstone');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:the_end'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            {
                chance: 0.6,
                output: { item: 'alltheores:raw_aluminum' }
            },
            { chance: 0.4, output: { item: 'gtceu:raw_ilmenite' } }
        ],
        spoils: [
            { chance: 1.0, output: { item: 'minecraft:end_stone' } }
        ]
    }).id('gregification:immersiveengineering/mineral/ilmenite');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:the_end'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 1.0, output: { item: 'gtceu:raw_chromite' } }
        ],
        spoils: [
            { chance: 1.0, output: { item: 'minecraft:end_stone' } }
        ]
    }).id('gregification:immersiveengineering/mineral/chromite');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:the_end'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 0.5, output: { item: 'gtceu:raw_lithium' } },
            { chance: 0.3, output: { item: 'gtceu:raw_scheelite' } },
            { chance: 0.2, output: { item: 'gtceu:raw_tungstate' } }
        ],
        spoils: [
            { chance: 1.0, output: { item: 'minecraft:end_stone' } }
        ]
    }).id('gregification:immersiveengineering/mineral/scheelite');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:the_end'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 0.5, output: { item: 'gtceu:raw_cooperite' } },
            { chance: 0.3, output: { item: 'gtceu:raw_palladium' } },
            {
                chance: 0.2,
                output: { item: 'alltheores:raw_platinum' }
            }
        ],
        spoils: [
            { chance: 1.0, output: { item: 'minecraft:end_stone' } }
        ]
    }).id('gregification:immersiveengineering/mineral/sheldonite');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:the_end'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            {
                chance: 0.6,
                output: { item: 'gtceu:raw_pitchblende' }
            },
            { chance: 0.4, output: { item: 'gtceu:raw_uraninite' } }
        ],
        spoils: [
            { chance: 1.0, output: { item: 'minecraft:end_stone' } }
        ]
    }).id('gregification:immersiveengineering/mineral/pitchblende');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:the_end'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 1.0, output: { item: 'gtceu:raw_diamond' } }
        ],
        spoils: [
            { chance: 1.0, output: { item: 'minecraft:end_stone' } }
        ]
    }).id('gregification:immersiveengineering/mineral/diamond');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:the_end'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 1.0, output: { item: 'gtceu:raw_emerald' } }
        ],
        spoils: [
            { chance: 1.0, output: { item: 'minecraft:end_stone' } }
        ]
    }).id('gregification:immersiveengineering/mineral/emerald');

    allthemods.custom({
        type: 'immersiveengineering:mineral_mix',
        dimensions: ['minecraft:the_end'],
        weight: 20,
        fail_chance: 0.05,
        ores: [
            { chance: 0.6, output: { item: 'gtceu:raw_bastnasite' } },
            { chance: 0.4, output: { item: 'gtceu:raw_monazite' } }
        ],
        spoils: [
            { chance: 1.0, output: { item: 'minecraft:end_stone' } }
        ]
    }).id('gregification:immersiveengineering/mineral/rare_earth');
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
