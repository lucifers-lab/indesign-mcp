// preflight.jsx - overset text, missing fonts, missing/outdated links.
// Args: { path: "/abs/file.indd" }
function main(args) {
  var h = IDRUN.openDoc(args.path);
  var doc = h.doc;
  try {
    var r = { overset: [], fontProblems: [], linkProblems: [] }, i;
    for (i = 0; i < doc.stories.length; i++) {
      var st = doc.stories[i];
      if (!st.overflows) continue;
      var where = "unknown";
      try {
        var tc = st.textContainers, last = tc[tc.length - 1];
        where = last.parentPage ? ("page " + last.parentPage.name) : "pasteboard";
      } catch (e) {}
      r.overset.push({ storyIndex: i, where: where,
        startsWith: String(st.contents).substr(0, 60) });
    }
    for (i = 0; i < doc.fonts.length; i++) {
      var f = doc.fonts[i];
      if (String(f.status) !== "INSTALLED") r.fontProblems.push({ name: f.name, status: String(f.status) });
    }
    for (i = 0; i < doc.links.length; i++) {
      var l = doc.links[i], s = String(l.status);
      if (s !== "NORMAL" && s !== "LINK_EMBEDDED") r.linkProblems.push({ name: l.name, status: s, path: l.filePath });
    }
    r.clean = r.overset.length === 0 && r.fontProblems.length === 0 && r.linkProblems.length === 0;
    return r;
  } finally {
    IDRUN.closeIfOpened(h);
  }
}
