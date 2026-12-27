Option Explicit

Dim fso, scriptDir, psScript, shell, cmd
Set fso = CreateObject("Scripting.FileSystemObject")
scriptDir = fso.GetParentFolderName(WScript.ScriptFullName)
psScript = fso.BuildPath(scriptDir, "auto-sync.ps1")

Set shell = CreateObject("WScript.Shell")
cmd = "powershell.exe -NoProfile -NonInteractive -ExecutionPolicy Bypass -WindowStyle Hidden -File """ & psScript & """"

' WindowStyle 0 = completely hidden (no terminal popup), WaitOnReturn = False
shell.Run cmd, 0, False
