// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

const universeSound = (event, sound, pitch) => {
    const at = event.block
    event.server.runCommandSilent(`execute in ${event.level.dimension} run playsound ${sound} block @a ${at.x} ${at.y} ${at.z} 1 ${pitch}`)
}

BlockEvents.rightClicked('gtceu:sealed_universe', event => {
    if (String(event.hand) != 'MAIN_HAND' || event.player.crouching) return
    event.block.set('minecraft:air')
    event.block.popItem('gtceu:star_gate_assembly')
    universeSound(event, 'minecraft:block.beacon.activate', 0.6)
    event.cancel()
})

BlockEvents.rightClicked(event => {
    if (event.item.id != 'gtceu:star_gate_assembly' || !event.facing) return
    const spot = event.block.offset(event.facing)
    if (spot.id != 'minecraft:air' && spot.id != 'minecraft:water') return
    spot.set('minecraft:cobblestone')
    universeSound(event, 'minecraft:block.stone.place', 0.8)
    event.player.tell(Text.gold('Congratulations on beating All the Mods 9 Expert!'))
    if (!event.player.creative) event.item.count = event.item.count - 1
    event.cancel()
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.