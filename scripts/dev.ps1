# Development launcher for Student Care Test
param(
    [string]$Target = "all"
)

switch ($Target) {
    "web" {
        Write-Host "Starting Web Application on http://localhost:3000..." -ForegroundColor Cyan
        pnpm run dev:web
    }
    "api" {
        Write-Host "Starting API Service on http://localhost:4000..." -ForegroundColor Cyan
        pnpm run dev:api
    }
    "mobile" {
        Write-Host "Starting Expo Mobile Application..." -ForegroundColor Cyan
        pnpm run dev:mobile
    }
    Default {
        Write-Host "Starting Web and API concurrently..." -ForegroundColor Cyan
        pnpm run dev
    }
}

