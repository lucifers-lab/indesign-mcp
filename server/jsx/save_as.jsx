// save_as.jsx - save a document (or a new copy of a template) to a new path.
// Opening an .indt or .idml gives an untitled copy, so this is also
// "new document from template". Never overwrites unless overwrite: true.
// Args: { path, out: "/abs/new.indd" | "/abs/new.idml", overwrite?: false }
function main(args) {
  var out = File(args.out);
  if (out.exists && !args.overwrite) throw new Error("Refusing to overwrite " + out.fsName);
  if (!out.parent.exists) out.parent.create();
  var h = IDRUN.openDoc(args.path);
  var doc = h.doc;
  try {
    if (/\.idml$/i.test(out.name)) {
      doc.exportFile(ExportFormat.INDESIGN_MARKUP, out, false);
    } else {
      doc.save(out);   // the open doc now points at the new file
    }
    return { out: out.fsName };
  } finally {
    if (h.opened && doc.isValid) doc.close(SaveOptions.NO);
  }
}
