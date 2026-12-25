import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    base: './', // rutas relativas: funciona en GitHub Pages con cualquier nombre de repo
    plugins: [react()],
    server: {
        host: 'localhost',
        port: 5173,
        open: true,
    },
})
