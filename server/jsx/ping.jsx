// ping.jsx - connectivity check. Args: none.
function main(args) {
  var docs = [];
  for (var i = 0; i < app.documents.length; i++) docs.push(app.documents[i].name);
  return { app: app.name, version: app.version, openDocuments: docs, echo: args };
}
