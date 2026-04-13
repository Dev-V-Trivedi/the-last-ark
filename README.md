# The Last Ark: Survive the Sea - Official Website

Cinematic single-page marketing website implemented with Next.js (App Router), based on the PRD in `The-Last-Ark-PRD.md`.

## Stack

- Next.js 15
- React 19
- Vanilla Canvas API for hero ocean/rain animation
- CSS animations + IntersectionObserver for reveal/parallax feel

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
npm start
```

## Implemented PRD Sections

- Hero with animated ocean canvas, rain, warship silhouette, glitch-style title, dual CTA, scroll indicator
- Lore with atmospheric narrative and tilted tactical map panel
- Features bento-style grid (6 cards)
- Fleet showcase horizontal strip with ship classes
- Gameplay trailer placeholder + responsive screenshot-style grid
- Download conversion section with stats and rating
- Footer with links, social placeholders, and Hikari credit
- Strategy hub page with UAV, mastery, CIWS, and buff/debuff references
- Carrier setup page with equipment, aircraft, submarine, and chip guidance
- Webshop page configured for an official top-up link via `NEXT_PUBLIC_WEB_SHOP_URL`

## Content Placeholders To Replace

- Trailer embed in gameplay section
- Social URLs in footer
- Final app store deeplinks
- Final logo/wordmark and real gameplay assets
- Official webshop URL for the top-up page

## Accessibility & Performance Notes

- Semantic sectioning (`section`, `article`, `nav`, `footer`)
- Reduced motion support via `prefers-reduced-motion`
- Next.js font optimization using `next/font/google`

## File Map

- `app/layout.js`: fonts, metadata, root layout
- `app/page.js`: single-page content and animation logic
- `app/globals.css`: theme tokens, layout, animations, responsive styles
