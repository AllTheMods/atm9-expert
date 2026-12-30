// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

JEIEvents.hideItems(allthemods => {
    const modsToHide = ['mekanism', 'evilcraft', 'gtceu'];

    modsToHide.forEach(mod => {
        allthemods.hide({ mod: mod, custom: (stack) => {
            if (stack.id.endsWith('_borderless_lamp')) return stack.nbt == null || !stack.nbt.getBoolean('inverted') || !stack.nbt.getBoolean('bloom') || !stack.nbt.getBoolean('lit');
            return stack.nbt != null || stack.id.includes('bucket');
        }});
    });

    const hiddenItems = [
        'gendustry:mutagen_producer',
        'gtceu:star_gate_assembly',
        'sophisticatedstorage:feeding_upgrade',
        'sophisticatedstorage:advanced_feeding_upgrade',
        'sophisticatedstorage:smelting_upgrade',
        'sophisticatedstorage:auto_smelting_upgrade',
        'sophisticatedstorage:smoking_upgrade',
        'sophisticatedstorage:auto_smoking_upgrade',
        'sophisticatedstorage:blasting_upgrade',
        'sophisticatedstorage:auto_blasting_upgrade',
        'sophisticatedstorage:crafting_upgrade',
        'sophisticatedstorage:stonecutter_upgrade',
        'sophisticatedstorage:jukebox_upgrade',
        'sophisticatedstorage:advanced_jukebox_upgrade',
        'sophisticatedstorage:pump_upgrade',
        'sophisticatedstorage:advanced_pump_upgrade',
        'sophisticatedstorage:xp_pump_upgrade',
        'sophisticatedstorage:stack_downgrade_tier_1',
        'sophisticatedstorage:stack_downgrade_tier_2',
        'sophisticatedstorage:stack_downgrade_tier_3',
        'sophisticatedstorage:stack_upgrade_tier_1_to_tier_1_plus_conversion',
        'sophisticatedstorage:stack_upgrade_tier_1_to_tier_2_conversion',
        'sophisticatedstorage:stack_upgrade_tier_1_to_tier_3_conversion',
        'sophisticatedstorage:stack_upgrade_tier_1_to_tier_4_conversion',
        'sophisticatedstorage:stack_upgrade_tier_1_to_tier_5_conversion',
        'sophisticatedstorage:stack_upgrade_tier_1_plus_to_tier_2_conversion',
        'sophisticatedstorage:stack_upgrade_tier_1_plus_to_tier_3_conversion',
        'sophisticatedstorage:stack_upgrade_tier_1_plus_to_tier_4_conversion',
        'sophisticatedstorage:stack_upgrade_tier_1_plus_to_tier_5_conversion',
        'sophisticatedstorage:stack_upgrade_tier_2_to_tier_3_conversion',
        'sophisticatedstorage:stack_upgrade_tier_2_to_tier_4_conversion',
        'sophisticatedstorage:stack_upgrade_tier_2_to_tier_5_conversion',
        'sophisticatedstorage:stack_upgrade_tier_3_to_tier_4_conversion',
        'sophisticatedstorage:stack_upgrade_tier_3_to_tier_5_conversion',
        'sophisticatedstorage:stack_upgrade_tier_4_to_tier_5_conversion',
        'sophisticatedstorage:compression_upgrade',
        'ae2:facade',
        'mekanism:upgrade_anchor',
        'mekanism:dimensional_stabilizer',
        'gtceu:lv_world_accelerator',
        'gtceu:mv_world_accelerator',
        'gtceu:hv_world_accelerator',
        'gtceu:ev_world_accelerator',
        'gtceu:iv_world_accelerator',
        'gtceu:luv_world_accelerator',
        'gtceu:zpm_world_accelerator',
        'gtceu:uv_world_accelerator',
        'reliquary:rod_of_lyssa',
        'ars_nouveau:glyph_animate_block',
        'croptopia:guide',
        'ad_astra:etrionic_blast_furnace',
        'ad_astra:compressor',
        '#alltheores:ore_hammers'
    ];

    if (global.chunk) {
        hiddenItems.push('ae2:spatial_anchor');
    }

    allthemods.hide(hiddenItems);
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.