// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const boronIsotopeDuration = 800
    const boronIsotopeEut = UXV

    allthemods.recipes.gtceu.electromagnetic_separator('gregification:electromagnetic_separator/boron_isotopes')
        .itemInputs('40x #forge:dusts/boron')
        .itemOutputs('32x gtceu:boron_11_dust', '8x gtceu:boron_10_dust')
        .duration(boronIsotopeDuration)
        .EUt(boronIsotopeEut);

    const boronTriiodideDuration = 600
    const boronTriiodideEut = UXV

    allthemods.recipes.gtceu.chemical_reactor('gregification:chemical_reactor/boron_triiodide')
        .itemInputs('16x #forge:dusts/boron_11', '48x #forge:dusts/iodine')
        .itemOutputs('16x gtceu:boron_triiodide_dust')
        .duration(boronTriiodideDuration)
        .EUt(boronTriiodideEut);

    const boronArsenideDuration = 1200
    const boronArsenideEut = UXV

    allthemods.recipes.gtceu.gravity_press('gregification:gravity_press/cubic_boron_arsenide')
        .itemInputs('16x #forge:dusts/boron_triiodide', '16x #forge:dusts/arsenic')
        .itemOutputs('16x gtceu:cubic_boron_arsenide_dust', '48x gtceu:iodine_dust')
        .circuit(7)
        .duration(boronArsenideDuration)
        .EUt(boronArsenideEut);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
