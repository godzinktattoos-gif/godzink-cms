# Deploying Godz Ink to Hostinger

## Prerequisites

You have three options for deploying to Hostinger:

### Option 1: Vercel (Recommended - Easiest)
- Free hosting for Next.js
- Automatic deployments
- Best performance
- Then point your Hostinger domain to Vercel

### Option 2: Hostinger VPS/Cloud Hosting
- Requires VPS or Business/Cloud plan (not shared hosting)
- Full Node.js support
- More control

### Option 3: Static Export to Shared Hosting
- Works with basic Hostinger shared hosting
- Loses some dynamic features
- Good for simple sites

---

## Option 1: Deploy to Vercel (Recommended)

This is the easiest and best option for Next.js sites.

### Step 1: Push to GitHub

```powershell
# Initialize git if not already done
git init
git add .
git commit -m "Initial commit"

# Create a new repo on GitHub, then:
git remote add origin https://github.com/yourusername/godz-ink.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to https://vercel.com and sign up/login (use GitHub account)
2. Click **"Add New Project"**
3. Import your GitHub repository
4. Configure:
   - **Framework Preset:** Next.js
   - **Root Directory:** `web`
   - **Build Command:** `npm run build`
   - **Output Directory:** (leave default)
   
5. Add Environment Variables:
   ```
   SANITY_PROJECT_ID=5mk7eizb
   SANITY_DATASET=production
   SANITY_API_VERSION=2025-10-01
   ```

6. Click **Deploy**

Your site will be live at `https://your-project.vercel.app` in ~2 minutes.

### Step 3: Connect Your Hostinger Domain

1. In Hostinger, go to **Domains** → **DNS/Nameservers**
2. Add these records:

   **For root domain (godzinktattoos.com):**
   ```
   Type: A
   Name: @
   Value: 76.76.21.21
   ```

   **For www:**
   ```
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

3. In Vercel:
   - Go to **Settings** → **Domains**
   - Add `godzinktattoos.com` and `www.godzinktattoos.com`
   - Follow verification steps

### Step 4: Configure CORS in Sanity

1. Go to https://www.sanity.io/manage/personal/project/5mk7eizb/api
2. Click **CORS Origins** → **Add CORS origin**
3. Add:
   - `http://localhost:3000` (for local dev)
   - `https://your-project.vercel.app`
   - `https://godzinktattoos.com`
   - `https://www.godzinktattoos.com`
4. Check **Allow credentials**

Done! Your site is live with automatic deployments on every git push.

---

## Option 2: Hostinger VPS/Cloud Deployment

If you have a Hostinger VPS or Cloud plan with SSH access:

### Step 1: Connect to VPS

```bash
ssh root@your-vps-ip
```

### Step 2: Install Node.js

```bash
# Install Node.js 22.x
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify
node -v  # Should show v22.x.x
npm -v
```

### Step 3: Clone and Setup

```bash
# Clone your repo
cd /var/www
git clone https://github.com/yourusername/godz-ink.git
cd godz-ink

# Install dependencies and build
cd web
npm install
npm run build
```

### Step 4: Setup PM2 (Process Manager)

```bash
# Install PM2
npm install -g pm2

# Start the app
pm2 start npm --name "godz-ink" -- start

# Save PM2 config
pm2 save
pm2 startup
```

### Step 5: Configure Nginx

```bash
# Install Nginx
sudo apt install nginx

# Create config
sudo nano /etc/nginx/sites-available/godzink
```

Add this configuration:

```nginx
server {
    listen 80;
    server_name godzinktattoos.com www.godzinktattoos.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable and restart:

```bash
sudo ln -s /etc/nginx/sites-available/godzink /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Step 6: Setup SSL with Let's Encrypt

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d godzinktattoos.com -d www.godzinktattoos.com
```

Your site is now live at https://godzinktattoos.com!

---

## Option 3: Static Export (Shared Hosting)

For basic Hostinger shared hosting without Node.js support:

### Step 1: Modify Next.js Config

Edit `web/next.config.ts`:

```typescript
const nextConfig: NextConfig = {
  output: 'export',  // Add this line
  trailingSlash: true,
  turbopack: {root: repoRoot, resolveAlias: {groq: './node_modules/groq'}},
  outputFileTracingRoot: repoRoot,
  outputFileTracingIncludes: {'/**': ['../migration/assets/**']},
  images: {unoptimized: true},
  poweredByHeader: false,
}
```

### Step 2: Build Static Site

```powershell
cd web
npm run build
```

This creates an `out/` folder with static HTML files.

### Step 3: Upload via FTP

1. Open FileZilla or Hostinger File Manager
2. Connect to your hosting:
   - Host: `ftp.godzinktattoos.com`
   - Username: (from Hostinger)
   - Password: (from Hostinger)
   
3. Navigate to `public_html`
4. Upload everything from `web/out/` to `public_html/`

### Step 4: Create .htaccess

Create `public_html/.htaccess`:

```apache
# Force HTTPS
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Handle trailing slashes
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_URI} !(.*)/$
RewriteRule ^(.*)$ https://%{HTTP_HOST}/$1/ [L,R=301]

# Serve HTML files
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.+)/$ $1.html [L]
```

### Limitations of Static Export:
- No ISR (Incremental Static Regeneration)
- Content updates require rebuilding and re-uploading
- No server-side features
- API routes won't work

**Recommendation:** Use Vercel (Option 1) instead - it's free and handles everything automatically.

---

## Post-Deployment Checklist

After deploying to any platform:

- [ ] Update **Site Settings** in Sanity Studio:
  - Website URL
  - Phone numbers (verify both)
  - Map coordinates
  - Social media links
  - Business hours
  
- [ ] Configure CORS origins in Sanity

- [ ] Test all pages:
  - [ ] Homepage
  - [ ] About page
  - [ ] Services pages
  - [ ] Blog posts
  - [ ] Contact page
  - [ ] Portfolio

- [ ] Check SEO:
  - [ ] robots.txt: https://godzinktattoos.com/robots.txt
  - [ ] sitemap.xml: https://godzinktattoos.com/sitemap.xml
  - [ ] llms.txt: https://godzinktattoos.com/llms.txt

- [ ] Verify structured data:
  - Use Google Rich Results Test
  - Check all JSON-LD on key pages

- [ ] Setup Google Search Console:
  - Add property
  - Submit sitemap
  - Request indexing for key pages

- [ ] Setup analytics:
  - Google Analytics 4 (GTM already configured)
  - Add verification codes in Site Settings

- [ ] Test booking form (WhatsApp integration)

- [ ] Mobile responsiveness check

---

## Updating Content

### Studio Changes (immediate):
1. Edit in Sanity Studio: https://godzink.sanity.studio
2. Changes appear on website within 60 seconds (ISR)

### Code Changes:
- **Vercel:** Push to GitHub → auto-deploys
- **VPS:** SSH in, `git pull`, `npm run build`, `pm2 restart godz-ink`
- **Static:** Rebuild and re-upload via FTP

---

## Troubleshooting

### "CORS Error" in browser console:
→ Add your domain to Sanity CORS origins

### Images not loading:
→ Check that images were imported: `npm run import:wordpress`

### 404 on subpages:
→ Ensure trailing slashes in URLs: `/about-us/` not `/about-us`

### Build fails:
→ Check Node.js version: `node -v` (needs 22+)
→ Clear cache: `rm -rf .next && npm run build`

---

## Support & Resources

- **Sanity Dashboard:** https://www.sanity.io/manage/personal/project/5mk7eizb
- **Vercel Dashboard:** https://vercel.com/dashboard
- **Hostinger Help:** https://www.hostinger.com/tutorials
- **Next.js Docs:** https://nextjs.org/docs

