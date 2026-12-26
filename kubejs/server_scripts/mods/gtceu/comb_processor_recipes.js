// priority: 10
// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.shaped('gtceu:comb_processor', ['BAB', 'ACA', 'WSW'],
        {
            A: '#gtceu:circuits/mv',
            W: 'gtceu:gold_single_cable',
            S: 'gtceu:clean_machine_casing',
            C: 'productivebees:heated_centrifuge',
            B: 'gtceu:stainless_steel_rotor'
        }).id('gtceu:shaped/comb_processor')

    allthemods.forEachRecipe({ type: 'productivebees:centrifuge' }, rawRecipe => {
        if (rawRecipe.getId() == 'productivebees:centrifuge/honeycomb_ender_integrateddynamics') return
        let recipe = JSON.parse(rawRecipe.json)
        let duration = 300 / 9 
        let inputObj = recipe.ingredient 
        let input
        let inputBlock
        let inputMAXBlock
        let id = 'kubejs:gtceu/comb_processor' + rawRecipe.getId().replace('productivebees:centrifuge', '')
        let outputs = recipe.outputs 
        let skipBlock = id.indexOf('dusts/comb_blazing') != -1 || id.indexOf('dusts/honeycomb_blazing') != -1
        let sink = {
            chancedFluidOutput: function () { return sink },
            outputFluids: function () { return sink },
            chancedOutput: function () { return sink },
            itemOutputs: function () { return sink }
        }

        if (inputObj.hasOwnProperty('nbt')) { 
            if (typeof (inputObj.nbt) == 'string') {
                input = Item.of(inputObj.item, 1, inputObj.nbt).strongNBT()
                inputBlock = Item.of(inputObj.item.replace('honey', ''), 1, inputObj.nbt).strongNBT()
                inputMAXBlock = Item.of(inputObj.item.replace('honey', ''), 1, inputObj.nbt).strongNBT().withCount(40960)
            } else {
                input = Item.of(inputObj.item, 1, '{EntityTag:{type:"' + inputObj.nbt.EntityTag.type + '"}}').strongNBT()
                inputBlock = Item.of(inputObj.item.replace('honey', ''), 1, '{EntityTag:{type:"' + inputObj.nbt.EntityTag.type + '"}}').strongNBT()
                inputMAXBlock = Item.of(inputObj.item.replace('honey', ''), 1, '{EntityTag:{type:"' + inputObj.nbt.EntityTag.type + '"}}').strongNBT().withCount(40960)
            }
        } else {
            input = Item.of(inputObj.item)
            if (inputObj.item == 'minecraft:honeycomb') {
                inputBlock = Item.of('minecraft:honeycomb_block')
                inputMAXBlock = Item.of('minecraft:honeycomb_block', 40960)
            } else {
                inputBlock = Item.of(inputObj.item.replace('honey', ''))
                inputMAXBlock = Item.of(inputObj.item.replace('honey', ''), 40960)
            }
        }

        let combRecipeBuilder = allthemods.recipes.gtceu.comb_processor(id)
            .duration(duration)
            .EUt(MV)
            .itemInputs(input)

        let combBlockRecipeBuilder = skipBlock ? sink : allthemods.recipes.gtceu.comb_processor(id + '_block')
            .duration(duration)
            .EUt(MV)
            .itemInputs(inputBlock)
            .circuit(1)

        let combBlockMAXRecipeBuilder = skipBlock ? sink : allthemods.recipes.gtceu.comb_processor(id + '_block_max')
            .duration(20 * 16)
            .EUt(UEV)
            .itemInputs(inputMAXBlock)
            .circuit(2)

        outputs.forEach((output) => {
            let chance = 10000
            let count = 1

            if (output.hasOwnProperty('chance')) {
                chance = output.chance * 100 
                chance = Math.min(Math.max(chance * 1.25, chance + 125), 10000)
            }
            if (output.hasOwnProperty('max')) {
                count = output.max 
            }

            if (output.hasOwnProperty('fluid')) {
                let amount = output.amount
                let fluidId = ''
                
                if (output.fluid.hasOwnProperty('fluid')) {
                    fluidId = output.fluid.fluid
                } else {
                    if (output.fluid.tag == 'forge:honey') { fluidId = 'productivebees:honey' }
                    else if (output.fluid.tag == 'forge:life') { fluidId = 'bloodmagic:life_essence_fluid' }
                    else if (output.fluid.tag == 'forge:glowstone') { fluidId = 'gtceu:glowstone' }
                    else if (output.fluid.tag == 'forge:experience') { fluidId = 'mob_grinding_utils:fluid_xp' }
                    else if (output.fluid.tag == 'forge:crude_oil') { fluidId = 'thermal:crude_oil' }
                    else if (output.fluid.tag == 'forge:chocolate') { fluidId = 'create:chocolate' }
                    else if (output.fluid.tag == 'forge:ender') { fluidId = 'thermal:ender' }
                    else if (output.fluid.tag == 'forge:pink_slime') { fluidId = 'industrialforegoing:pink_slime' }
                    else if (output.fluid.tag == 'forge:redstone') { fluidId = 'gtceu:redstone' }
                }
                if (fluidId == 'productivebees:honey' && outputs.some(o => o.hasOwnProperty('fluid') && o.fluid.fluid && o.fluid.fluid != 'productivebees:honey')) return
                if(fluidId != '') {
                    let fBase = Fluid.of(fluidId, amount)
                    let fBlock = Fluid.of(fluidId, amount * 4)
                    let fMax = Fluid.of(fluidId, amount * 4 * 40960)

                    if (chance != 10000) {
                        combRecipeBuilder.chancedFluidOutput(fBase, chance, 0)
                        combBlockRecipeBuilder.chancedFluidOutput(fBlock, chance, 0)
                        combBlockMAXRecipeBuilder.chancedFluidOutput(fMax, chance, 0)
                    } else {
                        combRecipeBuilder.outputFluids(fBase)
                        combBlockRecipeBuilder.outputFluids(fBlock)
                        combBlockMAXRecipeBuilder.outputFluids(fMax)
                    }
                }
            } else if (output.hasOwnProperty('item')) {
                if (output.item.hasOwnProperty('tag')) {
                    let tagIng = IngredientHelper.tag(output.item.tag)
                    
                    if (chance != 10000) {
                        let cTag = tagIng.withCount(count)
                        let maxAmt = Math.floor(count * 4 * 40960 * chance / 10000)
                        combRecipeBuilder.chancedOutput(cTag, chance, 0)
                        combBlockRecipeBuilder.chancedOutput(cTag, chance, 0)
                        combBlockRecipeBuilder.chancedOutput(cTag, chance, 0)
                        combBlockRecipeBuilder.chancedOutput(cTag, chance, 0)
                        combBlockRecipeBuilder.chancedOutput(cTag, chance, 0)
                        combBlockMAXRecipeBuilder.itemOutputs(tagIng.withCount(maxAmt))
                    } else {
                        combRecipeBuilder.itemOutputs(tagIng.withCount(count))
                        if (output.item.tag != 'forge:wax') {
                            combBlockRecipeBuilder.itemOutputs(tagIng.withCount(count * 4))
                            combBlockMAXRecipeBuilder.itemOutputs(tagIng.withCount(count * 4 * 40960))
                        }
                    }
                } else if (output.item.hasOwnProperty('item')) {
                    let iItem = Item.of(output.item.item)
                    
                    if (chance != 10000) {
                        let cItem = iItem.withCount(count)
                        let maxAmt = Math.floor(count * 4 * 40960 * chance / 10000)
                        combRecipeBuilder.chancedOutput(cItem, chance, 0)
                        combBlockRecipeBuilder.chancedOutput(cItem, chance, 0)
                        combBlockRecipeBuilder.chancedOutput(cItem, chance, 0)
                        combBlockRecipeBuilder.chancedOutput(cItem, chance, 0)
                        combBlockRecipeBuilder.chancedOutput(cItem, chance, 0)
                        combBlockMAXRecipeBuilder.itemOutputs(iItem.withCount(maxAmt))
                    } else {
                        combRecipeBuilder.itemOutputs(iItem.withCount(count))
                        combBlockRecipeBuilder.itemOutputs(iItem.withCount(count * 4))
                        combBlockMAXRecipeBuilder.itemOutputs(iItem.withCount(count * 4 * 40960))
                    }
                } 
            } 
        }) 
    }) 
})