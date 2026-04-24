import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/Portifolio-Coutinho/',
  plugins: [
    tailwindcss(),
    react({
      compilerOptions: {
        target: '19'
      }
    })
  ],
})
