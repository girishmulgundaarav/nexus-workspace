# MultiFormatter End-User Manual

Welcome to **MultiFormatter**, a comprehensive developer utility platform designed to simplify formatting, parsing, validating, converting, and analyzing data. This manual provides detailed instructions on how to use each tool in the application.

---

## Table of Contents
1. [Overview Dashboard](#1-overview-dashboard)
2. [Formatter Tool](#2-formatter-tool)
3. [Validation Tool](#3-validation-tool)
4. [Tree Viewer](#4-tree-viewer)
5. [Diff Viewer](#5-diff-viewer)
6. [Conversion Tool](#6-conversion-tool)
7. [CSV Analysis Tool](#7-csv-analysis-tool)
8. [General Workspace Operations](#8-general-workspace-operations)

---

## 1. Overview Dashboard

The **Dashboard** serves as the central control console. It features a gallery of quick-access cards representing each tool.

- **Tool Navigation**: Click on any card in the grid to launch its respective tool.
- **Side Panel Menu**: Alternatively, use the sticky sidebar on the left to navigate directly between interfaces.
- **Theme Customization**: Toggle between the default **Dark Mode** (glassmorphism/slate design) and **Light Mode** using the Sun/Moon icon in the header or sidebar.

---

## 2. Formatter Tool

The **Formatter** tool beautifies and structures minified or messy code snippets.

### Supported Languages
- JSON, XML, YAML, TOML, INI, SQL, HTML, Markdown, Python, and CSV.

### Key Features
- **Adjustable Indentation**: Choose between `2 Spaces`, `4 Spaces`, or `8 Spaces` for formatting (available for JSON, XML, HTML).
- **JSON Sort Keys**: For JSON payloads, check **"Sort Keys Alphabetically"** to recursively sort dictionary keys.
- **Diagnostics**: If parsing fails, the output editor displays a detailed parser log explaining the syntax error.
- **Copy & Download**: Quickly copy the beautified output to the clipboard or download it as a file with the correct extension.

### How to Use
1. Select your source **Language** and preferred **Indentation** from the settings bar.
2. Paste your raw code into the **Source Content** editor.
3. Click the **"Format / Beautify"** button.
4. Use the header buttons on the **Beautified Output** panel to Copy or Download the result.

---

## 3. Validation Tool

The **Validation** tool checks code snippets for syntax accuracy and compliance against schemas.

### Supported Linters
- JSON + JSON Schema
- XML + XSD Schema
- YAML Linter

### How to Use
1. Choose the **Format Standard** (e.g., JSON & Schema).
2. Paste the payload into the **Source Content** panel.
3. (Optional) Paste your JSON Schema or XSD Schema into the **Schema Definition** panel.
4. Click **"Run Validator & Linter"**.
5. Read the diagnostics console below the editors for standard conformance or detailed syntax/schema failure logs.

---

## 4. Tree Viewer

The **Tree Viewer** parses raw JSON objects and renders them as interactive, nested node graphs.

### Key Features
- **Key-Value Navigation**: Toggle individual object and array nodes to expand or collapse details.
- **Data-Type Highlighting**: Properties are styled based on their data type (boolean, numeric, string, null).
- **Search Filtering**: Instantly search for specific keys or matching values across the entire tree hierarchy using the search bar.
- **Expand/Collapse All**: Click the expand icon to reset node expansion status.

---

## 5. Diff Viewer

The **Diff Viewer** compares two files or text blocks and highlights changes.

### Key Features
- **Two Layout Options**:
  - **Side-by-Side**: Places the original and modified documents next to each other, highlighting deletions in red (-) and additions in green (+).
  - **Unified**: Combines both files into a single vertical stream, showing exact inline changes.
- **Sample Comparison**: Click **"Load Sample Diffs"** to immediately test with pre-configured mock payloads.

### How to Use
1. Make sure you are in **Edit Documents** mode (use the toggle header).
2. Paste the base content into the **Original Version** box.
3. Paste the new content into the **Modified / New Version** box.
4. Click **"Compare Documents"** to view changes in **Visual Diff Output** mode.

---

## 6. Conversion Tool

The **Conversion** tool handles bi-directional format translations.

### Supported Conversions
- **JSON → XML**
- **XML → JSON**

### How to Use
1. Select the translation direction (JSON → XML or XML → JSON).
2. Paste your data in the input editor. The application automatically compiles and displays the converted, syntax-highlighted output on the right panel in real time.
3. If there is a parse failure, the console will display inline troubleshooting logs.

---

## 7. CSV Analysis Tool

The **CSV Analysis** tool is a local data workspace for exploring comma-separated spreadsheets.

### Key Features
- **Import Engine**: Drag and drop any `.csv` file onto the dashed box, or use the file browser.
- **Metadata Cards**: Instantly view metadata metrics, including total column headers, total record count, and auto-detected delimiters.
- **Tab Views**:
  - **Preview Table**: Displays a paginated data table of your spreadsheet, supporting records-per-page counts from 10 to 500.
  - **Column Insights**: Highlights statistical summaries for each column. Numeric columns display Min, Max, Average, and Standard Deviation. Categorical columns show frequency distribution metrics for values.
  - **Analytics Charts**: Renders SVG-based trend charts for numeric columns (Bar/Line plots) and frequency distributions for text fields.

---

## 8. General Workspace Operations

- **Workspace Reset**: Click the **"Reset Workspace"** button at the bottom of the sidebar to clear all input buffers, reset selected tabs to the main dashboard, and reload default templates.
- **Responsive Layout**: Designed for mobile, tablet, and desktop monitors. On mobile viewports, access the navigation menu by tapping the menu icon in the top header drawer.
