// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

const cageBees = [
        { bee: 'arsenic', tier: 'MV', parents: ['copper', 'sulfur'] },
        { bee: 'bauxite', tier: 'MV', parents: ['aluminum', 'water'] },
        { bee: 'calcium', tier: 'MV', parents: ['skeletal', 'sponge'] },
        { bee: 'chlorine', tier: 'MV', parents: ['salty', 'water'] },
        { bee: 'cobaltite', tier: 'MV', parents: ['iron', 'sulfur'] },
        { bee: 'galena', tier: 'MV', parents: ['lead', 'sulfur'] },
        { bee: 'graphite', tier: 'MV', parents: ['coal', 'diamond'] },
        { bee: 'lepidolite', tier: 'MV', parents: ['salty', 'glowing'] },
        { bee: 'oilsands', tier: 'MV', parents: ['oily', 'sponge'] },
        { bee: 'phosphorus', tier: 'MV', parents: ['apatite', 'sulfur'] },
        { bee: 'potassium', tier: 'MV', parents: ['niter', 'redstone'] },
        { bee: 'pyrochlore', tier: 'MV', parents: ['iron', 'crystalline'] },
        { bee: 'pyrolusite', tier: 'MV', parents: ['iron', 'niter'] },
        { bee: 'realgar', tier: 'MV', parents: ['sulfur', 'redstone'] },
        { bee: 'tantalite', tier: 'MV', parents: ['iron', 'tin'] },
        { bee: 'tricalcium_phosphate', tier: 'MV', parents: ['apatite', 'skeletal'] },
        { bee: 'vanadium_magnetite', tier: 'MV', parents: ['iron', 'obsidian'] },
        { bee: 'chromite', tier: 'HV', parents: ['chlorine', 'iron'] },
        { bee: 'fluorine', tier: 'HV', parents: ['chlorine', 'salty'] },
        { bee: 'helium', tier: 'HV', parents: ['cobaltite', 'frosty'] },
        { bee: 'hydrogen', tier: 'HV', parents: ['water', 'coal'] },
        { bee: 'ilmenite', tier: 'HV', parents: ['titanium', 'iron'] },
        { bee: 'magnesium', tier: 'HV', parents: ['skeletal', 'iron'] },
        { bee: 'manganese', tier: 'HV', parents: ['skeletal', 'sugarbag'] },
        { bee: 'nitrogen', tier: 'HV', parents: ['ghostly', 'water'] },
        { bee: 'oxygen', tier: 'HV', parents: ['water', 'sponge'] },
        { bee: 'silicium', tier: 'HV', parents: ['prismarine', 'obsidian'] },
        { bee: 'sodium', tier: 'HV', parents: ['water', 'salty'] },
        { bee: 'tantalum', tier: 'HV', parents: ['tungsten', 'iron'] },
        { bee: 'vanadium', tier: 'HV', parents: ['iron', 'titanium'] },
        { bee: 'barite', tier: 'EV', parents: ['bauxite', 'salty'] },
        { bee: 'bastnasite', tier: 'EV', parents: ['fluorine', 'sulfur'] },
        { bee: 'beryllium', tier: 'EV', parents: ['chlorine', 'potassium'] },
        { bee: 'boron', tier: 'EV', parents: ['water', 'coal'] },
        { bee: 'chromium', tier: 'HV', parents: ['lead', 'iron'] },
        { bee: 'electrotine', tier: 'EV', parents: ['calcium', 'redstone'] },
        { bee: 'lithium', tier: 'EV', parents: ['galena', 'salty'] },
        { bee: 'mercury', tier: 'EV', parents: ['graphite', 'zinc'] },
        { bee: 'molybdenum', tier: 'EV', parents: ['coal', 'oxygen'] },
        { bee: 'neodymium', tier: 'EV', parents: ['lepidolite', 'iron'] },
        { bee: 'radon', tier: 'EV', parents: ['helium', 'radioactive'] },
        { bee: 'sphalerite', tier: 'EV', parents: ['oilsands', 'zinc'] },
        { bee: 'stibnite', tier: 'EV', parents: ['phosphorus', 'sulfur'] },
        { bee: 'tetrahedrite', tier: 'EV', parents: ['potassium', 'copper'] },
        { bee: 'cerium', tier: 'EV', parents: ['sodium', 'salty'] },
        { bee: 'bromine', tier: 'IV', parents: ['electrotine', 'salty'] },
        { bee: 'iodine', tier: 'IV', parents: ['molybdenum', 'salty'] },
        { bee: 'krypton', tier: 'IV', parents: ['helium', 'ghostly'] },
        { bee: 'neon', tier: 'IV', parents: ['sphalerite', 'glowing'] },
        { bee: 'scheelite', tier: 'IV', parents: ['stibnite', 'tungsten'] },
        { bee: 'sheldonite', tier: 'IV', parents: ['barite', 'platinum'] },
        { bee: 'tungstate', tier: 'IV', parents: ['boron', 'tungsten'] },
        { bee: 'xenon', tier: 'IV', parents: ['helium', 'glowing'] },
        { bee: 'plutonium', tier: 'IV', parents: ['uraninite', 'radioactive'] },
        { bee: 'antimony', tier: 'EV', parents: ['lead', 'tin'] },
        { bee: 'argon', tier: 'LuV', parents: ['barite', 'frosty'] },
        { bee: 'barium', tier: 'LuV', parents: ['boron', 'salty'] },
        { bee: 'cadmium', tier: 'HV', parents: ['zinc', 'prismarine'] },
        { bee: 'hafnium', tier: 'LuV', parents: ['helium', 'zirconium'] },
        { bee: 'hyper_experience', tier: 'LuV', parents: ['lithium', 'experience'] },
        { bee: 'indium', tier: 'LuV', parents: ['mercury', 'zinc'] },
        { bee: 'naquadah', tier: 'LuV', parents: ['neodymium', 'radioactive'] },
        { bee: 'palladium', tier: 'LuV', parents: ['copper', 'nickel'] },
        { bee: 'radium', tier: 'LuV', parents: ['calcium', 'radioactive'] },
        { bee: 'selenium', tier: 'LuV', parents: ['tetrahedrite', 'sulfur'] },
        { bee: 'zirconium', tier: 'IV', parents: ['diamond', 'iron'] },
        { bee: 'astatine', tier: 'ZPM', parents: ['iodine', 'radioactive'] },
        { bee: 'cesium', tier: 'ZPM', parents: ['iron', 'water'] },
        { bee: 'gallium', tier: 'HV', parents: ['aluminum', 'zinc'] },
        { bee: 'germanium', tier: 'ZPM', parents: ['copper', 'zinc'] },
        { bee: 'niobium', tier: 'ZPM', parents: ['arsenic', 'iron'] },
        { bee: 'protactinium', tier: 'ZPM', parents: ['tantalum', 'radioactive'] },
        { bee: 'rhenium', tier: 'ZPM', parents: ['barium', 'tungsten'] },
        { bee: 'rhodium', tier: 'ZPM', parents: ['bastnasite', 'platinum'] },
        { bee: 'rubidium', tier: 'ZPM', parents: ['lithium', 'potassium'] },
        { bee: 'ruthenium', tier: 'ZPM', parents: ['bromine', 'osmium'] },
        { bee: 'scandium', tier: 'ZPM', parents: ['cadmium', 'salty'] },
        { bee: 'strontium', tier: 'ZPM', parents: ['chromite', 'salty'] },
        { bee: 'tellurium', tier: 'ZPM', parents: ['hafnium', 'sulfur'] },
        { bee: 'thallium', tier: 'ZPM', parents: ['sulfur', 'lead'] },
        { bee: 'californium', tier: 'UV', parents: ['indium', 'radioactive'] },
        { bee: 'francium', tier: 'UV', parents: ['cesium', 'radioactive'] },
        { bee: 'gadolinium', tier: 'UV', parents: ['iron', 'cobaltite'] },
        { bee: 'lanthanum', tier: 'UV', parents: ['gallium', 'sulfur'] },
        { bee: 'lutetium', tier: 'UV', parents: ['hafnium', 'osmium'] },
        { bee: 'polonium', tier: 'UV', parents: ['germanium', 'radioactive'] },
        { bee: 'praseodymium', tier: 'UV', parents: ['krypton', 'salty'] },
        { bee: 'thorium', tier: 'LuV', parents: ['zirconium', 'radioactive'] },
        { bee: 'yttrium', tier: 'UV', parents: ['rubidium', 'tin'] },
        { bee: 'americium', tier: 'UV', parents: ['samarium', 'radioactive'] },
        { bee: 'dysprosium', tier: 'UV', parents: ['neodymium', 'salty'] },
        { bee: 'europium', tier: 'UV', parents: ['cerium', 'salty'] },
        { bee: 'promethium', tier: 'UV', parents: ['protactinium', 'salty'] },
        { bee: 'samarium', tier: 'IV', parents: ['cobaltite', 'neodymium'] },
        { bee: 'terbium', tier: 'UV', parents: ['radium', 'iridium'] },
        { bee: 'darmstadtium', tier: 'UV', parents: ['lead', 'nickel'] },
        { bee: 'actinium', tier: 'UHV', parents: ['astatine', 'radioactive'] },
        { bee: 'berkelium', tier: 'UHV', parents: ['europium', 'radioactive'] },
        { bee: 'curium', tier: 'UHV', parents: ['plutonium', 'radioactive'] },
        { bee: 'erbium', tier: 'UHV', parents: ['promethium', 'osmium'] },
        { bee: 'holmium', tier: 'UHV', parents: ['terbium', 'salty'] },
        { bee: 'neptunium', tier: 'UHV', parents: ['promethium', 'radioactive'] },
        { bee: 'technetium', tier: 'UHV', parents: ['terbium', 'radioactive'] },
        { bee: 'thulium', tier: 'UHV', parents: ['astatine', 'gold'] },
        { bee: 'ytterbium', tier: 'UHV', parents: ['dysprosium', 'osmium'] },
        { bee: 'neutronium', tier: 'UHV', parents: ['naquadah', 'darmstadtium'] },
        { bee: 'bohrium', tier: 'UEV', parents: ['actinium', 'rhenium'] },
        { bee: 'dubnium', tier: 'UEV', parents: ['berkelium', 'tantalum'] },
        { bee: 'einsteinium', tier: 'UEV', parents: ['californium', 'radioactive'] },
        { bee: 'fermium', tier: 'UEV', parents: ['curium', 'radioactive'] },
        { bee: 'hassium', tier: 'UEV', parents: ['erbium', 'ruthenium'] },
        { bee: 'lawrencium', tier: 'UEV', parents: ['francium', 'radioactive'] },
        { bee: 'meitnerium', tier: 'UEV', parents: ['holmium', 'rhodium'] },
        { bee: 'mendelevium', tier: 'UEV', parents: ['neptunium', 'radioactive'] },
        { bee: 'nobelium', tier: 'UEV', parents: ['technetium', 'radioactive'] },
        { bee: 'oganesson', tier: 'UEV', parents: ['thulium', 'radon'] },
        { bee: 'roentgenium', tier: 'UEV', parents: ['ytterbium', 'gold'] },
        { bee: 'rutherfordium', tier: 'UEV', parents: ['californium', 'hafnium'] },
        { bee: 'seaborgium', tier: 'UEV', parents: ['curium', 'molybdenum'] },
        { bee: 'tennessine', tier: 'UEV', parents: ['francium', 'astatine'] },
        { bee: 'copernicium', tier: 'UIV', parents: ['bohrium', 'mercury'] },
        { bee: 'nihonium', tier: 'UXV', parents: ['copernicium', 'thallium'] },
        { bee: 'flerovium', tier: 'OpV', parents: ['nihonium', 'germanium'] },
        { bee: 'infinite', tier: 'MAX', parents: ['neutronium', 'adamantium'] },
        { bee: 'livermorium', tier: 'OpV', parents: ['copernicium', 'polonium'] },
        { bee: 'moscovium', tier: 'OpV', parents: ['nihonium', 'antimony'] },
        { bee: 'adamantium', tier: 'UHV', parents: ['vibranium', 'mithril'] },
        { bee: 'aluminum', tier: 'LV', parents: ['crystalline', 'digger'] },
        { bee: 'apatite', tier: 'LV', parents: ['crystalline', 'glowing'] },
        { bee: 'chocolate', tier: 'LV', parents: ['sugarbag', 'chocolate_mining'] },
        { bee: 'coal', tier: 'LV', parents: ['magmatic', 'leafcutter'] },
        { bee: 'copper', tier: 'LV', parents: ['crystalline', 'ashy_mining'] },
        { bee: 'diamond', tier: 'LV', parents: ['ender', 'crystalline'] },
        { bee: 'frosty', tier: 'LV', parents: ['sweat', 'water'] },
        { bee: 'iron', tier: 'LV', parents: ['ashy_mining', 'digger'] },
        { bee: 'lapis', tier: 'LV', parents: ['blue_banded', 'crystalline'] },
        { bee: 'lead', tier: 'LV', parents: ['blue_banded', 'ashy_mining'] },
        { bee: 'niter', tier: 'LV', parents: ['sweat', 'magmatic'] },
        { bee: 'obsidian', tier: 'LV', parents: ['magmatic', 'sweat'] },
        { bee: 'redstone', tier: 'LV', parents: ['glowing', 'chocolate_mining'] },
        { bee: 'salty', tier: 'LV', parents: ['water', 'sponge'] },
        { bee: 'silky', tier: 'LV', parents: ['reed', 'resin'] },
        { bee: 'sticky_resin', tier: 'LV', parents: ['resin', 'slimy'] },
        { bee: 'sulfur', tier: 'LV', parents: ['magmatic', 'digger'] },
        { bee: 'tea', tier: 'LV', parents: ['leafcutter', 'water'] },
        { bee: 'tin', tier: 'LV', parents: ['crystalline', 'mason'] },
        { bee: 'zinc', tier: 'LV', parents: ['sweat', 'ashy_mining'] },
        { bee: 'amber_gem', tier: 'MV', parents: ['resin', 'crystalline'] },
        { bee: 'amethyst', tier: 'MV', parents: ['diamond', 'crystalline'] },
        { bee: 'bismuth', tier: 'MV', parents: ['gold', 'crystalline'] },
        { bee: 'brass', tier: 'MV', parents: ['copper', 'zinc'] },
        { bee: 'bronze', tier: 'MV', parents: ['copper', 'tin'] },
        { bee: 'brown_shroom', tier: 'MV', parents: ['leafcutter', 'ghostly'] },
        { bee: 'cinnabar', tier: 'MV', parents: ['redstone', 'sweat'] },
        { bee: 'crimson', tier: 'MV', parents: ['magmatic', 'leafcutter'] },
        { bee: 'emerald', tier: 'MV', parents: ['diamond', 'slimy'] },
        { bee: 'fluorite', tier: 'MV', parents: ['diamond', 'salty'] },
        { bee: 'malachite', tier: 'MV', parents: ['diamond', 'copper'] },
        { bee: 'nickel', tier: 'MV', parents: ['iron', 'sweat'] },
        { bee: 'opal', tier: 'MV', parents: ['diamond', 'ghostly'] },
        { bee: 'peridot', tier: 'MV', parents: ['diamond', 'leafcutter'] },
        { bee: 'plastic', tier: 'MV', parents: ['resin', 'lumber'] },
        { bee: 'red_shroom', tier: 'MV', parents: ['leafcutter', 'mason'] },
        { bee: 'rose_gold', tier: 'MV', parents: ['gold', 'copper'] },
        { bee: 'rose_quartz', tier: 'MV', parents: ['diamond', 'redstone'] },
        { bee: 'silicon', tier: 'MV', parents: ['reed', 'crystalline'] },
        { bee: 'silver', tier: 'MV', parents: ['iron', 'mason'] },
        { bee: 'sodalite', tier: 'MV', parents: ['diamond', 'lapis'] },
        { bee: 'steel', tier: 'MV', parents: ['iron', 'coal'] },
        { bee: 'titanium', tier: 'MV', parents: ['diamond', 'iron'] },
        { bee: 'topaz', tier: 'MV', parents: ['diamond', 'glowing'] },
        { bee: 'tungsten', tier: 'MV', parents: ['ender', 'coal'] },
        { bee: 'warped', tier: 'MV', parents: ['ender', 'leafcutter'] },
        { bee: 'arcane_debris', tier: 'HV', parents: ['magmatic', 'ghostly'] },
        { bee: 'blazing', tier: 'HV', parents: ['magmatic', 'ghostly'] },
        { bee: 'constantan', tier: 'HV', parents: ['copper', 'nickel'] },
        { bee: 'dark_gem', tier: 'HV', parents: ['diamond', 'ghostly'] },
        { bee: 'electrum', tier: 'HV', parents: ['gold', 'silver'] },
        { bee: 'experience', tier: 'HV', parents: ['emerald', 'lapis'] },
        { bee: 'grave', tier: 'HV', parents: ['ghostly', 'zombie'] },
        { bee: 'inert_crystal', tier: 'HV', parents: ['diamond', 'crystalline'] },
        { bee: 'invar', tier: 'HV', parents: ['iron', 'nickel'] },
        { bee: 'lumium', tier: 'HV', parents: ['silver', 'tin'] },
        { bee: 'menril', tier: 'HV', parents: ['crystalline', 'leafcutter'] },
        { bee: 'pepto_bismol', tier: 'HV', parents: ['sugarbag', 'rancher'] },
        { bee: 'pewter', tier: 'HV', parents: ['lead', 'iron'] },
        { bee: 'pink_slimy', tier: 'HV', parents: ['slimy', 'sugarbag'] },
        { bee: 'platinum', tier: 'HV', parents: ['ender', 'gold'] },
        { bee: 'prosperity', tier: 'HV', parents: ['emerald', 'crystalline'] },
        { bee: 'pyrope', tier: 'HV', parents: ['diamond', 'magmatic'] },
        { bee: 'radioactive', tier: 'HV', parents: ['creeper', 'iron'] },
        { bee: 'ruby', tier: 'HV', parents: ['diamond', 'redstone'] },
        { bee: 'sapphire', tier: 'HV', parents: ['diamond', 'lapis'] },
        { bee: 'sculk', tier: 'HV', parents: ['digger', 'ghostly'] },
        { bee: 'signalum', tier: 'HV', parents: ['silver', 'copper'] },
        { bee: 'spacial', tier: 'HV', parents: ['crystalline', 'ender'] },
        { bee: 'uraninite', tier: 'HV', parents: ['sulfur', 'iron'] },
        { bee: 'withered', tier: 'HV', parents: ['skeletal', 'ghostly'] },
        { bee: 'air_crystal', tier: 'EV', parents: ['inert_crystal', 'ghostly'] },
        { bee: 'arcane_crystal', tier: 'EV', parents: ['diamond', 'ghostly'] },
        { bee: 'arcane_gold', tier: 'EV', parents: ['gold', 'ghostly'] },
        { bee: 'earth_crystal', tier: 'EV', parents: ['inert_crystal', 'digger'] },
        { bee: 'ether_gas', tier: 'EV', parents: ['pink_slimy', 'ghostly'] },
        { bee: 'fire_crystal', tier: 'EV', parents: ['inert_crystal', 'magmatic'] },
        { bee: 'fluix', tier: 'EV', parents: ['spacial', 'redstone'] },
        { bee: 'green_sapphire', tier: 'EV', parents: ['sapphire', 'emerald'] },
        { bee: 'mithril', tier: 'EV', parents: ['steel', 'bronze'] },
        { bee: 'osmium', tier: 'EV', parents: ['tungsten', 'ender'] },
        { bee: 'water_crystal', tier: 'EV', parents: ['inert_crystal', 'water'] },
        { bee: 'enderium', tier: 'IV', parents: ['lead', 'platinum'] },
        { bee: 'iridium', tier: 'IV', parents: ['platinum', 'crystalline'] },
        { bee: 'netherite', tier: 'IV', parents: ['arcane_debris', 'diamond'] },
        { bee: 'refined_glowstone', tier: 'IV', parents: ['osmium', 'glowing'] },
        { bee: 'refined_obsidian', tier: 'IV', parents: ['osmium', 'obsidian'] },
        { bee: 'rune', tier: 'IV', parents: ['arcane_crystal', 'ender'] },
        { bee: 'soulium', tier: 'IV', parents: ['ghostly', 'steel'] },
        { bee: 'cyanite', tier: 'LuV', parents: ['radioactive', 'steel'] },
        { bee: 'desh', tier: 'LuV', parents: ['steel', 'ender'] },
        { bee: 'soul_lava', tier: 'LuV', parents: ['ghostly', 'magmatic'] },
        { bee: 'allthemodium', tier: 'ZPM', parents: ['withered', 'desh'] },
        { bee: 'blutonium', tier: 'ZPM', parents: ['cyanite', 'plutonium'] },
        { bee: 'magentite', tier: 'ZPM', parents: ['cyanite', 'uraninite'] },
        { bee: 'ostrum', tier: 'ZPM', parents: ['desh', 'platinum'] },
        { bee: 'calorite', tier: 'UV', parents: ['ostrum', 'tungsten'] },
        { bee: 'inanite', tier: 'UV', parents: ['cyanite', 'magentite'] },
        { bee: 'ludicrite', tier: 'UV', parents: ['blutonium', 'magentite'] },
        { bee: 'starry', tier: 'UV', parents: ['ostrum', 'allthemodium'] },
        { bee: 'vibranium', tier: 'UV', parents: ['draconic', 'ostrum'] },
        { bee: 'ridiculite', tier: 'UHV', parents: ['ludicrite', 'blutonium'] },
        { bee: 'unobtainium', tier: 'UHV', parents: ['allthemodium', 'vibranium'] },
        { bee: 'insanite', tier: 'UEV', parents: ['ridiculite', 'inanite'] },
        { bee: 'etrium', tier: 'UXV', parents: ['calorite', 'unobtainium'] },
        { bee: 'gregstar', tier: 'UXV', parents: ['adamantium', 'chaos'] },
        { bee: 'sky_slime', tier: 'MV', parents: ['slimy', 'water'] },
        { bee: 'pig_iron', tier: 'MV', parents: ['iron', 'zombie'] },
        { bee: 'copper_alloy', tier: 'MV', parents: ['copper', 'redstone'] },
        { bee: 'redstone_alloy', tier: 'MV', parents: ['redstone', 'tin'] },
        { bee: 'inferium', tier: 'MV', parents: ['farmer', 'crystalline'] },
        { bee: 'destabilized_redstone', tier: 'MV', parents: ['redstone', 'glowing'] },
        { bee: 'ender_slimy', tier: 'HV', parents: ['slimy', 'ender'] },
        { bee: 'ichor_slimy', tier: 'HV', parents: ['slimy', 'magmatic'] },
        { bee: 'cobalt', tier: 'HV', parents: ['nickel', 'crystalline'] },
        { bee: 'amethyst_bronze', tier: 'HV', parents: ['amethyst', 'bronze'] },
        { bee: 'slimesteel', tier: 'HV', parents: ['sky_slime', 'steel'] },
        { bee: 'soulsteel', tier: 'HV', parents: ['steel', 'ghostly'] },
        { bee: 'conductive_alloy', tier: 'HV', parents: ['copper_alloy', 'iron'] },
        { bee: 'pulsating_alloy', tier: 'HV', parents: ['iron', 'ender'] },
        { bee: 'energetic_alloy', tier: 'HV', parents: ['redstone_alloy', 'gold'] },
        { bee: 'dark_steel', tier: 'HV', parents: ['steel', 'obsidian'] },
        { bee: 'soularium', tier: 'HV', parents: ['gold', 'ghostly'] },
        { bee: 'prudentium', tier: 'HV', parents: ['inferium', 'emerald'] },
        { bee: 'manasteel', tier: 'HV', parents: ['iron', 'glowing'] },
        { bee: 'mana', tier: 'HV', parents: ['glowing', 'lapis'] },
        { bee: 'pure', tier: 'HV', parents: ['crystalline', 'sponge'] },
        { bee: 'arcane', tier: 'HV', parents: ['glowing', 'lapis'] },
        { bee: 'bloody', tier: 'HV', parents: ['zombie', 'redstone'] },
        { bee: 'basalz', tier: 'HV', parents: ['obsidian', 'magmatic'] },
        { bee: 'blitz', tier: 'HV', parents: ['niter', 'ender'] },
        { bee: 'blizz', tier: 'HV', parents: ['frosty', 'water'] },
        { bee: 'energized_glowstone', tier: 'HV', parents: ['redstone', 'glowing'] },
        { bee: 'soul_infused', tier: 'HV', parents: ['steel', 'ghostly'] },
        { bee: 'drenched_iron', tier: 'HV', parents: ['iron', 'water'] },
        { bee: 'infused_iron', tier: 'HV', parents: ['iron', 'glowing'] },
        { bee: 'tainted_gold', tier: 'HV', parents: ['gold', 'ghostly'] },
        { bee: 'soul_shard', tier: 'HV', parents: ['ghostly', 'zombie'] },
        { bee: 'hop_graphite', tier: 'HV', parents: ['graphite', 'steel'] },
        { bee: 'manyullyn', tier: 'EV', parents: ['cobalt', 'gold'] },
        { bee: 'hepatizon', tier: 'EV', parents: ['lead', 'cobalt'] },
        { bee: 'queens_slime', tier: 'EV', parents: ['cobalt', 'gold'] },
        { bee: 'knightslime', tier: 'EV', parents: ['slimesteel', 'pig_iron'] },
        { bee: 'vibrant_alloy', tier: 'EV', parents: ['energetic_alloy', 'pulsating_alloy'] },
        { bee: 'end_steel', tier: 'EV', parents: ['dark_steel', 'ender'] },
        { bee: 'tertium', tier: 'EV', parents: ['prudentium', 'diamond'] },
        { bee: 'elementium', tier: 'EV', parents: ['manasteel', 'amethyst'] },
        { bee: 'terrasteel', tier: 'EV', parents: ['manasteel', 'diamond'] },
        { bee: 'arcane_essence', tier: 'EV', parents: ['arcane', 'ghostly'] },
        { bee: 'hellfire', tier: 'EV', parents: ['bloody', 'obsidian'] },
        { bee: 'resonant_ender', tier: 'EV', parents: ['ender', 'blitz'] },
        { bee: 'shellite', tier: 'EV', parents: ['ender', 'soul_infused'] },
        { bee: 'twinite', tier: 'EV', parents: ['signalum', 'soul_infused'] },
        { bee: 'fireite', tier: 'EV', parents: ['blazing', 'drenched_iron'] },
        { bee: 'swift_alloy', tier: 'EV', parents: ['drenched_iron', 'signalum'] },
        { bee: 'springaline', tier: 'EV', parents: ['drenched_iron', 'sapphire'] },
        { bee: 'sky_ingot', tier: 'EV', parents: ['infused_iron', 'tainted_gold'] },
        { bee: 'deorum', tier: 'EV', parents: ['gold', 'ruby'] },
        { bee: 'imperium', tier: 'IV', parents: ['tertium', 'sapphire'] },
        { bee: 'dragonsteel', tier: 'IV', parents: ['shellite', 'twinite'] },
        { bee: 'pure_crystal', tier: 'IV', parents: ['springaline', 'fireite'] },
        { bee: 'sky_steel', tier: 'IV', parents: ['fluix', 'steel'] },
        { bee: 'supremium', tier: 'ZPM', parents: ['imperium', 'naquadah'] },
        { bee: 'wasted_radioactive', tier: 'ZPM', parents: ['plutonium', 'radioactive'] },
        { bee: 'awakened_supremium', tier: 'UV', parents: ['supremium', 'ruthenium'] },
        { bee: 'insanium', tier: 'UHV', parents: ['awakened_supremium', 'thallium'] },
        { bee: 'patrick', tier: 'UEV', parents: ['neutronium', 'adamantium'] },
        { bee: 'cheese', tier: 'ZPM', parents: ['rancher', 'desh'] },
        { bee: 'flux', tier: 'HV', parents: ['redstone', 'obsidian'] },
        { bee: 'infinity', tier: 'EV', parents: ['obsidian', 'blazing'] },
        { bee: 'energized_steel', tier: 'EV', parents: ['iron', 'gold'] },
        { bee: 'blazing_crystal', tier: 'IV', parents: ['energized_steel', 'blazing'] },
        { bee: 'niotic_crystal', tier: 'LuV', parents: ['blazing_crystal', 'diamond'] },
        { bee: 'spirited_crystal', tier: 'ZPM', parents: ['niotic_crystal', 'emerald'] },
        { bee: 'nitro_crystal', tier: 'UV', parents: ['spirited_crystal', 'redstone'] },
        { bee: 'alfsteel', tier: 'IV', parents: ['elementium', 'terrasteel'] },
        { bee: 'draconium', tier: 'IV', parents: ['draconic', 'enderium'] },
        { bee: 'awakened', tier: 'ZPM', parents: ['draconium', 'dragonsteel'] },
        { bee: 'chaos', tier: 'UV', parents: ['awakened', 'ostrum'] },
        { bee: 'hematophagous', tier: 'IV', parents: ['nomad', 'bloody'] },
        { bee: 'regenerative', tier: 'LuV', parents: ['hematophagous', 'cupid'] },
        { bee: 'stellarite', tier: 'UV', parents: ['ostrum', 'arcane_gold'] },
        { bee: 'iesnium', tier: 'EV', parents: ['silver', 'ghostly'] },
        { bee: 'compressed_iron', tier: 'MV', parents: ['iron', 'graphite'] }
]

const extraCageBees = {
    crystalline: { name: "Crystalline Bee", source: "\u00a77Source: \u00a7fWild, found in the world" },
    draconic: { name: "Draconic Bee", source: "\u00a77Source: \u00a7fWild, found in the world" },
    ender: { name: "Ender Bee", source: "\u00a77Source: \u00a7fWild, found in the world" },
    ghostly: { name: "Ghostly Bee", source: "\u00a77Source: \u00a7fWild, found in the world" },
    glowing: { name: "Glowing Bee", source: "\u00a77Source: \u00a7fWild, found in the world" },
    gold: { name: "Gold Bee", source: "\u00a77Source: \u00a7fWild, found in the world" },
    magmatic: { name: "Magmatic Bee", source: "\u00a77Source: \u00a7fWild, found in the world" },
    oily: { name: "Oily Bee", source: "\u00a77Source: \u00a7fWild, found in the world" },
    prismarine: { name: "Prismarine Bee", source: "\u00a77Source: \u00a7fWild, found in the world" },
    skeletal: { name: "Skeletal Bee", source: "\u00a77Source: \u00a7fWild, found in the world" },
    slimy: { name: "Slimy Bee", source: "\u00a77Source: \u00a7fWild, found in the world" },
    sponge: { name: "Sponge Bee", source: "\u00a77Source: \u00a7fWild, found in the world" },
    sugarbag: { name: "Sugarbag Bee", source: "\u00a77Source: \u00a7fWild, found in the world" },
    water: { name: "Water Bee", source: "\u00a77Source: \u00a7fWild, found in the world" },
    zombie: { name: "ZomBee", source: "\u00a77Source: \u00a7fWild, found in the world" },
    kamikaz: { name: "KamikazBee", source: "\u00a77Source: \u00a7fWild, found in the world" },
    sussy: { name: "Sussy Bee", source: "\u00a77Source: \u00a7fWild, found in the world" },
    wanna: { name: "WannaBee", source: "\u00a77Source: \u00a7fWild, found in the world" },
    amber: { name: "Amber Bee", source: "\u00a77Source: \u00a7fWild, found in the world" },
    gregstar: { name: "GregStar Bee", source: "\u00a77Source: \u00a7fMade in a machine, not bred" },
}

const fixedCageBees = {
    ashy_mining: "Ashy Mining Bee",
    blue_banded: "Blue Banded Bee",
    bumble: "Bumble Bee",
    chocolate_mining: "Chocolate Mining Bee",
    collector: "Collector Bee",
    creeper: "CreeBee",
    cupid: "CuBee",
    digger: "Digger Bee",
    dye: "Dye Bee",
    farmer: "Farmer Bee",
    green_carpenter: "Green Carpenter Bee",
    hoarder: "Hoarder Bee",
    leafcutter: "Leafcutter Bee",
    lumber: "Lumber Bee",
    mason: "Mason Bee",
    neon_cuckoo: "Neon Cuckoo Bee",
    nomad: "Nomad Bee",
    quarry: "Quarry Bee",
    rancher: "Rancher Bee",
    reed: "Reed Bee",
    resin: "Resin Bee",
    sweat: "Sweat Bee",
    yellow_black_carpenter: "Yellow Carpenter Bee"
}

const cageTiers = ['MV', 'HV', 'EV', 'IV', 'LuV', 'ZPM', 'UV', 'UHV', 'UEV', 'UIV', 'UXV', 'OpV', 'MAX']
const cageTierColours = ['§b', '§6', '§5', '§9', '§d', '§c', '§3', '§4', '§2', '§a', '§e', '§1', '§f']
const cageRainbow = ['§c', '§6', '§e', '§a', '§b', '§d']

const cageNameOverrides = { cheese: "CheezyB", flux: "Flux Dust Bee", infinity: "Bee of Infinity", basalz: "BazBee", blitz: "BitzBee", blizz: "BizBee", soul_shard: "Soul Bee", hop_graphite: "HOP Graphite Bee", sky_ingot: "Bee of the Sky", infinite: "Infinity Bee", adamantium: "Adamantium Bee", etrium: "Etrium Bee", aluminum: "Aluminium Bee", chocolate: "Choco Bee", amber_gem: "Amber Bee", brown_shroom: "Brown Shroombee", crimson: "Crimson Shroombee", red_shroom: "Red Shroombee", warped: "Warped Shroombee", grave: "Grave's Bee", pepto_bismol: "Pepto Beesmol", prosperity: "ProsperiBee", ruby: "RuBee", spacial: "Spatial Bee", arcane_crystal: "Arcanus Bee", netherite: "Ancient Bee" }

const cageTitle = id => id.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const cageTierLabel = tier => {
    const i = cageTiers.indexOf(tier)
    if (tier === 'MAX') {
        return 'MAX'.split('').map((ch, n) => cageRainbow[n % cageRainbow.length] + '§l' + ch).join('')
    }
    return cageTierColours[i] + '§l' + tier
}

const cageBeeInfo = {}
cageBees.forEach(entry => { cageBeeInfo[entry.bee] = entry })

const cageParentLabel = id => {
    const entry = cageBeeInfo[id]
    if (entry) return cageTierColours[cageTiers.indexOf(entry.tier)] + cageTitle(id)
    return '§f' + cageTitle(id)
}

const cagedBee = nbt => {
    if (nbt == null || !nbt.contains('entity')) return ''
    const entity = String(nbt.getString('entity'))
    return entity == 'productivebees:configurable_bee' ? String(nbt.getString('type')) : entity
}

const cagedBeeName = bee => {
    const id = bee.replace(/^.*:/, '')
    const solitary = id.replace(/_bee$/, '')
    if (extraCageBees[id]) return extraCageBees[id].name
    if (id != solitary) return fixedCageBees[solitary] || cageTitle(id)
    return cageNameOverrides[id] || (id == 'bee' ? 'Bee' : cageTitle(id) + ' Bee')
}

JEIEvents.subtypes(allthemods => {
    allthemods.registerInterpreter('productivebees:bee_cage', item => cagedBee(item.nbt))
})

JEIEvents.addItems(allthemods => {
    cageBees.forEach(entry => {
        const name = cageNameOverrides[entry.bee] || cageTitle(entry.bee) + ' Bee'
        allthemods.add(Item.of('productivebees:bee_cage', '{entity:"productivebees:configurable_bee",type:"productivebees:' + entry.bee + '",name:"' + name + '"}'))
    })
    Object.keys(extraCageBees).forEach(id => {
        allthemods.add(Item.of('productivebees:bee_cage', '{entity:"productivebees:configurable_bee",type:"productivebees:' + id + '",name:"' + extraCageBees[id].name + '"}'))
    })
    Object.keys(fixedCageBees).forEach(id => {
        allthemods.add(Item.of('productivebees:bee_cage', '{entity:"productivebees:' + id + '_bee",name:"' + fixedCageBees[id] + '"}'))
    })
})

ItemEvents.tooltip(event => {
    event.addAdvanced('productivebees:bee_cage', (item, advanced, text) => {
        const nbt = item.nbt
        if (nbt != null && nbt.contains('entity') && !nbt.contains('name')) {
            text.set(0, Text.of('Bee Cage (' + cagedBeeName(cagedBee(nbt)) + ')'))
        }
        if (nbt == null || !nbt.contains('type')) return
        const id = String(nbt.getString('type')).replace('productivebees:', '')
        const extra = extraCageBees[id]
        if (extra) {
            text.add(Text.of('§8§m                    '))
            text.add(Text.of(extra.source))
            return
        }
        const entry = cageBeeInfo[id]
        if (!entry) return
        text.add(Text.of('§8§m                    '))
        text.add(Text.of('§7Hatchery Tier: ' + cageTierLabel(entry.tier)))
        text.add(Text.of('§7Parents: ' + cageParentLabel(entry.parents[0]) + ' §8+ ' + cageParentLabel(entry.parents[1])))
    })
})
