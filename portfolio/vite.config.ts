import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Get the current directory in an ES module environment.
const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],

  base: "/",

  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
    },
  },
});
