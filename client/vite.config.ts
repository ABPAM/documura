import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
  },
  build: {
    target: 'esnext',
    outDir: 'build',
  },
  server: {
    host: 'documura.local.gd',
    port: 3000,
    allowedHosts: true,
    hmr: {
      protocol: 'ws',
      host: 'documura.local.gd'
    }
  }
})
