# AdigunDrawSheet developer handoff

The handoff is based on main at `555f121233d0663e167c9818b45c18ce7c15a102` (PR #145), the last application release before this note. The workspace is served from `workspace/index.html`. The local preview can be served from the repository root with `python -m http.server 8766 --bind 127.0.0.1` and opened at `http://127.0.0.1:8766/workspace/`.

## Resume here

- The Phase 0 brief and delivery phases are in `NEWPROMPT.MD`. Section 9 and `ADIGUNDRAWSHEET MENU LIST.md` are the menu and sidebar references.
- The iOS6 palette was implemented through Slider, Progress bar, Cloud progress bar, and Download bar. Their insertions and representative edits were tested in the private preview. The deployed app serves this version.
- The next six iOS6 entries are Screen name bar, Icon grid, Copy, Copy Area, Home page control, and Page control. The previous session inspected the upstream source for these entries. Their implementation had yet to be added to the local project.
- Use the pinned draw.io source revision `44dc33fb1ec64c9675b4346e667191a4e0de24de`. The iOS6 palette is in `src/main/webapp/js/diagramly/sidebar/Sidebar-Ios.js` and the drawing definitions are in `src/main/webapp/shapes/mockup/mxMockupiOS.js`. The app's shape registration and rendering are in `workspace/editor.js`. Converted iOS vectors are in `workspace/ios-icon-data.js`.
- Resume the sidebar audit in catalog order after iOS6. Check each library's source count and order, canvas rendering at 100% zoom, and applicable editing and connector behavior. Keep developer notes in the repository source.
