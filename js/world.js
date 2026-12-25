// =============================================================================
// Monster Emerald - Complete Hoenn Region World Maps, Tiles, NPCs & Warps
// Includes: Littleroot, Route 101, Oldale, Route 102, Petalburg City, Petalburg Gym,
// Route 104 (South & North), Petalburg Woods, Rustboro City, Rustboro Gym (Roxanne),
// Route 116, Dewford Town, Dewford Gym (Brawly), Slateport City, Route 110,
// Mauville City, Mauville Gym (Wattson), and Sky Pillar Shrine (Rayquaza)
// =============================================================================

export const TILE_TYPES = {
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
export function isTileSolid(tileType) {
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
export const WORLD_MAPS = {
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
