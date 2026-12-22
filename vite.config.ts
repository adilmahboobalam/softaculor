import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";

// Public pages are the same for every visitor, so the CDN may keep the rendered
// HTML. Portal pages (/login, /partner, /admin, ...) are left out on purpose.
const publicPage = {
  headers: { "cache-control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400" },
};
const staticImage = { headers: { "cache-control": "public, max-age=2592000" } };

export default defineConfig(({ command }) => ({
  server: { host: "::", port: 8080 },
  css: { transformer: "lightningcss" },
  resolve: {
    tsconfigPaths: true,
    dedupe: ["react", "react-dom", "@tanstack/react-query", "@tanstack/query-core"],
  },
  plugins: [
    tailwindcss(),
    tanstackStart({
      // src/server.ts wraps the default entry to show a friendly page on SSR errors.
      server: { entry: "server" },
      importProtection: {
        behavior: "error",
        client: { files: ["**/server/**"], specifiers: ["server-only"] },
      },
    }),
    // Nitro detects the host (Vercel in production) at build time.
    ...(command === "build"
      ? [
          nitro({
            routeRules: {
              "/": publicPage,
              "/about": publicPage,
              "/services": publicPage,
              "/services/**": publicPage,
              "/portfolio": publicPage,
              "/blog": publicPage,
              "/blog/**": publicPage,
              "/contact": publicPage,
              "/privacy-policy": publicPage,
              "/terms-and-conditions": publicPage,
              "/images/**": staticImage,
            },
          }),
        ]
      : []),
    react(),
  ],
}));
