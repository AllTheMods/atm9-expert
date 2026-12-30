// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const heliumRecombinationDuration = 200
    const heliumRecombinationEut = UEV

    allthemods.recipes.gtceu.magnetic_containment_chamber('gregification:magnetic_containment_chamber/helium_recombination')
        .itemInputs('64x gtceu:proton', '64x gtceu:neutron', '64x gtceu:electron')
        .outputFluids('gtceu:helium 32000')
        .duration(heliumRecombinationDuration)
        .EUt(heliumRecombinationEut);

    const rawStarPlasmaDuration = 1200
    const rawStarPlasmaEut = UEV

    allthemods.recipes.gtceu.star_harpoon('gregification:star_harpoon/raw_star_plasma')
        .itemInputs('gtceu:stellar_harpoon')
        .inputFluids('#forge:neutron_superfluid 250')
        .outputFluids('gtceu:raw_star_plasma 16000')
        .duration(rawStarPlasmaDuration)
        .EUt(rawStarPlasmaEut);

    const fractionalGasSeparatorRawStarPlasmaDuration = 600
    const fractionalGasSeparatorRawStarPlasmaEut = UEV

    allthemods.recipes.gtceu.fractional_gas_separator('gregification:fractional_gas_separator/raw_star_plasma')
        .inputFluids('#forge:raw_star_plasma 16000')
        .outputFluids('gtceu:stellar_corona_plasma 8000', 'gtceu:stellar_mantle_plasma 6000', 'gtceu:stellar_core_plasma 2000')
        .duration(fractionalGasSeparatorRawStarPlasmaDuration)
        .EUt(fractionalGasSeparatorRawStarPlasmaEut);

    const cosmicNeutroniumDuration = 1200
    const cosmicNeutroniumEut = UEV

    allthemods.recipes.gtceu.gravity_press('gregification:gravity_press/cosmic_neutronium')
        .itemInputs('64x #forge:ingots/neutronium')
        .inputFluids('#forge:stellar_core_plasma 2000')
        .itemOutputs('16x gtceu:cosmic_neutronium_ingot')
        .circuit(4)
        .duration(cosmicNeutroniumDuration)
        .EUt(cosmicNeutroniumEut);

    const netherStarSingularityDuration = 1200
    const netherStarSingularityEut = UEV

    allthemods.recipes.gtceu.black_hole_compressor('gregification:black_hole_compressor/nether_star_singularity')
        .itemInputs(
            'gtceu:core_singularity',
            '8192x minecraft:nether_star',
            Item.of('projecte:klein_star_sphere', '{StoredEMC:12800000L}').weakNBT(),
            '4x projecte:red_matter'
        )
        .inputFluids('#forge:stellar_corona_plasma 2000')
        .itemOutputs('gtceu:nether_star_singularity')
        .duration(netherStarSingularityDuration)
        .EUt(netherStarSingularityEut);

    const bottledNothingDuration = 600
    const bottledNothingEut = UEV

    allthemods.recipes.gtceu.klein_bottle('gregification:klein_bottle/bottled_nothing')
        .itemInputs('projecte:klein_star_sphere', 'gtceu:void_sample')
        .inputFluids('#forge:neutron_superfluid 100')
        .itemOutputs('gtceu:bottled_nothing')
        .circuit(1)
        .duration(bottledNothingDuration)
        .EUt(bottledNothingEut);

    const primaMateriaDuration = 600
    const primaMateriaEut = UEV

    allthemods.recipes.gtceu.philosophers_crucible('gregification:philosophers_crucible/prima_materia')
        .itemInputs('4x projecte:red_matter', '4x projecte:aeternalis_fuel', '16x projecte:high_covalence_dust')
        .inputFluids('#forge:stellar_mantle_plasma 4000')
        .outputFluids('gtceu:prima_materia 4000')
        .circuit(1)
        .duration(primaMateriaDuration)
        .EUt(primaMateriaEut);

    const rawNullsteelDuration = 1200
    const rawNullsteelEut = UEV

    allthemods.recipes.gtceu.alloy_blast_smelter('gregification:alloy_blast_smelter/raw_nullsteel')
        .itemInputs('16x #forge:ingots/cosmic_neutronium', '4x #forge:dusts/degenerate_carbon', '12x #forge:dusts/corrosive_etrium_alloy')
        .inputFluids('#forge:prima_materia 1000')
        .outputFluids('gtceu:raw_nullsteel 4608')
        .blastFurnaceTemp(COIL_TEMPS.DRACONIUM_AWAKENED)
        .duration(rawNullsteelDuration)
        .EUt(rawNullsteelEut);

    const amorphousNullsteelDuration = 1200
    const amorphousNullsteelEut = UEV

    allthemods.recipes.gtceu.drop_tower('gregification:drop_tower/amorphous_nullsteel')
        .itemInputs('4x gtceu:bottled_nothing')
        .inputFluids('#forge:raw_nullsteel 4608', '#forge:super_coolant 16000')
        .itemOutputs('32x gtceu:amorphous_nullsteel_ingot', '4x projecte:klein_star_sphere')
        .circuit(1)
        .duration(amorphousNullsteelDuration)
        .EUt(amorphousNullsteelEut);

    const nullsteelDuration = 1200
    const nullsteelEut = UEV

    allthemods.recipes.gtceu.crystal_growth_chamber('gregification:crystal_growth_chamber/nullsteel')
        .itemInputs('32x gtceu:amorphous_nullsteel_ingot')
        .inputFluids('#forge:stellar_corona_plasma 2000')
        .stage(95, null, false, '32x gtceu:amorphous_nullsteel_ingot')
        .stage(90, null, false, '32x gtceu:amorphous_nullsteel_ingot')
        .stage(85, null, false, '32x gtceu:amorphous_nullsteel_ingot')
        .stage(80, '32x gtceu:nullsteel_ingot', false, '32x gtceu:amorphous_nullsteel_ingot')
        .addData('ebf_temp', COIL_TEMPS.DRACONIUM_AWAKENED)
        .duration(nullsteelDuration)
        .EUt(nullsteelEut);

    const squeezedLightDuration = 600
    const squeezedLightEut = UEV

    allthemods.recipes.gtceu.light_squeezer('gregification:light_squeezer/squeezed_light')
        .itemInputs('gtceu:photon', '#forge:dusts/lithium_niobate')
        .inputFluids('#forge:neutron_superfluid 50')
        .outputFluids('gtceu:squeezed_light 400')
        .circuit(1)
        .duration(squeezedLightDuration)
        .EUt(squeezedLightEut);

    const liquidLightDuration = 1200
    const liquidLightEut = UEV

    allthemods.recipes.gtceu.light_squeezer('gregification:light_squeezer/liquid_light')
        .itemInputs('#forge:dusts/caesium')
        .inputFluids('#forge:squeezed_light 400')
        .outputFluids('gtceu:liquid_light 200')
        .circuit(2)
        .duration(liquidLightDuration)
        .EUt(liquidLightEut);
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.