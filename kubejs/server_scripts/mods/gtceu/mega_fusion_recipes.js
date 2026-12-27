// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    // Components
    allthemods.recipes.gtceu.assembly_line('mega_fusion_reactor')
        .itemInputs([
            '2x gtceu:uv_fusion_reactor',
            '4x gtceu:fusion_coil',
            '4x #gtceu:circuits/uhv',
            '2x gtceu:neutronium_plate',
            '4x gtceu:uv_field_generator',
            '8x gtceu:gravi_star',
            '64x gtceu:uhpic_chip',
        ])
        .inputFluids([
            '#forge:soldering_alloy 2304',
            '#forge:yttrium_barium_cuprate 2304',
        ])
        .itemOutputs('1x gtceu:mega_fusion_reactor')
        .stationResearch(b => b.researchStack(Item.of('gtceu:uv_fusion_reactor')).CWUt(128).EUt(UV))
        .duration(1600).EUt(UV)

    allthemods.recipes.gtceu.mega_fusion_reactor('star_matter')
        .inputFluids([
            '#forge:helium_plasma 10000', 
            '#forge:nitrogen_plasma 2500', 
            '#forge:oxygen_plasma 1500', 
            '#forge:iron_plasma 250'
        ])
        .outputFluids(Fluid.of('gtceu:star_matter_plasma', 1000))
        .duration(64).EUt(UV)
        .fusionStartEU(600000000)
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
