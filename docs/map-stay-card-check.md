# Map Stay Card: check

Figma component set `Map Stay Card` (`2056:333`), Components page. Built 2026-12-06. It replaces the drawn `Stay card` frame on 04 Map (`121:5670`) as an instance (`2056:605`).

## Properties (in order)
| Property | Type | Values (default) |
|---|---|---|
| State | Variant | Default, Hover, Pressed, Focus, Disabled (Default) |

5 variants. No Size and no Selected: the card always shows the stay whose pin is selected, so either would have one option (rule 7). Text is edited through the nested Stay Row, which is exposed on the instance (Title, Description, Rating, Reviews, Price, Total). In code, Title is `name`. There is no Unit prop: the "night" text is fixed inside Stay Row.

## Parts
| Part | Made from |
|---|---|
| Content | instance of `Nuzul / Stay Row` (`75:3063`), fills the card width |

## New tokens
None.

## Values and variables
| Where | Value | Variable |
|---|---|---|
| Width | 370, set in the component's CSS (`MapStayCard.css`) | none, layout size |
| Padding (all sides) | 12 | `spacing/md` |
| Gap | 12 | `spacing/md` |
| Corner | 24 | `border-radius/xl` |
| Border colour | | `border/primary/default` |
| Border weight | 1 | `border-width/sm` |
| Fill, Default and Focus | | `background/primary/default` |
| Fill, Hover | | `background/secondary/hover` |
| Fill, Pressed | | `background/secondary/pressed` |
| Fill, Disabled | | `background/secondary/default` |
| Text, Disabled (all 7 Stay Row text layers, overridden) | | `text/primary/disabled` |
| Star icon, Disabled (overridden) | | `icon/primary/disabled` |
| Shadow, Default, Hover, Pressed, Disabled | | effect style `shadow/popover` |
| Shadow, Focus | `shadow/popover` geometry plus the brand ring | colours `effects/shadow-popover/default` and `effects/ring-brand/default`, the ring copied from Icon Button Focus |
| Gap inside the nested Stay Row, between photo and details | 16 | `spacing/lg` |

Focus can't use the `shadow/popover` style, because a layer takes either an effect style or its own effects. So Focus repeats the style's drop shadow with its colour variable, then adds the ring.

## Checks
- Scan of all five variants: every padding, gap, corner, stroke weight, fill, stroke and effect colour is linked. No primitives.
- Light (Components page) and Dark (temporary frame in Semantic: Color Dark, removed after): no clipping, text readable, the Focus ring is visible in both.
- On 04 Map, the instance sits at 16, 700 (370 × 144) and keeps the earlier Stay Row values.

## Notes
- **Disabled** dims the nested text and the star icon through overrides on the Stay Row instance (checked in Light and Dark). The photo keeps its colours.
