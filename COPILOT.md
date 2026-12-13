# DrawSheet local command panel

The checked-in `workspace/drawing-copilot.js` is a local command adapter for the editor. It supports a diagram summary, shape insertion and rename, reviewed flow creation, and native Undo and Redo. Its current command grammar is English. No model or cloud generation is enabled.

`adigun-bot.config.json` records the available commands. For the optional browser regression, serve the repository and run `node scripts/copilot-browser.cjs` in an environment that already has compatible Playwright Chromium and WebKit engines. The test only targets this workspace.
