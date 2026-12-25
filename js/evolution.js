// =============================================================================
// Monster Emerald - Evolution Scene Engine
// Authentic GBA glowing silhouette morphing, particle effects, B-cancel, fanfare
// =============================================================================

import { SPECIES, MOVES, updateCreatureStats } from './data.js';
import { sound } from './audio.js';
import { sprites } from './sprites.js';

export class EvolutionScene {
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
