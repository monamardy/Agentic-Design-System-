# Stay Card: values and variables

- **Component:** `Stay Card` (component set `2014:132`) on the **Cards** page of Figma file `STxEt8TZ29Xf9VaWpVf28f`.
- **Read:** 2026-11-21, straight from Figma.
- **Values:** in Light mode. Where Dark differs, the table shows `Light / Dark`.
- **No variable:** `—` means the value has no variable. The reason is under [Values without a variable](#values-without-a-variable).

## Properties

| Property | Type | Values | Default |
|---|---|---|---|
| Selected | Variant | False, True | False |
| Show Badge | Boolean | True, False | True |
| Name | Text | any | Bayt Al Bahr |
| Place | Text | any | Sea-view villa in Dibba |
| Price | Text | any | AED 1,850 |

The nested Badge is an exposed instance, so its `Label` (default "Guest favourite") can also be edited from the card.

## Selected=False

### Layout and shape

| Layer | Value | Variable |
|---|---|---|
| Card | padding 0 (all sides) | `spacing/none` |
| Card | gap 12 | `spacing/md` |
| Card | width 362, height hugs | — |
| Photo | padding 12 (all sides) | `spacing/md` |
| Photo | gap 0 | `spacing/none` |
| Photo | corner radius 24 | `border-radius/xl` |
| Photo | width fills card, height 240 (aspect ratio locked) | — |
| Photo › Top row | padding 0 (all sides) | `spacing/none` |
| Photo › Top row | gap 8 | `spacing/sm` |
| Photo › Top row › Badge slot | padding 0, gap 0 | `spacing/none` |
| Photo › Top row › Save (Icon Button) | width 48, height 48 | `component-height/lg` (from Icon Button) |
| Details | padding 0 (all sides) | `spacing/none` |
| Details | gap 2 | `spacing/2xs` |
| Details › Title row | padding 0 (all sides) | `spacing/none` |
| Details › Title row | gap 8 | `spacing/sm` |
| Details › Title row › Rating | padding 0 (all sides) | `spacing/none` |
| Details › Title row › Rating | gap 4 | `spacing/xs` |
| Details › Title row › Rating › star-01 | width 16, height 16 | `icon-size/sm` |
| Details › Price row | padding top 4 | `spacing/xs` |
| Details › Price row | padding right, bottom, left 0 | `spacing/none` |
| Details › Price row | gap 4 | `spacing/xs` |

### Colour

| Layer | Value | Variable |
|---|---|---|
| Photo | fill `#f7f5ee` / `#1b2121` (behind the image) | `background/tertiary/default` |
| Photo | image fill (villa photo) | — |
| Save › heart icon | stroke `#0c201f` / `#fcf8f1` | `icon/primary/default` (from the heart icon) |
| Page Indicator › Active and 4 Dots | fill `#ffffff` / `#ffffff` (override) | `background/on-media/default` |
| star-01 icon | stroke `#8b3f05` / `#f6b773` (override) | `icon/warning/default` |
| Name | fill `#0c201f` / `#fcf8f1` | `text/primary/default` |
| Rating | fill `#0c201f` / `#fcf8f1` | `text/primary/default` |
| Place | fill `#505a55` / `#8a8f89` | `text/tertiary/default` |
| Price | fill `#0c201f` / `#fcf8f1` | `text/primary/default` |
| Unit ("night") | fill `#505a55` / `#8a8f89` | `text/tertiary/default` |

### Text

| Layer | Font | Weight | Size | Line height | Other |
|---|---|---|---|---|---|
| Name | Readex Pro (`font-family/text`) | Semi Bold (`font-weight/semibold`) | 16 (`font-size/text-md`) | 24 (`line-height/text-md`) | 1 line, truncates (—) |
| Rating | Readex Pro (`font-family/text`) | Medium (`font-weight/medium`) | 16 (`font-size/text-md`) | 24 (`line-height/text-md`) | text "4.92" (—) |
| Place | Readex Pro (`font-family/text`) | Regular (`font-weight/regular`) | 16 (`font-size/text-md`) | 24 (`line-height/text-md`) | 1 line, truncates (—) |
| Price | Readex Pro (`font-family/text`) | Semi Bold (`font-weight/semibold`) | 16 (`font-size/text-md`) | 24 (`line-height/text-md`) | — |
| Unit | Readex Pro (`font-family/text`) | Regular (`font-weight/regular`) | 16 (`font-size/text-md`) | 24 (`line-height/text-md`) | text "night" (—) |

### Nested components

| Layer | Component | Settings |
|---|---|---|
| Photo › Top row › Badge slot › Badge | Badge | Label "Guest favourite"; visibility linked to `Show Badge` |
| Photo › Top row › Save | Icon Button | Icon = heart |
| Photo › Page Indicator | Page Indicator | dot colours overridden (see Colour) |
| Details › Title row › Rating › icon/star-01 | star-01 | size and stroke overridden (see above) |

The values inside Badge, Icon Button and Page Indicator belong to those components. They were bound to variables during the audit fixes.

## Selected=True

Everything matches Selected=False except the heart:

| Layer | Value | Variable |
|---|---|---|
| Save › heart icon | fill `#02544f` / `#7abab4` (override) | `icon/brand/default` |
| Save › heart icon | stroke `#02544f` / `#7abab4` (override) | `icon/brand/default` |

## Component set frame

| Layer | Value | Variable |
|---|---|---|
| Stay Card (set) | padding 24 (all sides) | `spacing/2xl` |
| Stay Card (set) | gap 24 between variants | `spacing/2xl` |

## Values without a variable

| Value | Why |
|---|---|
| Card width 362 | This is the component's default width. Instances are resized by the screen layout. There is no width token. |
| Photo height 240 | Fixed with a locked aspect ratio. There is no size token for photo height. |
| Image fill | A photo can't be stored as a variable. |
| Text content ("4.92", "night", and the defaults of Name, Place and Price) | This is content, not a style value. |
| One line and truncate on Name and Place | Text behaviour. Figma has no variable for it. |

## Variables used

- **Semantic: Color:**
  - `background/tertiary/default`
  - `background/on-media/default`
  - `icon/primary/default`
  - `icon/brand/default`
  - `icon/warning/default`
  - `text/primary/default`
  - `text/tertiary/default`
- **Semantic: Size:**
  - `spacing/none`
  - `spacing/2xs`
  - `spacing/xs`
  - `spacing/sm`
  - `spacing/md`
  - `spacing/2xl`
  - `border-radius/xl`
  - `icon-size/sm`
  - `component-height/lg`
- **Semantic: Typography:**
  - `font-family/text`
  - `font-weight/regular`
  - `font-weight/medium`
  - `font-weight/semibold`
  - `font-size/text-md`
  - `line-height/text-md`
- **Primitives:** none.

## Used on 02 Explore (2026-12-11)
- The two drawn card frames (`121:5725`, `121:5741`) are replaced by `Stay Card` instances (`2068:202`, `2068:237`), `Selected=False`, `Show Badge=True`, at the same positions (20, 390 and 20, 740).
- Overrides: `Name`, `Place` and `Price` through their properties (Bayt Al Bahr, Sea-view villa in Dibba, AED 1,850; Liwa dune camp, Desert camp in Liwa, AED 1,150), the photo image on the `Photo` layer, and the rating text "4.88" on the second card (Stay Card has no Rating property).
- The rest of 02 Explore was relinked from the old remote library to the local variables of the same name, so the whole screen follows Dark.
- Checked in Light and Dark: cards, badge, heart and text switch correctly.
