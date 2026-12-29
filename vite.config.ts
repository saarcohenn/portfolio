import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// BASE lets one codebase serve a root domain (Cloudflare Pages, Netlify)
// and the GitHub Pages sub-path (/portfolio/).
export default defineConfig({
  // A new resume gets a new address, so nobody downloads an old copy from their browser's cache.
  define: {
    __RESUME_VERSION__: JSON.stringify(
      createHash("sha256").update(readFileSync("public/Saar_Cohen_Resume.pdf")).digest("hex").slice(0, 8),
    ),
  },
  base: process.env.BASE ?? "/",
  plugins: [react()],
});
