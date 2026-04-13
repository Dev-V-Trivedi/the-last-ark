# PRD — The Last Ark: Survive the Sea
## Official Game Website

**Project Type:** Game Marketing Website (Portfolio / Potential Client Pitch)  
**Agency:** Hikari Webworks  
**Version:** 1.0  
**Date:** April 2026

---

## 1. Executive Summary

A high-end, cinematic single-page marketing website for *The Last Ark: Survive the Sea* — a post-apocalyptic naval warfare strategy game. The goal is to convert visitors into downloads via an immersive, story-driven web experience that mirrors the atmosphere of the game itself.

This is being built as a Hikari Webworks portfolio piece, targeting future game developer and entertainment clients.

---

## 2. Goals & Success Metrics

| Goal | Metric |
|---|---|
| Showcase Hikari's frontend capability | Add to portfolio |
| Drive app downloads | CTA click-through rate |
| Communicate game's atmosphere | Time on page > 2 mins |
| Rank for game-related searches | SEO-ready markup |

---

## 3. Target Audience

- **Primary:** Mobile strategy gamers, 18-35, naval/military game enthusiasts
- **Secondary:** Game developers evaluating Hikari Webworks for future work
- **Tertiary:** Journalists / Content creators covering mobile games

---

## 4. Site Architecture (Single Page)

```
/ (index.html)
├── Section 1 — HERO (Fullscreen cinematic)
├── Section 2 — LORE (Game world story)
├── Section 3 — FEATURES (What makes it unique)
├── Section 4 — FLEET (Ship showcase)
├── Section 5 — GAMEPLAY (Screenshots / trailer)
├── Section 6 — DOWNLOAD (App store CTAs)
└── Section 7 — FOOTER
```

---

## 5. Design Direction

### Aesthetic
**"Apocalyptic Ocean Command"** — cinematic, dark, militaristic, alive.  
Think *Call of Duty* meets *Subnautica* meets *World of Warships*.

### Color System
| Token | Hex | Usage |
|---|---|---|
| `--ocean-void` | `#040d1a` | Primary background |
| `--deep-navy` | `#071428` | Section backgrounds |
| `--ocean-blue` | `#0a4a7a` | Mid-tones |
| `--electric-cyan` | `#00d4ff` | Primary accent / CTAs |
| `--bioluminescent` | `#00ffcc` | Hover states / glow |
| `--fire-orange` | `#ff6600` | Secondary accent / warnings |
| `--gold` | `#ffd700` | Rankings / premium |
| `--fog-white` | `#c8e8f4` | Body text |

### Typography
| Role | Font | Weight |
|---|---|---|
| Display Title | Cinzel Decorative | 900 |
| Section Headers | Orbitron | 700 |
| Body / UI | Barlow Condensed | 400/600 |
| Accent Labels | Rajdhani | 600 |

### Motion Philosophy
- Page load: cinematic black-to-ocean reveal (1.2s)
- Hero: live animated ocean waves (canvas simulation)
- Scroll: parallax depth layers (foreground waves faster than background)
- Sections: IntersectionObserver fade-up reveals
- Hover: glow pulse on CTAs, scale on ship cards
- Title: military typewriter / glitch-in effect

---

## 6. Section Specs

### Section 1 — HERO
- Full viewport height
- Canvas-rendered animated ocean with realistic wave physics
- Particle system: rain + ocean spray
- Warship silhouette emerging from fog
- Main headline: "THE LAST ARK" (massive, glitched in)
- Sub: "Survive the Sea — Command. Conquer. Endure."
- Two CTAs: [Download on Google Play] [App Store]
- Animated scroll indicator

### Section 2 — LORE
- Left: atmospheric paragraph copy about the post-apocalyptic world
- Right: tilted map/world illustration (CSS clip-path design)
- Fog/mist overlay animation
- Parallax background layer

### Section 3 — FEATURES (Bento Grid)
Six feature cards in asymmetric bento layout:
1. Real-Time Strategy
2. 100+ Warships
3. GVG Legion War
4. Cross-Server PVP
5. Team PVE Raids
6. Global Leaderboard

Each card: icon + title + short description + glowing border on hover

### Section 4 — FLEET SHOWCASE
- Horizontal scroll strip (auto-play + mouse drag)
- 6 ship category cards: Destroyer, Cruiser, Battleship, Submarine, Carrier, Fighter
- Each card: ship silhouette SVG, name, class, brief spec
- Dark cards with cyan/orange accent details

### Section 5 — GAMEPLAY
- Video embed placeholder (YouTube trailer)
- Screenshot gallery: 3-column masonry grid
- Slight tilt/rotation on hover (CSS 3D transform)

### Section 6 — DOWNLOAD
- Fullscreen dark section with ocean texture
- Headline: "Your Fleet Awaits, Admiral."
- Both app store buttons (styled, not generic)
- Player count stat: "2M+ Admirals Worldwide"
- Rating display: ★★★★☆

### Section 7 — FOOTER
- Logo + tagline
- Nav links
- Social icons
- "Built by Hikari Webworks" credit (subtle)

---

## 7. Technical Specs

| Parameter | Spec |
|---|---|
| Type | Static HTML/CSS/JS (no framework) |
| Fonts | Google Fonts CDN |
| 3D / Animation | Vanilla Canvas API + CSS animations |
| Scroll FX | IntersectionObserver API |
| Performance target | LCP < 2.5s |
| Responsive | Mobile-first, breakpoints at 768px / 1200px |
| Browser support | Chrome, Safari, Firefox (last 2 versions) |

---

## 8. Content Requirements

| Item | Status |
|---|---|
| Game logo / wordmark | Placeholder (to be provided by client) |
| Ship artwork / screenshots | Placeholder (sourced from Play Store) |
| Game trailer URL | Placeholder |
| App Store URLs | Available (existing listing) |
| Copy / lore text | Hikari to draft |

---

## 9. Deliverables

- [ ] `index.html` — full single-page website
- [ ] `README.md` — handoff notes for client
- [ ] Figma mockup (optional, on request)

---

## 10. Timeline (Estimated)

| Phase | Task | Days |
|---|---|---|
| 1 | PRD sign-off + design direction | 1 |
| 2 | HTML/CSS structure + layout | 2 |
| 3 | Animations + canvas ocean | 2 |
| 4 | Content + copy polish | 1 |
| 5 | QA + responsive | 1 |
| **Total** | | **~7 days** |

---

## 11. Pricing (If Pitched as Client Work)

| Model | Amount |
|---|---|
| One-time build | ₹45,000 - ₹75,000 |
| Build + 3-month retainer (updates, hosting support) | ₹45,000 + ₹8,000/mo |
| White-label license to dev (they host + edit) | ₹90,000 flat |

---

*PRD drafted by Hikari Webworks — Dev Trivedi*
