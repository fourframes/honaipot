import { createLogger, defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.')
  for (const name of ['VITE_CANARY_LOGO_URL', 'VITE_CANARY_DOWNLOAD_URL']) {
    if (!env[name]) {
      createLogger().warn(`${name} is not set, so this part of the honeypot won't alert you`)
    }
  }

  return {
    plugins: [vue()],
  }
})
