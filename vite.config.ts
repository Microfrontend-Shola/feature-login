import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import dynamicImport from 'vite-plugin-dynamic-import'
import reactRefresh from "@vitejs/plugin-react-refresh";
// https://vite.dev/config/
export default defineConfig({
  plugins: [reactRefresh(),tailwindcss(),dynamicImport()],
  base: "http://localhost:9991/",
  build: {
    rollupOptions: {
      input: "src/main.tsx",
      output: {
        format: "system",
        entryFileNames: "main.js",
        assetFileNames: "assets/[name].[ext]",
      },
    },
    emptyOutDir: true,
    cssCodeSplit: false,
    manifest: true,
  },
  server: {
    port: 9991, // 👈 change this to any port you want
  },
  assetsInclude: ["**/*.png", "**/*.jpg", "**/*.svg"],

})
