import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from "url";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": path.resolve(dirname, "client", "src") } },
  root: path.resolve(dirname, "client"),
  build: { outDir: path.resolve(dirname, "dist"), emptyOutDir: true },
});
