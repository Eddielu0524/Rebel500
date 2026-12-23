# Install an accessory

A catalog accessory can be added from the right-hand list, appears on the motorcycle, and can be removed again. The headlight cowl and windshield replace each other.

## Sub-features

- `accessory-install` adds one catalog part.
- `accessory-remove` removes that part.
- `accessory-conflict` installing the windshield removes the cowl.

## How to get to it (user POV)

- Open the studio and use the `配件選配` list.
- Choose `全部` or a category tab, then the accessory card.

## Driving it with chrome-drive

Preconditions:

- `doctor` reports `studioReady: true`.
- `window.rebelStudio.getConfig().parts` does not include `saddlebags`. Clear the isolated profile storage if it does.

- **Install saddlebags.** Choose `加裝雙側皮革馬鞍包`. Run `node .cursor/skills/verify-rebel-studio/scripts/chrome-drive.mjs drive-accessory`. `getConfig().parts` includes `saddlebags`, `getStatus().parts.saddlebags` is true, and the card `aria-pressed` is `true`.
- **Proof.** `output/verify-rebel-studio/saddlebags.json` and `saddlebags.png` exist after cleanup.

## Gotchas

- Cards render after thumbnails. Wait for `[data-part="saddlebags"]` before clicking.
- `原廠對照` hides accessories without changing the saved parts list. Leave compare off.
- Installing `windshield` while `cowl` is installed removes `cowl`. Assert both the list and `getStatus().parts`.
