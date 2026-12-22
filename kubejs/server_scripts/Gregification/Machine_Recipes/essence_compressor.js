ServerEvents.recipes(allthemods => {
    const [ ULV, LV, MV, HV, EV, IV, LuV, ZPM, UV, UHV, UEV, UIV, UXV, OpV, MAX ] = GTValues.VA
    const essenceCompressorDuration = 200;

    const essenceTiers = [
        { from: 'mysticalagriculture:inferium', to: 'mysticalagriculture:prudentium', name: 'inferium_to_prudentium', eut: LV },
        { from: 'mysticalagriculture:prudentium', to: 'mysticalagriculture:tertium', name: 'prudentium_to_tertium', eut: MV },
        { from: 'mysticalagriculture:tertium', to: 'mysticalagriculture:imperium', name: 'tertium_to_imperium', eut: HV },
        { from: 'mysticalagriculture:imperium', to: 'mysticalagriculture:supremium', name: 'imperium_to_supremium', eut: EV },
        { from: 'mysticalagriculture:supremium', to: 'mysticalagradditions:insanium', name: 'supremium_to_insanium', eut: IV },
        { from: 'mysticalagradditions:insanium', to: 'mysticalexpansion:extremium', name: 'insanium_to_extremium', eut: LuV },
        { from: 'mysticalexpansion:extremium', to: 'mysticalexpansion:etherium', name: 'extremium_to_etherium', eut: ZPM },
        { from: 'mysticalexpansion:etherium', to: 'mysticalexpansion:divinium', name: 'etherium_to_divinium', eut: UV }
    ];

    essenceTiers.forEach(tier => {
        allthemods.recipes.gtceu.essence_compressor(`gregification:essence_compressor/${tier.name}_essence`)
            .itemInputs(`4x ${tier.from}_essence`)
            .itemOutputs(`${tier.to}_essence`)
            .duration(essenceCompressorDuration)
            .EUt(tier.eut);

        allthemods.recipes.gtceu.essence_compressor(`gregification:essence_compressor/${tier.name}_block`)
            .itemInputs(`4x ${tier.from}_block`)
            .itemOutputs(`${tier.to}_block`)
            .duration(essenceCompressorDuration)
            .EUt(tier.eut);

        allthemods.recipes.gtceu.forming_press(`gregification:forming_press/${tier.name}_essence`)
            .itemInputs(`4x ${tier.from}_essence`)
            .notConsumable('mysticalagriculture:master_infusion_crystal')
            .itemOutputs(`${tier.to}_essence`)
            .duration(essenceCompressorDuration)
            .EUt(tier.eut);

        allthemods.recipes.gtceu.forming_press(`gregification:forming_press/${tier.name}_block`)
            .itemInputs(`4x ${tier.from}_block`)
            .notConsumable('mysticalagriculture:master_infusion_crystal')
            .itemOutputs(`${tier.to}_block`)
            .duration(essenceCompressorDuration)
            .EUt(tier.eut);
    });
});