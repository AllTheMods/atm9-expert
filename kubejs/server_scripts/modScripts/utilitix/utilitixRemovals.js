// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const utilitixRemovals = [
        'utilitix:advanced_brewery',
        'utilitix:backpack',
        'utilitix:comparator_redirector_down',
        'utilitix:comparator_redirector_up',
        'utilitix:diamond_shears',
        'utilitix:experience_crystal',
        'utilitix:gilding_crystal',
        'utilitix:linked_crystal',
        'utilitix:linked_repeater',
        'utilitix:minecart_tinkerer',
        'utilitix:mob_yoinker'
    ];
    allthemods.remove(utilitixRemovals.map(id => ({ id: id })));
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.