// Copies the SDK's single-file version next to the theme, so the theme needs
// no build step. Runs after npm install; commit sdk/ so the theme works
// without npm too.
import { copyFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const file =
  require.resolve("@justinrijsdijk/miss-els-ui-theme-sdk/miss-els-ui-theme-sdk.js");
const {
  version,
} = require("@justinrijsdijk/miss-els-ui-theme-sdk/package.json");

mkdirSync("sdk", { recursive: true });
copyFileSync(file, "sdk/miss-els-ui-theme-sdk.js");
console.log(`sdk/miss-els-ui-theme-sdk.js: theme SDK ${version}`);
