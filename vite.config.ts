import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

const API_TARGET = "https://my-school-pwjd.onrender.com";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    proxy: {
      // School Management System (run adminpannelvijaya on 8081 alongside this dev server)
      "/sms": {
        target: "http://localhost:8081",
        changeOrigin: true,
        ws: true,
      },
      // Same-origin /api when browsing via :8080 (SMS uses relative /api URLs)
      "/api": {
        target: API_TARGET,
        changeOrigin: true,
        secure: true,
      },
      "/registration-preview": {
        target: API_TARGET,
        changeOrigin: true,
        secure: true,
      },
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
