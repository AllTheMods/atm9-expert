// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const [ ULV, LV, MV, HV, EV, IV, LuV, ZPM, UV, UHV, UEV, UIV, UXV, OpV, MAX ] = GTValues.VA
    const tempTiers = [1800, 2700, 3600, 4500, 5400, 7200, 9001, 10800];
    const energyTiers = [ ULV, LV, MV, HV, EV, IV, LuV, ZPM, UV, UHV, UEV, UIV, UXV, OpV, MAX ];
    
    allthemods.recipes.gtceu.air_compressor('gregification:mv_compressed_air')
        .inputFluids('gtceu:air 1000')
        .outputFluids('gtceu:compressed_air 1000')
        .circuit(5)
        .duration(20)
        .EUt(LV);

    const addPC = (itemsIn, itemOut, fluidIn, fluidOut, tier, program, customID) => {    

        let outputID = '';

        if (customID) {
            outputID = customID;
        }
        else if (itemOut) {
            let raw = typeof itemOut === 'string' ? itemOut : itemOut.getId();
            outputID = raw.replace(/^\d+x\s*/, '').replace(/[^a-z0-9]/gi, '_');
        } else if (fluidOut) {
            let raw = fluidOut.replace(/^\d+x\s*/, '').split(' ')[0];
            outputID = raw.replace(/[^a-z0-9]/gi, '_');
        } else {
            outputID = 'dissolution_' + Math.floor(Math.random() * 1000);
        }
        

        let recipe = allthemods.recipes.gtceu.industrial_pressure_chamber(`gregification:dissolution/${outputID}`)
            .duration((tier+1)*400)
            .EUt(energyTiers[tier+1])
            .inputFluids(`#forge:compressed_air ${tier+1}0000`)
            .addData('ebf_temp', tempTiers[tier]);

        // Safety check for inputs
        if (program) recipe.circuit(program);
        if (itemsIn) recipe.itemInputs(itemsIn);
        if (fluidIn) recipe.inputFluids(fluidIn);
        if (itemOut) recipe.itemOutputs(itemOut);
        if (fluidOut) recipe.outputFluids(fluidOut);

    };

    //compressed iron block
    addPC(
        '#forge:hot_ingots/umbral_steel',
        'gtceu:umbral_steel_ingot',
        null,
        null,
        0,
        1
    );

    addPC(
        '#forge:hot_ingots/signalum',
        'alltheores:signalum_ingot',
        null,
        null,
        1,
        1
    );

    //wrought iron block
    addPC(
        '4x #forge:storage_blocks/iron',
        '4x gtceu:wrought_iron_block',
        null,
        null,        
        2,
        2
    );

    //wrought iron ingot
    addPC(
        '32x #forge:ingots/iron',
        '32x gtceu:wrought_iron_ingot',
        null,
        null,        
        1,        
        2
    );
   
    //compressed bee
    //addPC(
        //Item.of('productivebees:spawn_egg_configurable_bee', '{EntityTag:{type:"productivebees:iron"}}').strongNBT(),
        //Item.of('productivebees:spawn_egg_configurable_bee', '{EntityTag:{type:"productivebees:compressed_iron"}}').strongNBT(),
        //null,
        //null,        
        //4,
        //null,
        //'compressed_bee'
    //);


    //sourdough - using forge flour dust
    addPC(
        '24x #forge:dusts/flour',
        '24x pneumaticcraft:sourdough',
        'pneumaticcraft:yeast_culture 4000',
        null,
        1
    );

    //pulsating black hole
    addPC(
        [
            'industrialforegoing:black_hole_controller',
            '64x #forge:fine_wires/allthemodium',
            '16x #forge:storage_blocks/empowered_void_crystal',
            'gtceu:plutonic_quark',
            'gtceu:californium_neutron_source',
            '16x #forge:plates/sunnarium',
            '16x #forge:plates/lunarium',
            'gtceu:preon',
            '#forge:gems/antimatter'
        ],
        'allthetweaks:pulsating_black_hole',
        ['#forge:terrazine 4000','#forge:vibranium 14400', 'gtceu:super_critical_steam 2000'],
        null,
        5,
        null,
        'pulsating_black_hole'
    );


});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
