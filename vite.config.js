import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Vite main config file.
// We must CALL the Tailwind Vite plugin (tailwindcss())
// so that Tailwind can process our CSS file (src/index.css).
// If we only pass "tailwindcss" without parentheses, the plugin
// is never actually enabled and none of the Tailwind classes work.
export default defineConfig({
  // Enable React and Tailwind plugins here.
  plugins: [
    react(),
    tailwindcss(), // <-- call the function to activate Tailwind
  ],
})
