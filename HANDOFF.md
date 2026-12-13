# DrawSheet maintenance handoff

The cleanup baseline is GitHub main commit `fad9965483c5e937b32412d1de53cf72ae69b460`, independently confirmed by the live workspace release endpoint. See the README for inventory counts and operator commands.

## Source and release map

- `index.html` and `overview.*` implement the overview and in-window Studio entry.
- `workspace/index.html`, `editor.js`, `editor.css`, `editor-words.js`, and `shared-controls.js` implement the editor and shared controls. `catalog.js` supplies menu and library inventory. Stencil modules and their license notices live alongside them.
- Use draw.io revision `44dc33fb1ec64c9675b4346e667191a4e0de24de` when comparing palettes, stencils, and layout presets. For iOS6, use `src/main/webapp/js/diagramly/sidebar/Sidebar-Ios.js` and `src/main/webapp/shapes/mockup/mxMockupiOS.js`.
- `scripts/stage-pages.mjs` defines the production allowlist. GitHub Actions validates staging, the custom domain, and the archive before deploying. Verify the resulting source commit in `/workspace/release.json`.
- `supabase/` holds product-scoped account source and SQL. See [the account runbook](supabase/docs/drawsheet-accounts.md). The public profile control remains gated pending hosted acceptance.

## Verification boundary

Recent live checks exercised Arrange layouts, native storage and explicit reopening, theme and appearance, MathJax, Copy on Connect, container folding, and Edit Diagram XML/JSON. The complete button-by-button and stencil-by-stencil audit remains open. Catalog presence establishes inventory, not feature parity. Keep the approved canvas and interface behavior while addressing remaining gaps.
