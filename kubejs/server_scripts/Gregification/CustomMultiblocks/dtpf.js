// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const blankAnchor = 'gtceu:dimensional_anchor';
    const anchor35c = Item.of('gtceu:dimensional_anchor', '{dimension:"35c",CustomModelData:1}');
    const anchorHohenheim = Item.of('gtceu:dimensional_anchor', '{dimension:"hohenheim",CustomModelData:2}');
    const anchorGtnh = Item.of('gtceu:dimensional_anchor', '{dimension:"gtnh",CustomModelData:3}');

    const anchorDuration = 600;
    const anchorEut = LuV;

    const portalDuration = 600;
    const portalEut = LuV;

    const traderUpgradeDuration = 1200;
    const scanDuration = 200;
    const tradeDuration = 1;

    const neuronDuration = 1200;
    const neuronEut = ZPM;

    allthemods.shaped('gtceu:luv_dimensional_scanner', [
        'SCS',
        'EHE',
        'PCP'
    ], {
        S: 'gtceu:luv_sensor',
        E: 'gtceu:luv_emitter',
        C: '#gtceu:circuits/luv',
        H: 'gtceu:luv_machine_hull',
        P: '#forge:plates/rhodium_plated_palladium'
    }).id('gregification:luv_dimensional_scanner');

    allthemods.shaped('gtceu:zpm_dimensional_scanner', [
        'SCS',
        'EHE',
        'PCP'
    ], {
        S: 'gtceu:zpm_sensor',
        E: 'gtceu:zpm_emitter',
        C: '#gtceu:circuits/zpm',
        H: 'gtceu:zpm_machine_hull',
        P: '#forge:plates/naquadah_alloy'
    }).id('gregification:zpm_dimensional_scanner');

    allthemods.shaped('gtceu:uv_dimensional_scanner', [
        'SCS',
        'EHE',
        'PCP'
    ], {
        S: 'gtceu:uv_sensor',
        E: 'gtceu:uv_emitter',
        C: '#gtceu:circuits/uv',
        H: 'gtceu:uv_machine_hull',
        P: '#forge:plates/darmstadtium'
    }).id('gregification:uv_dimensional_scanner');

    allthemods.recipes.gtceu.assembler('gregification:dimensional_anchor')
        .itemInputs(
            'minecraft:respawn_anchor',
            '4x #forge:plates/rhodium_plated_palladium',
            '4x #forge:plates/empowered_void_crystal',
            '2x #gtceu:circuits/luv',
            'gtceu:luv_sensor',
            'gtceu:luv_emitter'
        )
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('gtceu:dimensional_anchor')
        .duration(anchorDuration)
        .EUt(anchorEut);

    allthemods.recipes.gtceu.large_chemical_reactor('gregification:dimensionally_transcendent_portal_fluid')
        .itemInputs('8x #forge:dusts/dimensional_shard', 'mysticalexpansion:etherium_essence')
        .inputFluids('#forge:alfheim_portal_fluid 1000', '#forge:enderium 144', '#forge:liquid_dragon_breath 1000')
        .outputFluids('gtceu:dimensionally_transcendent_portal_fluid 576')
        .duration(portalDuration)
        .EUt(portalEut);

    allthemods.recipes.gtceu.alfheim_trader('gregification:luv_dimensionally_transcendent_trader')
        .itemInputs('gtceu:luv_alfheim_trader')
        .inputFluids('#forge:dimensionally_transcendent_portal_fluid 2880')
        .itemOutputs('gtceu:luv_dimensionally_transcendent_trader')
        .duration(traderUpgradeDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.alfheim_trader('gregification:uv_dimensionally_transcendent_trader')
        .itemInputs('gtceu:uv_alfheim_trader')
        .inputFluids('#forge:dimensionally_transcendent_portal_fluid 2880')
        .itemOutputs('gtceu:uv_dimensionally_transcendent_trader')
        .duration(traderUpgradeDuration)
        .EUt(UV);

    allthemods.recipes.gtceu.dimensional_scanner('gregification:scan_35c')
        .itemInputs(blankAnchor, 'gtceu:empowered_seed')
        .inputFluids('#forge:dimensionally_transcendent_portal_fluid 1440')
        .chancedItemOutputLogic(ChanceLogic.XOR)
        .chancedOutput(anchor35c, 2000, 0)
        .chancedOutput('gtceu:dimensional_anchor', 8000, 0)
        .duration(scanDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.dimensional_scanner('gregification:scan_hohenheim')
        .itemInputs(blankAnchor, 'projecte:aeternalis_fuel')
        .inputFluids('#forge:dimensionally_transcendent_portal_fluid 2880')
        .chancedItemOutputLogic(ChanceLogic.XOR)
        .chancedOutput(anchorHohenheim, 1000, 0)
        .chancedOutput('gtceu:dimensional_anchor', 9000, 0)
        .duration(scanDuration)
        .EUt(UV);

    allthemods.recipes.gtceu.dimensional_scanner('gregification:scan_gtnh')
        .itemInputs(blankAnchor, '#gtceu:circuits/zpm')
        .inputFluids('#forge:dimensionally_transcendent_portal_fluid 5760')
        .chancedItemOutputLogic(ChanceLogic.XOR)
        .chancedOutput(anchorGtnh, 1000, 0)
        .chancedOutput('gtceu:dimensional_anchor', 9000, 0)
        .duration(scanDuration)
        .EUt(ZPM);

    allthemods.recipes.gtceu.dimensionally_transcendent_trader('gregification:megaseed')
        .notConsumable(anchor35c.weakNBT())
        .itemInputs('4x gtceu:empowered_seed')
        .inputFluids('#forge:dimensionally_transcendent_portal_fluid 2880')
        .itemOutputs('gtceu:megaseed')
        .duration(tradeDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.dimensionally_transcendent_trader('gregification:hohenheim_philosophers_stone')
        .notConsumable(anchorHohenheim.weakNBT())
        .itemInputs(
            'projecte:body_stone',
            'projecte:mind_stone',
            'projecte:soul_stone',
            '64x projecte:high_covalence_dust',
            'projecte:klein_star_omega'
        )
        .inputFluids('#forge:dimensionally_transcendent_portal_fluid 4320', '#forge:blood 64000', '#forge:soul 4000')
        .itemOutputs('projecte:philosophers_stone')
        .duration(tradeDuration)
        .EUt(UV);

    allthemods.recipes.gtceu.dimensionally_transcendent_trader('gregification:hohenheim_transmutation_tablet')
        .notConsumable(anchorHohenheim.weakNBT())
        .itemInputs(
            'projecte:philosophers_stone',
            '4x projecte:dark_matter_block',
            '4x #forge:plates/obsidian'
        )
        .inputFluids('#forge:dimensionally_transcendent_portal_fluid 5760')
        .itemOutputs('projecte:transmutation_tablet')
        .duration(tradeDuration)
        .EUt(UV);

    allthemods.recipes.gtceu.dimensionally_transcendent_trader('gregification:gtnh_nanites')
        .notConsumable(anchorGtnh.weakNBT())
        .itemInputs('gtceu:hyper_intelligent_neuron')
        .inputFluids('#forge:dimensionally_transcendent_portal_fluid 5760')
        .itemOutputs('4x gtceu:nanites')
        .duration(tradeDuration)
        .EUt(LuV);

    allthemods.recipes.gtceu.hyper_neuron_cultivator('gregification:hyper_intelligent_neuron')
        .itemInputs('gtceu:megaseed', '4x gtceu:raw_model_neuron')
        .inputFluids('#forge:artificial_cerebrospinal_fluid 64000')
        .itemOutputs('gtceu:hyper_intelligent_neuron')
        .duration(neuronDuration)
        .EUt(neuronEut);

    allthemods.recipes.gtceu.assembly_line('gregification:craft_hyper_neuron_cultivator')
        .itemInputs(
            'gtceu:zpm_machine_hull',
            '2x #gtceu:circuits/zpm',
            '2x gtceu:zpm_electric_pump',
            '2x gtceu:zpm_electric_motor',
            '4x gtceu:superconducting_coil'
        )
        .inputFluids('#forge:europium 576')
        .itemOutputs('gtceu:hyper_neuron_cultivator')
        .duration(600)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:hyperneural_casing')
        .itemInputs('6x #forge:plates/naquadah_alloy', '#gtceu:circuits/zpm')
        .inputFluids('#forge:europium 72')
        .circuit(1)
        .itemOutputs('2x gtceu:hyperneural_casing')
        .duration(200)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:neural_pillar_core')
        .itemInputs('gtceu:hyperneural_casing', '2x #gtceu:circuits/zpm', '4x #forge:plates/naquadah_alloy')
        .inputFluids('#forge:europium 144')
        .circuit(2)
        .itemOutputs('gtceu:neural_pillar_core')
        .duration(200)
        .EUt(ZPM);
});
// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
