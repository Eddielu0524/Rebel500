# Load the 3D preview

The studio opens on a rotatable Rebel 500 in the stock graphite-black build.

## Sub-features

- `preview-ready` shows the motorcycle after the loading overlay hides.
- `preview-orbit` keeps the canvas interactive after load.

## How to get to it (user POV)

- Open `http://127.0.0.1:5173/`.

## Driving it with chrome-drive

Preconditions:

- `doctor` reports `studioReady: true`.

- **Open studio.** Load the home URL. Run `chrome-drive.mjs launch`. The heading `REBEL 500` is present and `#loading` is hidden.
- **Confirm scene.** Read `window.rebelStudio.getStatus()`. `ready` is true, `drawCalls` is greater than 0, and `triangles` is greater than 0.
- **Proof.** Capture a screenshot to `output/verify-rebel-studio/preview.png`. The canvas shows the motorcycle, not the loading overlay.

## Gotchas

- Headless Chrome needs SwiftShader flags from `launch`. A blank canvas with `ready: true` is a GPU flag problem, not a missing model.
- GitHub Pages uses `/Rebel500/` as the base path. Local verification uses `/`.
