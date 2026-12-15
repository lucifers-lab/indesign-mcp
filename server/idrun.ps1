# Windows bridge: asks InDesign (via COM late binding) to run a wrapper .jsx.
# Uses IDispatch directly (InvokeMember), so it works even when InDesign's
# COM type library has not been registered.
param(
  [Parameter(Mandatory=$true)][string]$Wrapper,
  [string]$ProgId = "InDesign.Application"
)
$ErrorActionPreference = "Stop"
try {
  if (-not $ProgId) { $ProgId = "InDesign.Application" }
  $type = [Type]::GetTypeFromProgID($ProgId)
  if ($null -eq $type) {
    $found = @(Get-ChildItem -Path Registry::HKEY_CLASSES_ROOT -ErrorAction SilentlyContinue |
      Where-Object { $_.PSChildName -like "InDesign.Application*" } |
      ForEach-Object { $_.PSChildName })
    throw ("InDesign COM ProgID '" + $ProgId + "' is not registered. Registered: " +
      $(if ($found.Count) { $found -join ", " } else { "none (InDesign may not be installed, or needs to be launched once)" }))
  }
  $app = [Activator]::CreateInstance($type)
  if ($null -eq $app) { throw "Could not start or connect to InDesign via COM." }
  $idJavascript = 1246973031
  $ret = $type.InvokeMember("DoScript", [Reflection.BindingFlags]::InvokeMethod, $null, $app,
    [object[]]@($Wrapper, $idJavascript))
  # The generated script returns its JSON result (ASCII-only) as DoScript's return value.
  if ($null -ne $ret) { [Console]::Out.Write([string]$ret) }
} catch {
  $e = $_.Exception
  while ($e.InnerException) { $e = $e.InnerException }
  [Console]::Error.WriteLine("IDRUN_ERROR: " + $e.GetType().FullName + ": " + $e.Message)
  exit 1
}
