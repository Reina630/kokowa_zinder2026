// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GitHub Pages project page: served from /kokowa_zinder2026/, not the domain
// root, so every asset/route reference needs that prefix.
const base = "/kokowa_zinder2026/";

export default defineConfig({
  vite: { base },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  // Nitro's "github-pages"/static preset crashes in this beta release, and
  // `vite preview` can't find this project's custom server entry either. So
  // GitHub Pages export runs the plain Node server this preset builds
  // (scripts/export-static.mjs) and saves each route's rendered HTML.
  // See `npm run deploy`.
  nitro: { preset: "node-server" },
});
