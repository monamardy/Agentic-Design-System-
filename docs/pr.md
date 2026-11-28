# Build the Explore screen from our components

## What changed
- **Explore page** (`src/pages/Explore.tsx`, at `localhost:5173/#explore`): built from the Figma Explore frame, using only our components and tokens. It has the header (greeting and Notifications Icon Button), two Stay Cards and the Tab Bar fixed at the bottom.
- **Tab Bar**, the fifth React component (`src/components/TabBar/`): four Tab Items (Explore, Saved, Trips, Profile), with Selected from Figma. It's added to the registry, the Components page and Storybook.
- **`docs/patterns.md`**: how a screen is made, in words. It lists the parts of Explore in order, the component for each, the spacing between them, and what scrolls and what stays.
- **Three parts are missing on purpose.** The Search field, Destination and Section Header have no React component yet, so the page shows a visible note for each. They aren't drawn.

## Why
The agent should build screens only from the system. A drawn part would be a copy nobody owns, so missing parts are named instead and become components first.

## How it was checked
- **Build and token check:** `npm run build` passes. The check refuses typed colours and sizes, and was shown to fail on a test `#ff0000`.
- **Looks:** Explore was compared with the Figma frame in the browser. The Tab Bar is fixed at the bottom of the 402 × 874 screen, and choosing a tab moves the selection.
- **System:** `@reviewer` checked the branch against `CLAUDE.md`, `docs/component-registry.md` and `docs/patterns.md`.
- **Access:** there's one `h1`, a `main` landmark, a named `nav` for the Tab Bar, real buttons with `aria-current`, and a visible focus ring.

## Reviewer report
**Verdict: Pass with notes.** All five checks passed:
1. Only our components.
2. Only tokens.
3. Tab Bar matches the registry.
4. Keyboard, focus and landmarks.
5. Light and Dark.

These notes are fixed in this branch:
- The Tab Bar didn't respond to clicks.
- A comment wrongly said `selectedIndex` wasn't in Figma.
- A fragile CSS selector.
- patterns.md now says where page-only tools like the Light/Dark switch live.

These notes are left open:
- **Blur radius:** the Tab Bar glass blur reuses the spacing token `spacing/2xl` (24), because there is no blur token.
- **Two Tab Bars:** the Components page shows two Tab Bars, so it has two `nav` landmarks with the same name.
- **Focus ring widths:** the focus ring uses spacing tokens for its widths in every component. It's the house pattern, and still to be decided.

## What was not checked
- **Photos:** the Stay Card photos aren't exported from Figma yet, so cards show the photo fill colour.
- **Dark mode on Explore:** Explore was only checked in Light. The tokens exist for Dark, but nobody looked at the page in Dark.
- **Real devices:** nothing was tested on a phone or in Windows high-contrast mode.
