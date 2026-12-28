// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const simpleDuration = 40
    const rubberDuration = 100
    const advancedDuration = 200

    const synthesizerDuration = 1200

    allthemods.recipes.gtceu.polymer_synthesizer('gregification:polymer_synthesizer/polyethylene')
        .inputFluids('#forge:ethylene 2160', '#forge:oxygen 7500', '#forge:titanium_tetrachloride 100')
        .outputFluids('gtceu:polyethylene 4320')
        .circuit(1)
        .duration(simpleDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.polymer_synthesizer('gregification:polymer_synthesizer/polyvinyl_chloride')
        .inputFluids('#forge:ethylene 2160', '#forge:chlorine 4320', '#forge:oxygen 7500', '#forge:titanium_tetrachloride 100')
        .outputFluids('gtceu:polyvinyl_chloride 4320', 'gtceu:hydrochloric_acid 2160')
        .circuit(2)
        .duration(simpleDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.polymer_synthesizer('gregification:polymer_synthesizer/silicone_rubber')
        .itemInputs('9x #forge:dusts/silicon', '3x #forge:dusts/sulfur')
        .inputFluids('#forge:methane 18000', '#forge:chlorine 36000', 'minecraft:water 9000')
        .outputFluids('gtceu:silicone_rubber 3888', 'gtceu:hydrochloric_acid 36000')
        .circuit(3)
        .duration(rubberDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.polymer_synthesizer('gregification:polymer_synthesizer/styrene_butadiene_rubber')
        .itemInputs('5x #forge:dusts/sulfur')
        .inputFluids('#forge:butadiene 3000', '#forge:ethylene 1000', '#forge:benzene 1000', '#forge:oxygen 15000')
        .outputFluids('gtceu:styrene_butadiene_rubber 5904', 'gtceu:hydrogen 2000')
        .circuit(4)
        .duration(rubberDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.polymer_synthesizer('gregification:polymer_synthesizer/polytetrafluoroethylene')
        .inputFluids('#forge:methane 4320', '#forge:chlorine 25920', '#forge:hydrofluoric_acid 8640', '#forge:oxygen 7500', '#forge:titanium_tetrachloride 100')
        .outputFluids('gtceu:polytetrafluoroethylene 4320', 'gtceu:hydrochloric_acid 25920')
        .circuit(5)
        .duration(advancedDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.polymer_synthesizer('gregification:polymer_synthesizer/epoxy')
        .itemInputs('48x #forge:dusts/sodium_hydroxide')
        .inputFluids('#forge:propene 4000', '#forge:chlorine 16000', '#forge:acetone 4000', '#forge:phenol 8000')
        .outputFluids('gtceu:epoxy 4000', 'gtceu:salt_water 16000')
        .circuit(6)
        .duration(advancedDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.polymer_synthesizer('gregification:polymer_synthesizer/polyimide')
        .itemInputs('10x #forge:dusts/carbon')
        .inputFluids('#forge:hydrogen 2000', '#forge:oxygen 12000', '#forge:aniline 12000')
        .outputFluids('gtceu:polyimide 5184')
        .circuit(7)
        .duration(advancedDuration)
        .EUt(ZPM);

    allthemods.recipes.gtceu.polymer_synthesizer('gregification:polymer_synthesizer/polybenzimidazole')
        .notConsumable('#forge:dusts/zinc')
        .itemInputs('4x #forge:tiny_dusts/copper')
        .inputFluids('#forge:nitrochlorobenzene 8000', '#forge:hydrogen 8000', '#forge:ammonia 8000', '#forge:phthalic_acid 4000', '#forge:phenol 4000')
        .outputFluids('gtceu:polybenzimidazole 4032', 'gtceu:hydrochloric_acid 8000')
        .circuit(8)
        .duration(advancedDuration)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembly_line('gregification:craft_polymer_synthesizer')
        .itemInputs(
            '4x gtceu:large_chemical_reactor',
            'gtceu:zpm_machine_hull',
            '4x #gtceu:circuits/zpm',
            '8x gtceu:zpm_electric_pump',
            '4x gtceu:zpm_electric_motor',
            '2x gtceu:zpm_field_generator',
            '8x #forge:plates/naquadah_alloy',
            '4x gtceu:superconducting_coil',
            '4x gtceu:fusion_coil',
            '8x gtceu:ptfe_pipe_casing',
            '16x gtceu:laminated_glass'
        )
        .inputFluids('#forge:soldering_alloy 2304', '#forge:polybenzimidazole 2304', '#forge:polyimide 1152')
        .itemOutputs('gtceu:polymer_synthesizer')
        .scannerResearch('gtceu:polybenzimidazole_plate')
        .duration(synthesizerDuration)
        .EUt(ZPM);
});
