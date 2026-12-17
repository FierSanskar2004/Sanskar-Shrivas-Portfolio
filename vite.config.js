import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/Sanskar-Shrivas-Portfolio/',
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  server: {
    port: 8080,
    allowedHosts: ["outbid-probing-footpad.ngrok-free.dev"],
  },
})
