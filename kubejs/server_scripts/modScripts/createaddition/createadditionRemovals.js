// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const createAdditionRemovals = [
        'createaddition:crafting/capacitor_1',
        'createaddition:crafting/capacitor_2',
        'createaddition:crafting/digital_adapter',
        'createaddition:crafting/modular_accumulator_electrum',
        'createaddition:crafting/modular_accumulator_gold',
        'createaddition:crafting/portable_energy_interface',
        'createaddition:mechanical_crafting/alternator',
        'createaddition:mechanical_crafting/electric_motor',
        'createaddition:mechanical_crafting/tesla_coil'
    ]

    allthemods.remove(createAdditionRemovals.map(recipeId => ({ id: recipeId })))
    allthemods.remove({ type: 'createaddition:charging' })
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
