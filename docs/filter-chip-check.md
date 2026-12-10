# Filter Chip: check

Figma component set `Filter Chip` (`75:2958`) on the Components page. States added 2026-12-11 to match the React `FilterChip`.

## Properties
| Property | Type | Values (default) |
|---|---|---|
| State | Variant | Default, Hover, Pressed, Focus, Disabled (Default) |
| Selected | Variant | False, True (False) |
| Show Dropdown | Boolean | True, False (False) |

The label is edited on the `Label` text layer of the instance; there is no Text property for it (code has `label`).

Ten variants: five states for each Selected value. Existing instances keep `State=Default`.

## Values and variables
| Where | Selected=False | Selected=True |
|---|---|---|
| Fill, Default | `background/primary/default` + neutral gloss | `background/brand/solid/default` + brand gloss |
| Fill, Hover | `background/secondary/hover` | `background/brand/solid/hover` |
| Fill, Pressed | `background/secondary/pressed` | `background/brand/solid/pressed` |
| Focus ring | `effects/ring-brand/default`, spread `spacing/xs`, inner gap `background/primary/default` at `spacing/2xs` | same |
| Disabled | fill `background/secondary/default`, border `border/secondary/default` at `border-width/sm`, label `text/primary/disabled`, icon `icon/primary/disabled`, no gloss, no bevel | same as False |
| Bevel, Default to Focus | `effects/bevel-neutral-*` | `effects/bevel-brand-*` |
| Padding, gap, corner | unchanged: `spacing/sm`, `spacing/xs`, `border-radius/full` | same |
| Label type | unchanged: `font-family/text`, `font-weight/medium`, `font-size/text-base` (14), `line-height/text-base` (20) | same |

## Decision
Pressed uses `background/secondary/pressed`, not `background/primary/pressed`. In Dark, `background/primary/pressed` is `color/white-alpha/8`, an overlay meant to sit on a surface; as the chip's own fill it left the chip almost see-through. Code is changed to match.

## Code
- `FilterChip.css`: Pressed now uses `background/secondary/pressed`; Disabled added; `data-state` hooks for the showcase. The Components page shows all five states for both Selected values, and the story has a Disabled case.

## Checks
- Figma Light and Dark (temporary explicit Dark mode on the set, cleared after): all ten variants readable, the focus ring visible.
- Browser, Components page, Light and Dark: the five states and their fills match Figma. The differences below remain.

## Aligned with Figma (2026-12-11)
Figma is the source. Code now matches it in the four places that differed:
- **Border:** `border/secondary/default` (Selected keeps `border/brand/default`).
- **Inline padding:** `spacing/sm` on all sides.
- **Label type:** `text-base` (14/20).
- **Gloss:** Default and Focus stack `effects/gloss-neutral-top|bottom` over the fill; Selected stacks `effects/gloss-brand` and `effects/gloss-brand-mid`. Hover, Pressed and Disabled use the plain fill, as in Figma.
