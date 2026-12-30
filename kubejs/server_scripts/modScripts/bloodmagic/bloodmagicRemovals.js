// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const bloodmagicRemovals = [
        'bloodmagic:alchemy_table',
        'bloodmagic:altar/slate',
        'bloodmagic:arc',
        'bloodmagic:blood_altar',
        'bloodmagic:blood_rune_acceleration',
        'bloodmagic:blood_rune_acceleration_2',
        'bloodmagic:blood_rune_aug_capacity',
        'bloodmagic:blood_rune_aug_capacity_2',
        'bloodmagic:blood_rune_blank',
        'bloodmagic:blood_rune_capacity',
        'bloodmagic:blood_rune_capacity_2',
        'bloodmagic:blood_rune_charging',
        'bloodmagic:blood_rune_charging_2',
        'bloodmagic:blood_rune_displacement',
        'bloodmagic:blood_rune_displacement_2',
        'bloodmagic:blood_rune_orb',
        'bloodmagic:blood_rune_orb_2',
        'bloodmagic:blood_rune_sac_2',
        'bloodmagic:blood_rune_sacrifice',
        'bloodmagic:blood_rune_self_sac_2',
        'bloodmagic:blood_rune_self_sacrifice',
        'bloodmagic:blood_rune_speed',
        'bloodmagic:blood_rune_speed_2',
        'bloodmagic:experience_tome',
        'bloodmagic:incense_altar',
        'bloodmagic:lava_crystal',
        'bloodmagic:primitive_furnace_cell',
        'bloodmagic:primitive_hydration_cell',
        'bloodmagic:ritual_diviner_0',
        'bloodmagic:ritual_reader',
        'bloodmagic:ritual_stone_blank',
        'bloodmagic:ritual_stone_master',
        'bloodmagic:sacrificial_dagger',
        'bloodmagic:soul_forge',
        'bloodmagic:teleposer'
    ];

    allthemods.remove(bloodmagicRemovals.map(recipeId => ({ id: recipeId })));
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
