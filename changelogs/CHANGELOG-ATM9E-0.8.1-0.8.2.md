# Changelog

# 📦 0.8.2

## 📰 General changes and notes

### **WORLDS NOW LOAD MUCH FASTER**

**All of the speed-up happens before the world opens. Nothing is pushed to after you join.** Times from our tests on a slow machine:

| Loading step | Before | Now |
|---|---|---|
| GregTech recipe generation | 26 s | 7.7 s |
| Almost Unified's duplicate check, also on `/reload` | 25 s | 2 s |
| MEGA Cells bulk compression | 14 s | 0.7 s |
| JEI | 23 s | 17.6 s |

### Credits and thanks

**A huge thank you to our testers Hinakochi, viking and mtghazi.** They tested this update before release and helped make it better for everyone.

Made by Phrost, Chi, JackMeds and Jonh09.

### ⚠️ VERY IMPORTANT: READ THIS BEFORE UPDATING

**Back up your world first. Once a world has been opened with this update, it can't go back to the old version without losing blocks.**

#### Sulfur Trioxide and Ethenone now need a programmed circuit

**Set programmed circuit 1 in every Chemical Reactor and Large Chemical Reactor that makes one of these. Until you do, the reactor stops, and so does any Sulfuric Acid made from that Sulfur Trioxide.**

| Recipe | Ingredients | Circuit |
|---|---|---|
| Sulfur Trioxide | Sulfur Dioxide + Oxygen | 1 (was none) |
| Ethenone | Sulfuric Acid + Acetic Acid | 1 (was none) |

- Add circuit 1 to your autocrafting patterns as well.
- Amounts, time and power are the same.
- Turning Sulfur Trioxide and water into Sulfuric Acid still needs no circuit.
- Why: a Large Chemical Reactor could make Sulfur Trioxide when you wanted Peroxodisulfuric Acid, and a reactor could make Ethenone when you wanted Isobornyl Acetate.

#### 1. Do this in your world before you update

- **Take down every Apiary MK I and Apiary MK II.** Both machines are removed from the game. Empty them and their hatches first. Any controller left in the world, in a chest or in an ME system is gone after the update.
- **Empty the 52 redesigned multiblocks** listed in section 3. They stop working until you rebuild them.
- **Empty the machines that lose their recipes**: Ender IO SAG Mills and Alloy Smelters, Integrated Dynamics Drying Basins, Railcraft Crushers and Rolling Machines, the Ad Astra Cryo Freezer and NASA Workbench, and the Create Additions Tesla Coil. See section 4 for what replaces them.
- **Finish any alloy or ore you have melted in a Tinkers' smeltery.** Tinkers can't make alloys or melt ores anymore.
- **Let running recipes finish and pause autocrafting.** Many patterns are out of date afterwards.

#### 2. Config settings that changed

| Setting | What changed |
|---|---|
| World Accelerators | Turned off. |
| Solar Flux panels | Rebalanced, including panels already placed. See Solar Flux. |
| Mystical Agriculture | 97 new seeds. |
| Villager trades | Some items can no longer be bought from villagers and wandering traders. See Villager trades. |
| Machine animations | On by default. Turn them off with `/gtextras_effects`. |
| JEI | Lists with more than 500 recipes are no longer sorted by what you can craft, so they open right away. |
| Resource packs | Mekanism CTM-Fusion is on by default for new installs. In an existing install, turn it on in the resource pack menu. |

#### 3. Multiblocks you have to rebuild

**These 52 multiblocks have a new structure. Existing ones won't form until you rebuild them.** Look up the new shape in JEI or build it with the terminal. Sizes are width × height × depth.

| Multiblock | Old size | New size |
|---|---|---|
| Acid Brewing Vat | 7×5×7 | 7×5×7 (different blocks) |
| Advanced Cracking Unit | 7×5×5 | 13×14×7 |
| Atmospheric Collector | 9×23×9 | 19×13×11 |
| Baryonic Separator | 15×3×15 | 25×9×18 |
| Baryonic Stabilizer | 5×5×12 | 19×20×15 |
| Black Hole Compressor | 13×9×13 | 13×9×13 (different blocks) |
| Cryogenic Unit | 11×5×5 | 11×12×11 |
| Destination Encoder | 5×9×5 | 11×10×7 |
| Dissolution Tank | 7×6×7 | 9×10×9 |
| Drone Station | 7×5×5 | 11×12×11 |
| Empowerer | 5×3×5 | 13×9×13 |
| Flocculation Plant | 11×3×13 | 13×10×16 |
| Fractional Gas Separator | 9×6×9 | 13×14×7 |
| Gene Sequencer | 9×5×9 | 11×7×7 |
| Greenhouse | 3×5×5 | 13×7×14 |
| Highly Reactive Molten Blast Smeltery | 5×9×5 | 16×11×11 |
| Hydro-Electromagnetic Separator | 9×7×9 | 13×7×7 |
| Hyper Neuron Cultivator | 11×11×11 | 15×15×15 |
| Industrial Dissolution Chamber | 9×7×3 | 13×8×7 |
| Industrial Leacher | 7×7×7 | 9×9×9 |
| Industrial Pressure Chamber | 5×5×5 | 7×9×7 |
| Industrial Ritual Machine | 7×3×7 | 7×4×7 |
| Industrial Seed Fabricator | 7×4×7 | 9×5×9 |
| Large Mana Burner | 3×3×3 | 13×9×7 |
| Large Mana Converter | 3×3×3 | 7×14×8 |
| Laser Purification | 7×5×7 | 19×10×15 |
| Latex Synthesizer | 5×3×5 | 17×11×5 |
| Magnetic Containment Chamber | 15×3×15 | 15×9×15 |
| Mana Feeder | 3×3×3 | 7×5×7 |
| Mana Infuser | 7×3×7 | 9×11×10 |
| Microbial Filtration Array | 5×5×5 | 9×19×9 |
| Mob Synthesizer | 5×5×5 | 9×11×9 |
| NeoForging Cuboid | 8×12×8 | 11×12×11 |
| Neural Network Node | 16×16×16 | 17×10×9 |
| Neuro Interface | 5×5×5 | 7×9×7 |
| Neutrino Collector | 11×11×11 | 13×13×13 |
| Neutron Irradiator | 9×9×9 | 17×15×13 |
| Ore Processing Plant | 5×19×5 | 13×13×16 |
| Ozonation Plant | 11×6×7 | 17×14×7 |
| Payload Opener | 9×7×7 | 9×9×9 |
| Prototype Assembler | 7×5×7 | 15×14×16 |
| Psycho Fraculator | 9×9×9 | 11×10×9 |
| Research Compiler | 7×11×7 | 13×7×7 |
| Sanguine Synthesizer | 7×5×5 | 9×10×10 |
| Star Assembler | 16×7×16 | 16×7×16 (different blocks) |
| Subatomic Projectile Launcher | 5×5×23 | 7×7×23 |
| Super Critical Heat Exchanger | 9×9×7 | 13×10×7 |
| Superheated Pyrolyzing Oven | 7×6×7 | 11×11×7 |
| Thorium Reactor | 5×5×5 | 25×13×11 |
| Void Miner | 3×7×3 | 13×9×13 |
| Water Filtration Plant | 5×5×5 | 19×8×5 |
| White Hole | 9×17×9 | 9×9×9 |

- **The Peat Generator makes FE now, not EU.** Replace its Dynamo Hatch with one or two FE Dynamo Hatches.
- **Most other custom multiblocks now need a minimum number of casings.** One with too many casings swapped for hatches may stop forming until you put some back.
- Stuck on a structure? The controller's screen now lists what is wrong, and **Show me where** puts a red marker on the block.

#### 4. Removed or replaced

| Gone | Use this instead |
|---|---|
| Apiary MK I and MK II | Industrial Apiary (UV) |
| Productive Bees breeding, conversion and spawn egg crafting, except a few basic bees | Bee Hatchery |
| AE2 Inscriber and Charger, ExtendedAE's versions of them, its Circuit Slicer, and the AdvancedAE Reaction Chamber | GregTech machines |
| AE2 Matter Condenser | Matter Balls and Singularities in the Implosion Compressor |
| AE2 Additions 1024k to 65536k cells and crafting storage | MEGA Cells |
| World Accelerators, all tiers | Nothing. They can't be crafted and are hidden in JEI. |
| White Hole jet casings | The White Hole controller takes Accretion Disk Casings |
| GT Extras Hatch Link Tool | Any GregTech screwdriver. Old tools turn into iron screwdrivers. |
| ElementalCraft purified ores | Nothing. Smelt or process yours before updating. |
| Crystal growing in the Bacterial Vat | Crystal Growth Chamber (LuV) |
| ATM Star in the Electric Blast Furnace or Star Forge | Star Assembler |
| Philosopher's Stone crafting recipes | Dimensionally Transcendent Trader |
| Mutagen Producer | Nothing. It can't be crafted. |
| Plutonium infinity cell | Nothing |
| Ender IO SAG Mill | Macerator |
| Ender IO Alloy Smelter and Primitive Alloy Smelter | Furnace, GregTech Alloy Smelter or Mixer |
| Ender IO Stirling Generator, photovoltaic modules, capacitor banks, Wired Charger, grinding balls, organic dyes, stone and wooden gears | GregTech generators, batteries and gears |
| Tinkers' alloying | GregTech Electric Blast Furnace, Mixer and Alloy Smelter |
| Tinkers' ore, raw ore, dust, plate, gear and rod melting, and its plate, gear, rod and wire casting | GregTech machines |
| Tinkers' Foundry, Alloyer, Nether Grout and everything scorched | The Smeltery |
| Tinkers' Anvil variants | One bronze Tinkers' Anvil |
| Casting Productive Bees eggs with Tinkers' fluids | Bee Hatchery |
| Thermal Numismatic and Terraceous Dynamos, and all dynamo output augments | The other seven dynamos and one Upgrade Kit each |
| Railcraft Rolling Machines | Assembler |
| Railcraft Crusher | Macerator |
| Railcraft World Spikes, steel tools and steel armor | Nothing for the spikes. Immersive Engineering has the steel set. |
| Create Additions Tesla Coil, capacitor and Digital Adapter | Nothing |
| Integrated Dynamics Coal Generator and both Drying Basins | GregTech machines |
| Ad Astra cables, pipes, Coal Generator, Solar Panel, Energizer, Etrionic Capacitor, Water Pump, Cryo Freezer, Fuel Refinery and both NASA Workbenches | GregTech machines. Rockets take GregTech fuels. |
| Ad Astra tier 5 to 7 rockets | The pack's own ships |
| ProjectRed ruby, sapphire and peridot tools and armor, and its 16 backpacks | Sophisticated Backpacks |
| Sophisticated Backpacks stack upgrade conversion recipes | Craft each stack upgrade from the one before it |
| Immersive Engineering Arc Furnace recipes for osmium, platinum, tungsten and iridium | Electric Blast Furnace |
| Immersive Petroleum's plastic and gasoline shortcuts | Distillation Tower and GregTech chemistry |

Machines in this table that you already placed stay in the world, but the ones whose recipes are gone no longer do that work.

#### 5. Automation and patterns to check

- **UHV and higher circuits are made in the ATSMC**, and their boards in the PCB Factory.
- **MEGA Cells processors and components moved up**: Accumulation Processors are LuV.
- **Programmed circuits changed, starting with Sulfur Trioxide and Ethenone.** Any recipe listed under Recipe conflict fixes stops until its circuit is set.
- **Space missions:** the Launch Platform uses circuit 11, not 12, and most destination cards have a new circuit in the Destination Encoder.
- **Constantan no longer counts as cupronickel**, in any form.
- **Greg Star, ATM Star and infinity cell recipes are different and more expensive.** See Endgame.
- **Recipes for 20 more mods were redone.** Check any pattern that makes parts from the mods listed under Mods redone around GregTech.
- **Tinkers uses 144 mB per ingot** for the 13 metals it shares with GregTech, not 90 mB. Update patterns that pour or melt signalum, lumium, enderium, knightmetal, steeleaf, hepatizon, amethyst bronze, manyullyn, constantan, pewter, nicrosil, refined obsidian or refined glowstone.
- **Thermal dynamos take one Upgrade Kit each.** Kits no longer stack.
- **Immersive Technology's Steam Turbine and hydrogen Gas Turbine use far more fuel.** See Mods redone around GregTech.


### New and updated mods

- **Expanded AE:** bigger Crafting Co-Processing Units for AE2, built in Intel.
- **Create Repair** is new.
- **Forestry** is updated to 2.12.0.
- **JourneyMap 6.** Create's train map doesn't work with it and stays off.

### New multiblocks

#### Geothermal Generator (LV)
- Makes power from the difference between hot blocks in one basin and cold blocks in the other. Nothing is used up.
- Five Basin Linings, from LV to IV, allow hotter and colder blocks. Both basins must be the same tier or one apart.
- Takes one Dynamo Hatch, EU or FE.

#### Ten Large Bronze steam multiblocks
- Blender, Hydraulic Press, Stamp Mill, Crucible, Separator, Sluice, Alembic, Drawing Bench, Rolling Mill and Turning Mill.
- They run every LV recipe of their kind, 1.5 times as fast as an LV machine.
- The Sluice washes ores with the water in its own basin.

#### Meteor Platform (HV)
- Calls Blood Magic meteors, catches them with a tractor beam and mines them into output buses.
- Takes LP from a Blood Orb in its Orb Holder Hatch. Higher voltage mines faster.
- Meteor catalysts now use raw ore blocks.

#### Bee Hatchery (EV)
- Hatches 311 different bees, from LV to MAX.
- Takes two parent spawn eggs, which are not consumed, plus an empty bee cage and the resource the bee produces. The result is a caged bee.
- Most bees from LuV up also need DNA, and the amount rises by tier: LuV 1, ZPM 1, UV 2, UHV 3, UEV 4, UIV 5, UXV 6, OpV 7, MAX 8.
- Accepts a parallel hatch.

#### Comb Centrifuge (EV)
- Processes Forestry combs and the pack's own bit combs in bulk.
- Overclocks perfectly and accepts a parallel hatch.

#### Rock Crusher (IV)
- Generates 23 kinds of stone, including cobblestone, obsidian, deepslate, netherrack, end stone, moon stone, prismarine and the Create stones.
- The sample block and both fluids are never used up.
- Its rollers are Crushing Wheels.
- Uses a ULV input bus and two ULV input hatches. Overclocks perfectly and accepts a parallel hatch.

#### Crystal Growth Chamber (LuV)
- Grows boules, garnets and elemental gems in stages. A failed stage is tried again.
- Circuits 1 to 3 pick one to three stages. More stages give more crystals.

#### AMD, Applied ME Devices (LuV)
- Turns raw materials straight into AE2 processors, with no presses and no printed circuits.
- Better SoCs make bigger batches, up to 64 at once.
- Also makes storage components and cards four at a time with a quarter fewer processors.

#### Intel, Integrated Nano Technological Electronics Lab (ZPM)
- Builds AE2 casings, housings, buses, terminals and network blocks four at a time with a quarter fewer processors and GregTech parts.
- Makes any fluix cable in one step at double the output.

#### Polymer Synthesizer (ZPM)
- Makes eight polymers in one step: polyethylene, PVC, silicone rubber, styrene-butadiene rubber, PTFE, epoxy, polyimide and PBI.

#### Industrial Apiary (UV)
- Replaces both old apiaries. It is built with Atomic Casings and runs on Omega upgrades, so it belongs to UV.
- Runs Productive Bees with 5 cages of the same bee and 5 Omega upgrades, or a Forestry queen with a Proven Frame. Climate, weather, light and flowers don't matter.
- Nothing is used up and queens never die. Overclocks perfectly and accepts a parallel hatch.

#### ATSMC, AllTheSemiconductors Manufacturing Company (UV)
- Makes the components, processors, assemblies, computers and mainframes for UHV and higher circuits.
- Also runs normal Circuit Assembler recipes. Switch modes with a screwdriver.
- Overclocks perfectly and accepts parallel, laser and substation energy hatches.
- Needs one data access or optical data hatch to form.
- Adds three casings: Lithography Hull, Optics Barrel and Excimer Laser.

#### Water Jet Cutter (UV)
- Runs every cutter and lathe recipe.

#### Free-Electron Engraver (UHV)
- Runs every laser engraver recipe.

#### Annihilation Reactor (UHV)
- Burns antimatter plasma with ordinary matter for UHV power: 4 A with hydrogen, 8 A with neutronium, 16 A with concentrated dark matter.

#### Antiproton Decelerator (UEV)
- Makes positrons at UEV and antimatter at UIV.

#### Large Hadron Collider (UEV)
- Collides proton beams into subatomic particles, from protons and electrons up to the W boson, Higgs boson and graviton.
- Nine collisions, each on its own circuit. The rarest need UIV.

### New machines

- **Essence Compressor (LV to UV):** upgrades Mystical Agriculture essence 4 to 1, from Inferium through Divinium. Essence blocks work too. The same upgrades can be done in a Forming Press with a Master Infusion Crystal, which is not consumed.
- **Dimensionally Transcendent Scanner (LuV to UV):** scans for a dimension and writes it onto a Dimensional Anchor. Most scans find nothing.
- **Twilight Generator (HV to LuV):** makes power only in the Twilight Forest, day and night, with a Twilight Core that is never used up.
- **FE Dynamo Hatches (from LV up):** 1 A, 4 A and 16 A hatches for multiblocks that make FE. The Peat Generator and the Geothermal Generator use them.

### Mods redone around GregTech

Most parts and machines of these mods are now made in GregTech machines, at a fixed tier, from parts of many different mods.

| Mod | Tiers | Good to know |
|---|---|---|
| Ad Astra | LV to UV | Gas tanks and tools at LV, space suits at EV, netherite suits at LuV, jet suits at UV. Rocket parts run from IV to UV. |
| Create | By hand | New recipes for shafts, cogwheels, clutches, gearshifts and chain drives. Wooden plates can be pressed from planks. |
| Create Additions | MV | Electric Motor, Alternator, Portable Energy Interface and Modular Accumulator. The Rolling Mill, connectors and spools stay as they were. |
| Deep Resonance | MV | The whole mod unlocks at one tier. Resonating Ingots are new. |
| Ender IO | LV to EV | Basic machines at MV, soul machines at HV, travel gear at EV. Conduits stay at MV. |
| Immersive Engineering | LV to HV | 45 new Excavator veins, only in chunks that haven't been explored yet. |
| Immersive Petroleum | LV to HV | The Distillation Tower gives about 20% more than PneumaticCraft's refinery, as GregTech fluids. |
| Immersive Technology | LV to EV | The Steam Turbine makes 2,048 EU/t from 4,096 mB/t of GregTech steam or 600 mB/t of its own dense steam. |
| Integrated Dynamics, Tunnels, Crafting and Terminals | MV to IV | The Storage Terminal, Variable Store and the normal item and fluid importers, exporters and interfaces are MV, so it works as an early storage system. |
| Just Dire Things | HV to LuV | Ferricore at HV, Blazegold at EV, Celestigem at IV and Eclipse Alloy at LuV. Its fluids are made in the Chemical Reactor, no longer by dropping items in a pool. |
| LaserIO | MV to HV | Everything basic is MV. The advanced connector and node overclocker are HV. |
| Mob Grinding Utils | MV to HV | The fan, its upgrades and the hopper dropped to MV. The Mob Masher stays at IV. |
| Modular Routers | EV to LuV | Basic modules at EV, tier 2 at IV, the router and tier 3 sender at LuV. |
| Pipez | LV and EV | Item, fluid, gas and energy pipes are LV. The universal pipe stays at EV. |
| ProjectRed | LV to MV | Only shared parts and machines changed. Lights and decoration are the same. |
| Railcraft | LV to MV | Rolled parts are made in the Assembler. Railcraft crowbars work on GregTech machines. |
| Redstone Arsenal | HV | All flux gear is HV. |
| Sophisticated Backpacks | LV to IV | Upgrading a backpack keeps its contents, and advanced upgrades keep their settings. |
| Thermal and its add-ons | MV to ZPM | Fluid and energy ducts can be crafted again. See Thermal. |
| Tinkers' Construct | LV to HV | See Tinkers' Construct. |

- **Fluids:** GregTech recipes now take the same fluid from any mod, such as lubricant, diesel or steam.

### Tinkers' Construct

Tinkers is for making tools now. It shapes metal but no longer makes it.

- The Smeltery melts ingots, nuggets, blocks and finished parts. Ores, dusts and alloys belong to GregTech.
- Grout, the Smeltery Controller, Melter, tanks, drains, tables and all tool stations are made with Create.
- Pig iron and slimesteel are made in an MV Electric Blast Furnace. Cinderslime, queen's slime and knightslime need HV.
- **Pewter** is a GregTech material: iron and lead in an LV Alloy Smelter. Eidolon's hand-mixed recipe is gone, and both mods share the same ingot.
- **Nicrosil** can be made for the first time: nichrome and silicon in an HV Mixer, then the Electric Blast Furnace with Kanthal coils.
- Blazing Blood is mixed from blood, blaze powder and cinder flour.
- There is one Tinkers' Anvil, made from three bronze blocks. Anvils you already placed keep working.

### Thermal

- All dynamos make the same power, 512 FE/t (128 EU/t) without a kit. They only differ in fuel and in the tier they unlock at, from MV to IV.
- One Upgrade Kit raises a dynamo to a full amp of the tier below the kit, up to 131,072 FE/t (32,768 EU/t).
- Oil Sands from any mod work in one recipe.

### Applied Energistics 2

- Most recipes for AE2 and its addons were redone around GregTech parts, tiers and the two new multiblocks.
- Basic processors can still be made from LV in the Forming Press.
- Storage components go up one voltage tier per size: 1k at LV to 256k at IV, then MEGA Cells from 1M at LuV to 256M at UEV.
- MEGA Cells blocks are built from the new Mega Network Casing (LuV).
- Drives now need an LV field generator.
- Wireless Receivers, Access Points and Terminals are ZPM.
- The Quantum Ring, Quantum Link and Quantum Entangled Singularities are LuV. The Quantum Bridge Card is too.
- Advanced AE's Quantum Computer is UHV.

### Solar Flux

The panels are now one ladder, two per tier up to LuV. Each one is made from the one before it, and the Twilight Forest is part of the way up. Cells are cheaper and come two per craft.

| Tier | Panel | FE/t | Was |
|---|---|---|---|
| LV | Solar Panel 1 | 64 | 1 |
| LV | Solar Panel 2 | 128 | 8 |
| MV | Solar Panel 3 | 256 | 32 |
| MV | Solar Panel 4 | 512 | 128 |
| HV | Solar Panel 5 | 1,024 | 512 |
| HV | Solar Panel 6 | 2,048 | 2,048 |
| EV | Solar Panel 7 | 4,096 | 8,192 |
| EV | Solar Panel 8 | 8,192 | 32,768 |
| IV | Fiery | 16,384 | 131,072 |
| IV | Carminite | 32,768 | 524,288 |
| LuV | Cadmium | 65,536 | 131,072 |
| LuV | Perovskite (new) | 131,072 | |
| ZPM | Wyvern | 524,288 | 131,072 |
| UV | Draconic | 2,097,152 | 524,288 |
| UHV | Chaotic | 8,388,608 | 2,097,152 |

**Panels you already placed change too.** Solar Panels 7 and 8, Fiery, Carminite and Cadmium make less than before.

### Extreme Reactors

- Every part has a new recipe, and casings come four at a time and five times faster.
- Basic parts stay at EV. Reinforced parts moved from IV to LuV. Their casings, controllers, control rods, fuel rods and rotor parts are made on the Assembly Line.
- Reprocessor, Fluidizer and Energizer parts stay at IV.

### Bees

- New bees: Gregstar, Adamantium and Etrium.
- Gregstar is a UXV bee bred from Adamantium and Chaos. It consumes a Greg Star Block and an ATM Star.
- The only breeding recipes left are Cupid, Dye, Farmer, Lumber, Quarry and Rancher. The only conversions left are Collector, Creeper and Hoarder.
- Removed the bee recipes in the Draconic Infuser, Hephaestus Forge, Sanguine Ritual, Industrial Energizer, Spirit Infuser, Pressure Chamber, Awakening Altar and Botania machines.
- Removed the old GregTech recipes that combined or dissolved element bees.
- Element combs are rebalanced by tier: 41 now give small dusts and 12 give tiny dusts instead of full dusts.
- Added or fixed combs for Bastnasite, Chromite, Ilmenite, Naquadah, Neutronium, Palladium, Scheelite, Sheldonite, Tungstate, Adamantium and Etrium.
- JEI lists the caged bees with their hatchery tier and parents.
- Added 27 Forestry bit comb recipes to the Comb Centrifuge, including oxygen, hydrogen, nitrogen, fluorine, mana, source, blood, soul, fluix, gallium and chromium.

### Seeds and the Greenhouse

- 97 new Mystical Agriculture seeds for elements and materials, made in the Industrial Seed Fabricator from EV to UIV.
- Greenhouse seeds now run at the tier their seed is made at.
- Inferium to Prudentium essence is four times faster.

### Circuits

- UHV and higher printed circuit boards are now made in the PCB Factory, four at a time for four times the materials.
- UHV and higher circuit ingredient amounts are rounded to multiples of 8, and fluids to multiples of 144 mB.
- PCB Factory boards can be etched with either Sodium Persulfate or Iron III Chloride, each on its own circuit.
- Added wetware boards to the PCB Factory. The original GT recipes still work.

### Endgame

- Greg Star now runs at UXV. It needs Forty-Two, a Curse Breaker, a Stabilized Tesseract and a Cosmic Knowledge Compendium, along with purest water and antimatter.
- The star components, except the Star Compression Module, now run at UEV with new endgame materials.
- The Star Compression Module now needs Photonic Mainframes, Creative RF Coil Augments and a Quantum Core.
- ATM Star is made in the Star Assembler at ZPM. A second recipe there makes it from ATM Star dust, ATM Trio dust and antimatter.
- Infinity cells now cost a Greg Star, a Radioactive Cell Component, a 256M Cell Component and 1,024,000 mB of the fluid at UIV.
- There are now 41 infinity cell fluids, up from 17. New ones include noble gases, acids, rubbers, polyethylene, distilled water, water stages 1 to 4, sanguine concentrate, demon wills, aureal and oil.
- The creative Mekanism cube and other creative energy items now run at UIV and need Bioengineered Mainframes and Nihonium Bismuth wire.
- NaN Certificate now needs Infinity and Alloy Atomic blocks at UEV, not neutronium.
- The Stabilized Tesseract recipe in the White Hole now needs an Infinity Singularity, dense plates and a Naquadric Mainframe.
- Added an Infinity Singularity recipe to the Black Hole Compressor.
- Black Hole and White Hole machines take up to 12 item inputs. Their casings now need Divinium plates.
- Curse Breaker chance reduced from 50% to 5%.
- The Otherworld Miner rituals now need an ATM Star.
- Forty-Two now also needs 42 Alloy Atomic blocks.
- The Radioactive Cell Component moved to UV and the Time Wand has a new, harder recipe.
- Knowledge Fragment power lowered from UIV to UEV.
- The Philosopher's Stone, Transmutation Tablet and Nanites come from the Dimensionally Transcendent Trader, each with its own scanned dimension.

### Tier changes

| Item or line | Was | Now |
|---|---|---|
| Void Miner | HV | IV, with 8 Void Anchor Casings |
| Industrial Energizer | IV | HV |
| Baryonic Stabilizer | UV | UHV |
| Hyper Neuron Cultivator, its casings and Hyper Intelligent Neurons | UV | ZPM |
| Megaseed and Dimensional Anchor | UV | LuV |
| Draconium and Wyvern Cores | IV | LuV |
| Wyvern gear, casings and Infuser | IV to LuV | ZPM |
| Draconic gear, casings and Infuser | LuV | UV |
| Chaotic gear, casings and Infuser | LuV to ZPM | UHV |
| Tier 6 ships and their parts | UV | UHV |
| Tenebrium line | LuV | UV |
| Carminite in the Twilight Layline | UV | IV |
| Zirconium line | ZPM | IV |
| Calcium silicate steps | ZPM | LuV |
| Dark Nether Star | IV | ZPM |
| Oblivion Shard | LuV | ZPM |
| Dragon Soul | ZPM | UV |
| Mekanism antimatter pellet | UV | UHV |
| Platinum Rhenium catalyst, Rhenate Blend Fuel, Empowered Oil | EV | LuV |
| Toluene from liveroot | MV | IV |
| Modular Router | EV | LuV |
| Every existing Sanguine Ritual recipe, one tier lower | MV to ZPM | LV to LuV |
| Technomancy Orb, and with it the Thermal Spark, Thermal Machine Frame and Mekanism Steel Casing | ZPM | LuV |
| Draconium ingots in the Electric Blast Furnace | Naquadah coils | HSS-G coils |
| Building Gadgets and Spatial Tools | IV | LV |
| ProjectE Energy Condenser | HV | EV |
| Powah dielectric paste | HV | LV |
| Integrated Dynamics omni-directional connector | ZPM | IV |
| Ender Tanks | EV | IV |
| Ender Chests (the mod, not the vanilla chest) | EV | LuV |
| Powah Energizing Orb and dielectric casing | EV | HV |
| Productive Bees hive upgrades | IV | EV |

### PneumaticCraft rework

- More than 230 PneumaticCraft recipes were rewritten around GT parts. This covers compressors, tubes, tanks, logistics, armor, modules, turrets, spawner tools and decoration.
- Upgrades are now made in an Assembler at MV.
- The five utility drones share one EV-circuit recipe, each with its own programmed circuit.
- The Flux Compressor is much cheaper: MV, not EV.
- Pressure Chamber recipes no longer have a coil temperature requirement.
- Refinery and Thermopneumatic Plant recipes now output GT fluids such as diesel, gasoline, LPG, ethanol and lubricant.

### Processing lines

- Oil Processing Plant: added light, medium and heavy oil, each with steam or hydro cracking in light and severe versions. It also handles wood gas, coal gas, LPG and wood vinegar.
- Ore Processing Plant: runs an ore through several machines at once. Circuit 1 washes, circuit 2 uses the chemical bath and circuit 3 sifts.
- Alginate line: turn dried kelp into Sodium Alginate, which is a new way to make the Bacterial Matrix for all 19 strains.
- Bio-ash: each batch now consumes one dust of the target metal and returns three bio-ash.
- DNA sequencing: uses 100 mB of concentrated DNA, up from 10 mB. The DNA chance is now 5%, down from 15%.
- Slime waste water treatment gives 2,000 mB of stage 5 water, up from 400 mB, and now runs at ZPM.
- Water line controllers now need casings of their own machine.
- Twilight Layline: 11 new ores and materials, including Carminite and Fiery Blood.
- Time Traveller tree tachyon separation moved from UV to UEV.
- Forestry phosphor can be centrifuged, turned into phosphoric acid or used in phosphorus boules.
- Crushed raw osmium is now smelted in the Electric Blast Furnace. The Create washing recipe is gone.
- Argyrodite, Germanite and Renierite moved to Venus, the Infernal and the Marid Master miner.

### Space missions

- Io moved to tier 5 and brings back four times as much.
- The Kuiper belt object and Pluto moved to tier 6.
- Mercury destinations now need a Thallium component and Venus destinations a Calorite one.
- The Galactic Center brings back 1 antimatter at 25%, down from 32.

### Blood Magic

- **New: Orb of the Ritual (ZPM).** It holds 120 million LP, almost four times the Technomancy Orb. Dragon Soul now needs it in place of the Technomancy Orb.
- Sanguine Ritual recipes take the same time as in a Blood Altar without runes, before overclocking.
- Ender pearls make the normal Teleposer Focus in the ritual again. They used to skip straight to the enhanced one.

### Machines and materials

- The Black Hole Compressor accepts a parallel hatch, overclocks perfectly and also runs normal compressor recipes.
- The PCB Factory and Industrial Ritual Machine accept parallel hatches.
- The Empowerer also runs Atomic Reconstructor recipes.
- Laser hatches work on 48 multiblocks, such as the Star Forge, Mega Fusion Reactor, PCB Factory, Ore Processing Plant and Bulk Blast Chiller. GregTech's Assembly Line, Electric Blast Furnace, Large Chemical Reactor, Implosion Compressor and Large Assembling Factory take them too, as do the other large GregTech multiblocks that run UHV or higher recipes.
- The Large Extractor can now run Liquifier recipes.
- The Superheated Pyrolyzing Oven now runs the normal Pyrolyse Oven recipes directly. The separate 1,000x batch recipes are gone.
- The Large Mana Converter gained perfect overclocking and working parallels.
- Reworked heat and overclock handling on the Industrial Energizer, Industrial Leacher, Acid Brewing Vat, Dissolution Tank, Bacterial Vat, Large Mana Converter and Highly Reactive Molten Blast Smeltery.
- Rebalanced endgame turbine rotors. The top five have more power but lower durability, and the top three have lower efficiency.
- Water stages 1 to 6 can be placed in the world.
- Pyrotheum, Cryotheum, Aerotheum and Petrotheum mixing lowered from IV to EV.
- Refractory Composite lowered from IV to MV. Bio Electrical Infuser upgrades lowered from IV to EV.
- Bohrium needs a lower coil tier (11,200 K, down from 12,800 K).
- The Bacterial Vat controller uses Peroxodisulfuric Acid in place of Selenium.
- Xylene has a lower fuel value.

### Machine sounds

- **Every custom machine and multiblock has its own sound now**, 141 in all. The Rock Crusher cracks stone, the Industrial Apiary buzzes and the Large Hadron Collider speeds up until its beams collide.
- Sounds stop with the machine and follow its muffler setting. `machineSounds` in GregTech's config turns all machine sounds off.

### Machine screens and effects

- The steam input bus has a slot for the programmed circuit, so a circuit item in the bus is no longer needed.
- Long lines on multiblock screens are no longer cut off.
- The block list under a multiblock preview in JEI shows every block. Large structures were missing some, like the Atomic Casings of the Industrial Apiary.
- The Teleport Pad puts you on the surface of the Mining Dimension instead of inside solid rock.
- An invalid controller lists the blocks that are missing or wrong and the hatches it still needs. **Show me where** marks them one at a time.
- The terminal now places hatches close to the controller.
- Any GregTech screwdriver links GT Extras hatches.
- Many multiblocks now have animations. Turn them off per machine with the button on the controller, or everywhere with `/gtextras_effects`.
- Custom multiblocks have tooltips that say what they do.
- JEI sorts GregTech recipes by voltage, and recipe pages show coils, dimensions and FE output more clearly.

### Crafting

- Create belts can be made from rubber. Better rubbers give more: 1 from Rubber, 2 from Silicone Rubber, 4 from Styrene-Butadiene Rubber.
- Added recipes for Cinder Flour from flour and ash, Damascus Steel dust, Soul Sand, Rotten Flesh dust, the Mob Imprisonment Tool, the Creature Catcher, the copper valve handle and Blood Magic keys.
- Transmutation Tablets and Tables can be turned into each other.
- Mining Gadgets upgrades are made in the Assembler, from HV to ZPM.
- LaserIO connectors are cheaper and start at MV.
- Added GT recipes for Scented Paneling and plain Alveary blocks. The Forestry Apiary now uses a treated wood frame. The Impregnated Casing can now be made in an EV Assembler as well as in the Carpenter.
- Removed the MoBees recipe that made Mekanism lead from bits.

### Villager trades

- Blocked trades for Productive Bees advanced hives, expansion boxes and honey treats, PneumaticCraft basic drones and printed circuit boards, Forestry's Proven Frame and the Eye of Ender.

### Recipe conflict fixes

These recipes could be picked by mistake because they shared ingredients with another. Each now has its own circuit:

| Recipe | Circuit |
|---|---|
| **Sulfur Trioxide** | **1** |
| **Ethenone** | **1** |
| Water electrolysis (#99) | 1 |
| Zinc electrowinning | 2 (was 1) |
| Zinc Sulfate and Sodium Sulfate decomposition | 3 |
| Sodium Sulfate recovery | 9 |
| Sulfur from Hydrogen Sulfide | 5 |
| Sodium Bisulfate from Sodium Hydroxide | 4 |
| Titanium Dioxide | 7 |
| Pyromellitic Dianhydride | 9 |
| Yttrium Oxide | 9 |
| Steel in the Electric Blast Furnace | 9 |
| Caustic Soda Solution | 2 |
| Cellulose Pulp, Chemical Reactor / Large Chemical Reactor | 9 / 8 |
| Bismuth Antimony Telluride dust | 5 |
| Antimony Telluride dust | 6 |
| Bismuth Telluride dust | 7 |
| Multilayer boards, Sodium Persulfate / Iron III Chloride | 3 / 4 |
| Segment Casing / Display Casing | 1 / 2 |
| Edelwood, then Blue, Red, Purple, Green and Yellow Archwood in the Hephaestus Forge | 1 to 6 |
| Neodymium dopants with one added element | 1 |
| Neodymium Terbium Dysprosium dopant | 2 (was 1) |
| Vitallium dust | 2 |
| Neodymium Praseodymium dust | 4 |
| Neodymium Rare Earth dopant, six dusts at once | 3 (was 2) |
| Sodium Vapor in the Electric Blast Furnace | 1 |
| PGM Calcine from Chalcopyrite | 1 |
| Germanium from Germanium Dioxide | 2 |
| Butyraldehyde in the Kevlar line | 4 (was 3) |
| Hyperneural Casing / Neural Pillar Core | 1 / 2 |
| Industrial Foregoing Fluid Extractor / Sewer / Fermentation Station | 1 / 3 / 1 |
| Ars Nouveau Linger / Wall glyph | 1 / 2 |
| QuarryPlus Flex Marker | 9 (was 8) |
| Sanguine Alchemy: Cobweb / Explosive Powder / Saltpeter / Sulfur from lava | 1 / 2 / 3 / 4 |
| Sanguine Forge: Raw Demon Crystal / Throwing Dagger Syringe | 1 / 2 |
| Formic Acid from carbon dioxide and water | 1 |
| Wheat Flour in the Industrial Pressure Chamber | 1 |
| Mana Pool, recipes without a catalyst: Mana Powder, Mana Quartz, Grass Seeds, Podzol Seeds, Tiny Potato | 1 |
| Hydroangeas in the Petal Apothecary, Brew of Strength | 1 |
| Ars glyphs: Rotate / Touch / Rewind / Invisibility / Blink / AOE / Summon Vex / Leap | 3 to 10, in that order |
| Ars: Source Gem from amethyst / Amulet of Mana Boost / Magebloom Crop | 8 / 2 / 3 |
| Industrial Ritual Machine: Skeleton Skull and Phantom Membrane, normal / Rainbow Chalk | 3 / 4 (was 1 / 2) |
| Launch Platform, every destination | 11 (was 12) |

### Other fixes

- Charging a stack of batteries or other power items in the Immersive Engineering, Ender IO and Powah chargers now costs power for every item in the stack.
- The Black Hole Compressor no longer needs Awakened Draconium Blocks in its structure.
- JEI no longer freezes on pages with thousands of recipes or crashes on items that aren't registered.
- Ores from other mods go through GregTech ore processing.
- ElementalCraft: fixed crashes with the Water and Air Mill wood saws and the Kirin jewel, the Spring Shrine that never ran, and the locked guide book. Break and place existing Spring Shrines again.
- Cutter recipes with more than 64 of an item now give full stacks.
- Fixed constantan and cupronickel being treated as the same material (#156).
- Removed duplicate Soulium and Prosperity solidifying recipes.
- Fixed duplicate Blazing Comb Block recipes in the Comb Processor.
- Umbral Steel now uses steel ingots instead of steel dust, so the blast furnace no longer turns the dust into plain steel.
- Removed a duplicate Rubber Sapling recipe from the Greenhouse.
- The Elven Forge and Large Mana Burner controllers have their own animated fronts. They used to show plain casing.
- Soul Sand dust, Cosmic Matter and the three Allthemodium alloys now show proper names.

### Textures

By Chi:

- All Advanced and Quantum components (#143)
- Processor items, including the Naquadric and Bioengineered sets
- Boules and wafers (#184)

### JEI and resource packs

By Jonh09:

- More collapsible groups in JEI
- Updated NEI addon settings
- Mekanism CTM-Fusion for connected Mekanism textures
- Advanced Beehives removed from villager trades and World Accelerators turned off

### Translations

By JackMeds:

- Custom tooltips, JEI info pages, circuits and bacteria strain names can now be translated (#95).
- Updated Portuguese, Turkish and Simplified Chinese.
- Bee names in filled bee cage tooltips now follow your game language (#153).

<details>
<summary>Github Commits :octocat:</summary>
<blockquote>

- 8.2 final
- Add licensing to file
- Add credit comment to gtFurnaceFix.js
- Add gtFurnaceFix.js for fixing electric furnace crash
- Last minute bug fixes, additions, and missing files
- ma sEEDS
- AE2 redesign, new multiblocks, Extreme Reactors and Solar Flux redo
- Update NEI Configs, add Texture pack for Mek connected textures
- more groups
- Disable Advanced Beehive from Villagers Disable world accelerators
- Recipe conflict fixes, bee DNA scaling, constantan cleanup
- Localize the bee name in filled bee cage tooltips (#153)
- feat(i18n): convert hardcoded KubeJS tooltips, bacteria strains, and NBT names to translation keys (#95)
- Boules and Wafers resprite (#184)
- Processor items resprite
- Advanced Components resprite (#143)
- 0.9 fixes
- Bee Hatchery rework, element bee cleanup, comb tiers, PNC rework, rock crusher multi, liquifier added to extractor multi, recipe conflict fixes

</blockquote>

</details>
