# Save a build

`儲存方案` writes the current configuration to this browser's localStorage. Export JSON is the fallback when storage is unavailable.

## Sub-features

- `save-local` stores `rebel500-build-v1`.
- `save-reload` restores the same color, finish, and parts after reload.

## How to get to it (user POV)

- Choose `儲存方案` in the header.

## Driving it with chrome-drive

Preconditions:

- `doctor` reports `studioReady: true`.
- At least one visible change is unsaved, for example color `green`.

- **Save.** Choose `儲存方案`. The button label becomes `已儲存`.
- **Confirm persistence.** Read `localStorage.getItem('rebel500-build-v1')`. The JSON contains the chosen color.
- **Proof.** Record the stored JSON and a screenshot of `已儲存`.

## Gotchas

- A matching saved build already shows `已儲存` before the click. Change color first.
- Storage failures toast `此瀏覽器無法儲存`. Treat that as a failed save, not a pass.
