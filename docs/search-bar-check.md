# Search Bar: check

Figma component set `Search Bar` (`2048:164`), Components page. Built 2026-12-04. It replaces the drawn "Search bar" frame on Search results (`121:5641`) as an instance.

## Properties (in order)
| Property | Type | Values (default) |
|---|---|---|
| State | Variant | Default, Hover, Pressed, Focus, Disabled (Default). Applies to the summary |
| Show Back | Boolean | True, False (True). Controls the Back Icon Button |
| Show Filters | Boolean | True, False (True). Controls the Filters Icon Button |
| Query | Text | Dibba, Fujairah. Controls the Query text |
| Details | Text | 12 to 15 Dec, 4 guests. Controls the Details text |

## Parts
| Part | Made from |
|---|---|
| Back | instance of Icon Button (`75:1122`), Icon swapped to `chevron-left` (`75:2900`) |
| Summary | auto layout frame with Query and Details |
| Filters | instance of Icon Button (`75:1122`), Icon swapped to `sliders-01` (`75:1168`) |

Back was a bare icon in the drawn frame. It is an Icon Button by decision, so it uses an existing component.

## Values and variables
| Where | Value | Variable |
|---|---|---|
| Bar padding left / right | 12 / 20 | `spacing/md` / `spacing/xl` |
| Bar padding top / bottom | 0 | `spacing/none` |
| Bar gap | 8 | `spacing/sm` |
| Summary height | 52 | `component-height/xl` (new token, aliases `scale/52`) |
| Summary padding | 20 / 0 | `spacing/xl` / `spacing/none` |
| Summary gap | 0 | `spacing/none` |
| Summary corners | full | `border-radius/full` |
| Summary fill | white (Light) | `background/primary/default` |
| Summary stroke | 1 | `border/primary/default`, weight `border-width/sm` |
| Query | 16 / 24, Medium | `font-family/text`, `font-weight/medium`, `font-size/text-md`, `line-height/text-md`, `text/primary/default` |
| Details | 12 / 20, Regular | `font-family/text`, `font-weight/regular`, `font-size/text-sm`, `line-height/text-sm`, `text/tertiary/default` |
| Hover | stroke | `border/primary/strong/default` |
| Pressed | stroke and fill | `border/primary/strong/default`, `background/primary/pressed` |
| Focus | 2 px gap, 2 px ring on the summary | `background/primary/default` with spread `spacing/2xs`, `effects/ring-brand/default` with spread `spacing/xs` |
| Disabled | text | `text/primary/disabled` |
| Variant grid gap and padding | 24 | `spacing/2xl` |

## Values without a variable
- **Icon vector geometry:** exempt (rule 4).
- **Focus ring offset and blur (0):** zero, agreed with no token. Ring widths reuse spacing tokens, as in every focus ring in the system.
- **Icon Buttons in Disabled:** Icon Button has no Disabled state in Figma, so Back and Filters keep their default look.

## Checks run
- **Scan:** a read-only scan of all five variants found no unlinked fill, stroke, padding, gap or text value and no remote variable.
- **Light and Dark:** every variant was placed in a Light and a Dark frame. All are readable; the Focus ring shows in both.
- **Search results:** the drawn frame `121:5642` is replaced by an instance.
- **Code:** `SearchBar` now uses Icon Button for Back, a 52 summary (`component-height/xl`), `showBack`, `showFilters` and `disabled`.
