# Open photo references

`車款資料` opens a gallery of the seven published Honda reference photos.

## Sub-features

- `references-open` opens the dialog.
- `references-switch` changes the large photo from a thumbnail.

## How to get to it (user POV)

- Choose `車款資料` or `官網多角度重建`.

## Driving it with chrome-drive

Preconditions:

- `doctor` reports `studioReady: true`.
- `public/references/` contains only the gallery files listed in `src/references.js`.

- **Open gallery.** Choose `車款資料`. The dialog heading `從實車樣貌出發` appears and `#reference-photo` shows `honda-2025-black-001.jpg`.
- **Switch photo.** Choose `查看引擎材質：標準車細節`. `#reference-photo` src ends with `honda-tw-engine.jpg`.
- **Proof.** Screenshot the dialog and record the image src.

## Gotchas

- Unused modeling photos live in `references/`, not `public/references/`. A 404 on a gallery image is a publish-list bug.
- The first thumbnail is selected on open.
