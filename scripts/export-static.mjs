// Exports the SSR build to plain static HTML for GitHub Pages.
//
// Nitro's "github-pages"/static preset crashes during build in the current
// beta release, and `vite preview` can't locate this project's custom server
// entry either. So instead this script runs the plain Node server this
// preset (`node-server`) builds, saves each route's already-correct
// server-rendered HTML to disk, then stops the server.
import { spawn } from "node:child_process";
import { mkdir, writeFile, rm } from "node:fs/promises";
import { setTimeout as sleep } from "node:timers/promises";

const BASE = "/kokowa_zinder2026/";
const PORT = 4180;
const ORIGIN = `http://localhost:${PORT}`;
const OUT_DIR = ".output/public";
const ROUTES = ["", "lutteurs", "score", "historique", "faq", "actualite", "admin"];

async function waitForServer(url, retries = 60) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url);
      if (res.status > 0) return;
    } catch {
      /* server not up yet */
    }
    await sleep(250);
  }
  throw new Error(`Server did not respond at ${url} in time`);
}

async function saveRoute(route, destDir) {
  const url = `${ORIGIN}${BASE}${route}`;
  const res = await fetch(url);
  const html = await res.text();
  await mkdir(destDir, { recursive: true });
  await writeFile(`${destDir}/index.html`, html, "utf8");
  console.log(`  ${res.ok ? "✓" : "✗"} ${url} (${res.status}) -> ${destDir}/index.html`);
  if (!res.ok) throw new Error(`Route ${url} returned ${res.status}`);
}

const proc = spawn("node", [".output/server/index.mjs"], {
  stdio: "inherit",
  env: { ...process.env, PORT: String(PORT) },
});

try {
  console.log("Waiting for server...");
  await waitForServer(`${ORIGIN}${BASE}`);

  console.log("Exporting routes...");
  for (const route of ROUTES) {
    const destDir = route ? `${OUT_DIR}/${route}` : OUT_DIR;
    await saveRoute(route, destDir);
  }

  // GitHub Pages serves this for any unmatched path; the client router then
  // takes over using the real browser URL and renders the right page (or its
  // own not-found UI) once hydrated.
  const notFoundUrl = `${ORIGIN}${BASE}__not_found__`;
  const notFoundHtml = await (await fetch(notFoundUrl)).text();
  await writeFile(`${OUT_DIR}/404.html`, notFoundHtml, "utf8");
  console.log(`  ✓ ${notFoundUrl} -> ${OUT_DIR}/404.html`);

  // Stops GitHub Pages from running Jekyll over the output (which would mangle it).
  await writeFile(`${OUT_DIR}/.nojekyll`, "");

  // Cloudflare-specific config file; irrelevant (and a little confusing) for
  // a GitHub Pages deploy of this same build.
  await rm(`${OUT_DIR}/_headers`, { force: true });

  console.log("Static export complete.");
} finally {
  proc.kill();
}
