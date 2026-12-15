# Godz Ink - Setup & Deployment Instructions

## Step 1: Authenticate with Sanity

Open your terminal in this folder and run:

```powershell
npx sanity login
```

This will open your browser. Log in with your Sanity account (the one you used to create the project).

## Step 2: Create the Production Dataset

After logging in successfully, run:

```powershell
npx sanity dataset create production --visibility public
```

Type 'Y' when prompted to confirm.

## Step 3: Deploy the Schema

```powershell
npx sanity schema deploy
```

## Step 4: Import WordPress Content

This uploads all 61 images and creates pages, blog posts, services, portfolio items, etc:

```powershell
npm run import:wordpress
```

## Step 5: Deploy Sanity Studio

Deploy your Studio to https://godzink.sanity.studio:

```powershell
npm run deploy
```

## Step 6: Build the Next.js Website

```powershell
cd web
npm install
npm run build
```

## Step 7: Deploy to Hostinger

### Option A: Using FTP (Traditional)

1. Build the site for production:
   ```powershell
   cd web
   npm run build
   npm run start  # Test locally first
   ```

2. Since Hostinger typically doesn't support Node.js apps directly on shared hosting, you'll need to:
   - Export the site as static HTML:
     ```powershell
     # Add this to web/next.config.ts:
     # output: 'export'
     npm run build
     ```
   - Upload the `out/` folder contents via FTP to your Hostinger `public_html` directory

### Option B: Using Vercel (Recommended)

This is easier and free:

1. Push your code to GitHub (if not already)
2. Go to https://vercel.com and sign in
3. Click "Import Project" and select your GitHub repo
4. Set root directory to `web`
5. Add environment variables:
   - `SANITY_PROJECT_ID` = `5mk7eizb`
   - `SANITY_DATASET` = `production`
   - `SANITY_API_VERSION` = `2025-10-01`
6. Click Deploy

Then point your domain from Hostinger to Vercel.

### Option C: Hostinger VPS (If you have VPS)

1. SSH into your VPS
2. Install Node.js 22+
3. Clone your repo
4. Run:
   ```bash
   cd web
   npm install
   npm run build
   npm run start
   ```
5. Set up PM2 or systemd to keep it running
6. Configure Nginx as reverse proxy

---

## Quick Commands Reference

```powershell
# Start Sanity Studio locally
npm run dev  # http://localhost:3333

# Start Next.js website locally
cd web
npm run dev  # http://localhost:3000

# Deploy Studio
npm run deploy  # https://godzink.sanity.studio

# Generate TypeScript types
npm run typegen
```

---

## CORS Configuration

After deploying, add your website domain in Sanity:

1. Go to https://www.sanity.io/manage/personal/project/5mk7eizb
2. Click **API** → **CORS Origins**
3. Add:
   - `http://localhost:3000` (for local development)
   - `https://yourdomain.com` (your production domain)
   - Allow credentials: Yes

---

## Next Steps

1. ✅ Authenticate with Sanity CLI
2. ✅ Create dataset
3. ✅ Deploy schema
4. ✅ Import WordPress content
5. ✅ Deploy Studio
6. ✅ Build website
7. ✅ Deploy to hosting
8. ✅ Configure CORS
9. ⬜ Update Site Settings in Studio (phone numbers, map coordinates, etc.)
10. ⬜ Point domain to your hosting

