// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const ritualTiers = {
        1: LV,
        2: MV,
        3: HV,
        4: EV,
        5: IV,
        6: LuV,
        7: ZPM
    };

    const slateDuration = 200;
    const slateEut = LV;

    const terrariaDuration = 20;
    const terrariaEut = IV;

    const technomancyDuration = 2000;
    const technomancyEut = LuV;

    const ritualOrbDuration = 2400;
    const ritualOrbEut = ZPM;

    const skippedAltarRecipes = [
        'bloodmagic:altar/slate',
        'productivebees:bloodmagic/hematophagous_bee',
        'productivebees:bloodmagic/regenerative_bee'
    ];

    const altarInputs = {
        'bloodmagic:altar/archmagebloodorb': '#forge:storage_blocks/hellforged',
        'bmaddon:bloodmagic/altar/blood_altar_tier_card_2': '#forge:altar_runes'
    };

    allthemods.forEachRecipe({ type: 'bloodmagic:altar' }, rawRecipe => {
        let recipeId = String(rawRecipe.getId());
        if (skippedAltarRecipes.indexOf(recipeId) >= 0) return;
        try {
            let recipe = JSON.parse(rawRecipe.json);
            let input = altarInputs[recipeId] || (recipe.input.tag ? '#' + recipe.input.tag : recipe.input.item);
            let output = recipe.output.item;
            let eut = ritualTiers[Math.round(recipe.upgradeLevel) + 1];
            if (!input || !output || !eut) return;

            let count = recipe.output.count || 1;
            let blood = Math.round(recipe.altarSyphon);
            let duration = Math.max(1, Math.ceil(blood / Math.max(1, recipe.consumptionRate)));

            allthemods.recipes.gtceu.sanguine_ritual('gregification:' + output.replace(/[^a-z0-9_]/g, '_'))
                .itemInputs(input)
                .inputFluids('#forge:blood ' + blood)
                .itemOutputs(count > 1 ? `${count}x ${output}` : output)
                .duration(duration)
                .EUt(eut);
        } catch (err) {
            console.error(`FAILED recipe ID: ${recipeId} — ${err}`);
        }
    });

    allthemods.recipes.gtceu.sanguine_ritual('gregification:bloodmagic_blankslate')
        .itemInputs('gtceu:blank_slate_casing')
        .inputFluids('#forge:blood 1000')
        .itemOutputs('bloodmagic:blankslate')
        .duration(slateDuration)
        .EUt(slateEut);

    allthemods.recipes.gtceu.sanguine_ritual('gregification:gtceu_sanguine_terraria_dust')
        .itemInputs('#forge:dusts/terraria')
        .inputFluids('#forge:blood 1000')
        .itemOutputs('gtceu:sanguine_terraria_dust')
        .duration(terrariaDuration)
        .EUt(terrariaEut);

    allthemods.recipes.gtceu.sanguine_ritual('gregification:technomancy_orb')
        .itemInputs('#forge:exquisite_gems/nitro_crystal')
        .inputFluids('#forge:blood 120000')
        .itemOutputs('gtceu:technomancy_orb')
        .duration(technomancyDuration)
        .EUt(technomancyEut);

    allthemods.recipes.gtceu.sanguine_ritual('gregification:orb_of_the_ritual')
        .itemInputs('#forge:singularities/hellforged')
        .inputFluids('#forge:blood 160000')
        .itemOutputs('gtceu:orb_of_the_ritual')
        .duration(ritualOrbDuration)
        .EUt(ritualOrbEut);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
