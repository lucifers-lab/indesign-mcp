// inspect_document.jsx - describe a document's structure and styles.
// Args: { path: "/abs/file.indd|.indt|.idml" }
function main(args) {
  var h = IDRUN.openDoc(args.path);
  var doc = h.doc;
  try {
    var dp = doc.documentPreferences, i;
    var r = {
      name: doc.name,
      pageCount: doc.pages.length,
      spreadCount: doc.spreads.length,
      pageWidth: dp.pageWidth, pageHeight: dp.pageHeight,
      units: String(doc.viewPreferences.horizontalMeasurementUnits),
      facingPages: dp.facingPages,
      masters: [], pages: [], paragraphStyles: [], characterStyles: [],
      objectStyles: [], swatches: [], layers: [], storyCount: doc.stories.length
    };
    for (i = 0; i < doc.masterSpreads.length; i++) {
      var ms = doc.masterSpreads[i];
      var based = null;
      try { based = ms.appliedMaster ? ms.appliedMaster.name : null; } catch (e) {}
      r.masters.push({ name: ms.name, pages: ms.pages.length, basedOn: based });
    }
    for (i = 0; i < doc.pages.length; i++) {
      var pg = doc.pages[i], m = null;
      try { m = pg.appliedMaster ? pg.appliedMaster.name : null; } catch (e) {}
      r.pages.push({ index: i + 1, name: pg.name, master: m,
                     textFrames: pg.textFrames.length, graphics: pg.allGraphics.length });
    }
    function groupPath(s) {
      var path = [], p = s.parent;
      while (p && (p.constructor.name === "ParagraphStyleGroup" || p.constructor.name === "CharacterStyleGroup" || p.constructor.name === "ObjectStyleGroup")) {
        path.unshift(p.name); p = p.parent;
      }
      return path.join("/");
    }
    for (i = 0; i < doc.allParagraphStyles.length; i++) {
      var ps = doc.allParagraphStyles[i];
      r.paragraphStyles.push({ name: ps.name, group: groupPath(ps),
        font: IDRUN.fontName(ps.appliedFont), fontStyle: String(ps.fontStyle),
        size: ps.pointSize, leading: String(ps.leading),
        basedOn: (ps.basedOn && ps.basedOn.name) ? ps.basedOn.name : null });
    }
    for (i = 0; i < doc.allCharacterStyles.length; i++) {
      var cs = doc.allCharacterStyles[i];
      r.characterStyles.push({ name: cs.name, group: groupPath(cs),
        font: IDRUN.fontName(cs.appliedFont), fontStyle: String(cs.fontStyle) });
    }
    for (i = 0; i < doc.allObjectStyles.length; i++) {
      r.objectStyles.push({ name: doc.allObjectStyles[i].name, group: groupPath(doc.allObjectStyles[i]) });
    }
    for (i = 0; i < doc.swatches.length; i++) {
      var sw = doc.swatches[i], entry = { name: sw.name, type: sw.constructor.name };
      if (sw.constructor.name === "Color") {
        try { entry.model = String(sw.model); entry.space = String(sw.space); entry.value = sw.colorValue; } catch (e) {}
      }
      r.swatches.push(entry);
    }
    for (i = 0; i < doc.layers.length; i++) {
      r.layers.push({ name: doc.layers[i].name, visible: doc.layers[i].visible, locked: doc.layers[i].locked });
    }
    return r;
  } finally {
    IDRUN.closeIfOpened(h);
  }
}
