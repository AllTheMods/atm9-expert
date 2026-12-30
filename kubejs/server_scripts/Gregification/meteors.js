const METEOR_TOTAL_WEIGHT = 800;
const METEOR_CORE_RADIUS = 3;

const METEOR_SCALE = {
    1: { radius: 10, explosion: 12, syphon: 1000000 },
    2: { radius: 9, explosion: 11, syphon: 2000000 },
    3: { radius: 8, explosion: 10, syphon: 4000000 },
    4: { radius: 7, explosion: 9, syphon: 8000000 },
    5: { radius: 6, explosion: 8, syphon: 12000000 },
    6: { radius: 5, explosion: 7, syphon: 16000000 }
};

const METEOR_FAMILIES = [
    { id: 'v_apatite_vein', name: 'Apatite Vein', home: 'overworld', tier: 1, core: 'gtceu:apatite_ore', filler: 'minecraft:stone' },
    { id: 'v_cassiterite_vein', name: 'Cassiterite Vein', home: 'overworld', tier: 1, core: 'gtceu:cassiterite_ore', filler: 'minecraft:stone' },
    { id: 'v_coal_vein', name: 'Coal Vein', home: 'overworld', tier: 1, core: 'gtceu:coal_ore', filler: 'minecraft:stone' },
    { id: 'v_copper_tin_vein', name: 'Copper Tin Vein', home: 'overworld', tier: 1, core: 'gtceu:chalcopyrite_ore', filler: 'minecraft:stone' },
    { id: 'v_copper_vein', name: 'Copper Vein', home: 'overworld', tier: 1, core: 'gtceu:copper_ore', filler: 'minecraft:stone' },
    { id: 'v_diamond_vein', name: 'Diamond Vein', home: 'overworld', tier: 1, core: 'gtceu:graphite_ore', filler: 'minecraft:stone' },
    { id: 'v_galena_vein', name: 'Galena Vein', home: 'overworld', tier: 1, core: 'gtceu:galena_ore', filler: 'minecraft:stone' },
    { id: 'v_garnet_tin_vein', name: 'Garnet Tin Vein', home: 'overworld', tier: 1, core: 'gtceu:cassiterite_sand_ore', filler: 'minecraft:stone' },
    { id: 'v_garnet_vein', name: 'Garnet Vein', home: 'overworld', tier: 1, core: 'gtceu:red_garnet_ore', filler: 'minecraft:stone' },
    { id: 'v_iron_vein', name: 'Iron Vein', home: 'overworld', tier: 1, core: 'gtceu:hematite_ore', filler: 'minecraft:stone' },
    { id: 'v_lapis_vein', name: 'Lapis Vein', home: 'overworld', tier: 1, core: 'gtceu:sodalite_ore', filler: 'minecraft:stone' },
    { id: 'v_lubricant_vein', name: 'Lubricant Vein', home: 'overworld', tier: 1, core: 'gtceu:soapstone_ore', filler: 'minecraft:stone' },
    { id: 'v_magnetite_vein_ow', name: 'Magnetite Vein Ow', home: 'overworld', tier: 1, core: 'gtceu:magnetite_ore', filler: 'minecraft:stone' },
    { id: 'v_manganese_vein_ow', name: 'Manganese Vein Ow', home: 'overworld', tier: 1, core: 'gtceu:pyrolusite_ore', filler: 'minecraft:stone' },
    { id: 'v_mica_vein', name: 'Mica Vein', home: 'overworld', tier: 1, core: 'gtceu:mica_ore', filler: 'minecraft:stone' },
    { id: 'v_mineral_sand_vein', name: 'Mineral Sand Vein', home: 'overworld', tier: 1, core: 'gtceu:gypsum_ore', filler: 'minecraft:stone' },
    { id: 'v_nickel_vein', name: 'Nickel Vein', home: 'overworld', tier: 1, core: 'gtceu:nickel_ore', filler: 'minecraft:stone' },
    { id: 'v_oilsands_vein', name: 'Oilsands Vein', home: 'overworld', tier: 1, core: 'gtceu:oilsands_ore', filler: 'minecraft:stone' },
    { id: 'v_olivine_vein', name: 'Olivine Vein', home: 'overworld', tier: 1, core: 'gtceu:olivine_ore', filler: 'minecraft:stone' },
    { id: 'v_ow_mystical', name: 'Mystical Essence', home: 'overworld', tier: 1, core: 'mysticalagriculture:inferium_ore', filler: 'minecraft:stone' },
    { id: 'v_ow_niter_sulfur_uranium', name: 'Niter Sulfur Uranium', home: 'overworld', tier: 1, core: 'thermal:niter_ore', filler: 'minecraft:stone' },
    { id: 'v_redstone_vein_ow', name: 'Redstone Vein Ow', home: 'overworld', tier: 1, core: 'gtceu:ruby_ore', filler: 'minecraft:stone' },
    { id: 'v_salts_vein', name: 'Salts Vein', home: 'overworld', tier: 1, core: 'gtceu:lepidolite_ore', filler: 'minecraft:stone' },
    { id: 'v_sapphire_vein', name: 'Sapphire Vein', home: 'overworld', tier: 1, core: 'gtceu:sapphire_ore', filler: 'minecraft:stone' },
    { id: 'v_beryllium_vein', name: 'Beryllium Vein', home: 'nether', tier: 2, core: 'gtceu:netherrack_beryllium_ore', filler: 'minecraft:netherrack' },
    { id: 'v_certus_quartz', name: 'Certus Quartz', home: 'nether', tier: 2, core: 'gtceu:netherrack_barite_ore', filler: 'minecraft:netherrack' },
    { id: 'v_molybdenum_vein', name: 'Molybdenum Vein', home: 'nether', tier: 2, core: 'gtceu:netherrack_molybdenum_ore', filler: 'minecraft:netherrack' },
    { id: 'v_monazite_vein', name: 'Monazite Vein', home: 'nether', tier: 2, core: 'gtceu:netherrack_neodymium_ore', filler: 'minecraft:netherrack' },
    { id: 'v_nether_quartz_vein', name: 'Nether Quartz Vein', home: 'nether', tier: 2, core: 'gtceu:netherrack_nether_quartz_ore', filler: 'minecraft:netherrack' },
    { id: 'v_nether_soulium_crimson', name: 'Soulium Crimson Iron', home: 'nether', tier: 2, core: 'mysticalagriculture:soulium_ore', filler: 'minecraft:netherrack' },
    { id: 'v_redstone_vein', name: 'Redstone Vein', home: 'nether', tier: 2, core: 'gtceu:netherrack_redstone_ore', filler: 'minecraft:netherrack' },
    { id: 'v_saltpeter_vein', name: 'Saltpeter Vein', home: 'nether', tier: 2, core: 'gtceu:netherrack_alunite_ore', filler: 'minecraft:netherrack' },
    { id: 'v_sulfur_vein', name: 'Sulfur Vein', home: 'nether', tier: 2, core: 'gtceu:netherrack_sphalerite_ore', filler: 'minecraft:netherrack' },
    { id: 'v_tetrahedrite_vein', name: 'Tetrahedrite Vein', home: 'nether', tier: 2, core: 'gtceu:netherrack_tetrahedrite_ore', filler: 'minecraft:netherrack' },
    { id: 'v_topaz_vein', name: 'Topaz Vein', home: 'nether', tier: 2, core: 'gtceu:netherrack_topaz_ore', filler: 'minecraft:netherrack' },
    { id: 'v_bauxite_vein_end', name: 'Bauxite Vein End', home: 'end', tier: 3, core: 'gtceu:endstone_aluminium_ore', filler: 'minecraft:end_stone' },
    { id: 'v_end_bastnasite_monazite', name: 'Bastnasite Monazite', home: 'end', tier: 4, core: 'gtceu:endstone_bastnasite_ore', filler: 'minecraft:end_stone' },
    { id: 'v_end_draconium_azure', name: 'Draconium Azure Silver', home: 'end', tier: 4, core: 'draconicevolution:end_draconium_ore', filler: 'minecraft:end_stone' },
    { id: 'v_magnetite_vein_end', name: 'Magnetite Vein End', home: 'end', tier: 3, core: 'gtceu:endstone_chromite_ore', filler: 'minecraft:end_stone' },
    { id: 'v_naquadah_vein', name: 'Naquadah Vein', home: 'end', tier: 3, core: 'gtceu:endstone_naquadah_ore', filler: 'minecraft:end_stone' },
    { id: 'v_pitchblende_vein_end', name: 'Pitchblende Vein End', home: 'end', tier: 3, core: 'gtceu:endstone_pitchblende_ore', filler: 'minecraft:end_stone' },
    { id: 'v_scheelite_vein', name: 'Scheelite Vein', home: 'end', tier: 3, core: 'gtceu:endstone_scheelite_ore', filler: 'minecraft:end_stone' },
    { id: 'v_sheldonite_vein', name: 'Sheldonite Vein', home: 'end', tier: 3, core: 'gtceu:endstone_palladium_ore', filler: 'minecraft:end_stone' },
    { id: 'v_mining_dolomite_fluorite', name: 'Mining Dolomite Fluorite', home: 'mining', tier: 1, core: 'gtceu:dolomite_ore', filler: 'allthemodium:ancient_stone' },
    { id: 'v_mining_trona', name: 'Mining Trona', home: 'mining', tier: 1, core: 'gtceu:trona_ore', filler: 'allthemodium:ancient_stone' },
    { id: 'v_mining_magical', name: 'Mining Magical', home: 'mining', tier: 4, core: 'irons_spellbooks:mithril_ore', filler: 'allthemodium:ancient_stone' },
    { id: 'p_moon_antimony', name: 'Moon antimony meteor', home: 'moon', tier: 4, core: 'gtceu:moon_ullmannite_ore', filler: 'ad_astra:moon_stone' },
    { id: 'p_moon_bismuth', name: 'Moon bismuth meteor', home: 'moon', tier: 4, core: 'gtceu:moon_bismite_ore', filler: 'ad_astra:moon_stone' },
    { id: 'p_moon_desh', name: 'Moon desh radiothoric cheese meteor', home: 'moon', tier: 4, core: 'ad_astra:moon_desh_ore', filler: 'ad_astra:moon_stone' },
    { id: 'p_moon_gallium', name: 'Moon gallium cryolite meteor', home: 'moon', tier: 4, core: 'gtceu:moon_cryolite_ore', filler: 'ad_astra:moon_stone' },
    { id: 'p_moon_lore', name: 'Moon terraria coagulite hellish meteor', home: 'moon', tier: 4, core: 'gtceu:moon_terraria_ore', filler: 'ad_astra:moon_stone' },
    { id: 'p_moon_niobium', name: 'Moon niobium tantalum meteor', home: 'moon', tier: 4, core: 'gtceu:moon_columbite_tantalite_ore', filler: 'ad_astra:moon_stone' },
    { id: 'p_moon_selenium', name: 'Moon selenium meteor', home: 'moon', tier: 4, core: 'gtceu:moon_clausthalite_ore', filler: 'ad_astra:moon_stone' },
    { id: 'p_moon_thorium', name: 'Moon thorium meteor', home: 'moon', tier: 4, core: 'gtceu:moon_thorianite_ore', filler: 'ad_astra:moon_stone' },
    { id: 'p_moon_zirconium', name: 'Moon zirconium hafnium meteor', home: 'moon', tier: 4, core: 'gtceu:moon_baddeleyite_ore', filler: 'ad_astra:moon_stone' },
    { id: 'p_mars_alloy', name: 'Mars drenched fireite swift meteor', home: 'mars', tier: 4, core: 'gtceu:mars_fireite_ore', filler: 'ad_astra:mars_stone' },
    { id: 'p_mars_cerium', name: 'Mars cerium lanthanum rare earth meteor', home: 'mars', tier: 4, core: 'gtceu:mars_cerite_ore', filler: 'ad_astra:mars_stone' },
    { id: 'p_mars_exotic', name: 'Mars ostrum adamantite meteor', home: 'mars', tier: 4, core: 'ad_astra:mars_ostrum_ore', filler: 'ad_astra:mars_stone' },
    { id: 'p_mars_indium', name: 'Mars indium meteor', home: 'mars', tier: 4, core: 'gtceu:mars_indite_ore', filler: 'ad_astra:mars_stone' },
    { id: 'p_mars_rhenium', name: 'Mars rhenium meteor', home: 'mars', tier: 4, core: 'gtceu:mars_rhenite_ore', filler: 'ad_astra:mars_stone' },
    { id: 'p_mars_scandium', name: 'Mars scandium meteor', home: 'mars', tier: 4, core: 'gtceu:mars_thortveitite_ore', filler: 'ad_astra:mars_stone' },
    { id: 'p_mars_yttrium', name: 'Mars yttrium rare earth meteor', home: 'mars', tier: 4, core: 'gtceu:mars_fergusonite_ore', filler: 'ad_astra:mars_stone' },
    { id: 'p_mercury_iodine', name: 'Mercury iodine meteor', home: 'mercury', tier: 5, core: 'gtceu:mercury_caliche_ore', filler: 'ad_astra:mercury_stone' },
    { id: 'p_mercury_strontium', name: 'Mercury strontium meteor', home: 'mercury', tier: 5, core: 'gtceu:mercury_strontianite_ore', filler: 'ad_astra:mercury_stone' },
    { id: 'p_mercury_thallium', name: 'Mercury thallium meteor', home: 'mercury', tier: 5, core: 'gtceu:mercury_lorandite_ore', filler: 'ad_astra:mercury_stone' },
    { id: 'p_venus_germanium', name: 'Venus germanium meteor', home: 'venus', tier: 6, core: 'gtceu:venus_argyrodite_ore', filler: 'ad_astra:venus_stone' },
    { id: 'p_venus_ruthenium', name: 'Venus calorite ruthenium meteor', home: 'venus', tier: 6, core: 'ad_astra:venus_calorite_ore', filler: 'ad_astra:venus_stone' },
    { id: 'p_venus_tellurium', name: 'Venus tellurium meteor', home: 'venus', tier: 6, core: 'gtceu:venus_calaverite_ore', filler: 'ad_astra:venus_stone' },
    { id: 'p_glacio_1', name: 'Glacio meteor 1', home: 'glacio', tier: 6, core: 'gtceu:bedrockium_ore', filler: 'ad_astra:glacio_stone' },
    { id: 'p_glacio_2', name: 'Glacio meteor 2', home: 'glacio', tier: 6, core: 'gtceu:glacio_chaotic_ore', filler: 'ad_astra:glacio_stone' },
    { id: 'p_glacio_3', name: 'Glacio meteor 3', home: 'glacio', tier: 6, core: 'gtceu:glacio_rhodizite_ore', filler: 'ad_astra:glacio_stone' },
    { id: 'p_meteor', name: 'ATM meteor catalyst', home: 'meteor', tier: 5, core: 'allthemodium:allthemodium_ore', filler: 'allthemodium:ancient_stone' }
];


const CATALYST_CIRCUITS = [
    '#gtceu:circuits/hv',
    '#gtceu:circuits/ev',
    '#gtceu:circuits/iv',
    '#gtceu:circuits/luv',
    '#gtceu:circuits/zpm',
    '#gtceu:circuits/uv'
];


const CATALYST_ENCODING = [
    { family: 'v_apatite_vein', tier: 1, inputs: ['4x #forge:storage_blocks/apatite'] },
    { family: 'v_cassiterite_vein', tier: 1, inputs: ['4x #forge:storage_blocks/raw_cassiterite'] },
    { family: 'v_coal_vein', tier: 1, inputs: ['4x allthecompressed:coal_block_2x'] },
    { family: 'v_copper_tin_vein', tier: 1, inputs: ['4x allthecompressed:bronze_block_2x'] },
    { family: 'v_copper_vein', tier: 1, inputs: ['4x allthecompressed:copper_block_2x'] },
    { family: 'v_diamond_vein', tier: 1, inputs: ['4x allthecompressed:diamond_block_3x'] },
    { family: 'v_galena_vein', tier: 1, inputs: ['4x #forge:storage_blocks/raw_galena'] },
    { family: 'v_garnet_tin_vein', tier: 1, inputs: ['4x allthecompressed:platinum_block_2x'] },
    { family: 'v_garnet_vein', tier: 1, inputs: ['4x #forge:storage_blocks/yellow_garnet'] },
    { family: 'v_iron_vein', tier: 1, inputs: ['4x allthecompressed:iron_block_2x'] },
    { family: 'v_lapis_vein', tier: 1, inputs: ['4x allthecompressed:lapis_block_2x'] },
    { family: 'v_lubricant_vein', tier: 1, inputs: ['4x #forge:storage_blocks/raw_soapstone'] },
    { family: 'v_magnetite_vein_ow', tier: 1, inputs: ['4x #forge:storage_blocks/raw_magnetite'] },
    { family: 'v_manganese_vein_ow', tier: 1, inputs: ['4x #forge:storage_blocks/raw_pyrolusite'] },
    { family: 'v_mica_vein', tier: 1, inputs: ['4x #forge:storage_blocks/raw_mica'] },
    { family: 'v_mineral_sand_vein', tier: 1, inputs: ['4x #forge:storage_blocks/raw_gypsum'] },
    { family: 'v_nickel_vein', tier: 1, inputs: ['4x #forge:storage_blocks/raw_nickel'] },
    { family: 'v_oilsands_vein', tier: 1, inputs: ['4x #forge:storage_blocks/raw_oilsands'] },
    { family: 'v_olivine_vein', tier: 1, inputs: ['4x #forge:storage_blocks/olivine'] },
    { family: 'v_ow_mystical', tier: 1, inputs: ['4x mysticalagriculture:prudentium_block'] },
    { family: 'v_ow_niter_sulfur_uranium', tier: 1, inputs: ['4x allthecompressed:uranium_block_2x'] },
    { family: 'v_redstone_vein_ow', tier: 1, inputs: ['4x allthecompressed:redstone_block_2x'] },
    { family: 'v_salts_vein', tier: 1, inputs: ['4x #forge:storage_blocks/raw_lepidolite'] },
    { family: 'v_sapphire_vein', tier: 1, inputs: ['4x #forge:storage_blocks/sapphire'] },
    { family: 'v_beryllium_vein', tier: 2, inputs: ['4x #forge:storage_blocks/raw_beryllium'] },
    { family: 'v_certus_quartz', tier: 2, inputs: ['4x #forge:storage_blocks/certus_quartz'] },
    { family: 'v_molybdenum_vein', tier: 2, inputs: ['4x #forge:storage_blocks/raw_molybdenum'] },
    { family: 'v_monazite_vein', tier: 2, inputs: ['4x #forge:storage_blocks/raw_neodymium'] },
    { family: 'v_nether_quartz_vein', tier: 2, inputs: ['4x allthecompressed:quartz_block_2x'] },
    { family: 'v_nether_soulium_crimson', tier: 2, inputs: ['4x mysticalagriculture:soulium_ingot_block'] },
    { family: 'v_redstone_vein', tier: 2, inputs: ['4x allthecompressed:redstone_block_3x'] },
    { family: 'v_saltpeter_vein', tier: 2, inputs: ['4x #forge:storage_blocks/raw_alunite'] },
    { family: 'v_sulfur_vein', tier: 2, inputs: ['4x #forge:storage_blocks/raw_sphalerite'] },
    { family: 'v_tetrahedrite_vein', tier: 2, inputs: ['4x #forge:storage_blocks/raw_tetrahedrite'] },
    { family: 'v_topaz_vein', tier: 2, inputs: ['4x #forge:storage_blocks/topaz'] },
    { family: 'v_bauxite_vein_end', tier: 3, inputs: ['4x #forge:storage_blocks/raw_aluminium'] },
    { family: 'v_end_bastnasite_monazite', tier: 4, inputs: ['4x gtceu:gadolinium_casing'] },
    { family: 'v_end_draconium_azure', tier: 4, inputs: ['4x gtceu:draconium_casing'] },
    { family: 'v_magnetite_vein_end', tier: 3, inputs: ['4x #forge:storage_blocks/raw_chromite'] },
    { family: 'v_naquadah_vein', tier: 3, inputs: ['4x #forge:storage_blocks/naquadah'] },
    { family: 'v_pitchblende_vein_end', tier: 3, inputs: ['4x #forge:storage_blocks/raw_pitchblende'] },
    { family: 'v_scheelite_vein', tier: 3, inputs: ['4x #forge:storage_blocks/raw_scheelite'] },
    { family: 'v_sheldonite_vein', tier: 3, inputs: ['4x #forge:storage_blocks/raw_cooperite'] },
    { family: 'v_mining_dolomite_fluorite', tier: 1, inputs: ['4x #forge:storage_blocks/raw_dolomite'] },
    { family: 'v_mining_trona', tier: 1, inputs: ['4x #forge:storage_blocks/raw_trona'] },
    { family: 'v_mining_magical', tier: 4, inputs: ['4x allthecompressed:netherite_block_2x'] },
    { family: 'p_moon_antimony', tier: 4, inputs: ['4x #forge:storage_blocks/antimony'] },
    { family: 'p_moon_bismuth', tier: 4, inputs: ['4x #forge:storage_blocks/bismuth'] },
    { family: 'p_moon_desh', tier: 4, inputs: ['4x #forge:storage_blocks/raw_desh'] },
    { family: 'p_moon_gallium', tier: 4, inputs: ['4x #forge:storage_blocks/gallium'] },
    { family: 'p_moon_lore', tier: 4, inputs: ['4x #forge:storage_blocks/raw_coagulite'] },
    { family: 'p_moon_niobium', tier: 4, inputs: ['4x #forge:storage_blocks/niobium'] },
    { family: 'p_moon_selenium', tier: 4, inputs: ['4x #forge:storage_blocks/selenium'] },
    { family: 'p_moon_thorium', tier: 4, inputs: ['4x #forge:storage_blocks/thorium'] },
    { family: 'p_moon_zirconium', tier: 4, inputs: ['4x #forge:storage_blocks/zirconium'] },
    { family: 'p_mars_alloy', tier: 4, inputs: ['4x elementalcraft:fireite_block'] },
    { family: 'p_mars_cerium', tier: 4, inputs: ['4x #forge:storage_blocks/raw_cerite'] },
    { family: 'p_mars_exotic', tier: 4, inputs: ['4x #forge:storage_blocks/raw_ostrum'] },
    { family: 'p_mars_indium', tier: 4, inputs: ['4x #forge:storage_blocks/raw_roquesite'] },
    { family: 'p_mars_rhenium', tier: 4, inputs: ['8x #forge:storage_blocks/rhenium'] },
    { family: 'p_mars_scandium', tier: 4, inputs: ['8x #forge:storage_blocks/scandium'] },
    { family: 'p_mars_yttrium', tier: 4, inputs: ['4x #forge:storage_blocks/raw_fergusonite'] },
    { family: 'p_mercury_iodine', tier: 5, inputs: ['32x #forge:dusts/iodine'] },
    { family: 'p_mercury_strontium', tier: 5, inputs: ['4x #forge:storage_blocks/raw_strontianite'] },
    { family: 'p_mercury_thallium', tier: 5, inputs: ['8x #forge:storage_blocks/thallium'] },
    { family: 'p_venus_germanium', tier: 6, inputs: ['8x #forge:storage_blocks/germanium'] },
    { family: 'p_venus_ruthenium', tier: 6, inputs: ['4x #forge:storage_blocks/raw_calorite'] },
    { family: 'p_venus_tellurium', tier: 6, inputs: ['8x #forge:storage_blocks/tellurium'] },
    { family: 'p_glacio_1', tier: 6, inputs: ['8x #forge:storage_blocks/raw_trinium'] },
    { family: 'p_glacio_2', tier: 6, inputs: ['8x #forge:storage_blocks/raw_etrium', '4x draconicevolution:chaos_shard'] },
    { family: 'p_glacio_3', tier: 6, inputs: ['8x #forge:storage_blocks/raw_rubicline'] },
    { family: 'p_meteor', tier: 5, inputs: ['4x #forge:storage_blocks/atm_trio'] }
];

global.meteorFamilies = METEOR_FAMILIES;
global.catalystEncoding = CATALYST_ENCODING;

const meteorOreBlock = (row, fam) => {
    if (row.ore) return row.ore;
    if (fam.home === 'meteor') return 'allthemodium:' + row.n + '_ore';
    const place = (fam.home === 'mining') ? row.dim : fam.home;
    if (place === 'nether') return 'gtceu:netherrack_' + row.n + '_ore';
    if (place === 'end') return 'gtceu:endstone_' + row.n + '_ore';
    if (place === 'moon' || place === 'mars' || place === 'mercury' || place === 'venus' || place === 'glacio') {
        const planetOre = 'gtceu:' + place + '_' + row.n + '_ore';
        return Item.exists(planetOre) ? planetOre : 'gtceu:' + row.n + '_ore';
    }
    return 'gtceu:' + row.n + '_ore';
};

ServerEvents.highPriorityData(event => {
    const rows = global.oreRows;
    if (!rows) {
        console.error('[meteors] global.oreRows missing, no meteors generated');
        return;
    }
    METEOR_FAMILIES.forEach(fam => {
        const members = rows.filter(r => r.fam === fam.id);
        if (members.length === 0) {
            console.warn('[meteors] family has no ores: ' + fam.id);
            return;
        }
        const sc = METEOR_SCALE[fam.tier];
        const base = Math.floor(METEOR_TOTAL_WEIGHT / members.length);
        const extra = METEOR_TOTAL_WEIGHT - base * members.length;
        const weightMap = members.map((r, i) => {
            return { block: meteorOreBlock(r, fam), weight: base + (i < extra ? 1 : 0) };
        });
        event.addJson('bloodmagic:recipes/meteor/' + fam.id, JsonIO.toObject({
            type: 'bloodmagic:meteor',
            explosion: sc.explosion,
            input: { type: 'forge:nbt', item: 'gtceu:meteor_catalyst', nbt: { family: fam.id } },
            layers: [
                { additionalWeight: 0, fill: { block: fam.core }, minWeight: 0, radius: METEOR_CORE_RADIUS },
                { additionalWeight: 0, fill: { block: fam.filler }, minWeight: 1000, radius: sc.radius, weightMap: weightMap }
            ],
            syphon: sc.syphon
        }));
    });
});

const CATALYST_CIRCUIT_COUNT = [2, 2, 4, 4, 8, 8];

ServerEvents.recipes(allthemods => {
    const catalystEncodeDuration = 400;
    const catalystEncodeEut = { 1: HV, 2: EV, 3: IV, 4: LuV, 5: ZPM, 6: UV };

    const groupIndex = {};
    const counters = {};
    global.catalystEncoding.forEach(c => {
        const key = c.tier + '|' + c.inputs.join('|');
        counters[key] = (counters[key] || 0) + 1;
        groupIndex[c.family] = counters[key];
    });

    global.catalystEncoding.forEach(c => {
        const inputs = [CATALYST_CIRCUIT_COUNT[c.tier - 1] + 'x ' + CATALYST_CIRCUITS[c.tier - 1]].concat(c.inputs);
        allthemods.recipes.gtceu['destination_encoder_t' + c.tier]('gregification:catalyst/encode/' + c.family)
            .itemInputs(inputs)
            .circuit(groupIndex[c.family])
            .itemOutputs(Item.of('gtceu:meteor_catalyst', { family: c.family }).strongNBT())
            .duration(catalystEncodeDuration)
            .EUt(catalystEncodeEut[c.tier]);
    });
});