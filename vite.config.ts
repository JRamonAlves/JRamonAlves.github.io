import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The repository is named JRamonAlves.github.io, so GitHub Pages serves it at the root.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
