# Projects index and case study

The `/projects` route lists all published works with flat hairline category/affiliation filters, and `/projects/[slug]` renders full architectural case studies or an editorial 404 when a slug does not exist.

## Sub-features

- `projects-index` renders `/projects` with title `Projects — Tiara Herlambang`, project count, and either filterable plates or a restrained empty state.
- `projects-filter` switches category/context underline tabs and updates the displayed project count without page reload.
- `project-detail` renders `/projects/[slug]` with spatial spec strip, attribution notice, cover/gallery plates, and next/previous navigation.
- `project-not-found` renders custom editorial 404 UI for unknown slugs such as `/projects/non-existent-slug`.

## How to get to it (user POV)

- Click `Projects` in the top navigation bar or `View Projects` on `/`.
- Navigate directly to `http://127.0.0.1:3100/projects` or `http://127.0.0.1:3100/projects/<slug>`.

## Driving it with Antigravity browser

Preconditions:

- `scripts/verify-server.ps1 doctor -RunId <runId>` returned `"ok": true` for `http://127.0.0.1:3100/`.

- **Navigate to Projects index.** From `/`, click the `Projects` link in the header. URL becomes `/projects`, title becomes `Projects — Tiara Herlambang`, and `Works & Spatial Studies` heading renders.
- **Check index or empty state.** If `0` works exist, verify the `Archive · 00 Works Published` notice renders cleanly with `Read practice & background` and `Open Studio` links. If works exist, test clicking a category filter button and opening the first project plate to `/projects/<slug>`.
- **Verify unknown slug 404.** Navigate to `http://127.0.0.1:3100/projects/non-existent-slug`. Confirm the editorial `404 · Plate Not Found` view renders with `Browse Projects` and `Return Home` links.
- **Proof.** Capture a screenshot of `/projects` and copy the `BROWSER_HOST_FACTS`-verified screenshot to `%TEMP%\tiara-portfolio-verify\evidence\<runId>\projects.png`.

## Gotchas

- Navigating to `/projects/non-existent-slug` intentionally triggers an HTTP `404` response from Next.js `notFound()`; do not treat that intentional 404 as a network failure.
- `generateStaticParams` is intentionally omitted on `/projects/[slug]` because `cacheComponents: true` throws `empty-generate-static-params` when the dataset has 0 documents.
