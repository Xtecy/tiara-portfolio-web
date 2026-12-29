# Home page

The home page at `/` presents Tiara Herlambang's architectural monograph hero, Selected Works spatial plates (or restrained empty state when 0 works are published), and practice disciplines & workflow tools.

## Sub-features

- `home-load` renders `/` with HTTP 200, title `Tiara Herlambang — Interior Design Portfolio`, Warm Limestone `#F6F3EE` canvas, and Instrument Serif / Hanken Grotesk / Fragment Mono fonts.
- `home-header-nav` exposes wordmark `Tiara Herlambang` and `Projects` (`/projects`), `About` (`/about`) links without clutter.
- `home-selected-works` renders featured spatial plates or a restrained curatorial notice when Sanity has 0 documents.
- `home-clean-runtime` loads with zero console errors, zero failed network requests (`>= 400`), and `complete && naturalWidth > 0` for any visible images.

## How to get to it (user POV)

- Open `http://127.0.0.1:3100/` directly in the browser.
- Click the `Tiara Herlambang` wordmark from `/projects` or `/about`.

## Driving it with Antigravity browser

Preconditions:

- `scripts/verify-server.ps1 doctor -RunId <runId>` returned `"ok": true` for `http://127.0.0.1:3100/`.

- **Navigate to home.** Open `http://127.0.0.1:3100/` in the `browser` subagent. Page loads with title `Tiara Herlambang — Interior Design Portfolio` and visible `h1` hero headline.
- **Verify navigation & CTAs.** Confirm header links `Tiara Herlambang`, `Projects`, and `About`, plus hero CTAs `View Projects` and `Practice & Bio`, are visible and clickable.
- **Verify Selected Works & Practice bands.** Confirm `Selected Works` / `Spatial Plates` section and `Practice` disciplines/software lists render without fabricated testimonials or Dekoruma claims.
- **Check console, images, and network.** Confirm `0` console errors, `0` HTTP `>= 400` responses, and any visible `img` elements have `complete === true && naturalWidth > 0`.
- **Proof.** Capture a screenshot of `http://127.0.0.1:3100/` and copy the `BROWSER_HOST_FACTS`-verified screenshot to `%TEMP%\tiara-portfolio-verify\evidence\<runId>\home.png`.

## Gotchas

- `src/app/layout.tsx` loads `Instrument_Serif`, `Hanken_Grotesk`, and `Fragment_Mono` via `next/font/google`, which requires network access (`BypassSandbox: true` when starting the server on Windows).
- When Sanity has 0 published documents, `/` renders a curatorial notice with an `Open Studio` link and `Edition Index` ledger; never expect seeded fake projects.
