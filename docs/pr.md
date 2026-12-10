# Figma clean-up: all screens on local tokens, Explore cards, Filter Chip states

## What changed
- **Map colours:** the 04 Map drawing is linked to `map/*` (land, building, road-major and the new `map/water/default`). In code the drawing is an inline SVG (`src/pages/MapDrawing.tsx`) that uses only token names; `public/map/map-drawn.svg` is removed.
- **Recentre in Dark:** 04 Map was linked to variables from an old remote library, with explicit modes set on two old collections. Recentre, the labels, the screen fill and the Home Indicator are relinked to local variables, the old modes are cleared, and Recentre's overrides are reset to the Icon Button. Code already used `IconButton` with tokens.
- **01 Welcome and 03 Search results:** relinked from the old remote library to local variables (colour, size, effects and text: family, style, size and line height), and the old explicit modes are cleared. The Search results bottom fade now ends in `background/canvas/default`, so it darkens in Dark.
- **Map Price Pin `Selected=True`:** a 1 pt inside border in its own fill (`background/brand/solid/default`, `border-width/sm`), so it is 102 × 50 like `Selected=False`, as in code.
- **02 Explore:** the two drawn cards are `Stay Card` instances, and the screen is relinked to local variables.
- **Filter Chip:** a `State` property (Default, Hover, Pressed, Focus, Disabled) for both Selected values, from the state tokens. Code gains Disabled and `data-state` hooks for the showcase. Pressed moves to `background/secondary/pressed`, because `background/primary/pressed` is an 8% white overlay in Dark and left the chip see-through.
- **Docs:** `docs/filter-chip-check.md` (new), `docs/map-price-pin-check.md`, `docs/stay-card-check.md`, `docs/component-registry.md`, Known gaps in `CLAUDE.md`, `CHANGELOG.md`.

## Why
These were the open items from the Map PR: parts of 04 Map stayed light in Dark, the pin changed size when selected, Explore did not use the Stay Card component, and Filter Chip states existed only in code.

## How it was checked
- Figma, Light and Dark (on temporary copies, deleted after): 01 Welcome, 02 Explore, 03 Search results, 04 Map, the Filter Chip set and the Map Price Pin set.
- Scan of all four screens: no remote variable left, apart from the iOS status bar kit colour.
- Browser, Light and Dark: `#map`, `#explore` and the Filter Chip states on the Components page.
- `npm run tokens` and `npm run build` (with `check:tokens`) pass.
- One `@reviewer` pass on the changed docs, tokens and CSS.

## Not done
- The first Search results row (Bayt Al Bahr) shows no photo in Figma exports; the image fill is present but doesn't render.
- Filter Chip differs between Figma and code in border, inline padding, label size and gloss (listed in `docs/filter-chip-check.md`).
- Map drawing stroke weights are typed; rule 4 needs to say whether map geometry is exempt.
- The other `map/*` descriptions predate this change and give no real example (rule 2).

🤖 Generated with [Claude Code](https://claude.com/claude-code)
