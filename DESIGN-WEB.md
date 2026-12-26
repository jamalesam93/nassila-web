# Nassila website — design checklist

Extends [Nassila DESIGN.md](https://github.com/gsakkaf93/Nassila/blob/main/docs/DESIGN.md) Impeccable discipline to the public site.

## Ship

- **Editorial Studio palette (1:1 desktop parity):** Warm Alabaster (`#FAF7F0`) + Terracotta (`#BA4A1C`) in light mode; Deep Obsidian (`#101216`) + Warm Copper (`#E8834E`) in dark mode (`lib/tokens.css`)
- **Typography:** `EB Garamond` (classical press serif for Latin headlines & citations) + `Amiri` (classical Bulaq Press Arabic Naskh for Arabic display & citations) + `IBM Plex Sans` & `IBM Plex Sans Arabic` (crisp UI chrome) + monospace for DOIs and versions — zero `Times New Roman` or `Georgia` fallback leakage
- **Original press-engraving artwork (`public/media/art/`):** Bespoke Hero Splash, 7-medallion Calligraphy-Nib Ouroboros (matched Light + Dark renders), and the Obsidian Seven Brothers Frieze
- **Quiet, purposeful motion (`motion` v12 + SVG overlays):** Tracing ink pulse on the hero thread, illuminated medallion trace on the 7-brother Ouroboros, scroll-drawn frieze reveal — `prefers-reduced-motion` always honored
- **Bilingual EN/AR with native RTL:** Every illustration, hotspot, and section mirrors cleanly in Arabic

## Reject before merge

- Purple/blue gradient heroes, glassmorphism, neon glows, cyberpunk tropes
- Cluttered SaaS metric boxes, orbiting gadget tickers, or duplicate icon-card grids
- Inter/Arial/system-ui as the entire identity
- Uppercase tracked section eyebrows
- "Powered by AI" copy, sparkle icons, fake chat mockups
- Stock photos of researchers at laptops
- Stale Electron / v1.8 copy or outdated screenshots
