# Nuzul Design System

The design system behind **Nuzul**, a mobile app for booking stays. Design decisions live in Figma and flow one way into code:

**Figma variables → design tokens (DTCG JSON) → CSS custom properties → React components → screens**

A change starts in Figma. The tokens are exported to `tokens/`, Style Dictionary builds the CSS, and every component reads only that CSS, so a colour or spacing change in Figma reaches every screen without touching component code.

<img width="1672" height="941" alt="Agentic Design System Workflow" src="https://github.com/user-attachments/assets/daca8d97-fa2f-48dd-9411-da5d27f32fc2" />

## What's inside

| Layer | Where | What |
|---|---|---|
| Tokens | `tokens/` | Three tiers. **Primitives**: palette (including map colours), scale, radii, type. **Semantic**: colour in Light and Dark, size, typography, effects (focus ring, bevel, gloss, scrim). **Component**: button, input and sign-in button colours. Written in the W3C DTCG format |
| CSS | `build/css/` | `tokens.css` (Light, `:root`) and `tokens.dark.css` (Dark, `[data-theme="dark"]`), generated with references kept (`var(--…)` chains) |
| Components | `src/components/` | Button, Icon Button, Badge, Stay Card, Tab Bar, Search Field, Destination, Section Header, Search Bar, Filter Chip, Stay Row, Sign In Button, Map Price Pin and Map Stay Card. Each has the same name and properties as in Figma, and every interaction state |
| Screens | `src/pages/` | A Components page with every variant and state in Light and Dark, and the Welcome, Explore, Search results and Map screens |
| Docs | `docs/` | The library audit, the Figma-to-React component registry, the screen patterns, and a check file for each component that lists every value and the variable it uses |

## Getting started

You need Node 22 or later.

```bash
npm install
```

```bash
npm run dev
```

The app runs at http://localhost:5173 and opens on the Components page. The screens are at `#welcome`, `#explore`, `#search` and `#map`, and the switch at the top changes Light and Dark.

## Scripts

| Command | What it does |
|---|---|
| `npm run tokens` | Builds `build/css/` from `tokens/` with Style Dictionary |
| `npm run dev` | Starts the app with Vite |
| `npm run build` | Generates the token CSS, runs the token check, then a production build with Vite |
| `npm run check:tokens` | Fails if any component or page uses a hard-coded colour or size instead of a token |
| `npm run storybook` | Opens Storybook at http://localhost:6006, with every component story and an accessibility check |

## Principles

- **One source of truth.** Tokens come from Figma variables, and the CSS is generated, never edited by hand.
- **No raw values.** Components use semantic and component tokens only, and the build enforces it.
- **Same API as Figma.** Property names, options and order match the Figma components (`docs/component-registry.md`).
- **Components first.** Screens are composed only from components. A part without a component is flagged, not drawn (`docs/patterns.md`).
- **Light and Dark** come from the same tokens, switched with `data-theme`.

## Status

All four screens are built in Figma and in React, from components only, in Light and Dark.

| Screen | Route | Built from |
|---|---|---|
| 01 Welcome | `#welcome` | Sign In Button, Button, scrim tokens |
| 02 Explore | `#explore` | Search Field, Destination, Section Header, Stay Card, Tab Bar |
| 03 Search results | `#search` | Search Bar, Filter Chip, Stay Row, Button |
| 04 Map | `#map` | Search Bar, Map Price Pin, Map Stay Card, Icon Button |

Every screen in Figma is linked to the file's own variables, and the components match between Figma and code.

| Area | State |
|---|---|
| Figma variables, DTCG tokens, CSS output, React components and screens | Implemented |
| Figma Foundations page | Partial: swatch labels still use an older naming scheme and don't match the variable names |
| Input component | Planned: input tokens exist, the component doesn't yet |
| React Native, Swift and Kotlin Compose outputs | Planned: Style Dictionary generates CSS only today |

## Project preview

Screenshots from the Figma file, the running React app and Storybook. Nothing here is mocked up.

**Figma: the four screens.** Each is built from component instances and bound to the file's variables.

<img src="docs/assets/figma-screens.jpg" width="900" alt="Figma canvas showing the four Nuzul screens side by side: 01 Welcome with sign-in buttons, 02 Explore with destinations and a stay card, 03 Search results with filter chips and stay rows, and 04 Map with price pins and a map stay card">

**Figma: component library.** Button, Icon Button and Filter Chip with their five states: Default, Hover, Pressed, Focus and Disabled. Filter Chip shows both `Selected=False` and `Selected=True`.

<img src="docs/assets/figma-buttons-section.png" width="460" alt="Figma Buttons section: Button in Link Color and Primary hierarchies, Icon Button and Filter Chip, each in Default, Hover, Pressed, Focus and Disabled states">

**React: Light and Dark from the same tokens.** Explore and Map at `#explore` and `#map`. Only `data-theme` changes between the two.

<img src="docs/assets/react-explore-map-light-dark.jpg" width="900" alt="React app screens Explore and Map, each shown in Light mode and Dark mode next to each other">

**Storybook.** Every component has stories for its main variants and states, with Controls for its properties and an accessibility check. This is Filter Chip, `Selected=True`.

<img src="docs/assets/storybook-filter-chip.jpg" width="900" alt="Storybook with the component list in the sidebar, the Filter Chip Selected story in the canvas, and its selected, showDropdown and label controls below">

**From token to CSS.** The Primary Button fill goes through all three tiers. The component token aliases a semantic token, which aliases a primitive:

```jsonc
// tokens/component/color.tokens.json
"button": { "color": { "background": { "primary": { "default": {
  "$value": "{background.brand.solid.default}", "$type": "color" } } } } }

// tokens/semantic/color.light.tokens.json
"background": { "brand": { "solid": { "default": {
  "$value": "{color.brand.500}", "$type": "color" } } } }
```

```css
/* build/css/tokens.css (generated) */
--color-brand-500: #036762;
--background-brand-solid-default: var(--color-brand-500);
--button-color-background-primary-default: var(--background-brand-solid-default);

/* src/components/Button/Button.css */
background: var(--button-color-background-primary-default);
```

**Agentic workflow.** The rules in `CLAUDE.md` are applied by project agents and skills:

- `.claude/agents/reviewer.md`: a read-only reviewer that checks a component's check file against the rules and cites evidence for each finding.
- `.claude/skills/build-component/`: builds a Figma component the same way every time: read, plan and wait for approval, build, check, finish.
- `.claude/skills/build-react-component/`: builds a React component from its entry in `docs/component-registry.md`.

The design rules and workflow are in `CLAUDE.md`. Changes are listed in `CHANGELOG.md`.
