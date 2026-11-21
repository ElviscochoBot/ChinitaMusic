import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    server: {
        host: 'localhost',
        port: 5173,
        open: true, // Abre automáticamente http://localhost:5173/ en tu navegador
    },
})