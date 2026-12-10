# Nuzul Design System

This folder is the working space for the Nuzul design system. Here we:

- **Read** the Nuzul Figma file.
- **Check** it: audit what's there and find gaps and inconsistencies.
- **Write** our rules for using the system.
- **Build** its components.
- **Make** its design tokens and CSS.

## Rules

Each rule answers a problem found in `docs/audit.md`. The number is the Library check it belongs to.

**Tokens**
- **(1)** Each group has one name (`background/`, never `bg/`). Token names follow `group/role/variant/state` and end in a state, such as `/default` or `/hover`.
- **(1)** One idea gets one word: `on-media` for anything on a photo, `border-radius` for corners, `icon-size` for icon sizes. `icon/` is only for icon colours.
- **(1)** Primitives are named by family and step (`color/orange/300`), never by where they are used.
- **(1)** Collection names follow one style: `Primitives`, `Semantic: Color`, `Semantic: Size`, `Semantic: Typography`, `Component`.
- **(2)** Every token's description says where to use it, with a real example. It doesn't only give the value or repeat the name.
- **(2)** Descriptions use the right words: hierarchy is Primary or Secondary, and a state is Default, Hover, Pressed, Focus, Disabled or Error.
- **(3)** Every colour token has a Light and a Dark value. Component tokens alias semantic tokens, and semantic tokens alias primitives.

**Components**
- **(4)** Every colour, space, corner, border and text value is linked to a variable, including line height and stroke weight. Overrides inside a nested instance are linked too. The only exceptions are icon vector geometry and third-party logos.
- **(5)** Components use semantic or component tokens, never primitives.
- **(6)** Property names and values are in Title Case. Sizes are the exception: `sm`, `md`, `lg`.
- **(6)** A selected or saved state is a `Selected=False/True` variant. `State` only means interaction: Default, Hover, Pressed, Focus or Disabled.
- **(6)** Component names carry no platform or version notes. Those go in the description.
- **(7)** Show or hide is a Boolean named `Show <Thing>`, with True or False. Any change in look is a variant.
- **(7)** Don't add a variant property with only one option.
- **(7)** Every property controls a layer. Remove a property that controls nothing.
- **(8)** Every component has a description: what it is, when to use it, and when not to use it, pointing to the right component.
- **(8)** A description only names components that exist, and only promises what is built.

**Tokens and CSS**
- A change starts in Figma. Then the token files in `tokens/` are updated from Figma, and then the CSS is built.
- `tokens/` holds DTCG JSON files with the same names and links as Figma: 3 primitives files, 4 semantic files (colour Light, colour Dark, size, typography) and 1 component file.
- The CSS in `build/css/` (`tokens.css` for Light, `tokens.dark.css` for Dark) is made from the tokens by `npm run tokens`. Never edit it by hand. The React app only imports and uses it (`src/main.tsx`), never copies or changes it.
- `tokens-demo.html` and every page or component in `src/` use only token names (`var(--…)`), never a typed colour or size.

## Pattern for every new component

1. **Use our components first.** Build from instances of existing components (Badge, Icon Button, icons and so on) and our tokens. If a part has no component, say so and don't draw it.
2. **Plan first.** List the parts, properties and tokens, and wait for an OK before building in Figma.
3. **Properties in this order:** Size, Hierarchy, State, Selected, then Booleans, text and instance swaps.
4. **States:** an interactive component gets Default, Hover, Pressed, Focus and Disabled from the state tokens. Focus is a visible ring (`effects/ring-brand/default`).
5. **Auto layout everywhere**, with every gap, padding, radius, colour, stroke and text value linked to a variable.
6. **Check it in Light and Dark** before calling it done.
7. **Write the description** (rule 8), and add the component to "About the system" below.
8. **Check it:** list its values in `docs/<component>-check.md`, then run `@reviewer` on that file.

## About the system

Nuzul is a mobile stays app (iPhone, 402pt wide). The Figma file key is `STxEt8TZ29Xf9VaWpVf28f`.

**Tokens** (Figma variables), in three layers:
- **Primitives**: raw colours (brand, neutral, ink, alpha, status, map), a `scale/*` spacing ramp, radii, font sizes, and the Readex Pro font family.
- **Semantic**: `Semantic: Color` (Light and Dark modes), `Semantic: Size` (spacing, radius, border width, component height, icon size) and `Semantic: Typography` (one Mobile mode).
- **Component**: button, input and sign-in button colours (Light and Dark).

There are no text styles. There is one effect style, `shadow/popover`.

**Components**: Button, Icon Button, Filter Chip, Tab Bar, Tab Item, Section Header, Search Field, Search Bar, Sign In Button, Page Indicator, Home Indicator, Badge, Map Price Pin, Icon, product pieces (`Nuzul / Destination`, `Nuzul / Stay Row`), 20 icons and third-party sign-in marks. Button, Icon Button and Filter Chip have all five interaction states. **Stay Card** (`Selected`, `Show Badge`, `Name`, `Place`, `Price`) is on the **Cards** page. **Map Stay Card** (`State`, five states, wraps a Stay Row, `shadow/popover`) is on the **Components** page and used on 04 Map.

**Screens**: 01 Welcome, 02 Explore, 03 Search results, 04 Map.

**Known gaps** to keep in mind:
- The swatch labels on the Foundations page (e.g. `color/surface/background/page`) don't match the real variable names (e.g. `background/primary/default`).
- There are input tokens but no Input component.
- 01 Welcome and 03 Search results still link some layers to variables from the old remote library (same names, not ours). 02 Explore and 04 Map are relinked to local variables.
- Filter Chip in Figma differs from code in border, inline padding, label size and gloss (`docs/filter-chip-check.md`).
- Map drawing stroke weights are typed in Figma and code; rule 4 does not yet say whether map illustration geometry is exempt.

## Multi-platform

Goal: one source of truth, many platforms. Figma variables are the source, and `tokens/*.json` (DTCG) is the single source of truth in code. Style Dictionary generates every platform output from the same tokens:
- CSS for the React web app (`build/css/`), the reference implementation and documentation of the system.
- A JS theme for React Native.
- Swift for iOS.
- Kotlin Compose for Android.

The React Native (Expo) app is the mobile product. It is built from the same tokens, registry and patterns.

**Status:** only the CSS output exists today. The other platforms are planned, not built.

**Rules**
- A change starts in Figma. Then `npm run tokens` updates every platform.
- Every platform output is generated from `tokens/`. Never edit files in `build/` by hand.
- The mobile app uses only the generated theme and our components. No raw values.
- Component names and props are the same as in Figma and `docs/component-registry.md`, on every platform.
