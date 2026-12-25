# Monster Emerald (GBA Pokémon Emerald-Inspired Game)

**Monster Emerald** is a complete, standalone 16-bit retro RPG game built from scratch in HTML5 Canvas and JavaScript, modeled faithfully after **Pokémon Emerald (Game Boy Advance)**.

It features **official 2D Pokémon Emerald GBA sprite models** streamed from the PokéAPI / Pokémon Showdown high-speed CDN, real-time overworld partner Pokémon following & petting interaction, and a massive recreation of the Hoenn region with 23 interconnected maps and 4 Gym Leaders.

---

## 🎮 How to Play

### Option 1: Double-Click Standalone
Double-click `index.html` in your browser (Google Chrome, Microsoft Edge, or Firefox). The game is 100% self-contained with zero build dependencies!

### Option 2: One-Click Windows Launcher
Double-click `run_game.bat` in this folder. It starts a lightweight local server and immediately opens your browser to `http://localhost:8000`.

---

## 🕹️ Game Controls

| Action | Keyboard Controls | GBA Controller Equivalent |
| :--- | :--- | :--- |
| **Move Character** | `Arrow Keys` or `W, A, S, D` | D-Pad (Up, Down, Left, Right) |
| **A Button (Confirm / Talk / Attack)** | `Z` or `Enter` | **A Button** |
| **Interact / Pet Partner Pokémon** | `Z` (or click directly on your Pokémon) | **A Button** |
| **B Button (Cancel / Running Shoes)** | `X` or `Shift` (Hold to run!) | **B Button** |
| **Start (In-Game Menu)** | `Enter` or `Space` or `Escape` | **START Button** |
| **Select / Location Banner** | `Right Shift` or `R` | **SELECT Button** |
| **Toggle Audio Mute** | `M` (or click Toolbar) | Volume |
| **Fullscreen** | `F` (or click Toolbar) | Display |

---

## ✨ Features & Game Systems

### 1. Official 2D Pokémon Emerald Models
- High-fidelity official 2D Pokémon Emerald sprites (front and back battle views) loaded directly with nearest-neighbor pixel preservation.
- Full offline fallback renderer ensuring 100% playability regardless of network status.

### 2. Overworld Partner Pokémon & Interactions
- **Walking Partner**: The lead Pokémon in your party walks right behind you in the overworld!
- **Partner Interaction**: Press `Z` or click on your partner Pokémon to talk to them, check their mood, and pet them (heart emote + happiness boost!).
- **Overworld Pokémon NPCs**: Talk to Pokémon in towns and routes:
  - Mom's **Skitty** purring on the rug in Littleroot Town.
  - **Poochyena** wagging its tail in Littleroot.
  - **Wingull** splashing by the pond in Oldale Town.
  - **Slakoth** taking a peaceful nap in Petalburg City.
  - **Peeko the Wingull** with Mr. Briney at the Route 104 beach.
  - **Shroomish** sprinkling spores in Petalburg Woods.
  - **Makuhita** practicing sumo strikes on Dewford Island.
  - **Marill** bouncing on its bubble tail in Slateport City.
  - **Electrike** sparking with static energy on Route 110.
  - **Magnemite** humming with electricity in Mauville City.
  - Ancient Sky Dragon **Rayquaza** atop Sky Pillar Shrine!

### 3. Expanded Hoenn Region (23 Interconnected Maps)
1. **Littleroot Town**: Player's House (Mom heals your team!), Prof. Birch's Lab.
2. **Route 101**: Tall grass patches with wild Poochyena, Zigzagoon, Wurmple, Taillow.
3. **Oldale Town**: Pokémon Center (Nurse Joy heals), Poké Mart (buy balls and potions).
4. **Route 102**: Trainers (Calvin, Rick) with line-of-sight `!` alert triggers, wild Ralts.
5. **Petalburg City**: Center, lake, resident, and Petalburg Gym.
6. **Petalburg Gym**: Gym Leader Norman! Defeat him to claim the **Balance Badge** and a **Master Ball**.
7. **Route 104 (South)**: Sandy beach, ocean, Mr. Briney's Cottage, and boat dock.
8. **Petalburg Woods**: Bug Catchers, Team Aqua Grunt encounter, wild Shroomish, Slakoth.
9. **Route 104 (North)**: Pretty Petal Flower Shop, flower fields, bridge to Rustboro.
10. **Rustboro City**: Devon Corporation HQ, Pokémon Center, Poké Mart, Trainer School.
11. **Rustboro Gym**: Gym Leader Roxanne! Rock-type battle to earn the **Stone Badge**.
12. **Route 116**: Rocky canyon valley toward Rusturf Tunnel, wild Whismur, Skitty, Nincada.
13. **Dewford Town**: Island paradise, sandy beach, Mr. Briney's boat dock.
14. **Dewford Gym**: Gym Leader Brawly! Fighting-type battle to earn the **Knuckle Badge**.
15. **Slateport City**: Harbor, Oceanic Museum, open-air Market, Pokémon Center, Poké Mart.
16. **Route 110 (Cycling Road)**: Seaside highway, wild Electrike, Plusle, Minun, Triathlete Alyssa.
17. **Mauville City**: Central crossroads metropolis, Bike Shop, Game Corner, Mauville Gym.
18. **Mauville Gym**: Gym Leader Wattson! Electric-type battle to earn the **Dynamo Badge**.
19. **Sky Pillar Shrine**: Face the legendary ancient dragon **Rayquaza (Level 50)**!

### 4. Turn-Based Battle Engine (GBA Emerald Formula)
- Authentic physical/special damage formulas with STAB (Same-Type Attack Bonus) and critical hits.
- Full 18-type effectiveness chart (*Super Effective* `2x`, *Not Very Effective* `0.5x`, *Immune* `0x`).
- Status conditions: **Burn**, **Paralysis**, **Sleep**, **Poison**.
- Dynamic catching probability with 3-wiggle Pokéball animation.
- Post-battle Evolution sequence with silhouette glow and B-button cancellation.

### 5. Start Menu & Subsystems
- **Pokédex**: Track 47+ Pokémon species, base stats, lore, height, weight, and hear their cries.
- **Party**: Inspect up to 6 creatures, health, moves, switch battle order, and use items.
- **Bag**: Categorized inventory for Poké Balls, Potions, Revives, Status Heals, and Rare Candies.
- **Trainer Card**: Displays your Name, Money, Pokédex count, and all 4 earned Gym Badges (**Stone**, **Knuckle**, **Dynamo**, **Balance**).
- **Save / Load**: Auto-saves to browser storage (`localStorage`), plus one-click JSON export/import.
