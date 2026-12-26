// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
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
        .inputFluids('evilcraft:blood 144')
        .outputFluids('gtceu:sanguine_concentrate 144')
        .duration(60)
        .EUt(MV)

    allthemods.recipes.gtceu.sanguine_refinery('blood_to_sanguuine')        
        .inputFluids('bloodmagic:life_essence_fluid 144')
        .outputFluids('gtceu:sanguine_concentrate 144')
        .duration(60)
        .EUt(MV)
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
