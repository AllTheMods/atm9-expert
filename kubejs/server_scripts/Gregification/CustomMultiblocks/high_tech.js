// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

const $SizedIngredient = Java.loadClass('com.gregtechceu.gtceu.api.recipe.ingredient.SizedIngredient');
const TIME = {
    short: 600,
    medium: 800,
    long: 1000,
    very_long: 1200
};


const $ResearchManager = Java.loadClass('com.gregtechceu.gtceu.utils.ResearchManager');
const $NBTPredicateIngredient = Java.loadClass('com.gregtechceu.gtceu.api.recipe.ingredient.NBTPredicateIngredient');

ServerEvents.recipes(allthemods => {
    let t = GTRecipeTypes.get('prototype_assembler');
    if (t) {
        t.setHasResearchSlot(true);
        t.onRecipeBuild((b, p) => $ResearchManager.createDefaultResearchRecipe(b, p));
    } else {
        console.error('prototype_assembler type still null in ServerEvents.recipes!');
    }

    const gtRecipe = (recipeType, inputs, fluidIn, outputs, fluidOut, eu, duration, temp, customID, program) => {

        let firstOutput = Array.isArray(outputs) ? outputs[0] : outputs;
        let generatedId = customID || `gregification:${firstOutput.toString().replace(/^\d+[x ]\s*/, '').split(':').pop().replace(/[^a-zA-Z0-9_]/g, '_').toLowerCase()}`;

        //let generatedId = customID || `gregification:${outputs[0].replace(/^\d+x\s+/, '').replace(':', '_')}`;

        let recipe = allthemods.recipes.gtceu[recipeType](generatedId)
            .itemInputs(inputs)
            .itemOutputs(outputs)
            .duration(duration)
            .addData('ebf_temp', temp)
            .EUt(eu);

        if (fluidIn && fluidIn.length > 0) {
            recipe.inputFluids(fluidIn);
        }
        if (fluidOut && fluidOut.length > 0) {
            recipe.outputFluids(fluidOut);
        }
        if (program) {
            recipe.circuit(program);
        }

        return recipe;
    };


    const elements = ['fire', 'water', 'air', 'earth'];
    const gemDuration = 200;
    elements.forEach(element => {
        allthemods.recipes.gtceu.crystal_growth_chamber(`gregification:crystal_growth/crude_${element}_gem`)
            .itemInputs(`4x #elementalcraft:shards/${element}`, `elementalcraft:${element}crystal`)
            .inputFluids('#forge:water_stage_2 250')
            .circuit(1)
            .stage(90, `elementalcraft:crude_${element}_gem`, true, null)
            .addData('ebf_temp', COIL_TEMPS.NICHROME)
            .duration(gemDuration)
            .EUt(EV);

        allthemods.recipes.gtceu.crystal_growth_chamber(`gregification:crystal_growth/crude_${element}_gem_boosted`)
            .itemInputs(`6x #elementalcraft:shards/${element}`, `elementalcraft:${element}crystal`)
            .inputFluids('#forge:water_stage_2 250')
            .circuit(11)
            .stage(100, `elementalcraft:crude_${element}_gem`, true, null)
            .addData('ebf_temp', COIL_TEMPS.NICHROME)
            .duration(gemDuration)
            .EUt(EV);

        allthemods.recipes.gtceu.crystal_growth_chamber(`gregification:crystal_growth/fine_${element}_gem`)
            .itemInputs(`8x #elementalcraft:shards/${element}`, `elementalcraft:${element}crystal`)
            .inputFluids('#forge:water_stage_2 250', '#forge:water_stage_3 250')
            .circuit(2)
            .stage(90, null, true, null)
            .stage(75, `elementalcraft:fine_${element}_gem`, true, null)
            .addData('ebf_temp', COIL_TEMPS.RTM)
            .duration(gemDuration)
            .EUt(EV);

        allthemods.recipes.gtceu.crystal_growth_chamber(`gregification:crystal_growth/fine_${element}_gem_boosted`)
            .itemInputs(`12x #elementalcraft:shards/${element}`, `elementalcraft:${element}crystal`)
            .inputFluids('#forge:water_stage_2 250', '#forge:water_stage_3 250')
            .circuit(12)
            .stage(100, null, true, null)
            .stage(95, `elementalcraft:fine_${element}_gem`, true, null)
            .addData('ebf_temp', COIL_TEMPS.RTM)
            .duration(gemDuration)
            .EUt(EV);

        allthemods.recipes.gtceu.crystal_growth_chamber(`gregification:crystal_growth/pristine_${element}_gem`)
            .itemInputs(`12x #elementalcraft:shards/${element}`, `elementalcraft:${element}crystal`)
            .inputFluids('#forge:water_stage_2 250', '#forge:water_stage_3 250', '#forge:water_stage_4 250')
            .circuit(3)
            .stage(90, null, true, null)
            .stage(75, null, true, null)
            .stage(60, `elementalcraft:pristine_${element}_gem`, true, null)
            .addData('ebf_temp', COIL_TEMPS.HSS_G)
            .duration(gemDuration)
            .EUt(EV);

        allthemods.recipes.gtceu.crystal_growth_chamber(`gregification:crystal_growth/pristine_${element}_gem_boosted`)
            .itemInputs(`18x #elementalcraft:shards/${element}`, `elementalcraft:${element}crystal`)
            .inputFluids('#forge:water_stage_2 250', '#forge:water_stage_3 250', '#forge:water_stage_4 250')
            .circuit(13)
            .stage(100, null, true, null)
            .stage(95, null, true, null)
            .stage(90, `elementalcraft:pristine_${element}_gem`, true, null)
            .addData('ebf_temp', COIL_TEMPS.HSS_G)
            .duration(gemDuration)
            .EUt(EV);

        gtRecipe('crystal_growth_chamber',
            [
                `4x #elementalcraft:shards/${element}`,
                `elementalcraft:crude_${element}_gem`,
            ],
            '#forge:water_stage_3 250',
            `elementalcraft:fine_${element}_gem`,
            null,
            2048,
            300,
            4500,
            `gregification:fine_${element}_gem`
        );

        gtRecipe('crystal_growth_chamber',
            [
                `4x #elementalcraft:shards/${element}`,
                `elementalcraft:fine_${element}_gem`,
            ],
            '#forge:water_stage_4 250',
            `elementalcraft:pristine_${element}_gem`,
            null,
            2048,
            300,
            5400,
            `gregification:pristine_${element}_gem`
        );
    });


    allthemods.recipes.gtceu.crystal_growth_chamber('gregification:chemical_reactor/yag_dope')
        .itemInputs('3x #forge:dusts/yttrium_oxide', '5x #forge:dusts/aluminium_oxide')
        .inputFluids('#forge:oxygen 54000', '#forge:aluminium 2592', '#forge:yttrium 2592')
        .circuit(1)
        .stage(75, null, true, null)
        .stage(60, null, true, null)
        .stage(50, 'gtceu:yttrium_aluminium_garnet_boule', true, null)
        .addData('ebf_temp', COIL_TEMPS.NAQUADAH)
        .duration(240)
        .EUt(LuV);

    allthemods.recipes.gtceu.crystal_growth_chamber('gregification:chemical_reactor/yag_dope_argon')
        .itemInputs('3x #forge:dusts/yttrium_oxide', '5x #forge:dusts/aluminium_oxide')
        .inputFluids('#forge:oxygen 54000', '#forge:aluminium 2592', '#forge:yttrium 2592', '#forge:argon 4000')
        .circuit(2)
        .stage(90, null, true, null)
        .stage(80, null, true, null)
        .stage(70, 'gtceu:yttrium_aluminium_garnet_boule', true, null)
        .addData('ebf_temp', COIL_TEMPS.NAQUADAH)
        .duration(240)
        .EUt(LuV);


    allthemods.recipes.gtceu.crystal_growth_chamber('gregification:crystal_growth/nd_yag_boule')
        .itemInputs('#forge:dusts/neodymium_doped_yttrium_aluminium_garnet')
        .inputFluids('#forge:neodymium_doped_yttrium_aluminium_garnet 1296')
        .circuit(1)
        .stage(75, null, true, null)
        .stage(60, null, true, null)
        .stage(50, 'gtceu:neodymium_doped_yttrium_aluminium_garnet_boule', true, null)
        .addData('ebf_temp', COIL_TEMPS.TRINIUM)
        .duration(240)
        .EUt(ZPM);

    allthemods.recipes.gtceu.crystal_growth_chamber('gregification:crystal_growth/nd_yag_boule_argon')
        .itemInputs('#forge:dusts/neodymium_doped_yttrium_aluminium_garnet')
        .inputFluids('#forge:neodymium_doped_yttrium_aluminium_garnet 1296', '#forge:argon 4000')
        .circuit(2)
        .stage(90, null, true, null)
        .stage(80, null, true, null)
        .stage(70, 'gtceu:neodymium_doped_yttrium_aluminium_garnet_boule', true, null)
        .addData('ebf_temp', COIL_TEMPS.TRINIUM)
        .duration(240)
        .EUt(ZPM);

    allthemods.recipes.gtceu.crystal_growth_chamber('gregification:crystal_growth/pr_yag_boule')
        .itemInputs('#forge:dusts/praseodymium_doped_yttrium_aluminium_garnet')
        .inputFluids('#forge:praseodymium_doped_yttrium_aluminium_garnet 1296')
        .circuit(1)
        .stage(75, null, true, null)
        .stage(60, null, true, null)
        .stage(50, 'gtceu:praseodymium_doped_yttrium_aluminium_garnet_boule', true, null)
        .addData('ebf_temp', COIL_TEMPS.NAQUADAH)
        .duration(240)
        .EUt(LuV);

    allthemods.recipes.gtceu.crystal_growth_chamber('gregification:crystal_growth/pr_yag_boule_argon')
        .itemInputs('#forge:dusts/praseodymium_doped_yttrium_aluminium_garnet')
        .inputFluids('#forge:praseodymium_doped_yttrium_aluminium_garnet 1296', '#forge:argon 4000')
        .circuit(2)
        .stage(90, null, true, null)
        .stage(80, null, true, null)
        .stage(70, 'gtceu:praseodymium_doped_yttrium_aluminium_garnet_boule', true, null)
        .addData('ebf_temp', COIL_TEMPS.NAQUADAH)
        .duration(240)
        .EUt(LuV);


    allthemods.recipes.gtceu.environmental_accumulator('gregification:environmental_accumulator/sunnarium')
        .notConsumable('gtceu:solar_relic')
        .itemInputs('#forge:dusts/glowstone')
        .itemOutputs('gtceu:sunnarium_dust')
        .daytime()
        .circuit(1)
        .duration(14400)
        .EUt(ZPM);

    allthemods.recipes.gtceu.environmental_accumulator('gregification:environmental_accumulator/sunnarium_tachyon')
        .notConsumable('gtceu:solar_relic')
        .itemInputs('#forge:dusts/glowstone', 'gtceu:tachyon')
        .itemOutputs('gtceu:sunnarium_dust')
        .daytime()
        .circuit(2)
        .duration(1440)
        .EUt(ZPM);

    allthemods.recipes.gtceu.environmental_accumulator('gregification:environmental_accumulator/lunarium')
        .notConsumable('forbidden_arcanus:crescent_moon')
        .itemInputs('#forge:dusts/moon_stone')
        .itemOutputs('gtceu:lunarium_dust')
        .daytime(true)
        .circuit(1)
        .duration(14400)
        .EUt(ZPM);

    allthemods.recipes.gtceu.environmental_accumulator('gregification:environmental_accumulator/lunarium_tachyon')
        .notConsumable('forbidden_arcanus:crescent_moon')
        .itemInputs('#forge:dusts/moon_stone', 'gtceu:tachyon')
        .itemOutputs('gtceu:lunarium_dust')
        .daytime(true)
        .circuit(2)
        .duration(1440)
        .EUt(ZPM);



    const gtRecipeResearch = (recipeType, outputs, inputs, fluids, duration, eu, researchItem, CWUt, customID, rID) => {


        let firstOutput = Array.isArray(outputs) ? outputs[0] : outputs;
        let generatedId = customID || `gregification:${firstOutput.toString().replace(/^\d+[x ]\s*/, '').split(':').pop().replace(/[^a-zA-Z0-9_]/g, '_').toLowerCase()}`;
        let recipe = allthemods.recipes.gtceu[recipeType](generatedId)
            .itemOutputs(outputs)
            .itemInputs(inputs)
            .duration(duration)            
            .EUt(eu);
            if (recipeType === 'crystal_growth_chamber'){recipe.addData('ebf_temp', 1800)}

        if (fluids) {
            recipe.inputFluids(fluids);
        }

        if (researchItem) {
            if (CWUt) {
                recipe.stationResearch(b =>
                    b.researchStack(researchItem)
                        .researchId(rID)
                        .EUt(eu / 4)
                        .CWUt(CWUt)
                );
            }
            else {
                recipe.scannerResearch(researchItem);
            }
        }
    };



    allthemods.shaped(
        'gtceu:gene_sequencer',
        [
            'CPC',
            'PHV',
            'CPC'
        ],
        {
            C: '#gtceu:circuits/iv',
            H: 'gtceu:iv_machine_hull',
            P: 'gtceu:iv_electric_pump',
            V: 'gtceu:iv_conveyor_module'
        }
    )

    allthemods.shaped(
        'gtceu:prototype_assembler',
        [
            'PCP',
            'MHM',
            'PCP'
        ],
        {
            C: '#gtceu:circuits/iv',
            H: 'gtceu:iv_machine_hull',
            P: '#forge:plates/tungsten_steel',
            M: 'gtceu:iv_electric_motor'
        }
    )

    allthemods.shaped(
        'gtceu:psycho_fraculator',
        [
            'PAP',
            'CHC',
            'PVP'
        ],
        {
            C: '#gtceu:circuits/luv',
            H: 'gtceu:luv_machine_hull',
            P: '#forge:plates/iridium',
            V: 'gtceu:luv_electric_pump',
            A: 'gtceu:advanced_computer_casing'
        }
    )

    allthemods.shaped('gtceu:neuro_interface',
        [
            'PAP',
            'CHC',
            'PAP'
        ],
        {
            C: '#gtceu:circuits/luv',
            P: '#forge:plates/iridium',
            H: 'gtceu:luv_machine_hull',
            A: 'gtceu:advanced_computer_casing'
        }
    )



    //chaos shard crystal_growth_chamber recipe

    allthemods.recipes.gtceu.magnetic_containment_chamber('gregification:concentrated_dark_matter_synthesis')
        .itemInputs('#forge:dusts/caesium', '2x gtceu:plutonic_quark')
        .inputFluids('#forge:purest_water 1000')
        .outputFluids('gtceu:concentrated_dark_matter 10')
        .duration(10000)
        .EUt(UV);


       

    allthemods.recipes.gtceu.hydro_electromagnetic_separator('gregificatoion:hydro_electromagnetic_separator/chaos_shards')
        .itemInputs('#forge:dusts/chaotic')
        .inputFluids('#forge:water_stage_6 100')
        .chancedOutput('draconicevolution:small_chaos_frag', 5000, 1000)
        .duration(400)
        .EUt(ZPM);


    



    const createModelBlueprints = (machineID, creature, BPitemID, outputs, inputs, fluids, duration, EUt, CWU, customID, skipBlueprints) => {
        const scanEU = IV;
        const scanDuration = 200;
        const fraculatorEU = IV;
        const fraculatorDuration = 5000;
        //const generatedId = customID || `gregification:${output[0].replace(/^\d+x\s+/, '').replace(':', '_')}`;
        const creativeBlueprint = `gtceu:blueprint_${BPitemID}`;

        let firstOutput = Array.isArray(outputs) ? outputs[0] : outputs;
        let generatedId = customID || `gregification:${firstOutput.toString().replace(/^\d+[x ]\s*/, '').split(':').pop().replace(/[^a-zA-Z0-9_]/g, '_').toLowerCase()}`;

        let cModel
        if (skipBlueprints != 1) {

            //self aware model            
            if (creature[0] == '~') { cModel = `twilightforest/${creature.slice(1)}`; }
            else if (creature[0] == '-') { cModel = `allthemodium/${creature.slice(1)}`; }
            else { cModel = creature; }

            const model = Item.of('hostilenetworks:data_model', `{data_model:{data:1254,id:"hostilenetworks:${cModel}"}}`).strongNBT();

            //model predicate for scanner
            const modelPredicate = NBTPredicates.all(
                NBTPredicates.eqString('data_model.id', `hostilenetworks:${cModel}`),
                NBTPredicates.gte('data_model.data', 1254)
            );

            if (creature[0] == '~' || creature[0] == '-') { creature = creature.slice(1); }

            let createDisplayParts = creature.split('_');
            let createDisplay = '';
            for (let i = 0; i < createDisplayParts.length; i++) {
                createDisplay += createDisplayParts[i].charAt(0).toUpperCase() + createDisplayParts[i].slice(1);
                if (i < createDisplayParts.length - 1) createDisplay += ' ';
            }
            //datastick from scanning the certificate
            const creatureText = Text.translate(`atm9e.hnn.creature.${creature}`);
            const modelNeurons = Item.of('gtceu:stem_cells', `{certificate:{id:"hostilenetworks:${creature}"}}`)
                .withName(Text.translate('atm9e.hnn.neurons.name', creatureText).red())
                .withLore([
                    Text.translate('atm9e.hnn.neurons.lore.1', creatureText).gold(),
                    Text.translate('atm9e.hnn.neurons.lore.2').white(),
                    Text.translate('atm9e.hnn.neurons.lore.3').white(),
                    Text.translate('atm9e.hnn.neurons.lore.4').white(),
                ]);
            const modelCertificate = modelNeurons.strongNBT();
            const certifiedNeurons = new $NBTPredicateIngredient(modelNeurons, NBTPredicates.eqString('certificate.id', `hostilenetworks:${creature}`));

            //datastick from scanner

            const bacteria = colonyIn('PichiaPastoris')
            allthemods.recipes.gtceu.neuro_interface(`${generatedId}_neural_interface`)
                .itemInputs(bacteria)
                .inputItemNbtPredicate(model, modelPredicate)
                .inputFluids('#forge:artificial_cerebrospinal_fluid 1000')
                .itemOutputs(modelCertificate)
                .duration(scanDuration)
                .EUt(scanEU);


            //datastick + blank blueprint for item blueprint
            allthemods.recipes.gtceu.psycho_fraculator(`${generatedId}_fraculation`)
                .itemInputs('gtceu:blueprint_blank')
                .notConsumable(certifiedNeurons)
                .chancedOutput(creativeBlueprint, 500, 500)
                .inputFluids('#forge:mind_control_serum 100')
                .duration(fraculatorDuration)
                .EUt(fraculatorEU);
        };

        //just creating the blueprint, skipping the rest of the process if skipBlueprints is not 0
        if (skipBlueprints != 2) {
            gtRecipeResearch(
                machineID,
                outputs,
                inputs,
                fluids,
                duration,
                EUt,
                creativeBlueprint,
                CWU,
                customID,
                BPitemID
            );
        };
    };

    createModelBlueprints('prototype_assembler', 'warden', 'mekasuit', ['mekanism:mekasuit_helmet'],
        [
            'allthemodium:unobtainium_helmet',            
            '2x #gtceu:circuits/zpm',
            '5x mekanism:hdpe_sheet',
            '5x mekanism:pellet_polonium',
            'mekanism:ultimate_induction_cell',
            '4x #forge:plates/scandium',            
            '5x #forge:plates/kevlar',
            '5x #forge:plates/living_gaia'
        ],
        '#forge:europium 720',
        6000,
        ZPM,
        16, null, 0
    );

    createModelBlueprints('prototype_assembler', 'warden', 'mekasuit', ['mekanism:mekasuit_bodyarmor'],
        [
            'allthemodium:unobtainium_chestplate',            
            '2x #gtceu:circuits/zpm',
            '8x mekanism:hdpe_sheet',
            '8x mekanism:pellet_polonium',
            'mekanism:ultimate_induction_cell',
            '4x #forge:plates/scandium',            
            '8x #forge:plates/kevlar',
            '8x #forge:plates/living_gaia'
        ],
        '#forge:europium 1152',
        6000,
        ZPM,
        16, null, 1
    );

    createModelBlueprints('prototype_assembler', 'warden', 'mekasuit', ['mekanism:mekasuit_pants'],
        [
            'allthemodium:unobtainium_leggings',            
            '2x #gtceu:circuits/zpm',
            '7x mekanism:hdpe_sheet',
            '7x mekanism:pellet_polonium',
            'mekanism:ultimate_induction_cell',
            '4x #forge:plates/scandium',            
            '7x #forge:plates/kevlar',
            '7x #forge:plates/living_gaia'
        ],
        '#forge:europium 1008',
        6000,
        ZPM,
        16, null, 1
    );

    createModelBlueprints('prototype_assembler', 'warden', 'mekasuit', ['mekanism:mekasuit_boots'],
        [
            'allthemodium:unobtainium_boots',
            '2x #gtceu:circuits/zpm',
            '4x mekanism:hdpe_sheet',
            '4x mekanism:pellet_polonium',
            'mekanism:ultimate_induction_cell',
            '4x #forge:plates/scandium',            
            '4x #forge:plates/kevlar',
            '4x #forge:plates/living_gaia'
        ],
        '#forge:europium 576',
        6000,
        ZPM,
        16, null, 1
    );

    createModelBlueprints('prototype_assembler', 'warden', 'mekasuit', ['mekanism:meka_tool'],
        [
            'allthemodium:alloy_paxel',
            'mekanism:atomic_disassembler',
            '#forge:singularities/unobtainium',
            '4x mekanism:supercharged_coil',
            '16x #gtceu:circuits/zpm'
        ],
        '#forge:antimatter 576',
        6000,
        ZPM,
        16, null, 1
    );

    createModelBlueprints('prototype_assembler', 'zombie', 'mob_swab', ['mob_grinding_utils:mob_swab'],
        [
            '#forge:rods/long/fireite',
            '2x gtceu:eldritch_cloth'
        ],
        null,
        600,
        ZPM, null, 0
    );

    createModelBlueprints('prototype_assembler', 'drowned', 'creative_container', ['elementalcraft:creative_container'],
        [
            'elementalcraft:container',
            'gtceu:element_fire',
            'gtceu:element_air',
            'gtceu:element_water',
            'gtceu:element_earth',
            'gtceu:ascended_star'
        ],
        null,
        6000,
        UV,
        32, null, 0
    );

    createModelBlueprints('prototype_assembler', 'enderman', 'waystone', ['waystones:waystone'],
        [
            'gtceu:dimensional_casing',
            'waystones:warp_stone',
            'gtceu:luv_emitter',
            'gtceu:luv_sensor',
            '4x #forge:plates/terrasteel',
            'bloodmagic:etherealslate'

        ],
        '#forge:argon 6000',
        600,
        LuV, null, null, 0
    );

    createModelBlueprints('prototype_assembler', 'enderman', 'waystone', ['waystones:warp_stone'],
        [
            '4x #forge:exquisite_gems/amethyst',
            '16x #gtceu:wires/hex/enderium',
            '4x #forge:plates/emerald',
            '#forge:frames/alfsteel',
            'occultism:witherite_dust'

        ],
        '#forge:ender 6000',
        600,
        LuV, null, null, 1
    );

    let elementHolder;
    elements.forEach(element => {
        elementHolder = Item.of('elementalcraft:creative_container', `{BlockEntityTag:{element_storage:{element_amount:1000000,element_capacity:1000000,element_type:"${element}"}}}`).strongNBT();
        gtRecipeResearch(
            'assembly_line',
            [elementHolder],
            [
                'elementalcraft:creative_container',
                `64x elementalcraft:pristine_${element}_gem`
            ],
            null,
            6000,
            ZPM,
            'elementalcraft:creative_container',
            32,
            `gregification:creative_container_${element}`, 'creative_element_container'
        );
    })

    createModelBlueprints('prototype_assembler', 'wither', 'laser_drill', ['industrialforegoing:laser_drill'],
        [
            'industrialforegoing:machine_frame_supreme',
            '2x #gtceu:circuits/luv',
            '4x #forge:gears/ferrognetic',
            '4x #forge:small_gears/osmiridium',
            '6x #forge:double_plates/cadmium_selenide',
            '16x #gtceu:wires/quadruple/cadmium_copper',
            'laserio:laser_connector_advanced',
            'gtceu:betavoltaic_microcell'
        ],
        ['#forge:polybenzimidazole 1000', '#forge:bromine 1000'],
        6000,
        ZPM, 8, null, 0
    );

    createModelBlueprints('prototype_assembler', 'wither', 'laser_drill', ['industrialforegoing:ore_laser_base'],
        [
            'industrialforegoing:machine_frame_supreme',
            'gtceu:titanium_crate',
            '2x #gtceu:circuits/luv',
            '#forge:frames/draconium',
            '4x gtceu:luv_electric_motor',
            'gtceu:luv_electric_piston',
            '4x #forge:gears/ferrognetic',
            '4x #forge:small_gears/osmiridium',
            '6x #forge:double_plates/cadmium_selenide'
        ],
        ['#forge:polybenzimidazole 1000', '#forge:ether_gas 1000'],
        6000,
        LuV, 8, null, 1
    );

    createModelBlueprints('prototype_assembler', 'wither', 'laser_drill', ['industrialforegoing:fluid_laser_base'],
        [
            'industrialforegoing:machine_frame_supreme',
            'gtceu:titanium_drum',
            '2x #gtceu:circuits/luv',
            '#forge:frames/draconium',
            '4x gtceu:luv_electric_motor',
            'gtceu:luv_electric_pump',
            '4x #forge:gears/ferrognetic',
            '4x #forge:small_gears/osmiridium',
            '6x #forge:double_plates/cadmium_selenide'
        ],
        ['#forge:polybenzimidazole 1000'],
        6000,
        LuV, 8, null, 1
    );

    createModelBlueprints('prototype_assembler', 'elder_guardian', 'quantum_computer', ['advanced_ae:quantum_core'],
        [
            'advanced_ae:quantum_unit',
            'advanced_ae:quantum_accelerator',
            'advanced_ae:quantum_storage_256',
            '8x ae2:singularity',
            '8x advanced_ae:shattered_singularity',
            '64x gtceu:germanium_diode',
            '#forge:frames/strontium_aluminate'
        ],
        ['#forge:quantum_infusion_source 10000', '#forge:polybenzimidazole 1440'],
        6000,
        UHV, 8, null, 0
    );


    const jUnobtainium = Item.of('ironjetpacks:jetpack', { Id: "ironjetpacks:unobtainium", Throttle: 1.0 }).strongNBT()
    const jCreative = Item.of('ironjetpacks:jetpack', { Id: "ironjetpacks:creative", Throttle: 1.0 }).strongNBT()

    const jCell = Item.of('ironjetpacks:cell', { Id: "ironjetpacks:creative" }).strongNBT()
    const jThruster = Item.of('ironjetpacks:thruster', { Id: "ironjetpacks:creative" }).strongNBT()
    const jCapacitor = Item.of('ironjetpacks:capacitor', { Id: "ironjetpacks:creative" }).strongNBT()


    allthemods.recipes.gtceu.assembler(`gregification:creative_jetpacks/creative_cell`)
        .itemInputs('powah:battery_nitro', '6x #forge:plates/cadmium_telluride', '16x #forge:fine_wires/alloy_atomic', '4x #gtceu:circuits/zpm')
        .itemOutputs(jCell)
        .inputFluids('#forge:polybenzimidazole 1000')
        .duration(400)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler(`gregification:creative_jetpacks/creative_thruster`)
        .itemInputs('ad_astra:steel_engine', '4x mekanism:ultimate_induction_cell', '4x #gtceu:circuits/zpm', '4x #forge:rods/strontium_aluminate')
        .itemOutputs(jThruster)
        .inputFluids('#forge:polybenzimidazole 1000')
        .duration(400)
        .EUt(LuV);

    allthemods.recipes.gtceu.assembler(`gregification:creative_jetpacks/creative_capacitor`)
        .itemInputs($SizedIngredient.create(jCell, 3), '#forge:singularities/lapotron', '4x #forge:plates/fireite', 'gtceu:empty_tier_ii_battery')
        .itemOutputs(jCapacitor)
        .inputFluids('#forge:polybenzimidazole 1000')
        .duration(400)
        .EUt(LuV);

    createModelBlueprints('prototype_assembler', 'ghast', 'flight_module', jCreative,
        [
            jUnobtainium,
            $SizedIngredient.create(jThruster, 2),
            jCapacitor,
            'gtceu:ascended_star'
        ],
        null,
        6000,
        UV, 16, 'creative_jetpack', 0
    );

    createModelBlueprints('prototype_assembler', 'blaze', 'cake', 'create:creative_blaze_cake',
        [
            'create:blaze_cake',
            'mysticalexpansion:divinium_coal_block',
            'gtceu:ascended_star'
        ],
        '#forge:chocolate 1024000',
        6000,
        UV, 16, 'creative_blaze_cake', 0
    );

    createModelBlueprints('prototype_assembler', '~death_tome', 'font', 'botania:creative_pool',
        [
            'botania:fabulous_pool',
            '64x botania:rune_pride',
            '64x botania:rune_wrath',
            '64x botania:rune_envy',
            '64x botania:rune_gluttony',
            '64x botania:rune_lust',
            '64x botania:rune_sloth',
            '64x botania:rune_greed',
            'gtceu:ascended_star'
        ],
        '#forge:mana 1024000',
        6000,
        UV, 16, null, 0
    );

    const fullTablet = Item.of('botania:mana_tablet', '{mana:500000}').strongNBT();
    const manaTablet = Item.of('botania:mana_tablet', '{creative:1b,mana:500000}').strongNBT();
    createModelBlueprints('prototype_assembler', '~death_tome', 'font', manaTablet,
        [
            fullTablet,
            '64x botania:rune_pride',
            '64x botania:rune_wrath',
            '64x botania:rune_envy',
            '64x botania:rune_gluttony',
            '64x botania:rune_lust',
            '64x botania:rune_sloth',
            '64x botania:rune_greed',
            'gtceu:ascended_star'
        ],
        '#forge:mana 1024000',
        6000,
        UV, 16, 'creative_mana_tablet', 1
    );


    createModelBlueprints('prototype_assembler', '~death_tome', 'font', 'appbot:creative_mana_cell',
        [
            'botania:creative_pool',
            '#forge:singularities/mana_essence',
            'ae2additions:super_cell_component_65m',
            'gtceu:ascended_star'
        ],
        '#forge:mana 1024000',
        6000,
        UV, 16, null, 1
    );

    createModelBlueprints('prototype_assembler', '~death_tome', 'font', 'bloodmagic:activationcrystalcreative',
        [
            '#forge:singularities/hellforged',
            'bloodmagic:activationcrystalweak',
            '64x bloodmagic:etherealslate',
            '64x #forge:exquisite_gems/demon',
            '64x #forge:exquisite_gems/corrosive',
            '64x #forge:exquisite_gems/destructive',
            '64x #forge:exquisite_gems/steadfast',
            '64x #forge:exquisite_gems/vengeful',
            'gtceu:ascended_star'
        ],
        '#forge:saturated_tau 1024000',
        6000,
        UV, 16, null, 1
    );

    createModelBlueprints('prototype_assembler', 'iron_golem', 'crux', 'pneumaticcraft:creative_compressed_iron_block',
        [
            '2x #forge:singularities/compressed_iron',
            'gtceu:ascended_star'
        ],
        '#forge:plastic 1024000',
        6000,
        UV, 16, null, 0
    );
    createModelBlueprints('prototype_assembler', 'iron_golem', 'crux', 'pneumaticcraft:creative_compressor',
        [
            '4x pneumaticcraft:creative_compressed_iron_block',
            'gtceu:ascended_star'
        ],
        '#forge:plastic 1024000',
        6000,
        UV, 16, null, 1
    );

    const creativeSpellBook = Item.of('ars_nouveau:creative_spell_book', '{mode:0.0d,spells:"intangible,ignite,flare,strength,craft,cold_snap,rune,snare,slowfall,freeze,split,crush,smelt,summon_steed,accelerate,summon_vex,lightning,grow,dampen,touch,invisibility,extract,delay,light,duration_down,exchange,place_block,summon_wolves,shield,conjure_water,cut,harm,interact,blink,amplify,phantom_block,fell,extend_time,heal,leap,redstone_signal,pierce,harvest,fortune,break,pickup,launch,dispel,haste,ender_inventory,pull,explosion,fangs,aoe,gravity,self,aquatic,projectile,wither,gust"}')
    createModelBlueprints('prototype_assembler', '~death_tome', 'font', 'ars_nouveau:creative_source_jar',
        [
            '#forge:singularities/source',
            '64x #forge:exquisite_gems/source',
            'gtceu:ascended_star'
        ],
        '#forge:source 1024000',
        6000,
        UV, 16, null, 1
    );

    createModelBlueprints('prototype_assembler', '~death_tome', 'font', creativeSpellBook,
        [
            'ars_nouveau:creative_source_jar',
            '#forge:singularities/source',
            'ars_nouveau:archmage_spell_book',
            'gtceu:ascended_star'
        ],
        '#forge:source 1024000',
        6000,
        UV, 16, 'creative_spell_book', 1
    );

    createModelBlueprints('prototype_assembler', '~death_tome', 'font', 'arseng:creative_source_cell',
        [
            'ars_nouveau:creative_source_jar',
            '#forge:singularities/source',
            'ae2additions:super_cell_component_65m',
            'gtceu:ascended_star'
        ],
        '#forge:source 1024000',
        6000,
        UV, 16, null, 1
    );


    createModelBlueprints('prototype_assembler', 'witch', 'thermal', 'thermal:rf_coil_creative_augment',
        [
            'allthetweaks:greg_star',
            'gtceu:ascended_star',
            '16x thermal_extra:abyssal_rf_coil_augment',
            '4x #forge:singularities/lapotron',
            '16x #forge:plates/strontium_aluminate',
            '16x gtceu:selenium_rectifier',
            '64x gtceu:germanium_diode',
            '64x gtceu:bioengineered_processor_mainframe',
            '64x #gtceu:wires/hex/nihonium_bismuth_alloy'
        ],
        '#forge:etrium 1024000',
        6000,
        OpV, 32, null, 0
    );

    createModelBlueprints('prototype_assembler', 'witch', 'thermal', 'thermal:machine_efficiency_creative_augment',
        [
            '16x thermal_extra:abyssal_machine_efficiency_augment',
            '64x #forge:plates/unobtainium',
            'gtceu:ascended_star'
        ],
        '#forge:lubricant 1024000',
        6000,
        UV, 8, null, 1
    );

    /*
    createModelBlueprints('prototype_assembler', 'witch', 'thermal', 'thermal:fluid_tank_creative_augment',
        [
            '16x thermal_extra:abyssal_fluid_tank_augment',
            '64x #forge:plates/unobtainium',
            'allthetweaks:atm_star'
        ],
        '#forge:lubricant 1024000',
        6000,
        LuV,8,null,1
    );*/

    createModelBlueprints('prototype_assembler', 'witch', 'thermal', 'thermal:machine_catalyst_creative_augment',
        [
            '16x thermal_extra:abyssal_machine_catalyst_augment',
            '64x #forge:plates/unobtainium',
            'gtceu:ascended_star'
        ],
        '#forge:lubricant 1024000',
        6000,
        UV, 8, null, 1
    );

    createModelBlueprints('prototype_assembler', 'spider', 'blood', 'evilcraft:creative_blood_drop',
        [
            '#forge:singularities/garmonbozia',
            'gtceu:ascended_star'
        ],
        '#forge:blood 1024000',
        6000,
        UV, 8, null, 0
    );


    let cube = Item.of('mekanism:creative_energy_cube', '{mekData:{EnergyContainers:[{Container:0b,stored:"18446744073709551615.9999"}]}}').strongNBT();

    createModelBlueprints('prototype_assembler', '-piglich', 'energy_core', cube,
        [
            'allthetweaks:greg_star',
            'gtceu:ascended_star',
            Ingredient.of('mekanism:ultimate_energy_cube', 1),
            '4x #forge:singularities/lapotron',            
            '16x #forge:plates/strontium_aluminate',
            '16x gtceu:selenium_rectifier',
            '64x gtceu:germanium_diode',
            '64x gtceu:bioengineered_processor_mainframe',
            '64x #gtceu:wires/hex/nihonium_bismuth_alloy'
        ],
        '#forge:etrium 1024000',
        6000,
        OpV, 32, 'mekanism_cube', 0
    );

    createModelBlueprints('prototype_assembler', '-piglich', 'energy_core', 'createaddition:creative_energy',
        [
            'allthetweaks:greg_star',
            'gtceu:ascended_star',
            'createaddition:alternator',
            '4x #forge:singularities/lapotron',
            '16x #forge:plates/strontium_aluminate',
            '16x gtceu:selenium_rectifier',
            '64x gtceu:germanium_diode',
            '64x gtceu:bioengineered_processor_mainframe',
            '64x #gtceu:wires/hex/nihonium_bismuth_alloy'
        ],
        '#forge:etrium 1024000',
        6000,
        OpV, 32, null, 1
    );

    createModelBlueprints('prototype_assembler', '-piglich', 'energy_core', 'ae2:creative_energy_cell',
        [
            'allthetweaks:greg_star',
            'gtceu:ascended_star',
            'ae2:energy_acceptor',
            '4x #forge:singularities/lapotron',            
            '16x #forge:plates/strontium_aluminate',
            '16x gtceu:selenium_rectifier',
            '64x gtceu:germanium_diode',
            '64x gtceu:bioengineered_processor_mainframe',
            '64x #gtceu:wires/hex/nihonium_bismuth_alloy'
        ],
        '#forge:etrium 1024000',
        6000,
        OpV, 32, null, 1
    );

    createModelBlueprints('prototype_assembler', '-piglich', 'energy_core', 'integrateddynamics:energy_battery_creative',
        [
            'allthetweaks:greg_star',
            'gtceu:ascended_star',
            'integrateddynamics:crystalized_menril_block',
            '4x #forge:singularities/lapotron',            
            '16x #forge:plates/strontium_aluminate',
            '16x gtceu:selenium_rectifier',
            '64x gtceu:germanium_diode',
            '64x gtceu:bioengineered_processor_mainframe',
            '64x #gtceu:wires/hex/nihonium_bismuth_alloy'
        ],
        '#forge:etrium 1024000',
        6000,
        OpV, 32, null, 1
    );

    createModelBlueprints('prototype_assembler', '-piglich', 'energy_core', 'powah:energy_cell_creative',
        [
            'allthetweaks:greg_star',
            'gtceu:ascended_star',
            'powah:energy_cell_nitro',
            '4x #forge:singularities/lapotron',            
            '16x #forge:plates/strontium_aluminate',
            '16x gtceu:selenium_rectifier',
            '64x gtceu:germanium_diode',
            '64x gtceu:bioengineered_processor_mainframe',
            '64x #gtceu:wires/hex/nihonium_bismuth_alloy'
        ],
        '#forge:etrium 1024000',
        6000,
        OpV, 32, null, 1
    );

    createModelBlueprints('prototype_assembler', '-piglich', 'energy_core', 'gtceu:creative_energy',
        [
            'allthetweaks:greg_star_block',
            'gtceu:ascended_star',
            '32x gtceu:uhv_16a_energy_converter',
            '16x kubejs:micro_universe_catalyst'
        ],
        '#forge:nether_star 1574640',
        38400,
        OpV, 32, 'gregification:gregtech_creative_energy', 1
    );

    createModelBlueprints('prototype_assembler', 'ender_dragon', 'outworld', null,
        null,
        null,
        6000,
        LuV, 32, "chaotic_blueprint", 2 //just make a blueprint
    );


});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.