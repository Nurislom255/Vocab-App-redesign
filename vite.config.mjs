// vite.config.js - builds the Svelte app in web/ into web/dist, which server.js serves.
// In development, Vite serves the app on :5173 and forwards /api to the Node server on :3000.
// Drafted with help from Claude (AI); reviewed and modified by the team.
import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";

export default defineConfig({
  root: "web",
  plugins: [svelte()],
  build: { outDir: "dist", emptyOutDir: true },
  server: {
    port: 5173,
    proxy: { "/api": { target: "http://localhost:3000", changeOrigin: false } },
  },
});
