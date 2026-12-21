// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

const hatcheryBees = [
    { bee: 'arsenic', tier: 'MV', parents: ['copper', 'sulfur'], items: [], fluids: ['#forge:arsenic 9000'], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'bauxite', tier: 'MV', parents: ['aluminum', 'water'], items: ['#forge:storage_blocks/raw_bauxite'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'calcium', tier: 'MV', parents: ['skeletal', 'pearl'], items: [], fluids: ['#forge:calcium 1296'], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'chlorine', tier: 'MV', parents: ['salty', 'water'], items: [], fluids: ['#forge:chlorine 9000'], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'cobaltite', tier: 'MV', parents: ['cobalt', 'sulfur'], items: ['#forge:storage_blocks/raw_cobaltite'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'galena', tier: 'MV', parents: ['lead', 'sulfur'], items: ['#forge:storage_blocks/raw_galena'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'graphite', tier: 'MV', parents: ['coal', 'diamond'], items: ['#forge:storage_blocks/graphite'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'lepidolite', tier: 'MV', parents: ['salty', 'glowing'], items: ['#forge:storage_blocks/raw_lepidolite'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'oilsands', tier: 'MV', parents: ['oily', 'sponge'], items: ['#forge:storage_blocks/raw_oilsands'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'phosphorus', tier: 'MV', parents: ['apatite', 'sulfur'], items: ['9x #forge:dusts/phosphorus'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'potassium', tier: 'MV', parents: ['niter', 'redstone'], items: [], fluids: ['#forge:potassium 1296'], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'pyrochlore', tier: 'MV', parents: ['iron', 'zircon'], items: ['#forge:storage_blocks/raw_pyrochlore'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'pyrolusite', tier: 'MV', parents: ['iron', 'niter'], items: ['#forge:storage_blocks/raw_pyrolusite'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'realgar', tier: 'MV', parents: ['sulfur', 'redstone'], items: ['#forge:storage_blocks/realgar'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'tantalite', tier: 'MV', parents: ['iron', 'tin'], items: ['#forge:storage_blocks/raw_tantalite'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'tricalcium_phosphate', tier: 'MV', parents: ['apatite', 'skeletal'], items: ['#forge:storage_blocks/raw_tricalcium_phosphate'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'vanadium_magnetite', tier: 'MV', parents: ['iron', 'obsidian'], items: ['#forge:storage_blocks/raw_vanadium_magnetite'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'chromite', tier: 'HV', parents: ['chlorine', 'iron'], items: ['#forge:storage_blocks/raw_chromite'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'fluorine', tier: 'HV', parents: ['chlorine', 'salty'], items: [], fluids: ['#forge:fluorine 9000'], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'helium', tier: 'HV', parents: ['cobaltite', 'frosty'], items: [], fluids: ['#forge:helium 9000'], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'hydrogen', tier: 'HV', parents: ['water', 'coal'], items: [], fluids: ['#forge:hydrogen 9000'], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'ilmenite', tier: 'HV', parents: ['titanium', 'iron'], items: ['#forge:storage_blocks/raw_ilmenite'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'magnesium', tier: 'HV', parents: ['skeletal', 'iron'], items: [], fluids: ['#forge:magnesium 1296'], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'manganese', tier: 'HV', parents: ['skeletal', 'sugarbag'], items: ['#forge:storage_blocks/manganese'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'nitrogen', tier: 'HV', parents: ['ghostly', 'water'], items: [], fluids: ['#forge:nitrogen 9000'], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'oxygen', tier: 'HV', parents: ['water', 'sponge'], items: [], fluids: ['#forge:oxygen 9000'], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'silicium', tier: 'HV', parents: ['prismarine', 'obsidian'], items: ['#forge:storage_blocks/silicon'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'sodium', tier: 'HV', parents: ['water', 'salty'], items: ['9x #forge:dusts/sodium'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'tantalum', tier: 'HV', parents: ['tungsten', 'iron'], items: ['#forge:storage_blocks/tantalum'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'vanadium', tier: 'HV', parents: ['iron', 'titanium'], items: ['#forge:storage_blocks/vanadium'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'barite', tier: 'EV', parents: ['bauxite', 'salty'], items: ['#forge:storage_blocks/raw_barite'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'bastnasite', tier: 'EV', parents: ['fluorine', 'sulfur'], items: ['#forge:storage_blocks/raw_bastnasite'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'beryllium', tier: 'EV', parents: ['chlorine', 'potassium'], items: ['#forge:storage_blocks/beryllium'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'boron', tier: 'EV', parents: ['water', 'coal'], items: ['9x #forge:dusts/boron'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'chromium', tier: 'HV', parents: ['lead', 'iron'], items: ['#forge:storage_blocks/chromium'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'electrotine', tier: 'EV', parents: ['calcium', 'redstone'], items: ['#forge:storage_blocks/raw_electrotine'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'lithium', tier: 'EV', parents: ['galena', 'salty'], items: [], fluids: ['#forge:lithium 1296'], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'mercury', tier: 'EV', parents: ['graphite', 'zinc'], items: [], fluids: ['#forge:mercury 9000'], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'molybdenum', tier: 'EV', parents: ['coal', 'oxygen'], items: ['#forge:storage_blocks/molybdenum'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'neodymium', tier: 'EV', parents: ['lepidolite', 'iron'], items: ['#forge:storage_blocks/neodymium'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'radon', tier: 'EV', parents: ['helium', 'radioactive'], items: [], fluids: ['#forge:radon 9000'], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'sphalerite', tier: 'EV', parents: ['oilsands', 'zinc'], items: ['#forge:storage_blocks/raw_sphalerite'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'stibnite', tier: 'EV', parents: ['phosphorus', 'sulfur'], items: ['#forge:storage_blocks/raw_stibnite'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'tetrahedrite', tier: 'EV', parents: ['potassium', 'copper'], items: ['#forge:storage_blocks/raw_tetrahedrite'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'cerium', tier: 'EV', parents: ['sodium', 'salty'], items: [], fluids: ['#forge:cerium 1296'], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'bromine', tier: 'IV', parents: ['electrotine', 'salty'], items: [], fluids: ['#forge:bromine 9000'], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'iodine', tier: 'IV', parents: ['molybdenum', 'salty'], items: ['9x #forge:dusts/iodine'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'krypton', tier: 'IV', parents: ['helium', 'ghostly'], items: [], fluids: ['#forge:krypton 9000'], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'neon', tier: 'IV', parents: ['sphalerite', 'glowing'], items: [], fluids: ['#forge:neon 9000'], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'scheelite', tier: 'IV', parents: ['stibnite', 'tungsten'], items: ['#forge:storage_blocks/raw_scheelite'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'sheldonite', tier: 'IV', parents: ['barite', 'platinum'], items: ['#forge:storage_blocks/raw_cooperite'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'tungstate', tier: 'IV', parents: ['boron', 'tungsten'], items: ['#forge:storage_blocks/raw_tungstate'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'xenon', tier: 'IV', parents: ['helium', 'glowing'], items: [], fluids: ['#forge:xenon 9000'], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'plutonium', tier: 'IV', parents: ['uraninite', 'radioactive'], items: ['#forge:storage_blocks/plutonium'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'antimony', tier: 'EV', parents: ['lead', 'tin'], items: ['#forge:storage_blocks/antimony'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'argon', tier: 'LuV', parents: ['barite', 'frosty'], items: [], fluids: ['#forge:argon 9000', '#forge:eternal 2000', 'gendustry:mutagen 4000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'barium', tier: 'LuV', parents: ['boron', 'salty'], items: ['9x #forge:dusts/barium'], fluids: ['#forge:eternal 2000', 'gendustry:mutagen 4000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'cadmium', tier: 'HV', parents: ['zinc', 'prismarine'], items: ['#forge:storage_blocks/cadmium'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'hafnium', tier: 'LuV', parents: ['helium', 'zircon'], items: ['#forge:storage_blocks/hafnium'], fluids: ['#forge:eternal 2000', 'gendustry:mutagen 4000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'hyper_experience', tier: 'LuV', parents: ['lithium', 'experience'], items: [], fluids: ['#forge:experience 9000', '#forge:eternal 2000', 'gendustry:mutagen 4000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'indium', tier: 'LuV', parents: ['mercury', 'zinc'], items: ['#forge:storage_blocks/indium'], fluids: ['#forge:eternal 2000', 'gendustry:mutagen 4000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'naquadah', tier: 'LuV', parents: ['neodymium', 'radioactive'], items: ['#forge:storage_blocks/naquadah'], fluids: ['#forge:eternal 2000', 'gendustry:mutagen 4000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'palladium', tier: 'LuV', parents: ['copper', 'nickel'], items: ['#forge:storage_blocks/palladium'], fluids: ['#forge:eternal 2000', 'gendustry:mutagen 4000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'radium', tier: 'LuV', parents: ['calcium', 'radioactive'], items: ['#forge:storage_blocks/radium'], fluids: ['#forge:eternal 2000', 'gendustry:mutagen 4000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'selenium', tier: 'LuV', parents: ['tetrahedrite', 'sulfur'], items: [], fluids: ['#forge:selenium 9000', '#forge:eternal 2000', 'gendustry:mutagen 4000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'zirconium', tier: 'LuV', parents: ['diamond', 'iron'], items: ['#forge:storage_blocks/zirconium'], fluids: ['#forge:eternal 2000', 'gendustry:mutagen 4000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'astatine', tier: 'ZPM', parents: ['iodine', 'radioactive'], items: ['#forge:storage_blocks/astatine'], fluids: ['#forge:eternal 2000', 'gendustry:mutagen 8000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'cesium', tier: 'ZPM', parents: ['iron', 'water'], items: ['9x #forge:dusts/caesium'], fluids: ['#forge:eternal 2000', 'gendustry:mutagen 8000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'gallium', tier: 'HV', parents: ['aluminum', 'zinc'], items: ['#forge:storage_blocks/gallium'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'germanium', tier: 'ZPM', parents: ['copper', 'zinc'], items: ['#forge:storage_blocks/germanium'], fluids: ['#forge:eternal 2000', 'gendustry:mutagen 8000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'niobium', tier: 'ZPM', parents: ['arsenic', 'iron'], items: ['#forge:storage_blocks/niobium'], fluids: ['#forge:eternal 2000', 'gendustry:mutagen 8000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'protactinium', tier: 'ZPM', parents: ['tantalum', 'radioactive'], items: ['#forge:storage_blocks/protactinium'], fluids: ['#forge:eternal 2000', 'gendustry:mutagen 8000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'rhenium', tier: 'ZPM', parents: ['barium', 'tungsten'], items: ['#forge:storage_blocks/rhenium'], fluids: ['#forge:eternal 2000', 'gendustry:mutagen 8000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'rhodium', tier: 'ZPM', parents: ['bastnasite', 'platinum'], items: ['#forge:storage_blocks/rhodium'], fluids: ['#forge:eternal 2000', 'gendustry:mutagen 8000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'rubidium', tier: 'ZPM', parents: ['lithium', 'potassium'], items: ['#forge:storage_blocks/rubidium'], fluids: ['#forge:eternal 2000', 'gendustry:mutagen 8000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'ruthenium', tier: 'ZPM', parents: ['bromine', 'osmium'], items: ['#forge:storage_blocks/ruthenium'], fluids: ['#forge:eternal 2000', 'gendustry:mutagen 8000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'scandium', tier: 'ZPM', parents: ['cadmium', 'salty'], items: ['#forge:storage_blocks/scandium'], fluids: ['#forge:eternal 2000', 'gendustry:mutagen 8000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'strontium', tier: 'ZPM', parents: ['chromite', 'salty'], items: ['#forge:storage_blocks/strontium'], fluids: ['#forge:eternal 2000', 'gendustry:mutagen 8000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'tellurium', tier: 'ZPM', parents: ['hafnium', 'sulfur'], items: ['#forge:storage_blocks/tellurium'], fluids: ['#forge:eternal 2000', 'gendustry:mutagen 8000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'thallium', tier: 'ZPM', parents: ['sulfur', 'lead'], items: ['#forge:storage_blocks/thallium'], fluids: ['#forge:eternal 2000', 'gendustry:mutagen 8000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'californium', tier: 'UV', parents: ['indium', 'radioactive'], items: ['#forge:storage_blocks/californium'], fluids: ['#forge:eternal 4000', 'gendustry:mutagen 16000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'francium', tier: 'UV', parents: ['cesium', 'radioactive'], items: ['#forge:storage_blocks/francium'], fluids: ['#forge:eternal 4000', 'gendustry:mutagen 16000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'gadolinium', tier: 'UV', parents: ['iron', 'cobalt'], items: ['#forge:storage_blocks/gadolinium'], fluids: ['#forge:eternal 4000', 'gendustry:mutagen 16000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'lanthanum', tier: 'UV', parents: ['gallium', 'sulfur'], items: [], fluids: ['#forge:lanthanum 1296', '#forge:eternal 4000', 'gendustry:mutagen 16000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'lutetium', tier: 'UV', parents: ['hafnium', 'osmium'], items: [], fluids: ['#forge:lutetium 1296', '#forge:eternal 4000', 'gendustry:mutagen 16000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'polonium', tier: 'UV', parents: ['germanium', 'radioactive'], items: [], fluids: ['#forge:polonium 9000', '#forge:eternal 4000', 'gendustry:mutagen 16000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'praseodymium', tier: 'UV', parents: ['krypton', 'salty'], items: ['#forge:storage_blocks/praseodymium'], fluids: ['#forge:eternal 4000', 'gendustry:mutagen 16000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'thorium', tier: 'LuV', parents: ['hafnium', 'radioactive'], items: ['#forge:storage_blocks/thorium'], fluids: ['#forge:eternal 2000', 'gendustry:mutagen 4000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'yttrium', tier: 'UV', parents: ['rubidium', 'tin'], items: ['#forge:storage_blocks/yttrium'], fluids: ['#forge:eternal 4000', 'gendustry:mutagen 16000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'americium', tier: 'UV', parents: ['praseodymium', 'radioactive'], items: ['#forge:storage_blocks/americium'], fluids: ['#forge:eternal 4000', 'gendustry:mutagen 16000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'dysprosium', tier: 'UV', parents: ['gadolinium', 'salty'], items: ['#forge:storage_blocks/dysprosium'], fluids: ['#forge:eternal 4000', 'gendustry:mutagen 16000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'europium', tier: 'UV', parents: ['lanthanum', 'salty'], items: ['#forge:storage_blocks/europium'], fluids: ['#forge:eternal 4000', 'gendustry:mutagen 16000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'promethium', tier: 'UV', parents: ['protactinium', 'salty'], items: [], fluids: ['#forge:promethium 1296', '#forge:eternal 4000', 'gendustry:mutagen 16000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'samarium', tier: 'IV', parents: ['cobalt', 'neodymium'], items: ['#forge:storage_blocks/samarium'], fluids: [], consumedCatalysts: [], keptCatalysts: [], dna: 0 },
    { bee: 'terbium', tier: 'UV', parents: ['radium', 'iridium'], items: ['#forge:storage_blocks/terbium'], fluids: ['#forge:eternal 4000', 'gendustry:mutagen 16000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'darmstadtium', tier: 'UV', parents: ['lead', 'nickel'], items: ['#forge:storage_blocks/darmstadtium'], fluids: ['#forge:eternal 4000', 'gendustry:mutagen 16000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'actinium', tier: 'UHV', parents: ['astatine', 'radioactive'], items: ['#forge:storage_blocks/actinium'], fluids: ['#forge:eternal 4000', 'gendustry:mutagen 32000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'berkelium', tier: 'UHV', parents: ['europium', 'radioactive'], items: ['#forge:storage_blocks/berkelium'], fluids: ['#forge:eternal 4000', 'gendustry:mutagen 32000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'curium', tier: 'UHV', parents: ['plutonium', 'radioactive'], items: ['#forge:storage_blocks/curium'], fluids: ['#forge:eternal 4000', 'gendustry:mutagen 32000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'erbium', tier: 'UHV', parents: ['promethium', 'osmium'], items: ['#forge:storage_blocks/erbium'], fluids: ['#forge:eternal 4000', 'gendustry:mutagen 32000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'holmium', tier: 'UHV', parents: ['terbium', 'salty'], items: ['#forge:storage_blocks/holmium'], fluids: ['#forge:eternal 4000', 'gendustry:mutagen 32000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'neptunium', tier: 'UHV', parents: ['promethium', 'radioactive'], items: ['#forge:storage_blocks/neptunium'], fluids: ['#forge:eternal 4000', 'gendustry:mutagen 32000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'technetium', tier: 'UHV', parents: ['terbium', 'radioactive'], items: ['#forge:storage_blocks/technetium'], fluids: ['#forge:eternal 4000', 'gendustry:mutagen 32000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'thulium', tier: 'UHV', parents: ['astatine', 'gold'], items: ['#forge:storage_blocks/thulium'], fluids: ['#forge:eternal 4000', 'gendustry:mutagen 32000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'ytterbium', tier: 'UHV', parents: ['dysprosium', 'osmium'], items: ['#forge:storage_blocks/ytterbium'], fluids: ['#forge:eternal 4000', 'gendustry:mutagen 32000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'neutronium', tier: 'UHV', parents: ['naquadah', 'darmstadtium'], items: ['#forge:storage_blocks/neutronium'], fluids: ['#forge:eternal 4000', 'gendustry:mutagen 32000'], consumedCatalysts: [], keptCatalysts: ['gtceu:nan_certificate'], dna: 1 },
    { bee: 'bohrium', tier: 'UEV', parents: ['actinium', 'netherite'], items: ['#forge:storage_blocks/bohrium'], fluids: ['#forge:eternal 8000', 'gendustry:mutagen 64000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'dubnium', tier: 'UEV', parents: ['berkelium', 'netherite'], items: ['#forge:storage_blocks/dubnium'], fluids: ['#forge:eternal 8000', 'gendustry:mutagen 64000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'einsteinium', tier: 'UEV', parents: ['californium', 'radioactive'], items: ['#forge:storage_blocks/einsteinium'], fluids: ['#forge:eternal 8000', 'gendustry:mutagen 64000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'fermium', tier: 'UEV', parents: ['curium', 'radioactive'], items: [], fluids: ['#forge:fermium 9000', '#forge:eternal 8000', 'gendustry:mutagen 64000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'hassium', tier: 'UEV', parents: ['erbium', 'netherite'], items: ['#forge:storage_blocks/hassium'], fluids: ['#forge:eternal 8000', 'gendustry:mutagen 64000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'lawrencium', tier: 'UEV', parents: ['francium', 'radioactive'], items: ['#forge:storage_blocks/lawrencium'], fluids: ['#forge:eternal 8000', 'gendustry:mutagen 64000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'meitnerium', tier: 'UEV', parents: ['holmium', 'netherite'], items: ['#forge:storage_blocks/meitnerium'], fluids: ['#forge:eternal 8000', 'gendustry:mutagen 64000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'mendelevium', tier: 'UEV', parents: ['neptunium', 'radioactive'], items: ['#forge:storage_blocks/mendelevium'], fluids: ['#forge:eternal 8000', 'gendustry:mutagen 64000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'nobelium', tier: 'UEV', parents: ['technetium', 'radioactive'], items: ['#forge:storage_blocks/nobelium'], fluids: ['#forge:eternal 8000', 'gendustry:mutagen 64000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'oganesson', tier: 'UEV', parents: ['thulium', 'netherite'], items: [], fluids: ['#forge:oganesson 9000', '#forge:eternal 8000', 'gendustry:mutagen 64000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'roentgenium', tier: 'UEV', parents: ['ytterbium', 'netherite'], items: ['#forge:storage_blocks/roentgenium'], fluids: ['#forge:eternal 8000', 'gendustry:mutagen 64000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'rutherfordium', tier: 'UEV', parents: ['californium', 'netherite'], items: ['#forge:storage_blocks/rutherfordium'], fluids: ['#forge:eternal 8000', 'gendustry:mutagen 64000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'seaborgium', tier: 'UEV', parents: ['curium', 'netherite'], items: ['#forge:storage_blocks/seaborgium'], fluids: ['#forge:eternal 8000', 'gendustry:mutagen 64000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'tennessine', tier: 'UEV', parents: ['francium', 'netherite'], items: [], fluids: ['#forge:tennessine 9000', '#forge:eternal 8000', 'gendustry:mutagen 64000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'copernicium', tier: 'UIV', parents: ['bohrium', 'netherite'], items: [], fluids: ['#forge:copernicium 9000', '#forge:eternal 8000', 'gendustry:mutagen 128000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'nihonium', tier: 'UXV', parents: ['copernicium', 'netherite'], items: [], fluids: ['#forge:nihonium 9000', '#forge:eternal 16000', 'gendustry:mutagen 256000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'flerovium', tier: 'OpV', parents: ['nihonium', 'netherite'], items: ['#forge:storage_blocks/flerovium'], fluids: ['#forge:eternal 16000', 'gendustry:mutagen 512000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'infinite', tier: 'OpV', parents: ['moscovium', 'netherite'], items: ['gtceu:infinity_block'], fluids: ['#forge:eternal 16000', 'gendustry:mutagen 512000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'livermorium', tier: 'OpV', parents: ['moscovium', 'netherite'], items: [], fluids: ['#forge:livermorium 9000', '#forge:eternal 16000', 'gendustry:mutagen 512000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 },
    { bee: 'moscovium', tier: 'OpV', parents: ['flerovium', 'netherite'], items: [], fluids: ['#forge:moscovium 9000', '#forge:eternal 16000', 'gendustry:mutagen 512000'], consumedCatalysts: [], keptCatalysts: [], dna: 1 }
]

ServerEvents.recipes(allthemods => {
    const VA = GTValues.VA;
    const tierIndex = { ULV: 0, LV: 1, MV: 2, HV: 3, EV: 4, IV: 5, LuV: 6, ZPM: 7, UV: 8, UHV: 9, UEV: 10, UIV: 11, UXV: 12, OpV: 13, MAX: 14 };

    const hatcheryBaseDuration = 200;
    const hatcheryTierScale = 1.2;

    function beeEgg(id) {
        return Item.of('productivebees:spawn_egg_configurable_bee', '{EntityTag:{type:"productivebees:' + id + '"}}').strongNBT();
    }

    function beeCageNamed(id) {
        const name = id.split('_').map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); }).join(' ') + ' Bee';
        return Item.of('productivebees:bee_cage', '{entity:"productivebees:configurable_bee",type:"productivebees:' + id + '",name:"' + name + '"}');
    }

    hatcheryBees.forEach(function (bee) {
        const idx = tierIndex[bee.tier];
        const recipe = allthemods.recipes.gtceu.bee_hatchery('gregification:bee_hatchery/' + bee.bee)
            .notConsumable(beeEgg(bee.parents[0]))
            .notConsumable(beeEgg(bee.parents[1]))
            .itemOutputs(beeCageNamed(bee.bee))
            .duration(Math.round(hatcheryBaseDuration * Math.pow(hatcheryTierScale, idx - 2)))
            .EUt(VA[idx]);

        if (bee.dna > 0) {
            recipe.itemInputs('gtceu:dna');
        }
        bee.items.forEach(function (item) {
            recipe.itemInputs(item);
        });
        bee.consumedCatalysts.forEach(function (item) {
            recipe.itemInputs(item);
        });
        bee.keptCatalysts.forEach(function (item) {
            recipe.notConsumable(item);
        });
        bee.fluids.forEach(function (fluid) {
            recipe.inputFluids(fluid);
        });
    });
})
