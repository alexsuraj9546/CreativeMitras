<!-- Copilot / AI agent instructions for CreativeMitras Next.js app -->
# CreativeMitras — Copilot Instructions

Be concise and change the code only when confident. This file captures the minimal, actionable knowledge an AI agent needs to be productive in this repository.

## Big picture
- This is a Next.js 13 (app-router) site using the `app/` directory. Entry points are `app/layout.tsx` and `app/page.tsx`.
- The site is composed of a top-level landing page with sections implemented as React components in `components/` (e.g. `HeroSection.tsx`, `ServicesSection.tsx`).
- Service detail pages are generated from `app/services/[slug]/page.tsx` and driven by the in-repo data file `data/servicesData.ts` (add a new service here to expose new routes).
- UI primitives live under `components/ui/` (shadcn-style components using Radix, `class-variance-authority`, Tailwind). Use these for consistent styling.

## Build & dev workflow
- Run the dev server: `npm run dev` (uses `next dev`).
- Build for production export: `npm run build` (note `next.config.js` sets `output: 'export'`, the app is configured for a static export).
- Start the production server: `npm start` (runs `next start`).
- Typecheck: `npm run typecheck` (runs `tsc --noEmit`).
- Lint: `npm run lint`.

Examples (PowerShell):
```powershell
npm install
npm run dev
```

## Key project conventions & patterns
- App-router server vs client components: files under `app/` are server components by default. If a component uses client-only hooks or browser APIs, it includes the `'use client';` directive (see `components/Header.tsx`). When adding or modifying components, keep this rule in mind.
- Design system: `components/ui/*` are atomic UI building blocks (e.g. `button.tsx`, `input.tsx`) that wrap Radix and Tailwind. Prefer these over ad-hoc elements for consistent behavior and accessible defaults.
- Utility for class merging: use `cn` from `lib/utils.ts` (which combines `clsx` + `tailwind-merge`) when composing Tailwind classes.
- Variant styling: components use `class-variance-authority` (`cva`) to define variants (see `components/ui/button.tsx`). Follow the same prop patterns when adding new primitives.
- Static content-driven pages: `app/services/[slug]/page.tsx` reads `services` from `data/servicesData.ts` to determine routes and content. When adding a new service:
  - Add an entry in `data/servicesData.ts` with a unique `slug`.
  - Add a corresponding presentational component under `components/services/` (example: `CampaignDesign.tsx`).
  - Optionally update `app/services/[slug]/page.tsx` mapping if a new component is required.

## Integration points & dependencies
- Tailwind CSS: configured via `tailwind.config.ts` and `globals.css` at `app/globals.css`.
- UI libs: Radix (`@radix-ui/*`), `class-variance-authority`, `lucide-react`, `framer-motion`/`framer` and `sonner` for toast. Follow existing import patterns.
- `@supabase/supabase-js` is present in `package.json` but not widely used in UI code — treat it as optional; search for server-side integrations before introducing Supabase changes.

## Files and locations to inspect for common tasks
- To change layout or global wrappers: `app/layout.tsx`.
- To add or change site sections: `components/*.tsx` (landing sections) and `components/services/*` (service detail components).
- To add data-driven routes: `data/servicesData.ts` and `app/services/[slug]/page.tsx`.
- Shared helpers: `lib/utils.ts`.
- Styling entry: `app/globals.css`, `tailwind.config.ts`, `postcss.config.js`.

## Safety and small edits guidance
- Make minimal, focused edits. Avoid changing `next.config.js` or major build settings unless necessary.
- When adding imports from `next/*` or using client APIs, ensure `'use client'` is present at the top of the file.
- When updating routes that depend on `data/` files, keep `slug` values stable to avoid broken links.

## Example quick tasks
- Add a new service page:
  1. Add service object to `data/servicesData.ts` with `slug`.
  2. Create a presentational component in `components/services/YourService.tsx`.
  3. If needed, add to the `ServiceComponents` mapping in `app/services/[slug]/page.tsx`.

## When in doubt
- Search for examples within `components/` and `app/` before adding new patterns.
- Run `npm run dev` locally to verify UI changes; use browser console for client-side errors and `next` terminal logs for server-side errors.

---
If anything here is unclear or you'd like more detail (tests, CI, or Supabase usage), tell me which area to expand and I will iterate.
