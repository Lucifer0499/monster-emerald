// =============================================================================
// Monster Emerald - Sprite Generator & 2D Online Pokémon Model Engine
// Loads official 2D Pokémon Emerald GBA models with offline pixel fallbacks
// =============================================================================

import { SPECIES, TYPE_COLORS } from './data.js';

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

export const sprites = new SpriteEngine();
