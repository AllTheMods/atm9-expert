// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.recipes.gtceu.autoclave('gregification:cubic_zirconia_gem')
        .itemInputs('#forge:dusts/zirconium')
        .inputFluids('#forge:oxygen 2000')        
        .itemOutputs('gtceu:cubic_zirconia_gem')
        .duration(800)
        .EUt(LuV);

    allthemods.recipes.gtceu.crystal_growth_chamber('gregification:cubic_zirconia_boule')
        .itemInputs('#forge:exquisite_gems/cubic_zirconia', '#forge:dusts/yttrium_oxide')
        .inputFluids('#forge:zirconium 1296')
        .circuit(1)
        .stage(75, null, true, null)
        .stage(60, null, true, null)
        .stage(50, 'gtceu:cubic_zirconia_boule', true, null)
        .addData('ebf_temp', 9001)
        .duration(160)
        .EUt(LuV);

    allthemods.recipes.gtceu.crystal_growth_chamber('gregification:cubic_zirconia_boule_seeded')
        .itemInputs('#forge:exquisite_gems/cubic_zirconia', '#forge:dusts/yttrium_oxide')
        .chancedInput('gtceu:cubic_zirconia_wafer', 1000, 0)
        .inputFluids('#forge:zirconium 1296')
        .circuit(2)
        .stage(90, null, true, null)
        .stage(80, null, true, null)
        .stage(70, 'gtceu:cubic_zirconia_boule', true, null)
        .addData('ebf_temp', 9001)
        .duration(160)
        .EUt(LuV);

    allthemods.recipes.gtceu.crystal_growth_chamber('gregification:cubic_zirconia_boule_seeded_argon')
        .itemInputs('#forge:exquisite_gems/cubic_zirconia', '#forge:dusts/yttrium_oxide')
        .chancedInput('gtceu:cubic_zirconia_wafer', 1000, 0)
        .inputFluids('#forge:zirconium 1296', '#forge:argon 4000')
        .circuit(3)
        .stage(100, null, true, null)
        .stage(95, null, true, null)
        .stage(90, 'gtceu:cubic_zirconia_boule', true, null)
        .addData('ebf_temp', 9001)
        .duration(160)
        .EUt(LuV);

    allthemods.recipes.gtceu.chemical_reactor('gregification:yttrium_oxide_dust')
        .itemInputs('2x #forge:dusts/yttrium')
        .inputFluids('#forge:oxygen 3000')
        .itemOutputs('gtceu:yttrium_oxide_dust')
        .duration(400)
        .circuit(9)
        .EUt(IV);    

    allthemods.recipes.gtceu.crystal_growth_chamber('gregification:bismuth_telluride_boule')
        .itemInputs('#forge:exquisite_gems/bismuth_telluride', '#forge:dusts/antimony_telluride')
        .inputFluids('#forge:bismuth_telluride 1296')
        .circuit(1)
        .stage(75, null, true, null)
        .stage(60, null, true, null)
        .stage(50, 'gtceu:bismuth_telluride_boule', true, null)
        .addData('ebf_temp', 7200)
        .duration(160)
        .EUt(ZPM);

    allthemods.recipes.gtceu.crystal_growth_chamber('gregification:bismuth_telluride_boule_seeded')
        .itemInputs('#forge:exquisite_gems/bismuth_telluride', '#forge:dusts/antimony_telluride')
        .chancedInput('gtceu:bismuth_telluride_wafer', 1000, 0)
        .inputFluids('#forge:bismuth_telluride 1296')
        .circuit(2)
        .stage(90, null, true, null)
        .stage(80, null, true, null)
        .stage(70, 'gtceu:bismuth_telluride_boule', true, null)
        .addData('ebf_temp', 7200)
        .duration(160)
        .EUt(ZPM);

    allthemods.recipes.gtceu.crystal_growth_chamber('gregification:bismuth_telluride_boule_seeded_argon')
        .itemInputs('#forge:exquisite_gems/bismuth_telluride', '#forge:dusts/antimony_telluride')
        .chancedInput('gtceu:bismuth_telluride_wafer', 1000, 0)
        .inputFluids('#forge:bismuth_telluride 1296', '#forge:argon 4000')
        .circuit(3)
        .stage(100, null, true, null)
        .stage(95, null, true, null)
        .stage(90, 'gtceu:bismuth_telluride_boule', true, null)
        .addData('ebf_temp', 7200)
        .duration(160)
        .EUt(ZPM);
    
        
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
