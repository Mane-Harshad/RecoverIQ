# Optional local-only scheduled job for the existing synthetic demo portfolio.
# Run explicitly from PowerShell; never changes .env or stores credentials.
$ErrorActionPreference = 'Stop'
$backend = $PSScriptRoot
$python = Join-Path $backend '.venv\Scripts\python.exe'
if (-not (Test-Path $python -PathType Leaf)) { throw 'Backend virtual environment not found.' }
if (-not (Test-Path (Join-Path $backend '.env') -PathType Leaf)) { throw 'Configure backend/.env first.' }
if ((Get-TimeZone).Id -ne 'India Standard Time') { throw 'This local task assumes Windows India Standard Time. Configure a matching schedule manually.' }
$name = 'RecoverIQ-Local-DayEnd'
if (Get-ScheduledTask -TaskName $name -ErrorAction SilentlyContinue) { throw 'Task already exists. Review or remove the existing task before registering again.' }
$action = New-ScheduledTaskAction -Execute $python -Argument '-m app.run_day_end --portfolio demo-bank --actor demo.executive' -WorkingDirectory $backend
$trigger = New-ScheduledTaskTrigger -Daily -At '00:15'
$principal = New-ScheduledTaskPrincipal -UserId ([System.Security.Principal.WindowsIdentity]::GetCurrent().Name) -LogonType Interactive -RunLevel Limited
$settings = New-ScheduledTaskSettingsSet -MultipleInstances IgnoreNew -StartWhenAvailable
Register-ScheduledTask -TaskName $name -Action $action -Trigger $trigger -Principal $principal -Settings $settings -Description 'RecoverIQ synthetic local day-end classification' | Out-Null
Write-Host 'Scheduled at 00:15 IST daily while this Windows user is logged in. Inspect in Task Scheduler.'
