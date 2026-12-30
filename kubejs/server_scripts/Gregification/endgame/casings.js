// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const deepSpaceCasingDuration = 600
    const deepSpaceCasingEut = UHV

    allthemods.recipes.gtceu.assembler('gregification:assembler/deep_space_casing')
        .itemInputs(
            'gtceu:star_frame_casing',
            '#forge:singularities/unobtainium',
            '#forge:singularities/spirited_crystal',
            '#forge:frames/neutronium',
            '4x #forge:plates/neutronium',
            '#forge:plates/lunarium',
            '4x #forge:plates/darmstadtium',
            '4x #forge:plates/tenebrium',
            '8x #forge:screws/elementium'
        )
        .inputFluids('#forge:polybenzimidazole 576')
        .itemOutputs('4x gtceu:deep_space_casing')
        .duration(deepSpaceCasingDuration)
        .EUt(deepSpaceCasingEut);

    const stellarShellCasingDuration = 600
    const stellarShellCasingEut = UHV

    allthemods.recipes.gtceu.assembler('gregification:assembler/stellar_shell_casing')
        .itemInputs(
            '#forge:singularities/allthemodium',
            '#forge:singularities/fiery',
            '#forge:singularities/blazing_crystal',
            '4x allthetweaks:nether_star_block',
            '#forge:frames/knightmetal',
            '2x #forge:plates/sunnarium',
            '4x #forge:plates/fiery',
            '4x #forge:plates/neutronium'
        )
        .inputFluids('#forge:helium_plasma 2000')
        .itemOutputs('4x gtceu:stellar_shell_casing')
        .duration(stellarShellCasingDuration)
        .EUt(stellarShellCasingEut);

    const stellarHarpoonDuration = 400
    const stellarHarpoonEut = UHV

    allthemods.recipes.gtceu.assembler('gregification:assembler/stellar_harpoon')
        .itemInputs(
            '4x #forge:rods/long/neutronium',
            '2x #forge:plates/red_matter',
            '4x #forge:plates/draconium_awakened',
            '4x #gtceu:wires/hex/bismuth_strontium_calcium_copper_oxide',
            '2x gtceu:uhv_electric_piston',
            'draconicevolution:chaos_shard'
        )
        .inputFluids('#forge:soldering_alloy 1152')
        .itemOutputs('4x gtceu:stellar_harpoon')
        .duration(stellarHarpoonDuration)
        .EUt(stellarHarpoonEut);

    const kleinGlassDuration = 600
    const kleinGlassEut = UEV

    allthemods.recipes.gtceu.assembler('gregification:assembler/klein_glass')
        .itemInputs(
            'gtceu:nether_star_singularity',
            '#forge:ingots/cosmic_neutronium',
            'gtceu:fusion_glass',
            '16x projecte:high_covalence_dust',
            'botania:life_essence',
            '#forge:lenses/source',
            'gtceu:tachyon'
        )
        .inputFluids('#forge:stellar_mantle_plasma 250')
        .itemOutputs('gtceu:klein_glass')
        .duration(kleinGlassDuration)
        .EUt(kleinGlassEut);

    const vacuumCasingDuration = 600
    const vacuumCasingEut = UEV

    allthemods.recipes.gtceu.assembler('gregification:assembler/vacuum_casing')
        .itemInputs(
            '#forge:singularities/compressed_iron',
            '#forge:singularities/niotic_crystal',
            '4x #forge:plates/nullsteel',
            '#forge:frames/corrosive_etrium_alloy',
            '4x #forge:plates/corrosive_etrium_alloy',
            '#forge:screws/infused_star',
            '8x gtceu:muon',
            'gtceu:antiproton',
            '2x #forge:plates/etrilinium'
        )
        .inputFluids('#forge:polyimide 576')
        .itemOutputs('4x gtceu:vacuum_casing')
        .duration(vacuumCasingDuration)
        .EUt(vacuumCasingEut);

    const eventHorizonCasingDuration = 600
    const eventHorizonCasingEut = UIV

    allthemods.recipes.gtceu.assembler('gregification:assembler/event_horizon_casing')
        .itemInputs(
            'gtceu:quark_star_singularity',
            '#forge:singularities/iesnium',
            '2x #forge:plates/ergolith',
            '#forge:frames/destructive_scandozirconium',
            '2x #forge:plates/destructive_scandozirconium',
            '#forge:screws/reinforced_star',
            '2x gtceu:tau',
            '2x gtceu:w_boson',
            'gtceu:monopole_crystal'
        )
        .inputFluids('#forge:organic_polymer 576')
        .itemOutputs('2x gtceu:event_horizon_casing')
        .duration(eventHorizonCasingDuration)
        .EUt(eventHorizonCasingEut);

    const exoticMatterCasingDuration = 600
    const exoticMatterCasingEut = UXV

    allthemods.recipes.gtceu.assembler('gregification:assembler/exotic_matter_casing')
        .itemInputs(
            'gtceu:superheavy_singularity',
            '#forge:singularities/infinity',
            '2x #forge:plates/everglass',
            '#forge:frames/vengeful_gadomeitnerium_alloy',
            '2x #forge:plates/vengeful_gadomeitnerium_alloy',
            '#forge:screws/atomic_star',
            '4x gtceu:z_boson',
            '#forge:gems/mirror_diamond'
        )
        .chancedInput('gtceu:higgs_boson', 2500, 0)
        .inputFluids('#forge:chaos_plastic 288')
        .itemOutputs('gtceu:exotic_matter_casing')
        .duration(exoticMatterCasingDuration)
        .EUt(exoticMatterCasingEut);

    const superconductingCoilMk2Duration = 600
    const superconductingCoilMk2Eut = UEV

    allthemods.recipes.gtceu.assembler('gregification:assembler/superconducting_coil_mk2')
        .itemInputs(
            '2x gtceu:superconducting_coil',
            '4x #gtceu:wires/double/copernicium_dysprosium_alloy',
            '4x #forge:foils/etrilinium',
            '4x #forge:dusts/lanthanum_superhydride'
        )
        .inputFluids('#forge:neutron_superfluid 250')
        .itemOutputs('2x gtceu:superconducting_coil_mk2')
        .duration(superconductingCoilMk2Duration)
        .EUt(superconductingCoilMk2Eut);

    const superconductingCoilMk3Duration = 600
    const superconductingCoilMk3Eut = UXV

    allthemods.recipes.gtceu.assembler('gregification:assembler/superconducting_coil_mk3')
        .itemInputs(
            'gtceu:superconducting_coil_mk2',
            '2x #gtceu:wires/double/flerovium_terbium_alloy',
            '2x #forge:foils/vengeful_gadomeitnerium_alloy',
            '#forge:gems/mirror_diamond',
            'gtceu:monopole_crystal'
        )
        .inputFluids('#forge:dark_superfluid 500')
        .itemOutputs('gtceu:superconducting_coil_mk3')
        .duration(superconductingCoilMk3Duration)
        .EUt(superconductingCoilMk3Eut);

    const fusionGlassMk2Duration = 600
    const fusionGlassMk2Eut = UEV

    allthemods.recipes.gtceu.assembler('gregification:assembler/fusion_glass_mk2')
        .itemInputs(
            '2x gtceu:fusion_glass',
            '4x #forge:dusts/gadolinium_gallium_garnet',
            '2x #forge:plates/etrilinium',
            '2x #forge:dusts/hafnium_diboride',
            '8x #forge:dusts/boron_nitride'
        )
        .inputFluids('#forge:polyimide 288')
        .itemOutputs('2x gtceu:fusion_glass_mk2')
        .duration(fusionGlassMk2Duration)
        .EUt(fusionGlassMk2Eut);

    const sealedUniverseDuration = 50400
    const sealedUniverseEut = OpV

    allthemods.recipes.gtceu.materializer('gregification:materializer/sealed_universe')
        .itemInputs(
            '64x gtceu:up_quark',
            '64x gtceu:down_quark',
            '64x gtceu:strange_quark',
            '64x gtceu:charm_quark',
            '64x gtceu:bottom_quark',
            '64x gtceu:top_quark',
            '64x gtceu:electron',
            '64x gtceu:muon',
            '64x gtceu:tau',
            '64x gtceu:neutrino',
            '64x gtceu:muon_neutrino',
            '64x gtceu:tau_neutrino',
            '64x gtceu:photon',
            '64x gtceu:gluon',
            '64x gtceu:w_boson',
            '64x gtceu:z_boson',
            '64x gtceu:higgs_boson',
            '64x gtceu:graviton',
            'gtceu:ascended_star_singularity',
            '64x #forge:dusts/unbinilium',
            '64x #forge:dusts/unbihexium',
            '64x #forge:dusts/unhexquadium',
            '64x gtceu:cosmic_seed',
            '64x allthetweaks:greg_star'
        )
        .inputFluids('#forge:molten_spacetime 9216', '#forge:primordial_plasma 9000', '#forge:prima_materia 9000', '#forge:negative_energy 9000')
        .itemOutputs('gtceu:sealed_universe')
        .duration(sealedUniverseDuration)
        .EUt(sealedUniverseEut);
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.