// idrun_lib.jsx - shared helpers (ExtendScript = ES3: no let/const/arrows, no native JSON).
var IDRUN = (function () {
  function readText(p) {
    var f = File(p);
    if (!f.exists) return null;
    f.encoding = "UTF-8"; f.open("r"); var s = f.read(); f.close();
    return s;
  }
  function writeText(p, s) {
    var f = File(p);
    if (f.parent && !f.parent.exists) f.parent.create();
    f.encoding = "UTF-8"; f.lineFeed = "Unix";
    if (!f.open("w")) throw new Error("Cannot write " + p);
    f.write(s); f.close();
  }
  function parseJSON(s) { return eval("(" + s + ")"); }

  function quote(s) {
    return '"' + s.replace(/[\\"\u0000-\u001f\u007f-\uffff]/g, function (c) {
      switch (c) {
        case '"': return '\\"';
        case "\\": return "\\\\";
        case "\n": return "\\n";
        case "\r": return "\\r";
        case "\t": return "\\t";
        default: return "\\u" + ("0000" + c.charCodeAt(0).toString(16)).slice(-4);
      }
    }) + '"';
  }
  // Plain objects/arrays/primitives serialize normally; DOM objects and enums
  // become their String() value. Convert enums with String() in your scripts.
  function toJSON(v) {
    if (v === null || v === undefined) return "null";
    var t = typeof v;
    if (t === "number") return isFinite(v) ? String(v) : "null";
    if (t === "boolean") return v ? "true" : "false";
    if (t === "string") return quote(v);
    if (t === "function") return "null";
    if (v instanceof Array) {
      var a = [];
      for (var i = 0; i < v.length; i++) a.push(toJSON(v[i]));
      return "[" + a.join(",") + "]";
    }
    if (v.constructor === Object) {
      var parts = [];
      for (var k in v) {
        if (v.hasOwnProperty(k) && typeof v[k] !== "function") parts.push(quote(k) + ":" + toJSON(v[k]));
      }
      return "{" + parts.join(",") + "}";
    }
    return quote(String(v));
  }

  // Returns {doc, opened}. Reuses the document if it is already open.
  function openDoc(p) {
    var target = File(p);
    if (!target.exists) throw new Error("File not found: " + p);
    for (var i = 0; i < app.documents.length; i++) {
      var d = app.documents[i];
      try { if (d.fullName.fsName === target.fsName) return { doc: d, opened: false }; } catch (e) {}
    }
    return { doc: app.open(target, false), opened: true };
  }
  function closeIfOpened(h) {
    if (h && h.opened && h.doc && h.doc.isValid) h.doc.close(SaveOptions.NO);
  }
  function fontName(f) {
    try { return (typeof f === "string") ? f : f.name; } catch (e) { return null; }
  }
  function ensureFolder(p) { var f = Folder(p); if (!f.exists) f.create(); return f; }

  return {
    readText: readText, writeText: writeText, parseJSON: parseJSON, toJSON: toJSON,
    openDoc: openDoc, closeIfOpened: closeIfOpened, fontName: fontName, ensureFolder: ensureFolder
  };
})();
