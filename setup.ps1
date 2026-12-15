# Godz Ink - Automated Setup Script
# Run this script to set up Sanity and deploy everything

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "  Godz Ink - Sanity Setup & Deploy  " -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Login
Write-Host "[Step 1/6] Authenticating with Sanity..." -ForegroundColor Yellow
Write-Host "This will open your browser. Please log in and return here." -ForegroundColor Gray
Write-Host ""
npx sanity login

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Login failed. Please try again." -ForegroundColor Red
    exit 1
}

Write-Host "✅ Login successful!" -ForegroundColor Green
Write-Host ""

# Step 2: Create Dataset
Write-Host "[Step 2/6] Creating production dataset..." -ForegroundColor Yellow
npx sanity dataset create production --visibility public

Write-Host "✅ Dataset created!" -ForegroundColor Green
Write-Host ""

# Step 3: Deploy Schema
Write-Host "[Step 3/6] Deploying schema to Sanity..." -ForegroundColor Yellow
npx sanity schema deploy --yes

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Schema deployment failed." -ForegroundColor Red
    exit 1
}

Write-Host "✅ Schema deployed!" -ForegroundColor Green
Write-Host ""

# Step 4: Import WordPress Content
Write-Host "[Step 4/6] Importing WordPress content (this may take a few minutes)..." -ForegroundColor Yellow
Write-Host "Uploading 61 images and creating all documents..." -ForegroundColor Gray
npm run import:wordpress

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Import failed. Check the error above." -ForegroundColor Red
    exit 1
}

Write-Host "✅ WordPress content imported!" -ForegroundColor Green
Write-Host ""

# Step 5: Deploy Studio
Write-Host "[Step 5/6] Deploying Sanity Studio..." -ForegroundColor Yellow
npm run deploy

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Studio deployment failed." -ForegroundColor Red
    exit 1
}

Write-Host "✅ Studio deployed to https://godzink.sanity.studio!" -ForegroundColor Green
Write-Host ""

# Step 6: Build Website
Write-Host "[Step 6/6] Building Next.js website..." -ForegroundColor Yellow
Set-Location web
npm install
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Website build failed." -ForegroundColor Red
    Set-Location ..
    exit 1
}

Set-Location ..
Write-Host "✅ Website built successfully!" -ForegroundColor Green
Write-Host ""

# Summary
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "          Setup Complete! 🎉         " -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Your Sanity Studio: " -NoNewline
Write-Host "https://godzink.sanity.studio" -ForegroundColor Green
Write-Host "Local Studio: " -NoNewline
Write-Host "http://localhost:3333" -ForegroundColor Green
Write-Host "Local Website: " -NoNewline
Write-Host "http://localhost:3000" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Run 'npm run dev' to start the Studio locally"
Write-Host "2. Run 'cd web && npm run dev' to start the website locally"
Write-Host "3. Configure CORS at: https://www.sanity.io/manage/personal/project/5mk7eizb/api"
Write-Host "4. Deploy website to Vercel or Hostinger (see setup-instructions.md)"
Write-Host ""
