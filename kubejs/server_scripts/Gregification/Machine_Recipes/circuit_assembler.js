// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const addCircuitAssembler = (itemsIn, fluidIn, itemsOut, eu, duration, clean) => {
        const outputID = itemsOut.replace(/[^a-z0-9]/gi, '_');

        let recipe = allthemods.recipes.gtceu.circuit_assembler(`gregification:circuit_assembler/${outputID}`)
            .itemInputs(itemsIn)
            .itemOutputs(itemsOut)
            .duration(duration)            
            .EUt(eu);

        if (fluidIn) {
            recipe.inputFluids(fluidIn);
        }
        if (clean) {
            recipe.cleanroom(clean);
        }
    };

    addCircuitAssembler(
        [
            'gtceu:advanced_soc_wafer',
            '4x #forge:dusts/promethium',
            '8x #forge:foils/draconium',
            '8x #gtceu:wires/single/indium_tin_barium_titanium_cuprate'
        ],
        '#forge:polyimide 288',
        '8x gtceu:betavoltaic_microcell',
        IV,
        240,
        CleanroomType.CLEANROOM
    )

    addCircuitAssembler(
        [
            'gtceu:advanced_soc_wafer',
            'gtceu:carbon_14_diamond',
            '8x #forge:foils/draconium',
            '8x #gtceu:wires/single/indium_tin_barium_titanium_cuprate'
        ],
        '#forge:polyimide 288',
        '16x gtceu:betavoltaic_microcell',
        IV,
        240,
        CleanroomType.CLEANROOM
    )
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
