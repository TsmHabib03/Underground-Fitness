# Underground Fitness

Marketing website for **Underground Fitness** — the largest gym with the lowest prices in the South, at Lower Ground, Volet's Hotel & Resort, Emilio Aguinaldo Highway, Dasmariñas, Philippines — plus the preserved source of a member-management system.

> The first world-class iron gym in the Philippines.

```
site/         → the public website (deploy this)
dashboard/    → PHP QR-attendance & membership system, preserved for future development (NOT deployed)
CONTENT.md    → every business fact on the site, real vs. placeholder, and where to replace it
.impeccable.md → the design brief (audience, brand personality, aesthetic direction) behind the UI
```

## Brand

- **Category**: Gym / Physical Fitness Center. Meta-verified, 100% recommend across 65 reviews, serving Dasmariñas since March 17, 2020.
- **Pitch**: "Underground Fitness is the largest gym with the lowest prices in the South! Join our UG FAM to unlock your full potential and reach your fitness goals!"
- **Palette**: strict monochrome — obsidian black background, charcoal panels, paper-white type, **zero accent color**. The logo itself is pure black/white with no hue, so the site has none either; interactive elements (buttons, links, nav state) are signaled by inversion (white-fill-on-black / black-fill-on-white), weight, and underlines instead of color. See [`CONTENT.md`](CONTENT.md) for the full asset/brand-fact breakdown and [`.impeccable.md`](.impeccable.md) for the full design rationale.
- **Type**: Anton (display headings) + Oswald (nav/labels/eyebrows) + Inter (body/UI), all self-hosted in `site/assets/fonts/` — chosen to match the logo's bold, condensed, extruded block lettering.

## Architecture

The repo is two independent, unconnected projects sharing one directory. Each follows OOP separation of concerns appropriate to its own runtime.

```mermaid
flowchart TB
    subgraph site["site/ — static frontend (deployed)"]
        HTML["index.html<br/>content + markup"]
        CSS["css/main.css<br/>design tokens, bento grid, components"]
        subgraph JS["js/ — strict OOP layers"]
            direction TB
            Models["Models/<br/>BusinessProfile, ContactInfo<br/>— domain entities & schemas"]
            Services["Services/<br/>BrandDataService<br/>— single source of brand facts"]
            Components["Components/<br/>NavController, ScrollReveal, LazyMap,<br/>StatusBadge, ContactRenderer<br/>— DOM-owning UI views"]
            App["App (app.js)<br/>composition root"]
            Models --> Services --> Components
            App --> Components
        end
    end

    subgraph dashboard["dashboard/ — PHP app (not deployed, future phase)"]
        Controllers["Controllers<br/>Auth, Dashboard, Member, Attendance"]
        DServices["Services<br/>business logic"]
        Repositories["Repositories<br/>data access"]
        Core["Core<br/>Auth, Session, Database, Csrf, Validator, Logger, RateLimiter"]
        Controllers --> DServices --> Repositories --> Core
    end
```

- **`site/`** — pure HTML/CSS/JS, no build step, no framework. `Models/` are plain classes encapsulating the two domain entities (`BusinessProfile`, `ContactInfo`); `Services/BrandDataService` is the single place brand facts (mirroring `brand_config.json`) are constructed and exposed, so contact/profile data isn't duplicated across the DOM; `Components/` are DOM-owning classes with an `init()` entry point (`NavController` for header scroll + mobile menu, `ScrollReveal` for the IntersectionObserver stagger-reveal, `LazyMap` to defer the Google Maps embed, `StatusBadge` and `ContactRenderer` to paint brand-service data into the page). `js/app.js` is the composition root that builds one `BrandDataService` and wires the components to it.
- **`dashboard/`** — a complete PHP application (QR check-in, attendance tracking, member management, admin dashboard) already organized as Controllers → Services → Repositories → Core. It predates this rebrand, already satisfies the OOP bar, and is kept untouched and disconnected from the website.

## The website (`site/`)

**Run locally**

```sh
cd site
python -m http.server 8080
# open http://localhost:8080
```

(Or point any static server — Laragon, `php -S`, etc. — at the `site/` folder. No dependencies to install.)

**Deploy**

Upload the contents of `site/` to any static host:

- **Cloudflare Pages (direct upload):** dashboard → Workers & Pages → Create → Pages → *Upload assets* → drag the `site/` folder in. Security headers and asset caching are handled by `site/_headers`.
- Any other static host (Netlify drop, shared hosting, etc.) works the same way — the folder is self-contained.

Only `site/` is published; `dashboard/` never ships.

## The dashboard (`dashboard/`)

A complete PHP application (QR check-in, attendance tracking, member management, admin dashboard) kept intact for a future phase. It is not wired to the website in any way.

**Requirements**: PHP 8.0+, MySQL 8+, Composer 2+.

**Local setup**

```sh
cd dashboard
composer install                       # restores vendor/ from composer.lock
cp .env.example .env                   # then fill in real DB/SMTP/app secrets
# import database/schema.sql (and database/seed.sql for sample data) into MySQL
php -S localhost:8000 -t public        # or point Apache/Nginx at dashboard/public
```

Full setup, Docker, and production checklist: see `dashboard/docs/setup.md` and the rest of `dashboard/docs/`.

## Before launch

- Replace every placeholder fact listed in [`CONTENT.md`](CONTENT.md) — real amenity/class-schedule confirmation, structured opening hours, a canonical domain, and real gym photography in place of the sourced stock images in `site/assets/img/`.

## Repository history

Git history was reset as part of this rebrand — this is the first commit under the Underground Fitness brand.
