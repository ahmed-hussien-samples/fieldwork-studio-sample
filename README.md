# Fieldwork Studio — sample agency site (Next.js)

A studio site: home, work index, four case studies, services with pricing, about, contact
and photo credits.

## Stack

- Next.js 16 App Router, React 19, TypeScript.
- `/en` and `/ar` are real routes under `app/[locale]`, server-rendered with `dir="rtl"`.
- Design system in `styles/globals.css`: Space Grotesk + Inter, white and ink, a single
  electric blue accent, visible rules, square corners, no cards or shadows.
- Light and dark from CSS variables with a stored preference and no flash.
- Work list uses a CSS hover preview, so no client JavaScript is needed for it.

## Run and deploy

    npm install
    npm run dev
    npm run build && npm start        # Node host

Static host without Node:

    NEXT_OUTPUT=export npm run build  # writes out/, all routes pre-rendered

## Content

`lib/content.ts` holds projects, services and numbers in both languages. Case studies are
data-driven: adding an entry adds its page and its row in the work list.

Pages deploys from the site zip in the repo root.
