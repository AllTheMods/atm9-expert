// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const boraxDigestionDuration = 400
    const boraxDigestionEut = UV

    allthemods.recipes.gtceu.chemical_reactor('gregification:chemical_reactor/boric_acid_from_borax')
        .itemInputs('#forge:dusts/borax')
        .inputFluids('#forge:hydrochloric_acid 2000')
        .itemOutputs('4x gtceu:boric_acid_dust', '2x gtceu:salt_dust')
        .outputFluids('minecraft:water 5000')
        .duration(boraxDigestionDuration)
        .EUt(boraxDigestionEut);

    const boronOxidationDuration = 400
    const boronOxidationEut = UV

    allthemods.recipes.gtceu.chemical_reactor('gregification:chemical_reactor/boric_acid_from_boron')
        .itemInputs('#forge:dusts/boron')
        .inputFluids('minecraft:water 3000')
        .itemOutputs('gtceu:boric_acid_dust')
        .outputFluids('gtceu:hydrogen 3000')
        .duration(boronOxidationDuration)
        .EUt(boronOxidationEut);

    const boronTrioxideDuration = 1200
    const boronTrioxideTemp = 10800
    const boronTrioxideEut = UHV

    allthemods.recipes.gtceu.electric_blast_furnace('gregification:electric_blast_furnace/boron_trioxide')
        .itemInputs('4x #forge:dusts/boric_acid')
        .itemOutputs('2x gtceu:boron_trioxide_dust')
        .outputFluids('minecraft:water 6000')
        .blastFurnaceTemp(boronTrioxideTemp)
        .duration(boronTrioxideDuration)
        .EUt(boronTrioxideEut);

    const boronNitrideDuration = 600
    const boronNitrideEut = UHV

    allthemods.recipes.gtceu.chemical_reactor('gregification:chemical_reactor/boron_nitride')
        .itemInputs('#forge:dusts/boron_trioxide')
        .inputFluids('#forge:ammonia 2000')
        .itemOutputs('2x gtceu:boron_nitride_dust')
        .outputFluids('minecraft:water 3000')
        .duration(boronNitrideDuration)
        .EUt(boronNitrideEut);

    const trimethylBorateDuration = 400
    const trimethylBorateEut = UV

    allthemods.recipes.gtceu.chemical_reactor('gregification:chemical_reactor/trimethyl_borate')
        .itemInputs('#forge:dusts/boric_acid')
        .inputFluids('#forge:methanol 3000')
        .outputFluids('gtceu:trimethyl_borate 1000', 'minecraft:water 3000')
        .duration(trimethylBorateDuration)
        .EUt(trimethylBorateEut);

    const sodiumHydrideDuration = 200
    const sodiumHydrideEut = UHV

    allthemods.recipes.gtceu.chemical_reactor('gregification:chemical_reactor/sodium_hydride')
        .itemInputs('#forge:dusts/sodium')
        .inputFluids('#forge:hydrogen 1000')
        .itemOutputs('gtceu:sodium_hydride_dust')
        .duration(sodiumHydrideDuration)
        .EUt(sodiumHydrideEut);

    const sodiumBorohydrideDuration = 600
    const sodiumBorohydrideEut = UHV

    allthemods.recipes.gtceu.chemical_reactor('gregification:chemical_reactor/sodium_borohydride')
        .itemInputs('4x #forge:dusts/sodium_hydride')
        .inputFluids('#forge:trimethyl_borate 1000')
        .itemOutputs('gtceu:sodium_borohydride_dust', '3x gtceu:sodium_methoxide_dust')
        .duration(sodiumBorohydrideDuration)
        .EUt(sodiumBorohydrideEut);

    const methoxideHydrolysisDuration = 200
    const methoxideHydrolysisEut = UV

    allthemods.recipes.gtceu.chemical_reactor('gregification:chemical_reactor/sodium_methoxide_hydrolysis')
        .itemInputs('#forge:dusts/sodium_methoxide')
        .inputFluids('minecraft:water 1000')
        .itemOutputs('gtceu:sodium_hydroxide_dust')
        .outputFluids('gtceu:methanol 1000')
        .duration(methoxideHydrolysisDuration)
        .EUt(methoxideHydrolysisEut);

    const ammoniaBoraneDuration = 600
    const ammoniaBoraneEut = UHV

    allthemods.recipes.gtceu.chemical_reactor('gregification:chemical_reactor/ammonia_borane')
        .itemInputs('#forge:dusts/sodium_borohydride', '#forge:dusts/ammonium_chloride')
        .itemOutputs('gtceu:ammonia_borane_dust', 'gtceu:salt_dust')
        .outputFluids('gtceu:hydrogen 2000')
        .duration(ammoniaBoraneDuration)
        .EUt(ammoniaBoraneEut);

    const lanthanumHydrideDuration = 400
    const lanthanumHydrideEut = UHV

    allthemods.recipes.gtceu.chemical_reactor('gregification:chemical_reactor/lanthanum_hydride')
        .itemInputs('#forge:dusts/lanthanum')
        .inputFluids('#forge:hydrogen 3000')
        .itemOutputs('gtceu:lanthanum_hydride_dust')
        .duration(lanthanumHydrideDuration)
        .EUt(lanthanumHydrideEut);

    const lanthanumSuperhydrideDuration = 1200
    const lanthanumSuperhydrideEut = UEV

    allthemods.recipes.gtceu.gravity_press('gregification:gravity_press/lanthanum_superhydride')
        .itemInputs('6x #forge:dusts/lanthanum_hydride', '7x #forge:dusts/ammonia_borane')
        .itemOutputs('6x gtceu:lanthanum_superhydride_dust', '7x gtceu:boron_nitride_dust')
        .circuit(5)
        .duration(lanthanumSuperhydrideDuration)
        .EUt(lanthanumSuperhydrideEut);

    const boronCarbideDuration = 1600
    const boronCarbideTemp = 11200
    const boronCarbideEut = UHV

    allthemods.recipes.gtceu.electric_blast_furnace('gregification:electric_blast_furnace/boron_carbide')
        .itemInputs('2x #forge:dusts/boron_trioxide', '7x #forge:dusts/carbon')
        .itemOutputs('gtceu:boron_carbide_dust')
        .outputFluids('gtceu:carbon_monoxide 6000')
        .blastFurnaceTemp(boronCarbideTemp)
        .duration(boronCarbideDuration)
        .EUt(boronCarbideEut);

    const hafniumDioxideDuration = 400
    const hafniumDioxideEut = UHV

    allthemods.recipes.gtceu.chemical_reactor('gregification:chemical_reactor/hafnium_dioxide')
        .itemInputs('#forge:dusts/hafnium')
        .inputFluids('#forge:oxygen 2000')
        .itemOutputs('gtceu:hafnium_dioxide_dust')
        .duration(hafniumDioxideDuration)
        .EUt(hafniumDioxideEut);

    const hafniumDiborideDuration = 2400
    const hafniumDiborideTemp = 12800
    const hafniumDiborideEut = UEV

    allthemods.recipes.gtceu.electric_blast_furnace('gregification:electric_blast_furnace/hafnium_diboride')
        .itemInputs('2x #forge:dusts/hafnium_dioxide', '#forge:dusts/boron_carbide', '3x #forge:dusts/carbon')
        .itemOutputs('2x gtceu:hafnium_diboride_dust')
        .outputFluids('gtceu:carbon_monoxide 4000')
        .blastFurnaceTemp(hafniumDiborideTemp)
        .duration(hafniumDiborideDuration)
        .EUt(hafniumDiborideEut);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
