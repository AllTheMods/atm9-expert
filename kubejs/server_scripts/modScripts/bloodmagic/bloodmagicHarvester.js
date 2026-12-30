// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {

    const catalystBlood = 5000
    const catalystDuration = 1200
    const plainBlood = 9000
    const plainDuration = 6000
    const splitBlood = 1000
    const splitDuration = 200
    const harvesterEut = IV

    allthemods.recipes.gtceu.will_harvester('gregification:grow_raw_crystals')
        .itemInputs('bloodmagic:rawcatalyst', '5x #forge:gems/demon')
        .inputFluids('#forge:blood ' + catalystBlood)
        .itemOutputs('10x bloodmagic:defaultcrystal')
        .circuit(1)
        .duration(catalystDuration)
        .EUt(harvesterEut)

    allthemods.recipes.gtceu.will_harvester('gregification:grow_corrosive_crystals')
        .itemInputs('bloodmagic:corrosivecatalyst', '5x #forge:gems/corrosive')
        .inputFluids('#forge:blood ' + catalystBlood)
        .itemOutputs('10x bloodmagic:corrosivecrystal')
        .circuit(1)
        .duration(catalystDuration)
        .EUt(harvesterEut)

    allthemods.recipes.gtceu.will_harvester('gregification:grow_destructive_crystals')
        .itemInputs('bloodmagic:destructivecatalyst', '5x #forge:gems/destructive')
        .inputFluids('#forge:blood ' + catalystBlood)
        .itemOutputs('10x bloodmagic:destructivecrystal')
        .circuit(1)
        .duration(catalystDuration)
        .EUt(harvesterEut)

    allthemods.recipes.gtceu.will_harvester('gregification:grow_vengeful_crystals')
        .itemInputs('bloodmagic:vengefulcatalyst', '5x #forge:gems/vengeful')
        .inputFluids('#forge:blood ' + catalystBlood)
        .itemOutputs('10x bloodmagic:vengefulcrystal')
        .circuit(1)
        .duration(catalystDuration)
        .EUt(harvesterEut)

    allthemods.recipes.gtceu.will_harvester('gregification:grow_steadfast_crystals')
        .itemInputs('bloodmagic:steadfastcatalyst', '5x #forge:gems/steadfast')
        .inputFluids('#forge:blood ' + catalystBlood)
        .itemOutputs('10x bloodmagic:steadfastcrystal')
        .circuit(1)
        .duration(catalystDuration)
        .EUt(harvesterEut)

    allthemods.recipes.gtceu.will_harvester('gregification:grow_raw_crystals_without_catalyst')
        .itemInputs('9x #forge:gems/demon')
        .inputFluids('#forge:blood ' + plainBlood)
        .itemOutputs('10x bloodmagic:defaultcrystal')
        .circuit(2)
        .duration(plainDuration)
        .EUt(harvesterEut)

    allthemods.recipes.gtceu.will_harvester('gregification:grow_corrosive_crystals_without_catalyst')
        .itemInputs('9x #forge:gems/corrosive')
        .inputFluids('#forge:blood ' + plainBlood)
        .itemOutputs('10x bloodmagic:corrosivecrystal')
        .circuit(2)
        .duration(plainDuration)
        .EUt(harvesterEut)

    allthemods.recipes.gtceu.will_harvester('gregification:grow_destructive_crystals_without_catalyst')
        .itemInputs('9x #forge:gems/destructive')
        .inputFluids('#forge:blood ' + plainBlood)
        .itemOutputs('10x bloodmagic:destructivecrystal')
        .circuit(2)
        .duration(plainDuration)
        .EUt(harvesterEut)

    allthemods.recipes.gtceu.will_harvester('gregification:grow_vengeful_crystals_without_catalyst')
        .itemInputs('9x #forge:gems/vengeful')
        .inputFluids('#forge:blood ' + plainBlood)
        .itemOutputs('10x bloodmagic:vengefulcrystal')
        .circuit(2)
        .duration(plainDuration)
        .EUt(harvesterEut)

    allthemods.recipes.gtceu.will_harvester('gregification:grow_steadfast_crystals_without_catalyst')
        .itemInputs('9x #forge:gems/steadfast')
        .inputFluids('#forge:blood ' + plainBlood)
        .itemOutputs('10x bloodmagic:steadfastcrystal')
        .circuit(2)
        .duration(plainDuration)
        .EUt(harvesterEut)

    allthemods.recipes.gtceu.will_harvester('gregification:split_raw_crystals')
        .itemInputs('4x #forge:gems/demon')
        .inputFluids('#forge:blood ' + splitBlood)
        .itemOutputs('bloodmagic:corrosivecrystal', 'bloodmagic:destructivecrystal', 'bloodmagic:vengefulcrystal', 'bloodmagic:steadfastcrystal')
        .circuit(3)
        .duration(splitDuration)
        .EUt(harvesterEut)

});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
