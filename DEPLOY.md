# Deploying Virtual Staffing Mockup Layout 2 to Vercel

The files Vercel needs are ready. **Nothing has been deployed yet.** Deploying needs the Vercel account login, which only you do.

## What is ready

- `vercel.json`:
  - Vite framework, `npm ci` then `npm run build`, output in `dist`.
  - Every address is rewritten to `index.html`, so pages like `/about` load directly.
  - An `X-Robots-Tag: noindex, nofollow` header on every response.
  - A year-long cache for the hashed build files (`/assets/index-…`).
- `index.html` has `<meta name="robots" content="noindex, nofollow">`, and `public/robots.txt` blocks all crawlers. The draft stays out of search results.
- `.vercelignore` leaves out `node_modules`, `dist`, `docs` and `CLAUDE.md`. The research PDFs are not uploaded.
- The build was checked locally on 3 December 2026 (`npm run build`, Node 20).

## Option A: Vercel CLI, from this folder (no Git needed)

1. Open a terminal in this folder: `Virtual Staffing Layout 2`.
2. Run `npx vercel login` and sign in in the browser.
3. Run `npx vercel`. Answer the prompts:
   - Set up and deploy? **Yes**
   - Scope: the Virtual Office Angels team/account
   - Link to existing project? **No**
   - Project name: **virtual-staffing-layout-2**
   - Directory: **./**
   - Modify settings? **No** (they come from `vercel.json`)

   This makes a *preview* address.
4. Check the preview address. Then run `npx vercel --prod` for the production address, `https://virtual-staffing-layout-2.vercel.app` (if that name is free).
5. To update later, run `npx vercel --prod` again from this folder.

## Option B: import from GitHub

This folder is not a Git repository yet. Put it in a GitHub repository first. Then in Vercel:

1. **Add New → Project**, then import the repository.
2. Keep the detected settings (Vite).
3. Set **Root Directory** to this folder if the repository holds more than this project.

Every push then deploys automatically.

## After deploying

- Open `/`, `/about`, `/services`, `/ai-integration`, `/how-it-works`, `/insights` and `/contact` directly, and refresh each one.
- Preview addresses may ask for a Vercel login: that is Vercel's Deployment Protection. To share a link with someone who has no Vercel account, use the production address, or change it under **Settings → Deployment Protection**.
- Remove the noindex lines (`vercel.json`, `index.html`, `public/robots.txt`) only when a final site is meant to be found by search engines.
