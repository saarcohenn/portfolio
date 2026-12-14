import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// BASE lets one codebase serve a root domain (Cloudflare Pages, Netlify)
// and the GitHub Pages sub-path (/portfolio/).
export default defineConfig({
  base: process.env.BASE ?? "/",
  plugins: [react()],
});
