// GitHub Pages serves files only, so each route needs its own copy of index.html.
import { copyFileSync, mkdirSync } from "node:fs";

for (const name of ["transformation", "strategy", "development", "ai-integration", "capability"]) {
  mkdirSync(`dist/services/${name}`, { recursive: true });
  copyFileSync("dist/index.html", `dist/services/${name}/index.html`);
}
copyFileSync("dist/index.html", "dist/404.html");
