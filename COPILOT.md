# DrawSheet product copilot

Native shape insertion and rename; review then create a flow on a new page; native undo/redo. Existing pages are retained. The proposal is rejected if the native document changes before apply.

The runtime and action adapter live in this repository. No corporate-site runtime, shared deployment or cross-product state is required. Commands currently use English; unsupported requests explain the available actions instead of inventing results. Local document operations are not uploaded to a model. `adigun-bot.config.json` records this product's tools and boundaries.

## Verification

Local Chromium and WebKit checks passed at laptop and 390px phone widths using the actual native document/reader/portfolio engines. These are local checks, not a claim that the release is already live. See `scripts/copilot-browser.cjs` for the regression. Start this product locally, install the Playwright browser engines, and run:

```sh
COPILOT_BASE_URL=http://127.0.0.1:4176 node scripts/copilot-browser.cjs
```

Optional `CHROMIUM_PATH` and `WEBKIT_PATH` select installed browser executables. The Bible test serves the built Worker assets locally; Worker access-control tests separately enforce protected reader assets. The FreeDocEditor test checks the copilot panel's mobile bounds while preserving the existing desktop editor layout.
