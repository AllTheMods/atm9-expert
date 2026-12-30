// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const positronDuration = 160
    const positronEut = UEV

    const antimatterDuration = 160
    const antimatterEut = UIV

    const deceleratorDuration = 6000
    const deceleratorEut = UEV
    const deceleratorCwut = 128

    allthemods.recipes.gtceu.antiproton_decelerator('gregification:antiproton_decelerator/antimatter')
        .chancedInput('#forge:rods/iridium', 500, 0)
        .itemInputs('gtceu:positron')
        .inputFluids('#forge:hydrogen 100', '#forge:dark_superfluid 10')
        .outputFluids('gtceu:antimatter 10')
        .circuit(1)
        .duration(antimatterDuration)
        .EUt(antimatterEut);

    allthemods.recipes.gtceu.antiproton_decelerator('gregification:antiproton_decelerator/positron')
        .chancedInput('#forge:rods/tungsten', 500, 0)
        .inputFluids('#forge:neutron_superfluid 10')
        .itemOutputs('10x gtceu:positron')
        .circuit(2)
        .duration(positronDuration)
        .EUt(positronEut);

    allthemods.recipes.gtceu.assembly_line('gregification:craft_antiproton_decelerator')
        .itemInputs(
            'gtceu:uev_machine_hull',
            '4x gtceu:subatomic_projectile_launcher',
            'gtceu:magnetic_containment_chamber',
            '16x #gtceu:circuits/uev',
            '16x gtceu:uev_field_generator',
            '8x gtceu:uev_emitter',
            '8x gtceu:uev_sensor',
            '8x gtceu:uev_electric_pump',
            '64x gtceu:superconducting_coil',
            '32x gtceu:fusion_coil',
            '16x gtceu:photomultiplier_casing',
            '64x gtceu:nanites',
            '32x #forge:dense_plates/corrosive_etrium_alloy',
            '32x #forge:dense_plates/neutronium',
            '4x #forge:storage_blocks/iridium',
            '16x #gtceu:wires/hex/etrium'
        )
        .inputFluids('#forge:soldering_alloy 9216', '#forge:naquadria 9216', '#forge:super_coolant 64000', '#forge:neutron_superfluid 8000')
        .itemOutputs('gtceu:antiproton_decelerator')
        .stationResearch(b => b.researchStack('gtceu:magnetic_containment_chamber').EUt(deceleratorEut / 4).CWUt(deceleratorCwut))
        .duration(deceleratorDuration)
        .EUt(deceleratorEut);
});
