# Changelog

# 📦 0.8.3

## 📰 General changes and notes

### **THE PACK HAS AN ENDGAME NOW, AND AN ENDING**

**29 new multiblocks, most of them from UV up to OpV, with their own materials, animations and sounds. They lead up to one last item, the Sealed Universe.** Every tier from UV to OpV also has its own way to make power.

_This update is still being worked on, so this list will grow._

### Credits and thanks

**A huge thank you to our testers, and above all to Hinakochi.** Many of the fixes here, the cheaper UHV circuit boards and the new infinity cells started with those reports.

Made by Phrost, Chi, JackMeds and Jonh09.

### ⚠️ VERY IMPORTANT: READ THIS BEFORE UPDATING

**Back up your world first. Once a world has been opened with this update, it can't go back to the old version without losing blocks.**

#### 1. Do this in your world before you update

- **Empty the 10 redesigned multiblocks** listed in section 2. They stop working until you rebuild them.
- **Use up or replace plates, foils, rods and other parts made from the seven old Extreme Reactors metals**: cyanite, blutonium, magentite, ludicrite, ridiculite, inanite and insanite. These parts are gone after the update. Ingots and dusts are safe. See Extreme Reactors.
- **Empty the Micro Universe Orb.** It no longer has any recipes.
- **Let running recipes finish and pause autocrafting.** Many patterns are out of date afterwards.

#### 2. Multiblocks you have to rebuild

**These 10 multiblocks have a new structure. Existing ones won't form until you rebuild them.** Look up the new shape in JEI or build it with the terminal. Sizes are width × height × depth.

| Multiblock | Old size | New size |
|---|---|---|
| Antiproton Decelerator | 15×22×15 | 25×14×25 |
| Atmospheric Collector | 19×13×11 | 19×8×11 |
| Awakening Altar | 7×4×7 | 13×9×13 |
| Bio-Electrical Infuser | 5×5×5 | 9×10×9 |
| Dissolution Tank | 9×10×9 | 9×8×9 (only the top rows are gone) |
| Elven Forge | 5×5×5 | 13×8×13 |
| Environmental Accumulator | 5×11×5 | 11×12×11 |
| Industrial Leacher | 9×9×9 | 9×7×9 |
| Magnetic Containment Chamber | 15×9×15 | 15×9×15 (different blocks) |
| Superheated Pyrolyzing Oven | 11×11×7 | 13×13×7 |

#### 3. Removed or replaced

| Gone | Use this instead |
|---|---|
| Cyanite, blutonium, magentite, ludicrite, ridiculite, inanite and insanite | Plutonium, neptunium, americium, curium, berkelium, californium and einsteinium, in that order. Craft an old ingot or dust into the new one. |
| The bees of those seven metals, and the cyanite seed | Nothing |
| Fluids and gases in the Rotary Condensentrator, except antimatter | Phase Exchanger |
| Antimatter pellets in the Chemical Crystallizer | Pellet Press |
| The four Draconic Infusers | One Draconic Infuser. Placed ones and items turn into it by themselves. |
| Micro Universe Orb, Drill Ship, Energy Transmitter and Focus Lens | Nothing. GregTech's Creative Energy is made in the Prototype Assembler now. A placed Orb stays in the world as decoration. |
| Will gems from the Hell mission | Will Harvester |
| Environmental Tech's own void miner ore list | The pack's tiered ore list |
| UtilitiX backpack and Mob Yoinker | Sophisticated Backpacks and the Mob Imprisonment Tool |
| Graphite from coal and charcoal in furnaces and blast furnaces | Graphite dust in an Electric Blast Furnace |

#### 4. Automation and patterns to check

- **The Bee Hatchery needs nectar** for every bee from LV to IV, from 1,000 mB at LV to 5,000 mB at IV.
- **The Annihilation Reactor burns different fuels.** Hydrogen, neutronium and concentrated dark matter no longer work. See Power.
- **Creative items cost an Ascended Star.** 17 of them now need one in place of the ATM Star, and nearly all of those moved up to UV. Creative power items and all infinity cells need one on top of the Greg Star. See Ascended Star.
- **Creative power moved to OpV and needs a Greg Star.** This includes Thermal's Creative RF Coil Augment.
- **System on Chip wafers have a new step.** Engraved wafers have to be wired in the Nanite Foundry before they are cut. See Circuits.
- **Demonic Antimatter Alloy and the antimatter circuit board need antihelium.**
- **Coolants changed at the top end.** The Large Hadron Collider and Antiproton Decelerator run on superfluids where they used liquid helium.
- **Energizer (industrial) recipes from IV up need a Smelter Prism.** It is not used up.
- **Sulfur, apatite and niter give 1 dust in the macerator**, not 2.
- **Some recipes have a new circuit.** See Recipe conflict fixes.
- **Extreme Reactors' Energizer is UHV now**, up from IV.
- **Thermal Fluxducts are UV now.**

#### 5. Config settings that changed

| Setting | What changed |
|---|---|
| Blood Generator (BloodMagic Additions) | Costs 10 times more power per operation. |
| Advanced Generators turbines | The top three make more: Advanced 1,000 FE/t, Reinforced 2,000 FE/t and Composite 4,000 FE/t. |
| Flux Networks | Making Flux in the world is off. Flux Networks' server settings are reset once in existing worlds. |
| Villager trades | Five PneumaticCraft items are blocked now: transistors, capacitors and turbine blades joined drones and printed circuit boards. |
| Commands | All GT Extras commands are written `/gtextras <word>` now. Turn machine animations off with `/gtextras animations off`. |

### Power

Power is a ladder now. Most of these generators leave something useful behind, and the strongest fuels are made from what the tier below leaves.

| Tier | Generator | 1 A | 4 A | 16 A |
|---|---|---|---|---|
| EV | **Hemodynamic Generator** (new) | | Blood, oxygen, lubricant and ethylene glycol | |
| UV | **MOX Reactor** (new) | | MOX Fuel Rod | Promethium MOX Fuel Rod |
| UHV | Annihilation Reactor, with antimatter plasma | Bedrockium | Neutron Superfluid | Dark Superfluid |
| UEV | **Negative Energy Generator** (new) | Squeezed Light | Liquid Light | Bose-Einstein Condensate |
| UEV | **Pulse Engine** (new) | | Antimatter pellet with helium-3 | Antimatter pellet with stellar core plasma |
| UIV | **Hawking Radiation Reactor** (new) | Oganesson plasma | Neutron Sheet | Strangelet |
| UXV | **Wormhole Engine** (new) | Unbinilium | Unbihexium | Unhexquadium |
| OpV | Black Hole and White Hole | Red Matter or Crude Infinity | Dead Universe dust or Finite Infinity | Cosmic Seed |

- **Hemodynamic Generator:** uses a real turbine rotor. A better rotor burns faster and makes more power, never more per bucket. It leaves Protein Growth Medium. Ethylene glycol is made from glycerol.
- **MOX Reactor:** MOX rods heat sodium-potassium, which is cooled in the Super Critical Heat Exchanger and goes back in. Spent rods still hold ruthenium, technetium, palladium, promethium and americium.
- **MOX Reactor at 16 A:** Promethium rods want supercritical carbon dioxide. They leave technetium, xenon, krypton and carbon-14, and carbon-14 pressed into a diamond makes 16 Betavoltaic Microcells.

### New multiblocks

#### Phase Exchanger
- Turns Mekanism gases into fluids and back, 1,000 mB at a time and down to the last 1 mB.
- Uses the new **Gas Input and Output Hatches**, from LV to UV. They connect to Pressurized Tubes and work on any GregTech multiblock.

#### Essence Bloom (MV)
- Grows all nine Mystical Agriculture essences, 256 at a time, as dust or as fluid. Each essence is grown from the one below it.
- Lamps light up in the color of the essence it is making.

#### Will Harvester (IV)
- Grows and splits demon will crystals like Blood Magic's rituals, and it can be overclocked. Feed some crystals back in to keep it going.

#### Industrial Boom Machine (UV)
- Runs every Implosion Compressor recipe on 100 mB of Liquid Boom, with no TNT.

#### Antimatter machines
- **Pellet Press (UV)** squeezes liquid antimatter into pellets.
- **Mirror Sun (UHV)** fuses antihydrogen into antihelium, and that into anticarbon.
- **Positronium Laser (UEV)** turns electrons and positrons into photons.

#### Endgame machines

| Tier | Machines |
|---|---|
| UEV | Star Harpoon, Gravity Press, Klein Bottle, Philosopher's Crucible, Drop Tower, Light Squeezer |
| UIV | Rift Cutter, Primordial Plasma Forge, Eon Kiln, Stellar Crucible, Curse Forge, Nanite Foundry |
| UXV | Universe Nursery, Resonance Twins, Orbital Weaver |
| OpV | ATM9E, the Autonomous Transdimensional Materializer 9th Evolution |

- They make the endgame materials, from Cosmic Neutronium and Nullsteel to negative energy, three new elements and newborn universes.
- **Nanite Foundry:** 16 nanites become 128. Nanites give better odds in the Large Hadron Collider and the Curse Forge, and worn ones are recycled.
- Three new tier 6 space destinations: Sagittarius A\*, Boötes Void and the CMB Cold Spot.

### Materials and processing lines

- **Etrilinium and Monopole Crystals** go into Vacuum and Event Horizon Casings.
- **Lanthanum superhydride and hafnium diboride** make Superconducting Coil MK II and MK III, used by 14 of the new machines, and Fusion Glass MK II.
- **Mirror Diamond** is pressed from anticarbon for the top coil, Exotic Matter Casings and Everglass.
- **Carbon nanotubes, cubic boron arsenide and twisted graphene** are new lines for circuits. The boron-10 they leave makes twice as many Fission Casings.
- **Rhenium Superalloy (ZPM)** makes a strong turbine rotor and is grown into Single-Crystal Blades.
- Tellurium ingots are ZPM now, so stage 6 water and the Cryogenic Unit no longer wait for UHV. Radium ingots are LuV.
- Powah, Environmental Tech and other gem blocks can be cut into plates.
- Ethylene glycol, benitoite and anglesite have new uses.
- Biodiesel no longer counts as normal diesel.

### Ascended Star

- **A new star between the ATM Star and the Greg Star (UV).** An ATM Star is grown in five stages in the Crystal Growth Chamber, with 147,456 mB each of molten piglich heart, allthemodium, vibranium and unobtainium.
- 17 creative items, all creative power items and all infinity cells need one.
- 1,024 of them make the singularity for the last machine in the pack.

### Circuits

- **New: Naquadric SoC and Antimatter SoC**, for OpV and MAX.
- All five SoCs from UEV to MAX use the new endgame materials. They cost about 60% of the normal route.
- Engraved SoC wafers are wired in the Nanite Foundry. The worn nanites come back.
- UHV and higher circuit boards use a sensor one tier lower, so the cheapest circuit of a tier no longer eats as many circuits as it makes.

### Extreme Reactors

**The mod runs on real elements now.** The seven made-up metals are gone.

- Uranium leaves plutonium, and neptunium leaves americium.
- Plutonium only burns as part of MOX Fuel, and MOX feeds the nuclear waste line.
- Californium and einsteinium are made by irradiating targets.
- Turbine coils for high-end turbines are neptunium, americium, berkelium and einsteinium blocks.

### Blood Magic

- **Sanguine Forge will costs are fixed.** Most recipes cost about 35 times less.
- Tartaric Gems get 50 will from a crystal through a will hatch, which is what a crystal is worth. It used to be 144.
- Blood storage cells follow the MEGA Cells ladder.
- The Hell mission brings back Hell Essence, Raw Terraria and Refractory Wax.

### Mods redone around GregTech

| Mod | Tiers | Good to know |
|---|---|---|
| Advanced Generators | LV to EV | Frames, valves, controllers and modules. |
| Dark Utilities | LV to EV | Plates, filters and charms. |
| Flux Networks | ZPM | The whole mod unlocks at one tier. |
| Hostile Neural Networks | MV to ZPM | Prediction Matrices are HV. The Sim Chamber, Loot Fabricator and Deep Learner are ZPM. |
| Industrial Foregoing | EV to ZPM | Mycelial generators run from EV to LuV, and the Mycelial Reactor is ZPM. |
| ProjectE | HV to UHV | Alchemical bags are HV. Collectors, relays and condensers unlock from LuV to UV. Dark Matter gear is UV and Red Matter gear is UHV. |
| Tiny Redstone | By hand | Made from ProjectRed's circuit plates, tiny silicon and tiny redstone. |
| UtilitiX | MV | Its rail and redstone tools have new recipes. |
| XNet | EV to LuV | The Controller and Router are EV. The Wireless Router and Antenna Dish are LuV. |

- Elevators, Hyperbox, Ranged Pumps, Torchmaster, Trash Cans, Utilitarian and Handy Toolbox have new recipes too.
- Mystical Agriculture's altars, pedestals, growth accelerators and machines have new recipes.

### Machines

- **116 multiblocks can be built facing up, down or sideways**, like GregTech's own.
- **One Draconic Infuser** does everything the old four did. Its coils decide how far it goes: Draconium, Wyvern, Draconic or Chaotic.
- **Better coils save power.** The Star Forge, Mega Fusion Reactor, Atmospheric Collector and ALU take 2% less for every coil tier above the one they need. The Star Forge and Mega Fusion Reactor accept better coils now.
- 16 A energy hatches work on the Oil Processing Plant, Advanced Cracking Unit and Superheated Pyrolyzing Oven.
- The Payload Opener, Research Compiler, Destination Encoder, Subatomic Projectile Launcher, Large Mana Burner and Large Mana Converter have room for a parallel hatch.
- A parallel hatch is optional on the Star Forge and Magnetic Containment Chamber.
- The Large Hadron Collider always gives heavy quarks.
- Psycho Fraculator recipes accept neurons made before the last update.
- The Industrial Energizer can be built at HV.
- Dense plates stack to 64.
- Mekanism's Advanced, Elite and Ultimate tanks take stainless steel, tungsten steel and naquadah alloy.
- 46 infinity cell fluids, up from 41. New: nitrogen, polyvinyl butyral, PVC, steam and methane. All of them show in JEI.

### Terminal

- **Build Immersive multiblocks with the Terminal.** Right-click it in the air for a searchable list of every Immersive Engineering, Petroleum and Technology multiblock, sorted by mod. Pick one, place the hologram, and it builds from your inventory. Finish it with the Engineer's Hammer.
- **Guides in the Terminal.** The same list has guides for growing will crystals and crystal seeds, with turning pictures of the rituals. Click an item to open its recipe.
- The terminal places GregTech lamps.

### Animations and sounds

- Nearly every multiblock has a new animation, and the endgame machines have whole scenes: a star that lives and dies, a wormhole, a baby universe thrown between two dishes.
- The new machines have their own sounds.

### Performance

- **Large AE2 crafts no longer freeze the world.**
- ME Interfaces no longer search the whole network over and over for items that aren't there.

### Recipe conflict fixes

These recipes could be picked by mistake because they shared ingredients with another. Each now has its own circuit:

| Recipe | Circuit |
|---|---|
| Iron Furnaces upgrades | 8 (was 2) |
| Strengthened Glass from iron / from brass, invar, nickel or tin | 8 / 2 |
| Immersive Engineering vertical conveyor and waterproof drill, Immersive Petroleum oil can | 8 (was 2) |
| Ad Astra radio / wrench | 4 / 8 (was 6) |
| Hopper, from a chest and iron plates | 5 |
| Wooden jetpack cell | 2 |
| Redstone wire coil, Immersive Technology item trash can, Mk1 ship engine, water bottles | 1 |
| Plastic in the Extractor | 2 |

### Other fixes

- The Crystal Growth Chamber no longer eats boules when it runs several at once.
- The Neural Node has a fluid hatch, so its recipes can run.
- Kurilite is made in the Large Chemical Reactor. It didn't fit in the blast furnace.
- Potassium Thorium Hexafluoride and the Sodium Bisulfate route to Soda Ash take and give both of their fluids.
- Removed a duplicate Butyraldehyde recipe.
- Drygmies and the Wannabee get the Ender Dragon's loot again.
- The Ozonation Plant's water lines up with its tanks.
