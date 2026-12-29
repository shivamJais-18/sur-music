import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // In development, /api requests are forwarded to the Express server.
  server: { proxy: { "/api": "http://localhost:3000" } },
});
