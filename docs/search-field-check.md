# Search Field: check

Figma component set `Search Field` (`2046:109`), Components page. Built 2026-12-04. It replaces the drawn "Search" frame on the Explore screen (`121:5707`) as an instance.

## Properties (in order)
| Property | Type | Values (default) |
|---|---|---|
| State | Variant | Default, Hover, Pressed, Focus, Disabled (Default) |
| Show Filters | Boolean | True, False (True). Controls the Filters Icon Button |
| Query | Text | Anywhere. Controls the Query text |
| Details | Text | Any week, 2 guests. Controls the Details text |

No Size or Hierarchy: there is one size. The five states come from the state tokens; Focus is the visible keyboard ring.

## Parts
| Part | Made from |
|---|---|
| Search icon | instance of Icon `search-md` (`75:1166`) |
| Text | auto layout frame with Query and Details |
| Filters | instance of Icon Button (`75:1122`), Icon swapped to `sliders-01` (`75:1168`) |

## Values and variables
| Where | Value | Variable |
|---|---|---|
| Height | 56 | `component-height/2xl` |
| Padding left / right | 20 / 8 | `spacing/xl` / `spacing/sm` |
| Padding top / bottom | 0 | `spacing/none` |
| Gap | 12 | `spacing/md` |
| Corners | full | `border-radius/full` |
| Fill | white (Light) | `background/primary/default` |
| Stroke | 1 | `border/primary/default`, weight `border-width/sm` |
| Shadow (Default) | 0 6 20 | effect style `shadow/popover` |
| Focus ring | 2 px gap, 2 px ring | drop shadows: `background/primary/default` with spread `spacing/2xs`, `effects/ring-brand/default` with spread `spacing/xs` |
| Hover stroke | strong | `border/primary/strong/default` |
| Pressed fill | pressed | `background/primary/pressed` (with the Hover stroke) |
| Disabled | no shadow | text `text/primary/disabled`, icon `icon/primary/disabled`, Filters `background/brand/solid/disabled` |
| Search icon size | 20 | `icon-size/md` |
| Text frame gap and padding | 0 | `spacing/none` |
| Query | 16 / 24, Medium | `font-family/text`, `font-weight/medium`, `font-size/text-md`, `line-height/text-md`, `text/primary/default` |
| Details | 12 / 20, Regular | `font-family/text`, `font-weight/regular`, `font-size/text-sm`, `line-height/text-sm`, `text/tertiary/default` |
| Filters size | 44 | `component-height/md` (width and height) |
| Filters fill (override) | brand | `background/brand/solid/default` |
| Filters icon stroke (override) | white | `icon/brand/on-solid/default` |
| Variant grid gap and padding | 24 | `spacing/2xl` |

## Values without a variable
- **Icon vector geometry** inside `search-md` and `sliders-01`: exempt (rule 4).
- **Focus ring offset and blur (0):** Figma effects need a number here, and there is no zero token for effects. The spreads are linked to `spacing/2xs` and `spacing/xs`, the same as every other focus ring in the system. A ring-width token would be better; that is open for the whole system.

## Checks run
- **Review:** `@reviewer` failed the first pass (a leftover registry copy, and Hover, Pressed and Disabled missing). Both are fixed: the three states were added in Figma and code.
- **Scan:** a read-only scan of the first two variants found no unlinked fill, stroke, padding, gap or text value, no primitive and no remote variable.
- **Light and Dark:** instances were placed in a Light frame and a Dark frame. Text, icon, Filters and the Focus ring are readable in both. (The Focus ring needs clip content on, so the shadow spread renders.)
- **Explore:** the drawn frame `121:5713` is replaced by an instance at the same place and width (362).
- **Code:** `SearchField` now has `showFilters` to match Show Filters.
