import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Social-share previews (WhatsApp, iMessage, Facebook...) need an absolute image URL.
// On Vercel this is filled in automatically. For a custom domain (or other hosts) build with
// SITE_URL=https://your-domain.com. Without either, a relative path is used.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL; // set automatically on Vercel
const rawSiteUrl = process.env.SITE_URL ?? (vercelHost ? `https://${vercelHost}` : "");
const siteUrl = rawSiteUrl.replace(/\/+$/, "");
const absoluteSiteUrl = () => ({
  name: "absolute-site-url",
  transformIndexHtml: (html: string) => html.replaceAll("__SITE_URL__", siteUrl),
});

export default defineConfig({ plugins: [react(), tailwindcss(), absoluteSiteUrl()] });
