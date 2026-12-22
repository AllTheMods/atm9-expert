// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {

    const [ ULV, LV, MV, HV, EV, IV, LuV, ZPM, UV, UHV, UEV, UIV, UXV, OpV, MAX ] = GTValues.VA
    const LUV = LuV; // matches your getVoltage() LuV tier
    const DUR = 200;
/*
         {
            //done
            nbt: 'PHABioplastic',
            name: 'PHA Bioplastic Strain',
            bTier: 2,
            parent: 'Clostridium',
            children: [],
            origin: null,
            catalyst: 'gtceu:carbon_fibers'
            //uses: advanced/refined bioplastic polymer (real PHA - polyhydroxyalkanoate - bacterial bioplastic)
        },*/

    const bacteriaChainStrains = [
        { nbt: 'PichiaPastoris', name: 'Pichia pastoris', parent: 'Escherichia coli' },
        { nbt: 'ApisSymbiont', name: 'Apis Symbiont', parent: 'Mycorrhizal Symbiont Strain' },
        { nbt: 'Saccharomyces', name: 'Saccharomyces cerevisiae', parent: '' },
        { nbt: 'Methanogenesis', name: 'Methanogenesis Dominus', parent: 'Saccharomyces cerevisiae' },
        { nbt: 'DeinococcusRadiodurans', name: 'Deinococcus radiodurans', parent: 'Methanogenesis Dominus' },
        { nbt: 'Sphingomonas', name: 'Sphingomonas', parent: 'Deinococcus radiodurans' },
        { nbt: 'Rhizobacterium', name: 'Nitrogen-Fixing Rhizobacteria', parent: '' },
        { nbt: 'Desulfovibrio', name: 'Desulfovibrio', parent: '' },
        { nbt: 'Clostridium', name: 'Clostridium Cellulose-Alpha', parent: '' },
        { nbt: 'CaulobacterCrescentus', name: 'Caulobacter crescentus', parent: 'Escherichia coli' },
        { nbt: 'PHABioplastic', name: 'PHA Bioplastic Strain', parent: 'Clostridium Cellulose-Alpha' },
        { nbt: 'CuproSymbiont', name: 'Cupro-Symbiont', parent: 'Mycorrhizal Symbiont Strain' },
        { nbt: 'Cyanobacterium', name: 'Cyanobacterium Aeronos', parent: '' },        
        { nbt: 'Dehalococcoides', name: 'Dehalococcoides', parent: '' },
        { nbt: 'Rhodoferax', name: 'Rhodoferax ferrireducens', parent: '' },
        { nbt: 'ArcaneMycelial', name: 'Arcane Mycelial', parent: 'Mycorrhizal Symbiont Strain' },
        { nbt: 'AreoMycorrhizalOstrum', name: 'Areo-Mycorrhizal Ostrum', parent: 'Mycorrhizal Symbiont Strain' },
        { nbt: 'LunarCaseous', name: 'Lunar Caseous', parent: 'Mycorrhizal Symbiont Strain' },
        { nbt: 'AcidithiobacillusFerrooxidans', name: 'Acidithiobacillus ferrooxidans', parent: 'Desulfovibrio' },
    ];

    const bacteriaStageItems = (strain) => {
        const nbtTag = `{bacteriaSpecies:"${strain.nbt}"}`;
        const strainNameText = Text.translate(`atm9e.bacteria.strain.${strain.nbt.toLowerCase()}`);

        return {
            base: Item.of('gtceu:bacteria_gene_sample', `{bacteriaSpecies:"${strain.nbt}",speciesName:"${strain.name}",parentName:"${strain.parent}",parent2Name:""}`).strongNBT(),

            seedCulture: Item.of('gtceu:bacteria_seed_dust', nbtTag)
                .withName(Text.translate('atm9e.bacteria.stage.seed_culture', strainNameText).green()).strongNBT(),

            cultivatedBacteria: Item.of('gtceu:bacteria_cultivated_dust', nbtTag)
                .withName(Text.translate('atm9e.bacteria.stage.cultivated_bacteria', strainNameText).green()).strongNBT(),

            vegetativeCulture: Item.of('gtceu:bacteria_vegetative_dust', nbtTag)
                .withName(Text.translate('atm9e.bacteria.stage.vegetative_culture', strainNameText).green()).strongNBT(),

            bacterialMatrix: Item.of('gtceu:bacteria_matrix_dust', nbtTag)
                .withName(Text.translate('atm9e.bacteria.stage.bacterial_matrix', strainNameText).green()).strongNBT(),

            mutatedBacterium: Item.of('gtceu:bacteria_mutated_dust', nbtTag)
                .withName(Text.translate('atm9e.bacteria.stage.mutated_bacterium', strainNameText).green()).strongNBT(),

            colony: Item.of('gtceu:bacteria_colony_dust', nbtTag)
                .withName(Text.translate('atm9e.bacteria.stage.colony', strainNameText).green()).strongNBT(),
        };
    };

    const colonyOf = (nbt) => bacteriaStageItems(bacteriaChainStrains.find(s => s.nbt === nbt)).colony;

    const speciesIn = (id, nbt) => Item.of(id, `{bacteriaSpecies:"${nbt}"}`).weakNBT().withCount(1);
    const colonyIn = (nbt, n) => speciesIn('gtceu:bacteria_colony_dust', nbt).withCount(n || 1);

    allthemods.recipes.gtceu.chemical_reactor(`gregification:bacteria/slime_slurry`)
        .itemInputs('32x #forge:dusts/green_slime', '32x #forge:dusts/blue_slime')
        .inputFluids('minecraft:water 16000')
        .outputFluids('gtceu:slime_slurry 50', 'gtceu:slime_waste_water 15950')
        .duration(DUR)
        .EUt(IV);
        
    bacteriaChainStrains.forEach(strain => {

        let pichia = bacteriaStageItems(strain);
        let strainName = strain.nbt.toLowerCase();
        // Step 1: Bacterial Vat
        allthemods.recipes.gtceu.bacterial_vat(`gregification:bacteria/${strainName}_seed_culture`)
            .itemInputs(speciesIn('gtceu:bacteria_gene_sample', strain.nbt))
            .inputFluids('#forge:rotten_flesh 1000', '#forge:water_stage_1 250')
            .itemOutputs(pichia.seedCulture)
            .duration(DUR)
            .addData('ebf_temp', 5400)
            .EUt(LUV);

        // Step 2: Bacterial Growth Chamber
        allthemods.recipes.gtceu.bacterial_growth_chamber(`gregification:bacteria/${strainName}_cultivated`)
            .itemInputs(speciesIn('gtceu:bacteria_seed_dust', strain.nbt))
            .inputFluids('#forge:biomass 1000', '#forge:water_stage_2 250') // TODO: confirm real biomass fluid/item id
            .itemOutputs(pichia.cultivatedBacteria)
            .duration(DUR)
            .addData('ebf_temp', 5400)
            .EUt(LUV);

        // Step 3: Chemical Reactor
        allthemods.recipes.gtceu.chemical_reactor(`gregification:bacteria/${strainName}_vegetative`)
            .itemInputs(speciesIn('gtceu:bacteria_cultivated_dust', strain.nbt))
            .inputFluids('#forge:glycerol 1000', '#forge:water_stage_3 250')
            .itemOutputs(pichia.vegetativeCulture)
            .duration(DUR)
            .EUt(LUV);

        // Step 4: Mixer
        allthemods.recipes.gtceu.mixer(`gregification:bacteria/${strainName}_matrix`)
            .itemInputs(speciesIn('gtceu:bacteria_vegetative_dust', strain.nbt), '#forge:dusts/agar') // TODO: confirm real agar id
            .inputFluids('#forge:water_stage_4 250')
            .itemOutputs(pichia.bacterialMatrix)
            .duration(DUR)
            .EUt(LUV);

        allthemods.recipes.gtceu.mixer(`gregification:bacteria/${strainName}_matrix_alginate`)
            .itemInputs(speciesIn('gtceu:bacteria_vegetative_dust', strain.nbt), '2x #forge:dusts/sodium_alginate')
            .inputFluids('#forge:water_stage_4 250')
            .itemOutputs(pichia.bacterialMatrix)
            .duration(DUR * 2)
            .EUt(LUV);

        // Step 5: Chemical Reactor
        allthemods.recipes.gtceu.chemical_reactor(`gregification:bacteria/${strainName}_mutated`)
            .itemInputs(speciesIn('gtceu:bacteria_matrix_dust', strain.nbt), '#forge:dusts/protactinium')
            .inputFluids('#forge:mutation_fluid 100', '#forge:water_stage_5 250')
            .itemOutputs(pichia.mutatedBacterium)
            .duration(DUR)
            .EUt(LUV);

        //alternate
        allthemods.recipes.gtceu.chemical_reactor(`gregification:bacteria/${strainName}_mutated_slime`)
            .itemInputs(speciesIn('gtceu:bacteria_matrix_dust', strain.nbt), '#forge:dusts/protactinium')
            .inputFluids('#forge:mutation_fluid 100', 'gtceu:slime_slurry 250')
            .itemOutputs(pichia.mutatedBacterium)
            .duration(DUR)
            .EUt(LUV);

        // Step 6: Large Chemical Reactor
        allthemods.recipes.gtceu.large_chemical_reactor(`gregification:bacteria/${strainName}_colony`)
            .itemInputs(speciesIn('gtceu:bacteria_mutated_dust', strain.nbt))
            .inputFluids('#forge:growth_medium 250')
            .itemOutputs(pichia.colony)
            .duration(DUR)
            .EUt(LUV);
    });

    
    allthemods.recipes.gtceu.chemical_reactor(`gregification:bacteria/sugar_water`)
        .itemInputs('4x #forge:dusts/sugar')
        .inputFluids('#forge:water_stage_1 1000')
        .outputFluids('gtceu:sugar_water 1000')
        .duration(DUR)
        .EUt(LUV);

    let inputStrain = colonyIn('ApisSymbiont');
    allthemods.recipes.gtceu.mixer(`gregification:bacteria/substrate`)
        .itemInputs(inputStrain, '#forge:dusts/treated_wood')
        .inputFluids('#forge:sugar_water 1000')
        .itemOutputs('gtceu:bio_organic_pulp_dust')
        .duration(DUR)
        .EUt(LUV);

    allthemods.recipes.gtceu.chemical_reactor(`gregification:bacteria/microbial_biomass`)
        .itemInputs('5x #forge:dusts/bio_organic_pulp')
        .inputFluids('pneumaticcraft:yeast_culture 1000')
        .outputFluids('gtceu:microbial_biomass 1000')
        .duration(DUR)
        .EUt(LUV);

    allthemods.recipes.gtceu.chemical_reactor(`gregification:bacteria/nucleic_acid_mixture`)
        .inputFluids('#forge:microbial_biomass 1000', '#forge:water_stage_2 1000')
        .outputFluids('gtceu:nucleic_acid_mixture 1000')
        .duration(DUR)
        .EUt(LUV);

    allthemods.recipes.gtceu.chemical_reactor(`gregification:bacteria/concentrated_liquid_dna`)
        .inputFluids('#forge:nucleic_acid_mixture 1000', '#forge:enzyme_solution 1000', 'gendustry:liquid_dna 1000')
        .outputFluids('gtceu:concentrated_liquid_dna 1000')
        .duration(DUR)
        .EUt(LUV);

    allthemods.recipes.gtceu.chemical_reactor(`gregification:bacteria/enzyme_solution`)
        .itemInputs('#forge:dusts/rotten_flesh', '#forge:dusts/niter')
        .inputFluids('#forge:water_stage_3 1000')
        .outputFluids('gtceu:enzyme_solution 1000')
        .duration(DUR)
        .EUt(LUV);

    const productivity = Item.of('productivebees:gene', '{productivebees_gene_attribute:"productivity",productivebees_gene_purity:100,productivebees_gene_value:3}').strongNBT();
    const tolerance = Item.of('productivebees:gene', '{productivebees_gene_attribute:"weather_tolerance",productivebees_gene_purity:100,productivebees_gene_value:2}').strongNBT();
    const behavior = Item.of('productivebees:gene', '{productivebees_gene_attribute:"behavior",productivebees_gene_purity:100,productivebees_gene_value:2}').strongNBT();
    const endurance = Item.of('productivebees:gene', '{productivebees_gene_attribute:"endurance",productivebees_gene_purity:100,productivebees_gene_value:3}').strongNBT();


    allthemods.recipes.gtceu.gene_sequencer(`gregification:sequencer`)
        .itemInputs('#forge:tiny_dusts/platinum')
        .inputFluids('#forge:concentrated_liquid_dna 100')
        .chancedOutput('gtceu:dna', 500, 100)
        .chancedFluidOutput('gtceu:dna_tolerance 100', 50, 50)
        .chancedFluidOutput('gtceu:dna_productivity 100', 50, 50)
        .chancedFluidOutput('gtceu:dna_behavior 100', 50, 50)
        .chancedFluidOutput('gtceu:dna_endurance 100', 50, 50)
        .chancedFluidOutput('gtceu:dna_omega 20', 50, 50)
        .chancedFluidOutput('gtceu:dna_mutation 10', 50, 50)
        .duration(DUR)
        .EUt(LUV);

    allthemods.recipes.gtceu.canner(`gregification:sequencer/productivity`)
        .itemInputs('gtceu:glass_vial')
        .inputFluids('#forge:dna_productivity 100')
        .itemOutputs(productivity)
        .duration(DUR)
        .EUt(LUV);

    allthemods.recipes.gtceu.canner(`gregification:sequencer/tolerance`)
        .itemInputs('gtceu:glass_vial')
        .inputFluids('#forge:dna_tolerance 100')
        .itemOutputs(tolerance)
        .duration(DUR)
        .EUt(LUV);

    allthemods.recipes.gtceu.canner(`gregification:sequencer/behavior`)
        .itemInputs('gtceu:glass_vial')
        .inputFluids('#forge:dna_behavior 100')
        .itemOutputs(behavior)
        .duration(DUR)
        .EUt(LUV);

    allthemods.recipes.gtceu.canner(`gregification:sequencer/endurance`)
        .itemInputs('gtceu:glass_vial')
        .inputFluids('#forge:dna_endurance 100')
        .itemOutputs(endurance)
        .duration(DUR)
        .EUt(LUV);

    allthemods.recipes.gtceu.assembler(`gregification:sequencer/mutation`)
        .itemInputs('gtceu:treated_wood_pressure_plate', 'allthetweaks:atm_star')
        .inputFluids('#forge:dna_mutation 100')
        .itemOutputs(Item.of('forestry:frame_creative', '{force_mutations:1b}').strongNBT())
        .duration(DUR)
        .EUt(LUV);

    allthemods.recipes.gtceu.chemical_reactor(`gregification:chemical_reactor/bio_organic_nanocomposite`)
        .itemInputs('#forge:dusts/potassium_calcium_orthosilicate', colonyIn('Rhizobacterium'))
        .inputFluids('#forge:osmium 144')
        .itemOutputs('gtceu:bio_organic_nanocomposite_dust')
        .duration(200)
        .EUt(IV);

    allthemods.recipes.gtceu.large_chemical_reactor(`gregification:large_chemical_reactor/bio_organic_nanocomposite`)
        .itemInputs('#forge:dusts/phenylalanine', colonyIn('CaulobacterCrescentus'))
        .inputFluids('#forge:phenolic_resin 1440')
        .outputFluids('gtceu:organic_polymer 1440')
        .duration(300)
        .EUt(LuV);

    const rocketTiers = [
        { nbt: 'Saccharomyces', catalyst: '#forge:dusts/coke', eu: IV },
        { nbt: 'Methanogenesis', catalyst: '#forge:dusts/naquadah', eu: LuV },
        { nbt: 'DeinococcusRadiodurans', catalyst: '#forge:dusts/enriched_naquadah', eu: ZPM },
        { nbt: 'Sphingomonas', catalyst: '#forge:dusts/naquadria', eu: UV }
    ];

    rocketTiers.forEach((rocket, index) => {
        let baseFuel;
        if (index == 0) {
            baseFuel = '#forge:rocket_fuel';
        }
        else {
            baseFuel = `#forge:rocket_fuel_stage_${index}`;
        }
        let fuelStrain = colonyIn(rocket.nbt);
        allthemods.recipes.gtceu.chemical_reactor(`gregification:chemical_reactor/rocket_fuel_stage_${index + 1}`)
            .itemInputs(fuelStrain, rocket.catalyst)
            .inputFluids(`${baseFuel} 1000`)
            .outputFluids(`gtceu:rocket_fuel_stage_${index + 1} 100`)
            .duration(600)
            .EUt(rocket.eu);
    });

    
    let desulfovibrioStrain = colonyIn('Desulfovibrio');

    allthemods.recipes.gtceu.centrifuge('bacteria/process/spent_nuclear_waste')
        .itemInputs(desulfovibrioStrain)
        .inputFluids('#forge:spent_nuclear_waste 1000')
        .outputFluids('gtceu:digested_fission_products 400',
                    'gtceu:digested_fertile_actinides 300',
                    'gtceu:digested_transuranics 300')
        .duration(600)
        .EUt(LuV);
    
    allthemods.recipes.gtceu.large_chemical_reactor(`gregification:bacteria/living_gaia_plate`)
        .itemInputs('#forge:double_plates/gaia', colonyIn('Cyanobacterium'))
        .itemOutputs('gtceu:living_gaia_plate')
        .duration(300)
        .EUt(LuV);
    
    allthemods.recipes.gtceu.chemical_reactor(`gregification:bacteria/slime_waste_water_treatment`)
        .itemInputs(colonyIn('Dehalococcoides'))
        .inputFluids('#forge:water_stage_4 50', '#forge:slime_waste_water 15950')
        .outputFluids('gtceu:water_stage_5 2000')
        .duration(200)
        .EUt(IV);

    allthemods.recipes.gtceu.large_chemical_reactor(`gregification:bacteria/bacterial_cake_mana`)
        .itemInputs('minecraft:cake', colonyIn('Rhodoferax'))
        .inputFluids('#forge:sugar_water 4000', '#forge:glycerol 1000', '#forge:honey 4000')
        .outputFluids('gtceu:mana_essence 432000')
        .duration(600)
        .EUt(LuV);

    allthemods.recipes.gtceu.large_chemical_reactor(`gregification:bacteria/bacterial_crude_oil`)
        .itemInputs('12x #forge:dusts/bone_char', colonyIn('AreoMycorrhizalOstrum'))
        .inputFluids('#forge:biomass 64000', '#forge:hydrogen 64000')
        .outputFluids('gtceu:oil 64000')
        .duration(1200).EUt(IV);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.