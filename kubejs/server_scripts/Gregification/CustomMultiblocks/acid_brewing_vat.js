// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const EUSimple = EV;
    const EUComplex = IV;
    const durationSimple = 200;
    const durationComplex = 400;

        // ---- Recycling (IV) ----
    allthemods.recipes.gtceu.acid_brewing_vat('gregification:acid/recycle_acetic')
        .inputFluids('#forge:diluted_acetic_acid 8000')
        .outputFluids('gtceu:acetic_acid 6000')
        .addData('ebf_temp', COIL_TEMPS.RTM)
        .duration(durationComplex)
        .EUt(IV);

    allthemods.recipes.gtceu.acid_brewing_vat('gregification:acid/recycle_hydrochloric')
        .inputFluids('#forge:diluted_hydrochloric_acid 8000')
        .outputFluids('gtceu:hydrochloric_acid 4000')
        .addData('ebf_temp', COIL_TEMPS.RTM)
        .duration(durationComplex)
        .EUt(IV);

    allthemods.recipes.gtceu.acid_brewing_vat('gregification:acid/recycle_sulfuric')
        .inputFluids('#forge:diluted_sulfuric_acid 12000')
        .outputFluids('gtceu:sulfuric_acid 4000')
        .addData('ebf_temp', COIL_TEMPS.RTM)
        .duration(durationComplex)
        .EUt(IV);

    // ---- Cooking (LuV) ----
    allthemods.recipes.gtceu.acid_brewing_vat('gregification:acid/cook_sulfuric')
        .itemInputs('4x #forge:dusts/sulfur')
        .inputFluids('#forge:oxygen 12000', '#forge:water 4000')
        .outputFluids('gtceu:sulfuric_acid 4000')
        .addData('ebf_temp', COIL_TEMPS.HSS_G)
        .duration(durationComplex)
        .EUt(LuV);

    allthemods.recipes.gtceu.acid_brewing_vat('gregification:acid/cook_oxalic')
        .inputFluids('#forge:carbon_monoxide 8000', '#forge:oxygen 4000', '#forge:water 4000')
        .outputFluids('gtceu:oxalic_acid 4000')
        .addData('ebf_temp', COIL_TEMPS.HSS_G)
        .duration(durationComplex)
        .EUt(LuV);

    allthemods.recipes.gtceu.acid_brewing_vat('gregification:acid/cook_hydrofluoric')
        .itemInputs('4x #forge:dusts/fluorite')
        .inputFluids('#forge:sulfuric_acid 4000', '#forge:water 8000')
        .itemOutputs('4x gtceu:gypsum_dust')
        .outputFluids('gtceu:hydrofluoric_acid 8000')
        .addData('ebf_temp', COIL_TEMPS.HSS_G)
        .duration(durationComplex)
        .EUt(LuV);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
