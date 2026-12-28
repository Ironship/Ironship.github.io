# Ironship.github.io — Aryo's portfolio

Hand-written, dependency-free dark studio portfolio for [Aryo / Ironship](https://github.com/Ironship).

Live at **https://ironship.github.io/** (GitHub Pages, served from `main`).

## Pages

| File | Contents |
|---|---|
| `index.html` | Hero with Word Hunter native KDE Glass showcase, pillar cards, featured software (Word Hunter & InSync Rower), WoW preview, toolbox and contact |
| `apps.html` | Word Hunter (1.3.x pure Rust/egui + KDE Glass screenshots), InSync Rower (BLE/CAN reverse engineering + Wear OS + offline range map), TelegramOSINTPolo |
| `wow.html` | Filterable showcase: DoesItDiePlus, the Pad Suite (PadBag/BagPad, PadBank/BankPad, PadMail/MailPad), QuestWordHunter, ClassicConsoleGamepadUI and small QoL addons — with verified CurseForge and GitHub links |
| `wow-addon-performance.html` | Technical deep dive: profiling all 94 WoW addon suites across Forever, Classic Era, and Retail, 52 performance PRs, 4 zoomable charts, maintainer review lessons, and 8 Lua 5.1 rules |
| `about.html` | Bio, developer card with pixel workshop scene, live GitHub repo stats, toolbox and transparency notes |

## Design & Technical Notes

- Pure HTML, CSS and progressive JavaScript — no frameworks, no build step, no trackers.
- Self-hosted fonts (`Inter`, `IBM Plex Mono`, `Pixelify Sans`) in `assets/fonts/`.
- Native `<dialog closedby="any">` screenshot lightbox (with Safari light-dismiss fallback), CSS scroll-driven progress bar, accessible category filtering, and cached live GitHub star/release hydration.
- Respects `prefers-reduced-motion` and keyboard focus visibility (`:focus-visible`).

## Run locally

Any static server works, e.g.:

```bash
python -m http.server 8000
# then open http://localhost:8000/
```

## Notes

- **BFF – Best Friends in Forever** and **Gather Labels** are upstream projects only forked here and are not showcased as original work.
- Private repositories are never linked from this site.
