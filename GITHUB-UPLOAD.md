# Upload to GitHub - Manual Steps

If the automated script doesn't work, follow these manual steps:

## Option 1: Using GitHub Web Interface (Easiest)

### For CMS (Backend):

1. **Create new repository on GitHub:**
   - Go to https://github.com/new
   - Repository name: `godzink-cms`
   - Description: `Sanity CMS for Godz Ink Tattoos & Piercings`
   - Make it **Public**
   - Don't initialize with README
   - Click **Create repository**

2. **Push the code:**
   ```powershell
   cd "c:\Users\ANCHAL CHOPRA\OneDrive\Desktop\All Desktop Folder\godz ink"
   
   git remote remove origin
   git remote add origin https://github.com/godzinktattoos-gif/godzink-cms.git
   git branch -M main
   git push -u origin main
   ```

### For Website (Frontend):

1. **Create another repository:**
   - Go to https://github.com/new
   - Repository name: `godzink-website`
   - Description: `Next.js website for Godz Ink Tattoos & Piercings`
   - Make it **Public**
   - Don't initialize with README
   - Click **Create repository**

2. **Push the web folder:**
   ```powershell
   cd "c:\Users\ANCHAL CHOPRA\OneDrive\Desktop\All Desktop Folder\godz ink\web"
   
   # Initialize new git repo in web folder
   git init
   git add .
   git commit -m "Initial commit - Godz Ink website"
   git branch -M main
   git remote add origin https://github.com/godzinktattoos-gif/godzink-website.git
   git push -u origin main
   ```

---

## Option 2: Using the Automated Script

Simply run:

```powershell
cd "c:\Users\ANCHAL CHOPRA\OneDrive\Desktop\All Desktop Folder\godz ink"
.\push-to-github.ps1
```

This will:
1. ✅ Login to GitHub CLI
2. ✅ Create both repositories
3. ✅ Push CMS code to godzink-cms
4. ✅ Push website code to godzink-website

---

## Verify Upload

After pushing, check:

- **CMS:** https://github.com/godzinktattoos-gif/godzink-cms
- **Website:** https://github.com/godzinktattoos-gif/godzink-website

You should see all the code in both repositories.

---

## Troubleshooting

### "Permission denied" or "Authentication failed"

You need to authenticate git with GitHub:

**Option A: Using GitHub CLI:**
```powershell
gh auth login
```

**Option B: Using Personal Access Token:**
1. Go to https://github.com/settings/tokens
2. Click **Generate new token (classic)**
3. Select scopes: `repo`, `workflow`
4. Copy the token
5. When git asks for password, paste the token

**Option C: Using GitHub Desktop:**
1. Install GitHub Desktop
2. Sign in with godzinktattoos-gif
3. Use File → Add Local Repository
4. Push from there

### "Repository already exists"

If you already created the repo:
```powershell
git remote set-url origin https://github.com/godzinktattoos-gif/godzink-cms.git
git push -u origin main --force
```

### "web folder has its own .git"

If web folder was already initialized:
```powershell
cd web
Remove-Item -Recurse -Force .git
# Then follow the steps again
```

---

## After GitHub Upload

Once code is on GitHub, you can:

1. **Deploy website to Vercel:**
   - Go to https://vercel.com
   - Import `godzink-website` repo
   - Set root directory to `.` (since the repo IS the web folder)
   - Add environment variables
   - Deploy!

2. **Keep code in sync:**
   ```powershell
   # After making changes to CMS:
   cd "c:\Users\ANCHAL CHOPRA\OneDrive\Desktop\All Desktop Folder\godz ink"
   git add .
   git commit -m "Your changes"
   git push origin main
   
   # After making changes to website:
   cd web
   git add .
   git commit -m "Your changes"
   git push origin main
   ```

---

## Repository Structure

After upload, you'll have:

```
godzink-cms/                    (Sanity Studio - Backend)
├── schemaTypes/               (Content models)
├── structure/                 (Studio structure)
├── lib/                       (Shared code)
├── migration/                 (WordPress import)
├── scripts/                   (Import scripts)
├── web/                       (Frontend - for reference)
├── sanity.config.ts
└── package.json

godzink-website/               (Next.js Website - Frontend)
├── src/
│   ├── app/                  (Pages)
│   ├── components/           (UI components)
│   └── lib/                  (Utilities)
├── next.config.ts
└── package.json
```

Both repos are public, so Vercel can access them for deployment.

