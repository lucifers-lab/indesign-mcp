// _runner.jsx - inlined by the server into one generated script per call:
//   header (IDRUN_ARGV, __IDMCP_TASK_FIRST/LAST) + lib + task + this runner.
// IDRUN_ARGV = [taskName, argsJsonPath, resultJsonPath]
// The task script must define a global function main(args) that returns
// plain JSON-able data. Everything runs as one undo step, with dialogs suppressed.

var __t0 = new Date().getTime();
var __res;
var __prevUIL = app.scriptPreferences.userInteractionLevel;
app.scriptPreferences.userInteractionLevel = UserInteractionLevels.NEVER_INTERACT;
try {
  var __args = IDRUN.parseJSON((typeof __IDMCP_ARGS_JSON === "string") ? __IDMCP_ARGS_JSON : (IDRUN.readText(IDRUN_ARGV[1]) || "{}"));
  if (typeof main !== "function") throw new Error("Task script does not define main(args)");
  var __value, __err = null;
  app.doScript(function () {
    try { __value = main(__args); } catch (e) { __err = e; }
  }, ScriptLanguage.JAVASCRIPT, undefined, UndoModes.ENTIRE_SCRIPT, "Agent: " + IDRUN_ARGV[0]);
  if (__err) throw __err;
  __res = { ok: true, result: (__value === undefined) ? null : __value };
} catch (e) {
  var __ln = e.line || null;
  var __inTask = __ln && __ln >= __IDMCP_TASK_FIRST && __ln <= __IDMCP_TASK_LAST;
  __res = { ok: false, error: String(e.message || e),
            line: __inTask ? (__ln - __IDMCP_TASK_FIRST + 1) : null,
            file: __inTask ? IDRUN_ARGV[0] : (__ln ? "runtime (generated line " + __ln + ")" : null) };
} finally {
  app.scriptPreferences.userInteractionLevel = __prevUIL;
}
__res.ms = new Date().getTime() - __t0;
var __json = IDRUN.toJSON(__res);
try { IDRUN.writeText(IDRUN_ARGV[2], __json); } catch (e) {}
__json;   // also returned to the caller as DoScript's return value
