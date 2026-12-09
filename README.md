# To My Mii — A Little World Made With Love

A responsive birthday experience for Sabura (“Mii”), built with React, TypeScript, Tailwind CSS, Framer Motion, and Lucide icons.

## Run locally

```powershell
npm.cmd install
npm.cmd run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). Stop the server with `Ctrl+C`. Create a production build with `npm.cmd run build`.

Rollup uses its WebAssembly build because Windows Application Control blocks the native Rollup module on some machines.

## Deploy to Vercel

The Vercel build configuration is in [`vercel.json`](./vercel.json). Vercel runs on Linux, so its commands use `npm`, not the Windows-only `npm.cmd`.

## Personalize

- Update her name, nickname, birthday, and initial timeline entries in [`src/config.ts`](./src/config.ts).
- Add timeline moments using the on-page form. No dates or memories are prefilled.
- The hero and scrapbook use original decorative illustrations; photo and music upload controls are intentionally not included.