// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const laylineDuration = 1200;
    const laylineEut = IV;

    const acidoColony = colonyIn('AcidithiobacillusFerrooxidans');
    const rhodoferaxColony = colonyIn('Rhodoferax');
    const cuproColony = colonyIn('CuproSymbiont');
    const desulfoColony = colonyIn('Desulfovibrio');
    const cauloColony = colonyIn('CaulobacterCrescentus');
    const arcaneColony = colonyIn('ArcaneMycelial');

    const laylineOres = [
        { bacteria: acidoColony, ore: 'alltheores:raw_uranium', amount: [64, 64], consumeChance: 25, circuit: 1 },
        { bacteria: acidoColony, ore: 'gtceu:raw_thorium', amount: [64, 64], consumeChance: 35, circuit: 2 },
        { bacteria: acidoColony, ore: 'gtceu:raw_radio_thoric_phosphate', amount: [64, 64], consumeChance: 50, circuit: 3 },
        { bacteria: rhodoferaxColony, ore: 'gtceu:raw_magnetite', amount: [64, 64], consumeChance: 25, circuit: 1 },
        { bacteria: rhodoferaxColony, ore: 'gtceu:raw_vanadium_magnetite', amount: [64, 64], consumeChance: 25, circuit: 2 },
        { bacteria: cuproColony, ore: 'gtceu:raw_chalcopyrite', amount: [64, 64], consumeChance: 25, circuit: 1 },
        { bacteria: cuproColony, ore: 'gtceu:raw_bornite', amount: [64, 64], consumeChance: 25, circuit: 2 },
        { bacteria: desulfoColony, ore: 'gtceu:raw_sphalerite', amount: [64, 64], consumeChance: 25, circuit: 1 },
        { bacteria: desulfoColony, ore: 'gtceu:raw_galena', amount: [64, 64], consumeChance: 25, circuit: 2 },
        { bacteria: desulfoColony, ore: 'gtceu:raw_pentlandite', amount: [64, 64], consumeChance: 35, circuit: 3 },
        { bacteria: cauloColony, ore: 'gtceu:raw_monazite', amount: [64], consumeChance: 50, circuit: 1 },
        { bacteria: cauloColony, ore: 'gtceu:raw_bastnasite', amount: [64], consumeChance: 50, circuit: 2 },
        { bacteria: arcaneColony, ore: 'twilightforest:carminite', amount: [16], consumeChance: 50, circuit: 1 },
        { bacteria: arcaneColony, ore: 'twilightforest:fiery_blood', amount: [16], consumeChance: 50, circuit: 2 },
    ];

    const addLaylineOre = (row) => {
        const oreName = row.ore.split(':').pop();
        allthemods.recipes.gtceu.twilight_layline(`gregification:twilight_layline/${oreName}`)
            .chancedInput(row.bacteria, row.consumeChance * 100, 0)
            .itemOutputs(row.amount.map(count => `${count}x ${row.ore}`))
            .duration(laylineDuration)
            .EUt(laylineEut)
            .circuit(row.circuit)
            .dimension('twilightforest:twilight_forest');
    };

    laylineOres.forEach(addLaylineOre);

    allthemods.recipes.gtceu.bender('gregification:carminite_plate')
        .itemInputs('#forge:gems/carminite')
        .circuit(1)
        .itemOutputs('gtceu:carminite_plate')
        .duration(100)
        .EUt(MV);

    allthemods.recipes.gtceu.bender('gregification:dense_carminite_plate')
        .itemInputs('#forge:gems/carminite')
        .circuit(9)
        .itemOutputs('gtceu:dense_carminite_plate')
        .duration(100)
        .EUt(MV);
});