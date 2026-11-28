# Patterns: how a screen is made

A screen is our components arranged by a pattern. This is the pattern of **02 Explore**, read from Figma once (frame `121:5707`, 402 × 874, 2026-11-29). Build a screen from this file and `docs/component-registry.md`. If a part has no React component, don't draw it: leave a visible note.

## Explore

The page fill is `background/canvas/default`. Content sits inside side padding of `spacing/xl` (20). The sections scroll, but the Tab Bar stays fixed at the bottom.

| # | Part | Component | Spacing after it | React |
|---|---|---|---|---|
| 1 | **Header**: a greeting ("Good evening, Layla", `text-sm`, `text/secondary`) over a title ("Where to next?", `headline-xs`, bold), with a Notifications button on the right | Icon Button (`bell-01`) | `spacing/lg` (16) | ✅ |
| 2 | **Search field**: where and when ("Anywhere", "Any week, 2 guests"), a search icon and a Filters button | Search field | `spacing/2xl` (24) | ❌ no component yet |
| 3 | **Destinations**: four places in a row, spread across the width | Nuzul / Destination | `spacing/2xl` (24) | ❌ no React component yet (Figma has one) |
| 4 | **Section Header**: "Stays for you" with "See all" | Section Header (uses Button, Link Color) | `spacing/md` (12) | ❌ no React component yet (Figma has one) |
| 5 | **Stay Cards**: one under the other. This part scrolls | Stay Card | `spacing/xl` between cards (Figma has 18, which has no token) | ✅ |
| 6 | **Tab Bar**: Explore, Saved, Trips, Profile. Fixed at the bottom | Tab Bar (four Tab Items) | none | ✅ (built in Topic 8) |

Not part of the pattern: the iPhone status bar and the Home Indicator, which come from the device.

## Rules for every screen
- Use our components first. A part with no component gets a note naming it, never a drawing.
- Pages import design-system parts only from `src/components`. Page-only tools that aren't part of the product, such as the Light/Dark `ThemeSwitch`, live in `src/pages`.
- Gaps between sections use spacing tokens. If Figma's value has no token, use the nearest one and write it down here.
- The page has one main heading (`h1`), and each section is a landmark or a heading.
