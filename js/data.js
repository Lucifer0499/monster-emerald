// =============================================================================
// Monster Emerald - Data Definitions (Creatures, Moves, Types, Items, Trainers)
// Faithful to Pokémon Emerald mechanics with complete National Dex IDs
// =============================================================================

export const TYPE = {
    NORMAL: 'NORMAL',
    FIRE: 'FIRE',
    WATER: 'WATER',
    GRASS: 'GRASS',
    ELECTRIC: 'ELECTRIC',
    ICE: 'ICE',
    FIGHTING: 'FIGHTING',
    POISON: 'POISON',
    GROUND: 'GROUND',
    FLYING: 'FLYING',
    PSYCHIC: 'PSYCHIC',
    BUG: 'BUG',
    ROCK: 'ROCK',
    GHOST: 'GHOST',
    DRAGON: 'DRAGON',
    DARK: 'DARK',
    STEEL: 'STEEL',
    FAIRY: 'FAIRY'
};

export const TYPE_COLORS = {
    NORMAL: '#A8A878',
    FIRE: '#F08030',
    WATER: '#6890F0',
    GRASS: '#78C850',
    ELECTRIC: '#F8D030',
    ICE: '#98D8D8',
    FIGHTING: '#C03028',
    POISON: '#A040A0',
    GROUND: '#E0C068',
    FLYING: '#A890F0',
    PSYCHIC: '#F85888',
    BUG: '#A8B820',
    ROCK: '#B8A038',
    GHOST: '#705898',
    DRAGON: '#7038F8',
    DARK: '#705848',
    STEEL: '#B8B8D0',
    FAIRY: '#EE99AC'
};

// Type effectiveness table: Attacker -> Defender -> Multiplier
export const TYPE_CHART = {
    NORMAL: { ROCK: 0.5, GHOST: 0, STEEL: 0.5 },
    FIRE: { FIRE: 0.5, WATER: 0.5, GRASS: 2, ICE: 2, BUG: 2, ROCK: 0.5, DRAGON: 0.5, STEEL: 2 },
    WATER: { FIRE: 2, WATER: 0.5, GRASS: 0.5, GROUND: 2, ROCK: 2, DRAGON: 0.5 },
    GRASS: { FIRE: 0.5, WATER: 2, GRASS: 0.5, POISON: 0.5, GROUND: 2, FLYING: 0.5, BUG: 0.5, ROCK: 2, DRAGON: 0.5, STEEL: 0.5 },
    ELECTRIC: { WATER: 2, ELECTRIC: 0.5, GRASS: 0.5, GROUND: 0, FLYING: 2, DRAGON: 0.5 },
    ICE: { FIRE: 0.5, WATER: 0.5, GRASS: 2, ICE: 0.5, GROUND: 2, FLYING: 2, DRAGON: 2, STEEL: 0.5 },
    FIGHTING: { NORMAL: 2, ICE: 2, POISON: 0.5, FLYING: 0.5, PSYCHIC: 0.5, BUG: 0.5, ROCK: 2, GHOST: 0, DARK: 2, STEEL: 2, FAIRY: 0.5 },
    POISON: { GRASS: 2, POISON: 0.5, GROUND: 0.5, ROCK: 0.5, GHOST: 0.5, STEEL: 0, FAIRY: 2 },
    GROUND: { FIRE: 2, ELECTRIC: 2, GRASS: 0.5, POISON: 2, FLYING: 0, BUG: 0.5, ROCK: 2, STEEL: 2 },
    FLYING: { ELECTRIC: 0.5, GRASS: 2, FIGHTING: 2, BUG: 2, ROCK: 0.5, STEEL: 0.5 },
    PSYCHIC: { FIGHTING: 2, POISON: 2, PSYCHIC: 0.5, DARK: 0, STEEL: 0.5 },
    BUG: { FIRE: 0.5, GRASS: 2, FIGHTING: 0.5, POISON: 0.5, FLYING: 0.5, PSYCHIC: 2, GHOST: 0.5, DARK: 2, STEEL: 0.5, FAIRY: 0.5 },
    ROCK: { FIRE: 2, ICE: 2, FIGHTING: 0.5, GROUND: 0.5, FLYING: 2, BUG: 2, STEEL: 0.5 },
    GHOST: { NORMAL: 0, PSYCHIC: 2, GHOST: 2, DARK: 0.5 },
    DRAGON: { DRAGON: 2, STEEL: 0.5, FAIRY: 0 },
    DARK: { FIGHTING: 0.5, PSYCHIC: 2, GHOST: 2, DARK: 0.5, FAIRY: 0.5 },
    STEEL: { FIRE: 0.5, WATER: 0.5, ELECTRIC: 0.5, ICE: 2, ROCK: 2, STEEL: 0.5, FAIRY: 2 },
    FAIRY: { FIRE: 0.5, FIGHTING: 2, POISON: 0.5, DRAGON: 2, DARK: 2, STEEL: 0.5 }
};

export function getEffectiveness(attackType, defenderTypes) {
    let multiplier = 1.0;
    const chart = TYPE_CHART[attackType] || {};
    for (const dType of defenderTypes) {
        if (chart[dType] !== undefined) {
            multiplier *= chart[dType];
        }
    }
    return multiplier;
}

// Moves database
export const MOVES = {
    'Tackle': {
        name: 'Tackle',
        type: TYPE.NORMAL,
        category: 'physical',
        power: 40,
        accuracy: 100,
        pp: 35,
        desc: 'A physical charge attack.',
        anim: 'tackle'
    },
    'Scratch': {
        name: 'Scratch',
        type: TYPE.NORMAL,
        category: 'physical',
        power: 40,
        accuracy: 100,
        pp: 35,
        desc: 'Scratches the foe with sharp claws.',
        anim: 'scratch'
    },
    'Pound': {
        name: 'Pound',
        type: TYPE.NORMAL,
        category: 'physical',
        power: 40,
        accuracy: 100,
        pp: 35,
        desc: 'Pounds with forelegs or tail.',
        anim: 'tackle'
    },
    'Quick Attack': {
        name: 'Quick Attack',
        type: TYPE.NORMAL,
        category: 'physical',
        power: 40,
        accuracy: 100,
        pp: 30,
        priority: 1,
        desc: 'An extremely fast strike that hits first.',
        anim: 'quick'
    },
    'Bite': {
        name: 'Bite',
        type: TYPE.DARK,
        category: 'physical',
        power: 60,
        accuracy: 100,
        pp: 25,
        desc: 'Bites with vicious fangs.',
        anim: 'bite'
    },
    'Crunch': {
        name: 'Crunch',
        type: TYPE.DARK,
        category: 'physical',
        power: 80,
        accuracy: 100,
        pp: 15,
        desc: 'Crunches with sharp fangs. May lower Sp. Def.',
        anim: 'bite'
    },
    'Slash': {
        name: 'Slash',
        type: TYPE.NORMAL,
        category: 'physical',
        power: 70,
        accuracy: 100,
        pp: 20,
        desc: 'High critical-hit ratio slash.',
        anim: 'slash'
    },
    'Headbutt': {
        name: 'Headbutt',
        type: TYPE.NORMAL,
        category: 'physical',
        power: 70,
        accuracy: 100,
        pp: 15,
        desc: 'A powerful head ramming attack.',
        anim: 'tackle'
    },
    'Ember': {
        name: 'Ember',
        type: TYPE.FIRE,
        category: 'special',
        power: 40,
        accuracy: 100,
        pp: 25,
        burnChance: 0.1,
        desc: 'Attacks with small flames. May burn.',
        anim: 'fire'
    },
    'Flame Wheel': {
        name: 'Flame Wheel',
        type: TYPE.FIRE,
        category: 'physical',
        power: 60,
        accuracy: 100,
        pp: 25,
        burnChance: 0.1,
        desc: 'A fiery wheel attack. May burn.',
        anim: 'fire'
    },
    'Blaze Kick': {
        name: 'Blaze Kick',
        type: TYPE.FIRE,
        category: 'physical',
        power: 85,
        accuracy: 90,
        pp: 10,
        burnChance: 0.1,
        desc: 'High critical-ratio flaming kick.',
        anim: 'fire'
    },
    'Water Gun': {
        name: 'Water Gun',
        type: TYPE.WATER,
        category: 'special',
        power: 40,
        accuracy: 100,
        pp: 25,
        desc: 'Squirts water forcefully at the foe.',
        anim: 'water'
    },
    'Water Pulse': {
        name: 'Water Pulse',
        type: TYPE.WATER,
        category: 'special',
        power: 60,
        accuracy: 100,
        pp: 20,
        desc: 'Attacks with ultrasonic water pulses.',
        anim: 'water'
    },
    'Hydro Pump': {
        name: 'Hydro Pump',
        type: TYPE.WATER,
        category: 'special',
        power: 110,
        accuracy: 80,
        pp: 5,
        desc: 'Blasts high-pressure water at the foe.',
        anim: 'water'
    },
    'Absorb': {
        name: 'Absorb',
        type: TYPE.GRASS,
        category: 'special',
        power: 20,
        accuracy: 100,
        pp: 25,
        drain: 0.5,
        desc: 'Absorbs half the damage dealt.',
        anim: 'grass'
    },
    'Mega Drain': {
        name: 'Mega Drain',
        type: TYPE.GRASS,
        category: 'special',
        power: 40,
        accuracy: 100,
        pp: 15,
        drain: 0.5,
        desc: 'An attack that drains half the damage inflicted.',
        anim: 'grass'
    },
    'Leaf Blade': {
        name: 'Leaf Blade',
        type: TYPE.GRASS,
        category: 'physical',
        power: 90,
        accuracy: 100,
        pp: 15,
        desc: 'Slashes with sharp leaf blades.',
        anim: 'slash'
    },
    'Giga Drain': {
        name: 'Giga Drain',
        type: TYPE.GRASS,
        category: 'special',
        power: 75,
        accuracy: 100,
        pp: 10,
        drain: 0.5,
        desc: 'Nutrient-draining attack. Absorbs HP.',
        anim: 'grass'
    },
    'Mud-Slap': {
        name: 'Mud-Slap',
        type: TYPE.GROUND,
        category: 'special',
        power: 20,
        accuracy: 100,
        pp: 10,
        desc: 'Hurls mud in the foe\'s face.',
        anim: 'ground'
    },
    'Mud Shot': {
        name: 'Mud Shot',
        type: TYPE.GROUND,
        category: 'special',
        power: 55,
        accuracy: 95,
        pp: 15,
        desc: 'Hurls balls of mud to reduce speed.',
        anim: 'ground'
    },
    'Earthquake': {
        name: 'Earthquake',
        type: TYPE.GROUND,
        category: 'physical',
        power: 100,
        accuracy: 100,
        pp: 10,
        desc: 'A powerful quake that shakes the ground.',
        anim: 'ground'
    },
    'Double Kick': {
        name: 'Double Kick',
        type: TYPE.FIGHTING,
        category: 'physical',
        power: 30,
        accuracy: 100,
        pp: 30,
        hits: 2,
        desc: 'A double-kicking attack that hits twice.',
        anim: 'kick'
    },
    'Mach Punch': {
        name: 'Mach Punch',
        type: TYPE.FIGHTING,
        category: 'physical',
        power: 40,
        accuracy: 100,
        pp: 30,
        priority: 1,
        desc: 'A punch thrown at blinding speed.',
        anim: 'punch'
    },
    'Brick Break': {
        name: 'Brick Break',
        type: TYPE.FIGHTING,
        category: 'physical',
        power: 75,
        accuracy: 100,
        pp: 15,
        desc: 'Destroys barriers and deals damage.',
        anim: 'punch'
    },
    'Arm Thrust': {
        name: 'Arm Thrust',
        type: TYPE.FIGHTING,
        category: 'physical',
        power: 15,
        accuracy: 100,
        pp: 20,
        hits: 3,
        desc: 'Quick arm thrusts that hit 2 to 5 times.',
        anim: 'punch'
    },
    'Gust': {
        name: 'Gust',
        type: TYPE.FLYING,
        category: 'special',
        power: 40,
        accuracy: 100,
        pp: 35,
        desc: 'Strikes the foe with a gust of wind.',
        anim: 'wind'
    },
    'Wing Attack': {
        name: 'Wing Attack',
        type: TYPE.FLYING,
        category: 'physical',
        power: 60,
        accuracy: 100,
        pp: 35,
        desc: 'Strikes the foe with wide wings.',
        anim: 'wind'
    },
    'Rock Throw': {
        name: 'Rock Throw',
        type: TYPE.ROCK,
        category: 'physical',
        power: 50,
        accuracy: 90,
        pp: 15,
        desc: 'Hurls small boulders at the foe.',
        anim: 'rock'
    },
    'Rock Tomb': {
        name: 'Rock Tomb',
        type: TYPE.ROCK,
        category: 'physical',
        power: 60,
        accuracy: 95,
        pp: 15,
        desc: 'Boulders trap the foe and lower Speed.',
        anim: 'rock'
    },
    'Spark': {
        name: 'Spark',
        type: TYPE.ELECTRIC,
        category: 'physical',
        power: 65,
        accuracy: 100,
        pp: 20,
        paralyzeChance: 0.3,
        desc: 'An electrified tackle. May paralyze.',
        anim: 'electric'
    },
    'Thunderbolt': {
        name: 'Thunderbolt',
        type: TYPE.ELECTRIC,
        category: 'special',
        power: 90,
        accuracy: 100,
        pp: 15,
        paralyzeChance: 0.1,
        desc: 'A strong electrical blast. May paralyze.',
        anim: 'electric'
    },
    'Shock Wave': {
        name: 'Shock Wave',
        type: TYPE.ELECTRIC,
        category: 'special',
        power: 60,
        accuracy: 100,
        pp: 20,
        desc: 'A rapid jolt of electricity that never misses.',
        anim: 'electric'
    },
    'Confusion': {
        name: 'Confusion',
        type: TYPE.PSYCHIC,
        category: 'special',
        power: 50,
        accuracy: 100,
        pp: 25,
        desc: 'A telekinetic wave attack. May confuse.',
        anim: 'psychic'
    },
    'Psychic': {
        name: 'Psychic',
        type: TYPE.PSYCHIC,
        category: 'special',
        power: 90,
        accuracy: 100,
        pp: 10,
        desc: 'A strong telekinetic attack.',
        anim: 'psychic'
    },
    'Dragon Claw': {
        name: 'Dragon Claw',
        type: TYPE.DRAGON,
        category: 'physical',
        power: 80,
        accuracy: 100,
        pp: 15,
        desc: 'Slashes with sharp, mystical claws.',
        anim: 'slash'
    },
    'Outrage': {
        name: 'Outrage',
        type: TYPE.DRAGON,
        category: 'physical',
        power: 120,
        accuracy: 100,
        pp: 10,
        desc: 'Rampages violently for massive damage.',
        anim: 'slash'
    },
    'Growl': {
        name: 'Growl',
        type: TYPE.NORMAL,
        category: 'status',
        power: 0,
        accuracy: 100,
        pp: 40,
        effect: { stat: 'attack', stages: -1, target: 'opponent' },
        desc: 'Growls cutely to lower foe\'s Attack.',
        anim: 'status_down'
    },
    'Tail Whip': {
        name: 'Tail Whip',
        type: TYPE.NORMAL,
        category: 'status',
        power: 0,
        accuracy: 100,
        pp: 30,
        effect: { stat: 'defense', stages: -1, target: 'opponent' },
        desc: 'Wags tail enticingly to lower foe\'s Defense.',
        anim: 'status_down'
    },
    'Howl': {
        name: 'Howl',
        type: TYPE.NORMAL,
        category: 'status',
        power: 0,
        accuracy: 100,
        pp: 40,
        effect: { stat: 'attack', stages: 1, target: 'self' },
        desc: 'Howls to raise morale and boost Attack.',
        anim: 'status_up'
    },
    'Swords Dance': {
        name: 'Swords Dance',
        type: TYPE.NORMAL,
        category: 'status',
        power: 0,
        accuracy: 100,
        pp: 20,
        effect: { stat: 'attack', stages: 2, target: 'self' },
        desc: 'A frantic dance that sharply boosts Attack.',
        anim: 'status_up'
    },
    'Thunder Wave': {
        name: 'Thunder Wave',
        type: TYPE.ELECTRIC,
        category: 'status',
        power: 0,
        accuracy: 90,
        pp: 20,
        status: 'paralysis',
        desc: 'A weak shock that paralyzes the foe.',
        anim: 'electric'
    },
    'Hypnosis': {
        name: 'Hypnosis',
        type: TYPE.PSYCHIC,
        category: 'status',
        power: 0,
        accuracy: 60,
        pp: 20,
        status: 'sleep',
        desc: 'Hypnotic suggestion that puts foe to sleep.',
        anim: 'psychic'
    },
    'Poison Sting': {
        name: 'Poison Sting',
        type: TYPE.POISON,
        category: 'physical',
        power: 15,
        accuracy: 100,
        pp: 35,
        status: 'poison',
        desc: 'A toxic barb that may poison the foe.',
        anim: 'poison'
    },
    'Bubble Beam': {
        name: 'Bubble Beam',
        type: TYPE.WATER,
        category: 'special',
        power: 65,
        accuracy: 100,
        pp: 20,
        desc: 'A forceful spray of bubbles that may lower speed.',
        anim: 'water'
    },
    'Leer': {
        name: 'Leer',
        type: TYPE.NORMAL,
        category: 'status',
        power: 0,
        accuracy: 100,
        pp: 30,
        effect: { stat: 'defense', stages: -1, target: 'opponent' },
        desc: 'Gives the foe an intimidating look to lower defense.',
        anim: 'normal'
    },
    'Sweet Scent': {
        name: 'Sweet Scent',
        type: TYPE.NORMAL,
        category: 'status',
        power: 0,
        accuracy: 100,
        pp: 20,
        effect: { stat: 'defense', stages: -1, target: 'opponent' },
        desc: 'Allures the foe to reduce its defense.',
        anim: 'normal'
    },
    'Thunder Shock': {
        name: 'Thunder Shock',
        type: TYPE.ELECTRIC,
        category: 'special',
        power: 40,
        accuracy: 100,
        pp: 30,
        paralyzeChance: 0.1,
        desc: 'A jolt of electricity is hurled at the foe to inflict damage.',
        anim: 'electric'
    },
    'Yawn': {
        name: 'Yawn',
        type: TYPE.NORMAL,
        category: 'status',
        power: 0,
        accuracy: 100,
        pp: 10,
        status: 'sleep',
        desc: 'A huge yawn that lulls the foe into falling asleep.',
        anim: 'normal'
    },
    'Low Kick': {
        name: 'Low Kick',
        type: TYPE.FIGHTING,
        category: 'physical',
        power: 50,
        accuracy: 100,
        pp: 20,
        desc: 'A powerful low kick that trips the foe.',
        anim: 'normal'
    },
    'Stun Spore': {
        name: 'Stun Spore',
        type: TYPE.GRASS,
        category: 'status',
        power: 0,
        accuracy: 75,
        pp: 30,
        status: 'paralysis',
        desc: 'Scatters paralyzing powder that may cause paralysis.',
        anim: 'grass'
    }
};

// Creature Species Pokedex with National Pokédex IDs
export const SPECIES = {
    // --- GRASS STARTER LINE ---
    'Treecko': {
        dexId: 252,
        name: 'Treecko',
        types: [TYPE.GRASS],
        baseStats: { hp: 40, attack: 45, defense: 35, spAtk: 65, spDef: 55, speed: 70 },
        evolution: { level: 16, target: 'Grovyle' },
        learnset: [
            { level: 1, move: 'Pound' },
            { level: 1, move: 'Absorb' },
            { level: 1, move: 'Leer' },
            { level: 9, move: 'Quick Attack' },
            { level: 16, move: 'Mega Drain' }
        ],
        catchRate: 45,
        baseExp: 62,
        height: '0.5 m',
        weight: '5.0 kg',
        desc: 'The Wood Gecko Pokémon. Small hooks on the bottom of its feet enable it to scale vertical walls.',
        color: '#68C050',
        interaction: 'Treecko gazes at you calmly, adjusting its tail leaf with quiet confidence.'
    },
    'Grovyle': {
        dexId: 253,
        name: 'Grovyle',
        types: [TYPE.GRASS],
        baseStats: { hp: 50, attack: 65, defense: 45, spAtk: 85, spDef: 65, speed: 95 },
        evolution: { level: 36, target: 'Sceptile' },
        learnset: [
            { level: 1, move: 'Pound' },
            { level: 1, move: 'Quick Attack' },
            { level: 16, move: 'Leaf Blade' },
            { level: 23, move: 'Mega Drain' },
            { level: 29, move: 'Giga Drain' }
        ],
        catchRate: 45,
        baseExp: 142,
        height: '0.9 m',
        weight: '21.6 kg',
        desc: 'Leaves grow out of this Pokémon\'s body. In the jungle, its speed is unmatched.',
        color: '#4FA83D',
        interaction: 'Grovyle crouches into a swift runner stance, flexing its sharp leaf blades!'
    },
    'Sceptile': {
        dexId: 254,
        name: 'Sceptile',
        types: [TYPE.GRASS, TYPE.DRAGON],
        baseStats: { hp: 70, attack: 85, defense: 65, spAtk: 105, spDef: 85, speed: 120 },
        evolution: null,
        learnset: [
            { level: 1, move: 'Leaf Blade' },
            { level: 1, move: 'Quick Attack' },
            { level: 36, move: 'Dragon Claw' },
            { level: 43, move: 'Giga Drain' }
        ],
        catchRate: 45,
        baseExp: 239,
        height: '1.7 m',
        weight: '52.2 kg',
        desc: 'The leaves that grow on its arms can slice huge trees. It cares tenderly for the jungle.',
        color: '#3B9229',
        interaction: 'Sceptile stands tall and proud, nodding respectfully to you!'
    },

    // --- FIRE STARTER LINE ---
    'Torchic': {
        dexId: 255,
        name: 'Torchic',
        types: [TYPE.FIRE],
        baseStats: { hp: 45, attack: 60, defense: 40, spAtk: 70, spDef: 50, speed: 45 },
        evolution: { level: 16, target: 'Combusken' },
        learnset: [
            { level: 1, move: 'Scratch' },
            { level: 1, move: 'Ember' },
            { level: 1, move: 'Growl' },
            { level: 9, move: 'Quick Attack' },
            { level: 16, move: 'Flame Wheel' }
        ],
        catchRate: 45,
        baseExp: 62,
        height: '0.4 m',
        weight: '2.5 kg',
        desc: 'The Chick Pokémon. Inside its belly is a place where it keeps a flame burning.',
        color: '#F87030',
        interaction: 'Torchic hops joyfully on one foot and lets out a tiny happy puff of warm smoke! ❤'
    },
    'Combusken': {
        dexId: 256,
        name: 'Combusken',
        types: [TYPE.FIRE, TYPE.FIGHTING],
        baseStats: { hp: 60, attack: 85, defense: 60, spAtk: 85, spDef: 60, speed: 55 },
        evolution: { level: 36, target: 'Blaziken' },
        learnset: [
            { level: 1, move: 'Scratch' },
            { level: 1, move: 'Ember' },
            { level: 16, move: 'Double Kick' },
            { level: 25, move: 'Flame Wheel' },
            { level: 32, move: 'Mach Punch' }
        ],
        catchRate: 45,
        baseExp: 142,
        height: '0.9 m',
        weight: '31.5 kg',
        desc: 'During battle, its fiery temper burns intensely. It delivers 10 kicks a second.',
        color: '#E05020',
        interaction: 'Combusken strikes an energetic martial arts pose and chirps enthusiastically!'
    },
    'Blaziken': {
        dexId: 257,
        name: 'Blaziken',
        types: [TYPE.FIRE, TYPE.FIGHTING],
        baseStats: { hp: 80, attack: 120, defense: 70, spAtk: 110, spDef: 70, speed: 80 },
        evolution: null,
        learnset: [
            { level: 1, move: 'Double Kick' },
            { level: 1, move: 'Flame Wheel' },
            { level: 36, move: 'Blaze Kick' },
            { level: 44, move: 'Brick Break' }
        ],
        catchRate: 45,
        baseExp: 239,
        height: '1.9 m',
        weight: '52.0 kg',
        desc: 'Flames shoot from its wrists, scorching the enemy. Its powerful legs leap over buildings.',
        color: '#C02818',
        interaction: 'Blaziken releases a warm spark from its wrists, ready for any battle challenge!'
    },

    // --- WATER STARTER LINE ---
    'Mudkip': {
        dexId: 258,
        name: 'Mudkip',
        types: [TYPE.WATER],
        baseStats: { hp: 50, attack: 70, defense: 50, spAtk: 50, spDef: 50, speed: 40 },
        evolution: { level: 16, target: 'Marshtomp' },
        learnset: [
            { level: 1, move: 'Tackle' },
            { level: 1, move: 'Water Gun' },
            { level: 1, move: 'Growl' },
            { level: 6, move: 'Mud-Slap' },
            { level: 16, move: 'Water Pulse' }
        ],
        catchRate: 45,
        baseExp: 62,
        height: '0.4 m',
        weight: '7.6 kg',
        desc: 'The Mud Fish Pokémon. The fin on its head acts as a highly sensitive radar sensor.',
        color: '#5090F0',
        interaction: 'Mudkip wiggles its head fin with pure delight and splashes playfully!'
    },
    'Marshtomp': {
        dexId: 259,
        name: 'Marshtomp',
        types: [TYPE.WATER, TYPE.GROUND],
        baseStats: { hp: 70, attack: 85, defense: 70, spAtk: 60, spDef: 70, speed: 50 },
        evolution: { level: 36, target: 'Swampert' },
        learnset: [
            { level: 1, move: 'Tackle' },
            { level: 1, move: 'Water Gun' },
            { level: 16, move: 'Mud Shot' },
            { level: 25, move: 'Water Pulse' },
            { level: 31, move: 'Earthquake' }
        ],
        catchRate: 45,
        baseExp: 142,
        height: '0.7 m',
        weight: '28.0 kg',
        desc: 'Its body is covered with a slimy film. It moves much faster in mud than on land.',
        color: '#3878E0',
        interaction: 'Marshtomp slaps its belly happily and makes a hearty mud-fish sound!'
    },
    'Swampert': {
        dexId: 260,
        name: 'Swampert',
        types: [TYPE.WATER, TYPE.GROUND],
        baseStats: { hp: 100, attack: 110, defense: 90, spAtk: 85, spDef: 90, speed: 60 },
        evolution: null,
        learnset: [
            { level: 1, move: 'Mud Shot' },
            { level: 1, move: 'Water Pulse' },
            { level: 36, move: 'Earthquake' },
            { level: 45, move: 'Hydro Pump' }
        ],
        catchRate: 45,
        baseExp: 241,
        height: '1.5 m',
        weight: '81.9 kg',
        desc: 'It has the power to easily drag a boulder weighing over a ton with one arm.',
        color: '#2860C0',
        interaction: 'Swampert towers beside you like a loyal guardian, giving a reassuring thump on the ground!'
    },

    // --- HOENN EARLY & ROUTE CREATURES ---
    'Poochyena': {
        dexId: 261,
        name: 'Poochyena',
        types: [TYPE.DARK],
        baseStats: { hp: 35, attack: 55, defense: 35, spAtk: 30, spDef: 30, speed: 35 },
        evolution: { level: 18, target: 'Mightyena' },
        learnset: [
            { level: 1, move: 'Tackle' },
            { level: 1, move: 'Bite' },
            { level: 5, move: 'Howl' },
            { level: 13, move: 'Headbutt' }
        ],
        catchRate: 255,
        baseExp: 56,
        height: '0.5 m',
        weight: '13.6 kg',
        desc: 'The Bite Pokémon. It will savagely bite at any target that turns its back.',
        color: '#706050',
        interaction: 'Poochyena wags its bushy gray tail and barks happily at your side!'
    },
    'Mightyena': {
        dexId: 262,
        name: 'Mightyena',
        types: [TYPE.DARK],
        baseStats: { hp: 70, attack: 90, defense: 70, spAtk: 60, spDef: 60, speed: 70 },
        evolution: null,
        learnset: [
            { level: 1, move: 'Bite' },
            { level: 18, move: 'Howl' },
            { level: 25, move: 'Crunch' }
        ],
        catchRate: 127,
        baseExp: 147,
        height: '1.0 m',
        weight: '37.0 kg',
        desc: 'It gives chase to targets in a pack until the prey collapses with exhaustion.',
        color: '#483828',
        interaction: 'Mightyena nudges your hand with its wet nose and lets out a low, content growl.'
    },
    'Zigzagoon': {
        dexId: 263,
        name: 'Zigzagoon',
        types: [TYPE.NORMAL],
        baseStats: { hp: 38, attack: 30, defense: 41, spAtk: 30, spDef: 41, speed: 60 },
        evolution: { level: 20, target: 'Linoone' },
        learnset: [
            { level: 1, move: 'Tackle' },
            { level: 1, move: 'Growl' },
            { level: 5, move: 'Tail Whip' },
            { level: 9, move: 'Headbutt' }
        ],
        catchRate: 255,
        baseExp: 60,
        height: '0.4 m',
        weight: '17.5 kg',
        desc: 'The TinyRaccoon Pokémon. It is always restlessly wandering around zig-zagging.',
        color: '#B09070',
        interaction: 'Zigzagoon runs zig-zag circles around your feet with curiosity!'
    },
    'Linoone': {
        dexId: 264,
        name: 'Linoone',
        types: [TYPE.NORMAL],
        baseStats: { hp: 78, attack: 70, defense: 61, spAtk: 50, spDef: 61, speed: 100 },
        evolution: null,
        learnset: [
            { level: 1, move: 'Tackle' },
            { level: 20, move: 'Slash' },
            { level: 28, move: 'Headbutt' }
        ],
        catchRate: 90,
        baseExp: 147,
        height: '0.5 m',
        weight: '32.5 kg',
        desc: 'It charges straight forward at over 60 mph, but struggles making sharp turns.',
        color: '#D8C090',
        interaction: 'Linoone dashes forward a few paces and halts proudly in a straight line!'
    },
    'Wurmple': {
        dexId: 265,
        name: 'Wurmple',
        types: [TYPE.BUG],
        baseStats: { hp: 45, attack: 45, defense: 35, spAtk: 20, spDef: 30, speed: 20 },
        evolution: { level: 7, target: 'Silcoon' },
        learnset: [
            { level: 1, move: 'Tackle' },
            { level: 5, move: 'Poison Sting' }
        ],
        catchRate: 255,
        baseExp: 56,
        height: '0.3 m',
        weight: '3.6 kg',
        desc: 'The Worm Pokémon. It feeds on leaves and attaches silk threads to branches.',
        color: '#D85050',
        interaction: 'Wurmple wiggles cutely and gently touches your shoe with its antennae.'
    },
    'Silcoon': {
        dexId: 266,
        name: 'Silcoon',
        types: [TYPE.BUG],
        baseStats: { hp: 50, attack: 35, defense: 55, spAtk: 25, spDef: 25, speed: 15 },
        evolution: { level: 10, target: 'Beautifly' },
        learnset: [
            { level: 1, move: 'Tackle' }
        ],
        catchRate: 120,
        baseExp: 72,
        height: '0.6 m',
        weight: '10.0 kg',
        desc: 'The Cocoon Pokémon. It prepares for evolution wrapped in its sturdy white silk.',
        color: '#E0E0D0',
        interaction: 'Silcoon is perfectly still, resting safely in its cocoon.'
    },
    'Beautifly': {
        dexId: 267,
        name: 'Beautifly',
        types: [TYPE.BUG, TYPE.FLYING],
        baseStats: { hp: 60, attack: 70, defense: 50, spAtk: 100, spDef: 50, speed: 65 },
        evolution: null,
        learnset: [
            { level: 1, move: 'Gust' },
            { level: 10, move: 'Absorb' },
            { level: 20, move: 'Mega Drain' }
        ],
        catchRate: 45,
        baseExp: 178,
        height: '1.0 m',
        weight: '28.4 kg',
        desc: 'The Butterfly Pokémon. It hovers among colorful flowers sipping sweet nectar.',
        color: '#E8B030',
        interaction: 'Beautifly flutters gracefully around your head, sprinkling colorful scales!'
    },
    'Taillow': {
        dexId: 276,
        name: 'Taillow',
        types: [TYPE.NORMAL, TYPE.FLYING],
        baseStats: { hp: 40, attack: 55, defense: 30, spAtk: 30, spDef: 30, speed: 85 },
        evolution: { level: 22, target: 'Swellow' },
        learnset: [
            { level: 1, move: 'Pound' },
            { level: 1, move: 'Gust' },
            { level: 4, move: 'Growl' },
            { level: 8, move: 'Quick Attack' },
            { level: 14, move: 'Wing Attack' }
        ],
        catchRate: 200,
        baseExp: 54,
        height: '0.3 m',
        weight: '2.3 kg',
        desc: 'The Tiny Swallow Pokémon. It is courageous and will face larger foes head-on.',
        color: '#384878',
        interaction: 'Taillow perches on your shoulder and chirps with high-spirited valor!'
    },
    'Swellow': {
        dexId: 277,
        name: 'Swellow',
        types: [TYPE.NORMAL, TYPE.FLYING],
        baseStats: { hp: 60, attack: 85, defense: 60, spAtk: 50, spDef: 50, speed: 125 },
        evolution: null,
        learnset: [
            { level: 1, move: 'Quick Attack' },
            { level: 22, move: 'Wing Attack' },
            { level: 30, move: 'Slash' }
        ],
        catchRate: 45,
        baseExp: 159,
        height: '0.7 m',
        weight: '19.8 kg',
        desc: 'It glides high in the skies, diving at extreme velocity to snatch prey with precision.',
        color: '#283868',
        interaction: 'Swellow spreads its wings wide and lets out an inspiring cry to the skies!'
    },
    'Ralts': {
        dexId: 280,
        name: 'Ralts',
        types: [TYPE.PSYCHIC, TYPE.FAIRY],
        baseStats: { hp: 28, attack: 25, defense: 25, spAtk: 45, spDef: 35, speed: 40 },
        evolution: { level: 20, target: 'Kirlia' },
        learnset: [
            { level: 1, move: 'Confusion' },
            { level: 1, move: 'Growl' },
            { level: 6, move: 'Hypnosis' },
            { level: 11, move: 'Psychic' }
        ],
        catchRate: 235,
        baseExp: 40,
        height: '0.4 m',
        weight: '6.6 kg',
        desc: 'The Feeling Pokémon. It senses the emotions of people and Pokémon with the horns on its head.',
        color: '#70D8A0',
        interaction: 'Ralts tilts its head shyly, sensing your kind emotions and smiling softly.'
    },
    'Kirlia': {
        dexId: 281,
        name: 'Kirlia',
        types: [TYPE.PSYCHIC, TYPE.FAIRY],
        baseStats: { hp: 38, attack: 35, defense: 35, spAtk: 65, spDef: 55, speed: 50 },
        evolution: { level: 30, target: 'Gardevoir' },
        learnset: [
            { level: 1, move: 'Confusion' },
            { level: 20, move: 'Psychic' }
        ],
        catchRate: 120,
        baseExp: 97,
        height: '0.8 m',
        weight: '20.2 kg',
        desc: 'The Emotion Pokémon. When its Trainer is cheerful, it spins happily in joyful dances.',
        color: '#80E8B0',
        interaction: 'Kirlia does a joyful ballet spin on its tiptoes and bows to you!'
    },
    'Gardevoir': {
        dexId: 282,
        name: 'Gardevoir',
        types: [TYPE.PSYCHIC, TYPE.FAIRY],
        baseStats: { hp: 68, attack: 65, defense: 65, spAtk: 125, spDef: 115, speed: 80 },
        evolution: null,
        learnset: [
            { level: 1, move: 'Confusion' },
            { level: 30, move: 'Psychic' }
        ],
        catchRate: 45,
        baseExp: 233,
        height: '1.6 m',
        weight: '48.4 kg',
        desc: 'It has the power to predict the future. It will protect its Trainer even at cost of its life.',
        color: '#50C888',
        interaction: 'Gardevoir radiates a calming psychokinetic aura, looking at you with supreme loyalty.'
    },
    'Shroomish': {
        dexId: 285,
        name: 'Shroomish',
        types: [TYPE.GRASS],
        baseStats: { hp: 60, attack: 40, defense: 60, spAtk: 40, spDef: 60, speed: 35 },
        evolution: { level: 23, target: 'Breloom' },
        learnset: [
            { level: 1, move: 'Absorb' },
            { level: 1, move: 'Tackle' },
            { level: 1, move: 'Stun Spore' },
            { level: 7, move: 'Mega Drain' },
            { level: 13, move: 'Headbutt' }
        ],
        catchRate: 255,
        baseExp: 59,
        height: '0.4 m',
        weight: '4.5 kg',
        desc: 'It loves damp compost in the deep woods. It scatters poisonous spores when agitated.',
        color: '#A0B060',
        interaction: 'Shroomish hops in place with a cute grumpy expression!'
    },
    'Breloom': {
        dexId: 286,
        name: 'Breloom',
        types: [TYPE.GRASS, TYPE.FIGHTING],
        baseStats: { hp: 60, attack: 130, defense: 80, spAtk: 60, spDef: 60, speed: 70 },
        evolution: null,
        learnset: [
            { level: 1, move: 'Mach Punch' },
            { level: 23, move: 'Mega Drain' },
            { level: 30, move: 'Brick Break' }
        ],
        catchRate: 90,
        baseExp: 161,
        height: '1.2 m',
        weight: '39.2 kg',
        desc: 'The seeds on its tail pack toxic spores. Its quick punches hit harder than a heavyweight boxer.',
        color: '#60A040',
        interaction: 'Breloom shadowboxes the air with astonishing speed and gives a friendly grin!'
    },
    'Slakoth': {
        dexId: 287,
        name: 'Slakoth',
        types: [TYPE.NORMAL],
        baseStats: { hp: 60, attack: 60, defense: 60, spAtk: 35, spDef: 35, speed: 30 },
        evolution: { level: 18, target: 'Vigoroth' },
        learnset: [
            { level: 1, move: 'Scratch' },
            { level: 1, move: 'Yawn' },
            { level: 9, move: 'Headbutt' }
        ],
        catchRate: 255,
        baseExp: 56,
        height: '0.8 m',
        weight: '24.0 kg',
        desc: 'It spends nearly all day lounging on its belly. Just looking at it makes one drowsy.',
        color: '#C0A080',
        interaction: 'Slakoth yawns deeply... *Yaaawn*... and rolls over comfortably.'
    },
    'Vigoroth': {
        dexId: 288,
        name: 'Vigoroth',
        types: [TYPE.NORMAL],
        baseStats: { hp: 80, attack: 80, defense: 80, spAtk: 55, spDef: 55, speed: 90 },
        evolution: { level: 36, target: 'Slaking' },
        learnset: [
            { level: 1, move: 'Scratch' },
            { level: 18, move: 'Slash' },
            { level: 28, move: 'Brick Break' }
        ],
        catchRate: 120,
        baseExp: 154,
        height: '1.4 m',
        weight: '46.5 kg',
        desc: 'Its heart beats at a ten-fold pace. It cannot sit still for even a single second.',
        color: '#F0E8D8',
        interaction: 'Vigoroth beats its chest enthusiastically and runs in place with boundless energy!'
    },
    'Slaking': {
        dexId: 289,
        name: 'Slaking',
        types: [TYPE.NORMAL],
        baseStats: { hp: 150, attack: 160, defense: 100, spAtk: 95, spDef: 65, speed: 100 },
        evolution: null,
        learnset: [
            { level: 1, move: 'Slash' },
            { level: 36, move: 'Earthquake' },
            { level: 43, move: 'Brick Break' }
        ],
        catchRate: 45,
        baseExp: 252,
        height: '2.0 m',
        weight: '130.5 kg',
        desc: 'The world\'s laziest Pokémon. When it gathers its strength, it can unleash devastating power.',
        color: '#907860',
        interaction: 'Slaking rests on its side, snacking on a leaf and winking at you.'
    },
    'Whismur': {
        dexId: 293,
        name: 'Whismur',
        types: [TYPE.NORMAL],
        baseStats: { hp: 64, attack: 51, defense: 23, spAtk: 51, spDef: 23, speed: 28 },
        evolution: null,
        learnset: [
            { level: 1, move: 'Pound' },
            { level: 1, move: 'Howl' },
            { level: 9, move: 'Headbutt' }
        ],
        catchRate: 190,
        baseExp: 48,
        height: '0.6 m',
        weight: '16.3 kg',
        desc: 'It normally mutters in tiny murmurs, but when frightened, its cries rival a jet engine.',
        color: '#E8B0D8',
        interaction: 'Whismur squeaks softly and hides behind your legs affectionately!'
    },
    'Makuhita': {
        dexId: 296,
        name: 'Makuhita',
        types: [TYPE.FIGHTING],
        baseStats: { hp: 72, attack: 60, defense: 30, spAtk: 20, spDef: 30, speed: 25 },
        evolution: null,
        learnset: [
            { level: 1, move: 'Tackle' },
            { level: 4, move: 'Arm Thrust' },
            { level: 10, move: 'Brick Break' }
        ],
        catchRate: 180,
        baseExp: 47,
        height: '1.0 m',
        weight: '86.4 kg',
        desc: 'It toughens its body by slamming into thick trees. It loves hearty stamina stews.',
        color: '#F8D060',
        interaction: 'Makuhita stomps both feet in a sumo stance: "DOSUKOI!"'
    },
    'Geodude': {
        dexId: 74,
        name: 'Geodude',
        types: [TYPE.ROCK, TYPE.GROUND],
        baseStats: { hp: 40, attack: 80, defense: 100, spAtk: 30, spDef: 30, speed: 20 },
        evolution: null,
        learnset: [
            { level: 1, move: 'Tackle' },
            { level: 1, move: 'Rock Throw' },
            { level: 6, move: 'Mud-Slap' },
            { level: 16, move: 'Rock Tomb' }
        ],
        catchRate: 255,
        baseExp: 60,
        height: '0.4 m',
        weight: '20.0 kg',
        desc: 'Commonly found on mountain trails. It climbs steep rock faces with its brawny arms.',
        color: '#A09880',
        interaction: 'Geodude flexes its rocky biceps and clicks its knuckles proudly!'
    },
    'Nosepass': {
        dexId: 299,
        name: 'Nosepass',
        types: [TYPE.ROCK],
        baseStats: { hp: 30, attack: 45, defense: 135, spAtk: 45, spDef: 90, speed: 30 },
        evolution: null,
        learnset: [
            { level: 1, move: 'Tackle' },
            { level: 1, move: 'Rock Throw' },
            { level: 14, move: 'Rock Tomb' }
        ],
        catchRate: 255,
        baseExp: 75,
        height: '1.0 m',
        weight: '97.0 kg',
        desc: 'Its magnetic red nose always points north. Travelers use it like a living compass.',
        color: '#8890A0',
        interaction: 'Nosepass\'s red nose pivots magnetically toward north as you walk!'
    },
    'Skitty': {
        dexId: 300,
        name: 'Skitty',
        types: [TYPE.NORMAL],
        baseStats: { hp: 50, attack: 45, defense: 45, spAtk: 35, spDef: 35, speed: 50 },
        evolution: null,
        learnset: [
            { level: 1, move: 'Tackle' },
            { level: 1, move: 'Growl' },
            { level: 5, move: 'Tail Whip' },
            { level: 10, move: 'Headbutt' }
        ],
        catchRate: 255,
        baseExp: 52,
        height: '0.6 m',
        weight: '11.0 kg',
        desc: 'It has the adorable habit of chasing its own tail until it becomes dizzy.',
        color: '#F8B8C8',
        interaction: 'Skitty purrs softly: "Nyaaa~" and rubs its soft pink cheeks against your hands!'
    },
    'Wingull': {
        dexId: 278,
        name: 'Wingull',
        types: [TYPE.WATER, TYPE.FLYING],
        baseStats: { hp: 40, attack: 30, defense: 30, spAtk: 55, spDef: 30, speed: 85 },
        evolution: null,
        learnset: [
            { level: 1, move: 'Water Gun' },
            { level: 1, move: 'Gust' },
            { level: 6, move: 'Growl' },
            { level: 11, move: 'Wing Attack' }
        ],
        catchRate: 190,
        baseExp: 54,
        height: '0.6 m',
        weight: '9.5 kg',
        desc: 'It glides seamlessly on coastal updrafts over the Hoenn seas.',
        color: '#FFFFFF',
        interaction: 'Wingull flaps its wings with a seaside screech: "Pee-kyaa!"'
    },
    'Electrike': {
        dexId: 309,
        name: 'Electrike',
        types: [TYPE.ELECTRIC],
        baseStats: { hp: 40, attack: 45, defense: 40, spAtk: 65, spDef: 40, speed: 65 },
        evolution: { level: 26, target: 'Manectric' },
        learnset: [
            { level: 1, move: 'Tackle' },
            { level: 1, move: 'Thunder Shock' },
            { level: 4, move: 'Thunder Wave' },
            { level: 9, move: 'Spark' }
        ],
        catchRate: 120,
        baseExp: 59,
        height: '0.6 m',
        weight: '15.2 kg',
        desc: 'It stores electricity in its long yellow fur. When rain approaches, its body sparks with static.',
        color: '#70D840',
        interaction: 'Electrike gives off a tiny, playful static crackle and wags its tail!'
    },
    'Manectric': {
        dexId: 310,
        name: 'Manectric',
        types: [TYPE.ELECTRIC],
        baseStats: { hp: 70, attack: 75, defense: 60, spAtk: 105, spDef: 60, speed: 105 },
        evolution: null,
        learnset: [
            { level: 1, move: 'Spark' },
            { level: 26, move: 'Thunderbolt' },
            { level: 34, move: 'Bite' }
        ],
        catchRate: 45,
        baseExp: 166,
        height: '1.5 m',
        weight: '40.2 kg',
        desc: 'It discharges electricity from its mane to stimulate muscles and run at lightning speed.',
        color: '#4090F0',
        interaction: 'Manectric\'s mane flashes bright yellow with static power!'
    },
    'Voltorb': {
        dexId: 100,
        name: 'Voltorb',
        types: [TYPE.ELECTRIC],
        baseStats: { hp: 40, attack: 30, defense: 50, spAtk: 55, spDef: 55, speed: 100 },
        evolution: null,
        learnset: [
            { level: 1, move: 'Tackle' },
            { level: 1, move: 'Thunder Shock' },
            { level: 8, move: 'Spark' },
            { level: 15, move: 'Shock Wave' }
        ],
        catchRate: 190,
        baseExp: 66,
        height: '0.5 m',
        weight: '10.4 kg',
        desc: 'Looks deceptively like a Poké Ball. It rolls around at blinding speed.',
        color: '#D82818',
        interaction: 'Voltorb buzzes with electric potential, rolling in place!'
    },
    'Magneton': {
        dexId: 82,
        name: 'Magneton',
        types: [TYPE.ELECTRIC, TYPE.STEEL],
        baseStats: { hp: 50, attack: 60, defense: 95, spAtk: 120, spDef: 70, speed: 70 },
        evolution: null,
        learnset: [
            { level: 1, move: 'Spark' },
            { level: 20, move: 'Shock Wave' },
            { level: 30, move: 'Thunderbolt' }
        ],
        catchRate: 60,
        baseExp: 163,
        height: '1.0 m',
        weight: '60.0 kg',
        desc: 'Three Magnemite linked by strong magnetic power. It generates high voltage.',
        color: '#B0B0B0',
        interaction: 'Magneton hovers magnetically, its horseshoe magnets humming in sync.'
    },
    'Pikachu': {
        dexId: 25,
        name: 'Pikachu',
        types: [TYPE.ELECTRIC],
        baseStats: { hp: 35, attack: 55, defense: 40, spAtk: 50, spDef: 50, speed: 90 },
        evolution: { level: 26, target: 'Raichu' },
        learnset: [
            { level: 1, move: 'Thunder Shock' },
            { level: 1, move: 'Quick Attack' },
            { level: 1, move: 'Thunder Wave' },
            { level: 5, move: 'Growl' },
            { level: 11, move: 'Spark' },
            { level: 20, move: 'Thunderbolt' }
        ],
        catchRate: 190,
        baseExp: 112,
        height: '0.4 m',
        weight: '6.0 kg',
        desc: 'The Mouse Pokémon. It stores electricity inside the pouches in both of its cheeks.',
        color: '#F8D030',
        interaction: 'Pikachu says cheerfully: "Pika-pika!" and rubs its cheeks against your leg!'
    },
    'Raichu': {
        dexId: 26,
        name: 'Raichu',
        types: [TYPE.ELECTRIC],
        baseStats: { hp: 60, attack: 90, defense: 55, spAtk: 90, spDef: 80, speed: 110 },
        evolution: null,
        learnset: [
            { level: 1, move: 'Spark' },
            { level: 26, move: 'Thunderbolt' }
        ],
        catchRate: 75,
        baseExp: 218,
        height: '0.8 m',
        weight: '30.0 kg',
        desc: 'Its long tail discharges excess electricity harmlessly into the earth.',
        color: '#E8A020',
        interaction: 'Raichu twitches its lightning tail and lets out a confident spark!'
    },

    // --- LEGENDARY TITANS ---
    'Kyogre': {
        dexId: 382,
        name: 'Kyogre',
        types: [TYPE.WATER],
        baseStats: { hp: 100, attack: 100, defense: 90, spAtk: 150, spDef: 140, speed: 90 },
        evolution: null,
        learnset: [
            { level: 1, move: 'Water Pulse' },
            { level: 1, move: 'Hydro Pump' },
            { level: 1, move: 'Earthquake' }
        ],
        catchRate: 5,
        baseExp: 302,
        height: '4.5 m',
        weight: '352.0 kg',
        desc: 'The Sea Basin Pokémon. Said to have expanded the oceans with torrential rainfall.',
        color: '#2860D0',
        interaction: 'Kyogre gazes with deep ocean wisdom, sending ripples of blue power across the air.'
    },
    'Groudon': {
        dexId: 383,
        name: 'Groudon',
        types: [TYPE.GROUND],
        baseStats: { hp: 100, attack: 150, defense: 140, spAtk: 100, spDef: 90, speed: 90 },
        evolution: null,
        learnset: [
            { level: 1, move: 'Mud Shot' },
            { level: 1, move: 'Earthquake' },
            { level: 1, move: 'Slash' }
        ],
        catchRate: 5,
        baseExp: 302,
        height: '3.5 m',
        weight: '950.0 kg',
        desc: 'The Continent Pokémon. Legend tells of its titanic battles that shaped the continents.',
        color: '#D82818',
        interaction: 'Groudon rumbles like volcanic bedrock, shaking the ground beneath your boots.'
    },
    'Rayquaza': {
        dexId: 384,
        name: 'Rayquaza',
        types: [TYPE.DRAGON, TYPE.FLYING],
        baseStats: { hp: 105, attack: 150, defense: 90, spAtk: 150, spDef: 90, speed: 95 },
        evolution: null,
        learnset: [
            { level: 1, move: 'Dragon Claw' },
            { level: 1, move: 'Outrage' },
            { level: 1, move: 'Earthquake' },
            { level: 1, move: 'Blaze Kick' }
        ],
        catchRate: 3,
        baseExp: 306,
        height: '7.0 m',
        weight: '206.5 kg',
        desc: 'The Sky High Pokémon. It has lived for hundreds of millions of years in the ozone layer.',
        color: '#289848',
        interaction: 'Rayquaza hovers with majestic grace, its golden rings pulsing with skybound emerald light!'
    },
    'Machop': {
        dexId: 66,
        name: 'Machop',
        types: [TYPE.FIGHTING],
        baseStats: { hp: 70, attack: 80, defense: 50, spAtk: 35, spDef: 35, speed: 35 },
        learnset: [
            { level: 1, move: 'Low Kick' },
            { level: 1, move: 'Leer' },
            { level: 7, move: 'Mach Punch' },
            { level: 13, move: 'Brick Break' }
        ],
        catchRate: 180,
        baseExp: 61,
        height: '0.8 m',
        weight: '19.5 kg',
        desc: 'The Superpower Pokémon. It trains by lifting rocks in the mountains.',
        color: '#8898A8',
        interaction: 'Machop is doing rapid push-ups and pumping its muscular fists with huge enthusiasm!'
    },
    'Meditite': {
        dexId: 307,
        name: 'Meditite',
        types: [TYPE.FIGHTING, TYPE.PSYCHIC],
        baseStats: { hp: 30, attack: 40, defense: 55, spAtk: 40, spDef: 55, speed: 60 },
        learnset: [
            { level: 1, move: 'Confusion' },
            { level: 1, move: 'Quick Attack' },
            { level: 9, move: 'Mach Punch' },
            { level: 15, move: 'Psychic' }
        ],
        catchRate: 180,
        baseExp: 56,
        height: '0.6 m',
        weight: '11.2 kg',
        desc: 'The Meditate Pokémon. It never skips daily yoga training and heightens inner energy through meditation.',
        color: '#5898D0',
        interaction: 'Meditite hovers in serene mid-air meditation, radiating a peaceful calm psychic aura.'
    },
    'Magnemite': {
        dexId: 81,
        name: 'Magnemite',
        types: [TYPE.ELECTRIC, TYPE.STEEL],
        baseStats: { hp: 25, attack: 35, defense: 70, spAtk: 95, spDef: 55, speed: 45 },
        evolution: { level: 30, target: 'Magneton' },
        learnset: [
            { level: 1, move: 'Tackle' },
            { level: 1, move: 'Thunder Shock' },
            { level: 11, move: 'Spark' },
            { level: 16, move: 'Shock Wave' }
        ],
        catchRate: 190,
        baseExp: 65,
        height: '0.3 m',
        weight: '6.0 kg',
        desc: 'The Magnet Pokémon. The units at its sides generate powerful anti-gravity and electromagnetic waves.',
        color: '#98A0B0',
        interaction: 'Magnemite spins its twin horseshoe magnets with a cheerful, warm electric buzz!'
    },
    'Tentacool': {
        dexId: 72,
        name: 'Tentacool',
        types: [TYPE.WATER, TYPE.POISON],
        baseStats: { hp: 40, attack: 40, defense: 35, spAtk: 50, spDef: 100, speed: 70 },
        learnset: [
            { level: 1, move: 'Poison Sting' },
            { level: 1, move: 'Water Gun' },
            { level: 12, move: 'Water Pulse' },
            { level: 19, move: 'Bubble Beam' }
        ],
        catchRate: 190,
        baseExp: 67,
        height: '0.9 m',
        weight: '45.5 kg',
        desc: 'The Jellyfish Pokémon. Its body is virtually composed of water. It drifts in shallow waves.',
        color: '#3068C0',
        interaction: 'Tentacool sways gracefully, its crystal-clear ruby orbs glowing in the ocean spray!'
    },
    'Marill': {
        dexId: 183,
        name: 'Marill',
        types: [TYPE.WATER, TYPE.NORMAL],
        baseStats: { hp: 70, attack: 20, defense: 50, spAtk: 20, spDef: 50, speed: 40 },
        learnset: [
            { level: 1, move: 'Tackle' },
            { level: 1, move: 'Water Gun' },
            { level: 3, move: 'Tail Whip' },
            { level: 10, move: 'Bubble Beam' },
            { level: 15, move: 'Water Pulse' }
        ],
        catchRate: 190,
        baseExp: 88,
        height: '0.4 m',
        weight: '8.5 kg',
        desc: 'The Aqua Mouse Pokémon. The tip of its tail is filled with oil that allows it to float like a buoy.',
        color: '#3878E0',
        interaction: 'Marill bounces playfully on its round bubble tail, smiling brightly up at you!'
    },
    'Oddish': {
        dexId: 43,
        name: 'Oddish',
        types: [TYPE.GRASS, TYPE.POISON],
        baseStats: { hp: 45, attack: 50, defense: 55, spAtk: 75, spDef: 65, speed: 30 },
        learnset: [
            { level: 1, move: 'Absorb' },
            { level: 1, move: 'Sweet Scent' },
            { level: 7, move: 'Poison Sting' },
            { level: 14, move: 'Mega Drain' },
            { level: 18, move: 'Giga Drain' }
        ],
        catchRate: 255,
        baseExp: 64,
        height: '0.5 m',
        weight: '5.4 kg',
        desc: 'The Weed Pokémon. During the daytime, it keeps its face buried in the earth.',
        color: '#3058A0',
        interaction: 'Oddish wriggles its leafy head excitedly, releasing a refreshing gentle fragrance!'
    }
};

// Item database
export const ITEMS = {
    'poke_ball': {
        id: 'poke_ball',
        name: 'Poké Ball',
        category: 'ball',
        catchMultiplier: 1.0,
        price: 200,
        desc: 'A device for catching wild Pokémon. It is designed as a capsule.'
    },
    'great_ball': {
        id: 'great_ball',
        name: 'Great Ball',
        category: 'ball',
        catchMultiplier: 1.5,
        price: 600,
        desc: 'A good, high-performance Ball that provides a higher Pokémon catch rate.'
    },
    'ultra_ball': {
        id: 'ultra_ball',
        name: 'Ultra Ball',
        category: 'ball',
        catchMultiplier: 2.0,
        price: 1200,
        desc: 'An ultra-high performance Ball with a superior catch rate.'
    },
    'master_ball': {
        id: 'master_ball',
        name: 'Master Ball',
        category: 'ball',
        catchMultiplier: 255.0,
        price: 0,
        desc: 'The best Ball with the ultimate level of performance. It will catch any wild Pokémon without fail.'
    },
    'potion': {
        id: 'potion',
        name: 'Potion',
        category: 'heal',
        healHp: 20,
        price: 300,
        desc: 'Restores the HP of one Pokémon by 20 points.'
    },
    'super_potion': {
        id: 'super_potion',
        name: 'Super Potion',
        category: 'heal',
        healHp: 50,
        price: 700,
        desc: 'Restores the HP of one Pokémon by 50 points.'
    },
    'revive': {
        id: 'revive',
        name: 'Revive',
        category: 'revive',
        healPercent: 0.5,
        price: 1500,
        desc: 'Revives a fainted Pokémon and restores half of its maximum HP.'
    },
    'antidote': {
        id: 'antidote',
        name: 'Antidote',
        category: 'status_heal',
        cures: 'poison',
        price: 100,
        desc: 'Heals a poisoned Pokémon.'
    },
    'paralyze_heal': {
        id: 'paralyze_heal',
        name: 'Parlyz Heal',
        category: 'status_heal',
        cures: 'paralysis',
        price: 200,
        desc: 'Heals a paralyzed Pokémon.'
    },
    'rare_candy': {
        id: 'rare_candy',
        name: 'Rare Candy',
        category: 'level',
        price: 4800,
        desc: 'A candy that instantly raises the level of a single Pokémon by one.'
    }
};

// Calculate Exp required for next level (Medium Fast curve like Emerald)
export function getExpForLevel(level) {
    return Math.floor(Math.pow(level, 3));
}

// Calculate creature stats from base stats and level
export function calculateStat(base, level, isHp = false) {
    if (isHp) {
        return Math.floor(((2 * base + 31) * level) / 100) + level + 10;
    }
    return Math.floor(((2 * base + 31) * level) / 100) + 5;
}

// Helper to create an active Pokémon instance
export function createCreature(speciesName, level = 5) {
    const spec = SPECIES[speciesName];
    if (!spec) throw new Error(`Unknown species ${speciesName}`);

    const maxHp = calculateStat(spec.baseStats.hp, level, true);
    const attack = calculateStat(spec.baseStats.attack, level);
    const defense = calculateStat(spec.baseStats.defense, level);
    const spAtk = calculateStat(spec.baseStats.spAtk, level);
    const spDef = calculateStat(spec.baseStats.spDef, level);
    const speed = calculateStat(spec.baseStats.speed, level);

    // Filter available moves up to this level
    const availableMoves = spec.learnset
        .filter(m => m.level <= level)
        .map(m => m.move);

    const chosenMoves = availableMoves.slice(-4);
    if (chosenMoves.length === 0) {
        chosenMoves.push('Tackle');
    }

    const moves = chosenMoves.map(mName => {
        const moveData = MOVES[mName] || MOVES['Tackle'];
        return {
            name: moveData.name,
            currentPp: moveData.pp,
            maxPp: moveData.pp
        };
    });

    return {
        id: 'pkmn_' + Math.random().toString(36).substr(2, 9),
        species: speciesName,
        nickname: speciesName,
        level: level,
        exp: getExpForLevel(level),
        nextExp: getExpForLevel(level + 1),
        currentHp: maxHp,
        maxHp: maxHp,
        happiness: 70, // Base friendship
        stats: { hp: maxHp, attack, defense, spAtk, spDef, speed },
        moves: moves,
        status: null, // 'burn', 'paralysis', 'sleep', 'poison'
        sleepTurns: 0,
        statStages: { attack: 0, defense: 0, spAtk: 0, spDef: 0, speed: 0 }
    };
}

// Recalculate stats on level up
export function updateCreatureStats(creature) {
    const spec = SPECIES[creature.species];
    const oldMaxHp = creature.maxHp;
    creature.maxHp = calculateStat(spec.baseStats.hp, creature.level, true);
    creature.stats.hp = creature.maxHp;
    creature.stats.attack = calculateStat(spec.baseStats.attack, creature.level);
    creature.stats.defense = calculateStat(spec.baseStats.defense, creature.level);
    creature.stats.spAtk = calculateStat(spec.baseStats.spAtk, creature.level);
    creature.stats.spDef = calculateStat(spec.baseStats.spDef, creature.level);
    creature.stats.speed = calculateStat(spec.baseStats.speed, creature.level);

    const hpDiff = creature.maxHp - oldMaxHp;
    creature.currentHp = Math.min(creature.maxHp, creature.currentHp + Math.max(0, hpDiff));
    creature.nextExp = getExpForLevel(creature.level + 1);
}
