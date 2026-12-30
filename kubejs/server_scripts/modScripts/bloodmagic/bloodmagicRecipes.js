// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

const runePairs = [
    ['speed', 'speed'],
    ['sacrifice', 'sac'],
    ['selfsacrifice', 'self_sac'],
    ['dislocation', 'displacement'],
    ['altarcapacity', 'capacity'],
    ['bettercapacity', 'aug_capacity'],
    ['orbcapacity', 'orb'],
    ['acceleration', 'acceleration'],
    ['charging', 'charging']
];
const basicPairs = [
    ['speed', 'speed'],
    ['sacrifice', 'sacrifice'],
    ['selfsacrifice', 'self_sacrifice'],
    ['dislocation', 'displacement'],
    ['altarcapacity', 'capacity'],
    ['orbcapacity', 'orb'],
    ['acceleration', 'acceleration'],
    ['charging', 'charging'],
    ['bettercapacity', 'aug_capacity']
];

ServerEvents.recipes(allthemods => {

    allthemods.shaped('bloodmagic:altar', [
        'RBR',
        'PGP',
        'PBP'
    ], {
        P: '#forge:plates/umbral_steel',
        B: 'pneumaticcraft:compressed_bricks',
        G: '#forge:plates/gold',
        R: 'create:polished_rose_quartz'

    }).id('gregification:blood_altar');

    allthemods.shaped('gtceu:rune_casing', [
        'NCN',
        'CTC',
        'NCN'
    ], {
        N: '#forge:plates/manasteel',
        C: 'pneumaticcraft:compressed_stone',
        T: 'bloodmagic:blankslate'
    }).id('gtceu:rune_casing');

    allthemods.shaped('bloodmagic:blankrune', [
        'NCN',
        'BTB',
        'NCN'
    ], {
        B: '#forge:plates/gold',
        C: 'elementalcraft:contained_crystal',
        N: '#forge:plates/compressed_iron',
        T: 'gtceu:rune_casing'
    }).id('gtceu:blank_rune');


    runePairs.forEach(([rName, rID]) => {

        allthemods.shaped(`bloodmagic:${rName}rune2`, [
            'NPN',
            'CTC',
            'NBN'
        ], {
            N: 'minecraft:netherite_scrap',
            P: 'bloodmagic:hellforgedparts',
            B: 'bloodmagic:etherealslate',
            T: 'gtceu:reinforced_rune_casing',
            C: `bloodmagic:${rName}rune`
        }).id(`bloodmagic:blood_rune_${rID}_2`);
    });
    // Rune casing 
    const bloodAltar = (input, output, altarTier, syphon, consumption, drain) => {
        allthemods.custom({
            "type": "bloodmagic:altar",
            "input": { "item": input },
            "output": { "item": output },
            "upgradeLevel": altarTier,
            "altarSyphon": syphon,
            "consumptionRate": consumption,
            "drainRate": drain
        }).id(`allthemods:bloodmagic/altar/${output.replace(':', '_')}`);
    };
    const addAssembler = (itemsIn, fluidIn, itemsOut, eu, duration, program, rID) => {

        const outputID = rID ? rID : itemsOut.replace(/[^a-z0-9]/gi, '_');
        let recipe = allthemods.recipes.gtceu.assembler(`gregification:assembler/${outputID}`)
            .itemInputs(itemsIn)
            .itemOutputs(itemsOut)
            .duration(duration)
            .EUt(eu);
        if (fluidIn) {
            recipe.inputFluids(fluidIn);
        }
        if (program) {
            recipe.circuit(program);
        }
    };


    basicPairs.forEach(([rName, rID], index) => {

        addAssembler(
            ['bloodmagic:blankrune', 'botania:rune_mana', 'occultism:spirit_attuned_gem', 'evilcraft:dark_gem', '#forge:frames/steel'],
            '#forge:blood 2500',
            `bloodmagic:${rName}rune`,
            LV,
            30,
            index + 1)

        addAssembler(
            '#forge:altar_runes',
            '#forge:blood 2500',
            `bloodmagic:${rName}rune`,
            LV,
            30,
            index + 1,
            `${rName}rune_conversion`)

    });


    bloodAltar('gtceu:blank_slate_casing', 'bloodmagic:blankslate', 0, 1000, 25, 25)
    bloodAltar('forestry:bog_earth', 'minecraft:soul_sand', 0, 1000, 25, 25)
    bloodAltar('gtceu:hot_blazing_soularium_ingot', 'enderio:soularium_ingot', 1, 2000, 25, 25)
    bloodAltar('gtceu:hot_blazing_energetic_alloy_ingot', 'enderio:energetic_alloy_ingot', 1, 2000, 25, 25)
    
    bloodAltar('forestry:bee_comb_gregbee', 'alltheores:steel_ingot', 0, 250, 25, 25)


    let recipe;
    recipe = allthemods.recipes.gtceu.sanguine_alchemy('gregification:alchemical_workbench/gilded_blackstone')
        .itemInputs('minecraft:blackstone', '4x #forge:plates/gold')
        .itemOutputs('minecraft:gilded_blackstone')
        .duration(30)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:craft_sanguine_vessel_casing')
        .itemInputs(
            '#forge:frames/umbral_steel',
            '3x #forge:plates/stainless_steel',
            '3x #forge:plates/umbral_steel',
            '2x bloodmagic:reinforcedslate'
        )
        .inputFluids('#forge:blood 2000')
        .itemOutputs('2x gtceu:sanguine_vessel_casing')
        .circuit(1)
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:craft_blood_splash_casing')
        .itemInputs(
            '#forge:frames/aluminium',
            '4x #forge:plates/stainless_steel',
            '4x #forge:plates/umbral_steel',
            'bloodmagic:demonslate'
        )
        .inputFluids('#forge:blood 4000')
        .itemOutputs('2x gtceu:blood_splash_casing')
        .circuit(2)
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.assembler('gregification:craft_will_orb_casing')
        .itemInputs(
            '#forge:frames/hellforged',
            '4x #forge:plates/stainless_steel',
            '4x #forge:plates/umbral_steel',
            'bloodmagic:reinforcedslate'
        )
        .inputFluids('#forge:will 288')
        .itemOutputs('2x gtceu:will_orb_casing')
        .duration(100)
        .EUt(MV);

    allthemods.shaped('gtceu:will_assembly', [
        'HCH',
        'VRS',
        'HDH'
    ], {
        H: '#forge:plates/hellforged',
        C: '#forge:plates/corrosive',
        V: '#forge:plates/vengeful',
        R: '#forge:plates/demon',
        S: '#forge:plates/steadfast',
        D: '#forge:plates/destructive'
    }).id('gregification:will_assembly');

    allthemods.recipes.gtceu.assembler('gregification:craft_crystallized_will_casing')
        .itemInputs(
            '2x gtceu:will_assembly',
            '#forge:frames/tungsten_steel',
            '4x #forge:plates/umbral_steel',
            'bloodmagic:etherealslate'
        )
        .inputFluids('#forge:will 288')
        .itemOutputs('2x gtceu:crystallized_will_casing')
        .duration(100)
        .EUt(IV);

    const keyDuration = 200
    const keyEut = HV

    allthemods.recipes.gtceu.sanguine_forge('gregification:key_cutting/iron_key')
        .notConsumable('bloodmagic:simplekey')
        .itemInputs('#forge:ingots/hellforged', 'bloodmagic:infusedslate')
        .inputFluids('#forge:blood 1000')
        .itemOutputs('4x bloodmagic:simplekey')
        .duration(keyDuration)
        .EUt(keyEut)

    allthemods.recipes.gtceu.sanguine_forge('gregification:key_cutting/miners_key')
        .notConsumable('bloodmagic:minekey')
        .itemInputs('#forge:ingots/hellforged', 'bloodmagic:infusedslate')
        .inputFluids('#forge:blood 1000')
        .itemOutputs('bloodmagic:minekey')
        .duration(keyDuration)
        .EUt(keyEut)

    allthemods.recipes.gtceu.sanguine_refinery('evil_to_sanguuine')        
        .inputFluids('#forge:blood 144')
        .outputFluids('gtceu:sanguine_concentrate 144')
        .duration(60)
        .EUt(MV)

    allthemods.recipes.gtceu.sanguine_refinery('blood_to_sanguuine')        
        .inputFluids('#forge:life 144')
        .outputFluids('gtceu:sanguine_concentrate 144')
        .duration(60)
        .EUt(MV)

    allthemods.shaped('bloodmagic:alchemytable', [
        'SSS',
        'WPW',
        'GBG'
    ], {
        S: 'pneumaticcraft:compressed_stone',
        W: 'botania:livingwood',
        P: '#forge:plates/umbral_steel',
        G: '#forge:plates/gold',
        B: 'bloodmagic:blankslate'
    }).id('gregification:bloodmagic/alchemy_table');

    allthemods.shaped('bloodmagic:alchemicalreactionchamber', [
        'CCC',
        'SOS',
        'PFP'
    ], {
        C: 'pneumaticcraft:compressed_bricks',
        S: 'bloodmagic:infusedslate',
        O: { type: 'bloodmagic:bloodorb', orb_tier: 3 },
        P: '#forge:plates/umbral_steel',
        F: 'ironfurnaces:iron_furnace'
    }).id('gregification:bloodmagic/alchemical_reaction_chamber');

    allthemods.shaped('bloodmagic:soulforge', [
        'R R',
        'SBS',
        'SFS'
    ], {
        R: '#forge:rods/umbral_steel',
        S: 'pneumaticcraft:compressed_stone',
        B: 'bloodmagic:blankslate',
        F: '#forge:frames/umbral_steel'
    }).id('gregification:bloodmagic/hellfire_forge');

    allthemods.shaped('bloodmagic:incensealtar', [
        'S S',
        'SRS',
        'COC'
    ], {
        S: 'pneumaticcraft:compressed_stone',
        R: 'botania:rune_mana',
        C: 'pneumaticcraft:compressed_bricks',
        O: { type: 'bloodmagic:bloodorb', orb_tier: 1 }
    }).id('gregification:bloodmagic/incense_altar');

    allthemods.shaped('bloodmagic:masterritualstone', [
        'PRP',
        'ROR',
        'PRP'
    ], {
        P: '#forge:plates/hellforged',
        R: 'bloodmagic:ritualstone',
        O: { type: 'bloodmagic:bloodorb', orb_tier: 3 }
    }).id('gregification:bloodmagic/master_ritual_stone');

    allthemods.shaped('bloodmagic:teleposer', [
        'GGG',
        'PTP',
        'GGG'
    ], {
        G: '#forge:plates/gold',
        P: 'botania:mana_pearl',
        T: 'bloodmagic:teleposerfocus'
    }).id('gregification:bloodmagic/teleposer');

    allthemods.shaped('bloodmagic:lavacrystal', [
        'GLG',
        'LOL',
        'SDS'
    ], {
        G: '#forge:glass',
        L: 'minecraft:lava_bucket',
        O: { type: 'bloodmagic:bloodorb', orb_tier: 1 },
        S: 'pneumaticcraft:compressed_stone',
        D: 'botania:mana_diamond'
    }).id('gregification:bloodmagic/lava_crystal');

    allthemods.shaped('bloodmagic:furnacecell_primitive', [
        'SBS',
        'SCS',
        'SOS'
    ], {
        S: 'pneumaticcraft:compressed_stone',
        B: 'bloodmagic:blankslate',
        C: '#forge:storage_blocks/coal',
        O: { type: 'bloodmagic:bloodorb', orb_tier: 3 }
    }).id('gregification:bloodmagic/primitive_furnace_cell');

    allthemods.shaped('bloodmagic:primitive_hydration_cell', [
        'SBS',
        'SWS',
        'SOS'
    ], {
        S: 'pneumaticcraft:compressed_stone',
        B: 'bloodmagic:blankslate',
        W: 'minecraft:water_bucket',
        O: { type: 'bloodmagic:bloodorb', orb_tier: 3 }
    }).id('gregification:bloodmagic/primitive_hydration_cell');

    allthemods.shaped('bloodmagic:ritualdiviner', [
        'DFD',
        'ARE',
        'DWD'
    ], {
        D: 'botania:mana_diamond',
        F: 'bloodmagic:firescribetool',
        A: 'bloodmagic:airscribetool',
        R: '#forge:rods/umbral_steel',
        E: 'bloodmagic:earthscribetool',
        W: 'bloodmagic:waterscribetool'
    }).id('gregification:bloodmagic/ritual_diviner');

    allthemods.shaped('bloodmagic:ritualtinkerer', [
        'LOL',
        'GSG',
        ' S '
    ], {
        L: '#forge:glass',
        O: { type: 'bloodmagic:bloodorb', orb_tier: 4 },
        G: '#forge:plates/gold',
        S: 'bloodmagic:demonslate'
    }).id('gregification:bloodmagic/ritual_tinkerer');

    allthemods.shaped('bloodmagic:experiencebook', [
        'TLT',
        'SBS',
        'GOG'
    ], {
        T: '#forge:string',
        L: '#forge:storage_blocks/lapis',
        S: 'bloodmagic:infusedslate',
        B: 'minecraft:enchanted_book',
        G: '#forge:plates/gold',
        O: { type: 'bloodmagic:bloodorb', orb_tier: 3 }
    }).id('gregification:bloodmagic/tome_of_peritia');
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
