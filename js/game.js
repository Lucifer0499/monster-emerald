// =============================================================================
// Monster Emerald - Main Game Engine & Controller
// Overworld Engine, Grid Movement, Warps, Encounters, Trainer Sights, Save/Load
// =============================================================================

import { SPECIES, createCreature, ITEMS } from './data.js';
import { sound } from './audio.js';
import { sprites } from './sprites.js';
import { WORLD_MAPS, isTileSolid, TILE_TYPES } from './world.js';
import { Battle } from './battle.js';
import { EvolutionScene } from './evolution.js';
import { MenuSystem } from './menu.js';

export const GAME_STATES = {
    TITLE: 'TITLE',
    OVERWORLD: 'OVERWORLD',
    STARTER_SELECT: 'STARTER_SELECT',
    BATTLE: 'BATTLE',
    EVOLUTION: 'EVOLUTION',
    MENU: 'MENU',
    DIALOGUE: 'DIALOGUE'
};

export class Game {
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
