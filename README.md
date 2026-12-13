# AdigunDrawSheet
## Verified Pages publication

The repository stays private and uses GitHub Actions as the existing Pages publishing source. `scripts/stage-pages.mjs` copies only tracked public application assets into a fresh output directory. New public asset locations must be added to its reviewed allowlist; internal notes and review files stay out of the site. Run `node --test scripts/stage-pages.test.mjs` and test the staged editor before release.

The publisher checks that Pages already has the original `CNAME` configured, archives the approved well-known metadata explicitly, and publishes only current main. It does not configure domains or DNS. The final live entry and metadata must match source bytes. Standard Pages archiving excludes hidden paths, so the verified TAR is uploaded directly. Required notification permission is documented in the corporate public-product automation guide; a notice without that credential is not proof of dispatch.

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
