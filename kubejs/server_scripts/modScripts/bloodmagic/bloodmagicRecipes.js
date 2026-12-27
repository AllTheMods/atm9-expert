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
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
