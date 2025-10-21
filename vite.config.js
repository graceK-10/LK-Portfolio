// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    // ✅ Ensures only ONE React copy is ever used (critical in workspaces)
    dedupe: ["react", "react-dom"],
  },
  server: {
    host: true,          // allows access from your LAN (for testing on phone)
    port: 5173,          // fixed port
    proxy: { "/api": "http://localhost:5001" },
  },
  preview: { port: 4173 },
});
