# Kai logo

The "trace K" mark and the Kai wordmark. The lettering is converted to outlines,
so no font needs to be installed.

## Pick a layout

| Layout | File name starts with | Use it for |
| --- | --- | --- |
| Horizontal | `logo` | The default: headers, documents, decks, invoices |
| Stacked | `logo-stacked` | Narrow or tall spaces, covers, merchandise |
| Mark only | `logo-mark` | Where the name already appears nearby |
| Wordmark only | `logo-wordmark` | Where the mark already appears nearby |

## Pick a colour

| Suffix | Colours | Use it on |
| --- | --- | --- |
| none | Ink with a violet node | White and light backgrounds |
| `-on-dark` | Paper with a lilac node | Night and other dark backgrounds |
| `-black` | Solid black | One-colour print, engraving, fax |
| `-white` | Solid white | Photos, strong colours, one-colour reversed print |

## Pick a format

| Folder | What it is | Use it for |
| --- | --- | --- |
| `svg/` | Vector, transparent | Web, product UI, design tools |
| `pdf/` | Vector, transparent | Print and print suppliers (RGB colour) |
| `png/` | Raster, transparent | Office documents, slides, email, anything without SVG |
| `social/` | 1024 × 1024, solid background | Profile pictures; safe to crop to a circle |

PNG widths: horizontal 2400 px, stacked 1200 px, mark 1024 px, wordmark 1600 px.

For an email signature, use `png/logo-email-signature.png` and show it 160 px
wide, on a light background.

## Colours

| Name | Hex | Used for |
| --- | --- | --- |
| Ink | `#1B1235` | Mark and wordmark on light |
| Violet | `#8B5CF6` | Live node on light |
| Paper | `#F5F0FF` | Mark and wordmark on dark |
| Lilac | `#C9B3FF` | Live node on dark |
| Icon background | `#1E1340` | App icons, favicon, dark avatar |
| Night | `#120B27` | Dark page background |
| Strong lilac | `#BFA6FF` | Lilac avatar background |

## Rules

- **Clear space:** keep a margin of at least a quarter of the mark's height on
  every side. The files are cropped tight, so add it when placing them.
- **Minimum size:** horizontal 24 px tall, mark 20 px. Below that, use the
  favicon, which has a simplified 16 px version with solid pads.
- Do not stretch, rotate, recolour or add effects to the logo, and do not retype
  the wordmark.

The wordmark is set in Bricolage Grotesque ExtraBold (SIL Open Font License),
with letter spacing of -0.04em.

## Website icons

These live outside this folder because the site loads them directly.

| File | Size | Used by |
| --- | --- | --- |
| `/favicon.ico` | 16, 32, 48 | Older browsers and tools that request it |
| `/assets/img/favicon.svg` | Vector | Browser tabs |
| `/assets/img/apple-touch-icon.png` | 180 | iOS home screen |
| `/assets/img/icon-192.png`, `icon-512.png` | 192, 512 | Android and search engines |
| `/assets/img/icon-maskable-512.png` | 512 | Android adaptive icons |
| `/site.webmanifest` | | Lists the Android icons |

## Linking to a file

Everything here except this README is published with the site, for example
`https://tellkai.com/assets/logo/png/logo.png`.
