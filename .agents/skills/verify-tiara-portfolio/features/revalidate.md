# On-demand ISR webhook

The `POST /api/revalidate` route handler validates Sanity webhook signatures using `SANITY_REVALIDATE_SECRET` and invalidates Next.js 16 `'use cache'` tags via two-argument `revalidateTag(tag, 'max')`.

## Sub-features

- `revalidate-missing-secret` returns HTTP `500` JSON when `SANITY_REVALIDATE_SECRET` is not configured.
- `revalidate-invalid-signature` returns HTTP `401` JSON when signature validation fails.
- `revalidate-missing-type` returns HTTP `400` JSON when `_type` is absent in a signed payload.
- `revalidate-valid-payload` returns HTTP `200` and invalidates `_type`, `projects`, and `project:<slug>` tags.

## How to get to it (user POV)

- Sanity Content Lake webhook sends `POST /api/revalidate` on document publish/unpublish/delete.
- Verification script sends an HTTP `POST` request to `http://127.0.0.1:3100/api/revalidate`.

## Driving it with Antigravity browser

Preconditions:

- `scripts/verify-server.ps1 doctor -RunId <runId>` returned `"ok": true` for `http://127.0.0.1:3100/`.

- **Probe webhook endpoint via HTTP.** Send `POST http://127.0.0.1:3100/api/revalidate` with `{ "_type": "project" }` JSON body using PowerShell `Invoke-WebRequest` (with `BypassSandbox: true`).
- **Verify status and JSON.** When `SANITY_REVALIDATE_SECRET` is unset in `.env.local`, confirm HTTP `500` with `Missing environment variable SANITY_REVALIDATE_SECRET`. When `SANITY_REVALIDATE_SECRET` is set and an unsigned request is sent, confirm HTTP `401` with `Invalid signature`.

## Gotchas

- `revalidateTag` in Next.js 16 requires two arguments (`revalidateTag(tag, 'max')`); single-argument calls are deprecated/invalid.
- Never commit or expose `SANITY_REVALIDATE_SECRET` in verification logs or `proof-summary.md`.
