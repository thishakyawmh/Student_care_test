# Verification script for Student Care Test monorepo
Write-Host "=== Student Care Test: Running Type Checks ===" -ForegroundColor Cyan
pnpm run type-check

if ($LASTEXITCODE -eq 0) {
    Write-Host "`nAll TypeScript type checks passed successfully!" -ForegroundColor Green
} else {
    Write-Host "`nType checking encountered errors. Please review above." -ForegroundColor Red
    exit 1
}

