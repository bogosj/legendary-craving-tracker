# Asset Attribution & Licensing

All game data and sprite assets used in this project are sourced from the [NecroMerger Wiki](https://necromerger.wiki.gg/) and its contributors, where they are licensed under the [Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/) license.

Under the ShareAlike terms of CC BY-SA 4.0, these assets and any derivatives made from them are **not** covered by the repository's MIT `LICENSE` and remain licensed under **CC BY-SA 4.0** with no additional restrictions.

## Covered Files & Modifications

- **`public/images/*.webp`** (all legendary, prism, rune, and Wobular sprites):
  - Sourced from the [NecroMerger Wiki](https://necromerger.wiki.gg/).
  - Modified by converting source sprites to WebP (preserving animation frames for legendary and prism sprites).
- **`public/favicon-32.png`, `public/favicon-64.png`, `public/icon-192.png`, `public/icon-512.png`**:
  - Derived from the Wobular sprite (`public/images/wobular.webp`).
  - Modified by resizing/upscaling to PNG at each target icon resolution.
- **`public/apple-touch-icon.png`, `public/icon-maskable-512.png`**:
  - Derived from the Wobular sprite (`public/images/wobular.webp`).
  - Modified by resizing and compositing onto a `#0b0d14` background.
- **`public/favicon.svg`**:
  - Derived from the Wobular sprite (`public/images/wobular.webp`).
  - Modified by embedding the WebP sprite inside an SVG wrapper.

## Disclaimer

NecroMerger and its original in-game artwork are &copy; Grumpy Rhino Games. This is an unofficial fan tool and is not affiliated with, sponsored by, or endorsed by Grumpy Rhino Games or the NecroMerger Wiki.
