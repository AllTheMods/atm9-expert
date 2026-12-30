// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.recipes.gtceu.assembler('gregification:rangedpumps/pump')
        .itemInputs([
            'gtceu:lv_machine_hull',
            '2x gtceu:lv_electric_pump',
            'create:hose_pulley',
            'immersiveengineering:fluid_pump',
            '2x immersiveengineering:fluid_pipe',
            '4x #forge:plates/steel',
            '2x #gtceu:circuits/lv'
        ])
        .itemOutputs('rangedpumps:pump')
        .duration(200)
        .EUt(LV);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
