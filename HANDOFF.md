# AdigunDrawSheet developer handoff

## Incremental releases

- The user directed an audit of existing shapes against the pinned draw.io source and official documentation before adding any new shapes. PR #154 corrected five General geometries and was verified at revision `8334136`. PR #155 corrected Text sizing and autosize and the Textbox heading and paragraph defaults. Chrome verified insertion and editing at 100% zoom, and production served the identical editor script at revision `44e53ef`. Inline rich-text parity, per-shape style, label editing, and connector behavior remain open wherever not explicitly checked. PR #156 corrected Process, Diamond, Parallelogram, Hexagon, and Triangle against the same pinned palette and renderers. Chrome verified the previews, canvas geometry, insertion dimensions, and empty default labels. The configured production domain served the identical tested script at revision `3aca0a8`. PR #157 corrected Cylinder, Cloud, Document, and Internal Storage against the pinned source. Chrome verified the previews, canvas paths, insertion sizes, and empty labels. Production served the exact tested script at revision `6c87d8c`. PR #158 corrected Cube, Step, Trapezoid, and Tape. Chrome verified all four previews, outlines, and insertion sizes, plus label edits and connectors following movement for all 13 shapes from PRs #156 through #158. Production served the identical tested script at revision `50fc2b2`. PR #159 corrected Note, Card, Callout, and Wedge Callout defaults. Chrome verified preview and canvas geometry, insertion size, label editing, and connector movement. Production served the exact tested script at revision 2975cd4. Wedge tip editing and source-specific routing remain unverified. PR #160 corrected Actor, Or, And, and Data Storage. Chrome verified previews, geometry, dimensions, caption position, editing, and connectors following movement. Production served the exact tested script at revision 64fa289. PR #161 corrected the three General containers, List, and List Item. Chrome verified previews, insertion, container headers and nesting, and editing and adding List rows with parent growth. Production served the exact tested script at c9c9be5. Verify standalone List Item east/west anchors, swimlane label edits, and draw.io List collapse behavior in the remaining behavior audit. PR #162 enabled palette attachment for Curve, Dashed Line, Dotted Line, Line, Bidirectional Connector, and Directional Connector. Chrome verified previews, rendered dash patterns and arrows, endpoint reassignment, and attached movement. Production served the exact tested script at eaabdc2. Dragged free connectors still use the existing canvas node representation and need a geometry and endpoint audit. PR #163 corrected the Link geometry and enabled attachment. Chrome verified the preview, four-unit rail separation, endpoint reassignment, and movement. Production served the exact tested script at 059b1eb. PR #164 corrected Arrow and Bidirectional Arrow using the pinned 10-unit shaft and 30-unit head width. Chrome verified previews, free insertion, attachment, reassignment, and movement. Production served the exact tested script at da5c5cc. PR #165 enabled attached editable connector labels and the centered 20 by 14 message shape. Chrome verified previews, label editing, reassignment and decoration movement. Production served the exact tested script at 1087bd4. PR #166 corrected Misc text insertion defaults and converted newly inserted Vertical List to four editable rows; Chrome verified the opening order, five insertions, autosize, metadata rendering, and row editing. Production served the exact tested script at 1db38f8. PR #167 restored the distinct Misc Note, including the yellow gradient, fold direction, and font fitting, and restored the legacy Vertical List hit target. Chrome verified both Note variants and the legacy hit geometry. Production served the exact tested script at b006e56. PR #168 corrected Misc Table 1 and Table 2 cell font sizes, suppressed Table 2 internal grid lines, and added nearest row-side anchors. Chrome verified the previews, edits, row attachment, and connector movement on both tables and Misc Note. Production served the exact tested script at 3ee2ab0. PR #169 corrected text sizes, body grid rules, alignment and row anchors for both titled tables. Chrome verified previews, title and cell edits, and attached movement. Production served the exact tested script at 91e143d. PR #170 corrected the Cross-Functional Flowchart phase and actor headers and three Table variants with pinned dimensions, cell fonts and row styling. Chrome verified previews, cell edits, and attached movement. Production served the exact tested script at e7fb576. PR #171 corrected the Misc sketch fill spacing and weights and HTML Table 4 font size. Chrome verified four previews, multiline table edits and attached movement for all four. Production served the exact tested script at f697a44. PR #172 corrected the four isometric entries. Chrome verified previews, free insertion sizes, the fixed square aspect and attached routing slopes, reassignment, and movement for both edges. Production served the exact tested script at 9e93c4c. PR #173 corrected the two curly brackets and four line/backbone templates. Chrome verified six previews and insertion sizes, external bracket label edits, and backbone projection and attached rerouting. Production served the exact tested script at 9844c05. PR #174 corrected Horizontal and Vertical Crossbar. Chrome verified previews, full-span geometry, dimensions, label edits and attached movement. Production served the exact tested script at f0de66c. PR #175 restored the pinned Gear PNG and image layout for all five Misc image variants. Chrome verified PNG decoding, previews, canvas dimensions, aspect policies and caption edits. Production served the exact tested script at 4375d37. PR #176 corrected Shape Group hierarchy and the three partial rectangle defaults and outlines. Chrome verified insertion, child placement, duplication, deletion, and all three previews. Production served the exact tested script at 7dd5f01. PR #177 corrected Waypoint geometry and center attachment. Chrome verified the preview, six-unit dot, transparent hit area, selection handles and connector movement. Production served the exact tested script at b3b746c. PR #178 enabled attachment for both Misc elbow variants and preserved their distinct orthogonal routes. Chrome verified previews, arrowheads, reassignment, and movement. Production served the exact tested script at 8c2b477. PR #179 corrected Arc and Zigzag insertion dimensions and source-derived geometry. Chrome verified previews, arc sweep, width-dependent wave count and attached movement. Production served the exact tested script at 2718223. PR #180 enabled attachment for Manual Line, Filled Edge and Tapered Arrow. Chrome verified routing and decoration, reassignment, and movement. Production served the exact tested script at 0d32458. PR #181 corrected all five Advanced double-outline stencils. Chrome verified previews, border insets, aspect settings, label editing and attached movement. Production served the exact tested script at ef60cc3. PR #182 corrected Tape Data, Manual Input, Loop Limit, Off Page Connector, Delay and Display. Chrome verified previews, insertion, edited labels and attached movement. Production served the exact tested script at a8a5285. PR #183 aligned all six Advanced arrow outlines, directions, and preview proportions. Chrome verified insertion, width and height changes, label edits, and attached movement. Production served the exact tested script at bfdce4f. PR #184 aligned Advanced User, Cross, Corner and Tee with pinned profiles. Chrome verified previews, insertion, resize, text edits and attached movement. Production served the exact tested script at b956cac. PR #185 corrected the Advanced Data Store ribs and four ellipse divider types, including the swapped Or and Sum strokes. Chrome verified previews, insertion and attached movement. Production served the exact tested script at 72e2476. PR #186 corrected Advanced Sort, Collate and Switch. Chrome verified previews, labels, connector attachment and movement. Production served the exact tested script at 6097dcd. PR #187 corrected Process Bar appearance, Container header and List Item styling and ports. Chrome verified all four remaining Advanced templates including List edits and growth. Production served the exact tested script at 0280350. Continue with the pinned Basic XML and partial rectangle inventory. Process Bar stack reflow and Advanced List collapse remain open. Data Store label margins and specialized ellipse edge-routing parity remain open. Shape-specific connector anchors and direct thickness handles remain open. Arrow-specific width and head-size handles remain open. Source-specific perimeter and label margins remain open. Verify double-outline live resize gestures and the shapes which reuse these renderers. Manual bend editing, free connector endpoint editing, and exact Tapered Arrow marker geometry remain open. Arc angle controls and exact marker geometry remain open. Exact elbow arrowhead sizing, free endpoint editing, and overlapping-node routing remain open. Waypoint snapping during pointer creation and geometry-menu restrictions still need verification. Open Top routing-center behavior and actual group drag gestures still need verification. Image resize gestures and connector movement still need verification. Free endpoint editing and isometric vertex connector constraints remain open. Rough sketch outline parity and native HTML table cell layout remain open. Cross-Functional Flowchart remains a table object with editable cells; lane-level child placement still needs verification. Verify persistent per-row anchor selection, row-specific east/west attachment, curved-text editing, free connector endpoint behavior, and earlier General behavior gaps.

- The user authorized scoped pushes, PRs, merges, and deployments as work progresses. Keep each checkpoint focused and verify the published revision before merging the next checkpoint.
- iOS6 screen controls, Kubernetes, Sitemap, and Mockup Buttons were merged separately and verified on GitHub Pages in PRs #148 through #151. Production editor revision is `2133689`.
- Publish the remaining local work in focused checkpoints, starting with Mockup Containers. Resume new UML 2.5 work at Behavior Action after releasing the backlog.

The handoff is based on main at `555f121233d0663e167c9818b45c18ce7c15a102` (PR #145), the last application release before this note. The workspace is served from `workspace/index.html`. The local preview can be served from the repository root with `python -m http.server 8766 --bind 127.0.0.1` and opened at `http://127.0.0.1:8766/workspace/`.

## Resume here

- The Phase 0 brief and delivery phases are in `NEWPROMPT.MD`. Section 9 and `ADIGUNDRAWSHEET MENU LIST.md` are the menu and sidebar references.
- The iOS6 palette was implemented through Slider, Progress bar, Cloud progress bar, and Download bar. Their insertions and representative edits were tested in the private preview. The deployed app serves this version.
- The local workspace includes the final six iOS6 entries in source order: Screen name bar, Icon grid, Copy, Copy Area, Home page control, and Page control. Headless Chrome checks at 100% confirmed palette order and preview rendering, insertion and data edits for all six, and connectors that followed each stencil when moved.
- Copy Area keeps the source callout and translucent rectangle together as one selectable stencil. Its caption, area color, and area opacity are editable through Edit Data. The two page controls preserve the source defaults and expose an editable active indicator. Default insertion sizes are scaled proportionally for canvas interaction.
- Use the pinned draw.io source revision `44dc33fb1ec64c9675b4346e667191a4e0de24de`. The iOS6 palette is in `src/main/webapp/js/diagramly/sidebar/Sidebar-Ios.js` and the drawing definitions are in `src/main/webapp/shapes/mockup/mxMockupiOS.js`. The app's shape registration and rendering are in `workspace/editor.js`. Converted iOS vectors are in `workspace/ios-icon-data.js`.
- Kubernetes follows iOS6. The local palette has all 78 entries from the pinned draw.io revision in source order, including both labeled and unlabeled variants. The converted vectors are from the bundled Kubernetes stencil data. Headless Chrome verified all thumbnails, representative insertion and label editing, source anchors following a moved node, and tag search.
- The public product entry at `index.html` opens the existing editor at `/workspace/`. The launch passed a local browser check. GitHub Pages deployed revision `d8ed9963558324d5c6f8379b81864918e9044739` from PR #147, and both production routes returned HTTP 200 with the expected content.
- The local Sitemap palette contains all 50 entries from the pinned draw.io revision. Headless Chrome verified the full order and all thumbnails at 100% canvas zoom, plus representative insertion, label editing, source tag search, and connector movement. The cards use the source geometry and all 16 source connection points.
- The local Mockup Buttons palette contains the five source entries in order. The formatted button and both button bars each move as a single stencil. Their text and selected segment can be edited through Edit Data. Chrome checked all five previews, insertions and edits at 100% zoom, including chevron and off-state rendering, plus representative connector movement.
- The local Mockup Containers palette contains all 11 entries in pinned source order, including the two distinct Dialog Box variants. Nested labels and controls are editable through Edit Data. Chrome verified all thumbnails and insertions at 100% zoom, representative property edits, connector movement, and a node dropped into and moved with a Group.
- Mockup Forms is implemented through Vertical Splitter, the 14th source entry. Chrome checked the order, previews and insertion of those entries at 100% zoom, plus representative edits to checkbox and radio selections, the color picker, the vertical slider and the password-field label.
- Mockup Forms now has all 22 source entries. Chrome checked the full count, the final eight previews and insertions at 100% zoom, representative tab, day, and text edits, and connector movement. Calendar exposes its displayed month label and highlighted day as mockup properties. The formatting toolbars use the bundled vector artwork.
- Mockup Graphics is implemented through Bubble Chart, the seventh source entry. Chrome verified all seven previews, insertions and representative geometry changes after editing chart data or grid dimensions at 100% zoom.
- Mockup Graphics now has all 11 source entries. Chrome verified the final four previews and insertions at 100% zoom, editable gauge position, plot points, Gantt labels and bars, and representative connector movement. The Map renders the fixed source artwork from 124 SVG elements.
- Mockup Markup has all six source entries in order. Chrome checked the templates at 100% zoom, both orientations of the brace and line, the default Scratch Out and Red X styles, and representative label editing.
- Mockup Misc is implemented through Volume, the 14th source entry. Chrome verified all 14 previews and insertions at 100% zoom and representative progress, rating, and volume edits.
- Mockup Misc contains all 25 source entries. Chrome verified the final 11 previews and insertions at 100% zoom, edits to ruler spacing and table and status text, and distinct colors for all five pins. The pin defaults double the source dimensions to improve canvas selection while preserving the aspect ratio.
- Mockup Navigation has all 11 source entries in order, including the separate Step Bar layouts and both source-vector throbbers. Chrome verified all previews and insertions at 100% zoom and representative breadcrumb, step, scrollbar, and page-control edits.
- Mockup Text has all 13 source entries in order. Chrome verified previews and insertion at 100% zoom, all four callout directions, table content, and representative note and button-state edits. The paragraph uses original review-oriented starter copy.
- Salesforce / Components includes the two Header and seven Card layouts as editable composite stencils. Chrome verified the nine previews and insertions at 100% zoom and representative title and card label edits. The headers use original starter copy.
- Salesforce / Components now includes all 17 source entries. Chrome verified the eight connector previews, dash patterns, endpoint attachment for every variant, and opening the endpoint editor. The four source badges use a fixed label.
- Salesforce / Product, Platform, and Industry now include 40, 24, and 32 pinned vector entries in source order. Chrome verified every preview, unique variant identifiers, source-ID search, representative insertion at 100% zoom, and a connector attachment.
- UML 2.5 begins with seven source-ordered entries, from Diagram through the compact Classifier. The Diagram accepts nested nodes and the seven shapes expose their labels through Edit Data. Renderer checks passed for all seven and for multiline template parameters. The earlier UML 2.5 starter entries remain visible while the source audit proceeds.
- UML 2.5 now has its first 12 source entries through the enumeration Classifier. Chrome verified their previews and insertion at 100% zoom, plus edits to an internal connector label, a nested instance label, and an enumeration literal. The internal structure is rendered within a single editable stencil.
- UML 2.5 now covers the first 20 pinned entries, including the two interface connectors before Property, both Property variants, Port, both port-interface connectors, and Component. Chrome verified the eight new entries, representative multiplicity editing, and all four connector attachments. The port stencil includes room for its external label, and interface connector captions use the source defaults.
- UML 2.5 now covers the first 29 pinned entries through Icon. Chrome verified the nine new previews and insertions at 100% zoom and an edit to the packaged element label. The collaboration and package templates expose their built-in labels through Edit Data.
- UML 2.5 now reaches the collapsed State, the 36th source entry. Local renderer checks passed for Region and six State layouts, including edited nested-state text. Browser verification for these seven entries is pending.
- UML 2.5 now reaches Single Execution, the 52nd source entry. Chrome verified previews and insertion at 100% zoom for entries 30–52 and an entry-point label edit. The entry and exit diagrams reserve additional width for the external caption.
- UML 2.5 now reaches Join Node, the 60th source entry. Renderer checks covered these eight new entries, source order, and editing an Object Node annotation. The Join Node reserves space beside the source-width bar for its label.
- UML 2.5 now reaches the filled Output Pin, the 71st source entry. Chrome verified the 11 new previews, insertion of the ten nodes, and attachment and rendering of the Object Flow connector. The annotated Port reserves room for its external text.
- UML 2.5 now reaches Value Specification Action, the 74th pinned entry. Edge verified the order, previews, insertion dimensions, editable labels, and JSON persistence for Behavior Action, Call Operation Action, and Value Specification Action.
- UML 2.5 now reaches the Value specification action with an input pin, the 78th pinned entry. Edge verified the four action variants, their source order and pin geometry, separate annotation edits, and JSON persistence. The three input variants reserve 60 px on the left for the source's external annotation.
- UML 2.5 now reaches Structured Activity Node, the 83rd pinned entry. Edge verified the five templates in order, their preview geometry and insertion dimensions, and edits and JSON persistence for all four labeled entries.
- UML 2.5 now reaches Execution region, the 85th pinned entry. Edge verified both templates in order, all 32 Expansion pin cells, a representative pin attachment, insertion dimensions, label editing, and JSON persistence. The Expansion pin cells are rendered as part of the frame.
- UML 2.5 now reaches Interaction, the 87th pinned entry. Edge verified both new templates in order, all eight execution pins, a representative pin attachment, insertion dimensions, and saved edits to the execution label and Interaction note. Pin cells render as part of the execution node. Interaction exposes the heading and both property labels through Edit Data.
- UML 2.5 now reaches Destruction Occurence Specification, the 90th pinned entry. Edge verified both Lifelines templates and the destruction template in order, their source dimensions, execution bars and destruction marker, and caption edits and JSON persistence. The paired lifelines insert as one stencil with two editable captions.
- UML 2.5 now reaches Lifeline State Invariant, the 93rd pinned entry. Edge verified the second Interaction template, Lifeline Continuation, and Lifeline State Invariant in order, including their previews, insertion dimensions, label edits, and JSON persistence. The lifeline children render together as composite stencils.
- UML 2.5 now reaches Use Case, the 96th pinned entry. Edge verified Interaction Use, the gated Lifeline, and Use Case in order, including their preview geometry, insertion dimensions, label edits, and JSON persistence. The Use Case frame and its internal labels insert as one stencil.
- UML 2.5 now reaches Duration constraint, the 99th pinned entry. Edge verified Observation, Time constraint and Duration constraint in order, with orthogonal routing, the expected endpoint markers, attachment to canvas shapes, caption edits, and JSON persistence.
- UML 2.5 now reaches Extension Point Classifier, the 101st pinned entry. Edge verified both classifier previews, source order, insertion dimensions, extension-point editing and JSON persistence.
- UML 2.5 now reaches Extension, the 104th pinned entry. Edge verified both Actor variants and the Extension note in order, including their preview geometry, insertion dimensions, label editing, and JSON persistence. The stick figure caption renders below the source's 30 × 60 figure.
- UML 2.5 now reaches Information item, the 108th pinned entry. Edge verified Deployment, Deployment Specification, Artifact and Information item in order, including the nested cube and triangle, insertion dimensions, label edits and JSON persistence. Deployment inserts as one stencil with independently editable target and node labels.
- UML 2.5 now reaches the single Dependency connector, the 113th pinned entry. Edge verified Template Binding, Inner class, the package connector, Constraint, and Dependency in order, including marker and dash styles, shape attachment, caption editing and JSON persistence.
- UML 2.5 now reaches Realization, the 115th pinned entry. The branched Dependency inserts a junction and four separately editable edges with movable endpoints. Edge verified order, branch direction, Realization's hollow arrowhead, caption editing and JSON persistence.
- UML 2.5 now reaches Composite Association, the 122nd pinned entry. Edge verified Generalization Set and six association connector variants in order, plus attachment, line weight, endpoint markers, diamond fill, and JSON persistence for both Generalization Set captions.
- UML 2.5 now reaches the triangle Association / Instance Specification, the 124th pinned entry. Edge verified both association previews, source order, the diamond's two editable edges and perimeter attachment, the separate triangle above one straight edge, and JSON persistence after editing an endpoint.
- UML 2.5 now reaches the Required Interface socket, the 129th pinned entry. Edge verified Redefine, Qualifier, Connector, Provided Interface and Required Interface in order, including attachment, interface markers, Qualifier dimensions and JSON persistence for the Redefine and Connector captions.
- UML 2.5 now reaches Control Flow, the 137th pinned entry. Edge verified the eight entries from Structural Feature through Control Flow in order, including Usage and Collaboration insertion, the collaboration ellipse dash pattern, connector attachment, caption edits, and JSON persistence.
- UML 2.5 now reaches the outgoing Activity template, the 141st pinned entry. Edge verified the two-action template, Object Node flow, and incoming and outgoing Activity templates in order, including previews, edge direction, connector movement with an action, editable labels, and JSON persistence.
- UML 2.5 now reaches Message, create, the 147th pinned entry. Edge verified the electronic Activity connector, paired flows, and all four message connectors in order, including attachment, endpoint markers, dash styles, caption edits, and JSON persistence. The paired flows insert as two independently editable edges.
- UML 2.5 now reaches Message found, the 149th pinned entry. Edge verified both message-dot entries in order, the arrow direction, attachment at the perimeter of each four-pixel dot, connector movement with a dot, and JSON persistence. The editor uses a 12-pixel selection box around each dot.
- UML 2.5 now displays 155 pinned entries through Deploy. Edge verified that each entry has an SVG preview and checked insertion, direction and persistence for the last six entries. The framed Lifeline inserts as one stencil with an editable caption and fixed internal geometry. Removed the original generic palette entries.
- Audited the first six UML 2.5 entries. Corrected the Diagram tab shape, separated the Constraint note from the identically named connector, restored the Classifier's missing continuation row and editable compartment headings, and enabled multiline input for both signatures. Edge verified unique keys across the 155-entry palette, source insertion dimensions for the opening six, and JSON persistence for signature and classifier edits.
- Audited UML 2.5 entries 7–12 through the enumeration Classifier. Corrected the structure dividers and enumeration keyword, and made both structure headings editable. Edge verified source dimensions, representative geometry, editable headings on older document data, and JSON persistence.
- Audited UML 2.5 entries 13–17 through Port. Interface Generalization and Required Interface now place editable captions at the source end. Edge verified order, markers, shape dimensions, connector attachment, and JSON persistence. Port reserves width for its external label.
- Audited UML 2.5 entries 18–20. The two Port interfaces now insert a square, an independently movable ball or socket and a connected stem. Component now includes both dividers and editable compartment headings. Edge verified order, previews, the port graphs, endpoint geometry, title edits and JSON persistence. The small interface endpoints use 12-pixel selection boxes.
- Audited UML 2.5 entries 21–26 through Stereotype. Corrected the collaboration heading and elliptical connector perimeter, restored the Stereotype note fold, enabled source container drops for both shapes, and made the Package text multiline. Edge verified order, dimensions, preview geometry, a representative ellipse attachment, and JSON persistence for multiline edits.
- Audited UML 2.5 entries 27–30 through Region. Corrected stereotype delimiters and row positions, added connector attachment at the two stereo­typed class rows, and used the Icon ellipse perimeter. Edge verified order, insertion dimensions, representative attachments, the Region divider, and persistence of a Region label edit.
- Audited UML 2.5 entries 31–36 through the collapsed State. Corrected the composite State's divider, caption alignment and stereotype delimiters, and added the collapsed State's eight connection points. Edge verified order, dimensions, previews, a corner attachment and JSON persistence for nested-state and transition label edits.
- Audited UML 2.5 entries 37–38. Matched the pinned rounded state body, 20-pixel entry and exit circles, exit cross, and eight connection points while retaining room for the external label. Also corrected the preceding collapsed State glyph using the pinned renderer. Edge verified all three previews and both point templates' insertion, attachment and label persistence.
- Audited UML 2.5 entries 39–48 through Join/Fork Node. Matched the final-state inset and the two cross geometries to the pinned renderer, and added perimeter attachment for circular nodes and the choice diamond. Edge verified order, insertion dimensions, representative anchors, and Deep History caption persistence.
- Audited UML 2.5 entries 49–52. Matched the Trigger's mirrored notch to the pinned ribbon renderer, corrected the Single Execution caption, and enabled caption wrapping for the action and signal templates. Edge verified order, previews, insertion dimensions, label edits, and JSON persistence for all four.
- Audited UML 2.5 entries 53–59 through Behavior. Corrected the Activity Partition caption and Behavior note alignment and restricted Object Node and Activity Parameter Node connector anchors to their body. Edge verified order, previews, insertion dimensions, body attachment and annotation persistence.
- Audited UML 2.5 entries 60–64. Added connector attachment to the Join Node bar and the partition grid's row midpoints, exposed the four grid cells for editing, and matched the Constraint note caption. Edge verified order, previews, dimensions, representative anchors and grid cell persistence.
- Audited UML 2.5 entries 65–71. Object Flow now inserts a movable central square and two editable directed connectors, while existing single-relation Object Flow edges still render. The pin variants use their pinned left and right attachment points, and annotated Port connectors attach to its square. Edge verified order, previews, topology, movement, anchors and JSON persistence.
- Audited UML 2.5 entries 72–78. Added the pinned Behavior Action side and corner anchors and the mirrored Action pin and body anchors. Edge verified order, preview geometry, insertion dimensions, attachment to each action pin and JSON persistence for an edited input label. Input stencils reserve space for their external captions.
- Audited UML 2.5 entries 79–83. Corrected the Time Event Trigger to use the pinned two-triangle path, added all nine Action with Parameters attachment points and enabled its caption wrapping. Edge checked palette order, previews, insertion dimensions, both parameter pin attachments, label edits and JSON persistence.
- Audited UML 2.5 entries 84–86. Expansion and Execution node now keep source-sized 20 × 20 pins and edge-relative offsets when resized, with connector anchors derived from the same geometry. Edge verified both pin counts, resized pin geometry and attachments, plus Execution region marker editing and JSON persistence.
- Audited UML 2.5 entries 87–90. Interaction preserves its heading tab and property geometry on resize. The two Lifelines templates insert independent participants, with execution bars attached to their corresponding participants, and Destruction Occurence Specification inserts a participant with an attached marker. Edge verified previews, topology, attachment, editing, resize and JSON persistence. Previously saved composite instances remain supported.
- Audited UML 2.5 entries 91–93. Interaction preserves its tab, divider and caption offsets on frame resize. Lifeline Continuation now inserts three independently editable nodes, and the two State Invariant labels move with their lifeline. Edge verified order, previews, resize behavior, child relationships, editing and JSON persistence. Existing composite instances remain supported.
- Audited UML 2.5 entries 94–96. Interaction Use and Use Case preserve their tab or nested frame geometry during outer resize. The gated Lifeline keeps its two gate offsets and fixed-height header on resize, and connections follow the resized lifeline. Edge verified order, previews, resize geometry, attachment, label edits and JSON persistence.
- Audited UML 2.5 entries 97–99. Matched the connector stroke weight and the Duration constraint's unequal open arrow sizes. Edge verified order, previews, orthogonal routing, both markers, attachment, caption editing and JSON persistence.
- Audited UML 2.5 entries 100–101. Both extension-point classifiers preserve their compartment offsets on resize, and the rectangular classifier's icon stays 20 × 16 and follows the right edge. Edge verified order, previews, insertion, resizing, ellipse attachment, label edits and JSON persistence.
- Audited UML 2.5 entries 102–104. Added the eight pinned Actor attachment points and kept the Extension note fold at its source size during resize. Edge verified order, previews, insertion, an Actor arm attachment, resized fold geometry, label edits and JSON persistence.
- Audited UML 2.5 entries 105–108. Deployment retains its 10-pixel cube depth and source-sized nested node on resize. The Information item triangle keeps its dimensions and follows the right edge. Edge verified order, previews, insertion, resize geometry, caption editing and JSON persistence.
- Audited UML 2.5 entries 109–113. Restored the default one-pixel connector stroke and the package connector's eight-pixel open arrow. Edge verified order, markers, line weights, dash patterns, attachment, caption edits, and JSON persistence.
- Audited UML 2.5 entries 114–115. Branched Dependency now places its two editable captions above the upper branch and below the lower branch. Edge verified those offsets, branch direction, the Realization arrowhead, and JSON persistence after a caption edit.
- Audited UML 2.5 entries 116–122. Matched the navigability arrow size and centered non-navigability cross to the pinned markers. Edge verified order, line weights, filled and hollow diamonds, attachment, and JSON persistence for both Generalization Set captions.
- Audited UML 2.5 entries 123–125. Both association previews now use the pinned coordinates, and Redefine captions render without a background outline. Edge verified association topology, perimeter attachment, endpoint reassignment, Redefine caption movement and JSON persistence for an edited modifier.
- Audited UML 2.5 entries 126–129. Qualifier wraps edited text, Connector captions have no outline, and Required Interface uses the pinned four-pixel quadratic socket geometry. Edge checked insertion, markers, connector attachment and saved caption edits.
- Audited UML 2.5 entries 130–137. Matched the Usage socket preview, added ellipse perimeter attachment to Collaboration, and removed outlines from the pinned connector captions. Edge verified order, previews, shape insertion, attachment, caption editing and JSON persistence.
- Audited UML 2.5 entries 138–141. The Action pair uses the pinned preview envelope, and its action rectangles retain source corner geometry on resize. Edge verified order, previews, direction, attachment after moving an action, caption editing, and JSON persistence.
- Audited UML 2.5 entries 142–147. The paired Activity preview now uses the same open arrow renderer as the canvas. Edge verified pinned electronic-flow coordinates, connector movement, message markers and dash styles, caption editing and JSON persistence.
- Audited UML 2.5 entries 148–155. The framed Lifeline retains its internal geometry when resized. Edge verified the final eight entries, both message-dot connections, framed execution resize, label editing and JSON persistence. The pinned sidebar and local palette each count 155 entries, and all local entries have unique keys and SVG previews.
- Legacy UML Frame now has a direct heading handle with pointer drag and keyboard adjustment. Edge verified drag, cancel rollback, keyboard resizing, unchanged outer bounds and JSON persistence.
- Legacy UML sequence messages between lifelines and their activation bars now store the clicked message height, clamp to shared terminal ranges, and route loops between distinct terminals on one lifeline. Edge verified left-to-right and right-to-left routes, shared and disjoint ranges, loop geometry and JSON persistence.
- Legacy UML now supports direct self-messages and setting or clearing message height in the connector dialog. Edge verified self-loop creation, height editing, coexistence with the earlier activation-bar routes and JSON persistence.
- Legacy UML sequence messages now support editable waypoint coordinates in the connector dialog. Edge verified input validation, endpoint reassignment, preservation of manual paths and JSON persistence, and a matching offset for copied messages and waypoints.
- The legacy inventory and insertion audit passed for all 65 entries. Direct on-canvas waypoint and pinned endpoint controls remain to be checked against the pinned sequence editor.

PR #188 audited the Basic palette name, order and dimensions against 30 entries decoded from pinned stencils.min.js plus four supplemental partial rectangles. Chrome verified all 34 previews and insertions. Production served the exact tested script at 23349f6. PR #189 restored the source points for 30 Basic XML stencils and readable black labels on default white fills. Chrome checked all 30 nearest anchors and text defaults, plus a representative canvas edit and connector movement. Production served the exact tested script at 489062b. PR #190 confirmed the order and dimensions of all 34 Arrows XML stencils, aligned insertion colors, and restored 72 source attachment points. Chrome verified all previews and insertions and representative connector movement. Production served the exact tested script at e8c45f3. PR #191 confirmed the Flowchart inventory order for all 36 entries, aligned insertion colors and labels, and restored 255 source attachment points. Chrome verified previews, insertions and representative movement. Production served the exact tested script at cad8f95. PR #192 matched all 37 Computer files against the pinned directory, preserved their original PNG encoding and enabled visible captions. Chrome verified all assets and representative insertion, caption editing and connector movement. Production served the exact tested script at 4a82f6c. PR #193 matched all 12 Finance files against the pinned source directory and preserved their exact PNG bytes and aspect ratios. Chrome verified every insertion plus caption editing and attached movement. Production served the exact tested script at 6e596a6. PR #194 matched all 17 Various files against the pinned general clipart directory and preserved their exact PNG bytes and aspect ratios. Chrome verified every insertion plus caption editing and attached movement. Production served the exact tested script at dc2e756. Continue at Clipart / Networking. Various resize gestures and exact palette metadata remain unverified. Finance resize gestures and exact palette metadata remain unverified. Exact upstream Computer sidebar metadata and resize gestures remain unverified. Exact Flowchart path comparison remains open. Exact rendered path comparison and fallback perimeter behavior remain open. Persistent port selection and supplemental partial rectangle routing remain open.

PR #195 released the 28 pinned Networking clipart PNGs with exact bytes, editable captions and original aspect ratios. Chrome verified all insertions and representative connector movement. The live workspace served the exact script at 412fd85. Continue the palette audit at Clipart / People.
PR #196 released the Diagram Studio overview, hash routing and editable request-path and review-workflow presets. Chrome verified same-tab routing, retained state, viewport lock, both presets and browser Back. Production served the tested overview assets at 867d403.

PR #197 matched all 62 People images to the pinned upstream directory and preserved their exact PNG bytes and original aspect ratios. Chrome verified all previews and insertions, a caption edit, and attached connector movement. Production served the exact tested script at a0a65f4. Continue at Clipart / Telecommunication. People resize gestures and exact upstream sidebar metadata remain unverified.
PR #198 matched all eight Telecommunication clipart files and verified preview and insertion, byte preservation, aspect ratios, a caption edit and connector movement. Production served the exact tested script at acc9f6d. Continue with the next existing palette in the catalog.
PR #199 compared 69 Active Directory entries with the pinned sidebar for filenames, order, dimensions and authored connector points. Chrome verified all previews and insertions plus a caption edit and connector movement. Production served the exact tested script at c08001c. Continue at Android. SVG canvas embedding still uses the existing rasterization path.
PR #200 restored the pinned Phone2 and Tab2 artwork, orientations and insertion defaults for all four Android devices. Chrome verified four previews and insertions. Production served the exact tested script at dbfb6cc. Continue with Android Action Bar variants. Verify resize gestures and connector movement for the four devices.
PR #201 restored the pinned chevron, overflow squares, and glyph colors for all four Android Action Bars. Chrome verified previews and canvas defaults. Production served the exact tested script at c78efaf. Continue with Android button states. Action Bar label edits and connector movement remain unverified.
PR #204 matched the ten pinned Android button variants for dimensions, label size, rounded outline, colors and stroke widths. Chrome verified their palette order, previews and insertion defaults. Production served the exact tested editor at 8c8b1f5. Continue with Checkboxes and Radiobuttons. The pinned composites measure 165 by 50, while the current insertions measure 200 by 112. Button label editing, resize and connector movement remain unverified.
PR #205 restored the pinned Android Checkboxes and Radiobuttons dimensions, glyphs and label spacing. Chrome verified both previews and insertions, label edits, independent checkbox toggling and exclusive radio selection. Production served the exact tested editor at 82bdd45. Continue with the six Contact Badge entries. Resize and connector gestures remain unverified for these two selection composites.
PR #206 restored the pinned Android Contact Badge artwork and verified the six source-ordered previews and 40 or 60 px insertions in Chrome. The pinned sidebar references Focused artwork for all six entries. Production served the exact tested editor at bb79e13. Badge resize and connector gestures remain unverified. Continue with Contextual Action Bars.
PR #207 restored four pinned Contextual Action Bar vectors and repaired the palette startup regression from the obsolete badge preview reference. Chrome verified source artwork, dimensions and label edits for the four variants. Production served the exact tested editor at 4717028. Continue with Contextual Split Action Bars. Resize and connector movement for the contextual bars remain unverified.
PR #208 restored the four pinned Contextual Split Action Bar variants. Chrome verified startup, all four previews and insertions, and editing both captions in every variant. Production served the exact tested editor at b66445f. Resize and connector movement remain unverified. Continue with the next Android entries in pinned sidebar order.
PR #209 restored the pinned Android Indeterminate Progress Bar, Indeterminate Spinner and Keyboard artwork. Chrome verified editor startup, all three previews and source-sized canvas insertions. Production served the exact tested editor at 4f7395e. Spinner gradient color customization, keyboard text customization, resize and connector movement remain unverified. Continue with Menu Bar.
PR #210 restored the two pinned 185 by 50 Android Menu Bar variants and their 8 px labels. Chrome verified previews, source defaults and editing a menu row in each variant. Production served the exact tested editor at b3854bd. Resize and connector movement remain unverified. Continue with the next Android entries in pinned sidebar order.
PR #211 verified all ten Android Navigation Bar vectors against the pinned compiled stencil bundle, corrected preview proportions and placed editable captions beneath the bars. Chrome verified startup, all ten ordered previews and insertions and a caption edit. Production served the exact tested editor at 2830643. Resize and connector movement remain unverified. Continue with Android Progress Bars.
PR #212 restored pinned source dimensions and paint for the Android Progress Bar and Disabled, Focused and Pressed Scrubbers. Chrome verified startup, previews, insertions and edits through the progress dialog for all four. Production served the exact tested editor at dda948f. Resize and connector movement remain unverified. Continue with Android Quickscroll.
PR #213 restored pinned Android Quickscroll tracks, thumb geometry, wide callout and 6 by 320 narrow dimensions. Chrome verified both previews, source-sized insertions and edited end positions. Production served the exact tested editor at 1e2bfe4. Resize and connector movement remain unverified. Continue with Quick Contact.
PR #214 restored the pinned 150 by 165 Android Quick Contact stencil and its three captions. Chrome verified startup, preview, insertion and editing all three captions. Production served the exact tested editor at fb6b56c. Resize and connector movement remain unverified. Continue with Scrollable Tab.
PR #215 restored the pinned Android Scrollable Tab and Scrollbars. Chrome verified startup, both previews and source-sized insertions, the scrollbar geometry, and editing all three tab captions. Production served the exact tested editor at cd4c94c. Resize and connector movement remain unverified. Continue with Android Section Headers.
PR #216 matched all twelve Android Section Header states at 168.8 by 16.88 with 10 px left-aligned captions. Chrome verified startup, ordered previews and insertions and a caption edit. Production served the exact tested editor at 4f4ce9e. Resize and connector movement remain unverified. Continue with Spinner states.
PR #217 restored source sizes, underline and triangle geometry, and parent and child colors of all six Android Spinner states. Chrome verified startup, previews and insertions and a caption edit. Standalone labels follow the editor theme. Production served the exact tested editor at 2542f27. Resize and connector movement remain unverified. Continue with Split Action Bars.
PR #218 restored the pinned chevron, overflow squares and captions of all four Split Action Bars. Chrome verified preview and insertion for all four plus both caption edits in each. Production served the exact tested editor at 78d86b7. Resize and connector movement remain unverified. Continue with Android status bars.
PR #219 restored both pinned Android Status Bars with source dimensions, wireless, signal and battery icons, and editable 12:00 clocks. Chrome verified both previews and insertions and changed both clocks. Production served the exact tested editor at 1761f87. Resize and connector movement remain unverified. Continue with the four Switch entries.
PR #220 restored the four pinned Android Switch variants, including the 80 by 20 size, fixed ON and OFF labels, thumb outlines and source background colors. Chrome verified all four previews and insertions. Production served the exact tested editor at 9dfea3b. Resize and connector movement remain unverified. Continue with Tab Bars.
PR #221 restored all four pinned Android Tab Bars and their captions. Distinct Filled and Underlined names disambiguate each pair. Chrome verified all previews, 185 by 30 insertions and edits to every caption. Production served the exact tested editor at 33a9950. Resize and connector movement remain unverified. Continue with Android Textfields.
PR #222 restored the three Android Textfields and Text Insertion Point using the pinned vector geometry. Chrome verified all previews and insertions and edited all three field labels. Production served the exact tested editor at 6c67a79. Resize and connector movement remain unverified. Continue with Text Selection Handles.
PR #223 restored pinned Android Text Selection Handles at 168.8 by 42.2 with fixed 15 px handles and source opacity. Chrome verified preview, insertion and Arrange resizing. Production served the exact tested editor at c3ac570. Connector movement remains unverified. Continue with the Android Time Pickers.
PR #224 restored the pinned bright and dark Android Time Pickers with fixed source dial captions at 150 by 230. Chrome verified both previews and insertions. Production served the exact tested editor at 52e8d56. Resize and connector movement remain unverified. Continue with the Android color swatches.
PR #225 matched all ten pinned Android color swatches, including full-bounds borderless 50 by 50 geometry and captions below each square. Chrome verified all previews and insertions, order, colors and a caption edit. Production served the exact tested editor at ad112ee. Resize and connector movement remain unverified. Continue with the next library in catalog order.
PR #226 restored the pinned Atlassian Issue dimensions, type and priority glyphs and status treatment. Chrome verified preview, insertion and editing ID, type, priority and status. Production served the exact tested editor at bf37818. Full glyph variant, resize and connector movement checks remain open. Continue with the seventeen legacy Atlassian logos.
PR #227 bundled all seventeen original pinned legacy Atlassian SVGs. Chrome verified each preview and canvas insertion at sidebar dimensions, save validation with the SVGs retained, and a caption edit. Production served the exact tested editor and artwork at f54ba5e. Resize and connector movement remain unverified. Continue with Atlassian annotations, starting with Avatar.
PR #228 matched the eleven pinned Atlassian Avatar entries, restored dimensions and physical status badge geometry, and verified all previews and insertions and an initials edit in Chrome. Production served the exact tested editor at 2e1cdb9. Resize and connector movement remain unverified. Continue with Avatar multi select and Avatar single select.
PR #229 restored the pinned Atlassian Multi-select with avatars and Avatar single select composites. Chrome verified both previews, source dimensions, caption controls and edits. Production served the exact tested editor at 980eebe. Resize and connector movement remain unverified. Return to the earlier Atlassian annotation families in source order, starting with the entries after Container Avatar.
PR #230 matched Dot, Bold and Subtle Badge to their pinned dimensions and outlines. Chrome verified all previews and insertions and a caption edit. Production served the exact tested editor at e10401f. Resize and connector movement remain unverified. Continue with warning and error Banners.
PR #231 restored both Atlassian Banners using the pinned Azure Alert glyph, authored icon placement, and default warning emphasis. Chrome verified both previews, insertions and caption edits. Production served the exact tested editor at 8f2998a. Resize and connector movement remain unverified. Continue with Breadcrumb.
PR #232 matched the pinned 360 by 25 Atlassian Breadcrumb and its authored text. Chrome verified the full single-line preview, source-sized insertion and a caption edit. Production served the exact tested editor at 4435d67. Resize and connector movement remain unverified. Continue with the Atlassian Button composites.
PR #233 restored the pinned circular checkbox and close glyphs of the first six Atlassian Button composites and corrected their preview proportions. Chrome verified source order, insertions and caption edits on all six. Production served the exact tested editor at 3bb97dd. Resize and connector movement remain unverified. Continue with the standalone Primary, Standard and Link buttons.
PR #234 matched standalone Atlassian Primary, Standard and Link buttons to pinned 86 by 33 geometry and caption styling. Chrome verified all previews, insertions and caption edits. Production served the exact tested editor at f93d3cf. Resize and connector movement remain unverified. Continue with Dropdown, Label only, Icon and label, Icon only, Subtle, Disabled and Compact buttons.
PR #235 restored the pinned Intune Subscription Portal glyph in Atlassian Icon and label, Icon only, and Subtle. Chrome verified the seven existing variants from Dropdown through Compact, plus six caption edits. Production served the exact tested editor at a77e9c0. Resize and connector movement remain unverified. The encoded Split, Grouped and Grouped Responsive entries are missing and should be restored next.
PR #236 restored the four pinned Atlassian Split, Grouped (320 px), Grouped (556 px) and Grouped Responsive composites. Chrome verified previews, insertion order and dimensions and edits to single-line and multiline captions. Production served the exact tested editor at 43c19e7. Resize and connector movement remain unverified. Continue with Checkbox (off) and Checkbox group.
PR #237 restored the pinned Atlassian standalone Checkbox and Checkbox group. Chrome verified previews, source-sized insertions, and editing the group caption and selection states. Production served the exact tested editor at 09dfd6e. Resize and connector movement remain unverified. Continue with dropdown button variants.
PR #238 restored three pinned Atlassian dropdown composites in source order after Checkbox group. Chrome verified all previews, source dimensions, avatar glyphs, and caption edits. Production served the exact tested editor at c44ae03. Resize and connector movement remain unverified. Continue with Flag message variants.
PR #239 restored the three pinned Atlassian Flag Message composites. Chrome verified source order, all previews and insertions, success and warning artwork, and a caption edit on each. Production served the exact tested editor at fe6712d. Resize and connector movement remain unverified. Continue with the next source entry after the Connected Flag.
PR #240 restored the pinned Atlassian HipChat and Watchers Inline Dialogs. Chrome verified previews, source sizes, source icons, caption edits and the HipChat checkbox toggle. Production served the exact tested editor at 8ef7dd3. Resize and connector movement remain unverified. Continue with Inline Edit.

PR #241 restored both pinned Atlassian Inline Edit variants. Chrome verified previews, source dimensions and caption editing. Production served the exact tested editor at f6185ba using a fresh verification URL. Next is Inline Message. Resize and connector movement remain unverified.
The standard production editor URL initially returned the prior script (c36529e69823), even though a fresh verification URL returned 066f2b694d6f. Recheck the normal URL after cache expiration.

PR #242 restored the pinned Atlassian Inline Message and corrected the subtitle variant. Chrome verified order, previews with source caption styling, insertion dimensions, the Azure alert SVG, caption editing and checkbox editing. Production served the exact tested editor at 4ed7806 from its standard URL (45b799d7f5fd). Resize and connector movement remain unverified. Continue at Lozenge. All 12 primitive records match the source catalog's dimensions, labels and recorded colors. Check rendering and the two tooltip composites next.

PR #243 aligned 12 Atlassian Lozenge primitives and two Lozenge tooltips with the pinned catalog. Chrome verified all previews and insertion dimensions, primitive line widths and typography, and both tooltip caption edits. Production served the tested editor at cb3fb4c from its standard URL (b437c46495df). Resize and connector movement remain unverified. Next is the six Modal dialog variants.

PR #244 restored six Modal Dialog variants from pinned draw.io v31.4.2. Chrome verified previews, source insertion sizes, checkbox defaults and caption edits. Production served the exact tested editor at e02a395 (d7c08aa953ec). Resize and connector movement remain unverified. Next is Multi-select: the seven-cell time-zone variant is missing, while the 17-cell avatar variant already exists and needs verification. The time-zone entry declares 270x390, and its panel at y=60 extends to y=450.

PR #245 restored the time-zone Multi-select and corrected both selected-avatar offsets. Chrome verified previews, insertion bounds and caption edits in both variants. The time-zone stencil uses 270x450 to enclose the source panel at y=60. Production served the exact tested editor at 26ec991 (2da1ce8011a5). Resize and connector movement remain unverified. Next is the five-cell Atlassian Error message with the Atlassian close icon.

PR #246 restored the pinned five-cell Atlassian Error Message. Chrome verified preview and close artwork, palette placement, source insertion size, and caption editing. Production served the tested editor at 07e366b (944bf6b52201). Resize and connector movement remain unverified. Next is the six-cell Progress tracker (470x30).

PR #247 restored the six-cell Atlassian Progress Tracker (470x30). Chrome verified palette order, the SVG preview, insertion dimensions and caption editing. Production served the tested editor at 0739378 (9b8ae22fe285). Resize and connector movement remain unverified. Next is the missing six-cell Radio button group (150x173).

PR #248 restored the pinned Atlassian Radio Button Group. Chrome verified its 150x173 insertion, source-style default ring, exclusive selection and caption editing. Production served exact tested editor ea530c472977 at 4b87943. Resize and connector movement remain unverified. Continue with the four Single select templates in catalog order.

PR #249 restored Sprint, grouped Issue, and Epic Link Single Select and reconciled the existing Avatar Single Select with pinned draw.io. Chrome verified four previews, insertion sizes and caption edits. Production served the exact tested editor at ed6e8c6 (7a8325032164). Resize, checkbox toggling, connector movement and pixel-level rich-label placement remain unverified. Next are three Atlassian Table variants at 400x230, 620x230 and 630x230.

PR #250 restored the three pinned Atlassian Table variants. Chrome verified previews, insertion bounds and caption edits. Used the full source cell bounds (430x230, 620x238 and 640x230) because cells extend past the thumbnail declarations. Production served exact tested editor 83b8e912f773 at f9d229e. Resize, connector movement and pixel-level fidelity remain unverified. Next is Table with action.

PR #251 restored Atlassian Table with Action from the six pinned source cells. Chrome verified catalog order, preview captions and divider strokes, 350x30 bounds and editing. Production served exact tested editor 92c8a174248c at 81f605d. Resize and connector movement remain unverified. Next audit Tag, Tag link, and both Removable tags. Source specifies 10% corner rounding and 2 px remove strokes.

PR #252 aligned all four pinned Atlassian Tag templates. Chrome verified preview radii, remove strokes, insertion sizes, primitive typography and removable caption edits. Production served exact tested editor a88fac22bcb7 at c837f57. Resize and connector movement remain unverified. Next is Text field and Password field.

PR #253 aligned the first nine Atlassian field variants through Text field with placeholder text. Chrome verified sizes, 2 px borders, required markers and editable values, including initially empty fields. Production served exact tested editor 2568e8e48d7c at 4ebe6c7. Resize and connector movement remain unverified. Next audit both Text field with tooltip variants (480x80 and 500x60).

PR #254 corrected Selected Help and restored Hover Icon Help from the pinned Atlassian palette. Chrome verified rich preview captions, info icon, input strokes, insertion sizes and caption editing. Production served exact tested editor 54642307637a at 267ca2b. Resize and connection movement remain unverified. Next are the pinned toggle variants.

PR #255 restored all six pinned Atlassian toggle variants. Chrome verified source insertion sizes, preview artwork, captions and checkbox editing in Bold toggle with tooltip. Production served the exact tested editor e78b830f77b1 at 3e3d79b. Switch artwork represents the pinned states. Resize and connector movement remain unverified. Next are Comment, Linear discussion, Nested discussion and the second Comment.

PR #256 restored both Atlassian Comment stencils, Linear Discussion and Nested Discussion. Chrome verified previews, source insertion bounds and caption edits. Production served exact tested editor 8d0951712896 at cd0c220. Pixel-level rich text, resize and connector movement remain unverified. Next are Date picker and The Title (both 240x58), then the expanded Date picker (320x415).

PR #257 restored the three pinned date-picker stencils and calendar glyph. Chrome verified previews, insertion dimensions, caption editing and diagram validation after expanded-calendar edits. Production served exact tested editor efc4f0b2f471 at b2a12f8. The sketch variant uses a local font fallback when Architects Daughter is unavailable and its sketch stroke is unverified. Continue with Text field variant 5 and remaining field states.

PR #258 aligned five remaining Atlassian field states. Chrome verified preview strokes, the required marker, source warning artwork, insertion dimensions and editable values. Used 300x65 for the first error field to enclose its source cells. Production served exact tested editor 27efdbe34467 at 486db63. Resize and connector movement remain unverified. Reconcile the remaining Atlassian palette inventory and catalog order next.

PR #259 restored the missing 16-cell Disabled text field form and moved Tooltip to the source position before Comment. Stub execution of pinned Sidebar-Atlassian.js counted 137 entries including Issue and 17 logos. Local count now matches. Chrome verified the restored form preview, 370x543 bounds and radio selection. Production served exact tested editor 87eb1af8cf32 at f8b0fc6. Full position-by-position and pixel-level audits remain open.

At f8b0fc6, a position-by-position comparison of all 137 Atlassian entries against pinned Sidebar-Atlassian.js confirmed every catalog title in source order. Dimension metadata matched at 132 positions. The five documented full-cell bounds differ from thumbnail declarations: Multi-select 270x450 vs 270x390, Repositories 430x230 vs 400x230, Pull requests 620x238 vs 620x230, Branches 640x230 vs 630x230, and the first Error message field 300x65 vs 290x58. Pixel-level rendering and variants with identical names and dimensions still require verification. Continue the inventory audit at Atlassian / Apps.

Atlassian / Apps source audit at f8b0fc6. The split palette is absent from legacy v31.4.2. Pin its introduction at draw.io 037c96de0fb6e654acfe1af3e6336dfa26233190 (31.4.4 release), Sidebar-Atlassian2.js, atlassian2.xml and mxAtlassian2.js. All 45 Apps match names, order and sizes. All 44 XML glyphs match local path command data and native dimensions. Sourcetree is the remaining image entry and points to the named legacy SVG. Compare the Apps wrapper tile geometry and final rendering against mxAtlassian2.js, and verify Sourcetree bytes. Use this split-palette pin for Work Types and Logos too.

PR #260 corrected Apps wrapper geometry against pinned mxAtlassian2.js: rounded pointy-top agent tiles, authored Rovo glyph bounds and inset Data Center borders. Chrome verified all 44 vector previews, both hex outlines and current insertion aspect ratios. Sourcetree SVG hash matches the split pin exactly. Production served exact editor c3a5e2b776a8 at f799b4d. Chrome also exposed that Apps vector insertions are scaled to 120 px on the longest side; align insertion with source dimensions next and verify the Sourcetree image insertion.

PR #261 restored source insertion dimensions for all 45 Atlassian Apps, including the Sourcetree SVG (38.6x48). Chrome verified every insertion and locked aspect ratio, including the fetched Sourcetree image. Production served exact tested editor 2fed89b9e8a4 at cbddc66. Resize and connector movement remain open. Next is Atlassian / Work Types at the 31.4.4 split-palette pin.

PR #262 verified the pinned order, dimensions, colors and vector paths for all 23 Atlassian Work Types. Corrected insertions from 120x120 to the source 48x48. Chrome verified every preview, insertion and aspect lock. Production served exact tested editor 1cd24d46b903 at 8232e69. Resize and attached connector movement remain open. Continue at Atlassian / Logos using the same split-palette pin.

PR #263 aligned the 42 Atlassian Logos insertion dimensions with the pinned catalog. Verified source order, dimensions and primary lockup offsets. Chrome verified each preview, insertion size and aspect lock. Production served exact tested editor 946a45857398 at 2595e42. Wordmark contour parity, resize and attached connector movement remain open.

At 2595e42, compared 84 unique icon, wordmark and brand contours referenced by the 42 Atlassian Logos against pinned atlassian2.xml. All native bounds and path commands match. Chrome exercised the Admin Logo corner resize through the pointer handlers, verified preserved aspect ratio and confirmed the attached connector changed path and retained its source node. This is representative gesture coverage. Next in NEWPROMPT.MD is SAP / Annotations and Interfaces.

PR #264 added eight source-derived SAP Annotations and Interfaces stencils from v31.4.2 Sidebar-SAP.js. Chrome verified previews, insertion dimensions and editable captions. Production served exact tested editor 9eadea69138c at e3b6c48. Protocol linework is currently part of the composite SVG; independent endpoint editing and pixel-level parity are open. Next is SAP / Connectors.

PR #265 restored all 87 pinned SAP connector variants as attachable edges. Chrome verified every preview, attachment and visual style, saved diagram validation, and a representative connector update after moving its target. Production served exact tested editor e4e9e385a0a9 at 57bfa78. Upstream perimeter spacing, exact elbow control points and pixel-level markers remain open. Next is SAP / Foundational.

PR #266 restored all 47 SAP Foundational entries, including three pairs with identical labels and different artwork. Pinned sidebar execution matched order and SVG IDs. Chrome verified all 47 preview wrappers, SVG fetches and insertions at 50x50, plus representative caption rendering. Source anchor coordinates are registered; pointer resize, attachment and pixel-level parity remain unverified. Production served exact tested editor 4b17c75a38d0 at b2e24f9. Next is SAP / Integration Suite.

PR #267 populated all 15 SAP Integration Suite stencils in pinned source order, preserving the source labels and SVG identifiers. Reused the Foundational SVG wrapper and attachment points. Chrome verified every preview and successful SVG insertion at 50x50 with aspect lock. Production served exact tested editor 14e22af88050 at b50a89b. Resize and connector gestures remain unverified for this family. Next is SAP / App Dev Automation.

PR #268 populated all 17 pinned SAP App Dev Automation entries. Chrome verified all previews and 50x50 SVG insertions with aspect lock. Production served exact tested editor 2e10c98dfb9b at db7edc6. Resize and connection gestures remain unverified. Next is SAP / Data Analytics.

PR #269 added all eight pinned SAP Data Analytics entries in source order. Chrome verified previews, original SVG fetches and 50x50 insertions with aspect lock. Production served exact tested editor 44940b0ed537 at 8004b88. Resize and connector gestures remain unverified. Next is SAP / AI.

PR #270 added all 12 SAP AI stencils from the pinned palette. Chrome verified all previews, SVG fetches and insertions at 50x50 with aspect lock. Production served exact editor c97c721978ab at ac7e259. Resize and connector gestures remain unverified. Next is SAP / BTP SaaS.

PR #271 restored all five SAP BTP SaaS entries in pinned order. Chrome verified every preview and original SVG insertion at 50x50 with aspect lock. Production served exact tested editor 3258065ea37e at c0f8b6c. Resize and connector gestures remain unverified. Next is SAP / Generic Icons.

PR #272 added all 126 SAP Generic Icons with the exact original embedded SVG bytes and source dimensions. Chrome verified every preview, decoded SVG, insertion and aspect lock, and validated a diagram with all 126 nodes. Diagram validation accepts the SVG only when its bytes match the registered asset for that kind. Production served exact editor f174e71ddb25 and SVG bundle ee47ae98fe97 at 82b37ad. Resize, captions and connector gestures remain unverified. Next is SAP / Essentials.

PR #273 restored the first six pinned SAP Essentials templates. Chrome verified previews, source insertion sizes, composite caption edits and diagram validation. Production served exact tested editor 6c7fd84fa7b8 at 4f3180e. Next starts with User and Client, then Legend, the two Diagram Title entries, Cloud Connector, Legend Short, SAML/OIDC, 3rd Party IdP and Protocols, HTTPS Protocol and the unnamed source entry. Connector/child editing and pixel-level fidelity remain open.

PR #274 restored User and Client with two independently editable source SVG nodes and two native attached arrows. A movable invisible Waypoint represents the free terminal. Chrome verified topology, previews, connector movement and file validation. Production served exact editor db02e9b05028 at 74f3a08. Exact caption typography and source/target spacing remain open. Continue at SAP Essentials Legend.

PR #275 restored SAP Essentials Legend and the 120x30 Diagram Title in catalog order. Chrome verified both previews, insertion sizes, the three Legend arrow markers and caption editing. Production served exact tested editor c37337059d7c at 8156e89. Legend line samples remain fixed artwork inside the editable composite. Next is Cloud Connector and the 500x50 Diagram Title.

PR #276 restored the 200x160 SAP Essentials Cloud Connector and the 500x50 wide Diagram Title from the pinned catalog. Chrome verified both previews, SVG elements, insertion dimensions and caption edits. Production served exact tested editor fb81bd4a142f at c7f02fd. Independent child-shape editing and pixel-level parity remain open. Continue at Legend Short.

PR #277 restored the pinned 180x110 Legend Short. Chrome verified both arrow markers, the dashed Authentication sample, insertion bounds, caption edits and diagram validation. Production served exact editor 171d461526f9 at b3759ff. Line samples are part of the composite; independent editing remains open. Next is SAML/OIDC.

PR #278 restored pinned SAP SAML/OIDC with a 72x16 editable badge, two native edges and independently movable waypoints. Chrome verified preview, topology, endpoint movement, caption editing and diagram validation. Production served exact tested editor 7688f8200662 at a571524. Exact perimeter spacing and routing parity are open. Next is 3rd Party IdP and Protocols.

PR #279 restored pinned 3rd Party IdP and Protocols as separate SAML and SCIM badges, an SVG identity-provider icon, its caption, two movable waypoints and four dashed native connectors. Chrome verified preview, connector topology and movement, SCIM caption editing and file validation. Production served exact editor 54acb8096499 at 885b924. The preview includes the full 200 px cell extents. Exact perimeter spacing and elbow routing remain open. Next is HTTPS Protocol and the unnamed Essentials entry.

PR #280 added HTTPS Protocol and the unnamed User Store/SCIM source template, labeled User Store and SCIM for discoverability. Both use editable badges, native edges, fixed source ports and movable endpoints. Chrome verified both previews, topology, movement, captions and file validation. Production served exact tested editor e5673bc50270 at f685065. SAP Essentials inventory is populated; exact edge-marker parity and earlier noted child editing remain open. Next is SAP / Components.

PR #281 registered the pinned SAP Components identity provider using the existing Essentials entry. Both compressed source payloads and the embedded artwork match. JavaScript syntax passed. GitHub merged 8a0b0af. The public workspace initially still advertised e5673bc50270. Verify 02643f6ef331 and the palette in the browser before continuing with User and Application Clients.

Production now advertises editor 02643f6ef331 and its downloaded SHA-256 matches the merged asset. Browser interaction remains to be checked.

Live browser insertion and Undo passed for PR #281. User and Application Clients now has a local implementation with matched icon bytes, source dimensions, editable child labels and two native edges. The insertion model checks passed. Browser-test and release this candidate next.

PR #282 restored User and Application Clients. The exact candidate passed browser insertion with individually selectable labels. Production serves the same editor build 91b3fea5777a at bb0b432. Full visual parity and a browser file round trip remain unverified. Next in SAP Components is the compact legend.

SAP Components compact Legend has a local implementation with pinned panel size, four independently editable labels and four native connector samples. Source geometry and insertion model checks passed. Browser and release verification pending.

PR #283 merged the compact SAP Components Legend at feb60f8. Browser insertion exposed four label nodes and four connector controls. Production serves exact tested editor 72af8e183ac2. Next are the 200x70 On-Premise and Cloud Solution boxes. On-Premise SVG matches an existing asset. Cloud SVG requires the pinned asset.

Both SAP Components Solution boxes are implemented locally. Verified both SVGs byte-for-byte against the pinned source, plus frame dimensions, icon placement and child relationships. Browser and release verification pending.

PR #284 merged both SAP Components Solution boxes at 40e9b04. Both pinned SVGs match byte-for-byte. Browser insertion exposed each frame, icon and caption as separate selectable nodes. Production serves exact tested editor 4419201638ad. Next is BTP Basic Layer.

BTP Basic Layer is implemented locally. Verified the pinned SAP logo checksum and frame and child geometry. Browser and live release checks pending.

PR #285 merged the editable SAP Components BTP Basic Layer at 277f8b1. Browser insertion verified separate frame, logo and caption nodes. Production serves exact tested editor 19dd51a990f7. Next is Non-SAP Content, followed by the wider BTP Subaccount composition.

Non-SAP Content is implemented locally with native editable frame and panel, pinned geometry and title. Source and model checks passed. Browser and release checks pending.

PR #286 merged Non-SAP Content at 3fb6fa1. Browser insertion and independent inner panel selection passed. Production serves exact tested editor 6e8bbef82e52. Next is Bigger SAP Box with multiple layers. The pinned outer cell is 630x440 even though its palette metadata declares 290x250. The six child cells are direct children of the outer frame.

Bigger SAP Box with multiple layers is implemented locally. Verified the six rectangle geometries, SAP logo and child references. The palette preview fits the actual 630x440 source bounds. Browser and release checks pending.

PR #287 merged Bigger SAP Box at ec6d718. Browser insertion exposed eight native elements and independent row selection passed. Production serves exact tested editor 04031d09d0bd. SAP Components has two remaining unnamed nested frames before SAP Default Connectors, teal 350x290 and violet 200x290.

The final two SAP Components nested frames are implemented locally. The source entries are unnamed and the palette labels them Teal nested frame and Violet nested frame. Geometry and color checks passed for both plus the shared Non-SAP Content regression. Browser and release verification pending.

PR #288 completed the SAP Components inventory at 91c9aa7. Browser verified both new frame insertions and independent panel selection. Production serves exact tested editor 825692beaa9e. Next is SAP Default Connectors. All 13 pinned entries decoded successfully, including three 120x20 elbows with midpoint waypoints and the 3 px Firewall line.

All thirteen SAP Default Connectors are implemented locally using native edges. Click with a selected shape to attach, or click on a blank selection or drag from the palette to insert editable terminals. Pinned source styles and model checks passed. Browser and release checks pending.

PR #289 merged all thirteen SAP Default Connectors at 3b7d39d. Browser verified inventory and editable Optional elbow insertion. Production serves exact tested editor 2e7d6305a739. Shape attachment remains to be tested in the browser. Next is SAP Area Shapes, starting with the first unnamed 160x160 template.

SAP Area Shapes has 44 pinned entries. The first three unnamed 160x160 blue areas are implemented locally with solid, dashed and dotted native outlines. Source comparison and insertion model checks passed. Browser and release verification pending. Entry four is a three-cell composition.

PR #290 merged the three blue area variants at ea1e003. Browser insertion and selection passed for all three. Production serves exact tested editor 07592e1253e5. Entry four is a 168x168 group containing two 160x160 native rectangles offset by 8 px.

The stacked blue area is implemented locally as a native group of two reusable Blue Area shapes. Pinned bounds, paint, stacking order and unique group ID passed. Browser grouping and release verification pending.

PR #291 merged the stacked blue SAP area at 45fceda. Browser verified grouped insertion, Ungroup and independent pointer selection. The accessibility activation attempt did not establish keyboard selection. Production serves exact tested editor 4ae1ceac146d. Next are the three blue-outline white areas and matching stack.

Entries 5–8 of SAP Area Shapes are implemented locally: three white fills with blue outlines and a native white stack. The shared insertion model matched all eight source entries. Browser and deployment verification pending.

PR #292 merged white areas with blue outlines and their native stack at 7e5bd6b. Browser insertion and selection passed for all four. Production serves exact tested editor 0f362fbf7595. Next are SAP Area Shapes entries 9–12, gray areas with slate outlines and their stack.

SAP Area Shapes entries 9–12 are implemented locally as gray solid, dashed, dotted and stacked areas with slate outlines. Source-model checks passed for all twelve implemented Area Shapes. Browser and release verification pending.

PR #293 merged gray SAP Area Shapes at 81e459b. Browser insertion and selection passed for all four. Production serves exact tested editor 755e09c9bd16. Next are white areas with slate outlines (entries 13–16), then four small bars.

SAP Area Shapes entries 13–20 are implemented locally as four white-and-slate area variants and four 111x20 bars. Source-model checks passed for all 20 entries. Browser and release verification pending.

PR #294 merged white-and-slate areas and four area bars at 759b2ec. Browser insertion and selection passed for all eight. Production serves exact tested editor 7fd69ff6b6c9. Entry 21 is the white area stack with teal outline, before its single-area variants.

SAP Area Shapes entries 21–44 are implemented locally in pinned order as six families of native stacks and solid, dashed and dotted areas. All 44 source-model checks passed. Browser and release verification pending.

PR #295 completed all 44 SAP Area Shapes at bde8863. Source-model checks passed for every entry. Browser verified the 44-entry inventory and five representative insertions. Production serves exact tested editor 8e2e8743d832. Next, SAP Default Shapes contains exactly the first 20 Area Shapes payloads byte-for-byte, in the same order.

PR #296 exposed all 20 SAP Default Shapes at b49ccc5 using byte-identical Area Shapes templates. Browser verified the inventory and native group insertion. Production serves exact tested editor 93e8d21cfe8c. Next is SAP Numbers, with eight pinned gradient color families.

All 21 SAP Numbers are implemented locally as native locked-aspect circles with editable captions and pinned eastward gradients. Source-model checks passed. Browser and release verification pending.

PR #297 merged all 21 SAP Numbers at 7e7a337. Browser confirmed inventory, Blue 8 insertion and successful editing to 9 in the Text inspector. Production serves exact tested editor b99abe488d7d. Next is SAP Brand Names, with text-only and logo variants.

The ten text-only SAP Brand Names are implemented locally as native Autosize Text nodes. Source checks passed for catalog order, labels, geometry and text styling. Browser and release verification pending. Logo variants follow.

PR #298 merged all ten text-only SAP Brand Names at 6958f89. Browser verified the count, Ariba insertion and enlargement of the editable label. Production serves exact tested editor db1f516b228e. Next are ten 37x19 logo variants with shared pinned SAP Logo SVG and optional editable right captions.

All ten SAP Brand Names logo variants are implemented locally with shared pinned SVG artwork and editable right-side captions. Source-model checks passed for catalog order, dimensions, captions and logo checksum. Browser and deployment verification pending.

PR #299 completed the 20-entry SAP Brand Names palette at e26fe5b. Browser verified the inventory and editing the inserted logo caption from Concur to Concur Travel. Production serves exact tested editor 223eb8686ac2. Next is SAP Build Workzone, seven compressed multi-cell source templates.

The first SAP Build Workzone composition is implemented locally as six native nodes, including the pinned BTP logo and four editable labels. Source bounds and parent relationships passed. Browser and deployment verification pending.

User asked whether coverage is complete in order from General through SAP. Earlier public palette registrations have gaps. Resume the audit from the earliest earlier gap before adding more SAP entries.

Correction to the earlier static audit. All six Clipart palettes are registered on main through the clipartLibraries spread. Evaluated the committed definitions and confirmed Computer 37, Finance 12, Various 17, Networking 28, People 62, Telecommunication 8. The preceding direct-key scan missed computed entries. Original source checks are documented in PRs #192–195 and #197–198, with remaining metadata and resize checks noted above. The first confirmed missing registration is Mockup Graphics on main. Its implementation exists in the dirty worktree, alongside the other later Mockup sections. Audit and isolate Mockup Graphics first for browser verification. Workzone remains deferred.

Menu audit rule from the user. Follow the menu inventory in order, one menu at a time. Compare every entry in the current menu against the pinned draw.io source and applicable official documentation. Resolve mismatches and verify real editable behavior in the browser before moving to the next menu. Current menu is Mockup Graphics. Verified all 11 names, source order and default dimensions against the pinned Sidebar-Mockup.js. Detailed shape, style and interaction checks remain open.

Mockup Graphics audit compared bar, column, line, bubble and plot defaults with pinned shapes/mockup/mxMockupGraphics.js. Corrected the gauge needle's two quarter arcs and outline paint order. Verified SVG output for positions 25 and 50. Browser interaction and remaining source parity checks are still open.

Mockup Graphics stroke-width audit fixed hardcoded widths. Chart axes and line series now follow the pinned 2x multiplier, Pie Chart inserts with 2 px, and gauge, plot marks and icon strokes respond to the edited width. SVG model checks passed. Browser verification remains open.

Mockup Graphics local browser showed all 11 palette entries. Gauge inserted with the pinned width of 1 px. Ctrl+M opened Edit Data and a Position change from 25 to 50 persisted after reopening. Other per-entry interaction and visual checks remain open.

Mockup Graphics Gantt audit matched all 46 authored cell positions. Restored rectangular body columns and source text sizing, and added Edit Data fields for headings, days and row numbers. SVG model checks verified source defaults plus changed labels and bar geometry. Browser checks remain open.

Mockup Graphics Icon Grid audit verified all nine source rectangles and diagonals, restored transparent gaps, and verified editable row/column counts in the SVG model. Icon Placeholder geometry also passed. Browser checks still open.

Mockup Graphics Pie Chart audit restored the pinned elliptical backdrop and half-slice arc behavior. Zero-value slices retain the color indexing of neighboring slices. SVG checks passed for the pinned three-slice default and edited half, zero and empty cases. Browser check remains open.

Mockup Graphics Map now resolves all seven paint tokens from the pinned stencils.min.js mockup/misc.xml dictionary. Verified concrete SVG paint on all 124 map elements and confirmed edits replace source colors with valid values. The user reaffirmed that the current menu must be completed before advancing.

Current local Mockup Graphics build passed browser insertion for all eleven entries, including the prior Gauge test. Map fillColor2 changed from #ffffff to #123456 through Ctrl+M, persisted after reopening the dialog, and the rendered map visibly recolored. Remaining checks include browser editing of the updated Gantt and Icon Grid, source geometry comparison for the Map, and isolating the menu from the unreleased later work.

Local browser verified the updated Gantt heading rendered as Milestone, Icon Grid edits persisted and rendered four columns by two rows, and Pie Chart 15,0,15 edits persisted and rendered two differently shaded halves. Current menu remains Mockup Graphics. Exact Map geometry comparison and an isolated candidate check remain open.

Decoded the pinned Map using upstream stencils.min.js decoder. All 124 SVG elements match authored geometry, order, paint tokens, and stroke widths, including arc flags and the final stroke-only rectangle. Ellipse comparison allows rounding to 0.001 px.

Isolated Mockup Graphics candidate built on e26fe5b with only its editor changes, Map vector asset and attribution. Candidate editor 028942fdce43 and Map asset 30db7f0a57b1. Browser verified all 11 previews and insertions, Map color defaults, and Gantt heading and bar fields. Local candidate generator is .mockup-graphics-candidate.tmp.cjs.

The isolated Mockup Graphics candidate passed browser editing on all eleven entries. One data field was edited, applied and re-opened for each of ten data-driven stencils. Icon Placeholder width changed from 1 to 2 in the Style inspector. These tests cover the isolated editor 028942fdce43 and Map 30db7f0a57b1. Candidate remains local.

All 11 Mockup Graphics nodes passed the diagram JSON and real validateDiagram round trip. This included the 38-field Gantt stencil with an edited heading and the Map with an edited color. Browser file-picker and download flows were not part of this check.

Isolated Mockup Graphics browser save/reopen passed. Edited Gauge Position from 25 to 63, saved the test diagram locally, reloaded, and reopened it through File > Open Recent. Edit Data showed Position 63. Download and file-picker import were not exercised.

Mockup Graphics checkpoint: local branch codex/mockup-graphics-verified, commit 9742e69. Next in catalog order is Mockup Markup. Its six draft entries match the pinned sidebar names, order, sizes, and paint defaults. Renderer and interaction verification remain pending before moving to Mockup Misc.

Mockup Markup checkpoint a49d3cd on codex/mockup-markup-verified, based on 9742e69. Edge verified all six previews, insertions, inspector color or stroke changes, and resizes against candidate editor a93f87490ec1. Pinned renderer coordinates matched at default and changed dimensions. Next menu is Mockup Misc. Both checkpoints are local.

Mockup Misc remains the current menu. Isolated candidate 3378babea091 on a49d3cd passed all 25 sidebar previews and insertions in Edge. Sixteen entries initialized editable data. Renderer checks passed for Help paint, resized Progress and Volume, four ruler variants and five Pin variants. Rating paths, Playback colors and Revision typography were corrected against the pinned source. Still verify edits through the browser, compare remaining artwork and grouped behavior, and record an isolated checkpoint before advancing.

Mockup Misc candidate b07d7d6d4a23 passed Edge edits and dialog reopen checks for all 16 data-driven entries. All 25 Misc and six prior Markup entries passed the diagram JSON and validateDiagram round trip. Help Icon, Progress Bar and Markup now store valid hex colors with disabled paints. Pin validation accepts the pinned 10-unit width. Playback Controls retain fixed-size buttons when resized. Edited Status Bar and Revision Table labels rendered after the round trip. Independent child selection in those two pinned composites remains open. Mockup Misc is still the current menu.

Mockup Misc local checkpoint 2469788 (codex/mockup-misc-verified, parent a49d3cd). Edge candidate af7640b68916 passed 25 previews and insertions, Edit Data for 14 entries, and independent child selection and F2 text editing for Revision Table and Status Bar. Alt-click selected their frames. Keyboard movement carried the children. Duplication and deletion preserved group boundaries. Both composites and all Misc and Markup entries passed diagram JSON validation. Next menu is Mockup Navigation. No deployment was performed.

Mockup Navigation is the current menu. Compared all 11 palette entries with Sidebar-Mockup.js and downloaded the renderer at 44dc33fb1ec64c9675b4346e667191a4e0de24de. Corrected both Step Bar outlines and active markers, resized scroll travel and page dot geometry, and made navigation paints editable. Isolated candidate 604b3b98dcee on 2469788 passed 11 previews and insertions, eight Edit Data flows, both resized scroll formulas and all 11 diagram JSON validations in Edge. Still verify Breadcrumb independent child selection, direct thumb dragging, and remaining wheel and pagination fidelity before moving to Mockup Text.

Mockup Navigation local checkpoint e718085 (codex/mockup-navigation-verified), editor b2d475916471. Edge passed 11 previews and insertions, seven Edit Data flows, native Breadcrumb child editing, both direct scroll thumb drags and Undo, both resized scroll formulas and diagram JSON validation. Both Wheel Throbbers match all decoded pinned stencil geometry and paint operations. Pagination now draws an explicit measured underline from the pinned renderer. The isolated build also fixed a preexisting drop-path reference to an unavailable later library. Next is Mockup Text. No deployment was performed.

Mockup Text is the current menu. Pinned Sidebar-Mockup.js lists 12 entries. Removed an extra draft Table from this menu, kept the meaningful paragraph sample in place of lorem ipsum, and wired four editable native button cells. Callouts now use pinned line and rectangle geometry at resized dimensions and editable directions. Sticky Note and Captcha use pinned proportional geometry and Captcha paint is editable. Isolated candidate c0c3896a5bc9 on e718085 passed Edge previews, insertion and all 12 native label edits, inspector changes for callout direction and Captcha paint, plus diagram JSON validation. Still verify button bar resize and redistribution behavior before proceeding to Salesforce Components.

Mockup Text local checkpoint ab20a7e (codex/mockup-text-verified), editor be3ee5f2f854. Edge verified all 12 previews, insertions and label edits, as well as inspector and direct canvas resizing of the Horizontal Button Bar. Its four cells redistributed evenly and Undo restored all four widths. Also verified callout and Captcha inspector edits and JSON validation. The paragraph retains the project's meaningful sample instead of the source lorem ipsum. Next is Salesforce Components. No deployment was performed.

Salesforce Components is current. Executed the pinned Sidebar-Salesforce.js in a source comparison harness. It defines nine components and eight connector variants. All nine bounds and flattened authored child bounds matched local vector data. Isolated candidate eb1733e39338 on ab20a7e passed nine component Edit Data flows, all eight connector attachments, four editable connector badges, and JSON validation in Edge. Corrected transparent Header paint storage and connector label validation. Pinned component children are currently editable through data fields. Native independent child selection and source style details still need verification before advancing to Salesforce Product.

Salesforce Components local checkpoint a329ec7 (codex/salesforce-components-verified), editor 322159eaefb1. Edge verified standalone native child selection and F2 edits for all nine components, pinned child bounds, moving each frame with its children, attaching all eight connector variants, editing all four badges and diagram JSON validation. Header title/body use pinned font sizes and meaningful authored copy. Next is Salesforce Product. No deployment was performed.

Salesforce Product local checkpoint 8f0fa56 (codex/salesforce-product-verified), editor 19c84f2179c6. All 40 entries matched pinned names, order, insertion sizes, viewboxes and anchor coordinates. Restored exact pinned secondary paint defaults and made those values editable. Edge verified all 40 vector previews, insertions, one rendered paint edit per icon and diagram JSON validation. Four invisible source rectangles use the sidebar's disabled base stroke and are omitted from the rendered vectors. Only Product is included in the isolated checkpoint. Next is Salesforce Platform. No deployment was performed.

Salesforce Platform local checkpoint 246b41a (codex/salesforce-platform-verified), editor 4bcbc7b9a596. All 24 entries matched pinned order, names, dimensions, viewboxes and anchors. Edge verified all 24 vector previews, insertions, rendered paint edits and diagram JSON validation. Next is Salesforce Industry. No deployment was performed.

Salesforce Industry local checkpoint 8384903 (codex/salesforce-industry-verified), editor d6e0fb9f0fc5. All 32 entries matched pinned order, names, insertion dimensions, source viewboxes and anchors. Edge verified every preview, insertion, rendered paint edit and diagram JSON validation. The next menu in NEWPROMPT.MD is Alibaba Cloud. No deployment was performed.

Alibaba Cloud local checkpoint 79b2926 (codex/alibaba-cloud-verified), editor 112d71521a8e. Generated all 310 entries in pinned sidebar order, preserving 299 distinct visible names and all 310 source identifiers, dimensions and anchors. Converted 21,196 drawing commands directly from the pinned bundle. Edge verified every preview and insertion, ten sampled inspector recolors and file validations, and source tag search. Next is Allied Telesis / Buildings. No deployment was performed.

Allied Telesis / Buildings local checkpoint df5a3ac (codex/allied-buildings-verified), editor 177cfa8a37d2. Bundled the seven exact pinned SVG assets, retaining sidebar names, source-size bounds and anchor coordinates. The source defines these as image shapes. Edge verified all seven decodes, previews, insertions, assigned anchors, editable captions, proportional resizes and diagram JSON validation, plus source tag search. Next is Allied Telesis / Computer and Terminals. No deployment was performed.

Allied Telesis / Computer and Terminals local checkpoint c20c763 (codex/allied-terminals-verified), editor 2a8fad83a455. Bundled 14 exact pinned SVGs and 110 source connection points with original order and bounds. Edge verified every preview, insertion, editable caption, proportional resize and anchor, source tag search, and diagram JSON validation. Next is Allied Telesis / Media Converters. No deployment was performed.

Allied Telesis / Media Converters local checkpoint 8f4f89d (codex/allied-media-verified), editor 414123aa4204. Bundled five exact pinned SVGs and 40 connection points. Edge verified each preview, insertion, caption, proportional resize, assigned anchor, source tag search, and diagram JSON validation. Next is Allied Telesis / Security. No deployment was performed.

Allied Telesis / Security local checkpoint 489e85a (codex/allied-security-verified), editor 4cf8fd826a9a. Bundled seven exact pinned SVGs with 54 connection points. Edge verified every preview, insertion, caption edit, proportional resize and anchor lookup, source tag search and diagram JSON validation. Next is Allied Telesis / Storage. No deployment was performed.

Allied Telesis / Storage local checkpoint 714c855 (codex/allied-storage-verified), editor 530edc99f86c. Bundled six exact pinned SVGs and 47 source connection points. Edge verified every preview, insertion, caption edit, proportional resize, anchor lookup, source tag search, and diagram JSON validation. Next is Allied Telesis / Switch. No deployment was performed.

Allied Telesis / Switch local checkpoint 2f288bc (codex/allied-switch-verified), editor 0a42af5accdb. Bundled 16 exact pinned SVGs and 128 source connection points. Edge verified all previews, insertions, label edits, proportional resizes and anchor lookups, source tag search, and diagram JSON validation. Next is Allied Telesis / Wireless. No deployment was performed.

Allied Telesis / Wireless local checkpoint 2fc557b (codex/allied-wireless-verified), editor 103ffbc06343. Bundled three exact pinned SVGs and 24 source connection points. Edge verified every preview, insertion, caption edit, proportional resize and anchor lookup, source tag search, and diagram JSON validation. No deployment was performed.

AWS17 / Analytics local checkpoint 1e8a6a1 (codex/aws17-analytics-verified), editor e5ab17e7a22f. Converted 16 pinned sidebar entries across the Analytics and Compute and Networking stencil files with 237 painted primitives and 125 anchors. Edge verified all previews and insertions, authored lettering, one rendered color edit per icon, and diagram JSON validation. Original font-family names are retained with Arial fallback. Next is AWS17 / Application Services. No deployment was performed.

AWS17 / Application Services local checkpoint d41db0e (codex/aws17-app-services-verified), editor e49b54107fd9. Converted 13 pinned entries, 162 painted primitives and 112 source anchors, including authored strokes. Edge verified every preview, insertion and rendered color edit, and all 13 entries passed diagram JSON validation. Next is AWS17 / Artificial Intelligence. No deployment was performed.

AWS17 source correction: pinned Sidebar-AWS3.js and aws3.xml define the AWS17 menu. Earlier local checkpoints 1e8a6a1 and d41db0e used the older AWS palette. Corrected Analytics to 22 entries in 68f8402 and Application Services to six entries in 9806036. Edge verified all 28 corrected previews, insertions, rendered color edits and diagram JSON validation. AWS17 / Artificial Intelligence checkpoint a55f9ff (codex/aws17-ai-verified), editor 2f72510ddb18, includes four pinned icons and 32 anchors. Edge verified each preview, insertion, color edit and diagram JSON validation. Next is AWS17 / Business Productivity. No deployment was performed.

AWS17 / Business Productivity local checkpoint 20ecee3 (codex/aws17-business-verified), editor 05c021458a16. Three pinned icons and 24 anchors. WorkDocs and WorkMail render northward gradients with editable stops. Edge verified all previews, insertions, recolors, and diagram JSON validation. Next is AWS17 / Compute. No deployment was performed.

AWS17 / Compute local checkpoint f7013e7 (codex/aws17-compute-verified), editor 06aa79a54844. The pinned palette contains 41 vector stencils and a Spot Fleet composite at index 22. Converted 134 painted primitives and 335 source anchors. Edge verified 42 previews and insertions, 41 rendered paint edits, native Spot Fleet child selection and frame movement, and diagram JSON validation. Next is AWS17 / Contact Center. No deployment was performed.

AWS17 / Contact Center local checkpoint 705d1a6 (codex/aws17-contact-center-verified), editor 4d497146b2d1. Converted the single pinned Connect icon, two painted primitives and eight anchors. Edge verified preview, insertion, rendered paint edit and diagram JSON validation. Next is AWS17 / Database. No deployment was performed.

AWS17 / Database local checkpoint b92bb5c (codex/aws17-database-verified), editor 676de985cdd4. Converted 31 pinned icons with 102 painted primitives and 252 source anchors. Edge verified all previews, insertions, rendered color edits, and diagram JSON validation. Next is AWS17 / Desktop and App Streaming. No deployment was performed.

AWS17 / Desktop and App Streaming local checkpoint 23dd854 (codex/aws17-desktop-streaming-verified), editor f95e4d465862. Converted AppStream and WorkSpaces from the pinned AWS17 catalog and vector source with 16 source anchors. Edge verified both previews and insertions, editable colors including the northward WorkSpaces gradient, and diagram JSON validation. Next is AWS17 / Developer Tools. No deployment was performed.

AWS17 / Developer Tools local checkpoint 153ed04 (codex/aws17-developer-tools-verified), editor 43dd19e1c63d. Six pinned icons with 23 painted primitives and 48 source anchors. Edge verified all previews, insertions, rendered color edits, and diagram JSON validation. Next is AWS17 / Game Development. No deployment was performed.

AWS17 / Game Development local checkpoint 633b351 (codex/aws17-game-development-verified), editor 22721d56e9bd. GameLift uses four pinned paint primitives and six source anchors. Edge verified preview, insertion, rendered color edit and diagram JSON validation. Next is AWS17 / General. No deployment was performed.

AWS17 / General local checkpoint f4f29d5 (codex/aws17-general-verified), editor 537ba8efc44a. All 20 pinned entries include both Management Console color variants under distinct document keys. Converted 57 painted primitives and 194 source anchors. Edge verified every preview, insertion, recolor, and diagram JSON validation. Next is AWS17 / Groups. No deployment was performed.

AWS17 / Groups local checkpoint d883caf (codex/aws17-groups-verified), editor 0b4765759475. Converted 11 pinned frames, including six native, independently selectable badge shapes. Edge verified all previews and insertions, pinned dash patterns, ten outline recolors, badge selection and movement with the frame, an icon dropped into a group, and diagram JSON validation. Next is AWS17 / Internet of Things. No deployment was performed.

AWS17 / Internet of Things local checkpoint 3db3a0a (codex/aws17-iot-verified), editor 12a924f3e444. All 43 pinned entries retain source order, 137 painted primitives and 342 connection points. Edge verified every preview, insertion and rendered color edit. Diagram JSON validation passed for all 43. Next is AWS17 / Management Tools. No deployment was performed.

AWS17 / Management Tools local checkpoint 4f6d6e9 (codex/aws17-management-tools-verified), editor c0f06eb772c7. Verified all 37 pinned entries, 110 painted primitives and 302 source anchors. Edge passed every preview, insertion, rendered color edit and diagram JSON validation. Next is AWS17 / Messaging. No deployment was performed.

AWS17 / Messaging local checkpoint 0494b31 (codex/aws17-messaging-verified), editor 308edcda2830. All ten pinned entries retain 35 painted primitives and 88 source connection points. Edge verified every preview, insertion and rendered recolor and diagram JSON validation. Next is AWS17 / Migration. No deployment was performed.

AWS17 / Migration local checkpoint 81776dc (codex/aws17-migration-verified), editor d6cdbc6b677a. All seven pinned entries preserve 27 painted primitives and 56 source anchors. Edge verified every preview, insertion and rendered recolor, and diagram JSON validation passed. Next is AWS17 / Mobile Services. No deployment was performed.

AWS17 / Mobile Services local checkpoint 409e4c2 (codex/aws17-mobile-services-verified), editor 5d1085e62682. Six pinned entries, 25 painted primitives and 49 source anchors. Edge verified all previews, insertions and rendered color edits, including Mobile Hub's westward gradient, and diagram JSON validation. Next is AWS17 / Network and Content Delivery. No deployment was performed.

AWS17 / Network and Content Delivery local checkpoint c4011c6 (codex/aws17-network-content-delivery-verified), editor 726fe0a9d451. All 24 pinned entries retain 74 painted primitives and 190 source anchors. Edge verified every preview, insertion, rendered color edit, and diagram JSON validation. Next is AWS17 / On-Demand Workforce. No deployment was performed.

AWS17 / On-Demand Workforce local checkpoint b4456ef (codex/aws17-on-demand-workforce-verified), editor 178a9a5e4e52. Five pinned vector entries, 15 painted primitives and 42 source anchors. Edge verified all previews, insertions, recolors, and diagram JSON validation. Next is AWS17 / SDK. No deployment was performed.

AWS17 / SDK local checkpoint 728aa1e (codex/aws17-sdk-verified), editor 548057a4661e. All 14 pinned entries preserve 44 painted primitives and 109 anchors. The source uses the same Android vector for ten entries with distinct labels and paints, which are preserved under separate document keys. Edge verified every preview, insertion, color edit and diagram JSON validation. Next is AWS17 / Security Identity and Compliance. No deployment was performed.

AWS17 / Security Identity and Compliance local checkpoint b9cc52a (codex/aws17-security-identity-compliance-verified), editor e9c144f7e45d. All 25 pinned entries retain 83 painted primitives and 200 source connection points. Edge verified every preview, insertion, rendered paint edit, and diagram JSON validation. Next is AWS17 / Storage. No deployment was performed.

AWS17 / Storage local checkpoint 7e732fd (codex/aws17-storage-verified), editor 34a520847bb2. All 18 pinned entries retain 49 painted primitives and 142 anchors. Edge verified every preview, insertion, recolor and diagram JSON validation. No deployment was performed.

AWS18 / Arrows local checkpoint 7201299 (codex/aws18-arrows-verified), editor 44744c91e043. Preserved all nine pinned AWS4b arrow templates, including duplicate names on three right-pointing variants, with distinct document keys. Edge verified all previews, attached and free insertion, marker paint and side, following a moved target, and JSON validation. Free nodes use a 12-unit selection area around the horizontal edge. Next is Cisco / Servers. No deployment was performed.

Cisco / Servers local checkpoint ff3976a (codex/cisco-servers-verified), editor 4259682a8950. All 17 pinned entries retain 133 paint operations, 133 source connection points, palette order and insertion bounds. Edge verified every preview, insertion, editable paint and diagram JSON validation on a fresh load. Next is Cisco / Storage. No deployment was performed.

Cisco / Storage local checkpoint 56f7020 (codex/cisco-storage-verified), editor dbc4b1182af1. Nine pinned templates retain 129 paint operations, 72 source anchors, original order and insertion dimensions. Edge verified every preview, insertion, rendered color edit and diagram JSON validation. Next is Cisco / Switches. No deployment was performed.

Cisco / Switches local checkpoint 3a111bd (codex/cisco-switches-verified), editor 7bdc310e61ca. All 24 source entries retain 159 paint operations, including source dashes, and 190 connection points. Edge verified every preview, insertion, editable paint and diagram JSON validation. No deployment was performed.

Cisco / Wireless local checkpoint 2d81c53 (codex/cisco-wireless-verified), editor 578cc6e7e1b7. All 11 pinned entries retain 85 paint operations and 74 source anchors. Edge verified every preview, insertion, color edit, and diagram JSON validation. Next is Cisco Safe / Architecture. No deployment was performed.

Cisco Safe / Architecture local checkpoint c40c147 (codex/cisco-safe-architecture-verified), editor 14653e8fd6d7. All 71 pinned entries preserve 64 source resource variants, authored appliance layers, editable paints, and 16 connection points per template. Edge verified every preview, insertion, rendered color edit, and diagram JSON validation. Next is Cisco Safe / Business Icons. No deployment was performed.

Cisco Safe / Business Icons local checkpoint 8c74724 (codex/cisco-safe-business-icons-verified), editor 4ae2d97831c2. All 30 pinned vectors retain 239 anchors and source dimensions. The pinned sidebar entries have blank labels, so the XML stencil names provide identifiable palette labels. Edge verified all previews, insertions, rendered color edits and diagram JSON validation. Next is Cisco Safe / Capability. No deployment was performed.

Cisco Safe / Capability local checkpoint e166c9a (codex/cisco-safe-capability-verified), editor 2c9878d38a83. All 88 pinned templates retain ordered variants, 76 source vector resources, ellipse layering, editable paint, and 704 source anchors. Edge verified every preview, insertion and recolor and diagram JSON validation. Next is Cisco Safe / Design. No deployment was performed.

Cisco Safe / Design local checkpoint 2f56e8b (codex/cisco-safe-design-verified), editor a34b212c18a3. The 117 ordered templates use 113 pinned XML resources and the pinned composite layering. Edge verified all previews, insertions, rendered paint edits and diagram JSON validation. Next is Cisco Safe / IoT Things Icons. No deployment was performed.

Cisco Safe / IoT Things Icons local checkpoint aebd41f (codex/cisco-safe-iot-things-icons-verified), editor a42f57ae6731. All 48 ordered vectors retain 368 pinned anchors. The pinned labels are blank; XML identifiers supply display names. JSON validation accepts Icon25's authored 11 px height. Edge verified every preview, insertion and recolor, plus JSON round trip. Next is Cisco Safe / People, Places, T.... No deployment was performed.

Cisco Safe / People, Places, Things Icons local checkpoint 5b6db29 (codex/cisco-safe-people-places-things-icons-verified), editor 6e6736c32de8. All 11 pinned vectors retain 84 anchors. The sidebar uses the full pinned title in its original position and removes a duplicate inventory alias. Blank source labels use the XML identifiers. Edge verified menu order, all previews, insertions and rendered recolors, plus JSON round trip. Next is Cisco Safe / Security Icons. No deployment was performed.

Cisco Safe / Security Icons local checkpoint af88df4 (codex/cisco-safe-security-icons-verified), editor 5815073e79ce. All 72 ordered pinned vectors retain 570 anchors. JSON validation now accepts registered Cisco stencil dimensions below 12 px where authored, including UTM's 11.5 px height. Edge verified all previews, insertions, rendered recolors and JSON round trip. Next is Cisco Safe / Technology Icons. No deployment was performed.

Cisco Safe / Technology Icons local checkpoint 418496e (codex/cisco-safe-technology-icons-verified), editor 0354d5d56c6c. All 29 pinned vectors retain 226 anchors. Edge verified all previews, insertions, recolors and JSON round trip. Next is Cisco Safe / Threat. No deployment was performed.

Cisco Safe / Threat local checkpoint dff5cf2 (codex/cisco-safe-threat-verified), editor e96c520874f5. All 40 pinned composite vectors retain their five backing geometries and 320 anchors. Edge verified all previews, insertions, recolors and diagram JSON round trip. No deployment was performed.

Cumulus local checkpoint 3d4e688 (codex/cumulus-verified), editor 0d11262ad564. Edge verified all 53 pinned templates: 22 original SVG images with editable labels and placement, 13 styled endpoint connectors, 17 editable swatches, and the editable two-cell PBR template. Diagram JSON round trip passed. Next is Citrix / Locations. No deployment was performed.

Citrix / Locations local checkpoint 691052a (codex/citrix-locations-verified), editor b086d703fe1c. All ten pinned modern Citrix vectors retain 79 anchors and source dimensions. Edge verified every preview, locked-aspect insertion, rendered recolor and JSON round trip. Next is Citrix / Users and Devices. No deployment was performed.

Citrix / Users and Devices local checkpoint 07491ef (codex/citrix-users-and-devices-verified), editor 9c6edf734193. All 12 pinned vectors retain 92 anchors and source dimensions. Edge verified every preview, locked-aspect insertion, rendered recolor and JSON round trip. Next is Citrix / Cloud Services. No deployment was performed.

Citrix / Cloud Services local checkpoint 9b6d814 (codex/citrix-cloud-services-verified), editor 74e7f0a613fc. All 21 pinned vectors retain 168 anchors. Edge verified every preview, locked-aspect insertion, recoloring and diagram JSON round trip. Next is Citrix / Components. No deployment was performed.

Citrix / Components local checkpoint 02a4a36 (codex/citrix-components-verified), editor 899f76577057. All 29 pinned templates retain 230 anchors and distinct ordered keys for the three site database variants. Edge verified every preview, locked-aspect insertion, recoloring and diagram JSON round trip. Next is Citrix / Resources. No deployment was performed.

Citrix / Resources local checkpoint 60f4cb7 (codex/citrix-resources-verified), editor d9c47d3f40da. All 17 pinned vectors retain 136 anchors. Edge verified all previews, insertions, recolors, and JSON round trip. Next is Citrix / NetScaler.

Citrix / NetScaler local checkpoint dd93092 (codex/citrix-netscaler-verified), editor 98e79cb79555. All 13 pinned templates retain 17 paint operations and 108 anchors. Edge verified all previews, insertions, recolors, and JSON round trip. Next is Citrix / Networking.

Citrix / Networking local checkpoint 6f956ad, editor 2938b2196830. Edge verified all ten pinned previews, insertions, recolors, and JSON round trip. The vectors retain 80 anchors. Next is Citrix / Authentication.

Citrix / Authentication local checkpoint 5843259, editor f56c527ad442. Edge verified all 16 pinned previews, insertions, recolors, and JSON round trip. The vectors retain 128 anchors. Next is Citrix (legacy).

Citrix (legacy) local checkpoint 73bceb6, editor d1d73e19027f. All 97 pinned vectors retain 2,089 paint operations, including source alpha and gradient settings. Edge verified all previews and locked-aspect insertions, 91 rendered paint edits and the JSON round trip. Six templates use only literal artwork colors.

Dynamics365 / App local checkpoint 499fb28, editor af639ac469b9. All 21 pinned original SVGs retain their dimensions and 163 connection anchors. Edge verified catalog position, previews, SVG decoding, insertions, anchor resolution, a rendered caption edit, and JSON round trip. Next is Dynamics365 / Mixed Reality.

Dynamics365 / Mixed Reality local checkpoint 8f0e7d1, editor 9355c6e14e83. Edge verified all six pinned SVGs, dimensions, anchor resolution, rendered caption editing and JSON round trip. The source supplies 48 anchors. Next is Dynamics365 / Product Family.

Dynamics365 / Product Family local checkpoint 7af6256, editor 7641a27e231c. Edge verified the pinned SVG, source dimensions, anchor resolution, rendered caption edit and JSON round trip. The source supplies eight anchors. Next is Dynamics365 / Sub App.

Dynamics365 / Sub App local checkpoint c287480, editor 4a0108c269e8. Edge verified all four pinned original SVGs, dimensions, anchor resolution, caption rendering and JSON round trip. The source supplies 32 anchors. Next in the editor catalog is GCP Categories.

GCP Categories local checkpoint 18ba8d5, editor 40e56d9ac651. All 26 pinned category vectors retain authored labels, dimensions, 69 paint operations and 205 anchors. Edge verified all previews, locked-aspect insertions, rendered recolors and JSON round trip. Next is GCP Core Products.

GCP Core Products local checkpoint 660e42d, editor ee347a88339f. All 19 pinned vectors retain 96 paint operations and 152 anchors. Edge verified every preview, insertion, rendered recolor and JSON round trip. Next is GCP / Paths.

GCP / Paths local checkpoint 4b60c32, editor e20b91c24916. Edge verified all six pinned path previews, attached orthogonal connectors, source stroke colors and dashes, and JSON round trip. Next is GCP / Zones.

GCP / Zones local checkpoint c1be242, editor 1e955aa3ebf1. Edge verified all 14 pinned templates, 40 cell positions and dimensions, parent-child relationships, movement membership for the 12 nested project descendants, rendered caption editing and JSON round trip. Next in the editor catalog is GCP / Service Cards.

GCP / Service Cards local checkpoint 3d2f5f8, editor 95f26ccf8153. All 30 pinned templates retain 58 editable cells and 22 source vector icons including the explicitly blank variants. Edge verified menu order, previews, insertion geometry, parent-child movement membership, rendered caption editing and JSON round trip. Next is GCP / User and Device Cards.

GCP / User and Device Cards local checkpoint b11e290, editor 6b457244087b. Edge verified all 24 pinned previews and 48 cells, insertion geometry, parent-child membership, editable caption rendering, and JSON round trip.

GCP / Compute local checkpoint 574daa5, editor 86a10d714fc8. All 24 pinned cards retain 48 editable cells, original inline SVG icons, and the source 8 px expanded double-card offsets. Edge verified preview icon and outline, placement, hierarchy, caption rendering, and JSON round trip. Next is GCP / API Management.

GCP / API Management local checkpoint aef9f91, editor bd0865c7fb00. All 18 pinned cards retain 36 editable cells and original SVGs. Edge verified every preview and expanded outline, placement, hierarchy, caption rendering and JSON round trip. Next is GCP / Security.

GCP / Security local checkpoint f3d2845, editor 17ef1655af38. All 27 pinned cards retain 54 editable cells and original SVGs. Edge verified every preview and expanded outline, placement, hierarchy, caption rendering and JSON round trip.

GCP / Data Analytics local checkpoint 91075aa, editor 9ed8ce4be04a. Edge verified 33 pinned cards, 66 editable cells, and JSON round trip.

GCP / Data Transfer local checkpoint f983e47, editor 6c4f71028b05. Edge verified all three pinned Transfer Appliance variants, six editable cells, expanded outline, caption rendering and JSON round trip. Next is GCP / AI and Machine Learning.

GCP / AI and Machine Learning local checkpoint 107dece, editor 997157d4159c. Edge verified all 30 pinned cards, 60 editable cells, expanded outlines, placement, caption rendering and JSON round trip. The full title replaces the clipped entry in place and the duplicate alias was removed. Next is GCP / Internet of Things.

GCP / Internet of Things local checkpoint 687b5f2, editor df4d3f3140d0. Edge verified all three pinned IoT Core variants and six editable cells, including the expanded outline, placement, rendered caption and JSON round trip. Next is GCP / Databases.

GCP / Databases local checkpoint a8fdd65, editor 88ac58dccbc7. Edge verified all 21 pinned cards and 42 editable cells, including expanded outlines, hierarchy, captions and JSON round trip. Next is GCP / Storage.

GCP / Storage local checkpoint 93d0248, editor 24fbb5eeab5b. Edge verified all nine pinned cards and 18 editable cells, including expanded outlines, hierarchy, captions and JSON round trip. Next is GCP / Operations.

GCP / Operations local checkpoint 47b87f5, editor 083c30e10c78. Edge verified all 39 pinned cards and 78 editable cells, including expanded outlines, hierarchy, captions and JSON round trip. Next is GCP / Networking.

GCP / Networking local checkpoint bd93667, editor 3a266b80801d. Edge verified all 45 pinned cards and 90 editable cells, including expanded outlines, hierarchy, captions and JSON round trip. Next is GCP / CI - CD.

GCP / CI - CD local checkpoint c88a37a, editor a04cf93f1b97. Edge verified all 36 pinned cards and 72 editable cells, expanded outlines, hierarchy, captions and JSON round trip. Source spelling is preserved.

GCP / Expanded Product Cards local checkpoint cf1628f, editor 52f2fa56c50d. Edge verified 28 pinned previews, 126 editable cells, dividers, insertion hierarchy, caption edit and JSON round trip. Restored Networking registration lost in CI - CD and verified insertion. Next is GCP / Product Cards.

GCP / Product Cards local checkpoint b2023cb, editor 4f0f2bfbb858. Edge verified all 42 pinned previews, 84 editable cells, insertion hierarchy, caption editing and diagram JSON round trip. Next is GCP / General Icons.

GCP / General Icons local checkpoint 00a5e79, editor 34743cef551c. Edge verified 114 pinned previews, insertions, recolors and JSON round trip. Distinct keys retain repeated Check and Search variants; the pinned Images Service uses a native ellipse.

GCP Icons / AI and Machine Learning (GCP2) local checkpoint f33cb3d, editor 51e0614b2bfc. The pinned Sidebar-GCP2 and Sidebar-GCPIcons sources define separate palettes with the same title. The first catalog entry uses GCP2 as its qualifier and the second retains the full source title. Edge verified the 29 GCP2 SVGs, source dimensions and captions, caption editing and JSON round trip. The second palette is next.

Second GCP Icons / AI and Machine Learning local checkpoint 3ce72f8, editor d87859f2bbbd. Edge verified all 21 pinned previews, SVG decoding, source insertion dimensions, blank default labels with white background for edits, rendered caption editing and JSON round trip. Next is the first GCP Icons / Compute palette.

First GCP Icons / Compute local checkpoint 693443e, editor 11500b504ff6. The GCP2 qualifier distinguishes the two pinned palettes. Edge verified all 11 previews, source SVG decoding, insertion dimensions and captions, caption editing and JSON round trip. The second Compute palette is next.

Second GCP Icons / Compute local checkpoint ea62afd, editor 708b0e50d086. Edge verified all eight original SVGs, previews, insertion sizes, source caption defaults, caption rendering and JSON round trip. Next is GCP Icons / Serverless.

GCP Icons / Serverless local checkpoint f530849, editor 94823cd94c25. Edge verified all five pinned SVGs, previews, insertion dimensions, captions, and JSON round trip. Next is GCP Icons / Analytics.

GCP Icons / Analytics local checkpoint e8baca7, editor 704cc83a56e3. Edge verified all 16 pinned SVG previews, insertion dimensions, caption defaults, caption editing and JSON round trip. Next is GCP Icons / Operations.

GCP Icons / Operations local checkpoint 812a4f9, editor a5f86afb690a. Edge verified all 17 original SVG previews, insertion dimensions, captions, and JSON round trip. Next is the first GCP Icons / Networking palette.

GCP Icons / Networking palettes verified in order. GCP2 checkpoint 0537545 (19 original SVGs), followed by 765abcb (17 original SVGs). Edge verified all 36 previews, insertion dimensions, caption defaults and edits, and JSON round trips. The GCP2 qualifier distinguishes the palettes. Next is GCP Icons / CI/CD.

GCP Icons / CI/CD local checkpoint de87889, editor c3b75d5c4317. Edge verified all 15 pinned SVG previews, insertion dimensions, editable captions and JSON round trip. Cloud Test Lab uses the final image assignment in the pinned style because an earlier assignment is malformed. Next is GCP Icons / Integration Services.

GCP Icons / Integration Services local checkpoint b18ccd8, editor 7f5fa3d1dc56. Edge verified all seven original SVG previews, insertion dimensions, captions, and JSON round trip. Restored the full pinned title in place and removed the duplicate alias. Next is the first GCP Icons / API Management palette.

GCP Icons / API Management palettes verified in order. GCP2 checkpoint 1eba183 (five original SVGs), followed by 14a9875 (six original SVGs). Edge verified all 11 previews, insertion dimensions, caption edits, and JSON round trips. Next is the first GCP Icons / Internet of Things palette.

GCP Icons / Internet of Things palettes verified in order. GCP2 checkpoint 9576b45, followed by 836db4e. Edge verified the pinned SVG in each palette, previews, insertion dimensions, caption editing and JSON round trips. Next is the first GCP Icons / Databases palette.

GCP Icons / Databases palettes verified in order at 60f5391 (GCP2, nine icons) and 8ef1c2e (six icons). Edge verified all 15 originals, dimensions, caption editing, and JSON round trips. Next is the first GCP Icons / Storage palette.

GCP Icons / Storage palettes verified in order at 5f0fc77 (GCP2, four icons) and c8159d7 (three icons). Edge verified all seven pinned SVGs, insertion dimensions, caption edits, and JSON round trips. Next is the first GCP Icons / Security palette.

GCP Icons / Security palettes verified in order at 12b50bf (GCP2, ten icons) and 46ace9b (eight icons). Edge verified all 18 pinned SVG previews, insertion dimensions, caption edits and JSON round trips. Next is the first GCP Icons / Migration palette.

GCP Icons / Migration palettes verified in order at 973e6ed (GCP2, seven icons) and da078be (one icon). Edge verified all eight pinned SVG previews, insertion dimensions, caption edits and JSON round trips. Next is GCP Icons / Hybrid and Multi-Cloud.

GCP Icons / Hybrid and Multi Cloud (GCP2) local checkpoint c6f844e, editor 1ca3c79aa516. Edge verified all five pinned SVGs, insertion dimensions, captions and JSON round trip. The second source palette has its own later catalog entry. Next is GCP Icons / Open Source Icons.

GCP Icons / Open Source Icons local checkpoint 6355dd4, editor e6add5da69f1. Edge verified all four original SVGs, previews, insertion dimensions, captions and JSON round trip. Next is GCP Icons / Data Analytics.

GCP Icons / Data Analytics local checkpoint 90819ff, editor 090a91d12f54. Edge verified all 11 pinned SVG previews, insertion dimensions, editable captions and JSON round trip. Next is GCP Icons / Developer Tools.

GCP Icons / Developer Tools local checkpoint d29a785, editor 2ae127e65c4c. Edge verified all 17 pinned artwork previews, insertions, caption edits and JSON round trip. Next is GCP Icons / Expanded Product Card Icons.

GCP Icons / Expanded Product Card Icons local checkpoint 624ceed, editor e6232d6814ee. The full pinned menu title replaces the clipped label. Edge verified all 14 SVG previews, insertion dimensions, caption editing and JSON round trip.

GCP Icons / Generic checkpoint 1cb65b7 and Management Tools checkpoint fcd702d. Edge verified all 16 pinned SVGs, insertion dimensions, caption edits and JSON round trips. Restored the full Management Tools title, removed its duplicate alias and corrected attribution.

IBM / Analytics local checkpoint 3fe1c35, editor d478f4d03d02. Edge verified all five pinned 60 by 60 SVGs, palette order, preview, inserted dimensions, editable captions, ellipse anchor calculation and JSON round trip. Next is IBM / Applications.

IBM / Applications local checkpoint e0a4d2a, editor 03bef3d77c6d. Edge verified all 20 pinned SVG previews, insertion dimensions, ellipse anchor calculation, caption edits, and JSON round trip. Next is IBM / Blockchain.

IBM / Blockchain checkpoint 5acfd42 and IBM / Data checkpoint 52c8cd3. Edge verified all 35 pinned SVG previews, insertion sizes, ellipse connector anchors, caption edits and JSON round trips. Next is IBM / DevOps.

IBM / DevOps checkpoint 70b8141 and IBM / Infrastructure checkpoint 341178d. Edge verified all 28 pinned SVG previews, insertion sizes, ellipse anchor calculation, caption edits and JSON round trips. Next is IBM / Management.

IBM / Management checkpoint bf3a4eb, editor 5156f316743b. Edge verified all 15 pinned SVG previews, insertion sizes, ellipse anchor calculation, caption edits and JSON round trips. Next is IBM / Miscellaneous.

IBM / Miscellaneous checkpoint 0b03f50, editor 4a96c705fc01. Edge verified all 14 pinned SVG previews, insertion sizes, ellipse anchor calculation, caption edits and JSON round trips. Next is IBM / Security.

IBM / Security checkpoint 63a1af4 and IBM / Social checkpoint 565022e. Edge verified all 19 pinned SVG previews, insertion sizes, ellipse anchors, caption editing and JSON round trips. Next is IBM / Users.

IBM / Users checkpoint 05f2fc6 and IBM / VPC checkpoint 5dbcfea. Edge verified all 31 pinned SVG previews, insertion sizes, ellipse anchors, caption edits and JSON round trips. Next is IBM / Boxes.

IBM / Boxes local checkpoint 96c703d, editor 6e80418edcd3. Edge verified all 12 pinned containers, source dimensions, borders and dashes, eight original vector badges, an edited badge color and caption, and diagram JSON round trip. Next is IBM / Connectors.

IBM / Connectors local checkpoint 3856032, editor 053010ee836a. Edge verified all nine pinned styles, markers, dashes, elbow routing, attachment and JSON round trip.

IBM / Groups local checkpoint 2550f9a, editor ee20c462155e. Edge verified all 39 pinned templates and 138 editable cells, palette order, dimensions, relative positions, parent-child relationships, caption edit and diagram JSON round trip. Next is IBM / Actors.

IBM / Actors local checkpoint 6e8ead7, editor 4751e0cc5cc7. Edge verified all six pinned templates and 12 editable cells, preview ellipses, positions, nested icons, caption editing and diagram JSON round trip.

IBM / AI local checkpoint 9b3e2d1, editor 69d37f910dbb. Edge verified all 12 pinned previews and 24 editable cells, dimensions, hierarchy, caption edits and JSON round trip. Next is IBM / Compute.

IBM / Compute local checkpoint f02041e, editor a83580a9a5f4. Edge verified eight pinned previews, 16 editable cells, dimensions, nested placement, caption edits and diagram JSON round trip. Next is IBM / Containers.

IBM / Containers local checkpoint 97870c2, editor e943fb6b341c. Edge verified all four pinned previews and eight editable cells, insertion dimensions, nested placement, caption edits and JSON round trip.

IBM / Data (Cloud) local checkpoint 9e847b4, editor 624c5e95daa9. The Cloud qualifier keeps the two pinned Data palettes distinct and preserves position. Edge verified 15 pinned templates, 30 editable cells, insertion dimensions, nested placement, caption edits and JSON round trip. Next is the second IBM / DevOps palette.

IBM / DevOps (Cloud) local checkpoint bf88541. Edge verified all eight pinned previews and 16 editable cells, insertion geometry, nested placement, caption edits and JSON round trip.

IBM / Network local checkpoint c6f5fdb, editor b98856730c9d. Edge verified all 22 pinned previews and 44 editable cells, dimensions, nested placement, caption editing and JSON round trip. Reinstated the IBM Cloud Data vector lookup and verified its icon and caption preview. Next is IBM / Observability.

IBM / Observability local checkpoint 7574975, editor 30bfbe0f0f04. Edge verified all three pinned previews, six editable cells, dimensions, nested placement, caption edits and diagram JSON round trip.

IBM / Security (Cloud) local checkpoint d0663b6, editor 4e58e7898ce9. Edge verified ten pinned previews, 20 editable cells, dimensions, nested placement, caption edits and JSON round trip. The Cloud qualifier preserves both Security palettes. Next is IBM / Storage.

IBM / Storage local checkpoint e351be3, editor 739dc65f7799. Edge verified both pinned previews and four editable cells, dimensions, nested placement, caption editing and JSON round trip. Next is the second IBM / Connectors palette.

IBM / Connectors (Cloud) local checkpoint e33d80b, editor aa8c23271ba2. Edge verified all 22 pinned template entries, placement between IBM Storage and Network 2025, attachment to editable canvas nodes, visible markers, colors, dashes and diagram JSON round trip. The original nine IBM Connectors remain in their earlier catalog slot. Network 2025 is next.

Network 2025 local checkpoint 9afa484, editor a92976a51d5f. The pinned Network 2025 sidebar registers 57 entries and the bundled vector data defines 457 connection points. Edge verified all thumbnails, insertion sizes, one source connection point, color edits, the background plate and shadow, and diagram JSON round trip. Network 2018 is next.

Network 2018 source audit in progress. The pinned sidebar registers 58 vertex entries, one Comm Link edge and two multi-cell diagrams. Converted the vertex artwork, including the JavaScript Bus renderer, and extracted the editable template geometry for Ring Bus and Bus. Editor integration and browser verification are pending.

Network 2018 local checkpoint 82a3052, editor eb5f902870c7. Edge verified all 61 previews and insertions in pinned order, both duplicate-name pairs, 16 independently editable branch endpoints with representative movement, the attached Comm Link, and diagram JSON round trip. The editor catalog next shows SAP / Annotations and Interf... while NEWPROMPT.MD next lists Archimate 3.2 / Implementation and Migration. Follow the actual editor menu order as directed and inspect the truncated SAP entry.

SAP Annotations sidebar alias checkpoint 5e38d2d, editor b940700ed1b7. Edge verified both catalog entries expose the eight source stencils, the earlier position after Network 2018, all eight insertion sizes and Authenticate caption editing. Decoded all six protocol templates. Each contains one editable badge and two attached edge cells. Their manual SVG linework still needs independent endpoint editing before this palette is complete.

SAP Annotations protocol edges local checkpoint 9183b8a, editor 575a5bdf3bf1. Edge verified all eight pinned templates, both editable edges in every protocol, source marker and color, endpoint movement, editable caption, and JSON round trip. SAP / Connectors is next.

SAP Connectors local checkpoint 35741ae, editor ec7058c5f166. Compared 87 entries with pinned names, dimensions, marker sides and sizes, colors, widths and dash patterns. Edge verified all 87 previews and attached edges, 21 elbow preview paths, 71 target-spacing variants at representative geometry, target movement and JSON round trip. Close-node routing and exact perimeter behavior across all shapes remain unverified. SAP / Foundational follows in the editor catalog.

SAP Foundational local checkpoint 459401d, editor e72cddb7fbee. Compared all 47 pinned labels, SVG IDs, order and dimensions, restored source search tags, and verified all 47 upstream SVGs currently resolve. Edge verified 47 previews and insertions, source tag search, a representative anchor and locked resize calculation, and JSON round trip. SAP / Integration Suite follows.

SAP Integration Suite local checkpoint 03e4858, editor 10e986210c87. Compared all 15 source labels, SVG IDs, dimensions and order. All upstream SVG responses succeeded. Edge verified all 15 previews and insertions, both API synonym results, representative anchor and locked resize calculation, and JSON round trip. SAP / App Dev Automation follows.

SAP App Dev Automation local checkpoint f69c50b, editor 23fbc58bd122. Verified all 17 source labels, SVG IDs, order and dimensions. Edge verified all 17 previews and insertions, source tag search, representative connection point and aspect-locked resize calculation, plus diagram JSON round trip. All 17 pinned SVGs responded. SAP / Data Analytics follows.

SAP Data Analytics local checkpoint 8048da1, editor aa9d91796e0e. Compared all eight pinned names, SVG IDs, sizes and order. Edge verified all previews and insertions, source synonym search, a representative anchor and locked resize calculation, and diagram JSON round trip. All eight SVG URLs responded. SAP / AI follows.

SAP AI local checkpoint 1f01be0, editor 932b8aa10243. Compared all 12 pinned labels, SVG IDs, dimensions and order, restored source search terms, and verified all 12 upstream responses. Edge verified all previews and insertions, source synonym search, representative anchor and aspect-locked resize calculation, and JSON round trip. SAP / BTP SaaS follows.

Deployment complete at dac17ea (PR #315). PRs #300 through #315 released the verified local catalog backlog and the tested UML 2.5 and SAP Workzone drafts. Local main matches origin/main for site files. All 157 published landing and workspace assets matched the final local Git blobs. Original local drafts are preserved at c89cfd5. The user asked to stop after deployment.

SAP BTP SaaS local checkpoint a6256ff0, editor 946fd30e05b8. Pinned inventory matched all five names, SVG IDs, dimensions and order. Edge verified all previews and insertions, source synonym search, representative anchor and aspect-locked resize calculation, and JSON round trip. SAP / Other follows.

SAP Other local checkpoint f7c65bbf, editor 6d183b8671b6. Restored the empty sidebar slot using all 12 pinned SVG entries, ordered labels and search tags. Edge verified all previews and insertions, source synonym search, a representative anchor and aspect-locked resize calculation, and JSON round trip. SAP / Generic Icons follows.

SAP Generic Icons local checkpoint 3c658481, editor 4769c6a3802b. Compared all 126 SVG payloads byte-for-byte with the pinned source and matched dimensions, names and order. Restored tagged search. Edge verified every preview and insertion, source search, representative aspect-locked resize math, and 126-node JSON round trip. SAP / Essentials follows.

SAP Essentials local checkpoint 81fb1ecb, editor 5e7133536dc1. Evaluated all 16 pinned entries and restored their search terms. Edge verified the sidebar order, all 16 previews and insertions, 12 native edges, the Legend Short synonym and diagram JSON round trip. SAP / Components follows.

SAP Components local checkpoint d3000f4a, editor 569776d20111. Evaluated ten pinned entries and restored palette-scoped search tags. Edge verified all ten previews and insertions, six native edges, the identity-provider synonym, and JSON round trip. SAP / Default Connectors follows in the sidebar.

SAP Default Connectors local checkpoint 4f9004f3, editor 2a446b9cfb87. All 13 decoded source payloads match the corresponding audited connector variants. Restored pinned search tags and kept target perimeter spacing off free Waypoint endpoints. Edge verified 13 previews, 13 free edges, one attachment and diagram JSON round trip. SAP / Area Shapes follows.

SAP Area Shapes local checkpoint c9193031, editor b44432741a1a. Decoded all 44 pinned templates and checked dimensions, paints, absolute corner radii, stroke widths and dash patterns. Edge verified 44 previews and insertions, ten two-member editable stacks, dash scaling at 3px stroke width and JSON round trip. SAP / Default Shapes follows.

SAP Default Shapes verified at local checkpoint c9193031, editor b44432741a1a. The 20 decoded pinned source payloads match Area Shapes entries 1–20 byte-for-byte in order. Edge independently verified the Default Shapes sidebar, all previews and insertions, four editable stacks, dash scaling and diagram JSON round trip.

SAP Numbers local checkpoint 47f0280e, editor 06b04038bd3f. Compared all 21 pinned labels, color stops, gradient direction, typography and dimensions. Edge verified every preview and insertion, pinned search phrase, canvas label rendering after edit and JSON round trip. SAP / Brand Names follows.

SAP Brand Names local checkpoint e84ec8b1, editor 331ae3e71241. Compared all 20 pinned names, labels, bounds, font sizes and logo references. Restored source search tags. Edge verified every preview and insertion, source synonym response, edited logo caption rendering and JSON round trip. SAP / Build Workzone follows.

SAP Build Workzone normalized source data is staged in workspace/sap-build-workzone-data.js. It covers the six missing templates with 58 source vertices, 27 edges, original bounds, parent links, ports and bend coordinates. Embedded SVGs passed format and active-content checks. This data is pending editor wiring and browser verification.

SAP Build Workzone local checkpoint 989dfaae, editor 36d08b1936e4. Restored six missing native compositions across 58 source vertices and 27 edges. All 16 upstream SAP SVGs responded. Edge verified seven previews and insertions, source dimensions, nesting, connector rendering, saved bends and JSON validation. Rich source HTML labels are normalized to text; precise automatic routing remains unverified.

SAP Semantic Accent local checkpoint 96e5975c, editor 9d23fdac405e. Restored all 48 source entries in order, including reuse of 24 byte-identical Area Shapes payloads and six new color families. Edge verified all previews and insertions, 12 editable stacks, dash-width scaling and JSON round trip. SAP / Text Elements follows.

SAP Text Elements local checkpoint 3c49b644, editor 0799f089962a. Restored all nine pinned templates as editable text with source dimensions, type, alignment, autosize defaults and connection points. Edge verified every preview and insertion, representative title editing and autosize, a Service Name connection point and JSON round trip.

Office Clouds local checkpoint 5a6b655d, editor ac2033a9b97f. Restored all 13 entries in pinned draw.io order, including the two Cloud Disaster color variants, using native source paths and sizes. Edge verified every preview and insertion, source synonym search, fill editing and JSON round trip. Office / Communications follows.

Office Communications local checkpoint 20e7dbb6, editor 53da4d83f5a4. Restored all 70 pinned templates with original contour commands, artwork sizes and tags. Edge verified all previews and insertions, a representative editable fill, both instant-message synonym results, and diagram JSON round trip. Office / Concepts follows.

Office Concepts local checkpoint 8995009d, editor 34fd94bb6be0. Restored all 140 pinned stencil entries, preserving both duplicate Mailbox pairs with distinct source artwork. Edge verified all previews and insertions, a fill edit, exact Mailbox variant search, and JSON round trip. Office / Databases follows.

Office Databases local checkpoint dd23f978, editor 8382b0102b3d. Restored all 45 pinned stencil entries with native contour paths, source dimensions and search terms. Edge verified all previews and insertions, representative vector fill editing, the availability-group search term and JSON round trip. Office / Devices follows.

Office Devices local checkpoint c3becbb3, editor 2d7dc8dcfc98. Restored 50 pinned source vectors in order, including proportional and standalone phone variants. Edge verified all previews and insertions, representative fill editing, compact-disc synonym search, and JSON round trip. Office / Security follows.

Office Security local checkpoint 47050837, editor bd41ae7df1d8. Restored all 52 pinned stencil entries with the original SVG contours, dimensions and search tags. Edge verified all previews and insertions, representative fill editing, the IRM protected message search result and JSON round trip. Office / Servers follows.

Office Servers local checkpoint dfd1bcbd, editor f4f64f1ea993. Restored all 97 pinned stencil entries with original contour paths, sizes and source terms. Edge verified all previews and insertions, representative fill editing, federation proxy search and JSON round trip. Office / Services follows.

Office Services local checkpoint eb829691, editor d4b43c8411b0. Restored all 26 pinned stencil entries in order with original path geometry and tags. Edge verified all previews and insertions, representative fill editing, call-admission-control search and JSON round trip. Office / Sites follows.

Office Sites local checkpoint a7370768, editor 01ae5f957344. Restored all 22 pinned stencil entries in order with native vector contours, source dimensions and tags. Edge verified every preview and insertion, representative fill editing, meeting-workspace search and JSON round trip. Office / Users follows.

Office Users local checkpoint 5149987a, editor 666d1f9ae2db. Restored all 43 pinned vectors and tags. Edge verified every preview and insertion, representative fill editing, comma-separated-value synonym search, and JSON round trip. All ten Office menus now have restored palettes.

OpenStack Blue local checkpoint 3a4086ee, editor 15d1f5abe727. Restored all 18 pinned vectors and tags, source ellipse perimeter and below-icon labels. Edge verified every preview and insertion, aspect lock, representative east perimeter anchor, fill editing, volume-attachment synonym search and JSON round trip. OpenStack / Grey follows.

OpenStack Grey local checkpoint 358a96ca, editor a268c570aafc. Audited all 18 pinned rows and verified they differ from Blue only in source color and color tags. Edge verified every preview and insertion, aspect lock, a representative ellipse anchor, fill editing, search and JSON round trip. OpenStack / Green follows.

OpenStack Green local checkpoint 5ce0969b, editor 1c1ad63e0ce9. Compared all 18 pinned entries with Blue and confirmed the exact color and tag substitutions. Edge verified every preview and insertion, aspect lock, representative ellipse anchor, fill editing, source search and JSON round trip. OpenStack / Red follows.

OpenStack Red local checkpoint 9c531d98, editor 9e21d4e9a7e1. Confirmed all 18 pinned entries use the same vectors as Blue with the original red fill and tags. Edge verified all previews and insertions, aspect lock, representative ellipse anchor, fill editing, source search and JSON round trip. All four OpenStack palettes are restored locally.

Rack General source audit decoded all 20 pinned entries. Captured nine JavaScript-rendered shapes at their native dimensions and converted ten XML device stencils. The Spacing entry is a text template. The candidate maps all 20 to the editor vector pipeline. Rack-unit placement and browser verification are pending.

Rack General local checkpoint 3ea910cd, editor a49ff125c540. Restored all 20 pinned templates, including the source rack dimensions and numbering. Edge verified every preview and insertion, two native equipment placements without overlap, cabinet descendants, updated numbering after resizing and JSON round trip. Cabinet slot minimum-height and all rack vendor equipment drag gestures remain to be audited. Rack / APC follows.

Rack APC local checkpoint f60122c1, editor c1f51bb51bd5. Restored the three original APC UPS vectors. Edge verified all previews and source-sized insertions, snapping the 1U, 2U and 5U units into a numbered cabinet without overlap, search and JSON round trip.

Rack Cisco local checkpoint ae9fee9f, editor fea10512867c. Restored 101 pinned device vectors in source order. Edge verified every preview and insertion, representative 1U and 2U device placement without overlap, ASR 9922 search and JSON round trip. In-cabinet behavior for blade equipment and oversize chassis remains unverified. Rack / Dell follows.

Rack Dell local checkpoint c155d211, editor ac4397f2095d. Restored all 32 pinned sidebar entries with exact listed dimensions and decoded vector paths. Edge verified every preview and insertion, representative 1U, 2U and 4U mounting, model search and JSON round trip. Blade-enclosure placement remains unverified.

Rack F5 local checkpoint 4a8ce2d2, editor 89472d0ccbab. Restored all 25 pinned sidebar entries and original vectors. F5 rack mounting uses native vector height to infer units while free-standing stencils retain sidebar sizes. Edge verified all previews and insertions, representative 1U and 2U mounting, model search and JSON round trip. Rack / HP follows.

Rack HP local checkpoint 6db54aac, editor a72f02b891a4. Restored all 19 pinned device stencils at original insertion dimensions. Edge verified all previews and insertions, representative non-overlapping 1U and 2U full-width mount placements, model search and JSON round trip. Blade enclosure placement remains unverified.

Rack HPE Aruba Gateways and Controllers local checkpoint 04ad5b50, editor 7c7f849bd6e7. Restored all 28 pinned vectors and expanded the clipped catalog label. Preserved source front/back labels, including both 9004 gateway variants. Edge verified every preview and insertion, representative 1U placement, source search and JSON round trip. Rack / HPE Aruba / Security follows.

Rack HPE Aruba Security local checkpoint 25372611, editor ecf5dc576836. Restored all seven pinned entries, including ClearPass front/rear variants and the native-size Direct QSFP. Edge verified all previews and insertions, representative 1U ClearPass placement, source search and diagram JSON round trip. Rack / HPE Aruba / Switches follows.

Rack HPE Aruba Switches local checkpoint c5559ab8, editor dc21300cbd8e. Restored all 187 source entries, including the J9991A identifier with a decimal, and preserved narrow modules at their source dimensions. Edge verified every preview and insertion, representative 1U mounting, J9991A search and JSON round trip.

Rack IBM local checkpoint 7c86ec49, editor 685f6df3b5de. Restored all 21 pinned XML equipment vectors at source dimensions. Edge verified every preview and insertion, representative non-overlapping 1U, 2U and 5U placements, model search and JSON round trip. Rack / Oracle follows.

Rack Oracle local checkpoint 2c595512, editor 9a6bbc56563e. Restored all 37 pinned stencil vectors in source order. Edge verified every preview and insertion, representative non-overlapping 2U and 4U mounting, Netra model search and diagram JSON round trip. Blade-enclosure placement remains unverified.

Veeam Auxiliary source audit: pinned Sidebar-Veeam2.js defines 25 entries, including the logo, native text and swatches, frames, numbers and eight native connectors. Extracted original template styles, tags, dimensions and pinned logo paths into workspace/veeam-auxiliary-stencils.js. Editor wiring and browser verification are pending.

Veeam Auxiliary local checkpoint e1c577be, editor ab352d845d72. Restored all 25 pinned templates in order, including two distinct Sapphire-labeled swatches and eight native edge variants. Edge verified all previews, 17 editable shapes, eight free native edges with source marker sides, representative text editing, search and JSON round trip. Veeam / Data Center follows.

Veeam Data Center local checkpoint cc705d3b, editor d360af2c2481. Selected the Veeam 2 source matching the adjacent Auxiliary and Features menus. Restored all 40 pinned vectors in order. Edge verified every preview and insertion, representative fill editing, one-unit synonym search and JSON round trip. Veeam / Features follows.

Veeam Features local checkpoint 9f53c17f, editor f11e2b5c750b. Restored all 20 pinned stencil entries with native vectors, source colors, sizes and tags. Edge verified all previews and insertions, representative fill editing, backup-snapshot search and JSON round trip. Veeam / General follows.

Veeam General local checkpoint c687d3a3, editor 32624d557056. Restored all 45 pinned source vectors, sizes and tags. Edge verified every preview and insertion, representative fill editing, SMB synonym search and JSON round trip. Veeam / Products and Components follows.

Veeam Products and Components local checkpoint 998eb5cb, editor 24642f220bee. Restored all 55 pinned Veeam 2 vectors in order and shared them between the clipped and full catalog labels. Edge verified every preview and insertion in the primary slot, editable fill, VAS server search and JSON round trip. Veeam / Software follows.

Veeam Software local checkpoint 30e349ad, editor baeed869c336. Restored all 38 pinned Veeam 2 vectors with source sizes, fills and tags. Edge verified every preview and insertion, representative vector fill editing, Active Directory synonym search and JSON round trip. Veeam / States follows.

Veeam States local checkpoint aad8a260, editor ac3204271d2d. Restored all 16 pinned Veeam 2 state vectors at source sizes with original fills and tags. Edge verified every preview and insertion, representative fill editing, running/playing synonym search and JSON round trip. Veeam / Storage follows.

Veeam Storage local checkpoint f3f2df91, editor fbc33f67e92f. Restored all 38 pinned Veeam 2 vectors at their original sizes and with source colors and tags. Edge verified every preview and insertion, representative fill editing, VMware vSAN synonym search and JSON round trip. Veeam / 3D follows.

Veeam 3D local checkpoint 2c14329e, editor 772682753d42. Restored 66 pinned isometric stencils, including both Backup Repository variants. Resolved named SVG paint defaults into editable surface fields. Edge verified all previews and insertions, representative surface repaint, source search, and JSON round trip. ArchiMate 4 / Common follows.

ArchiMate 4 Common local checkpoint ae8cf284, editor f90a47793010. Restored all 18 pinned element and standalone glyph variants via the native source renderer. Edge verified every preview and insertion, representative editable element fill, Role search returning both variants, and JSON round trip. Resized element corner-icon anchoring remains unverified. ArchiMate 4 / Relationships and Junctions follows.

ArchiMate 4 Relationships and Junctions local checkpoint e396d2a6, editor 2c3bcd04f4e6. Restored all 17 pinned entries, 15 native edges and two junction nodes. Edge verified previews, marker sides, editable multiplicity labels, source synonym search and JSON round trip. Marker geometry is approximated by shared SVG marker paths. ArchiMate 4 / Motivation follows.

ArchiMate 4 Motivation local checkpoint adba4a6d, editor 66666300f4a6. Restored 18 source variants, including the Cloud Callout XML for both Meaning variants. Edge verified the palette order, all previews and insertions, representative fill editing, Driver search, and JSON round trip. Resize and connection-anchor parity remain unverified. ArchiMate 4 / Strategy follows.

ArchiMate 4 Strategy local checkpoint 05177a7b, editor da0612a7c85a. Restored eight source variants in order. Edge verified all previews and insertions, representative fill editing, Capability search, and JSON round trip. Resize and connection-anchor parity remain unverified. ArchiMate 4 / Business follows.

ArchiMate 4 Business local checkpoint 447f29d7, editor 9fa2b21b0c71. Restored 20 pinned variants. The standalone Business Object keeps the empty source header and body as independently editable text fields. Edge verified every preview and insertion, both Business Object fields, representative fill editing, Business Actor search, and JSON round trip. Resize and connection-anchor parity remain unverified. ArchiMate 4 / Application follows.

ArchiMate 4 Application local checkpoint 6b6836cf, editor b4415837d6f8. Restored 16 pinned variants with independently editable Data Object header and body. Edge verified all previews and insertions, fill editing, search, JSON round trip, and text editing on both Data Object and Business Object. Resize and connection-anchor parity remain unverified. ArchiMate 4 / Technology follows.

ArchiMate 4 Technology local checkpoint dab09902, editor 631aaf72bfc6. Restored 32 pinned variants, including the standalone Artifact with the 14-unit fold from the pinned Note renderer. Edge verified every preview and insertion, the Artifact fold at insertion size, representative fill editing, Distribution Network search, and JSON round trip. Fixed fold size during resizing and connection-anchor parity remain open. ArchiMate 4 / Implementation and Migration follows.

ArchiMate 4 Implementation and Migration local checkpoint 371337f8, editor 7c89e1aef71f. Restored the six pinned Work Package, Deliverable and Plateau variants in the existing catalog slot. Edge verified all previews and insertions, representative fill editing, Work Package search, and JSON round trip. Resize and connection-anchor parity remain unverified. Archimate 3.2 / Generic follows.

ArchiMate 3.2 Generic local checkpoint 3d5be490, editor d4337a16b54e. Restored 23 variants from the pinned ArchiMate 3.2 sidebar and renderer. Edge verified all previews and insertions, both transparent dashed Grouping variants, the fixed-aspect Location icon, representative fill editing, source-tag search, and JSON round trip. Resized corner-icon geometry and connection-anchor parity remain unverified. ArchiMate 3.2 / Relationships follows.

ArchiMate 3.2 Relationships local checkpoint 3ceabd22, editor 3d82205be048. Restored 14 native connectors and two junctions in pinned order. Edge verified each preview, insertion, marker side, editable Influence text, source search, and JSON round trip. Exact marker geometry and attached routing remain unverified. ArchiMate 3.2 / Motivation follows.

ArchiMate 3.2 Motivation local checkpoint 5f25f476, editor f6c6e127e557. Restored 20 pinned variants, including both Constraint variants. Edge verified all previews and insertions, representative fill editing, exact source Constraint search tags, and JSON round trip. Resize and connector anchors remain unverified. ArchiMate 3.2 / Strategy follows.

ArchiMate 3.2 Strategy local checkpoint 90599930, editor a85f3713268d. Restored eight pinned Resource, Capability, Value Stream and Course of Action variants in source order. Edge verified every preview and insertion, representative fill editing, Capability search, and JSON round trip. Resize and connector anchors remain unverified. ArchiMate 3.2 / Business follows.

ArchiMate 3.2 Business local checkpoint fe2b99ad, editor 8ae9827fa0bd. Restored all 26 pinned variants, including Contract and Representation. Edge verified every preview and insertion, independently editable Business Object header and body, fill editing, Product source search, and JSON round trip. Resize and connector anchors remain unverified. ArchiMate 3.2 / Application follows.

ArchiMate 3.2 Application local checkpoint 586d0f01, editor f6a596a2e540. Restored 18 pinned variants in source order. Edge verified every preview and insertion, independent Data Object header and body edits, fill editing, the distinct standalone Data Object search tag, and JSON round trip. Resize and connector anchors remain unverified. ArchiMate 3.2 / Technology follows.

ArchiMate 3.2 Technology local checkpoint 282d7455, editor 5da857df3104. Restored 34 pinned variants in source order. Edge verified every preview and insertion, the standalone Artifact's source fold geometry at insertion size, fill editing, Distribution Network search and JSON round trip. Resize and connector anchors remain unverified. ArchiMate 3.2 / Implementation and Migration follows.

ArchiMate 3.2 Implementation and Migration local checkpoint c8ab06ec, editor 8dad47af1181. Restored ten pinned variants in the primary catalog slot and its full-name alias. Edge verified previews and insertions in the primary slot, the alias count, representative fill editing, Gap source search and JSON round trip. Resize and connector anchors remain unverified. ArchiMate 2.1 follows.

ArchiMate 2.1 local checkpoint 07161951, editor bfa6839cda7b. Restored 48 source-derived vertices and 12 native connectors in pinned order. Edge verified every preview and insertion, connector marker sides, Access search, Product fill and independent text regions, and JSON round trip including edited text. Grouping uses editable swimlane artwork with no child containment; resize and exact connector marker geometry remain open. BPMN 2.0 General follows.

BPMN 2.0 General local checkpoint 53beb915, editor bdf37c43a1a7. Pinned v31.4.2 Sidebar-BPMN.js defines 39 entries, including 11 edges and five encoded compositions. Restored the first six entries, with folded document geometry and directional and collection marks from mxBpmnShape2.js. Edge verified previews and insertions, path counts, filled versus unfilled direction marks, fill editing, source search and JSON round trip. Start with Data Store next. Fixed-size marks on resize and external label anchoring remain open.

BPMN 2.0 General local checkpoint 498d28d6, editor 0a4162d60632. Restored entries 7–9 in pinned order. Edge verified the Data Store body and ring path, dashed Data Object pattern and twelve anchor definitions, Text Annotation preview and default text, editable fill, search, and JSON round trip. Resize geometry and live anchor behavior remain unverified. The first Horizontal Lane is next.

BPMN 2.0 General local checkpoint f453daf0, editor cb4da57939b3. Restored entries 10–15 with source headers, dividers, paints and collection marks. Edge verified all previews and insertions, fixed-size headers and collection markers at resized dimensions, editable body fill, child containment and move membership, source search, and JSON round trip. Interactive resize and lane-label editing still need direct UI checks. Conversation follows.

BPMN 2.0 General local checkpoint 7a4c7908, editor ebeddf9786f1. Restored entries 16–19. Edge verified all four previews and insertions, aspect lock, source call stroke weights, fixed-size subprocess markers at resized dimensions, fill editing, source search and JSON round trip. Specialized hexagon connector perimeter and direct resize gestures remain unverified. Annotation follows.

BPMN 2.0 General local checkpoint 177aaaee, editor fbef96c6b13e. Restored entry 20, Annotation, from pinned Flowchart Annotation 2 XML with six source anchors, line-color editing and a right-aligned-outside caption placement. Edge verified both preview contours, insertion bounds, the east midpoint anchor calculation, external caption editing, source search and caption persistence. Cross-Functional Flowchart follows.

BPMN 2.0 General local checkpoint fce17541, editor 8396a4a652d7. Restored entry 21, Cross-Functional Flowchart. Decoded the pinned template and matched its 400x400 layout, three actor rows and three phase columns to the existing editable table. Edge verified preview, insertion, independent cell edits, the second actor row anchor, source tags and JSON persistence. Nested swimlane child placement is still open. Horizontal Pool 1 follows.

BPMN 2.0 General local checkpoint 4cf409d1, editor 732575920a80. Restored entries 22–23, Horizontal Pool 1 and 2, using their decoded frame bounds and three independently editable child lanes. Edge verified both previews, all lane positions, pool move membership, child containment, caption editing, source search and JSON round trip. Automatic stack reflow after resizing individual lanes remains open. Horizontal Swimlane follows.

BPMN 2.0 General local checkpoint 915bc64b, editor cb3148c82b83. Restored entries 24–27 in pinned order: Horizontal Swimlane, Vertical Pool 1 and 2, and Vertical Swimlane. Edge verified four previews and insertions, exact frame and lane positions, native pool nesting, independent caption edits, source search and JSON round trip. Automatic lane reflow remains open. Group follows.

BPMN 2.0 General local checkpoint f12077f7, editor 2f254daa446f. Restored entry 28, Group, with pinned 200x200 default bounds, transparent rounded outline, weighted dash pattern and twelve anchors. Edge verified the preview, insertion, east-quarter anchor, corner and dash geometry at resized dimensions, line-color editing, source search and JSON round trip. Association starts the 11 connector entries.

BPMN 2.0 General local checkpoint ab54e150, editor bee3ef22c0a7. Restored entries 29–32 as native edges: Association, Directed Data Association, Bi-Directional Association and Data Association. Edge verified all previews and free insertions, source dash and marker sides, directed attachment and rerouting when a node moves, source search and JSON round trip. Marker-related line shortening remains unverified. Conversation Link follows.

BPMN 2.0 General local checkpoint 5fd59a96, editor d7fc6ae005b4. Restored entry 33, Conversation Link, as a native 160-unit connector with open rails four units apart. Edge verified the preview, free placement, attached elbows with continuous rails, rerouting when an attached shape moves, source search and JSON persistence. Sequence Flow follows.

BPMN 2.0 General local checkpoint 50dcc48e, editor b0f20ec0ba59. Restored entries 34–36: Sequence, Conditional Sequence, and Default Sequence Flow. Edge verified all previews and free insertions, thin blocks, conditional diamond, default slash, attached endpoints, source search and JSON round trip. Stroke shortening under the source markers remains open. Message Flow follows.

BPMN 2.0 General local checkpoint e085885e, editor c9392216529f. Restored entries 37–39 as native Message Flow connectors, with the pinned white/gray 24x16 envelope decorators on the last two. Edge verified the 39-entry inventory, previews, straight free and attached edges, marker paints, moving envelope, editable caption and JSON persistence. Marker-related shaft shortening stays open. BPMN 2.0 Tasks follows.

BPMN 2.0 Tasks local checkpoint 243efed4, editor 368c224e3f6b. The pinned sidebar contains 47 entries. Restored the first 13 with source marker order, rounded task geometry and pinned Loop, Compensation and Ad Hoc XML. Edge verified every preview and insertion, fixed size geometry at resized dimensions, child containment, label editing, source search and JSON persistence. Direct resize gestures remain unverified. Service follows.

BPMN 2.0 Tasks local checkpoint da659477, editor 8ecc8c4d481c. Restored entries 14–20: Service, Send, Receive, User, Manual, Business Rule and Script. Edge verified all previews and insertions, source glyph paths and placement, contrasting Send/Receive envelope paints, fixed glyph geometry at resized dimensions, label editing, source search and JSON persistence. Direct resize gestures remain unverified. Sub-Process, Collapsed follows.

BPMN 2.0 Tasks local checkpoint 2bd1c2ff, editor 4e4be3b32004. Restored entries 21–23: collapsed Sub-Process and both Transaction variants. Edge verified all previews and insertions, the three-unit inner outline inset, collapsed marker positions, fixed inset at resized dimensions, expanded child containment, tags and JSON persistence. Event Sub-Process variants follow.

BPMN 2.0 Tasks local checkpoint 1eae57a6, editor 5037921a04b2. Restored entries 24–40: sixteen collapsed Event Sub-Process variants and the expanded variant. Edge verified previews and insertions, dashed boxes and interrupting versus non-interrupting rings, pinned glyph paths, fixed corner geometry at resized dimensions, expanded label alignment and containment, source search and JSON round trip. Call Activity follows.

BPMN 2.0 Tasks local checkpoint 93aff5ea, editor 210c41729ccb. Restored entries 41–47, all seven Call Activity variants, completing the 47-entry inventory. Edge verified previews and insertions, four-unit call borders, typed glyph insets, the collapsed marker, expanded text alignment and containment, source search and JSON persistence. BPMN 2.0 Choreographies follows.

BPMN 2.0 Choreographies local checkpoint 7d6422a0, editor e99310ff68a5. Pinned Sidebar-BPMN.js defines 55 entries. Restored the first four Choreography Tasks, with source participant bands and loop, sequential and parallel activity marks. Edge verified previews and insertions, fixed band height at resized dimensions, independent participant/activity text editing, source search and JSON persistence. Bands are rendered as one native node with separate fields; source stack-child manipulation and minimum-height enforcement remain open. Sub-Choreography, Collapsed follows.

BPMN 2.0 Choreographies local checkpoint 7aa3a783, editor 70eeffd1035d. Restored entries 5–9, all five Sub-Choreography variants, including the 400x200 expanded container. Edge verified previews and insertions, combined markers, minimum height calculations, expanded activity label and child containment, source search and JSON round trip. Bands remain part of one native node. The pinned empty separator entry precedes Call Choreography calling Global.

BPMN 2.0 Choreographies local checkpoint df449d65, editor cad14f7e90bf. Restored entries 10–18. The pinned empty frame named bzzzzt is exposed as Choreography Container with editable label and native child containment. Both four-entry Call Choreography families preserve source order, eight-unit frame stroke, participant bands and marks. Edge verified previews, insertions, frame and markers, containment, source tags and JSON persistence. The reversed participant-fill Choreography Tasks follow.

BPMN 2.0 Choreographies local checkpoint 4e241bbf, editor efe2d1f8cf0f. Restored entries 19–35 with distinct keys and original source fills, including the alternate Global Loop entry that retains its gray bottom band. Edge verified all previews, insertions, call strokes, source tags, old-key compatibility and JSON persistence. Participant, Initiating, Top with Decorator follows.

BPMN 2.0 Choreographies local checkpoint 073e89a4, editor 0faf67513e3a. Restored entries 36–55 in pinned order, including 20 participant variants, eight with independently editable envelope nodes and native dashed associations. Edge verified the full 55-entry inventory, all participant previews and insertions, envelope geometry and colors, move membership and JSON persistence after a caption edit. Compound task bands remain one native node. BPMN 2.0 Events follows.

BPMN 2.0 Events local checkpoint 7424e7e8, editor 2c2dcf13463e. Restored all 57 pinned variants in source order using their recorded renderer geometry and eight source anchors. Edge verified every preview and insertion, aspect lock, representative ring widths and dashes, inverted Message paint, east anchor, editable external caption, source search and JSON persistence. Boundary events are independent nodes; snapping them to a task border and exact stroke behavior on resize remain open. BPMN 2.0 Gateways follows.

BPMN 2.0 Gateways local checkpoint f3849a4b, editor 86b528d766bc. Restored all 69 pinned variants in source order using the gateway and event renderer. Edge verified every preview and insertion, the two Exclusive identifiers, source diamond and representative rings, north anchor, caption editing, source search and JSON persistence. Exact stroke behavior at resized dimensions remains open. SysML / Model Elements follows.

SysML Model Elements local checkpoint 418220b1, editor 571300a3bee6. Decoded pinned v31.4.2 Sidebar-Sysml.js Comment and Constraint Note. Restored folded 150x40 notes with source text and two native dashed associations each. Edge verified both previews and insertions, fixed exit positions, rerouting when a note moves, label editing, source search and JSON persistence. The two Constraint Textual Note variants follow.

SysML Model Elements local checkpoint 90ecec00, editor dd3dd3e0885e. Restored both decoded Constraint Textual Note variants in source order. Edge verified the editable child annotation, two-unit native connector, independently editable labels above and below the connector, source search and JSON persistence. Model follows.

SysML Model Elements local checkpoint 2246e592, editor e47c98d591ca. Restored Model from the pinned SysML composite and folder renderer. Edge verified the 160x90 source bounds, 80x20 tab, fixed upper-right triangle, editable label, child containment, source search and JSON persistence. Package Diagram follows.

SysML Model Elements local checkpoint 9fffe513, editor d768cb013325. Restored Package Diagram and Package (Tab), each with two native subpackages and an editable import connector. Edge verified both previews, source bounds and offsets, containment, import markers, search and edited connector-label persistence. The package heading is plain editable text, and inherited repainting remains open. View follows.

SysML Model Elements local checkpoint 3f3182b1, editor 69e947005ad9. Restored Package (Name), Problem, Rationale, View (Name) and View in pinned order. Edge verified all five previews and insertions, source captions and tab/fold geometry, View containment, search and JSON round trip. Viewpoint follows.

SysML Model Elements local checkpoint 29d9d3a2, editor 6be4f32658e3. Restored Viewpoint at 120x160 with source row values, 0.25-unit divider and independently editable fields. Edge verified preview, insertion, Name and Purpose editing, source search and JSON persistence. Rows remain fields on one node, and source stack reflow remains open. Conform follows.

SysML Model Elements local checkpoint bd256fd4, editor 4f907cc67c17. Restored entries 14–22: seven native connectors and two Flow Direction triangles. Edge verified complete inventory, previews and free placements, source marker sides and dashes, the containment ring, multiline Dependency editing, search and JSON persistence. Shaft shortening and attached connector geometry remain unverified. SysML / Blocks follows.

SysML Blocks local checkpoint 443db6cf, editor 63f2ec5777e3. Restored the first pinned Block Definition Diagram with the 300x100 frame, two child blocks and a native composition edge. Edge verified the preview, filled diamond, source bounds and offsets, containment, all three connector labels, multiplicity editing and JSON persistence. Heading uses plain editable text and inherited repainting remains open. Relation follows.

SysML Blocks local checkpoint dbdd27c7, editor 137a83db50dc. Restored Relation from its decoded source, reusing the matching composition marker and part/multiplicity definitions. Edge verified preview, free and attached placement, independent label edits, source search and JSON round trip. Block follows.

SysML Blocks local checkpoint 3c0041a5, editor 1d7c4cf6f737. Restored Block with pinned 220x340 bounds, 17 editable text fields and six divider lines. Edge verified preview and insertion, italic compartment headings, independent Block name/constraint/operation edits, source search and JSON persistence. Rows are fields on one node; source stack reflow remains open. Actor follows.

SysML Blocks local checkpoint after 3c0041a5, editor d114c42c27b2. Restored both Actor entries at pinned 30x60 and 160x80 bounds, using the pinned UML Actor renderer geometry and a rectangular stereotype with an independently editable bold name. Edge verified previews, insertion, the external stick-figure caption, both label editors, source search and JSON round trip. ValueType follows.

SysML Blocks local ValueType checkpoint, editor 833be2fbfdbb. Restored pinned 200x180 geometry, three 0.25-unit dividers and nine editable fields. Edge verified preview, insertion, default styles, edits to name, operation, unit and additional text, source search and JSON persistence. Rows are fields on one node and source stack reflow remains open. Enumeration follows.

SysML Blocks local Enumeration checkpoint, editor ba5495ca5c50. Restored pinned 200x80 geometry, bold name, 0.25-unit divider and two editable literals. Edge verified preview, catalog order, insertion, name and literal edits, source search and JSON persistence. Row stack reflow remains open. Abstract Definition follows.

SysML Blocks local Abstract Definition checkpoint, editor ff69ae83cf37. Restored all three pinned 80x40 variants in order, with a bold italic Name and editable marker above or below where applicable. Edge verified previews, placement, editing, tag search and JSON round trip. The source HTML paragraph wrapping remains open. Stereotype Property Compartment follows.

SysML Blocks local Stereotype Property Compartment checkpoint, editor 083208671a21. Restored the pinned 200x80 entry with four editable text fields, the bold name and the compartment separator. Edge verified source order, preview, insertion, independent edits, search and JSON persistence. SVG rows approximate the source HTML paragraph and rule spacing. Namespace Compartment follows.

SysML Blocks local Namespace Compartment checkpoint, editor a80d602dfd82. Restored the pinned 300x120 parent, two editable native child blocks at the source offsets and a native composition with editable part and multiplicities. Edge verified catalog order, preview, child containment, heading and child edits, multiplicity edits, search, JSON persistence and the Block Definition Diagram regression. SVG heading spacing approximates source HTML. The next pinned Block variant follows.

SysML Blocks local namespace Block checkpoint, editor 5c22bb614b78. Restored the second pinned Block entry at 250x80 with its bold name, italic namespace heading, divider and editable namespace text. Edge verified order, preview, insertion, all three edits, distinct search results and JSON persistence. The source's child stack reflow remains open. Structure Compartment follows.

SysML Blocks local Structure Compartment checkpoint, editor 7ac3f146f3ba. Restored the pinned 300x120 parent, two editable child blocks and a plain connector with editable c1:, e1 and 1 labels. Edge verified order, preview, insertion, containment, edits, search, JSON persistence and Block Definition Diagram compatibility. Heading spacing approximates the source HTML. The second Relation follows.

SysML Blocks local orthogonal Relation checkpoint, editor 21e8499b939e. Decoded the pinned 160-unit unmarked connector with c1 centered above and 1 above/e1 below the target. Edge verified catalog order, both Relation previews, free and attached placement, routing mode, label edits, search and JSON persistence. Exact orthogonal elbow geometry remains unverified. Unit follows.

SysML Blocks local Unit checkpoint, editor 3aed6e1b0fb6. Restored both pinned Unit variants at 200x60 and 200x80 with editable name, stereotype and quantity kind, plus the second variant's divider and editable additional text. Edge verified order, previews, placement, edits, search and JSON persistence. HTML paragraph spacing and stack reflow remain open. Quantity Kind follows.

SysML Blocks local Quantity Kind checkpoint, editor a3062f6cb2c4. Restored the 200x60 pinned vertex with independently editable stereotype and bold name. Edge verified palette order, preview, insertion, edits, search and JSON persistence. HTML paragraph spacing remains approximate. Instance Specification follows.

SysML Blocks local Instance Specification checkpoint, editor 252f024ff1ed. Restored the first two pinned entries: the 70x30 instance and 280x30 pair of editable instances with a native orthogonal association and editable A1 and p3 labels. Edge verified source order, formatting, insertion, edits, search and JSON persistence. Exact source HTML wrapping and elbow geometry remain unverified. The next Relation follows.

SysML Blocks local instance Relation checkpoint, editor 94fb89b9fb27. Restored the decoded standalone 160-unit orthogonal Relation with an open target arrow and independently editable A1 and p3 labels. Edge verified order, preview, free and attached placement, label edits, all three Relation search results and JSON persistence. Exact elbow geometry remains unverified. The next Instance Specification follows.

SysML Blocks local value-bearing Instance Specification checkpoint, editor 7100d8af24a2. Restored the pinned 120x60 vertex with an underlined instance label and a separate editable value. Edge verified catalog position, preview, placement, both edits, search and JSON persistence. Source HTML paragraph spacing remains approximate. The nested Instance Specification follows.

SysML Blocks local nested Instance Specification checkpoint, editor 732a4735db52. Restored the pinned 200x180 composition with three native nodes and two levels of containment. Edge verified order, underlined captions, divider, source bounds, edits, search and JSON persistence. HTML wrapping and automatic stack reflow remain open. The next Instance Specification follows.

SysML Blocks local property-bearing Instance Specification checkpoint, editor e692cdc7c1d0. Used the pinned 200x160 cell bounds, underlined instance, divider and initially blank editable properties field. Edge verified order, preview, bounds, both edits, search and JSON persistence. Automatic stack reflow remains open. Dependency follows.

SysML Blocks local Dependency checkpoint, editor 1b72b3f97d20. Restored the pinned 160-unit straight dashed connector, open target arrow and multiline caption. Edge verified catalog order, preview, free and attached insertion, label edits, search and JSON persistence. Reference Association follows.

SysML Blocks local Reference Association checkpoint, editor 1c110295a436. Restored both pinned 250-unit orthogonal variants, one with an open target arrow and one unmarked. Edge verified order, preview, target label offset, native free insertion, label editing, search and JSON persistence. Attached routing geometry remains unverified. Part Association follows.

SysML Blocks local Part and Shared Association checkpoint, editor 69641349625d. Restored all four pinned 250-unit variants in catalog order with filled or hollow source diamonds, optional open target arrow and editable labels at the source offsets. Edge verified previews, free placement, edits, Part Association search and JSON persistence. Attached elbow geometry was outside this check. Multibranch Part Association follows.

SysML Blocks local Multibranch Part Association checkpoint, editor c685e7bb3de6. Restored the 4-unit junction, three native branches, left filled diamond, pinned lower elbow and editable branch labels. Edge verified position, preview, insertion, elbow geometry, label edits, search and JSON persistence. Moving endpoints scales the elbow proportionally. Multibranch Shared Association follows if present in the pinned order.

SysML Blocks local Multibranch Shared Association checkpoint, editor 182a646ea9cc. Restored the pinned hollow left diamond, three editable branches and shared 4-unit junction. Edge verified palette order, both diamond fills, preview, bend, insertion, branch label edits, search and JSON persistence. Moving endpoints scales the elbow proportionally. Generalization follows.

SysML Blocks local Generalization checkpoint, editor 7ad6f03e2f01. Restored the pinned 160-unit straight connector with a hollow triangular target marker. Edge verified order, preview, free and attached insertion, search and JSON persistence. Multibranch Generalization follows.

SysML Blocks local Multibranch Generalization checkpoint, editor 1c63e356a3c2. Restored the pinned 4-unit junction, hollow triangle above and two lower elbow branches. Edge verified order, preview, native insertion, elbow geometry, endpoint editor, search and JSON persistence. Elbow guides scale proportionally when endpoints move. Generalization Set follows.

SysML Blocks local Generalization Set checkpoint, editor 9a2737e2fe88. Restored the two pinned variants in order, with native edges and editable disjoint and overlapping constraints. Edge verified previews, topology, edits, search and JSON persistence. Crossing constraint and vertical edges use independent endpoints.

SysML Blocks local Block Namespace Containment checkpoint, editor 264a5783acbd. Restored the pinned 4-unit junction, upper containment-ring connector and two lower elbow branches. Edge verified order, preview, insertion, default elbows, endpoint editor, search and JSON persistence. Participant Property follows.

SysML Blocks local Participant Property checkpoint, editor cad88cd8c827. Restored the first pinned 400x140 composition with separate blocks, association, editable card and dashed midpoint link. Edge verified order, preview, source bounds, two native edges, label and card edits, search and JSON persistence. The midpoint is an independent waypoint and does not follow the association automatically. The second Participant Property follows.

SysML Blocks local structured Participant Property checkpoint, editor e7e0eedd59b9. Restored the second pinned composition with a 360x150 frame and two independently editable dashed child cards. Edge verified order, preview, source offsets, containment, native connectors, edits, search and JSON persistence. The dashed link still uses an independent midpoint waypoint. The third Participant Property follows.

SysML Blocks local compact Participant Property checkpoint, editor 50811612147e. Restored the third pinned 400x80 composition with the 120x20 Association1 card, four independent endpoint labels and dashed link. Edge verified catalog order, preview, source bounds, both native connectors, edits, search and JSON persistence. The link uses the existing independent midpoint waypoint. Association follows.

SysML Blocks local Association cards checkpoint, editor 83a4825f2962. Restored the three pinned 300x80 Association variants with editable participant or structure rows. Edge verified order, previews, divider weights, placement, edits, search and JSON persistence. HTML paragraph spacing and automatic row reflow remain open. Participant follows.

SysML Blocks local standalone Participant checkpoint, editor 330b818bc59d. Restored the pinned 150x80 dashed card with stereotype, end, bold name, and editable additional text. Edge verified catalog order, preview, placement, edits, search and JSON persistence. Automatic stack reflow remains open. Connector Property follows.

SysML Blocks local Connector Property checkpoint, editor e41ab4366998. Restored the first pinned 400x250 frame, five editable child shapes and three native connectors. Edge verified order, preview, containment, source positions, dashed link geometry, field and label edits, search and JSON persistence. The dashed link uses an independent waypoint within the frame and heading spacing approximates the source. The second Connector Property follows.

SysML Blocks local Connector Property compartment checkpoint, editor 49883d1837a6. Restored the second pinned 200x120 variant with two thin dividers, centered connector captions and editable additional text. Edge verified order, preview, bounds, edits, search and JSON persistence. Automatic row reflow remains open. Internal Block Diagram follows.

SysML Blocks local Internal Block Diagram checkpoint, editor 30a05a95bbd9. Restored the pinned 300x100 frame with a bold ibd prefix, two native parts and the c1:a1 connector with target-side 1 and p3 labels. Edge verified order, preview, containment, edits, search, JSON persistence and Block Definition Diagram compatibility. Source paint inheritance remains open. Property follows.

SysML Blocks local Property composition checkpoint, editor 243c7a80489e. Restored the pinned 300x120 frame, editable multiplicity/name/value part and dashed reference child. Edge verified order, preview, outline weights, geometry, containment, edits, search and JSON persistence. Paragraph spacing and inherited paint remain open. Package follows.

SysML Blocks local Package checkpoint, editor 006c277ff8e1. Restored the 300x135 pinned package outline, 90-unit header, bold idb prefix and 16 perimeter ports. Edge verified order, preview, size, heading and header-width edits, search and JSON persistence. Width is edited through Edit Data. The standalone Property follows.

SysML Blocks local standalone Property checkpoint, editor 1548e8014f70. Restored the pinned 100x80 stacked card with right-aligned multiplicity, bold name, thin divider, value and additional text. Edge verified order, preview, insertion, edits, search and JSON persistence. Automatic stack reflow remains open. The next Property variant follows.

SysML Blocks local initial-value Property checkpoint, editor 393aa167fe31. Restored the nested 250x160 composition and standalone 100x100 card in pinned order. Edge verified previews, source geometry, containment, initial value edits, search and JSON persistence. Automatic child-row reflow remains open. Property Specific Type follows.

SysML Blocks local Property Specific Type checkpoint, editor 763ec74db699. Restored the pinned 300x70 normal-distribution and 100x70 integer variants with editable captions and values. Edge verified order, previews, thin dividers, insertion, edits, search and JSON persistence. Automatic row reflow remains open. The second Dependency follows.

SysML Blocks local second Dependency checkpoint, editor b7ac34652495. Restored the second pinned 160-unit dashed connector with the open target arrow and the distinct stereotype1 caption. Edge verified order, preview, free and attached placement, multiline editing, both search entries and JSON persistence. The Property connector follows.

SysML Blocks local connector checkpoint, editor 11252c4eae10. Restored the decoded Property, Binding Connector and Bidirectional Connector in pinned order with their source widths, stroke weights and editable captions. Edge verified preview, unmarked ends, free and attached placement, label edits, search and JSON persistence. Exact attached elbow geometry remains open.

SysML Blocks local final connector checkpoint, editor e7f428117d33. Restored Unidirectional Connector with the same unmarked orthogonal geometry and five labels as the source Bidirectional entry. Edge matched all 60 palette names in pinned order and verified previews, free and attached placement, edits, search and JSON persistence for the final four connectors. Detailed geometry and behavior limits remain as recorded above. SysML Ports and Flows follows.

SysML Ports and Flows local first ports checkpoint, editor 886061cf5d55. Restored Port and Port (Conjugated Ports) from the pinned port renderers with separate editable child terminals. Edge verified order, previews, source body and terminal dimensions, containment, right port anchor, child edits, search and JSON persistence. Source inherited paint and caption wrapping remain open. Ports with Flow Properties follows.

SysML Ports and Flows local Ports with Flow Properties checkpoint, editor e16c0e055bee. Restored the pinned 160x80 Port3 geometry, three direction glyphs and editable external terminal captions. Edge verified order, preview, source labels, insertion, lower port anchor, editing, search and JSON persistence. Captions edit as fields on the port. Port (Compartment Notation) follows.

SysML Ports and Flows local Port (Compartment Notation) checkpoint, editor b52c16ba13e8. Restored the pinned 160x70 card with a bold Transmission heading, thin divider, italic ports heading and editable port row. Edge verified order, preview, insertion, edits, source search and JSON persistence. Automatic row reflow remains open. Nested Port follows.

SysML Ports and Flows local Nested Port checkpoint, editor fdac35759d36. Restored the 160x60 pinned body, outer port, three terminal rectangles and four separately editable port captions. Edge verified order, preview, geometry, lower terminal anchor, edits, search and JSON persistence. The terminals are vector geometry with anchor points on one node. Proxy Port follows.

SysML Ports and Flows local Proxy and Full Port checkpoint, editor 4f071a06ec90. Restored both pinned Port1 bodies with a native contained left terminal, multiline stereotype and p1 caption. Edge verified order, previews, dimensions, containment, left anchors, edits, search and JSON persistence. Inherited paint remains open. Flow Property follows.

SysML Ports and Flows local Flow Property checkpoint, editor d03192e6e7d2. Restored the three editable flow rows and source headings in catalog order. The pinned template starts at 200x70 and enables parent resize; the source row heights total 100, which is used as the fixed insertion height so all rows remain visible. Edge verified preview, dimensions, edits, search and JSON persistence. Dynamic stack reflow remains open. Required/Provided Feature follows.

SysML Ports and Flows local Required and Provided Features checkpoint, editor 15cc1dbd1806. Restored the pinned 250x150 cell with separate editable operations and properties rows. Edge verified order, preview, divider, insertion, editing, search and JSON persistence. The source palette requests 200x70 but the cell geometry is 250x150, which is used for insertion. Automatic row reflow remains open. Interface Block follows.

SysML Ports and Flows local Interface Block checkpoint, editor beff46ae17e8. Restored the pinned 200x80 cell with an editable stereotype, name, operation and additional text. Edge verified catalog order, preview, divider, placement, edits, search and JSON persistence. Automatic row reflow remains open. Item Flow follows.

SysML Ports and Flows local Item Flow checkpoint, editor f9429261a637. Decoded the 120x180 composition and restored the engine and transmission as native editable nodes with pinned port rectangles and down glyphs. Edge verified order, preview, vertical connector endpoints, captions, edits, search and JSON persistence. Caption offset and wrapping parity remain open. Item Flow (Item Property) follows.

SysML Ports and Flows local Item Flow (Item Property) checkpoint, editor 3e76baed2c1e. Restored the decoded 140x180 variant with the pinned 20-unit horizontal offset, native engine and transmission nodes and editable torque: Torque caption. Edge verified catalog order, preview, attachment, edits, search and JSON persistence. Exact caption spacing remains open. Item Flow North In follows.

SysML Ports and Flows local directional Item Flow checkpoint, editor 73b252daecb6. Restored the pinned 200x80 North In and East Out variants in order with their source port boxes, arrow paths and editable bold captions. Edge verified previews, insertion, port anchors, editing, search and JSON persistence. Port dimensions scale with the node when resized. The next Item Flow composition follows.

SysML Ports and Flows local structured Item Flow checkpoint, editor 5472638ba69d. Restored the pinned 470x370 composition with two outer blocks, a 470x250 frame, two contained three-port blocks and five native connectors. Edge verified preview, placement, separate port pairs, edits, search and JSON persistence. The dashed elbow starts at an independent waypoint, and source paint inheritance remains open. The next encoded Item Flow follows.

SysML Ports and Flows local standalone Item Flow checkpoint, editor e5876b80ae4a. Restored the two decoded 200x120 left- and right-port blocks in order. Edge verified previews, terminal geometry and anchors, block and terminal edits, search and JSON persistence. The three port captions are editable fields on one node. Interface follows.

SysML Ports and Flows local Interface checkpoint, editor ff2bbf02ffbe. Restored the pinned 200x80 Interface cell with its distinct editable stereotype, name, operation and additional text. Edge verified order, default labels, divider, placement, edits, search and JSON persistence. Automatic row reflow remains open. Required Interface follows.

SysML Ports and Flows local Required and Provided Interface checkpoint, editor 2645004749b1. Restored both pinned 250x60 assemblies with native transmission blocks, contained ports, editable command/data labels, circle and socket markers. Edge verified order, previews, marker shapes, inserted endpoints, edits, search and JSON persistence. Precise source marker shaft shortening and inherited paint remain open. Port, Flow North follows.

SysML Ports and Flows local standalone direction ports checkpoint, editor d4179b10e907. Restored the two pinned 20x20 vertices with renderer-derived arrows and four midpoint anchors. Edge verified order, both glyphs, source sizes, north attachment, stroke edits, search and JSON persistence. Ports follows.

SysML Ports and Flows local Ports composition checkpoint, editor 4730c9e56698. Restored the final pinned palette entry with its 200x140 frame and eight native child ports at source offsets. Edge verified catalog count and last position, preview, arrow types, placement, containment, anchor, editing, search and JSON persistence. Child offsets are fixed when resizing the frame. SysML Constraint Blocks follows.

SysML Constraint Blocks local first stencil checkpoint, editor c1d136fdaa20. Restored the pinned 200x180 Constraint Block with two dividers, italic compartment headings, editable equation and parameters. Edge verified order, preview, size, field edits, source search and JSON persistence. Automatic row reflow remains open. Parametric Diagram follows.

SysML Constraint Blocks local Parametric Diagram checkpoint, editor 88fa0ec24781. Restored the pinned 300x170 par frame, rounded constraint, two editable parameters and native binding edges. Edge verified catalog order, preview, placement, containment, distinct attachment points, edits, search and JSON persistence. Ports scale with the constraint on resize; inherited paint remains open. Constraint Property follows.

SysML Constraint Blocks local final checkpoint, editor 575b7646622f. Decoded both Constraint Property variants and restored the rounded 150x100 and compartmented 150x120 outlines, ports and editable captions. Edge verified the four-entry palette count and final order, both previews, dimensions, parameter edits, search and JSON persistence. Port artwork scales on resize. SysML Activities follows.

SysML Activities local opening checkpoint, editor 13b0cb8b3dc0. Restored Action, Call Behavior Action, Accept Event Action, Time Event, Send Signal Action and Activity Final in pinned order. Edge verified all previews, default geometry, insertion, behavior caption editing, search and JSON persistence. Fixed-size corners and glyphs scale on editor resize. Activity Parameter Node follows.

SysML Activities local parameter and operator checkpoint, editor 5b4d8a5ca27e. Restored Activity Parameter Node and both Control Operator variants in pinned order. Edge verified the three parameter ports, source previews and bounds, lower anchor, caption edits, search and JSON persistence. Parameter port artwork scales with the frame on resize. Decision Node follows.

SysML Activities local Decision Node checkpoint, editor 67e55353756a. Restored the pinned diamond, three native branches, open arrow placement and editable guard captions. Edge verified order, preview, source positions and anchors, guard editing, search and JSON persistence. Exact elbow routing after moving endpoints remains open. Flow Final follows.

SysML Activities local Flow Final checkpoint, editor b6b5744f4814. Restored the pinned 40x40 circle-and-cross with 2-unit strokes, eight anchors, and editable external caption. Edge verified order, preview, geometry, north anchor, editing, search and JSON persistence. Fork Node follows.

SysML Activities local Fork Node checkpoint, editor c83286987b07. Restored the pinned 4x80 bar and five native 3-unit connectors with open arrows. Edge verified order, preview, insertion, five attachment points, caption editing, search and JSON persistence. Exact elbow routing after moving endpoints remains open. Initial Node follows.

SysML Activities local Initial Node checkpoint, editor bc7a72b8c608. Restored the pinned 40x40 solid ellipse, stroke-linked fill, 2-unit stroke, editable external caption and continuous ellipse perimeter. Edge verified order, preview, geometry, axial and off-axis attachment, edit, search and JSON persistence. Join Node follows.

SysML Activities local Join Node checkpoint, editor 5892bdd8bb67. Restored the decoded 4x80 bar, four incoming open arrows and one outgoing open arrow with pinned 3-unit strokes. Edge verified order, previews, insertion, anchor positions, join constraint editing, search and JSON persistence. Exact elbow routing after moving endpoints remains open. Is Control follows.

SysML Activities local Is Control checkpoint, editor e70f775d1700. Restored the decoded rounded action, two tabs, native incoming and outgoing connectors, and editable control captions. Edge verified order, preview, attachment points, editing, search and JSON persistence. Shared branch insertion now uses explicit template geometry.

SysML Activities local Is Stream checkpoint, editor f293e9d4c6ff. Restored both decoded action variants in source order, with unfilled tabs and editable stream captions on the first, and filled tabs and unlabeled connectors on the second. Edge verified previews, port fill, native branches, caption edits, search and JSON persistence. The Is Stream activity frame follows.

SysML Activities local Is Stream frame checkpoint, editor 184490b1d40c. Edge verified the pinned frame and tab geometry, midpoint attachment, editable stream constraint, search and JSON persistence.

SysML Activities local Local Pre- and Postconditions checkpoint, editor c64201c3ddc0. Restored the decoded folded notes and rounded action as three editable nodes with two attached arrowless elbows. Edge verified catalog order, preview geometry, insertion bounds, attached movement, caption editing, search and JSON persistence. Next is Merge Node.

SysML Activities local Merge Node checkpoint, editor 258d693d415c. Restored the pinned 40x40 diamond, two incoming side branches and one outgoing lower branch with open arrowheads. Edge verified order, preview, attached movement, editable upper caption, search and JSON persistence. Next is No Buffer.

SysML Activities local No Buffer checkpoint, editor 9de0f451e567. Restored the pinned 120x60 action with two unfilled side ports and separately editable noBuffer connector labels. Edge verified catalog order, previews, directional arrows, attachment points, independent edits, search and JSON persistence. Next is Object Node.

SysML Activities local Object Node checkpoint, editor afb3ad09c278. Restored both pinned variants in order. Edge verified the native object rectangle and action ports, editable multiline object and pin captions, connection anchors, search and JSON persistence. Next is Optional.

SysML Activities local Optional checkpoint, editor 601b1cf1d761. Restored the pinned action with two editable stereotype connectors and the activity frame with its bold act caption and editable external stereotype. Edge verified catalog order, previews, native edges, frame attachment, edits, search and JSON persistence. Next is Overwrite.

SysML Activities local Overwrite checkpoint, editor b55c6476e736. Restored the pinned action with two editable overwrite stereotype connectors. Edge verified order, preview, ports, arrow direction, attachment, independent label edits, search and JSON persistence. Next is Parameter Set.

SysML Activities local Parameter Set checkpoint, editor d0698866e290. Restored the pinned rounded action and activity frame, including fixed port dimensions and anchor offsets and the frame height threshold. Edge verified source order, previews, insertion, resize behavior, caption editing, search and JSON persistence. Next is Probability.

SysML Activities local Probability checkpoint, editor f2f11e4c8dd3. Restored both decoded variants, fixed port details and anchor offsets, and two independently editable multiline annotations on each variant. Edge verified catalog order, previews, resize geometry, anchors, independent edits, search and JSON persistence. Next is Rate.

SysML Activities local Rate checkpoint, editor 889ff8788c8d. Restored the four stacked Object Node variants, activity frame and action with two attached Rate connectors in pinned source order. Edge verified six previews, native bounds, frame attachment, independent caption and multiline connector edits, search and JSON persistence. Next is Control Flow.

SysML Activities local Control Flow checkpoint, editor f9ebda8dce53. Restored the pinned solid and dashed variants, each with two editable actions and one native open-arrow connector. Edge verified catalog order, geometry, dash and arrow styling, attachment at both ends after movement, editing, search and JSON persistence. Next is Object Flow.

SysML Activities local Object Flow checkpoint, editor 7cc37ea49169. Restored the pinned three-node flow, paired port flow and both standalone port variants in order. Edge verified geometry, fixed port size on resize, source anchor offsets, attached arrow movement, editing, search and JSON persistence. The connector-based Probability entry follows.

SysML Activities local Probability branches checkpoint, editor 49445e0ec590. Restored the decoded decision, action and object variants with native edges and editable probability labels. Edge verified catalog order, previews, exact branch exits, movement and resizing, label edits, search and JSON persistence. Next is the standalone Rate connector.

SysML Activities local standalone Rate connector checkpoint, editor aa2699e02918. Restored the pinned straight open-arrow edge and four-line default label. Edge verified source order, free insertion, native attachment, multiline edits, search and JSON persistence. Next is In Block Definition Diagrams, Activity, Association.

SysML Activities local Activity Association checkpoint, editor b7c87bb847e1. Restored the pinned bdd frame, four nested editable rectangles, and the diamond and plain native associations with source captions. Edge verified catalog order, previews, nesting, linked movement, multiline edits, search and JSON persistence. Next is Activity Partition.

SysML Activities local Activity Partition checkpoint, editor 15c55213e44b. Restored the pinned rotated 3-unit rails and 2-unit rounded action with source labels. Edge verified both previews, catalog order, rotation, bounds, anchors, caption editing, search and JSON persistence. Next is Interruptible Activity Region.

SysML Activities local Interruptible Activity Region checkpoint, editor 7610437f7209. Restored the pinned dashed region and editable caption with an attached exit using the pinned lean-map zigzag geometry. Edge verified order, preview, native IDs, rerouting on movement, editing, search and JSON persistence. Next is Structured Activity Node.

SysML Activities local Structured Activity Node checkpoint, editor fe42ce58f130. Restored the last pinned entry with its dashed rounded boundary and editable top caption. Edge verified geometry, attachment point, editing, search and JSON persistence, and confirmed all 51 Activity palette entries render vector previews. Next palette is SysML Interactions.

SysML Interactions local Sequence Diagram checkpoint, editor 8cbeb37c462f. Restored the first pinned entry with its 160x80 frame, 95-unit tab and bold sd prefix. Edge verified palette order, geometry, anchor, title and tab width edits, search and JSON persistence. Next is Lifeline.

SysML Interactions local Lifeline checkpoint, editor 462053641960. Restored the pinned 160x60 header and attached dashed stem with a fixed bottom-center exit. Edge verified order, preview, geometry, resizing and movement, heading edits, search and JSON persistence. Next is Execution Specification.

SysML Interactions local Execution Specification checkpoint, editor b0988dfe44ab. Restored both decoded variants with independently editable header and execution node and attached dashed stems. Edge verified order, geometry, movement, captions, search and JSON persistence. Next is Interaction Use.

SysML Interactions local Interaction Use checkpoint, editor 8abbd6115810. Restored the pinned 160x60 frame, 40-unit tab, bold ref caption and centered Interaction3. Edge verified order, defaults, resize alignment, attachment, independent caption and tab edits, search and JSON persistence. Next is Combined Fragment.

SysML Interactions local Combined Fragment checkpoint, editor a3758478145a. Restored the pinned sequence and alt frames, three lifelines, dashed operand divider, and native message connectors with distinct editable guards and captions. Edge verified catalog order, previews, nesting, seven edges, attached movement, edits, search and JSON persistence. Next is State Invariant / Continuations.

SysML Interactions local State Invariant / Continuations checkpoint, editor 6e2c1f28c9f9. Restored the decoded :Y header, resizable continuation capsule, bold editable condition and native attached dashed stems. Edge verified order, geometry, resize, attachments, editing, search and JSON persistence. Next is Coregion.

SysML Interactions local Coregion checkpoint, editor c69af2f571f6. Restored the pinned brackets, lifeline, junctions and two editable incoming dashed messages. Edge verified order, preview, geometry, attached movement, message edits, search and JSON persistence. Next is Creation/Destruction Event.

SysML Interactions local Creation/Destruction Event checkpoint, editor 807dfeedb670. Restored two editable participants, the activation bar, native messages and dashed stem ending in the pinned X marker. Edge verified order, preview, six attached edges, marker, movement, edits, search and JSON persistence. Next is Duration Constraint.

SysML Interactions local Duration Constraint checkpoint, editor 8265ddd80f22. Restored the pinned rotated dimension, dashed User lifeline and three editable native messages. Edge verified order, preview, source endpoints, movement, duration and message edits, search and JSON persistence. Next is Time Constraint.

SysML Interactions local Time Constraint checkpoint, editor 9e1e684b57e7. Restored both dashed lifelines, the two native messages, and editable timing constraint and observation. Edge verified source order, preview, endpoints, shared-junction movement, edits, search and JSON persistence. Next is Message.

SysML Interactions local Message checkpoint, editor 91e72e3d1ad6. Restored the pinned editable participant headers, dashed lifelines, asynchronous and synchronous calls, and dashed reply. Edge verified source order, geometry, arrow styles, movement, label editing, search and JSON persistence.

SysML Interactions local connector checkpoint, editor c8cb5a66b768. Restored Lost Message, Found Message and General Ordering in pinned order. Edge verified 15 catalog entries, source markers and dash, free insertion, native attachment, editing, search and JSON persistence. Next palette is SysML State Machines.

SysML State Machines local Choice Pseudo State checkpoint, editor f5787d95b062. Restored the pinned rhombus, incoming edge, and two outgoing guards as native edges with editable labels. Edge verified catalog order, preview, direction, movement, editing, search and JSON persistence. Next is Composite State.

SysML State Machines local Composite State checkpoint, editor 6ce16102a15e. Restored both pinned variants with a fixed tab, editable nested states, and attached transitions. Edge verified catalog order, previews, geometry on resize, nesting, connection points, movement, caption edits, search and JSON persistence. Next is Entry Point.

SysML State Machines local Entry Point checkpoint, editor 31275a1b92e2. Restored the pinned 20x20 hollow circle with continuous ellipse perimeter, fixed-size canvas handles and editable lower-left caption. Edge verified order, geometry, anchors, edit, search and JSON persistence. Next is Exit Point.

SysML State Machines local Exit Point checkpoint, editor 986acff60b4b. Restored the pinned 20x20 crossed circle, eight anchors and editable upper-right caption. Edge verified order, preview, fixed-size handles, anchor, edits, search and JSON persistence. Next is Final State.

SysML State Machines local Final State checkpoint, editor 6bfed0cd6376. Restored the 40x40 ring, fixed 5-unit inset, eight anchors and optional editable caption on a white backing. Edge verified catalog order, previews, resize, anchors, caption edits, search and JSON persistence. Next are Deep and Shallow History.

SysML State Machines local History checkpoint, editor 3a5ba8edb6f5. Restored Deep and Shallow History in pinned order with 40x40 outlines, editable H* and H labels at 18 units, and continuous ellipse anchors. Edge verified previews, bounds, anchors, editing, search and JSON persistence. Next is Initial Pseudo State.

SysML State Machines local Initial and Junction Pseudo State checkpoint, editor 0baaacaf2344. Restored both pinned 40x40 solid ellipses in order with stroke-linked fill, continuous perimeter and white text. Edge verified previews, geometry, anchors, editing, search and JSON persistence. Next is Receive Signal Action.

SysML State Machines local Actions checkpoint, editor 459fe480af26. Restored Receive Signal Action, Send Signal Action and Action in pinned order. Edge verified the mirrored notch, send point, rectangle, source defaults, anchors, resize geometry, editing, search and JSON persistence. Next is Region.

SysML State Machines local Region checkpoint, editor 00bce7b2eb3b. Restored the pinned rounded region, fixed double-stroke tab and dashed central divider. Edge verified order, preview, resizing, anchors, caption editing, search and JSON persistence. Next is Simple State.

SysML State Machines local Simple State and State List checkpoint, editor e848f231e4aa. Restored the pinned simple, compartment and comma-separated list variants. Edge verified catalog order, previews, defaults, the resized divider, independent action edits, search and JSON persistence. Next is State Machine.

SysML State Machines local State Machine checkpoint, editor 775f7f79a8ec. Restored the pinned rounded body, fixed exit-ring geometry, source anchors, and independently editable name and exit caption. Edge verified order, preview, resizing, attachment point, edits and JSON persistence. Next is Terminate Node.

SysML State Machines local final checkpoint, editor 76e734639ef0. Restored Terminate Node, Submachine State and Transition in order. Edge verified 21 catalog entries, source previews and anchors, native Transition attachment, multiline edits, search and JSON persistence. Next palette is SysML Use Cases.

SysML UseCases local Use Case checkpoint, editor e80c354fea60. Restored both pinned ellipses in order with bold names and editable extension point fields. Edge verified geometry, attachment, edits, search and JSON persistence. Next is Actor.

SysML UseCases local Actor checkpoint, editor e86db236bb51. Restored the pinned 30x60 UML actor and 80x40 stereotype card. Edge verified order, previews, geometry, attachment, independent caption edits, search and JSON persistence. Next is Subject.

SysML UseCases local Subject and connector checkpoint, editor 0bdf035c488e. Restored the pinned Subject rectangle and Communication Path, Include and Extend in order. Edge verified previews, title style, native attachment, label editing, search and JSON persistence. Next is Extend with Condition.

SysML UseCases local final checkpoint, editor fc6c3d531661. Restored pinned Extend with Condition (editable folded note plus two dashed native edges) and hollow-arrow Generalization. Edge verified the 10-entry order, previews, attachment movement, edits, search and JSON persistence. Next is SysML Allocations.

SysML Allocations local opening checkpoint, editor 2f0d4440f224. Restored the pinned Allocated Stereotype and Allocation derived properties (Block) with editable multiline name and from/to fields. Edge verified order, previews, geometry, edits, search and JSON persistence. Next is Allocation derived properties (Comment).

SysML Allocations local Comment checkpoint, editor defeabe76ca8. Restored the pinned folded comment, editable allocated-from and allocated-to annotations, element rectangle and attached dashed link. Edge verified order, previews, geometry, movement, editing, search and JSON persistence. Next is Allocation derived properties (Internal Block Diagram).

SysML Allocations local Internal Block Diagram checkpoint, editor 37c53e4c4b96. Restored the pinned 250x160 block and independent 210x80 nested part with editable allocation properties. Edge verified order, preview, native nesting and move membership, independent edits, search and JSON persistence. Next is Allocation derived properties (Activity Diagram).

SysML Allocations local Activity Diagram checkpoint, editor 0288b736d480. Restored the pinned rounded activity and its editable name and allocatedTo fields. Edge verified order, geometry, connection points, resizing, edits, search and JSON persistence. Next is Activity Partition.

SysML Allocations local Activity Partition checkpoint, editor e5c798440b81. Restored the pinned allocation frame and bold capsule at x65 y70 as independently editable sibling nodes. Edge verified order, geometry, independence, edits, search and JSON persistence. Next is General Allocation.

SysML Allocations local closing checkpoint, editor 317ab3c97c77. Restored Allocation (General) with editable Client and Supplier and a native dashed allocation connector. Edge verified all seven entries in order, preview, attachment, movement, edits, search and JSON persistence. Next is SysML Requirements.

SysML Requirements local opening checkpoint, editor e92e5cda61e0. Restored Requirement Diagram, Requirement and Test Case in pinned order. Edge verified previews, native bounds, independent field edits, search and JSON persistence. Next is Requirement Containment Relationship.

SysML Requirements local Containment Relationship checkpoint, editor ba2afc56eb18. Restored the pinned Parent and two Child rectangles and native orthogonal containment connectors. Edge verified order, previews, nesting topology, attached movement, editing, search and JSON persistence. Next is Copy Dependency.

SysML Requirements local Copy Dependency checkpoint, editor c428893197cc. Restored the pinned Slave and Master requirements and native dashed copy edge. Edge verified order, preview, attachment, movement, label editing, search and JSON persistence. Next is Master Callout.

SysML Requirements local Master Callout checkpoint, editor 97e2f069edb4. Restored the pinned folded Master note and editable Slave requirement with a native dashed link. Edge verified order, previews, native attachment, link movement, multiline edits, search and JSON persistence. Next is Derive Dependency.

SysML Requirements local Derive Dependency checkpoint, editor 66c9e6638f6e. Restored the pinned Client and Supplier nodes with a native dashed deriveReq edge. Edge verified order, previews, attachment, movement, editing, search and JSON persistence. Next is Derive Callout.

SysML Requirements local Derive Callout checkpoint, editor fa0bdee16294. Restored both pinned folded-note layouts and native dashed links in order. Edge verified previews, geometry, connector movement, multiline edits, search and JSON persistence. Next is Satisfy Dependency.

SysML Requirements local Satisfy Dependency checkpoint, editor da171713075f. Restored the pinned NamedElement and Supplier requirement with an editable dashed satisfy edge. Edge verified catalog order, preview, connector direction, movement, edits, search and JSON persistence. Next is Satisfy Callout.

SysML Requirements local Satisfy Callout checkpoint, editor 3e430c71c956. Restored both pinned Satisfies and SatisfiedBy layouts with editable notes and native dashed links. Edge verified catalog order, previews, movement, editing, search and JSON persistence. Next is Verify Dependency.

SysML Requirements local Verify checkpoint, editor 85dd518a7b4c. Restored Verify Dependency and both Verify Callout variants from their pinned templates. Edge verified order, previews, native attachment, movement, multiline edits, search and JSON persistence. Next is Refine Dependency.

SysML Requirements local Refine checkpoint, editor e3c47514595d. Restored Refine Dependency and both pinned Refine Callout layouts. Edge verified source order, previews, native attachment, movement, multiline editing, name search and JSON persistence. Next is Trace Dependency.

SysML Requirements local Trace checkpoint, editor 0e600344099e. Restored Trace Dependency and both adjacent callouts, retaining the pinned Refine Callout title for the TracedFrom variant. Edge verified source order, previews, native attachment, movement, edits, search and JSON persistence.

SysML Profiles local opening checkpoint, editor d407fae93648. Restored Stereotype, Metaclass, Profile and Model Library in pinned order. Edge verified previews, native bounds, fixed tab on resize, multiline edits, search and JSON persistence. Next is Extension.

SysML Profiles local closing checkpoint, editor 890dbe7d0a73. Restored Extension, Generalization, Profile Application, Metamodel Reference and Unidirectional Association from pinned templates. Edge verified nine entries, previews, marker distinction, native edges, movement, editing, search and JSON persistence. Next is SysML Stereotypes.

SysML Stereotypes local opening checkpoint, editor 658e75306bbf. Restored both pinned Stereotype Note variants with editable note fields, native connectors and an editable path name in the paired variant. Edge verified order, previews, topology, editing, search and JSON persistence. Next is Stereotype (Node).

SysML Stereotypes local Node and Compartment checkpoint, editor 8b6150e736aa. Restored the pinned multiline Node and 400x100 Compartment with independently editable rows. Edge verified order, previews, label and field editing, search and JSON persistence. Next is Stereotype (Edge).

SysML Stereotypes local closing checkpoint, editor ee07540dae6a. Restored the pinned Edge and compact Compartment entries. Edge verified six entries, previews, native direction, multiline label edits, compartment edits and JSON persistence.

Value Stream Mapping local opening checkpoint, editor b82602df6c23. Restored the pinned Boat Shipment vector and decoded five-row Data Box with editable fields. Edge verified catalog order, previews, geometry, boat anchor, data edits, search and JSON persistence. Next is Customer/Supplier.

Value Stream Mapping local Customer/Supplier checkpoint, editor 14ece0c6a72a. Restored the pinned sawtooth outline, source connection points and editable company caption. Edge verified order, geometry, attachment, editing, search and JSON persistence. Next is Dedicated Process.

Value Stream Mapping local Process checkpoint, editor 57cd16f3adde. Restored Dedicated and Shared Process with editable source captions, a fixed header divider and pinned shared hatching. Edge verified order, previews, resizing, edits, search and JSON persistence. Next is Workcell.

Value Stream Mapping local Workcell and Inventory Box checkpoint, editor 17f7b62cf976. Restored the pinned notched Workcell and triangular Inventory Box with its vector I mark. Edge verified order, geometry, anchors, caption edits, search and JSON persistence. Next is Push Arrow.

Value Stream Mapping local Push Arrow checkpoint, editor 92fc71e44afe. Restored the pinned striped shaft, filled tip and source anchors. Edge verified order, geometry, resizing, label edit, search and JSON persistence. Next is Supermarket.

Value Stream Mapping local Supermarket checkpoint, editor ca37407e05ad. Restored the pinned open-sided shelves, 60x100 bounds and perimeter connection points. Edge verified order, preview, resized attachment, caption editing, search and JSON persistence. Next is Material Pull.

Value Stream Mapping local FIFO Lane checkpoint, editor 74e037be8eda. Restored the pinned 100x50 lane, fixed-height caption band, three stock markers, 12 anchors and editable maximum capacity. Edge verified palette order, preview, resizing, attachment, capacity editing, search and JSON round trip. Next is Safety Stock.

Value Stream Mapping local Safety Stock checkpoint, editor b56227645e4d. Restored the pinned 40x100 outline, runs at 34 and 66 percent of height, two-pixel strokes and 16 perimeter anchors. Edge verified palette order, preview, resizing, attachment, caption editing, search and JSON round trip. Next is Truck Shipment.

Value Stream Mapping local Truck Shipment checkpoint, editor 221849bb0f22. Restored both pinned body panels, wheels, 12 anchors and the separately editable nested delivery schedule. Edge verified order, preview, composition, attachment, editing, search and JSON round trip. Next is Production Control.

Value Stream Mapping local schedule checkpoint, editor 278de6dd82c2. Restored Production Control and Other Information with pinned two-pixel outlines, 100x70 bounds, multiline captions and 16 perimeter anchors each. Edge verified palette order, both previews and defaults, resized attachment, caption editing, search and JSON round trip. Next is Go See Production Scheduling.

Value Stream Mapping local Go See Production Scheduling checkpoint, editor 0f0328a95b30. Decoded lean_mapping.xml from the pinned stencil bundle and restored the binocular geometry, 92x60 palette bounds and six authored anchors. Edge verified order, preview, resizing, attachment, caption editing, search and JSON round trip. Next is Kaizen Lightening Burst.

Value Stream Mapping local Kaizen Lightening Burst checkpoint, editor b7d8893d625c. Restored the pinned scalloped outline, eight connection points and the 74x24 independently editable rectangle from the palette composition. Edge verified palette order, preview, nested insertion, attachment, editing, search and JSON round trip. Next is Kanban Post.

Value Stream Mapping local Kanban Post and Load Leveling checkpoint, editor 8b842769e89a. Restored both pinned vectors in order, including their source view dimensions and all eight anchors each. Edge verified previews, insertion, resizing, attachment, label editing, search and JSON round trip. Next is Move by Forklift.

Value Stream Mapping local Move by Forklift and MRP/ERP checkpoint, editor 837f9861f1b3. Restored both pinned vectors in order, including the forklift one-pixel roof, MRP/ERP cylinder, and all twelve source anchors. Edge verified previews, insertion, resizing, attachment, label editing, search and JSON round trip. Next is Operator.

Value Stream Mapping local Operator, Quality Problem and Verbal Information checkpoint, editor 9a245d67b0db. Restored pinned geometry, 22 source anchors and editable Quality Problem caption with its bold 24 px default. Edge verified order, previews, insertion, resized attachment, editing, search and JSON round trip. Next is FIFO Sequence.

Value Stream Mapping local FIFO Sequence checkpoint, editor 3ea7f0b50af6. Restored the pinned rails, interrupted arrow, editable 20 px FIFO caption and 12 source anchors. Edge verified order, preview, insertion, resizing, attachment, editing, search and JSON round trip. Next is Production Kanban.

Value Stream Mapping local Production and Withdrawal Kanban checkpoint, editor 2a66ea29e318. Restored pinned cards, dashed routing, withdrawal hatching, editable captions and fixed-pixel anchor offsets. Edge verified both in palette order, including previews, resizing, attachment, editing, search and JSON round trip. Next is Signal Kanban.

Value Stream Mapping local Signal Kanban and Sequenced Pull Ball checkpoint, editor efe21c8666c4. Restored the pinned signal triangle, dashed route and fixed attachment offsets plus the pull ball rings and eight authored anchors. Edge passed preview, insertion, resize, attachment and JSON checks, plus caption editing for all three Kanban cards. Next is Rail Shipment.

Value Stream Mapping local Rail Shipment and Air Freight checkpoint, editor d97e414739d1. Restored the pinned rail geometry and all aircraft path operations with 20 authored anchors across both templates. Edge verified order, previews, insertion, resized attachment, editing, search and JSON round trip. Next is Warehouse.

Value Stream Mapping local Warehouse checkpoint, editor 615f7d3cdb0b. Restored the pinned 100x60 geometry, 16 perimeter anchors and width-based circular door handle. Edge verified palette order, preview, resizing, attachment, label editing, search and JSON round trip. Next is Timeline.

Value Stream Mapping Timeline geometry checkpoint, editor e8d6e3e9b432. Edge verified palette order, source defaults, resized path, step editing through Edit Data and JSON persistence. The six source drag handles remain to be implemented before moving to Cross-Dock.

Value Stream Mapping Timeline handle checkpoint, editor a891fac95031. Added six selected-shape handles with bounded horizontal offsets, vertical level switching and existing undo transaction support. Edge verified all six controls, dispatched drag events and JSON persistence. Next is Cross-Dock.

Value Stream Mapping local Cross-Dock and Orders checkpoint, editor f5b9a0c558ad. Restored pinned routing arcs, stacking strokes, editable Orders label and 32 authored anchors. Edge verified order, previews, insertion, resizing, attachment, caption editing, search and JSON persistence. Next is Batched Kanban.

Value Stream Mapping local Batched Kanban and Control Center checkpoint, editor 196ba3e8491a. Edge verified palette order, pinned outlines, fixed card offsets and minimum span, resized attachment, label editing, search and JSON round trip. Next is Shipments.

Value Stream Mapping local Shipments checkpoint, editor c897f517707c. Restored the pinned flex-arrow entry as a native connector. Edge verified palette order, preview, insertion, endpoint movement, search and JSON persistence. Next is Manual Information.

Value Stream Mapping local Manual and Electronic Information checkpoint, editor c22df0eae168. Restored both native information-flow edges from the pinned renderer, with the default Daily and Monthly captions. Edge verified the closing palette order, both previews, moving endpoints, caption editing, search and JSON persistence. The local palette now contains 40 entries.

Value Stream Mapping palette inventory audit passed in Edge. Evaluated the pinned Sidebar-LeanMapping.js registration and compared all 40 ordered names against rendered buttons. Every entry had an SVG preview. This audit covers inventory and preview presence, with per-stencil behavior recorded above. Next menu is Data Flow Diagram. Its pinned Sidebar-DFD.js has 24 direct entries and one External Entity composite. Current code uses a single External Entity outline, while the pinned template includes an independently editable Id child. Audit the DFD entries in source order.

Data Flow Diagram opening checkpoint, editor 0dd7e7a9f1be. Compared Start / End, Activity, Decision and Reference to pinned Sidebar-DFD.js and mxDFD.js. Restored source dimensions, Start geometry and dynamic anchors, plus Decision and Reference perimeters. Edge verified opening order, previews, insertion, resized Start, attachments and JSON persistence. Next is Product / Result.

Data Flow Diagram Product / Result and Order / Command checkpoint. Edge verified pinned order, proportional parallelogram, fixed 15 px manual-input slant, resized connector attachment and JSON round trip. Next is Information / Data Carrier / SOP.

Data Flow Diagram document, south triangle and archive checkpoint. Edge verified mirrored document preview and insertion, pinned triangle and archive paths, resized attachment and JSON persistence. Next is Check.

Data Flow Diagram Check and Check 2 checkpoint. Restored the pinned proportional hexagon, height-dependent Check 2 inset, separate chevron stroke and authored anchors. Edge verified palette order, previews, distinct resize behavior, attachment and JSON round trip. Next is Data Process.

Data Flow Diagram Data Process and state checkpoint. Restored ellipse attachment for the four adjacent symbols, pinned resize-dependent double ring and editable Stop State stroke default. Edge verified order, previews, dimensions, aspect settings, attachment, resizing and JSON round trip. Next is Data Store.

Data Flow Diagram open Data Store variants and Data Store with ID checkpoint. Restored source fill and strokes, fixed 30 px ID divider, left-aligned text and eight authored ID store anchors. Edge verified order, previews, bounds, resize, attachment, label editing and JSON persistence. Next is Entity.

Data Flow Diagram Entity checkpoint. Restored the 20 px swimlane header, white default, editable header text and native containment with vertical stacking on insertion. Edge verified preview, width matching, container growth, caption editing and JSON persistence. Reordering existing rows by drag remains unverified. Next is Object.

DFD Object, Oval Process and cylindrical Data Store checkpoint. Verified source cloud and ellipse, restored cylinder curves and resize cap, and added pinned attachment points. Edge verified ordered previews, insertion bounds, resized rim, attachment and JSON round trip. Next is External Entity.

DFD External Entity checkpoint. Restored the pinned beveled outline, shading, fixed-offset anchors and independently editable nested Id rectangle. Edge verified preview, insertion, child linkage, resize, attachment, editing and JSON persistence. Next is Loop.

DFD closing entries checkpoint. Restored Loop's pinned arcs and six anchors and converted the final Directional Connector into a native edge with a classic arrowhead. Edge verified the 25-entry palette count, closing order, previews, resized Loop attachment, movable connector endpoint and JSON persistence. Next is the full DFD inventory comparison before UML.

DFD full-palette audit passed in local Edge. Evaluated pinned Sidebar-DFD.js and compared all 25 ordered display names, preserving the three Data Store variants, all preview presence, all source insertion dimensions, the composite child and the final edge endpoints. The combined diagram passed JSON validation. Next menu is UML.

Pinned UML source is src/main/webapp/js/grapheditor/Sidebar.js, addUmlPalette. Its first entries are Object, Interface and a composite Class, while the local legacy UML list starts with Actor. Start with Object and keep the existing UML 2.5 menu separate.

UML Object and Interface checkpoint. Restored the first two pinned entries, 110x50 insertion dimensions, object caption and separately editable stereotype and bold interface name. Edge verified order, preview, insertion, editing and JSON. Next is the composite Class.

UML Class checkpoint. Restored the pinned 160x90 Classname swimlane, 26 px header and nested field, divider and method. Edge verified preview, composition, moving-shape membership, independent row edits and JSON persistence. Class collapse and child reflow on parent resize remain open before moving to Class 2.

UML Class interaction checkpoint. Added mouse and keyboard collapse and expansion with persisted expanded height, child visibility and width reflow on canvas resize. Edge verified collapse, expansion, JSON, independent row edits, and simulated pointer resize and cancellation. Next is Class 2.

UML Class 2 checkpoint. Restored the pinned 140x110 transparent swimlane with an unbolded title and three independently editable field rows. Edge verified ordered previews, insertion of both Class variants, collapse, expansion, row editing and JSON persistence. Next is Item 1.

UML Item 1 and Item 2 checkpoint. Restored source sizing, captions, east/west anchors and Item 2's pinned stencils/clipart/Gear_128x128.png (104x122 intrinsic, 16x16 configured). Edge verified order, asset decoding, insertion, attachment, editing and JSON round trip. Next is Divider.

UML Divider, Spacer and Title checkpoint. Restored the three ordered entries and pinned dimensions, one-pixel divider stroke, transparent spacer, bold centered editable title and its side anchors. Edge verified previews, insertion, attachment, editing, source-tag search and JSON. Next is Component.

UML Component checkpoint. Restored the first Component variant with editable annotation and name, the pinned module badge and its parent-relative placement. Edge verified preview, insertion, simulated resize and cancellation, editing and JSON. Next is the Component variant with attributes.

UML Component with Attributes checkpoint. Restored the pinned named section, divider, two independently editable attributes and separate component badge at the source-relative offset. The pinned module and component badge formulas coincide at these 20x20 dimensions. Edge verified both Component variants, including preview, insertion, simulated resize/cancel, field editing and JSON persistence. Next is Block.

UML Block checkpoint. Restored the pinned south-facing cube, 10 px bevel, rotated anchors and editable underlined label. Edge verified its ordered preview, dimensions, resize, attachment, editing and JSON persistence. Next is Module.

UML Module checkpoint. Restored the pinned 100x50 standalone Module, fixed tab geometry, resize-sensitive anchors and editable caption. Edge verified ordered preview, insertion, resized geometry, tab attachment, editing and JSON. Next is Package.

UML Package checkpoint. Restored the pinned 70x50 package, fixed left 40x14 tab, bold editable caption and source tab anchors. Edge verified ordered preview, insertion, resized geometry, attachment, editing and JSON. Next is Object with Attributes.

UML Object with Attributes checkpoint. Restored the second pinned Object entry with its underlined bold heading, divider and three independently editable fields. The internal key distinguishes it from the first Object while retaining the source display name. Edge verified ordered preview, insertion, edits and JSON persistence. Next is Entity.

UML Entity checkpoint. Restored the pinned 180x90 Entity, shaded table heading, and independently editable table name, key and field cells with the source defaults. Edge verified order, preview, editing and JSON persistence. Next is the following Object entry in the pinned sidebar.

UML Class 3, Class 4 and Class 5 checkpoint. The first entries after Entity use object-instance search tags but are displayed as Class 3–5 in the pinned source. Restored all three in order with distinct divider layouts and editable names, plus Class 5's independent field and method. Edge verified previews, dimensions, editing and JSON round trip.

UML Interface 2 checkpoint. Restored the pinned 190x140 interface with italic stereotype, bold name, two fields, two methods and two dividers. Edge verified order, preview, insertion, independent editing and JSON persistence. Next is Provided/Required Interface.

UML Provided/Required Interface and standalone Required Interface checkpoint. Restored the pinned quadratic sockets, stroke-dependent ball inset, side anchors and editable captions. Edge verified order, previews, 20x20 and 10x20 insertion bounds, attachment, edits and JSON. Next is the separate encoded Required Interface template.

UML Required Interface connector checkpoint. Decoded the second Required Interface template and restored the native edge, left-pointing half-circle marker and source terminal positions using native waypoints. Edge verified palette order, preview, movable endpoint and JSON round trip. Next is Lollipop Notation.

UML Lollipop Notation checkpoint. Decoded the pinned 40x10 composite and restored both native connector segments, half-circle and 10 px oval marker, and shared movable center waypoint. Edge verified palette order, preview, linked movement and JSON round trip.

UML Boundary Object, Entity Object and Control Object checkpoint. Restored source order, dimensions, geometry and editable captions. Edge verified previews, insertion, Entity ellipse attachment, caption editing and JSON persistence. Next is Actor.

UML Actor and Use Case checkpoint. Restored the ordered 30x60 Actor with source body and eight connection points, and 140x70 Use Case with ellipse attachment. Edge verified both previews, labels, insertion, attachment, editing and JSON persistence. Next is Start.

UML Start checkpoint. Restored the pinned inset black marker, red outline and native red outgoing transition with an open head. Edge verified palette order, preview, insertion, movement of the free endpoint and JSON persistence.

UML Activity checkpoint. Restored the pinned rounded 120x40 Activity, source colors, editable label and red connector with an open head. Edge verified ordered preview, insertion, movable endpoint and JSON round trip. Next is Composite State.

UML Composite State checkpoint. Restored the pinned rounded state, fixed header, nested editable Subtitle and native red transition. Edge verified order, preview, insertion, subtitle editing, transition attachment and JSON round trip. Next is Condition.

UML Condition checkpoint. Restored the pinned 80x40 diamond, red open-arrow yes/no branches, authored endpoint directions and editable labels. Edge verified palette order, preview, insertion, branch attachment, independent caption editing and JSON round trip. Next is Fork.

UML Fork/Join and End checkpoint. Restored the pinned red six-pixel bar with native outgoing transition and the End state with separate inner and outer rings. Edge verified order, previews, insertion dimensions, attachment, free endpoint movement and JSON. Next is Lifeline.

UML Lifeline checkpoint. Restored the pinned 100x300 lifeline with 40 px header, dashed stem and editable :Object label. Edge verified preview, insertion, clamped stem attachment, horizontal connecting route for overlapping lifelines, editing and JSON. Full sequence waypoint and self-message behavior remain pending. Next is Actor Lifeline.

UML participant lifelines checkpoint. Restored Actor, Boundary, Entity and Control lifelines in source order after standard Lifeline. They share the 40 px head area, dashed stem and horizontal routing. Edge verified all five previews and insertion dimensions, participant label edits, horizontal stem attachment and JSON. Next is Frame.

UML Frame checkpoint. Restored the source frame and title tab, transparent body, and editable heading text and tab dimensions through Edit Data. Edge verified palette order, preview, resizing and JSON. The upstream direct tab-size handle remains pending. Next is Destruction.

UML Destruction checkpoint. Restored the pinned 30x30 cross, three-pixel stroke, center anchor and placement on a lifeline stem. Edge verified order, preview, insertion, lifeline membership, attachment and JSON. Next is Activation Bar.

UML Found Message checkpoint. The pinned entry after Destruction is Found Message, a 10x80 activation bar with a native incoming dispatch edge, oval source marker and block arrow. Edge verified order, preview, editable message caption, lifeline placement and JSON persistence. Continue at the next activation/message composite in the pinned sidebar.

UML Synchronous Invocation checkpoint. Restored the pinned 10x80 activation bar with native dispatch and dashed return messages attached at source heights. Edge verified order, preview, node/edge topology, independent return caption editing and JSON persistence. Next is Self Call.

UML Self Call checkpoint. Restored pinned activation placement, source point, 30 px loop and native connector with editable label. Edge verified order, preview, insertion, movable source, label editing and JSON persistence. Next is the callback activation composite.

UML Callback and Activation Bar checkpoint. Restored the pinned right-side callback and dashed return, editable labels, and standalone 10x80 activation bar with lifeline placement. Edge verified ordered previews, both callback edge directions, independent editing, activation attachment and JSON. Next is Found Message 1.

UML standalone sequence messages checkpoint. Restored Found Message 1, Found Message 2, Message and Return in pinned order with source spans, marker variants, editable captions and reversed dashed Return. Edge verified previews, native insertion and JSON. Next is the named UML relation.

UML numbered relation checkpoint. Restored Relation 1, Association 1, Aggregation 1 and Composition 1 in pinned order with native orthogonal edges, source spans, marker fills and editable names or multiplicities. Edge verified previews, insertion, independent labels and JSON round trip. Next is the following relation variant.

UML closing relation checkpoint. Restored the last ten pinned entries from Relation 2 through Association 3, including marker fill and size variants, special Inner Class and Terminate markers, editable Relation 2 multiplicities, and native edge insertion. Edge verified closing order, previews, editing and JSON. The local palette has 65 entries. Next is full pinned UML inventory comparison.

UML pinned inventory audit passed in local Edge. Evaluated addUmlPalette from the pinned shared sidebar and matched all 65 ordered names, accounting for duplicate Object and Required Interface keys. Every entry rendered a preview and inserted successfully. The combined 107-node, 33-edge diagram passed JSON validation. This inventory audit does not close the pending direct Frame tab handle and full sequence routing work. Next menu is UML 2.5, starting by reconciling the existing checkpoint with the pinned inventory.
