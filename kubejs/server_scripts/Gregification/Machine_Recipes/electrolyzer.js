// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const [ULV, LV, MV, HV, EV, IV, LuV, ZPM, UV, UHV, UEV, UIV, UXV, OpV, MAX] = GTValues.VA;

    const waterDuration = 1500;
    const waterEut = LV;

    const zincSulfateDuration = 156;
    const sodiumSulfateDuration = 140;
    const sulfateEut = LV * 2;

    allthemods.recipes.gtceu.electrolyzer('gregification:electrolyzer/water_electrolysis')
        .inputFluids('minecraft:water 1000')
        .outputFluids('gtceu:hydrogen 2000', 'gtceu:oxygen 1000')
        .circuit(1)
        .duration(waterDuration)
        .EUt(waterEut);

    allthemods.recipes.gtceu.electrolyzer('gregification:electrolyzer/zinc_sulfate_decomposition')
        .itemInputs('6x #forge:dusts/zinc_sulfate')
        .itemOutputs('gtceu:zinc_dust', 'gtceu:sulfur_dust')
        .outputFluids('gtceu:oxygen 4000')
        .circuit(3)
        .duration(zincSulfateDuration)
        .EUt(sulfateEut);

    allthemods.recipes.gtceu.electrolyzer('gregification:electrolyzer/sodium_sulfate_decomposition')
        .itemInputs('7x #forge:dusts/sodium_sulfate')
        .itemOutputs('2x gtceu:sodium_dust', 'gtceu:sulfur_dust')
        .outputFluids('gtceu:oxygen 4000')
        .circuit(3)
        .duration(sodiumSulfateDuration)
        .EUt(sulfateEut);
});
