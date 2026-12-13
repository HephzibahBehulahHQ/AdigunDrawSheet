# AdigunDrawSheet menu inventory

The checked-in `workspace/catalog.js` supplies the exact menu and library order. Runtime handlers in `workspace/editor.js` and `workspace/shared-controls.js` determine which commands are available for the current selection and workspace state.

| Menu | Current areas |
| --- | --- |
| File | New, open, import, explicit save, export, print, and share |
| Edit | History, clipboard, duplication, metadata and style editing, selection, and locks |
| View | Panels, rulers, grid, guides, connection controls, zoom, and fullscreen |
| Arrange | Stacking, transforms, alignment, distribution, grouping, layout, and diagram insertion |
| Extras | Language, workspace theme, appearance, mathematical typesetting, Copy on Connect, folding, source editing, tags, and configuration |
| Help | Keyboard shortcuts, getting started, and product information |

The Insert options include text and shape tools, 10 editable templates, and supported Mermaid, PlantUML, SQL, CSV, and text inputs. See [README.md](README.md) for importer limits. The editor supports explicit saving. Automatic diagram saves and automatic project restoration are disabled.

The live catalog has 302 unique category names. Of those, 283 contain built-in entries and 19 currently have no built-in entries. Use the source catalog for the complete ordered list. Do not treat entries for unavailable providers or empty categories as implemented functionality.
