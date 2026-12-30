// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const naniteSwarmDuration = 1200
    const naniteSwarmEut = UIV

    allthemods.recipes.gtceu.nanite_foundry('gregification:nanite_foundry/nanites')
        .itemInputs('16x gtceu:nanites', '4x #forge:gems/destructive', '16x #forge:dusts/degenerate_carbon', 'gtceu:monopole_crystal')
        .inputFluids('#forge:dark_superfluid 1000')
        .itemOutputs('64x gtceu:nanites', '64x gtceu:nanites')
        .duration(naniteSwarmDuration)
        .EUt(naniteSwarmEut);

    const wornNanitesDuration = 400
    const wornNanitesEut = UIV

    allthemods.recipes.gtceu.electromagnetic_separator('gregification:electromagnetic_separator/worn_nanites')
        .itemInputs('16x gtceu:worn_nanites')
        .itemOutputs('gtceu:degenerate_carbon_dust')
        .chancedOutput('gtceu:monopole_crystal', 500, 0)
        .duration(wornNanitesDuration)
        .EUt(wornNanitesEut);

    const higgsDuration = 200
    const higgsEut = UIV

    allthemods.recipes.gtceu.large_hadron_collider('gregification:large_hadron_collider/higgs_boson_nanites')
        .itemInputs('8x gtceu:proton', 'gtceu:nanites')
        .inputFluids('#forge:dark_superfluid 10')
        .itemOutputs('2x gtceu:photon', 'gtceu:worn_nanites')
        .chancedOutput('gtceu:higgs_boson', 500, 0)
        .circuit(10)
        .duration(higgsDuration)
        .EUt(higgsEut);

    const gravitonDuration = 200
    const gravitonEut = UIV

    allthemods.recipes.gtceu.large_hadron_collider('gregification:large_hadron_collider/graviton_nanites')
        .itemInputs('16x gtceu:proton', 'gtceu:nanites')
        .inputFluids('#forge:dark_superfluid 10', '#forge:concentrated_dark_matter 10')
        .itemOutputs('gtceu:worn_nanites')
        .chancedOutput('gtceu:graviton', 250, 0)
        .circuit(11)
        .duration(gravitonDuration)
        .EUt(gravitonEut);

    const unbiniliumDuration = 400
    const unbiniliumEut = UIV

    allthemods.recipes.gtceu.nucleus_forge('gregification:nucleus_forge/unbinilium_nucleus_nanites')
        .itemInputs('120x gtceu:proton', '184x gtceu:neutron', '32x gtceu:gluon', 'gtceu:nanites')
        .itemOutputs('gtceu:worn_nanites')
        .chancedOutput('gtceu:bare_unbinilium_nucleus', 9000, 0)
        .circuit(5)
        .duration(unbiniliumDuration)
        .EUt(unbiniliumEut);

    const unbihexiumDuration = 600
    const unbihexiumEut = UIV

    allthemods.recipes.gtceu.nucleus_forge('gregification:nucleus_forge/unbihexium_nucleus_nanites')
        .itemInputs('126x gtceu:proton', '184x gtceu:neutron', '48x gtceu:gluon', 'gtceu:nanites')
        .itemOutputs('gtceu:worn_nanites')
        .chancedOutput('gtceu:bare_unbihexium_nucleus', 7500, 0)
        .circuit(6)
        .duration(unbihexiumDuration)
        .EUt(unbihexiumEut);

    const unhexquadiumDuration = 300
    const unhexquadiumEut = UXV

    allthemods.recipes.gtceu.nucleus_forge('gregification:nucleus_forge/unhexquadium_nucleus_nanites')
        .itemInputs('164x gtceu:proton', '318x gtceu:neutron', '64x gtceu:gluon', '4x gtceu:nanites')
        .itemOutputs('4x gtceu:worn_nanites')
        .chancedOutput('gtceu:bare_unhexquadium_nucleus', 1500, 0)
        .circuit(7)
        .duration(unhexquadiumDuration)
        .EUt(unhexquadiumEut);

    const everglassDuration = 600
    const everglassEut = UXV

    allthemods.recipes.gtceu.resonance_twins('gregification:resonance_twins/everglass_boule_nanites')
        .itemInputs('gtceu:newborn_universe', '8x gtceu:nanites')
        .inputFluids('#forge:negative_energy 1000', '#forge:stellar_corona_plasma 2000')
        .stage(98, null, false, ['4x gtceu:dead_universe_dust', '8x gtceu:worn_nanites'])
        .stage(97, null, false, ['4x gtceu:dead_universe_dust', '8x gtceu:worn_nanites'])
        .stage(96, null, false, ['4x gtceu:dead_universe_dust', '8x gtceu:worn_nanites'])
        .stage(95, null, false, ['4x gtceu:dead_universe_dust', '8x gtceu:worn_nanites'])
        .stage(92, ['gtceu:everglass_boule', '8x gtceu:worn_nanites'], false, ['4x gtceu:dead_universe_dust', '8x gtceu:worn_nanites'])
        .circuit(2)
        .duration(everglassDuration)
        .EUt(everglassEut);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
