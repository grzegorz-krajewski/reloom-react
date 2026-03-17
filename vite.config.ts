import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: true, // This allows any host (like localtunnel or ngrok) to access your dev server
    host: true          // This exposes the server on your local network as well
  }
});
