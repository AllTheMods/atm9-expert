// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const immersivepetroleumRemovals = [
        'immersivepetroleum:auto_lubricator',
        'immersivepetroleum:distillationtower/kerosene',
        'immersivepetroleum:distillationtower/oil',
        'immersivepetroleum:flarestack',
        'immersivepetroleum:gas_generator',
        'immersivepetroleum:hydrotreater/naphtha_cracking',
        'immersivepetroleum:hydrotreater/pneumaticcraft_plastic',
        'immersivepetroleum:hydrotreater/sulfur_recovery',
        'immersivepetroleum:oil_can',
        'immersivepetroleum:refinery/acetaldehyde',
        'immersivepetroleum:refinery/gasoline',
        'immersivepetroleum:refinery/phenol',
        'immersivepetroleum:seismic_survey_tool',
        'immersivepetroleum:speedboat',
        'immersivepetroleum:toolupgrade_drill_lube',
        'immersivepetroleum:upgrade_icebreaker',
        'immersivepetroleum:upgrade_reinforced_hull',
        'immersivepetroleum:upgrade_rudders',
        'immersivepetroleum:upgrade_tank'
    ];

    allthemods.remove(immersivepetroleumRemovals.map(recipeId => ({ id: recipeId })));
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
