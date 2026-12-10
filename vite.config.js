import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react()],
  preview: {
    allowedHosts: ['localhost', "front-ecommerce-vvp6.onrender.com"]
  }
})
