// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

const DIMENSIONAL_ANCHORS = {
    '35c': { model: 1, color: '#55FFFF', trades: ['gtceu:megaseed'] },
    'hohenheim': { model: 2, color: '#FFAA00', trades: ['projecte:philosophers_stone', 'projecte:transmutation_tablet'] },
    'gtnh': { model: 3, color: '#55FF55', trades: ['gtceu:nanites'] }
};

JEIEvents.subtypes(allthemods => {
    allthemods.useNBTKey('gtceu:dimensional_anchor', 'dimension');
});

JEIEvents.addItems(allthemods => {
    Object.keys(DIMENSIONAL_ANCHORS).forEach(id => {
        allthemods.add(Item.of('gtceu:dimensional_anchor', '{dimension:"' + id + '",CustomModelData:' + DIMENSIONAL_ANCHORS[id].model + '}'));
    });
});

ItemEvents.tooltip(allthemods => {
    allthemods.addAdvanced('gtceu:dimensional_anchor', (item, advanced, text) => {
        const nbt = item.nbt;
        if (nbt == null || !nbt.contains('dimension')) {
            text.add(Text.translate('tooltip.atm9e.anchor.blank').gray());
            text.add(Text.translate('tooltip.atm9e.anchor.encode').darkGray());
            return;
        }
        const id = String(nbt.getString('dimension'));
        const info = DIMENSIONAL_ANCHORS[id];
        if (!info) {
            text.add(Text.translate('tooltip.atm9e.anchor.unknown').red());
            return;
        }
        text.set(0, Text.translate('tooltip.atm9e.anchor.name', Text.translate('tooltip.atm9e.anchor.' + id).color(info.color)));
        text.add(Text.translate('tooltip.atm9e.anchor.' + id + '.desc').gray());
        text.add(Text.translate('tooltip.atm9e.anchor.trades').gold());
        info.trades.forEach(trade => {
            text.add(Text.translate('tooltip.atm9e.anchor.entry', Item.of(trade).hoverName).white());
        });
        text.add(Text.translate('tooltip.atm9e.anchor.kept').darkGray());
    });
});
