ServerEvents.recipes(allthemods => {
    const [ ULV, LV, MV, HV, EV, IV, LuV, ZPM, UV, UHV, UEV, UIV, UXV, OpV, MAX ] = GTValues.VA;
    const [ ULVx2, LVx2, MVx2, HVx2, EVx2 ] = GTValues.VHA;

    const coreDuration = 16;
    const packDuration = 120;
    const controllerDuration = 200;
    const controllerEut = HV;

    allthemods.recipes.gtceu.rock_crusher('gregification:rock_crusher/cobblestone')
        .notConsumable('minecraft:cobblestone')
        .itemOutputs('minecraft:cobblestone')
        .notConsumableFluid('minecraft:lava 1')
        .notConsumableFluid('minecraft:water 1')
        .duration(coreDuration)
        .EUt(ULV);

    allthemods.recipes.gtceu.rock_crusher('gregification:rock_crusher/stone')
        .notConsumable('minecraft:stone')
        .itemOutputs('minecraft:stone')
        .notConsumableFluid('minecraft:lava 1')
        .notConsumableFluid('minecraft:water 1')
        .duration(coreDuration)
        .EUt(ULV);

    allthemods.recipes.gtceu.rock_crusher('gregification:rock_crusher/andesite')
        .notConsumable('minecraft:andesite')
        .itemOutputs('minecraft:andesite')
        .notConsumableFluid('minecraft:lava 1')
        .notConsumableFluid('minecraft:water 1')
        .duration(coreDuration)
        .EUt(MVx2);

    allthemods.recipes.gtceu.rock_crusher('gregification:rock_crusher/granite')
        .notConsumable('minecraft:granite')
        .itemOutputs('minecraft:granite')
        .notConsumableFluid('minecraft:lava 1')
        .notConsumableFluid('minecraft:water 1')
        .duration(coreDuration)
        .EUt(MVx2);

    allthemods.recipes.gtceu.rock_crusher('gregification:rock_crusher/diorite')
        .notConsumable('minecraft:diorite')
        .itemOutputs('minecraft:diorite')
        .notConsumableFluid('minecraft:lava 1')
        .notConsumableFluid('minecraft:water 1')
        .duration(coreDuration)
        .EUt(MVx2);

    allthemods.recipes.gtceu.rock_crusher('gregification:rock_crusher/obsidian')
        .notConsumable('#forge:dusts/redstone')
        .itemOutputs('minecraft:obsidian')
        .notConsumableFluid('minecraft:lava 1')
        .notConsumableFluid('minecraft:water 1')
        .duration(coreDuration)
        .EUt(HVx2);

    allthemods.recipes.gtceu.rock_crusher('gregification:rock_crusher/basalt')
        .notConsumable('minecraft:basalt')
        .itemOutputs('minecraft:basalt')
        .notConsumableFluid('minecraft:lava 1')
        .notConsumableFluid('minecraft:water 1')
        .duration(coreDuration)
        .EUt(HVx2);

    allthemods.recipes.gtceu.rock_crusher('gregification:rock_crusher/blackstone')
        .notConsumable('minecraft:blackstone')
        .itemOutputs('minecraft:blackstone')
        .notConsumableFluid('minecraft:lava 1')
        .notConsumableFluid('minecraft:water 1')
        .duration(coreDuration)
        .EUt(HVx2);

    allthemods.recipes.gtceu.rock_crusher('gregification:rock_crusher/marble')
        .notConsumable('gtceu:marble')
        .itemOutputs('gtceu:marble')
        .notConsumableFluid('minecraft:lava 1')
        .notConsumableFluid('minecraft:water 1')
        .duration(coreDuration)
        .EUt(HVx2);

    allthemods.recipes.gtceu.rock_crusher('gregification:rock_crusher/red_granite')
        .notConsumable('gtceu:red_granite')
        .itemOutputs('gtceu:red_granite')
        .notConsumableFluid('minecraft:lava 1')
        .notConsumableFluid('minecraft:water 1')
        .duration(coreDuration)
        .EUt(EVx2);

    allthemods.recipes.gtceu.rock_crusher('gregification:rock_crusher/deepslate')
        .notConsumable('minecraft:deepslate')
        .itemOutputs('minecraft:deepslate')
        .notConsumableFluid('minecraft:lava 1')
        .notConsumableFluid('minecraft:water 1')
        .duration(packDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.rock_crusher('gregification:rock_crusher/mossy_cobblestone')
        .notConsumable('minecraft:mossy_cobblestone')
        .itemOutputs('minecraft:mossy_cobblestone')
        .notConsumableFluid('minecraft:lava 1')
        .notConsumableFluid('minecraft:water 1')
        .duration(packDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.rock_crusher('gregification:rock_crusher/scorchia')
        .notConsumable('create:scorchia')
        .itemOutputs('create:scorchia')
        .notConsumableFluid('minecraft:lava 1')
        .notConsumableFluid('minecraft:water 1')
        .duration(packDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.rock_crusher('gregification:rock_crusher/scoria')
        .notConsumable('create:scoria')
        .itemOutputs('create:scoria')
        .notConsumableFluid('minecraft:lava 1')
        .notConsumableFluid('minecraft:water 1')
        .duration(packDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.rock_crusher('gregification:rock_crusher/asurine')
        .notConsumable('create:asurine')
        .itemOutputs('create:asurine')
        .notConsumableFluid('minecraft:lava 1')
        .notConsumableFluid('minecraft:water 1')
        .duration(packDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.rock_crusher('gregification:rock_crusher/ochrum')
        .notConsumable('create:ochrum')
        .itemOutputs('create:ochrum')
        .notConsumableFluid('minecraft:lava 1')
        .notConsumableFluid('minecraft:water 1')
        .duration(packDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.rock_crusher('gregification:rock_crusher/veridium')
        .notConsumable('create:veridium')
        .itemOutputs('create:veridium')
        .notConsumableFluid('minecraft:lava 1')
        .notConsumableFluid('minecraft:water 1')
        .duration(packDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.rock_crusher('gregification:rock_crusher/crimsite')
        .notConsumable('create:crimsite')
        .itemOutputs('create:crimsite')
        .notConsumableFluid('minecraft:lava 1')
        .notConsumableFluid('minecraft:water 1')
        .duration(packDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.rock_crusher('gregification:rock_crusher/calcite')
        .notConsumable('minecraft:calcite')
        .itemOutputs('minecraft:calcite')
        .notConsumableFluid('minecraft:lava 1')
        .notConsumableFluid('minecraft:water 1')
        .duration(packDuration)
        .EUt(HV);

    allthemods.recipes.gtceu.rock_crusher('gregification:rock_crusher/moon_stone')
        .notConsumable('ad_astra:moon_stone')
        .itemOutputs('ad_astra:moon_stone')
        .notConsumableFluid('allthemodium:soul_lava 1')
        .notConsumableFluid('gtceu:water_stage_3 1')
        .duration(packDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.rock_crusher('gregification:rock_crusher/prismarine')
        .notConsumable('minecraft:prismarine')
        .itemOutputs('minecraft:prismarine')
        .notConsumableFluid('allthemodium:soul_lava 1')
        .notConsumableFluid('gtceu:water_stage_3 1')
        .duration(packDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.rock_crusher('gregification:rock_crusher/netherrack')
        .notConsumable('minecraft:netherrack')
        .itemOutputs('minecraft:netherrack')
        .notConsumableFluid('minecraft:lava 1')
        .notConsumableFluid('minecraft:water 1')
        .duration(coreDuration)
        .EUt(EV);

    allthemods.recipes.gtceu.rock_crusher('gregification:rock_crusher/end_stone')
        .notConsumable('minecraft:end_stone')
        .itemOutputs('minecraft:end_stone')
        .notConsumableFluid('minecraft:lava 1')
        .notConsumableFluid('minecraft:water 1')
        .duration(coreDuration)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:craft_rock_crusher')
        .itemInputs(
            'gtceu:hv_machine_hull',
            '4x gtceu:diamond_grinding_head',
            '2x gtceu:hv_electric_piston',
            '2x gtceu:hv_electric_motor',
            '2x #forge:gears/stainless_steel',
            '4x #forge:plates/stainless_steel',
            '2x #gtceu:circuits/hv'
        )
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('gtceu:rock_crusher')
        .duration(controllerDuration)
        .EUt(controllerEut);
})
