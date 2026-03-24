import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Isso é crucial para o Docker conseguir expor a porta para a sua máquina
    port: 5173,
    watch: {
      usePolling: true // Garante que o hot-reload funcione no Windows/Mac com Docker
    }
  }
})