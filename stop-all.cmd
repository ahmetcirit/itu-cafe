@echo off
rem Stops whatever is listening on 8080 (backend) and 5173 (frontend).
powershell -NoProfile -Command "foreach ($p in 8080, 5173) { $c = Get-NetTCPConnection -LocalPort $p -State Listen -ErrorAction SilentlyContinue; if ($c) { $c | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force; Write-Host ('Stopped port ' + $p + ' (PID ' + $_.OwningProcess + ')') } } else { Write-Host ('Nothing running on port ' + $p) } }"
