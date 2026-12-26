// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.recipes.gtceu.assembler('gregification:mininggadgets/upgrade_empty')
        .itemInputs([
            '#gtceu:circuits/hv',
            '2x #forge:plates/stainless_steel',
            '2x #forge:glass_panes',
            '2x #forge:gems/diamond'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('mininggadgets:upgrade_empty')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:mininggadgets/modificationtable')
        .itemInputs([
            'gtceu:hv_machine_hull',
            '2x gtceu:hv_robot_arm',
            '2x #gtceu:circuits/hv',
            'mininggadgets:upgrade_empty',
            '4x #forge:plates/stainless_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('mininggadgets:modificationtable')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:mininggadgets/upgrade_battery_1')
        .itemInputs([
            'mininggadgets:upgrade_empty',
            '#gtceu:batteries/hv',
            '4x #forge:plates/stainless_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('mininggadgets:upgrade_battery_1')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:mininggadgets/upgrade_battery_2')
        .itemInputs([
            'mininggadgets:upgrade_battery_1',
            '#gtceu:batteries/ev',
            '4x #forge:plates/titanium'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('mininggadgets:upgrade_battery_2')
        .duration(300)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:mininggadgets/upgrade_battery_3')
        .itemInputs([
            'mininggadgets:upgrade_battery_2',
            '#gtceu:batteries/iv',
            '4x #forge:plates/tungsten_steel'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('mininggadgets:upgrade_battery_3')
        .duration(400)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:mininggadgets/upgrade_efficiency_1')
        .itemInputs([
            'mininggadgets:upgrade_empty',
            '2x gtceu:hv_electric_motor',
            '#gtceu:circuits/hv',
            '2x #forge:plates/stainless_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('mininggadgets:upgrade_efficiency_1')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:mininggadgets/upgrade_efficiency_2')
        .itemInputs([
            'mininggadgets:upgrade_efficiency_1',
            '2x gtceu:ev_electric_motor',
            '#gtceu:circuits/ev',
            '2x #forge:plates/titanium'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('mininggadgets:upgrade_efficiency_2')
        .duration(300)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:mininggadgets/upgrade_efficiency_3')
        .itemInputs([
            'mininggadgets:upgrade_efficiency_2',
            '2x gtceu:iv_electric_motor',
            '#gtceu:circuits/iv',
            '2x #forge:plates/tungsten_steel'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('mininggadgets:upgrade_efficiency_3')
        .duration(400)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:mininggadgets/upgrade_efficiency_4')
        .itemInputs([
            'mininggadgets:upgrade_efficiency_3',
            '2x gtceu:luv_electric_motor',
            '#gtceu:circuits/luv',
            '2x #forge:plates/rhodium_plated_palladium'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('mininggadgets:upgrade_efficiency_4')
        .duration(600)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:mininggadgets/upgrade_efficiency_5')
        .itemInputs([
            'mininggadgets:upgrade_efficiency_4',
            '2x gtceu:zpm_electric_motor',
            '#gtceu:circuits/zpm',
            '2x #forge:plates/naquadah_alloy'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('mininggadgets:upgrade_efficiency_5')
        .duration(800)
        .EUt(ZPM);

    allthemods.recipes.gtceu.assembler('gregification:mininggadgets/upgrade_range_1')
        .itemInputs([
            'mininggadgets:upgrade_empty',
            'gtceu:hv_emitter',
            '#forge:lenses/diamond',
            '#gtceu:circuits/hv',
            '2x #forge:plates/stainless_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('mininggadgets:upgrade_range_1')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:mininggadgets/upgrade_range_2')
        .itemInputs([
            'mininggadgets:upgrade_range_1',
            'gtceu:ev_emitter',
            '#forge:lenses/diamond',
            '#gtceu:circuits/ev',
            '2x #forge:plates/titanium'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('mininggadgets:upgrade_range_2')
        .duration(300)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:mininggadgets/upgrade_range_3')
        .itemInputs([
            'mininggadgets:upgrade_range_2',
            'gtceu:iv_emitter',
            '#forge:lenses/diamond',
            '#gtceu:circuits/iv',
            '2x #forge:plates/tungsten_steel'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('mininggadgets:upgrade_range_3')
        .duration(400)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:mininggadgets/upgrade_fortune_1')
        .itemInputs([
            'mininggadgets:upgrade_empty',
            '2x gtceu:ev_sensor',
            '#gtceu:circuits/ev',
            '2x #forge:plates/titanium',
            '2x #forge:storage_blocks/lapis'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('mininggadgets:upgrade_fortune_1')
        .duration(300)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:mininggadgets/upgrade_fortune_2')
        .itemInputs([
            'mininggadgets:upgrade_fortune_1',
            '2x gtceu:iv_sensor',
            '#gtceu:circuits/iv',
            '2x #forge:plates/tungsten_steel',
            '2x #forge:storage_blocks/lapis'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('mininggadgets:upgrade_fortune_2')
        .duration(400)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:mininggadgets/upgrade_fortune_3')
        .itemInputs([
            'mininggadgets:upgrade_fortune_2',
            '2x gtceu:luv_sensor',
            '#gtceu:circuits/luv',
            '2x #forge:plates/rhodium_plated_palladium',
            '2x #forge:storage_blocks/lapis'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('mininggadgets:upgrade_fortune_3')
        .duration(600)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:mininggadgets/upgrade_size_1')
        .itemInputs([
            'mininggadgets:upgrade_empty',
            'gtceu:ev_field_generator',
            '2x gtceu:ev_electric_piston',
            '#gtceu:circuits/ev',
            '4x #forge:plates/titanium'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('mininggadgets:upgrade_size_1')
        .duration(300)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:mininggadgets/upgrade_size_2')
        .itemInputs([
            'mininggadgets:upgrade_size_1',
            'gtceu:iv_field_generator',
            '2x gtceu:iv_electric_piston',
            '#gtceu:circuits/iv',
            '4x #forge:plates/tungsten_steel'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('mininggadgets:upgrade_size_2')
        .duration(400)
        .EUt(IV);

    allthemods.recipes.gtceu.assembler('gregification:mininggadgets/upgrade_size_3')
        .itemInputs([
            'mininggadgets:upgrade_size_2',
            'gtceu:luv_field_generator',
            '2x gtceu:luv_electric_piston',
            '#gtceu:circuits/luv',
            '4x #forge:plates/rhodium_plated_palladium'
        ])
        .inputFluids('#forge:soldering_alloy 576')
        .itemOutputs('mininggadgets:upgrade_size_3')
        .duration(600)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler('gregification:mininggadgets/upgrade_silk')
        .itemInputs([
            'mininggadgets:upgrade_empty',
            'gtceu:ev_robot_arm',
            'gtceu:ev_sensor',
            '#gtceu:circuits/ev',
            '2x #forge:plates/titanium',
            '4x #forge:slimeballs'
        ])
        .inputFluids('#forge:soldering_alloy 288')
        .itemOutputs('mininggadgets:upgrade_silk')
        .duration(300)
        .EUt(EV);

    allthemods.recipes.gtceu.assembler('gregification:mininggadgets/upgrade_magnet')
        .itemInputs([
            'mininggadgets:upgrade_empty',
            '4x #forge:rods/magnetic_steel',
            '#gtceu:circuits/hv',
            '2x #forge:plates/stainless_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('mininggadgets:upgrade_magnet')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:mininggadgets/upgrade_freezing')
        .itemInputs([
            'mininggadgets:upgrade_empty',
            'gtceu:hv_electric_pump',
            '4x minecraft:packed_ice',
            '#gtceu:circuits/hv',
            '2x #forge:plates/stainless_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('mininggadgets:upgrade_freezing')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:mininggadgets/upgrade_light_placer')
        .itemInputs([
            'mininggadgets:upgrade_empty',
            'gtceu:hv_emitter',
            '2x minecraft:redstone_lamp',
            '4x #forge:dusts/glowstone',
            '#gtceu:circuits/hv'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('mininggadgets:upgrade_light_placer')
        .duration(200)
        .EUt(HV);

    allthemods.recipes.gtceu.assembler('gregification:mininggadgets/upgrade_void_junk')
        .itemInputs([
            'mininggadgets:upgrade_empty',
            'gtceu:item_voiding_cover',
            '#gtceu:circuits/hv',
            '2x #forge:plates/stainless_steel'
        ])
        .inputFluids('#forge:soldering_alloy 144')
        .itemOutputs('mininggadgets:upgrade_void_junk')
        .duration(200)
        .EUt(HV);
})
