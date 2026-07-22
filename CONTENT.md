# Website content — what's real, what's placeholder

Business facts below are the **real details** provided for Underground Fitness (via the Meta business profile export, `brand_config.json`) and are live on the site (including the JSON-LD block in `<head>` of `site/index.html`). Anything marked *placeholder* should be replaced when official details are available.

## Real business facts (already on the site)

| Fact | Value used |
|---|---|
| Gym name | `Underground Fitness` |
| Category | Gym / Physical Fitness Center |
| Bio | "Underground Fitness is the largest gym with the lowest prices in the South! Join our UG FAM to unlock your full potential and reach your fitness goals!" |
| Price range | `$` |
| Meta verified | Yes |
| Rating | 100% recommend (65 Reviews) |
| Specialties | In-person classes |
| Address | `Lower Ground, Volet's Hotel & Resort, Emilio Aguinaldo Highway, Dasmariñas, Philippines, 4114` |
| Phone | `(046) 450 9197` |
| Email | `undergroundgym13@gmail.com` |
| Instagram | `under.ground.fitness` |
| Messenger | `Underground Fitness` |
| Profile created | March 17, 2020 |
| Operating hours | "Open now" (no structured hourly schedule was provided) |
| Logo tagline | "The first world-class iron gym in the Philippines" (printed on the source logo file itself) |

`addressRegion: "Cavite"` in the JSON-LD is inferred general geography (Dasmariñas is a city in Cavite province) — not a business-specific fact, kept for schema completeness.

## Pricing — intentionally not shown

No specific peso amounts are invented. The FAQ and about section repeat the brand's own "lowest prices in the South" claim, and point visitors to the front desk for current rates — no membership tiers or numbers are fabricated anywhere on the site.

## Hours — intentionally not shown as a fixed schedule

`brand_config.json` gives only a live status string ("Open now"), not structured opening hours. Unlike a prior brand pass on this repo that claimed 24/7 access, this site does not claim fixed hours anywhere — the FAQ tells visitors to call, email, or check social channels for the exact schedule.

## Placeholders still to replace

| Item | Where | Note |
|---|---|---|
| Photography | `site/assets/img/` | Sourced from Unsplash (free-license, verified non-`Unsplash+`, no visible third-party branding, no identifiable minors), treated with a CSS grayscale/contrast filter. Replace with real gym photos when available — keep the same filenames (`weights-rack.jpg`, `cardio-deck.jpg`, `group-class.jpg`, `gym-interior.jpg`, `hero-768/1280/1920.jpg`) so no HTML/CSS changes are needed. |
| Facility list (`#offer`, `#floor`) | `site/index.html` | Generic categories (strength floor, cardio deck, in-person classes, locker area) inferred from the single "In-person classes" specialty in `brand_config.json` — confirm against what's actually on-site and the real class schedule. |
| Structured opening hours | `<head>` JSON-LD | No hourly schedule was provided, so `openingHours` is intentionally omitted rather than guessed. Add it once real hours are available. |
| Canonical/OG URL | `<head>` | No domain was provided, so no `<link rel="canonical">` or `og:url` is set. Add both once the gym has a real domain. |
| Coach/instructor names | not on site | None were provided; add a coach spotlight if/when bios are available. |

## Logo & brand assets

- Source logo: `Underground Fitness logo.jpg` (repo root) — black background, white extruded "UG" monogram, "UNDERGROUND FITNESS" wordmark, and the tagline "The First World Class Iron Gym In The Philippines."
- `site/assets/img/logo.jpg` — the mark + wordmark lockup, cropped from the source logo, used at larger display sizes.
- `site/assets/img/logo-mark.png` — the "UG" mark only, cropped from the source logo, used in the header.
- `site/assets/img/favicon-32.png`, `apple-touch-icon.png`, `site/favicon.ico` — generated from the same mark crop.
- **No accent color.** The source logo is pure black/white with zero hue, so the site is strict monochrome — interactive elements (buttons, links, nav state) are signaled by inversion (white-fill-on-black / black-fill-on-white), weight, and underlines, never by color. This is a deliberate brand decision, not an oversight.
