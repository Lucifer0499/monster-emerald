// =============================================================================
// Monster Emerald - Battle Engine (Turn System, Moves, HP, Catching, Level-Up)
// Authentic GBA Mechanics (Physical/Special, Type Effectiveness, Catch Formula)
// =============================================================================

import { SPECIES, MOVES, ITEMS, TYPE, TYPE_CHART, TYPE_COLORS, calculateStat, getExpForLevel, getEffectiveness, updateCreatureStats } from './data.js';
import { sound } from './audio.js';
import { sprites } from './sprites.js';

// =============================================================================
// Monster Emerald - Battle Engine
// Authentic GBA Turn-Based Combat, Animations, Damage Formulas, EXP & Catching
// =============================================================================


export const BATTLE_STATES = {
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

export class Battle {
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
