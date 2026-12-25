import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  server: {
    allowedHosts: ['vtu-mopay.onrender.com']
  },

  preview: {
    allowedHosts: ['vtu-mopay.onrender.com']
  }
})