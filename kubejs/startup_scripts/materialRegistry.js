// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

// priority: 500
// @ts-nocheck
const PropertyKey = Java.loadClass('com.gregtechceu.gtceu.api.data.chemical.material.properties.PropertyKey');
const BlastProperty = Java.loadClass('com.gregtechceu.gtceu.api.data.chemical.material.properties.BlastProperty');
const OreProperty = Java.loadClass('com.gregtechceu.gtceu.api.data.chemical.material.properties.OreProperty');
const GasTier = Java.loadClass('com.gregtechceu.gtceu.api.data.chemical.material.properties.BlastProperty$GasTier');
const WireProperties = Java.loadClass('com.gregtechceu.gtceu.api.data.chemical.material.properties.WireProperties');
const FluidProperty = Java.loadClass('com.gregtechceu.gtceu.api.data.chemical.material.properties.FluidProperty');
const FluidState = Java.loadClass('com.gregtechceu.gtceu.api.fluids.FluidState');
const IngotProperty = Java.loadClass('com.gregtechceu.gtceu.api.data.chemical.material.properties.IngotProperty');
const DustProperty = Java.loadClass('com.gregtechceu.gtceu.api.data.chemical.material.properties.DustProperty');
const PolymerProperty = Java.loadClass('com.gregtechceu.gtceu.api.data.chemical.material.properties.PolymerProperty');
const GemProperty = Java.loadClass('com.gregtechceu.gtceu.api.data.chemical.material.properties.GemProperty');
const FluidStorageKeys = Java.loadClass('com.gregtechceu.gtceu.api.fluids.store.FluidStorageKeys');
const FluidBuilder = Java.loadClass('com.gregtechceu.gtceu.api.fluids.FluidBuilder');
const GTValues = Java.loadClass('com.gregtechceu.gtceu.api.GTValues');
const MaterialStack = Java.loadClass('com.gregtechceu.gtceu.api.data.chemical.material.stack.MaterialStack');
const ArrayList = Java.loadClass('java.util.ArrayList');
const ToolProperty = Java.loadClass('com.gregtechceu.gtceu.api.data.chemical.material.properties.ToolProperty');
const FluidPipeProperties = Java.loadClass('com.gregtechceu.gtceu.api.data.chemical.material.properties.FluidPipeProperties');
const AlloyBlastPropertyAddition = Java.loadClass('com.gregtechceu.gtceu.forge.AlloyBlastPropertyAddition');

const SingularityFlagBuilder = Java.loadClass('com.gregtechceu.gtceu.api.data.chemical.material.info.MaterialFlag$Builder');
const SingularityIconType = Java.loadClass('com.gregtechceu.gtceu.api.data.chemical.material.info.MaterialIconType');

const SINGULARITY_FLAG = new SingularityFlagBuilder('generate_singularity').build();
const SINGULARITY_ICON = new SingularityIconType('singularity');

GTCEuStartupEvents.registry('gtceu:tag_prefix', allthemods => {
    allthemods.create('singularity')
        .idPattern('%s_singularity')
        .defaultTagPath('singularities/%s')
        .unformattedTagPath('singularities')
        .langValue('%s Singularity')
        .materialIconType(SINGULARITY_ICON)
        .unificationEnabled(true)
        .generateItem(true)
        .generationCondition(material => material.hasFlag(SINGULARITY_FLAG));
});

function overwriteToolStats(materialName, speed, damage, durability, harvestLevel, unbreakable) {
    let mat = GTMaterials.get(materialName);

    if (mat != null) {
        if (mat.hasProperty(PropertyKey.TOOL)) {
            mat.removeProperty(PropertyKey.TOOL);
        }
        let builder = ToolProperty.Builder.of(speed, damage, durability, harvestLevel,
            [
                GTToolType.PICKAXE,
                GTToolType.AXE,
                GTToolType.SHOVEL,
                GTToolType.HOE,
                GTToolType.SWORD,
                GTToolType.KNIFE,
                GTToolType.HARD_HAMMER,
                GTToolType.CROWBAR,
                GTToolType.SPADE,
                GTToolType.BUTCHERY_KNIFE,
                GTToolType.FILE,
                GTToolType.MORTAR,
                GTToolType.MINING_HAMMER,
                GTToolType.SAW
            ]
        );
        if (unbreakable) {
            builder = builder.unbreakable();
        }
        mat.setProperty(PropertyKey.TOOL, builder.build());
    }
}

function MaterialDef(name) {
    this.name = name;
    this.traits = {};
    this.unifyMap = null;
    this.byproductList = null;
}

MaterialDef.ALL_ORE_PREFIXES = ['ore', 'oreDeepslate', 'oreNetherrack', 'oreEndstone', 'oreSand', 'oreRedSand', 'oreGravel', 'oreTuff', 'oreBasalt', 'oreBlackstone', 'oreGranite', 'oreDiorite', 'oreAndesite', 'oreRedGranite', 'oreMarble'];
MaterialDef.PLANET_ORE_PREFIXES = ['moon', 'mars', 'mercury', 'venus', 'glacio'];

// ---- internal helpers ----
MaterialDef.prototype.getVoltage = function (v) {
    if (v <= 8) return GTValues.V[GTValues.ULV];
    if (v <= 32) return GTValues.V[GTValues.LV];
    if (v <= 128) return GTValues.V[GTValues.MV];
    if (v <= 512) return GTValues.V[GTValues.HV];
    if (v <= 2048) return GTValues.V[GTValues.EV];
    if (v <= 8192) return GTValues.V[GTValues.IV];
    if (v <= 32768) return GTValues.V[GTValues.LuV];
    if (v <= 131072) return GTValues.V[GTValues.ZPM];
    if (v <= 524288) return GTValues.V[GTValues.UV];
    if (v <= 2097152) return GTValues.V[GTValues.UHV];
    if (v <= 8388608) return GTValues.V[GTValues.UEV];
    if (v <= 33554432) return GTValues.V[GTValues.UIV];
    if (v <= 134217728) return GTValues.V[GTValues.UXV];
    if (v <= 536870912) return GTValues.V[GTValues.OpV];
    return GTValues.V[GTValues.MAX];
};

MaterialDef.prototype.getGasTier = function (voltage) {
    if (voltage <= 512) return GasTier.LOW;
    if (voltage <= 8192) return GasTier.MID;
    if (voltage <= 32768) return GasTier.HIGH;
    if (voltage <= 131072) return GasTier.HIGHER;
    return GasTier.HIGHEST;
};

MaterialDef.prototype.getCoilVoltage = function (coil) {
    switch (coil) {
        case 1800: return 128;
        case 2700: return 512;
        case 3600: return 2048;
        case 4500: return 8192;
        case 5400: return 32768;
        case 7200: return 131072;
        case 9000: return 524288;
        case 10800: return 2097152;
        default: return 8388608;
    }
};

// ---- shape ----
MaterialDef.prototype.dust = function () { this.traits.dust = true; return this; };
MaterialDef.prototype.ingot = function () { this.traits.ingot = true; return this; };
MaterialDef.prototype.gem = function () { this.traits.gem = true; return this; };
MaterialDef.prototype.gas = function () { this.traits.gas = true; return this; };
MaterialDef.prototype.molten = function () { this.traits.molten = true; return this; };
MaterialDef.prototype.fluid = function (customStill) { this.traits.fluid = true; if (customStill) this.traits.fluidStill = true; return this; };
MaterialDef.prototype.plasma = function (customStill) { this.traits.plasma = true; if (customStill) this.traits.plasmaStill = true; return this; };
MaterialDef.prototype.placeable = function () { this.traits.fluid = true; this.traits.fluidBlock = true; return this; };
//MaterialDef.prototype.fluid = function () { this.traits.fluid = true; return this; };
//MaterialDef.prototype.plasma = function () { this.traits.plasma = true; return this; };
MaterialDef.prototype.ore = function (oreMultiplier, byproductMultiplier) {

    this.traits.ore = { oreMultiplier: oreMultiplier || 2, byproductMultiplier: byproductMultiplier || 1, keepMultiplier: oreMultiplier !== undefined };
    return this;
};
MaterialDef.prototype.element = function (e) { this.traits.element = e; return this; };

// ---- appearance / chemistry ----
MaterialDef.prototype.color = function (c) { this.traits.color = c; return this; };
MaterialDef.prototype.iconSet = function (s) { this.traits.iconSet = s; return this; };
MaterialDef.prototype.formula = function (f) { this.traits.formula = f; return this; };
MaterialDef.prototype.components = function (c) { this.traits.components = c; return this; };

// ---- raw flags + shortcuts ----
MaterialDef.prototype.flags = function () {
    let f = Array.prototype.slice.call(arguments);
    if (f.length === 1 && Array.isArray(f[0])) {
        f = f[0];
    }
    this.traits.flags = (this.traits.flags || []).concat(f);
    return this;
};
MaterialDef.prototype.noDecomp = function () { return this.flags(GTMaterialFlags.DISABLE_DECOMPOSITION); };
MaterialDef.prototype.electroDecomp = function () { return this.flags(GTMaterialFlags.DECOMPOSITION_BY_ELECTROLYZING); };   // optional: force the electrolyzer
MaterialDef.prototype.centrifugeDecomp = function () { return this.flags(GTMaterialFlags.DECOMPOSITION_BY_CENTRIFUGING); }; // optional: force the centrifuge
MaterialDef.prototype.noSmelting = function () { return this.flags(GTMaterialFlags.NO_SMELTING, GTMaterialFlags.NO_ORE_SMELTING); };
MaterialDef.prototype.noBlocks = function () { return this.flags(GTMaterialFlags.EXCLUDE_BLOCK_CRAFTING_RECIPES); };
//MaterialDef.prototype.singularity = function () { return this.flags(CMMEMaterialFlags.GENERATE_SINGULARITY); };
MaterialDef.prototype.singularity = function () { return this.flags(SINGULARITY_FLAG); };
MaterialDef.prototype.ignoreAllOrePrefixes = function () {
    this.traits.ignoreAllOrePrefixes = true;
    this.traits.keepOrePrefixes = [];
    for (let i = 0; i < arguments.length; i++) {
        let a = arguments[i];
        if (Array.isArray(a)) {
            for (let j = 0; j < a.length; j++) this.traits.keepOrePrefixes.push(String(a[j]));
        } else if (a != null) {
            this.traits.keepOrePrefixes.push(String(a));
        }
    }
    if (this.traits.keepOrePrefixes.length === 0) this.traits.keepOrePrefixes.push('ore');
    return this;
};

// ---- presets ----
MaterialDef.prototype.lens = function () {
    this.dust().fluid().gem();
    return this.flags(GTMaterialFlags.GENERATE_PLATE, GTMaterialFlags.GENERATE_LENS);
};
MaterialDef.prototype.polymer = function () {
    this.traits.polymer = true;   // the raw GTCEU polymer shape
    this.ingot().fluid();
    return this.flags(GTMaterialFlags.GENERATE_PLATE, GTMaterialFlags.GENERATE_FOIL);
};

MaterialDef.prototype.materialsBasic = function () {
    return this.flags(
        GTMaterialFlags.GENERATE_PLATE, GTMaterialFlags.GENERATE_DENSE,
        GTMaterialFlags.GENERATE_ROD, GTMaterialFlags.GENERATE_LONG_ROD,
        GTMaterialFlags.GENERATE_GEAR, GTMaterialFlags.GENERATE_SMALL_GEAR,
        GTMaterialFlags.GENERATE_FRAME, GTMaterialFlags.GENERATE_FOIL
    );
};

MaterialDef.prototype.materialsAll = function () {
    return this.flags(
        GTMaterialFlags.GENERATE_PLATE, GTMaterialFlags.GENERATE_ROD, GTMaterialFlags.GENERATE_LONG_ROD,
        GTMaterialFlags.GENERATE_RING, GTMaterialFlags.GENERATE_BOLT_SCREW, GTMaterialFlags.GENERATE_ROUND,
        GTMaterialFlags.GENERATE_FRAME, GTMaterialFlags.GENERATE_DENSE, GTMaterialFlags.GENERATE_GEAR,
        GTMaterialFlags.GENERATE_SMALL_GEAR, GTMaterialFlags.GENERATE_FOIL, GTMaterialFlags.GENERATE_FINE_WIRE,
        GTMaterialFlags.GENERATE_SPRING, GTMaterialFlags.GENERATE_SPRING_SMALL, GTMaterialFlags.GENERATE_ROTOR
    );
};

// ---- electrical / thermal / mechanical (all take one options object) ----
MaterialDef.prototype.cable = function (opts) {
    opts = opts || {};
    this.traits.cable = { voltage: this.getVoltage(opts.voltage), loss: opts.loss || 0, superconductor: opts.superconductor || false };
    this.flags(GTMaterialFlags.GENERATE_FINE_WIRE);
    return this;
};
MaterialDef.prototype.blast = function (opts) {
    opts = opts || {};
    this.traits.blast = { temp: opts.temp, eut: opts.eut, duration: opts.duration };
    return this;
};
MaterialDef.prototype.rotor = function (opts) {
    opts = opts || {};
    this.traits.rotor = { speed: opts.speed, power: opts.power, efficiency: opts.efficiency, durability: opts.durability };
    return this;
};
MaterialDef.prototype.pipe = function (opts) {
    opts = opts || {};
    this.traits.pipe = {
        maxFluidTemperature: opts.maxFluidTemperature || 16384,
        throughput: opts.throughput || 10800,
        gasProof: typeof opts.gasProof === 'undefined' ? true : opts.gasProof
    };
    return this;
};

// ---- structural (spawns a second material) ----
MaterialDef.prototype.magnetic = function () { this.traits.magnetic = true; return this; };
MaterialDef.prototype.modify = function () { this.traits.isModification = true; return this; };

// ---- resolved in later phases ----
MaterialDef.prototype.byproducts = function (list) { this.byproductList = list; return this; };
MaterialDef.prototype.unify = function (map) {
    if (!this.unifyMap) this.unifyMap = {};
    Object.keys(map).forEach(key => { this.unifyMap[key] = map[key]; });
    if (map.fluid) {
        global.unifiedFluidTags = global.unifiedFluidTags || {};
        global.unifiedFluidTags[this.name] = map.fluid;
    }
    return this;
};

MaterialDef.prototype.removeFlags = function () {
    let f = Array.prototype.slice.call(arguments);
    if (f.length === 1 && Array.isArray(f[0])) f = f[0];
    this.traits.removeFlags = (this.traits.removeFlags || []).concat(f);
    return this;
};
MaterialDef.prototype.wireMod = function (v) { this.traits.wireMod = v; return this; };
MaterialDef.prototype.blastCoil = function (opts) {
    if (typeof opts === 'number') opts = { temp: opts };
    opts = opts || {};
    this.traits.blastCoil = { temp: opts.temp, eut: opts.eut, duration: opts.duration, vacuumDuration: opts.vacuumDuration };
    return this;
};
MaterialDef.prototype.polymerMod = function () { this.traits.polymer = true; return this; }; // sets POLYMER property only, no side effects (unlike .polymer())


// ================= phase 1: GTCEuStartupEvents.registry('gtceu:material', ...) =================
MaterialDef.prototype.register = function (event) {
    if (this.traits.isModification) return;
    let b = event.create(this.name);
    if (this.traits.color !== undefined) b.color(this.traits.color);
    if (this.traits.iconSet) {
        let icon;
        try { icon = GTMaterialIconSet[this.traits.iconSet]; } catch (e) { icon = null; }
        b.iconSet(icon || this.traits.iconSet);
    }

    if (this.traits.dust) b.dust();
    if (this.traits.ingot) b.ingot();
    if (this.traits.gem) b.gem();
    if (this.traits.fluid) {
        if (this.traits.fluidStill) b.liquid(new GTFluidBuilder().state(GTFluidState.LIQUID).customStill().block());
        else if (this.traits.fluidBlock) b.liquid(new GTFluidBuilder().state(GTFluidState.LIQUID).block());
        else b.fluid();
    }
    if (this.traits.gas) b.gas();
    if (this.traits.plasma) {
        if (this.traits.plasmaStill) b['fluid(com.gregtechceu.gtceu.api.fluids.store.FluidStorageKey,com.gregtechceu.gtceu.api.fluids.FluidBuilder)'](GTFluidStorageKeys.PLASMA, new GTFluidBuilder().state(GTFluidState.PLASMA).customStill().block());
        else b.plasma();
    }
    if (this.traits.ore) b.ore(this.traits.ore.oreMultiplier, this.traits.ore.byproductMultiplier);
    if (this.traits.polymer) b.polymer();
    if (this.traits.element) b.element(this.traits.element);
    if (this.traits.formula) b.formula(this.traits.formula);

    if (this.traits.cable) {
        b.cableProperties(this.traits.cable.voltage, 1, this.traits.cable.loss, this.traits.cable.superconductor);
    }
    if (this.traits.blast) {
        b.blastTemp(this.traits.blast.temp, this.getGasTier(this.traits.blast.eut), this.traits.blast.eut, this.traits.blast.duration);
    }
    if (this.traits.rotor) {
        b.rotorStats(this.traits.rotor.speed, this.traits.rotor.power, this.traits.rotor.efficiency, this.traits.rotor.durability);
    }
    if (this.traits.pipe) {
        b.fluidPipeProperties(this.traits.pipe.maxFluidTemperature, this.traits.pipe.throughput, this.traits.pipe.gasProof);
    }
    if (this.traits.flags) this.traits.flags.forEach(f => b.flags(f));

    if (this.traits.magnetic) {
        let magneticBuilder = event.create(`magnetic_${this.name}`)
            .ingot()
            .dust()
            .color(this.traits.color)
            .iconSet(GTMaterialIconSet['MAGNETIC'])
            .flags(GTMaterialFlags.GENERATE_ROD, GTMaterialFlags.GENERATE_LONG_ROD, GTMaterialFlags.IS_MAGNETIC, GTMaterialFlags.GENERATE_PLATE, GTMaterialFlags.GENERATE_DENSE);
        if (this.traits.element) magneticBuilder.element(this.traits.element);
    }
};

// ================= phase 2: StartupEvents.postInit =================
MaterialDef.prototype.applyUnification = function (blocksReady) {
    let mat = GTMaterials.get(this.name);
    if (!mat) return;

    if (this.traits.ignoreAllOrePrefixes) {
        let keep = this.traits.keepOrePrefixes || [];
        MaterialDef.ALL_ORE_PREFIXES.forEach(prefixStr => {
            if (keep.indexOf(prefixStr) !== -1) return;
            let prefixObj;
            try { prefixObj = TagPrefix[prefixStr]; } catch (e) { return; }
            if (prefixObj) prefixObj.setIgnored(mat);
        });
        MaterialDef.PLANET_ORE_PREFIXES.forEach(planet => {
            if (keep.indexOf(planet) !== -1) return;
            let planetPrefix = TagPrefix.get(planet);
            if (planetPrefix) planetPrefix.setIgnored(mat);
        });
    }

    if (!this.unifyMap) return;
    Object.keys(this.unifyMap).forEach(prefixName => {
        if (prefixName === 'fluid') return;
        if (!TagPrefix[prefixName]) return;
        let val = this.unifyMap[prefixName];
        if (val === true) {
            TagPrefix[prefixName].setIgnored(mat);
        } else if (blocksReady && prefixName === 'block' && this.traits.gem) {
            TagPrefix.block.setIgnoredBlock(mat, Block.getBlock(val));
        } else {
            TagPrefix[prefixName].setIgnored(mat, val);
        }
    });
};

// ================= phase 3: GTCEuStartupEvents.materialModification =================
MaterialDef.prototype.applyModification = function () {
    let mat = GTMaterials.get(this.name);
    if (!mat) return;

    if (this.unifyMap && this.unifyMap.fluid) {
        let unifiedFluidId = this.unifyMap.fluid;
        mat.removeProperty(PropertyKey.FLUID);
        let unifiedFluidProperty = new FluidProperty();
        unifiedFluidProperty.store(FluidStorageKeys.LIQUID, () => Fluid.of(unifiedFluidId).fluid, null);
        mat.setProperty(PropertyKey.FLUID, unifiedFluidProperty);
    }

    if (this.traits.isModification) {
        if (this.traits.dust && !mat.hasProperty(PropertyKey.DUST)) mat.setProperty(PropertyKey.DUST, new DustProperty());
        if (this.traits.ingot && !mat.hasProperty(PropertyKey.INGOT)) mat.setProperty(PropertyKey.INGOT, new IngotProperty());
        if (this.traits.gem && !mat.hasProperty(PropertyKey.GEM)) mat.setProperty(PropertyKey.GEM, new GemProperty());
        if (this.traits.fluid && !mat.hasProperty(PropertyKey.FLUID)) mat.setProperty(PropertyKey.FLUID, new FluidProperty(FluidStorageKeys.LIQUID, new FluidBuilder()));
        let fluidProp = mat.getProperty(PropertyKey.FLUID);
        if (fluidProp) {
            if (this.traits.plasma) fluidProp.enqueueRegistration(FluidStorageKeys.PLASMA, new FluidBuilder().state(FluidState.PLASMA));
            if (this.traits.gas) fluidProp.enqueueRegistration(FluidStorageKeys.GAS, new FluidBuilder().state(FluidState.GAS));
        }
        if (this.traits.pipe && !mat.hasProperty(PropertyKey.FLUID_PIPE)) {
            mat.setProperty(PropertyKey.FLUID_PIPE, new FluidPipeProperties(
                this.traits.pipe.maxFluidTemperature, this.traits.pipe.throughput, this.traits.pipe.gasProof, true, true, true))
        }

        if (this.traits.polymer) mat.setProperty(PropertyKey.POLYMER, new PolymerProperty());
        if (this.traits.flags) this.traits.flags.forEach(f => mat.addFlags(f));

        if (this.traits.removeFlags) {
            let mrp = mat.getFlags();
            let flagsField = mrp.getClass().getDeclaredField("flags");
            flagsField.setAccessible(true);
            let activeFlags = flagsField.get(mrp);
            this.traits.removeFlags.forEach(f => activeFlags.remove(f));
        }

        if (this.traits.wireMod) mat.setProperty(PropertyKey.WIRE, new WireProperties(this.traits.wireMod, 1, 0));

        if (this.traits.blastCoil) {
            let bc = this.traits.blastCoil;
            let bVolts = bc.eut !== undefined ? bc.eut : this.getCoilVoltage(bc.temp);
            let bDuration = bc.duration !== undefined ? bc.duration : 1200;
            let bVacuum = bc.vacuumDuration !== undefined ? bc.vacuumDuration : Math.max(1, Math.floor(bDuration / 10));
            let mbp = new BlastProperty();
            mbp.setBlastTemperature(bc.temp);
            mbp.setDurationOverride(bDuration);
            mbp.setEUtOverride(bVolts);
            mbp.setGasTier(this.getGasTier(bVolts));
            mbp.setVacuumDurationOverride(bVacuum);
            mbp.setVacuumEUtOverride(bVolts);
            mat.setProperty(PropertyKey.BLAST, mbp);
        }

        if (this.traits.toolStats) {
            if (mat.hasProperty(PropertyKey.TOOL)) mat.removeProperty(PropertyKey.TOOL);
            let newProps = ToolProperty.Builder.of(this.traits.toolStats.speed, this.traits.toolStats.damage, this.traits.toolStats.durability, this.traits.toolStats.harvestLevel,
                [GTToolType.PICKAXE, GTToolType.AXE, GTToolType.SHOVEL, GTToolType.HOE, GTToolType.SWORD, GTToolType.KNIFE, GTToolType.HARD_HAMMER, GTToolType.CROWBAR, GTToolType.SPADE, GTToolType.BUTCHERY_KNIFE, GTToolType.FILE, GTToolType.MORTAR, GTToolType.MINING_HAMMER, GTToolType.SAW]
            ).unbreakable().build();
            mat.setProperty(PropertyKey.TOOL, newProps);
        }
    }

    if (this.traits.components) {
        let parts = this.traits.components.split(', ').map(function (p) {
            p = p.trim();
            let pieces = p.split('x ');
            return GTMaterials.get(pieces[1]).multiply(parseInt(pieces[0]));
        });
        mat.setComponents.apply(mat, parts);
        if (this.traits.molten && !mat.hasFlag(GTMaterialFlags.DISABLE_ALLOY_PROPERTY) && !mat.hasProperty(PropertyKey.ALLOY_BLAST)) {
            AlloyBlastPropertyAddition.addAlloyBlastProperty(mat);
        }
    }

    if (this.byproductList && this.byproductList.length > 0) {
        let javaList = new ArrayList();
        this.byproductList.forEach(bp => {
            let gtMat = GTMaterials.get(bp);
            if (gtMat) javaList.add(gtMat);
        });

        if (this.traits.isModification) {
            let oreProp = mat.hasProperty(PropertyKey.ORE) ? mat.getProperty(PropertyKey.ORE) : new OreProperty();
            oreProp['setOreByProducts(java.util.Collection)'](javaList);
            if (!mat.hasProperty(PropertyKey.ORE)) mat.setProperty(PropertyKey.ORE, oreProp);
        } else {
            if (mat.hasProperty(PropertyKey.ORE)) mat.removeProperty(PropertyKey.ORE);
            let oreProp = this.traits.ore && this.traits.ore.keepMultiplier
                ? new OreProperty(this.traits.ore.oreMultiplier, this.traits.ore.byproductMultiplier)
                : new OreProperty();
            oreProp['setOreByProducts(java.util.Collection)'](javaList);
            mat.setProperty(PropertyKey.ORE, oreProp);
        }
    }
};



// ---- decomposition (phase 4, runs after every property modification) ----
// GT only picks a decomposition type when a material is created, before our components exist, so we do it here.
// Rule: a material with components decomposes unless it has .noDecomp(). Centrifuge if every component has an ingot, electrolyzer otherwise (GT's own rule).
MaterialDef.prototype.applyDecomposition = function () {
    if (!this.traits.components || this.traits.isModification) return;
    let mat = GTMaterials.get(this.name);
    if (!mat) return;
    if (mat.hasFlag(GTMaterialFlags.DISABLE_DECOMPOSITION)) return;
    if (mat.hasFlag(GTMaterialFlags.DECOMPOSITION_BY_ELECTROLYZING) || mat.hasFlag(GTMaterialFlags.DECOMPOSITION_BY_CENTRIFUGING)) return;
    let list = mat.getMaterialComponents();
    let allIngots = true;
    for (let i = 0; i < list.size(); i++) {
        if (!list.get(i).material().hasProperty(PropertyKey.INGOT)) allIngots = false;
    }
    mat.addFlags(allIngots ? GTMaterialFlags.DECOMPOSITION_BY_CENTRIFUGING : GTMaterialFlags.DECOMPOSITION_BY_ELECTROLYZING);
};

const materials = [
    new MaterialDef('antimony_telluride').dust().color(0xB8A8C8).formula('Sb2Te3').components('2x antimony, 3x tellurium'),

    new MaterialDef('etrium')
        .cable({ voltage: 8388608, loss: 2 })
        .dust().ingot().fluid().element('etrium').color(0x5ABFB5).iconSet('SHINY').materialsAll()//.noSmelting()
        .blast({ temp: COIL_TEMPS.DRACONIUM, eut: UHV, duration: 800 })
        .unify({ ingot: 'ad_astra:etrium_ingot', nugget: 'ad_astra:etrium_nugget', plate: 'ad_astra:etrium_plate', block: 'ad_astra:etrium_block', rod: 'ad_astra:etrium_rod' })
        .byproducts(['blue_ice', 'lapis', 'etrium']),

    new MaterialDef('desh')
        .dust().ingot().fluid().element('desh').color(0xD97B3F).iconSet('SHINY').materialsAll()
        .unify({ ingot: 'ad_astra:desh_ingot', nugget: 'ad_astra:desh_nugget', plate: 'ad_astra:desh_plate', block: 'ad_astra:desh_block', rawOre: 'ad_astra:raw_desh', oreDeepslate: 'ad_astra:deepslate_desh_ore' })
        .byproducts(['ilmenite', 'aluminium', 'iron']),

    new MaterialDef('ostrum')
        .dust().ingot().fluid().element('ostrum').color(0x8A6E78).iconSet('SHINY').materialsAll()
        .unify({ ingot: 'ad_astra:ostrum_ingot', nugget: 'ad_astra:ostrum_nugget', plate: 'ad_astra:ostrum_plate', block: 'ad_astra:ostrum_block', rawOre: 'ad_astra:raw_ostrum', oreDeepslate: 'ad_astra:deepslate_ostrum_ore' })
        .byproducts(['hematite', 'sulfur', 'magnesium']),

    new MaterialDef('calorite')
        .dust().ingot().fluid().element('calorite').color(0xBF2A3C).iconSet('SHINY').materialsAll()
        .unify({ ingot: 'ad_astra:calorite_ingot', nugget: 'ad_astra:calorite_nugget', plate: 'ad_astra:calorite_plate', block: 'ad_astra:calorite_block', rawOre: 'ad_astra:raw_calorite', oreDeepslate: 'ad_astra:deepslate_calorite_ore' })
        .byproducts(['sulfur', 'lead', 'basalt']),

        
    new MaterialDef('low_covalence').color(0x38D13F).iconSet('DULL').formula('Stn3Si6O18Fe2MgBeK4N5Ca3Cr2').dust().components('3x stone, 1x flint, 1x steel, 1x olivine, 1x ender_pearl, 1x uvarovite').noDecomp()
        .unify({ dust: 'projecte:low_covalence_dust' }),

    new MaterialDef('medium_covalence').color(0x33C9DD).iconSet('DULL').formula('Stn12Si26O77Fe13Mg4Be4K16N20Ca12Cr9C⚝HS10Al2Hg3').dust().components('4x low_covalence, 1x diamond, 1x hellforged, 1x opal, 1x redstone').noDecomp()
        .unify({ dust: 'projecte:medium_covalence_dust' }),

    new MaterialDef('high_covalence').color(0x2A5BE0).iconSet('DULL').formula('Stn48Si104O308Fe52Mg16Be16K64N80Ca48Cr36C4⚝H4S40Al8Hg12InGcA🜂Ns').dust().components('4x medium_covalence, 1x indium, 1x gelid_cryotheum, 1x palis, 1x nether_star').noDecomp()
        .unify({ dust: 'projecte:high_covalence_dust' }),

    new MaterialDef('naquadria_stage_2').color(0x5A189A).iconSet('RADIOACTIVE').polymer().plasma(),

    new MaterialDef('naquadria_stage_3').color(0x00FFD5).iconSet('RADIOACTIVE').polymer().plasma(),

    new MaterialDef('naquadria_stage_4').color(0xFFC107).iconSet('RADIOACTIVE').polymer().plasma(),

    new MaterialDef('naquadria_awakened').color(0xFFC107).iconSet('RADIOACTIVE').polymer().plasma(),

    new MaterialDef('demon').color(0x00FFFF).iconSet('DIAMOND').gem().lens()
        .unify({ gem: 'bloodmagic:defaultcrystal' }),

    new MaterialDef('steadfast').color(0xB0C4DE).iconSet('LAPIS').gem().lens()
        .unify({ gem: 'bloodmagic:steadfastcrystal' }),

    new MaterialDef('corrosive').color(0x90EE90).iconSet('EMERALD').gem().lens()
        .unify({ gem: 'bloodmagic:corrosivecrystal' }),

    new MaterialDef('vengeful').color(0xFFCCCB).iconSet('DIAMOND').gem().lens()
        .unify({ gem: 'bloodmagic:vengefulcrystal' }),

    new MaterialDef('destructive').color(0xFFFFE0).iconSet('QUARTZ').gem().lens()
        .unify({ gem: 'bloodmagic:destructivecrystal' }),

    new MaterialDef('eternal').color(0xFFFFE0).iconSet('SHINY').element('eternal').lens()
        .unify({ gem: 'forbidden_arcanus:eternal_stella' }),

    new MaterialDef('source').color(0xD662FF).iconSet('EMERALD').lens().singularity()
        .unify({ gem: 'ars_nouveau:source_gem' }),

    new MaterialDef('soul').color(0x3A4F6D).iconSet('GLASS').lens()
        .unify({ gem: 'occultism:soul_gem' }),

    new MaterialDef('fluix').noDecomp()
        .dust().fluid().ingot().color(0x8F5CCB).iconSet('SHINY').formula('Si3Fe5S10CrAl2O7Hg3')
        .cable({ voltage: 32, loss: 2, superconductor: false })
        .components('1x redstone, 1x certus_quartz, 1x nether_quartz')
        .unify({ dust: 'ae2:fluix_dust', gem: 'ae2:fluix_crystal' }),

    new MaterialDef('ink').fluid().color(0x1B2240).iconSet('FLUID').noDecomp().formula('C·H2O').components('1x carbon, 2x hydrogen, 1x oxygen').gem()
        .unify({ gemFlawless: true, gemExquisite: true, dustSmall: true, dustTiny: true, gem: 'minecraft:ink_sac' }),

    new MaterialDef('oblivion').dust().color(0x3A2A55).iconSet('DULL').noDecomp(),
    new MaterialDef('oblivion_essence').gem().color(0x6A4CC4).iconSet('AMETHYST').noDecomp().noBlocks()
        .unify({ dustSmall: true, dustTiny: true, block: true }),

    new MaterialDef('atm_star')
        .dust().fluid().ingot().dust().color(0xFFC107).iconSet('SHINY').noSmelting()
        .blast({ temp: COIL_TEMPS.NAQUADAH, eut: LuV, duration: 4000 })
        //.unify({ gemFlawless: true, gemExquisite: true, gem: 'allthetweaks:atm_star', block: 'allthetweaks:atm_star_block' }),
        .unify({ ingot: 'allthetweaks:atm_star', block: 'allthetweaks:atm_star_block', nugget: 'allthetweaks:atm_star_shard' }),
    
    new MaterialDef('atm_trio')
        .dust().ingot().color(0x9A9F7C).iconSet('SHINY').components('1x allthemodium, 1x vibranium, 1x unobtainium').formula('⟡≋⬙'),

    new MaterialDef('unobtainium_allthemodium_alloy')
        .dust().ingot().color(0xBD5D5E).iconSet('SHINY').components('1x unobtainium, 1x allthemodium').formula('⬙⟡')
        .unify({ dust: 'allthemodium:unobtainium_allthemodium_alloy_dust', ingot: 'allthemodium:unobtainium_allthemodium_alloy_ingot', block: 'allthemodium:unobtainium_allthemodium_alloy_block' }),
    new MaterialDef('unobtainium_vibranium_alloy')
        .dust().ingot().color(0x35679D).iconSet('SHINY').components('1x unobtainium, 1x vibranium').formula('⬙≋')
        .unify({ dust: 'allthemodium:unobtainium_vibranium_alloy_dust', ingot: 'allthemodium:unobtainium_vibranium_alloy_ingot', block: 'allthemodium:unobtainium_vibranium_alloy_block' }),
    new MaterialDef('vibranium_allthemodium_alloy')
        .dust().ingot().color(0x679158).iconSet('SHINY').components('1x vibranium, 1x allthemodium').formula('≋⟡')
        .unify({ dust: 'allthemodium:vibranium_allthemodium_alloy_dust', ingot: 'allthemodium:vibranium_allthemodium_alloy_ingot', block: 'allthemodium:vibranium_allthemodium_alloy_block' }),

    new MaterialDef('dark_matter')
        .cable({ voltage: 536870912, loss: 2 })
        .color(0x3b173f).iconSet('NETHERSTAR').ingot().dust().fluid().materialsAll().singularity().pipe()
        .unify({ block: 'projecte:dark_matter_block', ingot: 'projecte:dark_matter' }),

    new MaterialDef('red_matter')
        .cable({ voltage: 2147483647, loss: 2 })
        .color(0x7a0606).iconSet('NETHERSTAR').ingot().dust().fluid().materialsAll().singularity().pipe()
        .unify({ block: 'projecte:red_matter_block', ingot: 'projecte:red_matter' }),
                    
    new MaterialDef('dark_gem').ore().gem()
        .byproducts(['coagulite', 'dark_gem','iron'])
        .color(0x262626).iconSet('NETHERSTAR').gem().flags(GTMaterialFlags.HIGH_SIFTER_OUTPUT)
        .unify({ gem: 'evilcraft:dark_gem', dust: 'evilcraft:dark_gem_crushed', block: 'evilcraft:dark_block', ore: 'evilcraft:dark_ore' }),
    
    new MaterialDef('bort').gem().ore().color(0x7C95B0).iconSet('DIAMOND')
        .components('1x carbon').formula('C').noDecomp()
        .flags(GTMaterialFlags.HIGH_SIFTER_OUTPUT)
        .byproducts(['graphite', 'diamond', 'pyrope'])
        .unify({ gem: 'silentgear:bort', block: 'silentgear:bort_block', ore: 'silentgear:bort_ore', oreDeepslate: 'silentgear:deepslate_bort_ore' }),

    new MaterialDef('arcane_crystal').gem().ore()
        .byproducts(['diamond', 'lapis', 'source'])
        .color(0x83A3F9).iconSet('DIAMOND').flags(GTMaterialFlags.HIGH_SIFTER_OUTPUT)
        .unify({ gem: 'forbidden_arcanus:arcane_crystal', dust: 'forbidden_arcanus:arcane_crystal_dust', block: 'forbidden_arcanus:arcane_crystal_block', ore: 'forbidden_arcanus:arcane_crystal_ore', oreDeepslate: 'forbidden_arcanus:deepslate_arcane_crystal_ore' }),

    new MaterialDef('stellarite').gem().ore()
        .byproducts(['nickel', 'cobalt', 'cooperite'])
        .color(0x6A6C5C).iconSet('NETHERSTAR')
        .unify({ gem: 'forbidden_arcanus:stellarite_piece', block: 'forbidden_arcanus:stellarite_block', ore: 'forbidden_arcanus:stella_arcanum' }),

    new MaterialDef('xpetrified').gem().ore()
        .byproducts(['lapis', 'amber', 'sculk'])
        .color(0xB7E45A).iconSet('EMERALD')
        .unify({ gem: 'forbidden_arcanus:xpetrified_orb', block: true, ore: 'forbidden_arcanus:xpetrified_ore' }),

    new MaterialDef('dimensional_shard').gem().ore(4)
        .byproducts(['ender_pearl', 'diamond', 'glowstone'])
        .color(0x7FC2C0).iconSet('DIAMOND')
        .unify({ gem: 'rftoolsbase:dimensionalshard', block: true, ore: 'rftoolsbase:dimensionalshard_overworld', oreNetherrack: 'rftoolsbase:dimensionalshard_nether', oreEndstone: 'rftoolsbase:dimensionalshard_end' }),

    new MaterialDef('resonating').dust().ingot().ore(7)
        .byproducts(['redstone', 'uraninite', 'glowstone'])
        .color(0x975858).iconSet('SHINY').flags(GTMaterialFlags.GENERATE_PLATE)
        .blast({ temp: 1700, eut: MV, duration: 400 })
        .unify({ plate: 'deepresonance:resonating_plate', ore: 'deepresonance:resonating_ore_stone', oreDeepslate: 'deepresonance:resonating_ore_deepslate', oreNetherrack: 'deepresonance:resonating_ore_nether', oreEndstone: 'deepresonance:resonating_ore_end' }),

    new MaterialDef('menril').color(0x71C6DD).iconSet('SHINY').ingot().fluid().flags(GTMaterialFlags.GENERATE_PLATE)
        .unify({ ingot: 'integrateddynamics:crystalized_menril_chunk', block: 'integrateddynamics:crystalized_menril_block', fluid: 'integrateddynamics:menril_resin' }),

    new MaterialDef('bitumen').dust().color(0x1F1A16).iconSet('DULL')
        .unify({ dust: 'thermal:bitumen', block: 'thermal:bitumen_block', dustSmall: true, dustTiny: true }),

    new MaterialDef('oil_sand').dust().ore().color(0x4A3B2A).iconSet('DULL')
        .unify({ oreSand: 'thermal:oil_sand', oreRedSand: 'thermal:oil_red_sand' })
        .byproducts(['bitumen', 'sulfur', 'carbon']),

    new MaterialDef('dark_power_gem')
        .color(0x2f0a0b).iconSet('NETHERSTAR').gem()
        .unify({ gemFlawless: true, gemExquisite: true, gem: 'evilcraft:dark_power_gem', block: 'evilcraft:dark_power_gem_block' }),

    new MaterialDef('umbral_steel').components('1x steel, 1x dark_gem').color(0x3A2457).iconSet('METALLIC').formula('FeDg').ingot().fluid().flags(GTMaterialFlags.GENERATE_PLATE).noSmelting().materialsBasic()
        .blast({ temp: COIL_TEMPS.CUPRONICKEL, eut: LV, duration: 400 }),

    new MaterialDef('spawner_scrap').dust().color(0x5B6E8F).iconSet('METALLIC').singularity(),

    new MaterialDef('chaos_plastic').color(0x222222).iconSet('SHINY').polymer(),

    new MaterialDef('organic_polymer').color(0x647B82).iconSet('SHINY').polymer(),

    new MaterialDef('fluorozirconic_composite').noDecomp().color(0x4DD0E1).iconSet('SHINY').polymer().components('1x zirconium, 6x fluorine, 2x carbon').formula('ZrF6C2'),

    new MaterialDef('fifth_element').noDecomp().color(0xFF6600).iconSet('SHINY').formula('EwEfEaEe').polymer().components('1x elemental_water, 1x elemental_fire, 1x elemental_air, 1x elemental_earth'),

    new MaterialDef('polyimide').color(0xB8631E).iconSet('DULL').polymer().noDecomp().components('1x pyromellitic_dianhydride, 1x oxydianiline').formula('C22H16N2O7'),

    new MaterialDef('hydrogen_selenide').fluid().gas().color(0xDCDCDC).iconSet('METALLIC').components('2x hydrogen, 1x selenium').formula('H2Se'),

    new MaterialDef('ozone').noDecomp().fluid().gas().color(0x3366FF).iconSet('FLUID').components('3x oxygen').formula('O3'),

    new MaterialDef('carbon_tetroxide').fluid().gas().color(0x36454F).iconSet('METALLIC').noDecomp().components('1x carbon, 4x oxygen').formula('CO4'),

    new MaterialDef('compressed_air').fluid().gas().color(0x80C8F0).iconSet('FLUID'),

    new MaterialDef('terrazine').fluid().gas().color(0x4B0082).iconSet('RADIOACTIVE'),

    new MaterialDef('white_chalk').fluid().gem().color(0xF2EEE4).iconSet('FLUID').noDecomp().noBlocks().unify({ gem: 'occultism:chalk_white' })
        .unify({ plate: true, block: true, gemFlawless: true, gemExquisite: true }),

    new MaterialDef('yellow_chalk').fluid().gem().color(0xFFD700).iconSet('FLUID').noDecomp().noBlocks().unify({ gem: 'occultism:chalk_gold' })
        .unify({ plate: true, block: true, gemFlawless: true, gemExquisite: true }),

    new MaterialDef('purple_chalk').fluid().gem().color(0x9D00FF).iconSet('FLUID').noDecomp().noBlocks().unify({ gem: 'occultism:chalk_purple' })
        .unify({ plate: true, block: true, gemFlawless: true, gemExquisite: true }),

    new MaterialDef('red_chalk').fluid().gem().color(0xFF0000).iconSet('FLUID').noDecomp().noBlocks().unify({ gem: 'occultism:chalk_red' })
        .unify({ plate: true, block: true, gemFlawless: true, gemExquisite: true }),

    new MaterialDef('orange_chalk').fluid().gem().color(0xFFA500).iconSet('FLUID').noDecomp().noBlocks().unify({ gem: 'occultism:chalk_orange' })
        .unify({ plate: true, block: true, gemFlawless: true, gemExquisite: true }),

    new MaterialDef('magenta_chalk').fluid().gem().color(0xFF00FF).iconSet('FLUID').noDecomp().noBlocks().unify({ gem: 'occultism:chalk_magenta' })
        .unify({ plate: true, block: true, gemFlawless: true, gemExquisite: true }),

    new MaterialDef('light_blue_chalk').fluid().gem().color(0xADD8E6).iconSet('FLUID').noDecomp().noBlocks().unify({ gem: 'occultism:chalk_light_blue' })
        .unify({ plate: true, block: true, gemFlawless: true, gemExquisite: true }),

    new MaterialDef('lime_chalk').fluid().gem().color(0x00FF00).iconSet('FLUID').noDecomp().noBlocks().unify({ gem: 'occultism:chalk_lime' })
        .unify({ plate: true, block: true, gemFlawless: true, gemExquisite: true }),

    new MaterialDef('pink_chalk').fluid().gem().color(0xFFC0CB).iconSet('FLUID').noDecomp().noBlocks().unify({ gem: 'occultism:chalk_pink' })
        .unify({ plate: true, block: true, gemFlawless: true, gemExquisite: true }),

    new MaterialDef('gray_chalk').fluid().gem().color(0x808080).iconSet('FLUID').noDecomp().noBlocks().unify({ gem: 'occultism:chalk_gray' })
        .unify({ plate: true, block: true, gemFlawless: true, gemExquisite: true }),

    new MaterialDef('light_gray_chalk').fluid().gem().color(0xD3D3D3).iconSet('FLUID').noDecomp().noBlocks().unify({ gem: 'occultism:chalk_light_gray' })
        .unify({ plate: true, block: true, gemFlawless: true, gemExquisite: true }),

    new MaterialDef('cyan_chalk').fluid().gem().color(0x00FFFF).iconSet('FLUID').noDecomp().noBlocks().unify({ gem: 'occultism:chalk_cyan' })
        .unify({ plate: true, block: true, gemFlawless: true, gemExquisite: true }),

    new MaterialDef('blue_chalk').fluid().gem().color(0x0000FF).iconSet('FLUID').noDecomp().noBlocks().unify({ gem: 'occultism:chalk_blue' })
        .unify({ plate: true, block: true, gemFlawless: true, gemExquisite: true }),

    new MaterialDef('brown_chalk').fluid().gem().color(0x8B4513).iconSet('FLUID').noDecomp().noBlocks().unify({ gem: 'occultism:chalk_brown' })
        .unify({ plate: true, block: true, gemFlawless: true, gemExquisite: true }),

    new MaterialDef('green_chalk').fluid().gem().color(0x008000).iconSet('FLUID').noDecomp().noBlocks().unify({ gem: 'occultism:chalk_green' })
        .unify({ plate: true, block: true, gemFlawless: true, gemExquisite: true }),

    new MaterialDef('black_chalk').fluid().gem().color(0x000000).iconSet('FLUID').noDecomp().noBlocks().unify({ gem: 'occultism:chalk_black' })
        .unify({ plate: true, block: true, gemFlawless: true, gemExquisite: true }),

    new MaterialDef('sugar_water').noDecomp().fluid().color(0xE8D9A0).iconSet('FLUID').formula('C48H90O45').components('4x sugar, 1x distilled_water'),

    new MaterialDef('cognizant_sanguine_ichor').fluid().color(0x6A0DAD).iconSet('FLUID'),

    new MaterialDef('stellar_sanguine_plasma').fluid().color(0xE0FFFF).iconSet('FLUID'),

    new MaterialDef('resonant_sanguine_void').fluid().color(0x191970).iconSet('FLUID'),

    new MaterialDef('insanium_infused_singularity').fluid().color(0x5e00a8).iconSet('DULL'),

    new MaterialDef('aetheric_sanguine_singularity').fluid().color(0xFFD700).iconSet('DULL'),

    new MaterialDef('refined_sanguine_plasma').fluid().color(0xFF4500).iconSet('FLUID'),

    new MaterialDef('liquid_draconic_essence').fluid().color(0xFF8C00).iconSet('FLUID'),

    new MaterialDef('gt_cracked_lpg').fluid().color(0xE1E1AF).iconSet('FLUID'),

    new MaterialDef('gt_cracked_kerosene').fluid().color(0xFFB300).iconSet('FLUID'),

    new MaterialDef('liquid_vengeance').fluid().color(0xB197C2).iconSet('FLUID'),

    new MaterialDef('saturated_life_fertilizer').fluid().color(0x4CAF50).iconSet('FLUID'),

    new MaterialDef('liquid_fertilizer').fluid().color(0x241105).iconSet('FLUID'),

    new MaterialDef('picoline').fluid().color(0x9E9B54).iconSet('FLUID').formula('C6H7N').components('6x carbon, 7x hydrogen, 1x nitrogen'),

    new MaterialDef('cyanopyridine').noDecomp().fluid().color(0x4A6B82).iconSet('FLUID').formula('C6H4N2').components('6x carbon, 4x hydrogen, 2x nitrogen'),

    new MaterialDef('acetaldehyde').noDecomp().fluid().color(0xC2B280).iconSet('FLUID').formula('C2H4O').components('1x ethylene, 1x oxygen')
        .unify({ fluid: 'immersiveengineering:acetaldehyde' }),

    new MaterialDef('primordial_sanguine_plasma').fluid().color(0x2E2E2E).iconSet('FLUID'),

    new MaterialDef('primordial_cosmic_soup').fluid().color(0xBF00FF).iconSet('FLUID'),

    new MaterialDef('unrefined_white_blood').fluid().color(0xF5F5FF).iconSet('FLUID'),

    new MaterialDef('ethereal_white_blood').fluid().color(0xF2EEFF).iconSet('FLUID'),

    new MaterialDef('unrefined_red_blood').fluid().color(0x8B0000).iconSet('FLUID'),

    new MaterialDef('liquid_pain_and_suffering').fluid().color(0x4B0082).iconSet('FLUID'),

    new MaterialDef('energized_glowing_catalyst').fluid().color(0xFFFACD).iconSet('FLUID'),

    new MaterialDef('destabilized_red_catalyst').fluid().color(0xFF0000).iconSet('FLUID'),

    new MaterialDef('essence_of_creation').fluid().color(0x7FFFD4).iconSet('FLUID'),

    new MaterialDef('essence_of_destruction').fluid().color(0x2F4F4F).iconSet('FLUID'),

    new MaterialDef('stable_life_essence').fluid().color(0xFF69B4).iconSet('FLUID'),

    new MaterialDef('saturated_tau').fluid().color(0xFF8C00).iconSet('FLUID'),

    new MaterialDef('liquid_dragon_breath').fluid().color(0xe577e3).iconSet('FLUID'),

    new MaterialDef('liquid_chaos').fluid().color(0x111111).iconSet('FLUID'),

    new MaterialDef('radioactive_acetate_slurry').fluid().color(0x99FF33).iconSet('RADIOACTIVE'),

    new MaterialDef('mixed_radioactive_concentrate').fluid().color(0xCCFF66).iconSet('FLUID'),

    new MaterialDef('diluted_acetic_acid').fluid().color(0xDDDDDD).iconSet('FLUID').noDecomp().formula('(C2H4O2)(H2O)').components('1x acetic_acid, 1x water'),

    new MaterialDef('radium_acetate').fluid().color(0xFFCC00).iconSet('FLUID').noDecomp().formula('Ra(C2H3O2)2').components('2x acetic_acid, 1x radium'),

    new MaterialDef('astatine_acetate').fluid().color(0x800080).iconSet('FLUID').noDecomp().formula('At(C2H3O2)2').components('2x acetic_acid, 1x astatine'),

    new MaterialDef('francium_acetate').fluid().color(0xFFF2DC).iconSet('FLUID').noDecomp().formula('Fr(C2H3O2)2').components('2x acetic_acid, 1x francium'),

    new MaterialDef('thorium_phosphate_solution').fluid().color(0x4B3621).iconSet('RADIOACTIVE').noDecomp().formula('ThPO6').components('1x thorium, 1x phosphorus, 6x oxygen'),

    new MaterialDef('germanium_tetrachloride').fluid().color(0x73877B).iconSet('FLUID').noDecomp().formula('GeCl4').components('1x germanium, 4x chlorine'),

    new MaterialDef('tellurous_acid').fluid().color(0x9FB6CD).iconSet('FLUID').noDecomp().formula('H2TeO3').components('2x hydrogen, 1x tellurium, 3x oxygen'),

    new MaterialDef('sodium_tellurite_solution').noDecomp().fluid().color(0xEEF2F5).iconSet('FLUID').formula('(Na2TeO3)(H2O)').components('2x sodium, 1x tellurium, 3x oxygen, 1x water'),

    new MaterialDef('peroxodisulfuric_acid').fluid().color(0xCCDDFF).iconSet('FLUID').formula('H2S2O8').components('2x sulfur, 6x oxygen, 2x hydrogen_peroxide'),

    new MaterialDef('sodium_germanate_solution').noDecomp().fluid().color(0xE8DCC8).iconSet('FLUID').formula('(Na2GeO3)(H2O)').components('2x sodium, 1x germanium, 3x oxygen, 1x water'),

    new MaterialDef('perrhenic_acid').fluid().color(0xDCD0FF).iconSet('FLUID').noDecomp().formula('HReO4').components('1x hydrogen, 1x rhenium, 4x oxygen'),

    new MaterialDef('unrefined_xylene').fluid().color(0xDEC77E).iconSet('FLUID'),

    new MaterialDef('rhenate_blend_fuel').fluid().color(0xCC6633).iconSet('FLUID'),

    new MaterialDef('xylene').fluid().color(0xEBD078).iconSet('FLUID'),

    new MaterialDef('sanguine_concentrate').fluid().color(0x8A0303).iconSet('FLUID'),

    new MaterialDef('conduit_binder').fluid().color(0x9D9A8D).iconSet('FLUID'),

    new MaterialDef('hexafluorozirconic_acid').fluid().color(0xCCFFFF).iconSet('FLUID').noDecomp().formula('H2ZrF6').components('2x hydrogen, 1x zirconium, 6x fluorine'),

    new MaterialDef('refined_seed_oil').fluid().color(0xE6E600).iconSet('FLUID'),

    new MaterialDef('crystallized_oil').fluid().color(0xFFFFF0).iconSet('FLUID'),

    new MaterialDef('empowered_oil').fluid().color(0xFFA500).iconSet('FLUID'),

    new MaterialDef('poison_agent').fluid().color(0x4A154B).iconSet('FLUID'),

    new MaterialDef('paralytic_agent').fluid().color(0x2D0C35).iconSet('FLUID').noDecomp(),

    new MaterialDef('mind_control_serum').noDecomp().fluid().color(0x00FFFF).iconSet('FLUID').formula('TzMna').components('1x terrazine, 1x mind_numbing_agent'),

    new MaterialDef('concentrated_dark_matter').fluid().color(0x1A0033).iconSet('FLUID').noDecomp().formula('CsH2O').components('1x caesium, 1x water'),

    new MaterialDef('activated_carbon_slurry').noDecomp().fluid().color(0x1A1A1A).iconSet('DULL').formula('CZnHCl').components('1x activated_carbon, 1x zinc, 1x hydrochloric_acid'),

    new MaterialDef('water_stage_1').noDecomp().fluid().color(0x33A1DE).iconSet('FLUID').formula('H2O').components('1x water').placeable(),

    new MaterialDef('water_stage_2').noDecomp().fluid().color(0x3366FF).iconSet('FLUID').formula('H2O').components('1x water').placeable(),

    new MaterialDef('water_stage_3').noDecomp().fluid().color(0x4682B4).iconSet('FLUID').formula('H2O').components('1x water').placeable(),

    new MaterialDef('water_stage_4').noDecomp().fluid().color(0x5F9EA0).iconSet('FLUID').formula('H2O').components('1x water').placeable(),

    new MaterialDef('water_stage_5').noDecomp().fluid().color(0xAFEEEE).iconSet('FLUID').formula('H2O').components('1x water').placeable(),

    new MaterialDef('water_stage_6').noDecomp().fluid().color(0x87CEEB).iconSet('FLUID').formula('H2O').components('1x water').placeable(),

    new MaterialDef('polyaluminium_chloride').fluid().color(0xCCCCCC).iconSet('DULL').noDecomp().formula('Al2(OH)3Cl3').components('2x aluminium_hydroxide, 3x hydrochloric_acid'),

    new MaterialDef('spent_flocculant_slurry').fluid().color(0x555555).iconSet('DULL').noDecomp().formula('Al2(OH)3Cl3').components('1x polyaluminium_chloride'),

    new MaterialDef('super_coolant').fluid().color(0x82C4E5).iconSet('FLUID').placeable(),

    new MaterialDef('hydraulic_fluid').fluid().color(0xD9822B).iconSet('FLUID').noDecomp(),

    new MaterialDef('purest_water').noDecomp().fluid().color(0x00BFFF).iconSet('FLUID').formula('H2O').components('1x water'),

    new MaterialDef('inert_gas_mixture').fluid().color(0x8899A6).iconSet('FLUID'),

    new MaterialDef('ionized_oxygen').fluid().color(0x3399FF).iconSet('FLUID'),

    new MaterialDef('niobium_pentachloride').fluid().color(0xFFF0C1).iconSet('FLUID').formula('NbCl5').components('1x niobium, 5x chlorine'),

    new MaterialDef('mixed_rare_earth_sulfate').fluid().color(0x8B7355).iconSet('FLUID').noDecomp().formula('YCeUTiFeS5O20').components('1x yttrium, 1x cerium, 1x uranium, 1x titanium, 1x iron, 5x sulfur, 20x oxygen'),

    new MaterialDef('light_rare_earth_sulfate').fluid().color(0xA89680).iconSet('FLUID').noDecomp().formula('YCeUTiNa3S5O20').components('1x yttrium, 1x cerium, 1x uranium, 1x titanium, 3x sodium, 5x sulfur, 20x oxygen'),

    new MaterialDef('heavy_rare_earth_sulfate').fluid().color(0x9C8A6E).iconSet('FLUID').noDecomp().formula('YCeUNa7S5O20').components('1x yttrium, 1x cerium, 1x uranium, 7x sodium, 5x sulfur, 20x oxygen'),

    new MaterialDef('final_rare_earth_sulfate').fluid().color(0x8C7B6A).iconSet('FLUID').noDecomp().formula('YCeNa13S5O23H6').components('1x yttrium, 1x cerium, 13x sodium, 5x sulfur, 23x oxygen, 6x hydrogen'),

    new MaterialDef('rare_earth_leach_residue').fluid().color(0xB8A8C8).iconSet('FLUID').noDecomp().formula('LaMgO3H3').components('1x lanthanum, 1x magnesium, 3x oxygen, 3x hydrogen'),

    new MaterialDef('alfheim_portal_fluid').fluid().color(0x66FF33).iconSet('FLUID').noDecomp(),

    new MaterialDef('tetrachloroethylene').fluid().color(0xF0F4F8).iconSet('FLUID').formula('C2Cl4').components('4x chlorine, 2x carbon'),

    new MaterialDef('rocket_fuel_stage_1').fluid().color(0x8A9A5B).iconSet('FLUID'),

    new MaterialDef('rocket_fuel_stage_2').fluid().color(0xE8F4F8).iconSet('FLUID'),

    new MaterialDef('rocket_fuel_stage_3').fluid().color(0xC4D7D1).iconSet('FLUID'),

    new MaterialDef('rocket_fuel_stage_4').fluid().color(0xFFF176).iconSet('FLUID'),

    new MaterialDef('ethylene_oxide').noDecomp().fluid().color(0xEAF2F8).iconSet('FLUID').formula('C2H4O').components('1x ethylene, 1x oxygen'),

    new MaterialDef('phenylacetaldehyde').noDecomp().fluid().color(0xFFF5D6).iconSet('FLUID').formula('C8H8O').components('1x phenyl, 1x acetaldehyde'),

    new MaterialDef('phenylalanine_nitrile').fluid().color(0xD4A373).iconSet('FLUID').noDecomp().formula('C9H10N2').components('9x carbon, 10x hydrogen, 2x nitrogen'),

    new MaterialDef('phenolic_resin').fluid().color(0x5C2E16).iconSet('FLUID').noDecomp().formula('C7H6O2').components('7x carbon, 6x hydrogen, 2x oxygen')
        .unify({ fluid: 'immersiveengineering:phenolic_resin' }),

    new MaterialDef('eucalyptus_oil').fluid().color(0xD4E8A8).iconSet('FLUID').noDecomp(),

    new MaterialDef('cineole').noDecomp().fluid().color(0xEAF6E4).iconSet('FLUID').formula('C10H18O').components('10x carbon, 18x hydrogen, 1x oxygen'),

    new MaterialDef('pinene').noDecomp().fluid().color(0xF2F0D8).iconSet('FLUID').formula('C10H16').components('10x carbon, 16x hydrogen'),

    new MaterialDef('exo_pinane_dimer').fluid().color(0xF7EFC8).iconSet('FLUID').noDecomp().formula('C20H36').components('20x carbon, 36x hydrogen'),

    new MaterialDef('terpene_jet_fuel').fluid().color(0xE8C547).iconSet('FLUID').noDecomp(),

    new MaterialDef('boron_slurry_fuel').fluid().color(0x5E5A3A).iconSet('FLUID').noDecomp(),

    new MaterialDef('pinene_dimer').fluid().color(0xD9C27A).iconSet('FLUID').noDecomp().formula('C20H32').components('20x carbon, 32x hydrogen'),

    new MaterialDef('hydrogenated_pinene_dimer').fluid().color(0xF0E6B8).iconSet('FLUID').noDecomp().formula('C20H36').components('20x carbon, 36x hydrogen'),

    new MaterialDef('isobornyl_acetate').fluid().color(0xEDE8D0).iconSet('FLUID').noDecomp().formula('C12H20O2').components('12x carbon, 20x hydrogen, 2x oxygen'),

    new MaterialDef('necrotic_acid').fluid().color(0x6B7A3A).iconSet('FLUID').formula('Ba4C4O24Ntr12NsH12N4Cl8Ca5P3S3').components('4x witherite, 1x nether_star, 4x aqua_regia, 1x necrotic'),

    new MaterialDef('chloroprene').fluid().color(0xE0E8C8).iconSet('FLUID').noDecomp().formula('C4H6Cl').components('1x butadiene, 1x chlorine'),

    new MaterialDef('adiponitrile').fluid().color(0xD9D3E0).iconSet('FLUID').noDecomp().formula('C6H20N4O7').components('1x adipic_acid, 2x ammonia'),

    new MaterialDef('oxydianiline').fluid().color(0xD9C7A8).iconSet('FLUID').noDecomp().formula('C12H14N2O').components('2x aniline, 1x oxygen'),

    new MaterialDef('cyclohexanone').fluid().color(0xE0D8C0).iconSet('FLUID').noDecomp().formula('C6H12O').components('1x cyclohexane, 1x oxygen'),

    new MaterialDef('thermal_coolant').noDecomp().fluid().color(0x8EE3F0).iconSet('FLUID').formula('H2OGc').components('1x water_stage_4, 1x gelid_cryotheum').placeable(),

    new MaterialDef('aniline').noDecomp().fluid().color(0xC9A876).iconSet('FLUID').formula('C6H5NH2').components('1x nitrobenzene, 3x hydrogen'),

    new MaterialDef('nitroaniline').noDecomp().fluid().color(0xE0B840).iconSet('FLUID').formula('C6H6N2O2').components('1x aniline, 1x nitration_mixture'),

    new MaterialDef('para_phenylenediamine').noDecomp().dust().fluid().color(0xB89060).iconSet('FLUID').formula('C6H8N2').components('1x nitroaniline, 3x hydrogen'),

    new MaterialDef('p_xylene').fluid().color(0xEBD078).iconSet('FLUID').formula('C8H10'),

    new MaterialDef('cobalt_naphthenate').fluid().color(0x6E5A30).iconSet('FLUID').noDecomp(),

    new MaterialDef('terephthalic_acid').noDecomp().fluid().color(0xF0F0E8).iconSet('FLUID').formula('C8H6O4').components('1x p_xylene, 3x oxygen'),

    new MaterialDef('dimethyl_terephthalate').noDecomp().fluid().color(0xE8E0C8).iconSet('FLUID').formula('C10H10O4').components('1x terephthalic_acid, 2x methanol'),

    new MaterialDef('sulfur_dichloride').fluid().color(0xC8A840).iconSet('FLUID').formula('SCl2').components('1x sulfur, 2x chlorine'),

    new MaterialDef('thionyl_chloride').fluid().color(0xE8D8A0).iconSet('FLUID').noDecomp().formula('SOCl2').components('1x sulfur_dichloride, 1x oxygen'),

    new MaterialDef('terephthaloyl_chloride').dust().fluid().color(0xD8D0C0).iconSet('FLUID').noDecomp().formula('C8H4Cl2O2').components('1x dimethyl_terephthalate, 1x thionyl_chloride'),

    new MaterialDef('methylamine').noDecomp().fluid().color(0xE0E0D0).iconSet('FLUID').formula('CH5N').components('1x carbon, 5x hydrogen, 1x nitrogen'),

    new MaterialDef('gamma_butyrolactone').fluid().color(0xEEE8D0).iconSet('FLUID').formula('C4H6O2'),

    new MaterialDef('n_methylpyrrolidone').noDecomp().fluid().color(0xF5EED8).iconSet('FLUID').formula('C5H9NO').components('1x methylamine, 1x gamma_butyrolactone'),

    new MaterialDef('tetrahydrofuran').fluid().color(0xE8F4F8).iconSet('FLUID').noDecomp().formula('C4H8O').components('1x gamma_butyrolactone, 1x water'),

    new MaterialDef('liquid_crystal_kevlar').fluid().color(0xC8A030).iconSet('FLUID').noDecomp().formula('C14H12Cl2N2O2').components('1x para_phenylenediamine, 1x terephthaloyl_chloride'),

    new MaterialDef('diaminodiphenylmethane').fluid().color(0xC8B090).iconSet('FLUID').noDecomp().formula('C7H9NO').components('1x aniline, 1x formaldehyde'),

    new MaterialDef('phosgene').fluid().color(0xC0C8C0).iconSet('FLUID').noDecomp().formula('COCl2').components('1x carbon_monoxide, 2x chlorine'),

    new MaterialDef('diphenylmethane_diisocyanate').dust().fluid().color(0xD0C8B8).iconSet('FLUID').noDecomp().formula('C8H9NO2Cl2').components('1x diaminodiphenylmethane, 1x phosgene'),

    new MaterialDef('ethylene_glycol').noDecomp().fluid().color(0xEEE0C0).iconSet('FLUID').formula('C2H6O2').components('1x ethylene, 2x oxygen, 2x hydrogen'),

    new MaterialDef('pentaerythritol').noDecomp().dust().fluid().color(0xF8F8F0).iconSet('DULL').formula('C5H12O4').components('4x formaldehyde'),

    new MaterialDef('kevlar_catalyst').dust().fluid().color(0x707888).iconSet('DULL').noDecomp(),

    new MaterialDef('polyurethane_resin').fluid().color(0xB09850).iconSet('FLUID').noDecomp().formula('C10H15NO4Cl2').components('1x diphenylmethane_diisocyanate, 1x ethylene_glycol'),

    new MaterialDef('maleic_anhydride').fluid().color(0xE8D040).iconSet('FLUID').noDecomp().formula('C4H2O3').components('1x benzene, 3x oxygen'),

    new MaterialDef('butanol').fluid().color(0xEBDCA0).iconSet('FLUID').formula('C4H9OH'),

    new MaterialDef('restonia').element('restonia').color(0xff0000).iconSet('RUBY').polymer(),

    new MaterialDef('palis').element('palis').color(0x1a237e).iconSet('LAPIS').polymer(),

    new MaterialDef('diamatine').element('diamatine').color(0x4fc3f7).iconSet('DIAMOND').polymer(),

    new MaterialDef('void_crystal').element('void_crystal').color(0x212121).iconSet('LIGNITE').polymer(),

    new MaterialDef('emeradic').element('emeradic').color(0x00e676).iconSet('EMERALD').polymer(),

    new MaterialDef('enori').element('enori').color(0xf5f5f5).iconSet('QUARTZ').polymer(),

    new MaterialDef('black_quartz').element('black_quartz').color(0x000000).iconSet('QUARTZ').polymer(),

    new MaterialDef('empowered_restonia').element('restonia').color(0xff4d4d).iconSet('RUBY').polymer(),

    new MaterialDef('empowered_palis').element('palis').color(0x534bae).iconSet('LAPIS').polymer(),

    new MaterialDef('empowered_diamatine').element('diamatine').color(0x8bf6ff).iconSet('DIAMOND').polymer(),

    new MaterialDef('empowered_void_crystal').element('void_crystal').color(0x484848).iconSet('LIGNITE').polymer(),

    new MaterialDef('empowered_emeradic').element('emeradic').color(0x66ffa6).iconSet('EMERALD').polymer(),

    new MaterialDef('empowered_enori').element('enori').color(0xf5f5f5).iconSet('QUARTZ').polymer(),

    new MaterialDef('magebloom').dust().color(0xc14bfc).iconSet('DULL'),

    new MaterialDef('zirconium_lattice').noDecomp().dust().color(0x9FAFB5).iconSet('METALLIC').formula('Zr4NbIr').components('4x zirconium, 1x niobium, 1x iridium'),

    new MaterialDef('plascrete').dust().color(0xCED4D5).iconSet('DULL'),

    new MaterialDef('lanthanum_fluoride').dust().color(0xE8E8E8).iconSet('DULL').noDecomp().formula('LaF3').components('1x lanthanum, 3x fluorine'),

    new MaterialDef('lanthanum_hydroxide').dust().color(0xE8E0F0).iconSet('DULL').noDecomp().formula('La(OH)3').components('1x lanthanum, 3x oxygen, 3x hydrogen'),

    new MaterialDef('uranium_trioxide').dust().color(0xB8860B).iconSet('RADIOACTIVE').noDecomp().formula('UO3').components('1x uranium, 3x oxygen'),

    new MaterialDef('titanium_hydroxide').dust().color(0xF0F0F0).iconSet('DULL').noDecomp().formula('Ti(OH)4').components('1x titanium, 4x oxygen, 4x hydrogen'),

    new MaterialDef('titanium_dioxide').dust().color(0xCCD6DA).iconSet('DULL').formula('TiO2').components('1x titanium, 2x oxygen'),

    new MaterialDef('titanium_carbonitride').dust().color(0x8A7F5C).iconSet('METALLIC').formula('TiO2C3N').components('1x titanium_dioxide, 3x carbon, 1x nitrogen'),

    new MaterialDef('cermet_blend').noDecomp().dust().color(0x9C9690).iconSet('METALLIC').formula('Ti4O8C12N4Ni2Mo').components('4x titanium_carbonitride, 2x nickel, 1x molybdenum'),

    new MaterialDef('phantom_membrane').dust().color(0xC1B79F).iconSet('DULL'),

    new MaterialDef('cerium_chloride').dust().color(0xE0DED0).iconSet('METALLIC').formula('CeCl2').components('1x cerium, 2x chlorine'),

    new MaterialDef('carbonate').noDecomp().dust().color(0xF4F4F4).iconSet('DULL').formula('CO3').components('1x carbon, 3x oxygen'),

    new MaterialDef('strontium_sulfide').dust().color(0xD1D7DC).iconSet('METALLIC').noDecomp().formula('SrS').components('1x strontium, 1x sulfur'),

    new MaterialDef('strontium_chloride').dust().color(0xD1D7DC).iconSet('METALLIC').formula('SrCl2').components('1x strontium, 2x chlorine'),

    new MaterialDef('strontium_carbonate').dust().color(0xE2E5DC).iconSet('DULL').noDecomp().formula('SrCO3').components('1x strontium, 1x carbon, 3x oxygen'),

    new MaterialDef('sodium_tellurite').dust().color(0xF0F8FF).iconSet('DULL').noDecomp().formula('Na2TeO3').components('2x sodium, 1x tellurium, 3x oxygen'),

    new MaterialDef('tellurium_dioxide').dust().color(0xDEDFE1).iconSet('DULL').noDecomp().formula('TeO2').components('1x tellurium, 2x oxygen'),

    new MaterialDef('sodium_sulfate').dust().color(0xF5F5F5).iconSet('DULL').formula('Na2SO4').components('2x sodium, 1x sulfur, 4x oxygen'),

    new MaterialDef('germanium_dioxide').dust().color(0xEEF2F7).iconSet('DULL').noDecomp().formula('GeO2').components('1x germanium, 2x oxygen'),

    new MaterialDef('germanium_sulfate').dust().color(0xE8ECEF).iconSet('DULL').noDecomp().formula('Ge(SO4)2').components('1x germanium, 2x sulfur, 8x oxygen'),

    new MaterialDef('sodium_perrhenate').dust().color(0xE6E6FA).iconSet('DULL').noDecomp().formula('NaReO4').components('1x sodium, 1x rhenium, 4x oxygen'),

    new MaterialDef('rhenium_heptasulfide').dust().color(0x2E2B2A).iconSet('DULL').noDecomp().formula('Re2S7').components('2x rhenium, 7x sulfur'),

    new MaterialDef('wollastonite').dust().color(0xF0F8FF).iconSet('DULL').formula('CaSiO3').components('1x calcium, 1x silicon, 3x oxygen'),

    new MaterialDef('calcium_zirconate').dust().color(0xE6E6FA).iconSet('DULL').noDecomp().formula('CaZrO3').components('1x calcium, 1x zirconium, 3x oxygen'),

    new MaterialDef('potassium_fluoride').dust().color(0xFFAAAA).iconSet('DULL').formula('KF').components('1x potassium, 1x fluorine'),

    new MaterialDef('calcium_fluoride').dust().fluid().color(0xFFFAFA).iconSet('DULL').formula('CaF2').components('1x calcium, 2x fluorine'),

    new MaterialDef('potassium_hexafluorozirconate').dust().color(0x99CCFF).iconSet('METALLIC').noDecomp().formula('K2ZrF6').components('2x potassium, 1x zirconium, 6x fluorine'),

    new MaterialDef('potassium_calcium_silicate').dust().color(0xD3D3D3).iconSet('DULL').noDecomp().formula('KCaSiFO3').components('1x potassium, 1x calcium, 1x silicon, 1x fluorine, 3x oxygen'),

    new MaterialDef('calcium_sulfide').dust().color(0xFFFFE0).iconSet('DULL').formula('CaS').components('1x calcium, 1x sulfur'),

    new MaterialDef('potassium_thorium_hexafluoride').dust().color(0xE6E6FA).iconSet('DULL').formula('K2ThF6').components('2x potassium, 1x thorium, 6x fluorine'),

    new MaterialDef('calcium_nitrate').dust().color(0xD3D3D3).iconSet('DULL').formula('Ca(NO3)2').components('1x calcium, 2x nitrogen, 6x oxygen'),

    new MaterialDef('berkelium_osmium_phosphate').dust().color(0x4B0082).iconSet('METALLIC').formula('BkOsPO4').components('1x berkelium, 1x osmium, 1x phosphorus, 4x oxygen'),

    new MaterialDef('dicalcium_trisilicate').dust().color(0xE0E0E0).iconSet('DULL').formula('Ca2Si3O8').components('2x calcium, 3x silicon, 8x oxygen'),

    new MaterialDef('calcium_sulfate').dust().color(0xF5F5DC).iconSet('DULL').noDecomp().formula('CaSO4').components('1x calcium, 1x sulfur, 4x oxygen'),

    new MaterialDef('silver_sulfate').dust().color(0xDCDCDC).iconSet('METALLIC').formula('Ag2SO4').components('2x silver, 1x sulfur, 4x oxygen'),

    new MaterialDef('sanguine_terraria').dust().color(0xFF8888).iconSet('METALLIC').formula('Bφ2BτB🜛Bδ').noDecomp().components('2x terrasteel, 1x elementium, 1x manasteel, 1x gaia'),

    new MaterialDef('soul_essence').dust().color(0x1A75FF).iconSet('SHINY'),

    new MaterialDef('mind_numbing_agent').dust().color(0x00FFCC).iconSet('DULL'),

    new MaterialDef('aluminium_hydroxide').dust().color(0xEEEEEE).iconSet('DULL').formula('Al(OH)3').components('1x aluminium, 3x oxygen, 3x hydrogen'),

    new MaterialDef('picolinic_acid').noDecomp().dust().color(0x7E57C2).iconSet('DULL').formula('C6H5NO2').components('6x carbon, 5x hydrogen, 1x nitrogen, 2x oxygen'),

    new MaterialDef('copper_ii_sulfate').dust().fluid().color(0x0F52BA).iconSet('METALLIC').formula('CuSO4').components('1x copper, 1x sulfur, 4x oxygen'),

    new MaterialDef('indium_iii_oxide').dust().fluid().color(0xFFF3B0).iconSet('DULL').noDecomp().formula('In2O3').components('2x indium, 3x oxygen'),

    new MaterialDef('indium_hydroxide').dust().color(0xF4F2E2).iconSet('DULL').noDecomp().formula('In(OH)3').components('1x indium, 3x oxygen, 3x hydrogen'),

    new MaterialDef('zinc_stannate').dust().color(0xF0F0F0).iconSet('DULL').noDecomp().formula('Zn2SnO4').components('2x zinc, 1x tin, 4x oxygen'),

    new MaterialDef('hafnium_silicide').dust().color(0xB0B0B0).iconSet('METALLIC').noDecomp().formula('HfSi').components('1x hafnium, 1x silicon'),

    new MaterialDef('rubidium_aluminium_sulfate').dust().color(0xEAF0F6).iconSet('DULL').noDecomp().formula('RbAl(SO4)2').components('1x rubidium, 1x aluminium, 2x sulfur, 8x oxygen'),

    new MaterialDef('rubidium_carbonate').dust().fluid().color(0xF5F5F5).iconSet('DULL').noDecomp().formula('Rb2CO3').components('2x rubidium, 1x carbon, 3x oxygen'),

    new MaterialDef('arsenic_acid').dust().fluid().color(0xF8F8F8).iconSet('DULL').noDecomp().formula('AsH3O4').components('1x arsenic, 3x hydrogen, 4x oxygen'),

    new MaterialDef('thallium_iodide').dust().color(0xFFF200).iconSet('METALLIC').noDecomp().formula('TlI').components('1x thallium, 1x iodine'),

    new MaterialDef('sodium_iodide').dust().color(0xF8F0D4).iconSet('DULL').formula('NaI').components('1x sodium, 1x iodine'),

    new MaterialDef('thallium_oxide').dust().color(0x3B2F2F).iconSet('DULL').noDecomp().formula('Tl2O').components('2x thallium, 1x oxygen'),

    new MaterialDef('thallium_sulfide').dust().color(0x2C2C2C).iconSet('METALLIC').noDecomp().formula('Tl2S').components('2x thallium, 1x sulfur'),

    new MaterialDef('thallium_sulfate').dust().color(0xEAF2E6).iconSet('DULL').noDecomp().formula('Tl2SO4').components('2x thallium, 1x sulfur, 4x oxygen'),

    new MaterialDef('thallium_carbonate').dust().color(0xF2EFE4).iconSet('DULL').noDecomp().formula('Tl2CO3').components('2x thallium, 1x carbon, 3x oxygen'),

    new MaterialDef('lead_chloride').dust().color(0xEBEBE6).iconSet('DULL').formula('PbCl2').components('1x lead, 2x chlorine'),

    new MaterialDef('scandium_oxide').dust().color(0xEEF0F4).iconSet('DULL').formula('Sc2O3').components('2x scandium, 3x oxygen'),

    new MaterialDef('beryllium_oxide').dust().color(0xEEF4EE).iconSet('DULL').formula('BeO').components('1x beryllium, 1x oxygen'),

    new MaterialDef('potassium_selenide').dust().color(0xE8E8E8).iconSet('DULL').formula('K2Se').components('2x potassium, 1x selenium'),

    new MaterialDef('stromeyerite').dust().color(0x4A4A4A).iconSet('METALLIC').formula('AgCuS').components('1x silver, 1x copper, 1x sulfur'),

    new MaterialDef('thallium_monoselenide').dust().color(0x5C5C5C).iconSet('METALLIC').noDecomp().formula('TlSe').components('1x thallium, 1x selenium'),

    new MaterialDef('caesium_hydroxide').dust().color(0xF0EEFA).iconSet('DULL').formula('CsOH').components('1x caesium, 1x oxygen, 1x hydrogen'),

    new MaterialDef('caesium_potassium_carbonate').dust().color(0xF5F5F5).iconSet('DULL').noDecomp().formula('CsKCO3').components('1x caesium, 1x potassium, 1x carbon, 3x oxygen'),

    new MaterialDef('iron_hydroxide').dust().color(0xB5651D).iconSet('DULL').formula('Fe(OH)3').components('1x iron, 3x oxygen, 3x hydrogen'),

    new MaterialDef('niobium_pentoxide').dust().color(0xFAFAFA).iconSet('DULL').noDecomp().formula('Nb2O5').components('2x niobium, 5x oxygen'),

    new MaterialDef('tantalum_dioxide').dust().color(0xC0C0C0).iconSet('METALLIC').noDecomp().formula('Ta2O2').components('2x tantalum, 2x oxygen'),

    new MaterialDef('manganese_heptoxide').dust().color(0x2F4F2F).iconSet('DULL').noDecomp().formula('Mn2O7').components('2x manganese, 7x oxygen'),

    new MaterialDef('lead_oxide').dust().color(0xE8DED1).iconSet('DULL').formula('PbO').components('1x lead, 1x oxygen'),

    new MaterialDef('tantalum_pentachloride').dust().fluid().color(0xF5DEB3).iconSet('DULL').noDecomp().formula('TaCl5').components('1x tantalum, 5x chlorine'),

    new MaterialDef('niobium_tantalum_residue').dust().color(0x2B2B2B).iconSet('METALLIC').noDecomp().formula('Nb2Ta2O4').components('2x niobium, 2x tantalum, 4x oxygen'),

    new MaterialDef('cerium_oxide').dust().color(0xF5DEB3).iconSet('DULL').formula('CeO2').components('1x cerium, 2x oxygen'),

    new MaterialDef('thorium_oxide').dust().color(0xe8e8e8).iconSet('DULL').formula('ThO2').components('1x thorium, 2x oxygen'),

    new MaterialDef('phenyl').noDecomp().dust().color(0x3A3A3A).iconSet('DULL').formula('C6H5').components('6x carbon, 5x hydrogen'),

    new MaterialDef('phenylalanine').dust().color(0xF8F9FA).iconSet('DULL').noDecomp().formula('C9H11NO2').components('9x carbon, 11x hydrogen, 1x nitrogen, 2x oxygen'),

    new MaterialDef('cineole_phosphate').dust().color(0xF8F6EE).iconSet('DULL').noDecomp().formula('(C10H18O)(H3PO4)').components('10x carbon, 21x hydrogen, 5x oxygen, 1x phosphorus'),

    new MaterialDef('camphene').dust().color(0xF5F5EE).iconSet('DULL').noDecomp().formula('C10H16').components('10x carbon, 16x hydrogen'),

    new MaterialDef('aluminium_chloride').dust().color(0xF5F5F0).iconSet('DULL').formula('AlCl3').components('1x aluminium, 3x chlorine'),

    new MaterialDef('isoborneol').dust().color(0xF8F8F2).iconSet('DULL').noDecomp().formula('C10H18O').components('10x carbon, 18x hydrogen, 1x oxygen'),

    new MaterialDef('camphor').dust().color(0xE8F0EA).iconSet('GLASS').noDecomp().formula('C10H16O').components('10x carbon, 16x hydrogen, 1x oxygen'),

    new MaterialDef('pgm_bio_ash').dust().color(0x8A8676).iconSet('DULL').noDecomp(),

    new MaterialDef('rare_earth_bio_ash').dust().color(0x857C8A).iconSet('DULL').noDecomp(),

    new MaterialDef('radium_bio_ash').dust().color(0x7D8A6E).iconSet('DULL').noDecomp(),

    new MaterialDef('indium_bio_ash').dust().color(0x6E6C86).iconSet('DULL').noDecomp(),

    new MaterialDef('amygdalin').dust().color(0xEFE4CC).iconSet('DULL').noDecomp().formula('C20H27NO11').components('20x carbon, 27x hydrogen, 1x nitrogen, 11x oxygen'),

    new MaterialDef('iodine_bio_ash').dust().color(0x6F5F7E).iconSet('DULL').noDecomp(),

    new MaterialDef('strontium_bio_ash').dust().color(0x8E6F6A).iconSet('DULL').noDecomp(),

    new MaterialDef('rhenium_bio_ash').dust().color(0x7E8288).iconSet('DULL').noDecomp(),

    new MaterialDef('tantalum_bio_ash').dust().color(0x6E7682).iconSet('DULL').noDecomp(),

    new MaterialDef('caesium_bio_ash').dust().color(0x8E8C9E).iconSet('DULL').noDecomp(),

    new MaterialDef('antimony_bio_ash').dust().color(0x5A5856).iconSet('DULL').noDecomp(),

    new MaterialDef('selenium_bio_ash').dust().color(0x8A5F52).iconSet('DULL').noDecomp(),

    new MaterialDef('tellurium_bio_ash').dust().color(0x7F7A62).iconSet('DULL').noDecomp(),

    new MaterialDef('lutetium_bio_ash').dust().color(0x7D7F8C).iconSet('DULL').noDecomp(),

    new MaterialDef('hafnium_bio_ash').dust().color(0x86787A).iconSet('DULL').noDecomp(),

    new MaterialDef('samarium_bio_ash').dust().color(0x8C7C5E).iconSet('DULL').noDecomp(),

    new MaterialDef('scandium_bio_ash').dust().color(0x7C8590).iconSet('DULL').noDecomp(),

    new MaterialDef('boron_bio_ash').dust().color(0x8B8475).iconSet('DULL').noDecomp(),

    new MaterialDef('uranium_bio_ash').dust().color(0x7E8A55).iconSet('DULL').noDecomp(),

    new MaterialDef('manganese_bio_ash').dust().color(0x6E5E66).iconSet('DULL').noDecomp(),

    new MaterialDef('magnesium_bio_ash').dust().color(0x7F8A78).iconSet('DULL').noDecomp(),

    new MaterialDef('lithium_bio_ash').dust().color(0x8E7276).iconSet('DULL').noDecomp(),

    new MaterialDef('nickel_bio_ash').dust().color(0x6F8070).iconSet('DULL').noDecomp(),

    new MaterialDef('zinc_bio_ash').dust().color(0x7C8086).iconSet('DULL').noDecomp(),

    new MaterialDef('tin_bio_ash').dust().color(0x828079).iconSet('DULL').noDecomp(),

    new MaterialDef('cobalt_bio_ash').dust().color(0x5E6A82).iconSet('DULL').noDecomp(),

    new MaterialDef('copper_bio_ash').dust().color(0x8A6E5A).iconSet('DULL').noDecomp(),

    new MaterialDef('lead_bio_ash').dust().color(0x67667A).iconSet('DULL').noDecomp(),

    new MaterialDef('chromium_bio_ash').dust().color(0x7A5C5C).iconSet('DULL').noDecomp(),

    new MaterialDef('silver_bio_ash').dust().color(0x8C8E92).iconSet('DULL').noDecomp(),

    new MaterialDef('iron_bio_ash').dust().color(0x7A5E50).iconSet('DULL').noDecomp(),

    new MaterialDef('titanium_bio_ash').dust().color(0x7E7A86).iconSet('DULL').noDecomp(),

    new MaterialDef('witherite').noDecomp().dust().color(0xD8D4B8).iconSet('ROUGH').formula('BaCO3Ntr3').components('1x barium, 1x carbon, 3x oxygen, 3x netherite'),

    new MaterialDef('bismuth_oxide').dust().color(0xE8D27A).iconSet('DULL').formula('Bi2O3').components('2x bismuth, 3x oxygen'),

    new MaterialDef('bismuth_germanate').dust().color(0xD9D9A8).iconSet('SHINY').formula('Bi4Ge3O12').components('2x bismuth_oxide, 3x germanium_dioxide'),

    new MaterialDef('copper_oxide').dust().color(0x3B2F2F).iconSet('DULL').formula('CuO').components('1x copper, 1x oxygen'),

    new MaterialDef('pyromellitic_dianhydride').noDecomp().dust().color(0xE8DFC0).iconSet('DULL').formula('C10H2O6').components('10x carbon, 2x hydrogen, 6x oxygen'),

    new MaterialDef('adipic_acid').dust().color(0xDED1A0).iconSet('DULL').noDecomp().formula('C6H14N2O7').components('1x cyclohexanone, 2x nitric_acid'),

    new MaterialDef('hexamethylenediamine').dust().color(0xDDE8D0).iconSet('DULL').noDecomp().formula('C6H24N4O7').components('1x adiponitrile, 4x hydrogen'),

    new MaterialDef('neoprene').dust().color(0xA67C52).iconSet('DULL').noDecomp().formula('C16H24Cl4').components('4x chloroprene'),

    new MaterialDef('nylon').dust().color(0xE8DFC8).iconSet('DULL').noDecomp().formula('C12H38N6O14').components('1x adipic_acid, 1x hexamethylenediamine'),

    new MaterialDef('bismuth_telluride').dust().gem().fluid().color(0x4B4F5C).iconSet('METALLIC').formula('Bi2Te3').components('2x bismuth, 3x tellurium'),

    new MaterialDef('cubic_zirconia').dust().gem().fluid().color(0xD8ECF2).iconSet('DIAMOND').formula('ZrO2').components('1x zirconium, 2x oxygen'),

    //cables might be redundant   
    new MaterialDef('hellforged').ore().element('hellforged').color(0xC1D5EC).iconSet('METALLIC').ingot().fluid().materialsAll().singularity()
        .byproducts(['coagulite', 'gold', 'hellforged'])
        .unify({ block: 'bloodmagic:dungeon_metal', dust: 'bloodmagic:sand_hellforged', ingot: 'bloodmagic:ingot_hellforged', rawOre: 'bloodmagic:rawdemonite', ore: 'bloodmagic:dungeon_ore' }),

    new MaterialDef('iesnium').ore().element('iesnium').color(0x9FD1FF).iconSet('METALLIC').ingot().fluid().materialsAll().singularity()
        .byproducts(['silver', 'obsidian', 'iesnium'])
        .unify({ dust: 'occultism:iesnium_dust', nugget: 'occultism:iesnium_nugget', ingot: 'occultism:iesnium_ingot', block: 'occultism:iesnium_block', rawOre: 'occultism:raw_iesnium', oreNetherrack: 'occultism:iesnium_ore' }),

    new MaterialDef('allthemodium').noSmelting().ore().element('allthemodium').color(0xFAD64A).iconSet('METALLIC').ingot().fluid().materialsAll().singularity()
        .byproducts(['gold', 'diamond', 'allthemodium'])
        .blast({ temp: COIL_TEMPS.HSS_G, eut: IV, duration: 1200 })
        .unify({ ore: 'allthemodium:allthemodium_ore', oreDeepslate: 'allthemodium:allthemodium_slate_ore', dust: 'allthemodium:allthemodium_dust', nugget: 'allthemodium:allthemodium_nugget', rod: 'allthemodium:allthemodium_rod', gear: 'allthemodium:allthemodium_gear', plate: 'allthemodium:allthemodium_plate', ingot: 'allthemodium:allthemodium_ingot', block: 'allthemodium:allthemodium_block', fluid: 'allthemodium:molten_allthemodium' }),

    new MaterialDef('vibranium').noSmelting().ore().element('vibranium').color(0x6DFF6D).iconSet('METALLIC').ingot().fluid().materialsAll().singularity()
        .byproducts(['allthemodium', 'emerald', 'vibranium'])
        .blast({ temp: COIL_TEMPS.HSS_G, eut: LuV, duration: 1200 })
        .unify({ oreNetherrack: 'allthemodium:vibranium_ore', dust: 'allthemodium:vibranium_dust', nugget: 'allthemodium:vibranium_nugget', rod: 'allthemodium:vibranium_rod', gear: 'allthemodium:vibranium_gear', plate: 'allthemodium:vibranium_plate', ingot: 'allthemodium:vibranium_ingot', block: 'allthemodium:vibranium_block', fluid: 'allthemodium:molten_vibranium' }),

    new MaterialDef('unobtainium').noSmelting().ore().element('unobtainium').color(0xA336FF).iconSet('METALLIC').ingot().fluid().materialsAll().singularity()
        .byproducts(['vibranium', 'amethyst', 'unobtainium'])
        .blast({ temp: COIL_TEMPS.HSS_G, eut: ZPM, duration: 1200 })
        .unify({ oreEndstone: 'allthemodium:unobtainium_ore', dust: 'allthemodium:unobtainium_dust', nugget: 'allthemodium:unobtainium_nugget', ingot: 'allthemodium:unobtainium_ingot', block: 'allthemodium:unobtainium_block', fluid: 'allthemodium:molten_unobtainium' }),

    new MaterialDef('bismuth_strontium_calcium_copper_oxide').color(0x3A3A42).iconSet('METALLIC').formula('Bi2Sr2CaCu2(CO3)2O6').components('1x bismuth_oxide, 2x strontium_carbonate, 1x quicklime, 2x copper_oxide').noSmelting().ingot().fluid().materialsAll()
        .cable({ voltage: 32768, superconductor: true })
        .blast({ temp: COIL_TEMPS.HSS_G, eut: IV, duration: 1200 }),

    new MaterialDef('copper_alloy').components('1x copper, 1x silicon').color(0x935B3B).iconSet('METALLIC').formula('CuSi').ingot().fluid().materialsAll()
        .cable({ voltage: 32, loss: 2 })
        .blast({ temp: COIL_TEMPS.CUPRONICKEL, eut: MV, duration: 400 })
        .unify({ ingot: 'enderio:copper_alloy_ingot', block: 'enderio:copper_alloy_block', nugget: 'enderio:copper_alloy_nugget' }),

    new MaterialDef('conductive_alloy').components('1x iron, 1x redstone').color(0xF7B066).iconSet('METALLIC').formula('Fe6SiS10CrAl2O3Hg3').ingot().fluid().materialsAll()
        .cable({ voltage: 128, loss: 2 })
        .blast({ temp: COIL_TEMPS.CUPRONICKEL, eut: MV, duration: 400 })
        .unify({ ingot: 'enderio:conductive_alloy_ingot', block: 'enderio:conductive_alloy_block', nugget: 'enderio:conductive_alloy_nugget' }),    

    new MaterialDef('vibrant_alloy').components('1x energetic_alloy, 1x ender_pearl').color(0xB6F132).iconSet('METALLIC').formula('AuSiFe5S10CrAl2O3Hg3GlwBeK4N5').ingot().fluid().materialsAll()
        .cable({ voltage: 2048, loss: 1 })
        .blast({ temp: COIL_TEMPS.KANTHAL, eut: HV, duration: 400 })
        .unify({ ingot: 'enderio:vibrant_alloy_ingot', block: 'enderio:vibrant_alloy_block', nugget: 'enderio:vibrant_alloy_nugget' }),

    new MaterialDef('pulsating_alloy').components('1x iron, 1x ender_pearl').color(0x66FF82).iconSet('METALLIC').formula('FeBeK4N5').ingot().fluid().materialsAll()
        .cable({ voltage: 2048, loss: 2 })
        .blast({ temp: COIL_TEMPS.CUPRONICKEL, eut: HV, duration: 400 })
        .unify({ ingot: 'enderio:pulsating_alloy_ingot', block: 'enderio:pulsating_alloy_block', nugget: 'enderio:pulsating_alloy_nugget' }),

    new MaterialDef('soularium').components('1x gold, 1x soul_sand').color(0x56402C).iconSet('METALLIC').formula('AuSs').ingot().fluid().materialsAll()
        .cable({ voltage: 512, loss: 2 })
        .blast({ temp: COIL_TEMPS.KANTHAL, eut: HV, duration: 400 })
        .unify({ ingot: 'enderio:soularium_ingot', block: 'enderio:soularium_block', nugget: 'enderio:soularium_nugget' }),

    new MaterialDef('blazing_soularium').components('1x soularium').color(0x56402C).iconSet('METALLIC').formula('AuSs').ingot().noDecomp()
        .blast({ temp: COIL_TEMPS.KANTHAL, eut: HV, duration: 400 })
        .unify({ ingot: true, dust: true, block: true, nugget: true, dustSmall: true, dustTiny: true }),

    new MaterialDef('energetic_alloy').components('1x gold, 1x redstone, 1x glowstone').color(0xFFB933).iconSet('METALLIC').formula('AuSiFe5S10CrAl2O3Hg3Glw').ingot().fluid().materialsAll()
        .cable({ voltage: 512, loss: 2 })
        .blast({ temp: COIL_TEMPS.CUPRONICKEL, eut: MV, duration: 400 })
        .unify({ ingot: 'enderio:energetic_alloy_ingot', block: 'enderio:energetic_alloy_block', nugget: 'enderio:energetic_alloy_nugget' }),

    new MaterialDef('blazing_energetic_alloy').components('1x energetic_alloy').color(0xFFB933).iconSet('METALLIC').formula('AuSiFe5S10CrAl2O3Hg3Glw').ingot().noDecomp()
        .blast({ temp: COIL_TEMPS.CUPRONICKEL, eut: MV, duration: 400 })        
        .unify({ ingot: true, dust: true, block: true, nugget: true, dustSmall: true, dustTiny: true }),


    new MaterialDef('dark_steel').components('1x steel, 1x carbon, 1x obsidian').color(0x3D3D3D).iconSet('METALLIC').formula('Fe2CMgSi2O4').ingot().fluid().materialsAll()
        .cable({ voltage: 512, loss: 2 })
        .blast({ temp: COIL_TEMPS.KANTHAL, eut: HV, duration: 400 })
        .unify({ ingot: 'enderio:dark_steel_ingot', block: 'enderio:dark_steel_block', nugget: 'enderio:dark_steel_nugget' }),

    new MaterialDef('end_steel').components('1x dark_steel, 1x endstone, 1x obsidian').color(0xE6F1A8).iconSet('METALLIC').formula('Fe3CMg2Si4O8End').ingot().fluid().materialsAll()
        .cable({ voltage: 2048, loss: 2 })
        .blast({ temp: COIL_TEMPS.NICHROME, eut: EV, duration: 400 })
        .unify({ ingot: 'enderio:end_steel_ingot', block: 'enderio:end_steel_block', nugget: 'enderio:end_steel_nugget' }),

    new MaterialDef('manasteel').element('manasteel').color(0x47CCFF).dust().iconSet('METALLIC').ingot().fluid().materialsAll()
        .unify({ nugget: 'botania:manasteel_nugget', ingot: 'botania:manasteel_ingot', block: 'botania:manasteel_block' }),

    new MaterialDef('elementium').element('elementium').color(0xF687FF).dust().iconSet('METALLIC').ingot().fluid().materialsAll()
        .unify({ ingot: 'botania:elementium_ingot' }),

    new MaterialDef('terrasteel').element('terrasteel').color(0x34FF23).dust().iconSet('METALLIC').ingot().fluid().materialsAll()
        .unify({ nugget: 'botania:terrasteel_nugget', ingot: 'botania:terrasteel_ingot', block: 'botania:terrasteel_block' }),

    new MaterialDef('gaia').element('gaia').color(0xF7A8D8).dust().iconSet('METALLIC').ingot().fluid().materialsAll()
        .cable({ voltage: 2097152, loss: 2 })
        .unify({ ingot: 'botania:gaia_ingot' }),

    new MaterialDef('alfsteel').element('alfsteel').color(0xFD9D32).dust().iconSet('METALLIC').ingot().fluid().materialsAll()
        .cable({ voltage: 2097152, loss: 2 })
        .unify({ nugget: 'mythicbotany:alfsteel_nugget', ingot: 'mythicbotany:alfsteel_ingot', block: 'mythicbotany:alfsteel_block' }),

    new MaterialDef('tenebrium').element('tenebrium').color(0x101010).iconSet('METALLIC').ingot().fluid().materialsAll()
        .cable({ voltage: 33554432, loss: 2 }),

    new MaterialDef('pink_slime').element('pink_slime').components('2x iron, 2x gold').color(0xE66EA9).iconSet('SHINY').ingot().fluid().materialsAll()
        .unify({ ingot: 'industrialforegoing:pink_slime_ingot', fluid: 'industrialforegoing:pink_slime' }),

    new MaterialDef('plastic').color(0xA9A9A9).iconSet('DULL').ingot().fluid().materialsAll()
        .unify({ ingot: 'industrialforegoing:plastic' }),

    new MaterialDef('deorum').element('deorum').components('4x carbon, 1x gold').color(0xFFD700).iconSet('METALLIC').ingot().fluid().materialsAll()
        .unify({ ingot: 'forbidden_arcanus:deorum_ingot', block: 'forbidden_arcanus:deorum_block', nugget: 'forbidden_arcanus:deorum_nugget' }),

    new MaterialDef('ferrognetic').components('1x garmonbozia, 1x dark_steel, 1x pink_slime, 1x alfsteel, 1x hellforged, 1x iesnium').pipe().dust().noDecomp()
        .color(0xD1D1D1).iconSet('METALLIC').formula('GzFe4CMgSi2O4Au2B☄⚝H⧍').ingot().fluid().materialsAll().cable({ voltage: 131072, loss: 1 })
        .blast({ temp: COIL_TEMPS.HSS_G, eut: IV, duration: 1200 })
        .unify({ dust: 'forbidden_arcanus:ferrognetic_mixture' }),

    new MaterialDef('refined_obsidian').components('1x obsidian, 1x diamond').color(0x5C3854).iconSet('SHINY').formula('MgFeSi2O4C').ingot().fluid().materialsAll()
        .unify({ dust: 'mekanism:dust_refined_obsidian', ingot: 'mekanism:ingot_refined_obsidian', block: 'mekanism:block_refined_obsidian', nugget: 'mekanism:nugget_refined_obsidian', fluid: 'tconstruct:molten_refined_obsidian' }),

    new MaterialDef('refined_glowstone').components('1x glowstone, 1x osmium').color(0xFFE30B).iconSet('SHINY').formula('GlwOs').ingot().fluid().materialsAll()
        .unify({ ingot: 'mekanism:ingot_refined_glowstone', block: 'mekanism:block_refined_glowstone', nugget: 'mekanism:nugget_refined_glowstone', fluid: 'tconstruct:molten_refined_glowstone' }),

    new MaterialDef('delta_plutonium_alloy').color(0x6F8F7A).iconSet('METALLIC').formula('(Pu-241)3Ga·Ir·HSS-E').components('3x plutonium_241, 1x gallium, 1x iridium, 1x hsse').dust(),

    new MaterialDef('infused_redstone').dust().color(0xC8283F).iconSet('SHINY').noDecomp()
        .formula('Ag4Cu12Si16Fe80S160Cr16Al32O48Hg48·Zr·De2·HgS·Pm')
        .components('4x signalum, 1x zirconium, 2x desh, 1x cinnabar, 1x promethium'),

    new MaterialDef('alloy_infused').color(0xE61940).iconSet('METALLIC').ingot().fluid().materialsAll().pipe().noDecomp().components('1x infused_redstone, 1x delta_plutonium_alloy').formula('Ag4Cu12Si16Fe80S160Cr16Al32O48Hg48·Zr·De2·HgS·Pm·(Pu-241)3Ga·Ir·HSS-E')
        .cable({ voltage: 32768, loss: 2 })
        .unify({ ingot: 'mekanism:alloy_infused' }),

    new MaterialDef('rheni_hafnium_alloy').color(0x3E5F8A).iconSet('METALLIC').formula('Re3Ni2·HSS-S·Hf·Sc').components('1x rhenium_nickel_alloy, 1x hsss, 1x hafnium, 1x scandium').dust(),

    new MaterialDef('infused_diamond').dust().color(0x2FC4D6).iconSet('SHINY').noDecomp()
        .formula('Th2Bk·Stabilized Clathrate6·Ot·Ce·Be')
        .components('1x thorium_berkelium_alloy, 6x stabilized_clathrate, 1x ostrum, 1x cerium, 1x beryllium'),

    new MaterialDef('alloy_reinforced').pipe().components('1x rheni_hafnium_alloy, 1x infused_diamond').formula('Re3Ni2·HSS-S·Hf·Sc·Th2Bk·Stabilized Clathrate·Ot·Ce·Be').color(0x00F5FF).iconSet('METALLIC').ingot().fluid().materialsAll().noDecomp()
        .cable({ voltage: 131072, loss: 2 })
        .unify({ ingot: 'mekanism:alloy_reinforced' }),

    new MaterialDef('praseodymium_nitinol_alloy').color(0x8C6FB0).iconSet('METALLIC').formula('PrY2SiO5·Bi2Sr2CaCu2(CO3)2O6·Ni4Ti6').components('1x praseodymium_yttrium_silicate, 1x bismuth_strontium_calcium_copper_oxide, 1x nitinol').dust(),

    new MaterialDef('infused_obsidian').dust().color(0x5B3A8C).iconSet('SHINY').noDecomp()
        .formula('Ct·SmCo5·Yb·Cs·Rb·(MgFeSi2O8)5')
        .components('1x calorite, 1x samarium_cobalt, 1x ytterbium, 1x caesium, 1x rubidium, 5x obsidian'),

    new MaterialDef('alloy_atomic').pipe().components('1x praseodymium_nitinol_alloy, 1x infused_obsidian').formula('PrY2SiO5·Bi2Sr2CaCu2(CO3)2O6·Ni4Ti6·Ct·SmCo5·Yb·Cs·Rb').color(0xBF40FF).iconSet('METALLIC').ingot().fluid().materialsAll().noDecomp()
        .cable({ voltage: 524288, loss: 2 })
        .unify({ ingot: 'mekanism:alloy_atomic' }),

    new MaterialDef('thorium_berkelium_alloy').color(0x7B1FA2).iconSet('METALLIC').formula('Th2Bk').components('2x thorium, 1x berkelium').ingot().fluid().materialsAll()
        .cable({ voltage: 131072, superconductor: true })
        .blast({ temp: COIL_TEMPS.NAQUADAH, eut: ZPM, duration: 1200 }),    

    new MaterialDef('signalum').pipe().color(0xFF5500).iconSet('METALLIC').formula('AgCu3Si4Fe20S40Cr4Al8O12Hg12').components('1x silver, 3x copper, 4x redstone').ingot().fluid().materialsAll()
        .cable({ voltage: 128, loss: 2 })
        .blast({ temp: COIL_TEMPS.CUPRONICKEL, eut: HV, duration: 400 })
        .unify({ rod: 'alltheores:signalum_rod', gear: 'alltheores:signalum_gear', plate: 'alltheores:signalum_plate', nugget: 'alltheores:signalum_nugget', block: 'alltheores:signalum_block', dust: 'alltheores:signalum_dust', ingot: 'alltheores:signalum_ingot', fluid: 'tconstruct:molten_signalum' }),

    new MaterialDef('lumium').pipe().color(0xFFFFAA).iconSet('METALLIC').formula('AgSn3Glw2').components('1x silver, 3x tin, 2x glowstone').ingot().fluid().materialsAll()
        .cable({ voltage: 512, loss: 2 })
        .blast({ temp: COIL_TEMPS.CUPRONICKEL, eut: EV, duration: 600 })
        .unify({ rod: 'alltheores:lumium_rod', gear: 'alltheores:lumium_gear', plate: 'alltheores:lumium_plate', nugget: 'alltheores:lumium_nugget', block: 'alltheores:lumium_block', dust: 'alltheores:lumium_dust', ingot: 'alltheores:lumium_ingot', fluid: 'tconstruct:molten_lumium' }),

    new MaterialDef('enderium').pipe().color(0x0B6156).iconSet('METALLIC').formula('CPb3Be2K8N10').components('1x diamond, 3x lead, 2x ender_pearl').ingot().fluid().materialsAll()
        .cable({ voltage: 2048, loss: 2 })
        .blast({ temp: COIL_TEMPS.KANTHAL, eut: IV, duration: 800 })
        .unify({ rod: 'alltheores:enderium_rod', gear: 'alltheores:enderium_gear', plate: 'alltheores:enderium_plate', nugget: 'alltheores:enderium_nugget', block: 'alltheores:enderium_block', dust: 'alltheores:enderium_dust', ingot: 'alltheores:enderium_ingot', fluid: 'tconstruct:molten_enderium' }),

    new MaterialDef('draconium').noSmelting().ore().element('draconium').color(0x502C6C).iconSet('SHINY').ingot().fluid().materialsAll()
        .cable({ voltage: 8192, loss: 2 })
        .byproducts(['ender_pearl', 'obsidian', 'draconium'])
        .blast({ temp: COIL_TEMPS.RTM, eut: IV, duration: 1200 })
        .unify({ block: 'draconicevolution:draconium_block', dust: 'draconicevolution:draconium_dust', ingot: 'draconicevolution:draconium_ingot', nugget: 'draconicevolution:draconium_nugget', ore: 'draconicevolution:overworld_draconium_ore', oreDeepslate: 'draconicevolution:deepslate_draconium_ore', oreNetherrack: 'draconicevolution:nether_draconium_ore', oreEndstone: 'draconicevolution:end_draconium_ore' }),

    new MaterialDef('draconium_awakened').noSmelting().element('draconium_awakened').color(0xFF6600).iconSet('BRIGHT').ingot().fluid().materialsAll()
        .cable({ voltage: 131072, loss: 2 })
        .unify({ block: 'draconicevolution:awakened_draconium_block', dust: 'draconicevolution:awakened_draconium_dust', ingot: 'draconicevolution:awakened_draconium_ingot', nugget: 'draconicevolution:awakened_draconium_nugget' }),

    new MaterialDef('compressed_iron').noDecomp().components('1x iron').color(0x474747).dust().iconSet('METALLIC').formula('Fe').ingot().fluid().materialsAll().singularity()
        .unify({ block: 'pneumaticcraft:compressed_iron_block', gear: 'pneumaticcraft:compressed_iron_gear', ingot: 'pneumaticcraft:ingot_iron_compressed' }),

    new MaterialDef('hop_graphite').noDecomp().components('8x carbon').color(0x1C1C1C).iconSet('DULL').formula('C8').ingot().fluid().materialsAll()
        .unify({ dust: 'immersiveengineering:dust_hop_graphite', ingot: 'immersiveengineering:ingot_hop_graphite' }),

    new MaterialDef('eternium').pipe().magnetic().color(0x2d7d69).iconSet('METALLIC').formula('Et2Sk4Gz2Fe8C2Mg2Si4O8Au4B☄2⚝H2⧍2Ntr3Nt5').components('2x eternal, 4x sculk, 2x ferrognetic, 3x netherite, 5x neutronium').ingot().fluid().materialsAll()
        .blast({ temp: COIL_TEMPS.TRINIUM, eut: UHV, duration: 1200 }),

    new MaterialDef('caliche').dust().ore().color(0xE0D8B8).iconSet('DULL').formula('NaIO3').components('1x sodium, 1x iodine, 3x oxygen')
        .byproducts(['caliche', 'iodine', 'sodium']),

    new MaterialDef('calaverite').dust().ore().color(0xDAC084).iconSet('METALLIC').formula('Te2Au').components('2x tellurium, 1x gold').noDecomp()
        .byproducts(['calaverite', 'gold']),

    new MaterialDef('celestite').dust().ore().color(0xADD8E6).iconSet('METALLIC').formula('SrSO4').components('1x strontium, 1x sulfur, 4x oxygen').noDecomp()
        .byproducts(['celestite', 'sulfur']),

    new MaterialDef('radio_thoric_phosphate').dust().ore().color(0x7FFF00).iconSet('RADIOACTIVE').formula('(ThURaFrAt)(PO4)4').components('1x thorium, 1x uranium, 1x radium, 1x francium, 1x astatine, 4x phosphorus, 16x oxygen').noDecomp()
        .byproducts(['thorium', 'uranium', 'plutonium']),

    new MaterialDef('argyrodite').dust().ore().color(0x8C7B70).iconSet('METALLIC').formula('GeS6Ag8').components('1x germanium, 6x sulfur, 8x silver').noDecomp()
        .byproducts(['argyrodite', 'sulfur', 'silver']),

    new MaterialDef('kurilite').dust().ore().color(0x4A5D23).iconSet('METALLIC').formula('Ag8Te3Se').components('8x silver, 3x tellurium, 1x selenium').noDecomp()
        .byproducts(['kurilite', 'silver']),

    new MaterialDef('telluride').dust().ore().color(0xC0C0D0).iconSet('METALLIC').formula('TeAg').components('1x tellurium, 1x silver').noDecomp()
        .byproducts(['telluride', 'silver']),

    new MaterialDef('zircon').dust().ore().color(0xFFB3B3).iconSet('METALLIC').formula('ZrSiO4').components('1x zirconium, 1x silicon, 4x oxygen').noDecomp()
        .byproducts(['zircon', 'silicon']),

    new MaterialDef('baddeleyite').dust().ore().color(0x9999FF).iconSet('DULL').formula('ZrO2').components('1x zirconium, 2x oxygen').noDecomp()
        .byproducts(['baddeleyite', 'zirconium']),

    new MaterialDef('rhenite').dust().ore().color(0x8A8A8A).iconSet('METALLIC').formula('ReS2').components('1x rhenium, 2x sulfur').noDecomp()
        .byproducts(['rhenite', 'sulfur']),

    new MaterialDef('hellish').dust().ore().color(0x880808).iconSet('METALLIC').formula('⚝H⧍').components('1x hellforged, 1x iesnium')
        .byproducts(['hellforged', 'iesnium', 'coagulite']),

    new MaterialDef('tenebrius').dust().ore().color(0x101010).iconSet('METALLIC').formula('T-/+3⚝H⧍').components('3x tenebrium, 1x hellforged, 1x iesnium').noDecomp()
        .byproducts(['hellforged', 'iesnium']),

    new MaterialDef('terraria').dust().ore().color(0xF7A8D8).iconSet('METALLIC').formula('Bφ2BτB🜛Bδ').components('2x terrasteel, 1x elementium, 1x manasteel, 1x gaia').noDecomp()
        .byproducts(['elementium', 'manasteel', 'coagulite']),

    new MaterialDef('clausthalite').dust().ore().color(0xC8C8D2).iconSet('METALLIC').formula('PbSe').components('1x lead, 1x selenium')
        .byproducts(['clausthalite', 'lead']),

    new MaterialDef('crookesite').dust().ore().color(0x8A7048).iconSet('METALLIC').formula('Cu2TlAgSe').components('2x copper, 1x thallium, 1x silver, 1x selenium').noDecomp()
        .byproducts(['crookesite', 'thallium', 'selenium']),

    new MaterialDef('naumannite').dust().ore().color(0x4A4A52).iconSet('METALLIC').formula('Ag2Se').components('2x silver, 1x selenium')
        .byproducts(['naumannite', 'selenium']),

    new MaterialDef('roquesite').dust().ore().color(0x8C8C96).iconSet('METALLIC').formula('CuInS2').components('1x copper, 1x indium, 2x sulfur').noDecomp()
        .byproducts(['roquesite', 'indium']),

    new MaterialDef('indite').dust().ore().color(0x5C5C64).iconSet('METALLIC').formula('FeIn2S4').components('1x iron, 2x indium, 4x sulfur').noDecomp()
        .byproducts(['indite', 'indium']),

    new MaterialDef('sakuraiite').dust().ore().color(0x707888).iconSet('METALLIC').formula('CuZnInSnS4').components('1x copper, 1x zinc, 1x indium, 1x tin, 4x sulfur').noDecomp()
        .byproducts(['sakuraiite', 'indium']),

    new MaterialDef('hafnian_zircon').dust().ore().color(0xB8C8D0).iconSet('METALLIC').formula('ZrHfSiO4')
        .components('1x zirconium, 1x hafnium, 1x silicon, 4x oxygen').noDecomp().byproducts(['hafnian_zircon', 'hafnium', 'zirconium']),

    new MaterialDef('hafnon').dust().ore().color(0xC0CCD8).iconSet('METALLIC').formula('HfSiO4').components('1x hafnium, 1x silicon, 4x oxygen').noDecomp()
        .byproducts(['hafnon', 'hafnium']),

    new MaterialDef('rubicline').dust().ore().color(0xF0C8DC).iconSet('DULL').formula('RbKAlSi3O8').components('1x rubidium, 1x potassium, 1x aluminium, 3x silicon, 8x oxygen').noDecomp()
        .byproducts(['rubicline', 'rubidium']),

    new MaterialDef('lorandite').dust().ore().color(0xB22222).iconSet('METALLIC').formula('TlAsS2').components('1x thallium, 1x arsenic, 2x sulfur').noDecomp()
        .byproducts(['lorandite', 'thallium']),

    new MaterialDef('hutchinsonite').dust().ore().color(0x782828).iconSet('METALLIC').formula('TlPbAs5S9').components('1x thallium, 1x lead, 5x arsenic, 9x sulfur').noDecomp()
        .byproducts(['hutchinsonite', 'thallium', 'lead']),

    new MaterialDef('thortveitite').dust().ore().color(0x4A5C3C).iconSet('METALLIC').formula('Sc2Si2O7').components('2x scandium, 2x silicon, 7x oxygen').noDecomp()
        .byproducts(['thortveitite', 'scandium']),

    new MaterialDef('kolbeckite').dust().ore().color(0x5C7050).iconSet('DULL').formula('ScPO4').components('1x scandium, 1x phosphorus, 4x oxygen').noDecomp()
        .byproducts(['kolbeckite', 'scandium']),

    new MaterialDef('bazzite').dust().ore().color(0x6EC8C0).iconSet('METALLIC').formula('Be3Sc2Si6O18').components('3x beryllium, 2x scandium, 6x silicon, 18x oxygen').noDecomp()
        .byproducts(['bazzite', 'scandium', 'beryllium']),

    new MaterialDef('gallite').dust().ore().color(0xDCC8E6).iconSet('METALLIC').formula('CuGaS2').components('1x copper, 1x gallium, 2x sulfur').noDecomp()
        .byproducts(['gallite', 'gallium']),

    new MaterialDef('columbite_tantalite').dust().ore().color(0x3C3C46).iconSet('METALLIC').formula('FeMnNb2Ta2O6').components('1x iron, 1x manganese, 2x niobium, 2x tantalum, 6x oxygen').noDecomp()
        .byproducts(['columbite_tantalite', 'niobium', 'tantalum']),

    new MaterialDef('microlite').dust().ore().color(0x8C7850).iconSet('METALLIC').formula('Ca2Ta2O7').components('2x calcium, 2x tantalum, 7x oxygen').noDecomp()
        .byproducts(['microlite', 'tantalum']),

    new MaterialDef('wodginite').dust().ore().color(0x463C34).iconSet('METALLIC').formula('MnFeSnTaTiNbO8').components('1x manganese, 1x iron, 1x tin, 1x tantalum, 1x titanium, 1x niobium, 8x oxygen').noDecomp()
        .byproducts(['wodginite', 'tantalum', 'niobium']),

    new MaterialDef('fergusonite').dust().ore().color(0x3C3428).iconSet('METALLIC').formula('YNbO4').components('1x yttrium, 1x niobium, 4x oxygen').noDecomp()
        .byproducts(['fergusonite', 'yttrium', 'niobium']),

    new MaterialDef('tarkianite').dust().ore().color(0x686868).iconSet('METALLIC').formula('CuRe4Mo4S8').components('1x copper, 4x rhenium, 4x molybdenum, 8x sulfur').noDecomp()
        .byproducts(['tarkianite', 'rhenium', 'molybdenum']),

    new MaterialDef('strontianite').dust().ore().color(0xF0F0DC).iconSet('DULL').formula('SrCO3').components('1x strontium, 1x carbon, 3x oxygen').noDecomp()
        .byproducts(['strontianite', 'strontium']),

    new MaterialDef('samarskite').dust().ore().color(0x2C2418).iconSet('METALLIC').formula('YCeUFeNb2Ta2TiO8').components('1x yttrium, 1x cerium, 1x uranium, 1x iron, 2x niobium, 2x tantalum, 1x titanium, 8x oxygen').noDecomp()
        .byproducts(['samarskite', 'samarium', 'yttrium']),

    new MaterialDef('cerite').dust().ore().color(0x8C7858).iconSet('DULL').formula('Ce3LaCaFeMgSi3O12F').components('3x cerium, 1x lanthanum, 1x calcium, 1x iron, 1x magnesium, 3x silicon, 12x oxygen, 1x fluorine').noDecomp()
        .byproducts(['cerite', 'samarium', 'lanthanum']),

    new MaterialDef('xenotime').dust().ore().color(0xC8A050).iconSet('METALLIC').formula('YPO4').components('1x yttrium, 1x phosphorus, 4x oxygen').noDecomp()
        .byproducts(['xenotime', 'yttrium', 'lutetium']),

    new MaterialDef('gadolinite').dust().ore().color(0x3C3428).iconSet('DULL').formula('Y2CeFeBe2Si2O10').components('2x yttrium, 1x cerium, 1x iron, 2x beryllium, 2x silicon, 10x oxygen').noDecomp()
        .byproducts(['gadolinite', 'yttrium']),

    new MaterialDef('laurite').dust().ore().color(0x505860).iconSet('METALLIC').formula('RuS2').components('1x ruthenium, 2x sulfur').noDecomp()
        .byproducts(['laurite', 'ruthenium', 'osmium']),

    new MaterialDef('germanite').dust().ore().color(0x6E5A4A).iconSet('METALLIC').formula('Cu13Fe2Ge2S16').components('13x copper, 2x iron, 2x germanium, 16x sulfur').noDecomp()
        .byproducts(['germanite', 'germanium', 'gallium']),

    new MaterialDef('renierite').dust().ore().color(0x5A4A3C).iconSet('METALLIC').formula('Cu11Zn4Fe2Ge2As2S16').components('11x copper, 4x zinc, 2x iron, 2x germanium, 2x arsenic, 16x sulfur').noDecomp()
        .byproducts(['renierite', 'germanium']),

    new MaterialDef('bismuthinite').dust().ore().color(0xC8B8C0).iconSet('METALLIC').formula('Bi2S3').components('2x bismuth, 3x sulfur')
        .byproducts(['bismuthinite', 'bismuth']),

    new MaterialDef('bismite').dust().ore().color(0xD8C8A8).iconSet('DULL').formula('Bi2O3').components('2x bismuth, 3x oxygen')
        .byproducts(['bismite', 'bismuth']),

    new MaterialDef('bismutite').dust().ore().color(0xB8A898).iconSet('DULL').formula('Bi2CO5').components('2x bismuth, 1x carbon, 5x oxygen')
        .byproducts(['bismutite', 'bismuth']),

    new MaterialDef('thorianite').dust().ore().color(0x1C1C1C).iconSet('METALLIC').formula('ThO2').components('1x thorium, 2x oxygen')
        .byproducts(['thorianite', 'thorium']),

    new MaterialDef('thorite').dust().ore().color(0x3C3428).iconSet('DULL').formula('ThSiO4').components('1x thorium, 1x silicon, 4x oxygen')
        .byproducts(['thorite', 'thorium']),

    new MaterialDef('rhodizite').dust().ore().color(0xF0F0E0).iconSet('METALLIC').formula('CsKAl4Be4B11O28').components('1x caesium, 1x potassium, 4x aluminium, 4x beryllium, 11x boron, 28x oxygen').noDecomp()
        .byproducts(['rhodizite', 'caesium']),

    new MaterialDef('lanthanite').dust().ore().color(0xD8D8C0).iconSet('DULL').formula('La2C3O9').components('2x lanthanum, 3x carbon, 9x oxygen').noDecomp()
        .byproducts(['lanthanite', 'lanthanum']),

    new MaterialDef('yttrialite').dust().ore().color(0x8C8058).iconSet('DULL').formula('Y2ThSi2O7').components('2x yttrium, 1x thorium, 2x silicon, 7x oxygen').noDecomp()
        .byproducts(['yttrialite', 'lutetium', 'yttrium']),

    new MaterialDef('cryolite').dust().ore().color(0xE8E8E8).iconSet('DULL').formula('Na3AlF6').components('3x sodium, 1x aluminium, 6x fluorine')
        .byproducts(['cryolite', 'fluorine']),

    new MaterialDef('ullmannite').dust().ore().color(0x9A9A9A).iconSet('METALLIC').formula('NiSbS').components('1x nickel, 1x antimony, 1x sulfur')
        .byproducts(['ullmannite', 'antimony']),

    new MaterialDef('jamesonite').dust().ore().color(0x605868).iconSet('METALLIC').formula('Pb4Fe2Sb6S14').components('4x lead, 2x iron, 6x antimony, 14x sulfur')
        .byproducts(['jamesonite', 'antimony', 'lead']),

    new MaterialDef('chaotic').dust().ore().color(0x090909).iconSet('SHINY')
        .byproducts(['bedrockium', 'draconium']),

    new MaterialDef('blazing_pyrotheum').dust().gem().fluid().color(0xF0AA3E).iconSet('GLASS'),

    new MaterialDef('gelid_cryotheum').dust().gem().fluid().color(0x28C4EF).iconSet('QUARTZ'),

    new MaterialDef('zephyrean_aerotheum').dust().gem().fluid().color(0xACA485).iconSet('GEM_HORIZONTAL'),

    new MaterialDef('tectonic_petrotheum').dust().gem().fluid().color(0x352821).iconSet('GEM_VERTICAL'),

    new MaterialDef('volatile_slurry').fluid().color(0xC79A2E).iconSet('FLUID').noDecomp(),

    new MaterialDef('primed_slurry').fluid().color(0x9E3B24).iconSet('FLUID').noDecomp(),

    new MaterialDef('liquid_boom').fluid().color(0xFF6A1E).iconSet('FLUID').noDecomp(),

    new MaterialDef('bedrockium').ingot().fluid('customStill').ore().dust().color(0xFFFFFF).iconSet('bedrockium').noSmelting().singularity().noDecomp().materialsAll()
        .byproducts(['debris', 'netherite', 'bedrockium'])
        .ignoreAllOrePrefixes(),

    new MaterialDef('debris').ore().color(0x6E5A52).iconSet('METALLIC')
        .unify({ rawOre: 'minecraft:ancient_debris' })
        .byproducts(['gold', 'sulfur', 'nether_quartz'])
        .ignoreAllOrePrefixes('none'),

    

    new MaterialDef('crimson_iron').ore().ingot().flags(GTMaterialFlags.GENERATE_PLATE).color(0xee4f7f).iconSet('METALLIC')
        .unify({ ingot: 'silentgear:crimson_iron_ingot', block: 'silentgear:crimson_iron_block', nugget: 'silentgear:crimson_iron_nugget', dust: 'silentgear:crimson_iron_dust', rawOre: 'silentgear:raw_crimson_iron', oreNetherrack: 'silentgear:crimson_iron_ore' })
        .byproducts(['iron', 'redstone', 'nether_quartz']),

    new MaterialDef('ferricore').ingot().ore().materialsBasic().color(0xb1e5db).iconSet('METALLIC')
        .unify({ ingot: 'justdirethings:ferricore_ingot', block: 'justdirethings:ferricore_block', rawOre: 'justdirethings:raw_ferricore', ore: 'justdirethings:raw_ferricore_ore' })
        .byproducts(['iron', 'nickel', 'ferricore']),

    new MaterialDef('blazegold').ingot().ore().materialsBasic().color(0xe68e52).iconSet('SHINY')
        .unify({ ingot: 'justdirethings:blazegold_ingot', block: 'justdirethings:blazegold_block', rawOre: 'justdirethings:raw_blazegold', ore: 'justdirethings:raw_blazegold_ore' })
        .byproducts(['gold', 'blaze', 'ferricore']),

    new MaterialDef('eclipsealloy').ingot().ore().materialsBasic().color(0x586e75).iconSet('SHINY')
        .unify({ ingot: 'justdirethings:eclipsealloy_ingot', block: 'justdirethings:eclipsealloy_block', rawOre: 'justdirethings:raw_eclipsealloy', ore: 'justdirethings:raw_eclipsealloy_ore' })
        .byproducts(['blazegold', 'ender_pearl', 'obsidian']),

    new MaterialDef('celestigem').gem().ore().color(0x53dfcf).iconSet('diamond').flags(GTMaterialFlags.HIGH_SIFTER_OUTPUT, GTMaterialFlags.GENERATE_PLATE, GTMaterialFlags.GENERATE_DENSE, GTMaterialFlags.GENERATE_ROD, GTMaterialFlags.GENERATE_LONG_ROD, GTMaterialFlags.GENERATE_GEAR, GTMaterialFlags.GENERATE_FRAME)
        .unify({ gem: 'justdirethings:celestigem', block: 'justdirethings:celestigem_block', ore: 'justdirethings:raw_celestigem_ore' })
        .byproducts(['diamond', 'apatite', 'celestigem']),

    new MaterialDef('coagulite').gem().ore().color(0x5C0A0A).iconSet('METALLIC').noDecomp()
        .byproducts(['demon', 'source'])
        .unify({ plate: true, block: true, gem: 'evilcraft:condensed_blood' }),

    new MaterialDef('azure_silver').ore().color(0xDE81E6).iconSet('METALLIC')
        .unify({ ingot: 'silentgear:azure_silver_ingot', block: 'silentgear:azure_silver_block', nugget: 'silentgear:azure_silver_nugget', dust: 'silentgear:azure_silver_dust', rawOre: 'silentgear:raw_azure_silver', oreEndstone: 'silentgear:azure_silver_ore' })
        .byproducts(['silver', 'lapis', 'ender_pearl']),

    new MaterialDef('mithril').dust().ingot().ore().color(0x99D9D9).iconSet('METALLIC').noSmelting().materialsBasic()
        .blast({ temp: COIL_TEMPS.HSS_G, eut: IV, duration: 1200 })
        .unify({ ingot: 'irons_spellbooks:mithril_ingot', rawOre: 'irons_spellbooks:raw_mithril', ore: 'irons_spellbooks:mithril_ore', oreDeepslate: 'irons_spellbooks:deepslate_mithril_ore' })
        .byproducts(['adamantite', 'bedrockium']),

    new MaterialDef('adamantite').dust().color(0x4E5B3C).iconSet('METALLIC').noSmelting().ore()
        .byproducts(['mithril', 'bedrockium']),

    new MaterialDef('adamantium').dust().ingot().color(0x4E5B3C).iconSet('METALLIC').formula('AdW64C64Ntr64Bdk16Mi16').noSmelting().materialsBasic().components('1x adamantite, 64x tungsten_carbide, 64x netherite, 16x bedrockium, 16x mithril')
        .blast({ temp: COIL_TEMPS.NAQUADAH, eut: IV, duration: 1200 }),

    new MaterialDef('soul_sand').dust().color(0x5A4232).iconSet('DULL')
        .unify({ dust: 'thermal_extra:soul_sand_dust' }),

    new MaterialDef('moon_stone').dust().color(0x5A4232).iconSet('DULL'),

    new MaterialDef('undeath').dust().color(0xd9b6b2).iconSet('DULL').singularity(),

    new MaterialDef('tachyon').gem().dust().color(0x394d55).iconSet('SHINY')
        .unify({ plate: true, block: true, gemFlawless: true, gemExquisite: true, gem: 'gtceu:tachyon', dustSmall: true, dustTiny: true }),

    new MaterialDef('pulsating_crystal').gem().dust().color(0x79ffff).iconSet('SHINY')
        .unify({ plate: true, block: true, gemFlawless: true, gemExquisite: true, gem: 'enderio:pulsating_crystal' }),

    new MaterialDef('vibrant_crystal').gem().dust().color(0xa4ffaf).iconSet('SHINY')
        .unify({ plate: true, block: true, gemFlawless: true, gemExquisite: true, gem: 'enderio:vibrant_crystal' }),

    new MaterialDef('aureal').fluid().gem().color(0xA1C2F7).iconSet('SHINY'),

    new MaterialDef('magma_cream').dust().color(0xD66A1F).iconSet('DULL'),

    new MaterialDef('fire_essence').fluid().gem().color(0xD74C4C).iconSet('FLUID')
        .unify({ gem: 'mysticalagriculture:fire_essence' }),

    new MaterialDef('water_essence').fluid().gem().color(0x4C7DD7).iconSet('FLUID')
        .unify({ gem: 'mysticalagriculture:water_essence' }),

    new MaterialDef('air_essence').fluid().gem().color(0xD7D34C).iconSet('FLUID')
        .unify({ gem: 'mysticalagriculture:air_essence' }),

    new MaterialDef('earth_essence').fluid().gem().color(0x45b23f).iconSet('FLUID')
        .unify({ gem: 'mysticalagriculture:earth_essence' }),

    new MaterialDef('spent_nuclear_waste').fluid().color(0x53D74C).iconSet('RADIOACTIVE'),

    new MaterialDef('semi_stable_clathrate').dust().ingot().color(0x8FFFD7).iconSet('METALLIC').noSmelting().noDecomp()
        .flags(GTMaterialFlags.GENERATE_PLATE),

    new MaterialDef('stabilized_clathrate').dust().ingot().color(0xB1AAA6).iconSet('METALLIC').noSmelting().singularity().noDecomp()
        .flags(GTMaterialFlags.GENERATE_PLATE),

    new MaterialDef('energized_steel').fluid().ingot().color(0xceb08a).iconSet('SHINY').singularity()
        .flags(GTMaterialFlags.GENERATE_PLATE)
        .unify({ block: 'powah:steel_energized_block', ingot: 'powah:steel_energized' }),

    new MaterialDef('blazing_crystal').fluid().gem().color(0xf06223).iconSet('SHINY').singularity()
        .flags(GTMaterialFlags.GENERATE_PLATE)
        .unify({ block: 'powah:blazing_crystal_block', gem: 'powah:crystal_blazing' }),

    new MaterialDef('niotic_crystal').fluid().gem().color(0x00e3fc).iconSet('SHINY').singularity()
        .flags(GTMaterialFlags.GENERATE_PLATE)
        .unify({ block: 'powah:niotic_crystal_block', gem: 'powah:crystal_niotic' }),

    new MaterialDef('spirited_crystal').fluid().gem().color(0x00fc00).iconSet('SHINY').singularity()
        .flags(GTMaterialFlags.GENERATE_PLATE)
        .unify({ block: 'powah:spirited_crystal_block', gem: 'powah:crystal_spirited' }),

    new MaterialDef('nitro_crystal').fluid().gem().color(0x970000).iconSet('SHINY').singularity()
        .flags(GTMaterialFlags.GENERATE_PLATE)
        .unify({ block: 'powah:nitro_crystal_block', gem: 'powah:crystal_nitro' }),

    new MaterialDef('knightmetal').ingot().fluid().color(0xe4f9cb).iconSet('METALLIC').singularity().materialsBasic()
        .unify({ ingot: 'twilightforest:knightmetal_ingot', block: 'twilightforest:knightmetal_block', fluid: 'tconstruct:molten_knightmetal' }),

    new MaterialDef('steeleaf').ingot().fluid().color(0x518539).iconSet('METALLIC').singularity().materialsBasic()
        .unify({ ingot: 'twilightforest:steeleaf_ingot', block: 'twilightforest:steeleaf_block', fluid: 'tconstruct:molten_steeleaf' }),

    new MaterialDef('fiery').ingot().color(0x5b2b19).iconSet('METALLIC').singularity().materialsBasic()
        .unify({ ingot: 'twilightforest:fiery_ingot', block: 'twilightforest:fiery_block' }),

    new MaterialDef('carminite').gem().color(0xD74C4C).iconSet('RUBY').singularity().flags(GTMaterialFlags.GENERATE_PLATE, GTMaterialFlags.GENERATE_DENSE)//.materialsBasic()
        .unify({ gem: 'twilightforest:carminite', block: 'twilightforest:carminite_block' }),

    new MaterialDef('bio_organic_nanocomposite').ingot().dust().fluid().color(0x3D5C42).iconSet('DULL')
        .flags(GTMaterialFlags.GENERATE_PLATE),

    new MaterialDef('hepatizon').dust().ingot().fluid().color(0x715A7C).iconSet('METALLIC').formula('Cu2CoSiO2').components('2x copper, 1x cobalt, 1x nether_quartz').noDecomp()
        .unify({ ingot: 'tconstruct:hepatizon_ingot', block: 'tconstruct:hepatizon_block', nugget: 'tconstruct:hepatizon_nugget', fluid: 'tconstruct:molten_hepatizon' }),

    new MaterialDef('amethyst_bronze').dust().ingot().fluid().color(0xEBC4DB).iconSet('METALLIC').formula('CuSi4O8Fe').components('1x copper, 1x amethyst')
        .unify({ ingot: 'tconstruct:amethyst_bronze_ingot', block: 'tconstruct:amethyst_bronze_block', nugget: 'tconstruct:amethyst_bronze_nugget', fluid: 'tconstruct:molten_amethyst_bronze' }),

    new MaterialDef('manyullyn').dust().ingot().fluid().color(0xC097F0).iconSet('METALLIC').formula('DbrCo3').components('1x debris, 3x cobalt')
        .unify({ ingot: 'tconstruct:manyullyn_ingot', block: 'tconstruct:manyullyn_block', nugget: 'tconstruct:manyullyn_nugget', fluid: 'tconstruct:molten_manyullyn' }),

    new MaterialDef('pewter').dust().ingot().fluid().color(0x999483).iconSet('METALLIC').formula('FePb').components('1x iron, 1x lead')
        .flags(GTMaterialFlags.GENERATE_PLATE, GTMaterialFlags.GENERATE_ROD, GTMaterialFlags.GENERATE_BOLT_SCREW)
        .unify({ dust: 'eidolon:pewter_blend', ingot: 'eidolon:pewter_ingot', block: 'eidolon:pewter_block', nugget: 'eidolon:pewter_nugget', fluid: 'tconstruct:molten_pewter' }),

    new MaterialDef('nicrosil').dust().ingot().fluid().color(0xD9E6DC).iconSet('METALLIC').formula('Ni4CrSi').components('4x nickel, 1x chromium, 1x silicon')
        .flags(GTMaterialFlags.GENERATE_PLATE, GTMaterialFlags.GENERATE_ROD, GTMaterialFlags.GENERATE_BOLT_SCREW)
        .blast({ temp: COIL_TEMPS.KANTHAL, eut: HV, duration: 400 })
        .unify({ fluid: 'tconstruct:molten_nicrosil' }),

    new MaterialDef('core').color(0x989CAB).iconSet('METALLIC').singularity(),

    new MaterialDef('elemental_fire').color(0xD55642).iconSet('SHINY').singularity(),

    new MaterialDef('elemental_water').color(0xB7B5ED).iconSet('SHINY').singularity(),

    new MaterialDef('elemental_air').color(0xE3E3BF).iconSet('SHINY').singularity(),

    new MaterialDef('elemental_earth').color(0x289C2B).iconSet('SHINY').singularity(),

    new MaterialDef('drenched_iron').ingot().dust().fluid().ore().element('iron').color(0x5490CF).iconSet('METALLIC').materialsBasic()
        .byproducts(['iron', 'cobalt'])
        .unify({ ingot: 'elementalcraft:drenched_iron_ingot', block: 'elementalcraft:drenched_iron_block', nugget: 'elementalcraft:drenched_iron_nugget' }),

    new MaterialDef('swift_alloy').ingot().dust().fluid().ore().color(0xEBB760).iconSet('METALLIC').materialsBasic()
        .byproducts(['drenched_iron', 'gold', 'copper'])
        .unify({ ingot: 'elementalcraft:swift_alloy_ingot', block: 'elementalcraft:swift_alloy_block', nugget: 'elementalcraft:swift_alloy_nugget' }),

    new MaterialDef('fireite').ingot().dust().fluid().ore().color(0x5C0A0A).iconSet('METALLIC').materialsBasic()
        .byproducts(['swift_alloy', 'netherite'])
        .unify({ ingot: 'elementalcraft:fireite_ingot', block: 'elementalcraft:fireite_block', nugget: 'elementalcraft:fireite_nugget' }),

    new MaterialDef('chaos_shard').gem().color(0x090909).iconSet('RADIOACTIVE')
        .unify({ gem: 'draconicevolution:chaos_shard' }),

    new MaterialDef('unrefined_tenebrius').dust().fluid().element('tenebrium').color(0x101010).iconSet('RADIOACTIVE'),

    new MaterialDef('purified_tenebrius').dust().fluid().element('tenebrium').color(0x101010).iconSet('RADIOACTIVE'),

    new MaterialDef('refined_tenebrius').dust().fluid().gem().element('tenebrium').color(0x101010).iconSet('RADIOACTIVE'),

    new MaterialDef('garmonbozia').gem().dust().fluid().element('garmonbozia').color(0xFFFBD0).iconSet('SHINY').singularity()
        .unify({ plate: true, block: true, gemFlawless: true, gemExquisite: true, dust: 'evilcraft:garmonbozia' }),

    new MaterialDef('thorn_rose').dust().color(0xAB3236).iconSet('WOOD'),

    new MaterialDef('platinum_rhenium_catalyst').dust().polymer().color(0x8B8C8E).iconSet('DULL').formula('PtAlRe').components('1x platinum, 1x aluminium, 1x rhenium').noDecomp(),

    new MaterialDef('blue_ice').dust().fluid().color(0x739BD0).iconSet('GLASS')
        .unify({ block: 'minecraft:blue_ice' }),

    new MaterialDef('packed_ice').dust().fluid().color(0xA5C2F5).iconSet('GLASS')
        .unify({ block: 'minecraft:packed_ice' }),

    new MaterialDef('rotten_flesh').fluid().ingot().color(0x934537).iconSet('FLUID')
        .unify({ ingot: 'minecraft:rotten_flesh' }),

    new MaterialDef('recycled_organic_matter').fluid().color(0x6E6259).iconSet('FLUID'),

    new MaterialDef('niter').dust().gem().color(0xF7F5F0).iconSet('DIAMOND').formula('KNO3').components('1x potassium, 1x nitrogen, 3x oxygen')
        .unify({ plate: true, gemFlawless: true, gemExquisite: true, dust: 'thermal:niter_dust', gem: 'thermal:niter', block: 'thermal:niter_block' }),

    new MaterialDef('cadmium_copper').ingot().dust().fluid().color(0xC97A4A).iconSet('METALLIC').formula('Cu9Cd').components('9x copper, 1x cadmium')
        .flags(GTMaterialFlags.GENERATE_FINE_WIRE)
        .cable({ voltage: 128, loss: 1 }),

    new MaterialDef('cadmium_telluride').ingot().dust().fluid().color(0x2B2B2B).iconSet('METALLIC').formula('CdTe').components('1x cadmium, 1x tellurium').materialsBasic(),

    new MaterialDef('cadmium_selenide').ingot().dust().fluid().color(0xD94D1A).iconSet('METALLIC').formula('CdSe').components('1x cadmium, 1x selenium').materialsBasic(),

    new MaterialDef('strontium_aluminate').ingot().dust().fluid().color(0xF0EDE0).iconSet('DULL').formula('SrAl2O4').components('1x strontium, 2x aluminium, 4x oxygen').materialsBasic(),

    new MaterialDef('strontium_ferrite').ingot().dust().fluid().color(0x3C3C3C).iconSet('DULL').formula('SrFe12O19').components('1x strontium, 12x iron, 19x oxygen').materialsAll(),

    new MaterialDef('bio_organic_pulp').dust().color(0x7A6248).iconSet('DULL'),

    new MaterialDef('microbial_biomass').fluid().color(0x556B2F).iconSet('FLUID'),

    new MaterialDef('nucleic_acid_mixture').fluid().color(0x4682B4).iconSet('FLUID'),

    new MaterialDef('enzyme_solution').fluid().color(0x9370DB).iconSet('FLUID'),

    new MaterialDef('concentrated_liquid_dna').fluid().color(0xFF69B4).iconSet('SHINY'),

    new MaterialDef('dna_productivity').fluid().color(0x00d200).iconSet('SHINY'),

    new MaterialDef('dna_tolerance').fluid().color(0x0000d6).iconSet('SHINY'),

    new MaterialDef('dna_behavior').fluid().color(0xd8d800).iconSet('SHINY'),

    new MaterialDef('dna_endurance').fluid().color(0x00ccd3).iconSet('SHINY'),

    new MaterialDef('dna_omega').fluid().color(0xa45a26).iconSet('SHINY'),

    new MaterialDef('dna_mutation').fluid().color(0x66008a).iconSet('SHINY'),

    new MaterialDef('samarium_cobalt').dust().ingot().fluid().magnetic().color(0x8C7B4A).iconSet('METALLIC').formula('SmCo5').components('1x samarium, 5x cobalt').materialsBasic(),

    new MaterialDef('antimatter').dust().fluid().plasma().element('antimatter').color(0x7d4d88).iconSet('RADIOACTIVE')
        //.unify({ dust: 'mekanism:pellet_antimatter' }), trying the new unification method
        .unify({ plate: true, block: true, gemFlawless: true, gemExquisite: true, gem: 'mekanism:pellet_antimatter' }),

    new MaterialDef('cosmic_matter').dust().ingot().fluid().element('cosmic').color(0x3b004f).iconSet('METALLIC'),

    new MaterialDef('thorium_doped_calcium_fluoride').dust().gem().fluid().color(0xFF8C00).iconSet('CERTUS').formula('Th:CaF2').noDecomp(),

    new MaterialDef('mana_essence').gem().fluid().color(0x0099FF).iconSet('RADIOACTIVE').singularity(),

    new MaterialDef('ancient').dust().color(0x9085A3).iconSet('SHINY')
        .unify({ dust: 'thermal_extra:ancient_dust' }),


    //new MaterialDef('shulker').dust().ingot().color(0x906291).iconSet('SHINY').flags(GTMaterialFlags.GENERATE_PLATE),
    //trying to block gem alternatives
    new MaterialDef('shulker').dust().gem().color(0x906291).iconSet('SHINY').flags(GTMaterialFlags.GENERATE_PLATE)
        .unify({ plate: true, block: true, gem: 'minecraft:shulker_shell', gemFlawless: true, gemExquisite: true }),

    new MaterialDef('soul_infused').dust().fluid().color(0xAB6F53).iconSet('METALLIC').formula('Ss2FeCu').noSmelting().materialsBasic().components('2x soul_sand, 1x iron, 1x copper')
        .blast({ temp: COIL_TEMPS.KANTHAL, eut: HV, duration: 1200 })
        .unify({ dust: 'thermal_extra:soul_infused_dust', nugget: 'thermal_extra:soul_infused_nugget', ingot: 'thermal_extra:soul_infused_ingot', block: 'thermal_extra:soul_infused_block', rod: 'thermal_extra:soul_infused_rod', plate: 'thermal_extra:soul_infused_plate', gear: 'thermal_extra:soul_infused_gear', fluid: 'thermal_extra:soul_infused' }),

    new MaterialDef('shellite').dust().fluid().color(0x8643A2).iconSet('METALLIC').formula('Sh2PbNi').noSmelting().materialsBasic().components('2x shulker, 1x lead, 1x nickel')
        .blast({ temp: COIL_TEMPS.NICHROME, eut: EV, duration: 1200 })
        .unify({ dust: 'thermal_extra:shellite_dust', nugget: 'thermal_extra:shellite_nugget', ingot: 'thermal_extra:shellite_ingot', block: 'thermal_extra:shellite_block', rod: 'thermal_extra:shellite_rod', plate: 'thermal_extra:shellite_plate', gear: 'thermal_extra:shellite_gear', fluid: 'thermal_extra:shellite' }),

    new MaterialDef('twinite').dust().fluid().color(0xAB6F53).iconSet('METALLIC').formula('Sn2CSMgFeSi2O4').noSmelting().materialsBasic().components('2x tin, 1x blaze, 1x obsidian')
        .blast({ temp: COIL_TEMPS.RTM, eut: IV, duration: 1200 })
        .unify({ dust: 'thermal_extra:twinite_dust', nugget: 'thermal_extra:twinite_nugget', ingot: 'thermal_extra:twinite_ingot', block: 'thermal_extra:twinite_block', rod: 'thermal_extra:twinite_rod', plate: 'thermal_extra:twinite_plate', gear: 'thermal_extra:twinite_gear', fluid: 'thermal_extra:twinite' }),

    new MaterialDef('dragonsteel').dust().fluid().color(0xAB6F53).iconSet('METALLIC').formula('An2HgSCPb3Be2K8N10').noSmelting().materialsBasic().components('2x ancient, 1x cinnabar, 1x enderium')
        .blast({ temp: COIL_TEMPS.HSS_G, eut: LuV, duration: 1200 })
        .unify({ dust: 'thermal_extra:dragonsteel_dust', nugget: 'thermal_extra:dragonsteel_nugget', ingot: 'thermal_extra:dragonsteel_ingot', block: 'thermal_extra:dragonsteel_block', rod: 'thermal_extra:dragonsteel_rod', plate: 'thermal_extra:dragonsteel_plate', gear: 'thermal_extra:dragonsteel_gear', fluid: 'thermal_extra:dragonsteel' }),

    new MaterialDef('abyssal').dust().fluid().color(0x62825D).iconSet('METALLIC').formula('An2NtrSi3O6Sk2').noSmelting().materialsBasic().singularity().components('2x ancient, 1x netherite, 1x echo_shard')
        .blast({ temp: COIL_TEMPS.NAQUADAH, eut: ZPM, duration: 1200 })
        .unify({ dust: 'thermal_extra:abyssal_dust', nugget: 'thermal_extra:abyssal_nugget', ingot: 'thermal_extra:abyssal_ingot', block: 'thermal_extra:abyssal_block', rod: 'thermal_extra:abyssal_rod', plate: 'thermal_extra:abyssal_plate', gear: 'thermal_extra:abyssal_gear', fluid: 'thermal_extra:abyssal' }),

    new MaterialDef('necrotic').noDecomp().dust().color(0x1A1C1E).iconSet('DULL').formula('Ca5P3S3').components('5x calcium, 3x phosphorus, 3x sulfur'),

    new MaterialDef('tattered').color(0x9A9290).singularity().iconSet('DULL'),

    new MaterialDef('wraith_heart').color(0x9ccfe3).singularity().iconSet('DULL'),

    new MaterialDef('sunnarium').dust().ingot().fluid().element('sunarium').color(0xF4A028).iconSet('SHINY').materialsBasic().singularity().noSmelting(),

    new MaterialDef('lunarium').dust().ingot().fluid().element('lunarium').color(0x7C8DD0).iconSet('SHINY').materialsBasic().singularity().noSmelting(),

    //modifications
    new MaterialDef('netherite').modify().materialsBasic(),
    //.unify({ plate: 'thermal:netherite_plate' }) seems like thermal removed its own plate without the need for unification once this was registered.

    new MaterialDef('neutronium').modify()
        .materialsAll(),

    new MaterialDef('osmiridium').modify()
        .byproducts(['ruthenium']),

    new MaterialDef('monazite').modify()
        .byproducts(['rare_earth', 'gadolinium', 'neodymium']),

    new MaterialDef('bastnasite').modify()
        .byproducts(['rare_earth', 'gadolinium', 'neodymium']),    

    new MaterialDef('uranium').modify().flags(GTMaterialFlags.GENERATE_GEAR)
        .byproducts(['thorium', 'plutonium'])
        .unify({ gear: 'alltheores:uranium_gear', rawOre: 'alltheores:raw_uranium', ore: 'alltheores:uranium_ore', oreDeepslate: 'alltheores:deepslate_uranium_ore', oreNetherrack: 'alltheores:nether_uranium_ore' }),

    new MaterialDef('zinc').modify().plasma().flags(GTMaterialFlags.GENERATE_GEAR)
        .byproducts(['cadmium', 'lead', 'silver'])
        .unify({  gear: 'alltheores:zinc_gear',rawOre: 'alltheores:raw_zinc', ore: 'alltheores:zinc_ore', oreDeepslate: 'alltheores:deepslate_zinc_ore', oreNetherrack: 'alltheores:nether_zinc_ore' }),

    new MaterialDef('osmium').modify().flags(GTMaterialFlags.GENERATE_GEAR)
        .byproducts(['nickel', 'iron'])
        .unify({ gear: 'alltheores:osmium_gear',rawOre: 'alltheores:raw_osmium' })
        .ignoreAllOrePrefixes('none'),
    
    new MaterialDef('constantan').color(0xD39A6A).components('1x copper, 1x nickel').iconSet('METALLIC').formula('CuNi').components('1x copper, 1x nickel').ingot().fluid().materialsBasic()
        //.blast({ temp: COIL_TEMPS.CUPRONICKEL, eut: HV, duration: 400 })
        .unify({ dust: 'alltheores:constantan_dust', nugget: 'alltheores:constantan_nugget', ingot: 'alltheores:constantan_ingot', block: 'alltheores:constantan_block', plate: 'alltheores:constantan_plate', gear: 'alltheores:constantan_gear', rod: 'alltheores:constantan_rod', fluid: 'tconstruct:molten_constantan' }),
    
    new MaterialDef('aluminium').modify().flags(GTMaterialFlags.GENERATE_GEAR).unify({ gear: 'alltheores:aluminum_gear' }),
    new MaterialDef('brass').modify().flags(GTMaterialFlags.GENERATE_GEAR).unify({ gear: 'alltheores:brass_gear' }),
    new MaterialDef('bronze').modify().flags(GTMaterialFlags.GENERATE_GEAR).unify({ gear: 'alltheores:bronze_gear' }),    
    new MaterialDef('copper').modify().flags(GTMaterialFlags.GENERATE_GEAR).unify({ gear: 'alltheores:copper_gear' }),
    new MaterialDef('electrum').modify().flags(GTMaterialFlags.GENERATE_GEAR).unify({ gear: 'alltheores:electrum_gear' }),
    new MaterialDef('gold').modify().flags(GTMaterialFlags.GENERATE_GEAR).unify({ gear: 'alltheores:gold_gear' }),
    new MaterialDef('lead').modify().flags(GTMaterialFlags.GENERATE_GEAR).unify({ gear: 'alltheores:lead_gear' }),
    new MaterialDef('nickel').modify().flags(GTMaterialFlags.GENERATE_GEAR, GTMaterialFlags.GENERATE_ROD).unify({ gear: 'alltheores:nickel_gear', rod: 'alltheores:nickel_rod' }),
    new MaterialDef('platinum').modify().flags(GTMaterialFlags.GENERATE_GEAR).unify({ gear: 'alltheores:platinum_gear' }),
    new MaterialDef('silver').modify().flags(GTMaterialFlags.GENERATE_GEAR).unify({ gear: 'alltheores:silver_gear' }),
    new MaterialDef('tin').modify().flags(GTMaterialFlags.GENERATE_GEAR).unify({ gear: 'alltheores:tin_gear' }),

    new MaterialDef('glycerol').modify().gem().flags(GTMaterialFlags.CRYSTALLIZABLE)
        .unify({ plate: true, block: true, gemFlawless: true, gemExquisite: true, gem: 'pneumaticcraft:glycerol' }),

    new MaterialDef('cadmium').modify().ingot().flags(GTMaterialFlags.GENERATE_ROD),

    new MaterialDef('bismuth').modify().flags(GTMaterialFlags.GENERATE_PLATE),

    new MaterialDef('radium').modify().removeFlags(GTMaterialFlags.NO_SMELTING, GTMaterialFlags.FLAMMABLE).fluid().ingot().materialsBasic().blastCoil(COIL_TEMPS.HSS_G),

    new MaterialDef('gadolinium').modify().removeFlags(GTMaterialFlags.NO_SMELTING, GTMaterialFlags.FLAMMABLE).fluid().ingot().materialsBasic(),

    new MaterialDef('rhenium').modify().removeFlags(GTMaterialFlags.NO_SMELTING, GTMaterialFlags.FLAMMABLE).fluid().ingot().materialsBasic().blastCoil(COIL_TEMPS.NAQUADAH),

    new MaterialDef('astatine').modify().removeFlags(GTMaterialFlags.NO_SMELTING, GTMaterialFlags.FLAMMABLE).fluid().ingot().materialsBasic().blastCoil(COIL_TEMPS.NAQUADAH),

    new MaterialDef('graphite').modify().removeFlags(GTMaterialFlags.NO_SMELTING, GTMaterialFlags.FLAMMABLE).fluid().ingot().materialsBasic().blastCoil(COIL_TEMPS.NICHROME).wireMod(2048).flags(GTMaterialFlags.GENERATE_ROTOR),

    new MaterialDef('chromium').modify().plasma(),

    new MaterialDef('calcium').modify().fluid().plasma(),

    new MaterialDef('plutonium').modify().plasma(),

    new MaterialDef('strontium').modify().removeFlags(GTMaterialFlags.NO_SMELTING, GTMaterialFlags.FLAMMABLE).fluid().ingot().materialsAll().blastCoil(COIL_TEMPS.NAQUADAH),

    new MaterialDef('tellurium').modify().removeFlags(GTMaterialFlags.NO_SMELTING, GTMaterialFlags.FLAMMABLE).fluid().ingot().materialsBasic().blastCoil(COIL_TEMPS.NAQUADAH),

    new MaterialDef('californium').modify().plasma().removeFlags(GTMaterialFlags.NO_SMELTING, GTMaterialFlags.FLAMMABLE).fluid().ingot().materialsBasic().blastCoil(COIL_TEMPS.DRACONIUM_AWAKENED),

    new MaterialDef('berkelium').modify().removeFlags(GTMaterialFlags.NO_SMELTING, GTMaterialFlags.FLAMMABLE).fluid().plasma().ingot().materialsBasic().blastCoil(COIL_TEMPS.NAQUADAH),

    new MaterialDef('polonium').modify().removeFlags(GTMaterialFlags.NO_SMELTING, GTMaterialFlags.FLAMMABLE).fluid().dust().ingot(),

    new MaterialDef('selenium').modify().removeFlags(GTMaterialFlags.NO_SMELTING, GTMaterialFlags.FLAMMABLE).fluid().polymerMod().materialsBasic(),

    new MaterialDef('francium').modify().removeFlags(GTMaterialFlags.NO_SMELTING, GTMaterialFlags.FLAMMABLE).fluid().ingot().materialsBasic().blastCoil(COIL_TEMPS.TRINIUM),

    new MaterialDef('germanium').modify().removeFlags(GTMaterialFlags.NO_SMELTING, GTMaterialFlags.FLAMMABLE).fluid().ingot().materialsBasic(),

    new MaterialDef('zirconium').modify().removeFlags(GTMaterialFlags.NO_SMELTING, GTMaterialFlags.FLAMMABLE).fluid().ingot().materialsBasic(),

    new MaterialDef('dysprosium').modify().removeFlags(GTMaterialFlags.NO_SMELTING, GTMaterialFlags.FLAMMABLE).fluid().ingot().blastCoil(COIL_TEMPS.NAQUADAH),

    new MaterialDef('neodymium_praseodymium').dust().color(0x8F8C7A).iconSet('METALLIC').components('3x neodymium, 1x praseodymium').formula('Nd3Pr').noDecomp(),
    
    new MaterialDef('neodymium_dysprosium').dust().ingot().magnetic().color(0x5A5A66).iconSet('METALLIC').noDecomp().components('1x dysprosium, 1x neodymium_praseodymium_iron_boron').formula('Nd3PrDyFe14B').materialsBasic()
        .blast({ temp: COIL_TEMPS.NAQUADAH, eut: LuV, duration: 1200 }),

    new MaterialDef('neodymium_terbium').dust().ingot().magnetic().color(0x66605A).iconSet('METALLIC').noDecomp().components('1x terbium, 1x neodymium_praseodymium_iron_boron').formula('Nd3PrTbFe14B').materialsBasic()
        .blast({ temp: COIL_TEMPS.TRINIUM, eut: ZPM, duration: 1200 }),

    new MaterialDef('neodymium_praseodymium_iron_boron').noSmelting().dust().ingot().color(0x4A4A52).iconSet('METALLIC').noDecomp().components('1x neodymium_praseodymium, 14x iron, 1x boron').formula('Nd3PrFe14B')
        .blast({ temp: COIL_TEMPS.NAQUADAH, eut: LuV, duration: 1200 }),

    new MaterialDef('promethium').modify().dust().fluid(),

    new MaterialDef('praseodymium').modify().removeFlags(GTMaterialFlags.NO_SMELTING, GTMaterialFlags.FLAMMABLE).fluid().ingot().blastCoil(COIL_TEMPS.NAQUADAH),

    new MaterialDef('aluminium_oxide').dust().color(0xE8E8E8).components('2x aluminium, 3x oxygen').formula('Al2O3'),

    new MaterialDef('neodymium_oxide').dust().color(0x5C7A9E).components('2x neodymium, 3x oxygen').formula('Nd2O3'),

    new MaterialDef('praseodymium_oxide').dust().color(0xC8D46A).components('2x praseodymium, 3x oxygen').formula('Pr2O3'),

    new MaterialDef('yttrium_oxide').dust().color(0xF6F2E8).iconSet('DULL').formula('Y2O3').components('2x yttrium, 3x oxygen'),

    new MaterialDef('yttrium_aluminium_garnet').dust().color(0xE8E8F0).components('3x yttrium_oxide, 5x aluminium_oxide').formula('Y3Al5O12').noDecomp(),

    new MaterialDef('neodymium_doped_yttrium_aluminium_garnet').lens().color(0xC9A8E0).components('2x yttrium_oxide, 5x aluminium_oxide, 1x neodymium_oxide').formula('NdY2Al5O12').noDecomp(),

    new MaterialDef('praseodymium_doped_yttrium_aluminium_garnet').lens().color(0xC8D46A).components('2x yttrium_oxide, 5x aluminium_oxide, 1x praseodymium_oxide').formula('PrY2Al5O12').noDecomp(),

    new MaterialDef('terbium').modify().removeFlags(GTMaterialFlags.NO_SMELTING, GTMaterialFlags.FLAMMABLE).fluid().ingot().blastCoil(COIL_TEMPS.NAQUADAH),

    new MaterialDef('scandium').modify().removeFlags(GTMaterialFlags.NO_SMELTING, GTMaterialFlags.FLAMMABLE).fluid().ingot().materialsBasic().blastCoil(COIL_TEMPS.NAQUADAH),

    new MaterialDef('hafnium').modify().removeFlags(GTMaterialFlags.NO_SMELTING, GTMaterialFlags.FLAMMABLE).fluid().ingot().materialsAll().blastCoil(COIL_TEMPS.HSS_G),

    new MaterialDef('rubidium').modify().removeFlags(GTMaterialFlags.NO_SMELTING, GTMaterialFlags.FLAMMABLE).fluid().ingot().materialsBasic().blastCoil(COIL_TEMPS.NAQUADAH),

    new MaterialDef('thallium').modify().removeFlags(GTMaterialFlags.NO_SMELTING, GTMaterialFlags.FLAMMABLE).fluid().ingot().materialsBasic().blastCoil(COIL_TEMPS.TRINIUM),

    new MaterialDef('protactinium').modify().removeFlags(GTMaterialFlags.NO_SMELTING, GTMaterialFlags.FLAMMABLE).fluid().ingot().materialsBasic().blastCoil(COIL_TEMPS.NAQUADAH),    

    new MaterialDef('darmstadtium').modify().materialsAll(),

    new MaterialDef('prismarine').dust().color(0x529680).iconSet('DULL').noDecomp(),

    new MaterialDef('beryllium').modify().singularity(),

    new MaterialDef('lapotron').modify().singularity(),

    new MaterialDef('nether_star').modify().ore().color(0xD8D8C0).iconSet('SHINY').fluid()
        .byproducts(['nether_quartz', 'glowstone', 'sulfur']),

    new MaterialDef('kevlar_carbon_fiber_mesh').ingot().color(0x8A7A46).iconSet('kevlar').noSmelting().noBlocks().flags(GTMaterialFlags.GENERATE_PLATE),

    new MaterialDef('kevlar').ingot().dust().color(0x76683C).iconSet('kevlar').flags(GTMaterialFlags.GENERATE_PLATE, GTMaterialFlags.GENERATE_FOIL),

    new MaterialDef('andesite_alloy').dust().ingot().color(0x7d9284).components('2x andesite, 2x zinc').iconSet('SHINY').formula('Mg24Si16H32O78K2N2Zn2').flags(GTMaterialFlags.GENERATE_PLATE).noDecomp()
        .unify({ plate: 'create:andesite_alloy' }),

    //new chemlines

    //bromine
    new MaterialDef('acidified_brine').fluid().color(0x8FA88C).iconSet('FLUID').noDecomp(),
    new MaterialDef('bromine_laden_brine').fluid().color(0xA8743C).iconSet('FLUID').noDecomp(),
    new MaterialDef('bromine_laden_air').fluid().gas().color(0xC47A3A).iconSet('FLUID').noDecomp(),
    new MaterialDef('debrominated_brine').fluid().color(0x9DB0A3).iconSet('FLUID').noDecomp(),
    new MaterialDef('hydrobromic_acid').fluid().color(0xD08F5B).iconSet('FLUID').components('1x hydrogen, 1x bromine').formula('HBr').noDecomp(),
    new MaterialDef('crude_bromine_solution').fluid().color(0x9C4A2A).iconSet('FLUID').noDecomp(),

    //moon stone line
    new MaterialDef('sodium_formate').dust().color(0xE3DCCB).iconSet('DULL').formula('HCOONa').components('1x sodium, 1x carbon, 1x hydrogen, 2x oxygen'),
    new MaterialDef('sodium_oxalate').dust().color(0xDDD5C2).iconSet('DULL').formula('Na2C2O4').components('2x sodium, 2x carbon, 4x oxygen'),
    new MaterialDef('oxalic_acid').fluid().color(0xD8CFA8).iconSet('FLUID').formula('H2C2O4').components('2x hydrogen, 2x carbon, 4x oxygen'),
    new MaterialDef('muddy_moon_stone').fluid().color(0x6E5E50).iconSet('FLUID').noDecomp(),
    new MaterialDef('diluted_moon_stone_mud').fluid().color(0x8C7D6B).iconSet('FLUID').noDecomp(),
    new MaterialDef('moon_hydroxide_cake').dust().color(0xA89886).iconSet('DULL').noDecomp(),
    new MaterialDef('clarified_moon_mud').fluid().color(0x9A8C7A).iconSet('FLUID').noDecomp(),
    new MaterialDef('moon_brine').fluid().color(0x8C8296).iconSet('FLUID').noDecomp(),
    new MaterialDef('kreep_concentrate').dust().color(0xA67C6E).iconSet('DULL').noDecomp(),
    new MaterialDef('moon_silica_residue').dust().color(0xB7B1A6).iconSet('DULL').noDecomp(),

    //prismarine line        
    new MaterialDef('prismarine_chloride_slurry').fluid().color(0x4F8F8A).iconSet('FLUID').noDecomp(),
    new MaterialDef('halogen_brine').fluid().color(0x7FA67A).iconSet('FLUID').noDecomp(),
    new MaterialDef('limed_brine').fluid().color(0x8FB5A8).iconSet('FLUID').noDecomp(),
    new MaterialDef('lithium_stripped_brine').fluid().color(0x9BB8C4).iconSet('FLUID').noDecomp(),
    new MaterialDef('prismarine_nodule_residue').dust().color(0x3E4A4F).iconSet('DULL').noDecomp(),
    new MaterialDef('prismarine_magnesia_cake').dust().color(0xB8C9C2).iconSet('DULL').noDecomp(),
    new MaterialDef('lithium_carbonate').dust().color(0xDCD9E6).iconSet('DULL').formula('Li2CO3').components('2x lithium, 1x carbon, 3x oxygen'),

    //bastnasite line
    new MaterialDef('bastnasite_sulfate_slurry').fluid().color(0x8A6F5C).iconSet('FLUID').noDecomp(),
    new MaterialDef('rare_earth_sulfate_liquor').fluid().color(0xA88C6E).iconSet('FLUID').noDecomp(),
    new MaterialDef('heavy_rare_earth_liquor').fluid().color(0xB09A78).iconSet('FLUID').noDecomp(),
    new MaterialDef('rare_earth_chloride_liquor').fluid().color(0xA6B07C).iconSet('FLUID').noDecomp(),
    new MaterialDef('rare_earth_extractant').fluid().color(0xC4A85C).iconSet('FLUID').noDecomp(),
    new MaterialDef('loaded_extractant').fluid().color(0x9C7CA8).iconSet('FLUID').noDecomp(),
    new MaterialDef('lanthanum_raffinate').fluid().color(0xB8B8D0).iconSet('FLUID').noDecomp(),
    new MaterialDef('neodymium_praseodymium_chloride').fluid().color(0x9AA8C4).iconSet('FLUID').noDecomp(),
    new MaterialDef('bastnasite_gangue').dust().color(0x5C5248).iconSet('DULL').noDecomp(),
    new MaterialDef('light_rare_earth_double_sulfate').dust().color(0xC4B49C).iconSet('DULL').noDecomp(),
    new MaterialDef('light_rare_earth_hydroxide').dust().color(0xBCAEC8).iconSet('DULL').noDecomp(),
    new MaterialDef('neodymium_praseodymium_oxide').dust().color(0x8C8CA8).iconSet('DULL').noDecomp(),

    //monazite line
    new MaterialDef('caustic_soda_solution').fluid().color(0xB4C0A8).iconSet('FLUID'),
    new MaterialDef('monazite_hydroxide_slurry').fluid().color(0x7C6A58).iconSet('FLUID'),
    new MaterialDef('phosphate_liquor').fluid().color(0xC8B888).iconSet('FLUID'),
    new MaterialDef('rare_earth_chloride_solution').fluid().color(0xB8C48C).iconSet('FLUID'),
    new MaterialDef('rare_earth_nitrate_liquor').fluid().color(0xC8B070).iconSet('FLUID'),
    new MaterialDef('heavy_rare_earth_nitrate').fluid().color(0xD0A868).iconSet('FLUID'),
    new MaterialDef('monazite_loaded_extractant').fluid().color(0xA88CB8).iconSet('FLUID'),
    new MaterialDef('monazite_hydroxide_cake').dust().color(0x8C7C68).iconSet('DULL').noDecomp(),
    new MaterialDef('thorium_cake').dust().color(0x6C7058).iconSet('DULL').noDecomp(),
    new MaterialDef('rare_earth_oxalate').dust().color(0xC8BCA0).iconSet('DULL').noDecomp(),
    new MaterialDef('mixed_rare_earth_oxide').dust().color(0xB09470).iconSet('DULL').noDecomp(),
    new MaterialDef('heavy_rare_earth_fluoride').dust().color(0xC8B8C0).iconSet('DULL').noDecomp(),
    new MaterialDef('heavy_rare_earth_metal_mix').dust().color(0x908C98).iconSet('METALLIC').noDecomp(),

    //pgm line
    new MaterialDef('pgm_calcine').dust().color(0x8C7B6A).iconSet('DULL').formula('PtPdO2').noDecomp().components('1x platinum, 1x palladium, 2x oxygen'),
    new MaterialDef('pgm_chloride_liquor').fluid().color(0xC9822B).noDecomp(),
    new MaterialDef('palladous_ammine_liquor').fluid().color(0xB5A46B).noDecomp(),
    new MaterialDef('palladium_tetraammine_liquor').fluid().color(0xD8C18A).noDecomp(),
    new MaterialDef('platinum_salt').dust().color(0xE0A24A).iconSet('DULL').formula('N2H8Cl6Pt').noDecomp().components('2x ammonium_chloride, 1x platinum, 4x chlorine'),
    new MaterialDef('pgm_residue_cake').dust().color(0x5E5448).iconSet('DULL').noDecomp(),
    new MaterialDef('pgm_leach_residue').dust().color(0x6F6A5E).iconSet('DULL').noDecomp(),
    new MaterialDef('ruthenium_tetroxide_solution').fluid().color(0x7A8F5A).noDecomp(),
    new MaterialDef('rhodium_sponge').dust().color(0xA9AFB8).iconSet('METALLIC').formula('Rh').noDecomp().components('1x rhodium'),
    new MaterialDef('rhodium_salt').dust().color(0xC25A5A).iconSet('DULL').formula('RhCl3').noDecomp().components('1x rhodium, 3x chlorine'),
    new MaterialDef('zinc_sulfate').dust().color(0xBFC9C2).iconSet('DULL').formula('ZnSO4').components('1x zinc, 1x sulfur, 4x oxygen'),
    new MaterialDef('iridium_dioxide').dust().color(0x2F3A4A).iconSet('DULL').formula('IrO2').noDecomp().components('1x iridium, 2x oxygen').ingot().materialsBasic()
        .blast({ temp: COIL_TEMPS.DRACONIUM, eut: UV, duration: 1200 }),
    new MaterialDef('fused_pgm_melt').dust().color(0x8A4F2E).iconSet('DULL').noDecomp(),
    new MaterialDef('sodium_ruthenate_liquor').fluid().color(0x3F7A55).noDecomp(),
    new MaterialDef('pgm_oxide_cake').dust().color(0x4A3F44).iconSet('DULL').noDecomp(),

    //indium line
    new MaterialDef('sulfated_zinc_slurry').fluid().color(0xB59A5E).noDecomp(),
    new MaterialDef('zinc_indium_liquor').fluid().color(0x9DB8A8).noDecomp(),
    new MaterialDef('lead_sulfate_cake').dust().color(0x8F8A94).iconSet('DULL').formula('PbSO4').noDecomp().components('1x lead, 1x sulfur, 4x oxygen'),
    new MaterialDef('purified_indium_liquor').fluid().color(0xA9C7C0).noDecomp(),
    new MaterialDef('indium_loaded_extractant').fluid().color(0xC2A66A).noDecomp(),
    new MaterialDef('zinc_raffinate').fluid().color(0xB9C2B0).noDecomp(),

    //rest of the perioditic table
    new MaterialDef('actinium').modify().dust().ingot().fluid().materialsBasic(),
    new MaterialDef('bohrium').modify().dust().ingot().fluid().noSmelting().blastCoil(COIL_TEMPS.DRACONIUM).materialsBasic(),
    new MaterialDef('copernicium').modify().fluid(),
    new MaterialDef('curium').modify().dust().ingot().fluid().plasma().noSmelting().materialsBasic(), //chemical reaction
    new MaterialDef('dubnium').modify().dust().ingot().fluid().noSmelting().blastCoil(COIL_TEMPS.DRACONIUM_AWAKENED).materialsBasic(),
    new MaterialDef('einsteinium').modify().dust().ingot().fluid().materialsBasic(),
    new MaterialDef('erbium').modify().dust().ingot().fluid().noSmelting().materialsBasic(), //chemical reaction
    new MaterialDef('fermium').modify().fluid().dust(),
    new MaterialDef('flerovium').modify().dust().ingot().fluid().gas().noSmelting().materialsBasic(),
    new MaterialDef('hassium').modify().dust().ingot().fluid().noSmelting().blastCoil(COIL_TEMPS.DRACONIUM_AWAKENED).materialsBasic(),
    new MaterialDef('holmium').modify().dust().ingot().fluid().noSmelting().materialsBasic(),    //chemical reaction
    new MaterialDef('lawrencium').modify().dust().ingot().fluid().noSmelting().materialsBasic(), //chemical reaction
    new MaterialDef('livermorium').modify().fluid(),
    new MaterialDef('meitnerium').modify().dust().ingot().fluid().noSmelting().blastCoil(COIL_TEMPS.DRACONIUM_AWAKENED).materialsBasic(),
    new MaterialDef('mendelevium').modify().dust().ingot().fluid().materialsBasic(),
    new MaterialDef('moscovium').modify().fluid(),
    new MaterialDef('neptunium').modify().dust().ingot().fluid().materialsBasic()
        .unify({ nugget: 'aquaculture:neptunium_nugget', ingot: 'aquaculture:neptunium_ingot', block: 'aquaculture:neptunium_block' }),
    new MaterialDef('nihonium').modify().fluid(),
    new MaterialDef('nobelium').modify().dust().ingot().fluid().materialsBasic(),
    new MaterialDef('oganesson').modify().plasma().fluid(),
    new MaterialDef('roentgenium').modify().dust().ingot().fluid().materialsBasic(),
    new MaterialDef('rutherfordium').modify().dust().ingot().fluid().noSmelting().blastCoil(COIL_TEMPS.DRACONIUM_AWAKENED).materialsBasic(),
    new MaterialDef('seaborgium').modify().dust().ingot().fluid().noSmelting().blastCoil(COIL_TEMPS.DRACONIUM_AWAKENED).materialsBasic(),
    new MaterialDef('technetium').modify().dust().ingot().fluid().blastCoil(COIL_TEMPS.DRACONIUM).materialsBasic(),
    new MaterialDef('tennessine').modify().fluid(),
    new MaterialDef('thulium').modify().dust().ingot().fluid().noSmelting().materialsBasic(),    //chemical reaction
    new MaterialDef('ytterbium').modify().dust().ingot().fluid().materialsBasic(),

    new MaterialDef('super_critical_steam').fluid().gas().color(0xE8B8A0).iconSet('FLUID').components('2x hydrogen, 1x oxygen').formula('H2O').noDecomp(),
    new MaterialDef('sodium_vapor').noDecomp().fluid().gas().color(0xF2D34B).iconSet('FLUID').components('1x sodium').formula('Na'),
    new MaterialDef('laser_cooled_sodium').noDecomp().fluid().color(0x7FC8E8).iconSet('FLUID').components('1x sodium').formula('Na(uK)'),
    new MaterialDef('ultracold_sodium').noDecomp().fluid().color(0x3A6FE0).iconSet('FLUID').components('1x sodium').formula('Na(nK)'),

    //nuclear materials rework
    new MaterialDef('thorium_waste_solution').fluid().color(0xB89A3C).iconSet('RADIOACTIVE'),
    new MaterialDef('thorium_berkelium_waste_solution').fluid().color(0x8A4FB5).iconSet('RADIOACTIVE'),
    new MaterialDef('mox_fuel').fluid().color(0x6F9A3A).iconSet('RADIOACTIVE').noDecomp().formula('U2Pu').components('2x uranium, 1x plutonium'),
    new MaterialDef('mox_raffinate').fluid().color(0xA8B84A).iconSet('RADIOACTIVE').noDecomp().formula('PuU²³⁵LaYSmLu(HNO3)2').components('1x plutonium, 1x uranium_235, 1x lanthanum, 1x yttrium, 1x samarium, 1x lutetium, 2x nitric_acid'),
    new MaterialDef('hot_sodium_potassium').fluid().color(0xFF7A2A).iconSet('FLUID').noDecomp().formula('NaK').components('1x sodium, 1x potassium'),
    new MaterialDef('nuclear_waste').fluid().color(0xB8D13A).iconSet('RADIOACTIVE'),

    new MaterialDef('dissolved_nuclear_waste').fluid().color(0x8FAE2E).iconSet('RADIOACTIVE'),
    new MaterialDef('dissolved_thorium_waste').fluid().color(0xC9B458).iconSet('RADIOACTIVE'),
    new MaterialDef('dissolved_berkelium_waste').fluid().color(0x6A3FA0).iconSet('RADIOACTIVE'),

    new MaterialDef('digested_fission_products').fluid().color(0x4FA89A).iconSet('RADIOACTIVE'),
    new MaterialDef('digested_fertile_actinides').fluid().color(0xD08A3E).iconSet('RADIOACTIVE'),
    new MaterialDef('digested_transuranics').fluid().color(0xA23B6E).iconSet('RADIOACTIVE'),

    new MaterialDef('irradiated_californium_target').dust().color(0xC8743C).iconSet('RADIOACTIVE').noDecomp().formula('CfU²³⁵').components('1x californium, 1x uranium_235'),
    new MaterialDef('irradiated_einsteinium_target').dust().color(0x3FA7C4).iconSet('RADIOACTIVE').noDecomp().formula('EsLaYSmLu').components('1x einsteinium, 1x lanthanum, 1x yttrium, 1x samarium, 1x lutetium'),
    new MaterialDef('fissile_residue').fluid().color(0x7DC242).iconSet('RADIOACTIVE').noDecomp().formula('U²³⁵(HNO3)').components('1x uranium_235, 1x nitric_acid'),
    new MaterialDef('lanthanide_raffinate').fluid().color(0xD79BC0).iconSet('RADIOACTIVE').noDecomp().formula('LaYSmLu(HNO3)').components('1x lanthanum, 1x yttrium, 1x samarium, 1x lutetium, 1x nitric_acid'),
    new MaterialDef('mixed_actinide_liquor').fluid().color(0x8C6A2F).iconSet('RADIOACTIVE').noDecomp().formula('U²³⁵LaYSmLu(HNO3)2').components('1x uranium_235, 1x lanthanum, 1x yttrium, 1x samarium, 1x lutetium, 2x nitric_acid'),

    new MaterialDef('molybdenum_99').dust().color(0x5E7FA8).iconSet('RADIOACTIVE').components('1x molybdenum').formula('Mo⁹⁹'),
    new MaterialDef('radium_227').dust().color(0x7FC9A0).iconSet('RADIOACTIVE').components('1x radium').formula('Ra²²⁷'),

    new MaterialDef('ion_adsorption_clay').dust().color(0xC9A27A).iconSet('DULL').formula('Na8Li4Al11Si11H50O36K').components('4x clay, 1x granite_red, 1x water'),
    new MaterialDef('rare_earth_clay_mud').dust().color(0x9C7F63).iconSet('DULL'),
    new MaterialDef('diluted_rare_earth_clay_mud').dust().color(0xB59A7E).iconSet('DULL'),
    new MaterialDef('erbium_oxide').dust().color(0xE8A0B8).iconSet('DULL').formula('Er2O3').components('2x erbium, 3x oxygen').noDecomp(),
    new MaterialDef('holmium_oxide').dust().color(0xE6C48A).iconSet('DULL').formula('Ho2O3').components('2x holmium, 3x oxygen').noDecomp(),
    new MaterialDef('thulium_oxide').dust().color(0xA9D8C4).iconSet('DULL').formula('Tm2O3').components('2x thulium, 3x oxygen').noDecomp(),
    new MaterialDef('ytterbium_oxide').dust().color(0xD9D2A6).iconSet('DULL').formula('Yb2O3').components('2x ytterbium, 3x oxygen').noDecomp(),
    new MaterialDef('erbium_fluoride').dust().color(0xD6A8C4).iconSet('DULL').formula('ErF3').components('1x erbium, 3x fluorine').noDecomp(),
    new MaterialDef('holmium_fluoride').dust().color(0xD9B77A).iconSet('DULL').formula('HoF3').components('1x holmium, 3x fluorine').noDecomp(),
    new MaterialDef('thulium_fluoride').dust().color(0x93C9B3).iconSet('DULL').formula('TmF3').components('1x thulium, 3x fluorine').noDecomp(),
    new MaterialDef('lanthanum_oxide').dust().color(0xC9CFA8).iconSet('DULL').formula('La2O3').components('2x lanthanum, 3x oxygen'),
    new MaterialDef('americium_244').dust().color(0xC47A5E).iconSet('RADIOACTIVE').components('1x americium').formula('Am²⁴⁴'),
    new MaterialDef('curium_249').dust().color(0x7E6FB0).iconSet('RADIOACTIVE').components('1x curium').formula('Cm²⁴⁹'),
    new MaterialDef('berkelium_250').dust().color(0xB07FA8).iconSet('RADIOACTIVE').components('1x berkelium').formula('Bk²⁵⁰'),
    new MaterialDef('californium_253').dust().color(0xD2A05A).iconSet('RADIOACTIVE').components('1x californium').formula('Cf²⁵³'),
    new MaterialDef('einsteinium_255').dust().color(0x5EB0A0).iconSet('RADIOACTIVE').components('1x einsteinium').formula('Es²⁵⁵'),
    new MaterialDef('curium_fluoride').dust().color(0xD9C7E6).iconSet('DULL').formula('CmF3').components('1x curium, 3x fluorine').noDecomp(),

    //perovskite photovoltaic cell
    new MaterialDef('caesium_bromide').dust().color(0xE6DDF0).iconSet('DULL').formula('CsBr').components('1x caesium, 1x bromine'),
    new MaterialDef('caesium_chloride').dust().color(0xD9E3EE).iconSet('DULL').formula('CsCl').components('1x caesium, 1x chlorine'),
    new MaterialDef('indium_tin_oxide').dust().color(0xB8C77A).iconSet('DULL').noDecomp().formula('(In2O3)9SnO2').components('9x indium_iii_oxide, 1x cassiterite'),
    new MaterialDef('perovskite_ink').fluid().color(0xE08A2E).iconSet('FLUID').noDecomp().formula('CsPbBr3·C2H6O').components('1x caesium, 1x lead, 3x bromine, 2x carbon, 6x hydrogen, 1x oxygen'),
    new MaterialDef('caesium_lead_bromide').dust().color(0xD9731A).iconSet('DULL').formula('CsPbBr3').components('1x caesium, 1x lead, 3x bromine'),

    //legacy atm9 registries converted
    new MaterialDef('molten_piglich_heart').fluid().color(0xe6af15).iconSet('FLUID'),
    new MaterialDef('nitinol').molten().ingot().fluid().iconSet('METALLIC').color(0xD4B0F4).flags(GTMaterialFlags.GENERATE_PLATE).components('4x nickel, 6x titanium').formula('Ni4Ti6')
        .blast({ temp: COIL_TEMPS.TRINIUM, eut: ZPM, duration: 1200 }),
    new MaterialDef('trinaquadalloy').ingot().fluid().molten().color(0x281832).iconSet('BRIGHT').formula('Ke6Nq2C').flags(GTMaterialFlags.GENERATE_PLATE).components('6x trinium, 2x naquadah, 1x carbon')
        .blast({ temp: COIL_TEMPS.TRINIUM, eut: ZPM, duration: 1200 }),
    new MaterialDef('trinium').modify().ore().byproducts(['naquadah', 'titanium', 'trinium']),

    new MaterialDef('fluorite').gem().ore().color(0x0c9949).iconSet('DIAMOND').formula('CaF2').components('1x calcium, 2x fluorine'),
    new MaterialDef('dolomite').dust().ore().color(0xf2e4bd).iconSet('ROUGH').components('1x calcium, 1x magnesium, 2x carbon, 6x oxygen').formula('CaMg(CO3)2'),
    new MaterialDef('star_matter').plasma('customStill').color(0xb219d1),
    new MaterialDef('infinity').ingot().fluid('customStill').element('infinity').color(0xffffff).iconSet('infinity').materialsAll().ore().ignoreAllOrePrefixes('ore').singularity()
        //.flags(GTMaterialFlags.GENERATE_PLATE, GTMaterialFlags.GENERATE_ROD, GTMaterialFlags.GENERATE_LONG_ROD, GTMaterialFlags.GENERATE_RING, GTMaterialFlags.GENERATE_BOLT_SCREW, GTMaterialFlags.GENERATE_ROUND, GTMaterialFlags.GENERATE_FRAME, GTMaterialFlags.GENERATE_DENSE, GTMaterialFlags.GENERATE_GEAR, GTMaterialFlags.GENERATE_SMALL_GEAR, GTMaterialFlags.GENERATE_FOIL)
        .cable({ voltage: 134217728, loss: 2 })
        .blast({ temp: COIL_TEMPS.ETRIUM, eut: 33554432, duration: 600 }),

    //UEV UIV UXV OPV MAX structural and conductive alloys    

    new MaterialDef('rhenium_nickel_alloy').color(0xEAEAEA).iconSet('METALLIC').formula('Re3Ni2').components('3x rhenium, 2x nickel').ingot().fluid().materialsAll()
        .blast({ temp: COIL_TEMPS.HSS_G, eut: UV, duration: 1200 })
        .rotor({ speed: 900, power: 300, efficiency: 10.0, durability: 65536 }),

    new MaterialDef('rheni_zirconium_alloy').color(0x7B1FA2).iconSet('METALLIC').formula('Re3Ni2Zr').components('1x rhenium_nickel_alloy, 1x zirconium').ingot().fluid().materialsAll()
        .blast({ temp: COIL_TEMPS.HSS_G, eut: UV, duration: 1200 })
        .rotor({ speed: 1000, power: 400, efficiency: 11.0, durability: 131072 }),

    new MaterialDef('potassium_calcium_orthosilicate').color(0xDAA520).iconSet('METALLIC').formula('K2CaSiO4').components('2x potassium, 1x calcium, 1x silicon, 4x oxygen').ingot().fluid().materialsAll()
        .blast({ temp: COIL_TEMPS.NAQUADAH, eut: LuV, duration: 1200 })
        .rotor({ speed: 1100, power: 500, efficiency: 12.0, durability: 262144 }),

    new MaterialDef('rhenium_superalloy').components('8x nickel, 2x rhenium, 1x ruthenium, 1x hafnium')
        .color(0x9FB0B8).iconSet('METALLIC').formula('Ni8Re2RuHf').ingot().fluid().materialsAll()
        .blast({ temp: COIL_TEMPS.TRINIUM, eut: ZPM, duration: 1200 })
        .rotor({ speed: 1150, power: 550, efficiency: 12.5, durability: 393216 }),

    new MaterialDef('corrosive_etrium_alloy').pipe().components('4x etrium, 3x eternal, 2x corrosive, 1x bohrium')
        .color(0x0B5CFE).iconSet('METALLIC').formula('Et7⚝C2Bh').ingot().fluid().materialsAll()
        .blast({ temp: COIL_TEMPS.TRITANIUM, eut: UHV, duration: 1200 })
        .rotor({ speed: 1200, power: 600, efficiency: 13.0, durability: 524288 }),

    new MaterialDef('etrilinium').components('2x etrium, 1x gadolinium')
        .color(0x8FD6C4).iconSet('SHINY').formula('Et2Gd').dust().ingot().fluid().magnetic().materialsBasic()
        .blast({ temp: COIL_TEMPS.DRACONIUM, eut: UEV, duration: 1200 }),

    new MaterialDef('destructive_scandozirconium').pipe().components('4x zirconium, 3x scandium, 2x destructive, 1x hassium')
        .color(0x914E91).iconSet('METALLIC').formula('Zr4Sc3⚝E2Hs').ingot().fluid().materialsAll()
        .blast({ temp: COIL_TEMPS.DRACONIUM, eut: UEV, duration: 1500 })
        .rotor({ speed: 1400, power: 700, efficiency: 14.0, durability: 1048576 }),

    new MaterialDef('vengeful_gadomeitnerium_alloy').pipe().components('4x gadolinium, 3x vengeful, 2x meitnerium, 1x rutherfordium')
        .color(0x488748).iconSet('METALLIC').formula('Gd4⚝V3Mt2Rf').ingot().fluid().materialsAll()
        .blast({ temp: COIL_TEMPS.DRACONIUM_AWAKENED, eut: UIV, duration: 2000 })
        .rotor({ speed: 1600, power: 800, efficiency: 15.0, durability: 2097152 }),

    new MaterialDef('steadfast_rhenobedrock_alloy').pipe().components('4x bedrockium, 3x rhenium, 2x steadfast, 1x seaborgium')
        .color(0x8C0000).iconSet('METALLIC').formula('Bdk4Re3⚝S2Sg').ingot().fluid().materialsAll()
        .blast({ temp: COIL_TEMPS.ETRIUM, eut: UXV, duration: 2500 })
        .rotor({ speed: 1800, power: 900, efficiency: 16.0, durability: 4194304 }),

    new MaterialDef('demonic_antimatter_alloy').pipe().components('4x antimatter, 3x dubnium, 2x demon, 1x fermium').noDecomp()
        .color(0x2828F5).iconSet('METALLIC').formula('-4Db3⚝D2Fm').ingot().fluid().materialsAll()
        .blast({ temp: COIL_TEMPS.INFINITY, eut: OpV, duration: 3000 })
        .rotor({ speed: 2000, power: 1000, efficiency: 17.0, durability: 8388608 }),

    new MaterialDef('infused_star').pipe().components('4x alloy_infused, 1x atm_star')
        .color(0xE61940).iconSet('METALLIC').formula('Fe4ATM*').ingot().fluid().materialsAll()
        .blast({ temp: COIL_TEMPS.TRITANIUM, eut: UHV, duration: 1200 }),

    new MaterialDef('reinforced_star').pipe().components('3x alloy_reinforced, 2x atm_star')
        .color(0x00F5FF).iconSet('METALLIC').formula('Fe3ATM*2').ingot().fluid().materialsAll()
        .blast({ temp: COIL_TEMPS.DRACONIUM, eut: UEV, duration: 1500 }),

    new MaterialDef('atomic_star').pipe().components('2x alloy_atomic, 3x atm_star')
        .color(0xBF40FF).iconSet('METALLIC').formula('PrY2SiO5·Bi2Sr2CaCu2(CO3)2O6·Ni4Ti6·Ct·SmCo5·Yb·Cs·Rb·ATM*3').ingot().fluid().materialsAll()
        .blast({ temp: COIL_TEMPS.DRACONIUM_AWAKENED, eut: UIV, duration: 2000 }),

    new MaterialDef('copernicium_dysprosium_alloy').pipe().components('3x dysprosium, 3x cadmium, 2x technetium, 2x copernicium')
        .color(0x2EC4B6).iconSet('METALLIC').formula('Dy3Cd3Tc2Cn2').ingot().fluid().materialsAll()
        .cable({ voltage: UEV, loss: 0, superconductor: true })
        .blast({ temp: COIL_TEMPS.TRITANIUM, eut: UHV, duration: 1200 }),

    new MaterialDef('nihonium_bismuth_alloy').pipe().components('3x bismuth, 3x rubidium, 2x terbium, 2x nihonium')
        .color(0xF2C14E).iconSet('METALLIC').formula('Bi3Rb3Tb2Nh2').ingot().fluid().materialsAll()
        .cable({ voltage: UIV, loss: 0, superconductor: true })
        .blast({ temp: COIL_TEMPS.DRACONIUM, eut: UEV, duration: 1500 }),

    new MaterialDef('flerovium_terbium_alloy').pipe().components('3x bismuth, 3x dysprosium, 2x terbium, 2x flerovium')
        .color(0xE8618C).iconSet('METALLIC').formula('Bi3Dy3Tb2Fl2').ingot().fluid().materialsAll()
        .cable({ voltage: UXV, loss: 0, superconductor: true })
        .blast({ temp: COIL_TEMPS.DRACONIUM_AWAKENED, eut: UIV, duration: 2000 }),

    new MaterialDef('moscovium_roentgenium_alloy').pipe().components('3x astatine, 3x roentgenium, 2x moscovium, 2x tennessine')
        .color(0xA8E04A).iconSet('METALLIC').formula('At3Rg3Mc2Ts2').ingot().fluid().materialsAll()
        .cable({ voltage: OpV, loss: 0, superconductor: true })
        .blast({ temp: COIL_TEMPS.ETRIUM, eut: UXV, duration: 2500 }),

    new MaterialDef('livermorium_astatine_alloy').pipe().components('3x bismuth, 3x astatine, 2x roentgenium, 2x livermorium')
        .color(0xC9CCE8).iconSet('METALLIC').formula('Bi3At3Rg2Lv2').ingot().fluid().materialsAll()
        .cable({ voltage: MAX, loss: 0, superconductor: true })
        .blast({ temp: COIL_TEMPS.INFINITY, eut: OpV, duration: 3000 }),

    new MaterialDef('neodymium_promethium_dopant').dust().color(0x6E9C98).iconSet('METALLIC').components('3x neodymium, 1x promethium').formula('Nd3Pm').noDecomp(),
    new MaterialDef('neodymium_terbium_dopant').dust().color(0x8A9A6C).iconSet('METALLIC').components('3x neodymium, 1x terbium').formula('Nd3Tb').noDecomp(),
    new MaterialDef('neodymium_dysprosium_dopant').dust().color(0x9C8A62).iconSet('METALLIC').components('3x neodymium, 1x dysprosium').formula('Nd3Dy').noDecomp(),
    new MaterialDef('neodymium_terbium_dysprosium_dopant').dust().color(0x7E8F7A).iconSet('METALLIC').components('2x neodymium, 1x terbium, 1x dysprosium').formula('Nd2TbDy').noDecomp(),
    new MaterialDef('neodymium_rare_earth_dopant').dust().color(0xA48C7E).iconSet('METALLIC').components('2x neodymium, 1x praseodymium, 1x promethium, 1x terbium, 1x dysprosium').formula('Nd2PrPmTbDy').noDecomp(),
    new MaterialDef('artificial_cerebrospinal_fluid').fluid().color(0xA8D8E8).iconSet(GTMaterialIconSet.FLUID).formula('2Na2KCaMgC6H28O12').components('2x sodium, 2x potassium, 1x calcium, 1x magnesium, 2x glycerol, 6x distilled_water').noDecomp(),

    new MaterialDef('bacteria_seed').dust().color(0xFFFFFF).iconSet('bacteria_seed')
        .unify({ dustTiny: true, dustSmall: true }),
    new MaterialDef('bacteria_cultivated').dust().color(0xFFFFFF).iconSet('bacteria_cultivated')
        .unify({ dustTiny: true, dustSmall: true }),
    new MaterialDef('bacteria_vegetative').dust().color(0xFFFFFF).iconSet('bacteria_vegetative')
        .unify({ dustTiny: true, dustSmall: true }),
    new MaterialDef('bacteria_matrix').dust().color(0xFFFFFF).iconSet('bacteria_matrix')
        .unify({ dustTiny: true, dustSmall: true }),
    new MaterialDef('bacteria_mutated').dust().color(0xFFFFFF).iconSet('bacteria_mutated')
        .unify({ dustTiny: true, dustSmall: true }),
    new MaterialDef('bacteria_colony').dust().color(0xFFFFFF).iconSet('bacteria_colony')
        .unify({ dustTiny: true, dustSmall: true }),


    new MaterialDef('bismuth_selenide').dust().color(0x2E4A52).iconSet('METALLIC').formula('Bi2Se3').components('2x bismuth, 3x selenium'),
    new MaterialDef('indium_antimonide').dust().color(0x6B6F7A).iconSet('METALLIC').formula('InSb').components('1x indium, 1x antimony'),
    new MaterialDef('lithium_niobate').dust().color(0xC4B8D8).iconSet('SHINY').formula('LiNbO3').components('1x lithium, 1x niobium, 3x oxygen'),
    new MaterialDef('gallium_nitride').dust().color(0xC9B458).iconSet('DULL').formula('GaN').components('1x gallium, 1x nitrogen'),
    new MaterialDef('aluminium_nitride').dust().color(0xA9B7C6).iconSet('DULL').formula('AlN').components('1x aluminium, 1x nitrogen'),
    new MaterialDef('vanadium_dioxide').dust().color(0x2F4F6F).iconSet('DULL').formula('VO2').components('1x vanadium, 2x oxygen'),
    new MaterialDef('cobalt_iron_boride').dust().color(0x4A5A78).iconSet('METALLIC').formula('CoFeB').components('1x cobalt, 1x iron, 1x boron'),
    new MaterialDef('magnesium_oxide').dust().color(0xDAD4C8).iconSet('DULL').formula('MgO').components('1x magnesium, 1x oxygen'),
    new MaterialDef('europium_yttrium_silicate').dust().color(0xD98C8C).iconSet('SHINY').formula('EuY2SiO5').components('1x europium, 2x yttrium, 1x silicon, 5x oxygen'),
    new MaterialDef('praseodymium_yttrium_silicate').dust().color(0xA8CF7A).iconSet('SHINY').formula('PrY2SiO5').components('1x praseodymium, 2x yttrium, 1x silicon, 5x oxygen'),


    new MaterialDef('bismuth_antimony_telluride').dust().color(0x5A5F78).iconSet('METALLIC').formula('BiSbTe3').components('1x bismuth, 1x antimony, 3x tellurium'),
    new MaterialDef('zirconium_diboride').dust().color(0x6E7C86).iconSet('METALLIC').formula('ZrB2').components('1x zirconium, 2x boron'),
    new MaterialDef('tungsten_diselenide').dust().color(0x3C3A44).iconSet('METALLIC').formula('WSe2').components('1x tungsten, 2x selenium'),
    new MaterialDef('indium_selenide').dust().color(0x8A3E3A).iconSet('DULL').formula('InSe').components('1x indium, 1x selenium'),
    new MaterialDef('zirconium_dioxide').dust().color(0xE2DCCB).iconSet('DULL').formula('ZrO2').components('1x zirconium, 2x oxygen'),
    new MaterialDef('zirconium_titanate').dust().color(0xCFC7B0).iconSet('DULL').formula('ZrTiO4').components('1x zirconium, 1x titanium, 4x oxygen'),
    new MaterialDef('boric_acid').dust().color(0xDDE8EC).iconSet('DULL').noDecomp().formula('H3BO3').components('3x hydrogen, 1x boron, 3x oxygen'),
    new MaterialDef('boron_trioxide').dust().color(0xC4D8DE).iconSet('DULL').noDecomp().formula('B2O3').components('2x boron, 3x oxygen'),
    new MaterialDef('boron_nitride').dust().color(0xEAE4D2).iconSet('DULL').noDecomp().formula('BN').components('1x boron, 1x nitrogen'),
    new MaterialDef('trimethyl_borate').fluid().color(0xA9DBA0).iconSet('FLUID').noDecomp().formula('B(OCH3)3').components('1x boron, 3x carbon, 9x hydrogen, 3x oxygen'),
    new MaterialDef('sodium_hydride').dust().color(0xAEB4BF).iconSet('DULL').noDecomp().formula('NaH').components('1x sodium, 1x hydrogen'),
    new MaterialDef('sodium_borohydride').dust().color(0xE4DCC0).iconSet('DULL').noDecomp().formula('NaBH4').components('1x sodium, 1x boron, 4x hydrogen'),
    new MaterialDef('sodium_methoxide').dust().color(0xEBD9B8).iconSet('DULL').noDecomp().formula('NaOCH3').components('1x sodium, 1x oxygen, 1x carbon, 3x hydrogen'),
    new MaterialDef('ammonia_borane').dust().color(0xC6DDF2).iconSet('DULL').noDecomp().formula('NH3BH3').components('1x nitrogen, 1x boron, 6x hydrogen'),
    new MaterialDef('lanthanum_hydride').dust().color(0x3C4150).iconSet('METALLIC').noDecomp().formula('LaH3').components('1x lanthanum, 3x hydrogen'),
    new MaterialDef('lanthanum_superhydride').dust().color(0x4C95A0).iconSet('SHINY').noDecomp().formula('LaH10').components('1x lanthanum, 10x hydrogen'),
    new MaterialDef('boron_carbide').dust().color(0x2C2F36).iconSet('DULL').noDecomp().formula('B4C').components('4x boron, 1x carbon'),
    new MaterialDef('hafnium_dioxide').dust().color(0xD3CDE0).iconSet('DULL').noDecomp().formula('HfO2').components('1x hafnium, 2x oxygen'),
    new MaterialDef('hafnium_diboride').dust().color(0x76828F).iconSet('METALLIC').noDecomp().formula('HfB2').components('1x hafnium, 2x boron'),
    new MaterialDef('raw_carbon_nanotube').dust().color(0x34302E).iconSet('DULL').noDecomp().formula('C12Fe').components('12x carbon, 1x iron'),
    new MaterialDef('carbon_nanotube').dust().color(0x4A5058).iconSet('SHINY').noDecomp().formula('C').components('1x carbon'),
    new MaterialDef('semiconducting_carbon_nanotube').dust().color(0x4C6E9E).iconSet('SHINY').noDecomp().formula('C').components('1x carbon'),
    new MaterialDef('metallic_carbon_nanotube').dust().color(0x9C7A50).iconSet('SHINY').noDecomp().formula('C').components('1x carbon'),
    new MaterialDef('broken_carbon_nanotube').dust().color(0x6B6660).iconSet('ROUGH').noDecomp().formula('C').components('1x carbon'),
    new MaterialDef('boron_10').dust().color(0x9A8F6E).iconSet('DULL').noDecomp().formula('B¹⁰').components('1x boron'),
    new MaterialDef('boron_11').dust().color(0x5F7350).iconSet('DULL').noDecomp().formula('B¹¹').components('1x boron'),
    new MaterialDef('boron_triiodide').dust().color(0xA86E8C).iconSet('SHINY').noDecomp().formula('BI3').components('1x boron, 3x iodine'),
    new MaterialDef('cubic_boron_arsenide').dust().color(0x8C3A30).iconSet('SHINY').noDecomp().formula('BAs').components('1x boron, 1x arsenic'),
    new MaterialDef('monolayer_graphene').dust().color(0x56707C).iconSet('METALLIC').noDecomp().formula('C').components('1x carbon'),
    new MaterialDef('twisted_bilayer_graphene').dust().color(0x3E6E74).iconSet('METALLIC').noDecomp().formula('C2').components('2x carbon'),
    new MaterialDef('twisted_graphene').dust().color(0x2F9A94).iconSet('SHINY').noDecomp().formula('C2·BN').components('2x carbon, 1x boron_nitride'),
    new MaterialDef('carbon_14').dust().color(0x3F6B5A).iconSet('RADIOACTIVE').noDecomp().formula('C¹⁴').components('1x carbon'),
    new MaterialDef('supercritical_carbon_dioxide').fluid().color(0x8FB7C9).iconSet('FLUID').noDecomp().formula('CO2').components('1x carbon, 2x oxygen'),
    new MaterialDef('dysprosium_titanate').dust().color(0xE0A050).iconSet('SHINY').formula('Dy2Ti2O7').components('2x dysprosium, 2x titanium_dioxide, 3x oxygen'),
    new MaterialDef('gadolinium_zirconate').dust().color(0xC8D2D8).iconSet('DULL').formula('Gd2Zr2O7').components('2x gadolinium, 2x zirconium, 7x oxygen'),
    new MaterialDef('barium_titanate').dust().color(0xB9B4A4).iconSet('DULL').formula('BaTiO3').components('1x barium, 1x titanium, 3x oxygen'),
    new MaterialDef('cadmium_zinc_telluride').dust().color(0x6A5F52).iconSet('METALLIC').formula('CdZnTe2').components('1x cadmium, 1x zinc, 2x tellurium'),
    new MaterialDef('gadolinium_oxysulfide').dust().color(0xBFD98A).iconSet('DULL').formula('Gd2O2S').components('2x gadolinium, 2x oxygen, 1x sulfur'),
    new MaterialDef('gadolinium_iron_garnet').dust().color(0x6B4E3D).iconSet('SHINY').formula('Gd3Fe5O12').components('3x gadolinium, 5x iron, 12x oxygen'),
    new MaterialDef('gadolinium_gallium_garnet').dust().color(0xD8C8A0).iconSet('SHINY').formula('Gd3Ga5O12').components('3x gadolinium, 5x gallium, 12x oxygen'),


    new MaterialDef('chromium_disilicide').dust().ingot().color(0x7E8A95).iconSet('METALLIC').formula('CrSi2').components('1x chromium, 2x silicon').materialsBasic()
        .blast({ temp: COIL_TEMPS.TRINIUM, eut: ZPM, duration: 1200 }),
    new MaterialDef('nickel_silicide').dust().ingot().color(0x8FA3A8).iconSet('METALLIC').formula('NiSi').components('1x nickel, 1x silicon').materialsBasic()
        .blast({ temp: COIL_TEMPS.TRINIUM, eut: ZPM, duration: 1200 }),
    new MaterialDef('titanium_nitride').dust().ingot().color(0xD4A940).iconSet('SHINY').formula('TiN').components('1x titanium, 1x nitrogen').materialsBasic()
        .blast({ temp: COIL_TEMPS.TRINIUM, eut: ZPM, duration: 1200 }),
    new MaterialDef('nickel_germanide').dust().ingot().color(0x93A39B).iconSet('METALLIC').formula('NiGe').components('1x nickel, 1x germanium').materialsBasic()
        .blast({ temp: COIL_TEMPS.TRINIUM, eut: ZPM, duration: 1200 }),
    new MaterialDef('sendust').dust().ingot().color(0x7D7F86).iconSet('METALLIC').formula('Fe17Si2Al').components('17x iron, 2x silicon, 1x aluminium').noDecomp().materialsBasic()
        .blast({ temp: COIL_TEMPS.TRINIUM, eut: ZPM, duration: 1200 }),
    new MaterialDef('ruthenium_dioxide').dust().ingot().color(0x1F2A35).iconSet('METALLIC').formula('RuO2').components('1x ruthenium, 2x oxygen').materialsBasic()
        .blast({ temp: COIL_TEMPS.DRACONIUM, eut: UV, duration: 1200 }),
    new MaterialDef('erbium_disilicide').dust().ingot().color(0xC98FA0).iconSet('METALLIC').formula('ErSi2').components('1x erbium, 2x silicon').materialsBasic()
        .blast({ temp: COIL_TEMPS.DRACONIUM, eut: UV, duration: 1200 }),
    new MaterialDef('gold_germanium').dust().ingot().color(0xD8B94E).iconSet('SHINY').formula('AuGe').components('1x gold, 1x germanium').materialsBasic()
        .blast({ temp: COIL_TEMPS.DRACONIUM, eut: UV, duration: 1200 }),
    new MaterialDef('permendur').dust().ingot().color(0x59606E).iconSet('METALLIC').formula('Fe49Co49V2').components('49x iron, 49x cobalt, 2x vanadium').noDecomp().materialsBasic()
        .blast({ temp: COIL_TEMPS.DRACONIUM, eut: UV, duration: 1200 }),

    new MaterialDef('silicon_germanium').dust().ingot().color(0x7A8BA3).iconSet('METALLIC').formula('Si4Ge').components('4x silicon, 1x germanium').flags(GTMaterialFlags.GENERATE_PLATE)
        .blast({ temp: COIL_TEMPS.TRINIUM, eut: UV, duration: 1200 }),
    new MaterialDef('indium_phosphide').modify().dust().ingot().color(0x4B3A5E).iconSet('METALLIC').formula('InP').components('1x indium, 1x phosphorus').flags(GTMaterialFlags.GENERATE_PLATE)
        .blastCoil({ temp: COIL_TEMPS.DRACONIUM_AWAKENED, eut: UHV, duration: 1200 }),
    new MaterialDef('langasite').dust().color(0xB8CFC4).iconSet('SHINY').formula('La3Ga5SiO14').components('3x lanthanum, 5x gallium, 1x silicon, 14x oxygen'),
    new MaterialDef('tungsten_hexafluoride').fluid().gas().color(0xC8C2B4).iconSet('FLUID').formula('WF6').components('1x tungsten, 6x fluorine').noDecomp(),

    new MaterialDef('indium_gallium_arsenide').dust().color(0x6E4A5E).iconSet('METALLIC').formula('InGaAs2').components('1x indium, 1x gallium, 2x arsenic'),
    new MaterialDef('aluminium_gallium_nitride').dust().color(0x9A8F6A).iconSet('DULL').formula('AlGaN2').components('1x aluminium, 1x gallium, 2x nitrogen'),
    new MaterialDef('tantalum_hafnium_carbide').dust().color(0x3E4A4A).iconSet('METALLIC').formula('Ta4HfC5').components('4x tantalum, 1x hafnium, 5x carbon'),

    //silicate leach line
    new MaterialDef('silicate_leach_liquor').fluid().color(0x7A6A55).iconSet('FLUID').noDecomp(),
    new MaterialDef('alum_mother_liquor').fluid().color(0x8A7A5C).iconSet('FLUID').noDecomp(),
    new MaterialDef('alum_solution').fluid().color(0x9A9A7C).iconSet('FLUID').noDecomp(),
    new MaterialDef('iron_free_liquor').fluid().color(0x6E8A7A).iconSet('FLUID').noDecomp(),
    new MaterialDef('vanadium_free_liquor').fluid().color(0x7C9A62).iconSet('FLUID').noDecomp(),
    new MaterialDef('aluminium_free_liquor').fluid().color(0x628A8A).iconSet('FLUID').noDecomp(),
    new MaterialDef('rare_earth_free_liquor').fluid().color(0x5E7C94).iconSet('FLUID').noDecomp(),
    new MaterialDef('magnesium_brine').fluid().color(0x6A6E94).iconSet('FLUID').noDecomp(),
    new MaterialDef('lithium_brine').fluid().color(0x8A6A94).iconSet('FLUID').noDecomp(),
    new MaterialDef('felsic_lime_mix').dust().color(0xB8AFA0).iconSet('DULL').noDecomp(),
    new MaterialDef('silicate_sinter').dust().color(0x9C938A).iconSet('DULL').noDecomp(),
    new MaterialDef('potassium_alum').dust().color(0xC9D1D6).iconSet('DULL').formula('KAl(SO4)2').components('1x potassium, 1x aluminium, 2x sulfur, 8x oxygen'),
    new MaterialDef('crude_rubidium_caesium_alum').dust().color(0xBFC7B8).iconSet('DULL').noDecomp(),
    new MaterialDef('refined_rubidium_caesium_alum').dust().color(0xD0D8C4).iconSet('DULL').noDecomp(),

    new MaterialDef('mixed_gem').dust().color(0x8C84B0).iconSet('QUARTZ').noDecomp(),
    new MaterialDef('mixed_gem_calcine').dust().color(0xB89C9A).iconSet('DULL').noDecomp(),
    new MaterialDef('mixed_gem_residue').dust().color(0x9C7C70).iconSet('DULL').noDecomp(),
    new MaterialDef('mixed_gem_lime_cake').dust().color(0xA89484).iconSet('DULL').noDecomp(),
    new MaterialDef('mixed_gem_rare_earth').dust().color(0xC4B08C).iconSet('DULL').noDecomp(),
    new MaterialDef('sodium_aluminate').dust().color(0xD9D2C4).iconSet('DULL').formula('NaAlO2').components('1x sodium, 1x aluminium, 2x oxygen'),

    new MaterialDef('green_slime').dust().color(0x7EBE5C).iconSet('DULL').noDecomp(),
    new MaterialDef('blue_slime').dust().color(0x5C8FD6).iconSet('DULL').noDecomp(),
    new MaterialDef('slime_slurry').fluid().color(0x74B88C).iconSet('FLUID').noDecomp(),
    new MaterialDef('slime_waste_water').fluid().color(0x8A9A6A).iconSet('FLUID').noDecomp(),

   
    new MaterialDef('iridium').modify().flags(GTMaterialFlags.GENERATE_ROTOR)
        .byproducts(['osmium_tetroxide', 'rhodium_sulfate'])
        .unify({ rawOre: 'alltheores:raw_iridium', ore: 'alltheores:iridium_ore', oreDeepslate: 'alltheores:deepslate_iridium_ore', oreNetherrack: 'alltheores:nether_iridium_ore' }),


    new MaterialDef('rhodium_plated_palladium').modify().flags(GTMaterialFlags.GENERATE_GEAR, GTMaterialFlags.GENERATE_FRAME),
    new MaterialDef('palladium').modify().flags(GTMaterialFlags.GENERATE_LONG_ROD, GTMaterialFlags.GENERATE_ROTOR),

    new MaterialDef('dimensionally_transcendent_portal_fluid').fluid().color(0x00E5FF).iconSet('FLUID').noDecomp(),
    
    new MaterialDef('litherite').fluid().dust().gem().color(0x00A858).iconSet('EMERALD').flags(GTMaterialFlags.GENERATE_PLATE)
        .unify({ gemFlawless: true, gemExquisite: true, dustSmall: true, dustTiny: true, gem: 'envirocore:litherite_crystal', block: 'envirocore:litherite', dust: 'envirocore:litherite_powder' }),
    new MaterialDef('erodium').fluid().dust().gem().color(0x5A4C9A).iconSet('AMETHYST').flags(GTMaterialFlags.GENERATE_PLATE)
        .unify({ gemFlawless: true, gemExquisite: true, dustSmall: true, dustTiny: true, gem: 'envirocore:erodium_crystal', block: 'envirocore:erodium', dust: 'envirocore:erodium_powder' }),
    new MaterialDef('lonsdaleite').fluid().dust().gem().color(0x1F5C85).iconSet('DIAMOND').flags(GTMaterialFlags.GENERATE_PLATE)
        .unify({ gemFlawless: true, gemExquisite: true, dustSmall: true, dustTiny: true, gem: 'envirocore:lonsdaleite_crystal' }),
    new MaterialDef('kyronite').fluid().dust().gem().color(0x7A2E70).iconSet('RUBY').flags(GTMaterialFlags.GENERATE_PLATE)
        .unify({ gemFlawless: true, gemExquisite: true, dustSmall: true, dustTiny: true, gem: 'envirocore:kyronite_crystal', block: 'envirocore:kyronite', dust: 'envirocore:kyronite_powder' }),
    new MaterialDef('pladium').fluid().dust().gem().color(0x2E3F8A).iconSet('LAPIS').flags(GTMaterialFlags.GENERATE_PLATE)
        .unify({ gemFlawless: true, gemExquisite: true, dustSmall: true, dustTiny: true, gem: 'envirocore:pladium_crystal', block: 'envirocore:pladium', dust: 'envirocore:pladium_powder' }),
    new MaterialDef('ionite').fluid().dust().gem().color(0x5DB4E6).iconSet('DIAMOND').flags(GTMaterialFlags.GENERATE_PLATE)
        .unify({ gemFlawless: true, gemExquisite: true, dustSmall: true, dustTiny: true, gem: 'envirocore:ionite_crystal', block: 'envirocore:ionite', dust: 'envirocore:ionite_powder' }),
    new MaterialDef('aethium').fluid().dust().gem().color(0x3C3C50).iconSet('OPAL').flags(GTMaterialFlags.GENERATE_PLATE)
        .unify({ gemFlawless: true, gemExquisite: true, dustSmall: true, dustTiny: true, gem: 'envirocore:aethium_crystal', block: 'envirocore:aethium', dust: 'envirocore:aethium_powder' }),
    new MaterialDef('nanorite').fluid().dust().gem().color(0x7A4E92).iconSet('AMETHYST').flags(GTMaterialFlags.GENERATE_PLATE)
        .unify({ gemFlawless: true, gemExquisite: true, dustSmall: true, dustTiny: true, gem: 'envirocore:nanorite_crystal', block: 'envirocore:nanorite', dust: 'envirocore:nanorite_powder' }),
    new MaterialDef('xerothium').fluid().dust().gem().color(0xA6EAE4).iconSet('DIAMOND').flags(GTMaterialFlags.GENERATE_PLATE)
        .unify({ gemFlawless: true, gemExquisite: true, dustSmall: true, dustTiny: true, gem: 'envirocore:xerothium_crystal', block: 'envirocore:xerothium', dust: 'envirocore:xerothium_powder' }),


    new MaterialDef('mica_pulp').dust().color(0xC2BED2).iconSet('DULL'),
    new MaterialDef('mica_base').ingot().color(0xCFC8B4).iconSet('DULL').noSmelting().noBlocks()
        .flags(GTMaterialFlags.GENERATE_PLATE)
        .unify({ ingot: true, nugget: true, block: true, dustSmall: true, dustTiny: true }),
    new MaterialDef('mica_insulator').ingot().color(0xC4D4EA).iconSet('SHINY').noSmelting().noBlocks()
        .flags(GTMaterialFlags.GENERATE_PLATE, GTMaterialFlags.GENERATE_FOIL)
        .unify({ ingot: true, nugget: true, block: true, dustSmall: true, dustTiny: true }),

    //new bacteria line
    new MaterialDef('living_gaia').ingot().color(0x9FE0B8).iconSet('METALLIC').flags(GTMaterialFlags.GENERATE_PLATE).noSmelting(),
    new MaterialDef('enchanted_ash').color(0xE3D5B8).iconSet('DULL').dust()
        .unify({ dustTiny: true, dustSmall: true,dust: 'eidolon:enchanted_ash' }),
    new MaterialDef('bone_char').color(0xC9BBA0).iconSet('DULL').formula('Ca4K2Na2C2SH4O10Ea').dust().components('1x bone, 1x enchanted_ash, 1x soda_ash, 1x ash, 1x gypsum, 1x potash').noDecomp(),
    new MaterialDef('hell_essence').dust().color(0xFFFFFF).iconSet('hell_essence')
        .unify({ dustTiny: true, dustSmall: true }),

    new MaterialDef('contaminated_bacteria_fluid').fluid().color(0x6E7A2C).iconSet('FLUID').noDecomp(),
    new MaterialDef('refractory_wax').dust().color(0xD8CBA0).iconSet('DULL')
        .unify({ dust: 'forestry:refractory_wax', dustSmall: true, dustTiny: true }),
            
    new MaterialDef('refractory_composite').ingot().color(0x8C4A2B).iconSet('DULL').components('2x refractory_wax, 2x brick, 2x blazing_pyrotheum').flags(GTMaterialFlags.GENERATE_PLATE),
    new MaterialDef('amber').color(0xFFB300).iconSet('RUBY').dust().gem().formula('C10H16O').components('10x carbon, 16x hydrogen, 1x oxygen')
        .unify({ gem: 'forestry:amber', dustTiny: true, dustSmall: true }),

    new MaterialDef('soul_wax').dust().color(0x5B8DA7).iconSet('DULL')
        .unify({ dust: 'mobees:soul_wax', dustSmall: true, dustTiny: true }),

    new MaterialDef('arcane_wax').dust().color(0x915973).iconSet('DULL')
        .unify({ dust: 'mobees:arcane_wax', dustSmall: true, dustTiny: true }),

    new MaterialDef('arcane_wax_blend').dust().ingot().color(0x84609A).iconSet('DULL').flags(GTMaterialFlags.GENERATE_PLATE)
        .components('1x soul_wax, 1x arcane_wax, 1x netherite, 1x source')
        .unify({ dustSmall: true, dustTiny: true }),

    new MaterialDef('succinic_acid').fluid().color(0xE6D9B0).iconSet('FLUID').noDecomp().formula('C4H6O4').components('4x carbon, 6x hydrogen, 4x oxygen'),        
    new MaterialDef('amber_oil').fluid().color(0xB8731A).iconSet('FLUID').noDecomp().formula('C10H16O').components('10x carbon, 16x hydrogen, 1x oxygen'),
    new MaterialDef('succinic_anhydride').dust().color(0xEFE6CF).iconSet('DULL').noDecomp().formula('C4H4O3').components('4x carbon, 4x hydrogen, 3x oxygen'),

    new MaterialDef('titanium_palladium_gold').ingot().fluid().color(0xE3B23C).iconSet('METALLIC').formula('Au3TiPd').components('3x gold, 1x titanium, 1x palladium').noSmelting().materialsBasic()
        .blast({ temp: COIL_TEMPS.HSS_G, eut: IV, duration: 1200 }),

    new MaterialDef('titanium_gold').dust().color(0xCDB36B).iconSet('SHINY').formula('Ti3Au').components('3x titanium, 1x gold'),

    new MaterialDef('vitallium').ingot().fluid().color(0x8F9CB0).iconSet('SHINY').formula('Co5Cr2Mo').components('5x cobalt, 2x chromium, 1x molybdenum').materialsBasic()
        .blast({ temp: COIL_TEMPS.HSS_G, eut: IV, duration: 1600 }),

    new MaterialDef('beryllium_copper').ingot().fluid().color(0xC27A4E).iconSet('METALLIC').formula('Cu6Be').components('6x copper, 1x beryllium').materialsBasic()
        .blast({ temp: COIL_TEMPS.NICHROME, eut: EV, duration: 800 }),

    new MaterialDef('bismuth_gold').ingot().fluid().color(0xE6BC86).iconSet('SHINY').formula('Au3Bi').components('3x gold, 1x bismuth')
        .blast({ temp: COIL_TEMPS.KANTHAL, eut: HV, duration: 600 }),

    new MaterialDef('dry_ice').dust().color(0xD3E6EF).iconSet('DULL').formula('CO2').components('1x carbon, 2x oxygen').noDecomp()
        .unify({ block: 'powah:dry_ice' }),

    new MaterialDef('acid_hydrolysate').fluid().color(0xC9A66B).iconSet('FLUID'),
    new MaterialDef('peptone_solution').fluid().color(0xD8B878).iconSet('FLUID'),
    new MaterialDef('meat_peptone_broth').fluid().color(0x9C6B3F).iconSet('FLUID'),
    new MaterialDef('concentrated_peptone_broth').fluid().color(0x7A4A28).iconSet('FLUID'),
    new MaterialDef('calcium_glycerophosphate_solution').fluid().color(0xE6DFC4).iconSet('FLUID').noDecomp().formula('CaC3H7O6P(H2O)').components('1x calcium, 3x carbon, 7x hydrogen, 6x oxygen, 1x phosphorus, 1x water'),
    new MaterialDef('trace_metal_solution').fluid().color(0x6FA58A).iconSet('FLUID').noDecomp().formula('MgFeZn(SO4)3').components('1x magnesium, 1x iron, 1x zinc, 3x sulfur, 12x oxygen'),
    new MaterialDef('mineral_supplement').fluid().color(0xB5C48A).iconSet('FLUID'),
    new MaterialDef('protein_growth_medium').fluid().color(0xC48F4A).iconSet('FLUID'),

    //liveroot
    new MaterialDef('extracted_liveroot').dust().color(0x7A9A52).iconSet('ROUGH').noDecomp(),
    new MaterialDef('liveroot_extract').fluid().color(0x5FA85A).noDecomp(),
    new MaterialDef('cellulose_pulp').dust().color(0xD9C9A0).iconSet('DULL').noDecomp().formula('C6H10O5').components('6x carbon, 10x hydrogen, 5x oxygen'),
    new MaterialDef('black_liquor').fluid().color(0x2B2118).noDecomp(),
    new MaterialDef('crude_tall_oil').fluid().color(0xB8742A).noDecomp(),
    new MaterialDef('desoaped_black_liquor').fluid().color(0x4A3526).noDecomp(),
    new MaterialDef('tall_oil_fatty_acid').fluid().color(0xD6A84E).noDecomp().formula('C18H34O2').components('18x carbon, 34x hydrogen, 2x oxygen'),
    new MaterialDef('tall_oil_rosin').dust().color(0xC98A2B).iconSet('DULL').noDecomp().formula('C20H30O2').components('20x carbon, 30x hydrogen, 2x oxygen'),
    new MaterialDef('stearic_acid').dust().color(0xE8D9B0).iconSet('DULL').noDecomp().formula('C18H36O2').components('18x carbon, 36x hydrogen, 2x oxygen'),
    new MaterialDef('lignin').dust().color(0x6B4A32).iconSet('DULL').noDecomp(),
    new MaterialDef('spent_liquor').fluid().color(0x7A6A4A).noDecomp(),
    new MaterialDef('cellulose_hydrolysate').fluid().color(0xC9B27A).noDecomp().formula('C6H12O6').components('6x carbon, 12x hydrogen, 6x oxygen'),
    new MaterialDef('hydrolysis_residue').dust().color(0x5A4A3A).iconSet('DULL').noDecomp(),
    new MaterialDef('bio_oil').fluid().color(0x3A2A1C).noDecomp(),
    new MaterialDef('biochar').dust().color(0x2A2A2E).iconSet('DULL').noDecomp(),
    new MaterialDef('common_ink').fluid().color(0x242B4A).iconSet('FLUID').noDecomp().formula('C·H2O·CuSO4·Magebloom').components('1x ink, 1x copper_ii_sulfate, 1x magebloom')
        .unify({ fluid: 'irons_spellbooks:common_ink' }),
    new MaterialDef('uncommon_ink').fluid().color(0x1F4A3A).iconSet('FLUID').noDecomp().formula('C·H2O·CuSO4·Magebloom·FeCl3·B🜛').components('1x common_ink, 1x iron_iii_chloride, 1x manasteel')
        .unify({ fluid: 'irons_spellbooks:uncommon_ink' }),
    new MaterialDef('rare_ink').fluid().color(0x1F3F7A).iconSet('FLUID').noDecomp().formula('C·H2O·CuSO4·Magebloom·FeCl3·B🜛·Ti3Au·Bτ').components('1x uncommon_ink, 1x titanium_gold, 1x elementium')
        .unify({ fluid: 'irons_spellbooks:rare_ink' }),
    new MaterialDef('epic_ink').fluid().color(0x4A2278).iconSet('FLUID').noDecomp().formula('C·H2O·CuSO4·Magebloom·FeCl3·B🜛·Ti3Au·Bτ·Si4O8Fe·Bφ').components('1x rare_ink, 1x amethyst, 1x terrasteel')
        .unify({ fluid: 'irons_spellbooks:epic_ink' }),
    new MaterialDef('legendary_ink').fluid().color(0x8A5A12).iconSet('FLUID').noDecomp().formula('C·H2O·CuSO4·Magebloom·FeCl3·B🜛·Ti3Au·Bτ·Si4O8Fe·Bφ·Et·B☄').components('1x epic_ink, 1x eternal, 1x alfsteel')
        .unify({ fluid: 'irons_spellbooks:legendary_ink' }),

    new MaterialDef('nectar').fluid().color(0xF2B646).iconSet('FLUID').noDecomp(),

    new MaterialDef('stainless_steel').modify().flags(GTMaterialFlags.GENERATE_DENSE),
    new MaterialDef('titanium').modify().flags(GTMaterialFlags.GENERATE_DENSE),

    //ma redesign    
    new MaterialDef('prosperity')
        .noSmelting().ore().color(0xA8C3C3).iconSet('SHINY').ingot().dust().materialsBasic().fluid()
        .unify({ ore: 'mysticalagriculture:prosperity_ore', oreDeepslate: 'mysticalagriculture:deepslate_prosperity_ore', oreNetherrack: 'mysticalagradditions:nether_prosperity_ore', oreEndstone: 'mysticalagradditions:end_prosperity_ore', ingot: 'mysticalagriculture:prosperity_ingot', nugget: 'mysticalagriculture:prosperity_nugget', block: 'mysticalagriculture:prosperity_ingot_block' }),

    new MaterialDef('soulium')
        .noSmelting().ore().color(0x5A3726).iconSet('SHINY').ingot().dust().fluid().materialsBasic().noSmelting()        
        .unify({ oreNetherrack: 'mysticalagriculture:soulium_ore', ingot: 'mysticalagriculture:soulium_ingot', nugget: 'mysticalagriculture:soulium_nugget', dust: 'mysticalagriculture:soulium_dust', block: 'mysticalagriculture:soulium_ingot_block', fluid: 'mysticalagradditions:molten_soulium' }),

    new MaterialDef('inferium')
        .color(0x6E8400).iconSet('SHINY').ingot().dust().materialsBasic()
        .unify({ ingot: 'mysticalagriculture:inferium_ingot', nugget: 'mysticalagriculture:inferium_nugget', block: 'mysticalagriculture:inferium_ingot_block' }),

    new MaterialDef('inferium_essence')
        .dust().fluid().ore(2).color(0x6E8400).iconSet('SHINY').noSmelting()
        .byproducts(['inferium_essence', 'apatite', 'prosperity'])
        .unify({ dust: 'mysticalagriculture:inferium_essence', ore: 'mysticalagriculture:inferium_ore', oreDeepslate: 'mysticalagriculture:deepslate_inferium_ore', oreNetherrack: 'mysticalagradditions:nether_inferium_ore', oreEndstone: 'mysticalagradditions:end_inferium_ore', block: 'mysticalagriculture:inferium_block' }),


    new MaterialDef('prudentium_essence')
        .dust().fluid().color(0x007C14).iconSet('SHINY').noSmelting()
        .unify({ dust: 'mysticalagriculture:prudentium_essence', block: 'mysticalagriculture:prudentium_block' }),

    new MaterialDef('tertium_essence')
        .dust().fluid().color(0xA63900).iconSet('SHINY').noSmelting()
        .unify({ dust: 'mysticalagriculture:tertium_essence', block: 'mysticalagriculture:tertium_block' }),

    new MaterialDef('imperium_essence')
        .dust().fluid().color(0x0068B1).iconSet('SHINY').noSmelting()
        .unify({ dust: 'mysticalagriculture:imperium_essence', block: 'mysticalagriculture:imperium_block' }),

    new MaterialDef('supremium_essence')
        .dust().fluid().color(0xAE0000).iconSet('SHINY').noSmelting()
        .unify({ dust: 'mysticalagriculture:supremium_essence', block: 'mysticalagriculture:supremium_block' }),

    new MaterialDef('insanium_essence')
        .dust().fluid().color(0x5D0190).iconSet('SHINY').noSmelting()
        .unify({ dust: 'mysticalagradditions:insanium_essence', block: 'mysticalagradditions:insanium_block' }),

    new MaterialDef('extremium_essence')
        .dust().fluid().color(0x7A3010).iconSet('SHINY').noSmelting()
        .unify({ dust: 'mysticalexpansion:extremium_essence', block: 'mysticalexpansion:extremium_block' }),

    new MaterialDef('etherium_essence')
        .dust().fluid().color(0x00B8A8).iconSet('SHINY').noSmelting()
        .unify({ dust: 'mysticalexpansion:etherium_essence', block: 'mysticalexpansion:etherium_block' }),

    new MaterialDef('divinium_essence')
        .dust().fluid().color(0xBFBB00).iconSet('SHINY').noSmelting()
        .unify({ dust: 'mysticalexpansion:divinium_essence', block: 'mysticalexpansion:divinium_block' }),

    new MaterialDef('tertium')
        .color(0xA63900).iconSet('SHINY').ingot().dust().materialsBasic()
        .unify({ ingot: 'mysticalagriculture:tertium_ingot', nugget: 'mysticalagriculture:tertium_nugget', block: 'mysticalagriculture:tertium_ingot_block' }),

    new MaterialDef('imperium')
        .color(0x0068B1).iconSet('SHINY').ingot().dust().materialsBasic()
        .unify({ ingot: 'mysticalagriculture:imperium_ingot', nugget: 'mysticalagriculture:imperium_nugget', block: 'mysticalagriculture:imperium_ingot_block' }),

    new MaterialDef('prudentium')
        .color(0x007C14).iconSet('SHINY').ingot().dust().materialsBasic()
        .unify({ ingot: 'mysticalagriculture:prudentium_ingot', nugget: 'mysticalagriculture:prudentium_nugget', block: 'mysticalagriculture:prudentium_ingot_block' }),    

    new MaterialDef('supremium')
        .color(0xAE0000).iconSet('SHINY').ingot().dust().materialsBasic()
        .unify({ ingot: 'mysticalagriculture:supremium_ingot', nugget: 'mysticalagriculture:supremium_nugget', block: 'mysticalagriculture:supremium_ingot_block' }),

    new MaterialDef('awakened_supremium')
        .color(0xAE3200).iconSet('SHINY').ingot().dust().materialsBasic()
        .unify({ ingot: 'mysticalagriculture:awakened_supremium_ingot', nugget: 'mysticalagriculture:awakened_supremium_nugget', block: 'mysticalagriculture:awakened_supremium_ingot_block' }),

    new MaterialDef('insanium')
        .color(0x5D0190).iconSet('SHINY').ingot().dust().materialsBasic()
        .unify({ ingot: 'mysticalagradditions:insanium_ingot', nugget: 'mysticalagradditions:insanium_nugget', block: 'mysticalagradditions:insanium_ingot_block' }),

    new MaterialDef('divinium')
        .color(0xBFBB00).iconSet('SHINY').ingot().dust().materialsBasic()
        .unify({ ingot: 'mysticalexpansion:divinium_ingot', nugget: 'mysticalexpansion:divinium_nugget', block: 'mysticalexpansion:divinium_ingot_block' }),

    new MaterialDef('etherium')
        .color(0x00C6A9).iconSet('SHINY').ingot().dust().materialsBasic()
        .unify({ ingot: 'mysticalexpansion:etherium_ingot', nugget: 'mysticalexpansion:etherium_nugget', block: 'mysticalexpansion:etherium_ingot_block' }),

    new MaterialDef('extremium')
        .color(0x5A1E14).iconSet('SHINY').ingot().dust().materialsBasic()
        .unify({ ingot: 'mysticalexpansion:extremium_ingot', nugget: 'mysticalexpansion:extremium_nugget', block: 'mysticalexpansion:extremium_ingot_block' }),
    
    new MaterialDef('demineralized_kelp').dust().color(0x4F6B3A).iconSet('DULL').noDecomp(),
    
    new MaterialDef('crude_alginate_liquor').fluid().color(0x6B5A2E).iconSet('FLUID').noDecomp(),
    
    new MaterialDef('clarified_alginate_liquor').fluid().color(0xA68F3E).iconSet('FLUID').noDecomp(),
    
    new MaterialDef('calcium_alginate').dust().color(0xD9C27A).iconSet('DULL').noDecomp().formula('CaC12H14O12').components('1x calcium, 12x carbon, 14x hydrogen, 12x oxygen'),
    
    new MaterialDef('alginic_acid').dust().color(0xC9A84A).iconSet('DULL').noDecomp().formula('C6H8O6').components('6x carbon, 8x hydrogen, 6x oxygen'),
    
    new MaterialDef('cosmic_neutronium').ingot().dust().color(0xFFFFFF).iconSet('cosmic_neutronium').materialsAll().noDecomp(),

    new MaterialDef('nullsteel').ingot().dust().color(0xFFFFFF).iconSet('nullsteel').materialsAll().noDecomp(),

    new MaterialDef('ergolith').ingot().dust().color(0xFFFFFF).iconSet('ergolith').materialsAll().noDecomp(),

    new MaterialDef('everglass').dust().color(0xFFFFFF).iconSet('everglass').flags(GTMaterialFlags.GENERATE_PLATE).noDecomp(),

    new MaterialDef('klein').dust().color(0xFFFFFF).iconSet('klein').noDecomp(),

    new MaterialDef('degenerate_carbon').dust().color(0xFFFFFF).iconSet('degenerate_carbon').noDecomp(),

    new MaterialDef('horizon').dust().color(0xFFFFFF).iconSet('horizon').noDecomp(),

    new MaterialDef('splinter').dust().color(0xFFFFFF).iconSet('splinter').noDecomp(),

    new MaterialDef('dead_universe').dust().color(0xFFFFFF).iconSet('dead_universe').noDecomp(),

    new MaterialDef('unbinilium').dust().color(0xFFFFFF).iconSet('unbinilium').noDecomp(),

    new MaterialDef('unbihexium').dust().color(0xFFFFFF).iconSet('unbihexium').noDecomp(),

    new MaterialDef('unhexquadium').dust().color(0xFFFFFF).iconSet('unhexquadium').noDecomp(),

    new MaterialDef('liquid_light').fluid('customStill').color(0xF4FBFF).iconSet('FLUID').noDecomp(),

    new MaterialDef('molten_spacetime').fluid('customStill').color(0x3D4C8C).iconSet('FLUID').noDecomp(),

    new MaterialDef('negative_energy').fluid('customStill').color(0x2FB7D8).iconSet('FLUID').noDecomp(),

    new MaterialDef('prima_materia').fluid('customStill').color(0xC22A4A).iconSet('FLUID').noDecomp(),

    new MaterialDef('primordial_plasma').fluid('customStill').color(0xFF7A1F).iconSet('FLUID').noDecomp(),

    new MaterialDef('raw_nullsteel').fluid('customStill').color(0x6A727C).iconSet('FLUID').noDecomp(),

    new MaterialDef('raw_star_plasma').fluid('customStill').color(0xF2622A).iconSet('FLUID').noDecomp(),

    new MaterialDef('squeezed_light').fluid('customStill').color(0xCDEBFF).iconSet('FLUID').noDecomp(),

    new MaterialDef('stellar_core_plasma').fluid('customStill').color(0x8FC4FF).iconSet('FLUID').noDecomp(),

    new MaterialDef('stellar_corona_plasma').fluid('customStill').color(0xFFB48A).iconSet('FLUID').noDecomp(),

    new MaterialDef('stellar_mantle_plasma').fluid('customStill').color(0xE2461C).iconSet('FLUID').noDecomp(),

    new MaterialDef('neutron_superfluid').fluid().color(0x7FB8E8).iconSet('FLUID').noDecomp(),

    new MaterialDef('antihydrogen').gas().element('antihydrogen').color(0xC98BFF).iconSet('FLUID').noDecomp(),

    new MaterialDef('antihelium').gas().element('antihelium').color(0x48D6E8).iconSet('FLUID').noDecomp(),

    new MaterialDef('anticarbon').dust().element('anticarbon').color(0x3FBFD0).iconSet('SHINY').noDecomp(),

    new MaterialDef('mirror_diamond').gem().dust().color(0x9FF2FF).iconSet('DIAMOND').flags(GTMaterialFlags.GENERATE_PLATE).noDecomp().formula('C̄').components('1x anticarbon'),

    new MaterialDef('dark_superfluid').fluid().color(0x4A3A9A).iconSet('FLUID').noDecomp(),

    new MaterialDef('crude_infinity').fluid().color(0x6A4A8A).iconSet('FLUID').noDecomp(),

    new MaterialDef('positive_infinity').fluid().color(0xF0A0E8).iconSet('FLUID').noDecomp(),

    new MaterialDef('infinite_residue').fluid().color(0x5A5068).iconSet('FLUID').noDecomp(),

    new MaterialDef('finite_plasma').fluid().color(0xA8F0E0).iconSet('FLUID').noDecomp(),

    new MaterialDef('essence_nutrient').fluid().color(0x6AD88A).iconSet('FLUID').noDecomp(),

    new MaterialDef('spent_nutrient').fluid().color(0x7A6A4A).iconSet('FLUID').noDecomp(),

    new MaterialDef('sodium_alginate').dust().color(0xE3D3A0).iconSet('DULL').noDecomp().formula('NaC6H7O6').components('1x sodium, 6x carbon, 7x hydrogen, 6x oxygen'),

];


GTCEuStartupEvents.registry('gtceu:material', allthemods => {
    materials.forEach(m => m.register(allthemods));
});

StartupEvents.postInit(allthemods => {
    materials.forEach(m => m.applyUnification(true));
});

GTCEuStartupEvents.materialModification(event => {
    materials.forEach(m => m.applyUnification());
    materials.forEach(m => m.applyModification());
    materials.forEach(m => m.applyDecomposition());
    overwriteToolStats('allthemodium', 16.0, 6.0, 0, 5, true);
    overwriteToolStats('vibranium', 20.0, 8.0, 0, 6, true);
    overwriteToolStats('unobtainium', 24.0, 10.0, 0, 7, true);
    overwriteToolStats('manasteel', 12, 5, 1700, 5);
    overwriteToolStats('umbral_steel', 13, 5, 2000, 5);
    overwriteToolStats('terrasteel', 14, 5, 2500, 7);

});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.