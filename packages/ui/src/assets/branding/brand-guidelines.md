# Suq-Alhalal Brand Guidelines

## 1. Identity

Suq-Alhalal is represented by a minimal livestock head with a doorway cut from its center. The animal identifies the marketplace category immediately; the doorway communicates access to a market without adding a second illustrative element.

The mark must remain simple. Do not add fences, fields, tools, feed, meat, shopping carts, location pins, religious symbols or hidden letters.

## 2. Logo configurations

### Primary horizontal lockup

Use the symbol to the left of the wordmark for most brand communication.

- Light surfaces: `logo/svg/lockup-horizontal-light.svg`
- Dark surfaces: `logo/svg/lockup-horizontal-dark.svg`

### Symbol

Use the standalone symbol for app icons, avatars, favicons and compact controls.

- Primary forest green: `logo/svg/icon-primary.svg`
- Supporting meadow green: `logo/svg/icon-accent.svg`
- Deep pine: `logo/svg/icon-black.svg` (legacy filename retained for compatibility)
- White reverse: `logo/svg/icon-white.svg`

### Wordmark

Use the standalone wordmark only when the livestock symbol already appears nearby.

## 3. Clear space

Let **x** equal the width of the central doorway opening. Keep at least **1x** of empty space around the standalone symbol and around every edge of the full lockup.

For an app icon, keep the artwork inside a central 72% safe area. Platform masks are applied by iOS and Android; never bake an extra rounded mask into a store icon.

## 4. Minimum size

- Standalone symbol: 16 px minimum digitally; 6 mm minimum in print.
- Horizontal lockup: 120 px minimum digitally; 28 mm minimum in print.
- Below 24 px, use the symbol without the wordmark.

## 5. Brand colors

| Role       | Name            |       Hex |           RGB |
| ---------- | --------------- | --------: | ------------: |
| Primary    | Pasture Green   | `#4F6C4E` |   79, 108, 78 |
| Supporting | Meadow Green    | `#7E9B70` | 126, 155, 112 |
| Deep       | Deep Pine       | `#2C3A26` |    44, 58, 38 |
| Neutral    | Pale Sage       | `#D9E5D5` | 217, 229, 213 |
| Accent     | Soft Sage       | `#B9CCB3` | 185, 204, 179 |
| Surface    | White           | `#FFFFFF` | 255, 255, 255 |
| Error only | Destructive Red | `#B42318` |   180, 35, 24 |

Pasture Green is the default logo color. Pale Sage and Soft Sage are supporting surfaces, not substitutes for the primary mark on white. Deep Pine anchors dark surfaces and high-contrast one-color use. Destructive Red belongs to product feedback and must never color the logo.

## 6. Background use

- On white or Pale Sage: use Pasture Green.
- On Deep Pine: use white or Pale Sage.
- On photography: use a solid white or Deep Pine holding shape if contrast is uncertain.
- Preserve at least 4.5:1 contrast for nearby functional text. The symbol itself must always remain visibly distinct from its background.

## 7. Typography

### Latin wordmark

Direction: open humanist sans, medium weight, comfortable width and soft terminals.

Preferred licensed/system option:

```text
Avenir Next Medium
```

Open-source implementation option:

```text
Nunito Sans Medium
```

Do not use condensed, slab-serif, Western, stencil or heavy industrial lettering.

### Product typography

- Arabic: IBM Plex Sans Arabic
- Latin UI fallback: IBM Plex Sans

Use real registered font weights rather than synthetic bolding.

## 8. App icon

The app icon uses a Pasture Green background and a white symbol. The supplied 1024 px source has no baked rounded corners. Android adaptive assets separate foreground and background.

Do not add text to the app icon. Do not reduce the symbol below its supplied safe area.

## 9. Incorrect use

Never:

- stretch, skew or rotate the mark;
- alter the doorway proportions;
- add outlines, gradients, shadows, bevels or textures;
- place the mark on a low-contrast color;
- recolor it outside the approved neutral palette;
- rearrange the lockup spacing;
- replace the wordmark with a heavy or condensed face;
- add category illustrations around the icon.

## 10. Test status

The included test sheets cover:

- light and dark backgrounds;
- one-color and grayscale reproduction;
- 16, 24, 32, 48 and 64 px sizes;
- blur/squint silhouette recognition;
- zoomed geometry and safe-area review.
