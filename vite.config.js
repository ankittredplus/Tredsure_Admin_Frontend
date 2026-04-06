import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path";

export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
  resolve: {                     // ✅ ADD THIS BLOCK
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
