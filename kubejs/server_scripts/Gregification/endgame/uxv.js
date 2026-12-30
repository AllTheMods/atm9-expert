// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const superheavySingularityDuration = 1200
    const superheavySingularityEut = UXV

    allthemods.recipes.gtceu.black_hole_compressor('gregification:black_hole_compressor/superheavy_singularity')
        .itemInputs(
            'gtceu:core_singularity',
            '4x gtceu:bare_unbinilium_nucleus',
            '4x gtceu:bare_unbihexium_nucleus',
            '2x gtceu:neutron_star_fragment',
            '16x gtceu:neutrino'
        )
        .inputFluids('#forge:negative_energy 500')
        .itemOutputs('gtceu:superheavy_singularity')
        .duration(superheavySingularityDuration)
        .EUt(superheavySingularityEut);

    const unhexquadiumNucleusDuration = 300
    const unhexquadiumNucleusEut = UXV

    allthemods.recipes.gtceu.nucleus_forge('gregification:nucleus_forge/unhexquadium_nucleus')
        .itemInputs('164x gtceu:proton', '318x gtceu:neutron', '64x gtceu:gluon')
        .chancedOutput('gtceu:bare_unhexquadium_nucleus', 500, 0)
        .circuit(3)
        .duration(unhexquadiumNucleusDuration)
        .EUt(unhexquadiumNucleusEut);

    const unbiniliumDustDuration = 200
    const unbiniliumDustEut = UXV

    allthemods.recipes.gtceu.orbital_weaver('gregification:orbital_weaver/unbinilium_dust')
        .itemInputs('gtceu:bare_unbinilium_nucleus', '120x gtceu:electron', '8x gtceu:photon')
        .itemOutputs('gtceu:unbinilium_dust')
        .circuit(1)
        .duration(unbiniliumDustDuration)
        .EUt(unbiniliumDustEut);

    const unbihexiumDustDuration = 600
    const unbihexiumDustEut = UXV

    allthemods.recipes.gtceu.orbital_weaver('gregification:orbital_weaver/unbihexium_dust')
        .itemInputs('gtceu:bare_unbihexium_nucleus', '126x gtceu:electron', '8x gtceu:photon')
        .itemOutputs('gtceu:unbihexium_dust')
        .circuit(2)
        .duration(unbihexiumDustDuration)
        .EUt(unbihexiumDustEut);

    const unhexquadiumDustDuration = 1200
    const unhexquadiumDustEut = UXV

    allthemods.recipes.gtceu.orbital_weaver('gregification:orbital_weaver/unhexquadium_dust')
        .itemInputs(
            'gtceu:bare_unhexquadium_nucleus',
            '164x gtceu:electron',
            '16x gtceu:photon',
            '4x gtceu:tachyon'
        )
        .chancedInput('gtceu:w_boson', 2500, 0)
        .chancedInput('gtceu:z_boson', 2500, 0)
        .itemOutputs('gtceu:unhexquadium_dust')
        .circuit(3)
        .duration(unhexquadiumDustDuration)
        .EUt(unhexquadiumDustEut);

    const splinterDustDuration = 600
    const splinterDustEut = UXV

    allthemods.recipes.gtceu.gravity_press('gregification:gravity_press/splinter_dust')
        .itemInputs('gtceu:foreign_shard', 'gtceu:neutron_star_fragment')
        .itemOutputs('16x gtceu:splinter_dust')
        .circuit(2)
        .duration(splinterDustDuration)
        .EUt(splinterDustEut);

    const cosmicSeedDuration = 2400
    const cosmicSeedEut = UXV

    allthemods.recipes.gtceu.universe_nursery('gregification:universe_nursery/cosmic_seed')
        .itemInputs(
            'gtceu:quark_knot',
            'gtceu:lepton_knot',
            'gtceu:force_knot',
            'gtceu:graviton',
            '4x gtceu:tachyon'
        )
        .inputFluids('#forge:prima_materia 4000', '#forge:primordial_plasma 1000')
        .itemOutputs('gtceu:cosmic_seed')
        .circuit(1)
        .duration(cosmicSeedDuration)
        .EUt(cosmicSeedEut);

    const newbornUniverseDuration = 1200
    const newbornUniverseEut = UXV

    allthemods.recipes.gtceu.universe_nursery('gregification:universe_nursery/newborn_universe')
        .itemInputs(
            'gtceu:cosmic_seed',
            '4x #forge:dusts/splinter',
            '4x gtceu:bare_unbinilium_nucleus',
            '2x #forge:dusts/klein'
        )
        .inputFluids('#forge:squeezed_light 400', '#forge:negative_energy 500')
        .itemOutputs('gtceu:newborn_universe')
        .circuit(2)
        .duration(newbornUniverseDuration)
        .EUt(newbornUniverseEut);

    const newbornUniverseFromDustDuration = 1200
    const newbornUniverseFromDustEut = UXV

    allthemods.recipes.gtceu.universe_nursery('gregification:universe_nursery/newborn_universe_from_dust')
        .itemInputs('4x #forge:dusts/dead_universe', 'gtceu:bare_unbinilium_nucleus')
        .inputFluids('#forge:prima_materia 1000', '#forge:squeezed_light 400')
        .itemOutputs('gtceu:newborn_universe')
        .circuit(3)
        .duration(newbornUniverseFromDustDuration)
        .EUt(newbornUniverseFromDustEut);

    const everglassBouleDuration = 600
    const everglassBouleEut = UXV

    allthemods.recipes.gtceu.resonance_twins('gregification:resonance_twins/everglass_boule')
        .itemInputs('gtceu:newborn_universe')
        .inputFluids('#forge:negative_energy 1000', '#forge:stellar_corona_plasma 2000')
        .stage(95, null, false, '4x gtceu:dead_universe_dust')
        .stage(90, null, false, '4x gtceu:dead_universe_dust')
        .stage(85, null, false, '4x gtceu:dead_universe_dust')
        .stage(80, null, false, '4x gtceu:dead_universe_dust')
        .stage(75, 'gtceu:everglass_boule', false, '4x gtceu:dead_universe_dust')
        .circuit(1)
        .duration(everglassBouleDuration)
        .EUt(everglassBouleEut);

    const everglassPlateDuration = 400
    const everglassPlateEut = UXV

    allthemods.recipes.gtceu.rift_cutter('gregification:rift_cutter/everglass_plate')
        .itemInputs('gtceu:everglass_boule', '#forge:gems/mirror_diamond')
        .inputFluids('#forge:liquid_light 100')
        .itemOutputs('32x gtceu:everglass_plate', '2x gtceu:dead_universe_dust')
        .circuit(3)
        .duration(everglassPlateDuration)
        .EUt(everglassPlateEut);

    const superheavyAshDuration = 200
    const superheavyAshEut = UXV

    allthemods.recipes.gtceu.baryonic_separator('gregification:baryonic_separator/superheavy_ash')
        .itemInputs('gtceu:superheavy_ash')
        .inputFluids('#forge:purest_water 1000')
        .itemOutputs('64x gtceu:proton', '64x gtceu:neutron', '32x gtceu:neutron')
        .duration(superheavyAshDuration)
        .EUt(superheavyAshEut);

    const infinityShardDuration = 1200
    const infinityShardEut = UXV

    allthemods.recipes.gtceu.rift_cutter('gregification:rift_cutter/infinity_shard')
        .itemInputs('#forge:singularities/infinity')
        .inputFluids('#forge:molten_spacetime 1152')
        .itemOutputs('16x gtceu:infinity_shard')
        .circuit(2)
        .duration(infinityShardDuration)
        .EUt(infinityShardEut);

    const crudeInfinityDuration = 1200
    const crudeInfinityEut = UXV

    allthemods.recipes.gtceu.philosophers_crucible('gregification:philosophers_crucible/crude_infinity')
        .itemInputs('16x gtceu:infinity_shard')
        .inputFluids('#forge:prima_materia 4000')
        .outputFluids('gtceu:crude_infinity 16000')
        .circuit(2)
        .duration(crudeInfinityDuration)
        .EUt(crudeInfinityEut);

    const fractionalGasSeparatorCrudeInfinityDuration = 1200
    const fractionalGasSeparatorCrudeInfinityEut = UXV

    allthemods.recipes.gtceu.fractional_gas_separator('gregification:fractional_gas_separator/crude_infinity')
        .inputFluids('#forge:crude_infinity 16000')
        .outputFluids('gtceu:positive_infinity 8000', 'gtceu:infinite_residue 6000', 'gtceu:prima_materia 2000')
        .duration(fractionalGasSeparatorCrudeInfinityDuration)
        .EUt(fractionalGasSeparatorCrudeInfinityEut);

    const finitePlasmaDuration = 1200
    const finitePlasmaEut = UXV

    allthemods.recipes.gtceu.magnetic_containment_chamber('gregification:magnetic_containment_chamber/finite_plasma')
        .inputFluids('#forge:positive_infinity 8000', '#forge:negative_energy 1000')
        .outputFluids('gtceu:finite_plasma 4000')
        .duration(finitePlasmaDuration)
        .EUt(finitePlasmaEut);

    const finiteInfinityDuration = 1200
    const finiteInfinityEut = UXV

    allthemods.recipes.gtceu.drop_tower('gregification:drop_tower/finite_infinity')
        .itemInputs('gtceu:bottled_nothing')
        .inputFluids('#forge:finite_plasma 4000', '#forge:super_coolant 16000')
        .itemOutputs('12x gtceu:finite_infinity', 'projecte:klein_star_sphere')
        .circuit(2)
        .duration(finiteInfinityDuration)
        .EUt(finiteInfinityEut);

    const infinityShardFromResidueDuration = 600
    const infinityShardFromResidueEut = UXV

    allthemods.recipes.gtceu.philosophers_crucible('gregification:philosophers_crucible/infinity_shard_from_residue')
        .inputFluids('#forge:infinite_residue 6000', '#forge:liquid_light 200')
        .itemOutputs('4x gtceu:infinity_shard')
        .circuit(3)
        .duration(infinityShardFromResidueDuration)
        .EUt(infinityShardFromResidueEut);
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.