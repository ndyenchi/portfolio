import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/portfolio/",
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        v2: "v2/index.html",
      },
    },
  },
});
