// =============================================================================
// Monster Emerald - UI Menus (Start Menu, Pokédex, Party Screen, Bag, Trainer Card, Shop, PC Box)
// Authentic GBA Emerald Interface & Navigation
// =============================================================================

import { SPECIES, ITEMS, TYPE_COLORS, calculateStat, getExpForLevel } from './data.js';
import { sound } from './audio.js';
import { sprites } from './sprites.js';

export class MenuSystem {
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
