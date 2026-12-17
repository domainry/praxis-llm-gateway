import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  build: {
    outDir: "../backend/internal/httpapi/frontendmodule/assets",
    emptyOutDir: true,
    lib: {
      entry: "src/index.tsx",
      formats: ["es"],
      fileName: () => "praxis-llm-gateway-module.v0.2.21.js",
    },
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
});
