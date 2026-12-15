# Read-only environment report for troubleshooting. Does not run anything in InDesign.
$ErrorActionPreference = "SilentlyContinue"
$r = [ordered]@{}
$r.os = [Environment]::OSVersion.VersionString
$r.is64BitProcess = [Environment]::Is64BitProcess
$r.powershell = $PSVersionTable.PSVersion.ToString()
$r.registeredProgIds = @(Get-ChildItem -Path Registry::HKEY_CLASSES_ROOT |
  Where-Object { $_.PSChildName -like "InDesign.Application*" } | ForEach-Object { $_.PSChildName })
$r.defaultProgIdResolves = [bool]([Type]::GetTypeFromProgID("InDesign.Application"))
$r.indesignProcesses = @(Get-Process -Name "InDesign*" | ForEach-Object {
  [ordered]@{ name = $_.ProcessName; path = $_.Path; version = $_.FileVersion } })
$r.installs = @(Get-ChildItem "C:\Program Files\Adobe" -Directory | Where-Object { $_.Name -like "Adobe InDesign*" } |
  ForEach-Object { $_.Name })
$r | ConvertTo-Json -Depth 4
