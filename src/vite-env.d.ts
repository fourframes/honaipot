/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CANARY_LOGO_URL?: string
  readonly VITE_CANARY_DOWNLOAD_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
