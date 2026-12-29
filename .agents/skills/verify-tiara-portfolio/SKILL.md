---
name: verify-tiara-portfolio
description: "Drive and verify the Tiara Web Portfolio Next.js web UI end-to-end as a real user, capture proof artifacts, and clean up spawned processes. Use when proving UI changes, checking routes, or running acceptance checks on the portfolio app."
---

# Verify Tiara Web Portfolio

Drives the live Next.js 16.5.3 + React 19 + Tailwind CSS v4 web application (`tiara-web-portfolio`) in a real browser, captures durable proof artifacts, and tears down only the server process it started.

## Launch

Start an isolated verification server on port `3100` (avoiding default `3000`). `start` stays in the foreground until `stop` runs; in Antigravity invoke it with `IsDaemon: true`, `BypassSandbox: true`, and `WaitMsBeforeAsync: 10000`, then read `runId` and `evidenceDir` from the `READY_JSON:{...}` line:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .agents/skills/verify-tiara-portfolio/scripts/verify-server.ps1 start -Port 3100
```

- **Readiness:** The script polls `http://127.0.0.1:3100/` until HTTP `200` returns rendered `<html` and emits `READY_JSON:{...}`.
- **Isolation:** Next.js writes `.next/dev/lock`, so only one `next dev` instance can run per checkout. `start` refuses to run if port `3100` is occupied or `.next/dev/lock` exists. Never double-drive an existing dev server.
- **Sandbox note (Windows Antigravity):** Run `start` (`IsDaemon: true`), `doctor`, and `stop` with `BypassSandbox: true`. A server started inside the sandbox cannot be reached by subsequent commands, `browser`, or `next/font/google` (`fonts.googleapis.com`).
- **Teardown:** Always run `Cleanup` at the end of a run (and after any failed iteration).

## Doctor

Run this read-only check before driving or whenever anything looks off (`BypassSandbox: true`):

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .agents/skills/verify-tiara-portfolio/scripts/verify-server.ps1 doctor -RunId <runId>
```

Doctor verifies:
1. The recorded `pid` is alive.
2. Port `3100` is listening and owned by that `pid` process tree.
3. Current `git rev-parse --short HEAD` matches the running server's `gitRev`.
4. `GET http://127.0.0.1:3100/` returns HTTP `200` with `<title>` and no `__next_error__` or `Application error:` markers.

## Drive

Read [`features/README.md`](features/README.md) first, then follow the matching feature file under [`features/`](features/).

- Drive UI flows using Antigravity's `browser` subagent (`invoke_subagent` with `TypeName: "browser"`, `Model: "flash"`).
- Prefer accessible names, ARIA roles, link text, and route paths over coordinates or CSS class selectors.
- Never use internal setters, test-only backdoors, or direct state manipulation to bypass user interactions.

## Evidence

Save all proof artifacts in the run's durable directory printed by `start` / `doctor`:

```text
%TEMP%\tiara-portfolio-verify\evidence\<runId>\
```

Proof standards:
- Drive the real user path from entry point to observable end state.
- Capture both the action and the resulting state (screenshots, `doctor.json`, and a short `proof-summary.md` naming feature ID and entry point).
- Verify all visible images load (`complete && naturalWidth > 0`), zero console errors, and zero HTTP `>= 400` network responses.
- For future mutations (e.g., adding/editing portfolio items), confirm persisted state from a second read-only view (page reload or public portfolio view).
- When a path uses a dry-run or test mode, observe files/network/refs directly to verify what it actually skipped.

## Cleanup

Stop the spawned server and delete scratch logs/state without touching the evidence folder (`BypassSandbox: true`):

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .agents/skills/verify-tiara-portfolio/scripts/verify-server.ps1 stop -RunId <runId>
```

- Kills only the spawned `pid` tree via `taskkill /PID <pid> /T /F`, causing the daemon `start` task to exit cleanly (never kills by process name).
- Removes `%TEMP%\tiara-portfolio-verify\runs\<runId>.*` scratch files.
- Preserves `%TEMP%\tiara-portfolio-verify\evidence\<runId>\` intact.

## Helpers

`.agents/skills/verify-tiara-portfolio/scripts/verify-server.ps1` manages the server lifecycle:

- Start: `powershell -NoProfile -ExecutionPolicy Bypass -File .agents/skills/verify-tiara-portfolio/scripts/verify-server.ps1 start -Port 3100`
- Doctor: `powershell -NoProfile -ExecutionPolicy Bypass -File .agents/skills/verify-tiara-portfolio/scripts/verify-server.ps1 doctor -RunId <runId>`
- Stop: `powershell -NoProfile -ExecutionPolicy Bypass -File .agents/skills/verify-tiara-portfolio/scripts/verify-server.ps1 stop -RunId <runId>`
