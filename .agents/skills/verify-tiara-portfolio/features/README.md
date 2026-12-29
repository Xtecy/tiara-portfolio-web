# Tiara Web Portfolio verification map

This directory is the maintained source for verifying the user-facing behavior of Tiara Web Portfolio. Read this index before driving the app, then follow the matching feature file.

## Baseline preconditions

- Launch the app at `http://127.0.0.1:3100/` via `scripts/verify-server.ps1 start -Port 3100` (`IsDaemon: true`, `BypassSandbox: true`) and read `runId` / `evidenceDir` from `READY_JSON:{...}`.
- Confirm `.next/dev/lock` is absent before starting; never drive an instance not started by the current verification run.
- Run `scripts/verify-server.ps1 doctor -RunId <runId>` and require `"ok": true`, matching `gitRev`, and HTTP `200`.
- Drive browser flows with Antigravity's `browser` subagent (`Model: "flash"`).

## Driving conventions

- Start every recipe from the baseline URL unless preconditions state otherwise.
- Prefer accessible names, ARIA roles, and visible labels over CSS selectors or coordinates.
- Capture both user actions and resulting observable states; verify zero console errors and zero HTTP `>= 400` responses (except intentional 404 checks).
- Save proof artifacts under `%TEMP%\tiara-portfolio-verify\evidence\<runId>\`. Cleanup must never remove evidence.

## Proof and skip reporting

- UI proof includes screenshots from the `browser` subagent (verified via `BROWSER_HOST_FACTS`) and `doctor.json`.
- Record the feature ID, entry point used, and observed checks in `proof-summary.md`.
- Report any unreachable path with the attempted command/step and unmet precondition. Never mark a skipped entry point as verified through another path.

## Feature entry contract

Each feature file starts with an H1 title and one paragraph describing the user-visible behavior, followed by exactly four H2 sections in this order:

1. `Sub-features` — short IDs with one line per behavior.
2. `How to get to it (user POV)` — every user entry point.
3. `Driving it with Antigravity browser` — `Preconditions:` plus labeled bullets pairing each action with exact checks and observable results.
4. `Gotchas` — traps that can waste or invalidate a verification run.

## Features

- [Home page](./home.md) covers the editorial hero, Selected Works showcase or empty state, practice & disciplines band, and header/footer navigation.
- [Projects index and case study](./projects.md) covers `/projects` filtering/empty state, `/projects/[slug]` case study rendering, and editorial 404 handling.
- [About and Studio isolation](./about.md) covers `/about` biography/empty state and `/studio` mounting without site chrome.
- [On-demand ISR webhook](./revalidate.md) covers `POST /api/revalidate` signature/secret validation and tag invalidation.
