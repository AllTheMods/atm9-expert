// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const expandedaeRemovals = [
        'expandedae:crafting/auto_complete_card',
        'expandedae:crafting/exp_crafting_accelerator_128',
        'expandedae:crafting/exp_crafting_accelerator_128k',
        'expandedae:crafting/exp_crafting_accelerator_16',
        'expandedae:crafting/exp_crafting_accelerator_16k',
        'expandedae:crafting/exp_crafting_accelerator_1k',
        'expandedae:crafting/exp_crafting_accelerator_1m',
        'expandedae:crafting/exp_crafting_accelerator_2',
        'expandedae:crafting/exp_crafting_accelerator_256',
        'expandedae:crafting/exp_crafting_accelerator_256k',
        'expandedae:crafting/exp_crafting_accelerator_2k',
        'expandedae:crafting/exp_crafting_accelerator_32',
        'expandedae:crafting/exp_crafting_accelerator_32k',
        'expandedae:crafting/exp_crafting_accelerator_4',
        'expandedae:crafting/exp_crafting_accelerator_4k',
        'expandedae:crafting/exp_crafting_accelerator_512',
        'expandedae:crafting/exp_crafting_accelerator_512k',
        'expandedae:crafting/exp_crafting_accelerator_64',
        'expandedae:crafting/exp_crafting_accelerator_64k',
        'expandedae:crafting/exp_crafting_accelerator_8',
        'expandedae:crafting/exp_crafting_accelerator_8k',
        'expandedae:crafting/exp_crafting_unit_mega',
        'expandedae:crafting/exp_dual_storage_cell_dual_storage_cell_16k',
        'expandedae:crafting/exp_dual_storage_cell_dual_storage_cell_16m',
        'expandedae:crafting/exp_dual_storage_cell_dual_storage_cell_1k',
        'expandedae:crafting/exp_dual_storage_cell_dual_storage_cell_1m',
        'expandedae:crafting/exp_dual_storage_cell_dual_storage_cell_256k',
        'expandedae:crafting/exp_dual_storage_cell_dual_storage_cell_256m',
        'expandedae:crafting/exp_dual_storage_cell_dual_storage_cell_4k',
        'expandedae:crafting/exp_dual_storage_cell_dual_storage_cell_4m',
        'expandedae:crafting/exp_dual_storage_cell_dual_storage_cell_64k',
        'expandedae:crafting/exp_dual_storage_cell_dual_storage_cell_64m',
        'expandedae:crafting/exp_dual_storage_cell_housing',
        'expandedae:crafting/exp_dual_storage_cell_mega_housing',
        'expandedae:crafting/exp_energy_cell_mega',
        'expandedae:crafting/exp_io_port_ext',
        'expandedae:crafting/exp_pattern_provider',
        'expandedae:crafting/exp_pattern_provider_upgrade',
        'expandedae:crafting/ext_pattern_provider_upgrade',
        'expandedae:crafting/giga_pattern_provider',
        'expandedae:crafting/greater_accel_card',
        'expandedae:crafting/mega_pattern_provider_upgrade',
        'expandedae:crafting/pattern_refiller_card',
        'expandedae:crafting/priority_card'
    ];

    const removalObjects = expandedaeRemovals.map(recipeId => ({ id: recipeId }));
    allthemods.remove(removalObjects);
})
