# AdigunDrawSheet — Build and delivery prompt for Codex

Build and verify **AdigunDrawSheet**, a local-first browser diagram editor and whiteboard for flowcharts, UML, BPMN, systems and cloud architecture, wireframes, and freeform drawing. Deliver a working website with a public-facing product entry and a directly usable editor. Users must be able to create, edit, connect, organize, save, reopen, import, print, export and share diagrams without an account. Work through the release checks below and deliver the runnable product, source, tests and operating instructions. A scaffold, mockup or static menu does not satisfy this brief.

## Project phases

| Phase | Deliverable and exit gate |
| --- | --- |
| 0 | Private, interactive workspace UI review. Verify the shell, menus, library browsing, inspector, canvas fixture and page interactions locally. |
| 1 | Core graph model and editor. Verify create, connect, edit, save, reopen and basic export end to end. |
| 2 | Complete editing, routing, layouts, styling, history, containers, layers and page operations. Verify behavior through the normal UI. |
| 3 | Complete library catalog, format adapters, sharing, accessibility and localization. Verify supported formats and reconcile the coverage matrix. |
| 4 | Release verification and handoff. Run the full acceptance suite on the exact candidate and deploy only under explicit applicable authorization. |

### Incremental integration and deployment

Merge small, coherent, verified checkpoints as work progresses. Open each PR as soon as its scoped checks pass. Keep PRs focused and avoid accumulating unrelated changes. After each authorized merge, deploy the affected public runtime through the approved product hosting pipeline and verify the deployed revision and affected flows. Keep review notes, tags, fixtures and developer-only materials outside public deployment artifacts. If a hosting check fails, diagnose the current checkpoint immediately and record the blocker privately.

## Phase 0 — Private workspace UI review

### Objective and delivery boundary

Build a locally runnable, interactive AdigunDrawSheet workspace for private UI review. Deliver the editor shell, complete menu and library coverage, and inspectable representative states. Use the rest of this global prompt for the eventual functional product. This milestone covers visual and interaction review. Full graph physics, production routing, persistence, history, sharing, import, print and export engines belong to the later build.

Work only in the existing selected project folder. Verify its location, repository identity, instructions, existing stack, package manager, lockfile, available tools and cached dependencies before making changes. Reuse compatible tools and assets. Use React, TypeScript and Vite when scaffolding an empty project. Use existing styling and icon tooling when available. Tailwind and lucide-react are options where compatible. Use original or licensed vectors for additional editor icons.

#### Internal review and publication

Serve the review locally. Keep implementation changes, review fixtures, source notes, checklists, code comments, tags and status in developer-only files or the private handoff. Keep review artifacts out of public bundles and documentation. Do not deploy, push, post a public comment, add a repository label or create a public tag. Do not put Phase 0, prototype, demo, mock, WIP, developer annotations or review badges in the rendered interface, browser title or metadata. Ordinary editor labels, shortcuts, headings, accessibility names and product branding are part of the interface.

Use transient in-memory state for real UI interactions. Do not create fake save success, a fabricated share URL, an embed pointing to a nonexistent viewer, or simulated export downloads. Inspect save and share dialog layouts without enabling their final actions. Keep any schematic example content in a developer fixture. Document which actions are active, disabled, preview-only or deferred in the private handoff. Accessible disabled states should use the control's normal product label.

### Brand and visual system

Use an original interface informed by the screenshot workflows. Apply the approved corporate foundation and HB Trading accent through semantic tokens.

| Role | Value |
| --- | --- |
| Corporate owner | Hephzibah Behulah |
| Product wordmark | AdigunDrawSheet |
| Division attribution | HB Trading, using the approved textual attribution in the brand header |
| Corporate colors | Navy `#0B1220`, ivory `#F8FAFC`, gold `#D4AF37`, royal blue `#2563EB` |
| Division accent | Emerald `#22C55E` |

Use one approved corporate logo, with preserved proportions, and the product in text. The approved design-system path is `assets/corporate/hephzibah-behulah-official.jpg` at revision `a9b35f4739111ca75e9ba0360b303d853e445416`, blob `f7b0e4a650d861fb9d52ed91ea894edec030e03b`. Verify authorized access and use. If the approved artwork or a suitable approved variant is unavailable, use the corporate text fallback. Use approved typography when verified and a system stack otherwise. Use accessible semantic warning, focus, selection, grid and handle colors. Dark is the initial review appearance. Cover Light and Automatic through the same tokens. Preserve editor theme and appearance as distinct settings. Place the shared user sign-in icon, English/Deutsch/Yorùbá/Nigerian Pidgin selector, and Dark/Light/Automatic theme selector at top right. Place the standard non-modal Adigun BOT launcher at bottom right. Apply the pinned floating-window design component and wire confirmed capabilities only. Authentication and AI chat need verified adapters. Use the four locales and translation structure defined below. Record any unreviewed locale coverage privately.

### Six workspace zones

1. **Header and menus.** Include one brand group, editable “Untitled Diagram” title, conditional “Unsaved changes. Click here to save.” action and Share. The pasted design's 40 px header and 26 px menu row are compact reference measurements. Menus show submenu arrows, shortcuts and toggle indicators. Use accessible keyboard navigation including Escape, arrow keys and focus return. Share opens its inspectable dialog with inactive link/embed output controls and no fake output.
2. **Main toolbar.** Use the original compact 34 px reference and 16 px icon scale where readable. Include all controls in the Section 9 inventory, including format/fullscreen/header controls. Use 100% at startup, with 25%, 50%, 75%, 100%, 125%, 150%, 200%, Fit Window and Page Width. Provide a working 8×8 table hover/focus picker, insert and connector menus, color controls and a freehand panel layout. Implement view controls in memory; expose deferred commands using standard disabled states.
3. **Left palette.** Use 240 px as the initial desktop width. Make the sidebar resizable, collapsible and independently scrollable. Start with General expanded and a four-column grid of roughly 36 px previews. Include Rectangle, Rounded Rectangle, Text, Ellipse, Square, Circle, Process, Diamond, Parallelogram, Hexagon, Triangle, Cylinder/Database, Cloud, Document, Note, Card, Step, Callout, Actor, Swimlane/Container, Cube, Folder, Horizontal Line, Vertical Line, Directional Arrow and Double Arrow in addition to all Section 9 inventory entries. Show a named 96 px preview on hover and keyboard focus. Provide live search by shape, category and tags, keyboard insertion, click placement and drag-and-drop onto the review canvas. Pin More Shapes to the bottom and open a working in-memory category chooser. Use licensed or original domain-appropriate previews. Aim for the draft's 6–12 preview items per populated group where verified assets support it. Keep unavailable assets and coverage gaps in the private review matrix.
4. **Canvas.** Provide an independently designed dark grid with minor and major intervals of 10 and 50 world units, about 20 px rulers with 100-unit reference ticks and a cursor hairline, a page boundary and working preview zoom and pan. Open on a blank page by default, including after reload. Keep review fixtures behind an explicit developer action. Save stores a snapshot in the browser without automatically reopening it. Open Recent and Open from Browser are how users resume saved work. Clear Canvas empties the current page, resets its viewport and tools, and leaves saved snapshots intact until Save is invoked. When a shape is selected, show its frame, resize and rotation handles, and any applicable parameter handle. Show the directional connection arrows on hover or focus. A node click selects it and switches the inspector. A blank-canvas click clears selection and reveals Diagram mode. Preview shapes can be placed and selected in memory. Render preset edges and handles accurately for review.
5. **Format inspector.** Use 260 px as the initial desktop width. In selection mode include Style, Text and Arrange. Use a paginated swatch grid, fill/stroke, gradient directions, line styles, width, perimeter, opacity, effects, styles, text family/weight/format/wrap/alignment/spacing and arrange controls. Include all inspector fields from the embedded source, with assessable fixture values and type-appropriate controls. Provide local visual feedback where practical. In Diagram mode show Diagram and Style, grid/background controls, connection arrows and points, guides, A4 (210×297 mm), A3, Letter, Legal and Custom, orientation, theme presets and Sketch. Inspect selection and no-selection modes, including connector-specific controls. Use original licensed font options or verified fallbacks for the draft's font examples.
6. **Page bar.** Use the 28 px reference where it supports accessible sizing. Provide add, page list, active tab, rename, duplicate, delete, reorder and a keyboard-shortcuts entry. Keep at least one page and isolate each page's in-memory fixture data.

Treat the desktop measurements as review references. Keep the canvas usable at narrow widths through drawers or compact controls, preserve keyboard access, avoid document-level overflow, and allow internal scrolling where needed. Test both appearance modes and responsive layouts.

### Command surface and submenu coverage

Use named commands and shared definitions for menus, toolbar, keyboard hints and command search. The table below preserves the current product taxonomy and the Section 9 inventory provides the exact reference wording and order. Treat functional outcomes as future behavior contracts. For this phase, menus and submenu navigation work, stateful view options work in memory, and deferred command execution stays disabled. Use the shortcut hints from the source draft where they match the platform and command registry, including Ctrl+S, Ctrl+Shift+S, Ctrl+P, Ctrl+Z, Ctrl+Y, Ctrl+X, Ctrl+C, Ctrl+V, Ctrl+D, Ctrl+M, Ctrl+E, Ctrl+A, Ctrl+L, Ctrl+G, Ctrl+Shift+G, Ctrl+Shift+P and Ctrl+Shift+L. Review collisions and use Cmd equivalents where appropriate.

| Surface | Required command families and outcomes |
| --- | --- |
| File | New, Open from, Open Recent, Save, Save As, Share, Rename, Make a Copy, Import from, Export, Export as, Embed, Publish, New Library, Open Library from, Properties, Page Setup, Print, Close. Open from Device and browser-local diagrams, let users manage recent entries without exposing content, and handle dirty documents with Save, Discard or Cancel. Export opens options; Export as selects a format. Rename updates title and preserves identity; Make a Copy creates an independent document. Publish provides a local portable artifact or share link and identifies who can see it. Close returns to the product entry or document picker. |
| Edit | Undo, Redo, Cut, Copy, Copy as Image, Paste, Delete, Duplicate, Edit Data, Edit Tooltip, Edit Style, Edit Geometry, Edit Link, Select Vertices, Select Edges, Select All, Select None, Lock/Unlock. Copy selected cells and internal links, remap IDs on paste, and preserve internal clipboard use when browser clipboard access fails. Edit dialogs validate before applying and commit atomically. |
| View | Format Panel, Outline, Layers, Tags, Search Shapes, Scratchpad, Shapes, Page View, Page Scale, Scrollbars, Tooltips, Ruler, Grid, Guides, Shadow, Connection Arrows, Connection Points, Zoom In, Zoom Out, Fullscreen. Outline shows and moves the viewport; layers support add, rename, reorder, show/hide and lock; tags filter without deleting content. |
| Arrange | To Front, To Back, Bring Forward, Send Backward; Direction with horizontal/vertical flip and rotation; Align Left, Center, Right, Top, Middle, Bottom; Distribute Horizontal/Vertical; Home, Enter Group, Exit Group, Group, Ungroup, Remove from Group, Clear Waypoints, Autosize. Apply edits within the current layer or group constraints. |
| Arrange → Insert | Rectangle, Ellipse, Rhombus, Text, Link, Image, Freehand, Template, Mermaid, SQL, CSV, From Text. Insert at visible focus or pointer position, select the result and make the insertion undoable. |
| Arrange → Layout | Horizontal Flow, Vertical Flow, Tree, Radial Tree, Circle, Organic, Mindmap, Org Chart. Handle disconnected graphs and cycles, preserve stable ordering where possible, respect locks, and apply a layout in one undoable transaction. |
| Extras | Language, Theme (Classic, Simple, Minimal, Sketch), Appearance, Mathematical Typesetting, Copy on Connect, Collapse/Expand, Autosave, Edit Diagram, Tags and Configuration. Theme options select original workspace presets. Validate source/config edits and never execute arbitrary plugin code. |
| Help | Search commands, Quickstart, User Manual, Keyboard Shortcuts, Support and About AdigunDrawSheet. Use real local docs or verified support destinations. |

Check the earlier source options listed in NEWPROMPT.MD section 10, including provider destinations, clipboard and selection, layout types, import/export and embed variants, math dialects, Plugins, and Desktop App. Carry each into the internal coverage matrix. The screenshots do not reveal every submenu's children. Use documented product options where confirmed. Record unknown names and unavailable dependencies internally, with no invented public integration or working-state claim.

### Private review handoff and acceptance

- Verify the development server and production compilation locally. Exercise all top menus and nested menus with mouse and keyboard, and check every inventory entry against its command or field mapping.
- Test expandable groups, cross-library search, More Shapes, keyboard and pointer insertion, preview popovers, selected and empty inspector states, blank startup, saved-document reopening, rulers, zoom/pan, table picker, page tabs and focus behavior. Inspect desktop and narrow layouts, contrast and theme switching. Record any locale gaps privately.
- Check that user-facing copy, page metadata, runtime assets and public build output contain no review annotations or fixture metadata and that unavailable persistence, import/export, sharing and server actions do not claim success.
- Hand off local run instructions, actual test results, and a developer-only checklist of every menu, submenu, sidebar library, inspector field, unresolved label, asset dependency and deferred action. Stop after the UI review deliverable. Continue the functional build only under its separate scope.

## 1. Sources and repository boundaries

- Work in the existing selected AdigunDrawSheet project folder. Verify its location, GitHub remote, branch, pending changes, available tools, package manager, lockfile, and dependency cache before edits or installation. Keep all product code, tests, assets, documentation and release configuration in [AdigunDrawSheet](https://github.com/HephzibahBehulahHQ/AdigunDrawSheet). Preserve user changes and the screenshot inventory. Avoid extra clones, worktrees or hosted workspaces.
- Corporate hierarchy and public identity come from the [corporate website repository](https://github.com/HephzibahBehulahHQ/HephzibahBehulahHQ.github.io/tree/378150cbaae3af800c7706e3a955a2a580b6414c). Use [HB Trading](https://github.com/HephzibahBehulahHQ/hb-trading/tree/65b28cfc20925494b056321d57955e304eb09ac7) for division attribution and accent. Trading calculators, brokerage, market feeds and financial advice are outside this diagram editor's scope.
- Use the [design system](https://github.com/HephzibahBehulahHQ/hb-design-system/tree/a9b35f4739111ca75e9ba0360b303d853e445416) for tokens, assets, naming and the universal product template. Use [HB-AI-ENGINEERING-001 v2.0](https://github.com/HephzibahBehulahHQ/hb-AI-policy/tree/d42d4e04ac6ab77ebafa1d4fccb724a4dde8d02e) for authorized implementation, verification, recovery and reporting. Read the applicable pinned sections. Record explicit product adoption details using its product AGENTS template when authorized. Treat shared repositories as read-only references and verify publication rights before transferring any private asset to the public product.
- Section 9 embeds the full [menu and feature inventory](ADIGUNDRAWSHEET%20MENU%20LIST.md), the required coverage checklist for all 21 reference images. Section 10 reconciles the original prompt and its technical addenda. Inspect its linked images for ambiguous placements or labels. The [previous prompt at its immutable revision](https://github.com/HephzibahBehulahHQ/AdigunDrawSheet/blob/c71e103594d2eb319cbabaa9f41c3df06cc338ae/prompt.md) preserves the earlier requirements and exploratory snippets. Use this specification to resolve contradictory examples, repetitions, malformed snippets and unsupported integration claims.
- Use official draw.io documentation for behavioral reference. Implement an independently designed editor using authorized assets and original styling. [Editor](https://www.drawio.com/docs/getting-started/), [menus](https://www.drawio.com/docs/manual/editor/menus/), [panels](https://www.drawio.com/docs/manual/editor/panels/), [shortcuts](https://www.drawio.com/docs/reference/shortcuts/).
- Maintain a product coverage matrix from the outset. Record every inventory item, its exact source label, intended behavior, command or library ID, acceptance check, and status. Distinguish screenshot evidence, earlier product requirements and external reference features. A collapsed menu, icon without a tooltip or clipped label requires corroboration. If sources do not resolve it, record the ambiguity and continue independent work. Preserve duplicate visible labels until their identities are verified.

## 2. Brand and product configuration

| Item | Verified value or implementation instruction |
| --- | --- |
| Corporate owner | Hephzibah Behulah |
| Division | HB Trading, key `trading` |
| Product | AdigunDrawSheet text wordmark, `adigundrawsheet` project slug |
| Corporate tokens | Navy `#0B1220`, gold `#D4AF37`, royal blue `#2563EB`, ivory `#F8FAFC` |
| Trading accent | Emerald green `#22C55E` |
| Corporate artwork | `assets/corporate/hephzibah-behulah-official.jpg` in the pinned design system, verified Git blob `f7b0e4a650d861fb9d52ed91ea894edec030e03b` |
| Official domain | Repository CNAME specifies `adigundrawsheet.hephzibahbehulah.com`. Verify DNS, hosting and HTTPS before reporting availability. |

Use a single approved corporate logo, the product wordmark and subtle “BY HB TRADING” attribution. The verified artwork is a wide corporate image with the gold HB mark and division names. Preserve its artwork and proportions. If approval to redistribute it or an appropriate approved header variant cannot be verified, use the corporate text fallback and record the missing asset. Verify the official typography source and licensing before use. Use an accessible system font stack as a documented fallback if the official font is unavailable.

Apply tokens through semantic variables. Use navy/ivory for the corporate foundation, emerald for Trading emphasis, royal blue for shared focus where it passes contrast, and gold for corporate accents. Preserve semantic warning/error colors and distinguish state with labels as well as color. Support Dark, Light and Automatic appearance. Theme the editor independently of exported document colors. Build an original, responsive visual hierarchy and icon system with a recognizable product landing page, an “Open editor” action, and a compact workspace footer or product information panel.

Adopt the universal product configuration schema. Enable theme switching and local saving. Set unimplemented accounts, cloud storage, server administration, assistant endpoints and similar capabilities to false or null. Keep the public showcase unpublished until its verified landing/workspace URLs, reviewed copy and actual media meet the template's release criteria. Implement complete English, German, Yorùbá and Nigerian Pidgin UI translations across menus, help, dialogs, empty states, validation, accessibility announcements and the landing page. Never translate diagram text or third-party library identifiers automatically. Default to English and persist locale.

An AI-looking screenshot icon does not establish an enabled assistant. Ship deterministic auto-layout and local structured diagram generation. Enable Adigun BOT only if its separate authorization, approved backend and real product adapter are verified. Apply the design-system component requirements, typed actions, preview/confirmation, permission checks and undo integration before enabling it.

## 3. Architecture and delivery sequence

Use the existing compatible stack and dependencies. If the repository contains only documents and assets, scaffold React with TypeScript and Vite, with the existing package manager if one is configured. Separate the graph model, transactions/history, viewport and geometry, SVG rendering, command registry, UI, stencil data, persistence, format adapters, and exports. Keep file parsing and rendering metadata separate from imported executable content. Use a single source of truth for each command shared across menus, shortcuts, context menus, toolbar and command search.

1. Verify inputs and authorized scope. Set up one current status and coverage matrix. Establish branded shell, accessible layout, and a real create/connect/save/reopen/export flow.
2. Complete graph editing, selection, routing, layout, grouping, layers, pages, history and format controls. Verify each at its UI entry point.
3. Complete command inventory, libraries, imports, exports, share/embed, product configuration and localization. Verify each adapter with fixtures and clear errors.
4. Run release checks, inspect the built website, finish documentation, resolve failures and verify the exact delivered revision. Deploy only to the authorized product target after applicable checks and verify the hosted result.

## 4. Editor shell and command coverage

Build a branded header, document title, save state and Share action, followed by the six top menus, a command toolbar, resizable/collapsible shapes and format panels, central canvas, and page navigation. Keep the editor operable when side panels become drawers on narrow screens. Restore focus after dialogs and panel collapse. Use meaningful icons with accessible labels and tooltips. Reflect toggled, disabled, pending, failed and completed states. Gate selection-dependent actions with clear conditions. Every enabled control performs its named action.

| Surface | Required command families and outcomes |
| --- | --- |
| File | New, Open from, Open Recent, Save, Save As, Share, Rename, Make a Copy, Import from, Export, Export as, Embed, Publish, New Library, Open Library from, Properties, Page Setup, Print, Close. Open from Device and browser-local diagrams, let users manage recent entries without exposing content, and handle dirty documents with Save, Discard or Cancel. Export opens options; Export as selects a format. Rename updates title and preserves identity; Make a Copy creates an independent document. Publish provides a local portable artifact or share link and identifies who can see it. Close returns to the product entry or document picker. |
| Edit | Undo, Redo, Cut, Copy, Copy as Image, Paste, Delete, Duplicate, Edit Data, Edit Tooltip, Edit Style, Edit Geometry, Edit Link, Select Vertices, Select Edges, Select All, Select None, Lock/Unlock. Copy selected cells and internal links, remap IDs on paste, and preserve internal clipboard use when browser clipboard access fails. Edit dialogs validate before applying and commit atomically. |
| View | Format Panel, Outline, Layers, Tags, Search Shapes, Scratchpad, Shapes, Page View, Page Scale, Scrollbars, Tooltips, Ruler, Grid, Guides, Shadow, Connection Arrows, Connection Points, Zoom In, Zoom Out, Fullscreen. Outline shows and moves the viewport; layers support add, rename, reorder, show/hide and lock; tags filter without deleting content. |
| Arrange | To Front, To Back, Bring Forward, Send Backward; Direction with horizontal/vertical flip and rotation; Align Left, Center, Right, Top, Middle, Bottom; Distribute Horizontal/Vertical; Home, Enter Group, Exit Group, Group, Ungroup, Remove from Group, Clear Waypoints, Autosize. Apply edits within the current layer or group constraints. |
| Arrange → Insert | Rectangle, Ellipse, Rhombus, Text, Link, Image, Freehand, Template, Mermaid, SQL, CSV, From Text. Insert at visible focus or pointer position, select the result and make the insertion undoable. |
| Arrange → Layout | Horizontal Flow, Vertical Flow, Tree, Radial Tree, Circle, Organic, Mindmap, Org Chart. Handle disconnected graphs and cycles, preserve stable ordering where possible, respect locks, and apply a layout in one undoable transaction. |
| Extras | Language, Theme (Classic, Simple, Minimal, Sketch), Appearance, Mathematical Typesetting, Copy on Connect, Collapse/Expand, Autosave, Edit Diagram, Tags and Configuration. Theme options select original workspace presets. Validate source/config edits and never execute arbitrary plugin code. |
| Help | Search commands, Quickstart, User Manual, Keyboard Shortcuts, Support and About AdigunDrawSheet. Use real local docs or verified support destinations. |

Inventory every remaining compare-only item from the old prompt, including provider-specific Open from destinations, Gliffy, Lucidchart, Visio, PlantUML, Plugins and Desktop App. Implement only verified, authorized integrations in the applicable scope. Record status and the exact dependency for anything unavailable. A local-first baseline can parse a device file or open a safe supported URL without simulating login or remote provider access. The inventory's pictured commands must have documented meaning and coverage, including all visible File submenu parents.

**Toolbar.** Provide panels, Zoom with presets 25%, 50%, 75%, 100%, 125%, 150%, 200%, Fit Window and Page Width, zoom in/out, Undo/Redo, Delete, z-order, fill/line colors, shadow, connector type and routing, Quick Insert, shapes shortcut where verified, Table grid picker, Freehand tools, Auto-Layout, Fullscreen, Format panel and header collapse. Quick Insert offers basic shapes, text, image, templates, Mermaid and From Text. Table supports editing and adding/removing rows and columns. Freehand supports stroke color, width, opacity and erasing recorded strokes.

**Page bar.** Add, list, switch, rename, duplicate, delete and reorder. Keep at least one page. Preserve object IDs across edits and remap them consistently when duplicating. Support internal links to pages, including reliable navigation after rename. Handle links to deleted pages explicitly. Maintain independent per-page viewport state and a discoverable help control.

**Format inspector.** With no selection show Diagram and Style. Include grid size/color, guides, page view, background color/image, arrows, points, paper size (A4, A3, Letter, Legal, Custom), orientation, theme presets and Sketch. For shapes/connectors show Style, Text and Arrange.

- Style includes swatch presets, fill and gradient with direction, stroke and pattern, stroke width, perimeter and opacity, rounded corners, glass, shadow, sketch, connector start/end caps, waypoints, line jumps (None, Arc, Gap, Sharp), Edit Style, Copy Style and Set as Default Style.
- Text includes family, size, bold, italic, underline, strikethrough, alignment, foreground/background/border, wrap, formatting, direction, and four-side spacing. Use the same sanitized rich text in editor and exports.
- Arrange includes position, sizing, aspect lock, Autosize, angle, flips, z-order and grouping. Handle mixed values on multi-selection.
- Implement the inventory's expanded Property / Value inspector with search, ID, shape, size, arc size, fill/stroke opacity, text overflow/flow shape/padding, hide label, direction, constraint and rotation behavior, connectability, arrows, snap, outline, perimeter, dash, container, drop target, collapsible, resize children, expand/contract, editable, edit icon and move icon. Show derived fields read-only and apply editable fields through validated transactions. Values in screenshots are sample state.

## 5. Canvas, graph model and accessibility

- Store a versioned document with pages, layers, stable IDs, node geometry, rotation, style, rich text metadata, links, tags, constraints, groups, parent relationships, and connectors with anchor and waypoint data. Reference reusable binary assets safely by ID. Keep view/selection state separate. Validate relationship integrity and group cycles before mutation or import.
- Render crisp SVG geometry and use a separate efficient layer for the grid where helpful. Implement infinite pan and paged printing view, rulers, major/minor grid, cursor-focused zoom, Fit Window, Page Width, marquee selection, click and modifier selection. Use pointer capture and handle cancellation, resize limits and coordinate transforms at every zoom.
- Provide eight resize handles, rotation with 15-degree Shift snapping, and parameter handles for chamfer, radius, cylinder depth and arrowhead size where relevant. Use magnetic center/edge guides and a 5-screen-pixel threshold. Move and resize nested shapes without coordinate drift. Space/middle-drag pans, arrow keys nudge by 1 or 10 with Shift.
- Give each eligible shape directional connection affordances. Clicking clones and connects when copy-on-connect is active, with approximately 80 diagram units of clearance in that direction. Dragging previews an edge. Support fixed perimeter anchors, floating perimeter intersections, dangling ends, straight/orthogonal/curved/entity-relation routes, editable waypoints, arrowheads and line jumps. Reroute on movement, handle overlaps and self-loops, and keep edges connected through resize, rotate, regroup and undo.
- Provide inline label editing on double-click, F2 or typing while selected. Commit using Ctrl/Cmd+Enter or focus exit and cancel with Escape. Preserve IME composition, keyboard navigation, plain text paste and sanitized formatting. Render mathematical typesetting locally.
- Group/ungroup, lock, collapse and reparent shapes in containers and swimlanes. Prevent cycles, retain world coordinates on reparent, move descendants together, and preserve usable edge routing when a group collapses. Respect layer visibility and locks during selection and edits.
- Undo/redo uses transaction history. One drag, layout, paste, import or page operation creates one history record. New edits clear redo. Support Ctrl/Cmd+S, Ctrl/Cmd+Shift+S, Ctrl/Cmd+P, Undo/Redo, Cut/Copy/Paste, Duplicate, Group/Ungroup, Select All and Delete with contextual guards so text input and assistive navigation remain usable.
- Provide keyboard alternatives to dragging, visible focus, semantic menu/dialog navigation, screen reader announcements for selection and changes, accessible names for icons, reduced-motion support, and responsive behavior without hiding essential commands.

## 6. Shapes and custom libraries

### Required reference verification for every built-in library

Keep implementation and verification focused on sidebar shapes until all built-in libraries and sublibraries have been addressed, from the first sidebar menu through the last. Close gaps in libraries already started and verify each library before switching to unrelated editor work.

Before implementing or changing a sidebar library, review the corresponding palette in the [draw.io source repository](https://github.com/jgraph/drawio), consult the [draw.io documentation](https://www.drawio.com/docs/) for behavior, and use [GitDiagram](https://gitdiagram.com/jgraph/drawio) when tracing how palette definitions connect to rendering and editor actions. Use the upstream palette and stencil definitions as the source of truth for the inventory. Record the reference revision in internal developer notes so the comparison can be repeated.

At 100% canvas zoom, verify that inserted shapes have a legible outline, readable text where applicable, and a selection target large enough to move and resize comfortably. Preserve each shape's proportions and distinctive geometry when increasing its default size. Insert editable diagram objects from the sidebar. For entries that represent nodes, verify that a connector can attach and stays attached when the node moves. For entries that represent connectors, verify that their endpoints can attach and be reassigned.

For every palette and subpalette, including Misc, Clipart, and Network, enumerate its entries in reference order and compare the source and implementation counts. Keep separately defined variants that share a display name. Verify each thumbnail and each inserted object against the reference geometry, aspect ratio, styling, and labels. Exercise insertion and the applicable editing behavior on the canvas, including cell editing, link actions, connector routing, grouping, or image aspect handling when the reference entry supports them. A generic block does not satisfy an entry with distinct geometry or behavior.

Record missing entries, visual differences, and behavioral differences in internal developer notes. Treat each mismatch as incomplete and verify the specific entry after fixing it. Keep the AdigunDrawSheet interface under HB Trading branding and follow the applicable license for any reused upstream source or assets.

Use a data-driven catalog with stable category and stencil IDs, source/license provenance, exact display label, tags, dimensions, preview geometry, insertion geometry, style defaults and supported parameters. Search across installed libraries by localized display names, original identifiers and tags. Support pointer insertion and keyboard insertion, hover/focus previews, expandable categories, remembered enablement, and an editable Scratchpad. More Shapes must enable/disable categories and manage imported XML libraries. New Library creates a reusable library with item add/remove, rename, save and reimport.

Populate every family and visible subsection from the linked menu inventory. Include core and clipart; Atlassian, Salesforce and UI mockups; AWS17/AWS18, Azure, CAE, GCP/GCP Icons and IBM; Cisco/Cisco Safe, Citrix, Allied Telesis, Cumulus, Kubernetes, Alibaba Cloud and Network; SAP, Office, OpenStack, Rack, Veeam and Dynamics365; ArchiMate variants, BPMN, SysML, UML variants and Value Stream Mapping. Also cover the previous prompt's Material Design, Floorplans, Electrical, PID, Cabinet, Infographics, Signs, Web Icons, EIP and Threat Modeling groups. Verify labels that are clipped and preserve separately confirmed categories that share names.

Use meaningful editable stencils with valid licenses. The earlier seed definitions motivate rectangle, chamfered card, cylinder, swimlane, BPMN event/gateway, compute, networking and database examples. Do not present repetitive generated badges, empty groups or unlabeled placeholder artwork as finished coverage. Record missing or restricted artwork. For a missing vendor stencil, original generic diagram symbols may be offered with accurate labeling and no implied vendor endorsement.

## 7. Files, persistence, sharing and safety

- Make versioned JSON or XML the full-fidelity native contract. Support .drawio and .xml interoperability via documented, fixture-backed mxGraph adapters, including plain/compressed multipage inputs where supported. Preserve IDs, pages, layers, geometry, endpoints, waypoints, metadata, labels and assets within the declared supported subset. Name unsupported input features explicitly. Verify representative external files in both directions before claiming interoperability. Never overwrite a source file after a partial conversion without clear user choice.
- Open replaces the active document after dirty-state handling. Import merges into the chosen page or creates pages after preview, remaps collisions and remains undoable. Provide Mermaid, CSV, SQL schema and From Text input paths covering real diagrams with parse diagnostics. Document supported dialects, columns, syntax and limitations. Keep .vsdx and other adapters as explicit compatibility work with fixtures and supported-element criteria. Never claim universal format parity from a library dependency.
- Use IndexedDB for documents, drafts and assets and local settings storage for preferences. Autosave records revisions and timestamps, handles quotas/failures, and restores the last valid document after reload. Keep the dirty flag until a write succeeds. Detect competing tab revisions and offer recovery or copy instead of losing work. Cancelled operations leave state intact.
- Export PNG, JPEG, SVG, PDF, HTML, XML and the applicable native format. Use real diagram bounds, page/selection scope, crop, padding, scale, resolution and transparency options where supported. JPEG composites onto a background. SVG embeds authorized local assets or reports missing ones. PDF supports page settings and multiple pages. HTML is a portable viewer with safely encoded data. Print uses print layout and suppresses editor chrome. Open exported assets during verification.
- Share an explicitly requested document snapshot using a compressed URL fragment where browser URL limits permit, and offer download for large documents. The recipient can decode locally. Offer HTML, SVG and iframe embed outputs based on actual verified viewer behavior. Describe that possession of a link grants access to its embedded snapshot. Do not claim collaborative editing or cloud publishing.
- Keep diagram content on-device unless the user explicitly exports, shares or uses an authorized external path. Validate and limit uploaded, decompressed and share-fragment sizes and graph complexity. Sanitize HTML/SVG, allowlist safe URLs and styles, reject executable content and unsafe XML constructs, and avoid evaluation of diagram input, configuration or libraries. Use local dependency assets by default. Make parse/export errors actionable and preserve the current document.

## 8. Acceptance and handoff

Run the package manager's actual format/lint, typecheck, unit, integration, production build and browser acceptance commands. Add focused fixtures for graph validation, coordinate transforms, connection routing, ID remapping, undo/redo, persistence migrations, multilingual text and malicious/malformed import rejection. Use real user entry points for browser checks.

| Acceptance flow | Evidence required |
| --- | --- |
| Build and edit | Open the landing and workspace, build a diagram from multiple libraries, edit labels and properties, connect and reroute, group/ungroup, reorder and use undo/redo. |
| Save and recover | Save, reload, open recent and reopen native downloads. Compare pages, layers, properties, assets, links and layout. Exercise autosave failure and competing tabs. |
| Import and export | Exercise each advertised import/export format with known fixtures, validate output contents, preview print, and open a share snapshot or embed in a clean browser session. |
| Menu and libraries | Account for every screenshot inventory item and previous-prompt addition in the coverage matrix. Demonstrate each enabled command. Test library search, insertion, toggling, custom save/reopen and valid stencil coverage. |
| Brand and access | Inspect corporate asset provenance, theme contrast, small and large viewport layout, keyboard and focus navigation, screen reader labels, and all four locales. Verify no untranslated interface keys or misleading integrations. |
| Deployment | Verify the authorized target, static route/base paths, refresh and direct workspace entry, HTTPS and the actual deployed revision. If authorization or credentials are unavailable, deliver the tested production build and record the precise blocker. |

Keep product README setup and run commands, architecture, support matrix, user quickstart, test receipts, asset/dependency attributions, known limits and deployment state current. Follow the pinned policy for one durable status location, authorized scoped checkpoints within five minutes of changed work, verified remote receipts, recovery handling and full gates on the exact candidate revision. If a sync issue reaches the policy's ten-minute boundary, follow the documented offline exception or stop new feature work while preserving changes. Never push secrets or force-push. Verify release in the intended browser and hosting environment when authorized.

Conclude with the policy's STATUS format and distinguish saved, synchronized, verified, integrated and deployed. Include the app location, tested revision, accepted flows and specific unresolved dependencies. Claim completion only when the agreed coverage and release evidence support it.

## 9. Full menu and screenshot inventory

This section embeds the complete inventory as part of the implementation input. Use every File entry, toolbar control, inspector property, sidebar row and screenshot entry in the coverage matrix. Section 4 defines product behavior; the transcription below retains evidence, including truncation, duplicate rows and sample values.

### AdigunDrawSheet Menu List

Reviewed all 21 PNGs on main at 6875729b893c0a21e23061122d650f75d5573d36. Source numbers refer to the screenshot index below. Three dots within sidebar labels preserve screenshot truncation. Sidebar libraries are collapsed in the screenshots.

### Header and top menu

- Header [1, 2, 16, 20] — Untitled Diagram, Unsaved changes. Click here to save., Share.
- Menu bar [1, 2, 16, 20] — File, Edit, View, Arrange, Extras, Help.
- File [1], in order
  1. New...
  2. Open from >
  3. Open Recent >
  4. Save (Ctrl+S)
  5. Save as... (Ctrl+Shift+S)
  6. Share...
  7. Rename...
  8. Make a Copy...
  9. Import from >
  10. Export...
  11. Export as >
  12. Embed >
  13. Publish >
  14. New Library >
  15. Open Library from >
  16. Properties...
  17. Page Setup...
  18. Print... (Ctrl+P)
  19. Close

The arrows mark collapsed submenus. The screenshots show the names of Edit, View, Arrange, Extras and Help with their menus closed. The repository's product specification supplies additional menu names and options in the appendix.

### Toolbar, canvas and footer

[2, 16, 20] show the main toolbar. The visible zoom value is **100%**. Icon labels below describe the controls using the repository specification or their visible symbols where a tooltip is absent.

- Left sidebar toggle, zoom dropdown, Zoom In, Zoom Out.
- Undo, Redo, Delete, To Front, To Back.
- Fill Color, Line Color, Shadow.
- Connection Type, Waypoint Routing.
- Quick Insert (+), overlapping circle and square icon, Table, Freehand, AI / Magic Layout, Auto-Layout.
- Fullscreen, Format Panel, Collapse/Expand Header.
- Canvas with horizontal and vertical rulers and grid. Selected shape with blue handles, a yellow adjustment handle and a rotation handle [2, 3, 16, 20].
- Page bar with plus button, page list button and Page-1 dropdown. GitHub mark at lower right [2, 16].

### Right format panel

- Tabs [2, 16] — Style, Text, Arrange. Style is open.
- Style [2, 16] — palette swatches with arrows and page indicators; Fill, Automatic, color control, Gradient; Line, color control, pattern, width (1 pt), Perimeter (0 pt); Opacity (100%); Effects; Edit dropdown, Copy Style, Set as Default Style; Property and Value.
- Expanded Property / Value [20], in order — Search, ID, Shape (topLimit), Size (20), Arc Size (20), Fill Opacity (100), Stroke Opacity (100), Text Overflow (Visible), Text Flow Shape (Automatic), Text Flow Padding (2), Hide Label, Direction (East), Constraint (None), Rotate Constraint, Connectable, Allow Arrows, Snap to Point, Outline Connect (Default), Perimeter (Rectangle), Fixed Dash, Container, Drop Target, Collapsible, Resize Children, Expand, Contract, Editable, Edit Icon, Move Icon. Connectable, Allow Arrows, Resize Children, Expand and Editable are checked.

### Left shapes sidebar

Search reads **Type / to search** [2]. **+ More Shapes** is visible at the bottom. Each row groups visible library labels by family. Duplicate labels within the same scroll capture are noted where visible.

| Family | Library labels | Screenshots |
| --- | --- | --- |
| Core | General, Misc, Advanced, Basic, Arrows, Flowchart | 2 |
| Clipart | Computer, Finance, Various, Networking, People, Telecommunication | 2 |
| Standalone | Active Directory, Android | 2 |
| Atlassian | Atlassian, Apps, Work Types, Logos | 2, 17 |
| Standalone | Bootstrap, Data Flow Diagram, Entity Relation, iOS Icons, iOS UI, iOS6, Kubernetes, Sitemap | 17 |
| Mockup | Mockup Buttons, Mockup Containers, Mockup Forms, Mockup Graphics, Mockup Markup, Mockup Misc, Mockup Navigation, Mockup Text | 17 |
| Salesforce | Components, Product, Platform, Industry | 17, 19 |
| Standalone | UML 2.5, UML, Alibaba Cloud | 19 |
| Allied Telesis | Buildings, Computer and..., Media Conver..., Security, Storage, Switch, Wireless | 19 |
| AWS17 | Analytics, Application Services, Artificial Intelligence, Business Productivity, Compute, Contact Center, Database, Desktop and App St..., Developer Tools, Game Development, General, Groups, Internet of Things, Management Tools, Messaging, Migration, Mobile Services, Network and Conte..., On-Demand Workfo..., SDK, Security Identity an..., Storage | 15, 19 |
| AWS18 | Arrows | 15 |
| Azure | Identity, Integration, Intune, IoT, Management and Go..., Menu, Migrate, Mixed Reality, Mobile, Monitor, Networking, Other, Power Platform, Preview, Security, Storage, Web | 8 |
| CAE | Companies, Enterprise (flat), Intune (flat), OMS (flat), System Center (flat), AI and ML Service, Analytics Service, Compute Service, Compute Service VM, Container Service, Databases Service, DevOps Service, General Service, Identity Service, Integration Service, Internet of Things Serv..., Intune Service, Management and Gov..., Management and Gov... (two separate visible rows) | 8, 21 |
| Cisco | Servers, Storage, Switches, Wireless | 11 |
| Cisco Safe | Architecture, Business Icons, Capability, Design, IoT Things Icons, People, Places, T..., Security Icons, Technology Icons, Threat | 11 |
| Standalone | Cumulus | 11 |
| Citrix | Locations, Users and Devices, Cloud Services, Components, Resources, NetScaler, Networking, Authentication, Citrix (legacy) | 9, 11 |
| Dynamics365 | App, Mixed Reality, Product Family, Sub App | 9 |
| GCP | GCP Categories, GCP Core Products, Paths, Zones, Service Cards, User and Device Cards, Compute, API Management, Security, Data Analytics, Data Transfer, AI and Machine Learni..., Internet of Things, Databases, Storage, Operations, Networking, CI - CD, Expanded Product Cards, Product Cards, General Icons | 9, 12 |
| GCP Icons | AI and Machine ... (two visible occurrences), Compute (two), Serverless, Analytics, Operations, Networking (two), CI/CD, Integration Servi..., API Management (two), Internet of Things (two), Databases (two), Storage (two), Security (two), Migration (two), Hybrid and Multi..., Open Source Icons, Data Analytics, Developer Tools, Expanded Produ..., Generic, Management To... | 12–14 |
| IBM | Analytics, Applications, Blockchain, Data, DevOps, Infrastructure, Management, Miscellaneous, Security, Social, Users, VPC, Boxes, Connectors, Groups, Actors, AI, Compute, Containers, Data, DevOps, Network, Observability, Security, Storage, Connectors | 14, 18 |
| Network | Network 2025, Network 2018 | 3, 18 |
| SAP | Annotations and Interf..., Connectors, Foundational, Integration Suite, App Dev Automation, Data Analytics, AI, BTP SaaS, Other, Generic Icons, Essentials, Components, Default Connectors, Area Shapes, Default Shapes, Numbers, Brand Names, Build Workzone, Semantic Accent, Text Elements | 3, 4 |
| Office | Clouds, Communications, Concepts, Databases, Devices, Security, Servers, Services, Sites, Users | 4 |
| OpenStack | Blue, Grey, Green, Red | 4 |
| Rack | General, APC, Cisco, Dell, F5, HP, HPE Aruba / Gateways..., HPE Aruba / Security, HPE Aruba / Switches, IBM, Oracle | 4, 5, 7 |
| Veeam | Auxiliary, Data Center, Features, General, Products and Comp..., Software, States, Storage, 3D | 5–7 |
| ArchiMate 4 | Common, Relationships ..., Motivation, Strategy, Business, Application, Technology, Implementatio... | 6 |
| Archimate 3.2 | Generic, Relationships, Motivation, Strategy, Business, Application, Technology, Implementat... | 6, 10 |
| Standalone | ArchiMate 2.1 | 10 |
| BPMN 2.0 | BPMN 2.0 General, BPMN 2.0 Tasks, BPMN 2.0 Choreographies, BPMN 2.0 Events, BPMN 2.0 Gateways | 10, 16, 20 |
| SysML | Model Elements, Blocks, Ports and Flows, Constraint Blocks, Activities, Interactions, State Machines, UseCases, Allocations, Requirements, Profiles, Stereotypes | 1, 10, 16, 20 |
| Standalone | Value Stream Mapping | 1, 16, 20 |

### Screenshot index

1. [image.png](image.png) — Expanded File menu
2. [interface 1.png](interface%201.png) — Full editor, initial libraries and Style panel
3. [side bar menu 14.png](side%20bar%20menu%2014.png) — Network 2018 and SAP libraries
4. [side bar menu 19.png](side%20bar%20menu%2019.png) — SAP, Office, OpenStack and first Rack library
5. [side bar menu 21.png](side%20bar%20menu%2021.png) — Rack and Veeam
6. [side bar menu 32.png](side%20bar%20menu%2032.png) — Veeam and ArchiMate
7. [side bar menu.png](side%20bar%20menu.png) — Byte-identical to screenshot 5, visually reviewed
8. [side bart menu 7.png](side%20bart%20menu%207.png) — Azure and CAE Companies
9. [side menu bar 10.png](side%20menu%20bar%2010.png) — Citrix, Dynamics365 and GCP
10. [side menu bar 67.png](side%20menu%20bar%2067.png) — ArchiMate, BPMN and SysML
11. [side mnue bar 8.png](side%20mnue%20bar%208.png) — Cisco, Cisco Safe, Cumulus and Citrix
12. [sidebar menu 11.png](sidebar%20menu%2011.png) — GCP and GCP Icons
13. [sidebar menu 12.png](sidebar%20menu%2012.png) — GCP Icons, middle section
14. [sidebar menu 13.png](sidebar%20menu%2013.png) — GCP Icons and IBM
15. [sidebar menu 3.png](sidebar%20menu%203.png) — AWS17 and AWS18
16. [sidebar menu 345.png](sidebar%20menu%20345.png) — Full editor with BPMN, SysML and Value Stream Mapping
17. [sidebar menu.png](sidebar%20menu.png) — Atlassian, general libraries, mockups and Salesforce
18. [sidebar menu14.png](sidebar%20menu14.png) — IBM and Network
19. [sidebar menu2.png](sidebar%20menu2.png) — Salesforce, Allied Telesis and AWS17
20. [sidebarr.png](sidebarr.png) — Full editor with expanded Property / Value inspector
21. [sidemenu bar 8.png](sidemenu%20bar%208.png) — CAE service libraries

### Appendix — Options named in the product specification

These names come from [the original prompt](https://github.com/HephzibahBehulahHQ/AdigunDrawSheet/blob/c71e103594d2eb319cbabaa9f41c3df06cc338ae/prompt.md). Consult the screenshot index for the visible draw.io reference.

| Menu | Commands and submenu options |
| --- | --- |
| File | New, Open from Device (.drawio/.xml/.json), Save, Save As, Import from (Mermaid, CSV, XML), Export as (PNG, JPEG, SVG, PDF, XML, HTML), Embed (HTML, SVG, IFrame), Page Setup, Print |
| Edit | Undo, Redo, Cut, Copy, Copy as Image, Paste, Delete, Duplicate, Edit Data, Edit Tooltip, Edit Style, Select Vertices, Select Edges, Select All, Select None, Lock/Unlock |
| View | Format Panel, Outline, Layers, Tags, Shapes, Page View, Ruler, Grid, Guides, Shadow, Connection Arrows, Connection Points, Zoom In, Zoom Out, Fullscreen |
| Arrange | To Front, To Back, Bring Forward, Send Backward, Direction (Flip H/V, Rotate 90°), Align (Left, Center, Right, Top, Middle, Bottom), Distribute (Horizontal, Vertical), Group, Ungroup, Autosize, Insert (Rectangle, Ellipse, Rhombus, Text, Image, Freehand, Mermaid, SQL, From Text), Layout (Horizontal Flow, Vertical Flow, Tree, Radial Tree, Circle, Organic) |
| Extras | Theme (Classic, Simple, Minimal, Sketch), Appearance (Dark, Light), Mathematical Typesetting, Copy on Connect, Autosave, Edit Diagram |
| Help | Keyboard Shortcuts, Quickstart, About adigundrawsheet |

- **Zoom** — 25%, 50%, 75%, 100%, 125%, 150%, 200%, Fit Window, Page Width.
- **Connection Type** — Line, Directional Arrow, Bidirectional Arrow, Link. **Waypoint Routing** — Straight, Orthogonal / Right-Angle, Curved, Entity-Relation.
- **Quick Insert** — Rectangle, Ellipse, Rhombus, Text, Image, Template, Mermaid Diagram, From Text. **Freehand** — color, stroke width, opacity, erase. **Table** — grid selector for tables or swimlanes.
- **General shapes** — Rectangle, Rounded Rect, Text, Ellipse, Square, Circle, Triangle, Rhombus, Parallelogram, Hexagon, Cylinder/Database, Cloud, Actor, Note, Document, Card, Step, Callout, Swimlane/Container.
- **Flowchart shapes** — Process, Decision, Terminator, Data, Predefined Process, Manual Input, Delay, Merge, Or.
- **More Shapes** — library checkboxes and custom XML library import.
- **Diagram panel** — Grid (size, color), Page View, Background (color, image URL), Connection Arrows, Connection Points, Guides, Paper Size (A4, A3, Letter, Legal, Custom), Portrait, Landscape. Canvas Style offers theme presets and Sketch.
- **Selection Style** — Gradient direction (North, South, East, West), Line Pattern (Solid, Dashed, Dotted, Dash-Dot), Rounded, Glass, Shadow, Sketch, Line Start, Line End, Waypoints (Straight, Orthogonal, Curved), Line Jumps (None, Arc, Gap, Sharp), Edit Style.
- **Text** — Font, Style (B, I, U, S), Size, Alignment (Left, Center, Right, Top, Middle, Bottom), Font Color, Background Color, Border Color, Word Wrap, Formatted Text, Writing Direction, Spacing (Top, Bottom, Left, Right).
- **Arrange panel** — To Front, To Back, Bring Forward, Send Backward, Width, Height, Constrain Proportions, Autosize, Left (X), Top (Y), rotation angle, Flip Horizontal, Flip Vertical, Group, Ungroup.
- **Page menu** — Rename, Duplicate, Delete, Move Left, Move Right.

## 10. Original prompt reconciliation and implementation details

The original source is preserved in full at the immutable revision cited in section 1. The following requirements carry forward its architecture, both addenda, and the detailed editor reference. Where source snippets conflict, implement the behavior specified here and in sections 1–8. Use the snippets to recover shapes, properties and interaction intent. Validate code through compiling, browser flows and export fixtures.

### Original architecture and shell details

- Preserve the intended modular responsibilities of `src/types/graph.ts`, `src/engine/OrthogonalRouter.ts`, `src/engine/AlignmentEngine.ts`, `src/components/CanvasViewport.tsx`, `src/stencils/stencilTypes.ts`, `src/stencils/stencilRegistry.ts`, and `src/io/` for format adapters and export. The original named TopHeader, MenuBar, MainToolbar, LeftSidebar, RightFormatPanel, BottomPageBar and floating dialogs for Layers, Outline and More Shapes. Follow the existing repo organization when integrating.
- Original desktop sizing targets were a 48 px header/menu, 36 px toolbar, 240 px resizable shape panel, 260 px format panel and 30 px page bar. Use these as layout reference points, with room for the approved corporate identity, translation, zoom and accessible controls. Use token-derived styling and original presentation. Preserve “Untitled Diagram” as the default document title and the clickable “Unsaved changes. Click here to save.” behavior. Keep menus available when the working viewport is constrained.
- The original architecture allows browser-only React/TypeScript or modular JavaScript and calls for SVG with Canvas where helpful, local IndexedDB/localStorage, multi-page state, and a command-pattern UndoManager. Undo history should not impose a silent fixed operation count; handle memory pressure explicitly. Choose and verify libraries needed for compressed formats, PDF, Mermaid and math, including the original candidates JSZip, jsPDF, Mermaid and KaTeX. Do not add them when an existing dependency or native API satisfies the requirement.
- Preserve the original editor's native default shape styling as a document concern independent of the host shell. Persist style defaults when setting them and preserve them in exported documents where supported. Match the original behavior of palette pagination and mixed selection without copying reference branding.

### Canvas and routing addendum

- Use typed points, geometry, vertices and edges or an equivalent discriminated cell model. Store parent, layer, style, rotation, selection eligibility and source/target connection information. Connection endpoints may select fixed anchors on eight perimeter directions, local offsets, a floating perimeter point or a free canvas point. Keep authored waypoints distinct from computed bend points.
- Resolve anchors in world coordinates, including rotated shapes. Use actual shape boundaries where supported and a documented fallback for other shapes. Use bounds with clearance for right-angle routing around source and target. Choose sensible exit/entry directions, remove duplicate/collinear segments and render the path with line and arrow styles. Test each cardinal orientation, manual edits, reverse directions, tight clearances, overlaps, disconnected ends, and redirected endpoints. Retain geometry after zoom and page changes.
- Compute snapping against edges and centers on both axes and show the matched guides. Use one consistent screen-to-world transform. Show a ruler cursor hairline, adaptive numbered ticks, distinct major/minor grids and zoom limits. The prior reference includes a 25%–400% continuous zoom range and 100-unit ruler labels at typical zoom. Preserve Ctrl/Cmd+wheel zoom and wheel/space/middle-button navigation.
- Fixed anchors have visible point indicators; floating attachment highlights the whole eligible shape. Hover arrows appear in all four directions. Support drag-to-connect and an undoable clone-and-connect operation with the source-stated directional spacing. Restore pointer state after cancellation. Rotation snaps by 15 degrees with Shift; resize supports proportional and free scaling; chamfer, radius, cylinder depth and arrowhead width are adjusted by shape-specific handles.
- Selection uses a visible bounding frame, eight handles and a separate rotation handle. Use branded, high-contrast selection styling. Draw parametrically shaped geometry and labels from the same model used by exports. Support alignment and resize across zoom, rich label editing on shapes and connectors, focus restoration, and snapping tests with transformed groups.

### Explicit original command options and compatibility

| Area | Original detail to implement or disposition |
| --- | --- |
| Open from | Device, Browser and URL, plus Google Drive, OneDrive, Dropbox, GitHub and GitLab as named provider candidates. Document real authorized provider access or mark it unavailable. |
| Import | Mermaid, CSV, XML, Visio VSDX, Gliffy and Lucidchart. Preserve and test the advertised supported subset of each enabled adapter. |
| Export and embed | PNG, JPEG, SVG, PDF, XML, HTML, URL and HTML/SVG/IFrame embeds. Treat URL export as snapshot sharing. Include high-DPI raster rendering, optional transparent PNG, and standalone SVG with correctly embedded licensed assets or portable fallbacks. |
| Document and print | File Properties, Page Setup, Print and any page-animation option the source actually supports. Record the animation reference explicitly and verify scope before offering it. |
| Insert and layout | Link, Image, Template, Freehand, Mermaid, PlantUML, SQL, CSV, From Text, table/swimlane grids, Mindmap and Org Chart in addition to basic shapes and layout modes. Use real parsers for supported input. |
| Extras | Language, mathematical typesetting for LaTeX and AsciiMath, Copy on Connect, Autosave, collapse/expand, raw XML/JSON, configuration and Plugins. Disposition Plugins explicitly within the local security model. |
| Help | Search, Quickstart, User Manual, Keyboard Shortcuts, Support, Download Desktop App and About. Record Desktop App availability accurately. |
| Whiteboard | Paged view and virtual pages beyond the initial sheet, infinite drawing mode, layer ordering/visibility/locking, draggable Outline minimap, reusable Scratchpad and Tags filtering. |
| Engineering | Floorplans; Electrical with logic gates, resistors, capacitors, switches, transistors and instruments; PID with valves, pumps, vessels and heat exchangers; Cabinet with server racks and patch panels. |
| Visual libraries | Infographics, Signs (Healthcare, Safety, Transportation, Sports), Web Icons, EIP and Threat Modeling. Also account for the source's Material Design and AWS19+ references. |

### Stencil schema and named seeds from the original addendum

Preserve the intent of `StencilItem` and `StencilCategory`. Item fields include stable ID, name, tags, default width, default height, default style, vector preview and optional parameter kind (`chamfer`, `cornerRadius`, `cylinderDepth`, `arrowHead`). Categories carry an ID, group, title, enablement and items. Ensure preview and placed geometry agree. Use these seed definitions as concrete coverage examples, with verified license and suitable default tokens.

| Category | Named seed stencils |
| --- | --- |
| General | Rectangle (120×60), Rounded Rectangle (120×60), Snip Single/Double Corner Rectangle (120×80), Ellipse (100×60), Diamond / Decision (90×90), Database / Cylinder (70×90), Swimlane / Container (240×160). Include all remaining General shapes listed in the embedded inventory. |
| BPMN 2.0 General | Start Event, End Event, Exclusive Gateway (XOR). Preserve differentiating event borders and gateway glyphs. |
| AWS17 / Compute | EC2 Instance, AWS Lambda, ECS Container. |
| Azure / Networking | Virtual Network, Load Balancer. |
| GCP Icons / Compute | Compute Engine, Cloud Run. |
| SAP / Integration Suite | Cloud Integration, SAP HANA DB. |
| Cisco / Switches | Layer 3 Switch, ASA Firewall (the starter places this seed here; verify intended category before final placement). |

### Original starter manifest

The lists below preserve the original starter manifest in order. Use its union with the full screenshot inventory and original addendum sections above. An entry here can supply a candidate full name for an abbreviated screenshot label. Confirm identity before merging duplicates. The starter manifest described 120+ accordion sections; the actual source inventory and accepted scope govern coverage.

- General
- Misc
- Advanced
- Basic
- Arrows
- Flowchart
- Entity Relation
- BPMN 2.0 General
- BPMN 2.0 Tasks
- BPMN 2.0 Choreographies
- BPMN 2.0 Events
- BPMN 2.0 Gateways
- SysML / Model Elements
- SysML / Blocks
- SysML / Ports and Flows
- SysML / Constraint Blocks
- SysML / Activities
- SysML / Interactions
- SysML / State Machines
- SysML / UseCases
- SysML / Allocations
- SysML / Requirements
- SysML / Profiles
- SysML / Stereotypes
- Value Stream Mapping
- Data Flow Diagram
- UML
- UML 2.5
- Sitemap
- Bootstrap
- iOS Icons
- iOS UI
- iOS6
- Android
- Kubernetes
- Mockup Buttons
- Mockup Containers
- Mockup Forms
- Mockup Graphics
- Mockup Markup
- Mockup Misc
- Mockup Navigation
- Mockup Text
- Salesforce / Components
- Salesforce / Product
- Salesforce / Platform
- Salesforce / Industry
- Alibaba Cloud
- Allied Telesis / Buildings
- Allied Telesis / Computer and Terminals
- Allied Telesis / Media Converters
- Allied Telesis / Security
- Allied Telesis / Storage
- Allied Telesis / Switch
- Allied Telesis / Wireless
- AWS17 / Analytics
- AWS17 / Application Services
- AWS17 / Artificial Intelligence
- AWS17 / Business Productivity
- AWS17 / Compute
- AWS17 / Contact Center
- AWS17 / Database
- AWS17 / Desktop and App Streaming
- AWS17 / Developer Tools
- AWS17 / Game Development
- AWS17 / General
- AWS17 / Groups
- AWS17 / Internet of Things
- AWS17 / Management Tools
- AWS17 / Messaging
- AWS17 / Migration
- AWS17 / Mobile Services
- AWS17 / Network and Content Delivery
- AWS17 / On-Demand Workforce
- AWS17 / SDK
- AWS17 / Security Identity and Compliance
- AWS17 / Storage
- AWS18 / Arrows
- Cisco / Servers
- Cisco / Storage
- Cisco / Switches
- Cisco / Wireless
- Cisco Safe / Architecture
- Cisco Safe / Business Icons
- Cisco Safe / Capability
- Cisco Safe / Design
- Cisco Safe / IoT Things Icons
- Cisco Safe / People, Places, Things
- Cisco Safe / Security Icons
- Cisco Safe / Technology Icons
- Cisco Safe / Threat
- Cumulus
- Citrix / Locations
- Citrix / Users and Devices
- Citrix / Cloud Services
- Citrix / Components
- Citrix / Resources
- Citrix / NetScaler
- Citrix / Networking
- Citrix / Authentication
- GCP / Data Analytics
- GCP / Data Transfer
- GCP / AI and Machine Learning
- GCP / Internet of Things
- GCP / Databases
- GCP / Storage
- GCP / Operations
- GCP / Networking
- GCP / CI - CD
- GCP / Expanded Product Cards
- GCP / Product Cards
- GCP / General Icons
- GCP Icons / AI and Machine Learning
- GCP Icons / Compute
- GCP Icons / Serverless
- GCP Icons / Analytics
- GCP Icons / Operations
- GCP Icons / Networking
- GCP Icons / CI/CD
- GCP Icons / Integration Services
- GCP Icons / API Management
- GCP Icons / Internet of Things
- GCP Icons / Databases
- GCP Icons / Storage
- GCP Icons / Security
- GCP Icons / Migration
- GCP Icons / Hybrid and Multi-Cloud
- GCP Icons / Open Source Icons
- GCP Icons / Developer Tools
- GCP Icons / Generic
- GCP Icons / Management Tools
- IBM / Analytics
- IBM / Applications
- IBM / Blockchain
- IBM / Data
- IBM / DevOps
- IBM / Infrastructure
- IBM / Management
- IBM / Miscellaneous
- IBM / Security
- IBM / Social
- IBM / Users
- IBM / VPC
- IBM / Boxes
- IBM / Connectors
- IBM / Groups
- IBM / Actors
- IBM / AI
- IBM / Compute
- IBM / Containers
- IBM / Network
- IBM / Observability
- IBM / Storage
- Network 2025
- Network 2018
- Archimate 3.2 / Implementation and Migration
- ArchiMate 2.1
- ArchiMate 4
- Active Directory
- Atlassian / Apps
- Atlassian / Work Types
- Atlassian / Logos
- SAP / Annotations and Interfaces
- SAP / Connectors
- SAP / Foundational
- SAP / Integration Suite
- SAP / App Dev Automation
- SAP / Data Analytics
- SAP / AI
- SAP / BTP SaaS
- SAP / Generic Icons
- SAP / Essentials
- SAP / Components
- SAP / Area Shapes
- SAP / Build Workzone
- SAP / Semantic Accent
- SAP / Text Elements
- Office / Clouds
- Office / Communications
- Office / Concepts
- Office / Databases
- Office / Devices
- Office / Security
- Office / Servers
- Office / Services
- Office / Sites
- Office / Users
- OpenStack / Blue
- OpenStack / Grey
- OpenStack / Green
- OpenStack / Red
- Rack / General
- Rack / APC
- Rack / Cisco
- Rack / Dell
- Rack / F5
- Rack / HP
- Rack / HPE Aruba
- Rack / IBM
- Rack / Oracle
- Veeam / Auxiliary
- Veeam / Data Center
- Veeam / Features
- Veeam / General
- Veeam / Products and Components
- Veeam / Software
- Veeam / States
- Veeam / Storage
- Veeam / 3D
- Azure / Identity
- Azure / Integration
- Azure / Intune
- Azure / IoT
- Azure / Management and Governance
- Azure / Migrate
- Azure / Mixed Reality
- Azure / Mobile
- Azure / Monitor
- Azure / Networking
- Azure / Power Platform
- Azure / Security
- Azure / Storage
- Azure / Web
- CAE / Companies
- Dynamics365

### Source coverage for the original prompt

| Original lines | Requirements reviewed and where they are carried forward |
| --- | --- |
| 1–160 | Product identity, technology, shell, format controls, interactions, file formats and modular delivery → sections 1–8, 10. |
| 162–480 | Stencil domains, schema, sample stencils and category manifest → sections 6, 9, 10. |
| 483–1149 | Graph data, anchor and perimeter math, routing, snapping, viewport, interaction and handle examples → sections 5, 10. |
| 1150–1272 | Extended menu, toolbar, panels, pages and workflow reference → sections 4, 9, 10. |
| 1273–1759 | Repeated specification, stencil definitions and manifest → consolidated in sections 1–10. |
| 1760–3512 | Alternate and repeated geometry, routing and viewport examples, plus a proposed exporter module → sections 5, 7, 10. Use the original revision to inspect implementation examples where needed. |

Expand the coverage matrix for every named row and command in sections 9–10. Retain an explicit record for source-only examples, conflicting examples, unavailable external dependencies and unresolved truncated labels. Demonstrate passed behavior through the normal editor UI before marking an item complete.
