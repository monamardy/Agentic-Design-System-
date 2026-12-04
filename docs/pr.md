# Finish Explore and build Search results and Welcome

## What changed
- **Explore** (`#explore`) is complete. The three placeholder notes are gone, replaced by the new **Search Field**, **Destination** and **Section Header** components, and the cards and destinations show the real photos from Figma (`public/photos/`).
- **Search results** (`#search`, Figma `121:5641`) is built from the new **Search Bar**, **Filter Chip** (`selected`, `showDropdown`) and **Stay Row** components. Below them are a count line, five results and a floating "Show map" Button (lg, Primary) over a fade into the canvas.
- **Welcome** (`#welcome`, Figma `121:5623`) has a hero photo with a scrim, the wordmark and tagline, three **Sign In Buttons** (Apple, Google, email) with the marks from Figma (`142:876`, `142:880`), "Explore first" and the terms line.
- **Seven new React components**, each with a story and a section on the Components page. Two icons are added: `chevron-left` and `chevron-down`.
- **Docs:** each component is in `docs/component-registry.md`, and `docs/patterns.md` now describes the Search results and Welcome screens.
- **Page frame:** the screens share one `DeviceFrame` (a page tool, not a product component), with links between the screens and the Light/Dark switch. Storybook now serves `public/`, so stories show the photos.

## Why
Every screen should be made only from system parts. Explore had three parts with no component, and Search results and Welcome had none of their own parts built. Each part is now a component with its tokens and usage written down, so a screen is just an arrangement of components.

## How it was checked
- **Build and token check:** `npm run build` passes. Every raw value left has a `raw-ok:` reason, and the ones with no token are listed in `docs/patterns.md`.
- **Looks:** all three screens were compared with their Figma frames in the browser, in Light and Dark. The console shows no errors.
- **System:** `@reviewer` checked the components, screens and docs against `CLAUDE.md`.

## Reviewer report
**Verdict: Fail on the first pass.** These findings are fixed in this branch:
- The Apple button lost its black fill on hover, so its white text became unreadable.
- Filter Chip and Sign In Button had no Hover or Pressed state. Both now take them from the state tokens.
- The selected Filter Chip border used a `background/*` token. It now uses `border/brand/default`.
- Filter Chip set `aria-haspopup` for a list that doesn't exist.
- An `aria-label` was ignored on a `span` in Stay Row.
- The docs gave the wrong greeting colour, didn't list the 120 and 50 layout values, and used old course wording.

These notes are left open:
- **Code-only components:** Search Field, Search Bar and Sign In Button are drawn in the Figma screens but aren't Figma components yet. Each is marked so in the registry.
- **Missing tokens:** there is no scrim token (the Welcome scrim is an unlinked fill in Figma) and no token for text on the black island fill. The Apple button uses `text/on-media/default`, because `text/primary/inverse` turns dark in Dark mode.
- **Nearest token used:** the wordmark is 36 / 44 in Figma and uses `headline-xs`. The Search Field shadow uses `effects/shadow-popover/default`, with spacing tokens for its offset and blur.
- **Name mismatch:** Stay Row's Figma `Title` is `name` in code, to match Stay Card.
- **States not designed:** Hover, Pressed and Disabled for the new components aren't designed in Figma yet. Search Field, Search Bar and Destination have only the Focus ring.

## What was not checked
- **Map:** the Map screen and what "Show map" opens aren't built.
- **Filter menus:** the dropdown chips (Top rated, Price) don't open a list yet.
- **Real devices:** nothing was tested on a phone or in Windows high-contrast mode.

---

🤖 Generated with [Claude Code](https://claude.com/claude-code)
