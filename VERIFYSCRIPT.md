# VerifyScript contracts

This branch adds [VerifyScript](https://verifyscript.org) contracts to the calculations of Fabric.js. The check uses the stated preconditions.

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm verify
```

The batch review verified all 184 tracked contracts. The root `verify.config.js` selects the project for both `pnpm verify` and the CLI.

`verifyscript.tsconfig.json` lists the files with contracts. They cover:

- the handlers for scaling, resizing, skewing and rotating objects
- easing functions and the progress of animations
- the layout, the cursor and the selection of text
- the crop, the size and the filters of images
- points, vectors, transform matrices, and curves of paths
- colors, gradients, and values from SVG files

Most of these calculations were part of methods that use a canvas. They are now functions in files such as `calc.ts`, and the methods call them. A `@requires` that is narrower than the documentation names a known limit of the function.
