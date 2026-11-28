---
name: build-component
description: Build a new Nuzul component in the Figma file, the same way every time, following the Rules and the Pattern in CLAUDE.md. Use when asked to build, add or make a component (card, chip, field and so on) in Figma.
---

# Build a component in Figma

Usage: `/build-component <component name and what it should do>`

The Figma file is the one named in CLAUDE.md. Never build in another file.

## 1. Read before you plan
- Read `CLAUDE.md`, in particular **Rules** and **Pattern for every new component**.
- If the component appears on a screen, read that frame once in Figma (layers, sizes, variables).
- List the existing components and tokens you can reuse.

## 2. Plan, then wait
Write a short plan and stop until the user says OK:
- **Parts:** for each part, the existing component it uses (an instance). If a part has no component, name it as missing. Don't draw it.
- **Properties:** in this order: Size, Hierarchy, State, Selected, then Booleans (`Show <Thing>`), text and instance swaps. Give the values and the default for each.
- **Tokens:** the semantic tokens for each colour, space, radius, stroke and text value. If a token is missing, ask before creating one.
- **Page:** where it goes (an existing family page, or a new one if the user names it).
- **Anything the request leaves open:** ask about it.

## 3. Build
- Use auto layout everywhere. Link every gap, padding, radius, colour, stroke and text value to a variable, including line height and stroke weight. Never use a primitive.
- Use instances of our components. Link overrides inside them to tokens too.
- If it is interactive, add Default, Hover, Pressed, Focus (a visible ring) and Disabled. Don't add a variant property with only one option.
- Lay the variants out in a tidy grid, with the gap linked to a token.
- Write the description: what it is, when to use it, and when not to (naming only components that exist).

## 4. Check
- Take a screenshot of the set, then of an instance in a Light frame and in a Dark frame. Fix anything clipped, overlapping or unreadable.
- Run a read-only scan for unlinked values and primitives. It must find none, apart from the exceptions in CLAUDE.md.
- Write `docs/<component>-check.md`: every value and its variable, and any value without one, with the reason.
- Run `@reviewer` on that file and report its verdict.

## 5. Finish
- Add the component to "About the system" in CLAUDE.md.
- Tell the user what was built, where it is, and what is still open. Don't call it done until the checks pass.
