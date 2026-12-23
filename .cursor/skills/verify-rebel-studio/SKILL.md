---
name: verify-rebel-studio
description: Launch the Rebel 500 Custom Studio web UI, drive one user path, and keep screenshot proof. Use when checking 3D preview, accessory install, paint, save, or the photo gallery.
---

# Verify Rebel Studio

Drive the real Vite app the way a user does. Prefer this skill over reading `src/` when the question is whether the studio still works.

## Launch

1. From the repo root, run `npm install` if `node_modules/` is missing.
2. Start the documented dev server: `npm run dev`. Ready when `http://127.0.0.1:5173/` returns HTML containing `REBEL 500`.
3. Launch an isolated headless Chrome for this run:

```bash
node .cursor/skills/verify-rebel-studio/scripts/chrome-drive.mjs launch
```

The helper writes `output/verify-rebel-studio/session.json`. Do not drive a Chrome or Vite process that this run did not start, except the shared `npm run dev` already bound to `127.0.0.1:5173`. If port 5173 is occupied by another app, stop and report that. Two verification runs cannot share debug port 9223.

## Doctor

```bash
node .cursor/skills/verify-rebel-studio/scripts/chrome-drive.mjs doctor
```

Pass only when the studio URL is up, the document title is present, and `window.rebelStudio.getStatus().ready` is true. A Vite 200 without `rebelStudio` means the 3D scene has not finished.

## Drive

Use the helper, not CSS coordinates. Stable handles:

- Accessory card: `[data-part="saddlebags"]`, accessible name `加裝雙側皮革馬鞍包` or `卸下雙側皮革馬鞍包`
- Paint: `[data-color="green"]`, accessible name `森林綠`
- Save: `#save-build`
- Gallery: `#open-specs`, then `[data-reference="engine"]`
- Read-only state: `window.rebelStudio.getConfig()` and `window.rebelStudio.getStatus()`

Mapped journeys live in `features/`. Run one mapped feature unless the change touches more.

```bash
node .cursor/skills/verify-rebel-studio/scripts/chrome-drive.mjs drive-accessory
```

## Evidence

Proof goes in `output/verify-rebel-studio/`. Capture the action and the resulting state:

- `saddlebags.json` records parts before and after the click, 3D visibility, and `aria-pressed`
- `saddlebags.png` shows the studio after the install

A final screenshot without the click record is not proof. `window.rebelStudio` is a read-only probe after the real click, not a substitute for the click.

## Cleanup

```bash
node .cursor/skills/verify-rebel-studio/scripts/chrome-drive.mjs cleanup
```

Kill only the Chrome PID in `session.json`. Do not kill Chrome or Vite by process name. Leave `output/verify-rebel-studio/*.png` and `*.json` in place. Cleanup that deletes those files failed.

## Helpers

`scripts/chrome-drive.mjs` is the only helper. Commands: `launch`, `doctor`, `drive-accessory`, `cleanup`.
