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

Icons come from the Figma icon set as `<Icon name="…" />`, drawn with `currentColor`. The 8 icons used so far are `heart`, `bell-01`, `sliders-01`, `star-01`, `compass-01`, `luggage-01`, `user-01` and `search-md`.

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
- Hover, Pressed and Disabled aren't designed in Figma. The code only adds the Focus ring, because the keyboard needs it.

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

## Tab Bar → `TabBar` (added in Topic 8)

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
