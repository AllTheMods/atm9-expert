const METEOR_CATALYSTS = {
    v_apatite_vein: { n: 'Apatite Vein', t: 1, h: 'overworld', c: 'Apatite', f: 'stone', o: [['Apatite', 267], ['Tricalcium Phosphate', 267], ['Pyrochlore', 266]] },
    v_cassiterite_vein: { n: 'Cassiterite Vein', t: 1, h: 'overworld', c: 'Cassiterite', f: 'stone', o: [['Cassiterite', 400], ['Tin', 400]] },
    v_coal_vein: { n: 'Coal Vein', t: 1, h: 'overworld', c: 'Coal', f: 'stone', o: [['Coal', 800]] },
    v_copper_tin_vein: { n: 'Copper Tin Vein', t: 1, h: 'overworld', c: 'Chalcopyrite', f: 'stone', o: [['Chalcopyrite', 267], ['Zeolite', 267], ['Realgar', 266]] },
    v_copper_vein: { n: 'Copper Vein', t: 1, h: 'overworld', c: 'Copper', f: 'stone', o: [['Iron', 267], ['Copper', 267], ['Pyrite', 266]] },
    v_diamond_vein: { n: 'Diamond Vein', t: 1, h: 'overworld', c: 'Graphite', f: 'stone', o: [['Graphite', 800]] },
    v_galena_vein: { n: 'Galena Vein', t: 1, h: 'overworld', c: 'Galena', f: 'stone', o: [['Galena', 267], ['Lead', 267], ['Silver', 266]] },
    v_garnet_tin_vein: { n: 'Garnet Tin Vein', t: 1, h: 'overworld', c: 'Cassiterite Sand', f: 'stone', o: [['Cassiterite Sand', 200], ['Garnet Sand', 200], ['Diatomite', 200], ['Asbestos', 200]] },
    v_garnet_vein: { n: 'Garnet Vein', t: 1, h: 'overworld', c: 'Red Garnet', f: 'stone', o: [['Amethyst', 200], ['Opal', 200], ['Red Garnet', 200], ['Yellow Garnet', 200]] },
    v_iron_vein: { n: 'Iron Vein', t: 1, h: 'overworld', c: 'Hematite', f: 'stone', o: [['Goethite', 200], ['Hematite', 200], ['Yellow Limonite', 200], ['Malachite', 200]] },
    v_lapis_vein: { n: 'Lapis Vein', t: 1, h: 'overworld', c: 'Sodalite', f: 'stone', o: [['Calcite', 267], ['Lazurite', 267], ['Sodalite', 266]] },
    v_lubricant_vein: { n: 'Lubricant Vein', t: 1, h: 'overworld', c: 'Soapstone', f: 'stone', o: [['Pentlandite', 200], ['Glauconite Sand', 200], ['Soapstone', 200], ['Talc', 200]] },
    v_magnetite_vein_ow: { n: 'Magnetite Vein Ow', t: 1, h: 'overworld', c: 'Magnetite', f: 'stone', o: [['Magnetite', 267], ['Vanadium Magnetite', 267], ['Gold', 266]] },
    v_manganese_vein_ow: { n: 'Manganese Vein Ow', t: 1, h: 'overworld', c: 'Pyrolusite', f: 'stone', o: [['Grossular', 200], ['Spessartine', 200], ['Pyrolusite', 200], ['Tantalite', 200]] },
    v_mica_vein: { n: 'Mica Vein', t: 1, h: 'overworld', c: 'Mica', f: 'stone', o: [['Kyanite', 200], ['Mica', 200], ['Pollucite', 200], ['Bauxite', 200]] },
    v_mineral_sand_vein: { n: 'Mineral Sand Vein', t: 1, h: 'overworld', c: 'Gypsum', f: 'stone', o: [['Basaltic Mineral Sand', 200], ['Fullers Earth', 200], ['Granitic Mineral Sand', 200], ['Gypsum', 200]] },
    v_nickel_vein: { n: 'Nickel Vein', t: 1, h: 'overworld', c: 'Nickel', f: 'stone', o: [['Cobaltite', 267], ['Garnierite', 267], ['Nickel', 266]] },
    v_oilsands_vein: { n: 'Oilsands Vein', t: 1, h: 'overworld', c: 'Oilsands', f: 'stone', o: [['Oilsands', 800]] },
    v_olivine_vein: { n: 'Olivine Vein', t: 1, h: 'overworld', c: 'Olivine', f: 'stone', o: [['Bentonite', 267], ['Magnesite', 267], ['Olivine', 266]] },
    v_ow_mystical: { n: 'Mystical Essence', t: 1, h: 'overworld', c: 'Inferium', f: 'stone', o: [['Inferium', 400], ['Prosperity', 400]] },
    v_ow_niter_sulfur_uranium: { n: 'Niter Sulfur Uranium', t: 1, h: 'overworld', c: 'Niter', f: 'stone', o: [['Niter', 267], ['Sulfur', 267], ['Uranium', 266]] },
    v_redstone_vein_ow: { n: 'Redstone Vein Ow', t: 1, h: 'overworld', c: 'Ruby', f: 'stone', o: [['Ruby', 400], ['Cinnabar', 400]] },
    v_salts_vein: { n: 'Salts Vein', t: 1, h: 'overworld', c: 'Lepidolite', f: 'stone', o: [['Lepidolite', 200], ['Spodumene', 200], ['Rock Salt', 200], ['Salt', 200]] },
    v_sapphire_vein: { n: 'Sapphire Vein', t: 1, h: 'overworld', c: 'Sapphire', f: 'stone', o: [['Green Sapphire', 200], ['Sapphire', 200], ['Almandine', 200], ['Pyrope', 200]] },
    v_beryllium_vein: { n: 'Beryllium Vein', t: 2, h: 'nether', c: 'Beryllium', f: 'netherrack', o: [['Beryllium', 400], ['Thorium', 400]] },
    v_certus_quartz: { n: 'Certus Quartz', t: 2, h: 'nether', c: 'Barite', f: 'netherrack', o: [['Barite', 267], ['Certus Quartz', 267], ['Quartzite', 266]] },
    v_molybdenum_vein: { n: 'Molybdenum Vein', t: 2, h: 'nether', c: 'Molybdenum', f: 'netherrack', o: [['Molybdenite', 200], ['Molybdenum', 200], ['Powellite', 200], ['Wulfenite', 200]] },
    v_monazite_vein: { n: 'Monazite Vein', t: 2, h: 'nether', c: 'Neodymium', f: 'netherrack', o: [['Neodymium', 800]] },
    v_nether_quartz_vein: { n: 'Nether Quartz Vein', t: 2, h: 'nether', c: 'Nether Quartz', f: 'netherrack', o: [['Nether Quartz', 800]] },
    v_nether_soulium_crimson: { n: 'Soulium Crimson Iron', t: 2, h: 'nether', c: 'Soulium', f: 'netherrack', o: [['Soulium', 400], ['Crimson Iron', 400]] },
    v_redstone_vein: { n: 'Redstone Vein', t: 2, h: 'nether', c: 'Redstone', f: 'netherrack', o: [['Redstone', 800]] },
    v_saltpeter_vein: { n: 'Saltpeter Vein', t: 2, h: 'nether', c: 'Alunite', f: 'netherrack', o: [['Alunite', 400], ['Electrotine', 400]] },
    v_sulfur_vein: { n: 'Sulfur Vein', t: 2, h: 'nether', c: 'Sphalerite', f: 'netherrack', o: [['Sphalerite', 800]] },
    v_tetrahedrite_vein: { n: 'Tetrahedrite Vein', t: 2, h: 'nether', c: 'Tetrahedrite', f: 'netherrack', o: [['Stibnite', 400], ['Tetrahedrite', 400]] },
    v_topaz_vein: { n: 'Topaz Vein', t: 2, h: 'nether', c: 'Topaz', f: 'netherrack', o: [['Bornite', 200], ['Chalcocite', 200], ['Blue Topaz', 200], ['Topaz', 200]] },
    v_bauxite_vein_end: { n: 'Bauxite Vein End', t: 3, h: 'end', c: 'Aluminium', f: 'end_stone', o: [['Aluminium', 400], ['Ilmenite', 400]] },
    v_end_bastnasite_monazite: { n: 'Bastnasite Monazite', t: 4, h: 'end', c: 'Bastnasite', f: 'end_stone', o: [['Bastnasite', 400], ['Monazite', 400]] },
    v_end_draconium_azure: { n: 'Draconium Azure Silver', t: 4, h: 'end', c: 'End Draconium', f: 'end_stone', o: [['Azure Silver', 400], ['Draconium', 400]] },
    v_magnetite_vein_end: { n: 'Magnetite Vein End', t: 3, h: 'end', c: 'Chromite', f: 'end_stone', o: [['Chromite', 800]] },
    v_naquadah_vein: { n: 'Naquadah Vein', t: 3, h: 'end', c: 'Naquadah', f: 'end_stone', o: [['Plutonium 239', 400], ['Naquadah', 400]] },
    v_pitchblende_vein_end: { n: 'Pitchblende Vein End', t: 3, h: 'end', c: 'Pitchblende', f: 'end_stone', o: [['Pitchblende', 400], ['Uraninite', 400]] },
    v_scheelite_vein: { n: 'Scheelite Vein', t: 3, h: 'end', c: 'Scheelite', f: 'end_stone', o: [['Lithium', 267], ['Scheelite', 267], ['Tungstate', 266]] },
    v_sheldonite_vein: { n: 'Sheldonite Vein', t: 3, h: 'end', c: 'Palladium', f: 'end_stone', o: [['Cooperite', 267], ['Palladium', 267], ['Platinum', 266]] },
    v_mining_dolomite_fluorite: { n: 'Mining Dolomite Fluorite', t: 1, h: 'mining', c: 'Dolomite', f: 'ancient_stone', o: [['Dolomite', 400], ['Fluorite', 400]] },
    v_mining_trona: { n: 'Mining Trona', t: 1, h: 'mining', c: 'Trona', f: 'ancient_stone', o: [['Trona', 800]] },
    v_mining_magical: { n: 'Mining Magical', t: 4, h: 'mining', c: 'Mithril', f: 'ancient_stone', o: [['Ancient Debris', 400], ['Mithril', 400]] },
    p_moon_antimony: { n: 'Moon antimony', t: 4, h: 'moon', c: 'Ullmannite', f: 'moon_stone', o: [['Jamesonite', 400], ['Ullmannite', 400]] },
    p_moon_bismuth: { n: 'Moon bismuth', t: 4, h: 'moon', c: 'Bismite', f: 'moon_stone', o: [['Bismite', 267], ['Bismuthinite', 267], ['Bismutite', 266]] },
    p_moon_desh: { n: 'Moon desh radiothoric cheese', t: 4, h: 'moon', c: 'Desh', f: 'moon_stone', o: [['Radio Thoric Phosphate', 267], ['Desh', 267], ['Moon Cheese', 266]] },
    p_moon_gallium: { n: 'Moon gallium cryolite', t: 4, h: 'moon', c: 'Cryolite', f: 'moon_stone', o: [['Cryolite', 400], ['Gallite', 400]] },
    p_moon_lore: { n: 'Moon terraria coagulite hellish', t: 4, h: 'moon', c: 'Terraria', f: 'moon_stone', o: [['Coagulite', 267], ['Hellish', 267], ['Terraria', 266]] },
    p_moon_niobium: { n: 'Moon niobium tantalum', t: 4, h: 'moon', c: 'Columbite Tantalite', f: 'moon_stone', o: [['Columbite Tantalite', 267], ['Microlite', 267], ['Wodginite', 266]] },
    p_moon_selenium: { n: 'Moon selenium', t: 4, h: 'moon', c: 'Clausthalite', f: 'moon_stone', o: [['Clausthalite', 400], ['Naumannite', 400]] },
    p_moon_thorium: { n: 'Moon thorium', t: 4, h: 'moon', c: 'Thorianite', f: 'moon_stone', o: [['Thorianite', 400], ['Thorite', 400]] },
    p_moon_zirconium: { n: 'Moon zirconium hafnium', t: 4, h: 'moon', c: 'Baddeleyite', f: 'moon_stone', o: [['Baddeleyite', 200], ['Hafnian Zircon', 200], ['Hafnon', 200], ['Zircon', 200]] },
    p_mars_alloy: { n: 'Mars drenched fireite swift', t: 4, h: 'mars', c: 'Fireite', f: 'mars_stone', o: [['Drenched Iron', 267], ['Fireite', 267], ['Swift Alloy', 266]] },
    p_mars_cerium: { n: 'Mars cerium lanthanum rare earth', t: 4, h: 'mars', c: 'Cerite', f: 'mars_stone', o: [['Lanthanite', 267], ['Cerite', 267], ['Gadolinite', 266]] },
    p_mars_exotic: { n: 'Mars ostrum adamantite', t: 4, h: 'mars', c: 'Ostrum', f: 'mars_stone', o: [['Ostrum', 400], ['Adamantite', 400]] },
    p_mars_indium: { n: 'Mars indium', t: 4, h: 'mars', c: 'Indite', f: 'mars_stone', o: [['Indite', 267], ['Roquesite', 267], ['Sakuraiite', 266]] },
    p_mars_rhenium: { n: 'Mars rhenium', t: 4, h: 'mars', c: 'Rhenite', f: 'mars_stone', o: [['Rhenite', 400], ['Tarkianite', 400]] },
    p_mars_scandium: { n: 'Mars scandium', t: 4, h: 'mars', c: 'Thortveitite', f: 'mars_stone', o: [['Bazzite', 267], ['Kolbeckite', 267], ['Thortveitite', 266]] },
    p_mars_yttrium: { n: 'Mars yttrium rare earth', t: 4, h: 'mars', c: 'Fergusonite', f: 'mars_stone', o: [['Fergusonite', 200], ['Samarskite', 200], ['Xenotime', 200], ['Yttrialite', 200]] },
    p_mercury_iodine: { n: 'Mercury iodine', t: 5, h: 'mercury', c: 'Caliche', f: 'mercury_stone', o: [['Caliche', 267], ['Nether Star', 267], ['Osmiridium', 266]] },
    p_mercury_strontium: { n: 'Mercury strontium', t: 5, h: 'mercury', c: 'Strontianite', f: 'mercury_stone', o: [['Celestite', 400], ['Strontianite', 400]] },
    p_mercury_thallium: { n: 'Mercury thallium', t: 5, h: 'mercury', c: 'Lorandite', f: 'mercury_stone', o: [['Crookesite', 267], ['Hutchinsonite', 267], ['Lorandite', 266]] },
    p_venus_germanium: { n: 'Venus germanium', t: 6, h: 'venus', c: 'Argyrodite', f: 'venus_stone', o: [['Argyrodite', 267], ['Germanite', 267], ['Renierite', 266]] },
    p_venus_ruthenium: { n: 'Venus calorite ruthenium', t: 6, h: 'venus', c: 'Calorite', f: 'venus_stone', o: [['Laurite', 400], ['Calorite', 400]] },
    p_venus_tellurium: { n: 'Venus tellurium', t: 6, h: 'venus', c: 'Calaverite', f: 'venus_stone', o: [['Calaverite', 267], ['Kurilite', 267], ['Telluride', 266]] },
    p_glacio_1: { n: 'Glacio meteor 1', t: 6, h: 'glacio', c: 'Bedrockium', f: 'glacio_stone', o: [['Trinium', 267], ['Bedrockium', 267], ['Tenebrius', 266]] },
    p_glacio_2: { n: 'Glacio meteor 2', t: 6, h: 'glacio', c: 'Chaotic', f: 'glacio_stone', o: [['Chaotic', 267], ['Etrium', 267], ['Ice Shard', 266]] },
    p_glacio_3: { n: 'Glacio meteor 3', t: 6, h: 'glacio', c: 'Rhodizite', f: 'glacio_stone', o: [['Rhodizite', 400], ['Rubicline', 400]] },
    p_meteor: { n: 'ATM', t: 5, h: 'meteor', c: 'Allthemodium', f: 'ancient_stone', o: [['Allthemodium', 267], ['Unobtainium', 267], ['Vibranium', 266]] }
};

const METEOR_CATALYST_ID = 'gtceu:meteor_catalyst';

const METEOR_SCALE_INFO = {
    1: { radius: 10, explosion: 12, syphon: '4M' },
    2: { radius: 9, explosion: 11, syphon: '8M' },
    3: { radius: 8, explosion: 10, syphon: '14M' },
    4: { radius: 7, explosion: 9, syphon: '22M' },
    5: { radius: 6, explosion: 8, syphon: '32M' },
    6: { radius: 5, explosion: 7, syphon: '45M' }
};

const METEOR_HOME_NAMES = {
    overworld: 'Overworld',
    nether: 'Nether',
    end: 'The End',
    mining: 'Mining Dimension',
    moon: 'The Moon',
    mars: 'Mars',
    mercury: 'Mercury',
    venus: 'Venus',
    glacio: 'Glacio',
    meteor: 'Allthemodium'
};

const METEOR_TIER_COLORS = { 1: '§f', 2: '§a', 3: '§b', 4: '§d', 5: '§6', 6: '§c' };
const METEOR_ENCODER_VOLT = { 1: 'HV', 2: 'EV', 3: 'IV', 4: 'LuV', 5: 'ZPM', 6: 'UV' };

const meteorCatalystStack = id => Item.of(METEOR_CATALYST_ID, '{family:"' + id + '"}');

JEIEvents.subtypes(allthemods => {
    allthemods.useNBTKey(METEOR_CATALYST_ID, 'family');
});

JEIEvents.addItems(allthemods => {
    Object.keys(METEOR_CATALYSTS).forEach(id => {
        allthemods.add(meteorCatalystStack(id));
    });
});

ItemEvents.tooltip(allthemods => {
    allthemods.addAdvanced(METEOR_CATALYST_ID, (item, advanced, text) => {
        const nbt = item.nbt;
        if (nbt == null || !nbt.contains('family')) {
            text.add(Text.of('Unencoded catalyst').darkGray());
            return;
        }
        const id = String(nbt.getString('family'));
        const info = METEOR_CATALYSTS[id];
        if (!info) {
            text.add(Text.of('Unknown meteor family: ' + id).red());
            return;
        }
        const scale = METEOR_SCALE_INFO[info.t];
        const color = METEOR_TIER_COLORS[info.t];
        const home = METEOR_HOME_NAMES[info.h] || info.h;

        text.add(Text.of('Meteor Catalyst').aqua());
        text.add(Text.of('Family: ').gray().append(Text.of(info.n).white()));
        text.add(Text.of('Tier: ').gray().append(Text.of(color + info.t)));
        text.add(Text.of('Found in: ').gray().append(Text.of(home).white()));

        text.add(Text.of('Meteor contents:').gold());
        text.add(Text.of(' - Core: ').gray().append(Text.of(info.c + ' Ore').white()));
        info.o.forEach(o => {
            const pct = Math.round(o[1] / 8 * 10) / 10;
            text.add(Text.of(' - ' + o[0] + ' (' + pct + '% of ore)').gray());
        });
        text.add(Text.of(' - Shell: ' + info.f.replace(/_/g, ' ')).darkGray());

        text.add(Text.of('Meteor size:').gold());
        text.add(Text.of(' - Radius ' + scale.radius + ', core 3, blast ' + scale.explosion).gray());
        text.add(Text.of(' - Costs ' + scale.syphon + ' LP').gray());

        let shift = false;
        try {
            shift = Java.loadClass('net.minecraft.client.gui.screens.Screen').hasShiftDown();
        } catch (e) {
            shift = false;
        }
        if (shift) {
            text.add(Text.of('Use in a Blood Magic meteor ritual.').yellow());
            text.add(Text.of('Encoded at a Destination Encoder (' + METEOR_ENCODER_VOLT[info.t] + ').').yellow());
        } else {
            text.add(Text.of('Hold Shift for usage').darkGray());
        }
    });
});
