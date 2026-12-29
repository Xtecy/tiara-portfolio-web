# About and Studio isolation

The `/about` route presents Tiara Herlambang's biography, experience chronology, services, tools, and contact details (or an honest pending-publication state), while `/studio` mounts Sanity Studio completely isolated from the public site header and footer.

## Sub-features

- `about-load` renders `/about` with title `About — Tiara Herlambang` and grounded designer identity.
- `about-profile-or-empty` displays published Sanity profile data (portrait, Portable Text bio, experience, resume PDF, contact) or a restrained pending-publication notice without fabricated claims.
- `studio-isolation` mounts `/studio` cleanly without rendering the `(site)` header (`Tiara Herlambang` nav) or footer.

## How to get to it (user POV)

- Click `About` in the top navigation bar or `Practice & Bio` on `/`.
- Open `http://127.0.0.1:3100/studio` or click `Open Studio` from an empty-state notice.

## Driving it with Antigravity browser

Preconditions:

- `scripts/verify-server.ps1 doctor -RunId <runId>` returned `"ok": true` for `http://127.0.0.1:3100/`.

- **Navigate to About.** Click `About` in the header. URL becomes `/about`, title becomes `About — Tiara Herlambang`, and `Practice & Biography` section renders.
- **Check content & runtime.** Verify zero console errors and zero HTTP `>= 400` responses on `/about`. Capture screenshot to `%TEMP%\tiara-portfolio-verify\evidence\<runId>\about.png`.
- **Verify Studio isolation.** Navigate to `http://127.0.0.1:3100/studio`. Confirm the Sanity Studio root renders without the public site's `Primary navigation` header or `SiteFooter`.

## Gotchas

- Do not expect Dekoruma experience or a downloadable resume PDF unless a `profile` document with those fields has been explicitly published in Sanity Studio.
- `/studio` may redirect or prompt for Sanity project authentication if the user is not signed in to Sanity in the browser session; the key layout check is that the public site navbar/footer never wraps `/studio`.
