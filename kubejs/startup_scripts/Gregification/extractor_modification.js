// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

StartupEvents.postInit(allthemods => {
    const GCYMMachines = Java.loadClass('com.gregtechceu.gtceu.common.data.machines.GCYMMachines')
    const GTRecipeTypes = Java.loadClass('com.gregtechceu.gtceu.common.data.GTRecipeTypes')

    GCYMMachines.LARGE_EXTRACTOR.setRecipeTypes([
        GTRecipeTypes.EXTRACTOR_RECIPES,
        GTRecipeTypes.CANNER_RECIPES,
        GTRecipeTypes.get('liquifier')        
    ])
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
