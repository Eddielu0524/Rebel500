# Rebel Studio verification map

Read this index before driving the app, then open the matching feature file.

## Baseline preconditions

- Launch the studio at `http://127.0.0.1:5173/` with `npm run dev`.
- Run `node .cursor/skills/verify-rebel-studio/scripts/chrome-drive.mjs launch`, then `doctor`.
- Start from a fresh Chrome profile created by `launch`. Do not reuse a personal browser profile.
- localStorage key `rebel500-build-v1` may restore a previous build. Clear it in the isolated profile if a journey needs the stock bike.

## Driving conventions

- Prefer accessible names and the `data-part`, `data-color`, and `data-reference` attributes listed in each feature file.
- Click the visible control. Do not call internal setters to install parts.
- Wait for `window.rebelStudio.getStatus().ready` before the first click.
- Keep proof files under `output/verify-rebel-studio/`.

## Features

- [Load the 3D preview](./preview.md) covers first paint of the motorcycle scene.
- [Install an accessory](./accessories.md) covers adding and removing a catalog part, including the cowl and windshield conflict.
- [Change paint](./paint.md) covers color and finish.
- [Save a build](./save-build.md) covers localStorage persistence.
- [Open photo references](./references.md) covers the gallery dialog.
