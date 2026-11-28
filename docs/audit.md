# Nuzul Figma audit

- **File:** `STxEt8TZ29Xf9VaWpVf28f`
- **Date:** 2026-11-21
- **Scope:** the Components page and the local variables (5 collections, 228 variables). Screens and Foundations were not checked.
- **Method:** read-only scripts over the file. Nothing in Figma was changed.

**Confidence**
- **High:** read straight from the file. Counts and names are exact.
- **Medium:** the data is exact, but calling it a problem is a judgement.
- **Low:** possibly intended, so confirm with the team.

## Summary

| # | Check | Result |
|---|---|---|
| 1 | Tokens: one naming pattern | **Fail.** Several patterns are mixed |
| 2 | Tokens: usage description | **Mostly pass.** All 228 are described, but some only give a value |
| 3 | Tokens: Light and Dark modes | **Pass.** Both colour collections have both modes and every value is set |
| 4 | Components: no raw values | **Fail.** Unbound strokes and text values in 8 components, plus all icon strokes |
| 5 | Components: no primitives inside | **Pass.** No component binds a Primitives variable |
| 6 | Components: one property pattern | **Fail.** The same idea is named in different ways |
| 7 | Components: variant or Boolean | **Partial.** The types are right, but there are placeholder variants and missing toggles |
| 8 | Components: described | **Mostly pass.** All are described, but 3 point to components that don't exist |

## Findings

### Tokens

| Where | What | Check | How sure |
|---|---|---|---|
| Semantic: Colors | The state segment is used unevenly. Most tokens end in a state (`background/primary/default`), but `map/*` and most `effects/*` have none (`map/land`, `effects/glass-fill`). `effects/gloss-neutral/top` puts a position where the state should go. | 1 | High |
| Semantic: Colors | Five words for "sits on top of something": `on-solid`, `on-subtle`, `on-color`, `on-media` and `on-canvas` (e.g. `background/action/on-color/default` next to `background/brand/on-solid/default`). | 1 | Medium |
| Semantic: Colors | `action` is a role used only once (`background/action/on-color/default`). Every other action colour lives under `brand`. | 1 | Medium |
| Semantic: Size vs Semantic: Colors | `icon/*` means a size in one collection (`icon/sm`) and a colour in the other (`icon/primary/default`). | 1 | High |
| Primitives vs Semantic: Size | The same idea has different names: `radius/*` against `border-radius/*`, and `scale/*` against `spacing/*`. | 1 | Medium |
| Primitives | Most colours use `family/step` (`color/brand/500`), but some use descriptive names: `color/muted/orange`, `color/map/road-major-dark`, `color/map/land`. Map names are about usage, so they belong in the semantic layer. | 1 | High |
| Component | The default state is left out (`button/color/background/primary`, then `…/primary/hover`). The semantic layer always writes `/default`. | 1 | High |
| Collection names | The names don't follow one style: `Semantic: Colors` is plural, `Semantic: Size` is singular, and `Component` has no prefix. | 1 | Low |
| Semantic: Size | Several descriptions give the value but not the use, e.g. `border-radius/md`: "Corner radius of 12 px." and `border-width/sm`: "Stroke thickness of 1 px." Spacing descriptions do say what they're for. | 2 | Medium |
| Semantic: Colors | Some descriptions repeat the name, e.g. `border/brand/pressed`: "Border colour for brand-coloured borders." | 2 | Medium |
| Component | `input/color/border/error` is described as "for the error hierarchy". Error is a state, not a hierarchy. | 2 | High |
| Semantic: Colors | 26 tokens have the same value in Light and Dark. They are mostly brand/error solid fills, `on-solid` content and brand effects. That is probably intended, but brand fills often need a lighter step in Dark mode for contrast. | 3 | Low |
| Component | All 13 tokens alias the same semantic token in both modes. The semantic layer already switches modes, so the Dark mode here does nothing. | 3 | Low |

### Components

| Where | What | Check | How sure |
|---|---|---|---|
| Icons (all 20, e.g. `bell-01` 75:1164) | Stroke weight 2 isn't bound to a variable. There is no `border-width` token for 2 px. | 4 | High |
| Icon Button / lg, Secondary (75:1122) | Stroke weight 1 isn't bound. `border-width/sm` exists. | 4 | High |
| Tab Bar / Tabs=4 › Glass (75:2882) | Stroke weight 1 isn't bound. | 4 | High |
| Map Price Pin / Selected=False (75:3154) | Stroke weight 1 isn't bound. | 4 | High |
| Text line height in Button (both variants), Filter Chip (both), Map Price Pin (both), Stay Row (title and price) | Line height isn't bound. The `line-height/*` tokens exist. Font size, weight and family are bound on these texts. | 4 | High |
| Section Header › Button instance › Text | This instance overrides the font size to a raw 14 px and drops the main component's binding. | 4 | Medium |
| Nuzul / Destination and Nuzul / Stay Row › "Photo stand-in" text | Font weight (Regular) and line height aren't bound. This is placeholder text, so it matters less. | 4 | Medium |
| Whole page | No primitives found. Colours, radii, padding and gaps are all bound to semantic tokens. | 5 | High |
| Tab Item, Map Price Pin vs Filter Chip | The selected state is `Selected=True/False` on two components but `State=Default/Active` on Filter Chip. | 6 | High |
| Button, Icon Button vs Filter Chip | `State` means interaction (Default, later Hover) on buttons but selection (Default, Active) on Filter Chip. | 6 | High |
| Variant values | Sizes are lowercase (`md`, `lg`) while everything else is Title Case (`Primary`, `Link Color`, `On Color`, `True`). | 6 | Medium |
| Button, Page Indicator | The values use US "Color" (`Link Color`, `On Color`), but the descriptions and tokens use "colour". | 6 | Low |
| Tab Bar (iOS 27 style) | It's the only component with a platform note in its name. | 6 | Low |
| Button (`State`), Icon Button (`Size`, `Hierarchy`, `State`), Tab Bar (`Tabs`), Section Header (`Action`), Page Indicator (`Count`, `Tone`), Home Indicator (`Type`), Stay Row (`Size`) | These variant properties have only one option, so they aren't a real choice. | 7 | High |
| Filter Chip | The description says "an optional icon", but there's no icon Boolean or swap property. Only `Show Dropdown` exists. | 7 | High |
| Nuzul / Stay Row | The description mentions an `sm` size, but `Size` only has `md`. `Label` and `Total` look like they're for `sm`. | 7 | Medium |
| Button | `Show Strikethrough Price` is a Boolean on a generic button. It belongs to a price-specific use. | 7 | Medium |
| Tab Item, Map Price Pin | `Selected` is a variant, which is correct because it changes fills, not just visibility. No change needed. | 7 | High |
| Nuzul / Stay Row, Nuzul / Destination | The descriptions point to "Nuzul / Stay Card", which doesn't exist. | 8 | High |
| Map Price Pin | The description points to "Map Pin", which doesn't exist. | 8 | High |
| Button | The description covers sizes and hierarchy but not states. It doesn't say hover, pressed and disabled are missing. | 8 | Low |
| Everything else | Every component set, every standalone component and all 20 icons have a description. The icons have search keywords. | 8 | High |

## Fixes applied (2026-11-21)

These fixes follow four decisions:
- Every colour, space and corner uses a variable.
- Each group has one name.
- Names and values are in Title Case, except sizes, which are `sm`, `md` and `lg`.
- Show or hide is a Boolean.

A re-check afterwards found no primitives bound in components. The only raw values left are the exceptions listed under "Still open".

| Finding | What changed in Figma |
|---|---|
| State segment missing (1) | `map/*` and `effects/*` now end in a state, e.g. `map/land/default` and `effects/gloss-neutral-top/default`. Effect position words are joined into the name. |
| Five "on-" words (1) | The two that meant "on a photo" are now one: `background/action/on-color/default` became `background/on-media/default`, and Page Indicator `Tone=On Color` became `On Media`. `on-solid`, `on-subtle` and `on-canvas` name different surfaces and stay. |
| `action` used once (1) | It was removed by the rename above. |
| `icon/*` used twice (1) | The sizes are now `icon-size/*`. `icon/*` means colour only. |
| `radius` vs `border-radius` (1) | The primitives are now `border-radius/*`. |
| `scale` vs `spacing` (1) | Kept. `scale/*` is the raw number ramp, and `spacing`, `component-height`, `icon-size` and type all alias it. |
| Descriptive primitive names (1) | `color/muted/orange` became `color/orange/300`, `color/map/land` became `color/sand/50`, `color/map/building` became `color/sand/100` and `color/map/road-major-dark` became `color/slate/700`. Values are unchanged. |
| Component tokens without `/default` (1) | 5 button tokens now end in `/default`. |
| Collection names (1) | `Semantic: Colors` is now `Semantic: Color`. |
| Value-only and circular descriptions (2) | 48 descriptions were rewritten to say where to use the token. |
| "error hierarchy" (2) | It now says "error state". |
| Unbound strokes (4) | 23 strokes are bound: 20 icons, Icon Button, Tab Bar Glass and Map Price Pin. `border-width/sm` and `border-width/md` now alias the primitives (new `scale/1`, existing `scale/2`). |
| Unbound line height and font values (4) | All component text is bound to font size, weight, family and line height. That includes the Button text inside Section Header (14 px → `font-size/text-base`). Two hidden photo stand-in labels changed from auto to 16 px line height. |
| Selected state named two ways (6) | Filter Chip `State=Default/Active` is now `Selected=False/True`, matching Tab Item and Map Price Pin. `State` now only means interaction state. |
| `Tab Bar (iOS 27 style)` (6) | The component and its canvas label are now `Tab Bar`. The iOS note moved to the description. |
| Filter Chip "optional icon" (7) | The chip has no icon layer, so the description now matches what's there. |
| Stay Row `sm` and stray properties (7) | The description now says md only. The unused `Label` and `Show Divider` properties were removed. |
| `Show Strikethrough Price` on Button (7) | Removed. No layer used it. |
| Missing Stay Card and Map Pin (8) | The descriptions no longer point to components that don't exist. |
| Button states (8) | The description says only Default is built so far. |

### Still open

- ~~**Placeholder variant properties.**~~ **Fixed:**
  - **Button `State` was built out.** It now has Default, Hover, Pressed, Focus and Disabled for both md / Link Color and lg / Primary. That makes 10 variants, all on existing tokens. Primary Focus uses a 2 px page-colour gap and a 4 px `effects/ring-brand` ring. Link Focus uses a `border/brand/focus` outline.
  - **The other six became standalone components.** Icon Button, Tab Bar, Section Header, Page Indicator, Home Indicator and Nuzul / Stay Row have no variant properties now. Their other properties (Icon, the Stay Row texts) were kept, and every instance on Screens still shows the same icons and text.
- **Exceptions to "every colour uses a variable".** Icon vector join radii (0.5 px pixel geometry) and the Apple and Google logo fills (brand marks that must not be recoloured) are left unbound on purpose.
- **Light and Dark (3).** The 26 tokens with the same value in both modes and the Component collection's Dark mode are unchanged. Both were rated Low and need the team to confirm.
- **Spelling.** `Link Color` keeps US "Color". The decisions didn't settle colour vs color.

## Other notes (outside the 8 checks)

- **Some semantic tokens hold raw values.** 21 colours in Semantic: Colors (mostly `effects/*` and `on-solid` tokens) and both `border-width/*` tokens use raw values instead of aliasing a primitive. The rest of the semantic layer aliases Primitives.
- **Input has tokens but no component.** There are 4 `input/*` component tokens, but no Input component on the page.
- **The icon count was wrong.** There are 20 icons, not 23 as first counted. CLAUDE.md is corrected.
