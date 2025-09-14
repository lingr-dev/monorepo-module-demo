import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },

  build: {
    lib: {
      entry: {
        core: fileURLToPath(new URL("./src/index.js", import.meta.url)),
      },
      name: "demo-lib",
      fileName: (format) => `demo-lib.${format}.js`,
    },
    sourceMap: true,
    minify: false,
  },
});
