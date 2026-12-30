// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.tags('item', allthemods => {
    allthemods.remove('forge:dusts/plutonium', 'bigreactors:blutonium_dust')
    allthemods.remove('forge:ingots/plutonium', 'bigreactors:blutonium_ingot')
})

ServerEvents.tags('fluid', allthemods => {
    allthemods.removeAll('forge:cyanite')
    allthemods.removeAll('forge:magentite')
    allthemods.removeAll('forge:rossinite')
    allthemods.add('forge:rossinite', 'gtceu:nuclear_waste')
    allthemods.removeAll('forge:verderium')
    allthemods.add('forge:verderium', 'gtceu:mox_fuel')
    allthemods.removeAll('forge:yellorium')
    allthemods.removeAll('forge:blutonium')
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
