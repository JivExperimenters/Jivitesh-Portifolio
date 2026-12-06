import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  root: resolve(projectRoot, "site"),
  base: "./",
  plugins: [react()],
  server: {
    fs: {
      allow: [projectRoot],
    },
  },
  build: {
    outDir: resolve(projectRoot, "site-build"),
    emptyOutDir: false,
    rollupOptions: {
      input: resolve(projectRoot, "site/build-a.html"),
    },
  },
});
