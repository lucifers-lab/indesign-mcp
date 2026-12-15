// export_preview.jsx - one PNG per page, so the agent can look at its work.
// Args: { path, outDir, resolution?: 72, pages?: [1,2] (1-based absolute), maxPages?: n }
function main(args) {
  var h = IDRUN.openDoc(args.path);
  var doc = h.doc;
  try {
    IDRUN.ensureFolder(args.outDir);
    var pp = app.pngExportPreferences;
    pp.exportResolution = args.resolution || 72;
    pp.pngExportRange = PNGExportRangeEnum.EXPORT_RANGE;
    pp.pngQuality = PNGQualityEnum.MEDIUM;
    pp.transparentBackground = false;
    pp.exportingSpread = false;
    var total = doc.pages.length, idx = [], skipped = [], files = [], i;
    if (args.pages && args.pages.length) {
      for (i = 0; i < args.pages.length; i++) {
        if (args.pages[i] >= 1 && args.pages[i] <= total) idx.push(args.pages[i]); else skipped.push(args.pages[i]);
      }
    } else {
      var n = args.maxPages ? Math.min(total, args.maxPages) : total;
      for (i = 1; i <= n; i++) idx.push(i);
    }
    for (i = 0; i < idx.length; i++) {
      pp.pageString = "+" + idx[i];          // "+n" = absolute page number
      var f = File(Folder(args.outDir).fsName + "/page-" + idx[i] + ".png");
      doc.exportFile(ExportFormat.PNG_FORMAT, f, false);
      files.push(f.fsName);
    }
    return { files: files, totalPages: total, skipped: skipped };
  } finally {
    IDRUN.closeIfOpened(h);
  }
}
