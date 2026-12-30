// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const fissionCasingDuration = 200
    const reflectorCasingDuration = 200
    const casingEut = ZPM

    const leadGlassDuration = 400
    const leadGlassTemp = 3600
    const leadGlassEut = IV

    const fuelRodDuration = 400
    const fuelRodEut = ZPM

    const burnDuration = 1200
    const burnAmps = 4
    const promethiumBurnAmps = 16

    const coolingDuration = 200
    const coolingEut = ZPM

    const spentRodDuration = 400
    const spentRodEut = ZPM

    const raffinateDuration = 600
    const raffinateEut = ZPM

    allthemods.recipes.gtceu.assembler('gregification:casings/fission_casing')
        .itemInputs(
            '#forge:frames/rhodium_plated_palladium',
            '4x #forge:double_plates/lead',
            '2x #forge:double_plates/hop_graphite',
            '2x #forge:plates/hafnium',
            '4x #forge:dusts/gadolinium'
        )
        .inputFluids('#forge:polybenzimidazole 288')
        .itemOutputs('4x gtceu:fission_casing')
        .duration(fissionCasingDuration)
        .EUt(casingEut);

    allthemods.recipes.gtceu.assembler('gregification:casings/fission_casing_boron')
        .itemInputs(
            '#forge:frames/rhodium_plated_palladium',
            '4x #forge:double_plates/lead',
            '2x #forge:double_plates/hop_graphite',
            '2x #forge:plates/hafnium',
            '2x #forge:dusts/boron_10'
        )
        .inputFluids('#forge:polybenzimidazole 288')
        .itemOutputs('8x gtceu:fission_casing')
        .duration(fissionCasingDuration)
        .EUt(casingEut);

    allthemods.recipes.gtceu.assembler('gregification:casings/beryllium_reflector_casing')
        .itemInputs(
            '#forge:frames/zirconium',
            '8x #forge:plates/beryllium',
            '4x #forge:plates/graphite',
            '4x #forge:screws/draconium'
        )
        .itemOutputs('4x gtceu:beryllium_reflector_casing')
        .duration(reflectorCasingDuration)
        .EUt(casingEut);

    allthemods.recipes.gtceu.electric_blast_furnace('gregification:casings/lead_glass')
        .itemInputs(
            'bigreactors:anglesite_crystal',
            '4x #forge:dusts/silicon_dioxide',
            '#forge:dusts/soda_ash'
        )
        .itemOutputs('4x gtceu:lead_glass')
        .outputFluids('gtceu:sulfur_dioxide 1000')
        .blastFurnaceTemp(leadGlassTemp)
        .duration(leadGlassDuration)
        .EUt(leadGlassEut);

    allthemods.recipes.gtceu.assembler('gregification:cell/mox_fuel_rod')
        .itemInputs(
            '4x #forge:plates/zirconium',
            '2x #forge:springs/zirconium',
            '2x #forge:rods/hop_graphite',
            '#forge:dusts/gadolinium'
        )
        .inputFluids('#forge:mox_fuel 8000')
        .itemOutputs('gtceu:mox_fuel_rod')
        .duration(fuelRodDuration)
        .EUt(fuelRodEut);

    allthemods.recipes.gtceu.assembler('gregification:cell/promethium_mox_fuel_rod')
        .itemInputs(
            'gtceu:mox_fuel_rod',
            '2x #forge:dusts/promethium',
            '2x #forge:plates/beryllium'
        )
        .itemOutputs('gtceu:promethium_mox_fuel_rod')
        .duration(fuelRodDuration)
        .EUt(fuelRodEut);

    allthemods.recipes.gtceu.mox_reactor('gregification:mox_reactor/mox_fuel_rod')
        .itemInputs('gtceu:mox_fuel_rod')
        .inputFluids('#forge:sodium_potassium 16000')
        .itemOutputs('gtceu:depleted_mox_fuel_rod')
        .outputFluids('gtceu:hot_sodium_potassium 16000', 'gtceu:xenon 2000', 'gtceu:krypton 1000')
        .duration(burnDuration)
        .EUt(-GTValues.V[GTValues.UV], burnAmps);

    allthemods.recipes.gtceu.mox_reactor('gregification:mox_reactor/promethium_mox_fuel_rod')
        .itemInputs('gtceu:promethium_mox_fuel_rod')
        .inputFluids('#forge:supercritical_carbon_dioxide 64000')
        .itemOutputs('gtceu:depleted_mox_fuel_rod', 'gtceu:carbon_14_dust', '2x gtceu:technetium_dust')
        .outputFluids('gtceu:carbon_dioxide 64000', 'gtceu:xenon 8000', 'gtceu:krypton 4000')
        .duration(burnDuration)
        .EUt(-GTValues.V[GTValues.UV], promethiumBurnAmps);

    const carbonDioxideDuration = 100
    const carbonDioxideEut = ZPM

    allthemods.recipes.gtceu.super_critical_heat_exchanger('gregification:sche/supercritical_carbon_dioxide')
        .inputFluids('#forge:carbon_dioxide 16000')
        .outputFluids('gtceu:supercritical_carbon_dioxide 16000')
        .duration(carbonDioxideDuration)
        .EUt(carbonDioxideEut);

    const carbonDiamondDuration = 200
    const carbonDiamondEut = ZPM

    allthemods.recipes.gtceu.industrial_boom_machine('gregification:industrial_boom_machine/carbon_14_diamond')
        .itemInputs('#forge:dusts/carbon_14')
        .inputFluids('#forge:liquid_boom 100')
        .itemOutputs('gtceu:carbon_14_diamond')
        .duration(carbonDiamondDuration)
        .EUt(carbonDiamondEut);

    allthemods.recipes.gtceu.super_critical_heat_exchanger('gregification:sche/hot_sodium_potassium')
        .inputFluids('#forge:hot_sodium_potassium 16000', '#forge:distilled_water 16000')
        .outputFluids('gtceu:sodium_potassium 16000', 'gtceu:steam 256000')
        .duration(coolingDuration)
        .EUt(coolingEut);

    allthemods.recipes.gtceu.large_chemical_reactor('gregification:cell_reprocess/mox_fuel_rod')
        .itemInputs('gtceu:depleted_mox_fuel_rod')
        .inputFluids('#forge:nitric_acid 8000')
        .itemOutputs('4x gtceu:zirconium_dust', '4x gtceu:uranium_dust')
        .outputFluids('gtceu:mox_raffinate 4000')
        .duration(spentRodDuration)
        .EUt(spentRodEut);

    allthemods.recipes.gtceu.centrifuge('gregification:waste_chain/mox_raffinate')
        .inputFluids('#forge:mox_raffinate 4000')
        .chancedOutput('gtceu:ruthenium_dust', 5000, 250)
        .chancedOutput('gtceu:technetium_dust', 4000, 250)
        .chancedOutput('gtceu:palladium_dust', 5000, 250)
        .chancedOutput('gtceu:promethium_dust', 10000, 0)
        .chancedOutput('gtceu:caesium_dust', 5000, 250)
        .chancedOutput('gtceu:americium_dust', 2500, 250)
        .outputFluids('gtceu:plutonium 288', 'gtceu:fissile_residue 1000', 'gtceu:lanthanide_raffinate 1000')
        .duration(raffinateDuration)
        .EUt(raffinateEut);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
