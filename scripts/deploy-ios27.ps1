param([switch]$Prod)
$ErrorActionPreference = "Stop"
node --check "js/app.js"
git add -- "index.html" "css/theme-effects.css" "js/app.js" "scripts/deploy-ios27.ps1" ".vscode/tasks.json"
$msg = "feat(v13): iOS 27 popup, long-press hover & bouncing bubble"
git commit -m $msg 2>$null | Out-Null
$branch = (git branch --show-current).Trim()
if (-not $branch) { $branch = "main" }
git push origin $branch
$vercel = Get-Command vercel.cmd -ErrorAction SilentlyContinue; if (-not $vercel) { $vercel = Get-Command vercel -ErrorAction SilentlyContinue }
if ($vercel -and $Prod) { & $vercel.Source --prod }
Write-Host "[OK] Xong Git + Vercel ($branch)" -ForegroundColor Green
