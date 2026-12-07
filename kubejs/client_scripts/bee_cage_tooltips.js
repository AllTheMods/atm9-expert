// Productive Bees 12.6.0 stores the resolved bee name in the cage NBT.
ItemEvents.tooltip(event => {
    const beeCages = ['productivebees:bee_cage', 'productivebees:sturdy_bee_cage'];

    beeCages.forEach(cageId => {
        const cageNameKey = 'item.' + cageId.replace(':', '.');
        event.addAdvanced(cageId, (item, advanced, text) => {
            const nbt = item.nbt;
            if (!nbt || nbt.contains('CustomName') || nbt.getCompound('display').contains('Name') || text.isEmpty()) {
                return;
            }

            const entity = String(nbt.getString('entity'));
            const storedName = String(nbt.getString('name'));
            if (!storedName || !/^[a-z0-9_.-]+:[a-z0-9_./-]+$/.test(entity)) {
                return;
            }

            let beeNameKey = 'entity.' + entity.replace(':', '.').replace(/\//g, '.');
            if (entity === 'productivebees:configurable_bee') {
                const type = String(nbt.getString('type'));
                if (!/^[a-z0-9_.-]+:[a-z0-9_./-]+$/.test(type)) {
                    return;
                }

                // ConfigurableBee uses the type path with "_bee" removed, then appends "_bee".
                const beeName = type.split(':')[1].replace(/_bee/g, '');
                beeNameKey = 'entity.productivebees.' + beeName + '_bee';
            }

            const beeName = Text.translatable(beeNameKey);
            const localizedName = String(beeName.getString());
            if (localizedName === beeNameKey || localizedName === storedName) {
                return;
            }

            const title = text.get(0);
            const cageName = Text.translatable(cageNameKey);
            // Leave titles from newer mod versions or other tooltip handlers alone.
            if (String(title.getString()) !== cageName.getString() + ' (' + storedName + ')') {
                return;
            }

            text.set(0, Text.empty().append(cageName).append(' (').append(beeName).append(')').withStyle(title.getStyle()));
        });
    });
});
