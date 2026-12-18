# AdigunDrawSheet

AdigunDrawSheet is a local-first diagram editor and whiteboard. Use the [overview](https://adigundrawsheet.hephzibahbehulah.com/) or open the [workspace](https://adigundrawsheet.hephzibahbehulah.com/workspace/) directly. Studio entry uses the existing product trial and account access service.

## Production inventory

| Item | Count |
| --- | ---: |
| Public HTML entry points, overview and workspace | 2 |
| Overview starter examples, architecture and workflow | 2 |
| Editable templates in Arrange → Insert → Template | 10 |
| Pages in a fresh document | 1 |
| Top-level editor menus | 6 |
| Supported interface locales | 4 |
| Unique catalog category names | 302 |
| Populated built-in library categories | 283 |
| Built-in palette entries across those categories | 8,287 |
| Distinct palette entry names | 8,241 |
| Catalog categories without built-in entries | 19 |

Counts came from the live baseline and the catalog at commit `fad99654`. Palette counts include connectors as well as shapes and count repeated entries in each category where they appear. Custom libraries and pages added by users are separate.

## Use the editor

- Add shapes, attach connectors, edit labels and properties, group objects, and organize them into layers and pages.
- A fresh workspace opens blank. Save explicitly to the browser or download a file. Open saved work through File → Open from; reload does not restore the last document.
- Import local diagrams and data, export diagrams and images, print, and share snapshots. See the [menu inventory](ADIGUNDRAWSHEET%20MENU%20LIST.md) for the code and capability boundaries.
- Choose Classic, Simple, Minimal, or Sketch independently of Dark, Light, or Automatic appearance. Select English, German, Yorùbá, or Nigerian Pidgin.
- The current workspace enables the product account control and enforces its existing service-backed Studio trial/access gate. Account source and its tests live under `supabase/` and `tests/`; hosted account acceptance remains a separate verification requirement.

## Run and release

The site is static and needs no package install to stage. Use Node.js 24 and Git. Run `node scripts/stage-pages.mjs dist` with a fresh output directory and serve that directory with a local HTTP server. Open both HTML entries to verify startup. Run `node --test scripts/stage-pages.test.mjs tests/product-account-*.test.mjs` for the Node checks. Linux CI also runs Deno transport tests and applies the draft account schema to disposable PostgreSQL.

GitHub Actions publishes the tracked files allowed by `scripts/stage-pages.mjs` to the existing custom domain. The live `/workspace/release.json` identifies the deployed source commit. Preserve `CNAME`, `.nojekyll`, and the well-known product metadata. See [HANDOFF.md](HANDOFF.md) for release and verification details.

## Import a Mermaid flowchart

Open **Arrange → Insert → Mermaid** and paste a flowchart beginning with `flowchart` or `graph` and a direction of `TD`, `TB`, `BT`, `LR`, or `RL`. Use `-->` for links and either `-->|label|` or `-- label -->` for labeled links. Separate statements with newlines or semicolons. Use double quotes around labels containing delimiter characters. Put `%%` comments on their own lines.

Supported node shapes include boxes, rounded boxes, diamonds, circles, cylinders, hexagons, and parallelograms. Imports can contain up to 100 nodes and 300 connections. Subgraphs, styling directives, click callbacks, self-links, and other Mermaid diagram types fall outside the supported subset. The editor reports invalid input before insertion and creates editable shapes and connections.

See the [Mermaid flowchart syntax reference](https://mermaid.js.org/syntax/flowchart.html) for the full Mermaid language.

## Import a PlantUML class diagram

Open **Arrange → Insert → PlantUML** or **+ → Code to Diagram → PlantUML**. The local class-diagram importer accepts one `@startuml` / `@enduml` block with classes, abstract classes, interfaces, aliases, multiline member blocks, and left-to-right or top-to-bottom layout. Supported relationships include association, dependency, inheritance, realization, aggregation, and composition with optional labels and endpoint multiplicities.

The importer creates editable shapes and connectors and supports up to 100 classes and 300 relationships. Preprocessing, includes, packages, skin parameters, and other PlantUML diagram types require broader converter support. This importer runs entirely in the browser. The [PlantUML class syntax reference](https://plantuml.com/class-diagram) documents the full language.

## Import a SQL schema

Open **Arrange → Insert → SQL** and paste `CREATE TABLE` statements. The importer supports unqualified or schema-qualified table names, quoted identifiers, column definitions, primary keys, and single-column or composite foreign keys. A reference without a target column list uses the target primary key in its declared order. An unqualified reference in a qualified table checks the same schema first, then an unqualified table.

The importer creates editable tables and one connection per foreign-key column pair. It accepts up to 100 tables, eight columns per table, and 300 connections. It reads schema definitions locally. Data statements, database execution, and complete dialect validation are outside this importer’s scope. See the [PostgreSQL CREATE TABLE reference](https://www.postgresql.org/docs/current/sql-createtable.html) for the corresponding key syntax.

## Import CSV

Open **Arrange → Insert → CSV** or choose **CSV** from the toolbar insert menu. Paste CSV or choose a local file. Plain CSV becomes an editable table of up to eight rows and eight columns. Use double quotes around values containing commas or newlines, and double a quote to include it in a quoted cell.

To create connected shapes, start the file with directives such as the ones below. The first record after the directives is the header. Each remaining record becomes an editable shape with its original fields stored as shape data.

```csv
# label: %Name%
# connect: {"from":"Parent","to":"ID","invert":true,"label":"reports"}
# layout: verticalflow
ID,Name,Parent
a,Team,
b,Member,a
```

Connected CSV supports up to 100 data rows, 40 columns, and 300 links. The supported layouts are `auto`, `verticalflow`, and `horizontalflow`. Target values used by a connection rule must be unique.

## Create a diagram from text

Open **Arrange → Insert → From Text**. **Step chain** reads steps in order across lines, and `->` can join steps on the same line. Repeated step names stay separate. Flow modes use one `source -> target` or `source -> label -> target` per line and reuse shapes with the same name. Put literal arrows inside double quotes, such as `"Review -> approve"`.

For a tree, start with an unindented root and indent each child below its parent. Bullet and numbered markers are optional. Choose horizontal or vertical layout. The importer accepts up to 100 shapes and 300 connections and creates editable results in one Undo step.
