# Map Price Pin: check

Figma component set `Map Price Pin` (`75:3153`), variants `Selected=False` (`75:3154`) and `Selected=True` (`75:3156`). Checked and fixed 2026-12-07 with the 04 Map screen (`121:5670`).

## Properties
| Property | Type | Values (default) |
|---|---|---|
| Selected | Variant | False, True (False) |

No State in Figma: the pin is tapped to select it, and the selected look is the `Selected` variant (rule 6). The price is edited on the text layer of the instance. In code the pin is a button, so it has Hover and Pressed from the state tokens (code only, not in Figma), and Focus is the brand ring.

## Parts
| Part | Made from |
|---|---|
| Price | text layer (`AED 980`) |

## New tokens (2026-12-07)
None.

## Values and variables
| Where | Value | Variable |
|---|---|---|
| Padding, inline | 16 | `spacing/lg` |
| Padding, block | 12 | `spacing/md` |
| Gap | 0 | `spacing/none` |
| Corner | 999 | `border-radius/full` |
| Fill, False | | `background/primary/default` |
| Border colour, False | | `border/primary/default` |
| Border weight, False | 1 | `border-width/sm` |
| Text, False | | `text/primary/default` |
| Fill, True | | `background/brand/solid/default` (the same token as Button Primary Default) |
| Border, True | 1, inside | `background/brand/solid/default` at `border-width/sm`, so True is 102 × 50 like False. The fill token on purpose: the border must match the fill exactly, in both modes |
| Text, True | | `text/brand/on-solid/default` |
| Text family, size, weight, line height | Readex Pro, 16, SemiBold, 24 | `font-family/text`, `font-size/text-md`, `font-weight/semibold`, `line-height/text-md` |
| Shadow, both variants | | effect style `shadow/popover` (was the effect variable `effects/shadow-popover/default` on its own) |

## Changes on 04 Map
- **Map Price Pin:** the colour, padding, corner and text bindings were already on current semantic tokens. The old names (`color/surface/…`, `spacing/component-padding-*`, `radius/component-corner-pill`) no longer appear. The only change is the shadow, which now uses the `shadow/popover` style on both variants. The five pin instances (`121:5695` to `121:5699`) inherit it with no override.
- **Search Bar:** the drawn `Search bar` frame (`121:5687`) is replaced by an instance of `Search Bar` (`2062:376`, State Default) at 0, 66 in the same layer position. Show Back and Show Filters are True, Query is "Dibba, Fujairah", Details is "12 to 15 Dec, 4 guests". It is 48 tall (the component height); the old frame was 52.
- **Recentre** (`121:5700`): the typed shadow (rgba 19, 42, 44, 0.14) is replaced by the `shadow/popover` style. The Back and Filters Icon Buttons inside the Search Bar keep the component's shadow (effect colour variable), so they carry no override.

## Checks
- Scan of both pin variants, the five pin instances, the Search Bar instance and Recentre (27 layers): every fill, stroke, padding, corner, stroke weight and effect is linked to a variable or the effect style. No primitives.
- Light (Screens page) and Dark (temporary frame in Semantic: Color Dark, removed after): pins, Search Bar and Map Stay Card switch correctly, text is readable, nothing is clipped.

## Clean-up on 2026-12-11
- **Map Price Pin `Selected=True`** (`75:3156`): a 1 pt inside border in its own fill (`background/brand/solid/default`, weight `border-width/sm`). Both variants are now 102 × 50, as in code.
- **Old library links:** the map drawing, Recentre, the screen fill, the labels and the Home Indicator on 04 Map were linked to variables from an old remote library, and the frame had explicit modes set on two of its collections (`Semantic: Colors`, `Theme`). That is why parts stayed light in Dark. Every one is relinked to the local variable of the same name, and the two explicit modes are cleared. Only the iOS status bar keeps its kit colour (`Labels/Primary`, third party).
- **Map drawing** (`Map, drawn`, `121:5671`): land `map/land/default`, water `map/water/default` (new), the two building bands `map/building/default`, the seven roads `map/road-major/default`. Stroke weights (56 and 64 for buildings; 7, 5 and 4 for roads) stay unlinked: they are drawing geometry, like path data, and match `MapDrawing.tsx`. Rule 4 names only icon geometry, so this needs a decision (see Open).
- **Recentre** (`121:5700`): overrides reset, so it takes the Icon Button `State=Default` fills, border and icon colour and goes dark in Dark.
- **Code:** the drawing is now `src/pages/MapDrawing.tsx`, an inline SVG that uses only `var(--map-*)`. `public/map/map-drawn.svg` is removed.

## New tokens (2026-12-11)
- `map/water/default` (Semantic: Color): Light `color/brand/100`, Dark `color/brand/800`. In `tokens/semantic/color.*.tokens.json` and the built CSS.

## Checks (2026-12-11)
- Light and Dark (temporary explicit Dark mode on the frame and the pin set, cleared after): land, water, buildings, roads, Recentre, pins, Search Bar and card all switch; text stays readable.
- In the browser (`#map`), the drawing switches with the theme. `npm run build` passes.
- Scan of 04 Map: no remote variable left apart from the iOS status bar.

## Open
- Map drawing stroke weights are typed (Figma and `MapDrawing.tsx`). Either rule 4 counts map illustration geometry with icon geometry, or the map needs `map/*` stroke tokens.
- The iOS status bar keeps its kit colour `Labels/Primary`. Rule 4 names third-party logos only; system chrome from a kit may need the same exception.
