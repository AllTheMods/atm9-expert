// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

// Unified ore database: one row per ore, drives BOTH the Industrial Foregoing laser drill and the Occultism miners.
// Default laser/miner recipes are disabled with the no-op override zips, so only rows here exist in-game.
//
// Row fields:
//   n      ore name (GT/forge name)           t     tier (1 overworld, 2 nether, 3 end, 4 moon ... 8 glacio)
//   dim    laser dimension zone               lens  lens family number (laser_lens<N>), shared inside a dimension
//   y      laser sweet-spot depth, 0-120      miner foliot | djinni | afrit | marid | eldritch
//   mw     miner weight (default 100)         lw    laser sweet-spot weight (default 3)
//   ore / raw / item   optional explicit item ids, tried before the automatic lookup
//
// Laser: every ore gets a sweet-spot band (high weight) plus a full-range background (weight 1), so the pool
// is never empty and lenses (+catalystModifier weight each) decide what you get.

const ORES = [
    // ---- overworld ----
    { n: 'goethite', fam: 'v_iron_vein', t: 1, dim: 'overworld', lens: 0, y: [43, 60], miner: 'foliot' },
    { n: 'hematite', fam: 'v_iron_vein', t: 1, dim: 'overworld', lens: 0, y: [26, 43], miner: 'foliot' },
    { n: 'iron', fam: 'v_copper_vein', t: 1, dim: 'overworld', lens: 0, y: [0, 17], miner: 'foliot' },
    { n: 'yellow_limonite', fam: 'v_iron_vein', t: 1, dim: 'overworld', lens: 0, y: [34, 52], miner: 'foliot' },
    { n: 'magnetite', fam: 'v_magnetite_vein_ow', t: 1, dim: 'overworld', lens: 0, y: [8, 26], miner: 'foliot' },
    { n: 'vanadium_magnetite', fam: 'v_magnetite_vein_ow', t: 1, dim: 'overworld', lens: 0, y: [17, 34], miner: 'foliot' },
    { n: 'cassiterite', fam: 'v_cassiterite_vein', t: 1, dim: 'overworld', lens: 1, y: [20, 33], miner: 'foliot' },
    { n: 'cassiterite_sand', fam: 'v_garnet_tin_vein', t: 1, dim: 'overworld', lens: 1, y: [27, 40], miner: 'foliot' },
    { n: 'chalcopyrite', fam: 'v_copper_tin_vein', t: 1, dim: 'overworld', lens: 1, y: [7, 20], miner: 'foliot' },
    { n: 'copper', fam: 'v_copper_vein', t: 1, dim: 'overworld', lens: 1, y: [0, 13], miner: 'foliot' },
    { n: 'galena', fam: 'v_galena_vein', t: 1, dim: 'overworld', lens: 1, y: [47, 60], miner: 'foliot' },
    { n: 'lead', fam: 'v_galena_vein', t: 1, dim: 'overworld', lens: 1, y: [40, 53], miner: 'foliot' },
    { n: 'malachite', fam: 'v_iron_vein', t: 1, dim: 'overworld', lens: 1, y: [13, 27], miner: 'foliot' },
    { n: 'tin', fam: 'v_cassiterite_vein', t: 1, dim: 'overworld', lens: 1, y: [33, 47], miner: 'foliot' },
    { n: 'gold', fam: 'v_magnetite_vein_ow', t: 1, dim: 'overworld', lens: 2, y: [0, 40], miner: 'foliot' },
    { n: 'silver', fam: 'v_galena_vein', t: 1, dim: 'overworld', lens: 2, y: [20, 60], miner: 'foliot' },
    { n: 'cobaltite', fam: 'v_nickel_vein', t: 1, dim: 'overworld', lens: 3, y: [36, 60], miner: 'foliot' },
    { n: 'garnierite', fam: 'v_nickel_vein', t: 1, dim: 'overworld', lens: 3, y: [24, 48], miner: 'foliot' },
    { n: 'nickel', fam: 'v_nickel_vein', t: 1, dim: 'overworld', lens: 3, y: [0, 24], miner: 'foliot' },
    { n: 'pentlandite', fam: 'v_lubricant_vein', t: 1, dim: 'overworld', lens: 3, y: [12, 36], miner: 'foliot' },
    { n: 'amethyst', fam: 'v_garnet_vein', t: 1, dim: 'overworld', lens: 4, y: [40, 60], miner: 'foliot' },
    { n: 'green_sapphire', fam: 'v_sapphire_vein', t: 1, dim: 'overworld', lens: 4, y: [20, 40], miner: 'foliot' },
    { n: 'opal', fam: 'v_garnet_vein', t: 1, dim: 'overworld', lens: 4, y: [30, 50], miner: 'foliot' },
    { n: 'ruby', fam: 'v_redstone_vein_ow', t: 1, dim: 'overworld', lens: 4, y: [0, 20], miner: 'foliot' },
    { n: 'sapphire', fam: 'v_sapphire_vein', t: 1, dim: 'overworld', lens: 4, y: [10, 30], miner: 'foliot' },
    { n: 'almandine', fam: 'v_sapphire_vein', t: 1, dim: 'overworld', lens: 5, y: [0, 15], miner: 'foliot' },
    { n: 'red_garnet', fam: 'v_garnet_vein', t: 1, dim: 'overworld', lens: 5, y: [30, 45], miner: 'foliot' },
    { n: 'garnet_sand', fam: 'v_garnet_tin_vein', t: 1, dim: 'overworld', lens: 5, y: [45, 60], miner: 'foliot' },
    { n: 'yellow_garnet', fam: 'v_garnet_vein', t: 1, dim: 'overworld', lens: 5, y: [38, 53], miner: 'foliot' },
    { n: 'grossular', fam: 'v_manganese_vein_ow', t: 1, dim: 'overworld', lens: 5, y: [8, 23], miner: 'foliot' },
    { n: 'pyrope', fam: 'v_sapphire_vein', t: 1, dim: 'overworld', lens: 5, y: [15, 30], miner: 'foliot' },
    { n: 'spessartine', fam: 'v_manganese_vein_ow', t: 1, dim: 'overworld', lens: 5, y: [23, 38], miner: 'foliot' },
    { n: 'basaltic_mineral_sand', fam: 'v_mineral_sand_vein', t: 1, dim: 'overworld', lens: 6, y: [0, 17], miner: 'foliot' },
    { n: 'bentonite', fam: 'v_olivine_vein', t: 1, dim: 'overworld', lens: 6, y: [43, 60], miner: 'foliot' },
    { n: 'diatomite', fam: 'v_garnet_tin_vein', t: 1, dim: 'overworld', lens: 6, y: [26, 43], miner: 'foliot' },
    { n: 'fullers_earth', fam: 'v_mineral_sand_vein', t: 1, dim: 'overworld', lens: 6, y: [34, 52], miner: 'foliot' },
    { n: 'glauconite_sand', fam: 'v_lubricant_vein', t: 1, dim: 'overworld', lens: 6, y: [17, 34], miner: 'foliot' },
    { n: 'granitic_mineral_sand', fam: 'v_mineral_sand_vein', t: 1, dim: 'overworld', lens: 6, y: [8, 26], miner: 'foliot' },
    { n: 'asbestos', fam: 'v_garnet_tin_vein', t: 1, dim: 'overworld', lens: 7, y: [30, 42], miner: 'foliot' },
    { n: 'kyanite', fam: 'v_mica_vein', t: 1, dim: 'overworld', lens: 7, y: [18, 30], miner: 'foliot' },
    { n: 'lepidolite', fam: 'v_salts_vein', t: 1, dim: 'overworld', lens: 7, y: [36, 48], miner: 'foliot' },
    { n: 'mica', fam: 'v_mica_vein', t: 1, dim: 'overworld', lens: 7, y: [0, 12], miner: 'foliot' },
    { n: 'pollucite', fam: 'v_mica_vein', t: 1, dim: 'overworld', lens: 7, y: [48, 60], miner: 'foliot' },
    { n: 'soapstone', fam: 'v_lubricant_vein', t: 1, dim: 'overworld', lens: 7, y: [12, 24], miner: 'foliot' },
    { n: 'spodumene', fam: 'v_salts_vein', t: 1, dim: 'overworld', lens: 7, y: [42, 54], miner: 'foliot' },
    { n: 'talc', fam: 'v_lubricant_vein', t: 1, dim: 'overworld', lens: 7, y: [6, 18], miner: 'foliot' },
    { n: 'zeolite', fam: 'v_copper_tin_vein', t: 1, dim: 'overworld', lens: 7, y: [24, 36], miner: 'foliot' },
    { n: 'apatite', fam: 'v_apatite_vein', t: 1, dim: 'overworld', lens: 8, y: [33, 47], miner: 'foliot' },
    { n: 'calcite', fam: 'v_lapis_vein', t: 1, dim: 'overworld', lens: 8, y: [20, 33], miner: 'foliot' },
    { n: 'gypsum', fam: 'v_mineral_sand_vein', t: 1, dim: 'overworld', lens: 8, y: [13, 27], miner: 'foliot' },
    { n: 'lazurite', fam: 'v_lapis_vein', t: 1, dim: 'overworld', lens: 8, y: [40, 53], miner: 'foliot' },
    { n: 'rock_salt', fam: 'v_salts_vein', t: 1, dim: 'overworld', lens: 8, y: [7, 20], miner: 'foliot' },
    { n: 'salt', fam: 'v_salts_vein', t: 1, dim: 'overworld', lens: 8, y: [0, 13], miner: 'foliot' },
    { n: 'sodalite', fam: 'v_lapis_vein', t: 1, dim: 'overworld', lens: 8, y: [47, 60], miner: 'foliot' },
    { n: 'tricalcium_phosphate', fam: 'v_apatite_vein', t: 1, dim: 'overworld', lens: 8, y: [27, 40], miner: 'foliot' },
    { n: 'coal', fam: 'v_coal_vein', t: 1, dim: 'overworld', lens: 9, y: [0, 30], miner: 'foliot' },
    { n: 'graphite', fam: 'v_diamond_vein', t: 1, dim: 'overworld', lens: 9, y: [15, 45], miner: 'foliot' },
    { n: 'oilsands', fam: 'v_oilsands_vein', t: 1, dim: 'overworld', lens: 9, y: [30, 60], miner: 'foliot' },
    { n: 'bauxite', fam: 'v_mica_vein', t: 1, dim: 'overworld', lens: 10, y: [0, 12], miner: 'foliot' },
    { n: 'cinnabar', fam: 'v_redstone_vein_ow', t: 1, dim: 'overworld', lens: 10, y: [25, 37], miner: 'foliot' },
    { n: 'magnesite', fam: 'v_olivine_vein', t: 1, dim: 'overworld', lens: 10, y: [30, 42], miner: 'foliot' },
    { n: 'niter', fam: 'v_ow_niter_sulfur_uranium', t: 1, dim: 'overworld', lens: 10, y: [50, 62], miner: 'foliot', ore: 'thermal:niter_ore', raw: 'thermal:niter' },
    { n: 'olivine', fam: 'v_olivine_vein', t: 1, dim: 'overworld', lens: 10, y: [40, 52], miner: 'foliot' },
    { n: 'pyrite', fam: 'v_copper_vein', t: 1, dim: 'overworld', lens: 10, y: [35, 47], miner: 'foliot' },
    { n: 'pyrochlore', fam: 'v_apatite_vein', t: 1, dim: 'overworld', lens: 10, y: [10, 22], miner: 'foliot' },
    { n: 'pyrolusite', fam: 'v_manganese_vein_ow', t: 1, dim: 'overworld', lens: 10, y: [15, 27], miner: 'foliot' },
    { n: 'realgar', fam: 'v_copper_tin_vein', t: 1, dim: 'overworld', lens: 10, y: [20, 32], miner: 'foliot' },
    { n: 'sulfur', fam: 'v_ow_niter_sulfur_uranium', t: 1, dim: 'overworld', lens: 10, y: [45, 57], miner: 'foliot' },
    { n: 'tantalite', fam: 'v_manganese_vein_ow', t: 1, dim: 'overworld', lens: 10, y: [5, 17], miner: 'foliot' },
    { n: 'ferricore', t: 1, dim: 'overworld', lens: 11, y: [0, 30], miner: 'foliot', ore: 'justdirethings:raw_ferricore_ore', raw: 'justdirethings:raw_ferricore' },
    { n: 'celestigem', t: 1, dim: 'overworld', lens: 11, y: [30, 50], miner: 'foliot', mw: 50, lw: 2, ore: 'justdirethings:raw_celestigem_ore', raw: 'justdirethings:celestigem' },
    { n: 'inferium', fam: 'v_ow_mystical', t: 1, dim: 'overworld', lens: 11, y: [15, 45], miner: 'foliot', ore: 'mysticalagriculture:inferium_ore' },
    { n: 'prosperity', fam: 'v_ow_mystical', t: 1, dim: 'overworld', lens: 11, y: [30, 60], miner: 'foliot', ore: 'mysticalagriculture:prosperity_ore' },
    { n: 'uranium', fam: 'v_ow_niter_sulfur_uranium', t: 1, dim: 'overworld', lens: 12, y: [20, 60], miner: 'foliot' },
    { n: 'zinc', t: 1, dim: 'overworld', lens: 12, y: [0, 40], miner: 'foliot' },
    { n: 'dolomite', fam: 'v_mining_dolomite_fluorite', t: 1, dim: 'overworld', lens: 13, y: [0, 30], miner: 'foliot' },
    { n: 'fluorite', fam: 'v_mining_dolomite_fluorite', t: 1, dim: 'overworld', lens: 13, y: [15, 45], miner: 'foliot' },
    { n: 'trona', fam: 'v_mining_trona', t: 1, dim: 'overworld', lens: 13, y: [30, 60], miner: 'foliot' },
    // ---- nether ----
    { n: 'bornite', fam: 'v_topaz_vein', t: 2, dim: 'nether', lens: 0, y: [46, 58], miner: 'foliot' },
    { n: 'chalcocite', fam: 'v_topaz_vein', t: 2, dim: 'nether', lens: 0, y: [40, 52], miner: 'foliot' },
    { n: 'sphalerite', fam: 'v_sulfur_vein', t: 2, dim: 'nether', lens: 0, y: [23, 35], miner: 'foliot' },
    { n: 'stibnite', fam: 'v_tetrahedrite_vein', t: 2, dim: 'nether', lens: 0, y: [29, 41], miner: 'foliot' },
    { n: 'tetrahedrite', fam: 'v_tetrahedrite_vein', t: 2, dim: 'nether', lens: 0, y: [34, 46], miner: 'foliot' },
    { n: 'molybdenite', fam: 'v_molybdenum_vein', t: 2, dim: 'nether', lens: 1, y: [23, 37], miner: 'foliot' },
    { n: 'molybdenum', fam: 'v_molybdenum_vein', t: 2, dim: 'nether', lens: 1, y: [30, 44], miner: 'foliot' },
    { n: 'powellite', fam: 'v_molybdenum_vein', t: 2, dim: 'nether', lens: 1, y: [37, 51], miner: 'foliot' },
    { n: 'wulfenite', fam: 'v_molybdenum_vein', t: 2, dim: 'nether', lens: 1, y: [44, 58], miner: 'foliot' },
    { n: 'alunite', fam: 'v_saltpeter_vein', t: 2, dim: 'nether', lens: 2, y: [40, 52], miner: 'foliot' },
    { n: 'barite', fam: 'v_certus_quartz', t: 2, dim: 'nether', lens: 2, y: [46, 58], miner: 'foliot' },
    { n: 'beryllium', fam: 'v_beryllium_vein', t: 2, dim: 'nether', lens: 2, y: [34, 46], miner: 'foliot' },
    { n: 'neodymium', fam: 'v_monazite_vein', t: 2, dim: 'nether', lens: 2, y: [23, 35], miner: 'foliot' },
    { n: 'thorium', fam: 'v_beryllium_vein', t: 2, dim: 'nether', lens: 2, y: [29, 41], miner: 'foliot' },
    { n: 'certus_quartz', fam: 'v_certus_quartz', t: 2, dim: 'nether', lens: 3, y: [32, 49], miner: 'foliot' },
    { n: 'nether_quartz', fam: 'v_nether_quartz_vein', t: 2, dim: 'nether', lens: 3, y: [23, 40], miner: 'foliot' },
    { n: 'quartzite', fam: 'v_certus_quartz', t: 2, dim: 'nether', lens: 3, y: [40, 58], miner: 'foliot' },
    { n: 'blue_topaz', fam: 'v_topaz_vein', t: 2, dim: 'nether', lens: 4, y: [35, 58], miner: 'foliot' },
    { n: 'topaz', fam: 'v_topaz_vein', t: 2, dim: 'nether', lens: 4, y: [23, 46], miner: 'foliot' },
    { n: 'electrotine', fam: 'v_saltpeter_vein', t: 2, dim: 'nether', lens: 5, y: [40, 58], miner: 'foliot' },
    { n: 'lapis', t: 2, dim: 'nether', lens: 5, y: [32, 49], miner: 'foliot' },
    { n: 'redstone', fam: 'v_redstone_vein', t: 2, dim: 'nether', lens: 5, y: [23, 40], miner: 'foliot' },
    { n: 'blazegold', t: 2, dim: 'nether', lens: 6, y: [23, 46], miner: 'foliot', ore: 'justdirethings:raw_blazegold_ore', raw: 'justdirethings:raw_blazegold' },
    { n: 'soulium', fam: 'v_nether_soulium_crimson', t: 2, dim: 'nether', lens: 6, y: [35, 58], miner: 'foliot', ore: 'mysticalagriculture:soulium_ore' },
    // ---- end ----
    { n: 'aluminium', fam: 'v_bauxite_vein_end', t: 3, dim: 'end', lens: 0, y: [20, 32], miner: 'foliot' },
    { n: 'chromite', fam: 'v_magnetite_vein_end', t: 3, dim: 'end', lens: 0, y: [35, 47], miner: 'foliot' },
    { n: 'ilmenite', fam: 'v_bauxite_vein_end', t: 3, dim: 'end', lens: 0, y: [30, 42], miner: 'foliot' },
    { n: 'lithium', fam: 'v_scheelite_vein', t: 3, dim: 'end', lens: 0, y: [25, 37], miner: 'foliot' },
    { n: 'cooperite', fam: 'v_sheldonite_vein', t: 3, dim: 'end', lens: 1, y: [33, 45], miner: 'foliot' },
    { n: 'palladium', fam: 'v_sheldonite_vein', t: 3, dim: 'end', lens: 1, y: [26, 39], miner: 'foliot' },
    { n: 'platinum', fam: 'v_sheldonite_vein', t: 3, dim: 'end', lens: 1, y: [20, 33], miner: 'foliot' },
    { n: 'pitchblende', fam: 'v_pitchblende_vein_end', t: 3, dim: 'end', lens: 2, y: [20, 33], miner: 'foliot' },
    { n: 'plutonium_239', fam: 'v_naquadah_vein', t: 3, dim: 'end', lens: 2, y: [33, 45], miner: 'foliot' },
    { n: 'uraninite', fam: 'v_pitchblende_vein_end', t: 3, dim: 'end', lens: 2, y: [26, 39], miner: 'foliot' },
    { n: 'scheelite', fam: 'v_scheelite_vein', t: 3, dim: 'end', lens: 3, y: [20, 37], miner: 'foliot' },
    { n: 'tungstate', fam: 'v_scheelite_vein', t: 3, dim: 'end', lens: 3, y: [28, 45], miner: 'foliot' },
    { n: 'diamond', t: 3, dim: 'end', lens: 4, y: [20, 37], miner: 'foliot' },
    { n: 'emerald', t: 3, dim: 'end', lens: 4, y: [28, 45], miner: 'foliot' },
    { n: 'bastnasite', fam: 'v_end_bastnasite_monazite', t: 3, dim: 'end', lens: 5, y: [20, 58], miner: 'foliot' },
    { n: 'monazite', fam: 'v_end_bastnasite_monazite', t: 3, dim: 'end', lens: 5, y: [20, 58], miner: 'foliot' },
    { n: 'naquadah', fam: 'v_naquadah_vein', t: 3, dim: 'end', lens: 6, y: [20, 45], miner: 'foliot' },
    { n: 'azure_silver', fam: 'v_end_draconium_azure', t: 3, dim: 'end', lens: 7, y: [29, 41], miner: 'foliot' },
    { n: 'crimson_iron', fam: 'v_nether_soulium_crimson', t: 2, dim: 'nether', lens: 6, y: [29, 41], miner: 'foliot' },
    { n: 'draconium', fam: 'v_end_draconium_azure', t: 3, dim: 'end', lens: 7, y: [35, 47], miner: 'foliot', ore: 'draconicevolution:end_draconium_ore' },
    { n: 'eclipsealloy', t: 3, dim: 'end', lens: 7, y: [25, 37], miner: 'foliot', ore: 'justdirethings:raw_eclipsealloy_ore', raw: 'justdirethings:raw_eclipsealloy' },
    { n: 'echo_shard', t: 3, dim: 'end', lens: 8, y: [20, 45], miner: 'foliot', mw: 20, lw: 1, item: 'minecraft:echo_shard' },
    // ---- moon ----
    { n: 'clausthalite', fam: 'p_moon_selenium', t: 4, dim: 'moon', lens: 0, y: [22, 36], miner: 'djinni' },
    { n: 'naumannite', fam: 'p_moon_selenium', t: 4, dim: 'moon', lens: 0, y: [38, 51], miner: 'djinni' },
    { n: 'baddeleyite', fam: 'p_moon_zirconium', t: 4, dim: 'moon', lens: 1, y: [48, 61], miner: 'djinni' },
    { n: 'hafnian_zircon', fam: 'p_moon_zirconium', t: 4, dim: 'moon', lens: 1, y: [74, 89], miner: 'djinni' },
    { n: 'hafnon', fam: 'p_moon_zirconium', t: 4, dim: 'moon', lens: 1, y: [27, 40], miner: 'djinni' },
    { n: 'zircon', fam: 'p_moon_zirconium', t: 4, dim: 'moon', lens: 1, y: [21, 35], miner: 'djinni' },
    { n: 'jamesonite', fam: 'p_moon_antimony', t: 4, dim: 'moon', lens: 2, y: [39, 54], miner: 'djinni' },
    { n: 'ullmannite', fam: 'p_moon_antimony', t: 4, dim: 'moon', lens: 2, y: [65, 79], miner: 'djinni' },
    { n: 'cryolite', fam: 'p_moon_gallium', t: 4, dim: 'moon', lens: 3, y: [55, 68], miner: 'djinni' },
    { n: 'gallite', fam: 'p_moon_gallium', t: 4, dim: 'moon', lens: 3, y: [29, 43], miner: 'djinni' },
    { n: 'columbite_tantalite', fam: 'p_moon_niobium', t: 4, dim: 'moon', lens: 4, y: [44, 58], miner: 'djinni' },
    { n: 'microlite', fam: 'p_moon_niobium', t: 4, dim: 'moon', lens: 4, y: [25, 38], miner: 'djinni' },
    { n: 'wodginite', fam: 'p_moon_niobium', t: 4, dim: 'moon', lens: 4, y: [79, 93], miner: 'djinni' },
    { n: 'bismite', fam: 'p_moon_bismuth', t: 4, dim: 'moon', lens: 5, y: [50, 63], miner: 'djinni' },
    { n: 'bismuthinite', fam: 'p_moon_bismuth', t: 4, dim: 'moon', lens: 5, y: [33, 46], miner: 'djinni' },
    { n: 'bismutite', fam: 'p_moon_bismuth', t: 4, dim: 'moon', lens: 5, y: [72, 85], miner: 'djinni' },
    { n: 'thorianite', fam: 'p_moon_thorium', t: 4, dim: 'moon', lens: 6, y: [36, 49], miner: 'djinni' },
    { n: 'thorite', fam: 'p_moon_thorium', t: 4, dim: 'moon', lens: 6, y: [22, 35], miner: 'djinni' },
    { n: 'coagulite', fam: 'p_moon_lore', t: 4, dim: 'moon', lens: 7, y: [41, 55], miner: 'djinni' },
    { n: 'hellish', fam: 'p_moon_lore', t: 4, dim: 'moon', lens: 7, y: [58, 71], miner: 'djinni', mw: 500 },
    { n: 'terraria', fam: 'p_moon_lore', t: 4, dim: 'moon', lens: 7, y: [83, 96], miner: 'djinni', mw: 500 },
    { n: 'radio_thoric_phosphate', fam: 'p_moon_desh', t: 4, dim: 'moon', lens: 8, y: [79, 93], miner: 'djinni' },
    { n: 'ancient_debris', fam: 'v_mining_magical', t: 4, dim: 'moon', lens: 9, y: [61, 101], miner: 'djinni', ore: 'minecraft:ancient_debris', item: 'minecraft:ancient_debris' },
    { n: 'desh', fam: 'p_moon_desh', t: 4, dim: 'moon', lens: 9, y: [20, 61], miner: 'djinni', ore: 'ad_astra:moon_desh_ore', raw: 'ad_astra:raw_desh' },
    { n: 'moon_cheese', fam: 'p_moon_desh', t: 4, dim: 'moon', lens: 9, y: [40, 81], miner: 'djinni', ore: 'ad_astra:moon_cheese_ore', item: 'ad_astra:cheese' },
    { n: 'mithril', fam: 'v_mining_magical', t: 4, dim: 'moon', lens: 10, y: [20, 101], miner: 'djinni', ore: 'irons_spellbooks:mithril_ore', raw: 'irons_spellbooks:raw_mithril' },
    { n: 'allthemodium', fam: 'p_meteor', t: 4, dim: 'moon', lens: 11, y: [20, 61], miner: 'eldritch' },
    { n: 'unobtainium', fam: 'p_meteor', t: 4, dim: 'moon', lens: 11, y: [61, 101], miner: 'eldritch' },
    { n: 'vibranium', fam: 'p_meteor', t: 4, dim: 'moon', lens: 11, y: [40, 81], miner: 'eldritch' },
    // ---- mars ----
    { n: 'indite', fam: 'p_mars_indium', t: 5, dim: 'mars', lens: 0, y: [67, 80], miner: 'afrit' },
    { n: 'roquesite', fam: 'p_mars_indium', t: 5, dim: 'mars', lens: 0, y: [28, 41], miner: 'afrit' },
    { n: 'sakuraiite', fam: 'p_mars_indium', t: 5, dim: 'mars', lens: 0, y: [45, 58], miner: 'afrit' },
    { n: 'bazzite', fam: 'p_mars_scandium', t: 5, dim: 'mars', lens: 1, y: [34, 48], miner: 'afrit' },
    { n: 'kolbeckite', fam: 'p_mars_scandium', t: 5, dim: 'mars', lens: 1, y: [75, 88], miner: 'afrit' },
    { n: 'thortveitite', fam: 'p_mars_scandium', t: 5, dim: 'mars', lens: 1, y: [23, 37], miner: 'afrit' },
    { n: 'fergusonite', fam: 'p_mars_yttrium', t: 5, dim: 'mars', lens: 2, y: [53, 66], miner: 'afrit' },
    { n: 'lanthanite', fam: 'p_mars_cerium', t: 5, dim: 'mars', lens: 2, y: [39, 52], miner: 'afrit' },
    { n: 'samarskite', fam: 'p_mars_yttrium', t: 5, dim: 'mars', lens: 2, y: [89, 102], miner: 'afrit' },
    { n: 'cerite', fam: 'p_mars_cerium', t: 5, dim: 'mars', lens: 3, y: [61, 74], miner: 'afrit' },
    { n: 'gadolinite', fam: 'p_mars_cerium', t: 5, dim: 'mars', lens: 3, y: [25, 38], miner: 'afrit' },
    { n: 'xenotime', fam: 'p_mars_yttrium', t: 5, dim: 'mars', lens: 3, y: [43, 57], miner: 'afrit' },
    { n: 'yttrialite', fam: 'p_mars_yttrium', t: 5, dim: 'mars', lens: 3, y: [79, 93], miner: 'afrit' },
    { n: 'drenched_iron', fam: 'p_mars_alloy', t: 5, dim: 'mars', lens: 4, y: [20, 61], miner: 'afrit' },
    { n: 'fireite', fam: 'p_mars_alloy', t: 5, dim: 'mars', lens: 4, y: [61, 101], miner: 'afrit' },
    { n: 'swift_alloy', fam: 'p_mars_alloy', t: 5, dim: 'mars', lens: 4, y: [40, 81], miner: 'afrit' },
    { n: 'rhenite', fam: 'p_mars_rhenium', t: 5, dim: 'mars', lens: 5, y: [28, 42], miner: 'afrit' },
    { n: 'tarkianite', fam: 'p_mars_rhenium', t: 5, dim: 'mars', lens: 5, y: [70, 83], miner: 'afrit' },
    { n: 'ostrum', fam: 'p_mars_exotic', t: 5, dim: 'mars', lens: 6, y: [20, 101], miner: 'afrit', ore: 'ad_astra:mars_ostrum_ore', raw: 'ad_astra:raw_ostrum' },
    { n: 'adamantite', fam: 'p_mars_exotic', t: 5, dim: 'mars', lens: 7, y: [20, 101], miner: 'afrit' },
    // ---- mercury ----
    { n: 'caliche', fam: 'p_mercury_iodine', t: 6, dim: 'mercury', lens: 0, y: [22, 35], miner: 'marid' },
    { n: 'crookesite', fam: 'p_mercury_thallium', t: 6, dim: 'mercury', lens: 0, y: [26, 40], miner: 'marid' },
    { n: 'hutchinsonite', fam: 'p_mercury_thallium', t: 6, dim: 'mercury', lens: 0, y: [68, 82], miner: 'marid' },
    { n: 'lorandite', fam: 'p_mercury_thallium', t: 6, dim: 'mercury', lens: 0, y: [48, 61], miner: 'marid' },
    { n: 'celestite', fam: 'p_mercury_strontium', t: 6, dim: 'mercury', lens: 1, y: [34, 47], miner: 'marid' },
    { n: 'strontianite', fam: 'p_mercury_strontium', t: 6, dim: 'mercury', lens: 1, y: [56, 69], miner: 'marid' },
    { n: 'nether_star', fam: 'p_mercury_iodine', t: 6, dim: 'mercury', lens: 2, y: [40, 54], miner: 'marid' },
    { n: 'osmiridium', fam: 'p_mercury_iodine', t: 6, dim: 'mercury', lens: 2, y: [76, 89], miner: 'marid' },
    { n: 'iridium', t: 6, dim: 'mercury', lens: 3, y: [47, 101], miner: 'marid' },
    { n: 'osmium', t: 6, dim: 'mercury', lens: 3, y: [20, 74], miner: 'marid' },
    // ---- venus ----
    { n: 'calaverite', fam: 'p_venus_tellurium', t: 7, dim: 'venus', lens: 0, y: [31, 44], miner: 'marid' },
    { n: 'kurilite', fam: 'p_venus_tellurium', t: 7, dim: 'venus', lens: 0, y: [73, 87], miner: 'marid' },
    { n: 'telluride', fam: 'p_venus_tellurium', t: 7, dim: 'venus', lens: 0, y: [50, 63], miner: 'marid' },
    { n: 'laurite', fam: 'p_venus_ruthenium', t: 7, dim: 'venus', lens: 1, y: [23, 37], miner: 'marid' },
    { n: 'calorite', fam: 'p_venus_ruthenium', t: 7, dim: 'venus', lens: 2, y: [20, 101], miner: 'marid', ore: 'ad_astra:venus_calorite_ore', raw: 'ad_astra:raw_calorite' },
    { n: 'argyrodite', fam: 'p_venus_germanium', t: 7, dim: 'venus', lens: 3, y: [83, 96], miner: 'marid' },
    { n: 'germanite', fam: 'p_venus_germanium', t: 7, dim: 'venus', lens: 3, y: [64, 78], miner: 'marid' },
    { n: 'renierite', fam: 'p_venus_germanium', t: 7, dim: 'venus', lens: 3, y: [37, 51], miner: 'marid' },
    // ---- glacio ----
    { n: 'rhodizite', fam: 'p_glacio_3', t: 8, dim: 'glacio', lens: 1, y: [23, 37], miner: 'eldritch' },
    { n: 'rubicline', fam: 'p_glacio_3', t: 8, dim: 'glacio', lens: 1, y: [45, 58], miner: 'eldritch' },
    { n: 'chaotic', fam: 'p_glacio_2', t: 8, dim: 'glacio', lens: 2, y: [34, 48], miner: 'otherworld' },
    { n: 'etrium', fam: 'p_glacio_2', t: 8, dim: 'glacio', lens: 2, y: [61, 74], miner: 'eldritch' },
    { n: 'ice_shard', fam: 'p_glacio_2', t: 8, dim: 'glacio', lens: 3, y: [20, 101], miner: 'eldritch', ore: 'ad_astra:glacio_ice_shard_ore', item: 'ad_astra:ice_shard' },
    { n: 'trinium', fam: 'p_glacio_1', t: 8, dim: 'glacio', lens: 4, y: [20, 101], miner: 'eldritch' },
    { n: 'bedrockium', fam: 'p_glacio_1', t: 8, dim: 'glacio', lens: 5, y: [20, 74], miner: 'otherworld', mw: 1 },
    { n: 'tenebrius', fam: 'p_glacio_2', t: 8, dim: 'glacio', lens: 5, y: [47, 101], miner: 'otherworld', mw: 1 }
];

global.oreRows = ORES;

ServerEvents.recipes(allthemods => {
    const BG_MIN = 0, BG_MAX = 120;
    const SWEET_WEIGHT = 3, BG_WEIGHT = 1, MINER_WEIGHT = 100;

    const END = ['minecraft:the_end', 'minecraft:the_void', 'minecraft:small_end_islands', 'minecraft:end_barrens', 'minecraft:end_highlands', 'minecraft:end_midlands'];
    const NETHER = ['minecraft:nether_wastes', 'minecraft:soul_sand_valley', 'minecraft:crimson_forest', 'minecraft:warped_forest', 'minecraft:basalt_deltas'];
    const MOON = ['ad_astra:lunar_wastelands'];
    const MARS = ['ad_astra:martian_canyon_creek', 'ad_astra:martian_polar_caps', 'ad_astra:martian_wastelands'];
    const MERCURY = ['ad_astra:mercury_deltas'];
    const VENUS = ['ad_astra:venus_wastelands', 'ad_astra:infernal_venus_barrens'];
    const GLACIO = ['ad_astra:glacio_ice_peaks', 'ad_astra:glacio_snowy_barrens'];
    const ATM = ['allthemodium:mining', 'allthemodium:the_other', 'allthemodium:the_beyond', 'allthemodium:basalt_deltas', 'allthemodium:crimson_forest', 'allthemodium:desert', 'allthemodium:desert_hills', 'allthemodium:soul_sand_valley', 'allthemodium:warped_forest'];

    const biomes = values => ({ type: 'minecraft:worldgen/biome', values: values });
    const ZONES = {
        overworld: { whitelist: {}, blacklist: biomes(END.concat(NETHER, MOON, MARS, MERCURY, VENUS, GLACIO, ATM)) },
        nether: { whitelist: biomes(NETHER), blacklist: {} },
        end: { whitelist: biomes(END), blacklist: {} },
        moon: { whitelist: biomes(MOON), blacklist: {} },
        mars: { whitelist: biomes(MARS), blacklist: {} },
        mercury: { whitelist: biomes(MERCURY), blacklist: {} },
        venus: { whitelist: biomes(VENUS), blacklist: {} },
        glacio: { whitelist: biomes(GLACIO), blacklist: {} }
    };

    const MINERS = {
        foliot: { block: 'occultism:miner_foliot_unspecialized', idPrefix: 'occultism:foliot_miner_' },
        djinni: { block: 'occultism:miner_djinni_ores', idPrefix: 'occultism:djinni_miner_' },
        afrit: { block: 'occultism:miner_afrit_deeps', idPrefix: 'occultism:afrit_miner_' },
        marid: { block: 'occultism:miner_marid_master', idPrefix: 'occultism:master_miner_' },
        eldritch: { block: 'occultism:miner_ancient_eldritch', idPrefix: 'occultism:eldritch_miner_' },
        otherworld: { block: 'occultism:miner_otherworld', idPrefix: 'occultism:otherworld_miner_' }
    };

    // Namespaces tried (in priority order) when an ore has no explicit id: vanilla, All The Ores, All The Modium, GT.
    const NAMESPACES = ['minecraft', 'alltheores', 'allthemodium', 'gtceu', 'justdirethings', 'thermal'];
    const ALT = { aluminium: ['aluminum'], nether_quartz: ['quartz'], plutonium_239: ['plutonium'] };

    const names = n => [n].concat(ALT[n] || []);
    const firstExisting = list => {
        for (let i = 0; i < list.length; i++) {
            if (Item.exists(list[i])) return list[i];
        }
        return null;
    };
    const oreItem = e => {
        const list = [];
        if (e.ore) list.push(e.ore);
        if (e.item) list.push(e.item);
        NAMESPACES.forEach(ns => names(e.n).forEach(n => { list.push(ns + ':' + n + '_ore'); }));
        return firstExisting(list);
    };
    const laserItem = e => {
        const list = [];
        if (e.raw) list.push(e.raw);
        if (e.item) list.push(e.item);
        NAMESPACES.forEach(ns => names(e.n).forEach(n => { list.push(ns + ':raw_' + n); }));
        if (e.ore) list.push(e.ore);
        NAMESPACES.forEach(ns => names(e.n).forEach(n => { list.push(ns + ':' + n + '_ore'); }));
        return firstExisting(list);
    };




    global.oreDatabase = { ores: ORES, oreItem: oreItem };

    ORES.forEach(e => {
        // ---- laser drill ----
        const zone = ZONES[e.dim];
        const lens = 'industrialforegoing:laser_lens' + e.lens;
        const out = laserItem(e);
        if (!out) {
            console.warn('[ore_map] no laser output item found for ' + e.n);
        } else {
            allthemods.recipes.industrialforegoing.laser_drill_ore(out, lens, [
                { whitelist: zone.whitelist, blacklist: zone.blacklist, depth_min: e.y[0], depth_max: e.y[1], weight: e.lw || SWEET_WEIGHT },
                { whitelist: zone.whitelist, blacklist: zone.blacklist, depth_min: BG_MIN, depth_max: BG_MAX, weight: BG_WEIGHT }
            ]);
        }

        // ---- occultism miner ----
        const miner = MINERS[e.miner];
        const result = oreItem(e);
        if (!result) {
            console.warn('[ore_map] no miner result item found for ' + e.n);
        } else {
            allthemods.custom({
                type: 'occultism:miner',
                ingredient: { item: miner.block },
                result: { item: result },
                weight: e.mw || MINER_WEIGHT
            }).id(miner.idPrefix + e.n);
        }
    });

    const MINER_ITEMS = [
        { n: 'void_chalk', item: 'occultism:chalk_void', miner: 'foliot', mw: 20 },
        { n: 'atomic_core', item: 'gtceu:atomic_core', miner: 'foliot', mw: 20 },
        { n: 'element_blank', item: 'gtceu:element_blank', miner: 'foliot', mw: 20 },
        { n: 'mining_dim_core', item: 'occultism:mining_dim_core', miner: 'marid', mw: 5 },
        { n: 'eldritch_spirit', item: 'gtceu:eldritch_spirit', miner: 'eldritch', mw: 5 },
        { n: 'raw_will', item: 'bloodmagic:defaultcrystal', miner: 'otherworld', mw: 40 },
        { n: 'corrosive_will', item: 'bloodmagic:corrosivecrystal', miner: 'otherworld', mw: 40 },
        { n: 'destructive_will', item: 'bloodmagic:destructivecrystal', miner: 'otherworld', mw: 40 },
        { n: 'steadfast_will', item: 'bloodmagic:steadfastcrystal', miner: 'otherworld', mw: 40 },
        { n: 'vengeful_will', item: 'bloodmagic:vengefulcrystal', miner: 'otherworld', mw: 40 },
        { n: 'cognizant_dust', item: 'mysticalagriculture:cognizant_dust', miner: 'otherworld', mw: 10 },
        { n: 'tachyon', item: 'gtceu:tachyon', miner: 'otherworld', mw: 1 }
    ];

    MINER_ITEMS.forEach(e => {
        const miner = MINERS[e.miner];
        allthemods.custom({
            type: 'occultism:miner',
            ingredient: { item: miner.block },
            result: { item: e.item },
            weight: e.mw
        }).id(miner.idPrefix + e.n);
    });
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.