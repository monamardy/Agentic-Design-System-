// Builds the CSS from the token files. Run it with: npm run tokens
// build/css/tokens.css       Light, on :root (primitives, size, typography, semantic colour, component)
// build/css/tokens.dark.css  Dark, on [data-theme="dark"] (only the tokens that change: semantic and component colour)
// The CSS is generated. Never edit it by hand: change Figma, update tokens/, then run npm run tokens.
import StyleDictionary from 'style-dictionary';

const shared = [
  'tokens/primitives/*.tokens.json',
  'tokens/semantic/size.tokens.json',
  'tokens/semantic/typography.tokens.json',
  'tokens/component/*.tokens.json',
];

// No size transform: our dimensions are already "12px" in the token files.
const transforms = ['attribute/cti', 'name/kebab', 'color/css', 'fontFamily/css'];

const themes = [
  {
    source: [...shared, 'tokens/semantic/color.light.tokens.json'],
    destination: 'tokens.css',
    selector: ':root',
    filter: undefined,
  },
  {
    source: [...shared, 'tokens/semantic/color.dark.tokens.json'],
    destination: 'tokens.dark.css',
    selector: '[data-theme="dark"]',
    // Component colours are repeated here so they pick up the Dark semantic values.
    filter: (token) =>
      token.filePath.includes('color.dark.tokens.json') || token.filePath.includes('component/'),
  },
];

for (const theme of themes) {
  const sd = new StyleDictionary({
    usesDtcg: true,
    source: theme.source,
    log: { verbosity: 'default' },
    platforms: {
      css: {
        transforms,
        buildPath: 'build/css/',
        files: [
          {
            destination: theme.destination,
            format: 'css/variables',
            filter: theme.filter,
            options: { selector: theme.selector, outputReferences: true },
          },
        ],
      },
    },
  });
  await sd.buildAllPlatforms();
}
