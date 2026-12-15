# Push Godz Ink to GitHub (godzinktattoos-gif)
# This script creates repos and pushes both CMS and Website

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "   Push Godz Ink to GitHub         " -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Login to GitHub CLI as godzinktattoos-gif
Write-Host "[Step 1/4] Authenticating with GitHub..." -ForegroundColor Yellow
Write-Host "Please log in with your godzinktattoos-gif account" -ForegroundColor Gray
Write-Host ""

# This will open browser for authentication
gh auth login

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ GitHub login failed." -ForegroundColor Red
    exit 1
}

Write-Host "✅ Logged in!" -ForegroundColor Green
Write-Host ""

# Step 2: Create the main CMS repository
Write-Host "[Step 2/4] Creating godzink-cms repository..." -ForegroundColor Yellow

gh repo create godzink-cms --public --description "Sanity CMS for Godz Ink Tattoos & Piercings - SEO/AEO-first headless CMS" --source=. --remote=godzink

if ($LASTEXITCODE -ne 0) {
    Write-Host "⚠️  Repository might already exist. Continuing..." -ForegroundColor Yellow
}

Write-Host "✅ Repository created!" -ForegroundColor Green
Write-Host ""

# Step 3: Push CMS (main project)
Write-Host "[Step 3/4] Pushing Sanity Studio code..." -ForegroundColor Yellow

git remote remove godzink 2>$null
git remote add godzink https://github.com/godzinktattoos-gif/godzink-cms.git
git push -u godzink main --force

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to push CMS code." -ForegroundColor Red
    exit 1
}

Write-Host "✅ CMS code pushed!" -ForegroundColor Green
Write-Host ""

# Step 4: Create and push website (subtree)
Write-Host "[Step 4/4] Creating and pushing website repository..." -ForegroundColor Yellow

# Create the website repo
gh repo create godzink-website --public --description "Next.js website for Godz Ink Tattoos & Piercings in Noida"

if ($LASTEXITCODE -ne 0) {
    Write-Host "⚠️  Repository might already exist. Continuing..." -ForegroundColor Yellow
}

# Push the web folder as a separate repo
cd web
git init
git add .
git commit -m "Initial commit - Godz Ink website"
git branch -M main
git remote remove origin 2>$null
git remote add origin https://github.com/godzinktattoos-gif/godzink-website.git
git push -u origin main --force

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to push website code." -ForegroundColor Red
    cd ..
    exit 1
}

cd ..

Write-Host "✅ Website code pushed!" -ForegroundColor Green
Write-Host ""

# Summary
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "     GitHub Upload Complete! 🎉     " -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Your repositories:" -ForegroundColor Yellow
Write-Host ""
Write-Host "📦 Sanity CMS (backend):" -ForegroundColor Green
Write-Host "   https://github.com/godzinktattoos-gif/godzink-cms"
Write-Host ""
Write-Host "🌐 Next.js Website (frontend):" -ForegroundColor Green
Write-Host "   https://github.com/godzinktattoos-gif/godzink-website"
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Run .\setup.ps1 to configure Sanity and import content"
Write-Host "2. Deploy website to Vercel using the godzink-website repo"
Write-Host "3. See QUICKSTART.md for the full deployment guide"
Write-Host ""
