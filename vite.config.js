import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { contactApi } from './server/vite-contact-api.js'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  // The empty prefix loads the EmailJS settings for the server only. They are not
  // prefixed with VITE_, so Vite never exposes them to browser code.
  plugins: [react(), contactApi(loadEnv(mode, import.meta.dirname, ''))],
}))
