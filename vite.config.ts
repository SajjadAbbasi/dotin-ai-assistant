import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/v1': {
        target: 'https://aifa-chatbot.sandpod.ir',
        changeOrigin: true,
        secure: true,
      },
    },
  },
})
