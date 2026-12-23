# Change paint

The user can change body color and gloss, satin, or matte finish. Custom colors are labeled as concept colors.

## Sub-features

- `paint-color` changes the selected swatch and `#paint-name`.
- `paint-finish` changes the finish buttons and `getStatus().finish`.

## How to get to it (user POV)

- Use `車身配色` on the right panel.

## Driving it with chrome-drive

Preconditions:

- `doctor` reports `studioReady: true`.

- **Pick green.** Choose the swatch named `森林綠`. `#paint-name` reads `森林綠` and `getConfig().color` is `green`.
- **Pick matte.** Choose `消光`. `getConfig().finish` is `matte`.
- **Proof.** Screenshot the panel with `森林綠` visible and record `getConfig()`.

## Gotchas

- Color buttons use `aria-label` with the Chinese color name, not the English label.
- Reloading restores localStorage. Isolate the Chrome profile.
