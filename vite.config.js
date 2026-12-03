import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// Multi-page app: one HTML file per clean slug.
// Vite copies everything in public/ to dist/ unchanged,
// so /sitemap.xml, /robots.txt and /llms.txt resolve at the root.
export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        services: resolve(__dirname, 'services.html'),
        projects: resolve(__dirname, 'projects.html'),
        experience: resolve(__dirname, 'experience.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
})
