// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

//@ts-check
ServerEvents.recipes(allthemods => {
    const addAssembler = (itemsIn, fluidIn, itemsOut, eu, duration, program) => {
        const outputID = itemsOut.replace(/[^a-z0-9]/gi, '_');

        let recipe = allthemods.recipes.gtceu.assembler(`gregification:assembler/${outputID}`)
            .itemInputs(itemsIn)
            .itemOutputs(itemsOut)
            .duration(duration)
            .EUt(eu);
        if (fluidIn) {
            recipe.inputFluids(fluidIn);
        }
        if (program) {
            recipe.circuit(program);
        }
    };

    const replaceShaped = (recipeID, itemID, schema, ingredients) => {        
        // @ts-ignore
        allthemods.shaped(itemID || recipeID, schema, ingredients).id(recipeID);

    }

    replaceShaped("pipez:item_pipe","16x pipez:item_pipe",
    [
        'PPP',
        'LXL',
        'PPP'
    ],
    {
        P: "#forge:plates/cobalt_brass",
        L: "gtceu:lv_electric_piston",
        X: "pneumaticcraft:omnidirectional_hopper"
    }
    )

    replaceShaped("pipez:fluid_pipe","16x pipez:fluid_pipe",
    [
        'PPP',
        'LXL',
        'PPP'
    ],
    {
        P: "#forge:plates/brass",
        L: "gtceu:lv_electric_pump",
        X: "immersiveengineering:fluid_pipe"
    }
    )

    replaceShaped("pipez:gas_pipe","16x pipez:gas_pipe",
    [
        'PPP',
        'LXL',
        'PPP'
    ],
    {
        P: "#forge:plates/compressed_iron",
        L: "mekanism:basic_chemical_tank",
        X: "pneumaticcraft:pressure_tube"
    }
    )
    
    replaceShaped("pipez:energy_pipe","16x pipez:energy_pipe",
    [
        'PPP',
        'LXL',
        'PPP'
    ],
    {
        P: "#forge:plates/electrum",
        L: "gtceu:lv_voltage_coil",
        X: "powah:capacitor_basic"
    }
    )
        
    addAssembler(
        [
            "4x pipez:item_pipe",
            "4x pipez:fluid_pipe",
            "4x pipez:energy_pipe",
            "4x #forge:plates/vibrant_alloy",
            "laserio:logic_chip"
        ],
        "#forge:lubricant 100",
        "16x pipez:universal_pipe",
        MV,
        100
    )
    
    replaceShaped("pipez:basic_upgrade", null,
    [
        'IPI',
        'PBP',
        'IPI'

    ],
    {
        P: "#forge:plates/conductive_alloy",
        B: "pneumaticcraft:printed_circuit_board",
        I: "#forge:plates/plastic"

    }
    )

    replaceShaped("pipez:improved_upgrade", null,
    [
        'IPI',
        'PBP',
        'IPI'

    ],
    {
        P: "#forge:plates/signalum",
        B: "pneumaticcraft:printed_circuit_board",
        I: "#forge:plates/plastic"

    }
    )

    replaceShaped("pipez:advanced_upgrade", null,
    [
        'IPI',
        'PBP',
        'IPI'

    ],
    {
        P: "#forge:plates/lumium",
        B: "pneumaticcraft:printed_circuit_board",
        I: "#forge:plates/plastic"

    }
    )
    
    replaceShaped("pipez:ultimate_upgrade", null,
    [
        'IPI',
        'PBP',
        'IPI'

    ],
    {
        P: "#forge:plates/enderium",
        B: "pneumaticcraft:printed_circuit_board",
        I: "#forge:plates/plastic"

    }
    )

});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
