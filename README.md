# Primrose Heath Kitchen

This repo now uses a simple split:

- `./` main React + Vite website (public frontend)
- `./prismose-health-kitchen` Sanity Studio (content admin for client/owner)

## Content editing flow (no custom backend)

1. You (dev) define schema once in Sanity Studio.
2. Client logs into Studio and edits content.
3. Frontend reads published content directly from Sanity.
4. Deploy frontend on Vercel.

## Environment variables (frontend)

Create `.env.local` in repo root:

```bash
VITE_SANITY_PROJECT_ID=your_project_id
VITE_SANITY_DATASET=production
VITE_SANITY_API_VERSION=2026-03-23

VITE_SUPABASE_URL=...
VITE_SUPABASE_PUBLISHABLE_KEY=...
VITE_SUPABASE_PROJECT_ID=...
```

Do not put Sanity write tokens in `VITE_` variables.

## Run locally

### Website

```bash
npm install
npm run dev
```

### Sanity Studio

```bash
cd prismose-health-kitchen
bun install
bun dev
```

## Deploy

- Frontend: connect repo to Vercel and add env vars above.
- Studio: from `prismose-health-kitchen/`, run `npx sanity deploy`.

## Editable content types

- `post` (blog posts)
- `supperEvent` (upcoming + past supper events)
- `chaletMeal` (ready meals + cheese boards)
