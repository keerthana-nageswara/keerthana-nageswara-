import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves the site under /<repo-name>/
const base = process.env.GITHUB_PAGES ? '/keerthana-nageswara-/' : '/'

export default defineConfig({
  plugins: [react()],
  base,
  server: { port: 5173, host: true }
})
