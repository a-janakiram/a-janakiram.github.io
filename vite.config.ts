import path from "node:path";
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

// `npm run build` makes a static site: every page is prerendered to HTML and written to ./dist, ready to upload to
// any static host. `npm run build:server` (mode "server") builds the Nitro server bundle into ./.output instead
// (Node server, or the preset of the host it detects, e.g. Netlify).
export default defineConfig(({ command, mode, isPreview }) => {
  const building = command === "build";
  // Prerendering starts a Vite preview that re-reads this file, so the static-site settings must apply to it too.
  const staticSite = mode !== "server" && (building || Boolean(isPreview));
  return {
    base: process.env["PAGES_BASE_PATH"] || "/",
    plugins: [
      tailwindcss(),
      tsConfigPaths({ projects: ["./tsconfig.json"] }),
      // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
      tanstackStart({
        server: { entry: "server" },
        ...(staticSite ? { prerender: { enabled: true, crawlLinks: true } } : {}),
      }),
      viteReact(),
      // Nitro picks the deploy target automatically (e.g. Netlify) and falls back to Node.
      ...(building && !staticSite ? [nitro()] : []),
    ],
    // The static site is the browser build in ./dist. The server build is only needed while prerendering, so it goes
    // to a separate folder and never ends up in what you upload.
    ...(staticSite
      ? {
          environments: {
            client: { build: { outDir: "dist" } },
            ssr: { build: { outDir: ".server-build" } },
          },
        }
      : {}),
    resolve: {
      alias: { "@": path.resolve(__dirname, "./src") },
      dedupe: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@tanstack/react-query",
      ],
    },
  };
});
