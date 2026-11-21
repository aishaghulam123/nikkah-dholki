# Ayesha & Muheed — Nikkah & Dholki

A standalone React invitation for a single evening with two celebrations: the Nikkah first, followed by a lively Dholki night.

## What's inside
- An interactive opening gate
- A calm, light-toned Nikkah chapter (ivory, sage, champagne and rose-gold) with a "Then & Now" childhood photo section
- A glowing transition into the Dholki night (emerald, marigold and gold)
- A scratch-to-reveal date that opens up once roughly 40% has been scratched
- Event time, venue details and a swipeable Mood Book
- Favicon set and a social-share (Open Graph) preview image
- Eight invitation images included locally

## Run locally
1. Install Bun and Node.js 20.19+ (or 22.12+).
2. Run `bun install` in this folder.
3. Run `bun run dev` and open the local address shown.

For a production build, run `bun run build`.

## Favicon & share preview
- Icons and the share image live in `public/` (`favicon.svg`, `favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`, `og-image.jpg` at 1200×630).
- WhatsApp, iMessage and similar apps need an **absolute** image URL. On Vercel this is filled in automatically from your project's production domain. If you use a custom domain or another host, set `SITE_URL=https://your-domain.com` (in Vercel: Project → Settings → Environment Variables) and redeploy.
- Share previews are cached by the apps, so a changed image may take a while to refresh.

## Customising
- **Childhood photo:** save it as `src/assets/childhood-pair.jpg` (`.jpeg`, `.png` and `.webp` also work). It appears automatically in the "Once upon a time" section. Until then a placeholder frame is shown.
- **Event details and links:** the date, time, venue and map/social links are at the top of `src/App.tsx`. Links are `#` placeholders until real URLs are added.
- **Colours and styling:** all styles live in `src/styles.css`. The Nikkah palette variables (`--pearl`, `--champagne`, `--sage`, `--rosegold`) are defined near the end of the file.
- **Mood Book pages:** edit the `MOOD_PAGES` list in `src/App.tsx`.

## Deploy to Vercel
1. Push this folder to a GitHub/GitLab/Bitbucket repository (`node_modules` and `dist` are already git-ignored).
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and import the repository.
3. Vercel reads `vercel.json` (Vite framework, `bun install`, `bun run build`, output `dist`), so no settings need changing. Click **Deploy**.
4. If you add a custom domain, set the `SITE_URL` environment variable to it and redeploy so the share preview image uses the right address.

Or from the terminal: `bunx vercel` (preview) and `bunx vercel --prod` (production).
