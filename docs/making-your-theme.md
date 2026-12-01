# Making your theme

This template is a working MISS-ELS-UI theme in plain JavaScript. This page explains its parts, so you can change it into your own look. For everything the SDK can do, see the [theme SDK reference](https://github.com/JustinRijsdijk/MISS-ELS-UI/blob/main/docs/theme-sdk.md).

## How a theme runs

MISS-ELS-UI loads your page in a full-screen, transparent iframe on top of the game. The theme SDK (`@justinrijsdijk/miss-els-ui-theme-sdk`) connects it: it tells MISS-ELS-UI the theme is loaded, keeps a `state` up to date as the vehicle changes, and sends your actions to MISS-ELS.

Two things decide what a theme shows:

- **The HUD**: always visible in an ELS vehicle, unless the server turned it off (`settings.showHud`). It never gets clicks.
- **The control panel**: when the player presses the panel key, `panelOpen` becomes `true` and the theme gets the mouse and keyboard until it closes.

This template uses one element for both: the HUD becomes clickable while the panel is open. You can also draw a separate panel, like MISS-ELS-UI's default theme does.

## Files

| Path | |
| --- | --- |
| `index.html` | The page: the HUD's markup, the SDK and `app.js`. |
| `app.js` | The HUD and the control panel: `render(state)` draws everything, and the buttons send actions. Start here. |
| `style.css` | The look. |
| `sdk/miss-els-ui-theme-sdk.js` | The theme SDK as one file. It puts the SDK on `window.MissElsUi`. Committed, so the theme works without npm. |
| `demo.js` | A demo vehicle for trying the theme in a browser. Never loaded in game. |
| `jsconfig.json` | Gives editors the SDK's types and checks `app.js` (after `npm install`). |
| `scripts/copy-sdk.mjs` | Runs after `npm install`: copies the SDK from `node_modules` into `sdk/`. |
| `scripts/serve.mjs` | The small web server behind `npm run dev`. |
| `fxmanifest.lua` | Makes the folder a FiveM resource and a MISS-ELS-UI theme. |

## Trying it in a browser

```bash
npm install
npm run dev
```

Open http://localhost:5173 for the theme with a demo vehicle and the panel open. Clicks change the demo vehicle the way MISS-ELS would, so you can style every state without starting FiveM. Change the vehicle in `demo.js` to try others: more stages, `key: null`, `canControl: false`, `detailed: false`, fewer `sirens`, or `hornAllowed: false`.

The demo only runs outside FiveM (when the page isn't in an iframe and has no `GetParentResourceName`).

## The state

```js
const els = MissElsUi.connect();

els.subscribe(({ vehicle, canControl, panelOpen, settings, indicators }) => {
  hud.hidden = !vehicle; // null outside an ELS vehicle
  // ...
});
```

`subscribe` calls `render` once right away and again after every change, with the whole state. The template redraws the rows each time, which is plenty fast for a handful of buttons.

| Field | |
| --- | --- |
| `vehicle` | The vehicle, or `null` outside an ELS vehicle. Show nothing then. |
| `vehicle.stages` | The light stages: `number`, `name`, `key` (the key the player bound, or `null`), `on` and `isEmergency`. |
| `vehicle.siren` | `0` = off, `1` to `4` = the tone that is on. |
| `vehicle.sirens` | The tones this vehicle may use. |
| `vehicle.sirenNeedsStage` | The siren only works with stage 1 on. |
| `vehicle.highBeam`, `vehicle.horn` | Flashing high beams and the horn. |
| `vehicle.hornAllowed` | Hide the horn button when `false`. |
| `vehicle.detailed` | Names and tones come from the vehicle's VCF. When `false`, names are *Stage 1, Stage 2, …*. |
| `canControl` | The player may change the lights (the driver, or a passenger when MISS-ELS allows it). |
| `panelOpen` | The control panel is open: the theme has the mouse and keyboard. |
| `indicators` | `{ left, right }`: the vehicle's indicators. The template doesn't show them yet. |
| `settings` | The server's `showHud`, `position` (`"bottom-right"`, `"bottom-left"`, `"top-right"` or `"top-left"`) and `scale`. |

## Actions

```js
els.toggleStage(1);
els.setSiren(0); // 0 = off, 1-4 = tone
els.toggleHighBeam();
els.horn(true);  // on pointerdown
els.horn(false); // on pointerup and pointerleave
```

In `app.js` the buttons go through `act(action)`, which sends the action to MISS-ELS-UI, or to the demo vehicle in a browser.

MISS-ELS applies the same rules as for its own keys: only the driver (or an allowed passenger) can change anything, and only what the vehicle's VCF allows. You don't need to check that yourself, but disabling buttons when `canControl` is `false` makes it clear to the player.

Always send `horn(false)` when the button is released or the pointer leaves it, or the horn keeps going.

## Rules for a theme

- **Keep the page transparent.** It's drawn over the game. The template's `style.css` sets `background: transparent` on `html` and `body`.
- **Let clicks through outside the panel.** The template sets `pointer-events: none` on the HUD and only turns it on while the panel is open (the `interactive` class).
- **Close on Escape.** Call `els.closePanel()` when the player presses Esc, or they're stuck with the mouse. The template does this already.
- **Show names as text.** Stage names come from VCF files. Set names with `textContent` or `append(text)`, like `app.js` does; never with `innerHTML`.
- **Follow the server's settings** where it makes sense: `settings.position` for the corner, `settings.scale` for the size (the template uses a `--scale` CSS variable), and `settings.showHud`.
- **Don't load from the internet.** Ship fonts, images and scripts with the theme, and list each file under `files` in `fxmanifest.lua`.

## Ideas

**A button for a specific light.** Find a stage by name or number:

```js
const takedown = MissElsUi.findStage(vehicle, "takedown"); // by name, case-insensitive
const primary = MissElsUi.findStage(vehicle, 1);           // by number
```

**Indicators.** `indicators.left` and `indicators.right` are already in the state; add two arrows to `app.js`.

**Siren only with stage 1.** When `vehicle.sirenNeedsStage` is `true` and stage 1 is off, MISS-ELS ignores siren requests. Grey out the tone buttons then, so players know why.

**A different layout per corner.** Use `settings.position` to flip the layout, for example icons on the left in the right-hand corners.
