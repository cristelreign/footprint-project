# Footprint

An independent, editorial-style guide to Nike footwear in Central Luzon (Region III, Philippines). Pick a shoe and your size, and see which of the region's Nike stores may have it before you make the drive.

Independent project. Not affiliated with or endorsed by Nike, Inc. Stock levels are demonstration data.

## Stack

- React 19 + TypeScript + Vite, React Router (data mode)
- Hono API on Cloudflare Workers; static assets served by Workers Static Assets
- D1 (database) and R2 (images) are added in later build steps
- Plain CSS with design tokens (`src/client/styles/tokens.css`) and CSS Modules
- Fonts: Archivo and IBM Plex Mono, self-hosted (SIL Open Font License)

## Commands

| Task | Command |
|---|---|
| Install | `npm install` |
| Local development (Vite + local Workers runtime) | `npm run dev` |
| Type check | `npm run typecheck` |
| Build and preview the production build locally | `npm run preview` |
| Deploy to Cloudflare | `npm run deploy` (run `npx wrangler login` once first) |
| Regenerate Worker types after editing `wrangler.jsonc` | `npm run cf-typegen` |

## Layout

```
src/client/   React app: styles/, components/, routes/, lib/
src/worker/   Hono Worker, handles /api/* only
src/shared/   Code shared by both (schemas, status rules) — from step 2
public/       Static files served as-is
```

## Build progress

Step 1 of 12: project setup, design tokens, fonts, page frame (header, size picker, mobile tab bar, footer).
