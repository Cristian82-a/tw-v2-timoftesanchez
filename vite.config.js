import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// Configuración de Vite: plugin de Vue y plugin de Tailwind CSS v4
export default defineConfig({
  plugins: [vue(), tailwindcss()],
})