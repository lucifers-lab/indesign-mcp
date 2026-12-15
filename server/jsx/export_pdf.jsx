// export_pdf.jsx - export a PDF.
// Args: { path, out, preset?: "[High Quality Print]", pages?: "1-3" }
function main(args) {
  var h = IDRUN.openDoc(args.path);
  var doc = h.doc;
  var prefs = app.pdfExportPreferences, prevRange = prefs.pageRange;
  try {
    var name = args.preset || "[High Quality Print]";
    var preset = app.pdfExportPresets.itemByName(name);
    if (!preset.isValid) throw new Error("PDF preset not found: " + name);
    prefs.pageRange = args.pages ? args.pages : PageRange.ALL_PAGES;
    var out = File(args.out);
    if (!out.parent.exists) out.parent.create();
    doc.exportFile(ExportFormat.PDF_TYPE, out, false, preset);
    return { out: out.fsName, preset: name };
  } finally {
    prefs.pageRange = prevRange;
    IDRUN.closeIfOpened(h);
  }
}
