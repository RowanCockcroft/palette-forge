# Palette Forge

A dependency-free color utility for generating shade scales and checking WCAG contrast ratios from Node.js.

## Usage

```sh
node index.js 3366cc
```

The command prints CSS custom properties and their contrast ratios against black and white.

## API

- `shades(hex)` returns ten hex shades.
- `cssVariables(hex)` formats shades as CSS variables.
- `contrastRatio(a, b)` calculates WCAG relative-luminance contrast.
- `normalizeHex(hex)` validates and normalizes a six-digit color.

## Test

```sh
npm test
```

## License

MIT
