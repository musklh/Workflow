import path from "path"
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      // Polyfill for Node.js async_hooks in browser
      "node:async_hooks": path.resolve(__dirname, "./src/empty.js"),
      "async_hooks": path.resolve(__dirname, "./src/empty.js"),
      // This is the fix for the AsyncLocalStorage error
      "langchain/experimental/callbacks/handlers/llm_repo": 
        path.resolve(__dirname, "./src/empty.js"),
    },
  },
})
