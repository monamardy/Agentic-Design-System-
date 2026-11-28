# Changelog

What changed in the Nuzul design system, and when. Newest first.

## 2026-11-29: Explore screen

**Added**
- **The Explore screen in React,** built only from our components and tokens.
- **Tab Bar,** the fifth React component (Explore, Saved, Trips, Profile).
- **`docs/patterns.md`,** which describes how a screen is made.

**Not yet**
- **Three parts of Explore still have no component:** the Search field, Destination and Section Header. The page shows a note in their place.

## 2026-11-28: Components, tokens and the React app

**Added**
- **Four React components** made from Figma: Button, Icon Button, Badge and Stay Card.
- **A Components page** that shows every state, in Light and Dark.
- **Storybook,** with a story for each component and an accessibility check.
- **A build check** that refuses typed colours and sizes.
- **Token files** in `tokens/`, with the CSS made from them by `npm run tokens`.
