// priority: 2000
// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

const GT_EXTRAS_NEEDED = '0.93'

const gtExtrasVersion = Platform.isLoaded('gtextras') ? String(Platform.getInfo('gtextras').version) : 'none'
const gtExtrasHas = gtExtrasVersion.split('.').map(part => parseInt(part) || 0)
const gtExtrasWants = GT_EXTRAS_NEEDED.split('.').map(part => parseInt(part))

if (gtExtrasHas[0] < gtExtrasWants[0] || (gtExtrasHas[0] == gtExtrasWants[0] && (gtExtrasHas[1] || 0) < gtExtrasWants[1])) {
    throw new Error('WRONG GT EXTRAS VERSION: this pack needs GT Extras ' + GT_EXTRAS_NEEDED + ' or newer, but found ' + gtExtrasVersion + '. Replace the gtextras jar in the mods folder.')
}
