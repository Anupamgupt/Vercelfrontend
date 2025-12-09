// vite.config.js

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Set your deployed Vercel backend URL here
const VERCEL_BACKEND_URL = "https://vercel-deploy-five-rho.vercel.app";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/api": {
        target: VERCEL_BACKEND_URL, // ✅ Now points to your live backend
        changeOrigin: true,
        secure: true, // Necessary because the Vercel URL is HTTPS
      },
    },
  },
});
