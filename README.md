# InDesign (Local) – Claude Desktop extension

One-click extension that lets Claude drive the Adobe InDesign installed on the
same computer. No Node, Python, or terminal setup needed on user machines:
Claude Desktop ships its own Node runtime.

## Requirements

- **Windows:** use the standard Claude Desktop installer from claude.ai/download, not the
  Microsoft Store build. The Store build's file sandbox hides its temp files from InDesign.
- InDesign installed on the same computer. With several versions installed, set the
  "InDesign COM ProgID" setting (e.g. `InDesign.Application.2026`).

## Install on one machine

1. Claude Desktop → Settings → Extensions → Advanced settings → **Install Extension…**
2. Pick `indesign-local-0.1.2.mcpb`, click Install, keep the default settings.
3. In a new chat: "Use indesign_ping." InDesign launches and Claude reports its version.

**macOS:** the first call triggers "Claude wants to control Adobe InDesign" → click **OK**.
If it was denied: System Settings → Privacy & Security → Automation → Claude → enable InDesign.

## Roll out to a team

On Team/Enterprise plans, an Owner can upload the .mcpb under Settings → Extensions →
Advanced settings (Extension Developer) so members get one-click install. Privately
distributed extensions don't auto-update: bump `version` in manifest.json, repack,
and redistribute the new file.

For fully managed machines, push the macOS Automation permission with an MDM
PPPC profile (Claude → Adobe InDesign, Apple Events), so users never see the prompt.

## Tools

| Tool | What it does |
|---|---|
| indesign_ping | Connection check |
| indesign_diagnose | Read-only setup report for troubleshooting |
| indesign_inspect_document | Pages, masters, styles, swatches, layers |
| indesign_preflight | Overset text, font and link problems |
| indesign_preview | Renders pages as images Claude can see |
| indesign_export_pdf | PDF export with a named preset |
| indesign_save_as | Save copy / new document from template |
| indesign_run_script | Custom ExtendScript for any other edit (can be disabled in settings) |

## Troubleshooting

Ask Claude to run `indesign_diagnose`. For deeper problems, turn on **Debug mode** in the
extension settings: generated scripts and results are kept in the temp folder and their
paths are written to Claude Desktop's MCP log (`%APPDATA%\Claude\logs\mcp-server-InDesign (Local).log`
on Windows, `~/Library/Logs/Claude/` on macOS).

## Working on the source

One-time setup on your development machine (needs Node.js 18+ from nodejs.org;
machines you deploy to do not):

    cd C:\dev\indesign-mcp
    npm install

Each change:

1. Edit files under `server/` (tools in `server/index.js`, InDesign scripts in `server/jsx/`).
2. Bump `"version"` in `manifest.json` (the server reads its version from there).
3. `npm run pack` – validates the manifest and writes `dist/indesign-local.mcpb`.
4. Uninstall the old version in Claude Desktop, install the new .mcpb, re-enter settings,
   fully quit and reopen Claude Desktop.

Layout:

    manifest.json          extension metadata, settings, entry point
    package.json           dependencies and the pack script
    server/index.js        MCP server: tools, InDesign bridge, error handling
    server/idrun.ps1       Windows: runs a generated script in InDesign via COM
    server/diagnose.ps1    Windows: read-only setup report
    server/jsx/_runner.jsx wraps every call (args, errors, undo, result)
    server/jsx/lib/        helpers available to scripts as IDRUN.*
    server/jsx/*.jsx       one script per tool; each defines main(args)
