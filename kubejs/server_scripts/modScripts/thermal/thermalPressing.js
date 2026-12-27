// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const rodMetals = ['iron', 'gold', 'copper', 'tin', 'lead', 'silver', 'nickel', 'aluminum', 'zinc', 'osmium', 'steel', 'brass']
    const rodMetalsATM = ['allthemodium', 'vibranium', 'unobtainium']

    rodMetals.forEach(metal => {
        allthemods.custom({
            "type": "thermal:press",
            "ingredients": [
                { "tag": `forge:ingots/${metal}` },
                { "item": "thermal_extra:press_rod_die" }
            ],
            "result": [
                { "item": `alltheores:${metal}_rod` }
            ],
            "energy": 6000
        }).id(`gregification:thermal/press/${metal}_rod`);
    });

    rodMetalsATM.forEach(metal => {
        allthemods.custom({
            "type": "thermal:press",
            "ingredients": [
                { "tag": `forge:ingots/${metal}` },
                { "item": "thermal_extra:press_rod_die" }
            ],
            "result": [
                { "item": `allthemodium:${metal}_rod` }
            ],
            "energy": 6000
        }).id(`gregification:thermal/press/${metal}_rod`);
    });
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
