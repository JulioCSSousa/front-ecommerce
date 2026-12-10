import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/',
  plugins: [react()],
  server: {
    host: true,
    allowedHosts: ['front-ecommerce-vvp6.onrender.com', '.onrender.com']
  },
  preview: {
    host: true,
    allowedHosts: ['front-ecommerce-vvp6.onrender.com', '.onrender.com']
  }
})