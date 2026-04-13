# Original Image Generation Pack
## The Last Ark-style Animation Assets (Non-copy, production-safe)

Use these prompts to generate original assets inspired by the verified game themes (carrier warfare, naval fleets, fighter aircraft, RTS overlays) without copying official art.

## Global Prompt Rules

- Keep composition original.
- Do not include game logos, exact UI text, or copied HUD panels.
- Use naval realism + cinematic post-apocalyptic atmosphere.
- Prefer 16:9 for backgrounds, 1:1 or 4:5 for hero key art, PNG alpha for sprites.

## Style Tokens

- Palette:
  - Deep ocean #040d1a
  - Navy steel #071428
  - Tactical cyan #00d4ff
  - Warning orange #ff6600
  - Fog light #c8e8f4
- Mood: stormy, strategic, command-room intensity
- Lighting: backlit haze, volumetric fog, wet metal highlights
- Rendering: stylized-realistic, game key art quality

## 1) Hero Key Art (Warship + Cataclysm Sky)

Prompt:
"Original cinematic key art of a modern battleship cutting through rough ocean at dawn, massive explosion cloud on horizon, dramatic spray trails, volumetric fog, high dynamic range lighting, wet steel textures, post-apocalyptic naval warfare mood, no text, no logos, ultra-detailed, stylized-realistic, 8k"

Negative prompt:
"watermark, logo, text banner, copied game UI, low detail, blurry, cartoon"

Recommended output:
- 2048x2048 PNG (hero badge)
- 2560x1440 JPG (website hero background)

## 2) Carrier Deck Aircraft Staging

Prompt:
"Original top-angle aircraft carrier deck scene with attack helicopter, naval jets, deck crew silhouettes, yellow runway markings, tactical sunlight, ocean backdrop, military hardware details, cinematic composition, no text overlays, no branded insignia"

Negative prompt:
"existing game screenshot recreation, logo, HUD copy, labels, watermarks"

Recommended output:
- 1920x1080 JPG for section background
- 1600x900 PNG with alpha-masked aircraft variants

## 3) Fighter Squadron Over Storm Sea

Prompt:
"Four naval fighter aircraft flying low over stormy sea, carrier fleet below, missile contrails, teal-and-orange cinematic grade, dramatic clouds, atmospheric perspective, realistic motion blur, original composition, no logos"

Recommended output:
- 2560x1440 JPG for parallax mid-layer

## 4) Ship Class Cards (6 Variants)

Generate one per class:
- Destroyer
- Cruiser
- Battleship
- Submarine
- Carrier
- Fighter support wing

Prompt template:
"Original [CLASS] concept card render, isolated on dark transparent background, 3/4 angle, hard rim light cyan, orange technical accents, naval tactical style, high detail, no text, no insignia"

Recommended output:
- 1200x1200 PNG alpha

## 5) RTS Tactical Map Background

Prompt:
"Original holographic naval command map, ocean grid sectors, fleet route lines, radar sweeps, storm cells, cyan hologram glow on dark navy background, no readable text"

Recommended output:
- 2400x1350 JPG

## 6) Combat VFX Sheets For Web Animation

### A) Ocean spray burst sheet
Prompt:
"FX sprite sheet style, ocean spray bursts in 8 frames, transparent background, realistic foam and droplets, cool cyan highlights"
Output: 2048x256 PNG alpha

### B) Explosion plume sheet
Prompt:
"FX sprite sheet style, naval explosion fireball to smoke plume in 8 frames, transparent background, high contrast"
Output: 2048x256 PNG alpha

### C) Muzzle flash sheet
Prompt:
"Naval cannon muzzle flashes, 8-frame sprite sheet, transparent background, bright hot core and smoke edges"
Output: 2048x256 PNG alpha

## 7) UI Motif Pack (Original)

Prompt:
"Futuristic naval HUD kit, empty panels, stat bars, rank badges, radar rings, target brackets, cyan and orange accents, transparent background, no words"

Output:
- 4096x4096 PNG atlas

## Animation Layering Plan (for Next.js)

- Layer 1: far ocean matte (slow pan)
- Layer 2: storm cloud matte (subtle drift)
- Layer 3: fleet silhouettes (medium parallax)
- Layer 4: aircraft sprites (looped translation)
- Layer 5: spray/explosion sprite sheets (event driven)
- Layer 6: HUD motifs (blend mode screen)

## Safe Use Checklist

- Keep all generated images as original compositions.
- Avoid tracing or reconstructing exact screenshot layouts.
- Remove any accidental generated text that resembles known branding.
- Use references for mood, not replication.
