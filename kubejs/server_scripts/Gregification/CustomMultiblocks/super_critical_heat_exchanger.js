// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const water = 'gtceu:water_stage_6 1000'
    const steam = 'gtceu:super_critical_steam 1000'
    const waterInput = '#forge:water_stage_6 1000'
    const steamInput = '#forge:super_critical_steam 1000'
    const plasmaExchnage = 16
    const plasmaExchangeDuration = 60
    const plasmas = ['tin', 'iron', 'nickel', 'nitrogen', 'argon', 'americium', 'helium', 'oxygen', 
        'naquadria_stage_4', 'antimatter', 'naquadria_stage_3', 'naquadria_stage_2', 'naquadria_awakened', 
        'calcium', 'californium', 'oganesson', 'zinc', 'plutonium',
        'chromium', 'curium', 'berkelium'];

    plasmas.forEach(plasma => {
        allthemods.recipes.gtceu.super_critical_heat_exchanger(`gregification:sche/${plasma}_cooling`)
            .inputFluids(`#forge:${plasma}_plasma ${plasmaExchnage}`, waterInput)
            .outputFluids(`gtceu:${plasma} ${plasmaExchnage}`, steam)
            .duration(plasmaExchangeDuration)
            .EUt(ZPM);

        allthemods.recipes.gtceu.super_critical_heat_exchanger(`gregification:sche/${plasma}_heating`)
            .inputFluids(`#forge:${plasma} ${plasmaExchnage}`, steamInput)
            .outputFluids(`gtceu:${plasma}_plasma ${plasmaExchnage}`, water)
            .duration(plasmaExchangeDuration)
            .EUt(ZPM);
    });
    
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
