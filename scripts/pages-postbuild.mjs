// Reshape React Router's prerender output into the flat layout GitHub Pages serves.
// - Prerendered pages land under build/client/<basename>/; Pages already serves the
//   artifact at /demo-site/, so move them up to the root.
// - "/privacy.html" and "/careers.html" are emitted as <page>/index.html; make them real
//   files so /demo-site/<page> resolves and its relative links keep working.
// - The SPA fallback becomes 404.html, so unknown URLs render the not-found page.
import { existsSync, renameSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";

const out = "build/client";
const nested = join(out, "demo-site");

function move(from, to) {
  if (!existsSync(from)) throw new Error(`Expected build output missing: ${from}`);
  renameSync(from, to);
}

move(join(nested, "index.html"), join(out, "index.html"));
for (const page of ["privacy.html", "careers.html"]) {
  move(join(nested, page, "index.html"), join(out, page));
}
rmSync(nested, { recursive: true });
move(join(out, "__spa-fallback.html"), join(out, "404.html"));

for (const f of ["index.html", "privacy.html", "careers.html", "404.html"]) {
  if (!statSync(join(out, f)).isFile()) throw new Error(`Not a file: ${f}`);
}
console.log("GitHub Pages output ready in", out);
