// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const kleinDustDuration = 600
    const kleinDustEut = UIV

    allthemods.recipes.gtceu.klein_bottle('gregification:klein_bottle/klein_dust')
        .itemInputs(Item.of('projecte:klein_star_omega', '{StoredEMC:51200000L}').weakNBT())
        .itemOutputs('4x gtceu:klein_dust')
        .circuit(2)
        .duration(kleinDustDuration)
        .EUt(kleinDustEut);

    const moltenSpacetimeDuration = 1200
    const moltenSpacetimeEut = UIV

    allthemods.recipes.gtceu.rift_cutter('gregification:rift_cutter/molten_spacetime')
        .itemInputs('gtceu:graviton', '2x #forge:dusts/klein')
        .inputFluids('#forge:negative_energy 1000')
        .outputFluids('gtceu:molten_spacetime 4608')
        .circuit(1)
        .duration(moltenSpacetimeDuration)
        .EUt(moltenSpacetimeEut);

    const rawErgolithSlabDuration = 1200
    const rawErgolithSlabEut = UIV

    allthemods.recipes.gtceu.black_hole_compressor('gregification:black_hole_compressor/raw_ergolith_slab')
        .itemInputs(
            '16x #forge:dusts/horizon',
            '32x #forge:dusts/bedrockium',
            '8x #forge:dusts/tenebrium',
            '4x #forge:dusts/adamantium'
        )
        .inputFluids('#forge:molten_spacetime 4608', '#forge:negative_energy 500')
        .itemOutputs('4x gtceu:raw_ergolith_slab')
        .duration(rawErgolithSlabDuration)
        .EUt(rawErgolithSlabEut);

    const firedErgolithSlabDuration = 600
    const firedErgolithSlabEut = UIV

    allthemods.recipes.gtceu.eon_kiln('gregification:eon_kiln/fired_ergolith_slab')
        .itemInputs('gtceu:raw_ergolith_slab')
        .inputFluids('#forge:stellar_mantle_plasma 1000')
        .stage(92, null, false, 'gtceu:raw_ergolith_slab')
        .stage(88, null, false, 'gtceu:raw_ergolith_slab')
        .stage(84, null, false, 'gtceu:raw_ergolith_slab')
        .stage(80, null, false, 'gtceu:raw_ergolith_slab')
        .stage(76, 'gtceu:fired_ergolith_slab', false, 'gtceu:raw_ergolith_slab')
        .duration(firedErgolithSlabDuration)
        .EUt(firedErgolithSlabEut);

    const primordialPlasmaDuration = 600
    const primordialPlasmaEut = UIV

    allthemods.recipes.gtceu.primordial_furnace('gregification:primordial_furnace/primordial_plasma')
        .itemInputs(
            '16x gtceu:up_quark',
            '16x gtceu:down_quark',
            '8x gtceu:strange_quark',
            '8x gtceu:charm_quark',
            '8x gtceu:bottom_quark',
            '8x gtceu:top_quark'
        )
        .inputFluids('#forge:stellar_corona_plasma 4000')
        .outputFluids('gtceu:primordial_plasma 1000')
        .duration(primordialPlasmaDuration)
        .EUt(primordialPlasmaEut);

    const quarkStarSingularityDuration = 1200
    const quarkStarSingularityEut = UIV

    allthemods.recipes.gtceu.black_hole_compressor('gregification:black_hole_compressor/quark_star_singularity')
        .itemInputs(
            'gtceu:core_singularity',
            '64x gtceu:up_quark',
            '64x gtceu:down_quark',
            '64x gtceu:strange_quark',
            '64x gtceu:charm_quark',
            '64x gtceu:bottom_quark',
            '64x gtceu:top_quark',
            '16x gtceu:neutrino'
        )
        .inputFluids('#forge:primordial_plasma 250')
        .itemOutputs('gtceu:quark_star_singularity')
        .duration(quarkStarSingularityDuration)
        .EUt(quarkStarSingularityEut);

    const burningErgolithSlabDuration = 600
    const burningErgolithSlabEut = UIV

    allthemods.recipes.gtceu.magnetic_containment_chamber('gregification:magnetic_containment_chamber/burning_ergolith_slab')
        .itemInputs('4x gtceu:fired_ergolith_slab')
        .inputFluids('#forge:primordial_plasma 1000')
        .itemOutputs('4x gtceu:burning_ergolith_slab')
        .duration(burningErgolithSlabDuration)
        .EUt(burningErgolithSlabEut);

    const ergolithIngotDuration = 400
    const ergolithIngotEut = UIV

    allthemods.recipes.gtceu.chemical_bath('gregification:chemical_bath/ergolith_ingot')
        .itemInputs('gtceu:burning_ergolith_slab')
        .inputFluids('#forge:liquid_light 50')
        .itemOutputs('8x gtceu:ergolith_ingot')
        .duration(ergolithIngotDuration)
        .EUt(ergolithIngotEut);

    const neutronStarFragmentDuration = 600
    const neutronStarFragmentEut = UIV

    allthemods.recipes.gtceu.stellar_crucible('gregification:stellar_crucible/neutron_star_fragment')
        .inputFluids('#forge:raw_star_plasma 4000', '#forge:helium_plasma 2000', '#forge:oxygen_plasma 2000', '#forge:argon_plasma 1000', '#forge:calcium_plasma 1000', '#forge:nickel_plasma 1000')
        .stage(95, null, false, '16x gtceu:nickel_dust')
        .stage(92, null, false, '16x gtceu:nickel_dust')
        .stage(90, null, false, '16x gtceu:nickel_dust')
        .stage(88, null, false, '16x gtceu:nickel_dust')
        .stage(85, ['4x gtceu:neutron_star_fragment', '64x gtceu:gold_dust', '32x gtceu:platinum_dust', '16x gtceu:uranium_dust'], false, '16x gtceu:nickel_dust')
        .duration(neutronStarFragmentDuration)
        .EUt(neutronStarFragmentEut);

    const stableSingularityDuration = 12000
    const stableSingularityEut = UIV

    allthemods.recipes.gtceu.black_hole_compressor('gregification:black_hole_compressor/stable_singularity')
        .itemInputs('64x gtceu:graviton', '16x #forge:ingots/ergolith', 'gtceu:core_singularity')
        .inputFluids('#forge:negative_energy 16000')
        .itemOutputs('gtceu:stable_singularity')
        .duration(stableSingularityDuration)
        .EUt(stableSingularityEut);

    const neutronDripDuration = 200
    const neutronDripEut = UIV

    allthemods.recipes.gtceu.gravity_press('gregification:gravity_press/neutron_drip')
        .itemInputs('gtceu:neutron_star_fragment')
        .inputFluids('#forge:negative_energy 250')
        .itemOutputs('4x gtceu:neutron_drip')
        .circuit(1)
        .duration(neutronDripDuration)
        .EUt(neutronDripEut);

    const neutronFilamentDuration = 200
    const neutronFilamentEut = UIV

    allthemods.recipes.gtceu.wiremill('gregification:wiremill/neutron_filament')
        .itemInputs('4x gtceu:neutron_drip')
        .itemOutputs('2x gtceu:neutron_filament')
        .duration(neutronFilamentDuration)
        .EUt(neutronFilamentEut);

    const neutronSheetDuration = 200
    const neutronSheetEut = UIV

    allthemods.recipes.gtceu.bender('gregification:bender/neutron_sheet')
        .itemInputs('2x gtceu:neutron_filament')
        .itemOutputs('gtceu:neutron_sheet')
        .duration(neutronSheetDuration)
        .EUt(neutronSheetEut);

    const strangeletDuration = 600
    const strangeletEut = UIV

    allthemods.recipes.gtceu.gravity_press('gregification:gravity_press/strangelet')
        .itemInputs('64x gtceu:strange_quark')
        .inputFluids('#forge:primordial_plasma 1000')
        .itemOutputs('gtceu:strangelet')
        .circuit(3)
        .duration(strangeletDuration)
        .EUt(strangeletEut);

    const strangeletBreedingDuration = 200
    const strangeletBreedingEut = UIV

    allthemods.recipes.gtceu.magnetic_containment_chamber('gregification:magnetic_containment_chamber/strangelet_breeding')
        .itemInputs('gtceu:strangelet', '128x gtceu:up_quark')
        .itemOutputs('2x gtceu:strangelet')
        .duration(strangeletBreedingDuration)
        .EUt(strangeletBreedingEut);

    const unbiniliumNucleusDuration = 400
    const unbiniliumNucleusEut = UIV

    allthemods.recipes.gtceu.nucleus_forge('gregification:nucleus_forge/unbinilium_nucleus')
        .itemInputs('120x gtceu:proton', '184x gtceu:neutron', '32x gtceu:gluon')
        .chancedOutput('gtceu:bare_unbinilium_nucleus', 5000, 0)
        .circuit(1)
        .duration(unbiniliumNucleusDuration)
        .EUt(unbiniliumNucleusEut);

    const unbihexiumNucleusDuration = 600
    const unbihexiumNucleusEut = UIV

    allthemods.recipes.gtceu.nucleus_forge('gregification:nucleus_forge/unbihexium_nucleus')
        .itemInputs('126x gtceu:proton', '184x gtceu:neutron', '48x gtceu:gluon')
        .chancedOutput('gtceu:bare_unbihexium_nucleus', 2500, 0)
        .circuit(2)
        .duration(unbihexiumNucleusDuration)
        .EUt(unbihexiumNucleusEut);

    const quarkKnotDuration = 1200
    const quarkKnotEut = UIV

    allthemods.recipes.gtceu.nucleus_forge('gregification:nucleus_forge/quark_knot')
        .itemInputs(
            '16x gtceu:up_quark',
            '16x gtceu:down_quark',
            '16x gtceu:strange_quark',
            '16x gtceu:charm_quark',
            '16x gtceu:bottom_quark',
            '16x gtceu:top_quark',
            '16x gtceu:gluon'
        )
        .itemOutputs('gtceu:quark_knot')
        .circuit(4)
        .duration(quarkKnotDuration)
        .EUt(quarkKnotEut);

    const leptonKnotDuration = 1200
    const leptonKnotEut = UIV

    allthemods.recipes.gtceu.magnetic_containment_chamber('gregification:magnetic_containment_chamber/lepton_knot')
        .itemInputs(
            '16x gtceu:electron',
            '4x gtceu:muon',
            '4x gtceu:tau',
            '16x gtceu:neutrino',
            '16x gtceu:muon_neutrino',
            '16x gtceu:tau_neutrino'
        )
        .itemOutputs('gtceu:lepton_knot')
        .duration(leptonKnotDuration)
        .EUt(leptonKnotEut);

    const forceKnotDuration = 1200
    const forceKnotEut = UIV

    allthemods.recipes.gtceu.light_squeezer('gregification:light_squeezer/force_knot')
        .itemInputs(
            '16x gtceu:photon',
            '4x gtceu:w_boson',
            '4x gtceu:z_boson',
            'gtceu:higgs_boson'
        )
        .inputFluids('#forge:squeezed_light 1000')
        .itemOutputs('gtceu:force_knot')
        .circuit(3)
        .duration(forceKnotDuration)
        .EUt(forceKnotEut);
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.