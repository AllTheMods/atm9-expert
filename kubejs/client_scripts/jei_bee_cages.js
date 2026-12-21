// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

const cageBees = [
        { bee: 'arsenic', tier: 'MV', parents: ['copper', 'sulfur'] },
        { bee: 'bauxite', tier: 'MV', parents: ['aluminum', 'water'] },
        { bee: 'calcium', tier: 'MV', parents: ['skeletal', 'pearl'] },
        { bee: 'chlorine', tier: 'MV', parents: ['salty', 'water'] },
        { bee: 'cobaltite', tier: 'MV', parents: ['cobalt', 'sulfur'] },
        { bee: 'galena', tier: 'MV', parents: ['lead', 'sulfur'] },
        { bee: 'graphite', tier: 'MV', parents: ['coal', 'diamond'] },
        { bee: 'lepidolite', tier: 'MV', parents: ['salty', 'glowing'] },
        { bee: 'oilsands', tier: 'MV', parents: ['oily', 'sponge'] },
        { bee: 'phosphorus', tier: 'MV', parents: ['apatite', 'sulfur'] },
        { bee: 'potassium', tier: 'MV', parents: ['niter', 'redstone'] },
        { bee: 'pyrochlore', tier: 'MV', parents: ['iron', 'zircon'] },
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
        { bee: 'hafnium', tier: 'LuV', parents: ['helium', 'zircon'] },
        { bee: 'hyper_experience', tier: 'LuV', parents: ['lithium', 'experience'] },
        { bee: 'indium', tier: 'LuV', parents: ['mercury', 'zinc'] },
        { bee: 'naquadah', tier: 'LuV', parents: ['neodymium', 'radioactive'] },
        { bee: 'palladium', tier: 'LuV', parents: ['copper', 'nickel'] },
        { bee: 'radium', tier: 'LuV', parents: ['calcium', 'radioactive'] },
        { bee: 'selenium', tier: 'LuV', parents: ['tetrahedrite', 'sulfur'] },
        { bee: 'zirconium', tier: 'LuV', parents: ['diamond', 'iron'] },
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
        { bee: 'gadolinium', tier: 'UV', parents: ['iron', 'cobalt'] },
        { bee: 'lanthanum', tier: 'UV', parents: ['gallium', 'sulfur'] },
        { bee: 'lutetium', tier: 'UV', parents: ['hafnium', 'osmium'] },
        { bee: 'polonium', tier: 'UV', parents: ['germanium', 'radioactive'] },
        { bee: 'praseodymium', tier: 'UV', parents: ['krypton', 'salty'] },
        { bee: 'thorium', tier: 'LuV', parents: ['hafnium', 'radioactive'] },
        { bee: 'yttrium', tier: 'UV', parents: ['rubidium', 'tin'] },
        { bee: 'americium', tier: 'UV', parents: ['praseodymium', 'radioactive'] },
        { bee: 'dysprosium', tier: 'UV', parents: ['gadolinium', 'salty'] },
        { bee: 'europium', tier: 'UV', parents: ['lanthanum', 'salty'] },
        { bee: 'promethium', tier: 'UV', parents: ['protactinium', 'salty'] },
        { bee: 'samarium', tier: 'IV', parents: ['cobalt', 'neodymium'] },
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
        { bee: 'bohrium', tier: 'UEV', parents: ['actinium', 'netherite'] },
        { bee: 'dubnium', tier: 'UEV', parents: ['berkelium', 'netherite'] },
        { bee: 'einsteinium', tier: 'UEV', parents: ['californium', 'radioactive'] },
        { bee: 'fermium', tier: 'UEV', parents: ['curium', 'radioactive'] },
        { bee: 'hassium', tier: 'UEV', parents: ['erbium', 'netherite'] },
        { bee: 'lawrencium', tier: 'UEV', parents: ['francium', 'radioactive'] },
        { bee: 'meitnerium', tier: 'UEV', parents: ['holmium', 'netherite'] },
        { bee: 'mendelevium', tier: 'UEV', parents: ['neptunium', 'radioactive'] },
        { bee: 'nobelium', tier: 'UEV', parents: ['technetium', 'radioactive'] },
        { bee: 'oganesson', tier: 'UEV', parents: ['thulium', 'netherite'] },
        { bee: 'roentgenium', tier: 'UEV', parents: ['ytterbium', 'netherite'] },
        { bee: 'rutherfordium', tier: 'UEV', parents: ['californium', 'netherite'] },
        { bee: 'seaborgium', tier: 'UEV', parents: ['curium', 'netherite'] },
        { bee: 'tennessine', tier: 'UEV', parents: ['francium', 'netherite'] },
        { bee: 'copernicium', tier: 'UIV', parents: ['bohrium', 'netherite'] },
        { bee: 'nihonium', tier: 'UXV', parents: ['copernicium', 'netherite'] },
        { bee: 'flerovium', tier: 'OpV', parents: ['nihonium', 'netherite'] },
        { bee: 'infinite', tier: 'OpV', parents: ['moscovium', 'netherite'] },
        { bee: 'livermorium', tier: 'OpV', parents: ['moscovium', 'netherite'] },
        { bee: 'moscovium', tier: 'OpV', parents: ['flerovium', 'netherite'] }
]

const cageTiers = ['MV', 'HV', 'EV', 'IV', 'LuV', 'ZPM', 'UV', 'UHV', 'UEV', 'UIV', 'UXV', 'OpV', 'MAX']
const cageTierColours = ['§b', '§6', '§5', '§9', '§d', '§c', '§3', '§4', '§2', '§a', '§e', '§1', '§f']
const cageRainbow = ['§c', '§6', '§e', '§a', '§b', '§d']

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

JEIEvents.subtypes(allthemods => {
    allthemods.useNBTKey('productivebees:bee_cage', 'type')
})

JEIEvents.addItems(allthemods => {
    cageBees.forEach(entry => {
        const name = cageTitle(entry.bee) + ' Bee'
        allthemods.add(Item.of('productivebees:bee_cage', '{entity:"productivebees:configurable_bee",type:"productivebees:' + entry.bee + '",name:"' + name + '"}'))
    })
})

ItemEvents.tooltip(event => {
    event.addAdvanced('productivebees:bee_cage', (item, advanced, text) => {
        const nbt = item.nbt
        if (nbt == null || !nbt.contains('type')) return
        const id = String(nbt.getString('type')).replace('productivebees:', '')
        const entry = cageBeeInfo[id]
        if (!entry) return
        text.add(Text.of('§8§m                    '))
        text.add(Text.of('§7Hatchery Tier: ' + cageTierLabel(entry.tier)))
        text.add(Text.of('§7Parents: ' + cageParentLabel(entry.parents[0]) + ' §8+ ' + cageParentLabel(entry.parents[1])))
    })
})
