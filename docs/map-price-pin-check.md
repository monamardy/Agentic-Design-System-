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

## New tokens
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

## Open
- `Selected=True` has no border in Figma, so it is 2 pt smaller than `Selected=False` (100 × 48 against 102 × 50). The code gives Selected a 1 px border in its fill colour, so the pin keeps its size. Figma still needs the same border, or the difference stays recorded here.
- In Dark, Recentre stays light while the Search Bar buttons go dark. Check which Icon Button fill Recentre uses.
- The map drawing (`Map, drawn`) still has typed fills and stays light in Dark. Linking it to `map/*` is the remaining Figma Map fix.
