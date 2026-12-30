// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const monolayerDuration = 1200
    const monolayerTemp = 15000
    const monolayerEut = OpV

    allthemods.recipes.gtceu.electric_blast_furnace('gregification:electric_blast_furnace/monolayer_graphene')
        .itemInputs('4x #forge:foils/copper')
        .inputFluids('#forge:methane 16000')
        .itemOutputs('16x gtceu:monolayer_graphene_dust', 'gtceu:copper_dust')
        .outputFluids('gtceu:hydrogen 64000')
        .blastFurnaceTemp(monolayerTemp)
        .duration(monolayerDuration)
        .EUt(monolayerEut);

    const twistDuration = 1200
    const twistEut = OpV

    allthemods.recipes.gtceu.nanite_foundry('gregification:nanite_foundry/twisted_bilayer_graphene')
        .itemInputs('64x #forge:dusts/monolayer_graphene', '4x gtceu:nanites')
        .itemOutputs('32x gtceu:twisted_bilayer_graphene_dust', '4x gtceu:worn_nanites')
        .duration(twistDuration)
        .EUt(twistEut);

    const sandwichDuration = 1200
    const sandwichEut = OpV

    allthemods.recipes.gtceu.gravity_press('gregification:gravity_press/twisted_graphene')
        .itemInputs('16x #forge:dusts/twisted_bilayer_graphene', '16x #forge:dusts/boron_nitride')
        .itemOutputs('16x gtceu:twisted_graphene_dust')
        .circuit(8)
        .duration(sandwichDuration)
        .EUt(sandwichEut);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
