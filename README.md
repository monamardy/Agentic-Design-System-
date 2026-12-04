# Nuzul Design System

The design system behind **Nuzul**, a mobile app for booking stays. Design decisions live in Figma and flow one way into code:

**Figma variables → design tokens (DTCG JSON) → CSS custom properties → React components → screens**

A change starts in Figma. The tokens are exported to `tokens/`, Style Dictionary builds the CSS, and every component reads only that CSS, so a colour or spacing change in Figma reaches every screen without touching component code.

<img width="1672" height="941" alt="Agentic Design System Workflow" src="https://github.com/user-attachments/assets/daca8d97-fa2f-48dd-9411-da5d27f32fc2" />

## What's inside

| Layer | Where | What |
|---|---|---|
| Tokens | `tokens/` | 229 tokens in three tiers. **Primitives**: palette, scale, radii, type. **Semantic**: colour in Light and Dark, size, typography. **Component**: button and input colours. Written in the W3C DTCG format |
| CSS | `build/css/` | `tokens.css` (Light, `:root`) and `tokens.dark.css` (Dark, `[data-theme="dark"]`), generated with references kept (`var(--…)` chains) |
| Components | `src/components/` | Button, Icon Button, Badge, Stay Card, Tab Bar, Search Field, Destination, Section Header, Search Bar, Filter Chip, Stay Row and Sign In Button. Each has the same name and properties as in Figma, and every interaction state |
| Screens | `src/pages/` | A Components page with every variant and state in Light and Dark, and the Explore, Search results and Welcome screens |
| Docs | `docs/` | The library audit, the Figma-to-React component registry and the screen patterns |

## Getting started

You need Node 22 or later.

```bash
npm install
```

```bash
npm run dev
```

The app runs at http://localhost:5173. Explore is at http://localhost:5173/#explore.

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

| Screen | Status |
|---|---|
| Explore | Built |
| Search results | Built |
| Welcome | Built |
| Map | Planned |

The design rules and workflow are in `CLAUDE.md`. Changes are listed in `CHANGELOG.md`.
