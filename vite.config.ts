// The page in app/ that runs the package here. An app that links the package
// has its own.
import { fileURLToPath } from "node:url";

import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const REPOSITORY = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  root: "app",
  plugins: [react()],
  // The package and the client are outside app/.
  server: { fs: { allow: [REPOSITORY] } },
  build: { outDir: "../dist", emptyOutDir: true },
});
