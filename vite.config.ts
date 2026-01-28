import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'
import svgr from "@svgr/rollup"
 
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())
 
  return {
    base: env.VITE_PUBLIC_PATH,
    plugins: [react(), svgr()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
      },
    },
  }
})
 
 
