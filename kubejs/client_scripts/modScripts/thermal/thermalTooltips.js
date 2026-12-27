// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ItemEvents.tooltip(allthemods => {
    const dynamo = (id, name) => {
        allthemods.addAdvanced(id, (item, advanced, text) => {
            text.add(1, Text.translate('gtceu.dynamo_tooltip.' + name + '.0'))
            text.add(2, Text.translate('gtceu.dynamo_tooltip.power'))
            text.add(3, Text.translate('gtceu.dynamo_tooltip.kits'))
            text.add(4, Text.translate('gtceu.dynamo_tooltip.' + name + '.1'))
            text.add(5, Text.translate('gtceu.dynamo_tooltip.' + name + '.2'))
            text.add(6, Text.translate('gtceu.dynamo_tooltip.output'))
            text.add(7, Text.translate('gtceu.dynamo_tooltip.full'))
        })
    }

    dynamo('thermal:dynamo_stirling', 'stirling')
    dynamo('thermal:dynamo_compression', 'compression')
    dynamo('thermal:dynamo_disenchantment', 'disenchantment')
    dynamo('thermal:dynamo_magmatic', 'magmatic')
    dynamo('thermal:dynamo_lapidary', 'lapidary')
    dynamo('thermal:dynamo_gourmand', 'gourmand')
    dynamo('thermal_extra:dynamo_frost', 'frost')
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
