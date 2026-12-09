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
- Use the photo controls in the hero and memories section to add original photographs and editable captions. Photos, timeline additions, and uploaded audio remain in the current browser session; no server or external storage is used.
- Add timeline moments using the on-page form. No dates or memories are prefilled.
- Background music and voice recordings are user-selected and only play after an explicit action. Optional sound effects can be enabled in the music panel.