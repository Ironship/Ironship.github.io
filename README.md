# Ironship.github.io — Aryo's portfolio

Hand-written, dependency-free pixel-art portfolio for [Aryo / Ironship](https://github.com/Ironship).

Live at **https://ironship.github.io/** (GitHub Pages, served from `main`).

## Pages

| File | Contents |
|---|---|
| `index.html` | Hero with an animated pixel-art SVG scene, Word Hunter & InSync Rower features, WoW preview, toolbox, contact |
| `apps.html` | Word Hunter (screenshots), InSync Rower (EN phone mocks), Telegram OSINT exporter |
| `wow.html` | DoesItDiePlus, the Pad Suite (PadBag / PadBank / PadMail mocks), QuestWordHunter, ClassicConsoleGamepadUI, Fishing Companion (private, shown as mock design study), small addons |
| `about.html` | Bio, player card, stats, toolbox, credits |

## Design

- Pure HTML/CSS/JS — no frameworks, no build step, no trackers.
- Self-hosted fonts (Pixelify Sans, Silkscreen, Inter, IBM Plex Mono) in `assets/fonts/`.
- Hard-shadow “pixel window” cards, stepped borders, `image-rendering: pixelated` imagery.
- Screenshots are WebP in `assets/shots/`; UI mocks are clearly labelled as such.
- Respects `prefers-reduced-motion` and keyboard focus visibility.

## Run locally

Any static server works, e.g.:

```bash
python -m http.server 8000
# then open http://localhost:8000/
```

## Notes

- **BFF – Best Friends in Forever is not showcased here** — that addon is an upstream project I only fork; it is not my work.
- Fishing Companion is private-use and not distributed; it appears only as a labelled UI-mock design study.
