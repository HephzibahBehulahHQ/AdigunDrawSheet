
# SYSTEM & ARCHITECTURE SPECIFICATION: `adigundrawsheet`

using all these template from hephzibah behulah conglomerate  product name: adigundrawsheet
Global Template : use these Global with Brand template 
https://github.com/HephzibahBehulahHQ/HephzibahBehulahHQ.github.io
https://github.com/HephzibahBehulahHQ/hb-design-system
https://github.com/HephzibahBehulahHQ/hb-AI-policy

Brand repo
https://github.com/HephzibahBehulahHQ/hb-trading

Product  and hosted repo :https://github.com/HephzibahBehulahHQ/adigundrawsheet

Build **adigundrawsheet**, a fully functional, client-side, privacy-first web diagramming and whiteboarding application modeled after **draw.io (diagrams.net)**. The application must run entirely in the browser with local persistence, zero mandatory backend accounts, dark/light theme support, and a rich vector-graph engine.

---

## 1. TECH STACK & CORE ARCHITECTURE
* **Framework:** React 18+ with TypeScript (or Vanilla JS/TS with modular ES classes) and Vite.
* **Rendering Engine:** Interactive HTML5 `<svg>` + HTML5 `<canvas>` hybrid (or structured SVG DOM graph engine inspired by `mxGraph`) supporting crisp infinite zoom, pan, hardware-accelerated selection overlays, and direct DOM text editing.
* **State Management:** Immutable command-pattern history stack (`UndoManager`) supporting unlimited `Undo` / `Redo`, multi-page state, and local `IndexedDB` / `localStorage` auto-persistence.
* **Styling:** Tailwind CSS (configured with a Dark Mode default matching the draw.io dark UI: `#1e1e1e` canvas background, `#252526` panels/bars, `#2d2d30` borders, `#007acc` / `#29b6f6` selection highlights).
* **Export & Parsing Libraries:** `jszip` (for `.vsdx` / compressed XML handling), `jspdf` (for PDF export), native SVG/Canvas serialization (for PNG/JPEG/SVG export), and `mermaid` / `katex` (for diagram-from-code and math typesetting).

---

## 2. APPLICATION SHELL & LAYOUT (`EditorUi`)
Construct a 4-zone viewport-locked (`100vw x 100vh`, `overflow: hidden`) workspace:

### A. Top Header & Menu Bar (`48px` height)
1. **App Brand & Title:**
   * Custom orange/amber diagram icon (`adigundrawsheet` logo) on the top-left.
   * Editable document title input (default: `Untitled Diagram`).
   * **Save Status Pill:** Red alert badge (`#a1262c`) displaying `"Unsaved changes. Click here to save."` whenever dirty state is true; clicking triggers immediate save to LocalStorage/File and hides the badge.
   * **Top-Right Action:** Blue `Share` button (`#1a73e8`) that opens a modal to generate a shareable compressed URL hash (`#R...`) or embeddable `<iframe>` snippet.
2. **Menu Bar (`File`, `Edit`, `View`, `Arrange`, `Extras`, `Help`):**
   * **File:** `New`, `Open from Device (.drawio/.xml/.json)`, `Save` (`Ctrl+S`), `Save As`, `Import from` (Mermaid, CSV, XML), `Export as` (`PNG`, `JPEG`, `SVG`, `PDF`, `XML`, `HTML`), `Embed` (HTML/SVG/IFrame), `Page Setup`, `Print` (`Ctrl+P`).
   * **Edit:** `Undo` (`Ctrl+Z`), `Redo` (`Ctrl+Y`), `Cut`, `Copy`, `Copy as Image`, `Paste`, `Delete`, `Duplicate` (`Ctrl+D`), `Edit Data` (custom key-value metadata modal), `Edit Tooltip`, `Edit Style` (raw style string editor), `Select Vertices`, `Select Edges`, `Select All` (`Ctrl+A`), `Select None`, `Lock/Unlock` (`Ctrl+L`).
   * **View:** Toggle checkboxes for `Format Panel`, `Outline` (floating mini-map), `Layers` (floating layer manager), `Tags`, `Shapes` (left sidebar), `Page View`, `Ruler`, `Grid`, `Guides`, `Shadow`, `Connection Arrows`, `Connection Points`, `Zoom In`, `Zoom Out`, `Fullscreen`.
   * **Arrange:** `To Front`, `To Back`, `Bring Forward`, `Send Backward`, `Direction` (Flip H/V, Rotate 90°), `Align` (Left, Center, Right, Top, Middle, Bottom), `Distribute` (Horizontal, Vertical), `Group` (`Ctrl+G`), `Ungroup` (`Ctrl+Shift+G`), `Autosize`, `Insert` (Rectangle, Ellipse, Rhombus, Text, Image, Freehand, Mermaid, SQL, From Text), `Layout` (Horizontal Flow, Vertical Flow, Tree, Radial Tree, Circle, Organic).
   * **Extras:** `Theme` (Classic, Simple, Minimal, Sketch), `Appearance` (Dark, Light), `Mathematical Typesetting`, `Copy on Connect`, `Autosave`, `Edit Diagram` (raw XML/JSON source modal).
   * **Help:** `Keyboard Shortcuts` modal, `Quickstart`, `About adigundrawsheet`.

### B. Main Toolbar (`36px` height)
Horizontal icon strip with dividers and active/disabled states:
1. **Sidebar Toggle:** Icon button to show/hide the Left Shapes Sidebar.
2. **Zoom Controls:** Dropdown (`25%`, `50%`, `75%`, `100%`, `125%`, `150%`, `200%`, `Fit Window`, `Page Width`), `Zoom In (+)`, `Zoom Out (-)`.
3. **History & Clipboard:** `Undo`, `Redo`, `Delete` (Trash icon).
4. **Z-Order:** `To Front`, `To Back`.
5. **Quick Styling:** `Fill Color` picker (with color swatches + hex input), `Line Color` picker, `Shadow` toggle.
6. **Connectors:** `Connection Type` dropdown (Line, Directional Arrow, Bidirectional Arrow, Link) and `Waypoint Routing` dropdown (`Straight`, `Orthogonal / Right-Angle`, `Curved`, `Entity-Relation`).
7. **Quick Insert (`+` Menu) & Tools:**
   * `+` dropdown: `Rectangle`, `Ellipse`, `Rhombus`, `Text`, `Image`, `Template`, `Mermaid Diagram`, `From Text`.
   * `Table` icon: Grid selector (e.g., `3x3`, `4x5`) to insert structured tables/swimlanes.
   * `Freehand` brush icon: Opens a floating brush toolbar (color, stroke width, opacity, erase) for freehand SVG path drawing.
   * `AI / Magic Layout` & `Auto-Layout` icons.
8. **Right-Side Toggles:** `Fullscreen`, `Format Panel` toggle, and `Collapse/Expand Header` chevron (`^`).

### C. Left Sidebar: Stencil & Shape Palettes (`240px` width, resizable)
1. **Live Shape Search:** Top input (`Type / to search`) that filters all shapes across all loaded libraries in real time by name and tags, rendering matching SVG previews in a grid.
2. **Collapsible Accordion Stencil Libraries:**
   Implement expandable/collapsible categories with crisp SVG thumbnails (hovering displays an enlarged tooltip preview; dragging or clicking places the shape onto the canvas):
   * **Core Libraries:** `General` (Rectangle, Rounded Rect, Text, Ellipse, Square, Circle, Triangle, Rhombus, Parallelogram, Hexagon, Cylinder/Database, Cloud, Actor, Note, Document, Card, Step, Callout, Swimlane/Container), `Misc`, `Advanced`, `Basic`, `Arrows`.
   * **Domain & Clipart Libraries:** `Flowchart` (Process, Decision, Terminator, Data, Predefined Process, Manual Input, Delay, Merge, Or), `Clipart / Computer`, `Clipart / Finance`, `Clipart / Various`, `Clipart / Networking`, `Clipart / People`, `Clipart / Telecommunication`.
   * **Enterprise, Cloud & Architecture Libraries:**
     * `Active Directory`, `Android`, `Atlassian` (`Apps`, `Work Types`), `Network 2018`.
     * `SAP` (`Annotations and Interfaces`, `Connectors`, `Foundational`, `Integration Suite`, `App Dev Automation`, `Data Analytics`, `AI`, `BTP SaaS`, `Generic Icons`, `Essentials`, `Components`, `Area Shapes`, `Build Workzone`, `Semantic Accent`, `Text Elements`).
     * `Office` (`Clouds`, `Communications`, `Concepts`, `Databases`, `Devices`, `Security`, `Servers`, `Services`, `Sites`, `Users`).
     * `OpenStack` (`Blue`, `Grey`, `Green`, `Red`).
     * `Rack` (`General`, `APC`, `Cisco`, `Dell`, `F5`, `HP`, `HPE Aruba`, `IBM`, `Oracle`).
     * `Veeam` (`Auxiliary`, `Data Center`, `Features`, `General`, `Products and Components`, `Software`, `States`, `Storage`, `3D`).
     * `ArchiMate 4` & `Archimate 3.2` (`Common`, `Relationships`, `Motivation`, `Strategy`, `Business`, `Application`, `Technology`, `Implementation`).
     * `Azure` (`Identity`, `Integration`, `Intune`, `IoT`, `Management and Governance`, `Migrate`, `Mixed Reality`, `Mobile`, `Monitor`, `Networking`, `Power Platform`, `Security`, `Storage`, `Web`), `CAE / Companies`.
     * `Citrix` (`Resources`, `NetScaler`, `Networking`, `Authentication`), `Dynamics365`, `GCP` (`Categories`, `Core Products`, `Paths`, `Zones`, `Service Cards`, `Compute`, `API Management`, `Security`).
3. **Bottom Button:** Blue `+ More Shapes` button opening a modal checklist where users can enable/disable additional stencil sets (AWS, Kubernetes, Cisco, UML, BPMN, Electrical, Floorplans) or import custom `.xml` shape libraries.

### D. Right Sidebar: Context-Sensitive Format Panel (`260px` width)
Dynamically switches tabs based on current canvas selection:

#### Mode 1: Canvas Selected (No shapes selected)
* **Diagram Tab:**
  * *View Checkboxes:* `Grid` (with grid size `px` stepper and grid color picker), `Page View` (toggle infinite whiteboard vs. paged sheets), `Background` (color picker + background image URL), `Connection Arrows`, `Connection Points`, `Guides`.
  * *Paper Size:* Dropdown (`A4`, `A3`, `Letter`, `Legal`, `Custom`), `Portrait` / `Landscape` radio toggle.
* **Style Tab:**
  * Global diagram theme presets (one-click color palette cards that re-theme existing shapes) and a `Sketch` toggle (applies hand-drawn jitter/roughness filter to all edges and fills).

#### Mode 2: Shape or Connector Selected
* **Style Tab:**
  * *Quick Color Palette Carousel:* Paginated grid of curated color swatches (fills + matching borders).
  * *Fill:* Checkbox toggle, Fill Color picker, `Gradient` checkbox (with secondary color + direction: North, South, East, West).
  * *Line:* Checkbox toggle, Stroke Color picker, Line Pattern dropdown (`Solid`, `Dashed`, `Dotted`, `Dash-Dot`), Line Width (`pt` stepper), `Perimeter` spacing (`pt`), `Opacity` (`0–100%` slider/stepper).
  * *Effects:* `Rounded` corners, `Glass`, `Shadow`, `Sketch` checkboxes.
  * *Connector Specific (when edge selected):* `Line Start` arrowhead, `Line End` arrowhead, `Waypoints` (Straight, Orthogonal, Curved), `Line Jumps` (None, Arc, Gap, Sharp).
  * *Bottom Actions:* `Edit Style...`, `Copy Style`, `Set as Default Style`, and collapsible `Property / Value` key-value inspector.
* **Text Tab:**
  * `Font` family selector, `Style` (`B`, `I`, `U`, `S`), `Size` (`pt`), `Alignment` (Left, Center, Right; Top, Middle, Bottom), `Font Color`, `Background Color`, `Border Color`, `Word Wrap`, `Formatted Text` (HTML/LaTeX), `Writing Direction`, and `Spacing` (Top, Bottom, Left, Right margins).
* **Arrange Tab:**
  * `To Front` / `To Back`, `Bring Forward` / `Send Backward`.
  * `Size`: `Width` (`pt`), `Height` (`pt`), `Constrain Proportions` lock, `Autosize` button.
  * `Position`: `Left (X)` (`pt`), `Top (Y)` (`pt`).
  * `Angle`: Rotation degree stepper (`0–360°`), `Flip Horizontal`, `Flip Vertical`.
Use code with caution.
• Group / Ungroup buttons.

E. Bottom Page Bar (30px height)

• + button to add a new diagram page.
• Hamburger menu button listing all pages for quick jumping.
• Interactive Page Tabs (Page-1, Page-2, etc.) with context menu (Rename, Duplicate, Delete, Move Left/Right).
• Bottom-right Help / Keyboard Shortcuts quick icon.

3. CANVAS & GRAPH INTERACTION ENGINE (mxGraph Behavior)

Implement every core interaction mechanic accurately:
1. Rulers & Grid:
	• Top horizontal ruler and left vertical ruler (0, 100, 200, 300... pixel markings) that dynamically scale and offset with pan/zoom and highlight the active cursor position with a hairline indicator.
	• Crisp SVG/Canvas minor and major grid lines that adapt to zoom levels.
2. Selection Bounding Box & Handles:
	• Clicking a shape renders a dashed blue selection outline (#29b6f6) with 8 circular blue resize handles (corners + midpoints).
	• Rotation Handle: A circular blue rotation arrow icon positioned above the top-center handle (cur-rotate) allowing smooth angle rotation with Shift-snap to 15° increments.
	• Shape-Specific Yellow/Orange Adjustment Diamonds: Parametric shapes (like the chamfered/folded-corner rectangle, rounded rectangle, arrows, cylinders) display an orange diamond handle (#ff9800) inside the corner that dynamically adjusts corner radius, chamfer depth, or arrow head width when dragged.
3. Smart Hover Arrows & Quick-Clone:
	• Hovering over any unselected or selected shape displays 4 semi-transparent directional blue arrows (North, South, East, West) outside its perimeter.
	• Click an arrow: Clones the shape 80px away in that direction and connects them with an orthogonal arrow.
	• Drag from an arrow: Draws a live preview connector that snaps to another target shape.
4. Floating vs. Fixed Connections & Orthogonal Edge Routing:
	• Fixed Connection Points: Hovering near a shape reveals green x anchor points along its perimeter (N, NE, E, SE, S, SW, W, NW). Dragging a connector to an x locks the endpoint to that exact anchor.
	• Floating Connections: Dragging a connector to the interior of a shape highlights the entire shape perimeter in blue; the connector dynamically slides along the perimeter to always take the shortest path as shapes move.
	• Orthogonal Router: Right-angle connectors automatically route around source/target bounding boxes and expose draggable midpoint handles so users can manually adjust segment positions.
5. Magnetic Alignment Guides & Snapping:
	• Dragging or resizing a shape projects temporary green/blue dashed alignment lines whenever its edges or center align with nearby shapes, snapping cleanly within a 5px threshold.
6. Inline Rich Text Editing:
	• Double-clicking any shape or connector (or pressing F2 / typing immediately while selected) opens an inline WYSIWYG text editor directly over the element. Pressing Ctrl+Enter or clicking outside commits the text.
7. Containers, Swimlanes & Layers:
	• Dragging shapes inside a Swimlane or Container shape automatically parents them; moving or collapsing (-/+ toggle) the container moves/hides all child elements.
	• Floating Layers Window allows creating layers, reordering z-index, toggling eye visibility, and locking background layers.
8. Navigation & Keyboard Shortcuts:
	• Space + Drag or Middle-Mouse Drag to pan canvas; Ctrl + Mouse Wheel to zoom at cursor; Rubber-band drag on empty canvas for multi-selection.
	• Full shortcut support: Ctrl+Z (Undo), Ctrl+Y (Redo), Ctrl+C/V/X (Clipboard), Ctrl+D (Duplicate), Ctrl+G (Group), Delete/Backspace (Remove), Arrow Keys (Nudge 1px or 10px with Shift).

4. SERIALIZATION & FILE FORMATS

• Native Format (.drawio / .xml / .json): Serialize the full multi-page graph model (cells, geometry x,y,w,h, style strings, edge waypoints, metadata properties, and layer hierarchy) into clean XML/JSON so files can be saved, downloaded, and re-opened losslessly.
• Image & Document Export:
	• Export PNG / JPEG: Renders the SVG graph onto an offscreen high-DPI <canvas> (with optional transparent background and crop padding) and triggers file download.
	• Export SVG: Exports standalone clean vector SVG with embedded fonts and styles.
	• Export PDF: Embeds the high-res vector/raster diagram into a properly sized PDF page.

5. EXECUTION INSTRUCTIONS

1. Scaffold the project cleanly with modular separation:
	• src/engine/ (Graph model, SVG renderer, Orthogonal router, Selection/Resize/Rotate handlers, UndoManager, Alignment guides).
	• src/stencils/ (Parametric SVG shape definitions and categorized stencil registries for General, Flowchart, Cloud/Azure/GCP, SAP, Office, Rack, Veeam, ArchiMate).
	• src/components/ (TopHeader, MenuBar, MainToolbar, LeftSidebar, RightFormatPanel, BottomPageBar, FloatingDialogs for Layers/Outline/MoreShapes).
	• src/io/ (XML/JSON serializer, PNG/SVG/PDF exporters, Mermaid-to-Graph parser).
2. Ensure zero placeholder UI—every menu item, toolbar button, color picker, stencil drag-and-drop, connector routing mode, resize/rotate/orange-diamond handle, multi-page tab, and export option must be genuinely interactive and functional out of the box.




ADDENDUM: Complete Left Sidebar Stencil Catalog foradigundrawsheet

Append this exhaustive library tree to Section 2.C (Left Sidebar: Stencil & Shape Palettes) of your Codex specification:

1. Business Process, Modeling & Systems Engineering

• BPMN 2.0: BPMN 2.0 General , BPMN 2.0 Tasks, BPMN 2.0 Choreographies, BPMN 2.0 Events, BPMN 2.0 Gateways.
• SysML: SysML / Model Elements , SysML / Blocks, SysML / Ports and Flows, SysML / Constraint Blocks, SysML / Activities, SysML / Interactions, SysML / State Machines, SysML / UseCases, SysML / Allocations, SysML / Requirements, SysML / Profiles, SysML / Stereotypes.
• Archimate: Archimate 3.2 / Implementation and Migration (plusCommon,Relationships,Motivation,Strategy,Business,Application,Technology),ArchiMate 2.1,ArchiMate 4.
• Lean & Software Engineering: Value Stream Mapping , Data Flow Diagram, Entity Relation, UML, UML 2.5, Sitemap.

2. UI Wireframing & Web Frameworks

• Mockups: Mockup Buttons, Mockup Containers, Mockup Forms, Mockup Graphics, Mockup Markup, Mockup Misc, Mockup Navigation, Mockup Text.
• Mobile & Web UI: iOS Icons, iOS UI, iOS6, Android, Bootstrap, Material Design.

3. Cloud Providers (Complete Multi-Vendor Sets)

• AWS (AWS17 / AWS18/ AWS19+): AWS17 / Analytics ,AWS17 / Application Services,AWS17 / Artificial Intelligence,AWS17 / Business Productivity,AWS17 / Compute,AWS17 / Contact Center,AWS17 / Database,AWS17 / Desktop and App Streaming,AWS17 / Developer Tools,AWS17 / Game Development,AWS17 / General, AWS17 / Groups, AWS17 / Internet of Things, AWS17 / Management Tools, AWS17 / Messaging, AWS17 / Migration, AWS17 / Mobile Services, AWS17 / Network and Content Delivery, AWS17 / On-Demand Workforce, AWS17 / SDK, , .AWS17 / Security Identity and Compliance​AWS17 / StorageAWS18 / Arrows
• Google Cloud ( GCP& GCP Icons):
	• GCP:  GCP / Data Analytics, GCP / Data Transfer, GCP / AI and Machine Learning, GCP / Internet of Things, GCP / Databases, GCP / Storage, GCP / Operations, GCP / Networking, GCP / CI - CD, GCP / Expanded Product Cards, GCP / Product Cards, GCP / General Icons, GCP / Compute, GCP / API Management, GCP / Security, GCP / Zones, GCP / Paths.
	• GCP Icons: GCP Icons / AI and Machine Learning , GCP Icons / Compute, GCP Icons / Serverless, GCP Icons / Analytics, GCP Icons / Operations, GCP Icons / Networking, GCP Icons / CI/CD, GCP Icons / Integration Services, GCP Icons / API Management, GCP Icons / Internet of Things, GCP Icons / Databases, GCP Icons / Storage, GCP Icons / Security, GCP Icons / Migration, GCP Icons / Hybrid and Multi-Cloud, GCP Icons / Open Source Icons, GCP Icons / Data Analytics, GCP Icons / Developer Tools, GCP Icons / Expanded Product Cards, GCP Icons / Generic, GCP Icons / Management Tools.
• IBM Cloud ( IBM): IBM / Analytics , IBM / Applications, IBM / Blockchain, IBM / Data, IBM / DevOps, IBM / Infrastructure, IBM / Management, IBM / Miscellaneous, IBM / Security, IBM / Social, IBM / Users, IBM / VPC, IBM / Boxes, IBM / Connectors, IBM / Groups, IBM / Actors, IBM / AI, IBM / Compute, IBM / Containers, IBM / Network, IBM / Observability, IBM / Storage.
• Salesforce: Salesforce / Components , Salesforce / Product, Salesforce / Platform, Salesforce / Industry.
• Alibaba Cloud & Kubernetes: Alibaba Cloud , Kubernetes.

4. Enterprise Networking, Security & Hardware

• Cisco & Cisco Safe: Cisco / Servers , Cisco / Storage, Cisco / Switches, Cisco / Wireless, Cisco Safe / Architecture, Cisco Safe / Business Icons, Cisco Safe / Capability, Cisco Safe / Design, Cisco Safe / IoT Things Icons, Cisco Safe / People, Places, Things, Cisco Safe / Security Icons, Cisco Safe / Technology Icons, Cisco Safe / Threat.
• Allied Telesis & Cumulus: Allied Telesis / Buildings , Allied Telesis / Computer and Terminals, Allied Telesis / Media Converters, Allied Telesis / Security, Allied Telesis / Storage, Allied Telesis / Switch, Allied Telesis / Wireless, Cumulus.
• Citrix: Citrix / Locations , Citrix / Users and Devices, Citrix / Cloud Services, Citrix / Components, Citrix / Resources, Citrix / NetScaler, Citrix / Networking, Citrix / Authentication.
• General Networking: Network 2025 , Network 2018.

5. Additional Built-In + More Shapes Libraries (Standard draw.io Catalog)

• Engineering & CAD: Floorplans, Electrical (Logic Gates, Resistors, Capacitors, Switches, Transistors, Instruments), PID (Process & Instrumentation Diagrams: Valves, Pumps, Vessels, Heat Exchangers), Cabinet (Server Racks & Patch Panels).
• Visual & Infographics: Infographics, Signs (Healthcare, Safety, Transportation, Sports), Web Icons, EIP (Enterprise Integration Patterns), Threat Modeling.

STARTER CODE STRUCTURE & JSON/SVG STENCIL REGISTRY

Give this starter architecture and stencil registry directly to Codex so it can scaffold adigundrawsheet and render the entire left sidebar immediately:
Show code
Download chart SVG

src/stencils/stencilTypes.ts

typescript
export interface StencilItem {
  id: string;
  name: string;
  tags: string[];
  defaultWidth: number;
  defaultHeight: number;
  defaultStyle: string;
  /** Inline SVG inner elements rendered inside a 0 0 100 100 viewBox */
  previewSvg: string;
  /** Optional parametric handle (e.g., 'chamfer', 'cornerRadius', 'cylinderDepth') */
  handleType?: 'chamfer' | 'cornerRadius' | 'cylinderDepth' | 'arrowHead';
}

export interface StencilCategory {
  id: string;
  group: string;
  title: string;
  enabledByDefault: boolean;
  items: StencilItem[];
}
Use code with caution.

src/stencils/stencilRegistry.ts (Seed Data + Full Category Skeleton)

typescript
import { StencilCategory, StencilItem } from './stencilTypes';

// Reusable vector icon builder for enterprise/cloud badges so every category renders crisp SVGs immediately
const makeCloudNode = (
  id: string,
  name: string,
  tags: string[],
  bg: string,
  accent: string,
  glyphPath: string
): StencilItem => ({
  id,
  name,
  tags,
  defaultWidth: 68,
  defaultHeight: 68,
  defaultStyle: `shape=cloudNode;fillColor=${bg};strokeColor=${accent};fontColor=#ffffff;verticalLabelPosition=bottom;verticalAlign=top;`,
  previewSvg: `
    <rect x="8" y="8" width="84" height="84" rx="12" fill="${bg}" stroke="${accent}" stroke-width="4"/>
    <path d="${glyphPath}" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  `,
});

export const STENCIL_CATEGORIES: StencilCategory[] = [
  {
    id: 'general',
    group: 'Core',
    title: 'General',
    enabledByDefault: true,
    items: [
      {
        id: 'rect',
        name: 'Rectangle',
        tags: ['box', 'square', 'process'],
        defaultWidth: 120,
        defaultHeight: 60,
        defaultStyle: 'rounded=0;whiteSpace=wrap;fillColor=#1e1e1e;strokeColor=#ffffff;',
        previewSvg: '<rect x="10" y="22" width="80" height="56" fill="none" stroke="currentColor" stroke-width="5"/>',
      },
      {
        id: 'rounded-rect',
        name: 'Rounded Rectangle',
        tags: ['box', 'pill', 'card'],
        defaultWidth: 120,
        defaultHeight: 60,
        defaultStyle: 'rounded=1;arcSize=16;whiteSpace=wrap;fillColor=#1e1e1e;strokeColor=#ffffff;',
        handleType: 'cornerRadius',
        previewSvg: '<rect x="10" y="22" width="80" height="56" rx="12" fill="none" stroke="currentColor" stroke-width="5"/>',
      },
      {
        id: 'snip-rect',
        name: 'Snip Single/Double Corner Rectangle',
        tags: ['chamfer', 'cut', 'card', 'tab'],
        defaultWidth: 120,
        defaultHeight: 80,
        defaultStyle: 'shape=snipRect;snipSize=16;whiteSpace=wrap;fillColor=#1e1e1e;strokeColor=#ffffff;',
        handleType: 'chamfer',
        previewSvg: '<polygon points="24,18 76,18 90,32 90,82 10,82 10,32" fill="none" stroke="currentColor" stroke-width="5"/>',
      },
      {
        id: 'ellipse',
        name: 'Ellipse',
        tags: ['circle', 'oval', 'start', 'end'],
        defaultWidth: 100,
        defaultHeight: 60,
        defaultStyle: 'ellipse;whiteSpace=wrap;fillColor=#1e1e1e;strokeColor=#ffffff;',
        previewSvg: '<ellipse cx="50" cy="50" rx="40" ry="28" fill="none" stroke="currentColor" stroke-width="5"/>',
      },
      {
        id: 'rhombus',
        name: 'Diamond / Decision',
        tags: ['decision', 'if', 'branch', 'flowchart'],
        defaultWidth: 90,
        defaultHeight: 90,
        defaultStyle: 'rhombus;whiteSpace=wrap;fillColor=#1e1e1e;strokeColor=#ffffff;',
        previewSvg: '<polygon points="50,10 90,50 50,90 10,50" fill="none" stroke="currentColor" stroke-width="5"/>',
      },
      {
        id: 'cylinder',
        name: 'Database / Cylinder',
        tags: ['db', 'storage', 'sql', 'disk'],
        defaultWidth: 70,
        defaultHeight: 90,
        defaultStyle: 'shape=cylinder;whiteSpace=wrap;fillColor=#1e1e1e;strokeColor=#ffffff;',
        handleType: 'cylinderDepth',
        previewSvg: '<path d="M20,24 C20,14 80,14 80,24 L80,76 C80,86 20,86 20,76 Z M20,24 C20,34 80,34 80,24" fill="none" stroke="currentColor" stroke-width="5"/>',
      },
      {
        id: 'swimlane',
        name: 'Swimlane / Container',
        tags: ['pool', 'group', 'container', 'bpmn'],
        defaultWidth: 240,
        defaultHeight: 160,
        defaultStyle: 'swimlane;startSize=28;fillColor=#252526;strokeColor=#ffffff;',
        previewSvg: '<rect x="12" y="14" width="76" height="72" fill="none" stroke="currentColor" stroke-width="5"/><line x1="12" y1="32" x2="88" y2="32" stroke="currentColor" stroke-width="5"/>',
      },
    ],
  },
  {
    id: 'bpmn-general',
    group: 'BPMN 2.0',
    title: 'BPMN 2.0 General',
    enabledByDefault: true,
    items: [
      {
        id: 'bpmn-start-event',
        name: 'Start Event',
        tags: ['bpmn', 'trigger', 'begin'],
        defaultWidth: 50,
        defaultHeight: 50,
        defaultStyle: 'ellipse;fillColor=#1e1e1e;strokeColor=#4caf50;strokeWidth=2;',
        previewSvg: '<circle cx="50" cy="50" r="34" fill="none" stroke="#4caf50" stroke-width="5"/>',
      },
      {
        id: 'bpmn-end-event',
        name: 'End Event',
        tags: ['bpmn', 'terminate', 'finish'],
        defaultWidth: 50,
        defaultHeight: 50,
        defaultStyle: 'ellipse;fillColor=#1e1e1e;strokeColor=#f44336;strokeWidth=4;',
        previewSvg: '<circle cx="50" cy="50" r="34" fill="none" stroke="#f44336" stroke-width="9"/>',
      },
      {
        id: 'bpmn-exclusive-gateway',
        name: 'Exclusive Gateway (XOR)',
        tags: ['bpmn', 'decision', 'gateway'],
        defaultWidth: 60,
        defaultHeight: 60,
        defaultStyle: 'rhombus;fillColor=#1e1e1e;strokeColor=#ff9800;strokeWidth=2;',
        previewSvg: '<polygon points="50,12 88,50 50,88 12,50" fill="none" stroke="#ff9800" stroke-width="5"/><path d="M38,38 L62,62 M62,38 L38,62" stroke="#ff9800" stroke-width="5"/>',
      },
    ],
  },
  {
    id: 'aws17-compute',
    group: 'AWS',
    title: 'AWS17 / Compute',
    enabledByDefault: true,
    items: [
      makeCloudNode('aws-ec2', 'EC2 Instance', ['aws', 'vm', 'server', 'compute'], '#3b2314', '#ff9900', 'M32,32 H68 V68 H32 Z M42,20 V32 M58,20 V32 M42,68 V80 M58,68 V80'),
      makeCloudNode('aws-lambda', 'AWS Lambda', ['aws', 'serverless', 'function'], '#3b2314', '#ff9900', 'M34,72 L50,28 L66,72 M40,56 H60'),
      makeCloudNode('aws-ecs', 'ECS Container', ['aws', 'docker', 'container'], '#3b2314', '#ff9900', 'M50,22 L76,36 V64 L50,78 L24,64 V36 Z'),
    ],
  },
  {
    id: 'azure-networking',
    group: 'Azure',
    title: 'Azure / Networking',
    enabledByDefault: true,
    items: [
      makeCloudNode('az-vnet', 'Virtual Network', ['azure', 'vnet', 'subnet'], '#0f2942', '#0078d4', 'M28,50 H72 M38,34 L24,50 L38,66 M62,34 L76,50 L62,66'),
      makeCloudNode('az-lb', 'Load Balancer', ['azure', 'traffic', 'lb'], '#0f2942', '#0078d4', 'M24,50 H52 M52,50 L74,30 M52,50 L74,50 M52,50 L74,70'),
    ],
  },
  {
    id: 'gcp-compute',
    group: 'GCP',
    title: 'GCP Icons / Compute',
    enabledByDefault: true,
    items: [
      makeCloudNode('gcp-gce', 'Compute Engine', ['gcp', 'google', 'vm'], '#162d47', '#4285f4', 'M30,30 H70 V70 H30 Z M42,42 H58 V58 H42 Z'),
      makeCloudNode('gcp-run', 'Cloud Run', ['gcp', 'serverless', 'container'], '#162d47', '#4285f4', 'M28,30 L72,50 L28,70 L40,50 Z'),
    ],
  },
  {
    id: 'sap-btp',
    group: 'SAP',
    title: 'SAP / Integration Suite',
    enabledByDefault: true,
    items: [
      makeCloudNode('sap-cpi', 'Cloud Integration', ['sap', 'btp', 'integration', 'api'], '#102a43', '#008fd3', 'M30,50 A20,20 0 1,1 70,50 A20,20 0 1,1 30,50 M42,50 H58'),
      makeCloudNode('sap-hana', 'SAP HANA DB', ['sap', 'database', 'memory'], '#102a43', '#008fd3', 'M26,32 C26,22 74,22 74,32 V68 C74,78 26,78 26,68 Z'),
    ],
  },
  {
    id: 'rack-cisco',
    group: 'Rack & Network',
    title: 'Cisco / Switches',
    enabledByDefault: true,
    items: [
      makeCloudNode('cisco-switch', 'Layer 3 Switch', ['cisco', 'network', 'switch', 'rack'], '#12343b', '#049fd9', 'M24,38 H76 V62 H24 Z M32,50 H44 M56,50 H68'),
      makeCloudNode('cisco-fw', 'ASA Firewall', ['cisco', 'security', 'firewall'], '#3b1818', '#e53935', 'M24,30 H76 V70 H24 Z M24,44 H76 M24,56 H76 M50,30 V44 M38,44 V56 M62,56 V70'),
    ],
  },
];

/**
 * Full Sidebar Category Manifest (renders all 120+ accordion sections in LeftSidebar.tsx;
 * categories without explicit custom items auto-populate parametric vector badges)
 */
export const SIDEBAR_ACCORDION_MANIFEST: string[] = [
  'General', 'Misc', 'Advanced', 'Basic', 'Arrows', 'Flowchart', 'Entity Relation',
  'BPMN 2.0 General', 'BPMN 2.0 Tasks', 'BPMN 2.0 Choreographies', 'BPMN 2.0 Events', 'BPMN 2.0 Gateways',
  'SysML / Model Elements', 'SysML / Blocks', 'SysML / Ports and Flows', 'SysML / Constraint Blocks',
  'SysML / Activities', 'SysML / Interactions', 'SysML / State Machines', 'SysML / UseCases',
  'SysML / Allocations', 'SysML / Requirements', 'SysML / Profiles', 'SysML / Stereotypes',
  'Value Stream Mapping', 'Data Flow Diagram', 'UML', 'UML 2.5', 'Sitemap', 'Bootstrap',
  'iOS Icons', 'iOS UI', 'iOS6', 'Android', 'Kubernetes',
  'Mockup Buttons', 'Mockup Containers', 'Mockup Forms', 'Mockup Graphics', 'Mockup Markup', 'Mockup Misc', 'Mockup Navigation', 'Mockup Text',
  'Salesforce / Components', 'Salesforce / Product', 'Salesforce / Platform', 'Salesforce / Industry',
  'Alibaba Cloud',
  'Allied Telesis / Buildings', 'Allied Telesis / Computer and Terminals', 'Allied Telesis / Media Converters',
  'Allied Telesis / Security', 'Allied Telesis / Storage', 'Allied Telesis / Switch', 'Allied Telesis / Wireless',
  'AWS17 / Analytics', 'AWS17 / Application Services', 'AWS17 / Artificial Intelligence', 'AWS17 / Business Productivity',
  'AWS17 / Compute', 'AWS17 / Contact Center', 'AWS17 / Database', 'AWS17 / Desktop and App Streaming',
  'AWS17 / Developer Tools', 'AWS17 / Game Development', 'AWS17 / General', 'AWS17 / Groups',
  'AWS17 / Internet of Things', 'AWS17 / Management Tools', 'AWS17 / Messaging', 'AWS17 / Migration',
  'AWS17 / Mobile Services', 'AWS17 / Network and Content Delivery', 'AWS17 / On-Demand Workforce',
  'AWS17 / SDK', 'AWS17 / Security Identity and Compliance', 'AWS17 / Storage', 'AWS18 / Arrows',
  'Cisco / Servers', 'Cisco / Storage', 'Cisco / Switches', 'Cisco / Wireless',
  'Cisco Safe / Architecture', 'Cisco Safe / Business Icons', 'Cisco Safe / Capability', 'Cisco Safe / Design',
Use code with caution.
'Cisco Safe / IoT Things Icons', 'Cisco Safe / People, Places, Things', 'Cisco Safe / Security Icons',
'Cisco Safe / Technology Icons', 'Cisco Safe / Threat', 'Cumulus',
'Citrix / Locations', 'Citrix / Users and Devices', 'Citrix / Cloud Services', 'Citrix / Components',
'Citrix / Resources', 'Citrix / NetScaler', 'Citrix / Networking', 'Citrix / Authentication',
'GCP / Data Analytics', 'GCP / Data Transfer', 'GCP / AI and Machine Learning', 'GCP / Internet of Things',
'GCP / Databases', 'GCP / Storage', 'GCP / Operations', 'GCP / Networking', 'GCP / CI - CD',
'GCP / Expanded Product Cards', 'GCP / Product Cards', 'GCP / General Icons',
'GCP Icons / AI and Machine Learning', 'GCP Icons / Compute', 'GCP Icons / Serverless', 'GCP Icons / Analytics',
'GCP Icons / Operations', 'GCP Icons / Networking', 'GCP Icons / CI/CD', 'GCP Icons / Integration Services',
'GCP Icons / API Management', 'GCP Icons / Internet of Things', 'GCP Icons / Databases', 'GCP Icons / Storage',
'GCP Icons / Security', 'GCP Icons / Migration', 'GCP Icons / Hybrid and Multi-Cloud', 'GCP Icons / Open Source Icons',
'GCP Icons / Developer Tools', 'GCP Icons / Generic', 'GCP Icons / Management Tools',
'IBM / Analytics', 'IBM / Applications', 'IBM / Blockchain', 'IBM / Data', 'IBM / DevOps',
'IBM / Infrastructure', 'IBM / Management', 'IBM / Miscellaneous', 'IBM / Security', 'IBM / Social',
'IBM / Users', 'IBM / VPC', 'IBM / Boxes', 'IBM / Connectors', 'IBM / Groups', 'IBM / Actors',
'IBM / AI', 'IBM / Compute', 'IBM / Containers', 'IBM / Network', 'IBM / Observability', 'IBM / Storage',
'Network 2025', 'Network 2018',
'Archimate 3.2 / Implementation and Migration', 'ArchiMate 2.1', 'ArchiMate 4',
'Active Directory', 'Atlassian / Apps', 'Atlassian / Work Types', 'Atlassian / Logos',
'SAP / Annotations and Interfaces', 'SAP / Connectors', 'SAP / Foundational', 'SAP / Integration Suite',
'SAP / App Dev Automation', 'SAP / Data Analytics', 'SAP / AI', 'SAP / BTP SaaS', 'SAP / Generic Icons',
'SAP / Essentials', 'SAP / Components', 'SAP / Area Shapes', 'SAP / Build Workzone', 'SAP / Semantic Accent', 'SAP / Text Elements',
'Office / Clouds', 'Office / Communications', 'Office / Concepts', 'Office / Databases', 'Office / Devices',
'Office / Security', 'Office / Servers', 'Office / Services', 'Office / Sites', 'Office / Users',
'OpenStack / Blue', 'OpenStack / Grey', 'OpenStack / Green', 'OpenStack / Red',
'Rack / General', 'Rack / APC', 'Rack / Cisco', 'Rack / Dell', 'Rack / F5', 'Rack / HP', 'Rack / HPE Aruba', 'Rack / IBM', 'Rack / Oracle',
'Veeam / Auxiliary', 'Veeam / Data Center', 'Veeam / Features', 'Veeam / General', 'Veeam / Products and Components',
'Veeam / Software', 'Veeam / States', 'Veeam / Storage', 'Veeam / 3D',
'Azure / Identity', 'Azure / Integration', 'Azure / Intune', 'Azure / IoT', 'Azure / Management and Governance',
'Azure / Migrate', 'Azure / Mixed Reality', 'Azure / Mobile', 'Azure / Monitor', 'Azure / Networking',
'Azure / Power Platform', 'Azure / Security', 'Azure / Storage', 'Azure / Web',
'CAE / Companies', 'Dynamics365'
];


Here is the technical addendum with the complete, ready-to-use implementation of the canvas, routing, and interaction engine ( types/graph.ts, engine/OrthogonalRouter.ts, engine/AlignmentEngine.tsand components/CanvasViewport.tsx).

ADDENDUM 2: Interactive Canvas, Routing & Handle Engine foradigundrawsheet

Insert the following four files exactly into the project structure of adigundrawsheet :

1. src/types/graph.ts(Data model for nodes, edges, geometry & handles)

typescript
export type AnchorSide = 'N' | 'NE' | 'E' | 'SE' | 'S' | 'SW' | 'W' | 'NW';

export interface Point {
  x: number;
  y: number;
}

export interface Geometry {
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number; // 0 bis 360 Grad
  /** Parametrischer Wert (0..1) für die orange Raute (z. B. Abschrägung/Eckenradius) */
  paramValue?: number;
}

export interface GraphCell {
  id: string;
  type: 'vertex' | 'edge';
  layerId: string;
  parentId?: string; // Für Swimlanes / Container
  value: string;     // Label / Rich-Text
  style: Record<string, string | number | boolean>;
  geometry: Geometry;
  // Nur für Kanten (Edges):
  sourceId?: string;
  targetId?: string;
  sourceAnchor?: AnchorSide; // Gesetzt = Fixed Connection; Undefined = Floating Connection
  targetAnchor?: AnchorSide;
  waypoints?: Point[];
  routing?: 'straight' | 'orthogonal' | 'curved';
}

export interface SnapGuide {
  orientation: 'horizontal' | 'vertical';
  position: number;
  start: number;
  end: number;
}
Use code with caution.

2. src/engine/OrthogonalRouter.ts (Floating-Perimeter-Berechnung & Manhattan-Routing)

typescript
import { AnchorSide, GraphCell, Point } from '../types/graph';

const ANCHOR_RATIOS: Record<AnchorSide, { rx: number; ry: number }> = {
  N:  { rx: 0.5, ry: 0 },
  NE: { rx: 1,   ry: 0 },
  E:  { rx: 1,   ry: 0.5 },
  SE: { rx: 1,   ry: 1 },
  S:  { rx: 0.5, ry: 1 },
  SW: { rx: 0,   ry: 1 },
  W:  { rx: 0,   ry: 0.5 },
  NW: { rx: 0,   ry: 0 },
};

export function getFixedAnchorPoint(cell: GraphCell, side: AnchorSide): Point {
  const { x, y, width, height } = cell.geometry;
  const ratio = ANCHOR_RATIOS[side];
  return {
    x: x + width * ratio.rx,
    y: y + height * ratio.ry,
  };
}

/**
 * Berechnet den Schnittpunkt auf dem Rand einer Shape für Floating Connections,
 * sodass der Pfeil immer den kürzesten Weg zum Ziel wählt.
 */
export function getFloatingPerimeterPoint(source: GraphCell, targetCenter: Point): Point {
  const { x, y, width, height } = source.geometry;
  const cx = x + width / 2;
  const cy = y + height / 2;
  const dx = targetCenter.x - cx;
  const dy = targetCenter.y - cy;

  if (dx === 0 && dy === 0) return { x: cx, y };

  const halfW = width / 2;
  const halfH = height / 2;
  const scaleX = dx !== 0 ? Math.abs(halfW / dx) : Infinity;
  const scaleY = dy !== 0 ? Math.abs(halfH / dy) : Infinity;
  const scale = Math.min(scaleX, scaleY);

  return {
    x: cx + dx * scale,
    y: cy + dy * scale,
  };
}

/**
 * Berechnet rechtwinklige (orthogonale) Waypoints zwischen Start- und Zielpunkt.
 */
export function computeOrthogonalPath(
  edge: GraphCell,
  sourceCell?: GraphCell,
  targetCell?: GraphCell
): Point[] {
  const fallbackStart = edge.waypoints?.[0] ?? { x: edge.geometry.x, y: edge.geometry.y };
  const fallbackEnd =
    edge.waypoints?.[edge.waypoints.length - 1] ?? {
      x: edge.geometry.x + edge.geometry.width,
      y: edge.geometry.y + edge.geometry.height,
    };

  const targetCenter = targetCell
    ? {
        x: targetCell.geometry.x + targetCell.geometry.width / 2,
        y: targetCell.geometry.y + targetCell.geometry.height / 2,
      }
    : fallbackEnd;

  const sourceCenter = sourceCell
    ? {
        x: sourceCell.geometry.x + sourceCell.geometry.width / 2,
        y: sourceCell.geometry.y + sourceCell.geometry.height / 2,
      }
    : fallbackStart;

  const start = sourceCell
    ? edge.sourceAnchor
      ? getFixedAnchorPoint(sourceCell, edge.sourceAnchor)
      : getFloatingPerimeterPoint(sourceCell, targetCenter)
    : fallbackStart;

  const end = targetCell
    ? edge.targetAnchor
      ? getFixedAnchorPoint(targetCell, edge.targetAnchor)
      : getFloatingPerimeterPoint(targetCell, sourceCenter)
    : fallbackEnd;

  if (edge.routing === 'straight') {
    return [start, end];
  }

  // Standard Manhattan-Routing (horizontal/vertikal zentriert)
  const midX = (start.x + end.x) / 2;
  const midY = (start.y + end.y) / 2;
  const isHorizontalDominant = Math.abs(end.x - start.x) >= Math.abs(end.y - start.y);

  if (isHorizontalDominant) {
    return [
      start,
      { x: midX, y: start.y },
      { x: midX, y: end.y },
      end,
    ];
  }

  return [
    start,
    { x: start.x, y: midY },
    { x: end.x, y: midY },
    end,
  ];
}
Use code with caution.

3. src/engine/AlignmentEngine.ts(Magnetic alignment lines & 5px snapping)

typescript
import { Geometry, GraphCell, SnapGuide } from '../types/graph';

const SNAP_THRESHOLD = 5;

export function calculateSnapAndGuides(
  activeId: string,
  draftGeom: Geometry,
  otherCells: GraphCell[]
): { snapped: Geometry; guides: SnapGuide[] } {
  let snappedX = draftGeom.x;
  let snappedY = draftGeom.y;
  const guides: SnapGuide[] = [];

  const activeLeft = draftGeom.x;
  const activeCenterX = draftGeom.x + draftGeom.width / 2;
  const activeRight = draftGeom.x + draftGeom.width;

  const activeTop = draftGeom.y;
  const activeCenterY = draftGeom.y + draftGeom.height / 2;
  const activeBottom = draftGeom.y + draftGeom.height;

  for (const cell of otherCells) {
    if (cell.id === activeId || cell.type !== 'vertex') continue;
    const g = cell.geometry;
    const targetXPoints = [g.x, g.x + g.width / 2, g.x + g.width];
    const targetYPoints = [g.y, g.y + g.height / 2, g.y + g.height];

    // Vertikale Ausrichtung (X-Achse)
    const activeXOffsets = [
      { val: activeLeft, offset: 0 },
      { val: activeCenterX, offset: draftGeom.width / 2 },
      { val: activeRight, offset: draftGeom.width },
    ];

    for (const tx of targetXPoints) {
      for (const ax of activeXOffsets) {
        if (Math.abs(tx - ax.val) <= SNAP_THRESHOLD) {
          snappedX = tx - ax.offset;
          guides.push({
            orientation: 'vertical',
            position: tx,
            start: Math.min(activeTop, g.y) - 24,
            end: Math.max(activeBottom, g.y + g.height) + 24,
          });
        }
      }
    }

    // Horizontale Ausrichtung (Y-Achse)
    const activeYOffsets = [
      { val: activeTop, offset: 0 },
      { val: activeCenterY, offset: draftGeom.height / 2 },
      { val: activeBottom, offset: draftGeom.height },
    ];

    for (const ty of targetYPoints) {
      for (const ay of activeYOffsets) {
        if (Math.abs(ty - ay.val) <= SNAP_THRESHOLD) {
          snappedY = ty - ay.offset;
          guides.push({
            orientation: 'horizontal',
            position: ty,
            start: Math.min(activeLeft, g.x) - 24,
            end: Math.max(activeRight, g.x + g.width) + 24,
          });
        }
      }
    }
  }

  return {
    snapped: { ...draftGeom, x: snappedX, y: snappedY },
    guides,
  };
}
Use code with caution.

4. src/components/CanvasViewport.tsx(Rulers, Grid, Selection Handles, Orange Diamond & Hover Arrows)

tsx
import React, { useRef, useState } from 'react';
import { AnchorSide, GraphCell, Point, SnapGuide } from '../types/graph';
import { computeOrthogonalPath } from '../engine/OrthogonalRouter';
import { calculateSnapAndGuides } from '../engine/AlignmentEngine';

interface CanvasViewportProps {
  cells: GraphCell[];
  selectedIds: string[];
  zoom: number;
  showGrid: boolean;
  showRulers: boolean;
  onSelect: (ids: string[]) => void;
  onUpdateCell: (id: string, patch: Partial<GraphCell>) => void;
  onQuickCloneConnect: (sourceId: string, direction: 'N' | 'S' | 'E' | 'W') => void;
  onCreateConnection: (sourceId: string, targetId: string, sourceAnchor?: AnchorSide) => void;
}

export const CanvasViewport: React.FC<CanvasViewportProps> = ({
  cells,
  selectedIds,
  zoom,
  showGrid,
  showRulers,
  onSelect,
  onUpdateCell,
  onQuickCloneConnect,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [pan, setPan] = useState<Point>({ x: 40, y: 40 });
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [guides, setGuides] = useState<SnapGuide[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [dragState, setDragState] = useState<{
    mode: 'move' | 'resize' | 'rotate' | 'param' | 'pan';
    cellId?: string;
    handle?: AnchorSide;
    startMouse: Point;
    startGeom?: GraphCell['geometry'];
    startPan?: Point;
  } | null>(null);

  const cellMap = new Map(cells.map((c) => [c.id, c]));
  const selectedCell = selectedIds.length === 1 ? cellMap.get(selectedIds[0]) : undefined;

  const toCanvasCoords = (clientX: number, clientY: number): Point => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return {
      x: (clientX - rect.left - pan.x) / zoom,
      y: (clientY - rect.top - pan.y) / zoom,
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragState) return;
    const pt = toCanvasCoords(e.clientX, e.clientY);

    if (dragState.mode === 'pan' && dragState.startPan) {
      setPan({
        x: dragState.startPan.x + (e.clientX - dragState.startMouse.x),
        y: dragState.startPan.y + (e.clientY - dragState.startMouse.y),
      });
      return;
    }

    if (!dragState.cellId || !dragState.startGeom) return;
    const dx = pt.x - dragState.startMouse.x;
    const dy = pt.y - dragState.startMouse.y;
    const sg = dragState.startGeom;

    if (dragState.mode === 'move') {
      const rawGeom = { ...sg, x: sg.x + dx, y: sg.y + dy };
      const { snapped, guides: activeGuides } = calculateSnapAndGuides(
        dragState.cellId,
        rawGeom,
        cells
      );
      setGuides(activeGuides);
      onUpdateCell(dragState.cellId, { geometry: snapped });
    } else if (dragState.mode === 'resize' && dragState.handle) {
      let { x, y, width, height } = sg;
      const h = dragState.handle;
      if (h.includes('E')) width = Math.max(20, sg.width + dx);
      if (h.includes('S')) height = Math.max(20, sg.height + dy);
      if (h.includes('W')) {
        const nextW = Math.max(20, sg.width - dx);
        x = sg.x + (sg.width - nextW);
        width = nextW;
      }
      if (h.includes('N')) {
        const nextH = Math.max(20, sg.height - dy);
        y = sg.y + (sg.height - nextH);
        height = nextH;
      }
      onUpdateCell(dragState.cellId, { geometry: { ...sg, x, y, width, height } });
    } else if (dragState.mode === 'rotate') {
      const cx = sg.x + sg.width / 2;
      const cy = sg.y + sg.height / 2;
      let angle = (Math.atan2(pt.y - cy, pt.x - cx) * 180) / Math.PI + 90;
      if (angle < 0) angle += 360;
      if (e.shiftKey) angle = Math.round(angle / 15) * 15;
      onUpdateCell(dragState.cellId, { geometry: { ...sg, rotation: Math.round(angle) } });
    } else if (dragState.mode === 'param') {
      const ratio = Math.max(0, Math.min(0.5, (pt.x - sg.x) / sg.width));
      onUpdateCell(dragState.cellId, { geometry: { ...sg, paramValue: ratio } });
    }
  };

  const handlePointerUp = () => {
    setDragState(null);
    setGuides([]);
  };

  return (
    <div className="relative flex-1 h-full bg-[#1e1e1e] overflow-hidden select-none">
      {/* Oberes & Linkes Lineal (Rulers) */}
      {showRulers && (
        <>
          <div className="h-5 bg-[#252526] border-b border-[#333] text-[10px] text-neutral-400 flex items-end pl-6">
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} style={{ width: 100 * zoom }} className="border-l border-neutral-600 pl-1 shrink-0">
                {i * 100}
              </div>
            ))}
          </div>
          <div className="w-5 bg-[#252526] border-r border-[#333] text-[10px] text-neutral-400 absolute top-5 bottom-0 left-0 flex flex-col">
            {Array.from({ length: 15 }).map((_, i) => (
              <div key={i} style={{ height: 100 * zoom }} className="border-t border-neutral-600 pt-0.5 shrink-0">
                <span className="-rotate-90 inline-block origin-center">{i * 100}</span>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Haupt-SVG-Arbeitsfläche */}
      <svg
        ref={svgRef}
        className="w-full h-full cursor-crosshair"
        onPointerDown={(e) => {
          if (e.button === 1 || e.altKey) {
            setDragState({ mode: 'pan', startMouse: { x: e.clientX, y: e.clientY }, startPan: pan });
          } else if (e.target === svgRef.current) {
            onSelect([]);
            setEditingId(null);
          }
        }}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        <defs>
          <pattern id="minorGrid" width={10 * zoom} height={10 * zoom} patternUnits="userSpaceOnUse">
            <path d={`M ${10 * zoom} 0 L 0 0 0 ${10 * zoom}`} fill="none" stroke="#282828" strokeWidth="1" />
          </pattern>
          <pattern id="majorGrid" width={50 * zoom} height={50 * zoom} patternUnits="userSpaceOnUse">
            <rect width={50 * zoom} height={50 * zoom} fill="url(#minorGrid)" />
            <path d={`M ${50 * zoom} 0 L 0 0 0 ${50 * zoom}`} fill="none" stroke="#333333" strokeWidth="1" />
          </pattern>
          <marker id="arrowEnd" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <path d="M0,0 L0,6 L9,3 z" fill="#ffffff" />
          </marker>
        </defs>

        {showGrid && <rect width="100%" height="100%" fill="url(#majorGrid)" />}

        <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
          {/* 1. Kanten (Edges) rendern */}
          {cells
            .filter((c) => c.type === 'edge')
            .map((edge) => {
              const pts = computeOrthogonalPath(
                edge,
                edge.sourceId ? cellMap.get(edge.sourceId) : undefined,
                edge.targetId ? cellMap.get(edge.targetId) : undefined
              );
              const d = pts.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
              const isSelected = selectedIds.includes(edge.id);

              return (
                <g key={edge.id} onClick={() => onSelect([edge.id])} className="cursor-pointer">
                  <path d={d} fill="none" stroke="transparent" strokeWidth={12} />
                  <path
                    d={d}
                    fill="none"
                    stroke={isSelected ? '#29b6f6' : String(edge.style.strokeColor || '#ffffff')}
                    strokeWidth={Number(edge.style.strokeWidth || 2)}
                    markerEnd="url(#arrowEnd)"
                  />
                </g>
              );
            })}

          {/* 2. Knoten (Vertices / Shapes) rendern */}
          {cells
            .filter((c) => c.type === 'vertex')
            .map((cell) => {
              const { x, y, width, height, rotation, paramValue = 0.15 } = cell.geometry;
              const cx = x + width / 2;
              const cy = y + height / 2;
              const cut = Math.min(width, height) * paramValue;

              return (
                <g
                  key={cell.id}
                  transform={`rotate(${rotation}, ${cx}, ${cy})`}
                  onPointerEnter={() => setHoveredId(cell.id)}
                  onPointerLeave={() => setHoveredId(null)}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    onSelect([cell.id]);
                    setDragState({
                      mode: 'move',
                      cellId: cell.id,
                      startMouse: toCanvasCoords(e.clientX, e.clientY),
                      startGeom: cell.geometry,
                    });
                  }}
                  onDoubleClick={(e) => {
                    e.stopPropagation();
                    setEditingId(cell.id);
                  }}
                  className="cursor-move"
                >
                  {/* Parametrische Shape-Darstellung (z. B. abgeschrägtes Rechteck wie im Screenshot) */}
                  {cell.style.shape === 'snipRect' ? (
                    <polygon
                      points={`${x + cut},${y} ${x + width - cut},${y} ${x + width},${y + cut} ${x + width},${y + height} ${x},${y + height} ${x},${y + cut}`}
                      fill={String(cell.style.fillColor || '#1e1e1e')}
                      stroke={String(cell.style.strokeColor || '#ffffff')}
                      strokeWidth={Number(cell.style.strokeWidth || 2)}
                    />
                  ) : (
                    <rect
                      x={x}
                      y={y}
                      width={width}
                      height={height}
                      rx={cell.style.rounded ? 10 : 0}
                      fill={String(cell.style.fillColor || '#1e1e1e')}
                      stroke={String(cell.style.strokeColor || '#ffffff')}
Use code with caution.
strokeWidth={Number(cell.style.strokeWidth || 2)} 
/> 
)}
{/* Label text */} 
{editingId !== cell.id && (
)}
{/* Smart Hover Arrows (Quick-Clone + Connect in 4 Richtungen) */}
{hoveredId === cell.id && (

<polygon
points={${cx},${y - 18} ${cx - 6},${y - 8} ${cx + 6},${y - 8}}
className="cursor-pointer hover:opacity-100"
onClick={(e) => { e.stopPropagation(); onQuickCloneConnect(cell.id, 'N'); }}
/>
<polygon
points={${cx},${y + height + 18} ${cx - 6},${y + height + 8} ${cx + 6},${y + height + 8}}
className="cursor-pointer hover:opacity-100"
onClick={(e) => { e.stopPropagation(); onQuickCloneConnect(cell.id, 'S'); }}
/>
<polygon
points={${x + width + 18},${cy} ${x + width + 8},${cy - 6} ${x + width + 8},${cy + 6}}
className="cursor-pointer hover:opacity-100"
onClick={(e) => { e.stopPropagation(); onQuickCloneConnect(cell.id, 'E'); }}
/>
<polygon
points={${x - 18},${cy} ${x - 8},${cy - 6} ${x - 8},${cy + 6}}
className="cursor-pointer hover:opacity-100"
onClick={(e) => { e.stopPropagation(); onQuickCloneConnect(cell.id, 'W'); }}
/>

)}

);
})}
{/* 3. Magnetische Ausrichtungslinien (Snap Guides) */}
{guides.map((g, idx) =>
g.orientation === 'vertical' ? (

) : (

)
)}














return (
<g transform={rotate(${rotation}, ${cx}, ${cy})}>
{/* Gestrichelter blauer Auswahlrahmen */}
{/* 8 blaue Resize-Handles */}
{handles.map((h) => (
<circle
key={h.side}
cx={h.hx}
cy={h.hy}
r={4.5}
fill="#29b6f6"
stroke="#ffffff"
strokeWidth={1}
style={{ cursor: h.cursor }}
onPointerDown={(e) => {
e.stopPropagation();
setDragState({
mode: 'resize',
cellId: selectedCell.id,
handle: h.side,
startMouse: toCanvasCoords(e.clientX, e.clientY),
startGeom: selectedCell.geometry,
});
}}
/>
))}
{/* Rotations-Handle oben rechts/mitte */}
<g
transform={translate(${x + width + 14}, ${y - 14})}
className="cursor-grab"
onPointerDown={(e) => {
e.stopPropagation();
setDragState({
mode: 'rotate',
cellId: selectedCell.id,
startMouse: toCanvasCoords(e.clientX, e.clientY),
startGeom: selectedCell.geometry,
});
}}
>


{/* Parametrische orange Raute (wie im draw.io-Screenshot) */}
{selectedCell.style.shape === 'snipRect' && (
<polygon
points={${x + width * paramValue},${y + 6} ${x + width * paramValue + 6},${y + 12} ${x + width * paramValue},${y + 18} ${x + width * paramValue - 6},${y + 12}}
fill="#ff9800"
stroke="#ffffff"
strokeWidth={1}
className="cursor-ew-resize"
onPointerDown={(e) => {
e.stopPropagation();
setDragState({
mode: 'param',
cellId: selectedCell.id,
startMouse: toCanvasCoords(e.clientX, e.clientY),
startGeom: selectedCell.geometry,
});
}}
/>
)}

);
})()}

{/* Inline-Texteditor bei Doppelklick */}
{editingId && cellMap.get(editingId) && (() => {
const c = cellMap.get(editingId)!;
return (
<input
autoFocus
defaultValue={c.value}
style={{
left: pan.x + c.geometry.x * zoom,
top: pan.y + (c.geometry.y + c.geometry.height / 2 - 14) * zoom,
width: c.geometry.width * zoom,
}}
className="absolute bg-[#252526] text-white text-center border border-[#29b6f6] rounded px-1 py-0.5 text-sm outline-none"
onBlur={(e) => {
onUpdateCell(c.id, { value: e.target.value });
setEditingId(null);
}}
onKeyDown={(e) => {
if (e.key === 'Enter') {
onUpdateCell(c.id, { value: (e.target as HTMLInputElement).value });
setEditingId(null);
}
}}
/>
);
})()}

);
};

Skip to main contentAccessibility help
AI mode
All
News
Videos
Pictures
More




do you know https://www.drawio.com/
Yes, draw.io (also known as diagrams.net) is a widely used, free, open-source diagramming tool for creating flowcharts, network diagrams, UML charts, wireframes, and system architectures.
Key Features
Privacy & Local Storage: It does not require a sign-up or account. You can save diagrams directly to your local device or connect your own cloud storage, meaning the platform never accesses your files.
No Cost or Paywalls: The web app and desktop app are completely free to use, with source code licensed under Apache 2.0.
Broad Integrations: It connects natively with Google Workspace (Drive, Docs, Slides), Microsoft 365 (OneDrive, SharePoint, Teams), Atlassian (Confluence, Jira), GitHub, Notion, and VS Code.
Collaboration & Compatibility: Teams can collaborate in real time using shared cursors. Diagrams can also be exported to PNG, SVG, and PDF, or embedded directly into web pages and documentation.
Are you looking to create a specific type of diagram, or do you need help integrating draw.io with another tool like Confluence, VS Code, or Google Drive?
AI responses may contain errors. Learn more




how well do you know this app ..list all the top menu and their content , tools bar and contents , side bars menu and it conytecnts , expalin how the interface and canvas works
 

www.drawio.com
 +1
Here is a complete breakdown of the menus, toolbars, sidebars, and how the canvas operates in the standard editor. 

www.drawio.com
 +1
1. Top Menu Bar
 

www.drawio.com
 +3
File. Handles document lifecycle and external libraries. Includes New , Open from (Device, Google Drive, OneDrive, Dropbox, GitHub, GitLab, Browser, URL), Save , Save as , Rename , Make a copy , Import from (Visio .vsdx, Gliffy, Lucidchart), Export as (PNG, JPEG, SVG, PDF, HTML, XML, URL), Embed (HTML, SVG, IFrame), Publish , New Library / Open Library , Page Setup (including page animations), and Print . 

www.drawio.com
 +4
Edit. Controls standard manipulation and selection. Includes Undo , Redo , Cut , Copy , Copy as Image , Paste , Delete , Duplicate , Edit Data (metadata/properties), Edit Tooltip , Edit Style (raw CSS-like key-value pairs), Edit Geometry , Edit Link , Select Vertices (all shapes), Select Edges (all connectors), Select All , Select None , and Lock/Unlock . 

www.drawio.com
View. Toggles workspace panels and visual aids. Includes Format Panel , Outline , Layers , Tags , Search Shapes , Scratchpad , Shapes (left sidebar), Page View , Page Scale , Scrollbars , Tooltips , Ruler , Grid , Guides (alignment snap lines), Shadow , Connection Arrows , Connection Points , Zoom In/Out , and Fullscreen . 

www.drawio.com
 +3
Arrange. Manages object positioning, grouping, and automated diagramming. Includes To Front , To Back , Bring Forward , Send Backward , Direction (Flip Horizontal/Vertical, Rotation), Align (Left, Center, Right, Top, Middle, Bottom), Distribute (Horizontal/Vertical), Navigation (Home, Exit Group, Enter Group), Group , Ungroup , Remove from Group , Clear Waypoints , Autosize , Insert (Rectangle, Ellipse, Rhombus, Text, Link, Image, Freehand, Template, Mermaid, PlantUML, SQL, CSV, From Text), and Layout (Horizontal/Vertical Flow, Tree, Radial Tree, Organic, Circle, Mindmap, Org Chart). 

www.drawio.com
 +2
Extras. Controls editor preferences and advanced features. Includes Language , Theme (Classic, Simple, Minimal, Sketch), Appearance (Light, Dark, Automatic), Mathematical Typesetting (LaTeX/AsciiMath), Copy on Connect , Collapse/Expand (container shapes), Autosave , Plugins , Edit Diagram (view/edit raw XML), Tags , and Configuration (JSON editor customization). 

www.drawio.com
 +1
Help. Provides learning and troubleshooting resources. Includes Search (instant command search), Quickstart , User Manual , Keyboard Shortcuts , Support , Download Desktop App , and About . 

www.drawio.com
2. Main Toolbar
Sitting directly beneath the menu bar, the toolbar gives one-click access to frequent actions (some icons stay greyed out until you select an element on the canvas): 

www.drawio.com
 +1
View & History. Panels/View dropdown (toggle sidebars and floating dialogs), Zoom level dropdown (25% to 400%, Fit Window, Page Width), Zoom In (+), Zoom Out (-), Undo, and Redo.
Clipboard & Deletion. Delete (trash icon), To Front, and To Back.
Quick Styling. Fill Color, Line Color, and Shadow toggle.
Connectors & Routing. Connection Type (Line, Link, Arrow) and Waypoints (Straight, Orthogonal/Right-Angle, Curved, Entity Relation).
Insert (+ menu) & Special Tools. A quick-insert dropdown for basic shapes, text, images, templates, and AI/code generation, alongside dedicated buttons for Table (inserts grids/swimlanes) and Freehand (opens a brush overlay to sketch freely).
Right-End View Toggles. Fullscreen (hides all panels), Format Panel toggle, and Collapse/Expand (hides the top title/menu header to save vertical screen space). 

www.drawio.com
 +4
3. Sidebars & Bottom Bar
The workspace is framed by two vertical sidebars and a bottom navigation strip: 

Scribd
Left Sidebar: Shapes Panel
Search Shapes. A live filter box at the top that searches across all built-in and external icon libraries.
Scratchpad. A personal drag-and-drop bucket where you can save custom-styled shapes, groups, or frequently used icons for instant reuse.
Collapsible Shape Libraries. Accordion menus containing categorized vector shapes (General, Misc, Advanced, Basic, Arrows, Flowchart, Entity Relation, UML, BPMN, Mockups).
+ More Shapes... A button at the bottom that opens a catalog of specialized libraries (AWS, Azure, Google Cloud, Kubernetes, Cisco, Floorplans, Electrical, Infographics, etc.). 

YouTube
·Speak About Digital
 +4
Right Sidebar: Format Panel
This panel is context-sensitive — its tabs change depending on what you have clicked: 

drawio-app.com
When nothing is selected (Canvas mode):
Style tab. Applies one-click global color palettes and sketch/hand-drawn effects across the entire diagram. 

www.drawio.com
 +1
When a Shape or Connector is selected:
Style tab. Controls Fill color, Gradient, Line color, Line style (solid, dashed, dotted), Line thickness, Opacity, Rounded corners, Glass effect, Shadow, and Arrowheads/Line jumps.
Text tab. Controls Font family, Size, Bold/Italic/Underline, Alignment, Font color, Background/Border color, Word wrap, Writing direction, and Margin spacing.
Arrange tab. Controls exact X/Y coordinates, Width/Height, Constrain proportions, Rotation angle, Flip, and Bring Forward/Send Backward. 

drawio-app.com
Bottom Bar: Page Tabs
Located along the bottom edge, this works like Excel worksheet tabs. You can add multiple pages (+) to keep complex systems organized in one file, rename tabs, duplicate them, reorder them, or link shapes on Page 1 to jump to Page 2 when clicked. 

www.drawio.com
 +1
4. How the Interface and Canvas Work
Infinite vs. Paged Canvas. By default, the canvas displays page boundaries (e.g., A4 sheets) so you know how your diagram will print or export to PDF. However, the workspace itself is infinite—if you drag a shape past the page border, the canvas automatically expands by adding new virtual pages. You can also turn off Page View for a seamless whiteboard.
Smart Hover Arrows & Dynamic Connections. When you hover over any shape on the canvas, four faint blue directional arrows appear around its edges. Clicking an arrow automatically clones the shape in that direction and connects them. Dragging from an arrow connects to another shape.
Floating vs. Fixed Connections. If you drag a line to the center of a shape (highlighting the whole shape in blue), it creates a floating connection—the arrow automatically slides around the perimeter to maintain the shortest path as you move shapes. If you drag a line to a tiny green x on the edge, it locks to a fixed connection point.
Alignment Guides & Grid Snapping. As you drag elements, magnetic green/blue dashed lines appear automatically to help you align edges and centers with neighboring shapes, while snapping keeps spacing uniform.
Container & Swimlane Behavior. Certain shapes (like tables, pools, and folders) act as containers. Dropping shapes inside them binds them together so moving the container moves everything inside it.
Floating Dialogs (Layers, Outline, Tags). You can open floating mini-windows from the View menu. Layers work like Photoshop layers (allowing you to lock background elements or toggle visibility), Outline acts as a radar mini-map to pan across massive diagrams quickly, and Tags let you filter and hide groups of shapes across different layers at once. 

Medium
·Hasali Edirisinghe
 +4
Would you like a walkthrough on keyboard shortcuts to speed up your workflow, or are you looking to build a specific type of diagram (like a flowchart, UML, or cloud architecture)?
Since AI can make mistakes, you should check the answers.







+19

www.drawio.com
Panels and dialogs in draw.io
By default, in the Classic editor theme the shapes panel is on the left, and the format panel is on the right, and both are visibl...


www.drawio.com
The draw.io diagram editor
Tip: To the right of the menu is a status message showing if there are unsaved edits or if your diagram has been autosaved.


www.drawio.com
Menus in draw.io
In the Classic and Atlas editor themes, the following menus are visible above the drawing canvas. select and edit the shapes and c...

these are many more are the side bar bar , top bar and menu and tools menu and the canvas ...could you now think deep with the info i gave you anf the htose you alsredy supply to rewirte the full working and funmctioonal comprehensive prompt thta i can give codex to desdign a functional replical of draw io for me https://gitdiagram.com/jgraph/drawio https://github.com/jgraph/drawio https://www.drawio.com/docs/ ..let us call it adigundrawsheet .so think deep and write full detailed comprehnsive prompt that will provide replica of draw io
Here is a comprehensive, production-grade architectural and functional specification promptly designed specifically for an AI coding agent (like OpenAI Codex, Claude Code, or Cursor) to build adigundrawsheet .
You can copy and paste this entire prompt directly into your coding agent.
markdown
# SYSTEM & ARCHITECTURE SPECIFICATION: `adigundrawsheet`

Build **adigundrawsheet**, a fully functional, client-side, privacy-first web diagramming and whiteboarding application modeled after **draw.io (diagrams.net)**. The application must run entirely in the browser with local persistence, zero mandatory backend accounts, dark/light theme support, and a rich vector-graph engine.

---

## 1. TECH STACK & CORE ARCHITECTURE
* **Framework:** React 18+ with TypeScript (or Vanilla JS/TS with modular ES classes) and Vite.
* **Rendering Engine:** Interactive HTML5 `<svg>` + HTML5 `<canvas>` hybrid (or structured SVG DOM graph engine inspired by `mxGraph`) supporting crisp infinite zoom, pan, hardware-accelerated selection overlays, and direct DOM text editing.
* **State Management:** Immutable command-pattern history stack (`UndoManager`) supporting unlimited `Undo` / `Redo`, multi-page state, and local `IndexedDB` / `localStorage` auto-persistence.
* **Styling:** Tailwind CSS (configured with a Dark Mode default matching the draw.io dark UI: `#1e1e1e` canvas background, `#252526` panels/bars, `#2d2d30` borders, `#007acc` / `#29b6f6` selection highlights).
* **Export & Parsing Libraries:** `jszip` (for `.vsdx` / compressed XML handling), `jspdf` (for PDF export), native SVG/Canvas serialization (for PNG/JPEG/SVG export), and `mermaid` / `katex` (for diagram-from-code and math typesetting).

---

## 2. APPLICATION SHELL & LAYOUT (`EditorUi`)
Construct a 4-zone viewport-locked (`100vw x 100vh`, `overflow: hidden`) workspace:

### A. Top Header & Menu Bar (`48px` height)
1. **App Brand & Title:**
   * Custom orange/amber diagram icon (`adigundrawsheet` logo) on the top-left.
   * Editable document title input (default: `Untitled Diagram`).
   * **Save Status Pill:** Red alert badge (`#a1262c`) displaying `"Unsaved changes. Click here to save."` whenever dirty state is true; clicking triggers immediate save to LocalStorage/File and hides the badge.
   * **Top-Right Action:** Blue `Share` button (`#1a73e8`) that opens a modal to generate a shareable compressed URL hash (`#R...`) or embeddable `<iframe>` snippet.
2. **Menu Bar (`File`, `Edit`, `View`, `Arrange`, `Extras`, `Help`):**
   * **File:** `New`, `Open from Device (.drawio/.xml/.json)`, `Save` (`Ctrl+S`), `Save As`, `Import from` (Mermaid, CSV, XML), `Export as` (`PNG`, `JPEG`, `SVG`, `PDF`, `XML`, `HTML`), `Embed` (HTML/SVG/IFrame), `Page Setup`, `Print` (`Ctrl+P`).
   * **Edit:** `Undo` (`Ctrl+Z`), `Redo` (`Ctrl+Y`), `Cut`, `Copy`, `Copy as Image`, `Paste`, `Delete`, `Duplicate` (`Ctrl+D`), `Edit Data` (custom key-value metadata modal), `Edit Tooltip`, `Edit Style` (raw style string editor), `Select Vertices`, `Select Edges`, `Select All` (`Ctrl+A`), `Select None`, `Lock/Unlock` (`Ctrl+L`).
   * **View:** Toggle checkboxes for `Format Panel`, `Outline` (floating mini-map), `Layers` (floating layer manager), `Tags`, `Shapes` (left sidebar), `Page View`, `Ruler`, `Grid`, `Guides`, `Shadow`, `Connection Arrows`, `Connection Points`, `Zoom In`, `Zoom Out`, `Fullscreen`.
   * **Arrange:** `To Front`, `To Back`, `Bring Forward`, `Send Backward`, `Direction` (Flip H/V, Rotate 90°), `Align` (Left, Center, Right, Top, Middle, Bottom), `Distribute` (Horizontal, Vertical), `Group` (`Ctrl+G`), `Ungroup` (`Ctrl+Shift+G`), `Autosize`, `Insert` (Rectangle, Ellipse, Rhombus, Text, Image, Freehand, Mermaid, SQL, From Text), `Layout` (Horizontal Flow, Vertical Flow, Tree, Radial Tree, Circle, Organic).
   * **Extras:** `Theme` (Classic, Simple, Minimal, Sketch), `Appearance` (Dark, Light), `Mathematical Typesetting`, `Copy on Connect`, `Autosave`, `Edit Diagram` (raw XML/JSON source modal).
   * **Help:** `Keyboard Shortcuts` modal, `Quickstart`, `About adigundrawsheet`.

### B. Main Toolbar (`36px` height)
Horizontal icon strip with dividers and active/disabled states:
1. **Sidebar Toggle:** Icon button to show/hide the Left Shapes Sidebar.
2. **Zoom Controls:** Dropdown (`25%`, `50%`, `75%`, `100%`, `125%`, `150%`, `200%`, `Fit Window`, `Page Width`), `Zoom In (+)`, `Zoom Out (-)`.
3. **History & Clipboard:** `Undo`, `Redo`, `Delete` (Trash icon).
4. **Z-Order:** `To Front`, `To Back`.
5. **Quick Styling:** `Fill Color` picker (with color swatches + hex input), `Line Color` picker, `Shadow` toggle.
6. **Connectors:** `Connection Type` dropdown (Line, Directional Arrow, Bidirectional Arrow, Link) and `Waypoint Routing` dropdown (`Straight`, `Orthogonal / Right-Angle`, `Curved`, `Entity-Relation`).
7. **Quick Insert (`+` Menu) & Tools:**
   * `+` dropdown: `Rectangle`, `Ellipse`, `Rhombus`, `Text`, `Image`, `Template`, `Mermaid Diagram`, `From Text`.
   * `Table` icon: Grid selector (e.g., `3x3`, `4x5`) to insert structured tables/swimlanes.
   * `Freehand` brush icon: Opens a floating brush toolbar (color, stroke width, opacity, erase) for freehand SVG path drawing.
   * `AI / Magic Layout` & `Auto-Layout` icons.
8. **Right-Side Toggles:** `Fullscreen`, `Format Panel` toggle, and `Collapse/Expand Header` chevron (`^`).

### C. Left Sidebar: Stencil & Shape Palettes (`240px` width, resizable)
1. **Live Shape Search:** Top input (`Type / to search`) that filters all shapes across all loaded libraries in real time by name and tags, rendering matching SVG previews in a grid.
2. **Collapsible Accordion Stencil Libraries:**
   Implement expandable/collapsible categories with crisp SVG thumbnails (hovering displays an enlarged tooltip preview; dragging or clicking places the shape onto the canvas):
   * **Core Libraries:** `General` (Rectangle, Rounded Rect, Text, Ellipse, Square, Circle, Triangle, Rhombus, Parallelogram, Hexagon, Cylinder/Database, Cloud, Actor, Note, Document, Card, Step, Callout, Swimlane/Container), `Misc`, `Advanced`, `Basic`, `Arrows`.
   * **Domain & Clipart Libraries:** `Flowchart` (Process, Decision, Terminator, Data, Predefined Process, Manual Input, Delay, Merge, Or), `Clipart / Computer`, `Clipart / Finance`, `Clipart / Various`, `Clipart / Networking`, `Clipart / People`, `Clipart / Telecommunication`.
   * **Enterprise, Cloud & Architecture Libraries:**
     * `Active Directory`, `Android`, `Atlassian` (`Apps`, `Work Types`), `Network 2018`.
     * `SAP` (`Annotations and Interfaces`, `Connectors`, `Foundational`, `Integration Suite`, `App Dev Automation`, `Data Analytics`, `AI`, `BTP SaaS`, `Generic Icons`, `Essentials`, `Components`, `Area Shapes`, `Build Workzone`, `Semantic Accent`, `Text Elements`).
     * `Office` (`Clouds`, `Communications`, `Concepts`, `Databases`, `Devices`, `Security`, `Servers`, `Services`, `Sites`, `Users`).
     * `OpenStack` (`Blue`, `Grey`, `Green`, `Red`).
     * `Rack` (`General`, `APC`, `Cisco`, `Dell`, `F5`, `HP`, `HPE Aruba`, `IBM`, `Oracle`).
     * `Veeam` (`Auxiliary`, `Data Center`, `Features`, `General`, `Products and Components`, `Software`, `States`, `Storage`, `3D`).
     * `ArchiMate 4` & `Archimate 3.2` (`Common`, `Relationships`, `Motivation`, `Strategy`, `Business`, `Application`, `Technology`, `Implementation`).
     * `Azure` (`Identity`, `Integration`, `Intune`, `IoT`, `Management and Governance`, `Migrate`, `Mixed Reality`, `Mobile`, `Monitor`, `Networking`, `Power Platform`, `Security`, `Storage`, `Web`), `CAE / Companies`.
     * `Citrix` (`Resources`, `NetScaler`, `Networking`, `Authentication`), `Dynamics365`, `GCP` (`Categories`, `Core Products`, `Paths`, `Zones`, `Service Cards`, `Compute`, `API Management`, `Security`).
3. **Bottom Button:** Blue `+ More Shapes` button opening a modal checklist where users can enable/disable additional stencil sets (AWS, Kubernetes, Cisco, UML, BPMN, Electrical, Floorplans) or import custom `.xml` shape libraries.

### D. Right Sidebar: Context-Sensitive Format Panel (`260px` width)
Dynamically switches tabs based on current canvas selection:

#### Mode 1: Canvas Selected (No shapes selected)
* **Diagram Tab:**
  * *View Checkboxes:* `Grid` (with grid size `px` stepper and grid color picker), `Page View` (toggle infinite whiteboard vs. paged sheets), `Background` (color picker + background image URL), `Connection Arrows`, `Connection Points`, `Guides`.
  * *Paper Size:* Dropdown (`A4`, `A3`, `Letter`, `Legal`, `Custom`), `Portrait` / `Landscape` radio toggle.
* **Style Tab:**
  * Global diagram theme presets (one-click color palette cards that re-theme existing shapes) and a `Sketch` toggle (applies hand-drawn jitter/roughness filter to all edges and fills).

#### Mode 2: Shape or Connector Selected
* **Style Tab:**
  * *Quick Color Palette Carousel:* Paginated grid of curated color swatches (fills + matching borders).
  * *Fill:* Checkbox toggle, Fill Color picker, `Gradient` checkbox (with secondary color + direction: North, South, East, West).
  * *Line:* Checkbox toggle, Stroke Color picker, Line Pattern dropdown (`Solid`, `Dashed`, `Dotted`, `Dash-Dot`), Line Width (`pt` stepper), `Perimeter` spacing (`pt`), `Opacity` (`0–100%` slider/stepper).
  * *Effects:* `Rounded` corners, `Glass`, `Shadow`, `Sketch` checkboxes.
  * *Connector Specific (when edge selected):* `Line Start` arrowhead, `Line End` arrowhead, `Waypoints` (Straight, Orthogonal, Curved), `Line Jumps` (None, Arc, Gap, Sharp).
  * *Bottom Actions:* `Edit Style...`, `Copy Style`, `Set as Default Style`, and collapsible `Property / Value` key-value inspector.
* **Text Tab:**
  * `Font` family selector, `Style` (`B`, `I`, `U`, `S`), `Size` (`pt`), `Alignment` (Left, Center, Right; Top, Middle, Bottom), `Font Color`, `Background Color`, `Border Color`, `Word Wrap`, `Formatted Text` (HTML/LaTeX), `Writing Direction`, and `Spacing` (Top, Bottom, Left, Right margins).
* **Arrange Tab:**
  * `To Front` / `To Back`, `Bring Forward` / `Send Backward`.
  * `Size`: `Width` (`pt`), `Height` (`pt`), `Constrain Proportions` lock, `Autosize` button.
  * `Position`: `Left (X)` (`pt`), `Top (Y)` (`pt`).
  * `Angle`: Rotation degree stepper (`0–360°`), `Flip Horizontal`, `Flip Vertical`.
Use code with caution.
Group / Ungroup buttons.
E. Bottom Page Bar (30px height)
+ button to add a new diagram page.
Hamburger menu button listing all pages for quick jumping.
Interactive Page Tabs (Page-1, Page-2, etc.) with context menu (Rename, Duplicate, Delete, Move Left/Right).
Bottom-right Help / Keyboard Shortcuts quick icon.
3. CANVAS & GRAPH INTERACTION ENGINE (mxGraph Behavior)
Implement every core interaction mechanic accurately:
Rulers & Grid:
Top horizontal ruler and left vertical ruler (0, 100, 200, 300... pixel markings) that dynamically scale and offset with pan/zoom and highlight the active cursor position with a hairline indicator.
Crisp SVG/Canvas minor and major grid lines that adapt to zoom levels.
Selection Bounding Box & Handles:
Clicking a shape renders a dashed blue selection outline (#29b6f6) with 8 circular blue resize handles (corners + midpoints).
Rotation Handle: A circular blue rotation arrow icon positioned above the top-center handle (cur-rotate) allowing smooth angle rotation with Shift-snap to 15° increments.
Shape-Specific Yellow/Orange Adjustment Diamonds: Parametric shapes (like the chamfered/folded-corner rectangle, rounded rectangle, arrows, cylinders) display an orange diamond handle (#ff9800) inside the corner that dynamically adjusts corner radius, chamfer depth, or arrow head width when dragged.
Smart Hover Arrows & Quick-Clone:
Hovering over any unselected or selected shape displays 4 semi-transparent directional blue arrows (North, South, East, West) outside its perimeter.
Click an arrow: Clones the shape 80px away in that direction and connects them with an orthogonal arrow.
Drag from an arrow: Draws a live preview connector that snaps to another target shape.
Floating vs. Fixed Connections & Orthogonal Edge Routing:
Fixed Connection Points: Hovering near a shape reveals green x anchor points along its perimeter (N, NE, E, SE, S, SW, W, NW). Dragging a connector to an x locks the endpoint to that exact anchor.
Floating Connections: Dragging a connector to the interior of a shape highlights the entire shape perimeter in blue; the connector dynamically slides along the perimeter to always take the shortest path as shapes move.
Orthogonal Router: Right-angle connectors automatically route around source/target bounding boxes and expose draggable midpoint handles so users can manually adjust segment positions.
Magnetic Alignment Guides & Snapping:
Dragging or resizing a shape projects temporary green/blue dashed alignment lines whenever its edges or center align with nearby shapes, snapping cleanly within a 5px threshold.
Inline Rich Text Editing:
Double-clicking any shape or connector (or pressing F2 / typing immediately while selected) opens an inline WYSIWYG text editor directly over the element. Pressing Ctrl+Enter or clicking outside commits the text.
Containers, Swimlanes & Layers:
Dragging shapes inside a Swimlane or Container shape automatically parents them; moving or collapsing (-/+ toggle) the container moves/hides all child elements.
Floating Layers Window allows creating layers, reordering z-index, toggling eye visibility, and locking background layers.
Navigation & Keyboard Shortcuts:
Space + Drag or Middle-Mouse Drag to pan canvas; Ctrl + Mouse Wheel to zoom at cursor; Rubber-band drag on empty canvas for multi-selection.
Full shortcut support: Ctrl+Z (Undo), Ctrl+Y (Redo), Ctrl+C/V/X (Clipboard), Ctrl+D (Duplicate), Ctrl+G (Group), Delete/Backspace (Remove), Arrow Keys (Nudge 1px or 10px with Shift).
4. SERIALIZATION & FILE FORMATS
Native Format (.drawio / .xml / .json): Serialize the full multi-page graph model (cells, geometry x,y,w,h, style strings, edge waypoints, metadata properties, and layer hierarchy) into clean XML/JSON so files can be saved, downloaded, and re-opened losslessly.
Image & Document Export:
Export PNG / JPEG: Renders the SVG graph onto an offscreen high-DPI <canvas> (with optional transparent background and crop padding) and triggers file download.
Export SVG: Exports standalone clean vector SVG with embedded fonts and styles.
Export PDF: Embeds the high-res vector/raster diagram into a properly sized PDF page.
5. EXECUTION INSTRUCTIONS
Scaffold the project cleanly with modular separation:
src/engine/ (Graph model, SVG renderer, Orthogonal router, Selection/Resize/Rotate handlers, UndoManager, Alignment guides).
src/stencils/ (Parametric SVG shape definitions and categorized stencil registries for General, Flowchart, Cloud/Azure/GCP, SAP, Office, Rack, Veeam, ArchiMate).
src/components/ (TopHeader, MenuBar, MainToolbar, LeftSidebar, RightFormatPanel, BottomPageBar, FloatingDialogs for Layers/Outline/MoreShapes).
src/io/ (XML/JSON serializer, PNG/SVG/PDF exporters, Mermaid-to-Graph parser).
Ensure zero placeholder UI—every menu item, toolbar button, color picker, stencil drag-and-drop, connector routing mode, resize/rotate/orange-diamond handle, multi-page tab, and export option must be genuinely interactive and functional out of the box.

<FollowUp>
Would you like me to also generate a **starter code structure** or the **JSON/SVG stencil definitions** for the specialized libraries (like SAP, Azure, GCP, and Rack shapes) so Codex can populate the left sidebar immediately?
</FollowUp>
AI responses may contain errors. Learn more




you did not cover all the side bar here are ...more ....rthink deep there more .....list themm alll as an addendum .....then <FollowUp> generate a **starter code structure** or the **JSON/SVG stencil definitions** for the specialized libraries (like SAP, Azure, GCP, and Rack shapes) so Codex can populate the left sidebar immediately
Here is the complete addendum covering every single shape library and category visible in your newly uploaded screenshots—along with the remaining standard draw.io libraries—followed by the starter code structure and JSON/SVG stencil registry you can feed directly into Codex.
ADDENDUM: Complete Left Sidebar Stencil Catalog foradigundrawsheet
Append this exhaustive library tree to Section 2.C (Left Sidebar: Stencil & Shape Palettes) of your Codex specification:
1. Business Process, Modeling & Systems Engineering
BPMN 2.0: BPMN 2.0 General , BPMN 2.0 Tasks, BPMN 2.0 Choreographies, BPMN 2.0 Events, BPMN 2.0 Gateways.
SysML: SysML / Model Elements , SysML / Blocks, SysML / Ports and Flows, SysML / Constraint Blocks, SysML / Activities, SysML / Interactions, SysML / State Machines, SysML / UseCases, SysML / Allocations, SysML / Requirements, SysML / Profiles, SysML / Stereotypes.
Archimate: Archimate 3.2 / Implementation and Migration (plusCommon,Relationships,Motivation,Strategy,Business,Application,Technology),ArchiMate 2.1,ArchiMate 4.
Lean & Software Engineering: Value Stream Mapping , Data Flow Diagram, Entity Relation, UML, UML 2.5, Sitemap.
2. UI Wireframing & Web Frameworks
Mockups: Mockup Buttons, Mockup Containers, Mockup Forms, Mockup Graphics, Mockup Markup, Mockup Misc, Mockup Navigation, Mockup Text.
Mobile & Web UI: iOS Icons, iOS UI, iOS6, Android, Bootstrap, Material Design.
3. Cloud Providers (Complete Multi-Vendor Sets)
AWS (AWS17 / AWS18/ AWS19+): AWS17 / Analytics ,AWS17 / Application Services,AWS17 / Artificial Intelligence,AWS17 / Business Productivity,AWS17 / Compute,AWS17 / Contact Center,AWS17 / Database,AWS17 / Desktop and App Streaming,AWS17 / Developer Tools,AWS17 / Game Development,AWS17 / General, AWS17 / Groups, AWS17 / Internet of Things, AWS17 / Management Tools, AWS17 / Messaging, AWS17 / Migration, AWS17 / Mobile Services, AWS17 / Network and Content Delivery, AWS17 / On-Demand Workforce, AWS17 / SDK, , .AWS17 / Security Identity and Compliance​AWS17 / StorageAWS18 / Arrows
Google Cloud ( GCP& GCP Icons):
GCP: GCP / Data Analytics, GCP / Data Transfer, GCP / AI and Machine Learning, GCP / Internet of Things, GCP / Databases, GCP / Storage, GCP / Operations, GCP / Networking, GCP / CI - CD, GCP / Expanded Product Cards, GCP / Product Cards, GCP / General Icons, GCP / Compute, GCP / API Management, GCP / Security, GCP / Zones, GCP / Paths.
GCP Icons: GCP Icons / AI and Machine Learning , GCP Icons / Compute, GCP Icons / Serverless, GCP Icons / Analytics, GCP Icons / Operations, GCP Icons / Networking, GCP Icons / CI/CD, GCP Icons / Integration Services, GCP Icons / API Management, GCP Icons / Internet of Things, GCP Icons / Databases, GCP Icons / Storage, GCP Icons / Security, GCP Icons / Migration, GCP Icons / Hybrid and Multi-Cloud, GCP Icons / Open Source Icons, GCP Icons / Data Analytics, GCP Icons / Developer Tools, GCP Icons / Expanded Product Cards, GCP Icons / Generic, GCP Icons / Management Tools.
IBM Cloud ( IBM): IBM / Analytics , IBM / Applications, IBM / Blockchain, IBM / Data, IBM / DevOps, IBM / Infrastructure, IBM / Management, IBM / Miscellaneous, IBM / Security, IBM / Social, IBM / Users, IBM / VPC, IBM / Boxes, IBM / Connectors, IBM / Groups, IBM / Actors, IBM / AI, IBM / Compute, IBM / Containers, IBM / Network, IBM / Observability, IBM / Storage.
Salesforce: Salesforce / Components , Salesforce / Product, Salesforce / Platform, Salesforce / Industry.
Alibaba Cloud & Kubernetes: Alibaba Cloud , Kubernetes.
4. Enterprise Networking, Security & Hardware
Cisco & Cisco Safe: Cisco / Servers , Cisco / Storage, Cisco / Switches, Cisco / Wireless, Cisco Safe / Architecture, Cisco Safe / Business Icons, Cisco Safe / Capability, Cisco Safe / Design, Cisco Safe / IoT Things Icons, Cisco Safe / People, Places, Things, Cisco Safe / Security Icons, Cisco Safe / Technology Icons, Cisco Safe / Threat.
Allied Telesis & Cumulus: Allied Telesis / Buildings , Allied Telesis / Computer and Terminals, Allied Telesis / Media Converters, Allied Telesis / Security, Allied Telesis / Storage, Allied Telesis / Switch, Allied Telesis / Wireless, Cumulus.
Citrix: Citrix / Locations , Citrix / Users and Devices, Citrix / Cloud Services, Citrix / Components, Citrix / Resources, Citrix / NetScaler, Citrix / Networking, Citrix / Authentication.
General Networking: Network 2025 , Network 2018.
5. Additional Built-In + More Shapes Libraries (Standard draw.io Catalog)
Engineering & CAD: Floorplans, Electrical (Logic Gates, Resistors, Capacitors, Switches, Transistors, Instruments), PID (Process & Instrumentation Diagrams: Valves, Pumps, Vessels, Heat Exchangers), Cabinet (Server Racks & Patch Panels).
Visual & Infographics: Infographics, Signs (Healthcare, Safety, Transportation, Sports), Web Icons, EIP (Enterprise Integration Patterns), Threat Modeling.
STARTER CODE STRUCTURE & JSON/SVG STENCIL REGISTRY
Give this starter architecture and stencil registry directly to Codex so it can scaffold adigundrawsheet and render the entire left sidebar immediately:
ASCII
adigundrawsheet/
├── package.json
├── index.html
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── types/
    │   └── graph.ts                # Cell, Vertex, Edge, Geometry, Style, Page interfaces
    ├── engine/
    │   ├── GraphStore.ts           # Multi-page state, Undo/Redo command history, LocalStorage sync
    │   ├── OrthogonalRouter.ts     # Manhattan/right-angle edge routing + floating perimeter math
    │   ├── AlignmentEngine.ts      # Magnetic snap guides & 5px threshold detection
    │   └── Exporter.ts             # XML/JSON serialization, SVG, high-DPI PNG, and PDF export
    ├── stencils/
    │   ├── stencilTypes.ts         # StencilCategory & StencilItem definitions
    │   ├── stencilRegistry.ts      # Master categorized registry (all 120+ sidebar accordions)
    │   └── parametricShapes.ts     # Dynamic SVG path generators (chamfered rect, cylinder, swimlane)
    └── components/
        ├── TopHeader.tsx           # Brand logo, editable title, red "Unsaved changes" pill, Share modal
        ├── MenuBar.tsx             # File, Edit, View, Arrange, Extras, Help dropdowns
        ├── MainToolbar.tsx         # Zoom, Undo/Redo, Fill/Stroke, Waypoints, Freehand, Table, Panels
        ├── LeftSidebar.tsx         # Live `/` search + virtualized accordion stencil tree + More Shapes
        ├── CanvasViewport.tsx      # Rulers, Grid, SVG graph layer, selection handles, orange diamond
        ├── RightFormatPanel.tsx    # Context-sensitive Style / Text / Arrange / Diagram inspector
        └── BottomPageBar.tsx       # Page tabs (+, menu, Page-1, rename/duplicate)
Use code with caution.
src/stencils/stencilTypes.ts
typescript
export interface StencilItem {
  id: string;
  name: string;
  tags: string[];
  defaultWidth: number;
  defaultHeight: number;
  defaultStyle: string;
  /** Inline SVG inner elements rendered inside a 0 0 100 100 viewBox */
  previewSvg: string;
  /** Optional parametric handle (e.g., 'chamfer', 'cornerRadius', 'cylinderDepth') */
  handleType?: 'chamfer' | 'cornerRadius' | 'cylinderDepth' | 'arrowHead';
}

export interface StencilCategory {
  id: string;
  group: string;
  title: string;
  enabledByDefault: boolean;
  items: StencilItem[];
}
Use code with caution.
src/stencils/stencilRegistry.ts (Seed Data + Full Category Skeleton)
typescript
import { StencilCategory, StencilItem } from './stencilTypes';

// Reusable vector icon builder for enterprise/cloud badges so every category renders crisp SVGs immediately
const makeCloudNode = (
  id: string,
  name: string,
  tags: string[],
  bg: string,
  accent: string,
  glyphPath: string
): StencilItem => ({
  id,
  name,
  tags,
  defaultWidth: 68,
  defaultHeight: 68,
  defaultStyle: `shape=cloudNode;fillColor=${bg};strokeColor=${accent};fontColor=#ffffff;verticalLabelPosition=bottom;verticalAlign=top;`,
  previewSvg: `
    <rect x="8" y="8" width="84" height="84" rx="12" fill="${bg}" stroke="${accent}" stroke-width="4"/>
    <path d="${glyphPath}" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  `,
});

export const STENCIL_CATEGORIES: StencilCategory[] = [
  {
    id: 'general',
    group: 'Core',
    title: 'General',
    enabledByDefault: true,
    items: [
      {
        id: 'rect',
        name: 'Rectangle',
        tags: ['box', 'square', 'process'],
        defaultWidth: 120,
        defaultHeight: 60,
        defaultStyle: 'rounded=0;whiteSpace=wrap;fillColor=#1e1e1e;strokeColor=#ffffff;',
        previewSvg: '<rect x="10" y="22" width="80" height="56" fill="none" stroke="currentColor" stroke-width="5"/>',
      },
      {
        id: 'rounded-rect',
        name: 'Rounded Rectangle',
        tags: ['box', 'pill', 'card'],
        defaultWidth: 120,
        defaultHeight: 60,
        defaultStyle: 'rounded=1;arcSize=16;whiteSpace=wrap;fillColor=#1e1e1e;strokeColor=#ffffff;',
        handleType: 'cornerRadius',
        previewSvg: '<rect x="10" y="22" width="80" height="56" rx="12" fill="none" stroke="currentColor" stroke-width="5"/>',
      },
      {
        id: 'snip-rect',
        name: 'Snip Single/Double Corner Rectangle',
        tags: ['chamfer', 'cut', 'card', 'tab'],
        defaultWidth: 120,
        defaultHeight: 80,
        defaultStyle: 'shape=snipRect;snipSize=16;whiteSpace=wrap;fillColor=#1e1e1e;strokeColor=#ffffff;',
        handleType: 'chamfer',
        previewSvg: '<polygon points="24,18 76,18 90,32 90,82 10,82 10,32" fill="none" stroke="currentColor" stroke-width="5"/>',
      },
      {
        id: 'ellipse',
        name: 'Ellipse',
        tags: ['circle', 'oval', 'start', 'end'],
        defaultWidth: 100,
        defaultHeight: 60,
        defaultStyle: 'ellipse;whiteSpace=wrap;fillColor=#1e1e1e;strokeColor=#ffffff;',
        previewSvg: '<ellipse cx="50" cy="50" rx="40" ry="28" fill="none" stroke="currentColor" stroke-width="5"/>',
      },
      {
        id: 'rhombus',
        name: 'Diamond / Decision',
        tags: ['decision', 'if', 'branch', 'flowchart'],
        defaultWidth: 90,
        defaultHeight: 90,
        defaultStyle: 'rhombus;whiteSpace=wrap;fillColor=#1e1e1e;strokeColor=#ffffff;',
        previewSvg: '<polygon points="50,10 90,50 50,90 10,50" fill="none" stroke="currentColor" stroke-width="5"/>',
      },
      {
        id: 'cylinder',
        name: 'Database / Cylinder',
        tags: ['db', 'storage', 'sql', 'disk'],
        defaultWidth: 70,
        defaultHeight: 90,
        defaultStyle: 'shape=cylinder;whiteSpace=wrap;fillColor=#1e1e1e;strokeColor=#ffffff;',
        handleType: 'cylinderDepth',
        previewSvg: '<path d="M20,24 C20,14 80,14 80,24 L80,76 C80,86 20,86 20,76 Z M20,24 C20,34 80,34 80,24" fill="none" stroke="currentColor" stroke-width="5"/>',
      },
      {
        id: 'swimlane',
        name: 'Swimlane / Container',
        tags: ['pool', 'group', 'container', 'bpmn'],
        defaultWidth: 240,
        defaultHeight: 160,
        defaultStyle: 'swimlane;startSize=28;fillColor=#252526;strokeColor=#ffffff;',
        previewSvg: '<rect x="12" y="14" width="76" height="72" fill="none" stroke="currentColor" stroke-width="5"/><line x1="12" y1="32" x2="88" y2="32" stroke="currentColor" stroke-width="5"/>',
      },
    ],
  },
  {
    id: 'bpmn-general',
    group: 'BPMN 2.0',
    title: 'BPMN 2.0 General',
    enabledByDefault: true,
    items: [
      {
        id: 'bpmn-start-event',
        name: 'Start Event',
        tags: ['bpmn', 'trigger', 'begin'],
        defaultWidth: 50,
        defaultHeight: 50,
        defaultStyle: 'ellipse;fillColor=#1e1e1e;strokeColor=#4caf50;strokeWidth=2;',
        previewSvg: '<circle cx="50" cy="50" r="34" fill="none" stroke="#4caf50" stroke-width="5"/>',
      },
      {
        id: 'bpmn-end-event',
        name: 'End Event',
        tags: ['bpmn', 'terminate', 'finish'],
        defaultWidth: 50,
        defaultHeight: 50,
        defaultStyle: 'ellipse;fillColor=#1e1e1e;strokeColor=#f44336;strokeWidth=4;',
        previewSvg: '<circle cx="50" cy="50" r="34" fill="none" stroke="#f44336" stroke-width="9"/>',
      },
      {
        id: 'bpmn-exclusive-gateway',
        name: 'Exclusive Gateway (XOR)',
        tags: ['bpmn', 'decision', 'gateway'],
        defaultWidth: 60,
        defaultHeight: 60,
        defaultStyle: 'rhombus;fillColor=#1e1e1e;strokeColor=#ff9800;strokeWidth=2;',
        previewSvg: '<polygon points="50,12 88,50 50,88 12,50" fill="none" stroke="#ff9800" stroke-width="5"/><path d="M38,38 L62,62 M62,38 L38,62" stroke="#ff9800" stroke-width="5"/>',
      },
    ],
  },
  {
    id: 'aws17-compute',
    group: 'AWS',
    title: 'AWS17 / Compute',
    enabledByDefault: true,
    items: [
      makeCloudNode('aws-ec2', 'EC2 Instance', ['aws', 'vm', 'server', 'compute'], '#3b2314', '#ff9900', 'M32,32 H68 V68 H32 Z M42,20 V32 M58,20 V32 M42,68 V80 M58,68 V80'),
      makeCloudNode('aws-lambda', 'AWS Lambda', ['aws', 'serverless', 'function'], '#3b2314', '#ff9900', 'M34,72 L50,28 L66,72 M40,56 H60'),
      makeCloudNode('aws-ecs', 'ECS Container', ['aws', 'docker', 'container'], '#3b2314', '#ff9900', 'M50,22 L76,36 V64 L50,78 L24,64 V36 Z'),
    ],
  },
  {
    id: 'azure-networking',
    group: 'Azure',
    title: 'Azure / Networking',
    enabledByDefault: true,
    items: [
      makeCloudNode('az-vnet', 'Virtual Network', ['azure', 'vnet', 'subnet'], '#0f2942', '#0078d4', 'M28,50 H72 M38,34 L24,50 L38,66 M62,34 L76,50 L62,66'),
      makeCloudNode('az-lb', 'Load Balancer', ['azure', 'traffic', 'lb'], '#0f2942', '#0078d4', 'M24,50 H52 M52,50 L74,30 M52,50 L74,50 M52,50 L74,70'),
    ],
  },
  {
    id: 'gcp-compute',
    group: 'GCP',
    title: 'GCP Icons / Compute',
    enabledByDefault: true,
    items: [
      makeCloudNode('gcp-gce', 'Compute Engine', ['gcp', 'google', 'vm'], '#162d47', '#4285f4', 'M30,30 H70 V70 H30 Z M42,42 H58 V58 H42 Z'),
      makeCloudNode('gcp-run', 'Cloud Run', ['gcp', 'serverless', 'container'], '#162d47', '#4285f4', 'M28,30 L72,50 L28,70 L40,50 Z'),
    ],
  },
  {
    id: 'sap-btp',
    group: 'SAP',
    title: 'SAP / Integration Suite',
    enabledByDefault: true,
    items: [
      makeCloudNode('sap-cpi', 'Cloud Integration', ['sap', 'btp', 'integration', 'api'], '#102a43', '#008fd3', 'M30,50 A20,20 0 1,1 70,50 A20,20 0 1,1 30,50 M42,50 H58'),
      makeCloudNode('sap-hana', 'SAP HANA DB', ['sap', 'database', 'memory'], '#102a43', '#008fd3', 'M26,32 C26,22 74,22 74,32 V68 C74,78 26,78 26,68 Z'),
    ],
  },
  {
    id: 'rack-cisco',
    group: 'Rack & Network',
    title: 'Cisco / Switches',
    enabledByDefault: true,
    items: [
      makeCloudNode('cisco-switch', 'Layer 3 Switch', ['cisco', 'network', 'switch', 'rack'], '#12343b', '#049fd9', 'M24,38 H76 V62 H24 Z M32,50 H44 M56,50 H68'),
      makeCloudNode('cisco-fw', 'ASA Firewall', ['cisco', 'security', 'firewall'], '#3b1818', '#e53935', 'M24,30 H76 V70 H24 Z M24,44 H76 M24,56 H76 M50,30 V44 M38,44 V56 M62,56 V70'),
    ],
  },
];

/**
 * Full Sidebar Category Manifest (renders all 120+ accordion sections in LeftSidebar.tsx;
 * categories without explicit custom items auto-populate parametric vector badges)
 */
export const SIDEBAR_ACCORDION_MANIFEST: string[] = [
  'General', 'Misc', 'Advanced', 'Basic', 'Arrows', 'Flowchart', 'Entity Relation',
  'BPMN 2.0 General', 'BPMN 2.0 Tasks', 'BPMN 2.0 Choreographies', 'BPMN 2.0 Events', 'BPMN 2.0 Gateways',
  'SysML / Model Elements', 'SysML / Blocks', 'SysML / Ports and Flows', 'SysML / Constraint Blocks',
  'SysML / Activities', 'SysML / Interactions', 'SysML / State Machines', 'SysML / UseCases',
  'SysML / Allocations', 'SysML / Requirements', 'SysML / Profiles', 'SysML / Stereotypes',
  'Value Stream Mapping', 'Data Flow Diagram', 'UML', 'UML 2.5', 'Sitemap', 'Bootstrap',
  'iOS Icons', 'iOS UI', 'iOS6', 'Android', 'Kubernetes',
  'Mockup Buttons', 'Mockup Containers', 'Mockup Forms', 'Mockup Graphics', 'Mockup Markup', 'Mockup Misc', 'Mockup Navigation', 'Mockup Text',
  'Salesforce / Components', 'Salesforce / Product', 'Salesforce / Platform', 'Salesforce / Industry',
  'Alibaba Cloud',
  'Allied Telesis / Buildings', 'Allied Telesis / Computer and Terminals', 'Allied Telesis / Media Converters',
  'Allied Telesis / Security', 'Allied Telesis / Storage', 'Allied Telesis / Switch', 'Allied Telesis / Wireless',
  'AWS17 / Analytics', 'AWS17 / Application Services', 'AWS17 / Artificial Intelligence', 'AWS17 / Business Productivity',
  'AWS17 / Compute', 'AWS17 / Contact Center', 'AWS17 / Database', 'AWS17 / Desktop and App Streaming',
  'AWS17 / Developer Tools', 'AWS17 / Game Development', 'AWS17 / General', 'AWS17 / Groups',
  'AWS17 / Internet of Things', 'AWS17 / Management Tools', 'AWS17 / Messaging', 'AWS17 / Migration',
  'AWS17 / Mobile Services', 'AWS17 / Network and Content Delivery', 'AWS17 / On-Demand Workforce',
  'AWS17 / SDK', 'AWS17 / Security Identity and Compliance', 'AWS17 / Storage', 'AWS18 / Arrows',
  'Cisco / Servers', 'Cisco / Storage', 'Cisco / Switches', 'Cisco / Wireless',
  'Cisco Safe / Architecture', 'Cisco Safe / Business Icons', 'Cisco Safe / Capability', 'Cisco Safe / Design',
Use code with caution.
'Cisco Safe / IoT Things Icons', 'Cisco Safe / People, Places, Things', 'Cisco Safe / Security Icons',
'Cisco Safe / Technology Icons', 'Cisco Safe / Threat', 'Cumulus',
'Citrix / Locations', 'Citrix / Users and Devices', 'Citrix / Cloud Services', 'Citrix / Components',
'Citrix / Resources', 'Citrix / NetScaler', 'Citrix / Networking', 'Citrix / Authentication',
'GCP / Data Analytics', 'GCP / Data Transfer', 'GCP / AI and Machine Learning', 'GCP / Internet of Things',
'GCP / Databases', 'GCP / Storage', 'GCP / Operations', 'GCP / Networking', 'GCP / CI - CD',
'GCP / Expanded Product Cards', 'GCP / Product Cards', 'GCP / General Icons',
'GCP Icons / AI and Machine Learning', 'GCP Icons / Compute', 'GCP Icons / Serverless', 'GCP Icons / Analytics',
'GCP Icons / Operations', 'GCP Icons / Networking', 'GCP Icons / CI/CD', 'GCP Icons / Integration Services',
'GCP Icons / API Management', 'GCP Icons / Internet of Things', 'GCP Icons / Databases', 'GCP Icons / Storage',
'GCP Icons / Security', 'GCP Icons / Migration', 'GCP Icons / Hybrid and Multi-Cloud', 'GCP Icons / Open Source Icons',
'GCP Icons / Developer Tools', 'GCP Icons / Generic', 'GCP Icons / Management Tools',
'IBM / Analytics', 'IBM / Applications', 'IBM / Blockchain', 'IBM / Data', 'IBM / DevOps',
'IBM / Infrastructure', 'IBM / Management', 'IBM / Miscellaneous', 'IBM / Security', 'IBM / Social',
'IBM / Users', 'IBM / VPC', 'IBM / Boxes', 'IBM / Connectors', 'IBM / Groups', 'IBM / Actors',
'IBM / AI', 'IBM / Compute', 'IBM / Containers', 'IBM / Network', 'IBM / Observability', 'IBM / Storage',
'Network 2025', 'Network 2018',
'Archimate 3.2 / Implementation and Migration', 'ArchiMate 2.1', 'ArchiMate 4',
'Active Directory', 'Atlassian / Apps', 'Atlassian / Work Types', 'Atlassian / Logos',
'SAP / Annotations and Interfaces', 'SAP / Connectors', 'SAP / Foundational', 'SAP / Integration Suite',
'SAP / App Dev Automation', 'SAP / Data Analytics', 'SAP / AI', 'SAP / BTP SaaS', 'SAP / Generic Icons',
'SAP / Essentials', 'SAP / Components', 'SAP / Area Shapes', 'SAP / Build Workzone', 'SAP / Semantic Accent', 'SAP / Text Elements',
'Office / Clouds', 'Office / Communications', 'Office / Concepts', 'Office / Databases', 'Office / Devices',
'Office / Security', 'Office / Servers', 'Office / Services', 'Office / Sites', 'Office / Users',
'OpenStack / Blue', 'OpenStack / Grey', 'OpenStack / Green', 'OpenStack / Red',
'Rack / General', 'Rack / APC', 'Rack / Cisco', 'Rack / Dell', 'Rack / F5', 'Rack / HP', 'Rack / HPE Aruba', 'Rack / IBM', 'Rack / Oracle',
'Veeam / Auxiliary', 'Veeam / Data Center', 'Veeam / Features', 'Veeam / General', 'Veeam / Products and Components',
'Veeam / Software', 'Veeam / States', 'Veeam / Storage', 'Veeam / 3D',
'Azure / Identity', 'Azure / Integration', 'Azure / Intune', 'Azure / IoT', 'Azure / Management and Governance',
'Azure / Migrate', 'Azure / Mixed Reality', 'Azure / Mobile', 'Azure / Monitor', 'Azure / Networking',
'Azure / Power Platform', 'Azure / Security', 'Azure / Storage', 'Azure / Web',
'CAE / Companies', 'Dynamics365'
];

<FollowUp>
Would you like me to write the **interactive canvas & orthogonal connector engine (`CanvasViewport.tsx` + `OrthogonalRouter.ts`)** with the blue resize/rotate handles, orange parametric diamond handle, and magnetic alignment guides so Codex has the hardest core piece ready to drop in?
</FollowUp>
AI responses may contain errors. Learn more




yes
Here is the complete implementation of the interactive canvas and routing engine ( OrthogonalRouter.ts, AlignmentEngine.tsand CanvasViewport.tsx) for adigundrawsheet .
It covers exactly the mechanics from your screenshots:
Rulers & Grid: Dynamic X/Y ruler at the top and left with live mouse pointer marker and scalable SVG grid.
8 blue resize handles & rotation handle: Dashed selection frame ( #29b6f6) with proportional/free scaling and 15° grid when Shiftthe - key is pressed.
Parametric orange diamond handle ( #ff9800): Interactive handle for chamfered corners ( snipSize), corner radii ( arcSize) or cylinder depth.
Smart Hover Arrows & Quick Clone: ​​4 directional arrows when hovering for instantly duplicating and joining shapes or drawing new connections.
Orthogonal & floating edge routing: Automatic right-angled path calculation around boundary frames and magnetic alignment lines ( 5pxSnap).
1.src/types/graph.ts
typescript
export interface Point {
  x: number;
  y: number;
}

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface GraphVertex {
  id: string;
  type: 'vertex';
  stencilId: string;
  label: string;
  geometry: Rect;
  rotation: number; // in Grad (0-360)
  style: {
    fillColor: string;
    strokeColor: string;
    strokeWidth: number;
    fontColor: string;
    fontSize: number;
    rounded?: boolean;
    arcSize?: number;      // 0 - 50
    snipSize?: number;     // 0 - 40 (für orangen Diamant-Handle)
    cylinderDepth?: number;
    opacity?: number;
    shadow?: boolean;
  };
  locked?: boolean;
}

export interface GraphEdge {
  id: string;
  type: 'edge';
  sourceId: string | null;
  targetId: string | null;
  sourceAnchor?: Point; // normalisiert 0..1 (undefined = floating connection)
  targetAnchor?: Point; // normalisiert 0..1 (undefined = floating connection)
  sourcePoint: Point;
  targetPoint: Point;
  waypoints: Point[];
  routing: 'orthogonal' | 'straight' | 'curved';
  label?: string;
  style: {
    strokeColor: string;
    strokeWidth: number;
    dashed?: boolean;
    endArrow: 'classic' | 'open' | 'none';
  };
}

export type GraphCell = GraphVertex | GraphEdge;
Use code with caution.
2. src/engine/OrthogonalRouter.ts
Berechnet sowohl schwebende Perimeter-Schnittpunkte (kürzester Pfad zum Mittelpunkt) als auch rechtwinklige (orthogonale) Routen mit Sicherheitsabstand um die Formen herum.
typescript
import { GraphEdge, GraphVertex, Point, Rect } from '../types/graph';

export function getVertexCenter(v: GraphVertex): Point {
  return {
    x: v.geometry.x + v.geometry.width / 2,
    y: v.geometry.y + v.geometry.height / 2,
  };
}

/**
 * Berechnet den Schnittpunkt auf dem Rahmen einer Form für "Floating Connections"
 * oder gibt den exakten "Fixed Connection Point" zurück.
 */
export function getPerimeterPoint(
  vertex: GraphVertex,
  toward: Point,
  fixedAnchor?: Point
): { point: Point; side: 'top' | 'bottom' | 'left' | 'right' } {
  const { x, y, width, height } = vertex.geometry;

  if (fixedAnchor) {
    const px = x + width * fixedAnchor.x;
    const py = y + height * fixedAnchor.y;
    const side =
      fixedAnchor.y <= 0.05
        ? 'top'
        : fixedAnchor.y >= 0.95
        ? 'bottom'
        : fixedAnchor.x <= 0.05
        ? 'left'
        : 'right';
    return { point: { x: px, y: py }, side };
  }

  const cx = x + width / 2;
  const cy = y + height / 2;
  const dx = toward.x - cx;
  const dy = toward.y - cy;

  if (Math.abs(dx) === 0 && Math.abs(dy) === 0) {
    return { point: { x: cx, y }, side: 'top' };
  }

  const absDx = Math.abs(dx / (width || 1));
  const absDy = Math.abs(dy / (height || 1));

  if (absDx > absDy) {
    return dx > 0
      ? { point: { x: x + width, y: cy }, side: 'right' }
      : { point: { x, y: cy }, side: 'left' };
  } else {
    return dy > 0
      ? { point: { x: cx, y: y + height }, side: 'bottom' }
      : { point: { x: cx, y }, side: 'top' };
  }
}

/**
 * Erzeugt rechtwinklige (Manhattan-) Wegpunkte zwischen Quelle und Ziel
 */
export function computeOrthogonalPoints(
  edge: GraphEdge,
  verticesMap: Map<string, GraphVertex>
): Point[] {
  const sourceVertex = edge.sourceId ? verticesMap.get(edge.sourceId) : undefined;
  const targetVertex = edge.targetId ? verticesMap.get(edge.targetId) : undefined;

  const targetHint = targetVertex ? getVertexCenter(targetVertex) : edge.targetPoint;
  const sourceHint = sourceVertex ? getVertexCenter(sourceVertex) : edge.sourcePoint;

  const start = sourceVertex
    ? getPerimeterPoint(sourceVertex, targetHint, edge.sourceAnchor)
    : { point: edge.sourcePoint, side: 'right' as const };

  const end = targetVertex
    ? getPerimeterPoint(targetVertex, sourceHint, edge.targetAnchor)
    : { point: edge.targetPoint, side: 'left' as const };

  if (edge.routing === 'straight') {
    return [start.point, end.point];
  }

  const p1 = start.point;
  const p2 = end.point;
  const stub = 24;

  const offsetPoint = (pt: Point, side: 'top' | 'bottom' | 'left' | 'right'): Point => {
    switch (side) {
      case 'top':
        return { x: pt.x, y: pt.y - stub };
      case 'bottom':
        return { x: pt.x, y: pt.y + stub };
      case 'left':
        return { x: pt.x - stub, y: pt.y };
      case 'right':
        return { x: pt.x + stub, y: pt.y };
    }
  };

  const s1 = offsetPoint(p1, start.side);
  const e1 = offsetPoint(p2, end.side);

  const isHorizontalStart = start.side === 'left' || start.side === 'right';
  const isHorizontalEnd = end.side === 'left' || end.side === 'right';

  if (isHorizontalStart && isHorizontalEnd) {
    const midX = (s1.x + e1.x) / 2;
    return [p1, s1, { x: midX, y: s1.y }, { x: midX, y: e1.y }, e1, p2];
  }

  if (!isHorizontalStart && !isHorizontalEnd) {
    const midY = (s1.y + e1.y) / 2;
    return [p1, s1, { x: s1.x, y: midY }, { x: e1.x, y: midY }, e1, p2];
  }

  if (isHorizontalStart && !isHorizontalEnd) {
    return [p1, s1, { x: e1.x, y: s1.y }, e1, p2];
  }

  return [p1, s1, { x: s1.x, y: e1.y }, e1, p2];
}

export function pointsToSvgPath(points: Point[], curved = false): string {
  if (points.length === 0) return '';
  if (!curved || points.length < 3) {
    return points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  }
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length - 1; i++) {
    const xc = (points[i].x + points[i + 1].x) / 2;
    const yc = (points[i].y + points[i + 1].y) / 2;
    d += ` Q ${points[i].x} ${points[i].y}, ${xc} ${yc}`;
  }
  const last = points[points.length - 1];
  d += ` L ${last.x} ${last.y}`;
  return d;
}
Use code with caution.
3. src/engine/AlignmentEngine.ts
Erkennt magnetische Ausrichtungslinien (5px Schwellenwert) für Kanten und Mittelpunkte aller benachbarten Formen.
typescript
import { GraphVertex, Rect } from '../types/graph';

export interface GuideLine {
  orientation: 'vertical' | 'horizontal';
  position: number;
  start: number;
  end: number;
}

export function computeSnapAndGuides(
  movingRect: Rect,
  movingId: string,
  allVertices: GraphVertex[],
  threshold = 5
): { snappedRect: Rect; guides: GuideLine[] } {
  const guides: GuideLine[] = [];
  let { x, y, width, height } = movingRect;

  const targetX = [x, x + width / 2, x + width];
  const targetY = [y, y + height / 2, y + height];

  let bestDx = threshold + 1;
  let bestDy = threshold + 1;
  let snapX: number | null = null;
  let snapY: number | null = null;

  for (const other of allVertices) {
    if (other.id === movingId) continue;
    const og = other.geometry;
    const otherX = [og.x, og.x + og.width / 2, og.x + og.width];
    const otherY = [og.y, og.y + og.height / 2, og.y + og.height];

    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        const dx = Math.abs(targetX[i] - otherX[j]);
        if (dx <= threshold && dx < bestDx) {
          bestDx = dx;
          snapX = otherX[j] - (i === 0 ? 0 : i === 1 ? width / 2 : width);
        }
        const dy = Math.abs(targetY[i] - otherY[j]);
        if (dy <= threshold && dy < bestDy) {
          bestDy = dy;
          snapY = otherY[j] - (i === 0 ? 0 : i === 1 ? height / 2 : height);
        }
      }
    }
  }

  if (snapX !== null) x = snapX;
  if (snapY !== null) y = snapY;

  // Aktive Hilfslinien sammeln
  const finalX = [x, x + width / 2, x + width];
  const finalY = [y, y + height / 2, y + height];

  for (const other of allVertices) {
    if (other.id === movingId) continue;
    const og = other.geometry;
    const otherX = [og.x, og.x + og.width / 2, og.x + og.width];
    const otherY = [og.y, og.y + og.height / 2, og.y + og.height];

    for (const fx of finalX) {
      if (otherX.some((ox) => Math.abs(ox - fx) < 0.5)) {
        guides.push({
          orientation: 'vertical',
          position: fx,
          start: Math.min(y, og.y) - 20,
          end: Math.max(y + height, og.y + og.height) + 20,
        });
      }
    }
    for (const fy of finalY) {
      if (otherY.some((oy) => Math.abs(oy - fy) < 0.5)) {
        guides.push({
          orientation: 'horizontal',
          position: fy,
          start: Math.min(x, og.x) - 20,
          end: Math.max(x + width, og.x + og.width) + 20,
        });
      }
    }
  }

  return { snappedRect: { x, y, width, height }, guides };
}
Use code with caution.
4. src/components/CanvasViewport.tsx
Vollständige interaktive Zeichenfläche mit Linealen, 8 blauen Resize-Handles, Rotations-Handle, orangem parametrischen Diamant-Handle, Smart-Hover-Pfeilen und Doppelklick-Texteditor.
tsx
import React, { useMemo, useRef, useState } from 'react';
import { GraphEdge, GraphVertex, Point, Rect } from '../types/graph';
import { computeOrthogonalPoints, pointsToSvgPath } from '../engine/OrthogonalRouter';
import { computeSnapAndGuides, GuideLine } from '../engine/AlignmentEngine';

interface CanvasViewportProps {
  vertices: GraphVertex[];
  edges: GraphEdge[];
  selectedIds: string[];
  zoom: number;
  showGrid: boolean;
  showRulers: boolean;
  onSelect: (ids: string[]) => void;
  onUpdateVertex: (id: string, patch: Partial<GraphVertex>) => void;
  onQuickCloneAndConnect: (sourceVertex: GraphVertex, direction: 'N' | 'S' | 'E' | 'W') => void;
  onCreateEdge: (sourceId: string, targetId: string, sourceAnchor?: Point, targetAnchor?: Point) => void;
  onDropStencil: (stencilId: string, position: Point) => void;
}

type DragMode =
  | { type: 'none' }
  | { type: 'pan'; startMouse: Point; startPan: Point }
  | { type: 'move'; vertexId: string; startMouse: Point; initialRect: Rect }
  | { type: 'resize'; vertexId: string; handle: string; startMouse: Point; initialRect: Rect }
  | { type: 'rotate'; vertexId: string; center: Point }
  | { type: 'parametric'; vertexId: string; startMouse: Point; initialValue: number }
  | { type: 'connect'; sourceId: string; sourceAnchor?: Point; currentPoint: Point; hoverTargetId?: string };

const ANCHOR_POINTS: Point[] = [
  { x: 0.5, y: 0 },
  { x: 1, y: 0 },
  { x: 1, y: 0.5 },
  { x: 1, y: 1 },
  { x: 0.5, y: 1 },
  { x: 0, y: 1 },
  { x: 0, y: 0.5 },
  { x: 0, y: 0 },
];

export const CanvasViewport: React.FC<CanvasViewportProps> = ({
  vertices,
  edges,
  selectedIds,
  zoom,
  showGrid,
  showRulers,
  onSelect,
  onUpdateVertex,
  onQuickCloneAndConnect,
  onCreateEdge,
  onDropStencil,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pan, setPan] = useState<Point>({ x: 40, y: 40 });
  const [cursorPos, setCursorPos] = useState<Point>({ x: 0, y: 0 });
  const [hoveredVertexId, setHoveredVertexId] = useState<string | null>(null);
  const [editingVertexId, setEditingVertexId] = useState<string | null>(null);
  const [guides, setGuides] = useState<GuideLine[]>([]);
  const [dragMode, setDragMode] = useState<DragMode>({ type: 'none' });

  const verticesMap = useMemo(() => {
    const map = new Map<string, GraphVertex>();
    vertices.forEach((v) => map.set(v.id, v));
    return map;
  }, [vertices]);

  const toCanvasCoords = (clientX: number, clientY: number): Point => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    const rulerOffset = showRulers ? 24 : 0;
    return {
      x: (clientX - rect.left - rulerOffset - pan.x) / zoom,
      y: (clientY - rect.top - rulerOffset - pan.y) / zoom,
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const pt = toCanvasCoords(e.clientX, e.clientY);
    setCursorPos(pt);

    if (dragMode.type === 'pan') {
      setPan({
        x: dragMode.startPan.x + (e.clientX - dragMode.startMouse.x),
        y: dragMode.startPan.y + (e.clientY - dragMode.startMouse.y),
      });
      return;
    }

    if (dragMode.type === 'move') {
      const dx = (e.clientX - dragMode.startMouse.x) / zoom;
      const dy = (e.clientY - dragMode.startMouse.y) / zoom;
      const rawRect: Rect = {
        ...dragMode.initialRect,
        x: Math.round(dragMode.initialRect.x + dx),
        y: Math.round(dragMode.initialRect.y + dy),
      };
      const { snappedRect, guides: activeGuides } = computeSnapAndGuides(
        rawRect,
        dragMode.vertexId,
        vertices
      );
      setGuides(activeGuides);
      onUpdateVertex(dragMode.vertexId, { geometry: snappedRect });
      return;
    }

    if (dragMode.type === 'resize') {
      const dx = (e.clientX - dragMode.startMouse.x) / zoom;
      const dy = (e.clientY - dragMode.startMouse.y) / zoom;
      let { x, y, width, height } = dragMode.initialRect;
      const h = dragMode.handle;

      if (h.includes('e')) width = Math.max(20, width + dx);
      if (h.includes('s')) height = Math.max(20, height + dy);
      if (h.includes('w')) {
        const nextW = Math.max(20, width - dx);
        x += width - nextW;
        width = nextW;
      }
      if (h.includes('n')) {
        const nextH = Math.max(20, height - dy);
        y += height - nextH;
        height = nextH;
      }
      onUpdateVertex(dragMode.vertexId, {
        geometry: { x: Math.round(x), y: Math.round(y), width: Math.round(width), height: Math.round(height) },
      });
      return;
    }

    if (dragMode.type === 'rotate') {
      const angleRad = Math.atan2(pt.y - dragMode.center.y, pt.x - dragMode.center.x);
      let deg = Math.round((angleRad * 180) / Math.PI + 90);
      if (deg < 0) deg += 360;
      if (e.shiftKey) deg = Math.round(deg / 15) * 15;
      onUpdateVertex(dragMode.vertexId, { rotation: deg % 360 });
      return;
    }

    if (dragMode.type === 'parametric') {
      const dx = (e.clientX - dragMode.startMouse.x) / zoom;
      const nextSnip = Math.max(0, Math.min(45, Math.round(dragMode.initialValue + dx)));
      const v = verticesMap.get(dragMode.vertexId);
      if (v) {
        onUpdateVertex(dragMode.vertexId, {
          style: { ...v.style, snipSize: nextSnip, arcSize: nextSnip },
        });
      }
      return;
    }

    if (dragMode.type === 'connect') {
      const hitTarget = vertices.find(
        (v) =>
          v.id !== dragMode.sourceId &&
          pt.x >= v.geometry.x &&
          pt.x <= v.geometry.x + v.geometry.width &&
          pt.y >= v.geometry.y &&
          pt.y <= v.geometry.y + v.geometry.height
      );
      setDragMode({ ...dragMode, currentPoint: pt, hoverTargetId: hitTarget?.id });
    }
  };

  const handleMouseUp = () => {
    if (dragMode.type === 'connect' && dragMode.hoverTargetId) {
      onCreateEdge(dragMode.sourceId, dragMode.hoverTargetId, dragMode.sourceAnchor, undefined);
    }
    setGuides([]);
    setDragMode({ type: 'none' });
  };

  const renderShapeGeometry = (v: GraphVertex) => {
    const { width: w, height: h } = v.geometry;
    const { fillColor, strokeColor, strokeWidth, rounded, arcSize = 12, snipSize = 16 } = v.style;

    if (v.stencilId === 'snip-rect') {
      const s = Math.min(snipSize, w / 2, h / 2);
      const pts = `${s},0 ${w - s},0 ${w},${s} ${w},${h} 0,${h} 0,${s}`;
      return <polygon points={pts} fill={fillColor} stroke={strokeColor} strokeWidth={strokeWidth} />;
    }

    if (v.stencilId === 'ellipse') {
      return (
        <ellipse
          cx={w / 2}
          cy={h / 2}
          rx={w / 2}
          ry={h / 2}
          fill={fillColor}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
        />
      );
    }

    if (v.stencilId === 'rhombus') {
      return (
        <polygon
          points={`${w / 2},0 ${w},${h / 2} ${w / 2},${h} 0,${h / 2}`}
          fill={fillColor}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
        />
      );
    }

    return (
      <rect
        x={0}
        y={0}
        width={w}
        height={h}
        rx={rounded ? arcSize : 0}
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth={strokeWidth}
      />
    );
  };

  return (
    <div
      ref={containerRef}
      className="relative flex-1 h-full bg-[#1e1e1e] overflow-hidden select-none"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        const stencilId = e.dataTransfer.getData('application/adigundrawsheet-stencil');
        if (stencilId) {
          onDropStencil(stencilId, toCanvasCoords(e.clientX, e.clientY));
        }
      }}
    >
      {/* Horizontales & Vertikales Lineal */}
      {showRulers && (
        <>
          <div className="absolute top-0 left-6 right-0 h-6 bg-[#252526] border-b border-[#333] z-20 overflow-hidden text-[10px] text-gray-400">
            {Array.from({ length: 30 }).map((_, i) => {
              const val = i * 100;
              const left = val * zoom + pan.x;
              return (
                <div key={val} style={{ left }} className="absolute top-0 h-full border-l border-[#444] pl-1">
                  {val}
                </div>
              );
            })}
            <div
              style={{ left: cursorPos.x * zoom + pan.x }}
              className="absolute top-0 bottom-0 w-[1px] bg-[#29b6f6]"
            />
          </div>
          <div className="absolute top-6 left-0 bottom-0 w-6 bg-[#252526] border-r border-[#333] z-20 overflow-hidden text-[10px] text-gray-400">
            {Array.from({ length: 30 }).map((_, i) => {
              const val = i * 100;
              const top = val * zoom + pan.y;
              return (
                <div key={val} style={{ top }} className="absolute left-0 w-full border-t border-[#444] pt-0.5">
                  <span className="[writing-mode:vertical-rl] rotate-180">{val}</span>
                </div>
              );
            })}
            <div
              style={{ top: cursorPos.y * zoom + pan.y }}
              className="absolute left-0 right-0 h-[1px] bg-[#29b6f6]"
            />
          </div>
          <div className="absolute top-0 left-0 w-6 h-6 bg-[#252526] border-r border-b border-[#333] z-30" />
        </>
      )}

      {/* Haupt-SVG-Zeichenfläche */}
      <svg
        className="w-full h-full cursor-crosshair"
        style={{ paddingLeft: showRulers ? 24 : 0, paddingTop: showRulers ? 24 : 0 }}
        onMouseDown={(e) => {
          if (e.button === 1 || e.altKey) {
            setDragMode({ type: 'pan', startMouse: { x: e.clientX, y: e.clientY }, startPan: pan });
            return;
          }
          if (e.target === e.currentTarget) {
            onSelect([]);
            setEditingVertexId(null);
          }
        }}
      >
        <defs>
          {showGrid && (
Use code with caution.
<pattern id="adigun-grid" width={20 * zoom} height={20 * zoom} patternUnits="userSpaceOnUse">
<path
d={M ${20 * zoom} 0 L 0 0 0 ${20 * zoom}}
fill="none"
stroke="#2c2c2c"
strokeWidth="1"
/>

)}
An error occurred and no AI response was generated.

continue
Here are the two complete core modules for adigundrawsheet – the Orthogonal Routing & Joining Engine ( OrthogonalRouter.ts) and the Interactive SVG Canvas ( CanvasViewport.tsx) including dynamic rulers, zoom/pan, 8 blue resize handles, rotation handle, the orange parametric diamond handle, smart hover arrows, magnetic alignment lines and inline text editing.
1. src/types/graph.ts(Data model)
typescript
export type AnchorDirection = 'N' | 'S' | 'E' | 'W';

export interface GraphVertex {
  id: string;
  type: 'vertex';
  shape: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  snipSize?: number; // Für das orangene Diamant-Handle (z. B. abgeschrägte Ecken / Radius)
  style: {
    fillColor: string;
    strokeColor: string;
    strokeWidth: number;
    fontColor: string;
    fontSize: number;
    rounded?: boolean;
    dashed?: boolean;
    shadow?: boolean;
  };
}

export interface GraphEdge {
  id: string;
  type: 'edge';
  sourceId: string | null;
  targetId: string | null;
  sourceAnchor?: AnchorDirection;
  targetAnchor?: AnchorDirection;
  sourcePoint?: { x: number; y: number };
  targetPoint?: { x: number; y: number };
  waypoints: Array<{ x: number; y: number }>;
  routing: 'straight' | 'orthogonal' | 'curved';
  label: string;
  style: {
    strokeColor: string;
    strokeWidth: number;
    dashed?: boolean;
    endArrow?: 'classic' | 'block' | 'open' | 'none';
  };
}

export type GraphCell = GraphVertex | GraphEdge;

export interface AlignmentGuide {
  orientation: 'horizontal' | 'vertical';
  position: number;
  start: number;
  end: number;
}
Use code with caution.
2. src/engine/OrthogonalRouter.ts(Manhattan Routing & Perimeter Anchor)
typescript
import { AnchorDirection, GraphEdge, GraphVertex } from '../types/graph';

export function getAnchorCoordinates(
  vertex: GraphVertex,
  anchor?: AnchorDirection
): { x: number; y: number; dir: AnchorDirection } {
  const cx = vertex.x + vertex.width / 2;
  const cy = vertex.y + vertex.height / 2;

  switch (anchor) {
    case 'N':
      return { x: cx, y: vertex.y, dir: 'N' };
    case 'S':
      return { x: cx, y: vertex.y + vertex.height, dir: 'S' };
    case 'W':
      return { x: vertex.x, y: cy, dir: 'W' };
    case 'E':
    default:
      return { x: vertex.x + vertex.width, y: cy, dir: 'E' };
  }
}

/**
 * Berechnet automatisch die kürzesten Ankerpunkte für schwebende (Floating) Verbindungen
 */
export function resolveBestAnchors(
  source: GraphVertex,
  target: GraphVertex
): { srcDir: AnchorDirection; tgtDir: AnchorDirection } {
  const sCx = source.x + source.width / 2;
  const sCy = source.y + source.height / 2;
  const tCx = target.x + target.width / 2;
  const tCy = target.y + target.height / 2;

  const dx = tCx - sCx;
  const dy = tCy - sCy;

  if (Math.abs(dx) >= Math.abs(dy)) {
    return dx >= 0 ? { srcDir: 'E', tgtDir: 'W' } : { srcDir: 'W', tgtDir: 'E' };
  } else {
    return dy >= 0 ? { srcDir: 'S', tgtDir: 'N' } : { srcDir: 'N', tgtDir: 'S' };
  }
}

/**
 * Erzeugt einen rechtwinkligen (Orthogonal/Manhattan) SVG-Pfad zwischen zwei Knoten
 */
export function computeOrthogonalPath(
  edge: GraphEdge,
  verticesMap: Map<string, GraphVertex>
): { pathData: string; points: Array<{ x: number; y: number }> } {
  const source = edge.sourceId ? verticesMap.get(edge.sourceId) : undefined;
  const target = edge.targetId ? verticesMap.get(edge.targetId) : undefined;

  let p1 = edge.sourcePoint ?? { x: 0, y: 0 };
  let p2 = edge.targetPoint ?? { x: 100, y: 100 };
  let srcDir: AnchorDirection = edge.sourceAnchor ?? 'E';
  let tgtDir: AnchorDirection = edge.targetAnchor ?? 'W';

  if (source && target && (!edge.sourceAnchor || !edge.targetAnchor)) {
    const auto = resolveBestAnchors(source, target);
    srcDir = edge.sourceAnchor ?? auto.srcDir;
    tgtDir = edge.targetAnchor ?? auto.tgtDir;
  }

  if (source) {
    const a = getAnchorCoordinates(source, srcDir);
    p1 = { x: a.x, y: a.y };
  }
  if (target) {
    const b = getAnchorCoordinates(target, tgtDir);
    p2 = { x: b.x, y: b.y };
  }

  if (edge.routing === 'straight') {
    const pts = [p1, ...edge.waypoints, p2];
    const pathData = pts.map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`).join(' ');
    return { pathData, points: pts };
  }

  const points: Array<{ x: number; y: number }> = [p1];
  const margin = 24;

  const offsetPoint = (pt: { x: number; y: number }, dir: AnchorDirection) => {
    if (dir === 'E') return { x: pt.x + margin, y: pt.y };
    if (dir === 'W') return { x: pt.x - margin, y: pt.y };
    if (dir === 'S') return { x: pt.x, y: pt.y + margin };
    return { x: pt.x, y: pt.y - margin };
  };

  const sOut = offsetPoint(p1, srcDir);
  const tIn = offsetPoint(p2, tgtDir);

  if (edge.waypoints.length > 0) {
    points.push(sOut, ...edge.waypoints, tIn, p2);
  } else if ((srcDir === 'E' || srcDir === 'W') && (tgtDir === 'E' || tgtDir === 'W')) {
    const midX = (sOut.x + tIn.x) / 2;
    points.push({ x: midX, y: p1.y }, { x: midX, y: p2.y }, p2);
  } else if ((srcDir === 'N' || srcDir === 'S') && (tgtDir === 'N' || tgtDir === 'S')) {
    const midY = (sOut.y + tIn.y) / 2;
    points.push({ x: p1.x, y: midY }, { x: p2.x, y: midY }, p2);
  } else {
    // 90-Grad-Ecke für senkrechte zu waagerechte Anker
    if (srcDir === 'E' || srcDir === 'W') {
      points.push({ x: p2.x, y: p1.y }, p2);
    } else {
      points.push({ x: p1.x, y: p2.y }, p2);
    }
  }

  const pathData = points.map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`).join(' ');
  return { pathData, points };
}
Use code with caution.
3. src/engine/AlignmentEngine.ts(Magnetic snap lines)
typescript
import { AlignmentGuide, GraphVertex } from '../types/graph';

const SNAP_THRESHOLD = 5;

export function computeAlignmentSnapping(
  moving: GraphVertex,
  others: GraphVertex[]
): { snappedX: number; snappedY: number; guides: AlignmentGuide[] } {
  let snappedX = moving.x;
  let snappedY = moving.y;
  const guides: AlignmentGuide[] = [];

  const mLeft = moving.x;
  const mCenterX = moving.x + moving.width / 2;
  const mRight = moving.x + moving.width;

  const mTop = moving.y;
  const mCenterY = moving.y + moving.height / 2;
  const mBottom = moving.y + moving.height;

  for (const other of others) {
    if (other.id === moving.id) continue;

    const oLeft = other.x;
    const oCenterX = other.x + other.width / 2;
    const oRight = other.x + other.width;

    const oTop = other.y;
    const oCenterY = other.y + other.height / 2;
    const oBottom = other.y + other.height;

    const minY = Math.min(mTop, oTop) - 20;
    const maxY = Math.max(mBottom, oBottom) + 20;
    const minX = Math.min(mLeft, oLeft) - 20;
    const maxX = Math.max(mRight, oRight) + 20;

    // Vertikale Ausrichtung (X-Achse)
    if (Math.abs(mLeft - oLeft) < SNAP_THRESHOLD) {
      snappedX = oLeft;
      guides.push({ orientation: 'vertical', position: oLeft, start: minY, end: maxY });
    } else if (Math.abs(mCenterX - oCenterX) < SNAP_THRESHOLD) {
      snappedX = oCenterX - moving.width / 2;
      guides.push({ orientation: 'vertical', position: oCenterX, start: minY, end: maxY });
    } else if (Math.abs(mRight - oRight) < SNAP_THRESHOLD) {
      snappedX = oRight - moving.width;
      guides.push({ orientation: 'vertical', position: oRight, start: minY, end: maxY });
    }

    // Horizontale Ausrichtung (Y-Achse)
    if (Math.abs(mTop - oTop) < SNAP_THRESHOLD) {
      snappedY = oTop;
      guides.push({ orientation: 'horizontal', position: oTop, start: minX, end: maxX });
    } else if (Math.abs(mCenterY - oCenterY) < SNAP_THRESHOLD) {
      snappedY = oCenterY - moving.height / 2;
      guides.push({ orientation: 'horizontal', position: oCenterY, start: minX, end: maxX });
    } else if (Math.abs(mBottom - oBottom) < SNAP_THRESHOLD) {
      snappedY = oBottom - moving.height;
      guides.push({ orientation: 'horizontal', position: oBottom, start: minX, end: maxX });
    }
  }

  return { snappedX, snappedY, guides };
}
Use code with caution.
4. src/components/CanvasViewport.tsx (Interaktiver Zeichenbereich)
tsx
import React, { useMemo, useRef, useState } from 'react';
import { computeAlignmentSnapping } from '../engine/AlignmentEngine';
import { computeOrthogonalPath } from '../engine/OrthogonalRouter';
import { AlignmentGuide, AnchorDirection, GraphEdge, GraphVertex } from '../types/graph';

interface CanvasViewportProps {
  vertices: GraphVertex[];
  edges: GraphEdge[];
  selectedIds: string[];
  zoom: number;
  pan: { x: number; y: number };
  showGrid: boolean;
  showRuler: boolean;
  onSelect: (ids: string[]) => void;
  onUpdateVertex: (id: string, patch: Partial<GraphVertex>) => void;
  onQuickCloneAndConnect: (sourceId: string, direction: AnchorDirection) => void;
  onCreateConnection: (sourceId: string, targetId: string, srcDir?: AnchorDirection) => void;
  onDropStencil: (stencilId: string, x: number, y: number) => void;
  onPanZoomChange: (pan: { x: number; y: number }, zoom: number) => void;
}

type DragState =
  | { mode: 'move'; id: string; startX: number; startY: number; origX: number; origY: number }
  | { mode: 'resize'; id: string; handle: string; startX: number; startY: number; orig: GraphVertex }
  | { mode: 'rotate'; id: string; cx: number; cy: number }
  | { mode: 'snip'; id: string; startX: number; origSnip: number }
  | { mode: 'connect'; sourceId: string; srcDir: AnchorDirection; currX: number; currY: number }
  | { mode: 'pan'; startX: number; startY: number; origPanX: number; origPanY: number }
  | null;

export const CanvasViewport: React.FC<CanvasViewportProps> = ({
  vertices,
  edges,
  selectedIds,
  zoom,
  pan,
  showGrid,
  showRuler,
  onSelect,
  onUpdateVertex,
  onQuickCloneAndConnect,
  onCreateConnection,
  onDropStencil,
  onPanZoomChange,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [dragState, setDragState] = useState<DragState>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [guides, setGuides] = useState<AlignmentGuide[]>([]);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const verticesMap = useMemo(() => {
    const m = new Map<string, GraphVertex>();
    vertices.forEach((v) => m.set(v.id, v));
    return m;
  }, [vertices]);

  const toCanvasCoords = (clientX: number, clientY: number) => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return {
      x: (clientX - rect.left - pan.x) / zoom,
      y: (clientY - rect.top - pan.y) / zoom,
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const pt = toCanvasCoords(e.clientX, e.clientY);
    setCursorPos(pt);

    if (!dragState) return;

    if (dragState.mode === 'pan') {
      onPanZoomChange(
        {
          x: dragState.origPanX + (e.clientX - dragState.startX),
          y: dragState.origPanY + (e.clientY - dragState.startY),
        },
        zoom
      );
      return;
    }

    if (dragState.mode === 'move') {
      const target = verticesMap.get(dragState.id);
      if (!target) return;
      const rawX = dragState.origX + (pt.x - dragState.startX);
      const rawY = dragState.origY + (pt.y - dragState.startY);

      const { snappedX, snappedY, guides: activeGuides } = computeAlignmentSnapping(
        { ...target, x: rawX, y: rawY },
        vertices
      );
      setGuides(activeGuides);
      onUpdateVertex(dragState.id, { x: Math.round(snappedX), y: Math.round(snappedY) });
    } else if (dragState.mode === 'resize') {
      const dx = pt.x - dragState.startX;
      const dy = pt.y - dragState.startY;
      const { orig, handle } = dragState;
      let { x, y, width, height } = orig;

      if (handle.includes('e')) width = Math.max(20, orig.width + dx);
      if (handle.includes('s')) height = Math.max(20, orig.height + dy);
      if (handle.includes('w')) {
        width = Math.max(20, orig.width - dx);
        x = orig.x + (orig.width - width);
      }
      if (handle.includes('n')) {
        height = Math.max(20, orig.height - dy);
        y = orig.y + (orig.height - height);
      }
      onUpdateVertex(dragState.id, { x: Math.round(x), y: Math.round(y), width: Math.round(width), height: Math.round(height) });
    } else if (dragState.mode === 'rotate') {
      const angleRad = Math.atan2(pt.y - dragState.cy, pt.x - dragState.cx);
      let deg = Math.round((angleRad * 180) / Math.PI + 90);
      if (e.shiftKey) deg = Math.round(deg / 15) * 15;
      onUpdateVertex(dragState.id, { rotation: (deg + 360) % 360 });
    } else if (dragState.mode === 'snip') {
      const v = verticesMap.get(dragState.id);
      if (!v) return;
      const maxSnip = Math.min(v.width, v.height) / 2;
      const nextSnip = Math.max(0, Math.min(maxSnip, dragState.origSnip + (pt.x - dragState.startX)));
      onUpdateVertex(dragState.id, { snipSize: Math.round(nextSnip) });
    } else if (dragState.mode === 'connect') {
      setDragState({ ...dragState, currX: pt.x, currY: pt.y });
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragState?.mode === 'connect') {
      const pt = toCanvasCoords(e.clientX, e.clientY);
      const hitTarget = vertices.find(
        (v) =>
          v.id !== dragState.sourceId &&
          pt.x >= v.x &&
          pt.x <= v.x + v.width &&
          pt.y >= v.y &&
          pt.y <= v.y + v.height
      );
      if (hitTarget) {
        onCreateConnection(dragState.sourceId, hitTarget.id, dragState.srcDir);
      }
    }
    setDragState(null);
    setGuides([]);
  };

  const renderShapeGeometry = (v: GraphVertex) => {
    const { width: w, height: h, style } = v;
    const commonProps = {
      fill: style.fillColor,
      stroke: style.strokeColor,
      strokeWidth: style.strokeWidth,
      strokeDasharray: style.dashed ? '6 4' : undefined,
    };

    if (v.shape === 'ellipse' || v.shape.includes('event')) {
      return <ellipse cx={w / 2} cy={h / 2} rx={w / 2} ry={h / 2} {...commonProps} />;
    }
    if (v.shape === 'rhombus' || v.shape.includes('gateway')) {
      return <polygon points={`${w / 2},0 ${w},${h / 2} ${w / 2},${h} 0,${h / 2}`} {...commonProps} />;
    }
    if (v.shape === 'snip-rect') {
      const s = v.snipSize ?? 16;
      return (
        <polygon
          points={`${s},0 ${w - s},0 ${w},${s} ${w},${h} 0,${h} 0,${s}`}
          {...commonProps}
        />
      );
    }
    return (
      <rect
        x={0}
        y={0}
        width={w}
        height={h}
        rx={style.rounded ? (v.snipSize ?? 10) : 0}
        {...commonProps}
      />
    );
  };

  return (
    <div
      className="relative flex-1 h-full bg-[#1e1e1e] overflow-hidden select-none"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        const stencilId = e.dataTransfer.getData('application/adigun-stencil');
        if (stencilId) {
          const pt = toCanvasCoords(e.clientX, e.clientY);
          onDropStencil(stencilId, Math.round(pt.x), Math.round(pt.y));
        }
      }}
    >
      {/* Horizontales & Vertikales Lineal (Ruler) */}
      {showRuler && (
        <>
          <div className="absolute top-0 left-6 right-0 h-6 bg-[#252526] border-b border-[#333] z-10 overflow-hidden pointer-events-none">
            {Array.from({ length: 30 }).map((_, i) => {
              const val = i * 100;
              const left = val * zoom + pan.x;
              return (
                <div key={val} style={{ left }} className="absolute top-0 h-full border-l border-[#555] text-[10px] text-gray-400 pl-1">
                  {val}
                </div>
              );
            })}
            <div style={{ left: cursorPos.x * zoom + pan.x }} className="absolute top-0 bottom-0 w-[1px] bg-[#29b6f6]" />
          </div>
          <div className="absolute top-6 left-0 bottom-0 w-6 bg-[#252526] border-r border-[#333] z-10 overflow-hidden pointer-events-none">
            {Array.from({ length: 30 }).map((_, i) => {
              const val = i * 100;
              const top = val * zoom + pan.y;
              return (
                <div key={val} style={{ top }} className="absolute left-0 w-full border-t border-[#555] text-[10px] text-gray-400 pt-0.5">
                  <span className="writing-vertical-rl rotate-180 block">{val}</span>
                </div>
              );
            })}
            <div style={{ top: cursorPos.y * zoom + pan.y }} className="absolute left-0 right-0 h-[1px] bg-[#29b6f6]" />
          </div>
        </>
      )}

      {/* Haupt-SVG-Zeichenfläche */}
      <svg
        ref={svgRef}
        className="w-full h-full cursor-default"
        onWheel={(e) => {
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            const factor = e.deltaY < 0 ? 1.1 : 0.9;
            onPanZoomChange(pan, Math.min(4, Math.max(0.25, +(zoom * factor).toFixed(2))));
          } else {
            onPanZoomChange({ x: pan.x - e.deltaX, y: pan.y - e.deltaY }, zoom);
          }
        }}
        onPointerDown={(e) => {
          if (e.button === 1 || e.shiftKey) {
            setDragState({ mode: 'pan', startX: e.clientX, startY: e.clientY, origPanX: pan.x, origPanY: pan.y });
          } else {
            onSelect([]);
            setEditingId(null);
          }
        }}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        <defs>
          <pattern id="minorGrid" width={10 * zoom} height={10 * zoom} patternUnits="userSpaceOnUse" x={pan.x} y={pan.y}>
            <path d={`M ${10 * zoom} 0 L 0 0 0 ${10 * zoom}`} fill="none" stroke="#282828" strokeWidth="1" />
          </pattern>
          <pattern id="majorGrid" width={50 * zoom} height={50 * zoom} patternUnits="userSpaceOnUse" x={pan.x} y={pan.y}>
            <rect width={50 * zoom} height={50 * zoom} fill="url(#minorGrid)" />
Use code with caution.
<path d={ M ${50 * zoom} 0 L 0 0 0 ${50 * zoom}} fill="none" stroke="#343434" strokeWidth="1" />
An error occurred and no AI response was generated.

continue as addendum
Here is the technical addendum with the complete, ready-to-use implementation of the canvas, routing, and interaction engine ( types/graph.ts, engine/OrthogonalRouter.ts, engine/AlignmentEngine.tsand components/CanvasViewport.tsx).
ADDENDUM 2: Interactive Canvas, Routing & Handle Engine foradigundrawsheet
Insert the following four files exactly into the project structure of adigundrawsheet :
1. src/types/graph.ts(Data model for nodes, edges, geometry & handles)
typescript
export type AnchorSide = 'N' | 'NE' | 'E' | 'SE' | 'S' | 'SW' | 'W' | 'NW';

export interface Point {
  x: number;
  y: number;
}

export interface Geometry {
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number; // 0 bis 360 Grad
  /** Parametrischer Wert (0..1) für die orange Raute (z. B. Abschrägung/Eckenradius) */
  paramValue?: number;
}

export interface GraphCell {
  id: string;
  type: 'vertex' | 'edge';
  layerId: string;
  parentId?: string; // Für Swimlanes / Container
  value: string;     // Label / Rich-Text
  style: Record<string, string | number | boolean>;
  geometry: Geometry;
  // Nur für Kanten (Edges):
  sourceId?: string;
  targetId?: string;
  sourceAnchor?: AnchorSide; // Gesetzt = Fixed Connection; Undefined = Floating Connection
  targetAnchor?: AnchorSide;
  waypoints?: Point[];
  routing?: 'straight' | 'orthogonal' | 'curved';
}

export interface SnapGuide {
  orientation: 'horizontal' | 'vertical';
  position: number;
  start: number;
  end: number;
}
Use code with caution.
2. src/engine/OrthogonalRouter.ts (Floating-Perimeter-Berechnung & Manhattan-Routing)
typescript
import { AnchorSide, GraphCell, Point } from '../types/graph';

const ANCHOR_RATIOS: Record<AnchorSide, { rx: number; ry: number }> = {
  N:  { rx: 0.5, ry: 0 },
  NE: { rx: 1,   ry: 0 },
  E:  { rx: 1,   ry: 0.5 },
  SE: { rx: 1,   ry: 1 },
  S:  { rx: 0.5, ry: 1 },
  SW: { rx: 0,   ry: 1 },
  W:  { rx: 0,   ry: 0.5 },
  NW: { rx: 0,   ry: 0 },
};

export function getFixedAnchorPoint(cell: GraphCell, side: AnchorSide): Point {
  const { x, y, width, height } = cell.geometry;
  const ratio = ANCHOR_RATIOS[side];
  return {
    x: x + width * ratio.rx,
    y: y + height * ratio.ry,
  };
}

/**
 * Berechnet den Schnittpunkt auf dem Rand einer Shape für Floating Connections,
 * sodass der Pfeil immer den kürzesten Weg zum Ziel wählt.
 */
export function getFloatingPerimeterPoint(source: GraphCell, targetCenter: Point): Point {
  const { x, y, width, height } = source.geometry;
  const cx = x + width / 2;
  const cy = y + height / 2;
  const dx = targetCenter.x - cx;
  const dy = targetCenter.y - cy;

  if (dx === 0 && dy === 0) return { x: cx, y };

  const halfW = width / 2;
  const halfH = height / 2;
  const scaleX = dx !== 0 ? Math.abs(halfW / dx) : Infinity;
  const scaleY = dy !== 0 ? Math.abs(halfH / dy) : Infinity;
  const scale = Math.min(scaleX, scaleY);

  return {
    x: cx + dx * scale,
    y: cy + dy * scale,
  };
}

/**
 * Berechnet rechtwinklige (orthogonale) Waypoints zwischen Start- und Zielpunkt.
 */
export function computeOrthogonalPath(
  edge: GraphCell,
  sourceCell?: GraphCell,
  targetCell?: GraphCell
): Point[] {
  const fallbackStart = edge.waypoints?.[0] ?? { x: edge.geometry.x, y: edge.geometry.y };
  const fallbackEnd =
    edge.waypoints?.[edge.waypoints.length - 1] ?? {
      x: edge.geometry.x + edge.geometry.width,
      y: edge.geometry.y + edge.geometry.height,
    };

  const targetCenter = targetCell
    ? {
        x: targetCell.geometry.x + targetCell.geometry.width / 2,
        y: targetCell.geometry.y + targetCell.geometry.height / 2,
      }
    : fallbackEnd;

  const sourceCenter = sourceCell
    ? {
        x: sourceCell.geometry.x + sourceCell.geometry.width / 2,
        y: sourceCell.geometry.y + sourceCell.geometry.height / 2,
      }
    : fallbackStart;

  const start = sourceCell
    ? edge.sourceAnchor
      ? getFixedAnchorPoint(sourceCell, edge.sourceAnchor)
      : getFloatingPerimeterPoint(sourceCell, targetCenter)
    : fallbackStart;

  const end = targetCell
    ? edge.targetAnchor
      ? getFixedAnchorPoint(targetCell, edge.targetAnchor)
      : getFloatingPerimeterPoint(targetCell, sourceCenter)
    : fallbackEnd;

  if (edge.routing === 'straight') {
    return [start, end];
  }

  // Standard Manhattan-Routing (horizontal/vertikal zentriert)
  const midX = (start.x + end.x) / 2;
  const midY = (start.y + end.y) / 2;
  const isHorizontalDominant = Math.abs(end.x - start.x) >= Math.abs(end.y - start.y);

  if (isHorizontalDominant) {
    return [
      start,
      { x: midX, y: start.y },
      { x: midX, y: end.y },
      end,
    ];
  }

  return [
    start,
    { x: start.x, y: midY },
    { x: end.x, y: midY },
    end,
  ];
}
Use code with caution.
3. src/engine/AlignmentEngine.ts(Magnetic alignment lines & 5px snapping)
typescript
import { Geometry, GraphCell, SnapGuide } from '../types/graph';

const SNAP_THRESHOLD = 5;

export function calculateSnapAndGuides(
  activeId: string,
  draftGeom: Geometry,
  otherCells: GraphCell[]
): { snapped: Geometry; guides: SnapGuide[] } {
  let snappedX = draftGeom.x;
  let snappedY = draftGeom.y;
  const guides: SnapGuide[] = [];

  const activeLeft = draftGeom.x;
  const activeCenterX = draftGeom.x + draftGeom.width / 2;
  const activeRight = draftGeom.x + draftGeom.width;

  const activeTop = draftGeom.y;
  const activeCenterY = draftGeom.y + draftGeom.height / 2;
  const activeBottom = draftGeom.y + draftGeom.height;

  for (const cell of otherCells) {
    if (cell.id === activeId || cell.type !== 'vertex') continue;
    const g = cell.geometry;
    const targetXPoints = [g.x, g.x + g.width / 2, g.x + g.width];
    const targetYPoints = [g.y, g.y + g.height / 2, g.y + g.height];

    // Vertikale Ausrichtung (X-Achse)
    const activeXOffsets = [
      { val: activeLeft, offset: 0 },
      { val: activeCenterX, offset: draftGeom.width / 2 },
      { val: activeRight, offset: draftGeom.width },
    ];

    for (const tx of targetXPoints) {
      for (const ax of activeXOffsets) {
        if (Math.abs(tx - ax.val) <= SNAP_THRESHOLD) {
          snappedX = tx - ax.offset;
          guides.push({
            orientation: 'vertical',
            position: tx,
            start: Math.min(activeTop, g.y) - 24,
            end: Math.max(activeBottom, g.y + g.height) + 24,
          });
        }
      }
    }

    // Horizontale Ausrichtung (Y-Achse)
    const activeYOffsets = [
      { val: activeTop, offset: 0 },
      { val: activeCenterY, offset: draftGeom.height / 2 },
      { val: activeBottom, offset: draftGeom.height },
    ];

    for (const ty of targetYPoints) {
      for (const ay of activeYOffsets) {
        if (Math.abs(ty - ay.val) <= SNAP_THRESHOLD) {
          snappedY = ty - ay.offset;
          guides.push({
            orientation: 'horizontal',
            position: ty,
            start: Math.min(activeLeft, g.x) - 24,
            end: Math.max(activeRight, g.x + g.width) + 24,
          });
        }
      }
    }
  }

  return {
    snapped: { ...draftGeom, x: snappedX, y: snappedY },
    guides,
  };
}
Use code with caution.
4. src/components/CanvasViewport.tsx(Rulers, Grid, Selection Handles, Orange Diamond & Hover Arrows)
tsx
import React, { useRef, useState } from 'react';
import { AnchorSide, GraphCell, Point, SnapGuide } from '../types/graph';
import { computeOrthogonalPath } from '../engine/OrthogonalRouter';
import { calculateSnapAndGuides } from '../engine/AlignmentEngine';

interface CanvasViewportProps {
  cells: GraphCell[];
  selectedIds: string[];
  zoom: number;
  showGrid: boolean;
  showRulers: boolean;
  onSelect: (ids: string[]) => void;
  onUpdateCell: (id: string, patch: Partial<GraphCell>) => void;
  onQuickCloneConnect: (sourceId: string, direction: 'N' | 'S' | 'E' | 'W') => void;
  onCreateConnection: (sourceId: string, targetId: string, sourceAnchor?: AnchorSide) => void;
}

export const CanvasViewport: React.FC<CanvasViewportProps> = ({
  cells,
  selectedIds,
  zoom,
  showGrid,
  showRulers,
  onSelect,
  onUpdateCell,
  onQuickCloneConnect,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [pan, setPan] = useState<Point>({ x: 40, y: 40 });
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [guides, setGuides] = useState<SnapGuide[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [dragState, setDragState] = useState<{
    mode: 'move' | 'resize' | 'rotate' | 'param' | 'pan';
    cellId?: string;
    handle?: AnchorSide;
    startMouse: Point;
    startGeom?: GraphCell['geometry'];
    startPan?: Point;
  } | null>(null);

  const cellMap = new Map(cells.map((c) => [c.id, c]));
  const selectedCell = selectedIds.length === 1 ? cellMap.get(selectedIds[0]) : undefined;

  const toCanvasCoords = (clientX: number, clientY: number): Point => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return {
      x: (clientX - rect.left - pan.x) / zoom,
      y: (clientY - rect.top - pan.y) / zoom,
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragState) return;
    const pt = toCanvasCoords(e.clientX, e.clientY);

    if (dragState.mode === 'pan' && dragState.startPan) {
      setPan({
        x: dragState.startPan.x + (e.clientX - dragState.startMouse.x),
        y: dragState.startPan.y + (e.clientY - dragState.startMouse.y),
      });
      return;
    }

    if (!dragState.cellId || !dragState.startGeom) return;
    const dx = pt.x - dragState.startMouse.x;
    const dy = pt.y - dragState.startMouse.y;
    const sg = dragState.startGeom;

    if (dragState.mode === 'move') {
      const rawGeom = { ...sg, x: sg.x + dx, y: sg.y + dy };
      const { snapped, guides: activeGuides } = calculateSnapAndGuides(
        dragState.cellId,
        rawGeom,
        cells
      );
      setGuides(activeGuides);
      onUpdateCell(dragState.cellId, { geometry: snapped });
    } else if (dragState.mode === 'resize' && dragState.handle) {
      let { x, y, width, height } = sg;
      const h = dragState.handle;
      if (h.includes('E')) width = Math.max(20, sg.width + dx);
      if (h.includes('S')) height = Math.max(20, sg.height + dy);
      if (h.includes('W')) {
        const nextW = Math.max(20, sg.width - dx);
        x = sg.x + (sg.width - nextW);
        width = nextW;
      }
      if (h.includes('N')) {
        const nextH = Math.max(20, sg.height - dy);
        y = sg.y + (sg.height - nextH);
        height = nextH;
      }
      onUpdateCell(dragState.cellId, { geometry: { ...sg, x, y, width, height } });
    } else if (dragState.mode === 'rotate') {
      const cx = sg.x + sg.width / 2;
      const cy = sg.y + sg.height / 2;
      let angle = (Math.atan2(pt.y - cy, pt.x - cx) * 180) / Math.PI + 90;
      if (angle < 0) angle += 360;
      if (e.shiftKey) angle = Math.round(angle / 15) * 15;
      onUpdateCell(dragState.cellId, { geometry: { ...sg, rotation: Math.round(angle) } });
    } else if (dragState.mode === 'param') {
      const ratio = Math.max(0, Math.min(0.5, (pt.x - sg.x) / sg.width));
      onUpdateCell(dragState.cellId, { geometry: { ...sg, paramValue: ratio } });
    }
  };

  const handlePointerUp = () => {
    setDragState(null);
    setGuides([]);
  };

  return (
    <div className="relative flex-1 h-full bg-[#1e1e1e] overflow-hidden select-none">
      {/* Oberes & Linkes Lineal (Rulers) */}
      {showRulers && (
        <>
          <div className="h-5 bg-[#252526] border-b border-[#333] text-[10px] text-neutral-400 flex items-end pl-6">
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} style={{ width: 100 * zoom }} className="border-l border-neutral-600 pl-1 shrink-0">
                {i * 100}
              </div>
            ))}
          </div>
          <div className="w-5 bg-[#252526] border-r border-[#333] text-[10px] text-neutral-400 absolute top-5 bottom-0 left-0 flex flex-col">
            {Array.from({ length: 15 }).map((_, i) => (
              <div key={i} style={{ height: 100 * zoom }} className="border-t border-neutral-600 pt-0.5 shrink-0">
                <span className="-rotate-90 inline-block origin-center">{i * 100}</span>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Haupt-SVG-Arbeitsfläche */}
      <svg
        ref={svgRef}
        className="w-full h-full cursor-crosshair"
        onPointerDown={(e) => {
          if (e.button === 1 || e.altKey) {
            setDragState({ mode: 'pan', startMouse: { x: e.clientX, y: e.clientY }, startPan: pan });
          } else if (e.target === svgRef.current) {
            onSelect([]);
            setEditingId(null);
          }
        }}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        <defs>
          <pattern id="minorGrid" width={10 * zoom} height={10 * zoom} patternUnits="userSpaceOnUse">
            <path d={`M ${10 * zoom} 0 L 0 0 0 ${10 * zoom}`} fill="none" stroke="#282828" strokeWidth="1" />
          </pattern>
          <pattern id="majorGrid" width={50 * zoom} height={50 * zoom} patternUnits="userSpaceOnUse">
            <rect width={50 * zoom} height={50 * zoom} fill="url(#minorGrid)" />
            <path d={`M ${50 * zoom} 0 L 0 0 0 ${50 * zoom}`} fill="none" stroke="#333333" strokeWidth="1" />
          </pattern>
          <marker id="arrowEnd" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <path d="M0,0 L0,6 L9,3 z" fill="#ffffff" />
          </marker>
        </defs>

        {showGrid && <rect width="100%" height="100%" fill="url(#majorGrid)" />}

        <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
          {/* 1. Kanten (Edges) rendern */}
          {cells
            .filter((c) => c.type === 'edge')
            .map((edge) => {
              const pts = computeOrthogonalPath(
                edge,
                edge.sourceId ? cellMap.get(edge.sourceId) : undefined,
                edge.targetId ? cellMap.get(edge.targetId) : undefined
              );
              const d = pts.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
              const isSelected = selectedIds.includes(edge.id);

              return (
                <g key={edge.id} onClick={() => onSelect([edge.id])} className="cursor-pointer">
                  <path d={d} fill="none" stroke="transparent" strokeWidth={12} />
                  <path
                    d={d}
                    fill="none"
                    stroke={isSelected ? '#29b6f6' : String(edge.style.strokeColor || '#ffffff')}
                    strokeWidth={Number(edge.style.strokeWidth || 2)}
                    markerEnd="url(#arrowEnd)"
                  />
                </g>
              );
            })}

          {/* 2. Knoten (Vertices / Shapes) rendern */}
          {cells
            .filter((c) => c.type === 'vertex')
            .map((cell) => {
              const { x, y, width, height, rotation, paramValue = 0.15 } = cell.geometry;
              const cx = x + width / 2;
              const cy = y + height / 2;
              const cut = Math.min(width, height) * paramValue;

              return (
                <g
                  key={cell.id}
                  transform={`rotate(${rotation}, ${cx}, ${cy})`}
                  onPointerEnter={() => setHoveredId(cell.id)}
                  onPointerLeave={() => setHoveredId(null)}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    onSelect([cell.id]);
                    setDragState({
                      mode: 'move',
                      cellId: cell.id,
                      startMouse: toCanvasCoords(e.clientX, e.clientY),
                      startGeom: cell.geometry,
                    });
                  }}
                  onDoubleClick={(e) => {
                    e.stopPropagation();
                    setEditingId(cell.id);
                  }}
                  className="cursor-move"
                >
                  {/* Parametrische Shape-Darstellung (z. B. abgeschrägtes Rechteck wie im Screenshot) */}
                  {cell.style.shape === 'snipRect' ? (
                    <polygon
                      points={`${x + cut},${y} ${x + width - cut},${y} ${x + width},${y + cut} ${x + width},${y + height} ${x},${y + height} ${x},${y + cut}`}
                      fill={String(cell.style.fillColor || '#1e1e1e')}
                      stroke={String(cell.style.strokeColor || '#ffffff')}
                      strokeWidth={Number(cell.style.strokeWidth || 2)}
                    />
                  ) : (
                    <rect
                      x={x}
                      y={y}
                      width={width}
                      height={height}
                      rx={cell.style.rounded ? 10 : 0}
                      fill={String(cell.style.fillColor || '#1e1e1e')}
                      stroke={String(cell.style.strokeColor || '#ffffff')}
Use code with caution.
strokeWidth={Number(cell.style.strokeWidth || 2)}
/>
)}
{/* Label text */}
{editingId !== cell.id && (
)}
{/* Smart Hover Arrows (Quick-Clone + Connect in 4 Richtungen) */}
{hoveredId === cell.id && (

<polygon
points={${cx},${y - 18} ${cx - 6},${y - 8} ${cx + 6},${y - 8}}
className="cursor-pointer hover:opacity-100"
onClick={(e) => { e.stopPropagation(); onQuickCloneConnect(cell.id, 'N'); }}
/>
<polygon
points={${cx},${y + height + 18} ${cx - 6},${y + height + 8} ${cx + 6},${y + height + 8}}
className="cursor-pointer hover:opacity-100"
onClick={(e) => { e.stopPropagation(); onQuickCloneConnect(cell.id, 'S'); }}
/>
<polygon
points={${x + width + 18},${cy} ${x + width + 8},${cy - 6} ${x + width + 8},${cy + 6}}
className="cursor-pointer hover:opacity-100"
onClick={(e) => { e.stopPropagation(); onQuickCloneConnect(cell.id, 'E'); }}
/>
<polygon
points={${x - 18},${cy} ${x - 8},${cy - 6} ${x - 8},${cy + 6}}
className="cursor-pointer hover:opacity-100"
onClick={(e) => { e.stopPropagation(); onQuickCloneConnect(cell.id, 'W'); }}
/>

)}

);
})}
{/* 3. Magnetische Ausrichtungslinien (Snap Guides) */}
{guides.map((g, idx) =>
g.orientation === 'vertical' ? (

) : (

)
)}














return (
<g transform={rotate(${rotation}, ${cx}, ${cy})}>
{/* Gestrichelter blauer Auswahlrahmen */}
{/* 8 blaue Resize-Handles */}
{handles.map((h) => (
<circle
key={h.side}
cx={h.hx}
cy={h.hy}
r={4.5}
fill="#29b6f6"
stroke="#ffffff"
strokeWidth={1}
style={{ cursor: h.cursor }}
onPointerDown={(e) => {
e.stopPropagation();
setDragState({
mode: 'resize',
cellId: selectedCell.id,
handle: h.side,
startMouse: toCanvasCoords(e.clientX, e.clientY),
startGeom: selectedCell.geometry,
});
}}
/>
))}
{/* Rotations-Handle oben rechts/mitte */}
<g
transform={translate(${x + width + 14}, ${y - 14})}
className="cursor-grab"
onPointerDown={(e) => {
e.stopPropagation();
setDragState({
mode: 'rotate',
cellId: selectedCell.id,
startMouse: toCanvasCoords(e.clientX, e.clientY),
startGeom: selectedCell.geometry,
});
}}
>


{/* Parametrische orange Raute (wie im draw.io-Screenshot) */}
{selectedCell.style.shape === 'snipRect' && (
<polygon
points={${x + width * paramValue},${y + 6} ${x + width * paramValue + 6},${y + 12} ${x + width * paramValue},${y + 18} ${x + width * paramValue - 6},${y + 12}}
fill="#ff9800"
stroke="#ffffff"
strokeWidth={1}
className="cursor-ew-resize"
onPointerDown={(e) => {
e.stopPropagation();
setDragState({
mode: 'param',
cellId: selectedCell.id,
startMouse: toCanvasCoords(e.clientX, e.clientY),
startGeom: selectedCell.geometry,
});
}}
/>
)}

);
})()}

{/* Inline-Texteditor bei Doppelklick */}
{editingId && cellMap.get(editingId) && (() => {
const c = cellMap.get(editingId)!;
return (
<input
autoFocus
defaultValue={c.value}
style={{
left: pan.x + c.geometry.x * zoom,
top: pan.y + (c.geometry.y + c.geometry.height / 2 - 14) * zoom,
width: c.geometry.width * zoom,
}}
className="absolute bg-[#252526] text-white text-center border border-[#29b6f6] rounded px-1 py-0.5 text-sm outline-none"
onBlur={(e) => {
onUpdateCell(c.id, { value: e.target.value });
setEditingId(null);
}}
onKeyDown={(e) => {
if (e.key === 'Enter') {
onUpdateCell(c.id, { value: (e.target as HTMLInputElement).value });
setEditingId(null);
}
}}
/>
);
})()}

);
};

<FollowUp>
Möchtest du als Nächstes noch die **XML/JSON-Export- & Import-Engine (`src/engine/Exporter.ts`)** inklusive SVG-, PNG- und PDF-Generierung als letztes Modul für Codex erhalten?
</FollowUp>
AI responses may contain errors. Learn more




To the previous prompt
Frage stellen



Antwort des KI-Modus ist fertigAll items removed from input context. 
Frage dazu stellen

