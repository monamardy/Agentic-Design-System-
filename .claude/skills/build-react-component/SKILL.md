---
name: build-react-component
description: Use when building a React component from our Figma. It takes any component name in docs/component-registry.md, for example /build-react-component Button.
---

# Build a React component from the registry

Usage: `/build-react-component <component name from docs/component-registry.md>`

1. **Read the registry.** Open that component's section in `docs/component-registry.md`. This is the source. Don't read Figma unless the section is missing or the user says Figma changed.
2. **Use the same names as Figma.** The component name is the Figma name in PascalCase (`Stay Card` becomes `NuzulStayCard`). Props are the Figma property names in camelCase, in the order Size, Hierarchy, State, then the rest.
3. **Never make up a property.** If the code needs something Figma doesn't have, it must already be listed under "Not in Figma yet". If it isn't, stop and ask.
4. **Use only our tokens.** Every colour, space, radius, border and type value is `var(--…)` from `build/css`. Write no hex, rgb or px values. If a value has no token, keep it and mark it on the same line with a `/* raw-ok: reason */` comment.
5. **Make every variant and state.** Variants are props. Hover, Pressed and Focus are CSS (`:hover`, `:active`, `:focus-visible`). Disabled uses the native attribute. Also support `data-state="hover|pressed|focus"` so the Components page can show each state.
6. **Use our components inside.** If the registry says a component is made of others (Stay Card uses Badge and Icon Button), import them from `src/components`. Don't redraw them.
7. **Put it in place.** Create `src/components/<Name>/<Name>.tsx` with `<Name>.css` beside it, and export it from `src/components/index.ts`.
8. **Check it.** Run `npm run build`. It must pass, including the token check. Then add the component to the Components page.
