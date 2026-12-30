// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {

    allthemods.recipes.gtceu.extractor('gregification:menril_from_plank')
        .itemInputs('integrateddynamics:menril_planks')
        .outputFluids('integrateddynamics:menril_resin 144')
        .duration(150)
        .EUt(MV);
    allthemods.recipes.gtceu.extractor('gregification:menril_from_logs')
        .itemInputs('integrateddynamics:menril_log')
        .chancedOutput('gtceu:wood_dust', 3000, 0)
        .outputFluids('integrateddynamics:menril_resin 576')
        .duration(150)
        .EUt(MV);

    allthemods.recipes.gtceu.extractor('gregification:wax_extraction')
        .itemInputs('#forge:wax')
        .outputFluids('gtceu:wax 144')
        .duration(150)
        .EUt(MV);

    allthemods.recipes.gtceu.extractor('gregification:gt_plastic_extraction')
        .itemInputs('#forge:plastic')
        .outputFluids('gtceu:plastic 144')
        .circuit(1)
        .duration(150)
        .EUt(LV);

    ['white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray', 'light_gray', 'cyan', 'purple', 'blue', 'brown', 'green', 'red', 'black'].forEach(color => {
        allthemods.recipes.gtceu.extractor(`gregification:petal_from_${color}_flower`)
            .itemInputs(`botania:${color}_mystical_flower`)
            .itemOutputs(`4x botania:${color}_petal`)
            .duration(150)
            .EUt(MV);

        allthemods.recipes.gtceu.extractor(`gregification:petal_from_${color}_tall_flower`)
            .itemInputs(`botania:${color}_double_flower`)
            .itemOutputs(`8x botania:${color}_petal`)
            .duration(150)
            .EUt(MV);
    });
    
    const extractDuration = 800;
    const extractEut = LV;

    allthemods.recipes.gtceu.extractor('gregification:prosperity_shard_extraction')
        .itemInputs('mysticalagriculture:prosperity_shard')
        .outputFluids('gtceu:prosperity 144')
        .duration(extractDuration)
        .EUt(extractEut);

    allthemods.recipes.gtceu.extractor('gregification:soulium_dust_extraction')
        .itemInputs('#forge:dusts/soulium')
        .outputFluids('mysticalagradditions:molten_soulium 144')
        .duration(extractDuration)
        .EUt(extractEut);    

    

        
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
