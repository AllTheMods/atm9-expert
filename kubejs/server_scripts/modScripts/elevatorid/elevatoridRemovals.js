// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    const elevatoridRemovals = [
        'elevatorid:elevator_white',
        'elevatorid:elevator_orange',
        'elevatorid:elevator_magenta',
        'elevatorid:elevator_light_blue',
        'elevatorid:elevator_yellow',
        'elevatorid:elevator_lime',
        'elevatorid:elevator_pink',
        'elevatorid:elevator_gray',
        'elevatorid:elevator_light_gray',
        'elevatorid:elevator_cyan',
        'elevatorid:elevator_purple',
        'elevatorid:elevator_blue',
        'elevatorid:elevator_brown',
        'elevatorid:elevator_green',
        'elevatorid:elevator_red',
        'elevatorid:elevator_black'
    ];
    allthemods.remove(elevatoridRemovals.map(id => ({ id: id })));
});

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 9 Expert.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
