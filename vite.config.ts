import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { inspectAttr } from "kimi-plugin-inspect-react";

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  base: "./",
  // Only enable React inspector attribute injection in local dev (never leak file paths in production builds)
  plugins: command === "serve" ? [inspectAttr(), react()] : [react()],
  server: {
    host: true,
    watch: {
      usePolling: true,
      interval: 800,
    },
  },
  resolve: {
    preserveSymlinks: command === "build",
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom"],
          "vendor-motion": ["motion"],
          "vendor-radix": [
            "@radix-ui/react-accordion",
            "@radix-ui/react-checkbox",
            "@radix-ui/react-dialog",
            "@radix-ui/react-label",
            "@radix-ui/react-slot",
          ],
          "vendor-i18n": ["i18next", "react-i18next", "i18next-browser-languagedetector"],
          "vendor-icons": ["lucide-react"],
        },
      },
    },
  },
}));
