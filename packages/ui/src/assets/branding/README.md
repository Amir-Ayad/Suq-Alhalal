# Suq-Alhalal Brand Kit

This folder contains the production-ready identity for **Suq-Alhalal**.

## Brand idea

The mark uses one concept only: a livestock head. A simple doorway is cut from the center to represent the market. The doorway is negative space, so the symbol remains legible in one color and at small sizes.

## Quick start

- Use `logo/svg/lockup-horizontal-light.svg` on light backgrounds.
- Use `logo/svg/lockup-horizontal-dark.svg` on deep pine backgrounds.
- Use `logo/svg/icon-primary.svg` when only the symbol is needed.
- Use `logo/svg/lockup-horizontal-sand.svg` on pale sage backgrounds. The legacy filename is retained for compatibility.
- Use `app-icons/app-icon-1024.png` for the iOS icon source.
- Use the files in `app-icons/android-adaptive/` for Android adaptive icons.
- Import `tokens/brand-tokens.json`, `tokens/brand.css`, or `tokens/brand.ts` in product code.

## Contents

```text
Suq-Alhalal-Branding/
├── brand-guidelines.md
├── logo/
│   ├── svg/              Editable vector masters
│   └── png/              Transparent raster exports
├── app-icons/            iOS, Android adaptive, favicon and splash assets
├── tests/                Small-size, blur, color and background checks
├── tokens/               JSON, CSS and TypeScript brand tokens
└── source/               Reproducible asset generator
```

## Typography

The wordmark direction is a light, open humanist sans serif. The editable SVG uses:

```css
font-family: "Avenir Next", "Nunito Sans", "IBM Plex Sans", sans-serif;
font-weight: 500;
```

Use **IBM Plex Sans Arabic** for Arabic product typography. Do not use IBM Plex Sans Arabic to recreate the Latin wordmark.

## Regenerating raster assets

From the branding folder:

```bash
python3 source/generate_assets.py
```

The script requires Pillow and uses the included SVG geometry as its source of truth.
