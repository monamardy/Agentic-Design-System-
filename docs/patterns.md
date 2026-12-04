# Patterns: how a screen is made

A screen is our components arranged by a pattern. This is the pattern of **02 Explore**, read from Figma once (frame `121:5707`, 402 × 874, 2026-11-29). Build a screen from this file and `docs/component-registry.md`. If a part has no React component, don't draw it: leave a visible note.

## Explore

The page fill is `background/canvas/default`. Content sits inside side padding of `spacing/xl` (20). The sections scroll, but the Tab Bar stays fixed at the bottom.

| # | Part | Component | Spacing after it | React |
|---|---|---|---|---|
| 1 | **Header**: a greeting ("Good evening, Layla", `text-sm`, `text/tertiary`) over a title ("Where to next?", `headline-xs`, bold), with a Notifications button on the right | Icon Button (`bell-01`) | `spacing/lg` (16) | ✅ |
| 2 | **Search field**: where and when ("Anywhere", "Any week, 2 guests"), a search icon and a Filters button | Search Field (Figma `2046:109`) | `spacing/2xl` (24) | ✅ `SearchField` |
| 3 | **Destinations**: four places in a row, spread across the width | Nuzul / Destination | `spacing/2xl` (24) | ✅ `Destination` |
| 4 | **Section Header**: "Stays for you" with "See all" | Section Header (uses Button, Link Color) | `spacing/md` (12) | ✅ `SectionHeader` |
| 5 | **Stay Cards**: one under the other. This part scrolls | Stay Card | `spacing/xl` between cards (Figma has 18, which has no token) | ✅ |
| 6 | **Tab Bar**: Explore, Saved, Trips, Profile. Fixed at the bottom | Tab Bar (four Tab Items) | none | ✅ |

Not part of the pattern: the iPhone status bar and the Home Indicator, which come from the device.

## Search results

Frame `121:5641`, read 2026-12-04. The page fill is `background/canvas/default`. Rows have side padding `spacing/xl` (20); the chip row runs off the right edge and scrolls.

| # | Part | Component | Spacing after it | React |
|---|---|---|---|---|
| 1 | **Search Bar**: Back, a summary ("Dibba, Fujairah", "12 to 15 Dec, 4 guests") and Filters | Search Bar (Figma `2048:164`) | `spacing/lg` (16) | ✅ `SearchBar` |
| 2 | **Filters**: Top rated and Price (with dropdown), Pool (Selected), Sea view, Villa | Filter Chip | `spacing/lg` (16) | ✅ `FilterChip` |
| 3 | **Count**: "38 stays with a pool" (`text-md` semibold, the page `h1`) and "Prices for 3 nights" (`text-sm`, tertiary) | text | `spacing/lg` (16) | ✅ |
| 4 | **Results**: five rows. This part scrolls | Stay Row | `spacing/xl` between rows | ✅ `StayRow` |
| 5 | **Show map**: floats at the bottom over a fade into the canvas | Button (lg, Primary) | none | ✅ |

The fade uses `background/canvas/default`, so it works in Light and Dark. The Map screen is not built.

## Welcome

Frame `121:5623`, read 2026-12-04.

| # | Part | Component | React |
|---|---|---|---|
| 1 | **Hero**: a full-width photo (560 high) with a dark scrim at the bottom | photo | ✅ |
| 2 | **Brand**: the wordmark "Nuzul" (the page `h1`) and "Places to stay you will remember", in `text/on-media/default` | text | ✅ |
| 3 | **Sheet**: `background/canvas/default`, top corners `border-radius/xl`, padding `spacing/2xl` and `spacing/xl`, gap `spacing/sm` | layout | ✅ |
| 4 | **Sign in**: Continue with Apple, Google and email, gap `spacing/md` | Sign In Button | ✅ `SignInButton` |
| 5 | **Explore first** and the terms line (`text-sm`, tertiary, centred) | Button (md, Link Color) | ✅ |

**Values with no token, written down here:**
- The scrim is an unlinked fill in Figma (from 0 to 72% of a dark teal). It stays dark in both modes because it sits on a photo. It needs a token such as `background/scrim/default`.
- The Explore and Search results scroll areas end with 120 of bottom space so the last item clears the Tab Bar or the Show map button, and Show map sits 50 above the screen edge, as in Figma. Neither has a spacing token.
- The wordmark is 36 / 44 in Figma, which has no token. Code uses the nearest, `headline-xs`.

**Code-only components.** Sign In Button is drawn in the Figma screens but isn't a Figma component yet. They are built in code so the screens use no one-off parts, and each one is marked "Not a Figma component yet" in the registry. Make them components in Figma next.

## Rules for every screen
- Use our components first. A part with no component gets a note naming it, never a drawing.
- Pages import design-system parts only from `src/components`. Page-only tools that aren't part of the product, such as the Light/Dark `ThemeSwitch`, live in `src/pages`.
- Gaps between sections use spacing tokens. If Figma's value has no token, use the nearest one and write it down here.
- The page has one main heading (`h1`), and each section is a landmark or a heading.
