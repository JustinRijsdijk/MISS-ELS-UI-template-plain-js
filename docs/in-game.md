# Using your theme in game

## No build step

The theme runs as it is: `index.html`, `app.js`, `style.css` and `sdk/miss-els-ui-theme-sdk.js` are what FiveM loads. When you add a file (an image, a font, another script), list it under `files` in `fxmanifest.lua`, or FiveM won't serve it.

## Installing it on a server

1. Name your theme. The resource's folder name is the theme's name in `Config.Theme` and `/elsui`, so pick something short like `my-theme` (letters, digits, `-`, `_` or `.`; players type it in lower case).
2. Set `name` (shown to players in `/elsui`), `author`, `version` and `description` in `fxmanifest.lua`.
3. Copy the folder into your server's `resources`. `node_modules`, `scripts/`, `package.json` and `jsconfig.json` aren't needed in game, but don't hurt.
4. Start it in `server.cfg`. MISS-ELS-UI finds it by the `miss_els_ui_theme '1'` line, whatever the order:

   ```cfg
   ensure MISS-ELS
   ensure MISS-ELS-UI
   ensure my-theme
   ```

5. Pick it in MISS-ELS-UI's `config.lua`:

   ```lua
   Config.Theme = 'my-theme'                       -- everyone
   Config.VehicleThemes = { police3 = 'my-theme' } -- or only some vehicle models
   ```

   Or, when players may pick their own theme, type `/elsui theme my-theme` in game.

The server console lists the themes MISS-ELS-UI found when it starts, and says why it skipped one. See [MISS-ELS-UI's troubleshooting page](https://github.com/JustinRijsdijk/MISS-ELS-UI/blob/main/docs/troubleshooting.md#a-theme-is-skipped-or-missing-from-elsui) for what each message means.

## Changing it while the server runs

Save your changes, then `restart my-theme` in the server console. MISS-ELS-UI notices the restart and reloads the theme for everyone who sees it.

To look inside the running theme, run `nui_devtools` in the F8 console. The theme is an iframe inside the MISS-ELS-UI page.

## Updating the SDK

The template depends on `@justinrijsdijk/miss-els-ui-theme-sdk` `^1.0.0`. Every 1.x version works with MISS-ELS-UI's theme API 1, so updating is safe:

```bash
npm update @justinrijsdijk/miss-els-ui-theme-sdk
```

This also copies the new version into `sdk/` (the `postinstall` script). Commit `sdk/`, so the theme works for people who don't use npm.

## Sharing your theme

Others install your theme the same way: put the resource in `resources` and `ensure` it. The folder is all they need; they don't need Node.js.

If something only works with a newer MISS-ELS-UI, say which version in your README.
