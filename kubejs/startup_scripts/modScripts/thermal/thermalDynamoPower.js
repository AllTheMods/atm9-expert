// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ForgeEvents.onEvent('net.minecraftforge.event.server.ServerAboutToStartEvent', allthemods => {
    const dynamoFE = 512

    Java.loadClass('cofh.thermal.core.util.managers.dynamo.StirlingFuelManager').instance().setBasePower(dynamoFE)
    Java.loadClass('cofh.thermal.core.util.managers.dynamo.CompressionFuelManager').instance().setBasePower(dynamoFE)
    Java.loadClass('cofh.thermal.core.util.managers.dynamo.DisenchantmentFuelManager').instance().setBasePower(dynamoFE)
    Java.loadClass('cofh.thermal.core.util.managers.dynamo.MagmaticFuelManager').instance().setBasePower(dynamoFE)
    Java.loadClass('cofh.thermal.core.util.managers.dynamo.NumismaticFuelManager').instance().setBasePower(dynamoFE)
    Java.loadClass('cofh.thermal.core.util.managers.dynamo.LapidaryFuelManager').instance().setBasePower(dynamoFE)
    Java.loadClass('cofh.thermal.core.util.managers.dynamo.GourmandFuelManager').instance().setBasePower(dynamoFE)
    Java.loadClass('mrthomas20121.thermal_extra.recipe.ColdFuelManager').instance().setBasePower(dynamoFE)
})

StartupEvents.postInit(allthemods => {
    const AugmentData = Java.loadClass('cofh.core.util.helpers.AugmentDataHelper')

    const evKitScale = 2
    const evKitDynamoPower = 4 / 2 - 1
    const ivKitScale = 3
    const ivKitDynamoPower = 16 / 3 - 1
    const luvKitScale = 4
    const luvKitDynamoPower = 64 / 4 - 1
    const zpmKitScale = 5
    const zpmKitDynamoPower = 256 / 5 - 1
    const zpmAbyssalKitScale = 6
    const zpmAbyssalKitDynamoPower = 256 / 6 - 1

    Item.of('thermal:upgrade_augment_1').getItem().setAugmentData(
        AugmentData.builder().type('Upgrade').mod('BaseMod', evKitScale).mod('DynamoPower', evKitDynamoPower).build()
    )

    Item.of('thermal:upgrade_augment_2').getItem().setAugmentData(
        AugmentData.builder().type('Upgrade').mod('BaseMod', ivKitScale).mod('DynamoPower', ivKitDynamoPower).build()
    )

    Item.of('thermal:upgrade_augment_3').getItem().setAugmentData(
        AugmentData.builder().type('Upgrade').mod('BaseMod', luvKitScale).mod('DynamoPower', luvKitDynamoPower).build()
    )

    Item.of('thermal_extra:upgrade_augment').getItem().setAugmentData(
        AugmentData.builder().type('Upgrade').mod('BaseMod', zpmKitScale).mod('DynamoPower', zpmKitDynamoPower).build()
    )

    Item.of('thermal_extra:abyssal_upgrade_augment').getItem().setAugmentData(
        AugmentData.builder().type('Upgrade').mod('BaseMod', zpmAbyssalKitScale).mod('DynamoPower', zpmAbyssalKitDynamoPower).build()
    )
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
