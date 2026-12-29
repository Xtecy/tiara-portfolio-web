# Tiara Herlambang — Interior Design Portfolio

An editorial interior design portfolio built for **Akifah Destiara "Tiara" Herlambang**, presenting residential, retail, workplace, hospitality, competition, and furniture studies with a zero-code CMS workflow for non-technical content updates.

**Live URL:** https://tiara-interior.vercel.app

---

## Overview

The application is designed around an architectural monograph aesthetic (`DESIGN.md`, `PRODUCT.md`): warm limestone and travertine neutrals, `Instrument Serif` display typography, `Hanken Grotesk` editorial copy, `Fragment Mono` spatial metadata, and full-bleed 3D renders and drawings.

All portfolio content—projects, gallery plates, biography, studio chronology, tools, services, contact details, and resume PDF—is managed through an embedded Sanity Studio so the portfolio owner can publish or update work without touching code or redeploying.

---

## Architecture & Data Flow

- **Next.js App Router & Component Caching:** Built on Next.js `16.5.3` with `cacheComponents: true` and `partialPrefetching: true` (`next.config.ts`).
- **Route Group Isolation:**
  - Public routes live under `src/app/(site)/`: `/` (Home / Selected Works), `/projects` (filterable index by category and affiliation), `/projects/[slug]` (case-study monograph), and `/about` (practice, chronology, and contact).
  - Embedded Sanity Studio lives at `/studio` (`src/app/studio/[[...tool]]/page.tsx`) outside the `(site)` group so Studio chrome and styles remain isolated from the public site.
- **Typed GROQ Queries & Caching:** `src/sanity/lib/queries.ts` and `src/sanity/lib/types.ts` define typed `defineQuery` GROQ queries wrapped in `'use cache'`, `cacheLife('hours')`, and granular `cacheTag`s (`profile`, `projects`, `project`, `project:<slug>`), with graceful fallbacks when Sanity is unconfigured or empty.
- **Sanity Image CDN & Hotspot Cropping:** `src/sanity/lib/image.ts` and `src/lib/project-labels.ts` build responsive `cdn.sanity.io` URLs via `@sanity/image-url` with `auto('format')`, LQIP blur placeholders, and hotspot-driven CSS `object-position`.
- **On-Demand ISR Webhook:** `POST /api/revalidate` (`src/app/api/revalidate/route.ts`) verifies webhook signatures via `parseBody` from `next-sanity/webhook` against `SANITY_REVALIDATE_SECRET` and calls `revalidateTag(tag, 'max')` for `_type`, `projects`, and `project:<slug>`.
- **Content Modeling & Attribution Integrity:** Enforces a singleton `profile` document in Sanity Desk Structure (`src/sanity/structure.ts` and `sanity.config.ts`), alongside explicit `affiliation`, `status`, `clientLabel`, and `attributionNote` fields in `project` (`src/sanity/schemaTypes/projectType.ts`) for accurate studio, internship, freelance, and academic attribution.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework & Runtime | Next.js `16.5.3` (App Router, `cacheComponents`), React `19.3.1`, React DOM `19.3.1`, TypeScript `^5` |
| Styling & Typography | Tailwind CSS `4.3.3`, `@tailwindcss/turbopack` `4.3.3`, `next/font/google` (`Instrument Serif`, `Hanken Grotesk`, `Fragment Mono`) |
| Headless CMS & Media | Sanity CMS (`sanity` `^7.1.0`, `@sanity/vision` `^7.1.0`), `next-sanity` `^13.6.1`, `@sanity/image-url` `^2.2.0`, `@portabletext/react` `^8.0.3`, `styled-components` `^6.7.0`, GROQ, On-Demand ISR |
| Linting | ESLint `^10`, `eslint-config-next` `16.5.3` |
| Design & Engineering Workflow | Google Antigravity App, `impeccable`, `unslop`, `pstack` |
| Hosting & Version Control | GitHub, Vercel (Hobby) |

---

## Local Setup & Environment Variables

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env.local` from `.env.example`:

   ```bash
   cp .env.example .env.local
   ```

3. Fill in the three environment variables:

   | Variable | Description |
   | --- | --- |
   | `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project ID from [sanity.io/manage](https://www.sanity.io/manage). |
   | `NEXT_PUBLIC_SANITY_DATASET` | Sanity dataset name (defaults to `production`). |
   | `SANITY_REVALIDATE_SECRET` | Shared secret used to verify `POST /api/revalidate` webhook requests. |

4. Run the development server and verification checks:

   ```bash
   npm run dev
   npx tsc --noEmit
   npm run lint
   npm run build
   ```

---

## Content Management & Publishing Guide

1. Open `/studio` on the live site (or `http://localhost:3000/studio` locally) and sign in with an authorized Sanity account.
2. **Profile & Site Settings:** Update the single **Profile & Site Settings** document to edit the headline, biography, portrait (with hotspot focal point), experience chronology, services, tools, contact details, or resume PDF.
3. **Projects:** Open **Projects** to create or edit a case study:
   - Enter the **Title** and click **Generate** on **Slug**.
   - Set **Category**, **Affiliation**, **Status**, **Year**, **Location**, **Area (sqm)**, and any **Attribution Note** or anonymized **Client Label**.
   - Upload the **Cover Image** and **Gallery** plates with descriptive **Alternative Text** and captions.
   - Toggle **Featured** and set **Display Order** to control placement on the home page and project index.
4. Click **Publish**. The Sanity webhook automatically triggers `/api/revalidate` to refresh the live site.

---

## Deployment & Webhook Configuration

1. **Vercel (Hobby):**
   - Import the GitHub repository into Vercel.
   - Add `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, and `SANITY_REVALIDATE_SECRET` in **Project Settings → Environment Variables**.
   - Deploy the project and note the assigned production URL.
2. **Sanity CORS Origins:**
   - In **sanity.io/manage → API → CORS Origins**, add your production Vercel URL (`https://<your-vercel-domain>`) and `http://localhost:3000` with **Allow credentials** enabled so `/studio` can authenticate and upload media.
3. **Sanity On-Demand Revalidation Webhook:**
   - In **sanity.io/manage → API → Webhooks**, create a webhook:
     - **URL:** `https://<your-vercel-domain>/api/revalidate`
     - **Method:** `POST`
     - **Dataset:** `production`
     - **Trigger on:** Create, Update, Delete
     - **Filter:** `_type in ["project", "profile"]`
     - **Projection:** `{_type, slug}`
     - **Secret:** Must match `SANITY_REVALIDATE_SECRET` in Vercel.
