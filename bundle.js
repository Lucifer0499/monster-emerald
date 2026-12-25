// --- FILE: js/data.js ---
// =============================================================================
// Monster Emerald - Data Definitions (Creatures, Moves, Types, Items, Trainers)
// Faithful to Pokémon Emerald mechanics with complete National Dex IDs
// =============================================================================

const TYPE = {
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

const TYPE_COLORS = {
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
const TYPE_CHART = {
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

function getEffectiveness(attackType, defenderTypes) {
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
const MOVES = {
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
const SPECIES = {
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
const ITEMS = {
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
function getExpForLevel(level) {
    return Math.floor(Math.pow(level, 3));
}

// Calculate creature stats from base stats and level
function calculateStat(base, level, isHp = false) {
    if (isHp) {
        return Math.floor(((2 * base + 31) * level) / 100) + level + 10;
    }
    return Math.floor(((2 * base + 31) * level) / 100) + 5;
}

// Helper to create an active Pokémon instance
function createCreature(speciesName, level = 5) {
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
function updateCreatureStats(creature) {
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

// --- FILE: js/audio.js ---
// =============================================================================
// Monster Emerald - Web Audio Synthesizer (Chiptune BGM & Retro Sound FX)
// Zero external assets required - 100% synthesized authentic GBA sound
// =============================================================================

class SoundEngine {
    constructor() {
        this.ctx = null;
        this.bgmGain = null;
        this.sfxGain = null;
        this.masterGain = null;
        this.currentTrack = null;
        this.currentTrackName = null;
        this.isMuted = false;
        this.tempo = 120;
        this.timer = null;
        this.step = 0;
        this.initialized = false;
    }

    init() {
        if (this.initialized) return;
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.7, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);

        this.bgmGain = this.ctx.createGain();
        this.bgmGain.gain.setValueAtTime(0.4, this.ctx.currentTime);
        this.bgmGain.connect(this.masterGain);

        this.sfxGain = this.ctx.createGain();
        this.sfxGain.gain.setValueAtTime(0.6, this.ctx.currentTime);
        this.sfxGain.connect(this.masterGain);

        // Pre-allocate a 1-second white noise buffer for high performance & zero garbage collection
        this.cachedNoiseBuffer = null;
        this.initNoiseBuffer();

        this.initialized = true;
    }

    initNoiseBuffer() {
        if (!this.ctx || this.cachedNoiseBuffer) return;
        try {
            const sampleRate = this.ctx.sampleRate || 44100;
            const buffer = this.ctx.createBuffer(1, sampleRate, sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < sampleRate; i++) {
                data[i] = Math.random() * 2 - 1;
            }
            this.cachedNoiseBuffer = buffer;
        } catch (e) {
            console.warn('Could not pre-allocate noise buffer:', e);
        }
    }

    ensureContext() {
        if (!this.initialized) this.init();
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    toggleMute() {
        this.ensureContext();
        this.isMuted = !this.isMuted;
        if (this.masterGain && this.ctx) {
            try {
                this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
                this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.7, this.ctx.currentTime);
            } catch (e) {
                this.masterGain.gain.value = this.isMuted ? 0 : 0.7;
            }
        }
        return this.isMuted;
    }

    // Helper: Play a tone with robust monotonically safe ADSR envelope
    playTone(freq, duration, type = 'square', gainNode = this.sfxGain, attack = 0.01, decay = 0.05, sustain = 0.5, release = 0.05) {
        if (!this.initialized || this.isMuted || freq <= 0) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);

        // Ensure non-decreasing time intervals to prevent WebAudio timeline exceptions and pops
        const a = Math.min(attack, duration * 0.25);
        const d = Math.min(decay, duration * 0.25);
        const r = Math.min(release, duration * 0.25);

        const t0 = now;
        const t1 = now + a;
        const t2 = t1 + d;
        const t3 = Math.max(t2, now + duration - r);
        const t4 = now + duration;

        env.gain.setValueAtTime(0.0001, t0);
        env.gain.linearRampToValueAtTime(1.0, t1);
        env.gain.linearRampToValueAtTime(sustain, t2);
        if (t3 > t2) {
            env.gain.setValueAtTime(sustain, t3);
        }
        env.gain.linearRampToValueAtTime(0.0001, t4);

        osc.connect(env);
        env.connect(gainNode || this.sfxGain);

        osc.start(t0);
        osc.stop(t4 + 0.02);
    }

    // Helper: Play white noise (for drums, tackles, rustle) using cached buffer
    playNoise(duration, type = 'hit', gainLevel = 0.5) {
        if (!this.initialized || this.isMuted) return;
        if (!this.cachedNoiseBuffer) this.initNoiseBuffer();
        if (!this.cachedNoiseBuffer) return;

        const now = this.ctx.currentTime;
        const noise = this.ctx.createBufferSource();
        noise.buffer = this.cachedNoiseBuffer;
        noise.loop = true;

        const filter = this.ctx.createBiquadFilter();
        if (type === 'hit') {
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(900, now);
            filter.frequency.exponentialRampToValueAtTime(80, now + duration);
        } else if (type === 'snare') {
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(1200, now);
        } else {
            filter.type = 'highpass';
            filter.frequency.setValueAtTime(1500, now);
        }

        const env = this.ctx.createGain();
        env.gain.setValueAtTime(gainLevel, now);
        env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        noise.connect(filter);
        filter.connect(env);
        env.connect(this.sfxGain);

        noise.start(now);
        noise.stop(now + duration);
    }

    // --- SOUND EFFECTS ---
    playSelect() {
        this.ensureContext();
        this.playTone(880, 0.05, 'square', this.sfxGain, 0.005, 0.015, 0.4, 0.015);
    }

    playConfirm() {
        this.ensureContext();
        this.playTone(659.25, 0.06, 'triangle');
        setTimeout(() => this.playTone(987.77, 0.08, 'triangle'), 50);
    }

    playCancel() {
        this.ensureContext();
        this.playTone(587.33, 0.05, 'square');
        setTimeout(() => this.playTone(392.00, 0.08, 'square'), 40);
    }

    playBump() {
        // Debounce to at most once every 350ms to prevent audio thread starvation
        const now = Date.now();
        if (this._lastBumpTime && (now - this._lastBumpTime < 350)) return;
        this._lastBumpTime = now;

        this.ensureContext();
        // Clean authentic low thud
        this.playTone(115, 0.05, 'triangle', this.sfxGain, 0.005, 0.02, 0.3, 0.02);
    }

    playExclamation() {
        this.ensureContext();
        // High alert chirps for "!"
        this.playTone(1318.5, 0.08, 'sawtooth');
        setTimeout(() => this.playTone(1567.98, 0.12, 'sawtooth'), 60);
    }

    playGrassRustle() {
        this.ensureContext();
        this.playNoise(0.08, 'rustle', 0.15);
    }

    playEncounter() {
        this.ensureContext();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.3);
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.6);

        env.gain.setValueAtTime(0.5, now);
        env.gain.linearRampToValueAtTime(0.01, now + 0.7);

        osc.connect(env);
        env.connect(this.sfxGain);

        osc.start(now);
        osc.stop(now + 0.7);
    }

    playHit(superEffective = false) {
        this.ensureContext();
        if (superEffective) {
            this.playNoise(0.25, 'hit', 0.8);
            this.playTone(150, 0.2, 'sawtooth');
            setTimeout(() => this.playTone(90, 0.15, 'triangle'), 60);
        } else {
            this.playNoise(0.12, 'hit', 0.5);
            this.playTone(200, 0.1, 'square');
        }
    }

    playNotVeryEffectiveHit() {
        this.ensureContext();
        this.playNoise(0.07, 'hit', 0.3);
        this.playTone(300, 0.06, 'triangle');
    }

    playBallThrow() {
        this.ensureContext();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(400, now);
        osc.frequency.exponentialRampToValueAtTime(900, now + 0.18);
        osc.frequency.exponentialRampToValueAtTime(300, now + 0.35);
        env.gain.setValueAtTime(0.4, now);
        env.gain.linearRampToValueAtTime(0.001, now + 0.35);
        osc.connect(env);
        env.connect(this.sfxGain);
        osc.start(now);
        osc.stop(now + 0.35);
    }

    playBallBounce() {
        this.ensureContext();
        this.playTone(520, 0.04, 'triangle');
        this.playNoise(0.03, 'hit', 0.2);
    }

    playBallWiggle() {
        this.ensureContext();
        this.playTone(660, 0.08, 'sine');
        setTimeout(() => this.playTone(740, 0.08, 'sine'), 80);
    }

    playBallClick() {
        this.ensureContext();
        // Star caught chime
        this.playTone(784, 0.1, 'triangle');
        setTimeout(() => this.playTone(988, 0.12, 'triangle'), 90);
        setTimeout(() => this.playTone(1174, 0.15, 'triangle'), 190);
        setTimeout(() => this.playTone(1568, 0.3, 'sine'), 300);
    }

    playFaint() {
        this.ensureContext();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(65, now + 0.6);
        env.gain.setValueAtTime(0.5, now);
        env.gain.linearRampToValueAtTime(0.001, now + 0.65);
        osc.connect(env);
        env.connect(this.sfxGain);
        osc.start(now);
        osc.stop(now + 0.65);
    }

    playCry(speciesName) {
        try {
            this.ensureContext();
            if (!this.ctx || this.isMuted) return;
            // Generate distinct procedural cry frequency and timbre
            let seed = 0;
            for (let i = 0; i < speciesName.length; i++) {
                seed = (seed * 31 + speciesName.charCodeAt(i)) % 1000;
            }

            const baseFreq = 220 + (seed % 400);
            const duration = 0.28 + (seed % 10) * 0.02;
            const now = this.ctx.currentTime;

            const osc = this.ctx.createOscillator();
            const mod = this.ctx.createOscillator();
            const modGain = this.ctx.createGain();
            const env = this.ctx.createGain();

            osc.type = (seed % 2 === 0) ? 'sawtooth' : 'square';
            mod.type = 'sine';
            mod.frequency.setValueAtTime(25 + (seed % 40), now);
            modGain.gain.setValueAtTime(80 + (seed % 60), now);

            mod.connect(modGain);
            modGain.connect(osc.frequency);

            osc.frequency.setValueAtTime(baseFreq, now);
            osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.4, now + duration * 0.4);
            osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.8, now + duration);

            env.gain.setValueAtTime(0.001, now);
            env.gain.linearRampToValueAtTime(0.35, now + 0.04);
            env.gain.linearRampToValueAtTime(0.001, now + duration);

            osc.connect(env);
            env.connect(this.sfxGain);

            mod.start(now);
            osc.start(now);
            mod.stop(now + duration + 0.02);
            osc.stop(now + duration + 0.02);
        } catch (e) {
            console.warn('playCry skipped:', e);
        }
    }

    playHealJingle() {
        this.ensureContext();
        const notes = [659.25, 659.25, 659.25, 523.25, 659.25, 783.99];
        const times = [0, 160, 320, 480, 640, 800];
        notes.forEach((freq, i) => {
            setTimeout(() => {
                this.playTone(freq, 0.15, 'triangle', this.sfxGain, 0.01, 0.04, 0.6, 0.04);
            }, times[i]);
        });
    }

    playLevelUp() {
        this.ensureContext();
        const notes = [523.25, 659.25, 783.99, 1046.50, 880, 1046.50];
        const delays = [0, 100, 200, 300, 450, 600];
        delays.forEach((delay, idx) => {
            setTimeout(() => {
                this.playTone(notes[idx], 0.2, 'square');
            }, delay);
        });
    }

    // --- BGM TRACKS ---
    stopMusic() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
        this.currentTrackName = null;
    }

    playMusic(trackName) {
        this.ensureContext();
        if (this.currentTrackName === trackName) return;
        this.stopMusic();
        this.currentTrackName = trackName;
        this.step = 0;

        // Music note definitions (Hz)
        const C2 = 65.41, D2 = 73.42, E2 = 82.41, F2 = 87.31, G2 = 98.00, A2 = 110.00, B2 = 123.47;
        const C3 = 130.81, D3 = 146.83, E3 = 164.81, F3 = 174.61, G3 = 196.00, A3 = 220.00, B3 = 246.94;
        const C4 = 261.63, D4 = 293.66, E4 = 329.63, F4 = 349.23, G4 = 392.00, A4 = 440.00, B4 = 493.88;
        const C5 = 523.25, D5 = 587.33, E5 = 659.25, F5 = 698.46, G5 = 783.99, A5 = 880.00, B5 = 987.77;
        const C6 = 1046.50, D6 = 1174.66, E6 = 1318.51, F6 = 1396.91, G6 = 1567.98, A6 = 1760.00, B6 = 1975.53;
        const R = 0;

        let pattern = [];
        let speedMs = 150;

        if (trackName === 'littleroot') {
            speedMs = 160;
            // Warm, peaceful Littleroot Town theme
            pattern = [
                // [lead, bass, drums]
                [E5, C4, 'kick'], [G5, E4, null], [C5, G3, null], [D5, G3, 'snare'],
                [E5, C4, null], [F5, A3, null], [E5, G3, 'kick'], [D5, G3, null],
                [C5, F3, 'kick'], [E5, A3, null], [D5, G3, null], [B4, G3, 'snare'],
                [C5, C4, null], [R, C3, null], [C5, E4, 'kick'], [R, G3, null],

                [G5, C4, 'kick'], [A5, F3, null], [G5, E4, null], [F5, D4, 'snare'],
                [E5, C4, null], [D5, G3, null], [C5, C4, 'kick'], [D5, G3, null],
                [E5, F3, 'kick'], [G5, C4, null], [F5, D4, null], [D5, G3, 'snare'],
                [C5, C4, null], [R, G3, null], [C5, C4, 'kick'], [R, C3, null]
            ];
        } else if (trackName === 'route101') {
            speedMs = 135;
            // Energetic, upbeat Hoenn adventure theme
            pattern = [
                [C5, C3, 'kick'], [D5, G3, null], [E5, C4, 'snare'], [G5, G3, null],
                [A5, F3, 'kick'], [G5, C4, null], [E5, G3, 'snare'], [C5, G3, null],
                [D5, G3, 'kick'], [E5, B3, null], [D5, G3, 'snare'], [B4, D4, null],
                [C5, C3, 'kick'], [E5, G3, null], [G5, C4, 'snare'], [R, G3, null],

                [A5, F3, 'kick'], [B5, A3, null], [C6, F4, 'snare'], [B5, A3, null],
                [A5, F3, 'kick'], [G5, C4, null], [E5, G3, 'snare'], [C5, E4, null],
                [D5, G3, 'kick'], [E5, D4, null], [F5, G3, 'snare'], [D5, B3, null],
                [C5, C4, 'kick'], [G4, G3, null], [C5, C3, 'snare'], [R, R, null]
            ];
        } else if (trackName === 'wild_battle') {
            speedMs = 115;
            // Fast, driving Emerald Wild Battle theme
            pattern = [
                [E5, E3, 'kick'], [G5, E3, null], [B5, G3, 'snare'], [A5, E3, null],
                [G5, E3, 'kick'], [E5, B3, null], [F5, F3, 'snare'], [D5, B3, null],
                [E5, E3, 'kick'], [B5, G3, null], [A5, E3, 'snare'], [G5, B3, null],
                [D6, D3, 'kick'], [C6, A3, null], [B5, G3, 'snare'], [A5, F3, null],

                [G5, G3, 'kick'], [A5, G3, null], [B5, D4, 'snare'], [G5, G3, null],
                [F5, F3, 'kick'], [G5, F3, null], [A5, C4, 'snare'], [F5, F3, null],
                [E5, E3, 'kick'], [F5, E3, null], [G5, B3, 'snare'], [E5, E3, null],
                [D5, D3, 'kick'], [E5, D3, null], [F5, A3, 'snare'], [D5, F3, null]
            ];
        } else if (trackName === 'trainer_battle') {
            speedMs = 105;
            // Tense, dramatic Trainer Battle theme
            pattern = [
                [A4, A2, 'kick'], [C5, A2, null], [E5, A3, 'snare'], [A5, A2, null],
                [G5, G2, 'kick'], [E5, G2, null], [D5, G3, 'snare'], [C5, G2, null],
                [D5, D3, 'kick'], [F5, D3, null], [A5, D4, 'snare'], [D6, D3, null],
                [C6, C3, 'kick'], [A5, C3, null], [G5, C4, 'snare'], [E5, C3, null],

                [F5, F2, 'kick'], [A5, F2, null], [C6, F3, 'snare'], [A5, F2, null],
                [E5, E2, 'kick'], [G5, E2, null], [B5, E3, 'snare'], [G5, E2, null],
                [D5, D2, 'kick'], [F5, D2, null], [A5, D3, 'snare'], [F5, D2, null],
                [E5, E3, 'kick'], [B4, E3, null], [E5, E2, 'snare'], [R, R, null]
            ];
        } else if (trackName === 'victory') {
            speedMs = 125;
            pattern = [
                [C5, C4, 'kick'], [E5, G4, null], [G5, C4, 'snare'], [C6, E4, null],
                [R, C4, 'kick'], [C6, G4, null], [C6, C4, 'snare'], [C6, G4, null],
                [A5, F4, 'kick'], [C6, A4, null], [F6, F4, 'snare'], [R, C4, null],
                [G5, E4, 'kick'], [B5, G4, null], [D6, G4, 'snare'], [G6, C4, null]
            ];
        } else if (trackName === 'evolution') {
            speedMs = 140;
            pattern = [
                [C5, C3, 'kick'], [D5, G3, null], [E5, C4, 'snare'], [G5, E4, null],
                [A5, F3, 'kick'], [G5, C4, null], [E5, G3, 'snare'], [G5, C4, null],
                [C6, C4, 'kick'], [B5, G3, null], [A5, F3, 'snare'], [G5, E3, null],
                [A5, F3, 'kick'], [B5, G3, null], [C6, C4, 'snare'], [R, R, null]
            ];
        }

        if (pattern.length === 0) return;

        this.timer = setInterval(() => {
            if (this.isMuted || !this.ctx) return;
            const noteData = pattern[this.step % pattern.length];
            const [lead, bass, drum] = noteData;

            if (lead && lead > 0) {
                this.playTone(lead, (speedMs / 1000) * 0.9, 'square', this.bgmGain, 0.01, 0.04, 0.6, 0.03);
            }
            if (bass && bass > 0) {
                this.playTone(bass, (speedMs / 1000) * 0.85, 'triangle', this.bgmGain, 0.01, 0.05, 0.7, 0.02);
            }
            if (drum === 'kick') {
                this.playTone(80, 0.05, 'triangle', this.bgmGain);
                this.playNoise(0.04, 'hit', 0.25);
            } else if (drum === 'snare') {
                this.playNoise(0.05, 'snare', 0.2);
            }

            this.step++;
        }, speedMs);
    }
}

const sound = new SoundEngine();
if (typeof window !== 'undefined') {
    window.sound = sound;
}

// --- FILE: js/sprites.js ---
// =============================================================================
// Monster Emerald - Sprite Generator & 2D Online Pokémon Model Engine
// Loads official 2D Pokémon Emerald GBA models with offline pixel fallbacks
// =============================================================================


class SpriteEngine {
    constructor() {
        this.cache = new Map();
        this.imgCache = new Map();
        this.tileSize = 16;
    }

    createCanvas(w, h) {
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = false;
        return { canvas, ctx };
    }

    // =========================================================================
    // 2D POKÉMON ONLINE SPRITE LOADER (Official GBA Emerald Models)
    // =========================================================================
    getPokemonImageUrl(dexId, isBack = false) {
        if (!dexId) dexId = 252;
        if (isBack) {
            return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-iii/emerald/back/${dexId}.png`;
        }
        return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-iii/emerald/${dexId}.png`;
    }

    getPokemonFallbackUrl(dexId, isBack = false) {
        if (!dexId) dexId = 252;
        if (isBack) {
            return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/${dexId}.png`;
        }
        return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${dexId}.png`;
    }

    drawSpriteFitted(ctx, img, targetSize, pad = 2, flipX = false) {
        const nw = img.naturalWidth || img.width;
        const nh = img.naturalHeight || img.height;
        if (!nw || !nh) return;
        const maxSide = targetSize - pad * 2;
        const scale = Math.min(maxSide / nw, maxSide / nh);
        const dw = Math.max(1, Math.round(nw * scale));
        const dh = Math.max(1, Math.round(nh * scale));
        const dx = Math.round((targetSize - dw) / 2);
        const dy = Math.round(targetSize - pad - dh);

        ctx.save();
        ctx.imageSmoothingEnabled = false;
        if (flipX) {
            ctx.translate(targetSize, 0);
            ctx.scale(-1, 1);
            ctx.drawImage(img, 0, 0, nw, nh, targetSize - dx - dw, dy, dw, dh);
        } else {
            ctx.drawImage(img, 0, 0, nw, nh, dx, dy, dw, dh);
        }
        ctx.restore();
    }

    getCreatureSprite(speciesName, isBack = false) {
        const spec = SPECIES[speciesName];
        const dexId = spec ? spec.dexId : 252;
        const key = `pkmn_${speciesName}_${isBack ? 'back' : 'front'}`;

        if (this.cache.has(key)) return this.cache.get(key);

        const { canvas, ctx } = this.createCanvas(64, 64);

        // Check if 2D online model image is already created
        let img = this.imgCache.get(key);
        if (!img) {
            img = new Image();
            img.crossOrigin = 'anonymous';
            this.imgCache.set(key, img);

            img.onload = () => {
                ctx.clearRect(0, 0, 64, 64);
                this.drawSpriteFitted(ctx, img, 64, 2, false);
                // Refresh only derived overworld partner & NPC caches for this species
                for (const k of this.cache.keys()) {
                    if (k.startsWith(`partner_${speciesName}_`) || k.startsWith(`char_pkmn_${speciesName}_`)) {
                        this.cache.delete(k);
                    }
                }
            };

            img.onerror = () => {
                const fallbackUrl = this.getPokemonFallbackUrl(dexId, isBack);
                if (img.src !== fallbackUrl) {
                    img.src = fallbackUrl;
                }
            };

            img.src = this.getPokemonImageUrl(dexId, isBack);
        } else if (img.complete && img.naturalWidth > 0) {
            this.drawSpriteFitted(ctx, img, 64, 2, false);
            this.cache.set(key, canvas);
            return canvas;
        }

        // Draw polished GBA-style pixel fallback while online sprite loads (or offline)
        this.renderPixelFallback(ctx, speciesName, isBack);
        this.cache.set(key, canvas);
        return canvas;
    }

    renderPixelFallback(ctx, species, isBack) {
        const spec = SPECIES[species];
        const base = spec ? spec.color : '#58B848';
        const types = (spec && spec.types) ? spec.types : ['NORMAL'];
        const primaryType = types[0];
        ctx.save();

        // Ground shadow ellipse
        ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
        ctx.beginPath();
        ctx.ellipse(32, 56, 17, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        const outline = '#182018';
        const drawOutlinedEllipse = (x, y, rx, ry, fill, rot = 0) => {
            ctx.beginPath();
            ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
            ctx.fillStyle = fill;
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = outline;
            ctx.stroke();
        };

        if (species === 'Treecko' || species === 'Grovyle' || species === 'Sceptile') {
            // Tail
            drawOutlinedEllipse(46, 44, 10, 5, '#1F6B36', -0.4);
            drawOutlinedEllipse(50, 41, 7, 4, '#2E9648', -0.6);
            // Legs
            drawOutlinedEllipse(24, 51, 5, 6, '#38A858');
            drawOutlinedEllipse(38, 51, 5, 6, '#38A858');
            // Torso & red belly
            drawOutlinedEllipse(31, 41, 11, 12, '#48B860');
            if (!isBack) {
                ctx.fillStyle = '#E04848';
                ctx.beginPath();
                ctx.ellipse(31, 44, 6, 7, 0, 0, Math.PI * 2);
                ctx.fill();
            }
            // Head
            drawOutlinedEllipse(30, 24, 13, 10, '#48B860');
            // Highlight
            ctx.fillStyle = 'rgba(200, 255, 200, 0.35)';
            ctx.beginPath();
            ctx.ellipse(26, 18, 6, 3, -0.2, 0, Math.PI * 2);
            ctx.fill();
            if (!isBack) {
                // Iconic slanted yellow eyes
                ctx.fillStyle = '#F8E040';
                ctx.fillRect(21, 21, 6, 4);
                ctx.fillRect(33, 21, 6, 4);
                ctx.fillStyle = '#182018';
                ctx.fillRect(24, 21, 2, 4);
                ctx.fillRect(34, 21, 2, 4);
                ctx.strokeStyle = '#182018';
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.moveTo(25, 29); ctx.lineTo(35, 29);
                ctx.stroke();
            }
        } else if (species === 'Torchic' || species === 'Combusken' || species === 'Blaziken') {
            // Feet
            drawOutlinedEllipse(26, 54, 4, 3, '#E8C060');
            drawOutlinedEllipse(38, 54, 4, 3, '#E8C060');
            // Fluffy neck ruff
            drawOutlinedEllipse(32, 34, 13, 6, '#F8D860');
            // Body
            drawOutlinedEllipse(32, 43, 12, 11, '#F07828');
            // Crest feathers
            drawOutlinedEllipse(27, 11, 3, 7, '#F8D040', -0.25);
            drawOutlinedEllipse(33, 9, 3, 8, '#F8D040', 0);
            drawOutlinedEllipse(38, 12, 3, 6, '#F8D040', 0.3);
            // Head
            drawOutlinedEllipse(32, 24, 12, 11, '#F07828');
            ctx.fillStyle = 'rgba(255, 235, 180, 0.35)';
            ctx.beginPath();
            ctx.ellipse(28, 18, 5, 3, -0.2, 0, Math.PI * 2);
            ctx.fill();
            if (!isBack) {
                // Eyes
                ctx.fillStyle = '#181818';
                ctx.fillRect(24, 21, 4, 5);
                ctx.fillRect(36, 21, 4, 5);
                ctx.fillStyle = '#FFFFFF';
                ctx.fillRect(25, 22, 1.5, 1.5);
                ctx.fillRect(37, 22, 1.5, 1.5);
                // Beak
                ctx.fillStyle = '#F8D040';
                ctx.strokeStyle = outline;
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.moveTo(29, 26); ctx.lineTo(35, 26); ctx.lineTo(32, 31); ctx.closePath();
                ctx.fill(); ctx.stroke();
            }
        } else if (species === 'Mudkip' || species === 'Marshtomp' || species === 'Swampert') {
            // Tail fin
            drawOutlinedEllipse(49, 41, 6, 12, '#A8D8F8', 0.35);
            // Body & light belly
            drawOutlinedEllipse(31, 44, 13, 10, '#3888E0');
            if (!isBack) {
                ctx.fillStyle = '#B8E0F8';
                ctx.beginPath();
                ctx.ellipse(31, 46, 8, 6, 0, 0, Math.PI * 2);
                ctx.fill();
            }
            // Legs
            drawOutlinedEllipse(22, 52, 4, 5, '#3888E0');
            drawOutlinedEllipse(39, 52, 4, 5, '#3888E0');
            // Tall head fin
            drawOutlinedEllipse(31, 11, 4, 9, '#3888E0');
            // Head
            drawOutlinedEllipse(31, 27, 15, 11, '#3888E0');
            // Orange cheek gills
            drawOutlinedEllipse(15, 29, 4, 5, '#F08828');
            drawOutlinedEllipse(47, 29, 4, 5, '#F08828');
            if (!isBack) {
                ctx.fillStyle = '#181818';
                ctx.fillRect(24, 23, 3, 4);
                ctx.fillRect(35, 23, 3, 4);
                ctx.fillStyle = '#FFFFFF';
                ctx.fillRect(25, 23, 1, 1);
                ctx.fillRect(36, 23, 1, 1);
                ctx.strokeStyle = outline;
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.arc(31, 31, 4, 0.1 * Math.PI, 0.9 * Math.PI);
                ctx.stroke();
            }
        } else if (species === 'Rayquaza') {
            // Iconic coiled emerald dragon
            ctx.lineWidth = 12;
            ctx.lineCap = 'round';
            ctx.strokeStyle = outline;
            ctx.beginPath();
            ctx.moveTo(14, 48);
            ctx.bezierCurveTo(6, 28, 56, 28, 48, 44);
            ctx.bezierCurveTo(42, 54, 20, 44, 24, 22);
            ctx.stroke();

            ctx.lineWidth = 8.5;
            ctx.strokeStyle = '#20A050';
            ctx.stroke();

            // Golden glowing rings
            ctx.fillStyle = '#F8D848';
            [[16, 38], [32, 31], [46, 38], [34, 49]].forEach(([rx, ry]) => {
                ctx.beginPath();
                ctx.arc(rx, ry, 2.5, 0, Math.PI * 2);
                ctx.fill();
            });
            // Head & horns
            drawOutlinedEllipse(27, 17, 10, 7, '#20A050', -0.2);
            ctx.fillStyle = '#28C060';
            ctx.strokeStyle = outline;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(32, 12); ctx.lineTo(44, 6); ctx.lineTo(36, 17); ctx.closePath();
            ctx.fill(); ctx.stroke();
            // Red jaw trim & glowing eye
            ctx.fillStyle = '#E83030';
            ctx.fillRect(19, 19, 10, 2);
            ctx.fillStyle = '#F8E840';
            ctx.fillRect(22, 14, 4, 3);
            ctx.fillStyle = '#181818';
            ctx.fillRect(23, 14, 2, 3);
        } else {
            // Polished generic silhouette tailored by primary type
            if (primaryType === 'FLYING') {
                drawOutlinedEllipse(16, 33, 11, 5, base, -0.4);
                drawOutlinedEllipse(48, 33, 11, 5, base, 0.4);
            } else if (primaryType === 'DRAGON' || primaryType === 'DARK') {
                drawOutlinedEllipse(48, 42, 8, 4, base, -0.5);
            }
            // Body with shading
            drawOutlinedEllipse(32, 41, 14, 13, base);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
            ctx.beginPath();
            ctx.ellipse(27, 36, 6, 4, -0.3, 0, Math.PI * 2);
            ctx.fill();
            // Ears/crest
            drawOutlinedEllipse(22, 14, 4, 7, base, -0.3);
            drawOutlinedEllipse(42, 14, 4, 7, base, 0.3);
            // Head
            drawOutlinedEllipse(32, 26, 12, 11, base);
            if (!isBack) {
                ctx.fillStyle = '#FFFFFF';
                ctx.fillRect(24, 23, 5, 5);
                ctx.fillRect(35, 23, 5, 5);
                ctx.fillStyle = '#181818';
                ctx.fillRect(26, 24, 3, 4);
                ctx.fillRect(36, 24, 3, 4);
                ctx.fillStyle = '#FFFFFF';
                ctx.fillRect(26, 24, 1, 1);
                ctx.fillRect(36, 24, 1, 1);
            }
        }
        ctx.restore();
    }

    // =========================================================================
    // PARTNER POKÉMON FOLLOWING OVERWORLD SPRITE (16x16 Mini-Model)
    // =========================================================================
    getPartnerSprite(speciesName, direction = 'down', step = 0) {
        const key = `partner_${speciesName}_${direction}_${step}`;
        if (this.cache.has(key)) return this.cache.get(key);

        const { canvas, ctx } = this.createCanvas(16, 16);
        const spec = SPECIES[speciesName];
        const col = spec ? spec.color : '#58B848';
        const bounce = (step % 2 === 1) ? -1 : 0;

        // Ground contact shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
        ctx.beginPath();
        ctx.ellipse(8, 14, 5.5, 2, 0, 0, Math.PI * 2);
        ctx.fill();

        // Trigger/fetch main 2D sprite
        this.getCreatureSprite(speciesName, false);
        const img = this.imgCache.get(`pkmn_${speciesName}_front`);
        const flipX = direction === 'right';

        if (img && img.complete && img.naturalWidth > 0) {
            ctx.save();
            ctx.translate(0, bounce);
            this.drawSpriteFitted(ctx, img, 16, 0, flipX);
            ctx.restore();
        } else {
            // Crisp outlined mini-creature fallback
            ctx.fillStyle = col;
            ctx.strokeStyle = '#182018';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(8, 9 + bounce, 5, 0, Math.PI * 2);
            ctx.fill(); ctx.stroke();

            ctx.beginPath();
            ctx.arc(8, 5 + bounce, 4, 0, Math.PI * 2);
            ctx.fill(); ctx.stroke();

            if (direction === 'down') {
                ctx.fillStyle = '#181818';
                ctx.fillRect(6, 4 + bounce, 1, 2);
                ctx.fillRect(9, 4 + bounce, 1, 2);
            } else if (direction === 'left') {
                ctx.fillStyle = '#181818';
                ctx.fillRect(5, 4 + bounce, 1, 2);
            } else if (direction === 'right') {
                ctx.fillStyle = '#181818';
                ctx.fillRect(10, 4 + bounce, 1, 2);
            }
        }

        this.cache.set(key, canvas);
        return canvas;
    }

    // =========================================================================
    // OVERWORLD TILES (16x16 GBA Emerald Aesthetic)
    // =========================================================================
    getTile(tileType) {
        const key = `tile_${tileType}`;
        if (this.cache.has(key)) return this.cache.get(key);

        const { canvas, ctx } = this.createCanvas(16, 16);

        switch (tileType) {
            case 'grass':
                ctx.fillStyle = '#58B848';
                ctx.fillRect(0, 0, 16, 16);
                ctx.fillStyle = '#4CA83C';
                ctx.fillRect(2, 3, 3, 2);
                ctx.fillRect(9, 7, 3, 2);
                ctx.fillRect(5, 12, 3, 2);
                ctx.fillStyle = '#68C858';
                ctx.fillRect(1, 2, 2, 1);
                ctx.fillRect(8, 6, 2, 1);
                break;

            case 'tall_grass':
                ctx.fillStyle = '#48A838';
                ctx.fillRect(0, 0, 16, 16);
                ctx.fillStyle = '#287820';
                ctx.fillRect(2, 6, 3, 10);
                ctx.fillRect(7, 3, 3, 13);
                ctx.fillRect(12, 5, 3, 11);
                ctx.fillStyle = '#68D048';
                ctx.fillRect(3, 4, 2, 6);
                ctx.fillRect(8, 1, 2, 8);
                ctx.fillRect(13, 3, 2, 7);
                break;

            case 'path':
                ctx.fillStyle = '#E8D098';
                ctx.fillRect(0, 0, 16, 16);
                ctx.fillStyle = '#D8C088';
                ctx.fillRect(3, 2, 2, 2);
                ctx.fillRect(10, 8, 2, 2);
                ctx.fillRect(6, 12, 2, 1);
                break;

            case 'sand':
                ctx.fillStyle = '#F0E0A8';
                ctx.fillRect(0, 0, 16, 16);
                ctx.fillStyle = '#E0D098';
                ctx.fillRect(2, 4, 2, 2);
                ctx.fillRect(10, 11, 2, 2);
                break;

            case 'water':
                ctx.fillStyle = '#3888E0';
                ctx.fillRect(0, 0, 16, 16);
                ctx.fillStyle = '#58A8F8';
                ctx.fillRect(2, 4, 5, 2);
                ctx.fillRect(9, 11, 5, 2);
                ctx.fillStyle = '#88C8FF';
                ctx.fillRect(3, 4, 2, 1);
                ctx.fillRect(10, 11, 2, 1);
                break;

            case 'tree_top':
                ctx.fillStyle = '#207018';
                ctx.beginPath();
                ctx.arc(8, 10, 7, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#389828';
                ctx.beginPath();
                ctx.arc(8, 8, 5, 0, Math.PI * 2);
                ctx.fill();
                break;

            case 'tree_bottom':
                ctx.fillStyle = '#207018';
                ctx.fillRect(2, 0, 12, 6);
                ctx.fillStyle = '#785028';
                ctx.fillRect(6, 6, 4, 10);
                ctx.fillStyle = '#503818';
                ctx.fillRect(8, 6, 2, 10);
                break;

            case 'flower':
                ctx.fillStyle = '#58B848';
                ctx.fillRect(0, 0, 16, 16);
                ctx.fillStyle = '#F85070';
                ctx.fillRect(6, 5, 4, 4);
                ctx.fillRect(5, 6, 6, 2);
                ctx.fillStyle = '#F8F870';
                ctx.fillRect(7, 6, 2, 2);
                break;

            case 'roof_red':
                ctx.fillStyle = '#E83838';
                ctx.fillRect(0, 0, 16, 16);
                ctx.fillStyle = '#B82020';
                ctx.fillRect(0, 13, 16, 3);
                ctx.fillStyle = '#FFA0A0';
                ctx.fillRect(0, 1, 16, 2);
                break;

            case 'roof_blue':
                ctx.fillStyle = '#2868D8';
                ctx.fillRect(0, 0, 16, 16);
                ctx.fillStyle = '#1848A8';
                ctx.fillRect(0, 13, 16, 3);
                ctx.fillStyle = '#88B0FF';
                ctx.fillRect(0, 1, 16, 2);
                break;

            case 'roof_brown':
                ctx.fillStyle = '#C07040';
                ctx.fillRect(0, 0, 16, 16);
                ctx.fillStyle = '#985028';
                ctx.fillRect(0, 14, 16, 2);
                ctx.fillStyle = '#E89868';
                ctx.fillRect(0, 1, 16, 2);
                break;

            case 'roof_purple':
                ctx.fillStyle = '#8040A0';
                ctx.fillRect(0, 0, 16, 16);
                ctx.fillStyle = '#602080';
                ctx.fillRect(0, 14, 16, 2);
                break;

            case 'roof_gray':
                ctx.fillStyle = '#788898';
                ctx.fillRect(0, 0, 16, 16);
                ctx.fillStyle = '#586878';
                ctx.fillRect(0, 14, 16, 2);
                break;

            case 'wall':
                ctx.fillStyle = '#EFE8D0';
                ctx.fillRect(0, 0, 16, 16);
                ctx.fillStyle = '#D8D0B8';
                ctx.fillRect(0, 14, 16, 2);
                ctx.fillRect(1, 0, 1, 16);
                ctx.fillRect(15, 0, 1, 16);
                break;

            case 'door':
                ctx.fillStyle = '#EFE8D0';
                ctx.fillRect(0, 0, 16, 16);
                ctx.fillStyle = '#604028';
                ctx.fillRect(2, 2, 12, 14);
                ctx.fillStyle = '#302010';
                ctx.fillRect(3, 3, 10, 13);
                ctx.fillStyle = '#F8D030';
                ctx.fillRect(10, 9, 2, 2);
                break;

            case 'door_mat':
                ctx.fillStyle = '#D84030';
                ctx.fillRect(1, 4, 14, 12);
                ctx.fillStyle = '#F8A090';
                ctx.fillRect(2, 5, 12, 2);
                break;

            case 'fence':
                ctx.fillStyle = '#58B848';
                ctx.fillRect(0, 0, 16, 16);
                ctx.fillStyle = '#E8F0F8';
                ctx.fillRect(1, 3, 14, 3);
                ctx.fillRect(1, 8, 14, 3);
                ctx.fillRect(2, 1, 3, 14);
                ctx.fillRect(11, 1, 3, 14);
                break;

            case 'indoor_floor':
                ctx.fillStyle = '#E0B880';
                ctx.fillRect(0, 0, 16, 16);
                ctx.fillStyle = '#C8A068';
                ctx.fillRect(0, 7, 16, 1);
                ctx.fillRect(0, 15, 16, 1);
                break;

            case 'indoor_wall':
                ctx.fillStyle = '#B09070';
                ctx.fillRect(0, 0, 16, 16);
                ctx.fillStyle = '#907050';
                ctx.fillRect(0, 14, 16, 2);
                break;

            case 'pc_box':
                ctx.fillStyle = '#808090';
                ctx.fillRect(1, 1, 14, 14);
                ctx.fillStyle = '#40A0D0';
                ctx.fillRect(3, 3, 10, 8);
                break;

            case 'wood_plank':
                ctx.fillStyle = '#B88848';
                ctx.fillRect(0, 0, 16, 16);
                ctx.fillStyle = '#906830';
                ctx.fillRect(0, 7, 16, 1);
                ctx.fillRect(0, 15, 16, 1);
                ctx.fillRect(5, 0, 1, 8);
                ctx.fillRect(12, 8, 1, 8);
                break;

            case 'rock':
                ctx.fillStyle = '#58B848';
                ctx.fillRect(0, 0, 16, 16);
                ctx.fillStyle = '#787888';
                ctx.beginPath();
                ctx.arc(8, 9, 6, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#9898A8';
                ctx.beginPath();
                ctx.arc(7, 7, 4, 0, Math.PI * 2);
                ctx.fill();
                break;

            case 'gym_floor':
                ctx.fillStyle = '#4878A8';
                ctx.fillRect(0, 0, 16, 16);
                ctx.fillStyle = '#386088';
                ctx.fillRect(0, 0, 16, 1);
                ctx.fillRect(0, 0, 1, 16);
                break;

            default:
                ctx.fillStyle = '#888888';
                ctx.fillRect(0, 0, 16, 16);
                break;
        }

        this.cache.set(key, canvas);
        return canvas;
    }

    // =========================================================================
    // CHARACTER SPRITES (Brendan, NPCs, Gym Leaders, Overworld Pokémon)
    // =========================================================================
    getCharacterSprite(charType, direction = 'down', step = 0) {
        const key = `char_${charType}_${direction}_${step}`;
        if (this.cache.has(key)) return this.cache.get(key);

        const { canvas, ctx } = this.createCanvas(16, 20);

        // Special Overworld Pokémon NPCs and Bosses
        let pkmnName = null;
        if (charType.startsWith('pkmn_')) {
            pkmnName = charType.substring(5);
        } else if (charType === 'boss') {
            pkmnName = 'Rayquaza';
        } else {
            const capitalized = charType.charAt(0).toUpperCase() + charType.slice(1);
            if (SPECIES[capitalized]) {
                pkmnName = capitalized;
            }
        }

        if (pkmnName) {
            const partnerSpr = this.getPartnerSprite(pkmnName, direction, step);
            ctx.drawImage(partnerSpr, 0, 2);
            this.cache.set(key, canvas);
            return canvas;
        }

        let capColor = '#FFFFFF';
        let hairColor = '#503820';
        let shirtColor = '#E83838';
        let pantsColor = '#284878';
        let skinColor = '#F8D0B0';

        if (charType === 'player') {
            // Emerald Brendan
            capColor = '#38B058';
            hairColor = '#F0F0F0';
            shirtColor = '#D84820';
            pantsColor = '#303038';
        } else if (charType === 'rival') {
            capColor = '#E83030';
            hairColor = '#684020';
            shirtColor = '#3080D8';
            pantsColor = '#202020';
        } else if (charType === 'birch') {
            capColor = '#503828';
            hairColor = '#503828';
            shirtColor = '#F0F0F0';
            pantsColor = '#587848';
        } else if (charType === 'nurse') {
            capColor = '#FFFFFF';
            hairColor = '#F888A8';
            shirtColor = '#F8F8F8';
            pantsColor = '#F888A8';
        } else if (charType === 'clerk') {
            capColor = '#2868B8';
            hairColor = '#302010';
            shirtColor = '#2868B8';
            pantsColor = '#383848';
        } else if (charType === 'roxanne') {
            // Gym Leader Roxanne
            capColor = '#403848';
            hairColor = '#302838';
            shirtColor = '#C85070';
            pantsColor = '#403848';
        } else if (charType === 'brawly') {
            // Gym Leader Brawly
            capColor = '#3080E8';
            hairColor = '#3080E8';
            shirtColor = '#F88030';
            pantsColor = '#304060';
        } else if (charType === 'wattson') {
            // Gym Leader Wattson
            capColor = '#E0E0E0';
            hairColor = '#E0E0E0';
            shirtColor = '#F8D030';
            pantsColor = '#505050';
        } else if (charType === 'norman') {
            // Gym Leader Norman
            capColor = '#503828';
            hairColor = '#503828';
            shirtColor = '#C83028';
            pantsColor = '#282838';
        } else if (charType === 'aqua') {
            // Team Aqua Grunt
            capColor = '#204898';
            hairColor = '#202020';
            shirtColor = '#204898';
            pantsColor = '#FFFFFF';
        }

        // Ground contact shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
        ctx.beginPath();
        ctx.ellipse(8, 18.5, 5, 1.8, 0, 0, Math.PI * 2);
        ctx.fill();

        const outline = '#181820';
        const bob = (step === 1 || step === 2) ? -1 : 0;

        // Silhouette outline around head + body
        ctx.fillStyle = outline;
        ctx.fillRect(3, 1 + bob, 10, 9);
        ctx.fillRect(2, 9 + bob, 12, 7);

        // Draw Head / Hat
        ctx.fillStyle = hairColor;
        ctx.fillRect(4, 2 + bob, 8, 7);
        ctx.fillStyle = capColor;
        ctx.fillRect(3, 1 + bob, 10, 3);
        ctx.fillStyle = outline;
        ctx.fillRect(3, 0 + bob, 10, 1);

        if (charType === 'player') {
            // Emerald Brendan headband with white tuft & emblem
            ctx.fillStyle = '#F8F8F8';
            ctx.fillRect(4, 0 + bob, 8, 2);
            ctx.fillStyle = '#28A84C';
            ctx.fillRect(3, 2 + bob, 10, 2);
            ctx.fillStyle = '#186E30';
            ctx.fillRect(11, 2 + bob, 2, 2);
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(7, 2 + bob, 2, 1);
        } else if (charType === 'nurse') {
            // Nurse Joy cap red cross
            ctx.fillStyle = '#E83040';
            ctx.fillRect(7, 1 + bob, 2, 3);
            ctx.fillRect(6, 2 + bob, 4, 1);
        } else if (charType === 'aqua') {
            // Team Aqua bandana stripe
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(4, 3 + bob, 8, 1);
        }

        // Face
        ctx.fillStyle = skinColor;
        if (direction === 'down') {
            ctx.fillRect(5, 4 + bob, 6, 4);
            ctx.fillStyle = '#181820';
            ctx.fillRect(5, 5 + bob, 1, 2);
            ctx.fillRect(10, 5 + bob, 1, 2);
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(5, 5 + bob, 1, 1);
            ctx.fillRect(10, 5 + bob, 1, 1);
        } else if (direction === 'up') {
            ctx.fillStyle = hairColor;
            ctx.fillRect(4, 4 + bob, 8, 5);
        } else if (direction === 'left') {
            ctx.fillRect(4, 4 + bob, 5, 4);
            ctx.fillStyle = '#181820';
            ctx.fillRect(4, 5 + bob, 1, 2);
        } else if (direction === 'right') {
            ctx.fillRect(7, 4 + bob, 5, 4);
            ctx.fillStyle = '#181820';
            ctx.fillRect(11, 5 + bob, 1, 2);
        }

        // Torso / Jacket with shaded sides & collar
        ctx.fillStyle = shirtColor;
        ctx.fillRect(4, 9 + bob, 8, 6);
        ctx.fillStyle = 'rgba(0,0,0,0.18)';
        ctx.fillRect(4, 13 + bob, 8, 2);
        if (charType === 'player') {
            // Black inner vest & yellow zipper accent
            ctx.fillStyle = '#202828';
            ctx.fillRect(6, 9 + bob, 4, 5);
            ctx.fillStyle = '#F8D030';
            ctx.fillRect(7, 10 + bob, 2, 1);
        } else if (charType === 'birch') {
            // Lab coat lapels
            ctx.fillStyle = '#486858';
            ctx.fillRect(7, 9 + bob, 2, 5);
        }

        // Swinging Arms
        const armShiftL = step === 1 ? -1 : step === 2 ? 1 : 0;
        const armShiftR = -armShiftL;
        ctx.fillStyle = shirtColor;
        ctx.fillRect(2, 9 + bob + Math.max(0, armShiftL), 2, 4);
        ctx.fillRect(12, 9 + bob + Math.max(0, armShiftR), 2, 4);
        ctx.fillStyle = skinColor;
        ctx.fillRect(2, 13 + bob + Math.max(0, armShiftL), 2, 1);
        ctx.fillRect(12, 13 + bob + Math.max(0, armShiftR), 2, 1);

        // Legs
        ctx.fillStyle = pantsColor;
        if (direction === 'down' || direction === 'up') {
            if (step === 0) {
                ctx.fillRect(4, 15, 3, 3);
                ctx.fillRect(9, 15, 3, 3);
            } else if (step === 1) {
                ctx.fillRect(4, 15, 3, 4);
                ctx.fillRect(9, 14, 3, 3);
            } else {
                ctx.fillRect(4, 14, 3, 3);
                ctx.fillRect(9, 15, 3, 4);
            }
        } else {
            ctx.fillRect(5, 15, 6, 3);
            if (step === 1) {
                ctx.fillRect(3, 15, 4, 3);
            } else if (step === 2) {
                ctx.fillRect(8, 15, 4, 3);
            }
        }

        // Shoes with highlight
        ctx.fillStyle = outline;
        if (direction === 'down' || direction === 'up') {
            const ly = step === 1 ? 18 : 17;
            const ry = step === 2 ? 18 : 17;
            ctx.fillRect(4, ly, 3, 2);
            ctx.fillRect(9, ry, 3, 2);
            ctx.fillStyle = charType === 'player' ? '#E84030' : '#404850';
            ctx.fillRect(4, ly, 3, 1);
            ctx.fillRect(9, ry, 3, 1);
        } else {
            ctx.fillRect(5, 17, 6, 2);
            ctx.fillStyle = charType === 'player' ? '#E84030' : '#404850';
            ctx.fillRect(5, 17, 6, 1);
        }

        this.cache.set(key, canvas);
        return canvas;
    }

    // =========================================================================
    // POKÉBALL SPRITE
    // =========================================================================
    getPokeballSprite(ballType = 'poke_ball', size = 16) {
        const key = `ball_${ballType}_${size}`;
        if (this.cache.has(key)) return this.cache.get(key);

        const { canvas, ctx } = this.createCanvas(size, size);
        const r = size / 2;

        let topColor = '#E83020';
        let accentColor = null;

        if (ballType === 'great_ball') {
            topColor = '#3070E8';
            accentColor = '#E83020';
        } else if (ballType === 'ultra_ball') {
            topColor = '#202020';
            accentColor = '#F8D030';
        } else if (ballType === 'master_ball') {
            topColor = '#8030A8';
            accentColor = '#F060A8';
        }

        ctx.fillStyle = '#181818';
        ctx.beginPath();
        ctx.arc(r, r, r - 1, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = topColor;
        ctx.beginPath();
        ctx.arc(r, r, r - 2, Math.PI, 0, false);
        ctx.fill();

        if (accentColor && ballType === 'great_ball') {
            ctx.fillStyle = accentColor;
            ctx.fillRect(r - 5, 2, 3, 4);
            ctx.fillRect(r + 2, 2, 3, 4);
        } else if (accentColor && ballType === 'ultra_ball') {
            ctx.fillStyle = accentColor;
            ctx.fillRect(r - 6, 2, 4, 3);
            ctx.fillRect(r + 2, 2, 4, 3);
        }

        ctx.fillStyle = '#F8F8F8';
        ctx.beginPath();
        ctx.arc(r, r, r - 2, 0, Math.PI, false);
        ctx.fill();

        ctx.fillStyle = '#181818';
        ctx.fillRect(1, r - 1.5, size - 2, 3);

        ctx.fillStyle = '#F8F8F8';
        ctx.beginPath();
        ctx.arc(r, r, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(r, r, 1.2, 0, Math.PI * 2);
        ctx.fill();

        this.cache.set(key, canvas);
        return canvas;
    }
}

const sprites = new SpriteEngine();

// --- FILE: js/world.js ---
// =============================================================================
// Monster Emerald - Complete Hoenn Region World Maps, Tiles, NPCs & Warps
// Includes: Littleroot, Route 101, Oldale, Route 102, Petalburg City, Petalburg Gym,
// Route 104 (South & North), Petalburg Woods, Rustboro City, Rustboro Gym (Roxanne),
// Route 116, Dewford Town, Dewford Gym (Brawly), Slateport City, Route 110,
// Mauville City, Mauville Gym (Wattson), and Sky Pillar Shrine (Rayquaza)
// =============================================================================

const TILE_TYPES = {
    GRASS: 'grass',
    TALL_GRASS: 'tall_grass',
    PATH: 'path',
    SAND: 'sand',
    WATER: 'water',
    TREE_TOP: 'tree_top',
    TREE_BOTTOM: 'tree_bottom',
    FLOWER: 'flower',
    ROOF_RED: 'roof_red',
    ROOF_BLUE: 'roof_blue',
    ROOF_BROWN: 'roof_brown',
    ROOF_PURPLE: 'roof_purple',
    ROOF_GRAY: 'roof_gray',
    WALL: 'wall',
    DOOR: 'door',
    DOOR_MAT: 'door_mat',
    FENCE: 'fence',
    INDOOR_FLOOR: 'indoor_floor',
    INDOOR_WALL: 'indoor_wall',
    PC_BOX: 'pc_box',
    WOOD_PLANK: 'wood_plank',
    ROCK: 'rock',
    GYM_FLOOR: 'gym_floor'
};

// Check if a tile type is solid (blocks player movement)
function isTileSolid(tileType) {
    return [
        TILE_TYPES.WATER,
        TILE_TYPES.TREE_TOP,
        TILE_TYPES.TREE_BOTTOM,
        TILE_TYPES.ROOF_RED,
        TILE_TYPES.ROOF_BLUE,
        TILE_TYPES.ROOF_BROWN,
        TILE_TYPES.ROOF_PURPLE,
        TILE_TYPES.ROOF_GRAY,
        TILE_TYPES.WALL,
        TILE_TYPES.FENCE,
        TILE_TYPES.INDOOR_WALL,
        TILE_TYPES.PC_BOX,
        TILE_TYPES.ROCK
    ].includes(tileType);
}

// Helper to fill rectangular area in a grid
function fillRect(grid, x1, y1, w, h, val) {
    for (let y = y1; y < y1 + h; y++) {
        for (let x = x1; x < x1 + w; x++) {
            if (grid[y] && grid[y][x] !== undefined) {
                grid[y][x] = val;
            }
        }
    }
}

// Helper to create empty grid
function createGrid(w, h, fill = TILE_TYPES.GRASS) {
    const grid = [];
    for (let y = 0; y < h; y++) {
        const row = [];
        for (let x = 0; x < w; x++) {
            row.push(fill);
        }
        grid.push(row);
    }
    return grid;
}

// Border trees helper
function addBorderTrees(tiles, w, h) {
    for (let x = 0; x < w; x++) {
        tiles[0][x] = TILE_TYPES.TREE_TOP;
        tiles[1][x] = TILE_TYPES.TREE_BOTTOM;
        tiles[h - 2][x] = TILE_TYPES.TREE_TOP;
        tiles[h - 1][x] = TILE_TYPES.TREE_BOTTOM;
    }
    for (let y = 0; y < h; y++) {
        tiles[y][0] = TILE_TYPES.TREE_TOP;
        tiles[y][1] = TILE_TYPES.TREE_BOTTOM;
        tiles[y][w - 2] = TILE_TYPES.TREE_TOP;
        tiles[y][w - 1] = TILE_TYPES.TREE_BOTTOM;
    }
}

// =============================================================================
// 1. LITTLEROOT TOWN (Player home, Birch Lab, Rival home, Overworld Poochyena)
// =============================================================================
function buildLittlerootTown() {
    const w = 24, h = 20;
    const tiles = createGrid(w, h, TILE_TYPES.GRASS);
    addBorderTrees(tiles, w, h);

    // Opening to Route 101 at the top
    tiles[0][11] = TILE_TYPES.PATH;
    tiles[0][12] = TILE_TYPES.PATH;
    tiles[1][11] = TILE_TYPES.PATH;
    tiles[1][12] = TILE_TYPES.PATH;

    // Pathways through town
    fillRect(tiles, 11, 2, 2, 14, TILE_TYPES.PATH);
    fillRect(tiles, 4, 8, 15, 2, TILE_TYPES.PATH);
    fillRect(tiles, 5, 14, 12, 2, TILE_TYPES.PATH);

    // Meadow tall grass patch for immediate wild training & catching
    fillRect(tiles, 18, 10, 4, 5, TILE_TYPES.TALL_GRASS);

    // Flowers
    tiles[7][10] = TILE_TYPES.FLOWER;
    tiles[7][13] = TILE_TYPES.FLOWER;
    tiles[11][10] = TILE_TYPES.FLOWER;
    tiles[11][13] = TILE_TYPES.FLOWER;

    // Player House (Left)
    fillRect(tiles, 3, 3, 5, 2, TILE_TYPES.ROOF_BROWN);
    fillRect(tiles, 3, 5, 5, 2, TILE_TYPES.WALL);
    tiles[6][5] = TILE_TYPES.DOOR;

    // Rival House (Right)
    fillRect(tiles, 15, 3, 5, 2, TILE_TYPES.ROOF_BROWN);
    fillRect(tiles, 15, 5, 5, 2, TILE_TYPES.WALL);
    tiles[6][17] = TILE_TYPES.DOOR;

    // Birch Pokemon Lab (Bottom Center)
    fillRect(tiles, 7, 11, 7, 2, TILE_TYPES.ROOF_BLUE);
    fillRect(tiles, 7, 13, 7, 2, TILE_TYPES.WALL);
    tiles[14][10] = TILE_TYPES.DOOR;

    return {
        id: 'littleroot',
        name: 'Littleroot Town',
        bgm: 'littleroot',
        width: w,
        height: h,
        tiles: tiles,
        warps: [
            { x: 11, y: 0, targetMap: 'route101', targetX: 11, targetY: 27 },
            { x: 12, y: 0, targetMap: 'route101', targetX: 12, targetY: 27 },
            { x: 5, y: 6, targetMap: 'player_house', targetX: 4, targetY: 6 },
            { x: 10, y: 14, targetMap: 'birch_lab', targetX: 4, targetY: 7 }
        ],
        npcs: [
            {
                id: 'lr_fatman',
                name: 'Townsperson',
                sprite: 'youngster',
                x: 14,
                y: 10,
                direction: 'left',
                dialogue: [
                    'Technology is incredible! You can store Pokémon on PC boxes and journey across all of Hoenn!'
                ]
            },
            {
                id: 'lr_poochyena',
                name: 'Poochyena',
                sprite: 'poochyena',
                species: 'Poochyena',
                isPokemon: true,
                x: 8,
                y: 7,
                direction: 'right',
                dialogue: [
                    'Pooch! Poochyena wagged its bushy tail cheerfully at you!',
                    '*Poochyena let out an energetic bark and nuzzled your shoes!*'
                ]
            }
        ],
        items: [
            { id: 'item_lr_potion', x: 3, y: 9, item: 'potion', amount: 3, picked: false }
        ],
        encounters: [
            { species: 'Poochyena', minLevel: 2, maxLevel: 3, weight: 50 },
            { species: 'Zigzagoon', minLevel: 2, maxLevel: 3, weight: 50 }
        ]
    };
}

// =============================================================================
// 2. PLAYER HOUSE INTERIOR
// =============================================================================
function buildPlayerHouse() {
    const w = 9, h = 8;
    const tiles = createGrid(w, h, TILE_TYPES.INDOOR_FLOOR);

    for (let x = 0; x < w; x++) {
        tiles[0][x] = TILE_TYPES.INDOOR_WALL;
        tiles[1][x] = TILE_TYPES.INDOOR_WALL;
    }
    for (let y = 0; y < h; y++) {
        tiles[y][0] = TILE_TYPES.INDOOR_WALL;
        tiles[y][w - 1] = TILE_TYPES.INDOOR_WALL;
    }
    tiles[7][4] = TILE_TYPES.DOOR_MAT;

    return {
        id: 'player_house',
        name: 'Player\'s House',
        bgm: 'littleroot',
        width: w,
        height: h,
        tiles: tiles,
        warps: [
            { x: 4, y: 7, targetMap: 'littleroot', targetX: 5, targetY: 7 }
        ],
        npcs: [
            {
                id: 'mom',
                name: 'Mom',
                sprite: 'nurse',
                x: 3,
                y: 3,
                direction: 'down',
                dialogue: [
                    'Hi sweetheart! If your Pokémon get tired or hurt, rest here at home!',
                    '*Mom tucked you and your Pokémon into bed...*',
                    'Your Pokémon are fully refreshed and brimming with energy!'
                ],
                healsParty: true
            },
            {
                id: 'mom_skitty',
                name: 'Skitty',
                sprite: 'skitty',
                species: 'Skitty',
                isPokemon: true,
                x: 6,
                y: 4,
                direction: 'down',
                dialogue: [
                    'Myaaaooon! Skitty is happily purring on the warm woven rug!',
                    '*Skitty curled up into a ball and playfully batted at your hand!*'
                ]
            }
        ],
        encounters: [],
        items: []
    };
}

// =============================================================================
// 3. PROFESSOR BIRCH LAB INTERIOR
// =============================================================================
function buildBirchLab() {
    const w = 9, h = 9;
    const tiles = createGrid(w, h, TILE_TYPES.INDOOR_FLOOR);

    for (let x = 0; x < w; x++) {
        tiles[0][x] = TILE_TYPES.INDOOR_WALL;
        tiles[1][x] = TILE_TYPES.INDOOR_WALL;
    }
    for (let y = 0; y < h; y++) {
        tiles[y][0] = TILE_TYPES.INDOOR_WALL;
        tiles[y][w - 1] = TILE_TYPES.INDOOR_WALL;
    }

    tiles[1][2] = TILE_TYPES.PC_BOX;
    tiles[8][4] = TILE_TYPES.DOOR_MAT;

    return {
        id: 'birch_lab',
        name: 'Prof. Birch\'s Lab',
        bgm: 'littleroot',
        width: w,
        height: h,
        tiles: tiles,
        warps: [
            { x: 4, y: 8, targetMap: 'littleroot', targetX: 10, targetY: 15 }
        ],
        npcs: [
            {
                id: 'prof_birch',
                name: 'Prof. Birch',
                sprite: 'birch',
                x: 4,
                y: 3,
                direction: 'down',
                isProfBirch: true,
                dialogue: [
                    'Welcome to the Hoenn Region! I am Professor Birch, the Pokémon researcher!',
                    'Out in the tall grass, wild Pokémon roam. Take good care of your partner Pokémon and explore all the towns and Gyms of Hoenn!'
                ]
            }
        ],
        encounters: [],
        items: []
    };
}

// =============================================================================
// 4. ROUTE 101 (Tall grass, wild encounters, Youngster Joey)
// =============================================================================
function buildRoute101() {
    const w = 24, h = 30;
    const tiles = createGrid(w, h, TILE_TYPES.GRASS);
    addBorderTrees(tiles, w, h);

    // Openings
    tiles[0][14] = TILE_TYPES.PATH;
    tiles[0][15] = TILE_TYPES.PATH;
    tiles[1][14] = TILE_TYPES.PATH;
    tiles[1][15] = TILE_TYPES.PATH;
    tiles[h - 2][11] = TILE_TYPES.PATH;
    tiles[h - 2][12] = TILE_TYPES.PATH;
    tiles[h - 1][11] = TILE_TYPES.PATH;
    tiles[h - 1][12] = TILE_TYPES.PATH;

    // Winding path through Route 101
    fillRect(tiles, 11, 22, 2, 8, TILE_TYPES.PATH);
    fillRect(tiles, 6, 17, 7, 2, TILE_TYPES.PATH);
    fillRect(tiles, 6, 10, 2, 8, TILE_TYPES.PATH);
    fillRect(tiles, 6, 8, 10, 2, TILE_TYPES.PATH);
    fillRect(tiles, 14, 0, 2, 9, TILE_TYPES.PATH);

    // Tall Grass
    fillRect(tiles, 3, 20, 6, 5, TILE_TYPES.TALL_GRASS);
    fillRect(tiles, 14, 18, 7, 6, TILE_TYPES.TALL_GRASS);
    fillRect(tiles, 9, 11, 6, 5, TILE_TYPES.TALL_GRASS);
    fillRect(tiles, 3, 4, 6, 4, TILE_TYPES.TALL_GRASS);
    fillRect(tiles, 17, 5, 4, 8, TILE_TYPES.TALL_GRASS);

    // Flowers
    tiles[15][12] = TILE_TYPES.FLOWER;
    tiles[16][12] = TILE_TYPES.FLOWER;
    tiles[26][8] = TILE_TYPES.FLOWER;

    return {
        id: 'route101',
        name: 'Route 101',
        bgm: 'route101',
        width: w,
        height: h,
        tiles: tiles,
        warps: [
            { x: 11, y: 29, targetMap: 'littleroot', targetX: 11, targetY: 1 },
            { x: 12, y: 29, targetMap: 'littleroot', targetX: 12, targetY: 1 },
            { x: 14, y: 0, targetMap: 'oldale', targetX: 14, targetY: 20 },
            { x: 15, y: 0, targetMap: 'oldale', targetX: 15, targetY: 20 }
        ],
        npcs: [
            {
                id: 'r101_boy',
                name: 'Youngster Joey',
                sprite: 'youngster',
                x: 10,
                y: 16,
                direction: 'down',
                dialogue: [
                    'If your Pokémon get hurt, they\'ll faint! Make sure to carry Potions from the Poké Mart!'
                ]
            }
        ],
        encounters: [
            { species: 'Poochyena', minLevel: 2, maxLevel: 4, weight: 35 },
            { species: 'Zigzagoon', minLevel: 2, maxLevel: 4, weight: 35 },
            { species: 'Wurmple', minLevel: 2, maxLevel: 3, weight: 20 },
            { species: 'Taillow', minLevel: 3, maxLevel: 5, weight: 10 }
        ],
        items: [
            { id: 'item_r101_balls', x: 4, y: 19, item: 'poke_ball', amount: 5, picked: false }
        ]
    };
}

// =============================================================================
// 5. OLDALE TOWN (Pokemon Center, Poke Mart, Route 102 entrance, Wingull)
// =============================================================================
function buildOldaleTown() {
    const w = 26, h = 22;
    const tiles = createGrid(w, h, TILE_TYPES.GRASS);

    for (let x = 0; x < w; x++) {
        tiles[0][x] = TILE_TYPES.TREE_TOP;
        tiles[1][x] = TILE_TYPES.TREE_BOTTOM;
        if (x < 13 || x > 16) {
            tiles[h - 2][x] = TILE_TYPES.TREE_TOP;
            tiles[h - 1][x] = TILE_TYPES.TREE_BOTTOM;
        }
    }
    for (let y = 0; y < h; y++) {
        if (y < 9 || y > 13) {
            tiles[y][0] = TILE_TYPES.TREE_TOP;
            tiles[y][1] = TILE_TYPES.TREE_BOTTOM;
        }
        tiles[y][w - 2] = TILE_TYPES.TREE_TOP;
        tiles[y][w - 1] = TILE_TYPES.TREE_BOTTOM;
    }

    // Path
    fillRect(tiles, 14, 12, 2, 9, TILE_TYPES.PATH);
    fillRect(tiles, 0, 10, 20, 3, TILE_TYPES.PATH);
    fillRect(tiles, 7, 7, 2, 4, TILE_TYPES.PATH);
    fillRect(tiles, 17, 7, 2, 4, TILE_TYPES.PATH);

    // Pokemon Center (Red roof, Left)
    fillRect(tiles, 5, 3, 5, 2, TILE_TYPES.ROOF_RED);
    fillRect(tiles, 5, 5, 5, 2, TILE_TYPES.WALL);
    tiles[6][7] = TILE_TYPES.DOOR;

    // Poke Mart (Blue roof, Right)
    fillRect(tiles, 15, 3, 5, 2, TILE_TYPES.ROOF_BLUE);
    fillRect(tiles, 15, 5, 5, 2, TILE_TYPES.WALL);
    tiles[6][17] = TILE_TYPES.DOOR;

    // Small pond in corner
    fillRect(tiles, 21, 14, 3, 4, TILE_TYPES.WATER);

    return {
        id: 'oldale',
        name: 'Oldale Town',
        bgm: 'littleroot',
        width: w,
        height: h,
        tiles: tiles,
        warps: [
            { x: 14, y: 21, targetMap: 'route101', targetX: 14, targetY: 1 },
            { x: 15, y: 21, targetMap: 'route101', targetX: 15, targetY: 1 },
            { x: 0, y: 10, targetMap: 'route102', targetX: 30, targetY: 10 },
            { x: 0, y: 11, targetMap: 'route102', targetX: 30, targetY: 11 },
            { x: 7, y: 6, targetMap: 'pokemon_center', targetX: 5, targetY: 6 },
            { x: 17, y: 6, targetMap: 'poke_mart', targetX: 4, targetY: 6 }
        ],
        npcs: [
            {
                id: 'oldale_guide',
                name: 'Town Guide',
                sprite: 'youngster',
                x: 11,
                y: 11,
                direction: 'down',
                dialogue: [
                    'Welcome to Oldale Town! The red building is the Pokémon Center where Nurse Joy heals your team for free!',
                    'The blue building is the Poké Mart where you can purchase Poké Balls and healing Potions!'
                ]
            },
            {
                id: 'oldale_wingull',
                name: 'Wingull',
                sprite: 'wingull',
                species: 'Wingull',
                isPokemon: true,
                x: 20,
                y: 15,
                direction: 'down',
                dialogue: [
                    'Pii-hyoh! Wingull flapped its wings cheerfully by the water!',
                    '*Wingull let out a salty sea cry and dipped its beak happily.*'
                ]
            }
        ],
        encounters: [],
        items: [
            { id: 'item_oldale_potion', x: 2, y: 14, item: 'potion', amount: 2, picked: false }
        ]
    };
}

// =============================================================================
// 6. POKEMON CENTER INTERIOR (Common for all towns)
// =============================================================================
function buildPokemonCenter() {
    const w = 11, h = 8;
    const tiles = createGrid(w, h, TILE_TYPES.INDOOR_FLOOR);

    for (let x = 0; x < w; x++) {
        tiles[0][x] = TILE_TYPES.INDOOR_WALL;
        tiles[1][x] = TILE_TYPES.INDOOR_WALL;
    }
    for (let y = 0; y < h; y++) {
        tiles[y][0] = TILE_TYPES.INDOOR_WALL;
        tiles[y][w - 1] = TILE_TYPES.INDOOR_WALL;
    }

    tiles[1][8] = TILE_TYPES.PC_BOX;
    tiles[7][5] = TILE_TYPES.DOOR_MAT;
    fillRect(tiles, 3, 3, 5, 1, TILE_TYPES.WALL);

    return {
        id: 'pokemon_center',
        name: 'Pokémon Center',
        bgm: 'littleroot',
        width: w,
        height: h,
        tiles: tiles,
        warps: [
            { x: 5, y: 7, targetMap: 'oldale', targetX: 7, targetY: 7 }
        ],
        npcs: [
            {
                id: 'nurse_joy',
                name: 'Nurse Joy',
                sprite: 'nurse',
                x: 5,
                y: 2,
                direction: 'down',
                isNurseJoy: true,
                dialogue: [
                    'Hello! Welcome to the Pokémon Center!',
                    'We restore your tired Pokémon to full health!',
                    '*Healing your Pokémon...*',
                    'Thank you for waiting! We\'ve restored your Pokémon to full health! We hope to see you again!'
                ],
                healsParty: true
            }
        ],
        encounters: [],
        items: []
    };
}

// =============================================================================
// 7. POKE MART INTERIOR (Common for all marts)
// =============================================================================
function buildPokeMart() {
    const w = 9, h = 8;
    const tiles = createGrid(w, h, TILE_TYPES.INDOOR_FLOOR);

    for (let x = 0; x < w; x++) {
        tiles[0][x] = TILE_TYPES.INDOOR_WALL;
        tiles[1][x] = TILE_TYPES.INDOOR_WALL;
    }
    for (let y = 0; y < h; y++) {
        tiles[y][0] = TILE_TYPES.INDOOR_WALL;
        tiles[y][w - 1] = TILE_TYPES.INDOOR_WALL;
    }
    tiles[7][4] = TILE_TYPES.DOOR_MAT;
    tiles[3][2] = TILE_TYPES.WALL;
    tiles[3][3] = TILE_TYPES.WALL;

    return {
        id: 'poke_mart',
        name: 'Poké Mart',
        bgm: 'littleroot',
        width: w,
        height: h,
        tiles: tiles,
        warps: [
            { x: 4, y: 7, targetMap: 'oldale', targetX: 17, targetY: 7 }
        ],
        npcs: [
            {
                id: 'clerk',
                name: 'Mart Clerk',
                sprite: 'clerk',
                x: 2,
                y: 2,
                direction: 'down',
                isShopClerk: true,
                dialogue: [
                    'Welcome to the Poké Mart! How may I serve you today?'
                ]
            }
        ],
        encounters: [],
        items: []
    };
}

// =============================================================================
// 8. ROUTE 102 (Trainers Calvin & Rick, wild Ralts, Zigzagoon, Seedot)
// =============================================================================
function buildRoute102() {
    const w = 32, h = 22;
    const tiles = createGrid(w, h, TILE_TYPES.GRASS);

    for (let x = 0; x < w; x++) {
        tiles[0][x] = TILE_TYPES.TREE_TOP;
        tiles[1][x] = TILE_TYPES.TREE_BOTTOM;
        tiles[h - 2][x] = TILE_TYPES.TREE_TOP;
        tiles[h - 1][x] = TILE_TYPES.TREE_BOTTOM;
    }
    for (let y = 0; y < h; y++) {
        if (y < 9 || y > 13) {
            tiles[y][0] = TILE_TYPES.TREE_TOP;
            tiles[y][1] = TILE_TYPES.TREE_BOTTOM;
            tiles[y][w - 2] = TILE_TYPES.TREE_TOP;
            tiles[y][w - 1] = TILE_TYPES.TREE_BOTTOM;
        }
    }

    fillRect(tiles, 0, 10, w, 3, TILE_TYPES.PATH);
    fillRect(tiles, 14, 2, 7, 5, TILE_TYPES.WATER);
    fillRect(tiles, 4, 3, 8, 6, TILE_TYPES.TALL_GRASS);
    fillRect(tiles, 5, 14, 10, 5, TILE_TYPES.TALL_GRASS);
    fillRect(tiles, 18, 14, 10, 5, TILE_TYPES.TALL_GRASS);

    return {
        id: 'route102',
        name: 'Route 102',
        bgm: 'route101',
        width: w,
        height: h,
        tiles: tiles,
        warps: [
            { x: 31, y: 10, targetMap: 'oldale', targetX: 1, targetY: 10 },
            { x: 31, y: 11, targetMap: 'oldale', targetX: 1, targetY: 11 },
            { x: 0, y: 10, targetMap: 'petalburg', targetX: 26, targetY: 11 },
            { x: 0, y: 11, targetMap: 'petalburg', targetX: 26, targetY: 12 }
        ],
        npcs: [
            {
                id: 'calvin',
                name: 'Youngster Calvin',
                sprite: 'youngster',
                x: 10,
                y: 8,
                direction: 'down',
                isTrainer: true,
                sightRange: 3,
                defeated: false,
                introText: 'I’ve been training with my Pokémon! Let\'s battle!',
                defeatText: 'Argh! You’re way stronger than you look!',
                rewardMoney: 120,
                party: [
                    { species: 'Poochyena', level: 5 },
                    { species: 'Zigzagoon', level: 6 }
                ]
            },
            {
                id: 'rick',
                name: 'Bug Catcher Rick',
                sprite: 'youngster',
                x: 22,
                y: 15,
                direction: 'up',
                isTrainer: true,
                sightRange: 3,
                defeated: false,
                introText: 'My bug Pokémon are super awesome! Check them out!',
                defeatText: 'My bugs got squashed!',
                rewardMoney: 96,
                party: [
                    { species: 'Wurmple', level: 6 },
                    { species: 'Silcoon', level: 7 }
                ]
            }
        ],
        encounters: [
            { species: 'Ralts', minLevel: 4, maxLevel: 6, weight: 15 },
            { species: 'Taillow', minLevel: 4, maxLevel: 6, weight: 30 },
            { species: 'Zigzagoon', minLevel: 4, maxLevel: 6, weight: 30 },
            { species: 'Poochyena', minLevel: 4, maxLevel: 5, weight: 25 }
        ],
        items: [
            { id: 'item_r102_potion', x: 28, y: 15, item: 'super_potion', amount: 2, picked: false }
        ]
    };
}

// =============================================================================
// 9. PETALBURG CITY & GYM (Norman, Slakoth NPC, West exit to Route 104)
// =============================================================================
function buildPetalburgCity() {
    const w = 28, h = 24;
    const tiles = createGrid(w, h, TILE_TYPES.GRASS);

    for (let x = 0; x < w; x++) {
        if (x < 11 || x > 15) {
            tiles[0][x] = TILE_TYPES.TREE_TOP;
            tiles[1][x] = TILE_TYPES.TREE_BOTTOM;
        }
        tiles[h - 2][x] = TILE_TYPES.TREE_TOP;
        tiles[h - 1][x] = TILE_TYPES.TREE_BOTTOM;
    }
    for (let y = 0; y < h; y++) {
        // Openings at East and West
        if (y < 10 || y > 13) {
            tiles[y][0] = TILE_TYPES.TREE_TOP;
            tiles[y][1] = TILE_TYPES.TREE_BOTTOM;
            tiles[y][w - 2] = TILE_TYPES.TREE_TOP;
            tiles[y][w - 1] = TILE_TYPES.TREE_BOTTOM;
        }
    }

    // Paths
    fillRect(tiles, 0, 11, w, 2, TILE_TYPES.PATH);
    fillRect(tiles, 12, 1, 3, 11, TILE_TYPES.PATH);
    fillRect(tiles, 6, 6, 2, 6, TILE_TYPES.PATH);

    // Petalburg Gym (Center top)
    fillRect(tiles, 10, 4, 7, 2, TILE_TYPES.ROOF_RED);
    fillRect(tiles, 10, 6, 7, 2, TILE_TYPES.WALL);
    tiles[7][13] = TILE_TYPES.DOOR;

    // Pokemon Center (Left)
    fillRect(tiles, 4, 4, 5, 2, TILE_TYPES.ROOF_RED);
    fillRect(tiles, 4, 6, 5, 2, TILE_TYPES.WALL);
    tiles[7][6] = TILE_TYPES.DOOR;

    // Large decorative lake
    fillRect(tiles, 18, 14, 7, 6, TILE_TYPES.WATER);

    return {
        id: 'petalburg',
        name: 'Petalburg City',
        bgm: 'littleroot',
        width: w,
        height: h,
        tiles: tiles,
        warps: [
            // East exit to Route 102
            { x: 27, y: 11, targetMap: 'route102', targetX: 1, targetY: 10 },
            { x: 27, y: 12, targetMap: 'route102', targetX: 1, targetY: 11 },
            // West exit to Route 104 South
            { x: 0, y: 11, targetMap: 'route104_south', targetX: 26, targetY: 5 },
            { x: 0, y: 12, targetMap: 'route104_south', targetX: 26, targetY: 6 },
            // North exit to Sky Pillar Shrine
            { x: 13, y: 0, targetMap: 'shrine', targetX: 10, targetY: 18 },
            { x: 14, y: 0, targetMap: 'shrine', targetX: 11, targetY: 18 },
            // Petalburg Gym Door
            { x: 13, y: 7, targetMap: 'gym', targetX: 5, targetY: 9 },
            // Poke Center
            { x: 6, y: 7, targetMap: 'pokemon_center', targetX: 5, targetY: 6 }
        ],
        npcs: [
            {
                id: 'pb_citizen',
                name: 'Petalburg Resident',
                sprite: 'youngster',
                x: 10,
                y: 14,
                direction: 'right',
                dialogue: [
                    'Petalburg City is home to Gym Leader Norman! Defeating him earns you the Balance Badge!',
                    'Head west down Route 104 to reach the beach, Mr. Briney\'s cottage, and Petalburg Woods!'
                ]
            },
            {
                id: 'petal_slakoth',
                name: 'Slakoth',
                sprite: 'slakoth',
                species: 'Slakoth',
                isPokemon: true,
                x: 16,
                y: 12,
                direction: 'down',
                dialogue: [
                    'Slaaaak... Slakoth is taking a blissful nap in the cool shade of the trees.',
                    '*Slakoth yawned peacefully and lazily gave your shoes a gentle pat.*'
                ]
            }
        ],
        encounters: [],
        items: [
            { id: 'item_petal_candy', x: 23, y: 16, item: 'rare_candy', amount: 1, picked: false }
        ]
    };
}

// =============================================================================
// 10. PETALBURG GYM INTERIOR (Leader Norman Boss Battle)
// =============================================================================
function buildGym() {
    const w = 11, h = 11;
    const tiles = createGrid(w, h, TILE_TYPES.INDOOR_FLOOR);

    for (let x = 0; x < w; x++) {
        tiles[0][x] = TILE_TYPES.INDOOR_WALL;
        tiles[1][x] = TILE_TYPES.INDOOR_WALL;
    }
    for (let y = 0; y < h; y++) {
        tiles[y][0] = TILE_TYPES.INDOOR_WALL;
        tiles[y][w - 1] = TILE_TYPES.INDOOR_WALL;
    }
    tiles[10][5] = TILE_TYPES.DOOR_MAT;

    return {
        id: 'gym',
        name: 'Petalburg Gym',
        bgm: 'trainer_battle',
        width: w,
        height: h,
        tiles: tiles,
        warps: [
            { x: 5, y: 10, targetMap: 'petalburg', targetX: 13, targetY: 8 }
        ],
        npcs: [
            {
                id: 'norman',
                name: 'Gym Leader Norman',
                sprite: 'norman',
                x: 5,
                y: 3,
                direction: 'down',
                isTrainer: true,
                isGymLeader: true,
                badge: 'balance',
                sightRange: 0,
                defeated: false,
                introText: 'Welcome to Petalburg Gym! I am Norman, the Gym Leader. Show me the strength of your bonds with your Pokémon!',
                defeatText: 'Truly remarkable! You have grown so much! I present to you the official Balance Badge and Master Ball!',
                rewardMoney: 3000,
                givesMasterBall: true,
                party: [
                    { species: 'Zigzagoon', level: 14 },
                    { species: 'Mightyena', level: 16 },
                    { species: 'Linoone', level: 18 }
                ]
            }
        ],
        encounters: [],
        items: []
    };
}

// =============================================================================
// 11. ROUTE 104 SOUTH (Beach, Mr. Briney Cottage & Boat, Peeko Wingull)
// =============================================================================
function buildRoute104South() {
    const w = 28, h = 26;
    const tiles = createGrid(w, h, TILE_TYPES.GRASS);

    // Trees on right and top borders except entrances
    for (let y = 0; y < h; y++) {
        if (y < 4 || y > 7) {
            tiles[y][w - 2] = TILE_TYPES.TREE_TOP;
            tiles[y][w - 1] = TILE_TYPES.TREE_BOTTOM;
        }
    }
    for (let x = 0; x < w; x++) {
        if (x < 7 || x > 10) {
            tiles[0][x] = TILE_TYPES.TREE_TOP;
            tiles[1][x] = TILE_TYPES.TREE_BOTTOM;
        }
    }

    // Sandy beach on the west and bottom
    fillRect(tiles, 0, 8, 14, 18, TILE_TYPES.SAND);
    fillRect(tiles, 0, 16, 12, 10, TILE_TYPES.WATER);

    // Dock / Pier
    fillRect(tiles, 6, 20, 4, 2, TILE_TYPES.WOOD_PLANK);

    // Pathway from Petalburg to Woods and Cottage
    fillRect(tiles, 14, 5, 14, 2, TILE_TYPES.PATH);
    fillRect(tiles, 8, 2, 2, 15, TILE_TYPES.PATH);

    // Tall grass patches
    fillRect(tiles, 15, 8, 6, 8, TILE_TYPES.TALL_GRASS);

    // Mr. Briney's Cottage (Southwest near beach)
    fillRect(tiles, 4, 11, 5, 2, TILE_TYPES.ROOF_BROWN);
    fillRect(tiles, 4, 13, 5, 2, TILE_TYPES.WALL);
    tiles[14][6] = TILE_TYPES.DOOR;

    return {
        id: 'route104_south',
        name: 'Route 104 (South)',
        bgm: 'route101',
        width: w,
        height: h,
        tiles: tiles,
        warps: [
            // East exit to Petalburg City
            { x: 27, y: 5, targetMap: 'petalburg', targetX: 1, targetY: 11 },
            { x: 27, y: 6, targetMap: 'petalburg', targetX: 1, targetY: 12 },
            // North exit to Petalburg Woods
            { x: 8, y: 0, targetMap: 'petalburg_woods', targetX: 12, targetY: 24 },
            { x: 9, y: 0, targetMap: 'petalburg_woods', targetX: 13, targetY: 24 }
        ],
        npcs: [
            {
                id: 'mr_briney',
                name: 'Mr. Briney',
                sprite: 'youngster',
                x: 7,
                y: 19,
                direction: 'down',
                dialogue: [
                    'Ahoy there, young trainer! I am Mr. Briney, and this is my beloved Wingull Peeko!',
                    'My boat is ready at the dock! If you need passage across the sea to Dewford Town or Slateport City, just hop on!'
                ],
                isSailor: true,
                boatOptions: ['dewford', 'slateport']
            },
            {
                id: 'peeko',
                name: 'Peeko',
                sprite: 'wingull',
                species: 'Wingull',
                isPokemon: true,
                x: 8,
                y: 19,
                direction: 'down',
                dialogue: [
                    'Piiih-piko! Peeko let out a joyful, melodic cry and flapped its wings playfully!',
                    '*Peeko rubbed its feathered cheek affectionately against you!*'
                ]
            }
        ],
        encounters: [
            { species: 'Wingull', minLevel: 4, maxLevel: 7, weight: 35 },
            { species: 'Marill', minLevel: 4, maxLevel: 7, weight: 30 },
            { species: 'Taillow', minLevel: 4, maxLevel: 6, weight: 20 },
            { species: 'Wurmple', minLevel: 3, maxLevel: 5, weight: 15 }
        ],
        items: [
            { id: 'item_r104_balls', x: 2, y: 10, item: 'great_ball', amount: 3, picked: false }
        ]
    };
}

// =============================================================================
// 12. PETALBURG WOODS (Team Aqua Grunt, Bug Catchers, Shroomish NPC)
// =============================================================================
function buildPetalburgWoods() {
    const w = 26, h = 26;
    const tiles = createGrid(w, h, TILE_TYPES.GRASS);
    addBorderTrees(tiles, w, h);

    // Openings at top and bottom
    tiles[0][12] = TILE_TYPES.PATH;
    tiles[0][13] = TILE_TYPES.PATH;
    tiles[1][12] = TILE_TYPES.PATH;
    tiles[1][13] = TILE_TYPES.PATH;
    tiles[h - 2][12] = TILE_TYPES.PATH;
    tiles[h - 2][13] = TILE_TYPES.PATH;
    tiles[h - 1][12] = TILE_TYPES.PATH;
    tiles[h - 1][13] = TILE_TYPES.PATH;

    // Winding forest paths
    fillRect(tiles, 12, 18, 2, 8, TILE_TYPES.PATH);
    fillRect(tiles, 5, 17, 9, 2, TILE_TYPES.PATH);
    fillRect(tiles, 5, 9, 2, 9, TILE_TYPES.PATH);
    fillRect(tiles, 5, 8, 14, 2, TILE_TYPES.PATH);
    fillRect(tiles, 18, 5, 2, 5, TILE_TYPES.PATH);
    fillRect(tiles, 12, 0, 2, 6, TILE_TYPES.PATH);

    // Thick patches of Tall Grass
    fillRect(tiles, 8, 19, 4, 4, TILE_TYPES.TALL_GRASS);
    fillRect(tiles, 15, 15, 6, 6, TILE_TYPES.TALL_GRASS);
    fillRect(tiles, 8, 11, 8, 5, TILE_TYPES.TALL_GRASS);
    fillRect(tiles, 3, 3, 8, 5, TILE_TYPES.TALL_GRASS);
    fillRect(tiles, 15, 2, 4, 5, TILE_TYPES.TALL_GRASS);

    return {
        id: 'petalburg_woods',
        name: 'Petalburg Woods',
        bgm: 'route101',
        width: w,
        height: h,
        tiles: tiles,
        warps: [
            // South exit to Route 104 South
            { x: 12, y: 25, targetMap: 'route104_south', targetX: 8, targetY: 1 },
            { x: 13, y: 25, targetMap: 'route104_south', targetX: 9, targetY: 1 },
            // North exit to Route 104 North
            { x: 12, y: 0, targetMap: 'route104_north', targetX: 12, targetY: 22 },
            { x: 13, y: 0, targetMap: 'route104_north', targetX: 13, targetY: 22 }
        ],
        npcs: [
            {
                id: 'aqua_grunt',
                name: 'Team Aqua Grunt',
                sprite: 'aqua',
                x: 10,
                y: 8,
                direction: 'down',
                isTrainer: true,
                sightRange: 2,
                defeated: false,
                introText: 'We of Team Aqua will expand the great seas! Hand over that Devon Goods or prepare to battle!',
                defeatText: 'Gaaah! Defeated by a kid?! This isn\'t the last of Team Aqua!',
                rewardMoney: 360,
                party: [
                    { species: 'Poochyena', level: 9 }
                ]
            },
            {
                id: 'bug_lyle',
                name: 'Bug Catcher Lyle',
                sprite: 'youngster',
                x: 17,
                y: 16,
                direction: 'left',
                isTrainer: true,
                sightRange: 3,
                defeated: false,
                introText: 'Deep in the woods, my Bug Pokémon grow super strong!',
                defeatText: 'My Bug Pokémon are wiped out!',
                rewardMoney: 112,
                party: [
                    { species: 'Wurmple', level: 7 },
                    { species: 'Silcoon', level: 8 }
                ]
            },
            {
                id: 'woods_shroomish',
                name: 'Shroomish',
                sprite: 'shroomish',
                species: 'Shroomish',
                isPokemon: true,
                x: 9,
                y: 13,
                direction: 'down',
                dialogue: [
                    'Shrooo-mish! Shroomish shook its mushroom cap excitedly!',
                    '*Shroomish sprinkled sparkling sweet spores around you. Your spirits feel lifted!*'
                ]
            }
        ],
        encounters: [
            { species: 'Shroomish', minLevel: 5, maxLevel: 7, weight: 30 },
            { species: 'Slakoth', minLevel: 5, maxLevel: 6, weight: 20 },
            { species: 'Wurmple', minLevel: 4, maxLevel: 6, weight: 25 },
            { species: 'Taillow', minLevel: 5, maxLevel: 7, weight: 25 }
        ],
        items: [
            { id: 'item_woods_candy', x: 21, y: 3, item: 'rare_candy', amount: 1, picked: false }
        ]
    };
}

// =============================================================================
// 13. ROUTE 104 NORTH (Flower Shop, Bridge, leads to Rustboro City)
// =============================================================================
function buildRoute104North() {
    const w = 26, h = 24;
    const tiles = createGrid(w, h, TILE_TYPES.GRASS);
    addBorderTrees(tiles, w, h);

    // Openings
    tiles[0][12] = TILE_TYPES.PATH;
    tiles[0][13] = TILE_TYPES.PATH;
    tiles[1][12] = TILE_TYPES.PATH;
    tiles[1][13] = TILE_TYPES.PATH;
    tiles[h - 2][12] = TILE_TYPES.PATH;
    tiles[h - 2][13] = TILE_TYPES.PATH;
    tiles[h - 1][12] = TILE_TYPES.PATH;
    tiles[h - 1][13] = TILE_TYPES.PATH;

    // Pathways
    fillRect(tiles, 12, 0, 2, h, TILE_TYPES.PATH);
    fillRect(tiles, 5, 8, 8, 2, TILE_TYPES.PATH);

    // Flower Shop (Pretty Petal)
    fillRect(tiles, 4, 3, 5, 2, TILE_TYPES.ROOF_PURPLE);
    fillRect(tiles, 4, 5, 5, 2, TILE_TYPES.WALL);
    tiles[6][6] = TILE_TYPES.DOOR;

    // Flower fields
    fillRect(tiles, 16, 5, 5, 4, TILE_TYPES.FLOWER);
    fillRect(tiles, 16, 14, 5, 5, TILE_TYPES.TALL_GRASS);

    return {
        id: 'route104_north',
        name: 'Route 104 (North)',
        bgm: 'route101',
        width: w,
        height: h,
        tiles: tiles,
        warps: [
            // South exit to Petalburg Woods
            { x: 12, y: 23, targetMap: 'petalburg_woods', targetX: 12, targetY: 1 },
            { x: 13, y: 23, targetMap: 'petalburg_woods', targetX: 13, targetY: 1 },
            // North exit to Rustboro City
            { x: 12, y: 0, targetMap: 'rustboro', targetX: 12, targetY: 22 },
            { x: 13, y: 0, targetMap: 'rustboro', targetX: 13, targetY: 22 }
        ],
        npcs: [
            {
                id: 'flower_girl',
                name: 'Florist Lily',
                sprite: 'youngster',
                x: 8,
                y: 8,
                direction: 'down',
                dialogue: [
                    'Welcome to the Pretty Petal flower shop! Beautiful berries and Pokémon grow together with love!',
                    'Rustboro City is straight to the north. Gym Leader Roxanne awaits challengers in the Stone Gym!'
                ]
            }
        ],
        encounters: [
            { species: 'Marill', minLevel: 6, maxLevel: 8, weight: 35 },
            { species: 'Wingull', minLevel: 6, maxLevel: 8, weight: 35 },
            { species: 'Taillow', minLevel: 6, maxLevel: 8, weight: 30 }
        ],
        items: [
            { id: 'item_r104n_potions', x: 20, y: 18, item: 'super_potion', amount: 3, picked: false }
        ]
    };
}

// =============================================================================
// 14. RUSTBORO CITY (Devon Corp, Roxanne's Gym, Pokémon Center, Poké Mart)
// =============================================================================
function buildRustboroCity() {
    const w = 28, h = 24;
    const tiles = createGrid(w, h, TILE_TYPES.GRASS);

    for (let x = 0; x < w; x++) {
        tiles[0][x] = TILE_TYPES.TREE_TOP;
        tiles[1][x] = TILE_TYPES.TREE_BOTTOM;
        if (x < 11 || x > 14) {
            tiles[h - 2][x] = TILE_TYPES.TREE_TOP;
            tiles[h - 1][x] = TILE_TYPES.TREE_BOTTOM;
        }
    }
    for (let y = 0; y < h; y++) {
        tiles[y][0] = TILE_TYPES.TREE_TOP;
        tiles[y][1] = TILE_TYPES.TREE_BOTTOM;
        if (y < 9 || y > 12) {
            tiles[y][w - 2] = TILE_TYPES.TREE_TOP;
            tiles[y][w - 1] = TILE_TYPES.TREE_BOTTOM;
        }
    }

    // Wide paved city roads
    fillRect(tiles, 12, 0, 3, h, TILE_TYPES.PATH);
    fillRect(tiles, 2, 10, w - 4, 3, TILE_TYPES.PATH);

    // Pokemon Center (Left Top)
    fillRect(tiles, 4, 3, 5, 2, TILE_TYPES.ROOF_RED);
    fillRect(tiles, 4, 5, 5, 2, TILE_TYPES.WALL);
    tiles[6][6] = TILE_TYPES.DOOR;

    // Poke Mart (Left Bottom)
    fillRect(tiles, 4, 15, 5, 2, TILE_TYPES.ROOF_BLUE);
    fillRect(tiles, 4, 17, 5, 2, TILE_TYPES.WALL);
    tiles[18][6] = TILE_TYPES.DOOR;

    // Devon Corporation HQ (Center Top)
    fillRect(tiles, 10, 3, 7, 2, TILE_TYPES.ROOF_GRAY);
    fillRect(tiles, 10, 5, 7, 2, TILE_TYPES.WALL);

    // Rustboro Gym (Right Top - Roxanne)
    fillRect(tiles, 19, 3, 6, 2, TILE_TYPES.ROOF_BROWN);
    fillRect(tiles, 19, 5, 6, 2, TILE_TYPES.WALL);
    tiles[6][22] = TILE_TYPES.DOOR;

    return {
        id: 'rustboro',
        name: 'Rustboro City',
        bgm: 'littleroot',
        width: w,
        height: h,
        tiles: tiles,
        warps: [
            // South exit to Route 104 North
            { x: 12, y: 23, targetMap: 'route104_north', targetX: 12, targetY: 1 },
            { x: 13, y: 23, targetMap: 'route104_north', targetX: 13, targetY: 1 },
            // East exit to Route 116
            { x: 27, y: 10, targetMap: 'route116', targetX: 1, targetY: 10 },
            { x: 27, y: 11, targetMap: 'route116', targetX: 1, targetY: 11 },
            // Rustboro Gym Door
            { x: 22, y: 6, targetMap: 'rustboro_gym', targetX: 5, targetY: 9 },
            // Poke Center Door
            { x: 6, y: 6, targetMap: 'pokemon_center', targetX: 5, targetY: 6 },
            // Poke Mart Door
            { x: 6, y: 18, targetMap: 'poke_mart', targetX: 4, targetY: 6 }
        ],
        npcs: [
            {
                id: 'devon_worker',
                name: 'Devon Researcher',
                sprite: 'youngster',
                x: 13,
                y: 8,
                direction: 'down',
                dialogue: [
                    'Devon Corporation develops cutting-edge technology for trainers all over Hoenn!',
                    'Gym Leader Roxanne is a graduate of our Pokémon Trainer School. Her Rock Pokémon are rock-solid!'
                ]
            }
        ],
        encounters: [],
        items: [
            { id: 'item_rustboro_ball', x: 22, y: 18, item: 'great_ball', amount: 3, picked: false }
        ]
    };
}

// =============================================================================
// 15. RUSTBORO GYM INTERIOR (Gym Leader Roxanne - Stone Badge)
// =============================================================================
function buildRustboroGym() {
    const w = 11, h = 11;
    const tiles = createGrid(w, h, TILE_TYPES.INDOOR_FLOOR);

    for (let x = 0; x < w; x++) {
        tiles[0][x] = TILE_TYPES.INDOOR_WALL;
        tiles[1][x] = TILE_TYPES.INDOOR_WALL;
    }
    for (let y = 0; y < h; y++) {
        tiles[y][0] = TILE_TYPES.INDOOR_WALL;
        tiles[y][w - 1] = TILE_TYPES.INDOOR_WALL;
    }
    tiles[10][5] = TILE_TYPES.DOOR_MAT;

    // Stone decorative pillars
    tiles[4][3] = TILE_TYPES.ROCK;
    tiles[4][7] = TILE_TYPES.ROCK;
    tiles[7][3] = TILE_TYPES.ROCK;
    tiles[7][7] = TILE_TYPES.ROCK;

    return {
        id: 'rustboro_gym',
        name: 'Rustboro Gym',
        bgm: 'trainer_battle',
        width: w,
        height: h,
        tiles: tiles,
        warps: [
            { x: 5, y: 10, targetMap: 'rustboro', targetX: 22, targetY: 7 }
        ],
        npcs: [
            {
                id: 'roxanne',
                name: 'Gym Leader Roxanne',
                sprite: 'roxanne',
                x: 5,
                y: 3,
                direction: 'down',
                isTrainer: true,
                isGymLeader: true,
                badge: 'stone',
                defeated: false,
                introText: 'I am Roxanne, the Rustboro Pokémon Gym Leader! I became a Gym Leader so that I might apply what I learned at the Pokémon Trainer\'s School in battle! Let us begin!',
                defeatText: 'So... I lost... It seems that I still have much more to learn! I proudly present you with the official Stone Badge!',
                rewardMoney: 1500,
                party: [
                    { species: 'Geodude', level: 12 },
                    { species: 'Geodude', level: 12 },
                    { species: 'Nosepass', level: 15 }
                ]
            }
        ],
        encounters: [],
        items: []
    };
}

// =============================================================================
// 16. ROUTE 116 (Rocky Valley to Rusturf Tunnel, Skitty NPC, Hiker Clark)
// =============================================================================
function buildRoute116() {
    const w = 30, h = 22;
    const tiles = createGrid(w, h, TILE_TYPES.GRASS);

    for (let x = 0; x < w; x++) {
        tiles[0][x] = TILE_TYPES.TREE_TOP;
        tiles[1][x] = TILE_TYPES.TREE_BOTTOM;
        tiles[h - 2][x] = TILE_TYPES.TREE_TOP;
        tiles[h - 1][x] = TILE_TYPES.TREE_BOTTOM;
    }
    for (let y = 0; y < h; y++) {
        if (y < 9 || y > 12) {
            tiles[y][0] = TILE_TYPES.TREE_TOP;
            tiles[y][1] = TILE_TYPES.TREE_BOTTOM;
        }
        tiles[y][w - 2] = TILE_TYPES.TREE_TOP;
        tiles[y][w - 1] = TILE_TYPES.TREE_BOTTOM;
    }

    // Canyon path
    fillRect(tiles, 0, 10, w - 2, 3, TILE_TYPES.PATH);

    // Rocks and boulders
    tiles[8][10] = TILE_TYPES.ROCK;
    tiles[14][10] = TILE_TYPES.ROCK;
    tiles[6][18] = TILE_TYPES.ROCK;

    // Tall grass patches
    fillRect(tiles, 4, 3, 10, 5, TILE_TYPES.TALL_GRASS);
    fillRect(tiles, 16, 14, 10, 5, TILE_TYPES.TALL_GRASS);

    return {
        id: 'route116',
        name: 'Route 116',
        bgm: 'route101',
        width: w,
        height: h,
        tiles: tiles,
        warps: [
            { x: 0, y: 10, targetMap: 'rustboro', targetX: 26, targetY: 10 },
            { x: 0, y: 11, targetMap: 'rustboro', targetX: 26, targetY: 11 }
        ],
        npcs: [
            {
                id: 'hiker_clark',
                name: 'Hiker Clark',
                sprite: 'youngster',
                x: 12,
                y: 8,
                direction: 'down',
                isTrainer: true,
                sightRange: 2,
                defeated: false,
                introText: 'Hiking in the mountains with rock Pokémon is the greatest! Battle time!',
                defeatText: 'My boulders got cracked!',
                rewardMoney: 320,
                party: [
                    { species: 'Geodude', level: 11 },
                    { species: 'Geodude', level: 12 }
                ]
            },
            {
                id: 'r116_skitty',
                name: 'Skitty',
                sprite: 'skitty',
                species: 'Skitty',
                isPokemon: true,
                x: 22,
                y: 9,
                direction: 'down',
                dialogue: [
                    'Nyaaa-nya! Skitty is running around in circles chasing its tail energetically!',
                    '*Skitty pounced toward you playfully and purred!*'
                ]
            }
        ],
        encounters: [
            { species: 'Skitty', minLevel: 7, maxLevel: 9, weight: 20 },
            { species: 'Taillow', minLevel: 7, maxLevel: 9, weight: 35 },
            { species: 'Zigzagoon', minLevel: 7, maxLevel: 9, weight: 25 },
            { species: 'Poochyena', minLevel: 7, maxLevel: 9, weight: 20 }
        ],
        items: [
            { id: 'item_r116_potion', x: 25, y: 16, item: 'super_potion', amount: 2, picked: false }
        ]
    };
}

// =============================================================================
// 17. DEWFORD TOWN (Island, Brawly's Gym, Makuhita NPC, Mr. Briney's Boat)
// =============================================================================
function buildDewfordTown() {
    const w = 28, h = 24;
    const tiles = createGrid(w, h, TILE_TYPES.SAND);

    // Ocean surrounding Dewford Island
    for (let x = 0; x < w; x++) {
        tiles[0][x] = TILE_TYPES.WATER;
        tiles[1][x] = TILE_TYPES.WATER;
        tiles[h - 2][x] = TILE_TYPES.WATER;
        tiles[h - 1][x] = TILE_TYPES.WATER;
    }
    for (let y = 0; y < h; y++) {
        tiles[y][0] = TILE_TYPES.WATER;
        tiles[y][1] = TILE_TYPES.WATER;
        tiles[y][w - 2] = TILE_TYPES.WATER;
        tiles[y][w - 1] = TILE_TYPES.WATER;
    }

    // Wooden pier / dock at south
    fillRect(tiles, 12, 18, 4, 4, TILE_TYPES.WOOD_PLANK);

    // Stone / sand paths
    fillRect(tiles, 6, 9, 16, 2, TILE_TYPES.PATH);
    fillRect(tiles, 13, 10, 2, 8, TILE_TYPES.PATH);

    // Brawly's Gym (Left)
    fillRect(tiles, 5, 4, 6, 2, TILE_TYPES.ROOF_BROWN);
    fillRect(tiles, 5, 6, 6, 2, TILE_TYPES.WALL);
    tiles[7][8] = TILE_TYPES.DOOR;

    // Pokemon Center (Right)
    fillRect(tiles, 16, 4, 5, 2, TILE_TYPES.ROOF_RED);
    fillRect(tiles, 16, 6, 5, 2, TILE_TYPES.WALL);
    tiles[7][18] = TILE_TYPES.DOOR;

    return {
        id: 'dewford',
        name: 'Dewford Town',
        bgm: 'littleroot',
        width: w,
        height: h,
        tiles: tiles,
        warps: [
            // Dewford Gym Door
            { x: 8, y: 7, targetMap: 'dewford_gym', targetX: 5, targetY: 9 },
            // Poke Center Door
            { x: 18, y: 7, targetMap: 'pokemon_center', targetX: 5, targetY: 6 }
        ],
        npcs: [
            {
                id: 'briney_dewford',
                name: 'Mr. Briney',
                sprite: 'youngster',
                x: 13,
                y: 19,
                direction: 'down',
                dialogue: [
                    'Ahoy! Welcome to Dewford Island! The waves are beautiful, aren\'t they?',
                    'When you\'re ready to depart, I can sail to Route 104 or head east to Slateport City!'
                ],
                isSailor: true,
                boatOptions: ['route104_south', 'slateport']
            },
            {
                id: 'dewford_makuhita',
                name: 'Makuhita',
                sprite: 'makuhita',
                species: 'Makuhita',
                isPokemon: true,
                x: 9,
                y: 12,
                direction: 'down',
                dialogue: [
                    'Hmph! Makuhita is practicing sumo thrusts rhythmically on the warm sandy shore!',
                    '*Makuhita nodded respectfully and showed off its sturdy stance!*'
                ]
            }
        ],
        encounters: [
            { species: 'Wingull', minLevel: 9, maxLevel: 12, weight: 50 },
            { species: 'Tentacool', minLevel: 9, maxLevel: 12, weight: 50 }
        ],
        items: [
            { id: 'item_dewford_candy', x: 22, y: 15, item: 'rare_candy', amount: 1, picked: false }
        ]
    };
}

// =============================================================================
// 18. DEWFORD GYM INTERIOR (Gym Leader Brawly - Knuckle Badge)
// =============================================================================
function buildDewfordGym() {
    const w = 11, h = 11;
    const tiles = createGrid(w, h, TILE_TYPES.INDOOR_FLOOR);

    for (let x = 0; x < w; x++) {
        tiles[0][x] = TILE_TYPES.INDOOR_WALL;
        tiles[1][x] = TILE_TYPES.INDOOR_WALL;
    }
    for (let y = 0; y < h; y++) {
        tiles[y][0] = TILE_TYPES.INDOOR_WALL;
        tiles[y][w - 1] = TILE_TYPES.INDOOR_WALL;
    }
    tiles[10][5] = TILE_TYPES.DOOR_MAT;

    // Gym workout mats
    fillRect(tiles, 3, 4, 5, 4, TILE_TYPES.GYM_FLOOR);

    return {
        id: 'dewford_gym',
        name: 'Dewford Gym',
        bgm: 'trainer_battle',
        width: w,
        height: h,
        tiles: tiles,
        warps: [
            { x: 5, y: 10, targetMap: 'dewford', targetX: 8, targetY: 8 }
        ],
        npcs: [
            {
                id: 'brawly',
                name: 'Gym Leader Brawly',
                sprite: 'brawly',
                x: 5,
                y: 3,
                direction: 'down',
                isTrainer: true,
                isGymLeader: true,
                badge: 'knuckle',
                defeated: false,
                introText: 'I’m Brawly, the Dewford Gym Leader! I’ve been churned in the rough waves of these parts, and I’ve grown tough in that pitch-black cave! Hit me with your best wave!',
                defeatText: 'Whoa, wow! You made a big splash! That was totally tubular! Here is the official Knuckle Badge!',
                rewardMoney: 1900,
                party: [
                    { species: 'Machop', level: 16 },
                    { species: 'Meditite', level: 16 },
                    { species: 'Makuhita', level: 19 }
                ]
            }
        ],
        encounters: [],
        items: []
    };
}

// =============================================================================
// 19. SLATEPORT CITY (Port, Oceanic Museum, Slateport Market, Marill NPC)
// =============================================================================
function buildSlateportCity() {
    const w = 30, h = 26;
    const tiles = createGrid(w, h, TILE_TYPES.GRASS);

    for (let x = 0; x < w; x++) {
        if (x < 12 || x > 16) {
            tiles[0][x] = TILE_TYPES.TREE_TOP;
            tiles[1][x] = TILE_TYPES.TREE_BOTTOM;
        }
        tiles[h - 2][x] = TILE_TYPES.WATER;
        tiles[h - 1][x] = TILE_TYPES.WATER;
    }
    for (let y = 0; y < h; y++) {
        tiles[y][0] = TILE_TYPES.TREE_TOP;
        tiles[y][1] = TILE_TYPES.TREE_BOTTOM;
        tiles[y][w - 2] = TILE_TYPES.WATER;
        tiles[y][w - 1] = TILE_TYPES.WATER;
    }

    // Sandy shore at the bottom
    fillRect(tiles, 2, 17, 24, 7, TILE_TYPES.SAND);

    // Harbor Pier
    fillRect(tiles, 5, 20, 6, 4, TILE_TYPES.WOOD_PLANK);

    // City main avenues
    fillRect(tiles, 13, 0, 3, 20, TILE_TYPES.PATH);
    fillRect(tiles, 2, 8, 24, 3, TILE_TYPES.PATH);
    fillRect(tiles, 2, 14, 24, 2, TILE_TYPES.PATH);

    // Pokemon Center (Left Top)
    fillRect(tiles, 4, 3, 5, 2, TILE_TYPES.ROOF_RED);
    fillRect(tiles, 4, 5, 5, 2, TILE_TYPES.WALL);
    tiles[6][6] = TILE_TYPES.DOOR;

    // Poke Mart (Right Top)
    fillRect(tiles, 19, 3, 5, 2, TILE_TYPES.ROOF_BLUE);
    fillRect(tiles, 19, 5, 5, 2, TILE_TYPES.WALL);
    tiles[6][21] = TILE_TYPES.DOOR;

    // Oceanic Museum (Center Left)
    fillRect(tiles, 4, 10, 7, 2, TILE_TYPES.ROOF_GRAY);
    fillRect(tiles, 4, 12, 7, 2, TILE_TYPES.WALL);

    return {
        id: 'slateport',
        name: 'Slateport City',
        bgm: 'littleroot',
        width: w,
        height: h,
        tiles: tiles,
        warps: [
            // North exit to Route 110 (Cycling Road)
            { x: 13, y: 0, targetMap: 'route110', targetX: 12, targetY: 28 },
            { x: 14, y: 0, targetMap: 'route110', targetX: 13, targetY: 28 },
            { x: 15, y: 0, targetMap: 'route110', targetX: 14, targetY: 28 },
            // Poke Center
            { x: 6, y: 6, targetMap: 'pokemon_center', targetX: 5, targetY: 6 },
            // Poke Mart
            { x: 21, y: 6, targetMap: 'poke_mart', targetX: 4, targetY: 6 }
        ],
        npcs: [
            {
                id: 'briney_slateport',
                name: 'Mr. Briney',
                sprite: 'youngster',
                x: 7,
                y: 21,
                direction: 'down',
                dialogue: [
                    'Ahoy! We arrived safely at the grand port of Slateport City!',
                    'My boat can ferry you to Dewford Town or back to Route 104 anytime!'
                ],
                isSailor: true,
                boatOptions: ['dewford', 'route104_south']
            },
            {
                id: 'slateport_marill',
                name: 'Marill',
                sprite: 'marill',
                species: 'Marill',
                isPokemon: true,
                x: 17,
                y: 11,
                direction: 'down',
                dialogue: [
                    'Rill-marill! Marill is happily bouncing on its springy round tail!',
                    '*Marill squirted a tiny harmless stream of cool fresh water playfully!*'
                ]
            },
            {
                id: 'slateport_trader',
                name: 'Market Trader',
                sprite: 'youngster',
                x: 20,
                y: 14,
                direction: 'left',
                dialogue: [
                    'Welcome to the open-air Slateport Market! North of here lies Route 110 and Cycling Road, leading all the way to Mauville City!'
                ]
            }
        ],
        encounters: [],
        items: [
            { id: 'item_slateport_candy', x: 24, y: 19, item: 'rare_candy', amount: 1, picked: false }
        ]
    };
}

// =============================================================================
// 20. ROUTE 110 & CYCLING ROAD (Electrike NPC, wild encounters, path to Mauville)
// =============================================================================
function buildRoute110() {
    const w = 26, h = 30;
    const tiles = createGrid(w, h, TILE_TYPES.GRASS);
    addBorderTrees(tiles, w, h);

    // Openings at top (Mauville) and bottom (Slateport)
    tiles[0][12] = TILE_TYPES.PATH;
    tiles[0][13] = TILE_TYPES.PATH;
    tiles[0][14] = TILE_TYPES.PATH;
    tiles[1][12] = TILE_TYPES.PATH;
    tiles[1][13] = TILE_TYPES.PATH;
    tiles[1][14] = TILE_TYPES.PATH;
    tiles[h - 2][12] = TILE_TYPES.PATH;
    tiles[h - 2][13] = TILE_TYPES.PATH;
    tiles[h - 2][14] = TILE_TYPES.PATH;
    tiles[h - 1][12] = TILE_TYPES.PATH;
    tiles[h - 1][13] = TILE_TYPES.PATH;
    tiles[h - 1][14] = TILE_TYPES.PATH;

    // Main seaside road
    fillRect(tiles, 12, 0, 3, h, TILE_TYPES.PATH);

    // Seaside water along east border
    fillRect(tiles, 20, 2, 4, 26, TILE_TYPES.WATER);

    // Tall grass patches
    fillRect(tiles, 4, 4, 6, 8, TILE_TYPES.TALL_GRASS);
    fillRect(tiles, 4, 16, 6, 8, TILE_TYPES.TALL_GRASS);

    return {
        id: 'route110',
        name: 'Route 110',
        bgm: 'route101',
        width: w,
        height: h,
        tiles: tiles,
        warps: [
            // South exit to Slateport City
            { x: 12, y: 29, targetMap: 'slateport', targetX: 13, targetY: 1 },
            { x: 13, y: 29, targetMap: 'slateport', targetX: 14, targetY: 1 },
            { x: 14, y: 29, targetMap: 'slateport', targetX: 15, targetY: 1 },
            // North exit to Mauville City
            { x: 12, y: 0, targetMap: 'mauville', targetX: 13, targetY: 22 },
            { x: 13, y: 0, targetMap: 'mauville', targetX: 14, targetY: 22 },
            { x: 14, y: 0, targetMap: 'mauville', targetX: 15, targetY: 22 }
        ],
        npcs: [
            {
                id: 'triathlete_alyssa',
                name: 'Triathlete Alyssa',
                sprite: 'youngster',
                x: 10,
                y: 14,
                direction: 'right',
                isTrainer: true,
                sightRange: 2,
                defeated: false,
                introText: 'Cycling down Route 110 with my Electric Pokémon is invigorating! Let\'s go!',
                defeatText: 'My wheels blew out!',
                rewardMoney: 480,
                party: [
                    { species: 'Electrike', level: 14 },
                    { species: 'Magnemite', level: 14 }
                ]
            },
            {
                id: 'r110_electrike',
                name: 'Electrike',
                sprite: 'electrike',
                species: 'Electrike',
                isPokemon: true,
                x: 7,
                y: 10,
                direction: 'down',
                dialogue: [
                    'Zzzt-kreee! Sparks of clean green electricity danced over Electrike\'s fur!',
                    '*Electrike bounded joyously around you, full of vibrant static energy!*'
                ]
            }
        ],
        encounters: [
            { species: 'Electrike', minLevel: 12, maxLevel: 14, weight: 35 },
            { species: 'Wingull', minLevel: 12, maxLevel: 14, weight: 25 },
            { species: 'Oddish', minLevel: 12, maxLevel: 14, weight: 20 },
            { species: 'Poochyena', minLevel: 12, maxLevel: 14, weight: 20 }
        ],
        items: [
            { id: 'item_r110_greatball', x: 5, y: 20, item: 'great_ball', amount: 3, picked: false }
        ]
    };
}

// =============================================================================
// 21. MAUVILLE CITY (Crossroads, Bike Shop, Wattson's Gym, Magnemite NPC)
// =============================================================================
function buildMauvilleCity() {
    const w = 28, h = 24;
    const tiles = createGrid(w, h, TILE_TYPES.GRASS);

    for (let x = 0; x < w; x++) {
        tiles[0][x] = TILE_TYPES.TREE_TOP;
        tiles[1][x] = TILE_TYPES.TREE_BOTTOM;
        if (x < 12 || x > 16) {
            tiles[h - 2][x] = TILE_TYPES.TREE_TOP;
            tiles[h - 1][x] = TILE_TYPES.TREE_BOTTOM;
        }
    }
    for (let y = 0; y < h; y++) {
        tiles[y][0] = TILE_TYPES.TREE_TOP;
        tiles[y][1] = TILE_TYPES.TREE_BOTTOM;
        tiles[y][w - 2] = TILE_TYPES.TREE_TOP;
        tiles[y][w - 1] = TILE_TYPES.TREE_BOTTOM;
    }

    // Wide paved crossroads
    fillRect(tiles, 13, 0, 3, h, TILE_TYPES.PATH);
    fillRect(tiles, 2, 10, w - 4, 3, TILE_TYPES.PATH);

    // Mauville Gym (Wattson - Center Top)
    fillRect(tiles, 10, 3, 7, 2, TILE_TYPES.ROOF_BLUE);
    fillRect(tiles, 10, 5, 7, 2, TILE_TYPES.WALL);
    tiles[6][13] = TILE_TYPES.DOOR;

    // Pokemon Center (Left Top)
    fillRect(tiles, 4, 3, 5, 2, TILE_TYPES.ROOF_RED);
    fillRect(tiles, 4, 5, 5, 2, TILE_TYPES.WALL);
    tiles[6][6] = TILE_TYPES.DOOR;

    // Poke Mart (Right Top)
    fillRect(tiles, 19, 3, 5, 2, TILE_TYPES.ROOF_BLUE);
    fillRect(tiles, 19, 5, 5, 2, TILE_TYPES.WALL);
    tiles[6][21] = TILE_TYPES.DOOR;

    // Rydel's Bike Shop (Left Bottom)
    fillRect(tiles, 4, 15, 6, 2, TILE_TYPES.ROOF_BROWN);
    fillRect(tiles, 4, 17, 6, 2, TILE_TYPES.WALL);

    return {
        id: 'mauville',
        name: 'Mauville City',
        bgm: 'littleroot',
        width: w,
        height: h,
        tiles: tiles,
        warps: [
            // South exit to Route 110
            { x: 13, y: 23, targetMap: 'route110', targetX: 13, targetY: 1 },
            { x: 14, y: 23, targetMap: 'route110', targetX: 14, targetY: 1 },
            { x: 15, y: 23, targetMap: 'route110', targetX: 15, targetY: 1 },
            // Mauville Gym Door
            { x: 13, y: 6, targetMap: 'mauville_gym', targetX: 5, targetY: 9 },
            // Poke Center Door
            { x: 6, y: 6, targetMap: 'pokemon_center', targetX: 5, targetY: 6 },
            // Poke Mart Door
            { x: 21, y: 6, targetMap: 'poke_mart', targetX: 4, targetY: 6 }
        ],
        npcs: [
            {
                id: 'rydel_bike',
                name: 'Rydel',
                sprite: 'youngster',
                x: 10,
                y: 17,
                direction: 'right',
                dialogue: [
                    'Welcome to Mauville City, the bright city of grand crossroads!',
                    'Gym Leader Wattson is waiting inside the Mauville Gym with his electric Pokémon! Defeat him to claim the Dynamo Badge!'
                ]
            },
            {
                id: 'mauville_magnemite',
                name: 'Magnemite',
                sprite: 'magnemite',
                species: 'Magnemite',
                isPokemon: true,
                x: 18,
                y: 12,
                direction: 'down',
                dialogue: [
                    'Bzzzzzt! Magnemite rotated its twin horseshoe magnets with a cheerful hum!',
                    '*Magnemite hovered affectionately near you, emitting pleasant warm vibrations.*'
                ]
            }
        ],
        encounters: [],
        items: [
            { id: 'item_mauville_candy', x: 23, y: 17, item: 'rare_candy', amount: 1, picked: false }
        ]
    };
}

// =============================================================================
// 22. MAUVILLE GYM INTERIOR (Gym Leader Wattson - Dynamo Badge)
// =============================================================================
function buildMauvilleGym() {
    const w = 11, h = 11;
    const tiles = createGrid(w, h, TILE_TYPES.INDOOR_FLOOR);

    for (let x = 0; x < w; x++) {
        tiles[0][x] = TILE_TYPES.INDOOR_WALL;
        tiles[1][x] = TILE_TYPES.INDOOR_WALL;
    }
    for (let y = 0; y < h; y++) {
        tiles[y][0] = TILE_TYPES.INDOOR_WALL;
        tiles[y][w - 1] = TILE_TYPES.INDOOR_WALL;
    }
    tiles[10][5] = TILE_TYPES.DOOR_MAT;

    // Electric gym floor pattern
    fillRect(tiles, 3, 4, 5, 4, TILE_TYPES.GYM_FLOOR);

    return {
        id: 'mauville_gym',
        name: 'Mauville Gym',
        bgm: 'trainer_battle',
        width: w,
        height: h,
        tiles: tiles,
        warps: [
            { x: 5, y: 10, targetMap: 'mauville', targetX: 13, targetY: 7 }
        ],
        npcs: [
            {
                id: 'wattson',
                name: 'Gym Leader Wattson',
                sprite: 'wattson',
                x: 5,
                y: 3,
                direction: 'down',
                isTrainer: true,
                isGymLeader: true,
                badge: 'dynamo',
                defeated: false,
                introText: 'Wahahaha! I am Wattson, the Gym Leader of Mauville! I’ve given up on my plans to convert Mauville into an underground city, but my electric Pokémon are buzzing with high voltage! Prepare yourself!',
                defeatText: 'Wahahaha! Fine, I concede! You’ve electrocuted my expectations! Here is the official Dynamo Badge and a Master Ball!',
                rewardMoney: 2500,
                givesMasterBall: true,
                party: [
                    { species: 'Voltorb', level: 20 },
                    { species: 'Electrike', level: 20 },
                    { species: 'Magneton', level: 22 },
                    { species: 'Manectric', level: 24 }
                ]
            }
        ],
        encounters: [],
        items: []
    };
}

// =============================================================================
// 23. ANCIENT SKY SHRINE (Rayquaza Legendary Boss Encounter)
// =============================================================================
function buildShrine() {
    const w = 22, h = 20;
    const tiles = createGrid(w, h, TILE_TYPES.GRASS);

    for (let x = 0; x < w; x++) {
        tiles[0][x] = TILE_TYPES.TREE_TOP;
        tiles[1][x] = TILE_TYPES.TREE_BOTTOM;
        if (x < 9 || x > 12) {
            tiles[h - 2][x] = TILE_TYPES.TREE_TOP;
            tiles[h - 1][x] = TILE_TYPES.TREE_BOTTOM;
        }
    }
    for (let y = 0; y < h; y++) {
        tiles[y][0] = TILE_TYPES.TREE_TOP;
        tiles[y][1] = TILE_TYPES.TREE_BOTTOM;
        tiles[y][w - 2] = TILE_TYPES.TREE_TOP;
        tiles[y][w - 1] = TILE_TYPES.TREE_BOTTOM;
    }

    // Sacred stone path to pedestal
    fillRect(tiles, 10, 5, 2, 14, TILE_TYPES.PATH);
    fillRect(tiles, 8, 4, 6, 3, TILE_TYPES.INDOOR_FLOOR);

    return {
        id: 'shrine',
        name: 'Sky Pillar Shrine',
        bgm: 'wild_battle',
        width: w,
        height: h,
        tiles: tiles,
        warps: [
            { x: 10, y: 19, targetMap: 'petalburg', targetX: 13, targetY: 1 },
            { x: 11, y: 19, targetMap: 'petalburg', targetX: 14, targetY: 1 }
        ],
        npcs: [
            {
                id: 'rayquaza_boss',
                name: 'Rayquaza',
                sprite: 'boss',
                species: 'Rayquaza',
                level: 50,
                x: 10,
                y: 4,
                direction: 'down',
                isBoss: true,
                defeated: false,
                dialogue: [
                    'KYYYRAAAAHHH! The ancient sky dragon Rayquaza descends with blazing thunder!'
                ]
            }
        ],
        encounters: [
            { species: 'Taillow', minLevel: 14, maxLevel: 18, weight: 30 },
            { species: 'Pikachu', minLevel: 15, maxLevel: 20, weight: 30 },
            { species: 'Ralts', minLevel: 14, maxLevel: 18, weight: 40 }
        ],
        items: []
    };
}

// Master map dictionary
const WORLD_MAPS = {
    'littleroot': buildLittlerootTown(),
    'player_house': buildPlayerHouse(),
    'birch_lab': buildBirchLab(),
    'route101': buildRoute101(),
    'oldale': buildOldaleTown(),
    'pokemon_center': buildPokemonCenter(),
    'poke_mart': buildPokeMart(),
    'route102': buildRoute102(),
    'petalburg': buildPetalburgCity(),
    'gym': buildGym(),
    'route104_south': buildRoute104South(),
    'petalburg_woods': buildPetalburgWoods(),
    'route104_north': buildRoute104North(),
    'rustboro': buildRustboroCity(),
    'rustboro_gym': buildRustboroGym(),
    'route116': buildRoute116(),
    'dewford': buildDewfordTown(),
    'dewford_gym': buildDewfordGym(),
    'slateport': buildSlateportCity(),
    'route110': buildRoute110(),
    'mauville': buildMauvilleCity(),
    'mauville_gym': buildMauvilleGym(),
    'shrine': buildShrine()
};

// --- FILE: js/battle.js ---
// =============================================================================
// Monster Emerald - Battle Engine (Turn System, Moves, HP, Catching, Level-Up)
// Authentic GBA Mechanics (Physical/Special, Type Effectiveness, Catch Formula)
// =============================================================================


// =============================================================================
// Monster Emerald - Battle Engine
// Authentic GBA Turn-Based Combat, Animations, Damage Formulas, EXP & Catching
// =============================================================================


const BATTLE_STATES = {
    INTRO: 'INTRO',
    MENU: 'MENU',
    FIGHT_MENU: 'FIGHT_MENU',
    BAG_MENU: 'BAG_MENU',
    SWITCH_MENU: 'SWITCH_MENU',
    ACTION_QUEUE: 'ACTION_QUEUE',
    ANIMATING_MOVE: 'ANIMATING_MOVE',
    ANIMATING_BALL: 'ANIMATING_BALL',
    LEVEL_UP: 'LEVEL_UP',
    MOVE_LEARN: 'MOVE_LEARN',
    VICTORY: 'VICTORY',
    DEFEAT: 'DEFEAT',
    ENDED: 'ENDED'
};

class Battle {
    constructor(game, options) {
        this.game = game;
        this.isTrainer = options.isTrainer || false;
        this.trainer = options.trainer || null;
        this.wildCreature = options.wildCreature || null;
        this.opponentParty = this.isTrainer ? options.trainer.party : [this.wildCreature];
        this.opponentActiveIdx = 0;

        this.player = game.player;
        this.playerActiveIdx = this.getFirstAblePokemonIndex();
        
        this.playerPokemon = this.player.party[this.playerActiveIdx];
        this.opponentPokemon = this.opponentParty[this.opponentActiveIdx];

        this.state = BATTLE_STATES.INTRO;
        this.selectedMenuIndex = 0;
        this.selectedMoveIndex = 0;
        this.selectedBagIndex = 0;
        this.selectedPartyIndex = 0;

        this.messageQueue = [];
        this.currentMessage = '';
        this.waitingForInput = false;

        // Visual animation states
        this.animTimer = 0;
        this.introProgress = 0;
        this.activeAttackAnim = null;
        this.activeBallAnim = null;
        this.screenShake = 0;
        this.playerFlash = 0;
        this.opponentFlash = 0;
        this.playerOffset = { x: 0, y: 0 };
        this.opponentOffset = { x: 0, y: 0 };

        // HP animation bars
        this.playerDisplayHp = this.playerPokemon.currentHp;
        this.opponentDisplayHp = this.opponentPokemon.currentHp;
        this.playerDisplayExp = this.playerPokemon.exp;

        // Flag for post-battle evolution, forced switch after faint, & caught guard
        this.evolveQueue = [];
        this.isForcedSwitch = false;
        this.caught = false;

        this.initBattle();
    }

    getOpponentMoveAction() {
        const oppMoves = (this.opponentPokemon.moves || []).filter(m => m.currentPp === undefined || m.currentPp > 0);
        const oppMove = oppMoves.length > 0
            ? oppMoves[Math.floor(Math.random() * oppMoves.length)]
            : { name: 'Tackle', currentPp: 35, maxPp: 35 };
        return {
            attacker: 'opponent',
            move: oppMove,
            moveData: MOVES[oppMove.name] || MOVES['Tackle']
        };
    }

    getFirstAblePokemonIndex() {
        for (let i = 0; i < this.player.party.length; i++) {
            if (this.player.party[i].currentHp > 0) return i;
        }
        return 0;
    }

    initBattle() {
        // Play appropriate battle music
        sound.playMusic(this.isTrainer ? 'trainer_battle' : 'wild_battle');

        if (this.isTrainer) {
            this.queueMessage(`${this.trainer.name} wants to battle!`);
            this.queueMessage(`${this.trainer.name} sent out ${this.opponentPokemon.species}!`);
        } else {
            this.queueMessage(`Wild ${this.opponentPokemon.species} appeared!`);
        }

        this.queueMessage(`Go! ${this.playerPokemon.nickname}!`);
        this.advanceMessage();
    }

    queueMessage(msg, callback = null) {
        this.messageQueue.push({ text: msg, callback });
    }

    advanceMessage() {
        // Never advance past an active attack or Poké Ball animation (prevents skipped damage/effects)
        if (this.activeAttackAnim || this.activeBallAnim) return;

        if (this.messageQueue.length > 0) {
            const item = this.messageQueue.shift();
            this.currentMessage = item.text;
            this.waitingForInput = true;
            sound.playConfirm();
            if (item.callback) item.callback();
        } else {
            this.currentMessage = '';
            this.waitingForInput = false;
            if (this.state === BATTLE_STATES.INTRO) {
                this.state = BATTLE_STATES.MENU;
            } else if (this.state === BATTLE_STATES.ACTION_QUEUE) {
                this.executeNextAction();
            } else if (this.state === BATTLE_STATES.VICTORY || this.state === BATTLE_STATES.DEFEAT || this.state === BATTLE_STATES.ENDED) {
                this.endBattle();
            }
        }
    }

    // =========================================================================
    // INPUT HANDLING
    // =========================================================================
    handleInput(key) {
        // Ignore inputs while move or Poké Ball animations are running
        if (this.activeAttackAnim || this.activeBallAnim) return;

        // If waiting for text box confirmation (A button / Enter / Space)
        if (this.waitingForInput) {
            if (key === 'Enter' || key === 'KeyZ' || key === 'Space' || key === 'KeyE') {
                this.advanceMessage();
            }
            return;
        }

        // Failsafe for INTRO state
        if (this.state === BATTLE_STATES.INTRO) {
            if (key === 'Enter' || key === 'KeyZ' || key === 'Space' || key === 'KeyE') {
                this.advanceMessage();
            }
            return;
        }

        // Main Battle Menu: [0: FIGHT, 1: BAG, 2: POKÉMON, 3: RUN]
        if (this.state === BATTLE_STATES.MENU) {
            if (key === 'ArrowUp' || key === 'KeyW') {
                if (this.selectedMenuIndex >= 2) this.selectedMenuIndex -= 2;
                sound.playSelect();
            } else if (key === 'ArrowDown' || key === 'KeyS') {
                if (this.selectedMenuIndex <= 1) this.selectedMenuIndex += 2;
                sound.playSelect();
            } else if (key === 'ArrowLeft' || key === 'KeyA') {
                if (this.selectedMenuIndex % 2 === 1) this.selectedMenuIndex -= 1;
                sound.playSelect();
            } else if (key === 'ArrowRight' || key === 'KeyD') {
                if (this.selectedMenuIndex % 2 === 0) this.selectedMenuIndex += 1;
                sound.playSelect();
            } else if (key === 'Enter' || key === 'KeyZ' || key === 'Space' || key === 'KeyE') {
                sound.playConfirm();
                if (this.selectedMenuIndex === 0) {
                    this.state = BATTLE_STATES.FIGHT_MENU;
                    this.selectedMoveIndex = 0;
                } else if (this.selectedMenuIndex === 1) {
                    this.state = BATTLE_STATES.BAG_MENU;
                    this.selectedBagIndex = 0;
                } else if (this.selectedMenuIndex === 2) {
                    this.state = BATTLE_STATES.SWITCH_MENU;
                    this.selectedPartyIndex = 0;
                } else if (this.selectedMenuIndex === 3) {
                    this.attemptRun();
                }
            }
            return;
        }

        // Fight Move Selection
        if (this.state === BATTLE_STATES.FIGHT_MENU) {
            const moves = this.playerPokemon.moves;
            if (key === 'KeyX' || key === 'Escape') {
                sound.playCancel();
                this.state = BATTLE_STATES.MENU;
                return;
            }
            if (key === 'ArrowUp' || key === 'KeyW') {
                if (this.selectedMoveIndex >= 2) this.selectedMoveIndex -= 2;
                sound.playSelect();
            } else if (key === 'ArrowDown' || key === 'KeyS') {
                if (this.selectedMoveIndex <= 1) this.selectedMoveIndex += 2;
                sound.playSelect();
            } else if (key === 'ArrowLeft' || key === 'KeyA') {
                if (this.selectedMoveIndex % 2 === 1) this.selectedMoveIndex -= 1;
                sound.playSelect();
            } else if (key === 'ArrowRight' || key === 'KeyD') {
                if (this.selectedMoveIndex % 2 === 0) this.selectedMoveIndex += 1;
                sound.playSelect();
            } else if (key === 'Digit1') {
                this.selectedMoveIndex = 0;
                sound.playSelect();
            } else if (key === 'Digit2') {
                this.selectedMoveIndex = 1;
                sound.playSelect();
            } else if (key === 'Digit3') {
                this.selectedMoveIndex = 2;
                sound.playSelect();
            } else if (key === 'Digit4') {
                this.selectedMoveIndex = 3;
                sound.playSelect();
            } else if (key === 'Enter' || key === 'KeyZ' || key === 'Space' || key === 'KeyE') {
                if (this.selectedMoveIndex >= moves.length) {
                    sound.playCancel();
                    this.queueMessage(`${this.playerPokemon.nickname} has no move in this slot! Level up to learn more.`);
                    this.advanceMessage();
                    return;
                }
                const moveInstance = moves[this.selectedMoveIndex];
                if (moveInstance.currentPp <= 0) {
                    sound.playCancel();
                    this.queueMessage("There's no PP left for this move!");
                    this.advanceMessage();
                    return;
                }
                sound.playConfirm();
                this.startTurnWithMove(moveInstance);
            }
            return;
        }

        // Bag Menu in Battle
        if (this.state === BATTLE_STATES.BAG_MENU) {
            const usableItems = Object.keys(this.player.inventory).filter(k => this.player.inventory[k] > 0);
            if (key === 'KeyX' || key === 'Escape') {
                sound.playCancel();
                this.state = BATTLE_STATES.MENU;
                return;
            }
            if (usableItems.length === 0) {
                if (key === 'Enter' || key === 'KeyZ') this.state = BATTLE_STATES.MENU;
                return;
            }
            if (key === 'ArrowUp' || key === 'KeyW') {
                this.selectedBagIndex = (this.selectedBagIndex - 1 + usableItems.length) % usableItems.length;
                sound.playSelect();
            } else if (key === 'ArrowDown' || key === 'KeyS') {
                this.selectedBagIndex = (this.selectedBagIndex + 1) % usableItems.length;
                sound.playSelect();
            } else if (key === 'Enter' || key === 'KeyZ' || key === 'Space' || key === 'KeyE') {
                const itemId = usableItems[this.selectedBagIndex];
                this.useItemInBattle(itemId);
            }
            return;
        }

        // Switch Pokemon Menu
        if (this.state === BATTLE_STATES.SWITCH_MENU) {
            const party = this.player.party;
            if (key === 'KeyX' || key === 'Escape') {
                if (this.isForcedSwitch) {
                    sound.playCancel();
                    return;
                }
                sound.playCancel();
                this.state = BATTLE_STATES.MENU;
                return;
            }
            // Number keys 1-6 for instant switch
            if (['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6'].includes(key)) {
                const targetIdx = parseInt(key.replace('Digit', ''), 10) - 1;
                if (targetIdx >= 0 && targetIdx < party.length) {
                    this.executePartySwitch(targetIdx);
                    return;
                }
            }
            if (key === 'ArrowUp' || key === 'KeyW') {
                if (this.selectedPartyIndex >= 2) this.selectedPartyIndex -= 2;
                sound.playSelect();
            } else if (key === 'ArrowDown' || key === 'KeyS') {
                if (this.selectedPartyIndex + 2 < party.length) this.selectedPartyIndex += 2;
                sound.playSelect();
            } else if (key === 'ArrowLeft' || key === 'KeyA') {
                if (this.selectedPartyIndex % 2 === 1) this.selectedPartyIndex -= 1;
                sound.playSelect();
            } else if (key === 'ArrowRight' || key === 'KeyD') {
                if (this.selectedPartyIndex % 2 === 0 && this.selectedPartyIndex + 1 < party.length) this.selectedPartyIndex += 1;
                sound.playSelect();
            } else if (key === 'Enter' || key === 'KeyZ' || key === 'Space' || key === 'KeyE') {
                this.executePartySwitch(this.selectedPartyIndex);
            }
            return;
        }

        // Defeat or Victory end screen
        if (this.state === BATTLE_STATES.VICTORY || this.state === BATTLE_STATES.DEFEAT || this.state === BATTLE_STATES.ENDED) {
            if (key === 'Enter' || key === 'KeyZ' || key === 'Space' || key === 'KeyE') {
                this.endBattle();
            }
        }
    }

    // Direct Mouse & Touch Click Handler for Battle Screen
    executePartySwitch(idx) {
        const party = this.player.party;
        if (idx < 0 || idx >= party.length) return;
        this.selectedPartyIndex = idx;
        const targetPkmn = party[idx];
        if (idx === this.playerActiveIdx) {
            sound.playCancel();
            this.queueMessage(`${this.playerPokemon.nickname} is already in battle!`);
            this.advanceMessage();
            return;
        }
        if (targetPkmn.currentHp <= 0) {
            sound.playCancel();
            this.queueMessage(`${targetPkmn.nickname} has no energy left to battle!`);
            this.advanceMessage();
            return;
        }
        this.switchPokemon(idx);
    }

    handleClick(x, y) {
        sound.ensureContext();

        // Ignore clicks while move or Poké Ball animations are running
        if (this.activeAttackAnim || this.activeBallAnim) return;

        // 1. If currently showing dialogue or waiting for input, any click advances!
        if (this.currentMessage || this.waitingForInput || this.state === BATTLE_STATES.INTRO) {
            this.advanceMessage();
            return;
        }

        // 2. Action Queue or Victory/Defeat screen: any click advances / ends battle!
        if (this.state === BATTLE_STATES.ACTION_QUEUE) {
            this.advanceMessage();
            return;
        }
        if (this.state === BATTLE_STATES.VICTORY || this.state === BATTLE_STATES.DEFEAT || this.state === BATTLE_STATES.ENDED) {
            this.endBattle();
            return;
        }

        // 3. Battle Main Menu (x >= 114, y >= 114)
        if (this.state === BATTLE_STATES.MENU) {
            if (y >= 115) {
                if (x >= 115 && x < 175 && y < 138) {
                    this.selectedMenuIndex = 0; // FIGHT
                    sound.playConfirm();
                    this.state = BATTLE_STATES.FIGHT_MENU;
                } else if (x >= 175 && y < 138) {
                    this.selectedMenuIndex = 1; // BAG
                    sound.playConfirm();
                    this.selectedBagIndex = 0;
                    this.state = BATTLE_STATES.BAG_MENU;
                } else if (x >= 115 && x < 175 && y >= 138) {
                    this.selectedMenuIndex = 2; // POKÉMON
                    sound.playConfirm();
                    this.selectedPartyIndex = 0;
                    this.state = BATTLE_STATES.SWITCH_MENU;
                } else if (x >= 175 && y >= 138) {
                    this.selectedMenuIndex = 3; // RUN
                    this.attemptRun();
                }
            }
            return;
        }

        // 4. Move Select Menu
        if (this.state === BATTLE_STATES.FIGHT_MENU) {
            const moves = this.playerPokemon.moves;
            if (y < 115) {
                sound.playCancel();
                this.state = BATTLE_STATES.MENU;
                return;
            }
            let clickedMoveIdx = -1;
            if (x >= 174) {
                // Clicked on right info/PP box -> use current selected move
                clickedMoveIdx = this.selectedMoveIndex;
            } else if (y < 137) {
                clickedMoveIdx = x < 88 ? 0 : 1;
            } else {
                clickedMoveIdx = x < 88 ? 2 : 3;
            }

            if (clickedMoveIdx >= moves.length) {
                this.selectedMoveIndex = clickedMoveIdx;
                sound.playCancel();
                this.queueMessage(`${this.playerPokemon.nickname} has no move in this slot! Level up to learn more.`);
                this.advanceMessage();
                return;
            }

            if (clickedMoveIdx >= 0 && clickedMoveIdx < moves.length) {
                this.selectedMoveIndex = clickedMoveIdx;
                const moveInstance = moves[clickedMoveIdx];
                if (moveInstance.currentPp <= 0) {
                    sound.playCancel();
                    this.queueMessage("There's no PP left for this move!");
                    this.advanceMessage();
                    return;
                }
                sound.playConfirm();
                this.startTurnWithMove(moveInstance);
            }
            return;
        }

        // 5. Bag Menu in Battle
        if (this.state === BATTLE_STATES.BAG_MENU) {
            if (y < 115) {
                sound.playCancel();
                this.state = BATTLE_STATES.MENU;
                return;
            }
            const usableItems = Object.keys(this.player.inventory).filter(k => this.player.inventory[k] > 0);
            if (usableItems.length === 0) {
                this.state = BATTLE_STATES.MENU;
                return;
            }
            if (this.selectedBagIndex >= usableItems.length) this.selectedBagIndex = 0;
            this.useItemInBattle(usableItems[this.selectedBagIndex]);
            return;
        }

        // 6. Switch Pokémon Menu Click Handling
        if (this.state === BATTLE_STATES.SWITCH_MENU) {
            // Cancel button in header (top right) or bottom footer (blocked on forced switch)
            if ((x >= 180 && y <= 22) || y >= 142) {
                if (this.isForcedSwitch) {
                    sound.playCancel();
                    return;
                }
                sound.playCancel();
                this.state = BATTLE_STATES.MENU;
                return;
            }
            const party = this.player.party;
            let clickedSlot = -1;
            // 2 Columns: Col 0 (x: 6-118), Col 1 (x: 122-236)
            // 3 Rows: Row 0 (y: 24-60), Row 1 (y: 63-99), Row 2 (y: 102-139)
            const col = (x >= 6 && x <= 118) ? 0 : (x >= 122 && x <= 236) ? 1 : -1;
            const row = (y >= 24 && y <= 60) ? 0 : (y >= 63 && y <= 99) ? 1 : (y >= 102 && y <= 139) ? 2 : -1;
            if (col !== -1 && row !== -1) {
                clickedSlot = row * 2 + col;
            }
            if (clickedSlot >= 0 && clickedSlot < party.length) {
                this.executePartySwitch(clickedSlot);
            } else if (clickedSlot >= party.length) {
                sound.playSelect();
            } else {
                // Clicked outside cards
                sound.playCancel();
                this.state = BATTLE_STATES.MENU;
            }
            return;
        }

        // Fallback: KeyZ
        this.handleInput('KeyZ');
    }

    // =========================================================================
    // TURN LOGIC & DAMAGE ENGINE
    // =========================================================================
    startTurnWithMove(playerMove) {
        this.state = BATTLE_STATES.ACTION_QUEUE;
        this.actionQueue = [];

        // Opponent picks a real move with PP from its moveset
        const opponentAction = this.getOpponentMoveAction();
        const oMoveData = opponentAction.moveData;

        // Determine priority & speed
        const pMoveData = MOVES[playerMove.name] || MOVES['Tackle'];

        const pPriority = pMoveData.priority || 0;
        const oPriority = oMoveData.priority || 0;

        const pSpeed = this.playerPokemon.stats.speed;
        const oSpeed = this.opponentPokemon.stats.speed;

        let playerFirst = true;
        if (pPriority > oPriority) {
            playerFirst = true;
        } else if (pPriority < oPriority) {
            playerFirst = false;
        } else {
            playerFirst = pSpeed >= oSpeed;
        }

        const playerAction = {
            attacker: 'player',
            move: playerMove,
            moveData: pMoveData
        };

        if (playerFirst) {
            this.actionQueue.push(playerAction);
            this.actionQueue.push(opponentAction);
        } else {
            this.actionQueue.push(opponentAction);
            this.actionQueue.push(playerAction);
        }

        this.executeNextAction();
    }

    executeNextAction() {
        if (this.caught || this.playerPokemon.currentHp <= 0 || this.opponentPokemon.currentHp <= 0) {
            return;
        }

        if (this.actionQueue.length === 0) {
            // End of turn status check
            this.endOfTurnCheck();
            return;
        }

        const action = this.actionQueue.shift();
        const isPlayer = action.attacker === 'player';
        const attacker = isPlayer ? this.playerPokemon : this.opponentPokemon;
        const defender = isPlayer ? this.opponentPokemon : this.playerPokemon;
        const moveData = action.moveData;
        const attackerName = isPlayer ? attacker.nickname : `Foe ${attacker.species}`;

        // Check PP
        if (action.move.currentPp !== undefined) {
            action.move.currentPp = Math.max(0, action.move.currentPp - 1);
        }

        // Status check: Sleep
        if (attacker.status === 'sleep') {
            attacker.sleepTurns--;
            if (attacker.sleepTurns <= 0) {
                attacker.status = null;
                this.queueMessage(`${attackerName} woke up!`);
            } else {
                this.queueMessage(`${attackerName} is fast asleep!`);
                this.advanceMessage();
                return;
            }
        }

        // Status check: Paralysis (25% chance cannot move)
        if (attacker.status === 'paralysis' && Math.random() < 0.25) {
            this.queueMessage(`${attackerName} is paralyzed! It can't move!`);
            this.advanceMessage();
            return;
        }

        this.queueMessage(`${attackerName} used ${moveData.name}!`, () => {
            // Keep message visible without allowing early click-skip during animation
            this.waitingForInput = false;
            this.triggerMoveAnimation(moveData.anim, isPlayer, () => {
                this.applyMoveEffect(moveData, attacker, defender, isPlayer);
            });
        });

        this.advanceMessage();
    }

    applyMoveEffect(moveData, attacker, defender, isPlayer) {
        if (!attacker.statStages) attacker.statStages = { attack: 0, defense: 0, spAtk: 0, spDef: 0, speed: 0 };
        if (!defender.statStages) defender.statStages = { attack: 0, defense: 0, spAtk: 0, spDef: 0, speed: 0 };
        const defenderSpec = SPECIES[defender.species] || { types: ['NORMAL'], baseExp: 60 };
        const attackerSpec = SPECIES[attacker.species] || { types: ['NORMAL'], baseExp: 60 };
        const attackerName = isPlayer ? attacker.nickname : `Foe ${attacker.species}`;
        const defName = isPlayer ? `Foe ${defender.species}` : defender.nickname;

        // Accuracy check (default 100)
        const acc = moveData.accuracy !== undefined ? moveData.accuracy : 100;
        if (acc < 100 && Math.random() * 100 >= acc) {
            this.queueMessage(`${attackerName}'s attack missed!`);
            this.advanceMessage();
            return;
        }

        // Status Moves
        if (moveData.category === 'status') {
            if (moveData.status) {
                // Elemental immunities for status moves
                if (moveData.type === TYPE.ELECTRIC && defenderSpec.types.includes(TYPE.GROUND)) {
                    this.queueMessage(`It doesn't affect ${defName}!`);
                } else if (moveData.name === 'Stun Spore' && defenderSpec.types.includes(TYPE.GRASS)) {
                    this.queueMessage(`It doesn't affect ${defName}!`);
                } else if (defender.status) {
                    this.queueMessage(`${defName} is already affected!`);
                } else {
                    defender.status = moveData.status;
                    if (moveData.status === 'sleep') defender.sleepTurns = Math.floor(Math.random() * 3) + 1;
                    this.queueMessage(`${defName} was inflicted with ${moveData.status}!`);
                }
            } else if (moveData.effect) {
                const stat = moveData.effect.stat;
                const stages = moveData.effect.stages;
                const target = moveData.effect.target === 'self' ? attacker : defender;
                const targetName = target === this.playerPokemon ? target.nickname : `Foe ${target.species}`;
                const prev = target.statStages[stat] || 0;
                const next = Math.max(-6, Math.min(6, prev + stages));

                if (next === prev) {
                    const limitStr = stages > 0 ? "won't go any higher!" : "won't go any lower!";
                    this.queueMessage(`${targetName}'s ${stat.toUpperCase()} ${limitStr}`);
                } else {
                    target.statStages[stat] = next;
                    const changeStr = stages > 1 ? 'rose sharply!' : stages > 0 ? 'rose!' : stages < -1 ? 'harshly fell!' : 'fell!';
                    this.queueMessage(`${targetName}'s ${stat.toUpperCase()} ${changeStr}`);
                }
            }
            this.advanceMessage();
            return;
        }

        // Damaging Moves - Type Immunity Check
        const effectiveness = getEffectiveness(moveData.type, defenderSpec.types);

        if (effectiveness === 0) {
            this.queueMessage(`It doesn't affect ${defName}!`);
            this.advanceMessage();
            return;
        }

        const isPhysical = moveData.category === 'physical';
        const atkStat = isPhysical ? attacker.stats.attack : attacker.stats.spAtk;
        const defStat = isPhysical ? defender.stats.defense : defender.stats.spDef;

        // Stage multipliers
        const atkStage = attacker.statStages[isPhysical ? 'attack' : 'spAtk'] || 0;
        const defStage = defender.statStages[isPhysical ? 'defense' : 'spDef'] || 0;
        const getStageMult = (s) => s >= 0 ? (2 + s) / 2 : 2 / (2 - s);

        const finalAtk = atkStat * getStageMult(atkStage);
        const finalDef = Math.max(1, defStat * getStageMult(defStage));

        const level = attacker.level;
        const power = moveData.power || 40;
        const stab = attackerSpec.types.includes(moveData.type) ? 1.5 : 1.0;

        const maxHits = moveData.hits || 1;
        let hitsLanded = 0;
        let totalDmgAll = 0;
        let anyCrit = false;

        for (let h = 0; h < maxHits; h++) {
            if (defender.currentHp <= 0) break;
            const baseDmg = Math.floor(Math.floor((Math.floor((2 * level) / 5 + 2) * power * finalAtk) / finalDef) / 50) + 2;
            const isCrit = Math.random() < 0.0625;
            if (isCrit) anyCrit = true;
            const critMult = isCrit ? 1.5 : 1.0;
            const randomMult = (Math.floor(Math.random() * 16) + 85) / 100;
            const hitDmg = Math.max(1, Math.floor(baseDmg * stab * effectiveness * critMult * randomMult));
            defender.currentHp = Math.max(0, defender.currentHp - hitDmg);
            totalDmgAll += hitDmg;
            hitsLanded++;
        }

        // Sound, Screen Shake & Flash
        if (effectiveness > 1.0) {
            sound.playHit(true);
            this.screenShake = 12;
        } else if (effectiveness < 1.0) {
            sound.playNotVeryEffectiveHit();
            this.screenShake = 4;
        } else {
            sound.playHit(false);
            this.screenShake = 6;
        }

        if (isPlayer) {
            this.opponentFlash = 10;
            this.opponentOffset.x = 5;
        } else {
            this.playerFlash = 10;
            this.playerOffset.x = -5;
        }

        // Combat feedback messages
        if (anyCrit) this.queueMessage('A critical hit!');
        if (effectiveness > 1.0) this.queueMessage("It's super effective!");
        if (effectiveness < 1.0) this.queueMessage("It's not very effective...");
        if (maxHits > 1) this.queueMessage(`Hit ${hitsLanded} time(s)!`);

        // HP Drain move (Absorb, Mega Drain, Giga Drain)
        if (moveData.drain && totalDmgAll > 0) {
            const drainHp = Math.max(1, Math.floor(totalDmgAll * moveData.drain));
            attacker.currentHp = Math.min(attacker.maxHp, attacker.currentHp + drainHp);
            this.queueMessage(`${attackerName} drained ${drainHp} HP!`);
        }

        // Secondary status effects (only if defender survived)
        if (defender.currentHp > 0 && !defender.status) {
            if (moveData.burnChance && Math.random() < moveData.burnChance && !defenderSpec.types.includes(TYPE.FIRE)) {
                defender.status = 'burn';
                this.queueMessage(`${defName} was burned!`);
            } else if (moveData.paralyzeChance && Math.random() < moveData.paralyzeChance && !defenderSpec.types.includes(TYPE.ELECTRIC)) {
                defender.status = 'paralysis';
                this.queueMessage(`${defName} is paralyzed!`);
            } else if (moveData.status === 'poison' && Math.random() < 0.3 && !defenderSpec.types.includes(TYPE.POISON) && !defenderSpec.types.includes(TYPE.STEEL)) {
                defender.status = 'poison';
                this.queueMessage(`${defName} was poisoned!`);
            }
        }

        // Check Fainting
        if (defender.currentHp <= 0) {
            this.handleFaint(defender, isPlayer);
        } else {
            this.advanceMessage();
        }
    }

    handleFaint(faintedPkmn, isOpponent) {
        // Clear pending actions so a fainted Pokémon (or freshly sent replacement) never executes a stale move!
        this.actionQueue = [];

        sound.playFaint();
        const name = isOpponent ? `Foe ${faintedPkmn.species}` : faintedPkmn.nickname;
        this.queueMessage(`${name} fainted!`);

        if (isOpponent) {
            // Opponent fainted -> Gain EXP
            const faintSpec = SPECIES[faintedPkmn.species] || { baseExp: 60 };
            const expGained = Math.floor((faintSpec.baseExp * faintedPkmn.level) / 7);
            this.queueMessage(`${this.playerPokemon.nickname} gained ${expGained} EXP. Points!`, () => {
                this.gainExp(expGained);
            });
        } else {
            // Player pokemon fainted -> Check for remaining party members
            const hasAble = this.player.party.some(p => p.currentHp > 0);
            if (!hasAble) {
                this.queueMessage(`${this.player.name} is out of usable Pokémon!`);
                this.queueMessage(`${this.player.name} blacked out!`, () => {
                    this.state = BATTLE_STATES.DEFEAT;
                });
            } else {
                this.queueMessage('Choose another Pokémon!', () => {
                    this.isForcedSwitch = true;
                    this.waitingForInput = false;
                    this.currentMessage = '';
                    this.selectedPartyIndex = this.getFirstAblePokemonIndex();
                    this.state = BATTLE_STATES.SWITCH_MENU;
                });
            }
        }
        this.advanceMessage();
    }

    gainExp(amount) {
        const pkmn = this.playerPokemon;
        pkmn.exp += amount;

        // Check Level Up
        if (pkmn.exp >= pkmn.nextExp) {
            pkmn.level++;
            sound.playLevelUp();
            updateCreatureStats(pkmn);
            this.queueMessage(`${pkmn.nickname} grew to Level ${pkmn.level}!`, () => {
                this.checkPostLevel(pkmn);
            });
        } else {
            this.checkOpponentNextPokemon();
        }
        this.advanceMessage();
    }

    checkPostLevel(pkmn) {
        const spec = SPECIES[pkmn.species];

        // Check unlearned moves up to current level
        const newMoves = spec.learnset.filter(m => m.level <= pkmn.level && !pkmn.moves.some(known => known.name === m.move));
        for (const nm of newMoves) {
            const mPp = (MOVES[nm.move] && MOVES[nm.move].pp) ? MOVES[nm.move].pp : 30;
            if (pkmn.moves.length < 4) {
                pkmn.moves.push({
                    name: nm.move,
                    currentPp: mPp,
                    maxPp: mPp
                });
                this.queueMessage(`${pkmn.nickname} learned ${nm.move}!`);
            } else {
                // If already 4 moves, replace oldest move
                const replaced = pkmn.moves.shift();
                pkmn.moves.push({
                    name: nm.move,
                    currentPp: mPp,
                    maxPp: mPp
                });
                this.queueMessage(`${pkmn.nickname} forgot ${replaced.name} and learned ${nm.move}!`);
            }
        }

        // Check Evolution criteria
        if (spec.evolution && pkmn.level >= spec.evolution.level) {
            if (!this.evolveQueue.includes(pkmn)) {
                this.evolveQueue.push(pkmn);
            }
        }

        this.checkOpponentNextPokemon();
    }

    checkOpponentNextPokemon() {
        if (this.isTrainer) {
            // Find next unfainted pokemon in trainer party
            const nextIdx = this.opponentParty.findIndex((p, idx) => idx > this.opponentActiveIdx && p.currentHp > 0);
            if (nextIdx !== -1) {
                this.opponentActiveIdx = nextIdx;
                this.opponentPokemon = this.opponentParty[this.opponentActiveIdx];
                this.opponentDisplayHp = this.opponentPokemon.currentHp;
                this.queueMessage(`${this.trainer.name} sent out ${this.opponentPokemon.species}!`);
                this.advanceMessage();
                return;
            }
        }

        // No more pokemon -> VICTORY!
        sound.playMusic('victory');
        if (this.isTrainer) {
            this.player.money += this.trainer.rewardMoney;
            this.trainer.defeated = true;
            this.queueMessage(`${this.player.name} defeated ${this.trainer.name}!`);
            this.queueMessage(`${this.player.name} received ₽${this.trainer.rewardMoney} for winning!`);
            if (this.trainer.badge) {
                if (!this.player.badges) this.player.badges = {};
                this.player.badges[this.trainer.badge] = true;
                const badgeUpper = this.trainer.badge.toUpperCase() + ' BADGE';
                this.queueMessage(`${this.trainer.name} awarded the official ${badgeUpper}!`);
            }
            if (this.trainer.givesMasterBall) {
                this.player.inventory['master_ball'] = (this.player.inventory['master_ball'] || 0) + 1;
                this.queueMessage(`Received a rare MASTER BALL!`);
            }
        } else {
            this.queueMessage(`Defeated wild ${this.opponentPokemon.species}!`);
        }

        this.queueMessage('Press Enter to continue...', () => {
            this.state = BATTLE_STATES.VICTORY;
        });
        this.advanceMessage();
    }

    endOfTurnCheck() {
        // Status damage checks
        const checkStatus = (pkmn, isPlayer) => {
            if (pkmn.status === 'poison' || pkmn.status === 'burn') {
                const dmg = Math.max(1, Math.floor(pkmn.maxHp / 8));
                pkmn.currentHp = Math.max(0, pkmn.currentHp - dmg);
                const name = isPlayer ? pkmn.nickname : `Foe ${pkmn.species}`;
                this.queueMessage(`${name} is hurt by its ${pkmn.status}!`);
                if (pkmn.currentHp <= 0) {
                    this.handleFaint(pkmn, !isPlayer);
                    return true;
                }
            }
            return false;
        };

        if (checkStatus(this.playerPokemon, true)) return;
        if (checkStatus(this.opponentPokemon, false)) return;

        this.state = BATTLE_STATES.MENU;
    }

    // =========================================================================
    // CATCHING MECHANICS & POKEBALL THROW
    // =========================================================================
    useItemInBattle(itemId) {
        if (this.activeBallAnim || this.activeAttackAnim || this.caught) return;
        if (!this.player.inventory[itemId] || this.player.inventory[itemId] <= 0) return;

        if (itemId.includes('ball')) {
            if (this.isTrainer) {
                this.queueMessage('The Trainer blocked the Ball! Don\'t be a thief!');
                this.advanceMessage();
                return;
            }

            // Clear any stale messages or pending actions before throwing the ball
            this.messageQueue = [];
            this.actionQueue = [];
            this.waitingForInput = false;

            const ballName = (ITEMS[itemId] && ITEMS[itemId].name) ? ITEMS[itemId].name : 'Poké Ball';
            this.currentMessage = `${this.player.name} threw a ${ballName}!`;

            // Consume ball safely
            this.player.inventory[itemId] = Math.max(0, this.player.inventory[itemId] - 1);
            this.state = BATTLE_STATES.ANIMATING_BALL;
            try { sound.playBallThrow(); } catch (e) {}

            this.triggerCatchSequence(itemId);
        } else if (itemId.includes('potion')) {
            const p = this.playerPokemon;
            const heal = itemId === 'super_potion' ? 50 : 20;
            p.currentHp = Math.min(p.maxHp, p.currentHp + heal);
            this.player.inventory[itemId]--;
            sound.playConfirm();
            this.queueMessage(`Restored ${heal} HP to ${p.nickname}!`);
            this.state = BATTLE_STATES.ACTION_QUEUE;
            this.actionQueue = [this.getOpponentMoveAction()];
            this.advanceMessage();
        } else if (itemId === 'revive') {
            const fainted = this.player.party.find(p => p.currentHp <= 0);
            if (fainted) {
                fainted.currentHp = Math.floor(fainted.maxHp / 2);
                this.player.inventory[itemId]--;
                sound.playConfirm();
                this.queueMessage(`Revived ${fainted.nickname}!`);
            } else {
                this.queueMessage('No fainted Pokémon to revive!');
            }
            this.advanceMessage();
        }
    }

    triggerCatchSequence(ballId) {
        const spec = SPECIES[this.opponentPokemon.species];
        const catchRate = spec ? spec.catchRate : 120;
        const maxHp = Math.max(1, this.opponentPokemon.maxHp);
        const curHp = Math.max(1, this.opponentPokemon.currentHp);

        let ballMult = 1.0;
        if (ballId === 'great_ball') ballMult = 1.5;
        if (ballId === 'ultra_ball') ballMult = 2.0;
        if (ballId === 'master_ball') ballMult = 255.0;

        let statusMult = 1.0;
        if (this.opponentPokemon.status === 'sleep') statusMult = 2.0;
        else if (this.opponentPokemon.status === 'paralysis' || this.opponentPokemon.status === 'poison') statusMult = 1.5;

        // Catch Value formula
        const a = Math.floor((((3 * maxHp - 2 * curHp) * catchRate * ballMult) / (3 * maxHp)) * statusMult);
        const catches = ballId === 'master_ball' || a >= 255 || Math.random() * 255 < a;

        // Determine realistic shake count (always 3 on catch, 0-3 on break free)
        let maxShakes = 3;
        if (!catches) {
            if (a >= 180) maxShakes = 3;
            else if (a >= 120) maxShakes = 2;
            else if (a >= 60) maxShakes = 1;
            else maxShakes = Math.floor(Math.random() * 2);
        }
        const endFrame = catches ? 120 : (45 + maxShakes * 25 + 15);

        // Start ball animation
        this.activeBallAnim = {
            ballId: ballId,
            frame: 0,
            x: 50,
            y: 120,
            targetX: 175,
            targetY: 45,
            shakes: 0,
            maxShakes: maxShakes,
            endFrame: endFrame,
            success: catches
        };
    }

    // =========================================================================
    // SWITCHING & RUNNING
    // =========================================================================
    switchPokemon(newIdx) {
        const prevPokemon = this.playerPokemon;
        const wasForced = this.isForcedSwitch;
        this.isForcedSwitch = false;
        this.playerActiveIdx = newIdx;
        this.playerPokemon = this.player.party[newIdx];
        this.playerDisplayHp = this.playerPokemon.currentHp;
        this.playerDisplayExp = this.playerPokemon.exp;

        sound.playConfirm();
        if (!wasForced) {
            this.queueMessage(`Come back, ${prevPokemon.nickname}!`);
        }
        this.queueMessage(`Go! ${this.playerPokemon.nickname}!`);

        if (wasForced) {
            // No free opponent attack when sending out a replacement after a faint
            this.state = BATTLE_STATES.ACTION_QUEUE;
            this.actionQueue = [];
            this.queueMessage(`What will ${this.playerPokemon.nickname} do?`, () => {
                this.waitingForInput = false;
                this.currentMessage = '';
                this.state = BATTLE_STATES.MENU;
            });
            this.advanceMessage();
            return;
        }

        // Voluntary switch gives opponent a turn with its real moveset
        this.state = BATTLE_STATES.ACTION_QUEUE;
        this.actionQueue = [this.getOpponentMoveAction()];
        this.advanceMessage();
    }

    attemptRun() {
        if (this.isTrainer) {
            sound.playCancel();
            this.queueMessage('No! There\'s no running from a Trainer battle!');
            this.advanceMessage();
            return;
        }

        // Wild run formula
        if (this.playerPokemon.stats.speed >= this.opponentPokemon.stats.speed || Math.random() < 0.6) {
            sound.playCancel();
            this.queueMessage('Got away safely!', () => {
                this.state = BATTLE_STATES.ENDED;
            });
            this.advanceMessage();
        } else {
            this.queueMessage('Can\'t escape!');
            this.state = BATTLE_STATES.ACTION_QUEUE;
            this.actionQueue = [this.getOpponentMoveAction()];
            this.advanceMessage();
        }
    }

    endBattle() {
        if (this.state === BATTLE_STATES.DEFEAT) {
            this.game.healEntireParty();
            this.game.transitionToMap('player_house', 4, 6);
        }
        // Return to overworld or evolution screen
        this.game.exitBattle(this.evolveQueue);
    }

    // =========================================================================
    // VISUAL ANIMATIONS & PARTICLES
    // =========================================================================
    triggerMoveAnimation(animType, isPlayer, onComplete) {
        this.activeAttackAnim = {
            type: animType,
            isPlayer: isPlayer,
            frame: 0,
            maxFrames: 24,
            onComplete: onComplete
        };
    }

    update() {
        this.animTimer++;

        // Failsafe: if in INTRO state and no message is active, ensure we transition to MENU
        if (this.state === BATTLE_STATES.INTRO) {
            if (!this.waitingForInput && !this.currentMessage) {
                if (this.messageQueue.length > 0) {
                    this.advanceMessage();
                } else {
                    this.state = BATTLE_STATES.MENU;
                }
            }
        }

        // Smooth HP bar transitions
        if (this.playerDisplayHp < this.playerPokemon.currentHp) {
            this.playerDisplayHp = Math.min(this.playerPokemon.currentHp, this.playerDisplayHp + 1);
        } else if (this.playerDisplayHp > this.playerPokemon.currentHp) {
            this.playerDisplayHp = Math.max(this.playerPokemon.currentHp, this.playerDisplayHp - 1);
        }

        if (this.opponentDisplayHp < this.opponentPokemon.currentHp) {
            this.opponentDisplayHp = Math.min(this.opponentPokemon.currentHp, this.opponentDisplayHp + 1);
        } else if (this.opponentDisplayHp > this.opponentPokemon.currentHp) {
            this.opponentDisplayHp = Math.max(this.opponentPokemon.currentHp, this.opponentDisplayHp - 1);
        }

        if (this.screenShake > 0) this.screenShake--;
        if (this.playerFlash > 0) this.playerFlash--;
        if (this.opponentFlash > 0) this.opponentFlash--;

        // Smoothly decay lunge / recoil offsets
        this.playerOffset.x *= 0.78;
        this.playerOffset.y *= 0.78;
        this.opponentOffset.x *= 0.78;
        this.opponentOffset.y *= 0.78;
        if (Math.abs(this.playerOffset.x) < 0.2) this.playerOffset.x = 0;
        if (Math.abs(this.opponentOffset.x) < 0.2) this.opponentOffset.x = 0;

        // Attack animation tick with attacker lunge
        if (this.activeAttackAnim) {
            const anim = this.activeAttackAnim;
            anim.frame++;
            const lungePhase = anim.frame < 8 ? anim.frame / 8 : Math.max(0, 1 - (anim.frame - 8) / 8);
            if (anim.isPlayer) {
                this.playerOffset.x = lungePhase * 12;
                this.playerOffset.y = -lungePhase * 3;
            } else {
                this.opponentOffset.x = -lungePhase * 12;
                this.opponentOffset.y = lungePhase * 3;
            }
            if (anim.frame >= anim.maxFrames) {
                const cb = anim.onComplete;
                this.activeAttackAnim = null;
                this.playerOffset.x = 0; this.playerOffset.y = 0;
                this.opponentOffset.x = 0; this.opponentOffset.y = 0;
                if (cb) cb();
            }
        }

        // Ball throw / catch animation tick
        if (this.activeBallAnim) {
            const b = this.activeBallAnim;
            b.frame++;

            if (b.frame < 25) {
                // Arc trajectory
                const t = b.frame / 25;
                b.x = 50 + (b.targetX - 50) * t;
                b.y = 120 + (b.targetY - 120) * t - Math.sin(t * Math.PI) * 50;
            } else if (b.frame === 25) {
                sound.playBallBounce();
                b.x = b.targetX;
                b.y = b.targetY;
            } else if ((b.frame === 45 && b.maxShakes >= 1) || (b.frame === 70 && b.maxShakes >= 2) || (b.frame === 95 && b.maxShakes >= 3)) {
                // Wiggle shakes (up to b.maxShakes)
                b.shakes++;
                try { sound.playBallWiggle(); } catch (e) {}
            } else if (b.frame >= (b.endFrame || 120)) {
                const didCatch = Boolean(b.success);
                const shakesDone = b.shakes;
                const targetMon = this.opponentPokemon;

                // Clear animation & stale queues atomically before resolving outcome
                this.activeBallAnim = null;
                this.messageQueue = [];
                this.actionQueue = [];

                if (didCatch && !this.caught) {
                    this.caught = true;
                    try { sound.playBallClick(); } catch (e) {}
                    this.state = BATTLE_STATES.ACTION_QUEUE;
                    const caughtSpec = SPECIES[targetMon.species];
                    if (caughtSpec) {
                        this.player.pokedex[caughtSpec.name] = true;
                    }

                    const alreadyOwned = this.player.party.includes(targetMon) || this.player.pcBox.includes(targetMon);
                    if (!alreadyOwned) {
                        if (this.player.party.length < 6) {
                            this.player.party.push(targetMon);
                            this.queueMessage(`Gotcha! ${targetMon.species} was caught!`);
                            this.queueMessage(`${targetMon.species} was added to your party!`, () => {
                                this.state = BATTLE_STATES.VICTORY;
                            });
                        } else {
                            this.player.pcBox.push(targetMon);
                            this.queueMessage(`Gotcha! ${targetMon.species} was caught!`);
                            this.queueMessage(`Party full! ${targetMon.species} was sent to PC Box 1!`, () => {
                                this.state = BATTLE_STATES.VICTORY;
                            });
                        }
                    } else {
                        this.queueMessage(`Gotcha! ${targetMon.species} was caught!`, () => {
                            this.state = BATTLE_STATES.VICTORY;
                        });
                    }
                    try { this.game.saveGame(); } catch (e) {}
                    this.advanceMessage();
                } else if (!didCatch) {
                    // Failed catch: NEVER modify party, pcBox, or pokedex
                    try { sound.playCancel(); } catch (e) {}
                    const breakMsgs = [
                        `Oh no! The wild ${targetMon.species} broke free!`,
                        `Aww! It appeared to be caught!`,
                        `Aargh! Almost had it!`,
                        `Gah! It was so close, too!`
                    ];
                    const msg = breakMsgs[Math.min(shakesDone, 3)];
                    this.queueMessage(msg);
                    this.state = BATTLE_STATES.ACTION_QUEUE;
                    this.actionQueue = [this.getOpponentMoveAction()];
                    this.advanceMessage();
                }
            }
        }
    }

    // =========================================================================
    // RENDERING BATTLE SCREEN (240x160 GBA Canvas Native)
    // =========================================================================
    render(ctx) {
        ctx.save();

        if (this.screenShake > 0) {
            const rx = (Math.random() - 0.5) * this.screenShake;
            const ry = (Math.random() - 0.5) * this.screenShake;
            ctx.translate(rx, ry);
        }

        // 1. Battle Background (Lush Emerald Field)
        this.renderBackground(ctx);

        // 2. Creature Sprites
        this.renderCreatures(ctx);

        // 3. Attack FX Particles
        if (this.activeAttackAnim) {
            this.renderAttackFx(ctx, this.activeAttackAnim);
        }

        // 4. Poké Ball FX
        if (this.activeBallAnim) {
            this.renderBallFx(ctx, this.activeBallAnim);
        }

        // 5. Emerald Battle HUD (HP Gauges & Info)
        this.renderBattleHud(ctx);

        // 6. Action Menus / Switch Screen / Dialogue Box
        if (this.state === BATTLE_STATES.SWITCH_MENU) {
            this.renderSwitchMenu(ctx);
        } else {
            this.renderUiMenu(ctx);
        }

        ctx.restore();
    }

    renderBackground(ctx) {
        // Sky gradient
        const skyGrad = ctx.createLinearGradient(0, 0, 0, 90);
        skyGrad.addColorStop(0, '#78C8E8');
        skyGrad.addColorStop(1, '#B8E8F8');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, 240, 95);

        // Ground / Grass field
        ctx.fillStyle = '#60B848';
        ctx.fillRect(0, 95, 240, 65);

        // Opponent Pedestal Ellipse
        ctx.fillStyle = '#78D060';
        ctx.beginPath();
        ctx.ellipse(175, 68, 48, 16, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#489838';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Player Pedestal Ellipse
        ctx.fillStyle = '#78D060';
        ctx.beginPath();
        ctx.ellipse(65, 126, 56, 18, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#489838';
        ctx.stroke();
    }

    renderCreatures(ctx) {
        // Opponent Creature (Front Sprite - hidden once caught or inside ball)
        if (!this.caught && (!this.activeBallAnim || this.activeBallAnim.frame < 25)) {
            if (this.opponentPokemon.currentHp > 0) {
                const oppSprite = sprites.getCreatureSprite(this.opponentPokemon.species, false);
                ctx.save();
                if (this.opponentFlash > 0 && Math.floor(this.animTimer / 2) % 2 === 0) {
                    ctx.globalAlpha = 0.3;
                }
                ctx.drawImage(oppSprite, Math.round(143 + this.opponentOffset.x), Math.round(12 + this.opponentOffset.y));
                ctx.restore();
            }
        }

        // Player Creature (Back Sprite)
        if (this.playerPokemon.currentHp > 0) {
            const playerSprite = sprites.getCreatureSprite(this.playerPokemon.species, true);
            ctx.save();
            if (this.playerFlash > 0 && Math.floor(this.animTimer / 2) % 2 === 0) {
                ctx.globalAlpha = 0.3;
            }
            ctx.drawImage(playerSprite, Math.round(33 + this.playerOffset.x), Math.round(62 + this.playerOffset.y));
            ctx.restore();
        }
    }

    renderAttackFx(ctx, anim) {
        const targetX = anim.isPlayer ? 175 : 65;
        const targetY = anim.isPlayer ? 46 : 94;
        const srcX = anim.isPlayer ? 65 : 175;
        const srcY = anim.isPlayer ? 94 : 46;
        const f = anim.frame;
        const p = f / anim.maxFrames;

        ctx.save();
        if (anim.type === 'tackle' || anim.type === 'quick' || anim.type === 'normal' || anim.type === 'punch' || anim.type === 'kick') {
            // Impact burst & kinetic shockwave rings
            const r = 6 + p * 22;
            ctx.strokeStyle = anim.type === 'quick' ? '#F8F068' : anim.type === 'punch' || anim.type === 'kick' ? '#F8A040' : '#FFFFFF';
            ctx.lineWidth = 3 * (1 - p * 0.5);
            ctx.beginPath();
            ctx.arc(targetX, targetY, r, 0, Math.PI * 2);
            ctx.stroke();
            for (let i = 0; i < 6; i++) {
                const a = i * (Math.PI / 3) + p * 0.4;
                ctx.beginPath();
                ctx.moveTo(targetX + Math.cos(a) * (r - 4), targetY + Math.sin(a) * (r - 4));
                ctx.lineTo(targetX + Math.cos(a) * (r + 5), targetY + Math.sin(a) * (r + 5));
                ctx.stroke();
            }
        } else if (anim.type === 'scratch' || anim.type === 'slash') {
            // Triple claw slash blades
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 2.5;
            for (let i = -1; i <= 1; i++) {
                const ox = i * 7;
                ctx.beginPath();
                ctx.moveTo(targetX - 14 + ox, targetY - 14);
                ctx.lineTo(targetX - 14 + ox + p * 28, targetY - 14 + p * 28);
                ctx.stroke();
            }
        } else if (anim.type === 'bite') {
            // Snapping white jaws
            const gap = Math.abs(Math.sin(p * Math.PI)) * 12;
            ctx.fillStyle = '#FFFFFF';
            for (let i = -2; i <= 2; i++) {
                ctx.fillRect(targetX + i * 7 - 2, targetY - 16 + gap, 4, 8);
                ctx.fillRect(targetX + i * 7 - 2, targetY + 8 - gap, 4, 8);
            }
        } else if (anim.type === 'fire') {
            // Swirling firestream & embers
            for (let i = 0; i < 8; i++) {
                const angle = (f * 0.45) + (i * Math.PI / 4);
                const r = (f * 1.2) % 24;
                ctx.fillStyle = i % 2 === 0 ? '#F83810' : '#F8D828';
                ctx.beginPath();
                ctx.arc(targetX + Math.cos(angle) * r, targetY + Math.sin(angle) * r, 4.5 - (r / 12), 0, Math.PI * 2);
                ctx.fill();
            }
        } else if (anim.type === 'water') {
            // Water jet beam + splash droplets
            const bx = srcX + (targetX - srcX) * p;
            const by = srcY + (targetY - srcY) * p;
            ctx.fillStyle = '#40A8F8';
            ctx.beginPath();
            ctx.arc(bx, by, 6, 0, Math.PI * 2);
            ctx.fill();
            for (let i = 0; i < 8; i++) {
                const ox = Math.sin(f * 0.7 + i) * 18;
                const oy = ((f * 2 - i * 5) % 28) - 14;
                ctx.fillStyle = i % 2 === 0 ? '#40A0F8' : '#B0E8FF';
                ctx.beginPath();
                ctx.arc(targetX + ox, targetY + oy, 3, 0, Math.PI * 2);
                ctx.fill();
            }
        } else if (anim.type === 'electric') {
            // Bright jagged lightning bolt
            ctx.strokeStyle = '#FFF050';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(targetX - 10, targetY - 30);
            ctx.lineTo(targetX + 8, targetY - 12);
            ctx.lineTo(targetX - 6, targetY - 2);
            ctx.lineTo(targetX + 12, targetY + 14);
            ctx.stroke();
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 1;
            ctx.stroke();
        } else if (anim.type === 'grass') {
            // Swirling emerald leaves / absorb orbs
            for (let i = 0; i < 7; i++) {
                const ang = f * 0.35 + i * 0.9;
                const rad = 20 * (1 - p * 0.5);
                ctx.fillStyle = i % 2 === 0 ? '#40D050' : '#90F870';
                ctx.beginPath();
                ctx.ellipse(targetX + Math.cos(ang) * rad, targetY + Math.sin(ang) * rad, 5, 2.5, ang, 0, Math.PI * 2);
                ctx.fill();
            }
        } else if (anim.type === 'poison') {
            // Rising toxic purple bubbles
            for (let i = 0; i < 6; i++) {
                const ox = Math.sin(f * 0.4 + i * 1.3) * 14;
                const oy = 14 - ((f * 1.6 + i * 6) % 30);
                ctx.fillStyle = i % 2 === 0 ? '#A040C0' : '#E078F8';
                ctx.beginPath();
                ctx.arc(targetX + ox, targetY + oy, 3.5, 0, Math.PI * 2);
                ctx.fill();
            }
        } else if (anim.type === 'psychic') {
            // Expanding magenta psi rings
            for (let i = 0; i < 3; i++) {
                const r = ((f * 2 + i * 10) % 32);
                ctx.strokeStyle = i % 2 === 0 ? '#F858A8' : '#C878F8';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(targetX, targetY, r, 0, Math.PI * 2);
                ctx.stroke();
            }
        } else if (anim.type === 'rock' || anim.type === 'ground') {
            // Falling boulders / quake cracks
            for (let i = 0; i < 5; i++) {
                const rx = targetX - 18 + i * 9;
                const ry = targetY - 22 + p * 34 + (i % 2) * 5;
                ctx.fillStyle = anim.type === 'rock' ? '#988868' : '#C89848';
                ctx.strokeStyle = '#483828';
                ctx.lineWidth = 1;
                ctx.fillRect(rx - 4, ry - 4, 8, 8);
                ctx.strokeRect(rx - 4, ry - 4, 8, 8);
            }
        } else if (anim.type === 'wind') {
            // Sweeping air gust ribbons
            ctx.strokeStyle = '#E0F8FF';
            ctx.lineWidth = 2;
            for (let i = 0; i < 4; i++) {
                const wy = targetY - 12 + i * 8;
                const wx = targetX - 28 + p * 44;
                ctx.beginPath();
                ctx.moveTo(wx, wy);
                ctx.quadraticCurveTo(wx + 12, wy - 6, wx + 24, wy);
                ctx.stroke();
            }
        } else if (anim.type === 'status_up' || anim.type === 'status_down') {
            const tx = anim.type === 'status_up' ? srcX : targetX;
            const ty = anim.type === 'status_up' ? srcY : targetY;
            const color = anim.type === 'status_up' ? '#58F888' : '#F86858';
            ctx.fillStyle = color;
            for (let i = 0; i < 5; i++) {
                const ox = (i - 2) * 9;
                const oy = anim.type === 'status_up' ? 14 - p * 30 : -14 + p * 30;
                ctx.fillRect(tx + ox - 2, ty + oy - 2, 4, 8);
            }
        }
        ctx.restore();
    }

    renderBallFx(ctx, anim) {
        const ballSprite = sprites.getPokeballSprite(anim.ballId, 16);
        ctx.save();
        ctx.translate(anim.x, anim.y);

        if (anim.frame >= 45 && anim.shakes > 0) {
            // Wiggle tilt
            const shakeAngle = Math.sin(anim.frame * 0.5) * 0.35;
            ctx.rotate(shakeAngle);
        }

        ctx.drawImage(ballSprite, -8, -8);
        ctx.restore();
    }

    renderBattleHud(ctx) {
        // --- Opponent HP Box (Top Left: x=14, y=12, w=100, h=30) ---
        ctx.fillStyle = '#F8F8F8';
        ctx.fillRect(14, 12, 104, 30);
        ctx.strokeStyle = '#383838';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(14, 12, 104, 30);

        // Opponent Name & Level
        ctx.fillStyle = '#202020';
        ctx.font = 'bold 9px "Segoe UI", Arial, sans-serif';
        ctx.fillText(this.opponentPokemon.species, 18, 22);
        ctx.fillStyle = '#D86020';
        ctx.fillText(`Lv${this.opponentPokemon.level}`, 88, 22);

        // Opponent HP Bar
        this.drawHpBar(ctx, 36, 28, 76, 5, this.opponentDisplayHp, this.opponentPokemon.maxHp);
        this.drawStatusBadge(ctx, 18, 34, this.opponentPokemon.status);

        // --- Player HP Box (Bottom Right: x=122, y=75, w=110, h=38) ---
        ctx.fillStyle = '#F8F8F8';
        ctx.fillRect(122, 75, 110, 38);
        ctx.strokeStyle = '#383838';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(122, 75, 110, 38);

        // Player Name & Level
        ctx.fillStyle = '#202020';
        ctx.font = 'bold 9px "Segoe UI", Arial, sans-serif';
        ctx.fillText(this.playerPokemon.nickname, 126, 85);
        ctx.fillStyle = '#D86020';
        ctx.fillText(`Lv${this.playerPokemon.level}`, 196, 85);

        // Player HP Bar
        this.drawHpBar(ctx, 144, 91, 82, 5, this.playerDisplayHp, this.playerPokemon.maxHp);
        this.drawStatusBadge(ctx, 126, 97, this.playerPokemon.status);

        // Player HP Numbers (e.g. " 24/ 24")
        ctx.fillStyle = '#303030';
        ctx.font = 'bold 8px "Segoe UI", Arial, sans-serif';
        const hpText = `${Math.ceil(this.playerDisplayHp)}/${this.playerPokemon.maxHp}`;
        ctx.fillText(hpText, 180, 103);

        // EXP Bar (Cyan)
        const expRatio = Math.min(1.0, Math.max(0, (this.playerPokemon.exp - getExpForLevel(this.playerPokemon.level)) / (this.playerPokemon.nextExp - getExpForLevel(this.playerPokemon.level))));
        ctx.fillStyle = '#404040';
        ctx.fillRect(144, 107, 82, 2.5);
        ctx.fillStyle = '#38B0F8';
        ctx.fillRect(144, 107, Math.floor(82 * expRatio), 2.5);
    }

    drawStatusBadge(ctx, x, y, status) {
        if (!status) return;
        const map = {
            poison: { label: 'PSN', bg: '#A040A0' },
            burn: { label: 'BRN', bg: '#E86020' },
            paralysis: { label: 'PAR', bg: '#E8B810' },
            sleep: { label: 'SLP', bg: '#708090' }
        };
        const info = map[status];
        if (!info) return;
        ctx.fillStyle = info.bg;
        ctx.fillRect(x, y, 18, 7);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 5.5px "Segoe UI", Arial, sans-serif';
        ctx.fillText(info.label, x + 2.5, y + 5.5);
    }

    drawHpBar(ctx, x, y, w, h, cur, max) {
        ctx.fillStyle = '#404040';
        ctx.fillRect(x - 12, y, 10, h);
        ctx.fillStyle = '#F8A830';
        ctx.font = 'bold 7px "Segoe UI", Arial, sans-serif';
        ctx.fillText('HP', x - 11, Math.round(y + 4));

        // Bar background
        ctx.fillStyle = '#505050';
        ctx.fillRect(x, y, w, h);

        const ratio = Math.max(0, Math.min(1.0, cur / max));
        let barColor = '#48D858'; // Green
        if (ratio <= 0.2) barColor = '#E83020'; // Red
        else if (ratio <= 0.5) barColor = '#F8B020'; // Yellow

        ctx.fillStyle = barColor;
        ctx.fillRect(x, y, Math.floor(w * ratio), h);
    }

    renderSwitchMenu(ctx) {
        // Fullscreen Emerald party switch overlay (240x160)
        ctx.fillStyle = '#164030';
        ctx.fillRect(0, 0, 240, 160);

        // Header bar
        ctx.fillStyle = '#0a2216';
        ctx.fillRect(0, 0, 240, 20);
        ctx.strokeStyle = '#3ca568';
        ctx.lineWidth = 1;
        ctx.strokeRect(0, 0, 240, 20);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 8.5px "Segoe UI", Arial, sans-serif';
        ctx.fillText('CHOOSE A POKÉMON TO SWITCH IN:', 8, 13);

        // Cancel button in top right
        ctx.fillStyle = '#B03020';
        ctx.fillRect(184, 3, 52, 14);
        ctx.strokeStyle = '#FFFFFF';
        ctx.strokeRect(184, 3, 52, 14);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 7px "Segoe UI", Arial, sans-serif';
        ctx.fillText('✖ CANCEL', 189, 13);

        // 6 Slots in 2 columns of 3
        const party = this.player.party;
        for (let i = 0; i < 6; i++) {
            const col = i % 2;
            const row = Math.floor(i / 2);
            const x = 6 + col * 116;
            const y = 24 + row * 39;
            const w = 112;
            const h = 35;

            if (i < party.length) {
                const p = party[i];
                const isSelected = this.selectedPartyIndex === i;
                const isActive = i === this.playerActiveIdx;
                const isFainted = p.currentHp <= 0;

                // Card background
                ctx.fillStyle = isSelected ? '#FFF8C0' : (isActive ? '#D0F0D8' : (isFainted ? '#DCDCDC' : '#F4F9F6'));
                ctx.fillRect(x, y, w, h);
                ctx.strokeStyle = isSelected ? '#D82818' : (isActive ? '#28A048' : '#304850');
                ctx.lineWidth = isSelected ? 2 : 1;
                ctx.strokeRect(x, y, w, h);

                // Mini creature sprite
                const spr = sprites.getCreatureSprite(p.species, false);
                ctx.drawImage(spr, 0, 0, 64, 64, x + 2, y + 2, 30, 30);

                // Nickname & Level
                ctx.fillStyle = '#101010';
                ctx.font = 'bold 8px "Segoe UI", Arial, sans-serif';
                ctx.fillText(p.nickname, x + 34, y + 10);

                ctx.font = 'bold 7px "Segoe UI", Arial, sans-serif';
                ctx.fillStyle = '#404040';
                ctx.fillText(`Lv${p.level}`, x + 34, y + 19);

                // Small HP Bar
                ctx.fillStyle = '#404040';
                ctx.fillRect(x + 58, y + 15, 48, 4);
                const hpRatio = Math.max(0, p.currentHp / p.maxHp);
                ctx.fillStyle = hpRatio > 0.5 ? '#48D858' : hpRatio > 0.2 ? '#F8B020' : '#E83020';
                ctx.fillRect(x + 58, y + 15, Math.floor(48 * hpRatio), 4);

                // HP numbers
                ctx.font = 'bold 6.5px "Segoe UI", Arial, sans-serif';
                ctx.fillStyle = '#202020';
                ctx.fillText(`${p.currentHp}/${p.maxHp}`, x + 34, y + 29);

                // Status Badge
                let badgeText = '[READY]';
                let badgeColor = '#2060B0';
                if (isActive) {
                    badgeText = '[ACTIVE]';
                    badgeColor = '#188838';
                } else if (isFainted) {
                    badgeText = '[FAINT]';
                    badgeColor = '#C82018';
                }
                ctx.fillStyle = badgeColor;
                ctx.font = 'bold 6.5px "Segoe UI", Arial, sans-serif';
                ctx.fillText(badgeText, x + 76, y + 29);
            } else {
                // Empty party slot card
                ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
                ctx.fillRect(x, y, w, h);
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
                ctx.lineWidth = 1;
                ctx.strokeRect(x, y, w, h);

                ctx.fillStyle = '#609078';
                ctx.font = 'bold 7px "Segoe UI", Arial, sans-serif';
                ctx.fillText('- Empty Slot -', x + 32, y + 20);
            }
        }

        // Bottom instruction footer
        ctx.fillStyle = '#0a2216';
        ctx.fillRect(0, 143, 240, 17);
        ctx.strokeStyle = '#3ca568';
        ctx.lineWidth = 1;
        ctx.strokeRect(0, 143, 240, 17);

        ctx.fillStyle = '#A0E8C0';
        ctx.font = 'bold 7px "Segoe UI", Arial, sans-serif';
        ctx.fillText('Keys 1-6 or Click: Switch | Arrows: Choose | X/Esc: Back', 10, 154);
    }

    renderUiMenu(ctx) {
        // Emerald Bottom Dialogue / Action Frame (x=0, y=114, w=240, h=46)
        ctx.fillStyle = '#203848';
        ctx.fillRect(0, 114, 240, 46);
        ctx.strokeStyle = '#5098B0';
        ctx.lineWidth = 2;
        ctx.strokeRect(1, 115, 238, 44);

        ctx.fillStyle = '#F8F8F8';
        ctx.fillRect(4, 118, 232, 38);

        // Failsafe fallback: if in INTRO state and no message is active, advance or enter MENU
        if (this.state === BATTLE_STATES.INTRO && !this.currentMessage && !this.waitingForInput) {
            if (this.messageQueue.length > 0) {
                this.advanceMessage();
            } else {
                this.state = BATTLE_STATES.MENU;
            }
        }

        // If displaying a dialogue message (wrapped cleanly into up to 2 lines)
        if (this.currentMessage || this.waitingForInput || this.activeAttackAnim) {
            ctx.fillStyle = '#282828';
            ctx.font = 'bold 9px "Segoe UI", Arial, sans-serif';
            const words = (this.currentMessage || '').split(' ');
            let line1 = '';
            let line2 = '';
            for (const w of words) {
                if ((line1 + (line1 ? ' ' : '') + w).length <= 36) {
                    line1 += (line1 ? ' ' : '') + w;
                } else {
                    line2 += (line2 ? ' ' : '') + w;
                }
            }
            ctx.fillText(line1, 10, 132);
            if (line2) {
                ctx.fillText(line2, 10, 146);
            }
            if (this.waitingForInput && !this.activeAttackAnim && Math.floor(this.animTimer / 15) % 2 === 0) {
                // Red blinking triangle prompt
                ctx.fillStyle = '#D82818';
                ctx.beginPath();
                ctx.moveTo(226, 144);
                ctx.lineTo(232, 144);
                ctx.lineTo(229, 149);
                ctx.fill();
            }
            return;
        }

        // --- BATTLE MAIN MENU ---
        if (this.state === BATTLE_STATES.MENU) {
            ctx.fillStyle = '#282828';
            ctx.font = 'bold 9px "Segoe UI", Arial, sans-serif';
            ctx.fillText(`What will`, 12, 131);
            ctx.fillText(`${this.playerPokemon.nickname} do?`, 12, 144);

            // 2x2 Command Buttons Grid
            const options = ['FIGHT', 'BAG', 'POKÉMON', 'RUN'];
            const coords = [
                { x: 124, y: 128 },
                { x: 184, y: 128 },
                { x: 124, y: 144 },
                { x: 184, y: 144 }
            ];

            options.forEach((opt, idx) => {
                const pos = coords[idx];
                if (this.selectedMenuIndex === idx) {
                    ctx.fillStyle = '#D82818';
                    ctx.fillText('▶', pos.x - 8, pos.y);
                }
                ctx.fillStyle = '#202020';
                ctx.font = 'bold 9px "Segoe UI", Arial, sans-serif';
                ctx.fillText(opt, pos.x, pos.y);
            });
            return;
        }

        // --- FIGHT MOVE MENU ---
        if (this.state === BATTLE_STATES.FIGHT_MENU) {
            const moves = this.playerPokemon.moves;
            const coords = [
                { x: 16, y: 128 },
                { x: 96, y: 128 },
                { x: 16, y: 144 },
                { x: 96, y: 144 }
            ];

            for (let idx = 0; idx < 4; idx++) {
                const pos = coords[idx];
                const isSelected = this.selectedMoveIndex === idx;
                if (isSelected) {
                    ctx.fillStyle = '#D82818';
                    ctx.fillText('▶', pos.x - 7, pos.y);
                }

                if (idx < moves.length) {
                    const m = moves[idx];
                    ctx.fillStyle = '#202020';
                    ctx.font = 'bold 8.5px "Segoe UI", Arial, sans-serif';
                    ctx.fillText(m.name, pos.x, pos.y);
                } else {
                    ctx.fillStyle = '#888888';
                    ctx.font = 'bold 8px "Segoe UI", Arial, sans-serif';
                    ctx.fillText('- - - - -', pos.x, pos.y);
                }
            }

            // PP and Type Info Box on the Right
            ctx.fillStyle = '#E8E8E8';
            ctx.fillRect(174, 118, 62, 38);
            ctx.strokeStyle = '#808080';
            ctx.strokeRect(174, 118, 62, 38);

            if (this.selectedMoveIndex < moves.length) {
                const selMove = moves[this.selectedMoveIndex];
                const mData = (typeof MOVES !== 'undefined' && MOVES[selMove.name]) ? MOVES[selMove.name] : { name: 'Tackle', type: 'NORMAL', pp: 35 };

                ctx.fillStyle = '#202020';
                ctx.font = 'bold 8px "Segoe UI", Arial, sans-serif';
                ctx.fillText(`PP ${selMove.currentPp}/${selMove.maxPp}`, 180, 131);

                // Type badge
                const typeColor = (typeof TYPE_COLORS !== 'undefined' && TYPE_COLORS[mData.type]) ? TYPE_COLORS[mData.type] : '#888888';
                ctx.fillStyle = typeColor;
                ctx.fillRect(180, 136, 50, 12);
                ctx.fillStyle = '#FFFFFF';
                ctx.font = 'bold 7px "Segoe UI", Arial, sans-serif';
                ctx.fillText(mData.type, 184, 145);
            } else {
                ctx.fillStyle = '#606060';
                ctx.font = 'bold 7.5px "Segoe UI", Arial, sans-serif';
                ctx.fillText('[EMPTY SLOT]', 178, 129);
                ctx.fillStyle = '#787878';
                ctx.font = '6.5px "Segoe UI", Arial, sans-serif';
                ctx.fillText('Level up to learn', 178, 139);
                ctx.fillText('moves in this slot!', 178, 147);
            }
            return;
        }

        // --- BAG MENU ---
        if (this.state === BATTLE_STATES.BAG_MENU) {
            ctx.fillStyle = '#202020';
            ctx.font = 'bold 8.5px "Segoe UI", Arial, sans-serif';
            ctx.fillText('BAG ITEMS:', 12, 128);

            const usableItems = Object.keys(this.player.inventory).filter(k => this.player.inventory[k] > 0);
            if (usableItems.length === 0) {
                ctx.fillText('No usable items in bag!', 12, 142);
            } else {
                if (this.selectedBagIndex >= usableItems.length) this.selectedBagIndex = 0;
                const currentItem = usableItems[this.selectedBagIndex];
                const itmObj = (typeof ITEMS !== 'undefined' && ITEMS[currentItem]) ? ITEMS[currentItem] : null;
                const displayName = itmObj ? itmObj.name.toUpperCase() : currentItem.toUpperCase().replace('_', ' ');

                ctx.fillStyle = '#D82818';
                ctx.fillText('▶', 12, 142);
                ctx.fillStyle = '#202020';
                ctx.fillText(`${displayName} x${this.player.inventory[currentItem]}`, 22, 142);
                ctx.font = 'bold 7px "Segoe UI", Arial, sans-serif';
                ctx.fillText('(Z/Click: Throw | ▲/▼: Choose | X: Back)', 92, 142);
            }
            return;
        }

        // --- SWITCH POKEMON MENU ---
        if (this.state === BATTLE_STATES.SWITCH_MENU) {
            ctx.fillStyle = '#202020';
            ctx.font = 'bold 8.5px "Segoe UI", Arial, sans-serif';
            ctx.fillText('CHOOSE A POKÉMON:', 12, 128);

            const p = this.player.party[this.selectedPartyIndex];
            ctx.fillStyle = '#D82818';
            ctx.fillText('▶', 12, 142);
            ctx.fillStyle = '#202020';
            ctx.fillText(`${p.nickname} (Lv${p.level}) HP: ${p.currentHp}/${p.maxHp}`, 22, 142);
            ctx.font = 'bold 7.5px "Segoe UI", Arial, sans-serif';
            ctx.fillText('(Press Z to switch, X to cancel)', 116, 128);
            return;
        }
    }
}

// --- FILE: js/evolution.js ---
// =============================================================================
// Monster Emerald - Evolution Scene Engine
// Authentic GBA glowing silhouette morphing, particle effects, B-cancel, fanfare
// =============================================================================


class EvolutionScene {
    constructor(game, creature, onComplete) {
        this.game = game;
        this.creature = creature;
        this.onComplete = onComplete;

        this.currentSpecies = creature.species;
        this.targetSpecies = SPECIES[creature.species].evolution.target;

        this.frame = 0;
        this.morphStage = 0; // 0: intro text, 1: morphing, 2: evolved triumph, 3: post dialogue
        this.cancelled = false;
        this.particles = [];

        this.init();
    }

    init() {
        sound.playMusic('evolution');
        this.message = `What? ${this.creature.nickname} is evolving!`;

        // Generate glowing circular particles
        for (let i = 0; i < 40; i++) {
            this.particles.push({
                x: 120 + (Math.random() - 0.5) * 60,
                y: 80 + (Math.random() - 0.5) * 60,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2,
                radius: Math.random() * 2.5 + 1,
                alpha: Math.random()
            });
        }
    }

    handleInput(key) {
        // Press B (KeyX or Escape) during morphing to cancel!
        if (this.morphStage === 1 && (key === 'KeyX' || key === 'Escape')) {
            this.cancelled = true;
            this.morphStage = 3;
            sound.stopMusic();
            sound.playCancel();
            this.message = `Huh? ${this.creature.nickname} stopped evolving!`;
            return;
        }

        // Advance to finish
        if (key === 'Enter' || key === 'KeyZ' || key === 'Space') {
            if (this.morphStage === 3) {
                sound.stopMusic();
                this.onComplete();
            }
        }
    }

    update() {
        this.frame++;

        // Particles update
        for (const p of this.particles) {
            p.x += p.vx;
            p.y += p.vy;
            p.alpha -= 0.015;
            if (p.alpha <= 0) {
                p.x = 120 + (Math.random() - 0.5) * 70;
                p.y = 80 + (Math.random() - 0.5) * 70;
                p.alpha = 1.0;
            }
        }

        if (this.morphStage === 0 && this.frame > 90) {
            this.morphStage = 1;
        }

        // Morphing animation for ~200 frames (approx 3.5 seconds)
        if (this.morphStage === 1) {
            if (this.frame > 300) {
                // Completed evolution!
                this.morphStage = 2;
                this.completeEvolution();
            }
        }
    }

    completeEvolution() {
        sound.playMusic('victory');
        const oldName = this.creature.nickname;
        this.creature.species = this.targetSpecies;
        if (this.creature.nickname === this.currentSpecies) {
            this.creature.nickname = this.targetSpecies;
        }

        updateCreatureStats(this.creature);
        this.message = `Congratulations! Your ${oldName} evolved into ${this.targetSpecies}!`;
        this.morphStage = 3;
    }

    render(ctx) {
        // Dark mystical backdrop
        ctx.fillStyle = '#081820';
        ctx.fillRect(0, 0, 240, 160);

        // Radiant pulsating rings
        const pulse = Math.sin(this.frame * 0.1) * 15;
        const grad = ctx.createRadialGradient(120, 75, 10, 120, 75, 60 + pulse);
        grad.addColorStop(0, '#58E8A8');
        grad.addColorStop(0.5, '#208858');
        grad.addColorStop(1, '#081820');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(120, 75, 65 + pulse, 0, Math.PI * 2);
        ctx.fill();

        // Particles
        for (const p of this.particles) {
            ctx.fillStyle = `rgba(240, 255, 200, ${p.alpha})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
        }

        // Creature Silhouette Morphing
        ctx.save();
        const baseSprite = sprites.getCreatureSprite(this.currentSpecies, false);
        const evolvedSprite = sprites.getCreatureSprite(this.targetSpecies, false);

        if (this.morphStage === 1) {
            // Rapid alternation between silhouettes
            const speed = Math.max(2, 12 - Math.floor((this.frame - 90) / 20));
            const showTarget = Math.floor(this.frame / speed) % 2 === 1;
            const spriteToDraw = showTarget ? evolvedSprite : baseSprite;

            // Glowing white silhouette
            ctx.drawImage(spriteToDraw, 88, 43);
            ctx.globalCompositeOperation = 'source-atop';
            ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
            ctx.fillRect(88, 43, 64, 64);
        } else if (this.morphStage >= 2) {
            // Evolved full-color sprite
            ctx.drawImage(evolvedSprite, 88, 43);
        } else {
            // Base form
            ctx.drawImage(baseSprite, 88, 43);
        }
        ctx.restore();

        // Dialogue Box at bottom
        ctx.fillStyle = '#203848';
        ctx.fillRect(0, 120, 240, 40);
        ctx.strokeStyle = '#5098B0';
        ctx.lineWidth = 2;
        ctx.strokeRect(1, 121, 238, 38);

        ctx.fillStyle = '#F8F8F8';
        ctx.fillRect(4, 124, 232, 32);

        ctx.fillStyle = '#202020';
        ctx.font = 'bold 8.5px "Segoe UI", Arial, sans-serif';
        ctx.fillText(this.message, 10, 142);

        if (this.morphStage === 1) {
            ctx.font = 'bold 7px "Segoe UI", Arial, sans-serif';
            ctx.fillStyle = '#888888';
            ctx.fillText('(Press X to Cancel)', 150, 150);
        }
    }
}

// --- FILE: js/menu.js ---
// =============================================================================
// Monster Emerald - UI Menus (Start Menu, Pokédex, Party Screen, Bag, Trainer Card, Shop, PC Box)
// Authentic GBA Emerald Interface & Navigation
// =============================================================================


class MenuSystem {
    constructor(game) {
        this.game = game;
        this.player = game.player;

        // Current open submenu
        this.currentMenu = null; // 'START', 'POKEDEX', 'PARTY', 'BAG', 'TRAINER_CARD', 'SHOP', 'PC_BOX'

        // Selection cursors
        this.startMenuIndex = 0;
        this.pokedexIndex = 0;
        this.partyIndex = 0;
        this.partyActionIndex = 0;
        this.partySubmenuOpen = false;
        this.partySummaryOpen = false;
        this.bagCategory = 'all'; // 'all', 'balls', 'heal'
        this.bagIndex = 0;
        this.shopIndex = 0;
        this.shopQuantity = 1;
        this.pcBoxIndex = 0;

        this.startMenuItems = [
            { id: 'pokedex', label: 'POKÉDEX' },
            { id: 'pokemon', label: 'POKÉMON' },
            { id: 'bag', label: 'BAG' },
            { id: 'trainer', label: 'TRAINER' },
            { id: 'save', label: 'SAVE' },
            { id: 'exit', label: 'EXIT' }
        ];

        this.saveSuccessTimer = 0;
    }

    openStartMenu() {
        this.currentMenu = 'START';
        this.startMenuIndex = 0;
        sound.playConfirm();
    }

    handleClick(x, y) {
        sound.ensureContext();
        if (this.currentMenu === 'START') {
            // Start Menu: x=160, y=8, w=72, h=118
            if (x >= 155 && x <= 236 && y >= 6 && y <= 126) {
                const clickedIdx = Math.floor((y - 8) / 18);
                if (clickedIdx >= 0 && clickedIdx < this.startMenuItems.length) {
                    this.startMenuIndex = clickedIdx;
                    this.handleStartMenuInput('Enter');
                    return true;
                }
            } else {
                this.closeMenu();
                return true;
            }
        } else if (this.currentMenu === 'PARTY') {
            if (this.partySummaryOpen) {
                this.partySummaryOpen = false;
                sound.playCancel();
                return true;
            }
            if (this.partySubmenuOpen) {
                // Submenu popup: x=135..238, y=70..154
                if (x >= 135 && x <= 238 && y >= 70 && y <= 154) {
                    const optIdx = Math.floor((y - 80) / 16);
                    if (optIdx >= 0 && optIdx < 4) {
                        this.partyActionIndex = optIdx;
                        this.handlePartyInput('Enter');
                        return true;
                    }
                } else {
                    this.partySubmenuOpen = false;
                    sound.playCancel();
                    return true;
                }
            } else {
                // Back button in header: top right
                if (y <= 18 && x >= 180) {
                    this.currentMenu = 'START';
                    sound.playCancel();
                    return true;
                }
                const party = this.player.party;
                // Lead card: x: 8..92, y: 22..150
                if (x >= 8 && x <= 92 && y >= 22 && y <= 150) {
                    this.partyIndex = 0;
                    this.partySubmenuOpen = true;
                    this.partyActionIndex = 0;
                    sound.playConfirm();
                    return true;
                }
                // Right cards: x: 98..236
                if (x >= 98 && x <= 236) {
                    for (let idx = 1; idx < party.length; idx++) {
                        const cy = 18 + (idx - 1) * 27;
                        if (y >= cy && y <= cy + 26) {
                            this.partyIndex = idx;
                            this.partySubmenuOpen = true;
                            this.partyActionIndex = 0;
                            sound.playConfirm();
                            return true;
                        }
                    }
                }
            }
        } else if (this.currentMenu === 'BAG') {
            if (y <= 20 && x >= 180) {
                this.currentMenu = 'START';
                sound.playCancel();
                return true;
            }
            const itemKeys = Object.keys(this.player.inventory).filter(k => this.player.inventory[k] > 0);
            if (x >= 80 && x <= 232 && y >= 24 && y <= 114) {
                const clickedIdx = Math.floor((y - 28) / 14);
                if (clickedIdx >= 0 && clickedIdx < itemKeys.length) {
                    this.bagIndex = clickedIdx;
                    this.handleBagInput('Enter');
                    return true;
                }
            }
        } else if (this.currentMenu === 'PC_BOX') {
            if (y <= 20 && x >= 180) {
                this.closeMenu();
                return true;
            }
            const pc = this.player.pcBox;
            if (y >= 36 && y <= 140) {
                const clickedIdx = Math.floor((y - 36) / 15);
                if (clickedIdx >= 0 && clickedIdx < pc.length) {
                    this.pcBoxIndex = clickedIdx;
                    this.handlePcBoxInput('Enter');
                    return true;
                }
            }
        }
        return false;
    }

    closeMenu() {
        this.currentMenu = null;
        this.partySubmenuOpen = false;
        sound.playCancel();
    }

    handleInput(key) {
        if (!this.currentMenu) return false;

        if (this.currentMenu === 'START') {
            return this.handleStartMenuInput(key);
        } else if (this.currentMenu === 'POKEDEX') {
            return this.handlePokedexInput(key);
        } else if (this.currentMenu === 'PARTY') {
            return this.handlePartyInput(key);
        } else if (this.currentMenu === 'BAG') {
            return this.handleBagInput(key);
        } else if (this.currentMenu === 'TRAINER_CARD') {
            return this.handleTrainerCardInput(key);
        } else if (this.currentMenu === 'SHOP') {
            return this.handleShopInput(key);
        } else if (this.currentMenu === 'PC_BOX') {
            return this.handlePcBoxInput(key);
        }
        return false;
    }

    // --- START MENU INPUT ---
    handleStartMenuInput(key) {
        if (key === 'ArrowUp' || key === 'KeyW') {
            this.startMenuIndex = (this.startMenuIndex - 1 + this.startMenuItems.length) % this.startMenuItems.length;
            sound.playSelect();
            return true;
        } else if (key === 'ArrowDown' || key === 'KeyS') {
            this.startMenuIndex = (this.startMenuIndex + 1) % this.startMenuItems.length;
            sound.playSelect();
            return true;
        } else if (key === 'KeyX' || key === 'Escape') {
            this.closeMenu();
            return true;
        } else if (key === 'Enter' || key === 'KeyZ' || key === 'Space') {
            const item = this.startMenuItems[this.startMenuIndex];
            sound.playConfirm();
            if (item.id === 'pokedex') {
                this.currentMenu = 'POKEDEX';
                this.pokedexIndex = 0;
            } else if (item.id === 'pokemon') {
                this.currentMenu = 'PARTY';
                this.partyIndex = 0;
                this.partySubmenuOpen = false;
            } else if (item.id === 'bag') {
                this.currentMenu = 'BAG';
                this.bagIndex = 0;
            } else if (item.id === 'trainer') {
                this.currentMenu = 'TRAINER_CARD';
            } else if (item.id === 'save') {
                this.game.saveGame();
                this.saveSuccessTimer = 90;
            } else if (item.id === 'exit') {
                this.closeMenu();
            }
            return true;
        }
        return false;
    }

    // --- POKEDEX INPUT ---
    handlePokedexInput(key) {
        const speciesList = Object.keys(SPECIES);
        if (key === 'KeyX' || key === 'Escape') {
            this.currentMenu = 'START';
            sound.playCancel();
            return true;
        }
        if (key === 'ArrowUp' || key === 'KeyW') {
            this.pokedexIndex = (this.pokedexIndex - 1 + speciesList.length) % speciesList.length;
            sound.playSelect();
            return true;
        } else if (key === 'ArrowDown' || key === 'KeyS') {
            this.pokedexIndex = (this.pokedexIndex + 1) % speciesList.length;
            sound.playSelect();
            return true;
        } else if (key === 'Enter' || key === 'KeyZ') {
            sound.playConfirm();
            // Play creature cry
            const specName = speciesList[this.pokedexIndex];
            if (this.player.pokedex[specName]) {
                sound.playCry(specName);
            }
            return true;
        }
        return false;
    }

    // --- PARTY SCREEN INPUT ---
    handlePartyInput(key) {
        const party = this.player.party;
        if (this.partySummaryOpen) {
            if (key === 'KeyX' || key === 'Escape' || key === 'Enter' || key === 'KeyZ' || key === 'Space') {
                this.partySummaryOpen = false;
                sound.playCancel();
                return true;
            }
            return true;
        }

        if (this.partySubmenuOpen) {
            // Options: [0: SET AS LEAD, 1: HEAL, 2: SUMMARY, 3: CANCEL]
            if (key === 'ArrowUp' || key === 'KeyW') {
                this.partyActionIndex = (this.partyActionIndex - 1 + 4) % 4;
                sound.playSelect();
                return true;
            } else if (key === 'ArrowDown' || key === 'KeyS') {
                this.partyActionIndex = (this.partyActionIndex + 1) % 4;
                sound.playSelect();
                return true;
            } else if (key === 'KeyX' || key === 'Escape') {
                this.partySubmenuOpen = false;
                sound.playCancel();
                return true;
            } else if (key === 'Enter' || key === 'KeyZ') {
                if (this.partyActionIndex === 0) {
                    // Set as Lead / Walking Partner
                    if (this.partyIndex > 0) {
                        const temp = party[0];
                        party[0] = party[this.partyIndex];
                        party[this.partyIndex] = temp;
                        this.partyIndex = 0;
                        sound.playConfirm();
                    } else {
                        sound.playSelect();
                    }
                    this.partySubmenuOpen = false;
                } else if (this.partyActionIndex === 1) {
                    // Use potion if available
                    const pkmn = party[this.partyIndex];
                    if (pkmn.currentHp >= pkmn.maxHp) {
                        sound.playCancel();
                    } else if (this.player.inventory['potion'] && this.player.inventory['potion'] > 0) {
                        pkmn.currentHp = Math.min(pkmn.maxHp, pkmn.currentHp + 20);
                        this.player.inventory['potion']--;
                        sound.playConfirm();
                    } else if (this.player.inventory['super_potion'] && this.player.inventory['super_potion'] > 0) {
                        pkmn.currentHp = Math.min(pkmn.maxHp, pkmn.currentHp + 50);
                        this.player.inventory['super_potion']--;
                        sound.playConfirm();
                    } else {
                        sound.playCancel();
                    }
                    this.partySubmenuOpen = false;
                } else if (this.partyActionIndex === 2) {
                    // Open Summary / Moves view
                    this.partySummaryOpen = true;
                    this.partySubmenuOpen = false;
                    sound.playSelect();
                } else {
                    this.partySubmenuOpen = false;
                    sound.playCancel();
                }
                return true;
            }
            return false;
        }

        if (key === 'KeyX' || key === 'Escape') {
            this.currentMenu = 'START';
            sound.playCancel();
            return true;
        }
        if (key === 'ArrowUp' || key === 'KeyW') {
            this.partyIndex = (this.partyIndex - 1 + party.length) % party.length;
            sound.playSelect();
            return true;
        } else if (key === 'ArrowDown' || key === 'KeyS') {
            this.partyIndex = (this.partyIndex + 1) % party.length;
            sound.playSelect();
            return true;
        } else if (key === 'Enter' || key === 'KeyZ') {
            sound.playConfirm();
            this.partySubmenuOpen = true;
            this.partyActionIndex = 0;
            return true;
        }
        return false;
    }

    // --- BAG INPUT ---
    handleBagInput(key) {
        const itemKeys = Object.keys(this.player.inventory).filter(k => this.player.inventory[k] > 0);
        if (key === 'KeyX' || key === 'Escape') {
            this.currentMenu = 'START';
            sound.playCancel();
            return true;
        }
        if (itemKeys.length === 0) return true;

        if (key === 'ArrowUp' || key === 'KeyW') {
            this.bagIndex = (this.bagIndex - 1 + itemKeys.length) % itemKeys.length;
            sound.playSelect();
            return true;
        } else if (key === 'ArrowDown' || key === 'KeyS') {
            this.bagIndex = (this.bagIndex + 1) % itemKeys.length;
            sound.playSelect();
            return true;
        } else if (key === 'Enter' || key === 'KeyZ') {
            const itemId = itemKeys[this.bagIndex];
            const itemData = ITEMS[itemId];

            if (itemData.category === 'heal' || itemData.category === 'revive' || itemData.category === 'level') {
                // Open party to select target
                sound.playConfirm();
                this.currentMenu = 'PARTY';
                this.partyIndex = 0;
            } else if (itemData.category === 'ball') {
                sound.playCancel();
                // Balls cannot be used outside battle
            }
            return true;
        }
        return false;
    }

    // --- TRAINER CARD INPUT ---
    handleTrainerCardInput(key) {
        if (key === 'KeyX' || key === 'Escape' || key === 'Enter' || key === 'KeyZ') {
            this.currentMenu = 'START';
            sound.playCancel();
            return true;
        }
        return false;
    }

    // --- SHOP CLERK INPUT ---
    openShop() {
        this.currentMenu = 'SHOP';
        this.shopIndex = 0;
        this.shopItems = [
            'poke_ball',
            'great_ball',
            'ultra_ball',
            'potion',
            'super_potion',
            'revive',
            'antidote',
            'paralyze_heal'
        ];
        sound.playConfirm();
    }

    handleShopInput(key) {
        if (key === 'KeyX' || key === 'Escape') {
            this.closeMenu();
            return true;
        }
        if (key === 'ArrowUp' || key === 'KeyW') {
            this.shopIndex = (this.shopIndex - 1 + this.shopItems.length) % this.shopItems.length;
            sound.playSelect();
            return true;
        } else if (key === 'ArrowDown' || key === 'KeyS') {
            this.shopIndex = (this.shopIndex + 1) % this.shopItems.length;
            sound.playSelect();
            return true;
        } else if (key === 'Enter' || key === 'KeyZ') {
            const itemId = this.shopItems[this.shopIndex];
            const itemData = ITEMS[itemId];
            if (this.player.money >= itemData.price) {
                this.player.money -= itemData.price;
                this.player.inventory[itemId] = (this.player.inventory[itemId] || 0) + 1;
                sound.playConfirm();
            } else {
                sound.playCancel();
            }
            return true;
        }
        return false;
    }

    // --- PC BOX STORAGE INPUT ---
    openPcBox() {
        this.currentMenu = 'PC_BOX';
        this.pcBoxIndex = 0;
        sound.playConfirm();
    }

    handlePcBoxInput(key) {
        if (key === 'KeyX' || key === 'Escape') {
            this.closeMenu();
            return true;
        }
        const pc = this.player.pcBox;
        if (pc.length === 0) return true;

        if (key === 'ArrowUp' || key === 'KeyW') {
            this.pcBoxIndex = (this.pcBoxIndex - 1 + pc.length) % pc.length;
            sound.playSelect();
            return true;
        } else if (key === 'ArrowDown' || key === 'KeyS') {
            this.pcBoxIndex = (this.pcBoxIndex + 1) % pc.length;
            sound.playSelect();
            return true;
        } else if (key === 'Enter' || key === 'KeyZ') {
            // Withdraw to party if party < 6
            if (this.player.party.length < 6) {
                const withdrawn = pc.splice(this.pcBoxIndex, 1)[0];
                this.player.party.push(withdrawn);
                sound.playConfirm();
                if (this.pcBoxIndex >= pc.length) this.pcBoxIndex = Math.max(0, pc.length - 1);
            } else {
                sound.playCancel();
            }
            return true;
        }
        return false;
    }

    update() {
        if (this.saveSuccessTimer > 0) this.saveSuccessTimer--;
    }

    // =========================================================================
    // RENDERING
    // =========================================================================
    render(ctx) {
        if (!this.currentMenu) return;

        if (this.currentMenu === 'START') {
            this.renderStartMenu(ctx);
        } else if (this.currentMenu === 'POKEDEX') {
            this.renderPokedex(ctx);
        } else if (this.currentMenu === 'PARTY') {
            this.renderPartyScreen(ctx);
        } else if (this.currentMenu === 'BAG') {
            this.renderBagScreen(ctx);
        } else if (this.currentMenu === 'TRAINER_CARD') {
            this.renderTrainerCard(ctx);
        } else if (this.currentMenu === 'SHOP') {
            this.renderShop(ctx);
        } else if (this.currentMenu === 'PC_BOX') {
            this.renderPcBox(ctx);
        }
    }

    // --- START MENU RENDER ---
    renderStartMenu(ctx) {
        // Emerald Green styled menu frame (Top Right: x=160, y=8, w=72, h=118)
        ctx.fillStyle = '#203848';
        ctx.fillRect(160, 8, 72, 118);
        ctx.strokeStyle = '#5098B0';
        ctx.lineWidth = 2;
        ctx.strokeRect(161, 9, 70, 116);

        ctx.fillStyle = '#F8F8F8';
        ctx.fillRect(163, 11, 66, 112);

        this.startMenuItems.forEach((item, idx) => {
            const y = 24 + idx * 17;
            if (this.startMenuIndex === idx) {
                ctx.fillStyle = '#D82818';
                ctx.fillText('▶', 166, y);
            }
            ctx.fillStyle = '#282828';
            ctx.font = 'bold 8px "Segoe UI", Arial, sans-serif';
            ctx.fillText(item.label, 175, y);
        });

        // Save confirmation toast
        if (this.saveSuccessTimer > 0) {
            ctx.fillStyle = '#183828';
            ctx.fillRect(20, 130, 200, 24);
            ctx.strokeStyle = '#48C878';
            ctx.strokeRect(21, 131, 198, 22);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 8.5px "Segoe UI", Arial, sans-serif';
            ctx.fillText('Game saved successfully!', 45, 145);
        }
    }

    // --- POKEDEX SCREEN RENDER ---
    renderPokedex(ctx) {
        // Background
        ctx.fillStyle = '#D84040';
        ctx.fillRect(0, 0, 240, 160);

        // Header
        ctx.fillStyle = '#F8F8F8';
        ctx.fillRect(6, 6, 228, 16);
        ctx.fillStyle = '#202020';
        ctx.font = 'bold 9px "Segoe UI", Arial, sans-serif';
        ctx.fillText('HOENN POKÉDEX', 12, 18);

        const speciesList = Object.keys(SPECIES);
        const selSpeciesName = speciesList[this.pokedexIndex];
        const selSpec = SPECIES[selSpeciesName];
        const isCaught = this.player.pokedex[selSpeciesName] || false;

        // Left List Pane
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(6, 26, 108, 128);
        ctx.strokeStyle = '#303030';
        ctx.strokeRect(6, 26, 108, 128);

        const visibleStart = Math.max(0, Math.min(this.pokedexIndex - 3, speciesList.length - 7));
        for (let i = 0; i < 7; i++) {
            const idx = visibleStart + i;
            if (idx >= speciesList.length) break;
            const spName = speciesList[idx];
            const y = 38 + i * 17;

            if (idx === this.pokedexIndex) {
                ctx.fillStyle = '#E0F0E0';
                ctx.fillRect(8, y - 9, 104, 15);
                ctx.fillStyle = '#D82818';
                ctx.fillText('▶', 10, y + 2);
            }

            const caught = this.player.pokedex[spName];
            ctx.fillStyle = caught ? '#D82818' : '#888888';
            ctx.font = 'bold 8px "Segoe UI", Arial, sans-serif';
            ctx.fillText(caught ? '●' : '○', 20, y + 2);

            ctx.fillStyle = '#202020';
            ctx.font = 'bold 7.5px "Segoe UI", Arial, sans-serif';
            const numStr = String(idx + 1).padStart(3, '0');
            ctx.fillText(`No.${numStr} ${caught ? spName : '-------'}`, 30, y + 2);
        }

        // Right Detail Pane
        ctx.fillStyle = '#F8F8F8';
        ctx.fillRect(118, 26, 116, 128);
        ctx.strokeStyle = '#303030';
        ctx.strokeRect(118, 26, 116, 128);

        if (isCaught) {
            const spr = sprites.getCreatureSprite(selSpeciesName, false);
            ctx.drawImage(spr, 144, 28);

            ctx.fillStyle = '#202020';
            ctx.font = 'bold 8.5px "Segoe UI", Arial, sans-serif';
            ctx.fillText(selSpeciesName, 124, 98);

            // Types badge
            selSpec.types.forEach((t, tidx) => {
                ctx.fillStyle = TYPE_COLORS[t] || '#666';
                ctx.fillRect(124 + tidx * 38, 102, 34, 10);
                ctx.fillStyle = '#FFFFFF';
                ctx.font = 'bold 7px "Segoe UI", Arial, sans-serif';
                ctx.fillText(t, 127 + tidx * 38, 110);
            });

            ctx.fillStyle = '#404040';
            ctx.font = 'bold 7px "Segoe UI", Arial, sans-serif';
            ctx.fillText(`HT: ${selSpec.height}  WT: ${selSpec.weight}`, 124, 120);

            // Description wrapped
            ctx.fillStyle = '#282828';
            ctx.font = 'bold 7px "Segoe UI", Arial, sans-serif';
            this.drawWrappedText(ctx, selSpec.desc, 124, 130, 104, 8);
        } else {
            ctx.fillStyle = '#808080';
            ctx.font = 'bold 8px "Segoe UI", Arial, sans-serif';
            ctx.fillText('No data available.', 130, 75);
            ctx.fillText('Catch to register!', 130, 90);
        }
    }

    drawWrappedText(ctx, text, x, y, maxWidth, lineHeight) {
        const words = text.split(' ');
        let line = '';
        let curY = y;

        for (let n = 0; n < words.length; n++) {
            const testLine = line + words[n] + ' ';
            const metrics = ctx.measureText(testLine);
            if (metrics.width > maxWidth && n > 0) {
                ctx.fillText(line, x, curY);
                line = words[n] + ' ';
                curY += lineHeight;
            } else {
                line = testLine;
            }
        }
        ctx.fillText(line, x, curY);
    }

    // --- PARTY SCREEN RENDER ---
    renderPartyScreen(ctx) {
        // Emerald party screen gradient
        ctx.fillStyle = '#286888';
        ctx.fillRect(0, 0, 240, 160);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 8.5px "Segoe UI", Arial, sans-serif';
        ctx.fillText('CHOOSE A POKÉMON', 10, 12);

        const party = this.player.party;

        party.forEach((p, idx) => {
            const isLead = idx === 0;
            const x = isLead ? 8 : 100;
            const y = isLead ? 22 : 18 + (idx - 1) * 27;
            const w = isLead ? 84 : 132;
            const h = isLead ? 128 : 24;

            ctx.fillStyle = (this.partyIndex === idx) ? '#F8E8A0' : '#E8F0F8';
            ctx.fillRect(x, y, w, h);
            ctx.strokeStyle = '#204050';
            ctx.lineWidth = 1;
            ctx.strokeRect(x, y, w, h);

            // Sprite
            const spr = sprites.getCreatureSprite(p.species, false);
            if (isLead) {
                ctx.drawImage(spr, x + 10, y + 10);
                ctx.fillStyle = '#202020';
                ctx.font = 'bold 8px "Segoe UI", Arial, sans-serif';
                ctx.fillText(p.nickname, x + 8, y + 80);
                ctx.fillText(`Lv${p.level}`, x + 8, y + 92);
                ctx.fillText(`HP: ${p.currentHp}/${p.maxHp}`, x + 8, y + 104);

                // Small HP Bar
                ctx.fillStyle = '#505050';
                ctx.fillRect(x + 8, y + 110, 68, 5);
                ctx.fillStyle = p.currentHp > p.maxHp * 0.5 ? '#48D858' : p.currentHp > p.maxHp * 0.2 ? '#F8B020' : '#E83020';
                ctx.fillRect(x + 8, y + 110, Math.floor(68 * (p.currentHp / p.maxHp)), 5);
            } else {
                ctx.drawImage(spr, 0, 0, 64, 64, x + 2, y + 1, 22, 22);
                ctx.fillStyle = '#202020';
                ctx.font = 'bold 7.5px "Segoe UI", Arial, sans-serif';
                ctx.fillText(p.nickname, x + 26, y + 10);
                ctx.fillText(`Lv${p.level}`, x + 26, y + 20);
                ctx.fillText(`${p.currentHp}/${p.maxHp}`, x + 80, y + 12);

                // HP Bar
                ctx.fillStyle = '#505050';
                ctx.fillRect(x + 80, y + 15, 46, 4);
                ctx.fillStyle = p.currentHp > p.maxHp * 0.5 ? '#48D858' : p.currentHp > p.maxHp * 0.2 ? '#F8B020' : '#E83020';
                ctx.fillRect(x + 80, y + 15, Math.floor(46 * (p.currentHp / p.maxHp)), 4);
            }
        });

        // Back button in header (top right)
        ctx.fillStyle = '#B03020';
        ctx.fillRect(190, 3, 44, 13);
        ctx.strokeStyle = '#FFFFFF';
        ctx.strokeRect(190, 3, 44, 13);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 7px "Segoe UI", Arial, sans-serif';
        ctx.fillText('✖ BACK', 194, 12);

        // Submenu popup if opened
        if (this.partySubmenuOpen) {
            ctx.fillStyle = '#F8F8F8';
            ctx.fillRect(135, 74, 98, 72);
            ctx.strokeStyle = '#204050';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(135, 74, 98, 72);

            const leadLabel = (this.partyIndex === 0) ? 'WALKING LEAD' : 'SET AS LEAD';
            const options = [leadLabel, 'HEAL (POTION)', 'VIEW MOVES', 'CANCEL'];
            options.forEach((opt, oidx) => {
                const oy = 88 + oidx * 16;
                if (this.partyActionIndex === oidx) {
                    ctx.fillStyle = '#D82818';
                    ctx.fillText('▶', 139, oy);
                }
                ctx.fillStyle = (oidx === 0 && this.partyIndex === 0) ? '#28A048' : '#202020';
                ctx.font = 'bold 7px "Segoe UI", Arial, sans-serif';
                ctx.fillText(opt, 148, oy);
            });
        }

        // Summary View Modal (All 4 Moves & Full Stats)
        if (this.partySummaryOpen) {
            const p = party[this.partyIndex];
            ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
            ctx.fillRect(0, 0, 240, 160);

            // Card
            ctx.fillStyle = '#F4F9F6';
            ctx.fillRect(16, 12, 208, 136);
            ctx.strokeStyle = '#185838';
            ctx.lineWidth = 2;
            ctx.strokeRect(16, 12, 208, 136);

            // Header
            ctx.fillStyle = '#185838';
            ctx.fillRect(16, 12, 208, 20);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 8.5px "Segoe UI", Arial, sans-serif';
            ctx.fillText(`${p.nickname} (Lv${p.level} ${p.species})`, 24, 25);

            // Sprite
            const spr = sprites.getCreatureSprite(p.species, false);
            ctx.drawImage(spr, 0, 0, 64, 64, 22, 36, 44, 44);

            // Stats
            ctx.fillStyle = '#202020';
            ctx.font = 'bold 7px "Segoe UI", Arial, sans-serif';
            ctx.fillText(`HP: ${p.currentHp}/${p.maxHp}`, 72, 45);
            ctx.fillText(`ATK: ${p.stats.attack}   DEF: ${p.stats.defense}`, 72, 57);
            ctx.fillText(`SP.A: ${p.stats.spAtk}  SP.D: ${p.stats.spDef}`, 72, 69);
            ctx.fillText(`SPEED: ${p.stats.speed}`, 72, 81);

            // Moves List Section
            ctx.fillStyle = '#185838';
            ctx.fillRect(22, 88, 196, 12);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 7px "Segoe UI", Arial, sans-serif';
            ctx.fillText('KNOWN MOVES & PP:', 26, 97);

            for (let mi = 0; mi < 4; mi++) {
                const mx = 24 + (mi % 2) * 98;
                const my = 105 + Math.floor(mi / 2) * 16;
                if (mi < p.moves.length) {
                    const m = p.moves[mi];
                    const mData = (typeof MOVES !== 'undefined' && MOVES[m.name]) ? MOVES[m.name] : { type: 'NORMAL', pp: 35 };
                    ctx.fillStyle = '#202020';
                    ctx.font = 'bold 7.5px "Segoe UI", Arial, sans-serif';
                    ctx.fillText(m.name, mx, my);
                    ctx.fillStyle = '#606060';
                    ctx.font = '6.5px "Segoe UI", Arial, sans-serif';
                    ctx.fillText(`PP: ${m.currentPp}/${m.maxPp} [${mData.type}]`, mx, my + 8);
                } else {
                    ctx.fillStyle = '#909090';
                    ctx.font = 'bold 7px "Segoe UI", Arial, sans-serif';
                    ctx.fillText(`Slot ${mi + 1}: (Empty)`, mx, my);
                }
            }

            // Close prompt
            ctx.fillStyle = '#507860';
            ctx.font = 'bold 6.5px "Segoe UI", Arial, sans-serif';
            ctx.fillText('[Tap or Press Z/X to close]', 70, 142);
        }
    }

    // --- BAG SCREEN RENDER ---
    renderBagScreen(ctx) {
        ctx.fillStyle = '#408078';
        ctx.fillRect(0, 0, 240, 160);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 9px "Segoe UI", Arial, sans-serif';
        ctx.fillText('TRAINER\'S BAG', 12, 14);

        const itemKeys = Object.keys(this.player.inventory).filter(k => this.player.inventory[k] > 0);

        // Item List
        ctx.fillStyle = '#F8F8F8';
        ctx.fillRect(80, 24, 152, 90);
        ctx.strokeStyle = '#303030';
        ctx.strokeRect(80, 24, 152, 90);

        if (itemKeys.length === 0) {
            ctx.fillStyle = '#808080';
            ctx.font = 'bold 8px "Segoe UI", Arial, sans-serif';
            ctx.fillText('The bag is empty!', 110, 65);
        } else {
            itemKeys.forEach((k, idx) => {
                const y = 38 + idx * 14;
                if (y > 105) return;
                if (this.bagIndex === idx) {
                    ctx.fillStyle = '#D82818';
                    ctx.fillText('▶', 84, y);
                }
                const itm = ITEMS[k];
                ctx.fillStyle = '#202020';
                ctx.font = 'bold 8px "Segoe UI", Arial, sans-serif';
                ctx.fillText(itm ? itm.name : k, 94, y);
                ctx.fillText(`x ${this.player.inventory[k]}`, 205, y);
            });
        }

        // Description box
        ctx.fillStyle = '#F8F8F8';
        ctx.fillRect(8, 120, 224, 34);
        ctx.strokeStyle = '#303030';
        ctx.strokeRect(8, 120, 224, 34);

        if (itemKeys.length > 0) {
            const itm = ITEMS[itemKeys[this.bagIndex]];
            if (itm) {
                ctx.fillStyle = '#202020';
                ctx.font = 'bold 7px "Segoe UI", Arial, sans-serif';
                this.drawWrappedText(ctx, itm.desc, 12, 131, 216, 9);
            }
        }
    }

    // --- TRAINER CARD RENDER ---
    renderTrainerCard(ctx) {
        ctx.fillStyle = '#C89050';
        ctx.fillRect(0, 0, 240, 160);

        ctx.fillStyle = '#F8F0E0';
        ctx.fillRect(16, 12, 208, 136);
        ctx.strokeStyle = '#603810';
        ctx.lineWidth = 2;
        ctx.strokeRect(16, 12, 208, 136);

        // Header
        ctx.fillStyle = '#C84020';
        ctx.fillRect(16, 12, 208, 20);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 9px "Segoe UI", Arial, sans-serif';
        ctx.fillText('TRAINER CARD', 24, 26);

        // Player sprite
        const spr = sprites.getCharacterSprite('player', 'down', 0);
        ctx.drawImage(spr, 0, 0, 16, 20, 160, 40, 48, 60);

        // Info
        ctx.fillStyle = '#282828';
        ctx.font = 'bold 8.5px "Segoe UI", Arial, sans-serif';
        ctx.fillText(`NAME: ${this.player.name}`, 28, 48);
        ctx.fillText(`MONEY: ₽${this.player.money}`, 28, 66);
        ctx.fillText(`POKÉDEX: ${Object.keys(this.player.pokedex).length}`, 28, 84);

        // Badges Section (Stone, Knuckle, Dynamo, Balance)
        ctx.fillText('BADGES:', 28, 106);
        const badgeList = [
            { id: 'stone', name: 'STONE', color: '#989888' },
            { id: 'knuckle', name: 'KNUCKLE', color: '#D87838' },
            { id: 'dynamo', name: 'DYNAMO', color: '#F8D030' },
            { id: 'balance', name: 'BALANCE', color: '#E87090' }
        ];

        badgeList.forEach((b, idx) => {
            const bx = 80 + idx * 36;
            const by = 114;
            const hasBadge = this.player.badges && this.player.badges[b.id];

            ctx.fillStyle = hasBadge ? b.color : '#888888';
            ctx.beginPath();
            ctx.arc(bx, by, 7, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#202020';
            ctx.lineWidth = 1;
            ctx.stroke();

            ctx.fillStyle = '#202020';
            ctx.font = 'bold 7px "Segoe UI", Arial, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(hasBadge ? b.name : '----', bx, by + 16);
            ctx.textAlign = 'left';
        });
    }

    // --- POKE MART SHOP RENDER ---
    renderShop(ctx) {
        ctx.fillStyle = '#2858A8';
        ctx.fillRect(0, 0, 240, 160);

        ctx.fillStyle = '#F8F8F8';
        ctx.fillRect(8, 8, 110, 20);
        ctx.fillStyle = '#202020';
        ctx.font = 'bold 8px "Segoe UI", Arial, sans-serif';
        ctx.fillText(`MONEY: ₽${this.player.money}`, 14, 21);

        // Item List
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(8, 32, 224, 88);
        ctx.strokeStyle = '#202020';
        ctx.strokeRect(8, 32, 224, 88);

        this.shopItems.forEach((itemId, idx) => {
            const y = 46 + idx * 10;
            if (this.shopIndex === idx) {
                ctx.fillStyle = '#D82818';
                ctx.fillText('▶', 12, y);
            }
            const itm = ITEMS[itemId];
            ctx.fillStyle = '#202020';
            ctx.font = 'bold 7.5px "Segoe UI", Arial, sans-serif';
            ctx.fillText(itm.name, 22, y);
            ctx.fillText(`₽${itm.price}`, 180, y);
        });

        // Description box
        ctx.fillStyle = '#F8F8F8';
        ctx.fillRect(8, 124, 224, 30);
        ctx.strokeStyle = '#303030';
        ctx.strokeRect(8, 124, 224, 30);

        const currentItm = ITEMS[this.shopItems[this.shopIndex]];
        if (currentItm) {
            ctx.fillStyle = '#202020';
            ctx.font = 'bold 7px "Segoe UI", Arial, sans-serif';
            this.drawWrappedText(ctx, currentItm.desc, 14, 134, 212, 8);
        }
    }

    // --- PC BOX RENDER ---
    renderPcBox(ctx) {
        ctx.fillStyle = '#406080';
        ctx.fillRect(0, 0, 240, 160);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 9px "Segoe UI", Arial, sans-serif';
        ctx.fillText('BILL\'S PC - BOX 1', 12, 14);

        const pc = this.player.pcBox;
        ctx.fillStyle = '#F8F8F8';
        ctx.fillRect(8, 22, 224, 130);
        ctx.strokeStyle = '#303030';
        ctx.strokeRect(8, 22, 224, 130);

        if (pc.length === 0) {
            ctx.fillStyle = '#808080';
            ctx.font = 'bold 8px "Segoe UI", Arial, sans-serif';
            ctx.fillText('PC Box is empty! Catch Pokémon with full party to store here.', 14, 45);
        } else {
            pc.forEach((p, idx) => {
                const y = 36 + idx * 15;
                if (y > 140) return;
                if (this.pcBoxIndex === idx) {
                    ctx.fillStyle = '#D82818';
                    ctx.fillText('▶', 12, y);
                }
                ctx.fillStyle = '#202020';
                ctx.font = 'bold 7.5px "Segoe UI", Arial, sans-serif';
                ctx.fillText(`${p.nickname} (Lv${p.level}) HP: ${p.currentHp}/${p.maxHp}`, 24, y);
            });
            ctx.fillStyle = '#505050';
            ctx.font = 'bold 7px "Segoe UI", Arial, sans-serif';
            ctx.fillText('(Press Z to withdraw to Party)', 12, 146);
        }
    }
}

// --- FILE: js/game.js ---
// =============================================================================
// Monster Emerald - Main Game Engine & Controller
// Overworld Engine, Grid Movement, Warps, Encounters, Trainer Sights, Save/Load
// =============================================================================


const GAME_STATES = {
    TITLE: 'TITLE',
    OVERWORLD: 'OVERWORLD',
    STARTER_SELECT: 'STARTER_SELECT',
    BATTLE: 'BATTLE',
    EVOLUTION: 'EVOLUTION',
    MENU: 'MENU',
    DIALOGUE: 'DIALOGUE'
};

class Game {
    constructor() {
        if (window.__monsterEmeraldInstance) {
            return window.__monsterEmeraldInstance;
        }
        window.__monsterEmeraldInstance = this;

        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.ctx.imageSmoothingEnabled = false;

        this.sound = sound;
        if (typeof window !== 'undefined') {
            window.sound = sound;
            window.game = this;
        }

        // Preload hero sprites so Title & Starter Select look crisp immediately
        ['Rayquaza', 'Treecko', 'Torchic', 'Mudkip'].forEach(sp => {
            sprites.getCreatureSprite(sp, false);
        });

        // GBA native resolution
        this.width = 240;
        this.height = 160;

        // Player State
        this.player = {
            name: 'BRENDAN',
            money: 3000,
            badges: { stone: false, knuckle: false, dynamo: false, balance: false },
            hasChosenStarter: false,
            party: [],
            pcBox: [],
            pokedex: {},
            inventory: {
                'poke_ball': 15,
                'great_ball': 5,
                'ultra_ball': 2,
                'potion': 10,
                'super_potion': 3,
                'revive': 3,
                'rare_candy': 2
            },
            mapId: 'littleroot',
            x: 5,
            y: 8,
            direction: 'down',
            step: 0,
            isMoving: false,
            moveProgress: 0,
            targetX: 5,
            targetY: 8,
            isRunning: false
        };

        // Partner Pokémon Follower State
        this.partner = {
            x: 5,
            y: 9,
            targetX: 5,
            targetY: 9,
            direction: 'up',
            isMoving: false,
            moveProgress: 0,
            step: 0,
            heartTimer: 0
        };

        // Wild encounter step counter
        this.grassSteps = 0;

        // Town & Route Location Banner State
        this.locationBanner = {
            name: 'LITTLEROOT TOWN',
            subtitle: 'A town that can\'t be shaded any hue.',
            timer: 160,
            yOffset: 6
        };

        // State Machine
        this.state = GAME_STATES.TITLE;
        this.currentMap = WORLD_MAPS['littleroot'];
        this.menu = new MenuSystem(this);

        // Dialogue state
        this.dialogueQueue = [];
        this.currentDialogueText = '';
        this.dialogueCallback = null;

        // Battle & Evolution states
        this.battle = null;
        this.evolution = null;
        this.postBattleEvolveQueue = [];

        // Screen transition fade
        this.fadeAlpha = 0;
        this.fadeTarget = 0;
        this.fadeCallback = null;

        // Starter select state
        this.starterOptions = ['Treecko', 'Torchic', 'Mudkip'];
        this.starterIndex = 0;

        // Trainer encounter trigger state
        this.trainerAlertNpc = null;
        this.trainerAlertTimer = 0;

        // Title screen animation & input debounce guards
        this.titleBlink = 0;
        this._lastCanvasClick = 0;
        this._stateLockUntil = 0;

        // Keyboard inputs
        this.keys = {};
        this.initInput();

        // Load existing save if available
        this.loadGame();

        // Start animation loop
        this.lastTime = performance.now();
        requestAnimationFrame((t) => this.gameLoop(t));
    }

    // =========================================================================
    // INPUT HANDLING
    // =========================================================================
    initInput() {
        const normalizeKey = (e) => {
            const k = (e.key || '').toLowerCase();
            const c = e.code || '';
            if (c === 'ArrowUp' || k === 'arrowup' || k === 'w') return 'ArrowUp';
            if (c === 'ArrowDown' || k === 'arrowdown' || k === 's') return 'ArrowDown';
            if (c === 'ArrowLeft' || k === 'arrowleft' || k === 'a') return 'ArrowLeft';
            if (c === 'ArrowRight' || k === 'arrowright' || k === 'd') return 'ArrowRight';
            if (c === 'KeyZ' || k === 'z' || k === 'j') return 'KeyZ';
            if (c === 'KeyX' || k === 'x' || k === 'k' || k === 'escape') return 'KeyX';
            if (c === 'Enter' || k === 'enter' || c === 'Space' || k === ' ') return 'Enter';
            if (k === 'shift' || c === 'ShiftLeft' || c === 'ShiftRight') return 'ShiftRight';
            return c || k;
        };

        window.addEventListener('keydown', (e) => {
            if (!e.repeat) {
                sound.ensureContext();
            }
            const norm = normalizeKey(e);
            this.keys[norm] = true;
            this.keys[e.code] = true;
            this.handleKeyDown(norm);
        });

        window.addEventListener('keyup', (e) => {
            const norm = normalizeKey(e);
            this.keys[norm] = false;
            this.keys[e.code] = false;
        });

        // Touch / Virtual Gamepad Buttons Support
        const bindButton = (elemId, keyCode) => {
            const btn = document.getElementById(elemId);
            if (!btn) return;
            const startPress = (e) => {
                e.preventDefault();
                sound.ensureContext();
                this.keys[keyCode] = true;
                this.handleKeyDown(keyCode);
            };
            const endPress = (e) => {
                e.preventDefault();
                this.keys[keyCode] = false;
            };
            btn.addEventListener('touchstart', startPress, { passive: false });
            btn.addEventListener('touchend', endPress, { passive: false });
            btn.addEventListener('mousedown', startPress);
            btn.addEventListener('mouseup', endPress);
        };

        bindButton('btn-up', 'ArrowUp');
        bindButton('btn-down', 'ArrowDown');
        bindButton('btn-left', 'ArrowLeft');
        bindButton('btn-right', 'ArrowRight');
        bindButton('btn-a', 'KeyZ');
        bindButton('btn-b', 'KeyX');
        bindButton('btn-start', 'Enter');
        bindButton('btn-select', 'ShiftRight');

        // Direct Canvas Click / Touch handling
        if (this.canvas) {
            const handleCanvasClick = (e) => {
                const now = performance.now();
                if (now - this._lastCanvasClick < 180) return;
                this._lastCanvasClick = now;

                sound.ensureContext();
                const rect = this.canvas.getBoundingClientRect();
                const scaleX = 240 / rect.width;
                const scaleY = 160 / rect.height;
                const clickX = (e.clientX - rect.left) * scaleX;
                const clickY = (e.clientY - rect.top) * scaleY;

                if (this.state === GAME_STATES.TITLE) {
                    this.dismissStartOverlay();
                    this.handleKeyDown('Enter');
                } else if (this.state === GAME_STATES.STARTER_SELECT) {
                    if (now < this._stateLockUntil) return;

                    // 1. Check if clicking one of the 3 starter cards (exact drawn bounds)
                    let clickedCard = -1;
                    if (clickY >= 30 && clickY <= 86) {
                        if (clickX >= 8 && clickX <= 78) clickedCard = 0;
                        else if (clickX >= 84 && clickX <= 154) clickedCard = 1;
                        else if (clickX >= 160 && clickX <= 230) clickedCard = 2;
                    }

                    if (clickedCard !== -1) {
                        if (this.starterIndex === clickedCard) {
                            // Clicking the already-selected card confirms and starts!
                            this.confirmStarter();
                        } else {
                            this.starterIndex = clickedCard;
                            sound.playSelect();
                        }
                        return;
                    }

                    // 2. Check if clicking the green Start button or preview box (y: 88..154)
                    if (clickY >= 88 && clickY <= 156 && clickX >= 8 && clickX <= 232) {
                        this.confirmStarter();
                        return;
                    }
                } else if (this.state === GAME_STATES.DIALOGUE) {
                    this.handleKeyDown('KeyZ');
                } else if (this.state === GAME_STATES.BATTLE) {
                    if (this.battle && this.battle.handleClick) {
                        this.battle.handleClick(clickX, clickY);
                    } else if (this.battle) {
                        this.battle.handleInput('KeyZ');
                    }
                } else if (this.state === GAME_STATES.MENU) {
                    if (this.menu && this.menu.handleClick) {
                        this.menu.handleClick(clickX, clickY);
                    }
                } else if (this.state === GAME_STATES.OVERWORLD) {
                    // Check if clicking directly on the partner Pokémon sprite
                    if (this.isClickOnPartner(clickX, clickY)) {
                        this.interactWithPartner();
                        return;
                    }
                    // Otherwise interact with NPC/item/PC directly in front of player
                    this.interactFacing();
                } else {
                    this.handleKeyDown('KeyZ');
                }
            };
            this.canvas.addEventListener('click', handleCanvasClick);
            this.canvas.addEventListener('touchend', (e) => {
                e.preventDefault();
                handleCanvasClick(e.changedTouches ? e.changedTouches[0] : e);
            }, { passive: false });
        }
    }

    dismissStartOverlay() {
        const overlay = document.getElementById('start-overlay');
        if (overlay && overlay.style.display !== 'none') {
            overlay.style.opacity = '0';
            overlay.style.pointerEvents = 'none';
            overlay.style.display = 'none';
        }
    }

    selectStarterIndex(idx) {
        if (idx < 0 || idx >= this.starterOptions.length) return;
        this.starterIndex = idx;
        try { sound.playSelect(); } catch (e) {}
        this.syncStarterOverlay();
    }

    syncStarterOverlay() {
        const el = document.getElementById('starter-select-overlay');
        if (!el) return;
        const shouldShow = this.state === GAME_STATES.STARTER_SELECT;
        const targetDisplay = shouldShow ? 'flex' : 'none';
        if (el.style.display !== targetDisplay) {
            el.style.display = targetDisplay;
        }
        if (!shouldShow) return;

        const chosenName = (this.starterOptions[this.starterIndex] || 'Treecko').toUpperCase();
        const cards = el.querySelectorAll('.starter-card');
        cards.forEach((card, i) => {
            const isSel = i === this.starterIndex;
            if (isSel) {
                card.classList.add('selected');
            } else {
                card.classList.remove('selected');
            }
            const badge = card.querySelector('.starter-badge');
            if (badge) {
                badge.textContent = isSel ? '✓ SELECTED' : 'SELECT';
            }
        });

        const btn = document.getElementById('starter-confirm-btn');
        if (btn) {
            btn.textContent = `▶ CHOOSE ${chosenName} & START`;
        }
    }

    isClickOnPartner(clickX, clickY) {
        if (!this.partner || !this.player.party || this.player.party.length === 0) return false;
        const p = this.player;
        const pt = this.partner;
        const tileSize = 16;
        let camX = p.x * tileSize;
        let camY = p.y * tileSize;
        if (p.isMoving) {
            camX = (p.x * (1 - p.moveProgress) + p.targetX * p.moveProgress) * tileSize;
            camY = (p.y * (1 - p.moveProgress) + p.targetY * p.moveProgress) * tileSize;
        }
        const offsetX = Math.floor(this.width / 2 - tileSize / 2 - camX);
        const offsetY = Math.floor(this.height / 2 - tileSize / 2 - camY);
        const px = offsetX + (pt.isMoving ? (pt.x * (1 - pt.moveProgress) + pt.targetX * pt.moveProgress) * tileSize : pt.x * tileSize);
        const py = offsetY + (pt.isMoving ? (pt.y * (1 - pt.moveProgress) + pt.targetY * pt.moveProgress) * tileSize : pt.y * tileSize) - 2;
        return clickX >= px - 4 && clickX <= px + 20 && clickY >= py - 4 && clickY <= py + 20;
    }

    confirmStarter() {
        if (this.state !== GAME_STATES.STARTER_SELECT) return;
        const chosen = this.starterOptions[this.starterIndex] || 'Treecko';

        try { sound.playConfirm(); } catch (e) {}
        try { sound.playCry(chosen); } catch (e) {}

        const starterPokemon = createCreature(chosen, 5);
        this.player.party = [starterPokemon];
        this.player.pokedex[chosen] = true;
        this.player.hasChosenStarter = true;

        // Starter package of equipment
        this.player.inventory = {
            'poke_ball': 15,
            'great_ball': 5,
            'ultra_ball': 2,
            'potion': 10,
            'super_potion': 3,
            'revive': 3,
            'rare_candy': 2
        };
        this.player.money = 3000;
        this._stateLockUntil = performance.now() + 200;

        // Save immediately so chosen starter persists even if dialogue is closed early
        try { this.saveGame(); } catch (e) {}

        // Transition out of starter select immediately and hide overlay
        this.startDialogue([
            `Prof. Birch: Fantastic! You chose ${chosen} as your partner!`,
            `Here are 15 Poké Balls and 10 Potions for your journey!`,
            `Talk to people and pick up items along the routes. Good luck!`
        ], () => {
            this.state = GAME_STATES.OVERWORLD;
            try { this.saveGame(); } catch (e) {}
            try { sound.playMusic(this.currentMap.bgm); } catch (e) {}
            this.showLocationBanner(this.currentMap.name);
        });
        this.syncStarterOverlay();
    }

    handleKeyDown(code) {
        // TITLE SCREEN
        if (this.state === GAME_STATES.TITLE) {
            if (code === 'Enter' || code === 'Space' || code === 'KeyZ' || code === 'KeyE') {
                try { sound.playConfirm(); } catch (e) {}
                this.dismissStartOverlay();
                this._stateLockUntil = performance.now() + 180;
                if (!this.player.hasChosenStarter || !this.player.party || this.player.party.length === 0) {
                    this.state = GAME_STATES.STARTER_SELECT;
                    this.starterIndex = 0;
                    this.syncStarterOverlay();
                } else {
                    this.state = GAME_STATES.OVERWORLD;
                    try { sound.playMusic(this.currentMap.bgm); } catch (e) {}
                    this.showLocationBanner(this.currentMap.name);
                }
            }
            return;
        }

        // STARTER SELECT SCREEN
        if (this.state === GAME_STATES.STARTER_SELECT) {
            if (code === 'ArrowLeft' || code === 'KeyA') {
                this.selectStarterIndex((this.starterIndex - 1 + 3) % 3);
                return;
            } else if (code === 'ArrowRight' || code === 'KeyD') {
                this.selectStarterIndex((this.starterIndex + 1) % 3);
                return;
            } else if (code === 'Digit1') {
                this.selectStarterIndex(0);
                return;
            } else if (code === 'Digit2') {
                this.selectStarterIndex(1);
                return;
            } else if (code === 'Digit3') {
                this.selectStarterIndex(2);
                return;
            } else if (code === 'Enter' || code === 'KeyZ' || code === 'Space' || code === 'KeyE') {
                if (performance.now() < this._stateLockUntil) return;
                this.confirmStarter();
                return;
            }
            return;
        }

        // BATTLE STATE
        if (this.state === GAME_STATES.BATTLE) {
            this.battle.handleInput(code);
            return;
        }

        // EVOLUTION STATE
        if (this.state === GAME_STATES.EVOLUTION) {
            this.evolution.handleInput(code);
            return;
        }

        // MENU SYSTEM
        if (this.state === GAME_STATES.MENU) {
            const handled = this.menu.handleInput(code);
            if (!this.menu.currentMenu) {
                this.state = GAME_STATES.OVERWORLD;
            }
            return;
        }

        // DIALOGUE BOX
        if (this.state === GAME_STATES.DIALOGUE) {
            if (code === 'Enter' || code === 'KeyZ' || code === 'Space' || code === 'KeyE') {
                this.advanceDialogue();
            }
            return;
        }

        // OVERWORLD
        if (this.state === GAME_STATES.OVERWORLD) {
            // Guard: if party is empty, prompt starter select!
            if (this.player.party.length === 0) {
                this.state = GAME_STATES.STARTER_SELECT;
                return;
            }

            // 1. Interact ONLY with NPC, object, item, or partner directly in front of player
            if (code === 'KeyZ' || code === 'KeyE') {
                this.interactFacing();
                return;
            }

            // 2. Enter / Space: interact if facing something, otherwise open Start Menu!
            if (code === 'Enter' || code === 'Space') {
                const didInteract = this.interactFacing();
                if (didInteract) return;
                this.state = GAME_STATES.MENU;
                this.menu.openStartMenu();
                return;
            }

            // 3. Escape / Tab opens Start Menu
            if (code === 'Escape' || code === 'Tab') {
                this.state = GAME_STATES.MENU;
                this.menu.openStartMenu();
                return;
            }

            // Quick Party Shortcut (Key P)
            if (code === 'KeyP') {
                if (this.player.party && this.player.party.length > 0) {
                    this.state = GAME_STATES.MENU;
                    this.menu.currentMenu = 'PARTY';
                    this.menu.partyIndex = 0;
                    this.menu.partySubmenuOpen = false;
                    this.menu.partySummaryOpen = false;
                    sound.playConfirm();
                    return;
                }
            }

            // Quick Bag Shortcut (Key B)
            if (code === 'KeyB') {
                this.state = GAME_STATES.MENU;
                this.menu.currentMenu = 'BAG';
                this.menu.bagIndex = 0;
                sound.playConfirm();
                return;
            }

            // 4. Select / R key re-displays current Town & Route banner
            if (code === 'ShiftRight' || code === 'KeyR') {
                this.showLocationBanner(this.currentMap.name);
                sound.playSelect();
                return;
            }
        }
    }

    // =========================================================================
    // OVERWORLD INTERACTION & MOVEMENT
    // =========================================================================
    interactFacing() {
        if (this.state !== GAME_STATES.OVERWORLD) return false;
        const p = this.player;
        let fx = p.x;
        let fy = p.y;
        if (p.direction === 'up') fy--;
        else if (p.direction === 'down') fy++;
        else if (p.direction === 'left') fx--;
        else if (p.direction === 'right') fx++;

        // 0. Check if facing partner Pokémon
        if (this.partner && fx === this.partner.x && fy === this.partner.y && this.player.party.length > 0) {
            this.interactWithPartner();
            return true;
        }

        // 1. Check for ground item at facing or current position
        if (this.currentMap.items) {
            const groundItem = this.currentMap.items.find(it => !it.picked && ((it.x === fx && it.y === fy) || (it.x === p.x && it.y === p.y)));
            if (groundItem) {
                groundItem.picked = true;
                const itmData = ITEMS[groundItem.item];
                const itmName = itmData ? itmData.name : groundItem.item;
                this.player.inventory[groundItem.item] = (this.player.inventory[groundItem.item] || 0) + groundItem.amount;
                sound.playConfirm();
                this.startDialogue([
                    `${this.player.name} found ${groundItem.amount}x ${itmName}!`,
                    `Put ${itmName} in the BAG.`
                ]);
                return true;
            }
        }

        // 2. Check for NPC at target position
        const npc = this.currentMap.npcs.find(n => n.x === fx && n.y === fy);
        if (npc) {
            // Turn NPC to face player
            if (p.direction === 'up') npc.direction = 'down';
            else if (p.direction === 'down') npc.direction = 'up';
            else if (p.direction === 'left') npc.direction = 'right';
            else if (p.direction === 'right') npc.direction = 'left';

            sound.playConfirm();

            // Special NPC: Overworld Pokémon
            if (npc.isPokemon) {
                sound.playCry(npc.species || 'Poochyena');
                // Domestic pets (Mom's Skitty, Mr. Briney's Peeko) are petted
                if (npc.isPet || npc.id === 'peeko' || this.currentMapId === 'player_house' || this.currentMapId === 'briney_house') {
                    this.startDialogue(npc.dialogue);
                    return true;
                }
                const pSpecies = npc.species || 'Poochyena';
                const pLevel = npc.level || 5;
                const petText = (npc.dialogue && npc.dialogue[0]) ? npc.dialogue[0] : `${pSpecies} looked at you with curious eyes!`;
                this.startDialogue([
                    petText,
                    `A wild ${pSpecies} wants to battle! Get ready to catch it!`
                ], () => {
                    const wildCreature = createCreature(pSpecies, pLevel);
                    this.startWildBattle(wildCreature);
                });
                return true;
            }

            // Special NPC: Sailor Mr. Briney Boat
            if (npc.isSailor && npc.boatOptions) {
                const destId = npc.boatOptions[0];
                const destName = WORLD_MAPS[destId] ? WORLD_MAPS[destId].name : destId;
                this.startDialogue([
                    `${npc.name}: All aboard! Setting sail across the sea!`,
                    `*You boarded Mr. Briney's boat with Peeko and sailed to ${destName}!*`
                ], () => {
                    if (destId === 'dewford') {
                        this.transitionToMap('dewford', 13, 17);
                    } else if (destId === 'slateport') {
                        this.transitionToMap('slateport', 7, 19);
                    } else {
                        this.transitionToMap('route104_south', 7, 17);
                    }
                });
                return true;
            }

            // Special NPC: Nurse Joy
            if (npc.isNurseJoy) {
                this.startDialogue(npc.dialogue, () => {
                    sound.playHealJingle();
                    this.healEntireParty();
                });
                return true;
            }

            // Special NPC: Mom
            if (npc.healsParty) {
                this.startDialogue(npc.dialogue, () => {
                    sound.playHealJingle();
                    this.healEntireParty();
                });
                return true;
            }

            // Special NPC: Shop Clerk
            if (npc.isShopClerk) {
                this.state = GAME_STATES.MENU;
                this.menu.openShop();
                return true;
            }

            // Special NPC: Prof Birch Starter event
            if (npc.isProfBirch && (!this.player.hasChosenStarter || !this.player.party || this.player.party.length === 0)) {
                this.state = GAME_STATES.STARTER_SELECT;
                this.starterIndex = 0;
                return true;
            } else if (npc.isProfBirch) {
                const leadName = (this.player.party && this.player.party[0]) ? this.player.party[0].nickname : 'partner';
                this.startDialogue([
                    `Prof. Birch: How is your ${leadName} doing?`,
                    'Train hard, raise your Pokémon, and challenge Gym Leaders across Hoenn!',
                    'You can always choose another partner here in the lab anytime!'
                ], () => {
                    this.state = GAME_STATES.STARTER_SELECT;
                });
                return true;
            }

            // Special NPC: Gym Leader
            if (npc.isGymLeader && !npc.defeated) {
                this.startDialogue([npc.introText], () => {
                    this.startTrainerBattle(npc);
                });
                return true;
            } else if (npc.isGymLeader && npc.defeated) {
                this.startDialogue([
                    `${npc.name}: You are a truly magnificent trainer! Keep aiming for the Pokémon League!`
                ]);
                return true;
            }

            // Regular Trainer
            if (npc.isTrainer && !npc.defeated) {
                this.startDialogue([npc.introText], () => {
                    this.startTrainerBattle(npc);
                });
                return true;
            } else if (npc.isTrainer && npc.defeated) {
                this.startDialogue([npc.defeatText || 'You\'re really strong!']);
                return true;
            }

            // Legendary Boss: Rayquaza
            if (npc.isBoss && !npc.defeated) {
                this.startDialogue(npc.dialogue, () => {
                    sound.playCry('Rayquaza');
                    const rayquazaCreature = createCreature('Rayquaza', 50);
                    this.startWildBattle(rayquazaCreature);
                });
                return true;
            }

            // Standard dialogue
            this.startDialogue(npc.dialogue);
            return true;
        }

        // 3. Check for PC Box Tile
        if (this.currentMap.tiles[fy] && this.currentMap.tiles[fy][fx] === TILE_TYPES.PC_BOX) {
            sound.playConfirm();
            this.state = GAME_STATES.MENU;
            this.menu.openPcBox();
            return true;
        }

        return false;
    }

    interactWithPartner() {
        if (this.state !== GAME_STATES.OVERWORLD) return;
        if (!this.player.party || this.player.party.length === 0) return;
        const lead = this.player.party[0];
        sound.playConfirm();
        sound.playCry(lead.species);
        if (this.partner) {
            this.partner.heartTimer = 60;
        }
        lead.happiness = Math.min(255, (lead.happiness || 70) + 8);

        const nick = lead.nickname || lead.species;
        let mood = '';
        if (lead.happiness >= 220) {
            mood = `${nick} adores you more than anything! It hopped in circles with pure joy! ❤️`;
        } else if (lead.happiness >= 160) {
            mood = `${nick} leaned affectionately against your leg and purred!`;
        } else if (lead.happiness >= 100) {
            mood = `${nick} looked up at you with bright, happy eyes!`;
        } else {
            mood = `${nick} is attentively observing everything on your journey!`;
        }

        this.startDialogue([
            mood,
            `*You gently petted ${nick} and stroked its head! Happiness increased!*`
        ]);
    }

    healEntireParty() {
        this.player.party.forEach(pkmn => {
            pkmn.currentHp = pkmn.maxHp;
            pkmn.status = null;
            pkmn.moves.forEach(m => {
                m.currentPp = m.maxPp;
            });
        });
    }

    startDialogue(lines, callback = null) {
        this.dialogueQueue = [...lines];
        this.dialogueCallback = callback;
        this.state = GAME_STATES.DIALOGUE;
        this.advanceDialogue();
    }

    advanceDialogue() {
        const overlay = document.getElementById('dialogue-box-overlay');
        const textEl = document.getElementById('dialogue-text');
        if (this.dialogueQueue.length > 0) {
            this.currentDialogueText = this.dialogueQueue.shift();
            sound.playConfirm();
            if (overlay && textEl) {
                overlay.style.display = 'block';
                textEl.textContent = this.currentDialogueText;
            }
        } else {
            this.currentDialogueText = '';
            this.state = GAME_STATES.OVERWORLD;
            if (overlay) {
                overlay.style.display = 'none';
            }
            if (this.dialogueCallback) {
                const cb = this.dialogueCallback;
                this.dialogueCallback = null;
                cb();
            }
        }
    }

    // =========================================================================
    // OVERWORLD UPDATE LOOP
    // =========================================================================
    updateOverworld() {
        const p = this.player;

        // Check running shoes (holding Shift or B key)
        p.isRunning = this.keys['ShiftLeft'] || this.keys['ShiftRight'] || this.keys['KeyX'];
        const moveSpeed = p.isRunning ? 0.12 : 0.06;

        if (p.isMoving) {
            p.moveProgress += moveSpeed;
            if (this.partner && this.partner.isMoving) {
                this.partner.moveProgress = p.moveProgress;
            }
            if (p.moveProgress >= 1.0) {
                p.x = p.targetX;
                p.y = p.targetY;
                p.isMoving = false;
                p.moveProgress = 0;
                p.step = (p.step + 1) % 4;

                if (this.partner && this.partner.isMoving) {
                    this.partner.x = this.partner.targetX;
                    this.partner.y = this.partner.targetY;
                    this.partner.isMoving = false;
                    this.partner.moveProgress = 0;
                    this.partner.step = (this.partner.step + 1) % 4;
                }

                this.onStepComplete();
            }
            return;
        }

        // If not moving, process directional movement inputs
        let dx = 0;
        let dy = 0;
        let dir = null;

        if (this.keys['ArrowUp'] || this.keys['KeyW']) {
            dy = -1;
            dir = 'up';
        } else if (this.keys['ArrowDown'] || this.keys['KeyS']) {
            dy = 1;
            dir = 'down';
        } else if (this.keys['ArrowLeft'] || this.keys['KeyA']) {
            dx = -1;
            dir = 'left';
        } else if (this.keys['ArrowRight'] || this.keys['KeyD']) {
            dx = 1;
            dir = 'right';
        }

        if (dir) {
            p.direction = dir;
            const nextX = p.x + dx;
            const nextY = p.y + dy;

            // Collision check
            if (this.canWalkTo(nextX, nextY)) {
                p.wasBlocked = false;
                if (this.partner && this.player.party && this.player.party.length > 0) {
                    this.partner.targetX = p.x;
                    this.partner.targetY = p.y;
                    this.partner.isMoving = true;
                    this.partner.moveProgress = 0;
                    if (this.partner.targetX > this.partner.x) this.partner.direction = 'right';
                    else if (this.partner.targetX < this.partner.x) this.partner.direction = 'left';
                    else if (this.partner.targetY > this.partner.y) this.partner.direction = 'down';
                    else if (this.partner.targetY < this.partner.y) this.partner.direction = 'up';
                }

                p.targetX = nextX;
                p.targetY = nextY;
                p.isMoving = true;
                p.moveProgress = 0;
            } else {
                if (!p.wasBlocked) {
                    sound.playBump();
                    p.wasBlocked = true;
                }
            }
        } else {
            p.wasBlocked = false;
        }
    }

    canWalkTo(x, y) {
        const map = this.currentMap;
        if (x < 0 || x >= map.width || y < 0 || y >= map.height) return false;

        const tile = map.tiles[y][x];
        if (isTileSolid(tile)) return false;

        // Check NPC collisions
        const hasNpc = map.npcs.some(n => n.x === x && n.y === y);
        if (hasNpc) return false;

        return true;
    }

    onStepComplete() {
        const p = this.player;
        const currentTile = this.currentMap.tiles[p.y][p.x];

        // 0. Check ground item pickup on step
        if (this.currentMap.items) {
            const groundItem = this.currentMap.items.find(it => !it.picked && it.x === p.x && it.y === p.y);
            if (groundItem) {
                groundItem.picked = true;
                const itmData = ITEMS[groundItem.item];
                const itmName = itmData ? itmData.name : groundItem.item;
                this.player.inventory[groundItem.item] = (this.player.inventory[groundItem.item] || 0) + groundItem.amount;
                sound.playConfirm();
                this.startDialogue([
                    `${this.player.name} found ${groundItem.amount}x ${itmName}!`,
                    `Put ${itmName} in the BAG.`
                ]);
                return;
            }
        }

        // 1. Check Warps / Doorways
        const warp = this.currentMap.warps.find(w => w.x === p.x && w.y === p.y);
        if (warp) {
            this.transitionToMap(warp.targetMap, warp.targetX, warp.targetY);
            return;
        }

        // 2. Check Tall Grass & Water Wild Encounters
        const hasEncounters = this.currentMap.encounters && this.currentMap.encounters.length > 0;
        const isEncounterTile = currentTile === TILE_TYPES.TALL_GRASS || currentTile === TILE_TYPES.WATER;

        if (isEncounterTile && hasEncounters) {
            if (currentTile === TILE_TYPES.TALL_GRASS) sound.playGrassRustle();
            this.grassSteps = (this.grassSteps || 0) + 1;

            // Ensure player always has a healthy starter to battle
            if (!this.player.party || this.player.party.length === 0) {
                this.state = GAME_STATES.STARTER_SELECT;
                this.starterIndex = 0;
                return;
            }
            if (this.player.party.every(pk => pk.currentHp <= 0)) {
                this.healEntireParty();
            }

            // Guaranteed encounter within 4 steps, or 35% chance per step (45% if running)
            const encChance = p.isRunning ? 0.45 : 0.35;
            if (this.grassSteps >= 4 || Math.random() < encChance) {
                this.grassSteps = 0;
                this.triggerWildEncounter();
                return;
            }
        } else {
            this.grassSteps = 0;
        }

        // 3. Check Trainer Sightlines
        this.checkTrainerSight();
    }

    checkTrainerSight() {
        const p = this.player;
        for (const npc of this.currentMap.npcs) {
            if (npc.isTrainer && !npc.defeated && npc.sightRange > 0) {
                // Check if player is directly in trainer line of sight
                let spotted = false;
                if (npc.direction === 'down' && p.x === npc.x && p.y > npc.y && p.y <= npc.y + npc.sightRange) spotted = true;
                if (npc.direction === 'up' && p.x === npc.x && p.y < npc.y && p.y >= npc.y - npc.sightRange) spotted = true;
                if (npc.direction === 'left' && p.y === npc.y && p.x < npc.x && p.x >= npc.x - npc.sightRange) spotted = true;
                if (npc.direction === 'right' && p.y === npc.y && p.x > npc.x && p.x <= npc.x + npc.sightRange) spotted = true;

                if (spotted) {
                    this.triggerTrainerSpotted(npc);
                    return;
                }
            }
        }
    }

    triggerTrainerSpotted(npc) {
        sound.playExclamation();
        this.trainerAlertNpc = npc;
        this.trainerAlertTimer = 45;

        // Trainer walks up to player, speaks, and initiates battle
        setTimeout(() => {
            this.trainerAlertNpc = null;
            this.startDialogue([npc.introText], () => {
                this.startTrainerBattle(npc);
            });
        }, 800);
    }

    // =========================================================================
    // MAP TRANSITIONS & WARPS
    // =========================================================================
    transitionToMap(mapId, targetX, targetY) {
        const targetMap = WORLD_MAPS[mapId];
        if (!targetMap) {
            console.error('Unknown mapId:', mapId);
            return;
        }

        this.startFade(1.0, 15, () => {
            try {
                this.currentMap = targetMap;
                this.player.mapId = mapId;
                this.player.x = targetX;
                this.player.y = targetY;
                this.player.targetX = targetX;
                this.player.targetY = targetY;
                this.player.isMoving = false;
                this.player.moveProgress = 0;

                // Position partner right behind player
                let px = targetX;
                let py = targetY;
                if (this.player.direction === 'down') py = Math.max(0, py - 1);
                else if (this.player.direction === 'up') py = Math.min(targetMap.height - 1, py + 1);
                else if (this.player.direction === 'right') px = Math.max(0, px - 1);
                else if (this.player.direction === 'left') px = Math.min(targetMap.width - 1, px + 1);

                if (this.partner) {
                    this.partner.x = px;
                    this.partner.y = py;
                    this.partner.targetX = px;
                    this.partner.targetY = py;
                    this.partner.direction = this.player.direction;
                    this.partner.isMoving = false;
                    this.partner.moveProgress = 0;
                }

                if (sound && targetMap.bgm) {
                    sound.playMusic(targetMap.bgm);
                }
                this.showLocationBanner(targetMap.name);
            } catch (err) {
                console.error('Error during map transition:', err);
            } finally {
                this.startFade(0, 15);
            }
        });
    }

    startFade(targetAlpha, speed, callback = null) {
        this.fadeTarget = targetAlpha;
        this.fadeCallback = callback;
    }

    // =========================================================================
    // BATTLES & ENCOUNTERS
    // =========================================================================
    triggerWildEncounter() {
        sound.playEncounter();
        const encList = this.currentMap.encounters;
        const totalWeight = encList.reduce((sum, e) => sum + e.weight, 0);
        let rand = Math.random() * totalWeight;
        let chosenEnc = encList[0];

        for (const e of encList) {
            if (rand < e.weight) {
                chosenEnc = e;
                break;
            }
            rand -= e.weight;
        }

        const level = Math.floor(Math.random() * (chosenEnc.maxLevel - chosenEnc.minLevel + 1)) + chosenEnc.minLevel;
        const wildCreature = createCreature(chosenEnc.species, level);

        this.startFade(1.0, 10, () => {
            this.startWildBattle(wildCreature);
            this.startFade(0, 10);
        });
    }

    startWildBattle(wildCreature) {
        this.state = GAME_STATES.BATTLE;
        this.battle = new Battle(this, {
            isTrainer: false,
            wildCreature: wildCreature
        });
    }

    startTrainerBattle(trainerNpc) {
        sound.playEncounter();
        const partyInstances = trainerNpc.party.map(p => createCreature(p.species, p.level));
        const trainerObj = {
            ...trainerNpc,
            party: partyInstances
        };

        this.startFade(1.0, 10, () => {
            this.state = GAME_STATES.BATTLE;
            this.battle = new Battle(this, {
                isTrainer: true,
                trainer: trainerObj
            });
            this.startFade(0, 10);
        });
    }

    exitBattle(evolveQueue = []) {
        this.battle = null;

        if (evolveQueue && evolveQueue.length > 0) {
            // Trigger post-battle evolution scene
            const nextEvolving = evolveQueue.shift();
            this.state = GAME_STATES.EVOLUTION;
            this.evolution = new EvolutionScene(this, nextEvolving, () => {
                this.exitBattle(evolveQueue);
            });
            return;
        }

        // Return to Overworld
        this.state = GAME_STATES.OVERWORLD;
        sound.playMusic(this.currentMap.bgm);
    }

    // =========================================================================
    // SAVE / LOAD SYSTEM (localStorage + JSON)
    // =========================================================================
    saveGame() {
        const saveData = {
            player: this.player,
            pokedex: this.player.pokedex,
            inventory: this.player.inventory,
            money: this.player.money,
            badges: this.player.badges,
            party: this.player.party,
            pcBox: this.player.pcBox,
            mapId: this.currentMap.id,
            timestamp: Date.now()
        };
        try {
            localStorage.setItem('monster_emerald_save', JSON.stringify(saveData));
            console.log('Saved game successfully.');
        } catch (e) {
            console.error('Failed to save to localStorage:', e);
        }
    }

    loadGame() {
        try {
            const raw = localStorage.getItem('monster_emerald_save');
            if (raw) {
                const data = JSON.parse(raw);
                if (data && data.player && Array.isArray(data.player.party)) {
                    this.player = Object.assign(this.player, data.player);
                    if (data.mapId && WORLD_MAPS[data.mapId]) {
                        this.currentMap = WORLD_MAPS[data.mapId];
                    }
                    if (!this.player.party || this.player.party.length === 0) {
                        this.player.hasChosenStarter = false;
                    }
                    if (!this.player.inventory || !this.player.inventory.poke_ball) {
                        this.player.inventory = {
                            'poke_ball': 15,
                            'great_ball': 5,
                            'ultra_ball': 2,
                            'potion': 10,
                            'super_potion': 3,
                            'revive': 3,
                            'rare_candy': 2
                        };
                    }
                    if (this.state === GAME_STATES.OVERWORLD) {
                        this.showLocationBanner(this.currentMap.name);
                    }
                    console.log('Loaded game successfully.');
                }
            }
        } catch (e) {
            console.error('Failed to load save:', e);
            try { localStorage.removeItem('monster_emerald_save'); } catch(_) {}
        }
    }

    // =========================================================================
    // MAIN GAME LOOP & RENDERING
    // =========================================================================
    gameLoop(timestamp) {
        this.lastTime = timestamp;

        try {
            this.update();
            this.render();
        } catch (err) {
            console.error('Frame error in gameLoop:', err);
        }

        requestAnimationFrame((t) => this.gameLoop(t));
    }

    update() {
        // Fade handling
        if (this.fadeAlpha < this.fadeTarget) {
            this.fadeAlpha = Math.min(this.fadeTarget, this.fadeAlpha + 0.05);
            if (this.fadeAlpha >= this.fadeTarget && this.fadeCallback) {
                const cb = this.fadeCallback;
                this.fadeCallback = null;
                cb();
            }
        } else if (this.fadeAlpha > this.fadeTarget) {
            this.fadeAlpha = Math.max(this.fadeTarget, this.fadeAlpha - 0.05);
        }

        // State Machine Update
        if (this.state === GAME_STATES.TITLE || this.state === GAME_STATES.STARTER_SELECT) {
            this.titleBlink++;
        } else if (this.state === GAME_STATES.OVERWORLD) {
            this.updateOverworld();
        } else if (this.state === GAME_STATES.BATTLE) {
            this.battle.update();
        } else if (this.state === GAME_STATES.EVOLUTION) {
            this.evolution.update();
        } else if (this.state === GAME_STATES.MENU) {
            this.menu.update();
        }
    }

    render() {
        this.ctx.imageSmoothingEnabled = false;
        this.ctx.clearRect(0, 0, this.width, this.height);

        // Always keep crisp DOM starter overlay in sync with game state
        this.syncStarterOverlay();

        if (this.state === GAME_STATES.TITLE) {
            this.renderTitleScreen();
        } else if (this.state === GAME_STATES.STARTER_SELECT) {
            const starterDom = document.getElementById('starter-select-overlay');
            if (!starterDom) {
                this.renderStarterSelect();
            }
        } else if (this.state === GAME_STATES.BATTLE) {
            this.battle.render(this.ctx);
        } else if (this.state === GAME_STATES.EVOLUTION) {
            this.evolution.render(this.ctx);
        } else {
            // Overworld (and Menu / Dialogue overlay)
            this.renderOverworld();

            if (this.state === GAME_STATES.MENU) {
                this.menu.render(this.ctx);
            } else if (this.state === GAME_STATES.DIALOGUE) {
                this.renderDialogueBox();
            }
        }

        // Screen Fade overlay
        if (this.fadeAlpha > 0) {
            this.ctx.fillStyle = `rgba(0, 0, 0, ${this.fadeAlpha})`;
            this.ctx.fillRect(0, 0, this.width, this.height);
        }
    }

    // --- TITLE SCREEN RENDER (Polished Emerald Edition) ---
    renderTitleScreen() {
        const t = this.titleBlink;
        const ctx = this.ctx;

        // 1. Rich twilight-to-emerald sky gradient
        const sky = ctx.createLinearGradient(0, 0, 0, 118);
        sky.addColorStop(0, '#04120C');
        sky.addColorStop(0.35, '#092B1C');
        sky.addColorStop(0.72, '#135736');
        sky.addColorStop(1, '#269156');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, 240, 118);

        // 2. Twinkling stars in upper sky
        const stars = [
            [18, 12], [44, 24], [72, 10], [108, 18], [148, 8], [182, 22], [216, 14],
            [28, 42], [62, 36], [198, 40], [228, 34], [14, 62], [212, 60], [92, 28]
        ];
        stars.forEach(([sx, sy], i) => {
            const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.05 + i * 1.7));
            ctx.fillStyle = `rgba(210, 255, 225, ${tw.toFixed(2)})`;
            const sz = (i % 4 === 0 && tw > 0.7) ? 2 : 1;
            ctx.fillRect(sx, sy, sz, sz);
        });

        // 3. Soft emerald aurora glow rays behind Rayquaza
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const aura = ctx.createRadialGradient(120, 72, 4, 120, 72, 68);
        const pulse = 0.22 + 0.08 * Math.sin(t * 0.06);
        aura.addColorStop(0, `rgba(96, 255, 160, ${pulse.toFixed(2)})`);
        aura.addColorStop(0.55, `rgba(38, 190, 105, ${(pulse * 0.45).toFixed(2)})`);
        aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = aura;
        ctx.fillRect(40, 4, 160, 136);
        ctx.restore();

        // 4. Distant Hoenn mountain range silhouettes
        ctx.fillStyle = '#0D3824';
        ctx.beginPath();
        ctx.moveTo(0, 118);
        ctx.lineTo(0, 96);
        ctx.lineTo(28, 78);
        ctx.lineTo(54, 92);
        ctx.lineTo(86, 74);
        ctx.lineTo(120, 88);
        ctx.lineTo(154, 72);
        ctx.lineTo(186, 90);
        ctx.lineTo(214, 76);
        ctx.lineTo(240, 94);
        ctx.lineTo(240, 118);
        ctx.closePath();
        ctx.fill();

        // 5. Shimmering ocean / horizon strip
        const sea = ctx.createLinearGradient(0, 116, 0, 160);
        sea.addColorStop(0, '#0C4630');
        sea.addColorStop(0.4, '#082E20');
        sea.addColorStop(1, '#04140E');
        ctx.fillStyle = sea;
        ctx.fillRect(0, 116, 240, 44);

        // Horizon light shimmer line
        ctx.fillStyle = 'rgba(130, 255, 185, 0.35)';
        ctx.fillRect(0, 116, 240, 1);
        for (let i = 0; i < 10; i++) {
            const wy = 120 + i * 3.5;
            const ww = 18 + (i * 5) % 26;
            const wx = Math.floor((i * 41 + t * (0.25 + (i % 3) * 0.1)) % 260) - 18;
            ctx.fillStyle = `rgba(110, 245, 168, ${(0.22 - i * 0.015).toFixed(2)})`;
            ctx.fillRect(wx, wy, ww, 1);
        }

        // 6. Floating Emerald Rayquaza centerpiece with contact aura ring
        const bob = Math.sin(t * 0.065) * 3.5;
        ctx.save();
        ctx.strokeStyle = 'rgba(110, 255, 175, 0.32)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(120, 74 + bob * 0.3, 44 + Math.sin(t * 0.04) * 2, 12, -0.08, 0, Math.PI * 2);
        ctx.stroke();

        const raySprite = sprites.getCreatureSprite('Rayquaza', false);
        ctx.drawImage(raySprite, 0, 0, 64, 64, 82, Math.round(38 + bob), 76, 76);

        // Orbiting emerald sparkles
        for (let i = 0; i < 5; i++) {
            const ang = t * 0.04 + i * (Math.PI * 2 / 5);
            const sx = 120 + Math.cos(ang) * 44;
            const sy = 76 + bob + Math.sin(ang) * 14;
            ctx.fillStyle = i % 2 === 0 ? '#F8F078' : '#7CFFB8';
            ctx.fillRect(Math.round(sx), Math.round(sy), 2, 2);
        }
        ctx.restore();

        // 7. Emblem Logo: MONSTER EMERALD
        ctx.textAlign = 'center';
        ctx.font = 'bold 18px "Segoe UI", Arial, sans-serif';
        // Outer dark drop shadow
        ctx.fillStyle = '#041A0F';
        ctx.fillText('MONSTER EMERALD', 121.5, 29.5);
        // Gold bevel outline
        ctx.strokeStyle = '#0A3B20';
        ctx.lineWidth = 3;
        ctx.strokeText('MONSTER EMERALD', 120, 28);
        // Emerald-gold gradient fill
        const logoGrad = ctx.createLinearGradient(0, 12, 0, 32);
        logoGrad.addColorStop(0, '#FFF59D');
        logoGrad.addColorStop(0.45, '#5CF8A2');
        logoGrad.addColorStop(1, '#19A65A');
        ctx.fillStyle = logoGrad;
        ctx.fillText('MONSTER EMERALD', 120, 28);

        // Clean subtitle ribbon
        ctx.fillStyle = 'rgba(10, 42, 25, 0.8)';
        ctx.fillRect(62, 34, 116, 11);
        ctx.strokeStyle = '#48D878';
        ctx.lineWidth = 1;
        ctx.strokeRect(62, 34, 116, 11);
        ctx.fillStyle = '#E8FFF0';
        ctx.font = 'bold 6.5px "Segoe UI", Arial, sans-serif';
        ctx.fillText('HOENN ADVENTURE EDITION', 120, 42);

        // Only draw canvas start button if the DOM overlay button is already hidden
        const startOverlay = document.getElementById('start-overlay');
        if (!startOverlay || startOverlay.style.display === 'none') {
            const btnX = 68, btnY = 122, btnW = 104, btnH = 19;
            ctx.fillStyle = '#0D4A28';
            ctx.fillRect(btnX, btnY + 2, btnW, btnH);
            ctx.fillStyle = '#25B864';
            ctx.fillRect(btnX, btnY, btnW, btnH);
            ctx.strokeStyle = '#F8E860';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(btnX, btnY, btnW, btnH);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 8.5px "Segoe UI", Arial, sans-serif';
            ctx.fillText('▶ START GAME', 120, btnY + 12.5);
        }

        // Subtle footer credit
        ctx.fillStyle = 'rgba(160, 224, 185, 0.72)';
        ctx.font = 'bold 6px "Segoe UI", Arial, sans-serif';
        ctx.fillText('© 2026 MONSTER EMERALD', 120, 155);
        ctx.textAlign = 'left';
    }

    // --- STARTER SELECTION RENDER ---
    renderStarterSelect() {
        this.ctx.fillStyle = '#10281C';
        this.ctx.fillRect(0, 0, 240, 160);

        // Header Banner
        this.ctx.fillStyle = '#0E341C';
        this.ctx.fillRect(8, 6, 224, 22);
        this.ctx.strokeStyle = '#48D878';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(8, 6, 224, 22);

        this.ctx.fillStyle = '#FFFFFF';
        this.ctx.font = 'bold 8.5px "Segoe UI", Arial, sans-serif';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('PROF. BIRCH: CHOOSE YOUR PARTNER POKÉMON!', 120, 20);
        this.ctx.textAlign = 'left';

        // 3 Starter Cards
        const chosen = this.starterOptions[this.starterIndex];
        const spec = SPECIES[chosen];
        const typeColors = {
            GRASS: '#3AA84D', FIRE: '#E86820', WATER: '#3088E8',
            ELECTRIC: '#E8B810', NORMAL: '#909070', POISON: '#9840A0'
        };

        for (let i = 0; i < 3; i++) {
            const bx = 43 + i * 76;
            const by = 32;
            const isSelected = i === this.starterIndex;
            const sName = this.starterOptions[i];
            const sSpec = SPECIES[sName];
            const accent = (sSpec && sSpec.types && typeColors[sSpec.types[0]]) || '#48D878';

            // Soft drop shadow
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
            this.ctx.fillRect(bx - 32, by + 2, 66, 52);

            // Card background & 3D bevel
            this.ctx.fillStyle = isSelected ? '#FFFFFF' : '#143022';
            this.ctx.fillRect(bx - 33, by, 66, 52);
            this.ctx.strokeStyle = isSelected ? '#F8D030' : '#2A5A40';
            this.ctx.lineWidth = isSelected ? 2.5 : 1;
            this.ctx.strokeRect(bx - 33, by, 66, 52);

            // Colored top accent bar per elemental type
            this.ctx.fillStyle = accent;
            this.ctx.fillRect(bx - 32, by + 1, 64, 3);

            // Starter 2D Sprite (centered nicely)
            const sSpr = sprites.getCreatureSprite(sName, false);
            const bob = isSelected ? Math.round(Math.sin(this.titleBlink * 0.1 + i) * 1) : 0;
            this.ctx.drawImage(sSpr, 0, 0, 64, 64, bx - 16, by + 3 + bob, 32, 32);

            // Name
            this.ctx.fillStyle = isSelected ? '#103820' : '#D0E8D8';
            this.ctx.font = 'bold 7.5px "Segoe UI", Arial, sans-serif';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(sName, bx, by + 40);

            // Status Badge on Card
            if (isSelected) {
                this.ctx.fillStyle = '#27AE60';
                this.ctx.fillRect(bx - 26, by + 43, 52, 7);
                this.ctx.fillStyle = '#FFFFFF';
                this.ctx.font = 'bold 5.5px "Segoe UI", Arial, sans-serif';
                this.ctx.fillText('✓ CHOSEN', bx, by + 48.5);
            } else {
                this.ctx.fillStyle = '#1D4530';
                this.ctx.fillRect(bx - 24, by + 43, 48, 7);
                this.ctx.fillStyle = '#8AB89A';
                this.ctx.font = 'bold 5.5px "Segoe UI", Arial, sans-serif';
                this.ctx.fillText('SELECT', bx, by + 48.5);
            }
            this.ctx.textAlign = 'left';
        }

        // Preview Box for currently selected starter
        const pBoxX = 8;
        const pBoxY = 88;
        const pBoxW = 224;
        const pBoxH = 66;

        this.ctx.fillStyle = '#FFFFFF';
        this.ctx.fillRect(pBoxX, pBoxY, pBoxW, pBoxH);
        this.ctx.strokeStyle = '#203848';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(pBoxX, pBoxY, pBoxW, pBoxH);

        // Creature Big Sprite
        const curSpr = sprites.getCreatureSprite(chosen, false);
        this.ctx.drawImage(curSpr, pBoxX + 4, pBoxY + 4, 58, 58);

        // Species name & Type badge
        this.ctx.fillStyle = '#1A252F';
        this.ctx.font = 'bold 9.5px "Segoe UI", Arial, sans-serif';
        this.ctx.fillText(`${spec.name}`, pBoxX + 66, pBoxY + 16);

        this.ctx.fillStyle = '#27AE60';
        this.ctx.font = 'bold 7.5px "Segoe UI", Arial, sans-serif';
        this.ctx.fillText(`Type: [${spec.types.join('/')}]   Lv. 5`, pBoxX + 130, pBoxY + 16);

        // Base Stats row
        this.ctx.font = 'bold 7px "Segoe UI", Arial, sans-serif';
        this.ctx.fillStyle = '#4B5563';
        this.ctx.fillText(`HP: ${spec.baseStats.hp}  ATK: ${spec.baseStats.attack}  DEF: ${spec.baseStats.defense}  SPD: ${spec.baseStats.speed}`, pBoxX + 66, pBoxY + 28);

        // DISPLAYED ACTION BUTTON: Start Adventure
        const btnX = pBoxX + 66;
        const btnY = pBoxY + 34;
        const btnW = 150;
        const btnH = 26;

        // Button shadow & container
        this.ctx.fillStyle = '#145A32';
        this.ctx.fillRect(btnX, btnY + 2, btnW, btnH);

        this.ctx.fillStyle = '#27AE60';
        this.ctx.fillRect(btnX, btnY, btnW, btnH);
        this.ctx.strokeStyle = '#1E8449';
        this.ctx.lineWidth = 1.5;
        this.ctx.strokeRect(btnX, btnY, btnW, btnH);

        // Button text & start icon
        this.ctx.fillStyle = '#FFFFFF';
        this.ctx.font = 'bold 8.5px "Segoe UI", Arial, sans-serif';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(`▶ START WITH ${chosen.toUpperCase()}`, btnX + btnW / 2, btnY + 16);
        this.ctx.textAlign = 'left';
    }

    // --- OVERWORLD CAMERA & TILEMAP RENDER ---
    renderOverworld() {
        const p = this.player;
        const tileSize = 16;

        // Camera center coordinates
        let camX = p.x * tileSize;
        let camY = p.y * tileSize;

        if (p.isMoving) {
            const prog = p.moveProgress;
            camX = (p.x * (1 - prog) + p.targetX * prog) * tileSize;
            camY = (p.y * (1 - prog) + p.targetY * prog) * tileSize;
        }

        const screenMidX = this.width / 2 - tileSize / 2;
        const screenMidY = this.height / 2 - tileSize / 2;
        const offsetX = Math.floor(screenMidX - camX);
        const offsetY = Math.floor(screenMidY - camY);

        const map = this.currentMap;

        // 1. Render Tiles
        for (let y = 0; y < map.height; y++) {
            for (let x = 0; x < map.width; x++) {
                const drawX = offsetX + x * tileSize;
                const drawY = offsetY + y * tileSize;

                // Frustum cull tiles outside screen
                if (drawX < -tileSize || drawX > this.width || drawY < -tileSize || drawY > this.height) {
                    continue;
                }

                const tileType = map.tiles[y][x];
                const tileCanvas = sprites.getTile(tileType);
                this.ctx.drawImage(tileCanvas, drawX, drawY);
            }
        }

        // 1.5 Render Ground Items
        if (map.items) {
            map.items.forEach(it => {
                if (!it.picked) {
                    const ix = offsetX + it.x * tileSize + 2;
                    const iy = offsetY + it.y * tileSize + 2;
                    if (ix >= -tileSize && ix <= this.width && iy >= -tileSize && iy <= this.height) {
                        const ballSpr = sprites.getPokeballSprite('poke_ball', 12);
                        this.ctx.drawImage(ballSpr, ix, iy);
                    }
                }
            });
        }

        // 2. Render NPCs
        map.npcs.forEach(npc => {
            const nx = offsetX + npc.x * tileSize;
            const ny = offsetY + npc.y * tileSize - 4; // slight height offset

            if (nx >= -tileSize && nx <= this.width && ny >= -tileSize && ny <= this.height) {
                const charSpr = sprites.getCharacterSprite(npc.sprite, npc.direction, 0);
                this.ctx.drawImage(charSpr, nx, ny);

                // Trainer "!" alert icon
                if (this.trainerAlertNpc === npc) {
                    this.ctx.fillStyle = '#E83020';
                    this.ctx.fillRect(nx + 4, ny - 10, 8, 8);
                    this.ctx.fillStyle = '#FFFFFF';
                    this.ctx.font = 'bold 7px "Segoe UI", Arial, sans-serif';
                    this.ctx.fillText('!', nx + 6, ny - 3);
                }
            }
        });

        // 2.5 Render Partner Pokémon Follower (Depth sorted with Player)
        const renderPartner = () => {
            if (this.player.party && this.player.party.length > 0 && this.partner) {
                const partnerPkmn = this.player.party[0];
                const pt = this.partner;
                const partScreenX = offsetX + (pt.isMoving ? (pt.x * (1 - pt.moveProgress) + pt.targetX * pt.moveProgress) * tileSize : pt.x * tileSize);
                const partScreenY = offsetY + (pt.isMoving ? (pt.y * (1 - pt.moveProgress) + pt.targetY * pt.moveProgress) * tileSize : pt.y * tileSize) - 2;

                if (partScreenX >= -tileSize && partScreenX <= this.width && partScreenY >= -tileSize && partScreenY <= this.height) {
                    const partnerSpr = sprites.getPartnerSprite(partnerPkmn.species, pt.direction, pt.isMoving ? pt.step : 0);
                    this.ctx.drawImage(partnerSpr, partScreenX, partScreenY);

                    // Floating heart if petted!
                    if (pt.heartTimer > 0) {
                        pt.heartTimer--;
                        this.ctx.fillStyle = '#FF3860';
                        this.ctx.font = 'bold 9px "Segoe UI", Arial, sans-serif';
                        this.ctx.fillText('♥', partScreenX + 4, partScreenY - 4);
                    }
                }
            }
        };

        const partnerIsBehind = this.partner && this.partner.y < p.y;
        if (partnerIsBehind) renderPartner();

        // 3. Render Player Character
        const playerScreenX = offsetX + (p.isMoving ? (p.x * (1 - p.moveProgress) + p.targetX * p.moveProgress) * tileSize : p.x * tileSize);
        const playerScreenY = offsetY + (p.isMoving ? (p.y * (1 - p.moveProgress) + p.targetY * p.moveProgress) * tileSize : p.y * tileSize) - 4;

        const playerSpr = sprites.getCharacterSprite('player', p.direction, p.isMoving ? (p.step % 2 === 0 ? 1 : 2) : 0);
        this.ctx.drawImage(playerSpr, playerScreenX, playerScreenY);

        if (!partnerIsBehind) renderPartner();

        // 4. Tall Grass blades in front of player if standing in tall grass
        const standingTile = map.tiles[p.y][p.x];
        if (standingTile === TILE_TYPES.TALL_GRASS && !p.isMoving) {
            this.ctx.fillStyle = '#389828';
            this.ctx.fillRect(playerScreenX + 2, playerScreenY + 14, 12, 4);
        }

        // 5. Town & Route Location Banner
        this.renderLocationBanner();
    }

    // --- TOWN & ROUTE LOCATION BANNER ---
    showLocationBanner(mapName) {
        if (!mapName) return;
        const subtitles = {
            'Littleroot Town': 'A town that can\'t be shaded any hue.',
            'Route 101': 'Connecting Littleroot & Oldale',
            'Oldale Town': 'Where things start scarce & simple.',
            'Route 102': 'The winding path through the pond.',
            'Petalburg City': 'Where people mingle with nature.',
            'Petalburg Gym': 'Official Hoenn Balance Gym',
            'Route 104 (South)': 'Coastal beach & seaside breezes.',
            'Petalburg Woods': 'Deep forest of ancient trees.',
            'Route 104 (North)': 'The flower fields of Hoenn.',
            'Rustboro City': 'City of science & industry.',
            'Rustboro Gym': 'Official Hoenn Stone Gym',
            'Route 116': 'Rocky canyon to Rusturf Tunnel.',
            'Dewford Town': 'A tiny island in the blue sea.',
            'Dewford Gym': 'Official Hoenn Knuckle Gym',
            'Slateport City': 'Port of bustling markets & ocean waves.',
            'Route 110': 'The grand seaside Cycling Road.',
            'Mauville City': 'The bright city of grand crossroads.',
            'Mauville Gym': 'Official Hoenn Dynamo Gym',
            'Sky Pillar Shrine': 'Ancient dais beneath the ozone layer.'
        };

        const sub = subtitles[mapName] || 'Hoenn Region';
        this.locationBanner = {
            name: mapName.toUpperCase(),
            subtitle: sub,
            timer: 160,
            yOffset: -32
        };

        if (this._bannerTimeout) clearTimeout(this._bannerTimeout);
        const bannerEl = document.getElementById('location-banner-overlay');
        const nameEl = document.getElementById('location-banner-name');
        const subEl = document.getElementById('location-banner-sub');
        if (bannerEl && nameEl && subEl) {
            nameEl.textContent = mapName.toUpperCase();
            subEl.textContent = sub;
            bannerEl.classList.remove('show');
            void bannerEl.offsetWidth;
            bannerEl.classList.add('show');
            this._bannerTimeout = setTimeout(() => {
                bannerEl.classList.remove('show');
            }, 3500);
        }
    }

    renderLocationBanner() {
        const domBanner = document.getElementById('location-banner-overlay');
        if (domBanner) {
            // High-definition DOM banner overlay is the sole, clear banner.
            // Do not draw duplicate blurry canvas banner underneath.
            return;
        }
        if (!this.locationBanner || this.locationBanner.timer <= 0) return;
        const b = this.locationBanner;
        b.timer--;

        // Slide animation: 15 frames in, hold, 15 frames out
        if (b.timer > 145) {
            b.yOffset = -32 + ((160 - b.timer) / 15) * 38;
        } else if (b.timer < 15) {
            b.yOffset = 6 - ((15 - b.timer) / 15) * 38;
        } else {
            b.yOffset = 6;
        }

        const x = 6;
        const y = Math.floor(b.yOffset);
        const w = 158;
        const h = 26;

        this.ctx.save();
        // Drop shadow
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
        this.ctx.fillRect(x + 2, y + 2, w, h);

        // Emerald container
        this.ctx.fillStyle = '#0E341C';
        this.ctx.fillRect(x, y, w, h);
        this.ctx.strokeStyle = '#48D878';
        this.ctx.lineWidth = 1.5;
        this.ctx.strokeRect(x, y, w, h);

        // Gold corner accents
        this.ctx.fillStyle = '#F8D030';
        this.ctx.fillRect(x + 1, y + 1, 3, 3);
        this.ctx.fillRect(x + w - 4, y + 1, 3, 3);
        this.ctx.fillRect(x + 1, y + h - 4, 3, 3);
        this.ctx.fillRect(x + w - 4, y + h - 4, 3, 3);

        // Location Name
        this.ctx.fillStyle = '#FFFFFF';
        this.ctx.font = 'bold 8px "Segoe UI", Arial, sans-serif';
        this.ctx.fillText(b.name, x + 8, y + 11);

        // Subtitle / Route description
        this.ctx.fillStyle = '#98E8B0';
        this.ctx.font = 'bold 7px "Segoe UI", Arial, sans-serif';
        this.ctx.fillText(b.subtitle, x + 8, y + 20);

        this.ctx.restore();
    }

    // --- OVERWORLD DIALOGUE BOX ---
    renderDialogueBox() {
        const domOverlay = document.getElementById('dialogue-box-overlay');
        if (domOverlay) {
            // Crisp DOM overlay handles dialogue display in high-definition.
            // Do not draw duplicate blurry canvas text box.
            return;
        }

        this.ctx.fillStyle = '#203848';
        this.ctx.fillRect(0, 114, 240, 46);
        this.ctx.strokeStyle = '#5098B0';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(1, 115, 238, 44);

        this.ctx.fillStyle = '#F8F8F8';
        this.ctx.fillRect(4, 118, 232, 38);

        this.ctx.fillStyle = '#101010';
        this.ctx.font = 'bold 9px monospace';

        // Wrap text cleanly into up to 2 lines
        const words = (this.currentDialogueText || '').split(' ');
        let line1 = '';
        let line2 = '';
        for (const w of words) {
            if ((line1 + w).length <= 28) {
                line1 += (line1 ? ' ' : '') + w;
            } else {
                line2 += (line2 ? ' ' : '') + w;
            }
        }

        this.ctx.fillText(line1, 10, 131);
        if (line2) {
            this.ctx.fillText(line2, 10, 145);
        }

        // Blinking advance triangle
        if (Math.floor(Date.now() / 300) % 2 === 0) {
            this.ctx.fillStyle = '#D82818';
            this.ctx.beginPath();
            this.ctx.moveTo(226, 144);
            this.ctx.lineTo(232, 144);
            this.ctx.lineTo(229, 149);
            this.ctx.fill();
        }
    }
}

// Instantiate and launch single game instance (handles both before & after load)
function launchMonsterEmerald() {
    if (!window.__monsterEmeraldInstance) {
        window.game = new Game();
    }
}
if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', launchMonsterEmerald);
    window.addEventListener('load', launchMonsterEmerald);
} else {
    launchMonsterEmerald();
}
