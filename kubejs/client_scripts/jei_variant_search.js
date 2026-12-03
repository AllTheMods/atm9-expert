// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

const $SearchableGene = Java.loadClass('cy.jdkdigital.productivebees.common.item.Gene');
const $SearchableHoneyTreat = Java.loadClass('cy.jdkdigital.productivebees.common.item.HoneyTreat');
const $SearchableBeeAttributes = Java.loadClass('cy.jdkdigital.productivebees.util.BeeAttributes');
const $SearchableBeeFactory = Java.loadClass('cy.jdkdigital.productivebees.compat.jei.ingredients.BeeIngredientFactory');
const $SearchableBee = Java.loadClass('cy.jdkdigital.productivebees.common.entity.bee.ProductiveBee');
const $SearchableGTRecipe = Java.loadClass('com.gregtechceu.gtceu.api.recipe.GTRecipe');
const $SearchableItemCapability = Java.loadClass('com.gregtechceu.gtceu.api.capability.recipe.ItemRecipeCapability');

function jeiGeneVariant(tag) {
    if (!tag) return '';
    const attribute = tag.getString('productivebees_gene_attribute');
    return attribute ? `${attribute}=${tag.getInt('productivebees_gene_value')}` : '';
}

JEIEvents.subtypes(event => {
    event.registerInterpreter(Item.of('productivebees:gene').item, stack => jeiGeneVariant(stack.nbt));
    event.registerInterpreter(Item.of('productivebees:honey_treat').item, stack => {
        if (!$SearchableHoneyTreat.hasGene(stack)) return '';

        // The order and purity of the genes do not change which traits are present.
        const variants = new Set();
        $SearchableHoneyTreat.getGenes(stack).forEach(gene => {
            const variant = jeiGeneVariant(gene.getCompound('tag'));
            if (variant) variants.add(variant);
        });
        return Array.from(variants).sort().join('|');
    });
});

function searchableJeiStack(stack, variantName) {
    return stack.copy().withCount(1).withName(Text.of(stack.getHoverName()).append(' · ').append(variantName));
}

function addSearchableBeeVariants(event) {
    const species = new Set();
    $SearchableBeeFactory.getOrCreateList().values().forEach(bee => {
        const id = String(bee.getBeeType());
        if (species.has(id)) return;
        species.add(id);

        const name = bee.isConfigurable()
            ? Text.translate('entity.productivebees.' + $SearchableBee.getBeeName(id) + '_bee')
            : bee.getBeeEntity().getDescription();
        event.add(searchableJeiStack($SearchableGene.getStack(id, 100), name));
        event.add(searchableJeiStack($SearchableHoneyTreat.getTypeStack(id, 100), name));
    });

    $SearchableBeeAttributes.map.forEach((id, attribute) => {
        $SearchableBeeAttributes.keyMap.get(attribute).forEach((value, translation) => {
            const gene = $SearchableGene.getStack(id, value, 1, 100);
            const treat = Item.of('productivebees:honey_treat');
            $SearchableHoneyTreat.addGene(treat, gene);
            const trait = Text.translate(translation);
            event.add(searchableJeiStack(gene, trait));
            event.add(searchableJeiStack(treat, trait));
        });
    });
}

JEIEvents.addItems(addSearchableBeeVariants);

function addSearchableGTVariants(event) {
    const bacteriaIds = [
        'gtceu:bacteria_gene_sample', 'gtceu:bacteria_seed_dust', 'gtceu:bacteria_cultivated_dust',
        'gtceu:bacteria_vegetative_dust', 'gtceu:bacteria_matrix_dust', 'gtceu:bacteria_mutated_dust',
        'gtceu:bacteria_colony_dust'
    ];
    const keys = {
        'gtceu:destination_card': 'destination',
        'gtceu:cargo_pod': 'destination',
        'gtceu:data_stick': 'assembly_line_research',
        'gtceu:data_orb': 'assembly_line_research',
        'gtceu:data_module': 'assembly_line_research',
        'gtceu:stem_cells': 'certificate'
    };
    bacteriaIds.forEach(id => keys[id] = 'bacteriaSpecies');

    // Index the effective recipe stacks so datapack changes keep JEI in sync.
    const variants = new Map();
    const strainNames = new Map();
    const addContents = (contents, isOutput) => contents.forEach(content => {
        const ingredient = content.content;
        if (!ingredient) return;
        const stacks = ingredient.stacks.toArray();
        for (let index = 0; index < stacks.length; index++) {
            const stack = stacks[index];
            const key = keys[stack.id];
            const tag = stack.nbt;
            if (!key || !tag || !tag.contains(key)) continue;
            const variant = key === 'assembly_line_research' || key === 'certificate'
                ? String(tag.getCompound(key))
                : String(tag.getString(key));
            if (!variant) continue;
            if (key === 'bacteriaSpecies' && tag.contains('speciesName')) {
                strainNames.set(variant, tag.getString('speciesName'));
            }
            const id = stack.id + '|' + variant;
            if (isOutput || !variants.has(id)) variants.set(id, { stack: stack, key: key, variant: variant });
        }
    });

    const recipes = global.jeiRuntime.getRecipeManager();
    recipes.createRecipeCategoryLookup().get().toList().forEach(category => {
        const type = category.getRecipeType();
        if (String(type.getRecipeClass().getName()) !== 'com.gregtechceu.gtceu.api.recipe.GTRecipe') return;
        recipes.createRecipeLookup(type).get().toList().forEach(recipe => {
            if (!(recipe instanceof $SearchableGTRecipe)) return;
            addContents(recipe.getInputContents($SearchableItemCapability.CAP), false);
            addContents(recipe.getOutputContents($SearchableItemCapability.CAP), true);
        });
    });

    variants.forEach(entry => {
        const stack = entry.stack;
        const key = entry.key;
        const variant = entry.variant;
        const tag = stack.nbt;
        let name = tag.getString('name') || variant;
        if (key === 'bacteriaSpecies') name = strainNames.get(variant) || variant.replace(/([a-z])([A-Z])/g, '$1 $2');
        if (key === 'assembly_line_research') name = tag.getCompound(key).getString('research_id') || variant;
        if (key === 'certificate') name = tag.getCompound(key).getString('id') || variant;
        event.add(searchableJeiStack(stack, Text.of(name)));
    });
}

JEIEvents.addItems(addSearchableGTVariants);
