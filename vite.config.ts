import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Caminhos relativos permitem hospedar o build em qualquer repositório do GitHub Pages.
  base: "./",
  plugins: [react()],
  server: {
    proxy: {
      "/catalog-api": {
        target: "https://polofriorefrigeracao.online",
        changeOrigin: true,
        rewrite: () => "/api/public/catalog/polo-frio",
      },
      "/google-reviews-api": {
        target: "https://polofriorefrigeracao.online",
        changeOrigin: true,
        rewrite: () => "/api/public/google-reviews",
      },
    },
  },
});
