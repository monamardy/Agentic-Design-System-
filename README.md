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
| `npm run build` | Runs the token check, then a production build |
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

**Known gaps**
- There are input tokens, but no Input component yet.
- The swatch labels on the Figma Foundations page don't match the variable names.
- Map drawing stroke weights are fixed values. The rules don't yet say whether map illustration geometry is exempt, as icon geometry is.

The design rules and workflow are in `CLAUDE.md`. Changes are listed in `CHANGELOG.md`.
