// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const bloomDuration = 600
    const bloomFluidDuration = 600

    const inferiumEut = MV
    const prudentiumEut = HV
    const tertiumEut = EV
    const imperiumEut = IV
    const supremiumEut = LuV
    const insaniumEut = ZPM
    const extremiumEut = UV
    const etheriumEut = UHV
    const diviniumEut = UEV

    const essenceBloomDuration = 1200
    const essenceBloomEut = MV

    allthemods.recipes.gtceu.assembler('gregification:craft_essence_bloom')
        .itemInputs(
            'gtceu:mv_machine_hull',
            '4x #gtceu:circuits/mv',
            '2x gtceu:mv_electric_pump',
            '4x gtceu:mv_electric_piston',
            '2x gtceu:mv_robot_arm',
            '9x mysticalagriculture:inferium_farmland',
            '4x gtceu:steel_pipe_casing',
            '16x gtceu:solid_machine_casing'
        )
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('gtceu:essence_bloom')
        .duration(essenceBloomDuration)
        .EUt(essenceBloomEut);

    const essenceNutrientDuration = 200
    const essenceNutrientEut = MV

    allthemods.recipes.gtceu.mixer('gregification:mixer/essence_nutrient')
        .itemInputs('4x mysticalagriculture:mystical_fertilizer', '4x #forge:dusts/prosperity')
        .inputFluids('minecraft:water 16000')
        .outputFluids('gtceu:essence_nutrient 16000')
        .duration(essenceNutrientDuration)
        .EUt(essenceNutrientEut);

    const spentNutrientDuration = 200
    const spentNutrientEut = MV

    allthemods.recipes.gtceu.centrifuge('gregification:centrifuge/spent_nutrient')
        .inputFluids('#forge:spent_nutrient 1000')
        .outputFluids('gtceu:essence_nutrient 500', 'minecraft:water 500')
        .duration(spentNutrientDuration)
        .EUt(spentNutrientEut);

    allthemods.recipes.gtceu.essence_bloom('gregification:essence_bloom/inferium')
        .notConsumable('64x mysticalagriculture:inferium_seeds')
        .inputFluids('#forge:essence_nutrient 500')
        .itemOutputs('64x mysticalagriculture:inferium_essence', '64x mysticalagriculture:inferium_essence', '64x mysticalagriculture:inferium_essence', '64x mysticalagriculture:inferium_essence')
        .outputFluids('gtceu:spent_nutrient 500')
        .circuit(1)
        .duration(bloomDuration)
        .EUt(inferiumEut);

    allthemods.recipes.gtceu.essence_bloom('gregification:essence_bloom/inferium_fluid')
        .notConsumable('64x mysticalagriculture:inferium_seeds')
        .inputFluids('#forge:essence_nutrient 250')
        .outputFluids('gtceu:inferium_essence 18432', 'gtceu:spent_nutrient 250')
        .circuit(11)
        .duration(bloomFluidDuration)
        .EUt(inferiumEut);

    allthemods.recipes.gtceu.essence_bloom('gregification:essence_bloom/prudentium')
        .notConsumable('64x mysticalagriculture:inferium_seeds')
        .inputFluids('#forge:essence_nutrient 1000', '#forge:inferium_essence 18432')
        .itemOutputs('64x mysticalagriculture:prudentium_essence', '64x mysticalagriculture:prudentium_essence', '64x mysticalagriculture:prudentium_essence', '64x mysticalagriculture:prudentium_essence')
        .outputFluids('gtceu:spent_nutrient 1000')
        .circuit(2)
        .duration(bloomDuration)
        .EUt(prudentiumEut);

    allthemods.recipes.gtceu.essence_bloom('gregification:essence_bloom/prudentium_fluid')
        .notConsumable('64x mysticalagriculture:inferium_seeds')
        .inputFluids('#forge:essence_nutrient 500', '#forge:inferium_essence 9216')
        .outputFluids('gtceu:prudentium_essence 18432', 'gtceu:spent_nutrient 500')
        .circuit(12)
        .duration(bloomFluidDuration)
        .EUt(prudentiumEut);

    allthemods.recipes.gtceu.essence_bloom('gregification:essence_bloom/tertium')
        .notConsumable('64x mysticalagriculture:inferium_seeds')
        .inputFluids('#forge:essence_nutrient 1500', '#forge:prudentium_essence 18432')
        .itemOutputs('64x mysticalagriculture:tertium_essence', '64x mysticalagriculture:tertium_essence', '64x mysticalagriculture:tertium_essence', '64x mysticalagriculture:tertium_essence')
        .outputFluids('gtceu:spent_nutrient 1500')
        .circuit(3)
        .duration(bloomDuration)
        .EUt(tertiumEut);

    allthemods.recipes.gtceu.essence_bloom('gregification:essence_bloom/tertium_fluid')
        .notConsumable('64x mysticalagriculture:inferium_seeds')
        .inputFluids('#forge:essence_nutrient 750', '#forge:prudentium_essence 9216')
        .outputFluids('gtceu:tertium_essence 18432', 'gtceu:spent_nutrient 750')
        .circuit(13)
        .duration(bloomFluidDuration)
        .EUt(tertiumEut);

    allthemods.recipes.gtceu.essence_bloom('gregification:essence_bloom/imperium')
        .notConsumable('64x mysticalagriculture:inferium_seeds')
        .inputFluids('#forge:essence_nutrient 2000', '#forge:tertium_essence 18432')
        .itemOutputs('64x mysticalagriculture:imperium_essence', '64x mysticalagriculture:imperium_essence', '64x mysticalagriculture:imperium_essence', '64x mysticalagriculture:imperium_essence')
        .outputFluids('gtceu:spent_nutrient 2000')
        .circuit(4)
        .duration(bloomDuration)
        .EUt(imperiumEut);

    allthemods.recipes.gtceu.essence_bloom('gregification:essence_bloom/imperium_fluid')
        .notConsumable('64x mysticalagriculture:inferium_seeds')
        .inputFluids('#forge:essence_nutrient 1000', '#forge:tertium_essence 9216')
        .outputFluids('gtceu:imperium_essence 18432', 'gtceu:spent_nutrient 1000')
        .circuit(14)
        .duration(bloomFluidDuration)
        .EUt(imperiumEut);

    allthemods.recipes.gtceu.essence_bloom('gregification:essence_bloom/supremium')
        .notConsumable('64x mysticalagriculture:inferium_seeds')
        .inputFluids('#forge:essence_nutrient 2500', '#forge:imperium_essence 18432')
        .itemOutputs('64x mysticalagriculture:supremium_essence', '64x mysticalagriculture:supremium_essence', '64x mysticalagriculture:supremium_essence', '64x mysticalagriculture:supremium_essence')
        .outputFluids('gtceu:spent_nutrient 2500')
        .circuit(5)
        .duration(bloomDuration)
        .EUt(supremiumEut);

    allthemods.recipes.gtceu.essence_bloom('gregification:essence_bloom/supremium_fluid')
        .notConsumable('64x mysticalagriculture:inferium_seeds')
        .inputFluids('#forge:essence_nutrient 1250', '#forge:imperium_essence 9216')
        .outputFluids('gtceu:supremium_essence 18432', 'gtceu:spent_nutrient 1250')
        .circuit(15)
        .duration(bloomFluidDuration)
        .EUt(supremiumEut);

    allthemods.recipes.gtceu.essence_bloom('gregification:essence_bloom/insanium')
        .notConsumable('64x mysticalagriculture:inferium_seeds')
        .inputFluids('#forge:essence_nutrient 3000', '#forge:supremium_essence 18432')
        .itemOutputs('64x mysticalagradditions:insanium_essence', '64x mysticalagradditions:insanium_essence', '64x mysticalagradditions:insanium_essence', '64x mysticalagradditions:insanium_essence')
        .outputFluids('gtceu:spent_nutrient 3000')
        .circuit(6)
        .duration(bloomDuration)
        .EUt(insaniumEut);

    allthemods.recipes.gtceu.essence_bloom('gregification:essence_bloom/insanium_fluid')
        .notConsumable('64x mysticalagriculture:inferium_seeds')
        .inputFluids('#forge:essence_nutrient 1500', '#forge:supremium_essence 9216')
        .outputFluids('gtceu:insanium_essence 18432', 'gtceu:spent_nutrient 1500')
        .circuit(16)
        .duration(bloomFluidDuration)
        .EUt(insaniumEut);

    allthemods.recipes.gtceu.essence_bloom('gregification:essence_bloom/extremium')
        .notConsumable('64x mysticalagriculture:inferium_seeds')
        .inputFluids('#forge:essence_nutrient 3500', '#forge:insanium_essence 18432')
        .itemOutputs('64x mysticalexpansion:extremium_essence', '64x mysticalexpansion:extremium_essence', '64x mysticalexpansion:extremium_essence', '64x mysticalexpansion:extremium_essence')
        .outputFluids('gtceu:spent_nutrient 3500')
        .circuit(7)
        .duration(bloomDuration)
        .EUt(extremiumEut);

    allthemods.recipes.gtceu.essence_bloom('gregification:essence_bloom/extremium_fluid')
        .notConsumable('64x mysticalagriculture:inferium_seeds')
        .inputFluids('#forge:essence_nutrient 1750', '#forge:insanium_essence 9216')
        .outputFluids('gtceu:extremium_essence 18432', 'gtceu:spent_nutrient 1750')
        .circuit(17)
        .duration(bloomFluidDuration)
        .EUt(extremiumEut);

    allthemods.recipes.gtceu.essence_bloom('gregification:essence_bloom/etherium')
        .notConsumable('64x mysticalagriculture:inferium_seeds')
        .inputFluids('#forge:essence_nutrient 4000', '#forge:extremium_essence 18432')
        .itemOutputs('64x mysticalexpansion:etherium_essence', '64x mysticalexpansion:etherium_essence', '64x mysticalexpansion:etherium_essence', '64x mysticalexpansion:etherium_essence')
        .outputFluids('gtceu:spent_nutrient 4000')
        .circuit(8)
        .duration(bloomDuration)
        .EUt(etheriumEut);

    allthemods.recipes.gtceu.essence_bloom('gregification:essence_bloom/etherium_fluid')
        .notConsumable('64x mysticalagriculture:inferium_seeds')
        .inputFluids('#forge:essence_nutrient 2000', '#forge:extremium_essence 9216')
        .outputFluids('gtceu:etherium_essence 18432', 'gtceu:spent_nutrient 2000')
        .circuit(18)
        .duration(bloomFluidDuration)
        .EUt(etheriumEut);

    allthemods.recipes.gtceu.essence_bloom('gregification:essence_bloom/divinium')
        .notConsumable('64x mysticalagriculture:inferium_seeds')
        .inputFluids('#forge:essence_nutrient 4500', '#forge:etherium_essence 18432')
        .itemOutputs('64x mysticalexpansion:divinium_essence', '64x mysticalexpansion:divinium_essence', '64x mysticalexpansion:divinium_essence', '64x mysticalexpansion:divinium_essence')
        .outputFluids('gtceu:spent_nutrient 4500')
        .circuit(9)
        .duration(bloomDuration)
        .EUt(diviniumEut);

    allthemods.recipes.gtceu.essence_bloom('gregification:essence_bloom/divinium_fluid')
        .notConsumable('64x mysticalagriculture:inferium_seeds')
        .inputFluids('#forge:essence_nutrient 2250', '#forge:etherium_essence 9216')
        .outputFluids('gtceu:divinium_essence 18432', 'gtceu:spent_nutrient 2250')
        .circuit(19)
        .duration(bloomFluidDuration)
        .EUt(diviniumEut);
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.