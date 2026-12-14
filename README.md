# MISS-ELS-UI theme template: plain JavaScript

A starting point for a [MISS-ELS-UI](https://github.com/JustinRijsdijk/MISS-ELS-UI) theme in plain HTML, CSS and JavaScript, without a build step, on the theme SDK [`@justinrijsdijk/miss-els-ui-theme-sdk`](https://www.npmjs.com/package/@justinrijsdijk/miss-els-ui-theme-sdk). It shows the light stages, siren tones, high beams and horn of the vehicle, and switches them while the control panel is open. Change it into your own look.

## Getting started

Click **Use this template** on GitHub (or download it). The theme works as it is: copy the folder into your server's `resources`, named after your theme (e.g. `my-theme`), and start it after MISS-ELS-UI:

```cfg
ensure MISS-ELS
ensure MISS-ELS-UI
ensure my-theme
```

Pick it with `Config.Theme = 'my-theme'` in MISS-ELS-UI's `config.lua`, or in game with `/elsui theme my-theme` when players may pick their own. Set the name, author and description in `fxmanifest.lua`, and list any files you add under `files`.

- `index.html`: the page
- `app.js`: the HUD and the control panel
- `style.css`: the look
- `sdk/miss-els-ui-theme-sdk.js`: the theme SDK as one file (`window.MissElsUi`)
- `demo.js`: a demo vehicle for trying the theme in a browser; not loaded in game
- `jsconfig.json`: after `npm install`, editors like VS Code know the SDK's types and check the JavaScript

## Trying it in a browser

With [Node.js](https://nodejs.org):

```bash
npm install      # also updates sdk/ to the latest 1.x SDK
npm run dev      # http://localhost:5173, with a demo vehicle
```

## The SDK

```js
const els = MissElsUi.connect();
els.subscribe((state) => render(state)); // vehicle, canControl, panelOpen, settings
els.toggleStage(1);
els.setSiren(2); // 0 = off
```

See the [SDK's README](https://github.com/JustinRijsdijk/MISS-ELS-UI/tree/main/packages/theme-sdk) for everything it does, and [docs/themes.md](https://github.com/JustinRijsdijk/MISS-ELS-UI/blob/main/docs/themes.md) for how themes work.

## Documentation

- [Making your theme](docs/making-your-theme.md): the files, the state, the actions, and the rules a theme follows
- [Using your theme in game](docs/in-game.md): building, installing on a server, updating the SDK and sharing your theme
- [Theme SDK reference](https://github.com/JustinRijsdijk/MISS-ELS-UI/blob/main/docs/theme-sdk.md) and [MISS-ELS-UI's theme docs](https://github.com/JustinRijsdijk/MISS-ELS-UI/blob/main/docs/themes.md)

## License

MIT
