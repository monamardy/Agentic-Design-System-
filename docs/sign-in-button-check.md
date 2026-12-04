# Sign In Button: check

Figma component set `Sign In Button` (`2050:205`), Components page. Built 2026-12-04. It replaces the three drawn buttons on Welcome (`121:5623`) as instances.

## Properties (in order)
| Property | Type | Values (default) |
|---|---|---|
| Provider | Variant | Apple, Google, Email (Apple) |
| State | Variant | Default, Hover, Pressed, Focus, Disabled (Default) |

15 variants. No Booleans: Email has no mark, so a Show Mark property would control nothing on it. The label is fixed per Provider.

## Parts
| Part | Made from |
|---|---|
| Mark (Apple, Google) | instance of `Mark / Apple logo, white` (`142:876`) or `Mark / Google G, four colour` (`142:880`) |
| Label | text |

## New tokens (Figma first, then `tokens/`, then `npm run tokens`)
| Token | Collection | Value |
|---|---|---|
| `sign-in-button/color/background/apple/default` | Component (Light, Dark) | `background/system/island/default` |
| `sign-in-button/color/text/apple/default` | Component (Light, Dark) | `text/on-media/default` |
| `scale/52` | Primitives | 52 |
| `component-height/xl` | Semantic: Size | `scale/52`, used by the Search Bar summary |

## Values and variables
| Where | Value | Variable |
|---|---|---|
| Height | 48 | `component-height/lg` |
| Padding | 12 / 16 | `spacing/md` / `spacing/lg` |
| Gap | 8 | `spacing/sm` |
| Corners | full | `border-radius/full` |
| Stroke weight | 1 | `border-width/sm` |
| Label | 16 / 24, SemiBold | `font-family/text`, `font-weight/semibold`, `font-size/text-md`, `line-height/text-md` |
| Mark size | 20 | `icon-size/md` |
| Apple fill, stroke, label | black, white | the two `sign-in-button/color/*/apple/default` tokens, in every state but Disabled |
| Google stroke | strong | `border/primary/strong/default` |
| Email stroke | default | `border/primary/default` |
| Google and Email fill | Default / Hover / Pressed | `background/primary/default` / `background/secondary/hover` / `background/primary/pressed` |
| Google and Email label | | `text/primary/default` |
| Focus | 2 px gap, 2 px ring | `background/canvas/default` spread `spacing/2xs`, `effects/ring-brand/default` spread `spacing/xs` |
| Disabled | all providers | `background/secondary/default`, `border/primary/default`, `text/primary/disabled` |
| Variant grid gap and padding | 24 | `spacing/2xl` |

## Values without a variable
- **The marks:** third-party logos, exempt (rule 4). In Disabled the Apple mark stays white, so it is faint on the light fill; logos can't be recoloured. Agreed 2026-12-04.
- **Focus ring offset and blur (0):** zero, agreed with no token.
- **Apple stroke:** reuses the Apple fill token, so the 1 px stroke disappears into the fill and the height matches Google and email. A separate `border/apple` token would only repeat the same black.
- **Apple Hover and Pressed:** no visible change, on purpose. Apple's guidelines keep the button black. Agreed 2026-12-04.

## Checks run
- **Scan:** a read-only scan of all 15 variants found no unlinked fill, stroke, padding, gap or text value and no remote variable.
- **Light and Dark:** Default, Focus and Disabled of each provider were placed in a Light and a Dark frame. Apple stays black with white text in both.
- **Welcome:** the three drawn buttons are replaced by instances that fill the sheet width.
- **Code:** `SignInButton` uses the new component tokens and has Disabled; `npm run build` passes.
