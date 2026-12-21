// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const [ ULV, LV, MV, HV, EV, IV, LuV, ZPM, UV, UHV, UEV, UIV, UXV, OpV, MAX ] = GTValues.VA
    const EUStage3 = ZPM;
    const TIME = { medium: 600 };





    // Severe Steam-Cracked, 10000mB Oil
    allthemods.recipes.gtceu.oil_processing_plant('oil_processing_plant/steam_severe')
        .inputFluids([
            '#forge:oil 10000',
            '#forge:hydrogen 4600',  // desulfurization,
            '#forge:steam 20000'  // cracking catalyst
        ])
        .outputFluids([
            'gtceu:sulfuric_gas 12000',
            'gtceu:hydrogen_sulfide 2300',
            'gtceu:ethylene 6380',
            'gtceu:methane 11500',
            'gtceu:propane 200',
            'gtceu:propene 3600',
            'gtceu:ethane 1000',
            'gtceu:benzene 2500',
            'gtceu:butene 825',
            'gtceu:butadiene 715',
            'gtceu:toluene 500'
        ])
        
        .addData('ebf_temp', 7100)
        .duration(TIME.medium)  // TODO: set real duration
        .EUt(EUStage3)          // TODO: set real EU/t tier
        .circuit(1);


    // Light Steam-Cracked, 10000mB Oil
    allthemods.recipes.gtceu.oil_processing_plant('oil_processing_plant/steam_light')
        .inputFluids([
            '#forge:oil 10000',
            '#forge:hydrogen 4600',  // desulfurization,
            '#forge:steam 28500'  // cracking catalyst
        ])
        .outputFluids([
            'gtceu:sulfuric_gas 12000',
            'gtceu:hydrogen_sulfide 2300',
            'gtceu:ethylene 3700',
            'gtceu:methane 12700',
            'gtceu:propane 215',
            'gtceu:propene 3230',
            'gtceu:ethane 565',
            'gtceu:benzene 2680',
            'gtceu:butene 1200',
            'gtceu:butadiene 2050',
            'gtceu:toluene 670'
        ])
        
        .addData('ebf_temp', 7100)
        .duration(TIME.medium)
        .EUt(EUStage3)
        .circuit(2);


    // Severe Hydro-Cracked, 10000mB Oil
    allthemods.recipes.gtceu.oil_processing_plant('oil_processing_plant/hydro_severe')
        .inputFluids([
            '#forge:oil 10000',            
            '#forge:hydrogen 127500'  // cracking catalyst
        ])
        .outputFluids([
            'gtceu:sulfuric_gas 12000',
            'gtceu:hydrogen_sulfide 2300',
            'gtceu:ethylene 750',
            'gtceu:methane 27000',
            'gtceu:propane 2350',
            'gtceu:propene 750',
            'gtceu:ethane 26350',
            'gtceu:benzene 450',
            'gtceu:butene 200',
            'gtceu:butadiene 150',
            'gtceu:toluene 90',
            'gtceu:butane 2200'
        ])
        .addData('ebf_temp', 7100)
        .duration(TIME.medium)
        .EUt(EUStage3)
        .circuit(3);


    // Light Hydro-Cracked, 10000mB Oil
    allthemods.recipes.gtceu.oil_processing_plant('oil_processing_plant/hydro_light')
        .inputFluids([
            '#forge:oil 10000',            
            '#forge:hydrogen 176000'  // cracking catalyst
        ])
        .outputFluids([
            'gtceu:sulfuric_gas 12000',
            'gtceu:hydrogen_sulfide 2300',
            'gtceu:ethylene 150',
            'gtceu:methane 20100',
            'gtceu:propane 4200',
            'gtceu:propene 450',
            'gtceu:ethane 3500',
            'gtceu:benzene 600',
            'gtceu:butene 225',
            'gtceu:butadiene 180',
            'gtceu:toluene 120',
            'gtceu:butane 11000',
            'gtceu:hydrogen 16000'
        ])
        .addData('ebf_temp', 7100)
        .duration(TIME.medium)
        .EUt(EUStage3)
        .circuit(4);


    // Other feedstocks, 10000mB of feed each, with the duration, EU/t and coil temperature of the Oil recipes above.
    // Oils: the distillation tower recipe for that oil, every cut desulfurized, then heavy fuel / light fuel / naphtha
    // cracked and distilled until none is left. The refinery gas is desulfurized and returned uncracked.
    // Amounts are what the normal machines give, rounded to three figures (inputs up, outputs to the nearest).

    // Severe Steam-Cracked, 10000mB Light Oil
    allthemods.recipes.gtceu.oil_processing_plant('oil_processing_plant/light_oil_steam_severe')
        .inputFluids([
            '#forge:oil_light 10000',
            '#forge:hydrogen 2730',
            '#forge:steam 4580'
        ])
        .outputFluids([
            'gtceu:refinery_gas 16000',
            'gtceu:hydrogen_sulfide 1360',
            'gtceu:ethylene 1630',
            'gtceu:methane 1630',
            'gtceu:propene 1140',
            'gtceu:benzene 774',
            'gtceu:butene 276',
            'gtceu:ethane 235',
            'gtceu:butadiene 229',
            'gtceu:toluene 155',
            'gtceu:propane 118'
        ])
        .addData('ebf_temp', 7100)
        .duration(TIME.medium)
        .EUt(EUStage3)
        .circuit(1);

    // Light Steam-Cracked, 10000mB Light Oil
    allthemods.recipes.gtceu.oil_processing_plant('oil_processing_plant/light_oil_steam_light')
        .inputFluids([
            '#forge:oil_light 10000',
            '#forge:hydrogen 2730',
            '#forge:steam 6250'
        ])
        .outputFluids([
            'gtceu:refinery_gas 16000',
            'gtceu:hydrogen_sulfide 1360',
            'gtceu:benzene 1010',
            'gtceu:propene 938',
            'gtceu:ethylene 749',
            'gtceu:methane 749',
            'gtceu:butadiene 583',
            'gtceu:butene 423',
            'gtceu:toluene 232',
            'gtceu:ethane 129',
            'gtceu:propane 90'
        ])
        .addData('ebf_temp', 7100)
        .duration(TIME.medium)
        .EUt(EUStage3)
        .circuit(2);

    // Severe Hydro-Cracked, 10000mB Light Oil
    allthemods.recipes.gtceu.oil_processing_plant('oil_processing_plant/light_oil_hydro_severe')
        .inputFluids([
            '#forge:oil_light 10000',
            '#forge:hydrogen 30300'
        ])
        .outputFluids([
            'gtceu:refinery_gas 16000',
            'gtceu:hydrogen_sulfide 1360',
            'gtceu:ethane 6010',
            'gtceu:methane 6010',
            'gtceu:butane 691',
            'gtceu:propane 691',
            'gtceu:octane 29'
        ])
        .addData('ebf_temp', 7100)
        .duration(TIME.medium)
        .EUt(EUStage3)
        .circuit(3);

    // Light Hydro-Cracked, 10000mB Light Oil
    allthemods.recipes.gtceu.oil_processing_plant('oil_processing_plant/light_oil_hydro_light')
        .inputFluids([
            '#forge:oil_light 10000',
            '#forge:hydrogen 14500'
        ])
        .outputFluids([
            'gtceu:refinery_gas 16000',
            'gtceu:hydrogen_sulfide 1360',
            'gtceu:butane 3090',
            'gtceu:propane 1450',
            'gtceu:ethane 1130',
            'gtceu:methane 1130',
            'gtceu:octane 173'
        ])
        .addData('ebf_temp', 7100)
        .duration(TIME.medium)
        .EUt(EUStage3)
        .circuit(4);

    // Severe Steam-Cracked, 10000mB Raw Oil
    allthemods.recipes.gtceu.oil_processing_plant('oil_processing_plant/raw_oil_steam_severe')
        .inputFluids([
            '#forge:oil_medium 10000',
            '#forge:hydrogen 4340',
            '#forge:steam 23500'
        ])
        .outputFluids([
            'gtceu:refinery_gas 6000',
            'gtceu:hydrogen_sulfide 2170',
            'gtceu:ethylene 9650',
            'gtceu:methane 9650',
            'gtceu:propene 6400',
            'gtceu:benzene 3150',
            'gtceu:ethane 1350',
            'gtceu:butene 1310',
            'gtceu:butadiene 1170',
            'gtceu:toluene 630',
            'gtceu:propane 552'
        ])
        .addData('ebf_temp', 7100)
        .duration(TIME.medium)
        .EUt(EUStage3)
        .circuit(1);

    // Light Steam-Cracked, 10000mB Raw Oil
    allthemods.recipes.gtceu.oil_processing_plant('oil_processing_plant/raw_oil_steam_light')
        .inputFluids([
            '#forge:oil_medium 10000',
            '#forge:hydrogen 4340',
            '#forge:steam 31500'
        ])
        .outputFluids([
            'gtceu:refinery_gas 6000',
            'gtceu:hydrogen_sulfide 2170',
            'gtceu:propene 5210',
            'gtceu:benzene 5070',
            'gtceu:ethylene 4390',
            'gtceu:methane 4390',
            'gtceu:butadiene 3410',
            'gtceu:butene 2270',
            'gtceu:toluene 1200',
            'gtceu:ethane 765',
            'gtceu:propane 471'
        ])
        .addData('ebf_temp', 7100)
        .duration(TIME.medium)
        .EUt(EUStage3)
        .circuit(2);

    // Severe Hydro-Cracked, 10000mB Raw Oil
    allthemods.recipes.gtceu.oil_processing_plant('oil_processing_plant/raw_oil_hydro_severe')
        .inputFluids([
            '#forge:oil_medium 10000',
            '#forge:hydrogen 140000'
        ])
        .outputFluids([
            'gtceu:refinery_gas 6000',
            'gtceu:hydrogen_sulfide 2170',
            'gtceu:ethane 32400',
            'gtceu:methane 32400',
            'gtceu:butane 2990',
            'gtceu:propane 2990',
            'gtceu:octane 104'
        ])
        .addData('ebf_temp', 7100)
        .duration(TIME.medium)
        .EUt(EUStage3)
        .circuit(3);

    // Light Hydro-Cracked, 10000mB Raw Oil
    allthemods.recipes.gtceu.oil_processing_plant('oil_processing_plant/raw_oil_hydro_light')
        .inputFluids([
            '#forge:oil_medium 10000',
            '#forge:hydrogen 56700'
        ])
        .outputFluids([
            'gtceu:refinery_gas 6000',
            'gtceu:hydrogen_sulfide 2170',
            'gtceu:butane 16600',
            'gtceu:propane 7090',
            'gtceu:ethane 5670',
            'gtceu:methane 5670',
            'gtceu:octane 560'
        ])
        .addData('ebf_temp', 7100)
        .duration(TIME.medium)
        .EUt(EUStage3)
        .circuit(4);

    // Severe Steam-Cracked, 10000mB Heavy Oil
    allthemods.recipes.gtceu.oil_processing_plant('oil_processing_plant/heavy_oil_steam_severe')
        .inputFluids([
            '#forge:oil_heavy 10000',
            '#forge:hydrogen 8000',
            '#forge:steam 38300'
        ])
        .outputFluids([
            'gtceu:refinery_gas 6000',
            'gtceu:hydrogen_sulfide 4000',
            'gtceu:benzene 11800',
            'gtceu:ethylene 8370',
            'gtceu:methane 8370',
            'gtceu:propene 6010',
            'gtceu:butene 2790',
            'gtceu:toluene 2370',
            'gtceu:butadiene 1910',
            'gtceu:ethane 1100',
            'gtceu:propane 702'
        ])
        .addData('ebf_temp', 7100)
        .duration(TIME.medium)
        .EUt(EUStage3)
        .circuit(1);

    // Light Steam-Cracked, 10000mB Heavy Oil
    allthemods.recipes.gtceu.oil_processing_plant('oil_processing_plant/heavy_oil_steam_light')
        .inputFluids([
            '#forge:oil_heavy 10000',
            '#forge:hydrogen 8000',
            '#forge:steam 50400'
        ])
        .outputFluids([
            'gtceu:refinery_gas 6000',
            'gtceu:hydrogen_sulfide 4000',
            'gtceu:benzene 7570',
            'gtceu:propene 4650',
            'gtceu:ethylene 3800',
            'gtceu:methane 3800',
            'gtceu:butadiene 2540',
            'gtceu:butene 2430',
            'gtceu:toluene 1600',
            'gtceu:ethane 578',
            'gtceu:propane 493'
        ])
        .addData('ebf_temp', 7100)
        .duration(TIME.medium)
        .EUt(EUStage3)
        .circuit(2);

    // Severe Hydro-Cracked, 10000mB Heavy Oil
    allthemods.recipes.gtceu.oil_processing_plant('oil_processing_plant/heavy_oil_hydro_severe')
        .inputFluids([
            '#forge:oil_heavy 10000',
            '#forge:hydrogen 273000'
        ])
        .outputFluids([
            'gtceu:refinery_gas 6000',
            'gtceu:hydrogen_sulfide 4000',
            'gtceu:ethane 33100',
            'gtceu:methane 33100',
            'gtceu:butane 9890',
            'gtceu:propane 9890',
            'gtceu:octane 190'
        ])
        .addData('ebf_temp', 7100)
        .duration(TIME.medium)
        .EUt(EUStage3)
        .circuit(3);

    // Light Hydro-Cracked, 10000mB Heavy Oil
    allthemods.recipes.gtceu.oil_processing_plant('oil_processing_plant/heavy_oil_hydro_light')
        .inputFluids([
            '#forge:oil_heavy 10000',
            '#forge:hydrogen 137000'
        ])
        .outputFluids([
            'gtceu:refinery_gas 6000',
            'gtceu:hydrogen_sulfide 4000',
            'gtceu:butane 21100',
            'gtceu:propane 12300',
            'gtceu:ethane 9210',
            'gtceu:methane 9210',
            'gtceu:octane 1950'
        ])
        .addData('ebf_temp', 7100)
        .duration(TIME.medium)
        .EUt(EUStage3)
        .circuit(4);

    // Feedstocks with a single route: their distillation tower recipe (LPG: the cracker recipe first), on 10000mB.

    // Distilled, 10000mB Wood Gas
    allthemods.recipes.gtceu.oil_processing_plant('oil_processing_plant/wood_gas')
        .inputFluids([
            '#forge:wood_gas 10000'
        ])
        .outputFluids([
            'gtceu:carbon_dioxide 4900',
            'gtceu:carbon_monoxide 3400',
            'gtceu:methane 1300',
            'gtceu:ethylene 200',
            'gtceu:hydrogen 200'
        ])
        .addData('ebf_temp', 7100)
        .duration(TIME.medium)
        .EUt(EUStage3)
        .circuit(1);

    // Distilled, 10000mB Coal Gas (coal tar is not distilled further)
    allthemods.recipes.gtceu.oil_processing_plant('oil_processing_plant/coal_gas')
        .inputFluids([
            '#forge:coal_gas 10000'
        ])
        .outputFluids([
            'gtceu:ammonia 3000',
            'gtceu:ethylbenzene 2500',
            'gtceu:carbon_dioxide 2500',
            'gtceu:coal_tar 2000'
        ])
        .addData('ebf_temp', 7100)
        .duration(TIME.medium)
        .EUt(EUStage3)
        .circuit(1);

    // Steam-Cracked and distilled, 10000mB LPG
    allthemods.recipes.gtceu.oil_processing_plant('oil_processing_plant/lpg')
        .inputFluids([
            '#forge:lpg 10000',
            '#forge:steam 10000'
        ])
        .outputFluids([
            'gtceu:ethylene 5000',
            'gtceu:propene 4000',
            'gtceu:butene 2000',
            'gtceu:benzene 1500',
            'gtceu:hydrogen 1500'
        ])
        .addData('ebf_temp', 7100)
        .duration(TIME.medium)
        .EUt(EUStage3)
        .circuit(1);

    // Distilled, 10000mB Wood Vinegar
    allthemods.recipes.gtceu.oil_processing_plant('oil_processing_plant/wood_vinegar')
        .inputFluids([
            '#forge:wood_vinegar 10000'
        ])
        .outputFluids([
            'minecraft:water 5000',
            'gtceu:methanol 3000',
            'gtceu:acetic_acid 1000',
            'gtceu:acetone 500',
            'gtceu:ethanol 100',
            'gtceu:methyl_acetate 100'
        ])
        .addData('ebf_temp', 7100)
        .duration(TIME.medium)
        .EUt(EUStage3)
        .circuit(1);


});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
