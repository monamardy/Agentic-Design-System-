# Changelog

What changed in the Nuzul design system, and when. Newest first.

## 2026-12-11: Figma clean-up

**Changed**
- **04 Map follows Dark:** the map drawing, Recentre, labels and screen fill were linked to an old remote library. They now use the local variables. The drawing uses `map/land`, `map/building`, `map/road-major` and the new `map/water`.
- **Map drawing in code:** an inline SVG (`MapDrawing`) that uses only `var(--map-*)`. It replaces the exported `map-drawn.svg`.
- **Map Price Pin `Selected=True`** has a 1 pt border in its own fill, so both variants are 102 × 50, as in code.
- **02 Explore** uses Stay Card instances in place of the drawn cards, and the screen is relinked to local variables.
- **01 Welcome and 03 Search results** are relinked to local variables, including text styles and the old explicit modes, so both follow Dark. The Search results bottom fade now ends in `background/canvas/default`.
- **Filter Chip** has a `State` property in Figma: Default, Hover, Pressed, Focus and Disabled. Code adds Disabled, and Pressed uses `background/secondary/pressed`, which stays solid in Dark.

**Added**
- **Token:** `map/water/default` (Light `color/brand/100`, Dark `color/brand/800`).
- **Check file:** `docs/filter-chip-check.md`.

**Not yet**
- The iOS status bar keeps its kit colour (`Labels/Primary`), like icon geometry.
- Filter Chip border, inline padding, label size and gloss differ between Figma and code.

## 2026-12-11: Map screen

**Added**
- **The Map screen** (`#map`): the Search Bar, price pins, the Recentre button and the card of the selected stay. "Show map" on Search results opens it.
- **Map Price Pin** and **Map Stay Card** in Figma and React, each with a story, a section on the Components page, a registry entry and a check file.
- **Search Field, Search Bar and Sign In Button** are now Figma components, and their screens use instances.
- **Tokens:** `effects/scrim-top|bottom/default`, `component-height/xl` and the Apple Sign In Button colours.

**Not yet**
- **Map colours:** the map drawing has typed fills and stays light in Dark, until its fills are linked to `map/*` in Figma.
- **Figma clean-up:** Recentre in Dark, Explore with Stay Card instances, and Filter Chip states.

## 2026-12-04: Explore finished, Search results and Welcome

**Added**
- **Explore is complete,** with Search Field, Destination, Section Header and the real photos.
- **The Search results screen:** Search Bar, a row of Filter Chips, Stay Rows and a "Show map" Button.
- **The Welcome screen:** a hero photo, the wordmark and Sign In Buttons for Apple, Google and email.
- **Seven React components:** Search Field, Destination, Section Header, Search Bar, Filter Chip, Stay Row and Sign In Button. Each has a story, a section on the Components page and an entry in the registry.
- **Two icons:** `chevron-left` and `chevron-down`.

**Not yet**
- **Three components exist only in code:** Search Field, Search Bar and Sign In Button aren't Figma components yet.
- **Two tokens are missing:** one for the photo scrim and one for text on the black island fill.
- **The Map screen** isn't built.

## 2026-11-29: Explore screen

**Added**
- **The Explore screen in React,** built only from our components and tokens.
- **Tab Bar,** the fifth React component (Explore, Saved, Trips, Profile).
- **`docs/patterns.md`,** which describes how a screen is made.

**Not yet**
- **Three parts of Explore still have no component:** the Search field, Destination and Section Header. The page shows a note in their place.

## 2026-11-28: Components, tokens and the React app

**Added**
- **Four React components** made from Figma: Button, Icon Button, Badge and Stay Card.
- **A Components page** that shows every state, in Light and Dark.
- **Storybook,** with a story for each component and an accessibility check.
- **A build check** that refuses typed colours and sizes.
- **Token files** in `tokens/`, with the CSS made from them by `npm run tokens`.
