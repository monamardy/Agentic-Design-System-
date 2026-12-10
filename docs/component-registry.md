# Component registry

This is the map from each Figma component to its React component: the same names, the same properties, in our usual order (Size, Hierarchy, State, then the rest).

It was read from Figma once (file `STxEt8TZ29Xf9VaWpVf28f`, 2026-11-28). Build from this file. Read Figma again only when a component changes there.

**How properties map**
- A Variant becomes a prop with options: `hierarchy="Link Color"`.
- A Boolean, or an on/off variant (False/True), becomes `true` or `false`: `showIconLeading`.
- Text stays text: `label="Guest favourite"`.
- An Instance swap becomes a slot that takes an icon name: `iconLeading="heart"`.
- Prop names are the Figma names in camelCase.
- Hover, Pressed and Focus are **not** props. They are CSS states from the state tokens: `:hover`, `:active` and `:focus-visible`.

Icons come from the Figma icon set as `<Icon name="…" />`, drawn with `currentColor`. The 10 icons used so far are `heart`, `bell-01`, `sliders-01`, `star-01`, `compass-01`, `luggage-01`, `user-01`, `search-md`, `chevron-left` and `chevron-down`.

---

## Button → `Button`

| Figma property | Type | Values (default) | React prop |
|---|---|---|---|
| Size | Variant | md, lg (md) | `size: 'md' \| 'lg'` |
| Hierarchy | Variant | Primary, Link Color (Link Color) | `hierarchy: 'Primary' \| 'Link Color'` |
| State | Variant | Default, Hover, Pressed, Focus, Disabled | not a prop: CSS states. Disabled uses the native `disabled` attribute |
| Show Icon Leading | Boolean | True, False (False) | `showIconLeading: boolean` |
| Icon Leading | Instance swap | an icon | `iconLeading: IconName` |
| Show Icon Trailing | Boolean | True, False (False) | `showIconTrailing: boolean` |
| Icon Trailing | Instance swap | an icon | `iconTrailing: IconName` |

**Tokens:**
- **Primary background:** `button/color/background/primary/default`, `…/hover`, `…/disabled`, with `background/brand/solid/pressed` for Pressed.
- **Primary text:** `button/color/text/primary/default`, `…/disabled`.
- **Link Color text:** `text/brand/on-canvas/default`, `text/brand/hover`, `text/brand/pressed`, `text/primary/disabled`.
- **Shape and spacing:** `border-radius/full`, `component-height/lg`, padding `spacing/md` and `spacing/lg`, gap `spacing/sm`.
- **Focus:** the same ring as Figma, two shadows spreading out to 2 px (`background/primary/default`, the gap) and to 4 px (`effects/ring-brand/default`). So 2 px of brand ring shows. The Primary fill becomes `background/brand/solid/focus`. Link Color gets a `border/brand/focus` outline in `text/brand/focus`.

**Not in Figma yet:**
- The label is the button's `children`, because the Figma Button has no Text property.
- Figma only has md with Link Color, and lg with Primary. Other combinations aren't designed yet.

**Use it when:** it's the main action on a screen (Primary, one per screen) or a text action such as "See all" (Link Color). **Not when:** you need navigation tabs (use Tab Bar) or an icon-only action (use Icon Button).

---

## Icon Button → `IconButton`

| Figma property | Type | Values (default) | React prop |
|---|---|---|---|
| State | Variant | Default, Hover, Pressed, Focus, Disabled | not a prop: CSS states. Disabled is the native `disabled` |
| Icon | Instance swap | an icon (bell-01) | `icon: IconName` |

**Tokens:**
- **Size and shape:** `component-height/lg` (48 × 48), `border-radius/full`.
- **Fill:** `background/primary/default` with a gloss from `effects/gloss-neutral-top/default` to `effects/gloss-neutral-bottom/default`.
- **Border:** `border-width/sm` in `border/secondary/default`.
- **Bevel:** inner shadows from `effects/bevel-neutral-highlight/default` and `effects/bevel-neutral-shade/default`.
- **Icon:** `icon/primary/default`, at `icon-size/lg`.

**Not in Figma yet:**
- `label` (required): the accessible name for screen readers, such as "Notifications". An icon-only button has no visible text.
- `pressed`: true or false, for a toggle like Save. The Stay Card uses it. It's named after the HTML `aria-pressed` it sets, and it's the card's `Selected`, one level down. It can be renamed `selected` if Icon Button gets a Selected variant in Figma.
- Page Indicator has no React component yet. The Stay Card draws its dots inside the card until it gets one.
- **States** (Figma set `2051:272`): Hover `background/secondary/hover`; Pressed `background/secondary/pressed` with an inset shadow in `effects/inset-neutral/pressed`; Focus the brand ring; Disabled `background/secondary/default`, no bevel, icon `icon/primary/disabled`.

**Use it when:** you need a round icon-only action, such as notifications, filters or save. **Not when:** it's the main action (use Button).

---

## Badge → `Badge`

| Figma property | Type | Values (default) | React prop |
|---|---|---|---|
| Label | Text | any (Guest favourite) | `label: string` |

**Tokens:**
- **Shape:** `background/primary/default` fill, `border-radius/full`.
- **Padding:** `spacing/sm` top and bottom, `spacing/md` left and right.
- **Text:** `text/primary/default`, `font-size/text-sm`, `line-height/text-sm`, `font-weight/medium`.

**Use it when:** you need a short status or highlight on a card or photo. **Not when:** it's an action (use Button).

---

## Stay Card → `NuzulStayCard`

`Stay Card` in Figma becomes `NuzulStayCard` in code. It's made of a Badge, an Icon Button (heart) and a Page Indicator.

| Figma property | Type | Values (default) | React prop |
|---|---|---|---|
| Selected | Variant (on/off) | False, True (False) | `selected: boolean` |
| Show Badge | Boolean | True, False (True) | `showBadge: boolean` |
| Badge › Label | Text (exposed from Badge) | any (Guest favourite) | `badgeLabel: string` |
| Name | Text | any (Bayt Al Bahr) | `name: string` |
| Place | Text | any (Sea-view villa in Dibba) | `place: string` |
| Price | Text | any (AED 1,850) | `price: string` |

**Tokens:**
- **Photo:** `border-radius/xl`, `background/tertiary/default` behind the image, padding `spacing/md`.
- **Gaps:** `spacing/md` between photo and details, `spacing/2xs` inside details, `spacing/xs` before the price.
- **Name and price:** `text/primary/default`, `font-size/text-md`, `font-weight/semibold`.
- **Rating:** `font-weight/medium`, with the star at `icon-size/sm` in `icon/warning/default`.
- **Place and "night":** `text/tertiary/default`.
- **Saved heart:** `icon/brand/default`.
- **Page Indicator dots:** `background/on-media/default`, gap `spacing/xs`.

**Not in Figma yet:**
- `rating`: "4.92" is fixed text in Figma.
- `imageSrc` and `imageAlt`: the photo is an image fill in Figma, not a property.
- `onSelectedChange`: what happens when the heart is pressed.
- The unit "night" stays fixed text, as in Figma.

**Use it when:** you're browsing feeds where the photo sells the stay, such as Explore. **Not when:** you need a compact list of results (use Nuzul / Stay Row) or a price on the map (use Map Price Pin).

---

## Tab Bar → `TabBar`

Figma's Tab Bar is a glass pill with four Tab Items. Tab Item has `Selected=False/True` and a `Label` text. In code the four items are one component.

| Figma property | Type | Values (default) | React prop |
|---|---|---|---|
| Tab Item › Selected | Variant (on/off) | False, True | `selectedIndex: number` (which item is Selected) |
| Tab Item › Label | Text | any | `items[].label` |
| Tab Item › Icon | Instance swap | an icon | `items[].icon` |

**Tokens:**
- **Glass:** `effects/glass-fill/default` with `effects/glass-border/default` at `border-width/sm`, `border-radius/full`, padding `spacing/xs`.
- **Bar padding:** `spacing/sm`, `spacing/lg`, `spacing/3xl`.
- **Tab Item:** padding `spacing/xs` and `spacing/sm`, gap `spacing/2xs`, icon at `icon-size/lg`.
- **Unselected:** `icon/secondary/default`, with labels in `text/secondary/default`, `font-size/text-xs` and `font-weight/medium`.
- **Selected:** `background/tertiary/default`, `icon/brand/default`, `text/brand/default` and `font-weight/bold`.

**Not in Figma yet:** `onSelect`. The default items are Explore, Saved, Trips and Profile.

**Use it when:** you need the app's bottom navigation, once per screen. **Not when:** you're filtering a list (use Filter Chip).

---

## Search Field → `SearchField`

Figma component set `Search Field` (`2046:109`) on the Components page. Made of an Icon (`search-md`) and an Icon Button (`sliders-01`, brand fill).

| Figma property | Type | Values (default) | React prop |
|---|---|---|---|
| State | Variant | Default, Hover, Pressed, Focus, Disabled | not a prop: CSS states. Disabled is `disabled` |
| Show Filters | Boolean | True, False (True) | `showFilters: boolean` |
| Query | Text | any (Anywhere) | `query: string` |
| Details | Text | any (Any week, 2 guests) | `details: string` |

**Tokens:**
- **Field:** `component-height/2xl` (56), `background/primary/default`, `border-width/sm` in `border/primary/default`, `border-radius/full`, padding `spacing/xl` and `spacing/sm`, gap `spacing/md`.
- **Shadow:** the effect style `shadow/popover` (code: `effects/shadow-popover/default`).
- **Text:** Query `text-md` medium in `text/primary/default`, Details `text-sm` regular in `text/tertiary/default`. Search icon at `icon-size/md`.
- **Filters override:** `component-height/md` (44), `background/brand/solid/default`, icon in `icon/brand/on-solid/default`.
- **Focus:** the brand ring, `background/primary/default` (2 px gap) then `effects/ring-brand/default` (2 px).
- **Hover:** stroke `border/primary/strong/default`. **Pressed:** also fill `background/primary/pressed`. **Disabled:** no shadow, text `text/primary/disabled`, icon `icon/primary/disabled`, Filters `background/brand/solid/disabled`.

**Not in Figma yet:** `onSearch` and `onFilters`.

**Use it when:** a screen starts a new search, such as Explore. **Not when:** a search is already made (use Search Bar).

---

## Destination → `Destination`

| Figma property | Type | Values (default) | React prop |
|---|---|---|---|
| Label | Text | any (Liwa) | `label: string` |

**Tokens:** photo 80 × 80 (no size token) at `border-radius/xl` on `background/tertiary/default`; gap `spacing/sm`; label `text-sm` medium in `text/primary/default`. Focus puts the brand ring on the photo.

**Not in Figma yet:** `imageSrc` (an image fill in Figma). It is a button, so the place can be opened.

**Use it when:** you browse places in a row, as on Explore. **Not when:** it's a stay (use Stay Card or Stay Row).

---

## Section Header → `SectionHeader`

Made of a title and a Button (md, Link Color).

| Figma property | Type | Values (default) | React prop |
|---|---|---|---|
| Title | Text | any (Stays for you) | `title: string` |
| Button › label | Text | any (See all) | `actionLabel: string` |

**Tokens:** title `text-lg` bold in `text/primary/default`; padding `spacing/md` top, `spacing/xs` bottom.

**Not in Figma yet:** `showAction` (hide the action) and `onAction`. The title is an `h2`.

**Use it when:** a section of a screen needs a title and a "See all". **Not when:** it's the screen title (use the page `h1`).

---

## Search Bar → `SearchBar`

Figma component set `Search Bar` (`2048:164`) on the Components page. Made of two Icon Buttons (Back with `chevron-left`, Filters with `sliders-01`) around a summary of the search.

| Figma property | Type | Values (default) | React prop |
|---|---|---|---|
| State | Variant | Default, Hover, Pressed, Focus, Disabled (on the summary) | not a prop: CSS states. Disabled is `disabled` |
| Show Back | Boolean | True, False (True) | `showBack: boolean` |
| Show Filters | Boolean | True, False (True) | `showFilters: boolean` |
| Query | Text | any (Dibba, Fujairah) | `query: string` |
| Details | Text | any (12 to 15 Dec, 4 guests) | `details: string` |

**Tokens:**
- **Bar:** padding `spacing/md` left and `spacing/xl` right, gap `spacing/sm`.
- **Summary:** `component-height/xl` (52), `background/primary/default`, `border-width/sm` in `border/primary/default`, `border-radius/full`, padding `spacing/xl`. Query `text-md` medium, Details `text-sm` in `text/tertiary/default`.
- **Hover:** stroke `border/primary/strong/default`. **Pressed:** also fill `background/primary/pressed`. **Focus:** the brand ring on the summary. **Disabled:** text `text/primary/disabled`.

**Not in Figma yet:** `onBack`, `onEdit` and `onFilters`.

**Use it when:** a search has been made and the results show below, as on Search results. **Not when:** starting a search (use Search Field).

---

## Filter Chip → `FilterChip`

| Figma property | Type | Values (default) | React prop |
|---|---|---|---|
| State | Variant | Default, Hover, Pressed, Focus, Disabled (Default) | not a prop: CSS states. Disabled is `disabled` |
| Selected | Variant (on/off) | False, True (False) | `selected: boolean` |
| Show Dropdown | Boolean | True, False (False) | `showDropdown: boolean` |
| Label | Text layer (not a property) | any | `label: string` |

**Tokens:**
- **Default:** `component-height/md` (44), `background/primary/default`, `border/primary/default`, `border-radius/full`, the neutral bevel; label `text-md` medium in `text/primary/default`.
- **Selected:** `background/brand/solid/default`, `text/brand/on-solid/default`, the brand bevel.
- **Dropdown:** `chevron-down` at `icon-size/sm`, gap `spacing/xs`.
- **Figma differs** (see `docs/filter-chip-check.md`, Open): border `border/secondary/default`, inline padding `spacing/sm`, label `text-base`, and gloss fills. The values above are the code.

- **Hover:** `background/secondary/hover`; Selected `background/brand/solid/hover`.
- **Pressed:** `background/secondary/pressed`; Selected `background/brand/solid/pressed`.
- **Focus:** the brand ring (`effects/ring-brand/default` at `spacing/xs`, with a `background/primary/default` gap at `spacing/2xs`).
- **Disabled** (both Selected values): `background/secondary/default`, `border/secondary/default`, label `text/primary/disabled`, icon `icon/primary/disabled`, no bevel.

Check file: `docs/filter-chip-check.md`. A toggle chip sets `aria-pressed`. The dropdown list itself is not built.

**Use it when:** you filter a list, as on Search results. **Not when:** it's an action (use Button) or navigation (use Tab Bar).

---

## Stay Row → `StayRow`

`Nuzul / Stay Row` in Figma.

| Figma property | Type | Values (default) | React prop |
|---|---|---|---|
| Title | Text | any (Bayt Al Bahr) | `name: string` |
| Description | Text | any (Villa, 3 bedrooms) | `description: string` |
| Rating | Text | any (4.92) | `rating: string` |
| Reviews | Text | any (86) | `reviews: string` |
| Price | Text | any (AED 1,850) | `price: string` |
| Total | Text | any (AED 6,090 total) | `total: string` |

**Tokens:** photo 120 × 120 (no size token) at `border-radius/lg`; gap `spacing/lg`; name and price `text-md` semibold; description, reviews, "night" and total `text-sm` in `text/tertiary/default`; star at `icon-size/sm` in `icon/warning/default`.

**Not in Figma yet:** `imageSrc`. Figma's `Title` is `name` in code, to match Stay Card. Figma draws the star at 14 px and the total in Inter; code uses `icon-size/sm` (16) and the text font.

**Use it when:** you show many stays as a compact list. **Not when:** the photo should sell the stay (use Stay Card).

---

## Sign In Button → `SignInButton`

Figma component set `Sign In Button` (`2050:205`) on the Components page. It uses the marks `Mark / Apple logo, white` (`142:876`) and `Mark / Google G, four colour` (`142:880`) as instances, never redrawn.

| Figma property | Type | Values (default) | React prop |
|---|---|---|---|
| Provider | Variant | Apple, Google, Email (Apple) | `provider: 'Apple' \| 'Google' \| 'Email'` |
| State | Variant | Default, Hover, Pressed, Focus, Disabled | not a prop: CSS states. Disabled is the native `disabled` |

**Tokens:**
- **Shape:** `component-height/lg`, padding `spacing/md` and `spacing/lg`, gap `spacing/sm`, `border-radius/full`, `border-width/sm`. Label `text-md` semibold. Mark at `icon-size/md`.
- **Apple:** `sign-in-button/color/background/apple/default` (aliases `background/system/island/default`) and `sign-in-button/color/text/apple/default` (aliases `text/on-media/default`). Black and white in Light and Dark; Hover and Pressed keep the same look, as Apple asks.
- **Google:** `background/primary/default`, border `border/primary/strong/default`. **Email:** border `border/primary/default`. Both: Hover `background/secondary/hover`, Pressed `background/primary/pressed`.
- **Focus:** the brand ring with a `background/canvas/default` gap. **Disabled:** `background/secondary/default`, `border/primary/default`, `text/primary/disabled`.

**Not in Figma yet:** what each button does. The label is fixed per Provider.

**Use it when:** a person signs in or signs up, as on Welcome. **Not when:** any other action (use Button).

---

## Map Price Pin → `MapPricePin`

Figma component set `Map Price Pin` (`75:3153`) on the Components page. The price is a text layer, not a property: in code it is `price: string` (for example "AED 980").

| Figma property | Type | Values (default) | React prop |
|---|---|---|---|
| Selected | Variant (on/off) | False, True (False) | `selected: boolean` |

**Tokens:** padding `spacing/md` and `spacing/lg`, `border-radius/full`, `border-width/sm` in `border/primary/default`, fill `background/primary/default`, text `text/primary/default`, the `shadow/popover` effect (code: `effects/shadow-popover/default`). Text `text-md` semibold. Selected uses `background/brand/solid/default` and `text/brand/on-solid/default`.

**Not in Figma yet:**
- Selected has no border in Figma, so it is 2 pt smaller. Code gives Selected the same 1 px border in its fill colour, so the pin keeps its size. Open item in `docs/map-price-pin-check.md`.
- `onClick` and the stay it shows: the pin is a button with `aria-pressed`, and the Map page decides what it selects.
- Hover and Pressed are code-only, from the state tokens (`background/secondary/hover` and `background/primary/pressed`; Selected uses the brand solid hover and pressed). Focus is the brand ring. Disabled is not built.

**Use it when:** a stay's price sits on the map, one pin per stay. **Not when:** the stay needs a card (use Map Stay Card) or the price is in a list (use Stay Row).

---

## Map Stay Card → `MapStayCard`

Figma component set `Map Stay Card` (`2056:333`) on the Components page. It wraps a `Nuzul / Stay Row` (`StayRow`) in a card.

| Figma property | Type | Values (default) | React prop |
|---|---|---|---|
| State | Variant | Default, Hover, Pressed, Focus, Disabled (Default) | not a prop: CSS states. Disabled is `disabled: boolean` |
| Stay Row fields | Text | as on StayRow | the same props as `StayRow` (`name`, `description`, `rating`, `reviews`, `price`, `total`, `imageSrc`, `imageAlt`). Figma's Unit has no prop: "night" is fixed in Stay Row |

**Tokens:** padding and gap `spacing/md`, `border-radius/xl`, `border-width/sm` in `border/primary/default`, fill `background/primary/default`, the `shadow/popover` effect. Hover `background/secondary/hover`, Pressed `background/primary/pressed`, Disabled `background/secondary/default` with text `text/primary/disabled` and star `icon/primary/disabled`.

**Not in Figma yet:**
- Focus: the Figma Focus state has the brand ring, but it is not built. The card is not focusable, so Hover and Pressed show only as a background change and cannot be reached by keyboard.
- The card is 370 px wide, set in the component's CSS (`MapStayCard.css`).

**Use it when:** a map pin is selected and its stay is shown over the map. **Not when:** a list of stays (use Stay Row) or a browse feed (use Stay Card).

