import { defineConfig } from "cf/config";

// `--mode prod` is the only way to reach production. Every other mode, or none,
// deploys to development. Do not rename "prod" to "production": Vite uses that
// as its default build mode, so production could be selected by accident.
//
// Production's custom domains are managed in the Cloudflare dashboard.
export default defineConfig(({ mode }) => ({
  worker: {
    name: mode === "prod" ? "wsfc-www" : "wsfc-www-develop",
    compatibilityDate: "2025-01-01",
    assets: { notFoundHandling: "single-page-application" },
  },
}));
