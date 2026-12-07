# InaamDevs brand

## The logo

**The mark:** a command-prompt chevron followed by an "i", read as `>i`. It stands for a developer's prompt and for Inaam, the person behind the work. It's built from three simple shapes (chevron, stem and dot), so it stays sharp from a 16 px browser tab to a 1024 px profile picture.

**The wordmark:** **Inaam** in Geist SemiBold and *Devs* in Instrument Serif italic. These are the same two typefaces the website uses for its body text and headlines.

| Version | Use it on |
|---|---|
| Dark tile, lime chevron and dot | light backgrounds; also the favicon |
| Lime tile, dark symbol | dark backgrounds (video, footer, LinkedIn banner) |

**Colours**

| Name | Hex |
|---|---|
| Ink | `#121214` |
| Signal lime | `#c8f03c` |
| Fog | `#edebe5` |
| Paper | `#f4f2ed` |
| Night | `#0e0f12` |

**Rules:**
- Keep the tile shape. Don't stretch, recolour or outline it.
- Leave at least a quarter of the mark's width as clear space around it.
- Never put the lime tile on a light background: lime on white has poor contrast.

## Files (`brand/`)

| File | For |
|---|---|
| `inaamdevs-mark.svg`, `inaamdevs-mark-on-dark.svg` | Any size: print, documents, slides |
| `inaamdevs-mark-1024.png`, `inaamdevs-mark-on-dark-1024.png` | Transparent PNG marks |
| `inaamdevs-profile-800.png` | LinkedIn company page, WhatsApp Business and X profile pictures. The symbol is sized to survive a circular crop. |
| `inaamdevs-linkedin-banner.png` | LinkedIn banner (1584×396). The left side is left empty because the profile photo covers it. |
| `inaamdevs-lockup-light-bg.png`, `inaamdevs-lockup-dark-bg.png` | Logo with name, transparent, for documents, invoices and proposals |

## In the code

- **The logo:** `src/components/brand/Logo.tsx` holds one geometry, used in the header, the footer and the social preview image.
- **Browser and iPhone icons:** `src/app/icon.svg` (favicon) and `src/app/apple-icon.tsx` (iPhone home-screen icon).
- **The video:** the `Brand` component in `video/src/Intro.tsx` draws the same shapes.
