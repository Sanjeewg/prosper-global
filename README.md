# Prosper Global Holdings

Next.js website for **Prosper Global Holdings** (interior design & architecture).

---

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open in your browser:

```
http://localhost:3000
```

4. Build for production (optional test before deploy):

```bash
npm run build
npm start
```

---

## Deploy to Vercel

Vercel is the easiest way to host a Next.js site. Your site will get a free URL like `your-project.vercel.app`.

### Option A: Deploy with GitHub (recommended)

#### Step 1 — Push your project to GitHub

1. Create a new repository on [GitHub](https://github.com/new).
2. In your project folder, run:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your GitHub details.

> **Tip:** Do not upload `node_modules` or `.next`. Add them to `.gitignore` if needed:
>
> ```
> node_modules
> .next
> ```

#### Step 2 — Connect GitHub to Vercel

1. Go to [vercel.com](https://vercel.com) and sign up / log in.
2. Click **Add New…** → **Project**.
3. Click **Import** next to your GitHub repository.
4. Vercel will auto-detect **Next.js**. Keep these settings:
   - **Framework Preset:** Next.js
   - **Build Command:** `npm run build`
   - **Output Directory:** (leave default)
   - **Install Command:** `npm install`
5. Click **Deploy**.

#### Step 3 — Wait for deployment

- Vercel builds and deploys your site (usually 1–3 minutes).
- When done, you get a live link, for example:
  - `https://your-project-name.vercel.app`

#### Step 4 — Automatic updates

Every time you push to GitHub:

```bash
git add .
git commit -m "Update website"
git push
```

Vercel will automatically rebuild and redeploy your site.

---

### Option B: Deploy with Vercel CLI (no GitHub)

#### Step 1 — Install Vercel CLI

```bash
npm install -g vercel
```

#### Step 2 — Log in

```bash
vercel login
```

Follow the browser login steps.

#### Step 3 — Deploy from your project folder

```bash
cd "c:\Users\Udaya\Music\websites\xafran pack\xafran"
vercel
```

Answer the prompts:

- **Set up and deploy?** → Yes
- **Which scope?** → Your account
- **Link to existing project?** → No (first time)
- **Project name?** → e.g. `prosper-global-holdings`
- **Directory?** → `./` (press Enter)

This creates a preview URL.

#### Step 4 — Deploy to production

```bash
vercel --prod
```

Your live site will be at the production URL Vercel gives you.

---

## Add your own domain (optional)

1. Open your project on [vercel.com/dashboard](https://vercel.com/dashboard).
2. Go to **Settings** → **Domains**.
3. Add your domain (e.g. `prosperglobalholdings.com`).
4. Follow Vercel’s DNS instructions at your domain provider (GoDaddy, Namecheap, etc.).
5. Wait for DNS to update (can take up to 24–48 hours, often faster).

---

## Environment variables (if needed later)

If you add forms, email, or APIs later:

1. Vercel Dashboard → your project → **Settings** → **Environment Variables**
2. Add keys there (do not put secrets in code).
3. Redeploy the project.

---

## Troubleshooting

| Problem | Fix |
|--------|-----|
| Build fails on Vercel | Run `npm run build` locally and fix errors first |
| Site shows old version | Hard refresh browser (`Ctrl + F5`) or check latest deploy in Vercel dashboard |
| Images not loading | Ensure images are in `public/` folder and paths start with `/assets/...` |
| 404 on some pages | Use Next.js `Link` and correct routes under `app/` |
| `node_modules` too large for Git | Add `node_modules` and `.next` to `.gitignore` |

---

## Project structure (quick reference)

```
app/                 → Pages (Next.js App Router)
components/          → React components (header, footer, sections)
public/assets/       → Images, CSS, fonts
app/layout.js        → Site title & metadata
app/icon.png         → Browser tab logo
```

---

## Useful links

- [Vercel Docs](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/app/building-your-application/deploying)
- [Vercel Dashboard](https://vercel.com/dashboard)

---

**Site name:** Prosper Global Holdings  
**Local URL:** http://localhost:3000  
**After deploy:** https://your-project.vercel.app
