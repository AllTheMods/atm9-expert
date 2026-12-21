// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const [ ULV, LV, MV, HV, EV, IV, LuV, ZPM, UV, UHV, UEV, UIV, UXV, OpV, MAX ] = GTValues.VA
    const alginateDuration = 600;
    const alginateFinalDuration = 900;

    allthemods.recipes.gtceu.chemical_reactor('gregification:alginate/demineralize')
        .itemInputs('64x minecraft:dried_kelp')
        .inputFluids('#forge:hydrochloric_acid 2000', 'minecraft:water 8000')
        .itemOutputs('32x gtceu:demineralized_kelp_dust')
        .outputFluids('gtceu:salt_water 4000')
        .duration(alginateDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.chemical_reactor('gregification:alginate/alkaline_extraction')
        .itemInputs('32x #forge:dusts/demineralized_kelp', '8x #forge:dusts/soda_ash')
        .inputFluids('minecraft:water 16000')
        .itemOutputs('8x gtceu:cellulose_pulp_dust')
        .outputFluids('gtceu:crude_alginate_liquor 8000')
        .duration(alginateDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.centrifuge('gregification:alginate/clarification')
        .inputFluids('#forge:crude_alginate_liquor 8000')
        .outputFluids('gtceu:clarified_alginate_liquor 6000')
        .duration(alginateDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.chemical_reactor('gregification:alginate/calcium_precipitation')
        .itemInputs('2x #forge:dusts/calcium_chloride')
        .inputFluids('#forge:clarified_alginate_liquor 6000')
        .itemOutputs('2x gtceu:calcium_alginate_dust')
        .outputFluids('gtceu:salt_water 2000')
        .duration(alginateDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.chemical_reactor('gregification:alginate/acid_conversion')
        .itemInputs('2x #forge:dusts/calcium_alginate')
        .inputFluids('#forge:sulfuric_acid 2000')
        .itemOutputs('4x gtceu:alginic_acid_dust', '2x gtceu:calcium_sulfate_dust')
        .duration(alginateDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.chemical_reactor('gregification:alginate/neutralization')
        .itemInputs('4x #forge:dusts/alginic_acid', '2x #forge:dusts/soda_ash')
        .itemOutputs('4x gtceu:sodium_alginate_dust')
        .outputFluids('minecraft:water 2000', 'gtceu:carbon_dioxide 2000')
        .duration(alginateFinalDuration)
        .EUt(LuV);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
