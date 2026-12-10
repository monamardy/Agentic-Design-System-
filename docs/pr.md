# Build the Map screen and its two components

## What changed
- **Map Price Pin** (`MapPricePin`): a price on the map, as a button with `aria-pressed`. Selected uses the brand fill and a 1 px border in that fill, so it keeps its size. Hover and Pressed come from the state tokens (code only).
- **Map Stay Card** (`MapStayCard`): the stay of the selected pin, wrapping Stay Row in a 370 px card. Disabled dims the text and star.
- **Map screen** (`#map`, Figma `121:5670`): the Search Bar, five pins, the Recentre button, labels and the card. Tapping a pin shows its stay. "Show map" on Search results opens it.
- **Docs:** both components are in `docs/component-registry.md`, with check files `docs/map-price-pin-check.md` and `docs/map-stay-card-check.md`.

## Why
The Map is the last screen in the Figma set, and it uses only parts that now exist as components.

## How it was checked
- `npm run build` and `check:tokens` pass.
- In the browser, the Map renders with no console errors. Clicking a pin selects it and updates the card, and the card has no leaked attributes.
- Sizes with no token keep a `raw-ok:` reason on the same line (card width 370, the pin and label positions from Figma).

## Not done
- **Map colours:** the map drawing (`public/map/map-drawn.svg`) has typed fills and stays light in Dark. It waits for the Figma clean-up, which links its fills to `map/*`.
- **Recentre in Dark:** in Figma, Recentre stays light in Dark.
- **Figma clean-up:** Explore uses Stay Card instances, and Filter Chip states are not designed.
- **Disabled pin:** not built. Figma has no Disabled state for the pin.
- **Card height:** the card is 146 px in code (120 photo, 12 padding each side, 1 px border each side), and 144 px in Figma.
- **Review:** the `@reviewer` pass ran once; its findings are fixed here except the Map colours above.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
